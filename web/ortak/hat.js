/* Üretim hattı: 10 aşama ve 3 onay kapısı.
   Kaynak: docs/plan/index.html bölüm 04 ve 05 (onaylı plan). Ajan Paneli ve İkinci Beyin bu dosyayı okur.
   Plan değişirse yalnızca burası güncellenir. Ajan kodları ajanlar/takim.json ile aynıdır. */
window.VO_HAT = {
  asamalar: [
    { no: "01", ad: "Fikir ve brif",    departman: "gelistirme", ajanlar: ["STR"],               akis: "WF-20", arac: "n8n formu, Claude, Notion",            girdi: "Fikir, öğrenme notları",            cikti: "Brif" },
    { no: "02", ad: "Araştırma",        departman: "gelistirme", ajanlar: ["ARS"],               akis: "WF-21", arac: "Claude web araması, Notion Referanslar", girdi: "Brif",                              cikti: "Kaynaklı bilgi notu" },
    { no: "03", ad: "Senaryo",          departman: "gelistirme", ajanlar: ["SEN"],               akis: "WF-22", arac: "Claude",                                girdi: "Brif, bilgi notu",                  cikti: "Senaryo ve rubrik puanı",           kapi: "K1" },
    { no: "04", ad: "Sahne planı",      departman: "uretim",     ajanlar: ["GYO"],               akis: "WF-23", arac: "Claude",                                girdi: "Onaylı senaryo",                    cikti: "Çekim listesi, stil kılavuzu, ses ve müzik brifi" },
    { no: "05", ad: "Üretim",           departman: "uretim",     ajanlar: ["GOP", "SES", "MUZ"], akis: "WF-24", arac: "Higgsfield, ElevenLabs, Suno kütüphanesi", girdi: "Çekim listesi, ses ve müzik brifi", cikti: "Kareler, klipler, ses, altyazı, müzik", kapi: "K2" },
    { no: "06", ad: "Kurgu",            departman: "post",       ajanlar: ["KUR"],               akis: "WF-25", arac: "Kaba kurgu motoru, GitHub",             girdi: "Klipler, ses, müzik, altyazı",      cikti: "Kaba kurgu, CapCut teslim paketi" },
    { no: "07", ad: "Son rötuş",        departman: "post",       ajanlar: ["EDT"],               akis: "WF-26", arac: "CapCut masaüstü (sen)",                 girdi: "Kaba kurgu, rötuş listesi",         cikti: "Bitmiş video dosyası" },
    { no: "08", ad: "Kalite kontrol",   departman: "post",       ajanlar: ["KLT"],               akis: "WF-27", arac: "Claude, ölçüm aracı",                   girdi: "Bitmiş video, senaryo",             cikti: "Kalite raporu",                     kapi: "K3" },
    { no: "09", ad: "Yayın",            departman: "dagitim",    ajanlar: ["YAY"],               akis: "WF-28", arac: "Notion, sonra YouTube",                 girdi: "Onaylı video",                      cikti: "Yayın paketi, yayın bağlantısı" },
    { no: "10", ad: "Analiz ve arşiv",  departman: "dagitim",    ajanlar: ["ANL", "ARV"],        akis: "WF-29", arac: "Notion, Drive",                         girdi: "Yayın ölçümleri, tüm çıktılar",     cikti: "Öğrenme notu, arşiv kaydı" }
  ],
  /* "sonra": kapı hangi aşamadan sonra gelir. K2, 05 Üretim'in içindedir: kareler bitince beklenir. */
  kapilar: [
    { kod: "K1", ad: "Senaryo onayı",        sonra: "03", donus: "03 Senaryo",                          ozet: "Senaryo özeti, rubrik puanı ve Notion bağlantısı e-postayla gelir." },
    { kod: "K2", ad: "Kare ve bütçe onayı",  sonra: "05", donus: "04 Sahne planı ya da kare yenileme", ozet: "Kareler ve klipler için tahmini kredi önüne gelir. Pahalı adım videodur; onay ondan önce istenir." },
    { kod: "K3", ad: "Yayın onayı",          sonra: "08", donus: "06 Kurgu ya da 07 Son rötuş",        ozet: "Bitmiş video ve kalite raporu. Onayın olmadan hiçbir video yayınlanmaz." }
  ]
};
