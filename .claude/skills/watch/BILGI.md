# watch — kaynak ve değişiklik kaydı

- Kaynak: github.com/bradautomates/claude-video, `skills/watch`, eklenti sürümü 0.3.2
- Commit: `03ceb42f7fa2c4439aca01752118044baabffb8f` (25 Eylül 2026)
- Lisans: MIT (`LICENSE`)
- Alındığı yer: `%USERPROFILE%\.claude\plugins\marketplaces\claude-video` (yerel kopya; yeni indirme yapılmadı)
- Kopya tarihi: 7 Aralık 2026. On iki dosyanın SHA-256 değeri kopyadan önce `docs/araclar.md` içindeki
  değerlerle karşılaştırıldı; hepsi aynıydı.
- Onay: D5 (KR-011). Eklenti etkinleştirilmedi; kancası (`check-setup.sh`) alınmadı.

## Özgün dosyadan farklar

| Dosya | Değişiklik |
|---|---|
| `SKILL.md` | Yeniden yazıldı. `allowed-tools` içinden `Bash` çıkarıldı. Kurulum sihirbazı, Gemini motoru önerisi, anahtarı sohbete yapıştırma, WhisperX ve bulut dökümü yönlendirmeleri, çerez seçenekleri çıkarıldı. Motor `local`, konuşma dökümü kapalı (`--no-whisper`) olarak sabitlendi. "Project rules" bölümü eklendi. |
| `scripts/setup.py` | Özgün 239–312. satırlar (`_ensure_uv`, `install_whisperx`) çıkarıldı; yerine kurulumu reddeden kısa bir işlev kondu. Betik yalnızca `--check` ve `--json` ile kullanılır. |
| Diğer dokuz betik | Değiştirilmedi (SHA-256 değerleri `docs/araclar.md` ile aynı). |

## İlk çalıştırmadan önce

- Gereken programlar: Python 3.10+, FFmpeg ve ffprobe, yt-dlp; YouTube için Deno.
- `frames.py`, `whisper.py`, `transcribe.py` ve `gemini.py` incelemede yalnızca desen taramasından geçti.
  **İlk çalıştırmadan önce baştan sona okunacak.** Okuma yapılana kadar skill çalıştırılmaz.
- Instagram ve TikTok'ta sınanmadı.
