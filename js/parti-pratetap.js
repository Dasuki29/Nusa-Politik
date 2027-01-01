/* ==========================================================================
   Nusa Politik — js/parti-pratetap.js   (v17.43, baris 281, mockup v18-parti-sarawak-2021 dipersetujui)
   Empat parti tempatan yang bertanding dalam PRN Sarawak 2021: PBK, ASPIRASI, PBDS dan PWR (dahulu SEDAR; nama baharu diluluskan ROS pada Ogos 2026).
     Pemain bermula sebagai Ahli Biasa. Enjin parti sendiri digunakan (p.parti = 'PSENDIRI', p.partiSendiri.pra = kod): js/parti-sendiri.js, js/parti-sarawak.js.
     Nilai pilihan pada borang: 'SW:<kod>'. Pilihan semasa disimpan dalam sessionStorage 'nusa_pra' sehingga pendaftaran selesai.
     Presiden NPC membina parti perlahan-lahan; buka Bahagian, ceramah, pakatan dan bendera hanya untuk Presiden.
   ANDAIAN: dasar, kelebihan dan kekuatan ialah angka permainan. Semua tokoh rekaan. Isu keluar Malaysia tidak dimasukkan; PBK dan ASPIRASI memperjuangkan hak dalam MA63.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPratetap = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  var KUNCI = 'nusa_pra';
  /* a = indeks DASAR js/parti-sendiri.js (0 luar bandar, 3 integriti, 4 Hak Sarawak); ciri = kelebihan tersendiri */
  var SENARAI = {
    PBK: { nm: 'Parti Bumi Kenyalang', sk: 'PBK', fail: 'pbk', warna: '#C8102E', a: 4, kekuatan: 9, ahli: 9000, ciri: { ikon: '🏙️', nama: 'Hak Sarawak (MA63)', kesan: 'Undi kawasan bandar +3', undi: { URBAN: 3 } } },
    ASPIRASI: { nm: 'Parti Aspirasi Rakyat Sarawak', sk: 'ASPIRASI', fail: 'aspirasi', warna: '#E11B22', a: 4, kekuatan: 5, ahli: 4000, ciri: { ikon: '🤲', nama: 'Bantuan pendapatan asas', kesan: 'Rekrut: Akar Umbi +3', akar: 3 } },
    PBDS: { nm: 'Parti Bansa Dayak Sarawak', sk: 'PBDS', fail: 'pbds', warna: '#0A5AE0', a: 0, kekuatan: 5, ahli: 5000, ciri: { ikon: '🌾', nama: 'Pembangunan pedalaman', kesan: 'Undi luar bandar +5', undi: { RURAL: 5 } } },
    PWR: { nm: 'Parti Wawasan Rakyat', sk: 'PWR', fail: 'pwr', warna: '#1F3A68', a: 3, kekuatan: 4, ahli: 3000, ciri: { ikon: '🏠', nama: 'Bantuan keluarga', kesan: 'Kos buka Bahagian −20%', kos: 0.8 } }
  };
  function ada(k) { return !!SENARAI[k]; }
  function dari(v) { var m = /^SW:([A-Z]+)$/.exec(String(v || '')); return m && ada(m[1]) ? m[1] : null; }
  function identiti(k) { var x = SENARAI[k]; return x ? { pra: k, nm: x.nm, sk: x.sk, b: 0, i: 0, w1: 0, w2: 0, a: x.a, logo: 'assets/images/logo-' + x.fail + '.png', logoI: k, bdF: 'assets/images/bendera-' + x.fail + '.png', warna: x.warna } : null; }
  function simpanan() { try { return root.sessionStorage; } catch (e) { return null; } }
  function tetap(k) { var s = simpanan(); if (!s) { return; } try { if (ada(k)) { s.setItem(KUNCI, k); } else { s.removeItem(KUNCI); } } catch (e) { /* mod peribadi */ } }
  function pilihan() { var s = simpanan(), k = null; try { k = s && s.getItem(KUNCI); } catch (e) { k = null; } return ada(k) ? k : null; }
  /** Lengkapkan profil baharu (selepas buildPlayerProfile dengan parti 'PSENDIRI'). */
  function pasang(p, k) {
    var x = SENARAI[k], n = p && p.kod ? parseInt(p.kod.parlimen, 10) : 0, y; if (!x) { return p; } y = identiti(k);
    y.status = 'aktif'; y.pl = { t: 0, c: 1, h: 1 }; y.pj = []; y.bulan = 0; y.tolak = 0; y.mula = { tahun: parseInt(p.tahun, 10) || 2026, bulan: parseInt(p.bulan, 10) || 1 }; y.kekuatan = x.kekuatan; y.ahli = x.ahli; y.bahagian = n ? ['P.' + ('00' + n).slice(-3)] : []; y.pusat = {};
    p.parti = 'PSENDIRI'; p.partiSendiri = y; return p;
  }
  function kod(p) { var x = p && p.parti === 'PSENDIRI' && p.partiSendiri; return x && ada(x.pra) ? x.pra : null; }
  function ciri(p) { var k = kod(p); return k ? SENARAI[k].ciri : null; }
  function undi(p, jenis) { var c = ciri(p); return c && c.undi ? c.undi[jenis] || 0 : 0; }
  return { SENARAI: SENARAI, ada: ada, dari: dari, identiti: identiti, tetap: tetap, pilihan: pilihan, pasang: pasang, kod: kod, ciri: ciri, undi: undi };
});
