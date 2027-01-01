/* ==========================================================================
   Nusa Politik — js/persefahaman.js   (v17.32, baris 442, mockup v17-persefahaman-parti dipersetujui)
   Persefahaman antara dua parti besar (UMNO, PAS, PKR, DAP) yang berada dalam gabungan berlainan. Hanya Presiden.
     1. Pilih parti rakan dan isi piagam (1 hingga 3 perkara). 3 AP; terangkan kepada gabungan sendiri +2 AP, atau berunding secara senyap (30% bocor sebulan).
     2. Jawapan selepas 2 bulan.
     3. Aktif: Kepercayaan bergerak setiap bulan. PRU: kerusi parti anda bertambah (js/pru.js janaNasional); rundingan kerajaan dengan gabungan rakan +25 (js/rundingan.js); kerajaan negeri +8%.
     4. Selepas 24 bulan dan Kepercayaan 70: permohonan menyertai gabungan rakan +25% (js/tukar-gabungan.js; dua undian parti kekal).
   State p.psf = { parti, fasa:'runding'|'aktif', rakan, gab, isi:[], cara:'terang'|'senyap', bocor, mula, percaya, temu: idx, tunggu: idx }.
   ANDAIAN: hubungan, peluang dan undi ialah angka permainan, bukan penilaian parti sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPersefahaman = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function TG() { return modul('MyPolitikTukarGabungan', 'tukar-gabungan.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  var CONFIG = {
    PARTI: ['UMNO', 'PAS', 'PKR', 'DAP'], ASAL: { UMNO: 'BN', PAS: 'PN', PKR: 'PH', DAP: 'PH' }, HUB: { 'PAS|UMNO': 54, 'PKR|UMNO': 46, 'DAP|UMNO': 30, 'PAS|PKR': 27, 'DAP|PAS': 9 },
    MULA: { ap: 3, perwakilan: 55, kekuatan: 50 }, TERANG: { ap: 2, hub: -6 }, SENYAP: { hub: -9, bocorHub: -12, bocor: 0.3 }, RUNDING: 2, TUTUP: 6, TUNGGU: 12, TAMBAH: -8, POP: -2,
    ISI: { panas: { ikon: '🗳️', nama: 'Tidak bertembung di kerusi panas', nota: 'Kerusi PRU bertambah, Akar Umbi −3', akar: -3 }, negeri: { ikon: '🏢', nama: 'Kerajaan negeri bersama', nota: 'Peluang kerajaan negeri +8%' }, program: { ikon: '📣', nama: 'Program rakyat bersama', nota: 'Akar Umbi +4', akar: 4 }, pm: { ikon: '👑', nama: 'Calon PM bersama', nota: 'Rundingan kerajaan +10 lagi, peluang −20%', peluang: -20 } },
    AWAL: 55, SUSUT: 0.6, TEMU: { ap: 1, naik: 4 }, PUTUS: 20, TAMAT: { reputasi: -3 }, RASMI: { bulan: 24, percaya: 70, mohon: 25 }, KERUSI: { asas: 3, bahagi: 14 }, RAKAN: 25, PM: 10, NEGERI: 0.08
  };
  function presiden(p) { var P = PR(); return !!(P && P.adalahPresiden && P.adalahPresiden(p)); }
  function gab(p) { var T = TG(); return T ? T.semasa(p) : CONFIG.ASAL[p.parti]; }
  function berkenaan(p) { return !!(p && !p.tamat && CONFIG.PARTI.indexOf(p.parti) >= 0); }
  function getX(p) { var x = p && p.psf; return x && x.parti === p.parti ? salin(x) : {}; }
  function aktif(p) { var x = p && p.psf; return x && x.parti === p.parti && x.fasa === 'aktif' ? x : null; }
  function kunci(a, b) { return [a, b].sort().join('|'); }
  function rakan(p) { if (!berkenaan(p)) { return []; } var g = gab(p); return CONFIG.PARTI.filter(function (z) { return z !== p.parti && CONFIG.ASAL[z] !== g && CONFIG.HUB[kunci(p.parti, z)]; }).map(function (z) { return { kod: z, gab: CONFIG.ASAL[z], hub: CONFIG.HUB[kunci(p.parti, z)] }; }); }
  function peluang(p, kod, isi) {
    var h = CONFIG.HUB[kunci(p.parti, kod)]; if (!h) { return 0; } isi = isi || []; var n = h + 6 + ((Number(p.reputasi) || 50) - 50) / 4 + Math.max(0, isi.length - 1) * CONFIG.TAMBAH + isi.reduce(function (a, k) { return a + ((CONFIG.ISI[k] || {}).peluang || 0); }, 0);
    return Math.round(clamp(n, 3, 88));
  }
  function kekuatan(p) { var K = modul('MyPolitikKewanganParti', 'kewangan-parti.js'), k = K ? K.keadaan(p) : null; return k ? k.kekuatan : 50; }
  function bakiPRU(p) { var r = PR().getPRU(p); return r.aktif ? 0 : r.tahunPRU * 12 + r.bulanPRU - idx(p); }
  function semakMula(p, cara) {
    var x = getX(p), C = CONFIG; if (!berkenaan(p)) { return 'Tidak berkenaan.'; } if (!presiden(p)) { return 'Hanya Presiden parti.'; } if (x.fasa) { return 'Sudah ada persefahaman.'; } if (x.tunggu > idx(p)) { return 'Boleh dicuba semula dalam ' + (x.tunggu - idx(p)) + ' bulan.'; }
    if (bakiPRU(p) < C.TUTUP) { return 'Ditutup 6 bulan sebelum PRU.'; } if (kekuatan(p) < C.MULA.kekuatan) { return 'Perlu Kekuatan parti ' + C.MULA.kekuatan + '.'; } if ((Number(p.kesetiaan && p.kesetiaan.perwakilan) || 0) < C.MULA.perwakilan) { return 'Perlu Perwakilan ' + C.MULA.perwakilan + '.'; }
    return (Number(p.ap) || 0) < C.MULA.ap + (cara === 'terang' ? C.TERANG.ap : 0) ? 'AP tidak mencukupi.' : '';
  }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: Object.assign({ psf: x }, patch || {}), log: log ? { tindakan: 'persefahaman', nama: log, peringkat: 'pusat' } : undefined }); }
  function hub(p, n) { var pr = salin(PR().getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + n, 0, 100); return pr; }
  function mula(kod, isi, cara) {
    var p = S().loadPlayer(), e = semakMula(p, cara), C = CONFIG; if (e) { return gagal(e); } isi = (isi || []).filter(function (k, i, a) { return C.ISI[k] && a.indexOf(k) === i; }); var z = rakan(p).filter(function (y) { return y.kod === kod; })[0];
    if (!z) { return gagal('Pilih satu parti dahulu.'); } if (!isi.length || isi.length > 3) { return gagal('Pilih satu hingga tiga perkara.'); } if (cara !== 'terang' && cara !== 'senyap') { return gagal('Pilihan tidak sah.'); }
    var x = { parti: p.parti, fasa: 'runding', rakan: kod, gab: z.gab, isi: isi, cara: cara, bocor: false, mula: idx(p) }, r = simpan(x, { ap: -(C.MULA.ap + (cara === 'terang' ? C.TERANG.ap : 0)) }, 'Rundingan persefahaman dengan ' + kod, cara === 'terang' ? { pru: hub(p, C.TERANG.hub) } : {});
    return r.ok ? { ok: true, mesej: 'Rundingan dengan ' + kod + ' bermula. Jawapan dalam ' + C.RUNDING + ' bulan.' } : gagal(r);
  }
  function semakTemu(p) { var x = aktif(p); return !x ? 'Tiada persefahaman.' : !presiden(p) ? 'Hanya Presiden parti.' : x.temu === idx(p) ? 'Sudah dibuat bulan ini.' : (Number(p.ap) || 0) < CONFIG.TEMU.ap ? 'AP tidak mencukupi.' : ''; }
  function temu() { var p = S().loadPlayer(), e = semakTemu(p); if (e) { return gagal(e); } var x = getX(p); x.temu = idx(p); x.percaya = clamp(x.percaya + CONFIG.TEMU.naik, 0, 100); var r = simpan(x, { ap: -CONFIG.TEMU.ap }, 'Program bersama ' + x.rakan); return r.ok ? { ok: true, mesej: 'Kepercayaan +' + CONFIG.TEMU.naik + '.' } : gagal(r); }
  function tamatkan() {
    var p = S().loadPlayer(), x = getX(p); if (!x.fasa) { return gagal('Tiada persefahaman.'); } if (!presiden(p)) { return gagal('Hanya Presiden parti.'); } var a = x.fasa === 'aktif', r = simpan({ parti: p.parti, tunggu: idx(p) + CONFIG.TUNGGU }, a ? { reputasi: CONFIG.TAMAT.reputasi } : {}, 'Menamatkan persefahaman dengan ' + x.rakan);
    return r.ok ? { ok: true, mesej: a ? 'Persefahaman ditamatkan. Reputasi ' + CONFIG.TAMAT.reputasi + '.' : 'Rundingan dihentikan.' } : gagal(r);
  }
  function ada(p, k) { var x = aktif(p); return !!x && x.isi.indexOf(k) >= 0; }
  /** PRU: kerusi tambahan parti pemain. */
  function kerusi(p) { return ada(p, 'panas') ? Math.round(CONFIG.KERUSI.asas + aktif(p).percaya / CONFIG.KERUSI.bahagi) : 0; }
  /** Rundingan kerajaan: kesediaan gabungan rakan. */
  function hubLawan(p, kod) { var x = aktif(p); return x && x.gab === kod ? CONFIG.RAKAN + (ada(p, 'pm') ? CONFIG.PM : 0) : 0; }
  function bonusNegeri(p) { return ada(p, 'negeri') ? CONFIG.NEGERI : 0; }
  function rasmi(p) { var x = aktif(p); return !!x && idx(p) - x.sah >= CONFIG.RASMI.bulan && x.percaya >= CONFIG.RASMI.percaya; }
  function bonusMohon(p, g) { return rasmi(p) && aktif(p).gab === g ? CONFIG.RASMI.mohon : 0; }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], C = CONFIG; if (!p || p.tamat || !p.psf || !p.psf.fasa) { return { peristiwa: ev }; } var x = getX(p), i = idx(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|psf|' + i), kes = {}, patch = {};
    function habis(m) { simpan({ parti: p.parti, tunggu: i + C.TUNGGU }, kes, null, patch); ev.push({ jenis: 'gabungan', mesej: m }); return { peristiwa: ev }; }
    if (!x.fasa || !presiden(p) || rakan(p).every(function (z) { return z.kod !== x.rakan; })) { return habis('Persefahaman dengan ' + p.psf.rakan + ' berakhir kerana kedudukan parti sudah berubah.'); }
    if (x.fasa === 'runding') {
      if (x.cara === 'senyap' && !x.bocor && r() < C.SENYAP.bocor) { x.bocor = true; patch.pru = hub(p, C.SENYAP.bocorHub); ev.push({ jenis: 'gabungan', mesej: '📰 Rundingan dengan ' + x.rakan + ' bocor. Hubungan gabungan ' + C.SENYAP.bocorHub + '.' }); }
      if (i - x.mula >= C.RUNDING) {
        if (r() * 100 >= peluang(p, x.rakan, x.isi)) { return habis(x.rakan + ' menolak persefahaman. Boleh dicuba semula dalam ' + C.TUNGGU + ' bulan.'); }
        x.fasa = 'aktif'; x.sah = i; x.percaya = C.AWAL; var ak = x.isi.reduce(function (a, k) { return a + (C.ISI[k].akar || 0); }, 0); if (ak) { kes.kesetiaan = { akarUmbi: ak }; }
        if (x.cara === 'senyap' && !x.bocor) { patch.pru = hub(p, C.SENYAP.hub); } var PP = modul('MyPolitikPopulariti', 'populariti.js'), y = PP.getPP(p); y.nilai = clamp(Math.round((y.nilai + C.POP) * 10) / 10, PP.CONFIG.MIN, PP.CONFIG.MAKS); patch.popParti = y;
        ev.push({ jenis: 'gabungan', mesej: '🤝 ' + x.rakan + ' menerima persefahaman dengan parti anda. Populariti ' + C.POP + ' kerana pengundi atas pagar ragu.' });
      }
    } else {
      x.percaya = Math.round(clamp(x.percaya - C.SUSUT, 0, 100) * 10) / 10; if (x.percaya < C.PUTUS) { return habis('💔 ' + x.rakan + ' menamatkan persefahaman kerana hilang kepercayaan.'); }
      if (rasmi(p) && !x.beritahu) { x.beritahu = true; ev.push({ jenis: 'gabungan', mesej: '🏛️ ' + x.rakan + ' bersedia membawa parti anda ke dalam ' + x.gab + '. Buka kad haluan parti di Tindakan › Parti.' }); }
    }
    simpan(x, kes, null, patch); return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!berkenaan(p) || !presiden(p) || !rakan(p).length) { return null; } var x = getX(p);
    return { fasa: x.fasa || '', x: x, rakan: rakan(p), isi: CONFIG.ISI, semakTerang: semakMula(p, 'terang'), semakSenyap: semakMula(p, 'senyap'), semakTemu: semakTemu(p), baki: x.fasa === 'runding' ? Math.max(1, CONFIG.RUNDING - idx(p) + x.mula) : 0, bulan: x.sah ? idx(p) - x.sah : 0, kerusi: kerusi(p), rasmi: rasmi(p), hubLawan: x.gab ? hubLawan(p, x.gab) : 0 };
  }
  return { CONFIG: CONFIG, rakan: rakan, peluang: peluang, semakMula: semakMula, mula: mula, temu: temu, tamatkan: tamatkan, aktif: aktif, kerusi: kerusi, hubLawan: hubLawan, bonusNegeri: bonusNegeri, bonusMohon: bonusMohon, prosesBulan: prosesBulan, keadaan: keadaan };
});
