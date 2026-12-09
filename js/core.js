// Sisu çekirdek: veri, durum, SRS, fiil çekimi, ses, yardımcılar.
'use strict';
// HAMK A2 dil sınavı: 3 Şubat 2027, Riihimäki.
const EXAM = { date: new Date(2027, 1, 3), label: '3 Şubat 2027', place: 'Riihimäki' };
const examInfo = () => EXAM;
const examDate = () => examInfo().date;
const examLabel = () => examInfo().label;
const $ = (sel, root) => (root || document).querySelector(sel);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (arr, n) => shuffle(arr).slice(0, n);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const pad = n => String(n).padStart(2, '0');
const dateKey = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const dayNum = (d = new Date()) => Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86400000 + 0.5);
const daysToExam = () => Math.max(0, dayNum(examDate()) - dayNum());

/* ---------- Veri ---------- */
const parseLines = txt => txt.trim().split('\n').map(l => l.split('|').map(s => s.trim()));
const WORDS = (() => {
  const seen = new Set(), out = [];
  for (const [fi, tr, topic, ex, exTr] of parseLines(window.SISU_WORDS_A + '\n' + window.SISU_WORDS_B)) {
    if (!fi || seen.has(fi)) continue;
    seen.add(fi); out.push({ fi, tr, topic, ex: ex || '', exTr: exTr || '' });
  }
  return out;
})();
const WORD_BY_FI = Object.fromEntries(WORDS.map(w => [w.fi, w]));
const TOPICS = window.SISU_TOPICS.map(([id, icon, label]) => ({ id, icon, label, words: WORDS.filter(w => w.topic === id) })).filter(t => t.words.length);
const TOPIC_BY_ID = Object.fromEntries(TOPICS.map(t => [t.id, t]));
const LESSON_SIZE = 6;
const LESSONS = [];
TOPICS.forEach(t => { for (let i = 0; i < t.words.length; i += LESSON_SIZE) { const ws = t.words.slice(i, i + LESSON_SIZE); if (ws.length >= 3) LESSONS.push({ id: t.id + ':' + (i / LESSON_SIZE), topic: t, n: i / LESSON_SIZE + 1, words: ws }); else if (LESSONS.length && LESSONS[LESSONS.length - 1].topic === t) LESSONS[LESSONS.length - 1].words.push(...ws); } });
const GRAMMAR = window.SISU_GRAMMAR;
const GRAMMAR_BY_ID = Object.fromEntries(GRAMMAR.map(g => [g.id, g]));
const GRAMMAR_PDF = {
  'fiil-turleri': 'Verbityypit 1 – 6 suomen kielessä.pdf', 'kisi-ekleri': 'Verbityypit 1 – 6 suomen kielessä.pdf',
  imperfekti: 'Aikamuodot.pdf', perfekti: 'Aikamuodot.pdf', pluskvamperfekti: 'Aikamuodot.pdf', passiivi: 'Aikamuodot.pdf',
  imperatiivi: 'Verbin modukset.pdf', konditionaali: 'Verbin modukset.pdf',
  haller: 'Sijamuodot.pdf', genetiivi: 'Sijamuodot.pdf', partitiivi: 'Sijamuodot.pdf', 'ic-yer': 'Sijamuodot.pdf', 'dis-yer': 'Sijamuodot.pdf',
  zaman: 'TIME (Times of the day, weekdays, months, seasons, etc.).pdf',
  soru: 'Lausetyyppejä.pdf', 'var-sahiplik': 'Lausetyyppejä.pdf', nesessiivi: 'Lausetyyppejä.pdf', 'fiil-fiil': 'Lausetyyppejä.pdf',
  fikir: 'Mielipiteen esittäminen.pdf'
};
const PDFS = ['Verbityypit 1 – 6 suomen kielessä.pdf', 'Aikamuodot.pdf', 'Verbin modukset.pdf', 'Sijamuodot.pdf', 'Lausetyyppejä.pdf', 'TIME (Times of the day, weekdays, months, seasons, etc.).pdf', 'Mielipiteen esittäminen.pdf'];
const READING = window.SISU_READING, LISTENING = window.SISU_LISTENING, WRITING = window.SISU_WRITING, SPEAKING = window.SISU_SPEAKING, SENTENCES = window.SISU_SENTENCES;
const PLACES = parseLines(window.SISU_PLACES).map(([fi, tr, ssa, sta, vn]) => ({ fi, tr, ssa, sta, vn }));

