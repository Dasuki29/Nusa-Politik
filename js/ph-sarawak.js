/* ==========================================================================
   Nusa Politik — js/ph-sarawak.js   (v14.38, maklum balas baris 55, mockup dipersetujui)
   PH (PKR, DAP, AMANAH) bertanding di Sarawak:
     - Pembahagian kerusi PH Sarawak sendiri (satu calon PH setiap kerusi, tiada pertindihan):
         Parlimen (31): DAP 6 (bandar majoriti Cina + Bintulu), AMANAH 4 (Melayu-Melanau), PKR 21 (Dayak dan campuran).
         DUN (82): AMANAH = DUN dalam 4 Parlimen AMANAH (11); DAP = Bumiputera < 65% (15); PKR = selebihnya (56).
     - PRN Sarawak berasingan (antara muka sama seperti js/sabah.js, dipanggil oleh js/pru.js): DUN dalam PRN Sarawak, Parlimen dalam PRU.
         PRN Sarawak ikut jadual js/sarawak.js (2027); PRU 4 tahun selepas PRN (bulan 3); PRN 1 tahun selepas PRU.
     - Lawan GPS dan PSB; kekuatan asas: bandar Cina 0, Dayak / campuran −8, Melayu-Melanau −10.
     - GPS membentuk kerajaan negeri: ADUN PH di Sarawak ialah pembangkang negeri (MP ikut kerajaan Persekutuan).
   ANDAIAN: pembahagian dan nilai ialah anggaran permainan, bukan rundingan kerusi PH sebenar.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSarawakPH = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function SW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function hash(t) { var h = 7; t = String(t || ''); for (var i = 0; i < t.length; i++) { h = (h * 31 + t.charCodeAt(i)) >>> 0; } return h; }
  function DATA() { return modul('MyPolitikPKRData', 'pkr-data.js'); }          // data kawasan Sarawak lengkap (31 Parlimen, 82 DUN)
  function SWK() { return modul('MyPolitikSarawak', 'sarawak.js'); }

  var CONFIG = {
    PARTI: ['PKR', 'DAP', 'AMANAH'],
    PL_DAP: ['P.195', 'P.196', 'P.208', 'P.211', 'P.212', 'P.217'],
    PL_AMANAH: ['P.193', 'P.194', 'P.200', 'P.206'],
    DUN_DAP_BUMI: 65,
    OFSET: { cina: 0, dayak: -8, melayu: -10 },
    PRN: { tahun: 2027, bulan: 6 }, PRU_SELEPAS_PRN: { tahun: 4, bulan: 3 }, PRN_SELEPAS_PRU: { tahun: 1 },
    JUMLAH: 82, ANGGARAN: { GPS: [72, 78], PSB: [1, 4] }
  };
  function kodPL(p) { var k = p && p.kod && p.kod.parlimen; return k ? 'P.' + String(parseInt(k, 10)).padStart(3, '0') : null; }
  function noPL(kp) { return kp ? parseInt(String(kp).replace('P.', ''), 10) : 0; }
  /** Kerusi Parlimen pemain di Sarawak (P.192-P.222)? */
  function diSW(p) { var n = noPL(kodPL(p)); return n >= 192 && n <= 222; }
  function phParti(p) { return !!p && CONFIG.PARTI.indexOf(p.parti) >= 0; }
  /** Antara muka PRN (js/pru.js): pemain bukan parti Sarawak yang berpangkalan di Sarawak. */
  function adalah(p) { return !!p && !SW(p.parti) && (/sarawak/i.test(String(p.negeri || '')) || diSW(p)); }
  function pemilikPL(kp) { return CONFIG.PL_DAP.indexOf(kp) >= 0 ? 'DAP' : CONFIG.PL_AMANAH.indexOf(kp) >= 0 ? 'AMANAH' : 'PKR'; }
  function pemilikDUN(kd) { var d = DATA(), x = d && d.dun[kd]; if (!x) { return null; } return CONFIG.PL_AMANAH.indexOf(x.p) >= 0 ? 'AMANAH' : x.m < CONFIG.DUN_DAP_BUMI ? 'DAP' : 'PKR'; }
  function kodDUN(p, kp) { var d = DATA(), pl = d && d.parlimen[kp]; return pl && p.kod && p.kod.dun && parseInt(p.kod.dun, 10) > 0 ? pl.ng + '_N.' + String(parseInt(p.kod.dun, 10)).padStart(2, '0') : null; }
  /** Kawasan PH Sarawak (antara muka kawasan() PKR / DAP / AMANAH), atau null jika bukan Sarawak. */
  function kawasan(p) {
    if (!phParti(p) || !diSW(p)) { return null; }
    var d = DATA(), kp = kodPL(p), pl = d && d.parlimen[kp], kd = kodDUN(p, kp), dn = kd && d.dun[kd] ? Object.assign({ kod: kd }, d.dun[kd]) : null;
    return { parlimen: pl ? Object.assign({ kod: kp }, pl) : null, dun: dn, kuotaPL: pemilikPL(kp) === p.parti, kuotaDUN: !!(dn && pemilikDUN(kd) === p.parti),
      pemilikPL: pemilikPL(kp), pemilikDUN: kd ? pemilikDUN(kd) : null, sarawak: true, bilBahagian: Object.keys(d.parlimen).length };
  }
  function sebabKuota(p, jenis) {
    var k = kawasan(p); if (!k) { return null; }
    return jenis === 'PARLIMEN' ? 'Kerusi Parlimen ini untuk ' + k.pemilikPL + ' dalam pembahagian kerusi PH Sarawak' : 'DUN ini untuk ' + (k.pemilikDUN || 'rakan PH') + ' dalam pembahagian kerusi PH Sarawak';
  }
  function jenisKawasan(m, kp) { return CONFIG.PL_AMANAH.indexOf(kp) >= 0 ? 'melayu' : m < CONFIG.DUN_DAP_BUMI ? 'cina' : 'dayak'; }
  function ofset(p, jenis) {
    var k = kawasan(p); if (!k) { return 0; }
    var m = jenis === 'DUN' && k.dun ? k.dun.m : k.parlimen ? k.parlimen.m : 80, kp = jenis === 'DUN' && k.dun ? k.dun.p : k.parlimen && k.parlimen.kod;
    return CONFIG.OFSET[jenisKawasan(m, kp)];
  }
  function lawan() { return ['GPS', 'PSB']; }
  function ringkasan() {
    var d = DATA(), c = { PL: { PKR: 0, DAP: 0, AMANAH: 0 }, DUN: { PKR: 0, DAP: 0, AMANAH: 0 } };
    if (!d) { return c; }
    Object.keys(d.parlimen).filter(function (k) { var n = noPL(k); return n >= 192 && n <= 222; }).forEach(function (k) { c.PL[pemilikPL(k)]++; });
    Object.keys(d.dun).filter(function (k) { return /^13_/.test(k); }).forEach(function (k) { c.DUN[pemilikDUN(k)]++; });
    return c;
  }

  /* ---------- Jadual PRN Sarawak (antara muka js/sabah.js) ---------- */
  function jadual(p) { var S = SWK(); return S && S.jadual ? S.jadual(p) : { tahun: CONFIG.PRN.tahun, bulan: CONFIG.PRN.bulan }; }
  function jadualBerikut(p, jenisTamat) {
    var t = parseInt(p.tahun, 10) || CONFIG.PRN.tahun;
    return jenisTamat === 'PRN' ? { jenis: 'PRU', tahun: t + CONFIG.PRU_SELEPAS_PRN.tahun, bulan: CONFIG.PRU_SELEPAS_PRN.bulan }
      : { jenis: 'PRN', tahun: t + CONFIG.PRN_SELEPAS_PRU.tahun, bulan: jadual(p).bulan };
  }
  function jadualAwal(p, pru) {
    var now = (parseInt(p.tahun, 10) || 2026) * 12 + (parseInt(p.bulan, 10) || 1), j = jadual(p);
    if (!(pru.sejarah && pru.sejarah.length) && !pru.aktif && now <= j.tahun * 12 + j.bulan) { return { jenis: 'PRN', tahun: j.tahun, bulan: j.bulan }; }
    return { jenis: 'PRU', tahun: pru.tahunPRU, bulan: pru.bulanPRU };                  // simpanan lama: PRU sedia ada diteruskan, PRN Sarawak selepasnya
  }
  /** Anggaran 82 DUN Sarawak selepas PRN: GPS membentuk kerajaan negeri; PH ikut populariti. */
  function kerusiPRN(p, pop, menang) {
    var h = hash((p && (p.id || p.nama)) + '|' + (p && p.tahun)), A = CONFIG.ANGGARAN;
    var gps = A.GPS[0] + h % (A.GPS[1] - A.GPS[0] + 1), psb = A.PSB[0] + (h >> 4) % (A.PSB[1] - A.PSB[0] + 1);
    var ph = clamp(Math.round(4 + ((Number(pop) || 45) - 45) / 5), 2, CONFIG.JUMLAH - gps - psb);
    var lain = Math.max(0, CONFIG.JUMLAH - gps - psb - ph);
    var PSw = p && p.parti === 'PSENDIRI' ? modul('MyPolitikPartiSarawak', 'parti-sarawak.js') : null; if (PSw && PSw.adalah(p)) { return PSw.kerusiPRN(p, { tahun: parseInt(p.tahun, 10), PSB: psb }, menang); }   // v16.71
    return { tahun: parseInt(p.tahun, 10), GPS: gps, PH: ph, PSB: psb, lain: lain, kerajaanPH: false };
  }

  return { CONFIG: CONFIG, adalah: adalah, diSW: diSW, kawasan: kawasan, sebabKuota: sebabKuota, ofset: ofset, lawan: lawan, pemilikPL: pemilikPL, pemilikDUN: pemilikDUN, ringkasan: ringkasan,
    jadual: jadual, jadualBerikut: jadualBerikut, jadualAwal: jadualAwal, kerusiPRN: kerusiPRN };
});
