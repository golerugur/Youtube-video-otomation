// Biblo — sarı klasik arabanın animasyon karakteri (Three.js, kodla kurulmuş taslak).
// Kullanıcı istemi: İ-047, İ-049. Kredi harcamaz; üretken model kullanılmaz.
import * as THREE from './vendor/three.module.min.js';

// ---------------------------------------------------------------------------
// AYARLAR — görünümü buradan değiştirin
// ---------------------------------------------------------------------------
const AYAR = {
  govdeRengi: '#f7c518',     // sarı boya
  guneslikRengi: '#f7f4ea',  // ön cam üstü beyaz güneşlik
  jantRengi: '#f7f4ea',
  ahsapRengi: '#b5683a',     // port bagaj çıtaları
  camRengi: '#16242c',
  plakaYazisi: 'BİBLO',      // arka plaka; gerçek plaka yazılmaz
  gokGunduz: '#bfe3f2',
  gokGece: '#141b33',
  zeminGunduz: '#7fb65a',
  zeminGece: '#2c4a3a',
  donusHizi: 0.25,           // kendi dönerken, radyan/saniye
  ziplamaGucu: 3.4,
};

const tuval = document.getElementById('sahne');
const cizici = new THREE.WebGLRenderer({ canvas: tuval, antialias: true });
cizici.setPixelRatio(Math.min(window.devicePixelRatio, 2));
cizici.shadowMap.enabled = true;
cizici.shadowMap.type = THREE.PCFSoftShadowMap;
cizici.toneMapping = THREE.ACESFilmicToneMapping;
cizici.toneMappingExposure = 1.0;

const sahne = new THREE.Scene();
sahne.background = new THREE.Color(AYAR.gokGunduz);
const kamera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);

// Yansımalar için basit gökyüzü ortamı (krom parçalar bununla parlar)
function ortamDokusu() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#6fb4e6'); gr.addColorStop(0.45, '#eaf6fb');
  gr.addColorStop(0.5, '#fff7dd'); gr.addColorStop(0.56, '#8a9a78'); gr.addColorStop(1, '#3d4a38');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(380, 60, 26, 0, 7); g.fill();
  const t = new THREE.CanvasTexture(c);
  t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
sahne.environment = ortamDokusu();
sahne.environmentIntensity = 0.55;

// Işıklar
const gokIsigi = new THREE.HemisphereLight(0xffffff, 0x6b8a4e, 0.6);
sahne.add(gokIsigi);
const gunes = new THREE.DirectionalLight(0xfff1d6, 2.2);
gunes.position.set(4, 7, 5); gunes.castShadow = true;
gunes.shadow.mapSize.set(2048, 2048);
Object.assign(gunes.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 20 });
gunes.shadow.bias = -0.0005;
sahne.add(gunes);

// Zemin
const zeminMalz = new THREE.MeshStandardMaterial({ color: AYAR.zeminGunduz, roughness: 1 });
const zemin = new THREE.Mesh(new THREE.CircleGeometry(9, 64), zeminMalz);
zemin.rotation.x = -Math.PI / 2; zemin.receiveShadow = true; sahne.add(zemin);

