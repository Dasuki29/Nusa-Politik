/* ==========================================================================
   Nusa Politik — js/sumbangan.js   (v16.84, maklum balas baris 325)
   🤲 Kutipan dana bersih: empat cara menambah Dana pemain tanpa Risiko SPRM. Semua kutipan berresit dan diisytihar.
   Satu kutipan sebulan. Jumlah ikut Reputasi (0.7 hingga 1.3 kali) dan peringkat jawatan (cawangan 1, Bahagian 1.5, pusat 2.2).
   State: p.sumbangan = { i: indeks bulan akhir, a: { id: indeks bulan }, jumlah }
   ANDAIAN: semua angka penyeimbang simulasi. Penalti rasuah tidak diubah.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikSumbangan = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  var JENIS = [
    { id: 'talian', ikon: '📲', nama: 'Tabung dalam talian', ap: 1, jumlah: 1500, jeda: 1, sosial: true, ket: 'Derma kecil orang ramai. Pengikut media sosial menambah kutipan.' },
    { id: 'barang', ikon: '👕', nama: 'Jualan baju dan barangan', ap: 1, jumlah: 3000, jeda: 2, akar: 1, ket: 'Untung bersih jualan kepada penyokong.' },
    { id: 'jamuan', ikon: '🍽️', nama: 'Jamuan dana penyokong', ap: 2, jumlah: 9000, jeda: 4, ip: 5, ket: 'Tiket meja dijual kepada penyokong. Setiap tiket berresit.' },
    { id: 'peniaga', ikon: '🏪', nama: 'Sumbangan peniaga, diisytihar', ap: 1, jumlah: 6000, jeda: 6, integriti: 1, ket: 'Nama penyumbang dan jumlah diumumkan.' }
  ];
  var CONFIG = { SOSIAL: { kadar: 0.04, maks: 10000 } };
  function cari(id) { return JENIS.filter(function (d) { return d.id === id; })[0] || null; }
  function get(p) { var x = p && p.sumbangan; return { i: x && Number(x.i) || 0, a: Object.assign({}, x && x.a || {}), jumlah: x && Number(x.jumlah) || 0 }; }
  function aras(p) { var J = modul('MyPolitikJawatan', 'jawatan.js'), m = 0; try { (J.getJawatan(p) || []).forEach(function (z) { m = Math.max(m, Number(z.pangkat) || 0); }); } catch (e) { /* tiada */ } return m >= 10 ? 2.2 : m >= 7 ? 1.5 : 1; }
  function nilai(p, d) {
    var n = d.jumlah * (0.7 + 0.6 * Math.max(0, Math.min(100, Number(p.reputasi) || 0)) / 100) * aras(p), SO = d.sosial ? modul('MyPolitikSosial', 'sosial.js') : null;
    if (SO && SO.getSO) { n += Math.min(CONFIG.SOSIAL.maks, (Number(SO.getSO(p).pengikut) || 0) * CONFIG.SOSIAL.kadar); } return Math.round(n / 100) * 100;
  }
  function semak(p, id) {
    var d = cari(id), x = get(p), b; if (!d) { return 'Pilihan tidak sah.'; } if (!p || p.tamat) { return 'Tiada profil pemain.'; } if (x.i === idx(p)) { return 'Satu kutipan sahaja setiap bulan.'; }
    b = x.a[id] ? d.jeda - (idx(p) - x.a[id]) : 0; return b > 0 ? 'Boleh dibuat semula dalam ' + b + ' bulan.' : (Number(p.ap) || 0) < d.ap ? 'AP tidak mencukupi.' : '';
  }
  function kutip(id) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return { ok: false, ralat: e }; } var d = cari(id), n = nilai(p, d), x = get(p), kes = { ap: -d.ap, myr: n }; x.i = idx(p); x.a[id] = x.i; x.jumlah += n;
    if (d.ip) { kes.ip = d.ip; } if (d.akar) { kes.kesetiaan = { akarUmbi: d.akar }; }
    var r = S().applyEffects(kes, { kiraTindakan: false, pindahan: true, patch: { sumbangan: x }, log: { tindakan: 'sumbangan', nama: d.nama, peringkat: 'ahli' } }); if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat || 'Gagal.' }; }
    if (d.integriti) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { I.ubahSkor(d.integriti, 'Sumbangan diisytihar'); } catch (e2) { /* abai */ } }
    return { ok: true, jumlah: n, mesej: 'Dana +' + rm(n) + '. Semua sumbangan berresit.' };
  }
  function keadaan(p) { var x = get(p); return { jumlah: x.jumlah, senarai: JENIS.map(function (d) { return Object.assign({}, d, { nilai: nilai(p, d), sebab: semak(p, d.id) }); }) }; }
  return { CONFIG: CONFIG, JENIS: JENIS, get: get, nilai: nilai, semak: semak, kutip: kutip, keadaan: keadaan };
});
