/* ==========================================================================
   Nusa Politik — js/pikat-parti.js   (v17.02, maklum balas baris 347, mockup v16-pikat-parti dipersetujui)
   Presiden parti ketua gabungan (UMNO, PAS, PKR) memikat satu parti komponen gabungan lain setiap penggal.
     1. Sasaran: Setia parti itu kepada gabungannya. Tawaran: kuota kerusi, jawatan menteri, dana parti, satu dasar mereka.
     2. Rundingan senyap dua bulan; satu langkah sebulan; berita boleh bocor.
     3. Gabungan sendiri mengundi: perlu dua pertiga. Rakan yang bimbang boleh dipujuk dengan kuota parti anda.
     4. Kerusi parti itu berpindah sebagai satu blok. Pada PRU berikutnya 80% kerusi mereka mengikut.
     5. Janji mesti ditunaikan dalam 6 bulan selepas PRU; jika tidak mereka keluar dan lawan boleh memikat rakan anda.
   State p.pikat = { kunci, sasaran, dari, slot, n, setia, fasa:'runding'|'undi'|'tamat', tawar:[], bonus, risiko, mula, langkahI, pujuk:[], hasil, tunggu,
                     ahli:[{ kod, dari, slot, n, i, janji:{kod:0|1}, nilai: idx|0 }], lawan:{ kod: mata }, mungkir: idx }
   ANDAIAN: Setia, kerusi, peluang dan undi ialah angka permainan, bukan penilaian parti sebenar. Semua tokoh NPC rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPikatParti = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function JR() { return modul('MyPolitikJatuhRakan', 'jatuh-rakan.js'); }
  function RG() { return modul('MyPolitikRundingan', 'rundingan.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    TAWAR: { kuota: { ikon: '💺', nama: 'Kuota kerusi PRU', mata: 20 }, menteri: { ikon: '🏛️', nama: 'Satu jawatan menteri', mata: 18 }, dana: { ikon: '💰', nama: 'Dana parti', mata: 10, myr: 500000 }, dasar: { ikon: '📜', nama: 'Terima satu dasar mereka', mata: 12 } },
    MULA: { ap: 2, risiko: 30 }, BULAN: 2, LANGKAH: { jamu: { ap: 1, mata: 8, risiko: 10 }, masalah: { ap: 1, mata: 6, setia: -6, risiko: 15 }, tengah: { myr: 50000, risiko: -12 } },
    UNDI: { sendiri: 9, lain: [4, 3, 2], ambang: 2 / 3, bimbang: 60, bimbangTanpa: 40 }, PUJUK: { akarUmbi: -3 },
    JAYA: { lawan: -10, integriti: -3, ikut: 0.8 }, GAGAL: { reputasi: -3, tunggu: 12, rapat: 10 }, SEBELUM: 4,
    TUNAI: { kuota: { ap: 1, akarUmbi: -2 }, menteri: { ap: 1, hub: -3 }, dasar: { ap: 1, reputasi: -1 } }, JANJI: 6, KELUAR: { reputasi: -3 }, BALAS: { bulan: 24, peluang: 0.05, hub: 60 },
    SOLO: { MUDA: 1 }, TAMBAH: { PN: { PEJUANG: 1.2 } }
  };
  function g(p) { var J = JR(), z = J && RG() ? RG().gabPemain(p) : null; return z && J.CONFIG.UTAMA[z] === p.parti && !(p.tg && p.tg.kini) && !/^PSENDIRI$/.test(p.parti) ? z : null; }
  function kunci(p) { var k = p.kerusiNasional; return k ? k.tahun + '-' + k.bulan : ''; }
  function ambil(p) { var x = p && p.pikat && typeof p.pikat === 'object' ? salin(p.pikat) : {}; x.ahli = Array.isArray(x.ahli) ? x.ahli : []; x.lawan = x.lawan || {}; if (x.kunci && x.kunci !== kunci(p) && x.fasa !== 'runding' && x.fasa !== 'undi') { x = { ahli: x.ahli, lawan: x.lawan, mungkir: x.mungkir, tunggu: x.tunggu }; } return x; }
  function simpan(x, kes, nama, patch, main) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ pikat: x }, patch || {}), log: nama ? { tindakan: 'pikat_parti', nama: nama, peringkat: 'pusat' } : undefined }); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function hub(p) { return clamp(Number(PR().getPRU(p).hubunganGabungan) || 50, 0, 100); }
  /** Dana parti (js/kewangan-parti.js): { sebab, kparti }. */
  function dana(p, n) { var K = modul('MyPolitikKewanganParti', 'kewangan-parti.js'); return K && K.guna ? K.guna(p, n) : { sebab: 'Dana parti tidak mencukupi.' }; }

  /** Kerusi gabungan luar: [{ kod, slot, n }]. Gabungan yang sudah menjadi rakan kerajaan tidak disenaraikan. */
  function luar(p) {
    var k = p.kerusiNasional, l = []; if (!k) { return l; } try { l = RG().calonDari(p, { tahun: k.tahun, bulan: k.bulan, parti: k.parti, rakan: k.rakan, bebas: k.bebas, pembangkang: k.pembangkang, kerajaan: false, dun: k.dun }, 50); } catch (e) { l = []; }
    return l.filter(function (c) { return (k.gabungan || []).indexOf(c.kod) < 0 && c.n > 0; });
  }
  function sasaran(p) {
    if (!g(p) || !p.kerusiNasional) { return []; } var x = ambil(p), B = JR().CONFIG.BAHAGIAN, K = JR().CONFIG.KOMPONEN, U = JR().CONFIG.UTAMA, out = [], r = S().rngBerbenih(String(p.id) + '|pikat|' + kunci(p));
    luar(p).forEach(function (c) {
      if (c.kod === 'BEBAS') { Object.keys(CONFIG.SOLO).forEach(function (z) { var s = 40 + Math.round(r() * 20); if (c.n >= CONFIG.SOLO[z]) { out.push({ kod: z, dari: 'SOLO', slot: 'BEBAS', n: CONFIG.SOLO[z], setia: s }); } }); return; } if (!B[c.kod]) { return; }
      var bh = Object.assign({}, B[c.kod], CONFIG.TAMBAH[c.kod] || {}), t = Object.keys(bh).reduce(function (a, z) { return a + bh[z]; }, 0);
      Object.keys(bh).filter(function (z) { return z !== U[c.kod]; }).forEach(function (z) { var s = Math.round(32 + 30 * Math.sqrt(bh[z] / 38) + r() * 22), n = Math.max(1, Math.round(c.n * K * bh[z] / t)); if (n <= c.n) { out.push({ kod: z, dari: c.kod, slot: c.slot, n: n, setia: clamp(s, 25, 92) }); } });
    });
    return out.filter(function (z) { return !x.ahli.some(function (a) { return a.kod === z.kod; }); }).sort(function (a, b) { return a.setia - b.setia; });
  }
  function semakAm(p) {
    if (!g(p)) { return 'Hanya untuk parti ketua gabungan.'; } if (!PR().adalahPresiden(p)) { return 'Hanya Presiden parti boleh buat ini.'; } if (!p.kerusiNasional) { return 'Dibuka selepas pilihan raya umum pertama.'; } var x = ambil(p), q = PR().getPRU(p);
    if (q.aktif || (q.nasional && !q.nasional.selesai)) { return 'Pilihan raya sedang berjalan.'; } if (x.fasa && !(x.fasa === 'tamat' && x.hasil !== 'jaya')) { return 'Satu sasaran sahaja setiap penggal.'; } if (x.tunggu && idx(p) < x.tunggu) { return 'Boleh cuba lagi dalam ' + (x.tunggu - idx(p)) + ' bulan.'; } return q.tahunPRU * 12 + q.bulanPRU - idx(p) <= CONFIG.SEBELUM ? 'Terlalu dekat dengan pilihan raya.' : '';
  }
  function peluang(setia, tawar, bonus) { return clamp(Math.round((74 - setia) / 2 + (tawar || []).reduce(function (a, t) { return a + CONFIG.TAWAR[t].mata; }, 0) + (bonus || 0)), 5, 90); }
  function kuotaN(z) { return Math.max(2, z.n + 1); }
  function mula(kod, tawar) {
    var p = S().loadPlayer(), e = semakAm(p); if (e) { return gagal(e); } var z = sasaran(p).filter(function (c) { return c.kod === kod; })[0], t = (tawar || []).filter(function (c, i, a) { return CONFIG.TAWAR[c] && a.indexOf(c) === i; }); if (!z) { return gagal('Pilihan tidak sah.'); } if (!t.length) { return gagal('Pilih sekurang-kurangnya satu tawaran.'); }
    if ((Number(p.ap) || 0) < CONFIG.MULA.ap) { return gagal('AP tidak mencukupi.'); } var dn = t.indexOf('dana') >= 0 ? dana(p, CONFIG.TAWAR.dana.myr).sebab : ''; if (dn) { return gagal(dn); }
    var x = ambil(p); Object.assign(x, { kunci: kunci(p), sasaran: z.kod, dari: z.dari, slot: z.slot, n: z.n, setia: z.setia, fasa: 'runding', tawar: t, bonus: 0, risiko: CONFIG.MULA.risiko, mula: idx(p), langkahI: 0, pujuk: [], hasil: '' }); delete x.tunggu;
    var h = simpan(x, { ap: -CONFIG.MULA.ap }, 'Rundingan senyap dengan parti lain bermula', {}, true); return h.ok ? { ok: true, mesej: 'Rundingan senyap bermula. Jawapan dalam 2 bulan.' } : gagal(h);
  }
  function semakLangkah(p, a) { var x = ambil(p), C = CONFIG.LANGKAH[a]; if (x.fasa !== 'runding' || !C) { return 'Tiada rundingan.'; } if (x.langkahI === idx(p)) { return 'Satu langkah sahaja setiap bulan.'; } if (C.ap && (Number(p.ap) || 0) < C.ap) { return 'AP tidak mencukupi.'; } return C.myr ? dana(p, C.myr).sebab : ''; }
  function langkah(a) {
    var p = S().loadPlayer(), e = semakLangkah(p, a); if (e) { return gagal(e); } var x = ambil(p), C = CONFIG.LANGKAH[a]; x.langkahI = idx(p); x.risiko = clamp(x.risiko + C.risiko, 0, 95); if (a === 'jamu') { x.bonus += C.mata; } if (C.setia) { x.setia = Math.max(0, x.setia + C.setia); }
    var h = simpan(x, C.ap ? { ap: -C.ap } : {}, 'Rundingan senyap: langkah baharu', C.myr ? { kparti: dana(p, C.myr).kparti } : {}, !!C.ap); return h.ok ? { ok: true, mesej: 'Peluang ' + peluang(x.setia, x.tawar, x.bonus) + '%. Risiko bocor ' + x.risiko + '%.' } : gagal(h);
  }
  function henti() { var p = S().loadPlayer(), x = ambil(p); if (x.fasa !== 'runding' && x.fasa !== 'undi') { return gagal('Tiada rundingan.'); } x.fasa = 'tamat'; x.hasil = 'batal'; x.tunggu = idx(p) + CONFIG.GAGAL.tunggu; var h = simpan(x, {}, 'Rundingan senyap dihentikan'); return h.ok ? { ok: true, mesej: 'Rundingan dihentikan.' } : gagal(h); }

  /* ---------- undian gabungan sendiri ---------- */
  function undian(p) {
    var x = ambil(p); if (x.fasa !== 'undi') { return null; } var U = CONFIG.UNDI, G0 = g(p), B = JR().CONFIG.BAHAGIAN[G0], h = hub(p), had = x.tawar.indexOf('kuota') >= 0 ? U.bimbang : U.bimbangTanpa, r = S().rngBerbenih(String(p.id) + '|pikatU|' + x.kunci), l = Object.keys(B).filter(function (z) { return z !== p.parti; }).sort(function (a, b) { return B[b] - B[a]; });
    var lain = l.map(function (z, i) { var hb = Math.round(h + (r() - 0.5) * 30), pj = x.pujuk.indexOf(z) >= 0; return { kod: z, undi: U.lain[Math.min(i, U.lain.length - 1)], setuju: pj || hb >= had, pujuk: pj }; }), j = U.sendiri + lain.reduce(function (a, z) { return a + z.undi; }, 0), s = U.sendiri + lain.reduce(function (a, z) { return a + (z.setuju ? z.undi : 0); }, 0), perlu = Math.ceil(j * U.ambang - 1e-9);
    return { sendiri: U.sendiri, lain: lain, jumlah: j, sokong: s, perlu: perlu, lulus: s >= perlu };
  }
  function pujuk(kod) { var p = S().loadPlayer(), u = undian(p); if (!u || !u.lain.some(function (z) { return z.kod === kod && !z.setuju; })) { return gagal('Pilihan tidak sah.'); } var x = ambil(p); x.pujuk.push(kod); var h = simpan(x, { kesetiaan: { akarUmbi: CONFIG.PUJUK.akarUmbi } }, 'Kuota parti sendiri diberi kepada rakan'); return h.ok ? { ok: true, mesej: 'Rakan itu kini bersetuju. Akar Umbi ' + CONFIG.PUJUK.akarUmbi + '.' } : gagal(h); }
  function pindahKerusi(p, slot, n, masuk) {
    var k = salin(p.kerusiNasional), a = masuk ? 1 : -1; n = masuk ? n : Math.min(n, k.rakan); k.rakan += a * n; if (slot === 'BEBAS' || !masuk) { k.bebas -= a * n; } else { k.ubah = Object.assign({ PH: 0, PN: 0 }, k.ubah || {}); k.ubah[slot] = (k.ubah[slot] || 0) - n; } if (k.bebas < 0) { k.rakan += k.bebas; k.bebas = 0; } k.pembangkang = 222 - k.parti - k.rakan - k.bebas; return k;
  }
  function terima() {
    var p = S().loadPlayer(), u = undian(p); if (!u) { return gagal('Tiada undian.'); } if (!u.lulus) { return gagal('Sokongan belum cukup dua pertiga.'); } var x = ambil(p), J = CONFIG.JAYA, kn = pindahKerusi(p, x.slot, x.n, true), jj = {}; var dn = x.tawar.indexOf('dana') >= 0 ? dana(p, CONFIG.TAWAR.dana.myr) : null; if (dn && dn.sebab) { return gagal(dn.sebab); }
    x.tawar.forEach(function (t) { if (t !== 'dana') { jj[t] = 0; } }); x.ahli = x.ahli.concat([{ kod: x.sasaran, dari: x.dari, slot: x.slot, n: x.n, i: idx(p), janji: jj, nilai: 0 }]); if (x.dari !== 'SOLO') { x.lawan[x.dari] = (x.lawan[x.dari] || 0) + J.lawan; } x.fasa = 'tamat'; x.hasil = 'jaya';
    var h = simpan(x, {}, x.sasaran + ' menyertai gabungan', Object.assign({ kerusiNasional: kn }, dn ? { kparti: dn.kparti } : {})); if (!h.ok) { return gagal(h); } var I = modul('MyPolitikIntegriti', 'integriti.js'); if (I && I.ubahSkor) { I.ubahSkor(J.integriti, 'Tuduhan membeli parti'); }
    return { ok: true, jaya: true, kod: x.sasaran, n: x.n, dari: x.dari, mesej: x.sasaran + ' menyertai gabungan anda dengan ' + x.n + ' kerusi.' };
  }

  /* ---------- janji ---------- */
  function semakTunai(p, kod, t) {
    var a = ambil(p).ahli.filter(function (z) { return z.kod === kod; })[0], T = CONFIG.TUNAI[t]; if (!a || !T || a.janji[t] !== 0) { return 'Pilihan tidak sah.'; } if (!PR().adalahPresiden(p)) { return 'Hanya Presiden parti boleh buat ini.'; } if (t === 'menteri' && !(p.kerusiNasional && p.kerusiNasional.kerajaan)) { return 'Hanya apabila gabungan anda memerintah.'; }
    return (Number(p.ap) || 0) < T.ap ? 'AP tidak mencukupi.' : '';
  }
  function tunai(kod, t) {
    var p = S().loadPlayer(), e = semakTunai(p, kod, t); if (e) { return gagal(e); } var x = ambil(p), T = CONFIG.TUNAI[t], kes = { ap: -T.ap }, patch = {}; x.ahli.forEach(function (z) { if (z.kod === kod) { z.janji[t] = 1; } }); if (T.akarUmbi) { kes.kesetiaan = { akarUmbi: T.akarUmbi }; } if (T.reputasi) { kes.reputasi = T.reputasi; } if (T.hub) { var pr = salin(PR().getPRU(p)); pr.hubunganGabungan = clamp(hub(p) + T.hub, 0, 100); patch.pru = pr; }
    var h = simpan(x, kes, 'Janji kepada ' + kod + ' ditunaikan', patch, true); return h.ok ? { ok: true, mesej: 'Janji ditunaikan: ' + CONFIG.TAWAR[t].nama + '.' } : gagal(h);
  }
  function belum(p, a) { var kj = p.kerusiNasional && p.kerusiNasional.kerajaan; return Object.keys(a.janji || {}).filter(function (t) { return a.janji[t] === 0 && (t !== 'menteri' || kj); }); }

  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.pikat) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat || !p.pikat) { return { peristiwa: ev }; } var x = ambil(p), i = idx(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|pikatB|' + i), q = PR().getPRU(p), kes = {}, patch = {}, G0 = g(p), ubah = false;
    function kata(m, u) { ev.push({ jenis: u ? 'pikat_parti' : 'tg', mesej: m }); }
    function tamat(h) { x.fasa = 'tamat'; x.hasil = h; x.tunggu = i + CONFIG.GAGAL.tunggu; kes.reputasi = (kes.reputasi || 0) + CONFIG.GAGAL.reputasi; ubah = true; }
    if (q.aktif || (q.nasional && !q.nasional.selesai)) { return { peristiwa: ev }; }
    if ((x.fasa === 'runding' || x.fasa === 'undi') && (!G0 || !PR().adalahPresiden(p) || x.kunci !== kunci(p))) { x.fasa = 'tamat'; x.hasil = 'batal'; ubah = true; }
    else if (x.fasa === 'runding') {
      if (r() * 100 < x.risiko / 2) { tamat('bocor'); kata('📰 Rundingan dengan ' + x.sasaran + ' bocor. Gabungan mereka kini lebih rapat. Reputasi ' + CONFIG.GAGAL.reputasi + '.', true); }
      else if (i - x.mula >= CONFIG.BULAN) { ubah = true; if (r() * 100 < peluang(x.setia, x.tawar, x.bonus)) { x.fasa = 'undi'; kata('🤝 ' + x.sasaran + ' bersedia menyertai gabungan anda. Rakan gabungan perlu mengundi.', true); } else { tamat('tolak'); kata('❌ ' + x.sasaran + ' menolak tawaran anda. Reputasi ' + CONFIG.GAGAL.reputasi + '.', true); } }
    }
    if (x.ahli.length && p.kerusiNasional) {
      x.ahli = x.ahli.filter(function (a) {
        var kn = p.kerusiNasional, ik = kn.tahun * 12 + kn.bulan; if (!a.nilai && ik > a.i) { a.nilai = ik + CONFIG.JANJI; ubah = true; } if (!a.nilai || a.selesai) { return true; } var b = belum(p, a); if (!b.length) { if (i >= a.nilai) { a.selesai = true; ubah = true; } return true; }
        if (a.nilai - i === 3) { kata('⏳ ' + a.kod + ' menunggu janji anda ditunaikan. Baki 3 bulan.', true); } if (i < a.nilai) { return true; }
        ubah = true; patch.kerusiNasional = pindahKerusi(Object.assign({}, p, patch), 'BEBAS', a.n, false); kes.reputasi = (kes.reputasi || 0) + CONFIG.KELUAR.reputasi; x.mungkir = i; kata('🚪 ' + a.kod + ' keluar daripada gabungan kerana janji tidak ditunaikan. Kerusi −' + a.n + ', Reputasi ' + CONFIG.KELUAR.reputasi + '.', true); return false;
      });
    }
    if (p.kerusiNasional && x.mungkir) {
      if (!x.balasI && i > x.mungkir && i - x.mungkir <= CONFIG.BALAS.bulan && G0 && hub(p) < CONFIG.BALAS.hub && r() < CONFIG.BALAS.peluang) {   // lawan memikat rakan anda (sekali)
        var kc = JR().rakan(p).filter(function (z) { return z.n > 0 && !z.keluar; }).sort(function (a, b) { return a.n - b.n; })[0]; if (kc) { x.balasI = i; ubah = true; patch.kerusiNasional = pindahKerusi(Object.assign({}, p, patch), 'BEBAS', Math.min(3, kc.n), false); kata('🧲 Gabungan lawan memikat beberapa wakil ' + kc.kod + '. Kerusi gabungan anda −' + Math.min(3, kc.n) + '.', true); }
      }
    }
    if (ubah) { simpan(x, kes, null, patch); } return { peristiwa: ev };
  }
  /** PRU berikutnya: 80% kerusi parti yang dipikat mengikut mereka (js/pru.js janaNasional). */
  function faktorNasional(p, parti, rakan) { var l = p && p.pikat && Array.isArray(p.pikat.ahli) && g(p) ? p.pikat.ahli : [], n = Math.round(l.reduce(function (a, z) { return a + z.n * CONFIG.JAYA.ikut; }, 0)); return { parti: parti, rakan: Math.min(222 - parti, rakan + n) }; }
  /** Kesan terhadap kesediaan gabungan lain dalam rundingan (js/rundingan.js). */
  function hubLawan(p, kod) { return p && p.pikat && p.pikat.lawan ? clamp(Number(p.pikat.lawan[kod]) || 0, -30, 0) : 0; }
  function keadaan(p) {
    if (!g(p)) { return null; } var x = ambil(p), am = semakAm(p), i = idx(p);
    return { x: x, am: am, sasaran: am ? [] : sasaran(p), bulan: x.fasa === 'runding' ? Math.min(CONFIG.BULAN, i - x.mula + 1) : 0, peluang: x.fasa === 'runding' ? peluang(x.setia, x.tawar, x.bonus) : 0, langkah: Object.keys(CONFIG.LANGKAH).reduce(function (o, a) { o[a] = semakLangkah(p, a); return o; }, {}), undian: undian(p),
      ahli: x.ahli.map(function (a) { return { kod: a.kod, n: a.n, dari: a.dari, selesai: !!a.selesai, baki: a.nilai ? Math.max(0, a.nilai - i) : null, janji: Object.keys(a.janji || {}).map(function (t) { return { id: t, nama: CONFIG.TAWAR[t].nama, ikon: CONFIG.TAWAR[t].ikon, siap: a.janji[t] === 1, sebab: a.janji[t] === 1 ? '' : semakTunai(p, a.kod, t) }; }) }; }) };
  }
  function menunggu(p) { var x = p && p.pikat; return x && x.fasa === 'undi' && x.kunci === kunci(p) ? 1 : 0; }
  return { CONFIG: CONFIG, keadaan: keadaan, sasaran: sasaran, peluang: peluang, kuotaN: kuotaN, mula: mula, langkah: langkah, henti: henti, undian: undian, pujuk: pujuk, terima: terima, tunai: tunai, prosesBulan: prosesBulan, faktorNasional: faktorNasional, hubLawan: hubLawan, menunggu: menunggu };
});
