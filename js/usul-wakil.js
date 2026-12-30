/* ==========================================================================
   Nusa Politik — js/usul-wakil.js   (v16.78, maklum balas baris 316)
   Usul wakil rakyat: mana-mana Ahli Parlimen atau ADUN (kerajaan, pembangkang atau Bebas) mengemukakan satu usul rakyat setiap sidang.
     - Dewan Rakyat bersidang bulan 3, 7 dan 10; DUN bulan 4, 9 dan 11. Tiga daripada sepuluh usul ditawarkan setiap sidang.
     - Kemukakan sendiri (1 AP) atau cari penyokong daripada parti lain dahulu (2 AP, peluang +15%).
     - Usul yang lulus tidak ditawarkan semula di dewan yang sama selama lima tahun.
   State: p.usulWakil = { sesi:{ RAKYAT|DUN: indeks bulan }, sej:[{ id, dewan, tahun, bulan, lulus }] }
   ANDAIAN: semua usul rekaan; peluang dan kesan ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikUsulWakil = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var CONFIG = {
    SESI: { RAKYAT: [3, 7, 10], DUN: [4, 9, 11] }, TAWAR: 3, ULANG: 60, KERAJAAN: 15, LAWAN: -10, REP: 0.3, MIN: 5, MAKS: 90,
    CARA: { sendiri: { ap: 1, tambah: 0 }, silang: { ap: 2, tambah: 15 } }, LULUS: { ip: 8, reputasi: 2, akar: 3 }, GAGAL: { ip: 2, akar: 1 }
  };
  var USUL = [
    { id: 'sekolah', ikon: '🏫', tajuk: 'Baiki sekolah daif di luar bandar', asas: 55 }, { id: 'banjir', ikon: '🌊', tajuk: 'Dana tetap untuk mangsa banjir', asas: 60 },
    { id: 'nelayan', ikon: '🎣', tajuk: 'Bantuan bahan api untuk nelayan dan petani', asas: 50 }, { id: 'klinik', ikon: '🏥', tajuk: 'Klinik dibuka hingga malam', asas: 45 },
    { id: 'rumah', ikon: '🏠', tajuk: 'Kuota rumah mampu milik untuk keluarga muda', asas: 45 }, { id: 'internet', ikon: '📶', tajuk: 'Internet percuma di perpustakaan desa', asas: 55 },
    { id: 'bas', ikon: '🚌', tajuk: 'Tambang bas percuma untuk pelajar dan warga emas', asas: 40 }, { id: 'sungai', ikon: '🏞️', tajuk: 'Denda lebih berat bagi pencemar sungai', asas: 50 },
    { id: 'taska', ikon: '🧒', tajuk: 'Taska di setiap bangunan kerajaan', asas: 45 }, { id: 'harta', ikon: '📋', tajuk: 'Semua wakil rakyat wajib isytihar harta', asas: 30 }
  ];
  function ambil(p) { var x = p && p.usulWakil && typeof p.usulWakil === 'object' ? salin(p.usulWakil) : {}; x.sesi = x.sesi || {}; x.sej = Array.isArray(x.sej) ? x.sej : []; return x; }
  function layak(p, dewan) { var P = PR(); return !!(p && !p.tamat && P && P.pegang && P.pegang(p, dewan === 'DUN' ? 'ADUN' : 'MP')); }
  function kerajaan(p, dewan) { var P = PR(), k = null; try { k = P.kerajaanSemasa(p, dewan === 'DUN' ? 'ADUN' : 'MP'); } catch (e) { k = null; } if (k === null || k === undefined) { var q = P.getPRU(p), s = [q.status, q.statusKedua].filter(function (z) { return z && z.jenis === (dewan === 'DUN' ? 'ADUN' : 'MP'); })[0]; k = !!(s && s.kerajaan); } return !!k; }
  function seterusnya(p, dewan) { var b = parseInt(p.bulan, 10), l = CONFIG.SESI[dewan]; return l.filter(function (z) { return z > b; })[0] || l[0]; }
  function tawaran(p, dewan) {
    var x = ambil(p), i = idx(p), l = USUL.filter(function (u) { return !x.sej.some(function (s) { return s.id === u.id && s.dewan === dewan && s.lulus && i - (s.tahun * 12 + s.bulan) < CONFIG.ULANG; }); }), r = S().rngBerbenih([p.id, 'usulWakil', dewan, i].join('|'));
    l = l.map(function (u) { return { u: u, k: r() }; }).sort(function (a, b) { return a.k - b.k; }).map(function (z) { return z.u; }); return l.slice(0, CONFIG.TAWAR);
  }
  function peluang(p, dewan, u, cara) { return Math.round(clamp(u.asas + (kerajaan(p, dewan) ? CONFIG.KERAJAAN : CONFIG.LAWAN) + ((Number(p.reputasi) || 50) - 50) * CONFIG.REP + (CONFIG.CARA[cara] || CONFIG.CARA.sendiri).tambah, CONFIG.MIN, CONFIG.MAKS)); }
  /** null = kad tidak dipaparkan. */
  function keadaan(p, dewan) {
    if (!layak(p, dewan)) { return null; } var x = ambil(p), q = PR().getPRU(p), buka = CONFIG.SESI[dewan].indexOf(parseInt(p.bulan, 10)) >= 0, sudah = x.sesi[dewan] === idx(p);
    return { dewan: dewan, buka: buka && !q.aktif, sudah: sudah, seterusnya: seterusnya(p, dewan), ap: Number(p.ap) || 0, sebab: q.aktif ? 'Pilihan raya sedang berjalan.' : !buka ? 'Dewan tidak bersidang bulan ini.' : sudah ? 'Satu usul sahaja setiap sidang.' : '',
      usul: tawaran(p, dewan).map(function (u) { return Object.assign({ peluang: peluang(p, dewan, u, 'sendiri'), silang: peluang(p, dewan, u, 'silang') }, u); }), sej: x.sej.filter(function (s) { return s.dewan === dewan; }).slice().reverse().map(function (s) { var u = USUL.filter(function (z) { return z.id === s.id; })[0]; return Object.assign({ tajuk: u ? u.tajuk : s.id }, s); }) };
  }
  function kemuka(dewan, id, cara, o) {
    var p = S().loadPlayer(), k = keadaan(p, dewan), C = CONFIG.CARA[cara]; if (!k) { return { ok: false, ralat: 'Hanya wakil rakyat boleh mengemukakan usul.' }; } if (k.sebab) { return { ok: false, ralat: k.sebab }; }
    var u = k.usul.filter(function (z) { return z.id === id; })[0]; if (!u || !C) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (k.ap < C.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var ya = ((o && o.rng) || Math.random)() * 100 < peluang(p, dewan, u, cara), x = ambil(p), H = ya ? CONFIG.LULUS : CONFIG.GAGAL; x.sesi[dewan] = idx(p); x.sej = x.sej.concat([{ id: id, dewan: dewan, tahun: Number(p.tahun), bulan: Number(p.bulan), lulus: ya }]).slice(-30);
    var kes = { ap: -C.ap, ip: H.ip, kesetiaan: { akarUmbi: H.akar } }; if (H.reputasi) { kes.reputasi = H.reputasi; }
    var r = S().applyEffects(kes, { kiraTindakan: true, patch: { usulWakil: x }, log: { tindakan: 'usul_wakil', nama: (ya ? 'Usul lulus: ' : 'Usul ditolak: ') + u.tajuk, peringkat: 'ahli' } }); if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat || 'Gagal menyimpan.' }; }
    return { ok: true, lulus: ya, usul: u, mesej: ya ? 'Usul anda lulus.' : 'Usul anda ditolak, tetapi penduduk menghargai usaha anda.' };
  }
  return { CONFIG: CONFIG, USUL: USUL, ambil: ambil, layak: layak, tawaran: tawaran, peluang: peluang, keadaan: keadaan, kemuka: kemuka };
});