/* ---------- Okunuş ---------- */
const VOW = 'aeiouyäö';
const DIPH = ['ai', 'ei', 'oi', 'ui', 'yi', 'äi', 'öi', 'au', 'eu', 'iu', 'ou', 'ey', 'äy', 'öy', 'ie', 'uo', 'yö'];
function syllables(text) {
  return text.split(' ').map(w => {
    let out = '', seenV = false;
    for (let i = 0; i < w.length; i++) {
      const c = w[i].toLowerCase(), p = i ? w[i - 1].toLowerCase() : '', n = (w[i + 1] || '').toLowerCase();
      const cv = VOW.includes(c);
      if (i && seenV && /[a-zäöå]/.test(p)) {
        if (!cv && /[a-zäöå]/.test(c) && n && VOW.includes(n)) out += '·';
        else if (cv && VOW.includes(p) && c !== p && !DIPH.includes(p + c)) out += '·';
      }
      if (cv) seenV = true;
      if (!/[a-zäöå]/i.test(w[i])) seenV = false;
      out += w[i];
    }
    return out;
  }).join(' ');
}
const pron = fi => syllables(fi.toLowerCase()).replace(/y/g, 'ü').replace(/j/g, 'y');

/* ---------- Fiil çekimi ---------- */
const PERSONS = ['minä', 'sinä', 'hän', 'me', 'te', 'he'];
const NEG = ['en', 'et', 'ei', 'emme', 'ette', 'eivät'];
const OLLA = ['olen', 'olet', 'on', 'olemme', 'olette', 'ovat'];
const back = w => /[aou]/.test(w);
const partPl = p => p.replace(/(u|y)t$/, 'eet');
function conjugate(v) {
  const B = back(v.inf), vat = B ? 'vat' : 'vät', kaa = B ? 'kaa' : 'kää', ko = B ? 'ko' : 'kö';
  const st = v.m.slice(0, -1);
  let he;
  if (v.inf === 'olla') he = 'ovat';
  else if (v.type === 1 || v.inf === 'tehdä' || v.inf === 'nähdä') he = v.h.slice(0, -1) + vat;
  else if (v.type === 2) he = v.h + vat;
  else he = st + vat;
  const pres = [v.m, st + 't', v.h, st + 'mme', st + 'tte', he];
  const neg = NEG.map(n => n + ' ' + st);
  const ist = v.im.slice(0, -1);
  const imp = [v.im, ist + 't', v.ih, ist + 'mme', ist + 'tte', v.ih + vat];
  const pp = partPl(v.part);
  const impNeg = NEG.map((n, i) => n + ' ' + (i < 3 ? v.part : pp));
  const perf = OLLA.map((o, i) => o + ' ' + (i < 3 ? v.part : pp));
  const perfNeg = NEG.map((n, i) => n + ' ole ' + (i < 3 ? v.part : pp));
  let cs = he.slice(0, -3);
  if (v.inf === 'olla') cs = 'olisi';
  else if (v.inf === 'käydä') cs = 'kävisi';
  else if (/ie$/.test(cs)) cs = cs.slice(0, -2) + 'eisi';
  else if (/uo$/.test(cs)) cs = cs.slice(0, -2) + 'oisi';
  else if (/yö$/.test(cs)) cs = cs.slice(0, -2) + 'öisi';
  else if (cs.length > 1 && cs.slice(-1) === cs.slice(-2, -1) && VOW.includes(cs.slice(-1))) cs = cs.slice(0, -1) + 'isi';
  else if (/e$/.test(cs)) cs = cs.slice(0, -1) + 'isi';
  else if (/i$/.test(cs)) cs = cs + 'si';
  else cs = cs + 'isi';
  const cond = [cs + 'n', cs + 't', cs, cs + 'mme', cs + 'tte', cs + vat];
  const condNeg = NEG.map(n => n + ' ' + cs);
  const plStem = v.type === 1 ? v.inf.slice(0, -1) : v.type <= 3 ? v.inf.slice(0, -2) : v.inf.slice(0, -1);
  const imper = { sg: st, pl: plStem + kaa, negSg: 'älä ' + st, negPl: 'älkää ' + plStem + ko };
  let pass;
  if (v.type === 1) pass = st.replace(/[aä]$/, 'e') + (B ? 'taan' : 'tään');
  else pass = v.inf + (B ? 'an' : 'än');
  const passNeg = 'ei ' + pass.slice(0, -2);
  return { pres, neg, imp, impNeg, perf, perfNeg, cond, condNeg, imper, pass, passNeg };
}
const VERBS = parseLines(window.SISU_VERBS).map(([inf, tr, type, m, h, im, ih, part]) => { const v = { inf, tr, type: +type, m, h, im, ih, part }; v.c = conjugate(v); return v; });
const TENSES = { pres: 'Şimdiki zaman', neg: 'Şimdiki zaman · olumsuz', imp: 'Geçmiş (imperfekti)', impNeg: 'Geçmiş · olumsuz', perf: 'Perfekti', cond: 'Konditionaali' };
const TYPE_RULE = { 1: 'Tür 1: son -a/-ä atılır (+KPT)', 2: 'Tür 2: -da/-dä atılır', 3: 'Tür 3: son 2 harf atılır + e', 4: 'Tür 4: -t- düşer', 5: 'Tür 5: -ta → -tse-', 6: 'Tür 6: -ta → -ne-' };

