import { RetroPanel } from '../retro-panel/retro-panel';

export function WelcomePanel() {
  return (
    <div className="home-grid">
      <RetroPanel className="home-hero">
        <p className="eyebrow">Waktu Informatika Bersama</p>
        <h1>Selamat datang di WIB: Waktu Informatika Bersama</h1>
        <p>WIB adalah ruang komunitas untuk membaca dokumentasi kegiatan, berbagi cerita, dan menyimpan jejak kecil perjalanan Informatika.</p>
        <p className="placeholder-note">Foto kegiatan akan ditampilkan setelah aset nyata tersedia.</p>
      </RetroPanel>
      <RetroPanel>
        <h2>Tentang ruang ini</h2>
        <p>Jelajahi halaman dokumentasi untuk catatan kegiatan, sosial untuk postingan komunitas, serta Coratcoret dan Game untuk fitur lokal.</p>
      </RetroPanel>
    </div>
  );
}
