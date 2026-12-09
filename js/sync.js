// Sisu eşitleme: ilerlemeyi gizli bir GitHub Gist üzerinden cihazlar arasında taşır.
// Anahtar yalnızca bu tarayıcıdaki 'sisu-sync' kaydında durur; S içine, yedeğe ya da konsola yazılmaz.
(function () {
'use strict';
const KEY = 'sisu-sync', FILE = 'sisu-progress.json', API = 'https://api.github.com';
const PULL_EVERY = 30000, PUSH_DELAY = 4000, KEEPALIVE_MAX = 60000;

/* ================= Birleştirme (saf fonksiyon) ================= */
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
const objOf = x => isObj(x) ? x : {};
const arrOf = x => Array.isArray(x) ? x : [];
const num = x => typeof x === 'number' && isFinite(x) ? x : 0;
const str = x => typeof x === 'string' ? x : '';
const jstr = x => JSON.stringify(x);
const keysOf = (a, b) => Array.from(new Set(Object.keys(a).concat(Object.keys(b)))).sort();
// Kartın son gözden geçirilme zamanı (ms): u varsa o, eski kartlarda vade - aralık gününden tahmin.
const cardTime = c => c.u ? num(c.u) : (num(c.d) - num(c.i)) * 86400000;
function pickCard(x, y) {
  const tx = cardTime(x), ty = cardTime(y);
  if (tx !== ty) return tx > ty ? x : y;
  if (num(x.r) !== num(y.r)) return num(x.r) > num(y.r) ? x : y;
  return jstr(x) >= jstr(y) ? x : y;
}
function mergeGram(x, y, xNewer) {
  const o = Object.assign({}, xNewer ? y : x, xNewer ? x : y);
  if (x.read || y.read) o.read = true;
  ['best', 'n'].forEach(k => { if (x[k] != null || y[k] != null) o[k] = Math.max(num(x[k]), num(y[k])); });
  if (x.tot != null || y.tot != null) {
    // tot ve ok birlikte kalsın: daha çok soru çözülmüş tarafı al
    const p = num(x.tot) !== num(y.tot) ? (num(x.tot) > num(y.tot) ? x : y) : (num(x.ok) >= num(y.ok) ? x : y);
    o.tot = num(p.tot); o.ok = num(p.ok);
  }
  return o;
}
function dedupe(list, keyFn) {
  const seen = new Set(), out = [];
  list.forEach(e => { if (!isObj(e)) return; const k = keyFn(e); if (!seen.has(k)) { seen.add(k); out.push(e); } });
  return out;
}
const cmpStr = (a, b) => a < b ? -1 : a > b ? 1 : 0;
function mergeStates(local, remote) {
  const a = objOf(local), b = objOf(remote), ra = num(a.rev), rb = num(b.rev);
  const aNewer = ra > rb ? true : rb > ra ? false : jstr(a) >= jstr(b);
  const newer = aNewer ? a : b, older = aNewer ? b : a;
  const out = Object.assign({}, older, newer); // ayarlar (goal, newPerDay, rate) ve bilinmeyen alanlar: yeni taraftan
  out.rev = Math.max(ra, rb);

  out.srs = {};
  const sa = objOf(a.srs), sb = objOf(b.srs);
  keysOf(sa, sb).forEach(k => {
    const x = isObj(sa[k]) ? sa[k] : null, y = isObj(sb[k]) ? sb[k] : null;
    if (!x || !y) { out.srs[k] = Object.assign({}, x || y); return; }
    const w = Object.assign({}, pickCard(x, y)), cs = [str(x.c), str(y.c)].filter(Boolean).sort();
    if (cs.length) w.c = cs[0];
    out.srs[k] = w;
  });

  out.xp = {};
  const xa = objOf(a.xp), xb = objOf(b.xp);
  keysOf(xa, xb).forEach(k => { out.xp[k] = Math.max(num(xa[k]), num(xb[k])); });

  const da = objOf(a.day), db = objOf(b.day);
  if (da.k && db.k && da.k === db.k) { out.day = Object.assign({}, da, db); keysOf(da, db).forEach(k => { if (da[k] === true || db[k] === true) out.day[k] = true; }); }
  else out.day = Object.assign({}, str(da.k) >= str(db.k) ? da : db);

  out.lessons = {};
  const la = objOf(a.lessons), lb = objOf(b.lessons);
  keysOf(la, lb).forEach(k => { out.lessons[k] = Math.max(num(la[k]), num(lb[k]), 1); });

  out.gram = {};
  const ga = objOf(a.gram), gb = objOf(b.gram);
  keysOf(ga, gb).forEach(k => { out.gram[k] = isObj(ga[k]) && isObj(gb[k]) ? mergeGram(ga[k], gb[k], aNewer) : Object.assign({}, ga[k] || gb[k]); });

  out.mist = {};
  const ma = objOf(a.mist), mb = objOf(b.mist);
  keysOf(ma, mb).forEach(k => { const n = Math.max(num(ma[k]), num(mb[k])); if (n > 0) out.mist[k] = n; });

  out.exams = dedupe(arrOf(a.exams).concat(arrOf(b.exams)), e => [e.d, e.pct, e.right, e.total].join('|'))
    .sort((p, q) => cmpStr(str(p.d), str(q.d)) || num(p.pct) - num(q.pct) || num(p.right) - num(q.right));

  out.placementHist = dedupe(arrOf(a.placementHist).concat(arrOf(b.placementHist)), e => [e.date, e.pct, e.level].join('|'))
    .sort((p, q) => cmpStr(str(p.date), str(q.date)) || num(p.pct) - num(q.pct)).slice(-20);

  const pa = isObj(a.placement) ? a.placement : null, pb = isObj(b.placement) ? b.placement : null;
  if (!pa || !pb) out.placement = pa || pb || null;
  else if (pa.date !== pb.date) out.placement = str(pa.date) > str(pb.date) ? pa : pb;
  else out.placement = num(pa.pct) !== num(pb.pct) ? (num(pa.pct) > num(pb.pct) ? pa : pb) : (jstr(pa) >= jstr(pb) ? pa : pb);

  out.planDone = {};
  const pda = objOf(a.planDone), pdb = objOf(b.planDone);
  keysOf(pda, pdb).forEach(k => { if (pda[k] || pdb[k]) out.planDone[k] = true; });

  out.writing = {};
  const wa = objOf(a.writing), wb = objOf(b.writing);
  keysOf(wa, wb).forEach(k => { const x = str(wa[k]), y = str(wb[k]); out.writing[k] = x.length !== y.length ? (x.length > y.length ? x : y) : (x >= y ? x : y); });

  out.prac = {};
  const qa = objOf(a.prac), qb = objOf(b.prac);
  keysOf(qa, qb).forEach(k => {
    const x = qa[k], y = qb[k];
    if (typeof x === 'number' || typeof y === 'number') out.prac[k] = Math.max(num(x), num(y));
    else out.prac[k] = x === undefined ? y : y === undefined ? x : (x || y);
  });

  const cs = [str(a.created), str(b.created)].filter(Boolean).sort();
  if (cs.length) out.created = cs[0];
  return out;
}
const isEmptyState = s => !isObj(s) || (!Object.keys(objOf(s.xp)).length && !Object.keys(objOf(s.srs)).length && !Object.keys(objOf(s.lessons)).length &&
  !Object.keys(objOf(s.gram)).length && !Object.keys(objOf(s.mist)).length && !arrOf(s.exams).length && !s.placement && !Object.keys(objOf(s.writing)).length && !Object.keys(objOf(s.prac)).length);
// rev dışındaki içerik aynı mı?
const canon = x => jstr(x, (k, v) => isObj(v) ? Object.keys(v).sort().reduce((o, kk) => { o[kk] = v[kk]; return o; }, {}) : v);
const sameState = (x, y) => { const cx = Object.assign({}, x), cy = Object.assign({}, y); delete cx.rev; delete cy.rev; return canon(cx) === canon(cy); };

/* ================= Eşitleme (yalnızca tarayıcıda) ================= */
class SyncError extends Error { constructor(kind, extra) { super(kind); this.kind = kind; Object.assign(this, extra || {}); } }
let cfg = null;
function loadCfg() { try { const c = JSON.parse(localStorage.getItem(KEY)); return c && c.token && c.gistId !== undefined ? c : null; } catch (e) { return null; } }
function saveCfg() { try { if (cfg) localStorage.setItem(KEY, JSON.stringify(cfg)); else localStorage.removeItem(KEY); } catch (e) { } }
const st = { state: 'off', msg: '', at: 0 };
let running = null, again = false, pushTimer = null, lastPullAt = 0, pulledThisSession = false, deferred = false, blockedUntil = 0, applying = false;

const inSession = () => { try { return typeof session !== 'undefined' && !!session; } catch (e) { return false; } };
const timeLabel = ts => new Date(ts).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
function statusText() {
  if (st.state === 'syncing') return 'Eşitleniyor…';
  if (st.state === 'offline') return 'Çevrimdışı – sırada bekliyor';
  if (st.state === 'auth') return 'Hata: anahtar geçersiz';
  if (st.state === 'error') return 'Hata: ' + st.msg;
  return st.at ? 'Eşitlendi · ' + timeLabel(st.at) : 'Eşitlenmeye hazır';
}
const shortLabel = () => ({ syncing: 'Eşitleniyor', offline: 'Çevrimdışı', auth: 'Hata', error: 'Hata' }[st.state] || 'Eşitlendi');
function setStatus(state, msg) {
  st.state = state; st.msg = msg || '';
  if (state === 'idle') st.at = cfg && cfg.lastSyncAt || st.at;
  updateUi();
}
function syncPillHtml() {
  if (!cfg) return '';
  return `<a class="pill sync-pill ${st.state}" href="#/progress" data-a="syncGo" title="${esc(statusText())}" aria-label="${esc(statusText())}"><i class="sync-dot"></i><span class="sync-lbl">${shortLabel()}</span></a>`;
}
function panelInner() {
  const help = `<details class="sync-help"><summary>Anahtar nasıl alınır?</summary><ol>
    <li><b>github.com</b> adresine gir ve hesabınla giriş yap (hesabın yoksa ücretsiz aç).</li>
    <li>Sağ üstteki profil resmin → <b>Settings</b> → sol menünün en altında <b>Developer settings</b>.</li>
    <li><b>Personal access tokens</b> → <b>Tokens (classic)</b> → <b>Generate new token</b> → “Generate new token (classic)”.</li>
    <li>İzinlerden <b>yalnızca “gist”</b> kutusunu işaretle. Süreyi “No expiration” yap ya da 3 Şubat 2027’den sonrasını seç. En alttan oluştur, çıkan anahtarı kopyala ve yukarıya yapıştır.</li></ol></details>`;
  const form = `<input type="password" id="sync-token" class="sync-input" placeholder="GitHub erişim anahtarı (ghp_…)" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="GitHub erişim anahtarı"><button class="primary-button" data-a="syncConnect">${cfg ? 'Yeniden bağlan' : 'Bağlan'}</button>`;
  if (!cfg) return `<p class="sync-text">İlerlemeni telefon ve bilgisayar arasında otomatik eşitle. Veriler yalnızca senin GitHub hesabındaki <b>gizli bir Gist</b>’te durur.</p>
    <p class="sync-text">Anahtar <b>yalnızca bu tarayıcıda</b> saklanır; yedek dosyasına girmez ve başka hiçbir yere gönderilmez.</p>
    <div class="sync-row">${form}</div><div class="sync-msg" id="sync-msg" role="status">${esc(st.msg)}</div>${help}`;
  const stateCls = st.state === 'auth' || st.state === 'error' ? 'bad' : st.state === 'offline' ? 'warn' : '';
  return `<div class="sync-status ${stateCls}"><i class="sync-dot ${st.state}"></i><b id="sync-status">${esc(statusText())}</b></div>
    ${st.state === 'auth' ? `<p class="sync-text">Anahtar geçersiz ya da süresi dolmuş. Yeni bir anahtar oluşturup yapıştır.</p><div class="sync-row">${form}</div><div class="sync-msg" id="sync-msg" role="status">${esc(st.msg)}</div>${help}` : ''}
    <div class="chips"><button class="soft-button" data-a="syncNow" ${st.state === 'syncing' ? 'disabled' : ''}>⟳ Şimdi eşitle</button><button class="soft-button danger" data-a="syncDisconnect">Bağlantıyı kes</button></div>
    <p class="sync-text small">“Bağlantıyı kes” yalnızca bu tarayıcıdaki anahtarı siler. GitHub’daki gist (“Sisu ilerleme”) olduğu gibi kalır.</p>`;
}
function syncPanelHtml() { return `<div class="section-head" id="sync-anchor"><h3>Cihazlar arası eşitleme</h3></div><div class="panel sync-panel" id="sync-panel">${panelInner()}</div>`; }
function updateUi() {
  if (typeof document === 'undefined') return;
  document.querySelectorAll('.sync-pill').forEach(el => { el.className = 'pill sync-pill ' + st.state; el.title = statusText(); el.setAttribute('aria-label', statusText()); const l = el.querySelector('.sync-lbl'); if (l) l.textContent = shortLabel(); });
  const p = document.getElementById('sync-panel'); if (!p) return;
  const tok = document.getElementById('sync-token');
  if (tok && tok.value) { const m = document.getElementById('sync-msg'); if (m) m.textContent = st.msg; return; } // yazılan anahtarı bozma
  p.innerHTML = panelInner();
}

/* ---- GitHub ---- */
async function gh(token, method, url, body, extra) {
  let res;
  try {
    res = await fetch(url.charAt(0) === '/' ? API + url : url, Object.assign({
      method, cache: 'no-store',
      headers: Object.assign({ Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' }, body ? { 'Content-Type': 'application/json' } : {}),
      body: body ? JSON.stringify(body) : undefined
    }, extra));
  } catch (e) { throw new SyncError('net'); }
  if (res.ok) return res;
  const h = n => (res.headers && res.headers.get && res.headers.get(n)) || null;
  if (res.status === 401) throw new SyncError('auth');
  if (res.status === 429 || (res.status === 403 && (h('x-ratelimit-remaining') === '0' || h('retry-after')))) {
    const reset = +h('x-ratelimit-reset'), ra = +h('retry-after');
    throw new SyncError('rate', { until: ra ? Date.now() + ra * 1000 : reset ? reset * 1000 : Date.now() + 60000 });
  }
  if (res.status === 403) throw new SyncError('forbidden');
  if (res.status === 404) throw new SyncError('notfound');
  throw new SyncError('http', { status: res.status });
}
async function findGist(token) {
  for (let page = 1; page <= 5; page++) {
    const list = await (await gh(token, 'GET', '/gists?per_page=100&page=' + page)).json();
    if (!Array.isArray(list)) break;
    const g = list.find(x => x && x.files && x.files[FILE]);
    if (g) return g.id;
    if (list.length < 100) break;
  }
  return null;
}
function device() { const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : ''; return /iPhone|iPad/.test(ua) ? 'iPhone' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) ? 'Mac' : 'Web'; }
function payloadOf() { if (!S.rev) S.rev = Date.now(); return { app: 'sisu', v: 1, rev: S.rev, device: device(), state: S }; }
async function createGist(token) {
  const p = payloadOf();
  const g = await (await gh(token, 'POST', '/gists', { description: 'Sisu ilerleme', public: false, files: { [FILE]: { content: JSON.stringify(p) } } })).json();
  return { id: g.id, rev: p.rev };
}
// {rev, state} ya da null (dosya yok / boş)
async function readGist(id) {
  const g = await (await gh(cfg.token, 'GET', '/gists/' + encodeURIComponent(id))).json();
  const f = g && g.files && g.files[FILE];
  if (!f) return null;
  let text = f.content;
  if (f.truncated || text == null) {
    let r; try { r = await fetch(f.raw_url, { cache: 'no-store' }); } catch (e) { throw new SyncError('net'); }
    if (!r.ok) throw new SyncError('http', { status: r.status });
    text = await r.text();
  }
  if (!text || !text.trim()) return null;
  let p; try { p = JSON.parse(text); } catch (e) { throw new SyncError('format'); }
  if (!p || p.app !== 'sisu' || !isObj(p.state)) throw new SyncError('format');
  return { rev: num(p.rev), state: p.state };
}
async function pushLocal() {
  const p = payloadOf();
  await gh(cfg.token, 'PATCH', '/gists/' + encodeURIComponent(cfg.gistId), { files: { [FILE]: { content: JSON.stringify(p) } } });
  cfg.lastRemoteRev = p.rev; cfg.lastLocalRev = p.rev; cfg.lastSyncAt = Date.now(); saveCfg();
}
function persistNow() { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { } }
function afterApply(changed) {
  if (!changed) return;
  toast('İlerleme diğer cihazdan güncellendi');
  const ae = typeof document !== 'undefined' && document.activeElement;
  if (typeof render === 'function' && !inSession() && !(ae && /INPUT|TEXTAREA|SELECT/.test(ae.tagName))) render();
}
function adopt(remote) {
  const before = S;
  S = Object.assign(defaults(), remote.state); S.rev = remote.rev;
  persistNow();
  cfg.lastRemoteRev = remote.rev; cfg.lastLocalRev = remote.rev; cfg.lastSyncAt = Date.now(); saveCfg();
  afterApply(!sameState(before, S));
}

async function syncOnce() {
  if (Date.now() < blockedUntil) throw new SyncError('rate', { until: blockedUntil });
  if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new SyncError('net');
  setStatus('syncing');
  if (!cfg.gistId) {
    const id = await findGist(cfg.token);
    if (id) { cfg.gistId = id; cfg.lastRemoteRev = null; cfg.lastLocalRev = null; }
    else { const c = await createGist(cfg.token); cfg.gistId = c.id; cfg.lastRemoteRev = c.rev; cfg.lastLocalRev = c.rev; }
    saveCfg();
  }
  let remote;
  try { remote = await readGist(cfg.gistId); }
  catch (e) {
    if (e.kind !== 'notfound') throw e;
    cfg.gistId = null; cfg.lastRemoteRev = null; cfg.lastLocalRev = null; saveCfg(); // gist silinmiş: yeniden oluştur
    const c = await createGist(cfg.token); cfg.gistId = c.id; cfg.lastRemoteRev = c.rev; cfg.lastLocalRev = c.rev; cfg.lastSyncAt = Date.now(); saveCfg();
    remote = null; lastPullAt = Date.now(); pulledThisSession = true; deferred = false; setStatus('idle'); return;
  }
  lastPullAt = Date.now(); pulledThisSession = true;
  const dirty = (S.rev || 0) !== cfg.lastLocalRev;
  if (!remote) await pushLocal();
  else if (remote.rev === cfg.lastRemoteRev) { if (dirty) await pushLocal(); else cfg.lastSyncAt = Date.now(); }
  else if (isEmptyState(S) || !dirty) {
    if (inSession()) { deferred = true; setStatus('idle'); return; }
    adopt(remote);
  } else {
    if (inSession()) { deferred = true; setStatus('idle'); return; }
    const before = S;
    S = Object.assign(defaults(), mergeStates(S, remote.state));
    applying = true; try { save(); } finally { applying = false; }
    persistNow();
    const changed = !sameState(before, S);
    await pushLocal();
    afterApply(changed);
  }
  deferred = false; saveCfg();
  setStatus('idle');
}
function handleErr(e) {
  if (!(e instanceof SyncError)) { setStatus('error', 'beklenmeyen sorun'); return; }
  if (e.kind === 'net') setStatus('offline');
  else if (e.kind === 'auth') setStatus('auth', '');
  else if (e.kind === 'rate') { blockedUntil = e.until || Date.now() + 60000; setStatus('error', 'GitHub istek sınırı doldu, biraz sonra yeniden denenecek'); }
  else if (e.kind === 'forbidden') setStatus('error', 'GitHub erişimi reddetti (403). Anahtarda “gist” izni olduğundan emin ol.');
  else if (e.kind === 'format') setStatus('error', 'Gist içeriği okunamadı');
  else setStatus('error', 'GitHub yanıtı beklenmedik (' + (e.status || '?') + ')');
}
function sync() {
  if (!cfg || st.state === 'auth') return Promise.resolve();
  if (running) { again = true; return running; }
  clearTimeout(pushTimer);
  running = (async () => { try { await syncOnce(); } catch (e) { handleErr(e); } finally { running = null; if (again) { again = false; if (st.state === 'idle') setTimeout(sync, 300); } } })();
  return running;
}
function schedulePush() { if (!cfg || applying || st.state === 'auth') return; clearTimeout(pushTimer); pushTimer = setTimeout(sync, PUSH_DELAY); }
// Sayfa kapanırken / gizlenirken: bekleyen değişikliği keepalive ile hemen gönder.
function flush() {
  clearTimeout(pushTimer);
  if (!cfg || !cfg.gistId || running || deferred || !pulledThisSession || st.state === 'auth' || (S.rev || 0) === cfg.lastLocalRev) return;
  if (Date.now() < blockedUntil) return;
  const p = payloadOf(), body = JSON.stringify({ files: { [FILE]: { content: JSON.stringify(p) } } });
  if ((typeof TextEncoder !== 'undefined' ? new TextEncoder().encode(body).length : body.length) > KEEPALIVE_MAX) { schedulePush(); return; }
  try {
    fetch(API + '/gists/' + encodeURIComponent(cfg.gistId), { method: 'PATCH', keepalive: true, cache: 'no-store', headers: { Authorization: 'Bearer ' + cfg.token, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' }, body })
      .then(r => { if (r.ok && cfg) { cfg.lastRemoteRev = p.rev; cfg.lastLocalRev = p.rev; cfg.lastSyncAt = Date.now(); saveCfg(); } }).catch(() => { });
  } catch (e) { }
}

/* ---- Bağlan / kes ---- */
async function connect(token) {
  token = String(token || '').trim();
  const fail = m => { st.msg = m; updateUi(); };
  if (!token) return fail('Önce anahtarı yapıştır.');
  if (!/^[\x21-\x7e]+$/.test(token)) return fail('Anahtarda geçersiz karakter var; yeniden kopyala.');
  st.msg = 'Bağlanılıyor…'; updateUi();
  try {
    const u = await gh(token, 'GET', '/user');
    const sc = u.headers && u.headers.get && u.headers.get('x-oauth-scopes');
    if (sc !== null && sc !== undefined && !/(^|,\s*)gist(\s*,|$)/.test(sc)) return fail('Bu anahtarda “gist” izni yok. Yeni anahtar oluştururken “gist” kutusunu işaretle.');
    const id = await findGist(token);
    const same = cfg && cfg.gistId && cfg.gistId === id;
    cfg = { token, gistId: id || null, lastSyncAt: same ? cfg.lastSyncAt : 0, lastRemoteRev: same ? cfg.lastRemoteRev : null, lastLocalRev: same ? cfg.lastLocalRev : null };
    saveCfg();
  } catch (e) {
    return fail(e.kind === 'auth' ? 'Anahtar geçersiz görünüyor. Yeniden kopyalayıp dene.' : e.kind === 'net' ? 'İnternet bağlantısı yok; bağlanınca tekrar dene.' : e.kind === 'rate' ? 'GitHub istek sınırı doldu, biraz sonra dene.' : 'GitHub’a bağlanılamadı (' + (e.kind === 'http' ? e.status : e.kind) + ').');
  }
  blockedUntil = 0; st.state = 'idle'; st.msg = ''; st.at = 0; again = false;
  await sync();
  if (typeof render === 'function' && !inSession() && typeof routeOf === 'function' && routeOf().name === 'progress') render();
  if (st.state === 'idle') toast('Eşitleme bağlandı.');
}
function disconnect() {
  clearTimeout(pushTimer); cfg = null; saveCfg(); st.state = 'off'; st.msg = ''; st.at = 0; deferred = false; pulledThisSession = false;
  toast('Bağlantı kesildi. Anahtar bu tarayıcıdan silindi; GitHub’daki gist duruyor.');
  if (typeof render === 'function' && !inSession()) render();
}
function syncNow() { if (!cfg) return; if (st.state === 'auth') return; blockedUntil = 0; sync(); }

const api = { mergeStates, isEmptyState, sameState, connect, disconnect, now: syncNow, sync, flush, isConnected: () => !!cfg, status: () => Object.assign({}, st), panelHtml: syncPanelHtml, pillHtml: syncPillHtml, _cfg: () => cfg, _reload: () => { cfg = loadCfg(); } };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (typeof window !== 'undefined') {
  window.mergeStates = mergeStates; window.sisuSync = api; window.syncPanelHtml = syncPanelHtml; window.syncPillHtml = syncPillHtml;
  cfg = loadCfg(); st.state = cfg ? 'idle' : 'off'; st.at = cfg && cfg.lastSyncAt || 0;
  window.sisuOnSave = schedulePush;
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (!cfg) return;
      if (document.visibilityState === 'hidden') flush();
      else if (Date.now() - lastPullAt > PULL_EVERY || st.state === 'offline') sync();
    });
    window.addEventListener('pagehide', flush);
    window.addEventListener('online', () => { if (cfg && st.state === 'offline') sync(); });
    setInterval(() => { if (cfg && deferred && !inSession()) sync(); }, 3000);
    if (cfg) setTimeout(sync, 400);
  }
}
})();
