/* ==========================================================================
   Nusa Politik — js/pejabat-menteri.js   (v17.09, maklum balas baris 361 dan 370, mockup v17-gaji-pengerusi dipersetujui)
     A. Pusat khidmat rakyat: wakil rakyat dan Senator memilih bahagian gaji yang dibelanjakan (js/gaji.js membaca bezaKhidmat). Tukar sekali setahun.
     B. Pengerusi badan kerajaan (rekaan): Menteri, Timbalan Menteri, TPM, EXCO, MB / KM / Premier. Paling banyak dua, ikut bidang portfolio. PM tidak terlibat.
     C. Mesyuarat lembaga setiap 3 bulan: kawasan sendiri, kepentingan awam atau rakan. Prestasi badan rendah = digugurkan.
     D. Pegawai: Setiausaha Politik, Setiausaha Akhbar, Pegawai Khas. Gaji dibayar kerajaan.
     E. Konflik kepentingan naik setiap bulan bagi setiap jawatan; pada 60 pemain mesti memilih.
   Semua jawatan tamat apabila jawatan kerajaan tamat.
   State: p.pjm = { kh, khT, badan:[{ id, pres, i, m }], isu:{ id, k, i }|null, konflik, amaran, peg:{ setpol, akhbar, khas }, imej, idx }
   ANDAIAN: nama badan, elaun, had pegawai dan semua kesan ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPejabatMenteri = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function GJ() { return modul('MyPolitikGaji', 'gaji.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }

  var CONFIG = { MAKS: 2, STRES: 1, MESYUARAT: 3, LUPUT: 2, PRES: { mula: 60, luput: -8, tinggi: 75, rendah: 30, gugur: -2 }, KONFLIK: { sebulan: 2, ambang: 60, lepas: -30, isytihar: -15, integriti: 2, siasat: 0.3, sprm: 15, rep: -3, selepas: 35 }, HAD: { PERDANA_MENTERI: 3, MENTERI_PENUH: 3, TIMBALAN_PM: 3, MENTERI_BESAR: 3, TIMBALAN_MENTERI: 2, EXCO_NEGERI: 2 }, SKANDAL: 0.02, SKANDAL_REP: -2 };
  var KHIDMAT = { jimat: { ikon: '🪙', nama: 'Jimat', beza: -0.2, akar: -1 }, biasa: { ikon: '⚖️', nama: 'Biasa', beza: 0, akar: 0 }, aktif: { ikon: '🌟', nama: 'Aktif', beza: 0.15, akar: 1 } };
  var BADAN = {
    tani: { ikon: '🌾', nama: 'Lembaga Tani Nusa', elaun: 3000, akar: 1, ket: 'Akar Umbi +1 sebulan' }, bandar: { ikon: '🏗️', nama: 'Perbadanan Bandar Nusa', elaun: 5000, sprm: 1, ket: 'Risiko SPRM +1 sebulan' },
    biasiswa: { ikon: '🎓', nama: 'Yayasan Biasiswa Nusa', elaun: 1500, rep: 6, ket: 'Reputasi +1 setiap 6 bulan' }, labur: { ikon: '💹', nama: 'Perbadanan Pelaburan Nusa', elaun: 6000, sprm: 2, ket: 'Risiko SPRM +2 sebulan' },
    sihat: { ikon: '🏥', nama: 'Yayasan Kesihatan Nusa', elaun: 2000, rep: 6, ket: 'Reputasi +1 setiap 6 bulan' }, desa: { ikon: '🏡', nama: 'Lembaga Kemajuan Desa Nusa', elaun: 2500, akar: 1, ket: 'Akar Umbi +1 sebulan' }
  };
  var BIDANG = { ekonomi: ['tani', 'labur', 'desa'], infra: ['bandar', 'desa', 'tani'], pendidikan: ['biasiswa', 'tani', 'bandar'], kesihatan: ['sihat', 'biasiswa', 'desa'] };
  var ISU = [
    { t: 'Peruntukan baharu mahu disalurkan. Di mana?', a: 'Di kawasan anda', b: 'Di kawasan yang paling memerlukan', c: 'Di kawasan rakan gabungan' },
    { t: 'Kontrak penyelenggaraan mahu diberikan. Kepada siapa?', a: 'Kontraktor dari kawasan anda', b: 'Tender terbuka', c: 'Syarikat yang dicadangkan rakan' },
    { t: 'Badan ini perlu pengurus besar baharu. Siapa?', a: 'Penyokong setia anda', b: 'Calon paling layak', c: 'Calon rakan gabungan' },
    { t: 'Keuntungan tahun ini lebih tinggi. Untuk apa?', a: 'Program di kawasan anda', b: 'Turunkan yuran untuk semua', c: 'Program bersama rakan' }
  ];
  var PILIH = { a: { ikon: '🗳️', akar: 4, integ: -2, pres: -6, ket: ['Akar Umbi +4', 'Integriti −2'] }, b: { ikon: '📊', integ: 2, rep: 1, pres: 6, ket: ['Integriti +2', 'Reputasi +1'] }, c: { ikon: '🤝', hub: 4, integ: -1, pres: -3, ket: ['Hubungan Kerajaan +4', 'Integriti −1'] } };
  var PEGAWAI = { setpol: { ikon: '🤝', nama: 'Setiausaha Politik', ket: 'AP +1 sebulan' }, akhbar: { ikon: '📰', nama: 'Setiausaha Akhbar', ket: 'Berita buruk −25%' }, khas: { ikon: '🗂️', nama: 'Pegawai Khas', ket: 'Stres −2 sebulan' } };

  function kab(p) { return KB().getKabinet(p); }
  /** Jawatan kerajaan yang layak ('' jika tiada). v17.13: PM boleh melantik pegawai, tetapi bukan pengerusi badan. */
  function peranan(p) { var k = p && !p.tamat ? kab(p) : null; return k && k.hasGovernmentRole && CONFIG.HAD[k.roleLevel] ? k.roleLevel : ''; }
  function wakilRakyat(p) { if (!p || p.tamat) { return false; } var P = PR(), x = p.senat && p.senat.aktif; return !!(P && P.pegang && (P.pegang(p, 'MP') || P.pegang(p, 'ADUN')) || (x && x.sumber !== 'sbn' && !x.jawatan)); }
  function ambil(p) { var x = p && p.pjm && typeof p.pjm === 'object' ? salin(p.pjm) : {}; return { kh: KHIDMAT[x.kh] ? x.kh : 'biasa', khT: x.khT || 0, badan: (x.badan || []).filter(function (b) { return b && BADAN[b.id]; }), isu: x.isu && BADAN[x.isu.id] ? x.isu : null, konflik: clamp(Number(x.konflik) || 0, 0, 100), amaran: !!x.amaran, peg: Object.assign({}, x.peg), imej: x.imej, idx: x.idx || 0 }; }
  function simpan(x, kes, nama, main, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ pjm: x }, patch || {}), log: nama ? { tindakan: 'pejabat_menteri', nama: nama, peringkat: 'ahli' } : undefined }); }
  function integ(n, s) { var I = n ? modul('MyPolitikIntegriti', 'integriti.js') : null; if (I && I.ubahSkor) { I.ubahSkor(n, s); } }
  function sprm(n, s) { var P = n ? modul('MyPolitikSPRM', 'sprm.js') : null; if (P && P.tambah) { P.tambah(n, 'konflik', s); } }
  function stres(n) { var T = n ? modul('MyPolitikStres', 'stress.js') : null; if (T && T.laras) { T.laras({ stress: n }); } }
  function hubPatch(p, n) { if (!n) { return {}; } var q = salin(PR().getPRU(p)); q.hubunganGabungan = clamp((Number(q.hubunganGabungan) || 50) + n, 0, 100); return { pru: q }; }

  /* ---------- A. pusat khidmat ---------- */
  function bezaKhidmat(p) { var k = p && p.pjm && KHIDMAT[p.pjm.kh]; return k ? k.beza : 0; }
  function semakKhidmat(p) { return !wakilRakyat(p) ? 'Hanya untuk wakil rakyat.' : ambil(p).khT === parseInt(p.tahun, 10) ? 'Boleh ditukar sekali setahun.' : ''; }
  function setKhidmat(id) { var p = S().loadPlayer(), x = ambil(p), e = semakKhidmat(p); if (e) { return gagal(e); } if (!KHIDMAT[id] || id === x.kh) { return gagal('Pilihan tidak sah.'); } x.kh = id; x.khT = parseInt(p.tahun, 10); var h = simpan(x, {}, 'Pusat khidmat: ' + KHIDMAT[id].nama); return h.ok ? { ok: true, mesej: 'Belanja pusat khidmat ditukar.' } : gagal(h); }

  /* ---------- B. pengerusi ---------- */
  function bidang(p) { var n = String(kab(p).portfolioName || ''); return /pendidikan|pengajian|belia|sukan|sains|teknologi|digital|agama/i.test(n) ? 'pendidikan' : /kesihatan|kebajikan|wanita|keluarga|perpaduan/i.test(n) ? 'kesihatan' : /tani|ekonomi|kewangan|pelaburan|perdagangan|perindustrian|usahawan|komoditi|pelancongan/i.test(n) ? 'ekonomi' : 'infra'; }
  function bolehBadan(p) { var r = peranan(p); return !!r && r !== 'PERDANA_MENTERI'; }
  function tawaran(p) { return bolehBadan(p) ? BIDANG[bidang(p)].slice() : []; }
  function semakBadan(p, id) { var x = ambil(p); return peranan(p) === 'PERDANA_MENTERI' ? 'Perdana Menteri tidak memegang jawatan ini.' : !peranan(p) ? 'Perlu jawatan kerajaan.' : x.badan.some(function (b) { return b.id === id; }) ? 'Anda sudah memegangnya.' : tawaran(p).indexOf(id) < 0 ? 'Tidak ditawarkan untuk portfolio anda.' : x.badan.length >= CONFIG.MAKS ? 'Paling banyak dua jawatan pengerusi.' : ''; }
  function terima(id) { var p = S().loadPlayer(), e = semakBadan(p, id), x = ambil(p); if (e) { return gagal(e); } x.badan.push({ id: id, pres: CONFIG.PRES.mula, i: idx(p), m: idx(p) }); var h = simpan(x, {}, 'Dilantik Pengerusi ' + BADAN[id].nama); return h.ok ? { ok: true, mesej: 'Anda kini Pengerusi ' + BADAN[id].nama + '.' } : gagal(h); }
  function lepas(id) { var p = S().loadPlayer(), x = ambil(p), n = x.badan.length; x.badan = x.badan.filter(function (b) { return b.id !== id; }); if (x.badan.length === n) { return gagal('Pilihan tidak sah.'); } x.konflik = clamp(x.konflik + CONFIG.KONFLIK.lepas, 0, 100); x.amaran = false; if (x.isu && x.isu.id === id) { x.isu = null; } var h = simpan(x, {}, 'Melepaskan jawatan Pengerusi ' + BADAN[id].nama); return h.ok ? { ok: true, mesej: 'Anda bukan lagi Pengerusi ' + BADAN[id].nama + '.' } : gagal(h); }
  /** Elaun pengerusi sebulan: { kasar, cukai, bersih }. */
  function elaun(p) {
    var n = peranan(p) ? ambil(p).badan.reduce(function (a, b) { return a + BADAN[b.id].elaun; }, 0) : 0; if (!n) { return { kasar: 0, cukai: 0, bersih: 0 }; }
    var G = GJ(), k = KB().gajiJawatan(p, peranan(p)).kasar, c = G ? G.cukai(n, G.wakil(p).kasar + k) : 0; return { kasar: n, cukai: c, bersih: n - c };
  }

  /* ---------- C. mesyuarat ---------- */
  function jawabMesyuarat(kod) {
    var p = S().loadPlayer(), x = ambil(p), q = x.isu, C = PILIH[kod]; if (!q || !C || !peranan(p)) { return gagal('Tiada mesyuarat.'); } var kes = {}, b = x.badan.filter(function (z) { return z.id === q.id; })[0]; if (!b) { return gagal('Tiada mesyuarat.'); }
    if (C.akar) { kes.kesetiaan = { akarUmbi: C.akar }; } if (C.rep) { kes.reputasi = C.rep; } b.pres = clamp(b.pres + C.pres, 0, 100); x.isu = null; var h = simpan(x, kes, 'Keputusan lembaga: ' + BADAN[q.id].nama, false, hubPatch(p, C.hub)); if (!h.ok) { return gagal(h); } integ(C.integ, 'Keputusan lembaga pengarah'); return { ok: true, mesej: 'Keputusan lembaga direkodkan. Prestasi badan kini ' + b.pres + '%.' };
  }

  /* ---------- D. pegawai ---------- */
  function had(p) { return CONFIG.HAD[peranan(p)] || 0; }
  function semakPegawai(p, kod) { var x = ambil(p); return !peranan(p) ? 'Perlu jawatan kerajaan.' : x.peg[kod] ? 'Sudah dilantik.' : Object.keys(x.peg).length >= had(p) ? 'Had pegawai sudah penuh.' : ''; }
  function lantik(kod, o) { var p = S().loadPlayer(), e = !PEGAWAI[kod] ? 'Pilihan tidak sah.' : semakPegawai(p, kod); if (e) { return gagal(e); } var x = ambil(p), d = modul('MyPolitikData', 'data.js'), r = (o && o.rng) || Math.random; x.peg[kod] = { nama: d && d.janaNama ? d.janaNama(r, r() < 0.5 ? 'L' : 'P', null, { polos: true, umur: 34, tahun: parseInt(p.tahun, 10) }) : 'Pegawai', i: idx(p) }; if (kod === 'akhbar') { x.imej = p.media ? Number(p.media.persepsi) || 0 : 0; } var h = simpan(x, {}, 'Melantik ' + PEGAWAI[kod].nama); return h.ok ? { ok: true, mesej: x.peg[kod].nama + ' kini ' + PEGAWAI[kod].nama + ' anda.' } : gagal(h); }
  function tamatPegawai(kod) { var x = ambil(S().loadPlayer()); if (!x.peg[kod]) { return gagal('Pilihan tidak sah.'); } var n = x.peg[kod].nama; delete x.peg[kod]; var h = simpan(x, {}, 'Menamatkan ' + PEGAWAI[kod].nama); return h.ok ? { ok: true, mesej: n + ' tamat berkhidmat.' } : gagal(h); }
  /** AP tambahan bulan depan (pratonton bulan, js/app.js). */
  function apBulan(p) { return peranan(p) && ambil(p).peg.setpol ? 1 : 0; }

  /* ---------- E. konflik ---------- */
  function jawabKonflik(kod, o) {
    var p = S().loadPlayer(), x = ambil(p), C = CONFIG.KONFLIK, m; if (!x.amaran) { return gagal('Tiada amaran.'); } var kes = {};
    if (kod === 'isytihar') { if ((Number(p.ap) || 0) < 1) { return gagal('AP tidak mencukupi.'); } kes.ap = -1; x.konflik = clamp(x.konflik + C.isytihar, 0, 100); m = 'Anda mengisytiharkan kepentingan. Integriti +' + C.integriti + '.'; }
    else if (kod === 'abai') { var kena = ((o && o.rng) || Math.random)() < C.siasat; x.konflik = C.selepas; if (kena) { kes.reputasi = C.rep; } m = kena ? 'SPRM membuka siasatan tentang jawatan anda. Reputasi ' + C.rep + '.' : 'Tiada tindakan diambil kali ini.'; } else { return gagal('Pilihan tidak sah.'); }
    x.amaran = false; var h = simpan(x, kes, kod === 'isytihar' ? 'Isytihar kepentingan' : 'Mengabaikan konflik kepentingan', !!kes.ap); if (!h.ok) { return gagal(h); } if (kod === 'isytihar') { integ(C.integriti, 'Isytihar kepentingan'); } else if (kena) { sprm(C.sprm, 'konflik kepentingan jawatan pengerusi'); } return { ok: true, kena: !!kena, mesej: m };
  }

  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.pjm) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat || !p.pjm) { return { peristiwa: ev }; } var i = idx(p), x = ambil(p); if (x.idx === i) { return { peristiwa: ev }; } x.idx = i;
    var r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|pjm|' + i), kes = {}, akar = 0, rep = 0, st = 0, sp = 0, patch = {}, role = peranan(p), log; function kata(m, u) { ev.push({ jenis: u ? 'pejabat_menteri' : 'kabinet', mesej: m }); }
    if (wakilRakyat(p)) { akar += KHIDMAT[x.kh].akar; } else { x.kh = 'biasa'; }
    if (!role) { if (x.badan.length || Object.keys(x.peg).length) { kata('🏢 Jawatan pengerusi dan pegawai anda tamat bersama jawatan kerajaan.'); } x.badan = []; x.peg = {}; x.isu = null; x.konflik = 0; x.amaran = false; }
    else {
      if (!bolehBadan(p) && x.badan.length) { x.badan = []; x.isu = null; x.konflik = 0; x.amaran = false; kata('🏢 Anda melepaskan jawatan pengerusi kerana kini Perdana Menteri.'); }
      while (Object.keys(x.peg).length > had(p)) { delete x.peg[Object.keys(x.peg).pop()]; }
      var e = elaun(p); if (e.bersih) { kes.myr = e.bersih; log = 'Elaun pengerusi'; }
      if (x.isu && i - x.isu.i >= CONFIG.LUPUT) { x.badan.forEach(function (b) { if (b.id === x.isu.id) { b.pres = clamp(b.pres + CONFIG.PRES.luput, 0, 100); } }); kata('🏢 Mesyuarat ' + BADAN[x.isu.id].nama + ' ditangguhkan kerana anda tidak membuat keputusan. Prestasi ' + CONFIG.PRES.luput + '.'); x.isu = null; }
      x.badan = x.badan.filter(function (b) {
        var B = BADAN[b.id]; st += CONFIG.STRES; sp += B.sprm || 0; akar += B.akar || 0; if (B.rep && i > b.i && (i - b.i) % B.rep === 0) { rep += 1; } x.konflik = clamp(x.konflik + CONFIG.KONFLIK.sebulan, 0, 100);
        if (b.pres < CONFIG.PRES.rendah) { rep += CONFIG.PRES.gugur; kata('🏢 Anda digugurkan sebagai Pengerusi ' + B.nama + ' kerana prestasi lemah. Reputasi ' + CONFIG.PRES.gugur + '.'); if (x.isu && x.isu.id === b.id) { x.isu = null; } return false; } return true;
      });
      if (!x.isu) { var w = x.badan.filter(function (b) { return i - b.m >= CONFIG.MESYUARAT; }).sort(function (a, b) { return a.m - b.m; })[0]; if (w) { w.m = i; x.isu = { id: w.id, k: Math.floor(r() * ISU.length) % ISU.length, i: i }; kata('📋 ' + BADAN[w.id].nama + ' perlukan keputusan anda. Jawab di Tindakan › Kerajaan.', true); } }
      if (x.badan.length && x.konflik >= CONFIG.KONFLIK.ambang && !x.amaran) { x.amaran = true; kata('⚠️ Media mempersoalkan jawatan pengerusi anda. Jawab di Tindakan › Kerajaan.', true); }
      if (x.peg.setpol) { kes.ap = 1; } if (x.peg.khas) { st -= 2; }
      if (x.peg.akhbar && p.media && typeof p.media === 'object') { var m = salin(p.media), kini = Number(m.persepsi) || 0, naik = typeof x.imej === 'number' ? kini - x.imej : 0; if (naik > 0) { var pl = Math.max(1, Math.round(naik * 0.25)); m.persepsi = clamp(kini - pl, 0, 100); patch.media = m; kini = m.persepsi; } x.imej = kini; }
      var kp = Object.keys(x.peg); if (kp.length && r() < CONFIG.SKANDAL) { var kk = kp[Math.floor(r() * kp.length)]; rep += CONFIG.SKANDAL_REP; kata('📰 ' + x.peg[kk].nama + ', ' + PEGAWAI[kk].nama + ' anda, menyalahgunakan nama anda dan dipecat. Reputasi ' + CONFIG.SKANDAL_REP + '.'); delete x.peg[kk]; if (kk === 'setpol') { delete kes.ap; } }
    }
    if (akar) { kes.kesetiaan = { akarUmbi: akar }; } if (rep) { kes.reputasi = rep; }
    S().applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: Object.assign({ pjm: x }, patch), log: log ? { tindakan: 'pejabat_menteri', nama: log, peringkat: 'bulan' } : undefined }); sprm(sp, 'jawatan pengerusi badan kerajaan'); stres(st); return { peristiwa: ev };
  }
  /** Slip gaji: [{ nama, n }] dan jumlah bersih. null jika tiada gaji awam. */
  function slip(p) {
    var G = GJ(), role = kab(p).hasGovernmentRole ? kab(p).roleLevel : '', w = G.wakil(p), sn = p.senat && p.senat.aktif && p.senat.aktif.sumber !== 'sbn' && !p.senat.aktif.jawatan ? G.senator(p) : null, k = role ? KB().gajiJawatan(p, role) : null, e = elaun(p), l = [], c = { caruman: 0, khidmat: 0, cukai: 0 };
    [w, sn, k, e].forEach(function (z) { if (z) { c.caruman += z.caruman || 0; c.khidmat += z.khidmat || 0; c.cukai += z.cukai || 0; } }); if (w.mp) { l.push({ nama: 'Gaji Ahli Parlimen', n: w.mp }); } if (w.adun) { l.push({ nama: 'Gaji ADUN', n: w.adun }); } if (sn) { l.push({ nama: 'Gaji Senator', n: sn.kasar }); } if (k) { l.push({ nama: 'Gaji jawatan kerajaan', n: k.kasar }); } if (e.kasar) { l.push({ nama: 'Elaun pengerusi', n: e.kasar }); }
    if (!l.length) { return null; } if (c.caruman) { l.push({ nama: 'Caruman gaji kepada parti', n: -c.caruman }); } if (c.khidmat) { l.push({ nama: 'Kos pusat khidmat rakyat', n: -c.khidmat }); } if (c.cukai) { l.push({ nama: 'Cukai pendapatan', n: -c.cukai }); } return { l: l, bersih: l.reduce(function (a, z) { return a + z.n; }, 0) };
  }
  return { CONFIG: CONFIG, KHIDMAT: KHIDMAT, BADAN: BADAN, ISU: ISU, PILIH: PILIH, PEGAWAI: PEGAWAI, peranan: peranan, bolehBadan: bolehBadan, wakilRakyat: wakilRakyat, ambil: ambil, bezaKhidmat: bezaKhidmat, semakKhidmat: semakKhidmat, setKhidmat: setKhidmat, tawaran: tawaran, semakBadan: semakBadan, terima: terima, lepas: lepas, elaun: elaun, jawabMesyuarat: jawabMesyuarat, had: had, semakPegawai: semakPegawai, lantik: lantik, tamatPegawai: tamatPegawai, apBulan: apBulan, jawabKonflik: jawabKonflik, slip: slip, prosesBulan: prosesBulan };
});
