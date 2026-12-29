# onurciner.com — Onur Ciner

Bağımsız Android ve HarmonyOS uygulamaları için kişisel geliştirici sitesi.
GitHub Pages üzerinde yayınlanır; özel alan adı **onurciner.com**'dur.
`https://onurciner.github.io/` adresi bu alan adına yönlenir.

## Yayındaki sayfalar

| Sayfa | Adres |
| --- | --- |
| Ana sayfa | `https://onurciner.com/` |
| Trip Guide | `https://onurciner.com/tripmate/` |
| Trip Guide gizlilik | `https://onurciner.com/tripmate/privacy/` |
| InstaSave | `https://onurciner.com/instasave/` |
| InstaSave gizlilik | `https://onurciner.com/instasave/privacy/` |
| TikTokSave | `https://onurciner.com/tiktoksave/` |
| TikTokSave gizlilik | `https://onurciner.com/tiktoksave/privacy-policy/` |
| VideoSave | `https://onurciner.com/videosave/` |
| VideoSave gizlilik | `https://onurciner.com/videosave/privacy-policy/` |
| XSave | `https://onurciner.com/xsave/` |
| XSave gizlilik | `https://onurciner.com/xsave/privacy-policy/` |
| AquaLog | `https://onurciner.com/aqualog/` |
| AquaLog gizlilik | `https://onurciner.com/aqualog/privacy-policy/` |
| ChessWatch | `https://onurciner.com/chesswatch/` |
| ChessWatch gizlilik | `https://onurciner.com/chesswatch/privacy-policy/` |
| Bun Rush | `https://onurciner.com/bunrush/` |
| Bun Rush gizlilik | `https://onurciner.com/bunrush/privacy-policy/` |
| app-ads.txt | `https://onurciner.com/app-ads.txt` |

Eski bağlantılar korunur:

- `/privacy/` → `/tripmate/privacy/`
- `/instasave/privacy-policy/` → `/instasave/privacy/`
- `/tiktoksave/privacy/` → `/tiktoksave/privacy-policy/`
- `/youtubesave/` → `/videosave/`
- `/youtubesave/privacy-policy/` → `/videosave/privacy-policy/`
- `/youtubesave/privacy/` → `/videosave/privacy-policy/`
- `/videosave/privacy/` → `/videosave/privacy-policy/`
- `/xsave/privacy/` → `/xsave/privacy-policy/`
- `/aqualog/privacy/` → `/aqualog/privacy-policy/`
- `/chesswatch/privacy/` → `/chesswatch/privacy-policy/`
- `/bunrush/privacy/` → `/bunrush/privacy-policy/`

## Yapı

