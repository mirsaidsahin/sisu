// Gramer konuları 2/2: isimler, hâller ve cümle kurma.
window.SISU_GRAMMAR.push(
{id:'haller',cat:'isim',t:'Hâllere genel bakış',fi:'Sijamuodot',
 sum:'Fincede edat yerine ek kullanılır. A2 için 9 hâl + 2 yardımcı hâl yeter. Her hâl bir soruya cevap verir.',
 tr:'Türkçe de hâl dilidir: ev, ev<b>in</b>, ev<b>i</b>, ev<b>de</b>, ev<b>den</b>, ev<b>e</b>. Fince sadece “iç” ve “dış/yüzey” ayrımını ekler.',
 body:`<h4>A2 hâl tablosu (örnek: talo = ev)</h4>
${T('Hâl|Ek|Soru|Tekil|Çoğul|Türkçe',['Nominatiivi|–, çoğul -t|Kuka? Mikä?|talo|talot|ev','Genetiivi|-n|Kenen? Minkä?|talon|talojen|evin','Partitiivi|-a, -ta, -tta|Mitä? Ketä?|taloa|taloja|(biraz / bir kısım) ev','Inessiivi|-ssa|Missä?|talossa|taloissa|evde (içinde)','Elatiivi|-sta|Mistä?|talosta|taloista|evden (içinden)','Illatiivi|-Vn, -hVn, -seen|Mihin?|taloon|taloihin|eve (içine)','Adessiivi|-lla|Missä? Millä? Kenellä?|talolla|taloilla|evde (yanında/üstünde); ile','Ablatiivi|-lta|Mistä? Keneltä?|talolta|taloilta|evden (yanından)','Allatiivi|-lle|Mihin? Kenelle?|talolle|taloille|eve (yanına); -e/-a'])}
<h4>Yardımcı iki hâl (kalıp olarak bil)</h4>
${T('Hâl|Ek|Kullanım|Örnek',['Essiivi|-na/-nä|gün, tarih; “olarak”|maanantai<b>na</b>, tänä vuon<b>na</b>, työskentelen opettaja<b>na</b>','Translatiivi|-ksi|“-e dönüşmek”, dil, süre hedefi|suome<b>ksi</b>, kahde<b>ksi</b> viikoksi, tulla sairaa<b>ksi</b>'])}
<h4>Ekler neye eklenir?</h4>
<p>Çoğu ek yalın hâle değil <b>gövdeye</b> eklenir. Gövdeyi genetiividen bulursun: <i>nainen → naise-n → naise<b>lla</b></i>, <i>huone → huonee-n → huonee<b>ssa</b></i>. Ayrıntı: “Kelime tipleri” konusu.</p>
<p>Sıfat, sayı ve işaret zamiri de aynı eki alır: <i>tä<b>ssä</b> iso<b>ssa</b> talo<b>ssa</b></i> = bu büyük evde.</p>`,
 ex:[['Talo on suuri.','Ev büyük.'],['Talon katto on punainen.','Evin çatısı kırmızı.'],['Tällä kadulla on kymmenen taloa.','Bu sokakta on ev var.'],['Asun pienessä talossa.','Küçük bir evde oturuyorum.'],['Tulen talosta ulos.','Evden dışarı çıkıyorum.'],['Muutan uuteen taloon.','Yeni bir eve taşınıyorum.'],['Mitä tämä on suomeksi?','Bu Fincede ne demek?']],
 err:[['Asun iso talossa.','Asun isossa talossa.','Sıfat da ismin ekini alır.'],['naisenlla','naisella','Ek gövdeye gelir: naise- + lla.']],
 quiz:[['”Missä?” sorusuna cevap veren hâl?',['Inessiivi (-ssa)','Elatiivi (-sta)','Illatiivi (-Vn)'],0,'Missä? = nerede? → -ssa.'],['”Kenen?” hangi hâl?',['Partitiivi','Genetiivi','Allatiivi'],1,'Kenen? = kimin? → -n.'],['”talosta” ne demek?',['evde','evden','eve'],1,'-sta = -den (içinden).'],['”Kenelle?” hangi ek?',['-lta','-lla','-lle'],2,'Kime? → -lle.'],['”bu büyük evde” = ?',['tämä iso talossa','tässä isossa talossa','tässä iso talossa'],1,'Hepsi aynı eki alır.'],['”maanantaina” hangi hâl?',['Essiivi','Inessiivi','Adessiivi'],0,'-na: günlerde essiivi.']]},

{id:'genetiivi',cat:'isim',t:'Genetiivi: -n',fi:'Genetiivi',
 sum:'“-in/-nın” eki. Sahiplik, edatlardan önce, täytyy cümlesinde ve bütün nesnede kullanılır. Gövdeyi de buradan öğrenirsin.',
 tr:'<b>Aino<span>n</span> auto</b> = Aino’<b>nun</b> araba<b>sı</b>. Fark: Fincede ikinci kelime ek almaz.',
 body:`<h4>1. Dört kullanım</h4>
<p><b>a) Sahiplik:</b> <i>opettaja<b>n</b> kirja</i> = öğretmenin kitabı. <i>Suome<b>n</b> pääkaupunki</i>.</p>
<p><b>b) Edatlardan önce</b> (Fincede edat sonda durur):</p>
${T('Edat|Anlam|Örnek',['kanssa|ile|ystävä<b>n</b> kanssa','jälkeen|-den sonra|kurssi<b>n</b> jälkeen','aikana|sırasında|loma<b>n</b> aikana','takia / vuoksi|yüzünden|sää<b>n</b> takia','vieressä|yanında|kaupa<b>n</b> vieressä','edessä / takana|önünde / arkasında|talo<b>n</b> edessä','alla / päällä|altında / üstünde|pöydä<b>n</b> alla','lähellä|yakınında|asema<b>n</b> lähellä','kautta|üzerinden|Helsingi<b>n</b> kautta','mielestä|-e göre|minu<b>n</b> mielestäni'])}
<p><b>İstisna:</b> <i>ennen</i> ve <i>ilman</i> öne gelir ve partitiivi ister: <i>ennen kurssi<b>a</b></i>, <i>ilman maito<b>a</b></i>.</p>
<p><b>c) Zorunluluk cümlesinde özne:</b> <i>Minu<b>n</b> täytyy lähteä. Anna<b>n</b> pitää opiskella.</i></p>
<p><b>d) Bütün, tamamlanan nesne:</b> <i>Ostan auto<b>n</b>. Luin kirja<b>n</b>.</i></p>
<h4>2. Gövde değişir mi?</h4>
<p>-n heceyi kapattığı için KPT <b>zayıflar</b>: <i>kauppa → kaupan, katu → kadun, pöytä → pöydän, kaupunki → kaupungin</i>.</p>
<p>Kelime tipine göre: <i>nainen → naisen, huone → huoneen, vesi → veden, vastaus → vastauksen, puhelin → puhelimen</i>.</p>
<h4>3. Kişi zamirleri</h4>
<p>minun, sinun, hänen, meidän, teidän, heidän · kenen? (kimin) · tämän, tuon, sen</p>`,
 ex:[['Tämä on ystäväni auto. – Kenen? – Ystävän.','Bu arkadaşımın arabası. – Kimin? – Arkadaşın.'],['Menen kauppaan työn jälkeen.','İşten sonra markete gidiyorum.'],['Apteekki on pankin vieressä.','Eczane bankanın yanında.'],['Asun lähellä koulua / koulun lähellä.','Okula yakın oturuyorum.'],['Sään takia juna on myöhässä.','Hava yüzünden tren gecikti.'],['Opettajan täytyy lähteä aikaisin.','Öğretmenin erken çıkması gerekiyor.']],
 err:[['ystävä kanssa','ystävän kanssa','kanssa genetiivi ister.'],['kauppan vieressä','kaupan vieressä','-n ile KPT zayıflar.'],['kurssin ennen','ennen kurssia','ennen öne gelir + partitiivi.']],
 quiz:[['ystävä___ kanssa',['-n','-ä','-llä'],0,'kanssa + genetiivi.'],['katu → genetiivi?',['katun','kadun','katuun'],1,'t → d.'],['nainen → genetiivi?',['nainenin','naisen','naista'],1,'-nen → -sen.'],['työ___ jälkeen',['työtä','työn','työhön'],1,'jälkeen + genetiivi.'],['ennen ___ (kurssi)',['kurssin','kurssia','kurssissa'],1,'ennen + partitiivi.'],['___ täytyy opiskella. (minä)',['Minä','Minun','Minua'],1,'täytyy cümlesinde genetiivi.'],['kaupunki → genetiivi?',['kaupunkin','kaupungin','kaupunin'],1,'nk → ng.']]},

{id:'partitiivi',cat:'isim',t:'Partitiivi: Fincenin en önemli eki',fi:'Partitiivi',
 sum:'“Bir kısmı / belirsiz miktar / tamamlanmamış” fikrini verir. Sayılardan, miktarlardan ve olumsuzdan sonra hep partitiivi gelir.',
 tr:'Türkçede karşılığı yok. En yakın his: <b>“su içiyorum”</b> (belirsiz → partitiivi) ile <b>“suyu içtim”</b> (hepsi → -n) arasındaki fark.',
 body:`<h4>1. Ek nasıl seçilir?</h4>
${T('Kelime sonu|Ek|Örnek',['tek ünlü (a, o, u, ä, ö, y, yeni -i)|-a / -ä|talo<b>a</b>, kirja<b>a</b>, bussi<b>a</b>, pöytä<b>ä</b>','iki ünlü ya da ünsüz|-ta / -tä|maa<b>ta</b>, työ<b>tä</b>, puhelin<b>ta</b>, vastaus<b>ta</b>','-e|-tta / -ttä|huone<b>tta</b>, perhe<b>ttä</b>, kirje<b>ttä</b>','-nen|-sta / -stä|nai<b>sta</b>, punai<b>sta</b>, ihmi<b>stä</b>','eski -i kelimeleri|-ea / -eä ya da -ta|järve<b>ä</b>, ove<b>a</b>, lehte<b>ä</b>; pien<b>tä</b>, suur<b>ta</b>, las<b>ta</b>','-si|-tta / -ttä|vet<b>tä</b> (vesi), uut<b>ta</b> (uusi), kät<b>tä</b> (käsi)'])}
<p>Partitiivide KPT <b>güçlü</b> kalır: <i>kauppaa, katua, pöytää</i>.</p>
<h4>2. Yedi kullanım</h4>
<p><b>① Sayıdan sonra</b> (1 hariç) – tekil partitiivi: <i>kaksi kahvi<b>a</b>, viisi euro<b>a</b>, kymmenen minuutti<b>a</b></i>.</p>
<p><b>② Miktar kelimesinden sonra:</b> <i>paljon, vähän, monta, lasi, kuppi, kilo, litra, pala</i> → <i>paljon raha<b>a</b>, lasi vet<b>tä</b>, kilo omeno<b>ita</b></i>.</p>
<p><b>③ Olumsuz cümlede:</b> <i>En osta auto<b>a</b>. Minulla ei ole aika<b>a</b>. Täällä ei ole pankki<b>a</b>.</i></p>
<p><b>④ Sayılamayan madde, belirsiz miktar:</b> <i>Juon kahvi<b>a</b>. Ostan maito<b>a</b> ja leipä<b>ä</b>.</i></p>
<p><b>⑤ Süren, bitmemiş iş:</b> <i>Luen kirja<b>a</b>.</i> (okuyorum, bitmedi) ↔ <i>Luin kirja<b>n</b>.</i> (bitirdim)</p>
<p><b>⑥ Partitiivi isteyen fiiller:</b> <i>rakastaa, odottaa, auttaa, etsiä, ajatella, opiskella, katsoa, kuunnella</i>.</p>
<p><b>⑦ Dilek ve selamlar:</b> <i>Hyvä<b>ä</b> päivä<b>ä</b>! Hauska<b>a</b> viikonloppu<b>a</b>! Onne<b>a</b>!</i></p>
<h4>3. Kişi zamirleri</h4>
<p>minua, sinua, häntä, meitä, teitä, heitä · mitä? ketä? · tätä, tuota, sitä</p>
<h4>4. “Kahvi on hyvää”</h4>
<p>Madde ismi özne olunca sıfat partitiivi olur: <i>Kahvi on kuuma<b>a</b>. Maito on kylmä<b>ä</b>.</i> Sayılabilir tek nesnede olmaz: <i>Kuppi on kuuma.</i></p>`,
 ex:[['Minulla on kaksi lasta.','İki çocuğum var.'],['Saisinko lasin vettä?','Bir bardak su alabilir miyim?'],['En syö lihaa.','Et yemiyorum.'],['Ostan maitoa, leipää ja juustoa.','Süt, ekmek ve peynir alıyorum.'],['Odotan bussia jo kymmenen minuuttia.','On dakikadır otobüs bekliyorum.'],['Hyvää syntymäpäivää!','Doğum günün kutlu olsun!'],['Suomessa on paljon järviä.','Finlandiya’da çok göl var.']],
 err:[['kaksi kahvit','kaksi kahvia','Sayıdan sonra tekil partitiivi (çoğul değil!).'],['Minulla ei ole auto.','Minulla ei ole autoa.','Olumsuz → partitiivi.'],['paljon raha','paljon rahaa','paljon + partitiivi.'],['kaksi huonea','kaksi huonetta','-e ile biten kelime: -tta.']],
 quiz:[['kolme ___ (kirja)',['kirjat','kirjaa','kirjan'],1,'Sayı + tekil partitiivi.'],['lasi ___ (vesi)',['vesiä','vettä','veden'],1,'vesi → vettä.'],['En juo ___ . (kahvi)',['kahvin','kahvia','kahvi'],1,'Olumsuz + madde → partitiivi.'],['huone → partitiivi?',['huonea','huonetta','huoneta'],1,'-e → -tta.'],['nainen → partitiivi?',['nainenta','naista','naisea'],1,'-nen → -sta.'],['Hyvää ___ ! (yö)',['yön','yötä','yöä'],1,'Dilek + partitiivi; iki ünlü → -tä.'],['paljon ___ (työ)',['työä','työn','työtä'],2,'Tek heceli, uzun → -tä.'],['”Luen kirjaa.” ne demek?',['Kitabı okudum, bitti.','Kitap okuyorum (bitmedi).','Kitap okumam.'],1,'Partitiivi = süren iş.']]},

{id:'ic-yer',cat:'isim',t:'İç yer hâlleri: -ssa, -sta, -Vn',fi:'Sisäpaikallissijat',
 sum:'Bir şeyin içinde olmak, içinden çıkmak, içine girmek. Kapalı mekânlar, şehirler, ülkelerin çoğu.',
 tr:'<b>-ssa = -de</b>, <b>-sta = -den</b>, <b>-Vn = -e</b>. Koulu<b>ssa</b> / okul<b>da</b>, koulu<b>sta</b> / okul<b>dan</b>, koulu<b>un</b> / okul<b>a</b>.',
 body:`<h4>1. Üç soru, üç ek</h4>
${T('Soru|Ek|Örnek|Türkçe',['Missä? (nerede)|-ssa / -ssä|Olen koulu<b>ssa</b>.|Okuldayım.','Mistä? (nereden)|-sta / -stä|Tulen koulu<b>sta</b>.|Okuldan geliyorum.','Mihin? (nereye)|ünlü uzar + n|Menen koulu<b>un</b>.|Okula gidiyorum.'])}
<h4>2. “Nereye” (illatiivi) üç şekilde yapılır</h4>
${T('Kelime|Kural|Örnek',['çoğu kelime|son ünlüyü tekrarla + n|talo → talo<b>on</b>, kauppa → kauppa<b>an</b>, Suomi → Suome<b>en</b>','tek heceli / uzun ünlülü|h + ünlü + n|maa → maa<b>han</b>, työ → työ<b>hön</b>, tämä → tä<b>hän</b>','-e kelimeleri, çok heceli uzun ünlü|-seen|huone → huonee<b>seen</b>, perhe → perhee<b>seen</b>'])}
<p>İllatiivi her zaman <b>güçlü</b> basamak: <i>kauppaan, kaupunkiin, Helsinkiin, pöytään</i>.</p>
<h4>3. Özel yer kelimeleri</h4>
${T('|Nerede|Nereden|Nereye',['ev|koto<b>na</b>|koto<b>a</b>|koti<b>in</b>','iş|töi<b>ssä</b>|töi<b>stä</b>|töi<b>hin</b>','bura|tää<b>llä</b>|tää<b>ltä</b>|tä<b>nne</b>','ora|sie<b>llä</b>|sie<b>ltä</b>|si<b>nne</b>','dışarı|ulko<b>na</b>|ulko<b>a</b>|ulo<b>s</b>'])}
<h4>4. Yer dışındaki kullanımlar</h4>
<p><b>-ssa:</b> aylar (<i>helmikuu<b>ssa</b></i>), üstündeki giysi (<i>hattu pää<b>ssä</b></i>), “… başına” (<i>kerran viiko<b>ssa</b></i>).</p>
<p><b>-sta:</b> hakkında (<i>puhumme sää<b>stä</b></i>), sevmek (<i>pidän sinu<b>sta</b></i>), teşekkür (<i>kiitos lahja<b>sta</b></i>), “-den beri/-den başlayarak” (<i>kahdeksa<b>sta</b> neljään</i>), bence (<i>minu<b>sta</b></i>).</p>
<p><b>-Vn:</b> “-e kadar” (<i>kahdeksasta neljä<b>än</b></i>), bazı fiiller (<i>tutustua, jäädä, rakastua</i>).</p>`,
 ex:[['Asun Hämeenlinnassa, mutta olen kotoisin Turkista.','Hämeenlinna’da yaşıyorum ama Türkiyeliyim.'],['Menen aamulla töihin ja tulen töistä viideltä.','Sabah işe gidiyorum ve beşte işten geliyorum.'],['Laitan avaimet laukkuun.','Anahtarları çantaya koyuyorum.'],['Otan kirjan laukusta.','Kitabı çantadan alıyorum.'],['Koe on helmikuussa.','Sınav şubatta.'],['Muutin Suomeen kaksi vuotta sitten.','İki yıl önce Finlandiya’ya taşındım.'],['Olen töissä kahdeksasta neljään.','Sekizden dörde çalışıyorum.']],
 err:[['Menen koulussa.','Menen kouluun.','Hareket (nereye) → illatiivi.'],['Olen kotissa.','Olen kotona.','koti özeldir: kotona, kotoa, kotiin.'],['Menen kaupaan.','Menen kauppaan.','İllatiivi güçlü kalır.'],['Menen huoneen.','Menen huoneeseen.','-e kelimesi: -seen.']],
 quiz:[['Olen ___ . (kirjasto)',['kirjastoon','kirjastossa','kirjastosta'],1,'Nerede? → -ssa.'],['Menen ___ . (kauppa)',['kaupassa','kaupaan','kauppaan'],2,'Nereye? Güçlü: kauppaan.'],['Tulen ___ . (Turkki)',['Turkista','Turkkista','Turkkiin'],0,'Nereden? kk → k: Turkista.'],['Menen ___ . (koti)',['kotiin','kotona','kotoa'],0,'koti → kotiin.'],['maa → “ülkeye”?',['maaan','maahan','maaseen'],1,'Tek heceli: h + a + n.'],['Olen ___ . (työ)',['työssä','töissä','työllä'],1,'Özel: töissä.'],['huone → “odaya”?',['huoneen','huoneeseen','huonehen'],1,'-e → -seen.'],['Koe on ___ . (helmikuu)',['helmikuulla','helmikuussa','helmikuuna'],1,'Aylar -ssa alır.']]},

{id:'dis-yer',cat:'isim',t:'Dış yer hâlleri: -lla, -lta, -lle',fi:'Ulkopaikallissijat',
 sum:'Yüzeyde / açık alanda olmak, oradan ayrılmak, oraya gitmek. Ayrıca “kimde, kimden, kime” ve “ne ile”.',
 tr:'Türkçede yine <b>-de, -den, -e</b>. Fince “içi” ile “üstü / yanı / kişi”yi ayırır: laukussa (çantanın içinde) ↔ pöydällä (masanın üstünde).',
 body:`<h4>1. Üç soru, üç ek</h4>
${T('Soru|Ek|Örnek|Türkçe',['Missä? Millä? Kenellä?|-lla / -llä|Kirja on pöydä<b>llä</b>.|Kitap masada.','Mistä? Miltä? Keneltä?|-lta / -ltä|Otan kirjan pöydä<b>ltä</b>.|Kitabı masadan alıyorum.','Mihin? Mille? Kenelle?|-lle|Laitan kirjan pöydä<b>lle</b>.|Kitabı masaya koyuyorum.'])}
<h4>2. Beş kullanım</h4>
<p><b>① Yüzey ve açık yer:</b> <i>pöydällä, lattialla, seinällä, kadulla, torilla, pihalla, asemalla, pysäkillä, parvekkeella, rannalla</i>.</p>
<p><b>② Kişiler:</b> <i>Minu<b>lla</b> on auto.</i> (bende) · <i>Annan sinu<b>lle</b> kirjan.</i> (sana) · <i>Sain viestin opettaja<b>lta</b>.</i> (öğretmenden)</p>
<p><b>③ Araç, alet:</b> <i>bussi<b>lla</b>, juna<b>lla</b>, auto<b>lla</b>, kynä<b>llä</b>, korti<b>lla</b></i> = otobüsle, trenle, kalemle, kartla.</p>
<p><b>④ Zaman:</b> günün bölümleri ve mevsimler: <i>aamu<b>lla</b>, päivä<b>llä</b>, illa<b>lla</b>, yö<b>llä</b>, talve<b>lla</b>, kesä<b>llä</b>, tä<b>llä</b> viiko<b>lla</b></i>. Saat: <i>kahde<b>lta</b></i> (ikide).</p>
<p><b>⑤ Etkinlik:</b> <i>kurssi<b>lla</b>, loma<b>lla</b>, matka<b>lla</b>, lounaa<b>lla</b>, kävely<b>llä</b>, tunni<b>lla</b></i>.</p>
<h4>3. -ssa mı -lla mı?</h4>
${T('-ssa (içinde)|-lla (üstünde / yanında / açıkta)',['laukussa, kaapissa, bussissa|pöydällä, lattialla, kadulla','koulussa, kaupassa, pankissa|asemalla, torilla, pysäkillä, kentällä','Suomessa, Turkissa, Helsingissä|Venäjällä, Tampereella, Rovaniemellä','talossa (binanın içinde)|talolla (evin orada)'])}
<p>Şehirlerde ezber: çoğu -ssa; ama <i>Tampere<b>ella</b>, Vantaa<b>lla</b>, Rovanieme<b>llä</b>, Seinäjoe<b>lla</b></i>.</p>
<h4>4. Kişi zamirleri</h4>
<p>minulla, sinulla, hänellä, meillä, teillä, heillä · minulle, sinulle, hänelle… · minulta, sinulta, häneltä…</p>
<p><b>meillä</b> = bizde / bizim evde: <i>Tule meille!</i> = Bize gel!</p>`,
 ex:[['Odotan sinua asemalla.','Seni istasyonda bekliyorum.'],['Tulen kouluun bussilla.','Okula otobüsle geliyorum.'],['Annan lahjan äidille.','Hediyeyi anneme veriyorum.'],['Sain sähköpostin opettajalta.','Öğretmenden e-posta aldım.'],['Aamulla juon kahvia parvekkeella.','Sabah balkonda kahve içerim.'],['Kesällä olen lomalla.','Yazın tatildeyim.'],['Voinko maksaa kortilla?','Kartla ödeyebilir miyim?']],
 err:[['Kirja on pöydässä.','Kirja on pöydällä.','Masanın üstü → -lla. (pöydässä = masaya oturmuş hâlde)'],['Tulen bussissa.','Tulen bussilla.','Araç “ile” → -lla.'],['Asun Tampereessa.','Asun Tampereella.','Tampere -lla alan şehirlerden.'],['Annan sinua kirjan.','Annan sinulle kirjan.','Kime? → -lle.']],
 quiz:[['Kirja on ___ . (pöytä)',['pöydässä','pöydällä','pöytään'],1,'Üstünde → -llä.'],['Menen töihin ___ . (juna)',['junassa','junalla','junaan'],1,'Araç → -lla.'],['Annan kirjan ___ . (sinä)',['sinulle','sinulla','sinua'],0,'Kime? → -lle.'],['Sain lahjan ___ . (ystävä)',['ystävälle','ystävältä','ystävällä'],1,'Kimden? → -ltä.'],['Odotan ___ . (pysäkki)',['pysäkissä','pysäkillä','pysäkkiin'],1,'Açık yer + kk → k: pysäkillä.'],['___ on kylmä. (talvi)',['Talvessa','Talvella','Talvena'],1,'Mevsimler -lla.'],['Menen ___ . (tori)',['torille','toriin','torilla'],0,'Nereye? açık yer → -lle.'],['Asun ___ . (Tampere)',['Tampereessa','Tampereella','Tamperella'],1,'Tampereella.']]},

{id:'cogul',cat:'isim',t:'Çoğul',fi:'Monikko',
 sum:'Yalın çoğul -t ile yapılır. Diğer hâllerde çoğul işareti -i- olur. Sayılardan sonra çoğul kullanılmaz!',
 tr:'Türkçede -ler/-lar her yerde aynı. Fincede yalın hâlde <b>-t</b> (talo<b>t</b>), diğer hâllerde <b>-i-</b> (talo<b>i</b>ssa = evlerde).',
 body:`<h4>1. Yalın çoğul: gövde + t</h4>
<p>-t heceyi kapatır → KPT zayıf: <i>kauppa → kaupa<b>t</b>, katu → kadu<b>t</b>, kukka → kuka<b>t</b></i>.</p>
<p>Kelime tipleri: <i>nainen → naise<b>t</b>, huone → huonee<b>t</b>, lapsi → lapse<b>t</b>, vastaus → vastaukse<b>t</b></i>.</p>
<p>Fiil ve sıfat uyar: <i>Uude<b>t</b> opiskelija<b>t</b> o<b>vat</b> luokassa.</i></p>
<p>Bütün nesne olarak da -t: <i>Ostin kirja<b>t</b>.</i> = Kitapları aldım.</p>
<h4>2. Sayıdan sonra ÇOĞUL YOK</h4>
<p><i>kaksi kirja<b>a</b></i> (tekil partitiivi). Fiil de tekil: <i>Kaksi opiskelijaa <b>on</b> poissa.</i></p>
<h4>3. Çoğul partitiivi: “birtakım, bazı, çok”</h4>
${T('Tekil|Çoğul partitiivi|Kural',['talo, katu, pöytä|talo<b>ja</b>, katu<b>ja</b>, pöyt<b>iä</b>|-o/-u/-y + ja; -ä → iä','kirja, koira, kukka|kirj<b>oja</b>, koir<b>ia</b>, kukk<b>ia</b>|-a → oja (ilk ünlü a/e/i) ya da ia (ilk ünlü o/u)','bussi, lasi|buss<b>eja</b>, las<b>eja</b>|yeni -i → eja','lapsi, pieni, kieli|laps<b>ia</b>, pien<b>iä</b>, kiel<b>iä</b>|eski -i → ia/iä','nainen, ihminen|nais<b>ia</b>, ihmis<b>iä</b>|-nen → sia','huone, perhe|huone<b>ita</b>, perhe<b>itä</b>|-e → eita','opiskelija, omena|opiskelijo<b>ita</b>, omeno<b>ita</b>|3+ hece: oita'])}
<p>Kullanım: <i>paljon</i>’dan sonra, “var” cümlesinde, olumsuzda: <i>Pöydällä on kirjo<b>ja</b>. Minulla on paljon ystäv<b>iä</b>. Suomessa on tuhansia järv<b>iä</b>.</i></p>
<h4>4. Çoğul yer hâlleri (tanımak yeterli)</h4>
<p>gövde + <b>i</b> + ek: <i>talo<b>i</b>ssa, kaupo<b>i</b>ssa, ihmis<b>i</b>lle, ystäv<b>i</b>en kanssa, lapsi<b>lle</b></i>. İllatiivi: <i>talo<b>ihin</b>, kaupp<b>oihin</b>, uus<b>iin</b></i>.</p>
<h4>5. Hep çoğul olan kelimeler</h4>
<p><i>housut, farkut, sakset, silmälasit, kasvot, häät, juhlat, hautajaiset</i> → <i>Housu<b>t</b> o<b>vat</b> liian pitkä<b>t</b>.</i></p>`,
 ex:[['Lapset leikkivät pihalla.','Çocuklar avluda oynuyor.'],['Nämä kengät ovat uudet.','Bu ayakkabılar yeni.'],['Minulla on kolme kissaa.','Üç kedim var.'],['Ostin omenoita ja banaaneja.','Elma ve muz aldım.'],['Luokassa on paljon opiskelijoita.','Sınıfta çok öğrenci var.'],['Tapaan ystäviä viikonloppuna.','Hafta sonu arkadaşlarla buluşuyorum.'],['Vanhoissa taloissa on usein kylmä.','Eski evler genellikle soğuk olur.']],
 err:[['kolme kissat','kolme kissaa','Sayı + tekil partitiivi.'],['kauppat','kaupat','-t ile KPT zayıflar.'],['paljon opiskelijat','paljon opiskelijoita','paljon + çoğul partitiivi.'],['Lapset leikkii.','Lapset leikkivät.','Çoğul özne → -vat/-vät (yazı dilinde).']],
 quiz:[['katu → çoğul?',['katut','kadut','katuja'],1,'t → d: kadut.'],['nainen → çoğul?',['nainent','naiset','naisia'],1,'naise- + t.'],['viisi ___ (omena)',['omenat','omenaa','omenoita'],1,'Sayı + tekil partitiivi.'],['paljon ___ (ystävä)',['ystävät','ystävää','ystäviä'],2,'paljon + çoğul partitiivi (sayılabilir).'],['Kengät ___ uudet. (olla)',['on','ovat','olet'],1,'Çoğul özne: ovat.'],['kirja → çoğul partitiivi?',['kirjoja','kirjaja','kirjia'],0,'a → oja.'],['”taloissa” ne demek?',['evde','evlerde','evlere'],1,'-i- çoğul + -ssa.']]},

{id:'nesne',cat:'isim',t:'Nesne: -n mi, partitiivi mi?',fi:'Objekti',
 sum:'Nesne üç biçimde olabilir: -n (hepsi, bitti), partitiivi (bir kısmı / sürüyor / olumsuz) ve eksiz (emir, täytyy, passiivi).',
 tr:'Türkçedeki “kitab<b>ı</b> okudum” (belirli) ↔ “kitap okuyorum” (belirsiz) farkına benzer ama ölçüt başka: <b>iş bitti mi, hepsi mi?</b>',
 body:`<h4>Karar ağacı</h4>
<p><b>1.</b> Cümle olumsuz mu? → <b>partitiivi</b>. <i>En osta kirja<b>a</b>.</i></p>
<p><b>2.</b> Fiil partitiivi fiili mi (rakastaa, odottaa, auttaa, etsiä, katsoa…)? → <b>partitiivi</b>. <i>Rakastan sinu<b>a</b>.</i></p>
<p><b>3.</b> Nesne madde / belirsiz miktar mı? → <b>partitiivi</b>. <i>Juon kahvi<b>a</b>.</i></p>
<p><b>4.</b> İş sürüyor, sonuç yok mu? → <b>partitiivi</b>. <i>Luen kirja<b>a</b>.</i></p>
<p><b>5.</b> Hiçbiri değilse: bütün nesne, iş tamam → <b>-n</b> (çoğulda <b>-t</b>). <i>Ostan kirja<b>n</b>. Ostan kirja<b>t</b>.</i></p>
<p><b>6.</b> Ama cümle <b>emir</b>, <b>täytyy/pitää</b> ya da <b>passiivi</b> ise -n düşer → <b>eksiz</b>. <i>Osta kirja! Minun täytyy ostaa kirja. Kirja ostetaan.</i></p>
<h4>Anlam farkı</h4>
${T('-n (bütün, sonuç var)|Partitiivi (süreç, bir kısım)',['Luin kirja<b>n</b>. = Kitabı okuyup bitirdim.|Luin kirja<b>a</b>. = Kitap okuyordum / biraz okudum.','Söin omena<b>n</b>. = Elmayı (hepsini) yedim.|Söin omena<b>a</b>. = Elmadan yedim.','Ostan maido<b>n</b>. = (O bir kutu) sütü alıyorum.|Ostan maito<b>a</b>. = Süt alıyorum.','Kirjoitan viesti<b>n</b>. = Bir mesaj yazacağım (bitecek).|Kirjoitan viesti<b>ä</b>. = Şu an mesaj yazıyorum.'])}
<p>-n nesne şimdiki zamanda çoğu kez <b>gelecek</b> anlamı verir: <i>Luen kirjan.</i> = Kitabı okuyacağım (bitireceğim).</p>
<h4>Kişi zamirlerinin nesne biçimi</h4>
${T('|minä|sinä|hän|me|te|he',['Bütün nesne|minu<b>t</b>|sinu<b>t</b>|häne<b>t</b>|meidä<b>t</b>|teidä<b>t</b>|heidä<b>t</b>','Partitiivi|minua|sinua|häntä|meitä|teitä|heitä'])}
<p><i>Näen sinu<b>t</b>.</i> (seni görüyorum) · <i>En näe sinu<b>a</b>.</i> · <i>Rakastan sinu<b>a</b>.</i> · <i>Tapaan hänet huomenna.</i></p>`,
 ex:[['Ostan uuden puhelimen.','Yeni bir telefon alacağım.'],['En osta uutta puhelinta.','Yeni telefon almıyorum.'],['Katson televisiota.','Televizyon izliyorum.'],['Syön omenan. / Syön puuroa.','Elmayı yiyorum. / Lapa yiyorum.'],['Avaa ovi! / Älä avaa ovea!','Kapıyı aç! / Kapıyı açma!'],['Minun täytyy maksaa lasku.','Faturayı ödemem gerekiyor.'],['Tunnetko hänet? – En tunne häntä.','Onu tanıyor musun? – Tanımıyorum.']],
 err:[['En lue kirjan.','En lue kirjaa.','Olumsuz → partitiivi.'],['Osta kirjan!','Osta kirja!','Emirde -n düşer.'],['Rakastan sinut.','Rakastan sinua.','rakastaa hep partitiivi ister.'],['Minun täytyy ostaa lipun.','Minun täytyy ostaa lippu.','täytyy cümlesinde nesne eksiz.']],
 quiz:[['Ostan ___ . (auto; bir tane, tamam)',['auton','autoa','auto'],0,'Bütün nesne, olumlu → -n.'],['En osta ___ . (auto)',['auton','autoa','auto'],1,'Olumsuz → partitiivi.'],['Osta ___ ! (lippu)',['lipun','lippua','lippu'],2,'Emir → eksiz.'],['Juon ___ . (vesi)',['veden','vettä','vesi'],1,'Madde, belirsiz miktar → partitiivi.'],['Minun täytyy lukea ___ . (kirja)',['kirjan','kirja','kirjassa'],1,'täytyy → eksiz.'],['Näen ___ huomenna. (sinä)',['sinut','sinun','sinä'],0,'Kişi zamiri bütün nesne: sinut.'],['”Luin kirjan.” ne demek?',['Kitap okuyordum.','Kitabı okuyup bitirdim.','Kitap okumadım.'],1,'-n = iş tamamlandı.'],['Odotan ___ . (hän)',['hänet','häntä','hänen'],1,'odottaa + partitiivi.']]},

{id:'kelime-tipleri',cat:'isim',t:'Kelime tipleri: gövde nasıl değişir?',fi:'Nominityypit',
 sum:'Ek almadan önce bazı kelimelerin sonu değişir. Tipi sonundan tanırsın; genetiivi ve partitiiviyi bilince her hâli kurarsın.',
 tr:'Türkçede nadirdir (<b>burun → burnu</b>, <b>oğul → oğlu</b>). Fincede sistemlidir ve kelimenin son harflerine bakarak tahmin edilir.',
 body:`<h4>Ana tablo: yalın → genetiivi → partitiivi</h4>
${T('Tip|Yalın|Genetiivi (gövde)|Partitiivi|Benzerleri',['-nen|nainen|nai<b>se</b>n|nai<b>s</b>ta|ihminen, punainen, suomalainen, iloinen','-e|huone|huone<b>e</b>n|huone<b>tta</b>|perhe, kirje, osoite, parveke, lääke, liike','yeni -i|bussi|bussin|bussia|lasi, pankki, kahvi, tuoli, kurssi','eski -i → e|järvi|järv<b>e</b>n|järv<b>e</b>ä|ovi, nimi, lehti, talvi, suomi, sormi','eski -i (kısa)|pieni|pien<b>e</b>n|pien<b>tä</b>|suuri, kieli, lapsi (lasta), meri (merta)','-si|vesi|ve<b>de</b>n|ve<b>ttä</b>|käsi, uusi, vuosi, kuukausi, täysi','-us / -ys / -os|vastaus|vastau<b>kse</b>n|vastaus<b>ta</b>|kysymys, harrastus, tarjous, kerros, risteys','-as / -äs|asiakas|asiak<b>kaa</b>n|asiakas<b>ta</b>|sairas, rikas, lounas, hammas (hampaan)','-is|kaunis|kaun<b>ii</b>n|kaunis<b>ta</b>|kallis (kalliin), valmis','-in|puhelin|puheli<b>me</b>n|puhelin<b>ta</b>|avain, keitin, kirjain','-ton / -tön|työtön|työt<b>tömä</b>n|työtön<b>tä</b>|maksuton, koditon','-ut / -yt|väsynyt|väsyn<b>ee</b>n|väsynyt<b>tä</b>|kadonnut, tehnyt; ama lyhyt → lyhyen','-uus / -yys|terveys|terve<b>yde</b>n|terve<b>yttä</b>|ystävyys, rakkaus (rakkauden)'])}
<h4>Nasıl kullanırım?</h4>
<p>Genetiividen <b>-n</b>’yi at → gövde. Bütün yer eklerini bu gövdeye tak:</p>
<p><i>nainen → naise- → naise<b>lla</b>, naise<b>lle</b>, naise<b>t</b></i><br><i>vesi → vede- → vede<b>ssä</b>, vede<b>stä</b></i> (ama nereye: vet<b>een</b>)<br><i>puhelin → puhelime- → puhelime<b>ssa</b>, puhelime<b>lla</b></i></p>
<h4>Yeni -i mi, eski -i mi?</h4>
<p>Ödünç / modern kelimeler (bussi, pankki, hotelli, taksi) değişmez. Doğa, vücut, temel yaşam kelimeleri (järvi, kivi, käsi, vesi, lumi, nimi, ovi) eskidir, <b>i → e</b> olur.</p>`,
 ex:[['Suomalainen nainen puhuu suomalaisen miehen kanssa.','Finli kadın Finli adamla konuşuyor.'],['Asun pienessä huoneessa.','Küçük bir odada kalıyorum.'],['Juon lasin vettä. Uin vedessä.','Bir bardak su içiyorum. Suda yüzüyorum.'],['Vastaan kysymykseen.','Soruya cevap veriyorum.'],['Puhun puhelimessa asiakkaan kanssa.','Telefonda müşteriyle konuşuyorum.'],['Asun kolmannessa kerroksessa.','Üçüncü katta oturuyorum.'],['Lääkkeen hinta on kallis.','İlacın fiyatı pahalı.']],
 err:[['nainenlla','naisella','-nen → -se- gövdesi.'],['huonessa','huoneessa','-e → -ee- gövdesi.'],['vesissä','vedessä','vesi → vede-.'],['puhelinssa','puhelimessa','-in → -ime-.'],['vastausen','vastauksen','-us → -ukse-.']],
 quiz:[['nainen + -lla = ?',['nainella','naisella','naisenlla'],1,'naise- + lla.'],['huone + -ssa = ?',['huonessa','huoneessa','huonesa'],1,'huonee- + ssa.'],['vesi → genetiivi?',['vesin','veden','veten'],1,'vesi → veden.'],['puhelin + -lla = ?',['puhelinlla','puhelimella','puhelilla'],1,'puhelime- + lla.'],['kysymys → genetiivi?',['kysymysen','kysymyksen','kysymyn'],1,'-ys → -ykse-.'],['järvi → genetiivi?',['järvin','järven','järveen'],1,'Eski -i: i → e.'],['asiakas → genetiivi?',['asiakasen','asiakkaan','asiakan'],1,'-as → -aa- (+ ters KPT kk).'],['uusi → partitiivi?',['uusia','uutta','uuta'],1,'-si → -tta: uutta.']]},

{id:'zamirler',cat:'isim',t:'Zamirler',fi:'Pronominit',
 sum:'Kişi, işaret ve soru zamirleri de isimler gibi hâl eki alır. En sık kullanılan biçimleri tablo olarak bil.',
 tr:'Ben, beni, bana, bende, benden, benim… Fincede de her biri ayrı ek: minä, minut, minulle, minulla, minulta, minun.',
 body:`<h4>1. Kişi zamirleri</h4>
${T('|ben|sen|o|biz|siz|onlar',['Yalın|minä|sinä|hän|me|te|he','-in (genetiivi)|minun|sinun|hänen|meidän|teidän|heidän','-i (bütün nesne)|minut|sinut|hänet|meidät|teidät|heidät','Partitiivi|minua|sinua|häntä|meitä|teitä|heitä','-de (adessiivi)|minulla|sinulla|hänellä|meillä|teillä|heillä','-e (allatiivi)|minulle|sinulle|hänelle|meille|teille|heille','-den (ablatiivi)|minulta|sinulta|häneltä|meiltä|teiltä|heiltä','hakkında (elatiivi)|minusta|sinusta|hänestä|meistä|teistä|heistä'])}
<p>Konuşma dili: <b>mä, sä, se, me, te, ne</b> · <b>mun, sun</b> · <b>mulla, sulla</b>. Dinlemede duyarsın, yazarken kullanma.</p>
<h4>2. İşaret zamirleri</h4>
${T('|bu|şu|o (bahsi geçen)|bunlar|şunlar|onlar',['Yalın|tämä|tuo|se|nämä|nuo|ne','Genetiivi|tämän|tuon|sen|näiden|noiden|niiden','Partitiivi|tätä|tuota|sitä|näitä|noita|niitä','-ssa|tässä|tuossa|siinä|näissä|noissa|niissä','-sta|tästä|tuosta|siitä|näistä|noista|niistä','-Vn|tähän|tuohon|siihen|näihin|noihin|niihin','-lla|tällä|tuolla|sillä|näillä|noilla|niillä'])}
<h4>3. Yer zarfları</h4>
${T('|Nerede|Nereden|Nereye',['bura|täällä|täältä|tänne','şura|tuolla|tuolta|tuonne','ora|siellä|sieltä|sinne'])}
<h4>4. Soru ve belirsiz zamirler</h4>
<p><b>kuka</b> → kenen, ketä, kenet, kenellä, kenelle, keneltä · <b>mikä</b> → minkä, mitä, missä, mistä, mihin, millä</p>
<p><b>joku</b> (birisi), <b>jokin / jotain</b> (bir şey), <b>kaikki</b> (hepsi, herkes), <b>jokainen</b> (her biri), <b>molemmat</b> (ikisi de), <b>muut</b> (diğerleri), <b>sama</b> (aynı), <b>itse</b> (kendi).</p>
<p>Olumsuzda: <b>ei kukaan</b> (hiç kimse), <b>ei mikään / ei mitään</b> (hiçbir şey), <b>ei missään</b> (hiçbir yerde), <b>ei koskaan</b> (asla).</p>`,
 ex:[['Voitko auttaa minua?','Bana yardım edebilir misin?'],['Annan tämän sinulle.','Bunu sana veriyorum.'],['Mitä mieltä sinä olet tästä?','Bunun hakkında ne düşünüyorsun?'],['Kenen takki tuo on?','Şu kimin montu?'],['Asun tässä talossa. Tule tänne!','Bu evde oturuyorum. Buraya gel!'],['Kukaan ei tiedä.','Kimse bilmiyor.'],['Haluaisin kysyä jotain.','Bir şey sormak isterdim.']],
 err:[['Voitko auttaa minä?','Voitko auttaa minua?','Nesne → partitiivi biçimi.'],['Tule täällä!','Tule tänne!','Hareket (nereye) → tänne.'],['tämässä talossa','tässä talossa','tämä + ssa = tässä.']],
 quiz:[['”bana” = ?',['minua','minulle','minulla'],1,'Kime? → minulle.'],['”onu” (rakastaa ile) = ?',['hänet','häntä','hänen'],1,'rakastaa + partitiivi: häntä.'],['”bu evde” = ?',['tämä talossa','tässä talossa','tähän talossa'],1,'tässä talossa.'],['”Buraya gel!” = ?',['Tule täällä!','Tule tänne!','Tule täältä!'],1,'Nereye → tänne.'],['”bizim” = ?',['meidän','meitä','meillä'],0,'Genetiivi: meidän.'],['”Hiç kimse gelmiyor.” = ?',['Joku ei tule.','Kukaan ei tule.','Kaikki ei tule.'],1,'Olumsuzda kukaan.'],['”onlardan” (kimden?) = ?',['heiltä','heille','heidät'],0,'Ablatiivi: heiltä.']]},

{id:'iyelik',cat:'isim',t:'İyelik ekleri: kirjani',fi:'Omistusliitteet',
 sum:'“Benim kitabım” = minun kirjani. Yazı dilinde ek zorunludur; konuşma dilinde çoğu kez düşer (mun kirja).',
 tr:'Türkçeyle aynı mantık: <b>kitab-ım / kirja-ni</b>, <b>kitab-ın / kirja-si</b>. Tek fark sıra: Türkçede kitab-ım-da, Fincede kirja-ssa-ni (iyelik eki <b>en sonda</b>).',
 body:`<h4>1. Ekler</h4>
${T('Kişi|Ek|Örnek|Türkçe',['minun|-ni|(minun) kirja<b>ni</b>|kitabım','sinun|-si|(sinun) kirja<b>si</b>|kitabın','hänen|-nsa / -nsä|hänen kirja<b>nsa</b>|onun kitabı','meidän|-mme|(meidän) kirja<b>mme</b>|kitabımız','teidän|-nne|(teidän) kirja<b>nne</b>|kitabınız','heidän|-nsa / -nsä|heidän kirja<b>nsa</b>|onların kitabı'])}
<p>1. ve 2. kişide zamir (minun, sinun…) atılabilir: <i>Kirjani on pöydällä.</i> 3. kişide <b>hänen/heidän</b> söylenir – ama sahip cümlenin öznesiyse söylenmez: <i>Hän ottaa kirja<b>nsa</b>.</i> (kendi kitabını)</p>
<h4>2. Üç kural</h4>
<p><b>a) Güçlü gövde:</b> ek her zaman güçlü basamağa gelir: <i>pöytä → pöytä<b>ni</b></i> (genetiivi “pöydän” olsa bile: <i>pöytäni</i>).</p>
<p><b>b) -n ve -t düşer:</b> yalın, genetiivi ve çoğul aynı görünür: <i>ystäväni</i> = arkadaşım / arkadaşımın / arkadaşlarım.</p>
<p><b>c) Hâl eki + iyelik eki:</b> <i>kirja<b>ssa</b>ni</i> (kitabımda), <i>koti<b>i</b>ni</i> (evime), <i>äidi<b>lle</b>ni</i> (anneme), <i>perhee<b>stä</b>ni</i> (ailemden/ailem hakkında).</p>
<h4>3. Sık kalıplar</h4>
<p><i>Minun nime<b>ni</b> on…</i> · <i>Äiti<b>ni</b> asuu…</i> · <i>mielestä<b>ni</b></i> (bence) · <i>kanssa<b>ni</b></i> (benimle) · <i>Mikä sinun osoittee<b>si</b> on?</i> · <i>puolestani</i> (benim adıma)</p>`,
 ex:[['Minun nimeni on Said.','Benim adım Said.'],['Äitini ja isäni asuvat Turkissa.','Annem ve babam Türkiye’de yaşıyor.'],['Mikä sinun puhelinnumerosi on?','Telefon numaran ne?'],['Hänen autonsa on rikki.','Onun arabası bozuk.'],['Kerron perheestäni.','Ailemden bahsedeceğim.'],['Tuletko kanssani elokuviin?','Benimle sinemaya gelir misin?'],['Mielestäni tämä on hyvä idea.','Bence bu iyi bir fikir.']],
 err:[['minun kirja (yazıda)','minun kirjani','Yazı dilinde iyelik eki gerekir.'],['kirjanissa','kirjassani','Önce hâl eki, sonra iyelik eki.'],['pöydäni','pöytäni','İyelik ekinden önce güçlü gövde.']],
 quiz:[['”arabam” = ?',['autoni','autosi','autonsa'],0,'-ni.'],['”senin adın” = ?',['nimeni','nimesi','nimensä'],1,'-si (nimi → nime-).'],['”onun evi” = ?',['hänen talonsa','hänen taloni','hän talonsa'],0,'hänen + -nsa.'],['”evime” (kotiin + ni) = ?',['kotiini','kotinin','kotiinni'],0,'kotiin → kotii + ni.'],['”bizim öğretmenimiz” = ?',['opettajanne','opettajamme','opettajansa'],1,'-mme.'],['”bence” = ?',['mielestäsi','mielestäni','mielestä'],1,'mielestä + ni.'],['”kitabımda” = ?',['kirjanissa','kirjassani','kirjanissani'],1,'kirja + ssa + ni.']]},

{id:'sifat',cat:'isim',t:'Sıfatlar ve karşılaştırma',fi:'Adjektiivit, komparatiivi ja superlatiivi',
 sum:'Sıfat isimle aynı eki alır. “Daha” = -mpi, “en” = -in, “-den” = kuin.',
 tr:'Türkçede sıfat değişmez (büyük ev<b>de</b>). Fincede sıfat da çekilir: iso<b>ssa</b> talo<b>ssa</b>. Karşılaştırma için “daha/en” kelimesi yerine ek gelir.',
 body:`<h4>1. Sıfat uyumu</h4>
<p>Sıfat ismin hâline ve sayısına uyar: <i>uusi auto</i>, <i>uude<b>n</b> auto<b>n</b></i>, <i>uude<b>ssa</b> auto<b>ssa</b></i>, <i>uude<b>t</b> auto<b>t</b></i>, <i>uut<b>ta</b> auto<b>a</b></i>.</p>
<p><b>Uymayanlar:</b> <i>ensi, viime, eri, koko, joka, pikku</i> → <i>ensi viikolla, koko päivän, joka päivä</i>.</p>
<h4>2. Komparatiivi: -mpi (daha)</h4>
<p>Gövde (genetiivi − n) + <b>mpi</b>. İki heceli kelimede son <b>-a/-ä → e</b>.</p>
${T('Sıfat|Daha|En',['iso|iso<b>mpi</b>|iso<b>in</b>','pieni|piene<b>mpi</b>|pien<b>in</b>','vanha|vanh<b>e</b>mpi|vanh<b>in</b>','halpa|halv<b>e</b>mpi|halv<b>in</b>','kylmä|kylm<b>e</b>mpi|kylm<b>in</b>','kallis|kalliimpi|kall<b>ein</b>','kaunis|kauniimpi|kaun<b>ein</b>','nopea|nopeampi|nope<b>in</b>','uusi|uudempi|uus<b>in</b>','lyhyt|lyhyempi|lyhy<b>in</b>','<b>hyvä</b>|<b>parempi</b>|<b>paras</b>','<b>pitkä</b>|<b>pidempi</b>|<b>pisin</b>','<b>paljon</b>|<b>enemmän</b>|<b>eniten</b>','<b>vähän</b>|<b>vähemmän</b>|<b>vähiten</b>'])}
<p><b>“-den daha”:</b> <i>Juna on nopea<b>mpi kuin</b> bussi.</i> &nbsp; <b>“kadar”:</b> <i>Olen <b>yhtä</b> pitkä <b>kuin</b> sinä.</i> &nbsp; <b>“çok daha”:</b> <i><b>paljon</b> parempi</i>.</p>
<p>Çekimi: -mpi → <b>-mma-/-mpa-</b>: <i>iso<b>mma</b>ssa talossa, iso<b>mpa</b>a taloa, halve<b>mma</b>n lipun</i>.</p>
<h4>3. Superlatiivi: -in (en)</h4>
<p>Gövde + <b>in</b> (son ünlü düşer ya da -e- olur). <i>Tämä on kaupungin <b>vanhin</b> talo.</i> “En iyi” = <b>paras</b>, “en çok” = <b>eniten</b>.</p>
<h4>4. Zarf: nasıl?</h4>
<p>Sıfat gövdesi + <b>-sti</b>: <i>nopea → nopea<b>sti</b>, hidas → hitaa<b>sti</b>, selvä → selvä<b>sti</b></i>. Düzensiz: <i>hyvä → <b>hyvin</b></i>.</p>
<p>Karşılaştırma: <b>-mmin</b>, <b>-immin</b>: <i>nopea<b>mmin</b>, hitaa<b>mmin</b>, <b>paremmin</b>, parhaiten</i>. <i>Voisitko puhua hitaammin?</i></p>
<p>Tercih: <b>mielellään</b> (seve seve) → <b>mieluummin</b> (tercihen) → <b>mieluiten</b> (en çok).</p>`,
 ex:[['Asun pienessä mutta mukavassa asunnossa.','Küçük ama rahat bir dairede oturuyorum.'],['Helsinki on suurempi kuin Tampere.','Helsinki Tampere’den daha büyük.'],['Tämä on kaupungin paras ravintola.','Bu şehrin en iyi restoranı.'],['Tänään on kylmempää kuin eilen.','Bugün dünden daha soğuk.'],['Bussi on halvempi, mutta juna on nopeampi.','Otobüs daha ucuz ama tren daha hızlı.'],['Puhun suomea paremmin kuin viime vuonna.','Finceyi geçen yıldan daha iyi konuşuyorum.'],['Juon mieluummin teetä kuin kahvia.','Kahve yerine çayı tercih ederim.']],
 err:[['iso talossa','isossa talossa','Sıfat da ek alır.'],['enemmän iso','isompi','“Daha” ek ile yapılır: -mpi.'],['hyvempi','parempi','hyvä düzensiz: parempi, paras.'],['nopeampi kun bussi','nopeampi kuin bussi','Karşılaştırmada kuin (kun = -ınca).'],['vanhampi','vanhempi','2 heceli -a → -e + mpi.']],
 quiz:[['”daha ucuz” (halpa) = ?',['halpampi','halvempi','halvampi'],1,'halva- → halve + mpi.'],['”en iyi” = ?',['hyvin','parempi','paras'],2,'hyvä – parempi – paras.'],['Juna on nopeampi ___ bussi.',['kun','kuin','kuten'],1,'kuin = -den (daha).'],['uude___ auto___ (yeni arabada)',['-ssa / -ssa','– / -ssa','-n / -ssa'],0,'İkisi de -ssa: uudessa autossa.'],['”daha çok” = ?',['paljompi','enemmän','eniten'],1,'paljon – enemmän – eniten.'],['”yavaşça” (hidas) = ?',['hidasti','hitaasti','hitaammin'],1,'hitaa- + sti.'],['”en büyük” (suuri) = ?',['suurin','suurempi','suuriin'],0,'suur- + in.'],['”daha uzun” (pitkä) = ?',['pitkämpi','pidempi','pisin'],1,'Düzensiz: pidempi.']]},

{id:'sayilar',cat:'isim',t:'Sayılar, fiyat ve tarih',fi:'Numerot ja järjestysluvut',
 sum:'Sayıdan sonra isim tekil partitiivi olur. Tarihlerde sıra sayısı kullanılır: 7. helmikuuta.',
 tr:'Türkçedeki gibi sayıdan sonra çoğul yok (<b>üç kitap</b>). Fark: isim partitiivi eki alır (<b>kolme kirjaa</b>).',
 body:`<h4>1. Temel sayılar</h4>
${T('0–10|11–19 (-toista)|Onluklar (-kymmentä)|Büyükler',['0 nolla|11 yksitoista|20 kaksikymmentä|100 sata','1 yksi|12 kaksitoista|30 kolmekymmentä|200 kaksisataa','2 kaksi|13 kolmetoista|40 neljäkymmentä|1 000 tuhat','3 kolme|14 neljätoista|50 viisikymmentä|2 000 kaksituhatta','4 neljä|15 viisitoista|60 kuusikymmentä|1 000 000 miljoona','5 viisi|16 kuusitoista|70 seitsemänkymmentä|','6 kuusi|17 seitsemäntoista|80 kahdeksankymmentä|','7 seitsemän|18 kahdeksantoista|90 yhdeksänkymmentä|','8 kahdeksan|19 yhdeksäntoista||','9 yhdeksän|||','10 kymmenen|||'])}
<p>Birleşik yazılır: 25 = <i>kaksikymmentäviisi</i>, 137 = <i>satakolmekymmentäseitsemän</i>, 2027 = <i>kaksituhattakaksikymmentäseitsemän</i>.</p>
<p>Konuşma dili (dinlemede!): <i>yks, kaks, viis, kuus, seittemän, kaheksan, yheksän, kymmenen; kakskyt, kolkyt, nelkyt, viiskyt</i>.</p>
<h4>2. Sayı + isim</h4>
<p><i>yksi kirja</i> ama <i>kaksi kirja<b>a</b>, kymmenen euro<b>a</b>, sata gramma<b>a</b></i>. Fiil tekil: <i>Kolme opiskelijaa <b>tulee</b>.</i></p>
<h4>3. Fiyat ve ölçü</h4>
<p><i>Paljonko tämä maksaa?</i> – <i>Se maksaa 4,50 € = neljä euroa viisikymmentä (senttiä).</i></p>
<p><i>kilo omenoita, litra maitoa, 200 grammaa juustoa, puoli kiloa</i> · <i>20 prosenttia</i> · <i>kaksi kertaa</i> (iki kez)</p>
<h4>4. Sıra sayıları</h4>
${T('|Yalın|-na (tarihte)',['1.|ensimmäinen|ensimmäisenä','2.|toinen|toisena','3.|kolmas|kolmantena','4.|neljäs|neljäntenä','5.|viides|viidentenä','6.|kuudes|kuudentena','7.|seitsemäs|seitsemäntenä','8.|kahdeksas|kahdeksantena','9.|yhdeksäs|yhdeksäntenä','10.|kymmenes|kymmenentenä','20.|kahdeskymmenes|kahdentenakymmenentenä'])}
<h4>5. Tarih</h4>
<p><b>Bugün ayın kaçı?</b> <i>Tänään on seitsemä<b>s</b> helmikuu<b>ta</b>.</i> (7.2.)</p>
<p><b>Ne zaman?</b> <i>Koe on seitsemä<b>ntenä</b> helmikuu<b>ta</b>.</i> = Sınav 7 Şubat’ta.</p>
<p><b>Yıl:</b> <i>vuonna 2027</i>. <b>Yaş:</b> <i>Olen 25-vuotias. / Olen 25 vuotta vanha.</i></p>
<p><b>Kat:</b> <i>Asun kolmanne<b>ssa</b> kerrokse<b>ssa</b>.</i> (sıra sayısı da çekilir: kolmas → kolmanne-)</p>
<h4>6. Çekilmiş sayılar (sık görülenler)</h4>
<p><i>yhde<b>n</b>, kahde<b>n</b>, kolme<b>n</b>, neljä<b>n</b>, viide<b>n</b>, kuude<b>n</b></i> → <i>kahden hengen huone</i> (iki kişilik oda), <i>kolmen tunnin kuluttua</i>, <i>pöytä kahde<b>lle</b></i>, <i>kello kahde<b>lta</b></i>.</p>`,
 ex:[['Minulla on kaksi veljeä ja yksi sisko.','İki erkek kardeşim ve bir kız kardeşim var.'],['Lippu maksaa kaksitoista euroa.','Bilet on iki avro.'],['Olen kolmekymmentäkaksi vuotta vanha.','Otuz iki yaşındayım.'],['Tänään on neljästoista marraskuuta.','Bugün on dört Kasım.'],['Koe on seitsemäntenä helmikuuta.','Sınav yedi Şubat’ta.'],['Haluaisin varata pöydän neljälle.','Dört kişilik masa ayırtmak istiyorum.'],['Asun toisessa kerroksessa.','İkinci katta oturuyorum.']],
 err:[['kaksi euro','kaksi euroa','Sayı + partitiivi.'],['kaksi kymmentä viisi','kaksikymmentäviisi','Sayılar bitişik yazılır.'],['Koe on seitsemän helmikuu.','Koe on seitsemäntenä helmikuuta.','Tarihte sıra sayısı + -na; ay partitiivi.']],
 quiz:[['15 = ?',['viisikymmentä','viisitoista','viisi kymmenen'],1,'-toista = 11–19.'],['50 = ?',['viisitoista','viisikymmentä','viisisataa'],1,'-kymmentä = onluk.'],['kolme ___ (euro)',['eurot','euroa','euron'],1,'Sayı + partitiivi.'],['”üçüncü” = ?',['kolme','kolmas','kolmanteen'],1,'kolmas.'],['”7 Şubat’ta” = ?',['seitsemän helmikuussa','seitsemäntenä helmikuuta','seitsemäs helmikuu'],1,'Sıra sayısı + -nä, ay partitiivi.'],['”2027 yılında” = ?',['vuonna 2027','vuodessa 2027','vuosi 2027'],0,'vuonna.'],['Dinlemede “kolkyt” duydun. Kaç?',['13','30','3'],1,'kolkyt = kolmekymmentä.'],['”iki kişilik masa” = pöytä ___',['kahdelle','kaksi','kahdessa'],0,'Kime? → kahdelle.']]},

{id:'zaman',cat:'cumle',t:'Saat ve zaman ifadeleri',fi:'Kellonajat ja ajanilmaukset',
 sum:'Ne zaman? sorusunun cevabı zaman birimine göre farklı ek alır: gün -na, ay -ssa, mevsim ve günün bölümü -lla.',
 tr:'Türkçede hepsi “-de/-da” ya da eksiz (salı günü, şubatta, kışın). Fincede her birim kendi ekini ister – tabloyu ezberle.',
 body:`<h4>1. Saat kaç?</h4>
<p><i>Paljonko kello on? / Mitä kello on?</i> – <i>Kello on…</i></p>
${T('Saat|Fince|Mantık',['14.00|kaksi / neljätoista|tam saat','14.05|viisi <b>yli</b> kaksi|ikiyi beş geçiyor','14.15|<b>vartin yli</b> kaksi|çeyrek geçiyor','14.30|<b>puoli kolme</b> (!)|üçe yarım: bir <b>sonraki</b> saat söylenir','14.45|<b>varttia vaille</b> kolme|üçe çeyrek var','14.50|kymmentä <b>vaille</b> kolme|üçe on var'])}
<p>Resmî (duyuru, tarife): <i>14.30 = neljätoista kolmekymmentä</i>.</p>
<p><b>Saat kaçta?</b> <i>Mihin aikaan? / Moneltako?</i> → <i>kello kaksi</i> ya da <b>-lta</b>: <i>kahde<b>lta</b>, puoli kolme<b>lta</b>, viide<b>ltä</b>, kahdeksa<b>lta</b></i>.</p>
<p><b>-den -e:</b> <i>kahdeksa<b>sta</b> neljä<b>än</b></i> · <i>kello 9–17 = yhdeksästä seitsemääntoista</i>.</p>
<h4>2. Ne zaman? – ek tablosu</h4>
${T('Birim|Ek|Örnekler',['Günün bölümü|-lla / -llä|aamu<b>lla</b>, päivä<b>llä</b>, iltapäivä<b>llä</b>, illa<b>lla</b>, yö<b>llä</b>','Haftanın günü|-na|maanantai<b>na</b>, tiistai<b>na</b>, viikonloppu<b>na</b>','Ay|-ssa|tammikuu<b>ssa</b>, helmikuu<b>ssa</b>','Mevsim|-lla / -llä|talve<b>lla</b>, kevää<b>llä</b>, kesä<b>llä</b>, syksy<b>llä</b>','Yıl|-na|vuon<b>na</b> 2027, tänä vuon<b>na</b>','Hafta|-lla|tällä viiko<b>lla</b>, ensi viiko<b>lla</b>','Bayram|-na|joulu<b>na</b>, juhannukse<b>na</b>, pääsiäise<b>nä</b>'])}
<p>Eksizler: <i>tänään, huomenna, ylihuomenna, eilen, toissapäivänä, nyt, heti, pian, kohta, äsken</i>.</p>
<h4>3. ensi / viime / tämä</h4>
${T('|Geçen|Bu|Gelecek',['gece|viime yönä|tänä yönä|ensi yönä','gün|viime tiistaina|tänä tiistaina|ensi tiistaina','hafta|viime viikolla|tällä viikolla|ensi viikolla','ay|viime kuussa|tässä kuussa|ensi kuussa','yıl|viime vuonna|tänä vuonna|ensi vuonna'])}
<p><i>ensi</i> ve <i>viime</i> hiç değişmez; sadece <i>tämä</i> çekilir.</p>
<h4>4. Sıklık, süre, “önce / sonra”</h4>
<p><b>Sıklık:</b> <i>maanantai<b>sin</b></i> (pazartesileri), <i>aamu<b>isin</b></i>, <i>iltaisin</i>, <i>joka päivä</i>, <i>kerran viikossa</i>, <i>kaksi kertaa kuussa</i>, <i>aina – usein – joskus – harvoin – ei koskaan</i>.</p>
<p><b>Süre:</b> <i>Odotin tunni<b>n</b>. / kaksi tunti<b>a</b>.</i> · planlanan süre <b>-ksi</b>: <i>Menen Turkkiin kahde<b>ksi</b> viiko<b>ksi</b>.</i> · ne kadar sürede: <i>tunni<b>ssa</b></i>.</p>
<p><b>Önce:</b> <i>kaksi vuotta <b>sitten</b></i> (iki yıl önce). <b>Sonra:</b> <i>tunnin <b>päästä / kuluttua</b></i> (bir saat sonra).</p>
<p><b>-den beri:</b> <i>maanantai<b>sta</b> asti / lähtien</i>. <b>-e kadar:</b> <i>perjantai<b>hin</b> asti / saakka</i>.</p>`,
 ex:[['Kello on puoli yhdeksän.','Saat sekiz buçuk.'],['Kurssi alkaa tiistaina kello 17.','Kurs salı günü saat 17’de başlıyor.'],['Herään arkisin kuudelta.','Hafta içi altıda uyanırım.'],['Kesällä käyn usein uimassa.','Yazın sık sık yüzmeye giderim.'],['Muutin Suomeen kaksi vuotta sitten.','İki yıl önce Finlandiya’ya taşındım.'],['Bussi lähtee viiden minuutin päästä.','Otobüs beş dakika sonra kalkıyor.'],['Käyn kuntosalilla kolme kertaa viikossa.','Haftada üç kez spor salonuna giderim.'],['Kauppa on auki yhdeksästä kuuteen.','Mağaza dokuzdan altıya kadar açık.']],
 err:[['puoli kaksi = 2.30','puoli kolme = 2.30','puoli + bir sonraki saat.'],['maanantaissa','maanantaina','Günler -na alır.'],['helmikuuna','helmikuussa','Aylar -ssa alır.'],['ensillä viikolla','ensi viikolla','ensi çekilmez.'],['kaksi vuotta ennen','kaksi vuotta sitten','“… önce” (ago) = sitten.']],
 quiz:[['”puoli viisi” saat kaç?',['5.30','4.30','4.50'],1,'Beşe yarım = 4.30.'],['”cuma günü” = ?',['perjantaissa','perjantaina','perjantailla'],1,'Gün → -na.'],['”yazın” = ?',['kesässä','kesänä','kesällä'],2,'Mevsim → -llä.'],['”gelecek hafta” = ?',['ensi viikolla','ensillä viikolla','ensi viikossa'],0,'ensi çekilmez; viikko → -lla.'],['”varttia vaille kuusi” = ?',['6.15','5.45','6.45'],1,'Altıya çeyrek var.'],['”saat sekizde” = ?',['kahdeksassa','kahdeksalta','kahdeksalle'],1,'Saat → -lta.'],['”üç yıl önce” = ?',['kolme vuotta sitten','kolme vuotta ennen','kolmen vuoden päästä'],0,'sitten = önce.'],['”pazartesileri” (her pazartesi) = ?',['maanantaina','maanantaisin','maanantaita'],1,'-sin = tekrarlanan.'],['”bu yıl” = ?',['tämä vuosi','tänä vuonna','tässä vuodessa'],1,'tänä vuonna.']]},

{id:'soru',cat:'cumle',t:'Cümle sırası ve soru sorma',fi:'Peruslause ja kysymyslauseet',
 sum:'Düz cümle: özne + fiil + diğerleri. Evet/hayır sorusunda fiil başa gelir ve -ko/-kö alır. Diğer sorular soru kelimesiyle başlar.',
 tr:'<b>-ko/-kö = mi</b>. Fark: Türkçede “mi” sorulan kelimenin arkasında durur; Fincede o kelime <b>cümlenin başına</b> gelir.',
 body:`<h4>1. Temel cümle</h4>
${T('Kim?|Ne yapıyor?|Neyi?|Nasıl?|Nerede?|Ne zaman?',['Mies|siivoaa|olohuonetta|ahkerasti|kotona|perjantai-iltana.','Me|opiskelemme|suomea||ammattikorkeakoulussa|tänä talvena.','Nainen|on|todella iloinen.|||'])}
<p>Türkçenin tersine fiil <b>ikinci</b> sıradadır, sona gitmez. Vurgulanan öğe başa alınabilir: <i>Huomenna menen kouluun.</i></p>
<h4>2. Evet / hayır sorusu: -ko / -kö</h4>
<p>Fiili başa al, <b>-ko/-kö</b> ekle: <i>Mies siivoaa. → Siivoaa<b>ko</b> mies?</i> · <i>Sinä olet iloinen. → Olet<b>ko</b> (sinä) iloinen?</i></p>
<p>Olumsuz soru: <i>E<b>tkö</b> tule? Ei<b>kö</b> hän asu täällä?</i> · Başka kelimeye de gelir: <i>Tänään<b>kö</b> koe on?</i> (Sınav bugün mü?)</p>
<p><b>Cevap:</b> fiili tekrar et → <i>Puhutko suomea? – <b>Puhun.</b> / <b>En puhu.</b></i> · <i>Onko sinulla autoa? – <b>On.</b> / <b>Ei ole.</b></i></p>
<h4>3. Soru kelimeleri</h4>
${T('Fince|Türkçe|Örnek',['kuka? ketkä?|kim? kimler?|Kuka sinä olet?','mikä? mitkä?|ne? hangi?|Mikä tämä on?','mitä?|ne? neyi?|Mitä teet?','missä?|nerede?|Missä asut?','mistä?|nereden?|Mistä olet kotoisin?','mihin? minne?|nereye?|Mihin menet?','milloin? koska?|ne zaman?|Milloin kurssi alkaa?','mihin aikaan? moneltako?|saat kaçta?|Mihin aikaan tulet?','miksi?|neden?|Miksi olet myöhässä?','miten? kuinka?|nasıl?|Miten menee?','millainen?|nasıl bir?|Millainen sää on?','kenen?|kimin?|Kenen tämä on?','kenelle? keneltä?|kime? kimden?|Kenelle soitat?','paljonko? kuinka paljon?|ne kadar?|Paljonko se maksaa?','montako? kuinka monta?|kaç tane?|Montako lasta sinulla on?','kuinka kauan?|ne kadar süre?|Kuinka kauan asut Suomessa?','kumpi?|(ikisinden) hangisi?|Kumpi on parempi?','minkä ikäinen? kuinka vanha?|kaç yaşında?|Kuinka vanha olet?'])}
<p>Soru kelimesinden sonra sıra <b>düz</b> kalır: <i>Missä sinä asut?</i> (Missä asutko değil!)</p>
<h4>4. tai / vai</h4>
<p><b>vai</b> = soruda seçim: <i>Haluatko kahvia <b>vai</b> teetä?</i> · <b>tai</b> = düz cümlede “veya”: <i>Juon kahvia <b>tai</b> teetä.</i></p>
<h4>5. Dolaylı soru</h4>
<p><i>Tiedätkö, <b>missä</b> pankki on?</i> · <i>En tiedä, <b>tuleeko</b> hän.</i> (gelip gelmeyeceğini) · <i>Voitko kertoa, <b>paljonko</b> tämä maksaa?</i></p>`,
 ex:[['Asutko Hämeenlinnassa? – Asun.','Hämeenlinna’da mı oturuyorsun? – Evet.'],['Onko sinulla lapsia? – Ei ole.','Çocuğun var mı? – Yok.'],['Mistä olet kotoisin?','Nerelisin?'],['Mihin aikaan juna lähtee?','Tren saat kaçta kalkıyor?'],['Millainen asunto sinulla on?','Nasıl bir dairen var?'],['Tuletko bussilla vai junalla?','Otobüsle mi geliyorsun, trenle mi?'],['Tiedätkö, milloin kirjasto aukeaa?','Kütüphanenin ne zaman açıldığını biliyor musun?']],
 err:[['Sinä puhut suomea-ko?','Puhutko sinä suomea?','Fiil başa gelir, -ko fiile eklenir.'],['Missä asutko?','Missä asut?','Soru kelimesi varsa -ko kullanılmaz.'],['Haluatko kahvia tai teetä?','Haluatko kahvia vai teetä?','Seçim sorusunda vai.'],['Minä suomea opiskelen.','Minä opiskelen suomea.','Fiil ikinci sırada.']],
 quiz:[['”Fince konuşuyor musun?” = ?',['Puhutko suomea?','Sinä puhut suomeako?','Puhut suomea ko?'],0,'Fiil + ko başta.'],['___ sinä asut? (nerede)',['Mihin','Missä','Mistä'],1,'Nerede = missä.'],['___ olet kotoisin? (nereden)',['Mistä','Missä','Mikä'],0,'Nereden = mistä.'],['Haluatko teetä ___ kahvia?',['tai','vai','ja'],1,'Soruda seçim: vai.'],['___ kurssi alkaa? (ne zaman)',['Miksi','Milloin','Miten'],1,'Milloin.'],['”Onko sinulla koira?” olumlu kısa cevap?',['Kyllä on koira.','On.','Olen.'],1,'Fiil tekrar edilir: On.'],['___ tämä maksaa? (ne kadar)',['Montako','Paljonko','Millainen'],1,'Paljonko.'],['”Gelmiyor musun?” = ?',['Et tuleko?','Etkö tule?','Ei tuletko?'],1,'-kö olumsuz fiile gelir.']]},

{id:'var-sahiplik',cat:'cumle',t:'“Var” cümlesi ve sahiplik',fi:'Paikkalause ja omistuslause',
 sum:'Fincede “sahip olmak” fiili yok. Bende var = Minulla on. Bir yerde bir şey var = Pöydällä on kirja.',
 tr:'Türkçeyle <b>bire bir aynı</b>: <b>Bende araba var</b> = <b>Minulla on auto</b>. <b>Masada kitap var</b> = <b>Pöydällä on kirja</b>. İngilizce düşünme, Türkçe düşün!',
 body:`<h4>1. Sahiplik cümlesi (omistuslause)</h4>
${T('Kimde? (-lla)|on / ei ole|Ne?',['Minulla|on|kirja ja kynä.','Sinulla|on|hyvä idea.','Alexilla|ei ole|työpaikka<b>a</b> vielä.','Koiralla|on|kiire.','Meillä|oli|hauskaa.'])}
<p><b>Fiil hep 3. tekil:</b> on / ei ole / oli / ei ollut / olisi. Çoğul şey olsa bile: <i>Minulla <b>on</b> kaksi lasta.</i></p>
<p><b>Olumsuzda partitiivi:</b> <i>Minulla ei ole auto<b>a</b>, raha<b>a</b>, aika<b>a</b>.</i></p>
<p><b>Soru:</b> <i>Onko sinulla…?</i> – <i>On. / Ei ole.</i></p>
<h4>2. Durum bildiren kalıplar (Minulla on…)</h4>
${T('Fince|Türkçe',['Minulla on nälkä / jano.|Acıktım / susadım.','Minulla on kylmä / kuuma.|Üşüyorum / sıcakladım.','Minulla on kiire.|Acelem var.','Minulla on flunssa / kuumetta / päänsärky.|Nezleyim / ateşim var / başım ağrıyor.','Minulla on hauskaa / tylsää.|Eğleniyorum / sıkılıyorum.','Minulla on ikävä sinua.|Seni özlüyorum.','Minulla on aika lääkärille.|Doktordan randevum var.'])}
<h4>3. Var cümlesi (paikkalause / eksistentiaalilause)</h4>
${T('Nerede? / Nereden? / Nereye?|Fiil (3. tekil)|Ne? (belirsiz, yeni bilgi)',['Laukussa|on|lompakko ja puhelin.','Suomessa|asuu|paljon ulkomaalais<b>ia</b>.','Ammattikorkeakoulussa|opiskelee|aikuis<b>ia</b>.','Kesämökiltä|löytyi|hiiri.','Minulle|tulee|vieraita.','Täällä|ei ole|pankki<b>a</b>.'])}
<p>Kurallar: yer <b>başta</b>; fiil <b>hep tekil</b>; sayılamayan ya da çoğul şey <b>partitiivi</b> (<i>Lasissa on vet<b>tä</b>. Pöydällä on kirjo<b>ja</b>.</i>); olumsuzda <b>partitiivi</b>.</p>
<h4>4. Hangisi? “Kitap masada” ↔ “Masada kitap var”</h4>
<p><i><b>Kirja</b> on pöydällä.</i> = (Bildiğimiz) kitap masada. → konu: kitap<br><i>Pöydällä on <b>kirja</b>.</i> = Masada bir kitap var. → konu: masa, kitap yeni bilgi</p>
<h4>5. Bölüm cümlesi: “-in … -i var”</h4>
<p>Bir bütünün parçası için -ssa: <i>Asunno<b>ssa</b> on kaksi huonetta. Talo<b>ssa</b> on sauna. Viiko<b>ssa</b> on seitsemän päivää.</i></p>`,
 ex:[['Minulla on kaksi lasta.','İki çocuğum var.'],['Onko sinulla huomenna aikaa?','Yarın vaktin var mı?'],['Minulla ei ole autoa.','Arabam yok.'],['Minulla oli eilen kiire.','Dün acelem vardı.'],['Keskustassa on uusi kahvila.','Merkezde yeni bir kafe var.'],['Jääkaapissa ei ole maitoa.','Buzdolabında süt yok.'],['Asunnossa on keittiö, olohuone ja parveke.','Dairede mutfak, oturma odası ve balkon var.'],['Minulla on nälkä. Mennäänkö syömään?','Acıktım. Yemeğe gidelim mi?']],
 err:[['Minä olen auto.','Minulla on auto.','“Ben arabayım” olur! Sahiplik = -lla + on.'],['Minä on nälkä.','Minulla on nälkä.','Açlık “bende var” diye söylenir.'],['Minulla ovat kaksi lasta.','Minulla on kaksi lasta.','Fiil hep 3. tekil.'],['Pöydällä on kirjat.','Pöydällä on kirjoja.','Belirsiz çoğul → partitiivi.'],['Minulla ei ole auto.','Minulla ei ole autoa.','Olumsuz → partitiivi.']],
 quiz:[['”Bir köpeğim var.” = ?',['Minä olen koira.','Minulla on koira.','Minun on koira.'],1,'-lla + on.'],['Minulla ei ole ___ . (aika)',['aika','ajan','aikaa'],2,'Olumsuz → partitiivi.'],['”Acıktım.” = ?',['Olen nälkä.','Minulla on nälkä.','Minä nälkä.'],1,'Minulla on nälkä.'],['Pöydällä ___ kolme kirjaa.',['on','ovat','olen'],0,'Var cümlesinde fiil tekil.'],['”Masada bir kitap var.” = ?',['Kirja on pöydällä.','Pöydällä on kirja.','Pöytä on kirja.'],1,'Yer başta, yeni bilgi sonda.'],['Lasissa on ___ . (vesi)',['vesi','vettä','veden'],1,'Madde → partitiivi.'],['”Vaktin var mı?” = ?',['Oletko sinä aikaa?','Onko sinulla aikaa?','Onko sinä aika?'],1,'Onko sinulla…?'],['Asunnossa on kaksi ___ . (huone)',['huoneet','huonetta','huoneen'],1,'Sayı + partitiivi.']]},

{id:'nesessiivi',cat:'cumle',t:'Zorunluluk, izin, yetenek',fi:'Nesessiivilause ja modaaliverbit',
 sum:'“-mem gerekiyor” cümlesinde özne genetiivi (minun) olur, fiil hep täytyy. İzin için saada, yetenek için osata/voida.',
 tr:'<b>Benim gitmem gerek</b> = <b>Minun täytyy mennä</b>. Türkçede de özne “benim” (genetiivi) olur – yapı aynı!',
 body:`<h4>1. Zorunluluk cümlesi</h4>
${T('Kimin? (genetiivi)|Fiil (değişmez)|Mastar|Diğer',['Minun|täytyy|mennä|kotiin.','Opettajan|pitää|arvioida|tehtävä.','Meidän|on pakko|lähteä|kuudelta.','Sinun|ei tarvitse|käydä|kirjastossa tänään.','Eliaksen|ei tarvitse|osata|kaikkea.'])}
${T('Kalıp|Anlam|Güç',['täytyy|-meli, gerekiyor|güçlü, nötr','pitää|-meli, lazım|güçlü, günlük','on pakko|mecbur|çok güçlü','pitäisi / täytyisi|-se iyi olur, -meli (tavsiye)|yumuşak','kannattaa|-mekte fayda var, değer|tavsiye','<b>ei tarvitse</b>|gerek yok|<b>olumsuzu budur!</b>','ei saa|yasak, -memeli|yasak'])}
<p><b>Dikkat:</b> “ei täydy” denmez. “Gerekmiyor” = <b>ei tarvitse</b>. “Yapmamalısın / yasak” = <b>ei saa</b>.</p>
<p><b>Nesne eksiz:</b> <i>Minun täytyy ostaa lippu.</i> (lipun değil)</p>
<p><b>Geçmiş:</b> <i>Minun täytyi / piti lähteä.</i> · <i>Minun ei tarvinnut odottaa.</i></p>
<h4>2. Modal fiiller (normal çekilir + mastar)</h4>
${T('Fiil|Anlam|Örnek',['voida|-ebilmek (imkân, durum)|Voin tulla huomenna. Voitko auttaa?','osata|-ebilmek (öğrenilmiş beceri)|Osaan uida. Osaatko suomea?','saada|-ebilmek (izin)|Saanko avata ikkunan? Täällä ei saa tupakoida.','pystyä + -maan|-ebilmek (güç yetmek)|Pystyn kävelemään.','haluta|istemek|Haluan oppia suomea.','aikoa|niyet etmek|Aion hakea työtä.','ehtiä|vakti olmak, yetişmek|En ehdi tulla.','jaksaa|gücü/hâli olmak|En jaksa siivota tänään.','uskaltaa|cesaret etmek|En uskalla puhua.'])}
<p><b>voida ↔ osata:</b> <i>Osaan uida, mutta en voi uida tänään, koska olen sairas.</i> = Yüzmeyi biliyorum ama bugün yüzemem çünkü hastayım.</p>`,
 ex:[['Minun täytyy herätä aikaisin huomenna.','Yarın erken kalkmam gerekiyor.'],['Sinun ei tarvitse tulla, jos olet sairas.','Hastaysan gelmene gerek yok.'],['Meidän pitää ostaa maitoa.','Süt almamız lazım.'],['Sinun kannattaa varata aika netissä.','Randevuyu internetten alman iyi olur.'],['Saanko kysyä jotain?','Bir şey sorabilir miyim?'],['Täällä ei saa pysäköidä.','Buraya park edilmez.'],['Sinun pitäisi levätä enemmän.','Daha çok dinlenmelisin.'],['En ehdi tulla, koska minun on pakko tehdä töitä.','Gelemiyorum çünkü çalışmak zorundayım.']],
 err:[['Minä täytyy mennä.','Minun täytyy mennä.','Özne genetiivi: minun.'],['Minun täytyn mennä.','Minun täytyy mennä.','täytyy çekilmez.'],['Minun ei täydy tulla.','Minun ei tarvitse tulla.','Olumsuzu: ei tarvitse.'],['Minun täytyy ostaa lipun.','Minun täytyy ostaa lippu.','Nesne eksiz.'],['Voin uida. (yüzme bilirim)','Osaan uida.','Beceri = osata.']],
 quiz:[['___ täytyy opiskella. (sinä)',['Sinä','Sinun','Sinua'],1,'Genetiivi.'],['Minun ___ lähteä nyt.',['täydyn','täytyy','täytyä'],1,'Çekilmez: täytyy.'],['”Gelmene gerek yok.” = Sinun ___ tulla.',['ei täydy','ei tarvitse','ei saa'],1,'ei tarvitse.'],['”Burada sigara içilmez.” = Täällä ___ tupakoida.',['ei tarvitse','ei saa','ei osaa'],1,'Yasak: ei saa.'],['”Yüzme biliyorum.” = ?',['Voin uida.','Osaan uida.','Saan uida.'],1,'Beceri: osata.'],['”Pencereyi açabilir miyim?” (izin) = ?',['Osaanko avata ikkunan?','Saanko avata ikkunan?','Täytyykö avata ikkunan?'],1,'İzin: saada.'],['Annan___ pitää mennä kotiin.',['–','-n','-lla'],1,'İsim de genetiivi: Annan.'],['”Dinlenmelisin.” (tavsiye) = Sinun ___ levätä.',['pitäisi','on pakko','ei tarvitse'],0,'Yumuşak tavsiye: pitäisi.']]},

{id:'baglaclar',cat:'cumle',t:'Bağlaçlar ve uzun cümle',fi:'Konjunktiot ja sivulauseet',
 sum:'Kısa cümleleri bağlayınca seviyen A1’den A2’ye çıkar. Sınavda “koska”, “mutta”, “että”, “kun”, “jos” mutlaka kullan.',
 tr:'Türkçede bağlaç çoğu kez ek olur (-dığı için, -ınca, -sa). Fincede ayrı kelimedir ve yan cümlenin <b>başında</b> durur.',
 body:`<h4>1. Eşit bağlaçlar (virgül gerekmez)</h4>
${T('Fince|Türkçe|Örnek',['ja|ve|Syön ja juon.','sekä … että|hem … hem|Puhun sekä turkkia että englantia.','tai|veya|Tulen bussilla tai junalla.','vai|yoksa (soruda)|Tuletko tänään vai huomenna?','mutta|ama|Olen väsynyt, mutta tulen.','vaan|(değil) aksine|En juo kahvia vaan teetä.','eli|yani|Opiskelen HAMKissa eli ammattikorkeakoulussa.','joten / siksi|bu yüzden|Sataa, joten jään kotiin.'])}
<h4>2. Yan cümle bağlaçları (önüne virgül konur!)</h4>
${T('Fince|Türkçe|Örnek',['että|ki, -dığını|Luulen, <b>että</b> hän on kotona.','koska|çünkü, -dığı için|Jään kotiin, <b>koska</b> olen sairas.','kun|-ınca, -ken, -dığında|Soitan, <b>kun</b> pääsen kotiin.','jos|eğer, -sa|<b>Jos</b> sataa, otan sateenvarjon.','vaikka|-e rağmen, -se bile|Menen ulos, <b>vaikka</b> sataa.','jotta|-mesi için|Opiskelen, <b>jotta</b> pääsen kokeesta läpi.','kunnes|-ene kadar|Odotan, <b>kunnes</b> tulet.','ennen kuin|-meden önce|Syön, <b>ennen kuin</b> lähden.','sen jälkeen kun|-dıktan sonra|Soitan, <b>sen jälkeen kun</b> olen syönyt.','samalla kun|-rken|Kuuntelen musiikkia <b>samalla kun</b> siivoan.'])}
<p><b>Sıra değişmez:</b> yan cümlede de özne + fiil. <i>…, koska <b>minä olen</b> sairas.</i></p>
<p><b>kun ↔ jos:</b> <i>kun</i> = olacağı kesin (<i>Kun tulen kotiin…</i>), <i>jos</i> = belki (<i>Jos tulen…</i>).</p>
<p><b>että ↔ jotta:</b> <i>että</i> = “ki” (bilgi), <i>jotta</i> = “için” (amaç).</p>
<h4>3. Metin bağlayıcılar (paragraf yazarken)</h4>
<p><b>Sıra:</b> ensin – sitten – sen jälkeen – lopuksi · <b>Ekleme:</b> myös, lisäksi · <b>Karşıtlık:</b> kuitenkin, toisaalta, silti · <b>Örnek:</b> esimerkiksi · <b>Sonuç:</b> siksi, sen takia, joten</p>
<h4>4. İlgi zamiri: joka (“-en, -dığı”)</h4>
<p>Türkçedeki sıfat-fiilin karşılığı, isimden <b>sonra</b> gelir ve virgülle ayrılır:</p>
<p><i>Mies, <b>joka</b> asuu tässä, on opettaja.</i> = Burada otur<b>an</b> adam öğretmen.<br><i>Kirja, <b>jonka</b> ostin, on hyvä.</i> = Al<b>dığım</b> kitap güzel.<br><i>Talo, <b>jossa</b> asun, on vanha.</i> = Otur<b>duğum</b> ev eski.</p>
<p>Biçimler: joka, jonka, jota, jossa, josta, johon, jolla, jolle · çoğul: jotka.</p>`,
 ex:[['Olen väsynyt, koska nukuin huonosti.','İyi uyuyamadığım için yorgunum.'],['Kun olin lapsi, asuin Turkissa.','Çocukken Türkiye’de yaşıyordum.'],['Jos sinulla on aikaa, tule käymään.','Vaktin varsa uğra.'],['Luulen, että kurssi alkaa ensi viikolla.','Sanırım kurs gelecek hafta başlıyor.'],['Vaikka suomi on vaikeaa, pidän siitä.','Fince zor olsa da onu seviyorum.'],['En tullut, vaan jäin kotiin.','Gelmedim, evde kaldım.'],['Ensin syön, sitten lähden töihin.','Önce yerim, sonra işe giderim.'],['Tämä on ystävä, josta kerroin.','Bu, bahsettiğim arkadaş.']],
 err:[['Jään kotiin koska olen sairas.','Jään kotiin, koska olen sairas.','Yan cümleden önce virgül.'],['…, koska sairas olen.','…, koska olen sairas.','Yan cümlede de fiil ikinci sırada.'],['En juo kahvia mutta teetä.','En juo kahvia vaan teetä.','Olumsuzdan sonra düzeltme = vaan.'],['Luulen, jotta hän tulee.','Luulen, että hän tulee.','“ki” = että.']],
 quiz:[['Jään kotiin, ___ olen sairas.',['koska','mutta','että'],0,'Sebep: koska.'],['___ sataa, otan sateenvarjon.',['Että','Jos','Vaan'],1,'Koşul: jos.'],['Luulen, ___ hän on töissä.',['jotta','että','kun'],1,'“ki”: että.'],['Menen ulos, ___ sataa. (rağmen)',['vaikka','koska','jos'],0,'vaikka.'],['En juo kahvia ___ teetä.',['mutta','vaan','tai'],1,'Olumsuz + düzeltme: vaan.'],['Soitan sinulle, ___ pääsen kotiin. (kesin)',['jos','kun','että'],1,'Kesin zaman: kun.'],['Mies, ___ asuu tässä, on lääkäri.',['joka','mikä','kuka'],0,'İlgi zamiri: joka.'],['Opiskelen, ___ pääsen kokeesta läpi. (amaç)',['että','jotta','koska'],1,'Amaç: jotta.']]},

{id:'fikir',cat:'cumle',t:'Fikir belirtme ve gerekçe',fi:'Mielipiteen esittäminen',
 sum:'Sınavın yazma ve konuşma bölümünde puan getiren üçlü: fikrini söyle + gerekçe ver (koska) + karşı görüşe değin (toisaalta).',
 tr:'<b>Bence</b> = minun mielestäni / minusta. <b>Katılıyorum</b> = olen samaa mieltä. Kalıpları ezberle, içini kendi fikrinle doldur.',
 body:`<h4>1. Kendi fikrini başlatma</h4>
${T('Kalıp|Türkçe|Örnek',['Minun mielestäni… / Mielestäni…|Bence…|Mielestäni julkinen liikenne on liian kallista.','Minusta…|Bence…|Minusta ruoan hinnat ovat liian korkeita.','Olen sitä mieltä, että…|… fikrindeyim|Olen sitä mieltä, että liikunta on tärkeää.','Ajattelen, että…|… diye düşünüyorum|Ajattelen, että jokainen on vastuussa terveydestään.','Minusta tuntuu, että…|Bana öyle geliyor ki…|Minusta tuntuu, että some luo paineita nuorille.','Luulen / Uskon, että…|Sanırım / İnanıyorum ki…|Uskon, että opin suomea nopeasti.'])}
<p><b>Dikkat:</b> “mielestä” ve “-sta”dan sonra <b>että yok</b>, doğrudan cümle gelir. “Olen sitä mieltä / ajattelen / luulen”den sonra <b>virgül + että</b>.</p>
<h4>2. Başkasının fikri</h4>
<p><i>Häne<b>n</b> mielestä<b>än</b>… / Opettaja<b>n</b> mielestä… / Nuorte<b>n</b> mielestä… / Heidä<b>n</b> mielestä<b>än</b>…</i> · <i>Häne<b>stä</b>… / Hei<b>stä</b>…</i> · <i>Hän ajattelee, että…</i></p>
<h4>3. Fikir sorma</h4>
<p><i>Mitä mieltä olet (tästä)? · Mitä ajattelet asiasta? · Oletko samaa mieltä? · Entä sinä?</i></p>
<h4>4. Katılma / katılmama</h4>
${T('Katılıyorum|Kısmen / emin değilim|Katılmıyorum',['Olen (täysin) samaa mieltä.|Olen osittain samaa mieltä.|Olen eri mieltä.','Olet oikeassa.|En osaa sanoa.|Minusta olet väärässä.','Niin minustakin.|Se riippuu tilanteesta.|En ole samaa mieltä.','Totta!|Toisaalta…|En usko, että…'])}
<h4>5. Gerekçe, örnek, karşı görüş, sonuç</h4>
<p><b>Gerekçe:</b> <i>…, koska… · Syy on se, että… · Siksi…</i><br><b>Örnek:</b> <i>Esimerkiksi…</i><br><b>Karşı görüş:</b> <i>Toisaalta… · Kuitenkin… · On totta, että…, mutta…</i><br><b>Sonuç:</b> <i>Siksi ajattelen, että… · Lopuksi haluan sanoa, että…</i></p>
<h4>6. Hazır iskelet (40–60 kelimelik fikir yazısı)</h4>
<p><i>Mielestäni <b>[konu]</b> on <b>[sıfat]</b>, koska <b>[gerekçe 1]</b>. Lisäksi <b>[gerekçe 2]</b>. Esimerkiksi <b>[örnek]</b>. Toisaalta <b>[karşı görüş]</b>. Kuitenkin olen sitä mieltä, että <b>[sonuç]</b>.</i></p>`,
 ex:[['Mielestäni liikunta on tärkeää, koska se on hyväksi terveydelle.','Bence spor önemli çünkü sağlığa iyi geliyor.'],['Olen sitä mieltä, että suomen kieli on kaunis.','Fincenin güzel bir dil olduğunu düşünüyorum.'],['Mitä mieltä sinä olet tästä?','Sen bu konuda ne düşünüyorsun?'],['Olen osittain samaa mieltä, mutta toisaalta bussi on halvempi.','Kısmen katılıyorum ama öte yandan otobüs daha ucuz.'],['Minusta olet oikeassa.','Bence haklısın.'],['En ole samaa mieltä, koska se on liian kallista.','Katılmıyorum çünkü fazla pahalı.'],['Hänen mielestään etätyö on hyvä asia.','Ona göre uzaktan çalışmak iyi bir şey.']],
 err:[['Minun mielestäni, että se on hyvä.','Minun mielestäni se on hyvä.','mielestäni’den sonra että gelmez.'],['Olen sitä mieltä se on hyvä.','Olen sitä mieltä, että se on hyvä.','Bu kalıp että ister.'],['Olen sama mieltä.','Olen samaa mieltä.','Kalıp partitiivi: samaa mieltä.'],['Hän mielestä…','Hänen mielestään…','Genetiivi + iyelik eki.']],
 quiz:[['”Bence” = ?',['Minun mielestäni','Minä mieli','Minulla mieltä'],0,'Minun mielestäni / Minusta.'],['Olen sitä mieltä, ___ kurssi on hyvä.',['koska','että','jos'],1,'… mieltä, että…'],['”Katılıyorum.” = ?',['Olen samaa mieltä.','Olen eri mieltä.','Olen sama mieli.'],0,'samaa mieltä.'],['”Haklısın.” = ?',['Olet väärässä.','Olet oikeassa.','Olet oikea.'],1,'oikeassa.'],['Gerekçe hangi kelimeyle verilir?',['mutta','koska','vai'],1,'koska = çünkü.'],['”Ona göre” = ?',['Hänen mielestään','Hän mielestä','Häntä mielestäni'],0,'hänen + mielestä + än.'],['”Öte yandan” = ?',['Esimerkiksi','Toisaalta','Lisäksi'],1,'Toisaalta.'],['”Sen ne düşünüyorsun?” = ?',['Mitä mieltä olet?','Mikä mieli olet?','Missä mieltä olet?'],0,'Mitä mieltä olet?']]}
);
