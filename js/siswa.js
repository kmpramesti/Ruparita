/* =========================================================
   Ruparita — layar siswa: landing, pilih kode, peta belajar,
   storyboard Level A (5 langkah), latihan B–D, refleksi, selesai.
   Materi diambil dari skema aktif (S.sk) di skema.js.
   Setiap fungsi v...() mengembalikan HTML satu layar.
   ========================================================= */

const lvOf = st => st === 'cerita' ? 'A' : st[0];
const moodNow = () => L.fb?.t === 'ok' ? 'hore' : (L.fb ? 'pikir' : 'senyum');

/* ---------- Landing ---------- */
function vLanding() {
  const a = sesiAktif();
  return `<div class="hero"><main class="land">
  <div>
    <h1>Ruparita</h1>
    <h2>Pahami soal cerita lewat gambar</h2>
    <p>Langkah demi langkah, bersama Tara si anak harimau.</p>
    ${a ? `<div class="banner"><b>Sesi ${a.sesi} sedang berjalan</b><span>${esc(a.kelas)} · Kelompok ${a.kelompok} · ${SESI[a.sesi].nama}</span></div>` : ''}
    <div class="who">
      <button class="btn" data-a="go" data-v="kode">Aku Siswa ${I.arr}</button>
      <button class="btn w" data-a="go" data-v="pin">Saya Guru</button>
    </div>
  </div>
  </main></div>`;
}

/* ---------- Pilih kode ---------- */
function vKode() {
  const a = sesiAktif();
  const kelas = a ? a.kelas : '3A', kel = a ? a.kelompok : 1;
  const list = daftarKode(kelas, kel).filter(k => !a || a.hadir.includes(k.k));
  const sudah = a ? a.selesai : [];
  return `<main class="pg">
  <div class="top"><button class="ic" data-a="back" aria-label="Kembali">${I.back}</button><div><h2>Pilih kartumu</h2><div>Kelompok ${kel} · Kelas ${esc(kelas)}</div></div></div>
  ${a ? `<div class="banner ${a.sesi === 2 ? 'peraga' : ''}"><b>Sesi ${a.sesi}: ${SESI[a.sesi].nama}</b><span>${SESI[a.sesi].web}</span></div>`
      : `<div class="banner"><b>Latihan bebas</b></div>`}
  <div class="kgrid">${list.map(k => `<button class="kc ${sudah.includes(k.k) ? 'sudah' : ''}" data-a="kode" data-v="${k.k}|${k.a}|${esc(kelas)}|${kel}">${avatar(k.a)}<div><b>${k.k}</b><span>${k.n}</span></div>${sudah.includes(k.k) ? '<span class="ok">Sudah</span>' : ''}</button>`).join('')}</div>
</main>`;
}

/* ---------- Skema aktif dan kemajuan pulau ---------- */
const K = () => SK[S.sk || 'g'];
const LVS = ['A', 'B', 'C', 'D'];
const progres = sk => S.kode ? (ambilProgres(S.kode)[sk] || []) : [];
const levelSelesai = (sk, l) => !!S.done[sk + ':' + l] || progres(sk).includes(l);
const pulauSelesai = sk => LVS.every(l => levelSelesai(sk, l));
/* Pulau pertama selalu terbuka; pulau berikutnya terbuka setelah pulau sebelumnya selesai */
const terbuka = sk => { const i = SKEMA.indexOf(sk); return i <= 0 || pulauSelesai(SKEMA[i - 1]); };
/* Pulau terjauh yang sudah terbuka (dipakai saat siswa baru masuk peta) */
const pulauTerjauh = () => SKEMA.filter(terbuka).pop();
const layarMulai = sk => { const l = LVS.find(x => !levelSelesai(sk, x)); return !l || l === 'A' ? 'cerita' : l; };
const ikonPulau = sk => `<svg viewBox="0 0 40 40">${SK[sk].ikon}</svg>`;

