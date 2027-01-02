/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/jawatan.js */
;/* ==========================================================================
   Nusa Politik — js/jawatan.js   (v3.0)
   Katalog jawatan, pegangan berbilang peringkat dan mandat perwakilan tahunan.

   1. Pegangan berbilang (multi-holding)
        profil.jawatanList = [{ kod, jawatan, peringkat:'cawangan'|'bahagian'|'pusat', kumpulan:'utama'|'sayap',
                                sayap, pangkat, tahun }]
        v5.7 PERTINDIHAN MENEGAK: boleh memegang jawatan di peringkat BERBEZA serentak (Cawangan + Bahagian + Pusat),
        tetapi hanya SATU jawatan bagi setiap peringkat (utama atau sayap - contoh: Ketua Bahagian dan Ketua Pemuda
        Bahagian tidak boleh serentak). Menang jawatan lebih tinggi di peringkat yang sama menggantikan jawatan lama.
        Beban pelbagai jawatan dikawal oleh Stress (stress.js).
        profil.pangkatUtamaLalu = pangkat utama yang dilepaskan demi sayap (untuk syarat tangga jawatan utama).
        profil.jawatan sentiasa = nama jawatan berpangkat tertinggi (sandaran untuk modul lama).
   2. Jawatan mengikut sayap
        v5.9: Sayap pemain = profil.sayap ('utama' = tiada sayap | pemuda | puteri | wanita), dipilih semasa pendaftaran (lihat sayap.js). Simpanan lama mengikut avatar. Kategori bertukar mengikut umur pada tahun baharu (hayat.js); jawatan sayap lama kekal sehingga pemilihan seterusnya.
        Hanya jawatan sayap yang sepadan dibuka. Jawatan utama dibuka kepada semua.
   3. Mandat perwakilan (sah tahun semasa SAHAJA)
        profil.perwakilan = { cawangan: <tahun menang>|0, bahagian: <tahun menang>|0 }
        Sah jika nilai === profil.tahun. Tahun baharu = mandat luput, bertanding semula di Cawangan.
        Ex-officio: pemegang jawatan Bahagian/Pusat hadir Bahagian secara automatik;
        Ketua Bahagian dan pemegang jawatan Pusat hadir PAU secara automatik.
   ========================================================================== */
(function (root, factory) {
  var S = root.MyPolitikSave || (typeof module === 'object' && typeof require === 'function' ? require('./save.js') : null);
  var api = factory(S);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikJawatan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (S) {
  'use strict';

  function etika() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikEtika) { return g.MyPolitikEtika; } try { return typeof require === 'function' ? require('./etika.js') : null; } catch (e) { return null; } }

  function struktur() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikStruktur) { return g.MyPolitikStruktur; } try { return typeof require === 'function' ? require('./struktur.js') : null; } catch (e) { return null; } }   // v13.57: struktur jawatan ikut parti

  var BIASA = 'Ahli Biasa';
  var SAYAP = ['pemuda', 'puteri', 'wanita', 'putera'];                          // v13.3: Putera (MIC sahaja; katalogUntuk hanya memaparkan sayap pemain)
  var NAMA_SAYAP = { pemuda: 'Pemuda', puteri: 'Puteri', wanita: 'Wanita', putera: 'Putera' };
  var LABEL_PERINGKAT = { cawangan: 'Cawangan', bahagian: 'Bahagian', pusat: 'Pusat', sayap_cawangan: 'Sayap Cawangan', sayap_bahagian: 'Sayap Bahagian', sayap_pau: 'Sayap Pusat' };

  /* ------------------------------------------------------------------------
     KATALOG. ipMin dan pangkatMin ialah andaian permainan, boleh diubah di sini.
       pangkatMin : pangkat tertinggi yang mesti sudah dipegang (di mana-mana peringkat)
       kesukaran  : tambahan kekuatan pesaing (jawatan lebih tinggi, pesaing lebih kuat)
     ------------------------------------------------------------------------ */
  var KATALOG = [];
  function tambah(d) { d.kumpulan = d.kumpulan || 'utama'; d.sayap = d.sayap || null; d.kerusi = d.kerusi || 1; d.kesukaran = d.kesukaran || 0; d.pangkatMin = d.pangkatMin || 0; KATALOG.push(d); }

  // Cawangan
  tambah({ kod: 'ajk_cawangan',   jawatan: 'AJK Cawangan',   peringkat: 'cawangan', pangkat: 1, kerusi: 15, pesaing: 9, ipMin: 50 });      // v13.4: 15 AJK dipilih (Perlembagaan UMNO 2025 Fasal 18.1.7); pesaing ditambah supaya peluang menang kekal
  tambah({ kod: 'naib_pengerusi_cawangan', jawatan: 'Naib Ketua Cawangan', peringkat: 'cawangan', pangkat: 2.2, ipMin: 60, pangkatMin: 1, kesukaran: 2, khas: true });   // v13.57: jawatan khas (MCA Perkara 102: 1 Naib Pengerusi Cawangan); tertutup kecuali dibuka js/struktur.js
  tambah({ kod: 'naib_ketua_cawangan', jawatan: 'Timbalan Ketua Cawangan', peringkat: 'cawangan', pangkat: 2.5, ipMin: 70, pangkatMin: 1, kesukaran: 4 });   // v7.39 (pangkat pecahan supaya tangga sedia ada tidak berubah); v13.4: Fasal 18.1.2 Timbalan Ketua (tiada Naib Ketua Cawangan; kod dikekalkan untuk simpanan lama)
  tambah({ kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', pangkat: 3, ipMin: 95, pangkatMin: 1, kesukaran: 8 });
  // Bahagian
  tambah({ kod: 'ajk_bahagian',        jawatan: 'AJK Bahagian',        peringkat: 'bahagian', pangkat: 4, kerusi: 20, pesaing: 5, ipMin: 140, pangkatMin: 1, perluBahagian: true, kesukaran: 6, keahlian: 36, fasal: 'Fasal 15.5' });
  tambah({ kod: 'timbalan_ketua_bahagian', jawatan: 'Timbalan Ketua Bahagian', peringkat: 'bahagian', pangkat: 6.5, ipMin: 200, pangkatMin: 4, perluBahagian: true, kesukaran: 17, keahlian: 36, fasal: 'Fasal 15.5' });   // v7.39
  tambah({ kod: 'naib_ketua_bahagian', jawatan: 'Naib Ketua Bahagian', peringkat: 'bahagian', pangkat: 6, ipMin: 185, pangkatMin: 4, perluBahagian: true, kesukaran: 14, keahlian: 36, fasal: 'Fasal 15.5' });
  tambah({ kod: 'ketua_bahagian',      jawatan: 'Ketua Bahagian',      peringkat: 'bahagian', pangkat: 7, ipMin: 220, pangkatMin: 4, perluBahagian: true, kesukaran: 20, keahlian: 36, fasal: 'Fasal 15.5' });
  // Pusat (tahun pemilihan; v13.5 UMNO: diundi di Mesyuarat Perwakilan Bahagian bulan 6, Fasal 9.3)
  tambah({ kod: 'ahli_mkt',          jawatan: 'Ahli MKT',         peringkat: 'pusat', pangkat: 8,  kerusi: 25, pesaing: 20, ipMin: 250, pangkatMin: 7, perluPAU: true, kesukaran: 14, penggal: true });
  tambah({ kod: 'naib_presiden',     jawatan: 'Naib Presiden',    peringkat: 'pusat', pangkat: 10, kerusi: 3,  ipMin: 300, pangkatMin: 8, perluPAU: true, kesukaran: 24, penggal: true });
  tambah({ kod: 'timbalan_presiden', jawatan: 'Timbalan Presiden', peringkat: 'pusat', pangkat: 11, ipMin: 350, pangkatMin: 8, perluPAU: true, kesukaran: 30, penggal: true });
  tambah({ kod: 'naib_presiden_kanan', jawatan: 'Naib Presiden Kanan', peringkat: 'pusat', pangkat: 10.5, kerusi: 1, ipMin: 320, pangkatMin: 8, perluPAU: true, kesukaran: 27, penggal: true, khas: true });   // v13.63: jawatan khas (PBB, PDP; Wikipedia)
  tambah({ kod: 'presiden',          jawatan: 'Presiden',         peringkat: 'pusat', pangkat: 12, ipMin: 420, pangkatMin: 10, perluPAU: true, kesukaran: 36, penggal: true });
  // Sayap (satu set bagi setiap sayap, hanya sayap pemain dipaparkan)
  SAYAP.forEach(function (w) {
    var N = NAMA_SAYAP[w];
    tambah({ kod: 'sayap_cawangan_' + w, jawatan: 'Ketua ' + N + ' Cawangan', peringkat: 'cawangan', kumpulan: 'sayap', sayap: w, pangkat: 2, ipMin: 50, kesukaran: 3 });
    tambah({ kod: 'sayap_bahagian_' + w, jawatan: 'Ketua ' + N + ' Bahagian', peringkat: 'bahagian', kumpulan: 'sayap', sayap: w, pangkat: 5, ipMin: 160, pangkatMin: 2, perluBahagian: true, perluSayapCawangan: true, kesukaran: 12, keahlian: 36, fasal: 'Peraturan ' + N + ' (3 tahun ahli)' });
    var pkPusat = w === 'wanita' ? 11 : w === 'putera' ? 9 : 10;      // v13.4: Ketua Wanita bertaraf Timbalan Presiden; Ketua Pemuda dan Puteri ialah Naib Presiden (Fasal 9.2.2.2, 9.2.3, 9.4)
    tambah({ kod: 'sayap_pusat_' + w,    jawatan: 'Ketua ' + N,             peringkat: 'pusat',    kumpulan: 'sayap', sayap: w, pangkat: pkPusat, ipMin: 280, pangkatMin: 5, perluPAU: true, kesukaran: 22, keahlian: 36, fasal: 'Peraturan ' + N + ' (3 tahun ahli)' });
    // v7.39: Naib Ketua dan AJK sayap bagi setiap peringkat (sayap tiada Timbalan)
    tambah({ kod: 'sayap_ajk_cawangan_' + w,  jawatan: 'AJK ' + N + ' Cawangan',         peringkat: 'cawangan', kumpulan: 'sayap', sayap: w, pangkat: 1,   kerusi: 7, pesaing: 5, ipMin: 40,  kesukaran: 0 });
    tambah({ kod: 'sayap_naib_cawangan_' + w, jawatan: 'Naib Ketua ' + N + ' Cawangan', peringkat: 'cawangan', kumpulan: 'sayap', sayap: w, pangkat: 1.5, ipMin: 45, pangkatMin: 1, kesukaran: 2 });
    tambah({ kod: 'sayap_ajk_bahagian_' + w,  jawatan: 'AJK ' + N + ' Bahagian',         peringkat: 'bahagian', kumpulan: 'sayap', sayap: w, pangkat: 3.5, kerusi: 15, pesaing: 6, ipMin: 120, pangkatMin: 1, perluBahagian: true, kesukaran: 8, keahlian: 36, fasal: 'Peraturan ' + N + ' (3 tahun ahli)' });
    tambah({ kod: 'sayap_naib_bahagian_' + w, jawatan: 'Naib Ketua ' + N + ' Bahagian', peringkat: 'bahagian', kumpulan: 'sayap', sayap: w, pangkat: 4.5, ipMin: 145, pangkatMin: 1, perluBahagian: true, kesukaran: 10, keahlian: 36, fasal: 'Peraturan ' + N + ' (3 tahun ahli)' });
    tambah({ kod: 'sayap_ajk_pusat_' + w,     jawatan: 'AJK ' + N + ' Pusat',            peringkat: 'pusat',    kumpulan: 'sayap', sayap: w, pangkat: 7.5, kerusi: 20, pesaing: 5, ipMin: 230, pangkatMin: 4, perluPAU: true, kesukaran: 12, keahlian: 36, fasal: 'Peraturan ' + N + ' (3 tahun ahli)' });
    tambah({ kod: 'sayap_naib_pusat_' + w,    jawatan: 'Naib Ketua ' + N,               peringkat: 'pusat',    kumpulan: 'sayap', sayap: w, pangkat: 8.5, ipMin: 260, pangkatMin: 4, perluPAU: true, kesukaran: 18, keahlian: 36, fasal: 'Peraturan ' + N + ' (3 tahun ahli)' });
    // v13.57: jawatan khas Timbalan Ketua sayap (PAS Fasal 57(4), 67(3)); tertutup kecuali dibuka js/struktur.js
    tambah({ kod: 'sayap_timbalan_bahagian_' + w, jawatan: 'Timbalan Ketua ' + N + ' Bahagian', peringkat: 'bahagian', kumpulan: 'sayap', sayap: w, pangkat: 4.8, ipMin: 155, pangkatMin: 1, perluBahagian: true, kesukaran: 12, keahlian: 36, khas: true });
    tambah({ kod: 'sayap_timbalan_pusat_' + w,    jawatan: 'Timbalan Ketua ' + N,               peringkat: 'pusat',    kumpulan: 'sayap', sayap: w, pangkat: 9.2, ipMin: 270, pangkatMin: 4, perluPAU: true, kesukaran: 20, keahlian: 36, khas: true });
  });

  function cariDef(kod) { for (var i = 0; i < KATALOG.length; i++) { if (KATALOG[i].kod === kod) { return KATALOG[i]; } } return null; }
  /** v13.4: selaraskan simpanan lama dengan katalog semasa (nama jawatan Timbalan Ketua Cawangan, pangkat baharu Ketua Sayap Pusat). Pulang salinan. */
  function selaras(j) {
    var d = j && j.kod ? cariDef(j.kod) : null; if (!d || (j.jawatan === d.jawatan && j.pangkat === d.pangkat)) { return j; }
    var x = {}; for (var k in j) { x[k] = j[k]; } x.jawatan = d.jawatan; x.pangkat = d.pangkat; return x;
  }

  /* ------------------------------------------------------------------------
     PEGANGAN
     ------------------------------------------------------------------------ */
  function peringkatDaripadaNama(j) {
    j = String(j || '');
    if (/Bahagian/i.test(j)) { return 'bahagian'; }
    if (/Cawangan/i.test(j)) { return 'cawangan'; }
    return 'pusat';
  }

  /** Senarai jawatan dipegang. Profil lama (hanya `jawatan`) disintesis supaya tidak hilang. */
  function getJawatan(p) {
    if (!p) { return []; }
    if (Array.isArray(p.jawatanList) && p.jawatanList.length) { return p.jawatanList.map(selaras); }
    if (p.jawatan && p.jawatan !== BIASA) {
      var d = null;
      KATALOG.forEach(function (x) { if (x.jawatan === p.jawatan && !d) { d = x; } });
      return [{ kod: d ? d.kod : 'lama', jawatan: p.jawatan, peringkat: d ? d.peringkat : peringkatDaripadaNama(p.jawatan),
                kumpulan: d ? d.kumpulan : 'utama', sayap: d ? d.sayap : null, pangkat: d ? d.pangkat : 1, tahun: p.tahun }];
    }
    return [];
  }

  function pegang(p, kod) { return getJawatan(p).some(function (j) { return j.kod === kod; }); }
  /** kumpulan (pilihan): 'utama' hanya mengira jawatan utama, supaya jawatan sayap tidak melangkau tangga jawatan utama (v3.8). */
  function pangkatTertinggi(p, kumpulan) {
    var asas = getJawatan(p).reduce(function (m, j) { return (kumpulan && j.kumpulan !== kumpulan) ? m : Math.max(m, j.pangkat || 0); }, 0);
    var exMkt = p && p.negeriBP && p.negeriBP.pengerusi && p.negeriBP.pengerusi.pemain && (!kumpulan || kumpulan === 'utama') ? 8 : 0;
    var exSayap = p && p.negeriSayap && p.negeriSayap.pengerusi && p.negeriSayap.pengerusi.pemain && (!kumpulan || kumpulan === 'sayap') ? 6 : 0;      // v7.36: Ketua Sayap Negeri (pangkat 6, antara Ketua Sayap Bahagian dan Ketua Sayap Pusat)      // v7.34: Pengerusi Badan Perhubungan Negeri = ahli MKT ex-officio (pangkat 8)
    return Math.max(asas, exMkt, exSayap);
  }
  function jawatanTertinggi(p) {
    var t = null;
    getJawatan(p).forEach(function (j) { if (!t || (j.pangkat || 0) > (t.pangkat || 0)) { t = j; } });
    return t ? t.jawatan : BIASA;
  }
  function peringkatTertinggi(p) {
    var rank = { cawangan: 1, bahagian: 2, pusat: 3 }, t = null;
    getJawatan(p).forEach(function (j) { if (!t || rank[j.peringkat] > rank[t]) { t = j.peringkat; } });
    return t;
  }
  function pegangPeringkat(p, peringkat) { return getJawatan(p).some(function (j) { return j.peringkat === peringkat; }); }
  function bilJawatan(p) { return getJawatan(p).length; }

  /** Sayap pemain: pemuda | puteri | wanita | null (veteran / ahli biasa). */
  function sayapPemain(p) {
    if (p && (p.sayap === 'utama')) { return null; }                            // v5.9: laluan Utama / Induk tiada sayap
    if (p && SAYAP.indexOf(p.sayap) >= 0) { return p.sayap; }                   // v5.9: laluan sayap dipilih semasa pendaftaran
    var a = p && p.avatar ? p.avatar : (p && p.demografik ? p.demografik.kategoriKod : null);   // simpanan lama
    return SAYAP.indexOf(a) >= 0 ? a : null;
  }

  /* ------------------------------------------------------------------------
     MANDAT PERWAKILAN (tahun semasa sahaja)
     ------------------------------------------------------------------------ */
  function tahunMandat(p, aras) { return p && p.perwakilan && Number(p.perwakilan[aras]) ? Number(p.perwakilan[aras]) : 0; }

  /** Ex-officio: tidak perlu bertanding perwakilan. aras: 'bahagian' (hadir Bahagian) | 'pau'. */
  function exOfficio(p, aras) {
    var senarai = getJawatan(p);
    if (aras === 'bahagian') {
      var h = senarai.filter(function (j) { return j.peringkat === 'bahagian' || j.peringkat === 'pusat' || j.kod === 'ketua_cawangan'; })[0];   // v7.51: Ketua Cawangan hadir Mesyuarat Perwakilan Bahagian secara ex-officio
      return h ? { sah: true, sumber: h.jawatan } : { sah: false };
    }
    var StE = struktur(); if (StE && StE.mesyuarat && StE.mesyuarat(p, 'tanpaStruktur')) { return { sah: true, sumber: 'ahli parti' }; }   // v16.15: BERSAMA: semua ahli
    var h2 = senarai.filter(function (j) { return j.peringkat === 'pusat' || j.kod === 'ketua_bahagian' || (j.kod === 'lama' && /Ketua Bahagian/.test(j.jawatan)); })[0];
    return h2 ? { sah: true, sumber: h2.jawatan } : { sah: false };
  }

  /** 'cawangan' = Perwakilan Cawangan ke Bahagian. 'bahagian' = Perwakilan Bahagian ke PAU. */
  function perwakilanSah(p, aras) {
    var tahun = tahunMandat(p, aras), sah = !!p && tahun === p.tahun;
    var ex = exOfficio(p, aras === 'cawangan' ? 'bahagian' : 'pau');
    var St = struktur(); if (aras === 'cawangan' && !ex.sah && St && St.mesyuarat && St.mesyuarat(p, 'hadirSemuaBahagian')) { ex = { sah: true, sumber: 'anggota Cawangan' }; }   // v13.62: PKR Fasal 33.2: semua anggota hadir Mesyuarat Agung Cabang
    return {
      sah: sah, tahun: tahun, luput: !sah && tahun > 0 && tahun < p.tahun,
      exOfficio: ex.sah, sumberExOfficio: ex.sumber || '',
      layak: sah || ex.sah
    };
  }

  /* ------------------------------------------------------------------------
     KELAYAKAN
     ------------------------------------------------------------------------ */
  /** Katalog yang berkaitan dengan sayap pemain (jawatan sayap sayap lain disembunyikan). */
  function katalogUntuk(p) {
    var w = sayapPemain(p);
    var St = struktur();                                                      // v13.57: jawatan yang tiada dalam perlembagaan parti tidak dipertandingkan
    return KATALOG.filter(function (d) { return (St ? St.tersedia(p, d) : !d.khas) && (d.kumpulan !== 'sayap' || d.sayap === w || (d.kod === 'sayap_pusat_puteri' && bolehKekalKetuaPuteri(p))); });
  }
  /** v13.4: Ketua Puteri UMNO Malaysia boleh memegang dan mempertahankan jawatan sehingga umur 40 (Peraturan Puteri 4.2.1.1). */
  function bolehKekalKetuaPuteri(p) {
    if (!p || (p.parti && p.parti !== 'UMNO') || !pegang(p, 'sayap_pusat_puteri')) { return false; }
    var H = (typeof globalThis !== 'undefined' && globalThis.MyPolitikHayat) || null; if (!H) { try { H = require('./hayat.js'); } catch (e) { H = null; } }
    var u = H && H.umurSemasa ? H.umurSemasa(p) : (p.demografik ? parseInt(p.demografik.umur, 10) : 99);
    return u < 40;
  }

  function semakKelayakan(p, d) {
    var Et = etika();
    if (Et) {
      var hak = Et.semakHak(p, 'jawatan');
      if (!hak.boleh) { return { terbuka: false, sebab: hak.sebab }; }
    }
    var pertahan = pegang(p, d.kod);
    if (p && p.parti === 'PPP') {                                                // v13.8: PPP dibekukan ROS / keahlian digantung selepas krisis kepimpinan
      var PPm = (typeof globalThis !== 'undefined' && globalThis.MyPolitikPPP) || null;
      if (!PPm) { try { PPm = require('./ppp.js'); } catch (eP) { PPm = null; } }
      var hP = PPm && PPm.halangan ? PPm.halangan(p) : null; if (hP) { return { terbuka: false, sebab: hP }; }
    }
    if (p && p.parti === 'MIC') {                                                // v13.3: syarat Perlembagaan MIC (sedang Pengerusi Cawangan, tempoh keahlian, penggal, had penggal, gantung)
      var MIm = (typeof globalThis !== 'undefined' && globalThis.MyPolitikMIC) || null;
      if (!MIm) { try { MIm = require('./mic.js'); } catch (eM) { MIm = null; } }
      var ks = MIm && MIm.semakSyarat ? MIm.semakSyarat(p, d, pertahan) : null; if (ks) { return ks; }
    }
    var StH = struktur(), hadP = d.kod === 'presiden' && StH && StH.mesyuarat ? StH.mesyuarat(p, 'hadPenggalPresiden') : null;   // v13.63: SUPP had penggal Presiden (ANDAIAN 3)
    if (hadP && (Number(p.penggalPresiden) || 0) >= hadP) { return { terbuka: false, sebab: 'Had ' + hadP + ' penggal Presiden telah dicapai' + (p.parti === 'PSENDIRI' ? '. Dibuka semula selepas satu penggal.' : ' (pindaan perlembagaan parti).') }; }
    if (pertahan) { return { terbuka: true, sebab: '', pertahan: true }; }
    var pdh = (typeof globalThis !== 'undefined' && globalThis.MyPolitikPindah) || null;                  // v8.28: tempoh menunggu selepas Pindah Cawangan
    if (!pdh) { try { pdh = require('./pindah.js'); } catch (e) { pdh = null; } }
    var sekat = pdh && pdh.sekatBertanding ? pdh.sekatBertanding(p, d.peringkat) : null;
    if (sekat) { return sekat; }
    if (p && p.parti === 'BERSAMA') {                                            // v16.15: Mata Kancil menggantikan tangga cawangan / bahagian
      var BSm = (typeof globalThis !== 'undefined' && globalThis.MyPolitikBersama) || null; if (!BSm) { try { BSm = require('./bersama.js'); } catch (eB) { BSm = null; } }
      var sBS = d.peringkat !== 'pusat' ? 'BERSAMA tiada jawatan ini.' : BSm ? BSm.semakPusat(p) : ''; if (sBS) { return { terbuka: false, sebab: sBS }; }
    }
    if (d.kumpulan === 'sayap' && d.sayap !== sayapPemain(p)) { return { terbuka: false, sebab: 'Hanya untuk sayap ' + NAMA_SAYAP[d.sayap] + '.' }; }
    var sama = jawatanSamaPeringkat(p, d);                      // v5.7: satu jawatan setiap peringkat; calon mesti naik pangkat di peringkat itu
    if (sama && penggalLamaTamat(p, sama)) { sama = null; }     // v7.44: jawatan penggal lama boleh ditukar semasa pemilihan (peraturan satu-jawatan terpakai selepas keputusan)
    if (sama && (sama.pangkat || 0) >= d.pangkat) {
      return { terbuka: false, sebab: 'Konflik peringkat: anda sudah memegang ' + sama.jawatan + ' di peringkat ' + LABEL_PERINGKAT[d.peringkat] + '. Hanya satu jawatan bagi setiap peringkat (boleh bertanding jawatan lebih tinggi di peringkat ini, atau jawatan di peringkat lain).' };
    }
    var sudahTahunIni = getJawatan(p).filter(function (j) { return j.kod !== d.kod && j.kod !== 'lama' && j.peringkat === d.peringkat && j.kumpulan === d.kumpulan && Number(j.tahun) === Number(p.tahun); })[0];
    if (sudahTahunIni) {                                         // v6.8: satu jawatan setiap peringkat (kumpulan sama) dalam satu pemilihan; tiada rantaian MKT -> Timbalan -> Presiden
      return { terbuka: false, sebab: 'Anda sudah memenangi ' + sudahTahunIni.jawatan + ' pada pemilihan ' + p.tahun + '. Hanya satu jawatan bagi setiap peringkat dalam satu pemilihan; jawatan lebih tinggi dibuka pada pemilihan seterusnya.' };
    }
    var perluAhli = d.keahlian || (p && p.parti === 'MCA' ? 36 : 0) || (p && p.parti === 'MIC' && d.kod === 'ketua_cawangan' ? 36 : 0);           // v13.3: MIC Perkara 21.2 (3 tahun untuk Pengerusi Cawangan)           // v13.1: MCA: semua pemilihan parti perlu 3 tahun keahlian (Perkara 120)
    if (p && p.parti === 'MUDA') { perluAhli = 0; }                             // v16.16: tiada syarat tempoh keahlian (ANDAIAN)
    if (Et && perluAhli) {                                     // Fasal 15.5: ahli sekurang-kurangnya 3 tahun
      var kh = Et.semakKeahlian(p, perluAhli, d.fasal);
      var PKk = !kh.sah && p && p.parti === 'PKR' ? ((typeof globalThis !== 'undefined' && globalThis.MyPolitikPKR) || (typeof require === 'function' ? require('./pkr.js') : null)) : null;   // v16.77 (baris 313): pengecualian Presiden
      if (!kh.sah && !(PKk && PKk.dikecualikan(p))) { return { terbuka: false, sebab: kh.sebab, tunggu: kh.baki }; }
    }
    if (Et && d.penggal && !(p.parti && p.parti !== 'UMNO')) {                                     // Fasal 9.5: satu penggal AJK Bahagian/MKT
      var pg = Et.semakPenggal(p, { getJawatan: getJawatan });
      if (!pg.sah) { return { terbuka: false, sebab: pg.sebab }; }
    }
    var namaKhas = p && p.parti === 'PAS' ? ['MyPolitikPAS', './pas.js'] : p && p.parti === 'PKR' ? ['MyPolitikPKR', './pkr.js'] : p && p.parti === 'DAP' ? ['MyPolitikDAP', './dap.js'] : p && p.parti === 'AMANAH' ? ['MyPolitikAmanah', './amanah.js'] : p && p.parti === 'BERSATU' ? ['MyPolitikBersatu', './bersatu.js'] : null;   // v13.38: DAP: pegawai JTP, syarat calon JTP   // v13.36: PKR: had 3 penggal Presiden (Fasal 21.11)
    var PASj = namaKhas && typeof globalThis !== 'undefined' ? (globalThis[namaKhas[0]] || null) : null;                 // v13.32: PAS: Restu Majlis Syura (Presiden / Timbalan), Ahli Bersekutu
    if (!PASj && namaKhas && typeof require === 'function') { try { PASj = require(namaKhas[1]); } catch (eP) { PASj = null; } }
    var skP = PASj && PASj.sekatanJawatan ? PASj.sekatanJawatan(p, d) : null; if (skP) { return { terbuka: false, sebab: skP }; }
    var StP = struktur(), syP = StP && StP.perlu ? StP.perlu(p, d) : null;      // v13.59: syarat jawatan ikut perlembagaan parti (DAP JPKP, Amanah tidak langsung)
    var wrP = syP && syP.wakilRakyat ? [p.pru && p.pru.status, p.pru && p.pru.statusKedua].some(function (x) { return x && syP.wakilRakyat.indexOf(x.jenis) >= 0; }) : false;   // v14.71: anggota JPKP sebagai wakil rakyat (DAP)
    if (syP && !wrP && !syP.kod.some(function (k) { return pegang(p, k); })) { return { terbuka: false, sebab: syP.sebab }; }
    if (p.ip < d.ipMin) { return { terbuka: false, sebab: 'Perlukan ' + d.ipMin + ' IP (anda ada ' + p.ip + ').' }; }
    if (d.perluSayapCawangan && !(pegang(p, 'sayap_cawangan_' + d.sayap) || pegang(p, 'sayap_pusat_' + d.sayap) || lebihTinggiCawangan(p, d.sayap))) {     // v6.7: mesti Ketua Sayap Cawangan dahulu
      return { terbuka: false, sebab: 'Menangi jawatan Ketua ' + NAMA_SAYAP[d.sayap] + ' Cawangan dahulu (pertandingan menentang calon NPC di Cawangan), atau pegang jawatan Cawangan yang lebih tinggi.' };
    }
    // v14.26: mandat perwakilan (perluBahagian / perluPAU) bukan lagi syarat bertanding; perwakilan hanya untuk hadir dan mengundi dalam mesyuarat (semua parti)
    // v7.44: jawatan sayap dan utama sama-sama dikira untuk syarat tangga (Ketua Wanita Pusat tidak perlu AJK Cawangan dahulu)
    var pMin = pangkatMinParti(p, d);                                       // v13.57: syarat tangga ikut struktur parti
    if (pMin && Math.max(pangkatTertinggi(p), Number(p.pangkatUtamaLalu) || 0) < pMin) {
      var perlu = null, kat = katalogUntuk(p);
      kat.forEach(function (x) { if (x.pangkat === pMin && !perlu && x.kumpulan === 'utama') { perlu = x.jawatan; } });
      if (!perlu) { kat.forEach(function (x) { if (x.pangkat === pMin && !perlu) { perlu = x.jawatan; } }); }
      return { terbuka: false, sebab: 'Perlu memegang jawatan sekurang-kurangnya ' + (perlu || 'peringkat lebih rendah') + ' dahulu.' };
    }
    return { terbuka: true, sebab: '', pertahan: false };
  }

  /** v13.57: syarat pangkat minimum ikut struktur parti. Jika jawatan pada tangga itu ditutup dalam parti ini, guna jawatan utama terbuka yang lebih rendah. */
  function pangkatMinParti(p, d) {
    var St = struktur(), m = St ? St.pangkatMin(p, d) : d.pangkatMin;
    if (!m || !St || !St.untuk(p)) { return m; }
    var kat = KATALOG.filter(function (x) { return x.kumpulan === 'utama' && St.tersedia(p, x); });
    if (kat.some(function (x) { return x.pangkat === m; })) { return m; }
    return kat.reduce(function (a, x) { return x.pangkat < m && x.pangkat > a ? x.pangkat : a; }, 0) || m;
  }

  /* ------------------------------------------------------------------------
     KEPUTUSAN PEMILIHAN -> PATCH PROFIL
     ------------------------------------------------------------------------ */
  /** v7.44: tahun pemilihan dan jawatan itu dimenangi pada penggal lalu = sedang tamat: pemegang boleh bertanding jawatan lain (termasuk yang lebih rendah / jawatan induk-sayap) di peringkat sama. */
  function penggalLamaTamat(p, j) {
    var E = pemilihanMod();
    return !!(E && E.adalahTahunPemilihan && E.adalahTahunPemilihan(p.tahun) && Number(j.tahun) && Number(j.tahun) < Number(p.tahun));
  }
  /** v5.7: jawatan (pangkat tertinggi) yang dipegang pada peringkat yang sama dengan d, kecuali d itu sendiri. */
  /** v13.39 (maklum balas pemain, baris 24): Ketua / Timbalan Ketua Cawangan yang menang Ketua Sayap Cawangan tidak dapat memegang kedua-duanya
      (satu jawatan setiap peringkat), tetapi jawatan Cawangan yang lebih tinggi itu memenuhi syarat Ketua Sayap Bahagian. */
  function lebihTinggiCawangan(p, sayap) {
    var ks = cariDef('sayap_cawangan_' + sayap), min = ks ? ks.pangkat : 2;
    return getJawatan(p).some(function (j) { return j.peringkat === 'cawangan' && j.kumpulan === 'utama' && (j.pangkat || 0) > min; });
  }
  function jawatanSamaPeringkat(p, d) {
    var r = null;
    getJawatan(p).forEach(function (j) { if (j.kod !== d.kod && j.peringkat === d.peringkat && (!r || (j.pangkat || 0) > (r.pangkat || 0))) { r = j; } });
    return r;
  }

  function kalendarMod() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikCalendar) { return g.MyPolitikCalendar; } try { return typeof require === 'function' ? require('./calendar.js') : null; } catch (e) { return null; } }
  /** v7.48: tetingkap mesyuarat/pemilihan bagi jawatan ini (sayap: mesyuarat sayap; Ketua Sayap Pusat: Pra-PAU; utama pusat: PAU). */
  function peringkatMusim(j, p) {
    var U = p && j.peringkat === 'pusat' ? ((typeof globalThis !== 'undefined' && globalThis.MyPolitikUMNO) || (function () { try { return require('./umno.js'); } catch (eU) { return null; } })()) : null;
    if (U && U.baharu(p)) { return j.kumpulan === 'sayap' ? 'sayap_bahagian' : 'bahagian'; }      // v13.5: penggal Pusat UMNO tamat selepas undi di Mesyuarat Perwakilan Bahagian
    return j.kumpulan === 'sayap' ? (j.peringkat === 'pusat' ? 'sayap_pau' : 'sayap_' + j.peringkat) : (j.peringkat === 'pusat' ? 'pau' : j.peringkat);
  }

  function pemilihanMod() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikElection) { return g.MyPolitikElection; } try { return typeof require === 'function' ? require('./election.js') : null; } catch (e) { return null; } }

  /**
   * v6.8: Penggal tamat. Jawatan dipilih pada tahun pemilihan Y sah sehingga akhir tahun pemilihan seterusnya.
   * Jika tidak dipertahankan (tiada kemenangan baharu), jawatan luput. Jawatan sayap yang tidak sepadan
   * dengan laluan sayap semasa juga dibuang. Pulang { dibuang:[{jawatan,sebab}], patch } atau null.
   */
  function semakPenggalTamat(p) {
    if (!p || p.tamat) { return null; }
    var E = pemilihanMod(), senarai = getJawatan(p), tahun = Number(p.tahun) || 0;
    if (!E || !senarai.length || !Array.isArray(p.jawatanList) || !p.jawatanList.length) { return null; }
    var lepas = E.tahunPemilihanLepas ? E.tahunPemilihanLepas(tahun) : null, sy = sayapPemain(p), dibuang = [];
    senarai.forEach(function (j) {
      if (j.kod === 'lama') { return; }
      // v13.4: jawatan sayap selepas melepasi had umur kekal sehingga tamat penggal (Peraturan Pemuda 5.3, Puteri 4.2); peraturan penggal di bawah terpakai
      if (lepas && lepas !== tahun && Number(j.tahun) && Number(j.tahun) < lepas) { dibuang.push({ j: j, sebab: 'penggal tamat pada pemilihan ' + lepas + ' dan tidak dipertahankan' }); return; }
      // v7.48: penggal bermula selepas mesyuarat pemilihan dan tamat apabila MUSIM mesyuarat pemilihan seterusnya (peringkat itu) tamat, bukan pada 1 Januari.
      if (lepas && lepas === tahun && Number(j.tahun) && Number(j.tahun) < tahun) {
        var K = kalendarMod(), w = K && K.getTetingkap ? K.getTetingkap(peringkatMusim(j, p), p.bulan) : null;
        if (w && w.status === 'tamat') { dibuang.push({ j: j, sebab: 'penggal tamat selepas ' + w.nama + ' ' + tahun + ' dan tidak dipertahankan' }); }
      }
    });
    if (!dibuang.length) { return null; }
    var baki = senarai.filter(function (j) { return !dibuang.some(function (x) { return x.j === j; }); }), tangga = Number(p.pangkatUtamaLalu) || 0;
    dibuang.forEach(function (x) { if (x.j.kumpulan === 'utama') { tangga = Math.max(tangga, x.j.pangkat || 0); } });
    baki.sort(function (a, b) { return (b.pangkat || 0) - (a.pangkat || 0); });
    var patch = { jawatanList: baki, jawatan: baki.length ? baki[0].jawatan : BIASA, pangkatUtamaLalu: tangga };
    if (!baki.length) { patch.cabaran = null; patch.amaranAktif = false; }
    return { dibuang: dibuang.map(function (x) { return { kod: x.j.kod, jawatan: x.j.jawatan, sebab: x.sebab }; }), patch: patch };
  }

  /** Laksanakan semakan penggal tamat pada profil semasa. Pulang { peristiwa: [] }. */
  function kemaskiniPenggal() {
    var p = S.loadPlayer(), out = { peristiwa: [] }, r = semakPenggalTamat(p);
    if (!r) { return out; }
    var nama = r.dibuang.map(function (x) { return x.jawatan; }).join(', ');
    var ap = S.applyEffects({}, { kiraTindakan: false, patch: r.patch, log: { tindakan: 'penggal_tamat', nama: 'Jawatan luput: ' + nama, peringkat: 'ahli' } });
    if (ap && ap.ok) {
      out.peristiwa.push({ jenis: 'penggal_tamat', mesej: 'Jawatan luput: ' + r.dibuang.map(function (x) { return x.jawatan + ' (' + x.sebab + ')'; }).join('; ') + '. Bertanding semula pada pemilihan untuk mendapatkannya kembali.' });
    }
    return out;
  }

  /** Pulang { jawatanList, jawatan, ... } untuk dipatch ke profil selepas menang/kalah satu jawatan. */
  function terapkan(p, d, menang) {
    var senarai = getJawatan(p);
    var tadiPegang = pegang(p, d.kod);
    var penggal = !!p.penggalSelesai;                                  // Fasal 9.5: simpan rekod satu penggal walaupun jawatan hilang
    var sama = jawatanSamaPeringkat(p, d);
    if (menang && sama && (sama.pangkat || 0) > d.pangkat && !penggalLamaTamat(p, sama)) { return {}; }   // menang dua jawatan sama peringkat dalam satu pusingan: yang lebih tinggi dikekalkan
    var dilepas = [];
    senarai.forEach(function (j) {
      // v5.7: menang melepaskan jawatan LAMA di peringkat yang SAMA sahaja; peringkat lain dikekalkan.
      var buang = menang ? (j.kod === d.kod || j.peringkat === d.peringkat) : (j.kod === d.kod);
      if (buang) { dilepas.push(j); }
      if (buang && (j.peringkat === 'bahagian' || j.peringkat === 'pusat') && j.tahun && (p.tahun - j.tahun) >= 3) { penggal = true; }
    });
    var tangga = null;                                                  // pangkat utama tertinggi dilepaskan (syarat tangga jawatan utama)
    if (menang) {
      tangga = dilepas.reduce(function (m, j) { return (j.kumpulan === 'utama' && d.kumpulan === 'sayap') ? Math.max(m, j.pangkat || 0) : m; }, Number(p.pangkatUtamaLalu) || 0);
      senarai = senarai.filter(function (j) { return dilepas.indexOf(j) < 0; });
      senarai.push({ kod: d.kod, jawatan: d.jawatan, peringkat: d.peringkat, kumpulan: d.kumpulan, sayap: d.sayap, pangkat: d.pangkat, tahun: p.tahun });
    } else if (tadiPegang) {
      senarai = senarai.filter(function (j) { return j.kod !== d.kod; });
    }
    senarai.sort(function (a, b) { return (b.pangkat || 0) - (a.pangkat || 0); });
    var tertinggi = senarai.length ? senarai[0].jawatan : BIASA;
    var patch = { jawatanList: senarai, jawatan: tertinggi };
    if (penggal) { patch.penggalSelesai = true; }
    if (tangga !== null) { patch.pangkatUtamaLalu = tangga; }
    if (!senarai.length) { patch.cabaran = null; patch.amaranAktif = false; }
    return patch;
  }

  /** v5.7: pastikan hanya SATU jawatan bagi setiap peringkat (pangkat tertinggi). Pulang patch profil atau null. */
  function selaraskan(p) {
    var senarai = getJawatan(p);
    if (!senarai.length) { return null; }
    var isih = senarai.slice().sort(function (a, b) { return (b.pangkat || 0) - (a.pangkat || 0); }), kekal = [], buang = [], lihat = {};
    isih.forEach(function (j) { if (lihat[j.peringkat]) { buang.push(j); } else { lihat[j.peringkat] = true; kekal.push(j); } });
    if (!buang.length) { return null; }
    var penggal = !!p.penggalSelesai, tangga = Number(p.pangkatUtamaLalu) || 0;
    buang.forEach(function (j) {
      if ((j.peringkat === 'bahagian' || j.peringkat === 'pusat') && j.tahun && (p.tahun - j.tahun) >= 3) { penggal = true; }
      if (j.kumpulan === 'utama' && kekal.some(function (k) { return k.kumpulan === 'sayap'; })) { tangga = Math.max(tangga, j.pangkat || 0); }
    });
    var patch = { jawatanList: kekal, jawatan: kekal[0].jawatan };
    if (penggal) { patch.penggalSelesai = true; }
    if (tangga) { patch.pangkatUtamaLalu = tangga; }
    return patch;
  }

  /** Ringkasan untuk lencana pada header dashboard. */
  function ringkas(p) {
    return getJawatan(p).slice().sort(function (a, b) { return (b.pangkat || 0) - (a.pangkat || 0); }).map(function (j) {
      return { kod: j.kod, jawatan: j.jawatan, peringkat: j.peringkat, kumpulan: j.kumpulan, label: LABEL_PERINGKAT[j.peringkat] };
    });
  }

  return {
    BIASA: BIASA, KATALOG: KATALOG, SAYAP: SAYAP, NAMA_SAYAP: NAMA_SAYAP, LABEL_PERINGKAT: LABEL_PERINGKAT,
    cariDef: cariDef, selaraskan: selaraskan, getJawatan: getJawatan, pegang: pegang, pegangPeringkat: pegangPeringkat, bilJawatan: bilJawatan,
    pangkatTertinggi: pangkatTertinggi, jawatanTertinggi: jawatanTertinggi, peringkatTertinggi: peringkatTertinggi,
    sayapPemain: sayapPemain, exOfficio: exOfficio, perwakilanSah: perwakilanSah,
    jawatanSamaPeringkat: jawatanSamaPeringkat, katalogUntuk: katalogUntuk, pangkatMinParti: pangkatMinParti, semakKelayakan: semakKelayakan, terapkan: terapkan, semakPenggalTamat: semakPenggalTamat, kemaskiniPenggal: kemaskiniPenggal, ringkas: ringkas
  };
});
/* js/etika.js */
;/* ==========================================================================
   Nusa Politik — js/etika.js   (v3.6)
   Tempoh keahlian, Tataetika Ahli dan Disiplin (Perlembagaan UMNO 2025).

   RUJUKAN PERLEMBAGAAN / TATAETIKA
     Fasal 9.5   Calon MKT mesti pernah memegang jawatan MKT atau AJK Bahagian selama satu (1) penggal.
     Fasal 15.5  Calon AJK Bahagian mesti telah menjadi ahli sekurang-kurangnya tiga (3) tahun.
                 (Syarat 3 tahun yang sama untuk calon Sayap: Wanita 5.6/12.7, Pemuda, Puteri.)
     Fasal 20.5  Aduan dilaporkan kepada Jawatankuasa Disiplin dahulu sebelum dibawa ke Lembaga Disiplin.
     Fasal 20.7  Membawa perkara parti ke mahkamah sebelum mematuhi peraturan parti: keahlian gugur.
     Fasal 20.10 Hukuman: (a) amaran, (b) gantung hak, (c) dilarang bertanding, (d) dipecat (disahkan MKT).
     Fasal 20.12 Rayuan: gantung selepas 2 tahun, pecat selepas 3 tahun.
     Fasal 20.13 Larangan menyalahguna kuasa dan wang untuk mendapat undi.
     Tataetika Perkara 5.1 (rasuah/sogokan), 5.2 (ugutan), 5.3 (fitnah di media), 5.6 (kenduri berkempen),
                 Perkara 6 (derma).

   ANDAIAN PERMAINAN (boleh diubah dalam CONFIG)
     - Tempoh gantung 12 bulan dan larangan bertanding 36 bulan ialah angka permainan; Perlembagaan
       menyerahkan tempoh kepada Majlis Kerja Tertinggi.
     - Pemecatan memerlukan pengesahan MKT; permainan menunjukkannya sebagai langkah dalam mesej,
       bukan peringkat berasingan.
     - "Penggal" = 3 tahun (satu kitaran pemilihan).

   DATA PADA PROFIL
     profil.keahlian  = { sejakTahun, sejakBulan }
     profil.penggalSelesai = true  (pernah memegang jawatan Bahagian/Pusat satu penggal, walaupun sudah kalah)
     profil.etika = { modal, risiko, salah, amaran, status, hukuman, siasatan, rekod }
        modal    0-100 Modal Sosial (kempen bersih). Menambah kekuatan undi dan mengurangkan risiko dilapor.
        risiko   0-100 pendedahan salah laku yang belum dilapor. Susut 15% sebulan.
        status   'baik' | 'digantung' | 'dilarang' | 'dipecat'
        siasatan { perkara, fasal, berat 1-3, tahun, bulan, fasa:'aduan'|'pendengaran', pembelaan }
        hukuman  { jenis, tahun, bulan, tamatTahun, tamatBulan, perkara, fasal }
   ========================================================================== */
