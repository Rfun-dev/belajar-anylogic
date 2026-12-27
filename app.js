{
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const polos = h => { const d = new DOMParser().parseFromString(h, 'text/html'); return d.body.textContent; };
const KEY = 'bengkel-anylogic-v1';

// ---------- daftar halaman ----------
const HAL = [], GRUP = [];
const tambah = (g, id, label, jenis, x) => { const h = { id, label, jenis, g, ...x }; HAL.push(h); g.hal.push(h); };
{ const g = { j: siap.j, hal: [] }; GRUP.push(g); siap.isi.forEach((s, i) => tambah(g, 'persiapan-' + (i + 1), s.j, 'baca', { bab: s.bab, asal: 'Persiapan' })); }
MODUL.forEach((m, i) => {
  const n = i + 1, I = ISI[m.id], g = { j: `${n}. ${m.j}`, m, hal: [] }; GRUP.push(g);
  SB[m.id].forEach((b, k) => tambah(g, `modul-${n}-materi${k ? '-' + (k + 1) : ''}`, `${n}.${k + 1} ${b.j}`, 'baca', { bab: b.bab, sb: b, m, asal: `Modul ${n} · Materi ${k + 1} dari ${SB[m.id].length}`, judul: b.j, buka: b.buka }));
  tambah(g, `modul-${n}-latihan`, 'Latihan: ' + I.lat[0].toLowerCase(), 'latihan', { m, I, asal: `Modul ${n} · Latihan`, judul: I.lat[0] });
  tambah(g, `modul-${n}-kuis`, 'Kuis', 'kuis', { m, asal: `Modul ${n} · Kuis`, judul: 'Kuis: ' + m.j });
  tambah(g, `modul-${n}-praktik`, 'Praktik: ' + I.pr.j.replace('Proyek: ', '').toLowerCase().replace('igd', 'IGD'), 'praktik', { m, I, asal: `Modul ${n} · Praktik`, judul: I.pr.j });
});

// ---------- progres: browser dulu, lalu database pribadi ----------
const kosong = () => ({ selesai: {}, jwb: {}, langkah: {}, ukur: {} });
let S = kosong();
try { S = Object.assign(kosong(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch {}
let doc = null, siapDb = false, timer = 0, sibuk = false, lagi = false;
function simpan() {
  S.t = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
  if (siapDb) { clearTimeout(timer); timer = setTimeout(kirim, 1200); }
}
async function kirim() {
  if (sibuk) { lagi = true; return; }
  sibuk = true;
  try { await doc.set(JSON.parse(JSON.stringify(S))); } catch {}
  sibuk = false;
  if (lagi) { lagi = false; kirim(); }
}
async function hubungkan() {
  if (!window.claude?.use) return;
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!db || !user) return;
    doc = db.doc('data/users/' + (await user.id()) + '/progres');
    const s = await doc.get();
    if (s.metadata?.fromCache) return;
    const d = s.exists ? JSON.parse(JSON.stringify(s.data())) : null;
    if (d) {
      const [lama, baru] = (d.t || 0) > (S.t || 0) ? [S, d] : [d, S], g = { ...lama, ...baru };
      for (const k of ['selesai', 'jwb', 'langkah', 'ukur']) g[k] = { ...(lama[k] || {}), ...(baru[k] || {}) };
      const ubah = JSON.stringify(g.selesai) !== JSON.stringify(S.selesai); S = g;
      if (ubah) { sisi(); if (!kini) tampil(); }
    }
    siapDb = true; simpan();
  } catch {}
}

// ---------- kerangka ----------
let kini = null;
const beres = h => !!S.selesai[h.id];
function sisi() {
  $('sisi').innerHTML = GRUP.map(g => `<details ${g.hal.includes(kini) || (!kini && g.hal.includes(berikut())) ? 'open' : ''}><summary>${g.j}<span>${g.hal.filter(beres).length} dari ${g.hal.length} selesai</span></summary>${g.hal.map(h => `<a href="#${h.id}" class="${beres(h) ? 'ok' : ''}" ${h === kini ? 'aria-current="page"' : ''}>${h.label}</a>`).join('')}</details>`).join('');
  const p = Math.round(HAL.filter(beres).length / HAL.length * 100); $('bar').style.width = p + '%'; $('pct').textContent = p + '%';
}
const berikut = () => HAL.find(h => !beres(h)) || HAL[0];
const laci = b => { $('sisi').classList.toggle('buka', b); $('tirai').hidden = !b; $('buka').setAttribute('aria-expanded', b); };
$('buka').onclick = () => laci(!$('sisi').classList.contains('buka')); $('tirai').onclick = () => laci(false);
$('sisi').onclick = e => { if (e.target.closest('a')) laci(false); };

const G = g => `<button class="gb" type="button" aria-label="Perbesar gambar">${gambar(g)}</button>`;
const KET = '<p class="ket">Gambar adalah ilustrasi layar AnyLogic 8.9. Kotak dan nomor oranye menandai yang perlu Anda klik atau isi. Klik gambar untuk memperbesar.</p>';
const kepala = (h, buka) => `<div class="bagian"><p class="asal ${h.jenis === 'praktik' ? 'pr' : ''}">${h.asal}</p><h1>${h.judul || h.label}</h1>${buka ? `<p class="buka1">${buka}</p>` : ''}</div>`;
const nar = h => NAR[h.m.id][h.jenis === 'praktik' ? 'pr' : 'lat'];
const para = a => a.map(x => `<p>${x}</p>`).join('');
const isian = l => (l.s || []).flatMap(e => e.r);
const teksLangkah = l => polos(l.t) + ' ' + (l.g?.hi ? 'hi:' + l.g.hi + ' ' : '') + isian(l).filter(x => typeof x[1] === 'string').map(x => x[1]).join(' ');
const kamus = a => { const pakai = new Set(); return a.map(l => { const t = teksLangkah(l); return KAMUS.filter(k => !pakai.has(k) && k[0].test(t) && pakai.add(k)); }); };
const tujuan = h => { const n = nar(h); return `<section class="bagian"><h2>Business problem</h2>${para(n.tuj)}</section><section class="bagian"><h2>Objective</h2><p>${n.obj}</p></section><section class="bagian"><h2>Key performance indicator (KPI)</h2><dl class="arti">${n.ukur.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>`; };
const sebab = h => `<section class="bagian"><h2>Analisis hasil</h2>${para(nar(h).al)}</section><section class="kotak"><h2>Implikasi manajerial</h2><p>${nar(h).man}</p></section>`;
const KODE = v => /[;\n]|\w\(.*\)|==|[<>?]/.test(v) && !/^[<>]=$/.test(v);
const atur = e => `<div class="atur"><h3>${e.t}</h3><dl>${e.r.map(([l, v, u, y]) => {
  const n = l.replace('*', '');
  if (v === undefined) return `<div class="buka"><dt>Bagian ${n}</dt></div>`;
  const isi = v === true ? '<b>centang</b>' : v === false ? '<b>tidak dicentang</b>' : v === '' ? '' : v.includes('\n') || v.length > 52 ? `<pre><code>${esc(v)}</code></pre><button type="button" class="t sk">Salin kode</button>` : `<code>${esc(v)}</code>`;
  return `<div><dt>${esc(n)}${l[0] === '*' ? '' : '<small>nilai default</small>'}</dt><dd>${isi}${u ? ` <span>${u}</span>` : ''}${y ? `<p>${y}</p>` : ''}</dd></div>`; }).join('')}</dl></div>`;
const langkah = (h, a) => { const F = kamus(a), C = S.langkah['b:' + h.id] || []; return a.map((l, i) => `<section class="lk"><div><span class="no">${i + 1}</span><h2>${l.j}</h2></div><p>${l.t}</p>${l.g ? G(l.g) : ''}${l.b ? `<div class="scroll"><table><tr><th>Block</th><th>Name</th><th>Fungsi</th></tr>${l.b.map(x => `<tr><td>${x[0]}</td><td><code>${x[1]}</code></td><td>${x[2]}</td></tr>`).join('')}</table></div>` : ''}${(l.s || []).map(atur).join('')}${l.y ? `<div class="kenapa"><h3>Rationale</h3><p>${l.y}</p></div>` : ''}${F[i].length ? `<details class="sl fungsi"><summary>Referensi function dan block</summary><dl>${F[i].map(k => `<div><dt><code>${esc(k[1])}</code></dt><dd>${k[2]} <span>${k[3]}</span></dd></div>`).join('')}</dl></details>` : ''}<label><input type="checkbox" id="${h.id}-${i}" data-l="${i}" ${C[i] ? 'checked' : ''}>Langkah selesai</label></section>`).join(''); };
const tut = h => TUT[h.m.id][h.jenis === 'praktik' ? 'pr' : 'lat'];
const baca = h => `<section class="bagian"><h2>Interpretasi chart</h2><p>Bandingkan pola pada chart Anda dengan tabel berikut.</p><div class="scroll"><table><tr><th>Pola pada chart</th><th>Interpretasi</th></tr>${BACA[h.m.id][h.jenis === 'praktik' ? 'pr' : 'lat'].map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('')}</table></div></section>`;
const BLOK = /^<(p|ul|ol|div|pre)\b/;
const RUPA = {
  baca: h => kepala(h, h.buka) + (h.bab.some(b => b.slice(2).some(g => g.jenis === 'w')) ? KET : '') + h.bab.map(([j, t, ...fs]) => `<section class="bagian"><h2>${j}</h2>${BLOK.test(t) ? t : `<p>${t}</p>`.replace(/<p><\/p>/g, '')}${fs.map(G).join('')}</section>`).join('') + (h.sb?.kode && h.m.code ? `<section class="bagian"><h2>Contoh kode</h2><pre><code>${esc(h.m.code)}</code></pre><div><button class="b" id="salin">Salin kode</button></div></section>` : '') + (h.sb ? `<section class="kotak"><h2>Key takeaways</h2><ul>${h.sb.ingat.map(x => `<li>${x}</li>`).join('')}</ul></section><section class="bagian"><h2>Review questions</h2><p>Tentukan jawaban Anda, lalu buka pembahasannya.</p><div>${h.sb.cek.map(([q, a]) => `<details class="sl"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>` : ''),
  latihan: h => { const m = h.m, u = S.ukur[m.id]; return kepala(h, h.I.lat[1]) + tujuan(h) + KET + langkah(h, tut(h)) + baca(h) + `<section class="kotak"><h2>Verifikasi output</h2><label for="uk">${m.c.l} (${m.c.s})</label><div class="ukur"><input type="text" inputmode="decimal" id="uk" value="${u ? esc(u.v) : ''}"><button class="b p" id="ukb">Periksa</button></div><div id="uko" aria-live="polite">${u ? hasil(m, u.v) : ''}</div></section>${sebab(h)}<section class="bagian"><h2>Troubleshooting</h2><p>Terapkan perubahan berikut pada model, amati gejalanya, lalu tentukan root cause sebelum membuka pembahasan.</p><div>${m.r.map(r => `<details class="sl"><summary>${r.a}</summary><p><b>Gejala.</b> ${r.g}</p><p><b>Root cause.</b> ${r.s}</p><p><b>Corrective action.</b> ${r.x}</p></details>`).join('')}</div></section>`; },
  kuis: h => { const q = [h.m.p, ...h.m.q], k = i => h.id + '-' + i; return kepala(h, `${q.length} pertanyaan. Setiap jawaban langsung dijelaskan.`) + q.map((s, i) => `<section class="soal" data-k="${k(i)}" data-i="${i}"><h3>${i + 1}. ${esc(s.q)}</h3>${soal(s, S.jwb[k(i)])}</section>`).join('') + `<section class="kotak" id="skor" aria-live="polite"></section>`; },
  praktik: h => { const p = h.I.pr; return kepala(h) + `<section class="kotak pr"><h2>Case overview</h2><p>${p.s}</p><dl class="data">${p.d.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>` + tujuan(h) + KET + `<div class="pr" style="display:grid;gap:26px">${langkah(h, tut(h))}</div>${baca(h)}<section class="kotak ya"><h2>Expected result</h2><p>${p.h}</p></section>${sebab(h)}<section class="kotak"><h2>Analisis lanjutan</h2><p>${p.x}</p><div><button class="b" id="bahas">Bahas dengan tutor</button></div></section>`; }
};
const soal = (s, p) => `<div class="ops">${s.o.map((o, i) => `<button type="button" data-o="${i}" ${p != null ? 'disabled' : ''} class="${p == null ? '' : i === s.b ? 'ya' : i === p ? 'no2' : ''}">${esc(o[0])}</button>`).join('')}</div>${p == null ? '' : `<div class="kotak ${p === s.b ? 'ya' : 'no2'}"><p>${p === s.b ? '' : '<b>Belum tepat.</b> '}${esc(s.o[p][1])}</p>${p === s.b ? '' : `<p><b>Jawaban yang benar: ${esc(s.o[s.b][0])}.</b> ${esc(s.o[s.b][1].replace(/^Benar[.,] ?/, ''))}</p>`}</div>`}`;
const angka = v => { v = String(v).replace(/[%\s]/g, ''); if (v.includes(',')) v = v.replace(/\./g, '').replace(',', '.'); return parseFloat(v); };
const nilai = (m, v) => { const x = angka(v); return isNaN(x) ? null : x < m.c.lo ? -1 : x > m.c.hi ? 1 : 0; };
const hasil = (m, v) => { const r = nilai(m, v); return `<div class="kotak ${r === 0 ? 'ya' : 'no2'}">${r === null ? 'Tulis satu angka saja, misalnya 3,2.' : esc(r < 0 ? m.c.kecil : r > 0 ? m.c.besar : m.c.ok)}</div>`; };

function muka() {
  const b = berikut(), n = HAL.filter(beres).length;
  $('isi').innerHTML = `<article><section class="muka"><h1>AnyLogic untuk manajemen sistem</h1><p class="buka1">12 modul simulasi untuk capacity analysis, process improvement, dan pengambilan keputusan. Setiap modul berisi materi, latihan, kuis, dan satu studi kasus.</p><div><a class="b p" href="#${b.id}">${n ? 'Lanjutkan: ' + b.label : 'Mulai belajar'}</a></div>${G(siap.isi[1].bab[0][2])}</section>${FASE.map((f, k) => `<section class="bagian"><h2>${f.n}</h2><p class="redup">${f.d}</p><ul class="mod" style="display:block;padding:0">${MODUL.map((m, i) => m.f !== k ? '' : `<li><a href="#modul-${i + 1}-materi"><b>${i + 1}</b><div><h3>${m.j}</h3><p>${m.t}</p><p>${ISI[m.id].pr.j}</p></div><span>${GRUP[i + 1].hal.filter(beres).length}/${GRUP[i + 1].hal.length}</span></a></li>`).join('')}</ul></section>`).join('')}</article>`;
}
function tampil() {
  const h = HAL.find(x => x.id === location.hash.slice(1)); kini = h || null; sisi();
  const i = HAL.indexOf(h);
  if (!h) muka(); else { $('isi').innerHTML = `<article>${RUPA[h.jenis](h)}</article>`; pasang(h); }
  $('judul').textContent = h ? h.label : ''; $('mundur').hidden = !h; $('mundur').href = i > 0 ? '#' + HAL[i - 1].id : '#kelas';
  $('lanjut').textContent = !h ? (HAL.some(beres) ? 'Lanjutkan' : 'Mulai belajar') : i === HAL.length - 1 ? 'Selesaikan kelas' : 'Selanjutnya';
  $('isi').scrollTop = 0; $('sisi').querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' }); gambarSaran();
}
$('lanjut').onclick = () => { if (!kini) { location.hash = berikut().id; return; } S.selesai[kini.id] = Date.now(); simpan(); const n = HAL[HAL.indexOf(kini) + 1]; location.hash = n ? n.id : 'kelas'; };
function pasang(h) {
  const m = h.m;
  if ($('salin')) $('salin').onclick = async () => { try { await navigator.clipboard.writeText(m.code); $('salin').textContent = 'Tersalin'; } catch { $('salin').textContent = 'Blok teksnya lalu Ctrl+C'; } };
  if ($('ukb')) { const p = () => { const v = $('uk').value.trim(); if (!v) return; S.ukur[m.id] = { v, ok: nilai(m, v) === 0 }; $('uko').innerHTML = hasil(m, v); simpan(); }; $('ukb').onclick = p; $('uk').onkeydown = e => { if (e.key === 'Enter') p(); }; }
  if ($('bahas')) $('bahas').onclick = () => tanya(`Saya mengerjakan "${h.I.pr.j}". Hasil saya: \n\nTantangannya: ${polos(h.I.pr.x)}\nBantu saya memikirkan jawabannya tanpa langsung memberi tahu.`);
  if (h.jenis === 'kuis') skor(h);
}
function skor(h) {
  const q = [h.m.p, ...h.m.q], j = q.map((_, i) => S.jwb[h.id + '-' + i]), n = j.filter(x => x != null).length, b = q.filter((s, i) => j[i] === s.b).length;
  $('skor').innerHTML = n < q.length ? `<p>${n} dari ${q.length} terjawab.</p>` : `<h2>${b} dari ${q.length} benar</h2><p>${b === q.length ? 'Lanjut ke praktik.' : 'Baca lagi penjelasan yang salah, lalu ulangi sampai semuanya benar.'}</p><div><button class="b" id="ulang">Ulangi kuis</button></div>`;
  if ($('ulang')) $('ulang').onclick = () => { q.forEach((_, i) => delete S.jwb[h.id + '-' + i]); simpan(); tampil(); };
}
$('isi').addEventListener('click', async e => {
  const sk = e.target.closest('.sk'); if (sk) { try { await navigator.clipboard.writeText(sk.previousElementSibling.textContent); sk.textContent = 'Tersalin'; } catch { sk.textContent = 'Blok teksnya lalu Ctrl+C'; } return; }
  const g = e.target.closest('.gb'); if (g) { $('zi').innerHTML = g.innerHTML; $('zoom').showModal(); return; }
  const o = e.target.closest('[data-o]'); if (!o) return;
  const s = o.closest('.soal'), q = [kini.m.p, ...kini.m.q][+s.dataset.i]; S.jwb[s.dataset.k] = +o.dataset.o; simpan();
  s.innerHTML = s.querySelector('h3').outerHTML + soal(q, +o.dataset.o); skor(kini);
});
$('isi').addEventListener('change', e => { const c = e.target.closest('[data-l]'); if (!c) return; const a = [...$('isi').querySelectorAll('[data-l]')].map(x => x.checked); S.langkah['b:' + kini.id] = a; simpan(); });
$('zt').onclick = () => $('zoom').close(); $('zoom').onclick = e => { if (e.target === $('zoom')) $('zoom').close(); };

// ---------- tutor ----------
const MODE = {
  jawab: ['Jawab', 'Jawab langsung di kalimat pertama, lalu jelaskan sebabnya dengan contoh kecil. Bila cocok, akhiri dengan satu percobaan singkat di AnyLogic.'],
  error: ['Cari error', 'Bertindak sebagai ahli debugging. Sebutkan penyebab paling mungkin beserta buktinya, cara memastikannya dalam satu menit, lalu perbaikannya. Bila data kurang, minta tepat satu informasi yang paling membedakan. Jangan menebak seolah pasti.'],
  uji: ['Uji saya', 'Anda yang bertanya. Ajukan satu pertanyaan per pesan tentang halaman yang sedang dibaca. Nilai jawabannya dengan jujur: bagian benar, bagian salah, dan salah pikir di baliknya. Bila salah, beri petunjuk dulu, bukan jawabannya.']
};
const SARAN = { jawab: h => h?.jenis === 'latihan' || h?.jenis === 'praktik' ? ['Jelaskan kode di halaman ini baris demi baris', 'Kenapa hasil saya bisa berbeda dari contoh?'] : ['Jelaskan halaman ini dengan contoh kasus operasional', 'Apa yang paling sering disalahpahami di sini?'], error: () => ['An agent was not able to leave this port. Kenapa?', 'cannot be resolved or is not a field'], uji: () => ['Mulai dengan satu pertanyaan mudah', 'Beri kasus nyata dari halaman ini'] };
const FAKTA = `Fakta yang sudah diperiksa terhadap AnyLogic Help (seri 8.9):
- normal(sigma, mean): sigma lebih dulu. exponential(lambda): argumen adalah laju. triangular(min, max, mode), mode dan max boleh tertukar.
- Kapasitas bawaan Queue 100; Service juga punya queueCapacity 100. Service setara Seize, Delay, Release. Semua resource harus dilepas sebelum agen dihapus.
- "An agent was not able to leave this port": blok berikutnya menolak agen; beri buffer Queue atau matikan Forced pushing.
- "cannot be resolved or is not a field": salah ejaan atau tipe agen di blok masih Agent.
- Transisi Condition dan Rate di model diskret baru diperiksa ulang bila onChange() dipanggil.
- queue.statsSize.mean(), delay.statsUtilization.mean(), pool.utilization(), timeMeasureEnd.distribution, resetStats().
- Batas PLE: ${PLE.join('; ')}. PLE punya parameter variation, compare runs, Monte Carlo, sensitivity, calibration, dan RL experiment.`;
let mode = 'jawab', chat = [], sample = null, batas = {}, ctl = null, foto = null;
try { chat = JSON.parse(localStorage.getItem(KEY + '-chat') || '[]').slice(-24); $('tQ').value = localStorage.getItem(KEY + '-draf') || ''; } catch {}
const simpanChat = () => { try { localStorage.setItem(KEY + '-chat', JSON.stringify(chat.slice(-24))); } catch {} };
function isiHalaman() {
  const h = kini; if (!h) return 'Halaman depan kelas.';
  const lk = a => a.map((l, i) => `${i + 1}. ${l.j}: ${polos(l.t)}${(l.s || []).map(e => ' [' + e.t + ': ' + e.r.filter(r => r[0][0] === '*' && r.length > 1).map(r => r[0].slice(1) + ' = ' + r[1] + (r[2] ? ' ' + r[2] : '')).join('; ') + ']').join('')}`).join('\n');
  const bc = k => '\nMembaca grafik: ' + BACA[h.m.id][k].map(x => x.join(' = ')).join('; ');
  if (h.jenis === 'baca') return h.bab.map(b => b[0] + ': ' + polos(b[1].replace(/<\/(td|th|p|li)>/g, ' ; '))).join('\n') + (h.sb ? '\nSoal pemahaman: ' + h.sb.cek.map(c => c[0] + ' (jawaban: ' + c[1] + ')').join(' ') : '');
  if (h.jenis === 'latihan') { const u = S.ukur[h.m.id]; return 'Tujuan: ' + polos(nar(h).tuj.join(' ')) + '\nSebab hasilnya: ' + polos(nar(h).al.join(' ')) + '\n' + lk(tut(h)) + bc('lat') + `\nAcuan ${h.m.c.l}: ${h.m.c.lo} sampai ${h.m.c.hi} ${h.m.c.s}.` + (u ? ` Hasil pengguna: ${u.v}.` : ''); }
  if (h.jenis === 'kuis') return [h.m.p, ...h.m.q].map((s, i) => { const p = S.jwb[h.id + '-' + i]; return `${i + 1}. ${s.q} ${p == null ? '(belum dijawab, jangan bocorkan jawabannya)' : `(ia memilih: ${s.o[p][0]}; benar: ${s.o[s.b][0]})`}`; }).join('\n');
  const p = h.I.pr, n = nar(h); return `Business problem: ${polos(n.tuj.join(' '))}\nObjective: ${n.obj}\nAnalisis hasil: ${polos(n.al.join(' '))}\nImplikasi manajerial: ${n.man}\nKasus: ${p.s}\nData: ${p.d.map(x => x.join(' = ')).join('; ')}\n${lk(tut(h))}${bc('pr')}\nHasil acuan: ${p.h}\nTantangan: ${p.x}`;
}
const perintah = () => `Anda tutor AnyLogic untuk mahasiswa informatika berbahasa Indonesia. Pembaca berlatar manajemen sistem. Pakai bahasa Indonesia formal, lugas, dan teknis, dengan istilah standar dalam bahasa Inggris (queue, waiting time, utilization, throughput, SLA, bottleneck, capacity). Jangan memakai perumpamaan. Hubungkan jawaban dengan KPI atau keputusan bila relevan. Pertahankan nama menu, block, dan function dalam bahasa Inggris.
Aturan: utamakan benar daripada menyenangkan. Bila premis pengguna salah, katakan. Jangan memuji tanpa isi. Bila tidak yakin nama fungsi atau menu ada, katakan dan tunjukkan cara mengeceknya (Ctrl+Space, AnyLogic Help). Jangan mengarang API. Kode harus Java yang bisa ditempel di AnyLogic, dan sebutkan di kolom mana. Layar chat sempit: biasanya di bawah 150 kata, tanpa tabel, tanpa emoji. Hanya bahas AnyLogic, simulasi, dan ilmu pendukungnya.
Mode: ${MODE[mode][0]}. ${MODE[mode][1]}

${FAKTA}

Pengguna sudah menyelesaikan ${HAL.filter(beres).length} dari ${HAL.length} halaman. Halaman yang sedang dibuka: ${kini ? kini.asal + ', ' + (kini.judul || kini.label) : 'halaman depan'}.
Isi halaman:
${isiHalaman().slice(0, 18000)}`;
// Markdown kecil: semua teks di-escape dulu
function md(t) {
  return t.split(/```/).map((b, i) => {
    if (i % 2) return `<pre><code>${esc(b.replace(/^[a-z]*\n/i, '').trimEnd())}</code></pre>`;
    const inl = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    let h = '', l = '';
    for (const r of b.split('\n')) {
      const m = r.match(/^\s*(?:([-*])|(\d+)[.)])\s+(.*)/), k = m ? (m[1] ? 'ul' : 'ol') : '';
      if (l && k !== l && r.trim()) { h += `</${l}>`; l = ''; }
      if (m) { if (!l) { h += k === 'ol' ? `<ol start="${+m[2]}">` : '<ul>'; l = k; } h += `<li>${inl(m[3])}</li>`; }
      else if (/^#+ /.test(r)) h += `<h4>${inl(r.replace(/^#+ /, ''))}</h4>`;
      else if (r.trim()) h += `<p>${inl(r)}</p>`;
    }
    return h + (l ? `</${l}>` : '');
  }).join('');
}
function gelembung(m) {
  const d = document.createElement('div'); d.className = m.role === 'user' ? 'u' : 'a';
  if (m.role === 'user') d.textContent = m.content + (m.foto ? '\n[gambar terlampir]' : ''); else { d.innerHTML = md(m.content); sumber(d, m.src); }
  return d;
}
function sumber(d, src) { const a = (src || []).filter(s => /^https?:\/\//.test(s.url)); if (!a.length) return; const p = document.createElement('p'); p.className = 'redup'; p.append('Sumber: '); a.slice(0, 5).forEach((s, i) => { if (i) p.append(', '); const l = document.createElement('a'); l.href = s.url; l.textContent = s.title || s.url; p.append(l); }); d.append(p); }
const bawah = () => { $('chat').scrollTop = $('chat').scrollHeight; };
function gambarSaran() {
  $('mode').innerHTML = Object.entries(MODE).map(([k, v]) => `<button type="button" data-m="${k}" aria-pressed="${k === mode}">${v[0]}</button>`).join('');
  $('chat').querySelector('.saran')?.remove(); if (ctl) return;
  const s = document.createElement('div'); s.className = 'saran'; s.innerHTML = SARAN[mode](kini).map(x => `<button type="button">${esc(x)}</button>`).join(''); $('chat').append(s); bawah();
}
function bukaTutor(b) { $('tutor').hidden = !b; $('gel').hidden = b; $('gel').setAttribute('aria-expanded', b); document.body.classList.toggle('chat', b); if (b) { bawah(); $('tQ').focus(); } else $('gel').focus(); }
$('gel').onclick = () => bukaTutor(true); $('tutup').onclick = () => bukaTutor(false);
$('tutor').onkeydown = e => { if (e.key === 'Escape') bukaTutor(false); };
$('mode').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { mode = b.dataset.m; gambarSaran(); } };
$('chat').onclick = e => { const b = e.target.closest('.saran button'); if (b) kirimTutor(b.textContent); };
function tanya(t) { $('tQ').value = t; $('tQ').rows = 5; try { localStorage.setItem(KEY + '-draf', t); } catch {} bukaTutor(true); }
$('tQ').oninput = () => { try { localStorage.setItem(KEY + '-draf', $('tQ').value); } catch {} };
$('tQ').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('fT').requestSubmit(); } };
$('fT').onsubmit = e => { e.preventDefault(); kirimTutor($('tQ').value); };
$('tX').onclick = () => ctl?.abort();
$('tC').onclick = () => { ctl?.abort(); chat = []; simpanChat(); $('chat').replaceChildren(); gambarSaran(); };
$('tG').onclick = () => $('tF').click();
const lampir = f => { foto = f || null; $('tG').textContent = foto ? '1 gambar terlampir' : 'Lampirkan gambar'; };
$('tF').onchange = () => lampir($('tF').files[0]);
$('tQ').onpaste = e => { const f = [...(e.clipboardData?.files || [])].find(f => /^image\/(png|jpeg|webp)$/.test(f.type)); if (f && batas.images) { e.preventDefault(); lampir(f); } };
const PESAN = { not_granted: 'Izin memakai Claude belum diberikan. Kirim lagi dan setujui permintaannya.', rate_limited: 'Batas pemakaian tercapai. Tunggu sebentar lalu kirim lagi.' };
async function kirimTutor(teks) {
  teks = teks.trim(); if (!teks && foto) teks = 'Apa yang salah di gambar ini?'; if (!teks || ctl) return;
  const catat = (d, t, m) => { d.innerHTML = t ? md(t) : ''; const p = document.createElement('p'); p.className = 'kotak no2'; p.textContent = m; d.append(p); bawah(); };
  $('chat').querySelector('.saran')?.remove();
  const d = document.createElement('div'); d.className = 'a';
  if (!sample) { $('tQ').value = teks; $('chat').append(d); catat(d, '', 'Tutor belum tersambung. Buka halaman ini di claude.ai atau aplikasi Claude saat sudah masuk, lalu kirim lagi.'); return; }
  const u = { role: 'user', content: teks, foto: !!foto }, img = foto; chat.push(u); d.innerHTML = '<p class="redup">Sedang berpikir…</p>'; $('chat').append(gelembung(u), d); bawah();
  $('tQ').value = ''; $('tQ').rows = 2; try { localStorage.removeItem(KEY + '-draf'); } catch {} lampir(null); $('tF').value = '';
  const c = ctl = new AbortController(); $('tS').hidden = true; $('tX').hidden = false;
  const h = chat.slice(-13).map(({ role, content }) => ({ role, content })); while (h[0].role !== 'user') h.shift();
  h[0] = { role: 'user', content: `<instruksi>\n${perintah()}\n</instruksi>\n\n${h[0].content}` };
  let parsial = '';
  try {
    const o = { signal: c.signal, cache: false, onText: ({ text }) => { parsial = text; const q = $('chat'), dekat = q.scrollHeight - q.scrollTop - q.clientHeight < 80; d.innerHTML = md(text); if (dekat) bawah(); } };
    if (img) o.images = [img]; if ($('tW').checked && batas.webSearch) o.webSearch = true;
    const r = await sample(h, o); d.innerHTML = md(r.text + (r.truncated ? '\n\nJawaban terpotong. Tulis "lanjutkan" untuk meneruskan.' : '')); sumber(d, r.sources);
    if (chat.includes(u)) chat.push({ role: 'assistant', content: r.text, src: r.sources || [] });
  } catch (e) {
    const t = e?.text || (c.signal.aborted ? parsial : '');
    if (chat.includes(u)) { if (t) chat.push({ role: 'assistant', content: t }); else { chat.splice(chat.indexOf(u), 1); $('tQ').value = teks; } catat(d, t, c.signal.aborted ? 'Dihentikan.' : PESAN[e?.code] || 'Jawaban gagal dimuat. Pesan Anda ada di kotak, silakan kirim lagi.'); }
  }
  ctl = null; $('tS').hidden = false; $('tX').hidden = true; simpanChat(); gambarSaran();
}
(async () => { if (!window.claude?.use) return; try { sample = await claude.use('sample'); if (!sample) return; batas = await sample.limits() || {}; $('tG').hidden = !batas.images; $('tWL').hidden = !batas.webSearch; } catch {} })();

$('chat').replaceChildren(...chat.map(gelembung));
if (!window.claude?.use) document.head.insertAdjacentHTML('beforeend', '<style>#gel,#tutor,#bahas{display:none!important}</style>');
addEventListener('hashchange', tampil); tampil(); hubungkan();
}
