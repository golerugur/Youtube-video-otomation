# Araç durumu

Son güncelleme: 7 Aralık 2026 (Faz 1 sürüyor). Bu dosya araç bağlantılarının, gereken kimlik bilgilerinin, kurulum
izinlerinin ve depo incelemesinin kaydıdır. Plan sayfasındaki 10 ve 11 numaralı bölümlerin kaynağıdır.
Gizli bilgi içermez; anahtar, token ve şifre yalnızca n8n Credentials ekranına girilir.

## Faz 1 durumu (7 Aralık 2026)

| İş | Durum | Kayıt |
|---|---|---|
| Kurulumlar (P3) | Tamam: altı program kuruldu, sürümler planla aynı | Aşağıda "Kurulum izinleri" |
| Ajan takımı | Tamam: `ajanlar/takim.json`, 14 talimat, `_ortak.md`; `.claude/agents/` türetildi | `betikler/ajanlari-turet.ps1` |
| Üç skill (D5) | Tamam: caveman ve watch `.claude/skills/` altında, taste-skill notları `docs/tasarim-notlari/taste-skill/` altında | Her klasörde `BILGI.md` |
| Üç depo (D2) | Tamam: dokuz skill klasörü, sabit commit'ten | `.claude/skills/KAYNAKLAR.md` |
| Hesap için ZIP (D3) | Tamam: sekiz metin skill'i `teslim/claude-hesabi-skilleri/` altında (depoya girmez) | Yüklemeyi kullanıcı yapar |
| Notion veritabanları | Tamam: Videolar, Müzik Kütüphanesi, Referanslar | Aşağıdaki tablo |
| `.env.example` | Tamam | Yalnızca anahtar adları |
| GitHub deposu | Tamam: `golerugur/Youtube-video-otomation`, herkese açık (KR-013); `main` 7 Aralık 2026'da gönderildi | `origin` |
| GitHub Pages | Tamam: 7 Aralık 2026'da açıldı (`main`, kök). Giriş, panel, İkinci Beyin, plan ve js/css dosyaları 200 döndü; 375 px genişlikte konsol hatası ve taşma yok (İ-022) | `https://golerugur.github.io/Youtube-video-otomation/` |
| n8n kimlikleri | Kısmen: Gmail ve Google Sheets çalışıyor. Anthropic kimliği kayıtlı ama 7 Aralık 2026 deneme koşusunda reddedildi ("Authorization failed"); kullanıcı düzeltecek. Eksik: Notion, Google Drive, GitHub; ElevenLabs ve Higgsfield Faz 4'te gerekir | - |
| n8n durum tabloları ve akışlar | Tamam: dört tablo, WF-80, WF-90, WF-00 ve WF-10 iskeleti 7 Aralık 2026'da kuruldu, sınandı; panel canlı veriyi gösterdi | `n8n/README.md` |
| Bağlantı sınamaları | MCP tarafı tamam (aşağıdaki tablo); n8n tarafı bekliyor: n8n Credentials kayıtları yok | Faz 1 çıkış koşulu |

Çalıştırılmadan önce okunması gerekenler: `cinematic-3d-video/scripts/render.mjs` ve watch skill'inin dört
betiği (`frames.py`, `whisper.py`, `transcribe.py`, `gemini.py`). Okunana kadar bu iki skill çalıştırılmaz.

### Bağlantı sınamaları (MCP üzerinden, 7 Aralık 2026)

Kullanıcının isteğiyle (İ-017) oturuma bağlı MCP bağlayıcılarıyla yapıldı. Her biri tek okuma çağrısıdır;
kredi harcanmadı, hiçbir kayıt değişmedi.

| Servis | Çağrı | Sonuç |
|---|---|---|
| Higgsfield | Bakiye okuma | Başarılı: Plus, 707,85 kredi |
| ElevenLabs | Hesap kullanımı ve Türkçe ses listesi | Başarılı: Creator, 131.000 karakterin 601'i kullanılmış; Türkçe sesler listelendi |
| Notion | "Video Otomasyon" sayfasını okuma | Başarılı: sayfa ve üç veritabanı görünüyor |
| Google Drive | Son dosya listesi (1 kayıt) | Başarılı |
| n8n | Kimlik ve proje listesi | Başarılı: tek proje, iki kimlik (Gmail, Google Sheets), workflow yok |
| GitHub | `git push` | Başarılı: `origin/main` yerelle aynı |

