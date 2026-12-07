import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { XpShell } from '../components/xp-shell/xp-shell';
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
        <XpShell>{children}</XpShell>
        <SmoothScroll />
      </body>
    </html>
  );
}
