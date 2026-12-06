/* =========================================================
   Ruparita — inti aplikasi: status, navigasi antarlayar,
   pemeriksaan jawaban, dan penanganan klik.
   Dimuat paling akhir, setelah semua file lain.
   ========================================================= */

const app = document.getElementById('app');

/* S = siswa yang sedang belajar, L = status layar aktif, ui = status antarmuka */
function siswaBaru() {
  return { kode: null, av: 0, kelas: '3A', kelompok: 1, sesi: 0, rekam: true, langkah: null, idx: 0, sk: 'g', tersimpan: false,
    err: { cocok: 0, urut: 0, tanya: 0, kalimat: 0, hitung: 0 }, first: {}, done: {}, ref: null, retell: true, hints: 0, probe: null };
}
let S = siswaBaru(), view = 'landing', L = {};
const ui = { pin: '', guru: false, bicara: false, siap: null, lap: { kelas: '3A', kelompok: 1, sel: null, cur: null }, konfirm: null };
const LAYAR_GURU = ['ghome', 'siap', 'lapor', 'data'];

/* ---------- Navigasi ---------- */
function go(v) {
  if (LAYAR_GURU.includes(v) && !ui.guru) { ui.pin = ''; v = 'pin'; }
  if (v === 'siap') ui.siap = siapBaru();
  if (v === 'lapor') { const a = sesiAktif(); if (a && !ui.lap.sel) { ui.lap.kelas = a.kelas; ui.lap.kelompok = a.kelompok; } }
  if (v === 'landing') ui.guru = false;
  if (v.startsWith('probe-')) {
    const j = v.slice(6);
    if (!S.probe || S.probe.jenis !== j) S.probe = probeBaru(j);
    v = 'probe';
  }
  stopSpeak(); view = v; L = {}; render(); window.scrollTo(0, 0);
}
/* Tombol kembali: setiap layar punya layar induk yang tetap */
const INDUK = { kode: 'landing', peta: 'kode', pin: 'landing', selesai: 'peta', ghome: 'landing', siap: 'ghome', lapor: 'ghome', data: 'ghome' };
function back() {
  stopSpeak();
  let t = [...SEQ, 'cerita', 'refleksi', 'probe'].includes(view) ? 'peta' : (INDUK[view] || 'landing');
  if (LAYAR_GURU.includes(t) && !ui.guru) t = 'landing';
  view = t; L = {}; render(); window.scrollTo(0, 0);
}
function next() {
  /* Level selesai: dicatat untuk sesi ini, dan disimpan sebagai kemajuan pulau siswa */
  const lvSelesai = view === 'A5' ? 'A' : (['B', 'C', 'D'].includes(view) ? view : null);
  if (lvSelesai) { S.done[S.sk + ':' + lvSelesai] = true; if (S.rekam && S.kode) tandaiLevel(S.kode, S.sk, lvSelesai); }
  if (S.langkah) { S.idx++; go(S.langkah[S.idx] || 'refleksi'); return; }
  const order = ['cerita', ...SEQ, 'refleksi'];
  go(order[order.indexOf(view) + 1] || 'refleksi', false);
}

/* ---------- Suara (Web Speech API, bahasa Indonesia) ---------- */
function stopSpeak() { try { speechSynthesis.cancel(); } catch (e) { } ui.bicara = false; }
function speak(text) {
  try {
    if (!('speechSynthesis' in window)) throw 0;
    if (ui.bicara) { stopSpeak(); render(); return; }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'id-ID'; u.rate = .85;
    const vo = speechSynthesis.getVoices().find(x => /^id/i.test(x.lang));
    if (vo) u.voice = vo;
    u.onend = () => { ui.bicara = false; const b = document.querySelector('[data-a="read"]'); if (b) b.classList.remove('on'); };
    ui.bicara = true; speechSynthesis.speak(u);
    const b = document.querySelector('[data-a="read"]'); if (b) b.classList.add('on');
  } catch (e) { toast('Suara belum tersedia di peramban ini. Minta guru membacakan soalnya, ya.'); }
}
function readText() {
  if (view === 'probe') return itemProbe().t;
  const lv = K().lv[lvOf(view)];
  return (lv.sents ? lv.sents.join(' ') : lv.text) + ' ' + lv.q + ' ' + sayOf(view);
}
function toast(t) {
  document.querySelectorAll('.toast').forEach(x => x.remove());
  const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d);
  setTimeout(() => d.remove(), 3600);
}
function salin(teks, pesan) {
  if (!navigator.clipboard) { toast('Tidak bisa menyalin di sini.'); return; }
  navigator.clipboard.writeText(teks).then(() => toast(pesan), () => toast('Tidak bisa menyalin di sini.'));
}

