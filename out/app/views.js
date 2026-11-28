// Perender halaman NusaData: router hash, kartu, grafik SVG, tabel provinsi.

import { KPIS, SERIES, PROVINCES, FACTS, PAGES, META } from './data.js';

const app = document.getElementById('app');
const navEl = document.getElementById('nav');
const searchInput = document.getElementById('search');

const fmtNum = (n) => n.toLocaleString('id-ID');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---- grafik: batang dan garis, digambar sebagai SVG tanpa pustaka ----

function niceTicks(lo, hi, count) {
  const raw = (hi - lo) / count || 1;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const niceLo = Math.floor(lo / step) * step;
  const niceHi = Math.ceil(hi / step) * step;
  const ticks = [];
  for (let v = niceLo; v <= niceHi + step * 0.001; v += step) ticks.push(Math.round(v * 1000) / 1000);
  return { lo: niceLo, hi: niceHi, ticks };
}

function svgChart(series, kind) {
  const pts = series.points;
  const W = 640, H = 260, padL = 56, padB = 34, padT = 18, padR = 14;
  const vals = pts.map((p) => p[1]);
  let lo = Math.min(0, ...vals), hi = Math.max(...vals);
  if (kind === 'line') { lo = Math.min(...vals) * 0.92; hi = Math.max(...vals) * 1.04; }
  const nice = niceTicks(lo, hi, 4);
  lo = kind === 'bar' ? Math.min(0, nice.lo) : nice.lo;
  hi = kind === 'bar' ? Math.max(0, nice.hi) : nice.hi;
  const span = hi - lo || 1;
  const x = (i) => padL + (i * (W - padL - padR)) / (pts.length - 1 || 1);
  const y = (v) => padT + (1 - (v - lo) / span) * (H - padT - padB);
  let grid = '';
  for (const v of nice.ticks) {
    if (v < lo || v > hi) continue;
    const yy = y(v);
    grid += `<line x1="${padL}" y1="${yy}" x2="${W - padR}" y2="${yy}" class="grid"/>` +
      `<text x="${padL - 8}" y="${yy + 4}" class="axis" text-anchor="end">${fmtNum(v)}</text>`;
  }
  let marks = '';
  if (kind === 'bar') {
    const bw = Math.min(64, (W - padL - padR) / pts.length * 0.55);
    pts.forEach((p, i) => {
      const neg = p[1] < 0;
      const y0 = y(0), y1 = y(p[1]);
      // Label negatif ditaruh di atas garis nol supaya tidak bertabrakan
      // dengan label tahun di bawah.
      const ly = neg ? y0 - 6 : y1 - 6;
      marks += `<rect x="${x(i) - bw / 2}" y="${neg ? y0 : y1}" width="${bw}" height="${Math.abs(y1 - y0)}" rx="3" class="${neg ? 'bar neg' : 'bar'}"/>` +
        `<text x="${x(i)}" y="${ly}" class="val" text-anchor="middle">${fmtNum(p[1])}</text>`;
    });
  } else {
    const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p[1]).toFixed(1)}`).join(' ');
    marks += `<path d="${d}" class="line" fill="none"/>`;
    pts.forEach((p, i) => {
      // Label titik pertama dan terakhir dijepit ke dalam agar tidak
      // terpotong di tepi dan tidak menabrak label sumbu.
      const anchor = i === 0 ? 'start' : i === pts.length - 1 ? 'end' : 'middle';
      const dx = i === 0 ? 8 : i === pts.length - 1 ? -8 : 0;
      marks += `<circle cx="${x(i)}" cy="${y(p[1])}" r="4.5" class="dot"/>` +
        `<text x="${x(i) + dx}" y="${y(p[1]) - 10}" class="val" text-anchor="${anchor}">${fmtNum(p[1])}</text>`;
    });
  }
  const labels = pts.map((p, i) => `<text x="${x(i)}" y="${H - 10}" class="axis" text-anchor="middle">${p[0]}</text>`).join('');
  return `<figure class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(series.title)}">${grid}${marks}${labels}</svg>` +
    `<figcaption>${esc(series.title)} · ${esc(series.source)}</figcaption></figure>`;
}

