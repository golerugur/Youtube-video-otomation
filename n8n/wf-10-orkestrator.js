// WF-10 · Orkestratör (iskelet)
// Koşu numarasını alır, koşuyu 01 aşamasına taşır, Direktör durumunu ve başlangıç olayını yazar.
// Aşama akışları (WF-20…23) ve K1 beklemesi sonra eklenir. Üç yazma da anahtar üzerinden upsert'tir:
// akış iki kez çalışınca çift kayıt oluşmaz (7 Aralık 2026'da sınandı).
import { workflow, node, trigger, expr } from '@n8n/workflow-sdk';

const basla = trigger({
  type: 'n8n-nodes-base.executeWorkflowTrigger',
  version: 1.3,
  config: {
    name: 'Koşuyu al',
    parameters: { inputSource: 'workflowInputs', workflowInputs: { values: [{ name: 'kosu_no', type: 'number' }] } }
  }
});

const kosuyuGuncelle = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'Koşuyu 01 aşamasına al',
    parameters: {
      resource: 'row', operation: 'upsert',
      dataTableId: { __rl: true, mode: 'id', value: '1Nr0n0VYEhh2xTnN', cachedResultName: 'runs' },
      matchType: 'allConditions',
      filters: { conditions: [{ keyName: 'kosu_no', condition: 'eq', keyValue: expr("{{ $('Koşuyu al').first().json.kosu_no }}") }] },
      columns: {
        mappingMode: 'defineBelow',
        value: {
          kosu_no: expr("{{ $('Koşuyu al').first().json.kosu_no }}"),
          asama: '01',
          durum: 'bekliyor',
          emir: 'Direktör: aşama akışları kurulmadı, koşu 01 aşamasında bekliyor'
        },
        schema: [
          { id: 'kosu_no', displayName: 'kosu_no', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
          { id: 'asama', displayName: 'asama', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'durum', displayName: 'durum', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'emir', displayName: 'emir', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
        ]
      }
    }
  }
});

const direktorDurumu = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'Direktör durumu',
    parameters: {
      resource: 'row', operation: 'upsert',
      dataTableId: { __rl: true, mode: 'id', value: '75M2smY6z53YPM3z', cachedResultName: 'agent_state' },
      matchType: 'allConditions',
      filters: { conditions: [{ keyName: 'anahtar', condition: 'eq', keyValue: expr("{{ $('Koşuyu al').first().json.kosu_no + ':DIR' }}") }] },
      columns: {
        mappingMode: 'defineBelow',
        value: {
          anahtar: expr("{{ $('Koşuyu al').first().json.kosu_no + ':DIR' }}"),
          kosu_no: expr("{{ $('Koşuyu al').first().json.kosu_no }}"),
          kod: 'DIR',
          durum: 'bekliyor',
          is_metni: 'Aşama akışları bekleniyor'
        },
        schema: [
          { id: 'anahtar', displayName: 'anahtar', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'kosu_no', displayName: 'kosu_no', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
          { id: 'kod', displayName: 'kod', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'durum', displayName: 'durum', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'is_metni', displayName: 'is_metni', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
        ]
      }
    }
  }
});

const olay = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'Başlangıç olayı',
    parameters: {
      resource: 'row', operation: 'upsert',
      dataTableId: { __rl: true, mode: 'id', value: '1mbFOzABJWWpD95b', cachedResultName: 'agent_events' },
      matchType: 'allConditions',
      filters: { conditions: [{ keyName: 'anahtar', condition: 'eq', keyValue: expr("{{ $('Koşuyu al').first().json.kosu_no + ':orkestrator-basladi' }}") }] },
      columns: {
        mappingMode: 'defineBelow',
        value: {
          anahtar: expr("{{ $('Koşuyu al').first().json.kosu_no + ':orkestrator-basladi' }}"),
          kosu_no: expr("{{ $('Koşuyu al').first().json.kosu_no }}"),
          zaman: expr('{{ $now.toISO() }}'),
          ajan: 'DIR',
          tur: 'bilgi',
          metin: 'Orkestratör koşuyu aldı',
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

export default workflow('wf-10-orkestrator', 'WF-10 · Orkestratör')
  .add(basla)
  .to(kosuyuGuncelle)
  .to(direktorDurumu)
  .to(olay);
