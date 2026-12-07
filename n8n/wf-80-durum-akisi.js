// WF-80 · Durum akışı
// Panelin (web/ajan-paneli) okuduğu durum verisini verir. Sözleşme: panel.js başındaki açıklama.
// Yalnızca başlık, aşama, ajan durumu ve sayaçlar döner; fikir metni, senaryo ve adres dönmez.
// DİKKAT: 'path' gerçek değeri depoya yazılmaz (depo herkese açık). n8n'deki akışta rastgele bir
// yol durur; buradaki DURUM_YOLU yer tutucudur. Adres panelin Ayar sekmesine girilir.
import { workflow, node, trigger } from '@n8n/workflow-sdk';

const istek = trigger({
  type: 'n8n-nodes-base.webhook',
  version: 2.2,
  config: {
    name: 'Panel isteği',
    parameters: {
      httpMethod: 'GET',
      path: 'DURUM_YOLU',
      responseMode: 'responseNode',
      options: { allowedOrigins: 'https://golerugur.github.io,http://localhost:4173', ignoreBots: true }
    }
  }
});

const sonKosu = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'Son koşu',
    alwaysOutputData: true,
    parameters: {
      resource: 'row', operation: 'get',
      dataTableId: { __rl: true, mode: 'id', value: '1Nr0n0VYEhh2xTnN', cachedResultName: 'runs' },
      returnAll: false, limit: 1,
      orderBy: true, orderByColumn: 'kosu_no', orderByDirection: 'DESC'
    }
  }
});

const ajanDurumlari = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'Ajan durumları',
    executeOnce: true, alwaysOutputData: true,
    parameters: {
      resource: 'row', operation: 'get',
      dataTableId: { __rl: true, mode: 'id', value: '75M2smY6z53YPM3z', cachedResultName: 'agent_state' },
      returnAll: false, limit: 200,
      orderBy: true, orderByColumn: 'updatedAt', orderByDirection: 'DESC'
    }
  }
});

const sonOlaylar = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'Son olaylar',
    executeOnce: true, alwaysOutputData: true,
    parameters: {
      resource: 'row', operation: 'get',
      dataTableId: { __rl: true, mode: 'id', value: '1mbFOzABJWWpD95b', cachedResultName: 'agent_events' },
      returnAll: false, limit: 200,
      orderBy: true, orderByColumn: 'zaman', orderByDirection: 'DESC'
    }
  }
});

const durumuKur = node({
  type: 'n8n-nodes-base.code',
  version: 2,
  config: {
    name: 'Durumu kur',
    parameters: {
      mode: 'runOnceForAllItems',
      language: 'javaScript',
      jsCode: `
const k = $('Son koşu').first().json || {};
const var_mi = k.kosu_no != null;
const no = var_mi ? Number(k.kosu_no) : null;
const sayi = (v) => (typeof v === 'number' && isFinite(v) ? v : undefined);
const kapi = {};
if (k.kapi_k1) kapi.K1 = k.kapi_k1;
if (k.kapi_k2) kapi.K2 = k.kapi_k2;
if (k.kapi_k3) kapi.K3 = k.kapi_k3;
const ajanlar = !var_mi ? [] : $('Ajan durumları').all()
  .map((i) => i.json)
  .filter((a) => a.kod && Number(a.kosu_no) === no)
  .map((a) => ({ kod: a.kod, durum: a.durum || 'bosta', is: a.is_metni || '',
    yapilan: sayi(a.yapilan), toplam: sayi(a.toplam), kredi: a.kredi || 0,
    karakter: a.karakter || 0, tekrar: a.tekrar || 0, sure_sn: a.sure_sn || 0 }));
const olaylar = !var_mi ? [] : $('Son olaylar').all()
  .map((i) => i.json)
  .filter((o) => o.zaman && Number(o.kosu_no) === no)
  .slice(0, 80)
  .map((o) => ({ zaman: o.zaman, ajan: o.ajan || '', tur: o.tur || 'bilgi',
    metin: o.metin || '', hedef: o.hedef || null, asama: o.asama || null }));
return [{ json: {
  kosu: var_mi ? { no, baslik: k.baslik || '', asama: k.asama || null, bitti: !!k.bitti,
    higgsfield: sayi(k.higgsfield), elevenlabs: sayi(k.elevenlabs),
    baslangic: k.baslangic || null, notion: k.notion || '' } : {},
  kapi, emir: var_mi ? (k.emir || '') : '', ajanlar, olaylar,
  uretildi: new Date().toISOString()
} }];
`
    }
  }
});

const yanit = node({
  type: 'n8n-nodes-base.respondToWebhook',
  version: 1.5,
  config: {
    name: 'Yanıtla',
    parameters: {
      respondWith: 'firstIncomingItem',
      options: { responseHeaders: { entries: [{ name: 'Cache-Control', value: 'no-store' }] } }
    }
  }
});

export default workflow('wf-80-durum-akisi', 'WF-80 · Durum akışı')
  .add(istek)
  .to(sonKosu)
  .to(ajanDurumlari)
  .to(sonOlaylar)
  .to(durumuKur)
  .to(yanit);
