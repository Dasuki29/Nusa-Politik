/* ==========================================================================
   Nusa Politik — js/nama-pemain.js   (v16.84, maklum balas baris 326)
   ✏️ Tukar nama pemain: sekali setiap 12 bulan, percuma. Semua salinan nama yang disimpan (Struktur, kabinet, rekod) turut dikemas kini,
   begitu juga "bin / binti" anak. Adik-beradik dan ibu bapa ikut nama baharu melalui js/keluarga.js.
   State: p.namaTukar = { i: indeks bulan }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikNamaPemain = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function K() { return modul('MyPolitikKeluarga', 'keluarga.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var CONFIG = { JEDA: 12, MAKS: 60 };
  function baki(p) { var x = p && p.namaTukar; return x && x.i ? Math.max(0, CONFIG.JEDA - (idx(p) - x.i)) : 0; }
  function semak(p, nama) {
    if (!p || p.tamat) { return 'Tiada profil pemain.'; } var b = baki(p); if (b) { return 'Nama boleh ditukar semula dalam ' + b + ' bulan.'; } if (nama === undefined) { return ''; }
    var v = K().sahNama(nama, CONFIG.MAKS); return !v.ok ? v.ralat : v.nama === p.nama ? 'Nama baharu sama dengan nama sekarang.' : '';
  }
  /** Ganti setiap rentetan yang sama tepat dengan nama lama. Pulang nilai asal jika tiada perubahan. */
  function ganti(o, a, b) {
    if (o === a) { return b; } if (!o || typeof o !== 'object') { return o; } var u = false, n = Array.isArray(o) ? [] : {};
    Object.keys(o).forEach(function (k) { n[k] = ganti(o[k], a, b); if (n[k] !== o[k]) { u = true; } }); return u ? n : o;
  }
  function tukar(nama) {
    var p = S().loadPlayer(), e = semak(p, nama); if (e) { return { ok: false, ralat: e }; }
    var lama = p.nama, baru = K().sahNama(nama, CONFIG.MAKS).nama, patch = { nama: baru, namaTukar: { i: idx(p) } };
    Object.keys(p).forEach(function (k) { if (k === 'id' || k === 'nama' || k === 'dicipta') { return; } var n = ganti(p[k], lama, baru); if (n !== p[k]) { patch[k] = n; } });
    var dl = K().namaDiri(lama), db = K().namaDiri(baru), kl = patch.keluarga || p.keluarga;
    if (kl && Array.isArray(kl.anak) && dl !== db) {
      kl = JSON.parse(JSON.stringify(kl)); var ubah = false, re = new RegExp('(\\s(?:bin|binti|a/l|a/p)\\s(?:.*\\s)?)' + dl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$', 'i');
      kl.anak.forEach(function (a) { var n = String(a.nama || '').replace(re, function (m, x) { return x + db; }); if (n !== a.nama) { a.nama = n; ubah = true; } }); if (ubah) { patch.keluarga = kl; }
    }
    var r = S().applyEffects({}, { kiraTindakan: false, patch: patch, log: { tindakan: 'nama_tukar', nama: 'Nama ditukar', peringkat: 'ahli' } });
    return r && r.ok ? { ok: true, mesej: '✏️ Nama anda kini ' + baru + '.' } : { ok: false, ralat: r && r.ralat || 'Gagal.' };
  }
  return { CONFIG: CONFIG, baki: baki, semak: semak, tukar: tukar };
});