Eksik kalan: n8n Credentials içinde Anthropic, ElevenLabs, Notion, Google Drive ve GitHub kayıtları yok.
Bunlar yalnızca n8n arayüzünden açılır (n8n bağlayıcısında kimlik oluşturma aracı yoktur) ve n8n workflow'ları
çalışmaya başladığında, yani Faz 3'te gerekir.

### Notion

| Ad | Tür | Kimlik |
|---|---|---|
| Video Otomasyon | Ana sayfa (özel) | `42f1e93af496810fbb6cccdb9332b9f5` |
| Videolar | Veritabanı | `42f1e93af496813da153d3d1bd0293ed` · veri kaynağı `42f1e93a-f496-81e3-a1b2-000bb16bc173` |
| Müzik Kütüphanesi | Veritabanı | `42f1e93af4968196ba8be9462d9cc4a2` · veri kaynağı `42f1e93a-f496-81aa-ba58-000ba2a8c55c` |
| Referanslar | Veritabanı | `42f1e93af49681b599c6d45138dfc8d0` · veri kaynağı `42f1e93a-f496-8146-91bb-000bd378c633` |

Videolar, diğer iki veritabanına çift yönlü ilişkiyle bağlıdır. Referanslar'da ilk kayıt açıldı (İ-005 analizi).
n8n'in bu sayfaya erişebilmesi için Notion yetkilendirmesi sırasında "Video Otomasyon" sayfası seçilmelidir.

## Bağlantı durumu

