/* ==========================================================================
   Nusa Politik — js/negeri-lain.js   (v17.42)
   Baris 459 (mockup v17-negeri-lain dipersetujui): kerajaan 11 negeri Semenanjung selain negeri pemain boleh bertukar.
     Punca: pilihan raya umum (semua negeri dikira semula), rakan keluar gabungan (majoriti 3 ke bawah, 2% sebulan) dan pilihan raya kecil (majoriti ±1).
     Negeri goyah: sebulan untuk bertindak. Presiden memujuk rakan (2 AP, +25%) atau membantu parti negeri (Dana parti, +15%).
     Kesan: Populariti parti ±2 apabila bertukar; PRU ±0.3 setiap negeri berbanding keadaan asal; Dana parti +RM 2,000 setiap negeri kawan.
     js/pejabat-pm.js kerajaanNegeri() membaca modul ini. Negeri pemain kekal ikut kad Kerusi DUN; Sabah dan Sarawak tidak berubah.
   State p.nlain = { n:{ nama:{ g, m, goyah, bantu:{pujuk,dana} } }, pru:kunci }.
   ANDAIAN: semua angka rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikNegeriLain = api;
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
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function presiden(p) { return !!(p && !p.tamat && !p.mulaBebas && PR().adalahPresiden(p)); }
  var CONFIG = { NEGERI: ['Perlis', 'Kedah', 'Pulau Pinang', 'Perak', 'Selangor', 'Negeri Sembilan', 'Melaka', 'Johor', 'Pahang', 'Terengganu', 'Kelantan'], ASAL: { Perlis: ['PN', 13], Kedah: ['PN', 14], 'Pulau Pinang': ['PH', 12], Perak: ['BN', 3], Selangor: ['PH', 6], 'Negeri Sembilan': ['PH', 7], Melaka: ['BN', 6], Johor: ['BN', 11], Pahang: ['BN', 4], Terengganu: ['PN', 15], Kelantan: ['PN', 16] }, LAWAN: { Perlis: 'BN', Kedah: 'BN', Terengganu: 'BN', Kelantan: 'BN' },
    GOYAH: { had: 3, peluang: 0.02 }, PRK: 0.015, KEKAL: 45, RAMPAS: 30, BUAT: { pujuk: { ikon: '🗣️', nama: 'Pujuk rakan gabungan', ap: 2, n: 25 }, dana: { ikon: '💰', nama: 'Bantu parti negeri', rm: 50000, n: 15 } }, POP: 2, PRU: 0.3, DANA: 2000 };
  function sama(a, b) { return String(a || '').toLowerCase() === String(b || '').toLowerCase(); }
  function kunciPRU(p) { var k = p.kerusiNasional; return k && k.tahun ? k.tahun + '-' + k.bulan : 'mula'; }
  function X(p) { var x = p && p.nlain && p.nlain.n ? salin(p.nlain) : { n: {}, pru: p ? kunciPRU(p) : 'mula' }; CONFIG.NEGERI.forEach(function (n) { if (!x.n[n]) { x.n[n] = { g: CONFIG.ASAL[n][0], m: CONFIG.ASAL[n][1] }; } }); return x; }
  function milik(p, n) { var y = p && p.nlain && p.nlain.n && p.nlain.n[n], A = CONFIG.ASAL[n]; return y ? y.g : A ? A[0] : null; }
  function blokPN(p) { var G = modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js'); return /^(PAS|BERSATU|GERAKAN)$/.test(String(G ? G.wakilKod(p) : p.parti)); }
  function label(p) { var W = modul('MyPolitikWakil', 'wakil.js'), l = ''; try { l = W.labelGab(p); } catch (e) { l = ''; } return l || p.parti; }
  /** true jika negeri n diperintah gabungan yang bekerjasama dengan pemain (peraturan sama seperti js/pejabat-pm.js). null = bukan negeri modul ini. */
  function kawan(p, n) { var g = milik(p, n); return g ? (g === 'PN') === blokPN(p) : null; }
  function bil(p) { return CONFIG.NEGERI.filter(function (n) { return !sama(n, p.negeri) && kawan(p, n); }).length; }
  function asalBil(p) { var pn = blokPN(p); return CONFIG.NEGERI.filter(function (n) { return !sama(n, p.negeri) && (CONFIG.ASAL[n][0] === 'PN') === pn; }).length; }
  /** js/populariti.js untukPRU: ±0.3 setiap negeri berbanding keadaan asal. */
  function bonusPRU(p) { return p && p.nlain ? Math.round((bil(p) - asalBil(p)) * CONFIG.PRU * 10) / 10 : 0; }
  function tukar(p, x, n, menang) { var y = x.n[n]; y.g = menang ? (blokPN(p) ? 'PN' : milik({ nlain: null }, n) !== 'PN' ? CONFIG.ASAL[n][0] : /^(Perpaduan|GRS|GPS|BEBAS)$/i.test(label(p)) ? CONFIG.LAWAN[n] || 'BN' : label(p)) : blokPN(p) ? (CONFIG.ASAL[n][0] !== 'PN' ? CONFIG.ASAL[n][0] : 'BN') : 'PN'; }
  function popParti(p, n) { var PP = modul('MyPolitikPopulariti', 'populariti.js'), y = PP.getPP(p); y.nilai = clamp(Math.round((y.nilai + n) * 10) / 10, PP.CONFIG.MIN, PP.CONFIG.MAKS); return y; }
  function kuat(p, n) { var G = modul('MyPolitikGerakan', 'gerakan.js'), k = null, o = 0; try { k = G.kodNegeri(n); o = k ? G.mataPenuh(p, k) : 0; } catch (e) { o = 0; } var DN = modul('MyPolitikDunNegeri', 'dun-negeri.js'); return o + (DN ? DN.jentera(p, n) : 0); }   // v17.54: jentera yang dihantar Presiden
  function peluang(p, n, y) { var b = y.bantu || {}; return clamp(Math.round((kawan(p, n) ? CONFIG.KEKAL : CONFIG.RAMPAS) + (b.pujuk ? CONFIG.BUAT.pujuk.n : 0) + (b.dana ? CONFIG.BUAT.dana.n : 0) + kuat(p, n) * 0.6), 5, 95); }
  function semak(p, n, id) { var B = CONFIG.BUAT[id], y = X(p).n[n], K; if (!B || !y || !y.goyah || sama(n, p.negeri)) { return 'Pilihan tidak sah.'; } if (!presiden(p)) { return 'Hanya Presiden parti.'; } if (y.bantu && y.bantu[id]) { return 'Sudah dibuat.'; } K = modul('MyPolitikKewanganParti', 'kewangan-parti.js'); if (B.rm && K.ambil(p).dana < kos(p)) { return 'Dana parti tidak mencukupi.'; } return apKurang(p, B.ap || 0); }
  function kos(p) { return Math.round(CONFIG.BUAT.dana.rm * modul('MyPolitikKewanganParti', 'kewangan-parti.js').skala(p) / 1000) * 1000; }
  function buat(n, id) {
    var p = S().loadPlayer(), e = semak(p, n, id); if (e) { return gagal(e); } var x = X(p), y = x.n[n], B = CONFIG.BUAT[id], patch = { nlain: x }; y.bantu = y.bantu || {}; y.bantu[id] = 1; if (B.rm) { var k = modul('MyPolitikKewanganParti', 'kewangan-parti.js').ambil(p), r0 = kos(p); k.dana -= r0; k.belanja += r0; k.bulan.program -= r0; patch.kparti = k; }
    var r = S().applyEffects(B.ap ? { ap: -B.ap } : {}, { kiraTindakan: true, patch: patch, log: { tindakan: 'negeri_lain', nama: B.nama + ': ' + n, peringkat: 'pusat' } }); return r.ok ? { ok: true, mesej: 'Peluang +' + B.n + '%.' } : gagal(r);
  }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; } var x = X(p), i = idx(p), r = (o && o.rng) || S().rngBerbenih([p.id, 'nlain', i].join('|')), d = 0, kp = kunciPRU(p), l = CONFIG.NEGERI.filter(function (n) { return !sama(n, p.negeri); }), pp = p.popParti && Number(p.popParti.nilai) || 45, t = [];
    function jatuh(n, ke) { tukar(p, x, n, ke); d += ke ? CONFIG.POP : -CONFIG.POP; t.push(n); x.n[n].m = 1 + Math.floor(r() * 5); x.n[n].goyah = 0; x.n[n].bantu = null; }
    if (x.pru !== kp) {
      if (x.pru !== 'mula' || p.nlain) { l.forEach(function (n) { var y = x.n[n], kn = kawan({ parti: p.parti, tg: p.tg, partiSendiri: p.partiSendiri, nlain: x }, n), s = (kn ? 1 : -1) * (10 + y.m) + (pp - 45) * 0.6 + kuat(p, n) * 0.8 + (r() * 2 - 1) * 24, ke = s > 0; y.goyah = 0; y.bantu = null; if (ke !== kn) { jatuh(n, ke); } else { y.m = clamp(Math.round(Math.abs(s) / 2.2), 1, 18); } }); d = clamp(d, -3, 3); }
      x.pru = kp; if (t.length) { ev.push({ jenis: 'kabinet', mesej: '🗳️ Kerajaan negeri bertukar selepas pilihan raya: ' + t.join(', ') + '.' }); }
    } else {
      l.forEach(function (n) {
        var y = x.n[n], kn = kawan({ parti: p.parti, tg: p.tg, partiSendiri: p.partiSendiri, nlain: x }, n); if (!y.goyah || i <= y.goyah) { return; } var q = peluang(Object.assign({}, p, { nlain: x }), n, y), ok = r() * 100 < q;
        if (kn && !ok) { jatuh(n, false); ev.push({ jenis: 'kabinet', mesej: '📉 Kerajaan negeri ' + n + ' jatuh. Populariti parti −2.' }); } else if (!kn && ok) { jatuh(n, true); ev.push({ jenis: 'kabinet', mesej: '📈 Gabungan anda mengambil alih kerajaan negeri ' + n + '. Populariti parti +2.' }); } else { y.goyah = 0; y.bantu = null; y.m += 1; ev.push({ jenis: 'kabinet', mesej: 'Kerajaan negeri ' + n + ' bertahan.' }); }
      });
      if (r() < CONFIG.PRK * l.length / 4) { var a = l[Math.floor(r() * l.length)]; x.n[a].m = clamp(x.n[a].m + (r() < 0.5 ? -1 : 1), 1, 18); }
      if (!l.some(function (n) { return x.n[n].goyah; })) { var g = l.filter(function (n) { return x.n[n].m <= CONFIG.GOYAH.had; }); for (var z = 0; z < g.length; z++) { if (r() < CONFIG.GOYAH.peluang) { x.n[g[z]].goyah = i; x.n[g[z]].bantu = null; ev.push({ jenis: 'kabinet', mesej: '⚠️ Kerajaan negeri ' + g[z] + ' goyah: sebuah parti rakan mahu keluar.' }); break; } } }
    }
    var patch = { nlain: x }; if (d) { patch.popParti = popParti(p, d); } if (p.kparti && p.kparti.parti === p.parti && presiden(p)) { var k = salin(p.kparti); k.dana += bil(Object.assign({}, p, { nlain: x })) * CONFIG.DANA; patch.kparti = k; } S().applyEffects({}, { kiraTindakan: false, patch: patch }); return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!p || p.tamat) { return null; } var x = X(p), pr = presiden(p); return { presiden: pr, kawan: bil(p), jumlah: CONFIG.NEGERI.filter(function (n) { return !sama(n, p.negeri); }).length, bonus: bonusPRU(p), l: CONFIG.NEGERI.filter(function (n) { return !sama(n, p.negeri); }).map(function (n) { var y = x.n[n]; return { n: n, g: y.g, m: y.m, kawan: kawan(p, n), goyah: !!y.goyah, peluang: y.goyah ? peluang(p, n, y) : 0, buat: y.goyah && pr ? Object.keys(CONFIG.BUAT).map(function (id) { return Object.assign({}, CONFIG.BUAT[id], { id: id, rm: id === 'dana' ? kos(p) : 0, sudah: !!(y.bantu && y.bantu[id]), sebab: semak(p, n, id) }); }) : [] }; }) };
  }
  return { CONFIG: CONFIG, milik: milik, kawan: kawan, bil: bil, bonusPRU: bonusPRU, buat: buat, semak: semak, prosesBulan: prosesBulan, keadaan: keadaan };
});
