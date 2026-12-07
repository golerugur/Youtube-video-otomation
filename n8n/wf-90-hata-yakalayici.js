// WF-90 · Hata yakalayıcı
// Hattın herhangi bir akışı hata verince çalışır: olayı agent_events tablosuna yazar (panelin günlüğünde
// görünür) ve e-posta atar. Diğer akışların ayarında "Error Workflow" olarak bu akış seçilir.
// BILDIRIM_ADRESI yer tutucudur; gerçek adres yalnızca n8n'deki akışta durur.
import { workflow, node, trigger, expr, newCredential } from '@n8n/workflow-sdk';

const hata = trigger({
  type: 'n8n-nodes-base.errorTrigger',
  version: 1,
  config: { name: 'Akış hatası' }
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

const olayYaz = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'Olayı günlüğe yaz',
    parameters: {
      resource: 'row', operation: 'upsert',
      dataTableId: { __rl: true, mode: 'id', value: '1mbFOzABJWWpD95b', cachedResultName: 'agent_events' },
      matchType: 'allConditions',
      filters: { conditions: [{ keyName: 'anahtar', condition: 'eq', keyValue: expr("{{ 'hata:' + $('Akış hatası').first().json.execution.id }}") }] },
      columns: {
        mappingMode: 'defineBelow',
        value: {
          anahtar: expr("{{ 'hata:' + $('Akış hatası').first().json.execution.id }}"),
          kosu_no: expr('{{ $json.kosu_no ?? 0 }}'),
          zaman: expr('{{ $now.toISO() }}'),
          ajan: 'DIR',
          tur: 'hata',
          metin: expr("{{ ($('Akış hatası').first().json.workflow.name + ' · ' + ($('Akış hatası').first().json.execution.lastNodeExecuted || '?') + ': ' + ($('Akış hatası').first().json.execution.error.message || 'bilinmeyen hata')).slice(0, 240) }}"),
          asama: expr("{{ $json.asama || '' }}")
        },
        schema: [
          { id: 'anahtar', displayName: 'anahtar', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'kosu_no', displayName: 'kosu_no', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
          { id: 'zaman', displayName: 'zaman', required: false, defaultMatch: false, display: true, type: 'dateTime', canBeUsedToMatch: true },
          { id: 'ajan', displayName: 'ajan', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'tur', displayName: 'tur', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'metin', displayName: 'metin', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'asama', displayName: 'asama', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true }
        ]
      }
    }
  }
});

const epostaAt = node({
  type: 'n8n-nodes-base.gmail',
  version: 2.2,
  config: {
    name: 'Hata e-postası',
    credentials: { gmailOAuth2: newCredential('Gmail account') },
    parameters: {
      resource: 'message', operation: 'send',
      sendTo: 'BILDIRIM_ADRESI',
      subject: expr("{{ 'Video Otomasyon · hata: ' + $('Akış hatası').first().json.workflow.name }}"),
      emailType: 'text',
      message: expr("{{ 'Akış: ' + $('Akış hatası').first().json.workflow.name + '\nDüğüm: ' + ($('Akış hatası').first().json.execution.lastNodeExecuted || '?') + '\nHata: ' + ($('Akış hatası').first().json.execution.error.message || 'bilinmeyen hata') + '\nÇalıştırma: ' + ($('Akış hatası').first().json.execution.url || $('Akış hatası').first().json.execution.id) + '\n\nKoşu ilerlemez. Nedenini giderdikten sonra çalıştırmayı n8n içinden yeniden deneyebilirsin.' }}"),
      options: { appendAttribution: false }
    }
  }
});

export default workflow('wf-90-hata-yakalayici', 'WF-90 · Hata yakalayıcı')
  .add(hata)
  .to(sonKosu)
  .to(olayYaz)
  .to(epostaAt);
