# İstem günlüğü

Bu dosya, kullanıcının projede yazdığı istemlerin **kelimesi kelimesine** kaydıdır. Bağlam sıkıştırması
(compact) sohbet geçmişini özetler ve özet bir cümleyi atlayabilir. Buradaki alıntılar özetten ve hafızadan
önce gelir. `CLAUDE.md` bu dosyayı içe aktarır; yani her oturumda ve her sıkıştırmadan sonra yeniden yüklenir.

Kurallar

- Yeni bir istem geldiğinde aynı turda, yazım hataları dahil hiçbir şey değiştirilmeden buraya eklenir.
- Eski kayıtlar düzeltilmez ve silinmez. Bir istem sonradan değişirse yeni kayıt açılır, eskisine atıf yapılır.
- "Bağlayıcı noktalar" Claude'un çıkarımıdır. Asıl olan alıntıdır; ikisi çelişirse alıntı geçerlidir.
- Oturum içi komutlar (`/context`, `/autocompact` gibi) istem sayılmaz, buraya yazılmaz.
- Aynı istemlerin ham kopyası her yedekte `istemler-otomatik.md` olarak ayrıca durur (bkz. `betikler/yedekle.ps1`).

---

## İ-001 · 6 Aralık 2026 · Proje brifi

Oturum ayarı: `/workflow-authoring` ile birlikte gönderildi, Ultracode açıktı.

> bu klasörde baştan sona video otomasyon projesi oluşturacağız. bu otomasyonu n8n de kurgulayacağız. bu otomasyon içerisinde kullanacağımız yapay zeka araçları ; higgsfield ( model için öneri sunulsun ve benden onay istensin )  , suno aı , elevenlabs, notion , capcut , vs code , git , github.
>
> ayrıca bu otomasyon için html, css ve js kullanarak otomasyonun tüm süreçlerini ikincil bir beyin olacak web sayfası olarak (mobil görünümde de çalışsın) oluşturmanı istiyorum.
>
> bu otomasyona başlamadan önce bana otomasyonun workflow unu ve wireframe lerin oluştur.
>
> bu otomasyon sürecinin tamamını yönetecek bir ajan takımı oluştur. en az 5 en fazla 15 kişilik bir ajan takımı olacak. bu ajan takımını yönetecek direktör ve diğer alt ajanlar (kurgu, senaryo, strateji, ses, edit, kontrol vs) oluşturulacak. bu oluşturulan ajanların anlık süreç yönetimlerini görebileceğim dinamik modern pixel görünüme sahip (taste skill kullanarak ilerleyebilirsin) bir web sayfası oluştur. bu web sayfasının dosyasını ve kodlarını her bağlam compact ında sakla ve süreç içerisinde güncellememe müsade et.
>
> otomasyon sürecinde oluşturacağımız videolarla ilgili senaryo tekniklerini ya da fikirlerini bazı youtube kanallarından fikir alabilmek için benim sana yönlendireceğim ya da senin benden isteyebileceğin kanal ya da videoları (bu instagram ve tiktok hesap ve videoları da olabilir) claude-video skillini kullanarak izleyip analiz edebil.
>
> caveman skilini kullanarak gerekli diğer uygun skilleri bulup kendine adapte et.
> kullanacağımız tüm ai araçlarını plug-in olarak bağla.

Bağlayıcı noktalar

1. Orkestrasyon n8n'de kurulur.
2. Araçlar: Higgsfield, Suno AI, ElevenLabs, Notion, CapCut, VS Code, git, GitHub.
3. Higgsfield modeli için öneri sunulur; kullanıcı onaylamadan model kullanılmaz.
4. "İkinci beyin" web sayfası HTML, CSS ve JS ile yazılır, otomasyonun tüm süreçlerini anlatır, mobilde de çalışır.
5. Otomasyon kurulmadan önce iş akışı (workflow) ve wireframe'ler hazırlanır.
6. Ajan takımı en az 5, en fazla 15 kişidir: bir direktör ve alt ajanlar (kurgu, senaryo, strateji, ses, edit, kontrol ve benzeri).
7. Ajanların anlık süreç yönetimi dinamik, modern, pixel görünümlü bir web sayfasında izlenir; taste skill kullanılabilir.
8. Bu sayfanın dosyası ve kodu her bağlam sıkıştırmasında korunur; kullanıcı süreç içinde güncelleyebilir.
9. Kullanıcının yönlendirdiği ya da Claude'un istediği YouTube, Instagram ve TikTok kanal ve videoları claude-video skill'i ile izlenip analiz edilir.
10. caveman skill'i kullanılarak gereken diğer skiller bulunur ve uyarlanır.
11. Kullanılacak tüm yapay zeka araçları plug-in olarak bağlanır.

## İ-002 · 6 Aralık 2026 · Faz faz yönetim

Plan paketi hazırlanırken, tur ortasında gönderildi.

> tüm süreçleri faz faz yönetelim

Bağlayıcı noktalar

1. İş numaralı fazlara bölünür; her fazın kapsamı, teslimatı ve çıkış koşulu yazılıdır.
2. Yalnızca içinde bulunulan fazın işi yapılır. Faz kapanınca rapor verilir ve sonraki faz için onay istenir.

## İ-003 · 6 Aralık 2026 · Yedekleme

Plan paketi hazırlanırken, tur ortasında gönderildi.

> otomasyon projemizle ilgili tüm dosyaları ayrıca yedekleyelim. çünkü her compact eyleminde önemli istemleri yanlışlıkla silebiliriz, bunun önüne geçelim yedeğimiz olsun.

Bağlayıcı noktalar

1. Projeyle ilgili tüm dosyalar, proje klasöründen ayrı bir yerde de yedeklenir.
2. Amaç, sıkıştırma sırasında önemli istemlerin kaybolmasını önlemektir.

Uygulaması: bu dosya (istemler), `betikler/yedekle.ps1` (anlık yedek), `.claude/settings.json` içindeki
PreCompact kancası (her sıkıştırmadan önce otomatik yedek) ve git commit'leri.
