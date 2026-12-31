/* ==========================================================================
   Nusa Politik — js/ciri-pemimpin.js   (v17.07, maklum balas baris 373, mockup v17-kereta-payung-uturn dipersetujui)
   Tiga ciri kecil:
     A. Kereta rasmi (PM, MB, Ketua Menteri, Premier): pilih sekali setiap lantikan; kos, ketahanan, peristiwa.
     B. Payung terjun (Presiden parti): hantar calon ke satu kerusi sukar dalam 12 bulan sebelum PRU; jentera tempatan mungkin protes; keputusan selepas PRU.
     C. U-turn dasar (PM): dasar mega (js/pm.js) mungkin ditentang; teruskan, pinda atau tarik balik. Kerap bertukar fikiran melemahkan dasar seterusnya.
   State p.kereta = { id, kunci, tahan, acara:idx|0, lalu } ; p.payung = { kunci, kw, calon, jentera, protes, fasa:'reaksi'|'tunggu'|'selesai', menang, janji } ; p.uturn = { kunci, n, dasar:{ id, nama, i, fasa:'tentang'|'terus', h, pop }|null }
   ANDAIAN: semua jenama kereta, kerusi, peratus dan kos ialah rekaan permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikCiriPemimpin = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(o) { return (o && o.rng) || Math.random; }
  function cukup(p, n) { return S().cukupDana ? S().cukupDana(p, n) : (Number(p.myr) || 0) >= n; }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function simpan(patch, kes, nama, main) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: patch, log: nama ? { tindakan: 'ciri_pemimpin', nama: nama, peringkat: 'ahli' } : undefined }); }
  function kab(p) { return KB().getKabinet(p); }
  function pop(n) { if (n && KB().laras) { KB().laras({ pop: n }); } }

  /* ---------- A. kereta rasmi ---------- */
  var KERETA = {
    tempatan: { ikon: '🇲🇾', nama: 'Sedan tempatan', ket: 'Murah, tetapi mudah rosak', kos: 300, tahan: 55, pop: 2 },
    elektrik: { ikon: '🔋', nama: 'Elektrik tempatan', ket: 'Imej hijau', kos: 500, tahan: 70, belia: 3 },
    mewah: { ikon: '🏎️', nama: 'Sedan mewah import', ket: 'Mahal, tetapi sangat tahan', kos: 1500, tahan: 95, pop: -3 },
    mpv: { ikon: '🚙', nama: 'MPV biasa', ket: 'Paling murah', kos: 200, tahan: 62, akarUmbi: 2 }
  };
  var CK = { ROSAK: 0.22, PILIH: { bas: { ikon: '🚌', nama: 'Naik bas bersama rakyat', kesan: 'Populariti +3', pop: 3, stres: 2 }, ganti: { ikon: '🚓', nama: 'Minta kereta ganti segera', kesan: 'Tiada kesan', myr: 2000 }, import: { ikon: '🔁', nama: 'Tukar kepada kereta import', kesan: 'Populariti −4', myr: 60000, pop: -4 } } };
  function layakKereta(p) { var k = p && !p.tamat ? kab(p) : null; return !!(k && k.hasGovernmentRole && /^(PERDANA_MENTERI|MENTERI_BESAR)$/.test(k.roleLevel)); }
  function kunciLantik(p) { var l = (kab(p).sejarah || []).filter(function (x) { return x && x.hasil === 'dilantik'; }).pop(); return (kab(p).roleLevel || '') + (l ? '|' + l.tahun + '-' + l.bulan : ''); }
  function kereta(p) { var x = p && p.kereta; return x && KERETA[x.id] && layakKereta(p) && x.kunci === kunciLantik(p) ? salin(x) : null; }
  function patchBelia(p, n) { var M = n ? modul('MyPolitikMedia', 'media.js') : null; if (!M) { return {}; } var d = salin(M.getMedia(p)); d.belia = clamp((Number(d.belia) || 0) + n, 0, 100); return { media: d }; }
  function pilihKereta(id) {
    var p = S().loadPlayer(), K = KERETA[id]; if (!layakKereta(p)) { return gagal('Hanya untuk ketua kerajaan.'); } if (!K) { return gagal('Pilihan tidak sah.'); } if (kereta(p)) { return gagal('Kereta rasmi sudah dipilih untuk penggal ini.'); }
    var h = simpan(Object.assign({ kereta: { id: id, kunci: kunciLantik(p), tahan: K.tahan, acara: 0, lalu: idx(p) } }, patchBelia(p, K.belia)), K.akarUmbi ? { kesetiaan: { akarUmbi: K.akarUmbi } } : {}, 'Kereta rasmi dipilih: ' + K.nama); if (!h.ok) { return gagal(h); } pop(K.pop); return { ok: true, mesej: 'Kereta rasmi anda: ' + K.nama + '.' };
  }
  function jawabRosak(id) {
    var p = S().loadPlayer(), x = kereta(p), C = CK.PILIH[id]; if (!x || !x.acara || !C) { return gagal('Pilihan tidak sah.'); } if (C.myr && !cukup(p, C.myr)) { return gagal('Dana tidak mencukupi.'); } x.acara = 0; x.tahan = Math.min(95, x.tahan + 6); if (id === 'import') { x.id = 'mewah'; x.tahan = KERETA.mewah.tahan; }
    var h = simpan({ kereta: x }, C.myr ? { myr: -C.myr } : {}, 'Kereta rasmi rosak: ' + C.nama); if (!h.ok) { return gagal(h); } pop(C.pop); if (C.stres) { var T = modul('MyPolitikStres', 'stress.js'); if (T && T.laras) { T.laras({ stress: C.stres }); } } return { ok: true, mesej: id === 'bas' ? 'Gambar anda dalam bas tular. Populariti +3.' : id === 'ganti' ? 'Kereta ganti tiba dalam 20 minit.' : 'Kereta import tiba. Rakyat tertanya-tanya tentang kosnya. Populariti −4.' };
  }

  /* ---------- B. payung terjun ---------- */
  var CALON = { tempatan: { ikon: '🏠', nama: 'Ketua Bahagian tempatan', undi: 44, jentera: 78, protes: 0, ket: 'Jentera +8%' }, tokoh: { ikon: '🌟', nama: 'Tokoh terkenal dari pusat', undi: 50, jentera: 50, protes: 0.7, ket: 'Media +10%, jentera −12%' }, muda: { ikon: '🎓', nama: 'Profesional muda', undi: 47, jentera: 60, protes: 0.4, ket: 'Belia +6%, jentera −6%' } };
  var REAKSI = { jumpa: { ikon: '🤝', nama: 'Jumpa ketua cawangan', kesan: 'Jentera +15%', ap: 2, jentera: 15 }, janji: { ikon: '🎁', nama: 'Janji jawatan kepada Ketua Bahagian', kesan: 'Jentera +20%, Sokongan AJK −2', jentera: 20, ajk: -2 }, tukar: { ikon: '↩️', nama: 'Tukar kepada calon tempatan', kesan: 'Reputasi −2', reputasi: -2 }, abai: { ikon: '🙈', nama: 'Abaikan', kesan: 'Dia mungkin bertanding Bebas', jentera: -8 } };
  var CP = { BUKA: 12, TUTUP: 1, REP: { menang: 2, kalah: -2 } };
  function kunciPRU(p) { var q = PR().getPRU(p); return q.tahunPRU + '-' + q.bulanPRU; }
  function kerusiSukar(p) { var U = root.MyPolitikPKRData, b = U && U.parlimen ? U.parlimen : null, NG = { '12': 'Sabah', '13': 'Sarawak', '15': 'Labuan' }, r = S().rngBerbenih(String(p.id) + '|payung|' + kunciPRU(p)), k = b ? Object.keys(b).filter(function (z) { return b[z].n !== p.bahagian && PR().bolehTanding(p.parti, NG[b[z].ng] || 'Semenanjung'); }) : []; if (!k.length) { var n = 1 + Math.floor(r() * 165); return 'P.' + ('00' + n).slice(-3); } var z = k[Math.floor(r() * k.length)]; return z + ' ' + b[z].n; }
  function semakPayung(p) {
    if (!p || p.tamat || p.mulaBebas || !PR().adalahPresiden(p)) { return 'Hanya Presiden parti boleh buat ini.'; } var q = PR().getPRU(p), bk = q.tahunPRU * 12 + q.bulanPRU - idx(p), x = p.payung; if (q.aktif) { return 'Pilihan raya sedang berjalan.'; } if (x && x.kunci === kunciPRU(p)) { return 'Calon sudah dipilih untuk PRU ini.'; }
    return bk > CP.BUKA ? 'Dibuka 12 bulan sebelum PRU.' : bk < CP.TUTUP ? 'Terlalu dekat dengan pilihan raya.' : '';
  }
  function hantarCalon(id, o) {
    var p = S().loadPlayer(), e = semakPayung(p), C = CALON[id]; if (e) { return gagal(e); } if (!C) { return gagal('Pilihan tidak sah.'); } if ((Number(p.ap) || 0) < 1) { return gagal('AP tidak mencukupi.'); }
    var protes = rng(o)() < C.protes, x = { kunci: kunciPRU(p), pru: PR().getPRU(p).tahunPRU * 12 + PR().getPRU(p).bulanPRU, kw: kerusiSukar(p), calon: id, jentera: C.jentera - (protes ? 14 : 0), protes: protes, fasa: protes ? 'reaksi' : 'tunggu', bebas: false }; var h = simpan({ payung: x }, { ap: -1 }, 'Calon dihantar ke ' + x.kw, true); return h.ok ? { ok: true, protes: protes, mesej: protes ? 'Cawangan tempatan enggan bekerja untuk calon anda.' : 'Calon anda diterima di ' + x.kw + '.' } : gagal(h);
  }
  function jawabProtes(id) {
    var p = S().loadPlayer(), x = p.payung ? salin(p.payung) : null, R = REAKSI[id], kes = {}; if (!x || x.fasa !== 'reaksi' || !R) { return gagal('Pilihan tidak sah.'); } if (R.ap && (Number(p.ap) || 0) < R.ap) { return gagal('AP tidak mencukupi.'); }
    if (R.ap) { kes.ap = -R.ap; } if (R.reputasi) { kes.reputasi = R.reputasi; } if (R.ajk) { kes.kesetiaan = { ajk: R.ajk }; } x.jentera = clamp(x.jentera + (R.jentera || 0), 10, 95); if (id === 'tukar') { x.calon = 'tempatan'; x.jentera = CALON.tempatan.jentera; } if (id === 'abai') { x.bebas = true; } x.fasa = 'tunggu'; var h = simpan({ payung: x }, kes, 'Protes cawangan: ' + R.nama, !!R.ap); return h.ok ? { ok: true, mesej: 'Jentera di ' + x.kw + ' kini ' + x.jentera + '%.' } : gagal(h);
  }
  function peluangPayung(p, x) { return clamp(Math.round(CALON[x.calon].undi + (x.jentera - 60) * 0.35 + ((Number(p.reputasi) || 50) - 50) * 0.2 - (x.bebas ? 12 : 0)), 5, 90); }

  /* ---------- C. U-turn ---------- */
  var CU = { TENTANG: 0.45, POP: -2, TERUS: 3, INTEGRITI: 2, PINDA: { ap: 1, pop: 3, n: 1 }, TARIK: { pop: 7, n: 1 }, FAKTOR: [1, 1, 0.8, 0.6], REP: -2 };
  function ambilU(p) { var x = p && p.uturn, k = layakU(p) ? kunciLantik(p) : ''; return x && x.kunci === k ? salin(x) : { kunci: k, n: 0, dasar: null }; }
  function layakU(p) { return !!(p && !p.tamat && kab(p).hasGovernmentRole && kab(p).roleLevel === 'PERDANA_MENTERI'); }
  /** Pengganda kesan Populariti dasar baharu (js/pm.js umumDasar). */
  function faktorDasar(p) { return layakU(p) ? CU.FAKTOR[Math.min(3, ambilU(p).n)] : 1; }
  /** Dipanggil oleh pm.js selepas dasar mega diumumkan. */
  function dasarBaharu(d, o) { var p = S().loadPlayer(); if (!layakU(p)) { return; } var x = ambilU(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|uturn|' + idx(p)); x.dasar = r() < CU.TENTANG ? { id: d.id, nama: d.nama, i: idx(p), fasa: 'akan', sokong: 22 + Math.floor(r() * 18) } : null; simpan({ uturn: x }, {}); }
  function jawabDasar(id) {
    var p = S().loadPlayer(), x = ambilU(p), d = x.dasar, kes = {}, n = 0, m; if (!layakU(p) || !d || d.fasa !== 'tentang') { return gagal('Pilihan tidak sah.'); }
    if (id === 'terus') { d.fasa = 'terus'; d.h = idx(p) + CU.TERUS; m = 'Anda mempertahankan dasar itu. Tiga bulan lagi rakyat akan melihat hasilnya.'; }
    else if (id === 'pinda') { if ((Number(p.ap) || 0) < CU.PINDA.ap) { return gagal('AP tidak mencukupi.'); } kes.ap = -CU.PINDA.ap; n = CU.PINDA.pop; x.n += CU.PINDA.n; x.dasar = null; m = 'Dasar itu dipinda. Populariti +' + n + '.'; } else if (id === 'tarik') { n = CU.TARIK.pop; x.n += CU.TARIK.n; x.dasar = null; m = 'Dasar itu ditarik balik. Populariti +' + n + '.'; } else { return gagal('Pilihan tidak sah.'); }
    if (x.n >= 3 && id !== 'terus') { kes.reputasi = CU.REP; m += ' Anda dilabel tidak konsisten: Reputasi ' + CU.REP + '.'; } var h = simpan({ uturn: x }, kes, 'Dasar ditentang: ' + ({ terus: 'diteruskan', pinda: 'dipinda', tarik: 'ditarik balik' })[id], !!kes.ap); if (!h.ok) { return gagal(h); } pop(n); return { ok: true, mesej: m };
  }

  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; } var i = idx(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|ciriB|' + i), patch = {}, kes = {}, n = 0, integ = 0, ada = false; function kata(m, u) { ev.push({ jenis: u ? 'ciri_pemimpin' : 'kabinet', mesej: m }); }
    var x = kereta(p); if (x) { ada = true; kes.myr = -Math.min(KERETA[x.id].kos, Math.max(0, Number(p.myr) || 0)); if (x.acara && i > x.acara) { x.acara = 0; } x.tahan = Math.max(20, Math.round((x.tahan - 0.5) * 10) / 10); if (!x.acara && i - (x.lalu || 0) >= 5 && r() < (100 - x.tahan) / 100 * CK.ROSAK) { x.acara = i; x.lalu = i; kata('🔧 Kereta rasmi anda rosak di lebuh raya. Orang ramai sedang merakam.', true); } patch.kereta = x; }
    var y = p.payung; if (y && y.fasa !== 'selesai') {
      var q = PR().getPRU(p), kn = p.kerusiNasional; if (!q.aktif && !(q.nasional && !q.nasional.selesai) && i > y.pru - 13) {
        if (kn && kn.tahun * 12 + kn.bulan >= y.pru - 12 && kn.tahun * 12 + kn.bulan > (y.i0 || 0) && y.kunci !== q.tahunPRU + '-' + q.bulanPRU) {
          y = salin(y); y.fasa = 'selesai'; y.menang = r() * 100 < peluangPayung(p, y); ada = true; patch.payung = y; kes.reputasi = y.menang ? CP.REP.menang : CP.REP.kalah; kata(y.menang ? '🪂 Calon anda menang di ' + y.kw + '. Reputasi +' + CP.REP.menang + '.' : '🪂 Calon anda kalah di ' + y.kw + (y.bebas ? ' kerana Ketua Bahagian bertanding Bebas' : '') + '. Reputasi ' + CP.REP.kalah + '.', true); }
      } }
    if (layakU(p) && p.uturn && p.uturn.dasar) {
      var u = ambilU(p), d = u.dasar; if (d) { ada = true; if (d.fasa === 'akan') { d.fasa = 'tentang'; d.i = i; kata('📉 Dasar baharu anda ditentang: hanya ' + d.sokong + '% rakyat menyokong. Jawab di tab Tindakan.', true); } else if (d.fasa === 'tentang') { n += CU.POP; if (i - d.i >= 3) { d.fasa = 'terus'; d.h = i + 1; } } else if (d.fasa === 'terus') { if (i >= d.h) { u.dasar = null; u.n = Math.max(0, u.n - 1); integ = CU.INTEGRITI; kata('💪 Dasar anda mula membuahkan hasil. Integriti +' + CU.INTEGRITI + '.'); } else { n += CU.POP; } } patch.uturn = u; } }
    if (ada) { simpan(patch, kes); pop(n); if (integ) { var I = modul('MyPolitikIntegriti', 'integriti.js'); if (I && I.ubahSkor) { I.ubahSkor(integ, 'Dasar dipertahankan'); } } } return { peristiwa: ev };
  }
  function keadaan(p) { var y = p && p.payung, u = layakU(p) ? ambilU(p) : null; return { kereta: layakKereta(p) ? { ada: kereta(p) } : null, payung: { sebab: semakPayung(p), kw: semakPayung(p) ? '' : kerusiSukar(p), x: y && (y.fasa !== 'selesai' || y.menang !== undefined) ? y : null, peluang: y && y.fasa !== 'selesai' ? peluangPayung(p, y) : 0 }, uturn: u }; }
  return { KERETA: KERETA, CK: CK, CALON: CALON, REAKSI: REAKSI, CU: CU, layakKereta: layakKereta, kereta: kereta, pilihKereta: pilihKereta, jawabRosak: jawabRosak, semakPayung: semakPayung, kerusiSukar: kerusiSukar, hantarCalon: hantarCalon, jawabProtes: jawabProtes, peluangPayung: peluangPayung, faktorDasar: faktorDasar, dasarBaharu: dasarBaharu, jawabDasar: jawabDasar, ambilU: ambilU, prosesBulan: prosesBulan, keadaan: keadaan };
});
