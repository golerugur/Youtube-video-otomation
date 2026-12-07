// WF-00 · Giriş
// Formdan fikri alır, sıradaki koşu numarasıyla runs kaydını açar, açılış olayını yazar ve
// orkestratörü (WF-10) beklemeden başlatır.
// FORM_YOLU yer tutucudur; formun gerçek adresi depoya yazılmaz (adresi bilen herkes koşu açabilir).
import { workflow, node, trigger, expr } from '@n8n/workflow-sdk';

const form = trigger({
  type: 'n8n-nodes-base.formTrigger',
  version: 2.7,
  config: {
    name: 'Fikir formu',
    parameters: {
      formTitle: 'Yeni video',
      formDescription: 'Fikrini yaz; koşu açılır ve ajan takımı çalışmaya başlar. İlerlemeyi Ajan Paneli\'nden izlersin.',
      formFields: {
        values: [
          { fieldLabel: 'Fikir', fieldName: 'fikir', fieldType: 'textarea', placeholder: 'Videonun fikri: kim, ne olur, nasıl biter?', requiredField: true },
          { fieldLabel: 'Kısa başlık (isteğe bağlı)', fieldName: 'baslik', fieldType: 'text', placeholder: 'Panelde görünecek ad' }
        ]
      },
      responseMode: 'onReceived',
      options: {
        path: 'FORM_YOLU',
        buttonLabel: 'Koşuyu başlat',
        appendAttribution: false,
        ignoreBots: true,
        respondWithOptions: { values: { respondWith: 'text', formSubmittedText: 'Koşu açıldı. Ajan Paneli\'nden izleyebilirsin.' } }
      }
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

const hazirla = node({
  type: 'n8n-nodes-base.code',
  version: 2,
  config: {
    name: 'Koşuyu hazırla',
    parameters: {
      mode: 'runOnceForAllItems',
      language: 'javaScript',
      jsCode: `
const f = $('Fikir formu').first().json;
const son = $('Son koşu').first().json || {};
const fikir = String(f.fikir || '').trim();
if (!fikir) throw new Error('Fikir boş');
const temiz = fikir.replace(/\\s+/g, ' ');
let baslik = String(f.baslik || '').trim() || temiz.slice(0, 60);
if (baslik.length > 80) baslik = baslik.slice(0, 80);
return [{ json: { kosu_no: (Number(son.kosu_no) || 0) + 1, baslik, fikir: fikir.slice(0, 4000), baslangic: new Date().toISOString() } }];
`
    }
  }
});

const kosuAc = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'Koşu kaydını aç',
    parameters: {
      resource: 'row', operation: 'insert',
      dataTableId: { __rl: true, mode: 'id', value: '1Nr0n0VYEhh2xTnN', cachedResultName: 'runs' },
      columns: {
        mappingMode: 'defineBelow',
        value: {
          kosu_no: expr('{{ $json.kosu_no }}'),
          baslik: expr('{{ $json.baslik }}'),
          fikir: expr('{{ $json.fikir }}'),
          asama: '01',
          durum: 'acildi',
          bitti: false,
          emir: 'Direktör: koşu açıldı',
          higgsfield: 0,
          elevenlabs: 0,
          baslangic: expr('{{ $json.baslangic }}')
        },
        schema: [
          { id: 'kosu_no', displayName: 'kosu_no', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
          { id: 'baslik', displayName: 'baslik', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'fikir', displayName: 'fikir', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'asama', displayName: 'asama', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'durum', displayName: 'durum', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'bitti', displayName: 'bitti', required: false, defaultMatch: false, display: true, type: 'boolean', canBeUsedToMatch: true },
          { id: 'emir', displayName: 'emir', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'higgsfield', displayName: 'higgsfield', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
          { id: 'elevenlabs', displayName: 'elevenlabs', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
          { id: 'baslangic', displayName: 'baslangic', required: false, defaultMatch: false, display: true, type: 'dateTime', canBeUsedToMatch: true },
        ]
      }
    }
  }
});

const acilisOlayi = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'Açılış olayı',
    parameters: {
      resource: 'row', operation: 'upsert',
      dataTableId: { __rl: true, mode: 'id', value: '1mbFOzABJWWpD95b', cachedResultName: 'agent_events' },
      matchType: 'allConditions',
      filters: { conditions: [{ keyName: 'anahtar', condition: 'eq', keyValue: expr("{{ $('Koşuyu hazırla').first().json.kosu_no + ':acildi' }}") }] },
      columns: {
        mappingMode: 'defineBelow',
        value: {
          anahtar: expr("{{ $('Koşuyu hazırla').first().json.kosu_no + ':acildi' }}"),
          kosu_no: expr("{{ $('Koşuyu hazırla').first().json.kosu_no }}"),
          zaman: expr("{{ $('Koşuyu hazırla').first().json.baslangic }}"),
          ajan: 'DIR',
          tur: 'bilgi',
          metin: expr("{{ 'Koşu #' + $('Koşuyu hazırla').first().json.kosu_no + ' açıldı' }}"),
          asama: '01'
        },
        schema: [
          { id: 'anahtar', displayName: 'anahtar', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'kosu_no', displayName: 'kosu_no', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
          { id: 'zaman', displayName: 'zaman', required: false, defaultMatch: false, display: true, type: 'dateTime', canBeUsedToMatch: true },
          { id: 'ajan', displayName: 'ajan', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'tur', displayName: 'tur', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'metin', displayName: 'metin', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'asama', displayName: 'asama', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
        ]
      }
    }
  }
});

const orkestratoruBaslat = node({
  type: 'n8n-nodes-base.executeWorkflow',
  version: 1.4,
  config: {
    name: 'Orkestratörü başlat',
    parameters: {
      source: 'database',
      workflowId: { __rl: true, mode: 'id', value: 'UT2myp1ksAChv5wZ', cachedResultName: 'WF-10 · Orkestratör' },
      workflowInputs: {
        mappingMode: 'defineBelow',
        value: { kosu_no: expr("{{ $('Koşuyu hazırla').first().json.kosu_no }}") },
        schema: [
          { id: 'kosu_no', displayName: 'kosu_no', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
        ]
      },
      mode: 'once',
      options: { waitForSubWorkflow: false }
    }
  }
});

export default workflow('wf-00-giris', 'WF-00 · Giriş')
  .add(form)
  .to(sonKosu)
  .to(hazirla)
  .to(kosuAc)
  .to(acilisOlayi)
  .to(orkestratoruBaslat);
