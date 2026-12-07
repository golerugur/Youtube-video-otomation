/* ======================================================================
   AJAN PANELİ — MOTOR
   Ayarların tamamı ayarlar.js dosyasındadır; bu dosyada değiştirmen
   gereken bir şey yok. Yine de oynamak istersen sabitler hemen aşağıda.

   Veri kaynakları
     DEMO  : veri/demo.js içindeki senaryo adım adım oynatılır.
     CANLI : Ayar sekmesine girilen n8n durum akışı (WF-80) okunur.
             Beklenen JSON (TASLAK; Faz 3'te kesinleşir):
             { "kosu":   { "no": 12, "baslik": "…", "asama": "05", "bitti": false,
                           "higgsfield": 693, "elevenlabs": 130000,
                           "baslangic": "2026-12-07T14:00:00Z", "notion": "https://…" },
               "kapi":   { "K1": "verildi", "K2": "bekliyor" },
               "emir":   "…",
               "ajanlar":[ { "kod": "GOP", "durum": "calisiyor", "is": "…", "yapilan": 5,
                             "toplam": 8, "kredi": 14, "sure_sn": 360, "tekrar": 0 } ],
               "olaylar":[ { "zaman": "2026-12-07T14:32:00Z", "ajan": "GOP", "tur": "bilgi",
                             "metin": "…", "hedef": "KUR", "asama": "05" } ] }
   Akıştan gelen her metin ekrana düz yazı olarak basılır (HTML olarak yorumlanmaz).
   ====================================================================== */
