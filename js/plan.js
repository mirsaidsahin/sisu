/* ================= 8 haftalık sınav planı (9 Aralık 2026 – 3 Şubat 2027) =================
   Haftalar tarihe göre seçilir. Her gün 3–4 görev üretilir; görevler S.day bayraklarıyla
   (review, lesson, grammar, writing, speaking, reading, listening, mock) işaretlenir.
   Haftalık hedeflerin çoğu veriden otomatik hesaplanır; kalanlar elle işaretlenir (S.planDone). */

const PLAN_WEEKS = [
  { from: '2026-12-09', to: '2026-12-15', title: 'Yeniden başla', goal: 'Ritmi geri kazan: bekleyen tekrarları erit, tespit sınavında yanlış yaptığın temel konuları otur.', gram: ['fiil-turleri', 'genetiivi', 'partitiivi', 'imperfekti'],
    ms: [{ id: 'srs0', t: 'Bekleyen kelime tekrarlarını sıfıra indir', auto: () => dueWords().length === 0 },
      { id: 'reg', t: 'Pakki’de 3 Şubat Riihimäki oturumuna kaydol (kayıt 14–18 Aralık arası 08.00’de açılır, her oturumda 10 yer var)' }] },
  { from: '2026-12-16', to: '2026-12-22', title: 'Hâller ve yer', goal: 'Fincenin iskeleti olan hâlleri otur: nerede, nereden, nereye; saat ve sayılar.', gram: ['haller', 'ic-yer', 'dis-yer', 'sayilar', 'zaman'],
    ms: [{ id: 'reg2', t: 'Kaydının Pakki’de onaylandığını kontrol et' },
      { id: 'w2', t: 'En az 2 yazma görevi yaz', auto: () => planCount('w') >= 2 }] },
  { from: '2026-12-23', to: '2026-12-29', title: 'Nesne ve çoğul', goal: 'Cümle kurmayı güçlendir: nesne, çoğul, “bende var”, soru ve zamirler. Tatilde de günde bir saat.', gram: ['cogul', 'nesne', 'var-sahiplik', 'soru', 'zamirler'],
    ms: [{ id: 's4', t: 'En az 4 konuşma görevini sesli yap', auto: () => planCount('s') >= 4 },
      { id: 'w4', t: 'En az 4 yazma görevi yaz', auto: () => planCount('w') >= 4 }] },
  { from: '2026-12-30', to: '2027-01-05', title: 'Zamanlar ve kipler', goal: 'Geçmişi anlatmayı (perfekti), rica ve emir kiplerini, bağlaçları öğren. Haftanın sonunda seviyeni yeniden ölç.', gram: ['perfekti', 'imperatiivi', 'konditionaali', 'baglaclar'],
    ms: [{ id: 'pl60', t: 'Seviye tespitini yeniden çöz, hedef %60 ve üstü', auto: () => (S.placementHist || []).some(h => h.date >= '2026-12-30' && h.pct >= 60) }] },
  { from: '2027-01-06', to: '2027-01-12', title: 'Pekiştirme', goal: 'Kalan gramer konularını bitir, ilk deneme sınavını çöz, bütün yazma görevlerini en az bir kez yaz.', gram: ['iyelik', 'sifat', 'nesessiivi', 'fiil-fiil', 'kelime-tipleri'],
    ms: [{ id: 'mock1', t: 'İlk deneme sınavını çöz', auto: () => planExams('2027-01-06').length >= 1 },
      { id: 'wall', t: 'Bütün yazma görevlerini en az bir kez yaz', auto: () => planCount('w') >= WRITING.length }] },
  { from: '2027-01-13', to: '2027-01-19', title: 'Sınav provası 1', goal: 'Haftada iki deneme sınavı. Yazma ve konuşmayı süre tutarak çalış; her bölümde en az %60 hedefle.', gram: ['rektio', 'passiivi', 'pluskvamperfekti'],
    ms: [{ id: 'mock2', t: 'Bu hafta 2 deneme sınavı çöz', auto: () => planExams('2027-01-13', '2027-01-19').length >= 2 },
      { id: 'sall', t: 'Bütün konuşma görevlerini en az bir kez yap', auto: () => planCount('s') >= SPEAKING.length }] },
  { from: '2027-01-20', to: '2027-01-26', title: 'Sınav provası 2', goal: 'Yeni konu yok: zayıf konuları kapat, iki deneme daha çöz. Hedef toplam %75 ve her bölüm %60.', gram: [],
    ms: [{ id: 'mock75', t: '2 deneme sınavı çöz, en az biri %75 ve üstü', auto: () => { const e = planExams('2027-01-20', '2027-01-26'); return e.length >= 2 && e.some(x => x.pct >= 75); } },
      { id: 'regend', t: 'Kayıt 25 Ocak 23.59’da kapanıyor: kaydın kesin mi?' }] },
  { from: '2027-01-27', to: '2027-02-03', title: 'Son hafta', goal: 'Sadece tekrar ve hafif çalışma. Erken uyu, sınava dinlenmiş git.', gram: [],
    ms: [{ id: 'mocklast', t: '28 Ocak civarı son deneme sınavı', auto: () => planExams('2027-01-27').length >= 1 },
      { id: 'travel', t: 'Riihimäki yolculuğunu ve oturum saatini planla (Kaartokatu 2, B1, oda A201; erken git)' }] }
];

