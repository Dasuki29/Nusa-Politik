/* ==========================================================================
   Nusa Politik — js/pencalonan.js   (v17.16, maklum balas baris 387, mockup v17-pencalonan dipersetujui)
   Selepas jawatankuasa menolak permohonan kerusi (js/pru.js pilihKerusi):
     1. Peluang kedua (sekali setiap pilihan raya): mohon satu kerusi lain (1 AP), atau serah kepada parti yang menempatkan pemain di kerusi pilihannya.
     2. Malam pengumuman calon: senarai calon rekaan. Presiden menyusun calon sendiri.
     3. Calon luar mungkin dibantah akar umbi kawasan itu.
   State: pru.aktif.pc = { kali: 0|1, minta: 0|1, tawar: { jenis, kerusi, kuat }, calon: { DUN|PARLIMEN: nama }, umum: 1, bantah: 'tunggu'|'reda'|'kekal'|'tiada' }
   ANDAIAN: semua peluang dan kesan ialah angka permainan. Semua nama rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPencalonan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function rng(o) { return (o && o.rng) || Math.random; }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  var CONFIG = {
    AP: 1, SENARAI: 3, MINTA: { ap: 1, peluang: 0.4 }, TERIMA: { perwakilan: 4 }, TOLAK: { ajk: -3 }, PENTAS: 1,
    BANTAH: { peluang: 0.5, undi: -3, CARA: { jumpa: { ikon: '☕', nama: 'Jumpa penyandang lama', ap: 1, reda: 0.6 }, ketua: { ikon: '💼', nama: 'Lantik dia ketua kempen', myr: 10000, reda: 0.85 }, biar: { ikon: '🙉', nama: 'Biarkan', reda: 0 } } },
    SUSUN: { muda: { ikon: '🎓', nama: 'Banyak muka baharu', belia: 4, ajk: -4, muka: 58 }, lama: { ikon: '🧓', nama: 'Kekalkan penyandang', imej: -2, ajk: 4, muka: 18 }, imbang: { ikon: '⚖️', nama: 'Seimbang', muka: 36 } }
  };
  function aktif(p) { var q = p && !p.tamat ? PR().getPRU(p) : null; return q && q.aktif ? q : null; }
  function pc(a) { return Object.assign({ kali: 0, calon: {} }, a && a.pc ? salin(a.pc) : {}); }
  function simpan(pru, kes, nama, patch, main) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ pru: pru }, patch || {}), log: nama ? { tindakan: 'pencalonan', nama: nama, peringkat: 'ahli' } : undefined }); }
  function ditolak(a) { return ['PARLIMEN', 'DUN'].filter(function (j) { return a.ditolak && a.ditolak[j]; }); }
  /** Peluang kedua: selepas sekurang-kurangnya satu permohonan ditolak, sekali setiap pilihan raya. */
  function boleh(p) {
    var q = aktif(p), a = q && q.aktif; if (!a || a.fasa !== 'calon' || !ditolak(a).length || pc(a).kali || (PR().dipecat && PR().dipecat(p))) { return false; }
    var kl = PR().kelayakan(p, true); return ditolak(a).some(function (j) { return kl[j].boleh; });
  }
  /* parti yang bertanding di satu wilayah sahaja: kerusi negeri sama */
  function setempat(p) { return /^(sarawak|sabah)$/i.test(String(p.negeri || '')); }
  /** Tiga kerusi yang belum ada calon. kolam: [{ jenis, nama, kod, negeri, negeriSama }] daripada peta. */
  function kosong(p, kolam) {
    var q = aktif(p), a = q && q.aktif; if (!a) { return []; } var tl = ditolak(a), r = S().rngBerbenih(String(p.id) + '|pc|' + p.tahun + '|' + p.bulan), ada = {}, out = [], sama = String(p.dun || '').toLowerCase(), par = String(p.bahagian || '').toLowerCase();
    var l = (kolam || []).filter(function (k) { return tl.indexOf(k.jenis) >= 0 && String(k.nama).toLowerCase() !== (k.jenis === 'DUN' ? sama : par) && (!setempat(p) || k.negeriSama) && (setempat(p) || !/sarawak|sabah/i.test(k.negeri) || k.negeriSama); });
    function ambil(tapis) { var c = l.filter(function (k) { return !ada[k.jenis + k.kod + k.nama] && tapis(k); }); for (var g = 0; g < 8 && c.length; g++) { var k = c[Math.floor(r() * c.length)], pk = PR().peluangKerusi(p, k.jenis, k); if (pk.boleh) { ada[k.jenis + k.kod + k.nama] = 1; out.push(Object.assign({}, k, { peluang: pk.peluang, tahap: pk.tahap })); return; } } }
    ambil(function (k) { return k.negeriSama && k.jenis === tl[tl.length - 1]; }); ambil(function (k) { return k.negeriSama; }); ambil(function (k) { return !k.negeriSama; }); while (out.length < CONFIG.SENARAI) { var n = out.length; ambil(function (k) { return k.negeriSama; }); if (out.length === n) { break; } }
    return out;
  }
  function catatTolak(jenis, nama) { var p = S().loadPlayer(), q = aktif(p); if (!q || !nama || /^calon muka/.test(nama)) { return; } var pru = salin(q), x = pc(pru.aktif); x.calon[jenis] = String(nama).replace(/ \(.*\)$/, ''); pru.aktif.pc = x; simpan(pru); }
  function hantarKerusi(p, jenis, kerusi, kes, o, tentu) {
    var pru = salin(aktif(p)), a = pru.aktif, x = pc(a), lama = Object.assign({}, a.ditolak); x.kali = 1; a.pc = x; a.ditolak = Object.assign({}, a.ditolak); a.ditolak[jenis] = false; var h = simpan(pru, kes, null); if (!h.ok) { return gagal(h); }
    var bil = 0, r0 = rng(o), r = PR().pilihKerusi(jenis, { kerusi: kerusi, rng: tentu ? function () { return bil++ ? r0() : 0; } : r0 }); if (r.ok) { return r; }
    var p2 = S().loadPlayer(), q2 = salin(aktif(p2)); q2.aktif.ditolak = lama; q2.aktif.pc.kali = 0; simpan(q2, kes && kes.ap ? { ap: -kes.ap } : {}); return r;
  }
  /** Pemain memilih sendiri satu kerusi lain. */
  function mohon(kerusi, o) {
    var p = S().loadPlayer(); if (!boleh(p) || !kerusi || ditolak(aktif(p).aktif).indexOf(kerusi.jenis) < 0) { return gagal('Pilihan tidak sah.'); } if ((Number(p.ap) || 0) < CONFIG.AP) { return gagal('AP tidak mencukupi.'); }
    return hantarKerusi(p, kerusi.jenis, kerusi, { ap: -CONFIG.AP }, o, false);
  }
  function kekuatan(p, k) { return clamp({ selamat: 55, marginal: 46, sukar: 36 }[PR().tahapKerusi(k)] + Math.floor(S().rngBerbenih('kuat|' + k.kod + k.nama)() * 7) - 3, 20, 70); }
  function pilihParti(p, kolam, baik) {
    var l = kosong(p, kolam); if (!l.length) { return null; } var nilai = { sukar: 0, marginal: 1, selamat: 2 }; l = l.slice().sort(function (a, b) { return (nilai[a.tahap] - nilai[b.tahap]) * (baik ? -1 : 1); }); return { jenis: l[0].jenis, kerusi: l[0], kuat: kekuatan(p, l[0]) };
  }
  /** Parti memilih kerusi (kerusi sukar dahulu). */
  function serah(kolam) {
    var p = S().loadPlayer(); if (!boleh(p)) { return gagal('Pilihan tidak sah.'); } var pru = salin(aktif(p)), x = pc(pru.aktif); if (!x.tawar) { x.tawar = pilihParti(p, kolam, false); } if (!x.tawar) { return gagal('Tiada kerusi untuk pilihan ini.'); } pru.aktif.pc = x; var h = simpan(pru); return h.ok ? { ok: true, tawar: x.tawar, minta: !!x.minta } : gagal(h);
  }
  function minta(kolam, o) {
    var p = S().loadPlayer(), M = CONFIG.MINTA; if (!boleh(p)) { return gagal('Pilihan tidak sah.'); } var pru = salin(aktif(p)), x = pc(pru.aktif); if (!x.tawar || x.minta) { return gagal('Pilihan tidak sah.'); } if ((Number(p.ap) || 0) < M.ap) { return gagal('AP tidak mencukupi.'); }
    var b = pilihParti(p, kolam, true), ya = rng(o)() < M.peluang && b && b.kuat > x.tawar.kuat; x.minta = 1; if (ya) { x.tawar = b; } pru.aktif.pc = x; var h = simpan(pru, { ap: -M.ap }, 'Meminta kerusi lebih baik', {}, true); return h.ok ? { ok: true, jaya: !!ya, mesej: ya ? 'Pimpinan menawarkan kerusi lain: ' + b.kerusi.nama + '.' : 'Pimpinan tidak mengubah keputusan.' } : gagal(h);
  }
  function terima(o) { var p = S().loadPlayer(), q = aktif(p), t = q && pc(q.aktif).tawar; if (!boleh(p) || !t) { return gagal('Pilihan tidak sah.'); } return hantarKerusi(p, t.jenis, t.kerusi, { kesetiaan: { perwakilan: CONFIG.TERIMA.perwakilan } }, o, true); }
  function tolak() { var p = S().loadPlayer(); if (!boleh(p)) { return gagal('Pilihan tidak sah.'); } var pru = salin(aktif(p)), x = pc(pru.aktif); x.kali = 1; pru.aktif.pc = x; var h = simpan(pru, { kesetiaan: { ajk: CONFIG.TOLAK.ajk } }, 'Menolak kerusi pilihan parti'); return h.ok ? { ok: true, mesej: 'Anda menolak kerusi itu. Sokongan AJK ' + CONFIG.TOLAK.ajk + '.' } : gagal(h); }

  /* ---------- Malam pengumuman calon ---------- */
  function perluUmum(p) { var q = aktif(p), a = q && q.aktif; return !!(a && !a.bebas && !p.mulaBebas && !(PR().dipecat && PR().dipecat(p)) && (a.fasa === 'runding' || a.fasa === 'manifesto') && a.kerusi && !pc(a).umum); }
  /** { presiden, senarai: [{ kerusi, nama, anda }], muka, wanita }. kolam: kerusi negeri pemain (boleh kosong). */
  function pengumuman(p, kolam) {
    var q = aktif(p), a = q && q.aktif; if (!a || !a.kerusi) { return null; } var r = S().rngBerbenih(String(p.id) + '|pcU|' + p.tahun + '|' + p.bulan), D = modul('MyPolitikData', 'data.js'), x = pc(a), out = [], guna = {}; function tambah(k, j, n, anda) { if (!k || guna[j + k]) { return; } guna[j + k] = 1; out.push({ jenis: j, kerusi: k, nama: n, anda: !!anda }); }
    tambah(a.kerusi.nama, a.candidateType, p.nama, true); if (a.kerusi2) { tambah(a.kerusi2.nama, 'DUN', p.nama, true); } ['PARLIMEN', 'DUN'].forEach(function (j) { if (x.calon[j]) { tambah(j === 'DUN' ? p.dun : p.bahagian, j, x.calon[j], false); } });
    var l = (kolam || []).filter(function (k) { return k.negeriSama; }); for (var i = 0; i < 12 && out.length < 5 && l.length; i++) { var k = l[Math.floor(r() * l.length)]; tambah(k.nama, k.jenis, D.janaNama(r, r() < 0.7 ? 'L' : 'P', null, { etnik: undefined, polos: true, umur: 35 + Math.floor(r() * 25), tahun: parseInt(p.tahun, 10) }), false); }
    return { presiden: !!PR().adalahPresiden(p), senarai: out, muka: 25 + Math.floor(r() * 20), wanita: 18 + Math.floor(r() * 15), jawatankuasa: PR().jawatankuasaCalon(p) };
  }
  /** Tutup malam pengumuman. susun: 'muda'|'lama'|'imbang' (Presiden sahaja). Sokongan +1. */
  function umum(susun, o) {
    var p = S().loadPlayer(); if (!perluUmum(p)) { return gagal('Pilihan tidak sah.'); } var pres = PR().adalahPresiden(p), U = pres ? CONFIG.SUSUN[susun || 'imbang'] : null; if (pres && !U) { return gagal('Pilihan tidak sah.'); }
    var pru = salin(aktif(p)), a = pru.aktif, x = pc(a), kes = {}, patch = {}; x.umum = 1; a.ofsetKerusi = (Number(a.ofsetKerusi) || 0) + CONFIG.PENTAS; x.bantah = a.kerusi.lain && rng(o)() < CONFIG.BANTAH.peluang ? 'tunggu' : 'tiada'; a.pc = x;
    if (U) { if (U.ajk) { kes.kesetiaan = { ajk: U.ajk }; } var M = U.belia || U.imej ? modul('MyPolitikMedia', 'media.js') : null; if (M) { var d = salin(M.getMedia(p)); if (U.belia) { d.belia = clamp((Number(d.belia) || 0) + U.belia, 0, 100); } if (U.imej) { d.persepsi = clamp((Number(d.persepsi) || 0) - U.imej, 0, 100); } patch.media = d; } }
    var h = simpan(pru, kes, 'Malam pengumuman calon', patch); return h.ok ? { ok: true, bantah: x.bantah === 'tunggu' } : gagal(h);
  }
  function adaBantah(p) { var q = aktif(p), a = q && q.aktif; return !!(a && (a.fasa === 'runding' || a.fasa === 'manifesto') && pc(a).bantah === 'tunggu'); }
  function semakBantah(p, c) { var B = CONFIG.BANTAH.CARA[c]; return !B ? 'Pilihan tidak sah.' : B.ap && (Number(p.ap) || 0) < B.ap ? 'AP tidak mencukupi.' : B.myr && (Number(p.myr) || 0) < B.myr ? 'Dana tidak mencukupi.' : ''; }
  function jawabBantah(c, o) {
    var p = S().loadPlayer(), e = adaBantah(p) ? semakBantah(p, c) : 'Pilihan tidak sah.', B = CONFIG.BANTAH; if (e) { return gagal(e); } var C = B.CARA[c], reda = C.reda > 0 && rng(o)() < C.reda, pru = salin(aktif(p)), a = pru.aktif, kes = {}; if (C.ap) { kes.ap = -C.ap; } if (C.myr) { kes.myr = -C.myr; } a.pc.bantah = reda ? 'reda' : 'kekal'; if (!reda) { a.ofsetKerusi = (Number(a.ofsetKerusi) || 0) + B.undi; }
    var h = simpan(pru, kes, 'Bantahan calon luar: ' + C.nama, {}, !!C.ap); return h.ok ? { ok: true, reda: reda, mesej: reda ? 'Bantahan reda. Jentera kawasan itu bersama anda.' : 'Bantahan berterusan. Undi ' + B.undi + '%.' } : gagal(h);
  }
  return { CONFIG: CONFIG, boleh: boleh, kosong: kosong, mohon: mohon, serah: serah, minta: minta, terima: terima, tolak: tolak, catatTolak: catatTolak, perluUmum: perluUmum, pengumuman: pengumuman, umum: umum, adaBantah: adaBantah, semakBantah: semakBantah, jawabBantah: jawabBantah };
});
