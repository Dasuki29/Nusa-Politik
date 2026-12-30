/* ==========================================================================
   Nusa Politik — js/prestasi-calon.js   (v16.79, maklum balas baris 233 dan 311, mockup v16-prestasi-calon dipersetujui)
   Prestasi calon pemilihan parti:
     1. sifat(p, nama): kecekapan, kesetiaan, pengalaman dan perwatakan setiap calon (berbenih ikut nama; tiada simpanan).
     2. kenal(p, h, c): angka tepat atau julat. Calon Cawangan dan penyandang sentiasa dikenali; Bahagian perlu 1 dan Pusat 3 lawatan Turun Padang tahun ini.
     3. Calon pilihan pemain yang menang membentuk "pasukan" sehingga pemilihan berikutnya: Kekuatan parti, Sokongan AJK dan risiko dicabar.
   State: p.pasukanParti = { tahun, parti, ahli:[{ nama, k, s, jawatan }] }
   ANDAIAN: semua angka ialah angka permainan; calon ialah watak rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPrestasiCalon = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var CONFIG = { MIN: 3, TINGGI: 65, RENDAH: 40, KUAT: 1, KUAT_HAD: 75, AJK: 2, CABAR: 0.10, PUSAT_LAWAT: 3, MAKS: 60 };
  var WATAK = { baik: ['Rajin turun padang', 'Pandai mengurus', 'Pandai berucap', 'Dikenali anak muda'], sederhana: ['Mesra dengan ahli', 'Suka bekerja sendiri', 'Berhati-hati'], lemah: ['Jarang hadir mesyuarat', 'Kerap lewat', 'Kurang pengalaman'] };

  function sifat(p, nama) {
    var r = S().rngBerbenih(String(p.id) + '|sifatCalon|' + nama), k = Math.round(30 + r() * 62), s = Math.round(22 + r() * 70), l = k >= 65 ? WATAK.baik : k >= 48 ? WATAK.sederhana : WATAK.lemah;
    return { kecekapan: k, kesetiaan: s, penggal: Math.floor(r() * 4), watak: l[Math.floor(r() * l.length)] };
  }
  function lawatan(p) { var k = p.peta && p.peta.kiraan; if (!k || Number(k.tahun) !== Number(p.tahun)) { return 0; } return Object.keys(k).reduce(function (a, z) { return a + (/^jelajah:/.test(z) ? Number(k[z]) || 0 : 0); }, 0); }
  function aras(peringkat) { return /cawangan/.test(peringkat) ? 0 : /bahagian/.test(peringkat) ? 1 : CONFIG.PUSAT_LAWAT; }
  function dikenali(p, peringkat, c) { return !!(c && c.penyandang) || lawatan(p) >= aras(String(peringkat || '')); }
  function julat(n, r) { var a = clamp(Math.floor((n - 4 - r * 12) / 5) * 5, 0, 80); return [a, a + 20]; }
  /** Maklumat calon untuk paparan: { kenal, kecekapan, kesetiaan, julatK, julatS, penggal, watak, isih }. */
  function info(p, h, c) {
    var x = sifat(p, c.nama), r = S().rngBerbenih(String(p.id) + '|julat|' + c.nama), ada = dikenali(p, h.peringkat, c), jk = julat(x.kecekapan, r()), js = julat(x.kesetiaan, r());
    return Object.assign({ kenal: ada, julatK: jk, julatS: js, isihK: ada ? x.kecekapan : (jk[0] + jk[1]) / 2, isihS: ada ? x.kesetiaan : (js[0] + js[1]) / 2, perlu: Math.max(0, aras(String(h.peringkat || '')) - lawatan(p)) }, x);
  }

  function pasukan(p) {
    var x = p && p.pasukanParti; if (!x || x.parti !== p.parti || !Array.isArray(x.ahli) || !x.ahli.length) { return null; } var P = modul('MyPolitikPRU', 'pru.js'); if (P && P.dipecat && P.dipecat(p)) { return null; }
    var n = x.ahli.length, a = function (z) { return Math.round(x.ahli.reduce(function (t, y) { return t + y[z]; }, 0) / n); }; return { tahun: x.tahun, n: n, cukup: n >= CONFIG.MIN, kecekapan: a('k'), kesetiaan: a('s'), ahli: x.ahli };
  }
  /** Dipanggil oleh election.js selepas kertas undi dikira: hasil = [{ kod, jawatan, pilihan, pemenang }]. */
  function rekodKertas(p, hasil) {
    var x = p.pasukanParti && p.pasukanParti.tahun === p.tahun && p.pasukanParti.parti === p.parti ? salin(p.pasukanParti) : { tahun: p.tahun, parti: p.parti, ahli: [] }, ada = false;
    (hasil || []).forEach(function (h) { if (/^perwakilan/.test(h.kod)) { return; } ada = true; (h.pilihan || []).forEach(function (n) { if (n === p.nama || (h.pemenang || []).indexOf(n) < 0 || x.ahli.some(function (a) { return a.nama === n; })) { return; } var s = sifat(p, n); x.ahli.push({ nama: n, k: s.kecekapan, s: s.kesetiaan, jawatan: h.jawatan }); }); });
    x.ahli = x.ahli.slice(-CONFIG.MAKS); return ada ? x : null;
  }
  function risikoCabar(p) { var t = pasukan(p); return t && t.cukup && t.kesetiaan < CONFIG.RENDAH ? CONFIG.CABAR : 0; }
  function prosesBulan() {
    var p = S().loadPlayer(), t = p && !p.tamat ? pasukan(p) : null; if (!t || !t.cukup) { return { peristiwa: [] }; }
    if (t.kecekapan >= CONFIG.TINGGI) { var K = modul('MyPolitikKewanganParti', 'kewangan-parti.js'); if (K && K.tambahKuat) { K.tambahKuat(CONFIG.KUAT, CONFIG.KUAT_HAD); } }
    if (t.kesetiaan >= CONFIG.TINGGI) { S().applyEffects({ kesetiaan: { ajk: CONFIG.AJK } }, { kiraTindakan: false, log: { tindakan: 'pasukan_parti', nama: 'Pasukan parti yang setia', peringkat: 'bulan' } }); }
    return { peristiwa: [] };
  }
  return { CONFIG: CONFIG, sifat: sifat, info: info, lawatan: lawatan, dikenali: dikenali, pasukan: pasukan, rekodKertas: rekodKertas, risikoCabar: risikoCabar, prosesBulan: prosesBulan };
});
