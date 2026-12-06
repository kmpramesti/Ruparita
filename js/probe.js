/* =========================================================
   Ruparita — probe dua format (Tantangan awal dan akhir)
   5 soal teks dibaca sendiri + 5 soal visual yang dibacakan.
   Urutan format diacak per siswa. Tidak ada umpan balik benar/salah
   selama probe, karena probe adalah asesmen.
   ========================================================= */

function probeBaru(jenis) {
  return { jenis, urutan: Math.random() < .5 ? ['T', 'V'] : ['V', 'T'], f: 0, i: 0, fase: 'intro', jawab: { T: [], V: [] }, pilih: null, hasil: null };
}
const NAMA_FMT = { T: 'Soal tanpa gambar', V: 'Soal dengan gambar' };
const itemProbe = () => { const P = S.probe; return PROBE[P.urutan[P.f]][P.i]; };

function hitungHasilProbe() {
  const P = S.probe, hasil = {};
  ['T', 'V'].forEach(fmt => {
    const err = {}; let skor = 0;
    P.jawab[fmt].forEach((v, i) => {
      const o = PROBE[fmt][i].o.find(x => x[0] === v);
      if (!o) return;
      if (o[1] === null) skor++; else err[o[1]] = (err[o[1]] || 0) + 1;
    });
    hasil[fmt] = { skor, jawab: [...P.jawab[fmt]], err };
  });
  P.hasil = hasil;
}

function vProbe() {
  const P = S.probe, judul = P.jenis === 'awal' ? 'Tantangan awal' : 'Tantangan akhir';
  const head = sub => `<header class="bar"><button class="ic" data-a="back" aria-label="Kembali ke peta">${I.back}</button><div class="bt"><b>${judul}</b><span>${sub}</span></div>
    ${P.fase === 'soal' ? `<div class="chips"><span class="fmt">Bagian ${P.f + 1} · ${NAMA_FMT[P.urutan[P.f]]}</span><span class="pdots">${[0, 1, 2, 3, 4].map(i => `<u class="${i < P.i ? 'd' : (i === P.i ? 'c' : '')}"></u>`).join('')}</span></div>` : ''}
    ${P.fase === 'soal' && P.urutan[P.f] === 'V' ? `<button class="pill ${ui.bicara ? 'on' : ''}" data-a="read">${I.spk} Dengarkan soal</button>` : ''}</header>`;

  if (P.fase === 'intro') return head('10 soal cerita') + `<main class="center"><div class="maskot">${tara('senyum')}</div>
    <h2>${judul}</h2><p class="lead">Kerjakan sendiri, ya. Tidak apa-apa kalau ada yang sulit.</p>
    <div class="badge"><span class="fmt">1</span><div>${NAMA_FMT[P.urutan[0]]}</div><span class="fmt">2</span><div>${NAMA_FMT[P.urutan[1]]}</div></div>
    <button class="btn" data-a="pmulai">Mulai ${I.arr}</button></main>`;

  if (P.fase === 'jeda') return head('Istirahat sebentar') + `<main class="center"><div class="maskot">${tara('hore')}</div>
    <h2>Bagian 1 selesai!</h2><p class="lead">Sekarang 5 soal ${P.urutan[1] === 'V' ? 'dengan gambar. Soalnya akan dibacakan, dengarkan baik-baik.' : 'tanpa gambar. Baca soalnya sendiri pelan-pelan.'}</p>
    <button class="btn" data-a="planjut">Lanjut ke bagian 2 ${I.arr}</button></main>`;

  if (P.fase === 'akhir') return head('Selesai') + `<main class="center"><div class="maskot besar">${tara('hore')}</div>
    <h2>Tantangan selesai!</h2><p class="lead">Terima kasih sudah mencoba semua soal.</p>
    <button class="btn" data-a="pselesai">Lanjut ${I.arr}</button></main>`;

  const fmt = P.urutan[P.f], it = itemProbe();
  const soal = `<span class="tag">Soal ${P.i + 1} dari 5</span><p class="soal">${it.t}</p>
    <div class="opt4" role="radiogroup" aria-label="Pilihan jawaban">${it.o.map(([v]) => `<button role="radio" aria-checked="${P.pilih === v}" class="${P.pilih === v ? 'on' : ''}" data-a="ppilih" data-v="${v}">${v}</button>`).join('')}</div>
    <div class="row end" style="margin-top:20px"><button class="btn" data-a="pjawab" ${P.pilih === null ? 'disabled' : ''}>${P.i === 4 ? 'Selesai bagian ini' : 'Jawab'} ${I.arr}</button></div>`;
  if (fmt === 'V') return head('Dengarkan soalnya') + `<main class="pq"><section class="card">${probeIll(it.g)}</section><section class="card">${soal}</section></main>`;
  return head('Baca soalnya sendiri') + `<main class="pq teks"><section class="card">${soal}</section></main>`;
}

/* Aksi-aksi di layar probe (dipanggil dari app.js) */
function aksiProbe(a, v) {
  const P = S.probe;
  if (a === 'pmulai') { P.fase = 'soal'; P.f = 0; P.i = 0; P.pilih = null; }
  else if (a === 'ppilih') P.pilih = +v;
  else if (a === 'pjawab') {
    if (P.pilih === null) return;
    P.jawab[P.urutan[P.f]][P.i] = P.pilih; P.pilih = null; stopSpeak();
    if (P.i < 4) P.i++;
    else if (P.f === 0) { P.fase = 'jeda'; }
    else { hitungHasilProbe(); P.fase = 'akhir'; }
  }
  else if (a === 'planjut') { P.fase = 'soal'; P.f = 1; P.i = 0; }
  else if (a === 'pselesai') { next(); return; }
  render(); window.scrollTo(0, 0);
}