(function (root, factory) {
  var S = root.MyPolitikSave || (typeof module === 'object' && typeof require === 'function' ? require('./save.js') : null);
  if (!S) { throw new Error('etika.js memerlukan js/save.js dimuatkan dahulu.'); }
  var api = factory(S);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikEtika = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (S) {
  'use strict';

  var CONFIG = {
    BULAN_KEAHLIAN: 36,          // Fasal 15.5 (3 tahun)
    BULAN_PENGGAL: 36,           // satu penggal
    BULAN_BERSIH: 24, BULAN_GANTUNG: 12,
    BULAN_LARANGAN: 36,
    BULAN_RAYUAN_PECAT: 36,      // Fasal 20.12.2
    PENYUSUTAN_RISIKO: 0.85,
    BERAT_MODAL_UNDI: 0.08,      // bonus kekuatan undi = modal x 0.08 (maks +8)
    BERAT_MODAL_RISIKO: 0.35,    // modal mengurangkan peluang dilapor
    BERAT_RISIKO_LAPOR: 0.5,     // risiko terkumpul menambah peluang dilapor
    KEMASAN_MODAL_MAKS: 100
  };

  var HUKUMAN_NAMA = { amaran: 'Amaran', digantung: 'Gantung hak keahlian', dilarang: 'Dilarang bertanding', dipecat: 'Dipecat daripada parti' };

  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function mutlak(tahun, bulan) { return tahun * 12 + (bulan - 1); }

  function getEtika(p) {
    var e = p && p.etika ? salin(p.etika) : null;
    return e || { modal: 10, risiko: 0, salah: 0, amaran: 0, status: 'baik', hukuman: null, siasatan: null, rekod: [] };
  }

  /* ------------------------------------------------------------------------
     TEMPOH KEAHLIAN (Fasal 15.5) DAN PENGGAL (Fasal 9.5)
     ------------------------------------------------------------------------ */
  function bulanKeahlian(p) {
    if (!p || !p.keahlian) { return 9999; }
    return Math.max(0, mutlak(p.tahun, p.bulan) - mutlak(p.keahlian.sejakTahun, p.keahlian.sejakBulan));
  }

  /** v16.80 (baris 259): satu hukuman dipadam daripada kiraan selepas 24 bulan bersih. Pulang bulan yang tinggal, atau null. Sejarah kekal. */
  function bakiBersih(p, e) {
    e = e || getEtika(p); if (!e.salah || e.status !== 'baik' || e.siasatan) { return null; }
    var a = (e.rekod || []).filter(function (x) { return x.jenis === 'hukuman'; })[0], m = Math.max(a ? mutlak(a.tahun, a.bulan) : 0, Number(e.padam) || 0); return Math.max(0, (m || mutlak(p.tahun, p.bulan)) + CONFIG.BULAN_BERSIH - mutlak(p.tahun, p.bulan));
  }

  /** { sah, bulan, perlu, baki, tahunLayak, sebab } */
  function semakKeahlian(p, perlu, fasal) {
    perlu = perlu || CONFIG.BULAN_KEAHLIAN;
    var bulan = bulanKeahlian(p), sah = bulan >= perlu, baki = Math.max(0, perlu - bulan);
    return {
      sah: sah, bulan: bulan, perlu: perlu, baki: baki,
      sebab: sah ? '' : (p && p.parti && p.parti !== 'UMNO'
        ? 'Perlu menjadi ahli sekurang-kurangnya ' + Math.round(perlu / 12) + ' tahun. Anda ahli ' + bulan + ' bulan; ' + baki + ' bulan lagi.'      // v10.6: parti selain UMNO tanpa rujukan Fasal UMNO
        : 'Perlu menjadi ahli sekurang-kurangnya ' + Math.round(perlu / 12) + ' tahun (' + (fasal || 'Fasal 15.5') + '). Anda ahli ' + bulan + ' bulan; ' + baki + ' bulan lagi.')
    };
  }

  /** Fasal 9.5: pernah memegang jawatan Bahagian/Pusat selama satu penggal. J = jawatan.js */
  function semakPenggal(p, J) {
    if (p && p.penggalSelesai) { return { sah: true, sebab: '' }; }
    var senarai = J ? J.getJawatan(p) : [];
    var ok = senarai.some(function (j) {
      return (j.peringkat === 'bahagian' || j.peringkat === 'pusat') && j.tahun && (p.tahun - j.tahun) >= CONFIG.BULAN_PENGGAL / 12;
    });
    return {
      sah: ok,
      sebab: ok ? '' : 'Fasal 9.5: calon MKT mesti pernah memegang jawatan MKT atau AJK Bahagian selama satu (1) penggal (3 tahun).'
    };
  }

  /* ------------------------------------------------------------------------
     HAK AHLI
     jenis: 'jawatan' | 'perwakilan' | 'kempen' | 'mesyuarat' | 'tindakan'
     ------------------------------------------------------------------------ */
  function semakHak(p, jenis) {
    var e = getEtika(p), h = e.hukuman;
    if (e.status === 'dipecat') {
      return { boleh: false, sebab: 'Keahlian anda telah dipecat (Fasal 20.10d). Rayuan boleh dibuat selepas 3 tahun (Fasal 20.12.2).' };
    }
    if (e.status === 'digantung' && jenis !== 'tindakan') {
      if (jenis === 'tugas_jawatan') {
        return { boleh: false, sebab: 'Keahlian anda digantung sehingga ' + tarikhTamat(h) + '. Anda dilucutkan daripada semua jawatan dan tidak boleh menggunakan AP untuk tugas rasmi jawatan (Fasal 20.10b).' };
      }
      return { boleh: false, sebab: 'Hak keahlian anda digantung sehingga ' + tarikhTamat(h) + ' (Fasal 20.10b). Anda tidak boleh mencalon, mengundi atau bertanding.' };
    }
    if (e.status === 'dilarang' && jenis === 'jawatan') {
      return { boleh: false, sebab: 'Anda dilarang bertanding jawatan sehingga ' + tarikhTamat(h) + ' (Fasal 20.10c).' };
    }
    return { boleh: true, sebab: '' };
  }

  /**
   * v4.6: untuk simpanan lama / sebarang laluan yang terlepas. Jika status 'digantung' tetapi pemain masih
   * memegang jawatan, lucutkan sekarang. Idempotent; pulang true jika ada perubahan.
   */
  function kuatkuasaGantung() {
    var p = S.loadPlayer();
    if (!p || getEtika(p).status !== 'digantung') { return false; }
    var ada = (p.jawatan && p.jawatan !== 'Ahli Biasa') || (p.jawatanList && p.jawatanList.length) || (p.perwakilan && (p.perwakilan.cawangan || p.perwakilan.bahagian));
    if (!ada) { return false; }
    var e = getEtika(p); if (e.hukuman) { e.hukuman.jawatanDilucut = p.jawatan || ''; }
    var r = S.applyEffects({}, { kiraTindakan: false, patch: { etika: e, jawatanList: [], jawatan: 'Ahli Biasa', cabaran: null, amaranAktif: false, perwakilan: { cawangan: 0, bahagian: 0 } },
      log: { tindakan: 'disiplin', nama: 'Jawatan dilucutkan (digantung)', peringkat: 'disiplin' } });
    return !!(r && r.ok);
  }

  function tarikhTamat(h) { return h && h.tamatTahun ? 'bulan ' + h.tamatBulan + '/' + h.tamatTahun : 'tempoh ditetapkan MKT'; }

  /* ------------------------------------------------------------------------
     KEMPEN BERSIH DAN KOTOR
     def.etika = { tahap:'bersih'|'kelabu'|'kotor', modal, risiko, tambahRisiko, berat, perkara, fasal }
       modal        perubahan Modal Sosial (+ untuk bersih, - untuk kotor)
       risiko       peluang asas dilapor (%)
       tambahRisiko tambahan kepada risiko terkumpul
       berat        1 ringan, 2 sederhana, 3 berat (politik wang / ugutan)
     ------------------------------------------------------------------------ */
  function peluangLapor(e, def) {
    if (!def || !def.risiko) { return 0; }
    return clamp(def.risiko + e.risiko * CONFIG.BERAT_RISIKO_LAPOR - e.modal * CONFIG.BERAT_MODAL_RISIKO, 2, 92);
  }

  function catat(e, p, jenis, mesej) {
    e.rekod.unshift({ tahun: p.tahun, bulan: p.bulan, jenis: jenis, mesej: mesej });
    e.rekod = e.rekod.slice(0, 20);
  }

  /**
   * Hitung kesan etika bagi satu aktiviti. TIDAK menyimpan; pulang { etika, dilapor, mesej } supaya
   * pemanggil menggabungkannya dalam satu applyEffects() (patch: { etika }).
   * opts.rng untuk ujian.
   */
  function selepasAktiviti(p, def, opts) {
    opts = opts || {};
    var e = getEtika(p), rng = opts.rng || Math.random, mesej = '', dilapor = false;
    if (!def) { return { etika: e, dilapor: false, mesej: '' }; }

    var peluang = peluangLapor(e, def);
    e.modal = clamp(e.modal + (def.modal || 0), 0, CONFIG.KEMASAN_MODAL_MAKS);
    e.risiko = clamp(e.risiko + (def.tambahRisiko || 0), 0, 100);

    if (def.tahap === 'bersih' && def.modal) { mesej = 'Modal Sosial +' + def.modal + '.'; }
    if ((def.tahap === 'kotor' || def.tahap === 'kelabu') && def.risiko) {
      if (e.status === 'dipecat') { /* tiada siasatan baharu */ }
      else if (!e.siasatan && rng() * 100 < peluang) {
        e.siasatan = { perkara: def.perkara, fasal: def.fasal || 'Fasal 20.13', berat: def.berat || 1, tahun: p.tahun, bulan: p.bulan, fasa: 'aduan', pembelaan: 0 };
        dilapor = true;
        mesej = 'ADUAN DIBUAT! Perbuatan anda dilaporkan kepada Jawatankuasa Disiplin Negeri (Fasal 20.5): ' + def.perkara + '. Keputusan akan dibuat dalam beberapa bulan.';
        catat(e, p, 'aduan', def.perkara);
      } else {
        mesej = 'Perbuatan ini belum didedahkan, tetapi risiko disiplin anda meningkat (kini ' + e.risiko + '%).';
      }
    }
    return { etika: e, dilapor: dilapor, mesej: mesej, peluang: Math.round(peluang) };
  }

  /** Tambah/kurang Modal Sosial untuk tindakan bersih (akar umbi). Pulang objek etika baharu. */
  function selepasTindakanBersih(p, kesan) {
    var e = getEtika(p);
    if (!kesan) { return e; }
    e.modal = clamp(e.modal + (kesan.modal || 0), 0, CONFIG.KEMASAN_MODAL_MAKS);
    e.risiko = clamp(e.risiko + (kesan.risiko || 0), 0, 100);
    return e;
  }

  /** Kesan etika bagi pilihan acara rawak: { modal, risiko, lapor:{ peluang, berat, perkara, fasal } } */
  function selepasAcara(p, k, opts) {
    opts = opts || {};
    var e = getEtika(p), rng = opts.rng || Math.random, mesej = '';
    if (!k) { return { etika: e, mesej: '' }; }
    e.modal = clamp(e.modal + (k.modal || 0), 0, CONFIG.KEMASAN_MODAL_MAKS);
    e.risiko = clamp(e.risiko + (k.risiko || 0), 0, 100);
    if (k.lapor && e.status !== 'dipecat' && !e.siasatan) {
      var peluang = clamp(k.lapor.peluang + e.risiko * CONFIG.BERAT_RISIKO_LAPOR - e.modal * CONFIG.BERAT_MODAL_RISIKO, 2, 92);
      if (rng() * 100 < peluang) {
        e.siasatan = { perkara: k.lapor.perkara, fasal: k.lapor.fasal || 'Fasal 20.13', berat: k.lapor.berat || 1, tahun: p.tahun, bulan: p.bulan, fasa: 'aduan', pembelaan: 0 };
        mesej = ' Aduan dibuat kepada Jawatankuasa Disiplin (Fasal 20.5).';
        catat(e, p, 'aduan', k.lapor.perkara);
      }
    }
    return { etika: e, mesej: mesej };
  }

  /* ------------------------------------------------------------------------
     PROSES BULANAN: siasatan -> pendengaran -> keputusan; hukuman tamat; risiko susut
     ------------------------------------------------------------------------ */
  function keputusan(p, e, rng) {
    var s = e.siasatan;
    var skor = s.berat + 0.8 * e.salah + (rng() - 0.5) * 1.6 - e.modal / 50 - (s.pembelaan || 0);
    if (skor < 1.4) { return 'amaran'; }
    if (skor < 2.4) { return 'digantung'; }
    if (skor < 3.4) { return 'dilarang'; }
    return 'dipecat';
  }

  function tambahBulan(tahun, bulan, n) {
    var m = mutlak(tahun, bulan) + n;
    return { tahun: Math.floor(m / 12), bulan: (m % 12) + 1 };
  }

  /** Kenakan hukuman. Pulang patch profil (tidak menyimpan). */
  function kenakan(p, e, jenis, perkara, fasal) {
    var patch = {}, kesan = { reputasi: 0, kesetiaan: {}, ip: 0 };
    var h = { jenis: jenis, tahun: p.tahun, bulan: p.bulan, perkara: perkara, fasal: fasal };
    e.salah += 1;
    if (jenis === 'amaran') {
      e.amaran += 1; e.modal = clamp(e.modal - 5, 0, 100);
      kesan.reputasi = -5; h.tamatTahun = 0;
    } else if (jenis === 'digantung') {
      var t = tambahBulan(p.tahun, p.bulan, CONFIG.BULAN_GANTUNG); h.tamatTahun = t.tahun; h.tamatBulan = t.bulan;
      e.status = 'digantung'; e.modal = clamp(e.modal - 10, 0, 100);
      kesan.reputasi = -12; kesan.kesetiaan = { akarUmbi: -10 };
      // v4.6: lucut SEMUA jawatan serta-merta (status UI: "Ahli (Digantung)"). Jawatan tidak dipulangkan selepas tempoh tamat.
      h.jawatanDilucut = (p.jawatan && p.jawatan !== 'Ahli Biasa') ? p.jawatan : '';
      patch.jawatanList = []; patch.jawatan = 'Ahli Biasa'; patch.cabaran = null; patch.amaranAktif = false;
      patch.perwakilan = { cawangan: 0, bahagian: 0 };
    } else if (jenis === 'dilarang') {
      var t2 = tambahBulan(p.tahun, p.bulan, CONFIG.BULAN_LARANGAN); h.tamatTahun = t2.tahun; h.tamatBulan = t2.bulan;
      e.status = 'dilarang'; e.modal = clamp(e.modal - 12, 0, 100);
      kesan.reputasi = -15; kesan.kesetiaan = { akarUmbi: -8, ajk: -8 };
    } else {
      e.status = 'dipecat'; e.modal = 0; e.notisRayu = false;
      var t3 = tambahBulan(p.tahun, p.bulan, CONFIG.BULAN_RAYUAN_PECAT); h.tamatTahun = t3.tahun; h.tamatBulan = t3.bulan;   // tarikh layak merayu
      kesan.reputasi = -30; kesan.ip = -Math.round(p.ip * 0.75);
      patch.jawatanList = []; patch.jawatan = 'Ahli Biasa'; patch.cabaran = null; patch.amaranAktif = false;
      patch.perwakilan = { cawangan: 0, bahagian: 0 };
    }
    e.hukuman = h; e.siasatan = null;
    // Batalkan pendaftaran bertanding yang belum selesai bila hak dicabut
    if (jenis !== 'amaran' && p.pemilihan && p.pemilihan.daftar) {
      var st = salin(p.pemilihan);
      Object.keys(st.daftar).forEach(function (k) {
        if (st.keputusan && st.keputusan[k]) { return; }
        if (jenis === 'dilarang' && st.daftar[k].jenis === 'perwakilan') { return; }
        delete st.daftar[k];
      });
      patch.pemilihan = st;
    }
    catat(e, p, 'hukuman', HUKUMAN_NAMA[jenis] + ': ' + perkara);
    patch.etika = e;
    return { patch: patch, kesan: kesan };
  }

  function mesejHukuman(jenis, perkara, fasal, h) {
    var t = {
      amaran: 'Lembaga Disiplin memberi AMARAN kepada anda (Fasal 20.10a) atas: ' + perkara + '. Rekod disiplin anda dicatat; kesalahan seterusnya lebih berat.',
      digantung: 'Lembaga Disiplin MENGGANTUNG hak keahlian anda selama ' + CONFIG.BULAN_GANTUNG + ' bulan (Fasal 20.10b) atas: ' + perkara + '. Semua jawatan anda dilucutkan serta-merta. Anda tidak boleh mencalon, mengundi, bertanding atau berkempen, dan tidak boleh menggunakan AP untuk tugas rasmi jawatan sehingga ' + tarikhTamat(h) + '.',
      dilarang: 'Anda DILARANG BERTANDING mana-mana jawatan selama ' + (CONFIG.BULAN_LARANGAN / 12) + ' tahun (Fasal 20.10c) atas: ' + perkara + '. Anda masih boleh berkhidmat dan menjadi perwakilan.',
      dipecat: 'Lembaga Disiplin mengesyorkan PEMECATAN dan MKT telah MENGESAHKANNYA (Fasal 20.10d) atas: ' + perkara + '. Semua jawatan anda hilang. Rayuan boleh dibuat selepas 3 tahun (Fasal 20.12.2).'
    };
    return t[jenis];
  }

  /**
   * Dipanggil selepas bulan bertukar. Pulang { peristiwa:[{jenis,mesej}], berubah }.
   * opts.rng untuk ujian.
   */
  function prosesBulan(opts) {
    opts = opts || {};
    var p = S.loadPlayer();
    if (!p) { return { peristiwa: [], berubah: false }; }
    var e = getEtika(p), peristiwa = [], berubah = false, patch = null, kesan = {};
    var rng = opts.rng || S.rngBerbenih(p.id + '|' + p.tahun + '|' + p.bulan + '|disiplin');

    // 1. Hukuman tamat
    if ((e.status === 'digantung' || e.status === 'dilarang') && e.hukuman && e.hukuman.tamatTahun &&
        mutlak(p.tahun, p.bulan) >= mutlak(e.hukuman.tamatTahun, e.hukuman.tamatBulan)) {
      peristiwa.push({ jenis: 'disiplin', mesej: 'Tempoh ' + (e.status === 'digantung' ? 'penggantungan' : 'larangan bertanding') + ' anda telah tamat. Hak keahlian dipulihkan. Rekod disiplin dibersihkan selepas 24 bulan tanpa kesalahan.' });
      e.status = 'baik'; e.hukuman = null; berubah = true;
    }

    // 1b. v11.4: notis apabila rayuan pemecatan sudah boleh dibuat (pemain sebelum ini tidak tahu di mana rayuan)
    if (e.status === 'dipecat' && e.hukuman && e.hukuman.tamatTahun && !e.notisRayu && mutlak(p.tahun, p.bulan) >= mutlak(e.hukuman.tamatTahun, e.hukuman.tamatBulan)) {
      peristiwa.push({ jenis: 'disiplin', mesej: 'Tempoh 3 tahun selepas pemecatan telah tamat. Anda kini boleh menghantar rayuan: buka tab Tindakan Pemain dan tekan "Hantar Rayuan Pemecatan".' });
      e.notisRayu = true; berubah = true;
    }
    // 2. Siasatan: aduan -> pendengaran -> keputusan
    if (e.siasatan && e.status !== 'dipecat') {
      var s = e.siasatan;
      if (s.fasa === 'aduan' && mutlak(p.tahun, p.bulan) > mutlak(s.tahun, s.bulan)) {
        s.fasa = 'pendengaran'; berubah = true;
        peristiwa.push({ jenis: 'disiplin', mesej: 'Jawatankuasa Disiplin memanggil anda untuk pendengaran berhubung: ' + s.perkara + '. Kemukakan pembelaan anda (Fasal 20.5).' });
      } else if (s.fasa === 'pendengaran' && mutlak(p.tahun, p.bulan) > mutlak(s.tahun, s.bulan) + 1) {
        var jenis = s.gugur ? 'dipecat' : keputusan(p, e, rng);
        var k = kenakan(p, e, jenis, s.perkara, s.gugur ? 'Fasal 20.7' : s.fasal);
        patch = k.patch; kesan = k.kesan; berubah = true;
        peristiwa.push({ jenis: 'hukuman', mesej: mesejHukuman(jenis, s.perkara, s.fasal, e.hukuman), hukuman: jenis });
      }
    }

    // 3. Pendedahan tidak langsung (risiko terkumpul)
    if (!patch && !e.siasatan && e.status === 'baik' && e.risiko >= 25) {
      var peluang = clamp((e.risiko - e.modal * 0.3) * 0.5, 0, 40);
      if (rng() * 100 < peluang) {
        e.siasatan = { perkara: 'Dakwaan salah laku pemilihan (Fasal 20.13)', fasal: 'Fasal 20.13', berat: e.risiko >= 60 ? 3 : 2, tahun: p.tahun, bulan: p.bulan, fasa: 'aduan', pembelaan: 0 };
        catat(e, p, 'aduan', e.siasatan.perkara);
        peristiwa.push({ jenis: 'disiplin', mesej: 'Seseorang membuat aduan tentang kegiatan anda kepada Jawatankuasa Disiplin Negeri (Fasal 20.5). Siasatan dimulakan.' });
        berubah = true;
      }
    }

    // 3b. v16.80: rekod bersih 24 bulan
    if (!patch && !peristiwa.length && e.salah > 0 && !e.siasatan && e.status === 'baik') {
      if (!e.padam && !(e.rekod || []).some(function (x) { return x.jenis === 'hukuman'; })) { e.padam = mutlak(p.tahun, p.bulan); berubah = true; }
      else if (bakiBersih(p, e) === 0) {
        e.salah -= 1; if (e.amaran > 0) { e.amaran -= 1; } e.padam = mutlak(p.tahun, p.bulan); catat(e, p, 'bersih', 'Satu hukuman dipadam selepas 24 bulan bersih'); berubah = true;
        peristiwa.push({ jenis: 'disiplin', mesej: 'Satu hukuman dipadam daripada rekod disiplin anda selepas 24 bulan tanpa kesalahan.' });
      }
    }

    // 4. Risiko susut dan, jika bersih, modal naik sedikit
    if (e.risiko > 0) { e.risiko = Math.floor(e.risiko * CONFIG.PENYUSUTAN_RISIKO); berubah = true; }

    if (berubah || (patch && patch.etika)) {
      var r = S.applyEffects(kesan, { kiraTindakan: false, patch: patch || { etika: e }, log: peristiwa.length ? { tindakan: 'disiplin', nama: peristiwa[0].mesej, peringkat: 'disiplin' } : undefined });
      if (!r.ok) { return { peristiwa: peristiwa, berubah: false, ralat: r.ralat }; }
      if (patch && patch.etika && patch.etika.status === 'dipecat') {             // v8.0: ahli yang dipecat tidak lagi dikekalkan dalam kerajaan
        var g0 = typeof globalThis !== 'undefined' ? globalThis : null, KBm = g0 && g0.MyPolitikKabinet;
        if (!KBm) { try { KBm = typeof require === 'function' ? require('./kabinet.js') : null; } catch (x) { KBm = null; } }
        var lk = KBm && KBm.lucutJawatan ? KBm.lucutJawatan('Selepas pemecatan anda daripada parti, kerajaan menggugurkan anda daripada jawatan kerajaan.') : null;
        if (lk) { peristiwa.push(lk); }
      }
    }
    return { peristiwa: peristiwa, berubah: berubah };
  }

  /** v7.58: kenakan hukuman terus (cth. daripada modul Integriti/Disiplin Parti). jenis: 'amaran'|'digantung'|'dilarang'|'dipecat'. */
  function hukum(jenis, perkara, fasal) {
    var p = S.loadPlayer();
    if (!p || !HUKUMAN_NAMA[jenis]) { return { ok: false }; }
    var e = getEtika(p), k = kenakan(p, e, jenis, perkara, fasal);
    var r = S.applyEffects(k.kesan, { kiraTindakan: false, patch: k.patch, log: { tindakan: 'disiplin', nama: HUKUMAN_NAMA[jenis] + ': ' + perkara, peringkat: 'disiplin' } });
    return { ok: !!(r && r.ok), jenis: jenis, mesej: mesejHukuman(jenis, perkara, fasal, e.hukuman) };
  }

  /** Respons pendengaran (dipanggil daripada acara rawak). jenis: 'pembelaan' | 'akur' | 'mahkamah' */
  function responsPendengaran(jenis) {
    var p = S.loadPlayer(), e = getEtika(p);
    if (!e.siasatan) { return { ok: false, ralat: 'Tiada siasatan.' }; }
    e.siasatan.dijawab = true;
    if (jenis === 'pembelaan') { e.siasatan.pembelaan = 0.7; }
    else if (jenis === 'akur') { e.siasatan.pembelaan = 0.4; e.modal = clamp(e.modal + 2, 0, 100); }
    else if (jenis === 'mahkamah') { e.siasatan.gugur = true; }
    var r = S.applyEffects({}, { kiraTindakan: false, patch: { etika: e } });
    return r.ok ? { ok: true, etika: e } : r;
  }

  /** Rayuan pemecatan (Fasal 20.12.2): selepas 3 tahun. Keahlian dipulihkan sebagai ahli baharu. */
  function bolehRayu(p) {
    var e = getEtika(p), h = e.hukuman;
    if (e.status !== 'dipecat' || !h) { return { boleh: false, sebab: 'Tiada pemecatan untuk dirayu.' }; }
    var ok = mutlak(p.tahun, p.bulan) >= mutlak(h.tamatTahun, h.tamatBulan);
    return { boleh: ok, sebab: ok ? '' : 'Rayuan boleh dibuat pada bulan ' + h.tamatBulan + '/' + h.tamatTahun + ' (3 tahun selepas pemecatan, Fasal 20.12.2).' };
  }

  function rayuPemecatan() {
    var p = S.loadPlayer();
    if (!p) { return { ok: false, ralat: 'Tiada profil.' }; }
    var b = bolehRayu(p);
    if (!b.boleh) { return { ok: false, ralat: b.sebab }; }
    var e = getEtika(p);
    e.status = 'baik'; e.hukuman = null; e.notisRayu = false; e.modal = 10; e.risiko = 0;
    catat(e, p, 'rayuan', 'Rayuan pemecatan diterima; keahlian dipulihkan.');
    var r = S.applyEffects({ reputasi: 10 }, {
      kiraTindakan: false,
      patch: { etika: e, keahlian: { sejakTahun: p.tahun, sejakBulan: p.bulan } },
      log: { tindakan: 'rayuan', nama: 'Rayuan pemecatan diterima', peringkat: 'disiplin' }
    });
    return r.ok ? { ok: true, mesej: 'Rayuan anda diterima. Keahlian dipulihkan sebagai ahli baharu; tempoh keahlian dikira semula (Fasal 15.5).', profil: r.profil } : r;
  }

  /* ------------------------------------------------------------------------
     RINGKASAN UNTUK UI
     ------------------------------------------------------------------------ */
  function labelRisiko(n) { return n < 20 ? 'Rendah' : n < 45 ? 'Sederhana' : 'Tinggi'; }

  function ringkasan(p) {
    var e = getEtika(p), k = bulanKeahlian(p);
    return {
      modal: e.modal, risiko: e.risiko, labelRisiko: labelRisiko(e.risiko), status: e.status, hukuman: e.hukuman,
      siasatan: e.siasatan, amaran: e.amaran, salah: e.salah, rekod: e.rekod, bakiBersih: bakiBersih(p, e),
      bulanKeahlian: k, tahunKeahlian: Math.floor(k / 12), cukup3Tahun: k >= CONFIG.BULAN_KEAHLIAN,
      rayuan: e.status === 'dipecat' ? bolehRayu(p) : null,
      bonusUndi: Math.round(e.modal * CONFIG.BERAT_MODAL_UNDI * 10) / 10
    };
  }

  function bonusUndi(p) { return getEtika(p).modal * CONFIG.BERAT_MODAL_UNDI; }

  return {
    CONFIG: CONFIG, HUKUMAN_NAMA: HUKUMAN_NAMA,
    getEtika: getEtika, bulanKeahlian: bulanKeahlian, semakKeahlian: semakKeahlian, semakPenggal: semakPenggal,
    semakHak: semakHak, kuatkuasaGantung: kuatkuasaGantung, peluangLapor: peluangLapor, selepasAktiviti: selepasAktiviti,
    selepasTindakanBersih: selepasTindakanBersih, selepasAcara: selepasAcara,
    prosesBulan: prosesBulan, responsPendengaran: responsPendengaran, hukum: hukum,
    bolehRayu: bolehRayu, rayuPemecatan: rayuPemecatan, ringkasan: ringkasan, bonusUndi: bonusUndi, labelRisiko: labelRisiko
  };
});
/* js/election.js */
;/* ==========================================================================
   Nusa Politik — js/election.js
   Enjin Kitaran Pemilihan 3 Tahun.

   v3.0: jawatan berbilang peringkat dan mengikut sayap (js/jawatan.js), pusat (v13.5 UMNO: bulan 6 di Mesyuarat Perwakilan Bahagian),
         mandat perwakilan SETAHUN sahaja (bertanding semula di Cawangan setiap tahun).
         Pertandingan jawatan: tahun pemilihan sahaja. Pertandingan perwakilan: setiap tahun.

   1. Jam kitaran
        Tahun permulaan 2026. Tahun pemilihan jika (tahun - 2026) % 3 === 0,
        iaitu 2026, 2029, 2032. Tahun lain ialah tahun pentadbiran.
   2. Tahun Pemilihan
        Pertandingan jawatan dibuka, begitu juga pemilihan perwakilan
        (5 perwakilan Cawangan ke Bahagian, 10 perwakilan Bahagian ke PAU)
        dan aktiviti kempen.
   3. Tahun Pentadbiran
        Pertandingan dan kempen ditutup. Fokus pada pentadbiran, perbahasan
        usul (js/meeting.js) dan mengumpul IP serta MYR.
   4. Aktiviti kempen
        Jamuan Mesyuarat, Siri Jelajah, Lobi Ketua Bahagian, Simulasi Pengundian.

   v3.6: Tataetika dan disiplin (js/etika.js). Kempen kini bersih / kelabu / kotor. Kempen kotor
         (politik wang, fitnah, janji jawatan) memberi mata kempen lebih pantas tetapi mendedahkan pemain
         kepada aduan, siasatan dan hukuman Lembaga Disiplin (Fasal 20.10). Modal Sosial daripada kempen
         bersih menambah kekuatan undi. Hak keahlian (gantung/larang/pecat) menghalang pendaftaran dan kempen.

   Keadaan disimpan dalam profil.pemilihan (localStorage) melalui
   MyPolitikSave.applyEffects(). Perlu dimuatkan selepas js/save.js dan
   js/ordinaryMember.js.

   Cara guna dalam dashboard.html:
     var E = MyPolitikElection;
     E.getStatusModul();                    // fasa, senarai pertandingan, kempen
     E.daftarBertanding('ajk_cawangan');
     E.jalankanKempen('siri_jelajah');
     E.jalankanKempen('simulasi_pengundian', { kod: 'ajk_cawangan' });  // anggaran peluang
     E.jalankanPemilihan('ajk_cawangan');   // hari mengundi (juga dipanggil oleh meeting.js)
     E.majuTahun();                         // tamat tahun, AP dipulihkan
   ========================================================================== */
(function (root, factory) {
  function muat(fail, nama) {
    if (root[nama]) { return root[nama]; }
    if (typeof module === 'object' && typeof require === 'function') {
      try { return require('./' + fail); } catch (e) { return null; }
    }
    return null;
  }
  var S = muat('save.js', 'MyPolitikSave'), O = muat('ordinaryMember.js', 'MyPolitikOrdinaryMember'), J = muat('jawatan.js', 'MyPolitikJawatan');
  if (!S || !O || !J) { throw new Error('election.js memerlukan js/save.js, js/ordinaryMember.js dan js/jawatan.js dimuatkan dahulu.'); }
  var api = factory(S, O, J);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikElection = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (S, O, J) {
  'use strict';

  function etika() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikEtika) { return g.MyPolitikEtika; } try { return typeof require === 'function' ? require('./etika.js') : null; } catch (e) { return null; } }

  var CONFIG = {
    TAHUN_MULA: 2026,
    KITARAN_TAHUN: 3,
    // v3.7: kuota perwakilan mengikut Perlembagaan
    KUOTA_CAWANGAN: { ahliPerWakil: 50, maks: 5, min: 1 },    // Fasal 14.4.4: 1 wakil / 50 ahli, maks 5 seorang Cawangan
    KUOTA_SAYAP_CAWANGAN: { ahliPerWakil: 10, maks: 3, min: 1 },    // v6.3: 1 wakil setiap 10 ahli sayap, maksimum 3 (wakil sayap Cawangan ke Mesyuarat Perwakilan Sayap Bahagian)
    SAYAP_G10: 10,                                                  // v6.2: 10 wakil sayap Bahagian ke Mesyuarat Perwakilan Bahagian (G10)
    SAYAP_G2: 2,                                                    // v6.2: 2 wakil sayap Bahagian ke Perhimpunan Sayap Pusat (G2)
    KUOTA_BAHAGIAN: { ahliPerWakil: 500, maks: 7, min: 1 },   // Fasal 8.4.3: 1 wakil / 500 ahli, maks 7 seorang Bahagian
    ANGGARAN_CAWANGAN_PER_BAHAGIAN: 25,  // anggaran bilangan Cawangan dalam satu Bahagian (jika tiada data sebenar)
    PEMILIH_PUSAT: 1500,                 // pengundi simulasi peringkat pusat
    KERUSI_AJK_CAWANGAN: 7,
    PESAING_TAMBAHAN: 4,                 // bilangan calon = kerusi + nilai ini
    BONUS_PENYANDANG: 5,                                      // v13.20: penyandang NPC (Struktur) mempertahankan jawatan
    PENYEBARAN_PESAING: { min: 44, sd: 12 },
    // v3.8 (kesukaran): pesaing lebih kuat pada peringkat tinggi; IP pemain dinilai mengikut skala peringkat
    ARAS_PESAING: { cawangan: -5, bahagian: 4, pusat: 7 },   // tambahan kekuatan purata pesaing
    GANDA_KESUKARAN: 0.58,                                   // darab 'kesukaran' jawatan (js/jawatan.js)
    IP_SKALA: { cawangan: 120, bahagian: 250, pusat: 450 },  // IP sebanyak ini = skor IP penuh (100) pada peringkat itu
    MENANG_IP: { jawatan: 20, perwakilan: 10 },
    KALAH_IP: { jawatan: -5, perwakilan: -3 },
    MENANG_IP_PERINGKAT: { cawangan: 20, bahagian: 30, pusat: 50, sayap_cawangan: 20, sayap_bahagian: 30, sayap_pau: 50 },   // jawatan
    KALAH_IP_PERINGKAT: { cawangan: -5, bahagian: -8, pusat: -10, sayap_cawangan: -5, sayap_bahagian: -8, sayap_pau: -10 },
    BONUS_SAYAP: 8,                      // kekuatan tambahan dalam pertandingan sayap sendiri
    BONUS_PENCABAR: { amaran: 5, kritikal: 8 },   // v8.0: kekuatan tambahan calon yang mencabar jawatan anda (ikut tahap amaran)
    ANGGARAN_ULANGAN: 300,
    KOLEJ: { faktor: 0.6, tempatan: 5, ulangan: 120 },   // v14.73: UMNO kolej Bahagian: kesan sokongan Bahagian pada kekuatan pemain, hingar tempatan setiap calon, larian anggaran
    AYUNAN: 6,                           // v14.60: ayunan kekuatan setiap calon pada hari mengundi (sisihan piawai)
    LABEL_PELUANG: [[70, 'Selesa'], [30, 'Seimbang'], [0, 'Sukar']],               // bilangan larian simulasi pengundian
    // Berat kekuatan calon (jumlah setiap peringkat = 1)
    BERAT: {
      cawangan: { ip: 0.25, akarUmbi: 0.30, ketuaCawangan: 0.15, ajk: 0.10, perwakilan: 0,    kempen: 0.20 },      // v8.21: akarUmbi 0.25 kepada 0.30 (IP 0.30 kepada 0.25)
      bahagian: { ip: 0.30, akarUmbi: 0.10, ketuaCawangan: 0.15, ajk: 0,    perwakilan: 0.25, kempen: 0.20 }      // v8.21: akarUmbi 0 kepada 0.10 (perwakilan 0.35 kepada 0.25)
    }
  };

  /* ------------------------------------------------------------------------
     1. JAM KITARAN
     ------------------------------------------------------------------------ */
  function nomborTahun(t) { t = parseInt(t, 10); return isFinite(t) ? t : CONFIG.TAHUN_MULA; }

  /* v13.1: MCA: pemilihan parti selepas setiap PRU (Perkara 167), bukan setiap 3 tahun. Fungsi tahun di bawah mengikut pemain semasa jika MCA. */
  /* v13.3: MIC guna antara muka yang sama (js/mic.js): kitaran 3 tahun bermula 2027, pengundi Pusat = pegawai Cawangan. */
  /** v13.37: bilangan kerusi jawatan pusat DAP (js/dap.js kerusiJawatan) atau null. */
  /** v13.57: bilangan kerusi ikut struktur parti (js/struktur.js), kemudian DAP/Amanah, kemudian katalog. */
  function kerusiParti(p, d) { var St = modKhas('MyPolitikStruktur', 'struktur.js'), k = St ? St.kerusi(p, d) : null; return k || kerusiDAP(p, d) || d.kerusi || 1; }
  function kerusiDAP(p, d) { if (!p || (p.parti !== 'DAP' && p.parti !== 'AMANAH' && p.parti !== 'BERSATU')) { return null; } var M = p.parti === 'AMANAH' ? modKhas('MyPolitikAmanah', 'amanah.js') : p.parti === 'BERSATU' ? modKhas('MyPolitikBersatu', 'bersatu.js') : modKhas('MyPolitikDAP', 'dap.js');   // v13.89: BERSATU: Ahli MPT 20, Naib Presiden 3   // v13.56: Amanah: Ahli JPN 27, Naib Presiden 3
  return M && M.kerusiJawatan ? M.kerusiJawatan(p, d) : null; }
  /** v17.49 (baris 334): jawatan yang diputuskan tidak dipertandingkan tahun ini (js/usul-tanding.js). */
  function tiadaTanding(p, kod) { if (!p || !p.ust) { return false; } var U = modKhas('MyPolitikUsulTanding', 'usul-tanding.js'); return !!(U && U.tetap(p, kod)); }
  function modKhas(nama, fail) {
    var g = typeof globalThis !== 'undefined' ? globalThis : null, M = g && g[nama];
    if (!M) { try { M = typeof require === 'function' ? require('./' + fail) : null; } catch (e) { M = null; } }
    return M;
  }
  function mcaP(p0) {
    if (!S || !S.loadPlayer) { return null; }
    var p = p0 || null; if (!p) { try { p = S.intip ? S.intip() : S.loadPlayer(); } catch (e2) { p = null; } }
    if (!p || (p.parti !== 'MCA' && p.parti !== 'MIC' && p.parti !== 'PPP' && p.parti !== 'PBRS' && p.parti !== 'PAS' && p.parti !== 'PKR' && p.parti !== 'DAP' && p.parti !== 'AMANAH' && p.parti !== 'BERSATU' && p.parti !== 'BERJASA' && p.parti !== 'PSM' && !/^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(p.parti))) { return null; }
    var M = p.parti === 'MIC' ? modKhas('MyPolitikMIC', 'mic.js') : p.parti === 'PPP' ? modKhas('MyPolitikPPP', 'ppp.js') : p.parti === 'PBRS' ? modKhas('MyPolitikPBRS', 'pbrs.js') : p.parti === 'PAS' ? modKhas('MyPolitikPAS', 'pas.js') : p.parti === 'PKR' ? modKhas('MyPolitikPKR', 'pkr.js') : p.parti === 'DAP' ? modKhas('MyPolitikDAP', 'dap.js') : p.parti === 'BERSATU' ? modKhas('MyPolitikBersatu', 'bersatu.js') : p.parti === 'AMANAH' ? modKhas('MyPolitikAmanah', 'amanah.js') : p.parti === 'PSM' ? modKhas('MyPolitikPSM', 'psm.js') : p.parti === 'BERSAMA' ? modKhas('MyPolitikBersama', 'bersama.js') : p.parti === 'MUDA' ? modKhas('MyPolitikMuda', 'muda.js') : p.parti === 'PEJUANG' ? modKhas('MyPolitikPejuang', 'pejuang.js') : p.parti === 'PSENDIRI' ? modKhas('MyPolitikPartiSendiri', 'parti-sendiri.js') : p.parti === 'BERJASA' ? modKhas('MyPolitikBERJASA', 'berjasa.js') : /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS)$/.test(p.parti) ? modKhas('MyPolitikGRS', 'grs.js') : p.parti === 'WARISAN' ? modKhas('MyPolitikWarisan', 'warisan.js') : modKhas('MyPolitikMCA', 'mca.js');      // v13.8: PPP
    return M && M.adalah(p) ? { M: M, p: p } : null;
  }
  /* v13.5: UMNO (js/umno.js): kitaran 3 tahun dengan penangguhan selepas PRU (Fasal 10.16); 'baharu' = peraturan Fasa B (Pusat diundi di Bahagian). */
  function umnoP(p0, baharuSahaja) {
    if (!S || !S.loadPlayer) { return null; }
    var p = p0 || null; if (!p) { try { p = S.intip ? S.intip() : S.loadPlayer(); } catch (e2) { p = null; } }
    var U = p ? modKhas('MyPolitikUMNO', 'umno.js') : null;
    if (!U || !U.adalah(p) || (baharuSahaja && !U.baharu(p))) { return null; }
    return { M: U, p: p };
  }
  /** v13.63: kitaran pemilihan ikut parti (js/struktur.js kitaran, contoh PRS 2025 setiap 3 tahun), atau lalai. */
  function kitaranParti() {
    var p = null; try { p = S && S.intip ? S.intip() : S && S.loadPlayer ? S.loadPlayer() : null; } catch (e) { p = null; }
    var St = modKhas('MyPolitikStruktur', 'struktur.js'), k = p && St && St.mesyuarat ? St.mesyuarat(p, 'kitaran') : null;
    return k ? { TAHUN_MULA: k.mula, KITARAN_TAHUN: k.tahun } : CONFIG;
  }
  function adalahTahunPemilihan(tahun) {
    var pI = S && S.intip ? S.intip() : null, mc = mcaP(pI) || umnoP(pI); if (mc) { return mc.M.adalahTahunPemilihan(mc.p, nomborTahun(tahun)); }   // v17.33: bacaan sahaja
    var t = nomborTahun(tahun), C = kitaranParti();
    return t >= C.TAHUN_MULA && (t - C.TAHUN_MULA) % C.KITARAN_TAHUN === 0;
  }

  /** Tahun pemilihan terdekat pada atau selepas tahun ini. */
  function tahunPemilihanSeterusnya(tahun) {
    var mc = mcaP() || umnoP(); if (mc) { return mc.M.tahunSeterusnya(mc.p, nomborTahun(tahun)); }
    var t = nomborTahun(tahun), C = kitaranParti();
    if (t <= C.TAHUN_MULA) { return C.TAHUN_MULA; }
    var baki = (t - C.TAHUN_MULA) % C.KITARAN_TAHUN;
    return baki === 0 ? t : t + (C.KITARAN_TAHUN - baki);
  }

  function tahunPemilihanLepas(tahun) {
    var mc = mcaP() || umnoP(); if (mc) { return mc.M.tahunLepas(mc.p, nomborTahun(tahun)); }
    var t = nomborTahun(tahun), C = kitaranParti();
    return t < C.TAHUN_MULA ? null : t - ((t - C.TAHUN_MULA) % C.KITARAN_TAHUN);
  }

  function getKitaran(tahun) {
    var t = nomborTahun(tahun), k = CONFIG.KITARAN_TAHUN, d = Math.max(0, t - CONFIG.TAHUN_MULA);
    var pemilihan = adalahTahunPemilihan(t), up = umnoP(), mc = up ? null : mcaP();
    // v13.48 (maklum balas baris 26): parti lain (cth PAS, kitaran 2 tahun) guna tahun pemilihan terakhir sebagai id kitaran.
    // Formula lama (3 tahun dari 2026) menyebabkan PAS 2029 dan 2031 berkongsi kitaran: keputusan 2029 kekal "selesai" pada 2031.
    var idMc = mc && mc.M.tahunLepas ? mc.M.tahunLepas(mc.p, t) : null;
    return {
      tahun: t,
      pemilihan: pemilihan,
      fasa: pemilihan ? 'pemilihan' : 'pentadbiran',
      kitaran: up ? up.M.kitaranId(up.p, t) : mc && mc.M.tahunLepas ? (idMc == null ? -1 : idMc) : Math.floor(d / k),
      kitaranLama: Math.floor(d / k),       // 0 = 2026-2028, 1 = 2029-2031 (v13.5 UMNO: indeks musim pemilihan, sama jika tiada penangguhan)
      tahunDalamKitaran: (d % k) + 1,                    // 1, 2 atau 3
      tahunPemilihanLepas: tahunPemilihanLepas(t),
      pemilihanBerikutnya: up ? up.M.tahunSeterusnya(up.p, t + 1) : mc && mc.M.tahunSeterusnya ? mc.M.tahunSeterusnya(mc.p, t + 1) : t + (k - (d % k))             // sentiasa selepas tahun ini
    };
  }

  /** Apa yang dibuka dan ditutup pada tahun ini. */
  function getFokusTahun(tahun) {
    var kit = getKitaran(tahun);
    if (kit.pemilihan) {
      return {
        tahun: kit.tahun, fasa: 'pemilihan', tajuk: 'Tahun Pemilihan',
        pertandinganTerbuka: true, perwakilanTerbuka: true, kempenTerbuka: true, usulTerbuka: true,
        fokus: ['Pertandingan jawatan', (S.loadPlayer() || {}).parti === 'BERSAMA' ? 'Undi digital semua ahli' : 'Pemilihan perwakilan', 'Kempen pemilihan', 'Perbahasan usul']
      };
    }
    var pBS = S.loadPlayer(), bsF = !!(pBS && pBS.parti === 'BERSAMA');   // v16.15
    return {
      tahun: kit.tahun, fasa: 'pentadbiran', tajuk: 'Tahun Pentadbiran',
      pertandinganTerbuka: false, perwakilanTerbuka: true, kempenTerbuka: false, usulTerbuka: true,
      pemilihanBerikutnya: kit.pemilihanBerikutnya,
      fokus: ['Pentadbiran', bsF ? 'Tugasan Kancil' : 'Pemilihan perwakilan tahunan', 'Perbahasan usul', 'Mengumpul sumber (IP dan MYR)']
    };
  }

  /* ------------------------------------------------------------------------
     2. KEADAAN PEMILIHAN (profil.pemilihan)
     ------------------------------------------------------------------------ */
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

  function keadaanBaharu(tahun) {
    var kit = getKitaran(tahun);
    return {
      kitaran: kit.kitaran, tahunPemilihan: kit.tahunPemilihanLepas,
      kempen: { mata: 0, aktiviti: {} },
      daftar: {},                                // kod -> pendaftaran
      keputusan: {},                             // kod -> keputusan pengundian
      perwakilan: { cawangan: false, bahagian: false, sayapCawangan: false, g10: false, g2: false }      // dikira semula daripada profil.perwakilan (setahun)
    };
  }

  /** Keadaan untuk kitaran semasa. Kitaran baharu bermula dengan keadaan kosong.
   *  Pendaftaran/keputusan perwakilan ialah tahunan: entri tahun lepas dibuang. */
  function getKeadaanPemilihan(profil) {
    var p = profil || S.loadPlayer();
    if (!p) { return null; }
    var kit = getKitaran(p.tahun), st = p.pemilihan ? salin(p.pemilihan) : null;
    if (st && st.kitaran !== kit.kitaran && st.kitaran === kit.kitaranLama && st.kitaran < 1000 && st.tahunPemilihan === kit.tahunPemilihanLepas) { st.kitaran = kit.kitaran; }   // v13.48: simpanan lama, musim yang sama
    if (!st || st.kitaran !== kit.kitaran) { st = keadaanBaharu(p.tahun); }
    st.kempen = st.kempen || { mata: 0, aktiviti: {} };
    st.kempen.aktiviti = st.kempen.aktiviti || {};
    st.daftar = st.daftar || {}; st.keputusan = st.keputusan || {};
    ['daftar', 'keputusan'].forEach(function (f) {
      Object.keys(st[f]).forEach(function (k) {
        if (/^perwakilan_/.test(k) && st[f][k].tahun !== p.tahun) { delete st[f][k]; }
      });
    });
    if (st.kertas) { Object.keys(st.kertas).forEach(function (k) { if (!st.kertas[k] || st.kertas[k].tahun !== p.tahun) { delete st.kertas[k]; } }); }   // v14.27: kertas undi sah setahun
    var pwS = p.perwakilan || {};
    st.perwakilan = { cawangan: J.perwakilanSah(p, 'cawangan').sah, bahagian: J.perwakilanSah(p, 'bahagian').sah, sayapCawangan: pwS.sayapCawangan === p.tahun, g10: pwS.g10 === p.tahun, g2: pwS.g2 === p.tahun };
    return st;
  }


  function gagal(kod, ralat) { return { ok: false, kod: kod, ralat: ralat }; }

  function tutupTahun(p) {
    return 'Hanya dibuka pada tahun pemilihan. Pemilihan seterusnya ' + tahunPemilihanSeterusnya(p.tahun) + '.';
  }

  /* ------------------------------------------------------------------------
     3. SENARAI PERTANDINGAN
     ------------------------------------------------------------------------ */

  /**
   * Senarai pertandingan untuk pemain pada tahun ini (mengikut sayap dan jawatan dipegang).
   * Setiap entri: { kod, jenis:'jawatan'|'perwakilan', jawatan, peringkat, kumpulan, sayap, kerusi, terbuka, sebab,
   *                 pertahan, ipPerlu, kesukaran, didaftar, selesai, keputusan, tetingkap, bolehUndi }
   * Jawatan: hanya pada tahun pemilihan. Perwakilan: setiap tahun.
   */
  function senaraiPertandingan(profil) {
    var p = profil || S.loadPlayer();
    if (!p) { return []; }
    var st = getKeadaanPemilihan(p), buka = adalahTahunPemilihan(p.tahun);
    var senarai = [];

    var Et = etika();
    var StT0 = modKhas('MyPolitikStruktur', 'struktur.js'), tanpaS = !!(StT0 && StT0.mesyuarat && StT0.mesyuarat(p, 'tanpaStruktur'));   // v16.15: BERSAMA: jawatan Pusat sahaja
    var SPj0 = modKhas('MyPolitikSPRM', 'sprm.js'), diPj = !!(SPj0 && SPj0.dipenjara && SPj0.dipenjara(p));   // v17.29 (baris 420)
    function tambah(e) {
      if (diPj && e.terbuka) { e.terbuka = false; e.sebab = 'Tidak boleh bertanding semasa dipenjara.'; }
      if (p.parti === 'MUDA' && /cawangan|^sayap/.test(e.peringkat)) { return; }   // v16.16: tiada Cawangan dan sayap
      if (tanpaS && (e.jenis === 'perwakilan' || e.peringkat !== 'pusat')) { return; }
      if (p.tyt && p.tyt.aktif && e.terbuka) { e.terbuka = false; e.sebab = 'Yang di-Pertua Negeri tidak boleh bertanding dalam pemilihan parti.'; }
      if (p.duta && p.duta.aktif && e.terbuka) { e.terbuka = false; e.sebab = 'Duta Malaysia tidak boleh bertanding dalam pemilihan parti.'; }   // v14.6
      if (p.selepas && (p.selepas.jalur === 'tyt' || p.selepas.limbo) && e.terbuka) { e.terbuka = false; e.sebab = 'Anda sudah bersara daripada politik.'; }   // v14.5: butang dikunci (maklum balas baris 48)
      if (Et && e.terbuka) {                                          // hak keahlian (Fasal 20.10)
        var hak = Et.semakHak(p, e.jenis === 'jawatan' ? 'jawatan' : 'perwakilan');
        if (!hak.boleh) { e.terbuka = false; e.sebab = hak.sebab; }
      }
      var KPl = typeof globalThis !== 'undefined' ? globalThis.MyPolitikKeluargaPolitik : null, lal = KPl && e.terbuka ? KPl.laluan(p, e) : ''; if (lal) { e.terbuka = false; e.sebab = lal; }   // v16.59
      if (e.terbuka && e.jenis === 'jawatan' && !e.pertahan && tiadaTanding(p, e.kod)) { e.terbuka = false; e.sebab = 'Jawatan ini tidak dipertandingkan tahun ini.'; }   // v17.49
      e.didaftar = !!st.daftar[e.kod];
      e.keputusan = st.keputusan[e.kod] || null;
      e.selesai = !!e.keputusan;
      if (e.terbuka && e.selesai) { e.terbuka = false; e.sebab = 'Pertandingan ini sudah selesai.'; }
      if (e.terbuka && !e.didaftar && e.jenis === 'jawatan') {                    // v8.0: satu pencalonan bagi setiap peringkat & kumpulan (butang tidak lagi kelihatan terbuka)
        var lainK = pendaftaranSekumpulan(st, e);
        if (lainK.length) { e.terbuka = false; e.sebab = 'Anda sudah mendaftar bertanding ' + st.daftar[lainK[0]].jawatan + ' di peringkat ini. Tarik balik pencalonan itu dahulu untuk menukar.'; }
      }
      var w = tetingkapPeringkat(p, e.peringkat);
      e.tetingkap = w;                                         // { mula, tamat, label, status } atau null
      e.bolehUndi = !!(w ? w.status === 'dibuka' : true) && e.didaftar && !e.selesai;
      if (w && !e.selesai && w.status === 'tamat' && !e.didaftar) {
        e.terbuka = false; e.sebab = 'Pendaftaran ditutup. Musim ' + w.nama + ' (' + w.label + ') sudah tamat.';
      }
      senarai.push(e);
    }

    var StQ = modKhas('MyPolitikStruktur', 'struktur.js'), mq = function (k) { return StQ && StQ.mesyuarat ? StQ.mesyuarat(p, k) : null; };   // v13.62: mesyuarat ikut parti (PH)
    // 1. Perwakilan tahunan
    var g10Sah = !!p.perwakilan && p.perwakilan.g10 === p.tahun;                      // v6.2: wakil G10 hadir Mesyuarat Perwakilan Bahagian
    var pc = J.perwakilanSah(p, 'cawangan'), exBhg = J.exOfficio(p, 'bahagian'), exPau = J.exOfficio(p, 'pau');
    tambah({
      kod: 'perwakilan_cawangan', jenis: 'perwakilan', jawatan: mq('wakilTerusPA') ? 'Wakil Cawangan ke PAU' : 'Perwakilan Cawangan ke Bahagian', peringkat: 'cawangan', kumpulan: 'perwakilan', sayap: null,
      kerusi: kuotaCawangan(p), kesukaran: 0,
      terbuka: !exBhg.sah && !mq('tanpaWakilCawangan'),
      sebab: mq('tanpaWakilCawangan') || (exBhg.sah ? 'Anda hadir Bahagian secara automatik sebagai ' + exBhg.sumber + '.' : '')
    });
    var StP = modKhas('MyPolitikStruktur', 'struktur.js'), syPA = StP ? StP.perwakilanPA(p) : null, okPA = !syPA || J.pegang(p, syPA.kod);   // v13.57: MIC: hanya Pengerusi Cawangan (Perkara 74.4)
    if (!mq('wakilTerusPA')) tambah({
      kod: 'perwakilan_bahagian', jenis: 'perwakilan', jawatan: 'Perwakilan Bahagian ke PAU', peringkat: 'bahagian', kumpulan: 'perwakilan', sayap: null,
      kerusi: kuotaBahagian(p), kesukaran: 0,
      terbuka: !exPau.sah && (pc.layak || g10Sah) && okPA,
      sebab: exPau.sah ? 'Anda hadir PAU secara automatik sebagai ' + exPau.sumber + '.'
                       : !okPA ? syPA.sebab
                       : (pc.layak || g10Sah ? '' : 'Menangi Perwakilan Cawangan tahun ' + p.tahun + ' dahulu' + (pc.luput ? ' (mandat tahun lepas sudah luput).' : '.'))
    });

    // 1b. v6.2: wakil sayap (laluan Pemuda / Puteri / Wanita sahaja)
    var sy = J.sayapPemain(p);
    if (sy) {
      var NS = J.NAMA_SAYAP[sy], pw2 = p.perwakilan || {}, swSah = pw2.sayapCawangan === p.tahun, ketuaSy = J.pegang(p, 'sayap_cawangan_' + sy);   // Ketua sayap Cawangan hadir automatik
      var StM = modKhas('MyPolitikStruktur', 'struktur.js'), mz = function (k) { return StM && StM.mesyuarat ? StM.mesyuarat(p, k) : null; };   // v13.61: mesyuarat ikut parti (PAS)
      var dilantikSy = !!mz('wakilSayapDilantik'), nG10 = mz('g10') || CONFIG.SAYAP_G10;
      tambah({
        kod: 'perwakilan_sayap_cawangan', jenis: 'perwakilan', jawatan: mz('sayapKongres') ? 'Wakil ' + NS + ' Cawangan ke Kongres ' + NS + ' Kebangsaan' : 'Wakil ' + NS + ' Cawangan ke Mesyuarat Perwakilan ' + NS + ' Bahagian', peringkat: 'sayap_cawangan', kumpulan: 'perwakilan', sayap: sy,
        kerusi: kuotaSayapCawangan(p), kesukaran: 0,
        terbuka: !exBhg.sah && !ketuaSy && !dilantikSy,
        sebab: dilantikSy && !ketuaSy && !exBhg.sah ? 'Wakil ' + NS + ' Cawangan ke Mesyuarat Perwakilan ' + NS + ' Bahagian dilantik oleh Ketua ' + NS + ' Cawangan, bukan diundi. Dilantik semasa Persidangan Tahunan Cawangan jika sokongan anda mencukupi.' : ketuaSy ? 'Anda hadir Mesyuarat Perwakilan ' + NS + ' Bahagian secara automatik sebagai Ketua ' + NS + ' Cawangan.' : (exBhg.sah ? 'Anda hadir Mesyuarat Perwakilan ' + NS + ' Bahagian secara automatik sebagai ' + exBhg.sumber + '.' : '')
      });
      var ketuaSyB = J.pegang(p, 'sayap_bahagian_' + sy);                       // Ketua sayap Bahagian hadir Perhimpunan Sayap Pusat automatik
      var layakB = swSah || exBhg.sah || ketuaSy;
      if (!mz('tanpaG10')) {                                                        // v13.93: DAP tiada G10
      tambah({
        kod: 'perwakilan_sayap_g10', jenis: 'perwakilan', jawatan: mz('g10') ? 'Wakil ' + NS + ' ke Mesyuarat Perwakilan Bahagian' : 'G' + nG10 + ' ' + NS + ': ' + nG10 + ' wakil ke Mesyuarat Perwakilan Bahagian', peringkat: 'sayap_bahagian', kumpulan: 'perwakilan', sayap: sy,
        kerusi: nG10, kesukaran: 0,
        terbuka: layakB && !exBhg.sah,
        sebab: exBhg.sah ? 'Anda hadir Mesyuarat Perwakilan Bahagian secara automatik sebagai ' + exBhg.sumber + '.' : (layakB ? '' : 'Menjadi wakil ' + NS + ' Cawangan tahun ' + p.tahun + ' dahulu.')
      });
      }
      if (!mz('tanpaG2')) {                                                         // v13.95: MCA g2Kerusi = Perwakilan sayap Bahagian ke Perhimpunan Agung sayap
      tambah({
        kod: 'perwakilan_sayap_g2', jenis: 'perwakilan', jawatan: mz('g2Kerusi') ? 'Perwakilan ' + NS + ' Bahagian ke Perhimpunan ' + NS + ' Pusat' : 'G2 ' + NS + ': 2 wakil ke Perhimpunan ' + NS + ' Pusat', peringkat: 'sayap_bahagian', kumpulan: 'perwakilan', sayap: sy,
        kerusi: mz('g2Kerusi') || CONFIG.SAYAP_G2, kesukaran: 0,
        terbuka: layakB && !exPau.sah && !ketuaSyB,
        sebab: ketuaSyB ? 'Anda hadir Perhimpunan ' + NS + ' Pusat secara automatik sebagai Ketua ' + NS + ' Bahagian.' : exPau.sah ? 'Anda hadir Perhimpunan ' + NS + ' Pusat secara automatik sebagai ' + exPau.sumber + '.' : (layakB ? '' : 'Menjadi wakil ' + NS + ' Cawangan tahun ' + p.tahun + ' dahulu.')
      });
      } else if (mz('wakilDewanPA')) {                                            // v13.61: PAS: Muktamar Dewan memilih 20 wakil ke Muktamar Tahunan (Fasal 18(4)(g)-(h)); Ketua Dewan Kawasan hadir automatik (22(4))
        var nDw = mz('wakilDewanPA'), ketuaDK = J.pegang(p, 'sayap_bahagian_' + sy) || J.pegang(p, 'sayap_pusat_' + sy), pwDw = pw2.dewanMuktamar === p.tahun;
        tambah({
          kod: 'perwakilan_dewan_muktamar', jenis: 'perwakilan', jawatan: nDw + ' wakil ' + NS + ' ke Perhimpunan Agung UMNO (PAU)', peringkat: 'sayap_pau', kumpulan: 'perwakilan', sayap: sy,
          kerusi: nDw, kesukaran: 0,
          terbuka: ketuaDK && !exPau.sah,
          sebab: exPau.sah ? 'Anda hadir PAU secara automatik sebagai ' + exPau.sumber + '.' : (ketuaDK ? '' : 'Hanya ahli Perhimpunan ' + NS + ' (Pra-PAU) (Ketua ' + NS + ' Bahagian ke atas) boleh dipilih sebagai wakil ' + NS + ' ke PAU.')
        });
      }
    }

    // 2. Jawatan (tahun pemilihan)
    if (buka) {
      J.katalogUntuk(p).forEach(function (d) {
        var k = J.semakKelayakan(p, d);
        tambah({
          kod: d.kod, jenis: 'jawatan', jawatan: d.jawatan, peringkat: peringkatPemilihan(d), kumpulan: d.kumpulan, sayap: d.sayap,
          kerusi: kerusiParti(p, d), kesukaran: d.kesukaran, pangkat: d.pangkat, ipPerlu: d.ipMin,
          pertahan: !!k.pertahan, terbuka: k.terbuka, sebab: k.sebab
        });
      });
    }
    return senarai;
  }

  /* ---- Takwim bulanan (js/calendar.js, pilihan) ---- */
  function kalendar() { var g = typeof globalThis !== 'undefined' ? globalThis : null; return g && g.MyPolitikCalendar ? g.MyPolitikCalendar : null; }
  /** v7.27: jawatan sayap Cawangan/Bahagian dipilih dalam MESYUARAT SAYAP (sayap_cawangan / sayap_bahagian), bukan mesyuarat induk. Ketua Sayap Pusat dipilih dalam Perhimpunan Sayap (Pra-PAU, sayap_pau). */
  function peringkatPemilihan(d) { return d.kumpulan === 'sayap' ? (d.peringkat === 'pusat' ? 'sayap_pau' : 'sayap_' + d.peringkat) : d.peringkat; }
  function tetingkapPeringkat(p, peringkat) {
    var K = kalendar();
    if (K && umnoP(p, true)) { if (peringkat === 'pusat') { peringkat = 'bahagian'; } else if (peringkat === 'sayap_pau') { peringkat = 'sayap_bahagian'; } }      // v13.5: Pusat diundi di Mesyuarat Perwakilan Bahagian (Fasal 9.3, 9.4)
    return K ? K.getTetingkap(peringkat === 'pusat' ? 'pau' : peringkat, p.bulan) : null;
  }

  function cariPertandingan(p, kod) {
    var s = senaraiPertandingan(p);
    for (var i = 0; i < s.length; i++) { if (s[i].kod === kod) { return s[i]; } }
    return null;
  }


  /** Pertandingan jawatan belum selesai yang didaftarkan pada peringkat dan kumpulan yang sama. */
  function pendaftaranSekumpulan(st, e) {
    return Object.keys(st.daftar).filter(function (k) {
      var d = st.daftar[k];
      return k !== e.kod && d.jenis === 'jawatan' && !st.keputusan[k] && d.peringkat === e.peringkat && d.kumpulan === e.kumpulan;
    });
  }

  /** Daftar sebagai calon. Jawatan: tahun pemilihan sahaja. Perwakilan: setiap tahun. */
  function daftarBertanding(kod) {
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    if (p.tyt && p.tyt.aktif) { return gagal('tyt', 'Yang di-Pertua Negeri tidak boleh bertanding dalam pemilihan parti.'); }
    var SPj1 = modKhas('MyPolitikSPRM', 'sprm.js'); if (SPj1 && SPj1.dipenjara && SPj1.dipenjara(p)) { return gagal('penjara', 'Tidak boleh bertanding semasa dipenjara.'); }   // v17.29
    if (p.duta && p.duta.aktif) { return gagal('duta', 'Duta Malaysia tidak boleh bertanding dalam pemilihan parti.'); }   // v14.6
    if (p.selepas && (p.selepas.jalur === 'tyt' || p.selepas.limbo)) { return gagal('selepas', 'Anda sudah bersara daripada politik.'); }   // v14.6   // v13.52
    var e = cariPertandingan(p, kod);
    if (!e) {
      return adalahTahunPemilihan(p.tahun) ? gagal('tidak_dikenali', 'Pertandingan tidak dikenali atau tidak dibuka untuk anda: ' + kod)
                                           : gagal('tutup', 'Pertandingan jawatan ditutup. ' + tutupTahun(p));
    }
    if (e.selesai) { return gagal('selesai', e.sebab); }
    if (e.didaftar) { return gagal('sudah_daftar', 'Anda sudah mendaftar bertanding ' + e.jawatan + '.'); }
    if (!e.terbuka) { return gagal('terkunci', e.sebab); }

    var st = getKeadaanPemilihan(p);
    if (e.jenis === 'jawatan') {
      var lain = pendaftaranSekumpulan(st, e);
      if (lain.length) {
        return gagal('satu_jawatan', 'Anda sudah mendaftar bertanding ' + st.daftar[lain[0]].jawatan + ' di peringkat ' + J.LABEL_PERINGKAT[e.peringkat] +
                     (e.kumpulan === 'sayap' ? ' (sayap)' : '') + '. Tarik balik dahulu.');
      }
    }
    st.daftar[kod] = {
      kod: kod, jenis: e.jenis, jawatan: e.jawatan, peringkat: e.peringkat, kumpulan: e.kumpulan, sayap: e.sayap,
      kerusi: e.kerusi, kesukaran: e.kesukaran || 0, pertahan: !!e.pertahan,
      tahun: p.tahun, didaftarPada: new Date().toISOString()
    };
    var r = S.applyEffects({}, { kiraTindakan: false, patch: { pemilihan: st }, log: { tindakan: 'daftar_bertanding', nama: 'Daftar bertanding ' + e.jawatan, peringkat: 'pemilihan' } });
    return r.ok ? { ok: true, mesej: 'Anda didaftarkan sebagai calon ' + e.jawatan + '.', pendaftaran: st.daftar[kod], profil: r.profil } : r;
  }

  function tarikBalik(kod) {
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    var st = getKeadaanPemilihan(p);
    if (!st.daftar[kod]) { return gagal('tiada_pendaftaran', 'Tiada pendaftaran untuk ditarik balik.'); }
    if (st.keputusan[kod]) { return gagal('selesai', 'Pertandingan ini sudah selesai.'); }
    var d = st.daftar[kod];
    delete st.daftar[kod];
    var patch = { pemilihan: st };
    var r = S.applyEffects({}, { kiraTindakan: false, patch: patch, log: { tindakan: 'tarik_balik', nama: 'Tarik balik pencalonan ' + d.jawatan, peringkat: 'pemilihan' } });
    return r.ok ? { ok: true, mesej: 'Pencalonan ' + d.jawatan + ' ditarik balik.', profil: r.profil } : r;
  }

  /* ------------------------------------------------------------------------
     4. MODEL PENGUNDIAN
     ------------------------------------------------------------------------ */
  var NAMA_L = ['Ahmad', 'Muhammad', 'Mohd', 'Abdul', 'Hasan', 'Ismail', 'Ibrahim', 'Yusof', 'Zulkifli', 'Azman', 'Faizal', 'Hafiz', 'Khairul', 'Rosli', 'Shahrul', 'Syafiq', 'Amirul', 'Danial', 'Kamal', 'Mazlan'];
  var NAMA_P = ['Nur', 'Siti', 'Nor', 'Noraini', 'Aishah', 'Fatimah', 'Zainab', 'Halimah', 'Rohani', 'Salmah', 'Normah', 'Rosnah', 'Mariam', 'Khadijah', 'Asmah', 'Aminah', 'Farah', 'Aina', 'Hidayah', 'Liyana'];
  var NAMA_2 = ['Faiz', 'Amir', 'Iskandar', 'Aiman', 'Zaki', 'Shafiq', 'Hanafi', 'Izzat', 'Farhan', 'Adli', 'Aisyah', 'Huda', 'Husna', 'Nabilah', 'Najwa', 'Sofea', 'Hanis', 'Alia'];

  function normal(rng, min, sd) {
    var u = 1 - rng(), v = rng();
    return min + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  /** Kekuatan pemain (0 hingga 100) mengikut peringkat pengundi. */
  function kekuatanPemain(p, st, peringkat, d) {
    var pr = String(peringkat).replace(/^sayap_/, '').replace(/^pau$/, 'pusat');                          // v6.2: peringkat sayap ikut skala peringkat induknya
    var b = CONFIG.BERAT[pr === 'cawangan' ? 'cawangan' : 'bahagian'], k = p.kesetiaan;
    var skala = CONFIG.IP_SKALA[pr] || CONFIG.IP_SKALA.bahagian;
    var v = Math.min(100, 100 * p.ip / skala) * b.ip + k.akarUmbi * b.akarUmbi + k.ketuaCawangan * b.ketuaCawangan +
            k.ajk * b.ajk + k.perwakilan * b.perwakilan + st.kempen.mata * b.kempen;
    if (d && d.sayap && J.sayapPemain(p) === d.sayap) { v += CONFIG.BONUS_SAYAP; }
    var BDu = modKhas('MyPolitikBadan', 'badan.js'); if (BDu && BDu.bonusUndi) { v += BDu.bonusUndi(p, d); }   // v15.04: UMNOSiswa (Pemuda Cawangan), barisan setia (Presiden)
    var sm = syMod(); if (sm && sm.bonusWarisan) { v += sm.bonusWarisan(p, d); }              // v6.5: Legacy Loyalty (pertandingan Induk sahaja)
    var Et = etika();
    if (Et) { v += Et.bonusUndi(p); }                                // Modal Sosial (kempen bersih)
    if (p && p.parti === 'PKR') { var PKu = modKhas('MyPolitikPKR', 'pkr.js'); if (PKu && PKu.bonusUndi) { v += PKu.bonusUndi(p, pr); } }
    if (p && p.parti === 'DAP') { var DAu = modKhas('MyPolitikDAP', 'dap.js'); if (DAu && DAu.bonusJTP) { v += DAu.bonusJTP(p, d); } }   // v13.37: kuota wanita JTP (Fasal VIII.16)   // v13.36: Semangat Reformasi (Cabang & Pusat)
    if (pr === 'pusat' && p && (p.parti === 'MCA' || p.parti === 'MIC' || p.parti === 'PPP' || p.parti === 'PBRS' || p.parti === 'PAS' || p.parti === 'PKR' || p.parti === 'DAP' || p.parti === 'AMANAH' || p.parti === 'BERSATU' || p.parti === 'BERJASA' || p.parti === 'PSM' || /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(p.parti))) { var mc = mcaP(p); if (mc) { v += mc.M.bonusPusat(p, d); } }      // v13.1: sokongan perwakilan Bahagian & lantikan
    var um = umnoP(p, true); if (um) { if (pr === 'pusat' && !(d && d.kumpulan === 'sayap')) { v += um.M.bonusPusat(p); } v += um.M.bonusSayap(p, d); }      // v13.5: sokongan perwakilan Bahagian UMNO, lantikan dan pelapis muda
    return clamp(v, 0, 100);
  }

  /* ---- Kuota perwakilan (v3.7) ---- */
  function kuota(ahli, r) { return clamp(Math.floor((Number(ahli) || 0) / r.ahliPerWakil), r.min, r.maks); }
  function ahliCawangan(p) { return p && p.cawanganInfo && p.cawanganInfo.jumlahAhli ? p.cawanganInfo.jumlahAhli : 60; }
  /** Jumlah ahli Bahagian: opts.jumlahAhliBahagian > profil.bahagianInfo.jumlahAhli > anggaran (ahli Cawangan x bil. Cawangan). */
  function ahliBahagian(p, opts) {
    if (opts && opts.jumlahAhliBahagian) { return opts.jumlahAhliBahagian; }
    if (p && p.bahagianInfo && p.bahagianInfo.jumlahAhli) { return p.bahagianInfo.jumlahAhli; }
    return ahliCawangan(p) * ((opts && opts.bilCawangan) || CONFIG.ANGGARAN_CAWANGAN_PER_BAHAGIAN);
  }
  function syMod() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikSayap) { return g.MyPolitikSayap; } try { return typeof require === 'function' ? require('./sayap.js') : null; } catch (x) { return null; } }
  function blokMod() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikBlok) { return g.MyPolitikBlok; } try { return typeof require === 'function' ? require('./blok.js') : null; } catch (x) { return null; } }
  function bonusKuota(p) { var m = syMod(); return m && m.bonusKuota ? m.bonusKuota(p) : 0; }              // v6.5: Kempen Outreach Belia
  function kuotaCawangan(p) { var St = modKhas('MyPolitikStruktur', 'struktur.js'), w = St ? St.wakilCawangan(p, ahliCawangan(p)) : null; return (w || kuota(ahliCawangan(p), CONFIG.KUOTA_CAWANGAN)) + bonusKuota(p); }   // v13.57: MCA Perkara 94              // wakil Cawangan ke Bahagian
  /** v6.3: bilangan ahli sayap dalam Cawangan pemain (Pemuda, Puteri atau Wanita); data silang jantina x umur atau anggaran. */
  function ahliSayap(p, sayap) {
    var sy = sayap || J.sayapPemain(p), info = p && p.cawanganInfo ? p.cawanganInfo : null;
    if (!sy) { return 0; }
    var kg = info && info.kumpulan;
    if (!kg) {
      var g = typeof globalThis !== 'undefined' ? globalThis : null, Dm = g && g.MyPolitikData ? g.MyPolitikData : null;
      if (!Dm) { try { Dm = typeof require === 'function' ? require('./data.js') : null; } catch (x) { Dm = null; } }
      kg = Dm && info ? Dm.pecahanKumpulan(info) : null;
    }
    return kg && kg[sy] !== undefined ? kg[sy] : Math.round(ahliCawangan(p) * 0.2);
  }
  function kuotaSayapCawangan(p) { return kuota(ahliSayap(p), CONFIG.KUOTA_SAYAP_CAWANGAN) + bonusKuota(p); }   // v6.3: 1 wakil / 10 ahli sayap, maks 3
  function kuotaBahagian(p, opts) { var St = modKhas('MyPolitikStruktur', 'struktur.js'), w = St ? St.wakilBahagian(p, ahliBahagian(p, opts)) : null; return w || kuota(ahliBahagian(p, opts), CONFIG.KUOTA_BAHAGIAN); }   // v13.60: MCA Perkara 67, MIC 74.1   // wakil Bahagian ke PAU

  function bilPemilih(p, peringkat, opts) {
    if (peringkat === 'sayap_cawangan') { return Math.max(10, ahliSayap(p)); }      // v6.2: pengundi mesyuarat sayap
    if (peringkat === 'sayap_bahagian') { return kuotaSayapCawangan(p) * ((opts && opts.bilCawangan) || CONFIG.ANGGARAN_CAWANGAN_PER_BAHAGIAN); }
    if (peringkat === 'cawangan') {
      var jumlah = p.cawanganInfo && p.cawanganInfo.jumlahAhli ? p.cawanganInfo.jumlahAhli : 60;
      return Math.max(50, jumlah);
    }
    if (peringkat === 'bahagian') {
      return kuotaCawangan(p) * ((opts && opts.bilCawangan) || CONFIG.ANGGARAN_CAWANGAN_PER_BAHAGIAN);
    }
    var mc = p && (p.parti === 'MCA' || p.parti === 'MIC' || p.parti === 'PPP' || p.parti === 'PBRS' || p.parti === 'PAS' || p.parti === 'PKR' || p.parti === 'DAP' || p.parti === 'AMANAH' || p.parti === 'BERSATU' || p.parti === 'BERJASA' || p.parti === 'PSM' || /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(p.parti)) ? mcaP(p) : null; if (mc) { return mc.M.ringkasPusat(p).pengundi; }
    if (peringkat === 'pusat' && umnoP(p, true)) { return umnoP(p, true).M.ringkasPusat(p).pengundi; }      // v13.5: perwakilan Mesyuarat Perwakilan Bahagian di 191 Bahagian (Fasal 9.3)      // v13.3: MIC: pegawai Cawangan seluruh negara (Perkara 58.2, 59A)      // v13.1: MCA: perwakilan Bahagian seluruh negara (Perkara 21)
    return CONFIG.PEMILIH_PUSAT;
  }

  /** Pesaing tetap bagi satu pertandingan (seed daripada ID pemain, tahun dan kod). */
  /** v14.28: jantina calon ikut sayap pertandingan (Pemuda/Putera lelaki; Puteri/Wanita perempuan); null = campuran. */
  function jantinaKod(p, kod) {
    var k = String(kod || '').split('|')[0], df = J && J.cariDef ? J.cariDef(k) : null;
    var w = (df && df.sayap) || (/^perwakilan_(sayap|dewan)/.test(k) && J && J.sayapPemain ? J.sayapPemain(p) : null) || ((/(pemuda|putera|puteri|wanita)/.exec(k) || [])[1]) || null;
    return w === 'pemuda' || w === 'putera' ? 'L' : w === 'puteri' || w === 'wanita' ? 'P' : null;
  }
  function janaPesaing(p, kod, bilangan, tambahan) {
    var rng = S.rngBerbenih(p.id + '|' + p.tahun + '|' + kod + '|pesaing'), jk = jantinaKod(p, kod);
    var senarai = [], guna = {};
    for (var i = 0; i < bilangan; i++) {
      var nama, cuba = 0;
      do {
        var lelaki = rng() < 0.55, DTn = (typeof globalThis !== 'undefined' && globalThis.MyPolitikData); if (jk) { lelaki = jk === 'L'; }
        if (DTn && DTn.janaNama) { nama = DTn.janaNama(rng, lelaki ? 'L' : 'P', null, { sayap: /pemuda|puteri/.test(String(kod)) ? (/pemuda/.test(String(kod)) ? 'pemuda' : 'puteri') : null }); continue; }   // v15.05: semua parti   // v13.20: nama ikut kaum majoriti parti
        var senaraiNama = lelaki ? NAMA_L : NAMA_P;
        nama = senaraiNama[Math.floor(rng() * senaraiNama.length)] + ' ' + NAMA_2[Math.floor(rng() * NAMA_2.length)] +
               (lelaki ? ' bin ' : ' binti ') + NAMA_L[Math.floor(rng() * NAMA_L.length)];
      } while (guna[nama] && ++cuba < 8);
      guna[nama] = true;
      senarai.push({ nama: nama, pemain: false, kekuatan: clamp(normal(rng, CONFIG.PENYEBARAN_PESAING.min + (tambahan || 0), CONFIG.PENYEBARAN_PESAING.sd), 8, 96) });
    }
    return senarai;
  }

  /** Satu pusingan undi blok: setiap pengundi boleh menanda sehingga 'kerusi' calon. */
  function undi(calon, kerusi, pemilih, rng, tanpaAyunan) {
    var hadir = Math.round(pemilih * (0.55 + rng() * 0.25));
    var ay = tanpaAyunan ? 0 : (CONFIG.AYUNAN || 0), w = calon.map(function (c) { return Math.exp((c.kekuatan + (ay ? normal(rng, 0, ay) : 0)) / 18); });   // v14.60: ayunan hari mengundi
    var jumlahW = w.reduce(function (a, b) { return a + b; }, 0);
    var jadual = calon.map(function (c, i) {
      var kebarangkalian = Math.min(0.97, 0.9 * kerusi * w[i] / jumlahW);
      var jangka = hadir * kebarangkalian, sisihan = Math.sqrt(hadir * kebarangkalian * (1 - kebarangkalian));
      return { nama: c.nama, pemain: c.pemain, undi: clamp(Math.round(normal(rng, jangka, sisihan)), 0, hadir), i: i };
    });
    jadual.sort(function (a, b) { return b.undi - a.undi; });
    jadual.forEach(function (j, i) { j.kedudukan = i + 1; j.menang = i < kerusi; });
    if (!tanpaAyunan) { jadual.forEach(function (j) { delete j.i; }); }
    return { hadir: hadir, jadual: jadual };
  }
  /** v14.73: UMNO kolej Bahagian (Fasal 9.3): setiap Bahagian mengundi berasingan; calon teratas (kerusi teratas) di Bahagian itu mendapat 1 undi kolej.
   *  Pemenang = paling banyak Bahagian (tidak perlu 50% + 1); seri: undi perwakilan. Ayunan hari mengundi sekali bagi setiap calon (seluruh negara). */
  function undiKolej(calon, kerusi, kolej, rng) {
    var K = CONFIG.KOLEJ, ay = CONFIG.AYUNAN || 0, tot = calon.map(function () { return { u: 0, b: 0 }; }), hadir = 0;
    var hari = calon.map(function () { return ay ? normal(rng, 0, ay) : 0; });
    kolej.b.forEach(function (bh) {
      var cl = calon.map(function (c, i) { return { nama: c.nama, pemain: c.pemain, kekuatan: c.kekuatan + hari[i] + (c.pemain ? (bh.s - kolej.purata) * K.faktor : 0) + normal(rng, 0, K.tempatan) }; });
      var h = undi(cl, kerusi, bh.w, rng, true); hadir += h.hadir;
      h.jadual.forEach(function (j) { tot[j.i].u += j.undi; if (j.menang) { tot[j.i].b++; } });
    });
    var jadual = calon.map(function (c, i) { return { nama: c.nama, pemain: c.pemain, undi: tot[i].u, bahagian: tot[i].b }; });
    jadual.sort(susunKolej);
    jadual.forEach(function (j, i) { j.kedudukan = i + 1; j.menang = i < kerusi; });
    return { hadir: hadir, jadual: jadual, kolej: kolej.b.length };
  }
  function susunKolej(a, b) { return ((b.bahagian || 0) - (a.bahagian || 0)) || (b.undi - a.undi); }
  /** v14.73: data kolej untuk pertandingan pusat UMNO (jawatan induk dan Ketua / Naib Ketua sayap Malaysia); null bagi parti / peringkat lain. */
  function kolejUntuk(p, peringkat, jenis) {
    if (jenis === 'perwakilan' || (peringkat !== 'pusat' && peringkat !== 'sayap_pau')) { return null; }
    var um = umnoP(p, true); if (!um || !um.M.kolejPusat) { return null; }
    try { return um.M.kolejPusat(p, peringkat === 'sayap_pau'); } catch (e) { return null; }
  }
  function undiBina(b, rng) { return b.kolej ? undiKolej(b.calon, b.kerusi, b.kolej, rng) : undi(b.calon, b.kerusi, b.pemilih, rng); }

  function bina(p, st, d, opts) {
    var peringkat = d.peringkat, kerusi = d.jenis === 'perwakilan' ? (d.kerusi || 1) : kerusiParti(p, d);   // v13.37: DAP: Ahli JTP 30; v13.57: struktur parti (MCA 4 Naib Presiden, MIC 21 CWC, ...)
    var dfP = J && J.cariDef ? J.cariDef(d.kod) : null, psg = d.pesaing || (dfP && dfP.pesaing) || CONFIG.PESAING_TAMBAHAN;   // v14.60: pesaing takrif jawatan (dahulu tidak disalin semasa daftar)
    var bil = Math.max(4, kerusi + psg);      // v13.4: jawatan berkerusi banyak (AJK) ada lebih ramai pesaing supaya peluang menang kekal
    var aras = (CONFIG.ARAS_PESAING[String(peringkat).replace(/^sayap_/, '').replace(/^pau$/, 'pusat')] || 0) + (d.kesukaran || 0) * CONFIG.GANDA_KESUKARAN;
    var SWk = typeof globalThis !== 'undefined' ? globalThis.MyPolitikSarawak : null; if (SWk && SWk.ofsetJawatan) { aras += SWk.ofsetJawatan(p, d); }          // v9.0: imbangan blok Bumiputera/Pesaka (PBB)
    var calon = janaPesaing(p, d.kod, bil - 1, aras);
    var gR = typeof globalThis !== 'undefined' ? globalThis : null, OGn = gR && gR.MyPolitikOrganisasi, cs = OGn && OGn.calonStruktur && d.jenis !== 'perwakilan' ? OGn.calonStruktur(p, d.kod) : null;
    if (cs && calon.length) {                                                    // v13.20: calon = orang dalam Struktur; penyandang NPC sentiasa bertanding (+5)
      var iN = 0;
      calon.forEach(function (c, i) {
        if (i === 0 && cs.penyandang) { c.nama = cs.penyandang; c.penyandang = true; c.kekuatan = clamp(c.kekuatan + CONFIG.BONUS_PENYANDANG, 8, 99); return; }
        if (iN < cs.lain.length) { c.nama = cs.lain[iN++]; }
      });
    }
    var RVL = gR && gR.MyPolitikRival, bp = RVL && RVL.bonusPesaing ? RVL.bonusPesaing(p, peringkat, d.jenis) : null;      // v7.28: pencabar utama menguatkan calon lawan terkuat
    if (bp && calon.length) {
      var bukanP = calon.filter(function (c) { return !c.penyandang; }), kuat = bukanP[0] || calon[0], adaBp = calon.filter(function (c) { return c.nama === bp.nama; })[0];
      if (adaBp) { kuat = adaBp; } else { bukanP.forEach(function (c) { if (c.kekuatan > kuat.kekuatan) { kuat = c; } }); kuat.nama = bp.nama; }
      kuat.kekuatan = clamp(kuat.kekuatan + bp.bonus, 8, 99);
    }
    var cb = cabaranUntuk(p, d);                                                 // v8.0: pencabar jawatan (incumbent.js) bertanding menentang anda
    if (cb && calon.length) {
      var sasar = calon.filter(function (c) { return c.nama === cb.penentang.nama; })[0] || calon.filter(function (c) { return (!bp || c.nama !== bp.nama) && !c.penyandang; }).sort(function (a, b) { return b.kekuatan - a.kekuatan; })[0] || calon[0];
      sasar.kekuatan = clamp(sasar.kekuatan + (cb.tahap === 'kritikal' ? CONFIG.BONUS_PENCABAR.kritikal : CONFIG.BONUS_PENCABAR.amaran), 8, 99); sasar.nama = cb.penentang.nama; sasar.pencabar = true;
    }
    var KPb = gR && gR.MyPolitikKeluargaPolitik, sdr = KPb ? KPb.pencabar(p, d) : null; if (sdr && calon.length) {   // v16.59 (baris 193): adik-beradik mencabar
      var ksd = calon.filter(function (c) { return !c.penyandang && !c.pencabar; }).sort(function (a, b) { return b.kekuatan - a.kekuatan; })[0] || calon[0]; ksd.nama = sdr.nama; ksd.kekuatan = clamp(ksd.kekuatan + sdr.bonus, 8, 99); ksd.saudara = true;
    }
    var SKb = gR && gR.MyPolitikSokong, bSk = SKb && SKb.bonusSekutu ? SKb.bonusSekutu(p) : 0;
    var KLb = gR && gR.MyPolitikKeluarga; if (KLb && KLb.bonusPemilihan) { bSk += KLb.bonusPemilihan(p, peringkat); }
    var M2b = gR && gR.MyPolitikMesyuarat2; if (M2b && M2b.bonusPemilihan) { bSk += M2b.bonusPemilihan(p, peringkat); }   // v14.81: momentum usul tidak percaya berjaya   // v14.18: Anak Tokoh (dinasti)   // v14.8: sekutu daripada sokongan pertandingan lain
    if (d.jenis !== 'perwakilan' && tiadaTanding(p, d.kod)) { calon = []; }   // v17.49: menang tanpa bertanding
    calon.push({ nama: p.nama, pemain: true, kekuatan: kekuatanPemain(p, st, peringkat, d) + bSk });
    return { calon: calon, kerusi: kerusi, pemilih: pemilihParti(p, d, opts) || bilPemilih(p, peringkat, opts), kolej: kolejUntuk(p, peringkat, d.jenis) };
  }

  /** v8.0: cabaran aktif terhadap jawatan yang sedang dipertandingkan (null jika tiada). */
  function cabaranUntuk(p, d) {
    var c = p && p.cabaran && p.cabaran.status === 'aktif' ? p.cabaran : null;
    if (!c || !d || d.jenis === 'perwakilan') { return null; }
    return (c.kod ? c.kod === d.kod : c.jawatanDicabar === d.jawatan) ? c : null;
  }

  /** v14.60: label peluang (Selesa / Seimbang / Sukar). */
  function labelPeluang(pc) { var L = CONFIG.LABEL_PELUANG; for (var i = 0; i < L.length; i++) { if (pc >= L[i][0]) { return L[i][1]; } } return L[L.length - 1][1]; }
  /** Anggaran peluang menang dengan banyak larian simulasi (tiada kesan pada profil). */
  function anggarkanPeluang(kod, opts) {
    opts = opts || {};
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    var st = getKeadaanPemilihan(p), d = st.daftar[kod];
    if (!d) { return gagal('belum_daftar', 'Daftar bertanding dahulu.'); }
    var b = bina(p, st, d, opts), rng = opts.rng || Math.random, n = opts.ulangan || (b.kolej ? CONFIG.KOLEJ.ulangan : CONFIG.ANGGARAN_ULANGAN), bhg = [];   // v14.73: kolej Bahagian lebih berat, larian dikurangkan
    var menang = 0, jumlahKedudukan = 0, kump = 10, saiz = Math.max(1, Math.floor(n / kump)), mk = [], mKini = 0;   // v14.60: julat tinjauan antara kumpulan larian
    for (var i = 0; i < n; i++) {
      var h = undiBina(b, rng);
      var sendiri = h.jadual.filter(function (j) { return j.pemain; })[0]; if (b.kolej) { bhg.push(sendiri.bahagian); }
      if (sendiri.menang) { menang++; mKini++; }
      jumlahKedudukan += sendiri.kedudukan;
      if ((i + 1) % saiz === 0) { mk.push(100 * mKini / saiz); mKini = 0; }
    }
    var pM = Math.round(100 * menang / n), sdM = mk.length > 1 ? Math.sqrt(mk.reduce(function (a, x) { return a + (x - pM) * (x - pM); }, 0) / (mk.length - 1)) : 0;
    return {
      ok: true, kod: kod, jawatan: d.jawatan, kerusi: b.kerusi, jumlahCalon: b.calon.length,
      kekuatan: Math.round(b.calon[b.calon.length - 1].kekuatan),
      peluangMenang: pM, kedudukanPurata: Math.round(10 * jumlahKedudukan / n) / 10, ulangan: n,
      julat: [Math.max(0, Math.round(pM - sdM)), Math.min(100, Math.round(pM + sdM))], label: labelPeluang(pM), ayunan: CONFIG.AYUNAN,
      bahagian: b.kolej ? (function () { bhg.sort(function (x, y) { return x - y; }); return { bawah: bhg[Math.floor(bhg.length * 0.1)], atas: bhg[Math.min(bhg.length - 1, Math.floor(bhg.length * 0.9))], jumlah: b.kolej.b.length }; })() : undefined   // v14.73: julat Bahagian dimenangi (persentil 10-90)
    };
  }

  /* ------------------------------------------------------------------------
     5. AKTIVITI KEMPEN
     ------------------------------------------------------------------------ */
  /* etika.tahap: 'bersih' (membina Modal Sosial), 'kelabu' (risiko kecil), 'kotor' (laju tetapi berisiko disiplin).
     etika.risiko = peluang asas dilapor (%). etika.berat 1-3. Rujukan Tataetika Ahli UMNO 2025. */
  var KEMPEN = [
    {
      id: 'ziarah_kasih_kempen', nama: 'Ziarah Kasih',
      penerangan: 'Menziarahi ahli yang uzur dan keluarga yang ditimpa musibah, tanpa meminta undi. Membina Modal Sosial.',
      kesan: { myr: -100, ap: -1, ip: 4, kesetiaan: { akarUmbi: 6 } }, mata: 5, maksKali: 4,
      etika: { tahap: 'bersih', modal: 5 }
    },
    {
      id: 'khidmat_masyarakat', nama: 'Khidmat Masyarakat',
      penerangan: 'Gotong-royong, klinik bergerak dan kelas tuisyen percuma. Kerja ikhlas yang dikenang akar umbi.',
      kesan: { ap: -2, myr: -375, ip: 6, reputasi: 2, kesetiaan: { akarUmbi: 6, ajk: 2 } }, mata: 7, maksKali: 3,
      etika: { tahap: 'bersih', modal: 7 }
    },
    {
      id: 'jamuan_mesyuarat', nama: 'Jamuan Mesyuarat',
      penerangan: 'Menjamu ahli dan AJK selepas mesyuarat. Zon kelabu: jamuan bertujuan meraih undi boleh dianggap melanggar Perkara 5.6.',
      kesan: { myr: -1000, ap: -1, kesetiaan: { ajk: 8, akarUmbi: 6 } }, mata: 10, maksKali: 3,
      etika: { tahap: 'kelabu', modal: -2, risiko: 6, tambahRisiko: 4, berat: 1, perkara: 'Menganjurkan jamuan sambil berkempen (Tataetika Perkara 5.6)', fasal: 'Tataetika 5.6' }
    },
    {
      id: 'siri_jelajah', nama: 'Siri Jelajah',
      penerangan: 'Menjelajah lokaliti dan bertemu ahli dari rumah ke rumah.',
      kesan: { myr: -750, ap: -2, ip: 5, kesetiaan: { akarUmbi: 12 } }, mata: 10, maksKali: 3
    },
    {
      id: 'lobi_ketua_bahagian', nama: 'Lobi Ketua Bahagian',
      penerangan: 'Bertemu Ketua Bahagian dan perwakilan untuk meraih sokongan.',
      kesan: { myr: -850, ap: -1, kesetiaan: { perwakilan: 10 } }, mata: 8, maksKali: 2
    },
    {
      id: 'janji_jawatan', nama: 'Janji Jawatan & Projek',
      penerangan: 'Menjanjikan pangkat atau projek kepada perwakilan sebagai balasan undi. Cepat meraih sokongan, tetapi dilarang Tataetika.',
      kesan: { ap: -1, ip: 3, kesetiaan: { ajk: 10, perwakilan: 8 } }, mata: 20, maksKali: 2,
      etika: { tahap: 'kotor', modal: -6, risiko: 20, tambahRisiko: 18, berat: 2, perkara: 'Menjanjikan pangkat atau projek bagi mendapat undi (Tataetika Perkara 5.1.1)', fasal: 'Fasal 20.13' }
    },
    {
      id: 'serang_media', nama: 'Serang Lawan di Media Sosial',
      penerangan: 'Menyebar tuduhan dan hantaran memburukkan calon lawan. Melanggar Tataetika Perkara 5.3 dan menjejaskan reputasi parti.',
      kesan: { myr: -200, ap: -1, reputasi: -6, kesetiaan: { akarUmbi: 4 } }, mata: 16, maksKali: 3,
      etika: { tahap: 'kotor', modal: -6, risiko: 18, tambahRisiko: 15, berat: 2, perkara: 'Menyebar fitnah terhadap calon di media sosial (Tataetika Perkara 5.3)', fasal: 'Tataetika 5.3' }
    },
    {
      id: 'agih_wang_undi', nama: 'Agihan Wang Undi',
      penerangan: 'Memberi wang kepada perwakilan untuk mendapatkan undi. Kemenangan paling pantas, tetapi inilah politik wang yang dilarang Fasal 20.13 dan boleh membawa pemecatan.',
      kesan: { myr: -5000, ap: -1, kesetiaan: { perwakilan: 18, ajk: 8 } }, mata: 28, maksKali: 2,
      etika: { tahap: 'kotor', modal: -10, risiko: 30, tambahRisiko: 30, berat: 3, perkara: 'Memberi wang bagi mendapatkan undi (Tataetika Perkara 5.1.2, politik wang)', fasal: 'Fasal 20.13' }
    },
    {
      id: 'simulasi_pengundian', nama: 'Simulasi Pengundian',
      penerangan: 'Tinjauan undi percubaan untuk menganggar peluang anda. Tiada kesan pada keputusan sebenar.',
      kesan: { ap: -1 }, mata: 0, maksKali: null, perluKod: true
    },
    /* v16.31: mini game 3D (js/mini-game.js, js/mini-3d.js). Angka di sini ialah nilai purata jika dilangkau. */
    {
      id: 'pidato_calon', nama: 'Pidato Calon', mini: 'pidato', perluDaftar: true,
      penerangan: 'Berucap di hadapan perwakilan. Main sendiri untuk 6 hingga 16 mata kempen.',
      kesan: { ap: -2, ip: 3 }, mata: 11, maksKali: 1
    },
    {
      id: 'santuni_perwakilan', nama: 'Santuni Perwakilan', mini: 'baris',
      penerangan: 'Bersalam dan menjawab isu lima perwakilan. Main sendiri untuk sokongan 0 hingga 5.',
      kesan: { ap: -1, kesetiaan: { perwakilan: 3 } }, mata: 4, maksKali: 3
    }
  ];

  function cariKempen(id) {
    for (var i = 0; i < KEMPEN.length; i++) { if (KEMPEN[i].id === id) { return KEMPEN[i]; } }
    return null;
  }

  function semakKempen(def, p, st) {
    if (!p) { return { boleh: false, sebab: 'Tiada profil pemain.' }; }
    if (!adalahTahunPemilihan(p.tahun)) { return { boleh: false, sebab: 'Kempen ditutup. ' + tutupTahun(p) }; }
    var Et = etika();
    if (Et) { var hak = Et.semakHak(p, 'kempen'); if (!hak.boleh) { return { boleh: false, sebab: hak.sebab }; } }
    var kali = st.kempen.aktiviti[def.id] || 0;
    if (def.maksKali && kali >= def.maksKali) { return { boleh: false, sebab: 'Had ' + def.maksKali + ' kali bagi kitaran ini telah dicapai.' }; }
    if (def.perluDaftar && !Object.keys(st.daftar || {}).some(function (k) { return !(st.keputusan || {})[k]; })) { return { boleh: false, sebab: 'Daftar bertanding dahulu.' }; }   // v16.31
    if (p.ap + (def.kesan.ap || 0) < 0) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + Math.abs(def.kesan.ap) + ').' }; }
    if (def.kesan.myr < 0 && !S.cukupDana(p, -def.kesan.myr)) { return { boleh: false, sebab: S.ralatDana(p, -def.kesan.myr) }; }   // v8.0: kos selepas pengali kesukaran
    return { boleh: true, sebab: '' };
  }

  /** v13.5: takrif etika aktiviti selepas pelarasan Tempoh Pemilihan UMNO (Tataetika 5.5, 5.6). */
  function etikaDef(p, d) { var um = p ? umnoP(p, true) : null; return um ? um.M.etikaKempen(p, d.id, d.etika) : d.etika; }
  function senaraiKempen(profil) {
    var p = profil || S.loadPlayer(), st = p ? getKeadaanPemilihan(p) : null;
    return KEMPEN.map(function (d) {
      var s = semakKempen(d, p, st || { kempen: { aktiviti: {} } }), kp = S.kesanPapar(p, d.kesan);   // v8.0: kos dipaparkan ikut tahap kesukaran
      return {
        id: d.id, nama: d.nama, mini: d.mini || null, penerangan: d.penerangan, perluKod: !!d.perluKod,
        tahap: etikaDef(p, d) ? etikaDef(p, d).tahap : 'neutral', modalSosial: etikaDef(p, d) ? etikaDef(p, d).modal || 0 : 0,
        peluangLapor: etikaDef(p, d) && etikaDef(p, d).risiko && p && etika() ? Math.round(etika().peluangLapor(etika().getEtika(p), etikaDef(p, d))) : 0,
        kos: { ap: Math.abs(d.kesan.ap || 0), myr: Math.abs(kp.myr || 0) },
        ringkas: S.ringkasPerubahan({ ip: kp.ip || 0, myr: kp.myr || 0, ap: kp.ap || 0, reputasi: kp.reputasi || 0, kesetiaan: kp.kesetiaan || {} }) + (d.mata ? ', +' + d.mata + ' mata kempen' : ''),
        kali: st ? (st.kempen.aktiviti[d.id] || 0) : 0, maksKali: d.maksKali,
        boleh: s.boleh, sebab: s.sebab
      };
    });
  }

  /**
   * Jalankan aktiviti kempen. Hanya pada tahun pemilihan.
   * opts: { kod } untuk Simulasi Pengundian, { rng } untuk ujian.
   */
  function jalankanKempen(id, opts) {
    opts = opts || {};
    var def = cariKempen(id);
    if (!def) { return gagal('tidak_dikenali', 'Aktiviti tidak dikenali: ' + id); }
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain. Daftar dahulu di halaman utama.'); }
    var st = getKeadaanPemilihan(p), s = semakKempen(def, p, st);
    if (!s.boleh) { return gagal('tidak_boleh', s.sebab); }

    var anggaran = null;
    if (def.perluKod) {
      if (!opts.kod) { return gagal('perlu_kod', 'Pilih pertandingan untuk disimulasikan.'); }
      anggaran = anggarkanPeluang(opts.kod, opts);
      if (!anggaran.ok) { return anggaran; }
    }

    st.kempen.aktiviti[def.id] = (st.kempen.aktiviti[def.id] || 0) + 1;
    if (def.mini && opts.skor != null) {   // v16.31: hasil mini game menggantikan nilai purata
      var MG = modKhas('MyPolitikMini', 'mini-game.js'); def = salin(def);
      if (def.mini === 'pidato' && MG) { def.mata = MG.mataPidato(clamp(Number(opts.skor) || 3, 3, 9)); } else if (def.mini === 'baris') { def.kesan.kesetiaan.perwakilan = clamp(Math.round(Number(opts.skor) || 0), 0, 5); }
    }
    st.kempen.mata = clamp(st.kempen.mata + def.mata, 0, 100);
    var Et = etika(), ed = etikaDef(p, def), eo = Et && ed ? Et.selepasAktiviti(p, ed, opts) : null;
    var r = S.applyEffects(salin(def.kesan), {
      patch: eo ? { pemilihan: st, etika: eo.etika } : { pemilihan: st },
      log: { tindakan: def.id, nama: def.nama, peringkat: 'pemilihan' }
    });
    if (!r.ok) { return r; }

    var mesej = def.nama + ': ' + S.ringkasPerubahan(r.perubahan) + (def.mata ? ', +' + def.mata + ' mata kempen' : '') + '.' + (eo && eo.mesej ? ' ' + eo.mesej : '');
    if (anggaran) {
      mesej = 'Simulasi Pengundian untuk ' + anggaran.jawatan + ': ' + anggaran.label + ', peluang menang ' + anggaran.peluangMenang + '% (julat ' + anggaran.julat[0] + '-' + anggaran.julat[1] + '%, ' + anggaran.kerusi +
              ' kerusi, ' + anggaran.jumlahCalon + ' calon, kedudukan purata ' + anggaran.kedudukanPurata + ').';
    }
    return { ok: true, mesej: mesej, perubahan: r.perubahan, mataKempen: st.kempen.mata, anggaran: anggaran, profil: r.profil, dilapor: !!(eo && eo.dilapor) };
  }

  /* ------------------------------------------------------------------------
     6. HARI MENGUNDI
     ------------------------------------------------------------------------ */
  var SAYAP_JAWATAN = { pemuda: 'Ketua Pemuda Cawangan', puteri: 'Ketua Puteri Cawangan', wanita: 'Ketua Wanita Cawangan', putera: 'Ketua Putera Cawangan' };

  /**
   * Jalankan pengundian sebenar bagi satu pertandingan yang sudah didaftarkan.
   * opts: { rng, bilCawangan }
   * Pulangan: { ok, mesej, keputusan, perubahan, peristiwa:[], profil }
   */
  var KUNCI_PERWAKILAN = { perwakilan_cawangan: 'cawangan', perwakilan_bahagian: 'bahagian', perwakilan_sayap_cawangan: 'sayapCawangan', perwakilan_sayap_g10: 'g10', perwakilan_sayap_g2: 'g2', perwakilan_dewan_muktamar: 'dewanMuktamar' };

  /** v13.57: peluang dilantik sebagai AJK lantikan selepas kalah tipis. ANDAIAN: 50% + sokongan Ketua Cawangan (Cawangan/Kawasan) atau Restu Majlis Syura (Pusat), 20-80%. */
  function peluangLantikan(p, d) {
    var b = 0;
    if (d.peringkat === 'pusat') { var PA = p.parti === 'PAS' ? modKhas('MyPolitikPAS', 'pas.js') : null; b = PA && PA.restu ? (PA.restu(p) - 50) / 100 : 0; }
    else { b = ((p.kesetiaan && Number(p.kesetiaan.ketuaCawangan)) || 50) / 100 - 0.5; }
    return clamp(0.5 + b, 0.2, 0.8);
  }
  /** v13.59: pengundi ikut perlembagaan parti (js/struktur.js): 'ahli' = semua anggota Cabang (PKR Fasal 37.4), 'cawangan' = ahli JPKP (DAP Fasal XIX.1), nombor = jawatankuasa (Amanah 17.3, 17.4). */
  function pemilihParti(p, d, opts) {
    var St = d && d.jenis !== 'perwakilan' ? modKhas('MyPolitikStruktur', 'struktur.js') : null, x = St && St.pemilih ? St.pemilih(p, d) : null;
    if (!x) { return null; }
    if (x === 'ahli') { return Math.max(100, ahliBahagian(p, opts)); }
    if (x === 'cawangan') { return ((opts && opts.bilCawangan) || CONFIG.ANGGARAN_CAWANGAN_PER_BAHAGIAN) + 4; }
    return Number(x) || null;
  }
  function lantikanBerlaku(p, d, kedudukan, kerusi, rng) {
    var StL = modKhas('MyPolitikStruktur', 'struktur.js'), n = StL ? StL.lantikan(p, d) : 0;
    return !!(n && kedudukan > kerusi && kedudukan <= kerusi + n && (rng || Math.random)() < peluangLantikan(p, d));
  }
  function pelantik(d) { return d.peringkat === 'pusat' ? 'Presiden' : d.peringkat === 'bahagian' ? 'Ketua Bahagian' : 'Ketua Cawangan'; }
  function jalankanPemilihan(kod, opts) {
    opts = opts || {};
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    var st = getKeadaanPemilihan(p), d = st.daftar[kod];
    if (!d) { return gagal('belum_daftar', 'Anda belum mendaftar bertanding untuk kod ' + kod + '.'); }
    if (st.keputusan[kod]) { return gagal('sudah_selesai', 'Pertandingan ' + d.jawatan + ' sudah selesai.'); }
    var Et = etika();
    if (Et) { var hak = Et.semakHak(p, d.jenis === 'jawatan' ? 'jawatan' : 'perwakilan'); if (!hak.boleh) { return gagal('hak_dicabut', hak.sebab); } }
    var win = tetingkapPeringkat(p, d.peringkat);
    if (win && win.status !== 'dibuka') {
      return gagal('luar_musim', 'Pengundian ' + d.jawatan + ' hanya dijalankan pada ' + win.label.replace('Bulan', 'bulan') + ' (' + win.nama + '). ' +
        (win.status === 'belum_tiba' ? 'Sekarang bulan ' + (modKhas('MyPolitikCalendar', 'calendar.js') && modKhas('MyPolitikCalendar', 'calendar.js').bulanTeks ? modKhas('MyPolitikCalendar', 'calendar.js').bulanTeks(p.bulan) : p.bulan) + ', teruskan ke bulan seterusnya.' : 'Musim ini sudah tamat.'));
    }

    var rng = opts.rng || Math.random, b = bina(p, st, d, opts), h = undiBina(b, rng);   // v14.73: UMNO pusat ikut kolej Bahagian
    tambahUndiPemain(h.jadual, b.kerusi, pilihanKertas(st, kod));                    // v14.27: undi anda dalam kertas undi mesyuarat
    var sendiri = h.jadual.filter(function (j) { return j.pemain; })[0], menang = sendiri.menang;
    var jenis = d.jenis === 'perwakilan' ? 'perwakilan' : 'jawatan';
    var dilantik = jenis === 'jawatan' && !menang && lantikanBerlaku(p, d, sendiri.kedudukan, b.kerusi, rng);   // v13.57: AJK lantikan 1/3 (PAS Fasal 38(5), 41(5), 44(4))
    if (dilantik) { menang = true; sendiri.menang = true; }
    var kumpulanKod = function (k) { var df = J.cariDef(k); return df ? df.kumpulan || 'utama' : 'utama'; };
    if (jenis === 'jawatan') {                                                  // v6.8: satu jawatan setiap peringkat dalam satu pemilihan
      var sudahMenang = Object.keys(st.keputusan).filter(function (k) { return k !== kod && st.daftar[k] && st.daftar[k].jenis !== 'perwakilan' && st.daftar[k].peringkat === d.peringkat && kumpulanKod(k) === kumpulanKod(kod) && st.keputusan[k] && st.keputusan[k].menang; })[0];
      if (sudahMenang) { return gagal('satu_setahun', 'Anda sudah memenangi ' + st.daftar[sudahMenang].jawatan + ' pada peringkat ' + d.peringkat + ' tahun ini. Hanya satu jawatan bagi setiap peringkat dalam satu pemilihan.'); }
    }
    if (jenis === 'jawatan' && !adalahTahunPemilihan(p.tahun)) { return gagal('tutup', 'Pemilihan jawatan hanya berlaku pada tahun pemilihan. ' + tutupTahun(p)); }

    var keputusan = {
      kod: kod, jawatan: d.jawatan, peringkat: d.peringkat, kerusi: b.kerusi, pemilih: b.pemilih, hadir: h.hadir,
      menang: menang, kedudukan: sendiri.kedudukan, undi: sendiri.undi, bahagian: h.kolej ? sendiri.bahagian : undefined, kolej: h.kolej || undefined, jumlahCalon: b.calon.length, dilantik: dilantik || undefined, pemenang: h.jadual.filter(function (j) { return j.menang; }).map(function (j) { return j.nama; }),
      jadual: h.jadual.filter(function (j, i) { return i < 10 || j.pemain; }), tahun: p.tahun, tarikh: new Date().toISOString()
    };
    st.keputusan[kod] = keputusan;

    var patch = { pemilihan: st }, peristiwa = [];
    var OGk = typeof globalThis !== 'undefined' ? globalThis.MyPolitikOrganisasi : null;          // v13.20: pemenang dikemas kini dalam Struktur
    if (OGk && OGk.kemasKeputusan && d.jenis !== 'perwakilan') { var npcB = OGk.kemasKeputusan(p, kod, h.jadual); if (npcB) { if (menang && OGk.slotDariKod(kod) && OGk.slotDariKod(kod).slot === 'ketua' && !OGk.slotDariKod(kod).sayap) { npcB.lantikan = { peringkat: OGk.slotDariKod(kod).peringkat, tahun: p.tahun, bulan: p.bulan, keputusan: {} }; } patch.npc = npcB; } }
    if (jenis === 'perwakilan') {
      var aras = KUNCI_PERWAKILAN[kod] || 'bahagian', pw = salin(p.perwakilan || { cawangan: 0, bahagian: 0 });
      pw[aras] = menang ? p.tahun : 0;
      var StT = modKhas('MyPolitikStruktur', 'struktur.js'); if (kod === 'perwakilan_cawangan' && StT && StT.mesyuarat && StT.mesyuarat(p, 'wakilTerusPA')) { pw.bahagian = menang ? p.tahun : (pw.bahagian === p.tahun ? pw.bahagian : 0); }   // v13.62: DAP Fasal VIII.3: wakil Cawangan terus ke Kongres
      patch.perwakilan = pw;
      if (menang) { peristiwa.push({ jenis: 'perwakilan_terpilih', mesej: 'Anda terpilih sebagai ' + d.jawatan + '. Mandat sah untuk tahun ' + p.tahun + ' sahaja.' }); }
    } else {
      var def = J.cariDef(kod), pegangSebelum = J.pegang(p, kod);
      if (def) { var pt = J.terapkan(p, def, menang); Object.keys(pt).forEach(function (k) { patch[k] = pt[k]; }); }
      var StH = modKhas('MyPolitikStruktur', 'struktur.js'); if (menang && kod === 'presiden' && StH && StH.mesyuarat && StH.mesyuarat(p, 'hadPenggalPresiden')) { patch.penggalPresiden = (Number(p.penggalPresiden) || 0) + 1; }   // v13.63: kiraan penggal Presiden (SUPP)
      var tidakDipegang = menang && def && !Object.keys(pt || {}).length && !pegangSebelum ? J.jawatanSamaPeringkat(p, def) : null;   // v13.39: menang tetapi jawatan lebih tinggi di peringkat sama dikekalkan
      if (tidakDipegang) { peristiwa.push({ jenis: 'jawatan_baharu', mesej: 'Anda menang ' + d.jawatan + ', tetapi kekal sebagai ' + tidakDipegang.jawatan + ' kerana hanya satu jawatan bagi setiap peringkat. Jawatan ' + tidakDipegang.jawatan + ' tetap melayakkan anda bertanding di peringkat lebih tinggi.' }); }
      else if (dilantik) { peristiwa.push({ jenis: 'jawatan_baharu', mesej: 'Anda tidak menang undian (kedudukan ' + sendiri.kedudukan + '), tetapi dilantik sebagai ' + d.jawatan + ' dalam kuota lantikan 1/3 oleh ' + pelantik(d) + '.' }); }
      else if (menang) { peristiwa.push({ jenis: 'jawatan_baharu', mesej: 'Tahniah. ' + (pegangSebelum ? 'Anda kekal sebagai ' : 'Anda dipilih sebagai ') + d.jawatan + '.' }); }
      else if (pegangSebelum) { peristiwa.push({ jenis: 'jawatan_hilang', mesej: 'Anda kalah mempertahankan ' + d.jawatan + ' dan kehilangan jawatan itu.' }); }
      var cb = cabaranUntuk(p, d);                                               // v8.0: keputusan pemilihan menamatkan cabaran jawatan
      if (cb) {
        patch.cabaran = Object.assign({}, cb, { status: menang ? 'ditangkis' : 'diterima', tamat: new Date().toISOString() });
        patch.amaranAktif = false;
        peristiwa.push({ jenis: 'cabaran_selesai', mesej: menang ? 'Cabaran ' + cb.penentang.nama + ' ditangkis. Ahli memilih anda untuk kekal sebagai ' + d.jawatan + '.'
          : cb.penentang.nama + ' berjaya merampas jawatan ' + d.jawatan + ' daripada anda.' });
      }
    }

    var ip = jenis === 'jawatan' ? (menang ? CONFIG.MENANG_IP_PERINGKAT[d.peringkat] : CONFIG.KALAH_IP_PERINGKAT[d.peringkat])
                                 : (menang ? CONFIG.MENANG_IP.perwakilan : CONFIG.KALAH_IP.perwakilan);
    var r = S.applyEffects({ ip: ip }, {
      kiraTindakan: false, patch: patch,
      log: { tindakan: 'pemilihan_' + kod, nama: (menang ? 'Menang ' : 'Kalah ') + d.jawatan, peringkat: 'pemilihan' }
    });
    if (!r.ok) { return r; }

    var mesej = (dilantik ? 'Dilantik' : menang ? 'Menang' : 'Kalah') + ' ' + d.jawatan + ': kedudukan ' + sendiri.kedudukan + ' daripada ' + b.calon.length +
                ' calon (' + sendiri.undi + ' undi, ' + b.kerusi + ' kerusi). ' + S.ringkasPerubahan(r.perubahan) + '.';
    return { ok: true, mesej: mesej, keputusan: keputusan, perubahan: r.perubahan, peristiwa: peristiwa, profil: r.profil };
  }

  /**
   * Selesaikan semua pertandingan berdaftar pada satu peringkat ('cawangan' | 'bahagian').
   * Dipanggil oleh meeting.js apabila mesyuarat ditutup. Pulang senarai hasil.
   */
  /* ---- v14.27: Kertas undi dalam mesyuarat (satu halaman bagi setiap jawatan; pemain mengundi sama ada bertanding atau tidak) ---- */
  function kunciKertas(mk) { return mk === 'pau' ? 'pusat' : mk; }
  /** Peringkat pemilihan yang turut diundi dalam mesyuarat ini (UMNO: Pusat di Bahagian; PAS: gabungan mesyuarat). */
  function sertaPeringkat(p, pk) {
    var serta = umnoP(p, true) ? ({ bahagian: 'pusat', sayap_bahagian: 'sayap_pau' })[pk] : null;
    var StG = modKhas('MyPolitikStruktur', 'struktur.js'), gm = StG && StG.mesyuarat ? StG.mesyuarat(p, 'gabungMesyuarat') : null; if (!serta && gm && gm[pk]) { serta = gm[pk]; }
    return serta || null;
  }
  /** Halaman kertas undi bagi mesyuarat mk: [{ kod, jawatan, peringkat, kerusi, didaftar, calon:[{nama, pemain, penyandang, pencabar, kekuatan}] }]. Kosong jika bukan tahun pemilihan. */
  function kertasUndi(mk, profil) {
    var p = profil || S.loadPlayer(); if (!p) { return []; }
    var buka = adalahTahunPemilihan(p.tahun), pk = kunciKertas(mk), serta = sertaPeringkat(p, pk), st = getKeadaanPemilihan(p), simpan = st.kertas && st.kertas[pk];
    if (['cawangan', 'sayap_cawangan', 'bahagian', 'sayap_bahagian', 'pusat', 'sayap_pau'].some(function (k) { return k !== pk && sertaPeringkat(p, k) === pk; })) { return []; }   // diundi dalam mesyuarat lain (UMNO: Pusat di Bahagian)
    if (simpan && simpan.halaman) { return salin(simpan.halaman); }
    var StK = modKhas('MyPolitikStruktur', 'struktur.js'), mzK = function (k) { return StK && StK.mesyuarat ? StK.mesyuarat(p, k) : null; };
    var ent = senaraiPertandingan(p).filter(function (e) {
      var df = J.cariDef(e.kod);
      if (e.jenis === 'perwakilan') {                                              // v14.28: pemilihan perwakilan (setiap tahun): Perwakilan Cawangan, wakil sayap, G10, G2
        if ((e.kod === 'perwakilan_cawangan' && mzK('tanpaWakilCawangan')) || (e.kod === 'perwakilan_sayap_cawangan' && mzK('wakilSayapDilantik'))) { return false; }   // tiada undian dalam parti ini
        return e.peringkat === pk && (e.kerusi || 0) > 0;
      }
      return buka && e.jenis === 'jawatan' && !tiadaTanding(p, e.kod) && (e.peringkat === pk || (serta && e.peringkat === serta)) && !(df && (df.dilantik || df.kumpulan === 'dilantik'));
    });
    ent.sort(function (a, b) { return (a.peringkat === pk ? 0 : 1) - (b.peringkat === pk ? 0 : 1) || (a.jenis === 'perwakilan' ? 1 : 0) - (b.jenis === 'perwakilan' ? 1 : 0) || (b.pangkat || 0) - (a.pangkat || 0); });
    var guna = {}, tetap = {};
    ent.forEach(function (e) { var d = st.daftar[e.kod]; if (d && !st.keputusan[e.kod]) { tetap[e.kod] = bina(p, st, d).calon; tetap[e.kod].forEach(function (c) { guna[c.nama] = 1; }); } });   // calon pertandingan anda = calon sebenar pengiraan
    var halaman = [];
    ent.forEach(function (e) {
      var calon = tetap[e.kod];
      if (!calon) {
        var d0 = { kod: e.kod, jenis: e.jenis, jawatan: e.jawatan, peringkat: e.peringkat, kerusi: e.kerusi, kesukaran: e.kesukaran || 0 };
        calon = bina(p, st, d0).calon.filter(function (c) { return !c.pemain; });
        var ganti = janaPesaing(p, e.kod + '|kertas', calon.length + 8, 0), gi = 0;      // satu calon bagi setiap peringkat: nama berulang diganti
        calon.forEach(function (c) { while (guna[c.nama] && gi < ganti.length) { c.nama = ganti[gi++].nama; c.penyandang = false; c.pencabar = false; } guna[c.nama] = 1; });
      }
      halaman.push({ kod: e.kod, jenis: e.jenis, jawatan: e.jawatan, peringkat: e.peringkat, kerusi: e.kerusi, didaftar: !!tetap[e.kod],
        calon: calon.map(function (c) { return { nama: c.nama, pemain: !!c.pemain, penyandang: !!c.penyandang, pencabar: !!c.pencabar, kekuatan: Math.round(c.kekuatan) }; }) });
    });
    return halaman;
  }
  /** Rekod kertas undi yang sudah dihantar bagi mesyuarat mk, atau null. */
  function kertasDihantar(mk, profil) { var p = profil || S.loadPlayer(); if (!p) { return null; } var st = getKeadaanPemilihan(p), k = st.kertas && st.kertas[kunciKertas(mk)]; return k && k.hantar ? k : null; }
  /** Hantar kertas undi. undi = { kod: [nama, ...] } (senarai kosong = berkecuali). */
  function hantarUndi(mk, undi) {
    var p = S.loadPlayer(); if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    var hal = kertasUndi(mk, p); if (!hal.length) { return gagal('tiada_kertas', 'Tiada pengundian jawatan dalam mesyuarat ini.'); }
    var st = getKeadaanPemilihan(p), pk = kunciKertas(mk); st.kertas = st.kertas || {};
    if (st.kertas[pk] && st.kertas[pk].hantar) { return gagal('sudah_hantar', 'Kertas undi anda sudah dimasukkan.'); }
    var bersih = {}, n = 0;
    hal.forEach(function (h) {
      var nama = h.calon.map(function (c) { return c.nama; }), pilih = ((undi || {})[h.kod] || []).filter(function (x, i, a) { return nama.indexOf(x) >= 0 && a.indexOf(x) === i; }).slice(0, h.kerusi);
      bersih[h.kod] = pilih; if (pilih.length) { n++; }
    });
    st.kertas[pk] = { hantar: true, tahun: p.tahun, undi: bersih, halaman: hal };
    var r = S.applyEffects({}, { kiraTindakan: false, patch: { pemilihan: st }, log: { tindakan: 'kertas_undi', nama: 'Masukkan kertas undi (' + n + ' jawatan)', peringkat: 'pemilihan' } });
    return r.ok ? { ok: true, mesej: 'Undi anda dimasukkan: ' + n + ' daripada ' + hal.length + ' jawatan.', profil: r.profil } : r;
  }
  /** Pilihan pemain dalam kertas undi bagi kod (atau null jika tiada kertas). */
  function pilihanKertas(st, kod) {
    var k = st && st.kertas, r = null; if (!k) { return null; }
    Object.keys(k).forEach(function (pk) { if (!r && k[pk] && k[pk].hantar && k[pk].undi && k[pk].undi[kod]) { r = k[pk].undi[kod]; } });
    return r;
  }
  /** Tambah satu undi pemain kepada calon pilihannya, kemudian susun semula kedudukan. */
  function tambahUndiPemain(jadual, kerusi, pilihan) {
    if (!pilihan || !pilihan.length) { return; }
    jadual.forEach(function (j) { if (pilihan.indexOf(j.nama) >= 0) { j.undi += 1; j.undiAnda = true; } });
    jadual.sort(susunKolej);   // v14.73: kolej: Bahagian dahulu (undi anda hanya menambah undi perwakilan)
    jadual.forEach(function (j, i) { j.kedudukan = i + 1; j.menang = i < kerusi; });
  }
  /**
   * Selepas pertandingan pemain diundi: kira jawatan lain dalam kertas undi (calon NPC), kemas kini Struktur, dan pulang ringkasan
   * [{ jawatan, kerusi, pilihan:[nama], pemenang:[nama], anda: bool }]. null jika kertas undi tidak dihantar.
   */
  function jalankanKertas(mk, opts) {
    opts = opts || {};
    var p = S.loadPlayer(); if (!p) { return null; }
    var st = getKeadaanPemilihan(p), pk = kunciKertas(mk), k = st.kertas && st.kertas[pk];
    if (!k || !k.hantar || k.dikira) { return k && k.dikira ? k.hasil || null : null; }
    var gR = typeof globalThis !== 'undefined' ? globalThis : null, OGn = gR && gR.MyPolitikOrganisasi, npc = null, hasil = [];
    k.halaman.forEach(function (h) {
      var pilihan = k.undi[h.kod] || [], jd;
      if (h.didaftar) {
        var kp = st.keputusan[h.kod]; if (!kp) { return; }
        jd = kp.jadual || [];
      } else {
        var rng = opts.rng || S.rngBerbenih(p.id + '|' + p.tahun + '|' + h.kod + '|kertas'), d = { kod: h.kod, jenis: h.jenis || 'jawatan', peringkat: h.peringkat, kerusi: h.kerusi };
        var kj = kolejUntuk(p, h.peringkat, d.jenis), u = kj ? undiKolej(h.calon, h.kerusi, kj, rng) : undi(h.calon, h.kerusi, pemilihParti(p, d) || bilPemilih(p, h.peringkat), rng); jd = u.jadual;   // v14.73
        tambahUndiPemain(jd, h.kerusi, pilihan);
        if (OGn && OGn.kemasKeputusan) { var pp = npc ? Object.assign({}, p, { npc: npc }) : p, b = OGn.kemasKeputusan(pp, h.kod, jd); if (b) { npc = b; } }
      }
      hasil.push({ kod: h.kod, jawatan: h.jawatan, kerusi: h.kerusi, pilihan: pilihan, pemenang: h.didaftar && st.keputusan[h.kod].pemenang ? st.keputusan[h.kod].pemenang : jd.filter(function (j) { return j.menang; }).map(function (j) { return j.nama; }), anda: !!h.didaftar });
    });
    k.dikira = true; k.hasil = hasil;
    var patch = { pemilihan: st }; if (npc) { patch.npc = npc; }
    var PCk = gR && gR.MyPolitikPrestasiCalon, psk = PCk ? PCk.rekodKertas(p, hasil) : null; if (psk) { patch.pasukanParti = psk; }   // v16.79 (baris 311)
    var r = S.applyEffects({}, { kiraTindakan: false, patch: patch });
    return r.ok ? hasil : null;
  }

  function jalankanPemilihanPeringkat(peringkat, opts) {
    var p = S.loadPlayer();
    if (!p) { return []; }
    if (peringkat === 'pau') { peringkat = 'pusat'; }
    if (peringkat === 'bahagian' && adalahTahunPemilihan(p.tahun)) {          // v6.6: blok sayap mengalih undi dalam pemilihan Ketua Bahagian (NPC)
      var bm = blokMod(); if (bm && bm.selesaikanPerlumbaan) { bm.selesaikanPerlumbaan(opts); p = S.loadPlayer(); }
    }
    var st = getKeadaanPemilihan(p);
    var kod = Object.keys(st.daftar).filter(function (k) { return !st.keputusan[k] && st.daftar[k].peringkat === peringkat; });
    var pg = function (k) { var df = J.cariDef(k); return df ? df.pangkat || 0 : 0; };
    var serta = umnoP(p, true) ? ({ bahagian: 'pusat', sayap_bahagian: 'sayap_pau' })[peringkat] : null;      // v13.5: undi jawatan Pusat dalam Mesyuarat Perwakilan Bahagian
    var StG = modKhas('MyPolitikStruktur', 'struktur.js'), gm = StG && StG.mesyuarat ? StG.mesyuarat(p, 'gabungMesyuarat') : null; if (!serta && gm && gm[peringkat]) { serta = gm[peringkat]; }   // v13.61: PAS: Ketua JK Pemuda / Muslimat Cawangan dipilih dalam Mesyuarat Agung Cawangan (Fasal 44(2))
    if (serta) { kod = kod.concat(Object.keys(st.daftar).filter(function (k) { return !st.keputusan[k] && st.daftar[k].peringkat === serta; })); }
    kod.sort(function (a, b) { var ja = st.daftar[a].jenis === 'perwakilan' ? 0 : 1, jb = st.daftar[b].jenis === 'perwakilan' ? 0 : 1; var ga = (J.cariDef(a) || {}).kumpulan === 'sayap' ? 1 : 0, gb = (J.cariDef(b) || {}).kumpulan === 'sayap' ? 1 : 0; return ja - jb || ga - gb || pg(b) - pg(a); });   // perwakilan dahulu, jawatan utama sebelum sayap, kemudian pangkat tertinggi dahulu (v6.8)
    var hasil = kod.map(function (k) { return jalankanPemilihan(k, opts); });
    if (peringkat === 'cawangan' && StG && StG.mesyuarat && StG.mesyuarat(p, 'wakilSayapDilantik')) { var lt = lantikWakilSayap(opts); if (lt) { hasil.push(lt); } }   // v13.61: PAS Fasal 32(4)
    return hasil;
  }
  /** v13.61: PAS: Ketua Pemuda / Muslimat Cawangan melantik sehingga 5 wakil ke Mesyuarat Agung Dewan Kawasan (Fasal 32(4)). ANDAIAN peluang = (sokongan AJK + akar umbi) / 200, 20-90%. */
  function lantikWakilSayap(opts) {
    var p = S.loadPlayer(), sy = p && J.sayapPemain(p); if (!sy) { return null; }
    var pw = salin(p.perwakilan || { cawangan: 0, bahagian: 0 }); if (pw.sayapCawangan === p.tahun || J.pegang(p, 'sayap_cawangan_' + sy) || J.exOfficio(p, 'bahagian').sah) { return null; }
    var k = p.kesetiaan || {}, peluang = clamp(((Number(k.ajk) || 40) + (Number(k.akarUmbi) || 40)) / 200, 0.2, 0.9), dapat = ((opts && opts.rng) || Math.random)() < peluang, NS = J.NAMA_SAYAP[sy];
    var d = { kod: 'perwakilan_sayap_cawangan', jawatan: 'Wakil ' + NS + ' Cawangan ke Mesyuarat Perwakilan ' + NS + ' Bahagian' };
    if (dapat) { pw.sayapCawangan = p.tahun; S.applyEffects({}, { kiraTindakan: false, patch: { perwakilan: pw }, log: { tindakan: 'lantik_wakil_sayap', nama: 'Dilantik ' + d.jawatan, peringkat: 'pemilihan' } }); }
    return { ok: true, mesej: (dapat ? 'Ketua ' + NS + ' Cawangan melantik anda sebagai wakil ke Mesyuarat Perwakilan ' + NS + ' Bahagian.' : 'Ketua ' + NS + ' Cawangan tidak melantik anda sebagai wakil ke Mesyuarat Perwakilan ' + NS + ' Bahagian tahun ini.'),
      keputusan: { kod: d.kod, jawatan: d.jawatan, menang: dapat, dilantik: dapat, kedudukan: null, jumlahCalon: null, kerusi: 5, undi: null }, perubahan: { ip: 0 }, peristiwa: [] };
  }

  /* ------------------------------------------------------------------------
     7. STATUS MODUL DAN TAHUN BAHARU
     ------------------------------------------------------------------------ */
  function getStatusModul(profil) {
    var p = profil || S.loadPlayer();
    if (!p) { return null; }
    var st = getKeadaanPemilihan(p);
    return {
      tahun: p.tahun, kitaran: getKitaran(p.tahun), fokus: getFokusTahun(p.tahun),
      pertandingan: senaraiPertandingan(p), kempen: senaraiKempen(p),
      mataKempen: st.kempen.mata, perwakilan: st.perwakilan
    };
  }

  /**
   * Tamat tahun dan mulakan tahun seterusnya. AP dipulihkan kepada nilai permulaan
   * (opts.pulihAP = false untuk melangkaunya). Kitaran baharu mengosongkan keadaan pemilihan.
   */
  function majuTahun(opts) {
    opts = opts || {};
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    var lama = p.tahun, baru = lama + 1;
    var st = getKitaran(baru).kitaran === getKitaran(lama).kitaran ? getKeadaanPemilihan(p) : keadaanBaharu(baru);
    var kesan = opts.pulihAP === false ? {} : { ap: S.DEFAULTS.ap - p.ap };
    var r = S.applyEffects(kesan, {
      kiraTindakan: false, patch: { tahun: baru, bulan: 1, pemilihan: st },
      log: { tindakan: 'tahun_baharu', nama: 'Tahun ' + baru + ' bermula', peringkat: 'tahun' }
    });
    if (!r.ok) { return r; }
    var fokus = getFokusTahun(baru), peristiwa = [], mcT = mcaP();
    // v14.5 (maklum balas baris 54): DAP: Kongres akan ditangguh bulan ini, jangan umum "tahun pemilihan" (jawatan kekal)
    if (fokus.fasa === 'pemilihan' && mcT && mcT.M.akanTangguh && mcT.M.akanTangguh(mcT.p, baru)) {
      peristiwa.push({ jenis: 'tahun_pentadbiran', mesej: 'Tahun ' + baru + ' sepatutnya tahun Kongres, tetapi PRU dijangka dalam 24 bulan: pemilihan ditangguh dan jawatan semasa kekal.' });
    } else if (p.parti === 'MUDA') {                                             // v16.16
      peristiwa.push(fokus.fasa === 'pemilihan' ? { jenis: 'pemilihan_dibuka', mesej: 'Tahun ' + baru + ' ialah tahun pemilihan MUDA. Bahagian memilih jawatan pada bulan 5, perwakilan memilih 25 ahli JKEP pada bulan 7, kemudian JKEP memilih Presiden.' }
        : { jenis: 'tahun_pentadbiran', mesej: 'Tahun ' + baru + ' ialah tahun pentadbiran. Pemilihan MUDA seterusnya pada ' + tahunPemilihanSeterusnya(baru) + '.' });
    } else if (p.parti === 'BERSAMA') {                                          // v16.15
      peristiwa.push(fokus.fasa === 'pemilihan' ? { jenis: 'pemilihan_dibuka', mesej: 'Tahun ' + baru + ' ialah tahun undi digital BERSAMA. Semua ahli memilih Majlis Pimpinan dan Presiden pada bulan 7.' }
        : { jenis: 'tahun_pentadbiran', mesej: 'Tahun ' + baru + ' ialah tahun pentadbiran. Undi digital BERSAMA seterusnya pada ' + tahunPemilihanSeterusnya(baru) + '. Teruskan kumpul Mata Kancil.' });
    } else peristiwa.push(fokus.fasa === 'pemilihan'
      ? { jenis: 'pemilihan_dibuka', mesej: 'Tahun ' + baru + ' ialah tahun pemilihan. Pertandingan jawatan (Cawangan, Bahagian, Pusat), pemilihan perwakilan dan kempen dibuka. Mandat perwakilan tahun lalu sudah luput.' }
      : { jenis: 'tahun_pentadbiran', mesej: 'Tahun ' + baru + ' ialah tahun pentadbiran. Pertandingan jawatan ditutup (pemilihan seterusnya ' + tahunPemilihanSeterusnya(baru) + '), tetapi mandat perwakilan tahun lalu sudah luput: bertanding semula di Cawangan.' });
    return { ok: true, tahunLama: lama, tahunBaru: baru, fasa: fokus.fasa, mesej: peristiwa[0].mesej, peristiwa: peristiwa, perubahan: r.perubahan, profil: r.profil };
  }

  return {
    CONFIG: CONFIG,
    KEMPEN: KEMPEN,
    adalahTahunPemilihan: adalahTahunPemilihan,
    tahunPemilihanSeterusnya: tahunPemilihanSeterusnya,
    tahunPemilihanLepas: tahunPemilihanLepas,
    getKitaran: getKitaran,
    getFokusTahun: getFokusTahun,
    getKeadaanPemilihan: getKeadaanPemilihan,
    getStatusModul: getStatusModul,
    senaraiPertandingan: senaraiPertandingan,
    kuotaCawangan: kuotaCawangan, kuotaBahagian: kuotaBahagian, kuotaSayapCawangan: kuotaSayapCawangan, ahliSayap: ahliSayap,
    daftarBertanding: daftarBertanding, ahliBahagian: ahliBahagian, bilPemilih: bilPemilih, kerusiParti: kerusiParti, lantikanBerlaku: lantikanBerlaku, peluangLantikan: peluangLantikan, pemilihParti: pemilihParti,
    tarikBalik: tarikBalik,
    senaraiKempen: senaraiKempen,
    jalankanKempen: jalankanKempen,
    undi: undi, undiKolej: undiKolej, labelPeluang: labelPeluang, anggarkanPeluang: anggarkanPeluang,
    jalankanPemilihan: jalankanPemilihan,
    jalankanPemilihanPeringkat: jalankanPemilihanPeringkat,
    kertasUndi: kertasUndi, kertasDihantar: kertasDihantar, hantarUndi: hantarUndi, jalankanKertas: jalankanKertas,
    J: J,
    majuTahun: majuTahun
  };
});
/* js/rival.js */
;/* ==========================================================================
   Nusa Politik — js/rival.js   (v7.28)  Tahap Kesukaran & AI Pencabar Dinamik
     p.settings.difficultyLevel : 'EASY' | 'NORMAL' | 'HARDCORE'   (dipilih semasa daftar, DIKUNCI selepas itu)
     p.rival = { siri, tahunReset, senaraiPencabar:{ cawangan|sayap|bahagian: { nama, kuasa, tren, serang } }, amaran:[] }
   tick()           dipanggil oleh Calendar.majuBulan pada akhir setiap bulan (nextMonthTick)
   bonusPesaing()   dipanggil oleh election.bina: pencabar menguatkan calon lawan sebenar
   htmlKad(p)       kad "Pencabar Utama" (tab Pemilihan)
   v14.50 (audit AI lawan, mockup dipersetujui): pencabar ikut jawatan tertinggi pemain (Cawangan / Bahagian / Pusat baharu, + Sayap; maks 2),
     kekal sepenggal (diganti hanya selepas tahun pemilihan), personaliti (Penyusun / Populis / Pemfitnah) dengan serangan berbeza
     (Biasa 12%, Hardcore 35%), dan tindakan pemain sekali sebulan setiap pencabar: Rangkul, Dedah rekod, Lawan di lapangan.
   Andaian: kuasa pencabar 0-100; peratus "Anda" = kekuatan anda / (kekuatan anda + kuasa pencabar). Tiada pencabar PRU
   berasingan (PRU tidak boleh maju bulan semasa kempen); keputusan PRU kekal mengikut model sedia ada.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikRival = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  var TAHAP = {
    EASY:     { label: 'Mudah',    stress: 0.75, belanja: 0.8, mula: 25, naik: 0.6, musim: 0, serang: 0,    lalaiAI: 'Pasif: mengumpul sokongan perlahan' },
    NORMAL:   { label: 'Biasa',    stress: 1,    belanja: 1,   mula: 35, naik: 1.1, musim: 1.5, serang: 0.12, lalaiAI: 'Aktif menjelang musim pemilihan' },
    HARDCORE: { label: 'Hardcore', stress: 1.4,  belanja: 1.2, mula: 45, naik: 1.6, musim: 3, serang: 0.35, lalaiAI: 'Agresif: lobi, fitnah, dana politik' }
  };
  var LALAI = 'NORMAL';
  var TINGKAP = { cawangan: 4, sayap: 4, bahagian: 7, pusat: 9 };                // bulan mula musim pemilihan peringkat itu
  var NAMA_L = ['Ismail', 'Faizal', 'Rosli', 'Hafiz', 'Azman', 'Kamarul', 'Zulkifli', 'Razak', 'Shahrul', 'Mazlan', 'Fadzil', 'Hisham', 'Nasir', 'Amran'];
  var NAMA_P = ['Norhayati', 'Salmah', 'Rohana', 'Zaleha', 'Aminah', 'Faridah', 'Suraya', 'Marlina', 'Haslinda', 'Rosnah'];
  var NAMA_2 = ['Harun', 'Rahman', 'Hamid', 'Yusof', 'Ahmad', 'Daud', 'Ibrahim', 'Othman', 'Jaafar', 'Salleh', 'Mansor', 'Abdullah'];
  var NAMA_PERINGKAT = { cawangan: 'Cawangan', sayap: 'Sayap', bahagian: 'Bahagian', pusat: 'Pusat' };
  var GAYA = { penyusun: { ikon: '🧩', nama: 'Penyusun', status: 'Melobi AJK dan perwakilan' }, populis: { ikon: '📢', nama: 'Populis', status: 'Menjalankan program akar umbi' }, pemfitnah: { ikon: '🐍', nama: 'Pemfitnah', status: 'Menyebar cerita buruk tentang anda' } };
  var TINDAK = { rangkul: { ap: 3, myr: 2000, kuasa: -10, undur: 0.2 }, dedah: { ap: 2, kuasa: -8, etika: 5, modal: -3 }, lapangan: { ap: 2, kuasa: -3, sokong: 4 } };

  function S() { return root.MyPolitikSave || (typeof require === 'function' ? tryReq('./save.js') : null); }
  function tryReq(f) { try { return require(f); } catch (e) { return null; } }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function tahap(p) { var k = p && p.settings && p.settings.difficultyLevel; return TAHAP[k] ? k : LALAI; }
  function cfg(p) { return TAHAP[tahap(p)]; }
  function sah(k) { return !!TAHAP[k]; }

  /* ---- peringkat pencabar bagi pemain ---- */
  /** v14.50: pencabar ikut jawatan tertinggi pemain (maks 2: peringkat utama + sayap). */
  function peringkatPemain(p) {
    var js = Array.isArray(p.jawatanList) ? p.jawatanList : [], ada = function (pr) { return js.some(function (j) { return j && j.peringkat === pr; }); };
    if (p.parti === 'BERSAMA') { return ada('pusat') ? ['pusat'] : []; }   // v16.15: tiada jawatan cawangan / bahagian untuk dicabar
    var l = [ada('pusat') ? 'pusat' : ada('bahagian') ? 'bahagian' : 'cawangan'];
    if (p.sayap && p.sayap !== 'utama' && l[0] !== 'pusat') { l.push('sayap'); }
    return l;
  }
  function rngBenih(p, lv, siri) { var S0 = S(); return S0.rngBerbenih(String(p.id) + '|rival|' + lv + '|' + siri); }
  function G0() { return root.MyPolitikGelaran || (typeof require === 'function' ? (function () { try { return require('./gelaran.js'); } catch (e) { return null; } })() : null); }
  function janaNama(p, lv, siri) {
    var r = rngBenih(p, lv, siri), lelaki = lv === 'sayap' ? p.sayap === 'pemuda' : r() < 0.7;
    var DT = root.MyPolitikData;                   // v11.3: pencabar parti Sarawak boleh bernama Dayak (ikut komposisi DUN)
    if (DT && DT.janaNama) { return DT.janaNama(r, lelaki ? 'L' : 'P', lv === 'bahagian' ? 'bahagian' : lv === 'pusat' ? 'dato' : null, { sayap: lv === 'sayap' ? p.sayap : null }); }   // v15.05: semua parti      // v13.20: semua parti bukan UMNO ikut kaum majoriti parti
    var a = (lelaki ? NAMA_L : NAMA_P)[Math.floor(r() * (lelaki ? NAMA_L.length : NAMA_P.length))], b = NAMA_2[Math.floor(r() * NAMA_2.length)];
    var G = G0();                                  // v8.24: gelaran NPC (Bahagian: sebahagian sahaja)
    return ((lv === 'bahagian' || lv === 'pusat') && G && G.awalanNPC ? G.awalanNPC(r, lv === 'pusat' ? 'dato' : 'bahagian', lelaki ? 'L' : 'P') : '') + a + ' ' + b;
  }
  /** v13.20: pencabar diambil daripada Struktur (Naib di peringkat itu; siri seterusnya: AJK). null jika tiada. */
  function namaStruktur(p, lv, siri) {
    var OG = root.MyPolitikOrganisasi; if (!OG || !OG.pemegangSlot) { return null; }
    try {
      var sy = lv === 'sayap' ? (p.sayap && p.sayap !== 'utama' ? p.sayap : null) : null; if (lv === 'sayap' && !sy) { return null; }
      if (lv === 'pusat') { return null; }
      var pr = lv === 'bahagian' ? 'bahagian' : 'cawangan', n = Number(siri) || 0, x = n === 0 ? OG.pemegangSlot(p, pr, sy, 'naib') : OG.pemegangSlot(p, pr, sy, 'ajk', n - 1);
      return x && !x.pemain ? x.nama : null;
    } catch (e) { return null; }
  }
  function gayaRawak(p, lv, siri) { var k = Object.keys(GAYA), r = rngBenih(p, lv + '|gaya', siri); return k[Math.floor(r() * k.length)]; }
  function baru(p, lv, siri) { return { nama: namaStruktur(p, lv, siri) || janaNama(p, lv, siri), kuasa: cfg(p).mula, tren: 0, serang: null, gaya: gayaRawak(p, lv, siri) }; }

  function pastikan(p) {
    var r = p.rival && typeof p.rival === 'object' ? p.rival : { siri: 1, tahunReset: p.tahun, senaraiPencabar: {}, amaran: [] };
    r.senaraiPencabar = r.senaraiPencabar || {};
    peringkatPemain(p).forEach(function (lv) { if (r.rehat && r.rehat[lv]) { if (idx(p) < r.rehat[lv]) { return; } delete r.rehat[lv]; }   /* v16.95: pencabar baru sahaja dikenakan tindakan disiplin */ if (!r.senaraiPencabar[lv]) { r.senaraiPencabar[lv] = baru(p, lv, r.siri || 1); } });
    Object.keys(r.senaraiPencabar).forEach(function (lv) { if (peringkatPemain(p).indexOf(lv) < 0) { delete r.senaraiPencabar[lv]; } else if (!GAYA[r.senaraiPencabar[lv].gaya]) { r.senaraiPencabar[lv].gaya = gayaRawak(p, lv, r.siri || 1); } });   // v14.50: simpanan lama diberi personaliti
    return r;
  }

  /* ---- kekuatan pemain (0-100) bagi peringkat ---- */
  var KUNCI = { cawangan: ['akarUmbi', 'ketuaCawangan'], sayap: ['akarUmbi', 'ajk'], bahagian: ['ajk', 'perwakilan'], pusat: ['perwakilan', 'ajk'] };
  var SKALA_IP = { cawangan: 120, sayap: 160, bahagian: 250, pusat: 450 };
  function kekuatanPemain(p, lv) {
    var k = KUNCI[lv].map(function (x) { return Number((p.kesetiaan || {})[x]) || 0; }), avg = k.reduce(function (a, b) { return a + b; }, 0) / k.length;
    return clamp(avg * 0.7 + Math.min(100, 100 * (Number(p.ip) || 0) / SKALA_IP[lv]) * 0.3, 1, 100);
  }
  function peratusAnda(p, pen, lv) { var a = kekuatanPemain(p, lv); return Math.round(a / (a + Math.max(1, pen.kuasa)) * 100); }
  function ancaman(pen, p, lv) { var s = 100 - peratusAnda(p, pen, lv); return s >= 55 ? 'TINGGI' : s >= 45 ? 'SEDERHANA' : 'RENDAH'; }

  /* ---- bulan hingga musim ---- */
  function bulanKeMusim(p, lv) { var m = TINGKAP[lv], b = Number(p.bulan) || 1; return m >= b ? m - b : m + 12 - b; }
  function tahunPemilihanT(t) { var E = root.MyPolitikElection || (typeof require === 'function' ? tryReq('./election.js') : null); return !E || !E.adalahTahunPemilihan || E.adalahTahunPemilihan(t); }
  function tahunPemilihan(p) { var E = root.MyPolitikElection || (typeof require === 'function' ? tryReq('./election.js') : null); return !E || !E.adalahTahunPemilihan || E.adalahTahunPemilihan(p.tahun); }

  /* ---- serangan Hardcore ---- */
  var SERANGAN = [
    { id: 'lobi',  huraian: function (n) { return n + ' melobi AJK dan perwakilan menentang anda.'; },  kesan: { kesetiaan: { ajk: -4, perwakilan: -4 } } },
    { id: 'fitnah', huraian: function (n) { return n + ' melancarkan kempen memburukkan imej anda.'; }, kesan: { reputasi: -3, kesetiaan: { akarUmbi: -4 } } },
    { id: 'dana',  huraian: function (n) { return n + ' mengagihkan dana politik untuk memotong sokongan anda secara mendadak.'; }, kesan: { kesetiaan: { akarUmbi: -8, ketuaCawangan: -6, ajk: -3 } } },
    { id: 'program', huraian: function (n) { return n + ' menganjurkan program akar umbi besar-besaran untuk menarik penyokong anda.'; }, kesan: { kesetiaan: { akarUmbi: -6 } } }
  ];
  var SERANG_GAYA = { penyusun: ['lobi', 'lobi', 'dana'], populis: ['program', 'program', 'dana'], pemfitnah: ['fitnah', 'fitnah', 'dana'] };   // v14.50: serangan ikut personaliti
  function pilihSerangan(pen, rng) { var l = SERANG_GAYA[pen.gaya] || ['lobi', 'fitnah', 'dana'], id = l[Math.floor(rng() * l.length)]; return SERANGAN.filter(function (x) { return x.id === id; })[0]; }

  /** Satu denyut bulanan. Pulang { peristiwa:[{jenis,mesej}] }. */
  function tick(opts) {
    opts = opts || {};
    var s = S(), p = s && s.loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var c = cfg(p), rng = opts.rng || Math.random, r = pastikan(p), pemilihan = tahunPemilihan(p), amaran = [];
    if (p.tahun !== r.tahunReset && (Number(p.bulan) || 1) === 1) {            // v14.50: pencabar baharu HANYA selepas tahun pemilihan (kekal sepenggal)
      var lepasPilih = tahunPemilihanT(p.tahun - 1); r.tahunReset = p.tahun;
      if (lepasPilih) { r.siri = (r.siri || 1) + 1; Object.keys(r.senaraiPencabar).forEach(function (lv) { r.senaraiPencabar[lv] = baru(p, lv, r.siri); }); }
    }
    var kesan = { kesetiaan: {}, reputasi: 0 }, ada = false;
    Object.keys(r.senaraiPencabar).forEach(function (lv) {
      var pen = r.senaraiPencabar[lv], lama = peratusAnda(p, pen, lv), dekat = pemilihan && bulanKeMusim(p, lv) <= 2;
      var naik = c.naik + (dekat ? c.musim : 0) + (rng() * 2 - 1);
      if (tahap(p) === 'EASY') { naik = Math.min(naik, 1.5); }
      var kuatAnda = kekuatanPemain(p, lv);
      if (kuatAnda > 65) { naik -= (kuatAnda - 65) / 12; }                   // pemain kukuh melambatkan pencabar
      naik *= clamp((95 - pen.kuasa) / 55, 0.2, 1);                           // makin kuat, makin perlahan (siling)
      pen.kuasa = clamp(Math.round((pen.kuasa + naik) * 10) / 10, 10, 95);
      pen.serang = null;
      if (c.serang > 0 && (dekat || pen.kuasa >= 55) && rng() < c.serang * (p.sprm && p.sprm.sijil ? 0.7 : 1)) {   // v14.50: Biasa juga menyerang (12%)
        var sr = pilihSerangan(pen, rng), MDr = root.MyPolitikMedia || (typeof require === 'function' ? tryReq('./media.js') : null);
        if (sr.id === 'fitnah' && MDr && MDr.bolehBerita) { if (!MDr.bolehBerita(p)) { sr = SERANGAN[0]; } else { MDr.tandaBerita('pencabar'); p = s.loadPlayer(); } }   // v14.51: satu kitaran berita sebulan
        pen.serang = sr.id; ada = true;
        Object.keys(sr.kesan.kesetiaan || {}).forEach(function (k) { kesan.kesetiaan[k] = (kesan.kesetiaan[k] || 0) + sr.kesan.kesetiaan[k]; });
        kesan.reputasi += sr.kesan.reputasi || 0;
        var m = sr.huraian(pen.nama) + ' (' + NAMA_PERINGKAT[lv] + ')';
        amaran.push(m); ev.push({ jenis: 'pencabar_serang', mesej: m });
      }
      pen._lama = lama;
    });
    if (ada) { s.applyEffects({ kesetiaan: kesan.kesetiaan, reputasi: kesan.reputasi }, { kiraTindakan: false, log: { tindakan: 'pencabar_serang', nama: 'Serangan pencabar', peringkat: 'bulan' } }); p = s.loadPlayer(); }
    Object.keys(r.senaraiPencabar).forEach(function (lv) {
      var pen = r.senaraiPencabar[lv]; pen.tren = pen._lama - peratusAnda(p, pen, lv); delete pen._lama;      // + = pencabar naik (peratusan anda turun)
      var tinggi = ancaman(pen, p, lv) === 'TINGGI', baruTinggi = tinggi && !pen.tinggi; pen.tinggi = tinggi;      // amaran hanya apabila baru melepasi ambang
      if (baruTinggi && !pen.serang) { ev.push({ jenis: 'pencabar_amaran', mesej: pen.nama + ' (' + NAMA_PERINGKAT[lv] + ') kini mendahului anda. Jaga sokongan sebelum musim pemilihan.' }); }
    });
    r.amaran = amaran;
    s.applyEffects({}, { kiraTindakan: false, patch: { rival: r } });
    return { peristiwa: ev };
  }

  /** Tambahan kekuatan calon lawan terkuat dalam pertandingan jawatan; pulang { bonus, nama } atau null. */
  function bonusPesaing(p, peringkat, jenis) {
    if (jenis === 'perwakilan' || !p || !p.rival || !p.rival.senaraiPencabar) { return null; }
    var lv = peringkat === 'cawangan' ? 'cawangan' : peringkat === 'bahagian' ? 'bahagian' : peringkat === 'pusat' ? 'pusat' : /^sayap_/.test(peringkat) ? 'sayap' : null;
    var pen = lv && p.rival.senaraiPencabar[lv]; if (!pen) { return null; }
    return { bonus: clamp((pen.kuasa - 40) * 0.25, -3, 10), nama: pen.nama };
  }

  /* ---- v14.50: tindakan pemain terhadap pencabar (sekali sebulan setiap pencabar) ---- */
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function pengganda(p) { var EV = root.MyPolitikEvents || (typeof require === 'function' ? tryReq('./events.js') : null); try { return EV && EV.pengganda ? EV.pengganda(p) : 1; } catch (e) { return 1; } }
  function kosTindak(p, jenis) { var t = TINDAK[jenis]; return { ap: t.ap, myr: t.myr ? Math.round(t.myr * pengganda(p)) : 0 }; }
  function bolehTindak(p, lv, jenis) {
    var r = p.rival && p.rival.senaraiPencabar, pen = r && r[lv], k = TINDAK[jenis] ? kosTindak(p, jenis) : null;
    if (!pen || !k) { return { boleh: false, sebab: 'Tiada pencabar.' }; }
    if (pen.tindak === idx(p)) { return { boleh: false, sebab: 'Sekali sebulan bagi setiap pencabar.' }; }
    if ((Number(p.ap) || 0) < k.ap) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + k.ap + ').' }; }
    if (k.myr && (Number(p.myr) || 0) < k.myr) { return { boleh: false, sebab: 'Dana tidak mencukupi (perlu RM ' + k.myr.toLocaleString('en') + ').' }; }
    return { boleh: true, sebab: '' };
  }
  function tindak(lv, jenis, o) {
    o = o || {}; var s = S(), p = s && s.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil.' }; }
    var b = bolehTindak(p, lv, jenis); if (!b.boleh) { return { ok: false, ralat: b.sebab }; }
    var r = pastikan(JSON.parse(JSON.stringify(p))), pen = r.senaraiPencabar[lv], t = TINDAK[jenis], k = kosTindak(p, jenis), kesan = { ap: -k.ap }, patch = {}, mesej, rng = o.rng || Math.random;
    if (!pen) { return { ok: false, ralat: 'Tiada pencabar.' }; }   // v17.58: pencabar peringkat ini sudah tiada selepas jawatan berubah
    if (k.myr) { kesan.myr = -k.myr; }
    pen.tindak = idx(p); pen.kuasa = clamp(Math.round((pen.kuasa + t.kuasa) * 10) / 10, 10, 95);
    if (jenis === 'rangkul') {
      if (rng() < t.undur) { var lama = pen.nama, nb = baru(p, lv, (r.siri || 1) * 10 + idx(p) % 10); nb.kuasa = Math.max(10, cfg(p).mula - 10); nb.tindak = idx(p); r.senaraiPencabar[lv] = nb; mesej = lama + ' berundur dan kini menyokong anda. Pencabar baharu yang lebih lemah muncul: ' + nb.nama + '.'; }
      else { mesej = 'Anda merangkul ' + pen.nama + '. Kuasa pencabar ' + t.kuasa + '.'; var DTp = root.MyPolitikData, pg = DTp && DTp.panggilan ? DTp.panggilan(pen.nama, /\s(binti|a\/p)\s/.test(pen.nama) ? 'P' : 'L') : ''; if (pg) { mesej += ' Kini anda memanggilnya ' + pg + '.'; } }   // v15.05: nama panggilan mesra
    } else if (jenis === 'dedah') {
      var E = root.MyPolitikEtika || (typeof require === 'function' ? tryReq('./etika.js') : null);
      if (E && E.getEtika) { var e = E.getEtika(p); e.risiko = clamp((Number(e.risiko) || 0) + t.etika, 0, 100); e.modal = clamp((Number(e.modal) || 0) + t.modal, 0, 100); patch.etika = e; }
      mesej = 'Rekod lama ' + pen.nama + ' didedahkan. Kuasa pencabar ' + t.kuasa + ', Risiko Etika parti +' + t.etika + ', Modal Sosial ' + t.modal + '.';
    } else {
      kesan.kesetiaan = {}; kesan.kesetiaan[KUNCI[lv][0]] = t.sokong;
      mesej = 'Anda turun padang menentang pengaruh ' + pen.nama + '. Sokongan +' + t.sokong + ', kuasa pencabar ' + t.kuasa + '.';
    }
    patch.rival = r;
    var h = s.applyEffects(kesan, { kiraTindakan: true, pindahan: true, patch: patch, log: { tindakan: 'pencabar_' + jenis, nama: 'Pencabar ' + NAMA_PERINGKAT[lv] + ': ' + jenis, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: mesej } : { ok: false, ralat: h.ralat };
  }

  /** Pelarasan tahap kesukaran (digunakan oleh save.applyEffects dan stress.js). */
  function pengali(p, jenis) { return cfg(p)[jenis === 'belanja' ? 'belanja' : 'stress']; }

  /* ---- UI ---- */
  var LABEL_TINDAK = { rangkul: '🤝 Rangkul', dedah: '🗂️ Dedah rekod', lapangan: '🎯 Lawan di lapangan' };
  function butangTindak(p, lv) {
    return '<div class="rv-ak">' + Object.keys(TINDAK).map(function (j) {
      var b = bolehTindak(p, lv, j), k = kosTindak(p, j);
      return '<button type="button" class="btn btn--sm" data-rv="' + j + '" data-lv="' + lv + '"' + (b.boleh ? '' : ' disabled title="' + esc(b.sebab) + '"') + '><span>' + LABEL_TINDAK[j] + '</span> <small>' + k.ap + ' AP' + (k.myr ? ' · RM ' + k.myr.toLocaleString('en') : '') + '</small></button>';
    }).join('') + '</div>';
  }
  if (root.document && root.document.addEventListener) {
    root.document.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('[data-rv]') : null; if (!b || b.disabled) { return; }
      var h = tindak(b.getAttribute('data-lv'), b.getAttribute('data-rv')), U = root.NusaUI;
      if (U && U.toast) { U.toast(h.ok ? h.mesej : h.ralat, h.ok ? 'ok' : 'ralat'); } if (U && U.render) { U.render(); }
    });
  }
  function htmlKad(p) {
    if (!p || !S()) { return ''; }
    if (p.parti === 'BERSAMA' && !peringkatPemain(p).length) { return ''; }   // v16.15
    var r = p.rival && p.rival.senaraiPencabar ? p.rival : null, c = cfg(p);
    var h = '<section class="card pp-rival" aria-label="Pencabar Utama"><h2 class="stats-panel__title">⚠️ Pencabar Utama <small>· Bulan ' + esc(root.MyPolitikCalendar && root.MyPolitikCalendar.bulanTeks ? root.MyPolitikCalendar.bulanTeks(p.bulan) : p.bulan) + ' · ' + esc(c.label) + ' (dikunci)</small></h2>';
    if (!r) { return h + '<p class="note">Pencabar mula muncul apabila bulan bertukar. ' + esc(c.lalaiAI) + '.</p></section>'; }
    if (!Object.keys(r.senaraiPencabar).length) { h += '<p class="note">Tiada pencabar buat masa ini.</p>'; }
    Object.keys(r.senaraiPencabar).forEach(function (lv) {
      var pen = r.senaraiPencabar[lv], a = peratusAnda(p, pen, lv), b = 100 - a, an = ancaman(pen, p, lv), kelas = an === 'TINGGI' ? 'b' : an === 'SEDERHANA' ? 'k' : 'o';
      var tren = Math.round(pen.tren || 0), dekat = tahunPemilihan(p) && bulanKeMusim(p, lv) <= 2;
      var gy = GAYA[pen.gaya] || GAYA.penyusun;
      var status = pen.serang ? 'Menyerang bulan ini' : dekat ? 'Berkempen menjelang musim pemilihan' : tahap(p) === 'EASY' ? 'Mengumpul sokongan perlahan' : gy.status;
      h += '<div class="rv"><h3><span>' + esc(NAMA_PERINGKAT[lv]) + '</span>: <span data-i18n-skip>' + esc(pen.nama) + '</span> <span class="rv-lv ' + kelas + '">' + an + '</span> <span class="rv-gaya">' + gy.ikon + ' <span>' + esc(gy.nama) + '</span></span></h3><small>' + esc(status) + '</small>' +
        '<div class="rv-m" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + b + '" aria-label="Sokongan pencabar ' + esc(pen.nama) + '"><i class="a" style="width:' + a + '%"></i><i class="b" style="width:' + b + '%"></i></div>' +
        '<div class="rv-t"><span><b>Anda ' + a + '%</b></span><span>Pencabar ' + b + '% ' + (tren > 0 ? '<b class="rv-n">▲ +' + tren + '</b>' : tren < 0 ? '<b class="rv-b">▼ ' + String(tren).replace('-', '−') + '</b>' : '<b>▬ 0</b>') + '</span></div>' + butangTindak(p, lv) + '</div>';
    });
    (r.amaran || []).forEach(function (m) { h += '<div class="rv-w"><b>Amaran:</b> ' + esc(m) + '</div>'; });
    return h + '</section>';
  }

  return { TAHAP: TAHAP, LALAI: LALAI, sah: sah, tahap: tahap, pengali: pengali, tick: tick, bonusPesaing: bonusPesaing, htmlKad: htmlKad, pastikan: pastikan, GAYA: GAYA, TINDAK: TINDAK, peringkatPemain: peringkatPemain, bolehTindak: bolehTindak, tindak: tindak, peratusAnda: peratusAnda, kekuatanPemain: kekuatanPemain };
});
/* js/negeri.js */
;/* ==========================================================================
   Nusa Politik — js/negeri.js   (v7.34)  Badan Perhubungan UMNO Negeri (lantikan Presiden)
   Peringkat negeri TIDAK dipilih melalui undian. Pengerusi Badan Perhubungan Negeri dilantik oleh Presiden daripada
   Ketua-Ketua Bahagian di negeri itu; Pengerusi kemudian melantik AJK.

     p.negeriBP = { tahunLantik, musimLantik, dekat:0-100, dekatBulan, lobiTahun, bonusTahun, bonusSkor, guna:{kunci:tempoh},
                    pengerusi:{id,nama,bahagian,pemain}, wajib:[{id,nama,bahagian}], ajk:[{jawatan,id,nama,bahagian,kategori}],
                    menunggu:null|'pilih_pengerusi'|'lantik_ajk', calon:[...], luar:[...], posts:[...], langkau:[...], sejarah:[], pruDilihat }

   SAYAP (v7.36): mekanik SAMA untuk Pemuda/Puteri/Wanita melalui MyPolitikNegeri.sayap (p.negeriSayap). Pemberi lantikan = Ketua Sayap Pusat;
   layak = Ketua Sayap Bahagian (sayap_bahagian_<sayap>); Pengerusi = Ketua <Sayap> Negeri. Istilah diterjemah pada sempadan output (tr()).

   NEGERI: Wilayah Persekutuan = Kuala Lumpur + Putrajaya + Labuan (13 bahagian, satu Badan Perhubungan).
   NEGERI KECIL (6 bahagian atau kurang, cth Perlis, Melaka): semua Ketua Bahagian automatik menjadi ahli (WAJIB, bukan lantikan).
     Pengerusi memilih Timbalan & Naib daripada mereka, dan melantik LUAR (Setiausaha, Bendahari, Ketua Penerangan, AJK) daripada
     Ketua Sayap negeri, Tokoh/ADUN dan Naib Ketua Bahagian.
   NEGERI LAIN: 5 jawatan daripada Ketua Bahagian + sehingga 2 lantikan luar pilihan (AJK Tambahan).

   LOBI (pemain Ketua Bahagian sahaja): selepas keputusan pemilihan Bahagian (bulan 6) pop-up menawarkan 4 pendekatan.
   Kedekatan dengan Presiden (0-100) juga naik dengan tindakan "Dekati Presiden".
   Skor pemain = 45% kedekatan + 20% sokongan (AJK, Perwakilan) + 20% IP + 15% Reputasi (+ penyandang, + laporan prestasi).
   Lantikan: bulan 9 tahun pemilihan. Pertengahan penggal: Pengerusi boleh digugurkan (rawak). Pemain Presiden memilih sendiri.

   KUASA PENGERUSI (pemain): ex-officio MKT (dikira pangkat 8 untuk syarat jawatan pusat), +3 IP & +1 sokongan AJK sebulan,
     Lawatan Negeri, Kenyataan Media Negeri, Syor Calon, Runding Kerusi BN. NOTA: Syor Calon & Runding Kerusi menambah IP/Reputasi/
     sokongan; ia TIDAK mengubah kiraan kerusi PRU secara langsung. Digugurkan jika Perwakilan < 25%, tidak lagi Ketua Bahagian,
     atau kalah dalam pilihan raya (50%).
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikNegeri = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  var SUMBER_BHG = null;                                          // fungsi(p) -> [nama bahagian dalam negeri pemain] (dipasang oleh app.js)
  var CONFIG = {
    BULAN_LANTIK: 9, BULAN_LOBI_MULA: 7, BULAN_LOBI_TAMAT: 8, KOS_AP: 2, KOS_MYR: 1500, DEKAT_NAIK: 10, DEKAT_MAKS_BULAN: 2, DEKAT_SUSUT: 1, DEKAT_LANTAI: 10,
    PELUANG_GUGUR: { EASY: 0.01, NORMAL: 0.025, HARDCORE: 0.05 }, BONUS_PENYANDANG: 8, GUGUR_PERWAKILAN: 25, GUGUR_KALAH: 0.5,
    BONUS_IP: 3, BONUS_AJK: 1, KESAN_AJK: 1, KESAN_LAIN: 1, NEGERI_KECIL: 6
  };
  var JAWATAN_KB = ['Timbalan Pengerusi', 'Naib Pengerusi'];
  var JAWATAN_LUAR_KECIL = ['Setiausaha', 'Bendahari', 'Ketua Penerangan', 'AJK'];
  var JAWATAN_BESAR = ['Timbalan Pengerusi', 'Naib Pengerusi', 'Setiausaha', 'Bendahari', 'Ketua Penerangan'];
  var BIL_BAHAGIAN = { johor: 26, kedah: 15, kelantan: 14, melaka: 6, 'negeri sembilan': 8, pahang: 14, 'pulau pinang': 13, perak: 24, perlis: 3,
    selangor: 22, terengganu: 8, sabah: 25, sarawak: 31, 'wilayah persekutuan': 13 };
  var KEY_NAMA = { johor: 'Johor', kedah: 'Kedah', kelantan: 'Kelantan', melaka: 'Melaka', 'negeri sembilan': 'Negeri Sembilan', pahang: 'Pahang', 'pulau pinang': 'Pulau Pinang', perak: 'Perak', perlis: 'Perlis',
    selangor: 'Selangor', terengganu: 'Terengganu', sabah: 'Sabah', sarawak: 'Sarawak', 'wilayah persekutuan': 'Wilayah Persekutuan' };
  var TIADA_UMNO = ['sarawak'];                                    // UMNO tiada cawangan/bahagian di Sarawak: tiada lantikan Pengerusi/Ketua Negeri
  /* v14.29: negeri tanpa cawangan/bahagian parti (ikut data parti): Presiden / Ketua Sayap Pusat tidak melantik Pengerusi atau Ketua Sayap di negeri itu */
  var TIADA_PARTI = { UMNO: ['sarawak'], PAS: [], BERJASA: ['sabah', 'sarawak'], PSM: ['sabah', 'sarawak'], BERSAMA: ['sabah', 'sarawak'], MUDA: ['sabah', 'sarawak'], PEJUANG: ['sabah', 'sarawak'], PSENDIRI: ['sarawak'], PPP: ['kedah', 'kelantan', 'pahang', 'perlis', 'terengganu', 'sabah', 'sarawak'],
    MCA: ['sarawak'], MIC: ['sarawak'], AMANAH: [], BERSATU: ['sarawak'], WARISAN: ['sarawak'], PKR: [], DAP: [],
    GAGASAN: ['johor', 'kedah', 'kelantan', 'melaka', 'negeri sembilan', 'pahang', 'pulau pinang', 'perak', 'perlis', 'selangor', 'terengganu', 'sarawak'] };
  function tiadaDi(p) { return TIADA_PARTI[(p && p.parti) || 'UMNO'] || TIADA_UMNO; }
  /** v14.29: parti serantau (satu negeri sahaja, cth PBRS, GRS, parti Sarawak): tiada peringkat negeri; Pusat terus mentadbir Bahagian. */
  function serantau(p) { var PT = root.MyPolitikParti || (function () { try { return typeof require === 'function' ? require('./parti.js') : null; } catch (e) { return null; } })(), i = PT && PT.SENARAI && p ? PT.SENARAI[p.parti] : null; return !!(i && (i.negeriTetap || p.parti === 'GAGASAN')); }   // v17.21: Gagasan hanya di Sabah dan Labuan: Pusat terus mentadbir Bahagian
  var NAMA_SAYAP = { pemuda: 'Pemuda', puteri: 'Puteri', wanita: 'Wanita', putera: 'Putera' };
  var NAMA_L = ['Ismail', 'Faizal', 'Rosli', 'Hafiz', 'Azman', 'Kamarul', 'Zulkifli', 'Razak', 'Shahrul', 'Mazlan', 'Fadzil', 'Hisham', 'Nasir', 'Amran', 'Jamal', 'Idris'];
  var NAMA_P = ['Norhayati', 'Salmah', 'Rohana', 'Zaleha', 'Aminah', 'Faridah', 'Suraya', 'Marlina', 'Haslinda', 'Rosnah'];
  var NAMA_2 = ['Harun', 'Rahman', 'Hamid', 'Yusof', 'Ahmad', 'Daud', 'Ibrahim', 'Othman', 'Jaafar', 'Salleh', 'Mansor', 'Abdullah', 'Zakaria', 'Hashim'];
  var KATEGORI_LUAR = {
    sayap: { label: 'Ketua Sayap', kesan: { kesetiaan: { akarUmbi: 1 } }, ringkas: 'Akar Umbi +1' },
    tokoh: { label: 'Tokoh / ADUN', kesan: { reputasi: 1 }, ringkas: 'Reputasi +1' },
    naib:  { label: 'Naib Ketua Bahagian', kesan: { kesetiaan: { ajk: 1 } }, ringkas: 'AJK +1' }
  };
  var LOBI = {
    mengadap:  { label: 'Mengadap Presiden', ap: 2, myr: 0,     dekat: 15, huraian: '2 AP · Kedekatan +15 · Tiada risiko' },
    mkt:       { label: 'Lobi Naib Presiden & Ahli MKT', ap: 3, myr: 3000,  dekat: 20, huraian: '3 AP · RM3,000 · Kedekatan +20 · 25% dilihat berpolitik (Reputasi -3)' },
    sumbangan: { label: 'Sumbangan besar ke dana parti negeri', ap: 0, myr: 10000, dekat: 25, huraian: 'RM10,000 · Kedekatan +25 · 15% aduan etika' },
    laporan:   { label: 'Bawa laporan prestasi bahagian', ap: 1, myr: 0, dekat: 8, huraian: '1 AP · Kedekatan +8 · Skor prestasi +5' }
  };
  var TINDAKAN = {
    lawatan: { label: 'Lawatan Negeri', ap: 2, myr: 2000, had: 'bulan', kesan: { kesetiaan: { akarUmbi: 3, ketuaCawangan: 2 } }, mesej: 'Anda mengadakan lawatan ke bahagian-bahagian di seluruh negeri.' },
    media:   { label: 'Kenyataan Media Negeri', ap: 1, myr: 0, had: 'bulan', kesan: { reputasi: 2, ip: 2 }, mesej: 'Kenyataan media anda mendapat liputan meluas di negeri.' },
    syor:    { label: 'Syor Calon kepada Presiden', ap: 3, myr: 0, had: 'tahun', kesan: { kesetiaan: { perwakilan: 3 }, ip: 5 }, mesej: 'Syor calon anda diterima baik oleh bahagian-bahagian sekutu.' },
    runding: { label: 'Runding Kerusi BN Negeri', ap: 4, myr: 5000, had: 'tahun', kesan: { reputasi: 3, ip: 6 }, mesej: 'Rundingan kerusi dengan rakan komponen berjalan lancar.' }
  };

  /** v15.21: label tindakan ikut gabungan parti pemain (bukan "BN" bagi PKR/DAP/PAS…). */
  function labelTindak(p, k) {
    var d = TINDAKAN[k]; if (k !== 'runding') { return d.label; }
    var PT = root.MyPolitikParti, inf = PT && PT.SENARAI ? PT.SENARAI[(p && p.parti) || 'UMNO'] : null, g = inf ? inf.gabungan : 'BN';
    return g ? 'Runding Kerusi ' + g + ' Negeri' : 'Runding Kerusi Pakatan Negeri';
  }
  function bina(ctx) {
  /* terjemah istilah induk -> sayap pada sempadan output sahaja (data tersimpan kekal istilah induk) */
  function WN() { var p0 = S() && S().intip(); return (p0 && NAMA_SAYAP[p0.sayap]) || 'Sayap'; }
  function tr(t) {
    if (!ctx.sayap || typeof t !== 'string') { return t; }
    var W = WN(), K = 'Ketua ' + W;
    return t.replace(/Lobi Naib Presiden & Ahli MKT/g, 'Lobi Naib ' + K + ' & Majlis Tertinggi').replace(/Naib Ketua Bahagian/g, 'Naib ' + K + ' Bahagian')
      .replace(/Ketua-Ketua Bahagian/g, 'Ketua-Ketua ' + W + ' Bahagian').replace(/Ketua Bahagian/g, K + ' Bahagian')
      .replace(/Pengerusi Badan Perhubungan UMNO/g, K + ' Negeri UMNO').replace(/Pengerusi Badan Perhubungan Negeri/g, K + ' Negeri').replace(/Pengerusi Badan Perhubungan/g, K + ' Negeri')
      .replace(/Badan Perhubungan UMNO/g, W + ' UMNO Negeri').replace(/Badan Perhubungan/g, W + ' Negeri').replace(/Pengerusi/g, K + ' Negeri')
      .replace(/Presiden/g, K).replace(/MKT/g, 'Majlis Tertinggi ' + W).replace(/PAU/g, 'Perhimpunan Sayap');
  }
  function trObj(o) {
    if (!ctx.sayap) { return o; }
    if (typeof o === 'string') { return tr(o); }
    if (Array.isArray(o)) { return o.map(trObj); }
    if (o && typeof o === 'object') { var r = {}; Object.keys(o).forEach(function (k) { r[k] = (k === 'id' || k === 'jawatan' || k === 'jenis' || k === 'kategori' || k === 'sumber') ? o[k] : trObj(o[k]); }); return r; }
    return o;
  }

  function PY() { return root.MyPolitikPenyokong || (typeof require === 'function' ? tryReq('./penyokong.js') : null); }   // v17.53
  function S() { return root.MyPolitikSave || (typeof require === 'function' ? tryReq('./save.js') : null); }
  function tryReq(f) { try { return require(f); } catch (e) { return null; } }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function adaJawatan(p, kod) { return ((p && p.jawatanList) || []).some(function (j) { return j.kod === kod; }); }
  function layak(p) { return ctx.aktif(p) && adaJawatan(p, ctx.kodKB(p)); }
  function sayaPresiden(p) { return ctx.aktif(p) && adaJawatan(p, ctx.kodPemberi(p)); }
  function tahunPemilihan(p) { var E = root.MyPolitikElection || (typeof require === 'function' ? tryReq('./election.js') : null); return !!(E && E.adalahTahunPemilihan && E.adalahTahunPemilihan(p.tahun)); }
  function tahap(p) { var k = p && p.settings && p.settings.difficultyLevel; return CONFIG.PELUANG_GUGUR[k] ? k : 'NORMAL'; }

  /** Kunci negeri: Kuala Lumpur, Putrajaya dan Labuan digabung sebagai Wilayah Persekutuan. */
  function kunciNegeri(p) {
    var n = String(p.negeri || '').toLowerCase();
    if (/kuala lumpur|putrajaya|labuan|wilayah/.test(n)) { return 'wilayah persekutuan'; }
    n = n.replace(/^n\.\s*/, 'negeri ').trim();
    return Object.keys(BIL_BAHAGIAN).filter(function (k) { return n.indexOf(k) >= 0 || k.indexOf(n) >= 0; })[0] || null;
  }
  function namaNegeri(p) { var k = kunciNegeri(p); return k === 'wilayah persekutuan' ? 'Wilayah Persekutuan' : (p.negeri || 'Negeri'); }
  function bilBahagian(p) { var k = kunciNegeri(p); return Math.max(2, k ? BIL_BAHAGIAN[k] : 12); }
  /* ---- Nama bahagian sebenar (sumber: app.js, daripada data geo) ---- */
  function norm(t) { return String(t || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function kolamBhg(p, termasukSendiri, negeriNama) {
    var senarai = [];
    try { senarai = (SUMBER_BHG && SUMBER_BHG(p, negeriNama)) || []; } catch (e) { senarai = []; }
    var sendiri = norm(p.bahagian), rng = S().rngBerbenih(String(p.id) + '|namaBhg' + (negeriNama || '')), a = senarai.filter(function (x) { return termasukSendiri || norm(x) !== sendiri; });
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /** Nama bahagian untuk slot ke-i (0-asas); pemainDi = slot pemain (dilangkau). Jatuh ke 'Bahagian N' jika data tiada. */
  function namaBhg(p, i, pemainDi) {
    var ada = pemainDi !== undefined && pemainDi !== null, k = kolamBhg(p, !ada), idx = (pemainDi !== undefined && pemainDi !== null && i > pemainDi) ? i - 1 : i;
    return k.length > idx ? k[idx] : 'Bahagian ' + (i + 1);
  }
  /** Paparan: tukar 'Bahagian N' lama (simpanan sedia ada) kepada nama sebenar. */
  function labelBhg(p, t) {
    var m = /^Bahagian (\d+)$/.exec(String(t || '')); if (!m) { return t; }
    var k = kolamBhg(p, true); return k.length ? k[(parseInt(m[1], 10) - 1) % k.length] : t;
  }
  function negeriKecil(p) { return bilBahagian(p) <= CONFIG.NEGERI_KECIL; }
  function jawatanLuar(p) { return negeriKecil(p) ? JAWATAN_LUAR_KECIL : ['AJK Tambahan 1', 'AJK Tambahan 2']; }
  function jawatanKB(p) { return negeriKecil(p) ? JAWATAN_KB : JAWATAN_BESAR; }

  /* ---- Presiden (nama sama seperti paparan Struktur) ---- */
  function namaPresiden(p) {
    if (sayaPresiden(p)) { return p.nama || 'Anda'; }
    var OG = root.MyPolitikOrganisasi;
    try { if (OG && OG.blok) { return OG.blok(p, 'pusat', ctx.sayap ? p.sayap : null).ketua.nama; } if (OG && OG.getStruktur) { var st = OG.getStruktur(p); return (ctx.sayap ? st.sayap[p.sayap].peringkat.pusat : st.induk.pusat).ketua.nama; } } catch (e) { /* jatuh ke lalai */ }   // v14.86: satu blok sahaja (Profil lambat)
    return ctx.sayap ? 'Ketua Sayap' : 'Presiden Parti';
  }

  /* ---- Calon ---- */
  function skorPemain(p, bp) {
    var k = p.kesetiaan || {}, sokong = ((Number(k.ajk) || 0) + (Number(k.perwakilan) || 0)) / 2;
    var ip = Math.min(100, 100 * (Number(p.ip) || 0) / 250), rep = clamp(Number(p.reputasi) || 0, 0, 100);
    var s = 0.45 * (bp ? bp.dekat : 0) + 0.2 * sokong + 0.2 * ip + 0.15 * rep;
    if (bp && bp.pengerusi && bp.pengerusi.pemain) { s += CONFIG.BONUS_PENYANDANG; }
    if (bp && bp.bonusTahun === p.tahun) { s += bp.bonusSkor || 0; }
    return Math.round(clamp(s, 0, 100) * 10) / 10;
  }
  function wanitaCtx() { return !!ctx.sayap && WN() !== 'Pemuda'; }                  // v7.41: Puteri/Wanita = nama perempuan
  function janaNama(rng, wanita, tahap, sy) {                                           // v8.24: gelaran mengikut tahap (dato | bahagian | tiada), lelaki dan perempuan
    var DTn = root.MyPolitikData, pp = null; try { pp = S().intip ? S().intip() : S().loadPlayer(); } catch (e0) { pp = null; }
    if (DTn && DTn.janaNama) { return DTn.janaNama(rng, wanita ? 'P' : 'L', tahap || null, { sayap: sy || (ctx.sayap && pp ? pp.sayap : null), elak: ctx.elakNama || null }); }   // v13.20: nama ikut kaum majoriti parti; v15.05: semua parti (termasuk UMNO) guna enjin nama generasi
    var a = wanita ? NAMA_P[Math.floor(rng() * NAMA_P.length)] : NAMA_L[Math.floor(rng() * NAMA_L.length)], b = NAMA_2[Math.floor(rng() * NAMA_2.length)];
    var G = root.MyPolitikGelaran || (typeof require === 'function' ? (function () { try { return require('./gelaran.js'); } catch (e) { return null; } })() : null);
    return (G && G.awalanNPC ? G.awalanNPC(rng, tahap, wanita ? 'P' : 'L') : '') + a + ' ' + b;
  }

  /** Senarai Ketua Bahagian dengan skor. musim = benih supaya NPC stabil. */
  function senaraiCalon(p, bp, musim) {
    ctx.elakNama = {}; var n = bilBahagian(p), rng = S().rngBerbenih(String(p.id) + ctx.kunci + '|negeriBP|' + musim), out = [], ada = layak(p), pemainDi = Math.floor(rng() * n);
    for (var i = 0; i < n; i++) {
      var nama = janaNama(rng, wanitaCtx(), 'bahagian'), skor = 25 + rng() * 40;
      if (bp && bp.pengerusi && !bp.pengerusi.pemain && bp.pengerusi.id === 'b' + (i + 1)) { skor += CONFIG.BONUS_PENYANDANG; }
      if (ada && i === pemainDi) { out.push({ id: 'pemain', nama: p.nama || 'Anda', bahagian: p.bahagian || namaBhg(p, i, pemainDi), pemain: true, skor: skorPemain(p, bp) }); }
      else { out.push({ id: 'b' + (i + 1), nama: nama, bahagian: namaBhg(p, i, ada ? pemainDi : null), pemain: false, skor: Math.round(skor * 10) / 10 }); }
    }
    return out.sort(function (a, b) { return b.skor - a.skor; });
  }

  /** Calon lantikan luar (bukan Ketua Bahagian). */
  function calonLuar(p, benih) {
    ctx.elakNama = {}; var rng = S().rngBerbenih(String(p.id) + ctx.kunci + '|luar|' + benih), out = [], sayap = ['Ketua Pemuda Negeri', 'Ketua Wanita Negeri', 'Ketua Puteri Negeri'];
    if (ctx.sayap) { for (var q = 0; q < 3; q++) { out.push({ id: 'l-s' + q, nama: janaNama(rng, WN() !== 'Pemuda', null), bahagian: 'Ketua Sayap Cawangan', kategori: 'sayap' }); } }
    else { sayap.forEach(function (s, i) { out.push({ id: 'l-s' + i, nama: janaNama(rng, i > 0, 'bahagian', ['pemuda', 'wanita', 'puteri'][i]), bahagian: s, kategori: 'sayap' }); }); }
    for (var t = 0; t < 3; t++) { out.push({ id: 'l-t' + t, nama: janaNama(rng, wanitaCtx() || t === 2, t === 0 ? 'bahagian' : 'dato'), bahagian: ['ADUN', 'Bekas Exco', 'Tokoh Parti'][t], kategori: 'tokoh' }); }
    var kolam = kolamBhg(p, true);
    for (var k = 0; k < 3; k++) { out.push({ id: 'l-n' + k, nama: janaNama(rng, wanitaCtx(), 'bahagian'), bahagian: 'Naib Ketua Bahagian ' + (kolam.length ? kolam[Math.floor(rng() * kolam.length)] : (k + 1)), kategori: 'naib' }); }
    return out;
  }

  function wajibKB(p, bp, kecualiId) { return senaraiCalon(p, bp, 'wajib').filter(function (c) { return !c.pemain && c.id !== kecualiId; }).map(function (c) { return { id: c.id, nama: c.nama, bahagian: c.bahagian }; }); }

  function ajkNpc(p, bp, kecuali) {
    var rng = S().rngBerbenih(String(p.id) + ctx.kunci + '|ajkNPC|' + (bp.tahunLantik || 0) + '|' + kecuali), kb = wajibKB(p, bp, kecuali), luar = calonLuar(p, 'npc' + (bp.tahunLantik || 0)), out = [];
    function ambil(arr) { var x = arr[Math.floor(rng() * arr.length)] || arr[0]; arr.splice(arr.indexOf(x), 1); return x; }
    jawatanKB(p).forEach(function (j) { if (kb.length) { var x = ambil(kb); out.push({ jawatan: j, id: x.id, nama: x.nama, bahagian: x.bahagian }); } });
    if (negeriKecil(p)) { JAWATAN_LUAR_KECIL.forEach(function (j) { if (luar.length) { var x = ambil(luar); out.push({ jawatan: j, id: x.id, nama: x.nama, bahagian: x.bahagian, kategori: x.kategori }); } }); }
    return out;
  }

  function keadaan(p) {
    var bp = p[ctx.kunci] && typeof p[ctx.kunci] === 'object' ? p[ctx.kunci] : null;
    if (!bp) { bp = { tahunLantik: 0, musimLantik: 0, dekat: 15, dekatBulan: '', lobiTahun: 0, bonusTahun: 0, bonusSkor: 0, guna: {}, pengerusi: null, wajib: [], ajk: [], menunggu: null, calon: [], luar: [], posts: [], langkau: [], sejarah: [], pruDilihat: ((p.pru && p.pru.sejarah) || []).length }; }
    if (!bp.guna) { bp.guna = {}; }
    if (!bp.pengerusi) {                                           // permulaan: Pengerusi NPC sedia ada (bukan pemain)
      var c = senaraiCalon(p, bp, 'mula').filter(function (x) { return !x.pemain; })[0];
      bp.pengerusi = { id: c.id, nama: c.nama, bahagian: c.bahagian, pemain: false }; bp.tahunLantik = p.tahun; bp.musimLantik = 0;
      bp.ajk = ajkNpc(p, bp, c.id); bp.wajib = negeriKecil(p) ? wajibKB(p, bp, c.id) : [];
    }
    var AMn = !ctx.sayap && p && p.parti === 'AMANAH' ? root.MyPolitikAmanah : null, jnA = AMn && AMn.jawatanNegeri ? AMn.jawatanNegeri(p) : null;   // v14.86 (maklum balas pemain, baris 77)
    if (jnA && jnA.jawatan === 'pengerusi' && !(bp.pengerusi && bp.pengerusi.pemain)) {        // Pengerusi Negeri dipilih Konvensyen Negeri AMANAH = Pengerusi dalam Struktur / syarat MB
      bp.pengerusi = { id: 'pemain', nama: p.nama || 'Anda', bahagian: p.bahagian || '', pemain: true }; bp.ajk = (bp.ajk || []).filter(function (x) { return x.id !== 'pemain'; });
    }
    else if (AMn && !(jnA && jnA.jawatan === 'pengerusi') && bp.pengerusi && bp.pengerusi.id === 'pemain') {   // penggal Konvensyen tamat: kembali kepada Pengerusi NPC
      var cA = senaraiCalon(p, bp, 'amanah' + p.tahun).filter(function (x) { return !x.pemain; })[0]; if (cA) { bp.pengerusi = { id: cA.id, nama: cA.nama, bahagian: cA.bahagian, pemain: false }; }
    }
    if (wanitaCtx() && !bp.namaP) {                                // v7.41: simpanan lama sayap perempuan menyimpan nama lelaki (Dato' ...): jana semula nama NPC secara tetap
      var baiki = function (e) { if (e && !e.pemain && /^Dato' /.test(e.nama || '')) { e.nama = janaNama(S().rngBerbenih(String(p.id) + ctx.kunci + '|nmP|' + e.id), true, 'bahagian'); } };
      baiki(bp.pengerusi); (bp.ajk || []).forEach(baiki); (bp.wajib || []).forEach(baiki); bp.namaP = 1;
    }
    return bp;
  }

  /** v8.0: kos MYR sebenar (pengali tahap kesukaran). */
  function kos(p, n) { var s = S(); return s && s.kosSebenar ? s.kosSebenar(p, n) : n; }
  function ralatDana(p, n) { var s = S(); return s && s.ralatDana ? s.ralatDana(p, n) : 'Wang (MYR) tidak mencukupi.'; }
  function patchBP(bp) { var o = {}; o[ctx.kunci] = bp; return o; }
  /** v17.49: laras Kedekatan Presiden; pulang patch (kosong jika tidak berkenaan). */
  function larasDekat(p, n) { if (!ctx.aktif(p) || sayaPresiden(p)) { return {}; } var bp = keadaan(p); bp.dekat = clamp((Number(bp.dekat) || 0) + n, 0, 100); return patchBP(bp); }
  function simpan(bp, kesan, log, patchLain) {
    if (log && log.nama) { log = JSON.parse(JSON.stringify(log)); log.nama = tr(log.nama); }
    var patch = {}; patch[ctx.kunci] = bp; if (patchLain) { Object.keys(patchLain).forEach(function (k) { patch[k] = patchLain[k]; }); }
    return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: patch, log: log || undefined });
  }

  /* ---- Lantikan oleh Presiden ---- */
  function tetapkanPengerusi(p, bp, c) {
    bp.pengerusi = { id: c.id, nama: c.nama, bahagian: c.bahagian, pemain: !!c.pemain };
    bp.wajib = negeriKecil(p) ? wajibKB(p, bp, c.id) : [];
  }

  function lantik(p, bp, sebab) {
    var ev = [], calon = senaraiCalon(p, bp, 'lantik' + p.tahun + (sebab || '')), rng = S().rngBerbenih(String(p.id) + ctx.kunci + '|pilih|' + p.tahun + '|' + (sebab || '')), menang;
    if (sayaPresiden(p)) {                                         // pemain ialah Presiden: pilih Pengerusi negeri sendiri
      bp.menunggu = 'pilih_pengerusi'; bp.calon = calon.filter(function (c) { return !c.pemain; }).slice(0, 6);
      bp.tahunLantik = p.tahun; bp.musimLantik = p.tahun; bp.sejak = idx(p);
      return { ev: [{ jenis: 'lantikan_negeri', mesej: 'Sebagai Presiden, anda perlu melantik Pengerusi Badan Perhubungan ' + namaNegeri(p) + ' daripada Ketua-Ketua Bahagian.' }] };
    }
    menang = calon.map(function (c) { return { c: c, n: c.skor + (rng() * 12 - 6) }; }).sort(function (a, b) { return b.n - a.n; })[0].c;
    var lama = bp.pengerusi, kedudukan = calon.findIndex(function (c) { return c.pemain; }) + 1;
    bp.sejarah = (bp.sejarah || []).concat([{ tahun: p.tahun, nama: menang.nama }]).slice(-6);
    tetapkanPengerusi(p, bp, menang); bp.tahunLantik = p.tahun; bp.musimLantik = p.tahun; bp.menunggu = null; bp.calon = [];
    if (menang.pemain) {
      mulaLantikAjk(p, bp, calon);
      ev.push({ jenis: 'lantikan_negeri', mesej: 'Presiden ' + namaPresiden(p) + ' melantik anda sebagai Pengerusi Badan Perhubungan UMNO ' + namaNegeri(p) + '. Anda juga menjadi ahli MKT secara ex-officio. ' + (negeriKecil(p) ? 'Semua Ketua Bahagian menjadi ahli wajib; anda boleh melantik AJK dari luar.' : 'Anda kini boleh melantik AJK daripada Ketua-Ketua Bahagian.') });
    } else {
      bp.ajk = ajkNpc(p, bp, menang.id);
      var pesan = lama && lama.pemain ? 'Anda tidak lagi dilantik sebagai Pengerusi.' : (layak(p) ? 'Anda berada di kedudukan #' + kedudukan + ' daripada ' + calon.length + ' Ketua Bahagian.' : 'Anda tidak layak kerana bukan Ketua Bahagian.');
      ev.push({ jenis: 'lantikan_negeri', mesej: 'Presiden ' + namaPresiden(p) + ' melantik ' + menang.nama + ' (' + menang.bahagian + ') sebagai Pengerusi Badan Perhubungan UMNO ' + namaNegeri(p) + '. ' + pesan });
    }
    return { ev: ev, menang: menang };
  }

  /** Sediakan senarai jawatan AJK yang pemain perlu isi. posts: [{jawatan, sumber:'kb'|'luar', pilihan}] */
  function mulaLantikAjk(p, bp, calon) {
    var kb = (calon || senaraiCalon(p, bp, 'ajk' + p.tahun)).filter(function (c) { return !c.pemain; });
    var posts = jawatanKB(p).map(function (j) { return { jawatan: j, sumber: 'kb', pilihan: false }; });
    posts = posts.concat(jawatanLuar(p).map(function (j) { return { jawatan: j, sumber: 'luar', pilihan: !negeriKecil(p) }; }));
    bp.menunggu = 'lantik_ajk'; bp.calon = kb; bp.luar = calonLuar(p, 'pemain' + p.tahun); bp.ajk = []; bp.posts = posts; bp.langkau = []; bp.sejak = idx(p);
    bp.wajib = negeriKecil(p) ? kb.map(function (c) { return { id: c.id, nama: c.nama, bahagian: c.bahagian }; }) : [];
  }

  /* ---- v7.43: Presiden melantik Pengerusi SEMUA negeri (bukan negeri sendiri sahaja) ---- */
  function kunciLain() { return ctx.kunci + 'Lain'; }
  function keadaanLain(p) { var o = p && p[kunciLain()]; return o && typeof o === 'object' ? o : { musim: 0, menunggu: [], ada: {} }; }
  function senaraiNegeriLain(p) { var sendiri = kunciNegeri(p), td = tiadaDi(p); return Object.keys(KEY_NAMA).filter(function (k) { return k !== sendiri && td.indexOf(k) < 0; }); }
  function simpanLain(lain, kesan, log) { var patch = {}; patch[kunciLain()] = lain; return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: patch, log: log || undefined }); }
  /** Calon Pengerusi bagi negeri lain: Ketua-Ketua Bahagian NPC negeri itu (skor menurun). */
  function calonNegeri(p, key, benih) {
    ctx.elakNama = {}; var n = BIL_BAHAGIAN[key], rng = S().rngBerbenih(String(p.id) + ctx.kunci + '|lain|' + key + '|' + benih), kolam = kolamBhg(p, true, KEY_NAMA[key]), out = [];
    for (var i = 0; i < n; i++) {
      out.push({ id: 'l' + (i + 1), nama: janaNama(rng, wanitaCtx(), 'bahagian'), bahagian: kolam[i] || ('Bahagian ' + (i + 1)), skor: Math.round((25 + rng() * 40) * 10) / 10 });
    }
    return out.sort(function (a, b) { return b.skor - a.skor; });
  }
  function pengerusiLain(p, key) {
    var lain = keadaanLain(p), a = lain.ada && lain.ada[key];
    if (a) { return a; }
    var c = calonNegeri(p, key, 'mula')[0]; return { id: c.id, nama: c.nama, bahagian: c.bahagian };
  }
  /** Senarai Pengerusi semua negeri (untuk paparan Struktur). */
  function senaraiPengerusiNegeri(p) {
    var td = tiadaDi(p); return Object.keys(KEY_NAMA).filter(function (k) { return td.indexOf(k) < 0; }).map(function (k) {
      var sendiri = k === kunciNegeri(p), b = sendiri ? keadaan(p).pengerusi : pengerusiLain(p, k);
      return { negeri: KEY_NAMA[k], nama: b.nama, bahagian: b.bahagian, pemain: !!(b && b.pemain), sendiri: sendiri };
    });
  }
  function sediaLain(p) {
    if (!sayaPresiden(p)) { return null; }
    var lain = keadaanLain(p);
    if (lain.musim === p.tahun) { return null; }
    lain.musim = p.tahun; lain.menunggu = senaraiNegeriLain(p); lain.ada = lain.ada || {}; lain.sejak = idx(p);
    simpanLain(lain);
    return { jenis: 'lantikan_negeri', mesej: 'Sebagai Presiden, anda juga perlu melantik Pengerusi Badan Perhubungan bagi ' + lain.menunggu.length + ' negeri lain.' };
  }
  function menungguLain(p) {
    var lain = keadaanLain(p), td = tiadaDi(p); if (lain.menunggu) { lain.menunggu = lain.menunggu.filter(function (k) { return td.indexOf(k) < 0; }); }   // simpanan lama
    if (!sayaPresiden(p) || !lain.menunggu || !lain.menunggu.length) { return null; }
    var key = lain.menunggu[0];
    return { jenis: 'pilih_negeri_lain', negeri: key, negeriNama: KEY_NAMA[key], baki: lain.menunggu.length, calon: calonNegeri(p, key, 'lantik' + lain.musim).slice(0, 6) };
  }
  function tetapLain(p, lain, key, c) {
    lain.ada[key] = { id: c.id, nama: c.nama, bahagian: c.bahagian, tahun: p.tahun };
    lain.menunggu = lain.menunggu.filter(function (k) { return k !== key; });
  }
  function pilihLain(id) {
    var p = S().loadPlayer(), m = p && menungguLain(p); if (!m) { return { ok: false, ralat: 'Tiada lantikan menunggu.' }; }
    var lain = keadaanLain(p), c = m.calon.filter(function (x) { return x.id === id; })[0] || m.calon[0];
    tetapLain(p, lain, m.negeri, c);
    var r = simpanLain(lain, { kesetiaan: { perwakilan: CONFIG.KESAN_LAIN } }, { tindakan: 'lantik_pengerusi_lain', nama: 'Melantik ' + c.nama + ' (Pengerusi ' + m.negeriNama + ')', peringkat: 'negeri' });
    return r.ok ? { ok: true, mesej: c.nama + ' dilantik sebagai Pengerusi Badan Perhubungan ' + m.negeriNama + '.' + (lain.menunggu.length ? ' ' + lain.menunggu.length + ' negeri lagi.' : ' Semua negeri selesai.') } : { ok: false, ralat: r.ralat };
  }
  function lantikSemuaLain() {
    var p = S().loadPlayer(), lain = keadaanLain(p), bil = 0;
    var td = tiadaDi(p); lain.menunggu = (lain.menunggu || []).filter(function (k) { return td.indexOf(k) < 0; });
    if (!sayaPresiden(p) || !lain.menunggu.length) { return { ok: false, ralat: 'Tiada lantikan menunggu.' }; }
    lain.menunggu.slice().forEach(function (k) { tetapLain(p, lain, k, calonNegeri(p, k, 'lantik' + lain.musim)[0]); bil++; });
    var r = simpanLain(lain, { kesetiaan: { perwakilan: CONFIG.KESAN_LAIN * bil } }, { tindakan: 'lantik_pengerusi_lain', nama: 'Melantik Pengerusi ' + bil + ' negeri (automatik)', peringkat: 'negeri' });
    return r.ok ? { ok: true, mesej: 'Pengerusi bagi ' + bil + ' negeri dilantik (calon terbaik).' } : { ok: false, ralat: r.ralat };
  }

  /** Denyut bulanan (dipanggil oleh Calendar.majuBulan). Pulang { peristiwa }. */
  function prosesBulan(opts) {
    opts = opts || {};
    var s = S(), p = s && s.loadPlayer(), ev = [];
    if (!p || p.tamat || !ctx.aktif(p)) { return { peristiwa: ev }; }
    var auto0 = autoLewat(p); if (auto0) { ev.push(auto0); p = s.loadPlayer(); }      // v14.30
    var bp = keadaan(p), rng = opts.rng || s.rngBerbenih(String(p.id) + ctx.kunci + '|negeriTick|' + p.tahun + '|' + p.bulan), kesan = {};
    var baru = (Number(p.bulan) === CONFIG.BULAN_LANTIK && tahunPemilihan(p) && bp.musimLantik !== p.tahun);
    var sej = (p.pru && p.pru.sejarah) || [], kalahBaru = sej.length > (bp.pruDilihat || 0) && sej[sej.length - 1].hasil === 'kalah';
    bp.pruDilihat = sej.length;
    if (baru) { ev = ev.concat(lantik(p, bp, '').ev); var el = sediaLain(p); if (el) { ev.push(el); } }
    else if (bp.pengerusi.pemain && !layak(p)) {                    // hilang jawatan Ketua Bahagian
      ev = ev.concat(gugur(p, bp, 'Anda tidak lagi memegang jawatan Ketua Bahagian, maka Presiden menamatkan lantikan anda sebagai Pengerusi.'));
    } else if (bp.pengerusi.pemain && (Number((p.kesetiaan || {}).perwakilan) || 0) < CONFIG.GUGUR_PERWAKILAN) {
      ev = ev.concat(gugur(p, bp, 'Sokongan Perwakilan anda jatuh di bawah ' + CONFIG.GUGUR_PERWAKILAN + '%. Presiden menggugurkan anda sebagai Pengerusi.'));
    } else if (bp.pengerusi.pemain && kalahBaru && rng() < CONFIG.GUGUR_KALAH) {
      ev = ev.concat(gugur(p, bp, 'Kekalahan anda dalam pilihan raya mengecewakan Presiden. Anda digugurkan sebagai Pengerusi.'));
    } else if (!bp.menunggu && rng() < CONFIG.PELUANG_GUGUR[tahap(p)]) {   // pertengahan penggal
      var sasarPemain = bp.pengerusi.pemain && skorPemain(p, bp) < 45 && rng() < 0.5;
      if (!bp.pengerusi.pemain || sasarPemain) { ev = ev.concat(gugur(p, bp, bp.pengerusi.pemain ? 'Presiden kurang yakin dengan prestasi anda dan menggantikan anda.' : bp.pengerusi.nama + ' meletak jawatan sebagai Pengerusi Badan Perhubungan ' + namaNegeri(p) + '.')); }
    }
    if (bp.pengerusi.pemain && !bp.menunggu) { kesan = { ip: CONFIG.BONUS_IP, kesetiaan: { ajk: CONFIG.BONUS_AJK } }; }
    if (bp.dekat > CONFIG.DEKAT_LANTAI) { bp.dekat = Math.max(CONFIG.DEKAT_LANTAI, bp.dekat - CONFIG.DEKAT_SUSUT); }
    simpan(bp, kesan, bp.pengerusi.pemain && !bp.menunggu ? { tindakan: 'pengerusi_negeri', nama: 'Elaun Pengerusi Badan Perhubungan Negeri', peringkat: 'negeri' } : null);
    return { peristiwa: ev };
  }

  function idx(p) { return Number(p.tahun) * 12 + Number(p.bulan); }
  function gugur(p, bp, mesej) {
    var lama = bp.pengerusi, calon = senaraiCalon(p, bp, 'ganti' + p.tahun + p.bulan).filter(function (c) { return !c.pemain && (!lama || c.id !== lama.id); });
    var ganti = calon[0];
    if (sayaPresiden(p)) {                                          // v14.30: tiada pop-up: calon terbaik dilantik sementara; boleh ditukar dalam kad bulan ini
      tetapkanPengerusi(p, bp, ganti); bp.tahunLantik = p.tahun; bp.ajk = ajkNpc(p, bp, ganti.id); bp.menunggu = null; bp.calon = []; bp.posts = [];
      bp.tukar = { hingga: idx(p) + 1, calon: calon.slice(0, 6) };
      return [{ jenis: 'lantikan_negeri', mesej: mesej + ' ' + ganti.nama + ' (' + labelBhg(p, ganti.bahagian) + ') dilantik sementara. Anda boleh menukarnya dalam kad Lantikan Negeri (tab Pemilihan) bulan ini.' }];
    }
    tetapkanPengerusi(p, bp, ganti); bp.tahunLantik = p.tahun; bp.ajk = ajkNpc(p, bp, ganti.id); bp.menunggu = null; bp.calon = []; bp.posts = [];
    return [{ jenis: 'lantikan_negeri', mesej: mesej + ' Presiden ' + namaPresiden(p) + ' melantik ' + ganti.nama + ' sebagai pengganti.' }];
  }

  /* ---- Lobi Presiden (pop-up selepas keputusan Bahagian) ---- */
  /** Pulang tawaran jika pemain Ketua Bahagian belum membuat keputusan lobi tahun ini; selain itu null. */
  function tawaranLobi(p) {
    p = p || (S() && S().loadPlayer());
    if (!p || p.tamat || !ctx.aktif(p) || sayaPresiden(p) || !layak(p) || !tahunPemilihan(p)) { return null; }
    var b = Number(p.bulan) || 1, bp = p[ctx.kunci] || {};
    if (b < CONFIG.BULAN_LOBI_MULA || b > CONFIG.BULAN_LOBI_TAMAT || bp.lobiTahun === p.tahun) { return null; }
    var W0 = ctx.sayap ? WN() : '', tajuk = ctx.sayap ? 'Anda Ketua ' + W0 + ' Bahagian ' + (p.bahagian || '') : 'Anda Ketua Bahagian ' + (p.bahagian || '');
    var nn = esc(namaNegeri(p));                                    // v8.0: nama negeri daripada data luar dilepaskan sebelum dimasukkan ke HTML
    var teks = ctx.sayap ? 'Keputusan pemilihan sayap Bahagian telah selesai. Sebagai Ketua ' + W0 + ' Bahagian, anda layak dilantik <b>Ketua ' + W0 + ' Negeri ' + nn + '</b>. Ketua ' + W0 + ' akan membuat lantikan selepas Perhimpunan Sayap (bulan 9).'
      : 'Keputusan pemilihan Bahagian telah selesai. Sebagai Ketua Bahagian, anda layak dilantik <b>Pengerusi Badan Perhubungan UMNO ' + nn + '</b>. Presiden akan membuat lantikan selepas PAU (bulan 9).';
    return { jenis: 'lobi', tajuk: tajuk, teks: teks, negeri: namaNegeri(p), dekat: bp.dekat === undefined ? 15 : bp.dekat, presiden: namaPresiden(p), bahagian: p.bahagian || '',
      pilihan: Object.keys(LOBI).map(function (k) {
        var L = LOBI[k], sebab = (Number(p.ap) || 0) < L.ap ? 'AP tidak mencukupi (perlu ' + L.ap + ').' : (L.myr && (Number(p.myr) || 0) < kos(p, L.myr) ? ralatDana(p, L.myr) : '');   // v8.0: tanda pilihan yang tidak mampu
        return { id: k, label: L.label, huraian: L.myr ? L.huraian.replace(/RM[\d,]+/, 'RM' + kos(p, L.myr).toLocaleString('ms-MY')) : L.huraian, boleh: !sebab, sebab: sebab };
      }) };
  }

  var DIALOG = {
    mengadap: ['"Duduklah, {nama}. Saya dengar bahagian anda bergerak dengan baik."', '"Selepas PAU nanti kita bincang soal negeri. Teruskan kerja akar umbi."'],
    mkt: ['"Ada orang MKT menyebut nama anda. Saya hargai usaha anda."', '"Jangan terlalu terburu-buru. Parti menilai kesetiaan."'],
    sumbangan: ['"Sumbangan anda untuk dana negeri saya catat."', '"Pastikan semua urusan mengikut peraturan parti."'],
    laporan: ['"Laporan prestasi bahagian anda kemas. Saya suka pemimpin yang berdata."', '"Statistik ahli dan kutipan yuran anda cemerlang."']
  };

  /** jenis: 'mengadap' | 'mkt' | 'sumbangan' | 'laporan' | 'tidak'. Pulang { ok, mesej, babak:[{siapa,teks}] }. */
  function lobi(jenis, opts) {
    opts = opts || {};
    var s = S(), p = s.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil.' }; }
    var of = tawaranLobi(p); if (!of) { return { ok: false, ralat: 'Tiada tawaran lobi sekarang.' }; }
    var bp = keadaan(p);
    if (jenis === 'tidak') {
      bp.lobiTahun = p.tahun;
      var r0 = simpan(bp, { reputasi: 1 }, { tindakan: 'lobi_negeri', nama: 'Tidak melobi Presiden (fokus bahagian)', peringkat: 'negeri' });
      return r0.ok ? { ok: true, mesej: 'Anda memilih fokus pada bahagian. Reputasi +1.', babak: [{ siapa: 'Anda', teks: 'Saya akan tumpukan kepada kerja bahagian.' }] } : { ok: false, ralat: r0.ralat };
    }
    var d = LOBI[jenis]; if (!d) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if ((Number(p.ap) || 0) < d.ap) { return { ok: false, ralat: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    if (d.myr && (Number(p.myr) || 0) < kos(p, d.myr)) { return { ok: false, ralat: ralatDana(p, d.myr) }; }   // v8.0: kos ikut tahap kesukaran
    var rng = opts.rng || s.rngBerbenih(String(p.id) + ctx.kunci + '|lobi|' + p.tahun + '|' + jenis), kesan = { ap: -d.ap, myr: -d.myr }, patch = {}, nota = '', babak = [];
    var nama = p.nama || 'Anda', baris = DIALOG[jenis][Math.floor(rng() * DIALOG[jenis].length)].replace('{nama}', nama);
    bp.dekat = clamp(bp.dekat + d.dekat, 0, 100); bp.lobiTahun = p.tahun;
    babak.push({ siapa: 'Anda', teks: jenis === 'mengadap' ? 'Saya datang menghadap Presiden untuk melaporkan perkembangan bahagian.' : jenis === 'mkt' ? 'Saya menemui beberapa pemimpin MKT untuk mendapatkan sokongan.' : jenis === 'sumbangan' ? 'Bahagian kami menyumbang kepada dana parti negeri.' : 'Saya membawa laporan prestasi bahagian untuk perhatian Presiden.' });
    babak.push({ siapa: 'Presiden ' + of.presiden, teks: baris });
    if (jenis === 'mkt' && rng() < 0.25) { kesan.reputasi = -3; nota = 'Ada pihak mengatakan anda terlalu berpolitik. Reputasi -3.'; }
    if (jenis === 'laporan') { bp.bonusTahun = p.tahun; bp.bonusSkor = 5; }
    if (jenis === 'sumbangan') {
      var ET = root.MyPolitikEtika || (typeof require === 'function' ? tryReq('./etika.js') : null);
      try {
        if (ET && ET.selepasAktiviti) {
          var h = ET.selepasAktiviti(p, { tahap: 'kelabu', risiko: 15, tambahRisiko: 4, modal: 0, perkara: 'Sumbangan besar kepada dana parti negeri bagi mempengaruhi lantikan Pengerusi', fasal: 'Fasal 20.13', berat: 1 }, { rng: rng });
          patch.etika = h.etika; if (h.mesej) { nota = h.mesej; }
        }
      } catch (e) { /* etika tidak tersedia: abaikan */ }
    }
    var r = simpan(bp, kesan, { tindakan: 'lobi_negeri', nama: 'Lobi Presiden: ' + d.label, peringkat: 'negeri' }, patch);
    if (!r.ok) { return { ok: false, ralat: r.ralat }; }
    if (nota) { babak.push({ siapa: 'Berita', teks: nota }); }
    return { ok: true, mesej: d.label + ': kedekatan kini ' + bp.dekat + '%.' + (nota ? ' ' + nota : ''), babak: babak };
  }

  /* ---- Tindakan pemain ---- */
  function dekatiPresiden() {
    var s = S(), p = s.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil.' }; }
    if (sayaPresiden(p)) { return { ok: false, ralat: 'Anda ialah Presiden.' }; }
    if (!layak(p)) { return { ok: false, ralat: 'Hanya Ketua Bahagian layak dilantik sebagai Pengerusi Badan Perhubungan Negeri.' }; }
    var bp = keadaan(p), kunci = p.tahun + '-' + p.bulan, kali = bp.dekatBulan && bp.dekatBulan.indexOf(kunci + ':') === 0 ? parseInt(bp.dekatBulan.split(':')[1], 10) : 0;
    if (kali >= CONFIG.DEKAT_MAKS_BULAN) { return { ok: false, ralat: 'Had ' + CONFIG.DEKAT_MAKS_BULAN + ' kali bulan ini telah dicapai.' }; }
    bp.dekat = clamp(bp.dekat + CONFIG.DEKAT_NAIK, 0, 100); bp.dekatBulan = kunci + ':' + (kali + 1);
    var r = s.applyEffects({ ap: -CONFIG.KOS_AP, myr: -CONFIG.KOS_MYR }, { kiraTindakan: true, patch: patchBP(bp), log: { tindakan: 'dekati_presiden', nama: 'Dekati Presiden ' + namaPresiden(p), peringkat: 'negeri' } });
    if (!r.ok) { return { ok: false, ralat: r.ralat }; }
    return { ok: true, mesej: 'Anda mendekati Presiden ' + namaPresiden(p) + '. Kedekatan kini ' + bp.dekat + '%.' };
  }

  /** Kuasa Pengerusi: lawatan | media | syor | runding. */
  function tindakan(id, mini) {                                       // v15.22: mini = hasil mini game rundingan (kos sudah dibayar dalam mini game)
    var s = S(), p = s.loadPlayer(), d = TINDAKAN[id]; if (!p || !d) { return { ok: false, ralat: 'Tindakan tidak sah.' }; }
    var bp = keadaan(p); if (!bp.pengerusi.pemain) { return { ok: false, ralat: 'Hanya Pengerusi Badan Perhubungan boleh melakukan ini.' }; }
    var tempoh = d.had === 'bulan' ? p.tahun + '-' + p.bulan : String(p.tahun);
    if (bp.guna[id] === tempoh) { return { ok: false, ralat: labelTindak(p, id) + ' sudah dilakukan ' + (d.had === 'bulan' ? 'bulan ini' : 'tahun ini') + '.' }; }
    var kesan = { ap: -d.ap, myr: -d.myr, ip: d.kesan.ip, reputasi: d.kesan.reputasi, kesetiaan: d.kesan.kesetiaan };
    if (mini) { bp.guna[id] = tempoh; var rm = simpan(bp, mini.tamat === 'berjaya' ? { ip: d.kesan.ip, reputasi: d.kesan.reputasi } : {}, { tindakan: 'tindakan_negeri', nama: labelTindak(p, id) + ' (mini game)', peringkat: 'negeri' }); return rm.ok ? { ok: true, mesej: mini.tamat === 'berjaya' ? d.mesej : 'Rundingan kerusi negeri tidak berjaya.' } : { ok: false, ralat: rm.ralat }; }
    if ((Number(p.ap) || 0) < d.ap) { return { ok: false, ralat: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    if (d.myr && (Number(p.myr) || 0) < kos(p, d.myr)) { return { ok: false, ralat: ralatDana(p, d.myr) }; }   // v8.0: kos ikut tahap kesukaran
    bp.guna[id] = tempoh;
    var r = simpan(bp, kesan, { tindakan: 'tindakan_negeri', nama: labelTindak(p, id), peringkat: 'negeri' });
    return r.ok ? { ok: true, mesej: d.mesej } : { ok: false, ralat: r.ralat };
  }

  function pilihPengerusi(id) {
    var s = S(), p = s.loadPlayer(), bp = p && keadaan(p);
    if (bp && !bp.menunggu && menungguLain(p)) { return pilihLain(id); }
    if (!bp || bp.menunggu !== 'pilih_pengerusi') { return { ok: false, ralat: 'Tiada lantikan menunggu.' }; }
    var c = (bp.calon || []).filter(function (x) { return x.id === id; })[0] || bp.calon[0];
    tetapkanPengerusi(p, bp, c); bp.menunggu = null; bp.calon = []; bp.ajk = ajkNpc(p, bp, c.id); bp.tahunLantik = p.tahun;
    var r = simpan(bp, { kesetiaan: { perwakilan: 2 } }, { tindakan: 'lantik_pengerusi', nama: 'Melantik ' + c.nama + ' (Pengerusi ' + namaNegeri(p) + ')', peringkat: 'negeri' });
    return r.ok ? { ok: true, mesej: c.nama + ' dilantik sebagai Pengerusi Badan Perhubungan ' + namaNegeri(p) + '.' } : { ok: false, ralat: r.ralat };
  }

  function kesanLantikan(c, sumber) {
    if (sumber === 'luar') { var k = KATEGORI_LUAR[c.kategori]; return k ? k.kesan : {}; }
    return { kesetiaan: { perwakilan: CONFIG.KESAN_AJK } };
  }
  function postBaki(bp) {
    return (bp.posts || []).filter(function (x) { return !bp.ajk.some(function (a) { return a.jawatan === x.jawatan; }) && (bp.langkau || []).indexOf(x.jawatan) < 0; });
  }

  /** Lantik AJK. (jawatan, id) manual; id '__langkau' langkau jawatan pilihan; tanpa argumen = automatik semua jawatan wajib. */
  function lantikAjk(jawatan, id) {
    var s = S(), p = s.loadPlayer(), bp = p && keadaan(p);
    if (!bp || bp.menunggu !== 'lantik_ajk') { return { ok: false, ralat: 'Tiada lantikan AJK menunggu.' }; }
    var baki = postBaki(bp), dipakai = bp.ajk.map(function (a) { return a.id; }), bil = 0, kesan = { kesetiaan: {}, reputasi: 0 };
    function gabung(k) { if (!k) { return; } if (k.reputasi) { kesan.reputasi += k.reputasi; } Object.keys(k.kesetiaan || {}).forEach(function (x) { kesan.kesetiaan[x] = (kesan.kesetiaan[x] || 0) + k.kesetiaan[x]; }); }
    if (id === '__langkau') {
      bp.langkau = (bp.langkau || []).concat([jawatan || (baki[0] && baki[0].jawatan)]);
    } else {
      var sasar = id ? baki.filter(function (x) { return x.jawatan === (jawatan || baki[0].jawatan); }) : baki.filter(function (x) { return !x.pilihan; });
      sasar.forEach(function (x) {
        var kolam = (x.sumber === 'luar' ? bp.luar : bp.calon) || [];
        var c = kolam.filter(function (y) { return (id ? y.id === id : true) && dipakai.indexOf(y.id) < 0; })[0];
        if (!c) { return; }
        bp.ajk.push({ jawatan: x.jawatan, id: c.id, nama: c.nama, bahagian: c.bahagian, kategori: c.kategori }); dipakai.push(c.id); bil++; gabung(kesanLantikan(c, x.sumber));
      });
      if (!bil && !id && !sasar.length) { bp.menunggu = null; bp.calon = []; bp.luar = []; var r0 = simpan(bp, {}); return r0.ok ? { ok: true, mesej: '0 AJK dilantik.', selesai: true } : { ok: false, ralat: r0.ralat }; }   // v17.58: hanya jawatan pilihan yang tinggal
      if (!bil) { return { ok: false, ralat: 'Calon tidak sah atau jawatan sudah diisi.' }; }
    }
    if (postBaki(bp).length === 0) { bp.menunggu = null; bp.calon = []; bp.luar = []; }
    else if (postBaki(bp).every(function (x) { return x.pilihan; }) && !id) { bp.menunggu = null; bp.calon = []; bp.luar = []; }   // automatik: jawatan pilihan ditinggalkan
    var r = simpan(bp, { kesetiaan: kesan.kesetiaan, reputasi: kesan.reputasi }, { tindakan: 'lantik_ajk', nama: 'Melantik ' + bil + ' AJK Badan Perhubungan', peringkat: 'negeri' });
    return r.ok ? { ok: true, mesej: id === '__langkau' ? 'Jawatan dilangkau.' : bil + ' AJK dilantik.', selesai: !bp.menunggu } : { ok: false, ralat: r.ralat };
  }

  /* ---- v14.30: Lantikan dalam satu senarai (tiada pop-up berantai) ---- */
  function ringkasC(c, sumber) { return { id: c.id, nama: c.nama, bahagian: c.bahagian, skor: c.skor, ringkas: sumber === 'luar' && KATEGORI_LUAR[c.kategori] ? KATEGORI_LUAR[c.kategori].label + ' · ' + KATEGORI_LUAR[c.kategori].ringkas : '' }; }
  /** null | { jenis:'pengerusi'|'ajk', baris:[{ kunci, label, calon:[...], lalai, pilihan, sendiri }] } */
  function senaraiLantikan(p) {
    p = p || (S() && S().loadPlayer()); if (!p || !ctx.aktif(p)) { return null; }
    var bp = p[ctx.kunci] || null, baris = [];
    if (bp && bp.menunggu === 'lantik_ajk') {
      var dipakai = bp.ajk.map(function (a) { return a.id; });
      postBaki(bp).forEach(function (x, i) {
        var kolam = ((x.sumber === 'luar' ? bp.luar : bp.calon) || []).filter(function (c) { return dipakai.indexOf(c.id) < 0; }).slice(0, 9);
        var lalai = x.pilihan ? '__langkau' : (kolam.filter(function (c) { return baris.every(function (b) { return b.lalai !== c.id; }); })[0] || {}).id || '';
        baris.push({ kunci: 'ajk:' + i, jawatan: x.jawatan, label: tr(x.jawatan), calon: kolam.map(function (c) { return ringkasC(c, x.sumber); }), lalai: lalai, pilihan: !!x.pilihan });
      });
      return baris.length ? { jenis: 'ajk', baris: baris } : null;
    }
    if (!sayaPresiden(p)) { return null; }
    if (bp && bp.menunggu === 'pilih_pengerusi' && (bp.calon || []).length) { baris.push({ kunci: 'sendiri', label: namaNegeri(p), calon: bp.calon.map(function (c) { return ringkasC(c); }), lalai: bp.calon[0].id, sendiri: true }); }
    else if (bp && bp.tukar && bp.tukar.hingga >= idx(p) && bp.pengerusi) {
      var ct = bp.tukar.calon.slice(); if (!ct.some(function (c) { return c.id === bp.pengerusi.id; })) { ct.unshift(bp.pengerusi); }
      baris.push({ kunci: 'tukar', label: namaNegeri(p), calon: ct.map(function (c) { return ringkasC(c); }), lalai: bp.pengerusi.id, sendiri: true, tukar: true });
    }
    var lain = keadaanLain(p), td = tiadaDi(p);
    (lain.menunggu || []).filter(function (k) { return td.indexOf(k) < 0; }).forEach(function (k) {
      var cl = calonNegeri(p, k, 'lantik' + lain.musim).slice(0, 6);
      if (cl.length) { baris.push({ kunci: 'n:' + k, label: KEY_NAMA[k], calon: cl.map(function (c) { return ringkasC(c); }), lalai: cl[0].id }); }
    });
    return baris.length ? { jenis: 'pengerusi', baris: baris } : null;
  }
  /** Sahkan semua lantikan dalam senarai. pilihan = { kunci: idCalon } (tiada = calon lalai / terbaik). */
  function sahkanLantikan(pilihan, auto) {
    var p = S().loadPlayer(), sl = senaraiLantikan(p); if (!sl) { return { ok: false, ralat: 'Tiada lantikan menunggu.' }; }
    pilihan = pilihan || {}; var dilantik = [], tPY = '';
    var bp = keadaan(p), kesan = { kesetiaan: {}, reputasi: 0 }, bil = 0, patchLain = null;
    function gabung(k) { if (!k) { return; } if (k.reputasi) { kesan.reputasi += k.reputasi; } Object.keys(k.kesetiaan || {}).forEach(function (x) { kesan.kesetiaan[x] = (kesan.kesetiaan[x] || 0) + k.kesetiaan[x]; }); }
    function cari(b) { var id = pilihan[b.kunci] || b.lalai; return id === '__langkau' ? '__langkau' : b.calon.filter(function (c) { return c.id === id; })[0] || b.calon.filter(function (c) { return c.id === b.lalai; })[0] || b.calon[0]; }
    if (sl.jenis === 'ajk') {
      var guna = bp.ajk.map(function (a) { return a.id; }), baki = postBaki(bp);
      sl.baris.forEach(function (b, i) {
        var x = baki[i], c = cari(b); if (!x) { return; }
        if (c === '__langkau' || !c) { if (x.pilihan || !c) { bp.langkau = (bp.langkau || []).concat([x.jawatan]); } return; }
        if (guna.indexOf(c.id) >= 0) { c = b.calon.filter(function (y) { return guna.indexOf(y.id) < 0; })[0]; if (!c) { return; } }   // calon sama dipilih dua kali: ambil calon lain
        var asli = ((x.sumber === 'luar' ? bp.luar : bp.calon) || []).filter(function (y) { return y.id === c.id; })[0] || c;
        bp.ajk.push({ jawatan: x.jawatan, id: asli.id, nama: asli.nama, bahagian: asli.bahagian, kategori: asli.kategori }); guna.push(asli.id); bil++; dilantik.push({ nama: asli.nama, jaw: x.jawatan, src: 'ajk', b: ctx.kunci }); gabung(kesanLantikan(asli, x.sumber));
      });
      bp.menunggu = null; bp.calon = []; bp.luar = [];
    } else {
      var lain = keadaanLain(p);
      sl.baris.forEach(function (b) {
        var c = cari(b); if (!c || c === '__langkau') { return; }
        if (b.kunci === 'sendiri') { tetapkanPengerusi(p, bp, c); bp.menunggu = null; bp.calon = []; bp.ajk = ajkNpc(p, bp, c.id); bp.tahunLantik = p.tahun; gabung({ kesetiaan: { perwakilan: 2 } }); bil++; dilantik.push({ nama: c.nama, jaw: 'Pengerusi', src: 'peng', b: ctx.kunci }); }
        else if (b.kunci === 'tukar') { if (c.id !== bp.pengerusi.id) { tetapkanPengerusi(p, bp, c); bp.ajk = ajkNpc(p, bp, c.id); bil++; dilantik.push({ nama: c.nama, jaw: 'Pengerusi', src: 'peng', b: ctx.kunci }); } bp.tukar = null; }
        else { tetapLain(p, lain, b.kunci.slice(2), c); gabung({ kesetiaan: { perwakilan: CONFIG.KESAN_LAIN } }); bil++; dilantik.push({ nama: c.nama, jaw: b.kunci.slice(2), src: 'lain', b: ctx.kunci }); }
      });
      patchLain = {}; patchLain[kunciLain()] = lain;
    }
    var r = simpan(bp, { kesetiaan: kesan.kesetiaan, reputasi: kesan.reputasi }, { tindakan: sl.jenis === 'ajk' ? 'lantik_ajk' : 'lantik_pengerusi', nama: (auto ? 'Lantikan automatik: ' : 'Mengesahkan ') + bil + (sl.jenis === 'ajk' ? ' AJK Badan Perhubungan' : ' lantikan negeri'), peringkat: 'negeri' }, patchLain);
    if (r.ok && PY() && !auto) { tPY = PY().rekod(dilantik); }   // v17.53
    return r.ok ? { ok: true, mesej: (auto ? 'Calon terbaik dilantik secara automatik: ' : '') + bil + (sl.jenis === 'ajk' ? ' AJK dilantik.' : ' lantikan negeri disahkan.') + (tPY ? ' ' + tPY : ''), bil: bil } : { ok: false, ralat: r.ralat };
  }
  /** Lantikan yang belum disahkan selepas bulan ia dibuka: lantik calon terbaik secara automatik. */
  function autoLewat(p) {
    var bp = p[ctx.kunci] || {}, lain = keadaanLain(p), kini = idx(p);
    var lewat = (bp.menunggu && bp.sejak && bp.sejak < kini) || (sayaPresiden(p) && lain.menunggu && lain.menunggu.length && lain.sejak && lain.sejak < kini);
    if (bp.tukar && bp.tukar.hingga < kini) { bp.tukar = null; }
    if (!lewat || !senaraiLantikan(p)) { return null; }
    var r = sahkanLantikan({}, true); return r.ok ? { jenis: 'lantikan_negeri', mesej: tr(r.mesej) } : null;
  }

  /** Keputusan menunggu pemain (untuk pop-up): null | { jenis, jawatan?, sumber?, pilihan?, calon[] }. */
  function menunggu(p) {
    p = p || (S() && S().loadPlayer()); if (!p || !p[ctx.kunci] || !ctx.aktif(p)) { return null; }
    var bp = p[ctx.kunci];
    if (!bp.menunggu) { return menungguLain(p); }                    // v7.43: Presiden: negeri lain
    if (bp.menunggu === 'pilih_pengerusi') { return { jenis: 'pilih_pengerusi', calon: bp.calon || [] }; }
    if (bp.menunggu === 'lantik_ajk') {
      var x = postBaki(bp)[0]; if (!x) { return null; }
      var dipakai = bp.ajk.map(function (a) { return a.id; });
      var kolam = (x.sumber === 'luar' ? bp.luar : bp.calon) || [];
      return { jenis: 'lantik_ajk', jawatan: x.jawatan, tajukJawatan: tr(x.jawatan), sumber: x.sumber, pilihan: !!x.pilihan, wajibKecil: negeriKecil(p),
        calon: kolam.filter(function (c) { return dipakai.indexOf(c.id) < 0; }).slice(0, 9).map(function (c) {
          return { id: c.id, nama: c.nama, bahagian: c.bahagian, skor: c.skor, kategori: c.kategori, ringkas: x.sumber === 'luar' && KATEGORI_LUAR[c.kategori] ? KATEGORI_LUAR[c.kategori].label + ' · ' + KATEGORI_LUAR[c.kategori].ringkas : 'Perwakilan +1' }; }) };
    }
    return null;
  }

  /** Ringkasan status untuk UI. */
  function status(p) {
    var bp = keadaan(p), calon = senaraiCalon(p, bp, 'lantik' + bp.tahunLantik), kedudukan = calon.findIndex(function (c) { return c.pemain; }) + 1;
    return { bp: bp, presiden: namaPresiden(p), layak: layak(p), skor: layak(p) ? skorPemain(p, bp) : null, kedudukan: kedudukan, jumlah: calon.length, kecil: negeriKecil(p),
      sayaPengerusi: !!(bp.pengerusi && bp.pengerusi.pemain), sayaPresiden: sayaPresiden(p), negeri: namaNegeri(p) };
  }

  /** Blok untuk paparan Struktur Organisasi (Pengerusi + AJK + ahli wajib). */
  function htmlStruktur(p) {
    if (!p || !ctx.aktif(p)) { return ''; }
    var st = status(p), bp = st.bp;
    function baris(j, nama, bhg, anda) { return '<div class="org-baris' + (anda ? ' is-anda' : '') + '"><span>' + esc(j) + '</span><span>' + esc(nama) + (anda ? ' (anda)' : '') + (bhg ? ' &middot; ' + esc(labelBhg(p, bhg)) : '') + '</span></div>'; }
    var h = '<div class="org-peringkat"><h3>Badan Perhubungan ' + esc(st.negeri) + '</h3>';
    h += baris('Pengerusi', bp.pengerusi.nama, bp.pengerusi.bahagian, !!bp.pengerusi.pemain);   // baris Presiden/Ketua sayap pusat tidak dipaparkan di sini (ada di Peringkat Pusat)
    if (bp.ajk && bp.ajk.length) { h += '<details class="org-ajk"><summary>AJK Badan Perhubungan (' + bp.ajk.length + ' orang)</summary>' + bp.ajk.map(function (a) { return baris(a.jawatan, a.nama, a.bahagian, false); }).join('') + '</details>'; }
    if (bp.wajib && bp.wajib.length) { h += '<details class="org-ajk"><summary>Ahli wajib: Ketua Bahagian (' + bp.wajib.length + ')</summary>' + bp.wajib.map(function (a) { return baris('Ketua Bahagian', a.nama, a.bahagian, false); }).join('') + '</details>'; }
    return tr(h + '</div>');
  }

  /** Senarai Pengerusi semua negeri: dipaparkan di bawah Peringkat Pusat (hanya jika pemain Presiden/Ketua sayap pusat). */
  function htmlPusat(p) {
    if (!p || !ctx.aktif(p) || !sayaPresiden(p)) { return ''; }
    var sp = senaraiPengerusiNegeri(p);
    function baris(j, nama, bhg, anda) { return '<div class="org-baris' + (anda ? ' is-anda' : '') + '"><span>' + esc(j) + '</span><span>' + esc(nama) + (anda ? ' (anda)' : '') + (bhg ? ' &middot; ' + esc(labelBhg(p, bhg)) : '') + '</span></div>'; }
    return tr('<details class="org-ajk"><summary>' + (ctx.sayap ? 'Ketua ' + NAMA_SAYAP[p.sayap] + ' Negeri' : 'Pengerusi Badan Perhubungan') + ' semua negeri (' + sp.length + ')</summary>' + sp.map(function (x) { return baris(x.negeri, x.nama, x.bahagian, x.pemain); }).join('') + '</details>');
  }

  function htmlKad(p) {
    if (!p || !ctx.aktif(p)) { return ''; }
    var st = status(p), bp = st.bp;
    var sl = senaraiLantikan(p);
    if (!(st.layak && !st.sayaPresiden) && !menunggu(p) && !st.sayaPengerusi && !sl) { return ''; }      // v7.40: tiada tindakan untuk pemain: kad disembunyikan (maklumat ada dalam Struktur)
    var h = '<div class="card pp-negeri" data-b="' + ctx.id + '"><h3>Badan Perhubungan UMNO ' + esc(st.negeri) + '</h3>';
    h += '<p class="note">Pengerusi: ' + esc(bp.pengerusi.nama) + (bp.pengerusi.pemain ? ' (anda)' : '') + '. Senarai penuh pemimpin ada dalam <b>Struktur</b>.</p>';
    if (st.layak && !st.sayaPresiden) {
      h += '<div class="kv"><span>Kedekatan dengan Presiden</span><b>' + bp.dekat + '%</b></div><div class="rv-m"><i class="a" style="width:' + bp.dekat + '%"></i><i class="b" style="width:' + (100 - bp.dekat) + '%"></i></div>';
      h += st.sayaPengerusi ? '<div class="kv"><span>Skor prestasi anda</span><b>' + st.skor + (st.skor < 45 ? ' ⚠️' : '') + '</b></div><p class="note">Skor di bawah 45 berisiko digugurkan pada pertengahan penggal. Kedekatan menyumbang 45% skor.</p>'   // v15.21: Pengerusi: bukan kedudukan calon
        : '<div class="kv"><span>Kedudukan anda</span><b>#' + st.kedudukan + ' / ' + st.jumlah + ' Ketua Bahagian (skor ' + st.skor + ')</b></div>';
      if (tawaranLobi(p)) { h += '<button type="button" class="btn btn--gold" data-act="lobi-presiden" data-b="' + ctx.id + '">Lobi Presiden</button> '; }
      h += '<button type="button" class="btn btn--gold" data-act="dekati-presiden" data-b="' + ctx.id + '">Dekati Presiden (' + CONFIG.KOS_AP + ' AP, RM ' + kos(p, CONFIG.KOS_MYR).toLocaleString('ms-MY') + ')</button>';
    } else if (!st.sayaPresiden) { h += '<p class="note">Anda belum layak dilantik: hanya <b>Ketua Bahagian</b> negeri ini layak menjadi Pengerusi.</p>'; }
    if (sl) {                                                          // v14.30: satu senarai lantikan, sahkan sekali
      var tajukSl = sl.jenis === 'ajk' ? 'Lantikan AJK Badan Perhubungan' : sl.baris.some(function (b) { return b.tukar; }) && sl.baris.length === 1 ? 'Pengganti Pengerusi Badan Perhubungan' : 'Lantikan Pengerusi Badan Perhubungan Negeri';
      h += '<div class="ng-senarai"><h4>🏛️ <span>' + esc(tajukSl) + '</span>' + (sl.jenis === 'ajk' || sl.baris.length === 1 ? ' <span data-i18n-skip>' + esc(st.negeri) + '</span>' : '') + ' <span class="chip-kira">' + sl.baris.length + '</span></h4><p class="note">' + (sl.jenis === 'ajk' ? 'Calon terbaik sudah dipilih untuk setiap jawatan. Tukar mana-mana yang anda mahu, kemudian sahkan sekali.' : sl.baris.length === 1 && sl.baris[0].tukar ? 'Calon terbaik telah dilantik sementara. Tukar jika mahu, kemudian sahkan.' : 'Calon terbaik sudah dipilih untuk setiap negeri. Tukar mana-mana yang anda mahu, kemudian sahkan sekali.') + '</p>' + (PY() ? '<p class="note">🟢 <span>Penyokong anda</span> · 🟡 <span>Atas pagar</span> · 🔴 <span>Penyokong lawan</span></p><div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0"><button type="button" class="btn btn--sm btn--ghost" data-pys="tapis:kami">🟢 <span>Penyokong dahulu</span></button><button type="button" class="btn btn--sm btn--ghost" data-pys="tapis:cekap">⭐ <span>Paling cekap dahulu</span></button><button type="button" class="btn btn--sm btn--ghost" data-pys="tapis:imbang">⚖️ <span>Seimbang</span></button></div>' : '') + '<table class="ng-jadual"><tbody>';
      sl.baris.forEach(function (b) {
        var ops = (b.pilihan ? '<option value="__langkau"' + (b.lalai === '__langkau' ? ' selected' : '') + '>Langkau (tidak diisi)</option>' : '') + b.calon.map(function (c, i) {
          var sf = PY() ? PY().sifat(p, c.nama) : null;
          return '<option value="' + esc(c.id) + '"' + (c.id === b.lalai ? ' selected' : '') + (sf ? ' data-s="' + sf.setia + '" data-c="' + sf.cekap + '"' : '') + ' data-i18n-skip>' + (sf ? sf.ikon + ' ' : '') + esc(c.nama + ' · ' + labelBhg(p, c.bahagian)) + (c.skor != null ? ' · ' + Math.round(c.skor) : '') + (i === 0 && !b.tukar ? ' ★' : '') + '</option>';
        }).join('');
        h += '<tr><th>' + (b.sendiri ? '★ ' : '') + '<span>' + esc(b.label) + '</span></th><td><select data-ngp="' + esc(b.kunci) + '" data-b="' + ctx.id + '">' + ops + '</select></td></tr>';
      });
      h += '</tbody></table><button type="button" class="btn btn--primary" data-act="negeri-sahkan" data-b="' + ctx.id + '" style="margin-top:.5rem">✅ <span>Sahkan ' + sl.baris.length + ' lantikan</span></button>' +
        (sl.baris.some(function (b) { return b.tukar; }) ? '' : '<p class="note">Jika tidak disahkan bulan ini, calon terbaik dilantik secara automatik bulan depan.</p>') + '</div>';
    }
    if (st.sayaPengerusi) {
      h += '<p class="note" style="margin-top:.6rem"><b>Kuasa Pengerusi</b> (ex-officio MKT; +' + CONFIG.BONUS_IP + ' IP dan +' + CONFIG.BONUS_AJK + ' sokongan AJK sebulan)</p><div class="pp-negeri__tindak">' + Object.keys(TINDAKAN).map(function (k) {
        var d = TINDAKAN[k], guna = bp.guna[k] === (d.had === 'bulan' ? p.tahun + '-' + p.bulan : String(p.tahun));
        return '<button type="button" class="btn btn--ghost" data-act="negeri-tindak" data-b="' + ctx.id + '" data-id="' + k + '"' + (guna ? ' disabled' : '') + '>' + esc(labelTindak(p, k)) + '<small> ' + d.ap + ' AP' + (d.myr ? ', RM ' + kos(p, d.myr).toLocaleString('ms-MY') : '') + (d.had === 'bulan' ? ' &middot; sebulan' : ' &middot; setahun') + '</small></button>'; }).join(' ') + '</div>';
    }
    return tr(h + '</div>');
  }

  /** v15.21: lencana Profil bagi Pengerusi Badan Perhubungan / Ketua Sayap Negeri (pemain). */
  /** v15.24: data lencana untuk disusun ikut pangkat (Pengerusi = ex-officio MKT pangkat 8; Ketua Sayap Negeri pangkat 6, js/jawatan.js). */
  function lencanaData(p) {
    if (!p || !ctx.aktif(p)) { return null; } var bp = p[ctx.kunci]; if (!bp || !bp.pengerusi || !bp.pengerusi.pemain) { return null; }
    return { inner: '<span class="bo-teks"><span>' + esc(tr('Pengerusi Badan Perhubungan')) + '</span> <span data-i18n-skip>' + esc(namaNegeri(p)) + '</span></span>', kelas: 'mt', pangkat: ctx.sayap ? 6 : 8, title: 'ex-officio' };
  }
  function lencanaHTML(p) {
    if (!p || !ctx.aktif(p)) { return ''; } var bp = p[ctx.kunci]; if (!bp || !bp.pengerusi || !bp.pengerusi.pemain) { return ''; }
    return ' <span class="badge-office badge-office--mt" title="ex-officio"><span class="bo-teks"><span>' + esc(tr('Pengerusi Badan Perhubungan')) + '</span> <span data-i18n-skip>' + esc(namaNegeri(p)) + '</span></span></span>';   // v15.23: satu anak flex (dahulu "Pera k" terpotong)
  }
  var API = { larasDekat: larasDekat, CONFIG: CONFIG, LOBI: LOBI, TINDAKAN: TINDAKAN, prosesBulan: prosesBulan, tawaranLobi: tawaranLobi, lobi: lobi, dekatiPresiden: dekatiPresiden, tindakan: tindakan,
    pilihPengerusi: pilihPengerusi, lantikSemuaLain: lantikSemuaLain, senaraiLantikan: senaraiLantikan, sahkanLantikan: sahkanLantikan, lantikAjk: lantikAjk, menunggu: menunggu, status: status, htmlKad: htmlKad, lencanaHTML: lencanaHTML, lencanaData: lencanaData, htmlStruktur: htmlStruktur, htmlPusat: htmlPusat, senaraiPengerusiNegeri: senaraiPengerusiNegeri, layak: layak, negeriKecil: negeriKecil, namaNegeri: namaNegeri,
    _senaraiCalon: senaraiCalon, _keadaan: keadaan, _bil: bilBahagian, id: ctx.id, aktif: ctx.aktif, tr: tr };
  if (ctx.sayap) {
    ['prosesBulan', 'tawaranLobi', 'lobi', 'dekatiPresiden', 'tindakan', 'pilihPengerusi', 'lantikAjk', 'menunggu', 'sahkanLantikan'].forEach(function (k) { var f = API[k]; API[k] = function () { return trObj(f.apply(null, arguments)); }; });
  }
  return API;
  }

  /* v11.2: tiada Badan Perhubungan negeri untuk parti Sarawak (PBB, PRS, SUPP, PDP); parti itu sendiri bertaraf negeri. */
  function partiSW(p) { return !!p && /^(PBB|PRS|SUPP|PDP|PSB|BERSAMA)$/.test(p.parti || ''); }   // v16.15: BERSAMA tiada Badan Perhubungan
  var CTX_INDUK = { id: 'induk', kunci: 'negeriBP', sayap: false, aktif: function (p) { return !partiSW(p) && !serantau(p); }, kodKB: function () { return 'ketua_bahagian'; }, kodPemberi: function () { return 'presiden'; } };
  var CTX_SAYAP = { id: 'sayap', kunci: 'negeriSayap', sayap: true, aktif: function (p) { return !!p && !partiSW(p) && !serantau(p) && NAMA_SAYAP[p.sayap] !== undefined; },
    kodKB: function (p) { return 'sayap_bahagian_' + p.sayap; }, kodPemberi: function (p) { return 'sayap_pusat_' + p.sayap; } };
  var induk = bina(CTX_INDUK), sayap = bina(CTX_SAYAP), prosesInduk = induk.prosesBulan;
  induk.prosesBulan = function (o) { var a = prosesInduk(o), b2 = sayap.prosesBulan(o); return { peristiwa: (a.peristiwa || []).concat(b2.peristiwa || []) }; };
  induk.sayap = sayap;
  induk.setSumberBahagian = function (fn) { SUMBER_BHG = fn; };
  induk.serantau = serantau; induk.tiadaDi = tiadaDi;
  return induk;
});
