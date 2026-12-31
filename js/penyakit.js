/* ==========================================================================
   Nusa Politik — js/penyakit.js   (v16.85, maklum balas baris 328 dan 330, mockup dipersetujui)
   🏥 Klinik, penyakit dan rawatan.
     - Klinik: pemeriksaan tahunan, rawatan biasa (Kesihatan +10), rehat di hospital (Kesihatan +25).
     - Empat penyakit, satu pada satu masa, tiga tahap. Tahap 1 naik ke 2 selepas 12 bulan, 2 ke 3 selepas 18 bulan jika tidak dirawat.
       v16.87: kiraan bermula hanya selepas pemain dimaklumkan; kali pertama kritikal = amaran, bukan kematian.
     - Rawatan: hospital swasta, hospital kerajaan (5% kos), ubat dan rehat (tidak merebak). Kos naik ikut umur dan tahap.
     - Ahli Parlimen dan Menteri bayar separuh; insurans menanggung 60% penyakit yang bermula sekurang-kurangnya 3 bulan selepas dibeli.
     - Risiko meninggal (hayat.js, setiap Januari): Tahap 2 8%, Tahap 3 25%; separuh semasa dirawat.
     - Boleh dimatikan pada kad Klinik (p.sakit.padam).
   State p.sakit = { padam, kini:{ id, tahap, mula, naik, kesan, rawat:{ cara, siap } | null }, insurans, periksa, biasa, wad, jeda, akhir }
   ANDAIAN: semua angka ialah angka permainan, bukan data atau nasihat perubatan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikPenyakit = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  function umur(p) { var H = modul('MyPolitikHayat', 'hayat.js'); return H && H.umurSemasa ? H.umurSemasa(p) || 0 : 0; }
  var JENIS = {
    kencing: { ikon: '🩸', nama: 'Kencing manis', umur: 40 }, jantung: { ikon: '🫀', nama: 'Penyakit jantung', umur: 45 },
    paru: { ikon: '🫁', nama: 'Penyakit paru-paru', umur: 50 }, ahmar: { ikon: '🧠', nama: 'Angin ahmar', umur: 55 }
  };
  var CONFIG = {
    KADAR: [[70, 0.2], [60, 0.14], [50, 0.07], [40, 0.025]], STRES: 1.6, LEMAH: 1.5, GEJALA: 4, JEDA: 24, TANGGUH: 12, KRITIKAL: 25,
    TAHAP: { 1: { had: 70, rosak: 2, naik: 12, mati: 0, ap: 0 }, 2: { had: 55, rosak: 3, naik: 18, mati: 0.08, ap: 0 }, 3: { had: 40, rosak: 4, naik: 0, mati: 0.25, ap: 4 } },
    PERIKSA: 300, BIASA: { myr: 800, sihat: 10 }, WAD: { myr: 6000, ap: 4, sihat: 25, jeda: 6 },
    KOS: 20000, SIHAT: 20, INSURANS: { myr: 250, tanggung: 0.6, tunggu: 3 },
    RAWAT: { swasta: { ikon: '🏥', nama: 'Hospital swasta', bulan: 1, jaya: [85, 70, 50], kos: 1 }, kerajaan: { ikon: '🏛️', nama: 'Hospital kerajaan', bulan: 3, jaya: [70, 55, 35], kos: 0.05 }, luar: { ikon: '✈️', nama: 'Rawatan di luar negara', bulan: [2, 4, 7], jaya: [95, 85, 70], kos: 3 }, ubat: { ikon: '🌿', nama: 'Ubat dan rehat', bulanan: 600 } },
    DIRAWAT: { ap: 3, stres: -5 }
  };
  function get(p) { var x = p && p.sakit && typeof p.sakit === 'object' ? JSON.parse(JSON.stringify(p.sakit)) : {}; if (x.kini && !JENIS[x.kini.id]) { x.kini = null; } return x; }
  function kini(p) { var x = p && p.sakit; return x && !x.padam && x.kini && JENIS[x.kini.id] ? x.kini : null; }
  /** js/stress.js: had Kesihatan akibat penyakit, dan kemerosotan bulanan. */
  function had(p) { var k = kini(p); return k ? CONFIG.TAHAP[k.tahap].had : 100; }
  function rosak(p) { var k = kini(p); return k && !k.rawat ? CONFIG.TAHAP[k.tahap].rosak : 0; }
  /** js/hayat.js: risiko meninggal setahun (0-1). */
  function risiko(p) { var k = kini(p); return k && k.kesan && k.sedar && idx(p) - k.sedar >= CONFIG.TANGGUH ? CONFIG.TAHAP[k.tahap].mati * (k.rawat ? 0.5 : 1) : 0; }
  /** v16.87: pemain dimaklumkan; tempoh merebak dan risiko dikira dari sekarang. */
  function tandaSedar(k, i) { if (k.sedar) { return; } k.kesan = true; k.sedar = i; if (CONFIG.TAHAP[k.tahap].naik) { k.naik = i + CONFIG.TAHAP[k.tahap].naik; } }
  /** js/hayat.js: kali pertama kritikal menjadi amaran. Pulang mesej, atau '' jika amaran sudah diberi. */
  function kritikal() {
    var p = S().loadPlayer(), x = get(p), k = x.kini; if (!k || k.amaran) { return ''; } k.amaran = idx(p); var sht = Number(p.kesihatan === undefined ? 100 : p.kesihatan), r = simpan(x, {}, 'Dimasukkan ke unit rawatan rapi', { kesihatan: Math.max(5, sht - CONFIG.KRITIKAL) });
    return r.ok ? 'Anda dimasukkan ke unit rawatan rapi kerana ' + JENIS[k.id].nama + '. Dapatkan rawatan segera di Klinik. Jika berlaku lagi, anda boleh meninggal dunia.' : '';
  }
  /** v16.87: watak yang meninggal akibat penyakit tanpa amaran (pepijat v16.85 dan v16.86) boleh disambung sekali. */
  function bolehPulih(p) { var t = p && p.tamat, k = p && p.sakit && p.sakit.kini; return !!(t && t.penyakit && !(k && k.amaran)); }
  function pulih() {
    var p = S().loadPlayer(); if (!bolehPulih(p)) { return { ok: false, ralat: 'Tidak tersedia.' }; } var x = get(p); x.kini = null; x.jeda = idx(p) + CONFIG.JEDA; x.akhir = idx(p); return Object.assign(simpan(x, {}, 'Watak disambung semula', { tamat: null, kesihatan: 80 }), { mesej: 'Watak anda disambung semula dan sudah sembuh.' });
  }
  function namaKini(p) { var k = kini(p); return k ? JENIS[k.id].nama : ''; }
  function bantuan(p) { var P = modul('MyPolitikPRU', 'pru.js'), K = modul('MyPolitikKabinet', 'kabinet.js'), k = K && K.getKabinet ? K.getKabinet(p) : null; return !!((P && P.pegang && P.pegang(p, 'MP')) || (k && k.hasGovernmentRole && /MENTERI/.test(k.roleLevel))); }
  function insuransSah(p) { var x = get(p); return !!(x.insurans && x.kini && x.insurans <= x.kini.mula - CONFIG.INSURANS.tunggu); }
  function kosPenuh(u, tahap) { return Math.round(CONFIG.KOS * Math.min(3.5, 1 + Math.max(0, u - 40) * 0.05) * Math.pow(2, tahap - 1) / 100) * 100; }
  function kos(p, cara) { var k = kini(p), R = CONFIG.RAWAT[cara]; if (!k || !R || R.bulanan) { return R && R.bulanan || 0; } return Math.round(kosPenuh(umur(p), k.tahap) * R.kos * (bantuan(p) ? 0.5 : 1) * (insuransSah(p) ? 1 - CONFIG.INSURANS.tanggung : 1) / 10) * 10; }
  function simpan(x, kes, log, patch) { var r = S().applyEffects(kes || {}, { kiraTindakan: false, tanpaKesukaran: true, pindahan: true, patch: Object.assign({ sakit: x }, patch || {}), log: log ? { tindakan: 'klinik', nama: log, peringkat: 'ahli' } : undefined }); return r && r.ok ? { ok: true } : { ok: false, ralat: r && r.ralat || 'Gagal.' }; }
  function sihatkan(n) { var T = modul('MyPolitikStres', 'stress.js'); if (T && T.laras) { T.laras({ kesihatan: n }); } }
  /** v17.29 (baris 426): tempoh rawatan ikut tahap; cuti sakit melebihi 6 bulan memerlukan pemangku bagi pemegang jawatan kerajaan. */
  function tempoh(a, tahap) { var b = CONFIG.RAWAT[a] && CONFIG.RAWAT[a].bulan; return Array.isArray(b) ? b[tahap - 1] : b || 0; }
  function jawatanRasmi(p) { if (p.tyt && p.tyt.aktif) { return 'Yang di-Pertua Negeri'; } var K = modul('MyPolitikKabinet', 'kabinet.js'), k = K && K.getKabinet ? K.getKabinet(p) : null; return k && k.hasGovernmentRole ? k.portfolioName || 'Menteri' : ''; }
  function pemangku(p) { var D = modul('MyPolitikData', 'data.js'), r = S().rngBerbenih(String(p.id) + '|pemangku|' + idx(p)); return D && D.janaNama ? D.janaNama(r, r() < 0.8 ? 'L' : 'P', 'dato', {}) : 'Timbalan anda'; }
  function semak(p, a) {
    if (!p || p.tamat) { return 'Tiada profil pemain.'; } var x = get(p), i = idx(p), k = kini(p), T = CONFIG, dana = Number(p.myr) || 0, ap = Number(p.ap) || 0; if (x.padam) { return 'Sistem penyakit dimatikan.'; }
    if (a === 'periksa') { return x.periksa === parseInt(p.tahun, 10) ? 'Pemeriksaan sudah dibuat tahun ini.' : dana < T.PERIKSA ? 'Dana tidak mencukupi.' : ''; }
    if (a === 'biasa') { return x.biasa === i ? 'Rawatan biasa sekali sebulan.' : dana < T.BIASA.myr ? 'Dana tidak mencukupi.' : ''; }
    if (a === 'wad') { return x.wad && i - x.wad < T.WAD.jeda ? 'Boleh dibuat semula dalam ' + (T.WAD.jeda - i + x.wad) + ' bulan.' : ap < T.WAD.ap ? 'AP tidak mencukupi.' : dana < T.WAD.myr ? 'Dana tidak mencukupi.' : ''; }
    if (a === 'insurans') { return x.insurans ? '' : dana < T.INSURANS.myr ? 'Dana tidak mencukupi.' : ''; }
    if (T.RAWAT[a]) { return !k || !k.kesan ? 'Tiada penyakit untuk dirawat.' : k.rawat && (k.rawat.cara !== 'ubat' || a === 'ubat') ? 'Rawatan sedang berjalan.' : dana < kos(p, a) ? 'Dana tidak mencukupi.' : ''; }
    return 'Pilihan tidak sah.';
  }
  function klinik(a) {
    var p = S().loadPlayer(), e = semak(p, a), x, r; if (e) { return { ok: false, ralat: e }; } x = get(p);
    if (a === 'periksa') {
      x.periksa = parseInt(p.tahun, 10); var ada = !!x.kini; if (ada) { tandaSedar(x.kini, idx(p)); } r = simpan(x, { myr: -CONFIG.PERIKSA }, 'Pemeriksaan kesihatan'); if (!r.ok) { return r; }
      return { ok: true, sakit: ada, mesej: ada ? 'Doktor mengesan ' + JENIS[x.kini.id].nama + ' Tahap ' + x.kini.tahap + '. Pilih rawatan.' : 'Keputusan baik. Tiada penyakit dikesan.' };
    }
    if (a === 'biasa') { x.biasa = idx(p); r = simpan(x, { myr: -CONFIG.BIASA.myr }, 'Rawatan biasa di klinik'); if (r.ok) { sihatkan(CONFIG.BIASA.sihat); } return r.ok ? { ok: true, mesej: 'Rawatan selesai. Kesihatan bertambah.' } : r; }
    if (a === 'wad') { x.wad = idx(p); r = simpan(x, { ap: -CONFIG.WAD.ap, myr: -CONFIG.WAD.myr }, 'Rehat di hospital'); if (r.ok) { sihatkan(CONFIG.WAD.sihat); } return r.ok ? { ok: true, mesej: 'Anda berehat di hospital. Kesihatan bertambah.' } : r; }
    if (a === 'insurans') { var beli = !x.insurans; x.insurans = beli ? idx(p) : 0; r = simpan(x, beli ? { myr: -CONFIG.INSURANS.myr } : {}, beli ? 'Insurans kesihatan dibeli' : 'Insurans kesihatan dihentikan'); return r.ok ? { ok: true, mesej: beli ? 'Insurans kesihatan bermula.' : 'Insurans kesihatan dihentikan.' } : r; }
    var R = CONFIG.RAWAT[a], n = kos(p, a), bl = tempoh(a, x.kini.tahap), jr = a === 'luar' ? jawatanRasmi(p) : ''; x.kini.rawat = { cara: a, siap: bl ? idx(p) + bl : 0 }; if (jr && bl > 6) { x.kini.rawat.pemangku = pemangku(p); x.kini.rawat.jawatan = jr; } r = simpan(x, { myr: -n }, 'Rawatan: ' + R.nama); return r.ok ? { ok: true, mesej: 'Rawatan bermula. ' + (x.kini.rawat.pemangku ? x.kini.rawat.pemangku + ' memangku jawatan ' + jr + ' sepanjang cuti sakit anda. ' : jr ? 'Cuti sakit anda diluluskan. ' : '') + (bl ? 'Keputusan dalam ' + bl + ' bulan.' : 'Penyakit tidak akan merebak.') } : r;
  }
  function togol() { var p = S().loadPlayer(), x = get(p), r; x.padam = !x.padam; if (x.padam) { x.kini = null; x.insurans = 0; } r = simpan(x, {}); return r.ok ? { ok: true, mesej: x.padam ? 'Sistem penyakit dimatikan.' : 'Sistem penyakit dihidupkan.' } : r; }
  function peluangSebulan(p) {
    var u = umur(p), K = CONFIG.KADAR, q = 0; for (var i = 0; i < K.length; i++) { if (u >= K[i][0]) { q = K[i][1]; break; } }
    if ((Number(p.stress) || 0) > 60) { q *= CONFIG.STRES; } if (Number(p.kesihatan === undefined ? 100 : p.kesihatan) < 50) { q *= CONFIG.LEMAH; } return q / 12;
  }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; } var x = get(p), i = idx(p), k, T, patch = {}, kes = {}, dana = Number(p.myr) || 0; if (x.padam || x.akhir === i) { return { peristiwa: ev }; } x.akhir = i;
    var r = (o && o.rng) || S().rngBerbenih(p.id + '|' + i + '|penyakit'), kata = function (m) { ev.push({ jenis: 'sakit', mesej: m }); };
    if (x.insurans) { if (dana >= CONFIG.INSURANS.myr) { dana -= CONFIG.INSURANS.myr; kes.myr = -CONFIG.INSURANS.myr; } else { x.insurans = 0; kata('Insurans kesihatan anda tamat kerana Dana tidak mencukupi.'); } }
    k = x.kini;
    if (!k) {
      if (!(x.jeda && i < x.jeda) && r() < peluangSebulan(p)) { var u = umur(p), l = Object.keys(JENIS).filter(function (z) { return u >= JENIS[z].umur; }); if (l.length) { x.kini = { id: l[Math.min(l.length - 1, Math.floor(r() * l.length))], tahap: 1, mula: i, naik: i + CONFIG.TAHAP[1].naik, kesan: false, rawat: null }; } }
    } else {
      T = CONFIG.TAHAP[k.tahap]; var nm = JENIS[k.id].nama, sht = Number(p.kesihatan === undefined ? 100 : p.kesihatan), apB = Number(p.ap) || 0;
      if (k.rawat && k.rawat.cara === 'ubat') { if (dana >= CONFIG.RAWAT.ubat.bulanan) { kes.myr = (kes.myr || 0) - CONFIG.RAWAT.ubat.bulanan; k.naik += 1; } else { k.rawat = null; kata('Ubat anda dihentikan kerana Dana tidak mencukupi.'); } }
      else if (k.rawat && i >= k.rawat.siap) {
        if (k.rawat.pemangku) { kata('Anda kembali bertugas. Pemangkuan ' + k.rawat.pemangku + ' tamat.'); }
        var jaya = r() * 100 < CONFIG.RAWAT[k.rawat.cara].jaya[k.tahap - 1];
        if (jaya) { x.kini = null; x.jeda = i + CONFIG.JEDA; patch.kesihatan = Math.min(100, sht + CONFIG.SIHAT); kata('Rawatan berjaya. Anda sembuh daripada ' + nm + '.'); } else { k.rawat = null; k.naik = Math.max(k.naik, i + 3); kata('Rawatan ' + nm + ' belum berjaya. Anda boleh mencuba lagi.'); }
      } else if (k.rawat) { patch.ap = Math.max(0, apB - CONFIG.DIRAWAT.ap); patch.stress = Math.max(0, (Number(p.stress) || 0) + CONFIG.DIRAWAT.stres); k.naik += 1; }
      if (x.kini && k.kesan && !k.sedar) { tandaSedar(k, i); kata('Anda sakit: ' + nm + ' Tahap ' + k.tahap + '. Pilih rawatan di Profil › Peribadi.'); }   // simpanan v16.85
      if (x.kini && !k.rawat) {
        patch.kesihatan = Math.max(1, sht - T.rosak); if (T.ap) { patch.ap = Math.max(0, apB - T.ap); }
        if (!k.kesan && i - k.mula >= CONFIG.GEJALA) { tandaSedar(k, i); kata('Anda jatuh sakit. Doktor mengesahkan ' + nm + ' Tahap ' + k.tahap + '. Pilih rawatan di Profil › Peribadi.'); }
        if (T.naik && k.sedar && i >= k.naik) { k.tahap += 1; k.naik = i + CONFIG.TAHAP[k.tahap].naik; k.kesan = true; kata(nm + ' anda merebak ke Tahap ' + k.tahap + '. Risiko meninggal ' + Math.round(CONFIG.TAHAP[k.tahap].mati * 100) + '% setahun jika tidak dirawat.'); }
      }
    }
    simpan(x, kes, '', patch); return { peristiwa: ev };
  }
  function keadaan(p) {
    var x = get(p), k = kini(p), u = umur(p), nampak = k && k.kesan ? k : null;
    return { padam: !!x.padam, insurans: !!x.insurans, sah: insuransSah(p), bantuan: bantuan(p), umur: u, sakit: nampak ? { id: k.id, ikon: JENIS[k.id].ikon, nama: JENIS[k.id].nama, tahap: k.tahap, naik: CONFIG.TAHAP[k.tahap].naik && k.sedar && !k.rawat ? Math.max(1, k.naik - idx(p)) : 0, rawat: k.rawat ? { pemangku: k.rawat.pemangku || '', nama: CONFIG.RAWAT[k.rawat.cara].nama, baki: k.rawat.siap ? Math.max(1, k.rawat.siap - idx(p)) : 0 } : null, T: CONFIG.TAHAP[k.tahap], risiko: risiko(p) } : null,
      semak: { periksa: semak(p, 'periksa'), biasa: semak(p, 'biasa'), wad: semak(p, 'wad'), insurans: semak(p, 'insurans') },
      rawatan: nampak ? Object.keys(CONFIG.RAWAT).map(function (a) { var R = CONFIG.RAWAT[a]; return { id: a, ikon: R.ikon, nama: R.nama, bulan: tempoh(a, k.tahap), jaya: R.jaya ? R.jaya[k.tahap - 1] : 0, kos: kos(p, a), sebab: semak(p, a) }; }) : [] };
  }
  return { kritikal: kritikal, bolehPulih: bolehPulih, pulih: pulih, CONFIG: CONFIG, JENIS: JENIS, get: get, kini: kini, had: had, rosak: rosak, risiko: risiko, namaKini: namaKini, kosPenuh: kosPenuh, kos: kos, semak: semak, klinik: klinik, togol: togol, peluangSebulan: peluangSebulan, prosesBulan: prosesBulan, keadaan: keadaan, rm: rm };
});
