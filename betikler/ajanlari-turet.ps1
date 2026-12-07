# ajanlari-turet.ps1
# ajanlar/takim.json + ajanlar/promptlar/*.md kaynagindan .claude/agents/*.md dosyalarini uretir.
# Tek kaynak kurali (CLAUDE.md kural 7): .claude/agents/ altindaki dosyalar elle duzenlenmez;
# talimati ajanlar/promptlar/ altinda degistir, sonra bu betigi calistir.
#
# Kullanim:  powershell -File betikler\ajanlari-turet.ps1
#            powershell -File betikler\ajanlari-turet.ps1 -Denetle   (yazmaz, yalnizca fark var mi bakar)

param([switch]$Denetle)

# ---- Ayarlar ----
$Kok        = Split-Path -Parent $PSScriptRoot
$TakimYolu  = Join-Path $Kok 'ajanlar\takim.json'
$AjanKlasor = Join-Path $Kok 'ajanlar'
$Hedef      = Join-Path $Kok '.claude\agents'
# -----------------

$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding($false)

$takim = [System.IO.File]::ReadAllText($TakimYolu, $utf8) | ConvertFrom-Json
$ortak = [System.IO.File]::ReadAllText((Join-Path $AjanKlasor $takim.ortak_talimat), $utf8).Trim()

if ($takim.ajanlar.Count -lt 5 -or $takim.ajanlar.Count -gt 15) {
    throw "Takim 5 ile 15 ajan arasinda olmali; bulunan: $($takim.ajanlar.Count)"
}

if (-not $Denetle -and -not (Test-Path $Hedef)) { New-Item -ItemType Directory -Force $Hedef | Out-Null }

$fark = 0
$beklenen = @()
foreach ($a in $takim.ajanlar) {
    $talimatYolu = Join-Path $AjanKlasor $a.talimat
    if (-not (Test-Path $talimatYolu)) { throw "Talimat dosyasi yok: $($a.talimat)" }
    $talimat = [System.IO.File]::ReadAllText($talimatYolu, $utf8).Trim()

    $aciklama = "$($a.ad) ($($a.kod)). $($a.sorumluluk)."
    $aciklama = $aciklama.Replace('"', "'")
    $araclar  = ($a.claude_code_araclari -join ', ')

    $nl = "`n"
    $icerik = "---$nl" +
              "name: $($a.alt_ajan)$nl" +
              "description: `"$aciklama`"$nl" +
              "tools: $araclar$nl" +
              "---$nl$nl" +
              "<!-- TURETILMIS DOSYA. Elle duzenleme. Kaynak: ajanlar/takim.json ve ajanlar/$($a.talimat). Yenilemek icin: betikler/ajanlari-turet.ps1 -->$nl$nl" +
              $talimat + "$nl$nl---$nl$nl" + $ortak + $nl
    $icerik = $icerik -replace "`r`n", "`n"

    $dosya = Join-Path $Hedef "$($a.alt_ajan).md"
    $beklenen += "$($a.alt_ajan).md"
    $eski = if (Test-Path $dosya) { [System.IO.File]::ReadAllText($dosya, $utf8) } else { $null }
    if ($eski -ne $icerik) {
        $fark++
        if ($Denetle) { Write-Output "FARK: $($a.alt_ajan).md" }
        else { [System.IO.File]::WriteAllText($dosya, $icerik, $utf8); Write-Output "yazildi: $($a.alt_ajan).md" }
    }
}

# Kaynakta karsiligi olmayan dosyalari yalnizca bildir; silme karari kullanicinindir.
if (Test-Path $Hedef) {
    Get-ChildItem $Hedef -Filter *.md | Where-Object { $beklenen -notcontains $_.Name } |
        ForEach-Object { Write-Output "UYARI: kaynakta karsiligi yok, dokunulmadi: $($_.Name)" }
}

Write-Output "$($takim.ajanlar.Count) ajan, $fark degisiklik."
if ($Denetle -and $fark -gt 0) { exit 1 }
