/* ==========================================================================
   Nusa Politik — js/gabungan-sendiri.js   (v16.13, mockup v16-gabungan dipersetujui)
   Peringkat 2a parti sendiri: parti pemain ('PSENDIRI') menyertai BN, PH atau PN.
     1. Mohon (Kekuatan 40, 4 AP, RM 15,000): peluang ikut Kekuatan, pakatan lama, dasar, pertembungan dan Reputasi.
        Gabungan menawarkan kuota kerusi: terima (+8%) atau minta 2 kerusi lagi (-10%). Keputusan selepas 3 bulan.
     2. Ahli gabungan: kerusi pemain sentiasa dalam kuota; undi +8; status kerajaan dan lobi Kabinet ikut gabungan.
        Hubungan = p.pru.hubunganGabungan (meter sedia ada). Bawah 25 dua bulan berturut-turut: boleh disingkirkan.
     3. Tindakan: Majlis Tertinggi gabungan, tuntut kerusi (mini game js/runding.js, sumber 'ps'), keluar gabungan.
   Keadaan dalam p.partiSendiri: gp = permohonan { kod, q, n, i }, gab = keahlian { kod, i, kuota, mt, amaran },
     gabTunggu = idx, gabLarang = { kod: idx }.
   Kerusi nasional (p.kerusiNasional) ditukar perspektif apabila masuk / keluar supaya jumlah setiap blok kekal.
   ANDAIAN: semua angka ialah angka permainan. Kerusi parti pemain selain kerusi pemain sendiri ialah anggaran.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  root.MyPolitikGabunganSendiri = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PS() { return modul('MyPolitikPartiSendiri', 'parti-sendiri.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function RD() { return modul('MyPolitikRunding', 'runding.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    MIN: 40, AP: 4, MYR: 15000, BULAN: 3, ASAS: 40, TERIMA: 8, MINTA: -10, MINTA_KERUSI: 2, PAKATAN: 12, GAGAL: { kekuatan: -3, tunggu: 6 },
    MASUK: { kekuatan: 5, hubungan: 55, terima: 5 }, UNDI: 8, MT: { ap: 2, hubungan: 6 }, TUNTUT: { ap: 3 }, SUSUT: 1, TENTANG: 8, SINGKIR: { ambang: 25, peluang: 0.4, reputasi: -3 }, KELUAR: { reputasi: -5, kekuatan: -5, larang: 24 }, KUOTA_MAKS: 12,
    GAB: {
      BN: { nama: 'Barisan Nasional', warna: '#0B3B8C', kuota: 3, wakil: 'UMNO', dasar: [10, 2, 6, 0], tembung: [['UMNO', -8], null, null, null] },
      PH: { nama: 'Pakatan Harapan', warna: '#C8102E', kuota: 4, wakil: 'PKR', dasar: [-2, 10, 10, 8], tembung: [null, ['DAP', -4], ['PKR', -8], null] },
      PN: { nama: 'Perikatan Nasional', warna: '#0B6470', kuota: 3, wakil: 'PAS', dasar: [10, 4, -6, 6], tembung: [['PAS', -12], null, null, ['PAS', -4]] }
    }
  };
  function X(p) { return (p && p.partiSendiri) || {}; }
  /** Gabungan parti pemain sekarang: 'BN' | 'PH' | 'PN' | null. */
  function gab(p) { var g = p && p.parti === 'PSENDIRI' ? X(p).gab : null; return g && CONFIG.GAB[g.kod] ? g.kod : null; }
  /** Kod parti untuk logik yang bergantung pada gabungan (PSENDIRI dalam PH dilayan seperti PKR, dan seterusnya). */
  function wakilKod(p) { var g = gab(p); return g ? CONFIG.GAB[g].wakil : p && p.parti; }
  function hubungan(p) { var pr = p && p.pru, h = pr ? Number(pr.hubunganGabungan) : NaN; return isFinite(h) ? h : 50; }
  /** Gabungan dalam kerajaan persekutuan sekarang? null = belum diketahui (sebelum PRU pertama). */
  function kerajaan(p, g) {
    var A = modul('NusaPaparan', 'paparan.js'), k = A && A.kerusiGabungan ? A.kerusiGabungan(p) : null; if (!k) { return g !== 'PN'; }
    if (gab(p)) { return g === gab(p) ? k.kerajaanBN : k.kerajaanBN ? (p.kerusiNasional.gabungan || []).indexOf(g) >= 0 : !((p.kerusiNasional.gabungan || []).indexOf(g) >= 0); }
    return g === 'PN' ? k.PN > k.PH : k.PH >= k.PN;                                  // parti tanpa gabungan: slot PH = PH + BN
  }

  /* ---------- 1. permohonan ---------- */
  function kuotaTawaran(p, g, q) { return Math.min(CONFIG.KUOTA_MAKS, CONFIG.GAB[g].kuota + Math.max(0, Math.floor((PS().kekuatan(p) - CONFIG.MIN) / 15)) + (q === 'minta' ? CONFIG.MINTA_KERUSI : 0)); }
  /** { g, butir:[[label, nilai]], asas, peluang } ; q = 'terima' | 'minta' | null */
  function nilai(p, g, q) {
    var G = CONFIG.GAB[g], x = X(p), k = Math.round(PS().kekuatan(p)), a = x.a || 0, b = [['Kekuatan ' + k, Math.min(40, Math.round(16 + Math.max(0, k - CONFIG.MIN) * 0.6))]];
    if (x.pakatan && x.pakatan.jaya && x.pakatan.gab === g) { b.push(['Pakatan kerusi yang lalu', CONFIG.PAKATAN]); }
    if (G.dasar[a]) { b.push([G.dasar[a] > 0 ? 'Dasar parti sepadan' : 'Dasar parti kurang sepadan', G.dasar[a]]); }
    if (G.tembung[a]) { b.push(['Merebut pengundi ' + G.tembung[a][0], G.tembung[a][1]]); }
    var r = Math.round(((Number(p.reputasi) || 50) - 50) / 5); if (r) { b.push(['Reputasi', r]); }
    var j = b.reduce(function (t, z) { return t + z[1]; }, CONFIG.ASAS);
    return { g: g, butir: b, asas: CONFIG.ASAS, peluang: clamp(j + (q === 'terima' ? CONFIG.TERIMA : q === 'minta' ? CONFIG.MINTA : 0), 5, 95) };
  }
  function semakMohon(p, g) {
    var M = PS(), x = X(p), n = idx(p), pr = p && p.pru; if (!M.adalah(p)) { return 'Hanya untuk parti sendiri.'; }
    if (gab(p)) { return 'Parti anda sudah dalam gabungan.'; } if (x.gp) { return 'Permohonan sedang dinilai.'; }
    if (M.kekuatan(p) < CONFIG.MIN) { return 'Perlu Kekuatan ' + CONFIG.MIN + '.'; } if (x.gabTunggu && n < x.gabTunggu) { return 'Boleh memohon semula dalam ' + (x.gabTunggu - n) + ' bulan.'; }
    if (g && x.gabLarang && n < (x.gabLarang[g] || 0)) { return g + ' menutup pintu selama ' + (x.gabLarang[g] - n) + ' bulan lagi.'; }
    if (pr && pr.aktif) { return 'Pilihan raya sedang berlangsung.'; } if ((Number(p.ap) || 0) < CONFIG.AP) { return 'AP tidak mencukupi.'; } if ((Number(p.myr) || 0) < CONFIG.MYR) { return 'Dana tidak mencukupi.'; } return '';
  }
  function simpan(x, kes, log, patch, kira) { return S().applyEffects(kes || {}, { kiraTindakan: !!kira, pindahan: true, patch: Object.assign({ partiSendiri: x }, patch || {}), log: log ? { tindakan: log[0], nama: log[1], peringkat: 'pusat' } : undefined }); }
  function mohon(g, q) {
    var p = S().loadPlayer(); if (!CONFIG.GAB[g]) { return { ok: false, ralat: 'Pilih BN, PH atau PN.' }; } var e = semakMohon(p, g); if (e) { return { ok: false, ralat: e }; }
    if (q !== 'terima' && q !== 'minta') { return { ok: false, ralat: 'Jawab syarat kuota dahulu.' }; }
    var x = salin(X(p)); x.gp = { kod: g, q: q, n: kuotaTawaran(p, g, q), i: idx(p) };
    var r = simpan(x, { ap: -CONFIG.AP, myr: -CONFIG.MYR }, ['ps_gab_mohon', x.sk + ' memohon menyertai ' + CONFIG.GAB[g].nama], null, true);
    return r.ok ? { ok: true, mesej: CONFIG.GAB[g].nama + ' menilai permohonan parti anda. Keputusan dalam ' + CONFIG.BULAN + ' bulan.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- 2. kuota dan kerusi ---------- */
  function data() { var K = modul('MyPolitikKerusiParti', 'kerusi-parti.js'); return K && K.dataSegera ? K.dataSegera() : null; }
  /** Bahagian yang dibuka, disusun: kerusi pemain dahulu, kemudian kerusi yang dituntut, kemudian susunan dibuka. */
  function susunan(p) {
    var x = X(p), k = PS().kawasan(p), sen = k.parlimen && k.kuotaPL ? k.parlimen.kod : null, b = (x.bahagian || []).filter(function (z) { return z !== sen; }), t = (x.gab && x.gab.tuntut) || [];
    return (sen ? [sen] : []).concat(b.filter(function (z) { return t.indexOf(z) >= 0; }), b.filter(function (z) { return t.indexOf(z) < 0; }));
  }
  /** { had, kosong, kerusi:[{ kod, nama, anda }] } */
  function kuota(p) {
    var x = X(p), n = x.gab ? x.gab.kuota : 0, d = data(), sen = PS().kawasan(p).parlimen, l = susunan(p).slice(0, n);
    return { had: n, kosong: Math.max(0, n - l.length), kerusi: l.map(function (k) { return { kod: k, nama: d && d.parlimen[k] ? d.parlimen[k].nama : k, anda: !!(sen && sen.kod === k) }; }) };
  }
  /** Anggaran kerusi Parlimen yang dimenangi parti pemain (selain kerusi pemain) dalam PRU tahun / bulan itu. Deterministik. */
  function menangLain(p, pop, t, b) {
    var n = Math.max(0, kuota(p).kerusi.length - 1), r = S().rngBerbenih(String(p.id) + '|gab-kerusi|' + t + '|' + b), w = clamp(0.25 + ((Number(pop) || 45) - 45) * 0.012 + PS().kekuatan(p) / 250, 0.12, 0.8), j = 0;
    for (var i = 0; i < n; i++) { if (r() < w) { j++; } } return j;
  }
  /** Asingkan kerusi parti pemain daripada jumlah gabungan: { parti, rakan }. */
  function asing(p, parti, rakan, pop, t, b, adaMP) { var n = Math.min(parti, menangLain(p, pop, t, b) + (adaMP ? 1 : 0)); return { parti: n, rakan: rakan + parti - n }; }

  /** Tukar perspektif kerusi nasional apabila parti masuk (ke = 'BN'|'PH'|'PN') atau keluar (ke = null). Pulang patch { kerusiNasional, kerusiSejarah } atau {}. */
  function tukarBlok(p, ke) {
    var k = p.kerusiNasional, A = modul('NusaPaparan', 'paparan.js'); if (!k || typeof k.parti !== 'number' || !A || !A.kerusiGabungan) { return {}; }
    var v = A.kerusiGabungan(p), g0 = gab(p), sen = k.parti, n = { tahun: k.tahun, bulan: k.bulan, bebas: v.LAIN, ubah: { PH: 0, PN: 0 }, rakan: 0 }, du = v.dun;
    /* jumlah sebenar { pp: PH + BN dan rakan mereka, pn: PN } tanpa kerusi parti pemain */
    function nyata(z, s) {
      if (!g0) { return { pp: z.PH, pn: z.PN }; }
      if (g0 === 'PN') { return z.kerajaanBN && z.BN - s > z.PH + z.PN && (k.gabungan || []).indexOf('BN') >= 0 ? { pp: z.PH + Math.round((z.BN - s) * 0.35), pn: z.PN + Math.round((z.BN - s) * 0.65) } : { pp: z.PH + z.PN, pn: z.BN - s }; }
      return { pp: z.BN - s + z.PH, pn: z.PN };
    }
    function susun(z, s) {
      var a = nyata(z, s), h = Math.round(a.pp * 0.58);
      if (!ke) { return { blok: s, PH: a.pp, PN: a.pn }; } if (ke === 'PN') { return { blok: s + a.pn, PH: h, PN: a.pp - h }; } return { blok: s + a.pp, PH: 0, PN: a.pn };
    }
    var o = susun(v, sen); n.parti = sen; n.rakan = o.blok - sen; n.pecah = { PH: o.PH, PN: o.PN }; n.pembangkang = o.PH + o.PN; n.kerajaan = o.blok >= v.ambang;
    if (ke === 'BN' || ke === 'PH') { n.gabungan = [ke === 'BN' ? 'PH' : 'BN']; }
    if (du && k.dun) { var sd = g0 ? (PRU().semuaStatus(p).some(function (z) { return z.jenis === 'ADUN' && !(z.lain && !z.negeriSama); }) ? 1 : 0) : du.BN, od = susun(du, sd); n.dun = { jumlah: du.jumlah, kerajaan: od.blok, bebas: du.LAIN, negeri: k.dun.negeri, pecah: { PH: od.PH, PN: od.PN }, ubah: { PH: 0, PN: 0 }, pembangkang: od.PH + od.PN }; }
    return { kerusiNasional: n, kerusiSejarah: (p.kerusiSejarah || []).filter(function (z) { return !(z.tahun === k.tahun && z.bulan === k.bulan); }) };
  }
  /** pru baharu selepas status gabungan berubah (hubungan, status kerajaan wakil rakyat). */
  function pruBaharu(p, hub, kn) {
    var pr = salin(PRU().getPRU(p)); pr.hubunganGabungan = clamp(hub, 0, 100);
    [pr.status, pr.statusKedua].forEach(function (z) { if (!z) { return; } if (z.jenis === 'MP') { z.kerajaan = !!(kn && kn.kerajaan); } else if (kn && kn.dun && !(z.lain && !z.negeriSama)) { z.kerajaan = kn.dun.kerajaan >= Math.floor(kn.dun.jumlah / 2) + 1; } });
    return pr;
  }
  function tamatkan(p, x, kes, log, potong) {
    var g = x.gab.kod, t = tukarBlok(p, null); x.gabLarang = Object.assign({}, x.gabLarang); x.gabLarang[g] = idx(p) + CONFIG.KELUAR.larang; x.kekuatan = clamp(x.kekuatan + potong, 0, 100); x.gab = null; x.pakatan = null;
    var pr = pruBaharu(p, 50, null); [pr.status, pr.statusKedua].forEach(function (z) { if (z) { z.kerajaan = false; } });
    var r = simpan(x, kes, log, Object.assign(t, { pru: pr }), false); if (!r.ok) { return r; }
    var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.lucutJawatan) { K.lucutJawatan('Parti anda keluar daripada ' + CONFIG.GAB[g].nama + '.'); } return r;
  }

  /* ---------- 3. tindakan ahli gabungan ---------- */
  function semakMT(p) { var g = X(p).gab; if (!gab(p)) { return 'Parti anda bukan ahli gabungan.'; } if (g.mt === idx(p)) { return 'Sudah dibuat bulan ini.'; } return (Number(p.ap) || 0) < CONFIG.MT.ap ? 'AP tidak mencukupi.' : ''; }
  function mesyuarat() {
    var p = S().loadPlayer(), e = semakMT(p); if (e) { return { ok: false, ralat: e }; } var x = salin(X(p)), h = clamp(hubungan(p) + CONFIG.MT.hubungan, 0, 100), pr = salin(PRU().getPRU(p)); x.gab.mt = idx(p); pr.hubunganGabungan = h;
    var r = simpan(x, { ap: -CONFIG.MT.ap }, ['ps_gab_mt', 'Majlis Tertinggi ' + x.gab.kod], { pru: pr }, true); return r.ok ? { ok: true, mesej: 'Anda menghadiri Majlis Tertinggi ' + x.gab.kod + '. Hubungan kini ' + h + '.' } : { ok: false, ralat: r.ralat };
  }
  /** Kerusi seterusnya yang boleh dituntut: Bahagian dibuka tetapi di luar kuota. */
  function calonTuntut(p) { var n = X(p).gab ? X(p).gab.kuota : 0, d = data(), k = susunan(p)[n]; return k && d && d.parlimen[k] ? d.parlimen[k] : null; }
  function kunciTuntut(p) { var R = RD(); return 'ps:' + (R ? R.kunciPRU(p) : ''); }
  function semakTuntut(p) {
    if (!gab(p)) { return 'Parti anda bukan ahli gabungan.'; } var g = X(p).gab, pr = p.pru; if (p.rundingMini && p.rundingMini.aktif && p.rundingMini.aktif.sumber === 'ps') { return ''; }
    if (pr && pr.aktif) { return 'Pilihan raya sedang berlangsung.'; } if (g.kuota >= CONFIG.KUOTA_MAKS) { return 'Kuota maksimum dicapai.'; } if (g.tuntutK === kunciTuntut(p)) { return 'Sekali sahaja bagi setiap PRU.'; }
    if (!calonTuntut(p)) { return 'Buka lebih banyak Bahagian dahulu: kuota belum penuh.'; } return (Number(p.ap) || 0) < CONFIG.TUNTUT.ap ? 'AP tidak mencukupi.' : '';
  }
  /** Dipanggil oleh js/runding.js apabila mini game sumber 'ps' bermula / tamat. Pulang partiSendiri baharu. */
  function tandaTuntut(p) { var x = salin(X(p)); x.gab.tuntutK = kunciTuntut(p); return x; }
  function hasilTuntut(p, kod) { var x = salin(X(p)); if (x.gab) { x.gab.kuota = Math.min(CONFIG.KUOTA_MAKS, x.gab.kuota + 1); x.gab.tuntut = (x.gab.tuntut || []).concat([kod]); } return x; }
  function semakKeluar(p) { var pr = p && p.pru; return !gab(p) ? 'Parti anda bukan ahli gabungan.' : pr && pr.aktif ? 'Pilihan raya sedang berlangsung.' : pr && pr.nasional && !pr.nasional.selesai ? 'Selesaikan rundingan kerajaan dahulu.' : ''; }
  function keluar() {
    var p = S().loadPlayer(), e = semakKeluar(p); if (e) { return { ok: false, ralat: e }; } var x = salin(X(p)), g = x.gab.kod;
    var r = tamatkan(p, x, { reputasi: CONFIG.KELUAR.reputasi }, ['ps_gab_keluar', x.sk + ' keluar daripada ' + CONFIG.GAB[g].nama], CONFIG.KELUAR.kekuatan); return r.ok ? { ok: true, mesej: 'Parti anda keluar daripada ' + CONFIG.GAB[g].nama + '.' } : { ok: false, ralat: r.ralat };
  }
  /** Pemain menentang kerajaan gabungannya sendiri di Dewan. Pulang { pru, hubungan } untuk digabungkan dalam patch, atau null. */
  function tentang(p) { if (!gab(p)) { return null; } var pr = salin(PRU().getPRU(p)); pr.hubunganGabungan = clamp(hubungan(p) - CONFIG.TENTANG, 0, 100); return { pru: pr, nota: 'Hubungan ' + gab(p) + ' −' + CONFIG.TENTANG }; }

  /* ---------- 4. bulanan ---------- */
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], M = PS(); if (!M.adalah(p) || p.tamat) { return ev; } var x = salin(X(p)), n = idx(p), rng = function (g) { return o && o.rng ? o.rng : S().rngBerbenih(String(p.id) + '|gab|' + n + '|' + g); }, aktif = !!(p.pru && p.pru.aktif) || !!(p.pru && p.pru.nasional && !p.pru.nasional.selesai);
    if (x.gp && n >= x.gp.i + CONFIG.BULAN && !aktif) {
      var g = x.gp.kod, G = CONFIG.GAB[g], pel = nilai(p, g, x.gp.q).peluang, ok = rng('mohon')() * 100 < pel, q = x.gp;
      x.gp = null;
      if (ok) {
        x.gab = { kod: g, i: n, kuota: q.n, mt: 0, tuntut: [] }; x.kekuatan = clamp(x.kekuatan + CONFIG.MASUK.kekuatan, 0, 100); var t = tukarBlok(p, g), h = CONFIG.MASUK.hubungan + (q.q === 'terima' ? CONFIG.MASUK.terima : 0);
        simpan(x, {}, ['ps_gab_masuk', x.sk + ' menyertai ' + G.nama], Object.assign(t, { pru: pruBaharu(p, h, t.kerusiNasional || { kerajaan: false }) }));
        ev.push({ jenis: 'ps_gabungan', mesej: G.nama + ' menerima ' + x.sk + ' sebagai parti komponen! Kuota ' + q.n + ' kerusi Parlimen.' });
      } else {
        x.kekuatan = clamp(x.kekuatan + CONFIG.GAGAL.kekuatan, 0, 100); x.gabTunggu = n + CONFIG.GAGAL.tunggu; simpan(x, {}, ['ps_gab_tolak', G.nama + ' menolak ' + x.sk]);
        ev.push({ jenis: 'ps_gabungan', mesej: G.nama + ' menolak permohonan ' + x.sk + ' (peluang ' + pel + '%). Kekuatan ' + CONFIG.GAGAL.kekuatan + '. Cuba lagi selepas ' + CONFIG.GAGAL.tunggu + ' bulan.' });
      }
      return ev;
    }
    if (gab(p) && !aktif) {
      var g1 = x.gab.kod, hb = clamp(hubungan(p) - CONFIG.SUSUT, 0, 100), Z = CONFIG.SINGKIR;
      if (hb < Z.ambang && x.gab.amaran && rng('singkir')() < Z.peluang) {
        tamatkan(p, x, { reputasi: Z.reputasi }, ['ps_gab_singkir', CONFIG.GAB[g1].nama + ' menyingkirkan ' + x.sk], CONFIG.KELUAR.kekuatan); ev.push({ jenis: 'ps_gabungan', mesej: CONFIG.GAB[g1].nama + ' menyingkirkan ' + x.sk + ' kerana hubungan terlalu rendah. Parti anda kini bertanding sendiri.' }); return ev;
      }
      if (hb < Z.ambang && !x.gab.amaran) { ev.push({ jenis: 'ps_gabungan', mesej: 'Amaran ' + CONFIG.GAB[g1].nama + ': hubungan di bawah ' + Z.ambang + '. Hadiri Majlis Tertinggi gabungan atau parti anda boleh disingkirkan.' }); }
      x.gab.amaran = hb < Z.ambang; var pr = salin(PRU().getPRU(p)); pr.hubunganGabungan = hb; simpan(x, {}, null, { pru: pr });
    }
    return ev;
  }
  return { CONFIG: CONFIG, gab: gab, wakilKod: wakilKod, hubungan: hubungan, kerajaan: kerajaan, nilai: nilai, kuotaTawaran: kuotaTawaran, semakMohon: semakMohon, mohon: mohon, kuota: kuota, menangLain: menangLain, asing: asing, tukarBlok: tukarBlok, semakMT: semakMT, mesyuarat: mesyuarat, calonTuntut: calonTuntut, semakTuntut: semakTuntut, tandaTuntut: tandaTuntut, hasilTuntut: hasilTuntut, semakKeluar: semakKeluar, keluar: keluar, tentang: tentang, prosesBulan: prosesBulan };
});
