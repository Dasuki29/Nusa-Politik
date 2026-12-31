/* ==========================================================================
   Nusa Politik — js/senarai-janji.js   (v17.16, maklum balas baris 392)
   Satu senarai semua janji pemain yang belum ditunaikan: manifesto (js/pru.js), janji gabungan (js/meja.js), parti yang dipikat (js/pikat-parti.js),
   bekas wakil yang mengosongkan kerusi (js/kosong-kerusi.js) dan jawatan kepada MP goyah (js/mp-goyah.js).
   Tiada state sendiri: dibaca terus daripada modul asal. Peringatan manifesto pada baki 6 dan 2 bulan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSenaraiJanji = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function cuba(f, d) { try { return f(); } catch (e) { return d; } }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var TUNAI = 60;   // sama dengan penilaian manifesto (kemajuan 60% dianggap ditunai)
  function manifesto(p) { var j = cuba(function () { return modul('MyPolitikPRU', 'pru.js').janjiStatus(p); }, null); return j && !j.dinilai ? j.senarai.filter(function (z) { return z.kemajuan < TUNAI; }).map(function (z) { return { id: 'm:' + z.id, ikon: z.ikon, nama: z.nama, kepada: 'Pengundi', maju: z.kemajuan, baki: j.baki, ke: 'tindakan:kawasan' }; }) : []; }
  /** [{ id, ikon, nama, kepada, maju (0-100 atau null), baki (bulan atau null), ke:'tindakan:sub' }], paling segera dahulu. */
  function senarai(p) {
    if (!p || p.tamat) { return []; } var o = manifesto(p), i = idx(p);
    cuba(function () { modul('MyPolitikMeja', 'meja.js').janji(p).forEach(function (x) { o.push({ id: 'g:' + x.i, ikon: '🤝', nama: x.nama, kepada: x.kod === 'BEBAS' ? (x.negeri ? 'ADUN Bebas' : 'Ahli Parlimen Bebas') : x.kod, maju: Math.round(x.maju / x.langkah * 100), baki: x.baki, ke: 'tindakan:kerajaan' }); }); });
    cuba(function () { var PK = modul('MyPolitikPikatParti', 'pikat-parti.js'), k = p.pikat ? PK.keadaan(p) : null; if (k) { k.ahli.forEach(function (a) { if (!a.selesai) { a.janji.forEach(function (j) { if (!j.siap) { o.push({ id: 'p:' + a.kod + j.id, ikon: j.ikon, nama: j.nama, kepada: a.kod, maju: null, baki: a.baki, ke: 'tindakan:parti' }); } }); } }); } });
    [['kk', 'MyPolitikKosongKerusi', 'kosong-kerusi.js', 'k:'], ['kkd', 'MyPolitikKosongDUN', 'kosong-dun.js', 'k:d']].forEach(function (z) { cuba(function () { var KK = modul(z[1], z[2]), x = p[z[0]]; if (x && x.hasil === 'menang' && x.janji && x.had) { Object.keys(x.janji).forEach(function (t) { if (x.janji[t] === 0) { o.push({ id: z[3] + t, ikon: KK.CONFIG.TAWAR[t].ikon, nama: KK.CONFIG.TAWAR[t].nama, kepada: x.sas.nama, maju: null, baki: Math.max(0, x.had - i), ke: 'tindakan:parti' }); } }); } }); });
    cuba(function () { var MG = modul('MyPolitikMPGoyah', 'mp-goyah.js'), k = p.mpGoyah && p.mpGoyah.janji ? MG.keadaan(p) : null; if (k && k.janji !== null) { o.push({ id: 'j', ikon: '🏛️', nama: 'Jawatan melalui rombakan kabinet', kepada: 'Ahli Parlimen goyah', maju: null, baki: Math.max(0, k.janji), ke: 'tindakan:kerajaan' }); } });
    return o.sort(function (a, b) { return (a.baki === null ? 99 : a.baki) - (b.baki === null ? 99 : b.baki); });
  }
  function prosesBulan() {
    var Sv = modul('MyPolitikSave', 'save.js'), p = Sv && Sv.loadPlayer(), l = p && !p.tamat ? manifesto(p) : []; if (!l.length || (l[0].baki !== 6 && l[0].baki !== 2)) { return { peristiwa: [] }; }
    return { peristiwa: [{ jenis: 'janji_ingat', mesej: '📌 ' + l.length + ' janji manifesto belum ditunaikan. Baki ' + l[0].baki + ' bulan sebelum dinilai.' }] };
  }
  return { senarai: senarai, manifesto: manifesto, prosesBulan: prosesBulan };
});
