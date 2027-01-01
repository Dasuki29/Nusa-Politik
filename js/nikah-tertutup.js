/* ==========================================================================
   Nusa Politik — js/nikah-tertutup.js   (v17.55)
   Baris 473 (mockup v18-nikah-tertutup dipersetujui): nikah tanpa majlis besar dan tanpa hebahan, untuk watak yang belum berkahwin (js/keluarga.js MAJLIS.tertutup).
     Perkahwinan sah dan didaftarkan. Selagi belum diumumkan: Stres −2 sebulan, 4% sebulan media tahu. Umumkan sendiri atau jawab media.
     Dibiarkan sebulan: dikira sebagai minta privasi. Tiada pilihan curang dan tiada kandungan lucah.
   State p.nkt = { i, tahun, isu: idx|null, akhir } (dipadam selepas diumumkan atau perkahwinan tamat).
   ANDAIAN: semua angka rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikNikahTertutup = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function aras(p) { var k = KB().getKabinet(p); return k.hasGovernmentRole ? k.roleLevel : ''; }
  function KL() { return modul('MyPolitikKeluarga', 'keluarga.js'); }
  var CONFIG = { STRES: -2, TAHU: 0.04, UMUM: { gambar: { ikon: '📸', nama: 'Kongsi gambar keluarga', ap: 1, rep: 2 }, kenduri: { ikon: '🎉', nama: 'Kenduri kesyukuran', rm: 20000, akar: 3 } }, JAWAB: { mengaku: { ikon: '🙂', nama: 'Mengaku dengan tenang', rep: -1 }, privasi: { ikon: '🔒', nama: 'Minta privasi', rep: -2 }, nafi: { ikon: '🙅', nama: 'Menafikan', rep: -5, integriti: -3 } } };
  function aktif(p) { var x = p && !p.tamat && p.nkt, k = x ? KL().getK(p) : null; return x && k.pasangan && k.pasangan.tahun === x.tahun ? x : null; }
  function simpan(x, kes, log) { return S().applyEffects(kes || {}, { kiraTindakan: !!(kes && kes.ap), patch: { nkt: x }, log: log ? { tindakan: 'nikah_tertutup', nama: log, peringkat: 'ahli' } : undefined }); }
  /** Dipanggil oleh js/keluarga.js selepas nikah tertutup. */
  function mula() { var p = S().loadPlayer(); return simpan({ i: idx(p), tahun: parseInt(p.tahun, 10), isu: null, akhir: idx(p) }); }
  function kos(p, n) { return S().kosSebenar ? S().kosSebenar(p, n) : n; }
  function semak(p, a, id) { var x = aktif(p), U = CONFIG.UMUM[id]; if (!x) { return 'Tiada apa-apa untuk diumumkan.'; } if (a === 'jawab') { return x.isu && CONFIG.JAWAB[id] ? '' : 'Pilihan tidak sah.'; } if (!U || x.isu) { return x.isu ? 'Jawab media dahulu.' : 'Pilihan tidak sah.'; } return U.rm && (Number(p.myr) || 0) < kos(p, U.rm) ? 'Dana tidak mencukupi.' : apKurang(p, U.ap || 0); }
  function umum(id) { var p = S().loadPlayer(), e = semak(p, 'umum', id), U = CONFIG.UMUM[id], r; if (e) { return gagal(e); } r = simpan(null, { ap: -(U.ap || 0), myr: -(U.rm || 0), reputasi: U.rep || 0, kesetiaan: U.akar ? { akarUmbi: U.akar } : {} }, 'Mengumumkan perkahwinan'); return r.ok ? { ok: true, mesej: 'Perkahwinan anda diumumkan. ' + (U.rep ? 'Reputasi +' + U.rep + '.' : 'Akar Umbi +' + U.akar + '.') } : gagal(r); }
  function tamatIsu(id) { var J = CONFIG.JAWAB[id], r = simpan(null, { reputasi: J.rep }, 'Media bertanya: ' + J.nama); if (r.ok && J.integriti) { var IG = modul('MyPolitikIntegriti', 'integriti.js'); if (IG && IG.ubahSkor) { IG.ubahSkor(J.integriti, 'Menafikan perkahwinan'); } } return r; }
  function jawab(id) { var p = S().loadPlayer(), e = semak(p, 'jawab', id), J = CONFIG.JAWAB[id], r; if (e) { return gagal(e); } r = tamatIsu(id); return r.ok ? { ok: true, mesej: id === 'nafi' ? 'Penafian anda terbukti tidak benar. Reputasi −5, Integriti −3.' : 'Perkahwinan anda kini diketahui umum. Reputasi −' + Math.abs(J.rep) + '.' } : gagal(r); }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], x, r, ST; if (!p || !p.nkt) { return { peristiwa: ev }; } if (!aktif(p)) { simpan(null); return { peristiwa: ev }; } x = salin(p.nkt); if (x.akhir === idx(p)) { return { peristiwa: ev }; }
    if (x.isu) { tamatIsu('privasi'); ev.push({ jenis: 'keluarga', mesej: '🔒 Anda tidak menjawab media. Perkahwinan anda kini diketahui umum. Reputasi −2.' }); return { peristiwa: ev }; }
    x.akhir = idx(p); r = (o && o.rng) || S().rngBerbenih([p.id, 'nkt', idx(p)].join('|')); if (r() < CONFIG.TAHU) { x.isu = idx(p); ev.push({ jenis: 'keluarga', mesej: '📰 Media bertanya tentang perkahwinan anda. Jawab di Profil › Keluarga.' }); } simpan(x); ST = modul('MyPolitikStres', 'stress.js'); if (ST && ST.laras) { ST.laras({ stress: CONFIG.STRES }); } return { peristiwa: ev };
  }
  function keadaan(p) { var x = aktif(p); return x ? { bulan: idx(p) - x.i, isu: !!x.isu, nama: KL().getK(p).pasangan.nama } : null; }
  return { CONFIG: CONFIG, aktif: aktif, mula: mula, kos: kos, semak: semak, umum: umum, jawab: jawab, prosesBulan: prosesBulan, keadaan: keadaan };
});
