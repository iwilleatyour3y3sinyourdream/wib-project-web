# Rancangan: WIB mulai dengan biaya Rp0

## Tujuan
Membangun WIB sebagai komunitas web yang dapat dikembangkan, diuji, dan diluncurkan pada layanan gratis tanpa biaya wajib, kartu pembayaran, atau akun billing. Pengguna dapat membeli domain murah nanti hanya setelah persetujuan terpisah.

## Cakupan
- Gunakan layanan gratis untuk hosting, autentikasi, database, dan penyimpanan gambar selama batas gratis mencukupi.
- Pilih provider setelah uji lokal/emulator membuktikan feed publik, kepemilikan post, like idempotent, penghitung view, akses objek, serta ekspor/pemulihan.
- Hosting statis memakai subdomain bawaan host pada peluncuran awal; desain harus mendukung pemasangan domain khusus kemudian.
- Perlakukan kuota gratis, jeda karena tidak aktif, pembatasan layanan, retensi backup, dan batas ukuran sebagai batas produk yang perlu ditampilkan/ditangani.
- Tidak mengaktifkan upload publik sampai batas upload/retensi, moderator, pelaporan, kebijakan privasi/ketentuan, dan kontak disetujui.

## Di luar cakupan
- Membuat akun/provider project, menambahkan kartu atau billing, membeli domain, mengaktifkan layanan berbayar, atau deploy publik tanpa persetujuan eksplisit.
- Menjanjikan layanan gratis selamanya atau tanpa batas.
- Memilih provider hanya berdasarkan kuota marketing tanpa pembuktian akses, backup, dan pemulihan.
- Membangun Paint dan game pada rilis inti.

## Asumsi
- Domain murah boleh dibeli nanti dengan persetujuan pemilik; sampai saat itu gunakan subdomain gratis.
- "Mulai dari 0 rupiah" berarti tidak ada biaya wajib untuk membuat dan menjalankan rilis awal, bukan jaminan semua skenario pertumbuhan akan tetap gratis.
- Appwrite Free dan Supabase Free tetap kandidat; Firebase Storage dikeluarkan karena membutuhkan paket Blaze dan akun Cloud Billing.
- Jika batas gratis tidak cukup, fitur terkait harus dibatasi atau ditunda, bukan otomatis berpindah ke layanan berbayar.

## Pendekatan yang dipertimbangkan
1. **Supabase Free + hosting statis gratis (rekomendasi untuk diuji):** Postgres cocok dengan relasi WIB, constraint unik like, dan kebijakan kepemilikan. Kuota database/storage gratis tersedia, tetapi project dapat dijeda setelah aktivitas rendah selama seminggu; backup terkelola tidak tersedia di Free, sehingga ekspor database dan file perlu prosedur sendiri.
2. **Appwrite Cloud Free + hosting statis gratis:** kuota Free mencakup database, auth, dan storage tanpa memilih Start berbayar; kuota dipakai bersama, project dapat dijeda setelah seminggu tidak aktif, dan melewati limit dapat menonaktifkan layanan. Free tidak menyediakan backup database terkelola. Uji ketersediaan akun dan lokasi proyek sebelum menetapkan pilihan.
3. **Firebase Spark + hosting statis gratis:** Firestore dan hosting memiliki jalur tanpa biaya, tetapi Cloud Storage mewajibkan Blaze dengan Cloud Billing untuk bucket, sehingga tidak memenuhi batas sekarang. Tidak dipilih untuk rilis dengan upload gambar kecuali pemilik kelak secara eksplisit menerima billing.

## Rancangan yang disarankan
Lanjutkan pembangunan lokal terlebih dahulu. Gunakan Supabase Free sebagai kandidat utama, Appwrite Free sebagai alternatif yang harus diuji, dan jangan mengunci vendor sampai keputusan arsitektur terdokumentasi berdasarkan uji izin, data, file, ekspor/pemulihan, dan biaya. Untuk hosting publik nanti, pilih host statis yang memiliki subdomain gratis, workflow deploy yang bisa diulang, dan dukungan domain khusus tanpa mengharuskan domain dibeli sekarang. Gunakan konfigurasi lingkungan terpisah untuk lokal dan hosting; rahasia tidak masuk ke repository.

## Batas biaya dan operasional
- Tidak ada pemakaian layanan berbayar atau billing account tanpa persetujuan eksplisit.
- Periksa metode pembayaran wajib, masa berlaku free tier, kuota, perilaku saat limit terlampaui, kebijakan idle pause, lokasi data, serta ekspor dan restore pada dokumentasi resmi tepat sebelum provisioning.
- Tetapkan alert/indikator kuota yang tersedia, namun jangan menganggap budget alert sebagai hard cap.
- Dokumentasikan tindakan aman saat kuota habis: upload berhenti dengan pesan yang jelas, tidak ada overage otomatis, data yang sudah ada tetap bisa diekspor, dan pengguna tidak diarahkan ke upgrade tanpa persetujuan.
- Sediakan ekspor berkala untuk database dan file media secara terpisah, lalu lakukan uji restore lokal.
- Domain khusus adalah satu-satunya biaya potensial yang mungkin disetujui kemudian; tetap tidak otomatis dibeli atau dikonfigurasi.

## Kriteria penerimaan rancangan
- Plan menyatakan Rp0 sebagai kendala awal untuk hosting, backend, database, auth, dan media, tanpa mewajibkan kartu/billing.
- Plan membedakan biaya wajib dari kuota gratis dan menyatakan tindakan saat kuota terlampaui.
- Provider tetap terbuka hingga uji lokal selesai, dengan Firebase Storage dicatat tidak cocok pada batas saat ini.
- Deployment awal menggunakan subdomain host gratis dan perubahan ke domain khusus dapat dilakukan kemudian.
- Tidak ada layanan berbayar, akun billing, domain, atau deployment publik dibuat tanpa izin eksplisit.
- Syarat moderasi, batas upload, retensi, privasi, ketentuan, dan kontak tetap menjadi gerbang sebelum upload publik/launch.
