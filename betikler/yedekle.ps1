<#
  yedekle.ps1  ·  Video Otomasyon projesinin anlık yedeğini alır.

  NE YAPAR
    1. Proje klasörünü (aşağıdaki "hariç" listesi dışında, .git dahil) tarih damgalı yeni bir klasöre kopyalar.
    2. Claude'un bu projeye ait hafıza notlarını yedeğe ekler.
    3. Oturum dökümlerinden senin yazdığın istemleri çıkarır, "istemler-otomatik.md" olarak yedeğe yazar.
    4. Son yedekten beri hiçbir şey değişmediyse yeni klasör açmaz.
    Proje dosyalarına dokunmaz, hiçbir şeyi silmez. Yalnızca okur ve yedek klasörüne yazar.

  NASIL ÇALIŞTIRILIR
    Elle      : powershell -File betikler\yedekle.ps1
    Etiketli  : powershell -File betikler\yedekle.ps1 -Etiket faz0-onay
    Zorla     : powershell -File betikler\yedekle.ps1 -Zorla        (değişiklik olmasa da yedek alır)
    Otomatik  : .claude\settings.json içindeki PreCompact kancası, her bağlam sıkıştırmasından önce
                bu betiği -Kanca ile çağırır. O kipte ekrana yazdıkları özetleyiciye talimat olarak gider.

  NOT
    Dosya "UTF-8 (BOM'lu)" olarak kayıtlı kalmalı; yoksa Windows PowerShell 5.1 Türkçe harfleri bozuk okur.
    (VS Code'da sağ alttaki kodlama kutusu "UTF-8 with BOM" göstermeli.)
#>
[CmdletBinding()]
param(
  [switch]$Kanca,
  [string]$Etiket = '',
  [switch]$Zorla
)

# ==================== AYARLAR (istersen değiştir) ====================
# Yedeklerin toplandığı klasör. Bilerek proje klasörünün ve OneDrive'ın dışında tutulur.
$YedekKoku      = Join-Path $env:USERPROFILE 'Yedekler\video-otomasyon'
# Yedeğe girmeyen klasör adları (her derinlikte) ve dosya kalıpları. Büyük medya dosyaları bilerek dışarıda.
$HaricKlasorler = @('.yedekler', 'node_modules', 'ciktilar', 'medya', 'dist', '__pycache__', '.venv')
$HaricDosyalar  = @('*.mp4', '*.mov', '*.wav', '*.mp3', '*.tmp', 'Thumbs.db', 'desktop.ini')
# Git sürüm geçmişi (.git klasörü) yedeğe girsin mi?
$GitDahil       = $true
# Kanca kipinde özetleyiciye iletilecek istem günlüğünün en fazla karakter sayısı.
$IstemSiniri    = 12000
# =====================================================================

$ErrorActionPreference = 'Stop'
$Utf8Bomlu  = New-Object System.Text.UTF8Encoding $true
$Utf8Bomsuz = New-Object System.Text.UTF8Encoding $false
$Uyarilar   = New-Object System.Collections.ArrayList
$Baslangic  = Get-Date

function Write-Bilgi([string]$Mesaj) {
  # Kanca kipinde stdout özetleyiciye gittiği için bilgi satırları yalnızca elle çalıştırmada yazılır.
  if (-not $Kanca) { Write-Host $Mesaj }
}

# ---------- Kanca girdisi (stdin'deki JSON) ----------
$Tetik = 'elle'
$KancaOlayi = ''
if ($Kanca) {
  $Tetik = 'kanca'
  try { [Console]::OutputEncoding = $Utf8Bomsuz } catch { }
  try {
    if ([Console]::IsInputRedirected) {
      $girdiOkuyucu = New-Object System.IO.StreamReader([Console]::OpenStandardInput(), $Utf8Bomsuz)
      $hamGirdi = $girdiOkuyucu.ReadToEnd()
      if ($hamGirdi -and $hamGirdi.Trim()) {
        $girdi = $hamGirdi | ConvertFrom-Json
        if ($girdi.hook_event_name) { $KancaOlayi = [string]$girdi.hook_event_name }
        $tur = [string]$girdi.trigger
        if ($tur -eq 'auto') { $Tetik = 'sikistirma-oto' }
        elseif ($tur -eq 'manual') { $Tetik = 'sikistirma-elle' }
        elseif ($KancaOlayi -eq 'PreCompact') { $Tetik = 'sikistirma' }
      }
    }
  } catch { [void]$Uyarilar.Add('kanca girdisi okunamadı: ' + $_.Exception.Message) }
}
if (-not $Etiket) { $Etiket = $Tetik }
$Etiket = ($Etiket -replace '[^A-Za-z0-9\-]', '-').Trim('-')
if (-not $Etiket) { $Etiket = 'elle' }

# ---------- Yollar ----------
$Proje         = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path.TrimEnd('\')
$KokTam        = [System.IO.Path]::GetFullPath($YedekKoku).TrimEnd('\')
$ClaudeKok     = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { Join-Path $env:USERPROFILE '.claude' }
$ClaudeProje   = Join-Path (Join-Path $ClaudeKok 'projects') ($Proje -replace '[^A-Za-z0-9]', '-')
$HafizaKlasoru = Join-Path $ClaudeProje 'memory'
$GunlukDosyasi = Join-Path $KokTam 'yedek-gunlugu.txt'
$ImzaDosyasi   = Join-Path $KokTam 'son-imza.txt'

# ---------- Yardımcılar ----------
function Get-ProjeDosyalari {
  # Yedeğe girecek dosyaların listesi (.git ayrıca, commit kimliğiyle izlenir).
  $adlar = @($HaricKlasorler) + '.git'
  $desen = '(^|\\)(' + (($adlar | ForEach-Object { [regex]::Escape($_) }) -join '|') + ')(\\|$)'
  $secenek = [System.Text.RegularExpressions.RegexOptions]'IgnoreCase, CultureInvariant'
  $re = New-Object System.Text.RegularExpressions.Regex($desen, $secenek)
  foreach ($f in (Get-ChildItem -LiteralPath $Proje -Recurse -File -Force -ErrorAction SilentlyContinue)) {
    if ($f.FullName.StartsWith($KokTam + '\', [System.StringComparison]::OrdinalIgnoreCase)) { continue }
    $goreli = $f.FullName.Substring($Proje.Length).TrimStart('\')
    if ($re.IsMatch($goreli)) { continue }
    $atla = $false
    foreach ($k in $HaricDosyalar) { if ($f.Name -like $k) { $atla = $true; break } }
    if ($atla) { continue }
    [pscustomobject]@{ Goreli = $goreli; Boyut = $f.Length; Zaman = $f.LastWriteTimeUtc.Ticks }
  }
}

function Get-GitBasi {
  try {
    if (-not (Test-Path -LiteralPath (Join-Path $Proje '.git'))) { return 'git deposu yok' }
    if (-not (Get-Command git -ErrorAction SilentlyContinue)) { return 'git bulunamadı' }
    $kimlik = & git -C $Proje rev-parse --short --verify --quiet HEAD
    if ($LASTEXITCODE -eq 0 -and $kimlik) { return [string]$kimlik }
    return 'henüz commit yok'
  } catch { return 'okunamadı' }
}

function Get-Imza([string[]]$Parcalar) {
  $sha = [System.Security.Cryptography.SHA256]::Create()
  try {
    $bayt = [System.Text.Encoding]::UTF8.GetBytes(($Parcalar -join "`n"))
    return (($sha.ComputeHash($bayt) | ForEach-Object { $_.ToString('x2') }) -join '')
  } finally { $sha.Dispose() }
}

function Copy-Klasor([string]$Kaynak, [string]$Hedef, [string[]]$AtlananKlasorler, [string[]]$AtlananDosyalar) {
  $arg = @($Kaynak, $Hedef, '/E', '/COPY:DT', '/DCOPY:T', '/R:1', '/W:1', '/XJ', '/NFL', '/NDL', '/NJH', '/NJS', '/NP')
  if ($AtlananKlasorler -and $AtlananKlasorler.Count -gt 0) { $arg += '/XD'; $arg += $AtlananKlasorler }
  if ($AtlananDosyalar -and $AtlananDosyalar.Count -gt 0) { $arg += '/XF'; $arg += $AtlananDosyalar }
  & robocopy.exe @arg | Out-Null
  # robocopy: 0-7 başarı (kopyalandı / zaten güncel), 8 ve üstü hata.
  if ($LASTEXITCODE -ge 8) { throw "robocopy hata kodu $LASTEXITCODE ($Kaynak)" }
}

function Get-Istemler([string]$Klasor) {
  # Oturum dökümlerinden (JSONL) kullanıcının yazdığı metinleri çıkarır. En iyi çaba: döküm biçimi
  # değişirse liste boş kalabilir; asıl kayıt docs\istemler.md dosyasıdır.
  $sonuc = New-Object System.Collections.ArrayList
  $gorulen = @{}
  if (-not (Test-Path -LiteralPath $Klasor)) { return ,$sonuc }
  $dokumler = @(Get-ChildItem -LiteralPath $Klasor -Filter '*.jsonl' -File -ErrorAction SilentlyContinue | Sort-Object LastWriteTimeUtc -Descending)
  foreach ($d in $dokumler) {
    if (((Get-Date) - $Baslangic).TotalSeconds -gt 45) {
      [void]$Uyarilar.Add('istem çıkarımı zaman sınırında kesildi; eski oturumlar taranmadı')
      break
    }
    $okuyucu = $null
    try {
      $akis = New-Object System.IO.FileStream($d.FullName, [System.IO.FileMode]::Open, [System.IO.FileAccess]::Read, [System.IO.FileShare]::ReadWrite)
      $okuyucu = New-Object System.IO.StreamReader($akis, [System.Text.Encoding]::UTF8)
      while (($satir = $okuyucu.ReadLine()) -ne $null) {
        if ($satir.Length -gt 1500000) { continue }
        $aday = $false
        if ($satir.Contains('"type":"queue-operation"') -and $satir.Contains('"operation":"enqueue"')) { $aday = $true }
        elseif ($satir.Contains('"queued_command"') -and $satir.Contains('"kind":"human"')) { $aday = $true }
        elseif ($satir.Contains('"type":"user"') -and -not $satir.Contains('"tool_result"') -and -not $satir.Contains('"isMeta":true') -and -not $satir.Contains('"isCompactSummary":true')) { $aday = $true }
        if (-not $aday) { continue }
        try { $o = $satir | ConvertFrom-Json } catch { continue }
        $metin = $null
        if ($o.type -eq 'queue-operation' -and $o.operation -eq 'enqueue') {
          $metin = $o.content
        } elseif ($o.type -eq 'attachment' -and $o.attachment -and $o.attachment.type -eq 'queued_command' -and $o.attachment.origin -and $o.attachment.origin.kind -eq 'human') {
          $metin = $o.attachment.prompt
        } elseif ($o.type -eq 'user' -and -not $o.isMeta -and -not $o.isCompactSummary -and $o.message) {
          $icerik = $o.message.content
          if ($icerik -is [string]) { $metin = $icerik }
          elseif ($icerik) { $metin = (@($icerik | Where-Object { $_.type -eq 'text' } | ForEach-Object { $_.text }) -join "`n") }
        }
        if (-not ($metin -is [string])) { continue }
        $kirpik = $metin.Trim()
        if ($kirpik.Length -eq 0) { continue }
        # Eğik çizgiyle başlayanlar oturum komutu, "<" ile başlayanlar sistem bildirimidir.
        if ($kirpik.StartsWith('<', [System.StringComparison]::Ordinal) -or $kirpik.StartsWith('/', [System.StringComparison]::Ordinal)) { continue }
        if ($gorulen.ContainsKey($kirpik)) { continue }
        $gorulen[$kirpik] = $true
        $zaman = $o.timestamp
        if ($zaman -is [datetime]) { $zaman = $zaman.ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ') }
        [void]$sonuc.Add([pscustomobject]@{ Zaman = [string]$zaman; Metin = $kirpik; Oturum = $d.BaseName })
      }
    } catch {
      [void]$Uyarilar.Add("oturum dökümü okunamadı: $($d.Name)")
    } finally {
      if ($okuyucu) { $okuyucu.Close() }
    }
  }
  return ,$sonuc
}

function Get-IstemMetni($Istemler) {
  $sb = New-Object System.Text.StringBuilder
  [void]$sb.AppendLine('# İstemler (oturum dökümlerinden otomatik çıkarım)')
  [void]$sb.AppendLine()
  [void]$sb.AppendLine('Bu dosyayı betikler\yedekle.ps1 üretir. Senin yazdığın metinler değiştirilmeden, yazıldıkları sırayla durur.')
  [void]$sb.AppendLine('Yinelenen istemler bir kez yazılır. Elle bakımı yapılan asıl kayıt proje içindeki docs\istemler.md dosyasıdır.')
  [void]$sb.AppendLine('İstemlerde gizli bir bilgi yazdıysan burada da yer alır; bu klasörü kimseyle paylaşma.')
  [void]$sb.AppendLine()
  $sira = 0
  foreach ($k in @($Istemler | Sort-Object Zaman)) {
    $sira++
    $kisa = $k.Oturum
    if ($kisa.Length -gt 8) { $kisa = $kisa.Substring(0, 8) }
    [void]$sb.AppendLine(('## {0:000} · {1} · oturum {2}' -f $sira, $k.Zaman, $kisa))
    [void]$sb.AppendLine()
    foreach ($s in ($k.Metin -split "`r?`n")) { [void]$sb.AppendLine(('> ' + $s).TrimEnd()) }
    [void]$sb.AppendLine()
  }
  return $sb.ToString()
}

function Get-OzetTalimati([string]$SonYedek, [string]$Hata) {
  # PreCompact kancasının stdout'u, sıkıştırma özetini yazan modele talimat olarak eklenir.
  $t = New-Object System.Collections.ArrayList
  [void]$t.Add('[Video Otomasyon · sıkıştırma öncesi kanca]')
  [void]$t.Add('Bu oturumu özetlerken şunlara uy:')
  [void]$t.Add('1. Kullanıcının yazdığı her istemi özetin "All user messages" bölümünde kelimesi kelimesine ve tırnak içinde koru. Hiçbirini atlama, kısaltma ya da başka sözcüklerle yazma.')
  [void]$t.Add('2. Proje kurallarının ve istemlerin asıl kaynağı diskteki CLAUDE.md ve docs/istemler.md dosyalarıdır. Özetin sonraki adım bölümüne şunu yaz: "Devam etmeden önce CLAUDE.md ve docs/istemler.md diskten okunur; özet ile dosya çelişirse dosya geçerlidir."')
  [void]$t.Add('3. web/ajan-paneli/ altındaki dosyalar kullanıcıya aittir; özetten yeniden yazılmaz, diskten okunur.')
  if ($SonYedek) { [void]$t.Add("4. Son yedek klasörü: $SonYedek") }
  if ($Hata) { [void]$t.Add("UYARI: Bu sıkıştırmadan önce otomatik yedek ALINAMADI ($Hata). Özetin başına, kullanıcıya bildirilmek üzere bunu not et.") }
  $gunluk = Join-Path $Proje 'docs\istemler.md'
  if (Test-Path -LiteralPath $gunluk) {
    $icerik = [System.IO.File]::ReadAllText($gunluk, [System.Text.Encoding]::UTF8)
    if ($icerik.Length -le $IstemSiniri) {
      [void]$t.Add('')
      [void]$t.Add('Kullanıcının bugüne kadarki istemleri (docs/istemler.md dosyasının içeriği):')
      [void]$t.Add($icerik)
    }
  }
  return ($t -join "`n")
}

# ---------- Ana akış ----------
$sonYedekYolu = ''
$hataMetni = ''
try {
  if (-not (Test-Path -LiteralPath $KokTam)) { New-Item -ItemType Directory -Path $KokTam -Force | Out-Null }

  # 1) Şimdiki durumun imzası: dosya listesi + hafıza + git commit'i + istem sayısı
  $dosyalar = @(Get-ProjeDosyalari)
  $hafiza = @()
  if (Test-Path -LiteralPath $HafizaKlasoru) {
    $hafiza = @(Get-ChildItem -LiteralPath $HafizaKlasoru -Recurse -File -Force -ErrorAction SilentlyContinue)
  }
  $gitBasi = Get-GitBasi
  $istemler = Get-Istemler $ClaudeProje
  $parcalar = New-Object System.Collections.ArrayList
  foreach ($d in @($dosyalar | Sort-Object Goreli)) { [void]$parcalar.Add("p|$($d.Goreli)|$($d.Boyut)|$($d.Zaman)") }
  foreach ($h in @($hafiza | Sort-Object FullName)) { [void]$parcalar.Add("h|$($h.Name)|$($h.Length)|$($h.LastWriteTimeUtc.Ticks)") }
  [void]$parcalar.Add("g|$gitBasi")
  [void]$parcalar.Add("i|$($istemler.Count)")
  $imza = Get-Imza ([string[]]$parcalar.ToArray())

  $sonImza = ''
  $sonAd = ''
  if (Test-Path -LiteralPath $ImzaDosyasi) {
    $kayit = ([System.IO.File]::ReadAllText($ImzaDosyasi)).Trim() -split '\|'
    if ($kayit.Count -ge 1) { $sonImza = $kayit[0] }
    if ($kayit.Count -ge 2) { $sonAd = $kayit[1] }
  }
  $an = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'

  if ((-not $Zorla) -and $sonImza -eq $imza -and $sonAd -and (Test-Path -LiteralPath (Join-Path $KokTam $sonAd))) {
    # 2a) Değişiklik yok: yeni klasör açma.
    $sonYedekYolu = Join-Path $KokTam $sonAd
    Add-Content -LiteralPath $GunlukDosyasi -Value "$an | $Etiket | ATLANDI (değişiklik yok) | son yedek: $sonAd" -Encoding UTF8
    Write-Bilgi "Değişiklik yok. Son yedek geçerli: $sonYedekYolu"
  } else {
    # 2b) Yeni yedek klasörü
    $ad = (Get-Date -Format 'yyyy-MM-dd_HHmmss') + '_' + $Etiket
    $hedef = Join-Path $KokTam $ad
    $ek = 1
    while (Test-Path -LiteralPath $hedef) { $ek++; $hedef = Join-Path $KokTam ($ad + '-' + $ek) }
    $ad = Split-Path -Leaf $hedef
    New-Item -ItemType Directory -Path $hedef -Force | Out-Null

    $atlananKlasorler = @($HaricKlasorler)
    if (-not $GitDahil) { $atlananKlasorler += '.git' }
    if ($KokTam.StartsWith($Proje + '\', [System.StringComparison]::OrdinalIgnoreCase)) { $atlananKlasorler += $KokTam }
    Copy-Klasor $Proje (Join-Path $hedef 'proje') $atlananKlasorler $HaricDosyalar

    if ($hafiza.Count -gt 0) {
      try { Copy-Klasor $HafizaKlasoru (Join-Path $hedef 'hafiza') @() @() }
      catch { [void]$Uyarilar.Add('hafıza notları kopyalanamadı: ' + $_.Exception.Message) }
    }

    [System.IO.File]::WriteAllText((Join-Path $hedef 'istemler-otomatik.md'), (Get-IstemMetni $istemler), $Utf8Bomlu)

    $toplam = 0
    foreach ($d in $dosyalar) { $toplam += $d.Boyut }
    $bilgi = New-Object System.Collections.ArrayList
    [void]$bilgi.Add('Video Otomasyon · yedek bilgisi')
    [void]$bilgi.Add('')
    [void]$bilgi.Add("Alındığı an    : $an")
    [void]$bilgi.Add("Tetikleyen     : $Etiket")
    [void]$bilgi.Add("Kaynak klasör  : $Proje")
    [void]$bilgi.Add(('Proje dosyası  : {0} adet, {1:N0} KB (.git ve hariç tutulanlar sayılmadı)' -f $dosyalar.Count, [math]::Ceiling($toplam / 1KB)))
    [void]$bilgi.Add("Git            : $gitBasi" + $(if ($GitDahil) { ' (.git klasörü yedeğe dahil)' } else { ' (.git klasörü yedeğe dahil değil)' }))
    [void]$bilgi.Add("Hafıza notu    : $($hafiza.Count) dosya")
    [void]$bilgi.Add("İstem          : $($istemler.Count) adet (istemler-otomatik.md)")
    [void]$bilgi.Add("İmza           : $imza")
    if ($Uyarilar.Count -gt 0) {
      [void]$bilgi.Add('')
      [void]$bilgi.Add('Uyarılar')
      foreach ($u in $Uyarilar) { [void]$bilgi.Add("  - $u") }
    }
    [void]$bilgi.Add('')
    [void]$bilgi.Add('Geri yükleme')
    [void]$bilgi.Add('  Tek dosya : proje\ altındaki dosyayı proje klasöründeki yerine geri kopyala.')
    [void]$bilgi.Add('  Tüm proje : proje\ klasörünü istediğin yere kopyala; çalışan bir kopyadır.')
    [System.IO.File]::WriteAllText((Join-Path $hedef 'YEDEK-BILGI.txt'), ($bilgi -join "`r`n") + "`r`n", $Utf8Bomlu)

    $beniOku = Join-Path $KokTam 'BENI-OKU.txt'
    if (-not (Test-Path -LiteralPath $beniOku)) {
      $b = @(
        'Video Otomasyon · yedek klasörü',
        '',
        'Bu klasörü projedeki betikler\yedekle.ps1 oluşturur. Her alt klasör, projenin o andaki tam kopyasıdır.',
        '',
        'Klasör adı: YIL-AY-GÜN_SAATDAKİKASANİYE_etiket',
        '  proje\                 proje klasörünün birebir kopyası (sürüm geçmişi .git dahil)',
        '  hafiza\                Claude''un bu projeye ait hafıza notları',
        '  istemler-otomatik.md   oturum dökümlerinden çıkarılan, senin yazdığın istemler',
        '  YEDEK-BILGI.txt        yedeğin ne zaman ve neden alındığı',
        '',
        'Geri yükleme',
        '  Tek dosya : ilgili yedeğin proje\ klasöründeki dosyayı proje klasörüne geri kopyala.',
        '  Tüm proje : proje\ klasörünü istediğin yere kopyala; çalışan bir kopyadır.',
        '',
        'Betik hiçbir yedeği silmez. Yer açmak istersen eski tarihli klasörleri elle silebilirsin.',
        'yedek-gunlugu.txt her çalıştırmayı tek satırla kaydeder; son-imza.txt "değişiklik var mı" denetimi içindir.'
      )
      [System.IO.File]::WriteAllText($beniOku, ($b -join "`r`n") + "`r`n", $Utf8Bomlu)
    }

    [System.IO.File]::WriteAllText($ImzaDosyasi, "$imza|$ad", $Utf8Bomsuz)
    $uyariNotu = if ($Uyarilar.Count -gt 0) { " | uyarı: $($Uyarilar.Count)" } else { '' }
    Add-Content -LiteralPath $GunlukDosyasi -Value ("$an | $Etiket | YEDEK | $ad | $($dosyalar.Count) dosya, {0:N0} KB | git: $gitBasi | istem: $($istemler.Count)$uyariNotu" -f [math]::Ceiling($toplam / 1KB)) -Encoding UTF8

    $sonYedekYolu = $hedef
    Write-Bilgi "Yedek alındı: $hedef"
    Write-Bilgi ("  {0} proje dosyası, {1:N0} KB · git: {2} · hafıza notu: {3} · istem: {4}" -f $dosyalar.Count, [math]::Ceiling($toplam / 1KB), $gitBasi, $hafiza.Count, $istemler.Count)
    foreach ($u in $Uyarilar) { Write-Bilgi "  uyarı: $u" }
  }
} catch {
  $hataMetni = $_.Exception.Message
  try { Add-Content -LiteralPath $GunlukDosyasi -Value ("{0} | {1} | HATA | {2}" -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Etiket, $hataMetni) -Encoding UTF8 } catch { }
}

if ($Kanca) {
  # Sıkıştırmayı asla engelleme: hata olsa da çıkış kodu 0. Talimat yalnızca PreCompact için yazılır.
  if ($KancaOlayi -eq '' -or $KancaOlayi -eq 'PreCompact') {
    [Console]::Out.Write((Get-OzetTalimati $sonYedekYolu $hataMetni))
  }
  if ($hataMetni) { [Console]::Error.WriteLine("Yedek alınamadı: $hataMetni") }
  exit 0
}
if ($hataMetni) {
  Write-Host "Yedek alınamadı: $hataMetni" -ForegroundColor Red
  exit 1
}
exit 0
