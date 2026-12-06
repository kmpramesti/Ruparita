/* =========================================================
   Ruparita — ikon, maskot Tara, avatar, dan ilustrasi SVG
   ========================================================= */

const I = {
  back: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#263858" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  spk: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#263858" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#FFD66B"/><path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11"/></svg>',
  help: '<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#A8DCC5"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7" stroke="#263858" stroke-width="2.3" fill="none" stroke-linecap="round"/><circle cx="12" cy="17" r="1.3" fill="#263858"/></svg>',
  ok: '<svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="13" fill="#2F7D5B"/><path d="M8 14.5l4 4 8-9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  bulb: '<svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="13" fill="#B4532F"/><path d="M14 6a5.5 5.5 0 0 0-3 10.1V18h6v-1.9A5.5 5.5 0 0 0 14 6z" fill="#FFD66B"/><rect x="11" y="19.5" width="6" height="2.2" rx="1" fill="#fff"/></svg>',
  rst: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4776D0" stroke-width="2.6" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>',
  arr: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="10" rx="2.5" fill="#B9C0CD"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke="#B9C0CD" stroke-width="2.5" fill="none"/></svg>',
  sesi: '<svg viewBox="0 0 52 52"><rect x="4" y="8" width="44" height="40" rx="10" fill="#E4ECFA"/><rect x="4" y="8" width="44" height="12" rx="6" fill="#4776D0"/><circle cx="17" cy="32" r="5" fill="#FFD66B"/><circle cx="35" cy="32" r="5" fill="#A8DCC5"/><path d="M15 4v8M37 4v8" stroke="#263858" stroke-width="4" stroke-linecap="round"/></svg>',
  lapor: '<svg viewBox="0 0 52 52"><rect x="6" y="4" width="40" height="44" rx="10" fill="#FFF1C7"/><rect x="14" y="28" width="6" height="12" rx="2" fill="#4776D0"/><rect x="24" y="20" width="6" height="20" rx="2" fill="#B4532F"/><rect x="34" y="14" width="6" height="26" rx="2" fill="#2F7D5B"/></svg>',
  data: '<svg viewBox="0 0 52 52"><ellipse cx="26" cy="12" rx="18" ry="7" fill="#A8DCC5"/><path d="M8 12v26c0 4 8 7 18 7s18-3 18-7V12" fill="#E9F6EF"/><path d="M8 24c0 4 8 7 18 7s18-3 18-7M8 36c0 4 8 7 18 7s18-3 18-7" stroke="#2F7D5B" stroke-width="2.5" fill="none"/></svg>'
};

const star = on => `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" fill="${on ? '#FFD66B' : '#E3E6EC'}" stroke="${on ? '#E3B743' : '#CDD2DB'}" stroke-width="1.4" stroke-linejoin="round"/></svg>`;

