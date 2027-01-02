/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/kosong-kerusi.js */
;/* ==========================================================================
   Nusa Politik — js/kosong-kerusi.js   (v17.06, maklum balas baris 373, mockup v17-kosongkan-kerusi dipersetujui)
   Undang-undang anti-lompat menghalang wakil rakyat bertukar parti. Pemain (Majlis Tertinggi ke atas) memujuk wakil lawan melepaskan kerusi, kemudian PRK diadakan.
     1. Tiga calon setahun, ikut Setia kepada partinya. Tawaran: calon PRK, projek kawasan, janji jawatan, wang (Risiko SPRM).
     2. Dia setuju: pilih penjelasan dan calon. PRK dibuka melalui js/prk-luar.js (kempen di tab Pemilihan).
     3. Menang: janji mesti ditunaikan dalam 6 bulan. Kalah: Reputasi −4.
     4. Lawan juga boleh memujuk wakil anda jika Sokongan AJK rendah (bukan PM: js/mp-goyah.js mengurus PM).
   PRK tidak boleh menukar kerajaan (peraturan js/prk-luar.js). Kerusi kosong tidak ditolak daripada kiraan Dewan sementara menunggu PRK.
   State p.kk = { terakhir: idx, fasa:'kosong'|'prk'|'', sas:{ nama, kerusi, negeri, blok, maj, setia, sebab }, tawar:[], calon, jelas, janji:{ projek|jawatan: 0|1 }, had: idx, wang: idx|0, hasil, lawanI }
   ANDAIAN: semua peluang dan kos ialah angka permainan. Semua wakil rakyat rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKosongKerusi = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function PL() { return modul('MyPolitikPRKLuar', 'prk-luar.js'); }
  function KS() { return modul('MyPolitikKerusiSemasa', 'kerusi-semasa.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(o) { return (o && o.rng) || Math.random; }
  var CONFIG = {
    PANGKAT: 8, JEDA: 12, SEBELUM: 12, AP: 1,
    TAWAR: { calon: { ikon: '🎫', nama: 'Jamin dia calon PRK', mata: 25 }, projek: { ikon: '🏗️', nama: 'Projek untuk kawasannya', mata: 15, myr: 30000 }, jawatan: { ikon: '🏛️', nama: 'Janji jawatan kerajaan', mata: 15 }, wang: { ikon: '💰', nama: 'Beri wang', mata: 30, myr: 80000 } },
    JELAS: { rakyat: { ikon: '🗳️', nama: 'Rakyat patut memilih semula', undi: 3 }, tindas: { ikon: '⚔️', nama: 'Dia ditindas partinya', undi: 1, akarUmbi: 3 }, diam: { ikon: '🤐', nama: 'Tiada kenyataan', undi: 0 } },
    CALON: { bekas: { ikon: '👤', nama: 'Bekas wakil rakyat itu', asas: 45 }, ketua: { ikon: '🧑‍💼', nama: 'Ketua Bahagian anda', asas: 41 }, muda: { ikon: '🎓', nama: 'Profesional muda', asas: 42 } },
    MAJ: { bahagi: 2500, maks: 7 }, SPRM: 25, TERBONGKAR: 0.35, BONGKAR: { reputasi: -8 }, TOLAK: { reputasi: -1 }, KALAH: { reputasi: -4 }, MENANG: { reputasi: 3 }, JANJI: 6, MUNGKIR: { reputasi: -4, akarUmbi: -3 }, TUNAI: { projek: { ap: 1, myr: 30000 }, jawatan: { ap: 1 } },
    LAWAN: { peluang: 0.03, ajk: 45 }
  };
  var SEBAB = ['Tidak dicalonkan semula', 'Bergaduh dengan presidennya', 'Peruntukan kawasannya dipotong', 'Tidak pernah diberi jawatan'];
  function ambil(p) { var x = p && p.kk && typeof p.kk === 'object' ? salin(p.kk) : {}; x.fasa = x.fasa || ''; x.janji = x.janji || {}; x.tawar = x.tawar || []; return x; }
  function simpan(x, kes, nama, patch, main) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ kk: x }, patch || {}), log: nama ? { tindakan: 'kosong_kerusi', nama: nama, peringkat: 'pusat' } : undefined }); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function pangkat(p) { var J = modul('MyPolitikJawatan', 'jawatan.js'); return PR().adalahPresiden(p) ? 12 : J ? Number(J.pangkatTertinggi(p)) || 0 : 0; }
  function bebas(p) { return !!(p.mulaBebas || (PR().dipecat && PR().dipecat(p))); }
  function layak(p) { return !!(p && !p.tamat && !bebas(p) && p.kerusiNasional && typeof p.kerusiNasional.parti === 'number' && pangkat(p) >= CONFIG.PANGKAT); }

  /** Tiga wakil lawan yang boleh dipujuk (tetap bagi setiap tahun). */
  function senarai(p) {
    var b = KS().blok(p, false), out = [], th = p.tahun, r = S().rngBerbenih(String(p.id) + '|kk|' + th), W = modul('MyPolitikWakil', 'wakil.js'), D = modul('MyPolitikData', 'data.js'), w = null; if (!b) { return out; } try { w = W && W.wakil(p); } catch (e) { w = null; }
    var bl = ['PH', 'PN'].filter(function (z) { return b[z] > 0; }); if (!bl.length) { return out; }
    var kolam = w ? w.kerusi.filter(function (z) { return bl.indexOf(z.blok) >= 0 && !z.jawatan.length && !z.anda && z.nama !== p.bahagian; }) : null, guna = {};
    for (var i = 0; i < 3; i++) {
      var z = null, nk; if (kolam && kolam.length > 3) { for (var q = 0; q < 8; q++) { z = kolam[Math.floor(r() * kolam.length)]; if (!guna[z.kod]) { break; } } guna[z.kod] = 1; }
      var blok = z ? z.blok : bl[Math.floor(r() * bl.length)]; if (!z) { nk = PL().namaKerusi(p, false, r, blok); }
      var nama = z ? z.mp : D && D.janaNama ? D.janaNama(r, 'L', null, { umur: 40 + Math.floor(r() * 22), polos: true }) : 'Wakil rakyat', setia = [31, 50, 72][i] + Math.floor(r() * 14) - 4;
      out.push({ id: 'k' + i, nama: nama, kerusi: z ? z.kod + ' ' + z.nama : nk.nama, negeri: z ? z.negeri : nk.negeri, blok: blok, maj: z && z.maj ? z.maj : 600 + Math.floor(r() * 14000), setia: setia, sebab: SEBAB[Math.floor(r() * SEBAB.length)] });
    }
    return out.sort(function (a, c) { return a.setia - c.setia; });
  }
  function peluang(setia, t) { return clamp(Math.round((63 - setia) / 2 + (t || []).reduce(function (a, z) { return a + CONFIG.TAWAR[z].mata; }, 0)), 5, 90); }
  function semak(p) {
    if (!layak(p)) { return 'Perlu jawatan Majlis Tertinggi ke atas.'; } var x = ambil(p), q = PR().getPRU(p), M = modul('MyPolitikPM', 'pm.js'); if (x.fasa) { return 'Sedang berjalan.'; } if (q.aktif || (q.nasional && !q.nasional.selesai)) { return 'Pilihan raya sedang berjalan.'; }
    if (x.terakhir && idx(p) - x.terakhir < CONFIG.JEDA) { return 'Boleh cuba lagi dalam ' + (CONFIG.JEDA - idx(p) + x.terakhir) + ' bulan.'; } if (q.tahunPRU * 12 + q.bulanPRU - idx(p) <= CONFIG.SEBELUM) { return 'Tiada PRK dalam 12 bulan terakhir penggal.'; } if (M && M.daruratAktif(p)) { return 'Parlimen digantung semasa darurat.'; }
    return PL().getPL(p).aktif ? 'Tunggu PRK semasa selesai.' : '';
  }
  function cukup(p, n) { return S().cukupDana ? S().cukupDana(p, n) : (Number(p.myr) || 0) >= n; }
  function tawarkan(id, tawar, o) {
    var p = S().loadPlayer(), e = semak(p), t = (tawar || []).filter(function (z, i, a) { return CONFIG.TAWAR[z] && a.indexOf(z) === i; }); if (e) { return gagal(e); } var z = senarai(p).filter(function (q) { return q.id === id; })[0]; if (!z) { return gagal('Pilihan tidak sah.'); } if (!t.length) { return gagal('Pilih sekurang-kurangnya satu tawaran.'); }
    if ((Number(p.ap) || 0) < CONFIG.AP) { return gagal('AP tidak mencukupi.'); } var wang = t.indexOf('wang') >= 0; if (wang && !cukup(p, CONFIG.TAWAR.wang.myr)) { return gagal('Dana tidak mencukupi.'); }
    var x = ambil(p), r = rng(o), ya = r() * 100 < peluang(z.setia, t), kes = { ap: -CONFIG.AP }; x.terakhir = idx(p); x.sas = z; x.tawar = t; x.hasil = ya ? '' : 'tolak'; x.fasa = ya ? 'kosong' : ''; x.janji = {}; x.wang = 0;
    if (ya) { if (t.indexOf('projek') >= 0) { x.janji.projek = 0; } if (t.indexOf('jawatan') >= 0) { x.janji.jawatan = 0; } if (wang) { kes.myr = -CONFIG.TAWAR.wang.myr; x.wang = r() < CONFIG.TERBONGKAR ? idx(p) + 2 : 0; } } else { kes.reputasi = CONFIG.TOLAK.reputasi; }
    var h = simpan(x, kes, ya ? 'Seorang wakil lawan melepaskan kerusi' : 'Wakil lawan menolak tawaran', {}, true); if (!h.ok) { return gagal(h); } if (ya && wang) { var SP = modul('MyPolitikSPRM', 'sprm.js'); if (SP && SP.tambah) { SP.tambah(CONFIG.SPRM, 'konflik', 'memberi wang kepada wakil rakyat'); } }
    return { ok: true, jaya: ya, mesej: ya ? z.nama + ' melepaskan kerusi ' + z.kerusi + '.' : z.nama + ' menolak tawaran anda. Reputasi ' + CONFIG.TOLAK.reputasi + '.' };
  }
  function asas(p, x, calon, jelas) {
    var P = modul('MyPolitikPRK', 'prk.js'), s = 0; try { s = P.sentimenNasional(p); } catch (e) { s = 0; } return Math.round(clamp(CONFIG.CALON[calon].asas + ((Number(p.reputasi) || 50) - 50) * 0.15 + s * 0.3 + (CONFIG.JELAS[jelas] || { undi: 0 }).undi - Math.min(CONFIG.MAJ.maks, x.sas.maj / CONFIG.MAJ.bahagi), 30, 62) * 10) / 10;
  }
  /** Mulakan PRK. Jika dia dijanjikan pencalonan, calon lain bermakna mungkir (Reputasi −2). */
  function mulaPRK(calon, jelas, o) {
    var p = S().loadPlayer(), x = ambil(p), C = CONFIG.CALON[calon], J = CONFIG.JELAS[jelas]; if (x.fasa !== 'kosong' || !C || !J) { return gagal('Pilihan tidak sah.'); } if (PL().getPL(p).aktif) { return gagal('Tunggu PRK semasa selesai.'); }
    var b = KS().blok(p, false), mungkir = calon !== 'bekas' && x.tawar.indexOf('calon') >= 0, kes = {}; if (!b || !(b[x.sas.blok] > 0)) { x.fasa = ''; x.hasil = 'batal'; simpan(x, {}); return gagal('Kerusi itu tidak lagi dipegang lawan.'); } if (J.akarUmbi) { kes.kesetiaan = { akarUmbi: J.akarUmbi }; } if (mungkir) { kes.reputasi = -2; }
    x.calon = calon; x.jelas = jelas; x.fasa = 'prk'; x.prkI = idx(p); var h = simpan(x, kes, null); if (!h.ok) { return gagal(h); }
    var ev = PL().buka(S().loadPlayer(), b, false, x.sas.blok, rng(o), { kerusi: x.sas.kerusi, negeri: x.sas.negeri, calon: 'PARTI', asas: asas(p, x, calon, jelas), khas: 'kk' }); return { ok: true, mesej: 'PRK ' + x.sas.kerusi + ' diadakan. Berkempen di tab Pemilihan sebelum hujung bulan.' + (mungkir ? ' Dia marah kerana tidak dicalonkan: Reputasi −2.' : ''), peristiwa: [ev] };
  }
  function semakTunai(p, t) { var x = ambil(p), T = CONFIG.TUNAI[t]; if (!T || x.janji[t] !== 0 || x.hasil !== 'menang') { return 'Pilihan tidak sah.'; } if (t === 'jawatan' && !p.kerusiNasional.kerajaan) { return 'Hanya apabila gabungan anda memerintah.'; } if ((Number(p.ap) || 0) < T.ap) { return 'AP tidak mencukupi.'; } return T.myr && !cukup(p, T.myr) ? 'Dana tidak mencukupi.' : ''; }
  function tunai(t) { var p = S().loadPlayer(), e = semakTunai(p, t); if (e) { return gagal(e); } var x = ambil(p), T = CONFIG.TUNAI[t], kes = { ap: -T.ap }; if (T.myr) { kes.myr = -T.myr; } x.janji[t] = 1; var h = simpan(x, kes, 'Janji kepada wakil baharu ditunaikan', {}, true); return h.ok ? { ok: true, mesej: 'Janji ditunaikan: ' + CONFIG.TAWAR[t].nama + '.' } : gagal(h); }

  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.kerusiNasional) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat || !p.kerusiNasional) { return { peristiwa: ev }; } var x = ambil(p), i = idx(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|kkB|' + i), kes = {}, ubah = false, bukti = false; function kata(m) { ev.push({ jenis: 'pikat_parti', mesej: m }); }
    if (x.wang && i >= x.wang) { x.wang = 0; ubah = true; bukti = true; kes.reputasi = CONFIG.BONGKAR.reputasi; kata('📰 Bayaran kepada ' + x.sas.nama + ' terbongkar. Reputasi ' + CONFIG.BONGKAR.reputasi + '. SPRM mendapat bukti.'); }
    if (x.fasa === 'kosong' && (i - x.terakhir >= 2 || PR().getPRU(p).aktif)) { x.fasa = ''; x.hasil = 'batal'; ubah = true; kata('Parti lawan mengisi semula kerusi ' + x.sas.kerusi + ' kerana anda tidak meletakkan calon.'); }
    if (x.fasa === 'prk') {
      var L = PL().getPL(p), rk = L.sejarah.filter(function (z) { return z.kerusi === x.sas.kerusi && z.tahun * 12 + z.bulan === x.prkI; }).pop();
      if (rk) { x.fasa = ''; ubah = true; x.hasil = rk.menang ? 'menang' : 'kalah'; x.undi = rk.undi; kes.reputasi = (kes.reputasi || 0) + (rk.menang ? CONFIG.MENANG.reputasi : CONFIG.KALAH.reputasi); if (rk.menang) { if (Object.keys(x.janji).length) { x.had = i + CONFIG.JANJI; } } else { x.janji = {}; } kata(rk.menang ? '🎉 Kerusi ' + x.sas.kerusi + ' kini milik parti anda. Reputasi +' + CONFIG.MENANG.reputasi + '.' : '❌ Anda kalah di ' + x.sas.kerusi + '. ' + x.sas.nama + ' menyalahkan anda. Reputasi ' + CONFIG.KALAH.reputasi + '.'); }
      else if (!L.aktif && i > x.prkI) { x.fasa = ''; x.hasil = 'batal'; ubah = true; }
    }
    if (x.had && i >= x.had) { var b = Object.keys(x.janji).filter(function (t) { return x.janji[t] === 0 && (t !== 'jawatan' || p.kerusiNasional.kerajaan); }); x.had = 0; ubah = true; if (b.length) { kes.reputasi = (kes.reputasi || 0) + CONFIG.MUNGKIR.reputasi; kes.kesetiaan = { akarUmbi: CONFIG.MUNGKIR.akarUmbi }; kata('💔 Janji kepada wakil baharu tidak ditunaikan. Reputasi ' + CONFIG.MUNGKIR.reputasi + ', Akar Umbi ' + CONFIG.MUNGKIR.akarUmbi + '.'); } x.janji = {}; }
    if (ubah) { simpan(x, kes, null); } if (bukti) { var SP = modul('MyPolitikSPRM', 'sprm.js'); if (SP && SP.tambah) { SP.tambah(15, 'konflik', 'bayaran kepada wakil rakyat terbongkar'); } }
    /* lawan memujuk wakil anda */
    p = S().loadPlayer(); var KB = modul('MyPolitikKabinet', 'kabinet.js'), bl = KS().blok(p, false), aj = Number(p.kesetiaan && p.kesetiaan.ajk) || 50, tahan = semak(Object.assign({}, p, { kk: null }));
    if (layak(p) && !x.fasa && !tahan && bl && bl.PARTI > 3 && aj < CONFIG.LAWAN.ajk && KB.getKabinet(p).roleLevel !== 'PERDANA_MENTERI' && (!x.lawanI || i - x.lawanI >= 24) && r() < CONFIG.LAWAN.peluang) { x = ambil(p); x.lawanI = i; simpan(x, {}); var e2 = PL().buka(S().loadPlayer(), bl, false, 'PARTI', r); kata('🪑 Seorang wakil parti anda dipujuk lawan dan melepaskan kerusinya.'); ev.push(e2); }
    return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!layak(p) && !(p && p.kk)) { return null; } var x = ambil(p), e = semak(p); return { x: x, sebab: e, senarai: e ? [] : senarai(p), asas: x.fasa === 'kosong' ? Object.keys(CONFIG.CALON).reduce(function (o, c) { o[c] = asas(p, x, c, 'diam'); return o; }, {}) : null, janji: x.hasil === 'menang' ? Object.keys(x.janji).map(function (t) { return { id: t, siap: x.janji[t] === 1, sebab: x.janji[t] === 1 ? '' : semakTunai(p, t) }; }) : [], baki: x.had ? x.had - idx(p) : 0 };
  }
  return { CONFIG: CONFIG, layak: layak, senarai: senarai, peluang: peluang, semak: semak, tawarkan: tawarkan, mulaPRK: mulaPRK, tunai: tunai, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/kosong-dun.js */
;/* ==========================================================================
   Nusa Politik — js/kosong-dun.js   (v17.17, maklum balas baris 381, mockup v17-kosong-dun dipersetujui)
   Pujuk ADUN lawan di negeri pemain mengosongkan kerusi, kemudian PRK DUN (js/prk-luar.js). Antara muka API sama dengan js/kosong-kerusi.js supaya kad UI dikongsi.
     1. Tiga ADUN setahun. Syarat: Ketua Negeri (Pengerusi Badan Perhubungan) atau Majlis Tertinggi ke atas. Had berasingan daripada Parlimen.
     2. Menang PRK dan pihak pemain mencapai majoriti: kerajaan negeri GOYAH. Kerusi itu hanya dikira selepas pemain memilih:
        akuan sumpah (2 AP; berjaya = kerajaan negeri bertukar dan lobi MB dibuka), tuntut DUN dibubarkan (PRN), atau tunggu (3 bulan).
     3. Lawan juga boleh memujuk ADUN pemain jika Sokongan AJK rendah: pertahankan dia atau biarkan (PRK).
   State p.kkd = { terakhir, fasa:'kosong'|'prk'|'', sas, tawar, calon, jelas, janji, had, wang, hasil, undi, goyah:{ i, dari, kerusi }, ancam:{ i, nama, kerusi }, lawanI }
   ANDAIAN: semua peluang dan kos ialah angka permainan. Semua ADUN rekaan. Parti GPS menggunakan kiraan DUN sendiri (js/sarawak.js) dan tidak melihat pilihan ini.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKosongDUN = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function PL() { return modul('MyPolitikPRKLuar', 'prk-luar.js'); }
  function KS() { return modul('MyPolitikKerusiSemasa', 'kerusi-semasa.js'); }
  function KK() { return modul('MyPolitikKosongKerusi', 'kosong-kerusi.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(o) { return (o && o.rng) || Math.random; }
  var A = KK().CONFIG;
  var CONFIG = {
    JEDA: 12, SEBELUM: 12, AP: 1, SARAWAK: 10,
    TAWAR: { calon: { ikon: '🎫', nama: 'Jamin dia calon PRK', mata: 25 }, projek: { ikon: '🏗️', nama: 'Projek untuk kawasannya', mata: 15, myr: 15000 }, jawatan: { ikon: '🏛️', nama: 'Janji jawatan EXCO', mata: 15 }, wang: { ikon: '💰', nama: 'Beri wang', mata: 30, myr: 40000 } },
    JELAS: A.JELAS, CALON: A.CALON, MAJ: { bahagi: 1200, maks: 7 }, SPRM: 25, TERBONGKAR: 0.35, BONGKAR: { reputasi: -8 }, TOLAK: { reputasi: -1 }, KALAH: { reputasi: -3 }, MENANG: { reputasi: 2 }, JANJI: 6, MUNGKIR: { reputasi: -3, akarUmbi: -3 }, TUNAI: { projek: { ap: 1, myr: 15000 }, jawatan: { ap: 1 } },
    GOYAH: { akuan: { ap: 2, asas: 0.55, gagal: { reputasi: -4 } }, bubar: { ap: 1 }, tunggu: { bulan: 3, pulih: 0.3 } }, ANCAM: { peluang: 0.03, ajk: 45, ap: 1, kekal: 0.7 }
  };
  var SEBAB = ['Tidak dicalonkan semula', 'Bergaduh dengan ketuanya', 'Peruntukan kawasannya dipotong', 'Tidak pernah diberi jawatan'];
  function ambil(p) { var x = p && p.kkd && typeof p.kkd === 'object' ? salin(p.kkd) : {}; x.fasa = x.fasa || ''; x.janji = x.janji || {}; x.tawar = x.tawar || []; return x; }
  function simpan(x, kes, nama, patch, main) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ kkd: x }, patch || {}), log: nama ? { tindakan: 'kosong_dun', nama: nama, peringkat: 'negeri' } : undefined }); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function blok(p) { var n = p && p.kerusiNasional && p.kerusiNasional.dun, b = n ? KS().blok(p, true) : null; return b && b.jumlah ? b : null; }
  function kami(p) { var b = blok(p); return !!(b && b.PARTI >= b.ambang); }
  function negeri(p) { var n = p.kerusiNasional && p.kerusiNasional.dun; return n && n.negeri || p.negeri || ''; }
  function ketuaNegeri(p) { try { var s = modul('MyPolitikNegeri', 'negeri.js').status(p); return !!(s && s.bp && s.bp.pengerusi && s.bp.pengerusi.pemain); } catch (e) { return false; } }
  function layak(p) { return !!(p && !p.tamat && !p.mulaBebas && blok(p) && (KK().layak(p) || (ketuaNegeri(p) && !(PR().dipecat && PR().dipecat(p))))); }
  /** Tiga ADUN lawan yang boleh dipujuk (tetap bagi setiap tahun). */
  function senarai(p) {
    var b = blok(p), out = [], r = S().rngBerbenih(String(p.id) + '|kkd|' + p.tahun), W = modul('MyPolitikWakil', 'wakil.js'), D = modul('MyPolitikData', 'data.js'), w = null, guna = {}; if (!b) { return out; } try { w = W && W.wakilDUN(p); } catch (e) { w = null; }
    var bl = ['PH', 'PN', 'LAIN'].filter(function (z) { return b[z] > 0; }); if (!bl.length) { return out; } var sw = /sarawak/i.test(negeri(p)) ? CONFIG.SARAWAK : 0, kolam = w ? w.kerusi.filter(function (z) { return bl.indexOf(z.blok) >= 0 && !z.anda && !z.ketua && !z.keluarga; }) : [];
    for (var i = 0; i < 3 && (!w || i < kolam.length); i++) {
      var z = null, bk; if (kolam.length) { for (var q = 0; q < 12; q++) { z = kolam[Math.floor(r() * kolam.length)]; if (!guna[z.id]) { break; } } if (guna[z.id]) { break; } guna[z.id] = 1; } bk = z ? z.blok : bl[Math.floor(r() * bl.length)];
      var no = 1 + Math.floor(r() * b.jumlah), nama = z ? z.mp : D.janaNama(r, 'L', null, { umur: 40 + Math.floor(r() * 22), polos: true });
      out.push({ id: 'k' + i, nama: nama, kerusi: z ? String(z.kod).replace(/^(\d)/, 'N.$1') + ' ' + z.nama : 'N.' + (no < 10 ? '0' : '') + no, negeri: negeri(p), blok: bk, maj: z && z.maj ? z.maj : 300 + Math.floor(r() * 6000), setia: Math.min(95, [31, 50, 72][i] + Math.floor(r() * 14) - 4 + sw), sebab: SEBAB[Math.floor(r() * SEBAB.length)] });
    }
    return out.sort(function (a, c) { return a.setia - c.setia; });
  }
  function peluang(setia, t) { return clamp(Math.round((63 - setia) / 2 + (t || []).reduce(function (a, z) { return a + CONFIG.TAWAR[z].mata; }, 0)), 5, 90); }
  function semak(p) {
    if (!layak(p)) { return 'Perlu jawatan Ketua Negeri atau Majlis Tertinggi.'; } var x = ambil(p), q = PR().getPRU(p), M = modul('MyPolitikPM', 'pm.js'); if (x.fasa || x.goyah) { return 'Sedang berjalan.'; } if (q.aktif || (q.nasional && !q.nasional.selesai)) { return 'Pilihan raya sedang berjalan.'; }
    if (x.terakhir && idx(p) - x.terakhir < CONFIG.JEDA) { return 'Boleh cuba lagi dalam ' + (CONFIG.JEDA - idx(p) + x.terakhir) + ' bulan.'; } if (q.tahunPRU * 12 + q.bulanPRU - idx(p) <= CONFIG.SEBELUM) { return 'Tiada PRK dalam 12 bulan terakhir penggal.'; } if (M && M.daruratAktif(p)) { return 'Dewan digantung semasa darurat.'; }
    return PL().getPL(p).aktif ? 'Tunggu PRK semasa selesai.' : '';
  }
  function cukup(p, n) { return S().cukupDana ? S().cukupDana(p, n) : (Number(p.myr) || 0) >= n; }
  function tawarkan(id, tawar, o) {
    var p = S().loadPlayer(), e = semak(p), t = (tawar || []).filter(function (z, i, a) { return CONFIG.TAWAR[z] && a.indexOf(z) === i; }); if (e) { return gagal(e); } var z = senarai(p).filter(function (q) { return q.id === id; })[0]; if (!z) { return gagal('Pilihan tidak sah.'); } if (!t.length) { return gagal('Pilih sekurang-kurangnya satu tawaran.'); }
    if ((Number(p.ap) || 0) < CONFIG.AP) { return gagal('AP tidak mencukupi.'); } var wang = t.indexOf('wang') >= 0; if (wang && !cukup(p, CONFIG.TAWAR.wang.myr)) { return gagal('Dana tidak mencukupi.'); }
    var x = ambil(p), r = rng(o), ya = r() * 100 < peluang(z.setia, t), kes = { ap: -CONFIG.AP }; x.terakhir = idx(p); x.sas = z; x.tawar = t; x.hasil = ya ? '' : 'tolak'; x.fasa = ya ? 'kosong' : ''; x.janji = {}; x.wang = 0; x.undi = 0; x.had = 0;
    if (ya) { ['projek', 'jawatan'].forEach(function (k) { if (t.indexOf(k) >= 0) { x.janji[k] = 0; } }); if (wang) { kes.myr = -CONFIG.TAWAR.wang.myr; x.wang = r() < CONFIG.TERBONGKAR ? idx(p) + 2 : 0; } } else { kes.reputasi = CONFIG.TOLAK.reputasi; }
    var h = simpan(x, kes, ya ? 'Seorang ADUN lawan melepaskan kerusi' : 'ADUN lawan menolak tawaran', {}, true); if (!h.ok) { return gagal(h); } if (ya && wang) { var SP = modul('MyPolitikSPRM', 'sprm.js'); if (SP && SP.tambah) { SP.tambah(CONFIG.SPRM, 'konflik', 'memberi wang kepada wakil rakyat'); } }
    return { ok: true, jaya: ya, mesej: ya ? z.nama + ' melepaskan kerusi ' + z.kerusi + '.' : z.nama + ' menolak tawaran anda. Reputasi ' + CONFIG.TOLAK.reputasi + '.' };
  }
  function asas(p, x, calon, jelas) { var s = 0; try { s = modul('MyPolitikPRK', 'prk.js').sentimenNasional(p); } catch (e) { s = 0; } return Math.round(clamp(CONFIG.CALON[calon].asas + ((Number(p.reputasi) || 50) - 50) * 0.15 + s * 0.3 + (CONFIG.JELAS[jelas] || { undi: 0 }).undi - Math.min(CONFIG.MAJ.maks, x.sas.maj / CONFIG.MAJ.bahagi), 30, 62) * 10) / 10; }
  function mulaPRK(calon, jelas, o) {
    var p = S().loadPlayer(), x = ambil(p), C = CONFIG.CALON[calon], J = CONFIG.JELAS[jelas]; if (x.fasa !== 'kosong' || !C || !J) { return gagal('Pilihan tidak sah.'); } if (PL().getPL(p).aktif) { return gagal('Tunggu PRK semasa selesai.'); }
    var b = blok(p), mungkir = calon !== 'bekas' && x.tawar.indexOf('calon') >= 0, kes = {}; if (!b || !(b[x.sas.blok] > 0)) { x.fasa = ''; x.hasil = 'batal'; simpan(x, {}); return gagal('Kerusi itu tidak lagi dipegang lawan.'); } if (J.akarUmbi) { kes.kesetiaan = { akarUmbi: J.akarUmbi }; } if (mungkir) { kes.reputasi = -2; }
    x.calon = calon; x.jelas = jelas; x.fasa = 'prk'; x.prkI = idx(p); var h = simpan(x, kes, null); if (!h.ok) { return gagal(h); }
    var ev = PL().buka(S().loadPlayer(), b, true, x.sas.blok, rng(o), { kerusi: x.sas.kerusi, negeri: x.sas.negeri, calon: 'PARTI', asas: asas(p, x, calon, jelas), khas: 'kkd' }); return { ok: true, mesej: 'PRK ' + x.sas.kerusi + ' diadakan. Berkempen di tab Pemilihan sebelum hujung bulan.' + (mungkir ? ' Dia marah kerana tidak dicalonkan: Reputasi −2.' : ''), peristiwa: [ev] };
  }
  function semakTunai(p, t) { var x = ambil(p), T = CONFIG.TUNAI[t]; if (!T || x.janji[t] !== 0 || x.hasil !== 'menang') { return 'Pilihan tidak sah.'; } if (t === 'jawatan' && !kami(p)) { return 'Hanya apabila gabungan anda memerintah.'; } if ((Number(p.ap) || 0) < T.ap) { return 'AP tidak mencukupi.'; } return T.myr && !cukup(p, T.myr) ? 'Dana tidak mencukupi.' : ''; }
  function tunai(t) { var p = S().loadPlayer(), e = semakTunai(p, t); if (e) { return gagal(e); } var x = ambil(p), T = CONFIG.TUNAI[t], kes = { ap: -T.ap }; if (T.myr) { kes.myr = -T.myr; } x.janji[t] = 1; var h = simpan(x, kes, 'Janji kepada wakil baharu ditunaikan', {}, true); return h.ok ? { ok: true, mesej: 'Janji ditunaikan: ' + CONFIG.TAWAR[t].nama + '.' } : gagal(h); }

  /* ---------- Kerajaan negeri goyah ---------- */
  function peluangAkuan(p) { var h = Number(PR().getPRU(p).hubunganGabungan) || 50; return clamp(CONFIG.GOYAH.akuan.asas + ((Number(p.reputasi) || 50) - 50) / 250 + (h - 50) / 250, 0.3, 0.85); }
  function semakGoyah(p, c) { var x = ambil(p), G = CONFIG.GOYAH[c]; if (!x.goyah || !G) { return 'Pilihan tidak sah.'; } if (PR().getPRU(p).aktif) { return 'Pilihan raya sedang berjalan.'; } if (c === 'bubar' && !p.dun) { return 'Wilayah Persekutuan tiada DUN'; } if (c === 'tunggu' && x.goyah.tunggu) { return 'Anda sedang menunggu.'; } return (Number(p.ap) || 0) < (G.ap || 0) ? 'AP tidak mencukupi.' : ''; }
  function geserTunda(x) { return KS().geser({ dun: true, dari: x.goyah.dari, ke: 'PARTI', kerusi: x.goyah.kerusi, sebab: 'prk_luar' }); }
  function goyah(c, o) {
    var p = S().loadPlayer(), e = semakGoyah(p, c); if (e) { return gagal(e); } var x = ambil(p), G = CONFIG.GOYAH, h, ng = negeri(p);
    if (c === 'tunggu') { x.goyah.tunggu = 1; h = simpan(x, {}); return h.ok ? { ok: true, jaya: true, mesej: 'Anda menunggu. Kerajaan negeri semakin lemah.' } : gagal(h); }
    if (c === 'bubar') { h = geserTunda(x); if (!h.ok) { return gagal(h); } delete x.goyah; h = simpan(x, { ap: -G.bubar.ap }, 'Menuntut DUN dibubarkan', {}, true); if (!h.ok) { return gagal(h); } var iv = PR().isytihar('prn', o); return { ok: true, jaya: true, prn: true, mesej: 'DUN ' + ng + ' dibubarkan. Pilihan raya negeri bermula.', peristiwa: iv && iv.peristiwa || [] }; }
    if (rng(o)() < peluangAkuan(p)) {
      h = geserTunda(x); if (!h.ok) { return gagal(h); } delete x.goyah; p = S().loadPlayer(); var pru = salin(PR().getPRU(p)), ad = false; [pru.status, pru.statusKedua].forEach(function (s) { if (s && s.jenis === 'ADUN' && !s.bebas && !(s.lain && !s.negeriSama)) { s.kerajaan = true; ad = true; } });
      h = simpan(x, { ap: -G.akuan.ap }, 'Kerajaan negeri ' + ng + ' bertukar', { pru: pru }, true); if (!h.ok) { return gagal(h); } var lb = ad ? KB().bukaLobi('DUN') : null; return { ok: true, jaya: true, lobi: !!(lb && lb.ok), mesej: 'Akuan sumpah diterima. Pihak anda membentuk kerajaan negeri ' + ng + '.' };
    }
    delete x.goyah; h = simpan(x, { ap: -G.akuan.ap, reputasi: G.akuan.gagal.reputasi }, 'Akuan sumpah gagal', {}, true); return h.ok ? { ok: true, jaya: false, mesej: 'Seorang ADUN menarik balik akuan sumpahnya. Kerajaan negeri kekal. Reputasi ' + G.akuan.gagal.reputasi + '.' } : gagal(h);
  }
  /* ---------- lawan memujuk ADUN pemain ---------- */
  function lepasKerusi(p, x, r) { var b = blok(p); if (!b || PL().getPL(p).aktif) { return null; } return PL().buka(p, b, true, 'PARTI', r, { kerusi: x.kerusi, negeri: negeri(p), calon: 'PARTI', asas: 50, khas: '' }); }
  function ancaman(c, o) {
    var p = S().loadPlayer(), x = ambil(p), N = CONFIG.ANCAM, a = x.ancam; if (!a || (c !== 'pertahan' && c !== 'biar')) { return gagal('Pilihan tidak sah.'); } if (c === 'pertahan' && (Number(p.ap) || 0) < N.ap) { return gagal('AP tidak mencukupi.'); }
    var kekal = c === 'pertahan' && rng(o)() < N.kekal; delete x.ancam; var h = simpan(x, c === 'pertahan' ? { ap: -N.ap } : {}, 'Pujukan lawan terhadap ADUN parti', {}, c === 'pertahan'); if (!h.ok) { return gagal(h); } if (!kekal) { lepasKerusi(S().loadPlayer(), a, rng(o)); }
    return { ok: true, jaya: kekal, mesej: kekal ? a.nama + ' kekal bersama parti anda.' : a.nama + ' melepaskan kerusi. PRK diadakan.' };
  }

  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat || !p.kerusiNasional || (!p.kkd && !layak(p))) { return { peristiwa: ev }; } var x = ambil(p), i = idx(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|kkdB|' + i), kes = {}, ubah = false, bukti = false, patch = {}; function kata(m) { ev.push({ jenis: 'pikat_parti', mesej: m }); }
    if (x.wang && i >= x.wang) { x.wang = 0; ubah = true; bukti = true; kes.reputasi = CONFIG.BONGKAR.reputasi; kata('📰 Bayaran kepada ' + x.sas.nama + ' terbongkar. Reputasi ' + CONFIG.BONGKAR.reputasi + '. SPRM mendapat bukti.'); }
    if (x.fasa === 'kosong' && (i - x.terakhir >= 2 || PR().getPRU(p).aktif)) { x.fasa = ''; x.hasil = 'batal'; ubah = true; kata('Parti lawan mengisi semula kerusi ' + x.sas.kerusi + ' kerana anda tidak meletakkan calon.'); }
    if (x.fasa === 'prk') {
      var L = PL().getPL(p), rk = L.sejarah.filter(function (z) { return z.dun && z.kerusi === x.sas.kerusi && z.tahun * 12 + z.bulan === x.prkI; }).pop();
      if (rk) { x.fasa = ''; ubah = true; x.hasil = rk.menang ? 'menang' : 'kalah'; x.undi = rk.undi; kes.reputasi = (kes.reputasi || 0) + (rk.menang ? CONFIG.MENANG.reputasi : CONFIG.KALAH.reputasi); if (rk.menang) { if (Object.keys(x.janji).length) { x.had = i + CONFIG.JANJI; } if (rk.tunda) { x.goyah = { i: i, dari: x.sas.blok, kerusi: x.sas.kerusi }; } } else { x.janji = {}; }
        kata(rk.menang ? '🎉 Kerusi ' + x.sas.kerusi + ' kini milik parti anda. Reputasi +' + CONFIG.MENANG.reputasi + '.' : '❌ Anda kalah di ' + x.sas.kerusi + '. ' + x.sas.nama + ' menyalahkan anda. Reputasi ' + CONFIG.KALAH.reputasi + '.'); if (x.goyah) { kata('⚠️ Kerajaan negeri ' + negeri(p) + ' hilang majoriti. Pilih langkah anda di Tindakan › Parti.'); } }
      else if (!L.aktif && i > x.prkI) { x.fasa = ''; x.hasil = 'batal'; ubah = true; }
    } else if (x.goyah && i > x.goyah.i) {
      var b0 = blok(p), T = CONFIG.GOYAH.tunggu; if (PR().getPRU(p).aktif || !b0 || !(b0[x.goyah.dari] > 0) || b0.PARTI + 1 < b0.ambang) { delete x.goyah; ubah = true; }
      else if (r() < T.pulih) { delete x.goyah; ubah = true; kata('🏛️ Kerajaan negeri ' + negeri(p) + ' memujuk semula seorang ADUN dan kekal berkuasa.'); }
      else if (i - x.goyah.i >= T.bulan) { var tk = geserTunda(x); delete x.goyah; ubah = true; patch._prn = tk.ok && !!p.dun; kata('🗳️ Kerajaan negeri ' + negeri(p) + ' tumbang selepas ' + T.bulan + ' bulan tanpa majoriti.'); }
    }
    if (x.had && i >= x.had) { var b = Object.keys(x.janji).filter(function (t) { return x.janji[t] === 0 && (t !== 'jawatan' || kami(p)); }); x.had = 0; ubah = true; if (b.length) { kes.reputasi = (kes.reputasi || 0) + CONFIG.MUNGKIR.reputasi; kes.kesetiaan = { akarUmbi: CONFIG.MUNGKIR.akarUmbi }; kata('💔 Janji kepada wakil baharu tidak ditunaikan. Reputasi ' + CONFIG.MUNGKIR.reputasi + ', Akar Umbi ' + CONFIG.MUNGKIR.akarUmbi + '.'); } x.janji = {}; }
    if (x.ancam && i > x.ancam.i) { var an = x.ancam; delete x.ancam; simpan(x, kes); kes = {}; ubah = false; var e1 = lepasKerusi(S().loadPlayer(), an, r); if (e1) { kata('🪑 ' + an.nama + ' melepaskan kerusi ' + an.kerusi + ' kerana anda tidak memujuknya.'); ev.push(e1); } }
    var prn = patch._prn; if (ubah) { simpan(x, kes, null); } if (bukti) { var SP = modul('MyPolitikSPRM', 'sprm.js'); if (SP && SP.tambah) { SP.tambah(15, 'konflik', 'bayaran kepada wakil rakyat terbongkar'); } } if (prn) { var iv = PR().isytihar('prn', o); return { peristiwa: ev.concat(iv && iv.peristiwa || []) }; }
    p = S().loadPlayer(); var bl = blok(p), N = CONFIG.ANCAM; x = ambil(p);
    if (layak(p) && !x.ancam && !semak(Object.assign({}, p, { kkd: null })) && !x.fasa && !x.goyah && bl && bl.PARTI > 3 && (Number(p.kesetiaan && p.kesetiaan.ajk) || 50) < N.ajk && (!x.lawanI || i - x.lawanI >= 24) && r() < N.peluang) {
      var W = modul('MyPolitikWakil', 'wakil.js'), w = null; try { w = W.wakilDUN(p); } catch (e2) { w = null; } var kl = w ? w.kerusi.filter(function (z) { return z.blok === 'PARTI' && !z.anda && !z.ketua && !z.keluarga; }) : [], z = kl.length ? kl[Math.floor(r() * kl.length)] : null;
      if (z) { x.lawanI = i; x.ancam = { i: i, nama: z.mp, kerusi: String(z.kod).replace(/^(\d)/, 'N.$1') + ' ' + z.nama }; simpan(x, {}); kata('🛡️ Lawan sedang memujuk ' + z.mp + ' melepaskan kerusi DUN. Bertindak bulan ini di Tindakan › Parti.'); }
    }
    return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!p || (!layak(p) && !p.kkd)) { return null; } var x = ambil(p), e = semak(p), b = blok(p), g = x.goyah && b ? 1 : 0; if (!b) { return null; } var kr = b.PARTI >= b.ambang;
    return { x: x, sebab: e, senarai: e ? [] : senarai(p), asas: x.fasa === 'kosong' ? Object.keys(CONFIG.CALON).reduce(function (o, c) { o[c] = asas(p, x, c, 'diam'); return o; }, {}) : null, janji: x.hasil === 'menang' ? Object.keys(x.janji).map(function (t) { return { id: t, siap: x.janji[t] === 1, sebab: x.janji[t] === 1 ? '' : semakTunai(p, t) }; }) : [], baki: x.had ? x.had - idx(p) : 0,
      dun: { negeri: negeri(p), jumlah: b.jumlah, ambang: b.ambang, kami: kr, anda: b.PARTI + g, lawan: b.jumlah - b.PARTI - g }, goyah: x.goyah ? { peluang: Math.round(peluangAkuan(p) * 100), baki: Math.max(0, CONFIG.GOYAH.tunggu.bulan - (idx(p) - x.goyah.i)), sebab: { akuan: semakGoyah(p, 'akuan'), bubar: semakGoyah(p, 'bubar'), tunggu: semakGoyah(p, 'tunggu') } } : null, ancam: x.ancam || null };
  }
  function menunggu(p) { var x = p && p.kkd; return !!(x && !p.tamat && ((x.goyah && !x.goyah.tunggu) || x.ancam)); }
  return { CONFIG: CONFIG, layak: layak, senarai: senarai, peluang: peluang, semak: semak, tawarkan: tawarkan, mulaPRK: mulaPRK, tunai: tunai, goyah: goyah, peluangAkuan: peluangAkuan, ancaman: ancaman, prosesBulan: prosesBulan, keadaan: keadaan, menunggu: menunggu };
});
/* js/ciri-pemimpin.js */
;/* ==========================================================================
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
/* js/senarai-janji.js */
;/* ==========================================================================
   Nusa Politik — js/senarai-janji.js   (v17.16, maklum balas baris 392)
   Satu senarai semua janji pemain yang belum ditunaikan: manifesto (js/pru.js), janji gabungan (js/meja.js), parti yang dipikat (js/pikat-parti.js),
   bekas wakil yang mengosongkan kerusi (js/kosong-kerusi.js) dan jawatan kepada MP goyah (js/mp-goyah.js).
   Tiada state sendiri: dibaca terus daripada modul asal. Peringatan manifesto pada baki 6 dan 2 bulan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSenaraiJanji = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function cuba(f, d) { try { return f(); } catch (e) { return d; } }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var TUNAI = 60;   // sama dengan penilaian manifesto (kemajuan 60% dianggap ditunai)
  function manifesto(p) { var j = cuba(function () { return modul('MyPolitikPRU', 'pru.js').janjiStatus(p); }, null); return j && !j.dinilai ? j.senarai.filter(function (z) { return z.kemajuan < TUNAI; }).map(function (z) { return { id: 'm:' + z.id, ikon: z.ikon, nama: z.nama, kepada: 'Pengundi', maju: z.kemajuan, baki: j.baki, ke: 'tindakan:kawasan' }; }) : []; }
  /** [{ id, ikon, nama, kepada, maju (0-100 atau null), baki (bulan atau null), ke:'tindakan:sub' }], paling segera dahulu. */
  function senarai(p) {
    if (!p || p.tamat) { return []; } var o = manifesto(p), i = idx(p);
    cuba(function () { modul('MyPolitikMeja', 'meja.js').janji(p).forEach(function (x) { o.push({ id: 'g:' + x.i, ikon: '🤝', nama: x.nama, kepada: x.kod === 'BEBAS' ? (x.negeri ? 'ADUN Bebas' : 'Ahli Parlimen Bebas') : x.kod, maju: Math.round(x.maju / x.langkah * 100), baki: x.baki, ke: 'tindakan:kerajaan' }); }); });
    cuba(function () { var PK = modul('MyPolitikPikatParti', 'pikat-parti.js'), k = p.pikat ? PK.keadaan(p) : null; if (k) { k.ahli.forEach(function (a) { if (!a.selesai) { a.janji.forEach(function (j) { if (!j.siap) { o.push({ id: 'p:' + a.kod + j.id, ikon: j.ikon, nama: j.nama, kepada: a.kod, maju: null, baki: a.baki, ke: 'tindakan:parti' }); } }); } }); } });
    [['kk', 'MyPolitikKosongKerusi', 'kosong-kerusi.js', 'k:'], ['kkd', 'MyPolitikKosongDUN', 'kosong-dun.js', 'k:d']].forEach(function (z) { cuba(function () { var KK = modul(z[1], z[2]), x = p[z[0]]; if (x && x.hasil === 'menang' && x.janji && x.had) { Object.keys(x.janji).forEach(function (t) { if (x.janji[t] === 0) { o.push({ id: z[3] + t, ikon: KK.CONFIG.TAWAR[t].ikon, nama: KK.CONFIG.TAWAR[t].nama, kepada: x.sas.nama, maju: null, baki: Math.max(0, x.had - i), ke: 'tindakan:parti' }); } }); } }); });
    cuba(function () { var MG = modul('MyPolitikMPGoyah', 'mp-goyah.js'), k = p.mpGoyah && p.mpGoyah.janji ? MG.keadaan(p) : null; if (k && k.janji !== null) { o.push({ id: 'j', ikon: '🏛️', nama: 'Jawatan melalui rombakan kabinet', kepada: 'Ahli Parlimen goyah', maju: null, baki: Math.max(0, k.janji), ke: 'tindakan:kerajaan' }); } });
    return o.sort(function (a, b) { return (a.baki === null ? 99 : a.baki) - (b.baki === null ? 99 : b.baki); });
  }
  function prosesBulan() {
    var Sv = modul('MyPolitikSave', 'save.js'), p = Sv && Sv.loadPlayer(), l = p && !p.tamat ? manifesto(p) : []; if (!l.length || (l[0].baki !== 6 && l[0].baki !== 2)) { return { peristiwa: [] }; }
    return { peristiwa: [{ jenis: 'janji_ingat', mesej: '📌 ' + l.length + ' janji manifesto belum ditunaikan. Baki ' + l[0].baki + ' bulan sebelum dinilai.' }] };
  }
  return { senarai: senarai, manifesto: manifesto, prosesBulan: prosesBulan };
});
/* js/bersara.js */
;/* ==========================================================================
   Nusa Politik — js/bersara.js   (v17.20, maklum balas baris 383 dan 389, mockup v17-bersara dipersetujui)
   Kehidupan selepas bersara. Kerjaya politik sudah tamat (p.tamat), tetapi pemain terus hidup sebagai negarawan sehingga dia menyerahkan legasi atau meninggal dunia.
     - Satu giliran = 3 bulan. 3 tenaga setiap giliran. Tiada kempen, tiada Stres. Enjin politik lain tidak berjalan kerana p.tamat kekal.
     - Tindakan: keluarga, memoir (tiga bahagian), kesihatan, ceramah, kenalkan pewaris, dana pewaris.
     - Suara negarawan: parti kadangkala meminta nasihat. Pengaruh turun 1 setiap giliran.
     - Setiap Januari: risiko meninggal dunia ikut umur dan Kesihatan (js/hayat.js). Selepas itu, waris boleh menyambung seperti biasa (js/keluarga.js teruskan).
     - PRU berjalan di latar: jadual digerakkan lima tahun supaya waris bermula dalam penggal yang betul.
   State p.bersara = { mula, giliran, tenaga, buat:[], pengaruh, memoir:0-3, pewaris, acara, log:[], wafat:{tahun,umur}|null }
   ANDAIAN: semua angka ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikBersara = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function H() { return modul('MyPolitikHayat', 'hayat.js'); }
  function K() { return modul('MyPolitikKeluarga', 'keluarga.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(o) { return (o && o.rng) || Math.random; }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  var CONFIG = {
    UMUR: 55, BULAN: 3, TENAGA: 3, PAKSA: ['bersara_kesihatan', 'kesihatan_merosot'], SEBAB: ['bersara_sukarela', 'bersara_kesihatan', 'kesihatan_merosot', 'duta', 'senator', 'tyt'],
    TINDAKAN: { keluarga: { ikon: '👨‍👩‍👧', nama: 'Masa bersama keluarga', tenaga: 1, harmoni: 4 }, memoir: { ikon: '✍️', nama: 'Tulis memoir', tenaga: 2, maks: 3, royalti: 45000, pengaruh: 6 }, sihat: { ikon: '🩺', nama: 'Jaga kesihatan', tenaga: 1, kesihatan: 5 }, ceramah: { ikon: '🎙️', nama: 'Ceramah dan ulasan media', tenaga: 1, myr: 5000, pengaruh: 2 },
      kenal: { ikon: '🎓', nama: 'Kenalkan pewaris kepada akar umbi', tenaga: 1, minat: 8, didik: 10 }, dana: { ikon: '🏦', nama: 'Sediakan dana kempen pewaris', tenaga: 0, myr: 100000 } },
    ACARA_PELUANG: 0.4, SUSUT: 1, MATI: 0.7, TUA: 80, WARIS: { rep: 8, memoir: 2, akar: -3 }
  };
  /* Nasihat yang diminta: pilihan a, b, c dengan kesan { pengaruh, reputasi, kesihatan, pop, hub } */
  var ACARA = [
    { id: 'pecah', tajuk: 'Presiden meminta nasihat', isi: 'Parti anda berpecah dua sebelum pilihan raya.', p: [['🤝', 'Damaikan kedua-dua pihak', { pop: 3, pengaruh: -10 }], ['📣', 'Tegur secara terbuka', { reputasi: 3, hub: -8 }], ['🤐', 'Berdiam diri', { kesihatan: 2 }]] },
    { id: 'calon', tajuk: 'Rebutan calon', isi: 'Dua anak didik anda mahu kerusi lama anda.', p: [['🧑', 'Sokong yang muda', { pop: 1, pengaruh: -5 }], ['🧓', 'Sokong yang berpengalaman', { pengaruh: 2, reputasi: -1 }], ['🗳️', 'Biar akar umbi memilih', { reputasi: 2 }]] },
    { id: 'media', tajuk: 'Wartawan di pintu rumah', isi: 'Mereka mahu ulasan anda tentang skandal kerajaan.', p: [['🎤', 'Jawab dengan jujur', { reputasi: 3, hub: -5 }], ['📜', 'Beri kenyataan ringkas', { pengaruh: 2 }], ['🚪', 'Tutup pintu', { kesihatan: 1, pengaruh: -2 }]] },
    { id: 'anugerah', tajuk: 'Universiti mahu memberi penghormatan', isi: 'Anda dijemput menerima anugerah tokoh.', p: [['🎓', 'Terima dan berucap', { reputasi: 2, pengaruh: 4 }], ['🎁', 'Dermakan wang anugerah', { reputasi: 4 }], ['🙏', 'Tolak dengan sopan', { kesihatan: 2 }]] },
    { id: 'rakan', tajuk: 'Bekas musuh politik datang bertamu', isi: 'Dia mahu berdamai selepas bertahun-tahun.', p: [['☕', 'Minum bersama', { reputasi: 2, kesihatan: 2 }], ['📰', 'Bergambar untuk media', { pengaruh: 4 }], ['🙅', 'Tidak mahu berjumpa', { reputasi: -2 }]] },
    { id: 'banjir', tajuk: 'Banjir di kawasan lama anda', isi: 'Penduduk masih menghubungi anda dahulu.', p: [['🛶', 'Turun membantu', { reputasi: 4, kesihatan: -4 }], ['📞', 'Hubungi menteri', { pengaruh: -4, reputasi: 2 }], ['💸', 'Hantar bantuan RM 5,000', { myr: -5000, reputasi: 2 }]] }
  ];
  function ambil(p) { return p && p.bersara && typeof p.bersara === 'object' ? salin(p.bersara) : null; }
  function aktif(p) { return !!(p && p.tamat && p.bersara && !p.bersara.wafat); }
  function sihat(p) { return clamp(Number(p.kesihatan === undefined ? 100 : p.kesihatan), 0, 100); }
  function umur(p) { return H().umurSemasa(p) || 0; }
  function boleh(p) { return !!(p && p.tamat && !p.bersara && CONFIG.SEBAB.indexOf(p.tamat.sebab) >= 0 && (umur(p) >= CONFIG.UMUR || CONFIG.PAKSA.indexOf(p.tamat.sebab) >= 0)); }
  function pewaris(p) { var k = K().getK(p); return k.anak.filter(function (a) { return !a.meninggal; }).map(function (a) { return { id: a.id, nama: a.nama, j: a.j, umur: K().umurAnak(p, a), minat: a.minat, sedia: K().kesediaan(p, a), jawatan: a.lantik ? a.lantik.nama : '' }; }).sort(function (a, b) { return b.sedia - a.sedia; }); }
  function simpan(b, kes, patch, nama) { return S().applyEffects(kes || {}, { kiraTindakan: false, tanpaKesukaran: true, patch: Object.assign({ bersara: b }, patch || {}), log: nama ? { tindakan: 'bersara', nama: nama, peringkat: 'ahli' } : undefined }); }
  function mula() {
    var p = S().loadPlayer(); if (!boleh(p)) { return gagal('Pilihan tidak sah.'); } var t = p.tamat, pr = t.pilihanRaya || {}, kj = (pr.jawatanKerajaan || []).concat(pr.kabinetSemasa ? [pr.kabinetSemasa] : []), pg = 15 + Math.min(36, (Number(t.pangkatTertinggi) || 0) * 3) + (kj.indexOf('Perdana Menteri') >= 0 ? 30 : kj.length ? 15 : 0) + ((Number(p.reputasi) || 50) - 50) / 5;
    var pru = salin(PR().getPRU(p)); pru.status = null; pru.statusKedua = null; pru.aktif = null; var w = pewaris(p)[0];   // kerusi dilepaskan semasa bersara
    var b = { mula: idx(p), giliran: 1, tenaga: CONFIG.TENAGA, buat: [], pengaruh: Math.round(clamp(pg, 10, 90)), memoir: 0, pewaris: w ? w.id : null, acara: null, log: [], wafat: null }, h = simpan(b, {}, { pru: pru, kabinet: null, stress: 0 }, 'Kehidupan selepas bersara bermula'); return h.ok ? { ok: true, mesej: 'Selamat bersara. Setiap giliran ialah tiga bulan.' } : gagal(h);
  }
  function semak(p, id) {
    var b = ambil(p), T = CONFIG.TINDAKAN[id]; if (!aktif(p) || !T) { return 'Pilihan tidak sah.'; } if (b.buat.indexOf(id) >= 0) { return 'Sudah dibuat giliran ini.'; } if (b.tenaga < T.tenaga) { return 'Tenaga tidak mencukupi.'; }
    if (id === 'memoir' && b.memoir >= T.maks) { return 'Memoir sudah diterbitkan.'; } if ((id === 'kenal' || id === 'dana') && !pewaris(p).some(function (z) { return z.id === b.pewaris; })) { return 'Tiada anak untuk dibimbing.'; }
    if (id === 'keluarga' && !(K().getK(p).pasangan || K().getK(p).anak.length)) { return 'Tiada ahli keluarga.'; } return id === 'dana' && (Number(p.myr) || 0) < T.myr ? 'Dana tidak mencukupi.' : '';
  }
  function tindak(id) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return gagal(e); } var b = ambil(p), T = CONFIG.TINDAKAN[id], kes = {}, patch = {}, k, ms; b.tenaga -= T.tenaga; b.buat.push(id);
    if (id === 'keluarga') { k = K().getK(p); K().tambahH(k, T.harmoni); patch.keluarga = k; ms = 'Keharmonian +' + T.harmoni + '.'; }
    else if (id === 'memoir') { b.memoir++; ms = b.memoir < T.maks ? 'Memoir: bahagian ' + b.memoir + ' daripada ' + T.maks + ' siap.' : 'Memoir diterbitkan. Royalti RM ' + T.royalti.toLocaleString('en') + ', Pengaruh +' + T.pengaruh + '.'; if (b.memoir === T.maks) { kes.myr = T.royalti; b.pengaruh = clamp(b.pengaruh + T.pengaruh, 0, 100); } }
    else if (id === 'sihat') { patch.kesihatan = clamp(sihat(p) + T.kesihatan, 0, 100); ms = 'Kesihatan +' + T.kesihatan + '.'; }
    else if (id === 'ceramah') { kes.myr = T.myr; b.pengaruh = clamp(b.pengaruh + T.pengaruh, 0, 100); ms = 'Bayaran RM ' + T.myr.toLocaleString('en') + ', Pengaruh +' + T.pengaruh + '.'; }
    else if (id === 'kenal') { k = K().getK(p); k.anak.forEach(function (a) { if (a.id === b.pewaris) { a.minat = clamp((Number(a.minat) || 0) + T.minat, 0, 100); a.didik = clamp((Number(a.didik) || 0) + T.didik, 0, 100); } }); patch.keluarga = k; ms = 'Kesediaan pewaris naik.'; }
    else { k = K().getK(p); k.amanah = (Number(k.amanah) || 0) + T.myr; patch.keluarga = k; kes.myr = -T.myr; ms = 'RM ' + T.myr.toLocaleString('en') + ' disimpan untuk pewaris. Dia menerima semuanya.'; }
    var h = simpan(b, kes, patch, T.nama); return h.ok ? { ok: true, mesej: ms } : gagal(h);
  }
  function pilihPewaris(id) { var p = S().loadPlayer(), b = ambil(p); if (!aktif(p) || !pewaris(p).some(function (z) { return z.id === id; })) { return gagal('Pilihan tidak sah.'); } b.pewaris = id; var h = simpan(b); return h.ok ? { ok: true } : gagal(h); }
  function acara(p) { var b = p && p.bersara; return aktif(p) && b.acara ? ACARA.filter(function (z) { return z.id === b.acara; })[0] || null : null; }
  function jawab(i) {
    var p = S().loadPlayer(), a = acara(p), q = a && a.p[i]; if (!q) { return gagal('Pilihan tidak sah.'); } var b = ambil(p), e = q[2], kes = {}, patch = {}; b.acara = null; if (e.pengaruh) { b.pengaruh = clamp(b.pengaruh + e.pengaruh, 0, 100); } if (e.reputasi) { kes.reputasi = e.reputasi; } if (e.myr) { if ((Number(p.myr) || 0) < -e.myr) { return gagal('Dana tidak mencukupi.'); } kes.myr = e.myr; } if (e.kesihatan) { patch.kesihatan = clamp(sihat(p) + e.kesihatan, 0, 100); }
    if (e.pop) { var PP = modul('MyPolitikPopulariti', 'populariti.js'), y = PP ? PP.getPP(p) : null; if (y) { y.nilai = clamp(Math.round((y.nilai + e.pop) * 10) / 10, PP.CONFIG.MIN, PP.CONFIG.MAKS); patch.popParti = y; } } if (e.hub) { var pru = salin(PR().getPRU(p)); pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) + e.hub, 0, 100); patch.pru = pru; }
    var h = simpan(b, kes, patch, 'Suara negarawan: ' + a.tajuk); return h.ok ? { ok: true, mesej: kesanTeks(e).join(', ') + '.' } : gagal(h);
  }
  function kesanTeks(e) { var L = { pop: 'Populariti parti', pengaruh: 'Pengaruh', reputasi: 'Reputasi', kesihatan: 'Kesihatan', hub: 'Hubungan parti' }; return Object.keys(e).filter(function (k) { return L[k]; }).map(function (k) { return L[k] + ' ' + (e[k] > 0 ? '+' : '−') + Math.abs(e[k]); }); }
  /** Risiko meninggal dunia setahun (0-1). */
  function risiko(p) { var u = umur(p), PY = modul('MyPolitikPenyakit', 'penyakit.js'), s = sihat(p); return clamp(H().risikoTahunan(u) * CONFIG.MATI + (s < 50 ? (50 - s) / 50 * 0.1 : 0) + (PY ? PY.risiko(p) : 0), 0, 0.95); }
  /** Giliran seterusnya: tiga bulan. */
  function maju(o) {
    var p = S().loadPlayer(); if (!aktif(p)) { return gagal('Pilihan tidak sah.'); } var b = ambil(p), r = rng(o), t0 = parseInt(p.tahun, 10), i = idx(p) + CONFIG.BULAN, th = Math.floor((i - 1) / 12), bl = i - th * 12, patch = { tahun: th, bulan: bl }, kes = {}, berita = [], s = sihat(p), PN = modul('MyPolitikPencen', 'pencen.js'), pc = 0; if (b.acara) { return gagal('Jawab permintaan nasihat dahulu.'); }
    try { pc = PN.ringkasan(p).dibayar * CONFIG.BULAN; } catch (e) { pc = 0; } if (pc) { kes.myr = pc; } b.giliran++; b.buat = []; b.tenaga = s < 40 ? CONFIG.TENAGA - 1 : CONFIG.TENAGA; b.pengaruh = clamp(b.pengaruh - CONFIG.SUSUT, 0, 100); s = clamp(s - (umur(p) >= CONFIG.TUA ? 2 : 1), 0, 100); patch.kesihatan = s;
    var pru = salin(PR().getPRU(p)); if (i >= pru.tahunPRU * 12 + pru.bulanPRU) { while (i >= pru.tahunPRU * 12 + pru.bulanPRU) { pru.tahunPRU += 5; } pru.mulaIdx = i; pru.krisisSudah = false; patch.pru = pru; berita.push('🗳️ Pilihan raya umum berlalu tanpa anda. Parti anda mengekalkan kedudukannya.'); }
    var q = Object.assign({}, p, patch);
    if (th > t0) { var u = umur(q); if (u >= H().CONFIG.UMUR_MAKS || r() < risiko(q)) { b.wafat = { tahun: th, umur: u }; berita.push('🕊️ Anda meninggal dunia pada usia ' + u + ' tahun, dikelilingi keluarga.'); } }
    if (!b.wafat && r() < CONFIG.ACARA_PELUANG) { b.acara = ACARA[Math.floor(r() * ACARA.length)].id; }
    b.log = berita.map(function (m) { return { tahun: th, bulan: bl, m: m }; }).concat(b.log || []).slice(0, 8); var h = simpan(b, kes, patch, b.wafat ? 'Meninggal dunia selepas bersara' : ''); return h.ok ? { ok: true, wafat: !!b.wafat, berita: berita, pencen: pc } : gagal(h);
  }
  /** js/keluarga.js teruskan: bonus kepada waris daripada tempoh bersara. */
  function bonusWaris(p) { var b = ambil(p); return b ? { rep: Math.min(CONFIG.WARIS.rep, Math.round(b.pengaruh / 10)) + (b.memoir >= CONFIG.TINDAKAN.memoir.maks ? CONFIG.WARIS.memoir : 0), akar: CONFIG.WARIS.akar, hidup: !b.wafat } : null; }
  function keadaan(p) {
    if (!p || !p.bersara) { return null; } var b = ambil(p), a = acara(p);
    return { b: b, aktif: aktif(p), umur: b.wafat ? b.wafat.umur : umur(p), kesihatan: sihat(p), pengaruh: b.pengaruh, tenaga: b.tenaga, tahun: p.tahun, bulan: p.bulan, myr: Number(p.myr) || 0, risiko: Math.round(risiko(p) * 1000) / 10, tahunBersara: Math.floor((idx(p) - b.mula) / 12), pewaris: pewaris(p), acara: a ? { tajuk: a.tajuk, isi: a.isi, p: a.p.map(function (z) { return { ikon: z[0], nama: z[1], kesan: kesanTeks(z[2]) }; }) } : null,
      tindakan: Object.keys(CONFIG.TINDAKAN).map(function (id) { return Object.assign({ id: id, sebab: semak(p, id) }, CONFIG.TINDAKAN[id]); }), bonus: bonusWaris(p) };
  }
  return { CONFIG: CONFIG, ACARA: ACARA, boleh: boleh, aktif: aktif, mula: mula, tindak: tindak, semak: semak, pilihPewaris: pilihPewaris, acara: acara, jawab: jawab, maju: maju, risiko: risiko, bonusWaris: bonusWaris, keadaan: keadaan };
});
/* js/bersih-sprm.js */
;/* ==========================================================================
   Nusa Politik — js/bersih-sprm.js   (v17.22, maklum balas baris 394, mockup v17-bersih-sprm)
   Cara SAH menurunkan Risiko SPRM. Tiada pilihan cuci duit.
     📜 Isytihar harta: umum (2 AP, punca aset hilang, Integriti +3) atau kepada SPRM sahaja (1 AP, punca aset separuh). Cukai tertunggak dibayar.
     ↩️ Pulangkan wang: semua (bukti dipadam) atau separuh. Reputasi -3. Tidak boleh lagi selepas ditahan. Dana rizab ada cara sendiri (js/rizab.js).
     🧮 Juruaudit bebas: punca lain dan jalan pintas menjadi separuh (sekali setahun). 🧑‍⚖️ Peguam pematuhan: Risiko -2 sebulan selama 6 bulan.
     🏢 Lepaskan jawatan bertindih: jawatan GLC, syarikat sampingan dan jawatan pengarah dilepaskan; punca konflik hilang.
     🤝 Bekerjasama awal: 65% kes ditutup dengan denda sahaja; gagal = siasatan dibuka, hukuman separuh. Saksi pendakwa: Risiko -30.
     🏅 Rekod bersih 12 bulan (js/sprm.js x.bersih, x.sijil): Reputasi +4, susut 2 sebulan, serangan pencabar 30% kurang kerap.
   State p.bersih = { audit, peguam, sukarela, saksi, separuh }. ANDAIAN: semua angka ialah angka permainan, bukan prosedur SPRM sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikBersih = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function SP() { return modul('MyPolitikSPRM', 'sprm.js'); }
  function H() { return modul('MyPolitikHarta', 'harta.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  var CONFIG = {
    ISYTIHAR: { umum: { ap: 2, bahagian: 1, integriti: 3, besar: 1000000, reputasi: -1 }, sprm: { ap: 1, bahagian: 0.5 } }, PULANG: { reputasi: -3 },
    AUDIT: { kos: 15000, jeda: 12, bahagian: 0.5 }, PEGUAM: { kos: 8000, bulan: 6, susut: 2 },
    SUKARELA: { ap: 3, peluang: 0.65, risiko: -20, denda: 10000, jeda: 24, min: 20 }, SAKSI: { ap: 3, risiko: -30, parti: -15 }
  };
  function ambil(p) { var x = p && p.bersih && typeof p.bersih === 'object' ? salin(p.bersih) : {}; ['audit', 'peguam', 'sukarela', 'saksi'].forEach(function (k) { x[k] = Number(x[k]) || 0; }); return x; }
  function simpan(x, sp, kes, nama, patch) { return S().applyEffects(kes || {}, { kiraTindakan: true, pindahan: true, patch: Object.assign({ bersih: x, sprm: sp }, patch || {}), log: { tindakan: 'bersih_sprm', nama: nama, peringkat: 'ahli' } }); }
  function duit(p, n) { return (Number(p.myr) || 0) < n ? 'Dana tidak mencukupi.' : ''; }
  function tenaga(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  /** Boleh bertindak: belum ditahan, didakwa atau dipenjara. */
  function aktif(p) { if (!p || p.tamat || !SP()) { return false; } var s = SP().getSPRM(p); return !s.penjara && !s.rayu && (!s.kes || s.kes.tahap === 'siasat'); }
  function wang(s) { return s.bukti.filter(function (b) { return b.jenis !== 'rizab'; }).reduce(function (t, b) { return t + (Number(b.nilai) || 0); }, 0); }
  function cukai(p) { var h = H() ? H().getHarta(p) : null; return h ? h.cukaiElak + h.cukaiTerkumpul + h.tertunggak : 0; }
  function glc(p) { var G = modul('MyPolitikGLC', 'glc.js'); return !!(G && G.getGLC(p).jawatan); }
  function syarikat(p) { var M = modul('MyPolitikSampingan', 'sampingan.js'); return M ? M.getSampingan(p).pelaburan.filter(function (z) { return z.jenis === 'syarikat'; }).length : 0; }
  function pengarah(p) { var K = modul('MyPolitikKewangan', 'kewangan.js'); return !!(K && K.getKW && K.getKW(p).pendapatan.pengarah); }

  function semak(p, id) {
    if (!aktif(p)) { return 'Tidak boleh lagi pada peringkat ini.'; } var s = SP().getSPRM(p), x = ambil(p), C = CONFIG, h = H() ? H().getHarta(p) : null, a = String(id).split(':');
    if (a[0] === 'isytihar') { if (!C.ISYTIHAR[a[1]]) { return 'Pilihan tidak sah.'; } if (h && h.menunggu) { return 'Jawab Pengisytiharan Harta dahulu.'; } return !(s.sumber.aset > 0) && !(h && h.cukaiElak) ? 'Tiada aset yang disembunyikan.' : tenaga(p, C.ISYTIHAR[a[1]].ap) || duit(p, cukai(p)); }
    if (a[0] === 'pulang') { var w = wang(s); return !w ? 'Tiada wang untuk dipulangkan.' : a[1] === 'separuh' && x.separuh ? 'Separuh sudah dibayar. Pulangkan bakinya.' : duit(p, a[1] === 'separuh' ? w / 2 : w); }
    if (id === 'audit') { return x.audit && idx(p) - x.audit < C.AUDIT.jeda ? 'Sekali setahun.' : !(s.sumber.lain > 0) && !(s.sumber.kabinet > 0) ? 'Tiada punca tersembunyi.' : duit(p, C.AUDIT.kos); }
    if (id === 'peguam') { return x.peguam > idx(p) ? 'Sedang berkhidmat.' : s.risiko <= 0 ? 'Risiko SPRM sudah 0.' : duit(p, C.PEGUAM.kos); }
    if (id === 'konflik') { return !(s.sumber.konflik > 0) && !glc(p) && !syarikat(p) && !pengarah(p) ? 'Tiada jawatan bertindih.' : ''; }
    if (id === 'sukarela') { return x.sukarela && idx(p) - x.sukarela < C.SUKARELA.jeda ? 'Sekali setiap dua tahun.' : s.bukti.some(function (b) { return b.jenis === 'rizab'; }) ? 'Pulangkan dana rizab dahulu.' : s.risiko < C.SUKARELA.min && !s.bukti.length && !s.kes ? 'Tiada apa-apa untuk dilaporkan.' : tenaga(p, C.SUKARELA.ap) || duit(p, denda(s)); }
    if (id === 'saksi') { return x.saksi ? 'Sekali sahaja.' : s.risiko < C.SUKARELA.min ? 'Tiada apa-apa untuk dilaporkan.' : tenaga(p, C.SAKSI.ap); }
    return 'Pilihan tidak sah.';
  }
  function denda(s) { return Math.max(CONFIG.SUKARELA.denda, wang(s)); }
  function turun(s, k, f) { var n = Math.round((Number(s.sumber[k]) || 0) * f); if (!n) { return 0; } s.sumber[k] -= n; s.risiko = Math.max(0, s.risiko - n); return n; }
  function skor(n, sebab) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { if (I) { I.ubahSkor(n, sebab); } } catch (e) { /* abai */ } }
  function buat(id, o) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return gagal(e); } var s = SP().getSPRM(p), x = ambil(p), C = CONFIG, a = String(id).split(':'), kes = {}, patch = {}, n = 0, r, m;
    if (a[0] === 'isytihar') {
      var d = C.ISYTIHAR[a[1]], h = salin(H().getHarta(p)), byr = cukai(p); n = turun(s, 'aset', d.bahagian); h.cukaiElak = 0; h.cukaiTerkumpul = 0; h.tertunggak = 0; if (a[1] === 'umum') { h.terakhir = idx(p); } kes = { ap: -d.ap, myr: -byr }; patch.harta = h;
      if (d.reputasi && H().ringkasan(p).bersih >= d.besar) { kes.reputasi = d.reputasi; } SP().rekod(s, p, 'Isytihar harta secara sukarela'); r = simpan(x, s, kes, 'Isytihar harta secara sukarela', patch); if (!r.ok) { return gagal(r); } if (d.integriti) { skor(d.integriti, 'Isytihar harta secara sukarela'); }
      return { ok: true, mesej: 'Harta diisytihar dan cukai ' + rm(byr) + ' dibayar. Risiko SPRM −' + n + '.' };
    }
    if (a[0] === 'pulang') {
      var sep = a[1] === 'separuh', w = wang(s), bayar = Math.round(sep ? w / 2 : w); n = turun(s, 'rasuah', sep ? 0.5 : 1);
      if (sep) { s.bukti.forEach(function (b) { if (b.jenis !== 'rizab') { b.nilai = Math.round(b.nilai / 2); } }); x.separuh = true; } else { s.bukti = s.bukti.filter(function (b) { return b.jenis === 'rizab'; }); x.separuh = false; }
      SP().rekod(s, p, 'Wang dipulangkan: ' + rm(bayar)); r = simpan(x, s, { myr: -bayar, reputasi: C.PULANG.reputasi }, 'Pulangkan wang'); return r.ok ? { ok: true, mesej: rm(bayar) + ' dipulangkan. Risiko SPRM −' + n + '.' } : gagal(r);
    }
    if (id === 'audit') { n = turun(s, 'lain', C.AUDIT.bahagian) + turun(s, 'kabinet', C.AUDIT.bahagian); x.audit = idx(p); r = simpan(x, s, { myr: -C.AUDIT.kos }, 'Juruaudit bebas'); return r.ok ? { ok: true, mesej: 'Juruaudit membetulkan rekod anda. Risiko SPRM −' + n + '.' } : gagal(r); }
    if (id === 'peguam') { x.peguam = idx(p) + C.PEGUAM.bulan; r = simpan(x, s, { myr: -C.PEGUAM.kos }, 'Peguam pematuhan dilantik'); return r.ok ? { ok: true, mesej: 'Peguam dilantik selama ' + C.PEGUAM.bulan + ' bulan. Risiko SPRM −' + C.PEGUAM.susut + ' setiap bulan.' } : gagal(r); }
    if (id === 'konflik') {
      if (glc(p)) { modul('MyPolitikGLC', 'glc.js').letak(); } if (syarikat(p)) { modul('MyPolitikSampingan', 'sampingan.js').jualSemua('syarikat'); } if (pengarah(p)) { modul('MyPolitikKewangan', 'kewangan.js').togol('pengarah'); }
      p = S().loadPlayer(); s = SP().getSPRM(p); n = turun(s, 'konflik', 1); SP().rekod(s, p, 'Jawatan bertindih dilepaskan'); r = simpan(ambil(p), s, {}, 'Jawatan bertindih dilepaskan'); return r.ok ? { ok: true, mesej: 'Semua jawatan bertindih dilepaskan. Risiko SPRM −' + n + '.' } : gagal(r);
    }
    if (id === 'sukarela') {
      var ya = ((o && o.rng) || Math.random)() < C.SUKARELA.peluang, dn = denda(s); x.sukarela = idx(p); kes.ap = -C.SUKARELA.ap;
      if (ya) { kes.myr = -dn; s.kes = null; s.surat = null; s.audit = null; s.bukti = []; n = Math.min(s.risiko, -C.SUKARELA.risiko); s.risiko -= n; SP().selaras(s); SP().rekod(s, p, 'Keterangan sukarela: kes ditutup'); m = 'SPRM menutup kes anda dengan denda ' + rm(dn) + '. Risiko SPRM −' + n + '.'; }
      else { s.kes = Object.assign(s.kes || { tahap: 'siasat', mula: idx(p), nilai: wang(s) }, { sukarela: true }); SP().rekod(s, p, 'Keterangan sukarela: siasatan dibuka'); m = 'SPRM membuka siasatan. Jika disabitkan, hukuman anda separuh kerana datang sendiri.'; }
      r = simpan(x, s, kes, 'Keterangan sukarela kepada SPRM'); return r.ok ? { ok: true, jaya: ya, mesej: m } : gagal(r);
    }
    x.saksi = idx(p); n = Math.min(s.risiko, -C.SAKSI.risiko); s.risiko -= n; SP().selaras(s); SP().rekod(s, p, 'Menjadi saksi pendakwa'); r = simpan(x, s, { ap: -C.SAKSI.ap, kesetiaan: { ajk: C.SAKSI.parti, perwakilan: C.SAKSI.parti } }, 'Menjadi saksi pendakwa');
    return r.ok ? { ok: true, mesej: 'Anda menjadi saksi pendakwa. Risiko SPRM −' + n + ', tetapi parti berasa dikhianati.' } : gagal(r);
  }
  /** Bulanan: khidmat peguam (dipanggil selepas SPRM). */
  function prosesBulan() {
    var p = S().loadPlayer(), x, s, C = CONFIG.PEGUAM, ev = []; if (!p || p.tamat || !p.bersih || !p.bersih.peguam) { return { peristiwa: ev }; } x = ambil(p); s = SP().getSPRM(p);
    if (x.peguam < idx(p) || !aktif(p)) { x.peguam = 0; S().applyEffects({}, { kiraTindakan: false, patch: { bersih: x } }); return { peristiwa: ev }; }
    s.risiko = Math.max(0, s.risiko - C.susut); SP().selaras(s); var kes = {};
    if (x.peguam === idx(p)) { x.peguam = 0; ev.push({ jenis: 'sprm', mesej: '🧑‍⚖️ Khidmat peguam pematuhan anda tamat.' }); } else if ((Number(p.myr) || 0) < C.kos) { x.peguam = 0; ev.push({ jenis: 'sprm', mesej: '🧑‍⚖️ Peguam pematuhan berhenti kerana anda tidak mampu membayar.' }); } else { kes.myr = -C.kos; }
    S().applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: { bersih: x, sprm: s } }); return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!aktif(p)) { return null; } var s = SP().getSPRM(p), x = ambil(p), w = wang(s), f = function (id) { return semak(p, id); };
    return { risiko: Math.round(s.risiko), peluang: Math.round(SP().peluangSiasat(s) * 1000) / 10, bukti: s.bukti.length, wang: w, cukai: cukai(p), turunAset: Math.round(s.sumber.aset || 0), turunWang: Math.round(s.sumber.rasuah || 0), konflik: Math.round(s.sumber.konflik || 0), denda: denda(s), peguam: x.peguam > idx(p) ? x.peguam - idx(p) : 0,
      bersih: s.bersih, sijil: s.sijil, susut: s.sijil ? SP().CONFIG.BERSIH.susut : SP().CONFIG.RISIKO.susut, sebab: { umum: f('isytihar:umum'), sprm: f('isytihar:sprm'), semua: f('pulang:semua'), separuh: f('pulang:separuh'), audit: f('audit'), peguam: f('peguam'), konflik: f('konflik'), sukarela: f('sukarela'), saksi: f('saksi') } };
  }
  return { CONFIG: CONFIG, ambil: ambil, aktif: aktif, semak: semak, buat: buat, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/skandal.js */
;/* ==========================================================================
   Nusa Politik — js/skandal.js   (v17.23, maklum balas baris 396 dan 398, mockup v17-tahap-skandal)
   Skandal wang, kuasa dan kakitangan dengan TAHAP BUKTI. Tiada skandal seks, tiada keganasan, tiada ugutan. Semua peristiwa rekaan.
     Tahap 1 Khabar angin (bukti bawah 40, Reputasi -1) · 2 Dokumen kabur (40-74, -3) · 3 Bukti penuh (75+, -8, ditambah hutang kredibiliti).
     Tuduhan boleh BENAR atau PALSU (pemain tahu). Peluang benar ikut Risiko SPRM. Tuduhan palsu tidak melepasi bukti 60 dan reda selepas 4 bulan.
     Jawapan (sekali sebulan): nafi (benar: hutang +20, bukti naik separuh bulan ini; palsu: 70% selesai) · dedah semuanya · alih perhatian (3 bulan) · minta maaf.
     Bukti penuh: bercuti 6 bulan (kesan Reputasi dipulangkan separuh, AP -2 sebulan) atau bertahan (undi parti; kalah = digantung).
     Pemulihan nama: 0 hingga 100. Khidmat kawasan +5 sebulan, temu bual jujur +10 sekali, sendiri +2 sebulan. Penuh: Reputasi +3.
     Skandal lawan: sampul tanpa nama. Sahkan (3 bulan, kemudian dedah tanpa risiko), dedah sekarang (40% fitnah: disaman), buang (Integriti +1).
   State p.skandal = { kini:{ id, benar, bukti, tahap, mula, nafi, alih, jawab, rep }, putus, cuti, hutang, pulih:{ n, temu, khidmat }, lawan:{ id, tahap, siap, mula }, akhir, log }.
   ANDAIAN: semua angka penyeimbang simulasi.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikSkandal = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function SP() { return modul('MyPolitikSPRM', 'sprm.js'); }
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  var rngLalai = null; function rng(o) { return (o && o.rng) || rngLalai || Math.random; }
  var CONFIG = {
    PELUANG: { asas: 0.012, risiko: 0.0004, jeda: 18, benar: 0.25, perRisiko: 0.0065 }, NAIK: [10, 20], AWAL: [18, 30], TAHAP: [{ had: 0, nama: 'Khabar angin', ikon: '🗞️', rep: -1 }, { had: 40, nama: 'Dokumen kabur', ikon: '📄', rep: -3 }, { had: 75, nama: 'Bukti penuh', ikon: '🎥', rep: -8 }],
    PALSU: { had: 60, bulan: 4, nafi: 0.7 }, HUTANG: { nafi: 20, kadar: 0.15, susut: 2 }, KOS: { nafi: 1, dedah: 2, alih: 2, maaf: 1 }, DEDAH: { reputasi: -3, pulih: 50 }, MAAF: { reputasi: -2, akar: 2, bukti: -20 }, ALIH: 3,
    CUTI: { bulan: 6, ap: 2 }, PULIH: { khidmat: 5, temu: 10, sendiri: 2, tamat: 3 }, LAWAN: { peluang: 0.03, jeda: 18, sah: 3, ap: 2, fitnah: 0.4, saman: 20000, rep: 4, repCepat: 2, repKalah: -4, integriti: 1 }
  };
  var JENIS = [
    { id: 'tender', ikon: '📦', nama: 'Tender kepada sahabat lama', isi: 'Portal berita bertanya tentang tender kepada sahabat lama anda.', kerajaan: true }, { id: 'melobi', ikon: '📱', nama: 'Mesej melobi bocor', isi: 'Tangkapan layar perbualan anda dengan seorang peniaga tersebar.', kerajaan: true },
    { id: 'pegawai', ikon: '🧑‍💼', nama: 'Pegawai yang tidak pernah hadir', isi: 'Seorang pekerja pejabat anda dikatakan menerima gaji tanpa bekerja.' }, { id: 'kenderaan', ikon: '🚐', nama: 'Kenderaan pejabat untuk cuti keluarga', isi: 'Gambar kenderaan pejabat anda di tempat peranginan menjadi bualan.' },
    { id: 'resit', ikon: '🧾', nama: 'Resit program yang hilang', isi: 'Bekas bendahari mendakwa resit satu program besar tidak lengkap.' }, { id: 'saudara', ikon: '👥', nama: 'Jawatan untuk saudara', isi: 'Seorang saudara anda dikatakan mendapat kerja tanpa temu duga.' },
    { id: 'kakitangan', ikon: '😠', nama: 'Layanan buruk kepada kakitangan', isi: 'Tiga bekas pegawai mendakwa anda sering menengking mereka.' }
  ];
  var LAWAN = [{ id: 'tender', nama: 'Dokumen tentang tender seorang menteri' }, { id: 'resit', nama: 'Resit palsu program seorang wakil rakyat lawan' }, { id: 'saudara', nama: 'Senarai saudara seorang ketua lawan yang mendapat jawatan' }];
  function jenis(id) { return JENIS.filter(function (z) { return z.id === id; })[0] || JENIS[0]; }
  function ambil(p) { var x = p && p.skandal && typeof p.skandal === 'object' ? salin(p.skandal) : {}; x.kini = x.kini || null; x.hutang = Number(x.hutang) || 0; x.pulih = x.pulih || null; x.lawan = x.lawan || null; x.cuti = Number(x.cuti) || 0; x.akhir = Number(x.akhir) || 0; x.lawanAkhir = Number(x.lawanAkhir) || 0; x.log = Array.isArray(x.log) ? x.log.slice(-6) : []; return x; }
  function tahap(b) { return b >= CONFIG.TAHAP[2].had ? 2 : b >= CONFIG.TAHAP[1].had ? 1 : 0; }
  function kesanPenuh(x) { return CONFIG.TAHAP[2].rep - Math.round(x.hutang * CONFIG.HUTANG.kadar); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function simpan(x, kes, nama, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!nama, pindahan: true, patch: Object.assign({ skandal: x }, patch || {}), log: nama ? { tindakan: 'skandal', nama: nama, peringkat: 'ahli' } : undefined }); }
  function catat(x, p, m) { x.log = x.log.concat([{ tahun: p.tahun, bulan: p.bulan, m: m }]).slice(-6); }
  function kerajaan(p) { var K = KB(); return !!(K && K.getKabinet && K.getKabinet(p).hasGovernmentRole); }
  function statusParti(p) { try { return ET().getEtika(p).status || 'baik'; } catch (e) { return 'baik'; } }
  function pangkat(p) { var J = modul('MyPolitikJawatan', 'jawatan.js'); try { return Number(J.pangkatTertinggi(p, 'utama')) || 0; } catch (e) { return 0; } }
  function wakil(p) { var P = modul('MyPolitikPRU', 'pru.js'); try { return P.semuaStatus(p).length > 0; } catch (e) { return false; } }
  function sekat(p) { return !p || p.tamat || p.mulaBebas || (p.duta && p.duta.aktif) || (p.tyt && p.tyt.aktif) || (SP() && (SP().dipenjara(p) || SP().bercuti(p))); }
  /** Tokoh yang cukup dikenali untuk menjadi berita. */
  function layak(p) { return !sekat(p) && (kerajaan(p) || wakil(p) || pangkat(p) >= 6); }
  function mula(p, x, r) {
    var gov = kerajaan(p), l = JENIS.filter(function (z) { return gov || !z.kerajaan; }), j = l[Math.floor(r() * l.length)], C = CONFIG, rs = SP() ? SP().risiko(p) : 0;
    x.kini = { id: j.id, benar: r() < C.PELUANG.benar + rs * C.PELUANG.perRisiko, bukti: Math.round(C.AWAL[0] + r() * (C.AWAL[1] - C.AWAL[0])), tahap: 0, mula: idx(p), nafi: 0, alih: 0, jawab: 0 }; catat(x, p, 'Khabar angin: ' + j.nama); return j;
  }
  function tamat(x, p, n, m) { x.kini = null; x.akhir = idx(p); if (n !== null) { x.pulih = { n: n, temu: false, khidmat: 0 }; } catat(x, p, m); }
  function semak(p, id) {
    var x = ambil(p), k = x.kini, C = CONFIG; if (sekat(p)) { return 'Tidak tersedia.'; }
    if (id === 'khidmat' || id === 'temu') { return !x.pulih ? 'Tiada label skandal.' : id === 'temu' ? (x.pulih.temu ? 'Sekali sahaja.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : '') : x.pulih.khidmat === idx(p) ? 'Sekali sebulan.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
    if (/^l-/.test(id)) { return !x.lawan || (id === 'l-sah' && x.lawan.tahap !== 'baharu') || (id === 'l-dedah' && x.lawan.tahap !== 'sah') || (id === 'l-kini' && x.lawan.tahap !== 'baharu') ? 'Pilihan tidak sah.' : id === 'l-sah' && (Number(p.ap) || 0) < C.LAWAN.ap ? 'AP tidak mencukupi.' : ''; }
    if (!k) { return 'Tiada skandal.'; } if (id === 'cuti' || id === 'tahan') { return !x.putus ? 'Pilihan tidak sah.' : id === 'tahan' && statusParti(p) !== 'baik' ? 'Keahlian parti anda tidak aktif.' : ''; }
    if (!C.KOS[id] || x.putus) { return 'Pilihan tidak sah.'; } return k.jawab === idx(p) ? 'Anda sudah menjawab bulan ini.' : id === 'alih' && k.alih > idx(p) ? 'Sedang berjalan.' : (Number(p.ap) || 0) < C.KOS[id] ? 'AP tidak mencukupi.' : '';
  }
  function peluangTahan(p) { var ks = p.kesetiaan || {}; return Math.round(clamp(0.05 + (Number(ks.ajk) || 0) / 200 + (Number(ks.perwakilan) || 0) / 250, 0.1, 0.9) * 100); }
  function buat(id, o) {
    var p = S().loadPlayer(), e = semak(p, id), C = CONFIG, x, k, kes = {}, m, r, h, R = rng(o); if (e) { return gagal(e); } x = ambil(p); k = x.kini;
    if (id === 'khidmat' || id === 'temu') { kes.ap = -1; x.pulih.n = Math.min(100, x.pulih.n + C.PULIH[id]); if (id === 'temu') { x.pulih.temu = true; } else { x.pulih.khidmat = idx(p); } h = simpan(x, kes, id === 'temu' ? 'Temu bual jujur' : 'Khidmat kawasan'); return h.ok ? { ok: true, mesej: 'Pemulihan nama +' + C.PULIH[id] + '.' } : gagal(h); }
    if (/^l-/.test(id)) { return buatLawan(p, x, id, R); }
    if (id === 'cuti') { r = k.rep || 0; kes.reputasi = Math.round(-r / 2); x.cuti = idx(p) + C.CUTI.bulan; x.putus = false; tamat(x, p, 0, 'Bercuti daripada jawatan'); h = simpan(x, kes, 'Bercuti kerana skandal'); return h.ok ? { ok: true, mesej: 'Anda bercuti selama ' + C.CUTI.bulan + ' bulan. Reputasi +' + kes.reputasi + ' dipulihkan.' } : gagal(h); }
    if (id === 'tahan') {
      var ya = R() * 100 < peluangTahan(p); x.putus = false; tamat(x, p, 0, ya ? 'Parti mengekalkan anda' : 'Parti menggantung anda'); h = simpan(x, {}, 'Bertahan selepas skandal'); if (!h.ok) { return gagal(h); } if (!ya) { ET().hukum('digantung', 'Skandal: ' + jenis(k.id).nama, 'Perlembagaan parti'); }
      return { ok: true, jaya: ya, mesej: ya ? '🛡️ Parti mengundi untuk mengekalkan anda.' : '⛔ Parti mengundi untuk menggantung anda. Semua jawatan parti hilang.' };
    }
    k.jawab = idx(p); kes.ap = -C.KOS[id];
    if (id === 'nafi') {
      k.nafi++; if (!k.benar && R() < C.PALSU.nafi) { tamat(x, p, null, 'Tuduhan terbukti palsu'); kes.reputasi = 1; m = '✅ Tuduhan terbukti palsu dan berita ditarik balik. Reputasi +1.'; }
      else if (k.benar) { x.hutang = Math.min(100, x.hutang + C.HUTANG.nafi); k.perlahan = idx(p); m = 'Berita reda buat sementara. Hutang kredibiliti +' + C.HUTANG.nafi + '.'; } else { k.bukti = Math.max(5, k.bukti - 10); m = 'Ramai masih ragu, tetapi berita mula reda. Bukti −10.'; }
    } else if (id === 'dedah') { kes.reputasi = C.DEDAH.reputasi; tamat(x, p, C.DEDAH.pulih, 'Didedahkan sendiri'); m = 'Anda mendedahkan semuanya. Skandal tamat. Reputasi ' + C.DEDAH.reputasi + '.'; }
    else if (id === 'alih') { k.alih = idx(p) + C.ALIH; m = 'Dasar baharu menarik perhatian. Bukti naik separuh selama ' + C.ALIH + ' bulan.'; }
    else { kes.reputasi = C.MAAF.reputasi; kes.kesetiaan = { akarUmbi: C.MAAF.akar }; k.bukti += C.MAAF.bukti; if (k.bukti <= 0) { tamat(x, p, C.DEDAH.pulih, 'Permohonan maaf diterima'); m = 'Permohonan maaf anda diterima dan skandal tamat.'; } else { m = 'Anda meminta maaf. Bukti ' + C.MAAF.bukti + ', Akar Umbi +' + C.MAAF.akar + '.'; } }
    if (x.kini) { x.kini.tahap = Math.max(x.kini.tahap, tahap(x.kini.bukti)); } h = simpan(x, kes, 'Skandal: ' + ({ nafi: 'nafi', dedah: 'dedah semuanya', alih: 'alih perhatian', maaf: 'minta maaf' })[id]); return h.ok ? { ok: true, mesej: m } : gagal(h);
  }
  function buatLawan(p, x, id, R) {
    var C = CONFIG.LAWAN, kes = {}, m, h, I = modul('MyPolitikIntegriti', 'integriti.js');
    if (id === 'l-sah') { x.lawan.tahap = 'semak'; x.lawan.siap = idx(p) + C.sah; kes.ap = -C.ap; m = 'Dokumen sedang disahkan. Siap dalam ' + C.sah + ' bulan.'; }
    else if (id === 'l-dedah') { kes.reputasi = C.rep; kes.ip = 10; x.lawan = null; m = '📣 Pendedahan anda disahkan media. Reputasi +' + C.rep + ', IP +10.'; }
    else if (id === 'l-kini') { if (R() < C.fitnah) { var s = Math.min(C.saman, Math.max(0, Number(p.myr) || 0)); kes.reputasi = C.repKalah; kes.myr = -s; m = '⚖️ Dokumen itu palsu dan anda disaman. Bayaran ' + rm(s) + ', Reputasi ' + C.repKalah + '.'; } else { kes.reputasi = C.repCepat; m = '📣 Dokumen itu benar. Reputasi +' + C.repCepat + '.'; } x.lawan = null; }
    else { x.lawan = null; m = 'Dokumen dibuang. Integriti +' + C.integriti + '.'; }
    if (!x.lawan) { x.lawanAkhir = idx(p); } h = simpan(x, kes, 'Maklumat tentang lawan'); if (!h.ok) { return gagal(h); } if (id === 'l-buang' && I) { I.ubahSkor(C.integriti, 'Menolak dokumen tanpa nama'); } return { ok: true, mesej: m };
  }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], x, k, R = rng(o), C = CONFIG, i, kes = {}, P = function (m) { ev.push({ jenis: 'skandal', mesej: m }); }; if (!p || p.tamat || (!p.skandal && !layak(p))) { return { peristiwa: ev }; } if (sekat(p)) { return { peristiwa: ev }; }
    x = ambil(p); k = x.kini; i = idx(p); if (x.cuti) { if (i > x.cuti) { x.cuti = 0; P('🚪 Cuti anda tamat dan anda kembali bertugas.'); } else { kes.ap = -Math.min(C.CUTI.ap, Number(p.ap) || 0); } }
    if (x.putus) { kes.reputasi = Math.round(-(k.rep || 0) / 2); x.putus = false; x.cuti = i + C.CUTI.bulan; tamat(x, p, 0, 'Bercuti daripada jawatan'); P('🚪 Anda tidak membuat keputusan. Parti mengarahkan anda bercuti selama ' + C.CUTI.bulan + ' bulan.'); }
    else if (k) {
      var n = C.NAIK[0] + R() * (C.NAIK[1] - C.NAIK[0]), t0 = k.tahap; if (k.alih > i || k.perlahan === i - 1 || k.perlahan === i) { n /= 2; } k.bukti = Math.min(k.benar ? 100 : C.PALSU.had, Math.round(k.bukti + n));
      if (!k.benar && i - k.mula >= C.PALSU.bulan) { tamat(x, p, null, 'Reda tanpa bukti'); P('🗞️ Skandal reda kerana tiada bukti ditemui.'); }
      else {
        var t1 = Math.max(t0, tahap(k.bukti)); k.tahap = t1;
        if (t1 > t0 && t1 === 1) { kes.reputasi = C.TAHAP[1].rep; P('📄 Dokumen kabur tentang anda bocor. Reputasi ' + C.TAHAP[1].rep + '.'); }
        else if (t1 > t0) { k.rep = kesanPenuh(x); kes.reputasi = k.rep; x.hutang = 0; x.putus = true; P('🎥 Bukti penuh keluar: ' + jenis(k.id).nama + '. Reputasi ' + k.rep + '. Buat keputusan bulan ini.'); }
      }
    } else {
      x.hutang = Math.max(0, x.hutang - C.HUTANG.susut); if (x.pulih) { x.pulih.n = Math.min(100, x.pulih.n + C.PULIH.sendiri); if (x.pulih.n >= 100) { x.pulih = null; kes.reputasi = C.PULIH.tamat; P('🌱 Nama anda pulih sepenuhnya. Reputasi +' + C.PULIH.tamat + '.'); } }
      if (layak(p) && !(p.pru && p.pru.aktif) && (!x.akhir || i - x.akhir >= C.PELUANG.jeda) && R() < C.PELUANG.asas + (SP() ? SP().risiko(p) : 0) * C.PELUANG.risiko) { var j = mula(p, x, R); x.pulih = null; kes.reputasi = (kes.reputasi || 0) + C.TAHAP[0].rep; P('🗞️ Khabar angin: ' + j.nama + '. Jawab awal di tab Tindakan.'); }
    }
    if (x.lawan) { if (x.lawan.tahap === 'semak' && i >= x.lawan.siap) { x.lawan.tahap = 'sah'; P('🔎 Dokumen tentang lawan anda disahkan benar.'); } else if (x.lawan.tahap === 'baharu' && i - x.lawan.mula >= 2) { x.lawan = null; x.lawanAkhir = i; } }
    else if (layak(p) && (!x.lawanAkhir || i - x.lawanAkhir >= C.LAWAN.jeda) && R() < C.LAWAN.peluang) { x.lawan = { id: LAWAN[Math.floor(R() * LAWAN.length)].id, tahap: 'baharu', mula: i }; P('📬 Anda menerima sampul tanpa nama tentang seorang lawan.'); }
    if (JSON.stringify(x) !== JSON.stringify(ambil(p)) || Object.keys(kes).length) { S().applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: { skandal: x } }); } return { peristiwa: ev };
  }
  function perlu(p) { var x = ambil(p); return !sekat(p) && !!(x.kini || x.putus); }
  function keadaan(p) {
    if (sekat(p)) { return null; } var x = ambil(p), k = x.kini; if (!k && !x.pulih && !x.lawan && x.cuti < idx(p) && !x.hutang) { return null; } var f = function (id) { return semak(p, id); }, sb = {}; ['nafi', 'dedah', 'alih', 'maaf', 'cuti', 'tahan', 'khidmat', 'temu', 'l-sah', 'l-dedah', 'l-kini', 'l-buang'].forEach(function (z) { sb[z] = f(z); });
    return { kini: k ? Object.assign({}, k, { j: jenis(k.id), t: k.tahap }) : null, putus: !!x.putus, hutang: x.hutang, kesanPenuh: kesanPenuh(x), pulih: x.pulih, lawan: x.lawan ? Object.assign({}, x.lawan, { nama: LAWAN.filter(function (z) { return z.id === x.lawan.id; })[0].nama, baki: x.lawan.siap ? Math.max(0, x.lawan.siap - idx(p)) : 0 }) : null, cuti: x.cuti >= idx(p) ? x.cuti - idx(p) + 1 : 0, tahan: peluangTahan(p), sebab: sb, log: x.log };
  }
  return { CONFIG: CONFIG, JENIS: JENIS, LAWAN: LAWAN, setRng: function (f) { rngLalai = f || null; }, ambil: ambil, layak: layak, semak: semak, buat: buat, peluangTahan: peluangTahan, prosesBulan: prosesBulan, perlu: perlu, keadaan: keadaan };
});
/* js/pencalonan.js */
;/* ==========================================================================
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
  /** Tiga kerusi yang belum ada calon. kolam: [{ jenis, nama, kod, negeri, negeriSama }] daripada peta. */
  function kosong(p, kolam) {
    var q = aktif(p), a = q && q.aktif; if (!a) { return []; } var tl = ditolak(a), r = S().rngBerbenih(String(p.id) + '|pc|' + p.tahun + '|' + p.bulan), ada = {}, out = [], sama = String(p.dun || '').toLowerCase(), par = String(p.bahagian || '').toLowerCase();
    var l = (kolam || []).filter(function (k) { return tl.indexOf(k.jenis) >= 0 && String(k.nama).toLowerCase() !== (k.jenis === 'DUN' ? sama : par) && (k.negeriSama || PR().bolehTanding(p.parti, k.negeri)); });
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
    tambah(a.kerusi.nama, a.candidateType, p.nama, true); if (a.kerusi2) { tambah(a.kerusi2.nama, a.candidateType2 || 'DUN', p.nama, true); } ['PARLIMEN', 'DUN'].forEach(function (j) { if (x.calon[j]) { tambah(j === 'DUN' ? p.dun : p.bahagian, j, x.calon[j], false); } });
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
/* js/pejabat-menteri.js */
;/* ==========================================================================
   Nusa Politik — js/pejabat-menteri.js   (v17.09, maklum balas baris 361 dan 370, mockup v17-gaji-pengerusi dipersetujui)
     A. Pusat khidmat rakyat: wakil rakyat dan Senator memilih bahagian gaji yang dibelanjakan (js/gaji.js membaca bezaKhidmat). Tukar sekali setahun.
     B. Pengerusi badan kerajaan (rekaan): Menteri, Timbalan Menteri, TPM, EXCO, MB / KM / Premier. Paling banyak dua, ikut bidang portfolio. PM tidak terlibat.
     C. Mesyuarat lembaga setiap 3 bulan: kawasan sendiri, kepentingan awam atau rakan. Prestasi badan rendah = digugurkan.
     D. Pegawai: Setiausaha Politik, Setiausaha Akhbar, Pegawai Khas. Gaji dibayar kerajaan.
     E. Konflik kepentingan naik setiap bulan bagi setiap jawatan; pada 60 pemain mesti memilih.
   Semua jawatan tamat apabila jawatan kerajaan tamat.
   State: p.pjm = { kh, khT, badan:[{ id, pres, i, m }], isu:{ id, k, i }|null, konflik, amaran, peg:{ setpol, akhbar, khas }, imej, idx }
   ANDAIAN: nama badan, elaun, had pegawai dan semua kesan ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPejabatMenteri = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function GJ() { return modul('MyPolitikGaji', 'gaji.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }

  var CONFIG = { MAKS: 2, STRES: 1, MESYUARAT: 3, LUPUT: 2, PRES: { mula: 60, luput: -8, tinggi: 75, rendah: 30, gugur: -2 }, KONFLIK: { sebulan: 2, ambang: 60, lepas: -30, isytihar: -15, integriti: 2, siasat: 0.3, sprm: 15, rep: -3, selepas: 35 }, HAD: { PERDANA_MENTERI: 3, MENTERI_PENUH: 3, TIMBALAN_PM: 3, MENTERI_BESAR: 3, TIMBALAN_MENTERI: 2, EXCO_NEGERI: 2 }, SKANDAL: 0.02, SKANDAL_REP: -2 };
  var KHIDMAT = { jimat: { ikon: '🪙', nama: 'Jimat', beza: -0.2, akar: -1 }, biasa: { ikon: '⚖️', nama: 'Biasa', beza: 0, akar: 0 }, aktif: { ikon: '🌟', nama: 'Aktif', beza: 0.15, akar: 1 } };
  var BADAN = {
    tani: { ikon: '🌾', nama: 'Lembaga Tani Nusa', elaun: 3000, akar: 1, ket: 'Akar Umbi +1 sebulan' }, bandar: { ikon: '🏗️', nama: 'Perbadanan Bandar Nusa', elaun: 5000, sprm: 1, ket: 'Risiko SPRM +1 sebulan' },
    biasiswa: { ikon: '🎓', nama: 'Yayasan Biasiswa Nusa', elaun: 1500, rep: 6, ket: 'Reputasi +1 setiap 6 bulan' }, labur: { ikon: '💹', nama: 'Perbadanan Pelaburan Nusa', elaun: 6000, sprm: 2, ket: 'Risiko SPRM +2 sebulan' },
    sihat: { ikon: '🏥', nama: 'Yayasan Kesihatan Nusa', elaun: 2000, rep: 6, ket: 'Reputasi +1 setiap 6 bulan' }, desa: { ikon: '🏡', nama: 'Lembaga Kemajuan Desa Nusa', elaun: 2500, akar: 1, ket: 'Akar Umbi +1 sebulan' }
  };
  var BIDANG = { ekonomi: ['tani', 'labur', 'desa'], infra: ['bandar', 'desa', 'tani'], pendidikan: ['biasiswa', 'tani', 'bandar'], kesihatan: ['sihat', 'biasiswa', 'desa'] };
  var ISU = [
    { t: 'Peruntukan baharu mahu disalurkan. Di mana?', a: 'Di kawasan anda', b: 'Di kawasan yang paling memerlukan', c: 'Di kawasan rakan gabungan' },
    { t: 'Kontrak penyelenggaraan mahu diberikan. Kepada siapa?', a: 'Kontraktor dari kawasan anda', b: 'Tender terbuka', c: 'Syarikat yang dicadangkan rakan' },
    { t: 'Badan ini perlu pengurus besar baharu. Siapa?', a: 'Penyokong setia anda', b: 'Calon paling layak', c: 'Calon rakan gabungan' },
    { t: 'Keuntungan tahun ini lebih tinggi. Untuk apa?', a: 'Program di kawasan anda', b: 'Turunkan yuran untuk semua', c: 'Program bersama rakan' }
  ];
  var PILIH = { a: { ikon: '🗳️', akar: 4, integ: -2, pres: -6, ket: ['Akar Umbi +4', 'Integriti −2'] }, b: { ikon: '📊', integ: 2, rep: 1, pres: 6, ket: ['Integriti +2', 'Reputasi +1'] }, c: { ikon: '🤝', hub: 4, integ: -1, pres: -3, ket: ['Hubungan Kerajaan +4', 'Integriti −1'] } };
  var PEGAWAI = { setpol: { ikon: '🤝', nama: 'Setiausaha Politik', ket: 'AP +1 sebulan' }, akhbar: { ikon: '📰', nama: 'Setiausaha Akhbar', ket: 'Berita buruk −25%' }, khas: { ikon: '🗂️', nama: 'Pegawai Khas', ket: 'Stres −2 sebulan' } };

  function kab(p) { return KB().getKabinet(p); }
  /** Jawatan kerajaan yang layak ('' jika tiada). v17.13: PM boleh melantik pegawai, tetapi bukan pengerusi badan. */
  function peranan(p) { var k = p && !p.tamat ? kab(p) : null; return k && k.hasGovernmentRole && CONFIG.HAD[k.roleLevel] ? k.roleLevel : ''; }
  function wakilRakyat(p) { if (!p || p.tamat) { return false; } var P = PR(), x = p.senat && p.senat.aktif; return !!(P && P.pegang && (P.pegang(p, 'MP') || P.pegang(p, 'ADUN')) || (x && x.sumber !== 'sbn' && !x.jawatan)); }
  function ambil(p) { var x = p && p.pjm && typeof p.pjm === 'object' ? salin(p.pjm) : {}; return { kh: KHIDMAT[x.kh] ? x.kh : 'biasa', khT: x.khT || 0, badan: (x.badan || []).filter(function (b) { return b && BADAN[b.id]; }), isu: x.isu && BADAN[x.isu.id] ? x.isu : null, konflik: clamp(Number(x.konflik) || 0, 0, 100), amaran: !!x.amaran, peg: Object.assign({}, x.peg), imej: x.imej, idx: x.idx || 0 }; }
  function simpan(x, kes, nama, main, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ pjm: x }, patch || {}), log: nama ? { tindakan: 'pejabat_menteri', nama: nama, peringkat: 'ahli' } : undefined }); }
  function integ(n, s) { var I = n ? modul('MyPolitikIntegriti', 'integriti.js') : null; if (I && I.ubahSkor) { I.ubahSkor(n, s); } }
  function sprm(n, s) { var P = n ? modul('MyPolitikSPRM', 'sprm.js') : null; if (P && P.tambah) { P.tambah(n, 'konflik', s); } }
  function stres(n) { var T = n ? modul('MyPolitikStres', 'stress.js') : null; if (T && T.laras) { T.laras({ stress: n }); } }
  function hubPatch(p, n) { if (!n) { return {}; } var q = salin(PR().getPRU(p)); q.hubunganGabungan = clamp((Number(q.hubunganGabungan) || 50) + n, 0, 100); return { pru: q }; }

  /* ---------- A. pusat khidmat ---------- */
  function bezaKhidmat(p) { var k = p && p.pjm && KHIDMAT[p.pjm.kh]; return k ? k.beza : 0; }
  function semakKhidmat(p) { return !wakilRakyat(p) ? 'Hanya untuk wakil rakyat.' : ambil(p).khT === parseInt(p.tahun, 10) ? 'Boleh ditukar sekali setahun.' : ''; }
  function setKhidmat(id) { var p = S().loadPlayer(), x = ambil(p), e = semakKhidmat(p); if (e) { return gagal(e); } if (!KHIDMAT[id] || id === x.kh) { return gagal('Pilihan tidak sah.'); } x.kh = id; x.khT = parseInt(p.tahun, 10); var h = simpan(x, {}, 'Pusat khidmat: ' + KHIDMAT[id].nama); return h.ok ? { ok: true, mesej: 'Belanja pusat khidmat ditukar.' } : gagal(h); }

  /* ---------- B. pengerusi ---------- */
  function bidang(p) { var n = String(kab(p).portfolioName || ''); return /pendidikan|pengajian|belia|sukan|sains|teknologi|digital|agama/i.test(n) ? 'pendidikan' : /kesihatan|kebajikan|wanita|keluarga|perpaduan/i.test(n) ? 'kesihatan' : /tani|ekonomi|kewangan|pelaburan|perdagangan|perindustrian|usahawan|komoditi|pelancongan/i.test(n) ? 'ekonomi' : 'infra'; }
  function bolehBadan(p) { var r = peranan(p); return !!r && r !== 'PERDANA_MENTERI'; }
  function tawaran(p) { return bolehBadan(p) ? BIDANG[bidang(p)].slice() : []; }
  function semakBadan(p, id) { var x = ambil(p); return peranan(p) === 'PERDANA_MENTERI' ? 'Perdana Menteri tidak memegang jawatan ini.' : !peranan(p) ? 'Perlu jawatan kerajaan.' : x.badan.some(function (b) { return b.id === id; }) ? 'Anda sudah memegangnya.' : tawaran(p).indexOf(id) < 0 ? 'Tidak ditawarkan untuk portfolio anda.' : x.badan.length >= CONFIG.MAKS ? 'Paling banyak dua jawatan pengerusi.' : ''; }
  function terima(id) { var p = S().loadPlayer(), e = semakBadan(p, id), x = ambil(p); if (e) { return gagal(e); } x.badan.push({ id: id, pres: CONFIG.PRES.mula, i: idx(p), m: idx(p) }); var h = simpan(x, {}, 'Dilantik Pengerusi ' + BADAN[id].nama); return h.ok ? { ok: true, mesej: 'Anda kini Pengerusi ' + BADAN[id].nama + '.' } : gagal(h); }
  function lepas(id) { var p = S().loadPlayer(), x = ambil(p), n = x.badan.length; x.badan = x.badan.filter(function (b) { return b.id !== id; }); if (x.badan.length === n) { return gagal('Pilihan tidak sah.'); } x.konflik = clamp(x.konflik + CONFIG.KONFLIK.lepas, 0, 100); x.amaran = false; if (x.isu && x.isu.id === id) { x.isu = null; } var h = simpan(x, {}, 'Melepaskan jawatan Pengerusi ' + BADAN[id].nama); return h.ok ? { ok: true, mesej: 'Anda bukan lagi Pengerusi ' + BADAN[id].nama + '.' } : gagal(h); }
  /** Elaun pengerusi sebulan: { kasar, cukai, bersih }. */
  function elaun(p) {
    var n = peranan(p) ? ambil(p).badan.reduce(function (a, b) { return a + BADAN[b.id].elaun; }, 0) : 0; if (!n) { return { kasar: 0, cukai: 0, bersih: 0 }; }
    var G = GJ(), k = KB().gajiJawatan(p, peranan(p)).kasar, c = G ? G.cukai(n, G.wakil(p).kasar + k) : 0; return { kasar: n, cukai: c, bersih: n - c };
  }

  /* ---------- C. mesyuarat ---------- */
  function jawabMesyuarat(kod) {
    var p = S().loadPlayer(), x = ambil(p), q = x.isu, C = PILIH[kod]; if (!q || !C || !peranan(p)) { return gagal('Tiada mesyuarat.'); } var kes = {}, b = x.badan.filter(function (z) { return z.id === q.id; })[0]; if (!b) { return gagal('Tiada mesyuarat.'); }
    if (C.akar) { kes.kesetiaan = { akarUmbi: C.akar }; } if (C.rep) { kes.reputasi = C.rep; } b.pres = clamp(b.pres + C.pres, 0, 100); x.isu = null; var h = simpan(x, kes, 'Keputusan lembaga: ' + BADAN[q.id].nama, false, hubPatch(p, C.hub)); if (!h.ok) { return gagal(h); } integ(C.integ, 'Keputusan lembaga pengarah'); return { ok: true, mesej: 'Keputusan lembaga direkodkan. Prestasi badan kini ' + b.pres + '%.' };
  }

  /* ---------- D. pegawai ---------- */
  function had(p) { return CONFIG.HAD[peranan(p)] || 0; }
  function semakPegawai(p, kod) { var x = ambil(p); return !peranan(p) ? 'Perlu jawatan kerajaan.' : x.peg[kod] ? 'Sudah dilantik.' : Object.keys(x.peg).length >= had(p) ? 'Had pegawai sudah penuh.' : ''; }
  function lantik(kod, o) { var p = S().loadPlayer(), e = !PEGAWAI[kod] ? 'Pilihan tidak sah.' : semakPegawai(p, kod); if (e) { return gagal(e); } var x = ambil(p), d = modul('MyPolitikData', 'data.js'), r = (o && o.rng) || Math.random; x.peg[kod] = { nama: d && d.janaNama ? d.janaNama(r, r() < 0.5 ? 'L' : 'P', null, { polos: true, umur: 34, tahun: parseInt(p.tahun, 10) }) : 'Pegawai', i: idx(p) }; if (kod === 'akhbar') { x.imej = p.media ? Number(p.media.persepsi) || 0 : 0; } var h = simpan(x, {}, 'Melantik ' + PEGAWAI[kod].nama); return h.ok ? { ok: true, mesej: x.peg[kod].nama + ' kini ' + PEGAWAI[kod].nama + ' anda.' } : gagal(h); }
  function tamatPegawai(kod) { var x = ambil(S().loadPlayer()); if (!x.peg[kod]) { return gagal('Pilihan tidak sah.'); } var n = x.peg[kod].nama; delete x.peg[kod]; var h = simpan(x, {}, 'Menamatkan ' + PEGAWAI[kod].nama); return h.ok ? { ok: true, mesej: n + ' tamat berkhidmat.' } : gagal(h); }
  /** AP tambahan bulan depan (pratonton bulan, js/app.js). */
  function apBulan(p) { return peranan(p) && ambil(p).peg.setpol ? 1 : 0; }

  /* ---------- E. konflik ---------- */
  function jawabKonflik(kod, o) {
    var p = S().loadPlayer(), x = ambil(p), C = CONFIG.KONFLIK, m; if (!x.amaran) { return gagal('Tiada amaran.'); } var kes = {};
    if (kod === 'isytihar') { if ((Number(p.ap) || 0) < 1) { return gagal('AP tidak mencukupi.'); } kes.ap = -1; x.konflik = clamp(x.konflik + C.isytihar, 0, 100); m = 'Anda mengisytiharkan kepentingan. Integriti +' + C.integriti + '.'; }
    else if (kod === 'abai') { var kena = ((o && o.rng) || Math.random)() < C.siasat; x.konflik = C.selepas; if (kena) { kes.reputasi = C.rep; } m = kena ? 'SPRM membuka siasatan tentang jawatan anda. Reputasi ' + C.rep + '.' : 'Tiada tindakan diambil kali ini.'; } else { return gagal('Pilihan tidak sah.'); }
    x.amaran = false; var h = simpan(x, kes, kod === 'isytihar' ? 'Isytihar kepentingan' : 'Mengabaikan konflik kepentingan', !!kes.ap); if (!h.ok) { return gagal(h); } if (kod === 'isytihar') { integ(C.integriti, 'Isytihar kepentingan'); } else if (kena) { sprm(C.sprm, 'konflik kepentingan jawatan pengerusi'); } return { ok: true, kena: !!kena, mesej: m };
  }

  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.pjm) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat || !p.pjm) { return { peristiwa: ev }; } var i = idx(p), x = ambil(p); if (x.idx === i) { return { peristiwa: ev }; } x.idx = i;
    var r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|pjm|' + i), kes = {}, akar = 0, rep = 0, st = 0, sp = 0, patch = {}, role = peranan(p), log; function kata(m, u) { ev.push({ jenis: u ? 'pejabat_menteri' : 'kabinet', mesej: m }); }
    if (wakilRakyat(p)) { akar += KHIDMAT[x.kh].akar; } else { x.kh = 'biasa'; }
    if (!role) { if (x.badan.length || Object.keys(x.peg).length) { kata('🏢 Jawatan pengerusi dan pegawai anda tamat bersama jawatan kerajaan.'); } x.badan = []; x.peg = {}; x.isu = null; x.konflik = 0; x.amaran = false; }
    else {
      if (!bolehBadan(p) && x.badan.length) { x.badan = []; x.isu = null; x.konflik = 0; x.amaran = false; kata('🏢 Anda melepaskan jawatan pengerusi kerana kini Perdana Menteri.'); }
      while (Object.keys(x.peg).length > had(p)) { delete x.peg[Object.keys(x.peg).pop()]; }
      var e = elaun(p); if (e.bersih) { kes.myr = e.bersih; log = 'Elaun pengerusi'; }
      if (x.isu && i - x.isu.i >= CONFIG.LUPUT) { x.badan.forEach(function (b) { if (b.id === x.isu.id) { b.pres = clamp(b.pres + CONFIG.PRES.luput, 0, 100); } }); kata('🏢 Mesyuarat ' + BADAN[x.isu.id].nama + ' ditangguhkan kerana anda tidak membuat keputusan. Prestasi ' + CONFIG.PRES.luput + '.'); x.isu = null; }
      x.badan = x.badan.filter(function (b) {
        var B = BADAN[b.id]; st += CONFIG.STRES; sp += B.sprm || 0; akar += B.akar || 0; if (B.rep && i > b.i && (i - b.i) % B.rep === 0) { rep += 1; } x.konflik = clamp(x.konflik + CONFIG.KONFLIK.sebulan, 0, 100);
        if (b.pres < CONFIG.PRES.rendah) { rep += CONFIG.PRES.gugur; kata('🏢 Anda digugurkan sebagai Pengerusi ' + B.nama + ' kerana prestasi lemah. Reputasi ' + CONFIG.PRES.gugur + '.'); if (x.isu && x.isu.id === b.id) { x.isu = null; } return false; } return true;
      });
      if (!x.isu) { var w = x.badan.filter(function (b) { return i - b.m >= CONFIG.MESYUARAT; }).sort(function (a, b) { return a.m - b.m; })[0]; if (w) { w.m = i; x.isu = { id: w.id, k: Math.floor(r() * ISU.length) % ISU.length, i: i }; kata('📋 ' + BADAN[w.id].nama + ' perlukan keputusan anda. Jawab di Tindakan › Kerajaan.', true); } }
      if (x.badan.length && x.konflik >= CONFIG.KONFLIK.ambang && !x.amaran) { x.amaran = true; kata('⚠️ Media mempersoalkan jawatan pengerusi anda. Jawab di Tindakan › Kerajaan.', true); }
      if (x.peg.setpol) { kes.ap = 1; } if (x.peg.khas) { st -= 2; }
      if (x.peg.akhbar && p.media && typeof p.media === 'object') { var m = salin(p.media), kini = Number(m.persepsi) || 0, naik = typeof x.imej === 'number' ? kini - x.imej : 0; if (naik > 0) { var pl = Math.max(1, Math.round(naik * 0.25)); m.persepsi = clamp(kini - pl, 0, 100); patch.media = m; kini = m.persepsi; } x.imej = kini; }
      var kp = Object.keys(x.peg); if (kp.length && r() < CONFIG.SKANDAL) { var kk = kp[Math.floor(r() * kp.length)]; rep += CONFIG.SKANDAL_REP; kata('📰 ' + x.peg[kk].nama + ', ' + PEGAWAI[kk].nama + ' anda, menyalahgunakan nama anda dan dipecat. Reputasi ' + CONFIG.SKANDAL_REP + '.'); delete x.peg[kk]; if (kk === 'setpol') { delete kes.ap; } }
    }
    if (akar) { kes.kesetiaan = { akarUmbi: akar }; } if (rep) { kes.reputasi = rep; }
    S().applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: Object.assign({ pjm: x }, patch), log: log ? { tindakan: 'pejabat_menteri', nama: log, peringkat: 'bulan' } : undefined }); sprm(sp, 'jawatan pengerusi badan kerajaan'); stres(st); return { peristiwa: ev };
  }
  /** Slip gaji: [{ nama, n }] dan jumlah bersih. null jika tiada gaji awam. */
  function slip(p) {
    var G = GJ(), role = kab(p).hasGovernmentRole ? kab(p).roleLevel : '', w = G.wakil(p), sn = p.senat && p.senat.aktif && p.senat.aktif.sumber !== 'sbn' && !p.senat.aktif.jawatan ? G.senator(p) : null, k = role ? KB().gajiJawatan(p, role) : null, e = elaun(p), l = [], c = { caruman: 0, khidmat: 0, cukai: 0 };
    [w, sn, k, e].forEach(function (z) { if (z) { c.caruman += z.caruman || 0; c.khidmat += z.khidmat || 0; c.cukai += z.cukai || 0; } }); if (w.mp) { l.push({ nama: 'Gaji Ahli Parlimen', n: w.mp }); } if (w.adun) { l.push({ nama: 'Gaji ADUN', n: w.adun }); } if (sn) { l.push({ nama: 'Gaji Senator', n: sn.kasar }); } if (k) { l.push({ nama: 'Gaji jawatan kerajaan', n: k.kasar }); } if (e.kasar) { l.push({ nama: 'Elaun pengerusi', n: e.kasar }); }
    if (!l.length) { return null; } if (c.caruman) { l.push({ nama: 'Caruman gaji kepada parti', n: -c.caruman }); } if (c.khidmat) { l.push({ nama: 'Kos pusat khidmat rakyat', n: -c.khidmat }); } if (c.cukai) { l.push({ nama: 'Cukai pendapatan', n: -c.cukai }); } return { l: l, bersih: l.reduce(function (a, z) { return a + z.n; }, 0) };
  }
  return { CONFIG: CONFIG, KHIDMAT: KHIDMAT, BADAN: BADAN, ISU: ISU, PILIH: PILIH, PEGAWAI: PEGAWAI, peranan: peranan, bolehBadan: bolehBadan, wakilRakyat: wakilRakyat, ambil: ambil, bezaKhidmat: bezaKhidmat, semakKhidmat: semakKhidmat, setKhidmat: setKhidmat, tawaran: tawaran, semakBadan: semakBadan, terima: terima, lepas: lepas, elaun: elaun, jawabMesyuarat: jawabMesyuarat, had: had, semakPegawai: semakPegawai, lantik: lantik, tamatPegawai: tamatPegawai, apBulan: apBulan, jawabKonflik: jawabKonflik, slip: slip, prosesBulan: prosesBulan };
});
/* js/pembubaran.js */
;/* ==========================================================================
   Nusa Politik — js/pembubaran.js   (v16.75, maklum balas baris 214, mockup v16-pembubaran dipersetujui)
   Pulangkan mandat kepada rakyat sebelum tamat penggal.
     1. Siapa: PM (Parlimen) dan MB / KM / Premier (DUN) memberi nasihat terus; Presiden dan Timbalan Presiden parti kerajaan memohon kepada PM;
        Presiden parti pembangkang atau Ketua Pembangkang mendesak melalui kempen.
     2. Had: bukan dalam 12 bulan pertama penggal, sekali setahun, tiada pilihan raya, darurat atau permohonan lain.
     3. Istana (atau Yang di-Pertua Negeri / Sultan bagi negeri) memutuskan pada bulan berikutnya. Tiada tokoh diraja dipaparkan.
     4. PM boleh meminta negeri sekutu mengadakan PRN serentak: kos kempen −20%.
     5. Selepas pilihan raya, pemohon berkongsi pujian atau kesalahan.
   State: p.pembubaran = { cuba, hub, mohon:{ jenis:'pru'|'prn', cara, idx, fasa:'istana'|'tarikh' }, nilai:{ jenis, cara, kerusi, idx }, akhir:{ hasil, tahun, bulan } }
   ANDAIAN: semua peluang dan kesan ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPembubaran = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PM() { return modul('MyPolitikPM', 'pm.js'); }
  function PPM() { return modul('MyPolitikPejabatPM', 'pejabat-pm.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(o) { return (o && o.rng) || Math.random; }
  function pct(r, n) { return r() * 100 < n; }

  var CONFIG = {
    BULAN: 12, JEDA: 12, AP: 2, MAJORITI: 112,
    HUJAH: {
      popular: { ikon: '📈', nama: 'Populariti sedang tinggi', asas: 45, syarat: 60 },
      mandat: { ikon: '⚖️', nama: 'Kerajaan tiada mandat kukuh', asas: 30, syarat: 127 },
      rakan: { ikon: '🔥', nama: 'Rakan gabungan mengugut keluar', asas: 35, syarat: 45 }
    }, SESUAI: 15, TAK_SESUAI: -15, TOLAK_HUB: -10,
    DESAK: { asas: 15, lemah: 10, tidakPopular: 10, reputasi: 1 },
    ISTANA: { asas: 85, baharu: -25, bulanBaharu: 24, krisis: -20, majoriti: -45, min: 10, maks: 95, reputasi: -3 },
    SERENTAK: { diskaun: 0.2 },
    HASIL: { besar: { reputasi: 5, gabungan: 10 }, kecil: { tekanan: 10, hub: -5 }, kalah: { reputasi: -8 } }
  };

  function ambil(p) { var x = p && p.pembubaran && typeof p.pembubaran === 'object' ? salin(p.pembubaran) : {}; x.hub = x.hub === undefined ? 50 : clamp(Number(x.hub) || 0, 0, 100); return x; }
  function simpan(x, kes, nama, patch, main) {
    return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ pembubaran: x }, patch || {}), log: nama ? { tindakan: 'pembubaran', nama: nama, peringkat: 'pusat' } : undefined });
  }
  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : {}; }
  function kerusi(p) { var k = p && p.kerusiNasional; return k ? { n: (Number(k.parti) || 0) + (Number(k.rakan) || 0), kerajaan: !!k.kerajaan } : null; }
  function timbalan(p) { return (p.jawatanList || []).some(function (j) { return j && j.kod === 'timbalan_presiden'; }); }

  /** Laluan yang terbuka kepada pemain: 'pm' | 'mb' | 'mohon' | 'desak' (kosong = tiada). */
  function laluan(p) {
    var o = [], k = kab(p), P = PR(); if (!p || p.tamat || !P) { return o; } var pres = P.adalahPresiden(p), kr = kerusi(p), bebas = P.dipecat(p);
    if (k.hasGovernmentRole && k.roleLevel === 'PERDANA_MENTERI') { return ['pm']; }
    if (k.hasGovernmentRole && k.roleLevel === 'MENTERI_BESAR') { o.push('mb'); }
    if (!bebas && kr && kr.kerajaan && (pres || timbalan(p))) { o.push('mohon'); }
    if (kr && !kr.kerajaan && (!bebas && pres || p.pembangkang && p.pembangkang.kp)) { o.push('desak'); }
    return o;
  }
  /** Bulan sejak mandat semasa bermula. */
  function mandat(p, jenis) {
    var pr = PR().getPRU(p), l = (pr.riwayat || []).filter(function (x) { return x && (jenis === 'prn' || x.jenis !== 'PRN'); }).pop(); return Math.max(0, idx(p) - (l ? l.tahun * 12 + l.bulan : Number(pr.mulaIdx) || 0));
  }
  function sebab(p, cara) {
    if (laluan(p).indexOf(cara) < 0) { return 'Jawatan anda tidak membenarkan tindakan ini.'; }
    var pr = PR().getPRU(p), x = ambil(p), jenis = cara === 'mb' ? 'prn' : 'pru', M = PM(); if (pr.aktif) { return 'Pilihan raya sedang berjalan.'; }
    if (pr.nasional && !pr.nasional.selesai) { return 'Selesaikan pembentukan kerajaan dahulu.'; } if (x.mohon) { return 'Permohonan sedang dipertimbangkan.'; }
    if (M && M.daruratAktif && M.daruratAktif(p)) { return 'Parlimen tidak boleh dibubarkan semasa darurat.'; } if (mandat(p, jenis) < CONFIG.BULAN) { return 'Tunggu 12 bulan selepas pilihan raya.'; }
    if (x.cuba && idx(p) - x.cuba < CONFIG.JEDA) { return 'Sekali setahun sahaja.'; } return '';
  }

  function popular(p) { var k = kab(p); return k.hasGovernmentRole && k.popularitiNasional !== undefined ? Math.round(Number(k.popularitiNasional) || 0) : Math.round(PP(p)); }
  function PP(p) { var M = modul('MyPolitikPopulariti', 'populariti.js'); return M && M.getPP ? Number(M.getPP(p).nilai) || 50 : Number(p.reputasi) || 50; }
  function dana(p) { var K = modul('MyPolitikKewanganParti', 'kewangan-parti.js'), k = null; try { k = K && K.keadaan(p); } catch (e) { k = null; } return clamp(Math.round(k ? k.dana / Math.max(1, k.calon.kos * 6) * 100 : (Number(p.myr) || 0) / 1000), 0, 100); }
  /** Kesediaan sebelum keputusan. Anggaran: 20 simulasi enjin pilihan raya sebenar, julat tengah 60%. */
  function sedia(p) {
    var kr = kerusi(p), P = PR(), l = [], r = S().rngBerbenih(String(p.id) + '|bubar|' + idx(p)); if (kr && P.janaNasional) { try { for (var i = 0; i < 20; i++) { var q = P.janaNasional(p, P.getPRU(p), null, { rng: r }, true); l.push(q.parti + q.rakan); } l.sort(function (a, b) { return a - b; }); } catch (e) { l = []; } }
    return { popular: popular(p), dana: dana(p), jentera: clamp(55 + Math.round((Number(p.kesetiaan && p.kesetiaan.akarUmbi) || 50) * 0.35), 40, 85), kerusi: kr ? kr.n : null, dari: l.length ? l[4] : null, hingga: l.length ? l[15] : null };
  }
  function sesuai(p, id) { var H = CONFIG.HUJAH[id], kr = kerusi(p); return id === 'popular' ? popular(p) >= H.syarat : id === 'mandat' ? !!kr && kr.n < H.syarat : (Number(PR().getPRU(p).hubunganGabungan) || 50) < H.syarat; }
  function peluangHujah(p, id) { return clamp(CONFIG.HUJAH[id].asas + (sesuai(p, id) ? CONFIG.SESUAI : CONFIG.TAK_SESUAI) + Math.round((ambil(p).hub - 50) / 5), 5, 90); }
  function peluangDesak(p) { var D = CONFIG.DESAK, lawan = 222 - kerusi(p).n; return D.asas + (lawan < 127 ? D.lemah : 0) + (PP(p) >= 55 ? D.tidakPopular : 0); }
  function peluangIstana(p, jenis, cara) {
    var I = CONFIG.ISTANA, n = I.asas, kr = kerusi(p), a = p.krisisNegara && p.krisisNegara.aktif, M = PPM(); if (mandat(p, jenis) < I.bulanBaharu) { n += I.baharu; } if (a && a.fasa !== 'amaran') { n += I.krisis; }
    if (jenis === 'pru' && kr && (kr.kerajaan ? kr.n : 222 - kr.n) < CONFIG.MAJORITI) { n += I.majoriti; } if (cara === 'pm' && p.ppm && M) { n += Math.min(0, Math.round((M.getPPM(p).istana.hub - 60) / 2)); }
    return clamp(n, I.min, I.maks);
  }
  /** Negeri bagi PRN serentak: [{ negeri, jawapan:'setuju'|'tolak'|'asing' }]. */
  function negeri(p) {
    var M = PPM(); if (!M || !M.kerajaanNegeri) { return []; } return M.CONFIG.NEGERI.map(function (n) { return { negeri: n, jawapan: /^(Sabah|Sarawak)$/.test(n) ? 'asing' : M.kerajaanNegeri(p, n) === 'sekutu' ? 'setuju' : 'tolak' }; });
  }

  function mula(p, x, cara, kes, nama, ok, lain) {
    x.cuba = idx(p); if (ok) { x.mohon = { jenis: cara === 'mb' ? 'prn' : 'pru', cara: cara, idx: idx(p), fasa: 'istana' }; }
    var h = simpan(x, kes, nama, lain, true); return h && h.ok ? null : { ok: false, ralat: h && h.ralat || 'Gagal menyimpan.' };
  }
  /** PM atau ketua kerajaan negeri: nasihat terus kepada Istana. */
  function nasihat() {
    var p = S().loadPlayer(), cara = laluan(p)[0] === 'pm' ? 'pm' : 'mb', e = sebab(p, cara); if (e) { return { ok: false, ralat: e }; }
    return mula(p, ambil(p), cara, {}, cara === 'pm' ? 'Nasihat pembubaran Parlimen dihantar' : 'Nasihat pembubaran DUN dihantar', true) || { ok: true, mesej: 'Nasihat dihantar. Keputusan pada bulan hadapan.' };
  }
  function mohon(id, o) {
    var p = S().loadPlayer(), e = sebab(p, 'mohon'); if (e) { return { ok: false, ralat: e }; } if (!CONFIG.HUJAH[id]) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if ((Number(p.ap) || 0) < CONFIG.AP) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var x = ambil(p), ya = pct(rng(o), peluangHujah(p, id)); if (!ya) { x.hub = clamp(x.hub + CONFIG.TOLAK_HUB, 0, 100); }
    return mula(p, x, 'mohon', { ap: -CONFIG.AP }, ya ? 'PM bersetuju membubarkan Parlimen' : 'PM menolak permohonan pembubaran', ya) || { ok: true, jaya: ya, mesej: ya ? 'PM bersetuju. Keputusan Istana pada bulan hadapan.' : 'PM menolak permohonan anda.' };
  }
  function desak(o) {
    var p = S().loadPlayer(), e = sebab(p, 'desak'); if (e) { return { ok: false, ralat: e }; } if ((Number(p.ap) || 0) < CONFIG.AP) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var ya = pct(rng(o), peluangDesak(p)); return mula(p, ambil(p), 'desak', { ap: -CONFIG.AP, reputasi: CONFIG.DESAK.reputasi }, ya ? 'Kerajaan tunduk kepada desakan pembubaran' : 'Kempen desak pembubaran Parlimen', ya) || { ok: true, jaya: ya, mesej: ya ? 'Kerajaan tunduk. Keputusan Istana pada bulan hadapan.' : 'Kerajaan enggan. Kempen anda mendapat perhatian.' };
  }

  function mulaPilihanRaya(p, m, o, serentak) {
    var P = PR(), x = ambil(p), kr = kerusi(p), pr = P.getPRU(p); delete x.mohon; x.nilai = { jenis: m.jenis, cara: m.cara, kerusi: kr ? kr.n : null, idx: idx(p) };
    if (m.jenis === 'pru' && pr.jenisPBB === 'PRN') { pr.jenisPBB = 'PRU'; } var h = simpan(x, {}, '', { pru: pr }); if (!h || !h.ok) { return { ok: false, ralat: h && h.ralat }; }
    var r = P.isytihar(m.jenis === 'prn' ? 'prn' : m.cara === 'pm' ? 'pm' : 'mandat', o); if (!r || !r.ok) { return { ok: false, ralat: 'Gagal membubarkan Parlimen.' }; }
    if (serentak && serentak.length) { var q = S().loadPlayer(), pq = P.getPRU(q); if (pq.aktif) { pq.aktif.serentak = serentak.slice(); S().applyEffects({}, { kiraTindakan: false, patch: { pru: pq } }); } }
    return { ok: true, jaya: true, peristiwa: r.peristiwa, mesej: m.jenis === 'prn' ? 'DUN dibubarkan. Pilihan raya negeri bermula.' : 'Parlimen dibubarkan. Pilihan raya umum bermula.' };
  }
  /** Selepas perkenan: ketua kerajaan mengumumkan tarikh (dan negeri sekutu yang serentak). */
  function umum(senarai, o) {
    var p = S().loadPlayer(), m = ambil(p).mohon; if (!m || m.fasa !== 'tarikh') { return { ok: false, ralat: 'Tiada perkenan pembubaran.' }; }
    var boleh = m.jenis === 'pru' ? negeri(p).filter(function (z) { return z.jawapan === 'setuju'; }).map(function (z) { return z.negeri; }) : []; return mulaPilihanRaya(p, m, o, boleh.filter(function (n) { return (senarai || []).indexOf(n) >= 0; }));
  }

  function nilaiHasil(p, x, ev) {
    var n = x.nilai, P = PR(), pr = P.getPRU(p), kr = kerusi(p), H = CONFIG.HASIL, hasil = ''; if (pr.aktif || pr.nasional && !pr.nasional.selesai || pr.wakilBuka === p.tahun + '-' + p.bulan) { return false; }
    if (idx(p) - n.idx < 1) { return false; } var kes = {}, patch = {};
    if (n.jenis === 'prn') { var kn = P.kerajaanSemasa ? P.kerajaanSemasa(p, 'ADUN') : null; if (kn === null) { delete x.nilai; return true; } hasil = kn ? 'besar' : 'kalah'; }
    else { if (!kr) { delete x.nilai; return true; } hasil = !kr.kerajaan ? 'kalah' : n.cara === 'desak' || kr.n >= n.kerusi ? 'besar' : 'kecil'; if (n.cara === 'desak' && hasil === 'kalah') { delete x.nilai; return true; } }
    if (hasil === 'besar') { kes.reputasi = H.besar.reputasi; pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + H.besar.gabungan, 0, 100); patch.pru = pr; if (n.cara === 'mohon') { x.hub = clamp(x.hub + 10, 0, 100); } }
    else if (hasil === 'kalah') { kes.reputasi = H.kalah.reputasi; } else if (n.cara === 'mohon') { x.hub = clamp(x.hub + H.kecil.hub, 0, 100); }
    delete x.nilai; x.akhir = { hasil: hasil, jenis: n.jenis, dahulu: n.kerusi, kini: kr ? kr.n : null, tahun: p.tahun, bulan: p.bulan }; simpan(x, kes, hasil === 'besar' ? 'Mandat rakyat diperkukuh' : hasil === 'kecil' ? 'Mandat rakyat mengecil' : 'Pembubaran awal memakan diri', patch);
    if (hasil === 'kecil' && KB().laras) { KB().laras({ tekanan: H.kecil.tekanan }); }
    ev.push({ jenis: 'pembubaran', mesej: hasil === 'besar' ? '🎉 Mandat rakyat diperkukuh. Reputasi +5, Hubungan gabungan +10.' : hasil === 'kecil' ? '😐 Kerajaan menang, tetapi dengan kerusi yang kurang. Tekanan Politik +10.' : '📉 Pembubaran awal memakan diri. Anda dipersalahkan: Reputasi −8.' }); return false;
  }
  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.pembubaran) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !p.pembubaran) { return { peristiwa: ev }; } var x = ambil(p), m = x.mohon, ubah = false, pr = PR().getPRU(p);
    if (x.nilai) { ubah = nilaiHasil(p, x, ev); if (!ubah && !x.nilai) { return { peristiwa: ev }; } }
    if (m && (pr.aktif || laluan(p).indexOf(m.cara) < 0)) { delete x.mohon; ubah = true; if (!pr.aktif) { ev.push({ jenis: 'pembubaran', mesej: 'Permohonan pembubaran gugur kerana jawatan anda berubah.' }); } m = null; }
    if (m && m.fasa === 'istana' && idx(p) > m.idx) {
      if (pct(rng(o), peluangIstana(p, m.jenis, m.cara))) {
        if (m.cara === 'pm' || m.cara === 'mb') { m.fasa = 'tarikh'; m.idx = idx(p); simpan(x, {}, 'Istana memperkenan pembubaran'); ev.push({ jenis: 'pembubaran', mesej: '👑 Istana memperkenan pembubaran. Umumkan tarikh pilihan raya dalam bulan ini.' }); return { peristiwa: ev }; }
        var r = mulaPilihanRaya(p, m, o); return { peristiwa: ev.concat(r.peristiwa || []) };
      }
      delete x.mohon; simpan(x, m.cara === 'pm' || m.cara === 'mb' ? { reputasi: CONFIG.ISTANA.reputasi } : {}, 'Istana tidak memperkenan pembubaran'); ev.push({ jenis: 'pembubaran', mesej: '👑 Istana tidak memperkenan pembubaran. Penggal diteruskan.' }); return { peristiwa: ev };
    }
    if (m && m.fasa === 'tarikh' && idx(p) > m.idx) { var q = mulaPilihanRaya(p, m, o); return { peristiwa: ev.concat(q.peristiwa || []) }; }
    if (x.hub !== 50) { x.hub += x.hub < 50 ? 1 : -1; ubah = true; }
    if (ubah) { simpan(x, {}, ''); } return { peristiwa: ev };
  }
  /** Diskaun kos tindakan kempen apabila PRN serentak (js/pru.js). */
  function kosKempen(a, n) { return a && a.serentak && a.serentak.length ? Math.round(n * (1 - CONFIG.SERENTAK.diskaun) / 50) * 50 : n; }

  function keadaan(p) {
    var l = laluan(p), x = ambil(p); if (!l.length) { return null; } var c = l[0];
    return { laluan: l, hub: x.hub, mohon: x.mohon || null, akhir: x.akhir || null, sebab: l.reduce(function (o, z) { o[z] = sebab(p, z); return o; }, {}), mandat: mandat(p, c === 'mb' ? 'prn' : 'pru'), cubaLagi: x.cuba ? Math.max(0, x.cuba + CONFIG.JEDA - idx(p)) : 0, hujah: Object.keys(CONFIG.HUJAH).map(function (id) { return { id: id, ikon: CONFIG.HUJAH[id].ikon, nama: CONFIG.HUJAH[id].nama, peluang: l.indexOf('mohon') >= 0 ? peluangHujah(p, id) : 0 }; }), desak: l.indexOf('desak') >= 0 ? peluangDesak(p) : 0, istana: peluangIstana(p, x.mohon ? x.mohon.jenis : c === 'mb' ? 'prn' : 'pru', x.mohon ? x.mohon.cara : c) };
  }
  return { CONFIG: CONFIG, laluan: laluan, sebab: sebab, mandat: mandat, sedia: sedia, peluangHujah: peluangHujah, peluangDesak: peluangDesak, peluangIstana: peluangIstana, negeri: negeri, nasihat: nasihat, mohon: mohon, desak: desak, umum: umum, prosesBulan: prosesBulan, kosKempen: kosKempen, keadaan: keadaan, ambil: ambil };
});
/* js/tukar-kerajaan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/tukar-kerajaan-ui.js   (v16.38)
   Kad "Tarik sokongan" (Tindakan › Kerajaan), rundingan senyap dalam "Perlu perhatian", keputusan Istana dan kad "Kerajaan baharu". Logik: js/tukar-kerajaan.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var T = W.MyPolitikTukarKerajaan, S = W.MyPolitikSave, D = W.document, pilih = ''; if (!T) { return; }
  var WARNA = { PH: '#C41230', PN: '#0B6A4F', BN: '#1F3C8F', GPS: '#8A5A00', GRS: '#0B6673', BEBAS: '#555B66' }, IKON = { PH: '🟥', PN: '🟩', BN: '🟦', GPS: '🟫', GRS: '🟦', BEBAS: '👤' };
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function pc(n) { return Math.round(n * 100) + '%'; }
  var kv = W.NusaAsas.kv;
  function op(a, ikon, nama, ket, kesan, mati, on) { return '<button type="button" class="kn-o' + (on ? ' on' : '') + '" data-tk="' + a + '"' + (mati ? ' disabled' : '') + (on !== undefined ? ' aria-pressed="' + !!on + '"' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b' + (/^(pilih:(?!BEBAS))/.test(a) ? ' data-i18n-skip' : '') + '>' + esc(nama) + '</b>' + ket.map(function (x) { return '<small>' + (Array.isArray(x) ? x.map(function (y) { return '<span>' + esc(y) + '</span>'; }).join(' · ') : esc(x)) + '</small>'; }).join('') + '</span>' + (kesan ? '<em>' + esc(kesan) + '</em>' : '') + '</button>'; }
  /** Bar 222 kerusi dengan garis majoriti 112. seg = [[label, n, warna]] */
  function bar(seg) {
    return '<div style="position:relative;margin:4px 0 20px"><div style="display:flex;height:30px;border:2px solid var(--border);border-radius:8px;overflow:hidden;background:#e8e5da">' + seg.filter(function (x) { return x[1] > 0; }).map(function (x) { return '<span style="width:' + (x[1] / 222 * 100) + '%;background:' + x[2] + ';color:' + (x[2] === '#F2B705' ? '#111' : '#fff') + ';font-size:.72rem;font-weight:800;display:flex;align-items:center;justify-content:center;white-space:nowrap;overflow:hidden">' + (x[1] >= 30 ? '<span>' + esc(x[0]) + '</span>&nbsp;' : '') + (x[1] >= 10 ? x[1] : '') + '</span>'; }).join('') +
      '</div><i style="position:absolute;left:' + (112 / 222 * 100) + '%;top:-3px;height:36px;border-left:3px dashed #111" aria-hidden="true"></i><small style="position:absolute;left:' + (112 / 222 * 100) + '%;top:34px;transform:translateX(-50%);font-weight:800;font-size:.72rem">112</small></div>';
  }
  function kad(p) {
    try {
      var k = T.keadaan(p); if (!k || k.aktif) { return ''; }
      if (k.pintu) { return '<section class="card tk-kad" data-jenama-skip data-ss-k="Kerajaan baharu"><h2 class="card__title" style="margin:0 0 6px">👑 Kerajaan baharu</h2><div class="kn"><p class="note">Pembangkang menggelar anda “kerajaan pintu belakang”. Populariti −0.3 sebulan.</p><div>' + kv('Baki tempoh', k.baki + ' bulan') + '</div>' + (k.pintu.terang ? '<p class="note">✅ Anda sudah menerangkan kepada rakyat.</p>' : '<div>' + op('terang', '📰', 'Terangkan kepada rakyat', ['2 AP'], 'Populariti +3') + '</div>') + '<p class="note">Tunaikan janji kepada rakan dalam kad Janji gabungan.</p></div></section>'; }
      return '<section class="card tk-kad" data-jenama-skip data-ss-k="Risiko besar"><h2 class="card__title" style="margin:0 0 6px">🔀 Tarik sokongan</h2><div class="kn"><p class="note" style="margin:0">Anda dalam kerajaan, tetapi PM daripada gabungan lain.</p>' + bar([['Anda', k.sendiri, '#F2B705'], [k.pm.kod, k.pm.n, WARNA[k.pm.kod]]].concat(k.calon.filter(function (x) { return x.dalam; }).map(function (x) { return [x.kod, x.n, WARNA[x.kod]]; }))) +
        '<div>' + kv('Kerajaan sekarang', k.kini + ' kerusi') + kv('Jika anda keluar', k.keluar + ' kerusi') + '</div><h4>Syarat</h4><ul class="gp-u" style="list-style:none;margin:0;padding:0">' + k.syarat.map(function (s) { return '<li>' + (s.ok ? '✅' : '❌') + ' <span>' + s.teks + '</span></li>'; }).join('') + '</ul>' +
        '<div class="banner banner--warn"><strong>Sekali sahaja setiap penggal</strong><span>Jika gagal: Reputasi −12, jawatan kerajaan hilang.</span></div><button type="button" class="btn btn--primary btn--block" data-tk="mula"' + (k.boleh ? '' : ' disabled') + '>Mula berunding secara senyap</button></div></section>';
    } catch (e) { return ''; }
  }
  function segera(p) {
    try {
      var k = T.keadaan(p), a = k && k.aktif, C = T.CONFIG; if (!a) { return ''; } var habis = a.pusingan >= C.PUSINGAN, cukup = k.jumlah >= C.MAJORITI; if (k.calon.some(function (x) { return x.kod === pilih && x.setuju; }) || habis) { pilih = ''; }
      return '<section class="card isu-kad tk-run" data-jenama-skip data-ss-t="Rundingan senyap" data-ss-k="Tukar kerajaan"><p class="isu-label">🤫 Rundingan senyap</p><div class="kn"><div class="kn-m"><span>Pusingan</span><span>' + a.pusingan + ' / ' + C.PUSINGAN + '</span></div>' + bar([['Anda', k.sendiri, '#F2B705']].concat(k.calon.filter(function (x) { return x.setuju; }).map(function (x) { return [x.kod, x.n, WARNA[x.kod]]; }))) +
        '<div>' + kv('Sokongan dijanjikan', k.jumlah + ' / 112') + (k.bocor === null ? '' : kv('Risiko bocor', pc(k.bocor))) + '</div>' + (habis ? '' : '<h4>Siapa anda dekati?</h4>') + '<div>' + k.calon.filter(function (x) { return !habis || x.setuju; }).map(function (x) { return op('pilih:' + x.kod, IKON[x.kod], x.nama, [[x.n + ' kerusi', x.mahu]].concat(x.sebab ? [x.sebab] : []), x.setuju ? '✅ Setuju' : x.kesediaan + '%', x.setuju || habis, x.kod === pilih); }).join('') + '</div>' +
        (habis ? '' : '<button type="button" class="btn btn--primary btn--block" data-tk="hantar"' + (pilih ? '' : ' disabled') + '>Hantar wakil (2 AP)</button><p class="note">Risiko bocor naik setiap pusingan. Jika PM tahu dahulu, anda dipecat daripada Kabinet.</p>') +
        '<h4>📜 Akuan Berkanun</h4><div>' + (cukup ? kv('Lebihan majoriti', (k.jumlah - 112) + ' kerusi') : '') + op('menghadap', '🏛️', 'Menghadap Istana', [cukup ? '2 hingga 4 akuan mungkin ditarik balik' : 'Perlu 112 akuan'], cukup ? pc(k.peluang) : '', !cukup) + op('batal', '↩️', 'Batalkan', ['Tiada kesan, tetapi peluang penggal ini tamat'], 'Selamat') + '</div></div></section>';
    } catch (e) { return ''; }
  }
  var AKIBAT = { kekal: ['🟥', 'PM kekal', 'Parti anda menjadi pembangkang.'], bubar: ['🗳️', 'Parlimen dibubarkan', 'Pilihan raya mengejut dalam 14 hari.'], damai: ['🙏', 'Berdamai dengan PM', 'Parti kekal dalam kerajaan. Anda tiada jawatan.'] };
  async function menghadap() {
    var ya = await U().modal({ tajuk: '📜 Menghadap Istana?', isi: '<p>Setiap akuan akan disemak satu demi satu. Keputusan tidak boleh ditarik balik.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Menghadap sekarang', nilai: true, kelas: 'btn--primary' }] }); if (!ya) { return; }
    var r = T.menghadap(); if (!r.ok) { U().toast(r.ralat, 'ralat'); return; } U().render();
    if (r.jaya) {
      await U().modal({ tajuk: '👑 Kerajaan baharu', isi: '<div data-jenama-skip><p><b>' + r.sah + '</b> <span>akuan disahkan Istana. Anda dilantik sebagai Perdana Menteri.</span></p>' + kv('Kestabilan Kabinet', '45') + kv('Populariti', '−6') + kv('Akar Umbi', '−5') + kv('Tunaikan janji', '<span>Dalam 3 bulan</span>') + '</div>', butang: [{ label: 'Istiadat angkat sumpah', nilai: true, kelas: 'btn--primary' }] });
      try { if (W.NusaSumpah3D && W.NusaSumpah3D.main) { await W.NusaSumpah3D.main({ cara: 'ketua', negeri: null, label: 'Perdana Menteri', jawatan: 'Perdana Menteri Malaysia', ketua: '', gabungan: r.gabungan }); } } catch (e) { /* paparan sahaja */ } U().render(); return;
    }
    var A = AKIBAT[r.akibat]; await U().modal({ tajuk: '❌ Majoriti tidak cukup', isi: '<div><p><span>Akuan sah:</span> <b>' + r.sah + ' / 112</b></p>' + kv('Reputasi', '−12') + kv('Sokongan perwakilan', '−10') + kv('Jawatan kerajaan', '<span>Hilang</span>') + kv('Hubungan gabungan', '−25') + '<h4>Apa berlaku seterusnya?</h4><p>' + A[0] + ' <b>' + A[1] + '.</b> <span>' + A[2] + '</span></p></div>', butang: [{ label: 'Terus', nilai: true, kelas: 'btn--primary' }] });
    if (r.akibat === 'bubar' && W.NusaPRU_UI) { await W.NusaPRU_UI.alir(); } U().render();
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-tk]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-tk').split(':'), r = null; if (x[0] === 'menghadap') { menghadap(); return; }
    if (x[0] === 'pilih') { pilih = pilih === x[1] ? '' : x[1]; } else if (x[0] === 'mula') { r = T.mula(); } else if (x[0] === 'hantar') { r = T.dekati(pilih); } else if (x[0] === 'batal') { r = T.batal(); } else if (x[0] === 'terang') { r = T.terang(); }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok && !r.bocor ? 'ok' : 'ralat'); } if (U().render) { U().render(); } if (r && r.ok && x[0] === 'mula' && U().subTindakan) { U().subTindakan('utama'); }
  });
  W.NusaTukarKerajaanUI = { kad: kad, segera: segera };
})(window);
/* js/legasi-pm.js */
;/* ==========================================================================
   Nusa Politik — js/legasi-pm.js   (v16.44, maklum balas baris 144-148, mockup v16-legasi-pm dipersetujui)
   Legasi PM dan MB:
     🌏 Pentas dunia : lawatan rasmi, sidang kemuncak ASEAN (bulan 5, 10), ucapan di PBB (bulan 9), sidang OIC (bulan 11, setiap 3 tahun).
                       Hubungan blok dikongsi dengan Pejabat Wisma Putra (p.kln, js/kln.js).
     💼 Pelabur      : tiga tawaran pelaburan asing (luput 3 bulan); runding dengan syarat; Rizab MOF, ukuran Ekonomi, jumlah pelaburan.
     🏅 Kedudukan    : lima ukuran negara -> purata 0-100, disusun dengan 10 negara ASEAN lain; dikemas kini sebulan, kedudukan rasmi setiap Januari.
     🏗️ Projek negara: 8 projek mega dibayar bulanan daripada Dana pembangunan persekutuan; dua serentak; setiap projek sekali.
     📜 Rekod penggal: PM dan MB. Penggal bermula apabila jawatan dipegang atau selepas pilihan raya baharu; tamat = skor, gred dan rekod kekal.
   Kesan skor semasa: undi kempen pemain (bonusKempen) dan reputasi permulaan waris (bonusWaris).
   State p.lpm = { lawat, pbb, oic, sidang, janjian:[{id,blok,tahun}], tawar:{idx,ids}, runding, fdi:[{id,rm,tahun}], v:{}, tambah:{}, lain:{}, kd:{tahun,k,lalu},
                   dana, tahunDana, projek:[{id,cara,maju}], siap:{id:idx}, penggal:{PM,MB}, rekod:[], idx }
   ANDAIAN: semua angka, termasuk markah negara lain, ialah simulasi permainan dan bukan penilaian sebenar. Pemimpin negara lain tidak dinamakan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikLegasiPM = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function KL() { return modul('MyPolitikKLN', 'kln.js'); }
  function PN() { return modul('MyPolitikPrestasi', 'prestasi.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function b1(n) { return Math.round(n * 10) / 10; }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(o) { return (o && o.rng) || Math.random; }

  var CONFIG = {
    LAWAT: { ap: 2, hub: 8, ip: 10 }, PBB: { ap: 2, bulan: 9, kedudukan: 4, semua: 2, ip: 15 }, OIC: { ap: 2, bulan: 11, setiap: 3, mula: 2028, oic: 10, pop: 3 },
    TAPAK: { ap: 2, bulan: 1.5, pop: 1, ip: 5 }, SIDANG: { ap: 3, bulan: [5, 10], gagal: -2 }, PELABUR: { peluang: 0.3, luput: 3, ap: 2, asas: 0.5, rizab: 0.05, ekonomi: 0.25 },
    DANA: { mula: 30, setahun: 25, had: 120, mulaKadar: 0.1 }, SERENTAK: 2, PROJEK_AP: 3, LEWAT: 0.06, ASAS: 58, ALIR: 0.06
  };
  var UKURAN = { ekonomi: { ikon: '💹', nama: 'Ekonomi' }, integriti: { ikon: '⚖️', nama: 'Integriti' }, kesihatan: { ikon: '🏥', nama: 'Kesihatan' }, pendidikan: { ikon: '🎓', nama: 'Pendidikan' }, alam: { ikon: '🌳', nama: 'Alam sekitar' } };
  var KU = Object.keys(UKURAN);
  var NEGARA = { Singapura: 82, Brunei: 67, Vietnam: 65, Thailand: 63, Indonesia: 61, Filipina: 56, Kemboja: 46, Laos: 44, 'Timor-Leste': 41, Myanmar: 36 };
  var AGENDA = [
    { id: 'dagang', ikon: '📦', nama: 'Perjanjian perdagangan', asas: 0.5, blok: 'asean', hub: 10, dagang: 8, rm: 4, uk: { ekonomi: 2 }, nota: 'Petani tempatan bimbang', pop: -1 },
    { id: 'tenaga', ikon: '⚡', nama: 'Grid tenaga serantau', asas: 0.4, blok: 'asean', hub: 6, dagang: 3, uk: { alam: 3, ekonomi: 1 }, pop: 1 },
    { id: 'jerebu', ikon: '🌫️', nama: 'Kawalan jerebu', asas: 0.45, blok: 'asean', hub: 4, uk: { alam: 4, kesihatan: 1 }, pop: 3 },
    { id: 'pekerja', ikon: '🧑‍🏭', nama: 'Perlindungan pekerja asing', asas: 0.5, blok: 'asean', hub: 6, uk: { integriti: 3 }, pop: 1 },
    { id: 'maritim', ikon: '🚢', nama: 'Rondaan keselamatan maritim', asas: 0.45, blok: 'asean', hub: 7, dagang: 2, uk: { integriti: 1 }, pop: 2 }
  ];
  var PELABUR = [
    { id: 'cip', ikon: '🏭', nama: 'Kilang semikonduktor', rm: 12, kerja: 6000, negeri: 'Kedah', blok: 'barat' }, { id: 'bateri', ikon: '🔋', nama: 'Kilang bateri', rm: 7, kerja: 2500, negeri: 'Johor', blok: 'timur' },
    { id: 'data', ikon: '🖥️', nama: 'Pusat data', rm: 9, kerja: 400, negeri: 'Selangor', blok: 'barat', alam: -3 }, { id: 'kereta', ikon: '🚗', nama: 'Kilang kereta elektrik', rm: 8, kerja: 4200, negeri: 'Perak', blok: 'timur' },
    { id: 'ubat', ikon: '💊', nama: 'Kilang ubat dan vaksin', rm: 4, kerja: 1300, negeri: 'Pulau Pinang', blok: 'barat', kesihatan: 1 }, { id: 'pelabuhan', ikon: '⚓', nama: 'Terminal kontena', rm: 10, kerja: 3000, negeri: 'Pahang', blok: 'timur' },
    { id: 'halal', ikon: '🥘', nama: 'Hab makanan halal', rm: 3, kerja: 2200, negeri: 'Melaka', blok: 'oic' }, { id: 'hijau', ikon: '🌱', nama: 'Hidrogen hijau', rm: 11, kerja: 1800, negeri: 'Sarawak', blok: 'timur', alam: 1 }
  ];
  var SYARAT = { biasa: { ikon: '🤝', nama: 'Terma biasa', peluang: 0, pop: 1 }, tempatan: { ikon: '🧑‍🔧', nama: 'Utamakan pekerja tempatan', peluang: -0.1, pop: 4 }, cukai: { ikon: '🎁', nama: 'Lepaskan cukai 5 tahun', peluang: 0.2, pop: 0, hasil: 0.5 } };
  var PROJEK = [
    { id: 'rel', ikon: '🚄', nama: 'Kereta api berkelajuan tinggi', kos: 60, bulan: 48, kesan: { ekonomi: 8, alam: 1 } }, { id: 'lapangan', ikon: '🛫', nama: 'Lapangan terbang antarabangsa baharu', kos: 20, bulan: 36, kesan: { ekonomi: 5 } },
    { id: 'pelabuhan', ikon: '⚓', nama: 'Pelabuhan antarabangsa', kos: 18, bulan: 30, kesan: { ekonomi: 6, alam: -2 } }, { id: 'ai', ikon: '🤖', nama: 'Pusat teknologi dan AI', kos: 12, bulan: 24, kesan: { ekonomi: 4, pendidikan: 3 } },
    { id: 'hospital', ikon: '🏥', nama: '10 hospital baharu', kos: 14, bulan: 30, kesan: { kesihatan: 9 } }, { id: 'sekolah', ikon: '🏫', nama: 'Sekolah digital seluruh negara', kos: 8, bulan: 18, kesan: { pendidikan: 8 } },
    { id: 'solar', ikon: '☀️', nama: 'Ladang solar nasional', kos: 9, bulan: 20, kesan: { alam: 7, ekonomi: 1 } }, { id: 'angkasa', ikon: '🛰️', nama: 'Pusat angkasa negara', kos: 5, bulan: 24, kesan: { pendidikan: 5, ekonomi: 1 } },
    // v16.80 (baris 280)
    { id: 'cip', ikon: '🔌', nama: 'Kilang cip negara', kos: 35, bulan: 40, kesan: { ekonomi: 7, pendidikan: 2 } }, { id: 'makanan', ikon: '🌾', nama: 'Lumbung makanan negara', kos: 10, bulan: 20, kesan: { ekonomi: 3, kesihatan: 3 } },
    { id: 'kanser', ikon: '🧬', nama: 'Institut kanser dan jantung nasional', kos: 16, bulan: 32, kesan: { kesihatan: 8, pendidikan: 1 } }, { id: 'pesisir', ikon: '🌊', nama: 'Benteng pesisir dan tebatan banjir negara', kos: 22, bulan: 36, kesan: { alam: 8, ekonomi: 2 } },
    { id: 'digitalkerajaan', ikon: '📲', nama: 'Kerajaan digital sepenuhnya', kos: 7, bulan: 18, kesan: { integriti: 7, ekonomi: 1 } }, { id: 'hidrogen', ikon: '💧', nama: 'Hab hidrogen hijau', kos: 25, bulan: 34, kesan: { alam: 6, ekonomi: 4 } }
  ];
  var CARA = { buka: { nama: 'Tender terbuka', kadar: 1, integriti: 1 }, laju: { nama: 'Tender terbuka dipercepat', kadar: 1.25, kos: 1.25, integriti: 1 }, segera: { nama: 'Jalan pantas', kadar: 1.3, integriti: -4, risiko: 10 } };
  function cari(L, id) { return L.filter(function (x) { return x.id === id; })[0] || null; }

  function tahap(p) { var K = KB(), k = K ? K.getKabinet(p) : {}; return k.hasGovernmentRole ? k.roleLevel : ''; }
  function adalahPM(p) { return !!p && tahap(p) === 'PERDANA_MENTERI'; }
  function adalahMB(p) { return !!p && tahap(p) === 'MENTERI_BESAR'; }
  function purata(v) { return KU.reduce(function (a, k) { return a + v[k]; }, 0) / KU.length; }
  function getL(p) {
    var x = p && p.lpm && typeof p.lpm === 'object' ? salin(p.lpm) : {};
    x.janjian = x.janjian || []; x.fdi = x.fdi || []; x.projek = x.projek || []; x.siap = x.siap || {}; x.penggal = x.penggal || {}; x.rekod = x.rekod || []; x.tambah = x.tambah || {};
    if (!x.v) {
      var r = S().rngBerbenih(String(p.id || 'nusa') + '|legasi'); x.v = {}; KU.forEach(function (k) { x.v[k] = b1(CONFIG.ASAS - 3 + r() * 10); }); if (p && p.rapor && p.rapor.v) { KU.forEach(function (k) { if (typeof p.rapor.v[k] === 'number') { x.v[k] = p.rapor.v[k]; } }); }   // v16.56: sambung daripada rapor kerajaan
     
      x.lain = {}; Object.keys(NEGARA).forEach(function (n) { x.lain[n] = b1(NEGARA[n] + r() * 4 - 2); }); x.kd = null; x.dana = CONFIG.DANA.mula; x.tahunDana = p.tahun;
    }
    if (!x.kd) { x.kd = { tahun: p.tahun, k: kedudukan(x), lalu: null }; } return x;
  }
  function jadual(x) { return Object.keys(x.lain).map(function (n) { return { nama: n, nilai: x.lain[n], anda: false }; }).concat([{ nama: 'Malaysia', nilai: purata(x.v), anda: true }]).sort(function (a, b) { return b.nilai - a.nilai; }); }
  function kedudukan(x) { return jadual(x).map(function (z) { return z.anda; }).indexOf(true) + 1; }
  function guna(x, f, kekal) { KU.forEach(function (k) { if (f[k]) { x.v[k] = b1(clamp(x.v[k] + f[k], 0, 100)); if (kekal) { x.tambah[k] = clamp((x.tambah[k] || 0) + f[k], -15, 25); } } }); }
  function simpan(x, kesan, log, patch) { var DI = patch && patch.kln && log ? modul('MyPolitikDiplomatik', 'diplomatik.js') : null; if (DI) { patch = Object.assign({}, patch, DI.catat(patch.kln, log)); } return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: Object.assign({ lpm: x }, patch || {}), log: log ? { tindakan: 'legasi_pm', nama: log, peringkat: 'ahli' } : undefined }); }
  function lpop(n) { var K = KB(); if (K && K.laras && n) { K.laras({ pop: n }); } }
  function rizab(p, patch, tambah) { if (!(p.mof && typeof p.mof === 'object')) { return false; } var m = salin(p.mof); m.nationalTreasury = b1((Number(m.nationalTreasury) || 0) + tambah); patch.mof = m; return true; }
  function hub(p) { var K = KL(); return salin(K.getKLN(p)); }
  function larasHub(m, kod, n) { m.hubungan[kod] = clamp(Math.round(m.hubungan[kod] + n), 0, 100); }
  function sedia(ap) { var p = S().loadPlayer(); if (!adalahPM(p) || p.tamat) { return { ralat: 'Hanya Perdana Menteri.' }; } if ((Number(p.ap) || 0) < ap) { return { ralat: 'AP tidak mencukupi.' }; } return { p: p, x: getL(p) }; }

  /* ---------- 🌏 Pentas dunia ---------- */
  function lawat(kod) {
    var L = CONFIG.LAWAT, c = sedia(L.ap); if (c.ralat) { return { ok: false, ralat: c.ralat }; } var m = hub(c.p), b = KL().BLOK.filter(function (z) { return z.kod === kod; })[0]; if (!b) { return { ok: false, ralat: 'Blok tidak sah.' }; }
    if (c.x.lawat === idx(c.p)) { return { ok: false, ralat: 'Satu lawatan rasmi sebulan.' }; } c.x.lawat = idx(c.p); larasHub(m, kod, L.hub);
    var r = simpan(c.x, { ap: -L.ap, ip: L.ip }, 'Lawatan rasmi PM: ' + b.nama, { kln: m }); return r.ok ? { ok: true, mesej: 'Lawatan rasmi selesai. Hubungan ' + b.nama + ' +' + L.hub + '.' } : r;
  }
  function sebabPBB(p, x) { return parseInt(p.bulan, 10) !== CONFIG.PBB.bulan ? 'Dibuka pada bulan ' + CONFIG.PBB.bulan + '.' : x.pbb === p.tahun ? 'Sudah dibuat tahun ini.' : ''; }
  function tahunOIC(p) { var O = CONFIG.OIC, t = parseInt(p.tahun, 10), s = (t - O.mula) % O.setiap, y = s === 0 ? t : t + (s < 0 ? -s : O.setiap - s); return y === t && parseInt(p.bulan, 10) > O.bulan ? y + O.setiap : y; }
  function sebabOIC(p, x) { var y = tahunOIC(p); return y !== parseInt(p.tahun, 10) || parseInt(p.bulan, 10) !== CONFIG.OIC.bulan ? 'Sidang seterusnya: bulan ' + CONFIG.OIC.bulan + ', ' + y + '.' : x.oic === p.tahun ? 'Sudah dibuat tahun ini.' : ''; }
  function ucapPBB() {
    var U = CONFIG.PBB, c = sedia(U.ap); if (c.ralat) { return { ok: false, ralat: c.ralat }; } var s = sebabPBB(c.p, c.x); if (s) { return { ok: false, ralat: s }; } var m = hub(c.p); c.x.pbb = c.p.tahun;
    m.diplomaticStanding = clamp(m.diplomaticStanding + U.kedudukan, 0, 100); Object.keys(m.hubungan).forEach(function (k) { larasHub(m, k, U.semua); });
    var r = simpan(c.x, { ap: -U.ap, ip: U.ip, reputasi: 1 }, 'Ucapan di Perhimpunan Agung PBB', { kln: m }); return r.ok ? { ok: true, mesej: 'Ucapan anda di PBB mendapat perhatian. Kedudukan diplomatik +' + U.kedudukan + ', Reputasi +1.' } : r;
  }
  function sidangOIC() {
    var O = CONFIG.OIC, c = sedia(O.ap); if (c.ralat) { return { ok: false, ralat: c.ralat }; } var s = sebabOIC(c.p, c.x); if (s) { return { ok: false, ralat: s }; } var m = hub(c.p); c.x.oic = c.p.tahun; larasHub(m, 'oic', O.oic);
    var r = simpan(c.x, { ap: -O.ap, ip: 15 }, 'Sidang OIC: dana kemanusiaan bersama', { kln: m }); if (r.ok) { lpop(O.pop); } return r.ok ? { ok: true, mesej: 'Sidang OIC bersetuju dengan dana kemanusiaan bersama. Hubungan Dunia Islam +' + O.oic + ', Populariti +' + O.pop + '.' } : r;
  }
  function sidangBuka(p, x) { var b = parseInt(p.bulan, 10); return CONFIG.SIDANG.bulan.indexOf(b) < 0 ? 'Sidang seterusnya: bulan ' + (b < 5 || b > 10 ? 5 : 10) + '.' : x.sidang === idx(p) ? 'Sidang bulan ini sudah selesai.' : ''; }
  function pilihanAgenda(p) { var r = S().rngBerbenih(String(p.id || 'nusa') + '|agenda|' + idx(p)), L = AGENDA.slice(), o = []; while (o.length < 3) { o.push(L.splice(Math.floor(r() * L.length), 1)[0]); } return o; }
  function peluangAgenda(p, a) { var m = KL().getKLN(p); return clamp(a.asas + (m.hubungan.asean - 50) / 150 + (m.diplomaticStanding - 50) / 250, 0.15, 0.9); }
  function sidang(id, o) {
    var C = CONFIG.SIDANG, c = sedia(C.ap); if (c.ralat) { return { ok: false, ralat: c.ralat }; } var s = sidangBuka(c.p, c.x), a = pilihanAgenda(c.p).filter(function (z) { return z.id === id; })[0]; if (s || !a) { return { ok: false, ralat: s || 'Agenda tidak sah.' }; }
    var ar = o && typeof o.aras === 'number' ? o.aras : null, sp = ar === 1, jaya = ar === null ? rng(o)() < peluangAgenda(c.p, a) : ar > 0, m = hub(c.p), sB = sp ? function (n) { return Math.round((n || 0) / 2); } : function (n) { return n || 0; };   // v16.48: aras 2 penuh, 1 separuh, 0 gagal (mini game)
    c.x.sidang = idx(c.p);
    if (jaya) { larasHub(m, 'asean', sB(a.hub)); if (a.dagang) { m.tradeIndex = clamp(m.tradeIndex + sB(a.dagang), 0, 100); m.bonusDagang = (Number(m.bonusDagang) || 0) + Math.round(sB(a.dagang) / 2); } guna(c.x, sp ? Object.keys(a.uk).reduce(function (z, k) { z[k] = sB(a.uk[k]); return z; }, {}) : a.uk, true); c.x.janjian.push({ id: a.id, tahun: c.p.tahun }); if (a.rm) { c.x.fdi.push({ id: 'dagang', rm: sB(a.rm), tahun: c.p.tahun }); } }
    else { larasHub(m, 'asean', C.gagal); }
    var r = simpan(c.x, { ap: -C.ap, ip: jaya ? 30 : 5 }, 'Sidang Kemuncak ASEAN: ' + a.nama + (jaya ? ' (dimeterai)' : ' (gagal)'), { kln: m }); if (!r.ok) { return r; } if (jaya) { lpop(sp ? Math.trunc(a.pop / 2) : a.pop); }
    return { ok: true, jaya: jaya, mesej: jaya ? a.nama + (sp ? ' dimeterai dengan pengecualian.' : ' dimeterai di Sidang Kemuncak ASEAN!') + ' Hubungan ASEAN +' + sB(a.hub) + '.' : 'Pemimpin lain belum bersetuju dengan ' + a.nama + '. Hubungan ASEAN ' + C.gagal + '.' };
  }

  /* ---------- 💼 Pelaburan asing ---------- */
  function stabil(p) { var P = modul('MyPolitikPM', 'pm.js'); try { return Number(P.getPM(salin(p)).cabinetStability) || 50; } catch (e) { return 50; } }
  function peluangPelabur(p, z, sy) { var m = KL().getKLN(p); return clamp(CONFIG.PELABUR.asas + (m.hubungan[z.blok] - 50) / 200 + (m.tradeIndex - 50) / 250 + (stabil(p) - 50) / 300 + SYARAT[sy].peluang + dip(p, 'bonusPelabur'), 0.1, 0.92); }
  function dip(p, f) { var DI = modul('MyPolitikDiplomatik', 'diplomatik.js'); return DI && DI[f] ? DI[f](p) : 0; }   // v16.88
  function rundingPelabur(id, sy, o) {
    var C = CONFIG.PELABUR, c = sedia(C.ap), z = cari(PELABUR, id), T = SYARAT[sy]; if (c.ralat) { return { ok: false, ralat: c.ralat }; } if (!z || !T || !c.x.tawar || c.x.tawar.ids.indexOf(id) < 0) { return { ok: false, ralat: 'Tawaran ini sudah tamat.' }; }
    if (c.x.runding === idx(c.p)) { return { ok: false, ralat: 'Satu rundingan pelabur sebulan.' }; }
    var jaya = rng(o)() < peluangPelabur(c.p, z, sy), patch = {}, ada = false; c.x.runding = idx(c.p); c.x.tawar.ids = c.x.tawar.ids.filter(function (y) { return y !== id; }); if (!c.x.tawar.ids.length) { c.x.tawar = null; }
    if (jaya) { c.x.fdi.push({ id: id, rm: z.rm, tahun: c.p.tahun }); guna(c.x, { ekonomi: b1(z.rm * C.ekonomi), alam: z.alam || 0, kesihatan: z.kesihatan || 0 }, true); ada = rizab(c.p, patch, b1(z.rm * C.rizab - (T.hasil || 0))); }
    var r = simpan(c.x, { ap: -C.ap, ip: jaya ? 20 : 0 }, (jaya ? 'Pelaburan asing: ' : 'Pelabur menolak: ') + z.nama, patch); if (!r.ok) { return r; } if (jaya) { lpop(T.pop); }
    return { ok: true, jaya: jaya, fdi: z, mesej: jaya ? 'Pelabur bersetuju: ' + z.nama + ' di ' + z.negeri + ', RM ' + z.rm + ' bilion dan ' + z.kerja.toLocaleString('en') + ' kerja.' + (ada ? ' Rizab negara turut berubah.' : '') : 'Pelabur memilih negara lain untuk ' + z.nama + '.' };
  }

  /* ---------- 🏗️ Projek negara ---------- */
  function sebabProjek(p, x, z) {
    if (x.siap[z.id]) { return 'Projek ini sudah siap.'; } if (x.projek.some(function (j) { return j.id === z.id; })) { return 'Projek ini sedang berjalan.'; } if (x.projek.length >= CONFIG.SERENTAK) { return 'Dua projek sedang berjalan.'; }
    if (x.dana < b1(z.kos * CONFIG.DANA.mulaKadar)) { return 'Dana pembangunan tidak cukup.'; } return (Number(p.ap) || 0) < CONFIG.PROJEK_AP ? 'AP tidak mencukupi.' : '';
  }
  function mulaProjek(id, cara) {
    var c = sedia(0), z = cari(PROJEK, id), C = CARA[cara]; if (c.ralat) { return { ok: false, ralat: c.ralat }; } if (!z || !C) { return { ok: false, ralat: 'Projek tidak sah.' }; } var s = sebabProjek(c.p, c.x, z); if (s) { return { ok: false, ralat: s }; }
    var awal = b1(z.kos * CONFIG.DANA.mulaKadar * (C.kos || 1)); if (c.x.dana < awal) { return { ok: false, ralat: 'Dana pembangunan tidak cukup.' }; } c.x.dana = b1(c.x.dana - awal); c.x.projek.push({ id: id, cara: cara, maju: 0 }); guna(c.x, { integriti: C.integriti });
    var r = simpan(c.x, { ap: -CONFIG.PROJEK_AP, ip: 15 }, 'Projek negara dilancarkan: ' + z.nama); if (!r.ok) { return r; } if (C.risiko) { var I = modul('MyPolitikIntegriti', 'integriti.js'); if (I && I.tambahRisiko) { I.tambahRisiko(C.risiko, 'projek negara tanpa tender terbuka'); } }
    return { ok: true, mesej: z.nama + ' dilancarkan (' + C.nama + ').' };
  }

  /** v16.91 (baris 337): lawatan tapak: kemajuan sebulan setengah lebih awal, kos bahagian itu dibayar sekarang. Sekali sebulan. */
  function sebabTapak(p, x, j) {
    var T = CONFIG.TAPAK, z = cari(PROJEK, j.id); return x.tapak === idx(p) ? 'Satu lawatan tapak sebulan.' : (Number(p.ap) || 0) < T.ap ? 'AP tidak mencukupi.' : x.dana < kosTapak(z, j) ? 'Dana pembangunan tidak cukup.' : '';
  }
  function kosTapak(z, j) { return !z ? 0 : b1(z.kos * (1 - CONFIG.DANA.mulaKadar) / z.bulan * (CARA[j.cara].kos || 1) * CONFIG.TAPAK.bulan); }
  function lawatTapak(id) {
    var T = CONFIG.TAPAK, c = sedia(T.ap), j = c.x && c.x.projek.filter(function (z) { return z.id === id; })[0], z = cari(PROJEK, id); if (c.ralat) { return { ok: false, ralat: c.ralat }; } if (!j || !z) { return { ok: false, ralat: 'Projek tidak sah.' }; } var s = sebabTapak(c.p, c.x, j); if (s) { return { ok: false, ralat: s }; }
    c.x.tapak = idx(c.p); c.x.dana = b1(c.x.dana - kosTapak(z, j)); j.maju = b1(Math.min(99, j.maju + 100 / z.bulan * T.bulan));
    var r = simpan(c.x, { ap: -T.ap, ip: T.ip }, 'Lawatan tapak: ' + z.nama); if (!r.ok) { return r; } lpop(T.pop); return { ok: true, mesej: 'Anda melawat tapak ' + z.nama + '. Kerja dipercepat kira-kira enam minggu. Populariti +' + T.pop + '.' };
  }

  /** v16.83 (baris 320): percepatkan projek tender terbuka yang sedang berjalan. */
  function percepat(id) {
    var c = sedia(1), j = c.x && c.x.projek.filter(function (z) { return z.id === id; })[0], z = cari(PROJEK, id); if (c.ralat) { return { ok: false, ralat: c.ralat }; } if (!j || !z || j.cara !== 'buka') { return { ok: false, ralat: 'Projek ini tidak boleh dipercepat.' }; }
    j.cara = 'laju'; var r = simpan(c.x, { ap: -1 }, 'Projek negara dipercepat: ' + z.nama); return r.ok ? { ok: true, mesej: z.nama + ' dipercepat: siap 25% lebih cepat, kos bulanan lebih tinggi.' } : r;
  }

  /* ---------- 📜 Rekod penggal ---------- */
  function kunciPR(p) { var k = p.kerusiNasional; return k ? k.tahun + '-' + k.bulan : 'mula'; }
  function siapMB(p) { return p.prestasi && p.prestasi.siap ? Object.keys(p.prestasi.siap).length : 0; }
  function janji(p) { try { var j = PR().janjiStatus(p); return j ? { tepat: j.senarai.filter(function (z) { return z.kemajuan >= 100; }).length, jumlah: j.senarai.length } : null; } catch (e) { return null; } }
  function pop(p) { var K = KB(), k = K ? K.getKabinet(p) : {}; return Number(k.popularitiNasional) || 50; }
  function skorIntegriti(p) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { return Number(I.getIntegriti(p).skor) || 50; } catch (e) { return 50; } }
  function negeriMB(p) { var P = PN(), r = null; try { r = P.ringkasan(p); } catch (e) { r = null; } return r ? { indeks: r.indeks, k: r.kedudukan, negeri: r.negeri } : { indeks: 50, k: 7, negeri: p.negeri }; }
  function petik(p, x, jwt) { var n = jwt === 'MB' ? negeriMB(p) : null; return { dp: dip(p, 'nilai'), kunci: kunciPR(p), mula: idx(p), k: n ? n.k : kedudukan(x), indeks: n ? n.indeks : b1(purata(x.v)), fdi: x.fdi.length, janjian: x.janjian.length, siap: n ? siapMB(p) : Object.keys(x.siap).length, negeri: n ? n.negeri : '', bil: x.rekod.filter(function (r) { return r.jwt === jwt; }).length + 1 }; }
  /** Prestasi penggal semasa: { jwt, bil, dari, tahunMula, k0, k1, fdi, janjian, siap, janji, skor, gred, ... } atau null. */
  function kira(p, x, jwt) {
    var a = x.penggal[jwt]; if (!a) { return null; } var mb = jwt === 'MB', n = mb ? negeriMB(p) : null, fdi = x.fdi.slice(a.fdi).reduce(function (t, z) { return t + z.rm; }, 0);
    var o = { d0: mb || a.dp === undefined ? null : a.dp, d1: mb ? null : dip(p, 'nilai'), jwt: jwt, bil: a.bil, negeri: a.negeri, tahunMula: Math.floor((a.mula - 1) / 12), tahun: p.tahun, bulan: Math.max(0, idx(p) - a.mula), k0: a.k, k1: mb ? n.k : kedudukan(x), indeks0: a.indeks, indeks1: mb ? n.indeks : b1(purata(x.v)), fdi: mb ? 0 : fdi, janjian: mb ? 0 : x.janjian.length - a.janjian, siap: Math.max(0, (mb ? siapMB(p) : Object.keys(x.siap).length) - a.siap), janji: janji(p), pop: Math.round(pop(p)), integriti: Math.round(skorIntegriti(p)) };
    var s = 45 + (o.k0 - o.k1) * 5 + (o.indeks1 - o.indeks0) * 1.5 + o.siap * (mb ? 5 : 8) + Math.min(20, o.fdi * 0.6) + o.janjian * 4 + (o.pop - 50) * 0.3 + (o.integriti - 50) * 0.2 + (o.janji && o.janji.jumlah ? (o.janji.tepat / o.janji.jumlah) * 10 : 0);
    o.skor = Math.round(clamp(s, 0, 100)); o.gred = gred(o.skor); return o;
  }
  function gred(n) { return n >= 85 ? 'A' : n >= 75 ? 'B+' : n >= 65 ? 'B' : n >= 50 ? 'C' : n >= 35 ? 'D' : 'E'; }
  function ayat(o) { return o.skor >= 85 ? 'Penggal yang dikenang rakyat.' : o.skor >= 65 ? 'Penggal yang membawa kemajuan.' : o.skor >= 50 ? 'Penggal yang stabil, tanpa banyak perubahan.' : 'Penggal yang sukar dan dikritik.'; }
  function semasa(p) { if (!p || !p.lpm) { return null; } var j = adalahPM(p) ? 'PM' : adalahMB(p) ? 'MB' : null; return j ? kira(p, getL(p), j) : null; }
  /** Kempen PRU / PRN: prestasi penggal semasa (js/pru.js mulaKempen). */
  function bonusKempen(p) { var o = semasa(p); return !o || o.bulan < 12 ? 0 : o.skor >= 85 ? 4 : o.skor >= 65 ? 2 : o.skor < 35 ? -3 : 0; }
  /** Reputasi permulaan waris (js/keluarga.js). */
  function bonusWaris(p) { var r = (p && p.lpm && p.lpm.rekod || []).slice(), o = null; try { o = semasa(p); } catch (e) { o = null; } if (o && o.bulan >= 12) { r.push(o); } var m = r.reduce(function (a, z) { return Math.max(a, z.skor); }, 0); return m >= 85 ? 5 : m >= 65 ? 3 : m >= 50 ? 1 : 0; }
  function warisi(p) { if (!p || !p.lpm) { return undefined; } var x = getL(p); x.penggal = {}; x.rekod = []; x.runding = 0; x.lawat = 0; return x; }

  /* ---------- bulanan ---------- */
  function sasaran(p, x, k) {
    var t = CONFIG.ASAS + (x.tambah[k] || 0), kp = (p.ppm && p.ppm.menteri && p.ppm.menteri.kpi) || {}, m;
    if (k === 'ekonomi' && p.kln) { t += (Number(p.kln.tradeIndex) - 50) * 0.25; } if (k === 'integriti') { t += (skorIntegriti(p) - 50) * 0.3; }
    m = k === 'pendidikan' ? kp['Menteri Pendidikan'] : k === 'kesihatan' ? kp['Menteri Kesihatan'] : k === 'ekonomi' ? kp['Menteri Ekonomi'] : null; if (m) { t += (m - 60) * 0.25; } return clamp(t, 15, 97);
  }
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = [], r = rng(o); if (!p || p.tamat) { return { peristiwa: ev }; } var pm = adalahPM(p), mb = adalahMB(p); if (!p.lpm && !pm && !mb) { return { peristiwa: ev }; }
    var x = getL(p), kes = {}; if (x.idx === idx(p)) { return { peristiwa: ev }; } x.idx = idx(p);
    KU.forEach(function (k) { x.v[k] = b1(clamp(x.v[k] + (sasaran(p, x, k) - x.v[k]) * CONFIG.ALIR + (r() - 0.5) * 0.8, 0, 100)); });
    Object.keys(x.lain).forEach(function (n) { x.lain[n] = b1(clamp(x.lain[n] + ((NEGARA[n] || 50) - x.lain[n]) * 0.03 + (r() - 0.5) * 1.2, 10, 97)); });
    if (p.tahun !== x.kd.tahun) { x.kd = { tahun: p.tahun, k: kedudukan(x), lalu: x.kd.k }; if (pm) { ev.push({ jenis: 'legasi_kedudukan', mesej: '🏅 Kedudukan Malaysia di ASEAN ' + p.tahun + ': nombor ' + x.kd.k + ' (tahun lalu ' + x.kd.lalu + ').' }); } }
    if (p.tahun > (x.tahunDana || 0)) { x.tahunDana = p.tahun; x.dana = Math.min(CONFIG.DANA.had, b1(x.dana + CONFIG.DANA.setahun)); }
    /* projek terus berjalan walaupun PM bertukar */ var siapNama = '';
    x.projek = x.projek.filter(function (j) {
      var z = cari(PROJEK, j.id), kos = z ? z.kos * (1 - CONFIG.DANA.mulaKadar) / z.bulan * (CARA[j.cara].kos || 1) : 0; if (!z) { return false; }
      if (x.dana < kos) { if (pm && !j.henti) { ev.push({ jenis: 'legasi_pm', mesej: '🏗️ ' + z.nama + ' tergendala: dana pembangunan persekutuan habis.' }); } j.henti = true; return true; } j.henti = false;
      if (j.cara !== 'segera' && r() < CONFIG.LEWAT) { if (pm) { ev.push({ jenis: 'legasi_pm', mesej: '🏗️ ' + z.nama + ' lewat sebulan.' }); } return true; }
      x.dana = Math.max(0, b1(x.dana - kos * CARA[j.cara].kadar)); j.maju = b1(Math.min(100, j.maju + 100 / z.bulan * CARA[j.cara].kadar)); if (j.maju < 99.5) { return true; }
      x.siap[z.id] = idx(p); guna(x, z.kesan, true); if (pm) { siapNama = z.nama; kes.ip = (kes.ip || 0) + 60; kes.reputasi = (kes.reputasi || 0) + 2; ev.push({ jenis: 'legasi_projek', mesej: '🎉 ' + z.nama + ' siap dan dirasmikan oleh Perdana Menteri. Reputasi +2.' }); } return false;
    });
    if (x.tawar && idx(p) - x.tawar.idx >= CONFIG.PELABUR.luput) { x.tawar = null; }
    if (pm && !x.tawar && r() < CONFIG.PELABUR.peluang) { var L = PELABUR.filter(function (z) { return !x.fdi.some(function (f) { return f.id === z.id && p.tahun - f.tahun < 5; }); }), ids = []; while (ids.length < 3 && L.length) { ids.push(L.splice(Math.floor(r() * L.length), 1)[0].id); } if (ids.length) { x.tawar = { idx: idx(p), ids: ids }; ev.push({ jenis: 'legasi_pm', mesej: '💼 Pelabur asing menunggu rundingan. Buka Pejabat PM, bahagian Dunia.' }); } }
    /* penggal PM / MB */
    ['PM', 'MB'].forEach(function (jwt) {
      var kini = jwt === 'PM' ? pm : mb, a = x.penggal[jwt]; if (a && (!kini || a.kunci !== kunciPR(p) || (jwt === 'MB' && a.negeri !== negeriMB(p).negeri))) {
        if (idx(p) - a.mula >= 6) { var q = kira(p, x, jwt); q.ayat = ayat(q); x.rekod.push(q); x.papar = x.rekod.length; ev.push({ jenis: 'legasi_rekod', mesej: '📜 Rekod penggal ' + (jwt === 'PM' ? 'Perdana Menteri' : ketuaNegeri(p)) + ': gred ' + q.gred + ', skor ' + q.skor + '. ' + q.ayat }); } delete x.penggal[jwt];
      }
      if (kini && !x.penggal[jwt]) { x.penggal[jwt] = petik(p, x, jwt); }
    });
    x.rekod = x.rekod.slice(-12); x.fdi = x.fdi.slice(-60); simpan(x, kes, siapNama ? 'Projek negara siap: ' + siapNama : null); return { peristiwa: ev };
  }
  function ketuaNegeri(p) { var K = KB(); return K && K.labelKetua ? K.labelKetua(p) : 'Menteri Besar'; }

  function ringkasan(p) {
    var x = getL(p), m = KL().getKLN(p), ap = Number(p.ap) || 0, pu = purata(x.v);
    return { x: x, blok: KL().BLOK.map(function (b) { return { kod: b.kod, ikon: b.ikon, nama: b.nama, nilai: Math.round(m.hubungan[b.kod]) }; }), ap: ap, lawatBoleh: x.lawat !== idx(p) && ap >= CONFIG.LAWAT.ap, sebabPBB: sebabPBB(p, x), sebabOIC: sebabOIC(p, x), sebabSidang: sidangBuka(p, x),
      agenda: pilihanAgenda(p).map(function (a) { return Object.assign({ peluang: Math.round(peluangAgenda(p, a) * 100) }, a); }), tawaran: x.tawar ? x.tawar.ids.map(function (i) { var z = cari(PELABUR, i); return Object.assign({ pel: { biasa: Math.round(peluangPelabur(p, z, 'biasa') * 100), tempatan: Math.round(peluangPelabur(p, z, 'tempatan') * 100), cukai: Math.round(peluangPelabur(p, z, 'cukai') * 100) } }, z); }) : [], tawarBaki: x.tawar ? CONFIG.PELABUR.luput - (idx(p) - x.tawar.idx) : 0, rundingBoleh: x.runding !== idx(p) && ap >= CONFIG.PELABUR.ap,
      fdi: x.fdi.reduce(function (t, z) { return t + z.rm; }, 0), jadual: jadual(x), kedudukan: kedudukan(x), kd: x.kd, purata: Math.round(pu), ukuran: KU.map(function (k) { return { kod: k, ikon: UKURAN[k].ikon, nama: UKURAN[k].nama, nilai: Math.round(x.v[k]) }; }), dana: x.dana,
      projek: x.projek.map(function (j) { return Object.assign({ tapak: sebabTapak(p, x, j), kosTapak: kosTapak(cari(PROJEK, j.id), j), maju: Math.round(j.maju), henti: j.henti, cara: j.cara }, { def: cari(PROJEK, j.id) }); }), pilihan: PROJEK.filter(function (z) { return !x.projek.some(function (j) { return j.id === z.id; }); }).map(function (z) { return Object.assign({ mula: b1(z.kos * CONFIG.DANA.mulaKadar), sebab: sebabProjek(p, x, z), siap: !!x.siap[z.id] }, z); }), semasa: semasa(p), rekod: x.rekod.slice() };
  }
  /** Bilangan perkara yang menunggu (lencana sub-tab). */
  function menunggu(p) { if (!adalahPM(p) || !p.lpm) { return 0; } var x = getL(p); return (sidangBuka(p, x) ? 0 : 1) + (x.tawar ? 1 : 0) + (sebabPBB(p, x) ? 0 : 1) + (sebabOIC(p, x) ? 0 : 1) + (modul('MyPolitikPentasDunia', 'pentas-dunia.js') ? modul('MyPolitikPentasDunia', 'pentas-dunia.js').menunggu(p) : 0); }

  return { lawatTapak: lawatTapak, percepat: percepat, CONFIG: CONFIG, UKURAN: UKURAN, NEGARA: NEGARA, AGENDA: AGENDA, PELABUR: PELABUR, SYARAT: SYARAT, PROJEK: PROJEK, CARA: CARA, adalahPM: adalahPM, adalahMB: adalahMB, getL: getL, kedudukan: kedudukan, lawat: lawat, ucapPBB: ucapPBB, sidangOIC: sidangOIC, tahunOIC: tahunOIC, sidang: sidang, pilihanAgenda: pilihanAgenda, rundingPelabur: rundingPelabur,
    mulaProjek: mulaProjek, semasa: semasa, gred: gred, ayat: ayat, bonusKempen: bonusKempen, bonusWaris: bonusWaris, warisi: warisi, ketuaNegeri: ketuaNegeri, prosesBulan: prosesBulan, ringkasan: ringkasan, menunggu: menunggu };
});
/* js/pentas-dunia.js */
;/* ==========================================================================
   Nusa Politik — js/pentas-dunia.js   (v16.63, maklum balas baris 196, mockup dipersetujui)
   1. Majlis projek: pecah tanah (projek baru dilancarkan) dan perasmian (projek siap), untuk PM dan ketua kerajaan negeri.
   2. Perhimpunan Agung PBB: konflik dunia (negara rekaan), pujuk / pinda / bawa pulang rakyat, undi Malaysia, keputusan dan kesan.
   3. Ucapan PM di PBB: tiga pusingan pilihan; asas daripada legasi-pm.js ucapPBB().
   Paparan: js/pentas-dunia-ui.js. Pentas 3D: tools/dewan3d/dunia.mjs (paparan sahaja).
   State p.dunia = { majlis:{ kunci: idx }, konflik:{ t, a, b, bawa, mula, teg, rakyat, had, buat:{pujuk,pinda,bawa}, undi, kira:{s,b,k}, lulus, reda, tamat } | null, akhir, bil, rekod:[] }
   ANDAIAN: semua negara dalam konflik, angka undi dan kesan ialah rekaan permainan. Usul lulus dengan dua pertiga daripada undi setuju dan bantah.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPentasDunia = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function KL() { return modul('MyPolitikKLN', 'kln.js'); }
  function LG() { return modul('MyPolitikLegasiPM', 'legasi-pm.js'); }
  function PN() { return modul('MyPolitikPrestasi', 'prestasi.js'); }
  function salin(o) { return o === undefined ? undefined : JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(o) { return (o && o.rng) || Math.random; }

  var CONFIG = {
    PELUANG: 0.1, JEDA: 12, BUKA: 3, JUMLAH: 193, SETUJU: [96, 124], BANTAH: [44, 62], BULAN_DAGANG: -1, INFLASI: 0.1, TAMAT: 8, REDA: { lulus: 0.65, gagal: 0.2 },
    PUJUK: { ap: 2, undi: 6 }, PINDA: { ap: 1, undi: 8, musuh: -2 }, BAWA: { ap: 1, pop: 3 }, KECUALI: { semua: -1 }, ABAI: { kedudukan: -2 }, LULUS: { kedudukan: 5, dagang: 3, ip: 20 }, SELISIH: { kedudukan: 1, ip: 10 },
    TEPUK: { asas: 20, sepadan: 10, tinggi: 70, rendah: 45, bonus: 2 }
  };
  /* kawan / lawan: blok yang bersetuju / membantah usul. */
  var KONFLIK = [
    { t: 'gencatan', ikon: '🕊️', usul: 'Gencatan senjata segera dan bantuan makanan', setuju: { asean: 4, oic: 5, timur: -6 }, bantah: { timur: 6, oic: -8, pop: -3 }, pendirian: { asean: 's', oic: 's', barat: 'x', timur: 'b' } },
    { t: 'sekatan', ikon: '🚫', usul: 'Sekatan senjata terhadap kedua-dua negara', setuju: { barat: 5, asean: 2, timur: -4 }, bantah: { timur: 5, barat: -6, pop: -1 }, pendirian: { asean: 's', oic: 'x', barat: 's', timur: 'b' } },
    { t: 'pengaman', ikon: '🪖', usul: 'Hantar pasukan pengaman antarabangsa', setuju: { oic: 6, barat: 2, asean: -2 }, bantah: { asean: 3, oic: -7, pop: -2 }, pendirian: { asean: 'x', oic: 's', barat: 's', timur: 'x' } },
    { t: 'pelarian', ikon: '⛺', usul: 'Buka laluan selamat untuk pelarian perang', setuju: { oic: 5, barat: 3, timur: -3 }, bantah: { timur: 3, oic: -6, pop: -2 }, pendirian: { asean: 's', oic: 's', barat: 's', timur: 'x' } }
  ];
  var NEGARA = ['Velmora', 'Astovia', 'Karsenia', 'Tirvana', 'Oskaria', 'Lumeros', 'Belmarta', 'Zentara'], PEMBAWA = ['Nordia', 'Halvania', 'Cordelis'];
  var TINDAK = ['pujuk', 'pinda', 'bawa'], UNDI = ['setuju', 'kecuali', 'bantah'];
  var MAJLIS = {
    pecah: [{ id: 'ringkas', ikon: '🪏', nama: 'Majlis ringkas', ap: 0 }, { id: 'penduduk', ikon: '🎪', nama: 'Bersama penduduk', ap: 1, pop: 2 }, { id: 'besar', ikon: '🎆', nama: 'Besar-besaran', ap: 2, pop: 4, risiko: 0.3, rep: -2 }],
    siap: [{ id: 'sendiri', ikon: '👤', nama: 'Anda sendiri', pop: 3 }, { id: 'menteri', ikon: '🧑‍💼', nama: 'Menteri berkaitan', setia: 4 }, { id: 'pekerja', ikon: '👷', nama: 'Wakil pekerja', reputasi: 2 }]
  };
  var UCAP = [
    { soal: 'Apa anda kata?', pilihan: [{ id: 'aman', ikon: '🕊️', nama: 'Keamanan dan hak rakyat', tepuk: 20, kesan: { oic: 4, barat: -1 } }, { id: 'iklim', ikon: '🌿', nama: 'Iklim dan negara membangun', tepuk: 16, kesan: { asean: 3 } }, { id: 'dagang', ikon: '💼', nama: 'Perdagangan yang adil', tepuk: 12, kesan: { barat: 3, timur: 3 } }] },
    { soal: 'Bagaimana nada anda?', pilihan: [{ id: 'tegas', ikon: '📢', nama: 'Tegas dan lantang', tepuk: 20, kesan: { pop: 3, barat: -2 } }, { id: 'tenang', ikon: '🤝', nama: 'Tenang dan mengajak', tepuk: 14, kesan: { semua: 1 } }, { id: 'kisah', ikon: '📖', nama: 'Ceritakan kisah seorang rakyat', tepuk: 17, kesan: { pop: 2 } }] },
    { soal: 'Apa janji Malaysia?', pilihan: [{ id: 'pasukan', ikon: '🪖', nama: 'Hantar pasukan pengaman', tepuk: 20, kesan: { kedudukan: 2, asean: -1 } }, { id: 'bantuan', ikon: '📦', nama: 'Dana bantuan makanan', tepuk: 17, kesan: { oic: 2 } }, { id: 'tiada', ikon: '🙏', nama: 'Ajakan sahaja, tanpa janji', tepuk: 8, kesan: {} }] }
  ];

  function getD(p) { var d = p && p.dunia && typeof p.dunia === 'object' ? salin(p.dunia) : {}; d.majlis = d.majlis || {}; d.konflik = d.konflik || null; d.rekod = Array.isArray(d.rekod) ? d.rekod : []; d.bil = d.bil || 0; return d; }
  function def(k) { return KONFLIK.filter(function (z) { return z.t === k.t; })[0] || KONFLIK[0]; }
  function peranan(p) { var L = LG(); return !p || p.tamat ? '' : L && L.adalahPM(p) ? 'PM' : KL() && KL().aktif(p) ? 'KLN' : ''; }
  function lpop(n) { var K = KB(); if (K && K.laras && n) { K.laras({ pop: n }); } }
  function laras(m, x) {
    if (x.kedudukan) { m.diplomaticStanding = clamp(Math.round(m.diplomaticStanding + x.kedudukan), 0, 100); } if (x.dagang) { m.tradeIndex = clamp(Math.round(m.tradeIndex + x.dagang), 0, 100); }
    Object.keys(m.hubungan).forEach(function (b) { m.hubungan[b] = clamp(Math.round(m.hubungan[b] + (x[b] || 0) + (x.semua || 0)), 0, 100); }); return m;
  }
  function simpan(p, d, kesan, log, patch) { return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: Object.assign({ dunia: d }, patch || {}), log: log ? { tindakan: 'pentas_dunia', nama: log, peringkat: 'ahli' } : undefined }); }

  /* ---------- 1. majlis projek ---------- */
  function projek(p, id) {
    var L = LG(), P = PN(), q; if (!p || p.tamat) { return null; }
    if (L && L.adalahPM(p)) { q = L.PROJEK.filter(function (z) { return z.id === id; })[0]; var x = L.getL(p); return q ? { def: q, pm: true, jalan: x.projek.some(function (j) { return j.id === id; }), siap: x.siap[id] || 0, kos: 'RM ' + q.kos + ' bilion' } : null; }
    var r = null; try { r = P && P.ringkasan(p); } catch (e) { r = null; } if (!r || r.peranan !== 'ketua') { return null; } q = P.PROJEK.filter(function (z) { return z.id === id; })[0]; if (!q) { return null; }
    var s = p.prestasi || {}; return { def: q, pm: false, jalan: (s.projek || []).some(function (j) { return j.id === id; }), siap: (s.siap || {})[id] || 0, kos: '' };
  }
  function kunciM(jenis, id, z, p) { return jenis + ':' + id + ':' + (jenis === 'siap' ? z.siap : idx(p)); }
  /** Data majlis atau null jika tidak berkenaan / sudah dibuat. */
  function majlis(p, jenis, id) {
    var z = projek(p, id), d = getD(p); if (!z || !MAJLIS[jenis]) { return null; } if (jenis === 'pecah' ? !z.jalan : !z.siap || idx(p) - z.siap > 3) { return null; } var kn = kunciM(jenis, id, z, p); if (d.majlis[kn]) { return null; }
    return { jenis: jenis, id: id, nama: z.def.nama, ikon: z.def.ikon, bulan: z.def.bulan, kos: z.kos, pm: z.pm, kunci: kn, pilihan: MAJLIS[jenis].map(function (c) { return Object.assign({}, c, { nama: c.id === 'menteri' && !z.pm ? 'EXCO berkaitan' : c.nama, sebab: (Number(p.ap) || 0) < (c.ap || 0) ? 'AP tidak mencukupi.' : '' }); }) };
  }
  /** Projek yang baru siap dan belum dirasmikan. */
  function menungguRasmi(p) { var L = LG(), l = L && L.adalahPM(p) ? Object.keys(L.getL(p).siap) : p && p.prestasi && p.prestasi.siap ? Object.keys(p.prestasi.siap) : []; return l.map(function (id) { return majlis(p, 'siap', id); }).filter(Boolean); }
  function adakan(jenis, id, pilih, o) {
    var p = S().loadPlayer(), m = majlis(p, jenis, id), c = m && m.pilihan.filter(function (z) { return z.id === pilih; })[0]; if (!c) { return { ok: false, ralat: 'Majlis ini sudah tamat.' }; } if (c.sebab) { return { ok: false, ralat: c.sebab }; }
    var d = getD(p), kes = { ap: -(c.ap || 0), reputasi: c.reputasi || 0 }, patch = {}, kritik = !!(c.risiko && rng(o)() < c.risiko), ms = []; d.majlis[m.kunci] = idx(p); Object.keys(d.majlis).forEach(function (k) { if (idx(p) - d.majlis[k] > 24) { delete d.majlis[k]; } });
    if (kritik) { kes.reputasi += c.rep; } if (c.setia) { if (m.pm && p.jemaah) { patch.jemaah = Object.assign(salin(p.jemaah), { kesetiaan: clamp((Number(p.jemaah.kesetiaan) || 50) + c.setia, 0, 100) }); ms.push('Kesetiaan Kabinet +' + c.setia); } else { kes.kesetiaan = { ajk: c.setia }; ms.push('Sokongan AJK +' + c.setia); } }
    var r = simpan(p, d, kes, (jenis === 'pecah' ? 'Majlis pecah tanah: ' : 'Majlis perasmian: ') + m.nama, patch); if (!r.ok) { return r; } if (c.pop) { lpop(c.pop); ms.unshift('Populariti +' + c.pop); } if (c.reputasi) { ms.push('Reputasi +' + c.reputasi); }
    return { ok: true, kritik: kritik, mesej: (jenis === 'pecah' ? 'Projek dimulakan.' : 'Projek dirasmikan.') + (ms.length ? ' ' + ms.join('. ') + '.' : '') + (kritik ? ' Majlis dikritik membazir: Reputasi ' + c.rep + '.' : '') };
  }

  /* ---------- 2. konflik dan undian PBB ---------- */
  function mulaKonflik(p, d, r) {
    var l = NEGARA.slice(), a = l.splice(Math.floor(r() * l.length), 1)[0], b = l[Math.floor(r() * l.length)], t = KONFLIK[(d.bil + Math.floor(r() * 2)) % KONFLIK.length].t; d.bil += 1; d.akhir = idx(p);
    d.konflik = { t: t, a: a, b: b, bawa: PEMBAWA[Math.floor(r() * PEMBAWA.length)], mula: idx(p), sejak: 2 + Math.floor(r() * 5), teg: 58 + Math.floor(r() * 20), rakyat: 80 + Math.floor(r() * 40) * 10, buat: {}, undi: null }; return d.konflik;
  }
  function semak(p, kod) {
    var d = getD(p), k = d.konflik; if (!peranan(p)) { return 'Hanya Perdana Menteri atau Menteri Luar Negeri.'; } if (!k || k.undi) { return 'Tiada usul untuk diundi.'; }
    if (!kod) { return ''; } if (k.buat[kod]) { return 'Sudah dibuat.'; } return (Number(p.ap) || 0) < CONFIG[kod.toUpperCase()].ap ? 'AP tidak mencukupi.' : '';
  }
  function tindak(kod) {
    var p = S().loadPlayer(); if (TINDAK.indexOf(kod) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } var e = semak(p, kod); if (e) { return { ok: false, ralat: e }; } var d = getD(p), C = CONFIG[kod.toUpperCase()]; d.konflik.buat[kod] = true;
    var r = simpan(p, d, { ap: -C.ap }, 'PBB: ' + { pujuk: 'pujuk negara ASEAN', pinda: 'pinda usul', bawa: 'bawa pulang rakyat' }[kod]); if (!r.ok) { return r; } if (C.pop) { lpop(C.pop); }
    return { ok: true, mesej: kod === 'bawa' ? d.konflik.rakyat + ' rakyat Malaysia dibawa pulang dengan selamat. Populariti +' + C.pop + '.' : kod === 'pujuk' ? 'Negara ASEAN sedia mengikut undi Malaysia.' : 'Usul dipinda supaya lebih ramai boleh menerimanya.' };
  }
  function kesanUndi(k, v) { var D = def(k), x = Object.assign({}, v === 'kecuali' ? CONFIG.KECUALI : D[v]); if (k.buat.pinda && v === 'setuju') { Object.keys(x).forEach(function (b) { if (x[b] < 0) { x[b] = Math.max(x[b], CONFIG.PINDA.musuh); } }); } return x; }
  function undi(v, o) {
    var p = S().loadPlayer(), e = semak(p), C = CONFIG, r = rng(o); if (UNDI.indexOf(v) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (e) { return { ok: false, ralat: e }; }
    var d = getD(p), k = d.konflik, s = C.SETUJU[0] + Math.floor(r() * (C.SETUJU[1] - C.SETUJU[0] + 1)), b = C.BANTAH[0] + Math.floor(r() * (C.BANTAH[1] - C.BANTAH[0] + 1)), pj = k.buat.pujuk ? C.PUJUK.undi : 0;
    if (k.buat.pinda) { s += C.PINDA.undi; b -= C.PINDA.undi; } if (v === 'setuju') { s += 1 + pj; } else if (v === 'bantah') { b += 1 + pj; s -= pj; }
    k.undi = v; k.kira = { s: s, b: b, k: C.JUMLAH - s - b }; k.lulus = s >= 2 * b; k.reda = r() < (k.lulus ? C.REDA.lulus : C.REDA.gagal); k.idxUndi = idx(p); k.teg0 = k.teg; k.teg = clamp(k.teg + (k.lulus ? -27 : 8), 5, 100);
    var x = kesanUndi(k, v), m = salin(KL().getKLN(p)), menang = (v === 'setuju' && k.lulus) || (v === 'bantah' && !k.lulus), T = menang ? C.LULUS : C.SELISIH; x.kedudukan = v === 'kecuali' ? 0 : T.kedudukan; laras(m, x); k.kesan = x;
    d.rekod = d.rekod.concat([{ tahun: p.tahun, a: k.a, b: k.b, t: k.t, v: v, lulus: k.lulus }]).slice(-12);
    var h = simpan(p, d, { ip: v === 'kecuali' ? 0 : T.ip }, 'Undi Malaysia di PBB: ' + v, { kln: m }); if (!h.ok) { return h; } lpop(x.pop);
    return { ok: true, lulus: k.lulus, konflik: salin(k), kesan: x, mesej: k.lulus ? 'Usul diluluskan.' : 'Usul gagal mendapat dua pertiga undi.' };
  }

  /* ---------- 3. ucapan ---------- */
  function sepadan(p, a) { var r = getD(p).rekod.slice(-1)[0]; return !!(r && r.v === 'setuju' && a === 'aman'); }
  function tepukan(p, l) { var n = CONFIG.TEPUK.asas; l.forEach(function (id, i) { var c = UCAP[i] && UCAP[i].pilihan.filter(function (z) { return z.id === id; })[0]; if (c) { n += c.tepuk; } }); return clamp(n + (sepadan(p, l[0]) ? CONFIG.TEPUK.sepadan : 0), 0, 100); }
  function ucap(l) {
    var p = S().loadPlayer(), L = LG(); if (!Array.isArray(l) || l.length !== 3 || !l.every(function (id, i) { return UCAP[i].pilihan.some(function (z) { return z.id === id; }); })) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var t = tepukan(p, l), r = L.ucapPBB(); if (!r.ok) { return r; } p = S().loadPlayer(); var x = {}; l.forEach(function (id, i) { var c = UCAP[i].pilihan.filter(function (z) { return z.id === id; })[0].kesan; Object.keys(c).forEach(function (k) { x[k] = (x[k] || 0) + c[k]; }); });
    var T = CONFIG.TEPUK, tb = t >= T.tinggi ? T.bonus : t < T.rendah ? -T.bonus : 0; x.kedudukan = (x.kedudukan || 0) + tb; var m = laras(salin(KL().getKLN(p)), x), h = S().applyEffects({}, { kiraTindakan: false, patch: { kln: m } }); if (!h.ok) { return h; } lpop(x.pop);
    return { ok: true, tepuk: t, kesan: x, mesej: t >= T.tinggi ? 'Seluruh dewan bangun bertepuk tangan.' : t < T.rendah ? 'Tepukan dewan hambar.' : 'Ucapan anda diterima baik.' };
  }

  /* ---------- bulanan ---------- */
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = [], r = rng(o); if (!p || p.tamat) { return { peristiwa: ev }; } var j = peranan(p); if (!p.dunia && !j) { return { peristiwa: ev }; } var d = getD(p), k = d.konflik, patch = {}, C = CONFIG; if (d.idx === idx(p)) { return { peristiwa: ev }; } d.idx = idx(p);
    if (k) {
      var nm = k.a + ' dan ' + k.b, n = idx(p) - k.mula, m = j ? salin(KL().getKLN(p)) : null;
      if (k.undi && (k.reda || n >= C.TAMAT)) { d.konflik = null; d.akhir = idx(p); if (m) { laras(m, { dagang: C.LULUS.dagang }); ev.push({ jenis: 'pbb_tamat', mesej: '🕊️ Perang antara ' + nm + ' sudah tamat. Dagangan +' + C.LULUS.dagang + '.' }); } }
      else {
        if (!k.undi && (n >= C.BUKA || !j)) { k.undi = 'kecuali'; k.abai = true; k.lulus = r() < 0.5; k.reda = r() < (k.lulus ? C.REDA.lulus : C.REDA.gagal); k.kira = null; if (m) { laras(m, C.ABAI); ev.push({ jenis: 'pentas_dunia', mesej: '🗳️ Malaysia tidak mengundi di PBB. Kedudukan diplomatik ' + C.ABAI.kedudukan + '.' }); } }
        if (m) { laras(m, { dagang: C.BULAN_DAGANG }); if (p.mof && typeof p.mof === 'object' && isFinite(Number(p.mof.inflationRate))) { patch.mof = Object.assign(salin(p.mof), { inflationRate: Math.round((Number(p.mof.inflationRate) + C.INFLASI) * 10) / 10 }); } }
      }
      if (m) { patch.kln = m; }
    } else if (j && idx(p) - (d.akhir || idx(p) - C.JEDA) >= C.JEDA && r() < C.PELUANG) { k = mulaKonflik(p, d, r); ev.push({ jenis: 'pbb_usul', mesej: '🌐 Perang meletus antara ' + k.a + ' dan ' + k.b + '. PBB meminta Malaysia mengundi dalam ' + C.BUKA + ' bulan.' }); }
    simpan(p, d, {}, null, patch); return { peristiwa: ev };
  }
  function ringkasan(p) {
    var d = getD(p), k = d.konflik, D = k ? def(k) : null; return { peranan: peranan(p), rekod: d.rekod, konflik: k ? Object.assign({}, k, { ikon: D.ikon, usul: D.usul, pendirian: D.pendirian, baki: Math.max(0, CONFIG.BUKA - (idx(p) - k.mula)), semak: TINDAK.reduce(function (o, z) { o[z] = semak(p, z); return o; }, {}), pilihan: UNDI.map(function (v) { return { id: v, kesan: kesanUndi(k, v) }; }) }) : null };
  }
  function menunggu(p) { var k = p && p.dunia && p.dunia.konflik; var RQ = modul('MyPolitikResolusiPBB', 'resolusi-pbb.js'); return (k && !k.undi && peranan(p) ? 1 : 0) + (RQ ? RQ.menunggu(p) : 0); }
  return { CONFIG: CONFIG, KONFLIK: KONFLIK, UCAP: UCAP, MAJLIS: MAJLIS, NEGARA: NEGARA, laras: laras, getD: getD, peranan: peranan, projek: projek, majlis: majlis, menungguRasmi: menungguRasmi, adakan: adakan, mulaKonflik: mulaKonflik, semak: semak, tindak: tindak, undi: undi, tepukan: tepukan, ucap: ucap, prosesBulan: prosesBulan, ringkasan: ringkasan, menunggu: menunggu };
});
/* js/resolusi-pbb.js */
;/* ==========================================================================
   Nusa Politik — js/resolusi-pbb.js   (v17.30, maklum balas baris 229, mockup v17-resolusi-pbb dipersetujui)
   🌐 Malaysia di PBB, untuk Perdana Menteri dan Menteri Luar Negeri.
     1. Resolusi sendiri: sekali setahun (3 AP), 3 bulan mencari penaja, kemudian undian 193 negara (perlu dua kali ganda undi bantah).
     2. Kerusi tidak tetap Majlis Keselamatan: kedudukan diplomatik 60 ke atas, kempen 12 bulan, perlu 129 undi, 2 tahun.
     3. Sebagai anggota: usul Majlis (15 undi, perlu 9, lima kuasa besar rekaan boleh veto) dan hutang undi.
     4. Krisis dengan negara rekaan: nota bantahan, sekatan dagangan, putus hubungan atau pasukan pengaman. Tiada isytihar perang.
   State p.pbb = { tahun, res, kerusi, usul, krisis, hutang, jeda, hasil, rekod:[], idx }
   ANDAIAN: semua negara lain, angka undi dan kesan ialah rekaan permainan. Kos RM juta daripada dana Wisma Putra (p.kln.dana).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikResolusiPBB = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KL() { return modul('MyPolitikKLN', 'kln.js'); }
  function PD() { return modul('MyPolitikPentasDunia', 'pentas-dunia.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function lpop(n) { var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.laras && n) { K.laras({ pop: n }); } }
  var CONFIG = {
    RES: { ap: 3, bulan: 3, hingar: 6, lulus: { kedudukan: 8, ip: 25 }, gagal: { kedudukan: -3 }, BUAT: { asean: { ikon: '📞', nama: 'Hubungi blok ASEAN', ap: 1, naik: 6 }, lawat: { ikon: '🛫', nama: 'Lawatan rasmi mencari penaja', ap: 2, dana: 40, naik: 9 }, lembut: { ikon: '✂️', nama: 'Lembutkan ayat usul', ap: 1, naik: 8, sekali: true } } },
    KERUSI: { ap: 3, syarat: 60, bulan: 12, perlu: 129, penggal: 24, jeda: 24, hingar: 6, menang: { kedudukan: 6, ip: 40 }, kalah: { kedudukan: -2 }, BUAT: { lobi: { ikon: '☎️', nama: 'Lobi wakil tetap', ap: 1, naik: 2 }, tukar: { ikon: '🤝', nama: 'Tukar undi dengan negara lain', ap: 1, naik: 4, hutang: 1 }, bantu: { ikon: '📦', nama: 'Tawar bantuan pembangunan', dana: 60, naik: 6 } } },
    USUL: { peluang: 0.35, tempoh: 2, veto: 0.35, perlu: 9, abai: { kedudukan: -2 }, hutang: { kedudukan: -4 } },
    KRISIS: { peluang: 0.03, tempoh: 3, jeda: 18, abai: { pop: -3, kedudukan: -1 } }
  };
  var RESOLUSI = [
    { id: 'damai', ikon: '🕊️', nama: 'Gencatan senjata dan bantuan makanan', kesan: { oic: 5, timur: -4 } }, { id: 'iklim', ikon: '🌿', nama: 'Dana iklim negara membangun', kesan: { asean: 4, barat: -2 } },
    { id: 'makanan', ikon: '🍚', nama: 'Rizab makanan dunia', kesan: { asean: 3, oic: 2 } }, { id: 'laut', ikon: '🌊', nama: 'Hak nelayan di laut lepas', kesan: { asean: 2, timur: -3 } }
  ];
  var MAJLIS = [
    { id: 'sekat', ikon: '🚫', nama: 'Sekatan terhadap {n}', sokong: { barat: 5, timur: -5 }, bantah: { timur: 4, barat: -5 } }, { id: 'pengaman', ikon: '🪖', nama: 'Hantar pasukan pengaman ke {n}', sokong: { oic: 4, timur: -2 }, bantah: { timur: 3, oic: -5 } },
    { id: 'bantuan', ikon: '📦', nama: 'Laluan bantuan makanan ke {n}', sokong: { oic: 4, asean: 2 }, bantah: { oic: -6, pop: -2 } }, { id: 'siasat', ikon: '🔎', nama: 'Siasatan bebas di {n}', sokong: { barat: 4, asean: -2 }, bantah: { asean: 2, barat: -4 } }
  ];
  var KRISIS = [{ id: 'laut', ikon: '🌊', nama: 'Kapal {n} memasuki perairan Malaysia' }, { id: 'nelayan', ikon: '🎣', nama: 'Nelayan Malaysia ditahan oleh {n}' }, { id: 'duta', ikon: '🏢', nama: 'Kedutaan Malaysia di {n} diceroboh' }];
  var JAWAB = { nota: { ikon: '📜', nama: 'Hantar nota bantahan', ap: 1, kesan: { kedudukan: 1 } }, sekatan: { ikon: '🚫', nama: 'Sekatan dagangan', kesan: { pop: 3, dagang: -4 } }, putus: { ikon: '🔌', nama: 'Putus hubungan diplomatik', kesan: { pop: 4, kedudukan: -5 } }, pengaman: { ikon: '🪖', nama: 'Minta pasukan pengaman PBB', dana: 80, kesan: { kedudukan: 4 } } };
  var NEGARA = ['Velmora', 'Astovia', 'Karsenia', 'Tirvana', 'Oskaria', 'Lumeros', 'Belmarta', 'Zentara'], KUASA = ['Nordia', 'Halvania', 'Cordelis', 'Ostermark', 'Valdris'], PESAING = ['Lumeros', 'Oskaria', 'Belmarta'];
  function get(p) { var x = p && p.pbb && typeof p.pbb === 'object' ? salin(p.pbb) : {}; x.rekod = Array.isArray(x.rekod) ? x.rekod : []; x.hutang = Number(x.hutang) || 0; return x; }
  function peranan(p) { var D = PD(); return D ? D.peranan(p) : ''; }
  function kln(p) { return salin(KL().getKLN(p)); }
  function taraf(p) { return Number(KL().getKLN(p).diplomaticStanding) || 0; }
  function rng(o, p, g) { return (o && o.rng) || S().rngBerbenih(String(p.id) + '|pbbres|' + idx(p) + '|' + g); }
  function cukup(p, B) { return (Number(p.ap) || 0) < (B.ap || 0) ? 'AP tidak mencukupi.' : B.dana && (Number(KL().getKLN(p).dana) || 0) < B.dana ? 'Dana Wisma Putra tidak mencukupi.' : ''; }
  function simpan(p, x, kes, o) {
    o = o || {}; var m = null, patch = { pbb: x }, kesan = o.kesan || {}; if (o.dana || o.kesan) { m = kln(p); if (o.dana) { m.dana = Math.max(0, (Number(m.dana) || 0) - o.dana); } PD().laras(m, kesan); patch.kln = m; }
    var h = S().applyEffects(kes || {}, { kiraTindakan: !!o.main, patch: patch, log: o.log ? { tindakan: 'pbb_resolusi', nama: o.log, peringkat: 'ahli' } : undefined }); if (h.ok && kesan.pop) { lpop(kesan.pop); } return h;
  }
  function jawab(h, m) { return h.ok ? { ok: true, mesej: m } : { ok: false, ralat: h.ralat }; }
  var BUKAN = 'Hanya Perdana Menteri atau Menteri Luar Negeri.';

  /* ---------- 1. resolusi ---------- */
  function semakRes(p) { var x = get(p); if (!peranan(p)) { return BUKAN; } if (x.res) { return 'Satu resolusi pada satu masa.'; } if (x.tahun === parseInt(p.tahun, 10)) { return 'Sekali setahun.'; } return cukup(p, CONFIG.RES); }
  function kemuka(id) {
    var p = S().loadPlayer(), e = semakRes(p), d = RESOLUSI.filter(function (z) { return z.id === id; })[0]; if (e || !d) { return { ok: false, ralat: e || 'Pilihan tidak sah.' }; } var x = get(p); x.tahun = parseInt(p.tahun, 10);
    x.res = { id: id, mula: idx(p), sok: clamp(Math.round(34 + taraf(p) * 0.25), 30, 60), buat: {} }; return jawab(simpan(p, x, { ap: -CONFIG.RES.ap }, { main: true, log: 'Resolusi PBB: ' + d.nama }), 'Resolusi dikemukakan. Cari penaja dalam ' + CONFIG.RES.bulan + ' bulan.');
  }
  function semakBuat(p, jenis, k) {
    var x = get(p), z = jenis === 'res' ? x.res : x.kerusi && x.kerusi.fasa === 'kempen' ? x.kerusi : null, B = CONFIG[jenis === 'res' ? 'RES' : 'KERUSI'].BUAT[k]; if (!peranan(p)) { return BUKAN; } if (!z || !B) { return 'Pilihan tidak sah.'; }
    if (B.sekali && z.buat[k]) { return 'Sudah dibuat.'; } if (z.buat[k] === idx(p)) { return 'Sudah dibuat bulan ini.'; } return cukup(p, B);
  }
  function buat(jenis, k) {
    var p = S().loadPlayer(), e = semakBuat(p, jenis, k); if (e) { return { ok: false, ralat: e }; } var x = get(p), z = jenis === 'res' ? x.res : x.kerusi, B = CONFIG[jenis === 'res' ? 'RES' : 'KERUSI'].BUAT[k]; z.buat[k] = idx(p); z.sok = clamp(z.sok + B.naik, 0, 95); if (B.hutang) { x.hutang += B.hutang; }
    return jawab(simpan(p, x, { ap: -(B.ap || 0) }, { main: true, dana: B.dana, log: 'PBB: ' + B.nama }), 'Sokongan kini ' + z.sok + '%.');
  }
  /** Undian 193 negara daripada sokongan (%). */
  function kiraUndi(n, r) { var s = Math.round(193 * (0.2 + n * 0.0055)), k = Math.round(193 * (0.1 + r() * 0.07)); s = Math.min(s, 185); k = Math.min(k, 193 - s); return { s: s, b: 193 - s - k, k: k }; }
  /* ---------- 2. kerusi ---------- */
  function semakKerusi(p) { var x = get(p); if (!peranan(p)) { return BUKAN; } if (x.kerusi) { return 'Sedang berjalan.'; } if (x.jeda && idx(p) < x.jeda) { return 'Boleh bertanding lagi dalam ' + (x.jeda - idx(p)) + ' bulan.'; } if (taraf(p) < CONFIG.KERUSI.syarat) { return 'Perlu kedudukan diplomatik ' + CONFIG.KERUSI.syarat + ' ke atas.'; } return cukup(p, CONFIG.KERUSI); }
  function tanding() {
    var p = S().loadPlayer(), e = semakKerusi(p); if (e) { return { ok: false, ralat: e }; } var x = get(p), r = rng(null, p, 'pesaing'); x.kerusi = { fasa: 'kempen', mula: idx(p), sok: clamp(Math.round(20 + taraf(p) * 0.4), 30, 58), buat: {}, lawan: PESAING[Math.floor(r() * PESAING.length)] };
    return jawab(simpan(p, x, { ap: -CONFIG.KERUSI.ap }, { main: true, log: 'Malaysia bertanding kerusi Majlis Keselamatan' }), 'Kempen kerusi Majlis Keselamatan bermula: ' + CONFIG.KERUSI.bulan + ' bulan.');
  }
  function defM(u) { return MAJLIS.filter(function (z) { return z.id === u.id; })[0] || MAJLIS[0]; }
  function namaN(d, n) { return d.nama.replace('{n}', n); }
  function undiMajlis(v, o) {
    var p = S().loadPlayer(), x = get(p), u = x.usul; if (!peranan(p)) { return { ok: false, ralat: BUKAN }; } if (!u || ['sokong', 'kecuali', 'bantah'].indexOf(v) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var h = putus(p, x, v, rng(o, p, 'majlis')); return h.ok ? h : { ok: false, ralat: h.ralat };
  }
  function putus(p, x, v, r) {
    var u = x.usul, d = defM(u), n = 7 + Math.floor(r() * 5) + (v === 'sokong' ? 1 : v === 'bantah' ? -1 : 0), veto = !!u.veto && r() < 0.6, lulus = n >= CONFIG.USUL.perlu && !veto, k = v === 'kecuali' ? { kedudukan: -1 } : v === 'abai' ? Object.assign({}, CONFIG.USUL.abai) : Object.assign({}, d[v]), mungkir = false;
    if (u.hutang) { x.hutang = Math.max(0, x.hutang - 1); if (v !== 'sokong') { mungkir = true; k.kedudukan = (k.kedudukan || 0) + CONFIG.USUL.hutang.kedudukan; } } if ((v === 'sokong' && lulus) || (v === 'bantah' && !lulus)) { k.kedudukan = (k.kedudukan || 0) + 1; }
    x.usul = null; x.rekod = x.rekod.concat([{ t: p.tahun, j: 'majlis', n: namaN(d, u.negara), v: v, ok: lulus }]).slice(-10); var h = simpan(p, x, v === 'abai' ? {} : { ip: 5 }, { kesan: k, log: 'Majlis Keselamatan: ' + namaN(d, u.negara) });
    return h.ok ? { ok: true, lulus: lulus, veto: veto, undi: n, kesan: k, mungkir: mungkir, mesej: (veto ? 'Usul gagal: ' + u.veto + ' menggunakan veto.' : lulus ? 'Usul diluluskan dengan ' + n + ' daripada 15 undi.' : 'Usul gagal: ' + n + ' daripada 15 undi.') + (mungkir ? ' Anda memungkiri janji undi.' : '') } : h;
  }
  /* ---------- 4. krisis ---------- */
  function defK(k) { return KRISIS.filter(function (z) { return z.id === k.id; })[0] || KRISIS[0]; }
  function semakKrisis(p, j) { var x = get(p), J = JAWAB[j]; return !peranan(p) ? BUKAN : !x.krisis || !J ? 'Pilihan tidak sah.' : cukup(p, J); }
  function jawabKrisis(j) {
    var p = S().loadPlayer(), e = semakKrisis(p, j), J = JAWAB[j]; if (e) { return { ok: false, ralat: e }; } var x = get(p), d = defK(x.krisis), n = namaN(d, x.krisis.negara); x.krisis = null; x.krisisAkhir = idx(p); x.rekod = x.rekod.concat([{ t: p.tahun, j: 'krisis', n: n, v: j, ok: true }]).slice(-10);
    return jawab(simpan(p, x, { ap: -(J.ap || 0) }, { main: true, dana: J.dana, kesan: J.kesan, log: J.nama + ': ' + n }), 'Krisis ditangani: ' + J.nama + '.');
  }
  /* ---------- bulanan ---------- */
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = [], j; if (!p || p.tamat) { return { peristiwa: ev }; } j = peranan(p); if (!p.pbb && !j) { return { peristiwa: ev }; } var x = get(p), i = idx(p), r = rng(o, p, 'bulan'), C = CONFIG, kesan = {}, kes = {}, ubah = false, kata = function (m, t) { ev.push({ jenis: t || 'pbb_resolusi', mesej: m }); }; if (x.idx === i) { return { peristiwa: ev }; } x.idx = i;
    function tambah(k) { Object.keys(k).forEach(function (z) { if (z === 'ip') { kes.ip = (kes.ip || 0) + k.ip; } else { kesan[z] = (kesan[z] || 0) + k[z]; } }); ubah = true; }
    if (x.res && !j) { x.res = null; ubah = true; }
    if (x.res && i >= x.res.mula + C.RES.bulan) {
      var q = x.res, d = RESOLUSI.filter(function (z) { return z.id === q.id; })[0], u = kiraUndi(clamp(q.sok + (r() * 2 - 1) * C.RES.hingar, 0, 100), r), ok = u.s >= 2 * u.b, kd = Object.assign({}, d.kesan); if (q.buat.lembut) { Object.keys(kd).forEach(function (z) { kd[z] = Math.round(kd[z] / 2); }); } if (ok) { tambah(kd); } tambah(ok ? C.RES.lulus : C.RES.gagal);
      x.res = null; x.hasil = { kira: u, lulus: ok, nama: d.nama, ikon: d.ikon, kesan: Object.assign({}, ok ? kd : {}, { kedudukan: (ok ? C.RES.lulus : C.RES.gagal).kedudukan }) }; x.rekod = x.rekod.concat([{ t: p.tahun, j: 'res', n: d.nama, v: u.s + ' / ' + u.b, ok: ok }]).slice(-10); kata((ok ? '🌐 Resolusi Malaysia diluluskan: ' : '🌐 Resolusi Malaysia gagal: ') + d.nama + '. ' + u.s + ' setuju, ' + u.b + ' bantah.', 'pbb_hasil');
    }
    if (x.kerusi && x.kerusi.fasa === 'kempen' && i >= x.kerusi.mula + C.KERUSI.bulan) {
      var n = clamp(Math.round(193 * clamp(x.kerusi.sok + (r() * 2 - 1) * C.KERUSI.hingar, 0, 98) / 100), 0, 190), lw = x.kerusi.lawan, mn = n >= C.KERUSI.perlu; x.rekod = x.rekod.concat([{ t: p.tahun, j: 'kerusi', n: 'Kerusi Majlis Keselamatan', v: n + ' / 193', ok: mn }]).slice(-10);
      if (mn) { x.kerusi = { fasa: 'anggota', mula: i, hingga: i + C.KERUSI.penggal }; tambah(C.KERUSI.menang); kata('🪑 Malaysia memenangi kerusi Majlis Keselamatan dengan ' + n + ' undi. Tempoh: 2 tahun.', 'pbb_hasil'); } else { x.kerusi = null; x.jeda = i + C.KERUSI.jeda; tambah(C.KERUSI.kalah); kata('🪑 Malaysia tewas kepada ' + lw + ' dengan ' + n + ' undi. Perlu ' + C.KERUSI.perlu + '.', 'pbb_hasil'); }
    } else if (x.kerusi && x.kerusi.fasa === 'anggota' && i >= x.kerusi.hingga) { x.kerusi = null; x.usul = null; x.hutang = 0; x.jeda = i + C.KERUSI.jeda; kata('🪑 Tempoh Malaysia dalam Majlis Keselamatan tamat.'); }
    if (x.krisis && i >= x.krisis.mula + C.KRISIS.tempoh) { x.krisis = null; x.krisisAkhir = i; if (j) { tambah(C.KRISIS.abai); kata('🚨 Krisis tidak dijawab. Populariti ' + C.KRISIS.abai.pop + '.'); } }
    else if (!x.krisis && j && i - (x.krisisAkhir || 0) >= C.KRISIS.jeda && r() < C.KRISIS.peluang) { x.krisis = { id: KRISIS[Math.floor(r() * KRISIS.length)].id, negara: NEGARA[Math.floor(r() * NEGARA.length)], mula: i }; kata('🚨 ' + namaN(defK(x.krisis), x.krisis.negara) + '. Jawab dalam ' + C.KRISIS.tempoh + ' bulan di kad PBB.', 'pbb_usul'); }
    var baru = null; if (x.kerusi && x.kerusi.fasa === 'anggota' && !x.usul && j && r() < C.USUL.peluang) { baru = { id: MAJLIS[Math.floor(r() * MAJLIS.length)].id, negara: NEGARA[Math.floor(r() * NEGARA.length)], mula: i, veto: r() < C.USUL.veto ? KUASA[Math.floor(r() * KUASA.length)] : '', hutang: x.hutang > 0 && r() < 0.5 }; }
    var lama = x.usul && i >= x.usul.mula + C.USUL.tempoh; if (baru) { x.usul = baru; kata('⚖️ Usul baharu di Majlis Keselamatan: ' + namaN(defM(baru), baru.negara) + '. Undi dalam ' + C.USUL.tempoh + ' bulan.'); }
    simpan(p, x, kes, ubah ? { kesan: kesan } : {}); if (lama) { p = S().loadPlayer(); if (j) { var z = putus(p, get(p), 'abai', r); if (z.ok) { kata('⚖️ Malaysia tidak mengundi di Majlis Keselamatan. ' + z.mesej); } } else { x = get(p); x.usul = null; simpan(p, x); } }
    return { peristiwa: ev };
  }
  function ambilHasil() { var p = S().loadPlayer(), x = get(p), h = x.hasil; if (!h) { return null; } delete x.hasil; simpan(p, x); return h; }
  function keadaan(p) {
    var j = peranan(p); if (!j) { return null; } var x = get(p), i = idx(p), C = CONFIG, peta = function (jn, B) { return Object.keys(B).map(function (k) { return Object.assign({ id: k, sebab: semakBuat(p, jn, k), sudah: false }, B[k]); }); };
    return { taraf: taraf(p), dana: Number(KL().getKLN(p).dana) || 0, hutang: x.hutang, rekod: x.rekod, semakRes: semakRes(p), semakKerusi: semakKerusi(p), res: x.res ? { def: RESOLUSI.filter(function (z) { return z.id === x.res.id; })[0], sok: x.res.sok, baki: Math.max(0, x.res.mula + C.RES.bulan - i), buat: peta('res', C.RES.BUAT) } : null,
      kerusi: x.kerusi ? x.kerusi.fasa === 'kempen' ? { fasa: 'kempen', sok: x.kerusi.sok, undi: Math.round(193 * x.kerusi.sok / 100), lawan: x.kerusi.lawan, baki: Math.max(0, x.kerusi.mula + C.KERUSI.bulan - i), buat: peta('kerusi', C.KERUSI.BUAT) } : { fasa: 'anggota', baki: Math.max(0, x.kerusi.hingga - i) } : null,
      usul: x.usul ? { ikon: defM(x.usul).ikon, nama: namaN(defM(x.usul), x.usul.negara), veto: x.usul.veto, hutang: x.usul.hutang, baki: Math.max(0, x.usul.mula + C.USUL.tempoh - i), sokong: defM(x.usul).sokong, bantah: defM(x.usul).bantah } : null, krisis: x.krisis ? { ikon: defK(x.krisis).ikon, nama: namaN(defK(x.krisis), x.krisis.negara), baki: Math.max(0, x.krisis.mula + C.KRISIS.tempoh - i), jawab: Object.keys(JAWAB).map(function (k) { return Object.assign({ id: k, sebab: semakKrisis(p, k) }, JAWAB[k]); }) } : null };
  }
  function menunggu(p) { var x = p && p.pbb; return x && peranan(p) ? (x.usul ? 1 : 0) + (x.krisis ? 1 : 0) : 0; }
  return { CONFIG: CONFIG, RESOLUSI: RESOLUSI, JAWAB: JAWAB, KUASA: KUASA, get: get, semakRes: semakRes, kemuka: kemuka, semakBuat: semakBuat, buat: buat, kiraUndi: kiraUndi, semakKerusi: semakKerusi, tanding: tanding, undiMajlis: undiMajlis, jawabKrisis: jawabKrisis, prosesBulan: prosesBulan, ambilHasil: ambilHasil, keadaan: keadaan, menunggu: menunggu };
});
/* js/pentas-dunia-ui.js */
;/* ==========================================================================
   Nusa Politik — js/pentas-dunia-ui.js   (v16.63, maklum balas baris 196)
   Majlis pecah tanah dan perasmian projek, undian PBB dan ucapan PM: pentas 3D (tools/dewan3d/dunia.mjs) dengan kad pilihan di bawah.
   Tanpa WebGL atau jika enjin gagal dimuat: kad yang sama dipaparkan tanpa pentas. Peraturan: js/pentas-dunia.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikPentasDunia, S = W.MyPolitikSave, el = null, en = null; if (!M || !S) { return; }
  var BLOK = { asean: 'ASEAN', oic: 'Negara OIC', barat: 'Rakan Barat', timur: 'Rakan Asia Timur', semua: 'Semua blok', pop: 'Populariti', kedudukan: 'Kedudukan diplomatik' }, DIRI = { s: 'Sokong', b: 'Bantah', x: 'Berbelah bahagi' };
  var VOTE = { setuju: ['✅', 'Undi setuju'], kecuali: ['⚪', 'Berkecuali'], bantah: ['❌', 'Undi bantah'] }, TIND = { pujuk: ['🤝', 'Pujuk negara ASEAN', '+6 undi'], pinda: ['✏️', 'Pinda usul', 'Usul lebih lembut, lebih mudah lulus'], bawa: ['✈️', 'Bawa pulang rakyat dahulu', 'Populariti +3'] };
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  var sk = W.NusaAsas.tetap;
  function tanda(n) { return (n > 0 ? '+' : '−') + Math.abs(n); }
  function kes(x) { return Object.keys(x || {}).filter(function (k) { return x[k]; }).map(function (k) { return '<span>' + BLOK[k] + '</span> <b data-i18n-skip class="' + (x[k] < 0 ? 'neg' : '') + '">' + tanda(x[k]) + '</b>'; }).join(' · '); }
  function toast(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } }
  function lukis() { if (U().render) { U().render(); } }
  function guna() { return !el && (!W.navigator.webdriver || !!W.__UJI_DUNIA__); }
  function matiPilihan() { try { return W.localStorage.getItem('nusa-gelaran-3d') === '0'; } catch (e) { return false; } }
  function adaGL() { try { var x = D.createElement('canvas').getContext('webgl2'), l = x && x.getExtension('WEBGL_lose_context'); if (l) { l.loseContext(); } return !!x; } catch (e) { return false; } }
  var kv = W.NusaAsas.kv;
  function meter(n, v) { return '<div class="pd3-m"><span><span>' + n + '</span><b data-i18n-skip>' + v + '%</b></span><i><i style="width:' + v + '%"></i></i></div>'; }
  function ops(a, ikon, nama, nota, kanan, mati) { return '<button type="button" class="pd3-o" data-pd3="' + a + '"' + (mati ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b>' + (nota ? '<small>' + nota + '</small>' : '') + '</span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function tutup() { if (en) { en.mati(); en = null; } api.semasa = null; if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka'); }

  /** Buka pentas. o = { data, tajuk, kad(papar) , tindak(a, papar, habis) }. Pulangan: Promise<nilai habis()>; undefined jika ditutup. */
  function pentas(o) {
    if (!guna()) { return Promise.resolve(undefined); } var p = S.loadPlayer();
    el = D.createElement('div'); el.className = 'g3 pd3'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', o.tajuk);
    el.innerHTML = '<div class="g3-pentas"><canvas role="img" aria-label="Pentas 3D"></canvas><p class="g3-muat">Memuatkan paparan 3D…</p><div class="g3-tajuk">' + o.kepala + '</div><button type="button" class="btn btn--sm btn--gold g3-langkau" data-pd3="langkau">⏭️ Langkau</button><div class="pd3-kad" role="status" hidden></div></div>';
    D.body.appendChild(el); D.body.classList.add('u3-buka'); var q = function (s) { return el && el.querySelector(s); }; q('.g3-langkau').focus();
    return new Promise(function (selesai) {
      var tamat = false; function habis(v) { if (tamat) { return; } tamat = true; D.removeEventListener('keydown', kunci, true); tutup(); selesai(v); }
      function papar(h) { var k = q('.pd3-kad'); if (!k) { return; } k.innerHTML = h; k.hidden = false; k.scrollTop = 0; q('.g3-langkau').hidden = true; var f = k.querySelector('button:not([disabled])'); if (f) { f.focus({ preventScroll: true }); } }
      function kunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); if (en && q('.pd3-kad').hidden) { en.langkau(); } else { habis(undefined); } } }
      D.addEventListener('keydown', kunci, true);
      el.addEventListener('click', function (ev) {
        var b = ev.target.closest ? ev.target.closest('[data-pd3]') : null, a = b && !b.disabled && b.getAttribute('data-pd3'); if (!a) { return; }
        if (a === 'langkau') { if (en) { en.langkau(); } else { papar(o.kad()); } } else if (a === 'tutup') { habis(undefined); }
        else if (a === 'gambar') { if (en) { var u = D.createElement('a'); u.href = en.gambar(); u.download = 'nusa-politik-' + o.data.jenis + '.jpg'; D.body.appendChild(u); u.click(); u.remove(); } } else { o.tindak(a, papar, habis, en); }
      });
      function rata() { if (!el) { return; } el.classList.add('is-rata'); var m = q('.g3-muat'); if (m) { m.remove(); } if (o.hias) { habis(undefined); return; } papar(o.kad()); }   // v17.37: babak hiasan dilangkau tanpa 3D
      if (matiPilihan() || !W.NusaDewan3D || !W.NusaPejabat3D || !adaGL()) { rata(); return; }
      W.NusaDewan3D.muat().then(function (E) {
        if (!el || tamat) { return; } var bina = o.data.babak ? E.buatBabak : E.buatDunia; if (!bina) { rata(); return; } var me = W.NusaPejabat3D.data(p).m.saya, jan = /^p/i.test(String((p.demografik && p.demografik.jantina) || p.jantina || 'L')), bukan = /^(DAP|MCA|MIC|PPP|SUPP|LDP|PSM|UPKO|PBRS|PBS|PRS|PDP)$/.test(p.parti || '');
        en = bina({ kanvas: q('canvas'), bekas: q('.g3-pentas'), sorak: function () { try { W.MyPolitikSFX.sorak(); } catch (e) { /* tiada bunyi */ } }, kad: function () { if (el && q('.pd3-kad').hidden) { papar(o.kad()); } }, perlahan: function () { if (!api.uji && en) { en.langkau(); } }, hilang: function () { if (en) { en.mati(); en = null; } rata(); } });
        en.pasang(Object.assign({ saya: { kulit: me.kulit || 0, jan: jan, tudung: jan && me.tudung ? '#e8a0b4' : null, songkok: !jan && !bukan } }, o.data)); var m = q('.g3-muat'); if (m) { m.remove(); } api.semasa = en;
      }).catch(rata);
    });
  }

  /* ---------- 1. majlis projek ---------- */
  function T(s) { var I = W.MyPolitikI18n; try { return I && I.getLanguage() === 'EN' ? I.terjemah(s) || s : s; } catch (e) { return s; } }
  function majlis(jenis, id) {
    var p = S.loadPlayer(), m = M.majlis(p, jenis, id); if (!m || !guna()) { return Promise.resolve(); } var pc = jenis === 'pecah';
    return pentas({ tajuk: pc ? 'Majlis pecah tanah' : 'Majlis perasmian', kepala: m.ikon + ' <span>' + (pc ? 'Majlis pecah tanah' : 'Majlis perasmian') + '</span>', data: { jenis: jenis, id: id, tajuk: T(pc ? 'MAJLIS PECAH TANAH' : 'MAJLIS PERASMIAN'), nama: T(m.nama) },
      kad: function () {
        return '<h3><span>' + esc(m.nama) + '</span></h3>' + (pc ? kv('Tempoh', '<span>' + m.bulan + ' bulan</span>') + (m.kos ? kv('Kos projek', '<span>' + m.kos + '</span>') : '') : '') + '<h4>' + (pc ? 'Skala majlis' : 'Siapa memotong reben?') + '</h4>' + m.pilihan.map(function (c) {
          var n = c.pop ? '<span>Populariti +' + c.pop + '</span>' + (c.risiko ? ' · <span>risiko dikritik membazir</span>' : '') : c.setia ? '<span>' + (m.pm ? 'Kesetiaan Kabinet +' : 'Sokongan AJK +') + c.setia + '</span>' : c.reputasi ? '<span>Reputasi +' + c.reputasi + '</span>' : '<span>Tiada kesan tambahan</span>';
          return ops('pilih:' + c.id, c.ikon, c.nama, n, pc ? '<span data-i18n-skip>' + (c.ap || 0) + ' AP</span>' : '', !!c.sebab);
        }).join('') + '<div class="pd3-b"><button type="button" class="btn btn--sm" data-pd3="gambar">📷 <span>Simpan gambar</span></button></div>';
      },
      tindak: function (a, papar, habis) { var r = M.adakan(jenis, id, a.split(':')[1]); toast(r); habis(r); } }).then(function (v) { lukis(); return v; });
  }

  /* ---------- 2. undian PBB ---------- */
  function kadUndi(r) {
    var k = r.konflik, g = kes(r.kesan); return '<h3>' + (r.lulus ? '✅ <span>Usul diluluskan</span>' : '❌ <span>Usul gagal</span>') + '</h3><p class="note"><span>' + esc(r.usul) + '</span></p><div class="pd3-3"><div><small>Undi setuju</small><b data-i18n-skip>' + k.kira.s + '</b></div><div><small>Undi bantah</small><b data-i18n-skip>' + k.kira.b + '</b></div><div><small>Berkecuali</small><b data-i18n-skip>' + k.kira.k + '</b></div></div>' +
      kv('Undi Malaysia', VOTE[k.undi][0] + ' <span>' + VOTE[k.undi][1] + '</span>') + kv('Ketegangan dunia', sk(k.teg0 + ' → ' + k.teg)) + kv('Perang', k.reda ? '<span>Dijangka tamat bulan depan</span>' : '<span>Berlarutan</span>') + (g ? '<h4>Kesan pada Malaysia</h4><p class="pd3-k">' + g + '</p>' : '') + '<button type="button" class="btn btn--primary btn--block" data-pd3="tutup">Teruskan</button>';
  }
  function undi(v) {
    var c = M.ringkasan(S.loadPlayer()).konflik, r = M.undi(v); if (W.MyPolitikUndo) { W.MyPolitikUndo.rawak(); } if (!r.ok) { toast(r); return Promise.resolve(r); } r.usul = c.usul;
    if (!guna()) { toast(r); lukis(); return Promise.resolve(r); }
    return pentas({ tajuk: 'Undian di PBB', kepala: '🗳️ <span>Undian di PBB</span>', data: { jenis: 'undi', kira: r.konflik.kira }, kad: function () { return kadUndi(r); }, tindak: function () { /* tiada */ } }).then(function () { lukis(); return r; });
  }

  /* ---------- 3. ucapan PM ---------- */
  function ucapan() {
    var p = S.loadPlayer(), L = W.MyPolitikLegasiPM, sebab = L.ringkasan(p).sebabPBB; if (sebab || (Number(p.ap) || 0) < L.CONFIG.PBB.ap) { toast({ ok: false, ralat: sebab || 'AP tidak mencukupi.' }); return Promise.resolve(); } var l = [];
    if (!guna()) { var r0 = L.ucapPBB(); toast(r0); lukis(); return Promise.resolve(r0); }
    function soal() { var i = l.length, u = M.UCAP[i]; return '<div class="pd3-h"><h3>🎙️ <span>Ucapan PM</span></h3><b data-i18n-skip>' + (i + 1) + ' / 3</b></div>' + meter('Tepukan dewan', M.tepukan(p, l)) + '<h4>' + u.soal + '</h4>' + u.pilihan.map(function (c) { return ops('ucap:' + c.id, c.ikon, c.nama, kes(c.kesan) || '<span>Tiada kesan tambahan</span>'); }).join(''); }
    return pentas({ tajuk: 'Ucapan PM di PBB', kepala: '🌐 <span data-jenama-skip>Perhimpunan Agung PBB</span>', data: { jenis: 'ucap' }, kad: soal, tindak: function (a, papar, habis, e) {
      l.push(a.split(':')[1]); if (e) { e.sorak(); } if (l.length < 3) { papar(soal()); return; } var r = M.ucap(l); if (!r.ok) { toast(r); habis(r); return; }
      papar('<h3>👏 <span>' + r.mesej + '</span></h3>' + meter('Tepukan dewan', r.tepuk) + '<h4>Kesan pada Malaysia</h4><p class="pd3-k">' + kes(Object.assign({}, r.kesan, { kedudukan: (r.kesan.kedudukan || 0) + L.CONFIG.PBB.kedudukan, semua: (r.kesan.semua || 0) + L.CONFIG.PBB.semua })) + ' · <span>Reputasi +1</span></p><div class="pd3-b"><button type="button" class="btn btn--sm" data-pd3="gambar">📷 <span>Simpan gambar</span></button><button type="button" class="btn btn--primary btn--sm" data-pd3="tutup">Teruskan</button></div>');
    } }).then(function () { lukis(); });
  }

  /* ---------- kad konflik (Pejabat PM › Dunia, Wisma Putra) ---------- */
  function kad(p) {
    var r = M.ringkasan(p), k = r.konflik, h = '<h3 class="mof-h">🕊️ <span>Konflik dunia dan PBB</span></h3>'; if (!r.peranan) { return ''; }
    if (!k) { h += '<p class="note">Tiada perang antarabangsa sekarang. PBB akan memanggil Malaysia mengundi apabila ada usul baharu.</p>'; }
    else {
      h += '<div class="um-l pd-l"><b><span>Perang antara</span> ' + sk(k.a) + ' <span>dan</span> ' + sk(k.b) + '</b><p>' + k.ikon + ' <span>' + esc(k.usul) + '</span></p><small><span>Dibawa oleh</span> ' + sk(k.bawa) + '</small></div>' + meter('Ketegangan dunia', k.teg);
      if (k.undi) { h += kv('Undi Malaysia', k.abai ? '<span>Tidak mengundi</span>' : VOTE[k.undi][0] + ' <span>' + VOTE[k.undi][1] + '</span>') + kv('Usul', k.lulus ? '<span>Lulus</span>' : '<span>Gagal</span>') + kv('Perang', k.reda ? '<span>Dijangka tamat bulan depan</span>' : '<span>Berlarutan</span>') + '<p class="note">Selagi perang berlarutan: Dagangan −1 sebulan dan harga barang naik.</p>'; }
      else {
        h += kv('Rakyat Malaysia di sana', k.buat.bawa ? '<span>Sudah pulang</span>' : sk(k.rakyat)) + kv('Masa untuk mengundi', '<span>' + k.baki + ' bulan</span>') + '<h4 class="pd-h">Pendirian blok</h4><p class="pd3-k">' + ['asean', 'oic', 'barat', 'timur'].map(function (b) { return '<span>' + BLOK[b] + '</span>: <b><span>' + DIRI[k.pendirian[b]] + '</span></b>'; }).join(' · ') + '</p>' +
          '<h4 class="pd-h">Sebelum mengundi</h4>' + ['pujuk', 'pinda', 'bawa'].map(function (z) { var t = TIND[z], e = k.semak[z]; return '<button type="button" class="pd3-o" data-pd="buat:' + z + '"' + (e ? ' disabled title="' + esc(e) + '"' : '') + '><i aria-hidden="true">' + t[0] + '</i><span><b>' + t[1] + '</b><small>' + (k.buat[z] ? 'Sudah dibuat.' : t[2]) + '</small></span><em data-i18n-skip>' + (k.buat[z] ? '✓' : M.CONFIG[z.toUpperCase()].ap + ' AP') + '</em></button>'; }).join('') +
          '<h4 class="pd-h">Undi Malaysia</h4>' + k.pilihan.map(function (c) { return '<button type="button" class="pd3-o" data-pd="undi:' + c.id + '"><i aria-hidden="true">' + VOTE[c.id][0] + '</i><span><b>' + VOTE[c.id][1] + '</b><small>' + kes(c.kesan) + '</small></span></button>'; }).join('') + '<p class="note">Usul lulus jika undi setuju sekurang-kurangnya dua kali ganda undi bantah. Undian ini muktamad.</p>';
      }
    }
    if (r.rekod.length) { h += '<details class="pg-det"><summary>📜 <span>Rekod undian Malaysia</span></summary>' + r.rekod.slice().reverse().map(function (z) { return kv(sk(z.tahun + ' · ' + z.a + ' / ' + z.b), VOTE[z.v][0] + ' <span>' + VOTE[z.v][1] + '</span> · ' + (z.lulus ? '<span>Lulus</span>' : '<span>Gagal</span>')); }).join('') + '</details>'; }
    return h + '<p class="note">⚠️ Negara dan perang ini rekaan, bukan kejadian sebenar.</p>';
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pd]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-pd').split(':');
    if (a[0] === 'buat') { toast(M.tindak(a[1])); lukis(); } else if (a[0] === 'undi') { undi(a[1]); }
  });
  /** Selepas bulan baharu: rasmikan projek yang baru siap. */
  async function selepasBulan() { if (!guna()) { return; } var l = M.menungguRasmi(S.loadPlayer()); for (var i = 0; i < l.length; i++) { await majlis('siap', l[i].id); } }

  var st = D.createElement('style');
  st.textContent = '.pd3{background:#24465e}.pd3 canvas{touch-action:none}.pd3.is-rata canvas,.pd3.is-rata [data-pd3=gambar]{display:none}.pd3-kad{position:absolute;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));max-width:460px;max-height:52%;overflow:auto;margin:0 auto;background:var(--bg-elev-1,#fff);color:var(--text,#111);border:4px solid #111;border-radius:18px;padding:12px 14px;box-shadow:6px 6px 0 #111}.pd3.is-rata{background:rgba(12,16,30,.78)}.pd3.is-rata .g3-tajuk{display:none}.pd3.is-rata .pd3-kad{top:0;bottom:0;height:fit-content;margin:auto;max-height:calc(100% - 40px)}.pd3-kad h3{margin:0 0 4px;font-size:1.05rem}.pd3-kad h4,.pd-h{margin:10px 0 2px;font-size:.92rem}' +
    '.pd3-o{display:flex;width:100%;align-items:center;gap:10px;margin-top:7px;min-height:48px;padding:6px 11px;text-align:left;background:var(--bg-elev-1,#fff);color:var(--text,#111);border:2.5px solid var(--border,#111);border-radius:11px;font:inherit;cursor:pointer}.pd3-o:hover:not(:disabled),.pd3-o:focus-visible{background:var(--pilih, #FFF1A8);color:var(--pilih-t, #111)}.pd3-o:hover:not(:disabled) small,.pd3-o:focus-visible small{color:#333}.pd3-o:disabled{opacity:.6;cursor:not-allowed}.pd3-o>i{font-style:normal;font-size:1.25rem}.pd3-o>span{flex:1;min-width:0}.pd3-o b{display:block;line-height:1.25}.pd3-o small{display:block;font-size:.8rem;color:var(--text-muted,#444)}.pd3-o small b{display:inline}.pd3-o em{font-style:normal;font-weight:800;white-space:nowrap;font-size:.86rem}' +
    '.pd3-b{display:flex;gap:8px;justify-content:center;margin-top:10px;flex-wrap:wrap}.pd3-k{margin:2px 0 8px;font-size:.88rem}.pd3-h{display:flex;justify-content:space-between;align-items:baseline}.pd3-3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0}.pd3-3>div{border:2px solid var(--border,#111);border-radius:10px;text-align:center;padding:3px}.pd3-3 small{display:block;font-size:.78rem}.pd3-3 b{font-size:1.25rem;font-variant-numeric:tabular-nums}.pd3-m{margin:7px 0;font-size:.88rem;font-weight:700}.pd3-m>span{display:flex;justify-content:space-between}.pd3-m>i{display:block;height:12px;border:2px solid var(--border,#111);border-radius:7px;overflow:hidden;background:var(--bg-elev-2,#eee)}.pd3-m>i>i{display:block;height:100%;background:#F2B705}.pd-l p{margin:4px 0}' +
    '@media(min-width:900px){.pd3:not(.is-rata) .pd3-kad{left:auto;right:24px;bottom:24px;width:420px;max-height:calc(100% - 120px)}}'; D.head.appendChild(st);
  var api = { pentas: pentas, majlis: majlis, undi: undi, ucapan: ucapan, kad: function (p) { try { return kad(p) + (W.NusaResolusiPBB ? W.NusaResolusiPBB.kad(p) : ''); } catch (e) { return ''; } }, selepasBulan: selepasBulan, guna: guna, uji: false, semasa: null };
  W.NusaPentasDunia = api;
})(window);
/* js/babak-3d.js */
;/* ==========================================================================
   Nusa Politik — js/babak-3d.js   (v17.36, baris 246 dan 251, mockup v17-3d-menteri dan v17-3d-politik dipersetujui)
   Sebelas babak 3D pendek dalam rangka js/pentas-dunia-ui.js (kad pilihan, langkau, simpan gambar, tanpa WebGL = kad sahaja).
     Dipanggil selepas tindakan: bentang (js/dewan-ui.js), oic, lawatan, pelabur (js/legasi-pm-ui.js), jemaah, istana (js/pejabat-pm-ui.js; setahun sekali),
     speaker (js/dewan-rakyat-ui.js), parti (js/app.js, sebelum pengiraan undi).
     Selepas bulan baharu: berita (krisis negara bermula), ucapan (PM, krisis tamat), penjara.
   Pilihan dalam tiga babak memberi kesan kecil; babak lain paparan sahaja. Dimatikan bersama istiadat (kunci nusa-gelaran-3d).
   State p.b3 = { penjara, berita, ucapan, jemaah, istana } : kunci terakhir yang sudah dimainkan. Enjin: tools/dewan3d/babak.mjs.
   ========================================================================== */
