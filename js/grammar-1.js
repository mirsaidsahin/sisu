// Gramer konuları 1/2: temeller ve fiiller.
// T(başlık, satırlar): '|' ile ayrılmış hücrelerden tablo üretir.
window.T=function(head,rows){
  const tr=(cells,tag)=>'<tr>'+cells.split('|').map(c=>'<'+tag+'>'+c+'</'+tag+'>').join('')+'</tr>';
  return '<div class="g-table-wrap"><table class="g-table"><thead>'+tr(head,'th')+'</thead><tbody>'+rows.map(r=>tr(r,'td')).join('')+'</tbody></table></div>';
};
window.SISU_GRAMMAR_CATS=[
  ['temel','Temeller','Ses, uyum ve ünsüz değişimi'],
  ['fiil','Fiiller','Çekim, zamanlar ve kipler'],
  ['isim','İsimler ve hâller','Ekler, nesne, sıfat, sayı'],
  ['cumle','Cümle kurma','Soru, sahiplik, bağlaç, fikir']
];
window.SISU_GRAMMAR=[
{id:'sesler',cat:'temel',t:'Okunuş ve ünlü uyumu',fi:'Ääntäminen ja vokaaliharmonia',
 sum:'Fince yazıldığı gibi okunur, vurgu hep ilk hecededir. Ekin a’lı mı ä’li mi olacağına kelimedeki ünlüler karar verir.',
 tr:'Türkçedeki büyük ünlü uyumunun aynısı: <b>okul-da</b> ama <b>ev-de</b>. Fincede de <b>talo-ssa</b> ama <b>metsä-ssä</b>.',
 body:`<h4>1. Harfler nasıl okunur?</h4>
${T('Harf|Türkçe karşılığı|Örnek',['y|ü|hyvä = “hüva”','ä|açık e (İngilizce <i>cat</i>)|päivä','ö|ö|syödä','j|y|ja = “ya”, juna = “yuna”','h|her zaman okunur|kahvi, lähteä','ng / nk|genizden n|kaupungissa'])}
<h4>2. Uzun – kısa farkı anlamı değiştirir</h4>
<p>Çift harf gerçekten iki kat uzun söylenir. Sınavda dinlemede ve yazmada en çok puan kaybettiren yer burasıdır.</p>
${T('Kısa|Uzun ünlü|Çift ünsüz',['tuli = ateş; geldi|tuuli = rüzgâr|tulli = gümrük','kuka = kim|—|kukka = çiçek','tapan = öldürüyorum|tapaan = buluşuyorum|—','mato = solucan|—|matto = halı'])}
<h4>3. Ünlü uyumu</h4>
${T('Grup|Ünlüler|Ek',['Kalın (arka)|a, o, u|-ssa, -sta, -lla, -ko, -vat','İnce (ön)|ä, ö, y|-ssä, -stä, -llä, -kö, -vät','Nötr|e, i|tek başlarına ince ek alırlar'])}
<p><b>Kural:</b> Kelimede a, o, u’dan biri varsa ek kalındır; yoksa incedir.</p>
<p><b>Bileşik kelime:</b> son parçaya bakılır. <i>työ+paikka → työpaikalla</i>, <i>pää+kaupunki → pääkaupungissa</i>.</p>`,
 ex:[['Asun talossa.','Evde oturuyorum. (a, o → -ssa)'],['Kävelen metsässä.','Ormanda yürüyorum. (ä → -ssä)'],['Olen kielikurssilla.','Dil kursundayım. (son parça kurssi: u → -lla)'],['Puhutko suomea? Syötkö lihaa?','Fince konuşuyor musun? Et yer misin?'],['He asuvat täällä, he syövät kotona.','Burada oturuyorlar, evde yiyorlar.']],
 err:[['Olen Helsinkissa.','Olen Helsingissä.','e ve i nötrdür; başka kalın ünlü yok → ince ek. (nk → ng ayrıca KPT)'],['Tapan sinut huomenna.','Tapaan sinut huomenna.','Tek a ile “seni öldüreceğim” olur. Uzun ünlüyü yaz!']],
 quiz:[['”pöytä” + -lla/-llä = ?',['pöydälla','pöydällä','pöytallä'],1,'ö, ä ince ünlü → -llä.'],['”koulu” + -ssa/-ssä = ?',['koulussa','koulussä','koulusa'],0,'o, u kalın → -ssa.'],['”kieli” (dil) + -ssa/-ssä = ?',['kielessa','kielessä','kielissa'],1,'Sadece nötr ünlü (i, e) var → ince ek.'],['”tuuli” ne demek?',['ateş','rüzgâr','gümrük'],1,'Uzun uu = rüzgâr. tuli = ateş, tulli = gümrük.'],['”Syö___ sinä aamiaista?”',['-ko','-kö','-ka'],1,'syö: ince ünlüler → -kö.'],['”työpaikka” + -lla/-llä = ?',['työpaikalla','työpaikällä','työpaikallä'],0,'Bileşik kelimede son parça (paikka) belirler → -lla.']]},

{id:'kpt',cat:'temel',t:'KPT: ünsüz değişimi',fi:'Astevaihtelu',
 sum:'Kelimeye ek gelince k, p, t harfleri “zayıflar”: kauppa → kaupassa, katu → kadulla. Ezber değil, sistem.',
 tr:'Türkçede de var: <b>kitap → kitabı</b>, <b>ağaç → ağacı</b>, <b>renk → rengi</b>. Fincede aynı yumuşama çok daha yaygın.',
 body:`<h4>1. Değişim tablosu</h4>
${T('Güçlü|Zayıf|İsim örneği|Fiil örneği',['kk|k|kukka → kukan|nukkua → nukun','pp|p|kauppa → kaupan|oppia → opin','tt|t|tyttö → tytön|ottaa → otan','k|– (düşer)|ruoka → ruoan|lukea → luen','p|v|leipä → leivän|saapua → saavun','t|d|katu → kadun|tietää → tiedän','nk|ng|kaupunki → kaupungin|—','mp|mm|kampa → kamman|—','nt|nn|ranta → rannan|antaa → annan','lt|ll|ilta → illan|—','rt|rr|parta → parran|ymmärtää → ymmärrän'])}
<h4>2. Ne zaman zayıf olur?</h4>
<p><b>İsimlerde:</b> hecenin sonu ünsüzle kapanınca. Yani şu eklerin önünde: <b>-n, -t, -ssa, -sta, -lla, -lta, -lle</b>.</p>
<p><b>Güçlü kalır:</b> yalın hâl, partitiivi (<i>kauppaa</i>) ve “nereye” hâli (<i>kauppaan</i>).</p>
<p><b>Tür 1 fiillerde:</b> minä, sinä, me, te zayıf; hän ve he güçlü.</p>
${T('Kişi|lukea (okumak)|antaa (vermek)',['minä|lu<b>e</b>n|a<b>nn</b>an','sinä|luet|annat','hän|lu<b>k</b>ee|a<b>nt</b>aa','me|luemme|annamme','te|luette|annatte','he|lu<b>k</b>evat|a<b>nt</b>avat'])}
<h4>3. Ters değişim (zayıf → güçlü)</h4>
<p>Tür 3 ve 4 fiillerde mastar zayıftır, çekim güçlüdür: <i>tavata → ta<b>p</b>aan</i>, <i>kuunnella → kuu<b>nt</b>elen</i>, <i>levätä → le<b>p</b>ään</i>, <i>pelätä → pel<b>k</b>ään</i>.</p>
<p>-e ile biten isimlerde de: <i>osoite → osoi<b>tt</b>een</i>, <i>parveke → parve<b>kk</b>eella</i>, <i>liike → lii<b>kk</b>eessä</i>.</p>`,
 ex:[['Kauppa on auki. Olen kaupassa. Menen kauppaan.','Market açık. Marketteyim. Markete gidiyorum. (pp – p – pp)'],['Katu on pitkä. Asun tällä kadulla.','Sokak uzun. Bu sokakta oturuyorum. (t → d)'],['Luen kirjaa, mutta hän lukee lehteä.','Ben kitap okuyorum ama o gazete okuyor.'],['Tapaan ystävän kaupungissa.','Arkadaşımla şehirde buluşuyorum. (tavata → tapaan; nk → ng)'],['Leipä on hyvää. Leivän hinta on kaksi euroa.','Ekmek güzel. Ekmeğin fiyatı iki avro. (p → v)']],
 err:[['Olen kauppassa.','Olen kaupassa.','-ssa heceyi kapatır → pp zayıflar: p.'],['Menen kaupaan.','Menen kauppaan.','“Nereye” (illatiivi) her zaman güçlü kalır.'],['Minä lukeen kirjaa.','Minä luen kirjaa.','minä biçimi zayıf: k düşer.']],
 quiz:[['katu → “sokakta” = ?',['katulla','kadulla','kaddulla'],1,'t → d: kadulla.'],['Helsinki → “Helsinki’de” = ?',['Helsinkissä','Helsingissä','Helsinkiissä'],1,'nk → ng: Helsingissä.'],['ottaa → minä ___',['ottan','otan','odan'],1,'tt → t: otan.'],['tietää → minä ___',['tietän','tiedän','tieän'],1,'t → d: tiedän.'],['kauppa → “markete” (nereye) = ?',['kaupaan','kauppaan','kauppan'],1,'İllatiivi güçlü kalır: kauppaan.'],['tavata → minä ___',['tavaan','tapaan','tavatan'],1,'Tür 4: ters değişim v → p: tapaan.'],['ranta → “sahilde” = ?',['rantalla','rannalla','randalla'],1,'nt → nn: rannalla.']]},

{id:'kisi-ekleri',cat:'fiil',t:'Kişi ekleri ve “olla”',fi:'Persoonapäätteet ja olla-verbi',
 sum:'Fiilin sonundaki ek kimin yaptığını gösterir. Bu yüzden “minä/sinä” çoğu zaman söylenmez.',
 tr:'Türkçeyle bire bir: <b>geliyor-um / tule-n</b>, <b>geliyor-sun / tule-t</b>. “Ben” demeden de kim olduğu bellidir.',
 body:`<h4>1. Kişi ekleri</h4>
${T('Kişi|Ek|puhua|Türkçe',['minä|-n|puhu<b>n</b>|konuşuyorum','sinä|-t|puhu<b>t</b>|konuşuyorsun','hän / se|ünlü uzar|puhu<b>u</b>|konuşuyor','me|-mme|puhu<b>mme</b>|konuşuyoruz','te|-tte|puhu<b>tte</b>|konuşuyorsunuz','he / ne|-vat / -vät|puhu<b>vat</b>|konuşuyorlar'])}
<p><b>hän</b> = o (kadın ya da erkek, cinsiyet yok). <b>se</b> = o (nesne, hayvan; konuşma dilinde insan için de).</p>
<p><b>Te</b> = siz (çoğul) ve resmî “siz”.</p>
<h4>2. olla = olmak (düzensiz)</h4>
${T('Kişi|Olumlu|Olumsuz|Geçmiş',['minä|olen|en ole|olin','sinä|olet|et ole|olit','hän|<b>on</b>|ei ole|oli','me|olemme|emme ole|olimme','te|olette|ette ole|olitte','he|<b>ovat</b>|eivät ole|olivat'])}
<p>Türkçedeki “-im, -sin, -dir” eki Fincede ayrı bir fiildir: <i>Olen opiskelija</i> = Öğrenci<b>yim</b>.</p>
<h4>3. Şimdiki zaman = geniş zaman = gelecek</h4>
<p>Fincede gelecek zaman eki yoktur. <i>Opiskelen</i> = çalışıyorum / çalışırım / çalışacağım. Zamanı <i>huomenna, ensi viikolla</i> gibi kelimeler belirler.</p>`,
 ex:[['Olen Said ja olen kotoisin Turkista.','Ben Said’im ve Türkiyeliyim.'],['Puhutko suomea? – Puhun vähän.','Fince konuşuyor musun? – Biraz konuşuyorum.'],['Hän asuu Hämeenlinnassa.','O Hämeenlinna’da yaşıyor.'],['Me opiskelemme suomea yhdessä.','Biz birlikte Fince öğreniyoruz.'],['Huomenna matkustan Helsinkiin.','Yarın Helsinki’ye gideceğim.'],['He ovat töissä.','Onlar işte.']],
 err:[['Minä on opiskelija.','Minä olen opiskelija.','on sadece hän/se içindir.'],['He puhuu suomea.','He puhuvat suomea.','he → -vat/-vät. (Konuşma dilinde duyarsın ama yazıda yanlış.)'],['Hän puhu suomea.','Hän puhuu suomea.','hän biçiminde son ünlü uzar.']],
 quiz:[['Me ___ suomea. (puhua)',['puhumme','puhutte','puhuvat'],0,'me → -mme.'],['Hän ___ opettaja. (olla)',['olen','on','ovat'],1,'hän → on.'],['Te ___ myöhässä. (olla)',['olette','olemme','olet'],0,'te → olette.'],['He ___ Turussa. (asua)',['asuu','asuvat','asutte'],1,'he → -vat.'],['“Huomenna menen kouluun.” cümlesi ne zamanı anlatır?',['Geçmiş','Gelecek','Şimdi'],1,'Gelecek zaman eki yok; “huomenna” geleceği gösterir.'],['Sinä ___ kahvia. (juoda)',['juon','juot','juo'],1,'sinä → -t.']]},

{id:'fiil-turleri',cat:'fiil',t:'Fiil türleri 1–6',fi:'Verbityypit',
 sum:'Fiilin mastar sonuna bak, türünü bul, gövdeyi çıkar, kişi ekini tak. Bütün zamanlar bu gövdeden kurulur.',
 tr:'Türkçede tek tip var (-mek/-mak atılır). Fincede 6 tip var ama her birinin tek ve net bir kuralı vardır.',
 body:`<h4>Özet tablo</h4>
${T('Tür|Mastar sonu|Gövde nasıl bulunur?|minä|hän',['<b>1</b>|iki ünlü: -aa, -ua, -ea, -iä…|son -a/-ä atılır (+KPT)|puhua → puhu<b>n</b>|puhu<b>u</b>','<b>2</b>|-da / -dä|-da/-dä atılır|syödä → syö<b>n</b>|syö','<b>3</b>|-lla, -nna, -rra, -sta|son 2 harf atılır + <b>e</b>|tulla → tul<b>e</b>n|tul<b>ee</b>','<b>4</b>|-ata, -ota, -uta (ünlü+ta)|-t- atılır: -ta → -a|haluta → halu<b>a</b>n|halu<b>aa</b>','<b>5</b>|-ita / -itä|-ta atılır + <b>tse</b>|tarvita → tarvi<b>tse</b>n|tarvi<b>tsee</b>','<b>6</b>|-eta / -etä|-ta atılır + <b>ne</b>|vanheta → vanhe<b>ne</b>n|vanhe<b>nee</b>'])}
<h4>Tür 1 – en kalabalık grup</h4>
<p>puhua, asua, sanoa, kysyä, lukea, ostaa, maksaa, antaa, ottaa, kirjoittaa, tietää, ymmärtää…</p>
<p>KPT’ye dikkat: minä/sinä/me/te <b>zayıf</b>, hän/he <b>güçlü</b>. <i>lukea: luen – lukee</i>, <i>ottaa: otan – ottaa</i>.</p>
<h4>Tür 2 – kısa ve kolay</h4>
<p>syödä, juoda, saada, voida, käydä, myydä, tuoda, viedä, jäädä, uida. Hän biçiminde ek yok: <i>hän syö, hän saa</i>.</p>
<p><b>İki istisna:</b> tehdä → te<b>e</b>n, hän te<b>kee</b>; nähdä → nä<b>e</b>n, hän nä<b>kee</b>.</p>
<h4>Tür 3 – araya e girer</h4>
<p>tulla, mennä, olla, opiskella, kävellä, ajatella, kuunnella, pestä, nousta, juosta (juoksen!).</p>
<p>Ters KPT: <i>kuunnella → kuuntelen</i>, <i>ajatella → ajattelen</i>, <i>työskennellä → työskentelen</i>.</p>
<h4>Tür 4 – t düşer, a kalır</h4>
<p>haluta, herätä, pelata, siivota, tavata, vastata, osata, avata, tilata, varata. Ters KPT: <i>tavata → tapaan</i>, <i>levätä → lepään</i>.</p>
<h4>Tür 5 ve 6 – az ama sınavda sorulur</h4>
<p>Tür 5: tarvita, valita, häiritä → tarvitsen, valitsen, häiritsen.</p>
<p>Tür 6 “-leşmek” fiilleridir: vanheta (yaşlanmak), kylmetä (soğumak), lämmetä (ısınmak → läm<b>p</b>enee).</p>
<h4>Türü 5 saniyede bulma</h4>
<p>Sondan bak: <b>-da</b> → 2. <b>-lla/-nna/-rra/-sta</b> → 3. <b>-ita</b> → 5. <b>-eta</b> → 6. <b>başka ünlü + ta</b> → 4. Hiçbiri değilse (iki ünlü) → 1.</p>`,
 ex:[['Asun Suomessa ja opiskelen suomea.','Finlandiya’da yaşıyorum ve Fince öğreniyorum. (tür 1, tür 3)'],['Syön aamiaista ja juon kahvia.','Kahvaltı ediyorum ve kahve içiyorum. (tür 2)'],['Herään kello seitsemän.','Saat yedide uyanırım. (tür 4)'],['Tarvitsen apua.','Yardıma ihtiyacım var. (tür 5)'],['Sää kylmenee syksyllä.','Hava sonbaharda soğur. (tür 6)'],['Mitä sinä teet? – Teen ruokaa.','Ne yapıyorsun? – Yemek yapıyorum. (tehdä)']],
 err:[['Minä tullen huomenna.','Minä tulen huomenna.','Tür 3: son iki harf (-la) atılır, e eklenir: tul+e+n.'],['Minä halutan kahvia.','Minä haluan kahvia.','Tür 4: t düşer → halua-.'],['Minä tarvin apua.','Minä tarvitsen apua.','Tür 5: -tse- eklenir.'],['Hän syöö.','Hän syö.','Tür 2’de hän biçimine ek gelmez.']],
 quiz:[['”opiskella” hangi tür?',['Tür 1','Tür 3','Tür 4'],1,'-lla ile bitiyor → tür 3.'],['”herätä” → minä ___',['herätän','herään','heräen'],1,'Tür 4: t düşer → herää-n.'],['”valita” → hän ___',['valitsee','valitaa','valii'],0,'Tür 5: valitse- + e.'],['”juoda” → me ___',['juodamme','juomme','juoemme'],1,'Tür 2: -da atılır → juo-mme.'],['”mennä” → sinä ___',['mennät','menet','menät'],1,'Tür 3: men + e + t.'],['”tehdä” → hän ___',['teh','tekee','tehdää'],1,'İstisna: tekee.'],['”pelata” hangi tür?',['Tür 1','Tür 4','Tür 5'],1,'-ata → tür 4.'],['”kirjoittaa” → minä ___',['kirjoittan','kirjoitan','kirjoitaan'],1,'Tür 1 + KPT: tt → t.']]},

{id:'olumsuz',cat:'fiil',t:'Olumsuz cümle',fi:'Kieltolause',
 sum:'Olumsuzluk ayrı bir fiildir (en, et, ei…). Kişi eki ona gider; asıl fiil eksiz gövde hâlinde kalır.',
 tr:'Türkçede -me/-ma fiilin içine girer (gel<b>mi</b>yorum). Fincede “değil” fiili çekilir: <b>en</b> tule = gel-mi-yor-um.',
 body:`<h4>1. Kuruluş</h4>
${T('Kişi|Olumsuz fiil|+ gövde|Türkçe',['minä|<b>en</b>|puhu|konuşmuyorum','sinä|<b>et</b>|puhu|konuşmuyorsun','hän|<b>ei</b>|puhu|konuşmuyor','me|<b>emme</b>|puhu|konuşmuyoruz','te|<b>ette</b>|puhu|konuşmuyorsunuz','he|<b>eivät</b>|puhu|konuşmuyorlar'])}
<p><b>Gövde nasıl bulunur?</b> minä biçiminden <b>-n</b>’yi at: <i>luen → en lue</i>, <i>tapaan → en tapaa</i>, <i>tarvitsen → en tarvitse</i>.</p>
<p>Yani gövde her zaman <b>zayıf</b> basamaktadır: <i>hän lukee</i> ama <i>hän ei lue</i>.</p>
<h4>2. Olumsuz cümlede nesne partitiivi olur</h4>
<p><i>Ostan auto<b>n</b>.</i> → <i>En osta auto<b>a</b>.</i> &nbsp; <i>Minulla on koira.</i> → <i>Minulla ei ole koira<b>a</b>.</i></p>
<h4>3. Evet / hayır cevabı</h4>
<p>Finler genellikle fiili tekrar eder: <i>Puhutko suomea? – <b>Puhun.</b> / <b>En puhu.</b></i> “Kyllä” ve “Ei” de olur ama tek başına “Ei” biraz sert kalır.</p>
<h4>4. Olumsuz kelimeler</h4>
<p><b>ei koskaan</b> = asla, <b>ei mitään</b> = hiçbir şey, <b>ei kukaan</b> = hiç kimse, <b>ei vielä</b> = henüz değil, <b>ei enää</b> = artık değil, <b>ei myöskään</b> = o da değil.</p>`,
 ex:[['En puhu ruotsia.','İsveççe konuşmuyorum.'],['Hän ei asu Helsingissä.','O Helsinki’de yaşamıyor.'],['Emme syö lihaa.','Et yemiyoruz.'],['Etkö tule mukaan?','Gelmiyor musun?'],['He eivät ole kotona.','Onlar evde değil.'],['En ymmärrä. Voitko toistaa?','Anlamıyorum. Tekrar eder misin?'],['Minulla ei ole enää rahaa.','Artık param yok.']],
 err:[['Minä ei puhu.','Minä en puhu.','Olumsuz fiil kişiye göre çekilir: en.'],['En puhun.','En puhu.','Kişi eki zaten “en”de; fiil eksiz kalır.'],['Hän ei lukee.','Hän ei lue.','Olumsuz gövde zayıftır (minä biçimi eksi n).'],['En osta auton.','En osta autoa.','Olumsuz cümlede nesne partitiivi.']],
 quiz:[['Me ___ asu täällä.',['ei','emme','eivät'],1,'me → emme.'],['Hän ei ___ kahvia. (juoda)',['juo','juoda','juon'],0,'Gövde: juon → juo.'],['En ___ sinua. (ymmärtää)',['ymmärtää','ymmärrä','ymmärrän'],1,'ymmärrän → ymmärrä.'],['He ___ ole kotona.',['ei','ette','eivät'],2,'he → eivät.'],['“Minulla on auto.” olumsuzu?',['Minulla ei ole autoa.','Minulla en ole auto.','Minä ei ole auton.'],0,'ei ole + partitiivi.'],['Sinä et ___ myöhään. (tulla)',['tulet','tule','tulla'],1,'tulen → tule.']]},

{id:'imperfekti',cat:'fiil',t:'Geçmiş zaman: imperfekti',fi:'Imperfekti',
 sum:'Bitmiş, zamanı belli geçmiş: eilen, viime viikolla, vuonna 2020. İşareti -i-. Türkçedeki -dı/-di.',
 tr:'<b>Eilen opiskelin</b> = Dün çalış<b>tı</b>m. Geçmişte belli bir anda olup biten her şey imperfektidir.',
 body:`<h4>1. Ne zaman?</h4>
<p>İş <b>bitmiş</b> ve <b>ne zaman</b> olduğu belli (ya da bağlamdan anlaşılıyor). Sinyal kelimeler: <i>eilen, toissapäivänä, viime viikolla, viime vuonna, kaksi vuotta sitten, aamulla, lapsena, vuonna 2019</i>.</p>
<h4>2. Kuruluş: gövde + i + kişi eki</h4>
${T('Tür|Kural|minä|hän',['1|gövde + i (ünlü değişir, aşağıya bak)|puhu<b>i</b>n|puhu<b>i</b>','2|uzun ünlü kısalır; ie→ei, uo→oi, yö→öi|sö<b>i</b>n, jo<b>i</b>n, sa<b>i</b>n|sö<b>i</b>, jo<b>i</b>, sa<b>i</b>','3|e düşer + i|tul<b>i</b>n, men<b>i</b>n|tul<b>i</b>, men<b>i</b>','4|-<b>si</b>-|halu<b>si</b>n, herä<b>si</b>n|halu<b>si</b>, herä<b>si</b>','5|e düşer + i|tarvits<b>i</b>n|tarvits<b>i</b>','6|e düşer + i|vanhen<b>i</b>n|vanhen<b>i</b>'])}
<p>Hän biçiminde kişi eki yoktur: sadece <b>-i</b>. KPT şimdiki zamandaki gibi: <i>luin</i> (zayıf) – <i>luki</i> (güçlü).</p>
<h4>3. Tür 1’de ünlü değişimi</h4>
${T('Gövde sonu|Ne olur?|Örnek',['-o, -u, -y, -ö|sadece i eklenir|sanoin, puhuin, kysyin','-e, -ä|düşer|luin (luke-), lähdin, kestin (kestä-)','-i|düşer (şimdiki zamanla aynı görünür)|etsin, opin, hän etsi','-a (kelime 2 heceli, ilk ünlü a)|a → <b>o</b>|maksoin, annoin, autoin, aloin, ajoin, lauloin','-a (diğerleri)|düşer|ostin, soitin, muistin, kirjoitin, rakastin'])}
<p><b>t → s olanlar (ezberle):</b> tietää → tie<b>s</b>in, löytää → löy<b>s</b>in, ymmärtää → ymmär<b>s</b>in, pyytää → pyy<b>s</b>in, lentää → len<b>s</b>in, tuntea → tun<b>s</b>in.</p>
<p><b>Düzensizler:</b> olla → olin, oli · tehdä → tein, teki · nähdä → näin, näki · käydä → kävin, kävi.</p>
<h4>4. Olumsuz geçmiş: en/et/ei + -nut/-nyt</h4>
<p>Burada -i- kullanılmaz! <b>Tekil:</b> en puhu<b>nut</b>, et syö<b>nyt</b>, ei tul<b>lut</b>. <b>Çoğul:</b> emme puhu<b>neet</b>, ette syö<b>neet</b>, eivät tul<b>leet</b>.</p>
<p>Ortacın kuruluşu için “Perfekti” konusuna bak.</p>`,
 ex:[['Eilen kävin kaupassa ja ostin leipää.','Dün markete gittim ve ekmek aldım.'],['Viime vuonna asuin Turkissa.','Geçen yıl Türkiye’de yaşadım.'],['Mitä teit viikonloppuna?','Hafta sonu ne yaptın?'],['Heräsin aikaisin ja join kahvia.','Erken uyandım ve kahve içtim.'],['Bussi oli myöhässä, siksi myöhästyin.','Otobüs gecikti, o yüzden geç kaldım.'],['En nähnyt häntä eilen.','Onu dün görmedim.'],['Emme tavanneet viime viikolla.','Geçen hafta buluşmadık.']],
 err:[['Eilen minä menen kouluun.','Eilen minä menin kouluun.','eilen = dün → imperfekti.'],['En menin.','En mennyt.','Olumsuz geçmiş: en + -nut/-nyt ortacı.'],['Me emme puhunut.','Me emme puhuneet.','Çoğul kişilerde ortaç -neet olur.'],['Minä maksin.','Minä maksoin.','2 heceli a…a fiili: a → o.']],
 quiz:[['Eilen minä ___ kotona. (olla)',['olen','olin','ollut'],1,'olla → olin.'],['Hän ___ kahvia aamulla. (juoda)',['joi','juoi','juo'],0,'uo → oi: joi.'],['Me ___ elokuvan. (katsoa)',['katsomme','katsoimme','katsoneet'],1,'katso + i + mme.'],['Minä ___ aikaisin. (herätä)',['heräin','heräsin','herätin'],1,'Tür 4: -si-.'],['En ___ eilen. (opiskella)',['opiskelin','opiskellut','opiskele'],1,'en + ortaç: opiskellut.'],['Sinä ___ laskun. (maksaa)',['maksit','maksoit','maksasit'],1,'a → o: maksoit.'],['He eivät ___. (tulla)',['tullut','tulivat','tulleet'],2,'Çoğul: tulleet.'],['Minä ___ vastauksen. (tietää)',['tiedin','tiesin','tietin'],1,'t → s: tiesin.']]},

{id:'perfekti',cat:'fiil',t:'Perfekti: “yapmış bulunuyorum”',fi:'Perfekti',
 sum:'olla + -nut/-nyt. Geçmişte olmuş ama şimdiyle bağı var: deneyim, hâlâ süren durum ya da sonucu görünen iş.',
 tr:'Türkçede ayrı bir zaman değil; duruma göre “-dım”, “-mış bulunuyorum”, “-dır … -yorum” diye çevrilir.',
 body:`<h4>1. Kuruluş</h4>
${T('Kişi|Olumlu|Olumsuz',['minä|olen puhu<b>nut</b>|en ole puhu<b>nut</b>','sinä|olet puhunut|et ole puhunut','hän|on puhunut|ei ole puhunut','me|olemme puhu<b>neet</b>|emme ole puhu<b>neet</b>','te|olette puhuneet|ette ole puhuneet','he|ovat puhuneet|eivät ole puhuneet'])}
<h4>2. -nut/-nyt ortacı nasıl yapılır?</h4>
${T('Tür|Kural|Örnek',['1|mastar − a/ä + nut|puhua → puhunut, lukea → lukenut','2|mastar − da/dä + nut|syödä → syönyt, tehdä → tehnyt, nähdä → nähnyt','3|mastar − 2 harf + (l)lut / (n)nut / (s)sut|tulla → tullut, mennä → mennyt, pestä → pessyt, nousta → noussut','4, 5, 6|mastar − ta + <b>nn</b>ut|haluta → halunnut, tavata → tavannut, tarvita → tarvinnut'])}
<p>Mastardan yapıldığı için KPT mastardaki gibidir: <i>tavata → tavannut</i> (tapaan değil!).</p>
<h4>3. Ne zaman perfekti?</h4>
<p><b>a) Deneyim</b> (ne zaman olduğu önemli değil): <i>Olen käynyt Lapissa.</i> = Laponya’ya gittim (gitmişliğim var).</p>
<p><b>b) Hâlâ sürüyor</b>: <i>Olen asunut Suomessa kaksi vuotta.</i> = İki yıldır Finlandiya’da yaşıyorum.</p>
<p><b>c) Sonucu şimdi önemli</b>: <i>Olen hukannut avaimeni.</i> = Anahtarımı kaybettim (şu an yok).</p>
<p>Sinyal kelimeler: <b>jo</b> (zaten), <b>vielä</b> (henüz), <b>koskaan</b> (hiç), <b>aina</b>, <b>usein</b>, <b>monta kertaa</b>, <b>kaksi vuotta</b>.</p>
<h4>4. İmperfekti mi, perfekti mi?</h4>
${T('|İmperfekti|Perfekti',['Zaman|belli: eilen, viime vuonna|belli değil / şimdiye kadar','İş|bitti, kapandı|şimdiyle bağlantılı','Örnek|Kävin Lapissa <b>vuonna 2023</b>.|Olen käynyt Lapissa <b>kaksi kertaa</b>.','Örnek|Asuin Turkissa 20 vuotta. (artık değil)|Olen asunut Suomessa vuoden. (hâlâ)'])}
<p><b>Altın kural:</b> Cümlede <i>eilen, viime…, … sitten</i> gibi kesin geçmiş zaman varsa perfekti <b>kullanılmaz</b>.</p>`,
 ex:[['Oletko käynyt Suomessa aikaisemmin?','Daha önce Finlandiya’ya geldin mi?'],['Olen opiskellut suomea puoli vuotta.','Altı aydır Fince öğreniyorum.'],['Hän ei ole koskaan matkustanut Lappiin.','O hiç Laponya’ya gitmedi.'],['Olemme jo syöneet.','Biz zaten yedik.'],['En ole vielä tehnyt läksyjä.','Henüz ödevleri yapmadım.'],['Opiskelijat ovat asuneet Suomessa jo vuoden.','Öğrenciler bir yıldır Finlandiya’da yaşıyor.']],
 err:[['Olen käynyt siellä eilen.','Kävin siellä eilen.','Kesin geçmiş zaman (eilen) → imperfekti.'],['Me olemme puhunut.','Me olemme puhuneet.','Çoğul özne → -neet.'],['Olen tapaanut hänet.','Olen tavannut hänet.','Ortaç mastardan yapılır: tava-ta → tavannut.'],['Minä olen asun täällä vuoden.','Minä olen asunut täällä vuoden.','olla + ortaç gerekir.']],
 quiz:[['Minä ___ Suomessa kaksi vuotta. (hâlâ yaşıyorum)',['asuin','olen asunut','asun ollut'],1,'Hâlâ süren durum → perfekti.'],['Me ___ jo ___. (syödä)',['olemme / syönyt','olemme / syöneet','olimme / syödä'],1,'Çoğul: syöneet.'],['”haluta” ortacı?',['halutnut','halunnut','haluanut'],1,'Tür 4: -nnut.'],['Eilen minä ___ elokuvan.',['olen katsonut','katsoin','katson'],1,'eilen → imperfekti.'],['Hän ei ___ koskaan ___ sushia. (syödä)',['ole / syönyt','on / syönyt','ei / söi'],0,'ei ole + syönyt.'],['”tulla” ortacı?',['tulnut','tullut','tulenut'],1,'Tür 3: tul- + lut.'],['___ sinä käynyt Turkissa?',['Oletko','Olitko','Onko'],0,'sinä → oletko.']]},

{id:'pluskvamperfekti',cat:'fiil',t:'Pluskvamperfekti: “yapmıştım”',fi:'Pluskvamperfekti',
 sum:'olin + -nut/-nyt. Geçmişteki bir olaydan daha önce olmuş işi anlatır. Hikâye anlatırken gerekir.',
 tr:'Türkçedeki <b>-mıştı</b>: <i>Olin syönyt</i> = Ye<b>miştim</b>.',
 body:`<h4>Kuruluş</h4>
${T('Kişi|Olumlu|Olumsuz',['minä|olin puhunut|en ollut puhunut','hän|oli puhunut|ei ollut puhunut','me|olimme puhuneet|emme olleet puhuneet','he|olivat puhuneet|eivät olleet puhuneet'])}
<h4>Ne zaman?</h4>
<p>İki geçmiş olay var ve biri diğerinden <b>önce</b> olmuş. Önce olan pluskvamperfekti, sonra olan imperfekti olur.</p>
<p>Sık bağlaçlar: <b>kun</b> (-dığında), <b>ennen kuin</b> (-meden önce), <b>koska</b> (çünkü), <b>jo</b> (çoktan).</p>
<p><i>Kun tulin kotiin, perhe <b>oli jo syönyt</b>.</i> → Önce yediler, sonra ben geldim.</p>`,
 ex:[['Kun saavuin asemalle, juna oli jo lähtenyt.','İstasyona vardığımda tren çoktan kalkmıştı.'],['Olin opiskellut suomea vuoden, ennen kuin muutin Suomeen.','Finlandiya’ya taşınmadan önce bir yıl Fince öğrenmiştim.'],['Olin väsynyt, koska en ollut nukkunut hyvin.','Yorgundum çünkü iyi uyumamıştım.'],['Opiskelija oli odottanut sähköpostia jo viikon, ennen kuin sai vastauksen.','Öğrenci cevap almadan önce bir haftadır e-posta bekliyordu.']],
 err:[['Kun tulin, hän on lähtenyt.','Kun tulin, hän oli lähtenyt.','Ana olay geçmişte → olla da geçmişte: oli.']],
 quiz:[['Kun tulin kotiin, lapset ___ jo ___. (syödä)',['ovat / syöneet','olivat / syöneet','oli / syönyt'],1,'Çoğul + geçmişten önce: olivat syöneet.'],['”-mıştım” hangi zaman?',['Perfekti','Imperfekti','Pluskvamperfekti'],2,'olin + ortaç.'],['En ___ ___ häntä aikaisemmin. (nähdä)',['ollut / nähnyt','ole / näki','olin / nähnyt'],0,'Olumsuz: en ollut nähnyt.'],['Juna ___ jo ___, kun tulin. (lähteä)',['oli / lähtenyt','on / lähti','oli / lähteä'],0,'oli lähtenyt.']]},

{id:'passiivi',cat:'fiil',t:'Passiivi: “-ılır / -elim”',fi:'Passiivin preesens',
 sum:'Kimin yaptığı önemli değilse ya da genel konuşuyorsan: Suomessa puhutaan suomea. Duyuruların dili budur.',
 tr:'Türkçe edilgen (<b>konuşulur, satılır</b>). Ayrıca konuşma dilinde “biz” yerine ve “hadi …-elim” anlamında kullanılır.',
 body:`<h4>1. Kuruluş</h4>
${T('Tür|Kural|Olumlu|Olumsuz',['1|minä gövdesi + <b>taan/tään</b> (gövde sonu a/ä → <b>e</b>)|puhutaan, luetaan, ost<b>e</b>taan, ann<b>e</b>taan|ei puhuta, ei osteta','2|mastar + <b>an/än</b>|syödään, juodaan, tehdään|ei syödä, ei tehdä','3|mastar + <b>an/än</b>|tullaan, mennään, opiskellaan|ei tulla, ei mennä','4–6|mastar + <b>an/än</b>|halutaan, siivotaan, tarvitaan|ei haluta, ei tarvita'])}
<p>Kolay yol: tür 2–6’da mastarın sonuna <b>-an/-än</b> ekle. Olumsuzda <b>ei</b> + (passiivi − an/än).</p>
<h4>2. Üç kullanım</h4>
<p><b>a) Genel doğru / kural:</b> <i>Suomessa syödään paljon perunaa.</i> = Finlandiya’da çok patates yenir.</p>
<p><b>b) Duyuru ve ilan:</b> <i>Kirjasto suljetaan kello 18. Myydään polkupyörä. Vuokrataan yksiö.</i></p>
<p><b>c) Konuşma dili “biz” ve öneri:</b> <i>Me mennään kotiin.</i> (= me menemme) &nbsp; <i>Mennään kahville!</i> = Hadi kahveye gidelim!</p>
<h4>3. Nesne</h4>
<p>Passiivide bütün nesne <b>-n almaz</b>: <i>Ovi avataan.</i> (kapı açılır) – ama olumsuzda yine partitiivi: <i>Ovea ei avata.</i></p>
<h4>4. Geçmiş passiivi (tanımak yeterli)</h4>
<p><b>-ttiin / -tiin</b>: puhuttiin (konuşuldu), tehtiin (yapıldı), syötiin, mentiin. Olumsuz: ei puhuttu, ei tehty.</p>`,
 ex:[['Suomessa puhutaan suomea ja ruotsia.','Finlandiya’da Fince ve İsveççe konuşulur.'],['Kauppa avataan kello yhdeksän.','Mağaza saat dokuzda açılır.'],['Täällä ei saa tupakoida. Täällä ei tupakoida.','Burada sigara içilmez.'],['Lähdetäänkö jo?','Artık gidelim mi?'],['Nähdään huomenna!','Yarın görüşürüz!'],['Palkka maksetaan kerran kuussa.','Maaş ayda bir ödenir.'],['Myydään kaksio keskustasta.','Merkezde satılık 1+1 daire.']],
 err:[['Suomessa puhuu suomea.','Suomessa puhutaan suomea.','Özne yok, genel durum → passiivi.'],['Kauppa ostataan.','Kauppa ostetaan.','Tür 1’de gövde sonundaki a → e.'],['Ei puhutaan.','Ei puhuta.','Olumsuz passiivide -an düşer.']],
 quiz:[['Suomessa ___ paljon kahvia. (juoda)',['juo','juodaan','juovat'],1,'Tür 2: mastar + an.'],['Kirjasto ___ kello 18. (sulkea)',['suljetaan','sulkeaan','sulkee'],0,'suljen → sulje + taan.'],['”Mennään!” ne demek?',['Gidiyorlar','Hadi gidelim','Gitme'],1,'Passiivi = öneri.'],['Täällä ei ___ ruotsia. (puhua)',['puhutaan','puhuta','puhu'],1,'Olumsuz: ei puhuta.'],['Liput ___ netistä. (ostaa)',['ostataan','ostetaan','ostaan'],1,'a → e: ostetaan.'],['”Nähdään” hangi fiilden?',['nähdä','näyttää','nukkua'],0,'nähdä + än.']]},

{id:'imperatiivi',cat:'fiil',t:'Emir kipi',fi:'Imperatiivi',
 sum:'Yol tarifi, talimat, iş yeri notu, tarif: hepsi emir kipiyle yazılır. Sinä için gövde, te için -kaa/-kää.',
 tr:'Türkçedeki gibi sen-emri en kısa biçimdir: <b>gel / tule</b>. Siz-emri ek alır: <b>gelin / tulkaa</b>.',
 body:`<h4>1. Kuruluş</h4>
${T('|Olumlu|Olumsuz',['<b>sinä</b>|minä biçimi − n: puhu<b>n</b> → <b>Puhu!</b>|<b>Älä</b> puhu!','<b>te</b>|mastar gövdesi + kaa/kää: <b>Puhukaa!</b>|<b>Älkää</b> puhu<b>ko</b>!'])}
${T('Mastar|sinä|te|Olumsuz sinä|Olumsuz te',['puhua|puhu|puhukaa|älä puhu|älkää puhuko','lukea|lue|lukekaa|älä lue|älkää lukeko','syödä|syö|syökää|älä syö|älkää syökö','tulla|tule|tulkaa|älä tule|älkää tulko','mennä|mene|menkää|älä mene|älkää menkö','avata|avaa|avatkaa|älä avaa|älkää avatko','ottaa|ota|ottakaa|älä ota|älkää ottako','olla|ole|olkaa|älä ole|älkää olko'])}
<p><b>te biçimi:</b> tür 1 → mastar − a + kaa (lukekaa); tür 2 → − da + kaa (syökää); tür 3 → − 2 harf + kaa (tulkaa, menkää); tür 4–6 → − a + kaa (avatkaa, valitkaa).</p>
<h4>2. Nesne</h4>
<p>Olumlu emirde bütün nesne <b>eksiz</b>: <i>Avaa ikkuna! Osta maito!</i> Olumsuzda partitiivi: <i>Älä avaa ikkunaa!</i></p>
<h4>3. Nazik yapmak</h4>
<p>Emir tek başına sert değildir ama şunlar yumuşatır: <b>ole hyvä / olkaa hyvä</b>, <b>kiitos</b>, <b>-pa/-pä</b> (Tulepa tänne!), ya da konditionaali: <i>Voisitko avata ikkunan?</i></p>`,
 ex:[['Mene suoraan ja käänny vasemmalle.','Dümdüz git ve sola dön.'],['Ota lääke kaksi kertaa päivässä.','İlacı günde iki kez al.'],['Älä unohda avaimia!','Anahtarları unutma!'],['Istukaa, olkaa hyvä.','Oturun lütfen.'],['Älkää jättäkö tavaroita käytävälle.','Eşyaları koridora bırakmayın.'],['Soita minulle illalla.','Akşam beni ara.'],['Muista ottaa passi mukaan.','Pasaportu yanına almayı unutma.']],
 err:[['Tulet tänne!','Tule tänne!','Emirde -t yok: sadece gövde.'],['Ei puhu!','Älä puhu!','Emrin olumsuzu älä / älkää ile yapılır.'],['Älkää puhu!','Älkää puhuko!','te olumsuzunda fiil -ko/-kö alır.'],['Avaa ikkunan!','Avaa ikkuna!','Olumlu emirde nesne eksiz.']],
 quiz:[['”lukea” → sinä emir?',['lue','luke','luen'],0,'luen − n = lue.'],['”tulla” → te emir?',['tulekaa','tulkaa','tullakaa'],1,'tul + kaa.'],['___ myöhästy! (sinä)',['Ei','Älä','Älkää'],1,'sinä olumsuz: älä.'],['Älkää ___ täällä! (tupakoida)',['tupakoi','tupakoiko','tupakoikaa'],1,'älkää + -ko.'],['”ottaa” → sinä emir?',['otta','ota','ottaa'],1,'otan − n = ota (zayıf).'],['Osta ___! (maito)',['maidon','maito','maitoa'],1,'Olumlu emir: nesne eksiz.'],['”mennä” → te emir?',['menekää','menkää','mennäkää'],1,'men + kää.']]},

{id:'konditionaali',cat:'fiil',t:'Konditionaali: nazik istek ve “-se, -erdi”',fi:'Konditionaali',
 sum:'İşareti -isi-. Üç iş görür: nazik rica (Voisitko…?), dilek (Haluaisin…) ve koşul (Jos olisin…).',
 tr:'<b>Haluaisin</b> = isterdim / rica ediyorum. <b>Jos voisin, tulisin</b> = Yapabilsem gelirdim. Türkçedeki “-se … -erdi” çifti.',
 body:`<h4>1. Kuruluş: he gövdesi + isi + kişi eki</h4>
<p>he biçiminden <b>-vat/-vät</b>’i at, <b>-isi-</b> ekle: <i>puhu-vat → puhu<b>isi</b>n</i>.</p>
${T('Kişi|puhua|olla|Olumsuz',['minä|puhuisin|olisin|en puhuisi','sinä|puhuisit|olisit|et puhuisi','hän|puhuisi|olisi|ei puhuisi','me|puhuisimme|olisimme|emme puhuisi','te|puhuisitte|olisitte|ette puhuisi','he|puhuisivat|olisivat|eivät puhuisi'])}
<p><b>Ünlü değişimleri:</b> gövde sonundaki <b>e</b> ve <b>i</b> düşer (luke- → lu<b>k</b>isin, tule- → tulisin, etsi- → etsisin); uzun ünlü kısalır (saa- → saisin); <b>ie → ei, uo → oi, yö → öi</b> (vie- → veisin, juo- → joisin, syö- → söisin). Diğerleri değişmez (anta- → antaisin, halua- → haluaisin).</p>
<p>Hep <b>güçlü</b> basamak: <i>antaisin, lukisin, ottaisin</i>.</p>
<h4>2. Hazır kalıplar (ezberle, sınavda altın değerinde)</h4>
${T('Fince|Türkçe|Nerede?',['Haluaisin…|… isterdim / rica ediyorum|kafe, mağaza','Saisinko…?|… alabilir miyim?|sipariş','Voisitko / Voisitteko…?|… -ebilir misin / misiniz?|rica','Olisiko mahdollista…?|… mümkün olur mu?|resmî e-posta','Ottaisin…|… alayım|sipariş','Sopisiko…?|… uyar mı?|randevu','Minun pitäisi…|… -mem gerekir / -meliyim|tavsiye, plan','Olisi kiva…|… güzel olurdu|davet'])}
<h4>3. Koşul cümlesi: iki tarafta da konditionaali</h4>
<p><i>Jos minulla <b>olisi</b> aikaa, <b>tulisin</b> mukaan.</i> = Vaktim olsa gelirdim. (gerçek değil / hayal)</p>
<p>Gerçek olasılıkta düz zaman: <i>Jos sataa, jään kotiin.</i> = Yağmur yağarsa evde kalırım.</p>`,
 ex:[['Haluaisin varata ajan lääkärille.','Doktordan randevu almak istiyorum.'],['Saisinko laskun, kiitos?','Hesabı alabilir miyim lütfen?'],['Voisitko puhua hitaammin?','Daha yavaş konuşabilir misin?'],['Ottaisin kahvin ja pullan.','Bir kahve ve çörek alayım.'],['Jos olisin rikas, matkustaisin paljon.','Zengin olsam çok seyahat ederdim.'],['Sinun pitäisi levätä.','Dinlenmen gerekir.'],['Olisi kiva nähdä pian!','Yakında görüşmek güzel olurdu!']],
 err:[['Jos minulla on rahaa, ostaisin auton.','Jos minulla olisi rahaa, ostaisin auton.','Hayalî koşulda iki fiil de konditionaali.'],['Haluisin kahvia.','Haluaisin kahvia.','halua-vat → halua + isi.'],['Voitko sinä auttaisit?','Voisitko auttaa?','Konditionaali yardımcı fiile gelir; asıl fiil mastar kalır.']],
 quiz:[['___ kahvin, kiitos. (haluta, minä)',['Haluan','Haluaisin','Halusin'],1,'Nazik istek: haluaisin.'],['___ auttaa minua? (voida, sinä)',['Voisitko','Voitko olisi','Voisinko'],0,'sinä + -ko: voisitko.'],['Jos ___ aikaa, tulisin. (olla, minulla)',['on','olisi','oli'],1,'Hayalî koşul: olisi.'],['”syödä” → minä konditionaali?',['syöisin','söisin','syisin'],1,'yö → öi: söisin.'],['Sinun ___ levätä. (pitää)',['pitäisi','pitäisit','pidäisi'],0,'Kişisiz, güçlü gövde: pitäisi.'],['”tulla” → me konditionaali?',['tuleisimme','tulisimme','tullisimme'],1,'e düşer: tulisimme.'],['___ laskun? (saada, minä)',['Saisinko','Saanko olisi','Saisitko'],0,'Saisinko = alabilir miyim.']]},

{id:'fiil-fiil',cat:'fiil',t:'Fiil + fiil: mastar, -maan, -massa, -masta, -minen',fi:'Verbi + verbi; MA-infinitiivi',
 sum:'İki fiil yan yana gelince ikincisi çekilmez. Ama hangi biçimde duracağına birinci fiil karar verir.',
 tr:'Türkçede de aynı: <b>gitmek istiyorum</b> (mastar), <b>yüzmeye gidiyorum</b> (-meye), <b>yüzmekteyim</b> (-mekte), <b>yüzmekten geliyorum</b> (-mekten).',
 body:`<h4>1. Birinci fiil + mastar (A-infinitiivi)</h4>
<p>İstek, yetenek, izin, zorunluluk, niyet fiillerinden sonra sözlük biçimi gelir:</p>
<p><b>haluta, voida, osata, saada, aikoa, täytyä, pitää, kannattaa, alkaa, yrittää, muistaa, päättää, ehtiä, jaksaa, tykätä</b></p>
<p><i>Haluan <b>oppia</b> suomea. Osaatko <b>uida</b>? Aion <b>muuttaa</b>. Yritän <b>tulla</b> ajoissa.</i></p>
<h4>2. MA-infinitiivi: hareket ve yer</h4>
<p>Kuruluş: he gövdesi (− vat/vät) + <b>ma/mä</b> + yer eki. <i>puhu-vat → puhuma-</i>, <i>syö-vät → syömä-</i>, <i>opiskele-vat → opiskelema-</i>.</p>
${T('Biçim|Soru|Türkçe|Hangi fiillerle?|Örnek',['-<b>maan</b>/-mään|Mihin?|-meye|mennä, tulla, lähteä, oppia, pystyä, jäädä, ruveta|Menen <b>nukkumaan</b>.','-<b>massa</b>/-mässä|Missä?|-mekte|olla, käydä|Olen <b>syömässä</b>. Käyn <b>uimassa</b>.','-<b>masta</b>/-mästä|Mistä?|-mekten|tulla, palata, lakata|Tulen <b>uimasta</b>.'])}
<p><b>Dikkat:</b> <i>oppia</i> hem mastar hem -maan alabilir ama doğru olan: <i>Opin puhu<b>maan</b> suomea.</i> <i>Pystyn auttamaan.</i></p>
<h4>3. -minen: fiilden isim (“-me, -mek”)</h4>
<p>he gövdesi + <b>minen</b>: <i>uiminen</i> (yüzme), <i>lukeminen</i> (okuma), <i>opiskeleminen</i>.</p>
<p>İsim gibi çekilir: <i>Pidän lukemise<b>sta</b>.</i> (okumayı severim) <i>Uiminen on hauskaa.</i> <i>Aloitin opiskelu<b>n</b>.</i></p>`,
 ex:[['Haluan oppia puhumaan suomea.','Fince konuşmayı öğrenmek istiyorum.'],['Menen kauppaan ostamaan maitoa.','Süt almaya markete gidiyorum.'],['Lapset ovat leikkimässä puistossa.','Çocuklar parkta oynuyor (oynamakta).'],['Käyn uimassa kaksi kertaa viikossa.','Haftada iki kez yüzmeye giderim.'],['Tulen juuri syömästä.','Şimdi yemekten geliyorum.'],['Teemu menee pelaamaan tennistä viikonloppuna.','Teemu hafta sonu tenis oynamaya gidiyor.'],['Kristiina tykkää tanssimisesta.','Kristiina dans etmeyi seviyor.']],
 err:[['Haluan oppimaan suomea.','Haluan oppia suomea.','haluta + mastar.'],['Menen nukkua.','Menen nukkumaan.','mennä + -maan (nereye?).'],['Olen syödä.','Olen syömässä.','“-mekteyim” = olla + -massa.'],['Pidän lukea.','Pidän lukemisesta.','pitää (sevmek) + -sta → fiil isimleşmeli: lukeminen → lukemisesta.']],
 quiz:[['Menen ___ . (nukkua)',['nukkua','nukkumaan','nukkumassa'],1,'mennä → -maan.'],['Haluan ___ kahvia. (juoda)',['juoda','juomaan','juomassa'],0,'haluta + mastar.'],['Olen ___ . (syödä; şu an)',['syömään','syömässä','syödä'],1,'olla + -massa.'],['Käyn ___ lauantaisin. (uida)',['uimassa','uimaan','uida'],0,'käydä + -massa.'],['Opin ___ suomea. (puhua)',['puhumasta','puhumaan','puhumassa'],1,'oppia + -maan.'],['Tulen ___ . (tehdä töitä)',['tekemässä töitä','tekemästä töitä','tehdä töitä'],1,'tulla (nereden?) + -masta.'],['Pidän ___ . (lukea)',['lukemaan','lukemisesta','lukea'],1,'pitää + -minen + sta.']]},

{id:'rektio',cat:'fiil',t:'Fiil hangi hâli ister? (rektio)',fi:'Verbirektio',
 sum:'Her fiil yanındaki kelimenin ekini belirler. Fiili tek başına değil, ekiyle birlikte öğren: tykätä + -sta.',
 tr:'Türkçede de aynı şey var: bir şey<b>den</b> hoşlanmak, biri<b>ne</b> yardım etmek, biri<b>ni</b> beklemek. Ama Fincenin seçtiği ek Türkçeyle aynı olmayabilir!',
 body:`<h4>Fiil + partitiivi (-a/-ä, -ta/-tä)</h4>
${T('Fiil|Örnek|Türkçe',['rakastaa|Rakastan sinu<b>a</b>.|Seni seviyorum.','odottaa|Odotan bussi<b>a</b>.|Otobüsü bekliyorum.','auttaa|Autan ystävä<b>ä</b>.|Arkadaş<b>a</b> yardım ediyorum. (!)','etsiä|Etsin avaimi<b>a</b>.|Anahtarları arıyorum.','ajatella|Ajattelen sinu<b>a</b>.|Seni düşünüyorum.','opiskella, puhua|Opiskelen suome<b>a</b>.|Fince öğreniyorum.','katsoa, kuunnella|Katson televisio<b>ta</b>.|Televizyon izliyorum.','käyttää, tarvita*|Käytän puhelin<b>ta</b>.|Telefonu kullanıyorum.','kiittää, onnitella|Kiitän sinu<b>a</b>.|Sana teşekkür ediyorum. (!)'])}
<h4>Fiil + -sta/-stä (elatiivi)</h4>
${T('Fiil|Örnek|Türkçe',['pitää, tykätä|Pidän kahvi<b>sta</b>.|Kahveyi severim. (!)','puhua, kertoa (hakkında)|Kerron perhee<b>stä</b>ni.|Ailemden bahsediyorum.','kiittää (… için)|Kiitos avu<b>sta</b>!|Yardım için teşekkürler!','olla kiinnostunut|Olen kiinnostunut musiiki<b>sta</b>.|Müzikle ilgileniyorum.','nauttia|Nautin kesä<b>stä</b>.|Yazın tadını çıkarıyorum.','maksaa (… için)|Maksan lipu<b>sta</b> 10 euroa.|Bilet için 10 avro ödüyorum.'])}
<h4>Fiil + -Vn (illatiivi)</h4>
${T('Fiil|Örnek|Türkçe',['tutustua|Tutustun uusi<b>in</b> ihmisi<b>in</b>.|Yeni insanlarla tanışıyorum. (!)','rakastua|Rakastuin Suome<b>en</b>.|Finlandiya’ya âşık oldum.','osallistua|Osallistun kurssi<b>in</b>.|Kursa katılıyorum.','luottaa|Luotan sinu<b>un</b>.|Sana güveniyorum.','tottua|Totuin kylmä<b>än</b>.|Soğuğa alıştım.','jäädä|Jään koti<b>in</b>.|Evde kalıyorum. (!)'])}
<h4>Fiil + -lle (kime?) ve -lta (kimden?)</h4>
${T('Fiil|Örnek|Türkçe',['soittaa -lle|Soitan äidi<b>lle</b>.|Annemi arıyorum. (!)','antaa, lähettää, kertoa -lle|Lähetän sinu<b>lle</b> viestin.|Sana mesaj gönderiyorum.','vastata -lle / -Vn|Vastaan opettaja<b>lle</b>. Vastaan kysymykse<b>en</b>.|Öğretmene / soruya cevap veriyorum.','kysyä, pyytää -lta|Kysyn opettaja<b>lta</b>.|Öğretmen<b>e</b> soruyorum. (!)','näyttää, kuulostaa, maistua, tuntua -lta|Se kuulostaa hyvä<b>ltä</b>.|Kulağa hoş geliyor.'])}
<p>(!) işaretliler Türkçeden farklı ek isteyenlerdir – en çok hata bunlarda yapılır.</p>
<p>* <i>tarvita</i> bütün nesneyle -n de alır: <i>Tarvitsen uuden puhelimen.</i></p>`,
 ex:[['Tykkään suomalaisesta musiikista.','Fin müziğinden hoşlanıyorum.'],['Odotan sinua aseman edessä.','Seni istasyonun önünde bekliyorum.'],['Voitko auttaa minua?','Bana yardım edebilir misin?'],['Soitan sinulle illalla.','Akşam seni ararım.'],['Kysy opettajalta!','Öğretmene sor!'],['Se kuulostaa hyvältä.','Kulağa hoş geliyor.'],['Kiitos kutsusta!','Davet için teşekkürler!'],['Jään tänään kotiin.','Bugün evde kalıyorum.']],
 err:[['Pidän kahvia.','Pidän kahvista.','pitää (sevmek) + -sta. (Pidän kahvia = kahveyi tutuyorum.)'],['Autan sinulle.','Autan sinua.','auttaa + partitiivi.'],['Soitan sinua.','Soitan sinulle.','soittaa + -lle.'],['Kysyn opettajalle.','Kysyn opettajalta.','kysyä + -lta (kimden?).'],['Jään kotona.','Jään kotiin.','jäädä + nereye (illatiivi).']],
 quiz:[['Pidän ___ . (musiikki)',['musiikkia','musiikista','musiikkiin'],1,'pitää + -sta.'],['Odotan ___ . (bussi)',['bussin','bussia','bussille'],1,'odottaa + partitiivi.'],['Soitan ___ . (äiti)',['äitiä','äidille','äidiltä'],1,'soittaa + -lle.'],['Kysyn ___ . (opettaja)',['opettajalta','opettajalle','opettajaa'],0,'kysyä + -lta.'],['Autan ___ . (sinä)',['sinulle','sinua','sinut'],1,'auttaa + partitiivi.'],['Tutustun ___ . (Suomi)',['Suomea','Suomessa','Suomeen'],2,'tutustua + illatiivi.'],['Kiitos ___ ! (apu)',['avusta','apua','avulle'],0,'kiittää + -sta.'],['Se näyttää ___ . (hyvä)',['hyvää','hyvältä','hyvälle'],1,'näyttää + -lta.']]}
];
