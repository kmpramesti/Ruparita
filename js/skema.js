/* =========================================================
   Ruparita — materi empat skema soal cerita:
   Gabung, Perubahan, Bandingkan, Kelompok Sama Banyak.
   Setiap skema punya Level A (storyboard 5 langkah) sampai D.
   Dimuat setelah gambar.js karena memakai use() dan rowOf().

   Panel skema selalu tiga kotak:
     t  = kotak atas (keseluruhan / yang lebih banyak / semua)
     p1 = kotak bawah kiri, p2 = kotak bawah kanan
   lab  = label kotak [p1, p2, t]
   ans  = isi benar tiap kotak; tepat satu kotak berisi '?'
   tukar = p1 dan p2 boleh tertukar (hanya untuk Gabung)
   kal  = kalimat matematika yang benar [angka, tanda, angka, hasil]
   ========================================================= */

const SKEMA = ['g', 'p', 'b', 'k'];

/* Pembantu gambar */
const tx = (x, y, s, size = 15) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Poppins" font-size="${size}" fill="#263858">${s}</text>`;
const tanyaTx = (x, y, size = 30, fill = '#263858') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="${size}" fill="${fill}">?</text>`;
const panah = (x, y, len, w = 4) => `<path d="M${x} ${y}h${len}M${x + len - 8} ${y - 8}l8 8-8 8" stroke="#263858" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const ill = (label, h, bg, body) => `<svg class="ill" viewBox="0 0 520 ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><rect width="520" height="${h}" rx="${h < 100 ? 14 : 18}" fill="${bg}"/>${body}</svg>`;
const kecil = (vb, body) => `<svg viewBox="0 0 ${vb}">${body}</svg>`;
const tanah = fill => `<path d="M0 160q130-30 260 0t260 0v32a18 18 0 0 1-18 18H18A18 18 0 0 1 0 192z" fill="${fill}"/>`;
const piringBesar = (cx, cy, rx, ry, w = 3) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" stroke="#DCE0E8" stroke-width="${w}"/>`;
const kotakSelisih = (x, y, w, h, sw = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="#B4532F" stroke-width="${sw}" stroke-dasharray="6 5"/>`;

/* Nama dan keterangan level (sama untuk semua skema) */
const INFO_LV = { A: 'Cerita bergambar', B: 'Gambar dan kalimat pendek', C: 'Cerita dengan panel bantuan', D: 'Cerita tanpa gambar' };

/* Kalimat Tara yang sama untuk semua skema; skema boleh menimpa lewat say */
const SAY = {
  A1: 'Pilih satu kalimat, lalu pilih gambar yang cocok.',
  A2: 'Kejadian mana yang terjadi pertama? Klik sesuai urutannya.',
  A3: 'Pilih kartu angka, lalu klik kotaknya. Tanda ? untuk yang kita cari.',
  A4: 'Susun kalimat matematikanya dari ubin di bawah.',
  A5: 'Pilih kalimat yang menceritakan jawabanmu dengan benar.',
  B: 'Isi panelnya dulu, lalu susun kalimat matematikanya.',
  C: 'Satu kotak sudah terisi. Lengkapi kotak lainnya.',
  D: 'Sekarang tanpa gambar. Baca pelan-pelan, ya!'
};

const SK = {
  /* ================= GABUNG ================= */
  g: {
    nama: 'Gabung', judul: 'Menggabungkan',
    intro: 'Dua kelompok benda digabung menjadi satu. Berapa semuanya?',
    ikon: `${use('apM', 2, 10, 20, 20)}${use('apH', 18, 10, 20, 20)}`,
    opHint: 'Dua bagian digabung menjadi semua. Tanda apa yang dipakai untuk menggabungkan?',
    okLat: 'Dua bagian digabung menjadi semua.',
    a: {
      ill: ill('Rina dengan 3 apel merah, Dodi dengan 4 apel hijau, dan sebuah keranjang', 210, '#EAF5EF',
        `${tanah('#A8DCC5')}${use('rina', 14, 62, 80, 94)}${rowOf('apM', 3, 90, 118, 30, 2)}
         ${use('dodi', 190, 62, 80, 94)}${rowOf('apH', 4, 262, 118, 28, 1)}
         <path d="M392 136h26M410 128l8 8-8 8" stroke="#263858" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
         ${use('kerj', 420, 96, 92, 62)}${tanyaTx(466, 82)}
         ${tx(96, 196, 'Rina')}${tx(280, 196, 'Dodi')}${tx(466, 196, 'Keranjang')}`),
      tokoh: [['rina', 60, 70, 'Rina'], ['dodi', 60, 70, 'Dodi'], ['kerj', 120, 80, 'Keranjang']],
      pics: [
        { id: 'pD', s: 1, svg: kecil('200 80', `${use('dodi', 0, 4, 64, 74)}${rowOf('apH', 4, 64, 40, 30, 2)}`), alt: 'Dodi dan 4 apel hijau' },
        { id: 'pK', s: 2, svg: kecil('200 80', `${use('kerj', 50, 22, 100, 58)}${rowOf('apM', 3, 58, 6, 24, 0)}${rowOf('apH', 4, 98, 6, 22, 0)}`), alt: 'Keranjang berisi apel' },
        { id: 'pR', s: 0, svg: kecil('200 80', `${use('rina', 0, 4, 64, 74)}${rowOf('apM', 3, 70, 40, 32, 2)}`), alt: 'Rina dan 3 apel merah' }],
      evs: [
        { id: 'e2', o: 1, t: 'Mereka memasukkan semua apel ke keranjang', svg: kecil('160 64', `${use('kerj', 50, 18, 70, 46)}${use('apM', 58, 0, 20, 20)}${use('apH', 86, 2, 20, 20)}<path d="M30 20q10-14 24-4" stroke="#263858" stroke-width="3" fill="none"/>`) },
        { id: 'e3', o: 2, t: 'Mereka menghitung semua apel di keranjang', svg: kecil('160 64', `${use('kerj', 40, 16, 74, 48)}${tanyaTx(128, 44, 30, '#4776D0')}`) },
        { id: 'e1', o: 0, t: 'Rina dan Dodi memetik apel di kebun', svg: kecil('160 64', `${use('pohon', 10, 0, 56, 64)}${use('rina', 70, 10, 44, 52)}${use('dodi', 110, 10, 44, 52)}`) }],
      a1Hint: 'Baca lagi: siapa yang memetik apel merah?',
      a2Hint: 'Apel harus dipetik dulu sebelum dimasukkan ke keranjang.',
      a2Ok: 'Petik, masukkan ke keranjang, lalu hitung.',
      okPanel: '3 apel Rina dan 4 apel Dodi adalah bagian. Semua apel di keranjang adalah yang kita cari.',
      okKal: 'Dua bagian digabung, jadi ada 7 apel di keranjang.',
      retell: [
        { t: 'Ada 1 apel di keranjang, karena 4 apel dikurangi 3 apel.', ok: false },
        { t: 'Ada 7 apel di keranjang, karena 3 apel Rina digabung dengan 4 apel Dodi.', ok: true },
        { t: 'Rina punya 7 apel, karena Rina memetik semua apel.', ok: false }]
    },
    lv: {
      A: { sents: ['Rina memetik 3 apel merah.', 'Dodi memetik 4 apel hijau.', 'Mereka memasukkan semua apel ke dalam satu keranjang.'],
        q: 'Berapa banyak apel di dalam keranjang?', lab: ['Apel Rina', 'Apel Dodi', 'Semua apel di keranjang'],
        ic: ['apM', 'apH'], ans: { t: '?', p1: '3', p2: '4' }, tukar: true, kal: ['3', '+', '4', '7'],
        ptiles: ['3', '4', '?'], ktiles: ['3', '4', '7', '1', '12', '+', '−', '×'] },
      B: { sents: ['Ada 5 bola merah.', 'Ada 2 bola biru.'], q: 'Berapa semua bola?',
        ill: ill('5 bola merah dan 2 bola biru', 150, '#F3F6FC', `${rowOf('bolM', 5, 24, 46, 52, 6)}${rowOf('bolB', 2, 370, 46, 52, 6)}${tx(170, 130, 'bola merah')}${tx(426, 130, 'bola biru')}`),
        lab: ['Bola merah', 'Bola biru', 'Semua bola'], ic: ['bolM', 'bolB'], ans: { t: '?', p1: '5', p2: '2' }, tukar: true, kal: ['5', '+', '2', '7'],
        ptiles: ['5', '2', '?'], ktiles: ['5', '2', '7', '3', '10', '+', '−', '×'] },
      C: { text: 'Kelas 3A menanam 6 pohon cabai di kebun sekolah. Kelas 3B menanam 5 pohon tomat di sebelahnya.', q: 'Berapa banyak pohon yang ditanam kedua kelas?',
        ill: ill(null, 70, '#EAF5EF', `${rowOf('tanam', 6, 18, 14, 40, 4)}${rowOf('tanam', 5, 300, 14, 40, 4)}`),
        lab: ['Pohon kelas 3A', 'Pohon kelas 3B', 'Semua pohon'], ans: { t: '?', p1: '6', p2: '5' }, tukar: true, pre: { p1: '6' }, kal: ['6', '+', '5', '11'],
        ptiles: ['5', '?', '11'], ktiles: ['6', '5', '11', '1', '30', '+', '−', '×'] },
      D: { text: 'Di perpustakaan sekolah ada 8 buku cerita dan 6 buku gambar. Rak bukunya punya 3 tingkat.', q: 'Berapa banyak buku cerita dan buku gambar di perpustakaan?',
        lab: ['Buku cerita', 'Buku gambar', 'Semua buku'], ans: { t: '?', p1: '8', p2: '6' }, tukar: true, kal: ['8', '+', '6', '14'],
        angkaHint: 'Angka yang dipakai belum tepat. Tidak semua angka di cerita dibutuhkan. Apa yang ditanyakan: buku atau tingkat rak?',
        ktiles: ['8', '6', '3', '14', '2', '17', '+', '−', '×'] }
    },
    hint: {
      cerita: 'Dengarkan ceritanya dulu. Ada berapa orang? Apa yang mereka petik? Ke mana apelnya dimasukkan?',
      A1: 'Baca kalimat pertama: "Rina memetik 3 apel merah." Cari gambar anak perempuan yang membawa 3 apel merah.',
      A2: 'Apel harus dipetik dulu sebelum dimasukkan ke keranjang. Menghitung dilakukan paling akhir.',
      A3: 'Kotak bawah berisi bagian yang sudah kita tahu: apel Rina dan apel Dodi. Kotak atas adalah semua apel, yang belum kita tahu.',
      A4: 'Dua bagian digabung menjadi semua. Kalau digabung, kita pakai tanda tambah.',
      A5: 'Jawaban yang benar menyebut banyak apel di keranjang dan alasannya.',
      B: 'Bola merah dan bola biru digabung. Hitung bola merah dulu, lalu bola biru.',
      C: 'Pohon kelas 3A dan pohon kelas 3B digabung. Yang ditanyakan adalah semua pohon.',
      D: 'Tidak semua angka dipakai. Banyak tingkat rak tidak ditanyakan. Coba bayangkan panel Gabung: dua bagian dan semua.'
    }
  },

  /* ================= PERUBAHAN ================= */
  p: {
    nama: 'Perubahan', judul: 'Bertambah dan berkurang',
    intro: 'Banyak benda berubah karena ditambah atau diambil. Berapa sekarang?',
    ikon: `${use('kue', 1, 12, 18, 18)}<path d="M21 21h14M30 15l6 6-6 6" stroke="#4776D0" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    opHint: 'Apakah banyaknya bertambah atau berkurang? Bertambah pakai tanda tambah, berkurang pakai tanda kurang.',
    okLat: 'Kamu tahu apakah banyaknya bertambah atau berkurang.',
    say: { B: 'Burungnya bertambah atau berkurang? Isi panelnya dulu.' },
    a: {
      ill: ill('Rina dengan 8 kue di piring, memberikan 3 kue kepada Dodi', 210, '#FDF3E7',
        `${tanah('#F7E3C8')}${use('rina', 14, 62, 80, 94)}
         ${piringBesar(170, 150, 74, 14)}${rowOf('kue', 4, 112, 88, 28, 2)}${rowOf('kue', 4, 112, 116, 28, 2)}${tanyaTx(170, 74)}
         ${panah(262, 124, 80)}${tx(300, 108, '3 kue')}
         ${use('dodi', 380, 62, 80, 94)}
         ${tx(54, 196, 'Rina')}${tx(170, 196, 'Piring Rina')}${tx(420, 196, 'Dodi')}`),
      tokoh: [['rina', 60, 70, 'Rina'], ['dodi', 60, 70, 'Dodi'], ['kue', 40, 40, 'Kue']],
      pics: [
        { id: 'pP', s: 2, svg: kecil('200 80', `${piringBesar(96, 62, 82, 12, 2)}${rowOf('kue', 5, 28, 28, 26, 2)}${tanyaTx(184, 40, 26, '#4776D0')}`), alt: 'Piring dengan sisa kue' },
        { id: 'pR', s: 0, svg: kecil('200 80', `${use('rina', 0, 4, 64, 74)}${rowOf('kue', 4, 72, 10, 28, 2)}${rowOf('kue', 4, 72, 42, 28, 2)}`), alt: 'Rina dan 8 kue' },
        { id: 'pD', s: 1, svg: kecil('200 80', `${use('rina', 0, 8, 56, 66)}${rowOf('kue', 3, 64, 22, 22, 2)}${panah(64, 60, 64, 3)}${use('dodi', 140, 8, 56, 66)}`), alt: 'Rina memberi Dodi 3 kue' }],
      evs: [
        { id: 'e3', o: 2, t: 'Rina menghitung kue yang tersisa', svg: kecil('160 64', `${piringBesar(70, 50, 62, 10, 2)}${rowOf('kue', 5, 14, 22, 22, 2)}${tanyaTx(142, 44, 30, '#4776D0')}`) },
        { id: 'e1', o: 0, t: 'Rina menaruh 8 kue di piring', svg: kecil('160 64', `${use('rina', 2, 8, 44, 52)}${rowOf('kue', 4, 54, 8, 22, 2)}${rowOf('kue', 4, 54, 34, 22, 2)}`) },
        { id: 'e2', o: 1, t: 'Rina memberikan 3 kue kepada Dodi', svg: kecil('160 64', `${use('rina', 2, 8, 44, 52)}${rowOf('kue', 3, 50, 14, 18, 2)}${panah(52, 46, 52, 3)}${use('dodi', 112, 8, 44, 52)}`) }],
      a1Hint: 'Baca lagi: siapa yang menerima kue dari Rina?',
      a2Hint: 'Kue harus ada di piring dulu sebelum diberikan.',
      a2Ok: 'Menaruh kue, memberi kue, lalu menghitung sisanya.',
      okPanel: '8 kue adalah kue Rina mula-mula. 3 kue diberikan kepada Dodi, dan sisa kue adalah yang kita cari.',
      okKal: 'Kue Rina berkurang karena diberikan, jadi sisa 5 kue di piring.',
      retell: [
        { t: 'Ada 11 kue, karena 8 kue ditambah 3 kue.', ok: false },
        { t: 'Dodi punya 8 kue, karena Rina memberikan semua kuenya.', ok: false },
        { t: 'Sisa 5 kue di piring, karena 8 kue dikurangi 3 kue yang diberikan kepada Dodi.', ok: true }]
    },
    lv: {
      A: { sents: ['Rina punya 8 kue di piring.', 'Rina memberi Dodi 3 kue.', 'Sisa kuenya tetap di piring Rina.'],
        q: 'Berapa kue yang tersisa di piring Rina?', lab: ['Kue untuk Dodi', 'Kue yang tersisa', 'Kue Rina mula-mula'],
        ic: ['kue', 'kue'], ans: { t: '8', p1: '3', p2: '?' }, kal: ['8', '−', '3', '5'],
        ptiles: ['8', '3', '?'], ktiles: ['8', '3', '5', '11', '1', '+', '−', '×'] },
      B: { sents: ['Ada 4 burung di dahan.', 'Lalu datang 3 burung lagi.'], q: 'Berapa burung di dahan sekarang?',
        ill: ill('4 burung di dahan dan 3 burung yang datang', 150, '#EEF5FC',
          `<path d="M14 104q150-16 320 0" stroke="#8A5A30" stroke-width="8" fill="none" stroke-linecap="round"/>${rowOf('burung', 4, 50, 60, 46, 14)}
           ${rowOf('burung', 3, 362, 16, 42, 6)}<path d="M480 76h-96M392 68l-8 8 8 8" stroke="#263858" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
           ${tx(170, 136, 'burung di dahan')}${tx(432, 136, 'burung datang')}`),
        lab: ['Burung mula-mula', 'Burung yang datang', 'Burung sekarang'], ic: ['burung', 'burung'], ans: { t: '?', p1: '4', p2: '3' }, kal: ['4', '+', '3', '7'],
        ptiles: ['4', '3', '?'], ktiles: ['4', '3', '7', '1', '12', '+', '−', '×'] },
      C: { text: 'Dodi punya 12 kelereng. Saat bermain, ia memberikan 5 kelereng kepada temannya.', q: 'Berapa kelereng Dodi sekarang?',
        ill: ill(null, 70, '#EEF5FC', `${rowOf('kelereng', 7, 14, 17, 36, 4)}<g opacity=".3">${rowOf('kelereng', 5, 294, 17, 36, 4)}</g>`),
        lab: ['Kelereng yang diberikan', 'Kelereng Dodi sekarang', 'Kelereng Dodi mula-mula'], ans: { t: '12', p1: '5', p2: '?' }, pre: { t: '12' }, kal: ['12', '−', '5', '7'],
        ptiles: ['5', '?', '7'], ktiles: ['12', '5', '7', '17', '2', '+', '−', '×'] },
      D: { text: 'Di kelas ada 9 kursi. Pak guru membawa 6 kursi lagi dari gudang. Di kelas juga ada 2 papan tulis.', q: 'Berapa kursi di kelas sekarang?',
        lab: ['Kursi mula-mula', 'Kursi yang dibawa', 'Kursi sekarang'], ans: { t: '?', p1: '9', p2: '6' }, kal: ['9', '+', '6', '15'],
        angkaHint: 'Angka yang dipakai belum tepat. Tidak semua angka di cerita dibutuhkan. Yang ditanyakan kursi, bukan papan tulis.',
        ktiles: ['9', '6', '2', '15', '3', '17', '+', '−', '×'] }
    },
    hint: {
      cerita: 'Dengarkan ceritanya dulu. Berapa kue Rina mula-mula? Kepada siapa Rina memberi kue?',
      A1: 'Baca kalimat kedua: "Rina memberi Dodi 3 kue." Cari gambar Rina yang memberikan kue kepada Dodi.',
      A2: 'Kue harus ada di piring dulu, baru bisa diberikan. Menghitung sisa dilakukan paling akhir.',
      A3: 'Kotak atas adalah kue Rina mula-mula. Kotak bawah: kue yang diberikan dan kue yang tersisa. Mana yang belum kita tahu?',
      A4: 'Kue Rina berkurang karena diberikan. Kalau berkurang, kita pakai tanda kurang.',
      A5: 'Jawaban yang benar menyebut sisa kue dan alasannya.',
      B: 'Burung bertambah karena ada yang datang. Mula-mula ada berapa? Berapa yang datang?',
      C: 'Kelereng Dodi berkurang karena diberikan. Kotak atas adalah kelereng Dodi mula-mula.',
      D: 'Tidak semua angka dipakai. Banyak papan tulis tidak ditanyakan. Kursinya bertambah atau berkurang?'
    }
  },

  /* ================= BANDINGKAN ================= */
  b: {
    nama: 'Bandingkan', judul: 'Membandingkan',
    intro: 'Dua kelompok benda dibandingkan. Berapa lebih banyak?',
    ikon: '<rect x="6" y="8" width="12" height="26" rx="3" fill="#E2574C"/><rect x="22" y="20" width="12" height="14" rx="3" fill="#4776D0"/><path d="M22 10h12" stroke="#B4532F" stroke-width="2.5" stroke-dasharray="3 3"/>',
    opHint: 'Kita mencari berapa lebih banyak, yaitu selisihnya. Selisih dicari dengan tanda kurang.',
    okLat: 'Selisih dicari dengan tanda kurang.',
    say: { B: 'Jajarkan apel merah dan hijau. Mana yang tidak punya pasangan?' },
    a: {
      ill: ill('Rina dengan 7 pensil dan Dodi dengan 4 pensil, dijajarkan', 210, '#F3F6FC',
        `${use('rina', 14, 8, 60, 70)}${rowOf('pensil', 7, 96, 18, 44, 4)}
         ${use('dodi', 14, 112, 60, 70)}${rowOf('pensil', 4, 96, 122, 44, 4)}
         ${[0, 1, 2, 3].map(i => `<path d="M${118 + i * 48} 64v56" stroke="#9DB4E4" stroke-width="2" stroke-dasharray="3 5"/>`).join('')}
         ${kotakSelisih(284, 12, 148, 56)}${tanyaTx(358, 164, 34, '#B4532F')}
         ${tx(44, 96, 'Rina')}${tx(44, 200, 'Dodi')}`),
      tokoh: [['rina', 60, 70, 'Rina'], ['dodi', 60, 70, 'Dodi'], ['pensil', 40, 40, 'Pensil']],
      pics: [
        { id: 'pD', s: 1, svg: kecil('200 80', `${use('dodi', 0, 4, 64, 74)}${rowOf('pensil', 4, 72, 18, 30, 2)}`), alt: 'Dodi dan 4 pensil' },
        { id: 'pJ', s: 2, svg: kecil('200 80', `${rowOf('pensil', 7, 14, 4, 24, 1)}${rowOf('pensil', 4, 14, 44, 24, 1)}${kotakSelisih(111, 2, 80, 28, 2)}`), alt: 'Dua baris pensil yang dijajarkan' },
        { id: 'pR', s: 0, svg: kecil('200 80', `${use('rina', 0, 4, 64, 74)}${rowOf('pensil', 7, 66, 20, 19, 0)}`), alt: 'Rina dan 7 pensil' }],
      evs: [
        { id: 'e2', o: 1, t: 'Mereka menjajarkan pensil berpasangan', svg: kecil('160 64', `${rowOf('pensil', 7, 10, 2, 20, 1)}${rowOf('pensil', 4, 10, 34, 20, 1)}`) },
        { id: 'e3', o: 2, t: 'Mereka menghitung pensil yang tidak punya pasangan', svg: kecil('160 64', `${rowOf('pensil', 7, 10, 2, 20, 1)}${rowOf('pensil', 4, 10, 34, 20, 1)}${kotakSelisih(92, 1, 66, 24, 2)}${tanyaTx(125, 56, 24, '#B4532F')}`) },
        { id: 'e1', o: 0, t: 'Rina dan Dodi mengeluarkan pensil dari tas', svg: kecil('160 64', `${use('rina', 4, 8, 44, 52)}${rowOf('pensil', 3, 52, 22, 18, 0)}${use('dodi', 112, 8, 44, 52)}`) }],
      a1Hint: 'Baca lagi: berapa pensil milik Dodi?',
      a2Hint: 'Pensil dikeluarkan dulu, lalu dijajarkan, baru dihitung yang tidak punya pasangan.',
      a2Ok: 'Keluarkan, jajarkan, lalu hitung yang lebih.',
      okPanel: 'Pensil Rina lebih banyak, jadi ada di kotak atas. Pensil Dodi dan selisihnya ada di bawah. Selisihnya yang kita cari.',
      okKal: 'Selisih dicari dengan mengurangkan. Pensil Rina 3 lebih banyak.',
      retell: [
        { t: 'Pensil Rina 3 lebih banyak, karena 7 pensil dikurangi 4 pensil sama dengan 3.', ok: true },
        { t: 'Pensil Rina 11 lebih banyak, karena 7 pensil ditambah 4 pensil.', ok: false },
        { t: 'Pensil Dodi lebih banyak, karena Dodi punya 4 pensil.', ok: false }]
    },
    lv: {
      A: { sents: ['Rina punya 7 pensil.', 'Dodi punya 4 pensil.', 'Mereka menjajarkan pensil untuk membandingkan.'],
        q: 'Berapa pensil lebih banyak milik Rina daripada milik Dodi?', lab: ['Pensil Dodi', 'Selisih', 'Pensil Rina'],
        ic: ['pensil', 'pensil'], ans: { t: '7', p1: '4', p2: '?' }, kal: ['7', '−', '4', '3'],
        ptiles: ['7', '4', '?'], ktiles: ['7', '4', '3', '11', '1', '+', '−', '×'] },
      B: { sents: ['Ada 8 apel merah.', 'Ada 5 apel hijau.'], q: 'Berapa apel merah lebih banyak daripada apel hijau?',
        ill: ill('8 apel merah dan 5 apel hijau dijajarkan', 150, '#F3F6FC', `${rowOf('apM', 8, 110, 14, 44, 6)}${rowOf('apH', 5, 110, 80, 44, 6)}${tx(55, 42, 'apel merah')}${tx(55, 108, 'apel hijau')}`),
        lab: ['Apel hijau', 'Selisih', 'Apel merah'], ic: ['apH', 'apM'], ans: { t: '8', p1: '5', p2: '?' }, kal: ['8', '−', '5', '3'],
        ptiles: ['8', '5', '?'], ktiles: ['8', '5', '3', '13', '2', '+', '−', '×'] },
      C: { text: 'Dodi menyusun menara dari 9 balok. Rina menyusun menara dari 6 balok.', q: 'Berapa balok lebih banyak menara Dodi daripada menara Rina?',
        ill: ill(null, 96, '#FFF4E6', `${rowOf('balok', 9, 80, 8, 36, 2)}${rowOf('balok', 6, 80, 52, 36, 2)}${tx(40, 32, 'Dodi')}${tx(40, 76, 'Rina')}`),
        lab: ['Balok Rina', 'Selisih', 'Balok Dodi'], ans: { t: '9', p1: '6', p2: '?' }, pre: { t: '9' }, kal: ['9', '−', '6', '3'],
        ptiles: ['6', '?', '15'], ktiles: ['9', '6', '3', '15', '1', '+', '−', '×'] },
      D: { text: 'Kelas 3A mengumpulkan 15 botol bekas. Kelas 3B mengumpulkan 9 botol bekas. Mereka mengumpulkan botol selama 4 hari.', q: 'Berapa botol lebih banyak yang dikumpulkan kelas 3A daripada kelas 3B?',
        lab: ['Botol kelas 3B', 'Selisih', 'Botol kelas 3A'], ans: { t: '15', p1: '9', p2: '?' }, kal: ['15', '−', '9', '6'],
        angkaHint: 'Angka yang dipakai belum tepat. Tidak semua angka di cerita dibutuhkan. Yang ditanyakan botol, bukan banyak hari.',
        ktiles: ['15', '9', '4', '6', '24', '11', '+', '−', '×'] }
    },
    hint: {
      cerita: 'Dengarkan ceritanya dulu. Siapa yang punya pensil lebih banyak?',
      A1: 'Baca kalimat pertama: "Rina punya 7 pensil." Cari gambar Rina dengan 7 pensil.',
      A2: 'Pensil dikeluarkan dulu, lalu dijajarkan berpasangan. Yang tidak punya pasangan dihitung paling akhir.',
      A3: 'Kotak atas adalah pensil yang lebih banyak, milik Rina. Kotak bawah: pensil Dodi dan selisihnya.',
      A4: 'Selisih dicari dengan mengurangkan yang banyak dengan yang sedikit.',
      A5: 'Jawaban yang benar menyebut berapa lebih banyak dan alasannya.',
      B: 'Jajarkan apel merah dan apel hijau. Hitung apel merah yang tidak punya pasangan.',
      C: 'Menara Dodi lebih tinggi. Kotak atas adalah balok Dodi.',
      D: 'Tidak semua angka dipakai. Banyak hari tidak ditanyakan. Yang dicari: berapa botol lebih banyak.'
    }
  },

  /* ================= KELOMPOK SAMA BANYAK ================= */
  k: {
    nama: 'Kelompok Sama', judul: 'Kelompok sama banyak',
    intro: 'Beberapa kelompok berisi sama banyak. Berapa semuanya?',
    ikon: `${[[4, 4], [22, 4], [4, 22], [22, 22]].map(([x, y]) => `<rect x="${x}" y="${y}" width="14" height="14" rx="4" fill="#FFF1C7" stroke="#E3B743" stroke-width="1.5"/><circle cx="${x + 7}" cy="${y + 7}" r="3.5" fill="#E86A92"/>`).join('')}`,
    opHint: 'Ada beberapa kelompok yang isinya sama banyak. Penjumlahan berulang seperti itu ditulis dengan tanda kali.',
    okLat: 'Kelompok yang sama banyak dihitung dengan tanda kali.',
    say: { B: 'Ada berapa piring? Berapa kue di setiap piring?' },
    a: {
      ill: ill('3 kantong, setiap kantong berisi 4 permen, dan Rina', 210, '#FDF0F4',
        `${tanah('#F7D9E3')}${[16, 138, 260].map(x => `${use('kantong', x, 70, 110, 99)}${rowOf('permen', 2, x + 33, 112, 22, 2)}${rowOf('permen', 2, x + 33, 136, 22, 2)}`).join('')}
         ${use('rina', 400, 62, 80, 94)}${tanyaTx(440, 54)}
         ${tx(193, 196, '3 kantong')}${tx(440, 196, 'Rina')}`),
      tokoh: [['rina', 60, 70, 'Rina'], ['kantong', 100, 90, 'Kantong'], ['permen', 40, 40, 'Permen']],
      pics: [
        { id: 'pI', s: 1, svg: kecil('200 80', `${use('kantong', 55, 0, 90, 81)}${rowOf('permen', 2, 80, 28, 20, 2)}${rowOf('permen', 2, 80, 50, 20, 2)}`), alt: 'Kantong berisi 4 permen' },
        { id: 'pH', s: 2, svg: kecil('200 80', `${use('rina', 0, 4, 64, 74)}${rowOf('permen', 6, 70, 12, 19, 2)}${rowOf('permen', 6, 70, 42, 19, 2)}`), alt: 'Rina dan banyak permen' },
        { id: 'pK', s: 0, svg: kecil('200 80', rowOf('kantong', 3, 8, 10, 60, 2)), alt: '3 kantong kosong' }],
      evs: [
        { id: 'e2', o: 1, t: 'Ibu mengisi setiap kantong dengan 4 permen', svg: kecil('160 64', [0, 1, 2].map(i => { const x = 8 + i * 50; return `${use('kantong', x, 10, 46, 46)}${rowOf('permen', 2, x + 13, 28, 10, 1)}${rowOf('permen', 2, x + 13, 39, 10, 1)}`; }).join('')) },
        { id: 'e3', o: 2, t: 'Rina menghitung semua permen', svg: kecil('160 64', `${use('rina', 4, 8, 44, 52)}${rowOf('permen', 6, 56, 14, 14, 1)}${rowOf('permen', 6, 56, 34, 14, 1)}`) },
        { id: 'e1', o: 0, t: 'Ibu menyiapkan 3 kantong kosong', svg: kecil('160 64', rowOf('kantong', 3, 8, 10, 46, 4)) }],
      a1Hint: 'Baca lagi: berapa permen di setiap kantong?',
      a2Hint: 'Kantong disiapkan dulu, lalu diisi permen, baru dihitung.',
      a2Ok: 'Siapkan kantong, isi permen, lalu hitung.',
      okPanel: 'Ada 3 kantong, setiap kantong berisi 4 permen. Semua permen adalah yang kita cari.',
      okKal: '3 kantong berisi 4 permen sama dengan 4 + 4 + 4, ditulis 3 × 4.',
      retell: [
        { t: 'Ada 7 permen, karena 3 ditambah 4.', ok: false },
        { t: 'Ada 12 permen, karena 3 kantong masing-masing berisi 4 permen: 4 + 4 + 4 = 12.', ok: true },
        { t: 'Ada 4 permen, karena setiap kantong berisi 4 permen.', ok: false }]
    },
    lv: {
      A: { sents: ['Ibu menyiapkan 3 kantong.', 'Ibu memasukkan 4 permen ke setiap kantong.', 'Rina ingin tahu banyak semua permen.'],
        q: 'Berapa banyak permen di semua kantong?', lab: ['Banyak kantong', 'Permen tiap kantong', 'Semua permen'],
        ic: ['kantong', 'permen'], ans: { t: '?', p1: '3', p2: '4' }, kal: ['3', '×', '4', '12'],
        ptiles: ['3', '4', '?'], ktiles: ['3', '4', '12', '7', '1', '+', '−', '×'] },
      B: { sents: ['Ada 4 piring.', 'Setiap piring berisi 2 kue.'], q: 'Berapa semua kue?',
        ill: ill('4 piring, setiap piring berisi 2 kue', 150, '#FDF0F4', `${[20, 145, 270, 395].map(x => `${use('piring', x, 34, 100, 100)}${rowOf('kue', 2, x + 18, 58, 30, 4)}`).join('')}${tx(260, 140, '4 piring, setiap piring 2 kue')}`),
        lab: ['Banyak piring', 'Kue tiap piring', 'Semua kue'], ic: ['piring', 'kue'], ans: { t: '?', p1: '4', p2: '2' }, kal: ['4', '×', '2', '8'],
        ptiles: ['4', '2', '?'], ktiles: ['4', '2', '8', '6', '16', '+', '−', '×'] },
      C: { text: 'Di kebun sekolah ada 5 baris pohon cabai. Setiap baris berisi 3 pohon.', q: 'Berapa semua pohon cabai di kebun?',
        ill: ill(null, 70, '#EAF5EF', [0, 1, 2, 3, 4].map(g => rowOf('tanam', 3, 12 + g * 102, 14, 30, 0)).join('')),
        lab: ['Banyak baris', 'Pohon tiap baris', 'Semua pohon'], ans: { t: '?', p1: '5', p2: '3' }, pre: { p1: '5' }, kal: ['5', '×', '3', '15'],
        ptiles: ['3', '?', '8'], ktiles: ['5', '3', '15', '8', '2', '+', '−', '×'] },
      D: { text: 'Pak Budi membeli 3 kotak telur. Setiap kotak berisi 6 telur. Ia membayar dengan 2 lembar uang.', q: 'Berapa semua telur yang dibeli Pak Budi?',
        lab: ['Banyak kotak', 'Telur tiap kotak', 'Semua telur'], ans: { t: '?', p1: '3', p2: '6' }, kal: ['3', '×', '6', '18'],
        angkaHint: 'Angka yang dipakai belum tepat. Tidak semua angka di cerita dibutuhkan. Yang ditanyakan telur, bukan lembar uang.',
        ktiles: ['3', '6', '2', '18', '9', '12', '+', '−', '×'] }
    },
    hint: {
      cerita: 'Dengarkan ceritanya dulu. Ada berapa kantong? Berapa permen di setiap kantong?',
      A1: 'Baca kalimat kedua: "Ibu memasukkan 4 permen ke setiap kantong." Cari gambar kantong berisi permen.',
      A2: 'Kantong disiapkan dulu, lalu diisi permen. Menghitung semua permen dilakukan paling akhir.',
      A3: 'Kotak bawah: banyak kantong dan isi setiap kantong. Kotak atas adalah semua permen, yang belum kita tahu.',
      A4: '3 kantong berisi 4 permen sama dengan 4 + 4 + 4. Penjumlahan berulang ditulis dengan tanda kali.',
      A5: 'Jawaban yang benar menyebut banyak semua permen dan alasannya.',
      B: 'Ada 4 piring, setiap piring 2 kue. Coba hitung 2 + 2 + 2 + 2.',
      C: 'Ada 5 baris, setiap baris 3 pohon. Satu kotak sudah terisi.',
      D: 'Tidak semua angka dipakai. Lembar uang tidak ditanyakan. Ada berapa kotak? Berapa telur di setiap kotak?'
    }
  }
};
/* Nama dan keterangan level dipasang otomatis */
SKEMA.forEach(s => ['A', 'B', 'C', 'D'].forEach(l => Object.assign(SK[s].lv[l], { name: 'Level ' + l, help: INFO_LV[l] })));

/* Nama langkah untuk catatan percobaan pertama, mis. 'p:A1' → 'Perubahan A · Pasangkan' */
const namaFirst = k => { const [s, x] = k.includes(':') ? k.split(':') : ['g', k]; return `${SK[s].nama} ${NAMA_FIRST[x]}`; };
