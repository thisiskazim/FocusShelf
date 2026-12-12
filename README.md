# FocusShelf

**Software Persona | TNC Group – 20. Dönem Yazılım Kampı**

Web Geliştirme ve JavaScript eğitimi kapsamında geliştirdiğim projesidir.

FocusShelf, kullanıcıların çalışma ve okuma planlarını oluşturabileceği, yapılacak görevleri yönetebileceği ve ilerlemelerini takip edebileceği bir web uygulamasıdır.

## Canlı Demo

https://focusshelf.netlify.app/

## Özellikler

- Kayıt ekleme, listeleme, düzenleme ve silme
- Kategori ve öncelik belirleme
- Kayıtlara özel yapılacaklar listesi
- Görev tamamlama ve yüzdelik ilerleme takibi
- Tüm görevler tamamlandığında otomatik durum güncelleme
- localStorage ile kalıcı veri saklama
- Mobil uyumlu arayüz

## Kullanılan Teknolojiler

- React
- JavaScript
- Vite
- Tailwind CSS
- React Router
- localStorage

## Kurulum

Projeyi bilgisayarınıza indirdikten sonra proje klasöründe
aşağıdaki komutları çalıştırabilirsiniz.

```bash
npm install
npm run dev
```

Uygulama http://localhost:5173 adresinde çalışacaktır.

## Klasör Yapısı

```text
src/
├── components/
├── pages/
├── types/
├── utils/
├── App.jsx
├── main.jsx
└── index.css
```

## Veri Saklama

Kayıtlar ve görevler localStorage üzerinde JSON formatında saklanır.
Sayfa yenilendiğinde veriler korunur. Uygulama herhangi bir backend
veya veritabanı gerektirmez.

## Yayınlama

```bash
npm run build
```

Build işlemi sonucunda oluşan `dist` klasörü Netlify üzerinden
yayınlanmıştır.

## Ekran Görüntüleri

### Ana Sayfa

![Ana Sayfa](focusshelf/screenshots/home.png)

### Kayıt Detay Sayfası

![Detay Sayfası](focusshelf/screenshots/list.png)
