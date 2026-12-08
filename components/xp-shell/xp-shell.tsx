'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { SiteNav } from '../site-nav/site-nav';
import { XpDesktopBackground } from './xp-desktop-background';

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
  const [now, setNow] = useState<Date | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState({ width: 1180, height: 0 });
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const resize = useRef<{ x: number; y: number; width: number; height: number } | null>(null);
  useEffect(() => { setNow(new Date()); const timer = window.setInterval(() => setNow(new Date()), 1000); return () => window.clearInterval(timer); }, []);
  function moveWindow(event: React.PointerEvent<HTMLDivElement>) { if (!drag.current) return; setPosition({ x: drag.current.left + event.clientX - drag.current.x, y: drag.current.top + event.clientY - drag.current.y }); }
  function stopWindow() { drag.current = null; resize.current = null; }
  function resizeWindow(event: React.PointerEvent<HTMLDivElement>) { if (!resize.current) return; setSize({ width: Math.max(620, resize.current.width + event.clientX - resize.current.x), height: Math.max(520, resize.current.height + event.clientY - resize.current.y) }); }
  return (
    <div className="xp-desktop">
      <XpDesktopBackground />
      <div className="xp-window" style={{ transform: `translate(${position.x}px, ${position.y}px)`, width: `min(${size.width}px, calc(100% - 36px))`, ...(size.height ? { minHeight: `${size.height}px` } : {}) }}>
        <div className="xp-titlebar" onPointerDown={(event) => { if (event.target === event.currentTarget || (event.target as HTMLElement).closest('.xp-title-icon, strong')) { drag.current = { x: event.clientX, y: event.clientY, left: position.x, top: position.y }; event.currentTarget.setPointerCapture(event.pointerId); } }} onPointerMove={moveWindow} onPointerUp={stopWindow} onPointerCancel={stopWindow}>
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
        <div className="xp-statusbar"><span>Ready</span><span>Local development mode</span><span>WIB community</span><div className="xp-resize-grip" onPointerDown={(event) => { resize.current = { x: event.clientX, y: event.clientY, width: size.width, height: size.height || event.currentTarget.closest('.xp-window')?.getBoundingClientRect().height || 600 }; event.currentTarget.setPointerCapture(event.pointerId); }} onPointerMove={resizeWindow} onPointerUp={stopWindow} onPointerCancel={stopWindow} aria-label="Ubah ukuran window" /></div>
      </div>
      <div className="xp-taskbar"><button type="button" className="xp-start" onClick={() => router.push('/')}>⊞ Start</button><span className="xp-taskbar-item">{title}</span><time suppressHydrationWarning dateTime={now?.toISOString()}>{now ? `${now.toLocaleDateString('id-ID', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })} · ${now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}` : 'Memuat waktu…'}</time></div>
    </div>
  );
}