```text
.
├── index.html                    # Onur Ciner ana sayfası (uygulama kartları burada)
├── 404.html                      # Özel hata sayfası
├── CNAME                         # onurciner.com
├── app-ads.txt                   # Tüm uygulamalar için ortak, kökte kalır
├── robots.txt
├── sitemap.xml
│
├── assets/
│   ├── css/
│   │   ├── base.css              # Fontlar, renkler, navigasyon, butonlar, footer
│   │   ├── home.css              # Ana sayfa: minimal uygulama dizini
│   │   ├── app.css               # Uygulama tanıtım sayfaları
│   │   └── privacy.css           # Gizlilik dokümanları
│   ├── js/site.js                # Menü, scroll animasyonları, galeri, TOC
│   ├── fonts/                    # Yerel Manrope font dosyaları
│   └── img/                      # Favicon, apple-touch-icon, OG görseli
│
├── tripmate/                     # Trip Guide modülü
│   ├── index.html
│   ├── privacy/index.html        # TR + EN
│   └── assets/
│       ├── icon.webp / icon.png
│       ├── screen-hero.webp
│       ├── og-trip.png
│       └── screens/shot-01..04.webp
│
├── instasave/                    # InstaSave modülü
│   ├── index.html
│   ├── privacy/index.html        # TR + EN
│   ├── privacy-policy/index.html # Eski URL → /instasave/privacy/
│   └── assets/
│       ├── icon.webp / icon.png
│       ├── screen-hero.webp
│       ├── og-insta.png
│       └── screens/shot-01..04.webp
│
├── tiktoksave/                   # TikTokSave modülü
│   ├── index.html
│   ├── privacy-policy/index.html # TR + EN, Play URL'si
│   ├── privacy/index.html        # /tiktoksave/privacy/ → privacy-policy/
│   └── assets/
│       ├── icon.webp / icon.png
│       ├── screen-hero.webp
│       ├── og-tiktok.png
│       └── screens/shot-01..04.webp
│
├── videosave/                    # VideoSave modülü
│   ├── index.html
│   ├── privacy-policy/index.html # TR + EN, Play URL'si (uygulama içinden de açılır)
│   ├── privacy/index.html        # /videosave/privacy/ → privacy-policy/
│   └── assets/
│       ├── icon.webp / icon.png
│       ├── screen-hero.webp
│       ├── og-videosave.png
│       └── screens/shot-01..04.webp
│
├── youtubesave/                  # Eski YouTube Save URL'leri → /videosave/ yönlendirmesi
├── xsave/                        # XSave modülü
│   ├── index.html
│   ├── privacy-policy/index.html # TR + EN, Play URL'si
│   ├── privacy/index.html        # /xsave/privacy/ → privacy-policy/
│   └── assets/
│       ├── icon.webp / icon.png
│       ├── screen-hero.webp
│       ├── og-x.png
│       └── screens/shot-01..04.webp
│
├── aqualog/                      # AquaLog (HUAWEI Watch su takip) modülü
│   ├── index.html
│   ├── privacy-policy/index.html # TR + EN, AppGallery gizlilik URL'si
│   ├── privacy/index.html        # /aqualog/privacy/ → privacy-policy/
│   └── assets/
│       ├── icon.webp / icon.png
│       ├── screen-hero.webp
│       ├── og-aqualog.png
│       └── screens/shot-01..04.webp
│
├── chesswatch/                   # ChessWatch (HUAWEI Watch satranç) modülü
│   ├── index.html
│   ├── privacy-policy/index.html # TR + EN, AppGallery gizlilik URL'si
│   ├── privacy/index.html        # /chesswatch/privacy/ → privacy-policy/
│   └── assets/
│       ├── icon.webp / icon.png
│       ├── screen-hero.webp
│       ├── og-chesswatch.png
│       └── screens/shot-01..04.webp
│
├── bunrush/                      # Bun Rush (oyun) modülü
│   ├── index.html
│   ├── privacy-policy/index.html # TR + EN, Play URL'si
│   ├── privacy/index.html        # /bunrush/privacy/ → privacy-policy/
│   └── assets/
│       ├── icon.webp / icon.png
│       ├── screen-hero.webp
│       ├── og-bunrush.png
│       └── screens/shot-01..08.webp
│
└── privacy/index.html            # Eski /privacy/ yönlendirmesi
```

Her uygulama kendi klasöründe yaşar: tanıtım sayfası, gizlilik politikası ve
görselleri bir arada. Ortak tasarım `assets/` altından gelir.

## Uygulama bilgileri

### Trip Guide

- Paket: `com.roiteam.tripmate`
- Tür: Seyahat planlayıcı
- Google Play: <https://play.google.com/store/apps/details?id=com.roiteam.tripmate>
- Gizlilik: `https://onurciner.com/tripmate/privacy/`
- Gelir modeli: Google AdMob reklamları
- Öne çıkanlar: 200+ şehir, gün gün rota, yerel lezzetler, ortak bütçe, çevrimdışı planlar

### InstaSave

- Paket: `com.roiteam.instadownload`
- Tür: Reels & video indirici
- Google Play: <https://play.google.com/store/apps/details?id=com.roiteam.instadownload>
- Gizlilik: `https://onurciner.com/instasave/privacy/`
- Gelir modeli: Mevcut sürümde reklam yok
- Öne çıkanlar: panodan otomatik algılama, Reels/video/fotoğraf/carousel, giriş ve izin yok

### TikTokSave

- Paket: `com.roiteam.tiktoksave`
- Tür: TikTok video/fotoğraf/slayt indirici
- Google Play: <https://play.google.com/store/apps/details?id=com.roiteam.tiktoksave>
- Gizlilik: `https://onurciner.com/tiktoksave/privacy-policy/`
- Gelir modeli: Mevcut sürümde reklam yok
- Öne çıkanlar: panodan otomatik algılama, video/fotoğraf/slayt, kısa TikTok linkleri, giriş ve izin yok

### VideoSave

