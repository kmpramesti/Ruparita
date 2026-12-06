/* =========================================================
   Ruparita — area guru: PIN, beranda guru, persiapan sesi,
   Laporan Guru, serta data dan perangkat (unduh/gabung CSV).
   ========================================================= */

const PIN_GURU = '1234'; // PIN contoh untuk prototipe

function gHead(judul, sub) {
  const nav = [['ghome', 'Beranda'], ['siap', 'Siapkan sesi'], ['lapor', 'Laporan'], ['data', 'Data']];
  return `<header class="gbar"><button class="ic" data-a="go" data-v="landing" aria-label="Keluar dari mode guru">${I.back}</button><div><h2>${judul}</h2>${sub ? `<span>${sub}</span>` : ''}</div>
  <nav class="gnav" aria-label="Menu guru">${nav.map(([v, t]) => `<button class="pill ${view === v ? 'on' : ''}" data-a="go" data-v="${v}" ${view === v ? 'aria-current="page"' : ''}>${t}</button>`).join('')}</nav></header>`;
}

/* ---------- PIN ---------- */
function vPin() {
  return `<main class="center"><div class="card pinbox">
  <button class="ic" data-a="back" aria-label="Kembali" style="margin-bottom:6px">${I.back}</button>
  <h2>Mode Guru</h2><p>Masukkan PIN untuk membuka area guru.</p>
  <div class="pin" aria-label="${ui.pin.length} dari 4 angka PIN terisi">${[0, 1, 2, 3].map(i => `<u class="${ui.pin.length > i ? 'f' : ''}"></u>`).join('')}</div>
  <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(k => k === '' ? '<span></span>' : `<button data-a="pin" data-v="${k}" aria-label="${k === '⌫' ? 'Hapus' : k}">${k}</button>`).join('')}</div>
  <p class="note" style="margin:16px 0 0">PIN demo: 1234</p></div></main>`;
}

/* ---------- Beranda guru ---------- */
function vGuruHome() {
  const a = sesiAktif(), data = ambilData();
  return gHead('Area Guru', 'SD No. 2 Tuban') + `<main class="gwrap">
  ${a ? `<div class="aktif"><div><b>Sesi ${a.sesi} sedang berjalan</b><div class="muted">${esc(a.kelas)} · Kelompok ${a.kelompok} · ${SESI[a.sesi].nama} · ${a.selesai.length} dari ${a.hadir.length} siswa selesai · dimulai ${esc(a.mulai)}</div></div>
    <button class="pill" data-a="go" data-v="kode">Buka layar siswa</button><button class="pill" data-a="sakhir">Akhiri sesi</button></div>` : ''}
  <div class="ghome">
   <button class="gcard" data-a="go" data-v="siap">${I.sesi}<b>Siapkan sesi</b>Pilih kelas, kelompok, sesi, dan siswa yang hadir.<span class="buka">Buka ${I.arr}</span></button>
   <button class="gcard" data-a="go" data-v="lapor">${I.lapor}<b>Laporan Guru</b>Hasil probe, kesalahan, dan saran per siswa.<span class="buka">Buka ${I.arr}</span></button>
   <button class="gcard" data-a="go" data-v="data">${I.data}<b>Data dan perangkat</b>${data.length} catatan sesi di perangkat ini.<span class="buka">Buka ${I.arr}</span></button>
  </div></main>`;
}

