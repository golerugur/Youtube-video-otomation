# "Kaç basıyoruz?" — Google Flow üretim paketi

İ-134: üretim Google Flow'da, ücretsiz. Senaryo `referanslar/donen-ibre.md`, araba `referanslar/vosvos-arac.md`.
Flow bilgisi, kullanıcının "ÜRÜN DETAY" projesinde 16 Aralık 2026'da çıkarılan rehberden alındı; sınırlar değişebilir.

## Bütçe

| Adım | Model | Flow kredisi |
|---|---|---|
| D-1 ve D-2 kareleri | Nano Banana 3, 9:16, çıktı x1 | 0 (günde 20 görsel) |
| Klip A ve Klip B, 8'er sn | Veo 3.1 Lite, 720p, 9:16, çıktı x1 | 10 + 10 = 20 |
| Yenileme payı | | 30 |
| **Günlük ücretsiz hak** | | **50** |

Satın alma yapılmaz. 17.00–20.00 arasında ücretsiz hesaplar video üretemeyebilir; görseller bu saatte de çalışır.

Kullanıcının bildirdiği kredi tek denemeye yetiyor (İ-135); yenileme payına güvenilmez.

## Tek deneme kuralları (İ-135)

1. Bütün deneme ücretsiz kare aşamasında yapılır. D-1 ve D-2 aşağıdaki listeden geçmeden video gönderilmez.
2. Sıra: önce klip A. Bitince **gerçek son karesi** alınır ve klip B'nin ilk karesi yapılır; böylece iki klip aynı
   kareden birleşir. Son kare bulanıksa D-2 kullanılır ve geçiş kurguda 4–6 karelik erimeyle kapatılır.
3. Klip B'de kamera sabittir ve el kadranın önüne hiç gelmez. Model ibreyi bozarsa yeni klip üretilmez; ibre, temiz
   kadran çizimiyle FFmpeg'de işlenir.
4. Çıktı x1, model Veo 3.1 Lite, 720p, 9:16, 8 sn; gönderimden önce ekrandaki kredi tutarı (10) okunur.

Kare denetim listesi: araba ve konsol gerçek kareyle yan yana aynı mı; sağ cam açık mı; direksiyon solda mı; kadran tam
görünüyor, rakamlar doğru ve tek ibre var mı; yakıt göstergesi yerinde mi; ışık yönü iki karede aynı mı; yazı ve amblem yok
mu; plaka doğru mu (İ-141); el beş parmaklı mı.

## Kim ne yapar

- **Claude:** görselleri yükler ve üretir, klip karelerini ve tariflerini yerine koyar, çıktıları denetler, kurguyu yapar.
- **Kullanıcı:** Google oturumunu açar; **videoda "gönder" düğmesine kendisi basar**. 16 Aralık'ta otomasyonla gönderilen
  klipler "Olağan dışı etkinlikler" uyarısıyla durdurulmuştu; bu denetim dolanılmaz. Biten klipleri kullanıcı indirir,
  çünkü uygulamanın tarayıcısından indirilen dosya diske düşmüyor.

## Referans görseller