// ---- potongan halaman ----

function kpiCards() {
  return `<section class="kpis" aria-label="Indikator utama">` +
    KPIS.map((k) => `<a class="kpi" href="${k.href}">
      <span class="kpi-label">${esc(k.label)}</span>
      <span class="kpi-value">${esc(k.value)}</span>
      <span class="kpi-sub">${esc(k.sub)}</span>
      <span class="kpi-change">${esc(k.change)}</span>
      <span class="kpi-source">${esc(k.source)}</span></a>`).join('') + `</section>`;
}

function factGrid(facts) {
  return `<section class="facts">` + facts.map((f) =>
    `<div class="fact"><span class="fact-v">${esc(f.v)}</span><span class="fact-k">${esc(f.k)}</span>` +
    `<p>${esc(f.d)}</p><span class="fact-s">Sumber: ${esc(f.s)}</span></div>`).join('') + `</section>`;
}

function sectionHead(title, intro) {
  return `<header class="page-head"><h1>${esc(title)}</h1><p>${esc(intro)}</p></header>`;
}

// ---- halaman ----

function homeView() {
  return sectionHead('Statistik Indonesia, satu tempat',
    'Angka resmi negara — penduduk, ekonomi, tenaga kerja, dan kemiskinan — dari rilis Badan Pusat Statistik (BPS), lengkap dengan sumber dan tahunnya. Terakhir diperbarui ' + META.updated + '.') +
    kpiCards() +
    `<section class="duo">
      <div>${svgChart(SERIES.penduduk, 'line')}</div>
      <div>${svgChart(SERIES.pdbTumbuh, 'bar')}</div>
    </section>
    <section class="highlights">
      <h2>Sorotan 2024</h2>
      <ul>
        <li><strong>Pertama kalinya di bawah 9%:</strong> kemiskinan September 2024 tercatat 8,57% — terendah sejak BPS mulai mengumumkan angka kemiskinan pada 1960.</li>
        <li><strong>Pengangguran di bawah level pra-pandemi:</strong> TPT 4,91% pada Agustus 2024, di bawah 5,23% pada 2019.</li>
        <li><strong>281,6 juta jiwa:</strong> penduduk Indonesia pertengahan 2024; 55,93% tinggal di Jawa.</li>
        <li><strong>IPM 75,02:</strong> pembangunan manusia masuk kategori tinggi dan terus naik.</li>
      </ul>
    </section>
    <section class="cta"><a href="#/provinsi">Lihat 10 provinsi berpenduduk terbanyak →</a></section>`;
}

function pendudukView() {
  return sectionHead('Penduduk', 'Siapa dan di mana penduduk Indonesia tinggal. Angka dari Sensus Penduduk dan proyeksi BPS.') +
    svgChart(SERIES.penduduk, 'line') + factGrid(FACTS.penduduk) +
    `<section class="table-wrap"><h2>Sepuluh provinsi berpenduduk terbanyak, 2024</h2>
    <p class="table-note">Klik judul kolom untuk mengurutkan. Angka penduduk dalam juta jiwa; kepadatan dalam jiwa/km². Sumber: BPS 2024.</p>
    <table id="prov-table"><thead><tr>
      <th data-sort="rank">#</th><th data-sort="name">Provinsi</th><th data-sort="pop">Penduduk</th>
      <th data-sort="share">Pangsa</th><th data-sort="density">Kepadatan</th><th data-sort="island">Pulau</th>
    </tr></thead><tbody>` +
    PROVINCES.map((p, i) => `<tr><td>${i + 1}</td><td>${esc(p.name)}</td><td>${fmtNum(p.pop)}</td><td>${fmtNum(p.share)}%</td><td>${fmtNum(p.density)}</td><td>${esc(p.island)}</td></tr>`).join('') +
    `</tbody></table></section>`;
}

