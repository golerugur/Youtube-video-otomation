# Faz 5 kapanış raporu · Kurgu, son rötuş, kalite kontrol

Tarih: 8 Aralık 2026. Hazırlayan: Claude (İ-098). Faz tanımı: `docs/plan/index.html`, "Faz planı", FAZ 5.

**Durum:** onay bekliyor. Faz 5 bu rapor onaylanınca kapanır; Faz 6'ya geçiş de aynı onaya bağlıdır (kural 8).

## Özet

- **Çıkış koşulu karşılandı.** İlk video **Hapşu!** kalite rubriğinden 88/100 aldı ve K3'ten geçti (İ-098, KR-034).
  Rubrik bu sözsüz 15 sn film için uyarlandı; altyazı ölçütü uygulanamaz sayıldı.
- **Teslimatta iki sapma var.** 06–08 aşamalarının n8n akışları kurulmadı. Teslim betiği yazılmadı: dosyalar
  izinle elle indirildi, kurgu komutu kayıtta duruyor.
- **Harcama:** 0 Higgsfield, 0 ElevenLabs kredisi. Bütün iş bilgisayarda FFmpeg ve CapCut ile yapıldı.
- **Bitmiş video:** `%USERPROFILE%\Videos\video-otomasyon\hapsu\kurgu\hapsu-final-1080.mp4` (15,32 sn,
  1080×1920, 30 kare/sn, −14,0 LUFS, 15,5 MB). Depoda ve Drive'da değil (KR-033).

## Çıkış koşulu

Plandaki koşul: "İlk video kalite rubriğinden 100 üzerinden en az 80 alır ve K3 onayından geçer."

| Koşul | Sonuç | Kayıt |
|---|---|---|
| Rubrikte en az 80 | 88 / 100 (9 ölçütte 79 / 90). 6, 7 ve 10 numaralı ölçütler 7'nin altında değil. | `referanslar/hapsu.md`, "Kalite kontrol" |
| K3 | Verildi | İ-098, KR-034 |

**Sonuç: karşılandı**, bir uyarlamayla. Rubrik anlatımlı 30–50 sn videolar için yazılmış. Süre ölçütü onaylı
15 sn hedefine göre puanlandı (İ-073); altyazı ölçütü, film sözsüz olduğu için uygulanamaz sayıldı.

## Kapsam

| Plandaki iş | Ne yapıldı | Sonuç |
|---|---|---|
| Kaba kurgu | S4 FFmpeg (KR-033). Üç klip birleşti; klip 3'te özgün replik yerine kullanıcının sesiyle "Çok yaşa, Vosvos!" (1,87 sn). Ses zarfı ve geçiş kareleriyle denetlendi; kullanıcı onayladı (İ-094). | Yapıldı |
| CapCut teslim paketi | Kaba kurgu ve sekiz maddelik Editör rötuş listesi aynı klasörde (`kurgu\capcut-rotus-listesi.txt`); liste onaylandı (İ-095). | Yapıldı |
| Paketi bilgisayara indiren betik | Yazılmadı. Dört dosya izinle `curl` ile indirildi (İ-093); boyutlar bayt bayt doğrulandı. | Yapılmadı |
| CapCut'ta son rötuş | Kullanıcı dışa aktardı (İ-096). Listedeki yazılar (HAPŞU! balonu, altyazı, nota, kapanış) eklenmedi; kullanıcının tercihi sayıldı. | Yapıldı |
| Kalite kontrol rubriği | İlk ölçüm 81/100, sınırda geçti. Üç düzeltme yapıldı (İ-097): ses −18,9 → −14,0 LUFS, çözünürlük 720×1280 → 1080×1920, yapay zekâ etiketi notu. Yeniden puan 88/100. | Yapıldı |
| K3 onayı | Verildi (İ-098). | Yapıldı |

Ölçüm araçları bu fazda seçildi: FFmpeg 9.0.2 (`ffprobe`, `ebur128`, `loudnorm`, `volumedetect`, `blackdetect`),
kontak kareleri ve 50 ms'lik ses zarfı karşılaştırması.

## Teslimat

| Plandaki teslimat | Durum |
|---|---|
| 06–08 aşamalarının akışları | **Kurulmadı.** Faz 3 ve 4'ten süren sapma: n8n alt sürümünde API yok, kurgu bilgisayarda FFmpeg ile yapılıyor ve n8n onu başlatamaz (S4 C yolunun bilinen sınırı). |
| Teslim betiği | **Yazılmadı.** İndirme ve kurgu adımları elle yürütüldü; FFmpeg komutunun ayrıntıları `referanslar/hapsu.md` içinde. |
| İlk bitmiş video | **Var:** `hapsu-final-1080.mp4`. Kullanıcının CapCut çıktısı (`hapsu-final.mp4`) ayrıca duruyor. |

## Harcama

Faz 5'te kredi harcanmadı. Filmin toplamı Faz 4'te kaldığı gibi: 25,5 Higgsfield ve 278 ElevenLabs kredisi
(`docs/faz-4-kapanis.md`). Bakiye 654,85.

## Sapmalar ve dersler

1. **Rubrik kısa ve sözsüz filme uymuyor.** Süre (30–50 sn) ve altyazı ölçütleri bu biçim için yazılmamış;
   uyarlama raporda açıkça yazıldı. Öneri: `ajanlar/promptlar/kalite-kontrol.md` içine kısa ve sözsüz filmler
   için bir ek yazılsın (takım tanımı değişikliği; ayrıca onay ister).
2. **CapCut varsayılanları hedefin altında.** Dışa aktarılan dosya 720×1280 ve −18,9 LUFS çıktı. Ders: rötuş
   listesinde çözünürlük ve ses yüksekliği ayarı daha görünür yazılır; ya da son normalleştirme her zaman FFmpeg
   ile yapılır.
3. **Çözünürlük gerçekte 720p.** Klipler 720p üretildi (KR-024, Ekonomik kademe); 1080×1920 büyütme ayrıntı
   eklemez, yalnızca platform biçimine uyar.
4. **Kare hızı.** Klipler 24 kare/sn; bitmiş video 30 kare/sn. Örnek karelerde takılma görülmedi.
5. **Araç yolu.** FFmpeg ve Python bu oturumun Bash'inde PATH'te görünmüyor; PowerShell'de PATH yenilenerek
   çağrılıyor (`CLAUDE.md` içinde yazılı).
6. **Rötuş yazıları.** Liste onaylandığı hâlde yazılar eklenmedi. Hata sayılmadı; ama sonraki videolarda yazının
   gerçekten istenip istenmediği liste onayında ayrıca sorulabilir.

## Faz 6'ya devredenler

1. **Yayın basamağı (S6).** Plan önerisi: önce paketi Claude hazırlar, kullanıcı yükler; sonra YouTube'a n8n ile
   yükleme. Karar kullanıcının.
2. **Yayın paketi.** Başlık, açıklama, etiketler, kapak, "yapay zekâ ile üretildi" etiketi ve "çocuklara yönelik"
   işareti (KR-034; brifteki yayın notu).
3. **İlayda'nın onayı.** İlayda gerçek bir kişiye dayanıyorsa yayından önce onayı kayda geçer.
4. **Platform hesapları.** Oturum açmak kullanıcının işlemidir.
5. **Arşiv.** Bitmiş video ve ara dosyalar depo dışında; Drive ve Notion kimlikleri n8n'de hâlâ yok.
