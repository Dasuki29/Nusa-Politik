/* ==========================================================================
   Nusa Politik — js/penyokong.js   (v17.53)
   Baris 469 (mockup v18-lantikan-penyokong dipersetujui): siapa yang disokong oleh calon lantikan.
     Setiap calon mempunyai Cekap dan Setia yang tetap (benih = pemain + nama). Setia 60 ke atas: penyokong anda; 40 hingga 59: atas pagar; bawah 40: penyokong lawan.
     js/negeri.js dan js/npc.js merekod siapa yang dilantik. Penyokong lawan yang cekap menaikkan Sokongan AJK, tetapi 15% sebulan membuat hal dan 5% sebulan berpaling kepada anda.
     Empat lantikan atau lebih yang hampir semuanya penyokong sendiri: Akar Umbi −2.
   State p.pys = { l:[{ nama, jaw, src, b, cekap, setia }], isu:{ nama, i }|null, akhir }.
   ANDAIAN: semua nama dan angka ialah rekaan permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPenyokong = api;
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
  var CONFIG = { KAMI: 60, TENGAH: 40, HAL: 0.15, PALING: 0.05, KERJA: 4, CEKAP: 70, RAMAI: { had: 0.75, min: 4, akar: -2 }, JUMPA: { ap: 1, setia: 10 }, AMARAN: -5, GUGUR: -2, ABAI: { ajk: -3, reputasi: -2 } };
  var KEM = { kami: { ikon: '🟢', nama: 'Penyokong anda' }, tengah: { ikon: '🟡', nama: 'Atas pagar' }, lawan: { ikon: '🔴', nama: 'Penyokong lawan' } };
  function X(p) { var x = p && p.pys && typeof p.pys === 'object' ? salin(p.pys) : {}; x.l = Array.isArray(x.l) ? x.l : []; return x; }
  function kem(s) { return s >= CONFIG.KAMI ? 'kami' : s >= CONFIG.TENGAH ? 'tengah' : 'lawan'; }
  /** Sifat tetap seorang calon: { cekap, setia, kem, ikon }. */
  function sifat(p, nama) { var r = S().rngBerbenih(String(p.id) + '|sokong|' + nama), ada = X(p).l.filter(function (z) { return z.nama === nama; })[0], s = ada ? ada.setia : Math.round(15 + r() * 75), c = ada ? ada.cekap : Math.round(clamp(40 + r() * 40 + (s < CONFIG.TENGAH ? 12 : 0), 35, 95)), k = kem(s); return { cekap: c, setia: s, kem: k, ikon: KEM[k].ikon }; }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!(kes && kes.ap), patch: Object.assign({ pys: x }, patch || {}), log: log ? { tindakan: 'penyokong', nama: log, peringkat: 'ahli' } : undefined }); }
  /** Rekod lantikan: l = [{ nama, jaw, src, b }]; rekod lama dengan src dan jawatan yang sama diganti. Pulang teks kesan. */
  function rekod(l) {
    var p = S().loadPlayer(), x, baru, kes = { kesetiaan: {} }, t = [], n, k; if (!p || !l || !l.length) { return ''; } x = X(p); baru = l.map(function (z) { var s = sifat(p, z.nama); return { nama: z.nama, jaw: z.jaw, src: z.src, b: z.b || '', cekap: s.cekap, setia: s.setia }; });
    x.l = x.l.filter(function (z) { return !baru.some(function (y) { return y.src === z.src && y.b === z.b && y.jaw === z.jaw; }); }).concat(baru).slice(-40); if (x.isu && !x.l.some(function (z) { return z.nama === x.isu.nama; })) { x.isu = null; }
    if (baru.some(function (z) { return kem(z.setia) === 'lawan' && z.cekap >= CONFIG.CEKAP; })) { kes.kesetiaan.ajk = CONFIG.KERJA; t.push('Penyokong lawan yang cekap dilantik: Sokongan AJK +' + CONFIG.KERJA + '.'); }
    n = baru.length; k = baru.filter(function (z) { return kem(z.setia) === 'kami'; }).length; if (n >= CONFIG.RAMAI.min && k / n > CONFIG.RAMAI.had) { kes.kesetiaan.akarUmbi = CONFIG.RAMAI.akar; t.push('Hampir semua yang dilantik ialah penyokong anda: Akar Umbi −2.'); } simpan(x, kes); return t.join(' ');
  }
  function semak(p, a) { var x = X(p); return !x.isu || !/^(jumpa|amaran|gugur)$/.test(a) ? 'Tiada hal untuk diselesaikan.' : a === 'jumpa' ? apKurang(p, CONFIG.JUMPA.ap) : ''; }
  function namaGanti(p) { var d = modul('MyPolitikData', 'data.js'), i, n; for (i = 0; i < 30; i++) { n = d.janaNama(S().rngBerbenih([p.id, 'ganti', idx(p), i].join('|')), 'L', 'bahagian', {}); if (sifat(p, n).kem === 'kami') { return n; } } return n; }
  function tukar(p, z, n) { var patch = {}, o, e; if (z.src === 'npc') { o = salin(p.npc || { nama: {} }); o.nama = o.nama || {}; o.nama[z.b] = n; patch.npc = o; return patch; } var kk = z.src === 'lain' ? z.b + 'Lain' : z.b; if (!p[kk]) { return patch; } o = salin(p[kk]); e = z.src === 'lain' ? o.ada && o.ada[z.jaw] : z.src === 'peng' ? o.pengerusi : (o.ajk || []).filter(function (y) { return y.jawatan === z.jaw; })[0]; if (e && e.nama === z.nama) { e.nama = n; patch[kk] = o; } return patch; }
  function buat(a) {
    var p = S().loadPlayer(), e = semak(p, a), x, z, r, n, C = CONFIG; if (e) { return gagal(e); } x = X(p); z = x.l.filter(function (y) { return y.nama === x.isu.nama; })[0]; x.isu = null; if (!z) { simpan(x); return gagal('Tiada hal untuk diselesaikan.'); }
    if (a === 'gugur') { n = namaGanti(p); var patch = tukar(p, z, n); z.nama = n; z.setia = sifat(p, n).setia; z.cekap = sifat(p, n).cekap; r = simpan(x, { kesetiaan: { perwakilan: C.GUGUR } }, 'Menggugurkan seorang lantikan', patch); return r.ok ? { ok: true, mesej: 'Penggantinya: ' + n + '. Perwakilan −2.' } : gagal(r); }
    z.setia = clamp(z.setia + (a === 'jumpa' ? C.JUMPA.setia : C.AMARAN), 0, 100); r = simpan(x, a === 'jumpa' ? { ap: -C.JUMPA.ap } : {}, a === 'jumpa' ? 'Memujuk seorang lantikan' : 'Memberi amaran kepada seorang lantikan'); return r.ok ? { ok: true, mesej: a === 'jumpa' ? 'Perbincangan berjalan baik. Setia +10.' : 'Dia berhenti membuat hal. Setia −5.' } : gagal(r);
  }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], x, r, l, z; if (!p || p.tamat || !p.pys) { return { peristiwa: ev }; } x = X(p); if (x.akhir === idx(p)) { return { peristiwa: ev }; } x.akhir = idx(p); r = (o && o.rng) || S().rngBerbenih([p.id, 'pys', idx(p)].join('|')); var kes = {};
    if (x.isu) { kes = { kesetiaan: { ajk: CONFIG.ABAI.ajk }, reputasi: CONFIG.ABAI.reputasi }; ev.push({ jenis: 'penyokong', mesej: '⚠️ Anda membiarkan bantahan ' + x.isu.nama + '. Sokongan AJK −3, Reputasi −2.' }); x.isu = null; }
    l = x.l.filter(function (y) { return kem(y.setia) === 'lawan'; });
    if (l.length) { z = l[Math.floor(r() * l.length) % l.length]; if (r() < CONFIG.PALING) { z.setia = 65; ev.push({ jenis: 'penyokong', mesej: '🟢 ' + z.nama + ' kini menyokong anda.' }); } else if (r() < CONFIG.HAL) { x.isu = { nama: z.nama, i: idx(p) }; ev.push({ jenis: 'penyokong', mesej: '⚠️ ' + z.nama + ' membantah anda secara terbuka. Selesaikan dalam tab Pemilihan.' }); } }
    simpan(x, kes); return { peristiwa: ev };
  }
  function keadaan(p) { var x = X(p), z; if (!p || p.tamat || !x.l.length) { return null; } z = x.isu && x.l.filter(function (y) { return y.nama === x.isu.nama; })[0]; return { isu: z ? { nama: z.nama, setia: z.setia, cekap: z.cekap } : null, kira: x.l.reduce(function (a, y) { a[kem(y.setia)]++; return a; }, { kami: 0, tengah: 0, lawan: 0 }) }; }
  return { CONFIG: CONFIG, KEM: KEM, kem: kem, sifat: sifat, rekod: rekod, semak: semak, buat: buat, prosesBulan: prosesBulan, keadaan: keadaan };
});
