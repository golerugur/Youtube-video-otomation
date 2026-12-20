# Video Otomasyon — proje beyni

Uçtan uca video üretim otomasyonu. Orkestrasyon **n8n**'de çalışır; ajan takımı, "ikinci beyin" sayfası ve
pixel görünümlü ajan paneli bu depoda yaşar. Bu dosya her oturumda ve her bağlam sıkıştırmasından sonra
yeniden yüklenir: burada yazanlar sohbet geçmişinden daha güvenilirdir.

## Değişmez kurallar

1. **Dil.** Kullanıcıyla ve proje içeriklerinde Türkçe. Teknik kimlikler (model id, node adı, dosya yolu) özgün kalır.
2. **Plan önce.** n8n workflow'ları ve web sayfaları, `docs/plan/index.html` içindeki iş akışı + wireframe'ler
   kullanıcı tarafından onaylanmadan kurulmaz. Onay durumu aşağıdaki "Durum" bölümünde tutulur.
3. **Higgsfield modeli onaya tabi.** Model seçimi kullanıcıya gerçek kredi maliyetiyle önerilir, onay beklenir.
   Onay yoksa kredi harcayan üretim çağrısı (`generate_*`) yapılmaz. Ücretsiz fiyat tahmini (`estimate_*`) serbest.
4. **Ajan paneli korunur.** `web/ajan-paneli/` altındaki dosyalar kullanıcıya aittir ve kullanıcı elle değiştirebilir.
   Panele dokunmadan önce dosyaları **diskten oku**; hafızadan/özetten yeniden yazma. Her anlamlı değişiklikten
   sonra git commit at. Kullanıcının oynayacağı ayarlar kodun başında ya da `web/ajan-paneli/ayarlar.js` içinde durur.
5. **Gizli bilgi yok.** API anahtarı, token, şifre depoya, sohbete ya da workflow koduna yazılmaz.
   Kullanıcı bunları n8n kimlik bilgilerine (Credentials) kendisi girer. `.env.example` yalnızca anahtar **adlarını** taşır.
6. **İndirme/kurulum izne tabi.** Program kurmak (winget), üçüncü taraf skill ya da n8n topluluk node'u indirmek
   için kullanıcıdan dosya adı + kaynak + boyut belirtilerek açık izin alınır.
7. **Tek kaynak.** Ajan takımının tanımı yalnızca `ajanlar/takim.json` + `ajanlar/promptlar/` içindedir.
   Panel, n8n ve `.claude/agents/` oradan türetilir; aynı bilgiyi iki yerde elle tutma.
8. **Faz faz.** İş numaralı fazlarla yürür (aşağıda "Durum"). Yalnızca içinde bulunulan fazın işi yapılır.
   Faz kapanış raporu verilip kullanıcı onaylamadan sonraki fazın dosyası, workflow'u, kurulumu ya da üretimi
   başlatılmaz; hazırlık niteliğinde okuma ve araştırma serbesttir. "Faz" proje kurulum adımıdır, "aşama" tek
   bir videonun üretim hattındaki adımdır.
9. **İstemler ve yedek.** Kullanıcının her yeni istemi aynı turda, değiştirilmeden `docs/istemler.md` dosyasına
   eklenir. Her anlamlı değişiklikten sonra `betikler/yedekle.ps1` çalıştırılır ve git commit atılır. Yedekler ve
   git geçmişi silinmez, üzerine yazılmaz. Sıkıştırmadan sonra bir kuraldan ya da istemden emin değilsen
   özete değil diskteki dosyalara bak; özet ile dosya çelişirse dosya geçerlidir.

## Dosya haritası