/* ---------- Peta belajar ---------- */
function vPeta() {
  const sesiMode = S.sesi > 0, sk = S.sk, k = K();
  const pts = [[16, 62], [40, 34], [64, 66], [86, 36]];
  const meter = (n, total, satuan) => `<div class="meterlbl"><span>Kemajuanmu</span><b>${n} dari ${total} ${satuan}</b></div>
   <div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${n}" aria-label="${n} dari ${total} ${satuan} selesai"><span style="width:${n / total * 100}%"></span></div>`;

  /* Pulau di peta */
  const pulau = SKEMA.map((x, i) => {
    const [px, py] = pts[i], n = SK[x].nama, pos = `style="left:${px}%;top:${py}%"`;
    if (!terbuka(x)) return `<button class="st lock" ${pos} data-a="locked" data-v="${SK[SKEMA[i - 1]].nama}" aria-label="${n} (terkunci)"><span class="dot">${ikonPulau(x)}</span><span class="lk">${I.lock}</span><b>${n}</b></button>`;
    let selesai, aksi, pilih;
    if (sesiMode) {
      /* Sesi dari guru selalu memakai pulau Gabung */
      selesai = x === 'g' ? S.idx >= S.langkah.length : pulauSelesai(x);
      aksi = x === 'g' ? 'data-a="mulai"' : 'data-a="locked"';
      pilih = x === 'g';
    } else {
      selesai = pulauSelesai(x); aksi = `data-a="pulau" data-v="${x}"`; pilih = x === sk;
    }
    const label = pilih && !selesai ? '<span class="here">Mulai di sini</span>' : '';
    return `<button class="st ${selesai ? 'done' : ''} ${pilih ? 'now' : ''}" ${pos} ${aksi} aria-label="${n}${selesai ? ' (selesai)' : ''}${pilih ? ' (dipilih)' : ''}" ${pilih ? 'aria-current="true"' : ''}>${label}<span class="dot">${ikonPulau(x)}</span>${selesai ? `<span class="ck">${I.ok}</span>` : ''}<b>${n}</b></button>`;
  }).join('');

  /* Panel samping */
  let samping;
  if (sesiMode) {
    const nSesi = Math.min(S.idx, S.langkah.length);
    samping = `
   <span class="tag">Sesi ${S.sesi}</span>
   <h3>${SESI[S.sesi].nama}</h3>
   <p class="intro">${S.rekam ? 'Kerjakan satu per satu.' : 'Peragaan. Jawaban tidak dicatat.'}</p>
   ${meter(nSesi, S.langkah.length, 'langkah')}
   <ol class="langkahsesi">${S.langkah.map((l, i) => `<li class="${i < S.idx ? 'd' : (i === S.idx ? 'c' : '')}"><i><span>${i + 1}</span></i>${NAMA_LANGKAH[l]}${i < S.idx ? '<span class="sr"> (selesai)</span>' : ''}</li>`).join('')}</ol>
   <div class="go"><button class="btn" data-a="mulai">${S.idx ? 'Lanjutkan' : 'Mulai sesi'} ${I.arr}</button></div>`;
  } else {
    const done = LVS.filter(l => levelSelesai(sk, l)).length;
    const nextLv = LVS.find(l => !levelSelesai(sk, l));
    samping = `
   <span class="tag">Pulau ${k.nama}</span>
   <h3>${k.judul}</h3>
   <p class="intro">${k.intro}</p>
   ${meter(done, 4, 'level')}
   ${LVS.map(l => `<div class="lv ${levelSelesai(sk, l) ? 'done' : ''} ${l === nextLv ? 'cur' : ''}"><i>${l}</i><div><b class="nun">${k.lv[l].name}</b><small>${k.lv[l].help}</small></div><em>${levelSelesai(sk, l) ? 'Selesai ✓' : (l === nextLv ? 'Berikutnya' : '')}</em></div>`).join('')}
   <div class="go"><button class="btn" data-a="mulaipulau">${done ? (nextLv ? 'Lanjutkan' : 'Ulangi pulau') : 'Mulai belajar'} ${I.arr}</button></div>`;
  }

  return `<div class="bar"><button class="ic" data-a="back" aria-label="Kembali">${I.back}</button><div style="width:52px;height:52px;flex:none">${avatar(S.av)}</div><div class="bt"><b>Halo, ${esc(S.kode)}!</b><span>Peta belajar</span></div>
  <button class="pill" style="margin-left:auto" data-a="go" data-v="landing">Keluar</button></div>
  <main class="pg"><div class="mapside">
  <div>
  <div class="mapbox">
   <svg viewBox="0 0 1000 520" preserveAspectRatio="none" aria-hidden="true">
    <rect width="1000" height="520" fill="#CDEBF5"/>
    <circle cx="900" cy="70" r="34" fill="#FFD66B"/><circle cx="900" cy="70" r="50" fill="#FFD66B" opacity=".25"/>
    <path d="M0 210q120-70 260-20t250 0 260-40 230 20v350H0z" fill="#A8DCC5"/>
    <path d="M0 330q160-60 330-10t330 0 340-20v220H0z" fill="#86C9A8"/>
    <path d="M500 420q60-30 140-20t200 30" stroke="#8CCFE6" stroke-width="26" fill="none" stroke-linecap="round"/>
    <g fill="#fff"><ellipse cx="160" cy="70" rx="60" ry="18"/><ellipse cx="200" cy="58" rx="36" ry="18"/><ellipse cx="620" cy="60" rx="70" ry="16"/></g>
    <path d="M160 322Q280 120 400 177T640 343T860 187" stroke="#FFF4D6" stroke-width="30" fill="none" stroke-linecap="round"/>
    <path d="M160 322Q280 120 400 177T640 343T860 187" stroke="#F2B8A2" stroke-width="5" stroke-dasharray="3 20" fill="none" stroke-linecap="round"/>
    ${use('pohon', 40, 120, 90, 100)}${use('pohon', 520, 150, 70, 78)}${use('pohon', 900, 300, 80, 90)}${use('pohon', 300, 380, 70, 78)}
    <g fill="#FFD66B"><circle cx="120" cy="440" r="7"/><circle cx="460" cy="470" r="6"/><circle cx="760" cy="460" r="7"/></g>
    <g fill="#F2B8A2"><circle cx="138" cy="452" r="5"/><circle cx="742" cy="470" r="5"/></g>
   </svg>
   ${pulau}
  </div>
  <div class="legend" aria-hidden="true"><span><i class="now"></i>Dipilih</span><span><i></i>Terbuka</span><span><i class="done"></i>Selesai</span><span><i class="lock"></i>Belum dibuka</span></div>
  </div>
  <div class="card lvl">${samping}</div></div></main>`;
}