function ekonomiView() {
  return sectionHead('Ekonomi', 'Produk domestik bruto, pertumbuhan, dan harga-harga. Angka dari Berita Resmi Statistik BPS.') +
    svgChart(SERIES.pdbTumbuh, 'bar') + svgChart(SERIES.inflasi, 'bar') + factGrid(FACTS.ekonomi);
}

function kerjaView() {
  return sectionHead('Ketenagakerjaan', 'Siapa bekerja, siapa menganggur, dan berapa upahnya. Angka dari Survei Angkatan Kerja Nasional (Sakernas) BPS.') +
    svgChart(SERIES.tpt, 'line') + factGrid(FACTS.kerja);
}

function miskinView() {
  return sectionHead('Kemiskinan & Ketimpangan', 'Berapa penduduk miskin, di mana mereka tinggal, dan seberapa timpang pembagian pendapatannya.') +
    svgChart(SERIES.miskin, 'line') + factGrid(FACTS.miskin) +
    `<section class="note"><h2>Kenapa September 2024 bersejarah</h2>
    <p>Persentase penduduk miskin 8,57% pada September 2024 adalah yang terendah sejak BPS pertama kali mengumumkan angka kemiskinan pada 1960 — pertama kalinya angka depannya 8. Jumlahnya 24,06 juta orang, turun 1,16 juta dari Maret 2024. Di kota 6,66%, di desa 11,34%.</p></section>`;
}

function sumberView() {
  return sectionHead('Sumber & Metode', 'Dari mana setiap angka di situs ini berasal, dan apa artinya. Semua angka memakai rilis resmi BPS kecuali disebut lain.') +
    `<section class="sources"><table><thead><tr><th>Indikator</th><th>Rilis BPS</th><th>Tanggal</th></tr></thead><tbody>
    <tr><td>Jumlah penduduk 2024</td><td>Sensus Penduduk 2024</td><td>2024</td></tr>
    <tr><td>PDB &amp; pertumbuhan 2024</td><td>Berita Resmi Statistik No. 15/02/Th. XXVIII</td><td>5 Feb 2025</td></tr>
    <tr><td>Inflasi 2024</td><td>Berita Resmi Statistik</td><td>2 Jan 2025</td></tr>
    <tr><td>Pengangguran Agustus 2024</td><td>Berita Resmi Statistik No. 83/11/Th. XXVII</td><td>5 Nov 2024</td></tr>
    <tr><td>Kemiskinan September 2024</td><td>Berita Resmi Statistik No. 07/01/Th. XXVIII</td><td>15 Jan 2025</td></tr>
    <tr><td>IPM 2024</td><td>Berita Resmi Statistik No. 85/11/Th. XXVII</td><td>15 Nov 2024</td></tr>
    <tr><td>Provinsi 2024</td><td>Tabel statistik BPS per provinsi</td><td>2024</td></tr>
    </tbody></table></section>
    <section class="note"><h2>Definisi singkat</h2>
    <p><strong>TPT</strong> (Tingkat Pengangguran Terbuka): persentase penganggur terhadap angkatan kerja. <strong>TPAK</strong>: persentase penduduk usia kerja yang masuk angkatan kerja. <strong>Garis kemiskinan</strong>: pengeluaran minimum per kapita per bulan untuk kebutuhan makanan dan bukan makanan. <strong>IPM</strong>: indeks gabungan kesehatan, pendidikan, dan standar hidup layak. <strong>Rasio gini</strong>: 0 berarti pembagian sempurna merata, 1 berarti satu orang menguasai semuanya.</p>
    <p>Situs ini bukan situs resmi BPS dan tidak berafiliasi dengannya. Angka ditampilkan apa adanya dari rilis yang dikutip; pembulatan mengikuti rilis aslinya.</p></section>`;
}

