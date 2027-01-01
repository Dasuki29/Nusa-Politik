/* ==========================================================================
   Nusa Politik — js/kerja-tambahan.js   (v17.45)
   Baris 461 (mockup v17-pendapatan-kursus dipersetujui): kerja sampingan, perniagaan kecil dan sijil pendek.
     Kerja: satu pada satu masa, AP ditolak setiap bulan. Berhenti automatik apabila menjadi Menteri (js/kerjaya.js faktorKerjaya = 0).
     Niaga: modal sekali, untung tidak tetap, boleh dijual 80%. Menteri: serah kepada pasangan (70% untung) atau kekalkan (Risiko SPRM +3 sebulan).
     Sijil pendek: 2 AP, 3 bulan, kesan kekal (js/save.js: IP ceramah +5%, IP media +10%, perbelanjaan −5%; js/pru.js: Ceramah Perdana +5%).
   State p.kjt = { kerja: { id, i }, niaga: [{ id, i, psg }], belajar: { id, i }, sijil: { id: idx }, akhir: { id: rm } }.
   ANDAIAN: semua angka rekaan, bukan data gaji atau perniagaan sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKerjaTambahan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function aras(p) { var k = KB().getKabinet(p); return k.hasGovernmentRole ? k.roleLevel : ''; }
  var CONFIG = {
    KERJA: { penghantar: { ikon: '🛵', nama: 'Penghantar makanan', ap: 1, rm: 600 }, pengacara: { ikon: '🎤', nama: 'Pengacara majlis', ap: 1, rm: 800, ip: 2 }, kandungan: { ikon: '📱', nama: 'Pencipta kandungan', ap: 2, julat: [300, 2500] }, tuisyen: { ikon: '👨‍🏫', nama: 'Guru tuisyen', ap: 1, rm: 900, diploma: true } },
    NIAGA: { homestay: { ikon: '🏠', nama: 'Homestay', modal: 40000, julat: [500, 1200] }, lori: { ikon: '🚚', nama: 'Lori makanan', modal: 25000, julat: [200, 1500] }, kebun: { ikon: '🌴', nama: 'Kebun kecil', modal: 30000, julat: [150, 500], musim: [900, 1700], bulan: [6, 7, 8, 11, 12] } },
    SIJIL: { ucap: { ikon: '🗣️', nama: 'Pengucapan awam', kesan: 'Ceramah +5%' }, wang: { ikon: '📊', nama: 'Pengurusan kewangan', kesan: 'Kos perbelanjaan −5%' }, digital: { ikon: '🤖', nama: 'Media digital', kesan: 'IP media +10%' } },
    SIJIL_AP: 2, SIJIL_BULAN: 3, NIAGA_AP: 1, JUAL: 0.8, PASANGAN: 0.7, SPRM: 3, KESAN: { ucap: 0.05, wang: 0.95, digital: 0.1 }
  };
  function X(p) { var x = p && p.kjt && typeof p.kjt === 'object' ? salin(p.kjt) : {}; x.kerja = x.kerja || null; x.niaga = Array.isArray(x.niaga) ? x.niaga : []; x.belajar = x.belajar || null; x.sijil = x.sijil || {}; x.akhir = x.akhir || {}; return x; }
  function simpan(x, kes, log, pindah) { return S().applyEffects(kes || {}, { kiraTindakan: !!log && !!(kes && kes.ap), pindahan: !!pindah, patch: { kjt: x }, log: log ? { tindakan: 'kerja_tambahan', nama: log, peringkat: 'ahli' } : undefined }); }
  function bolehGuna(p) { return !!p && !p.tamat && !(p.pro && p.pro.aktif && p.mulaBebas); }
  /** Jawatan sepenuh masa (Menteri Besar, Timbalan Menteri ke atas). */
  function penuh(p) { var K = modul('MyPolitikKerjaya', 'kerjaya.js'); return !!(K && K.faktorKerjaya && K.faktorKerjaya(p) === 0); }
  function diploma(p) { var D = modul('MyPolitikPendidikan', 'pendidikan.js'), t = D && D.getPendidikan ? D.getPendidikan(p).tahap : 'spm'; return /^(diploma|ijazah|sarjana|phd)$/.test(t); }
  function pasangan(p) { var k = p.keluarga && p.keluarga.pasangan; return !!(k && k.nama && !k.mati && !k.meninggal); }
  function capaian(p) { var M = p.media || {}, im = 100 - (Number(M.persepsi) || 0), b = Number(M.belia); return clamp((im + (isFinite(b) ? b : 40)) / 2, 0, 100); }
  function gajiKerja(p, id) { var K = CONFIG.KERJA[id]; return K.julat ? Math.round((K.julat[0] + (K.julat[1] - K.julat[0]) * Math.pow(capaian(p) / 100, 2)) / 10) * 10 : K.rm; }

  /* ---------- kerja sampingan ---------- */
  function semakKerja(p, id) { var K = CONFIG.KERJA[id], x = X(p); if (!K || !bolehGuna(p)) { return 'Pilihan tidak sah.'; } if (penuh(p)) { return 'Tidak dibenarkan semasa memegang jawatan kerajaan sepenuh masa.'; } if (x.kerja && x.kerja.id === id) { return 'Anda sedang bekerja di sini.'; } return K.diploma && !diploma(p) ? 'Perlu diploma.' : ''; }
  function mulaKerja(id) { var p = S().loadPlayer(), e = semakKerja(p, id); if (e) { return gagal(e); } var x = X(p), K = CONFIG.KERJA[id]; x.kerja = { id: id, i: idx(p) }; var r = simpan(x, {}, 'Kerja sampingan: ' + K.nama); return r.ok ? { ok: true, mesej: K.nama + ': bermula bulan depan. ' + K.ap + ' AP sebulan.' } : gagal(r); }
  function berhenti() { var p = S().loadPlayer(), x = X(p); if (!x.kerja) { return gagal('Tiada kerja sampingan.'); } var n = CONFIG.KERJA[x.kerja.id].nama; x.kerja = null; var r = simpan(x, {}, 'Berhenti kerja sampingan'); return r.ok ? { ok: true, mesej: 'Anda berhenti sebagai ' + n + '.' } : gagal(r); }

  /* ---------- perniagaan kecil ---------- */
  function milik(x, id) { return x.niaga.filter(function (z) { return z.id === id; })[0] || null; }
  function semakNiaga(p, id) { var N = CONFIG.NIAGA[id], x = X(p); if (!N || !bolehGuna(p)) { return 'Pilihan tidak sah.'; } if (milik(x, id)) { return 'Sudah dimiliki.'; } if (penuh(p)) { return 'Tidak dibenarkan semasa memegang jawatan kerajaan sepenuh masa.'; } return apKurang(p, CONFIG.NIAGA_AP) || ((Number(p.myr) || 0) < S().kosSebenar(p, N.modal) ? 'Dana tidak mencukupi.' : ''); }
  function buka(id) { var p = S().loadPlayer(), e = semakNiaga(p, id); if (e) { return gagal(e); } var x = X(p), N = CONFIG.NIAGA[id]; x.niaga.push({ id: id, i: idx(p), psg: false }); var r = simpan(x, { ap: -CONFIG.NIAGA_AP, myr: -N.modal }, 'Perniagaan dibuka: ' + N.nama); return r.ok ? { ok: true, mesej: N.nama + ' dibuka. Untung pertama bulan depan.' } : gagal(r); }
  function nilaiJual(id) { return Math.round(CONFIG.NIAGA[id].modal * CONFIG.JUAL); }
  function jual(id) { var p = S().loadPlayer(), x = X(p); if (!milik(x, id)) { return gagal('Pilihan tidak sah.'); } x.niaga = x.niaga.filter(function (z) { return z.id !== id; }); delete x.akhir[id]; var n = nilaiJual(id), r = simpan(x, { myr: n }, 'Perniagaan dijual: ' + CONFIG.NIAGA[id].nama, true); return r.ok ? { ok: true, mesej: CONFIG.NIAGA[id].nama + ' dijual pada harga RM ' + n.toLocaleString('en') + '.' } : gagal(r); }
  function serah(id, ya) { var p = S().loadPlayer(), x = X(p), z = milik(x, id); if (!z) { return gagal('Pilihan tidak sah.'); } if (ya && !pasangan(p)) { return gagal('Anda belum berkahwin.'); } z.psg = !!ya; var r = simpan(x, {}, ya ? 'Perniagaan diserahkan kepada pasangan' : 'Perniagaan diurus sendiri'); return r.ok ? { ok: true, mesej: ya ? CONFIG.NIAGA[id].nama + ' kini diurus pasangan anda.' : CONFIG.NIAGA[id].nama + ' kini diurus anda sendiri.' } : gagal(r); }
  function julat(p, z) { var N = CONFIG.NIAGA[z.id], j = N.musim && N.bulan.indexOf(parseInt(p.bulan, 10)) >= 0 ? N.musim : N.julat, f = z.psg ? CONFIG.PASANGAN : 1; return [Math.round(j[0] * f), Math.round(j[1] * f)]; }

  /* ---------- sijil pendek ---------- */
  function ada(p, id) { return !!(p && p.kjt && p.kjt.sijil && p.kjt.sijil[id]); }
  function semakSijil(p, id) { var x = X(p); if (!CONFIG.SIJIL[id] || !bolehGuna(p)) { return 'Pilihan tidak sah.'; } return x.sijil[id] ? 'Sudah dimiliki.' : x.belajar ? 'Satu sijil pada satu masa.' : apKurang(p, CONFIG.SIJIL_AP); }
  function daftar(id) { var p = S().loadPlayer(), e = semakSijil(p, id); if (e) { return gagal(e); } var x = X(p); x.belajar = { id: id, i: idx(p) }; var r = simpan(x, { ap: -CONFIG.SIJIL_AP }, 'Sijil pendek: ' + CONFIG.SIJIL[id].nama); return r.ok ? { ok: true, mesej: 'Anda mendaftar sijil ' + CONFIG.SIJIL[id].nama + '. Siap dalam ' + CONFIG.SIJIL_BULAN + ' bulan.' } : gagal(r); }
  /** js/save.js: tambahan IP bagi tindakan ceramah atau media. */
  function bonusIP(p, log, ip) { if (!p.kjt || !p.kjt.sijil || !log || !(ip > 0)) { return 0; } var t = (log.tindakan || '') + ' ' + (log.nama || ''), f = (ada(p, 'ucap') && /ceramah/i.test(t) ? CONFIG.KESAN.ucap : 0) + (ada(p, 'digital') && /^media|digital/i.test(t) ? CONFIG.KESAN.digital : 0); return f ? Math.max(1, Math.round(ip * f)) : 0; }
  function kadarBelanja(p) { return ada(p, 'wang') ? CONFIG.KESAN.wang : 1; }
  function kadarCeramah(p) { return ada(p, 'ucap') ? 1 + CONFIG.KESAN.ucap : 1; }

  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], i, x, kes = { myr: 0 }, r, risiko = 0; if (!p || p.tamat || !p.kjt) { return { peristiwa: ev }; } x = X(p); i = idx(p); r = (o && o.rng) || S().rngBerbenih([p.id, 'kjt', i].join('|'));
    if (x.belajar && i - x.belajar.i >= CONFIG.SIJIL_BULAN) { x.sijil[x.belajar.id] = i; ev.push({ jenis: 'ahli', mesej: '📜 Sijil ' + CONFIG.SIJIL[x.belajar.id].nama + ' diterima: ' + CONFIG.SIJIL[x.belajar.id].kesan + '.' }); x.belajar = null; }
    var pn = penuh(p);
    if (x.kerja && pn) { ev.push({ jenis: 'ahli', mesej: '💼 Kerja sampingan ' + CONFIG.KERJA[x.kerja.id].nama + ' dihentikan kerana jawatan kerajaan anda.' }); x.kerja = null; }
    if (x.kerja && i > x.kerja.i) {
      var K = CONFIG.KERJA[x.kerja.id]; if ((Number(p.ap) || 0) < K.ap) { ev.push({ jenis: 'ahli', mesej: '💼 AP tidak cukup untuk kerja sampingan bulan ini. Tiada bayaran.' }); x.akhir.kerja = 0; }
      else { kes.ap = -K.ap; x.akhir.kerja = gajiKerja(p, x.kerja.id); kes.myr += x.akhir.kerja; if (K.ip) { kes.ip = K.ip; } }
    }
    x.niaga.forEach(function (z) { if (i <= z.i) { return; } var j = julat(p, z), n = Math.round((j[0] + r() * (j[1] - j[0])) / 10) * 10; x.akhir[z.id] = n; kes.myr += n; if (pn && !z.psg) { risiko += CONFIG.SPRM; } });
    simpan(x, kes); if (risiko) { var SP = modul('MyPolitikSPRM', 'sprm.js'); if (SP && SP.tambah) { SP.tambah(risiko, 'lain', 'Perniagaan semasa menjadi Menteri'); } if (i % 3 === 0) { ev.push({ jenis: 'ahli', mesej: '⚠️ Anda masih mengurus perniagaan semasa memegang jawatan kerajaan: Risiko SPRM +' + risiko + ' sebulan. Serahkan kepada pasangan atau jual.' }); } }
    return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!bolehGuna(p)) { return null; } var x = X(p), i = idx(p), pn = penuh(p);
    return { penuh: pn, pasangan: pasangan(p), kini: x.kerja ? x.kerja.id : null, belajar: x.belajar ? { id: x.belajar.id, nama: CONFIG.SIJIL[x.belajar.id].nama, baki: Math.max(1, CONFIG.SIJIL_BULAN - (i - x.belajar.i)) } : null,
      kerja: Object.keys(CONFIG.KERJA).map(function (id) { var K = CONFIG.KERJA[id]; return { id: id, ikon: K.ikon, nama: K.nama, ap: K.ap, ip: K.ip || 0, diploma: !!K.diploma, julat: !!K.julat, rm: gajiKerja(p, id), sebab: semakKerja(p, id), kini: !!(x.kerja && x.kerja.id === id) }; }),
      niaga: Object.keys(CONFIG.NIAGA).map(function (id) { var N = CONFIG.NIAGA[id], z = milik(x, id); return { id: id, ikon: N.ikon, nama: N.nama, modal: S().kosSebenar(p, N.modal), julat: julat(p, z || { id: id }), musim: !!N.musim, milik: !!z, psg: !!(z && z.psg), akhir: x.akhir[id] || 0, jual: nilaiJual(id), sebab: semakNiaga(p, id) }; }),
      sijil: Object.keys(CONFIG.SIJIL).map(function (id) { return { id: id, ikon: CONFIG.SIJIL[id].ikon, nama: CONFIG.SIJIL[id].nama, kesan: CONFIG.SIJIL[id].kesan, ada: !!x.sijil[id], sebab: semakSijil(p, id) }; }) };
  }
  /** js/pendapatan.js: jangkaan bulan depan { kerja: { nama, rm } | null, niaga: rm }. */
  function jangka(p) { if (!p || !p.kjt) { return null; } var x = X(p); return { kerja: x.kerja && !penuh(p) ? { nama: CONFIG.KERJA[x.kerja.id].nama, rm: gajiKerja(p, x.kerja.id) } : null, niaga: x.niaga.reduce(function (a, z) { var j = julat(p, z); return a + (j[0] + j[1]) / 2; }, 0) }; }
  return { CONFIG: CONFIG, semakKerja: semakKerja, mulaKerja: mulaKerja, berhenti: berhenti, semakNiaga: semakNiaga, buka: buka, jual: jual, serah: serah, semakSijil: semakSijil, daftar: daftar, ada: ada, bonusIP: bonusIP, kadarBelanja: kadarBelanja, kadarCeramah: kadarCeramah, prosesBulan: prosesBulan, keadaan: keadaan, jangka: jangka, penuh: penuh };
});
