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

## Onay bekleyen kararlar

Bekleyen kararların tek kaynağı plan sayfasıdır: `docs/plan/index.html`, 01 "Özet ve kararlar" ve
12 "Varsayımlar ve sorular". Kullanıcı yanıt verdiğinde her karar buraya tarih ve onay bilgisiyle işlenir.

| Kod | Konu | Öneri | Durum |
|---|---|---|---|
| P1 | İş akışı ve wireframe'ler | 10 aşama, 3 onay kapısı, 14 ajan, iki sayfa | Bekliyor |
| P2 | Faz planı | Yedi faz, her biri kullanıcı onayıyla kapanır | Bekliyor |
| P3 | Kurulum izinleri | Yedi programdan ilk altısı, 248,3 MB; yedisi 263,3 MB (`docs/araclar.md`) | Bekliyor |
| P4 | Üç skill ve on depo | Depolar: üçünü al, ikisini sonraya bırak, beşini kurma (D1–D4). Skiller: eklenti açılmaz, yalnızca seçili dosyalar kopyalanır (D5; `docs/araclar.md`) | Bekliyor |
| M1–M3 | Higgsfield kademesi, karşılaştırma turu, harcama tavanı | Dengeli kademe; karşılaştırma turu 67,5 kredi; tavan video başına 150, ayda 1.000 kredi; plan sayfası 09 | Bekliyor |
| S1–S11 | Açık sorular | Plan sayfası 12. S8, 7 Aralık 2026'da "caveman nerede kullanılsın" sorusundan "altyazısız referans videolar" sorusuna çevrildi; caveman kararı D5'e taşındı | Bekliyor |