const VIEWS = { '': homeView, penduduk: pendudukView, ekonomi: ekonomiView, 'tenaga-kerja': kerjaView, kemiskinan: miskinView, sumber: sumberView };

// ---- pencarian: menyaring indikator dan fakta ----

function searchResults(q) {
  const needle = q.trim().toLowerCase();
  if (!needle) return '';
  const hits = [];
  KPIS.forEach((k) => { if ((k.label + ' ' + k.value + ' ' + k.sub).toLowerCase().includes(needle)) hits.push({ t: k.label, d: k.value + ' — ' + k.sub, href: k.href }); });
  Object.entries(FACTS).forEach(([page, facts]) => facts.forEach((f) => {
    if ((f.k + ' ' + f.v + ' ' + f.d).toLowerCase().includes(needle)) hits.push({ t: f.k, d: f.v + ' — ' + f.d, href: '#/' + (page === 'kerja' ? 'tenaga-kerja' : page === 'miskin' ? 'kemiskinan' : page) });
  }));
  PROVINCES.forEach((p) => { if (p.name.toLowerCase().includes(needle)) hits.push({ t: p.name, d: fmtNum(p.pop) + ' juta jiwa, 2024', href: '#/penduduk' }); });
  if (hits.length === 0) return `<p class="search-empty">Tidak ada angka yang cocok dengan “${esc(q)}”. Coba “penduduk”, “inflasi”, atau nama provinsi.</p>`;
  return `<ul class="search-hits">` + hits.slice(0, 10).map((h) =>
    `<li><a href="${h.href}"><strong>${esc(h.t)}</strong><span>${esc(h.d)}</span></a></li>`).join('') + `</ul>`;
}

// ---- router ----

function route() {
  const hash = location.hash.replace(/^#\/?/, '').split('?')[0];
  const page = PAGES.find((p) => p.route === hash) || PAGES[0];
  document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('active', a.dataset.route === page.route));
  if (page.route === 'penduduk' && searchInput.value) { /* pencarian tetap di beranda */ }
  app.innerHTML = (VIEWS[page.route] || homeView)();
  const table = document.getElementById('prov-table');
  if (table) wireSort(table);
  window.scrollTo(0, 0);
}

function wireSort(table) {
  const keys = ['rank', 'name', 'pop', 'share', 'density', 'island'];
  let dir = 1, lastKey = 'rank';
  table.querySelectorAll('th').forEach((th, i) => {
    th.addEventListener('click', () => {
      const key = keys[i];
      dir = key === lastKey ? -dir : 1;
      lastKey = key;
      const rows = [...table.tBodies[0].rows];
      const val = (r) => {
        const c = r.cells[i].textContent.replace(/[.%]/g, '').replace(',', '.');
        return isNaN(+c) ? c : +c;
      };
      rows.sort((a, b) => {
        const va = val(a), vb = val(b);
        return (va < vb ? -1 : va > vb ? 1 : 0) * dir;
      });
      rows.forEach((r) => table.tBodies[0].appendChild(r));
      table.querySelectorAll('th').forEach((h) => h.classList.remove('sorted'));
      th.classList.add('sorted');
    });
  });
}

export function init() {
  navEl.innerHTML = PAGES.map((p) => `<a href="#/${p.route}" data-route="${p.route}">${esc(p.nav)}</a>`).join('');
  searchInput.addEventListener('input', () => {
    const box = document.getElementById('search-results');
    const q = searchInput.value;
    if (!q.trim()) { box.innerHTML = ''; return; }
    box.innerHTML = `<div class="search-panel"><h2>Hasil untuk “${esc(q)}”</h2>${searchResults(q)}</div>`;
  });
  searchInput.addEventListener('keydown', (e) => { if (e.key === 'Escape') { searchInput.value = ''; document.getElementById('search-results').innerHTML = ''; } });
  window.addEventListener('hashchange', () => { document.getElementById('search-results').innerHTML = ''; route(); });
  route();
}