// ---------------------------------------------------------------------------
// Malzemeler
// ---------------------------------------------------------------------------
const M = {
  govde: new THREE.MeshPhysicalMaterial({ color: AYAR.govdeRengi, roughness: 0.32, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.12 }),
  krom: new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.12, metalness: 1 }),
  cam: new THREE.MeshPhysicalMaterial({ color: AYAR.camRengi, roughness: 0.08, metalness: 0.2, clearcoat: 1, side: THREE.DoubleSide }),
  beyaz: new THREE.MeshStandardMaterial({ color: AYAR.guneslikRengi, roughness: 0.45, side: THREE.DoubleSide }),
  jant: new THREE.MeshStandardMaterial({ color: AYAR.jantRengi, roughness: 0.4 }),
  lastik: new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.9 }),
  ahsap: new THREE.MeshStandardMaterial({ color: AYAR.ahsapRengi, roughness: 0.7 }),
  koyu: new THREE.MeshStandardMaterial({ color: 0x2a2c30, roughness: 0.7 }),
  goz: new THREE.MeshStandardMaterial({ color: 0xfffdf5, roughness: 0.15, emissive: 0xffd27a, emissiveIntensity: 0 }),
  bebek: new THREE.MeshStandardMaterial({ color: 0x15181c, roughness: 0.2 }),
  parilti: new THREE.MeshBasicMaterial({ color: 0xffffff }),
  amber: new THREE.MeshStandardMaterial({ color: 0xff9d1c, roughness: 0.3, emissive: 0xff7a00, emissiveIntensity: 0.15 }),
  stop: new THREE.MeshStandardMaterial({ color: 0xe0261b, roughness: 0.25, emissive: 0xff1a0a, emissiveIntensity: 0.2 }),
};

// ---------------------------------------------------------------------------
// Yardımcılar
// ---------------------------------------------------------------------------
const araba = new THREE.Group();   // zıplama ve dönüş
const govde = new THREE.Group();   // ezilip uzama (squash & stretch)
araba.add(govde); sahne.add(araba);

function ekle(geo, malz, konum, ust = govde) {
  const m = new THREE.Mesh(geo, malz);
  if (konum) m.position.set(...konum);
  m.castShadow = true; ust.add(m); return m;
}
// Elips gövde parçası
function elips(olcek, malz, konum, ust = govde) {
  const m = ekle(new THREE.SphereGeometry(1, 48, 32), malz, konum, ust);
  m.scale.set(...olcek); return m;
}
// Bir elipsin yüzeyine oturan yama (cam, güneşlik, şerit). phi: PI = ön (+X), 0 = arka, PI/2 = +Z yan.
function yama(olcek, konum, phi0, phiUz, th0, thUz, malz, sisirme = 1.01) {
  const m = ekle(new THREE.SphereGeometry(1, 32, 16, phi0, phiUz, th0, thUz), malz, konum);
  m.scale.set(olcek[0] * sisirme, olcek[1] * sisirme, olcek[2] * sisirme);
  m.castShadow = false; return m;
}
// İki nokta arasında çubuk
const YUKARI = new THREE.Vector3(0, 1, 0);
function cubuk(a, b, r, malz, ust = govde) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const yon = vb.clone().sub(va);
  const m = ekle(new THREE.CapsuleGeometry(r, yon.length(), 6, 12), malz, null, ust);
  m.position.copy(va).add(vb).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(YUKARI, yon.normalize());
  return m;
}

// ---------------------------------------------------------------------------
// Gövde: yuvarlak, tombul, alçak
// ---------------------------------------------------------------------------
const KABIN = { olcek: [1.18, 0.78, 0.76], konum: [-0.15, 1.0, 0] };
const KAPUT = { olcek: [0.98, 0.5, 0.64], konum: [1.12, 0.74, 0] };
const ARKA = { olcek: [1.02, 0.56, 0.68], konum: [-1.18, 0.74, 0] };

elips([1.95, 0.4, 0.74], M.govde, [0, 0.56, 0]);   // alt gövde
elips(KABIN.olcek, M.govde, KABIN.konum);
elips(KAPUT.olcek, M.govde, KAPUT.konum);
elips(ARKA.olcek, M.govde, ARKA.konum);

// Çamurluklar ve basamaklar
for (const z of [-1, 1]) {
  elips([0.52, 0.4, 0.26], M.govde, [1.22, 0.56, z * 0.64]);
  elips([0.54, 0.42, 0.26], M.govde, [-1.22, 0.56, z * 0.64]);
  ekle(new THREE.BoxGeometry(1.5, 0.05, 0.2), M.koyu, [0, 0.3, z * 0.78]);
  cubuk([-0.7, 0.33, z * 0.88], [0.7, 0.33, z * 0.88], 0.012, M.krom);
}