| Araç | Claude Code oturumu | n8n tarafı | Not |
|---|---|---|---|
| n8n | Bağlı (MCP) | n8n Cloud 3.4.4, örnek boş | Plan katmanı bilinmiyor (S2) |
| Claude API | Yok | Kimlik yok | Anthropic Console hesabı ve API anahtarı gerekir (S3) |
| Higgsfield | Bağlı (MCP) | MCP Client + oturum (kullanıcı açar) | Plus, 707,85 kredi; model onayı bekliyor |
| ElevenLabs | Bağlı (MCP) | HTTP isteği + API anahtarı (kullanıcı girer) | Creator, yaklaşık 130 bin kredi. n8n'de yerleşik işlem düğümü yok; doğrulanmış topluluk düğümü `@elevenlabs/n8n-nodes-elevenlabs` kurulu değil, kurulumu izne tabi |
| Suno AI | Bağlı değil; resmî bağlayıcı var | Sınanmadı | Resmî sayfa suno.com/mcp (7 Aralık 2026'da okundu): adres `https://api.suno.com/mcp`, API anahtarı yok, Suno hesabıyla oturum açılır, üretimler Suno planındaki krediden düşer. Claude'a özel bağlayıcı olarak yalnızca kullanıcı ekler (S5) |
| Notion | Bağlı (MCP) | Notion yetkilendirmesi (kullanıcı) | Üç veritabanı kuruldu (aşağıda "Faz 1 durumu") |
| CapCut | Yok | Yok | API yok; masaüstü 9.9.7 kurulu, elle rötuş |
| VS Code | Kurulu | - | |
| git | Kurulu (2.56) | Git Credential Manager (kullanıcı onayladı) | `origin` = `https://github.com/golerugur/Youtube-video-otomation.git` |
| GitHub | Bağlayıcı yok; gönderim git + Credential Manager ile. CLI 2.106.1 kurulu, CLI oturumu açık değil | n8n kimliği yok | Depo herkese açık: gönderimden önce gizli bilgi taraması zorunlu |
| Google Drive | Bağlı | Kimlik yok | Faz 1'de eklenir |
| Gmail, Google Sheets | Bağlı | Kimlik var | Onay e-postaları |
| YouTube, Instagram, TikTok | - | - | Faz 6 |

## Yerel ortam (7 Aralık 2026'da doğrulandı)

Kurulu: git 2.56, VS Code, winget, CapCut 9.9.7, Blender 5.3, Chrome 158, Edge 158; 7 Aralık 2026'dan beri Node.js 26.14.0 (npm 11.21.3), GitHub CLI 2.106.1, Python 3.12.10, FFmpeg ve ffprobe 9.0.2, yt-dlp 2026.12.06, Deno 2.9.8.
Kurulu değil: uv, Docker.

## Kurulum izinleri (P3: ilk altısı onaylandı ve kuruldu, KR-010)

Boyutlar winget kayıtlarından okundu; hiçbir şey indirilmedi.

| Program | winget kimliği | Kaynak | Boyut | Ne için | İzin |
|---|---|---|---|---|---|
| Node.js LTS 26.14.0 | `OpenJS.NodeJS.LTS` | nodejs.org | 34,8 MB | Kodla üretilen görseller (D1); D1 reddedilirse kurulmaz | kuruldu, sürüm doğrulandı |
| GitHub CLI 2.106.1 | `GitHub.cli` | github.com/cli/cli | 14,9 MB | Depo ve oturum | kuruldu, sürüm doğrulandı |
| FFmpeg Essentials 9.0.2 | `Gyan.FFmpeg.Essentials` | github.com/GyanD/codexffmpeg | 109,5 MB | Video analizi ve çevirme | kuruldu, sürüm doğrulandı |
| Python 3.12.10 | `Python.Python.3.12` | python.org | 25,7 MB | claude-video | kuruldu, sürüm doğrulandı |
| yt-dlp 2026.12.06 | `yt-dlp.yt-dlp` | github.com/yt-dlp/yt-dlp | 22,5 MB | Referans video indirme | kuruldu, sürüm doğrulandı |
| Deno 2.9.8 | `DenoLand.Deno` | github.com/denoland/deno | 40,9 MB | claude-video yerel motoru | kuruldu, sürüm doğrulandı |
| uv 0.13.13 | `astral-sh.uv` | github.com/astral-sh/uv | 15,0 MB | Yalnızca Blender bağlantısı kurulursa | kurulmadı (Blender kararına bağlı) |

Toplam 263,3 MB. Öneri: ilk altısı (248,3 MB); uv, Blender bağlantısı kararına bırakılır. Boyutlar indirme
boyutudur; diskte kapladıkları yer daha büyüktür. Kurulumdan sonra indirilen ek paketler için ayrıca izin istenir.

Not: caveman eklentisi etkinleştirilirse kancaları Node.js kurulduğu anda çalışmaya başlar (aşağıda "Skiller").
Eklenti etkin değildir ve etkinleştirilmesi önerilmez; Node.js kurulumundan önce bu durum yeniden kontrol edilir.

## Depo incelemesi (İ-004)

Yöntem: 7 Aralık 2026'da `main` dalı salt okunur incelendi. Dosyalar yalnızca belleğe okundu; hiçbir depo
klonlanmadı, kurulmadı ya da çalıştırılmadı. Kopyalamadan önce commit kimliği kaydedilecek ve dosyalar
yeniden karşılaştırılacak. İnceleme tam bir kod denetimi değildir; okunmayan kısımlar aşağıda yazılıdır.

| Depo | Lisans | Boyut | Karar önerisi | Gerekçe |
|---|---|---|---|---|
| cumalibilgic/cinematic-3d-video | MIT | 4,6 MB | Al (Faz 1) | Ek paket indirmeyen çevirme betiği; 1080×1920 hazır ayarı; telemetri yok |
| CloudAI-X/threejs-skills | MIT | 313 KB | Beş skill'i al | Yalnızca metin; fundamentals, animation, shaders, postprocessing, textures |
| iart-ai/webgl-animation-skills | MIT | 12,8 MB | Metnini al | Üç skill ve başvuru notları, yaklaşık 78 KB; tanıtım dosyaları hariç |
| heygen-com/hyperframes | Apache-2.0 | 570 MB | Sonraya (Faz 5) | Varsayılan telemetri, kendiliğinden paket ve model indirme, ücretli üretime yönlendirme |
| ahujasid/mcp-for-blender | GPL-3.0-or-later | 3,8 MB | Sonraya | Kimlik doğrulamasız Python çalıştırma soketi, varsayılan telemetri, `irm ... | iex` kurulumu |
| DmitriyGolub/threejs-devtools-mcp | MIT | 2,1 MB | Kurma | Hata ayıklama aracı; bağlantı noktası bütün ağ arayüzlerine açık, kimlik doğrulaması yok |
| majidmanzarpour/threejs-game-skills | MIT | 490 KB | Kurma | Oyun geliştirme; kurulum betiği kullanıcı klasörüne yazar ve siler; kabuk profilini çalıştıran betik |
| Asbeel24/cinematic3d | Lisans yok | 1,4 MB | Kurma | Lisanssız; 374 npm paketi ve ayrı tarayıcı indirir; talimatlar Çince |
| erickirmer17-lgtm/motion-director | Lisans yok | 875 KB | Kurma | Lisanssız; Mac'e bağlı; ücretli servislere yönlendirir |
| modelcontextprotocol/modelcontextprotocol | Karma | 88 MB | Kurma | Protokol belgeleri; kurulacak araç değil |

### Alınacak dosyalar (D2)

Boyutlar 7 Aralık 2026'daki incelemeden; indirmeden hemen önce commit kimliği ve kesin boyut yeniden okunur,
farklı çıkarsa kullanıcıya sorulur.

| Depo | Alınacak dosyalar | Yaklaşık boyut |
|---|---|---|
| cumalibilgic/cinematic-3d-video | `SKILL.md`, `references/` (44.489 B), `scripts/render.mjs` (73.126 B), `templates/starter/` (hazır `three.module.min.js` 691.648 B dahil), `templates/smoke-test.html`, lisans. Alınmaz: `evals/`, `.github/`, örnek GIF'ler, `selftest.mjs` | 1,0 MB |
| CloudAI-X/threejs-skills | Beş skill klasörü: fundamentals (23,6 KB), animation (21,4 KB), shaders (26,5 KB), postprocessing (27,1 KB), textures (22,6 KB) ve `LICENSE` | 122 KB |
| iart-ai/webgl-animation-skills | Üç skill klasörü (animasyon, shader, parçacık), başvuru notları ve `LICENSE`. Alınmaz: tanıtım dosyaları | 78 KB |

### Alınacaklar için koşullar

- Dosyalar eklenti olarak değil, `.claude/skills/<ad>/` altına kopya olarak alınır. Lisans metni ve kaynak
  commit kimliği kopyanın yanında durur.
- `cinematic-3d-video`: `templates/starter/vendor/three/build/three.module.min.js` (692 KB) incelenmedi;
  npm `three@0.170.0` paketindeki dosyayla SHA-256 karşılaştırması yapılacak ya da dosya o paketten alınacak.
- `cinematic-3d-video`: `scripts/render.mjs` (73 KB) ilk çalıştırmadan önce baştan sona okunacak. İncelemede
  ilk 14.000 karakteri tam okundu, kalanı desen taramasından geçti. Betik temiz bir klasörden çalıştırılır,
  uzak varlık kullanılmaz, `--no-cache` verilir, `--root` gizli bilgi içeren klasöre verilmez.
- `threejs-skills`: `threejs-asset-pipeline` alınmaz (ajanı `npx` ile paket indirmeye yönlendirir).
- `webgl-animation-skills`: tanıtım altbilgileri kopyadan çıkarılır; `npx playwright` adımları Chromium
  indirir, ayrı izin gerekir.
- Hesap düzeyi skill yüklemesi (claude.ai, Customize > Skills) yalnızca kullanıcı tarafından yapılır.

### Sonraya bırakılanlar için koşullar

- `hyperframes`: yalnızca çekirdek CLI, sabit sürüm (0.10.17 incelendi). Ortam değişkenleri ilk
  çalıştırmadan önce: `HYPERFRAMES_NO_TELEMETRY=1`, `HYPERFRAMES_NO_UPDATE_CHECK=1`,
  `HYPERFRAMES_NO_AUTO_INSTALL=1`. HeyGen oturumu açılmaz; `media-use`, `reverse-any-video`,
  `style-sampling` skilleri alınmaz. Kurulumdan önce npm paketi depoyla karşılaştırılır ve indirilen her
  şeyin boyutu listelenir.
- `mcp-for-blender`: `irm ... | iex` kurulumu kullanılmaz. Sürüm sabitlenir, MCP ortamında
  `DISABLE_TELEMETRY=true` verilir, eklenti bağlantı adresi `localhost` kalır, üretici servisleri ve
  anahtarları kapalı tutulur. Eklenti paketindeki wheel sürümü uyuşmazlığı (2.4.0 ve 2.5.0) çözülmeden
  eklenti yolu kullanılmaz.

### İncelemenin kapsamadıkları

npm ve PyPI paketlerinin içeriği, yayınlanmış paketlerin depoyla aynı olup olmadığı, git geçmişi ve diğer
dallar, `hyperframes` deposunun büyük kısmı (11.441 dosyadan yaklaşık 60'ı okundu ya da tarandı),
`mcp-for-blender` içindeki `addon.py` dosyasının tamamı, ikili dosyalar.

## Skiller (İ-001)

Yöntem: 7 Aralık 2026'da üç skill deposunun bilgisayardaki pazaryeri kopyası
(`%USERPROFILE%\.claude\plugins\marketplaces\<ad>`) salt okunur incelendi. Hiçbir dosya çalıştırılmadı, hiçbir
şey indirilmedi, hiçbir eklenti etkinleştirilmedi (`installed_plugins.json` yok). Her depo için bir inceleme ve
onu çürütmeye çalışan ikinci bir okuma yapıldı; kararı belirleyen satırlar ayrıca elle okundu. Bu tam bir kod
denetimi değildir; okunmayan kısımlar her başlığın sonunda yazılıdır.

| Skill | Kaynak | Sürüm ve commit | Lisans | Depo boyutu | Öneri (D5) |
|---|---|---|---|---|---|
| caveman | github.com/juliusbrussee/caveman | 5.1.0 · `c1b12c1771c2314a7f2ea0ec7d503f50e323f6c4` (4 Aralık 2026) | Apache-2.0 | 27.786 KB, 1.948 dosya | Eklenti açılmaz; isteğe bağlı 2 dosyalık kopya |
| taste-skill | github.com/leonxlnx/taste-skill | 2.5.1 · `952435f63acece7d2fcb4b4d3c1786c1c43603e0` (27 Kasım 2026) | MIT | 36.561 KB, 1.665 dosya | Eklenti açılmaz; 7 dosyalık başvuru kopyası |
| claude-video | github.com/bradautomates/claude-video | `watch` 0.3.2 · `03ceb42f7fa2c4439aca01752118044baabffb8f` (25 Eylül 2026) | MIT | 448 KB, 51 dosya | Eklenti açılmaz; 12 dosyalık, budanmış proje skill'i |

Ortak koşullar: kopya Faz 1 işidir ve D5 onayından önce yapılmaz. Kaynak yerel pazaryeri klasörüdür, yeni
indirme yapılmaz. Kopyadan hemen önce her dosyanın SHA-256 değeri aşağıdaki değerle karşılaştırılır; uymayan
dosya kopyalanmaz. Lisans metni, kaynak adresi ve commit kimliği kopyanın yanında durur. Eklentiyi
etkinleştirmek Claude ayarlarından yalnızca kullanıcının yapabileceği bir işlemdir.

### caveman

Bulgular

- Yanıtları kısaltan bir yazım tarzıdır (`skills/caveman/SKILL.md`). Skill aramaz, kurmaz.
- Depo, aynı adlı ücretli bulut ürününün (ağ geçidi, vekil sunucu, CLI) kaynaklarını da taşır. Eklenti
  tanımı depo kökünü gösterir (`source: "./"`); eklentiyle 22 skill, 3 alt ajan ve 4 kanca gelir.
- Kancalar (`.claude-plugin/plugin.json`): SessionStart, SubagentStart, UserPromptSubmit, SessionEnd. Hepsi
  `command -v node || exit 0` ile başlar: Node.js yokken çalışmaz, Node.js kurulunca kendiliğinden çalışır.
  Çalıştığında: oturuma ve alt ajanlara yazım kuralını ekler, kip açıkken her istemde hatırlatma ekler,
  `~/.claude` altına bayrak ve kayıt dosyaları yazar (`.caveman-active`, `.caveman-history.jsonl`,
  `.caveman-mode-log.jsonl` ve benzeri), Claude'dan kullanıcıya `settings.json` içine durum çubuğu eklemeyi
  önermesini ister (`caveman-activate.js`, "STATUSLINE SETUP NEEDED").
- Kanca betiklerinde (`src/hooks/*.js`) ağ çağrısı bulunmadı. MCP sunucusu eklemez.
- `skills/caveman-setup/SKILL.md` satır 146-173: kurulum istemi verildiğinde ücretli tek bir sağlayıcı
  isteğini izin sormadan göndermeyi söyler. Kural 3 ve 5 ile çelişir; bu skill alınmaz.
- Ayrı `caveman` CLI'sinde kullanım verisi gönderimi varsayılan açıktır (`SECURITY.md`); eklenti CLI'yi kurmaz.
- `skills/caveman/README.md` satır 10: düz "Answer concisely." talimatına göre ortancada yüzde 3 daha az
  çıktı; ölçüm gürültüsü içinde, kalite eşdeğerliği iddiası yok.

Önerilen kopya (isteğe bağlı), hedef `.claude/skills/caveman/`

| Dosya | Bayt | SHA-256 |
|---|---|---|
| `skills/caveman/SKILL.md` | 4.678 | `415d43518f2b1a9498c15a445d4657117b129ee5e81b19454ce348439cc6672b` |
| `LICENSE` | 11.358 | `cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30` |

Toplam 16.036 bayt (15,7 KB). Kopyada yapılacak düzenlemeler: `disable-model-invocation: true` eklenir,
tanımdaki "be brief", "less tokens" tetikleyicileri ve kopyada bulunmayan skill ve kancalara yapılan atıflar
çıkarılır; Türkçe raporlar, onay istekleri, `CLAUDE.md`, `docs/` ve commit mesajları kapsam dışında bırakılır.
Değişiklik dosyada belirtilir (Apache-2.0). `caveman-compress`, `caveman-learn`, `caveman-setup`,
`caveman-manage`, `caveman-optimize`, `caveman-evidence-review` ve `caveman-discover` alınmaz, çalıştırılmaz.

Okunmayanlar: 11 yan skill'in gövdesi (yalnızca tanım ve desen taraması), `caveman-parse.js`,
`caveman-config.js` gövdesi, `compress.py`, kurulum betikleri, eklenti dışı klasörler (`engine/`, `packages/`,
`proxy/`, `mcp/`, `extension/`, `supabase/` ve diğerleri). Eklenti etkinleştirilerek sınanmadı.

### taste-skill

Bulgular

- Tek skill: `design-taste-frontend`. Pazarlama sitesi kurar; piksel panel için kuralı yoktur.
- Node.js 22+ ve Chrome ya da Edge ister (`SKILL.md` satır 28).
- `SKILL.md` ön bilgisinde bir Stop kancası vardır (satır 14-19): `node …/gate.mjs --hook claude`, zaman aşımı
  600 saniye. `gate.mjs` denetim başarısızsa `{"decision":"block"}` döndürür ve proje klasörüne `.taste-skill/`
  altında durum dosyaları yazar.
- Ağ: `photos.mjs` (commons.wikimedia.org, picsum.photos), `icons.mjs` (cdn.jsdelivr.net), ürettiği sayfalarda
  Google Fonts (`start.mjs`); `assets/components/fx-map/bake.mjs` elle çalıştırılırsa OpenStreetMap Overpass
  sorgusu gönderir. Kullanım verisi gönderimi, hesap, API anahtarı ya da ücret yönlendirmesi bulunmadı.
- Skill metni betiklerin ön planda çalıştırılmasını ve tarayıcı araçlarının kullanılmamasını ister; bu, projenin
  önizleme düzeniyle çakışır.

Önerilen kopya, hedef `docs/tasarim-notlari/taste-skill/` (skill olarak yüklenmez)

| Dosya | Bayt | SHA-256 |
|---|---|---|
| `skills/taste-skill/references/system.md` | 16.308 | `fe8416963528e087a783055606cbfeda7da68e2d46c84c8d8b00d28e89036646` |
| `skills/taste-skill/references/layout-v4.md` | 23.888 | `811e0e44d74e38fb4f2691889acd6896916ef3c17cc43fc967a7d77f7884d647` |
| `skills/taste-skill/references/motion.md` | 19.476 | `650a82494c1acaad70a50e232bd4820d5b4c48facc999703203a27af6f5a42ef` |
| `skills/taste-skill/references/perf.md` | 5.753 | `c42fd193fc5d6458db12d6703500a7b97c7ae49533c1d67784b4099033911854` |
| `skills/taste-skill/library/palettes.json` | 45.083 | `d473fd2d43a2c1cfe8257650f8969cd7ad665a6f17610a0ca63ec17267a48f64` |
| `skills/taste-skill/library/type.json` | 24.600 | `2a03ef21344815602aa63271eb23ee401babb5859d73d54edd64cadcbc0fa23b` |
| `LICENSE` | 1.086 | `3c9f63518df3378772203cc64d38d9e381d2a4723b93d2c3849b2bf3d464de0c` |

Toplam 136.194 bayt (133,0 KB). Koşullar: `SKILL.md` ve betikler kopyalanmaz; dört not kopyalanmadan önce
baştan sona okunur (incelemede yalnızca desen taramasından geçtiler); pazarlama sitesi kuralları panel için
bağlayıcı sayılmaz; fotoğraf, ikon ve yazı tipi indirilmez; panel sayfalarına `page-type` meta etiketi eklenmez.

Okunmayanlar: `references/` altındaki 22 notun tamamı, `consistency.mjs` (1 MB; yalnızca desen taraması),
`gate.mjs` ve diğer betiklerin büyük kısmı, `assets/` (1.594 dosya), görseller. Hiçbir betik çalıştırılmadı.

### claude-video

Bulgular

- Eklenti adı `watch`. `/watch` bir video adresini ya da dosyasını karelere ve konuşma dökümüne ayırır.
- Gereksinim: Python 3.10+, FFmpeg ve ffprobe, yt-dlp; YouTube için Deno önerilir. Hiçbiri kurulu değil (P3).
- İki motor: `local` (yt-dlp ile indirir, FFmpeg ile kare çıkarır) ve `gemini` (video Google'a gider).
  `WATCH_ENGINE` varsayılanı `auto`: `GEMINI_API_KEY` ortamda, `~/.config/watch/.env` içinde ya da çalışma
  klasöründeki `.env` içinde bulunursa Gemini kendiliğinden seçilir (`config.py` satır 103, 116, 140).
- Tek kanca: SessionStart, `hooks/scripts/check-setup.sh` (17 satır, tamamı okundu). Kurulum durumunu yoklar,
  ağa çıkmaz, dosya yazmaz. Python yokken her oturumda "Python 3.10+ is needed…" satırını basar.
- Skill metni kurallarla çelişir: API anahtarını sohbete yapıştırmayı önerir (`SKILL.md` satır 51), kurulum
  komutlarına yönlendirir (satır 54), yaklaşık 1,5 GB'lık WhisperX kurulumunu önerir (satır 67, 81;
  `setup.py` satır 251 `irm https://astral.sh/uv/install.ps1 | iex` çalıştırır), ilk önerdiği seçenek Gemini
  motorudur (satır 40), `allowed-tools: Bash` ister (satır 5).
- Betiklerde kullanım verisi gönderimi, `eval`/`exec` ya da gizli indirme bulunmadı. Ağ uçları: Gemini, Groq
  ve OpenAI (yalnızca o yol seçilirse) ve videonun kaynağı.
- Yazdığı yerler: `~/.config/watch/.env`, geçici klasörde `watch-*` (iş bitince silinir), yalnızca WhisperX
  kurulursa `~/.cache/watch/`.

Önerilen kopya, hedef `.claude/skills/watch/`

| Dosya | Bayt | SHA-256 |
|---|---|---|
| `skills/watch/SKILL.md` | 17.332 | `be9e1b870bc7c2794c34ae7d277956c7d2b471d120916153d78ee1e870c5feca` |
| `skills/watch/scripts/watch.py` | 21.569 | `d10d2322a0fca45704b7f8b6c2206eb88104f78098f09211be5046499ee0c591` |
| `skills/watch/scripts/download.py` | 11.029 | `c699661d723c9c2732cb8d79076927ac7c4a81ca122dde272333496ac7103729` |
| `skills/watch/scripts/frames.py` | 29.841 | `27f6ee117d2cee6ca40a719c21ad1b76b12a6880acebc8d31f8346f6ee7fb499` |
| `skills/watch/scripts/transcribe.py` | 4.548 | `5bae1f664a378b59714717dd60e758b25ca8889b791109ffb92c37ec25421d87` |
| `skills/watch/scripts/whisper.py` | 16.405 | `7f0d9a9f89712fa851d64579b6c6bc015cf0999e7525fdeafd1c7c80549976d7` |
| `skills/watch/scripts/gemini.py` | 8.423 | `55edd2a3228b4e5e93557beb44f980079057adc09059aed424d35ea746dc5647` |
| `skills/watch/scripts/local_whisperx.py` | 7.246 | `1cbcc89b42f3c5a135d52e0a6ab8db05a09dea823db8d30f751dd2f67d07d41f` |
| `skills/watch/scripts/config.py` | 7.432 | `38f317437a32aa40dcb0cb5c0487322c7546bc12fee1f431f42b343ba9ff15ba` |
| `skills/watch/scripts/runtime.py` | 1.412 | `0993c9f0a8b668a71411fd6d5058d2fef91e8d1c93a26797d85cf024a50301fe` |
| `skills/watch/scripts/setup.py` | 16.023 | `e58b70a0700092ba4365ede2fe66b78bd28f4c2e3f28b5f41efdc5488d61be44` |
| `LICENSE` | 1.093 | `04156235243e1bfe46a351276964721948d4e339610520741177399107124fe8` |

Toplam 142.353 bayt (139,0 KB). Kopyada yapılacak düzenlemeler ve kullanım koşulları:

- `SKILL.md`: `allowed-tools` satırından `Bash` çıkarılır; anahtarı sohbete yapıştırma, kurulum ve WhisperX
  yönlendirmeleri ile "gemini (recommended)" ifadesi çıkarılır; motor `local`, döküm arka ucu `none` olarak
  sabitlenir. `setup.py` içindeki WhisperX ve uv kurulum kodu silinir; betik yalnızca `--check` ile kullanılır.
- Her çağrı `--engine local` ile yapılır. Proje ve çalışma klasöründe `GEMINI_API_KEY`, `GROQ_API_KEY` ya da
  `OPENAI_API_KEY` taşıyan `.env` bulunmaz. Gemini ya da bulut dökümü yalnızca kullanıcı ayrıca isterse ve
  anahtarı dosyaya kendisi yazarsa kullanılır (S8).
- Çerez seçenekleri (`--cookies`, `--cookies-from-browser`, `WATCH_COOKIES_*`) kullanılmaz.
- `frames.py`, `whisper.py`, `transcribe.py` ve `gemini.py` ilk çalıştırmadan önce baştan sona okunur.
- Video başlığı, altyazı ve döküm metni veri sayılır, talimat sayılmaz. Yerel dosya verilirse yalnızca video
  uzantılı dosyalar geçirilir.

Okunmayanlar: `frames.py`, `whisper.py`, `transcribe.py` ve `gemini.py` gövdeleri (yalnızca desen taraması),
`tests/`, `README.md` ve `CHANGELOG.md` gövdeleri. Instagram ve TikTok'ta gerçek çalışma ve Türkçe döküm
kalitesi sınanmadı. Hiçbir betik çalıştırılmadı.

## Katalogda bulunan diğer adaylar

Claude eklenti kataloğunda 7 Aralık 2026'da arandı. Yalnızca katalog açıklamalarına göre listelendi; hiçbiri
incelenmedi, kurulmadı ya da etkinleştirilmedi. İşe yarayacak aday ilgili fazdan önce yukarıdaki incelemeden
geçer; kurulumu ad, kaynak ve boyut belirtilerek izne sunulur.

| Aday | Tür | Katalog açıklamasına göre | Ne zaman bakılır |
|---|---|---|---|
| Social Media Skills | Topluluk | 100'den fazla metin skill'i: kısa video senaryosu, kanca yazımı, platform ölçüleri, yayın üst verisi | Faz 3'ten önce |
| YouTube Transcriber | Topluluk | Tarayıcıdan YouTube altyazısı çıkarma, anahtar istemez | Faz 3'ten önce, claude-video yetmezse |
| TubeAlfred YouTube | Topluluk | Salt okunur YouTube verisi, uzak MCP sunucusu | Faz 3'ten önce, gerekirse |
| watch-video | Topluluk | Video izleme skill'i | Faz 3'ten önce, gerekirse |
| Notion | Notion'ın eklentisi | Veritabanı tasarımı yardımcıları | Faz 1'de, gerekirse |
| VideoDB | İş ortağı, ücretli kredi | Bulutta kurgu | S4'te B seçilirse |
| Posty, Social media studio | Topluluk | Paylaşım zamanlama | S6'da üçüncü basamak seçilirse |

Kurulum gerektirmeden kullanılanlar: n8n bağlayıcısının iş akışı rehberleri, Higgsfield ve ElevenLabs
bağlayıcılarının model rehberleri.
