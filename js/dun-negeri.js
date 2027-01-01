/* ==========================================================================
   Nusa Politik — js/dun-negeri.js   (v17.54)
   Baris 472 dan 474 (mockup v18-dun-negeri-lain dipersetujui): Presiden parti melihat kerusi DUN 10 atau 11 negeri Semenanjung yang lain.
     Kerusi: bilangan kerusi blok kawan ikut kerajaan dan majoriti dalam js/negeri-lain.js; setiap kerusi diagih ikut demografi (js/kerusi-parti.js serasi) dan benih tetap.
     Bantuan (setiap jenis sekali sebulan bagi satu negeri, paling banyak tiga negeri sebulan): lawatan Jentera +4, Dana parti +5, ketua negeri baharu +6 selepas 3 bulan.
       Jentera negeri (0-25) susut 0.5 sebulan dan menambah peluang negeri itu (js/negeri-lain.js kuat).
     Bahagi kerusi (BN, PH, PN): 12 hingga 1 bulan sebelum PRU. Minta 2 kerusi: hubungan gabungan −4; beri 2: +5; had ±4 setiap negeri. Setuju: Perwakilan ikut kerusi.
     Sabah, Sarawak dan Wilayah Persekutuan tidak terlibat.
   State p.dnl = { j:{ negeri: n }, a:{ 'negeri|jenis': idx }, kt:{ negeri: idx }, bg:{ kunci, n:{ negeri: { d, ok } } } }.
   ANDAIAN: kerusi, jurang undi dan kesan ialah angka permainan, bukan keputusan pilihan raya sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikDunNegeri = api;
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
  function NL() { return modul('MyPolitikNegeriLain', 'negeri-lain.js'); }
  function KP() { return modul('MyPolitikKerusiParti', 'kerusi-parti.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function KW() { return modul('MyPolitikKewanganParti', 'kewangan-parti.js'); }
  var KOD = { Johor: '1', Kedah: '2', Kelantan: '3', Melaka: '4', 'Negeri Sembilan': '5', Pahang: '6', 'Pulau Pinang': '7', Perak: '8', Perlis: '9', Selangor: '10', Terengganu: '11' };
  var CONFIG = { MAKS: 25, SUSUT: 0.5, NEGERI: 3, SENGIT: 8, BUAT: { lawat: { ikon: '🎤', nama: 'Lawatan Presiden', n: 4, ap: 2 }, dana: { ikon: '💰', nama: 'Hantar Dana parti', n: 5, rm: 20000 }, ketua: { ikon: '👤', nama: 'Tukar ketua negeri', n: 6, ap: 2, tunggu: 3, jeda: 24 } }, BAHAGI: { awal: 12, n: 2, had: 4, minta: -4, beri: 5, ap: 1 } };
  function sama(a, b) { return String(a || '').toLowerCase() === String(b || '').toLowerCase(); }
  function X(p) { var x = p && p.dnl && typeof p.dnl === 'object' ? salin(p.dnl) : {}; x.j = x.j || {}; x.a = x.a || {}; x.kt = x.kt || {}; return x; }
  var BORNEO = /^(PBB|PRS|SUPP|PDP|PSB|PBK|ASPIRASI|PBDS|PBDSB|SEDAR|PWR|GAGASAN|PBS|UPKO|LDP|PHRS|PCS|PBRS|WARISAN)$/;   // parti Sabah dan Sarawak tidak bertanding di Semenanjung
  function presiden(p) { return !!(p && !p.tamat && !p.mulaBebas && !BORNEO.test(p.parti) && !(modul('MyPolitikPratetap', 'parti-pratetap.js') || { kod: function () { return ''; } }).kod(p) && PR().adalahPresiden(p)); }
  function negeri(p) { return NL().CONFIG.NEGERI.filter(function (n) { return !sama(n, p.negeri); }); }
  function jentera(p, n) { var x = p && p.dnl && p.dnl.j; return x && x[n] ? Number(x[n]) || 0 : 0; }
  /* ---------- kerusi ---------- */
  function gab(p) { return KP().gabunganParti(p.parti); }
  function pn(p) { return NL().kawan(Object.assign({}, p, { nlain: { n: { Perlis: { g: 'PN', m: 1 } } } }), 'Perlis'); }
  /** Kerusi DUN satu negeri: [{ id, kod, nama, kawan, parti, anda, jurang, kelas }] atau null (data belum dimuat). */
  function kerusi(p, n) {
    var d = KP().dataSegera(), k = KOD[n]; if (!d || !d.dun || !k) { return null; }
    var l = Object.keys(d.dun).filter(function (q) { return d.dun[q].negeri === k; }), J = l.length, kd = NL().keadaan(p), z = kd && kd.l.filter(function (y) { return y.n === n; })[0]; if (!z) { return null; }
    var mj = Math.floor(J / 2) + Math.min(z.m, Math.floor(J / 2) - 1), K = z.kawan ? mj : J - mj, ag = KP().agih(p), G = gab(p), P = pn(p), kn = p.kerusiNasional || {}, fr = G ? 0 : clamp((Number(kn.parti) || 1) / Math.max(20, (Number(kn.parti) || 1) + (Number(kn.rakan) || 0)), 0.02, 0.9);
    var r = function (q, s) { return S().rngBerbenih([p.id, 'dnl', n, q, s].join('|'))(); }, skor = l.map(function (q) { var s = d.dun[q], c = KP().serasi(G === 'PN' ? 'PAS' : G === 'BN' ? 'UMNO' : P ? 'PAS' : G === 'PH' ? 'PKR' : 'UMNO', s); return { q: q, v: c * 0.5 + r(q, 'v') * 60 }; }).sort(function (a, b) { return b.v - a.v; });
    var fG = G ? (P ? 1 : z.g === G ? 0.7 : 0.35) : 1, dg = pindaan(p, n), sendiri = [], out;
    out = skor.map(function (y, i) {
      var s = d.dun[y.q], kw = i < K, j = Math.round((kw ? (K - i) / K : -(i - K + 1) / Math.max(1, J - K)) * 30 * 10) / 10 + (kw ? 1 : -1) * Math.round(r(y.q, 'j') * 30) / 10, pt = '';
      j = Math.round((j + jentera(p, n) * 0.2) * 10) / 10; if (G && ag) { pt = Object.keys(ag.agih).filter(function (x) { return ag.agih[x].indexOf(s.parlimen) >= 0; })[0] || p.parti; if (/^(MCA|DAP|GERAKAN)$/.test(pt) && s.cina < 40 || pt === 'MIC' && s.india < 15) { pt = KP().CONFIG.GABUNGAN[G].baki; } if (kw && r(y.q, 'g') > fG) { pt = ''; } } else if (kw && r(y.q, 'p') < fr) { pt = p.parti; }
      return { id: y.q, kod: s.noDun, nama: s.nama, kawan: kw, parti: pt, jurang: j, kelas: j >= CONFIG.SENGIT ? 'kuat' : j <= -CONFIG.SENGIT ? 'sukar' : 'sengit' };
    });
    if (G && dg) { sendiri = out.filter(function (y) { return dg > 0 ? y.parti && y.parti !== p.parti : y.parti === p.parti; }).sort(function (a, b) { return a.id < b.id ? -1 : 1; }).slice(0, Math.abs(dg)); var rk = rakan(p)[0]; sendiri.forEach(function (y) { y.parti = dg > 0 ? p.parti : rk; }); }
    out.forEach(function (y) { y.anda = y.kawan && y.parti === p.parti; }); return out.sort(function (a, b) { return a.id.split('_')[1] < b.id.split('_')[1] ? -1 : 1; });
  }
  function rakan(p) { var G = gab(p); return G ? KP().CONFIG.GABUNGAN[G].ahli.filter(function (x) { return x !== p.parti; }).sort(function (a, b) { return (KP().agihAsas(G)[b] || []).length - (KP().agihAsas(G)[a] || []).length; }) : []; }
  /* ---------- bantuan ---------- */
  function kos(p) { return Math.round(CONFIG.BUAT.dana.rm * KW().skala(p) / 100 / 1000) * 1000 || CONFIG.BUAT.dana.rm; }
  function dibantu(x, i) { var o = {}; Object.keys(x.a).forEach(function (k) { if (x.a[k] === i) { o[k.split('|')[0]] = 1; } }); return Object.keys(o); }
  function semak(p, n, a) {
    var B = CONFIG.BUAT[a], x = X(p), i = idx(p), db; if (!B || negeri(p).indexOf(n) < 0) { return 'Pilihan tidak sah.'; } if (!presiden(p)) { return 'Hanya Presiden parti.'; } if (a !== 'ketua' && x.a[n + '|' + a] === i) { return 'Sudah dibuat bulan ini.'; }
    if (a === 'ketua' && x.a[n + '|ketua'] && i - x.a[n + '|ketua'] < B.jeda) { return 'Ketua negeri baru ditukar.'; } db = dibantu(x, i); if (db.length >= CONFIG.NEGERI && db.indexOf(n) < 0) { return 'Tiga negeri sebulan sahaja.'; } if (a !== 'ketua' && jentera(p, n) >= CONFIG.MAKS) { return 'Jentera negeri ini sudah pada had.'; }
    if (B.rm && KW().ambil(p).dana < kos(p)) { return 'Dana parti tidak mencukupi.'; } return apKurang(p, B.ap || 0);
  }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!(kes && kes.ap), patch: Object.assign({ dnl: x }, patch || {}), log: log ? { tindakan: 'dun_negeri', nama: log, peringkat: 'pusat' } : undefined }); }
  function buat(n, a) {
    var p = S().loadPlayer(), e = semak(p, n, a), B = CONFIG.BUAT[a], x, r, patch = {}, k, c; if (e) { return gagal(e); } x = X(p); x.a[n + '|' + a] = idx(p); if (a === 'ketua') { x.kt[n] = idx(p) + B.tunggu; } else { x.j[n] = Math.min(CONFIG.MAKS, jentera(p, n) + B.n); }
    if (B.rm) { c = kos(p); k = KW().ambil(p); k.dana -= c; k.belanja += c; k.bulan.program -= c; patch.kparti = k; } r = simpan(x, B.ap ? { ap: -B.ap } : {}, B.nama + ': ' + n, patch); return r.ok ? { ok: true, mesej: a === 'ketua' ? 'Ketua baharu dilantik. Jentera +6 selepas 3 bulan.' : 'Jentera negeri +' + B.n + '.' } : gagal(r);
  }
  /* ---------- pembahagian kerusi ---------- */
  function kitar(p) { var q = PR().getPRU(p), t = parseInt(q.tahunPRU, 10) || 0, b = parseInt(q.bulanPRU, 10) || 1; return { kunci: t + '-' + b, baki: t * 12 + b - idx(p) }; }
  function buka(p) { var k = kitar(p); return presiden(p) && !!gab(p) && k.baki >= 1 && k.baki <= CONFIG.BAHAGI.awal; }
  function bg(p) { var x = X(p), k = kitar(p).kunci; return x.bg && x.bg.kunci === k ? x.bg : { kunci: k, n: {} }; }
  function pindaan(p, n) { var b = p && p.dnl && p.dnl.bg, z = b && b.n && b.n[n]; return z ? Number(z.d) || 0 : 0; }
  function semakBahagi(p, n, a) { var z = bg(p).n[n] || { d: 0 }, B = CONFIG.BAHAGI; if (!buka(p) || negeri(p).indexOf(n) < 0) { return 'Dibuka 12 bulan sebelum PRU.'; } if (z.ok) { return 'Sudah dipersetujui.'; } return a === 'setuju' ? '' : a === 'minta' ? (z.d >= B.had ? 'Had negeri ini dicapai.' : apKurang(p, B.ap)) : a === 'beri' ? (z.d <= -B.had ? 'Had negeri ini dicapai.' : '') : 'Pilihan tidak sah.'; }
  function bahagi(n, a) {
    var p = S().loadPlayer(), e = semakBahagi(p, n, a), B = CONFIG.BAHAGI, x, b, z, r, pru, kes = {}, patch = {}; if (e) { return gagal(e); } x = X(p); b = bg(p); z = b.n[n] || { d: 0 }; b.n[n] = z; x.bg = b;
    if (a === 'setuju') { z.ok = 1; if (z.d) { kes.kesetiaan = { perwakilan: z.d / 2 }; } r = simpan(x, kes, 'Kerusi DUN ' + n + ' dipersetujui'); return r.ok ? { ok: true, mesej: 'Pembahagian kerusi dipersetujui.' + (z.d ? ' Perwakilan ' + (z.d > 0 ? '+' : '−') + Math.abs(z.d / 2) + '.' : '') } : gagal(r); }
    z.d += a === 'minta' ? B.n : -B.n; pru = salin(PR().getPRU(p)); pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) + (a === 'minta' ? B.minta : B.beri), 0, 100); patch.pru = pru; if (a === 'minta') { kes.ap = -B.ap; }
    r = simpan(x, kes, (a === 'minta' ? 'Meminta' : 'Memberi') + ' dua kerusi DUN: ' + n, patch); return r.ok ? { ok: true, mesej: a === 'minta' ? 'Dua kerusi lagi untuk parti anda. Hubungan −4.' : 'Dua kerusi diberi kepada rakan. Hubungan +5.' } : gagal(r);
  }
  function prosesBulan() {
    var p = S().loadPlayer(), x, i, ev = [], ubah = false; if (!p || p.tamat || !p.dnl) { return { peristiwa: ev }; } x = X(p); i = idx(p); if (x.akhir === i) { return { peristiwa: ev }; } x.akhir = i;
    Object.keys(x.j).forEach(function (n) { x.j[n] = Math.round((x.j[n] - CONFIG.SUSUT) * 10) / 10; if (x.j[n] <= 0) { delete x.j[n]; } }); Object.keys(x.kt).forEach(function (n) { if (i >= x.kt[n]) { delete x.kt[n]; x.j[n] = Math.min(CONFIG.MAKS, (x.j[n] || 0) + CONFIG.BUAT.ketua.n); ev.push({ jenis: 'parti', mesej: '👤 Ketua baharu di ' + n + ' mula memberi kesan. Jentera +6.' }); } });
    if (x.bg && x.bg.kunci !== kitar(p).kunci) { delete x.bg; } if (presiden(p) && gab(p) && kitar(p).baki === CONFIG.BAHAGI.awal) { ev.push({ jenis: 'parti', mesej: '⚖️ Rundingan kerusi DUN setiap negeri dibuka. Lihat Tindakan › Parti.' }); } simpan(x); void ubah; return { peristiwa: ev };
  }
  function ringkas(l, p) { var o = { jumlah: l.length, anda: 0, kawan: 0, kuat: 0, sengit: 0, sukar: 0, tanding: {} }; l.forEach(function (z) { o[z.kelas]++; if (z.kawan) { o.kawan++; } if (z.anda) { o.anda++; } if (z.parti) { o.tanding[z.parti] = (o.tanding[z.parti] || 0) + 1; } }); void p; return o; }
  function keadaan(p) {
    if (!presiden(p)) { return null; } if (!KP().dataSegera()) { return { muat: true }; } var nl = NL().keadaan(p), b = bg(p), bk = buka(p);
    return { buka: bk, gab: !!gab(p), rakan: rakan(p), l: negeri(p).map(function (n) { var z = nl.l.filter(function (y) { return y.n === n; })[0], q = ringkas(kerusi(p, n), p), h = b.n[n]; return { n: n, kawan: z.kawan, goyah: z.goyah || z.m <= 3, g: z.g, m: z.m, r: q, jentera: jentera(p, n), rundingan: bk ? (h ? (h.ok ? 'Setuju' : 'Dirunding') : 'Belum') : '', d: h ? h.d : 0 }; }) };
  }
  return { CONFIG: CONFIG, KOD: KOD, presiden: presiden, kerusi: kerusi, ringkas: ringkas, rakan: rakan, jentera: jentera, kos: kos, semak: semak, buat: buat, buka: buka, semakBahagi: semakBahagi, bahagi: bahagi, prosesBulan: prosesBulan, keadaan: keadaan };
});