/* ---------- Persiapan sesi ---------- */
function vSiap() {
  const s = ui.siap;
  const kode = daftarKode(s.kelas, s.kelompok);
  return gHead('Siapkan sesi') + `<main class="gwrap"><div class="siap">
  <section class="card">
   <h3>Kelas dan kelompok</h3>
   <div class="pilihan">${KELAS.map(k => `<button class="pill ${s.kelas === k ? 'on' : ''}" data-a="sk" data-v="${k}">Kelas ${k}</button>`).join('')}</div>
   <div class="pilihan">${KELOMPOK.map(k => `<button class="pill ${s.kelompok === k ? 'on' : ''}" data-a="sg" data-v="${k}">Kelompok ${k}</button>`).join('')}</div>
   <h3>Sesi pendampingan</h3>
   <div class="sgrid">${[1, 2, 3, 4].map(n => `<button class="sc ${s.sesi === n ? 'on' : ''}" data-a="ss" data-v="${n}"><b>Sesi ${n} · ${SESI[n].nama}</b>${SESI[n].web}</button>`).join('')}</div>
  </section>
  <section class="card">
   <h3>Siswa yang hadir</h3>
   <p class="note">Klik untuk menandai yang tidak hadir.</p>
   <div class="hgrid">${kode.map(k => `<button class="hd ${s.hadir.includes(k.k) ? 'on' : ''}" data-a="sh" data-v="${k.k}" aria-pressed="${s.hadir.includes(k.k)}">${avatar(k.a)}${k.k}</button>`).join('')}</div>
   <div class="sar"><b>Sesi ${s.sesi}: ${SESI[s.sesi].nama}</b><br>${s.hadir.length} siswa · ${esc(s.kelas)} Kelompok ${s.kelompok}<div class="urut">${SESI[s.sesi].langkah.map(l => NAMA_LANGKAH[l]).join(' → ')}</div></div>
   <button class="btn" data-a="smulai" ${s.hadir.length ? '' : 'disabled'}>Mulai sesi ${I.arr}</button>
  </section></div></main>`;
}
function siapBaru() {
  const a = sesiAktif();
  const kelas = a ? a.kelas : '3A', kelompok = a ? a.kelompok : 1;
  return { kelas, kelompok, sesi: a ? a.sesi : 1, hadir: a ? [...a.hadir] : daftarKode(kelas, kelompok).map(k => k.k) };
}

