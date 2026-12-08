import { RetroPanel } from '../retro-panel/retro-panel';

export function WelcomePanel() {
  return <div className="home-grid"><RetroPanel className="home-hero"><div className="welcome-marquee" aria-label="Selamat datang di WIB"><span>★ SELAMAT DATANG DI WIB ★ SELAMAT DATANG DI WIB ★</span></div><p className="eyebrow blink-text">Waktu Informatika Bersama</p><h1>Selamat datang di WIB</h1><p>WIB adalah ruang komunitas untuk membaca dokumentasi kegiatan, berbagi cerita, menggambar, dan bermain.</p><p className="placeholder-note">Foto kegiatan akan ditampilkan setelah aset nyata tersedia.</p></RetroPanel><RetroPanel><h2>Tentang ruang ini</h2><p>Jelajahi Dokumentasi, Sosial, Coratcoret, dan tangkapbintang.exe.</p></RetroPanel></div>;
}