// Camlar (kabin elipsinin üstüne yama)
const PI = Math.PI;
yama(KABIN.olcek, KABIN.konum, PI - 0.56, 1.12, 0.72, 0.55, M.cam);            // ön cam
yama(KABIN.olcek, KABIN.konum, -0.42, 0.84, 0.74, 0.45, M.cam);                // arka cam
for (const yan of [PI / 2, 3 * PI / 2]) {
  const on = yan === PI / 2 ? yan + 0.08 : yan - 0.78;                         // +X tarafındaki cam
  const arka = yan === PI / 2 ? yan - 0.72 : yan + 0.08;
  yama(KABIN.olcek, KABIN.konum, on, 0.7, 0.72, 0.55, M.cam);
  yama(KABIN.olcek, KABIN.konum, arka, 0.64, 0.74, 0.5, M.cam);
}
// Beyaz güneşlik: ön camın üstünde, dışa taşan siperlik
yama(KABIN.olcek, KABIN.konum, PI - 0.62, 1.24, 0.5, 0.26, M.beyaz, 1.07);
// Kaput ortasındaki krom şerit ve yan krom çizgi
yama(KAPUT.olcek, KAPUT.konum, PI - 0.022, 0.044, 0.25, 1.2, M.krom, 1.006);
for (const z of [-1, 1]) cubuk([-1.2, 0.8, z * 0.75], [1.0, 0.82, z * 0.74], 0.012, M.krom);
// Arka cam altı havalandırma ızgarası
for (let i = 0; i < 9; i++) ekle(new THREE.BoxGeometry(0.02, 0.07, 0.035), M.krom, [-1.3 - 0.0, 1.27, -0.2 + i * 0.05]).rotation.z = 0.7;

// ---------------------------------------------------------------------------
// Yüz: farlar göz, ön tampon gülümseme
// ---------------------------------------------------------------------------
const gozler = [];
for (const z of [-1, 1]) {
  const yuva = new THREE.Group();
  yuva.position.set(1.72, 0.74, z * 0.54);
  yuva.rotation.y = -z * 0.18;                      // hafif dışa bakış
  govde.add(yuva);
  const top = new THREE.Group(); top.scale.x = 0.62; yuva.add(top);
  ekle(new THREE.SphereGeometry(0.25, 40, 28), M.goz, null, top);
  // Üst göz kapağı: muzip, yarı kapalı bakış
  const kapak = ekle(new THREE.SphereGeometry(0.262, 32, 12, 0, PI * 2, 0, 0.72), M.govde, null, top);
  kapak.rotation.z = -0.32;
  const bebek = new THREE.Group(); yuva.add(bebek);
  ekle(new THREE.SphereGeometry(0.105, 24, 16), M.bebek, [0.105, 0, 0], bebek).scale.x = 0.5;
  ekle(new THREE.SphereGeometry(0.032, 12, 8), M.parilti, [0.16, 0.045, -0.035], bebek);
  const cember = ekle(new THREE.TorusGeometry(0.25, 0.028, 12, 48), M.krom, [0.01, 0, 0], yuva);
  cember.rotation.y = PI / 2;
  gozler.push({ yuva, top, bebek });
}

