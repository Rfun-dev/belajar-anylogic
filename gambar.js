// Menggambar layar AnyLogic sebagai SVG dari data singkat. W = jendela kerja, R = jendela run, D = dialog.
const PAL = {
  pml: ['Process Modeling Library', 'Source', 'Sink', 'Delay', 'Queue', 'SelectOutput', 'Hold', 'Split', 'Combine', 'MoveTo', 'ResourcePool', 'Seize', 'Release', 'Service', 'Enter', 'TimeMeasureStart', 'TimeMeasureEnd'],
  agen: ['Agent', 'Agent', 'Parameter', 'Event', 'Dynamic Event', 'Variable', 'Collection', 'Function', 'Table Function', 'Custom Distribution', 'Schedule', 'Port', 'Connector'],
  state: ['Statechart', 'Statechart Entry Point', 'State', 'Transition', 'Initial State Pointer', 'Branch', 'History State', 'Final State'],
  sd: ['System Dynamics', 'Stock', 'Flow', 'Dynamic Variable', 'Link', 'Parameter', 'Table Function', 'Loop', 'Shadow', 'Dimension'],
  ruang: ['Space Markup', 'Path', 'Rectangular Node', 'Polygonal Node', 'Point Node', 'Attractor', 'Pallet Rack', 'GIS Map', 'Network'],
  data: ['Analysis', 'Data Set', 'Statistics', 'Histogram Data', 'Output', 'Bar Chart', 'Stack Chart', 'Pie Chart', 'Plot', 'Time Plot', 'Histogram'],
  kontrol: ['Controls', 'Button', 'Check Box', 'Edit Box', 'Radio Buttons', 'Slider', 'Combo Box', 'List Box']
};
const W = (pal, hi, k, p, tree) => ({ jenis: 'w', pal, hi, k, p, tree }), R = (k, t) => ({ jenis: 'r', k, t }), D = (t, rows, btn) => ({ jenis: 'd', t, rows, btn });
const gambar = (() => {
  const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const B = '#2f6fd0', H = '#e8590c', T = '#1f2733', S = '#5d6777', L = '#c6ccd6';
  const t = (x, y, s, o = '') => `<text x="${x}" y="${y}" ${o}>${e(s)}</text>`;
  const r = (x, y, w, h, f, s = 'none', o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${s}" ${o}/>`;
  const c = (x, y, q, f, s = 'none', o = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" stroke="${s}" ${o}/>`;
  const p = (d, s = B, w = 2, o = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" ${o}/>`;
  const no = (x, y, n) => c(x, y, 10, H) + t(x, y + 4.5, n, 'text-anchor="middle" fill="#fff" font-weight="700" font-size="12"');
  // ikon blok, pusat (0,0)
  const ik = {
    source: c(0, 0, 13, '#fff', B, 'stroke-width="2"') + `<path d="M-4-6L6 0L-4 6z" fill="${B}"/>`,
    sink: c(0, 0, 13, '#fff', B, 'stroke-width="2"') + p('M-5-5L5 5M5-5L-5 5'),
    queue: r(-16, -11, 32, 22, '#fff', B, 'stroke-width="2"') + p('M-8-6V6M-1-6V6M6-6V6'),
    delay: r(-16, -11, 32, 22, '#fff', B, 'rx="11" stroke-width="2"') + c(0, 0, 6, '#fff', B, 'stroke-width="1.6"') + p('M0-3V0H3', B, 1.6),
    service: r(-16, -13, 32, 26, '#fff', B, 'stroke-width="2"') + p('M-10-7V1M-5-7V1', B, 2) + c(5, -3, 5, '#fff', B, 'stroke-width="1.6"') + p('M-10 7H10', B, 2),
    selectOutput: `<path d="M0-14L14 0L0 14L-14 0z" fill="#fff" stroke="${B}" stroke-width="2"/>` + p('M-5 0H4M1-3L4 0L1 3', B, 1.6),
    seize: r(-16, -11, 32, 22, '#fff', B, 'stroke-width="2"') + p('M-7-5V5M-1-5V5') + `<path d="M4-5L12 0L4 5z" fill="${B}"/>`,
    release: r(-16, -11, 32, 22, '#fff', B, 'stroke-width="2"') + p('M8 0H-7M-2-5L-7 0L-2 5'),
    moveTo: r(-16, -11, 32, 22, '#fff', B, 'rx="4" stroke-width="2"') + p('M-9 4C-4-8 4-8 8 1M8 1L4-1M8 1L9-4', B, 1.8),
    enter: c(0, 0, 13, '#fff', B, 'stroke-width="2"') + p('M-7 0H5M0-5L5 0L0 5'),
    tms: r(-13, -13, 26, 26, '#fff', B, 'stroke-width="2"') + c(0, 1, 7, '#fff', B, 'stroke-width="1.6"') + p('M0-3V1H3M-2-9H2', B, 1.6),
    pool: c(-6, -5, 4, B) + c(6, -5, 4, B) + `<path d="M-13 9c0-12 14-12 14 0zM-1 9c0-12 14-12 14 0z" fill="${B}"/>`
  }; ik.tme = ik.tms;
  const kecil = {
    param: c(0, 0, 7, '#fff', B, 'stroke-width="2"') + `<path d="M0-7A7 7 0 0 1 0 7z" fill="${B}"/>`, var: c(0, 0, 7, '#f6b73c', '#b97a08', 'stroke-width="1.5"') + p('M-3-3L3 3M3-3L-3 3', '#7a5000', 1.6),
    fn: c(0, 0, 8, '#3b8f5a') + t(0, 4, 'F', 'text-anchor="middle" fill="#fff" font-size="11" font-weight="700"'), ev: p('M2-9L-4 1H3L-2 9', '#d9480f', 2.4), stat: r(-7, -7, 14, 14, '#fff', B, 'stroke-width="1.6"') + p('M-4 4V0M0 4V-4M4 4V-2', B, 2),
    jadwal: r(-7, -7, 14, 14, '#fff', B, 'stroke-width="1.6"') + p('M-7-2H7M-2-7V7', B, 1.4), dist: p('M-8 6C-3 6-3-7 0-7S3 6 8 6', B, 2), agen: c(0, -4, 4, B) + `<path d="M-7 8c0-11 14-11 14 0z" fill="${B}"/>`, db: r(-7, -6, 14, 12, '#fff', '#7a5cc0', 'stroke-width="1.6"') + p('M-7-2H7M-7 2H7', '#7a5cc0', 1.3), dyn: c(0, 0, 7, '#fff', B, 'stroke-width="2"'), exp: `<path d="M-5-7L7 0L-5 7z" fill="#3b8f5a"/>`
  };
  const deret = (d, x, y, w, h, m) => d.map((v, i) => `${i ? 'L' : 'M'}${(x + i / (d.length - 1) * w).toFixed(1)} ${(y + h - v / m * h).toFixed(1)}`).join('');
  const WR = ['#2f6fd0', '#e0452a', '#3b8f5a', '#8a5bd1'];
  const el = {
    // f: 'nama:tipe>nama>…'
    f([, y, s, x0 = 34, x1 = 406, lbl = {}]) {
      const a = s.split('>').map(q => { const [n, ty] = q.split(':'); return [n, ty || n]; }), g = a.length > 1 ? (x1 - x0) / (a.length - 1) : 0;
      return p(`M${x0} ${y}H${x1}`, '#7d8796', 1.6) + a.map(([n, ty], i) => { const x = x0 + i * g; return `<g transform="translate(${x} ${y})">${ik[ty]}${i ? r(-19, -3, 5, 6, '#fff', T) : ''}${i < a.length - 1 ? r(14, -3, 5, 6, '#fff', T) : ''}</g>` + t(x, y - 21 - (g < 70 && i % 2 ? 13 : 0), n, 'text-anchor="middle" font-size="11.5"') + (lbl[n] != null ? t(x, y + 29, lbl[n], `text-anchor="middle" font-size="12" font-weight="700" fill="${H}"`) : ''); }).join('');
    },
    c: ([, x1, y1, x2, y2]) => p(`M${x1} ${y1}V${y2}H${x2}`, '#7d8796', 1.6),
    b: ([, x, y, ty, n, l]) => `<g transform="translate(${x} ${y})">${ik[ty]}</g>` + t(x, y + 26, n, 'text-anchor="middle" font-size="11.5"') + (l != null ? t(x + 20, y + 4, l, `font-size="12" font-weight="700" fill="${H}"`) : ''),
    i: ([, x, y, ty, n]) => `<g transform="translate(${x} ${y})">${kecil[ty]}</g>` + t(x + 13, y + 4, n, 'font-size="12"'),
    st: ([, x, y, w, n, isi]) => r(x, y, w, isi ? 62 : 36, '#fff8dc', '#a08a2c', 'rx="9" stroke-width="1.6"') + t(x + w / 2, y + 22, n, 'text-anchor="middle" font-size="12.5" font-weight="700"') + (isi ? p(`M${x + 14} ${y + 40}H${x + w - 14}M${x + w - 19} ${y + 36}l5 4l-5 4`, T, 1.4) + t(x + w / 2, y + 55, isi, 'text-anchor="middle" font-size="10.5"') : ''),
    en: ([, x, y, n]) => c(x, y, 4, T) + p(`M${x} ${y}V${y + 24}M${x - 4} ${y + 19}l4 5l4-5`, T, 1.5) + t(x + 9, y + 3, n || 'statechart', 'font-size="11.5"'),
    tr: ([, x1, y1, x2, y2, n, ic]) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, a = Math.atan2(y2 - y1, x2 - x1), q = (d) => `L${(x2 - 8 * Math.cos(a + d)).toFixed(1)} ${(y2 - 8 * Math.sin(a + d)).toFixed(1)}M${x2} ${y2}`; return p(`M${x1} ${y1}L${x2} ${y2}${q(.45)}${q(-.45)}`, T, 1.5) + c(mx, my, 7, '#fff', T, 'stroke-width="1.3"') + ({ waktu: p(`M${mx} ${my - 4}V${my}H${mx + 3}`, T, 1.3), rate: t(mx, my + 3.5, 'λ', 'text-anchor="middle" font-size="10"'), pesan: p(`M${mx - 4} ${my - 2.5}h8v5h-8zl4 3l4-3`, T, 1), syarat: t(mx, my + 4, '?', 'text-anchor="middle" font-size="11"') }[ic] || '') + (Math.abs(y2 - y1) < 10 ? t(mx, my + 21, n || '', 'text-anchor="middle" font-size="11.5"') : t(mx + 12, my + 4, n || '', 'font-size="11.5"')); },
    sk: ([, x, y, n, v]) => r(x, y, 62, 34, '#dcebff', B, 'stroke-width="1.8"') + t(x + 31, y + 50, n, 'text-anchor="middle" font-size="11.5"') + (v != null ? t(x + 31, y + 22, v, 'text-anchor="middle" font-size="13" font-weight="700"') : ''),
    fl: ([, x1, x2, y, n]) => p(`M${x1} ${y - 3}H${x2 - 6}M${x1} ${y + 3}H${x2 - 6}M${x2 - 9} ${y - 8}L${x2} ${y}L${x2 - 9} ${y + 8}`, B, 1.4) + `<path d="M${(x1 + x2) / 2 - 8} ${y - 8}L${(x1 + x2) / 2 + 8} ${y + 8}V${y - 8}L${(x1 + x2) / 2 - 8} ${y + 8}z" fill="#fff" stroke="${B}" stroke-width="1.6"/>` + t((x1 + x2) / 2, y - 14, n, 'text-anchor="middle" font-size="11.5"'),
    aw: ([, x, y, n]) => p(`M${x - 9} ${y + 4}a7 7 0 0 1 4-11a8 8 0 0 1 14 2a6 6 0 0 1 0 11z`, B, 1.6),
    ln: ([, x1, y1, x2, y2]) => { const a = Math.atan2(y2 - y1, x2 - x1); return p(`M${x1} ${y1}L${x2} ${y2}M${x2} ${y2}l${(-8 * Math.cos(a - .4)).toFixed(1)} ${(-8 * Math.sin(a - .4)).toFixed(1)}M${x2} ${y2}l${(-8 * Math.cos(a + .4)).toFixed(1)} ${(-8 * Math.sin(a + .4)).toFixed(1)}`, '#4d8fe0', 1.3); },
    pl: ([, x, y, w, h, n, ds, ls = [], ket = '']) => { const m = Math.max(...ds.flat(), 1e-9) * 1.08; return r(x, y, w, h, '#fff', L) + t(x + 8, y + 16, n, 'font-size="12" font-weight="700"') + p(`M${x + 34} ${y + 24}V${y + h - 34}H${x + w - 10}`, S, 1) + t(x + 30, y + 32, m > 20 ? Math.round(m / 1.08) : (m / 1.08).toFixed(1), 'text-anchor="end" font-size="10"') + t(x + 30, y + h - 32, '0', 'text-anchor="end" font-size="10"') + t(x + w - 10, y + h - 22, ket, 'text-anchor="end" font-size="10"') + ds.map((d, i) => p(deret(d, x + 34, y + 24, w - 44, h - 58, m), WR[i], 2)).join('') + ls.map((l, i) => c(x + 16 + i * ((w - 10) / ls.length), y + h - 9, 4, WR[i]) + t(x + 24 + i * ((w - 10) / ls.length), y + h - 5, l, 'font-size="11"')).join(''); },
    ba: ([, x, y, w, h, n, ds]) => { const m = Math.max(...ds.map(d => d[1])), g = (w - 16) / ds.length; return r(x, y, w, h, '#fff', L) + t(x + 8, y + 16, n, 'font-size="12" font-weight="700"') + ds.map(([l, v, s], i) => { const q = v / m * (h - 66); return r(x + 8 + i * g + g * .18, y + h - 22 - q, g * .64, q, B) + t(x + 8 + i * g + g / 2, y + h - 8, l, 'text-anchor="middle" font-size="10.5"') + t(x + 8 + i * g + g / 2, y + h - 26 - q, s ?? v, 'text-anchor="middle" font-size="11" font-weight="700"'); }).join(''); },
    nd: ([, x, y, w, h, n, f = '#e8f1e4']) => r(x, y, w, h, f, '#6f9a5c', 'stroke-dasharray="5 3" stroke-width="1.5"') + t(x + 6, y + 15, n, 'font-size="12"'),
    pt: ([, d]) => p(d, '#8a94a5', 5, 'stroke-linecap="round" opacity=".6"') + p(d, '#fff', 1.4, 'stroke-dasharray="6 5"'),
    dt: ([, a, f = '#e0452a', q = 6]) => a.map(([x, y]) => c(x, y, q, f, '#fff')).join(''),
    fk: ([, x, y]) => r(x, y - 7, 18, 12, '#f0a500', '#7a5200') + p(`M${x + 18} ${y + 4}H${x + 30}`, T, 2.5) + c(x + 4, y + 7, 3, T) + c(x + 14, y + 7, 3, T),
    sl: ([, x, y, n, v, w = 130]) => t(x, y - 9, n, 'font-size="12"') + p(`M${x} ${y}H${x + w}`, S, 3) + c(x + w * .55, y, 7, '#fff', B, 'stroke-width="2"') + t(x + w + 12, y + 4, v, 'font-size="12" font-weight="700"'),
    tx: ([, x, y, s, z = 12.5, b]) => t(x, y, s, `font-size="${z}" ${b ? 'font-weight="700"' : ''}`),
    tb: ([, x, y, w, rows]) => rows.map((q, i) => r(x, y + i * 22, w, 22, i ? '#fff' : '#e6ebf3', L) + q.map((v, j) => t(x + 7 + j * (w / q.length), y + i * 22 + 15, v, `font-size="11.5" ${i ? '' : 'font-weight="700"'}`)).join('')).join('')
  };
  const kanvas = k => k.map(a => typeof a[0] === 'number' ? no(...a) : el[a[0]](a)).join('');
  const STN = { 'per minute': '/ minute', 'per hour': '/ hour', 'per day': '/ day', 'meters per second': 'm/s' };
  const lipat = (v, n) => String(v).split('\n').flatMap(s => { const o = []; while (s.length > n) { let i = s.lastIndexOf(' ', n); if (i < 6) i = n; o.push(s.slice(0, i)); s = '  ' + s.slice(i).trim(); } return [...o, s]; }).join('\n');
  const tinggi = q => q[1] === undefined ? 26 : typeof q[1] === 'boolean' ? 25 : 29 + String(q[1]).split('\n').length * 15;
  const baris = (rows, x, y, w, lim = 1e9) => { let o = ''; const L0 = Math.floor((w - 12) / 7);
    rows = rows.map(([l, v, s]) => { s = STN[s] || s; return [l, typeof v === 'string' ? lipat(v, s ? L0 - Math.ceil(s.length * .86) - 3 : L0) : v, s]; });
    if (y + rows.reduce((a, q) => a + tinggi(q), 0) > lim) rows = rows.filter(q => q[0][0] === '*' || q[1] === undefined);
    for (const [l0, v, sat] of rows) {
    if (y + tinggi([l0, v]) > lim) { o += t(x + 2, y + 10, 'Pengaturan lain ada di daftar bawah', `font-size="11" fill="${S}"`); break; }
    const hi = l0[0] === '*', l = hi ? l0.slice(1) : l0;
    if (v === undefined) { o += r(x, y, w, 20, '#e6ebf3') + `<path d="M${x + 7} ${y + 7}h8l-4 6z" fill="${S}"/>` + t(x + 20, y + 14, l, 'font-size="12" font-weight="700"'); y += 26; continue; }
    const z = sat ? 14 + sat.length * 6 : 0, ln = String(v).split('\n'), h = v === true || v === false ? 18 : 6 + ln.length * 15;
    if (typeof v === 'boolean') { o += r(x + 3, y + 2, 13, 13, '#fff', S) + (v ? p(`M${x + 6} ${y + 8}l3 4l5-8`, B, 2) : '') + t(x + 22, y + 13, l, 'font-size="12"'); if (hi) o += r(x - 1, y - 2, w + 2, 21, 'none', H, 'rx="3" stroke-width="2"'); y += 25; continue; }
    o += t(x + 2, y + 10, l, `font-size="11.5" fill="${S}"`) + r(x, y + 15, w - (sat ? z + 4 : 0), h, '#fff', L) + ln.map((s, i) => t(x + 6, y + 30 + i * 15, s.replace(/^ +/, q => '\u00a0'.repeat(q.length)), 'font-size="11.5" class="m"')).join('');
    if (sat) o += r(x + w - z, y + 15, z, h, '#f4f6f9', L) + t(x + w - z + 6, y + 30, sat, 'font-size="11.5"');
    if (hi) o += r(x - 3, y + 13, w + 6, h + 4, 'none', H, 'rx="4" stroke-width="2.4"');
    y += h + 23;
  } return o; };
  const bungkus = (h, isi, alt) => `<svg viewBox="0 0 880 ${h}" role="img" aria-label="${e(alt || 'Ilustrasi layar AnyLogic')}" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif" fill="${T}">${isi}</svg>`;
  function jendela(g) {
    let o = r(0, 0, 880, 480, '#f0f2f5', '#9aa3b1') + r(0, 0, 880, 24, '#fff');
    ['File', 'Edit', 'View', 'Draw', 'Model', 'Tools', 'Help'].forEach((m, i) => o += t(12 + i * 46, 16, m, 'font-size="12"'));
    o += r(0, 24, 880, 30, '#e9ecf1') + r(10, 31, 14, 16, '#fff', S) + p('M34 34h6l2 3h8v10h-16z', '#b97a08', 1.5) + r(60, 32, 14, 14, '#fff', B, 'stroke-width="1.6"') + `<path d="M96 32l12 7l-12 7z" fill="#3b8f5a"/>` + r(120, 33, 12, 12, '#c0392b') + p('M146 39h14M153 32v14', S, 1.8);
    // kiri
    o += r(6, 60, 176, 414, '#fff', L) + r(6, 60, 176, 24, '#e6ebf3') + r(g.pal ? 78 : 8, 62, 70, 22, '#fff') + t(18, 77, 'Projects', 'font-size="12"') + t(88, 77, 'Palette', 'font-size="12"');
    if (g.pal) {
      const a = PAL[g.pal]; o += r(12, 92, 164, 22, '#dbe7fb') + t(18, 107, a[0], 'font-size="12" font-weight="700"');
      a.slice(1).forEach((n, i) => { const y = 121 + i * 20; if (n === g.hi) o += r(12, y - 1, 164, 21, '#fff1e6', H, 'stroke-width="2.2" rx="3"'); o += r(19, y + 5, 11, 11, '#fff', B, 'rx="2" stroke-width="1.5"') + t(37, y + 15, n, 'font-size="12"'); if (n === g.hi) o += no(166, y + 10.5, 1); });
    } else (g.tree || ['Model', '  Main', '  Simulation: Main', '  Database']).forEach((n, i) => { const y = 108 + i * 23, hi = n[0] === '*', s = hi ? n.slice(1) : n, d = s.length - s.trimStart().length; if (hi) o += r(12, y - 15, 164, 21, '#fff1e6', H, 'stroke-width="2.2" rx="3"'); o += `<g transform="translate(${26 + d * 7} ${y - 4}) scale(.8)">${/Database|^ {4}/.test(s) ? kecil.db : /Simulation|Variasi|Optimasi|Monte/.test(s) ? kecil.exp : d ? kecil.agen : r(-7, -6, 14, 12, '#f6d48a', '#b97a08')}</g>` + t(37 + d * 7, y, s.trim(), 'font-size="12"'); });
    // tengah
    o += r(188, 60, 442, 414, '#fff', L) + r(188, 60, 442, 24, '#e6ebf3') + r(190, 62, 84, 22, '#fff') + t(200, 77, g.p?.tab || 'Main', 'font-size="12" font-weight="700"');
    let grid = ''; for (let x = 208; x < 630; x += 20) grid += `M${x} 84V444`; for (let y = 104; y < 444; y += 20) grid += `M188 ${y}H630`;
    o += p(grid, '#eef1f5', 1) + p('M188 446H630', L, 1) + t(198, 464, 'Problems', 'font-size="12"') + t(262, 464, 'Console', 'font-size="12"') + (g.p?.err ? r(320, 449, 306, 22, '#fdecea', '#c0392b') + t(327, 464, g.p.err, 'font-size="11" fill="#a02214"') : '');
    o += `<g transform="translate(189 84)">${kanvas(g.k || [])}</g>`;
    // kanan
    o += r(636, 60, 238, 414, '#fff', L) + r(636, 60, 238, 24, '#e6ebf3') + r(638, 62, 80, 22, '#fff') + t(648, 77, 'Properties', 'font-size="12"');
    if (g.p) o += t(646, 104, g.p.t, 'font-size="12.5" font-weight="700"') + baris(g.p.r, 646, 114, 218, 470);
    else o += t(646, 110, 'Belum ada elemen yang dipilih', `font-size="12" fill="${S}"`);
    (g.no || []).forEach(a => o += no(...a));
    return bungkus(480, o, `Jendela AnyLogic${g.hi ? ', elemen ' + g.hi + ' di palette' : ''}${g.p ? ', properti ' + g.p.t : ''}`);
  }
  const lari = g => g.t === 'Hasil teori' ? bungkus(380, r(0, 0, 880, 380, '#fff') + kanvas(g.k), 'Grafik hasil teori') : bungkus(440, r(0, 0, 880, 440, '#fff', '#9aa3b1') + r(0, 0, 880, 26, '#2b3340') + t(12, 18, 'Simulation: jendela run', 'font-size="12.5" fill="#fff"') + `<g transform="translate(0 26)">${kanvas(g.k)}</g>` + r(0, 404, 880, 36, '#2b3340') + `<path d="M18 413l14 9l-14 9z" fill="#7ddf9b"/>` + r(46, 414, 5, 16, '#fff') + r(55, 414, 5, 16, '#fff') + r(76, 415, 14, 14, '#ff8b73') + t(110, 427, g.t || 'Time: 480.00', 'font-size="13" fill="#fff"') + t(760, 427, 'Virtual time', 'font-size="12.5" fill="#cfd6e2"'), 'Jendela run AnyLogic');
  const dialog = g => { let h = 100 + g.rows.reduce((a, q) => a + (q[1] === undefined ? 26 : typeof q[1] === 'boolean' ? 25 : 29 + String(q[1]).split('\n').length * 15), 0) + 50; return bungkus(h, r(0, 0, 880, h, '#dfe3ea') + r(190, 24, 500, h - 48, '#fff', '#8b94a3') + r(190, 24, 500, 28, '#e6ebf3') + t(204, 43, g.t, 'font-size="13" font-weight="700"') + baris(g.rows, 214, 70, 452) + r(570, h - 62, 96, 28, B) + t(618, h - 43, g.btn || 'Finish', 'text-anchor="middle" fill="#fff" font-size="13"') + r(464, h - 62, 96, 28, '#fff', L) + t(512, h - 43, 'Cancel', 'text-anchor="middle" font-size="13"'), 'Dialog ' + g.t); };
  return g => g.jenis === 'w' ? jendela(g) : g.jenis === 'r' ? lari(g) : dialog(g);
})();
