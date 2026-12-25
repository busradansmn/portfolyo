# Büşra Danışman, portfolyo

Next.js, React, TypeScript ve Three.js ile hazırlandı.

## Bilgisayarında çalıştırma

Node.js 20.9 veya üstü gerekir.

```bash
npm install
npm run dev
```

Tarayıcıda http://localhost:3000 adresini aç. Kodu değiştirdikçe sayfa kendiliğinden yenilenir.

Yayına göndermeden önce `npm run build` çalıştır. Hata vermiyorsa hazırdır.

## Yayınlama

1. https://github.com/new adresinde `portfolyo` adında boş bir depo aç (README ekleme).
2. Bu klasörde:

   ```bash
   git init
   git add .
   git commit -m "Portfolyo"
   git branch -M main
   git remote add origin https://github.com/busradansmn/portfolyo.git
   git push -u origin main
   ```

3. https://vercel.com/new adresine GitHub hesabınla gir, depoyu **Import** et, ayarlara dokunmadan **Deploy** de.

Bundan sonra `main` dalına her `git push` yaptığında site kendiliğinden güncellenir.

### Kendi alan adın

Vercel'de projeni aç, **Domains** bölümünden alan adını ekle ve gösterdiği DNS kayıtlarını alan adını aldığın yere gir. Sonra **Environment Variables** bölümüne `NEXT_PUBLIC_SITE_URL` = `https://alanadin.com` ekleyip yeniden yayınla. Arama motorları ve paylaşım görseli bu adresi kullanır.

## Neyi nereden değiştiririm?

| Ne | Nerede |
| --- | --- |
| Bütün yazılar, projeler, bağlantılar | `lib/content.ts` |
| Renkler, yazı boyutları | `app/globals.css` (renkler en üstte) |
| Uygulama ekranları ve sahne görselleri | `public/images` |
| Sayfa başlığı ve açıklaması | `app/layout.tsx` |
| Paylaşım görseli, sekme simgesi | `app/opengraph-image.jpg`, `app/icon.svg` |

Bir ekran görüntüsünü değiştirmek için yeni resmi aynı adla koyabilirsin, ama eski ziyaretçiler bir gün eskisini görebilir. Yeni bir adla koyup `lib/content.ts` içindeki `shots` listesini güncellemek daha iyidir.

Dolap sahnesi 88 karelik bir dizidir (`s000.webp` – `s087.webp`). Çekmecelerdeki plakaların yazısı bu görsellerin içindedir, kodla değişmez. Telefonun ekranı ayrı bir görseldir: `home.webp`.

## Klasörler

- `components/`: sayfanın bölümleri (React)
- `lib/gallery.ts`: proje galerisi (Three.js)
- `lib/character.ts`: girişteki karakter ve göz takibi
- `lib/star.ts`: ilk ekrandaki yıldız imleç
- `lib/scenes.ts`: dolap (Hakkımda ve araç kutusu), yıllar, kodun ötesi
- `lib/pose.json`: her karede telefon ekranının yeri
- `lib/kit.ts`: kaydırma ve imleç takibi