/* ---------- Tampilkan layar ---------- */
function render() {
  const V = { landing: vLanding, kode: vKode, peta: vPeta, cerita: vCerita, A1: vA1, A2: vA2, A3: vA3, A4: vA4, A5: vA5,
    B: () => vLat('B'), C: () => vLat('C'), D: () => vLat('D'), probe: vProbe, refleksi: vRef, selesai: vSelesai,
    pin: vPin, ghome: vGuruHome, siap: vSiap, lapor: vLapor, data: vData };
  app.innerHTML = (V[view] || vLanding)();
  animasiMasuk();
  if (L.help) app.insertAdjacentHTML('beforeend', `<div class="ov" data-a="close"><div class="card" role="dialog" aria-modal="true" aria-label="Bantuan"><svg class="m" viewBox="0 0 120 130">${taraIsi('pikir')}</svg><div><h3>Petunjuk dari Tara</h3><p>${K().hint[view] || ''}</p><button class="btn" data-a="close">Oke, aku coba</button></div></div></div>`);
  if (ui.konfirm) app.insertAdjacentHTML('beforeend', `<div class="ov"><div class="card" role="alertdialog" aria-modal="true" aria-label="${esc(ui.konfirm.judul)}"><div><h3>${esc(ui.konfirm.judul)}</h3><p>${esc(ui.konfirm.isi)}</p><div class="row start"><button class="btn merah sm" data-a="kya">${esc(ui.konfirm.ya)}</button><button class="btn w sm" data-a="ktidak">Batal</button></div></div></div></div>`);
  /* Dialog terbuka: pindahkan fokus ke tombolnya supaya bisa langsung ditekan dengan keyboard */
  const tombolDialog = app.querySelector('.ov [data-a="close"].btn, .ov [data-a="ktidak"]');
  if (tombolDialog) tombolDialog.focus({ preventScroll: true });
}
/* Isi layar naik pelan hanya saat berpindah layar (atau soal probe), bukan setiap klik */
let kunciLayar = null;
function animasiMasuk() {
  const k = view === 'probe' && S.probe ? `probe-${S.probe.fase}-${S.probe.f}-${S.probe.i}` : view;
  if (k === kunciLayar) return;
  kunciLayar = k;
  app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter');
  clearTimeout(animasiMasuk.t); animasiMasuk.t = setTimeout(() => app.classList.remove('enter'), 450);
}

