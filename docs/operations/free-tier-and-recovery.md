# Operasi lokal, ekspor, dan pemulihan

## Jalankan

`npm run dev` menjalankan API lokal di `http://localhost:8000`.

## Data

- SQLite: `data/wib.sqlite`
- Media: `data/uploads/`
- Export API: `POST /api/export`

Export database dan media harus disalin ke lokasi backup terpisah. Pemulihan lokal dilakukan dengan menghentikan server, mengganti file SQLite dan folder uploads, lalu menjalankan ulang server.

## Batas aman

Jika kuota atau ruang disk habis, aplikasi harus berhenti menerima upload dan menampilkan error; tidak ada upgrade atau biaya otomatis. Supabase dan Vercel belum diprovisioning.

## Launch gate

Upload publik, domain, deployment, dan akun hosted tetap diblokir sampai owner menyetujui moderator, eskalasi, batas/format upload, retensi, privasi, terms, dan kontak.
