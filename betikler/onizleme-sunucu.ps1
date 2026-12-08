<#
  Video Otomasyon - yerel önizleme sunucusu

  Kurulum gerektirmez: Windows PowerShell ile gelen System.Net.HttpListener sınıfını kullanır.
  Yalnızca bu bilgisayardan (localhost) erişilir, yalnızca izinli klasörleri sunar, hiçbir dosyayı değiştirmez.

  Kullanım:
    powershell -File betikler\onizleme-sunucu.ps1              -> http://localhost:4173/
    powershell -File betikler\onizleme-sunucu.ps1 -Port 5000
    powershell -File betikler\onizleme-sunucu.ps1 -Videolar -Port 4174
                                                               -> medya klasörü (%USERPROFILE%\Videos\video-otomasyon),
                                                                  depo dışındaki bitmiş videolar; sayfa: /onizleme/
  Durdurmak için pencereyi kapat ya da Ctrl+C.
  Claude uygulamasının önizleme bölmesi bu betiği .claude\launch.json üzerinden başlatır.
#>
[CmdletBinding()]
param(
  [int]$Port = 4173,
  [string]$Kok = '',
  [switch]$Videolar
)

# ==================== AYARLAR (istersen değiştir) ====================
$IzinliKlasorler = @('docs', 'web', 'referanslar')   # yalnızca bu klasörlerin içi sunulur
$VarsayilanDosya = 'index.html'                       # klasör adresi istenince sunulan dosya
$SayfaBasligi    = 'Video Otomasyon - Önizleme'
# =====================================================================

$ErrorActionPreference = 'Stop'
try { [Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false) } catch { }

function Write-Satir([string]$Metin) {
  [Console]::Out.WriteLine($Metin)
  [Console]::Out.Flush()
}