/* ---------- Durum ---------- */
const STORE = 'sisu2';
const defaults = () => ({ srs: {}, xp: {}, goal: 40, gram: {}, lessons: {}, mist: {}, exams: [], placement: null, placementHist: [], planDone: {}, writing: {}, prac: {}, day: {}, newPerDay: 10, rate: 0.9, created: dateKey() });
let S = defaults();
try { const raw = localStorage.getItem(STORE); if (raw) S = Object.assign(defaults(), JSON.parse(raw)); } catch (e) { console.warn('Kayıt okunamadı', e); }
let saveTimer = null;
function save() { S.rev = Math.max(Date.now(), (S.rev || 0) + 1); clearTimeout(saveTimer); saveTimer = setTimeout(() => { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { toast('İlerleme kaydedilemedi (depolama dolu ya da kapalı).'); } }, 150);
  if (typeof window.sisuOnSave === 'function') { try { window.sisuOnSave(); } catch (e) { } } }
function addXp(n) { const k = dateKey(); S.xp[k] = (S.xp[k] || 0) + n; save(); }
const todayXp = () => S.xp[dateKey()] || 0;
const totalXp = () => Object.values(S.xp).reduce((a, b) => a + b, 0);
function streak() {
  let n = 0; const d = new Date();
  if (!S.xp[dateKey(d)]) d.setDate(d.getDate() - 1);
  while (S.xp[dateKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

/* ---------- SRS (aralıklı tekrar) ---------- */
const wordStatus = fi => { const c = S.srs[fi]; return !c ? 'new' : c.i >= 21 ? 'mastered' : 'learning'; };
const STATUS_LABEL = { new: 'Yeni', learning: 'Öğreniliyor', mastered: 'Öğrenildi' };
const dueWords = () => WORDS.filter(w => S.srs[w.fi] && S.srs[w.fi].d <= dayNum());
const newWords = () => WORDS.filter(w => !S.srs[w.fi]);
function newToday() { const k = dateKey(); return Object.values(S.srs).filter(c => c.c === k).length; }
function ensureCard(fi) { if (!S.srs[fi]) S.srs[fi] = { i: 0, e: 2.3, d: dayNum(), r: 0, l: 0, c: dateKey(), u: Date.now() }; return S.srs[fi]; }
// grade: 0 tekrar, 1 zor, 2 iyi, 3 kolay
function gradeCard(fi, grade) {
  const c = ensureCard(fi);
  if (grade === 0) { c.i = 0; c.e = Math.max(1.3, c.e - 0.2); c.l++; c.r = 0; }
  else if (grade === 1) { c.i = Math.max(1, Math.round(c.i * 1.2)); c.e = Math.max(1.3, c.e - 0.15); c.r++; }
  else if (grade === 2) { c.i = c.r === 0 ? 1 : c.r === 1 ? 3 : Math.max(c.i + 1, Math.round(c.i * c.e)); c.r++; }
  else { c.i = c.r === 0 ? 4 : Math.max(c.i + 2, Math.round(c.i * c.e * 1.3)); c.e = Math.min(2.8, c.e + 0.15); c.r++; }
  c.d = dayNum() + c.i; c.u = Date.now();
  save();
}
// "Biliyorum": kelime 2 ay sorulmaz ve öğrenildi sayılır; yanlışlar listesinden çıkar.
function markKnown(fi) { const c = ensureCard(fi); c.i = 60; c.e = Math.max(c.e, 2.5); c.r = Math.max(c.r, 3); c.d = dayNum() + 60; c.k = 1; c.u = Date.now(); delete S.mist[fi]; save(); }
// Geri al: kelime yeniden öğreniliyor durumuna döner ve bugün tekrar sorulur.
function unmarkKnown(fi) { const c = S.srs[fi]; if (!c) return; c.i = 1; c.r = Math.min(c.r, 1); c.d = dayNum(); c.k = 0; c.u = Date.now(); save(); }
function nextIntervalLabel(fi, grade) {
  const c = S.srs[fi] || { i: 0, e: 2.3, r: 0 };
  let i;
  if (grade === 0) return '<10 dk';
  if (grade === 1) i = Math.max(1, Math.round(c.i * 1.2));
  else if (grade === 2) i = c.r === 0 ? 1 : c.r === 1 ? 3 : Math.max(c.i + 1, Math.round(c.i * c.e));
  else i = c.r === 0 ? 4 : Math.max(c.i + 2, Math.round(c.i * c.e * 1.3));
  return i >= 30 ? Math.round(i / 30) + ' ay' : i + ' gün';
}
// Alıştırmalardaki sonuç: yanlışsa kelime bugün yeniden sorulur.
function recordWord(fi, ok) {
  if (!fi || !WORD_BY_FI[fi]) return;
  if (ok) { if (S.mist[fi]) { S.mist[fi]--; if (S.mist[fi] <= 0) delete S.mist[fi]; } }
  else { S.mist[fi] = (S.mist[fi] || 0) + 1; const c = ensureCard(fi); c.d = dayNum(); c.i = Math.min(c.i, 1); c.u = Date.now(); }
  save();
}
const mistakeWords = () => Object.keys(S.mist).map(k => WORD_BY_FI[k]).filter(Boolean);

/* ---------- Ses ---------- */
let fiVoice = null, voicesChecked = false;
function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  const vs = speechSynthesis.getVoices();
  if (vs.length) voicesChecked = true;
  fiVoice = vs.find(v => /^fi([-_]|$)/i.test(v.lang) && /natural|online/i.test(v.name)) || vs.find(v => /^fi([-_]|$)/i.test(v.lang)) || null;
}
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.addEventListener('voiceschanged', () => { loadVoices(); if (typeof onVoicesReady === 'function') onVoicesReady(); }); }
const hasVoice = () => !!fiVoice;
function speak(text, rate) {
  if (!('speechSynthesis' in window)) { toast('Bu tarayıcı sesli okumayı desteklemiyor.'); return false; }
  if (!fiVoice) loadVoices();
  if (!fiVoice) { toast('Fince ses bulunamadı. Edge tarayıcısını kullan ya da Windows Ayarlar › Saat ve dil › Konuşma’dan Fince ses ekle.'); return false; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(String(text).replace(/[·_]/g, ' ').replace(/\s+/g, ' '));
  u.voice = fiVoice; u.lang = fiVoice.lang; u.rate = rate || S.rate || 0.9;
  speechSynthesis.speak(u);
  return true;
}

/* ---------- Bildirim ---------- */
let toastTimer = null;
function toast(msg) {
  let el = $('#toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 4200);
}

/* ---------- Cevap karşılaştırma ---------- */
const norm = s => String(s).toLowerCase().replace(/[.,!?;:"“”’'()–—-]/g, ' ').replace(/\s+/g, ' ').trim();
const fold = s => norm(s).replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/å/g, 'a');
// a ile b arasında en fazla 1 harf farkı var mı (eksik, fazla, farklı ya da yer değiştirmiş iki harf)
function oneEditAway(a, b) {
  if (a === b) return true;
  const la = a.length, lb = b.length;
  if (Math.abs(la - lb) > 1) return false;
  let i = 0; while (i < la && i < lb && a[i] === b[i]) i++;
  if (la === lb) return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  return la > lb ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}
// 2 = tam doğru, 1 = sadece ä/ö hatası, 3 = 1 harflik yazım hatası (typo izinliyse), 0 = yanlış
// Typo payı sadece kelime yazmada verilir; fiil çekiminde tek harf gramerin kendisidir (puhun/puhut).
function checkTyped(input, answers, typo) {
  const n = norm(input);
  if (!n) return 0;
  if (answers.some(a => norm(a) === n)) return 2;
  if (answers.some(a => fold(a) === fold(input))) return 1;
  if (typo && !WORD_BY_FI[n] && answers.some(a => fold(a).length >= 4 && oneEditAway(fold(a), fold(input)))) return 3;
  return 0;
}
// "aramak; çalmak" → ['aramak','çalmak', tam metin]
const trVariants = tr => [tr, ...tr.split(/[;,/]/).map(s => s.replace(/\(.*?\)/g, '').trim()).filter(Boolean)];

/* ---------- Seviye tespiti ve öneriler ---------- */
const GRAM_TIERS = [
  { n: 1, label: 'Temel', ids: ['sesler', 'kisi-ekleri', 'fiil-turleri', 'olumsuz', 'haller', 'genetiivi', 'ic-yer', 'dis-yer', 'sayilar', 'soru', 'var-sahiplik', 'zamirler'] },
  { n: 2, label: 'Orta', ids: ['kpt', 'partitiivi', 'imperfekti', 'cogul', 'nesne', 'iyelik', 'sifat', 'zaman', 'nesessiivi', 'baglaclar', 'fiil-fiil', 'kelime-tipleri', 'imperatiivi'] },
  { n: 3, label: 'İleri A2', ids: ['perfekti', 'pluskvamperfekti', 'passiivi', 'konditionaali', 'rektio', 'fikir'] }
];
const GRAM_TIER = {};
GRAM_TIERS.forEach(t => t.ids.forEach(id => { GRAM_TIER[id] = t.n; }));
// Bir konunun "üstüne kurulduğu" konular (öneri gerekçesi için)
const GRAM_PREREQ = {
  kpt: ['sesler', 'fiil-turleri'], partitiivi: ['haller', 'genetiivi'], imperfekti: ['fiil-turleri', 'kpt'], cogul: ['haller', 'genetiivi'], nesne: ['genetiivi', 'haller'], iyelik: ['genetiivi', 'kisi-ekleri'],
  sifat: ['haller', 'genetiivi'], zaman: ['sayilar', 'ic-yer'], nesessiivi: ['genetiivi', 'olumsuz'], baglaclar: ['olumsuz', 'soru'], 'fiil-fiil': ['fiil-turleri', 'kisi-ekleri'],
  'kelime-tipleri': ['haller', 'zamirler'], imperatiivi: ['fiil-turleri', 'kisi-ekleri'],
  perfekti: ['imperfekti', 'partitiivi'], pluskvamperfekti: ['perfekti', 'imperfekti'], passiivi: ['fiil-turleri', 'imperfekti'], konditionaali: ['kisi-ekleri', 'imperfekti'], rektio: ['partitiivi', 'haller'], fikir: ['baglaclar', 'partitiivi']
};
// [alan, etiket, ağırlık]: üst seviye ve fiil soruları daha çok sayılır
const PLACE_AREAS = [['vocab', 'Kelime', 1], ['gram1', 'Gramer · temel', 1], ['gram2', 'Gramer · orta', 1.5], ['gram3', 'Gramer · ileri A2', 2], ['verbs', 'Fiil çekimi', 2], ['reading', 'Okuma', 1.5]];
const LEVELS = ['A1.1', 'A1.2', 'A1.3', 'A2.1', 'A2.2'];
const levelOf = pct => pct < 25 ? 'A1.1' : pct < 45 ? 'A1.2' : pct < 62 ? 'A1.3' : pct < 80 ? 'A2.1' : 'A2.2';
function placementPct(areas) {
  let ok = 0, tot = 0;
  PLACE_AREAS.forEach(([k, , w]) => { const a = areas[k]; if (a) { ok += a.ok * w; tot += a.total * w; } });
  return tot ? Math.round(ok / tot * 100) : 0;
}
// items: oturum soruları, log: [{it, ok}] → kaydedilecek sonuç
function placementRecord(items, log) {
  const areas = {}, gram = {}, topics = {};
  PLACE_AREAS.forEach(([k]) => { areas[k] = { ok: 0, total: 0 }; });
  items.forEach(it => { if (it.area && areas[it.area]) areas[it.area].total++; });
  log.forEach(l => {
    const it = l.it; if (!it.area || !areas[it.area]) return;
    if (l.ok) areas[it.area].ok++;
    if (it.gid) gram[it.gid] = !!l.ok;
    if (it.wtopic) topics[it.wtopic] = !!l.ok;
  });
  const pct = placementPct(areas);
  return { date: dateKey(), pct, level: levelOf(pct), areas, gram, topics };
}
const gramShort = id => { const g = GRAMMAR_BY_ID[id]; return id === 'imperfekti' ? 'İmperfekti' : g.t.split(':')[0].replace(/\s*\(.*\)/, '').trim(); };

// Üç liste döndürür: now (şimdi çalış), later (şimdilik çalışma), skip (atla). Hepsi {title, reason, href, kind}.
// nowAll: sınırsız "now" listesi; gram: {konuId: 'now'|'later'|'skip'} (gramer sayfası rozetleri için).
function recommend() {
  const pl = S.placement && S.placement.areas ? S.placement : null;
  const G = id => S.gram[id] || {};
  const passed = id => (G(id).best || 0) >= 80;
  const poor = id => { const g = G(id); return !passed(id) && ((g.best != null && g.best < 60) || (g.tot >= 3 && (g.ok || 0) / g.tot < 0.6)); };
  const livePct = id => { const g = G(id); return g.best != null ? g.best : g.tot ? Math.round((g.ok || 0) / g.tot * 100) : 0; };
  const area = k => { const a = pl && pl.areas[k]; return a && a.total ? a.ok / a.total : null; };
  const plGram = id => pl && pl.gram ? pl.gram[id] : undefined;
  const known = id => passed(id) || plGram(id) === true;
  const share = n => { const t = GRAM_TIERS[n - 1]; return t.ids.filter(passed).length / t.ids.length; };
  const open = n => n === 1 || (area('gram' + (n - 1)) || 0) >= 0.5 || share(n - 1) >= 0.5;
  const gHref = id => '#/grammar/' + id;
  const nowG = [], later = [], skip = [], nowW = [], skipW = [], gram = {};

  // Gramer: şimdi çalış / atla / sonra
  const weakTier = pl ? (GRAM_TIERS.find(t => open(t.n) && area('gram' + t.n) != null && area('gram' + t.n) < 0.6) || {}).n : 0;
  let starters = 0;
  GRAM_TIERS.forEach(t => {
    const tierDone = area('gram' + t.n) != null && area('gram' + t.n) >= 0.85;
    t.ids.forEach(id => {
      const title = GRAMMAR_BY_ID[id].t, wrong = plGram(id) === false;
      if (passed(id)) { skip.push({ title, reason: 'Mini testi %' + livePct(id) + ' ile geçtin — tekrar yeterli.', href: gHref(id), kind: 'gram', id, tier: t.n }); gram[id] = 'skip'; return; }
      if (poor(id) || wrong) {
        if (open(t.n)) {
          const rs = [];
          if (wrong) rs.push('Tespit sınavında yanlış yaptın.');
          if (poor(id)) rs.push('Mini testte düşük kaldın (%' + livePct(id) + ').');
          nowG.push({ title, reason: rs.join(' '), href: gHref(id), kind: 'gram', id, tier: t.n, pri: wrong ? 0 : 1 }); gram[id] = 'now'; return;
        }
      } else if (plGram(id) === true || tierDone) {
        skip.push({ title, reason: plGram(id) === true ? 'Tespit sınavında doğru yaptın — tekrar yeterli.' : 'Bu seviyeyi tespit sınavında %' + Math.round(area('gram' + t.n) * 100) + ' ile geçtin — tekrar yeterli.', href: gHref(id), kind: 'gram', id, tier: t.n }); gram[id] = 'skip'; return;
      }
      if (open(t.n)) {
        if (pl && plGram(id) === undefined && t.n === weakTier) { nowG.push({ title, reason: 'Tespit sınavında bu konudan soru çıkmadı; bu seviyede %' + Math.round(area('gram' + t.n) * 100) + ' yaptığın için sırası geldi.', href: gHref(id), kind: 'gram', id, tier: t.n, pri: 2 }); gram[id] = 'now'; }
        else if (!pl && starters < 3) { starters++; nowG.push({ title, reason: G(id).read ? 'Konuyu okudun; mini testi çöz, %80 olunca tamam.' : 'Henüz başlamadın; temel konulardan ilerle.', href: gHref(id), kind: 'gram', id, tier: t.n, pri: 3 }); gram[id] = 'now'; }
        return;
      }
      const pre = (GRAM_PREREQ[id] || []).filter(p => !known(p)).slice(0, 2).map(p => '“' + gramShort(p) + '”');
      const me = '“' + gramShort(id) + '”';
      const reason = pre.length === 2 ? `Önce ${pre[0]} ve ${pre[1]} otursun; ${me} bunların üstüne kurulur.` : pre.length === 1 ? `Önce ${pre[0]} otursun; ${me} onun üstüne kurulur.` : `Önce ${GRAM_TIERS[t.n - 2].label.toLowerCase()} seviyedeki konular oturmalı; ${me} onların üstüne kurulur.`;
      later.push({ title, reason, href: gHref(id), kind: 'gram', id, tier: t.n }); gram[id] = 'later';
    });
  });
  nowG.sort((a, b) => a.tier - b.tier || a.pri - b.pri);

  // Kelime konuları
  if (pl && pl.topics) TOPICS.forEach(t => {
    if (pl.topics[t.id] === undefined) return;
    const ls = LESSONS.filter(l => l.topic === t), allDone = ls.length && ls.every(l => S.lessons[l.id]);
    const href = '#/learn/' + t.id;
    if (pl.topics[t.id] === false) { if (!allDone) nowW.push({ title: t.icon + ' ' + t.label + ' kelimeleri', reason: 'Tespit sınavında bu konudan bir kelimeyi bilemedin; derslerini yap.', href, kind: 'word', id: t.id }); }
    else skipW.push({ title: t.icon + ' ' + t.label + ' kelimeleri', reason: 'Tespit sınavında doğru yaptın — tekrar yeterli.', href, kind: 'word', id: t.id });
  });

  // Fiil çekimi ve okuma
  const extra = [];
  if (area('verbs') != null && area('verbs') < 0.5) extra.push({ title: 'Fiil çekimi antrenmanı', reason: `Tespit sınavında fiil çekimi: ${pl.areas.verbs.ok} / ${pl.areas.verbs.total}. “Çekim antrenmanı” sekmesinde bol alıştır.`, href: '#/verbs', kind: 'verbs' });
  const readDone = READING.filter((_, i) => (S.prac['r' + i] || 0) >= 70).length;
  if (area('reading') != null && area('reading') < 0.5 && readDone < 2) extra.push({ title: 'Okuma pratiği', reason: `Tespit sınavında okuma: ${pl.areas.reading.ok} / ${pl.areas.reading.total}. Önce soruları oku, sonra metinde cevabı ara.`, href: '#/reading', kind: 'reading' });

  // Birleştir: tekrarlar en üstte
  const due = dueWords().length, top = [];
  if (due >= 20) top.push({ title: 'Önce tekrarları bitir', reason: due + ' kelime tekrarı bekliyor; yeni konuya geçmeden önce eritmek en kârlısı.', href: '#/review', kind: 'srs' });
  const gMax = top.length ? 2 : 3, ev = extra.filter(e => e.kind === 'verbs'), er = extra.filter(e => e.kind === 'reading');
  const nowAll = [...top, ...nowG.slice(0, gMax), ...ev, ...nowW.slice(0, 1), ...er, ...nowW.slice(1, 2), ...nowG.slice(gMax)];
  return { now: nowAll.slice(0, 6), nowAll, later: later.slice(0, 8), laterTotal: later.length, skip: [...skip, ...skipW], gram, hasPlacement: !!pl };
}
