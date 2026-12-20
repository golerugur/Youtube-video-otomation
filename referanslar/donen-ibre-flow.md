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
| **Sağ cam** | **Drone flying into car wi…** | **Kullanılıyor.** Drone açık sağ cama yanaşmış, içeride sürücü ve konsol |
| **İbre, yakınlaşmış** | **Speedometer needle s…** | **Kullanılıyor.** Aynı açı, kadran karenin yaklaşık üçte biri |
| Konsola vuruş | Hand knocking on car d… | Kullanılmıyor (İ-145, final A); el kadranın kenarına değiyordu |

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

## İç kare tarifi (direksiyon boşluğu; referans: geniş D-2, `ic-1-elsiz`, `ic-3-torpido`, `kadran-temiz`)

```text
Ultra-realistic vertical frame from a casual phone video filmed inside the driving yellow classic car of the first
reference image. The person filming holds the phone right behind the steering wheel, slightly above its hub, and films the
speedometer through the open gap of the steering wheel. COMPOSITION: the steering wheel is in the foreground, seen from the
front and centred in the frame: its thin black rim runs near the left and right edges of the frame and arcs across above the
speedometer; the horizontal chrome spokes, the chrome half-ring and the plain round hub without any emblem are in the lower
part of the frame. Exactly behind the steering wheel, on its axis, in the centre of the open upper gap between rim and
spokes, sits the round speedometer, as in the real car; it is not shifted to the left or to the right, it is completely
visible through the gap and no rim, spoke or finger covers it. The speedometer keeps its true size relative to the
dashboard. THE FRONT OF THE CAR IS UNCHANGED AND SHARP: the same real painted yellow metal dashboard as in the second and
third reference images, with the ribbed grilles on both sides, the small square chrome fuel gauge, the black car radio, the
toggle switches and the red hazard switch. The dial is exactly the fourth reference image. Deep focus, natural colours,
slight sensor noise, not CGI. No phone visible, no other cars, no logos, no other text, no watermark.
```

Yakınlaşmış ibre karesi yalnızca bu kareden üretildi ("aynı yerden iki kat yakınlaşma, sağa sola kaymaz, tek değişiklik
dönen ibre"). Sağ cam karesi plakalı drone karesi, `dis-6-kapi-portbagaj` ve geniş D-2 ile üretildi.

## Storyboard (İ-144, 20 Aralık 2026)

Dosya depo dışında: `%USERPROFILE%\Videos\video-otomasyon\kac-basiyoruz\storyboard\storyboard.html` ve `.png`. Dört kare:
1) 0–4 sn uzun yol, 2) 4–8 sn sağ cam, 3) 8–10 sn direksiyon boşluğundan sakin kadran, 4) 10–16 sn ibre döner, düz
yakınlaşma. İki karar kullanıcıya soruldu:

- **Geçiş:** A) drone cama kadar gelir, kısa hareket bulanıklığıyla içeri geçilir (öneri); B) kesintisiz dalış.
- **Final:** A) yalnızca ibre (öneri); B) konsola vurulur, ibre durur, daha hızlı döner.

**Karar (İ-145):** geçiş A, final A. Klip A 20 Aralık 2026, 18.03'te Flow'da kuruldu (Veo 3.1 Lite, 720p, 8 sn, 9:16, x1,
ekrandaki tutar 10 kredi), kullanıcı gönderdi (İ-146); üretim iki
dakikadan kısa sürdü. Flow'da on altı kareyle denetlendi: araba, port bagaj ve plaka bozulmuyor, drone 3,7. saniyede açık sağ
cama varıyor, sonrası neredeyse sabit. Kurguda klip A yaklaşık 4,5–5. saniyede kesilir. Klip B aynı ayarlarla kuruldu,
kullanıcının göndermesini bekliyor. Aşağıdaki iki tarif bu karara göredir.

## Klip A tarifi (başlangıç plakalı drone, bitiş sağ cam, 8 sn)

```text
One single continuous FPV drone shot, real footage, no cuts and no fades. The yellow classic car drives straight ahead at a
steady speed in the right lane of the empty steppe road during the whole shot: its wheels spin, the asphalt and the dashed
lines stream backwards under it, thin dust trails behind. For the first three seconds the small drone follows behind the
car at the same speed, then it descends smoothly to window height, glides forward along the right side of the car and comes
very close to the right front door, until the wide open passenger window fills the frame and we look into the cabin with
the driver, the steering wheel and the yellow dashboard; the drone is still moving gently towards the opening at the end.
The car keeps exactly the same shape, yellow paint, roof rack, wheels and licence plate; nothing morphs, melts or
duplicates; there is only one car. The window is open, no glass. The driver sits calmly with a hand on the steering wheel
and does not look at the camera. Natural late afternoon light, real motion blur, light camera vibration, documentary look.
Audio: wind and an old air-cooled engine, louder as the camera gets closer. No music, no voices, no speech, no subtitles, no
text overlays.
```

## Klip B tarifi (başlangıç direksiyon boşluğu, bitiş yakınlaşmış kadran, 8 sn)

```text
One single continuous phone video shot inside the moving car, real footage, no cuts. The camera looks through the open gap
of the steering wheel at the round speedometer exactly behind it. The camera never pans or slides to the left or right; it
only zooms in slowly and straight towards the speedometer, with a tiny natural road vibration. The straight road and the
dry steppe keep streaming towards the car outside the windscreen. For the first two seconds everything is normal and the
thin white needle rests near 45. Then the needle suddenly goes crazy: it spins clockwise round and round the whole dial
without stopping, like a fan, about three turns per second, and gets even faster until the end. Only the needle moves: the
dial, the white numbers, the chrome bezel, the yellow dashboard, the fuel gauge, the radio and the steering wheel stay
still, sharp and unchanged. The driver's left hand rests calmly on the rim; no other hand appears and nobody reacts. Natural
late afternoon light. Audio: muffled cabin hum with small rattles, then a soft whirring from the gauge that rises in pitch.
No music, no voices, no speech, no subtitles, no text overlays.
```

## Kurgu

Klip A, cam kadrajı doldurunca kısa bir hareket bulanıklığı ve büyümeyle klip B'ye bağlanır (yaklaşık 16 sn); parlaklık ve
renk farkı eşitlenir. Rüzgâr geçişte kesilir, kabin uğultusuna 0,3 sn çapraz geçilir. Sonra FFmpeg ile ses dengesi (−14 LUFS), 1080×1920, 30 kare/sn. Veo tarif
yasaklasa da konuşma ekleyebiliyor; ses frekans görüntüsüyle denetlenir, konuşma varsa o aralık kesilir.

İbre bozuk çıkarsa klip yenilenmez; ibre `kadran-ibresiz.svg` çizimine göre FFmpeg ile işlenir (kredisiz). Ters yöne
dönüş de istenirse aynı yolla eklenir.
