/* ==========================================================================
   Nusa Politik — js/darurat.js   (v17.01, maklum balas baris 345, mockup v16-rusuhan-darurat dipersetujui)
   Kemarahan rakyat → rusuhan, dan darurat yang bersambung dengan Krisis Negara (js/krisis-negara.js). Pemain PM.
     1. Kemarahan rakyat (0-100): harga barang, janji tidak ditunaikan, prestasi menteri dan persepsi, populariti rendah, krisis yang lama. 65 ke atas dua bulan berturut-turut: rusuhan boleh bermula.
     2. Sebelum merebak: jumpa wakil penunjuk perasaan atau bantuan segera, sekali sebulan.
     3. Darurat: tahap krisis 80 ke atas; negeri terjejas (3 bulan) atau seluruh negara (6 bulan); peluang ikut Hubungan Istana. Boleh dilanjutkan atau ditamatkan awal.
     4. Semasa darurat: tiga langkah setiap Mesyuarat Kabinet. Seluruh negara: Dewan digantung, PRU dan PRK ditangguh (p.pm.daruratHingga, dibaca pm.js, dewan.js, pembubaran.js, pru.js, prk.js).
   State p.darurat = { marah, sebab:{ harga, janji, skandal, popular, krisis }, panas:n, tindakI, jenis:'negeri'|'negara'|'', negeri, mula, hingga, lanjut:n, tolakI, akhir }
   ANDAIAN: semua faktor, peluang dan tempoh ialah angka permainan. Punca rusuhan hanya ekonomi dan politik. Tiada kejadian sebenar. Istana dipaparkan sebagai teks sahaja.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikDarurat = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KN() { return modul('MyPolitikKrisisNegara', 'krisis-negara.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PM() { return modul('MyPolitikPM', 'pm.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function num(v, d) { return isFinite(Number(v)) && v !== null && v !== undefined ? Number(v) : d; }
  function cuba(f, d) { try { return f(); } catch (e) { return d; } }

  var CONFIG = {
    AMARAN: 45, LETUS: 65, PANAS: 2, PELUANG: 0.5, GERAK: 0.35, REDA: 20,
    JUMPA: { ap: 1, marah: -15 }, BANTU: { kos: 0.4, marah: -20 },
    MIN: 80, JENIS: { negeri: { bulan: 3, ap: 2, laras: 0, pop: -1, luar: -1 }, negara: { bulan: 6, ap: 4, laras: -10, pop: -2, luar: -3 } },
    LANGKAH: 3, LANJUT: { bulan: 3, ap: 2, laras: -15, maks: 2 }, AWAL: { reputasi: 3 }, JEDA: 12, JEDA_TOLAK: 2
  };
  var SEBAB = { harga: 'Harga barang naik', janji: 'Janji tidak ditunaikan', skandal: 'Prestasi dan skandal menteri', popular: 'Populariti kerajaan rendah', krisis: 'Krisis belum selesai' };

  function ambil(p) { var x = p && p.darurat && typeof p.darurat === 'object' ? JSON.parse(JSON.stringify(p.darurat)) : {}; x.marah = clamp(Math.round(num(x.marah, 0)), 0, 100); x.panas = num(x.panas, 0); x.jenis = x.jenis || ''; return x; }
  function pm(p) { return !!(p && !p.tamat && PM() && PM().isPrimeMinister(p)); }
  function aktif(p) { var x = p && p.darurat; return !!(x && x.jenis && num(x.hingga, 0) > idx(p)); }
  function langkahMaks(p) { return aktif(p) ? CONFIG.LANGKAH : 2; }
  function simpan(x, kes, nama, patch, main) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ darurat: x }, patch || {}), log: nama ? { tindakan: 'darurat', nama: nama, peringkat: 'pusat' } : undefined }); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }

  /** Punca kemarahan semasa: { harga, janji, skandal, popular, krisis } (mata). */
  function punca(p) {
    var o = {}, k = cuba(function () { return KB().getKabinet(p); }, {}) || {}, pop = num(k.popularitiNasional, 50), a = p.krisisNegara && p.krisisNegara.aktif, kn = a && a.fasa !== 'amaran' ? KN().cari(a.id) : null, m = PRU().getPRU(p).manifesto;
    o.harga = p.mof && typeof p.mof.inflationRate === 'number' ? clamp((p.mof.inflationRate - 3) * 10, 0, 30) : kn && /^(ekonomi|luar)$/.test(kn.kat) ? clamp(a.tahap * 0.35, 0, 30) : 0;
    o.janji = m && m.dinilai && m.hasil ? clamp(num(m.hasil.ingkar, 0) * 9, 0, 27) : 0;
    var lemah = cuba(function () { return modul('MyPolitikRapor', 'rapor.js').menteri(p).filter(function (z) { return z.skor < 30; }).length; }, 0), ps = cuba(function () { return num(modul('MyPolitikMedia', 'media.js').getMedia(p).persepsi, 0); }, 0);
    o.skandal = clamp(lemah * 6 + Math.max(0, ps - 50) / 3, 0, 26); o.popular = clamp((45 - pop) * 0.9, 0, 32); o.krisis = kn && kn.id !== 'rusuhan' && a.tahap >= 55 ? 10 : 0;
    Object.keys(o).forEach(function (f) { o[f] = Math.round(o[f]); }); return o;
  }
  function jumlah(o) { return clamp(Object.keys(o).reduce(function (n, f) { return n + o[f]; }, 0), 0, 100); }

  /* ---------- sebelum merebak ---------- */
  function semakReda(p, cara) {
    var x = ambil(p); if (!pm(p)) { return 'Hanya Perdana Menteri.'; } if (x.marah < CONFIG.AMARAN) { return 'Keadaan terkawal.'; } if (x.tindakI === idx(p)) { return 'Sekali sebulan sahaja.'; }
    if (cara === 'jumpa') { return (Number(p.ap) || 0) < CONFIG.JUMPA.ap ? 'AP tidak mencukupi.' : ''; } if (cara === 'bantu') { return KN().bolehBayar(p, KN().ambil(p), CONFIG.BANTU.kos) ? '' : 'Dana tidak mencukupi.'; } return cara === 'biar' ? '' : 'Pilihan tidak sah.';
  }
  function reda(cara) {
    var p = S().loadPlayer(), e = semakReda(p, cara); if (e) { return gagal(e); } var x = ambil(p), kes = {}, patch = {}, n = cara === 'jumpa' ? CONFIG.JUMPA.marah : cara === 'bantu' ? CONFIG.BANTU.marah : 0; x.tindakI = idx(p); x.marah = clamp(x.marah + n, 0, 100);
    if (cara === 'jumpa') { kes.ap = -CONFIG.JUMPA.ap; } if (cara === 'bantu') { var st = KN().ambil(p); KN().bayar(p, st, CONFIG.BANTU.kos, patch); patch.krisisNegara = st; }
    var h = simpan(x, kes, cara === 'biar' ? null : cara === 'jumpa' ? 'Jumpa wakil penunjuk perasaan' : 'Bantuan segera diumumkan', patch, cara === 'jumpa'); return h.ok ? { ok: true, mesej: n ? 'Kemarahan rakyat −' + Math.abs(n) + '.' : 'Anda memilih untuk menunggu.' } : gagal(h);
  }

  /* ---------- darurat ---------- */
  function hub(p) { return p.ppm ? cuba(function () { return num(modul('MyPolitikPejabatPM', 'pejabat-pm.js').getPPM(p).istana.hub, 60); }, 60) : 60; }
  function tahap(p) { var a = p.krisisNegara && p.krisisNegara.aktif; return a && a.fasa !== 'amaran' ? num(a.tahap, 0) : 0; }
  function peluang(p, jenis, lanjut) { var x = ambil(p); return clamp(Math.round(hub(p) - 5 + (tahap(p) - CONFIG.MIN) / 2 + CONFIG.JENIS[jenis].laras + (lanjut ? CONFIG.LANJUT.laras * (num(x.lanjut, 0) + 1) : 0)), 5, 95); }
  function semakMohon(p, jenis) {
    var x = ambil(p), J = CONFIG.JENIS[jenis], a = p.krisisNegara && p.krisisNegara.aktif, pr = PRU().getPRU(p); if (!pm(p)) { return 'Hanya Perdana Menteri.'; } if (!J) { return 'Pilihan tidak sah.'; } if (aktif(p) || PM().daruratAktif(p)) { return 'Darurat sedang berkuat kuasa.'; } if (pr.aktif) { return 'Pilihan raya sedang berjalan.'; }
    if (tahap(p) < CONFIG.MIN) { return 'Tahap krisis mesti 80 ke atas.'; } if (jenis === 'negeri' && !(a && a.negeri)) { return 'Krisis ini melibatkan seluruh negara.'; } if (x.akhir && idx(p) - x.akhir < CONFIG.JEDA) { return 'Tunggu 12 bulan selepas darurat lalu.'; } if (x.tolakI && idx(p) - x.tolakI < CONFIG.JEDA_TOLAK) { return 'Permohonan lalu ditolak. Cuba lagi selepas 2 bulan.'; }
    return (Number(p.ap) || 0) < J.ap ? 'AP tidak mencukupi.' : '';
  }
  function pmPatch(p, hingga) { var m = PM().getPM(p); m.daruratHingga = hingga; return { pm: m }; }
  function mohon(jenis, o) {
    var p = S().loadPlayer(), e = semakMohon(p, jenis); if (e) { return gagal(e); } var x = ambil(p), J = CONFIG.JENIS[jenis], ya = ((o && o.rng) || Math.random)() * 100 < peluang(p, jenis), h;
    if (!ya) { x.tolakI = idx(p); h = simpan(x, { ap: -J.ap, reputasi: -1 }, 'Permohonan darurat tidak diperkenan', {}, true); return h.ok ? { ok: true, jaya: false, mesej: 'Istana tidak memperkenan permohonan darurat. Reputasi −1.' } : gagal(h); }
    x.jenis = jenis; x.negeri = jenis === 'negeri' ? p.krisisNegara.aktif.negeri : ''; x.mula = idx(p); x.hingga = idx(p) + J.bulan; x.lanjut = 0; delete x.tolakI;
    h = simpan(x, { ap: -J.ap }, 'Darurat diisytihar', jenis === 'negara' ? pmPatch(p, x.hingga) : {}, true); return h.ok ? { ok: true, jaya: true, mesej: 'Darurat diperkenan selama ' + J.bulan + ' bulan. Tiga langkah boleh diambil dalam setiap Mesyuarat Kabinet.' } : gagal(h);
  }
  function semakLanjut(p) { var x = ambil(p); return !pm(p) ? 'Hanya Perdana Menteri.' : !aktif(p) ? 'Tiada darurat.' : num(x.lanjut, 0) >= CONFIG.LANJUT.maks ? 'Sudah dilanjutkan dua kali.' : x.lanjutI === idx(p) ? 'Sekali sebulan sahaja.' : tahap(p) < 30 ? 'Krisis sudah reda.' : (Number(p.ap) || 0) < CONFIG.LANJUT.ap ? 'AP tidak mencukupi.' : ''; }
  function lanjutkan(o) {
    var p = S().loadPlayer(), e = semakLanjut(p); if (e) { return gagal(e); } var x = ambil(p), ya = ((o && o.rng) || Math.random)() * 100 < peluang(p, x.jenis, true), patch = {}; x.lanjutI = idx(p); if (ya) { x.hingga += CONFIG.LANJUT.bulan; x.lanjut = num(x.lanjut, 0) + 1; if (x.jenis === 'negara') { patch = pmPatch(p, x.hingga); } }
    var h = simpan(x, { ap: -CONFIG.LANJUT.ap }, ya ? 'Darurat dilanjutkan' : 'Pelanjutan darurat tidak diperkenan', patch, true); return h.ok ? { ok: true, jaya: ya, mesej: ya ? 'Darurat dilanjutkan 3 bulan.' : 'Istana tidak memperkenan pelanjutan darurat.' } : gagal(h);
  }
  function tutup(x, p) { x.akhir = idx(p); x.jenis = ''; x.negeri = ''; x.hingga = 0; return x; }
  function tamatkan() {
    var p = S().loadPlayer(); if (!pm(p) || !aktif(p)) { return gagal('Tiada darurat.'); } var x = ambil(p), patch = x.jenis === 'negara' ? pmPatch(p, 0) : {}; tutup(x, p);
    var h = simpan(x, { reputasi: CONFIG.AWAL.reputasi }, 'Darurat ditamatkan awal', patch); return h.ok ? { ok: true, mesej: 'Darurat ditamatkan lebih awal. Reputasi +' + CONFIG.AWAL.reputasi + '.' } : gagal(h);
  }

  /* ---------- bulanan (calendar.js, selepas krisis-negara.js) ---------- */
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat || (!pm(p) && !p.darurat)) { return { peristiwa: ev }; }
    var x = ambil(p), i = idx(p), kes = {}, patch = {}, r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|darurat|' + i), J;
    if (!pm(p)) { if (x.jenis || x.marah) { simpan({ marah: 0, akhir: x.jenis ? i : x.akhir }, {}); } return { peristiwa: ev }; }
    if (x.jenis) {
      if (num(x.hingga, 0) <= i) { tutup(x, p); ev.push({ jenis: 'krisis_negara', mesej: 'Tempoh darurat tamat.' }); }
      else {
        J = CONFIG.JENIS[x.jenis]; if (KB().laras) { KB().laras({ pop: J.pop }); }
        if (p.kln && typeof p.kln.diplomaticStanding === 'number') { patch.kln = Object.assign({}, p.kln, { diplomaticStanding: clamp(p.kln.diplomaticStanding + J.luar, 0, 100) }); } else if (x.jenis === 'negara') { kes.reputasi = -1; }
        ev.push({ jenis: 'krisis_negara', mesej: 'Darurat: baki ' + (x.hingga - i) + ' bulan. Populariti ' + J.pop + '.' });
      }
    }
    var s = punca(p), t = jumlah(s); x.sebab = s; x.marah = clamp(Math.round(x.marah + (t - x.marah) * CONFIG.GERAK), 0, 100); if (x.marah >= CONFIG.LETUS) { x.panas++; } else { x.panas = 0; }
    var st = KN().ambil(p), sibuk = st.aktif || st.pulih || PRU().getPRU(p).aktif || x.jenis;
    if (x.panas >= CONFIG.PANAS && !sibuk && r() < CONFIG.PELUANG) {
      KN().cetus(p, st, 'rusuhan', r, clamp(x.marah - 6, 50, 75)); patch.krisisNegara = st; x.panas = 0; x.marah = CONFIG.REDA;
      ev.push({ jenis: 'krisis_negara_mula', mesej: '🔥 Krisis Negara: Rusuhan di ' + st.aktif.negeri + '. Panggil Mesyuarat Kabinet.' });
    } else if (x.marah >= CONFIG.AMARAN && !st.aktif && x.amaranI !== i) { if (!x.amaranI || i - x.amaranI >= 6) { x.amaranI = i; ev.push({ jenis: 'krisis_negara_mula', mesej: '📢 Bantahan di bandar besar. Kemarahan rakyat ' + x.marah + '%. Bertindak di Pejabat PM.' }); } }
    simpan(x, kes, null, patch); return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!pm(p)) { return null; } var x = ambil(p), a = p.krisisNegara && p.krisisNegara.aktif, on = aktif(p);
    return { marah: x.marah, amaran: x.marah >= CONFIG.AMARAN && !(a && a.id === 'rusuhan'), sebab: Object.keys(SEBAB).map(function (f) { return { id: f, nama: SEBAB[f], n: num(x.sebab && x.sebab[f], 0) }; }).filter(function (z) { return z.n > 0; }).sort(function (b, c) { return c.n - b.n; }), sudah: x.tindakI === idx(p), reda: { jumpa: semakReda(p, 'jumpa'), bantu: semakReda(p, 'bantu') },
      tahap: tahap(p), hub: hub(p), boleh: tahap(p) >= CONFIG.MIN && !on, negeri: x.negeri || (a && a.negeri) || '', mohon: { negeri: semakMohon(p, 'negeri'), negara: semakMohon(p, 'negara') }, peluang: { negeri: peluang(p, 'negeri'), negara: peluang(p, 'negara') },
      aktif: on ? { jenis: x.jenis, baki: x.hingga - idx(p), lanjut: semakLanjut(p), peluang: peluang(p, x.jenis, true) } : null, luar: !!(p.kln && typeof p.kln.diplomaticStanding === 'number') };
  }
  return { CONFIG: CONFIG, SEBAB: SEBAB, keadaan: keadaan, punca: punca, aktif: aktif, langkahMaks: langkahMaks, semakReda: semakReda, reda: reda, peluang: peluang, semakMohon: semakMohon, mohon: mohon, lanjutkan: lanjutkan, tamatkan: tamatkan, prosesBulan: prosesBulan };
});