// Gülümseyen krom ön tampon
{
  const tutucu = new THREE.Group(); tutucu.position.set(1.99, 0.98, 0); tutucu.rotation.y = PI / 2; govde.add(tutucu);
  const yay = PI - 1.3;
  const tampon = ekle(new THREE.TorusGeometry(0.72, 0.055, 14, 48, yay), M.krom, null, tutucu);
  tampon.rotation.z = PI + 0.65;
  // Tampon uçlarındaki yanaklar ve dik takozlar
  for (const z of [-1, 1]) {
    ekle(new THREE.SphereGeometry(0.06, 16, 12), M.krom, [1.99, 0.98 - 0.72 * Math.sin(0.65), z * 0.72 * Math.cos(0.65)]);
    cubuk([2.01, 0.24, z * 0.3], [2.01, 0.44, z * 0.3], 0.032, M.krom);
    cubuk([1.75, 0.34, z * 0.3], [1.99, 0.3, z * 0.3], 0.02, M.krom);
  }
}
// Arka tampon
cubuk([-2.04, 0.4, -0.62], [-2.04, 0.4, 0.62], 0.045, M.krom);
for (const z of [-1, 1]) {
  cubuk([-2.07, 0.34, z * 0.3], [-2.07, 0.52, z * 0.3], 0.03, M.krom);
  cubuk([-1.85, 0.24, z * 0.16], [-2.08, 0.24, z * 0.16], 0.028, M.krom);        // egzoz uçları
  elips([0.05, 0.1, 0.075], M.stop, [-1.74, 0.66, z * 0.66]);                   // stop lambaları
  elips([0.07, 0.035, 0.04], M.amber, [1.3, 1.0, z * 0.68]);                    // çamurluk sinyalleri
  cubuk([0.62, 1.02, z * 0.78], [0.62, 1.02, z * 0.9], 0.012, M.krom);          // ayna kolu
  elips([0.02, 0.05, 0.07], M.krom, [0.62, 1.04, z * 0.93]);
}

// Arka plaka (gerçek plaka değil; karakter adı)
{
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#fbfbf6'; g.fillRect(0, 0, 512, 128);
  g.strokeStyle = '#1a1a1a'; g.lineWidth = 8; g.strokeRect(4, 4, 504, 120);
  g.fillStyle = '#1a1a1a'; g.font = 'bold 88px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(AYAR.plakaYazisi, 256, 68);
  const doku = new THREE.CanvasTexture(c); doku.colorSpace = THREE.SRGBColorSpace;
  const plaka = ekle(new THREE.PlaneGeometry(0.46, 0.115), new THREE.MeshStandardMaterial({ map: doku, roughness: 0.5 }), [-2.185, 0.62, 0]);
  plaka.rotation.y = -PI / 2; plaka.rotation.x = 0; plaka.castShadow = false;
}

// ---------------------------------------------------------------------------
// Port bagaj: krom çerçeve, ahşap çıtalar
// ---------------------------------------------------------------------------
{
  const y = 1.86, x0 = -0.78, x1 = 0.42, zk = 0.46;
  for (const z of [-zk, zk]) {
    cubuk([x0, y, z], [x1, y, z], 0.018, M.krom);
    for (const x of [x0 + 0.12, x1 - 0.12]) cubuk([x, y, z], [x, 1.66, z * 1.08], 0.014, M.krom);   // ayaklar
  }
  for (const x of [x0, x1]) {
    cubuk([x, y, -zk], [x, y, zk], 0.018, M.krom);
    // yükselen kemer
    const kemer = ekle(new THREE.TorusGeometry(zk, 0.016, 10, 32, PI), M.krom, [x, y, 0]);
    kemer.rotation.y = PI / 2; kemer.scale.y = 0.32;
  }
  for (let i = 0; i < 8; i++) ekle(new THREE.BoxGeometry(1.16, 0.022, 0.07), M.ahsap, [(x0 + x1) / 2, y + 0.012, -0.385 + i * 0.11]);
}