/* ---------- Kerangka layar aktivitas ---------- */
function chips() {
  const cur = lvOf(view), urut = ['cerita', ...SEQ];
  return `<div class="chips" aria-label="Kemajuan level">${LVS.map(l => { const d = levelSelesai(S.sk, l); return `<span class="chip ${l === cur ? 'c' : (d ? 'd' : '')}" title="Level ${l}${l === cur ? ' (sekarang)' : (d ? ' (selesai)' : '')}">${l}</span>${l === 'A' && cur === 'A' ? `<span class="sdots">${['cerita', 'A1', 'A2', 'A3', 'A4', 'A5'].map(s => `<u class="${s === view ? 'c' : (urut.indexOf(s) < urut.indexOf(view) ? 'd' : '')}"></u>`).join('')}</span>` : ''}`; }).join('')}</div>`;
}
function shell({ title, sub, story, work, mood, say, foot }) {
  if (!S.rekam) sub += ' · Peragaan';
  return `<header class="bar"><button class="ic" data-a="back" aria-label="Kembali ke peta">${I.back}</button>
  <div class="bt"><b>${title}</b><span>${sub}</span></div>${chips()}
  <button class="pill ${ui.bicara ? 'on' : ''}" data-a="read">${I.spk} Bacakan</button>
  <button class="pill" data-a="help">${I.help} Bantuan</button></header>
  <main class="act"><section class="card story" aria-label="Cerita soal">${story}</section><section class="card work" aria-label="Kegiatan">${work}<div class="fb ${L.fb ? L.fb.t : ''}" role="status" aria-live="polite">${L.fb ? `${L.fb.t === 'ok' ? I.ok : I.bulb}<div><b>${L.fb.h}</b>${L.fb.m}</div>` : ''}</div></section></main>
  <footer class="foot"><div class="tara">${tara(mood || 'senyum')}<div class="bub">${say}</div></div>${foot}</footer>`;
}
/* Kalimat Tara: skema boleh punya kalimat sendiri, kalau tidak pakai yang umum */
const sayOf = v => (K().say && K().say[v]) || SAY[v] || '';
const subA = () => `Pulau ${K().nama} · Level A`;
function storyA(hl) {
  const lv = K().lv.A;
  return `<span class="tag">${lv.help}</span>
  ${K().a.ill}
  ${lv.sents.map((s, i) => `<div class="sent ${hl === i ? 'hl' : ''}"><i>${i + 1}</i><p>${s}</p></div>`).join('')}
  ${tanya(lv.q)}`;
}
/* Kotak pertanyaan: diberi label "Ditanya" supaya beda dari kalimat yang diketahui */
const tanya = q => `<p class="q"><span class="ql">Ditanya</span><span>${q}</span></p>`;
function fbSet(t, h, m) { L.fb = { t, h, m }; }
/* Teks benar/salah untuk pembaca layar (tanda ✓/✕ dari CSS hanya terlihat) */
const statusSr = ok => `<span class="sr">${ok ? ' (benar)' : ' (belum tepat)'}</span>`;
/* Catat percobaan pertama per langkah, dengan awalan skema (mis. 'p:A1') */
function firstTry(k, ok) { const key = S.sk + ':' + k; if (S.first[key] === undefined) S.first[key] = ok; }
const footBtns = (ok, ready) => `<div class="row end">${ok
  ? `<button class="btn" data-a="next">Lanjut ${I.arr}</button>`
  : `<button class="btn" data-a="check" ${ready ? '' : 'disabled'}>Periksa</button>`}</div>`;
