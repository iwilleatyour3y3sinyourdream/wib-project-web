# WIB Retro Y2K Migration Design

## Intent

Merapikan dan memodernisasi antarmuka WIB (Waktu Informatika Bersama) menjadi komunitas web retro Y2K yang orisinal, colorful, smooth, responsif, dan mudah dirawat. Pengguna utama adalah mahasiswa Informatika dan civitas akademika yang ingin membaca informasi WIB, melihat dokumentasi kegiatan, berbagi aktivitas, menggambar, bermain, dan mengelola akun.

## Goals

- Memindahkan UI secara bertahap ke Next.js + TypeScript dengan App Router.
- Mempertahankan backend Node.js + SQLite lokal yang sudah diuji.
- Membuat komponen bersama untuk navigasi, panel retro, kartu post, state data, dan motion.
- Menyediakan halaman Home, Dokumentasi, Sosial, Coratcoret, Game, dan Akun dengan tujuan yang jelas.
- Menjaga keyboard accessibility, mobile layout mulai 320px, reduced motion, empty/loading/error states, dan tautan yang benar-benar ada.
- Menyiapkan batas adapter yang memudahkan migrasi SQLite lokal ke Supabase nanti.

## Non-goals

- Belum provisioning Supabase, billing, atau Vercel.
- Belum membuka upload publik sebelum batas ukuran/format, retensi, moderasi, privasi, terms, dan kontak disetujui.
- Tidak menyalin aset, source, branding, layout khas, atau implementasi Fish Tank Radio maupun portofolio referensi.
- Tidak membuat statistik, akun, postingan, foto, testimonial, atau klaim performa palsu.
- Tidak memasukkan Paint atau Game ke navigasi publik sebelum route dan state-nya benar-benar tersedia. Dalam scope ini keduanya sudah diminta sebagai halaman dan akan dipertahankan sebagai fitur lokal.

## Constraints

- Proyek saat ini berupa HTML/CSS/JS dengan server Node.js dan SQLite lokal di `data/wib.sqlite`.
- Node built-in `node:sqlite` digunakan tanpa framework server tambahan.
- Data lokal dan upload lokal tidak boleh masuk Git.
- Migrasi framework harus bertahap agar fitur auth, post, like, view, report, Paint, dan game tidak hilang.
- Semua desain visual harus punya alasan yang terdokumentasi.

## Approaches considered

### 1. Tetap HTML/CSS/JavaScript

Perubahan paling kecil dan backend tetap langsung dipakai, tetapi komponen mudah terduplikasi, struktur lintas halaman kurang kuat, dan migrasi Supabase berikutnya lebih sulit.

### 2. Migrasi total ke Next.js + TypeScript

Struktur paling bersih untuk jangka panjang, tetapi berisiko mematahkan fitur lokal yang sudah berjalan karena UI dan backend dipindahkan sekaligus.

### 3. Hybrid bertahap, dipilih

Membuat shell UI Next.js + TypeScript dan memindahkan halaman secara bertahap, sementara Node.js + SQLite tetap menjadi service lokal melalui adapter API. Pendekatan ini dipilih karena menjaga fitur yang sudah diuji, mengurangi risiko migrasi, dan tetap menghasilkan batas komponen yang siap diarahkan ke Supabase.

## Design direction

Reading this as: community web for Informatics students, in an original retro Y2K internet-club language, dial ENERGY 3 / RHYTHM 2 / MOTION 2.

- **Palette:** deep navy sebagai fondasi agar panel cream dan aksen cyan terbaca; cream untuk permukaan dan teks utama; cyan sebagai identitas interaksi; coral atau magenta sebagai aksen terbatas untuk penekanan. Palet dibatasi agar colorful tetap terarah.
- **Typography:** display pixel/retro hanya untuk label, heading pendek, dan navigational markers agar karakter era internet lama terasa; sans-serif digunakan untuk paragraf dan form agar mudah dibaca.
- **Layout:** navigasi bersama di atas, ticker sebagai motif identitas, lalu komposisi halaman yang mengikuti konten. Home memakai headline dan panel informasi; Sosial memprioritaskan feed nyata; Dokumentasi memprioritaskan catatan kegiatan; Akun memprioritaskan state auth.
- **Panels:** border tegas dan shadow pendek dipakai untuk membedakan permukaan serta memberi rasa desktop-era, bukan untuk membuat semua elemen mengambang.
- **Motion:** smooth scrolling dan reveal ringan membantu perpindahan antar bagian; hover/press states memberi feedback; semua motion non-esensial berhenti saat reduced motion aktif.
- **No invented assets:** foto, avatar, logo, dan ilustrasi yang belum diberikan memakai placeholder jelas atau tidak ditampilkan.

## Target structure

```text
app/
  page.tsx
  dokumentasi/page.tsx
  sosial/page.tsx
  coratcoret/page.tsx
  game/page.tsx
  akun/page.tsx
components/
  site-nav/
  retro-panel/
  post-card/
  page-intro/
  smooth-scroll/
lib/
  api-client/
  validation/
  motion/
server/
  local-api/
public/
  media/
styles/
  design-tokens.css
tests/
docs/
```

The exact migration order and compatibility details remain implementation decisions in the plan.

## Confirmed decisions

- `/akun` is the canonical account route. Login, registration, and recovery are states within that route, not separate primary navigation links.
- Coratcoret and Game are included in this migration and will receive verified Next routes.
- Existing SQLite data must be preserved. The Next UI communicates with the local API through typed client functions.
- Dokumentasi is an archive of real activities. Until verified activity records exist, it shows an honest empty state rather than invented entries.
- The first migration slice is the shared shell plus Home. Social follows after the API boundary is checked; it must not fabricate unsupported backend behavior.

## Open builder decisions

- Select the smallest Next.js setup compatible with the current Node environment.
- Keep legacy pages temporarily available during migration only if that helps verification; remove duplicates after replacement is tested.
- Prefer CSS tokens and focused components over adding a large UI library.