// ---------------------------------------------------------------------------
// Tekerlekler: beyaz jant, krom kapak, ince beyaz yanak
// ---------------------------------------------------------------------------
const tekerlekler = [];
for (const x of [1.22, -1.22]) for (const z of [-1, 1]) {
  const t = new THREE.Group(); t.position.set(x, 0.36, z * 0.74); araba.add(t);
  const lastik = ekle(new THREE.TorusGeometry(0.25, 0.11, 16, 40), M.lastik, null, t);
  ekle(new THREE.TorusGeometry(0.225, 0.022, 8, 40), M.jant, [0, 0, z * 0.095], t);     // beyaz yanak
  const jant = ekle(new THREE.CylinderGeometry(0.2, 0.2, 0.16, 32), M.jant, null, t);
  jant.rotation.x = PI / 2;
  const kapak = ekle(new THREE.SphereGeometry(0.11, 24, 16), M.krom, [0, 0, z * 0.07], t);
  kapak.scale.z = 0.45;
  lastik.castShadow = true;
  tekerlekler.push(t);
}

// ---------------------------------------------------------------------------
// Kamera denetimi (sürükle: döndür, tekerlek / iki parmak: yakınlaş)
// ---------------------------------------------------------------------------
const bakis = { aci: 0.75, yukseklik: 0.2, uzaklik: 8.5 };
window.__bakis = bakis;
let kendiDonsun = true, suruklenen = false;
const parmaklar = new Map(); let oncekiAra = 0;
const fare = new THREE.Vector2(0, 0);

tuval.addEventListener('pointerdown', e => { parmaklar.set(e.pointerId, e); tuval.setPointerCapture(e.pointerId); suruklenen = true; });
tuval.addEventListener('pointerup', e => { parmaklar.delete(e.pointerId); oncekiAra = 0; if (!parmaklar.size) suruklenen = false; });
tuval.addEventListener('pointercancel', e => { parmaklar.delete(e.pointerId); oncekiAra = 0; suruklenen = false; });
tuval.addEventListener('pointermove', e => {
  fare.set((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1));
  if (!parmaklar.has(e.pointerId)) return;
  const once = parmaklar.get(e.pointerId); parmaklar.set(e.pointerId, e);
  if (parmaklar.size === 1) {
    bakis.aci -= (e.clientX - once.clientX) * 0.008;
    bakis.yukseklik = THREE.MathUtils.clamp(bakis.yukseklik + (e.clientY - once.clientY) * 0.005, 0.03, 1.2);
  } else if (parmaklar.size === 2) {
    const [a, b] = [...parmaklar.values()];
    const ara = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    if (oncekiAra) bakis.uzaklik = THREE.MathUtils.clamp(bakis.uzaklik * (oncekiAra / ara), 5, 16);
    oncekiAra = ara;
  }
});
tuval.addEventListener('wheel', e => { e.preventDefault(); bakis.uzaklik = THREE.MathUtils.clamp(bakis.uzaklik * (1 + e.deltaY * 0.001), 5, 16); }, { passive: false });

function boyutla() {
  const w = innerWidth, h = innerHeight;
  cizici.setSize(w, h, false);
  kamera.aspect = w / h;
  kamera.fov = w < h ? 48 : 35;       // dikey ekranda daha geniş açı
  kamera.updateProjectionMatrix();
}
addEventListener('resize', boyutla); boyutla();
if (innerWidth < innerHeight) bakis.uzaklik = 12;   // dikey ekranda araba kadraja sığsın

// ---------------------------------------------------------------------------
// Düğmeler
// ---------------------------------------------------------------------------
let ziplamaHizi = 0, havada = false, kirpma = 0, sonrakiKirpma = 2, gece = false;
const zipla = () => { if (!havada) { havada = true; ziplamaHizi = AYAR.ziplamaGucu; } };
document.getElementById('zipla').onclick = zipla;
document.getElementById('kirp').onclick = () => { kirpma = 1; };
document.getElementById('don').onclick = e => { kendiDonsun = !kendiDonsun; e.currentTarget.setAttribute('aria-pressed', kendiDonsun); };
document.getElementById('gece').onclick = e => {
  gece = !gece; e.currentTarget.setAttribute('aria-pressed', gece);
  document.body.classList.toggle('gece', gece);
  sahne.background.set(gece ? AYAR.gokGece : AYAR.gokGunduz);
  document.body.style.background = gece ? AYAR.gokGece : AYAR.gokGunduz;
  zeminMalz.color.set(gece ? AYAR.zeminGece : AYAR.zeminGunduz);
  gokIsigi.intensity = gece ? 0.25 : 0.6; gunes.intensity = gece ? 0.5 : 2.2;
  gunes.color.set(gece ? 0x9fb6ff : 0xfff1d6);
  sahne.environmentIntensity = gece ? 0.2 : 0.55;
  M.goz.emissiveIntensity = gece ? 1.3 : 0;
  M.stop.emissiveIntensity = gece ? 1.6 : 0.2; M.amber.emissiveIntensity = gece ? 0.9 : 0.15;
};

