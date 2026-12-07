// WF-10 · Orkestratör
// 01 brif → 02 araştırma → 03 senaryo → K1 onayı (e-posta, 7 gün bekler) → 04 sahne planı.
// K1 geri gönderilirse koşu durur. Aşama 05 ve sonrası Faz 4'te eklenir.
// BILDIRIM_ADRESI yer tutucudur; gerçek adres yalnızca n8n'deki akışta durur.
// Ayar: errorWorkflow = WF-90 (PLf3bickmmCBkQrp).
import { workflow, node, trigger, expr, ifElse, newCredential } from '@n8n/workflow-sdk';

const basla = trigger({
  type: 'n8n-nodes-base.executeWorkflowTrigger',
  version: 1.3,
  config: {
    name: 'Koşuyu al',
    parameters: { inputSource: 'workflowInputs', workflowInputs: { values: [{ name: 'kosu_no', type: 'number' }] } }
  }
});

// Olay zamanı (İ-038): başlangıç olayı zaten varsa ilk zamanı korunur.
const oncekiBaslangic = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'Önceki başlangıç olayı',
    executeOnce: true, alwaysOutputData: true,
    parameters: {
      resource: 'row', operation: 'get',
      dataTableId: { __rl: true, mode: 'id', value: '1mbFOzABJWWpD95b', cachedResultName: 'agent_events' },
      matchType: 'allConditions',
      filters: { conditions: [{ keyName: 'anahtar', condition: 'eq', keyValue: expr("{{ $('Koşuyu al').first().json.kosu_no + ':orkestrator-basladi' }}") }] },
      returnAll: true
    }
  }
});