/* Kalimat matematika sebagai teks, mis. "8 − 3 = 5" */
const kalTeks = lv => `${lv.kal[0]} ${lv.kal[1]} ${lv.kal[2]} = ${lv.kal[3]}`;
/* Isi panel dengan jawaban; tanda ? diganti hasil kalau sudah benar */
const panelJawab = (lv, isi) => Object.fromEntries(Object.entries(lv.ans).map(([k, v]) => [k, v === '?' && isi ? String(lv.kal[3]) : v]));

/* ---------- Pengenalan cerita ---------- */
function vCerita() {
  const tokoh = K().a.tokoh.map(([id, w, h, n]) => `<div class="slot f tokoh"><svg viewBox="0 0 ${w} ${h}" width="${Math.round(64 * w / h)}" height="64" aria-hidden="true">${use(id, 0, 0, w, h)}</svg>${n}</div>`).join('');
  return shell({ title: `Pulau ${K().nama} · Level A`, sub: 'Kenali ceritanya', story: storyA(),
    work: `<h3>Ayo kenali ceritanya</h3><p class="ins">Siapa saja yang ada di cerita?</p>
    <div class="slots">${tokoh}</div>`,
    mood: 'senyum', say: 'Halo! Aku Tara. Tekan tombol Bacakan kalau mau mendengar ceritanya.',
    foot: `<div class="row"><button class="btn" data-a="next">Mulai ${I.arr}</button></div>` });
}

/* ---------- Langkah 1: pasangkan kalimat dan gambar ---------- */
function vA1() {
  const PICS = K().a.pics, sents = K().lv.A.sents;
  L.pairs = L.pairs || {}; const sel = L.sel;
  const picOf = s => L.pairs[s];
  const sentOfPic = p => Object.keys(L.pairs).find(s => L.pairs[s] === p);
  const ready = Object.keys(L.pairs).length === 3;
  const st = ok => L.checked ? (ok ? 'ok' : 'no') : '';
  return shell({ title: 'Langkah 1 · ' + STEPNAME.A1, sub: subA(), story: storyA(sel !== undefined ? +sel : null),
    work: `<div class="whead"><div><h3>Pasangkan kalimat dengan gambar</h3><p class="ins">Klik kalimat, lalu gambar yang cocok.</p></div><button class="reset" data-a="reset">${I.rst} Ulangi</button></div>
    <div class="pair"><div class="col">${sents.map((s, i) => `<button class="cd ${String(sel) === String(i) ? 'sel' : ''} ${picOf(i) !== undefined ? 'pr' : ''} ${L.checked ? st(PICS.find(p => p.id === picOf(i))?.s === i) : ''}" data-a="s1" data-v="${i}" ${L.ok ? '' : 'draggable="true"'} aria-pressed="${String(sel) === String(i)}">${s}${picOf(i) !== undefined ? `<span class="n">${i + 1}</span>` : ''}${L.checked ? statusSr(PICS.find(p => p.id === picOf(i))?.s === i) : ''}</button>`).join('')}</div>
    <div class="col">${PICS.map(p => { const s = sentOfPic(p.id); return `<button class="cd pic ${s !== undefined ? 'pr' : ''} ${L.checked && s !== undefined ? st(+s === p.s) : ''}" data-a="p1" data-v="${p.id}" ${L.ok ? '' : 'data-drop="s1"'} aria-label="${p.alt}${s !== undefined ? ', dipasangkan dengan kalimat ' + (+s + 1) : ''}">${p.svg}${s !== undefined ? `<span class="n">${+s + 1}</span>` : ''}</button>`; }).join('')}</div></div>`,
    mood: moodNow(), say: sayOf('A1'), foot: footBtns(L.ok, ready) });
}
function checkA1() {
  const PICS = K().a.pics;
  const wrong = [0, 1, 2].filter(i => PICS.find(p => p.id === L.pairs[i])?.s !== i);
  L.checked = true;
  if (wrong.length) { S.err.cocok++; firstTry('A1', false); fbSet('no', 'Hampir!', `Kalimat yang bergaris merah belum cocok. ${K().a.a1Hint} Klik kalimatnya, lalu pilih gambar lain.`); }
  else { firstTry('A1', true); L.ok = true; fbSet('ok', 'Cocok semua!', 'Setiap kalimat sudah punya gambarnya.'); }
}