// ---------------------------------------------------------------------------
// Canlandırma döngüsü
// ---------------------------------------------------------------------------
const saat = new THREE.Clock();
const hedef = new THREE.Vector3(0, 0.95, 0);
function kare() {
  const dt = Math.min(saat.getDelta(), 0.05), t = saat.elapsedTime;

  if (kendiDonsun && !suruklenen) bakis.aci += AYAR.donusHizi * dt;
  const ufuk = Math.cos(bakis.yukseklik) * bakis.uzaklik;
  kamera.position.set(Math.sin(bakis.aci) * ufuk, hedef.y + Math.sin(bakis.yukseklik) * bakis.uzaklik, Math.cos(bakis.aci) * ufuk);
  kamera.lookAt(hedef);

  // Zıplama
  let y = 0, ezme = 0;
  if (havada) {
    araba.userData.y = (araba.userData.y || 0) + ziplamaHizi * dt;
    ziplamaHizi -= 9.8 * dt;
    if (araba.userData.y <= 0) { araba.userData.y = 0; havada = false; araba.userData.inis = 1; }
    y = araba.userData.y;
  }
  araba.userData.inis = Math.max(0, (araba.userData.inis || 0) - dt * 4);
  ezme = Math.sin(araba.userData.inis * PI) * 0.12 * araba.userData.inis;

  // Nefes alır gibi hafif salınım
  const nefes = Math.sin(t * 2.2) * 0.012;
  const sy = 1 + nefes - ezme + (havada ? Math.min(0.08, Math.abs(ziplamaHizi) * 0.02) : 0);
  govde.scale.set(1 + (1 - sy) * 0.5, sy, 1 + (1 - sy) * 0.5);
  araba.position.y = y;
  govde.rotation.z = Math.sin(t * 1.1) * 0.008 + (havada ? ziplamaHizi * 0.012 : 0);
  govde.rotation.x = Math.sin(t * 0.9) * 0.01;

  // Göz kırpma
  sonrakiKirpma -= dt;
  if (sonrakiKirpma <= 0) { kirpma = 1; sonrakiKirpma = 2 + Math.random() * 3.5; }
  kirpma = Math.max(0, kirpma - dt * 6);
  const acik = 1 - Math.sin(kirpma * PI) * 0.92;

  // Gözbebekleri imleci (ya da kamerayı) izler
  const kam = kamera.position.clone(); araba.worldToLocal(kam);
  const bakX = THREE.MathUtils.clamp(Math.atan2(kam.z, Math.max(kam.x, 0.5)) * 0.5 + fare.x * 0.25, -0.6, 0.6);
  const bakY = THREE.MathUtils.clamp(fare.y * 0.35 + 0.05, -0.4, 0.4);
  for (const g of gozler) {
    g.top.scale.y = acik;
    g.bebek.scale.y = acik;
    g.bebek.position.z += (bakX * 0.11 - g.bebek.position.z) * 0.15;
    g.bebek.position.y += (bakY * 0.1 - g.bebek.position.y) * 0.15;
  }

  cizici.render(sahne, kamera);
  requestAnimationFrame(kare);
}
kare();