| Yol | İçerik |
|---|---|
| `docs/plan/index.html` | Plan paketi: iş akışı, wireframe'ler, model önerisi, araç denetimi (tek dosya, kendi kendine yeter) |
| `docs/istemler.md` | İstem günlüğü: kullanıcının istemleri kelimesi kelimesine (bu dosyanın sonunda içe aktarılır) |
| `docs/kararlar.md` | Karar günlüğü: ne, neden, hangi tarihte, kim onayladı |
| `docs/faz-4-kapanis.md` | Faz 4 kapanış raporu: çıkış koşulu, kapsam, teslimat, tahmin ve gerçek harcama, sapmalar |
| `docs/faz-5-kapanis.md` | Faz 5 kapanış raporu: kaba kurgu, CapCut, kalite kontrol, K3, sapmalar, Faz 6'ya devredenler |
| `docs/araclar.md` | Araç bağlantı durumu, gereken kimlik bilgileri, kurulum izinleri |
| `ajanlar/takim.json` | Ajan takımı (kimlik, rol, sorumluluk, araç, girdi/çıktı, durum anahtarları) |
| `ajanlar/promptlar/*.md` | Her ajanın sistem talimatı (n8n LLM adımlarında ve Claude Code alt ajanlarında kullanılır) |
| `.claude/agents/*.md` | Claude Code alt ajan tanımları (`ajanlar/` kaynağından türetilir) |
| `web/ikinci-beyin/` | "İkinci beyin": sekiz bölüm, mobil uyumlu. Elle yazılan içerik `notlar.js` içinde; ajanlar ve kararlar `web/ortak/` üzerinden gelir |
| `web/ajan-paneli/` | Pixel görünümlü ajan paneli. Kullanıcı ayarları `ayarlar.js`, demo senaryosu `veri/demo.js`; canlı veri Faz 3'te bağlanır |
| `web/ortak/` | Sayfaların ortak verisi: `takim.js` ve `kararlar.js` türetilir (elle düzenlenmez), `hat.js` 10 aşama ve 3 kapıdır |
| `web/karakter/` | "Biblo": Three.js ile kodla kurulmuş ilk karakter taslağı; beğenilmedi, onaylı karakter `referanslar/vosvos.md` içindedir. Ayarlar `karakter.js` başında; Three.js kopyası `vendor/` altında |
| `betikler/web-verisi-turet.ps1` | `ajanlar/takim.json` + talimatlar + `docs/kararlar.md` → `web/ortak/`. Takım ya da karar değişince çalıştırılır |
| `n8n/` | n8n workflow kaynak kodları ve kurulum notları |
| `referanslar/` | İzlenen YouTube / Instagram / TikTok videolarının analiz notları |
| `betikler/yedekle.ps1` | Anlık yedek betiği (ayarları dosyanın başında) |
| `betikler/onizleme-sunucu.ps1` | Kurulumsuz yerel önizleme sunucusu: yalnızca `docs/`, `web/`, `referanslar/` klasörlerini `localhost:4173` üzerinden sunar. `-Videolar` kipinde depo dışındaki medya klasörünü `localhost:4174` üzerinden sunar; izleme ve indirme sayfası `/onizleme/` (İ-109) |
| `.claude/settings.json` | PreCompact kancası: her sıkıştırmadan önce yedek betiğini çağırır |
| `.claude/launch.json` | Önizleme bölmesinin sunucu tanımları (`onizleme`; bitmiş videolar için `videolar`) |

## Ortam (2026-12-07 itibarıyla doğrulandı)

- Kurulu: git, VS Code, winget, CapCut masaüstü, Blender, Chrome, Edge; 7 Aralık 2026'dan beri Node.js 26.14.0
  (npm 11.21.3), GitHub CLI 2.106.1, Python 3.12.10, FFmpeg 9.0.2, yt-dlp 2026.12.06, Deno 2.9.8.
  **Kurulu değil:** uv, Docker. Sürümler ve kurulum izinleri `docs/araclar.md` içinde. Yeni programlar,
  kurulumdan önce açılmış kabuklarda PATH'e görünmeyebilir.
