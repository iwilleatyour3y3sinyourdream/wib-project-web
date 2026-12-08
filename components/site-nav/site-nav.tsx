const links = [
  ['/', '⌂ Home'],
  ['/dokumentasi', '▤ Dokumentasi'],
  ['/sosial', '☻ Sosial'],
  ['/coratcoret', '✎ Coratcoret'],
  ['/game', '★ tangkapbintang.exe'],
  ['/akun', 'Akun'],
] as const;

export function SiteNav() {
  return (
    <header className="site-header">
      <a className="wordmark" href="/" aria-label="WIB, kembali ke Home">WIB<span>_</span></a>
      <nav aria-label="Navigasi utama">
        <ul className="nav-list">
          {links.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}
        </ul>
      </nav>
    </header>
  );
}
