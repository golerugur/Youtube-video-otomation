/* ======================================================================
   AJAN PANELİ — DEMO SENARYOSU
   Panel n8n durum akışına bağlı değilken bu senaryoyu oynatır. Rakamlar
   ÖRNEKTİR: gerçek kredi, süre ya da video değildir.
   Her adım bir öncekinin üstüne yazılır. Alanlar:
     asama : süren aşama ("01"…"10")
     ajan  : { KOD: [durum, eldeki iş, [yapılan, toplam]] }
             durumlar: bosta · bekliyor · calisiyor · onay_bekliyor · tamam · hata
     kapi  : { K1: "bekliyor" | "verildi" }
     emir  : Direktör'ün iş emri panosundaki yazı
     olay  : [ajan, tür, metin, hedefAjan]  (tür: bilgi · devir · onay · hata)
             birden çok olay için dizi içinde dizi yaz
     kredi : { KOD: harcanan Higgsfield kredisi }   karakter: { KOD: harcanan ElevenLabs karakteri }
     tekrar: yeniden deneme yapan ajanın kodu
   Adım eklemek, silmek ya da sırasını değiştirmek serbest.
   ====================================================================== */
window.PANEL_DEMO = {
  kosu: {
    no: 12,
    baslik: "Derin denizde ışık üreten canlılar",
    higgsfield: 707.85,      // başlangıç bakiyesi (örnek)
    elevenlabs: 130399,      // kalan karakter (örnek)
    notion: ""               // boşsa "Notion'da incele" düğmesi pasif kalır
  },
  adimlar: [
    { asama: "01", emir: "Stratejist: fikri brife çevir",
      ajan: { DIR: ["calisiyor", "Koşu #012 açıldı"], STR: ["calisiyor", "Brif yazılıyor"], ARV: ["calisiyor", "Koşu klasörü açılıyor"] },
      olay: [["DIR", "bilgi", "Koşu #012 açıldı: formdan fikir geldi"], ["DIR", "devir", "İş emri: brif", "STR"]] },
    { asama: "01", ajan: { STR: ["tamam", "Brif teslim edildi"], ARV: ["bosta", ""] },
      olay: ["STR", "bilgi", "Brif hazır: hedef kitle, vaat, kanca yönü, 40 sn"] },

    { asama: "02", emir: "Araştırmacı: brifteki iddiaları kaynağıyla doğrula",
      ajan: { ARS: ["calisiyor", "İddialar doğrulanıyor", [2, 6]] },
      olay: ["STR", "devir", "Brif devredildi", "ARS"] },
    { asama: "02", ajan: { ARS: ["calisiyor", "İddialar doğrulanıyor", [5, 6]] },
      olay: ["ARS", "bilgi", "5 iddia kaynağıyla kayda geçti, 1 iddia çıkarıldı"] },
    { asama: "02", ajan: { ARS: ["tamam", "Bilgi notu teslim edildi"] },
      olay: ["ARS", "bilgi", "Kaynaklı bilgi notu hazır; 2 referans kalıbı eklendi"] },

    { asama: "03", emir: "Senarist: 4 blok, 8 çekim; rubrik 80 ve üstü",
      ajan: { SEN: ["calisiyor", "Senaryo yazılıyor", [1, 4]] },
      olay: ["ARS", "devir", "Bilgi notu devredildi", "SEN"] },
    { asama: "03", ajan: { SEN: ["calisiyor", "Rubrikle puanlanıyor", [4, 4]] },
      olay: ["SEN", "bilgi", "İlk taslak: rubrik 74/100, kanca zayıf"] },
    { asama: "03", tekrar: "SEN", ajan: { SEN: ["calisiyor", "Kanca yeniden yazılıyor", [4, 4]] },
      olay: ["SEN", "bilgi", "Yeniden yazım 1/2: ilk 3 saniye değişti"] },
    { asama: "03", kapi: { K1: "bekliyor" }, emir: "K1 bekleniyor: senaryo onayı sende",
      ajan: { SEN: ["onay_bekliyor", "Senaryo K1'de · rubrik 86"], DIR: ["onay_bekliyor", "K1 · senaryo onayı"] },
      olay: ["DIR", "onay", "K1 e-postası gönderildi: senaryo özeti, rubrik 86/100"] },
    { asama: "03", kapi: { K1: "verildi" },
      ajan: { SEN: ["tamam", "Senaryo onaylandı"], DIR: ["calisiyor", "Üretim iş emirleri"] },
      olay: ["DIR", "onay", "K1 onayı geldi (demo kendi onaylar)"] },

    { asama: "04", emir: "Görsel Yönetmen: çekim listesi ve stil kılavuzu",
      ajan: { GYO: ["calisiyor", "Çekim listesi yazılıyor", [3, 8]], GOP: ["bekliyor", "Çekim listesini bekliyor"], SES: ["bekliyor", "Ses brifini bekliyor"], MUZ: ["bekliyor", "Müzik brifini bekliyor"] },
      olay: ["SEN", "devir", "Onaylı senaryo devredildi", "GYO"] },
    { asama: "04", ajan: { GYO: ["tamam", "Çekim listesi teslim edildi"] },
      olay: ["GYO", "bilgi", "8 çekim, stil kılavuzu, ses ve müzik brifi hazır"] },

    { asama: "05", emir: "Üç kol birlikte: ses, müzik, kareler",
      ajan: { GOP: ["calisiyor", "Kare tahmini alınıyor"], SES: ["calisiyor", "Anlatım seslendiriliyor"], MUZ: ["calisiyor", "Kütüphane taranıyor"] },
      olay: [["GYO", "devir", "Çekim listesi devredildi", "GOP"], ["GYO", "devir", "Ses brifi devredildi", "SES"], ["GYO", "devir", "Müzik brifi devredildi", "MUZ"]] },
    { asama: "05", karakter: { SES: 612 }, kredi: { GOP: 5 },
      ajan: { GOP: ["calisiyor", "Kareler üretiliyor", [3, 8]], SES: ["tamam", "Ses ve altyazı teslim edildi"], MUZ: ["calisiyor", "Parça seçiliyor"] },
      olay: ["SES", "bilgi", "Anlatım sesi 38,4 sn; altyazı kelime zamanlarından çıkarıldı"] },
    { asama: "05", kredi: { GOP: 5 },
      ajan: { GOP: ["calisiyor", "Kareler üretiliyor", [6, 8]], MUZ: ["tamam", "Parça ve lisans kaydı teslim edildi"] },
      olay: ["MUZ", "bilgi", "Kütüphaneden parça seçildi; lisans kaydı tamam"] },
    { asama: "05", kredi: { GOP: 4 }, kapi: { K2: "bekliyor" }, emir: "K2 bekleniyor: kareler ve klip bütçesi sende",
      ajan: { GOP: ["onay_bekliyor", "Kareler hazır, K2 yanıtı bekleniyor", [8, 8]], DIR: ["onay_bekliyor", "K2 · kare ve bütçe onayı"], KUR: ["bekliyor", "Klipleri bekliyor"] },
      olay: ["DIR", "onay", "K2 e-postası gönderildi: 8 kare hazır, klipler için tahmin 80 kr"] },
    { asama: "05", kapi: { K2: "verildi" }, emir: "Görüntü Operatörü: onaylı kareleri kliplere çevir",
      ajan: { GOP: ["calisiyor", "Klipler üretiliyor", [0, 8]], DIR: ["calisiyor", "Bütçe izleniyor"] },
      olay: ["DIR", "onay", "K2 onayı geldi (demo kendi onaylar)"] },
    { asama: "05", kredi: { GOP: 50 },
      ajan: { GOP: ["calisiyor", "Klipler üretiliyor", [5, 8]] },
      olay: ["GOP", "bilgi", "5 klip hazır; 3 iş sürüyor"] },
    { asama: "05", ajan: { GOP: ["hata", "Klip 6: zaman aşımı"] },
      olay: ["GOP", "hata", "Klip 6 zaman aşımına uğradı; yeniden göndermeden önce iş durumu soruluyor"] },
    { asama: "05", kredi: { GOP: 30 }, tekrar: "GOP",
      ajan: { GOP: ["tamam", "8 klip teslim edildi"] },
      olay: ["GOP", "bilgi", "Klip 6 aslında bitmiş: çift üretim yapılmadı. 8/8 klip hazır"] },

    { asama: "06", emir: "Kurgucu: kaba kurgu ve CapCut teslim paketi",
      ajan: { KUR: ["calisiyor", "Zaman çizelgesi kuruluyor", [3, 8]], ARV: ["calisiyor", "Varlıklar Drive'a kopyalanıyor"] },
      olay: ["GOP", "devir", "Klipler devredildi", "KUR"] },
    { asama: "06", ajan: { KUR: ["tamam", "Kaba kurgu ve teslim paketi hazır"], ARV: ["bosta", ""] },
      olay: ["KUR", "bilgi", "Kaba kurgu 39,2 sn; teslim paketi Drive'da"] },

    { asama: "07", emir: "Son rötuş sende: CapCut'ta bitir, dosyayı Drive'a bırak",
      ajan: { EDT: ["calisiyor", "Rötuş listesi çıkarılıyor"] },
      olay: ["KUR", "devir", "Kaba kurgu devredildi", "EDT"] },
    { asama: "07", ajan: { EDT: ["bekliyor", "Bitmiş dosya Drive'da bekleniyor"] },
      olay: ["EDT", "bilgi", "Rötuş listesi gönderildi: altyazı stili, geçişler, ses dengesi"] },
    { asama: "07", ajan: { EDT: ["tamam", "Bitmiş video kayda alındı"] },
      olay: ["EDT", "bilgi", "Bitmiş dosya Drive'da görüldü ve kayda alındı"] },

    { asama: "08", emir: "Kalite Kontrol: 10 ölçütlü rubrik",
      ajan: { KLT: ["calisiyor", "Rubrik puanlanıyor", [6, 10]] },
      olay: ["EDT", "devir", "Bitmiş video devredildi", "KLT"] },
    { asama: "08", kapi: { K3: "bekliyor" }, emir: "K3 bekleniyor: yayın onayı sende",
      ajan: { KLT: ["tamam", "Kalite raporu: 88/100"], DIR: ["onay_bekliyor", "K3 · yayın onayı"] },
      olay: [["KLT", "bilgi", "Kalite raporu 88/100: geçti"], ["DIR", "onay", "K3 e-postası gönderildi: bitmiş video ve kalite raporu"]] },
    { asama: "08", kapi: { K3: "verildi" }, ajan: { DIR: ["calisiyor", "Yayın iş emri"] },
      olay: ["DIR", "onay", "K3 onayı geldi (demo kendi onaylar)"] },

    { asama: "09", emir: "Yayıncı: yayın paketi; yapay zekâ etiketi açık",
      ajan: { YAY: ["calisiyor", "Yayın paketi hazırlanıyor"] },
      olay: ["KLT", "devir", "Onaylı video devredildi", "YAY"] },
    { asama: "09", ajan: { YAY: ["tamam", "Yayın paketi teslim edildi"] },
      olay: ["YAY", "bilgi", "Başlık, açıklama, etiketler, kapak ve yayın saati hazır"] },

    { asama: "10", emir: "Analist ve Arşivci: ölçüm, öğrenme notu, arşiv",
      ajan: { ANL: ["bekliyor", "24 saatlik ölçüm bekleniyor"], ARV: ["calisiyor", "Dosyalar arşive kaldırılıyor"] },
      olay: ["YAY", "devir", "Yayın bağlantısı devredildi", "ANL"] },
    { asama: "10", ajan: { ANL: ["calisiyor", "Öğrenme notu yazılıyor"], ARV: ["tamam", "Arşiv kaydı tamam"] },
      olay: ["ARV", "bilgi", "Varlık dökümü ve Notion kaydı kapatıldı"] },
    { asama: "10", bitti: true, emir: "Koşu #012 kapandı",
      ajan: { ANL: ["tamam", "Öğrenme notu teslim edildi"], DIR: ["tamam", "Kapanış raporu yazıldı"] },
      olay: [["ANL", "bilgi", "Öğrenme notu bir sonraki brife taşındı"], ["DIR", "bilgi", "Koşu #012 kapandı"]] }
  ]
};