(function () {
  "use strict";

  /* ---------- Sabitler ---------- */
  var DEMO_ADIM_SANIYE = 95;                 // demo saatinde bir adımın temsil ettiği süre
  var ANAHTAR_AKIS = "vo.panel.akis";        // tarayıcıda saklanan akış adresi
  var ANAHTAR_HAREKET = "vo.panel.hareket";  // "0" ise hareket kapalı
  var BALON = { onay_bekliyor: "?", hata: "!", tamam: "✓", bekliyor: "…" };
  /* ------------------------------ */

  var A = window.PANEL_AYAR, T = window.VO_TAKIM, H = window.VO_HAT, D = window.PANEL_DEMO;
  var $ = function (id) { return document.getElementById(id); };

  function el(etiket, sinif, metin) {
    var d = document.createElement(etiket);
    if (sinif) d.className = sinif;
    if (metin != null) d.textContent = metin;
    return d;
  }
  function temizle(d) { while (d.firstChild) d.removeChild(d.firstChild); }
  function sayi(n) { return Number(n).toLocaleString("tr-TR", { maximumFractionDigits: 2 }); }
  function ikiHane(n) { return (n < 10 ? "0" : "") + n; }
  function saat(t) { return ikiHane(t.getHours()) + ":" + ikiHane(t.getMinutes()); }
  function sureYaz(sn) {
    sn = Math.max(0, Math.round(sn));
    return ikiHane(Math.floor(sn / 3600)) + ":" + ikiHane(Math.floor(sn % 3600 / 60)) + ":" + ikiHane(sn % 60);
  }
  function guzel(anahtar) { return (T.etiketler && T.etiketler[anahtar]) || String(anahtar).replace(/_/g, " "); }
  function guvenliAdres(u, yerelOlur) {
    try {
      var x = new URL(u);
      if (x.protocol === "https:") return true;
      return !!yerelOlur && x.protocol === "http:" && (x.hostname === "localhost" || x.hostname === "127.0.0.1");
    } catch (e) { return false; }
  }
  function sakla(anahtar, deger) {
    try { if (deger == null) localStorage.removeItem(anahtar); else localStorage.setItem(anahtar, deger); } catch (e) { /* özel sekme */ }
  }
  function oku(anahtar) { try { return localStorage.getItem(anahtar); } catch (e) { return null; } }

  if (!A || !T || !H || !D) {
    var u = $("uyari");
    u.hidden = false;
    u.textContent = "Veri dosyası eksik: " +
      [!T && "../ortak/takim.js", !H && "../ortak/hat.js", !A && "ayarlar.js", !D && "veri/demo.js"].filter(Boolean).join(", ") +
      ". takim.js için betikler/web-verisi-turet.ps1 çalıştırılır.";
    return;
  }

  var AJAN = {};
  T.ajanlar.forEach(function (a) { AJAN[a.kod] = a; });
  var DEP = {};
  T.departmanlar.forEach(function (d) { DEP[d.kod] = d; });

  /* ---------- Tema: ayarlar.js -> CSS değişkenleri ---------- */
  (function () {
    var k = document.documentElement.style, r = A.renk || {};
    Object.keys(r).forEach(function (ad) { k.setProperty("--" + ad, r[ad]); });
    if (A.yaziTipi) k.setProperty("--f", A.yaziTipi);
    $("h-ad").textContent = A.baslik || "AJAN PANELİ";
    if (A.ikinciBeyinAdresi) $("ib-bag").href = A.ikinciBeyinAdresi;
  })();

  var hareketAcik = !!(A.hareket && A.hareket.acik) && oku(ANAHTAR_HAREKET) !== "0";
  function hareketUygula() {
    document.body.classList.toggle("hareketsiz", !hareketAcik);
    $("hareket-kutu").checked = hareketAcik;
  }

  /* ---------- Piksel karakter ---------- */
  function karakterCiz(tuval, kod) {
    var K = A.karakter, tanim = (K.ajan && K.ajan[kod]) || {};
    var satirlar = K.govde.slice();
    Object.keys(tanim.satir || {}).forEach(function (no) { satirlar[+no] = tanim.satir[no]; });
    var renk = { h: tanim.h || "#444", c: tanim.c || "#888", a: tanim.a || "#FFD23F", s: K.ortak.s, e: K.ortak.e, d: K.ortak.d, b: K.ortak.b };
    tuval.width = 12; tuval.height = satirlar.length;
    var c = tuval.getContext && tuval.getContext("2d");
    if (!c) return;
    satirlar.forEach(function (satir, y) {
      for (var x = 0; x < 12; x++) {
        var harf = satir.charAt(x);
        if (!harf || harf === "." || !renk[harf]) continue;
        c.fillStyle = renk[harf];
        c.fillRect(x, y, 1, 1);
      }
    });
  }

  /* ---------- Durum: boş kalıp ---------- */
  function bosDurum() {
    var d = { kip: "demo", not: "", kosu: { no: null, baslik: "", notion: "" }, asama: null, bitti: false,
      hf: null, el: null, sureSn: 0, kapi: {}, emir: "", ajan: {}, olaylar: [] };
    T.ajanlar.forEach(function (a) {
      d.ajan[a.kod] = { durum: "bosta", is: "", yapilan: null, toplam: null, kredi: 0, karakter: 0, tekrar: 0, sureSn: 0 };
    });
    return d;
  }

  /* ---------- Demo: senaryonun i. adımına kadarki durum ---------- */
  var demoBaslangic = new Date(Date.now() - 60000);
  function demoDurum(i) {
    var d = bosDurum(), k = D.kosu || {};
    d.kosu = { no: k.no, baslik: k.baslik || "", notion: k.notion || "" };
    d.hf = k.higgsfield; d.el = k.elevenlabs;
    for (var n = 0; n <= i && n < D.adimlar.length; n++) {
      var adim = D.adimlar[n];
      if (adim.asama) d.asama = adim.asama;
      if (adim.emir) d.emir = adim.emir;
      if (adim.bitti) d.bitti = true;
      Object.keys(adim.kapi || {}).forEach(function (kod) { d.kapi[kod] = adim.kapi[kod]; });
      Object.keys(adim.ajan || {}).forEach(function (kod) {
        var v = adim.ajan[kod], a = d.ajan[kod];
        if (!a) return;
        a.durum = v[0]; a.is = v[1] || "";
        a.yapilan = v[2] ? v[2][0] : null; a.toplam = v[2] ? v[2][1] : null;
      });
      Object.keys(adim.kredi || {}).forEach(function (kod) {
        if (d.ajan[kod]) d.ajan[kod].kredi += adim.kredi[kod];
        d.hf -= adim.kredi[kod];
      });
      Object.keys(adim.karakter || {}).forEach(function (kod) {
        if (d.ajan[kod]) d.ajan[kod].karakter += adim.karakter[kod];
        d.el -= adim.karakter[kod];
      });
      if (adim.tekrar && d.ajan[adim.tekrar]) d.ajan[adim.tekrar].tekrar += 1;
      Object.keys(d.ajan).forEach(function (kod) { if (d.ajan[kod].durum === "calisiyor") d.ajan[kod].sureSn += DEMO_ADIM_SANIYE; });
      var olaylar = adim.olay ? (Array.isArray(adim.olay[0]) ? adim.olay : [adim.olay]) : [];
      olaylar.forEach(function (o, sira) {
        d.olaylar.push({ z: new Date(demoBaslangic.getTime() + (n * DEMO_ADIM_SANIYE + sira) * 1000),
          ajan: o[0], tur: o[1], metin: o[2], hedef: o[3] || null, asama: d.asama, adim: n });
      });
    }
    d.sureSn = (i + 1) * DEMO_ADIM_SANIYE;
    return d;
  }

  /* ---------- Canlı: akıştan gelen JSON'u aynı kalıba çevir ---------- */
  function canliDurum(j) {
    var d = bosDurum(), k = j.kosu || {};
    d.kip = "canli";
    d.kosu = { no: k.no, baslik: String(k.baslik || ""), notion: String(k.notion || "") };
    d.asama = k.asama ? String(k.asama) : null;
    d.bitti = !!k.bitti;
    d.hf = typeof k.higgsfield === "number" ? k.higgsfield : null;
    d.el = typeof k.elevenlabs === "number" ? k.elevenlabs : null;
    d.sureSn = k.baslangic ? (Date.now() - new Date(k.baslangic).getTime()) / 1000 : 0;
    d.emir = String(j.emir || "");
    Object.keys(j.kapi || {}).forEach(function (kod) { d.kapi[kod] = String(j.kapi[kod]); });
    (j.ajanlar || []).forEach(function (v) {
      var a = d.ajan[v.kod];
      if (!a) return;
      a.durum = T.durumlar.indexOf(v.durum) >= 0 ? v.durum : "bosta";
      a.is = String(v.is || "");
      a.yapilan = typeof v.yapilan === "number" ? v.yapilan : null;
      a.toplam = typeof v.toplam === "number" ? v.toplam : null;
      a.kredi = +v.kredi || 0; a.karakter = +v.karakter || 0; a.tekrar = +v.tekrar || 0; a.sureSn = +v.sure_sn || 0;
    });
    (j.olaylar || []).forEach(function (o) {
      d.olaylar.push({ z: new Date(o.zaman), ajan: String(o.ajan || ""), tur: String(o.tur || "bilgi"),
        metin: String(o.metin || ""), hedef: o.hedef ? String(o.hedef) : null, asama: o.asama ? String(o.asama) : null });
    });
    d.olaylar.sort(function (x, y) { return x.z - y.z; });
    return d;
  }

  /* ---------- Sabit iskelet: odalar, masalar, hat ---------- */
  var MASA = {};   // kod -> masa düğümü (stüdyo katındaki)
  var panoMetin;

  function masaOlustur(kod) {
    var a = AJAN[kod];
    var m = el("button", "masa");
    m.type = "button";
    m.dataset.kod = kod;
    var tuval = el("canvas"); tuval.setAttribute("aria-hidden", "true");
    karakterCiz(tuval, kod);
    m.appendChild(tuval);
    m.appendChild(el("strong", null, a.ad));
    m.appendChild(el("span", "durum d-bosta", A.durumAd.bosta));
    m.appendChild(el("span", "is", ""));
    var balon = el("span", "balon"); balon.hidden = true; balon.setAttribute("aria-hidden", "true");
    m.appendChild(balon);
    m.addEventListener("click", function () { ajanAc(kod, m); });
    return m;
  }
  function masaGuncelle(m, a) {
    var etiket = A.durumAd[a.durum] || a.durum;
    if (a.toplam != null && a.durum !== "tamam") etiket += " " + a.yapilan + "/" + a.toplam;
    m.dataset.durum = a.durum;
    var d = m.querySelector(".durum");
    d.className = "durum d-" + a.durum; d.textContent = etiket;
    m.querySelector(".is").textContent = a.is;
    var b = m.querySelector(".balon");
    b.hidden = !BALON[a.durum]; b.textContent = BALON[a.durum] || "";
    m.setAttribute("aria-label", AJAN[m.dataset.kod].ad + ": " + etiket + (a.is ? ". " + a.is : ""));
  }

  function iskeletKur() {
    var odalar = $("odalar");
    T.departmanlar.forEach(function (dep) {
      var oda = el("section", "oda");
      oda.dataset.d = dep.kod;
      oda.style.setProperty("--dr", (A.departmanRenk || {})[dep.kod] || "var(--cizgi)");
      var bas = el("header");
      bas.appendChild(el("b", null, dep.ad.toLocaleUpperCase("tr-TR")));
      bas.appendChild(el("span", null, dep.kod === "yonetim" ? dep.asamalar : "AŞAMA " + dep.asamalar));
      oda.appendChild(bas);
      var masalar = el("div", "masalar");
      T.ajanlar.filter(function (a) { return a.departman === dep.kod; }).forEach(function (a) {
        MASA[a.kod] = masaOlustur(a.kod);
        masalar.appendChild(MASA[a.kod]);
      });
      if (dep.kod === "yonetim") {
        var pano = el("div", "pano");
        pano.appendChild(el("span", null, "İŞ EMRİ PANOSU"));
        panoMetin = el("p", null, "—");
        pano.appendChild(panoMetin);
        masalar.appendChild(pano);
      }
      oda.appendChild(masalar);
      odalar.appendChild(oda);
    });

    var palet = $("palet");
    [["calisiyor", "Çalışıyor"], ["onay", "Onay bekliyor"], ["tamam", "Tamam"], ["hata", "Hata"], ["devir", "Devir"], ["sirada", "Sırada"], ["bosta", "Boşta"]]
      .forEach(function (p) {
        var s = el("span"); var i = el("i"); i.style.setProperty("--b", "var(--" + p[0] + ")");
        s.appendChild(i); s.appendChild(document.createTextNode(p[1])); palet.appendChild(s);
      });

    var sira = $("hat-sira");
    H.asamalar.forEach(function (as) {
      var li = el("li");
      var b = el("button", "asama"); b.type = "button"; b.dataset.no = as.no;
      b.appendChild(el("b", null, as.no)); b.appendChild(el("span", null, as.ad)); b.appendChild(el("em", null, ""));
      b.addEventListener("click", function () { asamaAc(as.no, b); });
      li.appendChild(b); sira.appendChild(li);
      H.kapilar.filter(function (k) { return k.sonra === as.no; }).forEach(function (k) {
        var kl = el("li", "kapi");
        var kb = el("button", "kapi-isaret"); kb.type = "button"; kb.dataset.kod = k.kod;
        kb.appendChild(el("b", null, "◇")); kb.appendChild(el("em", null, k.kod + " " + k.ad));
        kb.addEventListener("click", function () { kapiAc(k.kod, kb); });
        kl.appendChild(kb); sira.appendChild(kl);
      });
    });
  }

  /* ---------- Çizim ---------- */
  var S = bosDurum();
  var gorulen = null;        // görülen olay anahtarları (devir animasyonu için)
  var suzgec = "tumu";

  function olayAnahtar(o) { return o.z.getTime() + "|" + o.ajan + "|" + o.metin; }

  function ciz() {
    var asamaSira = H.asamalar.map(function (x) { return x.no; }).indexOf(S.asama);
    var asama = H.asamalar[asamaSira];
    var bekleyenler = H.kapilar.filter(function (k) { return S.kapi[k.kod] === "bekliyor"; });

    /* üst şerit */
    $("h-video").textContent = S.kosu.no != null ? "VİDEO #" + String(S.kosu.no).padStart(3, "0") : "KOŞU YOK";
    $("h-video").title = S.kosu.baslik || "";
    var biten = S.bitti ? H.asamalar.length : Math.max(0, asamaSira);
    $("h-asama").textContent = asama ? "AŞAMA " + asama.no + " / " + H.asamalar.length + " · " + asama.ad.toLocaleUpperCase("tr-TR") + (S.bitti ? " · BİTTİ" : "") : "AŞAMA —";
    $("h-cubuk").style.width = (asama ? (S.bitti ? 100 : (asamaSira + 0.5) / H.asamalar.length * 100) : 0) + "%";
    $("h-ilerleme").setAttribute("aria-valuenow", biten);
    var hf = S.hf != null ? sayi(S.hf) + " KR" : "—", elv = S.el != null ? sayi(S.el) : "—", sure = S.kosu.no != null ? sureYaz(S.sureSn) : "—";
    $("h-hf").textContent = "HIGGSFIELD " + hf;
    $("h-el").textContent = "ELEVENLABS " + elv;
    $("h-sure").textContent = "SÜRE " + sure;
    var kip = $("h-kip");
    kip.textContent = S.kip === "canli" ? "● CANLI" : "● DEMO";
    kip.classList.toggle("canli", S.kip === "canli");
    kip.title = S.kip === "canli" ? "n8n durum akışından okunuyor" : "Örnek veri oynatılıyor; rakamlar gerçek değildir";
    $("demo-kontrol").hidden = S.kip === "canli";

    /* ayar sekmesi */
    var sy = $("ayar-sayac"); temizle(sy);
    [["Higgsfield", hf], ["ElevenLabs", elv], ["Süre", sure]].forEach(function (c) {
      var d = el("div"); d.appendChild(el("dt", null, c[0])); d.appendChild(el("dd", null, c[1])); sy.appendChild(d);
    });
    $("ayar-kip-metin").textContent = S.kip === "canli"
      ? "Kip: CANLI. Durum n8n akışından okunuyor."
      : "Kip: DEMO. Örnek senaryo oynatılıyor; rakamlar gerçek değildir." + (S.not ? " " + S.not : "");

    /* masalar ve pano */
    Object.keys(MASA).forEach(function (kod) { masaGuncelle(MASA[kod], S.ajan[kod]); });
    panoMetin.textContent = S.emir || "—";

    /* öne çıkan ajan (dar ekranda) */
    var one = $("one-cikan"); temizle(one);
    var oncelik = ["hata", "onay_bekliyor", "calisiyor"], secilen = null;
    oncelik.some(function (durum) {
      var adaylar = T.ajanlar.filter(function (a) { return S.ajan[a.kod].durum === durum; });
      secilen = adaylar.filter(function (a) { return a.kod !== "DIR"; })[0] || adaylar[0] || null;
      return !!secilen;
    });
    one.hidden = !secilen;
    if (secilen) {
      one.appendChild(el("span", null, "ÖNE ÇIKAN AJAN"));
      var m = masaOlustur(secilen.kod); masaGuncelle(m, S.ajan[secilen.kod]); one.appendChild(m);
    }

    /* onay bekleyenler */
    var og = $("onay-govde"); temizle(og);
    $("onay").classList.toggle("var", bekleyenler.length > 0);
    if (!bekleyenler.length) og.appendChild(el("p", "onay-yok", "Şu an senden beklenen onay yok."));
    bekleyenler.forEach(function (k) {
      var kart = el("div", "onay-kart");
      kart.appendChild(el("b", null, k.kod + " · " + k.ad));
      var son = S.olaylar.filter(function (o) { return o.tur === "onay"; }).pop();
      kart.appendChild(el("p", null, son ? son.metin : k.ozet));
      var dg = el("a", "dugme", "NOTION'DA İNCELE");
      if (guvenliAdres(S.kosu.notion)) { dg.href = S.kosu.notion; dg.target = "_blank"; dg.rel = "noopener noreferrer"; }
      else { dg.setAttribute("aria-disabled", "true"); dg.setAttribute("role", "link"); dg.title = "Notion bağlantısı durum akışıyla birlikte gelir (Faz 3)"; }
      kart.appendChild(dg);
      kart.appendChild(el("p", "aciklama", "Karar e-postadaki formdan verilir."));
      og.appendChild(kart);
    });

    /* günlük */
    var liste = $("olaylar"); temizle(liste);
    var gosterilecek = S.olaylar.filter(function (o) { return suzgec === "tumu" || o.tur === suzgec; })
      .slice(-(A.gunlukSiniri || 80)).reverse();
    if (!gosterilecek.length) liste.appendChild(el("li", "olay-yok", "Bu süzgeçte olay yok."));
    gosterilecek.forEach(function (o) { liste.appendChild(olaySatiri(o)); });

    /* üretim hattı */
    document.querySelectorAll(".asama").forEach(function (b) {
      var i = H.asamalar.map(function (x) { return x.no; }).indexOf(b.dataset.no);
      var d = asamaSira < 0 ? "bekliyor" : (i < asamaSira || S.bitti) ? "tamam" : i === asamaSira ? "simdi" : "bekliyor";
      b.dataset.d = d;
      b.querySelector("em").textContent = d === "tamam" ? "Tamam" : d === "simdi" ? "Sürüyor" : "";
      b.setAttribute("aria-label", b.dataset.no + " " + H.asamalar[i].ad + (d === "tamam" ? ": tamam" : d === "simdi" ? ": sürüyor" : ": sırada"));
      if (d === "simdi") b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    });
    document.querySelectorAll(".kapi-isaret").forEach(function (b) {
      var d = S.kapi[b.dataset.kod] || "";
      b.dataset.d = d;
      b.querySelector("b").textContent = d === "verildi" ? "◆" : "◇";
      var k = H.kapilar.filter(function (x) { return x.kod === b.dataset.kod; })[0];
      b.setAttribute("aria-label", k.kod + " " + k.ad + (d === "verildi" ? ": verildi" : d === "bekliyor" ? ": bekliyor" : ""));
    });

    /* devir animasyonu: yalnızca yeni görülen devir olayları */
    var ilk = gorulen === null;
    if (ilk) gorulen = {};
    S.olaylar.forEach(function (o) {
      var a = olayAnahtar(o);
      if (gorulen[a]) return;
      gorulen[a] = 1;
      if (!ilk && o.tur === "devir" && o.hedef) devirOynat(o.ajan, o.hedef);
    });

    if (acikCekmece) acikCekmece();
  }

  function olaySatiri(o) {
    var li = el("li", "olay"); li.dataset.tur = o.tur;
    var t = el("time", null, isNaN(o.z) ? "--:--" : saat(o.z));
    if (!isNaN(o.z)) t.dateTime = o.z.toISOString();
    li.appendChild(t);
    li.appendChild(el("b", null, o.ajan));
    li.appendChild(el("span", null, o.metin + (o.hedef && AJAN[o.hedef] ? " → " + AJAN[o.hedef].ad : "")));
    return li;
  }

  function devirOynat(kimden, kime) {
    var a = MASA[kimden], b = MASA[kime];
    if (!hareketAcik || !a || !b || !a.offsetParent || !b.offsetParent) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(), ms = (A.hareket && A.hareket.devirMs) || 700;
    var p = el("i", "paket");
    p.style.transform = "translate(" + (ra.left + ra.width / 2) + "px," + (ra.top + ra.height / 2) + "px)";
    $("devir-katmani").appendChild(p);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        p.style.transition = "transform " + ms + "ms steps(10)";
        p.style.transform = "translate(" + (rb.left + rb.width / 2) + "px," + (rb.top + rb.height / 2) + "px)";
      });
    });
    setTimeout(function () {
      p.remove();
      b.classList.remove("vurgu"); void b.offsetWidth; b.classList.add("vurgu");
    }, ms + 60);
  }

  /* ---------- Çekmece ---------- */
  var acikCekmece = null, cekmeceyiAcan = null;

  function cekmeceAc(baslik, doldur, acan) {
    cekmeceyiAcan = acan || document.activeElement;
    $("cek-baslik").textContent = baslik;
    acikCekmece = function () {
      /* her yenilemede içerik baştan kurulur; açık talimat ve kaydırma konumu korunur */
      var g = $("cek-govde"), y = g.scrollTop, eski = g.querySelector("details[open] pre"), ty = eski ? eski.scrollTop : null;
      temizle(g); doldur(g);
      var yeni = g.querySelector("details");
      if (ty != null && yeni) { yeni.open = true; yeni.querySelector("pre").scrollTop = ty; }
      g.scrollTop = y;
    };
    acikCekmece();
    $("cekmece").hidden = false; $("perde").hidden = false;
    $("cek-kapat").focus();
  }
  function cekmeceKapat() {
    if (!acikCekmece) return;
    acikCekmece = null;
    $("cekmece").hidden = true; $("perde").hidden = true;
    if (cekmeceyiAcan && cekmeceyiAcan.focus && document.contains(cekmeceyiAcan)) cekmeceyiAcan.focus();
  }
  function blok(baslik) { var b = el("div", "blok"); b.appendChild(el("span", null, baslik)); return b; }
  function olayBlogu(olaylar) {
    var b = blok("SON OLAYLAR");
    if (!olaylar.length) b.appendChild(el("p", "olay-yok", "Henüz olay yok."));
    var l = el("ol", "olaylar"); l.style.maxHeight = "none";
    olaylar.slice(-5).reverse().forEach(function (o) { l.appendChild(olaySatiri(o)); });
    b.appendChild(l);
    return b;
  }

  function ajanAc(kod, acan) {
    var a = AJAN[kod];
    cekmeceAc("AJAN ÇEKMECESİ", function (g) {
      var v = S.ajan[kod];
      var kimlik = el("div", "cek-kimlik");
      var tuval = el("canvas"); tuval.setAttribute("aria-hidden", "true"); karakterCiz(tuval, kod); kimlik.appendChild(tuval);
      var sag = el("div");
      sag.appendChild(el("b", null, a.ad));
      sag.appendChild(el("span", null, DEP[a.departman].ad.toLocaleUpperCase("tr-TR") + " · " + a.kod));
      sag.appendChild(el("span", "durum d-" + v.durum, A.durumAd[v.durum] || v.durum));
      kimlik.appendChild(sag); g.appendChild(kimlik);

      var is = blok("ŞU ANKİ İŞ");
      is.appendChild(el("p", null, v.is || "Eldeki iş yok."));
      if (v.toplam != null) {
        var c = el("div", "cubuk"), i = el("i"); i.style.width = Math.min(100, v.yapilan / v.toplam * 100) + "%"; c.appendChild(i); is.appendChild(c);
        is.appendChild(el("p", "aciklama", v.yapilan + " / " + v.toplam));
      }
      g.appendChild(is);

      var sy = blok("BU VİDEODA"), uclu = el("div", "uclu");
      var harcama = v.karakter ? [sayi(v.karakter), "Karakter"] : [sayi(v.kredi) + " kr", "Kredi"];
      [harcama, [Math.round(v.sureSn / 60) + " dk", "Süre"], [String(v.tekrar), "Tekrar"]].forEach(function (x) {
        var d = el("div"); d.appendChild(el("b", null, x[0])); d.appendChild(el("span", null, x[1])); uclu.appendChild(d);
      });
      sy.appendChild(uclu); g.appendChild(sy);

      var gc = blok("GİRDİ VE ÇIKTI");
      gc.appendChild(el("p", null, "← " + a.girdi.map(guzel).join(", ")));
      gc.appendChild(el("p", null, "→ " + a.cikti.map(guzel).join(", ")));
      g.appendChild(gc);

      var so = blok("SORUMLULUK");
      so.appendChild(el("p", null, a.sorumluluk + "."));
      so.appendChild(el("p", "aciklama", "Araçlar: " + a.araclar.map(guzel).join(", ") + " · Aşama: " + (a.asamalar.length > 3 ? "tümü" : a.asamalar.join(", "))));
      g.appendChild(so);

      g.appendChild(olayBlogu(S.olaylar.filter(function (o) { return o.ajan === kod || o.hedef === kod; })));

      if (a.talimat_metni) {
        var dt = el("details", "blok");
        dt.appendChild(el("summary", null, "TALİMATINI GÖR (" + a.talimat + ")"));
        dt.appendChild(el("pre", "talimat", a.talimat_metni));
        g.appendChild(dt);
      }
      var sira = el("div", "sira");
      if (guvenliAdres(A.depoAdresi)) {
        var d1 = el("a", "dugme dugme--soluk", "DEPODA AÇ");
        d1.href = A.depoAdresi.replace(/\/$/, "") + "/blob/main/ajanlar/" + a.talimat; d1.target = "_blank"; d1.rel = "noopener noreferrer";
        sira.appendChild(d1);
      }
      if (A.ikinciBeyinAdresi) {
        var d2 = el("a", "dugme dugme--soluk", "İKİNCİ BEYİN'DE AÇ");
        d2.href = A.ikinciBeyinAdresi + "#ajan-" + a.alt_ajan; sira.appendChild(d2);
      }
      g.appendChild(sira);
    }, acan);
  }

  function asamaAc(no, acan) {
    var as = H.asamalar.filter(function (x) { return x.no === no; })[0];
    cekmeceAc("AŞAMA " + as.no + " · " + as.ad.toLocaleUpperCase("tr-TR"), function (g) {
      var k = blok("KÜNYE");
      k.appendChild(el("p", null, "Departman: " + DEP[as.departman].ad + " · n8n: " + as.akis));
      k.appendChild(el("p", null, "Araç: " + as.arac));
      if (as.kapi) k.appendChild(el("p", null, "Onay kapısı: " + as.kapi));
      g.appendChild(k);
      var gc = blok("GİRDİ VE ÇIKTI");
      gc.appendChild(el("p", null, "← " + as.girdi)); gc.appendChild(el("p", null, "→ " + as.cikti));
      g.appendChild(gc);
      var aj = blok("AJANLAR");
      as.ajanlar.forEach(function (kod) { var m = masaOlustur(kod); masaGuncelle(m, S.ajan[kod]); aj.appendChild(m); });
      g.appendChild(aj);
      g.appendChild(olayBlogu(S.olaylar.filter(function (o) { return o.asama === no; })));
      if (A.ikinciBeyinAdresi) {
        var d = el("a", "dugme dugme--soluk", "SÜREÇ NOTUNU AÇ");
        d.href = A.ikinciBeyinAdresi + "#surec-" + as.no; g.appendChild(d);
      }
    }, acan);
  }

  function kapiAc(kod, acan) {
    var k = H.kapilar.filter(function (x) { return x.kod === kod; })[0];
    cekmeceAc(k.kod + " · " + k.ad.toLocaleUpperCase("tr-TR"), function (g) {
      var d = S.kapi[kod];
      var b = blok("DURUM");
      b.appendChild(el("p", null, d === "verildi" ? "Onay verildi." : d === "bekliyor" ? "Senin yanıtın bekleniyor." : "Henüz bu kapıya gelinmedi."));
      g.appendChild(b);
      var n = blok("NE GELİR"); n.appendChild(el("p", null, k.ozet)); n.appendChild(el("p", "aciklama", "Geri dönüş: " + k.donus)); g.appendChild(n);
      var y = blok("NASIL YANITLANIR"); y.appendChild(el("p", null, "Karar e-postadaki formdan verilir: onayla, notunla geri gönder ya da durdur. Panel yalnızca gösterir.")); g.appendChild(y);
      g.appendChild(olayBlogu(S.olaylar.filter(function (o) { return o.tur === "onay" && o.metin.indexOf(kod) >= 0; })));
    }, acan);
  }

  /* ---------- Demo oynatıcı ---------- */
  var demo = { i: Math.max(0, Math.min((A.demo && A.demo.baslangicAdimi) || 0, D.adimlar.length - 1)),
    oynuyor: true, hiz: (A.demo && A.demo.hiz) || 1, bekleme: 0, zamanlayici: null };
  var HIZLAR = [0.5, 1, 2, 4];

  function demoKapisiVarMi(adim) {
    return Object.keys(adim.kapi || {}).some(function (k) { return adim.kapi[k] === "bekliyor"; });
  }
  function demoGoster() { var not = S.not; S = demoDurum(demo.i); S.not = not; ciz(); }
  function demoIleri() {
    var adim = D.adimlar[demo.i];
    if (demoKapisiVarMi(adim) && demo.bekleme < ((A.demo && A.demo.kapiBeklemeAdim) || 0)) { demo.bekleme++; return; }
    demo.bekleme = 0;
    if (demo.i >= D.adimlar.length - 1) {
      if (!(A.demo && A.demo.dongu)) { demoDurdur(); return; }
      demo.i = 0; demoBaslangic = new Date(); gorulen = null;
    } else demo.i++;
    demoGoster();
  }
  function demoKur() {
    clearInterval(demo.zamanlayici); demo.zamanlayici = null;
    if (S.kip !== "canli" && demo.oynuyor) {
      demo.zamanlayici = setInterval(demoIleri, Math.max(250, ((A.demo && A.demo.adimSaniye) || 2.2) * 1000 / demo.hiz));
    }
    var b = $("d-oynat");
    b.textContent = demo.oynuyor ? "❚❚" : "▶";
    b.setAttribute("aria-label", demo.oynuyor ? "Demoyu duraklat" : "Demoyu oynat");
    $("d-hiz").textContent = String(demo.hiz).replace(".", ",") + "×";
  }
  function demoDurdur() { demo.oynuyor = false; demoKur(); }

  /* ---------- Canlı okuma ---------- */
  var canliZamanlayici = null;
  function demoyaDus(not) {
    clearTimeout(canliZamanlayici);
    S = demoDurum(demo.i); S.not = not || ""; gorulen = null;
    var u = $("uyari"); u.hidden = !not; u.textContent = not || "";
    ciz(); demoKur();
  }
  function canliOku() {
    clearTimeout(canliZamanlayici);
    var adres = oku(ANAHTAR_AKIS);
    if (!adres) { demoyaDus(""); return; }
    if (!guvenliAdres(adres, true)) { demoyaDus("Akış adresi geçersiz (https:// ile başlamalı). Demo kipi gösteriliyor."); return; }
    var kesici = window.AbortController ? new AbortController() : null;
    var sure = setTimeout(function () { if (kesici) kesici.abort(); }, ((A.yenileme && A.yenileme.zamanAsimiSaniye) || 10) * 1000);
    fetch(adres, { cache: "no-store", credentials: "omit", signal: kesici ? kesici.signal : undefined })
      .then(function (y) { if (!y.ok) throw new Error("HTTP " + y.status); return y.json(); })
      .then(function (j) {
        clearTimeout(sure);
        if (!j || typeof j !== "object" || !Array.isArray(j.ajanlar)) throw new Error("beklenen biçimde değil");
        var oncekiKip = S.kip;
        S = canliDurum(j);
        if (oncekiKip !== "canli") gorulen = null;
        $("uyari").hidden = true;
        ciz(); demoKur();
        var bekleyen = Object.keys(S.kapi).some(function (k) { return S.kapi[k] === "bekliyor"; });
        if (S.kosu.no != null && !S.bitti && !document.hidden) {
          canliZamanlayici = setTimeout(canliOku, (bekleyen ? A.yenileme.onaySaniye : A.yenileme.uretimSaniye) * 1000);
        }
      })
      .catch(function (h) {
        clearTimeout(sure);
        demoyaDus("Durum akışına ulaşılamadı (" + (h && h.name === "AbortError" ? "zaman aşımı" : (h && h.message) || "hata") + "). Demo kipi gösteriliyor.");
      });
  }

  /* ---------- Olaylar ---------- */
  function sekmeSec(ad) {
    document.body.dataset.sekme = ad;
    document.querySelectorAll(".alt-sekme button").forEach(function (b) {
      if (b.dataset.git === ad) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
  }
  function ayarAcKapa(ac) {
    $("ayar").classList.toggle("acik", ac);
    $("h-ayar").setAttribute("aria-expanded", ac ? "true" : "false");
    if (ac) $("ayar-kapat").focus(); else $("h-ayar").focus();
  }

  iskeletKur();
  hareketUygula();
  $("akis-adres").value = oku(ANAHTAR_AKIS) || "";

  $("d-oynat").addEventListener("click", function () { demo.oynuyor = !demo.oynuyor; demoKur(); });
  $("d-ileri").addEventListener("click", function () { demo.bekleme = 1e9; demoIleri(); });
  $("d-hiz").addEventListener("click", function () { demo.hiz = HIZLAR[(HIZLAR.indexOf(demo.hiz) + 1) % HIZLAR.length] || 1; demoKur(); });
  $("h-ayar").addEventListener("click", function () { ayarAcKapa(!$("ayar").classList.contains("acik")); });
  $("ayar-kapat").addEventListener("click", function () { ayarAcKapa(false); });
  $("cek-kapat").addEventListener("click", cekmeceKapat);
  $("perde").addEventListener("click", cekmeceKapat);
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (acikCekmece) cekmeceKapat(); else if ($("ayar").classList.contains("acik")) ayarAcKapa(false);
  });
  document.querySelectorAll(".alt-sekme button").forEach(function (b) {
    b.addEventListener("click", function () { sekmeSec(b.dataset.git); });
  });
  document.querySelectorAll(".suzgec button").forEach(function (b) {
    b.addEventListener("click", function () {
      suzgec = b.dataset.suz;
      document.querySelectorAll(".suzgec button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      ciz();
    });
  });
  $("hareket-kutu").addEventListener("change", function (e) {
    hareketAcik = e.target.checked; sakla(ANAHTAR_HAREKET, hareketAcik ? "1" : "0"); hareketUygula();
  });
  $("akis-kaydet").addEventListener("click", function () {
    var v = $("akis-adres").value.trim();
    if (!v) { sakla(ANAHTAR_AKIS, null); demoyaDus(""); return; }
    sakla(ANAHTAR_AKIS, v); canliOku();
  });
  $("akis-sil").addEventListener("click", function () { sakla(ANAHTAR_AKIS, null); $("akis-adres").value = ""; demoyaDus(""); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { clearTimeout(canliZamanlayici); clearInterval(demo.zamanlayici); demo.zamanlayici = null; }
    else if (oku(ANAHTAR_AKIS)) canliOku(); else demoKur();
  });

  /* ---------- Başlat ---------- */
  S = demoDurum(demo.i);
  ciz();
  demoKur();
  if (oku(ANAHTAR_AKIS)) canliOku();
})();
