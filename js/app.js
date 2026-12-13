// Sisu arayüz: sayfalar, yönlendirme, olaylar.
'use strict';
const ui = { wordQ: '', wordTopic: '', wordStatus: '', wordLimit: 60, openWord: null, quiz: { src: 'all', topics: new Set(), kind: 'mix', len: 10 }, verbTab: 'table', verbQ: '', verbType: 0, openVerb: null, trainTense: 'pres', trainType: 0, gramQ: '', read: {}, listen: {}, shown: {}, review: null, more: false };
const NAV = [['home', '⌂', 'Ana sayfa'], ['learn', '★', 'Dersler'], ['words', '▤', 'Kelimeler'], ['grammar', '✎', 'Gramer'], ['verbs', '⚡', 'Fiiller'], ['practice', '◈', 'Pratik'], ['exam', '🎯', 'Sınav'], ['progress', '◔', 'İlerleme']];
const MOBILE_NAV = ['home', 'learn', 'words', 'grammar', 'practice'];
const MORE_NAV = [['plan', '🗓️', 'Sınav planı', '8 haftalık plan ve haftalık hedefler'], ['verbs', '⚡', 'Fiiller', 'Fiil çekimleri ve alıştırma'], ['exam', '🎯', 'Sınav', 'Deneme sınavı ve sınav bilgisi'], ['placement', '🧭', 'Seviye tespiti', 'Hangi konulardan başlayacağını öğren'], ['progress', '◔', 'İlerleme ve eşitleme', 'İstatistikler, ayarlar, yedek, cihazlar arası eşitleme']];
const routeOf = () => { const p = (location.hash || '#/home').replace(/^#\/?/, '').split('/').map(decodeURIComponent); return { name: p[0] || 'home', arg: p[1] }; };
const go = path => { if (location.hash === path) render(); else location.hash = path; };
const today = () => { const k = dateKey(); if (S.day.k !== k) S.day = { k }; return S.day; };
const markDay = key => { today()[key] = true; save(); };
const gramPct = id => (S.gram[id] && S.gram[id].best) || 0;
const learnedCount = () => Object.keys(S.srs).filter(k => WORD_BY_FI[k]).length;
const masteredCount = () => WORDS.filter(w => wordStatus(w.fi) === 'mastered').length;
const nextLesson = () => LESSONS.find(l => !S.lessons[l.id]);
const nextGrammar = () => GRAMMAR.find(g => gramPct(g.id) < 80);
const PRACTICE = [['reading', '📖', 'Okuma', 'Duyuru, mesaj ve ilan metinleri'], ['listening', '🎧', 'Dinleme', 'Anons, diyalog ve sesli mesaj'], ['writing', '✍️', 'Yazma', 'Mesaj, davet, fikir yazısı'], ['speaking', '🗣️', 'Konuşma', 'Sesli cevap ve model anlatım'], ['sentences', '🧩', 'Cümle kur', 'Kelimeleri doğru sıraya diz']];
const ring = (pct, label) => `<div class="ring" style="--progress:${Math.min(100, pct)}%"><span>${label}</span></div>`;

/* ================= Kabuk ================= */
function shell(content, name) {
  const date = new Intl.DateTimeFormat('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  const st = streak(), cur = NAV.find(n => n[0] === name) || NAV.find(n => name.startsWith(n[0])) || ['', '', name === 'placement' ? 'Seviye tespiti' : name === 'plan' ? 'Sınav planı' : name === 'sweep' ? 'Bildiklerini ayıkla' : ''];
  const parent = { quiz: 'words', review: 'words', sweep: 'words', reading: 'practice', listening: 'practice', writing: 'practice', speaking: 'practice', placement: 'exam' }[name] || name;
  const week = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return { l: 'PSÇPCCP'[(d.getDay() + 6) % 7], on: !!S.xp[dateKey(d)] }; });
  return `<div class="app"><aside class="sidebar"><a class="brand" href="#/home"><div class="brand-mark">S</div><div><div class="brand-name">sisu</div><div class="brand-tag">Fince A2</div></div></a>
    <div class="nav-label">Çalışma alanı</div><nav class="nav">${NAV.map(([p, i, l]) => `<a class="${parent === p ? 'active' : ''}" href="#/${p}"><span class="nav-icon">${i}</span>${l}</a>`).join('')}</nav>
    <div class="side-spacer"></div>
    <div class="streak-card"><div class="streak-top"><span>${st} günlük seri</span><span class="streak-fire">${st ? '🔥' : '🌱'}</span></div><p>${todayXp() >= S.goal ? 'Bugünkü hedef tamam. Harika!' : `Bugün ${todayXp()} / ${S.goal} XP`}</p><div class="streak-days">${week.map(d => `<span class="day-dot ${d.on ? 'done' : ''}">${d.l}</span>`).join('')}</div></div>
    <div class="sidebar-foot">Sınava <b>${daysToExam()} gün</b><br/>${examLabel()}</div></aside>
    <main class="main"><div class="topbar"><div class="crumb">Sisu / <b>${esc(cur[2] || 'Çalışma')}</b></div><div class="top-actions"><span class="date-label">${date}</span>${typeof syncPillHtml === 'function' ? syncPillHtml() : ''}<a class="pill" href="#/progress" title="Günlük hedef">⚡ ${todayXp()} / ${S.goal} XP</a><a class="pill" href="#/progress" title="Seri">🔥 ${st}</a></div></div>
    <div class="view">${content}</div></main>
    <div class="more-backdrop ${ui.more ? 'open' : ''}" data-a="moreToggle"></div>
    <div class="more-sheet ${ui.more ? 'open' : ''}" role="menu">${MORE_NAV.map(([p, i, l, d]) => `<a class="more-item ${name === p ? 'active' : ''}" href="#/${p}" data-a="moreClose" role="menuitem"><span class="more-icon">${i}</span><span class="more-main"><b>${l}</b><small>${d}</small></span></a>`).join('')}</div>
    <nav class="mobile-nav">${MOBILE_NAV.map(p => { const n = NAV.find(x => x[0] === p); return `<a class="${parent === p ? 'active' : ''}" href="#/${p}"><span>${n[1]}</span><span>${n[2]}</span></a>`; }).join('')}<button class="${MORE_NAV.some(m => m[0] === name) ? 'active' : ''}" data-a="moreToggle" aria-expanded="${!!ui.more}"><span>☰</span><span>Daha</span></button></nav></div>`;
}

/* ================= Ana sayfa ================= */
function homeView() {
  const days = daysToExam();
  const weak = GRAMMAR.filter(g => S.gram[g.id] && S.gram[g.id].tot >= 3).map(g => ({ g, r: (S.gram[g.id].ok || 0) / S.gram[g.id].tot })).filter(x => x.r < 0.7).sort((a, b) => a.r - b.r).slice(0, 3);
  const mist = mistakeWords().slice(0, 5);
  const wod = WORDS[dayNum() % WORDS.length];
  return `<div class="welcome"><div><div class="eyebrow">Tervetuloa takaisin</div><h1>Hyvää päivää! <em>Sınava ${days} gün.</em></h1><p>8 haftalık plan: haftada en az 6 gün, günde 60–75 dakika. Bir günü kaçırırsan telafi etme, kaldığın yerden devam et.</p></div><div class="level-pill">A2 hedefi · ${examLabel()}</div></div>
  ${planHomeHtml()}
  ${homePlacementCard()}
  <div class="section-head"><h3>Durumun</h3><a class="text-link" href="#/progress">Ayrıntılı ilerleme →</a></div>
  <div class="stats four"><div class="stat"><div class="stat-top">Günlük hedef <span class="stat-emoji">⚡</span></div><div class="stat-value">${todayXp()}<small> / ${S.goal} XP</small></div></div><div class="stat"><div class="stat-top">Seri <span class="stat-emoji">🔥</span></div><div class="stat-value">${streak()}<small> gün</small></div></div><div class="stat"><div class="stat-top">Çalışılan kelime <span class="stat-emoji">📚</span></div><div class="stat-value">${learnedCount()}<small> / ${WORDS.length}</small></div></div><div class="stat"><div class="stat-top">Gramer konusu <span class="stat-emoji">✎</span></div><div class="stat-value">${GRAMMAR.filter(g => gramPct(g.id) >= 80).length}<small> / ${GRAMMAR.length}</small></div></div></div>
  <div class="bottom-grid"><div class="panel"><div class="panel-heading"><h3>Zayıf noktaların</h3><a class="tiny-link" href="#/quiz">Yanlışlardan quiz</a></div>
    ${weak.length || mist.length ? weak.map(x => `<a class="word-row" href="#/grammar/${x.g.id}"><div class="word-icon">✎</div><div class="word-main"><div class="word-fi">${esc(x.g.t)}</div><div class="word-tr">Doğruluk %${Math.round(x.r * 100)} · konuyu tekrar oku</div></div><span class="word-tag">Gramer</span></a>`).join('') + mist.map(w => `<div class="word-row"><div class="word-icon">${esc(w.fi[0].toUpperCase())}</div><div class="word-main"><div class="word-fi">${esc(w.fi)}</div><div class="word-tr">${esc(w.tr)}</div></div><span class="word-tag">${S.mist[w.fi]} hata</span></div>`).join('') : '<div class="empty">Henüz veri yok. Birkaç alıştırma çözünce en çok zorlandığın kelime ve konular burada görünür.</div>'}</div>
  <div class="panel"><div class="panel-heading"><h3>Günün kelimesi</h3><button class="sound" data-a="say" data-text="${esc(wod.fi)}" aria-label="Dinle">🔊</button></div><div class="wod-word">${esc(wod.fi)}</div><div class="flash-pron">${esc(pron(wod.fi))}</div><div class="wod-tr">${esc(wod.tr)}</div><div class="goal-line"></div><div class="goal-note"><span>💡</span><span><b>${esc(wod.ex)}</b><br>${esc(wod.exTr)}</span></div></div></div>`;
}

/* ================= Dersler ================= */
function learnView(arg) {
  const only = arg && TOPIC_BY_ID[arg], topics = only ? [only] : TOPICS;
  const nl = nextLesson(), doneN = LESSONS.filter(l => S.lessons[l.id]).length;
  return `${only ? '<a class="back-link" href="#/learn">← Tüm dersler</a>' : ''}<h1 class="page-title">Dersler</h1><p class="page-sub">${LESSONS.length} kısa ders, ${WORDS.length} kelime. Her derste 6 yeni kelime: önce tanış, sonra seç, eşleştir, yaz ve dinle. Bitirdiğin kelimeler otomatik olarak tekrar listene girer.</p>
  <div class="exam-goal"><b>${doneN} / ${LESSONS.length} ders tamamlandı.</b> Sınava ${daysToExam()} gün var: günde ${Math.max(1, Math.ceil((LESSONS.length - doneN) / Math.max(1, daysToExam() - 14)))} ders yaparsan son iki haftayı sadece tekrara ayırabilirsin.</div>
  ${topics.map(t => { const ls = LESSONS.filter(l => l.topic === t), dn = ls.filter(l => S.lessons[l.id]).length; return `<section class="unit"><div class="unit-head"><span class="unit-icon">${t.icon}</span><div class="unit-title"><b>${esc(t.label)}</b><small>${t.words.length} kelime · ${dn} / ${ls.length} ders</small></div><div class="bar small"><i style="width:${Math.round(dn / ls.length * 100)}%"></i></div></div><div class="lesson-path">${ls.map(l => { const s = S.lessons[l.id]; return `<button class="lesson-dot ${s ? 'done' : ''} ${nl === l ? 'next' : ''}" data-a="lesson" data-id="${l.id}" title="${esc(l.words.map(w => w.fi).join(', '))}">${s ? (s >= 90 ? '★' : '✓') : l.n}</button>`; }).join('')}</div></section>`; }).join('')}`;
}
function startLesson(id) {
  const l = LESSONS.find(x => x.id === id); if (!l) return;
  const ws = l.words, items = [];
  // 3'erli gruplar hâlinde: tanıt → seç
  for (let i = 0; i < ws.length; i += 3) { const g = ws.slice(i, i + 3); g.forEach(w => items.push({ type: 'intro', w, say: w.fi })); shuffle(g).forEach(w => items.push(exFiTr(w))); }
  items.push(exMatch(sample(ws, Math.min(5, ws.length))));
  shuffle(ws).forEach(w => items.push(exTrFi(w)));
  sample(ws, 3).forEach(w => { const c = exCloze(w); if (c) items.push(c); });
  if (hasVoice()) sample(ws, 2).forEach(w => items.push(exListen(w)));
  sample(ws, 3).forEach(w => items.push(exType(w)));
  startSession({ title: l.topic.label + ' · Ders ' + l.n, items, back: '#/learn', onFinish(r) { S.lessons[l.id] = Math.max(S.lessons[l.id] || 0, Math.max(1, r.pct)); ws.forEach(w => { if (!S.srs[w.fi]) { ensureCard(w.fi); S.srs[w.fi].d = dayNum() + 1; S.srs[w.fi].i = 1; S.srs[w.fi].r = 1; } }); markDay('lesson'); } });
}

/* ================= Kelimeler ================= */
function filteredWords() {
  const q = ui.wordQ.trim().toLowerCase();
  return WORDS.filter(w => (!ui.wordTopic || w.topic === ui.wordTopic) && (!ui.wordStatus || (ui.wordStatus === 'mist' ? S.mist[w.fi] : wordStatus(w.fi) === ui.wordStatus)) && (!q || w.fi.toLowerCase().includes(q) || w.tr.toLowerCase().includes(q)));
}
function wordListHtml() {
  const list = filteredWords(), shown = list.slice(0, ui.wordLimit);
  if (!list.length) return '<div class="empty">Bu filtreyle kelime bulunamadı.</div>';
  return shown.map(w => { const st = wordStatus(w.fi), open = ui.openWord === w.fi; return `<div class="word-row clickable ${open ? 'open' : ''}" data-a="openWord" data-fi="${esc(w.fi)}"><span class="status-dot ${st}" title="${STATUS_LABEL[st]}"></span><div class="word-main"><div class="word-fi">${esc(w.fi)} <span class="word-pron">${esc(pron(w.fi))}</span></div><div class="word-tr">${esc(w.tr)}</div>${open ? `<div class="word-ex"><b>${esc(w.ex)}</b> <button class="sound" data-a="say" data-text="${esc(w.ex)}" aria-label="Cümleyi dinle">🔊</button><br>${esc(w.exTr)}<div class="word-meta">${STATUS_LABEL[st]}${S.srs[w.fi] ? ` · sonraki tekrar: ${Math.max(0, S.srs[w.fi].d - dayNum())} gün sonra` : ''}${S.mist[w.fi] ? ` · ${S.mist[w.fi]} hata` : ''}</div><div class="know-row">${st === 'mastered' ? `<button class="soft-button small" data-a="unknowWord" data-fi="${esc(w.fi)}">↺ Tekrar listesine geri al</button>` : `<button class="soft-button small" data-a="knowWord" data-fi="${esc(w.fi)}">✓ Biliyorum, 2 ay sorma</button>`}</div></div>` : ''}</div><span class="word-tag">${esc(TOPIC_BY_ID[w.topic].label)}</span><button class="sound" data-a="say" data-text="${esc(w.fi)}" aria-label="Dinle">🔊</button></div>`; }).join('') + (list.length > shown.length ? `<button class="soft-button more" data-a="moreWords">${list.length - shown.length} kelime daha göster</button>` : '');
}
function wordsView() {
  const due = dueWords().length;
  return `<h1 class="page-title">Kelimeler</h1><p class="page-sub">${WORDS.length} kelime ve ifade · ${learnedCount()} çalışıldı · ${masteredCount()} kalıcı öğrenildi. Bir kelimeye dokununca örnek cümlesi açılır.</p>
  <div class="action-cards"><a class="action-card" href="#/review"><span class="ac-icon">🔁</span><b>Akıllı tekrar</b><small>${due ? due + ' kelime bekliyor' : 'Bekleyen yok · yeni kelime ekle'}</small></a><a class="action-card" href="#/quiz"><span class="ac-icon">◈</span><b>Kelime quizi</b><small>Konu, tür ve uzunluk seç</small></a><a class="action-card" href="#/sweep"><span class="ac-icon">✓</span><b>Bildiklerini ayıkla</b><small>Kolay kelimeleri hızlıca tekrardan çıkar</small></a></div>
  <div class="toolbar"><input id="word-search" class="search" placeholder="Fince ya da Türkçe ara…" value="${esc(ui.wordQ)}" data-in="wordQ" aria-label="Kelime ara"/><select class="filter" data-ch="wordTopic" aria-label="Konu"><option value="">Tüm konular</option>${TOPICS.map(t => `<option value="${t.id}" ${ui.wordTopic === t.id ? 'selected' : ''}>${t.icon} ${esc(t.label)} (${t.words.length})</option>`).join('')}</select><select class="filter" data-ch="wordStatus" aria-label="Durum"><option value="">Tüm durumlar</option>${[['new', 'Yeni'], ['learning', 'Öğreniliyor'], ['mastered', 'Öğrenildi'], ['mist', 'Yanlış yaptıklarım']].map(([v, l]) => `<option value="${v}" ${ui.wordStatus === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
  <div class="legend"><span><i class="status-dot new"></i>Yeni</span><span><i class="status-dot learning"></i>Öğreniliyor</span><span><i class="status-dot mastered"></i>Öğrenildi</span><span id="word-count">${filteredWords().length} sonuç</span></div>
  <div class="word-list" id="word-list">${wordListHtml()}</div>`;
}

/* ---------- Kelime quizi ---------- */
function quizPool() {
  const q = ui.quiz;
  if (q.src === 'mist') return mistakeWords();
  if (q.src === 'learned') return WORDS.filter(w => S.srs[w.fi]);
  if (q.src === 'topics') return WORDS.filter(w => q.topics.has(w.topic));
  return WORDS;
}
function quizView() {
  const q = ui.quiz, pool = quizPool();
  const opt = (group, val, label, extra = '') => `<button class="chip ${q[group] === val ? 'on' : ''}" data-a="quizSet" data-k="${group}" data-v="${val}">${label}${extra}</button>`;
  return `<h1 class="page-title">Kelime quizi</h1><p class="page-sub">Yanlış yaptığın soru turun sonunda bir kez daha sorulur; yanlış kelimeler tekrar listene eklenir.</p>
  <div class="panel setup"><h3>1 · Hangi kelimeler?</h3><div class="chips">${opt('src', 'all', 'Tüm kelimeler', ` · ${WORDS.length}`)}${opt('src', 'learned', 'Çalıştıklarım', ` · ${learnedCount()}`)}${opt('src', 'mist', 'Yanlışlarım', ` · ${mistakeWords().length}`)}${opt('src', 'topics', 'Konu seç')}</div>
  ${q.src === 'topics' ? `<div class="chips topics">${TOPICS.map(t => `<button class="chip ${q.topics.has(t.id) ? 'on' : ''}" data-a="quizTopic" data-id="${t.id}">${t.icon} ${esc(t.label)}</button>`).join('')}</div>` : ''}
  <h3>2 · Soru türü</h3><div class="chips">${opt('kind', 'mix', 'Karışık')}${opt('kind', 'fitr', 'Fince → Türkçe')}${opt('kind', 'trfi', 'Türkçe → Fince')}${opt('kind', 'type', 'Yazarak')}${opt('kind', 'listen', 'Dinleyerek')}${opt('kind', 'cloze', 'Cümlede boşluk')}</div>
  <h3>3 · Kaç soru?</h3><div class="chips">${[10, 20, 30].map(n => opt('len', n, n + ' soru')).join('')}</div>
  <div class="setup-foot"><span>${pool.length ? `${pool.length} kelimelik havuz` : 'Bu seçimde kelime yok'}</span><button class="primary-button big" data-a="quizStart" ${pool.length ? '' : 'disabled'}>Quizi başlat →</button></div></div>`;
}
function startQuiz() {
  const q = ui.quiz, pool = quizPool(); if (!pool.length) return;
  if (q.kind === 'listen' && !hasVoice()) { toast('Dinleme için Fince ses gerekiyor. Edge tarayıcısını dene.'); return; }
  const ws = sample(pool, Math.min(+q.len, pool.length));
  const makers = { fitr: exFiTr, trfi: exTrFi, type: exType, listen: w => Math.random() < 0.5 ? exListen(w) : exDictation(w), cloze: w => exCloze(w) || exTrFi(w) };
  const mixKinds = ['fitr', 'trfi', 'trfi', 'type', 'cloze'].concat(hasVoice() ? ['listen'] : []);
  let items = ws.map(w => makers[q.kind === 'mix' ? pick(mixKinds) : q.kind](w));
  if (q.kind === 'mix' && ws.length >= 10) items.splice(5, 0, exMatch(sample(ws, 5)));
  startSession({ title: 'Kelime quizi', items, back: '#/quiz', onFinish() { markDay('review'); } });
}

/* ---------- Akıllı tekrar (SRS) ---------- */
function buildReview(addNew) {
  const due = shuffle(dueWords()).slice(0, 40).map(w => w.fi);
  const room = Math.max(0, S.newPerDay - newToday());
  const fresh = addNew || !due.length ? newWords().slice(0, addNew ? S.newPerDay : room).map(w => w.fi) : [];
  ui.review = { queue: [...due, ...fresh], fresh: new Set(fresh), i: 0, shown: false, done: 0, again: 0 };
}
function reviewView() {
  if (!ui.review) buildReview(false);
  const r = ui.review, due = dueWords().length;
  if (r.i >= r.queue.length) {
    const fin = r.done > 0;
    return `<h1 class="page-title">Akıllı tekrar</h1><div class="panel center"><div class="result-emoji">${fin ? '✅' : '🌿'}</div><h2>${fin ? `${r.done} kart tamamlandı` : 'Bugün bekleyen tekrar yok'}</h2><p class="page-sub">${fin ? 'Kelimeler, unutmaya başlayacağın gün tekrar karşına çıkacak.' : 'Tekrar zamanı gelen kelime olmadığında yeni kelime ekleyebilirsin.'}${due ? ` Şu an ${due} kart daha bekliyor.` : ''}</p><div class="result-actions">${due ? '<button class="primary-button big" data-a="reviewMore">Devam et</button>' : ''}${newWords().length ? `<button class="${due ? 'soft-button' : 'primary-button big'}" data-a="reviewNew">${S.newPerDay} yeni kelime ekle</button>` : ''}<a class="soft-button" href="#/words">Kelimelere dön</a></div></div>
    <div class="panel info"><b>Nasıl çalışır?</b> Her kartı kendi kendine cevapla, sonra ne kadar kolay hatırladığını seç. “Tekrar” dersen kart birkaç dakika sonra yine gelir; “İyi” ve “Kolay” dedikçe aralık 1 gün → 3 gün → 1 hafta → 1 ay diye uzar. 21 günü geçen kelime “öğrenildi” sayılır.</div>`;
  }
  const w = WORD_BY_FI[r.queue[r.i]], isNew = r.fresh.has(w.fi) && !S.srs[w.fi];
  return `<h1 class="page-title">Akıllı tekrar</h1><p class="page-sub">${r.i + 1} / ${r.queue.length} · ${isNew ? 'yeni kelime' : STATUS_LABEL[wordStatus(w.fi)].toLowerCase()}</p>
  <div class="flash-wrap"><div class="quiz-progress"><i style="width:${Math.round(r.i / r.queue.length * 100)}%"></i></div>
  <div class="flash-card" ${r.shown ? '' : 'data-a="reveal" role="button" tabindex="0"'}><div class="flash-label">${isNew ? 'Yeni kelime' : esc(TOPIC_BY_ID[w.topic].label)}</div><div class="flash-word">${esc(w.fi)}</div><div class="flash-pron">${esc(pron(w.fi))} <button class="sound" data-a="say" data-text="${esc(w.fi)}" aria-label="Dinle">🔊</button></div>
  ${r.shown ? `<div class="flash-answer">${esc(w.tr)}</div><div class="flash-example"><b>${esc(w.ex)}</b> <button class="sound" data-a="say" data-text="${esc(w.ex)}" aria-label="Cümleyi dinle">🔊</button><br>${esc(w.exTr)}</div>` : '<div class="flash-hint">Anlamını düşün, sonra karta dokun (Boşluk)</div>'}</div>
  ${r.shown ? `<div class="grade-row">${[['Tekrar', 'again'], ['Zor', 'hard'], ['İyi', 'good'], ['Kolay', 'easy']].map(([l, c], g) => `<button class="grade ${c}" data-a="grade" data-g="${g}"><b>${l}</b><small>${nextIntervalLabel(w.fi, g)}</small><span class="key">${g + 1}</span></button>`).join('')}</div>` : `<div class="flash-actions"><button class="primary-button big" data-a="reveal">Cevabı göster</button></div>`}
  <div class="know-row center"><button class="text-link" data-a="knowReview">✓ Bunu zaten biliyorum, 2 ay sorma <span class="key">B</span></button></div></div>`;
}
function knowReview() {
  const r = ui.review; if (!r || r.i >= r.queue.length) return;
  const fi = r.queue[r.i]; markKnown(fi); addXp(1); r.done++;
  r.queue = r.queue.filter((x, j) => j <= r.i || x !== fi); r.i++; r.shown = false;
  if (r.i >= r.queue.length) markDay('review');
  toast(`“${fi}” öğrenildi sayıldı. Kelimeler sayfasından geri alabilirsin.`); render();
}

/* ---------- Bildiklerini ayıkla ---------- */
const sweepPool = (src, topic) => WORDS.filter(w => (!topic || w.topic === topic) && (src === 'new' ? !S.srs[w.fi] : S.srs[w.fi] && wordStatus(w.fi) !== 'mastered'));
function sweepView() {
  const sw = ui.sweep;
  if (sw && sw.i < sw.queue.length) {
    const w = WORD_BY_FI[sw.queue[sw.i]];
    return `<h1 class="page-title">Bildiklerini ayıkla</h1><p class="page-sub">${sw.i + 1} / ${sw.queue.length} · ${sw.known.length} biliyorum · ${sw.unknown.length} bilmiyorum</p>
    <div class="flash-wrap"><div class="quiz-progress"><i style="width:${Math.round(sw.i / sw.queue.length * 100)}%"></i></div>
    <div class="flash-card" ${sw.shown ? '' : 'data-a="sweepShow" role="button" tabindex="0"'}><div class="flash-label">${esc(TOPIC_BY_ID[w.topic].label)}</div><div class="flash-word">${esc(w.fi)}</div><div class="flash-pron">${esc(pron(w.fi))} <button class="sound" data-a="say" data-text="${esc(w.fi)}" aria-label="Dinle">🔊</button></div>
    ${sw.shown ? `<div class="flash-answer">${esc(w.tr)}</div>` : '<div class="flash-hint">Anlamından emin değilsen karta dokun</div>'}</div>
    <div class="sweep-row"><button class="grade again" data-a="sweepAns" data-k="0"><b>✗ Bilmiyorum</b><small>normal tekrarda kalır</small><span class="key">2</span></button><button class="grade easy" data-a="sweepAns" data-k="1"><b>✓ Biliyorum</b><small>2 ay sorulmaz</small><span class="key">1</span></button></div>
    <div class="know-row center">${sw.hist.length ? '<button class="text-link" data-a="sweepUndo">← Geri al</button> · ' : ''}<button class="text-link" data-a="sweepStop">Bitir</button></div></div>`;
  }
  const src = ui.sweepSrc || 'started', topic = ui.sweepTopic || '', pool = sweepPool(src, topic);
  const started = sweepPool('started', topic).length, fresh = sweepPool('new', topic).length;
  const summary = sw ? `<div class="panel center"><div class="result-emoji">✅</div><h2>${sw.known.length} kelime öğrenildi sayıldı</h2><p class="page-sub">${sw.unknown.length} kelimeyi bilmediğini söyledin.${sw.src === 'new' && sw.unknown.length ? ' İstersen bunları hemen tekrar listene ekle; bugünden itibaren sorulur.' : ' Bunlar normal tekrarda karşına çıkmaya devam edecek.'}</p><div class="result-actions">${sw.src === 'new' && sw.unknown.length && !sw.added ? `<button class="primary-button big" data-a="sweepAdd">${sw.unknown.length} kelimeyi tekrar listesine ekle</button>` : ''}<a class="soft-button" href="#/review">Akıllı tekrara git</a></div></div>` : '';
  return `<h1 class="page-title">Bildiklerini ayıkla</h1><p class="page-sub">Kelimeleri hızlıca geç: anında bildiklerine “Biliyorum” de, 2 ay boyunca sorulmasınlar ve tekrar sırası gerçekten zorlandığın kelimelere kalsın.</p>
  ${summary}
  <div class="panel setup"><h3>1 · Hangi kelimeler?</h3><div class="chips"><button class="chip ${src === 'started' ? 'on' : ''}" data-a="uiSet" data-k="sweepSrc" data-v="started">Başladığım kelimeler · ${started}</button><button class="chip ${src === 'new' ? 'on' : ''}" data-a="uiSet" data-k="sweepSrc" data-v="new">Henüz görmediğim kelimeler · ${fresh}</button></div>
  <h3>2 · Konu</h3><select class="filter" data-ch="sweepTopic" aria-label="Konu"><option value="">Tüm konular</option>${TOPICS.map(t => `<option value="${t.id}" ${topic === t.id ? 'selected' : ''}>${t.icon} ${esc(t.label)}</option>`).join('')}</select>
  <div class="setup-foot"><span>${pool.length ? `${Math.min(pool.length, 50)} kelime${pool.length > 50 ? ` (toplam ${pool.length}, 50’şer gider)` : ''}` : 'Bu seçimde kelime yok'}</span><button class="primary-button big" data-a="sweepStart" ${pool.length ? '' : 'disabled'}>Başla →</button></div></div>
  <div class="panel info"><b>Dürüst ol:</b> sadece görür görmez anlamını bildiğin kelimelere “Biliyorum” de. Bir saniye bile düşünüyorsan “Bilmiyorum” de; o kelime tekrarda kalsın. Yanlışlıkla işaretlediğin bir kelimeyi Kelimeler sayfasında açıp geri alabilirsin.</div>`;
}
function sweepAnswer(known) {
  const sw = ui.sweep; if (!sw || sw.i >= sw.queue.length) return;
  const fi = sw.queue[sw.i], prev = S.srs[fi] ? Object.assign({}, S.srs[fi]) : null, prevMist = S.mist[fi];
  sw.hist.push({ fi, prev, prevMist, known });
  if (known) { markKnown(fi); sw.known.push(fi); } else sw.unknown.push(fi);
  sw.i++; sw.shown = false;
  if (sw.i >= sw.queue.length && sw.known.length) addXp(Math.min(20, sw.known.length));
  render();
}
function sweepUndo() {
  const sw = ui.sweep, h = sw && sw.hist.pop(); if (!h) return;
  if (h.known) { if (h.prev) S.srs[h.fi] = h.prev; else delete S.srs[h.fi]; if (h.prevMist) S.mist[h.fi] = h.prevMist; sw.known.pop(); save(); } else sw.unknown.pop();
  sw.i--; sw.shown = false; render();
}
function gradeReview(g) {
  const r = ui.review, fi = r.queue[r.i];
  gradeCard(fi, g); addXp(g === 0 ? 0 : 1);
  if (g === 0) { r.queue.push(fi); r.again++; } else r.done++;
  r.i++; r.shown = false;
  if (r.i >= r.queue.length) markDay('review');
  render();
}

/* ================= Gramer ================= */
const HAS_PDFS = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
function grammarView() {
  const q = ui.gramQ.trim().toLowerCase();
  const match = g => !q || (g.t + ' ' + g.fi + ' ' + g.sum).toLowerCase().includes(q);
  const read = GRAMMAR.filter(g => S.gram[g.id] && S.gram[g.id].read).length, ok = GRAMMAR.filter(g => gramPct(g.id) >= 80).length, ng = nextGrammar();
  let n = 0;
  const rec = recommend(), RB = { now: 'Önerilen', later: 'Sonra', skip: 'Biliyorsun' };
  return `<h1 class="page-title">Gramer</h1><p class="page-sub">A2 için gereken ${GRAMMAR.length} konu. Her konu aynı düzende: kısa özet → Türkçe ile karşılaştırma → kural tablosu → örnekler → sık hatalar → mini test.</p>
  <div class="stats"><div class="stat"><div class="stat-top">Okunan konu <span class="stat-emoji">📖</span></div><div class="stat-value">${read}<small> / ${GRAMMAR.length}</small></div></div><div class="stat"><div class="stat-top">Testi geçilen (%80+) <span class="stat-emoji">✅</span></div><div class="stat-value">${ok}<small> / ${GRAMMAR.length}</small></div></div><div class="stat"><div class="stat-top">Sıradaki konu <span class="stat-emoji">➜</span></div><div class="stat-next">${ng ? `<a href="#/grammar/${ng.id}">${esc(ng.t)}</a>` : 'Hepsi tamam 🎉'}</div></div></div>
  <div class="toolbar"><input class="search" placeholder="Konu ara: partitiivi, geçmiş zaman, soru…" value="${esc(ui.gramQ)}" data-in="gramQ" aria-label="Konu ara"/><button class="soft-button" data-a="gramMixed">Karışık test (15 soru)</button><button class="soft-button" data-a="gramWeak">Zayıf konular testi</button></div>
  <div id="gram-list">${window.SISU_GRAMMAR_CATS.map(([cid, cl, cs]) => { const gs = GRAMMAR.filter(g => g.cat === cid); const cards = gs.map(g => { n++; if (!match(g)) return ''; const p = gramPct(g.id), rd = S.gram[g.id] && S.gram[g.id].read; return `<a class="lesson-card gram-card" href="#/grammar/${g.id}"><div class="lesson-card-head"><div class="lesson-number">${pad(n)}</div><div><h3>${esc(g.t)}</h3><div class="gram-fi">${esc(g.fi)}</div>${rec.gram[g.id] ? `<span class="rec-badge ${rec.gram[g.id]}">${RB[rec.gram[g.id]]}</span>` : ''}</div><div class="gram-state ${p >= 80 ? 'ok' : rd ? 'read' : ''}">${p >= 80 ? '✓ %' + p : p ? '%' + p : rd ? 'okundu' : 'yeni'}</div></div><div class="lesson-body">${esc(g.sum)}</div></a>`; }).join(''); return cards.trim() ? `<div class="section-head"><h3>${esc(cl)} <small>${esc(cs)}</small></h3></div><div class="lesson-grid">${cards}</div>` : ''; }).join('') || '<div class="empty">Aramana uyan konu yok.</div>'}</div>
  ${HAS_PDFS ? `<div class="section-head"><h3>Ders notların (PDF)</h3></div><div class="pdf-list">${PDFS.map(p => `<a class="soft-button" href="materials/${encodeURIComponent(p)}" target="_blank" rel="noopener">📄 ${esc(p.replace('.pdf', ''))}</a>`).join('')}</div>` : ''}`;
}
function grammarTopicView(id) {
  const g = GRAMMAR_BY_ID[id]; if (!g) return grammarView();
  const i = GRAMMAR.indexOf(g), prev = GRAMMAR[i - 1], next = GRAMMAR[i + 1], st = S.gram[id] || {}, pdf = GRAMMAR_PDF[id];
  if (!st.read) { S.gram[id] = Object.assign(st, { read: true }); save(); }
  const cat = window.SISU_GRAMMAR_CATS.find(c => c[0] === g.cat);
  return `<a class="back-link" href="#/grammar">← Tüm konular</a>
  <article class="topic"><div class="topic-head"><div class="eyebrow">${esc(cat[1])} · Konu ${i + 1} / ${GRAMMAR.length}</div><h1 class="page-title">${esc(g.t)}</h1><div class="gram-fi big">${esc(g.fi)}</div></div>
  <div class="callout sum"><div class="callout-label">Kısaca</div>${esc(g.sum)}</div>
  <div class="callout tr"><div class="callout-label">🇹🇷 Türkçe ile düşün</div>${g.tr}</div>
  <div class="topic-body">${g.body}</div>
  <h4>Örnek cümleler</h4><div class="ex-list">${g.ex.map(e => `<div class="ex-row"><button class="sound" data-a="say" data-text="${esc(e[0])}" aria-label="Dinle">🔊</button><div><div class="ex-fi">${esc(e[0])}</div><div class="ex-tr">${esc(e[1])}</div></div></div>`).join('')}</div>
  ${g.err && g.err.length ? `<h4>Sık yapılan hatalar</h4><div class="err-list">${g.err.map(e => `<div class="err-row"><div class="err-x">✗ ${esc(e[0])}</div><div class="err-ok">✓ ${esc(e[1])}</div><div class="err-why">${esc(e[2])}</div></div>`).join('')}</div>` : ''}
  <div class="test-box"><div><b>Mini test · ${g.quiz.length} soru</b><small>${st.best != null ? `En iyi sonucun: %${st.best} · ${st.n || 1} deneme` : 'Konuyu anladığını kontrol et. %80 ve üzeri = konu tamam.'}</small></div><button class="primary-button big" data-a="gramTest" data-id="${g.id}">${st.best != null ? 'Testi tekrar çöz' : 'Teste başla'} →</button></div>
  ${HAS_PDFS && pdf ? `<a class="soft-button" href="materials/${encodeURIComponent(pdf)}" target="_blank" rel="noopener">📄 Ders notu: ${esc(pdf.replace('.pdf', ''))}</a>` : ''}
  <div class="topic-nav">${prev ? `<a class="soft-button" href="#/grammar/${prev.id}">← ${esc(prev.t)}</a>` : '<span></span>'}${next ? `<a class="soft-button" href="#/grammar/${next.id}">${esc(next.t)} →</a>` : '<span></span>'}</div></article>`;
}
function startGrammarTest(id) {
  const g = GRAMMAR_BY_ID[id];
  startSession({ title: g.t, items: shuffle(g.quiz).map(q => exGrammar(g, q)), back: '#/grammar/' + id, xpEach: 3, onFinish(r) { const s = S.gram[id] = S.gram[id] || {}; s.best = Math.max(s.best || 0, r.pct); s.n = (s.n || 0) + 1; markDay('grammar'); } });
}
function startGrammarMixed(weakOnly) {
  let pool = [];
  const topics = weakOnly ? GRAMMAR.filter(g => { const s = S.gram[g.id]; return s && ((s.tot >= 3 && (s.ok || 0) / s.tot < 0.75) || (s.best != null && s.best < 80)); }) : GRAMMAR;
  if (!topics.length) { toast(weakOnly ? 'Henüz zayıf konu tespit edilmedi. Önce birkaç konu testi çöz.' : 'Soru bulunamadı.'); return; }
  topics.forEach(g => g.quiz.forEach(q => pool.push(exGrammar(g, q))));
  startSession({ title: weakOnly ? 'Zayıf konular testi' : 'Karışık gramer testi', items: sample(pool, 15), back: '#/grammar', xpEach: 3, onFinish() { markDay('grammar'); } });
}

/* ================= Fiiller ================= */
function verbTable(v) {
  const c = v.c, row = (label, forms) => `<tr><th>${label}</th>${forms.map(f => `<td>${esc(f)}</td>`).join('')}</tr>`;
  return `<div class="verb-detail"><div class="verb-rule">${TYPE_RULE[v.type]} · ortaç: <b>${esc(v.part)}</b> · passiivi: <b>${esc(c.pass)}</b> / ${esc(c.passNeg)}</div><div class="verb-table-wrap"><table class="verb-table wide"><thead><tr><th></th>${PERSONS.map(p => `<th>${p}</th>`).join('')}</tr></thead><tbody>${row('Şimdiki', c.pres)}${row('Olumsuz', c.neg)}${row('Geçmiş', c.imp)}${row('Geçmiş olumsuz', c.impNeg)}${row('Perfekti', c.perf)}${row('Konditionaali', c.cond)}</tbody></table></div><div class="verb-rule">Emir: <b>${esc(c.imper.sg)}!</b> · <b>${esc(c.imper.pl)}!</b> · ${esc(c.imper.negSg)}! · ${esc(c.imper.negPl)}!</div></div>`;
}
function verbListHtml() {
  const q = ui.verbQ.trim().toLowerCase();
  const list = VERBS.filter(v => (!ui.verbType || v.type === ui.verbType) && (!q || v.inf.includes(q) || v.tr.toLowerCase().includes(q) || v.c.pres.some(f => f.includes(q))));
  return list.length ? list.map(v => `<div class="verb-row ${ui.openVerb === v.inf ? 'open' : ''}"><div class="verb-row-head" data-a="openVerb" data-inf="${esc(v.inf)}"><span class="type-badge t${v.type}">${v.type}</span><div class="word-main"><div class="word-fi">${esc(v.inf)}</div><div class="word-tr">${esc(v.tr)}</div></div><span class="verb-quick">${esc(v.m)} · ${esc(v.h)} · ${esc(v.im)}</span><button class="sound" data-a="say" data-text="${esc(v.inf + '. ' + v.c.pres.join(', '))}" aria-label="Dinle">🔊</button></div>${ui.openVerb === v.inf ? verbTable(v) : ''}</div>`).join('') : '<div class="empty">Fiil bulunamadı.</div>';
}
function verbsView() {
  const tab = ui.verbTab, tabs = [['table', 'Çekim tabloları'], ['train', 'Çekim antrenmanı'], ['places', 'Yer hâlleri']];
  let body = '';
  if (tab === 'table') body = `<div class="toolbar"><input class="search" placeholder="Fiil ara: mennä, gitmek, menen…" value="${esc(ui.verbQ)}" data-in="verbQ" aria-label="Fiil ara"/><select class="filter" data-ch="verbType" aria-label="Fiil türü"><option value="0">Tüm türler</option>${[1, 2, 3, 4, 5, 6].map(t => `<option value="${t}" ${ui.verbType === t ? 'selected' : ''}>Tür ${t}</option>`).join('')}</select></div><div class="word-list" id="verb-list">${verbListHtml()}</div>`;
  else if (tab === 'train') body = `<div class="panel setup"><h3>Hangi zaman?</h3><div class="chips">${Object.entries(TENSES).map(([k, l]) => `<button class="chip ${ui.trainTense === k ? 'on' : ''}" data-a="uiSet" data-k="trainTense" data-v="${k}">${l}</button>`).join('')}<button class="chip ${ui.trainTense === 'mix' ? 'on' : ''}" data-a="uiSet" data-k="trainTense" data-v="mix">Karışık</button></div><h3>Hangi fiil türü?</h3><div class="chips"><button class="chip ${!ui.trainType ? 'on' : ''}" data-a="uiSet" data-k="trainType" data-v="0" data-num="1">Hepsi</button>${[1, 2, 3, 4, 5, 6].map(t => `<button class="chip ${ui.trainType === t ? 'on' : ''}" data-a="uiSet" data-k="trainType" data-v="${t}" data-num="1">Tür ${t}</button>`).join('')}</div><div class="setup-foot"><span>10 soru · cevabı yazarak ver (ör. <i>puhun</i> ya da <i>en puhu</i>)</span><button class="primary-button big" data-a="verbTrain">Başla →</button></div></div><div class="panel info"><b>İpucu:</b> Takıldığında “Bilmiyorum”a bas, doğru biçimi gör; soru turun sonunda tekrar gelir. Kuralları <a href="#/grammar/fiil-turleri">Fiil türleri</a>, <a href="#/grammar/imperfekti">İmperfekti</a> ve <a href="#/grammar/perfekti">Perfekti</a> konularında bulursun.</div>`;
  else body = `<div class="panel setup"><div class="setup-foot"><span>Nerede? · Nereden? · Nereye? – 12 soruluk alıştırma</span><button class="primary-button big" data-a="placeTrain">Alıştırmaya başla →</button></div></div><div class="g-table-wrap"><table class="g-table"><thead><tr><th>Kelime</th><th>Türkçe</th><th>Missä? nerede</th><th>Mistä? nereden</th><th>Mihin? nereye</th></tr></thead><tbody>${PLACES.map(p => `<tr><td><b>${esc(p.fi)}</b></td><td>${esc(p.tr)}</td><td>${esc(p.ssa)}</td><td>${esc(p.sta)}</td><td>${esc(p.vn)}</td></tr>`).join('')}</tbody></table></div>`;
  return `<h1 class="page-title">Fiiller</h1><p class="page-sub">${VERBS.length} temel fiil: şimdiki zaman, olumsuz, geçmiş, perfekti, konditionaali ve emir biçimleriyle. Bir fiile dokun, tam tablosu açılsın.</p><div class="tabs">${tabs.map(([k, l]) => `<button class="tab ${tab === k ? 'on' : ''}" data-a="uiSet" data-k="verbTab" data-v="${k}">${l}</button>`).join('')}</div>${body}`;
}
function startVerbTrain() {
  const vs = VERBS.filter(v => !ui.trainType || v.type === ui.trainType), tenses = Object.keys(TENSES);
  const items = sample(vs, Math.min(10, vs.length)).map(v => exVerb(v, ui.trainTense === 'mix' ? pick(tenses) : ui.trainTense, Math.floor(Math.random() * 6)));
  startSession({ title: 'Çekim antrenmanı', items, back: '#/verbs', xpEach: 3 });
}

/* ================= Pratik ================= */
const pracScore = key => S.prac[key];
function practiceView() {
  const counts = { reading: READING.length, listening: LISTENING.length, writing: WRITING.length, speaking: SPEAKING.length, sentences: SENTENCES.length };
  const done = { reading: READING.filter((_, i) => pracScore('r' + i) != null).length, listening: LISTENING.filter((_, i) => pracScore('l' + i) != null).length, writing: WRITING.filter((_, i) => pracScore('w' + i)).length, speaking: SPEAKING.filter((_, i) => pracScore('s' + i)).length, sentences: null };
  return `<h1 class="page-title">Pratik</h1><p class="page-sub">Sınavın dört becerisi: oku, dinle, yaz, konuş. Her gün birini seç; ana sayfadaki plan sırayla önerir.</p>
  <div class="practice-grid">${PRACTICE.map(([k, ic, l, s]) => `<${k === 'sentences' ? 'button data-a="sentences"' : `a href="#/${k}"`} class="practice-card"><span class="pc-icon">${ic}</span><b>${l}</b><small>${s}</small><span class="pc-meta">${done[k] != null ? `${done[k]} / ${counts[k]} tamam` : `${counts[k]} cümle`}</span></${k === 'sentences' ? 'button' : 'a'}>`).join('')}</div>
  <div class="panel info"><b>Ses hakkında:</b> ${hasVoice() ? `Fince ses hazır (${esc(fiVoice.name)}). Okuma hızı: <button class="chip ${S.rate === 0.7 ? 'on' : ''}" data-a="rate" data-v="0.7">Yavaş</button> <button class="chip ${S.rate === 0.9 ? 'on' : ''}" data-a="rate" data-v="0.9">Normal</button> <button class="chip ${S.rate === 1.05 ? 'on' : ''}" data-a="rate" data-v="1.05">Hızlı</button>` : 'Bu tarayıcıda Fince ses bulunamadı. Dinleme alıştırmaları için <b>Microsoft Edge</b> kullan (Fince “Noora/Harri” sesleri hazır gelir) ya da Windows Ayarlar › Saat ve dil › Konuşma bölümünden Fince ses ekle. Telefonlarda Fince ses genellikle hazırdır.'}</div>`;
}
function listPage(kind, title, sub, items, keyPrefix, meta) {
  return `<a class="back-link" href="#/practice">← Pratik</a><h1 class="page-title">${title}</h1><p class="page-sub">${sub}</p><div class="word-list">${items.map((it, i) => { const sc = pracScore(keyPrefix + i); return `<a class="word-row clickable" href="#/${kind}/${i}"><div class="word-icon">${i + 1}</div><div class="word-main"><div class="word-fi">${esc(it.title)}</div><div class="word-tr">${esc(meta(it))}</div></div><span class="word-tag ${sc != null && sc !== false ? 'ok' : ''}">${sc == null ? 'Yeni' : sc === true ? '✓ Yapıldı' : '✓ %' + sc}</span></a>`; }).join('')}</div>`;
}
function questionsHtml(kind, idx, qs, answers) {
  return qs.map((q, qi) => { const sel = answers[qi], chk = sel !== undefined; return `<div class="q-block"><div class="q-title">${qi + 1}. ${esc(q[0])}</div><div class="q-opts">${q[1].map((a, ci) => `<button class="soft-button ${chk && ci === q[2] ? 'good' : ''} ${chk && ci === sel && ci !== q[2] ? 'bad' : ''}" data-a="pracAns" data-kind="${kind}" data-idx="${idx}" data-q="${qi}" data-c="${ci}" ${chk ? 'disabled' : ''}>${esc(a)}</button>`).join('')}</div>${chk ? `<div class="q-fb ${sel === q[2] ? 'ok' : 'no'}">${sel === q[2] ? '✓ Doğru.' : '✗ Doğru cevap: ' + esc(q[1][q[2]]) + '.'} ${q[3] ? esc(q[3]) : ''}</div>` : ''}</div>`; }).join('');
}
function pagerHtml(kind, idx, len) { return `<div class="topic-nav">${idx > 0 ? `<a class="soft-button" href="#/${kind}/${idx - 1}">← Önceki</a>` : '<span></span>'}${idx < len - 1 ? `<a class="primary-button" href="#/${kind}/${idx + 1}">Sonraki →</a>` : `<a class="primary-button" href="#/${kind}">Listeye dön</a>`}</div>`; }
function readingView(arg) {
  if (arg == null) return listPage('reading', 'Okuma', 'Sınavdaki metin türleri: hava tahmini, duyuru, ilan, mesaj. Önce metni oku, sonra soruları çöz.', READING, 'r', it => it.tag + ' · ' + it.questions.length + ' soru');
  const idx = +arg, it = READING[idx]; if (!it) return readingView();
  const ans = ui.read[idx] = ui.read[idx] || {};
  return `<a class="back-link" href="#/reading">← Okuma metinleri</a><div class="panel reading"><div class="reading-head"><span class="word-tag">${esc(it.tag)}</span><span>Metin ${idx + 1} / ${READING.length}</span></div><h2>${esc(it.title)}</h2><div class="reading-text">${esc(it.text)}</div><div class="reading-tools">${audioBtn(it.text, 'Metni dinle')}</div><div class="section-head"><h3>Sorular</h3></div>${questionsHtml('read', idx, it.questions, ans)}${pagerHtml('reading', idx, READING.length)}</div>`;
}
function listeningView(arg) {
  if (arg == null) return listPage('listening', 'Dinleme', 'Metni görmeden dinle, soruları cevapla. İstediğin kadar tekrar dinleyebilirsin; sınavda genellikle iki kez dinletilir.', LISTENING, 'l', it => it.q.length + ' soru');
  const idx = +arg, it = LISTENING[idx]; if (!it) return listeningView();
  const ans = ui.listen[idx] = ui.listen[idx] || {}, all = Object.keys(ans).length === it.q.length, show = ui.shown['l' + idx] || !hasVoice();
  return `<a class="back-link" href="#/listening">← Dinleme görevleri</a><div class="panel reading"><div class="reading-head"><span class="word-tag">Dinleme</span><span>Görev ${idx + 1} / ${LISTENING.length}</span></div><h2>${esc(it.title)}</h2>
  ${hasVoice() ? `<div class="listen-box"><button class="play-btn" data-a="say" data-text="${esc(it.text)}" aria-label="Oynat">▶</button><div><b>Dinlemek için bas</b><small>Önce soruları oku, sonra dinle.</small></div><button class="audio-btn slow" data-a="say" data-slow="1" data-text="${esc(it.text)}">🐢 Yavaş</button></div>` : '<div class="callout tr">Fince ses bulunamadı; metin aşağıda açık gösteriliyor. Dinleme için Edge tarayıcısını dene.</div>'}
  ${show ? `<div class="reading-text">${esc(it.text)}</div>` : `<button class="soft-button" data-a="showText" data-k="l${idx}">${all ? 'Metni göster' : 'Metni göster (önce dinlemeyi dene)'}</button>`}
  <div class="section-head"><h3>Sorular</h3></div>${questionsHtml('listen', idx, it.q, ans)}${pagerHtml('listening', idx, LISTENING.length)}</div>`;
}
function writingFeedback(text, it) {
  const words = text.trim().split(/\s+/).filter(Boolean), n = words.length, low = text.toLowerCase();
  const range = it.len.match(/(\d+)–(\d+)/), min = +range[1], max = +range[2];
  const has = re => re.test(low);
  const checks = [
    [n >= min && n <= max + 15, `Uzunluk: ${n} kelime (hedef ${it.len})`],
    [has(/\b(koska|mutta|että|kun|jos|vaikka|siksi|joten)\b/), 'Bağlaç kullandın (koska, mutta, että, kun, jos…)'],
    [has(/^\s*(hei|moi|terve|hyvä|hyvät|myydään|mielestäni|minun mielestäni|viime|nimeni)/), 'Uygun bir açılış var (Hei… / Mielestäni… / Myydään…)'],
    [has(/[.!?]\s*$/) && /[A-ZÄÖ]/.test(text[0] || ''), 'Büyük harfle başlıyor, noktalama ile bitiyor'],
    [has(/[äö]/), 'ä / ö harfleri kullanılmış (a/o ile yazma!)']
  ];
  return `<div class="write-checks">${checks.map(([ok, l]) => `<div class="${ok ? 'ok' : 'no'}">${ok ? '✓' : '○'} ${esc(l)}</div>`).join('')}</div>`;
}
function writingView(arg) {
  if (arg == null) return listPage('writing', 'Yazma', 'Sınavdaki yazma görevleri: gayriresmî mesaj, resmî mesaj, fikir yazısı. Önce kendin yaz, sonra model cevapla karşılaştır.', WRITING, 'w', it => it.type + ' · ' + it.len);
  const idx = +arg, it = WRITING[idx]; if (!it) return writingView();
  const text = S.writing[idx] || '', show = ui.shown['w' + idx];
  return `<a class="back-link" href="#/writing">← Yazma görevleri</a><div class="panel reading"><div class="reading-head"><span class="word-tag">${esc(it.type)}</span><span>${esc(it.len)}</span></div><h2>${esc(it.title)}</h2><div class="callout sum"><div class="callout-label">Görev</div>${esc(it.task)}</div>
  <div class="two-col"><div><h4>Yazında bulunmalı</h4><ul class="check-list">${it.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div><div><h4>İşe yarar kalıplar</h4><div class="phrase-list">${it.phrases.map(p => `<button class="chip" data-a="say" data-text="${esc(p)}">${esc(p)}</button>`).join('')}</div></div></div>
  <textarea id="write-area" class="write-area" data-in="writing" data-idx="${idx}" placeholder="Buraya Fince yaz…" spellcheck="false">${esc(text)}</textarea>
  <div class="type-tools"><button class="chip" data-a="insArea" data-ch="ä">ä</button><button class="chip" data-a="insArea" data-ch="ö">ö</button><button class="chip" data-a="insArea" data-ch="Ä">Ä</button><button class="chip" data-a="insArea" data-ch="Ö">Ö</button><span class="grow"></span><button class="primary-button" data-a="writeCheck" data-idx="${idx}">Kontrol et ve modeli göster</button></div>
  <div id="write-fb">${show ? writingFeedback(text, it) : ''}</div>
  ${show ? `<h4>Model cevap</h4><div class="reading-text model">${esc(it.model)} <button class="sound" data-a="say" data-text="${esc(it.model)}" aria-label="Dinle">🔊</button></div><div class="model-tr">${esc(it.tr)}</div><div class="panel info">Kendi yazını modelle karşılaştır: aynı bilgileri verdin mi? Fiil zamanları doğru mu? Kalıpları model cevaptan defterine not al.</div>` : ''}
  ${pagerHtml('writing', idx, WRITING.length)}</div>`;
}
let speakTimer = null, recog = null;
function speakingView(arg) {
  if (arg == null) return listPage('speaking', 'Konuşma', 'Soruyu oku, süre başlat ve sesli cevap ver. Sonra model cevabı dinleyip kendi cevabınla karşılaştır.', SPEAKING, 's', it => it.tr);
  const idx = +arg, it = SPEAKING[idx]; if (!it) return speakingView();
  const show = ui.shown['s' + idx], SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  return `<a class="back-link" href="#/speaking">← Konuşma görevleri</a><div class="panel reading"><div class="reading-head"><span class="word-tag">Konuşma</span><span>Görev ${idx + 1} / ${SPEAKING.length} · ${it.secs} sn</span></div><h2>${esc(it.title)} <button class="sound" data-a="say" data-text="${esc(it.title)}" aria-label="Dinle">🔊</button></h2><div class="callout sum"><div class="callout-label">Görev</div>${esc(it.tr)}</div>
  <h4>Başlangıç kalıpları</h4><div class="phrase-list">${it.tips.map(p => `<button class="chip" data-a="say" data-text="${esc(p.replace(/[….]+/g, ' '))}">${esc(p)}</button>`).join('')}</div>
  <div class="speak-box"><div class="speak-timer" id="speak-timer">${it.secs}</div><div class="speak-actions"><button class="primary-button big" data-a="speakStart" data-secs="${it.secs}" data-idx="${idx}">⏱ Süreyi başlat ve konuş</button>${SR ? `<button class="soft-button" data-a="recog">🎙 Konuşmamı yazıya dök</button>` : ''}</div></div>
  ${SR ? '<div class="sr-out" id="sr-out" aria-live="polite">Mikrofona basıp Fince konuşursan tarayıcının anladığı burada görünür. Anlaşılıyorsan telaffuzun yeterince net demektir.</div>' : ''}
  <div class="type-tools"><span class="grow"></span><button class="soft-button" data-a="showText" data-k="s${idx}" data-mark="s${idx}">Model cevabı göster</button></div>
  ${show ? `<h4>Model cevap</h4><div class="reading-text model">${esc(it.model)}</div><div class="reading-tools">${audioBtn(it.model, 'Modeli dinle')}</div><div class="panel info">Modeli dinlerken cümle cümle durdurup arkasından tekrar et (gölgeleme tekniği). Sonra süreyi yeniden başlatıp bir daha anlat.</div>` : ''}
  ${pagerHtml('speaking', idx, SPEAKING.length)}</div>`;
}

/* ================= Sınav ================= */
function examView() {
  const skills = [['🎧', 'Dinleme', 'Günlük anonslar, diyaloglar ve mesajlar. Doğru/yanlış, çoktan seçmeli ve kısa cevap.', '#/listening'], ['🗣️', 'Konuşma', 'Kendini anlatma, durum konuşmaları, fikir belirtme.', '#/speaking'], ['✍️', 'Yazma', 'Mesaj, görüş yazısı ve davet yazma.', '#/writing'], ['📖', 'Okuma', 'Birkaç paragraflık duyuru, ilan ve mesajlar; ana fikir, ayrıntı, bilinmeyen kelimeyi bağlamdan tahmin.', '#/reading']];
  const best = S.exams.length ? Math.max(...S.exams.map(e => e.pct)) : null;
  return `<h1 class="page-title">Sınav hazırlığı</h1><p class="page-sub">HAMK Fince A2 dil sınavı: ${examLabel()}, ${examInfo().place}. Buradan deneme sınavı çöz, bölümlere göre eksiğini gör.</p>
  <div class="panel info"><b>Yer:</b> Riihimäki, Kaartokatu 2, ana giriş B1 binası, 2. kat, oda A201. Oturumlar 9.00, 10.30, 12.45, 14.15, 16.00 ve 17.30’da başlar (75 dk).<br>
  <b>Kayıt:</b> Pakki’de <b>18 Aralık Cuma 08.00’de açılır, 25 Ocak 23.59’da kapanır.</b> Oturumlar: 1 Şubat Hämeenlinna, 3 Şubat Riihimäki; her birinde 10 yer var, sıra kayıt sırasına göre. 10 kişi dolsa da kaydolabilirsin: Study Services kayıtlı herkese bir oturum ayarlıyor, ama oturumun seçtiğinden farklı gün ve şehirde olabilir. Kayıt bağlayıcıdır; kapanmadan iptal etmezsen sınava girmiş sayılırsın. Kayıt için bazı şartları sağlamak gerekiyor; ayrıntılar HAMK Tuition Fee sayfasında, sorular için studyservices@hamk.fi.<br><b>Sınav:</b> yaklaşık 1 saat; konuşma (kaydedilir), dinleme, okuma, yazma. Geçmek için toplam <b>40 puanın en az 30’u</b> ve <b>her bölümden en az 6 puan</b> gerekir. İlk sınav ücretsiz, tekrar 100 €. Geç kalırsan sınavı kaybedersin; telefon, akıllı saat ve kendi kulaklığın yasak, bilgisayarda yalnızca touchpad olur.</div>
  <div class="stats"><div class="stat"><div class="stat-top">Kalan süre <span class="stat-emoji">⏳</span></div><div class="stat-value">${daysToExam()}<small> gün</small></div></div><div class="stat"><div class="stat-top">Deneme sayısı <span class="stat-emoji">📝</span></div><div class="stat-value">${S.exams.length}<small> deneme</small></div></div><div class="stat"><div class="stat-top">En iyi sonuç <span class="stat-emoji">🏆</span></div><div class="stat-value">${best == null ? '–' : '%' + best}</div></div></div>
  <div class="test-box"><div><b>Seviye tespit sınavı · yaklaşık 37 soru · süresiz</b><small>${S.placement ? `Son sonuç: ${esc(S.placement.level)} · %${S.placement.pct} (${fmtDate(S.placement.date)}). ` : ''}Neyi çalışıp neyi atlayacağını gösterir; sonuçlar tekrar listene işlenmez.</small></div><a class="soft-button" href="#/placement">${S.placement ? 'Sonucum / tekrar çöz' : 'Seviyeni ölç'} →</a></div>
  <div class="test-box"><div><b>Deneme sınavı · yaklaşık 35 soru · 30 dakika</b><small>Kelime, gramer, fiil çekimi, okuma${hasVoice() ? ' ve dinleme' : ''}. Cevapların doğruluğu sınav bitince gösterilir. Geçme ölçüsü gerçek sınava benzer: toplamda %75 (30/40) ve her bölümde en az %60 (6/10). Konuşma ve yazmayı bu deneme ölçmez; onları aşağıdaki bölümlerden çalış.</small></div><button class="primary-button big" data-a="mockExam">Denemeye başla →</button></div>
  ${S.exams.length ? `<div class="section-head"><h3>Geçmiş denemeler</h3></div><div class="panel">${S.exams.slice(-8).reverse().map(e => `<div class="bar-row"><span>${esc(e.d)}</span><div class="bar"><i class="${e.pct >= 75 ? '' : 'low'}" style="width:${e.pct}%"></i></div><b>%${e.pct}</b></div>`).join('')}</div>` : ''}
  <div class="section-head"><h3>Sınav bölümleri</h3></div><div class="practice-grid four">${skills.map(s => `<a class="practice-card" href="${s[3]}"><span class="pc-icon">${s[0]}</span><b>${s[1]}</b><small>${s[2]}</small><span class="pc-meta">Çalış →</span></a>`).join('')}</div>
  <div class="section-head"><h3>Sınavda çıkan metin türleri</h3></div><div class="panel"><div class="exam-topics">${[['Hava tahmini', 'sääennuste'], ['İş yeri notu', 'muistilappu'], ['Kayıp ilanı', 'kadonnut'], ['Kütüphane / apartman duyurusu', 'tiedote'], ['Kurs ilanı', 'kurssi'], ['E-posta ve mesaj', 'sähköposti'], ['Ev ilanı', 'asunto'], ['Randevu', 'ajanvaraus']].map(t => `<span class="word-tag">${t[0]} · <i>${t[1]}</i></span>`).join('')}</div></div>
  <div class="section-head"><h3>Sınav günü stratejisi</h3></div><div class="panel info"><b>Okuma:</b> önce soruları oku, sonra metinde cevabı ara; sayı, gün ve saatlerin altını çiz.<br><b>Dinleme:</b> ilk dinlemede genel anlamı, ikincide ayrıntıyı yakala; “puoli kolme = 2.30” tuzağına dikkat.<br><b>Yazma:</b> selam → konu → gerekçe (koska) → kapanış. Kısa ve doğru cümle, uzun ve hatalı cümleden iyidir.<br><b>Konuşma:</b> konuşman kaydedilir; susma, soruya gerçekten cevap ver ve cevabı biraz aç (neden, ne zaman, kiminle). “Hetkinen…”, “Tarkoitan, että…”, “Voisitko toistaa?” kalıplarıyla zaman kazan.<br><b>Her bölüm önemli:</b> bir bölümden 6 puanın altında kalırsan toplamın yüksek olsa bile geçemezsin; zayıf bölümünü boş bırakma.<br><b>Sınav günü:</b> erken git (geç kalan kaybeder), telefonu ve saati çantaya koy, bilgisayarda fare yok, touchpad’e alış.</div>`;
}
function startMockExam() {
  const items = [];
  const tag = (arr, s) => arr.map(it => Object.assign(it, { section: s }));
  const ws = sample(WORDS, 10);
  items.push(...tag(ws.slice(0, 5).map(exFiTr).map(it => Object.assign(it, { say: null })), 'Kelime'), ...tag(ws.slice(5).map(exTrFi), 'Kelime'));
  sample(GRAMMAR, 12).forEach(g => items.push(exGrammar(g, pick(g.quiz))));
  items.push(...tag(sample(VERBS, 3).map(v => exVerb(v, pick(['pres', 'imp', 'neg']), Math.floor(Math.random() * 6))), 'Fiil çekimi'));
  sample(READING, 2).forEach(r => r.questions.forEach(q => items.push(Object.assign(mc({ prompt: q[0], correct: q[1][q[2]], wrong: q[1].filter((_, i) => i !== q[2]), why: q[3], context: `<b>${esc(r.title)}</b><br>${esc(r.text)}` }), { section: 'Okuma' }))));
  if (hasVoice()) sample(LISTENING, 1).forEach(l => l.q.forEach(q => items.push(Object.assign(mc({ prompt: q[0], correct: q[1][q[2]], wrong: q[1].filter((_, i) => i !== q[2]), audio: l.text, why: l.text }), { section: 'Dinleme' }))));
  startSession({ title: 'Deneme sınavı', items, back: '#/exam', exam: true, minutes: 30, onFinish(r) { S.exams.push({ d: dateKey(), pct: r.pct, right: r.right, total: r.total }); addXp(r.right * 2); markDay('mock'); } });
}

/* ================= Seviye tespiti ve öneriler ================= */
const fmtDate = k => k ? k.split('-').reverse().join('.') : '';
const REC_ICON = { gram: '✎', word: '▤', verbs: '⚡', reading: '📖', srs: '🔁' };
const stepsToA2 = level => LEVELS.length - 1 - Math.max(0, LEVELS.indexOf(level));
function levelGapText(level) {
  const steps = stepsToA2(level), days = daysToExam();
  if (!steps) return `A2 hedefine ulaşmış görünüyorsun. Sınava ${days} gün var: şimdi tekrar, yazma/konuşma ve deneme sınavları zamanı.`;
  return `A2 hedefinin (A2.2) ${steps} basamak altındasın. Sınava ${days} gün var; yaklaşık her ${Math.max(1, Math.floor(days / steps))} günde bir basamak çıkman yeter.`;
}
const recRowHtml = r => `<a class="rec-row" href="${esc(r.href)}"><span class="rec-icon">${REC_ICON[r.kind] || '•'}</span><span class="rec-main"><b>${esc(r.title)}</b><small>${esc(r.reason)}</small></span><span class="plan-go">→</span></a>`;
function recListHtml(list, limit) {
  const rest = list.slice(limit);
  return list.slice(0, limit).map(recRowHtml).join('') + (rest.length ? `<details class="rec-more"><summary>Diğer ${rest.length} öneriyi göster</summary>${rest.map(recRowHtml).join('')}</details>` : '');
}
function recSectionsHtml(rec) {
  const more = rec.laterTotal - rec.later.length;
  return `<div class="rec-block now"><h3>Şimdi çalış</h3><p class="rec-sub">Önce bunlar; en önemlisi en üstte. Çalıştıkça liste güncellenir.</p>${rec.now.length ? recListHtml(rec.now, 6) : '<div class="empty">Şu an acil bir konu görünmüyor. Deneme sınavı çözmek ve yazma/konuşma çalışmak için iyi zaman.</div>'}</div>
  <div class="rec-block later"><h3>Şimdilik çalışma</h3><p class="rec-sub">Sırası gelmedi: önce temeli oturt, sonra bunlara geç.</p>${rec.later.length ? recListHtml(rec.later, 4) + (more > 0 ? `<div class="rec-note">+ ${more} konu daha, sırası gelince açılacak.</div>` : '') : '<div class="empty">Bekleyen konu yok; bütün seviyeler açık.</div>'}</div>
  <div class="rec-block skip"><h3>Atla, bunu biliyorsun</h3><p class="rec-sub">Bunlara uzun zaman harcama; arada kısa bir tekrar yeter.</p>${rec.skip.length ? recListHtml(rec.skip, 4) : '<div class="empty">Henüz atlayabileceğin bir konu yok.</div>'}</div>`;
}
function placementIntro() {
  const p = S.placement;
  return `<a class="back-link" href="${p ? '#/placement' : '#/exam'}">← ${p ? 'Son sonucum' : 'Sınav'}</a><h1 class="page-title">Seviye tespit sınavı</h1><p class="page-sub">Fincede şu an nerede olduğunu ölç; sana neyi çalışıp neyi atlayacağını söyleyelim.</p>
  ${p ? `<div class="panel pl-prev"><span class="pl-badge sm">${esc(p.level)}</span><div><b>Son sonucun: ${esc(p.level)} · %${p.pct}</b><small>${fmtDate(p.date)} · <a href="#/placement">Sonucu ve önerileri gör</a></small></div></div>` : ''}
  <div class="panel"><ul class="check-list"><li><b>Yaklaşık 37 soru, 15 dakika.</b> Süre sınırı yok, acele etme.</li><li><b>Neler var:</b> 12 kelime, 18 gramer (kolaydan zora), 4 fiil çekimi ve 1 okuma metni. Dinleme yok.</li><li>Cevabın doğru mu yanlış mı olduğu hemen gösterilmez, yanlışlar tekrar sorulmaz. Sonuçlar tekrar listene ve gramer puanlarına işlenmez.</li><li>Sorular her seferinde yeniden seçilir.</li></ul></div>
  <div class="panel info"><b>Tahmin etme!</b> Bilmiyorsan “Bilmiyorum” de. Şans eseri tutan cevap seni olduğundan ileride gösterir ve yanlış konuları önermemize yol açar.</div>
  <div class="test-box"><div><b>${p ? 'Seviyeni yeniden ölç' : 'Hazırsan başlayalım'}</b><small>Yarıda çıkarsan sonuç kaydedilmez.</small></div><button class="primary-button big" data-a="placementStart">${p ? 'Tekrar çöz →' : 'Teste başla →'}</button></div>`;
}
function placementView(arg) {
  const p = S.placement;
  if (!p || arg === 'yeni') return placementIntro();
  const rec = recommend();
  return `<h1 class="page-title">Seviye tespiti</h1><p class="page-sub">${fmtDate(p.date)} tarihli sonucun. Bu bir tahmindir; kısa bir testin sonucudur.</p>
  <div class="panel pl-hero"><div class="pl-badge">${esc(p.level)}</div><div class="pl-hero-main"><div class="eyebrow">Tahmini seviye</div><b>Ağırlıklı skor: %${p.pct}</b><p>${esc(levelGapText(p.level))}</p></div></div>
  <div class="section-head"><h3>Alanlara göre</h3></div><div class="panel">${PLACE_AREAS.filter(([k]) => p.areas[k] && p.areas[k].total).map(([k, l]) => { const a = p.areas[k], pc = Math.round(a.ok / a.total * 100); return `<div class="bar-row"><span>${esc(l)}</span><div class="bar"><i class="${pc < 50 ? 'low' : ''}" style="width:${pc}%"></i></div><b>${a.ok}/${a.total}</b></div>`; }).join('')}</div>
  <div class="section-head"><h3>Sana özel öneriler</h3></div>${recSectionsHtml(rec)}
  <div class="test-box"><div><b>Çalıştıktan sonra tekrar ölç</b><small>Yeni sorularla yeniden çözersen ilerlemeni ve önerileri güncelleriz.</small></div><a class="soft-button" href="#/placement/yeni">Tekrar çöz</a></div>`;
}
function homePlacementCard() {
  const p = S.placement;
  if (!p) return `<a class="pl-cta" href="#/placement"><div><b>Seviyeni ölç (15 dk)</b><small>Yaklaşık 37 soruluk kısa test: neyi çalışıp neyi atlayacağını sana söyleyelim.</small></div><span class="primary-button">Teste başla →</span></a>`;
  const top = recommend().now.slice(0, 3), steps = stepsToA2(p.level);
  return `<div class="panel pl-card"><div class="panel-heading"><h3>Sana özel öneriler</h3><a class="tiny-link" href="#/placement">Tüm öneriler →</a></div><div class="pl-card-top"><span class="pl-badge sm">${esc(p.level)}</span><span>Tahmini seviye · ${steps ? 'A2.2 hedefine ' + steps + ' basamak' : 'A2 hedefindesin'} · ${fmtDate(p.date)}</span></div>${top.length ? top.map(recRowHtml).join('') : '<div class="empty">Şu an acil konu yok; deneme sınavı çözebilirsin.</div>'}</div>`;
}
function progressPlacementHtml() {
  const p = S.placement, hist = (S.placementHist || []).slice(-8).reverse();
  return `<div class="section-head"><h3>Tahmini seviye</h3><a class="text-link" href="#/placement/yeni">${p ? 'Seviyeni tekrar ölç →' : 'Seviyeni ölç →'}</a></div><div class="panel">${p ? `<div class="pl-card-top"><span class="pl-badge sm">${esc(p.level)}</span><span>${esc(levelGapText(p.level))} <a href="#/placement">Önerilere bak</a></span></div>${hist.map(h => `<div class="bar-row"><span>${fmtDate(h.date)}</span><div class="bar"><i style="width:${h.pct}%"></i></div><b class="pl-hist">%${h.pct} · ${esc(h.level)}</b></div>`).join('')}` : 'Henüz seviye tespit sınavı çözmedin. 15 dakikada tahmini seviyeni ve çalışma önerilerini görebilirsin. <a href="#/placement">Seviyeni ölç</a>'}</div>`;
}
function startPlacement() {
  startSession({ title: 'Seviye tespit sınavı', items: buildPlacement(), back: '#/placement/yeni', placement: true, xpEach: 0, onFinish(r, s) { finishPlacement(s); } });
}
function finishPlacement(s) {
  const rec = placementRecord(s.items, s.log);
  S.placement = rec;
  S.placementHist = (S.placementHist || []).concat({ date: rec.date, pct: rec.pct, level: rec.level }).slice(-20);
  addXp(15); save();
}

/* ================= İlerleme ================= */
function progressView() {
  const days = [...Array(84)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 83 + i); return { k: dateKey(d), xp: S.xp[dateKey(d)] || 0 }; });
  const lv = x => x === 0 ? 0 : x < S.goal / 2 ? 1 : x < S.goal ? 2 : 3;
  const st = { new: 0, learning: 0, mastered: 0 }; WORDS.forEach(w => st[wordStatus(w.fi)]++);
  return `<h1 class="page-title">İlerleme</h1><p class="page-sub">Bütün veriler bu cihazın tarayıcısında saklanır. Yedek almak için aşağıdaki “Dışa aktar” düğmesini kullan.</p>
  <div class="stats four"><div class="stat"><div class="stat-top">Toplam XP <span class="stat-emoji">⚡</span></div><div class="stat-value">${totalXp()}</div></div><div class="stat"><div class="stat-top">Seri <span class="stat-emoji">🔥</span></div><div class="stat-value">${streak()}<small> gün</small></div></div><div class="stat"><div class="stat-top">Çalışma günü <span class="stat-emoji">📅</span></div><div class="stat-value">${Object.keys(S.xp).length}</div></div><div class="stat"><div class="stat-top">Sınava kalan <span class="stat-emoji">⏳</span></div><div class="stat-value">${daysToExam()}<small> gün</small></div></div></div>
  ${progressPlacementHtml()}
  <div class="section-head"><h3>Son 12 hafta</h3></div><div class="panel"><div class="heat">${days.map(d => `<i class="h${lv(d.xp)}" title="${d.k}: ${d.xp} XP"></i>`).join('')}</div><div class="legend"><span><i class="heat-key h0"></i>yok</span><span><i class="heat-key h1"></i>az</span><span><i class="heat-key h2"></i>iyi</span><span><i class="heat-key h3"></i>hedef tamam</span></div></div>
  <div class="bottom-grid"><div class="panel"><div class="panel-heading"><h3>Kelimeler</h3><a class="tiny-link" href="#/words">Listeyi aç</a></div><div class="goal-progress">${ring((st.learning + st.mastered) / WORDS.length * 100, Math.round((st.learning + st.mastered) / WORDS.length * 100) + '%')}<div class="goal-copy"><strong>${st.learning + st.mastered} / ${WORDS.length} kelime çalışıldı</strong><p>${st.mastered} kalıcı öğrenildi · ${st.learning} öğreniliyor · ${st.new} yeni · ${dueWords().length} tekrar bekliyor</p></div></div>${TOPICS.map(t => { const n = t.words.filter(w => S.srs[w.fi]).length; return `<div class="bar-row"><span>${t.icon} ${esc(t.label)}</span><div class="bar"><i style="width:${Math.round(n / t.words.length * 100)}%"></i></div><b>${n}/${t.words.length}</b></div>`; }).join('')}</div>
  <div class="panel"><div class="panel-heading"><h3>Gramer</h3><a class="tiny-link" href="#/grammar">Konuları aç</a></div>${GRAMMAR.map(g => `<a class="bar-row link" href="#/grammar/${g.id}"><span>${esc(g.t)}</span><div class="bar"><i class="${gramPct(g.id) >= 80 ? '' : 'low'}" style="width:${gramPct(g.id)}%"></i></div><b>${gramPct(g.id) ? '%' + gramPct(g.id) : '–'}</b></a>`).join('')}</div></div>
  ${typeof syncPanelHtml === 'function' ? syncPanelHtml() : ''}
  <div class="section-head"><h3>Ayarlar</h3></div><div class="panel setup"><h3>Günlük hedef</h3><div class="chips">${[20, 40, 60, 100].map(n => `<button class="chip ${S.goal === n ? 'on' : ''}" data-a="setGoal" data-v="${n}">${n} XP${n === 20 ? ' · hafif' : n === 40 ? ' · normal' : n === 60 ? ' · yoğun' : ' · sınav modu'}</button>`).join('')}</div><h3>Günlük yeni kelime (tekrar kartlarında)</h3><div class="chips">${[5, 10, 15, 20].map(n => `<button class="chip ${S.newPerDay === n ? 'on' : ''}" data-a="setNew" data-v="${n}">${n}</button>`).join('')}</div><h3>Veri</h3><div class="chips"><button class="soft-button" data-a="exportData">⬇ Dışa aktar (yedek)</button><button class="soft-button" data-a="importData">⬆ İçe aktar</button><button class="soft-button danger" data-a="resetData">İlerlemeyi sıfırla</button><input type="file" id="import-file" accept="application/json,.json" hidden></div></div>`;
}

/* ================= Yönlendirme ve olaylar ================= */
const VIEWS = { home: homeView, learn: learnView, words: wordsView, quiz: quizView, review: reviewView, grammar: a => a ? grammarTopicView(a) : grammarView(), verbs: verbsView, practice: practiceView, reading: readingView, listening: listeningView, writing: writingView, speaking: speakingView, exam: examView, placement: placementView, progress: progressView, plan: planView, sweep: sweepView };
let lastRoute = '';
function render() {
  const r = routeOf(), app = $('#app'), key = r.name + '/' + (r.arg || '');
  if (r.name === 'session') {
    if (!session) return go('#/home');
    app.innerHTML = sessionView();
    const inp = $('#type-input'); if (inp && !inp.disabled) inp.focus();
    if (session && session.deadline) tickTimer();
    if (lastRoute !== key) window.scrollTo(0, 0);
    lastRoute = key; return;
  }
  if (session) { stopTimer(); session = null; }
  if (lastRoute !== key) { ui.more = false; clearInterval(speakTimer); if (recog) { try { recog.stop(); } catch (e) { } recog = null; } if ('speechSynthesis' in window) speechSynthesis.cancel(); if (r.name !== 'review') ui.review = null; if (r.name !== 'sweep') ui.sweep = null; }
  const view = VIEWS[r.name] || homeView;
  app.innerHTML = shell(view(r.arg), r.name);
  document.title = 'Sisu · ' + ((NAV.find(n => n[0] === r.name) || [0, 0, r.name === 'placement' ? 'Seviye tespiti' : 'Fince A2'])[2]);
  if (lastRoute !== key) window.scrollTo(0, 0);
  lastRoute = key;
}
function onVoicesReady() { const r = routeOf().name; if (['practice', 'listening', 'exam'].includes(r)) render(); }

function finishPractice(kind, idx) {
  const it = kind === 'read' ? READING[idx] : LISTENING[idx], qs = kind === 'read' ? it.questions : it.q, ans = (kind === 'read' ? ui.read : ui.listen)[idx];
  if (Object.keys(ans).length !== qs.length) return;
  const right = qs.filter((q, i) => ans[i] === q[2]).length, key = (kind === 'read' ? 'r' : 'l') + idx;
  S.prac[key] = Math.max(S.prac[key] || 0, Math.round(right / qs.length * 100)); addXp(right * 3); today()[kind === 'read' ? 'reading' : 'listening'] = true; markDay('practice');
  toast(`${right} / ${qs.length} doğru · +${right * 3} XP`);
}
const actions = Object.assign({}, sessionActions, {
  moreToggle() { ui.more = !ui.more; document.querySelectorAll('.more-sheet,.more-backdrop').forEach(el => el.classList.toggle('open', ui.more)); const b = $('.mobile-nav button'); if (b) b.setAttribute('aria-expanded', ui.more); },
  moreClose() { ui.more = false; document.querySelectorAll('.more-sheet,.more-backdrop').forEach(el => el.classList.remove('open')); },
  lesson: d => startLesson(d.id),
  openWord(d) { ui.openWord = ui.openWord === d.fi ? null : d.fi; $('#word-list').innerHTML = wordListHtml(); },
  moreWords() { ui.wordLimit += 100; $('#word-list').innerHTML = wordListHtml(); },
  quizSet(d) { ui.quiz[d.k] = d.k === 'len' ? +d.v : d.v; render(); },
  quizTopic(d) { const t = ui.quiz.topics; t.has(d.id) ? t.delete(d.id) : t.add(d.id); render(); },
  quizStart: startQuiz,
  reveal() { if (ui.review) { ui.review.shown = true; render(); } },
  grade: d => gradeReview(+d.g),
  knowReview,
  knowWord(d) { markKnown(d.fi); toast(`“${d.fi}” öğrenildi sayıldı; 2 ay sorulmayacak.`); $('#word-list').innerHTML = wordListHtml(); },
  unknowWord(d) { unmarkKnown(d.fi); toast(`“${d.fi}” yeniden tekrar listesinde.`); $('#word-list').innerHTML = wordListHtml(); },
  sweepStart() { const src = ui.sweepSrc || 'started'; const pool = sweepPool(src, ui.sweepTopic || ''); if (!pool.length) return; ui.sweep = { src, queue: (src === 'new' ? pool : shuffle(pool)).slice(0, 50).map(w => w.fi), i: 0, shown: false, known: [], unknown: [], hist: [] }; render(); },
  sweepShow() { if (ui.sweep) { ui.sweep.shown = true; render(); } },
  sweepAns: d => sweepAnswer(d.k === '1'),
  sweepUndo,
  sweepStop() { if (ui.sweep) { ui.sweep.queue = ui.sweep.queue.slice(0, ui.sweep.i); if (ui.sweep.known.length) addXp(Math.min(20, ui.sweep.known.length)); } render(); },
  sweepAdd() { const sw = ui.sweep; if (!sw) return; sw.unknown.forEach(fi => { const c = ensureCard(fi); c.d = dayNum(); }); save(); sw.added = true; toast(sw.unknown.length + ' kelime tekrar listene eklendi.'); render(); },
  reviewMore() { buildReview(false); render(); },
  reviewNew() { buildReview(true); render(); },
  gramTest: d => startGrammarTest(d.id),
  gramMixed: () => startGrammarMixed(false),
  gramWeak: () => startGrammarMixed(true),
  planToggle(d) { S.planDone = S.planDone || {}; if (S.planDone[d.id]) delete S.planDone[d.id]; else S.planDone[d.id] = true; save(); render(); },
  uiSet(d) { ui[d.k] = d.num ? +d.v : d.v; render(); },
  openVerb(d) { ui.openVerb = ui.openVerb === d.inf ? null : d.inf; $('#verb-list').innerHTML = verbListHtml(); },
  verbTrain: startVerbTrain,
  placeTrain() { startSession({ title: 'Yer hâlleri', items: sample(PLACES, 12).map(exPlace), back: '#/verbs' }); },
  sentences() { startSession({ title: 'Cümle kur', items: sample(SENTENCES, 10).map(exBuild), back: '#/practice', xpEach: 3, onFinish() { markDay('practice'); } }); },
  rate(d) { S.rate = +d.v; save(); render(); speak('Hyvää päivää, mitä kuuluu?'); },
  pracAns(d) { const store = d.kind === 'read' ? ui.read : ui.listen, idx = +d.idx; (store[idx] = store[idx] || {})[+d.q] = +d.c; finishPractice(d.kind, idx); render(); },
  showText(d) { ui.shown[d.k] = true; if (d.mark) { S.prac[d.mark] = true; addXp(5); markDay('practice'); } render(); },
  insArea(d) { const el = $('#write-area'); if (!el) return; const s = el.selectionStart, e = el.selectionEnd; el.value = el.value.slice(0, s) + d.ch + el.value.slice(e); el.focus(); el.setSelectionRange(s + 1, s + 1); S.writing[el.dataset.idx] = el.value; save(); },
  writeCheck(d) { const el = $('#write-area'), idx = +d.idx; if (!el.value.trim() || el.value.trim().split(/\s+/).length < 5) { toast('Önce en az birkaç cümle yazmayı dene.'); el.focus(); return; } S.writing[idx] = el.value; ui.shown['w' + idx] = true; if (!S.prac['w' + idx]) { S.prac['w' + idx] = true; addXp(10); } today().writing = true; markDay('practice'); render(); },
  speakStart(d) {
    clearInterval(speakTimer); let left = +d.secs; const el = $('#speak-timer'); el.textContent = left; el.classList.add('run');
    speakTimer = setInterval(() => { left--; const e2 = $('#speak-timer'); if (!e2) return clearInterval(speakTimer); e2.textContent = Math.max(0, left); if (left <= 0) { clearInterval(speakTimer); e2.classList.remove('run'); e2.textContent = '✓'; if (!S.prac['s' + d.idx]) { S.prac['s' + d.idx] = true; addXp(5); } today().speaking = true; markDay('practice'); toast('Süre doldu. Şimdi model cevabı dinle.'); } }, 1000);
  },
  recog() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition, out = $('#sr-out'); if (!SR || !out) return;
    if (recog) { try { recog.stop(); } catch (e) { } recog = null; return; }
    recog = new SR(); recog.lang = 'fi-FI'; recog.interimResults = true; recog.continuous = true;
    let finalText = ''; out.textContent = 'Dinliyorum… konuş.';
    recog.onresult = ev => { let interim = ''; for (let i = ev.resultIndex; i < ev.results.length; i++) { const t = ev.results[i][0].transcript; if (ev.results[i].isFinal) finalText += t + ' '; else interim += t; } const o = $('#sr-out'); if (o) o.textContent = (finalText + interim) || 'Dinliyorum…'; };
    recog.onerror = ev => { const o = $('#sr-out'); if (o) o.textContent = ev.error === 'not-allowed' ? 'Mikrofon izni verilmedi.' : 'Ses tanıma çalışmadı (' + ev.error + '). Chrome ya da Edge’de, internet bağlantısıyla dene.'; recog = null; };
    recog.onend = () => { recog = null; };
    try { recog.start(); } catch (e) { recog = null; }
  },
  mockExam: startMockExam,
  placementStart: startPlacement,
  syncConnect() { sisuSync.connect(($('#sync-token') || {}).value); },
  syncGo() { setTimeout(() => { const el = $('#sync-anchor'); if (el) el.scrollIntoView({ block: 'start' }); }, 80); },
  syncNow() { sisuSync.now(); },
  syncDisconnect() { sisuSync.disconnect(); },
  setGoal(d) { S.goal = +d.v; save(); render(); },
  setNew(d) { S.newPerDay = +d.v; save(); render(); },
  exportData() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' })); a.download = 'sisu-ilerleme-' + dateKey() + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); },
  importData() { $('#import-file').click(); },
  resetData() { if (!confirm('Bütün ilerleme (kelimeler, gramer sonuçları, seri) silinecek. Bu işlem geri alınamaz. Emin misin?')) return; S = defaults(); save(); toast('İlerleme sıfırlandı.'); render(); }
});
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el || el.disabled) return;
  const fn = actions[el.dataset.a]; if (!fn) return;
  if (el.tagName !== 'A') e.preventDefault();
  if (el.dataset.a === 'say') e.stopPropagation();
  fn(el.dataset, el);
});
document.addEventListener('input', e => {
  const k = e.target.dataset.in; if (!k) return;
  if (k === 'wordQ') { ui.wordQ = e.target.value; ui.wordLimit = 60; $('#word-list').innerHTML = wordListHtml(); $('#word-count').textContent = filteredWords().length + ' sonuç'; }
  else if (k === 'verbQ') { ui.verbQ = e.target.value; $('#verb-list').innerHTML = verbListHtml(); }
  else if (k === 'gramQ') { ui.gramQ = e.target.value; const pos = e.target.selectionStart; render(); const inp = $('[data-in="gramQ"]'); inp.focus(); inp.setSelectionRange(pos, pos); }
  else if (k === 'writing') { S.writing[e.target.dataset.idx] = e.target.value; save(); }
});
document.addEventListener('change', e => {
  const k = e.target.dataset.ch;
  if (k) { ui[k] = k === 'verbType' ? +e.target.value : e.target.value; ui.wordLimit = 60; render(); return; }
  if (e.target.id === 'import-file' && e.target.files[0]) {
    const rd = new FileReader();
    rd.onload = () => { try { const data = JSON.parse(rd.result); if (!data || typeof data !== 'object' || !data.srs || !data.xp) throw new Error('biçim'); S = Object.assign(defaults(), data); save(); toast('İlerleme içe aktarıldı.'); render(); } catch (err) { toast('Bu dosya bir Sisu yedeği değil.'); } };
    rd.readAsText(e.target.files[0]);
  }
});
document.addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  const route = routeOf().name;
  if (route === 'sweep') {
    const sw = ui.sweep; if (!sw || sw.i >= sw.queue.length) return;
    if (e.key === '1') sweepAnswer(true); else if (e.key === '2') sweepAnswer(false);
    else if (e.key === ' ' && !sw.shown) { e.preventDefault(); actions.sweepShow(); }
    else if (e.key === 'Backspace') { e.preventDefault(); sweepUndo(); }
    return;
  }
  if (route !== 'review' || !ui.review) return;
  const r = ui.review; if (r.i >= r.queue.length) return;
  if (e.key === 'b' || e.key === 'B') knowReview();
  else if (!r.shown && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); actions.reveal(); }
  else if (r.shown && /^[1-4]$/.test(e.key)) gradeReview(+e.key - 1);
});
window.addEventListener('hashchange', render);
window.addEventListener('pagehide', () => { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { } });
render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
  // Yeni sürüm devreye girince sayfayı bir kez yenile (alıştırma ortasındaysa bekle).
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  const reloadWhenIdle = () => { if (reloaded) return; if (typeof session !== 'undefined' && session && !session.done) return setTimeout(reloadWhenIdle, 5000); reloaded = true; location.reload(); };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController) reloadWhenIdle(); });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => { document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => { }); }); }).catch(() => { });
}
