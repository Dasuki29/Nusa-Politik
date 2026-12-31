/* ==========================================================================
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
