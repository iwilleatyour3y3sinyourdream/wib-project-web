import type { ReactNode } from 'react';

export function RetroPanel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`retro-panel ${className}`.trim()}>{children}</section>;
}
