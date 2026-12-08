# Cüce boğuşma · 10 saniyelik animasyon

İstek: İ-104 (8 Aralık 2026). Kullanıcı iki görsel gönderdi: kısa saçlı, sakallı, beyaz gömlekli bir adamın gerçekçi
görünümlü görseli (arkasında sarı, port bagajlı klasik araba) ve İ-101'deki stilize cüce kadın karakteri
(`referanslar/ziplayan-cuce.md`). Görseller depoya eklenmedi.

**Durum:** K2 verildi (İ-105). Klip üretildi ve denetlendi. Türkçe seslendirme eklendi (İ-106, İ-107):
`%USERPROFILE%\Videos\video-otomasyon\cuce-bogusma\kurgu\cuce-bogusma-sesli.mp4`. Kullanıcının görüşü bekleniyor.
Karakterlerin adları: kadın Başak, adam Doğukan (İ-106).

## Kararlar

- İstek: kadın cüce kalır, adam ondan uzundur; kadın önce yerde adama bakarak tartışır, sonra tabureye çıkar ve
  sinirle boynuna uzanıp sıkar, boğuşurlar. Animasyon; görüntü kalitesi önemli değil; az kredi, herhangi bir servis.
- Sahne çizgi film şakası (slapstick) olarak tarif edildi: abartılı, kimse incinmiyor.
- Referanslar: adamın görseli (Higgsfield medya `30cd50cb-028b-407f-8446-3b6d27195dc5`) ve cüce kadın görseli
  (`97b1af45-86c2-4634-bdbe-a5c78a500609`). Başlangıç karesi yok (İ-105).
- Fiyat karşılaştırması (ücretsiz tahmin, 10 sn, 480p, iki referans): `seedance_2_0_mini` 5 kredi (sesli ya da
  sessiz aynı), `minimax_h3_max` 15, `grok_video_v15` 25. Seçilen onaylı model `seedance_2_0_mini` (KR-024), 480p
  (kullanıcı kaliteyi önemsemedi), 9:16, sesli, tür `comedy`.
- İki karakter gerçek kişilere dayanıyorsa yayından önce onayları sorulur.

## Tarif

> 3D animated cartoon comedy, both characters rendered in the same stylized animated look as the second reference
> image. Characters: the short chibi dwarf woman from the second reference image (dark hair in a bun with a pearl
> hairpiece, cream-and-gold medieval dress, brown belt and boots) and the tall man from the first reference image
> (short buzzed hair, trimmed beard, white shirt, dark trousers, silver watch), turned into a stylized animated
> cartoon character. Setting: the cozy wooden tavern from the second reference image; a small round wooden stool
> stands right next to the man. The man is much taller; the woman only reaches his waist. 0-4 s: the woman stands on
> the floor, looks up at the man and argues angrily, frowning and waving her hands, while he shrugs and protests.
> 4-6 s: she stomps over and climbs up onto the stool next to him. 6-10 s: now at his height, with a furious face she
> reaches for his neck with both hands and comically throttles and shakes him, a classic exaggerated cartoon choking
> gag; he flails his arms with bulging cartoon eyes, they wrestle and wobble on the stool. Silly slapstick, nobody
> gets hurt. Static medium-wide camera showing both full bodies. Audio: angry gibberish bickering, comic grunts,
> stool creaks, no music.

## Klip

| İş | Model | Süre | Kredi | Sonuç |
|---|---|---|---|---|
| `3e2fa893-2e65-4a4b-8aba-da4bb6374053` | `seedance_2_0_mini` 480p 9:16 | 10 sn | 5 | tamam |

Harcama doğrulandı: bakiye 644,85 → 639,85.

### Denetim (yerleşik tarayıcı, on kare ve ses zarfı)

- Dosya: 496×864 (9:16), 10,08 sn, stereo ses.
- Akış tarife uyuyor: 0–3,9 sn kadın yerde, adama bakıp el kol sallayarak tartışıyor, adam omuz silkiyor; 4,8 sn
  tabureye tırmanıyor; 5,6 sn taburede; 6,5–9,8 sn adamın boynuna ve yakasına yapışıp sarsıyor, adam şaşkın ve
  geriye yaslanıyor, boğuşuyorlar. Mekân handır, tabure yuvarlak tahta.
- Görünüm: kadın stilize, adam yarı gerçekçi çizildi; adamın yüzü referansa benziyor. Kadın bu klipte çocuk gibi
  ufak duruyor (referanstaki iri baş oranları). Görüntü 480p, kullanıcının istediği gibi düşük kalite.
- Ses: baştan sona konuşma benzeri mırıltı ve efekt (−20…−27 dB), 4 sn civarında kısa düşüş; müzik yok.

## Seslendirme (İ-106, İ-107)

ElevenLabs akışı `Ymdjdi0pWNw4C9llLSQ0`, model `eleven_v4`, replik başına iki okuma; ilk okumalar kullanıldı.

| Sn | Kim | Ses | Metin | Süre |
|---|---|---|---|---|
| 0,3 | Başak | "Sevimino - Best Turkish Female" (kütüphane) | `[angry] Doğukan, bıktım senden!` | 1,92 sn |
| 2,3 | Doğukan | "uğur göler 2" (KR-030) | `[confused] Ben ne yaptım, Başak?` | 1,84 sn |
| 5,4 | Başak | "Sevimino - Best Turkish Female" | `[shouting] Boşanacağım senden!` | 1,68 sn |

Üçüncü replik kadın tabureye çıktığında başlar, "senden!" boynuna uzandığı ana (6,5 sn) denk gelir. Seslendirme
yaklaşık 186 ElevenLabs kredisi. Dudak eşlemesi yok: klipteki ağız hareketleri modelin kendi mırıltısına göre.

Kurgu (FFmpeg, kredisiz): dört dosya `indirilen\` altına indirildi (klip 3.417.115, replikler 48.933 / 47.680 /
45.172 bayt). Görüntü kopyalandı; klibin sesi %20'ye kısıldı, replikler tam düzeyde eklendi, sınırlayıcı 0,95.
Çıktı `kurgu\cuce-bogusma-sesli.mp4`: 496×864, 10,08 sn, AAC 192k, tepe −5,4 dBFS. Yarım saniyelik ses zarfı
replikleri doğru aralıklarda gösteriyor.