/* ---------- Langkah 2: urutkan kejadian ---------- */
function vA2() {
  const EVS = K().a.evs;
  L.ord = L.ord || [];
  return shell({ title: 'Langkah 2 · ' + STEPNAME.A2, sub: subA(), story: storyA(),
    work: `<div class="whead"><div><h3>Apa yang terjadi lebih dulu?</h3><p class="ins">Klik kejadian sesuai urutannya.</p></div><button class="reset" data-a="reset">${I.rst} Ulangi</button></div>
    <div class="slots">${[0, 1, 2].map(i => { const e = EVS.find(x => x.id === L.ord[i]); return `<div class="slot ${e ? 'f' : ''} ${L.checked && e ? (e.o === i ? 'ok' : 'no') : ''}"><b>${['Pertama', 'Lalu', 'Terakhir'][i]}</b>${e ? e.t : ''}${L.checked && e ? statusSr(e.o === i) : ''}</div>`; }).join('')}</div>
    <div class="evs">${EVS.map(e => `<button class="cd ev ${L.ord.includes(e.id) ? 'sel' : ''}" data-a="e2" data-v="${e.id}" aria-pressed="${L.ord.includes(e.id)}">${e.svg}${e.t}${L.ord.includes(e.id) ? `<span class="n">${L.ord.indexOf(e.id) + 1}</span>` : ''}</button>`).join('')}</div>`,
    mood: moodNow(), say: sayOf('A2'), foot: footBtns(L.ok, L.ord.length === 3) });
}
function checkA2() {
  const EVS = K().a.evs;
  L.checked = true;
  const ok = L.ord.every((id, i) => EVS.find(e => e.id === id).o === i);
  if (!ok) { S.err.urut++; firstTry('A2', false); fbSet('no', 'Coba lagi, ya', `Urutannya belum pas. ${K().a.a2Hint} Tekan Ulangi lalu susun lagi.`); }
  else { firstTry('A2', true); L.ok = true; fbSet('ok', 'Urutannya benar!', K().a.a2Ok); }
}

/* ---------- Panel skema (model batang) ----------
   Kotak atas = keseluruhan, dua kotak bawah = bagian. Lebar kotak bawah mengikuti angkanya. */