const planCount = prefix => Object.keys(S.prac || {}).filter(k => k[0] === prefix && /^\d+$/.test(k.slice(1)) && S.prac[k]).length;
const planExams = (from, to = '9999') => (S.exams || []).filter(e => e.d >= from && e.d <= to);
const keyToNum = k => { const [y, m, d] = k.split('-').map(Number); return dayNum(new Date(y, m - 1, d)); };
function planWeekIndex(k = dateKey()) {
  if (k < PLAN_WEEKS[0].from) return 0;
  const i = PLAN_WEEKS.findIndex(w => k >= w.from && k <= w.to);
  return i < 0 ? PLAN_WEEKS.length - 1 : i;
}
const planMsDone = m => m.auto ? !!m.auto() : !!(S.planDone && S.planDone[m.id]);
function planStudyDays(w) {
  const a = keyToNum(w.from), b = Math.min(keyToNum(w.to), dayNum());
  let n = 0, total = 0;
  for (let x = a; x <= b; x++) { total++; const dt = new Date(x * 86400000); const k = dateKey(new Date(dt.getFullYear(), dt.getMonth(), dt.getDate())); if ((S.xp[k] || 0) > 0) n++; }
  return { n, total: Math.max(0, total) };
}

// Bugünün gramer konusu: bu haftanın bitmemiş konusu, yoksa geçmiş haftalardan kalan, yoksa en zayıf konu.
function planGrammarTask(wi) {
  const week = PLAN_WEEKS[wi];
  const open = id => gramPct(id) < 80;
  let id = week.gram.find(open), sub = 'Bu haftanın konusu';
  if (!id) { for (let i = 0; i < wi && !id; i++) id = PLAN_WEEKS[i].gram.find(open); if (id) sub = 'Önceki haftalardan kalan'; }
  if (!id) { const weak = GRAMMAR.filter(g => S.gram[g.id] && open(g.id)).sort((a, b) => gramPct(a.id) - gramPct(b.id))[0]; if (weak) { id = weak.id; sub = 'Zayıf konu: mini testi %80’e çıkar'; } }
  if (!id) return { key: 'grammar', icon: '✎', title: 'Gramer: karışık test', sub: 'Planlanan konuların hepsi tamam', href: '#/grammar' };
  const g = GRAMMAR.find(x => x.id === id);
  return { key: 'grammar', icon: '✎', title: 'Gramer: ' + g.t, sub: sub + (S.gram[id] && S.gram[id].best != null ? ' · en iyi %' + S.gram[id].best : '') + ' · konuyu oku, mini testi %80 ile geç', href: '#/grammar/' + id };
}