`%USERPROFILE%\Videos\video-otomasyon\vosvos-arac\yukleme\` altında.

| Kare | Referanslar |
|---|---|
| D-1 dış | `dis-2-yan-capraz.png`, `dis-4-arka-ceyrek.png`, `dis-6-kapi-portbagaj.png` |
| D-2 iç | `ic-1-elsiz.png`, `ic-3-torpido.png`, `kadran-temiz.png`, manzara için D-1 |

## Üretilen kareler (20 Aralık 2026, kullanıcının Chrome'undan, 0 kredi)

Flow'da yeni proje açıldı ("Ara 20 - 17:35"); altı referans yüklendi. Model Nano Banana 3, 9:16, 1K, x1. Adlar Flow'un
kendi verdiği adlardır.

| Kare | Flow'daki ad | Sonuç |
|---|---|---|
| D-1, 1. deneme | Yellow car driving on road (eski) | Elendi: araba yola çapraz, orta çizginin üstünde |
| D-1, 2. deneme | Yellow car driving on road (yeni) | Doğru: sağ şeritte, yola paralel, arkasında toz |
| **D-1, plakalı** | **Add Turkish licence plate** | **Kullanılıyor.** Kalanı aynı; arkada iki satırlı plaka, doğru okunuyor (İ-141) |
| D-2, 1. deneme | (başarısız) | Flow "üretilemedi" dedi, ücret alınmadı; aynı tarif yeniden denendi |
| D-2, geniş | Driving classic car on road | Elendi: iç mekân gerçeğe çok yakın ama kadran küçük ve açık renkli |
| D-2, büyük kadran | Car speedometer on dashboard | Elendi: gösterge konsola göre dev gibi, gerçekçi değil |
| D-2, yakın çekim | Car interior speedometer view | Elendi (İ-142): direksiyon sola kaymış, teyp yok |
| **İç, direksiyon boşluğu** | **Filming speedometer from steering…** | **Kullanılıyor.** Kadran direksiyonun tam arkasında, konsol asıl hâliyle net (İ-142…İ-144); ilk deneme Flow'da başarısız, ikincisi oldu |
| **Sağ cam** | (en yeni ikinci kare) | **Kullanılıyor.** Drone açık sağ cama yanaşmış, içeride sürücü ve konsol |
| **İbre, yakınlaşmış** | (en yeni üçüncü kare) | **Kullanılıyor.** Aynı açı, kadran karenin yaklaşık üçte biri |
| Konsola vuruş | (en yeni kare) | Storyboard'da seçenek; el kadranın kenarına değiyor |

Öğrenilenler: "gösterge büyük olsun" denince model göstergeyi büyütüyor, kamerayı yaklaştırmıyor; "yeniden kadrajlama,
hiçbir nesnenin boyu değişmez" ve karede **olmayacakların** listesi (koltuk, tavan, ayna, bacak) düzeltti. Arabanın yola
paralel durması için şerit, tekerlek ve kaçış noktası tek tek yazılmalı.

## D-1 tarifi (drone, 2. deneme)

```text
Ultra-realistic vertical aerial photograph, a real frame from a small consumer camera drone, not CGI. The exact yellow
classic car from the reference images drives alone on a long straight two-lane asphalt road across a wide dry Anatolian
steppe, late afternoon, low warm sun from the left. IMPORTANT GEOMETRY: the car drives exactly parallel to the road, fully
inside the right-hand lane, all four wheels aligned with the lane, between the dashed white centre line on its left and the
solid white edge line on its right; it never crosses the centre line and is not turned or skidding. The drone hovers above
the right roadside, about three metres high, six metres behind and to the right of the car, looking forward and slightly
left, so the rear of the car and its whole right side with both side windows are clearly visible. Because of this angle the
road crosses the frame diagonally, from the lower left to a distant vanishing point in the upper right, and the car points
towards that same vanishing point. The car fills more than half of the frame width. Its right passenger window is rolled
fully down and open, so the dark cabin is visible through it. Keep the car identical to the references: lemon yellow body,
extremely low stance, white wheels with chrome caps and whitewall tyres, white external sun visor above the windscreen,
chrome roof rack with wooden slats, chrome side trim, black running boards. Left-hand drive; the driver is a dark shape on
the left front seat, the passenger seat is empty. Faint blue mountains, a few poplars, thin dust behind the rear wheels,
light haze. Natural documentary colours, slight sensor noise, motion blur on the asphalt and on the spinning wheels, sharp
car body. No other vehicles. No text, no logos, no badges, blank licence plate, no watermark.
```

Plaka ikinci adımda, yalnızca bu kare referans verilerek ve "tek değişiklik plaka, kalanı aynı" denerek eklendi. Numara
depoda tekrar yazılmaz (İ-054, İ-141).

## D-2 tarifi (yakın çekim; referans: geniş D-2 ve `kadran-temiz.png`)

```text
Tight vertical close-up photograph of the same car interior as the first reference image, as if the camera zoomed in three
times with a longer lens on the small area around the speedometer. This is a re-framing, not a redesign: every object keeps
its true size relative to its neighbours. The round speedometer is the same height as the ribbed yellow grilles beside it
and clearly smaller than the height of the yellow dashboard panel; do not enlarge the gauge itself, only the framing is
tighter. What the frame contains, from top to bottom: upper third, the lower part of the windscreen with the straight empty
asphalt road, dashed centre line and dry golden steppe, slight motion blur, warm low sun, and the black wiper; middle, the
top edge of the yellow metal dashboard; centre and lower part, the dashboard panel with the round speedometer in the centre
of the frame, about forty percent of the frame width, seen almost straight on, the ribbed grille and small square chrome
fuel gauge to its right, the ribbed grille to its left; bottom, the lower edge of the dashboard in shadow. The thin black
steering wheel rim curves through the left side of the frame between the camera and the dashboard without covering the dial,
and the driver's fingers rest on it at the upper left edge. NOT in the frame: no seats, no roof, no mirror, no legs, no
door. The dial of the speedometer is exactly the second reference image: black face, white numbers 20 40 60 80 100 120 140
160, one thin white needle, chrome bezel, clean glass with a faint reflection; sharp and readable. Real worn yellow paint,
dust, small scratches, natural documentary light and colours as in the first image, slight sensor noise, not CGI. No logos,
no emblem, no other text, no watermark.
```

## Storyboard (İ-144, 20 Aralık 2026)

Dosya depo dışında: `%USERPROFILE%\Videos\video-otomasyon\kac-basiyoruz\storyboard\storyboard.html` ve `.png`. Dört kare:
1) 0–4 sn uzun yol, 2) 4–8 sn sağ cam, 3) 8–10 sn direksiyon boşluğundan sakin kadran, 4) 10–16 sn ibre döner, düz
yakınlaşma. İki karar kullanıcıya soruldu:

- **Geçiş:** A) drone cama kadar gelir, kısa hareket bulanıklığıyla içeri geçilir (öneri); B) kesintisiz dalış.
- **Final:** A) yalnızca ibre (öneri); B) konsola vurulur, ibre durur, daha hızlı döner.

Karar gelene kadar klip gönderilmez. Aşağıdaki iki klip tarifi ilk plana aittir, karardan sonra yeniden yazılır.

## Klip A tarifi (başlangıç D-1 plakalı, bitiş D-2 yakın çekim, 8 sn)

```text
One single continuous FPV drone shot, real footage, no cuts and no fades. The yellow classic car drives straight ahead at a
steady speed in the right lane of the empty steppe road during the whole shot: its wheels spin, the asphalt and the dashed
lines stream backwards under it, thin dust trails behind. The small drone follows close behind the car, then descends to
door height and glides forward along the right side of the car, turns towards the open passenger window, flies smoothly
through the window opening above the passenger seat into the cabin, slows down and gently settles in front of the yellow
dashboard, framing the round black speedometer while the road keeps moving outside the windscreen. The car keeps exactly the
same shape, yellow paint, roof rack, wheels and licence plate; nothing morphs, melts or duplicates; there is only one car.
The driver sits calmly with a hand on the steering wheel. Natural late afternoon light, real motion blur, light camera
vibration, documentary look. Audio: wind and an old air-cooled engine outside; when the camera enters the window the wind
drops and turns into a muffled cabin hum with small rattles. No music, no voices, no speech, no subtitles, no text overlays.
```

## Klip B tarifi (başlangıç klip A'nın son karesi, 8 sn)

Klip A'da ibre 45 civarında sakin durur; delirmesi klip B'nin ilk saniyesinde başlar.

```text
One single continuous shot inside the moving car, real footage, no cuts. The camera is locked and keeps exactly the same
framing the whole time; only a very slight engine vibration. The road and the dry steppe keep streaming past outside the
windscreen. The speedometer is broken: for the first second its thin white needle trembles near 45, then it suddenly starts
to spin clockwise round and round the whole dial without stopping, about three turns per second, like a small fan. Only the
needle moves: the dial, the numbers, the chrome bezel, the yellow dashboard, the fuel gauge and the steering wheel stay
still, sharp and unchanged. After about four seconds the driver's hand leaves the steering wheel and knocks twice on top of
the yellow dashboard, above the gauge, never covering the dial, then goes back to the wheel. At the knocks the needle stops
dead for one second, then spins again, even faster. Natural light. Audio: muffled cabin hum, a soft whirring from the gauge,
two knocks on metal, a moment of quiet, then the whirring returns louder. No music, no voices, no speech, no subtitles, no
text overlays.
```

## Kurgu

A ve B uç uca, ortak kareden birleşir (16 sn); tekrar eden kare atılır, parlaklık ve renk farkı eşitlenir, kabin sesi iki
klip arasında 0,3 sn çapraz geçirilir. Sonra FFmpeg ile ses dengesi (−14 LUFS), 1080×1920, 30 kare/sn. Veo tarif
yasaklasa da konuşma ekleyebiliyor; ses frekans görüntüsüyle denetlenir, konuşma varsa o aralık kesilir.

İbre bozuk çıkarsa klip yenilenmez; ibre `kadran-ibresiz.svg` çizimine göre FFmpeg ile işlenir (kredisiz). Ters yöne
dönüş de istenirse aynı yolla eklenir.
