# Referans analizi: Higgsfield — "How To Make AI Animation That Doesn't Look Generic (Full Breakdown)"

- Kaynak: https://www.youtube.com/watch?v=mu_8D93Dkik (Higgsfield AI / Higgsfield Animation, 39 dk, 24 Kasım 2026)
- İstem: İ-005 (`docs/istemler.md`)
- Tam rehber: `referanslar/below-the-surface-animasyon-rehberi.html`
- Özgün istem ve varlıklar (ekibin paylaşımı): https://higgsfield.ai/s/below-the-surface-higgsfieldai-yDmoQW

## Yöntem ve sınırlar

Otomatik İngilizce altyazının tamamı, bölüm başlıkları, açıklama metni ve on kadar düşük çözünürlüklü kare
üzerinden analiz edildi. Video kare kare izlenmedi; ekrandaki istem metinleri okunamadı. Altyazıdaki bozuk araç
adları açıklama metnine göre düzeltildi (Seedance 2.5, ElevenLabs, Soul 2.0). "Seedream 5.0" adı altyazıdan
çıkarımdır.

## Hat (videodaki sıra)

1. Claude senaryoyu inceler ve tüm istemleri yazar; insan kritik ifadeleri denetler.
2. Soul 2.0 ile 4'lü partilerle karakter, araç, mekân; her turda tek sorun adlandırılıp istem değiştirilir.
3. Seedream 5.0 ile yüz bir görselden, gövde ve kıyafet diğerinden alınıp birleştirilir.
4. Sanatçı elle boyar (paintover): yüz, kask, kayış, vizör, doku, kir, karartma.
5. Seedance 2.5 ile video karakter sayfası (yakın plan + 360° + replik + eylem), araç 360° sayfası, aksiyon referansı.
6. Senaryo + oyunculuk notu → çekim listesi (replik, açı, eylem, süre).
7. Sahne bölünür; 480p taslak, 4'lü parti; farklı üretimlerden çekim seçilip ilk kurgu yapılır.
8. ElevenLabs: özel ses (Jennie, robot) ve kütüphane sesi (Emily); köşeli parantezli notlar, sabit süre yok, kayıt seçimi.
9. Recreate ile aynı kurulum geri çağrılır, ses girdileri eklenir, çekim çekim 1080p yeniden üretilir.
10. Kurgu: kırpma, tepkilere zaman tanıma.

## Hattımız için çıkarımlar (öneri, karar değil)

- Kalite insan seçiminden geliyor: paintover, çekim seçimi ve kayıt seçimi onay kapılarına (K1/K2/K3) denk düşer.
- İki aşamalı üretim (taslak → karar → yüksek çözünürlük) kredi tüketimini düşürür.
- Ses, nihai görsel üretimden önce gelir; aşama sırası plan paketinde buna göre gözden geçirilebilir.
- Seedance ses girdisini birebir korumuyor (duraklama ekliyor, hızlandırıyor); kalite kontrolde dinleme adımı gerekir.
- Model kullanımı (Soul 2.0, Seedream 5.0, Seedance 2.5) Higgsfield model önerisine girdidir; seçim kullanıcı onayına tabidir.
