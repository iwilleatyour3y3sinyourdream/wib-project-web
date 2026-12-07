'use client';

import type { ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { SiteNav } from '../site-nav/site-nav';

const titles: Record<string, string> = {
  '/': 'WIB Explorer',
  '/dokumentasi': 'Dokumentasi.exe',
  '/sosial': 'Social Center',
  '/coratcoret': 'WIB Paint',
  '/game': 'Tangkap Bintang.exe',
  '/akun': 'Account Manager',
};

export function XpShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const title = titles[pathname] || 'WIB Explorer';
  return (
    <div className="xp-desktop">
      <div className="xp-wallpaper" aria-hidden="true" />
      <div className="xp-window">
        <div className="xp-titlebar">
          <span className="xp-title-icon">▣</span><strong>{title}</strong>
          <div className="xp-window-controls" aria-label="Kontrol jendela">
            <button type="button" aria-label="Minimalkan jendela" onClick={() => document.querySelector('.xp-window')?.classList.toggle('xp-minimized')}>_</button>
            <button type="button" aria-label="Maksimalkan jendela" onClick={() => document.querySelector('.xp-window')?.classList.toggle('xp-maximized')}>□</button>
            <button type="button" aria-label="Tutup jendela, kembali ke Home" onClick={() => router.push('/')}>×</button>
          </div>
        </div>
        <div className="xp-menubar" role="menubar"><span>File</span><span>Edit</span><span>View</span><span>Go</span><span>Help</span></div>
        <div className="xp-toolbar"><button type="button" onClick={() => router.back()}>◀ Back</button><button type="button" onClick={() => router.forward()}>▶ Forward</button><button type="button" onClick={() => router.push('/')}>⌂ Home</button><button type="button" onClick={() => window.location.reload()}>↻ Refresh</button></div>
        <SiteNav />
        <main className="site-main">{children}</main>
        <div className="xp-statusbar"><span>Ready</span><span>Local development mode</span><span>WIB community</span></div>
      </div>
      <div className="xp-taskbar"><button type="button" className="xp-start" onClick={() => router.push('/')}>⊞ Start</button><span className="xp-taskbar-item">{title}</span><time>{new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</time></div>
    </div>
  );
}
