import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';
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
      <body style={{ '--site-base-path': process.env.GITHUB_PAGES === 'true' ? '/wib-project-web' : '', '--xp-background': `url('${process.env.GITHUB_PAGES === 'true' ? '/wib-project-web' : ''}/image/bgwindowsxp.jpg')`, '--space-background': `url('${process.env.GITHUB_PAGES === 'true' ? '/wib-project-web' : ''}/image/space-game-bg.jpg')` } as CSSProperties}>
        <XpShell>{children}</XpShell>
        <SmoothScroll />
      </body>
    </html>
  );
}
