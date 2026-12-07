# n8n kaynakları

Bu klasör n8n'de çalışan akışların kaynak kodunu (Workflow SDK) ve kurulum notlarını tutar.
Depo herkese açıktır: akış adresleri (webhook yolları), e-posta adresleri ve kimlik bilgileri buraya yazılmaz.
Kaynaklardaki `DURUM_YOLU` gibi büyük harfli adlar yer tutucudur; gerçek değer yalnızca n8n'deki akışta durur.

## Yerleşim

- Proje: kişisel proje. Klasör: **Video Otomasyon**.
- n8n planı: deneme sürümü (KR-018); akışlar tek çalıştırmada 5 dakikayı aşmayacak biçimde tasarlanır.

## Durum tabloları (n8n Data Tables)

| Tablo | Kimlik | Satır | Sütunlar |
|---|---|---|---|
| `runs` | `1Nr0n0VYEhh2xTnN` | Video başına bir | kosu_no, baslik, fikir, asama, durum, bitti, emir, kapi_k1, kapi_k2, kapi_k3, higgsfield, elevenlabs, tavan, baslangic, notion |
| `agent_state` | `75M2smY6z53YPM3z` | Koşu ve ajan başına bir | anahtar (`<kosu_no>:<kod>`), kosu_no, kod, durum, is_metni, yapilan, toplam, kredi, karakter, tekrar, sure_sn |
| `agent_events` | `1mbFOzABJWWpD95b` | Olay başına bir | anahtar (çift kaydı önler), kosu_no, zaman, ajan, tur, metin, hedef, asama |
| `jobs` | `hRWzOFlgK0WeI1Dr` | Dış iş başına bir | adim_anahtari, kosu_no, servis, is_kimligi, durum, tahmini_kredi, gercek_kredi, cikti_adresi |

Çift kayıt kuralı: yazan akışlar `anahtar` / `adim_anahtari` sütunu üzerinden "varsa güncelle, yoksa ekle" (upsert) kullanır.

## Akışlar

