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
cama varıyor, sonrası neredeyse sabit. Klip B aynı ayarlarla kuruldu, kullanıcı gönderdi ve iki klibi indirdi (İ-147). Aşağıdaki
iki tarif bu karara göredir.

**Değişen karar (İ-148…İ-150):** kısa bulanıklıkla geçiş kopuk bulundu; kamera açık yan camdan gerçekten içeri girer, kapı hiç
açılmaz. İbre de sakin başlayıp hızlanmaz: bozuk kadran gibi baştan sona aynı hızda, saat yönünde döner.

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

## Klip B'nin denetimi ve ibre düzeltmesi

Kadran direksiyonun tam arkasında, konsol ve yol sabit; kusur, ibrenin tam tur atmayıp 20 ile 125 arasında gidip gelmesi
(İ-148). Yeni klip üretilmedi: kadranın yeri kare kare izlendi, karelerin zaman ortancasından ibresiz temiz kadran çıkarıldı,
üstüne saat yönünde sabit hızla (saniyede iki tur; İ-150) dönen ibre hareket bulanıklığıyla çizildi. Araç: FFmpeg ve Blender'ın
kendi Python'u (numpy onda hazır). Kredi harcanmadı.

## Klip C: camdan içeri giriş (bağlantı klibi)

| Deneme | Başlangıç | Bitiş | Sonuç |
|---|---|---|---|
| 1 | Klip A'nın 100. karesi (kapı kolu görünüyor) | Klip B'nin ilk karesi | Elendi (İ-149): bir el kapıyı açıyor, 4,8. saniyede iki görüntü üst üste eriyor. 10 kredi |
| 2 | Aynı karenin cama yakın kırpımı, kapı kolu yok | 1. denemenin 4,10. saniyesi: ön koltuğun üstünden konsol | Elendi (İ-152, İ-153): cam inip kalkıyor, kapı yine açılıyor, camın önünde bir drone beliriyor. 10 kredi |
| 3 | 2. denemeyle aynı | 2. denemenin 3,60. saniyesinin kırpımı: aynı açı, eller direksiyonda, araba dışı görünmüyor | **Kullanılıyor** (İ-157). Kamera açık camdan içeri süzülüyor; kapı kapalı, cam ve drone yok. Kullanıcı başını kırpıp 5,5 saniyesini indirdi. Son 10 kredi |

Öğrenilenler: başlangıç karesinde kapı kolu varsa ve tarif "içeri girer" diyorsa model kapıyı açtırıyor; kolu kadrajdan çıkarmak
ve "cam zaten inik, kapı kapalı kalır" yazmak gerekir. İki karenin kamera yeri çok farklıysa (dışarıdan sürücünün gözüne) model
aradaki yolu çekmek yerine erime yapıyor; bitiş karesi, kameranın gerçekten varabileceği bir yer olmalı.

**En önemlisi:** model, tarifte adı geçen her nesneyi sahneye sokuyor ya da oynatıyor. "Kapı kapalı kalır" deyince kapı açıldı,
"cam inik" deyince cam hareket etti, "drone" deyince görüntüye drone girdi. Tarifte yalnızca kameranın hareketi anlatılır;
olmaması gereken nesnenin adı hiç yazılmaz, olumsuz cümle kurulmaz.

### Prompt (3. deneme, İ-154)

```text
SHOT: one continuous photorealistic take, vertical 9:16, natural lens, deep focus, documentary look.
SCENE: a yellow vintage car cruises at constant speed along an empty straight road through golden steppe, warm late-afternoon
light.
CAMERA: a slow, perfectly smooth push-in, straight ahead on one line at one constant speed. The view starts right beside the
car, looking in through the open side window at the steering wheel and the yellow dashboard, and glides forward through this
opening into the cabin. The yellow frame around the view simply grows larger and passes out of the picture on all four sides.
The view then settles above the front seat, close to the steering wheel and the dashboard.
ACTION: only the viewpoint moves. The whole car is one solid, rigid object, exactly as in the first picture; every part keeps
its shape, size and place. The driver sits completely still, both hands resting on the steering wheel. Only the road and the
dry grass stream past outside.
SOUND: rushing wind that softens into a quiet cabin hum, steady old engine. Ambient sound only.
```

**Yedek yol (kredisiz; gerek kalmadı):** 3. deneme de tutmazsa yeni klip üretilmez. Klip A'daki kapalı kapı ön katman, 2. denemenin 2,5–3,6.
saniyeleri arasındaki iç mekân arka katman yapılır; kamera camdan bilgisayarda geçirilir.

