/* ==========================================================================
   Nusa Politik — js/ibadah.js   (v17.29, maklum balas baris 250 dan 426)
   🕋 Umrah dan Haji untuk watak beragama Islam.
     - Umrah: sekali setahun, Stres turun, tiada gelaran.
     - Haji: daftar, tunggu giliran 24 bulan, kemudian tunaikan sekali. Gelaran Haji atau Hajah di hadapan nama (boleh disembunyikan).
   State p.ibadah = { umrah: tahun, kali, haji: { daftar: idx, tahun: tahun|null, sorok } }
   ANDAIAN: kos, giliran dan kesan ialah angka permainan. Giliran sebenar jauh lebih lama.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikIbadah = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var CONFIG = { UMRAH: { ap: 2, myr: 10000, stres: -20, sihat: 3 }, DAFTAR: { myr: 1300, giliran: 24 }, HAJI: { ap: 4, myr: 35000, stres: -30, sihat: 5, reputasi: 1 } };
  function islam(p) { var K = modul('MyPolitikKeluarga', 'keluarga.js'); return !!(p && K && K.agama && K.agama(p) === 'islam'); }
  function get(p) { var x = p && p.ibadah && typeof p.ibadah === 'object' ? JSON.parse(JSON.stringify(p.ibadah)) : {}; x.haji = x.haji || {}; return x; }
  function kos(p, a) { var n = a === 'umrah' ? CONFIG.UMRAH.myr : a === 'daftar' ? CONFIG.DAFTAR.myr : CONFIG.HAJI.myr, Sv = S(); return Sv && Sv.kosSebenar ? Sv.kosSebenar(p, n) : n; }
  function perempuan(p) { var K = modul('MyPolitikKeluarga', 'keluarga.js'); return !!(K && K.jantinaPemain ? K.jantinaPemain(p) === 'P' : p.jantina === 'P' || (p.demografik && p.demografik.jantina === 'P')); }
  function semak(p, a) {
    if (!p || p.tamat) { return 'Tiada profil pemain.'; } if (!islam(p)) { return 'Untuk watak beragama Islam sahaja.'; } var T = ST(), x = get(p), h = x.haji, i = idx(p); if (T && T.dipenjara && T.dipenjara(p)) { return 'Tidak tersedia semasa dipenjara.'; }
    if (a === 'umrah' && x.umrah === parseInt(p.tahun, 10)) { return 'Umrah sekali setahun.'; }
    if (a === 'daftar' && h.daftar) { return 'Anda sudah mendaftar.'; }
    if (a === 'haji') { if (h.tahun) { return 'Anda sudah menunaikan haji.'; } if (!h.daftar) { return 'Daftar haji dahulu.'; } if (i < h.daftar + CONFIG.DAFTAR.giliran) { return 'Giliran anda dalam ' + (h.daftar + CONFIG.DAFTAR.giliran - i) + ' bulan.'; } }
    if (['umrah', 'daftar', 'haji'].indexOf(a) < 0) { return 'Pilihan tidak sah.'; }
    var ap = a === 'umrah' ? CONFIG.UMRAH.ap : a === 'haji' ? CONFIG.HAJI.ap : 0; if ((Number(p.ap) || 0) < ap) { return 'AP tidak mencukupi.'; }
    return (Number(p.myr) || 0) < kos(p, a) ? 'Dana tidak mencukupi.' : '';
  }
  function buat(a) {
    var p = S().loadPlayer(), e = semak(p, a); if (e) { return { ok: false, ralat: e }; }
    var x = get(p), C = a === 'umrah' ? CONFIG.UMRAH : a === 'haji' ? CONFIG.HAJI : CONFIG.DAFTAR, kes = { myr: -kos(p, a) }, T = ST();
    if (C.ap) { kes.ap = -C.ap; } if (C.reputasi) { kes.reputasi = C.reputasi; }
    if (a === 'umrah') { x.umrah = parseInt(p.tahun, 10); x.kali = (Number(x.kali) || 0) + 1; } else if (a === 'daftar') { x.haji = { daftar: idx(p) }; } else { x.haji.tahun = parseInt(p.tahun, 10); }
    var h = S().applyEffects(kes, { kiraTindakan: !!C.ap, tanpaKesukaran: true, pindahan: true, patch: { ibadah: x }, log: { tindakan: 'ibadah_' + a, nama: { umrah: 'Menunaikan umrah', daftar: 'Mendaftar haji', haji: 'Menunaikan haji' }[a], peringkat: 'ahli' } }); if (!h || !h.ok) { return { ok: false, ralat: h && h.ralat || 'Gagal.' }; }
    if (C.stres && T && T.laras) { T.laras({ stress: C.stres, kesihatan: C.sihat }); }
    return { ok: true, mesej: a === 'umrah' ? 'Anda selesai menunaikan umrah. Stres ' + C.stres + '.' : a === 'daftar' ? 'Pendaftaran haji diterima. Giliran anda dalam ' + C.giliran + ' bulan.' : 'Haji selesai. Gelaran ' + (perempuan(p) ? 'Hajah' : 'Haji') + ' kini berada di hadapan nama anda.' };
  }
  /** js/gelaran.js: 'Haji' / 'Hajah' atau ''. */
  function gelaran(p) { var h = p && p.ibadah && p.ibadah.haji; return h && h.tahun && !h.sorok && !/^(Haji|Hajah|Hj\.?|Hjh\.?)\s/i.test(String(p.nama || '')) ? (perempuan(p) ? 'Hajah' : 'Haji') : ''; }
  function togol() { var p = S().loadPlayer(), x = get(p); if (!x.haji.tahun) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } x.haji.sorok = !x.haji.sorok; var h = S().applyEffects({}, { kiraTindakan: false, patch: { ibadah: x } }); return h.ok ? { ok: true, mesej: 'Gelaran dikemas kini.' } : { ok: false, ralat: h.ralat }; }
  function prosesBulan() { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.ibadah) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S() && S().loadPlayer(); if (!p || p.tamat || !p.ibadah) { return { peristiwa: [] }; } var h = get(p).haji; return { peristiwa: h.daftar && !h.tahun && idx(p) === h.daftar + CONFIG.DAFTAR.giliran ? [{ jenis: 'ibadah', mesej: '🕋 Giliran haji anda sudah tiba. Buka Profil › Keluarga › Percutian untuk menunaikannya.' }] : [] }; }
  function keadaan(p) { var x = get(p); return { islam: islam(p), umrah: semak(p, 'umrah'), daftar: semak(p, 'daftar'), haji: semak(p, 'haji'), sudahDaftar: !!x.haji.daftar, sudahHaji: x.haji.tahun || 0, sorok: !!x.haji.sorok, gelaran: perempuan(p) ? 'Hajah' : 'Haji', kos: { umrah: kos(p, 'umrah'), daftar: kos(p, 'daftar'), haji: kos(p, 'haji') } }; }
  return { CONFIG: CONFIG, get: get, islam: islam, semak: semak, buat: buat, gelaran: gelaran, togol: togol, prosesBulan: prosesBulan, keadaan: keadaan };
});
