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
görünüyor, rakamlar doğru ve tek ibre var mı; yakıt göstergesi yerinde mi; ışık yönü iki karede aynı mı; yazı, amblem,
okunur plaka yok mu; el beş parmaklı mı.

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

## D-1 tarifi (drone)

```text
Ultra-realistic vertical aerial photograph, a real frame from a small consumer camera drone, not CGI. The exact yellow
classic car from the reference images drives alone on a long, perfectly straight two-lane asphalt road across a wide dry
Anatolian steppe, late afternoon, low warm sun from the left. The drone flies about four metres high and eight metres
behind the car, on its right side, so we see the car from the rear right three-quarter angle, driving away from us towards
the horizon. The car is in the right-hand lane and fills about half of the frame width. Its right passenger window is
rolled fully down and open. Keep the car identical to the references: lemon yellow body, extremely low stance, white
wheels with chrome caps and whitewall tyres, white external sun visor above the windscreen, chrome roof rack with wooden
slats, chrome side trim, black running boards. A driver is only a dark shape behind the wheel. The road runs to a distant
vanishing point in the upper third, faint blue mountains, a few poplars, thin dust behind the rear wheels, light haze.
Natural documentary colours, slight sensor noise, mild motion blur on the road surface, sharp car. No other vehicles. No
text, no logos, no badges, blank licence plate, no watermark.
```

## D-2 tarifi (içeride)

```text
Ultra-realistic vertical photograph inside the same yellow classic car, a real frame from a small camera that has just
come in through the open right passenger window and looks across the empty passenger seat at the dashboard. Keep the
interior identical to the references: painted yellow metal dashboard, thin black steering wheel rim with a horizontal
chrome bar and chrome horn half-ring, vertical ribbed yellow grilles on both sides of one round speedometer with a chrome
bezel, a small separate square chrome fuel gauge to its right, black car radio, small metal toggle switches, a red hazard
switch, yellow glovebox lid with a chrome strip, open shelf below glowing orange, dark green tint band across the top of
the windscreen. The speedometer is the hero: large, sharp, close to the centre of the frame, fully visible and not
covered by the steering wheel, with exactly the dial of the reference drawing: black face, white numbers 20 40 60 80 100
120 140 160, one thin white needle. The driver's left hand, in a plain dark jacket sleeve, rests on top of the steering
wheel; no face visible. Through the windscreen: the same straight empty steppe road in low late afternoon sun. Real dust,
small scratches, worn paint, natural light, documentary colours, slight sensor noise. No text except the dial numbers, no
logos, no badges, no stickers, no watermark.
```

## Klip A tarifi (başlangıç D-1, bitiş D-2, 8 sn)

```text
One continuous FPV drone shot, no cuts. The small drone glides behind the yellow classic car at the same speed, then
drops lower, moves up along the right side of the car, turns towards the open passenger window and flies smoothly through
it into the cabin, slowing down until it hovers in front of the dashboard and the round speedometer. The car keeps driving
straight at a calm constant speed the whole time. Real footage, natural light, small natural camera shake, real motion
blur. The car keeps exactly the same shape and colour. Sound: wind and a distant air-cooled engine outside; as the camera
passes the window the wind drops and becomes muffled cabin hum and light rattles. No music, no voices, no speech, no text.
```

## Klip B tarifi (başlangıç D-2, 8 sn)

```text
One continuous shot inside the moving car, no cuts. The camera is locked and keeps the same framing; only a very slight
engine vibration. The speedometer is broken: its thin white needle spins clockwise round and round the whole dial without
stopping, fast, like a small fan. The dial, the numbers, the dashboard and the steering wheel stay perfectly still, sharp
and unchanged; only the needle moves. The road outside passes by calmly. After about four seconds the driver's hand leaves
the steering wheel and knocks twice on top of the yellow dashboard, above the gauge, never covering the dial, then goes
back to the wheel. At the knocks the needle stops dead for one second, then spins again, even faster. Real footage,
natural light. Sound: muffled cabin hum, a soft whirring from the gauge, two knocks on metal, a moment of quiet, then the
whirring returns louder. No music, no voices, no speech, no text.
```

## Kurgu

A ve B uç uca, ortak kareden birleşir (16 sn); tekrar eden kare atılır, parlaklık ve renk farkı eşitlenir, kabin sesi iki
klip arasında 0,3 sn çapraz geçirilir. Sonra FFmpeg ile ses dengesi (−14 LUFS), 1080×1920, 30 kare/sn. Veo tarif
yasaklasa da konuşma ekleyebiliyor; ses frekans görüntüsüyle denetlenir, konuşma varsa o aralık kesilir.

İbre bozuk çıkarsa klip yenilenmez; ibre `kadran-ibresiz.svg` çizimine göre FFmpeg ile işlenir (kredisiz). Ters yöne
dönüş de istenirse aynı yolla eklenir.
