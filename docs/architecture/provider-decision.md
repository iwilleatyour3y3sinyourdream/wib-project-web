# Keputusan Penyedia dan Hosting — WIB

## Status
Belum ada penyedia backend/hosting yang dipilih. Rilis awal adalah build lokal statis. Pengunggahan publik dan deployment publik tetap diblokir butuh persetujuan pemilik.

## Persyaratan (dari WIB-IMPLEMENTATION-PLAN.md dan rancangan Rp0)
- Hosting, database, autentikasi, dan penyimpanan gambar harus punya jalur gratis tanpa kartu pembayaran atau akun billing wajib.
- Tidak ada deployment publik, akun billing, atau domain khusus tanpa persetujuan terpisah.
- Jika kuota gratis tidak cukup, fitur terkait dibatasi atau ditunda, tidak otomatis naik ke layanan berbayar.
- Upload publik diblokir sampai batas upload/retensi, moderasi, kebijakan privasi, ketentuan, dan kontak disetujui.

## Kandidat hosting statis gratis (terverifikasi dari dokumentasi resmi)

### Cloudflare Pages (Free)
- Sumber: https://developers.cloudflare.com/pages/platform/limits/
- Gratis tanpa kartu wajib untuk Pages itu sendiri.
- 100 domain khusus per project (Free).
- Maks 20.000 berkas per situs, maks 25 MiB per berkas aset.
- 500 build per bulan, build timeout 20 menit.
- Subdomain `*.pages.dev` bawaan.
- Direct Upload tersedia untuk integrasi sendiri.
- Catatan: GitHub/GitLab adalah satu-satunya platform otomatis CI/CD build;Direct Upload untuk unggah manual dari lokal.
- Status: **LAYAK DICOBA** untuk hosting awal dengan subdomain gratis.

### Vercel Hobby
- Sumber: https://vercel.com/docs/plans/hobby
- Gratis, tanpa siklus penagihan.
- 100 GB Fast Data Transfer, 10 GB Fast Origin Transfer, 1.000.000 CDN Requests per bulan.
- 4 CPU-hrs aktif, 1.000.000 pemanggilan fungsi per bulan.
- 50 deploymen per hari, maks 200 project.
- 50 domain khusus per project.
- Jika melebihi kuota: fitur terkait jeda hingga 30 hari (tidak otomatis berbayar pada Hobby).
- Status: **LAYAK DICOBA** untuk hosting awal.

## Kandidat backend gratis (belum dipilih)

### Supabase Free
- Sumber: https://supabase.com/pricing
- Gratis: 50.000 MAU, 500 MB database, 1 GB penyimpanan berkas, 5 GB egress.
- Project gratis jeda setelah 1 minggu tidak aktif.
- Maks 2 project aktif.
- Postgres asli, RLS native untuk kebijakan baris.
- CLI lokal tersedia untuk pengembangan dan tes kebijakan tanpa project hosted.
- Cadangan database tidak mencakup objek Storage; perlu prosedur pemisahan untuk file gambar.
- Status: **KANDIDAT UTAMA** untuk diuji (cocok model relasi WIB, constraint like unik, RLS).

### Appwrite Cloud Free
- Sumber: https://appwrite.io/pricing
- Gratis: 2 project, 75K MAU, 500K baca database, 250K tulis, 2 GB storage, 5 GB bandwidth.
- Project jeda setelah 1 minggu tidak aktif.
- Melebihi batas dapat menonaktifkan layanan hingga siklus penagihan berikutnya.
- Tidak ada cadangan database terkelola pada Free.
- Region terdekat ke Indonesia: Singapura (Bangalore belum tersedia).
- Status: **ALTERNATIF** yang harus diuji sebelum keputusan final.

### Firebase Storage
- Sumber: https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024
- Cloud Storage untuk Firebase mewajibkan paket Blaze (pay-as-you-go) termasuk untuk penggunaan tanpa biaya; akun Cloud Billing diperlukan untuk menyediakan atau mempertahankan akses bucket.
- Status: **TIDAK LAYAK** untuk batas Rp0 saat ini (memerlukan billing account).

## Keputusan sementara
Tidak ada penyedia backend yang dipilih. Hosting statis awal akan menggunakan subdomain gratis (Cloudflare Pages atau Vercel Hobby) hanya setelah persetujuan pemilih. Backend akan diuji secara lokal/emulator terlebih dahulu sebelum project hosted dibuat.

## Tindakan saat kuota habis
- Unggah dihentikan dengan pesan jelas kepada pengguna.
- Tidak ada overage otomatis.
- Data yang ada tetap dapat diekspor.
- Pengguna tidak diarahkan ke upgrade tanpa persetujuan.

## Langkah berikutnya
1. Pilih penyedia backend (Supabase atau Appwrite) setelah uji lokal/emulator mencakup feed publik, edit/hapus milik pemilik, akses objek, like idemeten, hitungan view, dan ekspor/pemulihan termasuk file gambar.
2. Dapatkan persetujuan pemilik sebelum membuat project hosted atau deployment publik.
3. Catat pilihan final dalam berkas ini.
