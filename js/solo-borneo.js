/* ==========================================================================
   Nusa Politik — js/solo-borneo.js   (v17.12, mesej pemain + mockup v17-solo-borneo dipersetujui)
   Parti GPS (PBB, SUPP, PRS, PDP) dan GRS (Gagasan, PBS, UPKO, LDP, PHRS, PCS) boleh keluar gabungan dan bergerak sendiri.
     1. Presiden: undian Majlis Tertinggi (> 50%). Parti yang memimpin gabungan (PBB, Gagasan) perlu undian kedua (60%).
     2. Kuota dan jawatan kerajaan hilang, kecuali parti itu cukup kerusi untuk memerintah sendiri.
     3. Strategi PRN: kubu / tambah / semua. Selepas PRN: sertai semula, sokong dari luar, atau pembangkang.
   Slot kerusi apabila bersendirian: BN = parti pemain; DUN: PH = gabungan lama, PN = lawan utama; Parlimen: PH = Kerajaan Perpaduan, PN = PN.
   gabungan-sendiri.js kodP memulangkan 'TGSOLO' supaya enjin sedia ada tidak memberi kuota, rundingan atau label gabungan.
   State: p.sb = { parti, solo, i, gab, dun:{ own, lama, lawan, lain }, mp, strategi, mod:'lawan'|'luar'|'perintah', pilih:i|0, undi:{ i, n }, penggal, tunggu, larang, prn:[...] }
   ANDAIAN: semua angka dan peristiwa ialah rekaan; bukan ramalan pendirian mana-mana parti sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSoloBorneo = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PAP() { return modul('NusaPaparan', 'paparan.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function rngB(p, k, o) { return (o && o.rng) || S().rngBerbenih(String(p.id) + '|solob|' + k + '|' + idx(p)); }
  var GPS = ['PBB', 'SUPP', 'PRS', 'PDP'], GRS = ['GAGASAN', 'PBS', 'UPKO', 'LDP', 'PHRS', 'PCS'];
  var CONFIG = {
    AP: 3, KEKAL: { ap: 2, hub: 6 }, SAH: 50, SAH2: 60, TUNGGU: 6, TUTUP: 6, REP: -3, AKAR: 5, GAGAL: -1, HUB: 30, LARI: 0.25, LUPUT: 2,
    HUJAH: { tempatan: { ikon: '📍', nama: 'Suara tempatan tidak didengar', n: 8 }, kuota: { ikon: '💺', nama: 'Kuota kerusi terlalu sedikit', n: 6 }, gagal: { ikon: '🔥', nama: 'Pemimpin gabungan gagal', n: 9, hub: -15 } },
    STRATEGI: { kubu: { ikon: '🏰', nama: 'Pertahankan kubu', undi: 4, myr: 0, tambah: 0, k: 0.85, e: 0 }, tambah: { ikon: '🌄', nama: 'Tambah pedalaman', undi: -1, myr: 60000, tambah: 9, k: 0.78, e: 0.35 }, semua: { ikon: '🌏', nama: 'Tanding di seluruh negeri', undi: -6, myr: 150000, tambah: 40, k: 0.68, e: 0.25 } },
    ASAS: -4, BUKA: 12, NEGERI: { GPS: { jumlah: 82, ambang: 42, mp: 31 }, GRS: { jumlah: 73, ambang: 37, mp: 25 } }, KONGSI: { GAGASAN: 0.5, PBS: 0.2, UPKO: 0.12, LDP: 0.05, PHRS: 0.05, PCS: 0.05 }, MP: { PBB: 13, SUPP: 3, PRS: 5, PDP: 2, GAGASAN: 3, PBS: 1, UPKO: 1, LDP: 0, PHRS: 0, PCS: 0 },
    LUAR: { akar: 4, ip: 20 }, LAWAN: { imej: 5 }
  };
  function gabungan(p) { var k = p && p.parti; return GPS.indexOf(k) >= 0 ? 'GPS' : GRS.indexOf(k) >= 0 ? 'GRS' : ''; }
  function solo(p) { var x = p && p.sb; return !!(x && x.solo && x.parti === p.parti && x.dun); }
  function ketua(p) { return p.parti === 'PBB' || p.parti === 'GAGASAN'; }
  function N(p) { return CONFIG.NEGERI[gabungan(p)]; }
  function ambil(p) { var x = p && p.sb; return x && x.parti === p.parti ? salin(x) : { parti: p && p.parti, solo: false }; }
  function memerintah(p) { return solo(p) && p.sb.dun.own >= N(p).ambang; }
  function pres(p) { var P = PR(); return !!(P && P.adalahPresiden && P.adalahPresiden(p)); }
  function baki(p) { var q = PR().getPRU(p); return (Number(q.tahunPRU) || 0) * 12 + (Number(q.bulanPRU) || 1) - idx(p); }
  function kunci(p) { var q = PR().getPRU(p); return q.tahunPRU + '-' + q.bulanPRU; }
  function hub(p) { var h = Number(PR().getPRU(p).hubunganGabungan); return Math.round(isFinite(h) ? h : 50); }
  function adun(p) { return PR().semuaStatus(p).some(function (z) { return z.jenis === 'ADUN' && !z.bebas; }); }
  function mpAda(p) { return PR().semuaStatus(p).some(function (z) { return z.jenis === 'MP' && !z.bebas; }); }
  function simpan(x, kes, nama, main, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ sb: x }, patch || {}), log: nama ? { tindakan: 'solo_borneo', nama: nama, peringkat: 'pusat' } : undefined }); }

  /* ---------- kerusi ---------- */
  /** Pecahan kerusi DUN jika parti keluar sekarang. */
  function kiraDun(p) {
    var n = N(p), own, tot, lawan;
    if (gabungan(p) === 'GPS') { var W = modul('MyPolitikSarawak', 'sarawak.js'), k = W.kerusiPremier(Object.assign({}, p, { sb: null })); tot = k.gabungan; own = k.parti; lawan = Math.round((n.jumlah - tot) * 0.6); }
    else { var B = modul('MyPolitikSabah', 'sabah.js'), z = PR().getPRU(p).sabahPRN || B.CONFIG.PRN_2025; tot = z.GRS + z.UPKO; own = Math.round(tot * CONFIG.KONGSI[p.parti]); lawan = z.Warisan; }
    own = clamp(Math.max(own, adun(p) ? 1 : 0), 0, tot); return { own: own, lama: tot - own, lawan: lawan, lain: n.jumlah - tot - lawan };
  }
  function kerajaanLama(d, n) { return d.lama + (gabungan({ parti: n }) === 'GPS' ? d.lain : Math.floor(d.lain * 0.8)) >= CONFIG.NEGERI[gabungan({ parti: n })].ambang; }
  function kesan(p) { var d = kiraDun(p), n = N(p); return { dun: d, sebelum: d.own + d.lama, jumlah: n.jumlah, ambang: n.ambang, perintah: d.own >= n.ambang, jatuh: d.own < n.ambang && !kerajaanLama(d, p.parti), ketua: ketua(p) }; }
  /** DUN dalam bentuk dun.js / sarawak.js kerusiDewan. */
  function kerusiDUN(p) { var d = p.sb.dun, n = N(p); return { jumlah: n.jumlah, ambang: n.ambang, BN: d.own, PH: d.lama, PN: d.lawan, LAIN: d.lain, kerajaanBN: d.own >= n.ambang, tahun: p.tahun, bulan: p.bulan }; }
  /** Ubah anggaran kerusi (js/paparan.js anggarKerusi) daripada sudut gabungan kepada parti yang bersendirian. */
  function asing(p, o) {
    var x = p.sb, own = clamp(x.mp || 0, 0, o.parti), ph = o.rakan, r = { tahun: o.tahun, bulan: o.bulan, parti: own, rakan: 0, bebas: o.bebas + o.parti - own, pembangkang: o.rakan + o.pembangkang, kerajaan: false, pecah: { PH: ph, PN: o.pembangkang }, ubah: { PH: 0, PN: 0 } };
    if (o.tahunPL) { r.tahunPL = o.tahunPL; } r.dun = { jumlah: N(p).jumlah, kerajaan: x.dun.own, bebas: x.dun.lain, pembangkang: x.dun.lama + x.dun.lawan, negeri: gabungan(p) === 'GPS' ? 'Sarawak' : 'Sabah', pecah: { PH: x.dun.lama, PN: x.dun.lawan }, ubah: { PH: 0, PN: 0 } }; return r;
  }
  function label(p) { return { nama: p.parti === 'GAGASAN' ? 'Gagasan' : p.parti, pendek: p.parti === 'GAGASAN' ? 'Gagasan' : p.parti, warna: '#555B66' }; }
  function lawanLabel(p, dun) { return !dun ? { PH: { nama: 'Kerajaan Perpaduan', pendek: 'Perpaduan', warna: '#D7263D' }, PN: { nama: 'Perikatan Nasional', pendek: 'PN', warna: '#0B2A5B' } } : gabungan(p) === 'GPS' ? { PH: { nama: 'Gabungan Parti Sarawak', pendek: 'GPS', warna: '#C98A00' }, PN: { nama: 'Pembangkang lain', pendek: 'Lain', warna: '#7A4FD0' } } : { PH: { nama: 'Gabungan Rakyat Sabah', pendek: 'GRS', warna: '#1E5AA8' }, PN: { nama: 'Warisan', pendek: 'Warisan', warna: '#1E9E8A' } }; }

  /* ---------- keluar ---------- */
  function semakUmum(p) {
    if (!gabungan(p)) { return 'Tidak berkenaan.'; } if (p.tamat) { return 'Kerjaya sudah tamat.'; } if (!pres(p)) { return 'Hanya Presiden parti boleh buat ini.'; } var q = PR().getPRU(p), x = ambil(p), b = baki(p);
    if (q.aktif) { return 'Pilihan raya sedang berlangsung.'; } if (x.penggal === kunci(p)) { return 'Sekali setiap penggal.'; } if (x.tunggu && idx(p) < x.tunggu) { return 'Boleh dicuba semula dalam ' + (x.tunggu - idx(p)) + ' bulan.'; } return b >= 0 && b < CONFIG.TUTUP ? 'Ditutup 6 bulan sebelum pilihan raya.' : '';
  }
  function sokongan(p, hujah, dua) { var H = CONFIG.HUJAH[hujah] || { n: 0 }, k = p.kesetiaan || {}; return Math.round(clamp(46 + H.n + ((Number(p.reputasi) || 50) - 50) / 5 + ((Number(k.ajk) || 50) - 50) / 5 + (50 - hub(p)) / 5 + (dua ? ((Number(k.akarUmbi) || 50) - 50) / 6 + 6 : 0), 15, 88)); }
  function perluDua(p) { var x = ambil(p); return !!(ketua(p) && x.undi && idx(p) - x.undi.i <= 6); }
  function kekal() { var p = S().loadPlayer(), x = ambil(p), q, h; if (!gabungan(p) || solo(p) || !pres(p)) { return gagal('Hanya Presiden parti boleh buat ini.'); } if (x.kekalI === idx(p)) { return gagal('Sudah dibuat bulan ini.'); } if ((Number(p.ap) || 0) < CONFIG.KEKAL.ap) { return gagal('AP tidak mencukupi.'); } x.kekalI = idx(p); q = salin(PR().getPRU(p)); q.hubunganGabungan = clamp(hub(p) + CONFIG.KEKAL.hub, 0, 100); h = simpan(x, { ap: -CONFIG.KEKAL.ap }, 'Mengukuhkan kedudukan dalam ' + gabungan(p), true, { pru: q }); return h.ok ? { ok: true, mesej: 'Hubungan dengan ' + gabungan(p) + ' +' + CONFIG.KEKAL.hub + '.' } : gagal(h); }
  function undi(hujah, o) {
    var p = S().loadPlayer(), e = solo(p) ? 'Parti anda sudah bersendirian.' : semakUmum(p), H = CONFIG.HUJAH[hujah]; if (e) { return gagal(e); } if (!H) { return gagal('Pilih satu hujah.'); } if ((Number(p.ap) || 0) < CONFIG.AP) { return gagal('AP tidak mencukupi.'); }
    var x = ambil(p), r = rngB(p, 'undi', o), dua = perluDua(p), n = clamp(sokongan(p, hujah, dua) + Math.round((r() - 0.5) * 12), 5, 95), sah = dua ? CONFIG.SAH2 : CONFIG.SAH, lulus = n > sah, q = salin(PR().getPRU(p)); if (H.hub) { q.hubunganGabungan = clamp(hub(p) + H.hub, 0, 100); }
    if (!lulus) { x.undi = null; x.tunggu = idx(p) + CONFIG.TUNGGU; var h0 = simpan(x, { ap: -CONFIG.AP, reputasi: CONFIG.GAGAL }, 'Undian keluar gabungan gagal (' + n + '%)', true, { pru: q }); return h0.ok ? { ok: true, lulus: false, n: n, mesej: 'Usul keluar gabungan gagal: ' + n + '% sahaja. Reputasi ' + CONFIG.GAGAL + '.' } : gagal(h0); }
    if (ketua(p) && !dua) { x.undi = { i: idx(p), n: n }; var h1 = simpan(x, { ap: -CONFIG.AP }, 'Majlis Tertinggi bersetuju keluar gabungan (' + n + '%)', true, { pru: q }); return h1.ok ? { ok: true, lulus: true, lagi: true, n: n, mesej: 'Majlis Tertinggi bersetuju (' + n + '%). Perhimpunan khas perlu mengundi pula.' } : gagal(h1); }
    return keluar(p, x, n, q, r);
  }
  function kerajaanStatus(q, mp, dn) { [q.status, q.statusKedua].forEach(function (z) { if (z && !z.bebas) { z.kerajaan = z.jenis === 'MP' ? mp : dn; } }); }
  function keluar(p, x, n, q, r) {
    var d = kiraDun(p), g = gabungan(p), lari = d.own >= 3 && r() < CONFIG.LARI, k = kesan(p), kn = p.kerusiNasional; if (lari) { d.own -= 1; d.lama += 1; } var per = d.own >= N(p).ambang;
    x = { parti: p.parti, solo: true, i: idx(p), gab: g, dun: d, mp: Math.max(CONFIG.MP[p.parti] || 0, mpAda(p) ? 1 : 0), strategi: null, mod: per ? 'perintah' : 'lawan', pilih: 0, undi: null, penggal: kunci(p), tunggu: 0 }; q.hubunganGabungan = CONFIG.HUB; kerajaanStatus(q, false, per);
    var pt = { pru: q }, p2 = Object.assign({}, p, { sb: x }); if (kn && typeof kn.parti === 'number') { var v = PAP().kerusiGabungan(p); pt.kerusiNasional = asing(p2, { tahun: kn.tahun, bulan: kn.bulan, tahunPL: kn.tahunPL, parti: kn.parti, rakan: kn.rakan, bebas: kn.bebas, pembangkang: v ? v.PH + v.PN : kn.pembangkang }); }
    if (k.jatuh && !per) { pt.pru.jenisPBB = 'PRN'; var t = idx(p) + 2; pt.pru.tahunPRU = Math.floor((t - 1) / 12); pt.pru.bulanPRU = ((t - 1) % 12) + 1; x.jatuh = true; x.penggal = pt.pru.tahunPRU + '-' + pt.pru.bulanPRU; }
    var h = simpan(x, { ap: -CONFIG.AP, reputasi: CONFIG.REP, kesetiaan: { akarUmbi: CONFIG.AKAR } }, p.parti + ' keluar daripada ' + g, true, pt); if (!h.ok) { return gagal(h); }
    var K = KB(), rl = K.getKabinet(p); if (rl.hasGovernmentRole && !(per && /^(MENTERI_BESAR|EXCO_NEGERI)$/.test(rl.roleLevel)) && K.lucutJawatan) { K.lucutJawatan('Parti anda keluar gabungan.'); }
    return { ok: true, lulus: true, n: n, keluar: true, lari: lari, mesej: 'Parti anda kini bersendirian (' + n + '%).' + (per ? ' Parti anda memerintah negeri sendiri.' : x.jatuh ? ' Kerajaan negeri hilang majoriti. PRN dalam 2 bulan.' : '') + (lari ? ' Seorang wakil anda kekal bersama gabungan.' : '') };
  }

  /* ---------- PRN ---------- */
  function musimPRN(p) { var q = PR().getPRU(p); return q.jenisPBB !== 'PRU'; }
  function semakStrategi(p, id) { var C = CONFIG.STRATEGI[id], x = ambil(p), b = baki(p); return !solo(p) || !pres(p) ? 'Hanya Presiden parti boleh buat ini.' : !C ? 'Pilihan tidak sah.' : !musimPRN(p) ? 'Pilihan raya seterusnya ialah PRU.' : PR().getPRU(p).aktif ? 'Pilihan raya sedang berlangsung.' : b > CONFIG.BUKA ? 'Dibuka 12 bulan sebelum PRN.' : x.strategi ? 'Strategi sudah dipilih.' : C.myr && !(S().cukupDana ? S().cukupDana(p, C.myr) : p.myr >= C.myr) ? 'Dana tidak mencukupi.' : ''; }
  function pilihStrategi(id) { var p = S().loadPlayer(), e = semakStrategi(p, id), x = ambil(p); if (e) { return gagal(e); } x.strategi = id; var h = simpan(x, CONFIG.STRATEGI[id].myr ? { myr: -CONFIG.STRATEGI[id].myr } : {}, 'Strategi PRN: ' + CONFIG.STRATEGI[id].nama); return h.ok ? { ok: true, mesej: 'Strategi PRN ditetapkan: ' + CONFIG.STRATEGI[id].nama + '.' } : gagal(h); }
  /** Ofset undi kerusi pemain (js/tukar-gabungan.js ofset). */
  function ofset(p) { return solo(p) ? CONFIG.ASAS + (p.sb.strategi ? CONFIG.STRATEGI[p.sb.strategi].undi : 0) : 0; }
  function unjuran(p, id) { var C = CONFIG.STRATEGI[id], d = p.sb.dun; return { tanding: Math.min(N(p).jumlah, d.own + C.tambah), n: Math.round(d.own * C.k + Math.min(C.tambah, N(p).jumlah - d.own) * C.e) }; }
  /** js/pru.js selesaikan: kemas kini kerusi parti sebelum status kerajaan dikira. Mengubah p.sb (setempat) dan menyimpannya. */
  function pilihanRaya(p, pop, prn, menang, o) {
    if (!solo(p)) { return null; } var x = ambil(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|solobPR|' + idx(p)), g = ((Number(pop) || 45) - 45) * 0.012 + (r() - 0.5) * 0.16, n = N(p);
    if (prn) {
      var C = CONFIG.STRATEGI[x.strategi || 'kubu'], d = x.dun, a = Math.min(C.tambah, n.jumlah - d.own), own = clamp(Math.round(d.own * clamp(C.k + g, 0.2, 1) + a * clamp(C.e ? C.e + g : 0, 0, 0.9)), menang ? 1 : 0, n.jumlah), R = n.jumlah - own, L = Math.max(1, n.jumlah - d.own), lama = clamp(Math.round(R * clamp(d.lama / L + (r() - 0.5) * 0.12, 0.1, 0.85)), 0, R), lw = clamp(Math.round((R - lama) * clamp(d.lawan / Math.max(1, d.lawan + d.lain), 0.2, 0.9)), 0, R - lama);
      x.dun = { own: own, lama: lama, lawan: lw, lain: R - lama - lw }; x.mod = own >= n.ambang ? 'perintah' : 'lawan'; x.pilih = own >= n.ambang || own < 1 ? 0 : idx(p); x.strategi = null; x.jatuh = false; x.prn = (x.prn || []).concat([{ tahun: p.tahun, own: own }]).slice(-6);
    } else { var m = x.mp || 0; x.mp = clamp(Math.round(m * clamp(0.8 + g, 0.2, 1) + Math.min(8, n.mp - m) * clamp(0.1 + g, 0, 0.5)), menang ? 1 : 0, n.mp); }
    p.sb = x; S().applyEffects({}, { kiraTindakan: false, patch: { sb: x } }); return x;
  }
  function sabahPRN(p, z) { if (!solo(p) || !z || gabungan(p) !== 'GRS') { return z; } var d = p.sb.dun, bn = Math.min(6, d.lain); return Object.assign({}, z, { GRS: d.lama, Warisan: d.lawan, BN: bn, UPKO: 0, lain: d.lain - bn + d.own, SENDIRI: d.own, kerajaanGRS: d.own < 37 && d.lama >= d.lawan, kerajaanWarisan: d.own < 37 && d.lawan > d.lama }); }
  function pilihHaluan(id) {
    var p = S().loadPlayer(), x = ambil(p), kes = {}, pt = {}, m, q; if (!solo(p) || !pres(p) || !x.pilih) { return gagal('Tiada keputusan menunggu.'); } q = salin(PR().getPRU(p)); if (q.aktif) { return gagal('Tutup keputusan pilihan raya dahulu.'); }
    if (id === 'luar') { x.mod = 'luar'; x.pilih = 0; kes = { ip: CONFIG.LUAR.ip, kesetiaan: { akarUmbi: CONFIG.LUAR.akar } }; m = 'Anda menyokong kerajaan negeri dari luar. Projek kawasan diluluskan: Akar Umbi +' + CONFIG.LUAR.akar + '.'; }
    else if (id === 'lawan') { x.mod = 'lawan'; x.pilih = 0; if (p.media && typeof p.media === 'object') { pt.media = salin(p.media); pt.media.persepsi = clamp((Number(pt.media.persepsi) || 0) - CONFIG.LAWAN.imej, 0, 100); } m = 'Parti anda menjadi pembangkang yang tegas. Imej Awam +' + CONFIG.LAWAN.imej + '.'; }
    else if (id === 'sertai') { return sertai(p, x, q); } else { return gagal('Pilihan tidak sah.'); }
    var h = simpan(x, kes, 'Haluan selepas PRN: ' + ({ luar: 'sokong dari luar', lawan: 'pembangkang' })[id], false, pt); return h.ok ? { ok: true, mesej: m } : gagal(h);
  }
  /** Kembali ke gabungan lama (selepas PRN, atau melalui undian semula dengan sertaiSemula). */
  function sertai(p, x, q) {
    var g = gabungan(p), d = x.dun, dn = d.own + d.lama + Math.floor(d.lain / 2) >= N(p).ambang, kn = p.kerusiNasional, pt; q.hubunganGabungan = 45; kerajaanStatus(q, true, dn); if (g === 'GRS') { q.sabahPRN = Object.assign({}, q.sabahPRN || {}, { tahun: p.tahun, GRS: d.own + d.lama, Warisan: d.lawan, BN: Math.min(6, d.lain), UPKO: 0, lain: Math.max(0, d.lain - 6), kerajaanGRS: dn, kerajaanWarisan: !dn, kerajaanBN: dn }); delete q.sabahPRN.SENDIRI; } pt = { pru: q };
    var p2 = Object.assign({}, p, { sb: null, pru: q }); if (kn) { pt.kerusiNasional = PAP().anggarKerusi(p2, { tahun: kn.tahun, bulan: kn.bulan }); if (kn.tahunPL) { pt.kerusiNasional.tahunPL = kn.tahunPL; } }
    var h = simpan({ parti: p.parti, solo: false, penggal: kunci(p) }, {}, p.parti + ' menyertai semula ' + g, false, pt); if (!h.ok) { return gagal(h); } var K = KB(); if (dn && adun(p) && K.bukaLobi) { K.bukaLobi('DUN'); }
    return { ok: true, mesej: 'Parti anda kembali ke dalam ' + g + '.' + (dn && adun(p) ? ' Anda boleh melobi jawatan kabinet negeri.' : '') };
  }
  function semakPulang(p) { return !solo(p) ? 'Tidak berkenaan.' : ambil(p).pilih ? 'Pilih haluan selepas PRN dahulu.' : semakUmum(p) || ((Number(p.ap) || 0) < CONFIG.AP ? 'AP tidak mencukupi.' : ''); }
  function pulang() { var p = S().loadPlayer(), e = semakPulang(p); if (e) { return gagal(e); } var r = sertai(p, ambil(p), salin(PR().getPRU(p))); if (r.ok) { S().applyEffects({ ap: -CONFIG.AP, reputasi: CONFIG.GAGAL }, { kiraTindakan: true }); } return r; }
  function bubar() { var p = S().loadPlayer(), q = salin(PR().getPRU(p)), x = ambil(p); if (!memerintah(p) || !pres(p) || q.aktif) { return gagal('Hanya untuk parti yang memerintah negeri.'); } if (baki(p) <= 2 && musimPRN(p)) { return gagal('PRN sudah hampir.'); } var t = idx(p) + 2; q.jenisPBB = 'PRN'; q.tahunPRU = Math.floor((t - 1) / 12); q.bulanPRU = ((t - 1) % 12) + 1; x.penggal = q.tahunPRU + '-' + q.bulanPRU; var h = simpan(x, {}, 'DUN dibubarkan', false, { pru: q }); return h.ok ? { ok: true, mesej: 'DUN dibubarkan. PRN dalam 2 bulan.' } : gagal(h); }

  function prosesBulan() { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.sb) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat || !p.sb) { return { peristiwa: ev }; } if (p.sb.parti !== p.parti) { S().applyEffects({}, { kiraTindakan: false, patch: { sb: null } }); return { peristiwa: ev }; } if (!solo(p)) { return { peristiwa: ev }; } var x = ambil(p), i = idx(p);
    if (x.pilih && x.pilih === i - 1 && pres(p)) { ev.push({ jenis: 'solo_borneo', mesej: '👑 Parti anda memegang ' + x.dun.own + ' kerusi DUN. Pilih haluan di Tindakan › Parti.' }); }
    if (x.pilih && (i - x.pilih >= CONFIG.LUPUT + 1 || !pres(p))) { x.pilih = 0; x.mod = 'lawan'; simpan(x); } if (musimPRN(p) && baki(p) === CONFIG.BUKA && pres(p) && !x.strategi) { ev.push({ jenis: 'kabinet', mesej: '🎯 PRN dalam 12 bulan. Pilih strategi parti anda di Tindakan › Parti.' }); } return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, gabungan: gabungan, solo: solo, ketua: ketua, ambil: ambil, memerintah: memerintah, pres: pres, hub: hub, baki: baki, kesan: kesan, kerusiDUN: kerusiDUN, asing: asing, label: label, lawanLabel: lawanLabel, semakUmum: semakUmum, sokongan: sokongan, perluDua: perluDua, kekal: kekal, undi: undi, semakStrategi: semakStrategi, pilihStrategi: pilihStrategi, unjuran: unjuran, ofset: ofset, pilihanRaya: pilihanRaya, sabahPRN: sabahPRN, pilihHaluan: pilihHaluan, semakPulang: semakPulang, pulang: pulang, bubar: bubar, musimPRN: musimPRN, prosesBulan: prosesBulan };
});