/* ---------- Laporan Guru ---------- */
function barisLaporan() {
  const semua = [...ambilData(), ...(tampilContoh() ? contohData() : [])];
  return agregat(semua).filter(r => r.kelas === ui.lap.kelas && r.kelompok === ui.lap.kelompok)
    .sort((a, b) => (a.contoh - b.contoh) || a.kode.localeCompare(b.kode));
}
const tv = p => p ? `${p.T.skor} / ${p.V.skor}` : '—';
function chipsErrProbe(p) {
  if (!p) return '';
  const lab = { tanya: 'menjawab angka yang diketahui', kalimat: 'operasi salah', hitung: 'salah hitung' };
  const isi = ['T', 'V'].flatMap(f => Object.keys(p[f].err || {}).filter(k => p[f].err[k]).map(k => `<span class="pchip">${f === 'T' ? 'Teks' : 'Visual'}: ${p[f].err[k]}× ${lab[k] || k}</span>`));
  return isi.length ? `<div>${isi.join('')}</div>` : '<p class="note">Semua soal probe dijawab benar.</p>';
}
function vLapor() {
  const R = barisLaporan();
  const r = R.find(x => x.key === ui.lap.sel) || R[0];
  ui.lap.cur = r ? r.key : null;
  const filter = `<div class="filter">${KELAS.map(k => `<button class="pill ${ui.lap.kelas === k ? 'on' : ''}" data-a="lk" data-v="${k}">${k}</button>`).join('')}
    ${KELOMPOK.map(k => `<button class="pill ${ui.lap.kelompok === k ? 'on' : ''}" data-a="lg" data-v="${k}">Kelompok ${k}</button>`).join('')}
    <label class="tg"><input type="checkbox" id="contoh" ${tampilContoh() ? 'checked' : ''}> Tampilkan data contoh</label></div>`;
  if (!r) return gHead('Laporan Guru', `Kelas ${esc(ui.lap.kelas)} · Kelompok ${ui.lap.kelompok}`) + `<main class="gwrap">${filter}
    <div class="card kosongbox"><h3>Belum ada data untuk kelompok ini</h3></div></main>`;
  const max = Math.max(1, ...Object.values(r.err)); const te = topErr(r.err);
  const nt = ambilCatatan()[r.key] || { rb: null, t: '' };
  const kunciFirst = SKEMA.flatMap(s => KUNCI_FIRST.map(k => s + ':' + k)).filter(k => r.first[k] !== undefined);
  const beda = (r.pa && r.pk) ? (r.pk.T.skor - r.pa.T.skor) : null;
  return gHead('Laporan Guru', `Kelas ${esc(ui.lap.kelas)} · Kelompok ${ui.lap.kelompok}`) + `<main class="gpg">
   <section class="card">${filter}<h3>Rekap kelompok</h3><p class="note">Klik baris untuk melihat detail.</p>
   <div class="tbl"><table><thead><tr><th>Kode</th><th>Sesi diikuti</th><th>Level</th><th class="n">Probe awal T/V</th><th class="n">Probe akhir T/V</th><th>Kesalahan terbanyak</th></tr></thead>
   <tbody>${R.map(x => `<tr class="${x === r ? 'on' : ''}" data-a="row" data-v="${esc(x.key)}" tabindex="0" aria-selected="${x === r}"><td style="white-space:nowrap"><b>${esc(x.kode)}</b>${x.contoh ? '<span class="contoh">contoh</span>' : ''}</td><td>${x.sesi.map(n => n || 'bebas').join(', ')}</td><td>${esc(x.lvl)}</td><td class="n">${tv(x.pa)}</td><td class="n">${tv(x.pk)}</td><td>${topErr(x.err) ? ERR[topErr(x.err)] : 'Tidak ada'}</td></tr>`).join('')}</tbody></table></div>
   <p class="note" style="margin-top:10px">T = teks, V = visual (skor dari 5 soal).</p></section>
   <section class="card"><div class="siswahead"><div>${avatar(r.av || 0)}</div><div><h3>${esc(r.kode)}</h3><div class="muted">Perangkat: ${esc(r.perangkat.join(', '))}</div></div></div>
    <h4>Probe dua format</h4>
    ${r.pa ? `<div class="pb"><div>Awal: teks / visual<b>${tv(r.pa)}</b></div><div>Akhir: teks / visual<b>${r.pk ? tv(r.pk) : 'Belum'}</b></div></div>
      ${r.pa.V.skor - r.pa.T.skor >= 2 ? '<p class="note">Skor visual awal jauh di atas skor teks: kesulitan kemungkinan ada pada membaca teks, bukan pada memahami struktur soal.</p>' : ''}
      ${beda !== null ? `<p class="note">Skor format teks berubah ${beda > 0 ? '+' : ''}${beda} dari probe awal ke probe akhir.</p>` : ''}
      <p class="note" style="margin:4px 0">Kesalahan di probe awal:</p>${chipsErrProbe(r.pa)}${r.pk ? `<p class="note" style="margin:8px 0 4px">Kesalahan di probe akhir:</p>${chipsErrProbe(r.pk)}` : ''}`
      : '<p class="note">Siswa ini belum mengikuti probe awal (Sesi 1).</p>'}
    <h4>Jenis kesalahan saat latihan</h4>${Object.keys(ERR).map(k => `<div class="er ${k === te ? 'top' : ''}"><span>${ERR[k]}</span><div class="tr"><div style="width:${r.err[k] / max * 100}%"></div></div><b>${r.err[k]}</b></div>`).join('')}
    <h4>Percobaan pertama per langkah</h4><div class="lvst">${kunciFirst.length ? kunciFirst.map(k => `<span class="${r.first[k] ? 'ok' : 'no'}">${namaFirst(k)}: ${r.first[k] ? 'langsung benar' : 'mencoba lagi'}</span>`).join('') : '<span>Belum ada data latihan</span>'}</div>
    <h4>Refleksi siswa</h4><div class="refl">${r.ref.length ? r.ref.map(x => `<span><span>${faceSvg(x.v)}</span>Sesi ${x.sesi || 'bebas'}: ${FACES[x.v]}</span>`).join('') : 'Belum mengisi'}</div>
    <h4>Saran tindak lanjut</h4><div class="sar">${SAR[te || 'none']}</div>
    <h4>Catatan pengamatan</h4><div class="rb">${['Mandiri', 'Perlu sedikit bantuan', 'Perlu banyak bantuan'].map((t, i) => `<button class="pill ${nt.rb === i ? 'on' : ''}" data-a="rb" data-v="${i}">${t}</button>`).join('')}</div>
    <textarea id="cat" placeholder="Contoh: menunjuk gambar dengan benar setelah kalimat dibacakan.">${esc(nt.t)}</textarea>
    <div class="aksi"><button class="pill" data-a="copy">Salin ringkasan kelompok</button><button class="pill" data-a="cetak">Cetak laporan</button></div>
   </section></main>`;
}
function ringkasan() {
  return barisLaporan().map(x => `${x.kode}${x.contoh ? ' (contoh)' : ''}: sesi ${x.sesi.join(',')}; level ${x.lvl}; probe awal T/V ${tv(x.pa)}; probe akhir T/V ${tv(x.pk)}; kesalahan terbanyak ${topErr(x.err) ? ERR[topErr(x.err)] : 'tidak ada'}`).join('\n');
}