- Paket: `com.roiteam.videosave` (eski `com.roiteam.youtubesave` uygulamasının Play uyumlu sürümü)
- Tür: Doğrudan dosya indirici + cihazda video/ses birleştirici
- Google Play: <https://play.google.com/store/apps/details?id=com.roiteam.videosave>
- Gizlilik: `https://onurciner.com/videosave/privacy-policy/`
- Gelir modeli: Reklam yok, analitik yok, giriş yok; yalnızca `INTERNET` izni
- Öne çıkanlar: doğrudan dosya bağlantısı indirme (MP4, M4A, MP3, görsel, PDF, ZIP…), dosya bilgisi ve canlı ilerleme, cihazda video + ses birleştirme (MediaExtractor / MediaMuxer, yeniden kodlama yok), otomatik pano algılama, Paylaş menüsü, türüne göre otomatik klasör (Movies / Music / Pictures / Downloads → `VideoSave`), TR + EN koyu arayüz
- Kaynak: Uygulama deposu `/Users/onurciner/AndroidStudioProjects/YouTubeSave` (mağaza metinleri `store-listing.txt`, gizlilik politikası `store-assets/privacy-policy/index.html`)
- Not: Bilinen video platformu bağlantıları reddedilir; web sayfaları ve akış siteleri desteklenmez. Eski `/youtubesave/` URL'leri `/videosave/` adresine yönlendirilir.

### XSave

- Paket: `com.roiteam.xsave`
- Tür: X (Twitter) video/GIF/fotoğraf indirici
- Google Play: <https://play.google.com/store/apps/details?id=com.roiteam.xsave>
- Gizlilik: `https://onurciner.com/xsave/privacy-policy/`
- Gelir modeli: Reklam yok
- Veri kaynakları: X syndication uç noktası, yedek olarak FxTwitter API (gizlilik politikasında belirtildi)
- Öne çıkanlar: kalite seçimi, çoklu medya / tümünü indir, panodan otomatik algılama, giriş ve izin yok

### AquaLog

- Paket: `com.onurciner.aqualog`
- Platform: HarmonyOS lite wearable (HUAWEI WATCH Air üzerinde test edildi)
- Tür: Su tüketimi takip uygulaması (ana sayfada "Sağlık" kategorisi)
- Mağaza: HUAWEI AppGallery — yayın linki eklendiğinde `/aqualog/` sayfasındaki `appgallery.huawei.com/search/AquaLog` bağlantıları doğrudan uygulama sayfasıyla değiştirilebilir
- Gizlilik: `https://onurciner.com/aqualog/privacy-policy/`
- Gelir modeli: Reklam, analitik ve uygulama içi satın alma yok
- Veri: Hiçbir kişisel veri toplanmaz; internet ve izin yok. Su kayıtları (son 60 gün) ve günlük hedef yalnızca saatin özel uygulama deposunda (`internal://app/aqualog.json`) tutulur; uygulama kaldırılınca silinir.
- Öne çıkanlar: 6 porsiyonla tek dokunuşla kayıt (150–750 ml), ilerleme halkası, 1–5 L günlük hedef (varsayılan 2,5 L), 7 günlük grafik/ortalama/geçmiş, son kaydı geri alma, bugünü sıfırlama
- Kaynak: Uygulama deposu `/Users/onurciner/DevEcoStudioProjects/AquaLog` (`store_assets/listing.md`, `store_assets/privacy-policy.html`)

### ChessWatch

- Paket: `com.onurciner.chesswatch`
- Platform: HarmonyOS lite wearable (HUAWEI WATCH Air üzerinde test edildi)
- Tür: Saate karşı oynanan satranç oyunu (ana sayfada "Oyun" kategorisi)
- AppGallery App ID: `6917625724508720461`
- Mağaza: HUAWEI AppGallery — yayın linki eklendiğinde `/chesswatch/` sayfasındaki `appgallery.huawei.com/search/ChessWatch` bağlantıları doğrudan uygulama sayfasıyla değiştirilebilir
- Gizlilik: `https://onurciner.com/chesswatch/privacy-policy/`
- Gelir modeli: Reklam, analitik ve uygulama içi satın alma yok
- Veri: Hiçbir kişisel veri toplanmaz; internet ve izin yok. Seçilen seviye/renk ile devam eden oyun kaydı yalnızca saatin özel uygulama deposunda (`internal://app/chesswatch.json`) tutulur; uygulama kaldırılınca silinir.
- Öne çıkanlar: üç seviye (Basic / Normal / Pro), Beyaz / Siyah / Rastgele renk, tam satranç kuralları (rok, en passant, terfi, şah, mat, pat, 50 hamle, yetersiz materyal, üçlü tekrar), geri al, her hamlede kayıt ve Resume, istifa / yeni oyun / rövanş
- Kaynak: Uygulama deposu `/Users/onurciner/DevEcoStudioProjects/ChessWatch` (`store_assets/listing.md`, `store_assets/privacy-policy.html`)