/* ---------- Periksa jawaban ---------- */
function check() {
  const k = view;
  if (k === 'A1') checkA1();
  else if (k === 'A2') checkA2();
  else if (k === 'A3') { if (checkPanel(K().lv.A, 'A3')) { L.ok = true; fbSet('ok', 'Panelnya benar!', K().a.okPanel); } }
  else if (k === 'A4') { if (checkKal(K().lv.A, 'A4')) { L.ok = true; fbSet('ok', 'Kalimatmu benar: ' + kalTeks(K().lv.A), K().a.okKal); } }
  else if (k === 'A5') {
    L.checked = true;
    if (K().a.retell[L.pick].ok) { L.ok = true; fbSet('ok', 'Penjelasanmu tepat!', 'Kamu menyebut jumlahnya dan alasannya.'); }
    else { S.retell = false; fbSet('no', 'Coba baca lagi', 'Lihat lagi kalimat matematikanya dan baca ceritanya. Kalimat mana yang menyebut jawaban dan alasan yang sama?'); }
  }
  else if (['B', 'C', 'D'].includes(k)) {
    const lv = K().lv[k];
    if (L.phase === 'panel') { if (checkPanel(lv, k)) { L = { phase: 'kal' }; fbSet('ok', 'Panelnya benar!', 'Sekarang susun kalimat matematikanya.'); } }
    else if (checkKal(lv, k)) { L.ok = true; fbSet('ok', 'Benar! ' + kalTeks(lv), k === 'D' ? 'Kamu memilih angka yang dibutuhkan saja. Hebat!' : K().okLat); }
  }
  render();
  const f = document.querySelector('.fb'); if (f && L.fb) f.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

/* ---------- Semua aksi tombol (atribut data-a) ---------- */
function act(a, v) {
  if (a[0] === 'p' && ['pmulai', 'ppilih', 'pjawab', 'planjut', 'pselesai'].includes(a)) { aksiProbe(a, v); return; }
  switch (a) {
    /* umum */
    case 'go': if (v === 'kode' && view === 'landing') S = siswaBaru(); if (v === 'pin') ui.pin = ''; go(v); break;
    case 'back': back(); break;
    case 'read': speak(readText()); break;
    case 'help': S.hints++; L.help = true; render(); break;
    case 'close': L.help = false; render(); break;
    case 'locked': toast(v ? `Pulau ini terbuka setelah Pulau ${v} selesai.` : 'Ikuti sesi dari guru dulu, ya.'); break;

    /* siswa */
    case 'kode': {
      const [kode, av, kelas, kel] = v.split('|'), s = sesiAktif();
      S = siswaBaru(); Object.assign(S, { kode, av: +av, kelas, kelompok: +kel });
      if (s) { S.sesi = s.sesi; S.rekam = SESI[s.sesi].rekam; S.langkah = [...SESI[s.sesi].langkah]; }
      else S.sk = pulauTerjauh();
      go('peta'); break;
    }
    /* latihan bebas: pilih pulau di peta, lalu mulai */
    case 'pulau': S.sk = v; render(); break;
    case 'mulaipulau': {
      /* hasil pulau sebelumnya sudah disimpan: mulai catatan baru supaya tidak terhitung dua kali */
      if (S.tersimpan) Object.assign(S, { err: { cocok: 0, urut: 0, tanya: 0, kalimat: 0, hitung: 0 }, first: {}, done: {}, ref: null, hints: 0, retell: true, tersimpan: false });
      go(layarMulai(S.sk)); break;
    }
    case 'mulai': go(S.langkah[S.idx] || 'refleksi'); break;
    case 'reset': { const ph = L.phase; L = {}; if (ph === 'kal') L.phase = 'kal'; render(); break; }
    case 'next': next(); break;
    case 'check': check(); break;
    case 's1': if (L.ok) break; L.sel = +v; L.checked = false; L.fb = null; render(); break;
    case 'p1':
      if (L.ok) break;
      if (L.sel === undefined) { toast('Pilih kalimatnya dulu, lalu gambarnya.'); break; }
      Object.keys(L.pairs).forEach(s => { if (L.pairs[s] === v) delete L.pairs[s]; });
      L.pairs[L.sel] = v; L.sel = undefined; L.checked = false; L.fb = null; render(); break;
    case 'e2':
      if (L.ok) break; L.checked = false; L.fb = null;
      if (L.ord.includes(v)) L.ord = L.ord.slice(0, L.ord.indexOf(v)); else if (L.ord.length < 3) L.ord.push(v);
      render(); break;
    case 'pt': if (L.ok) break; L.tile = L.tile === +v ? undefined : +v; render(); break;
    case 'box': {
      if (L.ok) break;
      if (L.tile === undefined) { toast('Pilih kartu angka dulu, lalu klik kotaknya.'); break; }
      const tiles = K().lv[lvOf(view)].ptiles;
      if (L.box[v]) { const old = tiles.findIndex((t, i) => t === L.box[v] && L.pused.includes(i)); L.pused = L.pused.filter(x => x !== old); }
      L.box[v] = tiles[L.tile]; L.pused.push(L.tile); L.tile = undefined; L.fb = null; render(); break;
    }
    case 'kt': if (L.ok) break; putKal(K().lv[lvOf(view)], +v); render(); break;
    case 'clr': if (L.ok) break; clrKal(+v); render(); break;
    case 'peek': L.peek = true; S.hints++; render(); break;
    case 'r5': if (L.ok) break; L.pick = +v; L.checked = false; L.fb = null; render(); break;
    case 'face': S.ref = +v; render(); break;
    case 'finish':
      if (S.rekam) simpanEntri(S);
      S.tersimpan = true;
      if (S.sesi > 0) tandaiSelesai(S.kode);
      go('selesai'); break;
    case 'ganti': S = siswaBaru(); go('kode'); break;
    case 'redo': { const { kode, av, kelas, kelompok, sk } = S; S = siswaBaru(); Object.assign(S, { kode, av, kelas, kelompok, sk }); go('cerita'); break; }
    case 'kepeta': if (!S.sesi) S.sk = pulauTerjauh(); go('peta'); break;

    /* guru */
    case 'pin':
      if (v === '⌫') ui.pin = ui.pin.slice(0, -1); else if (ui.pin.length < 4) ui.pin += v;
      if (ui.pin.length === 4) {
        if (ui.pin === PIN_GURU) { ui.pin = ''; ui.guru = true; go('ghome'); return; }
        toast('PIN belum tepat. Coba lagi.'); ui.pin = '';
      }
      render(); break;
    case 'sk': ui.siap.kelas = v; ui.siap.hadir = daftarKode(v, ui.siap.kelompok).map(k => k.k); render(); break;
    case 'sg': ui.siap.kelompok = +v; ui.siap.hadir = daftarKode(ui.siap.kelas, +v).map(k => k.k); render(); break;
    case 'ss': ui.siap.sesi = +v; render(); break;
    case 'sh': ui.siap.hadir = ui.siap.hadir.includes(v) ? ui.siap.hadir.filter(x => x !== v) : [...ui.siap.hadir, v]; render(); break;
    case 'smulai':
      mulaiSesiAktif({ kelas: ui.siap.kelas, kelompok: ui.siap.kelompok, sesi: ui.siap.sesi, hadir: [...ui.siap.hadir] });
      ui.guru = false; S = siswaBaru(); go('kode');
      toast(`Sesi ${ui.siap.sesi} dimulai. Serahkan laptop ke siswa.`); break;
    case 'sakhir': akhiriSesiAktif(); toast('Sesi diakhiri.'); render(); break;
    case 'lk': ui.lap.kelas = v; ui.lap.sel = null; render(); break;
    case 'lg': ui.lap.kelompok = +v; ui.lap.sel = null; render(); break;
    case 'row': ui.lap.sel = v; render(); break;
    case 'rb': if (ui.lap.cur) { simpanCatatan(ui.lap.cur, { rb: +v }); render(); } break;
    case 'copy': salin(ringkasan(), 'Ringkasan disalin.'); break;
    case 'cetak': window.print(); break;
    case 'unduh': unduhCSV(); break;
    case 'salincsv': salin(buatCSV(), 'Isi CSV disalin. Tempel ke Notepad lalu simpan sebagai .csv.'); break;
    case 'hapus': ui.konfirm = { judul: 'Hapus semua data di perangkat ini?', isi: 'Catatan sesi dan catatan guru di perangkat ini akan hilang dan tidak bisa dikembalikan. Pastikan sudah mengunduh CSV.', ya: 'Ya, hapus data' }; render(); break;
    case 'kya': hapusDataPerangkat(); ui.konfirm = null; toast('Data perangkat ini sudah dihapus.'); render(); break;
    case 'ktidak': ui.konfirm = null; render(); break;
  }
}

/* ---------- Pendengar kejadian ---------- */
app.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
  if (b.classList.contains('ov') && e.target !== b) return;
  act(b.dataset.a, b.dataset.v);
});
app.addEventListener('keydown', e => {
  /* Kotak panel dan baris tabel bukan <button>, jadi Enter/Spasi ditangani di sini */
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.bx.go, tr[data-a]')) { e.preventDefault(); act(e.target.dataset.a, e.target.dataset.v); }
});
/* Esc menutup dialog bantuan atau konfirmasi */
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (ui.konfirm) act('ktidak'); else if (L.help) act('close');
});

