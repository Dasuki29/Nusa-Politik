/* ==========================================================================
   Nusa Politik — js/pengawal.js   (v17.34, baris 444, mockup v17-pengawal-pemandu dipersetujui)
   Pemandu dan pengawal bagi PM, TPM, Menteri dan Timbalan Menteri.
     1. Lantikan kerajaan (percuma) diberi terus apabila memegang jawatan: pemandu Stres −1 sebulan; polis pengiring mengurangkan gangguan 50%.
     2. Lantikan politik (gaji daripada Dana): pemandu Akar Umbi +1 setiap 3 bulan; pengawal Perwakilan +1 setiap 6 bulan, gangguan −25%.
     3. Kejadian: orang ramai menyerbu; perbualan bocor jika Kesetiaan pemandu politik bawah 45.
   State p.pgw = { pemandu|pengawal: null | { nama, j, setia, cekap, mula }, gen, isu: { id, i }, diam }. null = lantikan kerajaan.
   ANDAIAN: semua nama dan angka rekaan. Tiada keganasan dalam kejadian.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPengawal = api;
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
  var CONFIG = {
    PEMANDU: { ikon: '🚘', nama: 'Pemandu', gaji: 1800, tiap: 3, nota: 'Akar Umbi +1 setiap 3 bulan', kjn: 'Pemandu kementerian', kjnNota: 'Stress −1 sebulan', kjnIkon: '🏢' },
    PENGAWAL: { ikon: '🛡️', nama: 'Pengawal', gaji: 2500, tiap: 6, nota: 'Perwakilan +1 setiap 6 bulan, gangguan −25%', kjn: 'Polis pengiring', kjnNota: 'Gangguan −50%', kjnIkon: '👮' },
    LATAR: [{ id: 'kawasan', teks: 'Orang kawasan anda', setia: [80, 92], cekap: [46, 60] }, { id: 'mahir', teks: 'Berpengalaman 20 tahun', setia: [56, 68], cekap: [76, 88] }, { id: 'aktivis', teks: 'Aktivis parti', setia: [66, 78], cekap: [62, 74] }],
    SUSUT: 0.8, BOCOR: 45, KEJADIAN: 1 / 6, BERITA: 0.3, ISU: { serbu: { layan: { akar: 3, stress: 3 }, ikut: { akar: -1, stress: -1 }, lambai: {} }, bocor: { bual: { ap: 1, setia: 12 }, tukar: {}, biar: {} } }
  };
  function aktif(p) { return !!p && !p.tamat && /^(TIMBALAN_MENTERI|MENTERI_PENUH|TIMBALAN_PM|PERDANA_MENTERI)$/.test(aras(p)); }
  function X(p) { return p && p.pgw && typeof p.pgw === 'object' ? salin(p.pgw) : {}; }
  function T(t) { return t === 'pemandu' ? CONFIG.PEMANDU : t === 'pengawal' ? CONFIG.PENGAWAL : null; }
  function calon(p, t) {
    var x = X(p), g = Number(x.gen) || 0, d = modul('MyPolitikData', 'data.js'), ada = {}, et = ['melayu', 'india', 'cina']; if (/^Sarawak$/i.test(p.negeri || '')) { et[1] = 'dayak'; } if (/^Sabah$/i.test(p.negeri || '')) { et[1] = 'kdm'; }
    return CONFIG.LATAR.map(function (L, i) { var r = S().rngBerbenih([p.id, 'pgw', t, g, L.id].join('|')), n, z = 0, j = r() < 0.75 ? 'L' : 'P'; function a(v) { return v[0] + Math.floor(r() * (v[1] - v[0] + 1)); } do { n = d.janaNama(r, j, null, { etnik: et[i], polos: true, umur: 40 }); z++; } while (ada[n] && z < 9); ada[n] = 1; return { id: L.id, nama: n, j: j, latar: L.teks, setia: a(L.setia), cekap: a(L.cekap) }; });
  }
  function gaji(p, n) { return S().kosSebenar ? S().kosSebenar(p, n) : n; }
  function simpan(x, kes, log) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: { pgw: x }, log: log ? { tindakan: 'pengawal', nama: log, peringkat: 'ahli' } : undefined }); }
  function lantik(t, id) { var p = S().loadPlayer(), C = T(t); if (!C || !aktif(p)) { return gagal('Pilihan tidak sah.'); } var c = calon(p, t).filter(function (z) { return z.id === id; })[0]; if (!c) { return gagal('Pilihan tidak sah.'); } if ((Number(p.myr) || 0) < gaji(p, C.gaji)) { return gagal('Dana tidak mencukupi untuk gaji bulan pertama.'); } var x = X(p); x[t] = { nama: c.nama, j: c.j, setia: c.setia, cekap: c.cekap, mula: idx(p) }; x.gen = (Number(x.gen) || 0) + 1; if (x.isu && x.isu.id === 'bocor' && t === 'pemandu') { x.isu = null; x.diam = 0; } var r = simpan(x, {}, C.nama + ' lantikan politik: ' + c.nama); return r.ok ? { ok: true, mesej: c.nama + ' mula bekerja dengan anda. Gaji dipotong setiap bulan.' } : gagal(r); }
  function kerajaan(t) { var p = S().loadPlayer(), C = T(t), x = X(p); if (!C || !aktif(p) || !x[t]) { return gagal('Pilihan tidak sah.'); } x[t] = null; if (x.isu && x.isu.id === 'bocor' && t === 'pemandu') { x.isu = null; x.diam = 0; } var r = simpan(x, {}, 'Kembali kepada ' + C.kjn); return r.ok ? { ok: true, mesej: 'Anda kini menggunakan lantikan kerajaan. Tiada gaji dipotong.' } : gagal(r); }
  function jawab(id) {
    var p = S().loadPlayer(), x = X(p), I = x.isu && CONFIG.ISU[x.isu.id], e = I && I[id]; if (!e) { return gagal('Pilihan tidak sah.'); } var kes = {}, m; if (e.ap) { var s = apKurang(p, e.ap); if (s) { return gagal(s); } kes.ap = -e.ap; } if (e.akar) { kes.kesetiaan = { akarUmbi: e.akar }; }
    if (x.isu.id === 'bocor') { if (id === 'bual') { x.pemandu.setia = clamp(x.pemandu.setia + e.setia, 0, 100); x.diam = 0; m = 'Anda berbual dari hati ke hati. Kesetiaan +12.'; } else if (id === 'tukar') { x.pemandu = null; x.diam = 0; m = 'Pemandu diganti dengan pemandu kementerian. Anda boleh melantik orang baharu.'; } else { x.diam = 1; m = 'Anda membiarkannya. Ada risiko berita buruk setiap bulan.'; } }
    else { m = id === 'layan' ? 'Semua orang dapat bergambar. Akar Umbi +3, Stress +3.' : id === 'ikut' ? 'Anda masuk ke kereta. Stress −1, Akar Umbi −1.' : 'Anda melambai dari jauh. Tiada kesan.'; }
    x.isu = null; var r = simpan(x, kes, m); if (!r.ok) { return gagal(r); } var ST = modul('MyPolitikStres', 'stress.js'); if (e.stress && ST && ST.laras) { ST.laras({ stress: e.stress }); } return { ok: true, mesej: m };
  }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], i, x; if (!p || p.tamat) { return { peristiwa: ev }; } if (!aktif(p)) { if (p.pgw) { simpan(null); } return { peristiwa: ev }; } x = X(p); i = idx(p); var r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|pgwB|' + i), kes = { myr: 0, kesetiaan: {} }, ST = modul('MyPolitikStres', 'stress.js');
    ['pemandu', 'pengawal'].forEach(function (t) {
      var y = x[t], C = T(t); if (!y) { return; } var g = gaji(p, C.gaji); if ((Number(p.myr) || 0) + kes.myr < g) { x[t] = null; ev.push({ jenis: 'kabinet', mesej: y.nama + ' berhenti kerana gaji tidak dibayar. Lantikan kerajaan mengambil alih.' }); return; }
      kes.myr -= C.gaji; y.setia = Math.round(clamp(y.setia - CONFIG.SUSUT, 0, 100) * 10) / 10; if (i > y.mula && (i - y.mula) % C.tiap === 0) { var k = t === 'pemandu' ? 'akarUmbi' : 'perwakilan'; kes.kesetiaan[k] = (kes.kesetiaan[k] || 0) + 1; }
    });
    if (x.isu && i - x.isu.i >= 1) { if (x.isu.id === 'bocor') { x.diam = 1; } x.isu = null; } if (x.diam && (!x.pemandu || x.pemandu.setia >= CONFIG.BOCOR)) { x.diam = 0; }
    if (x.diam && r() < CONFIG.BERITA) { kes.reputasi = -2; x.diam = 0; ev.push({ jenis: 'berita', mesej: '📰 Perbualan anda di dalam kereta tersebar. Reputasi −2.' }); }
    if (!x.isu && !x.diam) { if (x.pemandu && x.pemandu.setia < CONFIG.BOCOR) { x.isu = { id: 'bocor', i: i }; ev.push({ jenis: 'kabinet', mesej: '🤫 Ada perbualan anda yang bocor. Jawab di Tindakan.' }); } else if (r() < CONFIG.KEJADIAN * (x.pengawal ? 0.75 : 0.5)) { x.isu = { id: 'serbu', i: i }; ev.push({ jenis: 'kabinet', mesej: '📣 Orang ramai menyerbu untuk bergambar dengan anda. Jawab di Tindakan.' }); } }
    simpan(x, kes); if (!x.pemandu && ST && ST.laras) { ST.laras({ stress: -1 }); } return { peristiwa: ev };
  }
  function keadaan(p) { if (!aktif(p)) { return null; } var x = X(p); return { isu: x.isu || null, pemandu: x.pemandu || null, pengawal: x.pengawal || null, bual: apKurang(p, CONFIG.ISU.bocor.bual.ap), gaji: { pemandu: gaji(p, CONFIG.PEMANDU.gaji), pengawal: gaji(p, CONFIG.PENGAWAL.gaji) } }; }
  return { CONFIG: CONFIG, aktif: aktif, calon: calon, lantik: lantik, kerajaan: kerajaan, jawab: jawab, prosesBulan: prosesBulan, keadaan: keadaan };
});
