import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'WIB | Waktu Informatika Bersama',
  description: 'Ruang komunitas lokal untuk berbagi kegiatan Informatika.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
