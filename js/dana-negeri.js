/* ==========================================================================
   Nusa Politik — js/dana-negeri.js   (v17.11, maklum balas baris 367, mockup v17-dana-negeri dipersetujui)
   Satu Dana Negeri: dana Pejabat MB / KM / Premier (js/kementerian.js) dan dana projek (js/prestasi.js) menjadi satu tabung.
     - Semasa pemain ketua kerajaan negeri, baki sebenar ialah p[pejabat].dana; p.prestasi.dana ialah salinannya. EXCO dan ADUN: p.prestasi.dana.
     - p.prestasi.satu: true = sudah digabung; 'lepas' = bekas ketua (pelantikan semula mengambil baki prestasi); tiada = simpanan lama, kedua-dua baki dicampur sekali.
     - Simpanan kecemasan (0 / 30 / 60 juta): projek, rundingan terus dan tindakan pejabat tidak boleh menyentuhnya; isu dan kejutan boleh.
     - Baki bawah 15 juta: satu keputusan (paling kerap setiap 6 bulan).
   State dalam p.prestasi: satu, rizab, krisis:{ i }|null, krisisI.
   ANDAIAN: semua angka ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikDanaNegeri = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PN() { return modul('MyPolitikPrestasi', 'prestasi.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function bulat(n) { return Math.round(n * 10) / 10; }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  var PEJABAT = ['mb', 'kmsj', 'sabahkm', 'premier'];
  var CONFIG = { RIZAB: [0, 30, 60], TENANG: 60, RENDAH: 15, JEDA: 6, LUPUT: 2, HAD: 300, KRISIS: { tangguh: { dana: 10, lewat: 2 }, pusat: { dana: 40, ap: 2, peluang: 0.6 }, cukai: { dana: 25, pop: -4 } } };

  /** Pejabat ketua kerajaan negeri yang aktif: { kunci, meter, api, m } atau null. m = salinan keadaan pejabat. */
  function pejabat(p) {
    var P = PN(), X = modul('MyPolitikExco', 'exco.js'); if (!P || !X || P.peranan(p) !== 'ketua') { return null; } var mp = X.meterPejabat(p), KM = modul('MyPolitikKementerian', 'kementerian.js'); if (!mp || !KM) { return null; }
    [['MyPolitikMBKM', 'mb-km.js'], ['MyPolitikSabahKM', 'sabah-km.js'], ['MyPolitikSarawakPremier', 'sarawak-premier.js']].forEach(function (z) { modul(z[0], z[1]); });
    var a = KM.senarai().filter(function (z) { return z.def.kunci === mp.kunci; })[0]; return a ? { kunci: mp.kunci, meter: mp.meter, api: a, had: a.def.dana.had, m: a.get(salin(p)) } : null;
  }
  /** js/prestasi.js getP: baki sebenar dimasukkan ke dalam x. */
  function baca(p, x) {
    var q = pejabat(p); if (!q) { if (x.satu === true) { x.satu = 'lepas'; } return x; }
    x.dana = x.satu === true ? q.m.dana : x.satu === 'lepas' ? x.dana : bulat(q.m.dana + x.dana); x.satu = true; return x;
  }
  /** js/prestasi.js simpan: tampalan pejabat supaya kedua-dua baki sama. */
  function tampal(x) { var p = S().loadPlayer(), q = pejabat(p), o = {}; if (q) { q.m.dana = x.dana; o[q.kunci] = q.m; } return o; }
  function hadDana(p) { var q = pejabat(p); return q ? q.had : CONFIG.HAD; }
  function rizab(p) { var x = p && p.prestasi; return x && CONFIG.RIZAB.indexOf(x.rizab) >= 0 ? x.rizab : 0; }
  /** Sebab belanja tidak dibenarkan ('' = boleh). */
  function sebab(p, dana, kos) { return dana < kos ? 'Dana Negeri tidak cukup.' : kos > 0 && dana - kos < rizab(p) ? 'Simpanan kecemasan tidak boleh digunakan.' : ''; }
  /** js/kementerian.js: takrif ini pejabat ketua negeri? */
  function untuk(kunci) { return PEJABAT.indexOf(kunci) >= 0; }
  function perlu(p) { return !!(p && !p.tamat && PN() && PN().peranan(p) === 'ketua' && !(p.prestasi && p.prestasi.satu === true)) || !!(p && p.prestasi && p.prestasi.satu === true && PN() && PN().peranan(p) !== 'ketua'); }
  function tulis(x, kes, nama, main) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ prestasi: x }, tampal(x)), log: nama ? { tindakan: 'dana_negeri', nama: nama, peringkat: 'negeri' } : undefined }); }
  /** Gabungkan dua baki (simpanan lama atau selepas dilantik). Selamat dipanggil berulang kali. */
  function selaras() { var p = S() && S().loadPlayer(); if (!perlu(p)) { return false; } var r = tulis(PN().getP(p)); return !!(r && r.ok); }

  function setRizab(n) { var p = S().loadPlayer(); n = Number(n); if (!pejabat(p)) { return gagal('Hanya untuk ketua kerajaan negeri.'); } if (CONFIG.RIZAB.indexOf(n) < 0) { return gagal('Pilihan tidak sah.'); } var x = PN().getP(p); x.rizab = n; var h = tulis(x, {}, 'Simpanan kecemasan: RM ' + n + ' juta'); return h.ok ? { ok: true, mesej: n ? 'RM ' + n + ' juta disimpan untuk kecemasan.' : 'Tiada simpanan kecemasan.' } : gagal(h); }
  function bolehTangguh(x) { return x.projek.filter(function (j) { return j.f === 'bina' && j.maju > 0; })[0] || null; }
  function jawab(id, o) {
    var p = S().loadPlayer(), C = CONFIG.KRISIS[id], x = pejabat(p) ? PN().getP(p) : null; if (!x || !x.krisis || !C) { return gagal('Tiada keputusan menunggu.'); } var kes = {}, m, ya = true;
    if (id === 'tangguh') { var j = bolehTangguh(x), z = j && PN().PROJEK.filter(function (q) { return q.id === j.id; })[0]; if (!z) { return gagal('Tiada projek dalam pembinaan.'); } j.maju = Math.max(0, j.maju - 100 / z.bulan * C.lewat); x.dana = bulat(x.dana + C.dana); m = 'Projek ditangguhkan 2 bulan. Dana Negeri +RM ' + C.dana + ' juta.'; }
    else if (id === 'pusat') { if ((Number(p.ap) || 0) < C.ap) { return gagal('AP tidak mencukupi.'); } kes.ap = -C.ap; ya = ((o && o.rng) || Math.random)() < C.peluang; if (ya) { x.dana = bulat(x.dana + C.dana); } m = ya ? 'Persekutuan bersetuju. Dana Negeri +RM ' + C.dana + ' juta.' : 'Persekutuan menolak permintaan anda.'; }
    else { x.dana = bulat(x.dana + C.dana); m = 'Cukai tanah dinaikkan. Dana Negeri +RM ' + C.dana + ' juta, Populariti ' + C.pop + '.'; }
    x.krisis = null; var h = tulis(x, kes, 'Dana hampir habis: ' + ({ tangguh: 'tangguh projek', pusat: 'minta bantuan Persekutuan', cukai: 'naikkan cukai tanah' })[id], !!kes.ap); if (!h.ok) { return gagal(h); }
    if (C.pop) { var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.laras) { K.laras({ pop: C.pop }); } } return { ok: true, lulus: ya, mesej: m };
  }
  function prosesBulan() {
    var ev = []; selaras(); var p = S() && S().loadPlayer(), q = p && !p.tamat ? pejabat(p) : null; if (!q || !p.prestasi) { return { peristiwa: ev }; } var x = PN().getP(p), i = idx(p), ubah = false, pt = tampal(x);
    if (rizab(p) >= CONFIG.TENANG && x.dana >= CONFIG.TENANG && typeof pt[q.kunci][q.meter] === 'number' && x.tenangI !== i) { pt[q.kunci][q.meter] = clamp(pt[q.kunci][q.meter] + 1, 0, 100); x.tenangI = i; ubah = true; }
    if (x.krisis && i - x.krisis.i >= CONFIG.LUPUT) { x.krisis = null; ubah = true; }
    if (!x.krisis && x.dana < CONFIG.RENDAH && i - (x.krisisI || 0) >= CONFIG.JEDA) { x.krisis = { i: i }; x.krisisI = i; ubah = true; ev.push({ jenis: 'dana_negeri', mesej: '⚠️ Dana Negeri tinggal RM ' + x.dana + ' juta. Buat keputusan di Tindakan › Kerajaan.' }); }
    if (ubah) { S().applyEffects({}, { kiraTindakan: false, patch: Object.assign({ prestasi: x }, pt) }); } return { peristiwa: ev };
  }
  function keadaan(p) {
    var P = PN(), r = P && P.peranan(p); if (r !== 'ketua' && r !== 'exco') { return null; } var x = P.getP(p), q = pejabat(p), g = q ? q.api.ringkasan(salin(p)) : null;
    return { ketua: !!q, dana: x.dana, had: hadDana(p), bulan: g ? g.danaBulan : 0, tahun: P.ringkasan(p).danaDepan, rizab: rizab(p), boleh: Math.max(0, bulat(x.dana - rizab(p))), projek: x.projek.length, krisis: !!(q && x.krisis), tangguh: !!bolehTangguh(x) };
  }
  return { CONFIG: CONFIG, pejabat: pejabat, baca: baca, tampal: tampal, hadDana: hadDana, rizab: rizab, sebab: sebab, untuk: untuk, perlu: perlu, selaras: selaras, setRizab: setRizab, jawab: jawab, prosesBulan: prosesBulan, keadaan: keadaan };
});
