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
| WF-10 Orkestratör | `wf-10-orkestrator.js` | `UT2myp1ksAChv5wZ` | İskelet yayında: koşuyu 01 aşamasına alır ve bekletir. İki kez çalıştırıldı, çift kayıt oluşmadı |
| WF-20…23 Fikirden sahne planına, K1 | - | - | Sırada; Notion kimliği n8n'e girilince |

### WF-80 notları

- Panel sözleşmesi: `web/ajan-paneli/panel.js` dosyasının başındaki açıklama. Akış `fikir` sütununu ve hiçbir metin içeriğini döndürmez.
- CORS yalnızca `https://golerugur.github.io` ve `http://localhost:4173` için açıktır.
- "Botları yok say" açık: tarayıcı kimliği taşımayan istekler (düz `curl`) 403 alır.
- Adres panelin Ayar sekmesine bir kez girilir ve tarayıcıda saklanır.

### Açık işler

- WF-00, WF-10 ve WF-80 ayarlarında "Error Workflow" olarak WF-90 henüz seçilmedi; aşama akışlarıyla birlikte bağlanacak.
- Tablolarda sınamadan kalan kayıtlar var: koşu #1 "Hat sınaması" (`runs`, `agent_state`, `agent_events`) ve
  `agent_events` içinde `hata:deneme-1` anahtarlı satır (koşu 0; panelde görünmez).
- WF-00 formunun adresi rastgele bir yoldur ve parola korumasızdır; adresi bilen koşu açabilir.