### Bun Rush

- Paket: `com.onurciner.bunrush` (diğerlerinden farklı olarak `com.onurciner` öneki)
- Tür: Restoran / zaman yönetimi oyunu (ana sayfada "Oyun" kategorisi)
- Google Play: <https://play.google.com/store/apps/details?id=com.onurciner.bunrush>
- Gizlilik: `https://onurciner.com/bunrush/privacy-policy/`
- Gelir modeli: Reklam ve uygulama içi satın alma yok
- Veri: Hiç izin yok (INTERNET dahil), ilerleme yalnızca SharedPreferences'ta, `allowBackup="false"`

## Yeni uygulama ekleme

### 1. Klasörü oluştur

Mevcut bir uygulamayı kopyalamak en hızlı yoldur:

```bash
cp -R tripmate yeni-app
```

Ardından `yeni-app/` içindeki metinleri, paket adını, mağaza linkini ve
görselleri değiştir. Eski gizlilik metnini yeni uygulamanın gerçek veri
uygulamalarına göre güncelle; kopyaladığın metni olduğu gibi bırakma.

### 2. Görselleri hazırla

| Görsel | Boyut | Not |
| --- | --- | --- |
| `icon.webp` | 512×512 | Uygulama ikonu, WebP |
| `icon.png` | 512×512 | OG/favicon ve yedek kullanım |
| `screens/shot-01..04.webp` | 540×960 | Mağaza ekran görüntüleri, 9:16 |
| `screen-hero.webp` | 540×866 veya 540×960 | Tanıtım sayfasındaki büyük ekran |
| `og-*.png` | 1200×630 | Sosyal paylaşım görseli |

Görselleri uygulama klasörünün `assets/` dizinine koy. Tüm sayfalar yerel
görsel kullanır; harici görsel/font/CDN yoktur.

### 3. Tanıtım sayfasını güncelle

`yeni-app/index.html` içinde:

- `<title>`, `meta description`, canonical ve OG etiketleri
- `.app-hero__identity` içindeki ikon, tür ve paket adı
- `h1`, tagline, açıklama, özellik kartları, galeri, SSS ve CTA
- Google Play linki
- `privacy/` bağlantısı
- JSON-LD `SoftwareApplication` alanları

Tema rengi için `<body>` sınıfını değiştir:

```html
<body class="app-page app-page--trip">   <!-- derin petrol mavisi -->
<body class="app-page app-page--insta">  <!-- gece moru / neon pembe -->
```

Yeni bir tema gerekiyorsa `assets/css/app.css` içindeki
`.app-page--trip` / `.app-page--insta` bloklarını örnek al.

### 4. Gizlilik politikasını güncelle

`yeni-app/privacy/index.html`:

- Uygulama adı, paket adı, veri sorumlusu ve iletişim e-postası
- Gerçekten işlenen veriler, izinler, üçüncü taraflar, saklama süreleri
- Türkçe ve İngilizce bölümler
- “Son güncelleme” tarihi
- Play Console'a girilecek URL:
  `https://onurciner.com/yeni-app/privacy/`

Play Console, gizlilik politikası URL'sinin herkese açık ve erişilebilir
olmasını ister. Sayfa sunucu tarafında statik HTML olarak yayınlandığı için
JavaScript kapalıyken de okunabilir.

### 5. Ana sayfaya grid kartı ekle

`index.html` içindeki `.app-grid` bloğunda bir `article.app-card` kartı
kopyala ve şunları değiştir:

- `data-category` (ör. `travel`, `media`) ve uygulama adı/arama metni
- `style="--card-accent:..."` kart vurgu rengi
- `app-card__overlay` linki (uygulama tanıtım sayfası)
- ikon, başlık, kısa açıklama ve etiketler
- gizlilik linki

Yeni bir kategori ekliyorsan `.filter-chips` içine
`<button data-filter="kategori">` ekle. Arama kutusu kartların
`data-name` ve görünen metni üzerinden otomatik çalışır.

