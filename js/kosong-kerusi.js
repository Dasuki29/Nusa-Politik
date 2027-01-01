/* ==========================================================================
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