const PLAN_SKILLS = {
  writing: { icon: '✍️', title: 'Yazma görevi', sub: 'Bir görev seç, kendi cevabını yaz, kontrol listesine bak', href: '#/writing' },
  speaking: { icon: '🗣️', title: 'Konuşma görevi', sub: 'Süreyi başlat ve sesli cevap ver; telefona kaydedip dinle', href: '#/speaking' },
  listening: { icon: '🎧', title: 'Dinleme', sub: 'Bir dinleme metnini çöz; önce soruları oku', href: '#/listening' },
  reading: { icon: '📖', title: 'Okuma', sub: 'Bir okuma metnini çöz; bilmediğin kelimeyi bağlamdan tahmin et', href: '#/reading' },
  mock: { icon: '🎯', title: 'Deneme sınavı (30 dk)', sub: 'Hedef: toplam %75, her bölümde en az %60', href: '#/exam' }
};
function planSkillTask(wi, k = dateKey()) {
  const n = keyToNum(k), wd = new Date(n * 86400000).getUTCDay(); // 0 pazar … 3 çarşamba … 6 cumartesi
  let skill;
  if (wi <= 4) skill = ['writing', 'speaking', 'listening', 'reading', 'writing', 'speaking'][n % 6];
  else if (wi <= 6) skill = (wd === 3 || wd === 6) ? 'mock' : ['writing', 'speaking', 'listening', 'writing', 'speaking', 'reading'][n % 6];
  else skill = k === '2027-01-28' ? 'mock' : ['speaking', 'writing'][n % 2];
  return Object.assign({ key: skill }, PLAN_SKILLS[skill]);
}

function planTasks(k = dateKey()) {
  const wi = planWeekIndex(k), due = dueWords().length, nl = nextLesson(), last = wi === PLAN_WEEKS.length - 1;
  const tasks = [{ key: 'review', icon: '🔁', title: due ? `${due} kelimeyi tekrar et` : 'Kelime tekrarı', sub: due ? (due > 40 ? 'Çok birikmiş: bugün en az 40 tanesini yap' : 'Unutmak üzere olduğun kelimeler') : 'Bekleyen tekrar yok; bu adım tamam sayılır', href: '#/review', auto: !due }];
  if (!last) tasks.push(nl ? { key: 'lesson', icon: '★', title: `Ders: ${nl.topic.label} ${nl.n}`, sub: nl.words.slice(0, 4).map(w => w.fi).join(', ') + '…', href: '#/learn' } : { key: 'lesson', icon: '★', title: 'Karışık kelime quizi', sub: 'Bütün dersler bitti', href: '#/quiz' });
  tasks.push(planGrammarTask(wi), planSkillTask(wi, k));
  return tasks;
}
const planTaskDone = t => !!(today()[t.key] || t.auto);

