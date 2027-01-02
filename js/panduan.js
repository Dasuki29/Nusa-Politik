/* ==========================================================================
   Nusa Politik — js/panduan.js   (v17.30, maklum balas baris 227, mockup v17-panduan-12-bulan dipersetujui)
   🧭 Panduan 12 bulan pertama untuk watak baharu: satu tugasan mudah setiap bulan, boleh dilangkau atau ditutup.
   State p.panduan = { n: tugasan semasa (0-12), i: idx bulan tugasan terakhir selesai, m: bilTindakan semasa tugasan dibuka, tutup }
   Simpanan lama tiada p.panduan: kad tidak dipaparkan. Boleh dibuka semula di Bantuan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikPanduan = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var IP = 2;
  /* buat: true = selesai selepas satu tindakan sebenar; selain itu selesai apabila pemain dibawa ke tempatnya. {ip} dan lain-lain = istilah yang boleh ditekan. */
  var TUGAS = [
    { id: 'akar', ikon: '🌱', nama: 'Kenali cawangan anda', teks: 'Buat satu tindakan akar umbi. Ia menaikkan {ip} anda.', ke: 'tindakan:utama', buat: true },
    { id: 'peta', ikon: '🗺️', nama: 'Lihat kawasan anda', teks: 'Buka Peta dan cari kawasan anda. Warna menunjukkan kekuatan parti.', ke: 'peta' },
    { id: 'mesyuarat', ikon: '🏛️', nama: 'Hadiri mesyuarat', teks: 'Mesyuarat menaikkan sokongan {perwakilan}. Lihat bila mesyuarat parti dibuka.', ke: 'mesyuarat' },
    { id: 'stres', ikon: '🧘', nama: 'Jaga Stres anda', teks: 'Setiap kerja menambah {stres}. Jika lebih 60, Kesihatan mula merosot.', ke: 'profil:peribadi' },
    { id: 'akhbar', ikon: '📰', nama: 'Baca akhbar bulan ini', teks: 'Akhbar memberitahu apa yang berlaku dalam negara dan dalam parti anda.', ke: 'tindakan:utama' },
    { id: 'keluarga', ikon: '👨‍👩‍👧', nama: 'Kenali keluarga anda', teks: 'Keluarga memberi sokongan dan boleh mewarisi perjuangan anda.', ke: 'profil:keluarga' },
    { id: 'dana', ikon: '💰', nama: 'Semak Dana anda', teks: 'Lihat gaji dan belanja setiap bulan. {dana} diperlukan untuk hampir semua kempen.', ke: 'profil:peribadi' },
    { id: 'media', ikon: '📱', nama: 'Buka media sosial', teks: 'Hantar satu kandungan. Pengikut yang ramai membantu kempen anda.', ke: 'tindakan:media' },
    { id: 'misi', ikon: '🎯', nama: 'Cuba misi parti', teks: 'Misi bulanan memberi ganjaran kepada ahli yang rajin.', ke: 'tindakan:parti' },
    { id: 'pilih', ikon: '🗳️', nama: 'Bersedia untuk pemilihan parti', teks: 'Lihat jawatan yang boleh ditandingi dan {ip} yang diperlukan.', ke: 'pemilihan' },
    { id: 'kerjaya', ikon: '🪜', nama: 'Rancang kerjaya anda', teks: 'Lihat jawatan anda sekarang dan langkah seterusnya.', ke: 'profil:kerjaya' },
    { id: 'pru', ikon: '📋', nama: 'Rancang pilihan raya', teks: 'Lihat bila pilihan raya seterusnya dan syarat menjadi calon.', ke: 'pemilihan' }
  ];
  var ISTILAH = [
    { id: 'ip', nama: 'IP', maksud: 'Pengaruh anda. Diperlukan untuk bertanding dan melobi.' }, { id: 'ap', nama: 'AP', maksud: 'Tenaga untuk bertindak. Bertambah setiap bulan.' }, { id: 'dana', nama: 'Dana', maksud: 'Wang peribadi anda dalam RM.' },
    { id: 'stres', nama: 'Stres', maksud: 'Tekanan kerja. Turunkan dengan rehat atau percutian.' }, { id: 'akar', nama: 'Akar Umbi', maksud: 'Sokongan ahli biasa di cawangan.' }, { id: 'perwakilan', nama: 'Perwakilan', maksud: 'Orang yang mengundi dalam pemilihan parti.' }, { id: 'reputasi', nama: 'Reputasi', maksud: 'Nama baik anda di mata rakyat.' }, { id: 'pru', nama: 'PRU dan PRK', maksud: 'Pilihan Raya Umum, dan Pilihan Raya Kecil bagi satu kerusi kosong.' }
  ];
  function mulakan(p) { p.panduan = { n: 0, i: 0, m: Number(p.bilTindakan) || 0 }; }
  function get(p) { var x = p && p.panduan; return x && typeof x === 'object' ? Object.assign({ n: 0, i: 0, m: 0 }, x) : null; }
  function simpan(x, kes, log) { return S().applyEffects(kes || {}, { kiraTindakan: false, tanpaKesukaran: true, patch: { panduan: x }, log: log ? { tindakan: 'panduan', nama: log, peringkat: 'ahli' } : undefined }); }
  /** { fasa:'tugas'|'tunggu'|'tamat', ... } atau null. */
  function keadaan(p) { var x = get(p); if (!x || x.tutup || p.tamat) { return null; } if (x.n >= TUGAS.length) { return x.papar ? null : { fasa: 'tamat', n: x.n, jumlah: TUGAS.length }; } return { fasa: x.i === idx(p) ? 'tunggu' : 'tugas', n: x.n, jumlah: TUGAS.length, tugas: TUGAS[x.n], siap: !!TUGAS[x.n].buat && (Number(p.bilTindakan) || 0) > x.m }; }
  function maju(p, x, ganjaran) {
    var t = TUGAS[x.n], PK = modul('MyPolitikPeringkat', 'peringkat.js'), kt = t.ke.split(':'), gk = PK && ganjaran && PK.kunci(p, kt[1] ? (kt[0] === 'profil' ? 'pf' : 'tn') : 'tab', kt[1] || kt[0]); if (gk) { PK.buka(gk.id); }   // v17.63: tugasan membuka bahagiannya
    x.n += 1; x.i = ganjaran ? idx(p) : 0; x.m = Number(p.bilTindakan) || 0; var habis = x.n >= TUGAS.length, r = simpan(x, ganjaran ? { ip: IP } : {}, ganjaran ? 'Panduan: ' + t.nama : ''); return r.ok ? { ok: true, habis: habis, mesej: ganjaran ? 'Tugasan selesai. IP +' + IP + '.' : 'Tugasan dilangkau.' } : { ok: false, ralat: r.ralat };
  }
  /** Pemain dibawa ke tempat tugasan. Tugasan lawatan terus selesai. */
  function buka() { var p = S().loadPlayer(), k = p && keadaan(p); if (!k || k.fasa !== 'tugas') { return { ok: false, ralat: 'Tiada tugasan sekarang.' }; } if (k.tugas.buat) { return { ok: true, ke: k.tugas.ke, mesej: '' }; } var r = maju(p, get(p), true); return Object.assign(r, { ke: k.tugas.ke }); }
  /** Tuntut ganjaran tugasan yang memerlukan tindakan. */
  function tuntut() { var p = S().loadPlayer(), k = p && keadaan(p); return k && k.fasa === 'tugas' && k.siap ? maju(p, get(p), true) : { ok: false, ralat: 'Tugasan belum selesai.' }; }
  function langkau() { var p = S().loadPlayer(), k = p && keadaan(p); return k && k.fasa === 'tugas' ? maju(p, get(p), false) : { ok: false, ralat: 'Tiada tugasan sekarang.' }; }
  function tutup() { var p = S().loadPlayer(), x = get(p); if (!x) { return { ok: false, ralat: 'Tiada tugasan sekarang.' }; } if (x.n >= TUGAS.length) { x.papar = 1; } else { x.tutup = 1; } var r = simpan(x); return r.ok ? { ok: true, mesej: 'Panduan ditutup. Buka semula di Bantuan.' } : r; }
  function bukaSemula() { var p = S().loadPlayer(); if (!p || p.tamat) { return { ok: false, ralat: 'Tiada profil pemain.' }; } var x = get(p); if (!x || x.n >= TUGAS.length) { x = { n: 0, i: 0, m: Number(p.bilTindakan) || 0 }; } delete x.tutup; delete x.papar; var r = simpan(x); return r.ok ? { ok: true, mesej: 'Panduan dibuka di tab Tindakan.' } : r; }
  return { TUGAS: TUGAS, ISTILAH: ISTILAH, IP: IP, mulakan: mulakan, get: get, keadaan: keadaan, buka: buka, tuntut: tuntut, langkau: langkau, tutup: tutup, bukaSemula: bukaSemula };
});
