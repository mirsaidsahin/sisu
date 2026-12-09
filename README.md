# Sisu · Fince A2 sınavına hazırlık

Kişisel çalışma uygulaması. Sınav: 3 Şubat 2027, Riihimäki. `index.html` dosyasını aç (dinleme için Microsoft Edge önerilir).

## Bölümler

- **Ana sayfa** – sınava kalan gün, 8 haftalık plana göre bugünün görevleri (tekrar → ders → gramer → yazma/konuşma/dinleme/okuma ya da deneme sınavı), haftalık hedefler, zayıf noktalar.
- **Sınav planı** – 9 Aralık – 3 Şubat arası 8 hafta: her haftanın gramer konuları ve hedefleri, çalışılan gün sayısı.
- **Dersler** – 26 konu, 160 kısa ders (6 kelime): tanış, seç, eşleştir, boşluk doldur, dinle, yaz.
- **Kelimeler** – 1000’den fazla kelime; arama, konu/durum filtresi, akıllı tekrar (aralıklı tekrar), kelime quizi. Kolay kelimelere “Biliyorum” deyince 2 ay sorulmaz; “Bildiklerini ayıkla” ile kelimeleri hızlıca elersin.
- **Gramer** – 31 A2 konusu: özet, Türkçe ile karşılaştırma, kural tablosu, örnekler, sık hatalar, mini test.
- **Fiiller** – 129 fiilin tüm çekim tabloları, çekim antrenmanı, yer hâlleri.
- **Pratik** – okuma (14), dinleme (12), yazma (8), konuşma (10), cümle kurma (42).
- **Sınav** – 30 dakikalık deneme sınavı, bölüm bazlı sonuç.
- **Seviye tespiti** (`#/placement`) – ~37 soruluk süresiz test (kelime, 3 kademe gramer, fiil, okuma); tahmini seviye (A1.1–A2.2), alan sonuçları ve “şimdi çalış / şimdilik çalışma / atla” önerileri. Öneriler gramer mini testleri ve tekrar kartlarıyla canlı güncellenir.
- **İlerleme** – istatistik, 12 haftalık takvim, ayarlar, yedek alma / geri yükleme.

## Dosyalar

- `js/words.js`, `js/words-extra.js` – kelimeler (`fince|türkçe|konu|örnek|çeviri`)
- `js/verbs.js` – fiiller ve yer hâlleri
- `js/grammar-1.js`, `js/grammar-2.js` – gramer konuları
- `js/practice-base.js`, `js/practice.js` – okuma, dinleme, yazma, konuşma, cümleler
- `js/core.js` (veri, SRS, çekim, ses) · `js/session.js` (alıştırma motoru) · `js/app.js` (sayfalar)
- `js/sync.js` – cihazlar arası eşitleme (GitHub Gist)
- `materials/` – ders PDF’leri (yalnızca yerelde durur, `.gitignore` ile yayından hariç; GitHub Pages’te PDF bağlantıları çalışmaz)

İçerik eklemek için ilgili veri dosyasına aynı biçimde satır eklemek yeterlidir.

## Notlar

İlerleme tarayıcının yerel deposunda (`sisu2`) tutulur; yedek almak için İlerleme sayfasındaki “Dışa aktar” düğmesini kullan. Sesli okuma cihazdaki Fince (fi-FI) sese bağlıdır.

## Telefonda kullanım ve eşitleme

1. Klasörü GitHub Pages’te yayınla (örn. `https://kullanici.github.io/sisu/`). `materials/` klasörü `.gitignore` içindedir; telif hakkı olan PDF’ler yayına girmez.
2. iPhone’da Safari ile siteyi aç → Paylaş → **Ana Ekrana Ekle**. Uygulama ana ekrandan tam ekran açılır.
3. İlerleme sayfası → **Cihazlar arası eşitleme** panelinde GitHub “classic” erişim anahtarı (yalnızca `gist` izni) yapıştırıp **Bağlan**’a bas. Anahtarı panelde adım adım anlatılan yoldan alırsın; her cihazda bir kez girmen yeterli.
4. Anahtar yalnızca o tarayıcıdaki `sisu-sync` kaydında durur; yedeğe girmez. İlerleme, “Sisu ilerleme” adlı gizli bir gist’te `sisu-progress.json` dosyası olarak tutulur. Açılışta, sayfaya dönünce ve çalışırken birkaç saniye sonra otomatik eşitlenir. İki cihazda da değişiklik olursa kayıtlar birleştirilir, hiçbir şey silinmez.
5. iOS’ta ana ekran uygulamasının deposu Safari’den ayrıdır; ana ekrandan eklediğin uygulamada anahtarı yeniden girmen gerekir. iOS uzun süre kullanılmayan sitelerin verisini silebilir; eşitleme bu yüzden iyi bir yedektir.
