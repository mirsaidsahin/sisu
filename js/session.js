// Sisu alıştırma motoru: soru üreticiler ve oturum (session) ekranı.
'use strict';
let session = null;

/* ---------- Soru üreticiler ---------- */
function mc(o) {
  const opts = shuffle([o.correct, ...o.wrong.filter((x, i, a) => x !== o.correct && a.indexOf(x) === i)]);
  return Object.assign({ type: 'mc', opts, ans: opts.indexOf(o.correct) }, o);
}
function distract(word, field, n = 3) {
  const same = WORDS.filter(w => w.topic === word.topic && w[field] !== word[field]);
  const pool = same.length >= n ? same : same.concat(sample(WORDS.filter(w => w[field] !== word[field]), 12));
  const out = [];
  for (const w of shuffle(pool)) { if (!out.includes(w[field])) out.push(w[field]); if (out.length === n) break; }
  return out;
}
const exFiTr = w => mc({ prompt: w.fi, sub: 'Türkçesi nedir?', correct: w.tr, wrong: distract(w, 'tr'), word: w.fi, say: w.fi, big: true, why: w.ex ? w.ex + ' — ' + w.exTr : '' });
const exTrFi = w => mc({ prompt: w.tr, sub: 'Fincesi nedir?', correct: w.fi, wrong: distract(w, 'fi'), word: w.fi, sayAfter: w.fi, big: true, why: w.ex ? w.ex + ' — ' + w.exTr : '' });
const exType = w => ({ type: 'type', prompt: w.tr, sub: 'Fincesini yaz', answers: [w.fi], typo: true, word: w.fi, sayAfter: w.fi, why: w.ex ? w.ex + ' — ' + w.exTr : '' });
const exListen = w => mc({ prompt: 'Dinle ve anlamını seç', audio: w.fi, correct: w.tr, wrong: distract(w, 'tr'), word: w.fi, reveal: w.fi });
const exDictation = w => ({ type: 'type', prompt: 'Dinle ve duyduğunu yaz', audio: w.fi, answers: [w.fi], typo: true, word: w.fi, why: w.tr });
function exCloze(w) {
  if (!w.ex || w.fi.includes(' ')) return null;
  const re = new RegExp('(^|[\\s“"(])' + w.fi.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=[\\s.,!?)”"]|$)', 'i');
  if (!re.test(w.ex)) return null;
  return mc({ prompt: w.ex.replace(re, '$1_____'), sub: w.exTr, correct: w.fi, wrong: distract(w, 'fi'), word: w.fi, sayAfter: w.ex, why: w.fi + ' = ' + w.tr });
}
const exMatch = ws => ({ type: 'match', pairs: ws.map(w => [w.fi, w.tr]), words: ws.map(w => w.fi) });
const exBuild = s => ({ type: 'build', prompt: s.tr, hint: s.hint, answer: s.fi, tokens: shuffle(s.fi.replace(/[.!?]$/, '').split(' ')), sayAfter: s.fi });
const exGrammar = (g, q) => mc({ prompt: q[0], correct: q[1][q[2]], wrong: q[1].filter((_, i) => i !== q[2]), why: q[3], gid: g.id, section: 'Gramer', tag: g.t });
function exVerb(v, tense, person) {
  const forms = v.c[tense];
  return { type: 'type', prompt: v.inf + ' → ' + PERSONS[person], sub: TENSES[tense] + ' · “' + v.tr + '”', answers: [forms[person], PERSONS[person] + ' ' + forms[person]], show: forms[person], why: TYPE_RULE[v.type], sayAfter: forms[person], section: 'Fiil çekimi' };
}
function exPlace(p) {
  const k = pick(['ssa', 'sta', 'vn']);
  const frame = { ssa: ['Olen ___ .', 'Nerede? (bulunma)'], sta: ['Tulen ___ .', 'Nereden? (ayrılma)'], vn: ['Menen ___ .', 'Nereye? (yönelme)'] }[k];
  return mc({ prompt: frame[0].replace('___', '_____') + '  (' + p.fi + ')', sub: frame[1] + ' · ' + p.tr, correct: p[k], wrong: ['ssa', 'sta', 'vn'].filter(x => x !== k).map(x => p[x]), why: p.fi + ': ' + p.ssa + ' · ' + p.sta + ' · ' + p.vn, sayAfter: frame[0].replace('___ .', p[k] + '.') });
}

/* ---------- Seviye tespit sınavı ---------- */
// ~37 soru, kolaydan zora: kelime → temel gramer → fiil (şimdiki/olumsuz) → orta gramer → okuma → fiil (geçmiş/perfekti) → ileri gramer. Dinleme yok.
function buildPlacement() {
  const vocab = sample(TOPICS, 12).map((t, i) => {
    const easy = t.words.filter(w => !w.fi.includes(' ') && w.tr.length <= 30);
    const w = pick(easy.length ? easy : t.words);
    return Object.assign(i % 2 ? exTrFi(w) : exFiTr(w), { area: 'vocab', wtopic: t.id, section: 'Kelime', say: null, sayAfter: null, word: null, why: '' });
  });
  const gram = n => sample(GRAM_TIERS[n - 1].ids, 6).map(id => { const g = GRAMMAR_BY_ID[id]; return Object.assign(exGrammar(g, pick(g.quiz)), { area: 'gram' + n, tier: n, tag: '', sayAfter: null }); });
  const verbs = sample(VERBS, 4).map((v, i) => Object.assign(exVerb(v, ['pres', 'neg', 'imp', 'perf'][i], Math.floor(Math.random() * 6)), { area: 'verbs', sayAfter: null }));
  const texts = READING.filter(r => r.questions.length <= 4);
  const r = pick(texts.length ? texts : READING);
  const reading = r.questions.map(q => Object.assign(mc({ prompt: q[0], correct: q[1][q[2]], wrong: q[1].filter((_, i) => i !== q[2]), context: `<b>${esc(r.title)}</b><br>${esc(r.text)}` }), { area: 'reading', section: 'Okuma' }));
  return [...shuffle(vocab), ...gram(1), ...verbs.slice(0, 2), ...gram(2), ...reading, ...verbs.slice(2), ...gram(3)];
}

/* ---------- Oturum ---------- */
// cfg: {title, items, back, exam?, minutes?, xpEach?, onFinish(result)}
function startSession(cfg) {
  if (!cfg.items.length) { toast('Bu seçimde soru bulunamadı.'); return; }
  session = Object.assign({ idx: 0, right: 0, answered: 0, wrongs: [], log: [], st: {}, done: false, xpEach: 2, total: cfg.items.length, startedAt: Date.now() }, cfg);
  session.items = [...cfg.items];
  stopTimer();
  if (cfg.exam) { session.deadline = Date.now() + (cfg.minutes || 30) * 60000; timerId = setInterval(tickTimer, 500); }
  if (location.hash !== '#/session') location.hash = '#/session'; else render();
  const first = session.items[0];
  if ((first.say || first.audio) && hasVoice()) setTimeout(() => session && speak(first.say || first.audio), 250);
}
function endSession(goBack) {
  const back = session && session.back || '#/home';
  stopTimer(); session = null;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (goBack) { if (location.hash === back) render(); else location.hash = back; }
}
let timerId = null;
function stopTimer() { clearInterval(timerId); timerId = null; }
function tickTimer() {
  if (!session || !session.deadline || session.done) return stopTimer();
  const left = Math.max(0, session.deadline - Date.now()), el = $('#timer');
  if (el) el.textContent = pad(Math.floor(left / 60000)) + ':' + pad(Math.floor(left / 1000) % 60);
  if (left <= 0) { toast('Süre doldu.'); finishSession(); }
}
const curItem = () => session.items[session.idx];

function resolveItem(ok, detail) {
  const it = curItem(), st = session.st;
  if (st.resolved) return;
  st.resolved = true; st.ok = ok; st.detail = detail || '';
  session.answered++;
  if (ok) { session.right++; if (!session.exam && !session.placement) addXp(session.xpEach); }
  else if (!it.retry) session.wrongs.push(it);
  session.log.push({ it, ok, given: st.given });
  // Seviye tespitinde geri bildirim yok; SRS, hata listesi ve gramer puanları etkilenmez.
  if (session.placement) return nextItem();
  if (it.word) recordWord(it.word, ok);
  if (it.words) it.words.forEach(w => recordWord(w, ok || !(st.missed || []).includes(w)));
  if (it.gid) { const g = S.gram[it.gid] = S.gram[it.gid] || {}; g.tot = (g.tot || 0) + 1; if (ok) g.ok = (g.ok || 0) + 1; save(); }
  // Pratik modunda yanlış soru sona bir kez daha eklenir.
  if (!ok && !session.exam && !it.retry && it.type !== 'intro') session.items.push(Object.assign({}, it, { retry: true, opts: it.opts ? shuffle(it.opts) : undefined, ans: undefined, tokens: it.tokens ? shuffle(it.tokens) : undefined }));
  if (it.retry && it.opts) { /* ans yeniden hesaplanır */ }
  if (session.exam) return nextItem();
  if (it.sayAfter && hasVoice()) speak(it.sayAfter);
  render();
}
function nextItem() {
  session.idx++; session.st = {};
  if (session.idx >= session.items.length) return finishSession();
  const it = curItem();
  if (it.type === 'mc' && it.ans === undefined) it.ans = it.opts.indexOf(it.correct);
  render();
  if ((it.say || it.audio) && hasVoice()) speak(it.say || it.audio);
}
function finishSession() {
  if (!session || session.done) return;
  stopTimer(); session.done = true;
  const scored = session.log.filter(l => !l.it.retry && l.it.type !== 'intro');
  const total = session.exam ? session.items.filter(i => i.type !== 'intro').length : scored.length;
  const right = scored.filter(l => l.ok).length;
  session.result = { right, total, pct: total ? Math.round(right / total * 100) : 0 };
  if (!session.exam && !session.placement) addXp(10);
  if (session.onFinish) session.onFinish(session.result, session);
  save();
  if (session.placement) { session = null; if (location.hash === '#/placement') render(); else location.hash = '#/placement'; return; }
  render();
}

/* ---------- Oturum ekranı ---------- */
function sessionView() {
  if (session.done) return resultView();
  const it = curItem(), st = session.st;
  const prog = Math.round(session.idx / session.items.length * 100);
  let body = '';
  if (it.type === 'intro') body = introHtml(it);
  else if (it.type === 'mc') body = mcHtml(it, st);
  else if (it.type === 'type') body = typeHtml(it, st);
  else if (it.type === 'match') body = matchHtml(it, st);
  else if (it.type === 'build') body = buildHtml(it, st);
  return `<div class="session">
    <div class="session-top">
      <button class="icon-button" data-a="quit" aria-label="Kapat" title="Kapat">✕</button>
      <div class="session-bar"><i style="width:${prog}%"></i></div>
      <span class="session-count">${session.exam ? `<b id="timer">--:--</b>` : `${Math.min(session.idx + 1, session.items.length)} / ${session.items.length}`}</span>
    </div>
    <div class="session-title">${esc(session.title)}${it.tag ? ' · ' + esc(it.tag) : ''}${it.retry ? ' · <span class="retry-tag">tekrar</span>' : ''}</div>
    <div class="session-body">${body}</div>
    ${session.placement && it.type === 'mc' ? '<div class="type-tools"><span class="grow"></span><button class="soft-button" data-a="giveup">Bilmiyorum</button></div>' : ''}
    ${feedbackHtml(it, st)}
  </div>`;
}
const audioBtn = (text, label) => `<button class="audio-btn" data-a="say" data-text="${esc(text)}" aria-label="Dinle">🔊 ${label || 'Dinle'}</button> <button class="audio-btn slow" data-a="say" data-slow="1" data-text="${esc(text)}" aria-label="Yavaş dinle">🐢 Yavaş</button>`;
function introHtml(it) {
  const w = it.w;
  return `<div class="intro-card"><div class="flash-label">Yeni kelime</div><div class="intro-word">${esc(w.fi)}</div><div class="flash-pron">${esc(pron(w.fi))}</div><div class="flash-answer">${esc(w.tr)}</div>${w.ex ? `<div class="intro-ex"><b>${esc(w.ex)}</b><br>${esc(w.exTr)}</div>` : ''}<div class="intro-actions">${audioBtn(w.fi)}${w.ex ? ` <button class="audio-btn" data-a="say" data-text="${esc(w.ex)}">🔊 Cümle</button>` : ''}</div></div>`;
}
function promptHtml(it) {
  return `${it.context ? `<div class="context-box">${it.context}</div>` : ''}${it.audio ? `<div class="audio-row">${audioBtn(it.audio)}</div>` : ''}<div class="q-prompt ${it.big ? 'big' : ''}">${esc(it.prompt)}${it.say ? ` <button class="sound" data-a="say" data-text="${esc(it.say)}" aria-label="Dinle">🔊</button>` : ''}</div>${it.sub ? `<div class="q-sub">${esc(it.sub)}</div>` : ''}`;
}
function mcHtml(it, st) {
  return promptHtml(it) + `<div class="answers ${it.opts.some(o => o.length > 34) ? 'one' : ''}">${it.opts.map((o, i) => `<button class="answer ${st.resolved ? (i === it.ans ? 'right' : i === st.given ? 'wrong' : 'dim') : ''}" data-a="choose" data-i="${i}" ${st.resolved ? 'disabled' : ''}><span class="key">${i + 1}</span>${esc(o)}</button>`).join('')}</div>`;
}
function typeHtml(it, st) {
  return promptHtml(it) + `<div class="type-row"><input id="type-input" class="type-input ${st.resolved ? (st.ok ? 'right' : 'wrong') : ''}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Cevabını yaz…" value="${esc(st.given || '')}" ${st.resolved ? 'disabled' : ''}></div>
  ${st.resolved ? '' : `<div class="type-tools"><button class="chip" data-a="ins" data-ch="ä">ä</button><button class="chip" data-a="ins" data-ch="ö">ö</button><button class="chip" data-a="ins" data-ch="å">å</button><span class="grow"></span><button class="soft-button" data-a="giveup">Bilmiyorum</button><button class="primary-button" data-a="check">Kontrol et</button></div>`}`;
}
function matchHtml(it, st) {
  if (!st.left) { st.left = shuffle(it.pairs.map(p => p[0])); st.rightCol = shuffle(it.pairs.map(p => p[1])); st.done = {}; st.errors = 0; st.missed = []; }
  const col = (arr, side) => arr.map(x => { const d = st.done[side + x]; return `<button class="match-item ${d ? 'done' : ''} ${st.sel && st.sel.side === side && st.sel.v === x ? 'sel' : ''} ${st.flash === side + x ? 'bad' : ''}" data-a="match" data-side="${side}" data-v="${esc(x)}" ${d ? 'disabled' : ''}>${esc(x)}</button>`; }).join('');
  return `<div class="q-prompt">Eşleştir</div><div class="q-sub">Fince kelimeye, sonra Türkçesine dokun.</div><div class="match-grid"><div>${col(st.left, 'L')}</div><div>${col(st.rightCol, 'R')}</div></div>`;
}
function buildHtml(it, st) {
  if (!st.picked) st.picked = [];
  const used = new Set(st.picked);
  return `<div class="q-sub">Bu cümleyi Fince kur</div><div class="q-prompt">${esc(it.prompt)}</div>${it.hint ? `<div class="q-hint">İpucu: ${esc(it.hint)}</div>` : ''}
  <div class="sentence-answer">${st.picked.length ? st.picked.map((ti, pos) => `<button class="sentence-token selected" data-a="unpick" data-pos="${pos}" ${st.resolved ? 'disabled' : ''}>${esc(it.tokens[ti])}</button>`).join('') : '<span class="placeholder">Kelimelere sırayla dokun…</span>'}</div>
  <div class="token-bank">${it.tokens.map((t, i) => `<button class="sentence-token ${used.has(i) ? 'used' : ''}" data-a="pickTok" data-i="${i}" ${used.has(i) || st.resolved ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div>
  ${st.resolved ? '' : `<div class="type-tools"><span class="grow"></span><button class="soft-button" data-a="giveup">Bilmiyorum</button><button class="primary-button" data-a="check" ${st.picked.length ? '' : 'disabled'}>Kontrol et</button></div>`}`;
}
function feedbackHtml(it, st) {
  if (it.type === 'intro') return `<div class="session-foot"><span class="grow"></span><button class="primary-button big" data-a="next">Anladım, devam →</button></div>`;
  if (!st.resolved) return '';
  const right = it.type === 'mc' ? it.opts[it.ans] : it.type === 'type' ? (it.show || it.answers[0]) : it.type === 'build' ? it.answer : '';
  return `<div class="session-foot ${st.ok ? 'ok' : 'no'}"><div class="fb"><div class="fb-title">${st.ok ? (st.detail || pick(['Doğru!', 'Hienoa! Doğru.', 'Oikein!', 'Harika!'])) : 'Yanlış'}</div>
    ${!st.ok && right ? `<div class="fb-line">Doğru cevap: <b>${esc(right)}</b></div>` : ''}${it.reveal ? `<div class="fb-line">Duyduğun: <b>${esc(it.reveal)}</b></div>` : ''}${it.why ? `<div class="fb-why">${esc(it.why)}</div>` : ''}</div>
    <button class="primary-button big" data-a="next">Devam →</button></div>`;
}
function resultView() {
  const r = session.result, ex = session.exam;
  const emoji = r.pct >= 90 ? '🏆' : r.pct >= 70 ? '🎉' : r.pct >= 50 ? '💪' : '📚';
  const msg = r.pct >= 90 ? 'Mükemmel! Bu konu sende.' : r.pct >= 70 ? 'Çok iyi gidiyorsun.' : r.pct >= 50 ? 'Fena değil, biraz daha tekrar.' : 'Bu konuyu bir kez daha çalışalım.';
  let sections = '', examMsg = '';
  if (ex) {
    const by = {};
    session.items.forEach(it => { const s = it.section || 'Diğer'; by[s] = by[s] || { r: 0, t: 0 }; by[s].t++; });
    session.log.forEach(l => { if (l.ok) by[l.it.section || 'Diğer'].r++; });
    const weak = Object.entries(by).filter(([, v]) => v.r / v.t < 0.6).map(([k]) => k);
    const passed = r.pct >= 75 && !weak.length;
    examMsg = passed ? 'Geçer not! Toplam %75 ve her bölüm %60 üzeri (gerçek sınavda 30/40 ve her bölümde en az 6 puan).'
      : (r.pct < 75 ? `Toplam %${r.pct}; geçmek için %75 (30/40) gerekir.` + (weak.length ? ` Ayrıca her bölümde en az %60 gerekir; zayıf bölüm: ${weak.join(', ')}.` : '')
        : `Toplam %${r.pct} yeterli, ama her bölümde en az %60 gerekir; zayıf bölüm: ${weak.join(', ')}.`);
    session.examPassed = passed;
    sections = `<div class="result-sections">${Object.entries(by).map(([k, v]) => `<div class="bar-row"><span>${esc(k)}</span><div class="bar"><i style="width:${Math.round(v.r / v.t * 100)}%"></i></div><b>${v.r}/${v.t}</b></div>`).join('')}</div>`;
  }
  const wrongList = ex ? session.items.filter(it => !session.log.some(l => l.it === it && l.ok)) : session.wrongs;
  const answerOf = it => it.type === 'mc' ? it.opts[it.ans] : it.type === 'type' ? (it.show || it.answers[0]) : it.type === 'build' ? it.answer : it.type === 'match' ? it.pairs.map(p => p.join(' = ')).join(', ') : '';
  return `<div class="session"><div class="result-card">
    <div class="result-emoji">${ex ? (session.examPassed ? '🎉' : '📚') : emoji}</div><h1 class="page-title">${esc(session.title)}</h1>
    <div class="result-score">${r.right} / ${r.total}<small> doğru · %${r.pct}</small></div>
    <p class="page-sub">${ex ? esc(examMsg) : msg}${ex ? '' : ` · +${session.right * session.xpEach + 10} XP`}</p>
    ${sections}
    ${wrongList.length ? `<div class="result-wrongs"><h3>Tekrar bakılacaklar (${wrongList.length})</h3>${wrongList.map(it => `<div class="wrong-row"><div class="wr-q">${esc(it.audio ? '🔊 ' + it.audio : it.prompt || 'Eşleştirme')}</div><div class="wr-a">✓ ${esc(answerOf(it))}</div>${it.why ? `<div class="wr-w">${esc(it.why)}</div>` : ''}</div>`).join('')}</div>` : '<p class="result-clean">Hiç hata yok. 👏</p>'}
    <div class="result-actions">${wrongList.length ? `<button class="soft-button" data-a="retryWrongs">Yanlışları tekrar çöz</button>` : ''}<button class="primary-button big" data-a="quit">Bitti</button></div>
  </div></div>`;
}

/* ---------- Oturum eylemleri ---------- */
const sessionActions = {
  quit() { if (session && !session.done && session.answered > 2 && !confirm(session.placement ? 'Seviye tespitinden çıkılsın mı? Yarım kalan sınav kaydedilmez.' : 'Alıştırmadan çıkılsın mı? İlerleme kaydedildi ama bu tur yarım kalır.')) return; endSession(true); },
  say(d) { speak(d.text, d.slow ? 0.6 : undefined); },
  next() { if (session && !session.done) nextItem(); },
  choose(d) { const it = curItem(), st = session.st; if (st.resolved || it.type !== 'mc') return; st.given = +d.i; resolveItem(st.given === it.ans); },
  ins(d) { const el = $('#type-input'); if (!el) return; const s = el.selectionStart, e = el.selectionEnd; el.value = el.value.slice(0, s) + d.ch + el.value.slice(e); el.focus(); el.setSelectionRange(s + 1, s + 1); },
  check() {
    const it = curItem(), st = session.st; if (st.resolved) return;
    if (it.type === 'type') { const el = $('#type-input'); st.given = el ? el.value : ''; if (!st.given.trim()) { el && el.focus(); return; } const r = checkTyped(st.given, it.answers, it.typo); resolveItem(r > 0, r === 1 ? 'Doğru – ama ä/ö harflerine dikkat: ' + (it.show || it.answers[0]) : r === 3 ? 'Doğru sayıldı – küçük yazım hatası. Doğrusu: ' + (it.show || it.answers[0]) : ''); }
    else if (it.type === 'build') { const given = st.picked.map(i => it.tokens[i]).join(' '); st.given = given; resolveItem(norm(given) === norm(it.answer)); }
  },
  giveup() { const it = curItem(), st = session.st; if (st.resolved) return; if (it.type === 'type') { const el = $('#type-input'); st.given = el ? el.value : ''; } resolveItem(false); },
  pickTok(d) { const st = session.st; if (st.resolved) return; st.picked.push(+d.i); render(); },
  unpick(d) { const st = session.st; if (st.resolved) return; st.picked.splice(+d.pos, 1); render(); },
  match(d) {
    const it = curItem(), st = session.st; if (st.resolved) return;
    st.flash = null;
    if (!st.sel || st.sel.side === d.side) { st.sel = { side: d.side, v: d.v }; if (d.side === 'L' && hasVoice()) speak(d.v); return render(); }
    const l = d.side === 'L' ? d.v : st.sel.v, r = d.side === 'R' ? d.v : st.sel.v;
    if (it.pairs.some(p => p[0] === l && p[1] === r)) { st.done['L' + l] = st.done['R' + r] = true; st.sel = null; if (Object.keys(st.done).length === it.pairs.length * 2) return resolveItem(st.errors <= 1, st.errors ? 'Tamamlandı (1 hata)' : ''); }
    else { st.errors++; if (!st.missed.includes(l)) st.missed.push(l); st.flash = d.side + d.v; st.sel = null; }
    render();
  },
  retryWrongs() {
    const src = session.exam ? session.items.filter(it => !session.log.some(l => l.it === it && l.ok)) : session.wrongs;
    const items = src.map(it => Object.assign({}, it, { retry: false, context: it.context }));
    items.forEach(it => { if (it.type === 'mc') { it.opts = shuffle(it.opts.slice()); it.ans = it.opts.indexOf(it.correct); } });
    const back = session.back; stopTimer(); session = null;
    startSession({ title: 'Yanlışların tekrarı', items, back });
  }
};
document.addEventListener('keydown', e => {
  if (!session || session.done || location.hash !== '#/session') return;
  const it = curItem(), st = session.st;
  if (e.key === 'Enter') {
    if (it.type === 'intro' || st.resolved) { e.preventDefault(); sessionActions.next(); }
    else if (it.type === 'type' || (it.type === 'build' && st.picked && st.picked.length)) { e.preventDefault(); sessionActions.check(); }
  } else if (it.type === 'mc' && !st.resolved && /^[1-9]$/.test(e.key) && +e.key <= it.opts.length && !e.ctrlKey && !e.metaKey) sessionActions.choose({ i: +e.key - 1 });
});