function panel(lv, vals, opts = {}) {
  const n = x => /^\d+$/.test(x || '') ? +x : null;
  const a = n(vals.p1), b = n(vals.p2);
  const cols = (a && b && K() !== SK.k) ? `${a}fr ${b}fr` : '1fr 1fr';
  const icons = (x, id) => (lv.ic && n(x) && n(x) <= 12) ? `<span class="ico">${Array.from({ length: n(x) }, () => `<svg viewBox="0 0 40 40">${use(id, 0, 0, 40, 40)}</svg>`).join('')}</span>` : '';
  const bx = (key, cls, label, icon) => {
    const v = vals[key], pre = opts.pre && opts.pre[key];
    const go = opts.edit && !pre ? 'go' : '';
    return `<div class="bx ${cls} ${v ? 'f' : ''} ${pre ? 'pre' : ''} ${go}" ${go ? `data-a="box" data-v="${key}" data-drop="pt" role="button" tabindex="0" aria-label="Kotak ${label}${v ? ', berisi ' + v : ', kosong'}"` : ''}><small>${label}</small>${v ? `<b>${v}</b>` : '<b class="kosong" aria-hidden="true">_</b>'}${icon ? icons(v, icon) : ''}</div>`;
  };
  /* armed: kartu sudah dipilih, kotak yang bisa diisi ikut menyala */
  const armed = opts.edit && L.tile !== undefined ? 'armed' : '';
  return `<div class="bm ${armed}" style="grid-template-columns:${cols}">${bx('t', 't', lv.lab[2])}${bx('p1', '', lv.lab[0], lv.ic && lv.ic[0])}${bx('p2', '', lv.lab[1], lv.ic && lv.ic[1])}</div>`;
}
/* Ubin bisa diklik atau diseret (draggable) ke kotak tujuan */
function tilesHtml(list, act, used) {
  return `<div class="tiles">${list.map((t, i) => used.includes(i) ? '' : `<button class="tile ${/[+−×]/.test(t) ? 'op' : ''} ${L.tile === i ? 'on' : ''}" data-a="${act}" data-v="${i}" draggable="true" aria-pressed="${L.tile === i}" aria-label="Ubin ${t === '?' ? 'tanda tanya' : t}">${t}</button>`).join('')}</div>`;
}
function checkPanel(lv, key) {
  const p = L.box, w = lv.ans;
  const qPos = Object.keys(w).find(k => w[k] === '?');
  if (p[qPos] !== '?') { S.err.tanya++; firstTry(key + 'p', false); fbSet('no', 'Coba lihat lagi', 'Tanda ? diletakkan di kotak yang ditanyakan. Baca lagi pertanyaannya: apa yang belum kita tahu?'); return false; }
  const sama = (x, y) => [...x].sort().join() === [...y].sort().join();
  const ok = lv.tukar && qPos === 't' ? sama([p.p1, p.p2], [w.p1, w.p2]) : ['t', 'p1', 'p2'].every(k => p[k] === w[k]);
  if (!ok) { S.err.cocok++; firstTry(key + 'p', false); fbSet('no', 'Hampir!', 'Angka di kotak belum cocok dengan cerita. Baca lagi kalimatnya, lalu cocokkan angkanya.'); return false; }
  firstTry(key + 'p', true); return true;
}
function checkKal(lv, key) {
  const [a, op, b, c] = L.sl, w = lv.kal;
  /* tambah dan kali boleh ditukar urutan angkanya, kurang tidak */
  const angkaOk = ['+', '×'].includes(w[1]) ? [a, b].sort().join() === [w[0], w[2]].sort().join() : a === w[0] && b === w[2];
  if (op !== w[1] || !angkaOk) {
    S.err.kalimat++; firstTry(key, false);
    fbSet('no', 'Coba perhatikan lagi', op !== w[1] ? K().opHint : (lv.angkaHint || 'Angka yang dipakai belum tepat. Lihat lagi panelnya: angka mana yang ada di kotak?'));
    return false;
  }
  if (c !== w[3]) { S.err.hitung++; firstTry(key, false); fbSet('no', 'Kalimatnya sudah benar!', 'Tinggal hitungannya. Coba hitung lagi pelan-pelan, boleh pakai jari atau gambar.'); return false; }
  firstTry(key, true); return true;
}
function kalHtml(lv) {
  L.sl = L.sl || [null, null, null, null];
  const s = (i, op) => `<button class="s4 ${op ? 'op' : ''} ${L.sl[i] ? 'f' : ''}" data-a="clr" data-v="${i}" ${L.ok ? '' : 'data-drop="kt"'} aria-label="Kotak ${op ? 'tanda' : 'angka'} ${i + 1}${L.sl[i] ? ', berisi ' + L.sl[i] + '. Klik untuk menghapus' : ', kosong'}">${L.sl[i] || ''}</button>`;
  return `<p class="lbl">Kalimat matematika</p><div class="sent4">${s(0)}${s(1, 1)}${s(2)}<span class="eq">=</span>${s(3)}</div>
  ${L.ok ? '' : `<p class="lbl">Ubin angka dan tanda</p>${tilesHtml(lv.ktiles, 'kt', L.used || [])}`}`;
}
/* Isi kotak kalimat. at = kotak tujuan saat ubin diseret; tanpa at, ubin masuk ke kotak kosong berikutnya. */
function putKal(lv, i, at) {
  const t = lv.ktiles[i], isOp = /[+−×]/.test(t);
  let slot;
  if (at != null) {
    if ((at === 1) !== isOp) { toast(isOp ? 'Tanda diletakkan di kotak tengah.' : 'Angka diletakkan di kotak angka.'); return; }
    if (L.sl[at]) clrKal(at);
    slot = at;
  } else slot = isOp ? (L.sl[1] ? null : 1) : [0, 2, 3].find(x => !L.sl[x]);
  if (slot == null) return;
  L.sl[slot] = t; L.slIdx = L.slIdx || {}; L.slIdx[slot] = i; L.used = [...(L.used || []), i]; L.fb = null;
}
function clrKal(slot) {
  if (!L.sl[slot]) return;
  L.used = (L.used || []).filter(x => x !== L.slIdx[slot]); L.sl[slot] = null; L.fb = null;
}

