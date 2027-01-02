/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/blok.js */
;/* ==========================================================================
   Nusa Politik — js/blok.js   (v6.6)
   Pengaruh Blok Sayap & Tawar-Menawar Pemilihan Induk.

   Pemegang jawatan Ketua Sayap Bahagian (Pemuda/Puteri/Wanita) mempunyai satu BLOK UNDI.
   Dalam tahun pemilihan, calon Ketua Bahagian (Induk) datang merisik sokongan blok itu.
   Pemain boleh BERTAWAR: sokong calon X sebagai balasan janji kuota tempat bertanding
   (kerusi DUN / Parlimen) untuk ahli sayap pada pilihan raya akan datang.

   Alur:
     1. meter(p)            -> Meter Pengaruh Blok (0-100) dan saiz blok (anggaran undi).
     2. calonRisik(p)       -> calon Ketua Bahagian + tawaran maksimum masing-masing.
     3. runding(id, tuntutan) -> terima / terima sebahagian (balas) / tolak. Kos 1 AP.
     4. selesaikanPerlumbaan() -> dipanggil apabila Mesyuarat Perwakilan Bahagian ditutup (election.js):
        blok mengalih undi kepada calon yang disokong; pemenang direkod.
     5. prosesTahunBaharu() -> janji kuota ditunaikan atau dimungkiri pada tahun berikutnya
        (penetapan calon); meter naik atau turun.

   Andaian (laras dalam CONFIG):
     - Janji kuota diselesaikan pada pertukaran tahun berikutnya ("Penetapan Calon"). v14.54: janji yang
       ditepati menambah bonus kuota perwakilan sayap tahun itu (p.bonusKuota, had sama seperti misi Puteri).
     - Calon Ketua Bahagian ialah NPC (3 orang, dijana berbenih). Jika pemain sendiri bertanding
       Ketua Bahagian, rundingan ditutup (percanggahan kepentingan).
     - Nisbah blok sayap daripada pemilih Bahagian ialah anggaran (CONFIG.NISBAH_BLOK).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikBlok = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function D() { return modul('MyPolitikData', 'data.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function E() { return modul('MyPolitikElection', 'election.js'); }

  var CONFIG = {
    KOD_PERLUMBAAN: 'ketua_bahagian',
    BIL_CALON: 3,
    NISBAH_BLOK: { pemuda: 0.22, puteri: 0.14, wanita: 0.26 },   // bahagian pemilih Bahagian yang dikawal blok sayap (maksimum, pada meter 100)
    BERAT_METER: { ip: 30, kesetiaan: 30, reputasi: 15, ahli: 10, g10: 5, laras: 10 },   // jumlah 100 (laras boleh menokok)
    IP_SKALA: 250,                       // IP sebanyak ini = skor IP penuh
    AHLI_PENUH: 60,                      // ahli sayap Cawangan sebanyak ini = skor ahli penuh
    LARAS_MAKS: 15,                      // had laras meter daripada janji ditunaikan / dimungkiri
    KOS_AP: 1,                           // setiap pusingan rundingan
    NILAI: { dun: 1, parlimen: 2 },      // mata kuota
    MAKS_MATA: 5,
    MIN_MAKS_TAWARAN: 2,
    TUNTUTAN: [                          // menu tuntutan kuota
      { id: 'tanpa', dun: 0, parlimen: 0, label: 'Sokong tanpa syarat' },
      { id: 'd1', dun: 1, parlimen: 0, label: '1 kerusi DUN' },
      { id: 'd2', dun: 2, parlimen: 0, label: '2 kerusi DUN' },
      { id: 'p1', dun: 0, parlimen: 1, label: '1 kerusi Parlimen' },
      { id: 'p1d1', dun: 1, parlimen: 1, label: '1 Parlimen + 1 DUN' },
      { id: 'p1d2', dun: 2, parlimen: 1, label: '1 Parlimen + 2 DUN' }
    ],
    GOODWILL: { reputasi: 1 },           // sokongan tanpa syarat
    JANJI: { asas: 0.88, perMata: 0.08, bonusMeter: 0.2, min: 0.3, maks: 0.95 },
    DITUNAI: { ip: 12, reputasi: 3, kesetiaan: { akarUmbi: 6, perwakilan: 6 }, laras: 5 },
    DIMUNGKIRI: { ip: -6, reputasi: -4, kesetiaan: { akarUmbi: -8, perwakilan: -8 }, laras: -8, stress: 6 },
    KUASA_UNDI: 12                       // penentu kecuraman kekuatan -> undi
  };

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function gagal(kod, ralat) { return { ok: false, kod: kod, ralat: ralat }; }

  var SAYAP_NAMA = { pemuda: 'Pemuda', puteri: 'Puteri', wanita: 'Wanita', putera: 'Putera' };

  /** Sayap yang dipegang pemain sebagai Ketua Sayap Bahagian, atau null. */
  function sayapBahagian(p) {
    var j = J();
    if (!p || !j) { return null; }
    var kod = ['pemuda', 'puteri', 'wanita'];
    for (var i = 0; i < kod.length; i++) { if (j.pegang(p, 'sayap_bahagian_' + kod[i])) { return kod[i]; } }
    return null;
  }

  function keadaan(p) {
    var b = p && p.blok ? salin(p.blok) : {};
    if (typeof b.laras !== 'number') { b.laras = 0; }
    if (!Array.isArray(b.janji)) { b.janji = []; }
    if (typeof b.kerusiDiperoleh !== 'number') { b.kerusiDiperoleh = 0; }
    if (!b.runding || b.runding.tahun !== (p && p.tahun)) { b.runding = { tahun: p ? p.tahun : 0, tolak: {}, bil: 0 }; }
    if (b.sokongan && b.sokongan.tahun !== (p && p.tahun)) { b.sokongan = null; }
    if (b.keputusan && b.keputusan.tahun !== (p && p.tahun)) { b.keputusan = null; }
    return b;
  }

  /* ------------------------------------------------------------------------
     1. METER PENGARUH BLOK
     ------------------------------------------------------------------------ */
  function pemilihBahagian(p) {
    var e = E();
    return e ? Math.max(1, e.kuotaCawangan(p) * e.CONFIG.ANGGARAN_CAWANGAN_PER_BAHAGIAN) : 100;
  }

  /** Meter Pengaruh Blok Sayap. Pulang null jika bukan Ketua Sayap Bahagian. */
  function meter(p) {
    var sy = sayapBahagian(p);
    if (!sy) { return null; }
    var C = CONFIG, B = C.BERAT_METER, k = p.kesetiaan || {}, e = E(), b = keadaan(p);
    var skorIp = clamp((Number(p.ip) || 0) / C.IP_SKALA, 0, 1) * B.ip;
    var skorKes = clamp(((k.akarUmbi || 0) * 0.4 + (k.perwakilan || 0) * 0.35 + (k.ajk || 0) * 0.25) / 100, 0, 1) * B.kesetiaan;
    var skorRep = clamp((Number(p.reputasi) || 0) / 100, 0, 1) * B.reputasi;
    var ahli = e && e.ahliSayap ? e.ahliSayap(p, sy) : 0, skorAhli = clamp(ahli / C.AHLI_PENUH, 0, 1) * B.ahli;
    var g10 = p.perwakilan && p.perwakilan.g10 === p.tahun ? B.g10 : 0;
    var laras = clamp(b.laras, -C.LARAS_MAKS, C.LARAS_MAKS);
    var nilai = clamp(Math.round(skorIp + skorKes + skorRep + skorAhli + g10 + laras), 0, 100);
    var pemilih = pemilihBahagian(p), blokUndi = Math.round(pemilih * C.NISBAH_BLOK[sy] * nilai / 100);
    return {
      sayap: sy, nama: SAYAP_NAMA[sy], nilai: nilai, pemilih: pemilih, blokUndi: blokUndi,
      peratusPemilih: Math.round(1000 * blokUndi / pemilih) / 10,
      label: nilai >= 75 ? 'Sangat kuat' : nilai >= 55 ? 'Kuat' : nilai >= 35 ? 'Sederhana' : 'Lemah',
      komponen: { ip: Math.round(skorIp), kesetiaan: Math.round(skorKes), reputasi: Math.round(skorRep), ahli: Math.round(skorAhli), g10: g10, laras: laras }
    };
  }

  /* ------------------------------------------------------------------------
     2. CALON YANG MERISIK
     ------------------------------------------------------------------------ */
  var GAYA = ['Penyandang yang mahu bertahan', 'Timbalan yang mencabar', 'Tokoh pembaharuan', 'Veteran daripada Cawangan', 'Usahawan berprofil tinggi'];

  function mataTuntutan(t) { return (t.dun || 0) * CONFIG.NILAI.dun + (t.parlimen || 0) * CONFIG.NILAI.parlimen; }

  /** Calon Ketua Bahagian tahun ini (tetap, berbenih) dengan tawaran maksimum masing-masing. */
  function senaraiCalon(p) {
    var d = D(), s = S(), m = meter(p) || { nilai: 40 }, C = CONFIG;
    var rng = d.createRng(String(p.id || p.nama || 'nusa') + '|' + p.tahun + '|blok_calon'), out = [], elak = {};
    for (var i = 0; i < C.BIL_CALON; i++) {
      var lelaki = rng() < 0.8, kekuatan = clamp(Math.round(44 + rng() * 32), 40, 78);
      var maks = clamp(Math.round(1 + (80 - kekuatan) / 8 + (m.nilai - 50) / 50), C.MIN_MAKS_TAWARAN, C.MAKS_MATA);
      out.push({ id: 'c' + (i + 1), nama: d.janaNama(rng, lelaki ? 'L' : 'P', 'bahagian', { elak: elak }), kekuatan: kekuatan, gaya: GAYA[Math.floor(rng() * GAYA.length)], maksMata: maks });
    }
    return out;
  }

  /** Kenapa rundingan tidak boleh dilakukan sekarang (null = boleh). */
  function sebabTutup(p) {
    var e = E(), b = keadaan(p);
    if (!sayapBahagian(p)) { return 'Hanya Ketua Sayap Bahagian mempunyai blok undi.'; }
    if (!e || !e.adalahTahunPemilihan(p.tahun)) { return 'Calon hanya merisik sokongan pada tahun pemilihan.'; }
    if (b.keputusan) { return 'Pemilihan Ketua Bahagian tahun ' + p.tahun + ' sudah selesai.'; }
    var st = e.getKeadaanPemilihan(p);
    if (st.daftar && st.daftar[CONFIG.KOD_PERLUMBAAN]) { return 'Anda sendiri bertanding Ketua Bahagian. Rundingan blok ditutup (percanggahan kepentingan).'; }
    return null;
  }

  /** Keadaan penuh untuk UI. */
  function ringkasan(p) {
    var m = meter(p);
    if (!m) { return null; }
    var b = keadaan(p), tutup = sebabTutup(p), calon = senaraiCalon(p);
    var tahunPemilihan = !!(E() && E().adalahTahunPemilihan(p.tahun));
    return {
      meter: m, tutup: tutup, tahunPemilihan: tahunPemilihan, sokongan: b.sokongan, keputusan: b.keputusan,
      calon: calon.map(function (c) {
        return { id: c.id, nama: c.nama, kekuatan: c.kekuatan, gaya: c.gaya, maksMata: c.maksMata, ditolak: !!b.runding.tolak[c.id], disokong: !!(b.sokongan && b.sokongan.calonId === c.id) };
      }),
      menu: CONFIG.TUNTUTAN.map(function (t) { return { id: t.id, label: t.label, dun: t.dun, parlimen: t.parlimen, mata: mataTuntutan(t) }; }),
      janji: b.janji.slice(-6), kerusiDiperoleh: b.kerusiDiperoleh, apKos: CONFIG.KOS_AP, laras: b.laras
    };
  }

  /* ------------------------------------------------------------------------
     3. RUNDINGAN
     ------------------------------------------------------------------------ */
  function kecilkan(t, maks) {
    var dun = t.dun || 0, par = t.parlimen || 0;
    while (dun * CONFIG.NILAI.dun + par * CONFIG.NILAI.parlimen > maks && (dun > 0 || par > 0)) { if (dun > 0) { dun--; } else { par--; } }
    return { dun: dun, parlimen: par };
  }

  function kebarangkalianJanji(mata, nilaiMeter) {
    var J_ = CONFIG.JANJI;
    return clamp(J_.asas - J_.perMata * mata + J_.bonusMeter * (nilaiMeter - 50) / 50, J_.min, J_.maks);
  }

  /**
   * Bertawar dengan seorang calon. tuntutanId daripada CONFIG.TUNTUTAN.
   * Keputusan: 'terima' | 'balas' (diterima sebahagian pada tawaran maksimum calon) | 'tolak'.
   * Pulang { ok, keputusan, mesej, sokongan }.
   */
  function runding(calonId, tuntutanId) {
    var s = S(), p = s && s.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    var tutup = sebabTutup(p);
    if (tutup) { return gagal('tutup', tutup); }
    var b = keadaan(p), m = meter(p), calon = senaraiCalon(p).filter(function (c) { return c.id === calonId; })[0];
    var tt = CONFIG.TUNTUTAN.filter(function (t) { return t.id === tuntutanId; })[0];
    if (!calon || !tt) { return gagal('tidak_sah', 'Calon atau tuntutan tidak sah.'); }
    if (b.sokongan) { return gagal('sudah_menyokong', 'Anda sudah mengikat sokongan blok kepada ' + b.sokongan.nama + ' tahun ini.'); }
    if (b.runding.tolak[calonId]) { return gagal('ditolak', calon.nama + ' sudah menolak rundingan dan tidak mahu berunding lagi tahun ini.'); }
    if ((p.ap || 0) < CONFIG.KOS_AP) { return gagal('ap_kurang', 'Tindakan Berbaki (AP) tidak mencukupi untuk berunding.'); }

    var mata = mataTuntutan(tt), keputusan, akhir = { dun: tt.dun, parlimen: tt.parlimen }, kesan = { ap: -CONFIG.KOS_AP }, nota = '';
    if (mata <= calon.maksMata) { keputusan = 'terima'; }
    else if (mata <= calon.maksMata + 1) { keputusan = 'balas'; akhir = kecilkan(tt, calon.maksMata); }
    else { keputusan = 'tolak'; }

    var patch = {}, mesej, sokongan = null;
    b.runding.bil += 1;
    if (keputusan === 'tolak') {
      b.runding.tolak[calonId] = true;
      mesej = calon.nama + ' menolak tuntutan "' + tt.label + '" kerana terlalu tinggi. Beliau tidak akan berunding lagi tahun ini.';
    } else {
      var mataAkhir = akhir.dun * CONFIG.NILAI.dun + akhir.parlimen * CONFIG.NILAI.parlimen;
      sokongan = { tahun: p.tahun, calonId: calon.id, nama: calon.nama, dun: akhir.dun, parlimen: akhir.parlimen, mata: mataAkhir, kekuatan: calon.kekuatan, kemungkinan: Math.round(100 * kebarangkalianJanji(mataAkhir, m.nilai)) };
      b.sokongan = sokongan;
      if (mataAkhir === 0) { kesan.reputasi = CONFIG.GOODWILL.reputasi; nota = ' Sokongan tanpa syarat meningkatkan nama baik anda.'; }
      var teks = mataAkhir === 0 ? 'tanpa syarat' : (akhir.parlimen ? akhir.parlimen + ' kerusi Parlimen' : '') + (akhir.parlimen && akhir.dun ? ' + ' : '') + (akhir.dun ? akhir.dun + ' kerusi DUN' : '');
      mesej = (keputusan === 'balas' ? calon.nama + ' tidak mampu menjanjikan sebanyak itu dan menawarkan ' + teks + ' sahaja. Sokongan blok diikat.' : calon.nama + ' bersetuju. Sokongan blok anda diikat dengan janji ' + teks + '.') + nota;
    }
    patch.blok = b;
    var r = s.applyEffects(kesan, { kiraTindakan: false, patch: patch, log: { tindakan: 'blok_runding', nama: 'Rundingan blok sayap: ' + calon.nama, peringkat: 'pemilihan' } });
    if (!r.ok) { return r; }
    return { ok: true, keputusan: keputusan, mesej: mesej, sokongan: sokongan, calon: calon.nama, profil: r.profil };
  }

  /* ------------------------------------------------------------------------
     4. PERLUMBAAN KETUA BAHAGIAN (blok mengalih undi)
     ------------------------------------------------------------------------ */
  /**
   * Simulasi pemilihan Ketua Bahagian. Blok sayap anda (anggaran undi) beralih kepada calon yang disokong.
   * opts: { rng }. Dipanggil sekali setahun apabila Mesyuarat Perwakilan Bahagian ditutup. Pulang { ok, ... } atau null jika tidak berkenaan.
   */
  function selesaikanPerlumbaan(opts) {
    opts = opts || {};
    var s = S(), p = s && s.loadPlayer();
    if (!p || !sayapBahagian(p)) { return null; }
    var tutup = sebabTutup(p);
    if (tutup) { return null; }
    var b = keadaan(p), m = meter(p), calon = senaraiCalon(p), rng = opts.rng || Math.random, C = CONFIG;
    var hadir = Math.round(m.pemilih * (0.55 + rng() * 0.25));
    var w = calon.map(function (c) { return Math.exp(c.kekuatan / C.KUASA_UNDI); }), jum = w.reduce(function (a, c) { return a + c; }, 0);
    var blokHadir = Math.round(m.blokUndi * hadir / m.pemilih);              // blok hadir selari dengan kehadiran
    var sokId = b.sokongan ? b.sokongan.calonId : null, jangka = calon.map(function (c, i) {
      var asas = hadir * w[i] / jum;
      var laras = (c.id === sokId ? blokHadir : 0) - blokHadir * w[i] / jum;    // blok keluar daripada pembahagian semula jadi, masuk kepada calon sokongan
      return Math.max(1, asas + laras);
    });
    var undi = calon.map(function (c, i) {
      var sisihan = Math.sqrt(jangka[i]) * 0.9, u = jangka[i] + (rng() + rng() + rng() - 1.5) * 2 * sisihan;
      return { id: c.id, nama: c.nama, undi: Math.max(0, Math.round(u)), disokong: c.id === sokId };
    });
    undi.sort(function (a, c) { return c.undi - a.undi; });
    var menang = undi[0];
    var res = { tahun: p.tahun, pemenangId: menang.id, pemenang: menang.nama, disokong: b.sokongan ? b.sokongan.nama : null, disokongMenang: !!(b.sokongan && b.sokongan.calonId === menang.id), undi: undi, blokUndi: blokHadir, hadir: hadir };
    b.keputusan = res;
    var kesan = {}, mesej;
    if (b.sokongan) {
      if (res.disokongMenang) {
        kesan.ip = 8; kesan.reputasi = 2;
        mesej = 'Calon sokongan blok sayap anda, ' + menang.nama + ', dipilih sebagai Ketua Bahagian (' + menang.undi + ' undi). Beliau berhutang budi kepada anda.';
        if (b.sokongan.mata > 0) {
          b.janji.push({ tahun: p.tahun, calonId: menang.id, nama: menang.nama, dun: b.sokongan.dun, parlimen: b.sokongan.parlimen, mata: b.sokongan.mata, status: 'menunggu', kemungkinan: b.sokongan.kemungkinan });
          mesej += ' Janji kuota ' + b.sokongan.mata + ' mata akan diuji pada Penetapan Calon tahun depan.';
        }
      } else {
        kesan.reputasi = -2; kesan.ip = -3;
        b.laras = clamp(b.laras - 2, -C.LARAS_MAKS, C.LARAS_MAKS);
        mesej = 'Calon sokongan anda, ' + b.sokongan.nama + ', kalah. ' + menang.nama + ' dipilih sebagai Ketua Bahagian dan mengingati pihak yang tidak menyokongnya. Janji kuota terbatal.';
      }
    } else {
      mesej = menang.nama + ' dipilih sebagai Ketua Bahagian. Blok sayap anda tidak mengikat sokongan kepada sesiapa.';
    }
    res.mesej = mesej;
    var r = s.applyEffects(kesan, { kiraTindakan: false, patch: { blok: b }, log: { tindakan: 'blok_perlumbaan', nama: 'Pemilihan Ketua Bahagian: ' + menang.nama, peringkat: 'pemilihan' } });
    return { ok: !!r.ok, mesej: mesej, keputusan: res, profil: r.profil };
  }

  /* ------------------------------------------------------------------------
     5. PENETAPAN CALON (janji kuota ditunaikan atau dimungkiri)
     ------------------------------------------------------------------------ */
  /** Dipanggil pada pertukaran tahun. Pulang { peristiwa: [] }. opts.rng boleh diberi untuk ujian. */
  function prosesTahunBaharu(opts) {
    opts = opts || {};
    var s = S(), p = s && s.loadPlayer(), out = { peristiwa: [] };
    if (!p || !p.blok || !Array.isArray(p.blok.janji)) { return out; }
    var b = keadaan(p), C = CONFIG, m = meter(p), nilaiMeter = m ? m.nilai : 50, kesan = {}, perlu = false;
    var rng = opts.rng || Math.random;
    b.janji.forEach(function (j) {
      if (j.status !== 'menunggu' || j.tahun >= p.tahun) { return; }
      perlu = true;
      var tunai = rng() < kebarangkalianJanji(j.mata, nilaiMeter), A = tunai ? C.DITUNAI : C.DIMUNGKIRI;
      j.status = tunai ? 'ditepati' : 'dimungkiri'; j.tahunSelesai = p.tahun;
      kesan.ip = (kesan.ip || 0) + A.ip; kesan.reputasi = (kesan.reputasi || 0) + A.reputasi;
      kesan.kesetiaan = kesan.kesetiaan || {};
      Object.keys(A.kesetiaan).forEach(function (k) { kesan.kesetiaan[k] = (kesan.kesetiaan[k] || 0) + A.kesetiaan[k]; });
      if (A.stress) { kesan.stress = (kesan.stress || 0) + A.stress; }
      b.laras = clamp(b.laras + A.laras, -C.LARAS_MAKS, C.LARAS_MAKS);
      if (tunai) { b.kerusiDiperoleh += j.mata; }
      var teks = (j.parlimen ? j.parlimen + ' Parlimen' : '') + (j.parlimen && j.dun ? ' + ' : '') + (j.dun ? j.dun + ' DUN' : '');
      out.peristiwa.push({ jenis: tunai ? 'blok_janji_tunai' : 'blok_janji_mungkir',
        mesej: tunai ? 'Penetapan Calon: Ketua Bahagian ' + j.nama + ' menunaikan janji. Ahli sayap anda dicalonkan untuk ' + teks + '. Pengaruh blok sayap naik.'
                     : 'Penetapan Calon: Ketua Bahagian ' + j.nama + ' memungkiri janji ' + teks + ' kepada sayap anda. Ahli sayap kecewa dan pengaruh blok merosot.' });
    });
    if (!perlu) { return out; }
    var stres = kesan.stress, patchB = { blok: b }; delete kesan.stress;
    if (out.peristiwa.some(function (e) { return e.jenis === 'blok_janji_tunai'; })) {                 // v14.54: janji ditepati = +1 kerusi perwakilan sayap tahun ini
      var SYc = modul('MyPolitikSayap', 'sayap.js'), had = (SYc && SYc.TS_CONFIG && SYc.TS_CONFIG.MAKS_BONUS_KUOTA) || 2, bk = p.bonusKuota && p.bonusKuota.tahun === p.tahun ? p.bonusKuota.kerusi : 0;
      if (bk < had) { patchB.bonusKuota = { tahun: p.tahun, kerusi: bk + 1 }; out.peristiwa.push({ jenis: 'blok_kuota', mesej: 'Janji ditepati: +1 kerusi perwakilan sayap tahun ' + p.tahun + '.' }); }
    }
    s.applyEffects(kesan, { kiraTindakan: false, patch: patchB, log: { tindakan: 'blok_penetapan_calon', nama: 'Penetapan Calon: janji kuota sayap', peringkat: 'pemilihan' } });
    if (stres) { var ST = modul('MyPolitikStres', 'stress.js'); if (ST && ST.laras) { ST.laras({ stress: stres }); } }
    return out;
  }

  return {
    CONFIG: CONFIG, sayapBahagian: sayapBahagian, meter: meter, senaraiCalon: senaraiCalon, ringkasan: ringkasan,
    sebabTutup: sebabTutup, runding: runding, selesaikanPerlumbaan: selesaikanPerlumbaan, prosesTahunBaharu: prosesTahunBaharu,
    kebarangkalianJanji: kebarangkalianJanji, mataTuntutan: mataTuntutan
  };
});
/* js/misi.js */
;/* ==========================================================================
   Nusa Politik — js/misi.js   (v6.7)
   Penyatuan Mod Kerjaya Berbilang Sayap:
     1. Misi Bulanan mengikut sayap (Pemuda / Wanita / Puteri), dengan rentetan (streak).
     2. Undi Tidak Percaya: amaran bila sokongan akar umbi merudum; undi dijalankan jika berterusan.
     3. Acara transisi umur rasmi (amaran tahunan; pelucutan jawatan sayap dibuat oleh hayat.js).

   Andaian (laras dalam CONFIG):
     - Misi bulanan: satu misi setiap bulan, bertukar mengikut bulan; sekali sebulan; kos 3 AP.
       Rentetan 3 bulan berturut-turut memberi bonus, kemudian ditetapkan semula. Bulan terlepas
       hanya memutuskan rentetan (tiada denda).
     - Undi Tidak Percaya terpakai kepada pemegang mana-mana jawatan sayap. "Sokongan sayap"
       ialah Sokongan Akar Umbi (diwakili oleh data permainan sedia ada).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikMisi = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function SY() { return modul('MyPolitikSayap', 'sayap.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function indeks(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    MISI_KOS_AP: 3,
    RENTETAN_BONUS: 3,
    RENTETAN_GANJARAN: { ip: 15, reputasi: 2, kesetiaan: { akarUmbi: 5 } },
    AMBANG_AMARAN: 45,                   // akar umbi di bawah ini: amaran awal
    AMBANG_UNDI: 35,                     // akar umbi di bawah ini: bulan rendah dikira
    BULAN_UNTUK_UNDI: 2,                 // bilangan bulan berturut-turut rendah sebelum undi dijalankan
    KEBAL_BULAN: 6,                      // selepas menang undi, kebal daripada undi baharu
    KALAH: { ip: -8, reputasi: -4 },
    MENANG: { reputasi: 1 },
    NOISE: 20                            // kebolehubahan peratus sokongan (+/- separuh nilai ini)
  };

  /* ------------------------------------------------------------------------
     1. MISI BULANAN
     ------------------------------------------------------------------------ */
  var MISI = {
    pemuda: [
      { id: 'himpunan_belia', nama: 'Himpunan Belia', ikon: '🔥',
        penerangan: 'Anjurkan himpunan belia di Bahagian. Gema besar dan IP tinggi, tetapi keletihan dan risiko kejadian tidak diingini.',
        kesan: { ap: -3, myr: -500, ip: 30, reputasi: 1, kesetiaan: { akarUmbi: 4 } }, stres: { stress: 10 },
        risiko: { peluang: 0.30, kesan: { reputasi: -3 }, stres: { stress: 6 }, mesej: 'Himpunan menjadi tegang dan disorot media. Reputasi -3, Stress +6.' } },
      { id: 'gerak_gempur_media', nama: 'Gerak Gempur Media', ikon: '📱',
        penerangan: 'Kempen serangan media sosial pasukan siber Pemuda. IP tinggi, tetapi menguji saraf.',
        kesan: { ap: -3, myr: -200, ip: 26, kesetiaan: { akarUmbi: 2 } }, stres: { stress: 8 },
        risiko: { peluang: 0.25, kesan: { reputasi: -2 }, stres: { stress: 5 }, mesej: 'Kempen tular atas sebab salah dan dikritik netizen. Reputasi -2, Stress +5.' } },
      { id: 'liga_futsal', nama: 'Liga Futsal Belia', ikon: '⚽',                                     // v14.53
        penerangan: 'Anjurkan liga futsal antara kampung untuk anak muda. Sokongan akar umbi dan perwakilan naik dengan risiko rendah.',
        kesan: { ap: -3, myr: -400, ip: 14, kesetiaan: { akarUmbi: 6, perwakilan: 3 } }, stres: { stress: 4 } },
      { id: 'kem_kepimpinan', nama: 'Kem Kepimpinan Belia', ikon: '⛺',
        penerangan: 'Latih kader muda dalam kem hujung minggu. AJK lebih setia dan IP sederhana.',
        kesan: { ap: -3, myr: -600, ip: 18, kesetiaan: { ajk: 6, akarUmbi: 2 } }, stres: { stress: 6 } }
    ],
    wanita: [
      { id: 'ziarah_kasih_wanita', nama: 'Ziarah Kasih', ikon: '🤝',
        penerangan: 'Ziarah keluarga warga emas dan ibu tunggal di Cawangan. Menguatkan sokongan dan menenangkan fikiran.',
        kesan: { ap: -3, myr: -350, ip: 8, kesetiaan: { akarUmbi: 14, ajk: 4 } }, stres: { stress: -12, kesihatan: 2 } },
      { id: 'bakul_makanan', nama: 'Agihan Bakul Makanan', ikon: '🧺',
        penerangan: 'Agihkan bakul makanan kepada keluarga B40 bersama AJK Wanita. Sokongan akar umbi dan perwakilan naik.',
        kesan: { ap: -3, myr: -450, ip: 6, kesetiaan: { akarUmbi: 12, perwakilan: 4 } }, stres: { stress: -8 } },
      { id: 'bengkel_usahawan', nama: 'Bengkel Usahawan Wanita', ikon: '🧵',                         // v14.53
        penerangan: 'Bengkel jahitan, kraf dan pemasaran dalam talian untuk suri rumah. Sokongan akar umbi dan reputasi naik.',
        kesan: { ap: -3, myr: -400, ip: 10, reputasi: 1, kesetiaan: { akarUmbi: 10 } }, stres: { stress: -4 } },
      { id: 'klinik_bergerak', nama: 'Klinik Kesihatan Bergerak', ikon: '🩺',
        penerangan: 'Bawa saringan kesihatan percuma ke kampung bersama doktor sukarelawan. Sokongan akar umbi, perwakilan dan AJK naik.',
        kesan: { ap: -3, myr: -500, ip: 8, kesetiaan: { akarUmbi: 8, perwakilan: 4, ajk: 2 } }, stres: { stress: -6 } }
    ],
    puteri: [
      { id: 'outreach_genz', nama: 'Outreach Gen-Z', ikon: '🎯',
        penerangan: 'Hubungi pengundi Gen-Z melalui kafe, kampus dan kandungan pendek. Keahlian baharu dan kuota perwakilan.',
        kesan: { ap: -3, myr: -300, ip: 10, kesetiaan: { perwakilan: 6, akarUmbi: 3 } }, khas: { ahli: { puteri: 4, pemuda: 2 }, kuota: 1 } },
      { id: 'sukarelawan_komuniti', nama: 'Sukarelawan Komuniti', ikon: '🙌',
        penerangan: 'Kerahkan sukarelawan Puteri untuk gotong-royong komuniti. Menarik ahli baharu dan menambah kuota.',
        kesan: { ap: -3, myr: -250, ip: 8, kesetiaan: { akarUmbi: 6, perwakilan: 4 } }, khas: { ahli: { puteri: 5, pemuda: 1 }, kuota: 1 } },
      { id: 'daftar_pemilih', nama: 'Kempen Daftar Pemilih Muda', ikon: '🗳️',                       // v14.53
        penerangan: 'Bantu anak muda menyemak dan mengemas kini daftar pemilih. Keahlian baharu dan kuota perwakilan.',
        kesan: { ap: -3, myr: -200, ip: 9, kesetiaan: { perwakilan: 5, akarUmbi: 2 } }, khas: { ahli: { puteri: 3, pemuda: 3 }, kuota: 1 } },
      { id: 'bengkel_digital', nama: 'Bengkel Kandungan Digital', ikon: '🎬',
        penerangan: 'Latih ahli menghasilkan video pendek dan infografik. Keahlian baharu dan kuota perwakilan.',
        kesan: { ap: -3, myr: -350, ip: 11, kesetiaan: { perwakilan: 4, akarUmbi: 3 } }, khas: { ahli: { puteri: 4, pemuda: 1 }, kuota: 1 } }
    ],
    utama: [                                                                                          // v14.53: laluan Utama / Induk turut ada misi bulanan
      { id: 'jamuan_rakyat', nama: 'Jamuan Rakyat', ikon: '🍛',
        penerangan: 'Jamuan terbuka bersama penduduk dan pemimpin tempatan. Sokongan akar umbi naik dan fikiran lebih tenang.',
        kesan: { ap: -3, myr: -600, ip: 12, kesetiaan: { akarUmbi: 8 } }, stres: { stress: -4 } },
      { id: 'ceramah_dasar', nama: 'Ceramah Dasar Parti', ikon: '🎤',
        penerangan: 'Terangkan dasar dan pencapaian parti kepada ahli. AJK dan perwakilan lebih yakin.',
        kesan: { ap: -3, myr: -300, ip: 14, kesetiaan: { ajk: 4, perwakilan: 4 } }, stres: { stress: 5 } },
      { id: 'gotong_royong_perdana', nama: 'Gotong-Royong Perdana', ikon: '🧹',
        penerangan: 'Gerakkan ahli membersihkan kawasan awam bersama penduduk. Reputasi dan akar umbi naik.',
        kesan: { ap: -3, myr: -250, ip: 8, reputasi: 1, kesetiaan: { akarUmbi: 7 } }, stres: { stress: -6 } },
      { id: 'dialog_pemimpin', nama: 'Dialog Bersama Pemimpin', ikon: '🤝',
        penerangan: 'Bawa pemimpin kanan bertemu ahli. Pemimpin tempatan dan AJK lebih rapat, tetapi soalan pedas boleh tular.',
        kesan: { ap: -3, myr: -500, ip: 16, kesetiaan: { ketuaCawangan: 5, ajk: 2 } }, stres: { stress: 6 },
        risiko: { peluang: 0.2, kesan: { reputasi: -2 }, stres: { stress: 4 }, mesej: 'Dialog dicemari soalan pedas yang tular. Reputasi -2, Stress +4.' } }
    ]
  };

  function misiBulanIni(p) {
    var k = SY() && SY().kod(p), pool = MISI[k];
    return pool ? pool[indeks(p) % pool.length] : null;
  }

  function keadaanMisi(p) {
    var m = p && p.misi ? salin(p.misi) : {};
    if (typeof m.rentetan !== 'number') { m.rentetan = 0; }
    if (m.terakhir && m.terakhir < indeks(p) - 1) { m.rentetan = 0; }          // rentetan terputus jika bulan lepas terlepas
    return m;
  }

  function semakMisi(d, p) {
    var Et = modul('MyPolitikEtika', 'etika.js');
    if (Et) { var hak = Et.semakHak(p, 'tindakan'); if (!hak.boleh) { return { boleh: false, sebab: hak.sebab }; } }
    var m = p.misi;
    if (m && m.terakhir === indeks(p)) { return { boleh: false, sebab: 'Misi bulan ini sudah dilaksanakan. Misi baharu bulan depan.' }; }
    if (p.ap + (d.kesan.ap || 0) < 0) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + Math.abs(d.kesan.ap) + ').' }; }
    var Sv = S(); if (d.kesan.myr < 0 && Sv && Sv.cukupDana && !Sv.cukupDana(p, -d.kesan.myr)) { return { boleh: false, sebab: Sv.ralatDana(p, -d.kesan.myr) }; }   // v8.0: kos selepas pengali kesukaran
    return { boleh: true, sebab: '' };
  }

  /** Misi bulan ini untuk UI (v14.53: termasuk laluan Utama). */
  function getMisi(profil) {
    var s = S(), p = profil || (s && s.loadPlayer()), d = p ? misiBulanIni(p) : null;
    if (!d) { return null; }
    var st = semakMisi(d, p), m = keadaanMisi(p), kp = s.kesanPapar ? s.kesanPapar(p, d.kesan) : d.kesan;   // v8.0: kos dipaparkan ikut tahap kesukaran
    return {
      id: d.id, nama: d.nama, ikon: d.ikon, penerangan: d.penerangan, sayap: SY().kod(p),
      ringkas: s.ringkasPerubahan({ ip: kp.ip || 0, myr: kp.myr || 0, ap: kp.ap || 0, reputasi: kp.reputasi || 0, kesetiaan: kp.kesetiaan || {} }) +
        (d.stres ? ', Stress ' + (d.stres.stress > 0 ? '+' : '') + d.stres.stress : '') + (d.khas ? ', ahli baharu dan +1 kerusi perwakilan' : '') + (d.risiko ? ' (risiko ' + Math.round(d.risiko.peluang * 100) + '%)' : ''),
      selesai: !!(p.misi && p.misi.terakhir === indeks(p)), rentetan: m.rentetan, sasaranRentetan: CONFIG.RENTETAN_BONUS,
      boleh: st.boleh, sebab: st.sebab, kesan: salin(d.kesan), stres: d.stres ? salin(d.stres) : null
    };
  }

  /** Laksanakan misi bulan ini. opts.rng untuk ujian. Pulang { ok, mesej, ... }. */
  function jalankanMisi(id, opts) {
    opts = opts || {};
    var s = S(), p = s && s.loadPlayer();
    if (!p) { return { ok: false, kod: 'tiada_profil', ralat: 'Tiada profil pemain.' }; }
    var d = misiBulanIni(p);
    if (!d || d.id !== id) { return { ok: false, kod: 'bukan_misi_bulan_ini', ralat: 'Ini bukan misi bulan ini untuk sayap anda.' }; }
    var st = semakMisi(d, p);
    if (!st.boleh) { return { ok: false, kod: 'tidak_boleh', ralat: st.sebab }; }

    var rng = opts.rng || Math.random, K = modul('MyPolitikCalendar', 'calendar.js'), kesan = salin(d.kesan), nota = '';
    if (K && K.skalaKesan) { kesan = K.skalaKesan(p, kesan); }
    var stres = d.stres ? salin(d.stres) : null, patch = {};

    if (d.risiko && rng() < d.risiko.peluang) {                       // kejadian tidak diingini
      Object.keys(d.risiko.kesan).forEach(function (k) { kesan[k] = (kesan[k] || 0) + d.risiko.kesan[k]; });
      if (d.risiko.stres) { stres = stres || { stress: 0 }; stres.stress += d.risiko.stres.stress; }
      nota += ' ' + d.risiko.mesej;
    }
    if (d.khas) {                                                       // keahlian dan kuota (Puteri)
      var info = salin(p.cawanganInfo || {}), tc = SY().TS_CONFIG || { MAKS_AHLI_CAWANGAN: 500, MAKS_BONUS_KUOTA: 2 };
      var tambah = d.khas.ahli.puteri + d.khas.ahli.pemuda, jumlah = Math.min(tc.MAKS_AHLI_CAWANGAN, (Number(info.jumlahAhli) || 0) + tambah), sebenar = jumlah - (Number(info.jumlahAhli) || 0);
      if (sebenar > 0) {
        info.jumlahAhli = jumlah;
        if (info.kumpulan) { var pu = Math.min(sebenar, d.khas.ahli.puteri); info.kumpulan.puteri = (info.kumpulan.puteri || 0) + pu; info.kumpulan.pemuda = (info.kumpulan.pemuda || 0) + (sebenar - pu); }
        patch.cawanganInfo = info; nota += ' ' + sebenar + ' ahli baharu direkrut.';
      }
      var bk = p.bonusKuota && p.bonusKuota.tahun === p.tahun ? p.bonusKuota.kerusi : 0;
      if (bk < tc.MAKS_BONUS_KUOTA) { patch.bonusKuota = { tahun: p.tahun, kerusi: bk + 1 }; nota += ' +1 kerusi perwakilan tahun ' + p.tahun + '.'; }
      else { nota += ' Bonus kerusi perwakilan tahun ini sudah mencapai had.'; }
    }

    var m = keadaanMisi(p), idx = indeks(p);
    m.rentetan += 1; m.terakhir = idx; m.id = d.id; m.tahun = p.tahun; m.bulan = p.bulan; m.jumlah = (m.jumlah || 0) + 1;
    var bonus = null;
    if (m.rentetan >= CONFIG.RENTETAN_BONUS) {
      bonus = CONFIG.RENTETAN_GANJARAN;
      kesan.ip = (kesan.ip || 0) + bonus.ip; kesan.reputasi = (kesan.reputasi || 0) + bonus.reputasi;
      kesan.kesetiaan = kesan.kesetiaan || {};
      Object.keys(bonus.kesetiaan).forEach(function (k) { kesan.kesetiaan[k] = (kesan.kesetiaan[k] || 0) + bonus.kesetiaan[k]; });
      nota += ' Rentetan ' + CONFIG.RENTETAN_BONUS + ' bulan: bonus ' + s.ringkasPerubahan({ ip: bonus.ip, reputasi: bonus.reputasi, kesetiaan: bonus.kesetiaan }) + '.';
      m.rentetan = 0;
    }
    patch.misi = m;

    var r = s.applyEffects(kesan, { kiraTindakan: false, patch: patch, log: { tindakan: 'misi_' + d.id, nama: 'Misi bulanan: ' + d.nama, peringkat: 'sayap' } });
    if (!r.ok) { return r; }
    var ST = modul('MyPolitikStres', 'stress.js');
    if (stres && ST && ST.laras) { ST.laras(stres); }
    var mesej = d.nama + ': ' + s.ringkasPerubahan(r.perubahan) + '.' + (stres ? ' Stress ' + (stres.stress > 0 ? '+' : '') + stres.stress + '.' : '') + nota;
    return { ok: true, mesej: mesej, bonusRentetan: !!bonus, rentetan: m.rentetan, perubahan: r.perubahan, profil: r.profil };
  }

  /* ------------------------------------------------------------------------
     2. UNDI TIDAK PERCAYA
     ------------------------------------------------------------------------ */
  /** Jawatan sayap tertinggi yang dipegang, atau null. */
  function jawatanSayapTertinggi(p) {
    var t = null;
    (Array.isArray(p && p.jawatanList) ? p.jawatanList : []).forEach(function (j) { if (j.kumpulan === 'sayap' && (!t || (j.pangkat || 0) > (t.pangkat || 0))) { t = j; } });
    return t;
  }

  function keadaanUndi(p) {
    var u = p && p.undiTP ? salin(p.undiTP) : {};
    if (typeof u.bulanRendah !== 'number') { u.bulanRendah = 0; }
    return u;
  }

  /** Amaran semasa untuk UI: { tahap: 'amaran'|'kritikal', akarUmbi, bulanRendah, mesej } atau null. */
  function amaranUndi(profil) {
    var s = S(), p = profil || (s && s.loadPlayer());
    if (!p || p.tamat || !jawatanSayapTertinggi(p)) { return null; }
    var au = p.kesetiaan ? Number(p.kesetiaan.akarUmbi) || 0 : 0, u = keadaanUndi(p), j = jawatanSayapTertinggi(p);
    if (u.kebalSehingga && u.kebalSehingga >= indeks(p)) { return null; }
    if (au < CONFIG.AMBANG_UNDI) {
      return { tahap: 'kritikal', akarUmbi: au, bulanRendah: u.bulanRendah, jawatan: j.jawatan,
        mesej: 'Sokongan akar umbi sayap anda hanya ' + au + '%. Ahli sayap sedang mengumpul tandatangan Undi Tidak Percaya terhadap ' + j.jawatan + '. ' +
          (u.bulanRendah >= 1 ? 'Jika kekal rendah bulan depan, undi akan diadakan.' : 'Naikkan sokongan sebelum pertukaran bulan.') };
    }
    if (au < CONFIG.AMBANG_AMARAN) {
      return { tahap: 'amaran', akarUmbi: au, bulanRendah: 0, jawatan: j.jawatan, mesej: 'Sokongan akar umbi sayap merudum (' + au + '%). Di bawah ' + CONFIG.AMBANG_UNDI + '%, Undi Tidak Percaya boleh dibawa terhadap ' + j.jawatan + '.' };
    }
    return null;
  }

  /** Pecahan sokongan undi (0-100) bagi simulasi. */
  function sokonganUndi(p, rng) {
    var k = p.kesetiaan || {}, asas = (k.akarUmbi || 0) * 0.6 + (k.ajk || 0) * 0.2 + (Number(p.reputasi) || 0) * 0.2;
    return clamp(Math.round(asas + (rng() - 0.5) * CONFIG.NOISE), 0, 100);
  }

  /** Proses bulanan (dipanggil oleh Calendar.majuBulan). Pulang { peristiwa: [] }. opts.rng untuk ujian. */
  function prosesBulan(opts) {
    opts = opts || {};
    var s = S(), p = s && s.loadPlayer(), out = { peristiwa: [] };
    if (!p || p.tamat) { return out; }
    var j = jawatanSayapTertinggi(p), u = keadaanUndi(p), idx = indeks(p);
    if (!j) { if (u.bulanRendah) { u.bulanRendah = 0; s.applyEffects({}, { kiraTindakan: false, patch: { undiTP: u } }); } return out; }
    var au = p.kesetiaan ? Number(p.kesetiaan.akarUmbi) || 0 : 0, rng = opts.rng || Math.random;
    if (u.kebalSehingga && u.kebalSehingga >= idx) { return out; }

    if (au >= CONFIG.AMBANG_UNDI) { if (u.bulanRendah) { u.bulanRendah = 0; s.applyEffects({}, { kiraTindakan: false, patch: { undiTP: u } }); } return out; }
    u.bulanRendah += 1;
    if (u.bulanRendah < CONFIG.BULAN_UNTUK_UNDI) {
      s.applyEffects({}, { kiraTindakan: false, patch: { undiTP: u } });
      out.peristiwa.push({ jenis: 'undi_tp_amaran', mesej: 'Amaran Undi Tidak Percaya: sokongan akar umbi sayap tinggal ' + au + '%. Usul tidak percaya terhadap ' + j.jawatan + ' akan dibawa bulan depan jika sokongan masih rendah.' });
      return out;
    }

    var peratus = sokonganUndi(p, rng), kalah = peratus < 50, hasil = { jenis: kalah ? 'undi_tp_kalah' : 'undi_tp_menang' };
    u.bulanRendah = 0;
    if (kalah) {
      s.applyEffects({ ip: CONFIG.KALAH.ip, reputasi: CONFIG.KALAH.reputasi }, { kiraTindakan: false, patch: { undiTP: u }, log: { tindakan: 'undi_tidak_percaya', nama: 'Kalah Undi Tidak Percaya: ' + j.jawatan, peringkat: 'sayap' } });
      var ST = modul('MyPolitikStres', 'stress.js'), lp = ST && ST.lucutJawatan ? ST.lucutJawatan(j.kod) : null;
      hasil.mesej = 'Undi Tidak Percaya: ' + peratus + '% ahli sayap menyokong anda (perlu 50%). Anda hilang jawatan ' + j.jawatan + ' (IP ' + CONFIG.KALAH.ip + ', Reputasi ' + CONFIG.KALAH.reputasi + '). Bertanding semula pada pemilihan seterusnya.' + (lp && lp.ok ? '' : '');
    } else {
      u.kebalSehingga = idx + CONFIG.KEBAL_BULAN;
      s.applyEffects({ reputasi: CONFIG.MENANG.reputasi }, { kiraTindakan: false, patch: { undiTP: u }, log: { tindakan: 'undi_tidak_percaya', nama: 'Selamat Undi Tidak Percaya: ' + j.jawatan, peringkat: 'sayap' } });
      hasil.mesej = 'Undi Tidak Percaya: ' + peratus + '% ahli sayap menyokong anda. Anda selamat mempertahankan ' + j.jawatan + ' dan kebal ' + CONFIG.KEBAL_BULAN + ' bulan. Pulihkan sokongan akar umbi segera.';
    }
    out.peristiwa.push(hasil);
    return out;
  }

  /* ------------------------------------------------------------------------
     3. ACARA TRANSISI UMUR RASMI (amaran tahunan)
     ------------------------------------------------------------------------ */
  /** Dipanggil pada pertukaran tahun. Peringatan rasmi bagi Pemuda/Puteri yang menghampiri had umur. */
  function prosesTahunBaharu() {
    var s = S(), p = s && s.loadPlayer(), out = { peristiwa: [] }, sy = SY();
    if (!p || p.tamat || !sy || !sy.notisTransisi) { return out; }
    var n = sy.notisTransisi(p);
    if (!n || n.baki <= 0) { return out; }
    out.peristiwa.push({ jenis: 'transisi_amaran', mesej: 'Notis Rasmi Majlis Sayap ' + sy.INFO[n.sayap].nama + ': ' + n.tajuk + '. Anda berumur ' + n.umur + ' tahun; had umur sayap ialah ' + n.had + '. ' +
      'Dalam ' + n.baki + ' tahun, anda wajib bertransisi dan bertanding di Dewan Induk. Jawatan sayap anda akan dilepaskan pada upacara graduasi. Pupuk IP dan akar umbi sekarang untuk Legacy Loyalty (anggaran +' + n.anggaran + ').' });
    return out;
  }

  return {
    CONFIG: CONFIG, MISI: MISI, getMisi: getMisi, jalankanMisi: jalankanMisi,
    amaranUndi: amaranUndi, prosesBulan: prosesBulan, prosesTahunBaharu: prosesTahunBaharu,
    jawatanSayapTertinggi: jawatanSayapTertinggi
  };
});
