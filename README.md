# Video Otomasyon

Fikirden yayına uzanan video üretim hattı. Akışı **n8n** yönetir; görüntü **Higgsfield**, ses **ElevenLabs**,
müzik **Suno**, içerik takvimi **Notion**, son rötuş **CapCut** tarafında yapılır. Hattı bir direktörün
yönettiği ajan takımı yürütür.

## Nereden başlanır

1. `docs/plan/index.html` dosyasını tarayıcıda aç — iş akışı, wireframe'ler ve model önerisi orada.
2. Onay bekleyen kararlar aynı sayfanın en üstünde listelenir.
3. Proje kuralları ve dosya haritası için `CLAUDE.md`.

## Klasörler

- `docs/` — plan paketi, karar günlüğü, araç bağlantı durumu
- `ajanlar/` — ajan takımı tanımı ve talimatları
- `web/ikinci-beyin/` — otomasyonun tüm süreçlerini anlatan sayfa (mobil uyumlu)
- `web/ajan-paneli/` — ajanların anlık durumunu gösteren pixel görünümlü panel
- `n8n/` — workflow kaynakları ve kurulum notları
- `referanslar/` — izlenen videoların analiz notları

## Güvenlik

API anahtarları bu depoya girmez. Anahtarlar yalnızca n8n kimlik bilgilerinde durur; `.env.example`
hangi anahtarların gerektiğini adlarıyla listeler.