const baslangicOlayi = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'Başlangıç olayı',
    executeOnce: true,
    parameters: {
      resource: 'row', operation: 'upsert',
      dataTableId: { __rl: true, mode: 'id', value: '1mbFOzABJWWpD95b', cachedResultName: 'agent_events' },
      matchType: 'allConditions',
      filters: { conditions: [{ keyName: 'anahtar', condition: 'eq', keyValue: expr("{{ $('Koşuyu al').first().json.kosu_no + ':orkestrator-basladi' }}") }] },
      columns: {
        mappingMode: 'defineBelow',
        value: { anahtar: expr("{{ $('Koşuyu al').first().json.kosu_no + ':orkestrator-basladi' }}"), kosu_no: expr("{{ $('Koşuyu al').first().json.kosu_no }}"), zaman: expr("{{ (() => { const e = $('Önceki başlangıç olayı').first().json || {}; return e.zaman ? new Date(e.zaman).toISOString() : $now.toISO(); })() }}"), ajan: 'DIR', tur: 'bilgi', metin: 'Orkestratör koşuyu aldı', asama: '01' },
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

const adim01 = node({
  type: 'n8n-nodes-base.executeWorkflow',
  version: 1.4,
  config: {
    name: '01 Fikir ve brif',
    parameters: {
      source: 'database',
      workflowId: { __rl: true, mode: 'id', value: 'XgvoMEv8aU8OBWV8', cachedResultName: 'WF-20…23 · Ajan adımı' },
      workflowInputs: {
        mappingMode: 'defineBelow',
        value: { kosu_no: expr("{{ $('Koşuyu al').first().json.kosu_no }}"), asama: '01', kod: 'STR', alt_ajan: 'stratejist', is_metni: 'Stratejist: fikri brife çevir' },
        schema: [
          { id: 'kosu_no', displayName: 'kosu_no', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
          { id: 'asama', displayName: 'asama', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'kod', displayName: 'kod', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'alt_ajan', displayName: 'alt_ajan', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'is_metni', displayName: 'is_metni', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
        ]
      },
      mode: 'once',
      options: { waitForSubWorkflow: true }
    }
  }
});

const adim02 = node({
  type: 'n8n-nodes-base.executeWorkflow',
  version: 1.4,
  config: {
    name: '02 Araştırma',
    parameters: {
      source: 'database',
      workflowId: { __rl: true, mode: 'id', value: 'XgvoMEv8aU8OBWV8', cachedResultName: 'WF-20…23 · Ajan adımı' },
      workflowInputs: {
        mappingMode: 'defineBelow',
        value: { kosu_no: expr("{{ $('Koşuyu al').first().json.kosu_no }}"), asama: '02', kod: 'ARS', alt_ajan: 'arastirmaci', is_metni: 'Araştırmacı: brifteki iddiaları doğrula' },
        schema: [
          { id: 'kosu_no', displayName: 'kosu_no', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
          { id: 'asama', displayName: 'asama', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'kod', displayName: 'kod', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'alt_ajan', displayName: 'alt_ajan', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'is_metni', displayName: 'is_metni', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
        ]
      },
      mode: 'once',
      options: { waitForSubWorkflow: true }
    }
  }
});

const adim03 = node({
  type: 'n8n-nodes-base.executeWorkflow',
  version: 1.4,
  config: {
    name: '03 Senaryo',
    parameters: {
      source: 'database',
      workflowId: { __rl: true, mode: 'id', value: 'XgvoMEv8aU8OBWV8', cachedResultName: 'WF-20…23 · Ajan adımı' },
      workflowInputs: {
        mappingMode: 'defineBelow',
        value: { kosu_no: expr("{{ $('Koşuyu al').first().json.kosu_no }}"), asama: '03', kod: 'SEN', alt_ajan: 'senarist', is_metni: 'Senarist: senaryoyu yaz ve puanla' },
        schema: [
          { id: 'kosu_no', displayName: 'kosu_no', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
          { id: 'asama', displayName: 'asama', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'kod', displayName: 'kod', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'alt_ajan', displayName: 'alt_ajan', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'is_metni', displayName: 'is_metni', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
        ]
      },
      mode: 'once',
      options: { waitForSubWorkflow: true }
    }
  }
});

const k1Bekliyor = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'K1 bekliyor',
    parameters: {
      resource: 'row', operation: 'upsert',
      dataTableId: { __rl: true, mode: 'id', value: '1Nr0n0VYEhh2xTnN', cachedResultName: 'runs' },
      matchType: 'allConditions',
      filters: { conditions: [{ keyName: 'kosu_no', condition: 'eq', keyValue: expr("{{ $('Koşuyu al').first().json.kosu_no }}") }] },
      columns: {
        mappingMode: 'defineBelow',
        value: { kosu_no: expr("{{ $('Koşuyu al').first().json.kosu_no }}"), durum: 'onay_bekliyor', kapi_k1: 'bekliyor', emir: 'Direktör: K1 senaryo onayı bekleniyor (e-postana bak)' },
        schema: [
          { id: 'kosu_no', displayName: 'kosu_no', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
          { id: 'durum', displayName: 'durum', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'kapi_k1', displayName: 'kapi_k1', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'emir', displayName: 'emir', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
        ]
      }
    }
  }
});

const direktorBekliyor = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'Direktör onay bekliyor',
    parameters: {
      resource: 'row', operation: 'upsert',
      dataTableId: { __rl: true, mode: 'id', value: '75M2smY6z53YPM3z', cachedResultName: 'agent_state' },
      matchType: 'allConditions',
      filters: { conditions: [{ keyName: 'anahtar', condition: 'eq', keyValue: expr("{{ $('Koşuyu al').first().json.kosu_no + ':DIR' }}") }] },
      columns: {
        mappingMode: 'defineBelow',
        value: { anahtar: expr("{{ $('Koşuyu al').first().json.kosu_no + ':DIR' }}"), kosu_no: expr("{{ $('Koşuyu al').first().json.kosu_no }}"), kod: 'DIR', durum: 'onay_bekliyor', is_metni: 'K1 senaryo onayı' },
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

const ciktilar = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'Koşunun çıktıları',
    executeOnce: true,
    parameters: {
      resource: 'row', operation: 'get',
      dataTableId: { __rl: true, mode: 'id', value: 'b2074JS8NhjWnCxD', cachedResultName: 'outputs' },
      matchType: 'allConditions',
      filters: { conditions: [{ keyName: 'kosu_no', condition: 'eq', keyValue: expr("{{ $('Koşuyu al').first().json.kosu_no }}") }] },
      returnAll: true
    }
  }
});

const epostaKur = node({
  type: 'n8n-nodes-base.code',
  version: 2,
  config: {
    name: 'Onay e-postasını kur',
    parameters: {
      mode: 'runOnceForAllItems',
      language: 'javaScript',
      jsCode: `
const no = $('Koşuyu al').first().json.kosu_no;
const kacis = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const satirlar = $input.all().map((i) => i.json).filter((o) => o.anahtar)
  .sort((a, b) => String(a.asama).localeCompare(String(b.asama)));
let govde = '<p>Koşu #' + no + ' için senaryo hazır. Aşağıda brif, araştırma ve senaryo var. Onaylarsan sahne planına geçilir; geri gönderirsen koşu durur.</p>';
for (const o of satirlar) {
  let guzel = String(o.icerik || '');
  try { guzel = JSON.stringify(JSON.parse(guzel), null, 2); } catch (e) {}
  govde += '<h3>Aşama ' + kacis(o.asama) + ' · ' + kacis(o.kod) + '</h3><p>' + kacis(o.ozet || '') + '</p><pre style="white-space:pre-wrap;font-size:13px">' + kacis(guzel) + '</pre>';
}
return [{ json: { kosu_no: no, konu: 'Video Otomasyon · K1 senaryo onayı · koşu #' + no, govde } }];
`
    }
  }
});

const k1Onayi = node({
  type: 'n8n-nodes-base.gmail',
  version: 2.2,
  config: {
    name: 'K1 onayı',
    credentials: { gmailOAuth2: newCredential('Gmail account') },
    parameters: {
      resource: 'message', operation: 'sendAndWait',
      sendTo: 'BILDIRIM_ADRESI',
      subject: expr('{{ $json.konu }}'),
      message: expr('{{ $json.govde }}'),
      responseType: 'approval',
      approvalOptions: { values: { approvalType: 'double', approveLabel: 'Onayla', disapproveLabel: 'Geri gönder' } },
      options: { limitWaitTime: { values: { limitType: 'afterTimeInterval', resumeAmount: 7, resumeUnit: 'days' } }, appendAttribution: false }
    }
  }
});

const onayMi = ifElse({
  version: 2.2,
  config: {
    name: 'Onaylandı mı?',
    parameters: {
      conditions: {
        options: { caseSensitive: true, leftValue: '', typeValidation: 'loose' },
        conditions: [{ leftValue: expr('{{ $json.data.approved }}'), operator: { type: 'boolean', operation: 'true', singleValue: true } }],
        combinator: 'and'
      }
    }
  }
});

const k1Verildi = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'K1 verildi',
    parameters: {
      resource: 'row', operation: 'upsert',
      dataTableId: { __rl: true, mode: 'id', value: '1Nr0n0VYEhh2xTnN', cachedResultName: 'runs' },
      matchType: 'allConditions',
      filters: { conditions: [{ keyName: 'kosu_no', condition: 'eq', keyValue: expr("{{ $('Koşuyu al').first().json.kosu_no }}") }] },
      columns: {
        mappingMode: 'defineBelow',
        value: { kosu_no: expr("{{ $('Koşuyu al').first().json.kosu_no }}"), durum: 'suruyor', kapi_k1: 'verildi' },
        schema: [
          { id: 'kosu_no', displayName: 'kosu_no', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
          { id: 'durum', displayName: 'durum', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'kapi_k1', displayName: 'kapi_k1', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
        ]
      }
    }
  }
});

const adim04 = node({
  type: 'n8n-nodes-base.executeWorkflow',
  version: 1.4,
  config: {
    name: '04 Sahne planı',
    parameters: {
      source: 'database',
      workflowId: { __rl: true, mode: 'id', value: 'XgvoMEv8aU8OBWV8', cachedResultName: 'WF-20…23 · Ajan adımı' },
      workflowInputs: {
        mappingMode: 'defineBelow',
        value: { kosu_no: expr("{{ $('Koşuyu al').first().json.kosu_no }}"), asama: '04', kod: 'GYO', alt_ajan: 'gorsel-yonetmen', is_metni: 'Görsel Yönetmen: sahne planını çıkar' },
        schema: [
          { id: 'kosu_no', displayName: 'kosu_no', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
          { id: 'asama', displayName: 'asama', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'kod', displayName: 'kod', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'alt_ajan', displayName: 'alt_ajan', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'is_metni', displayName: 'is_metni', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
        ]
      },
      mode: 'once',
      options: { waitForSubWorkflow: true }
    }
  }
});

const faz4Bekliyor = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'Üretim hattını bekle',
    parameters: {
      resource: 'row', operation: 'upsert',
      dataTableId: { __rl: true, mode: 'id', value: '1Nr0n0VYEhh2xTnN', cachedResultName: 'runs' },
      matchType: 'allConditions',
      filters: { conditions: [{ keyName: 'kosu_no', condition: 'eq', keyValue: expr("{{ $('Koşuyu al').first().json.kosu_no }}") }] },
      columns: {
        mappingMode: 'defineBelow',
        value: { kosu_no: expr("{{ $('Koşuyu al').first().json.kosu_no }}"), durum: 'bekliyor', emir: 'Direktör: sahne planı hazır; üretim hattı (aşama 05) kurulmadı' },
        schema: [
          { id: 'kosu_no', displayName: 'kosu_no', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
          { id: 'durum', displayName: 'durum', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'emir', displayName: 'emir', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
        ]
      }
    }
  }
});

const k1Reddedildi = node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: 'K1 geri gönderildi',
    parameters: {
      resource: 'row', operation: 'upsert',
      dataTableId: { __rl: true, mode: 'id', value: '1Nr0n0VYEhh2xTnN', cachedResultName: 'runs' },
      matchType: 'allConditions',
      filters: { conditions: [{ keyName: 'kosu_no', condition: 'eq', keyValue: expr("{{ $('Koşuyu al').first().json.kosu_no }}") }] },
      columns: {
        mappingMode: 'defineBelow',
        value: { kosu_no: expr("{{ $('Koşuyu al').first().json.kosu_no }}"), durum: 'durdu', kapi_k1: 'geri_gonderildi', emir: 'Direktör: K1 geri gönderildi, koşu durdu' },
        schema: [
          { id: 'kosu_no', displayName: 'kosu_no', required: false, defaultMatch: false, display: true, type: 'number', canBeUsedToMatch: true },
          { id: 'durum', displayName: 'durum', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'kapi_k1', displayName: 'kapi_k1', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'emir', displayName: 'emir', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
        ]
      }
    }
  }
});

// K1 yanıtından sonra Direktör'ün panel satırı güncellenir (İ-029); yoksa "onay_bekliyor" kalır.
const direktorDurumu = (ad, metin) => node({
  type: 'n8n-nodes-base.dataTable',
  version: 1.1,
  config: {
    name: ad,
    parameters: {
      resource: 'row', operation: 'upsert',
      dataTableId: { __rl: true, mode: 'id', value: '75M2smY6z53YPM3z', cachedResultName: 'agent_state' },
      matchType: 'allConditions',
      filters: { conditions: [{ keyName: 'anahtar', condition: 'eq', keyValue: expr("{{ $('Koşuyu al').first().json.kosu_no + ':DIR' }}") }] },
      columns: {
        mappingMode: 'defineBelow',
        value: { anahtar: expr("{{ $('Koşuyu al').first().json.kosu_no + ':DIR' }}"), durum: 'tamam', is_metni: metin },
        schema: [
          { id: 'anahtar', displayName: 'anahtar', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'durum', displayName: 'durum', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
          { id: 'is_metni', displayName: 'is_metni', required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true },
        ]
      }
    }
  }
});
const direktorVerdi = direktorDurumu('Direktör K1 verdi', 'K1 onaylandı');
const direktorGeriGonderdi = direktorDurumu('Direktör K1 geri gönderdi', 'K1 geri gönderildi, koşu durdu');

export default workflow('wf-10-orkestrator', 'WF-10 · Orkestratör')
  .add(basla).to(oncekiBaslangic).to(baslangicOlayi).to(adim01).to(adim02).to(adim03)
  .to(k1Bekliyor).to(direktorBekliyor).to(ciktilar).to(epostaKur).to(k1Onayi)
  .to(onayMi
    .onTrue(k1Verildi.to(direktorVerdi.to(adim04.to(faz4Bekliyor))))
    .onFalse(k1Reddedildi.to(direktorGeriGonderdi)));
