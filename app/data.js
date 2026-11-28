// Angka-angka situs ini, semuanya dari rilis resmi Badan Pusat Statistik
// (BPS). Setiap angka membawa sumber dan tahunnya; halaman Sumber & metode
// (#/sumber) memuat nomor rilis dan tanggalnya. Semua angka di sini adalah
// angka 2024 kecuali disebut lain; angka 2025 hanya dipakai di catatan
// kaki tempat BPS sudah merilisnya.

export const META = {
  country: 'Indonesia',
  updated: '28 November 2026',
  note: 'Angka-angka di situs ini berasal dari rilis resmi Badan Pusat Statistik (BPS). Setiap angka mencantumkan sumber dan tahunnya.',
};

// Indikator utama di beranda: nilai, satuan, tahun, perubahan, sumber.
export const KPIS = [
  { id: 'penduduk', label: 'Jumlah penduduk', value: '281,6 jt', sub: 'jiwa, Juni 2024', change: '+1,04% dari 2023', source: 'BPS, Sensus Penduduk 2024', href: '#/penduduk' },
  { id: 'pdb', label: 'PDB harga berlaku', value: 'Rp22.139 T', sub: 'triliun rupiah, 2024', change: 'Per kapita Rp78,6 jt (US$4.960)', source: 'BPS, Berita Resmi Statistik 5 Feb 2025', href: '#/ekonomi' },
  { id: 'tumbuh', label: 'Pertumbuhan ekonomi', value: '5,03%', sub: '2024 (c-to-c)', change: '2023: 5,05% · 2022: 5,31%', source: 'BPS, Berita Resmi Statistik 5 Feb 2025', href: '#/ekonomi' },
  { id: 'inflasi', label: 'Inflasi tahunan', value: '1,57%', sub: 'Des 2024 (y-on-y)', change: '2023: 2,61% · 2022: 5,51%', source: 'BPS, Berita Resmi Statistik 2 Jan 2025', href: '#/ekonomi' },
  { id: 'tpt', label: 'Pengangguran terbuka', value: '4,91%', sub: 'Agustus 2024', change: '7,47 jt orang · 2023: 5,32%', source: 'BPS, Berita Resmi Statistik 5 Nov 2024', href: '#/tenaga-kerja' },
  { id: 'miskin', label: 'Penduduk miskin', value: '8,57%', sub: 'September 2024', change: '24,06 jt orang · terendah sejak 1960', source: 'BPS, Berita Resmi Statistik 15 Jan 2025', href: '#/kemiskinan' },
];

// Deret tahunan (untuk grafik). Nilai dalam satuan yang tertulis.
export const SERIES = {
  penduduk: {
    title: 'Jumlah penduduk (juta jiwa)',
    unit: 'juta jiwa',
    source: 'BPS, Sensus Penduduk 2020–2024',
    points: [[2020, 270.20], [2021, 272.68], [2022, 275.77], [2023, 278.69], [2024, 281.60]],
  },
  pdbTumbuh: {
    title: 'Pertumbuhan ekonomi (% per tahun)',
    unit: '%',
    source: 'BPS, Berita Resmi Statistik 2025',
    points: [[2020, -2.07], [2021, 3.70], [2022, 5.31], [2023, 5.05], [2024, 5.03]],
  },
  inflasi: {
    title: 'Inflasi tahunan (% y-on-y, Desember)',
    unit: '%',
    source: 'BPS, Berita Resmi Statistik 2025',
    points: [[2020, 1.68], [2021, 1.87], [2022, 5.51], [2023, 2.61], [2024, 1.57]],
  },
  tpt: {
    title: 'Tingkat pengangguran terbuka (% angkatan kerja)',
    unit: '%',
    source: 'BPS, Sakernas Agustus 2019–2024',
    points: [[2019, 5.23], [2020, 7.07], [2021, 6.49], [2022, 5.86], [2023, 5.32], [2024, 4.91]],
  },
  miskin: {
    title: 'Penduduk miskin, Maret (% penduduk)',
    unit: '%',
    source: 'BPS, Susenas Maret 2019–2024; September 2024: 8,57%',
    points: [[2019, 9.41], [2020, 9.78], [2021, 10.14], [2022, 9.54], [2023, 9.36], [2024, 9.03]],
  },
};

// Sepuluh provinsi berpenduduk terbanyak, 2024 (BPS).
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.35, share: 17.9, density: 1359, island: 'Jawa' },
  { name: 'Jawa Timur', pop: 41.81, share: 14.9, density: 870, island: 'Jawa' },
  { name: 'Jawa Tengah', pop: 37.89, share: 13.5, density: 1104, island: 'Jawa' },
  { name: 'Sumatera Utara', pop: 15.59, share: 5.5, density: 213, island: 'Sumatera' },
  { name: 'Banten', pop: 12.43, share: 4.4, density: 1329, island: 'Jawa' },
  { name: 'DKI Jakarta', pop: 10.68, share: 3.8, density: 16165, island: 'Jawa' },
  { name: 'Sulawesi Selatan', pop: 9.46, share: 3.4, density: 206, island: 'Sulawesi' },
  { name: 'Lampung', pop: 9.42, share: 3.3, density: 263, island: 'Sumatera' },
  { name: 'Sumatera Selatan', pop: 8.84, share: 3.1, density: 97, island: 'Sumatera' },
  { name: 'Riau', pop: 6.73, share: 2.4, density: 77, island: 'Sumatera' },
];

