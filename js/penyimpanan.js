/* =========================================================
   Ruparita — penyimpanan data di peramban, rekap laporan,
   serta unduh dan gabung data CSV antarperangkat.
   Data hanya tersimpan di peramban perangkat yang dipakai.
   ========================================================= */

const KUNCI = { data: 'ruparita-data', catatan: 'ruparita-catatan', aktif: 'ruparita-sesi-aktif', perangkat: 'ruparita-perangkat', contoh: 'ruparita-tampil-contoh', progres: 'ruparita-progres' };

const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { } }
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Tanggal dan jam lokal, contoh: 2026-12-05 09:30 */
function tanggalSekarang() {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
const namaPerangkat = () => store.get(KUNCI.perangkat, 'Laptop 1');
const idBaru = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/* ---------- Sesi aktif yang disiapkan guru ---------- */
const sesiAktif = () => store.get(KUNCI.aktif, null);
function mulaiSesiAktif(cfg) { store.set(KUNCI.aktif, { ...cfg, mulai: tanggalSekarang(), selesai: [] }); }
function tandaiSelesai(kode) { const a = sesiAktif(); if (a && !a.selesai.includes(kode)) { a.selesai.push(kode); store.set(KUNCI.aktif, a); } }
function akhiriSesiAktif() { store.del(KUNCI.aktif); }

/* ---------- Kemajuan pulau per kode siswa ----------
   { '3A-01': { g: ['A','B','C','D'], p: ['A'] } }. Dipakai untuk membuka pulau berikutnya. */
const ambilProgres = kode => store.get(KUNCI.progres, {})[kode] || {};
function tandaiLevel(kode, sk, l) {
  const all = store.get(KUNCI.progres, {}), p = all[kode] || (all[kode] = {});
  if (!(p[sk] || []).includes(l)) { p[sk] = [...(p[sk] || []), l]; store.set(KUNCI.progres, all); }
}

/* ---------- Entri data hasil belajar ---------- */
const ambilData = () => store.get(KUNCI.data, []);
function simpanEntri(S) {
  const all = ambilData();
  all.push({
    id: idBaru(), jenis: 'sesi', perangkat: namaPerangkat(), tanggal: tanggalSekarang(),
    kelas: S.kelas, kelompok: S.kelompok, kode: S.kode, av: S.av, sesi: S.sesi,
    err: { ...S.err }, first: { ...S.first }, done: Object.keys(S.done).filter(k => S.done[k]),
    ref: S.ref, hints: S.hints, probe: S.probe && S.probe.hasil ? { jenis: S.probe.jenis, urutan: S.probe.urutan.join(''), ...S.probe.hasil } : null
  });
  store.set(KUNCI.data, all);
}
const ambilCatatan = () => store.get(KUNCI.catatan, {});
function simpanCatatan(kunci, isi) {
  const n = ambilCatatan();
  n[kunci] = { ...(n[kunci] || { rb: null, t: '' }), ...isi, tanggal: tanggalSekarang() };
  store.set(KUNCI.catatan, n);
}

/* ---------- Data contoh untuk presentasi ---------- */
function contohData() {
  const nol = () => ({ cocok: 0, urut: 0, tanya: 0, kalimat: 0, hitung: 0 });
  const pr = (jenis, t, v, et, ev) => ({ jenis, urutan: 'TV', T: { skor: t, err: et }, V: { skor: v, err: ev } });
  const mk = (kode, av, sesi, tgl, err, first, done, ref, probe) => ({ id: 'contoh-' + kode + '-' + sesi, jenis: 'sesi', contoh: true, perangkat: 'Contoh', tanggal: tgl, kelas: '3A', kelompok: 1, kode, av, sesi, err: { ...nol(), ...err }, first, done, ref, hints: 0, probe });
  return [
    mk('3A-01', 0, 1, '2026-11-10 09:00', {}, {}, [], 2, pr('awal', 2, 4, { tanya: 2, kalimat: 1 }, { hitung: 1 })),
    mk('3A-01', 0, 3, '2026-11-17 09:00', { cocok: 1, tanya: 2, kalimat: 1 }, { A1: false, A2: true, A3p: false, A4: true, Bp: true, B: true }, ['A', 'B'], 3, null),
    mk('3A-01', 0, 4, '2026-11-20 09:00', { hitung: 0 }, { Cp: true, C: true, D: false }, ['C', 'D'], 4, pr('akhir', 4, 5, { kalimat: 1 }, {})),
    mk('3A-02', 1, 1, '2026-11-10 09:20', {}, {}, [], 1, pr('awal', 1, 2, { tanya: 2, kalimat: 2 }, { tanya: 2, kalimat: 1 })),
    mk('3A-02', 1, 3, '2026-11-17 09:20', { cocok: 2, urut: 1, tanya: 3, kalimat: 2 }, { A1: false, A2: false, A3p: false, A4: false, Bp: true, B: false }, ['A', 'B'], 1, null),
    mk('3A-02', 1, 4, '2026-11-20 09:20', { hitung: 1 }, { Cp: false, C: true, D: true }, ['C', 'D'], 3, pr('akhir', 2, 4, { tanya: 2, kalimat: 1 }, { hitung: 1 })),
    mk('3A-03', 2, 1, '2026-11-10 09:40', {}, {}, [], 3, pr('awal', 3, 3, { hitung: 2 }, { hitung: 2 })),
    mk('3A-03', 2, 3, '2026-11-17 09:40', { kalimat: 1, hitung: 2 }, { A1: true, A2: true, A3p: true, A4: false, Bp: true, B: true }, ['A', 'B'], 4, null),
    mk('3A-04', 3, 1, '2026-11-10 10:00', {}, {}, [], 2, pr('awal', 1, 3, { tanya: 3, kalimat: 1 }, { tanya: 1, kalimat: 1 })),
    mk('3A-04', 3, 3, '2026-11-17 10:00', { cocok: 1, urut: 2, tanya: 1 }, { A1: true, A2: false, A3p: false, A4: true, Bp: false, B: true }, ['A', 'B'], 2, null)
  ];
}
const tampilContoh = () => store.get(KUNCI.contoh, true);

/* ---------- Rekap per siswa untuk Laporan Guru ----------
   Data lama (sebelum ada empat skema) memakai kunci tanpa awalan, mis. 'A' atau 'A1':
   itu dianggap milik skema Gabung. */
const kunciSkema = k => String(k).includes(':') ? k : 'g:' + k;
function agregat(entri) {
  const m = {};
  [...entri].filter(e => e.jenis === 'sesi').sort((a, b) => String(a.tanggal).localeCompare(String(b.tanggal))).forEach(e => {
    const key = (e.contoh ? 'contoh:' : '') + e.kode;
    const r = m[key] || (m[key] = { key, kode: e.kode, av: e.av, kelas: e.kelas, kelompok: +e.kelompok, contoh: !!e.contoh, sesi: [], err: { cocok: 0, urut: 0, tanya: 0, kalimat: 0, hitung: 0 }, first: {}, done: {}, ref: [], pa: null, pk: null, perangkat: new Set() });
    if (!r.sesi.includes(e.sesi)) r.sesi.push(e.sesi);
    Object.keys(r.err).forEach(k => r.err[k] += +(e.err && e.err[k]) || 0);
    Object.keys(e.first || {}).forEach(k => { const nk = kunciSkema(k); if (r.first[nk] === undefined) r.first[nk] = e.first[k]; });
    (e.done || []).forEach(l => r.done[kunciSkema(l)] = true);
    if (e.ref != null) r.ref.push({ sesi: e.sesi, v: e.ref });
    if (e.probe) { if (e.probe.jenis === 'awal') r.pa = e.probe; else r.pk = e.probe; }
    r.perangkat.add(e.perangkat);
  });
  return Object.values(m).map(r => ({ ...r, sesi: r.sesi.sort(), perangkat: [...r.perangkat], lvl: levelTerakhir(r.done) }));
}
/* Level tertinggi di skema terjauh, mis. 'Perubahan B' */
function levelTerakhir(done) {
  for (const s of [...SKEMA].reverse()) {
    const l = ['D', 'C', 'B', 'A'].find(x => done[s + ':' + x]);
    if (l) return SK[s].nama + ' ' + l;
  }
  return '—';
}
const topErr = e => { const k = Object.keys(ERR).reduce((a, x) => e[x] > e[a] ? x : a, 'cocok'); return e[k] > 0 ? k : null; };

/* ---------- CSV: unduh dan gabung ---------- */
const KOLOM = ['id', 'jenis', 'perangkat', 'tanggal', 'kelas', 'kelompok', 'kode', 'avatar', 'sesi',
  'err_cocok', 'err_urut', 'err_tanya', 'err_kalimat', 'err_hitung', 'percobaan_pertama', 'level_selesai', 'refleksi', 'bantuan',
  'probe', 'probe_urutan', 'probe_teks_skor', 'probe_visual_skor', 'probe_teks_jawaban', 'probe_visual_jawaban', 'probe_teks_kesalahan', 'probe_visual_kesalahan',
  'rubrik', 'catatan'];
const kodeObj = o => Object.keys(o || {}).map(k => `${k}:${typeof o[k] === 'boolean' ? (o[k] ? 1 : 0) : o[k]}`).join(';');
/* Kunci bisa berisi ':' (mis. 'p:A1:1'), jadi nilai diambil dari ':' terakhir */
const bacaObj = (s, bool) => Object.fromEntries(String(s || '').split(';').filter(Boolean).map(p => { const i = p.lastIndexOf(':'), k = p.slice(0, i), v = p.slice(i + 1); return [k, bool ? v === '1' : +v]; }));

function keBaris(e) {
  if (e.jenis === 'catatan') return { id: e.id, jenis: 'catatan', perangkat: e.perangkat, tanggal: e.tanggal, kode: e.kode, rubrik: e.rb ?? '', catatan: e.t };
  const p = e.probe;
  return {
    id: e.id, jenis: 'sesi', perangkat: e.perangkat, tanggal: e.tanggal, kelas: e.kelas, kelompok: e.kelompok, kode: e.kode, avatar: e.av, sesi: e.sesi,
    err_cocok: e.err.cocok, err_urut: e.err.urut, err_tanya: e.err.tanya, err_kalimat: e.err.kalimat, err_hitung: e.err.hitung,
    percobaan_pertama: kodeObj(e.first), level_selesai: (e.done || []).join(';'), refleksi: e.ref ?? '', bantuan: e.hints ?? 0,
    probe: p ? p.jenis : '', probe_urutan: p ? p.urutan : '', probe_teks_skor: p ? p.T.skor : '', probe_visual_skor: p ? p.V.skor : '',
    probe_teks_jawaban: p && p.T.jawab ? p.T.jawab.join(';') : '', probe_visual_jawaban: p && p.V.jawab ? p.V.jawab.join(';') : '',
    probe_teks_kesalahan: p ? kodeObj(p.T.err) : '', probe_visual_kesalahan: p ? kodeObj(p.V.err) : ''
  };
}
function dariBaris(o) {
  if (o.jenis === 'catatan') return { id: o.id, jenis: 'catatan', perangkat: o.perangkat, tanggal: o.tanggal, kode: o.kode, rb: o.rubrik === '' ? null : +o.rubrik, t: o.catatan || '' };
  const jw = s => String(s || '').split(';').filter(x => x !== '').map(Number);
  return {
    id: o.id, jenis: 'sesi', perangkat: o.perangkat, tanggal: o.tanggal, kelas: o.kelas, kelompok: +o.kelompok, kode: o.kode, av: +o.avatar || 0, sesi: +o.sesi,
    err: { cocok: +o.err_cocok || 0, urut: +o.err_urut || 0, tanya: +o.err_tanya || 0, kalimat: +o.err_kalimat || 0, hitung: +o.err_hitung || 0 },
    first: bacaObj(o.percobaan_pertama, true), done: String(o.level_selesai || '').split(';').filter(Boolean),
    ref: o.refleksi === '' ? null : +o.refleksi, hints: +o.bantuan || 0,
    probe: o.probe ? { jenis: o.probe, urutan: o.probe_urutan,
      T: { skor: +o.probe_teks_skor, jawab: jw(o.probe_teks_jawaban), err: bacaObj(o.probe_teks_kesalahan) },
      V: { skor: +o.probe_visual_skor, jawab: jw(o.probe_visual_jawaban), err: bacaObj(o.probe_visual_kesalahan) } } : null
  };
}
const sel = v => { v = v == null ? '' : String(v); return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
function buatCSV() {
  const cat = ambilCatatan();
  const baris = [...ambilData(), ...Object.keys(cat).filter(k => !k.startsWith('contoh:')).map(k => ({ id: 'catatan-' + k, jenis: 'catatan', perangkat: namaPerangkat(), kode: k, ...cat[k] }))].map(keBaris);
  return 'sep=,\r\n' + KOLOM.join(',') + '\r\n' + baris.map(b => KOLOM.map(k => sel(b[k])).join(',')).join('\r\n') + '\r\n';
}
/* Pembaca CSV sederhana yang menangani tanda kutip */
function bacaCSV(teks) {
  teks = teks.replace(/^﻿/, '');
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < teks.length; i++) {
    const c = teks[i];
    if (q) { if (c === '"') { if (teks[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && teks[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += c;
  }
  if (f !== '' || row.length) { row.push(f); rows.push(row); }
  const isi = rows.filter(r => r.some(x => x !== '') && !/^sep=/.test(r[0]));
  const head = isi.shift() || [];
  if (!head.includes('id') || !head.includes('jenis')) throw new Error('Kolom tidak dikenali');
  return isi.map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}
/* Gabungkan isi CSV ke data perangkat ini. Entri dengan id sama tidak digandakan. */
function gabungCSV(teks) {
  const obj = bacaCSV(teks).map(dariBaris);
  const data = ambilData(), ada = new Set(data.map(e => e.id)), cat = ambilCatatan();
  let baru = 0, catBaru = 0;
  obj.forEach(e => {
    if (e.jenis === 'catatan') {
      const lama = cat[e.kode];
      if (!lama || String(lama.tanggal || '') < String(e.tanggal || '')) { cat[e.kode] = { rb: e.rb, t: e.t, tanggal: e.tanggal }; catBaru++; }
    } else if (e.id && !ada.has(e.id)) { data.push(e); ada.add(e.id); baru++; }
  });
  store.set(KUNCI.data, data); store.set(KUNCI.catatan, cat);
  return { baru, catBaru, total: obj.length };
}
function hapusDataPerangkat() { store.del(KUNCI.data); store.del(KUNCI.catatan); store.del(KUNCI.progres); }