/* ---------- Görünümler ---------- */
function planHomeHtml() {
  const wi = planWeekIndex(), w = PLAN_WEEKS[wi], tasks = planTasks(), done = tasks.filter(planTaskDone).length, next = tasks.find(t => !planTaskDone(t));
  const sd = planStudyDays(w), msDone = w.ms.filter(planMsDone).length;
  return `<section class="hero"><div class="hero-content"><div class="hero-kicker">Hafta ${wi + 1} / ${PLAN_WEEKS.length} · ${esc(w.title)} · bugün ${done} / ${tasks.length} tamam</div><h2>${next ? esc(next.title) : 'Bugünkü plan tamam 🎉'}</h2><p>${esc(w.goal)} Günde yaklaşık 60–75 dakika.</p><a class="primary-button" href="${next ? next.href : '#/plan'}">${next ? 'Başla' : 'Haftanın planına bak'} →</a></div><div class="hero-art"><div class="book"><span>suomi</span></div><div class="leaf"></div><div class="leaf two"></div></div></section>
  <div class="plan">${tasks.map(t => { const ok = planTaskDone(t); return `<a class="plan-row ${ok ? 'done' : ''}" href="${t.href}"><span class="plan-check">${ok ? '✓' : t.icon}</span><span class="plan-main"><b>${esc(t.title)}</b><small>${esc(t.sub)}</small></span><span class="plan-go">→</span></a>`; }).join('')}</div>
  <div class="panel plan-week"><div class="panel-heading"><h3>Bu haftanın hedefleri</h3><a class="tiny-link" href="#/plan">8 haftalık plan →</a></div>
    ${planMsHtml(w)}
    <div class="plan-days"><span>${esc(fmtShort(w.from))} – ${esc(fmtShort(w.to))}</span><b class="${sd.n >= Math.min(6, sd.total) ? 'ok' : 'low'}">Bu hafta ${sd.n} / ${sd.total} gün çalıştın</b><span>· hedef haftada 6 gün</span></div></div>`;
}
const fmtShort = k => { const [, m, d] = k.split('-').map(Number); return d + ' ' + ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'][m - 1]; };
function planMsHtml(w) {
  const gramRows = w.gram.map(id => { const g = GRAMMAR.find(x => x.id === id), ok = gramPct(id) >= 80; return `<a class="ms-row ${ok ? 'done' : ''}" href="#/grammar/${id}"><span class="ms-box">${ok ? '✓' : ''}</span><span>Gramer: ${esc(g.t)}${S.gram[id] && S.gram[id].best != null ? ` <small>%${S.gram[id].best}</small>` : ''}</span></a>`; }).join('');
  const msRows = w.ms.map(m => { const ok = planMsDone(m); return m.auto ? `<div class="ms-row ${ok ? 'done' : ''}"><span class="ms-box">${ok ? '✓' : ''}</span><span>${esc(m.t)} <small>otomatik</small></span></div>` : `<button class="ms-row ${ok ? 'done' : ''}" data-a="planToggle" data-id="${m.id}"><span class="ms-box">${ok ? '✓' : ''}</span><span>${esc(m.t)} <small>${ok ? 'yapıldı' : 'yapınca işaretle'}</small></span></button>`; }).join('');
  return `<div class="ms-list">${msRows}${gramRows}</div>`;
}
function planView() {
  const cur = planWeekIndex(), k = dateKey();
  return `<h1 class="page-title">8 haftalık sınav planı</h1><p class="page-sub">${esc(examLabel())} sınavına kadar haftalık hedefler. Her gün: kelime tekrarı, bir ders, bir gramer konusu ve sırayla yazma, konuşma, dinleme ya da okuma. Haftada en az 6 gün, günde 60–75 dakika.</p>
  ${PLAN_WEEKS.map((w, i) => { const sd = planStudyDays(w), past = k > w.to, now = i === cur, msAll = w.ms.length + w.gram.length, msOk = w.ms.filter(planMsDone).length + w.gram.filter(id => gramPct(id) >= 80).length;
    return `<div class="panel plan-week ${now ? 'now' : ''} ${past ? 'past' : ''}"><div class="panel-heading"><h3>Hafta ${i + 1} · ${esc(w.title)}</h3><span class="word-tag">${esc(fmtShort(w.from))} – ${esc(fmtShort(w.to))}${now ? ' · bu hafta' : ''}</span></div>
      <p class="plan-goal">${esc(w.goal)}</p>${planMsHtml(w)}
      <div class="plan-days"><b class="${msOk === msAll ? 'ok' : ''}">${msOk} / ${msAll} hedef</b>${(past || now) ? `<span>· ${sd.n} / ${sd.total} gün çalışıldı</span>` : ''}</div></div>`; }).join('')}`;
}