/* ---------- Langkah 3: isi panel ---------- */
function vA3() {
  const lv = K().lv.A; L.box = L.box || {}; L.pused = L.pused || [];
  const ready = L.box.p1 && L.box.p2 && L.box.t;
  return shell({ title: 'Langkah 3 · ' + STEPNAME.A3, sub: subA(), story: storyA(),
    work: `<div class="whead"><div><h3>Mana yang sudah diketahui? Mana yang dicari?</h3><p class="ins">Tanda <b>?</b> untuk yang kita cari.</p></div><button class="reset" data-a="reset">${I.rst} Ulangi</button></div>
    ${panel(lv, L.box, { edit: !L.ok })}${L.ok ? '' : tilesHtml(lv.ptiles, 'pt', L.pused)}`,
    mood: moodNow(), say: sayOf('A3'), foot: footBtns(L.ok, ready) });
}
/* ---------- Langkah 4: susun kalimat matematika ---------- */
function vA4() {
  const lv = K().lv.A; const ready = L.sl && L.sl.every(Boolean);
  return shell({ title: 'Langkah 4 · ' + STEPNAME.A4, sub: subA(), story: storyA(),
    work: `<div class="whead"><div><h3>Ubah panel menjadi kalimat matematika</h3><p class="ins">Klik kotak untuk menghapus isinya.</p></div><button class="reset" data-a="reset">${I.rst} Ulangi</button></div>
    ${panel(lv, panelJawab(lv, L.ok))}${kalHtml(lv)}`,
    mood: moodNow(), say: sayOf('A4'), foot: footBtns(L.ok, ready) });
}
/* ---------- Langkah 5: ceritakan kembali ---------- */
function vA5() {
  return shell({ title: 'Langkah 5 · ' + STEPNAME.A5, sub: subA(), story: storyA(),
    work: `<h3>Ceritakan kembali jawabanmu</h3><p class="ins">Kalimat mana yang paling tepat menjelaskan jawabannya?</p>
    <div class="sent4"><span class="tag hasilkal">${kalTeks(K().lv.A)}</span></div>
    <div class="opts">${K().a.retell.map((r, i) => `<button class="cd ${L.pick === i ? 'sel' : ''} ${L.checked && L.pick === i ? (r.ok ? 'ok' : 'no') : ''}" data-a="r5" data-v="${i}">${r.t}</button>`).join('')}</div>
    <p class="catatan">Ceritakan juga jawabanmu dengan suara keras kepada temanmu.</p>`,
    mood: moodNow(), say: sayOf('A5'), foot: footBtns(L.ok, L.pick !== undefined) });
}

/* ---------- Latihan Level B, C, D ---------- */
function storyLv(k) {
  const lv = K().lv[k];
  const isi = lv.sents ? lv.sents.map((s, i) => `<div class="sent"><i>${i + 1}</i><p>${s}</p></div>`).join('')
    : `<p${lv.ill ? '' : ' style="font-size:21px;line-height:1.6;margin-top:14px"'}>${lv.text}</p>`;
  return `<span class="tag">${lv.help}</span>${lv.ill || ''}${isi}${tanya(lv.q)}`;
}
function vLat(k) {
  const lv = K().lv[k];
  if (!L.phase) { L.phase = k === 'D' ? 'kal' : 'panel'; L.box = { ...(lv.pre || {}) }; L.pused = []; }
  let work, ready;
  if (L.phase === 'panel') {
    ready = L.box.p1 && L.box.p2 && L.box.t;
    work = `<div class="whead"><div><h3>Isi panel ${K().nama}</h3><p class="ins">Pilih kartu, lalu klik kotaknya.</p></div><button class="reset" data-a="reset">${I.rst} Ulangi</button></div>
     ${panel(lv, L.box, { edit: true, pre: lv.pre })}${tilesHtml(lv.ptiles, 'pt', L.pused)}`;
  } else {
    ready = L.sl && L.sl.every(Boolean);
    const showPanel = k !== 'D' || L.peek;
    work = `<div class="whead"><div><h3>Susun kalimat matematika</h3><p class="ins">${k === 'D' ? 'Pilih hanya angka yang dibutuhkan.' : 'Lihat panelmu, lalu susun kalimatnya.'}</p></div><button class="reset" data-a="reset">${I.rst} Ulangi</button></div>
     ${showPanel ? panel(lv, panelJawab(lv, L.ok)) : `<button class="pill" data-a="peek" style="margin-bottom:14px">Lihat panel bantuan</button>`}${kalHtml(lv)}`;
  }
  return shell({ title: `${lv.name} · Latihan`, sub: `Pulau ${K().nama}`, story: storyLv(k), work,
    mood: moodNow(), say: sayOf(k), foot: footBtns(L.ok, ready) });
}

