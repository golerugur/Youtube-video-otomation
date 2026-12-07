/* ======================================================================
   AJAN PANELİ — AYARLAR
   Bu dosya senindir. Paneli buradan değiştirirsin; panel.js'e dokunman
   gerekmez. Kaydettikten sonra sayfayı yenilemen yeterli.
   Ajanların adı, rolü ve departmanı burada DEĞİL: onların tek kaynağı
   ajanlar/takim.json dosyasıdır (değiştirince betikler/web-verisi-turet.ps1
   çalıştırılır). Burada yalnızca görünüm ve davranış ayarları durur.
   Gizli bilgi (anahtar, şifre, akış adresi) bu dosyaya YAZILMAZ; akış
   adresini panelin Ayar sekmesine girersin, tarayıcında saklanır.
   ====================================================================== */
window.PANEL_AYAR = {

  /* ---------- Genel ---------- */
  baslik: "AJAN PANELİ",
  depoAdresi: "https://github.com/golerugur/Youtube-video-otomation", // "Talimatını gör" bağlantısı için
  ikinciBeyinAdresi: "../ikinci-beyin/index.html",
  gunlukSiniri: 80,            // olay günlüğünde tutulan en çok satır

  /* ---------- Canlı veri (Faz 3'te bağlanır) ---------- */
  yenileme: {
    uretimSaniye: 30,          // koşu sürerken okuma aralığı
    onaySaniye: 300,           // onay beklenirken okuma aralığı
    zamanAsimiSaniye: 10       // akış bu sürede yanıt vermezse demo kipine düşer
  },

  /* ---------- Demo kipi ---------- */
  demo: {
    hiz: 1,                    // 1 = olağan, 2 = iki kat hızlı, 0.5 = yarı hız
    adimSaniye: 2.2,           // senaryodaki bir adımın ekranda kalma süresi
    kapiBeklemeAdim: 3,        // onay kapısında kaç adım beklenir (demo kendi onaylar)
    dongu: true,               // senaryo bitince baştan başlasın mı
    baslangicAdimi: 0          // sayfa açılınca senaryonun hangi adımından başlasın
  },

  /* ---------- Hareket ---------- */
  hareket: {
    acik: true,                // false: bütün animasyonlar kapanır
    devirMs: 700               // iş bir ajandan diğerine geçerken oynayan devir animasyonu
  },

  /* ---------- Renkler (piksel palet) ---------- */
  renk: {
    zemin: "#14162E", yuzey: "#1E2147", cizgi: "#3A3F7A",
    yazi: "#EFEDFF", soluk: "#A6A9D6",
    calisiyor: "#FFD23F", onay: "#4DE2E8", tamam: "#63E38A",
    hata: "#FF5A5F", devir: "#FF6BA8", bosta: "#A6A9D6", sirada: "#B9A6FF"
  },

  /* Departman şerit renkleri (takim.json'daki departman kodlarıyla eşleşir) */
  departmanRenk: {
    yonetim: "#EFEDFF", gelistirme: "#FFD23F", uretim: "#FF6BA8",
    post: "#7FA2FF", dagitim: "#63E38A"
  },

  /* Durum etiketleri (takim.json "durumlar" sırasıyla) */
  durumAd: {
    bosta: "BOŞTA", bekliyor: "SIRADA", calisiyor: "ÇALIŞIYOR",
    onay_bekliyor: "ONAY BEKLİYOR", tamam: "TAMAM", hata: "HATA"
  },

  /* ---------- Yazı tipi ---------- */
  /* Panel dış ağa bağımlı değildir; bilgisayarındaki yazı tiplerini kullanır.
     Pixelify Sans gibi bir piksel yazı tipi kuruluysa en başa onu yaz. */
  yaziTipi: '"Pixelify Sans","Cascadia Mono","Consolas","Lucida Console",ui-monospace,monospace',

  /* ---------- Karakterler ----------
     Her karakter 12 sütun × 14 satırlık harf haritasından çizilir.
     Nokta boş pikseldir; harfler renk anahtarıdır:
       h saç · s ten · e göz · c kıyafet · d pantolon · b ayakkabı · a aksesuar
     "govde" herkesin ortak kalıbıdır. Bir ajanın kalıbını değiştirmek için
     o ajanın "satir" alanına { satırNo: "12 karakter" } yaz (satırNo 0'dan başlar). */
  karakter: {
    olcek: 4,                  // 1 piksel ekranda kaç piksel olsun (masada)
    ortak: { s: "#F2C9A0", e: "#14162E", d: "#2B2F63", b: "#0B0C1C" },
    govde: [
      "....hhhh....",
      "...hhhhhh...",
      "...hssssh...",
      "...sesses...",
      "...ssssss...",
      "....ssss....",
      "..cccccccc..",
      ".cccccccccc.",
      ".sccccccccs.",
      ".sccccccccs.",
      "...dddddd...",
      "...dd..dd...",
      "...dd..dd...",
      "..bbb..bbb.."
    ],
    ajan: {
      /* kod:  h = saç rengi, c = kıyafet rengi, a = aksesuar rengi, satir = kalıp farkları */
      DIR: { h: "#2A2A3A", c: "#EFEDFF", a: "#FFD23F", satir: { 0: "...aaaaaa...", 1: "..aaaaaaaa..", 7: ".ccccaacccc." } }, // şapka + kravat
      STR: { h: "#7A4B2A", c: "#FFD23F", a: "#14162E", satir: { 3: "...saasas..." } },                                   // gözlük
      ARS: { h: "#D9D2C5", c: "#C9A227", a: "#4DE2E8", satir: { 8: ".scccccaacs.", 9: ".scccccaacs." } },               // büyüteç
      SEN: { h: "#B5651D", c: "#E2B93B", a: "#EFEDFF", satir: { 8: ".scaaaacccs.", 9: ".scaaaacccs." } },               // kâğıt
      GYO: { h: "#5B3A1E", c: "#FF6BA8", a: "#FFD23F", satir: { 0: "...aaaaaa...", 1: "..aaaaaaaa.." } },               // bere
      GOP: { h: "#1F1F2B", c: "#FF8FC0", a: "#4DE2E8", satir: { 2: "..ahssssha..", 3: "..asessesa.." } },               // kulaklık
      SES: { h: "#B5651D", c: "#E0559A", a: "#EFEDFF", satir: { 5: "....ssssa...", 6: "..ccccccac.." } },               // mikrofon
      MUZ: { h: "#EDEBFF", c: "#C04A8A", a: "#FFD23F", satir: { 8: ".sccaaccccs.", 9: ".scccaacccs." } },               // nota
      KUR: { h: "#3B2A4A", c: "#7FA2FF", a: "#EFEDFF", satir: { 8: ".scacacaccs." } },                                  // film şeridi
      EDT: { h: "#8A3B2A", c: "#5C7FE0", a: "#FFD23F", satir: { 3: "...saasas..." } },                                  // gözlük
      KLT: { h: "#1F1F2B", c: "#9DB8FF", a: "#63E38A", satir: { 7: ".cccccccacc.", 8: ".sccccccacs." } },               // onay rozeti
      YAY: { h: "#C8553D", c: "#63E38A", a: "#EFEDFF", satir: { 8: ".sccccaaccs.", 9: ".scccaacccs." } },               // megafon
      ANL: { h: "#2A2A3A", c: "#3FBF74", a: "#FFD23F", satir: { 8: ".scaccacccs.", 9: ".scacaacccs." } },               // grafik
      ARV: { h: "#6B6B7A", c: "#8FE0AE", a: "#C9A227", satir: { 8: ".scaaaaaacs.", 9: ".scaaaaaacs." } }                // klasör
    }
  }
};
