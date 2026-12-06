/* =========================================================
   Ruparita — data materi, soal probe, dan pengaturan sesi
   Ubah teks soal di file ini tanpa menyentuh logika program.
   ========================================================= */

/* Lima jenis kesalahan sesuai proposal (Bab 3.3) */
const ERR = {
  cocok: 'Mencocokkan kalimat dan gambar',
  urut: 'Mengurutkan kejadian',
  tanya: 'Menentukan yang ditanyakan',
  kalimat: 'Menyusun kalimat matematika',
  hitung: 'Menghitung'
};

/* Kelas, kelompok, dan kode anonim siswa */
const KELAS = ['3A', '3B', '3C'];
const KELOMPOK = [1, 2, 3];
const HEWAN = ['Kucing', 'Kelinci', 'Beruang', 'Koala', 'Rubah', 'Katak'];
function daftarKode(kelas, kelompok) {
  return Array.from({ length: 6 }, (_, i) => {
    const n = (kelompok - 1) * 6 + i + 1;
    return { k: `${kelas}-${String(n).padStart(2, '0')}`, a: i, n: HEWAN[i] };
  });
}

/* Empat sesi pendampingan (proposal Bab 3.3).
   langkah = urutan layar yang dibuka website pada sesi itu. */
const SESI = {
  0: { nama: 'Latihan bebas', ket: 'Tanpa sesi dari guru. Siswa memilih level sendiri.', web: 'Semua level', langkah: null, rekam: true },
  1: { nama: 'Probe awal', ket: 'Setiap siswa mengerjakan 5 soal teks dan 5 soal bergambar. Urutan format diacak per siswa.', web: 'Tantangan awal', langkah: ['probe-awal'], rekam: true },
  2: { nama: 'Storyboard bersama', ket: 'Fasilitator memperkenalkan kartu dan panel cetak, lalu memperagakan Level A di proyektor.', web: 'Peragaan Level A, jawaban tidak dicatat', langkah: ['cerita', 'A1', 'A2', 'A3', 'A4', 'A5'], rekam: false },
  3: { nama: 'Level A dan B', ket: 'Siswa memindahkan langkah storyboard ke layar: gambar berlabel, lalu gambar dengan kalimat pendek.', web: 'Level A (5 langkah) dan Level B', langkah: ['cerita', 'A1', 'A2', 'A3', 'A4', 'A5', 'B'], rekam: true },
  4: { nama: 'Level C, D, dan probe akhir', ket: 'Teks penuh dengan panel sebagian kosong, soal teks tanpa bantuan, lalu probe akhir.', web: 'Level C, Level D, Tantangan akhir', langkah: ['C', 'D', 'probe-akhir'], rekam: true }
};
const NAMA_LANGKAH = {
  'cerita': 'Kenali cerita', A1: 'Pasangkan', A2: 'Urutkan', A3: 'Isi panel', A4: 'Kalimat matematika', A5: 'Ceritakan kembali',
  B: 'Level B', C: 'Level C', D: 'Level D', 'probe-awal': 'Tantangan awal', 'probe-akhir': 'Tantangan akhir'
};

/* Materi keempat skema ada di skema.js */
const SEQ = ['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D'];
const STEPNAME = { A1: 'Pasangkan kalimat dan gambar', A2: 'Urutkan kejadian', A3: 'Apa yang ditanyakan?', A4: 'Susun kalimat matematika', A5: 'Ceritakan kembali' };

const FACES = ['Sulit sekali', 'Agak sulit', 'Biasa saja', 'Senang', 'Senang sekali'];

/* =========================================================
   Soal probe dua format: 5 soal teks (T) dan 5 soal visual (V).
   Setiap nomor punya struktur yang sama di kedua format (soal setara).
   o = pilihan jawaban [angka, jenis kesalahan]; null berarti jawaban benar.
   Pengecoh dirancang agar menunjukkan jenis kesalahan:
   tanya = menjawab angka yang sudah diketahui,
   kalimat = memakai operasi yang salah,
   hitung = operasi benar tetapi hasil hitungannya meleset.
   ========================================================= */
