import type { ReactNode } from 'react';

export type DataStatus = 'loading' | 'empty' | 'error' | 'ready';
const copy: Record<DataStatus, string> = {
  loading: 'Sedang memuat data WIB.', empty: 'Belum ada data untuk ditampilkan.', error: 'Gagal memuat data. Coba lagi nanti.', ready: 'Data tersedia.',
};
export function DataState({ status, children }: { status: DataStatus; children?: ReactNode }) {
  return <div role={status === 'error' ? 'alert' : 'status'} className={`data-state data-state-${status}`}>{status === 'ready' ? children : copy[status]}</div>;
}