- Bu oturuma bağlı servisler: n8n, Higgsfield, ElevenLabs, Notion (+ Google Drive/Sheets/Docs, Canva).
- Bağlayıcısı olmayanlar: CapCut, GitHub. Uzak depo `origin` = `golerugur/Youtube-video-otomation`, **herkese
  açık** (KR-013): her gönderimden önce gizli bilgi taraması yapılır. `gh` CLI oturumu açık değil; gönderim
  git + Credential Manager ile çalışır. Suno'nun resmî MCP
  sunucusu var (`https://api.suno.com/mcp`, 7 Aralık 2026'da suno.com/mcp sayfasından okundu) ama bu oturuma
  bağlı değil; özel bağlayıcı olarak eklemek ve Suno hesabıyla oturum açmak kullanıcının kendi işlemidir (S5).
- Skiller eklenti olarak değil, sabit commit'ten dosya kopyası olarak `.claude/skills/` altında durur (caveman,
  watch, cinematic-3d-video, beş threejs-*, particle-system, shader-glsl, webgl-threejs-animation). Kaynak,
  commit, lisans ve çalıştırma koşulları `.claude/skills/KAYNAKLAR.md` ve klasörlerdeki `BILGI.md` içinde.
  taste-skill yalnızca tasarım notudur: `docs/tasarim-notlari/taste-skill/`. Hiçbir eklenti etkin değil.
- Notion: "Video Otomasyon" sayfası altında Videolar, Müzik Kütüphanesi, Referanslar veritabanları kurulu;
  kimlikleri `docs/araclar.md` içinde.
- n8n örneği boş; kimlik bilgisi olarak yalnızca Gmail ve Google Sheets tanımlı, LLM kimliği yok. Diğer
  kimlikleri kullanıcı girer.

## Durum

Fazların kapsamı, teslimatı ve çıkış koşulu `docs/plan/index.html` içindeki "Faz planı" bölümündedir.

- Faz 0 — Plan ve onay: **kapandı**. Kullanıcı 7 Aralık 2026'da onayladı (İ-008; KR-009…KR-012).
  Onay kapsamı: P1, P2, P3 (altı program), P4 (D1–D5, caveman dahil), S3. Kapsam dışıydı, sonradan karara bağlandı:
  M1–M3 (KR-024, KR-025), S7 (KR-016). Diğer S soruları bekliyor.
- Faz 1 — Temel ve bağlantılar: **kapandı**. Kullanıcı 7 Aralık 2026'da kapattı (İ-018; KR-014). Bağlantı sınamaları
  MCP üzerinden yapıldı. **Faz 3'e devreden iş:** n8n Credentials kayıtları (Anthropic, ElevenLabs, Notion,
  Google Drive, GitHub) Faz 3'ün ilk adımıdır; kullanıcı girer. GitHub deposu herkese açıktır (KR-013).
- Faz 2 — Web sayfaları: **kapandı**. Kullanıcı 7 Aralık 2026'da kapattı (İ-023; KR-017). Sayfalar GitHub Pages'te:
  `https://golerugur.github.io/Youtube-video-otomation/` (`main` kökü; depodaki her dosya bu adresten de okunur).
- Faz 3 — n8n çekirdek hattı: **kapandı**, bir sapmayla. Kullanıcı 8 Aralık 2026'da kapattı (İ-043; KR-022).
  Kurulu: tablolar, WF-00, WF-10, WF-20…23 (tek ajan adımı), WF-80, WF-90, K1 (`n8n/README.md`). Hazır çıktılarla
  sınandı: form, 01–03, K1 onay ve ret, 04, panel, hata yakalayıcı, çift kayıt. **Sınanmadı:** n8n içindeki
  Claude çağrısı (Anthropic kimliği reddediliyor; kullanıcı n8n alt sürümünde yalnızca MCP olduğunu bildirdi),
  süre ve maliyet. **Faz 4'e devreden:** ajan çıktıları şimdilik Claude Code alt ajanlarıyla üretilip `outputs`
  tablosuna yazılır; Notion ve Drive kimlikleri yok (KR-021). Tablolar boş; örnek çıktı
  `referanslar/son-isik-kosu-3.md`. Faz 4'e geçiş İ-044'te onaylandı.