| Kod | Dosya | n8n kimliği | Durum |
|---|---|---|---|
| WF-80 Durum akışı | `wf-80-durum-akisi.js` | `qOYReLyRCIWthpy1` | Yayında (7 Aralık 2026). Boş tablolarla ve örnek veriyle sınandı |
| WF-90 Hata yakalayıcı | `wf-90-hata-yakalayici.js` | `PLf3bickmmCBkQrp` | Yayında. Örnek hatayla sınandı: olay günlüğe yazıldı; e-posta adımı sınamada gerçek gönderim yapmadı |
| WF-00 Giriş | `wf-00-giris.js` | `ICsMydME2XITenTr` | Yayında. Örnek fikirle sınandı: koşu #1 "Hat sınaması" açıldı |
| WF-10 Orkestratör | `wf-10-orkestrator.js` | `CXJnbVd11pzZZq7X` | Yayında: 01 → 02 → 03 → K1 e-posta onayı → 04. Koşu #2 01 adımında Anthropic kimliği reddedildiği için durdu. Koşu #3 hazır çıktılarla uçtan uca geçti: 01–03, K1 e-posta onayı, 04 (İ-027, İ-028). İlk iskelet `UT2myp1ksAChv5wZ` kullanım dışı |
| WF-20…23 Ajan adımı | `wf-2x-ajan-adimi.js` | `XgvoMEv8aU8OBWV8` | Yayında. Tablo yazmaları ve talimat okuma çalıştı; Claude çağrısı "Authorization failed" verdi (n8n'deki Anthropic kimliği). Geçici "Çıktı hazır mı?" dalı: aşamanın çıktısı `outputs` tablosunda varsa Claude çağrılmaz (İ-027); koşu #3 ile çalıştı |

### WF-80 notları

- Panel sözleşmesi: `web/ajan-paneli/panel.js` dosyasının başındaki açıklama. Akış `fikir` sütununu ve hiçbir metin içeriğini döndürmez.
- CORS yalnızca `https://golerugur.github.io` ve `http://localhost:4173` için açıktır.
- "Botları yok say" açık: tarayıcı kimliği taşımayan istekler (düz `curl`) 403 alır.
- Adres panelin Ayar sekmesine bir kez girilir ve tarayıcıda saklanır.

Plandan sapma (İ-025 ve Claude'un yöntem kararı): aşama başına ayrı akış yerine tek "ajan adımı" akışı var;
orkestratör onu dört kez farklı girdiyle çağırır. Talimatlar akışa gömülmez, yayınlanan depodan okunur.
Çıktılar Notion yerine geçici olarak `outputs` tablosuna (`b2074JS8NhjWnCxD`: anahtar, kosu_no, asama, kod,
durum, ozet, icerik) yazılır.

### Açık işler

- **Engel:** n8n'deki "Anthropic account" kimliği Claude çağrısında reddediliyor (7 Aralık 2026, koşu #2).
  Kullanıcı düzeltemedi ve adımın atlanmasını istedi (İ-026). Gerçek koşu sınaması kimlik çalışana kadar ertelendi.
- Claude düğümü hata verince ajan durumu artık "hata" olur ve özet panele yazılır (düzeltme yayınlandı; gerçek koşuyla sınanmadı).
- Hata başına tek e-posta (İ-035): ajan adımının hata yakalayıcı bağı kaldırıldı; koşu #6 ile sınandı, WF-90 bir kez çalıştı.
- Koşu #3 (hazır çıktılarla, İ-027, İ-028): 01–03, K1 e-postası, onay dalı ve 04 adımı çalıştı; koşu "üretim hattı kurulmadı" emriyle 04 aşamasında duruyor. Çift kayıt sınaması yapıldı (İ-036): koşu #3 yeniden çalıştırıldı, `agent_state`, `agent_events` ve `runs` satır sayıları değişmedi.
- Yeniden çalıştırma olay zamanını artık ezmiyor (İ-038: "Önceki olay" ve "Önceki başlangıç olayı" düğümleri; koşu #3 ile sınandı). Adım olayında sonuç metni değişirse yeni zaman yazılır. Koşu #3'ün olay zamanları düzeltmeden önceki sınamalarda ezildi; ilk an `createdAt` alanında.
- Ajan adımı eksik girdiyle (koşu numarası, aşama, kod, alt ajan) çalıştırılırsa tabloya yazmadan durur (İ-037, "Girdiyi denetle"; boş ve geçerli girdiyle sınandı). Düzeltmeden önce yazılmış boş satırı kullanıcı sildi (İ-039).
- Direktör satırı K1 yanıtından sonra güncelleniyor (İ-029). Onay tarafı koşu #4, ret tarafı koşu #5 ile çalıştı.
- Koşu #4 (İ-031): kullanıcı "Geri gönder"e bastığını bildirdi, n8n yanıtı "approved: true" olarak kaydetti; neden bilinmiyor. Koşu onay dalına girdi, 04 adımında Anthropic kimliği reddedildiği için hatayla durdu. Ret dalı koşu #5 ile sınandı (İ-033): K1 "geri_gonderildi", koşu durdu, 04 çalışmadı. Koşu #4'teki onay kaydı yinelenmedi; bağlantı taraması olasılığı zayıf ama dışlanmadı. Koşu #3'ün Direktör satırı eski hâliyle "onay_bekliyor" kaldı.
- n8n içindeki Claude çağrısı hâlâ sınanmadı; hazır çıktı dalı bunun yerine geçmez.
- Çalıştırma süresi (5 dakika sınırı) ve Claude API maliyeti ölçülmedi.
- Sınama kayıtları (İ-040, 8 Aralık 2026): `runs` boşaltıldı; `agent_state` (19), `agent_events` (32) ve `outputs` (13) hâlâ dolu. **Risk:** koşu numarası `runs` tablosundan türediği için yeni koşular #1'den başlar; eski `outputs` satırları aynı numaralı yeni koşuda hazır çıktı sayılır (3., 4., 5. koşu), eski durum ve olaylar da yeni koşulara karışır. Üç tablo boşaltılmadan yeni koşu açılmamalı.
- WF-00 formunun adresi rastgele bir yoldur ve parola korumasızdır; adresi bilen koşu açabilir.
- Notion kimliği girilince çıktılar Videolar veritabanına da yazılacak.
