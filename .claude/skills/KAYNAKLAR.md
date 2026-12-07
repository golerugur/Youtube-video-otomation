# Proje skilleri: kaynak kaydı

Bu klasördeki skiller eklenti olarak kurulmadı; incelenen sürümden dosya olarak kopyalandı. Kendiliğinden
güncellenmezler. Güncelleme gerekirse depo yeniden incelenir ve kullanıcıdan izin alınır.

## Yerel pazaryeri kopyasından (D5, 7 Aralık 2026)

| Klasör | Kaynak | Commit | Lisans | Ayrıntı |
|---|---|---|---|---|
| `caveman/` | github.com/juliusbrussee/caveman | `c1b12c1771c2314a7f2ea0ec7d503f50e323f6c4` | Apache-2.0 | `caveman/BILGI.md` |
| `watch/` | github.com/bradautomates/claude-video | `03ceb42f7fa2c4439aca01752118044baabffb8f` | MIT | `watch/BILGI.md` |

taste-skill notları skill değildir; `docs/tasarim-notlari/taste-skill/` altındadır.

## GitHub'dan indirilenler (D2, 7 Aralık 2026)

Dosyalar `raw.githubusercontent.com` üzerinden, aşağıdaki sabit commit'ten indirildi. Boyutlar 7 Aralık 2026
incelemesindeki değerlerle aynı çıktı.

| Klasör | Kaynak | Commit | Lisans | Boyut |
|---|---|---|---|---|
| `cinematic-3d-video/` | github.com/cumalibilgic/cinematic-3d-video | `78c664d7fb6949600221785018d0b4f6542125a4` | MIT (three.js: MIT) | 1.031.630 B |
| `threejs-fundamentals/`, `threejs-animation/`, `threejs-shaders/`, `threejs-postprocessing/`, `threejs-textures/` | github.com/CloudAI-X/threejs-skills | `0e181866f095b5f06d005133876e926515390d95` | MIT | 126.484 B |
| `particle-system/`, `shader-glsl/`, `webgl-threejs-animation/` | github.com/iart-ai/webgl-animation-skills | `0041933813688c357804f7b13dcb85095c5a3210` | MIT | 80.112 B |

### Özgün dosyalardan farklar

- `webgl-threejs-animation/`: depodaki adı `threejs-animation`. CloudAI-X deposundaki aynı adlı skill ile
  çakıştığı için klasör adı ve `SKILL.md` içindeki `name` alanı `webgl-threejs-animation` yapıldı.
- iart-ai deposunun üç başvuru notunun son satırındaki tanıtım cümlesi ("Built by iart.ai …") silindi:
  `particle-system/references/particle-recipes.md`, `shader-glsl/references/glsl-cookbook.md`,
  `webgl-threejs-animation/references/resource-disposal.md`.
- Diğer dosyalar değiştirilmedi. Her skill klasöründe kaynağının `LICENSE` dosyası durur.
- Alınmayanlar: `cinematic-3d-video` içinden `evals/`, `examples/`, `.github/`, `scripts/selftest.mjs`,
  `templates/blender/`, README dosyaları; `threejs-skills` içinden diğer sekiz skill
  (`threejs-asset-pipeline` dahil); `webgl-animation-skills` içinden `scripts/`, `showcase.html`, eklenti tanımı.

### Kullanım koşulları

- `cinematic-3d-video/templates/starter/vendor/three/build/three.module.min.js`: SHA-256
  `08fd7545d13d2c7fb65ab691530a802dafefd638596501854f267d0fb13c39e7`. 7 Aralık 2026'da npm `three@0.170.0`
  paketindeki dosyayla (unpkg.com üzerinden) karşılaştırıldı: **aynı**.
- `cinematic-3d-video/scripts/render.mjs` (73 KB) **henüz baştan sona okunmadı**. İlk çalıştırmadan önce
  okunacak; okunmadan çalıştırılmaz. Çalıştırılırken temiz klasör, uzak varlık yok, `--no-cache`, `--root`
  gizli bilgi içeren klasöre verilmez.
- Üç iart-ai skill'indeki `npx playwright …` adımları Chromium indirir: ayrı izin gerekir, izinsiz çalıştırılmaz.
- Skill metinlerindeki `npm`, `npx` ve CDN önerileri indirme sayılır (`CLAUDE.md` kural 6).