if ($Videolar) {
  # Medya klasörü depo dışındadır (KR-033); her film klasörü ve onizleme\ sunulur.
  $Kok = Join-Path $env:USERPROFILE 'Videos\video-otomasyon'
  $IzinliKlasorler = @(Get-ChildItem -LiteralPath $Kok -Directory | Where-Object { -not $_.Name.StartsWith('.') } | ForEach-Object { $_.Name })
  $SayfaBasligi = 'Video Otomasyon - Videolar'
}
if (-not $Kok) { $Kok = Split-Path -Parent $PSScriptRoot }
$KokTam = [IO.Path]::GetFullPath($Kok).TrimEnd('\')

$Turler = @{
  '.html' = 'text/html; charset=utf-8';        '.htm'  = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8';         '.js'   = 'text/javascript; charset=utf-8'
  '.mjs'  = 'text/javascript; charset=utf-8';  '.json' = 'application/json; charset=utf-8'
  '.map'  = 'application/json; charset=utf-8'; '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png';                       '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg';                      '.gif'  = 'image/gif'
  '.webp' = 'image/webp';                      '.ico'  = 'image/x-icon'
  '.txt'  = 'text/plain; charset=utf-8';       '.md'   = 'text/plain; charset=utf-8'
  '.csv'  = 'text/csv; charset=utf-8';         '.srt'  = 'text/plain; charset=utf-8'
  '.vtt'  = 'text/vtt; charset=utf-8';         '.woff' = 'font/woff'
  '.woff2' = 'font/woff2';                     '.ttf'  = 'font/ttf'
  '.mp4'  = 'video/mp4';                       '.webm' = 'video/webm'
  '.mp3'  = 'audio/mpeg';                      '.wav'  = 'audio/wav'
}

function Send-Metin($Yanit, [int]$Kod, [string]$Metin, [string]$Tur = 'text/plain; charset=utf-8', [bool]$GovdeYok = $false) {
  $bayt = [Text.Encoding]::UTF8.GetBytes($Metin)
  $Yanit.StatusCode = $Kod
  $Yanit.ContentType = $Tur
  $Yanit.ContentLength64 = $bayt.Length
  if (-not $GovdeYok) { $Yanit.OutputStream.Write($bayt, 0, $bayt.Length) }
}

# İstenen adresi diskteki tam yola çevirir. İzinli değilse $null döner.
function Resolve-Yol([string]$UrlYolu) {
  if ($UrlYolu.IndexOf([char]0) -ge 0) { return $null }
  $parcalar = @($UrlYolu.Split('/') | Where-Object { $_ -ne '' })
  if ($parcalar.Count -eq 0) { return $null }
  foreach ($p in $parcalar) {
    if ($p -eq '..' -or $p.StartsWith('.', [StringComparison]::Ordinal)) { return $null }   # .git, .claude, .env, ..
    if ($p.IndexOfAny([char[]]@('\', ':', '*', '?', '"', '<', '>', '|')) -ge 0) { return $null }
    if ($p.EndsWith('.', [StringComparison]::Ordinal) -or $p.EndsWith(' ', [StringComparison]::Ordinal)) { return $null }
  }
  $ilk = $parcalar[0]
  $izinli = $false
  foreach ($k in $IzinliKlasorler) { if ([string]::Equals($k, $ilk, [StringComparison]::OrdinalIgnoreCase)) { $izinli = $true } }
  if (-not $izinli) { return $null }
  $tam = [IO.Path]::GetFullPath([IO.Path]::Combine($KokTam, ($parcalar -join '\')))
  $sinir = [IO.Path]::Combine($KokTam, $ilk)
  if (-not ($tam.Equals($sinir, [StringComparison]::OrdinalIgnoreCase) -or
            $tam.StartsWith($sinir + '\', [StringComparison]::OrdinalIgnoreCase))) { return $null }
  return $tam
}

# Kök adres (/) için: izinli klasörlerdeki HTML sayfalarının listesi.
function Get-DizinSayfasi {
  $kod = [System.Net.WebUtility]   # HTML kaçışı için; yalnızca bu işlevin içinde geçerli
  $sb = New-Object System.Text.StringBuilder
  [void]$sb.Append('<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">')
  [void]$sb.Append('<title>' + $kod::HtmlEncode($SayfaBasligi) + '</title><style>')
  [void]$sb.Append('body{font:16px/1.5 system-ui,Segoe UI,sans-serif;margin:0;padding:32px 20px;background:#f4f5f2;color:#1c2321}')
  [void]$sb.Append('main{max-width:720px;margin:0 auto}h1{font-size:22px;margin:0 0 4px}p{margin:0 0 20px;color:#55605c}')
  [void]$sb.Append('h2{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#55605c;margin:24px 0 8px}')
  [void]$sb.Append('ul{list-style:none;margin:0;padding:0}li{margin:0 0 8px}')
  [void]$sb.Append('a{display:block;padding:12px 14px;background:#fff;border:1px solid #d5dad6;border-radius:8px;color:#0b5c57;text-decoration:none}')
  [void]$sb.Append('a:hover,a:focus{border-color:#0b5c57}small{display:block;color:#55605c;font-size:13px}')
  [void]$sb.Append('</style></head><body><main><h1>' + $kod::HtmlEncode($SayfaBasligi) + '</h1>')
  [void]$sb.Append('<p>Bu bilgisayarda çalışan yerel önizleme. Yalnızca ' + $kod::HtmlEncode(($IzinliKlasorler -join ', ')) + ' klasörleri sunulur.</p>')
  $toplam = 0
  foreach ($k in $IzinliKlasorler) {
    $kl = Join-Path $KokTam $k
    if (-not (Test-Path -LiteralPath $kl -PathType Container)) { continue }
    $sayfalar = @(Get-ChildItem -LiteralPath $kl -Recurse -File -Filter '*.html' -ErrorAction SilentlyContinue | Sort-Object FullName)
    if ($sayfalar.Count -eq 0) { continue }
    [void]$sb.Append('<h2>' + $kod::HtmlEncode($k) + '</h2><ul>')
    foreach ($s in $sayfalar) {
      $goreli = $s.FullName.Substring($KokTam.Length + 1).Replace('\', '/')
      if ($null -eq (Resolve-Yol ('/' + $goreli))) { continue }
      $adres = '/' + ((($goreli.Split('/')) | ForEach-Object { [Uri]::EscapeDataString($_) }) -join '/')
      $etiket = $goreli
      if ($s.Name -ieq $VarsayilanDosya) {
        $adres = $adres.Substring(0, $adres.Length - $VarsayilanDosya.Length)
        $etiket = $goreli.Substring(0, $goreli.Length - $VarsayilanDosya.Length)
      }
      $boyut = [math]::Max(1, [math]::Round($s.Length / 1KB))
      [void]$sb.Append('<li><a href="' + $kod::HtmlEncode($adres) + '">' + $kod::HtmlEncode($etiket) +
        '<small>' + $boyut + ' KB · ' + $s.LastWriteTime.ToString('dd.MM.yyyy HH:mm') + '</small></a></li>')
      $toplam++
    }
    [void]$sb.Append('</ul>')
  }
  if ($toplam -eq 0) { [void]$sb.Append('<p>Henüz sunulacak bir HTML sayfası yok.</p>') }
  [void]$sb.Append('</main></body></html>')
  return $sb.ToString()
}

$dinleyici = New-Object System.Net.HttpListener
$dinleyici.Prefixes.Add("http://localhost:$Port/")
try {
  $dinleyici.Start()
} catch {
  Write-Satir ("HATA: {0} numaralı port açılamadı: {1}" -f $Port, $_.Exception.Message)
  Write-Satir 'Başka bir port dene: powershell -File betikler\onizleme-sunucu.ps1 -Port 5000'
  exit 1
}

Write-Satir ("Önizleme sunucusu çalışıyor: http://localhost:{0}/" -f $Port)
Write-Satir ("Kök klasör: {0}" -f $KokTam)
Write-Satir ("Sunulan klasörler: {0}" -f ($IzinliKlasorler -join ', '))
Write-Satir 'Durdurmak için Ctrl+C.'

try {
  while ($dinleyici.IsListening) {
    $gorev = $dinleyici.GetContextAsync()
    while (-not $gorev.Wait(300)) { }
    $baglam = $gorev.Result
    $istek = $baglam.Request
    $yanit = $baglam.Response
    $kod = 500
    try {
      $yanit.Headers['Cache-Control'] = 'no-store'
      $yanit.Headers['X-Content-Type-Options'] = 'nosniff'
      $basOnly = ($istek.HttpMethod -eq 'HEAD')
      $yol = [Uri]::UnescapeDataString($istek.Url.AbsolutePath)

      if (-not $istek.IsLocal) {
        # Port ağdan görünse bile yalnızca bu bilgisayardan gelen istekler yanıtlanır.
        $kod = 403; Send-Metin $yanit $kod 'Yalnızca bu bilgisayardan erişilebilir.' 'text/plain; charset=utf-8' $basOnly
      }
      elseif ($istek.HttpMethod -ne 'GET' -and -not $basOnly) {
        $yanit.Headers['Allow'] = 'GET, HEAD'
        $kod = 405; Send-Metin $yanit $kod 'Yalnızca GET ve HEAD desteklenir.' 'text/plain; charset=utf-8' $false
      }
      elseif ($yol -eq '/') {
        $kod = 200; Send-Metin $yanit $kod (Get-DizinSayfasi) 'text/html; charset=utf-8' $basOnly
      }
      else {
        $tam = Resolve-Yol $yol
        if ($null -eq $tam) {
          $kod = 404; Send-Metin $yanit $kod 'Bulunamadı.' 'text/plain; charset=utf-8' $basOnly
        }
        elseif (Test-Path -LiteralPath $tam -PathType Container) {
          if (-not $yol.EndsWith('/')) {
            $kod = 301
            $yanit.StatusCode = $kod
            $yanit.RedirectLocation = $istek.Url.AbsolutePath + '/'
            $yanit.ContentLength64 = 0
          } else {
            $giris = Join-Path $tam $VarsayilanDosya
            if (Test-Path -LiteralPath $giris -PathType Leaf) { $tam = $giris } else { $tam = $null }
          }
        }
        if ($kod -eq 500) {
          if ($null -eq $tam -or -not (Test-Path -LiteralPath $tam -PathType Leaf)) {
            $kod = 404; Send-Metin $yanit $kod 'Bulunamadı.' 'text/plain; charset=utf-8' $basOnly
          } else {
            $uz = [IO.Path]::GetExtension($tam).ToLowerInvariant()
            $tur = $Turler[$uz]
            if (-not $tur) { $tur = 'application/octet-stream' }
            $akis = New-Object IO.FileStream($tam, [IO.FileMode]::Open, [IO.FileAccess]::Read, [IO.FileShare]::ReadWrite)
            try {
              $kod = 200
              $yanit.StatusCode = $kod
              $yanit.ContentType = $tur
              $yanit.ContentLength64 = $akis.Length
              if (-not $basOnly) { $akis.CopyTo($yanit.OutputStream) }
            } finally { $akis.Dispose() }
          }
        }
      }
    } catch {
      try { if ($kod -eq 500) { Send-Metin $yanit 500 'Sunucu hatası.' } } catch { }
      Write-Satir ("  hata: {0}" -f $_.Exception.Message)
    } finally {
      try { $yanit.Close() } catch { }
      Write-Satir ("{0} {1} {2} {3}" -f (Get-Date).ToString('HH:mm:ss'), $kod, $istek.HttpMethod, $istek.Url.AbsolutePath)
    }
  }
} finally {
  try { $dinleyici.Stop(); $dinleyici.Close() } catch { }
  Write-Satir 'Önizleme sunucusu durdu.'
}