const PROBE = {
  T: [
    { s: 'Gabung', t: 'Sinta punya 5 pensil merah dan 3 pensil biru. Berapa semua pensil Sinta?', o: [[2, 'kalimat'], [8, null], [9, 'hitung'], [5, 'tanya']] },
    { s: 'Perubahan (bertambah)', t: 'Budi punya 6 kelereng. Kakak memberi Budi 2 kelereng lagi. Berapa kelereng Budi sekarang?', o: [[8, null], [4, 'kalimat'], [2, 'tanya'], [9, 'hitung']] },
    { s: 'Perubahan (berkurang)', t: 'Budi punya 8 kelereng. Ia memberikan 3 kelereng kepada temannya. Berapa sisa kelereng Budi?', o: [[11, 'kalimat'], [3, 'tanya'], [5, null], [6, 'hitung']] },
    { s: 'Bandingkan', t: 'Ani punya 7 buku. Budi punya 4 buku. Berapa buku lebih banyak milik Ani daripada milik Budi?', o: [[7, 'tanya'], [3, null], [11, 'kalimat'], [4, 'hitung']] },
    { s: 'Kelompok sama banyak', t: 'Ada 4 piring. Setiap piring berisi 2 kue. Berapa semua kue?', o: [[6, 'kalimat'], [10, 'hitung'], [8, null], [2, 'tanya']] }
  ],
  V: [
    { s: 'Gabung', t: 'Ada 4 bola merah dan 3 bola biru. Berapa semua bola?', g: ['gabung', 4, 3], o: [[7, null], [1, 'kalimat'], [4, 'tanya'], [8, 'hitung']] },
    { s: 'Perubahan (bertambah)', t: 'Di keranjang ada 5 apel. Ibu menambahkan 3 apel lagi. Berapa apel di keranjang sekarang?', g: ['tambah', 5, 3], o: [[8, null], [2, 'kalimat'], [3, 'tanya'], [9, 'hitung']] },
    { s: 'Perubahan (berkurang)', t: 'Ada 7 kue di piring. Adik memakan 3 kue. Berapa kue yang tersisa?', g: ['kurang', 7, 3], o: [[10, 'kalimat'], [4, null], [3, 'tanya'], [5, 'hitung']] },
    { s: 'Bandingkan', t: 'Rina punya 6 apel. Dodi punya 4 apel. Berapa apel lebih banyak milik Rina daripada milik Dodi?', g: ['banding', 6, 4], o: [[6, 'tanya'], [10, 'kalimat'], [2, null], [3, 'hitung']] },
    { s: 'Kelompok sama banyak', t: 'Ada 3 kantong. Setiap kantong berisi 2 permen. Berapa semua permen?', g: ['kelompok', 3, 2], o: [[5, 'kalimat'], [6, null], [2, 'tanya'], [8, 'hitung']] }
  ]
};

/* Saran tindak lanjut untuk guru, berdasarkan kesalahan terbanyak */
const SAR = {
  cocok: 'Latih lagi memasangkan kartu kalimat dengan gambar. Bacakan kalimat satu per satu, lalu minta siswa menunjuk gambarnya (Buku Pedoman, Langkah 1).',
  urut: 'Pakai kartu kejadian cetak. Minta siswa bercerita dengan kata "pertama, lalu, terakhir" sebelum mengurutkan (Langkah 2).',
  tanya: 'Sebelum menghitung, minta siswa menunjuk kotak "Semua" dan menyebutkan apa yang dicari (Langkah 3).',
  kalimat: 'Hubungkan panel dengan kalimat matematika: dua bagian digabung berarti tanda tambah. Gunakan blok angka dan operasi (Langkah 4).',
  hitung: 'Pemahaman strukturnya sudah baik. Latih penjumlahan dengan benda konkret atau blok angka.',
  none: 'Belum ada kesalahan tercatat. Siswa siap mencoba soal Level D dengan bantuan visual minimal.'
};

/* Nama langkah untuk catatan percobaan pertama (dipakai Laporan Guru dan layar Selesai).
   Kunci tersimpan dengan awalan skema, mis. 'g:A1' atau 'k:Bp'. */
const KUNCI_FIRST = ['A1', 'A2', 'A3p', 'A4', 'Bp', 'B', 'Cp', 'C', 'D'];
const NAMA_FIRST = { A1: 'A · Pasangkan', A2: 'A · Urutkan', A3p: 'A · Panel', A4: 'A · Kalimat', Bp: 'B · Panel', B: 'B · Kalimat', Cp: 'C · Panel', C: 'C · Kalimat', D: 'D · Kalimat' };