/* ---------- Seret dan lepas (pelengkap klik) ----------
   Elemen draggable membawa aksinya (data-a + data-v). Kotak tujuan menandai aksi
   yang diterima lewat data-drop. Saat dilepas, aksinya dijalankan sama seperti
   dua kali klik (pilih, lalu taruh), jadi pemeriksaan jawaban tidak berubah. */
let seret = null;
const bersihSeret = () => {
  seret = null; document.body.classList.remove('menyeret');
  app.querySelectorAll('.dragging, .over').forEach(x => x.classList.remove('dragging', 'over'));
};
const tujuanSeret = e => {
  if (!seret) return null;
  const t = e.target.closest('[data-drop]');
  return t && t.dataset.drop === seret.a ? t : null;
};
app.addEventListener('dragstart', e => {
  const t = e.target.closest('[draggable="true"][data-a]');
  if (!t || L.ok) { e.preventDefault(); return; }
  seret = { a: t.dataset.a, v: t.dataset.v };
  e.dataTransfer.effectAllowed = 'move';
  try { e.dataTransfer.setData('text/plain', t.textContent.trim()); } catch (x) { }
  t.classList.add('dragging'); document.body.classList.add('menyeret');
});
app.addEventListener('dragover', e => {
  const t = tujuanSeret(e); if (!t) return;
  e.preventDefault(); e.dataTransfer.dropEffect = 'move';
  if (!t.classList.contains('over')) { app.querySelectorAll('.over').forEach(x => x.classList.remove('over')); t.classList.add('over'); }
});
app.addEventListener('dragleave', e => {
  const t = e.target.closest('[data-drop]');
  if (t && !t.contains(e.relatedTarget)) t.classList.remove('over');
});
app.addEventListener('drop', e => {
  const t = tujuanSeret(e); if (!t) return;
  e.preventDefault();
  const s = seret; bersihSeret();
  if (s.a === 'pt') { L.tile = +s.v; act('box', t.dataset.v); }
  else if (s.a === 'kt') { putKal(K().lv[lvOf(view)], +s.v, +t.dataset.v); render(); }
  else if (s.a === 's1') { L.sel = +s.v; act('p1', t.dataset.v); }
});
app.addEventListener('dragend', bersihSeret);
app.addEventListener('input', e => {
  if (e.target.id === 'cat' && ui.lap.cur) simpanCatatan(ui.lap.cur, { t: e.target.value });
});
app.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'contoh') { store.set(KUNCI.contoh, t.checked); ui.lap.sel = null; render(); }
  else if (t.id === 'perangkat') { store.set(KUNCI.perangkat, t.value.trim() || 'Laptop 1'); toast('Nama perangkat disimpan.'); render(); }
  else if (t.id === 'impor' && t.files[0]) {
    const fr = new FileReader();
    fr.onload = () => {
      try { const h = gabungCSV(String(fr.result)); toast(`${h.baru} catatan sesi baru dan ${h.catBaru} catatan guru digabungkan.`); }
      catch (err) { toast('File tidak bisa dibaca. Pastikan file CSV berasal dari Ruparita.'); }
      render();
    };
    fr.readAsText(t.files[0]);
  }
});

render();
