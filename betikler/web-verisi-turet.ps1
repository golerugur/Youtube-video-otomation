# web-verisi-turet.ps1
# Web sayfalarinin (ajan paneli, ikinci beyin) okudugu ortak veri dosyalarini kaynaktan uretir:
#   ajanlar/takim.json + ajanlar/promptlar/*.md  ->  web/ortak/takim.js    (window.VO_TAKIM)
#   docs/kararlar.md ("| KR-" ile baslayan satirlar) ->  web/ortak/kararlar.js (window.VO_KARARLAR)
# Tek kaynak kurali (CLAUDE.md kural 7): web/ortak/ altindaki dosyalar elle duzenlenmez.
# Sayfalar dosyaya cift tiklanarak da acildigi icin veri JSON degil JS dosyasi olarak yazilir.
#
# Kullanim:  powershell -File betikler\web-verisi-turet.ps1
#            powershell -File betikler\web-verisi-turet.ps1 -Denetle   (yazmaz, yalnizca fark var mi bakar)

param([switch]$Denetle)

# ---- Ayarlar ----
$Kok          = Split-Path -Parent $PSScriptRoot
$TakimYolu    = Join-Path $Kok 'ajanlar\takim.json'
$AjanKlasor   = Join-Path $Kok 'ajanlar'
$KararYolu    = Join-Path $Kok 'docs\kararlar.md'
$Hedef        = Join-Path $Kok 'web\ortak'
# -----------------

$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$nl = "`n"
$not = '/* TURETILMIS DOSYA - elle duzenleme. Kaynak ve betik: betikler/web-verisi-turet.ps1 */'

function ConvertTo-JsMetin([string]$s) {
    # JSON metni olarak guvenli kacis (PowerShell 5.1 ConvertTo-Json tek metin icin de calisir)
    return (ConvertTo-Json -InputObject $s -Compress)
}

# ---------- takim.js ----------
$takim = [System.IO.File]::ReadAllText($TakimYolu, $utf8) | ConvertFrom-Json
if ($takim.ajanlar.Count -lt 5 -or $takim.ajanlar.Count -gt 15) {
    throw "Takim 5 ile 15 ajan arasinda olmali; bulunan: $($takim.ajanlar.Count)"
}
foreach ($a in $takim.ajanlar) {
    $yol = Join-Path $AjanKlasor $a.talimat
    if (-not (Test-Path $yol)) { throw "Talimat dosyasi yok: $($a.talimat)" }
    $metin = [System.IO.File]::ReadAllText($yol, $utf8).Trim().Replace("`r`n", "`n")
    $a | Add-Member -NotePropertyName 'talimat_metni' -NotePropertyValue $metin -Force
}
$takimJs = $not + $nl + 'window.VO_TAKIM = ' + (ConvertTo-Json -InputObject $takim -Depth 12 -Compress) + ';' + $nl

# ---------- kararlar.js ----------
$kararlar = @()
foreach ($satir in [System.IO.File]::ReadAllLines($KararYolu, $utf8)) {
    if ($satir -notmatch '^\|\s*KR-\d+') { continue }
    $h = $satir.Trim().Trim('|').Split('|') | ForEach-Object { $_.Trim() }
    if ($h.Count -lt 5) { continue }
    $kararlar += [pscustomobject]@{ no = $h[0]; tarih = $h[1]; karar = $h[2]; neden = $h[3]; onay = $h[4] }
}
if ($kararlar.Count -eq 0) { throw 'docs/kararlar.md icinde KR- satiri bulunamadi' }
$kararJs = $not + $nl + 'window.VO_KARARLAR = ' + (ConvertTo-Json -InputObject @($kararlar) -Depth 4 -Compress) + ';' + $nl

# ---------- yaz ya da denetle ----------
$dosyalar = @(
    @{ ad = 'takim.js';    icerik = $takimJs },
    @{ ad = 'kararlar.js'; icerik = $kararJs }
)
if (-not $Denetle -and -not (Test-Path $Hedef)) { New-Item -ItemType Directory -Force $Hedef | Out-Null }

$fark = 0
foreach ($d in $dosyalar) {
    $yol = Join-Path $Hedef $d.ad
    $eski = if (Test-Path $yol) { [System.IO.File]::ReadAllText($yol, $utf8) } else { $null }
    if ($eski -ceq $d.icerik) { Write-Output "ayni      web/ortak/$($d.ad)"; continue }
    $fark++
    if ($Denetle) { Write-Output "FARKLI    web/ortak/$($d.ad)" }
    else { [System.IO.File]::WriteAllText($yol, $d.icerik, $utf8); Write-Output "yazildi   web/ortak/$($d.ad)" }
}
Write-Output "$($takim.ajanlar.Count) ajan, $($kararlar.Count) karar; degisen dosya: $fark"
if ($Denetle -and $fark -gt 0) { exit 1 }
