# WaliSiaga

## Struktur
```
walisiaga/
├── server.js              Server Node.js (halaman, login, daftar, sesi)
├── package.json
├── .env.example           Contoh pengaturan
├── database/schema.sql    Tabel MySQL
├── views/index.html       Satu file HTML untuk semua halaman
└── public/assets/
    ├── css/               login.css, dashboard.css, admin.css
    ├── js/                app.js, login.js, dashboard.js, admin.js
    ├── img/               logo.png, rektorat.jpeg
    └── docs/              PedomanEtik.pdf
```

## Cara menjalankan
1. Pasang Node.js (versi 18 ke atas) dan MySQL (XAMPP juga bisa).
2. Impor `database/schema.sql` lewat phpMyAdmin.
3. `npm install`
4. Salin `.env.example` menjadi `.env`, isi `SESSION_SECRET` dengan teks acak yang panjang.
5. `npm run hash -- kataSandiAdmin`, tempel hasilnya ke `ADMIN_PASSWORD_HASH`.
6. `npm start`, lalu buka http://localhost:3000

Jangan membuka `views/index.html` dengan klik dua kali; harus lewat server.

## Belum berfungsi (masih tampilan saja)
- Kirim laporan, unggah bukti, lacak status, chat, simpan draf, dan pembaruan status admin
  belum tersimpan ke server. Pesan "berhasil" yang muncul hanyalah simulasi.
- Klaim enkripsi dan sensor wajah AI di halaman belum diterapkan.
- Nama, NIM, dan data laporan yang tampil masih data contoh.

## Sebelum dipakai sungguhan
- Perbaiki nomor darurat: ada nomor contoh ((024) 1234 5678, 0811-2345-6789), dan
  tombol hotline menampilkan 0811-2820-999 tetapi membuka 0895-4218-50701.
- Jalankan di HTTPS dengan `NODE_ENV=production` (di balik reverse proxy, aktifkan juga `trust proxy`),
  gunakan penyimpanan sesi permanen, dan batasi percobaan login.

## File yang perlu ditambahkan
- `public/assets/img/Gedung.jpeg` (dipakai di kartu edukasi, tidak ikut terlampir).
