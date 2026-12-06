# onurciner.github.io

Roiteam uygulamalarının geliştirici sitesi. GitHub Pages üzerinde
`https://onurciner.github.io` adresinde yayınlanır.

## Yapı

```text
.
├── app-ads.txt              # alan adının kökünde, tüm uygulamalar için ortak
├── index.html               # uygulama listesi / geliştirici ana sayfası
├── privacy/index.html       # eski /privacy/ adresini /tripmate/privacy/ adresine yönlendirir
└── tripmate/
    ├── index.html           # Trip Guide tanıtım sayfası
    └── privacy/index.html   # Trip Guide gizlilik politikası (TR/EN)
```

## app-ads.txt her uygulama için değişir mi?

Hayır. `app-ads.txt` **uygulama başına değil, alan adı başına** bir dosyadır ve
mutlaka alan adının kökünde olmalıdır:

```text
https://onurciner.github.io/app-ads.txt
```

Aynı AdMob hesabındaki (`pub-5561712403560208`) tüm uygulamalar bu tek dosyayı
kullanır. Yeni bir uygulama için `tripmate/app-ads.txt` gibi bir dosya
oluşturulmaz. Uygulamanın Play listing'inde geliştirici sitesi olarak
`https://onurciner.github.io` (veya altındaki bir sayfa) gösterildiği sürece
AdMob dosyayı kökte arar.

İleride farklı bir AdMob hesabıyla çalışan bir uygulama olursa, o hesabın
publisher ID'si **aynı kök dosyaya** ikinci satır olarak eklenir:

```text
google.com, pub-5561712403560208, DIRECT, f08c47fec0942fa0
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
```

## Yeni uygulama ekleme

1. `tripmate/` klasörünü kopyalayıp yeni uygulama adıyla yeniden adlandır.
2. `index.html` ve `privacy/index.html` içindeki uygulama adı, paket adı ve
   iletişim bilgilerini güncelle.
3. Ana dizindeki `index.html` dosyasına yeni uygulama kartını ekle.
4. Play Console'da gizlilik politikası URL'sini
   `https://onurciner.github.io/YENI_UYGULAMA/privacy/` yap.
5. `app-ads.txt` dosyasına dokunma; aynı AdMob hesabındaysa kök dosya yeterli.

## Yayınlama

Değişiklikleri `main` dalına push etmek yeterli:

```bash
git add .
git commit -m "Update developer site"
git push origin main
```

GitHub Pages birkaç saniye içinde yeni sürümü yayınlar.

## Kontrol

```bash
curl -i https://onurciner.github.io/app-ads.txt
curl -I https://onurciner.github.io/tripmate/privacy/
```
