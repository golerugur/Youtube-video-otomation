/* ======================================================================
   İKİNCİ BEYİN — MOTOR
   İçerik bu dosyada değil: notlar.js (elle yazılan) ve ../ortak/ altındaki
   türetilmiş dosyalardadır. Burada yalnızca gezinme, arama ve çizim var.
   AYARLAR hemen aşağıda.
   ====================================================================== */
(function () {
  "use strict";

  /* ---------- Ayarlar ---------- */
  var PANEL_ADRESI = "../ajan-paneli/index.html";
  var NOTION_ADRESI = "https://app.notion.com/p/42f1e93af496810fbb6cccdb9332b9f5"; // Video Otomasyon sayfası (yalnızca hesabın açar)
  var BOLUMLER = [
    { kod: "harita", ad: "Harita" },
    { kod: "surec", ad: "Süreçler", tek: "Süreç", ozet: "Her video aynı 10 aşamadan ve 3 onay kapısından geçer." },
    { kod: "ajan", ad: "Ajanlar", tek: "Ajan", ozet: "Beş departmanda 14 ajan. Her ajanın tek bir sorumluluğu, belirli bir girdisi ve belirli bir çıktısı vardır." },
    { kod: "arac", ad: "Araçlar", tek: "Araç", ozet: "Hattın kullandığı servisler ve programlar: ne işe yarar, nasıl bağlanır, sınırı nedir." },
    { kod: "teknik", ad: "Teknikler", tek: "Teknik", ozet: "İzlenen videolardan çıkarılan anlatım ve üretim teknikleri. Yapısı alınır, içeriği alınmaz." },
    { kod: "karar", ad: "Kararlar", tek: "Karar", ozet: "Ne, neden, hangi tarihte, kim onayladı. Kaynak: docs/kararlar.md." },
    { kod: "sorun", ad: "Sorun giderme", tek: "Sorun", ozet: "Sık karşılaşılan durumlar: belirti, neden, çözüm." },
    { kod: "sozluk", ad: "Sözlük", tek: "Terim", ozet: "Projede geçen terimler." }
  ];
  var ARAC_ESLEME = { claude: "claude", n8n: "n8n", higgsfield: "higgsfield", elevenlabs: "elevenlabs", elevenlabs_music: "elevenlabs",
    notion: "notion", suno_kutuphanesi: "suno", muzik_kutuphanesi: "notion", drive: "google", gmail: "google", github: "github", capcut_elle: "capcut" };
  /* ----------------------------- */

  var T = window.VO_TAKIM, H = window.VO_HAT, K = window.VO_KARARLAR || [], N = window.VO_NOTLAR;
  var icerik = document.getElementById("icerik");

  function el(etiket, sinif, metin) {
    var d = document.createElement(etiket);
    if (sinif) d.className = sinif;
    if (metin != null) d.textContent = metin;
    return d;
  }
  function bag(etiket, sinif, metin, adres) {
    var a = el("a", sinif, metin);
    a.href = adres;
    if (/^https?:/.test(adres)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }
  function temizle(d) { while (d.firstChild) d.removeChild(d.firstChild); }
  function kucuk(s) { return String(s).toLocaleLowerCase("tr-TR"); }
  function oku(a) { try { return localStorage.getItem(a); } catch (e) { return null; } }
  function sakla(a, v) { try { if (v == null) localStorage.removeItem(a); else localStorage.setItem(a, v); } catch (e) { /* özel sekme */ } }
  function etiket(anahtar) { return (T.etiketler && T.etiketler[anahtar]) || String(anahtar).replace(/_/g, " "); }

  if (!T || !H || !N) {
    icerik.appendChild(el("p", null, "Veri dosyası eksik. ../ortak/takim.js için betikler/web-verisi-turet.ps1 çalıştırılır."));
    return;
  }

  var DEP = {};
  T.departmanlar.forEach(function (d) { DEP[d.kod] = d; });
  var AJAN = {};
  T.ajanlar.forEach(function (a) { AJAN[a.kod] = a; });

  /* ================= Notları tek kalıba çevir ================= */
  var NOTLAR = [], NOT = {};
  function ekle(n) { n.bag = n.bag || []; NOTLAR.push(n); NOT[n.id] = n; }

  H.asamalar.forEach(function (as, i) {
    var x = N.surec[as.no] || {};
    ekle({ id: "surec-" + as.no, bolum: "surec", baslik: as.no + " " + as.ad, kisa: as.ad, ozet: x.amac || "", renk: as.departman, asamaSira: i,
      cipler: as.ajanlar.map(function (k) { return { et: "Sorumlu", deger: AJAN[k].ad, git: "ajan-" + AJAN[k].alt_ajan }; })
        .concat([{ et: "Araç", deger: as.arac }, { et: "n8n", deger: as.akis, git: "arac-n8n" }, { et: "Departman", deger: DEP[as.departman].ad }])
        .concat(as.kapi ? [{ et: "Kapı", deger: as.kapi, git: "surec-kapilar", dolu: true }] : []),
      bloklar: [
        { baslik: "Girdi → Çıktı", tur: "gc", girdi: as.girdi, cikti: as.cikti },
        { baslik: "Adımlar", tur: "adim", ogeler: x.adimlar || [] },
        { baslik: "Kontrol listesi", tur: "kontrol", ogeler: x.kontrol || [] },
        { baslik: "Sık hatalar ve çözümü", tur: "hata", ogeler: x.hatalar || [] }
      ],
      bag: (x.bag || []).concat(as.ajanlar.map(function (k) { return "ajan-" + AJAN[k].alt_ajan; })) });
  });
  ekle({ id: "surec-kapilar", bolum: "surec", baslik: "Onay kapıları", kisa: "Onay kapıları (K1–K3)", renk: "yonetim",
    ozet: "Hattın senin kararını beklediği üç nokta. Kapıdan geçmeyen iş, notunla birlikte bir önceki aşamaya döner.",
    cipler: [{ et: "Sorumlu", deger: "Sen ve Direktör", git: "ajan-direktor" }, { et: "Araç", deger: "Gmail formu, Notion", git: "arac-google" }],
    bloklar: [
      { baslik: "Üç kapı", tur: "tablo", basliklar: ["Kapı", "Ne zaman", "Ne gelir", "Geri dönüş"],
        satirlar: H.kapilar.map(function (k) { return [k.kod + " · " + k.ad, k.sonra + " aşamasında", k.ozet, k.donus]; }) },
      { baslik: "Nasıl yanıtlanır", tur: "adim", ogeler: ["Onay e-postayla gelir: özet, incelenecek malzemenin Notion bağlantısı ve yanıt formunu açan düğme.", "Formda kararını seçersin: onayla, notunla geri gönder ya da durdur. K2'de yenilenecek kareleri de işaretlersin.", "Sen yanıt verene kadar orkestratör bekler. Bekleme süresi 7 gündür; süre dolarsa hatırlatma gider, koşu ilerlemez."] },
      { baslik: "Bilmen gerekenler", tur: "liste", ogeler: ["Ajan Paneli'ndeki düğme yalnızca incelemek için Notion kaydını açar; karar e-postadaki formdan verilir.", "Senin onayın olmadan hiçbir video yayınlanmaz ve kliplere kredi harcanmaz."] }
    ],
    bag: ["surec-03", "surec-05", "surec-08", "ajan-direktor", "sorun-onay-gelmedi", "teknik-insan-secimi"] });

  T.ajanlar.forEach(function (a) {
    var asamalar = a.asamalar.length > 3 ? [] : a.asamalar;
    ekle({ id: "ajan-" + a.alt_ajan, bolum: "ajan", baslik: a.ad, kisa: a.ad, ozet: a.sorumluluk + ".", renk: a.departman, grup: a.departman,
      cipler: [{ et: "Kod", deger: a.kod }, { et: "Departman", deger: DEP[a.departman].ad }]
        .concat(asamalar.length ? asamalar.map(function (no) { return { et: "Aşama", deger: no, git: "surec-" + no }; }) : [{ et: "Aşama", deger: "Hattın tamamı" }])
        .concat([{ et: "Model", deger: T.varsayilan_model }]),
      bloklar: [
        { baslik: "Girdi → Çıktı", tur: "gc", girdi: a.girdi.map(etiket).join(", "), cikti: a.cikti.map(etiket).join(", ") },
        { baslik: "Araçlar", tur: "liste", ogeler: a.araclar.map(etiket) },
        { baslik: "Talimat", tur: "pre", metin: a.talimat_metni || "", not: "Kaynak: ajanlar/" + a.talimat + ". n8n'deki Claude adımı ve Claude Code alt ajanı aynı metni kullanır." }
      ],
      bag: asamalar.map(function (no) { return "surec-" + no; })
        .concat(a.araclar.map(function (k) { return ARAC_ESLEME[k] ? "arac-" + ARAC_ESLEME[k] : null; }).filter(Boolean))
        .concat(a.kod === "DIR" ? ["surec-kapilar", "sozluk-is-emri"] : []) });
  });

  N.araclar.forEach(function (a) {
    ekle({ id: "arac-" + a.kod, bolum: "arac", baslik: a.ad, kisa: a.ad, ozet: a.ne, ust: a.rol,
      cipler: [{ et: "Rol", deger: a.rol }, { et: "Durum", deger: a.durum }],
      bloklar: [{ baslik: "Nasıl kullanılır", tur: "liste", ogeler: a.nasil || [] }, { baslik: "Sınırlar", tur: "liste", ogeler: a.sinir || [] }],
      bag: a.bag });
  });
  N.teknikler.forEach(function (t) {
    ekle({ id: "teknik-" + t.kod, bolum: "teknik", baslik: t.ad, kisa: t.ad, ozet: t.ne, ust: t.tur,
      cipler: [{ et: "Tür", deger: t.tur }, { et: "Kaynak", deger: t.kaynak }],
      bloklar: [{ baslik: "Nasıl uygulanır", tur: "liste", ogeler: t.nasil || [] }], bag: t.bag });
  });
  K.forEach(function (k) {
    ekle({ id: "karar-" + kucuk(k.no), bolum: "karar", baslik: k.no, kisa: k.no, ozet: k.karar, ust: k.tarih,
      cipler: [{ et: "Tarih", deger: k.tarih }],
      bloklar: [{ baslik: "Künye", tur: "kv", satirlar: [["Karar", k.karar], ["Neden", k.neden], ["Onay", k.onay]] }], bag: [] });
  });
  N.sorunlar.forEach(function (s) {
    ekle({ id: "sorun-" + s.kod, bolum: "sorun", baslik: s.ad, kisa: s.ad, ozet: s.belirti, ust: "Sorun",
      cipler: [],
      bloklar: [].concat(s.neden ? [{ baslik: "Neden olur", tur: "metin", metin: s.neden }] : [], [{ baslik: "Çözüm", tur: "adim", ogeler: s.cozum || [] }]),
      bag: s.bag });
  });
  N.sozluk.slice().sort(function (a, b) { return a.ad.localeCompare(b.ad, "tr"); }).forEach(function (s) {
    ekle({ id: "sozluk-" + s.kod, bolum: "sozluk", baslik: s.ad, kisa: s.ad, ozet: s.tanim, ust: "Terim", cipler: [], bloklar: [], bag: s.bag });
  });

  /* bağlantıları temizle ve geri bağlantıları hesapla */
  var GERI = {};
  NOTLAR.forEach(function (n) {
    n.bag = n.bag.filter(function (id, i, d) { return NOT[id] && id !== n.id && d.indexOf(id) === i; });
    n.bag.forEach(function (id) { (GERI[id] = GERI[id] || []).push(n.id); });
  });
  function baglantilar(n) {
    return n.bag.concat((GERI[n.id] || []).filter(function (id) { return n.bag.indexOf(id) < 0; }));
  }
  NOTLAR.forEach(function (n) {
    n.arama = kucuk([n.baslik, n.ozet, n.ust || ""].concat(n.cipler.map(function (c) { return c.deger; }),
      n.bloklar.map(function (b) {
        return [b.baslik, b.metin || "", b.girdi || "", b.cikti || ""].concat((b.ogeler || []).map(function (o) { return Array.isArray(o) ? o.join(" ") : o; }),
          (b.satirlar || []).map(function (s) { return s.join(" "); })).join(" ");
      })).join(" "));
  });
  function bolumAdi(kod) { return BOLUMLER.filter(function (b) { return b.kod === kod; })[0]; }
  function bolumNotlari(kod) { return NOTLAR.filter(function (n) { return n.bolum === kod; }); }

  /* ================= Sol gezinme ================= */
  function gezinmeCiz(rota) {
    var g = document.getElementById("gezinme"); temizle(g);
    BOLUMLER.forEach(function (b) {
      var li = el("li");
      var a = bag("a", null, b.ad, b.kod === "harita" ? "#harita" : "#bolum-" + b.kod);
      var secili = rota.bolum === b.kod;
      if (b.kod !== "harita") a.appendChild(el("span", "say", String(bolumNotlari(b.kod).length)));
      if (secili && !rota.not) a.setAttribute("aria-current", "page");
      li.appendChild(a);
      if (secili && b.kod !== "harita" && b.kod !== "karar" && b.kod !== "sozluk") {
        var ul = el("ul");
        bolumNotlari(b.kod).forEach(function (n) {
          var l = el("li"), x = bag("a", null, b.kod === "surec" ? n.baslik : n.kisa, "#" + n.id);
          if (rota.not === n.id) x.setAttribute("aria-current", "page");
          l.appendChild(x); ul.appendChild(l);
        });
        li.appendChild(ul);
      }
      g.appendChild(li);
    });
    document.querySelectorAll(".alt-sekme a").forEach(function (a) {
      if (a.dataset.b === rota.bolum) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }

  /* ================= Bloklar ================= */
  function blokCiz(b, n, sira) {
    if ((b.tur === "adim" || b.tur === "liste" || b.tur === "kontrol" || b.tur === "hata") && !(b.ogeler && b.ogeler.length)) return null;
    var s = el("section", "blok"); s.id = "b" + sira;
    s.appendChild(el("h2", null, b.baslik));
    if (b.tur === "metin") s.appendChild(el("p", null, b.metin));
    if (b.tur === "gc") {
      var g = el("div", "gc"), d1 = el("div"), d2 = el("div");
      d1.appendChild(el("span", null, "Girdi")); d1.appendChild(document.createTextNode(b.girdi));
      d2.appendChild(el("span", null, "Çıktı")); d2.appendChild(document.createTextNode(b.cikti));
      g.appendChild(d1); g.appendChild(el("b", null, "→")); g.appendChild(d2); s.appendChild(g);
    }
    if (b.tur === "adim" || b.tur === "liste") {
      var l = el(b.tur === "adim" ? "ol" : "ul", b.tur === "adim" ? "adimlar" : "liste");
      b.ogeler.forEach(function (o) { var li = el("li"); li.appendChild(el("span", null, o)); l.appendChild(li); });
      s.appendChild(l);
    }
    if (b.tur === "kontrol") {
      var anahtar = "vo.beyin.kontrol." + n.id, isaretli = (oku(anahtar) || "").split(",");
      var k = el("div", "kontrol");
      b.ogeler.forEach(function (o, i) {
        var lab = el("label"), kutu = el("input"); kutu.type = "checkbox"; kutu.checked = isaretli.indexOf(String(i)) >= 0;
        kutu.addEventListener("change", function () {
          var sec = [].slice.call(k.querySelectorAll("input")).map(function (x, j) { return x.checked ? j : null; }).filter(function (x) { return x != null; });
          sakla(anahtar, sec.length ? sec.join(",") : null);
        });
        lab.appendChild(kutu); lab.appendChild(el("span", null, o)); k.appendChild(lab);
      });
      s.appendChild(k);
      s.appendChild(el("p", "kucuk", "İşaretler yalnızca bu tarayıcıda saklanır."));
    }
    if (b.tur === "hata") {
      var h = el("div", "hatalar");
      b.ogeler.forEach(function (o) { var d = el("details"); d.appendChild(el("summary", null, o[0])); d.appendChild(el("p", null, o[1])); h.appendChild(d); });
      s.appendChild(h);
    }
    if (b.tur === "kv") {
      var dl = el("dl", "kv");
      b.satirlar.forEach(function (r) { dl.appendChild(el("dt", null, r[0])); dl.appendChild(el("dd", null, r[1])); });
      s.appendChild(dl);
    }
    if (b.tur === "tablo") s.appendChild(tablo(b.basliklar, b.satirlar));
    if (b.tur === "pre") { if (b.not) s.appendChild(el("p", "kucuk", b.not)); s.appendChild(el("pre", "talimat", b.metin)); }
    return s;
  }
  function tablo(basliklar, satirlar) {
    var sar = el("div", "tablo-kaydir"), t = el("table"), th = el("thead"), tr = el("tr"), tb = el("tbody");
    basliklar.forEach(function (b) { tr.appendChild(el("th", null, b)); });
    th.appendChild(tr); t.appendChild(th);
    satirlar.forEach(function (r) {
      var x = el("tr");
      r.forEach(function (h) { var td = el("td"); if (h && h.nodeType) td.appendChild(h); else td.textContent = h; x.appendChild(td); });
      tb.appendChild(x);
    });
    t.appendChild(tb); sar.appendChild(t);
    return sar;
  }
  function bagKarti(id) {
    var n = NOT[id], a = bag("a", "bag", null, "#" + id);
    a.appendChild(el("span", null, bolumAdi(n.bolum).tek));
    a.appendChild(document.createTextNode(n.baslik));
    return a;
  }
  function kart(n) {
    var a = bag("a", "kart", null, "#" + n.id);
    if (n.renk) a.style.setProperty("--r", "var(--d-" + n.renk + ")");
    if (n.ust) a.appendChild(el("span", null, n.ust));
    a.appendChild(el("b", null, n.baslik));
    a.appendChild(el("p", null, n.ozet.length > 150 ? n.ozet.slice(0, 147).replace(/\s+\S*$/, "") + "…" : n.ozet));
    return a;
  }

  /* ================= Sayfalar ================= */
  function notSayfasi(n) {
    var b = bolumAdi(n.bolum);
    var sayfa = el("div", "sayfa"), govde = el("article", "govde"), sag = el("aside", "sag");
    var ek = el("p", "ekmek"); ek.appendChild(bag("a", null, b.ad, "#bolum-" + b.kod)); ek.appendChild(document.createTextNode(" › " + n.kisa));
    govde.appendChild(ek);
    govde.appendChild(el("h1", null, n.baslik));
    if (n.cipler.length) {
      var c = el("div", "cipler");
      n.cipler.forEach(function (x) {
        var d = x.git ? bag("a", "cip", null, "#" + x.git) : el("span", "cip");
        if (x.dolu) d.className += " cip--dolu";
        d.appendChild(el("b", null, x.et + ":")); d.appendChild(document.createTextNode(" " + x.deger)); c.appendChild(d);
      });
      govde.appendChild(c);
    }
    if (n.ozet) govde.appendChild(el("p", "ozet", n.ozet));

    var basliklar = [];
    n.bloklar.forEach(function (bl, i) {
      var d = blokCiz(bl, n, i);
      if (d) { govde.appendChild(d); basliklar.push([bl.baslik, "b" + i]); }
    });

    if (basliklar.length > 1) {
      var bn = el("details", "kutu"); bn.open = window.matchMedia("(min-width: 821px)").matches;
      bn.appendChild(el("summary", null, "Bu notta"));
      var liste = el("div", "bunotta");
      basliklar.forEach(function (x) {
        var a = el("a", null, x[0]); a.href = "#" + n.id;
        a.addEventListener("click", function (e) { e.preventDefault(); var h = document.getElementById(x[1]); if (h) h.scrollIntoView({ block: "start" }); });
        liste.appendChild(a);
      });
      bn.appendChild(liste); sag.appendChild(bn);
    }
    var bl = baglantilar(n);
    if (bl.length) {
      var kb = el("section", "kutu"); kb.appendChild(el("h2", null, "Bağlantılı notlar"));
      var bd = el("div", "baglar"); bl.forEach(function (id) { bd.appendChild(bagKarti(id)); }); kb.appendChild(bd); sag.appendChild(kb);
    }
    if (n.asamaSira != null) {
      var kh = el("section", "kutu"); kh.appendChild(el("h2", null, "Hattaki yeri"));
      var nk = el("div", "noktalar");
      H.asamalar.forEach(function (as, i) {
        var a = bag("a", i < n.asamaSira ? "dolu" : i === n.asamaSira ? "simdi" : "", null, "#surec-" + as.no);
        a.title = as.no + " " + as.ad; a.setAttribute("aria-label", as.no + " " + as.ad); nk.appendChild(a);
      });
      kh.appendChild(nk);
      var km = el("div", "komsu"), once = H.asamalar[n.asamaSira - 1], sonra = H.asamalar[n.asamaSira + 1];
      km.appendChild(once ? bag("a", null, "‹ " + once.no + " " + once.ad, "#surec-" + once.no) : el("span"));
      km.appendChild(sonra ? bag("a", null, sonra.no + " " + sonra.ad + " ›", "#surec-" + sonra.no) : el("span"));
      kh.appendChild(km); sag.appendChild(kh);
    }
    if (n.bolum === "ajan") {
      var kp = el("section", "kutu"); kp.appendChild(el("h2", null, "Canlı durum"));
      kp.appendChild(bag("a", "dugme dugme--cizgi", "Ajan panelinde gör", PANEL_ADRESI)); sag.appendChild(kp);
    }
    sayfa.appendChild(govde);
    if (sag.firstChild) sayfa.appendChild(sag); else sayfa.className = "sayfa sayfa--tek";
    return sayfa;
  }

  function bolumSayfasi(b) {
    var sayfa = el("div", "sayfa sayfa--tek"), govde = el("div", "govde");
    govde.appendChild(el("p", "ekmek", "İkinci Beyin › " + b.ad));
    govde.appendChild(el("h1", null, b.ad));
    govde.appendChild(el("p", "ozet", b.ozet));
    var notlar = bolumNotlari(b.kod);
    if (b.kod === "karar") {
      var s = el("section", "blok");
      s.appendChild(tablo(["No", "Tarih", "Karar", "Onay"], K.map(function (k) {
        return [bag("a", null, k.no, "#karar-" + kucuk(k.no)), k.tarih, k.karar, k.onay];
      })));
      govde.appendChild(s);
    } else if (b.kod === "sozluk") {
      var s2 = el("section", "blok"), dl = el("dl", "sozluk-liste");
      notlar.forEach(function (n) {
        var d = el("div"), dt = el("dt"); dt.appendChild(bag("a", null, n.baslik, "#" + n.id));
        d.appendChild(dt); d.appendChild(el("dd", null, n.ozet)); dl.appendChild(d);
      });
      s2.appendChild(dl); govde.appendChild(s2);
    } else if (b.kod === "ajan") {
      T.departmanlar.forEach(function (dep) {
        var bas = el("h2", "grup-b", dep.ad + " · " + (dep.kod === "yonetim" ? dep.asamalar : "Aşama " + dep.asamalar));
        bas.style.setProperty("--r", "var(--d-" + dep.kod + ")");
        govde.appendChild(bas);
        var k = el("div", "kartlar");
        notlar.filter(function (n) { return n.grup === dep.kod; }).forEach(function (n) { k.appendChild(kart(n)); });
        govde.appendChild(k);
      });
      if (T.bos_koltuk) govde.appendChild(el("p", "kucuk", "Boş koltuk adayı: " + T.bos_koltuk.aday + ". " + T.bos_koltuk.kosul + "."));
    } else {
      if (b.kod === "surec") govde.appendChild(hatSeridi());
      var k2 = el("div", "kartlar");
      notlar.forEach(function (n) { k2.appendChild(kart(n)); });
      govde.appendChild(k2);
    }
    sayfa.appendChild(govde);
    return sayfa;
  }

  function hatSeridi() {
    var s = el("div", "hat-serit");
    H.asamalar.forEach(function (as) {
      var a = bag("a", null, null, "#surec-" + as.no);
      a.style.setProperty("--r", "var(--d-" + as.departman + ")");
      a.appendChild(el("b", null, as.no)); a.appendChild(el("span", null, as.ad)); s.appendChild(a);
    });
    return s;
  }

  function haritaSayfasi() {
    var sayfa = el("div", "sayfa sayfa--tek"), govde = el("div", "govde");
    govde.appendChild(el("h1", null, "Harita"));
    govde.appendChild(el("p", "ozet", "Video otomasyonunun tamamı tek ekranda: kim ne yapar, hangi araçla, hangi sırayla."));

    var suruyor = N.fazlar.filter(function (f) { return f.durum === "suruyor"; })[0];
    var su = el("section", "suan");
    su.appendChild(el("span", "et", "Şu an"));
    su.appendChild(el("span", "cip cip--dolu", suruyor ? "Faz " + suruyor.no + " · " + suruyor.ad : "Faz —"));
    su.appendChild(el("span", "cip", "Süren koşu yok"));
    su.appendChild(el("span", "cip", "Durum akışı Faz 3'te bağlanır"));
    su.appendChild(bag("a", "dugme", "Ajan panelini aç", PANEL_ADRESI));
    govde.appendChild(su);

    var iz = el("div", "harita-izgara");
    var sol = el("section", "blok"); sol.appendChild(el("h2", null, "Sistem haritası"));
    var dg = el("div", "dugumler");
    N.harita.forEach(function (d) {
      var a = bag("a", "dugum" + (d.merkez ? " dugum--merkez" : ""), null, NOT[d.git] ? "#" + d.git : d.git);
      a.target = ""; a.appendChild(document.createTextNode(d.ad));
      if (d.alt) a.appendChild(el("small", null, d.alt));
      dg.appendChild(a);
    });
    sol.appendChild(dg);
    sol.appendChild(el("p", "kucuk", "Her şey n8n'den geçer: n8n ajanları (Claude) çalıştırır, servisleri çağırır, kararı sana sorar. Düğüme dokun, notu açılsın."));
    iz.appendChild(sol);

    var sagk = el("div", "govde");
    var hz = el("section", "blok"); hz.appendChild(el("h2", null, "Hızlı işlemler"));
    var hd = el("div", "hizli");
    var yeni = el("a", "dugme", "Yeni video başlat"); yeni.setAttribute("aria-disabled", "true"); yeni.setAttribute("role", "link");
    yeni.title = "n8n giriş formu Faz 3'te kurulacak";
    hd.appendChild(yeni);
    hd.appendChild(bag("a", "dugme dugme--cizgi", "Notion kayıtları", NOTION_ADRESI));
    hd.appendChild(bag("a", "dugme dugme--cizgi", "Sorun giderme", "#bolum-sorun"));
    hz.appendChild(hd);
    hz.appendChild(el("p", "kucuk", "\"Yeni video başlat\" n8n giriş formu kurulunca (Faz 3) açılır."));
    sagk.appendChild(hz);
    var fz = el("section", "blok"); fz.appendChild(el("h2", null, "Kurulum fazları"));
    var fl = el("ol", "fazlar");
    N.fazlar.forEach(function (f) {
      var li = el("li", f.durum); li.appendChild(el("b", null, "FAZ " + f.no)); li.appendChild(el("span", null, f.ad));
      li.appendChild(el("span", "hap", f.durum === "kapandi" ? "Kapandı" : f.durum === "suruyor" ? "Sürüyor" : "Sırada")); fl.appendChild(li);
    });
    fz.appendChild(fl); sagk.appendChild(fz);
    iz.appendChild(sagk);
    govde.appendChild(iz);

    var ht = el("section", "blok"); ht.appendChild(el("h2", null, "Üretim hattı"));
    ht.appendChild(hatSeridi());
    var kp = el("p", "kucuk"); kp.appendChild(document.createTextNode("Renk departmanı gösterir. Üç onay kapısı: "));
    kp.appendChild(bag("a", null, "K1 senaryo, K2 kare ve bütçe, K3 yayın", "#surec-kapilar")); kp.appendChild(document.createTextNode("."));
    ht.appendChild(kp); govde.appendChild(ht);

    var tk = el("section", "blok"); tk.appendChild(el("h2", null, "Teknik kartları"));
    var kk = el("div", "kartlar"); bolumNotlari("teknik").slice(0, 3).forEach(function (n) { kk.appendChild(kart(n)); });
    tk.appendChild(kk); tk.appendChild(bag("a", null, "Bütün teknikler →", "#bolum-teknik")); govde.appendChild(tk);

    sayfa.appendChild(govde);
    return sayfa;
  }

  var sorgu = "";
  function araSayfasi() {
    var sayfa = el("div", "sayfa sayfa--tek"), govde = el("div", "govde");
    govde.appendChild(el("h1", null, "Ara"));
    var kutu = el("input"); kutu.type = "search"; kutu.id = "ara-kutu-2"; kutu.placeholder = "Başlıkta, künyede ve gövdede ara…"; kutu.value = sorgu;
    kutu.setAttribute("aria-label", "Notlarda ara"); kutu.autocomplete = "off";
    var sonuc = el("div", "ara-sonuc");
    function yaz() {
      temizle(sonuc);
      var q = kucuk(sorgu.trim());
      if (q.length < 2) { sonuc.appendChild(el("p", "bos", "En az iki harf yaz. " + NOTLAR.length + " not içinde aranır.")); return; }
      var parcalar = q.split(/\s+/);
      var bulunan = NOTLAR.filter(function (n) { return parcalar.every(function (p) { return n.arama.indexOf(p) >= 0; }); });
      bulunan.sort(function (a, b) { return (kucuk(b.baslik).indexOf(q) >= 0) - (kucuk(a.baslik).indexOf(q) >= 0); });
      sonuc.appendChild(el("p", "kucuk", bulunan.length + " sonuç"));
      if (!bulunan.length) sonuc.appendChild(el("p", "bos", "Sonuç yok. Başka bir sözcük dene ya da sol menüden bölüme git."));
      var k = el("div", "kartlar");
      bulunan.forEach(function (n) { var x = kart(n); x.insertBefore(el("span", null, bolumAdi(n.bolum).tek), x.firstChild); k.appendChild(x); });
      sonuc.appendChild(k);
    }
    kutu.addEventListener("input", function () { sorgu = kutu.value; document.getElementById("ara-kutu").value = sorgu; yaz(); });
    govde.appendChild(kutu); govde.appendChild(sonuc); yaz();
    sayfa.appendChild(govde);
    return sayfa;
  }

  /* ================= Yönlendirme ================= */
  function rotaCoz() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ""));
    if (!h || h === "harita") return { tur: "harita", bolum: "harita" };
    if (h === "ara") return { tur: "ara", bolum: "ara" };
    if (h.indexOf("bolum-") === 0 && bolumAdi(h.slice(6))) return { tur: "bolum", bolum: h.slice(6) };
    if (NOT[h]) return { tur: "not", bolum: NOT[h].bolum, not: h };
    return { tur: "yok", bolum: "" };
  }
  function ciz(odak) {
    var r = rotaCoz(), sayfa, baslik = "İkinci Beyin";
    if (r.tur === "harita") sayfa = haritaSayfasi();
    else if (r.tur === "ara") { sayfa = araSayfasi(); baslik = "Ara"; }
    else if (r.tur === "bolum") { sayfa = bolumSayfasi(bolumAdi(r.bolum)); baslik = bolumAdi(r.bolum).ad; }
    else if (r.tur === "not") { sayfa = notSayfasi(NOT[r.not]); baslik = NOT[r.not].baslik; }
    else {
      sayfa = el("div", "govde"); sayfa.appendChild(el("h1", null, "Not bulunamadı"));
      sayfa.appendChild(el("p", "ozet", "Bu adreste bir not yok.")); sayfa.appendChild(bag("a", "dugme", "Haritaya dön", "#harita"));
    }
    temizle(icerik); icerik.appendChild(sayfa);
    document.title = (baslik === "İkinci Beyin" ? "" : baslik + " · ") + "İkinci Beyin · Video Otomasyon";
    gezinmeCiz(r);
    menu(false);
    window.scrollTo(0, 0);
    if (r.tur === "ara") { var k = document.getElementById("ara-kutu-2"); if (k) k.focus(); }
    else if (odak) icerik.focus({ preventScroll: true });
  }

  /* ================= Menü, tema, arama ================= */
  function menu(ac) {
    document.getElementById("yan").classList.toggle("acik", ac);
    document.getElementById("menu-ac").setAttribute("aria-expanded", ac ? "true" : "false");
  }
  document.getElementById("menu-ac").addEventListener("click", function () { menu(true); document.getElementById("menu-kapat").focus(); });
  document.getElementById("menu-kapat").addEventListener("click", function () { menu(false); document.getElementById("menu-ac").focus(); });

  function temaUygula(t) {
    if (t === "light" || t === "dark") { document.documentElement.dataset.theme = t; sakla("vo.beyin.tema", t); }
    else { delete document.documentElement.dataset.theme; sakla("vo.beyin.tema", null); t = "sistem"; }
    document.querySelectorAll(".tema button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.tema === t ? "true" : "false"); });
  }
  document.querySelectorAll(".tema button").forEach(function (b) { b.addEventListener("click", function () { temaUygula(b.dataset.tema); }); });
  temaUygula(oku("vo.beyin.tema") || "sistem");

  var yanAra = document.getElementById("ara-kutu");
  yanAra.addEventListener("input", function () {
    sorgu = yanAra.value;
    if (rotaCoz().tur !== "ara") { location.hash = "ara"; return; }
    var k = document.getElementById("ara-kutu-2");
    if (k) { k.value = sorgu; k.dispatchEvent(new Event("input")); yanAra.focus(); }
  });
  document.addEventListener("keydown", function (e) {
    var hedef = e.target, yaziyor = hedef && (hedef.tagName === "INPUT" || hedef.tagName === "TEXTAREA");
    if (e.key === "/" && !yaziyor && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      if (window.matchMedia("(min-width: 821px)").matches) yanAra.focus(); else location.hash = "ara";
    }
    if (e.key === "Escape") { if (document.getElementById("yan").classList.contains("acik")) menu(false); else if (yaziyor) hedef.blur(); }
  });

  document.getElementById("guncelleme").textContent = "Güncellendi: " + N.guncelleme + " · " + NOTLAR.length + " not";
  var ilk = true;
  window.addEventListener("hashchange", function () {
    var yandaYaziyor = document.activeElement === yanAra;
    ciz(!yandaYaziyor);
    if (yandaYaziyor && rotaCoz().tur === "ara") {
      var k = document.getElementById("ara-kutu-2"); if (k) { k.value = sorgu; k.dispatchEvent(new Event("input")); }
      yanAra.focus();
    }
  });
  ciz(false); ilk = false;
})();
