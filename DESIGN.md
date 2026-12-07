# WIB Design Direction

## Intent
Situs komunitas WIB (Waktu Informatika Bersama) untuk mahasiswa Informatika Universitas Mercu Buana Yogyakarta. Identitas visual Y2K/retro yang asli, bukan klon dari produk lain. Audience: mahasiswa dan civitas akademika kampus. Konten: selamat datang, dokumentasi, feed post sosial dengan gambar dan caption, serta alur akun (login/register/pulih). Paint dan game ditunda ke rilis nanti.

## Goals
- Tampilan sendiri: palet, tipografi, dan komposisi yang bisa dibedakan jika logo diganti.
- Responsif dari 320px, dapat dioperasikan keyboard, konsisten di tema terang/gelap, dan menghormati prefers-reduced-motion.
- Tidak ada aspal palsu: tidak ada statistik, testimoni, atau akun yang dirakit.

## Non-Goals
- Mengklaim verifikasi kampus atau identitas resmi UMBY.
- Meniru aset, branding, atau implementasi khas Fish Tank Radio maupun Lando Norris.
- Upload publik sebelum batas upload, retensi, moderasi, kebijakan privasi, ketentuan, dan kontak disetujui.

## Constraints
- Rp0 untuk rilis awal: hosting, database, auth, penyimpanan tanpa kartu/billing wajib.
- Provider backend belum terpilih; login dan feed dalam frontend ini masih dalam mode placeholder/belum terhubung.
- Tidak ada inisialisasi git tanpa persetujuan pemilik.

## Design Tokens (core palette)
- Latar utama: `#0b0b0b` (gelap hangat)
- Teks utama: `#e5e5e5`
- Teks sekunder: `#94a3b8`
- Aksen utama (hijau terminal Y2K): `#00ff41`
- Aksen kedua (magenta): `#ff00ff`
- Aksen ketiga (cyan): `#00ffcc`
- Batas: `#2a2a2a`
- Berhasil: `#00ff41`
- Peringatan: `#ffcc00`
- Gagal: `#ff4d4d`

## Typography
- Heading: `Courier New`, Courier, monospace — alasan: identitas Y2K/terminal komunitas informatika, bukan default AI.
- Body: `system-ui`, -apple-system, Segoe UI, Roboto, sans-serif — alasan: keterbacaan konten komunitas panjang.
- Ukuran heading mengurangi secara bertahap; tidak ada label uppercase dengan spasi ekstrem.

## Border Radius
- Kartu dan modal: `8px`
- Tombol: `4px`
- Input: `4px`
- Tidak semua elemen berbentuk pil (R-11).

## Shadows / Glow
- Bayangan hanya sebagai penanda elevasi pada satu atau dua elemen (R-12).
- Sorotan maksimum 1-2 elemen penting (R-13).
- Tidak ada kaca pada navbar + kartu + modal + sidebar sekaligus (R-10).

## Dials (antislop Part 3)
- ENERGY 2: sambutan komunitas yang hidup namun tidak berlebihan.
- RHYTHM 2: komposisi bervariasi antar bagian, tidak semua sama.
- MOTION 1: hanya hover dan transisi singkat; intro maksimal 2 detik; tanpa loop tak berujung; hormati prefers-reduced-motion.

## Copywriting
- Tidak ada strip em (`—`) di teks UI (R-02).
- Tidak ada kata sandi AI: "revolusioner", "seamless", "cutting edge", dll. (R-16).
- CTA spesifik pada konteks produk, tidak ada "Get Started"/"Learn More" generik (R-15).
- Tidak ada emoji hias di tulisan UI (R-04).

## Navigation (yang ada saat ini)
- `/` Welcome — tersedia
- `/documentation` Dokumentasi — tersedia
- `/social` Feed sosial — tersedia
- `/login` Masuk / Daftar — tersedia (belum terhubung ke provider auth)
- Paint dan Game: tidak ada tautan navigasi (ditunda, R-24).

## Status
Draft dengan arahan dari WIB-IMPLEMENTATION-PLAN.md. Belum disetujui sebagai desain final; owned by product owner.