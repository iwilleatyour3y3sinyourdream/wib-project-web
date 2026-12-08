'use client';

import { useState } from 'react';

export function XpDesktopBackground() {
  const [position, setPosition] = useState({ x: 50, y: 50 });
  return <div className="xp-wallpaper" aria-hidden="true" onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); setPosition({ x: ((event.clientX - rect.left) / rect.width) * 100, y: ((event.clientY - rect.top) / rect.height) * 100 }); }} style={{ '--pixel-x': `${position.x}%`, '--pixel-y': `${position.y}%` } as React.CSSProperties} />;
}
