# MinikDostum — Pet & Bakım Web Sitesi

**MinikDostum Pet & Bakım** için geliştirilmiş çok sayfalı pet shop, ürün kataloğu, bakım birimleri ve duyuru/sepet yönetimi web uygulaması. Proje, statik web teknolojileriyle kurgulanmış olup GitHub Pages üzerinde canlı olarak yayınlanmaktadır.

## Bağlantılar
- **Canlı Site (GitHub Pages):** https://zeynepumutlu.github.io/minikdostum/
- **Kaynak Kod Deposu:** https://github.com/ZeynepUmutlu/minikdostum

## Proje Yapısı ve Sayfalar
- **`index.html`:** Öne çıkan ürünler kaydırıcısı (Owl Carousel), *Askıda Mama* destek modülü ve `localStorage` sepet entegrasyonu, ürün/hizmet özetleri, duyuru listesi, duyuru ekleme alanı, modal pencere ve özet istatistik kartları.
- **`product.html` & `detail.html`:** Kategori filtreleme (*Mamalarımız*, *Balıklarımız İçin*, *Ekipman & Bakım*, *Askıda Mama*), ürün gramaj bilgileri (`10 kg`, `5 kg`, `300 g`) ve ürün/hizmet detay görünümleri.
- **`sepet.html` & `admin.html`:** Tarayıcı `localStorage` (`md_sepet`) üzerinden çalışan sepet akışı ile duyuru/içerik yönetimi arayüzleri.
- **`service.html` & `price.html`:** Konaklama, beslenme danışmanlığı, pet kuaför & bakım, günlük bakım, egzersiz & oyun ve sağlık/koruyucu bakım birimleri ile paket bilgileri.
- **`about.html`, `team.html`, `testimonial.html`, `blog.html`, `istatistik.html`, `contact.html`:** Hakkımızda ve misyon-vizyon bölümleri, ekip ve yorum sayfaları, duyuru arşivi, grafikli/sayısal özetler ve iletişim sayfası.

## Kullanılan Teknolojiler ve Kütüphaneler
- **İşaretleme ve Stil:** HTML5, CSS3, SCSS (`css/`, `scss/`)
- **Arayüz ve İkonlar:** Bootstrap, Bootstrap Icons, Flaticon
- **Etkileşim ve Bileşenler:** JavaScript (Vanilla JS), jQuery, Owl Carousel, Waypoints, Easing (`js/`, `lib/`)

## Erişilebilirlik ve İçerik Standartları
- Klavye kullanıcıları için sayfa başına ***"Ana içeriğe geç"*** atlama bağlantısı (`skip-link`).
- Odaklanılabilir öğelerde görünür gezinme için `:focus-visible` odak stilleri ve modal açılış/kapanış klavye desteği (`Escape` ve odak dönüşü).
- Site genelinde tutarlı kategori adlandırması (*Balıklarımız İçin*), gramaj etiketleri ve *Askıda Mama* (`150 kg` hedef) veri uyumu.

## Yerel Çalıştırma ve Güncelleme
1. Depoyu bilgisayara indir veya klonla (`git clone https://github.com/ZeynepUmutlu/minikdostum.git`).
2. Proje kök dizinindeki `index.html` dosyasını modern bir tarayıcıda aç (veya VS Code Live Server gibi yerel bir sunucu üzerinden çalıştır).
3. Yapılan değişiklikleri depoya yüklediğinde GitHub Pages `main` dalındaki güncel dosyaları otomatik olarak yayınlar.

## Hazırlayan ve Şablon Bilgisi
- **Tasarım ve Düzenleme:** Zeynep Umutlu
- **Temel Şablon:** HTML Codex
