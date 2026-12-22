# Abror Abdullayev — portfolio

React + Tailwind CSS (Vite) bilan qilingan.

## Ishga tushirish

Kompyuterda Node.js (20.19 yoki yangiroq) o‘rnatilgan bo‘lishi kerak. Shu papkada terminal oching:

```bash
npm install
npm run dev
```

Brauzerda http://localhost:5197 manzilini oching.

Internetga joylash uchun: `npm run build` — tayyor fayllar `dist` papkasida paydo bo‘ladi.

## Matnlarni o‘zgartirish

- Ism, tavsif, ko‘nikmalar, loyiha matnlari va aloqa — `src/data.js`.
- Tugma va demo ichidagi yozuvlar — `src/components` va `src/demos` papkalari.
- Brauzer sarlavhasi va qidiruv tavsifi — `index.html`.

## Email, Telegram va rasm qo‘shish

`src/data.js` faylidagi `profile` ichida uchta bo‘sh joy bor. To‘ldirilsa, saytda o‘zi paydo bo‘ladi:

- `email: 'ism@pochta.uz'`
- `telegram: 'foydalanuvchi_nomi'`
- Rasm: `public/photo.png` faylini joylang (3:4 tik rasm) va `photo: '/photo.png'` deb yozing. Rasm bo‘lmasa “AA” monogrammasi ko‘rsatiladi.

## Jonli demolar

Vazifalar boshqaruvi, onlayn do‘kon va tahlil paneli kodi `src/demos` papkasida. Ulardagi mahsulot, narx va sonlar namunaviy.