// Fakta-fakta per halaman, masing-masing dengan sumber.
export const FACTS = {
  penduduk: [
    { k: 'Pulau Jawa', v: '55,93%', d: 'penduduk tinggal di Jawa (2024), di atas lahan 6,8% luas daratan. Kepadatan Jawa sekitar 1.200 jiwa/km².', s: 'BPS 2024' },
    { k: 'Generasi muda', v: '68,98%', d: 'penduduk adalah Gen Z, milenial, dan pasca-Gen Z (usia 44 tahun ke bawah, 2025).', s: 'BPS, SUPAS 2025' },
    { k: 'Rasio jenis kelamin', v: '101,4', d: 'laki-laki per 100 perempuan (2024).', s: 'BPS 2024' },
    { k: 'Laju tumbuh', v: '1,04%', d: 'per tahun 2023–2024; 2025 mencapai 284,44 juta jiwa (+1,01%).', s: 'BPS 2024–2025' },
    { k: 'Luas daratan', v: '1.890.180 km²', d: 'dengan 17.380 pulau dan 718 bahasa daerah.', s: 'BPS 2024' },
    { k: 'Kepadatan tertinggi', v: '16.165', d: 'jiwa/km² di DKI Jakarta — provinsi terpadat, 2024.', s: 'BPS 2024' },
  ],
  ekonomi: [
    { k: 'PDB per kapita', v: 'US$4.960', d: 'atau Rp78,6 juta pada 2024; 2025 naik ke US$5.083 (Rp83,7 juta).', s: 'BPS 2025' },
    { k: 'Konsumsi rumah tangga', v: '54,8%', d: 'dari PDB 2024 — penopang utama pertumbuhan, tumbuh 4,94%.', s: 'BPS 2025' },
    { k: 'Lapangan usaha terbesar', v: 'Industri', d: 'pengolahan 18,98% dari PDB, diikuti perdagangan 13,04% dan pertanian 12,66% (2024).', s: 'BPS 2025' },
    { k: 'Inflasi Oktober 2024', v: '1,71%', d: 'di dalam sasaran 2,5% ± 1% Bank Indonesia.', s: 'BPS 2024' },
    { k: 'Ekspor 2024', v: 'US$264,7 M', d: 'miliar dolar AS; neraca perdagangan surplus US$31,0 miliar.', s: 'BPS 2025' },
    { k: 'Investasi 2024', v: 'Rp1.714,2 T', d: 'realisasi investasi, tumbuh 20,8% dari 2023.', s: 'BKPM 2025' },
  ],
  kerja: [
    { k: 'Angkatan kerja', v: '152,11 jt', d: 'orang pada Agustus 2024; TPAK 70,63%, tertinggi dalam belasan tahun.', s: 'BPS, Sakernas Agu 2024' },
    { k: 'Bekerja', v: '144,64 jt', d: 'orang; terbesar di pertanian, kehutanan, dan perikanan.', s: 'BPS, Sakernas Agu 2024' },
    { k: 'Upah rata-rata', v: 'Rp3,27 jt', d: 'per bulan (Agustus 2024).', s: 'BPS 2024' },
    { k: 'Pekerja informal', v: '57,80%', d: 'dari yang bekerja (Agustus 2025) — sektor informal masih dominan.', s: 'BPS 2025' },
    { k: 'Lapangan kerja baru', v: '4,78 jt', d: 'tercipta sepanjang 2024, termasuk 3,44 juta pekerja formal baru.', s: 'BPS via Kemenkeu 2025' },
    { k: 'Setengah penganggur', v: '8,00%', d: 'bekerja di bawah 35 jam/minggu dan masih mencari — tertinggi sejak 2021.', s: 'BPS 2024' },
    { k: 'TPT tertinggi', v: '6,75%', d: 'tertinggi antarprovinsi Agustus 2024; terendah Papua Pegunungan 1,32%.', s: 'BPS 2024' },
  ],
  miskin: [
    { k: 'Kota vs desa', v: '6,66% / 11,34%', d: 'kemiskinan perkotaan vs perdesaan, September 2024.', s: 'BPS, BRS 15 Jan 2025' },
    { k: 'Garis kemiskinan', v: 'Rp595.242', d: 'per kapita per bulan (Sep 2024); 74,5% di antaranya kebutuhan makanan.', s: 'BPS 2025' },
    { k: 'Kemiskinan ekstrem', v: '1,13%', d: 'atau 3,17 juta orang (Sep 2024, standar Bank Dunia US$2,15 PPP/hari).', s: 'BPS 2025' },
    { k: 'Rasio gini', v: '0,379', d: '2024, membaik dari 0,388 pada 2023.', s: 'BPS 2025' },
    { k: 'IPM', v: '75,02', d: 'Indeks Pembangunan Manusia 2024, naik dari 74,39 pada 2023.', s: 'BPS 2024' },
    { k: 'Kedalaman kemiskinan (P1)', v: '1,364', d: 'September 2024, turun dari 1,461 pada Maret 2024.', s: 'BPS 2025' },
  ],
};

// Halaman-halaman situs.
export const PAGES = [
  { route: '', title: 'Beranda', nav: 'Beranda' },
  { route: 'penduduk', title: 'Penduduk', nav: 'Penduduk' },
  { route: 'ekonomi', title: 'Ekonomi', nav: 'Ekonomi' },
  { route: 'tenaga-kerja', title: 'Ketenagakerjaan', nav: 'Tenaga Kerja' },
  { route: 'kemiskinan', title: 'Kemiskinan & Ketimpangan', nav: 'Kemiskinan' },
  { route: 'sumber', title: 'Sumber & Metode', nav: 'Sumber' },
];
