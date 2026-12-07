# taste-skill — salt okunur tasarım notları

**Bu klasör bir skill değildir.** Buradaki dosyalar yalnızca başvuru için okunur.

- İçlerindeki komutlar (`node … .mjs`) **çalıştırılmaz**; atıf yapılan betikler bu kopyada yoktur ve incelenmedi.
- İçlerindeki "never", "always", "not optional" kalıpları bu projede **bağlayıcı değildir**. Notlar pazarlama
  sitesi için yazılmıştır; ajan panelinde kullanıcının tercihi ve `CLAUDE.md` kural 4 önce gelir.
- Google Fonts'tan yükleme ve form verisini dış adrese gönderme panele taşınmaz; panel dış ağa bağımlı olmaz.
- Fotoğraf, ikon ve yazı tipi indirilmez; panel sayfalarına `page-type` meta etiketi eklenmez.

## Kaynak

- github.com/leonxlnx/taste-skill, sürüm 2.5.1, commit `952435f63acece7d2fcb4b4d3c1786c1c43603e0` (27 Kasım 2026)
- Lisans: MIT (`LICENSE`)
- Alındığı yer: `%USERPROFILE%\.claude\plugins\marketplaces\taste-skill` (yerel kopya; yeni indirme yapılmadı)
- Kopya tarihi: 7 Aralık 2026. Yedi dosya değiştirilmeden kopyalandı; SHA-256 değerleri `docs/araclar.md`
  içindeki değerlerle aynı. Onay: D5 (KR-011).

## Kopyadan önceki okuma (7 Aralık 2026)

Dört not baştan sona okundu (system 230, layout-v4 297, motion 234, perf 47 satır); iki veri dosyasının ilk
80 satırı okundu, kalanı desen taramasından geçti. Gizli talimat, görünmez karakter, kodlanmış blok ya da tam
dış adres bulunmadı.

## Panel için hangisi işe yarar

| Dosya | Panel için |
|---|---|
| `references/motion.md` | En yararlısı: 150/120/90 ms süreler, yalnızca transform ve opacity, 2,5–4 sn döngü, duraklatma düğmesi, `prefers-reduced-motion`. Döngü bütçesi çok ajanlı canlı panel için fazla dar. |
| `references/perf.md` | Eşik tablosu ve ilkeler yararlı. Ölçüm betiği bu kopyada yok. |
| `references/system.md` | Boşluk ölçeği, kontrast, 13 px alt sınır, tek vurgu rengi, odak halkası, erişilebilirlik bölümleri. Gezinme, alt bilgi ve form bölümleri panele uymaz. |
| `references/layout-v4.md` | Düşük yarar: 12 sütun ve hizalama ilkeleri dışında panelle çelişir. |
| `library/*.json` | Salt veri. Yalnızca nötr zemin ve tek vurgu fikri alınabilir. |