- Faz 4 — Üretim hattı: **kapandı**, iki sapmayla. Kullanıcı 8 Aralık 2026'da kapattı (İ-092; KR-031): 05 aşamasının n8n akışları yok, üretim bu oturumdan MCP bağlayıcılarıyla yürüdü; varlıklar Drive'da değil, Higgsfield ve ElevenLabs hesaplarında. Rapor: `docs/faz-4-kapanis.md`. Kalıcı kurallar: tavan video başına 80, ayda 600 kredi (KR-025); video modeli `seedance_2_0_mini` 720p (KR-024); kare modeli `nano_banana_2_1` (1,5 kredi/kare; `seedream_5_5` araba karakterini telif gerekçesiyle reddediyor; KR-028). Karakterler Higgsfield elementi olarak kayıtlı: **Vosvos** (`referanslar/vosvos.md`), **Uğur Animasyon** (kareleri kullanıcı Gemini'de üretti; `referanslar/kullanici-karakteri.md`), **İlayda Animasyon** (`referanslar/ilayda-animasyon.md`). **Uğur ve İlayda aynı yaşta yetişkinlerdir; bütün videolarda akran olarak kurgulanır; Uğur'da beyaz saç ve sakal yok (KR-029).** **Videoların tamamında erkek sesi kullanıcının ElevenLabs ses klonudur ("uğur göler 2"; profesyonel klon "uğur göler" eğitilince ona geçilir) (KR-030); Hapşu!'da kliplerdeki Uğur gülüşleri istisna olarak kaldı (KR-031).** Son Işık durduruldu (İ-046). `web/karakter/` altındaki Three.js taslağı beğenilmedi (İ-050), karakter kaynağı değildir. Higgsfield bakiyesi 654,85; ElevenLabs kullanımı 879 / 131.000. **Bekleyen (genel):** müzik (S5).

- Faz 5 — Kurgu, son rötuş, kalite kontrol: **kapandı**, iki sapmayla. Kullanıcı 8 Aralık 2026'da kapattı (İ-099; KR-035): 06–08 aşamalarının n8n akışları yok, teslim betiği yok. Rapor: `docs/faz-5-kapanis.md`. Kalıcı kurallar: kaba kurgu bilgisayarda FFmpeg ile (S4; KR-033); medya dosyaları depo ve yedek dışında, `%USERPROFILE%\Videos\video-otomasyon\<film>\` altında (`indirilen\`, `kurgu\`). Son rötuşu ve dışa aktarmayı kullanıcı CapCut'ta yapar; dönen dosya 720p ya da −14 LUFS dışındaysa FFmpeg ile ayrı adla düzeltilir, kullanıcının dosyası değiştirilmez. FFmpeg ve Python bu oturumun Bash'inde PATH'te görünmüyor: PowerShell'de PATH makine ve kullanıcı değerinden yenilenerek çağrılır. **Hapşu!** (15 sn; `referanslar/hapsu.md`) bitti: `kurgu\hapsu-final-1080.mp4` (1080×1920, 30 kare/sn, −14,0 LUFS), kalite 88/100, **K3 verildi (İ-098; KR-034)**. Klip 3'te "Çok yaşa, Vosvos!" kullanıcının sesiyle (2. okuma, İ-088, İ-089); müzik yok (İ-090). Dinleme önizlemesi `web/yerel/` altında (git dışı). **Ayrıca sorulacak:** kalite rubriğine kısa ve sözsüz filmler için ek (takım tanımı değişikliği).
- **Faz 6 — Yayın ve öğrenme:** sürüyor (İ-099; KR-036). Çıkış koşulu: bir video yayınlanmış, ölçümleri kayda geçmiş, sonraki videonun brifine en az bir öğrenme notu taşınmış. **Güncel iş: Hapşu! yayın paketi.** Hedef biçim YouTube uzun video ve dikey kısalar (S1; KR-019); Hapşu! dikey kısa olarak yayınlanır. S6: 1. basamak, paketi Claude hazırlar, videoyu kullanıcı kendi hesabından yükler (İ-100; KR-037). Yayın paketi hazır: `referanslar/hapsu.md` "Aşama 09"; kapak `%USERPROFILE%\Videos\video-otomasyon\hapsu\yayin\` altında. **Bekleyen:** kullanıcının yüklemesi ve yayın bağlantısı; platform seçimi; İlayda gerçek bir kişiye dayanıyorsa yayın onayı; ardından 48 saat ve 7 gün ölçümleri, öğrenme notu. Ek işler: "Zıplayan cüce" 10 sn klibi (İ-101…İ-103; `referanslar/ziplayan-cuce.md`), 10 kredi, kullanıcı yeterli buldu; "Cüce boğuşma" 10 sn klibi (İ-104…İ-108; `referanslar/cuce-bogusma.md`), 480p, 5 kredi, Türkçe seslendirmeli, kullanıcı uygun buldu; gerçekçi moda fotoğrafı, üç kare (İ-111…İ-116), `nano_banana_2_1`, 4,5 kredi, kişinin onayı sorusu açık; "Bu işin mucidi bu" uyarlaması (İ-117, İ-118): referans video incelendi (`referanslar/mucit.md`), karakter, görünüm ve müzik kararı bekliyor, üretim yok; oynayan kişi ve davulcu için fotoğraf geldi (İ-120, İ-121); kullanıcının yüzüyle gerçekçi sokak modası karesi (İ-122…İ-125), `nano_banana_2_1`, 1,5 kredi, kullanıcı böyle bıraktı. "Dönen ibre" uyarlaması (İ-128): referans reel incelendi, "Kaç basıyoruz?" senaryosu kullanıcının fikriyle yazıldı (İ-133; `referanslar/donen-ibre.md`), üretim Google Flow'da ücretsiz yapılacak (İ-134, KR-039; tarifler `referanslar/donen-ibre-flow.md`), iş kullanıcının Chrome'undan yürüyor (İ-137): kareler üretildi (0 kredi), storyboard onaylandı (geçiş A, final A; İ-145), klip A ve B Flow'da üretildi ve indirildi (İ-147); ibre bilgisayarda saat yönünde sabit hızla döndürüldü (İ-150); camdan içeri giriş klibi üçüncü denemede tuttu (İ-157); 1. sürüm geçişteki dönüş yapay olduğu için onaylanmadı (İ-158); 2. sürümde 4–5. saniyedeki camdan giriş yapay ve direksiyon yamuk bulundu (İ-161); **3. sürüm kullanıcı tarafından onaylandı (İ-162)**: `%USERPROFILE%\Videos\video-otomasyon\kac-basiyoruz\kurgu\kac-basiyoruz-3-1080.mp4` (16,4 sn, 1080×1920, −14 LUFS); yayın istenmedi; kadran direksiyonun tam arkasında kalır, ön konsol değiştirilmez (İ-142, İ-143), plaka görünür (İ-141); araç kullanıcının gerçek sarı vosvosudur (KR-038), iç ve dış kaydı `referanslar/vosvos-arac.md`, kareleri `%USERPROFILE%\Videos\video-otomasyon\vosvos-arac\` altında. Higgsfield bakiyesi 58,12 (20 Aralık 2026): 10 ve 14–16 Aralık'ta depo kayıtları dışında harcamalar var (ayrıntı İ-123 ve İ-128 bakiye notları); hesap genelinde Aralık harcaması KR-025'teki aylık 600 tavanını aştı, üretimden önce kullanıcıya hatırlatılır.

## Yedekleme

- Yedek kökü `%USERPROFILE%\Yedekler\video-otomasyon` klasörüdür (proje klasörünün ve OneDrive'ın dışında).
  Her yedek tarih damgalı bir klasördür: `proje\` (birebir kopya, `.git` dahil), `hafiza\`,
  `istemler-otomatik.md`, `YEDEK-BILGI.txt`.
- Elle yedek: `powershell -File betikler\yedekle.ps1 -Etiket <kısa-ad>`. Değişiklik yoksa yeni klasör açmaz.
- Otomatik yedek: `.claude/settings.json` içindeki PreCompact kancası. Kanca ayrıca özetleyiciye "istemleri
  kelimesi kelimesine koru" talimatını ve istem günlüğünü iletir.
- Geri yükleme: dosyayı yedekteki `proje\` altından geri kopyala ya da `git log` ile bulup
  `git checkout <commit> -- <yol>` kullan.

## Kullanıcı istemleri (kelimesi kelimesine)

@docs/istemler.md