/* ---------- Refleksi dan selesai ---------- */
function vRef() {
  return `<header class="bar"><button class="ic" data-a="back" aria-label="Kembali ke peta">${I.back}</button><div class="bt"><b>Refleksi</b><span>${S.sesi ? 'Sesi ' + S.sesi : 'Pulau ' + K().nama}</span></div></header>
  <main class="center"><div class="maskot">${tara('senyum')}</div><h2>Bagaimana perasaanmu belajar hari ini?</h2><p class="lead">Tidak ada jawaban yang salah.</p>
  <div class="faces" role="radiogroup" aria-label="Perasaanmu">${FACES.map((f, i) => `<button class="face ${S.ref === i ? 'on' : ''}" role="radio" aria-checked="${S.ref === i}" data-a="face" data-v="${i}">${faceSvg(i)}${f}</button>`).join('')}</div>
  <button class="btn" data-a="finish" ${S.ref == null ? 'disabled' : ''}>Selesai ${I.arr}</button></main>`;
}
/* Ringkasan latihan untuk siswa di pulau ini: langkah yang langsung benar dan yang perlu dilatih lagi.
   Memakai catatan percobaan pertama (S.first), tanpa skor atau peringkat. */
function hasilLatihan() {
  const k = KUNCI_FIRST.filter(x => S.first[S.sk + ':' + x] !== undefined);
  if (!k.length) return '';
  const lancar = k.filter(x => S.first[S.sk + ':' + x]), latih = k.filter(x => !S.first[S.sk + ':' + x]);
  const daftar = (arr, kosong) => arr.length ? `<ul>${arr.map(x => `<li>${NAMA_FIRST[x]}</li>`).join('')}</ul>` : `<p class="kosong">${kosong}</p>`;
  return `<div class="hasil">
   <div><h3>${I.ok}Langsung benar</h3>${daftar(lancar, 'Tidak apa-apa, semua langkah sudah kamu coba.')}</div>
   <div class="latih"><h3>${I.rst.replace('stroke="#4776D0"', 'stroke="#263858"')}Ayo latih lagi</h3>${daftar(latih, 'Semua langkah langsung benar. Hebat!')}</div>
  </div>`;
}
const lencana = sk => `<svg viewBox="0 0 60 60" width="56" height="56" aria-hidden="true"><circle cx="30" cy="30" r="27" fill="#FFD66B"/><circle cx="30" cy="30" r="20" fill="#fff"/><svg x="16" y="16" width="28" height="28" viewBox="0 0 40 40">${SK[sk].ikon}</svg></svg>`;
function vSelesai() {
  if (S.sesi > 0) {
    const n = S.langkah.length;
    return `<main class="center"><div class="maskot besar">${tara('hore')}</div><h2>Hebat, ${esc(S.kode)}!</h2>
    <p class="lead">Kamu sudah menyelesaikan Sesi ${S.sesi}: ${SESI[S.sesi].nama}.</p>
    <div class="stars" aria-hidden="true">${S.langkah.map(() => star(true)).join('')}</div><div class="muted">${n} langkah selesai</div>
    ${hasilLatihan()}
    <div class="badge">${I.ok.replace('<svg', '<svg width="40" height="40"')}<div><b class="nun">Berikan laptop kepada temanmu</b></div></div>
    <div class="row"><button class="btn" data-a="ganti">Ganti siswa ${I.arr}</button></div></main>`;
  }
  const sk = S.sk, k = K(), tuntas = pulauSelesai(sk);
  const n = LVS.filter(l => levelSelesai(sk, l)).length;
  const berikut = SKEMA[SKEMA.indexOf(sk) + 1];
  const pulauBaru = tuntas && berikut ? `<div class="badge baru">${lencana(berikut)}<div><b class="nun">Pulau ${SK[berikut].nama} terbuka!</b><div class="muted">${SK[berikut].intro}</div></div></div>` : '';
  return `<main class="center"><div class="maskot besar">${tara('hore')}</div><h2>Hebat, ${esc(S.kode || '')}!</h2>
  <p class="lead">${tuntas ? `Pulau ${k.nama} sudah kamu jelajahi.` : `Kamu sudah berlatih di Pulau ${k.nama}.`}</p>
  <div class="stars" aria-hidden="true">${LVS.map(l => star(levelSelesai(sk, l))).join('')}</div><div class="muted">${n} dari 4 level selesai</div>
  ${hasilLatihan()}
  ${tuntas ? `<div class="badge">${lencana(sk)}<div><b class="nun">Lencana Penjelajah ${k.nama}</b></div></div>` : ''}
  ${pulauBaru}
  <div class="row"><button class="btn w" data-a="redo">Ulangi materi</button><button class="btn" data-a="kepeta">Kembali ke peta ${I.arr}</button></div></main>`;
}
