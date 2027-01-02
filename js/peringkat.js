/* ==========================================================================
   Nusa Politik — js/peringkat.js   (v17.63, mockup v17-permulaan-berperingkat dipersetujui)
   Permulaan berperingkat: watak baharu bermula dengan Peta, Tindakan (Utama) dan Profil sahaja; bahagian lain dibuka sedikit demi sedikit.
   Paparan sahaja: peraturan, ganjaran dan kesukaran tidak berubah, dan tiada tindakan disekat oleh enjin.
   State p.mulaan = { i: idx bulan pertama, lihat: { id:1 }, buka: { id:1 }, semua, siap }. Simpanan lama tiada p.mulaan: semua dipaparkan.
   Semua dibuka apabila: jawatan pertama, wakil rakyat, jawatan kerajaan, bukan lagi ahli parti, bulan ke-12, atau "Tunjuk semua sekarang".
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikPeringkat = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function E() { return modul('MyPolitikElection', 'election.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  /* bl = bulan ke berapa sejak bermula; tab / tn / pf = tab, sub-tab Tindakan dan sub-tab Profil yang dibuka. */
  var KUMPULAN = [
    { id: 'parti', ikon: '🏛️', nama: 'Mesyuarat dan Parti', bl: 2, tab: ['mesyuarat'], tn: ['parti'], pf: ['parti'], teks: 'Hadiri mesyuarat parti dan pilih satu misi setiap bulan.', ke: 'mesyuarat' },
    { id: 'pemilihan', ikon: '🗳️', nama: 'Pemilihan parti', bl: 6, blTahun: 3, tab: ['pemilihan'], tn: [], pf: [], teks: 'Lihat jawatan yang boleh ditandingi.', ke: 'pemilihan' },
    { id: 'keluarga', ikon: '👪', nama: 'Keluarga dan Media', bl: 5, tab: [], tn: ['media'], pf: ['keluarga'], teks: 'Keluarga memberi sokongan, dan pengikut media sosial membantu kempen anda.', ke: 'profil:keluarga' },
    { id: 'lain', ikon: '💼', nama: 'Kerajaan, gabungan dan aset luar', bl: 12, tab: [], tn: ['kerajaan', 'kawasan'], pf: ['pencapaian', 'kerjaya'], teks: '', ke: '' }
  ];
  function mulakan(p) { p.mulaan = { i: idx(p), lihat: {}, buka: {} }; }
  function get(p) { var x = p && p.mulaan; return x && typeof x === 'object' && x.i ? { i: x.i, lihat: Object.assign({}, x.lihat), buka: Object.assign({}, x.buka), semua: x.semua || 0, siap: x.siap || 0 } : null; }
  function tahunPemilihan(p) { try { return !!E().adalahTahunPemilihan(p.tahun); } catch (e) { return false; } }
  function penuh(p, x) {
    var st = p.pru && p.pru.status;
    return !!(x.semua || x.buka.lain || (p.jawatanList || []).length || st || p.mulaBebas || (p.pro && p.pro.aktif) || (p.kabinet && p.kabinet.hasGovernmentRole) || (p.tyt && p.tyt.aktif) || (p.duta && p.duta.aktif) || (p.etika && /^(dipecat|dilarang)$/.test(p.etika.status)) || idx(p) - x.i >= 11);
  }
  function bulanBuka(p, x, g) { return g.blTahun && tahunPemilihan(p) ? g.blTahun : g.bl; }
  /** Keadaan peringkat, atau null jika semua bahagian dipaparkan seperti biasa: { buka:{id:1}, kunci:[{g, bulan}], baharu: g|null }. */
  function keadaan(p) {
    var x = get(p); if (!x || p.tamat || penuh(p, x)) { return null; } var n = idx(p) - x.i + 1, o = { buka: {}, kunci: [], baharu: null };
    KUMPULAN.forEach(function (g) {
      var b = bulanBuka(p, x, g); if (x.buka[g.id] || n >= b) { o.buka[g.id] = 1; if (!x.lihat[g.id] && !x.buka[g.id] && !o.baharu) { o.baharu = g; } } else { o.kunci.push({ g: g, bulan: (x.i - 1 + b - 1) % 12 + 1 }); }
    });
    return o;
  }
  /** true sekali sahaja: pemain yang melalui peringkat kini mempunyai semua bahagian. */
  function baruSiap(p) { var x = get(p); return !!(x && !p.tamat && !x.siap && !x.semua && !x.buka.lain && penuh(p, x)); }
  /** Kumpulan yang mengunci satu tempat (jenis: 'tab' | 'tn' | 'pf'), atau null. */
  function kunci(p, jenis, id) { var k = keadaan(p); if (!k) { return null; } var z = k.kunci.filter(function (y) { return y.g[jenis].indexOf(id) >= 0; })[0]; return z ? z.g : null; }
  function simpan(x) { return S().applyEffects({}, { kiraTindakan: false, tanpaKesukaran: true, patch: { mulaan: x } }); }
  function ubah(fn) { var p = S().loadPlayer(), x = get(p); if (!x) { return { ok: false, ralat: 'Tiada tugasan sekarang.' }; } fn(x); return simpan(x); }
  function buka(id) { return ubah(function (x) { x.buka[id] = 1; }); }
  function lihat(id) { return ubah(function (x) { x.lihat[id] = 1; }); }
  function semua() { return ubah(function (x) { x.semua = 1; }); }
  function tutupSiap() { return ubah(function (x) { x.siap = 1; }); }
  /** Maklumat kad Pemilihan: { ip, bulan } daripada peraturan parti sebenar. */
  function maklumatPemilihan(p) {
    var o = { tahunIni: tahunPemilihan(p), ip: 0, bulan: 0 };
    try { var k = modul('MyPolitikOrdinaryMember', 'ordinaryMember.js'); o.ip = k && k.getKelayakanBertanding ? Number(k.getKelayakanBertanding(p).ipMin) || 0 : 0; } catch (e) { /* abai */ }
    try { E().getStatusModul(p).pertandingan.forEach(function (z) { var m = z.jenis === 'jawatan' && z.tetingkap && Number(z.tetingkap.mula); if (m && (!o.bulan || m < o.bulan)) { o.bulan = m; } }); } catch (e) { /* abai */ }
    return o;
  }
  return { KUMPULAN: KUMPULAN, mulakan: mulakan, get: get, keadaan: keadaan, baruSiap: baruSiap, kunci: kunci, buka: buka, lihat: lihat, semua: semua, tutupSiap: tutupSiap, maklumatPemilihan: maklumatPemilihan };
});