(function (W) {
  'use strict';
  var S = W.MyPolitikSave, P = W.NusaPentasDunia; if (!S || !P) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function idx(p) { return p.tahun * 12 + p.bulan; }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function op(a, ikon, nama, nota) { return '<button type="button" class="pd3-o" data-pd3="pilih:' + a + '"><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b>' + (nota ? '<small>' + nota + '</small>' : '') + '</span></button>'; }
  var B = {
    bentang: { ikon: '📜', tajuk: 'Membentang di Dewan Rakyat', pilih: [['angka', '📊', 'Mula dengan angka', 'Dua ahli atas pagar menyokong'], ['rakyat', '❤️', 'Mula dengan cerita rakyat', 'Reputasi +1']] },
    oic: { ikon: '🕊️', tajuk: 'Sidang Kemuncak OIC', pilih: [['damai', '🕊️', 'Seru perdamaian', 'Reputasi +3'], ['dagang', '💼', 'Tawar kerjasama dagang', 'Ekonomi +2']] },
    lawatan: { ikon: '✈️', tajuk: 'Lawatan rasmi', nota: 'Anda disambut dengan kawalan kehormatan.' },
    penjara: { ikon: '🔒', tajuk: 'Hukuman penjara bermula', nota: 'Rayuan, pengampunan dan memoir ada di Profil › Peribadi.' },
    parti: { ikon: '🗳️', tajuk: 'Anda mengundi dalam pemilihan parti', nota: 'Undi anda rahsia. Kini petugas mengira undi.' },
    berita: { ikon: '📺', tajuk: 'Berita terkini' },
    ucapan: { ikon: '🎙️', tajuk: 'Ucapan Perdana Menteri', nota: 'Krisis sudah berakhir. Apa pesan anda kepada rakyat?', pilih: [['terima', '🙏', 'Terima kasih kepada petugas', 'Reputasi +2'], ['pulih', '📈', 'Umumkan pelan pemulihan', 'Ekonomi +1']] },
    pelabur: { ikon: '🤝', tajuk: 'Perjanjian pelaburan dimeterai', nota: 'Kedua-dua pihak bersetuju dengan syarat rundingan.' },
    jemaah: { ikon: '🪑', tajuk: 'Mesyuarat Jemaah Menteri', nota: 'Anda mengingatkan semua menteri tentang sasaran KPI.' },
    speaker: { ikon: '⚖️', tajuk: 'Anda kini mempengerusikan Dewan', nota: 'Jubah dan kerusi dalam gambar ini rekaan.' },
    istana: { ikon: '✉️', tajuk: 'Di istana', nota: 'Pegawai istana menyambut anda dan menyerahkan surat.' }
  };
  function ekonomi(n) { var p = S.loadPlayer(), x = p.lpm ? JSON.parse(JSON.stringify(p.lpm)) : {}; x.tambah = x.tambah || {}; x.tambah.ekonomi = Math.min(25, Math.round(((Number(x.tambah.ekonomi) || 0) + n) * 10) / 10); if (x.v && typeof x.v.ekonomi === 'number') { x.v.ekonomi = Math.min(100, x.v.ekonomi + n); } return S.applyEffects({}, { kiraTindakan: false, patch: { lpm: x } }); }
  function kesan(id, c) {
    var D = W.MyPolitikDewan; if (id === 'bentang' && c === 'angka') { return D && D.gayaBentang ? D.gayaBentang() : null; }
    if (c === 'dagang') { return ekonomi(2); } if (c === 'pulih') { return ekonomi(1); } var n = { rakyat: 1, damai: 3, terima: 2 }[c]; return n ? S.applyEffects({ reputasi: n }, { kiraTindakan: false }) : null;
  }
  /** Mainkan satu babak. isi = HTML tambahan dalam kad. Pulangan: Promise. */
  function T(s) { var I = W.MyPolitikI18n; try { return I && I.getLanguage() === 'EN' ? I.terjemah(s) || s : s; } catch (e) { return s; } }
  var TULIS = { bentang: ['RANG UNDANG-UNDANG'], oic: ['SIDANG KEMUNCAK OIC', 'Delegasi negara anggota'], parti: ['PEMILIHAN PARTI', 'Undi anda rahsia', 'UNDI'], berita: ['BERITA TERKINI', 'KRISIS NEGARA'], pelabur: ['PERJANJIAN PELABURAN', ''], jemaah: ['SASARAN KPI'] };
  function main(id, isi, tulis) {
    var b = B[id]; if (!b || !P.guna()) { return Promise.resolve(); }
    return P.pentas({ hias: !b.pilih, tajuk: b.tajuk, kepala: b.ikon + ' <span>' + b.tajuk + '</span>', data: { jenis: id, babak: id, teks: (TULIS[id] || []).map(function (s, i) { var z = tulis && tulis[i] || s; return z ? T(z) : ''; }) },
      kad: function () { return '<h3>' + b.ikon + ' <span>' + b.tajuk + '</span></h3>' + (isi || '') + (b.nota ? '<p class="note">' + b.nota + '</p>' : '') + (b.pilih ? b.pilih.map(function (c) { return op(c[0], c[1], c[2], c[3]); }).join('') : '<button type="button" class="btn btn--primary btn--block" data-pd3="tutup">Teruskan</button>') + '<div class="pd3-b"><button type="button" class="btn btn--sm" data-pd3="gambar">📷 <span>Simpan gambar</span></button></div>'; },
      tindak: function (a, papar, habis) { var c = a.split(':')[1]; kesan(id, c); habis(c); } }).catch(function () { /* paparan sahaja */ }).then(function (v) { if (W.NusaUI && W.NusaUI.render) { W.NusaUI.render(); } return v; });
  }
  function tanda(id, kunci) { var p = S.loadPlayer(), x = Object.assign({}, p.b3 || {}); if (x[id] === kunci) { return false; } x[id] = kunci; S.applyEffects({}, { kiraTindakan: false, patch: { b3: x } }); return true; }
  /** Babak tindakan bulanan (jemaah, istana): sekali setahun. */
  function setahun(id, isi) { if (!P.guna() || !tanda(id, S.loadPlayer().tahun)) { return Promise.resolve(); } return main(id, isi); }
  /** Selepas bulan baharu: paling banyak satu babak. */
  async function selepasBulan() {
    if (!P.guna()) { return; } var p = S.loadPlayer(); if (!p || p.tamat) { return; } var KN = W.MyPolitikKrisisNegara, kn = p.krisisNegara, a = kn && kn.aktif, pj = p.sprm && p.sprm.penjara;
    if (pj && pj.mula <= idx(p) && tanda('penjara', pj.mula)) { await main('penjara', kv('Hukuman', '<span>' + esc(pj.tahun) + ' tahun</span>')); return; }
    if (KN && a && a.fasa !== 'amaran' && a.mula === idx(p)) { var k = KN.cari(a.id); if (k && KN.peranan(p, k) && tanda('berita', a.id + a.mula)) { await main('berita', '<p><b>' + k.ikon + ' <span>' + esc(k.nama) + '</span></b>' + (a.negeri ? ' · ' + no(a.negeri) : '') + '</p>', [null, k.nama]); return; } }
    if (KN && kn && kn.pulih && KN.keadaan(p).pm && kn.akhir === idx(p) && tanda('ucapan', kn.akhir)) { var z = KN.cari(kn.pulih.id); await main('ucapan', kv('Krisis', (z ? z.ikon + ' <span>' + esc(z.nama) + '</span>' : '')) + kv('Gred pengurusan', no(kn.pulih.gred))); }
  }
  W.NusaBabak3D = { BABAK: B, main: main, setahun: setahun, selepasBulan: selepasBulan, kv: kv, no: no };
})(window);
/* js/kopi.js */
;/* ==========================================================================
   Nusa Politik — js/kopi.js   (v17.36)
   Butang kecil "Belanja kopi" di bahagian bawah Menu. Sukarela sepenuhnya: tiada pemberitahuan, tiada pop timbul sendiri, tiada kesan dalam permainan.
   Hanya kod QR dipaparkan; nama penerima tidak ditulis di sini (aplikasi bank memaparkannya selepas imbasan).
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, QR = 'assets/images/kopi-qr.png', el = null; if (!D) { return; }
  function tutup() { if (!el) { return; } el.remove(); el = null; var b = D.querySelector('[data-kopi]'); if (b) { b.focus(); } }
  function buka() {
    if (el) { return; } el = D.createElement('div'); el.className = 'kopi'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'kopi-t');
    el.innerHTML = '<div class="kopi__k"><button type="button" class="kopi__x" data-kopi-tutup aria-label="Tutup">&times;</button><h2 id="kopi-t">☕ <span>Belanja kopi</span></h2><p>Suka game ini? Anda boleh belanja pembangun secawan kopi. Ini sukarela.</p><img src="' + QR + '" alt="Kod QR DuitNow" width="260" height="260"><p class="note">Imbas dengan aplikasi bank atau e-dompet. Guna telefon ini? Simpan gambar, kemudian pilih gambar itu dalam aplikasi bank.</p><a class="btn btn--ghost btn--block" href="' + QR + '" download="kopi-qr.png">💾 <span>Simpan kod QR</span></a><p class="note">Permainan kekal percuma. Tiada kelebihan untuk penyumbang.</p></div>';
    D.body.appendChild(el); el.querySelector('[data-kopi-tutup]').focus();
  }
  D.addEventListener('click', function (ev) { var t = ev.target; if (!t || !t.closest) { return; } if (t.closest('[data-kopi]')) { buka(); } else if (el && (t === el || t.closest('[data-kopi-tutup]'))) { tutup(); } });
  D.addEventListener('keydown', function (ev) { if (el && ev.key === 'Escape') { ev.stopPropagation(); tutup(); } }, true);
  var st = D.createElement('style'); st.textContent = '.kopi{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.6)}.kopi__k{position:relative;width:100%;max-width:340px;max-height:94vh;overflow:auto;text-align:center;background:var(--bg-elev-1,#fff);color:var(--text,#111);border:3px solid var(--border,#111);border-radius:18px;padding:18px 16px}.kopi__k h2{margin:0 0 6px;font-size:1.2rem}.kopi__k p{margin:6px 0}.kopi__k img{display:block;margin:10px auto;max-width:100%;height:auto;border-radius:12px;background:#fff}.kopi__x{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:1.6rem;cursor:pointer}'; D.head.appendChild(st);
})(window);
/* js/resolusi-pbb-ui.js */
;/* ==========================================================================
   Nusa Politik — js/resolusi-pbb-ui.js   (v17.30, baris 229)
   Bahagian "Malaysia di PBB" dalam kad dunia (Pejabat PM, Wisma Putra); undian 3D guna pentas js/pentas-dunia-ui.js. Atribut: data-rpb.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikResolusiPBB, S = W.MyPolitikSave; if (!D || !M || !S) { return; } var C = M.CONFIG;
  var N = { asean: 'ASEAN', oic: 'Negara OIC', barat: 'Rakan Barat', timur: 'Rakan Asia Timur', pop: 'Populariti', kedudukan: 'Kedudukan diplomatik', dagang: 'Dagangan' };
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  var kv = W.NusaAsas.kv;
  function kes(x) { return Object.keys(x || {}).filter(function (k) { return x[k] && N[k]; }).map(function (k) { return '<span>' + N[k] + '</span> <b data-i18n-skip' + (x[k] < 0 ? ' class="neg"' : '') + '>' + (x[k] > 0 ? '+' : '−') + Math.abs(x[k]) + '</b>'; }).join(' · '); }
  function kos(B) { return [B.ap ? no(B.ap + ' AP') : '', B.dana ? '<span>RM ' + B.dana + ' juta</span>' : ''].filter(Boolean).join(' · '); }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pd3-o" data-rpb="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + (sebab ? '<span>' + esc(sebab) + '</span>' : nota) + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function meter(n, v) { return '<div class="pd3-m"><span><span>' + n + '</span><b data-i18n-skip>' + v + '%</b></span><i><i style="width:' + v + '%"></i></i></div>'; }
  function bagi(l, j) { return l.map(function (b) { return op(j + ':' + b.id, b.ikon, b.nama, no('+' + b.naik + '%') + (b.hutang ? ' · <span>mesti menyokong mereka nanti</span>' : '') + (b.id === 'lembut' ? ' · <span>kesan resolusi separuh</span>' : ''), kos(b), b.sebab); }).join(''); }
  function kad(p) {
    try {
      var k = M.keadaan(p), h; if (!k) { return ''; } h = '<h3 class="mof-h">🌐 <span>Malaysia di PBB</span></h3>' + kv('Kedudukan diplomatik', no(k.taraf + ' / 100')) + kv('Dana Wisma Putra', '<span>RM ' + k.dana + ' juta</span>') + (k.hutang ? kv('Janji undi belum dibalas', no(k.hutang)) : '');
      if (k.krisis) { h += '<div class="um-l pd-l" id="pbb-krisis"><b>🚨 <span>' + esc(k.krisis.nama) + '</span></b><small style="display:block"><span>Jawab dalam ' + k.krisis.baki + ' bulan</span></small></div>' + k.krisis.jawab.map(function (j) { return op('krisis:' + j.id, j.ikon, j.nama, kes(j.kesan), kos(j), j.sebab); }).join(''); }
      if (k.usul) { h += '<h4 class="pd-h">⚖️ <span>Majlis Keselamatan</span></h4><div class="um-l pd-l"><b>' + k.usul.ikon + ' <span>' + esc(k.usul.nama) + '</span></b><small style="display:block"><span>Undi dalam ' + k.usul.baki + ' bulan</span> · <span>Lulus jika 9 daripada 15 undi dan tiada veto</span></small></div>' + (k.usul.veto ? kv(no(k.usul.veto), '⛔ <span>mengugut veto</span>') : '') + (k.usul.hutang ? '<p class="note">🤝 <span>Negara yang menyokong anda meminta undi balas. Jika tidak disokong: Kedudukan −4.</span></p>' : '') + op('majlis:sokong', '✅', 'Sokong', kes(k.usul.sokong)) + op('majlis:kecuali', '⚪', 'Berkecuali', kes({ kedudukan: -1 })) + op('majlis:bantah', '❌', 'Bantah', kes(k.usul.bantah)); }
      h += '<h4 class="pd-h">✍️ <span>Resolusi Malaysia</span></h4>';
      if (k.res) { h += '<p style="margin:2px 0"><b>' + k.res.def.ikon + ' <span>' + k.res.def.nama + '</span></b></p>' + meter('Anggaran sokongan', k.res.sok) + kv('Undian dalam', '<span>' + k.res.baki + ' bulan</span>') + '<p class="note">Kira-kira 67% diperlukan untuk lulus.</p>' + bagi(k.res.buat, 'res'); }
      else if (k.semakRes === 'Sekali setahun.') { h += '<p class="note">Resolusi tahun ini sudah dikemukakan.</p>'; } else { h += '<p class="note"><span>Malaysia menulis usul sendiri, sekali setahun.</span> <span>Jika lulus: Kedudukan +' + C.RES.lulus.kedudukan + ', IP +' + C.RES.lulus.ip + '.</span></p>' + M.RESOLUSI.map(function (z) { return op('kemuka:' + z.id, z.ikon, z.nama, kes(z.kesan), kos(C.RES), k.semakRes); }).join(''); }
      h += '<h4 class="pd-h">🪑 <span>Kerusi Majlis Keselamatan</span></h4>';
      if (!k.kerusi) { h += '<p class="note">Kerusi tidak tetap selama 2 tahun. Kempen 12 bulan, perlu 129 daripada 193 undi.</p>' + op('tanding', '🪑', 'Bertanding kerusi', '<span>Kedudukan diplomatik 60 ke atas</span>', kos(C.KERUSI), k.semakKerusi); }
      else if (k.kerusi.fasa === 'kempen') { h += meter('Anggaran sokongan', k.kerusi.sok) + kv('Anggaran undi', no(k.kerusi.undi + ' / ' + C.KERUSI.perlu)) + kv('Pesaing', no(k.kerusi.lawan)) + kv('Undian dalam', '<span>' + k.kerusi.baki + ' bulan</span>') + bagi(k.kerusi.buat, 'kerusi'); }
      else { h += kv('✅ <span>Malaysia ialah anggota</span>', '<span>Baki ' + k.kerusi.baki + ' bulan</span>') + (k.usul ? '' : '<p class="note">Tiada usul untuk diundi sekarang.</p>'); }
      if (k.rekod.length) { h += '<details class="pg-det"><summary>📜 <span>Rekod Malaysia di PBB</span></summary>' + k.rekod.slice().reverse().map(function (z) { return kv(no(z.t) + ' · <span>' + esc(z.n) + '</span>', (z.ok ? '✅' : '❌') + (/^\d/.test(z.v) ? ' ' + no(z.v) : '')); }).join('') + '</details>'; }
      return h;
    } catch (e) { return ''; }
  }
  /** Selepas bulan baharu: undian resolusi dalam pentas PBB 3D. */
  async function selepasBulan() {
    var P = W.NusaPentasDunia, h = P && P.pentas && P.guna() ? M.ambilHasil() : null; if (!h) { return; }
    await P.pentas({ tajuk: 'Undian di PBB', kepala: '🗳️ <span>Undian di PBB</span>', data: { jenis: 'undi', kira: h.kira }, kad: function () { return '<h3>' + (h.lulus ? '✅ <span>Usul diluluskan</span>' : '❌ <span>Usul gagal</span>') + '</h3><p class="note">' + h.ikon + ' <span>' + esc(h.nama) + '</span></p><div class="pd3-3"><div><small>Undi setuju</small><b data-i18n-skip>' + h.kira.s + '</b></div><div><small>Undi bantah</small><b data-i18n-skip>' + h.kira.b + '</b></div><div><small>Berkecuali</small><b data-i18n-skip>' + h.kira.k + '</b></div></div><h4>Kesan pada Malaysia</h4><p class="pd3-k">' + kes(h.kesan) + '</p><button type="button" class="btn btn--primary btn--block" data-pd3="tutup">Teruskan</button>'; }, tindak: function () { /* tiada */ } });
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-rpb]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-rpb').split(':'), r;
    r = a[0] === 'kemuka' ? M.kemuka(a[1]) : a[0] === 'tanding' ? M.tanding() : a[0] === 'majlis' ? M.undiMajlis(a[1]) : a[0] === 'krisis' ? M.jawabKrisis(a[1]) : M.buat(a[0], a[1]); if (a[0] === 'majlis' && r.ok && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaResolusiPBB = { kad: kad, selepasBulan: selepasBulan };
})(window);
