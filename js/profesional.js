/* ==========================================================================
   Nusa Politik — js/profesional.js   (v16.49, baris 158, mockup v16-pendidikan-kerjaya dipersetujui; peringkat 1: pengajian dan kerja)
   Kehidupan sebelum politik: bermula sebagai pelajar (umur 18-20) atau profesional (umur 24+), kemudian menyertai parti atau menjadi Bebas.
     - Pemain belum berparti: menggunakan status Bebas sedia ada (p.mulaBebas, js/pejabat-khidmat.js) dengan p.pro.aktif = true.
     - Giliran = 3 bulan dan 5 AP. Satu semester = dua giliran. PNGK = purata semua semester.
     - 12 kursus, 18 universiti (syarat PNGK masuk), tiga cara bayar (biasiswa, pinjaman, sendiri). Ijazah direkod dalam js/pendidikan.js supaya kelebihan bidang dan institusi kekal.
     - Sarjana dan PhD sepenuh masa di sini; separuh masa sambil bekerja melalui kad Pendidikan sedia ada.
     - Sepuluh jenis kerja, sektor awam atau swasta. Gaji kasar dipapar; dana menerima baki selepas sara hidup (CONFIG.SIMPAN).
     - Penjawat awam meletak jawatan apabila menyertai politik; kerja swasta kekal (pendapatan ikut js/kerjaya.js).
   State p.pro = { aktif, mula:'pelajar'|'profesional', fasa:'mohon'|'belajar'|'rehat'|'kerja', pra, kenalan, pengalaman, hutang, turn, guna:{id:n}, tolak:{kerja:idx}, bakat,
     belajar:{ tahap, kursus, uni, sem, jum, bayar, gpa:[], studi, sambil, separuh }, akademik:[{ tahap, kursus, uni, pngk, tahun }], kerja:{ id, sektor, gaji, bulan, prestasi, mula }, riwayat:[], pilih }
   ANDAIAN: yuran, syarat masuk, gaji dan peluang ialah angka permainan, bukan data rasmi universiti atau majikan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  root.MyPolitikProfesional = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PD() { return modul('MyPolitikPendidikan', 'pendidikan.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function b2(n) { return Math.round(n * 100) / 100; }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(p, k, o) { return (o && o.rng) || S().rngBerbenih([p.id, 'pro', k, idx(p)].join('|')); }

  var CONFIG = {
    AP: 5, BULAN: 3, SIMPAN: 0.4, SARA: { bulan: 0 }, BIASISWA: { min: 3.7, luar: 3.85, elaun: 300, kekal: 3 }, BAYAR_BALIK: 0.1, YURAN_SWASTA: 1.5,
    PNGK: { asas: 2.45, studi: 0.3, maks: 4, stres: 0.3, sambil: 0.08, julat: 0.15, gagal: 2 }, SAMBUNG: { sarjana: { min: 3, sem: 4, yuran: 0.6 }, phd: { min: 3.3, sem: 6, yuran: 0.9 } },
    KERJA: { asas: 32, swasta: 8, naik: 0.04, prestasi: 55, susut: 3, buang: { ambang: 30, p: 0.2 }, asasBuang: 0.01 },
    TINDAKAN: {
      studi: { ikon: '📖', nama: 'Ulang kaji', ap: 2, kesan: 'PNGK semester naik', maks: 2, fasa: 'belajar' },
      mpp: { ikon: '🗣️', nama: 'Majlis perwakilan pelajar', ap: 2, kesan: 'Kenalan +6, IP +8', maks: 1, fasa: 'belajar', kenalan: 6, ip: 8 },
      industri: { ikon: '🧪', nama: 'Latihan industri', ap: 2, kesan: 'Pengalaman +3 bulan', maks: 1, fasa: 'belajar', lama: 3 },
      sambil: { ikon: '☕', nama: 'Kerja sambilan', ap: 1, kesan: 'Dana +RM 900', maks: 2, fasa: 'belajar', myr: 900, stres: 2 },
      gigih: { ikon: '💪', nama: 'Tumpukan kerja', ap: 2, kesan: 'Prestasi +7', maks: 2, fasa: 'kerja', prestasi: 7, stres: 3 },
      kenal: { ikon: '🤝', nama: 'Bina kenalan', ap: 1, kesan: 'Kenalan +5', maks: 2, fasa: 'semua', kenalan: 5 },
      khidmat: { ikon: '🙋', nama: 'Kerja sukarela', ap: 2, kesan: 'Reputasi +1', maks: 1, fasa: 'semua', reputasi: 1 },
      rehat: { ikon: '🛌', nama: 'Berehat', ap: 1, kesan: 'Stres −8', maks: 2, fasa: 'semua', stres: -8 }
    }
  };
  /* bidang = kod dalam js/pendidikan.js BIDANG */
  var KURSUS = [
    { kod: 'perubatan', nama: 'Perubatan', ikon: '🩺', tahun: 5, yuran: 60000, sukar: 0.25, min: 3.7, kerja: 'Doktor' },
    { kod: 'jurutera', nama: 'Kejuruteraan', ikon: '🏗️', tahun: 4, yuran: 28000, sukar: 0.15, min: 3.2, kerja: 'Jurutera' },
    { kod: 'undang', nama: 'Undang-undang', ikon: '⚖️', tahun: 4, yuran: 26000, sukar: 0.15, min: 3.3, kerja: 'Peguam' },
    { kod: 'akaun', nama: 'Perakaunan', ikon: '🧮', tahun: 4, yuran: 24000, sukar: 0.1, min: 3, kerja: 'Bank dan audit' },
    { kod: 'ekonomi', nama: 'Ekonomi', ikon: '💹', tahun: 3, yuran: 18000, sukar: 0.05, min: 2.8, kerja: 'Bank dan pentadbiran' },
    { kod: 'didik', nama: 'Pendidikan', ikon: '👩‍🏫', tahun: 4, yuran: 16000, sukar: 0, min: 2.8, kerja: 'Guru' },
    { kod: 'komputer', nama: 'Sains Komputer', ikon: '💻', tahun: 3, yuran: 20000, sukar: 0.1, min: 2.8, kerja: 'Pembangun perisian' },
    { kod: 'politik', nama: 'Sains Politik', ikon: '🗳️', tahun: 3, yuran: 15000, sukar: 0, min: 2.5, kerja: 'Pentadbiran dan media' },
    { kod: 'islam', nama: 'Pengajian Islam', ikon: '🕌', tahun: 4, yuran: 16000, sukar: 0, min: 2.5, kerja: 'Guru dan pentadbiran' },
    { kod: 'tani', nama: 'Pertanian', ikon: '🌾', tahun: 4, yuran: 18000, sukar: 0, min: 2.5, kerja: 'Pegawai pertanian' },
    { kod: 'bina', nama: 'Seni Bina', ikon: '📐', tahun: 5, yuran: 32000, sukar: 0.15, min: 3, kerja: 'Arkitek' },
    { kod: 'media', nama: 'Komunikasi', ikon: '📰', tahun: 3, yuran: 17000, sukar: 0, min: 2.5, kerja: 'Wartawan' }
  ];
  /* kod = kod dalam js/pendidikan.js INSTITUSI (nama, ikon, prestij, yuran, tempoh dibaca dari sana) */
  var UNI = [
    { kod: 'um', sek: 'awam', min: 3.5 }, { kod: 'ukm', sek: 'awam', min: 3.2 }, { kod: 'utm', sek: 'awam', min: 3.1, tiada: ['perubatan', 'undang', 'islam', 'politik', 'media'] }, { kod: 'uiam', sek: 'awam', min: 3 }, { kod: 'uum', sek: 'awam', min: 2.8, tiada: ['perubatan', 'jurutera', 'bina', 'tani'] },
    { kod: 'unimas', sek: 'awam', min: 2.7, tiada: ['undang', 'islam'] }, { kod: 'uitm', sek: 'awam', min: 2.6 },
    { kod: 'swasta', sek: 'swasta', min: 2.6, tiada: ['islam', 'tani'] }, { kod: 'mmu', sek: 'swasta', min: 2.5, tiada: ['perubatan', 'islam', 'tani', 'didik'] }, { kod: 'utar', sek: 'swasta', min: 2.5, tiada: ['islam', 'politik'] }, { kod: 'tarumt', sek: 'swasta', min: 2.3, tiada: ['perubatan', 'islam', 'undang', 'politik'] }, { kod: 'aimst', sek: 'swasta', min: 2.4, tiada: ['islam', 'politik', 'bina', 'media', 'tani'] },
    { kod: 'oxbridge', sek: 'luar', min: 3.85, tiada: ['islam', 'tani', 'didik', 'media'] }, { kod: 'us', sek: 'luar', min: 3.8, tiada: ['islam', 'perubatan', 'undang'] }, { kod: 'aus', sek: 'luar', min: 3.5, tiada: ['islam'] }, { kod: 'jepun', sek: 'luar', min: 3.4, tiada: ['islam', 'undang', 'perubatan', 'media', 'politik'] }, { kod: 'azhar', sek: 'luar', min: 2.8, hanya: ['islam', 'perubatan'] }, { kod: 'ugm', sek: 'luar', min: 2.7, tiada: ['undang'] }
  ];
  /* gaji kasar permulaan sebulan; kursus [] = semua ijazah; tahap 0 = tanpa ijazah */
  var KERJA = [
    { id: 'doktor', ikon: '🩺', nama: 'Pegawai perubatan', kursus: ['perubatan'], awam: 4600, swasta: 7000, lama: { swasta: 36 }, bg: 'korporat' },
    { id: 'jurutera', ikon: '🏗️', nama: 'Jurutera projek', kursus: ['jurutera'], awam: 3300, swasta: 4000, bg: 'korporat' },
    { id: 'peguam', ikon: '⚖️', nama: 'Peguam muda', kursus: ['undang'], awam: 3400, swasta: 3800, bg: 'peguam' },
    { id: 'bank', ikon: '🏦', nama: 'Eksekutif bank', kursus: ['akaun', 'ekonomi'], swasta: 3900, bg: 'korporat' },
    { id: 'akauntan', ikon: '🧮', nama: 'Juruaudit', kursus: ['akaun'], awam: 3300, swasta: 3700, bg: 'korporat' },
    { id: 'guru', ikon: '👩‍🏫', nama: 'Guru', kursus: ['didik', 'islam'], awam: 3200, swasta: 2800, bg: 'korporat' },
    { id: 'it', ikon: '💻', nama: 'Pembangun perisian', kursus: ['komputer'], awam: 3200, swasta: 4500, bg: 'korporat' },
    { id: 'arkitek', ikon: '📐', nama: 'Pembantu arkitek', kursus: ['bina'], awam: 3200, swasta: 3600, bg: 'korporat' },
    { id: 'wartawan', ikon: '📰', nama: 'Wartawan', kursus: ['media', 'politik'], awam: 2900, swasta: 3100, bg: 'korporat' },
    { id: 'tani', ikon: '🌾', nama: 'Pegawai pertanian', kursus: ['tani'], awam: 3100, swasta: 3000, bg: 'korporat' },
    { id: 'tadbir', ikon: '🏛️', nama: 'Pegawai tadbir', kursus: [], pngk: 3, awam: 3300, bg: 'korporat' },
    { id: 'jualan', ikon: '📱', nama: 'Eksekutif jualan', kursus: [], swasta: 2900, bg: 'peniaga' },
    { id: 'kerani', ikon: '📋', nama: 'Pembantu tadbir', tahap0: true, awam: 1800, swasta: 2000, bg: 'korporat' }
  ];
  var TAHAP = { ijazah: 'Ijazah Sarjana Muda', sarjana: 'Sarjana', phd: 'PhD' };
  function cariK(k) { return KURSUS.filter(function (x) { return x.kod === k; })[0] || null; }
  function cariJ(k) { return KERJA.filter(function (x) { return x.id === k; })[0] || null; }
  function cariU(k) { var u = UNI.filter(function (x) { return x.kod === k; })[0]; if (!u) { return null; } var i = PD().cariInstitusi(k); return Object.assign({}, i, u); }

  function get(p) { var x = p && p.pro && typeof p.pro === 'object' ? salin(p.pro) : null; if (!x) { return null; } x.guna = x.guna || {}; x.tolak = x.tolak || {}; x.akademik = x.akademik || []; x.riwayat = x.riwayat || []; return x; }
  function aktif(p) { return !!(p && !p.tamat && p.mulaBebas && p.pro && p.pro.aktif); }
  /** Dipanggil oleh borang pendaftaran selepas MyPolitikKhidmat.mulakan(profil). */
  function mulakan(profil, jenis) {
    var r = S().rngBerbenih(String(profil.id) + '|' + String(profil.nama) + '|pra'), pel = jenis !== 'profesional';
    profil.pro = { aktif: true, mula: pel ? 'pelajar' : 'profesional', fasa: 'mohon', pra: b2(clamp(2.7 + r() * 1.2, 2.5, 3.95)), bakat: b2(r() * 0.35 - 0.1), kenalan: 10, pengalaman: 0, hutang: 0, turn: 0, guna: {}, tolak: {}, akademik: [], riwayat: [] };
    if (!pel) { profil.pro.pilih = true; profil.pro.kenalan = 18; } profil.ap = CONFIG.AP; profil.pendidikan = { tahap: 'spm', bidang: 'umum' }; profil.careerBackground = 'korporat'; return profil;
  }
  function tertinggi(x) { return x.akademik[x.akademik.length - 1] || null; }
  function pngkMasuk(x) { var t = tertinggi(x); return t ? t.pngk : x.pra; }
  function pngk(x) { var g = (x.belajar && x.belajar.gpa) || []; return g.length ? b2(g.reduce(function (a, z) { return a + z; }, 0) / g.length) : null; }
  function bumi(p) { var K = modul('MyPolitikKeluarga', 'keluarga.js'), k = K && K.kaumKeluarga ? K.kaumKeluarga(p) : 'melayu'; return !/cina|india/.test(String(k)); }

  /* ---------- pengajian ---------- */
  function tahapSeterusnya(x) { var t = tertinggi(x); return !t ? 'ijazah' : t.tahap === 'ijazah' ? 'sarjana' : t.tahap === 'sarjana' ? 'phd' : null; }
  function yuran(k, u, t) { var c = CONFIG.SAMBUNG[t]; return Math.round(k.yuran * (u.yuran || 1) * (c ? c.yuran : 1) / 100) * 100; }
  function bilSem(k, u, t) { var c = CONFIG.SAMBUNG[t], n = c ? c.sem : k.tahun * 2; return Math.max(2, Math.round(n * (u.sek === 'swasta' ? u.tempoh || 1 : 1))); }
  /** Senarai universiti bagi kursus: [{ kod, nama, ikon, sek, min, yuran, sem, prestij, sebab }] */
  function universiti(p, kod, tahap) {
    var x = get(p), k = cariK(kod), n = pngkMasuk(x), c = CONFIG.SAMBUNG[tahap]; if (!k) { return []; }
    return UNI.filter(function (u) { return (!u.hanya || u.hanya.indexOf(kod) >= 0) && (!u.tiada || u.tiada.indexOf(kod) < 0); }).map(function (z) {
      var u = cariU(z.kod), min = c ? Math.max(c.min, u.min - 0.3) : Math.max(u.min, k.min - (u.sek === 'swasta' ? 0.5 : 0)); min = b2(min);
      return { kod: u.kod, nama: u.nama, ikon: u.ikon, sek: u.sek, prestij: u.prestij, min: min, yuran: yuran(k, u, tahap), sem: bilSem(k, u, tahap), sebab: u.kod === 'uitm' && !bumi(p) ? 'Bumiputera sahaja' : n < min ? 'Perlu PNGK ' + min.toFixed(1) : '' };
    });
  }
  function bolehBiasiswa(x, u) { return pngkMasuk(x) >= (u.sek === 'luar' ? CONFIG.BIASISWA.luar : CONFIG.BIASISWA.min); }
  function semakDaftar(p, kod, uni, bayar) {
    var x = get(p), t; if (!aktif(p)) { return 'Tidak berkenaan.'; } if (x.fasa !== 'mohon' && x.fasa !== 'rehat') { return 'Selesaikan urusan sekarang dahulu.'; } if (x.pilih) { return 'Pilih ijazah anda dahulu.'; } t = tahapSeterusnya(x); if (!t) { return 'Tahap tertinggi sudah dicapai.'; }
    if (t !== 'ijazah' && kod !== tertinggi(x).kursus) { return 'Sambung dalam bidang yang sama.'; } var u = universiti(p, kod, t).filter(function (z) { return z.kod === uni; })[0]; if (!u) { return 'Kursus tidak ditawarkan di universiti ini.'; } if (u.sebab) { return u.sebab; }
    if (['biasiswa', 'pinjaman', 'sendiri'].indexOf(bayar) < 0) { return 'Pilih cara bayar.'; } if (bayar === 'biasiswa' && !bolehBiasiswa(x, u)) { return 'PNGK tidak mencukupi untuk biasiswa.'; } return bayar === 'sendiri' && (Number(p.myr) || 0) < Math.round(u.yuran / u.sem) ? 'Dana tidak mencukupi untuk semester pertama.' : '';
  }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: Object.assign({ pro: x }, patch || {}), log: log ? { tindakan: log[0], nama: log[1], peringkat: 'ahli' } : undefined }); }
  function daftar(kod, uni, bayar) {
    var p = S().loadPlayer(), e = semakDaftar(p, kod, uni, bayar); if (e) { return { ok: false, ralat: e }; } var x = get(p), t = tahapSeterusnya(x), u = universiti(p, kod, t).filter(function (z) { return z.kod === uni; })[0], k = cariK(kod);
    x.fasa = 'belajar'; x.belajar = { tahap: t, kursus: kod, uni: uni, sem: 1, jum: u.sem, bayar: bayar, yuran: Math.round(u.yuran / u.sem), gpa: [], studi: 0, sambil: 0, separuh: 0 }; var kes = bayarSem(x, p);
    var r = simpan(x, kes, ['pro_daftar', 'Mula ' + TAHAP[t] + ' ' + k.nama + ' di ' + u.nama]); return r.ok ? { ok: true, mesej: 'Anda mendaftar ' + TAHAP[t] + ' ' + k.nama + ' di ' + u.nama + '.' } : { ok: false, ralat: r.ralat };
  }
  /** Yuran satu semester; pulang kesan dana. */
  function bayarSem(x, p) { var b = x.belajar; if (b.bayar === 'biasiswa') { return {}; } if (b.bayar === 'sendiri' && (Number(p.myr) || 0) >= b.yuran) { return { myr: -b.yuran }; } x.hutang += b.yuran; return {}; }
  /** Profesional: tetapkan ijazah yang sudah dimiliki. */
  function pilihIjazah(kod, uni) {
    var p = S().loadPlayer(), x = get(p), k = cariK(kod), u = cariU(uni); if (!aktif(p) || !x.pilih) { return { ok: false, ralat: 'Tidak berkenaan.' }; } if (!k || !u || (u.hanya && u.hanya.indexOf(kod) < 0) || (u.tiada && u.tiada.indexOf(kod) >= 0) || u.sek === 'luar' || (uni === 'uitm' && !bumi(p))) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var n = b2(clamp(2.8 + S().rngBerbenih(String(p.id) + '|pro-ij')() * 0.8, 2.8, 3.6)); x.pilih = false; x.pengalaman = 3; x.fasa = 'rehat'; x.akademik = [{ tahap: 'ijazah', kursus: kod, uni: uni, pngk: n, tahun: p.tahun - 1 }];
    var r = simpan(x, {}, ['pro_ijazah', 'Ijazah ' + k.nama + ' (' + u.nama + ')'], { pendidikan: rekodIjazah(p, x, 'ijazah') }); return r.ok ? { ok: true, mesej: 'Ijazah ' + k.nama + ' dengan PNGK ' + n.toFixed(2) + '. Kini cari kerja pertama anda.' } : { ok: false, ralat: r.ralat };
  }
  function rekodIjazah(p, x, tahap) { var d = salin(PD().getPendidikan(p)), a = tertinggi(x); d.tahap = tahap; d.v81 = true; d.ijazah = (tahap === 'ijazah' ? [] : d.ijazah).concat([{ tahap: tahap, bidang: a.kursus, inst: a.uni }]); return d; }

  /* ---------- tindakan ---------- */
  function semakTindak(p, id) {
    var T = CONFIG.TINDAKAN[id], x = get(p); if (!aktif(p) || !T) { return 'Tidak berkenaan.'; } if (T.fasa !== 'semua' && T.fasa !== x.fasa) { return 'Tidak berkenaan.'; } if ((x.guna[id] || 0) >= T.maks) { return 'Had giliran ini dicapai.'; }
    if (id === 'industri' && x.belajar.sem * 2 < x.belajar.jum) { return 'Dibuka pada separuh kedua pengajian.'; } return (Number(p.ap) || 0) < T.ap ? 'AP tidak mencukupi.' : '';
  }
  function tindak(id) {
    var p = S().loadPlayer(), e = semakTindak(p, id), T = CONFIG.TINDAKAN[id]; if (e) { return { ok: false, ralat: e }; } var x = get(p), kes = { ap: -T.ap }; x.guna[id] = (x.guna[id] || 0) + 1;
    if (T.kenalan) { x.kenalan = clamp(x.kenalan + T.kenalan, 0, 100); } if (T.lama) { x.pengalaman += T.lama; } if (T.myr) { kes.myr = T.myr; } if (T.ip) { kes.ip = T.ip; } if (T.reputasi) { kes.reputasi = T.reputasi; } if (T.prestasi) { x.kerja.prestasi = clamp(x.kerja.prestasi + T.prestasi, 0, 100); }
    if (id === 'studi') { x.belajar.studi++; } if (id === 'sambil') { x.belajar.sambil++; }
    var r = simpan(x, kes, ['pro_' + id, T.nama]); if (r.ok && T.stres) { var ST = modul('MyPolitikStres', 'stress.js'); if (ST && ST.laras) { ST.laras({ stress: T.stres }); } } return r.ok ? { ok: true, mesej: T.nama + ': ' + T.kesan + '.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- kerja ---------- */
  function gajiMula(p, j, sektor) { var x = get(p), t = tertinggi(x), f = 1 + (t && t.tahap === 'sarjana' ? 0.12 : t && t.tahap === 'phd' ? 0.25 : 0) + Math.min(0.3, x.pengalaman / 12 * 0.03) + (t ? (t.pngk - 3) * 0.12 : 0); return Math.round(j[sektor] * f / 50) * 50; }
  function peluang(p, j, sektor) {
    var x = get(p), t = tertinggi(x), C = CONFIG.KERJA, u = t ? cariU(t.uni) : null; return Math.round(clamp(C.asas + (t ? (t.pngk - 2.5) * 25 + (u ? u.prestij * 2 : 0) - (t.pngk < 2.5 ? 10 : 0) : 5) + Math.min(18, x.pengalaman) + x.kenalan / 5 + ((Number(p.reputasi) || 50) - 50) / 5 + (sektor === 'swasta' ? C.swasta : 0) + (j.tahap0 ? 25 : 0), 8, 95));
  }
  /** Jawatan kosong yang layak: [{ id, sektor, nama, ikon, gaji, peluang, sebab }] */
  function jawatan(p) {
    var x = get(p), t = tertinggi(x), o = []; KERJA.forEach(function (j) {
      if (j.tahap0 ? false : !t) { return; } if (!j.tahap0 && j.kursus.length && !x.akademik.some(function (a) { return j.kursus.indexOf(a.kursus) >= 0; })) { return; } if (j.tahap0 && t) { return; }
      ['awam', 'swasta'].forEach(function (s) { if (!j[s]) { return; } var L = j.lama && j.lama[s] || 0, e = L > x.pengalaman ? 'Perlu pengalaman ' + L + ' bulan' : j.pngk && t.pngk < j.pngk ? 'Perlu PNGK ' + j.pngk.toFixed(1) : x.kerja && x.kerja.id === j.id && x.kerja.sektor === s ? 'Kerja sekarang' : (x.tolak[j.id + s] || 0) > idx(p) ? 'Cuba lagi giliran depan' : ''; o.push({ id: j.id, sektor: s, nama: j.nama, ikon: j.ikon, gaji: gajiMula(p, j, s), peluang: peluang(p, j, s), sebab: e }); });
    }); return o;
  }
  function semakMohon(p, id, s) { var x = get(p); if (!aktif(p)) { return 'Tidak berkenaan.'; } if (x.fasa === 'belajar') { return 'Habiskan pengajian dahulu.'; } if (x.pilih) { return 'Pilih ijazah anda dahulu.'; } var j = jawatan(p).filter(function (z) { return z.id === id && z.sektor === s; })[0]; return !j ? 'Anda belum layak.' : j.sebab ? j.sebab : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
  function mohonKerja(id, s, o) {
    var p = S().loadPlayer(), e = semakMohon(p, id, s); if (e) { return { ok: false, ralat: e }; } var x = get(p), j = jawatan(p).filter(function (z) { return z.id === id && z.sektor === s; })[0], ya = rng(p, 'kerja' + id + s, o)() * 100 < j.peluang;
    if (ya) { if (x.kerja) { tamatKerja(x, p, 'Bertukar kerja'); } x.kerja = { id: id, sektor: s, gaji: j.gaji, bulan: 0, prestasi: CONFIG.KERJA.prestasi, mula: p.tahun }; x.fasa = 'kerja'; } else { x.tolak[id + s] = idx(p) + CONFIG.BULAN; }
    var r = simpan(x, { ap: -1 }, ['pro_kerja', (ya ? 'Diterima bekerja: ' : 'Temu duga gagal: ') + j.nama], ya ? { careerBackground: cariJ(id).bg } : null); return r.ok ? { ok: true, jaya: ya, mesej: ya ? 'Tahniah! Anda diterima sebagai ' + j.nama + ' dengan gaji RM ' + j.gaji.toLocaleString('en') + '.' : 'Temu duga ' + j.nama + ' tidak berjaya.' } : { ok: false, ralat: r.ralat };
  }
  function tamatKerja(x, p, sebab) { var k = x.kerja; if (!k) { return; } x.riwayat = x.riwayat.concat([{ id: k.id, sektor: k.sektor, mula: k.mula, tamat: p.tahun, gaji: k.gaji, sebab: sebab }]).slice(-8); x.kerja = null; }
  function letak() { var p = S().loadPlayer(), x = get(p); if (!aktif(p) || !x.kerja) { return { ok: false, ralat: 'Anda tidak bekerja.' }; } tamatKerja(x, p, 'Meletak jawatan'); x.fasa = 'rehat'; var r = simpan(x, {}, ['pro_letak', 'Meletak jawatan']); return r.ok ? { ok: true, mesej: 'Anda meletak jawatan.' } : { ok: false, ralat: r.ralat }; }
  function berhenti() { var p = S().loadPlayer(), x = get(p); if (!aktif(p) || x.fasa !== 'belajar') { return { ok: false, ralat: 'Tiada pengajian.' }; } x.belajar = null; x.fasa = tertinggi(x) ? 'rehat' : 'mohon'; var r = simpan(x, {}, ['pro_berhenti', 'Berhenti belajar']); return r.ok ? { ok: true, mesej: 'Anda berhenti belajar.' } : { ok: false, ralat: r.ralat }; }

  /* ---------- giliran (3 bulan) ---------- */
  /** Bahagian pengajian dan kerja bagi satu giliran, selepas bulan dimajukan. */
  function prosesGiliran(o) {
    var p = S().loadPlayer(), ev = [], kes = {}, patch = {}; if (!aktif(p)) { return { peristiwa: ev }; } var x = get(p), C = CONFIG, r = rng(p, 'giliran', o); x.turn++; x.guna = {}; kes.ap = C.AP - (Number(p.ap) || 0); x.kenalan = Math.max(5, x.kenalan - 1);
    if (x.fasa === 'belajar') {
      var b = x.belajar, k = cariK(b.kursus); b.separuh++; if (b.bayar === 'biasiswa') { kes.myr = (kes.myr || 0) + C.BIASISWA.elaun * C.BULAN; }
      if (b.separuh >= 2) {
        var N = C.PNGK, g = b2(clamp(N.asas + b.studi * N.studi + x.bakat - k.sukar - b.sambil * N.sambil - ((Number(p.stress) || 0) >= 60 ? N.stres : 0) + (r() * 2 - 1) * N.julat, 1, N.maks)); b.gpa.push(g); b.separuh = 0; b.studi = 0; b.sambil = 0; var pg = pngk(x);
        ev.push({ jenis: 'pro', mesej: '📚 Semester ' + b.sem + ' tamat: GPA ' + g.toFixed(2) + ', PNGK ' + pg.toFixed(2) + '.' });
        if (b.bayar === 'biasiswa' && pg < C.BIASISWA.kekal) { b.bayar = 'pinjaman'; ev.push({ jenis: 'pro', mesej: '⚠️ Biasiswa ditarik balik kerana PNGK di bawah 3.00. Yuran seterusnya melalui pinjaman.' }); }
        if (b.gpa.length >= 2 && pg < N.gagal) { x.belajar = null; x.fasa = tertinggi(x) ? 'rehat' : 'mohon'; x.pra = Math.max(2.5, x.pra - 0.2); ev.push({ jenis: 'pro', mesej: '❌ Anda diberhentikan kerana PNGK terlalu rendah.' }); }
        else if (b.sem >= b.jum) {
          x.akademik.push({ tahap: b.tahap, kursus: b.kursus, uni: b.uni, pngk: pg, tahun: p.tahun }); x.belajar = null; x.fasa = 'rehat'; patch.pendidikan = rekodIjazah(p, x, b.tahap); var u = cariU(b.uni), rp = (b.tahap === 'phd' ? 3 : b.tahap === 'sarjana' ? 2 : 1) + (u.rep || 0) + (pg >= 3.67 ? 1 : 0); kes.reputasi = rp;
          ev.push({ jenis: 'pro_tamat', mesej: '🎓 Tahniah! Anda menamatkan pengajian dengan PNGK ' + pg.toFixed(2) + '. Reputasi +' + rp + '.' });
        } else { b.sem++; var ky = bayarSem(x, p); if (ky.myr) { kes.myr = (kes.myr || 0) + ky.myr; } }
      }
    } else if (x.fasa === 'kerja' && x.kerja) {
      var w = x.kerja, K = C.KERJA; w.bulan += C.BULAN; x.pengalaman += C.BULAN; w.prestasi = clamp(w.prestasi - K.susut, 0, 100);
      if (w.bulan % 12 === 0) { var nk = K.naik + (w.prestasi - 50) / 100 * 0.06, lm = w.gaji; if (w.sektor === 'awam') { nk = Math.min(nk, 0.045); } nk = Math.max(0, nk); w.gaji = Math.round(w.gaji * (1 + nk) / 10) * 10; if (w.gaji > lm) { ev.push({ jenis: 'pro', mesej: '💵 Kenaikan gaji tahunan: RM ' + lm.toLocaleString('en') + ' kepada RM ' + w.gaji.toLocaleString('en') + '.' }); } }
      if (w.sektor === 'swasta' && r() < (w.prestasi < K.buang.ambang ? K.buang.p : K.asasBuang)) { tamatKerja(x, p, 'Diberhentikan'); x.fasa = 'rehat'; ev.push({ jenis: 'pro', mesej: '📦 Syarikat mengurangkan pekerja dan anda diberhentikan. Cari kerja baharu.' }); }
    }
    if (x.hutang > 0 && x.kerja) { var by = Math.min(x.hutang, Math.round(x.kerja.gaji * C.BAYAR_BALIK * C.BULAN), Math.max(0, Number(p.myr) || 0)); if (by > 0) { x.hutang -= by; kes.myr = (kes.myr || 0) - by; if (x.hutang <= 0) { ev.push({ jenis: 'pro', mesej: '🎉 Pinjaman pendidikan selesai dibayar.' }); } } }
    simpan(x, kes, ev.length ? ['pro_giliran', ev[ev.length - 1].mesej] : null, patch); return { peristiwa: ev };
  }
  /** Maju satu giliran: tiga bulan takwim tanpa acara politik. Pilihan raya dilangkau (pemain mengundi sahaja). */
  function maju(o) {
    var K = modul('MyPolitikCalendar', 'calendar.js'), P = modul('MyPolitikPRU', 'pru.js'), n = 0, m0 = Number(S().loadPlayer().myr) || 0;
    for (var i = 0; i < CONFIG.BULAN; i++) {
      var p = S().loadPlayer(); if (!aktif(p)) { break; } if (p.pru && p.pru.aktif) { P.tidakBertanding({}); p = S().loadPlayer(); if (p.pru && p.pru.aktif) { p.pru.aktif = null; S().savePlayer(p); } } if (p.prk && p.prk.aktif) { p.prk.aktif = null; S().savePlayer(p); } if (p.harta && p.harta.menunggu) { p.harta.menunggu = null; S().savePlayer(p); }
      var r = K.majuBulan(); if (!r.ok) { return { ok: false, ralat: r.ralat, bulan: n }; } n++; p = S().loadPlayer(); if (p.tamat) { return { ok: true, tamat: true, bulan: n, peristiwa: [] }; }
    }
    var p2 = S().loadPlayer(); if (p2.pru && p2.pru.aktif) { P.tidakBertanding({}); p2 = S().loadPlayer(); if (p2.pru && p2.pru.aktif) { p2.pru.aktif = null; S().savePlayer(p2); } }
    var g = prosesGiliran(o), p3 = S().loadPlayer(); return { ok: true, bulan: n, peristiwa: g.peristiwa, dana: Math.round((Number(p3.myr) || 0) - m0) };
  }

  /* ---------- masuk politik ---------- */
  function semakPolitik(p) { var x = get(p), H = modul('MyPolitikHayat', 'hayat.js'), u = H && H.umurSemasa ? H.umurSemasa(p) : 99; return !aktif(p) ? 'Tidak berkenaan.' : x.fasa === 'belajar' ? 'Habiskan atau hentikan pengajian dahulu.' : x.pilih ? 'Pilih ijazah anda dahulu.' : u < 18 ? 'Umur minimum 18 tahun.' : ''; }
  /** Tamatkan kehidupan sebelum politik. Penjawat awam meletak jawatan; kerja swasta kekal. */
  function masukPolitik() {
    var p = S().loadPlayer(), e = semakPolitik(p); if (e) { return { ok: false, ralat: e }; } var x = get(p), aw = x.kerja && x.kerja.sektor === 'awam', kes = {}; if (aw) { tamatKerja(x, p, 'Masuk politik'); } x.aktif = false; x.masuk = { tahun: p.tahun, bulan: p.bulan }; x.fasa = x.kerja ? 'kerja' : 'rehat';
    var bn = Math.min(8, Math.floor(x.pengalaman / 24) + x.akademik.length); if (bn) { kes.reputasi = bn; } kes.ip = Math.round(x.kenalan / 2); var ks = Object.assign({}, p.kesetiaan || {}); ks.akarUmbi = Math.max(0, (Number(ks.akarUmbi) || 0) - Math.min(10, Math.floor(x.pengalaman / 24)));
    var r = simpan(x, kes, ['pro_politik', 'Memulakan kerjaya politik'], { kesetiaan: ks }); return r.ok ? { ok: true, letak: !!aw, mesej: (aw ? 'Anda meletak jawatan kerajaan dan ' : 'Anda ') + 'kini aktif dalam politik. Reputasi +' + bn + ', IP +' + kes.ip + '.' } : { ok: false, ralat: r.ralat };
  }
  /** js/kerjaya.js: pendapatan kerjaya sebulan bagi pemain yang melalui laluan ini; null = guna formula lama. */
  function pendapatan(p) { var x = p && p.pro; if (!x) { return null; } if (x.kerja) { var j = cariJ(x.kerja.id); return { nama: j ? j.nama : 'Kerja', jumlah: Math.round(x.kerja.gaji * CONFIG.SIMPAN), kasar: x.kerja.gaji }; } return { nama: aktif(p) && x.fasa === 'belajar' ? 'Pelajar' : 'Belum bekerja', jumlah: 0, kasar: 0 }; }
  function gelaran(p) { var x = get(p); return !x ? '' : x.fasa === 'belajar' ? 'Pelajar Universiti' : x.kerja ? cariJ(x.kerja.id).nama : x.akademik.length ? 'Graduan' : 'Lepasan sekolah'; }
  function keadaan(p) {
    var x = get(p); if (!x) { return null; } var b = x.belajar, k = b ? cariK(b.kursus) : null, u = b ? cariU(b.uni) : null;
    return Object.assign(x, { gelaran: gelaran(p), seterusnya: tahapSeterusnya(x), pngkMasuk: pngkMasuk(x), pngkKini: b ? pngk(x) : null, info: b ? { kursus: k.nama, ikon: k.ikon, uni: u.nama, tahap: TAHAP[b.tahap] } : null, kerjaInfo: x.kerja ? Object.assign({}, cariJ(x.kerja.id), x.kerja, { bersih: Math.round(x.kerja.gaji * CONFIG.SIMPAN) }) : null,
      tindakan: Object.keys(CONFIG.TINDAKAN).filter(function (id) { var T = CONFIG.TINDAKAN[id]; return x.fasa !== 'mohon' && !(x.fasa === 'rehat' && T.fasa !== 'semua') && (T.fasa === 'semua' || T.fasa === x.fasa); }).map(function (id) { var T = CONFIG.TINDAKAN[id]; return { id: id, ikon: T.ikon, nama: T.nama, ap: T.ap, kesan: T.kesan, sebab: semakTindak(p, id) }; }), politik: semakPolitik(p) });
  }
  return { CONFIG: CONFIG, KURSUS: KURSUS, UNI: UNI, KERJA: KERJA, TAHAP: TAHAP, cariK: cariK, cariU: cariU, cariJ: cariJ, aktif: aktif, get: get, mulakan: mulakan, universiti: universiti, bolehBiasiswa: bolehBiasiswa, semakDaftar: semakDaftar, daftar: daftar, pilihIjazah: pilihIjazah, semakTindak: semakTindak, tindak: tindak,
    jawatan: jawatan, semakMohon: semakMohon, mohonKerja: mohonKerja, letak: letak, berhenti: berhenti, prosesGiliran: prosesGiliran, maju: maju, semakPolitik: semakPolitik, masukPolitik: masukPolitik, pendapatan: pendapatan, gelaran: gelaran, keadaan: keadaan };
});
