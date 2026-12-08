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
| `betikler/onizleme-sunucu.ps1` | Kurulumsuz yerel önizleme sunucusu: yalnızca `docs/`, `web/`, `referanslar/` klasörlerini `localhost:4173` üzerinden sunar |
| `.claude/settings.json` | PreCompact kancası: her sıkıştırmadan önce yedek betiğini çağırır |
| `.claude/launch.json` | Önizleme bölmesinin sunucu tanımı (`onizleme`) |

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
  `referanslar/son-isik-kosu-3.md`. Faz 4'e geçiş onayı verilmedi.
- **Faz 4 — Üretim hattı:** sürüyor (İ-044; KR-023). Tavan video başına 80 ve ayda 600 kredi (KR-025); video modeli `seedance_2_0_mini` 720p (KR-024). Son Işık durduruldu (İ-046): sekiz karesi üretilmişti (8 kredi), K2 verilmedi, klip yok (`referanslar/son-isik-kosu-3.md`). **Güncel üretim: Vosvos** — kullanıcının sarı klasik arabasının animasyon karakteri (İ-047…İ-055; KR-027, KR-028). Kare modeli `nano_banana_2_1` (1,5 kredi/kare; `seedream_5_5` bu karakteri telif gerekçesiyle reddediyor). Onaylı ön, arka, yan kareler ve Higgsfield elementi `vosvos` kayıtlı: `referanslar/vosvos.md`. Vosvos'a 6 kredi harcandı. Kullanıcının kendi karakteri **Uğur Animasyon**: kareleri kullanıcı Gemini'de kredisiz üretti (İ-068), Higgsfield elementi olarak kaydedildi (İ-069): `referanslar/kullanici-karakteri.md`. Saçındaki ve sakalındaki beyazlar silindi, beyazsız kareler elemente bağlandı (İ-075). **Uğur ve İlayda aynı yaşta yetişkinlerdir; bütün videolarda akran olarak kurgulanır (KR-029).** **Videoların tamamında erkek sesi kullanıcının ElevenLabs ses klonudur ("uğur göler 2"; profesyonel klon eğitilince "uğur göler") (KR-030).** Higgsfield'daki yedi deneme (10,5 kredi) onaylanmamıştı (İ-066). İkinci karakter **İlayda Animasyon** da Higgsfield elementi olarak kaydedildi (İ-070, İ-072; kredisiz): `referanslar/ilayda-animasyon.md`. Bakiye 654,85. **Güncel iş:** 15 sn çocuk kısa filmi **Hapşu!** (İ-073): Vosvos, Uğur ve İlayda; brif, senaryo, sahne planı ve iş kimlikleri `referanslar/hapsu.md`; K1 verildi (İ-074); kareler aynı yaş kuralıyla yenilendi (İ-075); K2 verildi, üç klip üretildi (İ-076; filme toplam 25,5 kredi). Kliplerde Vosvos'ta beliren ağız bu film için kabul edildi, yeniden üretim yok (İ-077). Klip 3'teki "Çok yaşa Vosvos!" repliği, tonlaması yanlış bulunduğu için ElevenLabs'te kullanıcının sesiyle ("uğur göler 2", `eleven_v4`) yeniden seslendirildi; "uğur göler" profesyonel klonu eğitilmediği için kullanılamıyor. Arada denenen "Oynak" adı, gülüşmeler ve sona eklenen replik bırakıldı; geçerli karar İ-088: klipte "çok yaşa vosvos" denen yerde klibin kendi repliği yerine bu okuma çalar (1,87 sn), klibin kalan sesi olduğu gibi kalır, fazladan bir şey eklenmez. Seslendirmeye 278 ElevenLabs kredisi gitti. Klibin üzerinde dinleme önizlemesi `web/yerel/` altında (git dışı); kullanıcı 2. okumayı seçti (`4JFcCiE05NQ9wDWlc56w`, İ-089). Birleştirme Faz 5 işidir. Hapşu! müziksiz kalır (İ-090); filmin Faz 4 işi bitti. Faz 4 kapanış raporu hazır, onay bekliyor (İ-091; `docs/faz-4-kapanis.md`). **Bekleyen (genel):** ses (S11), müzik (S5). `web/karakter/` altındaki Three.js taslağı beğenilmedi (İ-050), karakter kaynağı değildir.

- Faz 5 — Kurgu, son rötuş, kalite kontrol: CapCut teslim paketi; K3 onayı.
- Faz 6 — Yayın ve öğrenme: yayın paketi, analiz, arşiv.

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
