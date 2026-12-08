# Karar günlüğü

Her satır bir karardır: ne, neden, hangi tarihte, kim onayladı. Eski satırlar silinmez ve düzeltilmez;
değişen karar yeni satırla yazılır ve eskisine atıf yapar. Kodlar `KR-` ile başlar; `K1`, `K2`, `K3`
üretim hattındaki onay kapılarıdır, karar kodu değildir.

## Kesinleşen kararlar

| No | Tarih | Karar | Neden | Onay |
|---|---|---|---|---|
| KR-001 | 6 Aralık 2026 | Orkestrasyon n8n'de kurulur. | İ-001 | Kullanıcı, istemle |
| KR-002 | 6 Aralık 2026 | Otomasyon kurulmadan önce iş akışı ve wireframe'ler hazırlanır ve onaya sunulur. | İ-001 | Kullanıcı, istemle |
| KR-003 | 6 Aralık 2026 | Higgsfield modeli gerçek kredi maliyetiyle önerilir; onay gelmeden kredi harcayan çağrı yapılmaz. | İ-001 | Kullanıcı, istemle |
| KR-004 | 6 Aralık 2026 | İş numaralı fazlarla yürür (Faz 0–6). Faz onaylanmadan sonraki faz başlamaz. | İ-002 | Kullanıcı, istemle |
| KR-005 | 6 Aralık 2026 | Proje dosyaları proje klasörünün ve OneDrive'ın dışında ayrıca yedeklenir; istemler kelimesi kelimesine `docs/istemler.md` dosyasında tutulur; her sıkıştırmadan önce otomatik yedek alınır. | İ-003 | Kullanıcı, istemle |
| KR-006 | 6 Aralık 2026 | Yerel önizleme, kurulum gerektirmeyen PowerShell sunucusuyla yapılır (`betikler/onizleme-sunucu.ps1`, `localhost:4173`). | İ-006; Node.js ve Python kurulu değil | Kullanıcı, istemle |
| KR-007 | 7 Aralık 2026 | On depo, entegrasyondan önce salt okunur incelendi; hiçbiri klonlanmadı, kurulmadı, çalıştırılmadı. | İ-004 ve `CLAUDE.md` kural 6 ile 8 | Claude (yöntem kararı); entegrasyon kararı bekliyor |
| KR-008 | 7 Aralık 2026 | Üç skill deposunun (caveman, taste-skill, claude-video) bilgisayardaki pazaryeri kopyası salt okunur incelendi; hiçbir eklenti etkinleştirilmedi, hiçbir betik çalıştırılmadı. | İ-001 ve `CLAUDE.md` kural 6 ile 8 | Claude (yöntem kararı); alınma biçimi D5 ile kullanıcıda |
| KR-009 | 7 Aralık 2026 | Faz 0 planı onaylandı: P1 (iş akışı, wireframe'ler, 14 ajan) ve P2 (faz planı). Faz 1 başladı. | İ-008 | Kullanıcı, istemle |
| KR-010 | 7 Aralık 2026 | P3: altı program winget ile kurulur (Node.js LTS 26.14.0, GitHub CLI 2.106.1, FFmpeg Essentials 9.0.2, Python 3.12.10, yt-dlp 2026.12.06, Deno 2.9.8; 248,3 MB). uv kurulmaz. | Sürümler kurulumdan önce winget kaydıyla yeniden doğrulandı, planla aynı | Kullanıcı, soru formuyla |
| KR-011 | 7 Aralık 2026 | P4: D1 evet, D2 evet, D3 evet, D4 kabul, D5 kabul. caveman yazım tarzı dosyası alınır (2 dosya); hiçbir eklenti açılmaz. | Plan 11. bölümdeki öneri | Kullanıcı, soru formuyla |
| KR-012 | 7 Aralık 2026 | S3: Anthropic Console hesabı var; API anahtarını n8n Credentials ekranına kullanıcı girer. | Faz 1 çıkış koşulu | Kullanıcı, soru formuyla |
| KR-013 | 7 Aralık 2026 | GitHub deposu `golerugur/Youtube-video-otomation` kullanıcı tarafından açıldı ve herkese açık kalır; proje bu depoya gönderilir. Plandaki "özel depo" öngörüsü bu kararla değişti. Görünür olanlar (commit e-postası, istem günlüğü, plan, araç kaydı) kullanıcıya bildirildi. Gizli bilgi kuralı (kural 5) artık herkese açık depo için de geçerlidir. | Kullanıcının tercihi | Kullanıcı (İ-010, İ-012) |
| KR-014 | 7 Aralık 2026 | Faz 1 kapandı. Çıkış koşulundaki bağlantı sınamaları MCP bağlayıcılarıyla yapıldı (`docs/araclar.md`); n8n Credentials kayıtları Faz 3'ün ilk adımına ertelendi. Faz 2'ye geçildi. | n8n kimlikleri Faz 2'de gerekmiyor; kullanıcı MCP üzerinden devam edilmesini istedi (İ-017) | Kullanıcı (İ-018) |
| KR-015 | 7 Aralık 2026 | Ajan Paneli ve İkinci Beyin'in görünümü onaylandı. Wireframe'den dört fark kabul edildi: "son güncellenen notlar" yerine faz durumu, telefonda departman süzgeci yok, dış ağdan yazı tipi yüklenmiyor, "Yeni video başlat" ve "Notion'da incele" Faz 3'e kadar pasif. | Faz 2 çıkış koşulu; farklar raporda bildirildi | Kullanıcı (İ-019) |
| KR-016 | 7 Aralık 2026 | S7: web sayfaları telefondan GitHub Pages ile açılır. Kaynak `main` dalının kökü; ayrı bir sayfa deposu açılmaz. Kökte `.nojekyll` ve giriş sayfası (`index.html`) durur. Pages ayarını GitHub'da kullanıcı açar. | Depo zaten herkese açık (KR-013); panel koşuyu telefondan izlemek içindir | Kullanıcı (İ-020) |
| KR-017 | 7 Aralık 2026 | Faz 2 kapandı. GitHub Pages açıldı ve adresler sınandı (`docs/araclar.md`). Faz 3'e geçildi; ilk adım n8n Credentials kayıtlarıdır (KR-014). | Faz 2 çıkış koşulu karşılandı | Kullanıcı (İ-023) |
| KR-018 | 7 Aralık 2026 | S2: n8n hesabı deneme sürümünde. Akışlar Starter sınırlarına göre tasarlanır (tek çalıştırma en çok 5 dakika); kota ve deneme bitiş tarihi ilk koşuda sayaçtan okunur. | Deneme bitince plan seçimi gerekir | Kullanıcı, soru formuyla |
| KR-019 | 7 Aralık 2026 | S1: konu alanı animasyon kısa hikâye; dil Türkçe; biçim hem YouTube uzun video hem ondan kesilen dikey kısalar. Hat önce kısa videoyla sınanır. Görsel yön Faz 4 öncesinde ayrıca sorulur. | Deneme koşusunun brifi buna göre yazılır | Kullanıcı, soru formuyla |
| KR-020 | 7 Aralık 2026 | S10: K1, K2, K3 onay istekleri e-postayla gelir (n8n'deki Gmail kimliği); Telegram kurulmaz. | Yeni kimlik gerektirmez | Kullanıcı, soru formuyla |
| KR-021 | 7 Aralık 2026 | Faz 3 Notion kimliği beklenmeden ilerler: çıktılar geçici olarak n8n `outputs` tablosuna yazılır. 01–04 aşamaları tek "ajan adımı" akışıyla çalışır; talimatlar akışa gömülmez, yayınlanan depodan okunur (tek kaynak). İçerik çerçevesi `ajanlar/cerceve.md` dosyasındadır. | Notion kimliği yok (İ-025); tek akış bakımı kolaylaştırır | Kullanıcı (İ-025); akış yapısı Claude (yöntem kararı) |
| KR-022 | 8 Aralık 2026 | Faz 3 kapandı, bir sapmayla: n8n içindeki Claude çağrısı sınanmadı ve süre ile maliyet ölçülmedi. Hattın kalanı hazır çıktılarla sınandı: giriş formu, 01–03, K1 e-postası, onay ve ret dalları, 04, panel, hata yakalayıcı, çift kayıt. Ajan çıktıları bu arada Claude Code alt ajanlarıyla üretilip `outputs` tablosuna yazılır ("Çıktı hazır mı?" dalı). Faz 4'e geçiş ayrıca onay ister. | Kullanıcının bildirdiği: n8n'in alt sürümü kullanılıyor; yalnızca MCP var, API olmuyor (İ-043). n8n'deki Anthropic kimliği reddediliyor (İ-026) | Kullanıcı (İ-043) |
| KR-023 | 8 Aralık 2026 | Faz 4 başladı. | Faz 3 kapandı (KR-022) | Kullanıcı (İ-044) |
| KR-024 | 8 Aralık 2026 | M1: Higgsfield Ekonomik kademe. Video `seedance_2_0_mini` 720p (5 sn klip 5 kredi), kare `seedream_5_5` 1k (1 kredi); 8 klipli kısa video yüzde 25 payla yaklaşık 60 kredi. Model her çağrıda adıyla yazılır, `auto` kullanılmaz. M2: karşılaştırma turu yapılmaz. | Fiyatlar 8 Aralık 2026'da ücretsiz tahminle doğrulandı; bakiye 707,85 kredi. Claude'un önerisi Dengeli kademe ve karşılaştırma turuydu; kullanıcı Ekonomik'i seçti ve turu atladı | Kullanıcı, soru formuyla |
| KR-025 | 8 Aralık 2026 | M3: Higgsfield harcama tavanı video başına 80, ayda 600 kredi. Tavan aşılacaksa üretim durur ve kullanıcıya sorulur. | Ekonomik kademenin 60 kredilik tahminine yenileme payı bırakır | Kullanıcı, soru formuyla |
| KR-026 | 8 Aralık 2026 | Görsel stil: yumuşak boyalı dokulu, iri ve sade kütleli stilize 3B; kontur yok, ince ayrıntı az; palet gece laciverti, sıcak amber, pas turuncusu, sabah krem-şeftali (`referanslar/son-isik-kosu-3.md`, aşama 04). | İlk videonun sahne planındaki öneri | Kullanıcı, soru formuyla |
| KR-027 | 8 Aralık 2026 | Son Işık üretimi durduruldu (K2 verilmedi, klip üretilmedi). Yeni üretimin karakteri, kullanıcının sarı klasik arabasının animasyon hâlidir. Karakter görünümü onaylandı: `nano_banana_2_1`, 9:16, 1k, üç referans fotoğraftan; iş `5139880a-1957-4e40-ae88-07d301aa4945` (1,5 kredi). Farlar göz, marka yazısı yok; onaylanan karede plaka boş, sonraki karelerde arabanın kendi plakası yazılabilir (İ-053; numara depoya yazılmaz). Bu model yalnızca bu kare için onaylandı; üretimin kalıcı kare modeli ve videonun konusu ayrıca karara bağlanır. | `seedream_5_5` üç denemeyi telif gerekçesiyle reddetti; kodla kurulan Three.js taslağı (`web/karakter/`) arabaya benzemedi | Kullanıcı (İ-046, İ-047, İ-051, İ-052) |
| KR-028 | 8 Aralık 2026 | Karakterin adı Vosvos; Higgsfield'da kalıcı karakter (element `vosvos`) olarak kaydedildi, ön, arka ve yan kareleri bağlı (`referanslar/vosvos.md`). Bu üretimin kare modeli `nano_banana_2_1` (9:16, 1k, kare başına 1,5 kredi); KR-024'teki kare modeli (`seedream_5_5`) bu üretim için geçerli değil. Video modeli (`seedance_2_0_mini`) ve tavan (KR-025) değişmedi. | `seedream_5_5` bu karakteri telif gerekçesiyle reddediyor; `nano_banana_2_1` kareleri üretti ve kullanıcı görünümü onayladı | Kullanıcı (İ-055); "kalıcı model"in iki yorumu da uygulandı (Claude'un çıkarımı) |
| KR-029 | 8 Aralık 2026 | Uğur Animasyon ve İlayda Animasyon aynı yaşta yetişkinlerdir; bütün videolarda akran olarak kurgulanır. Uğur'un saçında ve sakalında beyaz yoktur: Gemini kareleri yalnızca saç ve sakal rengi değiştirilerek `nano_banana_2_1` ile düzenlendi, Higgsfield elementine bu beyazsız kareler bağlandı (`referanslar/kullanici-karakteri.md`). İlayda kaydındaki "kız çocuğu" tanımı yanlıştı, düzeltildi; tariflerde İlayda'nın yetişkin boyu ve oranları açıkça yazılır (`referanslar/ilayda-animasyon.md`). | Hapşu! kareleri İlayda'yı çocuk, Uğur'u kır saçlı gösterdi | Kullanıcı (İ-075) |

## Onay bekleyen kararlar

Bekleyen kararların tek kaynağı plan sayfasıdır: `docs/plan/index.html`, 01 "Özet ve kararlar" ve
12 "Varsayımlar ve sorular". Kullanıcı yanıt verdiğinde her karar buraya tarih ve onay bilgisiyle işlenir.

| Kod | Konu | Öneri | Durum |
|---|---|---|---|
| P1 | İş akışı ve wireframe'ler | 10 aşama, 3 onay kapısı, 14 ajan, iki sayfa | Onaylandı (KR-009) |
| P2 | Faz planı | Yedi faz, her biri kullanıcı onayıyla kapanır | Onaylandı (KR-009) |
| P3 | Kurulum izinleri | Yedi programdan ilk altısı, 248,3 MB; yedisi 263,3 MB (`docs/araclar.md`) | Onaylandı: ilk altısı (KR-010) |
| P4 | Üç skill ve on depo | Depolar: üçünü al, ikisini sonraya bırak, beşini kurma (D1–D4). Skiller: eklenti açılmaz, yalnızca seçili dosyalar kopyalanır (D5; `docs/araclar.md`) | Onaylandı (KR-011) |
| M1–M3 | Higgsfield kademesi, karşılaştırma turu, harcama tavanı | Dengeli kademe; karşılaştırma turu 67,5 kredi; tavan video başına 150, ayda 1.000 kredi; plan sayfası 09 | Karara bağlandı: Ekonomik kademe, tur yok, tavan 80 / 600 (KR-024, KR-025) |
| S1–S11 | Açık sorular | Plan sayfası 12. S8, 7 Aralık 2026'da "caveman nerede kullanılsın" sorusundan "altyazısız referans videolar" sorusuna çevrildi; caveman kararı D5'e taşındı | Bekliyor |