## Yakın kadran kareleri (İ-158, İ-159; Nano Banana 3, 0 kredi)

Sürücünün gözüne dönüş yerine, klip C'nin son karesi (86) iki adımda büyütülüp aynı kompozisyonla yeniden üretildi.
Kırpım referans verilir, "kompozisyon kilitli" denir; model yalnızca netliği ve malzemeyi ekler.

| Dosya (`kurgu\yakin\`) | Kaynak | Sonuç |
|---|---|---|
| `n1-2k.jpg` | Klip C'nin 86. karesinden 2,4 kat kırpım + düz açılı kadran karesi | Kırpımla fark 0,43 piksel (720 ölçeğinde) |
| `n2-2k.jpg` | `n1` karesinden 2 kat kırpım; "ibreyi ve kuyruğunu kaldır" | `n1` ile fark 0,07 piksel; kadran boş, ibre kurguda çizilir |

Birinci tarifin özü: "Image 1 is a soft, low-resolution frame from a real phone video… Re-create exactly this same photograph in
full sharpness… COMPOSITION LOCKED: identical framing, camera position, lens and perspective; every object keeps the same
position, size, outline and tilt". İkincisinin özü: "Edit this real photograph. Keep the photo exactly as it is… Change only the
printed face inside the round speedometer. 1) Remove the long pale pointer and its short tail completely".

## Kurgu, 1. sürüm (20 Aralık 2026; onaylanmadı, İ-158)

Video: `%USERPROFILE%\Videos\video-otomasyon\kac-basiyoruz\kurgu\kac-basiyoruz-1080.mp4` (16,42 sn, 1080×1920, 24 kare/sn,
H.264, AAC; −14,0 LUFS, tepe −1,5 dBTP). Betikler aynı klasörde `betik\` altında.

| Zaman | Görüntü | Kaynak |
|---|---|---|
| 0–5,3 sn | Drone arkadan gelir, açık yan cama yanaşır | Klip A; 3,3. saniyeden sonra dijital yakınlaşma, klibin kendi hızını sürdürür |
| 5,3–5,8 sn | Cam çerçevesi kadrajdan çıkar | A'nın çerçevesi yukarı ve aşağı kayar, içerisi C'ye geçer (iki klibin iç mekânı üst üste hizalı) |
| 5,8–8,4 sn | Kamera ön koltuğun üstünde ilerler | Klip C, 22–85. kareler |
| 8,4–9,0 sn | Kamera hızla sürücünün gözüne döner | C ile B, ön konsol düzleminde eşlenir; kadran geçiş boyunca aynı yerde kalır |
| 9,0–16,4 sn | Kadran; ibre saat yönünde, saniyede iki tur | Sabit ibreli klip B, düzgün yakınlaşma |

Ses: klip A'nın 3,85. saniyesindeki tık çıkarıldı; rüzgâr cam geçişinde kabin uğultusuna döner, klip C'nin kalın uğultusu
kısıldı. Frekans görüntüsünde konuşma ve müzik yok; ses kulakla dinlenmedi. Bitmiş dosyada siyah ya da donmuş kare yok.

Öğrenilenler: iki klibi bağlarken düz çapraz geçiş, kenarlar üst üste gelmediğinde çift görüntü verir; hareket eden kenarı ayrı
katman yapıp kaydırmak bunu önler. FFmpeg'in `amix` zinciri bu dosyada ikinci ve üçüncü sesi düşürdü; ses numpy ile karıştırıldı,
sonuç yarım saniyelik düzey dökümüyle denetlendi.

## Kurgu, 2. sürüm (20 Aralık 2026, kredisiz; İ-158, İ-159)

Video: `%USERPROFILE%\Videos\video-otomasyon\kac-basiyoruz\kurgu\kac-basiyoruz-2-1080.mp4` (16,42 sn, 1080×1920, 24 kare/sn;
−14,0 LUFS, tepe −1,5 dB). 1. sürüm silinmedi. Betikler `betik\surum-2\` altında.

| Zaman | Görüntü | Kaynak |
|---|---|---|
| 0–5,8 sn | Drone gelir, açık yan camdan girer | 1. sürümle aynı (klip A, A–C geçişi) |
| 5,8–8,4 sn | Kamera içeride ilerlemeyi sürdürür, kadran belirginleşir | Klip C; 8. saniyeden sonra `n1` ve `n2` kareleri üstüne biner |
| 8,4–10,9 sn | Aynı çizgide kadrana yaklaşır, yumuşakça durur | `n1`, `n2`; camın dışı klip C'nin yol görüntüsüyle akar |
| 10,9–16,4 sn | Kadran, yolcu tarafından, elde çekim; ibre döner | `n2` üzerine çizilen ibre |

- **Dönüş yok.** Sürücünün gözüne geçiş kalktı; klip B'nin görüntüsü artık kullanılmıyor, yalnızca sesi duruyor.
- **İbre:** saniyede 2,65 tur, baştan sona aynı hızda, saat yönünde. Referans reel'de ölçülen hız yaklaşık aynıdır. Kadranın
  eğimine göre çizilir, göbeğin altından ve direksiyonun arkasından geçer.
- **Denetim:** yaklaşma hızı kareden kareye en çok 0,14 puan değişiyor (sıçrama yok); siyah ya da donmuş kare yok; el titremesi
  kare başına ortalama 1,1–1,5 piksel. Ses kulakla dinlenmedi.

Öğrenilenler: farklı açıdan iki görüntüyü bükerek bağlamak yapay durur; aynı açıda, daha ayrıntılı bir kareye yaklaşmak gerçekçi
kalır. Üst üste binen iki görüntüde yakındaki nesneler (el, direksiyon) konsoldan farklı kayar; her pikselin hareketi ayrı
ölçülmezse el çift görünür.

## Kurgu, 3. sürüm (20 Aralık 2026, kredisiz; İ-160, İ-161; 21 Aralık 2026'da onaylandı, İ-162)

Video: `%USERPROFILE%\Videos\video-otomasyon\kac-basiyoruz\kurgu\kac-basiyoruz-3-1080.mp4` (16,42 sn, 1080×1920, 24 kare/sn;
−13,9 LUFS, tepe −1,5 dB). 1. ve 2. sürüm silinmedi. Betikler `betik\surum-3\` altında.

**Neden:** 2. sürümde drone klibinden iç klibe geçiş 5,3. saniyedeydi ve 10 kare boyunca iki görüntü üst üste eriyordu. İki
kamera farklı yükseklikte olduğu için direksiyon drone klibinde yamuk, iç klipte düz görünüyordu; geçişte el ve direksiyon
çiftleşiyordu. Drone, geçişten önce yaklaşık bir saniye camın önünde dijital yakınlaşmayla bekliyordu.

| Zaman | Görüntü | Yöntem |
|---|---|---|
| 0–2,9 sn | Drone arkadan gelir | Klip A, olduğu gibi |
| 2,9–4,2 sn | Yana döner, cama hızla yaklaşıp yavaşlar | Klip A + ek yakınlaşma; hız iç mekânda ölçüldü |
| 4,2–4,7 sn | Camdan girer | Klip A → klip C, piksel eşlemeli geçiş (12 kare) |
| 4,7–5,1 sn | İçeride ilerler | Klip C, 12–21. kareler |
| 5,1–16,4 sn | Kadrana yaklaşma ve dönen ibre | 2. sürümle aynı, kadran çekimi 0,7 sn uzadı |

Geçişte üç katman ayrı tutuldu:
- **İç mekân** (direksiyon, el, torpido): her piksel iki klip arasındaki hareket alanıyla kendi yerine kayar, aynı anda iki
  görüntü görünmez.
- **Cam üst kenarı ve tavan:** kenar drone klibindeki yerinden iç klipteki yerine kayar. Altında kalan tavan döşemesi yalnızca
  iç klipten gelir. Tavanın kendisi hareket yönünde bulanıklaşır ve iki klip arasında 3 karede değişir.
- **Camın arka-alt kenarı (sol):** iki klipte de eğik çizgi olarak ölçüldü. Sol alttan içeri kayar.

Denetim: yaklaşma hızı saniyede kare başına %2,6'dan 12 karede düşer, camın önünde 2–3 kare duraksar, içeride %0,5'e çıkar.
Siyah ya da donmuş kare yok. 106. karede bagaj demirinde çok kısa bir geçiş izi kaldı. Ses 0,67 sn öne kaydırıldı ve kulakla
dinlenmedi.

Öğrenilenler: farklı yükseklikten çekilmiş iki klip üst üste eritilerek bağlanmaz. Uzak nesneler hareket alanıyla, yakın
kenarlar (cam çerçevesi, direk) ayrı katman olarak kaydırılır. Bir klibin kendi hızı, çerçeveyi dışarıda bırakan bir bölgede
ölçülür; aksi hâlde hız eğrisi yanlış kurulur.