Kart sayısı `data-app-count` alanlarına otomatik yansır.
Uygulama kartlarında ekran görüntüsü kullanılmaz; görsel detay uygulamanın
kendi tanıtım sayfasında yer alır.

### 6. Sitemap ve footer

- `sitemap.xml` dosyasına yeni uygulama ve gizlilik URL'lerini ekle.
- İstersen ana sayfadaki ticker metinlerini, footer linklerini ve uygulama
  sayfalarının footer'larını güncelle.
- `app-ads.txt` dosyasına **dokunma**. Aynı AdMob hesabındaki tüm uygulamalar
  kökteki tek dosyayı kullanır. Farklı bir AdMob hesabı eklenirse aynı kök
  dosyaya ikinci satır olarak publisher ID eklenir.

## Yerel önizleme

```bash
python3 -m http.server 8090
```

Sonra <http://127.0.0.1:8090/> adresini aç. `file://` ile açmak yerine küçük
bir HTTP sunucusu kullan; fontlar ve göreli yollar böyle daha doğru test edilir.

## Yayınlama

`main` dalına push etmek yeterlidir:

```bash
git add .
git commit -m "Update Onur Ciner site"
git push origin main
```

GitHub Pages birkaç saniye içinde yeni sürümü yayınlar. GitHub Pages ayarında
custom domain `onurciner.com` olarak tanımlıdır; `CNAME` dosyası da bunu
belgeler. HTTPS'in zorunlu olması için GitHub Pages → Settings → Custom domain
bölümünde **Enforce HTTPS** açık olmalıdır.

## Tasarım notları

- **Tipografi:** Tek font ailesi: Manrope. Başlıklar 600/700, metin 400–600 ağırlıklarla kullanılır.
  Fontlar `assets/fonts/` altında yerel olarak barındırılır.
- **Palet:** gece siyahı (`#080808`), sıcak kırık beyaz (`#f4efe6`),
  amber (`#e07a5f`), Trip Guide için derin petrol mavisi, InstaSave için
  gece moru/pembe, TikTokSave için siyah + turkuaz/pembe,
  VideoSave için siyah + kırmızı/yeşil, XSave için siyah + X mavisi,
  AquaLog için gece laciverti + su mavisi/yeşil, ChessWatch için koyu orman yeşili + çim yeşili/altın,
  Bun Rush için koyu kahve + hardal/ketçap.
- **Uygulama dizini:** Ana sayfa hero/hakkımda içermez; ilk ekranda 3 sütunlu grid, kategori filtreleri ve arama görünür.
  Masaüstünde 3, tablette 2, mobilde 1 sütuna düşer; 100+ uygulama için
  sayfa yapısını değiştirmeden büyüyebilir.
- **Hareket:** yalnızca CSS + küçük bir IntersectionObserver. `prefers-reduced-motion`
  desteklenir; analitik, çerez veya üçüncü taraf script yoktur.
- **Erişilebilirlik:** skip link, klavye odakları, `aria` etiketleri, alternatif
  metinler, 44px+ dokunma hedefleri, mobilde yatay kaydırmalı galeri/TOC.

## app-ads.txt mantığı

`app-ads.txt` uygulama başına değil, **alan adı başına** bir dosyadır ve kökte
olmalıdır:

```text
https://onurciner.com/app-ads.txt
```

Aynı AdMob hesabındaki (`pub-5561712403560208`) tüm uygulamalar bu tek dosyayı
kullanır. Yeni uygulama için `yeni-app/app-ads.txt` oluşturulmaz. Play
listing'inde geliştirici sitesi olarak `https://onurciner.com` gösterildiği
sürece AdMob dosyayı kökte arar.

## Kontrol listesi

- [ ] `https://onurciner.com/app-ads.txt` 200 dönüyor
- [ ] `https://onurciner.com/tripmate/privacy/` 200 dönüyor
- [ ] `https://onurciner.com/instasave/privacy/` 200 dönüyor
- [ ] `https://onurciner.com/videosave/privacy-policy/` 200 dönüyor
- [ ] `https://onurciner.com/aqualog/privacy-policy/` 200 dönüyor
- [ ] `https://onurciner.com/chesswatch/privacy-policy/` 200 dönüyor
- [ ] Yeni uygulama için Play Console / AppGallery Connect gizlilik URL'si güncellendi
- [ ] Mobilde yatay taşma yok, menü ve galeri çalışıyor
- [ ] OG görseli 1200×630 ve sosyal önizlemede doğru görünüyor
