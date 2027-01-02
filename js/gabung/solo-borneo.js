/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/solo-borneo.js */
;/* ==========================================================================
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
/* js/dana-negeri.js */
;/* ==========================================================================
   Nusa Politik — js/dana-negeri.js   (v17.11, maklum balas baris 367, mockup v17-dana-negeri dipersetujui)
   Satu Dana Negeri: dana Pejabat MB / KM / Premier (js/kementerian.js) dan dana projek (js/prestasi.js) menjadi satu tabung.
     - Semasa pemain ketua kerajaan negeri, baki sebenar ialah p[pejabat].dana; p.prestasi.dana ialah salinannya. EXCO dan ADUN: p.prestasi.dana.
     - p.prestasi.satu: true = sudah digabung; 'lepas' = bekas ketua (pelantikan semula mengambil baki prestasi); tiada = simpanan lama, kedua-dua baki dicampur sekali.
     - Simpanan kecemasan (0 / 30 / 60 juta): projek, rundingan terus dan tindakan pejabat tidak boleh menyentuhnya; isu dan kejutan boleh.
     - Baki bawah 15 juta: satu keputusan (paling kerap setiap 6 bulan).
   State dalam p.prestasi: satu, rizab, krisis:{ i }|null, krisisI.
   ANDAIAN: semua angka ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikDanaNegeri = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PN() { return modul('MyPolitikPrestasi', 'prestasi.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function bulat(n) { return Math.round(n * 10) / 10; }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  var PEJABAT = ['mb', 'kmsj', 'sabahkm', 'premier'];
  var CONFIG = { RIZAB: [0, 30, 60], TENANG: 60, RENDAH: 15, JEDA: 6, LUPUT: 2, HAD: 300, KRISIS: { tangguh: { dana: 10, lewat: 2 }, pusat: { dana: 40, ap: 2, peluang: 0.6 }, cukai: { dana: 25, pop: -4 } } };

  /** Pejabat ketua kerajaan negeri yang aktif: { kunci, meter, api, m } atau null. m = salinan keadaan pejabat. */
  function pejabat(p) {
    var P = PN(), X = modul('MyPolitikExco', 'exco.js'); if (!P || !X || P.peranan(p) !== 'ketua') { return null; } var mp = X.meterPejabat(p), KM = modul('MyPolitikKementerian', 'kementerian.js'); if (!mp || !KM) { return null; }
    [['MyPolitikMBKM', 'mb-km.js'], ['MyPolitikSabahKM', 'sabah-km.js'], ['MyPolitikSarawakPremier', 'sarawak-premier.js']].forEach(function (z) { modul(z[0], z[1]); });
    var a = KM.senarai().filter(function (z) { return z.def.kunci === mp.kunci; })[0]; return a ? { kunci: mp.kunci, meter: mp.meter, api: a, had: a.def.dana.had, m: a.get(salin(p)) } : null;
  }
  /** js/prestasi.js getP: baki sebenar dimasukkan ke dalam x. */
  function baca(p, x) {
    var q = pejabat(p); if (!q) { if (x.satu === true) { x.satu = 'lepas'; } return x; }
    x.dana = x.satu === true ? q.m.dana : x.satu === 'lepas' ? x.dana : bulat(q.m.dana + x.dana); x.satu = true; return x;
  }
  /** js/prestasi.js simpan: tampalan pejabat supaya kedua-dua baki sama. */
  function tampal(x) { var p = S().loadPlayer(), q = pejabat(p), o = {}; if (q) { q.m.dana = x.dana; o[q.kunci] = q.m; } return o; }
  function hadDana(p) { var q = pejabat(p); return q ? q.had : CONFIG.HAD; }
  function rizab(p) { var x = p && p.prestasi; return x && CONFIG.RIZAB.indexOf(x.rizab) >= 0 ? x.rizab : 0; }
  /** Sebab belanja tidak dibenarkan ('' = boleh). */
  function sebab(p, dana, kos) { return dana < kos ? 'Dana Negeri tidak cukup.' : kos > 0 && dana - kos < rizab(p) ? 'Simpanan kecemasan tidak boleh digunakan.' : ''; }
  /** js/kementerian.js: takrif ini pejabat ketua negeri? */
  function untuk(kunci) { return PEJABAT.indexOf(kunci) >= 0; }
  function perlu(p) { return !!(p && !p.tamat && PN() && PN().peranan(p) === 'ketua' && !(p.prestasi && p.prestasi.satu === true)) || !!(p && p.prestasi && p.prestasi.satu === true && PN() && PN().peranan(p) !== 'ketua'); }
  function tulis(x, kes, nama, main) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ prestasi: x }, tampal(x)), log: nama ? { tindakan: 'dana_negeri', nama: nama, peringkat: 'negeri' } : undefined }); }
  /** Gabungkan dua baki (simpanan lama atau selepas dilantik). Selamat dipanggil berulang kali. */
  function selaras() { var p = S() && S().loadPlayer(); if (!perlu(p)) { return false; } var r = tulis(PN().getP(p)); return !!(r && r.ok); }

  function setRizab(n) { var p = S().loadPlayer(); n = Number(n); if (!pejabat(p)) { return gagal('Hanya untuk ketua kerajaan negeri.'); } if (CONFIG.RIZAB.indexOf(n) < 0) { return gagal('Pilihan tidak sah.'); } var x = PN().getP(p); x.rizab = n; var h = tulis(x, {}, 'Simpanan kecemasan: RM ' + n + ' juta'); return h.ok ? { ok: true, mesej: n ? 'RM ' + n + ' juta disimpan untuk kecemasan.' : 'Tiada simpanan kecemasan.' } : gagal(h); }
  function bolehTangguh(x) { return x.projek.filter(function (j) { return j.f === 'bina' && j.maju > 0; })[0] || null; }
  function jawab(id, o) {
    var p = S().loadPlayer(), C = CONFIG.KRISIS[id], x = pejabat(p) ? PN().getP(p) : null; if (!x || !x.krisis || !C) { return gagal('Tiada keputusan menunggu.'); } var kes = {}, m, ya = true;
    if (id === 'tangguh') { var j = bolehTangguh(x), z = j && PN().PROJEK.filter(function (q) { return q.id === j.id; })[0]; if (!z) { return gagal('Tiada projek dalam pembinaan.'); } j.maju = Math.max(0, j.maju - 100 / z.bulan * C.lewat); x.dana = bulat(x.dana + C.dana); m = 'Projek ditangguhkan 2 bulan. Dana Negeri +RM ' + C.dana + ' juta.'; }
    else if (id === 'pusat') { if ((Number(p.ap) || 0) < C.ap) { return gagal('AP tidak mencukupi.'); } kes.ap = -C.ap; ya = ((o && o.rng) || Math.random)() < C.peluang; if (ya) { x.dana = bulat(x.dana + C.dana); } m = ya ? 'Persekutuan bersetuju. Dana Negeri +RM ' + C.dana + ' juta.' : 'Persekutuan menolak permintaan anda.'; }
    else { x.dana = bulat(x.dana + C.dana); m = 'Cukai tanah dinaikkan. Dana Negeri +RM ' + C.dana + ' juta, Populariti ' + C.pop + '.'; }
    x.krisis = null; var h = tulis(x, kes, 'Dana hampir habis: ' + ({ tangguh: 'tangguh projek', pusat: 'minta bantuan Persekutuan', cukai: 'naikkan cukai tanah' })[id], !!kes.ap); if (!h.ok) { return gagal(h); }
    if (C.pop) { var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.laras) { K.laras({ pop: C.pop }); } } return { ok: true, lulus: ya, mesej: m };
  }
  function prosesBulan() {
    var ev = []; selaras(); var p = S() && S().loadPlayer(), q = p && !p.tamat ? pejabat(p) : null; if (!q || !p.prestasi) { return { peristiwa: ev }; } var x = PN().getP(p), i = idx(p), ubah = false, pt = tampal(x);
    if (rizab(p) >= CONFIG.TENANG && x.dana >= CONFIG.TENANG && typeof pt[q.kunci][q.meter] === 'number' && x.tenangI !== i) { pt[q.kunci][q.meter] = clamp(pt[q.kunci][q.meter] + 1, 0, 100); x.tenangI = i; ubah = true; }
    if (x.krisis && i - x.krisis.i >= CONFIG.LUPUT) { x.krisis = null; ubah = true; }
    if (!x.krisis && x.dana < CONFIG.RENDAH && i - (x.krisisI || 0) >= CONFIG.JEDA) { x.krisis = { i: i }; x.krisisI = i; ubah = true; ev.push({ jenis: 'dana_negeri', mesej: '⚠️ Dana Negeri tinggal RM ' + x.dana + ' juta. Buat keputusan di Tindakan › Kerajaan.' }); }
    if (ubah) { S().applyEffects({}, { kiraTindakan: false, patch: Object.assign({ prestasi: x }, pt) }); } return { peristiwa: ev };
  }
  function keadaan(p) {
    var P = PN(), r = P && P.peranan(p); if (r !== 'ketua' && r !== 'exco') { return null; } var x = P.getP(p), q = pejabat(p), g = q ? q.api.ringkasan(salin(p)) : null;
    return { ketua: !!q, dana: x.dana, had: hadDana(p), bulan: g ? g.danaBulan : 0, tahun: P.ringkasan(p).danaDepan, rizab: rizab(p), boleh: Math.max(0, bulat(x.dana - rizab(p))), projek: x.projek.length, krisis: !!(q && x.krisis), tangguh: !!bolehTangguh(x) };
  }
  return { CONFIG: CONFIG, pejabat: pejabat, baca: baca, tampal: tampal, hadDana: hadDana, rizab: rizab, sebab: sebab, untuk: untuk, perlu: perlu, selaras: selaras, setRizab: setRizab, jawab: jawab, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/prestasi.js */
;/* ==========================================================================
   Nusa Politik — js/prestasi.js   (v16.08, maklum balas baris 87, mockup v16-prestasi-negeri dipersetujui)
   Prestasi Negeri: lima petunjuk (KDNK, pengangguran, infrastruktur, perkhidmatan rakyat, alam sekitar) -> Indeks 0-100, kedudukan
   13 negeri, dan Projek Mega (cadang -> tender -> bina -> siap). EXCO mencadangkan projek portfolionya (peluang lulus ikut KPI);
   MB / Ketua Menteri / Premier terus lulus dan nampak semua projek; ADUN kerajaan melihat sahaja.
   Kesan indeks: KPI Portfolio sebulan (+2 / +1 / 0 / -2), undi parti dalam kempen kerusi DUN (+4 / +1 / 0 / -4), dana pembangunan
   setiap Januari (ikut kedudukan), peluang lobi EXCO (+10% / 0 / -10%).
   ANDAIAN: SEMUA angka negeri ialah rekaan dan dijana rawak bagi setiap watak (bukan data atau penilaian negeri sebenar).
   v17.11: dana (RM juta) ialah Dana Negeri tunggal, dikongsi dengan Pejabat MB / KM / Premier (js/dana-negeri.js).
   State: p.prestasi = { negeri, v:{kdnk,kerja,infra,khidmat,alam}, asas:{}, lalu:{}, sej:[], dana, tahunDana, lain:{negeri:{v,asas}},
     projek:[{id, f:'tender'|'bina', cara, tunggu, maju, audit, ev, evSudah, mula}], lulus:{tahun, n}, siap:{id: indeks bulan}, tolak: indeks bulan, baru:[id], idx }
   v16.23 (baris 103, mockup v16-projek-mega dipersetujui): ketua kerajaan negeri 3 projek serentak (v17.29, baris 432: 12 kelulusan setahun, dahulu 3); EXCO satu pada satu masa.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPrestasi = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function bulat(n, d) { var k = Math.pow(10, d); return Math.round(n * k) / k; }

  var NEGERI = ['Johor', 'Kedah', 'Kelantan', 'Melaka', 'Negeri Sembilan', 'Pahang', 'Perak', 'Perlis', 'Pulau Pinang', 'Sabah', 'Sarawak', 'Selangor', 'Terengganu'];
  /* skor(v) -> 0..100 untuk indeks; kerja (pengangguran) songsang: rendah lebih baik */
  var PETUNJUK = {
    kdnk: { ikon: '📈', nama: 'KDNK negeri', unit: '%', des: 1, min: -4, maks: 9, skor: function (v) { return (v + 2) * 10; } },
    kerja: { ikon: '👷', nama: 'Pengangguran', unit: '%', des: 1, min: 0.5, maks: 9, songsang: true, skor: function (v) { return 100 - v * 12; } },
    infra: { ikon: '🛣️', nama: 'Infrastruktur', unit: '', des: 0, min: 0, maks: 100, skor: function (v) { return v; } },
    khidmat: { ikon: '🏥', nama: 'Perkhidmatan rakyat', unit: '', des: 0, min: 0, maks: 100, skor: function (v) { return v; } },
    alam: { ikon: '🌳', nama: 'Alam sekitar', unit: '', des: 0, min: 0, maks: 100, skor: function (v) { return v; } }
  };
  var KUNCI = Object.keys(PETUNJUK);
  var CONFIG = {
    TAHAP: [{ min: 65, nama: 'Negeri cemerlang', kpi: 2, undi: 4, lobi: 0.10 }, { min: 50, nama: 'Negeri stabil', kpi: 1, undi: 1, lobi: 0 }, { min: 40, nama: 'Perlu perhatian', kpi: 0, undi: 0, lobi: 0 }, { min: 0, nama: 'Rakyat resah', kpi: -2, undi: -4, lobi: -0.10 }],
    DANA: { mula: 60, had: 300, ikut: [[4, 80], [9, 65], [13, 50]] }, AP: 3, AP_TOLAK: 1, ULANG: 60, HAD: { ketua: { serentak: 3, tahunan: 12 }, exco: { serentak: 1, tahunan: 0 } },   // tahunan 0 = tiada had
    LULUS: { asas: 0.35, kpi: 0.6, min: 0.35, maks: 0.95 },
    TENDER: { buka: { tunggu: 2, kpi: 3 }, terus: { kos: 0.15, audit: 0.35, risiko: 20, kpi: -8 } },
    SIAP: { ip: 20, akar: 5 }, PELUANG_EV: 0.75, SUSUT: { infra: -0.2, khidmat: -0.15, alam: -0.12 }, PULANG: 0.03
  };
  /* set = kumpulan portfolio (kunci KB.TINDAKAN_EXCO; portfolio Sabah dan Sarawak berkongsi kumpulan yang sama) */
  var PROJEK = [
    { id: 'lebuh', ikon: '🛣️', nama: 'Lebuh raya negeri', set: ['kerjaraya', 'tanah'], kos: 45, bulan: 10, kesan: { infra: 14, kdnk: 0.8, alam: -5 } },
    { id: 'banjir', ikon: '🌊', nama: 'Tebatan banjir sungai utama', set: ['kerjaraya', 'luarbandar', 'ktp'], kos: 26, bulan: 6, kesan: { alam: 10, infra: 5 } },
    { id: 'air', ikon: '🚰', nama: 'Loji rawatan air baharu', set: ['luarbandar', 'kerjaraya'], kos: 30, bulan: 7, kesan: { infra: 8, khidmat: 6 } },
    { id: 'rumah', ikon: '🏘️', nama: 'Perumahan rakyat 1,000 unit', set: ['ktp', 'kebajikan'], kos: 34, bulan: 8, kesan: { khidmat: 9, infra: 3, kerja: -0.2 } },
    { id: 'transit', ikon: '🚌', nama: 'Rangkaian bas elektrik', set: ['ktp', 'kerjaraya'], kos: 40, bulan: 9, kesan: { infra: 9, alam: 6 } },
    { id: 'hospital', ikon: '🏥', nama: 'Pusat kesihatan daerah', set: ['kebajikan'], kos: 38, bulan: 9, kesan: { khidmat: 15, kerja: -0.3 } },
    { id: 'jagaan', ikon: '👵', nama: 'Pusat jagaan warga emas', set: ['kebajikan'], kos: 20, bulan: 6, kesan: { khidmat: 10 } },
    { id: 'teknologi', ikon: '🏭', nama: 'Taman teknologi negeri', set: ['pelaburan', 'tanah'], kos: 52, bulan: 12, kesan: { kdnk: 1.5, kerja: -0.8, alam: -4 } },
    { id: 'logistik', ikon: '🚢', nama: 'Hab logistik negeri', set: ['pelaburan'], kos: 44, bulan: 10, kesan: { kdnk: 1.2, infra: 5, alam: -3 } },
    { id: 'agro', ikon: '🌾', nama: 'Zon agromakanan moden', set: ['luarbandar', 'pelaburan'], kos: 24, bulan: 7, kesan: { kdnk: 0.5, kerja: -0.3 } },
    { id: 'pelancongan', ikon: '🏖️', nama: 'Kawasan pelancongan warisan', set: ['pelancongan'], kos: 28, bulan: 7, kesan: { kdnk: 0.7, kerja: -0.4 } },
    { id: 'rimba', ikon: '🌳', nama: 'Taman rimba negeri', set: ['pelancongan', 'tanah'], kos: 18, bulan: 6, kesan: { alam: 14 } },
    { id: 'kemahiran', ikon: '🛠️', nama: 'Kampus kemahiran negeri', set: ['pendidikan', 'belia'], kos: 32, bulan: 8, kesan: { kerja: -0.7, khidmat: 5 } },
    { id: 'sekolah', ikon: '🏫', nama: 'Naik taraf 50 sekolah', set: ['pendidikan', 'agama'], kos: 26, bulan: 6, kesan: { khidmat: 10 } },
    { id: 'sukan', ikon: '🏟️', nama: 'Kompleks sukan belia', set: ['belia'], kos: 22, bulan: 6, kesan: { khidmat: 7, infra: 3 } },
    { id: 'islam', ikon: '🕌', nama: 'Kompleks Islam daerah', set: ['agama'], kos: 24, bulan: 7, kesan: { khidmat: 8, infra: 3 } },
    { id: 'aliran', ikon: '🚈', nama: 'Aliran ringan bandar', set: ['ktp', 'kerjaraya'], kos: 70, bulan: 14, kesan: { infra: 16, alam: 5, kdnk: 0.6 } },   // v16.44 (baris 147)
    { id: 'jambatan', ikon: '🌉', nama: 'Jambatan ikonik negeri', set: ['kerjaraya'], kos: 58, bulan: 12, kesan: { infra: 13, kdnk: 0.7 } },
    { id: 'universiti', ikon: '🎓', nama: 'Universiti negeri', set: ['pendidikan'], kos: 48, bulan: 12, kesan: { khidmat: 11, kerja: -0.5 } },
    { id: 'pintar', ikon: '🏙️', nama: 'Bandar pintar', set: ['ktp', 'pelaburan'], kos: 62, bulan: 13, kesan: { kdnk: 1.3, infra: 8, khidmat: 4 } },
    { id: 'penyelidikan', ikon: '🔬', nama: 'Pusat penyelidikan dan pembangunan', set: ['pelaburan', 'pendidikan'], kos: 46, bulan: 11, kesan: { kdnk: 1.1, kerja: -0.4 } },
    // v16.80 (baris 280)
    { id: 'pasar', ikon: '🏪', nama: 'Pasar moden setiap daerah', set: ['luarbandar', 'ktp'], kos: 25, bulan: 7, kesan: { khidmat: 5, kdnk: 0.4, kerja: -0.2 } },
    { id: 'sampah', ikon: '♻️', nama: 'Loji sisa kepada tenaga', set: ['ktp', 'tanah'], kos: 42, bulan: 10, kesan: { alam: 11, infra: 4 } },
    { id: 'jeti', ikon: '⛴️', nama: 'Jeti dan feri baharu', set: ['pelancongan', 'kerjaraya'], kos: 30, bulan: 8, kesan: { infra: 7, kdnk: 0.6 } },
    { id: 'internet', ikon: '📡', nama: 'Internet laju ke semua kampung', set: ['luarbandar', 'belia'], kos: 36, bulan: 9, kesan: { infra: 8, khidmat: 4, kerja: -0.2 } },
    { id: 'tahfiz', ikon: '📖', nama: 'Kampus tahfiz dan kemahiran', set: ['agama', 'pendidikan'], kos: 27, bulan: 8, kesan: { khidmat: 7, kerja: -0.4 } },
    { id: 'pemulihan', ikon: '🫂', nama: 'Pusat pemulihan dan perlindungan', set: ['kebajikan', 'belia'], kos: 23, bulan: 6, kesan: { khidmat: 9, kerja: -0.1 } }
  ];
  /* kesan kecil tindakan khas EXCO bulanan (KB.tindakanEXCO) pada petunjuk */
  var KESAN_TINDAKAN = { tanah: { alam: 1 }, ktp: { infra: 1.5 }, luarbandar: { infra: 1.5 }, kerjaraya: { infra: 2 }, agama: { khidmat: 1.5 }, pelaburan: { kdnk: 0.2 }, pelancongan: { kdnk: 0.2 }, belia: { kerja: -0.1 }, kebajikan: { khidmat: 2 }, pendidikan: { khidmat: 2 } };
  /* kejutan pembinaan: pilihan kedua ialah lalai jika tidak dijawab */
  var KEJUTAN = {
    kos: { nama: 'Kos bahan binaan naik', huraian: 'Kontraktor minta tambahan RM 6 juta.', pilihan: [{ id: 'bayar', nama: 'Bayar', kesan: { dana: -6 } }, { id: 'tolak', nama: 'Tolak', kesan: { lewat: 2 } }] },
    bantah: { nama: 'Penduduk membantah tapak projek', huraian: 'Beberapa keluarga perlu berpindah. Mereka berkumpul di pejabat daerah.', pilihan: [{ id: 'ubah', nama: 'Ubah pelan tapak', kesan: { lewat: 1, akar: 3 } }, { id: 'terus', nama: 'Teruskan', kesan: { akar: -4 } }] },
    selamat: { nama: 'Kemalangan di tapak pembinaan', huraian: 'Tiada yang terkorban, tetapi peraturan keselamatan dipersoalkan.', pilihan: [{ id: 'henti', nama: 'Henti kerja untuk siasatan', kesan: { lewat: 1, kpi: 2 } }, { id: 'terus', nama: 'Teruskan kerja', kesan: { kpi: -5 } }] }
  };

  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : (p.kabinet || {}); }
  function negeriSah(p) { var n = String((p && p.negeri) || '').toLowerCase(); if (p && KB() && KB().SW && KB().SW(p.parti)) { return 'Sarawak'; } return NEGERI.filter(function (x) { return x.toLowerCase() === n; })[0] || null; }
  /** 'ketua' (MB / KM / Premier) | 'exco' | 'adun' (ADUN kerajaan, lihat sahaja) | null */
  function peranan(p) {
    if (!p || p.tamat || !negeriSah(p)) { return null; } var k = kab(p);
    if (k.hasGovernmentRole && k.roleLevel === 'MENTERI_BESAR') { return 'ketua'; } if (k.hasGovernmentRole && k.roleLevel === 'EXCO_NEGERI') { return 'exco'; }
    var PR = modul('MyPolitikPRU', 'pru.js'), st = PR && PR.semuaStatus ? PR.semuaStatus(p) : []; return st.some(function (x) { return x.jenis === 'ADUN' && x.kerajaan; }) ? 'adun' : null;
  }
  function setPortfolio(p) { var K = KB(), id = K ? K.kepimpinanNegeri(p).portfolioId : '', d = id ? K.cariPortfolio(id) : null; return String((d && d.tindakan) || id || '').replace(/^exco_/, ''); }
  function indeks(v) { return KUNCI.reduce(function (a, k) { return a + clamp(PETUNJUK[k].skor(v[k]), 0, 100); }, 0) / KUNCI.length; }
  function tahap(n) { return CONFIG.TAHAP.filter(function (t) { return n >= t.min; })[0]; }
  function hadkan(v) { KUNCI.forEach(function (k) { v[k] = clamp(v[k], PETUNJUK[k].min, PETUNJUK[k].maks); }); return v; }
  function guna(v, f) { KUNCI.forEach(function (k) { if (f[k]) { v[k] += f[k]; } }); return hadkan(v); }

  function bina(p) {
    var n = negeriSah(p), r = S().rngBerbenih(String(p.id || p.nama || 'nusa') + '|prestasi|' + n), a = function (x, y) { return x + r() * (y - x); };
    var v = { kdnk: bulat(a(2.8, 4.4), 1), kerja: bulat(a(3.6, 4.8), 1), infra: Math.round(a(42, 56)), khidmat: Math.round(a(44, 57)), alam: Math.round(a(45, 60)) }, lain = {};
    NEGERI.forEach(function (x) { if (x !== n) { var q = bulat(a(38, 72), 1); lain[x] = { v: q, asas: q }; } });
    var i = indeks(v), sej = []; for (var k = 0; k < 12; k++) { sej.push(bulat(k === 11 ? i : i + a(-1.6, 1.2) - (11 - k) * 0.12, 1)); }
    return { negeri: n, v: v, asas: salin(v), lalu: salin(v), sej: sej, dana: CONFIG.DANA.mula, tahunDana: p.tahun, lain: lain, projek: [], lulus: { tahun: p.tahun, n: 0 }, siap: {}, tolak: 0, baru: [], idx: idx(p) };
  }
  /** Keadaan semasa (dijana jika belum ada atau pemain bertukar negeri); tidak disimpan di sini. */
  function DN() { return modul('MyPolitikDanaNegeri', 'dana-negeri.js'); }   // v17.11: satu Dana Negeri
  function getP(p) {
    var x = p && p.prestasi, dn = DN(); if (!(x && x.v && x.negeri === negeriSah(p))) { x = bina(p); return dn ? dn.baca(p, x) : x; } x = salin(x); if (dn) { x = dn.baca(p, x); }
    if (!Array.isArray(x.projek)) { x.projek = x.proj ? [x.proj] : []; } delete x.proj;                    // simpanan sebelum v16.23: satu projek
    x.baru = Array.isArray(x.baru) ? x.baru : x.baru ? [x.baru] : []; if (!x.lulus || x.lulus.tahun !== p.tahun) { x.lulus = { tahun: p.tahun, n: 0 }; }
    return x;
  }
  /** Ruang projek: { jalan, serentak, guna, tahunan (0 = tiada had tahunan), sebab } */
  function ruang(p, x) {
    var H = CONFIG.HAD[peranan(p)] || { serentak: 0, tahunan: 0 }, o = { jalan: x.projek.length, serentak: H.serentak, guna: x.lulus.n, tahunan: H.tahunan, kod: '' };
    o.kod = H.tahunan && x.lulus.n >= H.tahunan ? 'tahunan' : x.projek.length >= H.serentak ? 'serentak' : ''; return o;
  }
  function cariJalan(x, id, tapis) { return x.projek.filter(function (j) { return (!id || j.id === id) && tapis(j); })[0] || null; }
  function simpan(x, kesan, o) { return S().applyEffects(kesan || {}, Object.assign({ kiraTindakan: false, patch: Object.assign({ prestasi: x }, DN() ? DN().tampal(x) : {}) }, o || {})); }
  function senaraiNegeri(x) { return NEGERI.map(function (n) { return { negeri: n, nilai: n === x.negeri ? indeks(x.v) : x.lain[n].v, anda: n === x.negeri }; }).sort(function (a, b) { return b.nilai - a.nilai; }); }
  function kedudukan(x) { return senaraiNegeri(x).map(function (z) { return z.anda; }).indexOf(true) + 1; }
  function danaTahunan(x) { var k = kedudukan(x); return CONFIG.DANA.ikut.filter(function (z) { return k <= z[0]; })[0][1]; }
  function peluangLulus(p) { if (peranan(p) === 'ketua') { return 1; } var L = CONFIG.LULUS; return clamp(L.asas + L.kpi * (Number(kab(p).governanceRating) || 0) / 100, L.min, L.maks); }
  function cariProjek(id) { return PROJEK.filter(function (z) { return z.id === id; })[0] || null; }
  function projekUntuk(p) { var r = peranan(p), s = setPortfolio(p); return r === 'ketua' ? PROJEK.slice() : r === 'exco' ? (function (L) { return L.length ? L : PROJEK.slice(0, 4); })(PROJEK.filter(function (z) { return z.set.indexOf(s) >= 0; })) : []; }   // simpanan lama tanpa portfolioId: empat projek umum
  function semakCadang(p, x, z) {
    var r = peranan(p); if (r !== 'ketua' && r !== 'exco') { return 'Hanya EXCO dan ketua kerajaan negeri boleh mencadangkan projek.'; }
    var rg = ruang(p, x); if (rg.kod) { return rg.kod === 'tahunan' ? rg.tahunan + ' kelulusan tahun ini sudah digunakan.' : rg.serentak === 1 ? 'Satu projek pada satu masa.' : 'Tiga projek sedang berjalan. Tunggu satu siap.'; }
    if (x.projek.some(function (j) { return j.id === z.id; })) { return 'Projek ini sedang berjalan.'; } if (x.siap[z.id] && idx(p) - x.siap[z.id] < CONFIG.ULANG) { return 'Projek ini sudah siap.'; }
    if (x.tolak === idx(p)) { return 'Cadangan bulan ini sudah ditolak. Cuba bulan depan.'; }
    var sD = DN() ? DN().sebab(p, x.dana, z.kos) : ''; if (sD) { return sD; } if ((Number(p.ap) || 0) < CONFIG.AP) { return 'AP tidak mencukupi.'; } return '';
  }

  function cadang(id, o) {
    var p = S().loadPlayer(), x = p ? getP(p) : null, z = cariProjek(id); if (!z || projekUntuk(p).indexOf(z) < 0) { return { ok: false, ralat: 'Projek ini bukan dalam portfolio anda.' }; }
    var s = semakCadang(p, x, z); if (s) { return { ok: false, ralat: s }; }
    if (((o && o.rng) || Math.random)() >= peluangLulus(p)) {
      x.tolak = idx(p); var h0 = simpan(x, { ap: -CONFIG.AP_TOLAK }, { log: { tindakan: 'prestasi_tolak', nama: 'Cadangan projek ditolak: ' + z.nama, peringkat: 'ahli' } });
      return h0.ok ? { ok: true, lulus: false, mesej: 'Cadangan "' + z.nama + '" ditolak dalam Mesyuarat Kerajaan Negeri. Naikkan KPI dan cuba bulan depan.' } : { ok: false, ralat: h0.ralat };
    }
    x.dana = bulat(x.dana - z.kos, 1); x.baru = []; if (CONFIG.HAD[peranan(p)].tahunan) { x.lulus.n += 1; } x.projek.push({ id: id, f: 'tender', cara: null, tunggu: 0, maju: 0, audit: false, ev: null, evSudah: false, mula: idx(p) });
    var h = simpan(x, { ap: -CONFIG.AP }, { log: { tindakan: 'prestasi_cadang', nama: 'Projek diluluskan: ' + z.nama, peringkat: 'ahli' } });
    return h.ok ? { ok: true, lulus: true, mesej: 'Projek "' + z.nama + '" diluluskan. Pilih kaedah tender.' } : { ok: false, ralat: h.ralat };
  }
  function kosTerus(z) { return bulat(z.kos * CONFIG.TENDER.terus.kos, 1); }
  function pilihTender(cara, o) {
    var p = S().loadPlayer(), x = p ? getP(p) : null, j = x && cariJalan(x, o && o.projek, function (q) { return q.f === 'tender' && !q.cara; }), r = peranan(p); if (!j || (r !== 'exco' && r !== 'ketua')) { return { ok: false, ralat: 'Tiada tender menunggu.' }; }
    var z = cariProjek(j.id), T = CONFIG.TENDER;
    if (cara === 'buka') { j.cara = 'buka'; j.tunggu = T.buka.tunggu; }
    else if (cara === 'terus') { var k = kosTerus(z); var sT = DN() ? DN().sebab(p, x.dana, k) : ''; if (sT) { return { ok: false, ralat: sT }; } x.dana = bulat(x.dana - k, 1); j.cara = 'terus'; j.f = 'bina'; j.audit = ((o && o.rng) || Math.random)() < T.terus.audit; }
    else { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var h = simpan(x, {}, { log: { tindakan: 'prestasi_tender', nama: (cara === 'buka' ? 'Tender terbuka: ' : 'Rundingan terus: ') + z.nama, peringkat: 'ahli' } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    if (cara === 'buka') { KB().laras({ rating: T.buka.kpi }); }
    return { ok: true, mesej: cara === 'buka' ? 'Tender terbuka dibuka. KPI +' + T.buka.kpi + '.' : 'Kontraktor dilantik secara rundingan terus. Kerja bermula.' };
  }
  function terapKejutan(x, j, c) { var k = c.kesan, z = cariProjek(j.id); if (k.dana) { x.dana = Math.max(0, bulat(x.dana + k.dana, 1)); } if (k.lewat) { j.maju = Math.max(0, j.maju - 100 / z.bulan * k.lewat); } j.ev = null; j.evSudah = true; return { kes: k.akar ? { kesetiaan: { akarUmbi: k.akar } } : {}, kpi: k.kpi || 0 }; }
  function jawabKejutan(id, o) {
    var p = S().loadPlayer(), x = p ? getP(p) : null, j = x && cariJalan(x, o && o.projek, function (q) { return !!q.ev; }), r = peranan(p); if (!j || (r !== 'exco' && r !== 'ketua')) { return { ok: false, ralat: 'Tiada keputusan menunggu.' }; }
    var e = KEJUTAN[j.ev], c = e.pilihan.filter(function (q) { return q.id === id; })[0]; if (!c) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (c.kesan.dana && x.dana + c.kesan.dana < 0) { return { ok: false, ralat: 'Dana Negeri tidak cukup.' }; }
    var t = terapKejutan(x, j, c), h = simpan(x, t.kes, { log: { tindakan: 'prestasi_kejutan', nama: e.nama + ': ' + c.nama, peringkat: 'ahli' } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    if (t.kpi) { KB().laras({ rating: t.kpi }); } return { ok: true, mesej: e.nama + ': ' + c.nama + '.' };
  }
  /** Dipanggil oleh KB.tindakanEXCO selepas tindakan khas berjaya. Pulang teks kesan atau ''. */
  function selepasTindakan() {
    var p = S().loadPlayer(), f = p && peranan(p) ? KESAN_TINDAKAN[setPortfolio(p)] : null; if (!f) { return ''; }
    var x = getP(p); guna(x.v, f); x.sej[x.sej.length - 1] = bulat(indeks(x.v), 1); simpan(x); return teksKesan(f).join(' · ');
  }
  function teksKesan(f) { return KUNCI.filter(function (k) { return f[k]; }).map(function (k) { return PETUNJUK[k].nama + ' ' + (f[k] > 0 ? '+' : '-') + Math.abs(f[k]) + PETUNJUK[k].unit; }); }

  function prosesBulan(o) {
    var ev = [], p = S() && S().loadPlayer(), rp = p ? peranan(p) : null, rng = (o && o.rng) || Math.random; if (!p || p.tamat || !negeriSah(p) || (!rp && !(p.prestasi && p.prestasi.negeri === negeriSah(p)))) { return { peristiwa: ev }; }
    var x = getP(p), v = x.v, kes = {}, kpi = 0, urus = rp === 'exco' || rp === 'ketua', r2 = function (n) { return (rng() - 0.5) * 2 * n; }; if (x.idx === idx(p) && p.prestasi) { return { peristiwa: ev }; }
    x.idx = idx(p); x.lalu = salin(v); x.baru = [];
    v.kdnk += (x.asas.kdnk - v.kdnk) * CONFIG.PULANG + r2(0.12); v.kerja += (x.asas.kerja - v.kerja) * CONFIG.PULANG + r2(0.07);
    ['infra', 'khidmat', 'alam'].forEach(function (k) { v[k] += CONFIG.SUSUT[k] + r2(0.5); if (v[k] < x.asas[k] - 6) { v[k] += 0.3; } }); hadkan(v);
    Object.keys(x.lain).forEach(function (n) { var q = x.lain[n]; q.v = bulat(clamp(q.v + (q.asas - q.v) * 0.05 + r2(0.9), 20, 92), 1); });
    if (p.tahun > (x.tahunDana || 0)) { var d = danaTahunan(x); x.tahunDana = p.tahun; x.dana = Math.max(x.dana, Math.min(DN() ? DN().hadDana(p) : CONFIG.DANA.had, bulat(x.dana + d, 1))); if (urus) { ev.push({ jenis: 'prestasi', mesej: '🏗️ Bonus prestasi negeri ' + p.tahun + ': +RM ' + d + ' juta.' }); } }
    var risiko = 0, akar = function (n) { kes.kesetiaan = { akarUmbi: ((kes.kesetiaan && kes.kesetiaan.akarUmbi) || 0) + n }; };
    x.projek = x.projek.filter(function (j) {
      var z = cariProjek(j.id); if (!z) { return false; }
      if (j.ev) { var lalai = terapKejutan(x, j, KEJUTAN[j.ev].pilihan[1]); if (urus) { if (lalai.kes.kesetiaan) { akar(lalai.kes.kesetiaan.akarUmbi); } kpi += lalai.kpi; ev.push({ jenis: 'prestasi', mesej: '🏗️ Isu projek tidak dijawab: pegawai negeri membuat keputusan sendiri.' }); } }
      if (j.f === 'tender') { if (!j.cara) { if (idx(p) - j.mula >= 2) { j.cara = 'buka'; j.tunggu = CONFIG.TENDER.buka.tunggu; } } else if (--j.tunggu <= 0) { j.f = 'bina'; if (urus) { ev.push({ jenis: 'prestasi', mesej: '🏗️ Tender selesai: pembinaan ' + z.nama + ' bermula.' }); } } return true; }
      j.maju = Math.min(100, j.maju + 100 / z.bulan);
      if (j.audit && j.maju >= 60) { j.audit = false; if (urus) { kpi += CONFIG.TENDER.terus.kpi; if (modul('MyPolitikIntegriti', 'integriti.js')) { risiko += CONFIG.TENDER.terus.risiko; } ev.push({ jenis: 'prestasi_audit', mesej: '📑 Laporan audit mempersoalkan rundingan terus bagi projek ' + z.nama + '. KPI ' + CONFIG.TENDER.terus.kpi + ', Risiko SPRM +' + CONFIG.TENDER.terus.risiko + '.' }); } }
      if (!j.evSudah && j.maju >= 40 && j.maju < 85) { j.evSudah = true; if (rng() < CONFIG.PELUANG_EV) { var ke = Object.keys(KEJUTAN); j.ev = ke[Math.min(ke.length - 1, Math.floor(rng() * ke.length))]; if (urus) { ev.push({ jenis: 'prestasi', mesej: '⚠️ ' + KEJUTAN[j.ev].nama + ' (' + z.nama + '). Buat keputusan di tab Tindakan › Kerajaan.' }); } } }
      if (j.maju < 99.5 || j.ev) { return true; }
      guna(v, z.kesan); x.siap[z.id] = idx(p); x.baru.push(z.id);
      if (urus) {
        var sbn = function (n) { return S().ipSebenar && n ? S().ipSebenar(p, n) : n; }, ip0 = kes.ip || 0; kes.ip = ip0 + CONFIG.SIAP.ip; akar(CONFIG.SIAP.akar);
        ev.push({ jenis: 'prestasi_siap', mesej: '🎉 ' + z.nama + ' siap dan dirasmikan! IP +' + (sbn(kes.ip) - sbn(ip0)) + ', Akar umbi +' + CONFIG.SIAP.akar + '. ' + teksKesan(z.kesan).join(' · ') + '.' });
      }
      return false;
    });
    var i = indeks(v); x.sej = x.sej.concat([bulat(i, 1)]).slice(-12); if (urus) { kpi += tahap(i).kpi; }
    var logSiap = urus ? x.baru.map(function (id) { return { log: { tindakan: 'prestasi_siap', nama: 'Projek siap: ' + cariProjek(id).nama, peringkat: 'ahli' } }; }) : []; simpan(x, kes, logSiap[0]); logSiap.slice(1).forEach(function (o2) { S().applyEffects({}, Object.assign({ kiraTindakan: false }, o2)); });
    if (kpi) { KB().laras({ rating: kpi }); } if (risiko) { modul('MyPolitikIntegriti', 'integriti.js').tambahRisiko(risiko, 'Rundingan terus projek negeri'); }
    return { peristiwa: ev };
  }

  /** Undi kempen kerusi DUN (js/pru.js mulaKempen): hanya jika parti pemain dalam kerajaan negeri. */
  function bonusKempen(p, a) { if (!a || a.bebas || a.candidateType !== 'DUN' || !p.prestasi || !peranan(p) || p.prestasi.negeri !== negeriSah(p)) { return 0; } return tahap(indeks(p.prestasi.v)).undi; }
  /** Lobi portfolio EXCO (js/kabinet.js peluang). */
  function bonusLobi(p, def) { return def && def.tahap === 'EXCO_NEGERI' && p && p.prestasi && p.prestasi.v && p.prestasi.negeri === negeriSah(p) ? tahap(indeks(p.prestasi.v)).lobi : 0; }
  function perluKeputusan(p) { var r = peranan(p); return (r === 'exco' || r === 'ketua') && !!p.prestasi && getP(p).projek.some(function (j) { return !!j.ev || (j.f === 'tender' && !j.cara); }); }

  function ringkasan(p) {
    var r = peranan(p); if (!r) { return null; } var x = getP(p), i = indeks(x.v), t = tahap(i), lalu = x.sej.length > 1 ? x.sej[x.sej.length - 2] : i;
    return { peranan: r, negeri: x.negeri, indeks: Math.round(i), beza: bulat(i - lalu, 1), tahap: t, kedudukan: kedudukan(x), jadual: senaraiNegeri(x), sej: x.sej.slice(), dana: x.dana, danaDepan: danaTahunan(x), baru: x.baru.map(cariProjek).filter(Boolean), ruang: ruang(p, x),
      petunjuk: KUNCI.map(function (k) { var q = PETUNJUK[k], b = bulat(x.v[k] - x.lalu[k], q.des); return { kod: k, ikon: q.ikon, nama: q.nama, nilai: x.v[k].toFixed(q.des) + q.unit, skor: Math.round(clamp(q.skor(x.v[k]), 0, 100)), beza: b, baik: q.songsang ? b < 0 : b > 0, bezaTeks: Math.abs(b).toFixed(q.des) }; }),
      projek: x.projek.map(function (j) { var z = cariProjek(j.id); return { def: z, fasa: j.f, cara: j.cara, tunggu: j.tunggu, maju: Math.round(j.maju), baki: Math.max(1, Math.ceil((100 - j.maju) / (100 / z.bulan))), kejutan: j.ev ? Object.assign({ id: j.ev }, KEJUTAN[j.ev]) : null, kosTerus: kosTerus(z) }; }),
      peluang: Math.round(peluangLulus(p) * 100), cadangan: projekUntuk(p).filter(function (q) { return !x.projek.some(function (j) { return j.id === q.id; }); }).map(function (q) { var s = semakCadang(p, x, q); return { def: q, boleh: !s, sebab: s, bakiDana: bulat(x.dana - q.kos, 1) }; }).sort(function (a, b) { return (b.boleh ? 1 : 0) - (a.boleh ? 1 : 0); }) };
  }
  return { CONFIG: CONFIG, NEGERI: NEGERI, PETUNJUK: PETUNJUK, PROJEK: PROJEK, KEJUTAN: KEJUTAN, KESAN_TINDAKAN: KESAN_TINDAKAN, peranan: peranan, getP: getP, indeks: indeks, tahap: tahap, setPortfolio: setPortfolio, projekUntuk: projekUntuk, peluangLulus: peluangLulus, teksKesan: teksKesan,
    cadang: cadang, pilihTender: pilihTender, jawabKejutan: jawabKejutan, selepasTindakan: selepasTindakan, prosesBulan: prosesBulan, bonusKempen: bonusKempen, bonusLobi: bonusLobi, perluKeputusan: perluKeputusan, ringkasan: ringkasan };
});
/* js/prestasi-ui.js */
;/* ==========================================================================
   Nusa Politik — js/prestasi-ui.js   (v16.08)
   Kad 📊 Prestasi Negeri (tab Tindakan › Kerajaan): Ringkasan, Projek Mega, Kedudukan. Logik: js/prestasi.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var PN = W.MyPolitikPrestasi, D = W.document; if (!PN) { return; } var tab = 'r', BLN = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function cip(f) { return Object.keys(PN.PETUNJUK).filter(function (k) { return f[k]; }).map(function (k) { var q = PN.PETUNJUK[k], baik = q.songsang ? f[k] < 0 : f[k] > 0; return '<span class="' + (baik ? 'is-b' : 'is-t') + '"><span>' + q.nama + '</span> ' + tanda(f[k]) + q.unit + '</span>'; }).join(''); }
  function carta(r, p) {
    var s = r.sej, n = s.length, w = 400, h = 150, a = 30, b = 36, t = 14, bw = 22, lo = Math.min(35, Math.min.apply(null, s) - 3), hi = Math.max(70, Math.max.apply(null, s) + 3), px = function (i) { return a + (w - a - b) * i / Math.max(1, n - 1); }, py = function (v) { return t + (h - t - bw) * (1 - (v - lo) / (hi - lo)); }, bl = function (i) { return BLN[((p.bulan - 1 - (n - 1 - i)) % 12 + 12) % 12]; };
    return '<div class="pn-carta" data-pn-carta="' + esc(JSON.stringify({ s: s, x: s.map(function (_, i) { return px(i) / w; }), y: s.map(function (v) { return py(v) / h; }), b: s.map(function (_, i) { return bl(i); }) })) + '"><svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="Carta Indeks Prestasi Negeri">' +
      [40, 65].map(function (v) { return '<line x1="' + a + '" x2="' + (w - b) + '" y1="' + py(v) + '" y2="' + py(v) + '" class="pn-gr"' + (v === 65 ? ' stroke-dasharray="5 4"' : '') + '/><text x="' + (a - 6) + '" y="' + (py(v) + 4) + '" text-anchor="end">' + v + '</text>'; }).join('') + '<text x="' + (a + 4) + '" y="' + (py(65) - 5) + '">Sasaran bonus PRN</text>' +
      '<polyline class="pn-gl" points="' + s.map(function (v, i) { return px(i).toFixed(1) + ',' + py(v).toFixed(1); }).join(' ') + '"/><circle class="pn-tt" cx="' + px(n - 1) + '" cy="' + py(s[n - 1]) + '" r="5"/><text class="pn-nl" x="' + (px(n - 1) + 9) + '" y="' + (py(s[n - 1]) + 5) + '">' + Math.round(s[n - 1]) + '</text>' +
      [0, Math.floor((n - 1) / 2), n - 1].map(function (i) { return '<text x="' + px(i) + '" y="' + (h - 5) + '" text-anchor="middle">' + bl(i) + '</text>'; }).join('') + '</svg><div class="pn-tip" hidden data-i18n-skip></div></div>';
  }
  function ringkas(r, p) {
    var t = r.tahap, K = [['KPI Portfolio setiap bulan', tanda(t.kpi) || '0'], ['Undi parti anda pada PRN', tanda(t.undi) + '%'], ['Bonus Dana Negeri tahun depan', 'RM ' + r.danaDepan + ' juta'], ['Peluang lobi EXCO penggal depan', tanda(Math.round(t.lobi * 100)) + '%']]; if (r.peranan === 'adun') { K = K.slice(1, 2); }
    return '<div class="pn-atas"><div class="pn-ix"><span>Indeks</span><b data-i18n-skip>' + r.indeks + '</b><small data-i18n-skip>' + (r.beza >= 0 ? '▲ +' : '▼ −') + Math.abs(r.beza).toFixed(1) + '</small></div><div><b class="pn-th">' + t.nama + '</b><p class="note">Kedudukan ' + r.kedudukan + ' daripada 13 negeri.</p><p class="note">' + (r.indeks < 65 ? 'Capai 65 sebelum PRN untuk bonus undi.' : 'Kekalkan sehingga PRN.') + '</p></div></div>' +
      '<h3 class="pn-h">Lima petunjuk negeri</h3>' + r.petunjuk.map(function (q) { return '<div class="pn-i"><i aria-hidden="true">' + q.ikon + '</i><span class="pn-n">' + q.nama + '</span><b data-i18n-skip>' + q.nilai + (Number(q.bezaTeks) ? ' <small class="' + (q.baik ? 'is-up' : 'is-dn') + '">' + (q.beza > 0 ? '▲' : '▼') + ' ' + q.bezaTeks + '</small>' : '') + '</b><div class="pn-bar"><i class="' + (q.skor < 40 ? 'is-r' : q.skor < 60 ? 'is-y' : '') + '" style="width:' + q.skor + '%"></i></div></div>'; }).join('') +
      '<h3 class="pn-h">Indeks 12 bulan</h3>' + carta(r, p) + '<h3 class="pn-h">Kesan kepada anda</h3><div class="pn-ks">' + K.map(function (z) { return '<div><span>' + z[0] + '</span><b>' + z[1] + '</b></div>'; }).join('') + '</div>';
  }
  function satuProjek(j, urus) {
    var C = PN.CONFIG.TENDER, id = j.def.id, f = j.fasa === 'tender' ? 1 : 2, keadaan = f === 1 && !j.cara ? '<span>Kaedah tender belum dipilih</span>' : '<span>' + (f === 1 ? 'Tender dibuka: ' + j.tunggu + ' bulan lagi' : 'Bina') + '</span>' + (f === 2 ? ' · <span>lebih kurang ' + j.baki + ' bulan lagi</span>' : '') + ' · <span>' + (j.cara === 'terus' ? 'Rundingan terus' : 'Tender terbuka') + '</span>';
    var h = '<div class="pn-pr is-kini" data-projek="' + id + '"><div class="pn-kp"><h4>' + j.def.ikon + ' <span>' + esc(j.def.nama) + '</span></h4><b data-i18n-skip>' + j.maju + '%</b></div><div class="pn-pp"><i style="width:' + j.maju + '%"></i></div><p class="note">' + keadaan + '</p>';
    if (f === 1 && !j.cara && urus) { h += '<div class="pn-b2"><button type="button" class="btn" data-pn="tender:buka:' + id + '"><b>Tender terbuka</b><small>Lewat ' + C.buka.tunggu + ' bulan · KPI +' + C.buka.kpi + '</small></button><button type="button" class="btn" data-pn="tender:terus:' + id + '"><b>Rundingan terus</b><small>Mula segera · RM ' + j.kosTerus + ' juta lagi · risiko SPRM ' + Math.round(C.terus.audit * 100) + '%</small></button></div>'; }
    if (j.kejutan) { h += '<div class="pn-ev" role="alert"><b>⚠️ <span>' + j.kejutan.nama + '</span></b><p>' + j.kejutan.huraian + '</p>' + (urus ? '<div class="pn-b2">' + j.kejutan.pilihan.map(function (c) { var k = c.kesan, t = []; if (k.dana) { t.push('Dana negeri −RM ' + Math.abs(k.dana) + ' juta'); } if (k.lewat) { t.push('Projek lewat ' + k.lewat + ' bulan'); } if (k.akar) { t.push('Akar umbi ' + tanda(k.akar)); } if (k.kpi) { t.push('KPI ' + tanda(k.kpi)); } return '<button type="button" class="btn" data-pn="kejutan:' + c.id + ':' + id + '"><b>' + c.nama + '</b><small>' + t.map(function (q) { return '<span>' + q + '</span>'; }).join(' · ') + '</small></button>'; }).join('') + '</div>' : '') + '</div>'; }
    return h + '<div class="pn-cip">' + cip(j.def.kesan) + '</div></div>';
  }
  function satuCadang(c) {
    var z = c.def; return '<div class="pn-pr"><div class="pn-kp"><h4>' + z.ikon + ' <span>' + esc(z.nama) + '</span></h4><button type="button" class="btn btn--sm btn--gold" data-pn="cadang:' + z.id + '" aria-label="' + esc('Cadangkan') + ': ' + esc(z.nama) + '"' + (c.boleh ? '' : ' disabled') + '>Cadangkan</button></div><p class="note"><span>RM ' + z.kos + ' juta</span> · <span>' + z.bulan + ' bulan</span>' + (c.boleh ? ' · <span>baki dana selepas ini: RM ' + c.bakiDana + ' juta</span>' : '') + '</p><div class="pn-cip">' + cip(z.kesan) + '</div>' + (c.boleh ? '' : '<span class="pn-sb">' + c.sebab + '</span>') + '</div>';
  }
  var pilih = false;                                        // senarai cadangan dibuka semasa projek lain berjalan
  function projek(r, p) {
    var urus = r.peranan !== 'adun', g = r.ruang, ada = r.projek.length;
    var h = '<div class="pn-at"><div><small>Dana Negeri</small><b>RM ' + r.dana + ' juta</b></div>' + (g.tahunan ? '<div><small>Kelulusan ' + p.tahun + '</small><b class="pn-pip" data-i18n-skip>' + (g.tahunan > 4 ? '' : [0, 1, 2].map(function (i) { return '<i class="' + (i < g.guna ? 'is-on' : '') + '"></i>'; }).join('')) + '<span>' + g.guna + ' / ' + g.tahunan + '</span></b></div>' : '') + '</div><p class="note">Wang kerajaan negeri, bukan Dana anda. Tabung yang sama dengan Pejabat ketua kerajaan negeri.</p>';
    r.baru.forEach(function (z) { h += '<div class="pn-siap"><b>🎉 <span>' + esc(z.nama) + '</span> <span>sudah siap!</span></b><div class="pn-cip">' + cip(z.kesan) + '</div></div>'; });
    if (ada) { h += '<h3 class="pn-h">Sedang berjalan (' + ada + ')</h3>' + r.projek.map(function (j) { return satuProjek(j, urus); }).join(''); }
    if (!urus) { return h + (ada ? '' : '<p class="note">Tiada projek mega sedang berjalan.</p>') + '<p class="note">Sebagai ADUN kerajaan, anda boleh melihat sahaja. EXCO mencadangkan projek.</p>'; }
    if (g.kod === 'tahunan') { return h + '<div class="pn-kn"><b>🔒 <span>' + g.tahunan + ' kelulusan tahun ' + p.tahun + ' sudah digunakan.</span></b><span>Dibuka semula Januari ' + (Number(p.tahun) + 1) + ', bersama dana baharu negeri.</span></div>'; }
    if (g.kod) { return h + '<p class="note">' + (g.serentak === 1 ? 'Satu projek pada satu masa. Cadangan baharu dibuka selepas projek ini siap.' : 'Tiga projek sedang berjalan. Cadangan baharu dibuka selepas satu projek siap.') + '</p>'; }
    var nota = '<span>' + PN.CONFIG.AP + ' AP</span> · ' + (r.peranan === 'exco' ? '<span>Peluang diluluskan ± ' + r.peluang + '% (ikut KPI anda).</span>' : '<span>Anda ketua kerajaan negeri: projek terus lulus.</span>'), tajuk = 'Cadangkan projek';
    if (ada && !pilih) { return h + '<button type="button" class="pn-ks2" data-pn-pilih="1" aria-expanded="false"><b>+ <span>' + tajuk + '</span></b><small>' + nota + '</small></button>'; }
    var bo = r.cadangan.filter(function (c) { return c.boleh; }), tk = r.cadangan.filter(function (c) { return !c.boleh; });
    return h + '<div class="pn-kp" style="margin-top:14px"><h3 class="pn-h" style="margin:0">' + tajuk + '</h3>' + (ada ? '<button type="button" class="btn btn--sm btn--ghost" data-pn-pilih="0">Tutup</button>' : '') + '</div><p class="note">' + nota + '</p>' + (bo.length ? bo.map(satuCadang).join('') : '<p class="note">Tiada projek yang boleh dicadangkan sekarang.</p>') +
      (tk.length ? '<details class="pn-lagi"' + (bo.length ? '' : ' open') + '><summary>Belum boleh dicadangkan (' + tk.length + ')</summary>' + tk.map(satuCadang).join('') + '</details>' : '');
  }
  function jadual(r) { return '<p class="note">Dikira semula setiap bulan. Naik turun negeri lain disimulasi.</p><table class="pn-jd"><tbody>' + r.jadual.map(function (z, i) { return '<tr class="' + (z.anda ? 'is-anda' : '') + '"><td>' + (i + 1) + '</td><td><span data-i18n-skip>' + esc(z.negeri) + '</span>' + (z.anda ? ' <span class="badge">Anda</span>' : '') + '<i style="width:' + Math.round(z.nilai) + '%"></i></td><td data-i18n-skip>' + Math.round(z.nilai) + '</td></tr>'; }).join('') + '</tbody></table>'; }
  function kad(p) {
    try {
      var r = PN.ringkasan(p); if (!r) { return ''; } var T = [['r', 'Ringkasan'], ['p', 'Projek Mega'], ['k', 'Kedudukan']].concat(r.peranan === 'ketua' && W.NusaLegasiPM_UI ? [['g', 'Rekod']] : []), perlu = PN.perluKeputusan(p), t = perlu && !kad.lihat ? 'p' : tab;
      return '<section class="card pn-kad" id="kad-prestasi"><h2 class="card__title" style="margin:0 0 4px">📊 <span>Prestasi Negeri</span> <span data-i18n-skip>' + esc(r.negeri) + '</span></h2><div class="tn-seg" role="tablist" aria-label="Prestasi Negeri">' + T.map(function (x) { return '<button type="button" role="tab" class="tn-seg__b' + (x[0] === t ? ' is-on' : '') + '" aria-selected="' + (x[0] === t) + '" data-pn-tab="' + x[0] + '">' + x[1] + (x[0] === 'p' && perlu ? '<i>!</i>' : '') + '</button>'; }).join('') + '</div>' +
        (t === 'r' ? ringkas(r, p) : t === 'p' ? projek(r, p) : t === 'g' && W.NusaLegasiPM_UI ? W.NusaLegasiPM_UI.mb(p) : jadual(r)) + '<p class="note pn-nota">⚠️ Semua angka negeri ialah rekaan permainan, bukan data sebenar.</p></section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-pn],[data-pn-tab],[data-pn-pilih]') : null; if (!b || b.disabled) { return; } var tb = b.getAttribute('data-pn-tab');
    if (tb) { tab = tb; kad.lihat = true; if (U().render) { U().render(); } return; }
    if (b.hasAttribute('data-pn-pilih')) { pilih = b.getAttribute('data-pn-pilih') === '1'; tab = 'p'; if (U().render) { U().render(); } return; }
    var a = b.getAttribute('data-pn').split(':'), r = a[0] === 'cadang' ? PN.cadang(a[1]) : a[0] === 'tender' ? PN.pilihTender(a[1], { projek: a[2] }) : PN.jawabKejutan(a[1], { projek: a[2] }); tab = 'p'; if (a[0] === 'cadang' && r.ok) { pilih = false; } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok && r.lulus !== false ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
    if (a[0] === 'tender' && r.ok && W.NusaPentasDunia) { W.NusaPentasDunia.majlis('pecah', a[2]); }   // v16.63 (baris 196)
  });
  D.addEventListener('pointermove', function (ev) {
    var c = ev.target.closest ? ev.target.closest('[data-pn-carta]') : null; Array.prototype.forEach.call(D.querySelectorAll('.pn-tip'), function (x) { if (!c || !c.contains(x)) { x.hidden = true; } }); if (!c) { return; }
    var d = JSON.parse(c.getAttribute('data-pn-carta')), q = c.getBoundingClientRect(), f = (ev.clientX - q.left) / q.width, k = 0; d.x.forEach(function (x, i) { if (Math.abs(x - f) < Math.abs(d.x[k] - f)) { k = i; } }); var t = c.querySelector('.pn-tip'); t.hidden = false; t.textContent = d.b[k] + ': ' + d.s[k].toFixed(1); t.style.left = Math.max(40, Math.min(q.width - 40, d.x[k] * q.width)) + 'px'; t.style.top = d.y[k] * q.height + 'px';
  });
  var st = D.createElement('style');
  st.textContent = '.pn-kad .tn-seg{margin:6px 0 12px;flex-wrap:wrap}.pn-h{margin:16px 0 4px;font-size:.98rem}.pn-atas{display:flex;gap:14px;align-items:center}.pn-atas .note{margin:0}.pn-ix{flex:none;text-align:center;background:#FFE45C;color:#111;border:3px solid #15151B;border-radius:14px;padding:5px 14px}.pn-ix span,.pn-ix small{display:block;font-weight:700;font-size:.8rem}.pn-ix b{display:block;font-size:2.2rem;line-height:1.1;font-variant-numeric:tabular-nums}.pn-th{font-size:1.05rem}' +
    '.pn-i{display:grid;grid-template-columns:26px 1fr auto;gap:2px 8px;align-items:center;padding:7px 0;border-top:1.5px dashed var(--border-soft,#aaa)}.pn-i>i{font-style:normal;font-size:1.1rem;grid-row:span 2}.pn-n{font-weight:700;font-size:.92rem}.pn-i>b{font-variant-numeric:tabular-nums}.pn-i small{font-size:.8rem}.is-up{color:var(--ok,#0c6b48)}.is-dn{color:var(--danger,#b00020)}.pn-bar{grid-column:2/4;height:10px;border:2px solid var(--border,#111);border-radius:6px;background:var(--bg-elev-2,#eee7d0);overflow:hidden}.pn-bar i{display:block;height:100%;background:#1E8A5F}.pn-bar .is-r{background:#C8102E}.pn-bar .is-y{background:#E0A90E}' +
    '.pn-carta{position:relative}.pn-carta svg{display:block}.pn-carta text{font:600 11px var(--font-body);fill:var(--text-muted,#444)}.pn-carta .pn-nl{font-weight:800;font-size:14px;fill:var(--text,#111)}.pn-gr{stroke:var(--border-soft,#bbb)}.pn-gl{fill:none;stroke:var(--pn-garis,#C8102E);stroke-width:2.5;stroke-linejoin:round}.pn-tt{fill:var(--pn-garis,#C8102E);stroke:var(--bg-elev-1,#fff);stroke-width:2}html[data-skema="gelap"] .pn-carta{--pn-garis:#FF6B7E}html[data-skema="gelap"] .is-up{color:#5fdca3}html[data-skema="gelap"] .is-dn{color:#ff8f9c}.pn-tip{position:absolute;transform:translate(-50%,-130%);background:#111;color:#fff;border-radius:8px;padding:3px 9px;font-size:.8rem;font-weight:700;white-space:nowrap;pointer-events:none}' +
    '.pn-ks div{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-top:1.5px dashed var(--border-soft,#aaa);font-size:.9rem}.pn-ks b{text-align:right}.pn-pr{border:2.5px solid var(--border,#111);border-radius:12px;padding:10px 12px;margin-top:9px}.pn-pr h4{margin:0;font-size:1rem}.pn-cip{display:flex;flex-wrap:wrap;gap:5px;margin:7px 0 9px}.pn-cip>span{border:1.5px solid #15151B;border-radius:999px;padding:1px 9px;font-size:.8rem;font-weight:700;background:#fff;color:#111}.pn-cip .is-b{background:#d8f5e3}.pn-cip .is-t{background:#ffd9d9}' +
    '.pn-lg{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:9px 0}.pn-lg>span{border:2px solid #15151B;border-radius:8px;text-align:center;font-size:.78rem;font-weight:700;padding:3px 2px;background:#fff;color:#111}.pn-lg .is-s{background:#137A55;color:#fff}.pn-lg .is-a{background:#FFE45C}.pn-pp{height:18px;border:2.5px solid var(--border,#111);border-radius:9px;overflow:hidden;background:var(--bg-elev-2,#fff)}.pn-pp i{display:block;height:100%;background:repeating-linear-gradient(45deg,#FFC91F 0 9px,#E0A90E 9px 18px)}' +
    '.pn-ev{background:#15151B;color:#fff;border-radius:12px;padding:12px;margin:10px 0}.pn-ev p,.pn-ev>b{color:#fff!important}.pn-ev p{margin:4px 0 0;font-size:.88rem}.pn-b2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:9px}.pn-b2 .btn{display:block;text-align:left;white-space:normal;height:auto;padding:8px 10px;background:#fff;color:#111;line-height:1.3}.pn-b2 b,.pn-b2 small{display:block}.pn-b2 small{font-weight:500;font-size:.8rem}.pn-sb{display:block;margin-top:4px;font-size:.8rem;color:var(--danger,#b00020)}.pn-siap{background:#d8f5e3;color:#111;border:2.5px solid #15151B;border-radius:12px;padding:10px 12px;margin-top:9px}' +
    '.pn-jd{width:100%;border-collapse:collapse;font-size:.92rem}.pn-jd td{padding:5px 4px;border-bottom:1.5px dashed var(--border-soft,#aaa)}.pn-jd td:first-child{width:26px}.pn-jd td:last-child{text-align:right;font-weight:800;font-variant-numeric:tabular-nums}.pn-jd i{display:block;height:8px;margin-top:3px;background:#8A8F9C;border-radius:0 4px 4px 0}.pn-jd .is-anda td{background:#FFE45C;color:#111;font-weight:800}.pn-jd .is-anda i{background:#C8102E}.pn-nota{margin-top:12px;font-size:.8rem}';
  st.textContent += '.pn-at{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}.pn-at>div{background:var(--pilih, #FFF8D6);color:var(--pilih-t, #111);border:2px solid #15151B;border-radius:11px;padding:7px 11px}.pn-at small{display:block;font-size:.8rem;color:#444}.pn-at b{font-size:1.1rem;color:#111}.pn-pip{display:flex;align-items:center;gap:5px}.pn-pip i{width:18px;height:18px;border:2px solid #15151B;border-radius:5px;background:#fff}.pn-pip .is-on{background:#C8102E}.pn-pip span{margin-left:5px}' +
    '.pn-kp{display:flex;align-items:center;justify-content:space-between;gap:9px}.pn-kp .btn{flex:none}.pn-kp h4{line-height:1.3}.pn-pr .note{margin:4px 0 0}.pn-pr .pn-pp{height:15px;margin-top:6px}.pn-pr .pn-cip{margin-bottom:0}.pn-pr.is-kini .pn-ev{margin-bottom:0}' +
    '.pn-ks2{display:block;width:100%;margin-top:11px;padding:13px;border:2.5px dashed #15151B;border-radius:12px;background:var(--pilih, #FFF8D6);color:var(--pilih-t, #111);font:inherit;text-align:center;cursor:pointer}.pn-ks2 b{display:block}.pn-ks2 small{font-size:.8rem}.pn-ks2:focus-visible{outline:3px solid #2a4fc0;outline-offset:2px}.pn-kn{margin-top:11px;padding:12px;border-radius:12px;background:#ECEAE2;color:#111;font-size:.88rem}.pn-kn b{display:block;color:#111}.pn-lagi{margin-top:12px}.pn-lagi summary{font-weight:700;padding:8px 0;cursor:pointer}';
  D.head.appendChild(st);
  W.MyPolitikPrestasiUI = { kad: kad };
})(window);
/* js/isu.js */
;/* ==========================================================================
   Nusa Politik — js/isu.js   (v12.2)
   Isu Semasa: senario politik rekaan (tema biasa politik Malaysia, tanpa individu sebenar) muncul kira-kira setiap 3 bulan.
   Pemain yang memegang jawatan / wakil rakyat perlu mengambil pendirian: pertahan dasar, kritik, atau berkecuali.
   Kesan berbeza jika parti pemain dalam kerajaan atau pembangkang; dua isu khas Sabah/Sarawak (MA63, royalti minyak).

   Peraturan (mockup v12 dipersetujui; nombor andaian permainan):
     - peluang 1/3 setiap bulan, sekurang-kurangnya 2 bulan sejak isu terakhir; tiada semasa kempen PRU/PRN
     - tidak dijawab sebelum bulan seterusnya: Reputasi -1 (dicatat 'abai')
     - pendirian diingati (p.isuSemasa.sejarah) dan boleh ditanya semula oleh wartawan (js/media.js)
   State: p.isuSemasa = { aktif:{ id, tahun, bulan } | null, akhir: idx, sejarah:[{ id, pilihan, tahun, bulan }] }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikIsu = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function MD() { return modul('MyPolitikMedia', 'media.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function SW(k) { return /^(PBB|PRS|SUPP|PDP|PSB)$/.test(k || ''); }

  var CONFIG = { PELUANG: 1 / 3, JEDA: 2, ABAI_REPUTASI: -1, ELAK_ULANG: 4 };

  /* marah: 1-3, betapa tidak popular dasar/keadaan itu kepada rakyat (menskala kesan akar umbi) */
  var ISU = [
    { id: 'beras', ikon: '🌾', marah: 3, tajuk: 'Harga beras tempatan naik mendadak',
      huraian: 'Beras tempatan hilang dari rak kedai dan harga beras import melonjak. Peniaga kecil dan suri rumah mengadu.',
      label: { pertahan: 'Pertahan langkah kerajaan', kritik: 'Desak harga siling segera', neutral: 'Minta data bekalan didedahkan' } },
    { id: 'banjir', ikon: '🌊', marah: 2, tajuk: 'Banjir besar, bantuan lambat sampai',
      huraian: 'Mangsa banjir di beberapa daerah menunggu bantuan lebih seminggu. Pusat pemindahan sesak.',
      label: { pertahan: 'Pertahan agensi bantuan', kritik: 'Kritik kelewatan bantuan', neutral: 'Turun padang tanpa kenyataan politik' } },
    { id: 'tarif', ikon: '💡', marah: 2, tajuk: 'Tarif elektrik dinaikkan untuk pengguna besar',
      huraian: 'Kerajaan menaikkan tarif elektrik bagi pengguna komersial. Peniaga bimbang kos dipindahkan kepada pengguna.',
      label: { pertahan: 'Sokong kenaikan bersasar', kritik: 'Bantah kenaikan tarif', neutral: 'Cadang pemantauan harga barang' } },
    { id: 'subsidi', ikon: '⛽', marah: 3, tajuk: 'Rasionalisasi subsidi minyak',
      huraian: 'Subsidi minyak akan disasarkan. Golongan pertengahan bimbang tidak layak menerima bantuan.',
      label: { pertahan: 'Pertahan subsidi bersasar', kritik: 'Desak subsidi pukal dikekalkan', neutral: 'Minta tempoh peralihan lebih panjang' } },
    { id: 'lompat', ikon: '🦘', marah: 1, tajuk: 'Undang-undang anti lompat parti dipinda',
      huraian: 'Pindaan dicadangkan untuk menutup kelompongan undang-undang anti lompat parti. Ada wakil rakyat menentang.',
      label: { pertahan: 'Sokong pindaan', kritik: 'Bantah pindaan tergesa-gesa', neutral: 'Minta jawatankuasa pilihan khas' } },
    { id: 'doktor', ikon: '🩺', marah: 2, tajuk: 'Mogok doktor kontrak',
      huraian: 'Doktor kontrak merancang mogok kerana tiada laluan jawatan tetap. Hospital kerajaan semakin sesak.',
      label: { pertahan: 'Pertahan pelan kerajaan', kritik: 'Sokong tuntutan doktor', neutral: 'Cadang dialog tiga pihak' } },
    { id: 'pusatdata', ikon: '🖥️', marah: 1, tajuk: 'Pusat data baharu dan isu bekalan air',
      huraian: 'Pelaburan pusat data dialu-alukan, tetapi penduduk bimbang bekalan air dan elektrik terjejas.',
      label: { pertahan: 'Sokong pelaburan', kritik: 'Desak kajian kesan alam sekitar', neutral: 'Minta jaminan bekalan untuk penduduk' } },
    { id: 'yuran', ikon: '🎓', marah: 2, tajuk: 'Kenaikan yuran pengajian tinggi',
      huraian: 'Universiti awam mencadangkan kenaikan yuran. Pelajar dan ibu bapa membantah di media sosial.',
      label: { pertahan: 'Pertahan autonomi universiti', kritik: 'Bantah kenaikan yuran', neutral: 'Cadang biasiswa tambahan' } },
    { id: 'tular', ikon: '📱', marah: 2, tajuk: 'Video tular pegawai kerajaan kasar dengan rakyat',
      huraian: 'Sebuah video menunjukkan pegawai kaunter memarahi warga emas. Netizen menuntut tindakan tegas.',
      label: { pertahan: 'Minta orang ramai tunggu siasatan', kritik: 'Desak pegawai digantung', neutral: 'Ziarah warga emas itu' } },
    { id: 'umurcalon', ikon: '🗳️', marah: 1, tajuk: 'Cadangan had umur calon pilihan raya',
      huraian: 'Satu cadangan menetapkan had umur maksimum calon pilihan raya. Pemimpin veteran tidak bersetuju.',
      label: { pertahan: 'Sokong pembaharuan', kritik: 'Bantah had umur', neutral: 'Serah kepada parti masing-masing' } },
    { id: 'ma63', ikon: '📜', marah: 2, sw: true, tajuk: 'MA63 dan pengembalian hak Sabah/Sarawak',
      huraian: 'NGO dan ahli politik Borneo mendesak hak di bawah Perjanjian Malaysia 1963 dikembalikan sepenuhnya.',
      label: { pertahan: 'Pertahan proses rundingan pusat', kritik: 'Sokong tuntutan hak MA63', neutral: 'Cadang jawatankuasa bersama' } },
    { id: 'royalti', ikon: '🛢️', marah: 2, sw: true, tajuk: 'Tuntutan royalti minyak 20%',
      huraian: 'Persatuan peniaga dan NGO mendesak royalti minyak dinaikkan daripada 5% kepada 20%. Kerajaan persekutuan berkata kewangan negara terhad.',
      label: { pertahan: 'Pertahan pendirian kerajaan persekutuan', kritik: 'Sokong tuntutan royalti', neutral: 'Cadang jawatankuasa bersama' } }
  ];
  function cari(id) { for (var i = 0; i < ISU.length; i++) { if (ISU[i].id === id) { return ISU[i]; } } return null; }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function ambil(p) {
    var x = p && p.isuSemasa && typeof p.isuSemasa === 'object' ? p.isuSemasa : {};
    return { aktif: x.aktif || null, akhir: typeof x.akhir === 'number' ? x.akhir : -999, sejarah: Array.isArray(x.sejarah) ? x.sejarah.slice(-12) : [] };
  }
  function borneo(p) { var n = String((p && p.negeri) || '').toLowerCase(); return SW(p && p.parti) || n === 'sabah' || n === 'sarawak' || n === 'labuan'; }
  /** Parti pemain dalam kerajaan (jawatan kerajaan, kerusi dengan status kerajaan, atau anggaran kerusi). Parti Sarawak (GPS) dalam Kerajaan Perpaduan. */
  function kerajaan(p) {
    if (!p) { return false; }
    var K = KB(); if (K && K.getKabinet(p).hasGovernmentRole) { return true; }
    var P = PRU(), st = P && P.semuaStatus ? P.semuaStatus(p) : []; if (st.length) { return st.some(function (s) { return s.kerajaan; }); }
    if (SW(p.parti)) { return p.parti !== 'PSB'; }
    return !!(p.kerusiNasional && p.kerusiNasional.kerajaan);
  }
  function layak(p) { var M = MD(); return !!(p && !p.tamat && M && M.aktif && M.aktif(p)); }
  function kempen(p) { var P = PRU(), a = P && P.getPRU ? P.getPRU(p).aktif : null; return !!a; }

  /** Kesan setiap pilihan: { ip, reputasi, akarUmbi, hubungan, persepsi }. */
  function kesan(p, isu, pilihan) {
    var kj = kerajaan(p), m = isu.marah;
    if (isu.sw && SW(p.parti)) {
      if (pilihan === 'kritik') { return { akarUmbi: 6, hubungan: kj ? -6 : 0, ip: 3 }; }
      if (pilihan === 'pertahan') { return { reputasi: 2, akarUmbi: -5 }; }
      return { ip: 5 };
    }
    if (kj) {
      if (pilihan === 'pertahan') { return { reputasi: 2, akarUmbi: -(1 + m), hubungan: 2, ip: 3 }; }
      if (pilihan === 'kritik') { return { akarUmbi: 2 + m, ip: 4, hubungan: -6, reputasi: -1 }; }
      return { ip: 5 };
    }
    if (pilihan === 'pertahan') { return { reputasi: 1, akarUmbi: -m, ip: 2 }; }
    if (pilihan === 'kritik') { return { akarUmbi: 2 + m, ip: 5, persepsi: -3 }; }
    return { ip: 3 };
  }
  function ringkasKesan(k) {
    var b = [];
    if (k.ip) { b.push('IP ' + (k.ip > 0 ? '+' : '') + k.ip); }
    if (k.akarUmbi) { b.push('Akar umbi ' + (k.akarUmbi > 0 ? '+' : '') + k.akarUmbi); }
    if (k.reputasi) { b.push('Reputasi ' + (k.reputasi > 0 ? '+' : '') + k.reputasi); }
    if (k.hubungan) { b.push('Hubungan Gabungan ' + (k.hubungan > 0 ? '+' : '') + k.hubungan); }
    if (k.persepsi) { b.push('Persepsi negatif ' + (k.persepsi > 0 ? '+' : '') + k.persepsi); }
    return b.length ? b.join(' · ') : 'Tiada kesan besar';
  }

  /** Isu aktif untuk paparan: { isu, kerajaan, pilihan:[{ id, label, kesan, ringkas }] } atau null. */
  function semasa(p) {
    var st = ambil(p), a = st.aktif, isu = a && cari(a.id);
    if (!isu) { return null; }
    return { isu: isu, kerajaan: kerajaan(p), pilihan: ['pertahan', 'kritik', 'neutral'].map(function (id) { var k = kesan(p, isu, id); return { id: id, label: isu.label[id], kesan: k, ringkas: ringkasKesan(k) }; }) };
  }

  function jawab(pilihan) {
    var Sv = S(), p = Sv && Sv.loadPlayer();
    if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var s = semasa(p); if (!s) { return { ok: false, ralat: 'Tiada isu semasa.' }; }
    if (['pertahan', 'kritik', 'neutral'].indexOf(pilihan) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var k = kesan(p, s.isu, pilihan), st = ambil(p), patch = {}, kes = {};
    if (k.ip) { kes.ip = k.ip; } if (k.reputasi) { kes.reputasi = k.reputasi; } if (k.akarUmbi) { kes.kesetiaan = { akarUmbi: k.akarUmbi }; }
    if (k.hubungan) { var P = PRU(); if (P && P.getPRU) { var pr = JSON.parse(JSON.stringify(P.getPRU(p))); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + k.hubungan, 0, 100); patch.pru = pr; } }
    if (k.persepsi) { var M = MD(); if (M && M.getMedia) { var d = JSON.parse(JSON.stringify(M.getMedia(p))); d.persepsi = clamp((Number(d.persepsi) || 0) + k.persepsi, 0, 100); patch.media = d; } }
    st.sejarah.push({ id: s.isu.id, pilihan: pilihan, tahun: p.tahun, bulan: p.bulan }); st.sejarah = st.sejarah.slice(-12); st.aktif = null;
    patch.isuSemasa = st;
    var r = Sv.applyEffects(kes, { kiraTindakan: false, patch: patch, log: { tindakan: 'isu_semasa', nama: 'Isu Semasa: ' + s.isu.tajuk + ' (' + s.isu.label[pilihan] + ')', peringkat: 'ahli' } });
    if (!r.ok) { return { ok: false, ralat: r.ralat || 'Gagal menyimpan.' }; }
    return { ok: true, mesej: 'Pendirian anda: ' + s.isu.label[pilihan] + '. ' + ringkasKesan(k) + '.' };
  }

  /** Pendirian terakhir (dalam 6 bulan) untuk soalan susulan wartawan: { isu, pilihan } atau null. */
  function pendirianAkhir(p) {
    var st = ambil(p), x = st.sejarah.filter(function (h) { return h.pilihan !== 'abai'; }).slice(-1)[0];
    if (!x || idx(p) - ((parseInt(x.tahun, 10) || 0) * 12 + (parseInt(x.bulan, 10) || 1)) > 6) { return null; }
    var isu = cari(x.id); return isu ? { isu: isu, pilihan: x.pilihan } : null;
  }

  /** Setiap bulan (calendar.js). o.rng untuk ujian. */
  function prosesBulan(o) {
    o = o || {};
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || !layak(p)) { return { peristiwa: ev }; }
    var st = ambil(p), kes = {}, now = idx(p), r = o.rng || Sv.rngBerbenih(String(p.id) + '|isu|' + now), ubah = false;
    if (st.aktif && (st.aktif.tahun !== p.tahun || st.aktif.bulan !== p.bulan)) {
      var lama = cari(st.aktif.id);
      st.sejarah.push({ id: st.aktif.id, pilihan: 'abai', tahun: st.aktif.tahun, bulan: st.aktif.bulan }); st.aktif = null; kes.reputasi = CONFIG.ABAI_REPUTASI; ubah = true;
      ev.push({ jenis: 'isu_semasa', mesej: 'Anda tidak menyatakan pendirian tentang "' + (lama ? lama.tajuk : 'isu semasa') + '". Media menganggap anda mengelak (Reputasi ' + CONFIG.ABAI_REPUTASI + ').' });
    }
    if (!st.aktif && !kempen(p) && now - st.akhir >= CONFIG.JEDA && r() < CONFIG.PELUANG) {
      var baru = st.sejarah.slice(-CONFIG.ELAK_ULANG).map(function (h) { return h.id; });
      var calon = ISU.filter(function (i) { return (!i.sw || borneo(p)) && baru.indexOf(i.id) < 0; });
      if (calon.length) {
        var pilih = calon[Math.floor(r() * calon.length)];
        st.aktif = { id: pilih.id, tahun: p.tahun, bulan: p.bulan }; st.akhir = now; ubah = true;
        ev.push({ jenis: 'isu_semasa', mesej: pilih.ikon + ' Isu Semasa: ' + pilih.tajuk + '. Nyatakan pendirian anda di tab Tindakan sebelum bulan depan.' });
      }
    }
    if (ubah) { Sv.applyEffects(kes, { kiraTindakan: false, patch: { isuSemasa: st } }); }
    return { peristiwa: ev };
  }

  return { CONFIG: CONFIG, ISU: ISU, cari: cari, kerajaan: kerajaan, kesan: kesan, semasa: semasa, jawab: jawab, pendirianAkhir: pendirianAkhir, prosesBulan: prosesBulan };
});
/* js/isu-ui.js */
;/* ==========================================================================
   Nusa Politik — js/isu-ui.js   (v12.2)
   Kad "Isu Semasa" di tab Tindakan (logik dalam js/isu.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var I = W.MyPolitikIsu, S = W.MyPolitikSave;
  if (!I || !S) { return; }
  var esc = W.NusaAsas.esc;
  function kad(p) {
    try {
      var s = p && I.semasa(p); if (!s) { return ''; }
      return '<section class="card isu-kad" aria-labelledby="isu-tajuk"><p class="isu-label">' + esc(s.isu.ikon) + ' Isu Semasa · ' + (s.kerajaan ? 'parti anda dalam kerajaan' : 'parti anda pembangkang') + '</p>' +
        '<h2 class="card__title" id="isu-tajuk" style="margin:0 0 4px">' + esc(s.isu.tajuk) + '</h2><p class="note">' + esc(s.isu.huraian) + ' Nyatakan pendirian anda sebelum bulan depan.</p><ul class="acara__pil">' +
        s.pilihan.map(function (o) { return '<li><button type="button" class="acara__opsi" data-isu="' + esc(o.id) + '"><b>' + esc(o.label) + '</b><small class="acara__kesan">' + esc(o.ringkas) + '</small></button></li>'; }).join('') + '</ul></section>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-isu]') : null; if (!b) { return; }
    var r = I.jawab(b.getAttribute('data-isu')), U = W.NusaUI || {};
    if (U.toast) { U.toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U.render) { U.render(); }
  });
  W.MyPolitikIsuUI = { kad: kad };
})(window);
/* js/integriti.js */
;/* ==========================================================================
   Nusa Politik — js/integriti.js   (v7.58)
   Sistem Integriti, Tata Kelola Baik & Disiplin Parti. Menyambung ke Tataetika (js/etika.js) dan Kabinet (js/kabinet.js).
     1. partyDisciplineSystem: partyIntegrityScore (skor) dan whipCompliance (whip). Acara Whip pada bulan sidang Dewan (3, 7, 10):
        Patuh = skor/whip/akar umbi naik; Tentang = amaran rasmi Lembaga Disiplin, kemudian
        'Patuh & Terima Teguran' atau 'Ingkar Arahan Parti' (berisiko digantung / dipecat -> Ahli Politik Bebas, kerusi kekal).
     2. integrityAndGovernanceEngine: governanceRisk (risiko) 0-100 bagi pemegang jawatan kerajaan. Naik melalui jalan pintas
        (pilihan acara kabinet berisiko, peruntukan CDF besar). Risiko >= 60: maccAuditEvent (Audit Ketelusan SPRM):
        Kerjasama Penuh & Pasukan Guaman (kos Dana) atau Pembersihan Pentadbiran (lepas separuh CDF).
   State: p.integriti = { skor, whip, risiko, whipAcara, amaran, audit, auditTerakhir, sejarah }.
   ANDAIAN: semua angka ialah penyeimbang simulasi, bukan data sebenar. Mengikut Perkara 49A Perlembagaan Persekutuan, kerusi
   wakil rakyat yang dipecat parti kekal sehingga PRU; jawatan Kabinet/EXCO hilang.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikIntegriti = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var rngLalai = null;
  function rng(o, p) { return (o && o.rng) || rngLalai || S().rngBerbenih(String(p && p.id) + '|' + (p && p.tahun) + '|' + (p && p.bulan) + '|integriti'); }

  var CONFIG = {
    SKOR_AWAL: 70, WHIP_AWAL: 80, SESI: [3, 7, 10],
    RISIKO_AUDIT: 60, JEDA_AUDIT: 12, RISIKO_SUSUT: 4, RISIKO_RATING_RENDAH: 2,
    WHIP_PULIH: 3,
    PATUH: { skor: 5, skorRakyat: 3, whip: 8, akarUmbi: 3, ip: 10 },
    TENTANG: { skor: -12, whip: -25 },
    TEGURAN: { skor: 10, whip: 10, ajk: 5, reputasi: 3 },
    INGKAR: { skor: -10, whip: -15, asas: 0.30, peluangPecat: 0.4, stress: 6, akarUmbi: -3 },
    AUDIT_KOS: { EXCO_NEGERI: 8000, MENTERI_BESAR: 10000, TIMBALAN_MENTERI: 12000, MENTERI_PENUH: 15000, TIMBALAN_PM: 20000, PERDANA_MENTERI: 25000 },
    KERJASAMA: { risiko: -35, skor: 12, rating: 4, temuanRisiko: 85, temuanPeluang: 0.25, temuanSkor: -4, temuanRating: -6 },
    PEMBERSIHAN: { risiko: -50, skor: 6, cdf: 0.5, pop: -3, rombak: 8 },
    TIDAK_JAWAB: { risiko: 10, skor: -10, rating: -8 },
    SKOR_RENDAH: 30, SKOR_TINGGI: 80
  };

  /* dasar yang diarahkan parti: rakyat = memakmurkan rakyat; false = dasar kontroversi */
  var DASAR = [
    { id: 'kesihatan', tajuk: 'Skim Perlindungan Kesihatan Warga Emas', rakyat: true },
    { id: 'belia', tajuk: 'Skim Pinjaman Belia', rakyat: true },
    { id: 'jalan', tajuk: 'Projek Jalan Luar Bandar', rakyat: true },
    { id: 'tenaga', tajuk: 'Insentif Tenaga Boleh Baharu', rakyat: true },
    { id: 'cukai', tajuk: 'Pindaan Cukai Barang dan Perkhidmatan', rakyat: false },
    { id: 'subsidi', tajuk: 'Rasionalisasi Subsidi', rakyat: false },
    { id: 'tol', tajuk: 'Kenaikan Kadar Tol Lebuhraya', rakyat: false }
  ];

  function dasar0() { return { skor: CONFIG.SKOR_AWAL, whip: CONFIG.WHIP_AWAL, risiko: 0, whipAcara: null, amaran: null, audit: null, auditTerakhir: -999, sejarah: [] }; }
  function getIntegriti(p) {
    var b = dasar0(), d = p && p.integriti && typeof p.integriti === 'object' ? p.integriti : {};
    for (var f in b) { if (d[f] === undefined) { d[f] = b[f]; } }
    return d;
  }
  function simpan(d, kesan, opts) {
    opts = opts || {};
    return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: { integriti: d }, log: opts.log });
  }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rekod(d, p, jenis, mesej) { d.sejarah = (d.sejarah || []).concat([{ jenis: jenis, mesej: mesej, tahun: p.tahun, bulan: p.bulan }]).slice(-10); }
  function labelRisiko(n) { return n < 30 ? 'Rendah' : n < CONFIG.RISIKO_AUDIT ? 'Sederhana' : 'Tinggi'; }

  /* ---------- Status ---------- */
  function kab(p) { var K = KB(); return K ? K.getKabinet(p) : { hasGovernmentRole: false, roleLevel: 'NONE' }; }
  function LPh() { return modul('MyPolitikLompat', 'lompat.js'); }
  function wakil(p) { var P = PRU(); return !!(P && P.semuaStatus && P.semuaStatus(p).length); }
  function dipecat(p) { var E = ET(); return !!(E && E.getEtika(p).status === 'dipecat'); }
  function bebas(p) { return dipecat(p) && wakil(p); }
  function bolehDisiplin(p) { var E = ET(), st = E ? E.getEtika(p).status : 'baik'; return !p.tamat && st === 'baik' && (wakil(p) || kab(p).hasGovernmentRole); }
  function pegangKerajaan(p) { return !!kab(p).hasGovernmentRole; }
  /** Kad Integriti dipapar untuk wakil rakyat / pemegang jawatan kerajaan. */
  function aktif(p) { return !!p && !p.tamat && (wakil(p) || pegangKerajaan(p)); }

  /* ---------- Governance Risk ---------- */
  /** Naikkan (atau turunkan) governanceRisk; hanya bagi pemegang jawatan kerajaan. Pulang nilai baharu atau null. */
  function tambahRisiko(n, sebab, sumber) {
    var p = S().loadPlayer(); if (!p || !pegangKerajaan(p)) { return null; }
    var SP = modul('MyPolitikSPRM', 'sprm.js');                          // v14.47: diteruskan ke meter tunggal Risiko SPRM
    if (SP && SP.tambah) { return SP.tambah(n, sumber || 'kabinet', sebab); }
    var d = getIntegriti(p); d.risiko = clamp(Math.round(d.risiko + n), 0, 100);
    simpan(d, {}); return d.risiko;
  }

  /** Ubah Integriti Parti (dipanggil modul lain, mis. Media Digital). Pulang skor baharu. */
  function ubahSkor(n, sebab) {
    var p = S().loadPlayer(); if (!p) { return null; }
    var d = getIntegriti(p); d.skor = clamp(Math.round(d.skor + n), 0, 100);
    if (sebab) { rekod(d, p, 'skor', (n >= 0 ? '+' : '') + Math.round(n) + ' Integriti Parti: ' + sebab); }
    simpan(d, {}); return d.skor;
  }

  /* ---------- Whip & Disiplin ---------- */
  function whipSemasa(p) {
    var d = getIntegriti(p), w = d.whipAcara; if (!w) { return null; }
    return { tajuk: w.tajuk, rakyat: w.rakyat, huraian: 'Parti mengarahkan semua wakil rakyat menyokong: ' + w.tajuk + (w.rakyat ? ' (dasar yang memakmurkan rakyat).' : ' (dasar yang kontroversi di akar umbi).'),
      pilihan: [
        { id: 'patuh', nama: '🤝 Patuh & Sokong Arahan Parti', huraian: 'Whip +' + CONFIG.PATUH.whip + ' · Integriti +' + (CONFIG.PATUH.skor + (w.rakyat ? CONFIG.PATUH.skorRakyat : -3)) + ' · Akar umbi ' + (w.rakyat ? '+' + CONFIG.PATUH.akarUmbi : '-2') + ' · IP +' + CONFIG.PATUH.ip },
        { id: 'tentang', nama: '🔥 Tentang Arahan Parti', huraian: 'Whip ' + CONFIG.TENTANG.whip + ' · Integriti ' + CONFIG.TENTANG.skor + ' · Amaran rasmi Lembaga Disiplin · Akar umbi ' + (w.rakyat ? '-3' : '+2') }
      ] };
  }
  function jawabWhip(id, o) {
    var p = S().loadPlayer(), d = getIntegriti(p), w = d.whipAcara;
    if (!w) { return { ok: false, ralat: 'Tiada arahan parti menunggu.' }; }
    if (id !== 'patuh' && id !== 'tentang') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var kes = {}, mesej;
    if (id === 'patuh') {
      d.whip = clamp(d.whip + CONFIG.PATUH.whip, 0, 100); d.skor = clamp(d.skor + CONFIG.PATUH.skor + (w.rakyat ? CONFIG.PATUH.skorRakyat : -3), 0, 100);
      kes.ip = CONFIG.PATUH.ip; kes.kesetiaan = { akarUmbi: w.rakyat ? CONFIG.PATUH.akarUmbi : -2 };
      mesej = 'Anda mematuhi arahan parti dan menyokong ' + w.tajuk + '. Integriti Parti dan Kepatuhan Whip meningkat.';
      d.whipAcara = null; rekod(d, p, 'whip', 'Patuh: ' + w.tajuk);
      var r = simpan(d, kes, { log: { tindakan: 'integriti_whip', nama: 'Patuh arahan parti: ' + w.tajuk, peringkat: 'ahli' } });
      return r.ok ? { ok: true, mesej: mesej, amaran: false } : { ok: false, ralat: r.ralat };
    }
    d.whip = clamp(d.whip + CONFIG.TENTANG.whip, 0, 100); d.skor = clamp(d.skor + CONFIG.TENTANG.skor, 0, 100);
    kes.kesetiaan = { akarUmbi: w.rakyat ? -3 : 2 };
    d.whipAcara = null; d.amaran = { perkara: 'Melanggar arahan parti (Whip) berhubung ' + w.tajuk, tahun: p.tahun, bulan: p.bulan };
    rekod(d, p, 'whip', 'Menentang arahan parti: ' + w.tajuk);
    var res = simpan(d, kes, { log: { tindakan: 'integriti_whip', nama: 'Menentang arahan parti: ' + w.tajuk, peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    var E = ET(); if (E && E.hukum) { E.hukum('amaran', d.amaran.perkara, 'Fasal 20.10(a)'); }            // amaran rasmi dicatat dalam rekod disiplin
    return { ok: true, amaran: true, mesej: 'Lembaga Disiplin Parti mengeluarkan amaran rasmi: ' + d.amaran.perkara + '.' };
  }

  function amaranSemasa(p) {
    var d = getIntegriti(p); if (!d.amaran) { return null; }
    return { perkara: d.amaran.perkara, pilihan: [
      { id: 'patuh', nama: '🤝 Patuh & Terima Teguran', huraian: 'Integriti +' + CONFIG.TEGURAN.skor + ' · Whip +' + CONFIG.TEGURAN.whip + ' · Sokongan pimpinan +' + CONFIG.TEGURAN.ajk + ' · Reputasi +' + CONFIG.TEGURAN.reputasi },
      LPh() && LPh().hentiAuto(p) ? { id: 'ingkar', nama: '🔥 Ingkar Arahan Parti', amaran: true, huraian: 'Perlembagaan ' + p.parti + ' (pindaan 2022): wakil rakyat yang terus ingkar arahan parti dalam isu asas hilang keahlian secara automatik (bukan dipecat). Perkara 49A(1)(a)(ii): kerusi anda dikosongkan dan PRK diadakan dalam 2 bulan. Jawatan kerajaan dan parti hilang.' }
        : { id: 'ingkar', nama: '🔥 Ingkar Arahan Parti', huraian: 'Berisiko digantung atau dipecat (kira-kira ' + Math.round(peluangHukuman(p) * 100) + '%). Jika dipecat: Ahli Politik Bebas, kerusi kekal sehingga PRU.' }
    ] };
  }
  function peluangHukuman(p) {
    var d = getIntegriti(p);
    return clamp(CONFIG.INGKAR.asas + (50 - (d.skor + CONFIG.INGKAR.skor)) * 0.004 + (100 - (d.whip + CONFIG.INGKAR.whip)) * 0.002, 0.2, 0.7);
  }
  function jawabAmaran(id, o) {
    var p = S().loadPlayer(), d = getIntegriti(p), a = d.amaran, r = rng(o, p);
    if (!a) { return { ok: false, ralat: 'Tiada amaran menunggu.' }; }
    if (id !== 'patuh' && id !== 'ingkar') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (id === 'patuh') {
      d.skor = clamp(d.skor + CONFIG.TEGURAN.skor, 0, 100); d.whip = clamp(d.whip + CONFIG.TEGURAN.whip, 0, 100); d.amaran = null;
      rekod(d, p, 'disiplin', 'Menerima teguran Lembaga Disiplin');
      var res = simpan(d, { reputasi: CONFIG.TEGURAN.reputasi, kesetiaan: { ajk: CONFIG.TEGURAN.ajk } }, { log: { tindakan: 'integriti_teguran', nama: 'Menerima teguran Lembaga Disiplin', peringkat: 'ahli' } });
      return res.ok ? { ok: true, hukuman: null, mesej: 'Anda menerima teguran dengan hormat. Sokongan pimpinan meningkat dan reputasi parti pulih.' } : { ok: false, ralat: res.ralat };
    }
    var LH = LPh(), henti = !!(LH && LH.hentiAuto(p));                                  // v14.66: DAP / AMANAH wakil rakyat: keahlian terhenti automatik
    var peluang = henti ? 1 : peluangHukuman(p);
    d.skor = clamp(d.skor + CONFIG.INGKAR.skor, 0, 100); d.whip = clamp(d.whip + CONFIG.INGKAR.whip, 0, 100); d.amaran = null;
    if (r() >= peluang) {
      rekod(d, p, 'disiplin', 'Mengingkari arahan parti; tiada hukuman kali ini');
      var s2 = simpan(d, { kesetiaan: { akarUmbi: CONFIG.INGKAR.akarUmbi } }, { log: { tindakan: 'integriti_ingkar', nama: 'Mengingkari arahan parti', peringkat: 'ahli' } });
      if (!s2.ok) { return { ok: false, ralat: s2.ralat }; }
      var st = ST(); if (st && st.laras) { st.laras({ stress: CONFIG.INGKAR.stress }); }
      return { ok: true, hukuman: null, mesej: 'Anda mengingkari arahan parti tetapi Lembaga Disiplin belum bertindak. Hubungan dengan pimpinan renggang.' };
    }
    var jenis = henti || r() < CONFIG.INGKAR.peluangPecat ? 'dipecat' : 'digantung', perkara = henti ? 'Keahlian terhenti kerana terus ingkar arahan parti (Perlembagaan ' + p.parti + ', pindaan 2022)' : a.perkara, wk = wakil(p);
    d.skor = Math.min(d.skor, CONFIG.SKOR_RENDAH);
    rekod(d, p, 'disiplin', (jenis === 'dipecat' ? 'Dipecat parti' : 'Digantung keahlian') + ': ' + perkara);
    simpan(d, {}, {});
    var E = ET(), hk = E && E.hukum ? E.hukum(jenis, perkara, jenis === 'dipecat' ? 'Fasal 20.10(d)' : 'Fasal 20.10(b)') : null;
    var K = KB(); if (K && K.tamatPenggal) { K.tamatPenggal(jenis === 'dipecat' ? 'Anda dipecat daripada parti, jadi jawatan kerajaan turut hilang.' : 'Keahlian parti anda digantung, jadi jawatan kerajaan turut hilang.'); }                                     // jawatan Kabinet/EXCO hilang
    if (henti) { var hs = LH.henti(); return { ok: true, hukuman: 'dipecat', terhenti: true, bebas: false, mesej: 'Keahlian ' + p.parti + ' anda TERHENTI secara automatik (Perlembagaan ' + p.parti + ', pindaan 2022). Kerusi ' + (hs.kerusi || []).join(', ') + ' dikosongkan (Perkara 49A); PRK dalam 2 bulan. Pilih: bertanding sebagai Bebas, sertai parti lain, atau tidak bertanding.', hukumanMesej: hk && hk.mesej }; }
    var mesej = jenis === 'dipecat'
      ? 'Anda DIPECAT daripada parti (disahkan MKT).' + (wk ? ' Anda kini Ahli Politik Bebas; kerusi wakil rakyat kekal sehingga PRU (Perkara 49A), tetapi jawatan Kabinet/EXCO hilang.' : '')
      : 'Keahlian anda DIGANTUNG. Semua jawatan parti dan jawatan Kabinet/EXCO dilucutkan.';
    return { ok: true, hukuman: jenis, bebas: jenis === 'dipecat' && wk, mesej: mesej, hukumanMesej: hk && hk.mesej };
  }

  /* ---------- Audit Ketelusan SPRM (maccAuditEvent) ---------- */
  function kosAudit(p) { return CONFIG.AUDIT_KOS[kab(p).roleLevel] || 8000; }
  function auditSemasa(p) {
    var d = getIntegriti(p); if (!d.audit) { return null; }
    var kos = kosAudit(p), kb = kab(p);
    return { risiko: d.risiko, kos: kos, portfolio: kb.portfolioName, cdfBaki: kb.cdfBaki || 0, pilihan: [
      { id: 'kerjasama', nama: '⚖️ Kerjasama Penuh & Lantik Pasukan Guaman', huraian: '−RM ' + kos.toLocaleString('ms-MY') + ' · Risiko ' + CONFIG.KERJASAMA.risiko + ' · Integriti +' + CONFIG.KERJASAMA.skor + ' · Tadbir Urus +' + CONFIG.KERJASAMA.rating + '% · kekal portfolio', boleh: (Number(p.myr) || 0) >= kos, sebab: 'Dana tidak mencukupi.' },
      { id: 'pembersihan', nama: '🧹 Menjalankan Pembersihan Pentadbiran', huraian: 'Akui kesilapan prosedur · lepas separuh peruntukan CDF · Risiko ' + CONFIG.PEMBERSIHAN.risiko + ' · Integriti +' + CONFIG.PEMBERSIHAN.skor + ' · risiko rombakan +' + CONFIG.PEMBERSIHAN.rombak, boleh: true, sebab: '' }
    ] };
  }
  function jawabAudit(id, o) {
    var p = S().loadPlayer(), d = getIntegriti(p), r = rng(o, p), K = KB();
    if (!d.audit) { return { ok: false, ralat: 'Tiada audit menunggu.' }; }
    var a = auditSemasa(p).pilihan.filter(function (x) { return x.id === id; })[0];
    if (!a) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (!a.boleh) { return { ok: false, ralat: a.sebab }; }
    var kes = {}, mesej, ratingX = 0, kbPatch = null, risikoAsal = d.risiko;
    if (id === 'kerjasama') {
      var c = CONFIG.KERJASAMA; kes.myr = -kosAudit(p);
      d.risiko = clamp(d.risiko + c.risiko, 0, 100); d.skor = clamp(d.skor + c.skor, 0, 100); ratingX = c.rating;
      mesej = 'Anda bekerjasama sepenuhnya dan melantik pasukan guaman. Audit membuktikan ketelusan pentadbiran anda. Integriti Parti meningkat.';
      if (risikoAsal >= c.temuanRisiko && r() < c.temuanPeluang) { d.skor = clamp(d.skor + c.temuanSkor, 0, 100); ratingX += c.temuanRating; mesej += ' Namun, audit menemui beberapa kesilapan prosedur kecil (Integriti ' + c.temuanSkor + ', Tadbir Urus ' + c.temuanRating + '%).'; }
    } else {
      var q = CONFIG.PEMBERSIHAN; d.risiko = clamp(d.risiko + q.risiko, 0, 100); d.skor = clamp(d.skor + q.skor, 0, 100);
      var kb = K ? K.getKabinet(p) : null;
      if (kb) { kb.cdfBaki = Math.round((kb.cdfBaki || 0) * q.cdf); kbPatch = kb; }
      mesej = 'Anda mengakui kesilapan prosedur dan melepaskan separuh peruntukan projek (CDF). Imej parti dipelihara.';
    }
    d.audit = null; d.auditTerakhir = idx(p); rekod(d, p, 'audit', (id === 'kerjasama' ? 'Audit SPRM: kerjasama penuh' : 'Audit SPRM: pembersihan pentadbiran'));
    var res = S().applyEffects(kes, { kiraTindakan: false, patch: kbPatch ? { integriti: d, kabinet: kbPatch } : { integriti: d }, log: { tindakan: 'integriti_audit', nama: 'Audit Ketelusan SPRM: ' + (id === 'kerjasama' ? 'kerjasama penuh' : 'pembersihan'), peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    if (K && K.laras) { K.laras({ rating: ratingX, tekanan: 0, pop: id === 'pembersihan' ? CONFIG.PEMBERSIHAN.pop : 0, rombak: id === 'pembersihan' ? CONFIG.PEMBERSIHAN.rombak : 0 }); }
    return { ok: true, mesej: mesej, risiko: d.risiko, skor: d.skor };
  }

  /* ---------- Denyut bulanan ---------- */
  function prosesBulan(o) {
    var ev = [], p = S() && S().loadPlayer();
    if (!p || p.tamat || !aktif(p)) { return { peristiwa: ev }; }
    var d = getIntegriti(p), r = rng(o, p), kes = {}, kb = kab(p), now = idx(p);
    // 1. pemulihan & kesan skor
    if (d.whip < CONFIG.WHIP_AWAL) { d.whip = Math.min(CONFIG.WHIP_AWAL, d.whip + CONFIG.WHIP_PULIH); }
    if (d.skor >= CONFIG.SKOR_TINGGI) { kes.kesetiaan = { akarUmbi: 1 }; } else if (d.skor < CONFIG.SKOR_RENDAH) { kes.kesetiaan = { akarUmbi: -1 }; }
    var SPm = modul('MyPolitikSPRM', 'sprm.js');                       // v14.47: Audit Ketelusan digantikan Audit SPRM (sprm.js); tadbir urus lemah menambah Risiko SPRM
    d.audit = null;   // meter lama d.risiko dibekukan (digabung sekali ke Risiko SPRM oleh sprm.js)
    if (kb.hasGovernmentRole && Number(kb.governanceRating) < 40 && SPm && SPm.tambah) { SPm.tambah(CONFIG.RISIKO_RATING_RENDAH, 'kabinet'); p = S().loadPlayer(); }
    // 2. acara tidak dijawab
    if (d.whipAcara) { d.whip = clamp(d.whip - 10, 0, 100); d.skor = clamp(d.skor - 5, 0, 100); ev.push({ jenis: 'integriti', mesej: 'Anda tidak memberi respons kepada arahan parti (Whip). Kepatuhan Whip -10, Integriti Parti -5.' }); d.whipAcara = null; }
    if (d.amaran) { d.skor = clamp(d.skor - 8, 0, 100); ev.push({ jenis: 'integriti', mesej: 'Anda tidak menjawab amaran Lembaga Disiplin. Integriti Parti -8.' }); d.amaran = null; }
    var ratingX = 0;
    if (false && d.audit) { var t = CONFIG.TIDAK_JAWAB; d.risiko = clamp(d.risiko + t.risiko, 0, 100); d.skor = clamp(d.skor + t.skor, 0, 100); ratingX = t.rating; d.auditTerakhir = now; d.audit = null; ev.push({ jenis: 'integriti', mesej: 'Anda mengelak audit SPRM. Imej ketelusan tercalar (Risiko +' + t.risiko + ', Integriti ' + t.skor + ', Tadbir Urus ' + t.rating + '%).' }); }
    // 3. acara baharu
    var sesi = CONFIG.SESI.indexOf(parseInt(p.bulan, 10)) >= 0;
    if (sesi && bolehDisiplin(p)) {
      var dsr = DASAR[Math.floor(r() * DASAR.length)];
      d.whipAcara = { id: dsr.id, tajuk: dsr.tajuk, rakyat: dsr.rakyat, tahun: p.tahun, bulan: p.bulan };
      ev.push({ jenis: 'integriti_whip', mesej: 'Setiausaha Agung mengeluarkan arahan Whip: sokong ' + dsr.tajuk + '.' });
    }
    if (false && kb.hasGovernmentRole && !d.audit && !d.whipAcara && d.risiko >= CONFIG.RISIKO_AUDIT && now - d.auditTerakhir >= CONFIG.JEDA_AUDIT) {   // v14.47: dimatikan
      d.audit = { mulaIdx: now }; ev.push({ jenis: 'integriti_audit', mesej: 'SPRM membuka Audit Ketelusan ke atas projek di bawah ' + (kb.portfolioName || 'jawatan anda') + ' (Risiko Tadbir Urus ' + d.risiko + '%).' });
    }
    simpan(d, kes);
    if (ratingX) { var K = KB(); if (K && K.laras) { K.laras({ rating: ratingX, tekanan: 0, pop: 0, rombak: 0 }); } }
    return { peristiwa: ev };
  }

  function ringkasan(p) {
    var d = getIntegriti(p), kb = kab(p);
    return { aktif: aktif(p), skor: d.skor, whip: d.whip, risiko: d.risiko, labelRisiko: labelRisiko(d.risiko), tunjukRisiko: false, bebas: bebas(p), dipecat: dipecat(p),
      whipAcara: whipSemasa(p), amaran: amaranSemasa(p), audit: null, sejarah: d.sejarah || [] };
  }

  return {
    CONFIG: CONFIG, DASAR: DASAR, setRng: function (f) { rngLalai = f || null; },
    getIntegriti: getIntegriti, aktif: aktif, bebas: bebas, tambahRisiko: tambahRisiko, ubahSkor: ubahSkor, labelRisiko: labelRisiko,
    whipSemasa: whipSemasa, jawabWhip: jawabWhip, amaranSemasa: amaranSemasa, jawabAmaran: jawabAmaran, peluangHukuman: peluangHukuman,
    auditSemasa: auditSemasa, jawabAudit: jawabAudit, prosesBulan: prosesBulan, ringkasan: ringkasan
  };
});
/* js/krisis-peta.js */
;/* ==========================================================================
   Nusa Politik — js/krisis-peta.js   (v8.8)
   Krisis tempatan berlokasi (banjir kilat, kes jenayah, kilang tutup, ...). Setiap krisis ada satu
   cawangan; peta (js/map.js) memaparkan ikon ⚠️ berkedip di atas kawasan itu dan pemain
   menyelesaikannya dengan menekan ikon (atau butang dalam bar "Krisis tempatan" / panel kawasan).

   Peraturan:
   - Hanya pemain yang memegang sekurang-kurangnya satu jawatan (AJK ke atas) mengalami krisis.
   - Setiap bulan: peluang PELUANG (22%) krisis baharu, maksimum MAKS_AKTIF (2) serentak.
   - Tiga pilihan: turun padang (AP), salur bantuan (MYR) atau abaikan (tiada kos, sokongan susut).
   - Krisis yang dibiarkan LEWAT_BULAN (3) bulan dianggap diabaikan secara automatik.
   - Kesan pada sokongan peta ialah mata bonus kawasan (p.peta.bonus['C:<cawangan>']), jadi
     warna dan peratus di peta berubah selepas krisis diselesaikan.
   - State: p.krisisPeta = { aktif:[{ id, jenis, cid, tempat, tahun, bulan }], selesai, terabai, akhir }.
     Disimpan di medan berasingan kerana js/map.js menyalin p.peta semula pada setiap tindakan peta.

   API (window.MyPolitikKrisisPeta):
     JENIS, CONFIG
     sediakanLokasi(fn)          fn(profil) -> [{ id, nama }] cawangan calon (lalai: cawangan pemain sahaja)
     ambil(p)                    state yang disahkan
     senarai(p)                  krisis aktif (dengan maklumat jenis)
     pilihan(p, id)              pilihan penyelesaian + boleh/sebab
     selesai(id, pilihId)        laksanakan; pulang { ok, mesej } atau { ok:false, ralat }
     prosesBulan(o)              dipanggil oleh calendar.js; pulang { peristiwa }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKrisisPeta = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }

  var CONFIG = {
    PELUANG: 0.22, MAKS_AKTIF: 2, LEWAT_BULAN: 3, HAD_BONUS: 30,
    LEWAT: { akarUmbi: -4, bonus: -6, penentang: -3 },
    TURUN: { ap: 2, stress: -2, akarUmbi: 6, bonus: 6, ip: 1, penentang: 4 },
    BANTU: { myr: 800, akarUmbi: 10, bonus: 10, ip: 2, penentang: 3 },
    ABAI: { akarUmbi: -4, bonus: -4, penentang: 0 }
  };

  /* Setiap jenis: cerita dan label tiga pilihan (kesan sama; teks berbeza supaya terasa berlainan). */
  var JENIS = [
    { id: 'banjir', ikon: '🌊', nama: 'Banjir Kilat', cerita: 'Air naik dengan pantas dan beberapa rumah dinaiki air. Penduduk menunggu wakil parti.',
      turun: 'Turun padang bantu mangsa', bantu: 'Salur bantuan banjir segera' },
    { id: 'jenayah', ikon: '🚨', nama: 'Kes Jenayah Meresahkan', cerita: 'Siri kes ragut dan pecah rumah menakutkan penduduk. Mereka mahu parti mengambil tindakan.',
      turun: 'Hadir ke perjumpaan penduduk', bantu: 'Biayai rondaan komuniti dan lampu jalan' },
    { id: 'kilang', ikon: '🏭', nama: 'Kilang Tutup', cerita: 'Sebuah kilang utama menutup operasi dan ratusan pekerja hilang punca pendapatan.',
      turun: 'Temui pekerja dan bantu mohon pekerjaan baharu', bantu: 'Salur bantuan sementara kepada keluarga terjejas' },
    { id: 'air', ikon: '🚰', nama: 'Bekalan Air Terputus', cerita: 'Bekalan air terputus beberapa hari dan penduduk mula marah.',
      turun: 'Turun padang dan desak pihak berkuasa air', bantu: 'Sewa lori tangki air untuk kawasan' },
    { id: 'harga', ikon: '🛒', nama: 'Kenaikan Harga Barang', cerita: 'Harga barang keperluan naik mendadak. Peniaga dan pelanggan di pasar mengadu.',
      turun: 'Ziarah peniaga dan dengar rungutan', bantu: 'Anjur jualan murah' },
    { id: 'tragedi', ikon: '🕯️', nama: 'Tragedi Kematian Ahli', cerita: 'Seorang ahli setia meninggal dunia secara tiba-tiba. Keluarganya berharap kehadiran parti.',
      turun: 'Hadir menziarah dan membaca tahlil', bantu: 'Sampaikan sumbangan kepada waris' }
  ];
  var PENYEDIA = null;

  function sediakanLokasi(fn) { PENYEDIA = typeof fn === 'function' ? fn : null; }
  function dasar() { return { aktif: [], selesai: 0, terabai: 0, akhir: '' }; }
  function ambil(p) {
    var k = p && p.krisisPeta && typeof p.krisisPeta === 'object' ? p.krisisPeta : {}, o = dasar();
    o.aktif = Array.isArray(k.aktif) ? k.aktif.filter(function (x) { return x && x.id && x.jenis && x.cid; }) : [];
    o.selesai = Math.max(0, parseInt(k.selesai, 10) || 0); o.terabai = Math.max(0, parseInt(k.terabai, 10) || 0); o.akhir = String(k.akhir || '');
    return o;
  }
  function jenisDari(id) { return JENIS.filter(function (j) { return j.id === id; })[0] || null; }
  function senarai(p) {
    return ambil(p).aktif.map(function (k) { var j = jenisDari(k.jenis) || {}; return Object.assign({}, k, { ikon: j.ikon, nama: j.nama }); });
  }

  /** Pilihan penyelesaian satu krisis, dengan semakan kemampuan. */
  function pilihan(p, id) {
    var k = ambil(p).aktif.filter(function (x) { return x.id === id; })[0], j = k && jenisDari(k.jenis);
    if (!k || !j || !p) { return []; }
    var Sv = S(), myr = function (n) { return Sv && Sv.kosSebenar ? Sv.kosSebenar(p, n) : n; };
    var t = CONFIG.TURUN, b = CONFIG.BANTU, a = CONFIG.ABAI, bMyr = myr(b.myr);
    var senaraiP = [
      { id: 'turun', label: '🚶 ' + j.turun, ap: t.ap, myr: 0, stress: t.stress, akarUmbi: t.akarUmbi, bonus: t.bonus, ip: t.ip, penentang: t.penentang,
        ringkas: '-' + t.ap + ' AP, +' + t.akarUmbi + ' Sokongan Akar Umbi, Stress ' + t.stress + ', +' + t.bonus + ' sokongan kawasan, +' + t.penentang + ' Atas Pagar' },
      { id: 'bantu', label: '💸 ' + j.bantu, ap: 0, myr: bMyr, stress: 0, akarUmbi: b.akarUmbi, bonus: b.bonus, ip: b.ip, penentang: b.penentang,
        ringkas: '-MYR ' + bMyr + ', +' + b.akarUmbi + ' Sokongan Akar Umbi, +' + b.bonus + ' sokongan kawasan, +' + b.penentang + ' Atas Pagar' },
      { id: 'abai', label: '🙈 Abaikan', ap: 0, myr: 0, stress: 0, akarUmbi: a.akarUmbi, bonus: a.bonus, ip: 0,
        ringkas: 'Tiada kos, ' + a.akarUmbi + ' Sokongan Akar Umbi, ' + a.bonus + ' sokongan kawasan' }
    ];
    senaraiP.forEach(function (o) {
      o.boleh = true; o.sebab = '';
      if ((Number(p.ap) || 0) < o.ap) { o.boleh = false; o.sebab = 'AP tidak mencukupi (perlu ' + o.ap + ').'; }
      else if ((Number(p.myr) || 0) < o.myr) { o.boleh = false; o.sebab = 'Wang tidak mencukupi (perlu MYR ' + o.myr + ').'; }
    });
    return senaraiP;
  }

  function bonusBaharu(p, cid, delta) {
    var a = p.peta && typeof p.peta === 'object' ? p.peta : {}, peta = JSON.parse(JSON.stringify(a)), kunci = 'C:' + cid, H = CONFIG.HAD_BONUS;
    if (!peta.bonus || typeof peta.bonus !== 'object') { peta.bonus = {}; }
    peta.bonus[kunci] = Math.max(-H, Math.min(H, (Number(peta.bonus[kunci]) || 0) + delta));
    return peta;
  }
  function simpanState(p, state, kesan, log, delta, cid) {
    var Sv = S(), patch = { krisisPeta: state };
    if (delta) { patch.peta = bonusBaharu(p, cid, delta); }
    return Sv.applyEffects(kesan || {}, { kiraTindakan: false, patch: patch, log: log });
  }

  function selesai(id, pilihId) {
    var Sv = S(), p = Sv && Sv.loadPlayer();
    if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var state = ambil(p), k = state.aktif.filter(function (x) { return x.id === id; })[0];
    if (!k) { return { ok: false, ralat: 'Krisis ini sudah diselesaikan.' }; }
    var o = pilihan(p, id).filter(function (x) { return x.id === pilihId; })[0];
    if (!o) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (!o.boleh) { return { ok: false, ralat: o.sebab }; }
    var j = jenisDari(k.jenis);
    state.aktif = state.aktif.filter(function (x) { return x.id !== id; });
    if (pilihId === 'abai') { state.terabai += 1; } else { state.selesai += 1; }
    var kesan = { ip: o.ip || 0, kesetiaan: { akarUmbi: o.akarUmbi, penentang: o.penentang || 0 } };
    if (o.ap) { kesan.ap = -o.ap; }
    if (o.myr) { kesan.myr = -o.myr; }
    var r = simpanState(p, state, kesan, { tindakan: 'krisis_peta', nama: (pilihId === 'abai' ? 'Mengabaikan ' : 'Menyelesaikan ') + j.nama + ' di ' + k.tempat, peringkat: 'ahli' }, o.bonus, k.cid);
    if (!r.ok) { return { ok: false, ralat: r.ralat || 'Gagal menyimpan.' }; }
    if (o.stress && ST() && ST().laras) { ST().laras({ stress: o.stress }); }
    return { ok: true, pilihan: pilihId, krisis: k, mesej: j.nama + ' di ' + k.tempat + ' ' + (pilihId === 'abai' ? 'diabaikan' : 'diselesaikan') + ': ' + o.ringkas + '.' };
  }

  function prosesBulan(o) {
    o = o || {};
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !(p.jawatanList || []).length) { return { peristiwa: ev }; }
    var state = ambil(p), kunciBulan = p.tahun + '-' + p.bulan, kini = (Number(p.tahun) || 0) * 12 + (Number(p.bulan) || 0);
    if (state.akhir === kunciBulan) { return { peristiwa: ev }; }
    var rng = o.rng || Sv.rngBerbenih(String(p.id) + '|krisispeta|' + kunciBulan), kesan = { kesetiaan: { akarUmbi: 0, penentang: 0 } }, delta = {};
    /* 1. krisis yang dibiarkan terlalu lama dianggap diabaikan */
    var kekal = [];
    state.aktif.forEach(function (k) {
      if (kini - ((Number(k.tahun) || 0) * 12 + (Number(k.bulan) || 0)) >= CONFIG.LEWAT_BULAN) {
        kesan.kesetiaan.akarUmbi += CONFIG.LEWAT.akarUmbi; kesan.kesetiaan.penentang += CONFIG.LEWAT.penentang; delta[k.cid] = (delta[k.cid] || 0) + CONFIG.LEWAT.bonus; state.terabai += 1;
        ev.push({ jenis: 'krisis_peta_lewat', mesej: (jenisDari(k.jenis) || {}).nama + ' di ' + k.tempat + ' dibiarkan terlalu lama. Penduduk kecewa (' + CONFIG.LEWAT.akarUmbi + ' Sokongan Akar Umbi, ' + CONFIG.LEWAT.penentang + ' Atas Pagar).' });
      } else { kekal.push(k); }
    });
    state.aktif = kekal;
    /* 2. krisis baharu */
    if (state.aktif.length < CONFIG.MAKS_AKTIF && rng() < CONFIG.PELUANG) {
      var calon = [];
      try { calon = PENYEDIA ? (PENYEDIA(p) || []) : []; } catch (e) { calon = []; }
      if (!calon.length && p.id) { calon = [{ id: p.id, nama: p.cawangan || 'Cawangan anda' }]; }
      calon = calon.filter(function (c) { return c && c.id && !state.aktif.some(function (k) { return k.cid === c.id; }); });
      if (calon.length) {
        var c = calon[Math.floor(rng() * calon.length)], j = JENIS[Math.floor(rng() * JENIS.length)];
        state.aktif.push({ id: 'kp' + p.tahun + '-' + p.bulan + '-' + (state.selesai + state.terabai + state.aktif.length), jenis: j.id, cid: c.id, tempat: c.nama, tahun: p.tahun, bulan: p.bulan });
        ev.push({ jenis: 'krisis_peta', mesej: j.ikon + ' ' + j.nama + ' di ' + c.nama + '. Buka tab Peta dan tekan ikon ⚠️ untuk menyelesaikannya.' });
      }
    }
    state.akhir = kunciBulan;
    var tukar = Object.keys(delta);
    var r = Sv.applyEffects(kesan.kesetiaan.akarUmbi || kesan.kesetiaan.penentang ? { kesetiaan: kesan.kesetiaan } : {}, { kiraTindakan: false, patch: { krisisPeta: state } });
    if (r.ok && tukar.length) {
      var p2 = Sv.loadPlayer(), peta = p2.peta && typeof p2.peta === 'object' ? JSON.parse(JSON.stringify(p2.peta)) : {};
      peta.bonus = peta.bonus || {};
      tukar.forEach(function (cid) { var H = CONFIG.HAD_BONUS; peta.bonus['C:' + cid] = Math.max(-H, Math.min(H, (Number(peta.bonus['C:' + cid]) || 0) + delta[cid])); });
      Sv.applyEffects({}, { kiraTindakan: false, patch: { peta: peta } });
    }
    return { peristiwa: r.ok ? ev : [] };
  }

  return { JENIS: JENIS, CONFIG: CONFIG, sediakanLokasi: sediakanLokasi, ambil: ambil, senarai: senarai, pilihan: pilihan, selesai: selesai, prosesBulan: prosesBulan };
});
/* js/gaji.js */
;/* ==========================================================================
   Nusa Politik — js/gaji.js   (v16.42, maklum balas baris 138, jadual dipersetujui)
   Gaji jawatan awam ikut kadar sebenar, dengan potongan supaya imbangan permainan kekal.
     - ADUN, EXCO dan MB / KM ikut negeri; Ahli Parlimen, Senator, Menteri, TPM dan PM kadar persekutuan (Akta 237 dan laporan awam).
     - Potongan: caruman kepada parti 15% gaji wakil rakyat sahaja (v16.74, baris 222), kos pusat khidmat 40% gaji wakil rakyat (60% jika tiada parti), cukai pendapatan berperingkat.
     - Bayaran jawatan kerajaan adalah tambahan kepada gaji wakil rakyat (seperti Akta 237).
   ANDAIAN: ANGGAR = negeri tanpa kadar awam yang dijumpai. Kadar potongan ialah angka permainan.
     Speaker, Yang di-Pertua Dewan Negara, Ketua Pembangkang, Duta dan TYT kekal pada anggaran bersih sedia ada.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikGaji = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }

  var CONFIG = {
    MP: 16000, SENATOR: 11000,
    ADUN: { Perlis: 6000, Kedah: 11000, Kelantan: 8000, Terengganu: 11000, 'Pulau Pinang': 11500, Perak: 6000, Pahang: 11000, Selangor: 11500, 'Negeri Sembilan': 10000, Melaka: 12000, Johor: 11000, Sabah: 10000, Sarawak: 15000 },
    MB: { Melaka: 18000, Johor: 14907, Selangor: 29250, Sabah: 33033, Sarawak: 39000 }, MB_LALAI: 18000,
    EXCO: { Melaka: 8000, Selangor: 20250, Sarawak: 21000 }, EXCO_LALAI: 8000,
    ANGGAR: { ADUN: ['Kelantan', 'Negeri Sembilan', 'Johor', 'Sabah'] },
    PARTI: 0.15, KHIDMAT: 0.4, KHIDMAT_BEBAS: 0.6, PELEPASAN: 9000,
    CUKAI: [[5000, 0], [20000, 0.01], [35000, 0.03], [50000, 0.06], [70000, 0.11], [100000, 0.19], [400000, 0.25], [600000, 0.26], [2000000, 0.28], [1e15, 0.30]]
  };
  function bulat(n) { return Math.round(Number(n) || 0); }
  function kunciNegeri(n) { n = String(n || '').toLowerCase(); return Object.keys(CONFIG.ADUN).filter(function (k) { return n.indexOf(k.toLowerCase()) >= 0; })[0] || ''; }
  function negeri(p) { var Pr = PR(); return kunciNegeri(Pr && Pr.negeriADUN ? Pr.negeriADUN(p) : p && p.negeri) || kunciNegeri(p && p.negeri); }
  function pegang(p, j) { var Pr = PR(); return !!(Pr && Pr.pegang && Pr.pegang(p, j)); }
  function kadarADUN(p) { return CONFIG.ADUN[negeri(p)] || 10000; }
  /** Bayaran kasar jawatan kerajaan ikut negeri; tahap persekutuan daripada TAHAP (kabinet.js). */
  function kadarJawatan(p, tahap, asal) {
    if (tahap === 'MENTERI_BESAR') { return CONFIG.MB[negeri(p)] || CONFIG.MB_LALAI; }
    if (tahap === 'EXCO_NEGERI') { return CONFIG.EXCO[negeri(p)] || CONFIG.EXCO_LALAI; }
    return asal;
  }
  /** Ada parti yang menerima caruman? Calon Bebas dan ahli yang dipecat tidak mencarum. */
  function berparti(p) { var Pr = PR(); return !(Pr && Pr.dipecat && Pr.dipecat(p)); }

  /** Cukai pendapatan setahun (kadar individu bermastautin) atas gaji kasar setahun. */
  function cukaiTahunan(kasar) {
    var c = Math.max(0, kasar - CONFIG.PELEPASAN), t = 0, dari = 0;
    CONFIG.CUKAI.forEach(function (k) { t += Math.max(0, Math.min(c, k[0]) - dari) * k[1]; dari = k[0]; });
    return t;
  }
  /** Cukai sebulan bagi `kasar` yang ditambah di atas `asas` (gaji lain sebulan). */
  function cukai(kasar, asas) { asas = Number(asas) || 0; return bulat((cukaiTahunan((asas + kasar) * 12) - cukaiTahunan(asas * 12)) / 12); }

  function kira(p, kasar, asas, khidmat) {
    var ada = berparti(p), PJ = khidmat ? modul('MyPolitikPejabatMenteri', 'pejabat-menteri.js') : null, bz = PJ ? PJ.bezaKhidmat(p) : 0, o =   /* v17.09: belanja pusat khidmat boleh dipilih */ { kasar: bulat(kasar), caruman: ada && khidmat ? bulat(kasar * CONFIG.PARTI) : 0, khidmat: khidmat ? bulat(kasar * ((ada ? CONFIG.KHIDMAT : CONFIG.KHIDMAT_BEBAS) + bz)) : 0, cukai: cukai(kasar, asas) };
    o.bersih = o.kasar - o.caruman - o.khidmat - o.cukai; return o;
  }
  /** Gaji wakil rakyat (ADUN + Ahli Parlimen) dan potongannya. */
  function wakil(p) {
    var a = pegang(p, 'ADUN') ? kadarADUN(p) : 0, m = pegang(p, 'MP') ? CONFIG.MP : 0, o = kira(p, a + m, 0, true);
    o.adun = a; o.mp = m; return o;
  }
  function senatorBiasa(p) { var x = p && p.senat && p.senat.aktif; return !!(x && x.sumber !== 'sbn' && !x.jawatan); }
  function senator(p) { return kira(p, CONFIG.SENATOR, wakil(p).kasar, true); }
  /** Jawatan tambahan (Kabinet, EXCO, GLC): cukai sahaja di atas gaji wakil rakyat. */
  function tambahan(p, kasar) { return kira(p, kasar, wakil(p).kasar + (senatorBiasa(p) ? CONFIG.SENATOR : 0), false); }

  return { CONFIG: CONFIG, negeri: negeri, kadarADUN: kadarADUN, kadarJawatan: kadarJawatan, berparti: berparti, cukaiTahunan: cukaiTahunan, cukai: cukai, wakil: wakil, senator: senator, tambahan: tambahan };
});
/* js/kerjaya.js */
;/* ==========================================================================
   Nusa Politik — js/kerjaya.js   (v8.12)
   Latar Belakang Profesional (careerBackground) dan pendapatan bulanan.

   - Elaun parti bulanan DIHAPUSKAN. Jawatan parti kini menuntut kos operasi bulanan (RM), bukan gaji.
   - Pemain mempunyai pendapatan kerjaya tetap (dipilih semasa Permainan Baharu, dikunci).
   - Pendapatan rasmi hanya apabila pemain ADUN, Ahli Parlimen (MP), atau EXCO / Menteri (elaun kabinet di js/kabinet.js).
   - Wakil rakyat (MP, ADUN) dan EXCO: pendapatan kerjaya 50%. Menteri Besar, Timbalan Menteri, Menteri, TPM, PM: 0%.
   - Peniaga / Kontraktor yang memegang jawatan kerajaan menambah Risiko Konflik Kepentingan (js/sampingan.js).

   ANDAIAN: semua angka ialah penyeimbang simulasi, bukan data gaji sebenar.

   API (window.MyPolitikKerjaya):
     KERJAYA, CONFIG
     latarBelakang(p)       kod kerjaya yang sah (simpanan lama = 'korporat')
     faktorKerjaya(p)       1, 0.5 atau 0
     pendapatan(p)          { jumlah, butiran:[{ nama, jumlah }] }  (jumlah boleh negatif; peminta menghadkan kepada dana)
     konflikBulanan(p)      tambahan Risiko Konflik Kepentingan sebulan (Peniaga + jawatan kerajaan), selain itu 0
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKerjaya = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }

  var KERJAYA = {
    korporat: { nama: 'Profesional / Korporat', ikon: '💼', gaji: 900, huraian: 'Gaji tetap dan stabil. Tiada risiko konflik kepentingan.' },
    peniaga:  { nama: 'Peniaga / Kontraktor', ikon: '🏗️', gaji: 750, huraian: 'Pendapatan lebih rendah. Kontrak kerajaan menaikkan Risiko Konflik Kepentingan jika anda memegang jawatan kerajaan.' },
    peguam:   { nama: 'Pengamal Undang-undang', ikon: '⚖️', gaji: 850, huraian: 'Pendapatan baik. Dihentikan apabila anda menjadi Menteri.' }
  };
  var CONFIG = {
    LALAI: 'korporat',
    KOS_OPERASI: { cawangan: 100, bahagian: 150, pusat: 300 },      // sebulan; peringkat tertinggi yang dipegang
        NAIK: { tahun: 0.03, maks: 0.6, didik: { diploma: 0.05, ijazah: 0.1, sarjana: 0.2, phd: 0.3 } },   // v14.42: gaji kerjaya berkembang (setiap tahun bekerja + pendidikan)                           // elaun wakil rakyat sebulan (EXCO / Menteri: elaun kabinet di kabinet.js)
    FAKTOR_WAKIL: 0.5,                                              // MP, ADUN, EXCO Negeri
    TAHAP_PENUH_MASA: ['MENTERI_BESAR', 'TIMBALAN_MENTERI', 'MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI'],
    KONFLIK_KONTRAKTOR: 3                                           // tambahan Risiko Konflik Kepentingan sebulan (susut asas 1 sebulan)
  };

  function latarBelakang(p) { var k = p && p.careerBackground; return KERJAYA[k] ? k : CONFIG.LALAI; }

  function peranan(p) {
    var K = KB(), kb = K && K.getKabinet ? K.getKabinet(p) : null, Pr = PR();
    return {
      kerajaan: !!(kb && kb.hasGovernmentRole), tahap: kb ? kb.roleLevel : 'NONE',
      adun: !!(Pr && Pr.pegang && Pr.pegang(p, 'ADUN')), mp: !!(Pr && Pr.pegang && Pr.pegang(p, 'MP'))
    };
  }

  function faktorKerjaya(p) {
    var r = peranan(p);
    if (r.kerajaan && CONFIG.TAHAP_PENUH_MASA.indexOf(r.tahap) >= 0) { return 0; }
    if (r.mp || r.adun || (r.kerajaan && r.tahap === 'EXCO_NEGERI')) { return CONFIG.FAKTOR_WAKIL; }
    return 1;
  }

  /** Peringkat tertinggi jawatan parti yang dipegang ('cawangan' | 'bahagian' | 'pusat' | null). */
  function peringkatTertinggi(p) {
    var K = root.MyPolitikCalendar || modul('MyPolitikCalendar', 'calendar.js'), senarai = K && K.peringkatDipegang ? K.peringkatDipegang(p) : [];
    return ['pusat', 'bahagian', 'cawangan'].filter(function (x) { return senarai.indexOf(x) >= 0; })[0] || null;
  }

  /** v14.42: faktor gaji kerjaya = (1 + 3% setahun bekerja, maks 60%) x (1 + bonus pendidikan). Bulan bekerja direkod oleh pendapatan.js. */
  function pertumbuhan(p) {
    var N = CONFIG.NAIK, bk = Number(p && p.pendapatan && p.pendapatan.bulanKerja) || 0, tahun = Math.floor(bk / 12);
    var PD = modul('MyPolitikPendidikan', 'pendidikan.js'), td = null;
    try { td = PD && PD.getPendidikan ? PD.getPendidikan(p).tahap : null; } catch (e) { td = null; }
    var naik = Math.min(N.maks, N.tahun * tahun), didik = N.didik[td] || 0;
    return { tahun: tahun, naik: naik, didik: didik, tahap: td, faktor: (1 + naik) * (1 + didik) };
  }

  function pendapatan(p) {
    var kj = KERJAYA[latarBelakang(p)], f = faktorKerjaya(p), butiran = [], r = peranan(p), per = peringkatTertinggi(p), pt = pertumbuhan(p);
    var gaji = Math.round(kj.gaji * pt.faktor * f), PF = p && p.pro ? modul('MyPolitikProfesional', 'profesional.js') : null, pp = PF ? PF.pendapatan(p) : null;
    if (pp) { gaji = Math.round(pp.jumlah * f); kj = { nama: pp.nama }; pt = { naik: 0, didik: 0 }; }   // v16.49 (baris 158): kerja sebenar daripada laluan pengajian dan kerjaya
    butiran.push({ jenis: 'kerjaya', kerjaya: kj.nama, status: f === 0 ? 'dihentikan' : f < 1 ? '50%' : '', nama: 'Pendapatan kerjaya (' + kj.nama + (f === 0 ? ', dihentikan' : f < 1 ? ', 50%' : '') + ')', jumlah: gaji,
      nota: (pt.naik ? 'pengalaman +' + Math.round(pt.naik * 100) + '%' : '') + (pt.naik && pt.didik ? ' · ' : '') + (pt.didik ? 'pendidikan +' + Math.round(pt.didik * 100) + '%' : '') });
    var GJ = modul('MyPolitikGaji', 'gaji.js'), w = GJ && (r.adun || r.mp) ? GJ.wakil(p) : null;             // v16.42 (baris 138): kadar sebenar dan potongan
    if (w) {
      if (w.adun) { butiran.push({ jenis: 'elaun', nama: 'Gaji ADUN', jumlah: w.adun }); }
      if (w.mp) { butiran.push({ jenis: 'elaun', nama: 'Gaji Ahli Parlimen', jumlah: w.mp }); }
      if (w.caruman) { butiran.push({ jenis: 'kos', nama: 'Caruman gaji kepada parti', jumlah: -w.caruman }); }
      butiran.push({ jenis: 'kos', nama: 'Kos pusat khidmat rakyat', jumlah: -w.khidmat });
      if (w.cukai) { butiran.push({ jenis: 'kos', nama: 'Cukai pendapatan', jumlah: -w.cukai }); }
    }
    if (per) { butiran.push({ jenis: 'kos', nama: 'Kos operasi jawatan ' + per, jumlah: -CONFIG.KOS_OPERASI[per] }); }
    return { jumlah: butiran.reduce(function (a, b) { return a + b.jumlah; }, 0), butiran: butiran };
  }

  /** v8.14: elaun jawatan kerajaan (kabinet.js) yang dibayar berasingan setiap bulan. Dipaparkan dalam pratonton; BUKAN sebahagian pendapatan() supaya tidak dikira dua kali. */
  function elaunKabinet(p) {
    var K = KB(), kb = K && K.getKabinet ? K.getKabinet(p) : null, t = kb && kb.hasGovernmentRole && K.TAHAP ? K.TAHAP[kb.roleLevel] : null;
    var gj = t && K.gajiJawatan ? K.gajiJawatan(p, kb.roleLevel) : null;
    return t ? { myr: gj.kasar, bersih: gj.bersih, caruman: gj.caruman, cukai: gj.cukai, ip: t.elaun.ip, nama: t.nama } : null;
  }

  function konflikBulanan(p) {
    return latarBelakang(p) === 'peniaga' && peranan(p).kerajaan ? CONFIG.KONFLIK_KONTRAKTOR : 0;
  }

  return { KERJAYA: KERJAYA, CONFIG: CONFIG, latarBelakang: latarBelakang, faktorKerjaya: faktorKerjaya, pertumbuhan: pertumbuhan, pendapatan: pendapatan, elaunKabinet: elaunKabinet, konflikBulanan: konflikBulanan };
});
/* js/undo.js */
;/* ==========================================================================
   Nusa Politik — js/undo.js   (v8.15)
   Butang Undo: membatalkan SATU tindakan terakhir.
   Peraturan (cadangan yang diluluskan pengguna):
     - Skop: satu tindakan terakhir sahaja (gambar simpanan sebelum tindakan, bukan sejarah panjang).
     - Had: 3 undo setiap tahun dalam permainan. Percuma (tiada kos AP).
     - Mod Hardcore: dimatikan.
     - Dikunci jika keadaan permainan berubah selepas tindakan itu (Bulan Seterusnya, acara rawak,
       PRU, audit / pengisytiharan SPRM, tindakan lain): simpanan "akhir" tidak lagi sepadan.
     - Tindakan yang menghasilkan keputusan rawak (aduan disiplin, isu rawak) dikunci terus oleh pemanggil: kunci().
   Gambar simpanan: rentetan mentah localStorage bagi watak aktif, acara dan pencapaian.
   ANDAIAN: had 3 setahun dan skop satu tindakan ialah angka cadangan, bukan peraturan tetap.
   API
     mula(label)    ambil gambar SEBELUM tindakan
     tamat()        selepas bahagian segerak tindakan: jika keadaan berubah, simpan; jika tidak, buang
     keadaan(p)     { boleh, sebab, label, baki, had }
     ringkasBeza()  { ip, myr, ap } perubahan yang akan dibatalkan (untuk pengesahan)
     undo()         { ok, mesej | ralat }  (pemanggil memuat semula halaman)
     kunci()        buang gambar
     rawak()        tanda tindakan ini keputusan rawak (tiada undo)
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikUndo = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  var KEY = 'myPolitik_undo';
  var KUNCI_DATA = { player: 'myPolitik_player', events: 'myPolitik_events', pencapaian: 'myPolitik_pencapaian' };
  var CONFIG = { HAD_TAHUN: 3 };
  var tunggu = null;                                   // gambar sebelum tindakan yang sedang berjalan

  function S() { try { return root.localStorage || null; } catch (e) { return null; } }
  function baca(k) { var s = S(); try { return s ? s.getItem(k) : null; } catch (e) { return null; } }
  function tulis(k, v) { var s = S(); if (!s) { return false; } try { if (v === null || v === undefined) { s.removeItem(k); } else { s.setItem(k, v); } return true; } catch (e) { return false; } }
  function profil() { var raw = baca(KUNCI_DATA.player); try { return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
  function gambar() { var o = {}; Object.keys(KUNCI_DATA).forEach(function (j) { o[j] = baca(KUNCI_DATA[j]); }); return o; }
  function gabung(g) { return JSON.stringify([g.player, g.events, g.pencapaian]); }

  function rekod() { var raw = baca(KEY); try { var r = raw ? JSON.parse(raw) : null; return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } }
  function simpanRekod(r) { tulis(KEY, JSON.stringify(r)); }
  function hardcore(p) { return !!(p && p.settings && p.settings.difficultyLevel === 'HARDCORE'); }
  function gunaTahun(r, p) { return r && r.id === p.id && r.tahun === p.tahun ? (Number(r.guna) || 0) : 0; }

  function mula(label) {
    var p = profil();
    if (!p || p.tamat || hardcore(p)) { tunggu = null; return false; }
    tunggu = { id: p.id, tahun: p.tahun, label: String(label || 'Tindakan').slice(0, 60), sebelum: gambar() };
    return true;
  }

  function tamat() {
    var t = tunggu; tunggu = null;
    if (!t) { return false; }
    var p = profil();
    if (!p || p.id !== t.id) { return false; }
    if (t.rawak) { return false; }                                           // keputusan rawak: tidak boleh diulang
    var sekarang = gambar();
    if (gabung(sekarang) === gabung(t.sebelum)) { return false; }          // tindakan gagal / tiada perubahan: tiada undo digunakan
    var r = rekod();
    simpanRekod({ id: p.id, tahun: p.tahun, guna: gunaTahun(r, p), snap: { label: t.label, sebelum: t.sebelum, akhir: gabung(sekarang) } });
    return true;
  }

  /** Tandakan tindakan semasa (atau yang terakhir) sebagai keputusan rawak: tiada undo. Selamat dipanggil sebelum atau selepas tamat(). */
  function rawak() { if (tunggu) { tunggu.rawak = true; } else { kunci(); } }
  function kunci() { var r = rekod(); if (r.snap) { r.snap = null; simpanRekod(r); } }

  function keadaan(p) {
    p = p || profil();
    var had = CONFIG.HAD_TAHUN;
    if (!p) { return { boleh: false, sebab: 'Tiada watak.', label: '', baki: 0, had: had }; }
    var r = rekod(), baki = Math.max(0, had - gunaTahun(r, p));
    var o = { boleh: false, sebab: '', label: '', baki: baki, had: had, hardcore: hardcore(p) };
    if (hardcore(p)) { o.sebab = 'Mod Hardcore: undo dimatikan.'; return o; }
    if (p.tamat) { o.sebab = 'Kerjaya telah tamat.'; return o; }
    if (!r.snap || r.id !== p.id) { o.sebab = 'Tiada tindakan untuk dibatalkan.'; return o; }
    o.label = r.snap.label;
    if (gabung(gambar()) !== r.snap.akhir) { o.sebab = 'Tidak boleh undo: keadaan telah berubah selepas tindakan itu (bulan, acara, keputusan atau tindakan lain).'; return o; }
    if (baki <= 0) { o.sebab = 'Had undo tahun ini telah habis.'; return o; }
    o.boleh = true; return o;
  }

  function nilai(raw, k) { try { var p = JSON.parse(raw); return Number(p && p[k]) || 0; } catch (e) { return 0; } }
  /** Perubahan yang akan dibatalkan: nilai selepas tindakan tolak nilai sebelum. */
  function ringkasBeza() {
    var r = rekod(); if (!r.snap) { return null; }
    var now = baca(KUNCI_DATA.player), asal = r.snap.sebelum.player;
    return { ip: nilai(now, 'ip') - nilai(asal, 'ip'), myr: nilai(now, 'myr') - nilai(asal, 'myr'), ap: nilai(now, 'ap') - nilai(asal, 'ap') };
  }

  function undo() {
    var p = profil(), k = keadaan(p);
    if (!k.boleh) { return { ok: false, ralat: k.sebab || 'Tidak boleh undo.' }; }
    var r = rekod(), sebelum = r.snap.sebelum;
    Object.keys(KUNCI_DATA).forEach(function (j) { tulis(KUNCI_DATA[j], sebelum[j]); });
    simpanRekod({ id: r.id, tahun: r.tahun, guna: gunaTahun(r, p) + 1, snap: null });
    return { ok: true, mesej: 'Tindakan "' + r.snap.label + '" dibatalkan. Baki undo tahun ini: ' + Math.max(0, CONFIG.HAD_TAHUN - gunaTahun(r, p) - 1) + '.', label: r.snap.label };
  }

  return { CONFIG: CONFIG, mula: mula, tamat: tamat, kunci: kunci, rawak: rawak, keadaan: keadaan, ringkasBeza: ringkasBeza, undo: undo };
});
/* js/harta.js */
;/* ==========================================================================
   Nusa Politik — js/harta.js   (v8.13)
   Harta & Aset Peribadi (assetPortfolio), Cukai Terkumpul (taxEngine) dan Pengisytiharan Harta SPRM (assetDeclarationEvent).

   1. Aset: Hartanah (IP pasif sebulan), Agensi / Syarikat Media (kurangkan peluang krisis politik bulanan), Kenderaan Mewah / Jet
      (kurangkan Stress sebulan). Setiap aset dimiliki sekali, nilai tetap, kos penyelenggaraan 0.5% sebulan, jual pada 80%.
   2. Cukai: kekayaan bersih = tunai + nilai aset. Cukai tahunan ikut kurungan marginal; 1/12 dikumpul setiap bulan (tidak ditolak
      serta-merta) dan dilunaskan semasa pengisytiharan.
   3. Pengisytiharan Harta SPRM: wajib setiap 12 bulan atau apabila baru dilantik ke jawatan kerajaan. Bulan tidak boleh dimajukan
      sehingga dijawab.
        Telus  : bayar cukai terkumpul, Integriti Parti +15, Risiko Audit -15.
        Sembunyi (offshore): tunai dikekalkan, cukai dihapuskan; Risiko Audit +25 dan risiko tadbir urus +15 (pemegang jawatan kerajaan).
                 Setiap bulan peluang diaudit = Risiko Audit / 2 (%). Audit: bayar cukai dielak + denda 100%, Integriti -15, Reputasi -8.
   State: p.harta = { aset:{id:true}, cukaiTerkumpul, cukaiElak, tertunggak, risikoAudit, terakhir, akhir, menunggu, kerajaanDilihat, sejarah }.
   ANDAIAN: semua angka ialah penyeimbang simulasi, bukan peraturan cukai atau SPRM sebenar.

   API (window.MyPolitikHarta):
     ASET, CONFIG, KURUNGAN
     getHarta(p)              state yang disahkan
     katalog(p)               aset + status milik / boleh beli
     cukaiTahunan(bersih)     cukai tahunan ikut kurungan
     ringkasan(p)             tunai, nilaiAset, bersih, kadar, cukaiTerkumpul, kesan pasif, risikoAudit, menunggu
     faktorKrisis(p)          pengganda peluang krisis politik (1 = tiada kesan)
     naikTaraf(id)            bayar beza harga, aset lama diganti (rumah > banglo > kompleks)
     sewaBulanan(p)           jumlah sewa hartanah sebulan
     beli(id) / jual(id)      pulang { ok, mesej } atau { ok:false, ralat }
     pilihanDeklarasi(p)      pilihan Telus / Sembunyi
     isytihar(pilihId, o)     jawab pengisytiharan yang menunggu
     menunggu(p)              acara menunggu atau null
     prosesBulan(o)           dipanggil oleh calendar.js; pulang { peristiwa }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikHarta = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var ASET = [
    { id: 'rumah',  jenis: 'hartanah', ikon: '🏠', nama: 'Hartanah: Rumah teres', harga: 40000,  ip: 2, huraian: 'Disewakan kepada penyewa, +2 IP sebulan. Boleh dinaik taraf kepada Rumah banglo.' },
    { id: 'banglo', jenis: 'hartanah', ikon: '🏡', nama: 'Hartanah: Rumah banglo', harga: 100000, ip: 4, naikDari: 'rumah', huraian: 'Hanya melalui naik taraf Rumah teres. +4 IP sebulan. Boleh dinaik taraf kepada Kompleks perniagaan.' },
    { id: 'kompleks', jenis: 'hartanah', ikon: '🏬', nama: 'Hartanah: Kompleks perniagaan', harga: 250000, ip: 8, naikDari: 'banglo', huraian: 'Hanya melalui naik taraf Rumah banglo. +8 IP sebulan.' },
    { id: 'wisma',  jenis: 'hartanah', ikon: '🏢', nama: 'Hartanah: Wisma Pejabat', harga: 120000, ip: 6, huraian: 'Bangunan pejabat untuk gerak kerja anda, +6 IP sebulan.' },
    { id: 'agensi', jenis: 'media',    ikon: '📰', nama: 'Agensi Penerangan', harga: 30000,  imej: 0.25, huraian: 'Mengurangkan peluang krisis politik bulanan sebanyak 25%.' },
    { id: 'media',  jenis: 'media',    ikon: '📺', nama: 'Syarikat Media', harga: 90000,  imej: 0.45, huraian: 'Mengurangkan peluang krisis politik bulanan sebanyak 45%.' },
    { id: 'kereta', jenis: 'kenderaan', ikon: '🚗', nama: 'Kenderaan mewah', harga: 25000, stress: 2, huraian: 'Mengurangkan Stress 2 mata sebulan.' },
    { id: 'jet',    jenis: 'kenderaan', ikon: '🛩️', nama: 'Jet persendirian', harga: 150000, stress: 5, huraian: 'Mengurangkan Stress 5 mata sebulan.' },
    /* v17.05 (baris 351, 352, 356, 362, 366; mockup v17-aset-baharu). pend = pendapatan sebulan [min, maks]; naikNilai = perubahan nilai sebulan. */
    { id: 'pangsapuri', jenis: 'hartanah', ikon: '🏢', nama: 'Pangsapuri sewa', harga: 25000, baharu: 1, huraian: 'Sewa bulanan yang tetap.' },
    { id: 'dusun', jenis: 'hartanah', ikon: '🌴', nama: 'Dusun buah', harga: 18000, baharu: 1, tiadaSewa: 1, musim: { bulan: [6, 7, 12], myr: 900 }, huraian: 'Hasil hanya pada musim buah: bulan 6, 7 dan 12.' },
    { id: 'pantai', jenis: 'hartanah', ikon: '🏖️', nama: 'Rumah rehat pantai', harga: 90000, baharu: 1, tiadaSewa: 1, stress: 3, mewah: 1, huraian: 'Mengurangkan Stress 3 mata sebulan.' },
    { id: 'dobi', jenis: 'perniagaan', ikon: '🧺', nama: 'Dobi layan diri', harga: 15000, pend: [90, 130], huraian: 'Kecil dan stabil.' },
    { id: 'kopi', jenis: 'perniagaan', ikon: '☕', nama: 'Kedai kopi', harga: 20000, pend: [120, 300], huraian: 'Pendapatan berubah setiap bulan.' },
    { id: 'sawit', jenis: 'perniagaan', ikon: '🌾', nama: 'Ladang sawit kecil', harga: 70000, pend: [250, 900], huraian: 'Pendapatan mengikut harga sawit.' },
    { id: 'minyak', jenis: 'perniagaan', ikon: '⛽', nama: 'Stesen minyak', harga: 180000, pend: [1200, 1600], huraian: 'Pendapatan besar dan stabil.' },
    { id: 'hotel', jenis: 'perniagaan', ikon: '🏨', nama: 'Hotel bajet', harga: 220000, pend: [800, 2600], huraian: 'Untung semasa cuti, sunyi pada bulan biasa.' },
    { id: 'skuter', jenis: 'kenderaan', ikon: '🛵', nama: 'Skuter', harga: 3000, baharu: 1, belia: 1, naikNilai: -0.008, huraian: 'Orang muda suka pemimpin yang ringkas.' },
    { id: 'motor', jenis: 'kenderaan', ikon: '🏍️', nama: 'Motosikal berkuasa tinggi', harga: 30000, baharu: 1, belia: 3, mewah: 1, naikNilai: -0.008, huraian: 'Popular dalam kalangan belia.' },
    { id: 'bot', jenis: 'kenderaan', ikon: '🚤', nama: 'Bot rekreasi', harga: 60000, baharu: 1, stress: 3, mewah: 1, naikNilai: -0.008, huraian: 'Mengurangkan Stress 3 mata sebulan.' },
    { id: 'emas', jenis: 'koleksi', ikon: '🪙', nama: 'Emas', harga: 10000, naikNilai: 0.002, krisis: 0.012, huraian: 'Nilai naik lebih cepat semasa krisis.' },
    { id: 'jam', jenis: 'koleksi', ikon: '⌚', nama: 'Jam tangan mewah', harga: 12000, mewah: 1, naikNilai: 0.004, huraian: 'Nilai naik, tetapi rakyat perasan.' },
    { id: 'lukisan', jenis: 'koleksi', ikon: '🖼️', nama: 'Lukisan', harga: 25000, naikNilai: 0.003, huraian: 'Nilai naik perlahan.' },
    { id: 'setem', jenis: 'koleksi', ikon: '📮', nama: 'Koleksi setem lama', harga: 4000, naikNilai: 0.003, huraian: 'Simpanan nilai yang murah.' },
    /* v17.32 (baris 438, mockup v17-kecil-435-438). akar = Akar Umbi setiap Januari; tenang = tiada peristiwa pelanggan. */
    { id: 'kampung', jenis: 'hartanah', ikon: '🏚️', nama: 'Rumah kampung', harga: 12000, baharu: 1, tiadaSewa: 1, akar: 1, huraian: 'Tempat bertemu orang kampung. Akar Umbi +1 setahun.' },
    { id: 'inap', jenis: 'hartanah', ikon: '🛖', nama: 'Inap desa', harga: 45000, baharu: 1, tiadaSewa: 1, musim: { bulan: [3, 6, 9, 12], myr: 1600 }, huraian: 'Untung pada cuti sekolah: bulan 3, 6, 9 dan 12.' },
    { id: 'restoran', jenis: 'perniagaan', ikon: '🍽️', nama: 'Restoran', harga: 55000, pend: [200, 700], huraian: 'Untung besar, tetapi tidak menentu.' },
    { id: 'ikan', jenis: 'perniagaan', ikon: '🐟', nama: 'Kolam ternakan ikan', harga: 22000, pend: [80, 260], tenang: 1, huraian: 'Pendapatan mengikut harga pasar.' },
    { id: 'solar', jenis: 'perniagaan', ikon: '☀️', nama: 'Ladang solar', harga: 130000, pend: [900, 900], tenang: 1, huraian: 'Pendapatan tetap setiap bulan.' },
    { id: 'pacuan', jenis: 'kenderaan', ikon: '🚙', nama: 'Pacuan empat roda', harga: 35000, baharu: 1, akar: 1, naikNilai: -0.008, huraian: 'Mudah masuk ke pedalaman. Akar Umbi +1 setahun.' },
    { id: 'klasik', jenis: 'kenderaan', ikon: '🏎️', nama: 'Kereta klasik', harga: 48000, baharu: 1, mewah: 1, naikNilai: 0.003, huraian: 'Nilai naik perlahan, tetapi rakyat perasan.' },
    { id: 'kuda', jenis: 'kenderaan', ikon: '🐎', nama: 'Kuda', harga: 40000, baharu: 1, stress: 2, mewah: 1, naikNilai: -0.004, huraian: 'Mengurangkan Stress 2 mata sebulan. Kos jagaan setiap bulan.' },
    { id: 'keris', jenis: 'koleksi', ikon: '🗡️', nama: 'Koleksi keris lama', harga: 9000, naikNilai: 0.003, huraian: 'Warisan yang nilainya naik perlahan.' },
    { id: 'kamera', jenis: 'koleksi', ikon: '📷', nama: 'Koleksi kamera lama', harga: 6000, naikNilai: 0.003, huraian: 'Hobi yang menyimpan nilai.' }
  ];
  ASET.forEach(function (a) { if (/^(banglo|kereta|jet)$/.test(a.id)) { a.mewah = 1; } if (a.jenis === 'hartanah') { a.naikNilai = 0.003; a.krisis = -0.006; } });
  var KATEGORI = [['hartanah', '🏠', 'Hartanah'], ['perniagaan', '🏪', 'Perniagaan'], ['kenderaan', '🚗', 'Kenderaan'], ['koleksi', '💎', 'Koleksi'], ['media', '📺', 'Media']];
  /* Peristiwa aset: satu pada satu masa, luput selepas sebulan (pilihan 'biar'). */
  var ACARA = {
    sesak: { jenis: 'perniagaan', ikon: '📈', tajuk: 'sesak dengan pelanggan', isi: 'Pelanggan bertambah selepas gambar anda tular.', pilih: [['cawangan', '🏬', 'Buka cawangan kedua', 'Pendapatan dua kali ganda'], ['jamu', '🎁', 'Jamu orang kampung percuma', 'Akar Umbi +3'], ['biar', '👌', 'Biarkan', 'Pendapatan +10%, 3 bulan']] },
    pekerja: { jenis: 'perniagaan', ikon: '🧑‍🍳', tajuk: 'kekurangan pekerja', isi: 'Dua pekerja terbaik mahu berhenti.', pilih: [['gaji', '💵', 'Naikkan gaji mereka', 'Reputasi +1'], ['biar', '🤷', 'Biarkan mereka pergi', 'Pendapatan −50%, 3 bulan']] },
    banjir: { jenis: 'hartanah', ikon: '🌧️', tajuk: 'dinaiki air banjir', isi: 'Lantai dan pendawaian perlu dibaiki.', pilih: [['baiki', '🔧', 'Baiki segera', 'Sewa tidak terjejas'], ['biar', '⏳', 'Tangguhkan', 'Tiada sewa, 3 bulan']] },
    sewa: { jenis: 'hartanah', ikon: '📭', tajuk: 'penyewa tidak membayar', isi: 'Penyewa anda baru kehilangan kerja.', pilih: [['masa', '🤝', 'Beri masa sebulan', 'Akar Umbi +2'], ['halau', '🚪', 'Cari penyewa baharu', 'Reputasi −1'], ['biar', '⏳', 'Tunggu sahaja', 'Tiada sewa, 2 bulan']] }
  };
  var KURUNGAN = [{ dari: 0, hingga: 50000, kadar: 0 }, { dari: 50000, hingga: 200000, kadar: 0.01 }, { dari: 200000, hingga: 500000, kadar: 0.02 }, { dari: 500000, hingga: 1e15, kadar: 0.03 }];
  var CONFIG = {
    SEWA: 0.009, JUAL: 0.8, PENYELENGGARAAN: 0.005, KITARAN: 12,
    TELUS: { skor: 15, risikoAudit: -15 },
    SEMBUNYI: { risikoAudit: 25, risikoTadbir: 15 },
    ACARA: 0.14, CAWANGAN: 0.75, JAMU: 500, GAJI: 0.04, BAIKI: 0.05, KRISIS_NIAGA: 0.6, KOLEKSI_JUAL: 0.95, MEWAH: { setiap: 17, had: 60, pop: -1, reputasi: -1 }, AMANAH: { potong: 0.2, risiko: 2 }, AUDIT: { bahagi: 2, denda: 1, skor: -15, reputasi: -8, selepas: 10 }
  };

  function dasar() { return { aset: {}, cukaiTerkumpul: 0, cukaiElak: 0, tertunggak: 0, risikoAudit: 0, terakhir: 0, akhir: '', menunggu: null, kerajaanDilihat: false, sejarah: [] }; }
  function getHarta(p) {
    var h = p && p.harta && typeof p.harta === 'object' ? p.harta : {}, o = dasar();
    ASET.forEach(function (a) { if (h.aset && h.aset[a.id]) { o.aset[a.id] = true; } });
    ['cukaiTerkumpul', 'cukaiElak', 'tertunggak', 'terakhir'].forEach(function (k) { o[k] = Math.max(0, Math.round(Number(h[k]) || 0)); });
    o.risikoAudit = clamp(Math.round(Number(h.risikoAudit) || 0), 0, 100);
    o.akhir = String(h.akhir || ''); o.kerajaanDilihat = !!h.kerajaanDilihat;
    o.menunggu = h.menunggu && typeof h.menunggu === 'object' ? { sebab: String(h.menunggu.sebab || 'kitaran'), tahun: h.menunggu.tahun, bulan: h.menunggu.bulan } : null;
    ['nilai', 'boost', 'cawangan'].forEach(function (f) { o[f] = {}; ASET.forEach(function (a) { if (o.aset[a.id] && h[f] && h[f][a.id]) { o[f][a.id] = h[f][a.id]; } }); }); o.amanah = !!h.amanah; o.acara = h.acara && ACARA[h.acara.id] && o.aset[h.acara.aset] ? { id: h.acara.id, aset: h.acara.aset, i: Number(h.acara.i) || 0 } : null; o.niagaLalu = Number(h.niagaLalu) || 0;   // v17.05
    o.sejarah = Array.isArray(h.sejarah) ? h.sejarah.slice(-10) : [];
    return o;
  }
  function simpan(h, kesan, opts) {
    opts = opts || {}; var patch = Object.assign({ harta: h }, opts.patch || {});
    return S().applyEffects(kesan || {}, { kiraTindakan: false, pindahan: !!opts.pindahan, tanpaKesukaran: !!opts.tanpaKesukaran, patch: patch, log: opts.log });
  }
  function rekod(h, p, jenis, mesej) { h.sejarah = h.sejarah.concat([{ jenis: jenis, mesej: mesej, tahun: p.tahun, bulan: p.bulan }]).slice(-10); }

  /** v17.05: nilai semasa satu aset (harga asas x perubahan nilai + cawangan). */
  function nilaiSatu(h, a) { return Math.round(a.harga * (Number(h.nilai && h.nilai[a.id]) || 1) * (h.cawangan && h.cawangan[a.id] ? 1 + CONFIG.CAWANGAN : 1)); }
  function hargaJual(h, a) { return Math.round(nilaiSatu(h, a) * (a.jenis === 'koleksi' ? CONFIG.KOLEKSI_JUAL : CONFIG.JUAL)); }
  function nilaiAset(h) { return ASET.reduce(function (a, x) { return a + (h.aset[x.id] ? nilaiSatu(h, x) : 0); }, 0); }
  function cukaiTahunan(bersih) {
    bersih = Math.max(0, Number(bersih) || 0);
    return Math.round(KURUNGAN.reduce(function (t, k) { return t + Math.max(0, Math.min(bersih, k.hingga) - k.dari) * k.kadar; }, 0));
  }
  function kadarMarginal(bersih) { var k = KURUNGAN.filter(function (x) { return bersih > x.dari && bersih <= x.hingga; })[0]; return k ? k.kadar : (bersih > KURUNGAN[0].hingga ? KURUNGAN[KURUNGAN.length - 1].kadar : 0); }
  function kosAset(a) { return a.jenis === 'perniagaan' || a.jenis === 'koleksi' ? 0 : Math.round(a.harga * CONFIG.PENYELENGGARAAN); }
  function sewaAset(a) { return a.jenis === 'hartanah' && !a.tiadaSewa ? Math.round(a.harga * CONFIG.SEWA) : 0; }
  function kesanPasif(h) {
    var o = { ip: 0, stress: 0, imej: 0, kos: 0, sewa: 0, niaga: 0, mewah: 0 };
    ASET.forEach(function (a) {
      if (!h.aset[a.id]) { return; }
      o.ip += a.ip || 0; o.stress += a.stress || 0; o.imej = Math.max(o.imej, a.imej || 0); o.kos += kosAset(a); o.sewa += h.boost && h.boost[a.id] && h.boost[a.id].k === 0 ? 0 : sewaAset(a); if (a.pend) { o.niaga += Math.round((a.pend[0] + a.pend[1]) / 2 * (h.cawangan && h.cawangan[a.id] ? 2 : 1) * (h.amanah ? 1 - CONFIG.AMANAH.potong : 1)); } if (a.mewah) { o.mewah++; }
    });
    return o;
  }
  function faktorKrisis(p) { return 1 - kesanPasif(getHarta(p)).imej; }
  function SPm() { return modul('MyPolitikSPRM', 'sprm.js'); }
  function KWn(p) { var K = modul('MyPolitikKewangan', 'kewangan.js'); return K && K.nilaiBersih && p ? K.nilaiBersih(p) : 0; }   // v14.39: bank + saham - pinjaman
  function pegangKerajaan(p) { var K = KB(); return !!(K && K.getKabinet && K.getKabinet(p).hasGovernmentRole); }
  function menunggu(p) { return getHarta(p).menunggu; }

  function ringkasan(p) {
    var h = getHarta(p), nilai = nilaiAset(h), tunai = Number(p && p.myr) || 0, kw = KWn(p), bersih = Math.max(0, tunai + nilai + kw), ps = kesanPasif(h), kini = idx(p);
    var baki = h.terakhir ? Math.max(0, CONFIG.KITARAN - (kini - h.terakhir)) : CONFIG.KITARAN;
    return { tunai: tunai, nilaiAset: nilai, kewangan: kw, bersih: bersih, kadar: kadarMarginal(bersih), cukaiTahunan: cukaiTahunan(bersih), cukaiTerkumpul: h.cukaiTerkumpul, tertunggak: h.tertunggak,
      pasif: ps, risikoAudit: h.risikoAudit, cukaiElak: h.cukaiElak, bulanBaki: baki, menunggu: h.menunggu, kerajaan: pegangKerajaan(p) };
  }

  function katalog(p) {
    var h = getHarta(p), tunai = Number(p && p.myr) || 0;
    return ASET.map(function (a) {
      var milik = !!h.aset[a.id], dari = a.naikDari ? cariAset(a.naikDari) : null, beza = dari ? a.harga - dari.harga : 0;
      var boleh = !milik && !a.naikDari && tunai >= a.harga && !h.menunggu;
      var naik = !!(dari && !milik && h.aset[dari.id]), bolehNaik = naik && tunai >= beza && !h.menunggu;
      var seterusnya = ASET.filter(function (x) { return x.naikDari === a.id; })[0] || null;
      return Object.assign({}, a, { milik: milik, boleh: boleh, sewa: sewaAset(a), naik: naik, bolehNaik: bolehNaik, beza: beza, naikSebab: naik && !bolehNaik ? (h.menunggu ? 'Jawab Pengisytiharan Harta dahulu.' : 'Dana tidak mencukupi (perlu ' + rm(beza) + ').') : '',
        naikKe: seterusnya ? seterusnya.id : '', sebab: milik ? '' : h.menunggu ? 'Jawab Pengisytiharan Harta dahulu.' : tunai < a.harga ? 'Dana tidak mencukupi (perlu ' + rm(a.harga) + ').' : '',
        nilai: nilaiSatu(h, a), cawangan: !!h.cawangan[a.id], jual: milik ? hargaJual(h, a) : Math.round(a.harga * CONFIG.JUAL), kos: kosAset(a) });
    });
  }
  function cariAset(id) { return ASET.filter(function (a) { return a.id === id; })[0] || null; }

  function beliaPatch(p, n) { var M = n ? modul('MyPolitikMedia', 'media.js') : null; if (!M || !M.getMedia) { return {}; } var d = JSON.parse(JSON.stringify(M.getMedia(p))); d.belia = clamp((Number(d.belia) || 0) + n, 0, 100); return { media: d }; }
  function beli(id) {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var a = cariAset(id), h = getHarta(p); if (!a) { return { ok: false, ralat: 'Aset tidak dikenali.' }; }
    if (h.menunggu) { return { ok: false, ralat: 'Jawab Pengisytiharan Harta SPRM dahulu.' }; }
    if (h.aset[id]) { return { ok: false, ralat: 'Anda sudah memiliki aset ini.' }; }
    if (a.naikDari) { return { ok: false, ralat: 'Aset ini hanya boleh diperoleh melalui naik taraf.' }; }
    if ((Number(p.myr) || 0) < a.harga) { return { ok: false, ralat: 'Dana tidak mencukupi (perlu ' + rm(a.harga) + ').' }; }
    h.aset[id] = true; rekod(h, p, 'beli', 'Membeli ' + a.nama);
    var r = simpan(h, { myr: -a.harga }, { pindahan: true, patch: beliaPatch(p, a.belia), log: { tindakan: 'harta_beli', nama: 'Membeli ' + a.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: 'Membeli ' + a.nama + ' (' + rm(a.harga) + '). Kos penyelenggaraan ' + rm(kosAset(a)) + ' sebulan' + (sewaAset(a) ? ', sewa ' + rm(sewaAset(a)) + ' sebulan.' : '.') } : { ok: false, ralat: r.ralat };
  }
  function jual(id) {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var a = cariAset(id), h = getHarta(p); if (!a) { return { ok: false, ralat: 'Aset tidak dikenali.' }; }
    if (!h.aset[id]) { return { ok: false, ralat: 'Anda tidak memiliki aset ini.' }; }
    var hasil = hargaJual(h, a), asas = hasil === Math.round(a.harga * CONFIG.JUAL);
    delete h.aset[id]; delete h.nilai[id]; delete h.boost[id]; delete h.cawangan[id]; if (h.acara && h.acara.aset === id) { h.acara = null; } rekod(h, p, 'jual', 'Menjual ' + a.nama);
    var r = simpan(h, { myr: hasil }, { pindahan: true, patch: beliaPatch(p, a.belia ? -a.belia : 0), log: { tindakan: 'harta_jual', nama: 'Menjual ' + a.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: 'Menjual ' + a.nama + ' pada ' + rm(hasil) + (asas ? ' (80% harga beli).' : '.') } : { ok: false, ralat: r.ralat };
  }

  function naikTaraf(id) {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var a = cariAset(id), h = getHarta(p); if (!a || !a.naikDari) { return { ok: false, ralat: 'Aset ini tiada naik taraf.' }; }
    var dari = cariAset(a.naikDari);
    if (h.menunggu) { return { ok: false, ralat: 'Jawab Pengisytiharan Harta SPRM dahulu.' }; }
    if (h.aset[id]) { return { ok: false, ralat: 'Anda sudah memiliki aset ini.' }; }
    if (!h.aset[dari.id]) { return { ok: false, ralat: 'Perlu memiliki ' + dari.nama + ' dahulu.' }; }
    var beza = a.harga - dari.harga;
    if ((Number(p.myr) || 0) < beza) { return { ok: false, ralat: 'Dana tidak mencukupi (perlu ' + rm(beza) + ').' }; }
    delete h.aset[dari.id]; delete h.nilai[dari.id]; delete h.boost[dari.id]; h.aset[id] = true; rekod(h, p, 'naik', 'Menaik taraf ' + dari.nama + ' kepada ' + a.nama);
    var r = simpan(h, { myr: -beza }, { pindahan: true, log: { tindakan: 'harta_naik', nama: 'Menaik taraf kepada ' + a.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: 'Menaik taraf kepada ' + a.nama + ' (bayar beza ' + rm(beza) + '). Sewa ' + rm(sewaAset(a)) + ' sebulan.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- Pengisytiharan Harta SPRM ---------- */
  function pilihanDeklarasi(p) {
    var h = getHarta(p), t = h.cukaiTerkumpul + h.tertunggak, bayar = Math.min(Number(p.myr) || 0, t), kerajaan = pegangKerajaan(p);
    return [
      { id: 'telus', label: '🤝 Pengisytiharan 100% Telus', boleh: true,
        ringkas: 'Bayar ' + rm(bayar) + (t > bayar ? ' (baki ' + rm(t - bayar) + ' ditangguh)' : '') + ', Integriti Parti +' + CONFIG.TELUS.skor + ', Risiko SPRM ' + CONFIG.TELUS.risikoAudit },
      { id: 'sembunyi', label: '🏝️ Sembunyi Aset (Offshore)', boleh: true,
        ringkas: 'Tunai dikekalkan, cukai ' + rm(t) + ' dielak, Risiko SPRM +' + CONFIG.SEMBUNYI.risikoAudit }
    ];
  }

  function isytihar(pilihId) {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var h = getHarta(p); if (!h.menunggu) { return { ok: false, ralat: 'Tiada pengisytiharan menunggu.' }; }
    var jumlah = h.cukaiTerkumpul + h.tertunggak, I = IG(), mesej, r;
    if (pilihId === 'telus') {
      var bayar = Math.min(Number(p.myr) || 0, jumlah);
      h.tertunggak = jumlah - bayar; h.cukaiTerkumpul = 0; h.cukaiElak = 0;
      h.terakhir = idx(p); h.menunggu = null; mesej = 'Pengisytiharan telus: cukai ' + rm(bayar) + ' dibayar, Integriti Parti +' + CONFIG.TELUS.skor + (h.tertunggak ? '. Baki ' + rm(h.tertunggak) + ' ditangguh.' : '.');
      rekod(h, p, 'telus', mesej);
      r = simpan(h, bayar ? { myr: -bayar } : {}, { pindahan: true, log: { tindakan: 'harta_isytihar', nama: 'Pengisytiharan Harta SPRM (telus)', peringkat: 'ahli' } });
      if (!r.ok) { return { ok: false, ralat: r.ralat }; }
      if (I && I.ubahSkor) { I.ubahSkor(CONFIG.TELUS.skor, 'Pengisytiharan harta telus'); }
      if (SPm() && SPm().tambah) { SPm().tambah(CONFIG.TELUS.risikoAudit, 'aset'); }   // v14.47: Risiko SPRM tunggal
      return { ok: true, pilihan: 'telus', mesej: mesej };
    }
    if (pilihId === 'sembunyi') {
      h.cukaiElak += jumlah; h.cukaiTerkumpul = 0; h.tertunggak = 0;
      h.terakhir = idx(p); h.menunggu = null; mesej = 'Aset disembunyikan di luar negara. Cukai ' + rm(jumlah) + ' dielak. Risiko SPRM +' + CONFIG.SEMBUNYI.risikoAudit + '.';
      rekod(h, p, 'sembunyi', mesej);
      r = simpan(h, {}, { log: { tindakan: 'harta_isytihar', nama: 'Pengisytiharan Harta SPRM (sembunyi aset)', peringkat: 'ahli' } });
      if (!r.ok) { return { ok: false, ralat: r.ralat }; }
      if (SPm() && SPm().tambah) { SPm().tambah(CONFIG.SEMBUNYI.risikoAudit, 'aset', 'aset disembunyikan semasa pengisytiharan harta'); }   // v14.47
      return { ok: true, pilihan: 'sembunyi', mesej: mesej };
    }
    return { ok: false, ralat: 'Pilihan tidak sah.' };
  }

  /* ---------- v17.05: peristiwa aset, pemegang amanah, gaya hidup ---------- */
  function acara(p) {
    var h = getHarta(p), x = h.acara; if (!x) { return null; } var A = ACARA[x.id], a = cariAset(x.aset);
    return { id: x.id, aset: a, ikon: A.ikon, tajuk: A.tajuk, isi: A.isi, pilih: A.pilih.map(function (z) { var kos = kosAcara(a, z[0]); return { id: z[0], ikon: z[1], nama: z[2], kesan: z[3], kos: kos, boleh: (Number(p.myr) || 0) >= kos }; }) };
  }
  function kosAcara(a, k) { return k === 'cawangan' ? Math.round(a.harga * CONFIG.CAWANGAN) : k === 'jamu' ? CONFIG.JAMU : k === 'gaji' ? Math.max(300, Math.round(a.harga * CONFIG.GAJI)) : k === 'baiki' ? Math.max(500, Math.round(a.harga * CONFIG.BAIKI)) : 0; }
  function terapAcara(h, k, i) {   // mengubah h; pulang { kesan, mesej }
    var x = h.acara, id = x.aset, kes = {}, m = ''; h.acara = null; if (k === 'cawangan') { h.cawangan[id] = true; m = 'Cawangan kedua dibuka. Pendapatan dua kali ganda.'; } else if (k === 'jamu') { kes.kesetiaan = { akarUmbi: 3 }; m = 'Orang kampung berterima kasih. Akar Umbi +3.'; } else if (k === 'gaji') { kes.reputasi = 1; m = 'Pekerja kekal bersama anda. Reputasi +1.'; } else if (k === 'baiki') { m = 'Hartanah anda sudah dibaiki.'; }
    else if (k === 'masa') { h.boost[id] = { k: 0, h: i + 1 }; kes.kesetiaan = { akarUmbi: 2 }; m = 'Penyewa berterima kasih. Akar Umbi +2.'; } else if (k === 'halau') { kes.reputasi = -1; m = 'Penyewa baharu dijumpai. Reputasi −1.'; }
    else { h.boost[id] = x.id === 'sesak' ? { k: 1.1, h: i + 3 } : x.id === 'pekerja' ? { k: 0.5, h: i + 3 } : { k: 0, h: i + (x.id === 'sewa' ? 2 : 3) }; m = 'Anda membiarkan perkara itu.'; } return { kesan: kes, mesej: m };
  }
  function jawabAcara(k) {
    var p = S().loadPlayer(), x = acara(p), z = x && x.pilih.filter(function (q) { return q.id === k; })[0]; if (!z) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (!z.boleh) { return { ok: false, ralat: 'Dana tidak mencukupi (perlu ' + rm(z.kos) + ').' }; }
    var h = getHarta(p), t = terapAcara(h, k, idx(p)); if (z.kos) { t.kesan.myr = -z.kos; } var r = simpan(h, t.kesan, { pindahan: true, log: { tindakan: 'harta_acara', nama: x.aset.nama + ': ' + z.nama, peringkat: 'ahli' } }); return r.ok ? { ok: true, mesej: t.mesej } : { ok: false, ralat: r.ralat };
  }
  function niagaAda(h) { return ASET.some(function (a) { return a.pend && h.aset[a.id]; }); }
  /** Konflik kepentingan: perniagaan semasa memegang jawatan kerajaan. */
  function konflik(p) { var h = getHarta(p); return { ada: niagaAda(h) && pegangKerajaan(p), amanah: h.amanah }; }
  function tukarAmanah(ya) { var p = S().loadPlayer(), h = getHarta(p); if (ya && !niagaAda(h)) { return { ok: false, ralat: 'Anda tiada perniagaan.' }; } h.amanah = !!ya; var r = simpan(h, {}, {}); return r.ok ? { ok: true, mesej: ya ? 'Perniagaan diurus oleh pemegang amanah. Pendapatan −20%.' : 'Anda mengurus perniagaan sendiri.' } : { ok: false, ralat: r.ralat }; }
  function berjawatan(p) { var P = modul('MyPolitikPRU', 'pru.js'); return pegangKerajaan(p) || !!(P && P.semuaStatus && P.semuaStatus(p).some(function (s) { return s.jenis === 'MP' || s.jenis === 'ADUN'; })); }
  function gaya(p) { var n = kesanPasif(getHarta(p)).mewah, v = Math.min(100, n * CONFIG.MEWAH.setiap); return { n: n, nilai: v, tinggi: v >= CONFIG.MEWAH.had, kena: v >= CONFIG.MEWAH.had && berjawatan(p), kerajaan: pegangKerajaan(p) }; }

  /* ---------- Proses bulanan ---------- */
  function prosesBulan(o) {
    o = o || {};
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var h = getHarta(p), kunciBulan = p.tahun + '-' + p.bulan, kini = idx(p);
    if (h.akhir === kunciBulan) { return { peristiwa: ev }; }
    var ps = kesanPasif(h), kesan = {}, rng = o.rng || Sv.rngBerbenih(String(p.id) + '|harta|' + kunciBulan), kerajaan = pegangKerajaan(p);
    if (!h.terakhir) { h.terakhir = kini; }
    /* v17.05: perubahan nilai, pendapatan perniagaan, musim, peristiwa */
    var kr = p.krisisNegara && p.krisisNegara.aktif, kn = kr && kr.fasa !== 'amaran' && /^(meleset|ringgit|tenaga|wabak|rusuhan)$/.test(kr.id), niaga = 0, r2 = Sv.rngBerbenih(String(p.id) + '|niaga|' + kunciBulan), bulanN = parseInt(p.bulan, 10), kesA = {};
    if (h.acara && kini > h.acara.i) { kesA = terapAcara(h, 'biar', kini - 1).kesan; } ps = kesanPasif(h);
    ASET.forEach(function (a) {
      if (!h.aset[a.id]) { return; } if (a.naikNilai) { h.nilai[a.id] = Math.round(clamp((h.nilai[a.id] || 1) * (1 + (kn && a.krisis ? a.krisis : a.naikNilai)), 0.4, 3) * 10000) / 10000; }
      var bs = h.boost[a.id], kb = bs && bs.h >= kini ? bs.k : 1; if (bs && bs.h <= kini) { delete h.boost[a.id]; }
      if (a.pend) { niaga += Math.round((a.pend[0] + r2() * (a.pend[1] - a.pend[0])) * kb * (h.cawangan[a.id] ? 2 : 1) * (kn ? CONFIG.KRISIS_NIAGA : 1) * (h.amanah ? 1 - CONFIG.AMANAH.potong : 1)); } if (a.musim && a.musim.bulan.indexOf(bulanN) >= 0) { niaga += a.musim.myr; }
    });
    h.niagaLalu = niaga; if (h.amanah && !niagaAda(h)) { h.amanah = false; }
    if (!h.acara && !h.menunggu && !(p.pru && p.pru.aktif)) {
      var cal = ASET.filter(function (a) { return h.aset[a.id] && !h.boost[a.id] && !a.tenang && (a.pend || sewaAset(a)); }); if (cal.length && r2() < CONFIG.ACARA) { var ca = cal[Math.floor(r2() * cal.length)], ac = ca.pend ? (r2() < 0.6 && !h.cawangan[ca.id] ? 'sesak' : 'pekerja') : [10, 11, 12, 1].indexOf(bulanN) >= 0 && r2() < 0.6 ? 'banjir' : 'sewa'; h.acara = { id: ac, aset: ca.id, i: kini }; ev.push({ jenis: 'harta', mesej: ACARA[ac].ikon + ' ' + ca.nama + ': ' + ACARA[ac].tajuk + '. Jawab di Profil › Harta.' }); }
    }
    var gy = gaya(p); if (gy.kena) { if (gy.kerajaan && KB() && KB().laras) { KB().laras({ pop: CONFIG.MEWAH.pop }); } else if (kini % 3 === 0) { kesan.reputasi = CONFIG.MEWAH.reputasi; } }
    if (kerajaan && niagaAda(h) && !h.amanah) { var SPk = SPm(); if (SPk && SPk.tambah) { h._konflik = true; } }
    if (kesA.kesetiaan) { kesan.kesetiaan = kesA.kesetiaan; } var akA = bulanN === 1 ? ASET.reduce(function (t, a) { return t + (h.aset[a.id] ? a.akar || 0 : 0); }, 0) : 0; if (akA) { kesan.kesetiaan = Object.assign({}, kesan.kesetiaan); kesan.kesetiaan.akarUmbi = (Number(kesan.kesetiaan.akarUmbi) || 0) + akA; }
    /* 1. kesan pasif aset */
    var kos = Math.min(ps.kos, Math.max(0, (Number(p.myr) || 0) + ps.sewa));
    if (ps.ip) { kesan.ip = ps.ip; }
    if (kos || ps.sewa || niaga) { kesan.myr = ps.sewa - kos + niaga; } var kf = !!h._konflik; delete h._konflik;
    /* 2. cukai terkumpul: 1/12 cukai tahunan atas kekayaan bersih (selepas penyelenggaraan) */
    var bersih = Math.max(0, (Number(p.myr) || 0) + ps.sewa - kos + nilaiAset(h) + KWn(p));   // v14.39: termasuk bank dan saham
    h.cukaiTerkumpul += Math.round(cukaiTahunan(bersih) / CONFIG.KITARAN);
    /* 3. audit SPRM bagi aset yang disembunyikan */
    var auditDenda = null, kesanAudit = null;
    if (false && h.cukaiElak > 0 && rng() < h.risikoAudit / CONFIG.AUDIT.bahagi / 100) {   // v14.47: digantikan Audit SPRM tunggal (sprm.js)
      var jumlahAudit = Math.round(h.cukaiElak * (1 + CONFIG.AUDIT.denda)), bayar = Math.min(Math.max(0, (Number(p.myr) || 0) + ps.sewa - kos), jumlahAudit);
      auditDenda = jumlahAudit; kesan.myr = (kesan.myr || 0) - bayar; h.tertunggak += jumlahAudit - bayar; h.cukaiElak = 0; h.risikoAudit = CONFIG.AUDIT.selepas;
      kesan.reputasi = CONFIG.AUDIT.reputasi; kesanAudit = jumlahAudit;
      var m = 'Audit SPRM menemui aset yang disembunyikan! Cukai dan denda ' + rm(jumlahAudit) + ' (Integriti Parti ' + CONFIG.AUDIT.skor + ', Reputasi ' + CONFIG.AUDIT.reputasi + ').';
      rekod(h, p, 'audit', m); ev.push({ jenis: 'harta_audit', mesej: m });
    }
    /* 4. pengisytiharan wajib: setiap 12 bulan atau baru dilantik ke jawatan kerajaan */
    if (!h.menunggu) {
      var sebab = null;
      if (kerajaan && !h.kerajaanDilihat) { sebab = 'kerajaan'; }
      else if (kini - h.terakhir >= CONFIG.KITARAN) { sebab = 'kitaran'; }
      if (sebab) {
        h.menunggu = { sebab: sebab, tahun: p.tahun, bulan: p.bulan };
        ev.push({ jenis: 'harta_isytihar', mesej: sebab === 'kerajaan' ? 'Anda dilantik ke jawatan kerajaan. Pengisytiharan Harta SPRM diwajibkan.' : 'Tiba masa Pengisytiharan Harta SPRM tahunan.' });
      }
    }
    h.kerajaanDilihat = kerajaan; h.akhir = kunciBulan;
    var r = simpan(h, kesan, { tanpaKesukaran: true, pindahan: true, log: kos || ps.ip || ps.sewa || niaga ? { tindakan: 'harta_bulanan', nama: 'Aset: ' + (ps.ip ? '+' + ps.ip + ' IP, ' : '') + (ps.sewa ? 'sewa ' + rm(ps.sewa) + ', ' : '') + (niaga ? 'perniagaan ' + rm(niaga) + ', ' : '') + 'penyelenggaraan ' + rm(kos), peringkat: 'bulan' } : undefined });
    if (!r.ok) { return { peristiwa: [] }; }
    if (kf) { SPm().tambah(CONFIG.AMANAH.risiko, 'aset'); }   // v17.05: konflik kepentingan
    if (ps.stress && ST() && ST().laras) { ST().laras({ stress: -ps.stress }); }
    if (kesanAudit && IG() && IG().ubahSkor) { IG().ubahSkor(CONFIG.AUDIT.skor, 'Audit SPRM: aset disembunyikan'); }
    return { peristiwa: ev };
  }

  return { KATEGORI: KATEGORI, ACARA: ACARA, acara: acara, jawabAcara: jawabAcara, konflik: konflik, tukarAmanah: tukarAmanah, gaya: gaya, ASET: ASET, CONFIG: CONFIG, KURUNGAN: KURUNGAN, getHarta: getHarta, katalog: katalog, cukaiTahunan: cukaiTahunan, ringkasan: ringkasan, faktorKrisis: faktorKrisis,
    beli: beli, jual: jual, naikTaraf: naikTaraf, sewaBulanan: function (p) { return kesanPasif(getHarta(p)).sewa; }, pilihanDeklarasi: pilihanDeklarasi, isytihar: isytihar, menunggu: menunggu, prosesBulan: prosesBulan };
});
/* js/kewangan.js */
;/* ==========================================================================
   Nusa Politik — js/kewangan.js   (v14.39, maklum balas baris 44, mockup dipersetujui) — Fasa 1: Bank, Saham, Pendapatan tambahan
   Sub-tab dalam tab 💰 Harta (js/kewangan-ui.js). Fasa 2 (v14.40): rasuah besar, siasatan SPRM, mahkamah, penjara.
     🏦 Bank Nusa (rekaan): akaun simpanan 3% setahun (faedah bulanan), simpanan tetap 12 bulan 4.5% (keluar awal = tiada faedah),
        pinjaman peribadi 7% setahun, 36 ansuran (had = 12 x elaun + 50% nilai aset); gagal bayar 3 bulan: Reputasi -5, aset dilelong.
     📈 Bursa Nusa: 6 kaunter rekaan, harga bulanan (sektor + turun naik), dividen Disember, yuran broker 0.3%, lot 100 unit.
        Maklumat dalaman (Menteri / TPM / PM): petunjuk 15% sebulan; beli bulan itu = untung +20-40% bulan depan, risiko tadbir urus +20.
     💼 Pendapatan: ceramah berbayar (2 AP), buku / memoir (3 AP, royalti 24 bulan), pengarah syarikat (pemegang jawatan kerajaan:
        risiko tadbir urus +5 sebulan), perunding swasta (bukan pemegang jawatan kerajaan; Sokongan Akar Umbi -1 sebulan).
   Wang bank dan saham dikira dalam kekayaan bersih (cukai dan pengisytiharan harta, js/harta.js).
   State p.kw = { bank:{simpanan, tetap:{jumlah, matang}|null, pinjaman:{baki, ansuran, tunggak}|null}, saham:{harga, ubah, pegang, kos, tip, dalam},
                  pendapatan:{ceramah, buku:{baki}|null, pengarah, perunding}, akhir }
   ANDAIAN: bank, syarikat dan semua nilai ialah rekaan / anggaran permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKewangan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function H() { return modul('MyPolitikHarta', 'harta.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function wang(n) { return Math.round((Number(n) || 0) * 100) / 100; }

  var CONFIG = {
    BANK: { simpanan: 0.03, tetap: 0.045, tetapBulan: 12, pinjaman: 0.07, tempoh: 36, hadElaun: 12, hadAset: 0.5, tunggak: 3, reputasi: -5, minTetap: 1000 },
    SAHAM: { lot: 100, yuran: 0.003, tipPeluang: 0.15, tipMin: 0.2, tipMaks: 0.4, risikoDalam: 20 },
    KAUNTER: [
      { id: 'petro', ikon: '🛢️', nama: 'Petro Ufuk', sektor: 'Tenaga', harga: 4.00, drift: 0.004, vol: 0.06, dividen: 0.05 },
      { id: 'sawit', ikon: '🌴', nama: 'Sawit Raya', sektor: 'Perladangan', harga: 2.80, drift: 0.002, vol: 0.05, dividen: 0.04 },
      { id: 'binaan', ikon: '🏗️', nama: 'Binaan Jaya', sektor: 'Pembinaan', harga: 1.15, drift: 0.003, vol: 0.09, dividen: 0.02 },
      { id: 'telekom', ikon: '📡', nama: 'Nusa Telekom', sektor: 'Telekomunikasi', harga: 6.40, drift: 0.003, vol: 0.03, dividen: 0.045 },
      { id: 'bank', ikon: '🏦', nama: 'Bank Ufuk', sektor: 'Kewangan', harga: 8.90, drift: 0.004, vol: 0.035, dividen: 0.055 },
      { id: 'kilat', ikon: '💻', nama: 'Teknologi Kilat', sektor: 'Teknologi', harga: 0.90, drift: 0.006, vol: 0.14, dividen: 0 }
    ],
    PENDAPATAN: { ceramah: { ap: 2, min: 2000, maks: 8000, ipFaktor: 2 }, buku: { ap: 3, royalti: 500, bulan: 24, reputasi: 3 },
      pengarah: { gaji: 5000, risiko: 5 }, perunding: { gaji: 3000, akar: -1 } }
  };
  var TAHAP_MENTERI = ['TIMBALAN_MENTERI', 'MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI'];

  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : (p.kabinet || {}); }
  function kerajaan(p) { return !!kab(p).hasGovernmentRole; }
  function menteri(p) { var k = kab(p); return !!(k.hasGovernmentRole && TAHAP_MENTERI.indexOf(k.roleLevel) >= 0); }
  function getKW(p) {
    var x = p && p.kw && typeof p.kw === 'object' ? salin(p.kw) : {};
    x.bank = x.bank || { simpanan: 0, tetap: null, pinjaman: null };
    x.saham = x.saham || {}; var s = x.saham; s.harga = s.harga || {}; s.ubah = s.ubah || {}; s.pegang = s.pegang || {}; s.kos = s.kos || {};
    CONFIG.KAUNTER.forEach(function (k) { if (!(s.harga[k.id] > 0)) { s.harga[k.id] = k.harga; } if (s.ubah[k.id] === undefined) { s.ubah[k.id] = 0; } });
    x.pendapatan = x.pendapatan || { ceramah: 0, buku: null, pengarah: false, perunding: false };
    return x;
  }
  function simpan(x, kesan, log, patch) { return S().applyEffects(kesan || {}, { kiraTindakan: !!log, pindahan: true, patch: Object.assign({ kw: x }, patch || {}), log: log }); }
  function tunai(p) { return Number(p.myr) || 0; }
  function nilaiSaham(x) { return wang(CONFIG.KAUNTER.reduce(function (t, k) { return t + (x.saham.pegang[k.id] || 0) * x.saham.harga[k.id]; }, 0)); }
  /** Bank + saham - pinjaman (untuk kekayaan bersih js/harta.js). */
  function nilaiBersih(p) { var x = getKW(p); return Math.round(x.bank.simpanan + (x.bank.tetap ? x.bank.tetap.jumlah : 0) + nilaiSaham(x) - (x.bank.pinjaman ? x.bank.pinjaman.baki : 0)); }
  function elaun(p) { var K = KB(), k = kab(p), t = K && K.TAHAP && k.hasGovernmentRole ? K.TAHAP[k.roleLevel] : null; return t && K.gajiJawatan ? K.gajiJawatan(p, k.roleLevel).bersih : 0; }
  function hadPinjaman(p) { var Hh = H(), nilai = Hh ? Hh.ringkasan(p).nilaiAset : 0, B = CONFIG.BANK; return Math.max(0, Math.round(B.hadElaun * Math.max(elaun(p), 3000) + B.hadAset * nilai)); }
  function jumlahSah(n) { n = Math.round(Number(n) || 0); return n > 0 ? n : 0; }

  /* ---------- 🏦 Bank ---------- */
  function simpanWang(n) {
    var p = S().loadPlayer(), x = getKW(p); n = jumlahSah(n); if (!n) { return { ok: false, ralat: 'Masukkan jumlah.' }; }
    if (tunai(p) < n) { return { ok: false, ralat: 'Tunai tidak mencukupi.' }; }
    x.bank.simpanan = wang(x.bank.simpanan + n); var r = simpan(x, { myr: -n });
    return r.ok ? { ok: true, mesej: rm(n) + ' disimpan ke akaun simpanan.' } : r;
  }
  function keluarWang(n) {
    var p = S().loadPlayer(), x = getKW(p); n = jumlahSah(n); if (!n) { return { ok: false, ralat: 'Masukkan jumlah.' }; }
    if (x.bank.simpanan < n) { return { ok: false, ralat: 'Baki akaun simpanan tidak mencukupi.' }; }
    x.bank.simpanan = wang(x.bank.simpanan - n); var r = simpan(x, { myr: n });
    return r.ok ? { ok: true, mesej: rm(n) + ' dikeluarkan daripada akaun simpanan.' } : r;
  }
  function bukaTetap(n) {
    var p = S().loadPlayer(), x = getKW(p), B = CONFIG.BANK; n = jumlahSah(n);
    if (x.bank.tetap) { return { ok: false, ralat: 'Simpanan tetap sedia ada belum matang.' }; }
    if (n < B.minTetap) { return { ok: false, ralat: 'Simpanan tetap minimum ' + rm(B.minTetap) + '.' }; }
    if (tunai(p) < n) { return { ok: false, ralat: 'Tunai tidak mencukupi.' }; }
    x.bank.tetap = { jumlah: n, matang: idx(p) + B.tetapBulan }; var r = simpan(x, { myr: -n }, { tindakan: 'kw_tetap', nama: 'Simpanan tetap ' + rm(n), peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Simpanan tetap ' + rm(n) + ' dibuka: matang dalam ' + B.tetapBulan + ' bulan (' + rm(n * B.tetap) + ' faedah).' } : r;
  }
  function keluarTetap() {
    var p = S().loadPlayer(), x = getKW(p); if (!x.bank.tetap) { return { ok: false, ralat: 'Tiada simpanan tetap.' }; }
    var n = x.bank.tetap.jumlah; x.bank.tetap = null; var r = simpan(x, { myr: n });
    return r.ok ? { ok: true, mesej: 'Simpanan tetap dikeluarkan awal: ' + rm(n) + ' (tiada faedah).' } : r;
  }
  /** v17.10 (baris 378): ansuran sebulan jika meminjam n. */
  function anggarAnsuran(p, n) { var x = getKW(p), B = CONFIG.BANK, baki = x.bank.pinjaman ? x.bank.pinjaman.baki : 0; n = Math.max(0, Math.round(Number(n) || 0)); var j = Math.round(baki + n * (1 + B.pinjaman * B.tempoh / 12)); return { ansuran: Math.ceil(j / B.tempoh), jumlah: j, faedah: Math.round(n * B.pinjaman * B.tempoh / 12), lebih: baki + n > hadPinjaman(p) }; }
  function pinjam(n) {
    var p = S().loadPlayer(), x = getKW(p), B = CONFIG.BANK; n = jumlahSah(n); if (!n) { return { ok: false, ralat: 'Masukkan jumlah.' }; }
    var baki = x.bank.pinjaman ? x.bank.pinjaman.baki : 0, had = hadPinjaman(p);
    if (baki + n > had) { return { ok: false, ralat: 'Melebihi had pinjaman (' + rm(had) + ').' }; }
    var jumlahBaru = Math.round(baki + n * (1 + B.pinjaman * B.tempoh / 12));
    x.bank.pinjaman = { baki: jumlahBaru, ansuran: Math.ceil(jumlahBaru / B.tempoh), tunggak: 0 };
    var r = simpan(x, { myr: n }, { tindakan: 'kw_pinjam', nama: 'Pinjaman peribadi ' + rm(n), peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Pinjaman ' + rm(n) + ' diluluskan. Ansuran ' + rm(x.bank.pinjaman.ansuran) + ' sebulan selama ' + B.tempoh + ' bulan.' } : r;
  }
  function bayarPinjaman() {
    var p = S().loadPlayer(), x = getKW(p); if (!x.bank.pinjaman) { return { ok: false, ralat: 'Tiada pinjaman.' }; }
    var n = x.bank.pinjaman.baki; if (tunai(p) < n) { return { ok: false, ralat: 'Tunai tidak mencukupi (perlu ' + rm(n) + ').' }; }
    x.bank.pinjaman = null; var r = simpan(x, { myr: -n }, { tindakan: 'kw_lunas', nama: 'Pinjaman dilunaskan', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Pinjaman dilunaskan: ' + rm(n) + '.' } : r;
  }

  /* ---------- 📈 Saham ---------- */
  function kaunter(id) { return CONFIG.KAUNTER.filter(function (k) { return k.id === id; })[0] || null; }
  function beliSaham(id, lot) {
    var p = S().loadPlayer(), x = getKW(p), k = kaunter(id), L = CONFIG.SAHAM; lot = Math.max(1, Math.round(Number(lot) || 1));
    if (!k) { return { ok: false, ralat: 'Kaunter tidak sah.' }; }
    var unit = lot * L.lot, kos = wang(unit * x.saham.harga[id] * (1 + L.yuran));
    if (tunai(p) < kos) { return { ok: false, ralat: 'Tunai tidak mencukupi (perlu ' + rm(kos) + ').' }; }
    x.saham.pegang[id] = (x.saham.pegang[id] || 0) + unit; x.saham.kos[id] = wang((x.saham.kos[id] || 0) + kos);
    var dalam = !!(x.saham.tip && x.saham.tip.id === id && x.saham.tip.bulan === idx(p));
    if (dalam) { x.saham.dalam = { id: id, bulan: idx(p) }; }
    var r = simpan(x, { myr: -Math.round(kos) }, { tindakan: 'kw_saham', nama: 'Beli ' + unit + ' unit ' + k.nama, peringkat: 'ahli' });
    if (r.ok && dalam && IG() && IG().tambahRisiko) { IG().tambahRisiko(L.risikoDalam, 'dagangan saham berdasarkan maklumat dalaman'); }
    return r.ok ? { ok: true, mesej: 'Membeli ' + unit + ' unit ' + k.nama + ' pada RM ' + x.saham.harga[id].toFixed(2) + ' (' + rm(kos) + ').' + (dalam ? ' Dagangan ini menggunakan maklumat dalaman.' : '') } : r;
  }
  function jualSaham(id, lot) {
    var p = S().loadPlayer(), x = getKW(p), k = kaunter(id), L = CONFIG.SAHAM; if (!k) { return { ok: false, ralat: 'Kaunter tidak sah.' }; }
    var ada = x.saham.pegang[id] || 0, unit = lot === 'semua' ? ada : Math.max(1, Math.round(Number(lot) || 1)) * L.lot;
    if (!ada || unit > ada) { return { ok: false, ralat: 'Unit tidak mencukupi.' }; }
    var hasil = wang(unit * x.saham.harga[id] * (1 - L.yuran)), kosPurata = (x.saham.kos[id] || 0) * unit / ada, untung = Math.round(hasil - kosPurata);
    x.saham.pegang[id] = ada - unit; x.saham.kos[id] = wang((x.saham.kos[id] || 0) - kosPurata); if (!x.saham.pegang[id]) { delete x.saham.pegang[id]; delete x.saham.kos[id]; }
    var r = simpan(x, { myr: Math.round(hasil) }, { tindakan: 'kw_saham', nama: 'Jual ' + unit + ' unit ' + k.nama, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Menjual ' + unit + ' unit ' + k.nama + ': ' + rm(hasil) + ' (' + (untung >= 0 ? 'untung ' : 'rugi ') + rm(Math.abs(untung)) + ').' } : r;
  }

  /* ---------- 💼 Pendapatan ---------- */
  function bayaranCeramah(p) { var C = CONFIG.PENDAPATAN.ceramah; return clamp(Math.round((C.min + (Number(p.ip) || 0) * C.ipFaktor) / 100) * 100, C.min, C.maks); }
  function ceramah() {
    var p = S().loadPlayer(), x = getKW(p), C = CONFIG.PENDAPATAN.ceramah;
    if (x.pendapatan.ceramah === idx(p)) { return { ok: false, ralat: 'Ceramah berbayar sekali sebulan.' }; }
    if ((Number(p.ap) || 0) < C.ap) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + C.ap + ').' }; }
    var n = bayaranCeramah(p); x.pendapatan.ceramah = idx(p);
    var r = simpan(x, { ap: -C.ap, myr: n }, { tindakan: 'kw_ceramah', nama: 'Ceramah berbayar', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Ceramah berbayar: ' + rm(n) + '.' } : r;
  }
  function tulisBuku() {
    var p = S().loadPlayer(), x = getKW(p), C = CONFIG.PENDAPATAN.buku;
    if (x.pendapatan.buku || x.pendapatan.bukuSiap) { return { ok: false, ralat: 'Buku anda sudah diterbitkan.' }; }
    if ((Number(p.ap) || 0) < C.ap) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + C.ap + ').' }; }
    x.pendapatan.buku = { baki: C.bulan }; x.pendapatan.bukuSiap = true;
    var r = simpan(x, { ap: -C.ap, reputasi: C.reputasi }, { tindakan: 'kw_buku', nama: 'Menerbitkan buku memoir', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Buku memoir diterbitkan: Reputasi +' + C.reputasi + ', royalti ' + rm(C.royalti) + ' sebulan selama ' + C.bulan + ' bulan.' } : r;
  }
  function togol(jenis) {
    var p = S().loadPlayer(), x = getKW(p); if (jenis !== 'pengarah' && jenis !== 'perunding') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var on = !x.pendapatan[jenis];
    if (on && jenis === 'perunding' && kerajaan(p)) { return { ok: false, ralat: 'Pemegang jawatan kerajaan tidak boleh menjadi perunding swasta.' }; }
    // v16.70: pengarahTahu = diterima dengan amaran semasa berjawatan kerajaan
    x.pendapatan[jenis] = on; if (jenis === 'pengarah') { x.pendapatan.pengarahTahu = !!(on && kerajaan(p)); } var nm = jenis === 'pengarah' ? 'Pengarah syarikat' : 'Perunding swasta';
    var r = simpan(x, {}, { tindakan: 'kw_' + jenis, nama: (on ? 'Mula: ' : 'Berhenti: ') + nm, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: on ? 'Anda kini ' + nm.toLowerCase() + '.' + (jenis === 'pengarah' && kerajaan(p) ? ' Amaran: pemegang jawatan kerajaan dilarang (Kod Etika); Risiko SPRM naik setiap bulan.' : '') : 'Anda berhenti sebagai ' + nm.toLowerCase() + '.' } : r;
  }

  /* ---------- Bulanan (calendar.js) ---------- */
  function normal(r) { var u = r() || 1e-9, v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function prosesBulan(o) {
    o = o || {}; var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var x = getKW(p), kunci = p.tahun + '-' + p.bulan; if (x.akhir === kunci) { return { peristiwa: ev }; }
    var r = o.rng || Sv.rngBerbenih(String(p.id || p.nama) + '|kw|' + kunci), B = CONFIG.BANK, P = CONFIG.PENDAPATAN, kesan = { myr: 0 }, patch = {}, ini = idx(p), log = [];
    /* bank */
    x.bank.gerak = { faedah: 0, ansuran: 0 };                                // v16.23 (baris 113): pergerakan simpanan bulan lepas, dipaparkan dalam Bank Nusa
    if (x.bank.simpanan > 0) { var f = wang(x.bank.simpanan * B.simpanan / 12); x.bank.simpanan = wang(x.bank.simpanan + f); x.bank.gerak.faedah = f; }
    if (x.bank.tetap && ini >= x.bank.tetap.matang) { var tt = Math.round(x.bank.tetap.jumlah * (1 + B.tetap)); x.bank.simpanan = wang(x.bank.simpanan + tt); ev.push({ jenis: 'kewangan', mesej: 'Simpanan tetap matang: ' + rm(tt) + ' dikreditkan ke akaun simpanan.' }); x.bank.tetap = null; }
    var pj = x.bank.pinjaman;
    if (pj) {
      var a = Math.min(pj.ansuran, pj.baki), dariTunai = Math.min(a, Math.max(0, tunai(p))), dariBank = Math.min(a - dariTunai, x.bank.simpanan);
      if (dariTunai + dariBank >= a) { kesan.myr -= dariTunai; x.bank.simpanan = wang(x.bank.simpanan - dariBank); if (dariBank > 0) { x.bank.gerak.ansuran = dariBank; ev.push({ jenis: 'kewangan', mesej: '🏦 Tunai tidak cukup: ' + rm(dariBank) + ' ansuran pinjaman diambil daripada akaun simpanan.' }); } pj.baki -= a; pj.tunggak = 0; log.push('ansuran ' + rm(a)); if (pj.baki <= 0) { x.bank.pinjaman = null; ev.push({ jenis: 'kewangan', mesej: 'Pinjaman peribadi selesai dibayar.' }); } }
      else {
        pj.tunggak += 1; ev.push({ jenis: 'kewangan', mesej: 'Ansuran pinjaman ' + rm(a) + ' tertunggak (' + pj.tunggak + ' bulan).' });
        if (pj.tunggak >= B.tunggak) {
          kesan.reputasi = B.reputasi; var Hh = H(), hs = Hh ? Hh.getHarta(p) : null, mahal = null;
          if (hs) { Hh.ASET.forEach(function (as) { if (hs.aset[as.id] && (!mahal || as.harga > mahal.harga)) { mahal = as; } }); }
          if (mahal) { delete hs.aset[mahal.id]; patch.harta = hs; var hasil = Math.round(mahal.harga * Hh.CONFIG.JUAL); pj.baki = Math.max(0, pj.baki - hasil); pj.tunggak = 0; ev.push({ jenis: 'kewangan', mesej: 'Bank melelong ' + mahal.nama + ' (' + rm(hasil) + ') kerana gagal bayar pinjaman. Reputasi ' + B.reputasi + '.' }); if (pj.baki <= 0) { x.bank.pinjaman = null; } }
          else { pj.tunggak = 0; ev.push({ jenis: 'kewangan', mesej: 'Gagal bayar pinjaman 3 bulan: Reputasi ' + B.reputasi + '.' }); }
        }
      }
    }
    /* saham */
    var s = x.saham, L = CONFIG.SAHAM, dividen = 0;
    CONFIG.KAUNTER.forEach(function (k) {
      var ub = k.drift + k.vol * clamp(normal(r), -2.5, 2.5);
      if (s.tip && s.tip.id === k.id && s.tip.bulan === ini - 1) { ub = L.tipMin + r() * (L.tipMaks - L.tipMin); }
      var baru = Math.max(0.05, Math.round(s.harga[k.id] * (1 + ub) * 100) / 100);
      s.ubah[k.id] = Math.round((baru / s.harga[k.id] - 1) * 1000) / 10; s.harga[k.id] = baru;
      if (parseInt(p.bulan, 10) === 12 && s.pegang[k.id]) { dividen += s.pegang[k.id] * baru * k.dividen; }
    });
    if (dividen > 0) { kesan.myr += Math.round(dividen); ev.push({ jenis: 'kewangan', mesej: 'Dividen saham tahunan: ' + rm(dividen) + '.' }); }
    if (s.tip && s.tip.bulan < ini - 1) { s.tip = null; }
    if (s.dalam && s.dalam.bulan < ini - 1) { s.dalam = null; }
    if (menteri(p) && (!s.tip || s.tip.bulan < ini) && r() < L.tipPeluang) { var kt = CONFIG.KAUNTER[Math.floor(r() * CONFIG.KAUNTER.length)]; s.tip = { id: kt.id, bulan: ini }; ev.push({ jenis: 'kewangan', mesej: '🤫 Maklumat dalaman: dasar kerajaan akan menguntungkan ' + kt.nama + ' bulan depan (tab Harta › Saham).' }); }
    /* pendapatan */
    var pd = x.pendapatan;
    if (pd.buku && pd.buku.baki > 0) { kesan.myr += P.buku.royalti; pd.buku.baki -= 1; log.push('royalti ' + rm(P.buku.royalti)); if (!pd.buku.baki) { pd.buku = null; } }
    if (pd.pengarah && kerajaan(p) && !pd.pengarahTahu) { pd.pengarah = false; ev.push({ jenis: 'kewangan', mesej: 'Anda kini pemegang jawatan kerajaan: jawatan pengarah syarikat ditamatkan supaya Risiko SPRM tidak naik.' }); }   // v16.70 (baris 218)
    if (pd.pengarah && kerajaan(p) && IG() && IG().tambahRisiko) { IG().tambahRisiko(P.pengarah.risiko, 'pemegang jawatan kerajaan menjadi pengarah syarikat'); p = Sv.loadPlayer(); }
    if (pd.pengarah) { kesan.myr += P.pengarah.gaji; log.push('pengarah ' + rm(P.pengarah.gaji)); }
    if (pd.perunding) { if (kerajaan(p)) { pd.perunding = false; ev.push({ jenis: 'kewangan', mesej: 'Anda kini pemegang jawatan kerajaan: khidmat perunding swasta ditamatkan.' }); } else { kesan.myr += P.perunding.gaji; kesan.kesetiaan = { akarUmbi: P.perunding.akar }; log.push('perunding ' + rm(P.perunding.gaji)); } }
    x.akhir = kunci; kesan.myr = Math.round(kesan.myr);
    Sv.applyEffects(kesan, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: Object.assign({ kw: x }, patch), log: log.length ? { tindakan: 'kw_bulanan', nama: 'Kewangan: ' + log.join(', '), peringkat: 'bulan' } : undefined });
    return { peristiwa: ev };
  }

  function keadaan(p) {
    var x = getKW(p), s = x.saham, ini = idx(p), B = CONFIG.BANK, pd = x.pendapatan, P = CONFIG.PENDAPATAN;
    var kaunterL = CONFIG.KAUNTER.map(function (k) { var u = s.pegang[k.id] || 0, n = wang(u * s.harga[k.id]); return Object.assign({}, k, { harga: s.harga[k.id], ubah: s.ubah[k.id], unit: u, nilai: n, untung: u ? Math.round(n - (s.kos[k.id] || 0)) : 0, tip: !!(s.tip && s.tip.id === k.id && s.tip.bulan === ini) }); });
    var bulanan = (pd.buku ? P.buku.royalti : 0) + (pd.pengarah && !(kerajaan(p) && !pd.pengarahTahu) ? P.pengarah.gaji : 0) + (pd.perunding ? P.perunding.gaji : 0) + Math.round(x.bank.simpanan * B.simpanan / 12);
    return { tunai: tunai(p), bank: x.bank, had: hadPinjaman(p), nilaiSaham: nilaiSaham(x), kaunter: kaunterL, tip: s.tip && s.tip.bulan === ini ? kaunter(s.tip.id) : null,
      menteri: menteri(p), kerajaan: kerajaan(p), pendapatan: pd, ceramahBoleh: pd.ceramah !== ini, bayaranCeramah: bayaranCeramah(p), bulanan: bulanan, bersih: nilaiBersih(p),
      sewa: H() ? H().sewaBulanan(p) : 0 };
  }

  return { CONFIG: CONFIG, getKW: getKW, keadaan: keadaan, nilaiBersih: nilaiBersih, hadPinjaman: hadPinjaman,
    simpanWang: simpanWang, keluarWang: keluarWang, bukaTetap: bukaTetap, keluarTetap: keluarTetap, pinjam: pinjam, anggarAnsuran: anggarAnsuran, bayarPinjaman: bayarPinjaman,
    beliSaham: beliSaham, jualSaham: jualSaham, ceramah: ceramah, tulisBuku: tulisBuku, togol: togol, prosesBulan: prosesBulan };
});
/* js/pendapatan.js */
;/* ==========================================================================
   Nusa Politik — js/pendapatan.js   (v14.42, maklum balas pemain, mockup dipersetujui) — Penyata Pendapatan
   Satu tempat yang mengumpul SEMUA sumber dan kos wang bulanan supaya angka yang dipapar = angka yang dibayar:
     💼 Gaji & elaun jawatan · 🏢 Kerjaya & sampingan · 📈 Pelaburan & bank · 💸 Kos & potongan.
   Dipakai oleh tetingkap "Teruskan bulan" (app.js) dan sub-tab Harta › Pendapatan (kewangan-ui.js).
   Sejarah 12 bulan (sebenar): save.js applyEffects() mengumpul setiap perubahan MYR ke p.pendapatan.semasa {masuk, keluar};
   calendar.js memanggil tutupBulan() di hujung majuBulan() untuk merekod bulan itu dan menambah bulan bekerja (gaji kerjaya berkembang).
   State p.pendapatan = { semasa:{masuk, keluar}, sejarah:[{b, t, masuk, keluar, bersih}], bulanKerja }
   ANDAIAN: semua nilai ialah anggaran permainan; penyata ialah jangkaan bulan depan (pelaburan sampingan dan dividen boleh berubah).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPendapatan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function bulat(n) { return Math.round(Number(n) || 0); }
  function cuba(f) { try { return f(); } catch (e) { return null; } }

  var CONFIG = { SEJARAH: 12 };
  var KEPING = { 'Caruman gaji kepada parti': 'caruman', 'Kos pusat khidmat rakyat': 'khidmat', 'Cukai pendapatan': 'cukai' };
  var KUMPULAN = [
    { id: 'gaji', ikon: '💼', nama: 'Gaji & elaun jawatan' },
    { id: 'kerjaya', ikon: '🏢', nama: 'Kerjaya & sampingan' },
    { id: 'labur', ikon: '📈', nama: 'Pelaburan & bank' },
    { id: 'kos', ikon: '💸', nama: 'Kos & potongan' }
  ];

  function getPD(p) {
    var x = p && p.pendapatan && typeof p.pendapatan === 'object' ? salin(p.pendapatan) : {};
    x.semasa = x.semasa || { masuk: 0, keluar: 0 }; x.sejarah = Array.isArray(x.sejarah) ? x.sejarah : []; x.bulanKerja = Number(x.bulanKerja) || 0;
    return x;
  }

  /** Jangkaan penyata bulan depan. */
  function penyata(p) {
    p = p || (S() && S().loadPlayer());
    var G = { gaji: [], kerjaya: [], labur: [], kos: [] }, sayapAsas = [], cukai = 0;
    if (!p) { return bina(G, 0); }
    function tambah(k, nama, jumlah, nota, o) {
      o = o || {}; jumlah = bulat(jumlah);
      if (!jumlah && !o.tunjuk) { return; }
      G[k].push({ nama: nama, jumlah: jumlah, nota: nota || '', info: !!o.info });
      if (o.sayap && jumlah > 0) { sayapAsas.push(jumlah); }
    }
    function potong(x) { potongan.caruman += x.caruman || 0; potongan.khidmat += x.khidmat || 0; potongan.cukai += x.cukai || 0; }
    var potongan = { caruman: 0, khidmat: 0, cukai: 0 };
    var KJ = modul('MyPolitikKerjaya', 'kerjaya.js'), kab = cuba(function () { var K = modul('MyPolitikKabinet', 'kabinet.js'); return K.getKabinet(p); }) || {};
    var kerajaan = !!kab.hasGovernmentRole;
    /* 1. pendapatan regenerasi (kerjaya.js): kerjaya, elaun ADUN / MP, kos operasi; dibayar sebagai satu aliran (bonus sayap pada jumlah bersih) */
    var kp = KJ && KJ.pendapatan ? KJ.pendapatan(p) : { jumlah: 0, butiran: [] };
    kp.butiran.forEach(function (b) {
      if (b.jenis === 'kerjaya') { tambah('kerjaya', 'Pendapatan kerjaya', b.jumlah, [b.kerjaya, b.status, b.nota].filter(Boolean).join(' · '), { tunjuk: true }); }
      else if (KEPING[b.nama]) { potongan[KEPING[b.nama]] -= b.jumlah; }                       // v16.42: digabung dengan potongan jawatan lain
      else if (b.jumlah < 0) { tambah('kos', b.nama, b.jumlah); }
      else { tambah('gaji', b.nama, b.jumlah); }
    });
    if (kp.jumlah > 0) { sayapAsas.push(kp.jumlah); }
    /* 2. elaun jawatan lain */
    var ek = KJ && KJ.elaunKabinet ? KJ.elaunKabinet(p) : null;
    if (ek) { tambah('gaji', 'Gaji ' + ek.nama, ek.myr, '+' + ek.ip + ' IP'); sayapAsas.push(ek.bersih); potong(ek); }   // v16.42
    cuba(function () {
      var SN = modul('MyPolitikSenat', 'senat.js'); if (!SN || !SN.aktif(p)) { return; }
      var a = SN.getSN(p).aktif, C = SN.CONFIG; if (!a || (a.sumber === 'sbn' && !a.jawatan)) { return; }
      var el = a.jawatan === 'ydp' ? C.YDP.elaun : a.jawatan === 'tydp' ? C.TYDP.elaun : C.ELAUN;
      tambah('gaji', a.jawatan === 'ydp' ? 'Elaun Yang di-Pertua Dewan Negara' : a.jawatan === 'tydp' ? 'Elaun Timbalan Yang di-Pertua Dewan Negara' : 'Gaji Senator', el);
      if (!a.jawatan) { potong(modul('MyPolitikGaji', 'gaji.js').senator(p)); }
    });
    cuba(function () { var PB = modul('MyPolitikPembangkang', 'pembangkang.js'); if (PB && PB.status(p).kp) { tambah('gaji', 'Elaun Ketua Pembangkang', PB.CONFIG.ELAUN.myr, '+' + PB.CONFIG.ELAUN.ip + ' IP'); } });
    cuba(function () {
      var DR = modul('MyPolitikDewanRakyat', 'dewan-rakyat.js'), d = p.dr; if (!DR || !d) { return; }
      if (d.speaker && DR.CONFIG.SPEAKER[d.speaker.jawatan]) { var sp = DR.CONFIG.SPEAKER[d.speaker.jawatan]; tambah('gaji', 'Elaun ' + sp.nama, sp.elaun, '', { sayap: true }); }
      var PR = modul('MyPolitikPRU', 'pru.js');
      if (d.jpk && d.jpk.pengerusi && PR && PR.pegang && PR.pegang(p, 'MP')) { tambah('gaji', 'Elaun Pengerusi Jawatankuasa Pilihan Khas', DR.CONFIG.LOBI_JPK.elaun, '', { sayap: true }); }
    });
    cuba(function () { var PMm = modul('MyPolitikPM', 'pm.js'); if (PMm && PMm.isPrimeMinister(p) && PMm.rangkapMOF(p)) { tambah('gaji', 'Elaun rangkap Menteri Kewangan', PMm.CONFIG.RANGKAP.elaun, '', { sayap: true }); } });   // v14.59
    cuba(function () { var TP = modul('MyPolitikTPM', 'tpm.js'); if (TP && TP.adalahTPM(p) && kab.rangkap && kab.rangkap.nama) { tambah('gaji', 'Elaun rangkap portfolio', TP.CONFIG.RANGKAP.elaun, '', { sayap: true }); } });
    cuba(function () { var PJ = modul('MyPolitikPejabatMenteri', 'pejabat-menteri.js'), ep = PJ && PJ.elaun(p); if (ep && ep.kasar) { tambah('gaji', 'Elaun pengerusi', ep.kasar); potong(ep); } });   // v17.09
    cuba(function () { var DT = modul('MyPolitikDuta', 'duta.js'); if (DT && DT.aktif(p)) { var pos = DT.cari(DT.getD(p).aktif.pos); tambah('gaji', 'Elaun ' + (pos && DT.gelaran ? DT.gelaran(pos) : 'Duta'), DT.CONFIG.ELAUN); } });
    cuba(function () { var TY = modul('MyPolitikTYT', 'tyt.js'); if (TY && p.tyt && p.tyt.aktif) { tambah('gaji', 'Elaun Yang di-Pertua Negeri', TY.CONFIG.ELAUN); } });
    cuba(function () { var KM = modul('MyPolitikKomuniti', 'komuniti.js'); if (KM) { tambah('gaji', 'Elaun jawatan komuniti', KM.jangkaanBulanan(p)); } });
    cuba(function () { var PGw = modul('MyPolitikPegawai', 'pegawai.js'), lt = PGw ? PGw.get(p) : null; if (lt && lt.semasa && !PGw.halang(p)) { tambah('gaji', 'Gaji jawatan lantikan', PGw.def(lt.semasa.kod).gaji); } if (lt && lt.pa) { tambah('kos', 'Gaji Pembantu Peribadi', -PGw.CONFIG.PA.gaji); } });   // v16.29
    cuba(function () { var HN = modul('MyPolitikHonorarium', 'honorarium.js'), hn = HN ? HN.terima(p) : 0; if (hn) { tambah('gaji', 'Honorarium parti', hn); } });   // v17.41 (baris 464)
    cuba(function () { var GL = modul('MyPolitikGLC', 'glc.js'); var gg = GL && GL.gajiSemasa(p); if (gg) { tambah('gaji', 'Gaji jawatan GLC', gg.kasar); potong(gg); } });
    cuba(function () { var PN = modul('MyPolitikPencen', 'pencen.js'), b = PN && PN.bayaran(p); if (b && b.sendiri) { tambah('gaji', 'Pencen jawatan awam', b.sendiri); } if (b && b.waris) { tambah('gaji', 'Pencen terbitan keluarga', b.waris); } });   // v16.51
    cuba(function () {                                                                                   // v17.66 (baris 495, 534, 536): media sosial
      var SO = modul('MyPolitikSosial', 'sosial.js'); if (!SO || !p.sosial) { return; } var x = SO.getSO(p), ada = x.pengurus && (Number(p.myr) || 0) >= SO.CONFIG.PENGURUS.myr;
      if (ada || x.akhirHantar === p.tahun * 12 + (parseInt(p.bulan, 10) || 1)) { tambah('kerjaya', 'Pendapatan media sosial', SO.pendapatan(p), 'ke dana peribadi'); } if (ada) { tambah('kos', 'Pengurus media sosial', -SO.CONFIG.PENGURUS.myr); }
    });
    /* 3. kerjaya & sampingan (kewangan.js) */
    var KW = modul('MyPolitikKewangan', 'kewangan.js'), kw = KW && KW.getKW ? cuba(function () { return KW.getKW(p); }) : null, P = KW ? KW.CONFIG.PENDAPATAN : null;
    if (kw && P) {
      var pd = kw.pendapatan;
      if (pd.pengarah && !(kerajaan && !pd.pengarahTahu)) { tambah('kerjaya', 'Pengarah syarikat', P.pengarah.gaji, kerajaan ? '⚠️ Kod Etika: Risiko SPRM +' + P.pengarah.risiko : ''); }
      if (pd.perunding && !kerajaan) { tambah('kerjaya', 'Perunding swasta', P.perunding.gaji, 'Akar Umbi ' + P.perunding.akar); }
      if (pd.buku && pd.buku.baki > 0) { tambah('kerjaya', 'Royalti buku', P.buku.royalti, 'baki ' + pd.buku.baki + ' bulan'); }
      /* 4. pelaburan & bank */
      var B = KW.CONFIG.BANK;
      if (kw.bank.simpanan > 0) { tambah('labur', 'Faedah akaun simpanan', kw.bank.simpanan * B.simpanan / 12, 'ke akaun simpanan', { info: true }); }   // v15.02 (baris 83): masuk ke akaun simpanan, bukan dana; tidak dikira dalam bersih
      var dv = 0, ada = false;
      KW.CONFIG.KAUNTER.forEach(function (k) { var u = kw.saham.pegang[k.id] || 0; if (u) { ada = true; dv += u * kw.saham.harga[k.id] * k.dividen; } });
      if (ada) { tambah('labur', 'Dividen saham', dv, 'Disember', { tunjuk: true, info: parseInt(p.bulan, 10) !== 11 }); }   // dibayar hanya apabila masuk Disember; bulan lain = maklumat
      var pj = kw.bank.pinjaman;
      if (pj) { tambah('kos', 'Ansuran pinjaman peribadi', -Math.min(pj.ansuran, pj.baki), 'baki ' + rmTeks(pj.baki)); }
    }
    cuba(function () { var SM = modul('MyPolitikSampingan', 'sampingan.js'), r = SM && SM.ringkasan(p); if (r && r.pendapatan) { tambah('labur', 'Pulangan pelaburan sampingan', r.pendapatan, 'anggaran', { sayap: true }); } });
    cuba(function () { var BU = modul('MyPolitikBeruniform', 'beruniform.js'), bp = BU ? BU.pencen(p) : 0; if (bp) { tambah('gaji', 'Pencen pasukan beruniform', bp); } });   // v17.47
    cuba(function () { var KT = modul('MyPolitikKerjaTambahan', 'kerja-tambahan.js'), kt = KT ? KT.jangka(p) : null; if (kt && kt.kerja) { tambah('kerjaya', 'Kerja sampingan', kt.kerja.rm, kt.kerja.nama); } if (kt && kt.niaga) { tambah('labur', 'Perniagaan kecil', kt.niaga, 'anggaran'); } });   // v17.45 (baris 461)
    var HT = modul('MyPolitikHarta', 'harta.js'), hr = HT && HT.ringkasan ? cuba(function () { return HT.ringkasan(p); }) : null;
    if (hr) {
      tambah('labur', 'Sewa hartanah', hr.pasif.sewa); if (hr.pasif.niaga) { tambah('labur', 'Perniagaan (anggaran)', hr.pasif.niaga); }   // v17.05
      tambah('kos', 'Penyelenggaraan aset', -hr.pasif.kos);
      cukai = bulat(hr.cukaiTahunan / 12);
    }
    /* 5. potongan gaji jawatan awam (gaji.js): caruman parti, pusat khidmat, cukai pendapatan */
    tambah('kos', 'Caruman gaji kepada parti', -potongan.caruman, '15%');
    tambah('kos', 'Kos pusat khidmat rakyat', -potongan.khidmat, 'pejabat, kakitangan, bantuan');
    tambah('kos', 'Cukai pendapatan', -potongan.cukai);
    cuba(function () {                                                                                   // v14.64: rumah tangga & pasangan (keluarga.js)
      var KL = modul('MyPolitikKeluarga', 'keluarga.js'); if (!KL || !KL.belanja) { return; }
      var b = KL.belanja(p), pp = KL.pendapatanPasangan(p);
      if (pp) { tambah('kerjaya', 'Perniagaan pasangan', pp); }
      if (b.rumah) { tambah('kos', 'Belanja rumah tangga', -b.rumah, 'gaya hidup ' + ({ sederhana: 'Sederhana', selesa: 'Selesa', mewah: 'Mewah' })[b.gaya]); }
      if (b.pegawai) { tambah('kos', 'Gaji Pegawai Khas (anak)', -b.pegawai); }
    });
    if (cukai > 0) { tambah('kos', 'Cukai kekayaan terkumpul', -cukai, 'dibayar semasa pengisytiharan harta', { info: true }); }
    /* 6. bonus sayap Utama (+10% dana masuk bukan pindahan) */
    cuba(function () {
      var SY = modul('MyPolitikSayap', 'sayap.js'); if (!SY || !SY.sesuaikan) { return; }
      var bonus = sayapAsas.reduce(function (t, x) { return t + (SY.sesuaikan(p, { myr: x }).myr - x); }, 0);
      if (bonus > 0) { G.gaji.push({ nama: 'Bonus dana sayap', jumlah: bulat(bonus), nota: '', info: false }); }
    });
    return bina(G, cukai);
  }
  function rmTeks(n) { return 'RM ' + bulat(n).toLocaleString('en'); }
  function bina(G, cukai) {
    var masuk = 0, keluar = 0;
    var kumpulan = KUMPULAN.map(function (k) {
      var j = 0; G[k.id].forEach(function (i) { if (i.info) { return; } j += i.jumlah; if (i.jumlah > 0) { masuk += i.jumlah; } else { keluar -= i.jumlah; } });
      return { id: k.id, ikon: k.ikon, nama: k.nama, item: G[k.id], jumlah: j };
    });
    return { kumpulan: kumpulan, masuk: masuk, keluar: keluar, bersih: masuk - keluar, cukai: cukai };
  }

  /** Sejarah 12 bulan (sebenar), lama → baharu. */
  function sejarah(p) { p = p || (S() && S().loadPlayer()); return p ? getPD(p).sejarah.slice(-CONFIG.SEJARAH) : []; }

  /** save.js: kumpul setiap perubahan MYR (dipanggil dalam applyEffects; mengubah p secara langsung). */
  function catat(p, d) {
    d = bulat(d); if (!p || !d) { return; }
    var x = p.pendapatan && typeof p.pendapatan === 'object' ? p.pendapatan : (p.pendapatan = {});
    var s = x.semasa && typeof x.semasa === 'object' ? x.semasa : (x.semasa = { masuk: 0, keluar: 0 });
    if (d > 0) { s.masuk = bulat(s.masuk) + d; } else { s.keluar = bulat(s.keluar) - d; }
  }

  /** calendar.js (hujung majuBulan): rekod bulan yang baru tamat, mula bulan baharu, tambah bulan bekerja. */
  function tutupBulan(o) {
    o = o || {}; var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p || p.tamat) { return { peristiwa: [] }; }
    var x = getPD(p), KJ = modul('MyPolitikKerjaya', 'kerjaya.js');
    x.sejarah.push({ b: o.bulan != null ? o.bulan : p.bulan, t: o.tahun != null ? o.tahun : p.tahun, masuk: bulat(x.semasa.masuk), keluar: bulat(x.semasa.keluar), bersih: bulat(x.semasa.masuk) - bulat(x.semasa.keluar) });
    x.sejarah = x.sejarah.slice(-CONFIG.SEJARAH); x.semasa = { masuk: 0, keluar: 0 };
    if (KJ && KJ.faktorKerjaya && KJ.faktorKerjaya(p) > 0) { x.bulanKerja += 1; }
    Sv.applyEffects({}, { kiraTindakan: false, patch: { pendapatan: x } });
    return { peristiwa: [] };
  }

  return { CONFIG: CONFIG, KUMPULAN: KUMPULAN, getPD: getPD, penyata: penyata, sejarah: sejarah, catat: catat, tutupBulan: tutupBulan };
});
