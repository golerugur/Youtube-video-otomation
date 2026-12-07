# Araç durumu

Son güncelleme: 7 Aralık 2026 (Faz 0). Bu dosya araç bağlantılarının, gereken kimlik bilgilerinin, kurulum
izinlerinin ve depo incelemesinin kaydıdır. Plan sayfasındaki 10 ve 11 numaralı bölümlerin kaynağıdır.
Gizli bilgi içermez; anahtar, token ve şifre yalnızca n8n Credentials ekranına girilir.

## Bağlantı durumu

| Araç | Claude Code oturumu | n8n tarafı | Not |
|---|---|---|---|
| n8n | Bağlı (MCP) | n8n Cloud 3.4.4, örnek boş | Plan katmanı bilinmiyor (S2) |
| Claude API | Yok | Kimlik yok | Anthropic Console hesabı ve API anahtarı gerekir (S3) |
| Higgsfield | Bağlı (MCP) | MCP Client + oturum (kullanıcı açar) | Plus, 707,85 kredi; model onayı bekliyor |
| ElevenLabs | Bağlı (MCP) | API anahtarı (kullanıcı girer) | Creator, yaklaşık 130 bin kredi |
| Suno AI | Bağlayıcı yok | Yok | Herkese açık API yok; resmî MCP `https://api.suno.com/mcp` |
| Notion | Bağlı (MCP) | Notion yetkilendirmesi (kullanıcı) | Üç veritabanı Faz 1'de |
| CapCut | Yok | Yok | API yok; masaüstü 9.9.7 kurulu, elle rötuş |
| VS Code | Kurulu | - | |
| git | Kurulu (2.56) | - | Yerel depo, uzak depo yok |
| GitHub | Bağlayıcı yok, CLI kurulu değil | Kimlik yok | Faz 1: CLI kurulumu ve kullanıcı oturumu |
| Google Drive | Bağlı | Kimlik yok | Faz 1'de eklenir |
| Gmail, Google Sheets | Bağlı | Kimlik var | Onay e-postaları |
| YouTube, Instagram, TikTok | - | - | Faz 6 |

## Yerel ortam (6 Aralık 2026'da doğrulandı)

Kurulu: git 2.56, VS Code, winget, CapCut 9.9.7, Blender 5.3, Chrome 158, Edge 158.
Kurulu değil: Node.js/npm, Python, uv, FFmpeg, yt-dlp, Deno, GitHub CLI, Docker.

## Kurulum izinleri (onay bekliyor)

Boyutlar winget kayıtlarından okundu; hiçbir şey indirilmedi.

| Program | winget kimliği | Kaynak | Boyut | Ne için | İzin |
|---|---|---|---|---|---|
| Node.js LTS 26.14.0 | `OpenJS.NodeJS.LTS` | nodejs.org | 34,8 MB | taste-skill, kodla üretilen görseller | bekliyor |
| GitHub CLI 2.106.1 | `GitHub.cli` | github.com/cli/cli | 14,9 MB | Depo ve oturum | bekliyor |
| FFmpeg Essentials 9.0.2 | `Gyan.FFmpeg.Essentials` | github.com/GyanD/codexffmpeg | 109,5 MB | Video analizi ve çevirme | bekliyor |
| Python 3.12.10 | `Python.Python.3.12` | python.org | 25,7 MB | claude-video | bekliyor |
| yt-dlp 2026.12.06 | `yt-dlp.yt-dlp` | github.com/yt-dlp/yt-dlp | 22,5 MB | Referans video indirme | bekliyor |
| Deno 2.9.8 | `DenoLand.Deno` | github.com/denoland/deno | 40,9 MB | claude-video yerel motoru | bekliyor |
| uv 0.13.13 | `astral-sh.uv` | github.com/astral-sh/uv | 15,0 MB | Yalnızca Blender bağlantısı kurulursa | bekliyor |

Toplam 263,3 MB. Öneri: ilk altısı (248,3 MB); uv, Blender bağlantısı kararına bırakılır. Boyutlar indirme
boyutudur; diskte kapladıkları yer daha büyüktür. Kurulumdan sonra indirilen ek paketler için ayrıca izin istenir.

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

## Skiller

| Skill | Durum | Gereksinim | Not |
|---|---|---|---|
| caveman | Pazaryeri kayıtlı, kurulu değil | Yok | Kısa yanıt tarzı; skill aramaz |
| taste-skill | Pazaryeri kayıtlı, kurulu değil | Node.js 22+ | Pazarlama siteleri için; panelde ilkeleri kullanılır |
| claude-video | Pazaryeri kayıtlı, kurulu değil | Python, FFmpeg, yt-dlp, Deno | YouTube'da çalışır; Instagram ve TikTok sınanmadı |
