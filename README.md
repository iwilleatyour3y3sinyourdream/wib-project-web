# WIB — Waktu Informatika Bersama

Situs komunitas web untuk mahasiswa Informatika di Universitas Mercu Buana Yogyakarta. Rilis awal: beranda, dokumentasi, feed sosial, dan alur akun. Paint dan game kecil ditunda.

## Status (penting)

Ini adalah **build lokal**. Backend lokal menggunakan Node.js + SQLite dan penyimpanan gambar di folder `data/uploads/`. Supabase tetap menjadi target migrasi setelah fitur lokal selesai. Belum ada project Supabase, billing, atau deployment publik.

Data lokal dibuat saat server pertama kali berjalan. Jangan memasukkan password asli atau data pribadi penting ke build pengembangan ini.

Tidak ada akun layanan, kartu pembayaran, billing, domain, atau deployment publik yang dibuat.

## Jalankan lokal

Gunakan Node.js 22.5+ (proyek ini memakai `node:sqlite`):

```powershell
npm run dev
```

Lalu buka `http://localhost:8000`.

Database SQLite dibuat di `data/wib.sqlite`, dan gambar lokal di `data/uploads/`. Untuk menjalankan di port lain:

```powershell
$env:PORT=8080
npm run dev
```

Export database lokal tersedia melalui endpoint `POST /api/export`.

Semua halaman: `index.html` (beranda), `documentation.html`, `social.html`, `login.html`.

## Tes

- Tautan navigasi dan kontrol interaksi:
  ```powershell
  node test/verify-links.js
  ```
- Intro sekali per sesi: buka `test/intro.html` di browser dan periksa konsol (tidak ada browser CLI di lingkungan ini, verifikasi manual).

## Struktur berkas

- `index.html`, `documentation.html`, `social.html`, `login.html` — halaman statis
- `css/styles.css` — variabel desain dan komponen (lihat `DESIGN.md`)
- `js/app.js` — inisialisasi shell dan intro
- `js/intro.js` — intro sekali per sesi, maks 2 detik, bypass reduced-motion/storage
- `test/` — verifikasi statis dan tes intro
- `DESIGN.md` — arahan visual (palette, tipografi, dial antislop)
- `docs/` — rencana dan spesifikasi
- `WIB-IMPLEMENTATION-PLAN.md` — kontrak fitur dan urutan implementasi

## Rencana stack gratis (belum final)

Hosting statis kandidat: Cloudflare Pages, Vercel Hobby (keduanya gratis dengan subdomain bawaan). Backend kandidat: Supabase Free atau Appwrite Cloud Free. Firebase Storage tidak memenuhi batas Rp0 karena mewajibkan Blaze/billing. Keputusan dan uji lokal tercantum dalam `docs/architecture/` (belum dibuat menunggu pemilihan provider).

## Batas

- Tidak mengklaim verifikasi kampus.
- Tidak menyalin aset/branding/source Fish Tank Radio atau Lando Norris.
- Upload publik diblokir sampai batas upload/retensi, moderasi, kebijakan privasi, ketentuan, dan kontak disetujui pemilik.
- Tidak ada inisialisasi git tanpa persetujuan pemilik.

## Lisensi aset

Tidak ada aset eksternal digunakan saat ini. Logo dan ilustrasi adalah placeholder teks; aset final harus disetujui pemilik sebelum dipakai.