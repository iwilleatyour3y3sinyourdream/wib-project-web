import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteNav } from '../components/site-nav/site-nav';
import { SmoothScroll } from '../components/smooth-scroll/smooth-scroll';
import './globals.css';

export const metadata: Metadata = {
  title: 'WIB | Waktu Informatika Bersama',
  description: 'Ruang komunitas lokal untuk berbagi kegiatan Informatika.',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <div className="site-frame">
          <SiteNav />
          <main className="site-main">{children}</main>
          <footer className="site-footer"><small>WIB, ruang bersama untuk cerita Informatika.</small></footer>
        </div>
        <SmoothScroll />
      </body>
    </html>
  );
}
