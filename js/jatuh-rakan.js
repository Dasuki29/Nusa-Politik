/* ==========================================================================
   Nusa Politik — js/jatuh-rakan.js   (v16.68, maklum balas baris 190, mockup v16-jatuhkan-rakan dipersetujui)
   Jatuhkan parti rakan dalam gabungan sendiri (BN, PH, PN).
     1. Pilih satu sasaran dan satu matlamat setiap penggal: lemah (Bahagian ke atas), rampas kerusi (Majlis Tertinggi), singkir (Presiden).
     2. Kempen senyap: tiga langkah, satu sebulan. Setiap langkah boleh terbongkar; jika terbongkar, pemain mesti menjawab.
     3. Singkir: undian Majlis Tertinggi gabungan (dua pertiga), dengan janji kepada rakan lain; rakan ganti dan wakil Bebas boleh dipujuk dahulu.
     4. Kerusi rakan yang disingkir dikira bebas sehingga PRU berikutnya. Jika majoriti hilang: pembangkang atau Parlimen dibubarkan.
   Kesan PRU berikutnya: faktorNasional() dan bonusKempen() (js/pru.js). Semua kesan tamat apabila kerusi nasional baharu direkod.
   State p.jr = { kunci, sasaran, matlamat, fasa:'kempen'|'bongkar'|'undi'|'tamat', n, langkah:[], risiko, akhir:idx, kuat:{kod:n}, undi, janji:[kod], ganti, hasil, balas, turun }
   Parti sendiri, parti yang bertukar gabungan dan parti Sabah / Sarawak mempunyai sistem gabungan sendiri dan tidak terlibat.
   ANDAIAN: kekuatan, pecahan kerusi rakan, undi dan peluang ialah angka permainan, bukan penilaian parti sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikJatuhRakan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function KP() { return modul('MyPolitikKerusiParti', 'kerusi-parti.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function TK() { return modul('MyPolitikTukarKerajaan', 'tukar-kerajaan.js'); }
  function RG() { return modul('MyPolitikRundingan', 'rundingan.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(o) { return (o && o.rng) || Math.random; }

  var CONFIG = {
    BAHAGIAN: { BN: { UMNO: 26, MCA: 3, MIC: 1.5, PPP: 0.5 }, PH: { PKR: 31, DAP: 38, AMANAH: 8 }, PN: { PAS: 43, BERSATU: 25, GERAKAN: 1 } }, KOMPONEN: 0.6,
    UTAMA: { BN: 'UMNO', PH: 'PKR', PN: 'PAS' },
    MATLAMAT: { lemah: { pangkat: 4 }, rampas: { pangkat: 8 }, singkir: { pangkat: 12 } }, LANGKAH: 3, SEBELUM: 3,
    TINDAK: { serang: { ap: 1, kuat: -6, risiko: 0.10 }, pikat: { ap: 2, kuat: -10, risiko: 0.20 }, masuk: { ap: 2, kuat: -8, risiko: 0.15, undi: 2 } },
    BONGKAR: { hub: -15, rep: -4, maaf: { hub: 7, rep: -3 }, nafi: { percaya: 0.55, hub: -10, rep: -3 }, teruskan: { akar: 4, hub: -25 } },
    LEMAH: { hub: -4 }, RAMPAS: { hub: -10, kerusi: 0.06 },
    UNDI: { utama: 8, kecil: 5, rakan: 4, asas: 0.35, janji: 0.35, ambang: 2 / 3 }, JANJI: { ap: 1, maks: 2 },
    GANTI: { ap: 2 }, BEBAS: { ap: 2, peluang: 0.6, maks: 4 },
    JAYA: { hub: -12, pop: -5, campuran: -4, balas: 0.4, tigaPenjuru: -3, hilang: 0.7 }, GAGAL: { hub: -15, rep: -3 }, BUBAR: 0.5
  };

  function hub(p) { return clamp(Number(PR().getPRU(p).hubunganGabungan) || 50, 0, 100); }
  function gab(p) { var K = KP(); if (!p || p.tamat || p.parti === 'PSENDIRI' || !K) { return null; } var T = modul('MyPolitikTukarGabungan', 'tukar-gabungan.js'), g = K.gabunganParti(p.parti); return g && !(T && T.kini(p)) ? g : null; }
  function kunci(p) { var k = p.kerusiNasional; return k ? k.tahun + '-' + k.bulan : ''; }
  function rekod(p) { var x = p && p.jr; return x && kunci(p) && x.kunci === kunci(p) ? salin(x) : null; }
  function pangkat(p) { var J = modul('MyPolitikJawatan', 'jawatan.js'); return PR().adalahPresiden(p) ? 12 : J ? Number(J.pangkatTertinggi(p)) || 0 : 0; }
  /** Rakan luar (Rundingan Pasca PRU) tidak dikira sebagai parti komponen. */
  function rakanDalam(p) { var k = p.kerusiNasional, z = null; if (Array.isArray(k.gabungan) && k.gabungan.length) { try { z = TK().peta(p); } catch (e) { z = null; } } return Math.max(0, z ? z.ka.rakan : k.rakan); }
  /** Parti komponen lain: [{ kod, n (kerusi anggaran), kuat, hub }]. */
  function rakan(p) {
    var g = gab(p), k = p && p.kerusiNasional; if (!g || !k) { return []; } var B = CONFIG.BAHAGIAN[g], l = Object.keys(B).filter(function (z) { return z !== p.parti; }), x = rekod(p), t = l.reduce(function (a, z) { return a + B[z]; }, 0), ada = Math.round((x && x.hasil === 'singkir' ? rakanDalam(p) + (x.nKeluar || 0) : rakanDalam(p)) * CONFIG.KOMPONEN), r = S().rngBerbenih(String(p.id) + '|jr|' + kunci(p)), h0 = hub(p);
    return l.map(function (z) { var asas = Math.round(30 + 35 * Math.sqrt(B[z] / 43) + r() * 12), hb = clamp(Math.round(h0 + (r() - 0.5) * 24), 0, 100); return { kod: z, n: Math.round(ada * B[z] / t), kuat0: asas, kuat: clamp(asas + (x && x.kuat && x.kuat[z] || 0), 5, 100), hub: hb, keluar: !!(x && x.hasil === 'singkir' && x.sasaran === z) }; });
  }
  function satu(p, kod) { return rakan(p).filter(function (z) { return z.kod === kod; })[0] || null; }
  function sebabMula(p, m) {
    var M = CONFIG.MATLAMAT[m]; if (!gab(p)) { return 'Hanya untuk parti dalam BN, PH atau PN.'; } if (!p.kerusiNasional) { return 'Dibuka selepas pilihan raya umum pertama.'; } if (rekod(p)) { return 'Satu sasaran sahaja setiap penggal.'; }
    var pr = PR().getPRU(p); if (pr.aktif || pr.tahunPRU * 12 + pr.bulanPRU - idx(p) <= CONFIG.SEBELUM) { return 'Terlalu dekat dengan pilihan raya.'; } if (!M) { return ''; }
    return pangkat(p) >= M.pangkat ? '' : m === 'lemah' ? 'Perlu jawatan Bahagian ke atas.' : m === 'rampas' ? 'Perlu jawatan Majlis Tertinggi.' : 'Hanya Presiden parti.';
  }
  function simpan(x, kes, nama, patch, main) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ jr: x }, patch || {}), log: nama ? { tindakan: 'jatuh_rakan', nama: nama, peringkat: 'pusat' } : undefined }); }
  function pruHub(p, n) { var pr = salin(PR().getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + n, 0, 100); return pr; }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : r.ralat }; }

  function mula(kod, m) {
    var p = S().loadPlayer(), e = CONFIG.MATLAMAT[m] ? sebabMula(p, m) : 'Pilihan tidak sah.'; if (e) { return gagal(e); } if (!satu(p, kod)) { return gagal('Pilihan tidak sah.'); }
    var h = simpan({ kunci: kunci(p), sasaran: kod, matlamat: m, fasa: 'kempen', n: 0, langkah: [], risiko: 0, akhir: 0, kuat: {}, undi: 0, janji: [] }, {}, 'Kempen senyap bermula'); return h.ok ? { ok: true, mesej: 'Kempen senyap bermula. Tiga langkah, satu sebulan.' } : gagal(h);
  }
  function semakLangkah(p, a) { var x = rekod(p), C = CONFIG.TINDAK[a]; if (!x || x.fasa !== 'kempen' || !C) { return 'Tiada kempen.'; } if (x.akhir === idx(p)) { return 'Satu langkah sahaja setiap bulan.'; } return (Number(p.ap) || 0) < C.ap ? 'AP tidak mencukupi.' : ''; }
  function langkah(a, o) {
    var p = S().loadPlayer(), e = semakLangkah(p, a), r = rng(o); if (e) { return gagal(e); } var x = rekod(p), C = CONFIG.TINDAK[a], B = CONFIG.BONGKAR, kantoi = r() < C.risiko; x.n++; x.langkah.push(a); x.akhir = idx(p); x.risiko = Math.round((1 - (1 - x.risiko) * (1 - C.risiko)) * 100) / 100; x.kuat[x.sasaran] = (x.kuat[x.sasaran] || 0) + C.kuat; x.undi += C.undi || 0;
    if (kantoi) { x.fasa = 'bongkar'; var h = simpan(x, { ap: -C.ap, reputasi: B.rep }, 'Kempen senyap terbongkar', { pru: pruHub(p, B.hub) }, true); return h.ok ? { ok: true, bongkar: true, mesej: 'Kempen anda terbongkar! Hubungan gabungan ' + B.hub + ', Reputasi ' + B.rep + '.' } : gagal(h); }
    h = simpan(x, { ap: -C.ap }, 'Kempen senyap: langkah ' + x.n, {}, true); if (!h.ok) { return gagal(h); } return x.n >= CONFIG.LANGKAH ? selesai(o, 'Kekuatan mereka ' + C.kuat + '.') : { ok: true, mesej: 'Langkah ' + x.n + ' berjaya. Kekuatan mereka ' + C.kuat + '.' };
  }
  function jawab(v, o) {
    var p = S().loadPlayer(), x = rekod(p), B = CONFIG.BONGKAR, r = rng(o); if (!x || x.fasa !== 'bongkar' || ['maaf', 'nafi', 'teruskan'].indexOf(v) < 0) { return gagal('Pilihan tidak sah.'); } var kes = {}, hb = 0, m, terus = true;
    if (v === 'maaf') { hb = B.maaf.hub; kes.reputasi = B.maaf.rep; terus = false; m = 'Anda meminta maaf dan menghentikan kempen. Hubungan gabungan +' + hb + ', Reputasi ' + B.maaf.rep + '.'; }
    else if (v === 'nafi') { if (r() < B.nafi.percaya) { m = 'Orang ramai mempercayai penafian anda. Kempen diteruskan.'; } else { hb = B.nafi.hub; kes.reputasi = B.nafi.rep; terus = false; m = 'Tiada siapa percaya. Kempen dihentikan. Hubungan gabungan ' + hb + ', Reputasi ' + B.nafi.rep + '.'; } }
    else { hb = B.teruskan.hub; kes.kesetiaan = { akarUmbi: B.teruskan.akar }; m = 'Anda mengaku dan meneruskan kempen. Akar Umbi +' + B.teruskan.akar + ', Hubungan gabungan ' + hb + '.'; }
    x.fasa = terus ? 'kempen' : 'tamat'; if (!terus) { x.hasil = 'bongkar'; } var h = simpan(x, kes, 'Menjawab kempen yang terbongkar', { pru: pruHub(p, hb) }); if (!h.ok) { return gagal(h); } if (terus && x.n >= CONFIG.LANGKAH) { return selesai(o, m); } return { ok: true, terus: terus, mesej: m };
  }
  function henti() { var p = S().loadPlayer(), x = rekod(p); if (!x || x.fasa === 'tamat' || x.fasa === 'bongkar') { return gagal('Tiada kempen.'); } x.fasa = 'tamat'; x.hasil = x.n ? 'lemah' : 'batal'; var h = simpan(x, {}, 'Kempen senyap dihentikan'); return h.ok ? { ok: true, mesej: 'Kempen dihentikan. Tiada siapa tahu.' } : gagal(h); }
  function peluangRampas(p) { var x = rekod(p), z = x && satu(p, x.sasaran); return z ? clamp(Math.round((0.95 - z.kuat / 100) * 100) / 100, 0.2, 0.85) : 0; }
  function selesai(o, awal) {
    var p = S().loadPlayer(), x = rekod(p), r = rng(o), hb, m, h, ya = true; if (x.matlamat === 'singkir') { x.fasa = 'undi'; h = simpan(x, {}, null); return h.ok ? { ok: true, mesej: awal + ' Usul singkir boleh dibentang.' } : gagal(h); }
    x.fasa = 'tamat'; if (x.matlamat === 'lemah') { hb = CONFIG.LEMAH.hub; x.hasil = 'lemah'; m = 'Kempen selesai. Mereka akan hilang kerusi pada PRU akan datang.'; } else { ya = r() < peluangRampas(p); hb = CONFIG.RAMPAS.hub; x.hasil = ya ? 'rampas' : 'gagal'; m = ya ? 'Kuota kerusi mereka berpindah kepada parti anda.' : 'Gabungan menolak tuntutan kerusi anda.'; }
    h = simpan(x, {}, 'Kempen terhadap parti rakan: ' + x.hasil, { pru: pruHub(p, hb) }); return h.ok ? { ok: true, tamat: true, jaya: ya, mesej: awal + ' ' + m + ' Hubungan gabungan ' + hb + '.' } : gagal(h);
  }

  /* ---------- undian singkir ---------- */
  function undian(p) {
    var x = rekod(p); if (!x || x.fasa !== 'undi') { return null; } var U = CONFIG.UNDI, besar = CONFIG.UTAMA[gab(p)], l = rakan(p), t = l.filter(function (z) { return z.kod === x.sasaran; })[0], sendiri = p.parti === besar ? U.utama : U.kecil;
    var lain = l.filter(function (z) { return z.kod !== x.sasaran; }).map(function (z) { var j = x.janji.indexOf(z.kod) >= 0; return { kod: z.kod, undi: U.rakan, janji: j, peluang: clamp(Math.round((U.asas + (z.hub - 50) / 100 + (50 - t.kuat) / 100 + (j ? U.janji : 0)) * 100) / 100, 0.05, 0.95) }; }), jum = sendiri + U.rakan + lain.length * U.rakan, perlu = Math.ceil(jum * U.ambang - 1e-9);
    return { sendiri: sendiri, lain: lain, jumlah: jum, perlu: perlu, dijangka: Math.round(sendiri + lain.reduce(function (a, z) { return a + z.undi * z.peluang; }, 0)) };
  }
  /** Kerusi kerajaan sekarang dan selepas sasaran keluar. */
  function kira(p) { var x = rekod(p), k = p.kerusiNasional, z = x && satu(p, x.sasaran); if (!z) { return null; } var j = k.parti + k.rakan, n = Math.min(z.n, k.rakan); return { kerajaan: !!k.kerajaan, kini: j, n: n, selepas: j - n, majoriti: 112, hilang: !!k.kerajaan && j - n < 112 }; }
  function janji(kod) {
    var p = S().loadPlayer(), x = rekod(p), u = undian(p); if (!u || !u.lain.some(function (z) { return z.kod === kod && !z.janji; })) { return gagal('Pilihan tidak sah.'); } if ((Number(p.ap) || 0) < CONFIG.JANJI.ap) { return gagal('AP tidak mencukupi.'); }
    x.janji.push(kod); var h = simpan(x, { ap: -CONFIG.JANJI.ap }, 'Janji kerusi kepada rakan gabungan', {}, true); return h.ok ? { ok: true, mesej: 'Mereka gembira dengan janji 2 kerusi. Sokongan mereka naik.' } : gagal(h);
  }
  function calonGanti(p) {
    var k = p.kerusiNasional, z = null, l = []; try { z = Array.isArray(k.gabungan) && k.gabungan.length ? TK().peta(p) : null; l = z ? z.calon.filter(function (c) { return !c.dalam; }) : RG().calonDari(p, { tahun: k.tahun, bulan: k.bulan, parti: k.parti, rakan: k.rakan, bebas: k.bebas, pembangkang: k.pembangkang, kerajaan: false, dun: k.dun }, hub(p)); } catch (e) { l = []; }
    return l.filter(function (c) { return c.slot !== 'BEBAS' && c.n > 0; }).sort(function (a, b) { return b.kesediaan - a.kesediaan; })[0] || null;
  }
  function tambahRakan(p, slot, n, kod) { var k = salin(p.kerusiNasional); k.ubah = Object.assign({ PH: 0, PN: 0 }, k.ubah || {}); k.rakan += n; if (slot === 'BEBAS') { k.bebas -= n; } else { k.ubah[slot] = (k.ubah[slot] || 0) - n; } k.pembangkang = 222 - k.parti - k.rakan - k.bebas; if (kod) { k.gabungan = (k.gabungan || []).concat([kod]); k.pecahTetap = false; } return k; }
  /** cara: ganti (gabungan luar) | bebas. Sekali setiap satu. */
  function selamat(cara, o) {
    var p = S().loadPlayer(), x = rekod(p), r = rng(o), C = cara === 'ganti' ? CONFIG.GANTI : CONFIG.BEBAS; if (!x || x.fasa !== 'undi' || ['ganti', 'bebas'].indexOf(cara) < 0) { return gagal('Pilihan tidak sah.'); } x.cuba = x.cuba || {}; if (x.cuba[cara]) { return gagal('Sudah dicuba.'); } if ((Number(p.ap) || 0) < C.ap) { return gagal('AP tidak mencukupi.'); } if (!p.kerusiNasional.kerajaan) { return gagal('Hanya untuk parti kerajaan.'); }
    var c = cara === 'ganti' ? calonGanti(p) : null, n = cara === 'ganti' ? (c ? c.n : 0) : Math.min(Number(p.kerusiNasional.bebas) || 0, 1 + Math.floor(r() * C.maks)); if (!n) { return gagal('Tiada calon rakan.'); } x.cuba[cara] = true; var ya = r() < (cara === 'ganti' ? c.kesediaan / 100 : C.peluang);
    var h = simpan(x, { ap: -C.ap }, 'Mencari rakan ganti', ya ? { kerusiNasional: tambahRakan(p, cara === 'ganti' ? c.slot : 'BEBAS', n, c ? c.kod : null) } : {}, true); return h.ok ? { ok: true, jaya: ya, mesej: ya ? 'Sokongan tambahan: +' + n + ' kerusi.' : 'Mereka menolak tawaran anda.' } : gagal(h);
  }
  function bentang(o) {
    var p = S().loadPlayer(), x = rekod(p), u = undian(p), r = rng(o); if (!u) { return gagal('Tiada usul.'); } var dapat = u.sendiri; u.lain.forEach(function (z) { if (r() < z.peluang) { dapat += z.undi; } }); x.fasa = 'tamat'; x.kira = { dapat: dapat, jumlah: u.jumlah, perlu: u.perlu };
    var J = CONFIG.JAYA, G = CONFIG.GAGAL, h; if (dapat < u.perlu) { x.hasil = 'gagal'; h = simpan(x, { reputasi: G.rep }, 'Usul singkir gagal', { pru: pruHub(p, G.hub) }); return h.ok ? { ok: true, lulus: false, kira: x.kira, mesej: 'Usul gagal. Hubungan gabungan ' + G.hub + ', Reputasi ' + G.rep + '.' } : gagal(h); }
    var q = kira(p), k = salin(p.kerusiNasional), pr = pruHub(p, J.hub), adaMP = false; k.rakan -= q.n; k.bebas += q.n; k.pembangkang = 222 - k.parti - k.rakan - k.bebas; x.hasil = 'singkir'; x.nKeluar = q.n; x.bahagian = q.n / Math.max(1, k.rakan + q.n); x.balas = r() < J.balas ? 'lawan' : 'tanding'; var jatuh = q.hilang;
    if (jatuh) { k.kerajaan = false; if (pr.nasional) { pr.nasional = Object.assign({}, pr.nasional, { rakan: k.rakan, pembangkang: 222 - k.parti - k.rakan, status: 'PEMBANGKANG', bolehPM: false, peluangPM: 0, selesai: true, hasil: 'PEMBANGKANG' }); } [pr.status, pr.statusKedua].forEach(function (s) { if (s && s.jenis === 'MP') { s.kerajaan = false; adaMP = true; } }); }
    h = simpan(x, {}, 'Parti rakan disingkirkan daripada gabungan', { kerusiNasional: k, pru: pr }); if (!h.ok) { return gagal(h); } if (KB().laras) { KB().laras({ pop: J.pop }); } var bubar = false, ev = [];
    if (jatuh) { KB().lucutJawatan('Kerajaan hilang majoriti.'); if (r() < CONFIG.BUBAR) { bubar = true; var b = PR().isytihar('krisis', o); ev = b && b.peristiwa || []; } }
    return { ok: true, lulus: true, jatuh: jatuh, bubar: bubar, balas: x.balas, kira: x.kira, n: q.n, peristiwa: ev, mesej: 'Usul lulus. Parti itu keluar daripada gabungan.' };
  }

  /* ---------- kesan PRU berikutnya ---------- */
  /** { parti, rakan } selepas kesan kempen (dipanggil janaNasional sebelum kerusi baharu direkod). */
  function faktorNasional(p, parti, rk) {
    var x = p && rekod(p); if (!x || x.fasa !== 'tamat' || !gab(p) || !(rk > 0)) { return { parti: parti, rakan: rk }; } var z = satu(p, x.sasaran), bh = z ? CONFIG.KOMPONEN * z.n / Math.max(1, rakan(p).reduce(function (a, c) { return a + c.n; }, 0)) : 0, turun = Math.max(0, -(x.kuat[x.sasaran] || 0)) / 100, n = 0;
    if (x.hasil === 'singkir') { var jj = Math.min(parti, (x.janji || []).length); return { parti: parti - jj, rakan: Math.max(0, rk - Math.round(rk * bh * CONFIG.JAYA.hilang)) + jj }; } if (x.hasil === 'rampas') { n = Math.min(rk, Math.max(1, Math.round(parti * CONFIG.RAMPAS.kerusi))); return { parti: parti + n, rakan: rk - n }; }
    n = Math.min(rk, Math.round(rk * bh * turun)); return { parti: parti, rakan: rk - n };
  }
  /** Sokongan kempen pemain pada PRU berikutnya. */
  function bonusKempen(p, profil) { var x = p && rekod(p), n = 0; if (!x || !gab(p)) { return 0; } n += Math.min(4, x.undi || 0); if (x.hasil === 'singkir') { if (x.balas === 'tanding') { n += CONFIG.JAYA.tigaPenjuru; } if (profil === 'MIXED' || profil === 'URBAN') { n += CONFIG.JAYA.campuran; } } return n; }
  function keadaan(p) {
    var g = gab(p); if (!g) { return null; } var x = rekod(p), l = rakan(p);
    return { gab: g, rakan: l, x: x, sasaran: x ? l.filter(function (z) { return z.kod === x.sasaran; })[0] || null : null, mula: { lemah: sebabMula(p, 'lemah'), rampas: sebabMula(p, 'rampas'), singkir: sebabMula(p, 'singkir'), am: sebabMula(p) }, langkah: Object.keys(CONFIG.TINDAK).reduce(function (o, a) { o[a] = semakLangkah(p, a); return o; }, {}), undian: undian(p), kira: x && x.fasa === 'undi' ? kira(p) : null, rampas: x && x.matlamat === 'rampas' ? peluangRampas(p) : 0 };
  }
  function menunggu(p) { var x = rekod(p); return x && gab(p) && x.fasa === 'bongkar' ? 1 : 0; }
  return { CONFIG: CONFIG, keadaan: keadaan, rakan: rakan, mula: mula, langkah: langkah, jawab: jawab, henti: henti, undian: undian, kira: kira, janji: janji, selamat: selamat, bentang: bentang, faktorNasional: faktorNasional, bonusKempen: bonusKempen, menunggu: menunggu };
});
