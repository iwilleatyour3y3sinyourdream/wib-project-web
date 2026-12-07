const copy = {
  loading: 'Sedang memuat data WIB.',
  empty: 'Belum ada data untuk ditampilkan.',
  error: 'Gagal memuat data. Coba lagi nanti.',
  ready: 'Data tersedia.',
};

export function dataStateCopy(status) { return copy[status]; }