/* Pembantu: pakai simbol dari sprite di index.html */
const use = (id, x, y, w, h) => `<use href="#${id}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const rowOf = (id, n, x, y, s, gap) => Array.from({ length: n }, (_, i) => use(id, x + i * (s + gap), y, s, s)).join('');

/* Maskot Tara si anak harimau. mood: senyum | pikir | hore */
function tara(mood) {
  const mouth = mood === 'pikir' ? '<ellipse cx="60" cy="88" rx="4" ry="4.5" fill="#263858"/>'
    : mood === 'hore' ? '<path d="M48 84q12 16 24 0z" fill="#263858"/><path d="M53 90q7 5 14 0" fill="#F2B8A2"/>'
    : '<path d="M50 84q10 9 20 0" stroke="#263858" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
  const eyeY = mood === 'pikir' ? 60 : 63;
  const arm = mood === 'hore'
    ? '<ellipse cx="104" cy="92" rx="10" ry="15" fill="#F29A4A" transform="rotate(25 104 92)"/><ellipse cx="16" cy="92" rx="10" ry="15" fill="#F29A4A" transform="rotate(-25 16 92)"/>'
    : '<ellipse cx="104" cy="96" rx="10" ry="14" fill="#F29A4A" transform="rotate(30 104 96)"/>';
  return `<svg viewBox="0 0 120 130" aria-hidden="true"><ellipse cx="60" cy="126" rx="34" ry="4" fill="#263858" opacity=".1"/>${arm}<ellipse cx="60" cy="110" rx="32" ry="20" fill="#F29A4A"/><ellipse cx="60" cy="114" rx="18" ry="13" fill="#FFF4E6"/><circle cx="26" cy="32" r="14" fill="#F29A4A"/><circle cx="94" cy="32" r="14" fill="#F29A4A"/><circle cx="26" cy="32" r="7" fill="#F2B8A2"/><circle cx="94" cy="32" r="7" fill="#F2B8A2"/><circle cx="60" cy="64" r="40" fill="#F29A4A"/><path d="M28 86a40 40 0 0 0 64 0a44 36 0 0 1-64 0z" fill="#E07F2F"/><path d="M52 26l3 10M60 24v11M68 26l-3 10M22 58l9 3M98 58l-9 3" stroke="#8A4B1E" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="60" cy="82" rx="22" ry="16" fill="#FFF4E6"/><ellipse cx="45" cy="${eyeY}" rx="5.5" ry="6.5" fill="#263858"/><ellipse cx="75" cy="${eyeY}" rx="5.5" ry="6.5" fill="#263858"/><circle cx="47" cy="${eyeY - 2}" r="1.8" fill="#fff"/><circle cx="77" cy="${eyeY - 2}" r="1.8" fill="#fff"/><circle cx="34" cy="76" r="5" fill="#F2B8A2"/><circle cx="86" cy="76" r="5" fill="#F2B8A2"/><path d="M55 74h10l-5 5z" fill="#263858" stroke="#263858" stroke-width="2" stroke-linejoin="round"/>${mouth}</svg>`;
}
/* Isi SVG Tara tanpa pembungkus, untuk ditempel di dalam SVG lain */
const taraIsi = mood => tara(mood).replace(/^<svg[^>]*>|<\/svg>$/g, '');

/* Avatar hewan untuk kode siswa (6 variasi) */
const AV = [
  { c: '#F5B26B', e: 'tri' }, { c: '#F4EEF2', e: 'long' }, { c: '#B9835A', e: 'round' },
  { c: '#B8BEC8', e: 'big' }, { c: '#F08A4B', e: 'tri' }, { c: '#8DC96B', e: 'frog' }];
function avatar(i) {
  const v = AV[i % AV.length];
  const ear = {
    tri: `<path d="M14 30L20 6l14 16zM66 30L60 6 46 22z" fill="${v.c}"/>`,
    long: `<ellipse cx="28" cy="14" rx="7" ry="18" fill="${v.c}"/><ellipse cx="52" cy="14" rx="7" ry="18" fill="${v.c}"/><ellipse cx="28" cy="14" rx="3" ry="12" fill="#F2B8A2"/><ellipse cx="52" cy="14" rx="3" ry="12" fill="#F2B8A2"/>`,
    round: `<circle cx="18" cy="18" r="10" fill="${v.c}"/><circle cx="62" cy="18" r="10" fill="${v.c}"/>`,
    big: `<circle cx="14" cy="24" r="15" fill="${v.c}"/><circle cx="66" cy="24" r="15" fill="${v.c}"/><circle cx="14" cy="24" r="8" fill="#F4EEF2"/><circle cx="66" cy="24" r="8" fill="#F4EEF2"/>`,
    frog: `<circle cx="24" cy="20" r="12" fill="${v.c}"/><circle cx="56" cy="20" r="12" fill="${v.c}"/>`
  }[v.e];
  const eyes = v.e === 'frog'
    ? '<circle cx="24" cy="20" r="6" fill="#fff"/><circle cx="56" cy="20" r="6" fill="#fff"/><circle cx="24" cy="21" r="3.2" fill="#263858"/><circle cx="56" cy="21" r="3.2" fill="#263858"/>'
    : '<circle cx="30" cy="40" r="3.5" fill="#263858"/><circle cx="50" cy="40" r="3.5" fill="#263858"/><ellipse cx="40" cy="50" rx="4" ry="3" fill="#263858"/>';
  return `<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="44" r="36" fill="#FFF1C7"/>${ear}<circle cx="40" cy="44" r="26" fill="${v.c}"/>${eyes}<path d="M33 56q7 6 14 0" stroke="#263858" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`;
}

/* Wajah refleksi 0 (sulit sekali) sampai 4 (senang sekali) */
function faceSvg(n) {
  const m = ['<path d="M24 46q10-10 20 0" stroke="#263858" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    '<path d="M25 45q9-5 18 0" stroke="#263858" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    '<path d="M25 44h18" stroke="#263858" stroke-width="3.5" stroke-linecap="round"/>',
    '<path d="M24 41q10 8 20 0" stroke="#263858" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    '<path d="M22 39q12 16 24 0z" fill="#263858"/>'][n];
  const fill = ['#F2B8A2', '#F7CDB4', '#FFE7A3', '#FFD66B', '#A8DCC5'][n];
  return `<svg viewBox="0 0 68 68" aria-hidden="true"><circle cx="34" cy="34" r="30" fill="${fill}"/><circle cx="25" cy="28" r="3.5" fill="#263858"/><circle cx="43" cy="28" r="3.5" fill="#263858"/>${m}</svg>`;
}

/* Ilustrasi soal probe format visual. g = [jenis, a, b] */
function probeIll(g) {
  const [t, a, b] = g;
  const lab = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Poppins" font-size="15" fill="#263858">${s}</text>`;
  let h = 170, body = '';
  if (t === 'gabung') {
    body = rowOf('bolM', a, 24, 52, 50, 6) + rowOf('bolB', b, 300, 52, 50, 6) + lab(24 + a * 28, 140, `${a} bola merah`) + lab(300 + b * 28, 140, `${b} bola biru`);
  } else if (t === 'tambah') {
    body = use('kerj', 24, 66, 150, 98) + rowOf('apM', a, 34, 46, 26, 0) + lab(99, 162, `${a} apel`)
      + '<path d="M196 104h44M226 90l14 14-14 14" stroke="#263858" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
      + rowOf('apM', b, 262, 76, 44, 8) + lab(262 + b * 26, 150, `ditambah ${b} apel`);
  } else if (t === 'kurang') {
    body = '<ellipse cx="260" cy="110" rx="236" ry="36" fill="#EEF0F4"/>' + rowOf('kue', a, 40, 64, 56, 8);
    for (let i = a - b; i < a; i++) { const x = 40 + i * 64; body += `<path d="M${x + 6} ${70}l44 44M${x + 50} ${70}l-44 44" stroke="#B4532F" stroke-width="5" stroke-linecap="round"/>`; }
    body += lab(260, 162, `${b} kue dimakan`);
  } else if (t === 'banding') {
    h = 190;
    body = use('rina', 16, 6, 60, 70) + rowOf('apM', a, 96, 24, 44, 8) + use('dodi', 16, 100, 60, 70) + rowOf('apH', b, 96, 118, 44, 8)
      + lab(46, 92, 'Rina') + lab(46, 186, 'Dodi');
  } else if (t === 'kelompok') {
    const w = 520 / a;
    for (let i = 0; i < a; i++) {
      const x = i * w + w / 2 - 60;
      body += use('kantong', x, 30, 120, 108) + rowOf('permen', b, x + 60 - b * 18, 82, 34, 2);
    }
    body += lab(260, 162, `${a} kantong, setiap kantong ${b} permen`);
  }
  return `<svg class="ill" viewBox="0 0 520 ${h}" role="img" aria-label="Gambar soal"><rect width="520" height="${h}" rx="18" fill="#F3F6FC"/>${body}</svg>`;
}