/* ---------- Data dan perangkat ---------- */
function vData() {
  const d = ambilData(), siswa = new Set(d.map(e => e.kode)).size, cat = Object.keys(ambilCatatan()).filter(k => !k.startsWith('contoh:')).length;
  const perangkat = [...new Set(d.map(e => e.perangkat))];
  return gHead('Data dan perangkat', 'Data hanya tersimpan di peramban perangkat ini') + `<main class="gwrap"><div class="dgrid">
   <section class="card"><h3>Perangkat ini</h3>
    <label for="perangkat" class="lbl">Nama perangkat</label><input id="perangkat" class="inp" value="${esc(namaPerangkat())}" maxlength="30">
    <div class="angka"><div>Catatan sesi<b>${d.length}</b></div><div>Siswa<b>${siswa}</b></div><div>Catatan guru<b>${cat}</b></div></div>
    <p class="note">Asal data: ${perangkat.length ? esc(perangkat.join(', ')) : 'belum ada'}</p></section>
   <section class="card"><h3>Unduh data</h3><p>Bisa dibuka di Excel atau digabungkan ke laptop guru.</p>
    <div class="row start"><button class="btn sm" data-a="unduh" ${d.length || cat ? '' : 'disabled'}>Unduh CSV</button><button class="btn sm w" data-a="salincsv" ${d.length || cat ? '' : 'disabled'}>Salin CSV</button></div></section>
   <section class="card"><h3>Gabungkan data dari laptop lain</h3><p>Data yang sudah ada tidak akan digandakan.</p>
    <label class="btn sm y filebtn">Pilih file CSV<input type="file" id="impor" accept=".csv,text/csv"></label></section>
   <section class="card"><h3>Hapus data perangkat</h3><p>Unduh CSV dulu agar data tidak hilang.</p>
    <button class="btn sm merah" data-a="hapus" ${d.length || cat ? '' : 'disabled'}>Hapus data</button></section>
  </div></main>`;
}
function unduhCSV() {
  const nama = `ruparita-${namaPerangkat().replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-${tanggalSekarang().replace(/[: ]/g, '-')}.csv`;
  try {
    const blob = new Blob([buatCSV()], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = nama; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    toast('File ' + nama + ' sedang diunduh. Kalau tidak muncul, pakai tombol Salin CSV.');
  } catch (e) { toast('Unduhan diblokir di sini. Pakai tombol Salin CSV.'); }
}
