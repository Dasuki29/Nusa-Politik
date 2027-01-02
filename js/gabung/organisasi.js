/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/organisasi.js */
;/* ==========================================================================
   Nusa Politik — js/organisasi.js   (v6.0)
   Struktur organisasi: Ketua -> Naib Ketua -> AJK, bagi Induk dan setiap Sayap,
   di tiga peringkat (Cawangan, Bahagian, Pusat). Modul PAPARAN sahaja: tidak mengubah
   profil pemain. Nama NPC dijana berbenih (sama setiap kali dibuka).

   Andaian (laras dalam CONFIG):
     - Bilangan AJK Induk mengikut data.js: Cawangan 7, Bahagian 15, Pusat (Ahli MKT) 25.
       (Cadangan pengguna bagi Pusat ialah 22; angka lalai kekal 25 kerana kerusi ahli_mkt
        dalam permainan ialah 25. Tukar CONFIG.AJK.pusat untuk 22 - hanya paparan.)
     - Sayap meniru struktur Induk (bilangan AJK sama).
     - Jawatan Ketua sayap sahaja boleh dipegang pemain; Naib Ketua dan AJK sayap ialah NPC.
   v13.20 (mockup "Satu Senarai Nama NPC", dipersetujui): daftar pemegang jawatan p.npc.nama[kunci] mengatasi nama berbenih.
     Kunci: "<peringkat>|<induk|sayap>|<ketua|timbalan|naib|ajk|peg|tambahan>[|indeks]". Pemilihan (election.js) membaca dan mengemas kini daftar ini,
     supaya Struktur, calon pemilihan, pencabar dan lantikan memakai nama yang sama.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikOrganisasi = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  var D = root.MyPolitikData || (typeof module === 'object' && typeof require === 'function' ? require('./data.js') : null);
  var SY = root.MyPolitikSayap || (typeof module === 'object' && typeof require === 'function' ? require('./sayap.js') : null);

  var CONFIG = { AJK: { cawangan: 15, bahagian: 20, pusat: 25 }, AJK_SAYAP: { cawangan: 7, bahagian: 15, pusat: 20 },   // v13.4: ikut Perlembagaan UMNO 2025 (Fasal 9.2.7, 15.1.7, 18.1.7) dan Peraturan sayap (5.1.7, 12.3.7, 17.1.7)
    LANTIKAN: { cawangan: 6, bahagian: 12, pusat: 13 }, LANTIKAN_SAYAP: { cawangan: 3, bahagian: 3, pusat: 5 } };   // v13.4: AJK lantikan Ketua (Fasal 9.2.8, 15.1.8, 18.1.8; Peraturan sayap 5.1.8, 12.3.8, 17.1.8)
  var PERINGKAT = ['cawangan', 'bahagian', 'pusat'];
  var LABEL = { cawangan: 'Peringkat Cawangan', bahagian: 'Peringkat Bahagian', pusat: 'Peringkat Pusat' };
  var NAMA_SAYAP = { pemuda: 'Pemuda', puteri: 'Puteri', wanita: 'Wanita', putera: 'Putera' };
  var PENERANGAN = {
    pemuda: 'Lelaki muda (sehingga 40 tahun).',
    puteri: 'Perempuan muda (sehingga 35 tahun).',
    wanita: 'Perempuan dewasa dan warga emas (36 tahun ke atas).',
    putera: 'Lelaki muda (bawah 30 tahun; MIC dan PPP sahaja).'
  };

  function sufiks(peringkat) { return peringkat === 'pusat' ? '' : ' ' + (peringkat === 'cawangan' ? 'Cawangan' : 'Bahagian'); }

  /** Tajuk jawatan tiga lapis bagi sesuatu peringkat. */
  function tajuk(peringkat, sayap) {
    if (!sayap) {
      return peringkat === 'cawangan' ? { ketua: 'Ketua Cawangan', naib: 'Timbalan Ketua Cawangan', ajk: 'AJK Cawangan' }      // v13.4: Fasal 18.1.2
        : peringkat === 'bahagian' ? { ketua: 'Ketua Bahagian', timbalan: 'Timbalan Ketua Bahagian', naib: 'Naib Ketua Bahagian', ajk: 'AJK Bahagian' }
        : { ketua: 'Presiden', naib: 'Timbalan Presiden', ajk: 'Ahli MKT' };
    }
    var N = NAMA_SAYAP[sayap], s = sufiks(peringkat);
    return { ketua: 'Ketua ' + N + s, naib: 'Naib Ketua ' + N + s, ajk: 'AJK ' + N + (peringkat === 'pusat' ? ' Pusat' : s) };
  }

  function umno(p) { return !p || !p.parti || p.parti === 'UMNO'; }
  function benih(p) { return String((p && (p.benih || p.seed || p.cawanganId || p.cawangan)) || 'nusa') + '|org'; }

  var konteksNama = { sayap: null, elak: null };   // v15.05: sayap (generasi nama) dan elak pendua bagi satu blok Struktur
  function nama(rng, jantina, tahap, opts) { var o = Object.assign({ sayap: konteksNama.sayap, elak: konteksNama.elak }, opts || {}); return D && D.janaNama ? D.janaNama(rng, jantina, tahap, o) : 'Pemimpin NPC'; }
  /** v11.3: gelaran Sarawak bagi jawatan Pusat PBB (Pehin Sri > Datuk Patinggi > Datuk Amar > Datuk) dan etnik ikut blok. */
  function gelaranPBB(j, sayap, ahli) {
    if (ahli) { return null; }
    if (sayap) { return /^Ketua (Wanita|Pemuda)$/.test(j) ? 'dato' : 'bahagian'; }
    if (j === 'Yang Dipertua / Presiden') { return 'pehin'; }
    if (/^Timbalan Yang Dipertua|^Naib Yang Dipertua Kanan/.test(j)) { return 'patinggi'; }
    if (/^Naib Yang Dipertua|^Setiausaha Agung$|^Bendahari Agung$|^Pengerusi Tetap$/.test(j)) { return 'amar'; }
    return 'bahagian';                                    // jawatan lain: sebahagian bergelar Datuk
  }
  function etnikPBB(j, rng) { return /\(Pesaka\)|Pesaka\)/.test(j) ? 'dayak' : /Bumiputera\)/.test(j) ? 'melayu' : (rng() < 0.3 ? 'dayak' : 'melayu'); }
  /** v8.24: tahap gelaran NPC: Pusat induk = Tan Sri; Ketua/Naib sayap Pusat = Dato'; Bahagian = sebahagian Dato'; AJK dan Cawangan tiada. */
  function tahapGelaran(peringkat, sayap, slot) {
    if (slot === 'ajk') { return null; }
    if (peringkat === 'pusat') { return sayap ? 'dato' : 'tan'; }
    return peringkat === 'bahagian' ? 'bahagian' : null;
  }

  function pemegang(p, kod) {
    var senarai = (p && p.jawatanList) || [];
    for (var i = 0; i < senarai.length; i++) { if (senarai[i].kod === kod) { return true; } }
    return false;
  }

  /** Kod jawatan katalog yang sepadan dengan slot Ketua / Naib / AJK. */
  function kodSlot(peringkat, sayap, slot) {
    if (sayap) { return slot === 'ketua' ? 'sayap_' + peringkat + '_' + sayap : (slot === 'naib' || slot === 'ajk') ? 'sayap_' + slot + '_' + peringkat + '_' + sayap : null; }
    var peta = {
      cawangan: { ketua: 'ketua_cawangan', naib: 'naib_ketua_cawangan', ajk: 'ajk_cawangan' },
      bahagian: { ketua: 'ketua_bahagian', timbalan: 'timbalan_ketua_bahagian', naib: 'naib_ketua_bahagian', ajk: 'ajk_bahagian' },
      pusat:    { ketua: 'presiden', naib: 'timbalan_presiden', ajk: 'ahli_mkt' }
    };
    return peta[peringkat][slot];
  }

  function jantinaSlot(sayap, rng) { return sayap === 'pemuda' || sayap === 'putera' ? 'L' : sayap ? 'P' : (rng() < 0.7 ? 'L' : 'P'); }


  /* v10.6: struktur Peringkat Pusat PBB (Majlis Tertinggi, Pergerakan Wanita, Pergerakan Pemuda) mengikut gambar rujukan pengguna.
     Hanya jawatan dan bilangan (nama pemimpin ialah watak simulasi). ANDAIAN: bilangan Ahli MT Dilantik (Pesaka), Ahli MT Dipilih Wanita (Pesaka) dan Ahli JK Pemuda
     tidak kelihatan penuh dalam gambar, jadi dianggar (3, 5 dan 11). kod = jawatan katalog permainan yang dipegang pemain (jika ada). */
  var STRUKTUR_PBB = {
    induk: [
      { j: 'Yang Dipertua / Presiden', n: 1, kod: 'presiden' }, { j: 'Pengerusi Tetap', n: 1 }, { j: 'Timbalan Yang Dipertua', n: 2, kod: 'timbalan_presiden' },
      { j: 'Naib Yang Dipertua Kanan', n: 2 }, { j: 'Naib Yang Dipertua (Pesaka)', n: 3, kod: 'naib_presiden' }, { j: 'Naib Yang Dipertua (Bumiputera)', n: 4 },
      { j: 'Setiausaha Agung', n: 1 }, { j: 'Timbalan Setiausaha Agung', n: 1 }, { j: 'Penolong Setiausaha Agung', n: 5 }, { j: 'Bendahari Agung', n: 1 }, { j: 'Timbalan Bendahari Agung', n: 1 },
      { j: 'Ketua Penerangan', n: 1 }, { j: 'Timbalan Ketua Penerangan', n: 1 }, { j: 'Penasihat Undang-Undang', n: 1 }, { j: 'Setiausaha Eksekutif', n: 1 },
      { j: 'Ahli Majlis Tertinggi (Terpilih)', n: 21, kod: 'ahli_mkt', ahli: true }, { j: 'Ahli Majlis Tertinggi (Dilantik, Bumiputera)', n: 9, ahli: true }, { j: 'Ahli Majlis Tertinggi (Dilantik, Pesaka)', n: 3, ahli: true },
      { j: 'Wakil Majlis Tertinggi Pergerakan Wanita', n: 5, ahli: true, jantina: 'P' }, { j: 'Wakil Majlis Tertinggi Pergerakan Pemuda', n: 5, ahli: true, jantina: 'L' }
    ],
    wanita: [
      { j: 'Ketua Wanita', n: 1, kod: 'sayap_pusat_wanita' }, { j: 'Timbalan Ketua Wanita', n: 2 }, { j: 'Naib Ketua Wanita', n: 3, kod: 'sayap_naib_pusat_wanita' }, { j: 'Setiausaha', n: 1 },
      { j: 'Penolong Setiausaha', n: 2 }, { j: 'Bendahari', n: 1 }, { j: 'Penolong Bendahari', n: 1 }, { j: 'Ketua Penerangan', n: 1 }, { j: 'Penolong Ketua Penerangan', n: 1 },
      { j: 'Ahli Majlis Tertinggi Wanita (Dipilih, Bumiputera)', n: 12, kod: 'sayap_ajk_pusat_wanita', ahli: true }, { j: 'Ahli Majlis Tertinggi Wanita (Dipilih, Pesaka)', n: 5, ahli: true }
    ],
    pemuda: [
      { j: 'Ketua Pemuda', n: 1, kod: 'sayap_pusat_pemuda' }, { j: 'Timbalan Ketua Pemuda', n: 2 }, { j: 'Naib Ketua Pemuda', n: 3, kod: 'sayap_naib_pusat_pemuda' }, { j: 'Setiausaha', n: 1 },
      { j: 'Penolong Setiausaha', n: 2 }, { j: 'Bendahari', n: 1 }, { j: 'Penolong Bendahari', n: 1 }, { j: 'Ketua Penerangan', n: 1 }, { j: 'Penolong Ketua Penerangan', n: 1 },
      { j: 'Setiausaha Kerja', n: 2 }, { j: 'Ahli Jawatankuasa Pemuda (Terpilih)', n: 11, kod: 'sayap_ajk_pusat_pemuda', ahli: true }
    ]
  };

  /** Senarai jawatan Pusat PBB: [{ jawatan, bil, nama:[{nama, pemain}] }]. */
  function senaraiPBB(p, sayap, rng) {
    konteksNama = { sayap: sayap || null, elak: {} };
    return STRUKTUR_PBB[sayap || 'induk'].map(function (x) {
      var ada = x.kod && pemegang(p, x.kod), orang = [];
      for (var i = 0; i < x.n; i++) {
        var sendiri = ada && i === 0;
        orang.push({ nama: sendiri ? (p.nama || 'Anda') : nama(rng, x.jantina || (sayap === 'pemuda' ? 'L' : sayap ? 'P' : (rng() < 0.75 ? 'L' : 'P')), gelaranPBB(x.j, sayap, x.ahli), { etnik: etnikPBB(x.j, rng) }), pemain: !!sendiri });
      }
      return { jawatan: x.j, bil: x.n, ahli: !!x.ahli, orang: orang };
    });
  }

  /* ---------- v13.20: daftar nama NPC ---------- */
  function kunciNPC(peringkat, sayap, slot, i) { return peringkat + '|' + (sayap || 'induk') + '|' + slot + (i === undefined || i === null ? '' : '|' + i); }
  function ganti(p, kunci, asal) { var d = p && p.npc && p.npc.nama; return d && typeof d[kunci] === 'string' && d[kunci] ? d[kunci] : asal; }
  /** v14.94: tag putaran sayap (js/putaran.js): { baru: tahun } jika berubah dalam putaran terakhir, atau { sejak: tahun }. */
  function tagSlot(p, kunci) { var n = p && p.npc; if (!n || !n.sejak || !n.sejak[kunci]) { return null; } var t = n.sejak[kunci]; return n.baru && n.baru[kunci] === t ? { baru: t } : { sejak: t }; }
  /** v14.94: nama NPC baharu bagi slot (muka baharu dalam putaran sayap). */
  function namaSlot(p, peringkat, sayap, slot, r) { return nama(r, jantinaSlot(sayap, r), tahapGelaran(peringkat, sayap, slot)); }
  /** v14.86: anak pemain yang memegang jawatan sayap (js/keluarga.js: a.sayap + a.aras) menggantikan nama NPC slot itu. */
  function anakDalamSlot(p, peringkat, sayap, out) {
    var K = root.MyPolitikKeluarga || (typeof require === 'function' ? (function () { try { return require('./keluarga.js'); } catch (e) { return null; } })() : null);
    if (!p || !p.keluarga || !K || !K.jawatanKeluarga) { return; }
    (K.jawatanKeluarga(p) || []).forEach(function (x) {
      var sl = slotDariKod(x.kod); if (!sl || sl.peringkat !== peringkat || sl.sayap !== (sayap || null)) { return; }
      var t = sl.slot === 'ajk' ? out.ajk.filter(function (a) { return !a.pemain && !a.hub; })[0] : out[sl.slot];
      if (t && !t.pemain && !t.hub) { t.nama = x.nama; t.hub = x.hub; if (x.hub === 'anak') { t.anak = true; } t.tag = null; }
    });
  }
  /** v17.59: pemegang Ketua sayap, sama seperti dalam tab sayap (slot pertama binaSatu), supaya tab Induk menunjukkan orang yang sama. */
  function ketuaSayap(p, peringkat, w) {
    var simpanK = konteksNama; konteksNama = { sayap: w, elak: {} };
    try {
      if (pemegang(p, 'sayap_' + peringkat + '_' + w)) { return { nama: p.nama || 'Anda', pemain: true }; }
      var r = D.createRng(benih(p) + '|' + peringkat + '|' + w), o = { ajk: [], ketua: { nama: ganti(p, kunciNPC(peringkat, w, 'ketua'), nama(r, jantinaSlot(w, r), tahapGelaran(peringkat, w, 'ketua'))), pemain: false } };
      anakDalamSlot(p, peringkat, w, o); return o.ketua;
    } finally { konteksNama = simpanK; }
  }
  function binaSatu(p, peringkat, sayap) {
    var t = tajuk(peringkat, sayap), rng = D.createRng(benih(p) + '|' + peringkat + '|' + (sayap || 'induk')); konteksNama = { sayap: sayap || null, elak: {} };
    var bil = (sayap ? CONFIG.AJK_SAYAP : CONFIG.AJK)[peringkat];
    function slot(kunci) {
      var kod = kodSlot(peringkat, sayap, kunci), ada = kod && pemegang(p, kod), asal = nama(rng, jantinaSlot(sayap, rng), tahapGelaran(peringkat, sayap, kunci));   // nama berbenih sentiasa dijana (urutan rawak stabil)
      return { jawatan: t[kunci], nama: ada ? (p.nama || 'Anda') : ganti(p, kunciNPC(peringkat, sayap, kunci), asal), pemain: !!ada, kunci: kunciNPC(peringkat, sayap, kunci), kod: kod, tag: ada ? null : tagSlot(p, kunciNPC(peringkat, sayap, kunci)) };
    }
    var ketua = slot('ketua'), naib = slot('naib'), timbalan = t.timbalan ? slot('timbalan') : null;
    var kodAjk = kodSlot(peringkat, sayap, 'ajk'), pAjk = kodAjk && pemegang(p, kodAjk);
    var ajk = [];
    for (var i = 0; i < bil; i++) {
      var sendiri = pAjk && i === 0, asalA = nama(rng, jantinaSlot(sayap, rng));
      ajk.push({ jawatan: t.ajk + ' ' + (i + 1), nama: sendiri ? (p.nama || 'Anda') : ganti(p, kunciNPC(peringkat, sayap, 'ajk', i), asalA), pemain: !!sendiri, kunci: kunciNPC(peringkat, sayap, 'ajk', i), tag: sendiri ? null : tagSlot(p, kunciNPC(peringkat, sayap, 'ajk', i)) });
    }
    var out = { peringkat: peringkat, label: LABEL[peringkat], ketua: ketua, timbalan: timbalan, naib: naib, ajk: ajk, bilAjk: bil, tambahan: [] };
    if (sayap) { anakDalamSlot(p, peringkat, sayap, out); }   // v14.86 (maklum balas pemain, baris 73): jawatan sayap anak dipapar dalam Struktur
    if (!sayap && peringkat === 'pusat') {            // Naib Presiden (3) ialah jawatan tambahan Induk di Pusat
      for (var n = 1; n <= 3; n++) {
        var nm = pemegang(p, 'naib_presiden') && n === 1, asalN = nama(rng, 'L', 'tan');     // v14.33: nama Naib Presiden ikut keputusan pemilihan (maklum balas baris 63)
        out.tambahan.push({ jawatan: 'Naib Presiden ' + n, nama: nm ? (p.nama || 'Anda') : ganti(p, kunciNPC('pusat', null, 'naibpresiden', n - 1), asalN), pemain: nm, kunci: kunciNPC('pusat', null, 'naibpresiden', n - 1) });
      }
    }
    // v13.4: Perlembagaan UMNO 2025: Ketua Sayap sebagai Naib Ketua / Naib Presiden ex-officio, dan Ketua Wanita bertaraf Timbalan Presiden (Fasal 9.2, 15.1.3)
    if (!sayap && umno(p) && (peringkat === 'pusat' || peringkat === 'bahagian')) {
      [['wanita', 'Wanita'], ['pemuda', 'Pemuda'], ['puteri', 'Puteri']].forEach(function (w) {
        var lbl = peringkat === 'pusat' ? (w[0] === 'wanita' ? 'Ketua Wanita UMNO (bertaraf Timbalan Presiden)' : 'Ketua ' + w[1] + ' (Naib Presiden)') : 'Naib Ketua Bahagian (Ketua ' + w[1] + ' Bahagian)';
        var asalW = pemegang(p, 'sayap_' + peringkat + '_' + w[0]) ? '' : nama(rng, jantinaSlot(w[0], rng), peringkat === 'pusat' ? 'tan' : 'bahagian', { sayap: w[0] }), kS = ketuaSayap(p, peringkat, w[0]);   // asalW: urutan rawak lama kekal supaya nama pegawai tidak berubah
        var oW = { jawatan: lbl, nama: kS.nama || asalW, pemain: !!kS.pemain }; if (kS.hub) { oW.hub = kS.hub; if (kS.anak) { oW.anak = true; } } out.tambahan.push(oW);
      });
    }
    if (!sayap && umno(p)) {                           // v13.4: pegawai dan AJK lantikan Ketua (NPC)
      var peg = peringkat === 'pusat' ? ['Setiausaha Agung', 'Bendahari', 'Ketua Penerangan'] : ['Setiausaha', 'Bendahari', 'Ketua Penerangan'].map(function (x) { return x + (peringkat === 'cawangan' ? ' Cawangan' : ' Bahagian'); });
      peg.forEach(function (j, iP) { var asalP = nama(rng, rng() < 0.7 ? 'L' : 'P', peringkat === 'pusat' ? 'tan' : undefined); out.tambahan.push({ jawatan: j + ' (dilantik)', nama: ganti(p, kunciNPC(peringkat, null, 'peg', iP), asalP), pemain: false, dilantik: true, kunci: kunciNPC(peringkat, null, 'peg', iP) }); });
      out.lantikan = { bil: CONFIG.LANTIKAN[peringkat], jawatan: peringkat === 'pusat' ? 'Ahli MKT lantikan Presiden' : 'AJK lantikan Ketua ' + (peringkat === 'cawangan' ? 'Cawangan' : 'Bahagian') };
    }
    if (sayap && umno(p)) { out.lantikan = { bil: CONFIG.LANTIKAN_SAYAP[peringkat], jawatan: 'AJK ' + NAMA_SAYAP[sayap] + ' lantikan Ketua' }; }
    if (peringkat === 'pusat' && p && p.parti === 'PBB' && (!sayap || STRUKTUR_PBB[sayap])) { out.senarai = senaraiPBB(p, sayap, D.createRng(benih(p) + '|pbb|' + (sayap || 'induk'))); out.label = 'Peringkat Pusat (Majlis Tertinggi)'; }      // v10.6
    return out;
  }

  /** Struktur penuh: Induk + tiga sayap, tiga peringkat setiap satu. */
  function getStruktur(p) {
    var laluan = SY && p ? SY.kod(p) : 'utama';
    var info = p && p.cawanganInfo ? p.cawanganInfo : null, kg = info && info.kumpulan ? info.kumpulan : (D && D.pecahanKumpulan && info ? D.pecahanKumpulan(info) : null);
    var hasil = { laluan: laluan, induk: {}, sayap: {}, ahli: kg ? { induk: kg.induk, pemuda: kg.pemuda, puteri: kg.puteri, wanita: kg.wanita, langsung: !!kg.langsung } : null };   // v6.3: ahli Cawangan ikut kumpulan
    PERINGKAT.forEach(function (k) { hasil.induk[k] = binaSatu(p, k, null); anakDalamSlot(p, k, null, hasil.induk[k]); });   // v16.35: pasangan dan adik-beradik (paparan sahaja)
    Object.keys(NAMA_SAYAP).filter(function (w) { return w !== 'putera' || (p && (p.parti === 'MIC' || p.parti === 'PPP')); }).forEach(function (w) {      // v13.3: Putera untuk MIC sahaja
      var info = SY && SY.ISU ? SY.ISU[w] : { golongan: '', isu: [] };
      hasil.sayap[w] = { kod: w, nama: NAMA_SAYAP[w], penerangan: PENERANGAN[w], golongan: info.golongan, isu: info.isu.slice(), milikAnda: laluan === w, peringkat: {} };
      PERINGKAT.forEach(function (k) { hasil.sayap[w].peringkat[k] = binaSatu(p, k, w); });
    });
    return hasil;
  }

  /** v17.08: barisan Pusat induk sahaja (pantas). */
  function pusat(p) { return binaSatu(p, 'pusat', null); }

  /** v13.20: kod jawatan katalog -> slot Struktur { peringkat, sayap, slot } (null jika tiada). */
  function slotDariKod(kod) {
    var k = String(kod || ''), m;
    var induk = { ketua_cawangan: ['cawangan', 'ketua'], naib_ketua_cawangan: ['cawangan', 'naib'], timbalan_ketua_cawangan: ['cawangan', 'naib'], ajk_cawangan: ['cawangan', 'ajk'],
      ketua_bahagian: ['bahagian', 'ketua'], timbalan_ketua_bahagian: ['bahagian', 'timbalan'], naib_ketua_bahagian: ['bahagian', 'naib'], ajk_bahagian: ['bahagian', 'ajk'],
      presiden: ['pusat', 'ketua'], timbalan_presiden: ['pusat', 'naib'], ahli_mkt: ['pusat', 'ajk'] };
    if (induk[k]) { return { peringkat: induk[k][0], sayap: null, slot: induk[k][1] }; }
    if (k === 'naib_presiden') { return { peringkat: 'pusat', sayap: null, slot: 'naibpresiden' }; }   // v14.33
    if ((m = /^sayap_(naib|ajk)_(cawangan|bahagian|pusat)_(\w+)$/.exec(k))) { return { peringkat: m[2], sayap: m[3], slot: m[1] }; }
    if ((m = /^sayap_(cawangan|bahagian|pusat)_(\w+)$/.exec(k))) { return { peringkat: m[1], sayap: m[2], slot: 'ketua' }; }
    return null;
  }
  /** Blok Struktur satu peringkat (Induk atau sayap). */
  function blok(p, peringkat, sayap) { return binaSatu(p, peringkat, sayap || null); }
  /** Pemegang NPC semasa sesuatu slot: { nama, pemain, kunci } atau null. */
  function pemegangSlot(p, peringkat, sayap, slot, i) {
    var b = binaSatu(p, peringkat, sayap || null);
    if (slot === 'ajk') { return b.ajk[i || 0] || null; }
    if (slot === 'peg') { return b.tambahan.filter(function (x) { return x.dilantik; })[i || 0] || null; }
    return b[slot] || null;
  }
  /** Calon NPC daripada Struktur bagi jawatan kod: { penyandang, lain:[nama] } (penyandang null jika pemain memegangnya). */
  function calonStruktur(p, kod) {
    var s = slotDariKod(kod); if (!s) { return null; }
    var b = binaSatu(p, s.peringkat, s.sayap), sasar = s.slot === 'ajk' || s.slot === 'naibpresiden' ? null : b[s.slot], lain = [];
    var penyandang = sasar && !sasar.pemain ? sasar.nama : null;
    [b.timbalan, b.naib, b.ketua].concat(b.ajk).forEach(function (x) { if (x && !x.pemain && x.nama !== penyandang && lain.indexOf(x.nama) < 0) { lain.push(x.nama); } });
    if (s.slot === 'ajk') { lain = b.ajk.filter(function (x) { return !x.pemain; }).map(function (x) { return x.nama; }).concat(lain.filter(function (n) { return !b.ajk.some(function (x) { return x.nama === n; }); })); }
    if (s.slot === 'naibpresiden') { var np = (b.tambahan || []).filter(function (x) { return x.kunci && !x.pemain; }).map(function (x) { return x.nama; }); lain = np.concat(lain.filter(function (n) { return np.indexOf(n) < 0; })); }
    return { slot: s, penyandang: penyandang, lain: lain };
  }
  /** Kemas kini daftar selepas keputusan pemilihan. jadual = [{nama, pemain, menang}]. Pulang objek npc baharu (untuk patch) atau null. */
  function kemasKeputusan(p, kod, jadual) {
    var s = slotDariKod(kod); if (!s || !Array.isArray(jadual)) { return null; }
    var npc = p.npc && typeof p.npc === 'object' ? JSON.parse(JSON.stringify(p.npc)) : {}; npc.nama = npc.nama || {};
    var menang = jadual.filter(function (j) { return j.menang; });
    if (s.sayap) { npc.ditanding = npc.ditanding || {}; npc.ditanding[s.peringkat + '|' + s.sayap + '|' + s.slot] = p.tahun; }   // v14.94: putaran sayap tidak menyentuh slot yang pemain tandingi tahun ini
    if (s.slot === 'ajk' || s.slot === 'naibpresiden') {
      var pemainMenang = menang.some(function (j) { return j.pemain; }), i = pemainMenang ? 1 : 0;
      menang.filter(function (j) { return !j.pemain; }).forEach(function (j) { npc.nama[kunciNPC(s.peringkat, s.sayap, s.slot, i)] = j.nama; i++; });
    } else if (menang[0]) {
      var k = kunciNPC(s.peringkat, s.sayap, s.slot);
      if (menang[0].pemain) { delete npc.nama[k]; } else { npc.nama[k] = menang[0].nama; }
    }
    return npc;
  }
  return { STRUKTUR_PBB: STRUKTUR_PBB, CONFIG: CONFIG, PERINGKAT: PERINGKAT, LABEL: LABEL, tajuk: tajuk, getStruktur: getStruktur, pusat: pusat,
    kunciNPC: kunciNPC, slotDariKod: slotDariKod, namaSlot: namaSlot, tagSlot: tagSlot, blok: blok, pemegangSlot: pemegangSlot, calonStruktur: calonStruktur, kemasKeputusan: kemasKeputusan };
});
/* js/stress.js */
;/* ==========================================================================
   Nusa Politik — js/stress.js   (v5.7)
   Tahap Stress dan Kesihatan pemain.

   - Stress (0 hingga 100) bertambah setiap bulan. v5.7: SETIAP jawatan yang dipegang menambah beban mengikut
     tier (Cawangan ringan, Bahagian sederhana, Pusat/Nasional berat); semua beban dijumlahkan (pertindihan
     menegak), ditolak pemulihan semula jadi. Ahli Biasa pulih perlahan.
   - Kesihatan (0 hingga 100) pulih jika Stress rendah, dan merosot jika Stress melebihi 60.
     Makin lanjut usia, makin cepat merosot.
   - Kesihatan di bawah 50 menambah risiko tahunan tamat kerjaya (lihat hayat.js). Kesihatan 0 menamatkan
     kerjaya serta-merta (bersara kerana kesihatan).
   - Tindakan Rehat dan acara krisis akar umbi boleh mengurangkan Stress; melepaskan jawatan
     (lepasJawatan) mengurangkan beban dengan serta-merta.
   v14.49 (audit stres, mockup dipersetujui): beban daripada SEMUA peranan (kerusi, jawatan kerajaan, Speaker, Pembangkang, Senator,
     Duta, TYT, GLC) selain jawatan parti; beban terbesar penuh, lain 30%. Rehat sekali sebulan; Percutian keluarga sekali setahun.
     Had kesihatan ikut umur (65+ 90, 75+ 75, 85+ 60). Penjara: Stres +3 sebulan, kesihatan tidak pulih.
   Medan profil: stress, kesihatan, rehat {bulan, cuti}. Simpanan lama mendapat nilai lalai (0 dan 100).
   Angka ialah andaian permainan, boleh dilaras dalam CONFIG.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikStres = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  var CONFIG = {
    PEMULIHAN: 3,                 // pemulihan Stress semula jadi sebulan
    PULIH_KADAR: 0.05,            // v16.96 (baris 350): tambahan 5% daripada Stress semasa, percuma
    BEBAN: [                      // v5.7 per jawatan: [pangkat minimum, beban sebulan]; semua jawatan dijumlahkan
      [12, 7], [10, 6], [8, 5],   // Pusat / Nasional: berat
      [6, 4], [4, 3],             // Bahagian: sederhana
      [3, 2], [1, 1]              // Cawangan: ringan
    ],
    AMBANG_STRESS: { sederhana: 40, tinggi: 60, kritikal: 80 },
    PULIH_KESIHATAN: 1,           // kesihatan pulih sebulan jika Stress <= 40
    PEMBAGI_ROSAK: 8,             // kerosakan sebulan = (Stress - 60) / PEMBAGI_ROSAK, sekurang-kurangnya 1
    UMUR_PENGGANDA: 50,           // selepas umur ini kerosakan digandakan beransur-ansur
    RISIKO_KESIHATAN_MULA: 50,    // kesihatan di bawah nilai ini menambah risiko tahunan
    RISIKO_TAMBAHAN_MAKS: 0.06,   // tambahan risiko tahunan pada kesihatan 0
    // v14.49
    PERANAN: { kabinet: { EXCO_NEGERI: 3, TIMBALAN_MENTERI: 3, MENTERI_PENUH: 4, MENTERI_BESAR: 5, TIMBALAN_PM: 5, PERDANA_MENTERI: 7 },
      ADUN: 2, MP: 3, SENATOR: 1, SPEAKER: 3, TIMBALAN_SPEAKER: 2, PEMBANGKANG: 4, DUTA: 3, TYT: 2, GLC: 1 },
    PERTINDIHAN: 0.3,             // beban selain yang terbesar dikira 30%
    HAD_UMUR: [[85, 60], [75, 75], [65, 90]],
    PENJARA: 3, PENJARA_HAD: 55,
    REHAT: { stress: -15, kesihatan: 4 },
    PERCUTIAN: { ap: 3, myr: 3000, stress: -30, kesihatan: 8 },
    LEBIH: { stress: [5, 8, 12, 16, 20], had: 80 }   // v16.19: kerja lebih masa: +1 AP setiap kali; ditutup jika Stress akan melepasi had
  };
  var NAMA_KAB = { EXCO_NEGERI: 'EXCO Negeri', TIMBALAN_MENTERI: 'Timbalan Menteri', MENTERI_PENUH: 'Menteri', MENTERI_BESAR: 'Ketua Kerajaan Negeri', TIMBALAN_PM: 'Timbalan Perdana Menteri', PERDANA_MENTERI: 'Perdana Menteri' };

  function S() { return root.MyPolitikSave || (typeof require === 'function' ? tryReq('./save.js') : null); }
  function J() { return root.MyPolitikJawatan || (typeof require === 'function' ? tryReq('./jawatan.js') : null); }
  function H() { return root.MyPolitikHayat || (typeof require === 'function' ? tryReq('./hayat.js') : null); }
  function tryReq(f) { try { return require(f); } catch (e) { return null; } }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  function nilai(p) {
    var st = Number(p && p.stress), ks = Number(p && p.kesihatan);
    return { stress: isFinite(st) ? clamp(Math.round(st), 0, 100) : 0, kesihatan: isFinite(ks) ? clamp(Math.round(ks), 0, 100) : 100 };
  }

  /** Beban sebulan satu jawatan (ikut pangkatnya). */
  function bebanSatu(j) {
    var pg = (j && j.pangkat) || 0;
    for (var i = 0; i < CONFIG.BEBAN.length; i++) { if (pg >= CONFIG.BEBAN[i][0]) { return CONFIG.BEBAN[i][1]; } }
    return 0;
  }

  function senaraiJawatan(p) { var j = J(); return j && j.getJawatan ? j.getJawatan(p) : []; }

  function modul(n, f) { return root[n] || (typeof require === 'function' ? tryReq('./' + f) : null); }
  function dipenjara(p) { var SP = modul('MyPolitikSPRM', 'sprm.js'); try { return !!(SP && SP.dipenjara && SP.dipenjara(p)); } catch (e) { return false; } }
  /** v14.49: peranan bukan-parti yang dipegang: [{kod, jawatan, ikon, beban}]. */
  function peranan(p) {
    var P = CONFIG.PERANAN, o = [], k = p.kabinet || {};
    try { var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.getKabinet) { k = K.getKabinet(p); } } catch (e) { /* tiada */ }
    if (k && k.hasGovernmentRole && P.kabinet[k.roleLevel]) { o.push({ kod: 'kerajaan', jawatan: NAMA_KAB[k.roleLevel], ikon: '🏛️', beban: P.kabinet[k.roleLevel] }); }
    var pr = p.pru || {};
    [pr.status, pr.statusKedua].forEach(function (x) { if (x && (x.jenis === 'MP' || x.jenis === 'ADUN')) { o.push({ kod: 'kerusi_' + x.jenis, jawatan: x.jenis === 'MP' ? 'Ahli Parlimen' : 'ADUN', ikon: '🪑', beban: P[x.jenis] }); } });
    if (p.senat && p.senat.aktif) { o.push({ kod: 'senator', jawatan: 'Senator', ikon: '🎓', beban: P.SENATOR }); }
    if (p.dr && p.dr.speaker) { var sp = p.dr.speaker.jawatan === 'speaker'; o.push({ kod: 'speaker', jawatan: sp ? 'Speaker Dewan Rakyat' : 'Timbalan Speaker', ikon: '🔨', beban: sp ? P.SPEAKER : P.TIMBALAN_SPEAKER }); }
    if (p.pembangkang && p.pembangkang.kp) { o.push({ kod: 'pembangkang', jawatan: 'Ketua Pembangkang', ikon: '📣', beban: P.PEMBANGKANG }); }
    if (p.duta && p.duta.aktif) { o.push({ kod: 'duta', jawatan: 'Duta', ikon: '🌐', beban: P.DUTA }); }
    if (p.tyt && p.tyt.aktif) { o.push({ kod: 'tyt', jawatan: 'Yang di-Pertua Negeri', ikon: '👑', beban: P.TYT }); }
    if (p.glc && p.glc.jawatan) { o.push({ kod: 'glc', jawatan: p.glc.jawatan.nama || 'GLC', ikon: '🏢', beban: P.GLC }); }
    return o;
  }
  /** Pecahan beban setiap jawatan dan peranan: [{kod, jawatan, peringkat, beban, efektif}], terbesar dahulu; v14.49: terbesar penuh, lain 30%. */
  function pecahanBeban(p) {
    if (dipenjara(p)) { return []; }
    var l = senaraiJawatan(p).map(function (x) { return { kod: x.kod, jawatan: x.jawatan, peringkat: x.peringkat, pangkat: x.pangkat || 0, ikon: '👔', beban: bebanSatu(x) }; })
      .concat(peranan(p).map(function (x) { return Object.assign({ peringkat: 'peranan', pangkat: 0 }, x); }))
      .filter(function (x) { return x.beban > 0; })
      .sort(function (a, b) { return b.beban - a.beban || (b.peringkat === 'peranan') - (a.peringkat === 'peranan') || b.pangkat - a.pangkat; });
    l.forEach(function (x, i) { x.efektif = i === 0 ? x.beban : Math.round(x.beban * CONFIG.PERTINDIHAN * 10) / 10; });
    return l;
  }

  /** Jumlah beban Stress sebulan daripada SEMUA jawatan dan peranan yang dipegang. */
  /** v16.60 (baris 199, 201, 202): AP tambahan: +1 bagi setiap dua jawatan, maksimum +3; setiap AP itu menambah Stress +1 sebulan. */
  var AP_JAWATAN = { setiap: 2, maks: 3, stress: 1 };
  function bilJawatan(p) { return pecahanBeban(p).length; }
  function apJawatan(p) { return p ? Math.min(AP_JAWATAN.maks, Math.floor(bilJawatan(p) / AP_JAWATAN.setiap)) : 0; }
  function bebanJawatan(p) { return Math.round(pecahanBeban(p).reduce(function (m, x) { return m + x.efektif; }, 0)) + apJawatan(p) * AP_JAWATAN.stress; }
  /** v14.49: had kesihatan maksimum ikut umur. */
  function hadKesihatan(u) { for (var i = 0; i < CONFIG.HAD_UMUR.length; i++) { if (u && u >= CONFIG.HAD_UMUR[i][0]) { return CONFIG.HAD_UMUR[i][1]; } } return 100; }
  /** v16.85: penyakit menurunkan had dan kesihatan bulanan (js/penyakit.js). */
  function PYk() { return modul('MyPolitikPenyakit', 'penyakit.js'); }
  function hadP(p, u) { var Y = PYk(); return Math.min(hadKesihatan(u), Y ? Y.had(p) : 100); }
  function hadkan(asal, baru, had) { return baru > asal ? Math.min(baru, Math.max(asal, had)) : baru; }
  function idxB(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function getRehat(p) { var r = p && p.rehat && typeof p.rehat === 'object' ? p.rehat : {}; return { bulan: Number(r.bulan) || 0, cuti: Number(r.cuti) || 0 }; }
  /** v14.49: Rehat sekali sebulan. */
  function semakRehat(p) { return getRehat(p).bulan === idxB(p) ? { boleh: false, sebab: 'Rehat sudah diambil bulan ini.' } : { boleh: true, sebab: '' }; }
  function tandaRehat() { var s = S(), p = s && s.loadPlayer(); if (!p) { return; } var r = getRehat(p); r.bulan = idxB(p); s.applyEffects({}, { kiraTindakan: false, patch: { rehat: r } }); var Kg = modul('MyPolitikKeluarga', 'keluarga.js'); if (Kg && Kg.tambahHarmoni) { Kg.tambahHarmoni(4); } }   // v16.80 (baris 270): masa keluarga menaikkan Keharmonian
  /** v16.19: Kerja lebih masa: +1 AP dibayar dengan Stress, sehingga 5 kali sebulan (makin mahal). */
  function kaliLebih(p) { var l = p && p.lebihMasa; return l && typeof l === 'object' && Number(l.bulan) === idxB(p) ? clamp(Number(l.kali) || 0, 0, CONFIG.LEBIH.stress.length) : 0; }
  function kosLebih(p, i) { var R = root.MyPolitikRival; return Math.round(CONFIG.LEBIH.stress[i] * (R ? R.pengali(p, 'stress') : 1)); }   // ikut tahap kesukaran, sama seperti laras()
  function semakLebih(p) {
    var L = CONFIG.LEBIH, kali = kaliLebih(p), n = nilai(p), ap = Number(p && p.ap) || 0, K = modul('MyPolitikCalendar', 'calendar.js'), maks = K && K.apTetapan ? K.apTetapan(p).maks : 25;
    var o = { boleh: false, sebab: '', kod: '', kali: kali, had: L.stress.length, stressHad: L.had, senarai: L.stress.map(function (x, i) { return kosLebih(p, i); }), ap: ap, stress: n.stress };
    o.kos = kali < o.had ? o.senarai[kali] : 0; o.stressBaru = n.stress + o.kos; o.label = labelStress(o.stressBaru);
    if (p && p.tamat) { o.kod = 'tamat'; o.sebab = 'Kerjaya sudah tamat.'; }
    else if (dipenjara(p)) { o.kod = 'penjara'; o.sebab = 'Tidak tersedia semasa dipenjara.'; }
    else if (kali >= o.had) { o.kod = 'had'; o.sebab = 'Sudah ' + o.had + ' kali bulan ini. Dibuka semula bulan depan.'; }
    else if (o.stressBaru > L.had) { o.kod = 'letih'; o.sebab = 'Stress akan melepasi 80. Ambil rehat dahulu.'; }
    else if (ap >= maks) { o.kod = 'penuh'; o.sebab = 'AP sudah penuh.'; }
    else { o.boleh = true; }
    return o;
  }
  function kerjaLebih() {
    var s = S(), p = s && s.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil.' }; }
    var c = semakLebih(p); if (!c.boleh) { return { ok: false, ralat: c.sebab }; }
    var r = s.applyEffects({ ap: 1 }, { kiraTindakan: false, patch: { stress: c.stressBaru, lebihMasa: { bulan: idxB(p), kali: c.kali + 1 } }, log: { tindakan: 'lebih_masa', nama: 'Kerja lebih masa', peringkat: 'ahli' } });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    return { ok: true, mesej: 'Kerja lebih masa: +1 AP, Stress +' + c.kos + '.', kos: c.kos };
  }
  function pengganda(p) { var EV = modul('MyPolitikEvents', 'events.js'); try { return EV && EV.pengganda ? EV.pengganda(p) : 1; } catch (e) { return 1; } }
  function kosCuti(p) { return Math.round(CONFIG.PERCUTIAN.myr * pengganda(p)); }
  function semakCuti(p) {
    var C = CONFIG.PERCUTIAN, kos = kosCuti(p);
    if (dipenjara(p)) { return { boleh: false, sebab: 'Tidak tersedia semasa dipenjara.', kos: kos }; }
    if (getRehat(p).cuti === (parseInt(p.tahun, 10) || 0)) { return { boleh: false, sebab: 'Percutian sekali setahun.', kos: kos }; }
    if ((Number(p.ap) || 0) < C.ap) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + C.ap + ').', kos: kos }; }
    if ((Number(p.myr) || 0) < kos) { return { boleh: false, sebab: 'Dana tidak mencukupi (perlu RM ' + kos.toLocaleString('en') + ').', kos: kos }; }
    return { boleh: true, sebab: '', kos: kos };
  }
  /** v14.49: Percutian keluarga (sekali setahun). */
  function percutian() {
    var s = S(), p = s && s.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil.' }; }
    var c = semakCuti(p), C = CONFIG.PERCUTIAN; if (!c.boleh) { return { ok: false, ralat: c.sebab }; }
    var r = getRehat(p); r.cuti = parseInt(p.tahun, 10) || 0;
    var h = s.applyEffects({ ap: -C.ap, myr: -c.kos }, { kiraTindakan: true, pindahan: true, patch: { rehat: r }, log: { tindakan: 'percutian', nama: 'Percutian keluarga', peringkat: 'ahli' } });
    if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var l = laras({ stress: C.stress, kesihatan: C.kesihatan });
    var KL = root.MyPolitikKeluarga || (typeof require === 'function' ? tryReq('./keluarga.js') : null), kh = KL && KL.CONFIG ? KL.CONFIG.HARMONI.cuti : 0;   // v14.64: Keharmonian keluarga
    if (KL && KL.tambahHarmoni) { KL.tambahHarmoni(kh); }
    var bj = KL && KL.risikoCuti ? KL.risikoCuti() : '';   // v14.77: wakil rakyat bercuti ketika banjir
    return { ok: true, mesej: 'Percutian keluarga: Stres ' + C.stress + ', Kesihatan +' + C.kesihatan + (kh ? ', Keharmonian +' + kh : '') + ' (kos RM ' + c.kos.toLocaleString('en') + ').' + (bj ? ' ' + bj : ''), stress: l.stress, kesihatan: l.kesihatan, banjir: !!bj };
  }

  function SY() { return root.MyPolitikSayap || (typeof require === 'function' ? tryReq('./sayap.js') : null); }
  /** v5.9: beban bulanan selepas kelebihan sayap (Pemuda +10%, Wanita -20%). */
  function bebanEfektif(p) { var b = bebanJawatan(p), y = SY(); b = y ? y.bebanStres(p, b) : b; var R = root.MyPolitikRival; return R ? Math.round(b * R.pengali(p, 'stress')) : b; }   // v7.28: tahap kesukaran
  function pemulihanEfektif(p) { var y = SY(); return CONFIG.PEMULIHAN + Math.round(nilai(p).stress * CONFIG.PULIH_KADAR) + (y ? y.pemulihanStres(p) : 0); }
  /** v16.96 (Threads jackfadhil): dalam penjara Stress menuju 55, tidak lagi naik tanpa had sehingga kesihatan habis. */
  function bebanPenjara(s) { var h = CONFIG.PENJARA_HAD; return s < h ? Math.min(CONFIG.PENJARA, h - s) : -Math.min(CONFIG.PENJARA, s - h); }

  function umur(p) { var h = H(); return h && h.umurSemasa ? h.umurSemasa(p) : null; }

  /** Perubahan Kesihatan sebulan bagi Stress dan umur tertentu. */
  function kadarKesihatan(stress, u) {
    if (stress <= CONFIG.AMBANG_STRESS.sederhana) { return CONFIG.PULIH_KESIHATAN; }
    if (stress <= CONFIG.AMBANG_STRESS.tinggi) { return 0; }
    var rosak = Math.max(1, (stress - CONFIG.AMBANG_STRESS.tinggi) / CONFIG.PEMBAGI_ROSAK);
    if (u && u > CONFIG.UMUR_PENGGANDA) { rosak *= 1 + (u - CONFIG.UMUR_PENGGANDA) / CONFIG.UMUR_PENGGANDA; }
    return -Math.round(rosak);
  }

  function labelStress(s) { return s >= CONFIG.AMBANG_STRESS.kritikal ? 'Kritikal' : s >= CONFIG.AMBANG_STRESS.tinggi ? 'Tinggi' : s >= CONFIG.AMBANG_STRESS.sederhana ? 'Sederhana' : 'Rendah'; }
  function labelKesihatan(k) { return k <= 25 ? 'Kritikal' : k <= 50 ? 'Lemah' : k <= 75 ? 'Sederhana' : 'Baik'; }

  /** Ringkasan untuk UI. */
  function ringkasan(p) {
    var n = nilai(p), beban = bebanEfektif(p), u = umur(p), pulih = pemulihanEfektif(p), pj = dipenjara(p), had = hadP(p, u), kk = kadarKesihatan(n.stress, u);
    if (pj) { beban = bebanPenjara(n.stress); pulih = 0; kk = Math.min(0, kk); }
    if (kk > 0 && n.kesihatan >= had) { kk = 0; }
    var Yk = PYk(); if (Yk) { kk -= Yk.rosak(p); }
    return {
      stress: n.stress, kesihatan: n.kesihatan, labelStress: labelStress(n.stress), labelKesihatan: labelKesihatan(n.kesihatan),
      bilJawatan: senaraiJawatan(p).length, pecahan: pecahanBeban(p), beban: beban, pulih: pulih, bersih: beban - pulih, kadarKesihatan: kk, risikoTambahan: risikoTambahan(p),
      hadKesihatan: had, penjara: pj, rehat: semakRehat(p), cuti: semakCuti(p)
    };
  }

  /** Tambahan kebarangkalian tamat kerjaya tahunan akibat kesihatan lemah. */
  function risikoTambahan(p) {
    var k = nilai(p).kesihatan;
    return k >= CONFIG.RISIKO_KESIHATAN_MULA ? 0 : (CONFIG.RISIKO_KESIHATAN_MULA - k) / CONFIG.RISIKO_KESIHATAN_MULA * CONFIG.RISIKO_TAMBAHAN_MAKS;
  }

  /** Laraskan Stress/Kesihatan. d = { stress, kesihatan } (delta, boleh negatif). Pulang { ok, stress, kesihatan }. */
  function laras(d) {
    var s = S(), p = s && s.loadPlayer();
    if (!p) { return { ok: false }; }
    var ds = Number(d && d.stress) || 0, R = root.MyPolitikRival; if (R && ds > 0) { ds = Math.round(ds * R.pengali(p, 'stress')); }   // v7.28: hanya kenaikan stress dilaras
    var n = nilai(p), ns = clamp(n.stress + ds, 0, 100), nk = hadkan(n.kesihatan, clamp(n.kesihatan + (Number(d && d.kesihatan) || 0), 0, 100), hadP(p, umur(p)));   // v14.49: had umur
    var r = s.applyEffects({}, { kiraTindakan: false, patch: { stress: ns, kesihatan: nk } });
    return { ok: !!(r && r.ok), stress: ns, kesihatan: nk };
  }

  /** Keluarkan jawatan terpilih daripada senarai; simpan pangkat utama untuk syarat tangga. Pulang {ok, dilepas:[...]}. */
  function buangJawatan(pilih, tindakan, teksLog) {
    var s = S(), p = s && s.loadPlayer();
    if (!p) { return { ok: false, dilepas: [] }; }
    var senarai = senaraiJawatan(p), dilepas = pilih(senarai.slice());
    if (!dilepas.length) { return { ok: false, dilepas: [] }; }
    var baki = senarai.filter(function (x) { return dilepas.indexOf(x) < 0; }), tangga = Number(p.pangkatUtamaLalu) || 0;
    dilepas.forEach(function (x) { if (x.kumpulan === 'utama') { tangga = Math.max(tangga, x.pangkat || 0); } });
    baki.sort(function (a, b) { return (b.pangkat || 0) - (a.pangkat || 0); });
    var patch = { jawatanList: baki, jawatan: baki.length ? baki[0].jawatan : 'Ahli Biasa', pangkatUtamaLalu: tangga };
    if (!baki.length) { patch.cabaran = null; patch.amaranAktif = false; }
    var nama = dilepas.map(function (x) { return x.jawatan; }).join(', ');
    var r = s.applyEffects({}, { kiraTindakan: false, patch: patch, log: { tindakan: tindakan, nama: teksLog + nama, peringkat: 'ahli' } });
    return { ok: !!(r && r.ok), dilepas: dilepas, jawatanLama: nama };
  }

  /** Lepaskan jawatan secara sukarela. kod = jawatan tertentu; 'semua' = semua; tiada = jawatan paling membebankan. */
  /** v16.76 (baris 277): nama jawatan yang akan dilepaskan oleh lepasJawatan() tanpa mengubah simpanan. */
  function namaLepas(p, rendah) {
    var l = senaraiJawatan(p).slice(); if (!l.length) { return ''; } l.sort(rendah ? function (a, b) { return (a.pangkat || 0) - (b.pangkat || 0); } : function (a, b) { return bebanSatu(b) - bebanSatu(a) || (b.pangkat || 0) - (a.pangkat || 0); }); return l[0].jawatan || '';
  }
  function lepasJawatan(kod) {
    return buangJawatan(function (l) {
      if (!l.length) { return []; }
      if (kod === 'semua') { return l; }
      if (kod && kod.terendah) { l.sort(function (a, b) { return (a.pangkat || 0) - (b.pangkat || 0); }); return [l[0]]; }
      if (kod) { return l.filter(function (x) { return x.kod === kod; }); }
      l.sort(function (a, b) { return bebanSatu(b) - bebanSatu(a) || (b.pangkat || 0) - (a.pangkat || 0); });
      return [l[0]];
    }, 'lepas_jawatan', 'Melepaskan ');
  }

  /** Jawatan dilucutkan oleh pencabar akar umbi. Lalai: jawatan berpangkat TERENDAH (mudah dicabar). */
  function lucutJawatan(kod) {
    return buangJawatan(function (l) {
      if (!l.length) { return []; }
      if (kod) { return l.filter(function (x) { return x.kod === kod; }); }
      l.sort(function (a, b) { return (a.pangkat || 0) - (b.pangkat || 0); });
      return [l[0]];
    }, 'lucut_jawatan', 'Dilucutkan daripada ');
  }

  /**
   * Proses bulanan (dipanggil oleh Calendar.majuBulan). Pulang { peristiwa:[{jenis,mesej}], tamat }.
   */
  /** v17.40 (baris 463): pemimpin utama yang menggunakan lebih 15 AP sebulan: Stres +1 setiap AP, paling banyak +10. */
  var AP_BERAT = { mula: 15, maks: 10 };
  function apLebih(p) { var a = p && p.apGuna, K = modul('MyPolitikCalendar', 'calendar.js'), n = a ? Number(a.n) || 0 : 0; return n > AP_BERAT.mula && K && K.apTetapan && K.apTetapan(p).utama ? Math.min(AP_BERAT.maks, n - AP_BERAT.mula) : 0; }
  function prosesBulan() {
    var s = S(), p = s && s.loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev, tamat: (p && p.tamat) || null }; }
    var n = nilai(p), pj = dipenjara(p), beban = pj ? bebanPenjara(n.stress) : bebanEfektif(p) + apLebih(p), baruS = clamp(n.stress + beban - (pj ? 0 : pemulihanEfektif(p)), 0, 100);
    var u = umur(p), dK = kadarKesihatan(baruS, u); if (pj) { dK = Math.min(0, dK); }                 // v14.49: penjara
    var baruK = hadkan(n.kesihatan, clamp(n.kesihatan + dK, 0, 100), hadP(p, u));
    s.applyEffects({}, { kiraTindakan: false, patch: Object.assign({ stress: baruS, kesihatan: baruK }, p.apGuna ? { apGuna: null } : {}) });

    var T = CONFIG.AMBANG_STRESS;
    if (n.stress < T.tinggi && baruS >= T.tinggi) { ev.push({ jenis: 'stress', mesej: 'Tekanan kerja mula menjejaskan anda (Stress ' + baruS + '). Kesihatan akan merosot jika tidak berehat.' }); }
    else if (n.stress < T.kritikal && baruS >= T.kritikal) { ev.push({ jenis: 'stress', mesej: 'Stress anda kritikal (' + baruS + '). Berehat atau lepaskan jawatan sebelum kesihatan runtuh.' }); }
    if (baruK <= 25 && n.kesihatan > 25) { ev.push({ jenis: 'stress', mesej: 'Doktor memberi amaran: kesihatan anda kritikal (' + baruK + '%). Kurangkan tekanan segera.' }); }

    if (baruK <= 0) {
      var h = H();
      if (h && h.tamatkan) { var t = h.tamatkan('kesihatan_merosot'); if (t.ok) { ev.push({ jenis: 'hayat', mesej: t.tamat.mesej }); return { peristiwa: ev, tamat: t.tamat }; } }
    }
    return { peristiwa: ev, tamat: null };
  }

  return { AP_BERAT: AP_BERAT, apLebih: apLebih, AP_JAWATAN: AP_JAWATAN, apJawatan: apJawatan, bilJawatan: bilJawatan, semakLebih: semakLebih, kerjaLebih: kerjaLebih,
    CONFIG: CONFIG, peranan: peranan, hadKesihatan: hadKesihatan, semakRehat: semakRehat, tandaRehat: tandaRehat, semakCuti: semakCuti, percutian: percutian, ringkasan: ringkasan, bebanJawatan: bebanJawatan, bebanEfektif: bebanEfektif, kadarKesihatan: kadarKesihatan, risikoTambahan: risikoTambahan,
    labelStress: labelStress, labelKesihatan: labelKesihatan, laras: laras, lepasJawatan: lepasJawatan, namaLepas: namaLepas, lucutJawatan: lucutJawatan, pecahanBeban: pecahanBeban, bebanSatu: bebanSatu, prosesBulan: prosesBulan
  };
});
/* js/ip-jawatan.js */
;/* ==========================================================================
   Nusa Politik — js/ip-jawatan.js   (v16.62, maklum balas baris 199 dan 201, cadangan dipersetujui)
   IP bulanan daripada jawatan, dibayar penuh (tanpa redaman IP).
     - Jawatan parti: Cawangan +1, Bahagian +2, Pusat +4, Presiden +8 (sayap dikira sama). ADUN +3, MP +4.
     - Jawatan lain dibayar oleh modul masing-masing: kerajaan (kabinet.js), Ketua Pembangkang (pembangkang.js), GLC (glc.js), pegawai khas (pegawai.js).
     - Had 45 IP (v16.65; dahulu 30) sebulan untuk semua jawatan; modul ini membayar bahagian parti dan wakil rakyat sehingga had itu.
       IP jawatan lain tidak pernah dikurangkan.
   ANDAIAN: semua angka ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikIPJawatan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function cuba(f, lalai) { try { return f(); } catch (e) { return lalai; } }
  var CONFIG = { PARTI: { cawangan: 1, bahagian: 2, pusat: 4 }, PRESIDEN: 8, ADUN: 3, MP: 4, HAD: 45 };

  function ipParti(j) { return j.kod === 'presiden' ? CONFIG.PRESIDEN : CONFIG.PARTI[String(j.peringkat || '').replace(/^sayap_/, '').replace('pau', 'pusat')] || 0; }
  /** [{ nama, ip, lain }]: lain = true jika dibayar oleh modul lain. */
  function senarai(p) {
    var o = [], ST = modul('MyPolitikStres', 'stress.js'); if (!p || p.tamat || (ST && ST.dipenjara && ST.dipenjara(p))) { return o; }
    function tambah(nama, ip, lain) { if (ip > 0) { o.push({ nama: nama, ip: ip, lain: !!lain }); } }
    var J = modul('MyPolitikJawatan', 'jawatan.js'); (J && J.getJawatan ? J.getJawatan(p) : []).forEach(function (j) { tambah(j.jawatan, ipParti(j)); });
    var pr = p.pru || {}; [pr.status, pr.statusKedua].forEach(function (s) { if (s && (s.jenis === 'MP' || s.jenis === 'ADUN')) { tambah(s.jenis === 'MP' ? 'Ahli Parlimen' : 'ADUN', CONFIG[s.jenis]); } });
    cuba(function () { var KJ = modul('MyPolitikKerjaya', 'kerjaya.js'), e = KJ && KJ.elaunKabinet(p); if (e) { tambah(e.nama, e.ip, true); } });
    cuba(function () { var PB = modul('MyPolitikPembangkang', 'pembangkang.js'); if (PB && PB.status(p).kp) { tambah('Ketua Pembangkang', PB.CONFIG.ELAUN.ip, true); } });
    cuba(function () { if (p.glc && p.glc.jawatan) { tambah('Jawatan GLC', Number(p.glc.jawatan.ip) || 0, true); } });
    cuba(function () { var PG = modul('MyPolitikPegawai', 'pegawai.js'), s = p.lantikan && p.lantikan.semasa, d = s && PG ? PG.CONFIG.JAWATAN.filter(function (z) { return z.kod === s.kod; })[0] : null; if (d) { tambah('Pegawai khas', d.ipBulan, true); } });
    return o;
  }
  function jum(l) { return l.reduce(function (t, x) { return t + x.ip; }, 0); }
  /** { senarai, kasar, lain, sendiri (dibayar modul ini), jumlah, had } */
  function ringkas(p) { var l = senarai(p), k = jum(l), ln = jum(l.filter(function (x) { return x.lain; })), s = Math.max(0, Math.min(CONFIG.HAD, k) - ln); return { senarai: l, kasar: k, lain: ln, sendiri: s, jumlah: ln + s, had: k > CONFIG.HAD }; }
  function prosesBulan() {
    var Sv = modul('MyPolitikSave', 'save.js'), p = Sv && Sv.loadPlayer(); if (!p || p.tamat) { return { peristiwa: [] }; } var r = ringkas(p);
    if (r.sendiri) { Sv.applyEffects({}, { kiraTindakan: false, patch: { ip: Math.max(0, (Number(p.ip) || 0) + r.sendiri) }, log: { tindakan: 'ip_jawatan', nama: 'IP jawatan: +' + r.sendiri + ' IP', peringkat: 'bulan' } }); }
    return { peristiwa: [] };
  }
  return { CONFIG: CONFIG, senarai: senarai, ringkas: ringkas, prosesBulan: prosesBulan };
});
/* js/hayat.js */
;/* ==========================================================================
   Nusa Politik — js/hayat.js   (v5.0)
   Sistem umur pemain, risiko kesihatan dan penamat kerjaya (meninggal / bersara paksa).

   - Umur semasa = umur pendaftaran + bilangan tahun permainan berlalu (bertambah 1 setiap tahun).
     Tiada medan umur baharu disimpan, jadi simpanan lama turut berfungsi.
   - Setiap kali kalendar melengkapkan 12 bulan, satu semakan kesihatan dijalankan (prosesTahunBaharu).
   - Risiko tahunan meningkat beransur-ansur: bermula 45 tahun, kira-kira 1.3% pada 60 tahun,
     8% pada 80 tahun dan 20% pada 90 tahun. Pada 100 tahun kerjaya tamat pasti.
   - Jika tamat, profil.tamat disimpan (Legacy Summary) dan permainan tidak boleh diteruskan.

   Nombor di sini ialah angka permainan, bukan statistik perubatan sebenar.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);                                     // v8.0: sentiasa didaftar secara global (pelayar & Node), seperti modul lain
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikHayat = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (root) {
  'use strict';

  var CONFIG = {
    TAHUN_MULA: 2026,            // tahun permainan bermula (umur pendaftaran = umur pada tahun ini)
    UMUR_MIN: 18,
    UMUR_DAFTAR_MAKS: 60,        // umur maksimum semasa pendaftaran
    UMUR_MAKS: 100,              // had umur: kerjaya tamat pasti
    UMUR_RISIKO_MULA: 45,        // risiko bermula
    ASAS: 0.0004,                // kebarangkalian tahunan pada umur 30 (garis dasar), digandakan mengikut GANDA
    SETIAP: 7.5,                 // risiko berganda setiap 7.5 tahun (kenaikan beransur-ansur)
    NISBAH_MENINGGAL: 0.35,      // selebihnya = bersara paksa atas sebab kesihatan
    AMARAN: { umur: 60, sihat: 50, jeda: 3, turun: 25, tua: 75 },   // v16.78; v17.19 (baris 388): risiko separuh, dan satu amaran hospital selepas 75 tahun
    NASIHAT: { maks: 2, ap: 2, bulan: 12, separuh: 0.5, ganda: 2 },   // v17.32 (baris 436): doktor menasihati bersara; kali ketiga wajib
    AMBANG: { sederhana: 0.03, tinggi: 0.10 }
  };

  function S() { return root.MyPolitikSave || (typeof require === 'function' ? require('./save.js') : null); }
  function J() { return root.MyPolitikJawatan || (typeof require === 'function' ? tryReq('./jawatan.js') : null); }
  function W() { return root.MyPolitikWatak || (typeof require === 'function' ? tryReq('./watak.js') : null); }
  function Dt() { return root.MyPolitikData || (typeof require === 'function' ? tryReq('./data.js') : null); }
  function St() { return root.MyPolitikStres || (typeof require === 'function' ? tryReq('./stress.js') : null); }
  function Et() { return root.MyPolitikEtika || (typeof require === 'function' ? tryReq('./etika.js') : null); }
  function tryReq(f) { try { return require(f); } catch (e) { return null; } }

  /* ------------------------------------------------------------------------
     1. UMUR DAN RISIKO
     ------------------------------------------------------------------------ */
  function umurSemasa(p) {
    if (!p || !p.demografik) { return null; }
    var u = parseInt(p.demografik.umur, 10), t = parseInt(p.tahun, 10);
    if (!isFinite(u)) { return null; }
    return u + Math.max(0, (isFinite(t) ? t : CONFIG.TAHUN_MULA) - CONFIG.TAHUN_MULA);
  }

  /** Kebarangkalian (0 hingga 1) tamat kerjaya dalam setahun pada umur tertentu. */
  function risikoTahunan(umur) {
    umur = Number(umur);
    if (!isFinite(umur) || umur < CONFIG.UMUR_RISIKO_MULA) { return 0; }
    if (umur >= CONFIG.UMUR_MAKS) { return 1; }
    return Math.min(0.95, CONFIG.ASAS * Math.pow(2, (umur - 30) / CONFIG.SETIAP));
  }

  function labelRisiko(r) { return r >= CONFIG.AMBANG.tinggi ? 'Tinggi' : r >= CONFIG.AMBANG.sederhana ? 'Sederhana' : 'Rendah'; }

  /** Ringkasan untuk UI: { umur, risiko (0-1), peratus, label, tamat }. */
  function ringkasan(p) {
    var u = umurSemasa(p), st = St(), tb = st && st.risikoTambahan ? st.risikoTambahan(p) : 0, PYr = tryPenyakit(); if (PYr) { tb += PYr.risiko(p); } var r = Math.min(0.95, risikoTahunan(u) * faktorNasihat(p) + tb);   // v5.6: kesihatan lemah menambah risiko
    return { umur: u, risiko: r, peratus: Math.round(r * 1000) / 10, label: labelRisiko(r), nampakRisiko: u !== null && (u >= CONFIG.UMUR_RISIKO_MULA || tb > 0), tamat: (p && p.tamat) || null };
  }

  function tryPenyakit() { return root.MyPolitikPenyakit || (typeof require === 'function' ? tryReq('./penyakit.js') : null); }
  function sudahTamat(p) { return !!(p && p.tamat); }

  /* ------------------------------------------------------------------------
     2. REKOD JAWATAN TERTINGGI (untuk Legacy Summary)
     ------------------------------------------------------------------------ */
  function jawatanTertinggiSemasa(p) {
    var j = J(), t = null;
    if (!j || !j.getJawatan) { return null; }
    j.getJawatan(p).forEach(function (x) { if (!t || (x.pangkat || 0) > (t.pangkat || 0)) { t = x; } });
    return t ? { jawatan: t.jawatan, pangkat: t.pangkat || 0, peringkat: t.peringkat } : null;
  }

  /** Kemas kini p.jawatanTertinggi jika jawatan semasa lebih tinggi. Idempotent; pulang true jika berubah. */
  function kemaskiniJawatanTertinggi() {
    var s = S(), p = s && s.loadPlayer();
    if (!p || p.tamat) { return false; }
    var k = jawatanTertinggiSemasa(p), lama = p.jawatanTertinggi;
    if (!k || (lama && (lama.pangkat || 0) >= k.pangkat)) { return false; }
    var r = s.applyEffects({}, { kiraTindakan: false, patch: { jawatanTertinggi: { jawatan: k.jawatan, pangkat: k.pangkat, peringkat: k.peringkat, tahun: p.tahun, pt: p.parti || 'UMNO' } } });
    return !!(r && r.ok);
  }

  /* ------------------------------------------------------------------------
     3. LEGACY SUMMARY
     ------------------------------------------------------------------------ */
  function gelaranPangkat(pangkat) {
    return pangkat >= 10 ? 'Tokoh Pusat' : pangkat >= 7 ? 'Pemimpin Bahagian' : pangkat >= 3 ? 'Pemimpin Cawangan' : pangkat >= 1 ? 'Pegawai Cawangan' : 'Ahli Akar Umbi';
  }

  /* ------------------------------------------------------------------------
     3b. GELARAN POLITIK (v5.2) — dianugerahkan automatik berdasarkan prestasi
     ctx: { umur, tahunBerkhidmat, pangkat, jawatan, akarUmbi, reputasi, modal, salah, status, myr }
     Pulang senarai { kod, nama, ikon, huraian } mengikut keutamaan (maksimum 4, sekurang-kurangnya 1).
     ------------------------------------------------------------------------ */
  var GELARAN = [
    { kod: 'presiden', ikon: '\uD83C\uDFDB\uFE0F', nama: 'Presiden Parti', huraian: 'Mencapai kerusi tertinggi parti.', semak: function (c) { return /^Presiden$/i.test(c.jawatan || '') || (c.pangkat || 0) >= 12; } },
    { kod: 'perdana_menteri', ikon: '\uD83D\uDC51', nama: 'Perdana Menteri', huraian: 'Pernah memimpin kerajaan sebagai Perdana Menteri.', semak: function (c) { return !!c.pernahPM; } },
    { kod: 'menteri', ikon: '\uD83D\uDCBC', nama: 'Menteri / EXCO', huraian: 'Pernah dilantik memegang portfolio kerajaan.', semak: function (c) { return (c.bilKabinet || 0) > 0; } },
    { kod: 'tokoh_pusat', ikon: '\u2B50', nama: 'Tokoh Pusat', huraian: 'Pernah memimpin di peringkat Pusat.', semak: function (c) { return c.pangkat >= 10; } },
    { kod: 'wakil_rakyat', ikon: '\uD83D\uDDF3\uFE0F', nama: 'Wakil Rakyat', huraian: 'Pernah memenangi kerusi ADUN atau Ahli Parlimen.', semak: function (c) { return (c.bilMenang || 0) > 0; } },
    { kod: 'pemimpin_bahagian', ikon: '\uD83D\uDDFA\uFE0F', nama: 'Pemimpin Bahagian', huraian: 'Disegani di peringkat Bahagian.', semak: function (c) { return c.pangkat >= 7 && c.pangkat < 10; } },
    { kod: 'tokoh_veteran', ikon: '\uD83C\uDF96\uFE0F', nama: 'Tokoh Veteran', huraian: 'Berkhidmat lama hingga usia lanjut.', semak: function (c) { return c.umur >= 65 && c.tahunBerkhidmat >= 10; } },
    { kod: 'akar_umbi', ikon: '\uD83C\uDF31', nama: 'Pemimpin Akar Umbi', huraian: 'Sokongan akar umbi kekal kukuh.', semak: function (c) { return c.akarUmbi >= 70; } },
    { kod: 'berintegriti', ikon: '\uD83E\uDD1D', nama: 'Pemimpin Berintegriti', huraian: 'Kerjaya bersih tanpa rekod disiplin.', semak: function (c) { return c.salah === 0 && c.modal >= 60 && c.status === 'baik'; } },
    { kod: 'kontroversial', ikon: '\uD83D\uDD25', nama: 'Politikus Kontroversial', huraian: 'Kerjaya diwarnai tindakan disiplin dan kontroversi.', semak: function (c) { return c.salah >= 2 || c.status === 'dipecat' || c.status === 'dilarang' || c.status === 'digantung'; } },
    { kod: 'penyatu', ikon: '\uD83D\uDD4A\uFE0F', nama: 'Penyatu Parti', huraian: 'Reputasi yang tinggi.', semak: function (c) { return c.reputasi >= 80; } },
    { kod: 'gigih', ikon: '\uD83D\uDCAA', nama: 'Pejuang Gigih', huraian: 'Berkhidmat 15 tahun atau lebih.', semak: function (c) { return c.tahunBerkhidmat >= 15; } }
  ];
  var GELARAN_LALAI = { kod: 'ahli_setia', ikon: '\uD83D\uDEA9', nama: 'Ahli Setia', huraian: 'Berkhidmat dengan setia kepada parti.' };

  function anugerahGelaran(ctx) {
    var senarai = GELARAN.filter(function (g) { return g.semak(ctx); }).slice(0, 4).map(function (g) { return { kod: g.kod, ikon: g.ikon, nama: g.nama, huraian: g.huraian }; });
    return senarai.length ? senarai : [GELARAN_LALAI];
  }

  var TAJUK_SEBAB = { senator: 'Tamat Perkhidmatan Senator', meninggal: 'Tamat Hayat', bersara_kesihatan: 'Bersara Paksa (Kesihatan)', had_umur: 'Mencapai Usia 100 Tahun', bersara_sukarela: 'Bersara Secara Sukarela', kesihatan_merosot: 'Kesihatan Merosot (Tekanan Kerja)', tyt: 'Tamat Perkhidmatan Yang di-Pertua Negeri', duta: 'Tamat Perkhidmatan Duta Malaysia' };

  function mesejSebab(sebab, umur, p0) {
    if (sebab === 'meninggal') { return 'Anda telah meninggal dunia pada usia ' + umur + ' tahun. Al-Fatihah. Perjalanan politik anda berakhir di sini.'; }
    if (sebab === 'kesihatan_merosot') { return 'Tekanan kerja bertahun-tahun meruntuhkan kesihatan anda. Atas nasihat doktor, anda bersara sepenuhnya daripada politik pada usia ' + umur + ' tahun.'; }
    if (sebab === 'tyt') { return 'Anda menamatkan perkhidmatan sebagai Yang di-Pertua Negeri pada usia ' + umur + ' tahun dan bersara sepenuhnya daripada kehidupan awam dengan penuh kehormatan.'; }   // v13.52
    if (sebab === 'senator') { var sy = p0 && p0.senat && p0.senat.ydpPernah; return 'Anda menamatkan perkhidmatan sebagai ' + (sy ? 'Yang di-Pertua Dewan Negara' : 'Senator Dewan Negara') + ' pada usia ' + umur + ' tahun dan bersara sepenuhnya daripada kehidupan awam.'; }   // v14.23
    if (sebab === 'duta') { var ds = p0 && p0.duta && p0.duta.sejarah, dk = ds && ds.length ? ds[ds.length - 1].pos : null, DT = root.MyPolitikDuta || null; return 'Anda menamatkan perkhidmatan sebagai ' + (DT && DT.gelaran && dk ? DT.gelaran(dk) : 'Duta Malaysia') + ' pada usia ' + umur + ' tahun dan bersara sepenuhnya daripada kehidupan awam.'; }   // v14.6
    if (sebab === 'bersara_sukarela') { return 'Anda memutuskan untuk bersara daripada politik pada usia ' + umur + ' tahun. Terima kasih atas khidmat anda kepada parti.'; }
    if (sebab === 'bersara_kesihatan') { return 'Atas nasihat doktor, anda bersara sepenuhnya daripada politik pada usia ' + umur + ' tahun kerana masalah kesihatan.'; }
    return 'Anda mencapai usia ' + umur + ' tahun, had umur permainan ini. Perjalanan politik anda ditutup dengan penuh kehormatan.';
  }

  /* v7.11: rekod pilihan raya, kerusi wakil rakyat & jawatan kerajaan untuk Rumusan Kerjaya.
     Sumber: p.pru.sejarah / p.pru.status, p.prk.sejarah, p.kabinet (sejarah ialah 10 rekod terakhir sahaja). */
  function rekodPilihanRaya(p) {
    var pru = p && p.pru || {}, prk = p && p.prk || {}, kab = p && p.kabinet || {};
    var sj = Array.isArray(pru.sejarah) ? pru.sejarah : [], kj = Array.isArray(prk.sejarah) ? prk.sejarah : [], kb = Array.isArray(kab.sejarah) ? kab.sejarah : [];
    var jenisNama = function (j) { return j === 'DUN' ? 'ADUN' : j === 'PARLIMEN' ? 'Ahli Parlimen' : (j || '?'); };
    var pm = sj.filter(function (r) { return r.hasil === 'menang'; });
    var pk = kj.filter(function (r) { return r.hasil === 'menang' || r.hasil === 'kalah'; });
    var km = pk.filter(function (r) { return r.hasil === 'menang'; });
    var kerusi = pm.map(function (r) { return { t: r.tahun, b: r.bulan || 0, x: jenisNama(r.jenis) + ' ' + (r.kerusi || '') + ' (' + r.tahun + ')' }; })
      .concat(km.map(function (r) { return { t: r.tahun, b: r.bulan || 0, x: jenisNama(r.jenis) + ' ' + (r.kerusi || '') + ' (PRK ' + r.tahun + ')' }; }))
      .sort(function (u, v) { return (u.t - v.t) || (u.b - v.b); }).map(function (o) { return o.x; });
    var dilantik = kb.filter(function (r) { return r.hasil === 'dilantik'; }).map(function (r) { return r.nama; });
    var uniq = dilantik.filter(function (n, i) { return dilantik.indexOf(n) === i; });
    var st = [pru.status, pru.statusKedua].filter(Boolean).map(function (s) { return jenisNama(s.jenis) + (s.kerusi ? ' ' + s.kerusi : ''); }).join(' + ') || null;
    return { bertanding: sj.filter(function (r) { return r.hasil !== 'tidak_bertanding'; }).length + pk.length, menang: pm.length + km.length,
      kalah: sj.filter(function (r) { return r.hasil === 'kalah'; }).length + pk.filter(function (r) { return r.hasil === 'kalah'; }).length,
      prkBertanding: pk.length, prkMenang: km.length, kerusi: kerusi, statusSemasa: st, jawatanKerajaan: uniq,
      kabinetSemasa: kab.hasGovernmentRole ? (kab.portfolioName || null) : null };
  }

  function bina(p, sebab) {
    var RWm = root.MyPolitikRiwayat || (typeof require === 'function' ? (function () { try { return require('./riwayat.js'); } catch (e) { return null; } })() : null), RW = null;   // v14.41: riwayat penuh
    if (RWm) { try { RWm.kemaskini(); var s0 = S(), p2 = s0 && s0.loadPlayer(); if (p2) { p = p2; } RW = RWm.rumusan(p, sebab); } catch (eR) { RW = null; } }
    var umur = umurSemasa(p), top = p.jawatanTertinggi || jawatanTertinggiSemasa(p) || { jawatan: 'Ahli Biasa', pangkat: 0 };
    var semasa = jawatanTertinggiSemasa(p), pr = rekodPilihanRaya(p);
    if (semasa && semasa.pangkat > (top.pangkat || 0)) { top = semasa; }
    if (RW && RW.puncakParti && (RW.puncakParti.s || 0) > (top.pangkat || 0)) { top = { jawatan: RW.puncakParti.n.replace(/ (UMNO|MCA|MIC|PAS|PKR|DAP|AMANAH|BERSATU|GERAKAN|PBB|PRS|SUPP|PDP|PSB|PBRS|PPP|BERJASA|PSM|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/, ''), pangkat: RW.puncakParti.s };   // v14.41: jawatan yang dipegang < 1 tahun tidak tercicir
    }
    var w = null, et = null, ET = Et(), WK = W();
    try { w = WK && WK.tentukan ? WK.tentukan(p) : null; } catch (e) { w = null; }
    try { et = ET && ET.ringkasan ? ET.ringkasan(p) : null; } catch (e) { et = null; }
    var akarUmbi = p.kesetiaan && isFinite(Number(p.kesetiaan.akarUmbi)) ? Number(p.kesetiaan.akarUmbi) : 0;
    var statusDisiplin = et ? et.status : 'baik', salah = et ? et.salah : 0, modal = et ? et.modal : 50;
    var mulaW = p.dinasti && Number(p.dinasti.tahunMula) ? Number(p.dinasti.tahunMula) : CONFIG.TAHUN_MULA;   // v14.18: waris dinasti
    var gelarList = anugerahGelaran({ umur: umur, tahunBerkhidmat: Math.max(0, p.tahun - mulaW), pangkat: top.pangkat || 0, jawatan: top.jawatan,
      akarUmbi: akarUmbi, reputasi: p.reputasi || 0, modal: modal, salah: salah, status: statusDisiplin, myr: p.myr || 0,
      pernahPM: pr.jawatanKerajaan.indexOf('Perdana Menteri') >= 0 || pr.kabinetSemasa === 'Perdana Menteri' || !!(RW && RW.tempohKerajaan.some(function (x) { return x.n === 'Perdana Menteri'; })),
      bilMenang: Math.max(pr.menang, RW ? RW.pilihanRaya.menang : 0), bilKabinet: Math.max(pr.jawatanKerajaan.length + (pr.kabinetSemasa && pr.jawatanKerajaan.indexOf(pr.kabinetSemasa) < 0 ? 1 : 0), RW ? RW.tempohKerajaan.length : 0) });
    return {
      kesetiaanAkarUmbi: akarUmbi, statusDisiplin: statusDisiplin, gelarList: gelarList,
      sebab: sebab, tajuk: TAJUK_SEBAB[sebab] || 'Penamat Kerjaya', mesej: mesejSebab(sebab, umur, p),
      umur: umur, tahun: p.tahun, bulan: p.bulan, tahunMula: mulaW,
      tahunBerkhidmat: Math.max(0, p.tahun - mulaW),
      umurMula: p.dinasti && p.dinasti.umurMula ? p.dinasti.umurMula : (p.demografik ? p.demografik.umur : null),
      jawatanAkhir: p.tyt && p.tyt.aktif && root.MyPolitikTYT ? 'Yang di-Pertua Negeri ' + ((root.MyPolitikTYT.NEGERI[p.tyt.aktif.negeri] || {}).nama || '') : p.jawatan,
      jawatanTertinggi: top.jawatan, jawatanTertinggiParti: top.pt || null, pangkatTertinggi: top.pangkat || 0, gelaran: gelaranPangkat(top.pangkat || 0),   // v13.52 jawatanAkhir TYT; v14.41: medan ini dahulu tertelan oleh komen sebaris (Jawatan tertinggi kosong dalam rumusan)
      gaya: w ? w.nama : null, gayaHuraian: w ? w.huraian : null,
      ip: p.ip, myr: p.myr, reputasi: p.reputasi, bilTindakan: p.bilTindakan || 0,
      modalSosial: et ? et.modal : null, hukumanDisiplin: et ? et.salah : 0,
      pilihanRaya: pr, riwayat: RW
    };
  }

  /* ------------------------------------------------------------------------
     4. SEMAKAN TAHUN BAHARU
     Dipanggil oleh Calendar.majuBulan() selepas tahun bertambah.
     opts.rng untuk ujian. Pulang { peristiwa:[{jenis,mesej}], tamat: object|null, umur, risiko }.
     ------------------------------------------------------------------------ */
  function prosesTahunBaharu(opts) {
    opts = opts || {};
    var s = S(), p = s && s.loadPlayer(), peristiwa = [];
    if (!p || p.tamat) { return { peristiwa: peristiwa, tamat: (p && p.tamat) || null }; }
    kemaskiniJawatanTertinggi(); p = s.loadPlayer();
    var umur = umurSemasa(p);
    if (umur === null) { return { peristiwa: peristiwa, tamat: null }; }
    var stt = St(), q = Math.min(0.95, (risikoTahunan(umur) + (stt && stt.risikoTambahan ? stt.risikoTambahan(p) : 0)) * faktorNasihat(p)), rng = opts.rng || s.rngBerbenih(p.id + '|' + p.tahun + '|hayat' + (p.semula ? '|s' + p.semula : '')), sebab = null;

    if (umur >= CONFIG.UMUR_MAKS) { sebab = 'had_umur'; }
    else if (q > 0) {
      var x = rng();
      if (x < q * CONFIG.NISBAH_MENINGGAL) { sebab = 'meninggal'; }
      else if (x < q) { sebab = 'bersara_kesihatan'; }
    }

    /* v16.78 (baris 239): bawah 60 tahun dan sihat: amaran dahulu. Perlindungan pulih selepas 3 tahun. */
    var AM = CONFIG.AMARAN, sht = Number(p.kesihatan === undefined ? 100 : p.kesihatan); if (sebab && sebab !== 'had_umur' && sht >= AM.sihat && (umur < AM.umur ? !(p.amaranSihat && p.tahun - p.amaranSihat < AM.jeda) : umur >= AM.tua && !p.amaranTua)) {
      var ra = s.applyEffects({}, { kiraTindakan: false, patch: { amaranSihat: parseInt(p.tahun, 10), amaranTua: umur >= AM.tua ? parseInt(p.tahun, 10) : p.amaranTua || null, kesihatan: Math.max(0, sht - AM.turun) }, log: { tindakan: 'hayat_amaran', nama: 'Amaran kesihatan: dimasukkan ke hospital', peringkat: 'hayat' } });
      if (ra && ra.ok) { peristiwa.push({ jenis: 'hayat_amaran', mesej: 'Anda dimasukkan ke hospital beberapa hari. Doktor menasihatkan anda berehat. Kesihatan −' + AM.turun + '. ' + (umur >= AM.tua ? 'Jika berlaku lagi, kerjaya anda boleh tamat.' : 'Jika berlaku lagi dalam tiga tahun, kerjaya anda boleh tamat.') }); return { peristiwa: peristiwa, tamat: null, umur: umur, risiko: q, amaran: true }; }
    }
    /* v16.85 (baris 328): penyakit tahap 2 dan 3 yang tidak sembuh */
    var PYh = tryPenyakit(), rP = PYh ? PYh.risiko(p) : 0, akibat = ''; if (!sebab && rP > 0) { q = Math.min(0.95, q + rP); if (rng() < rP) { var am = PYh.kritikal(); if (am) { peristiwa.push({ jenis: 'sakit', mesej: am }); return { peristiwa: peristiwa, tamat: null, umur: umur, risiko: q, amaran: true }; } sebab = 'meninggal'; akibat = PYh.namaKini(p); } }
    /* v17.32 (baris 436): bersara paksa menjadi nasihat doktor (dua kali); kali ketiga kerjaya tamat */
    var nsA = p.nasihat || {}; if (sebab === 'bersara_kesihatan' && (Number(nsA.n) || 0) < CONFIG.NASIHAT.maks) {
      var nb = { n: (Number(nsA.n) || 0) + 1, tunggu: idxP(p) }, rn = s.applyEffects({}, { kiraTindakan: false, patch: { nasihat: nb }, log: { tindakan: 'hayat_nasihat', nama: 'Doktor menasihati anda bersara', peringkat: 'hayat' } });
      if (rn && rn.ok) { peristiwa.push({ jenis: 'hayat_amaran', mesej: '🩺 Doktor menasihati anda bersara. Pilih keputusan di Tindakan.' }); return { peristiwa: peristiwa, tamat: null, umur: umur, risiko: q, nasihat: true }; }
    }
    if (sebab) {
      var legasi = bina(p, sebab); if (akibat) { legasi.penyakit = akibat; } if (sebab !== 'had_umur') { legasi.risikoAkhir = Math.round(q * 1000) / 10; legasi.kesihatanAkhir = Number(p.kesihatan === undefined ? 100 : p.kesihatan); }   // v16.77 (baris 239): sebab dijelaskan
      var r = s.applyEffects({}, { kiraTindakan: false, patch: { tamat: legasi }, log: { tindakan: 'hayat', nama: legasi.tajuk + ' pada usia ' + umur, peringkat: 'hayat' } });
      peristiwa.push({ jenis: 'hayat', mesej: legasi.mesej });
      return { peristiwa: peristiwa, tamat: legasi, umur: umur, risiko: q, ralat: r && r.ok ? null : (r && r.ralat) };
    }

    if (umur >= 60) {
      peristiwa.push({ jenis: 'hayat', mesej: 'Pemeriksaan kesihatan tahunan (usia ' + umur + '): risiko kesihatan tahun depan ' + labelRisiko(q).toLowerCase() + ' (' + (Math.round(q * 1000) / 10) + '%).' });
    }
    return { peristiwa: peristiwa, tamat: null, umur: umur, risiko: q };
  }

  /* ------------------------------------------------------------------------
     5. PERALIHAN KATEGORI MENGIKUT UMUR (v5.1, dipinda)
     Dilaksanakan pada tahun baharu, sebaik umur bertambah (dipanggil oleh Calendar.majuBulan).
     Pemuda -> Biasa -> Veteran (lelaki); Puteri -> Wanita -> Veteran (perempuan).
     Hanya KATEGORI (dan avatar) berubah. Jawatan yang dipegang TIDAK gugur: ia dipegang
     sehingga pemilihan seterusnya, tetapi pemain tidak lagi layak bertanding jawatan sayap
     kategori lama (dan tidak layak mempertahankannya apabila pemilihan tiba).
     Avatar hanya mengikut jika avatar semasa masih sama dengan kategori lama
     (pilihan avatar yang sengaja ditukar semasa pendaftaran dihormati).
     ------------------------------------------------------------------------ */
  var NAMA_KATEGORI = { pemuda: 'Pemuda', puteri: 'Puteri', wanita: 'Wanita', biasa: 'Biasa', veteran: 'Veteran', putera: 'Putera' };

  function root_sayap() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikSayap) { return g.MyPolitikSayap; } try { return typeof require === 'function' ? require('./sayap.js') : null; } catch (e) { return null; } }

  function kategoriSepatutnya(p) {
    var D = Dt(), u = umurSemasa(p);
    if (!D || !D.kategoriMengikutUmur || u === null || !p.demografik) { return null; }
    return D.kategoriMengikutUmur(String(p.demografik.jantina || '').charAt(0), u, p.parti);
  }

  /** Semak dan laksanakan peralihan. Pulang { berubah, daripada, kepada, peristiwa:[] }. */
  function prosesPeralihanKategori() {
    var s = S(), p = s && s.loadPlayer(), kosong = { berubah: false, peristiwa: [] };
    if (!p || p.tamat || !p.demografik) { return kosong; }
    var lama = p.demografik.kategoriKod, baru = kategoriSepatutnya(p);
    if (!baru || baru === lama) { return kosong; }

    var patch = { demografik: Object.assign({}, p.demografik, { kategoriKod: baru, kategori: NAMA_KATEGORI[baru] }) };
    var ikutAvatar = !p.avatar || p.avatar === lama;
    var SYm = root_sayap(), sayapLama = SYm ? SYm.kod(p) : null;
    var SAYAP_KAT = ['pemuda', 'puteri', 'wanita'];
    var ikutSayap = !!sayapLama && sayapLama === lama;                          // v5.9: laluan sayap mengikut kategori; laluan Utama tidak berubah
    if (ikutSayap) { patch.sayap = SAYAP_KAT.indexOf(baru) >= 0 ? baru : 'utama'; }
    var mesej = 'Memasuki tahun ' + p.tahun + ', umur anda ' + umurSemasa(p) + ' tahun, jadi kategori keahlian anda bertukar daripada ' + NAMA_KATEGORI[lama] + ' kepada ' + NAMA_KATEGORI[baru] + '.';
    var extra = '';
    if (ikutAvatar) { patch.avatar = baru; }
    if (ikutSayap) {
      var punyaSayap = (Array.isArray(p.jawatanList) ? p.jawatanList : []).some(function (j) { return j.kumpulan === 'sayap'; });
      if (punyaSayap && !(SYm && SYm.TRANSISI && SYm.TRANSISI[sayapLama])) { extra += ' Jawatan sayap yang anda pegang kekal sehingga pemilihan seterusnya, tetapi anda tidak lagi layak mempertahankannya.'; }
      if (p.pemilihan && p.pemilihan.daftar) {
        var pm = JSON.parse(JSON.stringify(p.pemilihan)), batal = 0;
        Object.keys(pm.daftar).forEach(function (k) {
          if (/^sayap_/.test(k) && !(pm.keputusan && pm.keputusan[k])) { delete pm.daftar[k]; batal++; }
        });
        if (batal) { patch.pemilihan = pm; extra += ' Pendaftaran pertandingan sayap yang belum selesai dibatalkan.'; }
      }
      extra += (baru === 'biasa' || baru === 'veteran') ? ' Kategori ini tiada jawatan sayap, jadi laluan anda kini Utama / Induk.' : ' Laluan sayap anda kini ' + NAMA_KATEGORI[baru] + ' dan anda layak bertanding jawatan sayap itu.';
    } else {
      extra = sayapLama === 'utama' ? ' Laluan Utama / Induk anda tidak berubah.' : ' Laluan sayap pilihan anda dikekalkan.';
    }
    if (!ikutAvatar) { extra += ' Avatar pilihan anda dikekalkan.'; }
    if (ikutSayap && SYm && SYm.bentukWarisan && (sayapLama === 'pemuda' || sayapLama === 'puteri') && patch.sayap !== sayapLama) {     // v6.5: Legacy Loyalty dibawa ke Dewan Induk
      patch.warisan = SYm.bentukWarisan(p, sayapLama);
      if (patch.warisan.bonus > 0) { extra += ' Transisi ke Dewan Induk: Legacy Loyalty +' + patch.warisan.bonus + ' kekuatan undi dalam pertandingan Induk (susut beransur selama ' + SYm.WARISAN.TAHUN + ' tahun), hasil IP dan sokongan akar umbi yang anda pupuk di ' + NAMA_KATEGORI[sayapLama] + '.'; }
    }
    var transisiRasmi = null;
    if (ikutSayap && SYm && SYm.TRANSISI && SYm.TRANSISI[sayapLama] && patch.sayap !== sayapLama) {       // v6.7: upacara graduasi, jawatan sayap lama dilepaskan
      var semua = Array.isArray(p.jawatanList) ? p.jawatanList : [], lepas = semua.filter(function (j) { return j.kumpulan === 'sayap' && j.sayap === sayapLama; });
      // v13.4: jawatan sayap TIDAK dilepaskan serta-merta; pemegang boleh menghabiskan penggal (Peraturan Pemuda 5.3, Puteri 4.2.1.2 dan 4.2.3.2). Jawatan tamat pada semakan penggal (jawatan.semakPenggalTamat).
      transisiRasmi = { jenis: 'transisi_rasmi', mesej: 'Upacara Graduasi Sayap ' + NAMA_KATEGORI[sayapLama] + ': anda mencapai had umur ' + SYm.TRANSISI[sayapLama].had + ' tahun dan dengan rasminya bertransisi ke Dewan Induk parti.' +
        (lepas.length ? ' Jawatan ' + lepas.map(function (j) { return j.jawatan; }).join(', ') + ' kekal sehingga tamat penggal, tetapi tidak boleh dipertahankan.' : '') + ' Anda kini bertanding jawatan Induk bermula di Cawangan.' + (patch.warisan && patch.warisan.bonus > 0 ? ' Legacy Loyalty +' + patch.warisan.bonus + ' dibawa bersama.' : '') };
    }
    var r = s.applyEffects({}, { kiraTindakan: false, patch: patch, log: { tindakan: 'kategori', nama: 'Kategori ' + NAMA_KATEGORI[lama] + ' → ' + NAMA_KATEGORI[baru], peringkat: 'hayat' } });
    if (!r || !r.ok) { return kosong; }
    var pw = [{ jenis: 'kategori_bertukar', mesej: mesej + extra }]; if (transisiRasmi) { pw.push(transisiRasmi); }
    return { berubah: true, daripada: lama, kepada: baru, peristiwa: pw };
  }

  /* ---------- v17.32 (baris 436): nasihat doktor ---------- */
  function idxP(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  /** Risiko separuh semasa kerja dikurangkan, berganda jika nasihat diabaikan (kesan dibawa ke semakan Januari berikutnya). */
  function faktorNasihat(p) { var x = p && p.nasihat; return !x || !x.pilih || idxP(p) > x.hingga ? 1 : x.pilih === 'kurang' ? CONFIG.NASIHAT.separuh : CONFIG.NASIHAT.ganda; }
  function nasihat(p) { var x = p && !p.tamat && p.nasihat; return x && x.tunggu ? { n: x.n, akhir: x.n >= CONFIG.NASIHAT.maks } : null; }
  function jawabNasihat(id) {
    var s = S(), p = s && s.loadPlayer(), x = nasihat(p); if (!x || ['ikut', 'kurang', 'abai'].indexOf(id) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (id === 'ikut') { var t = tamatkan('bersara_kesihatan'); return t.ok ? { ok: true, tamat: t.tamat, mesej: 'Anda mengikut nasihat doktor dan bersara.' } : t; }
    var r = s.applyEffects({}, { kiraTindakan: false, patch: { nasihat: { n: x.n, pilih: id, hingga: idxP(p) + CONFIG.NASIHAT.bulan } }, log: { tindakan: 'hayat_nasihat', nama: id === 'kurang' ? 'Mengurangkan kerja atas nasihat doktor' : 'Mengabaikan nasihat doktor', peringkat: 'hayat' } });
    return r && r.ok ? { ok: true, mesej: id === 'kurang' ? 'Anda mengurangkan kerja: AP −2 sebulan selama 12 bulan, risiko kesihatan separuh.' : 'Anda mengabaikan nasihat doktor. Risiko kesihatan berganda selama setahun.' } : { ok: false, ralat: (r && r.ralat) || 'Gagal menyimpan.' };
  }
  function prosesNasihat() {
    var s = S(), p = s && s.loadPlayer(), ev = []; if (!p || p.tamat || !p.nasihat) { return { peristiwa: ev }; }
    if (p.nasihat.tunggu && idxP(p) > p.nasihat.tunggu) { var h = jawabNasihat('kurang'); if (h.ok) { ev.push({ jenis: 'hayat_amaran', mesej: '🩺 ' + h.mesej }); } p = s.loadPlayer(); }
    if (p.nasihat.pilih === 'kurang' && idxP(p) <= p.nasihat.hingga) { s.applyEffects({ ap: -Math.min(CONFIG.NASIHAT.ap, Math.max(0, Number(p.ap) || 0)) }, { kiraTindakan: false, tanpaKesukaran: true }); }
    return { peristiwa: ev };
  }

  /** Tamatkan kerjaya dengan sebab tertentu dan simpan Legacy Summary. */
  function tamatkan(sebab) {
    var s = S(), p = s && s.loadPlayer();
    if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    if (p.tamat) { return { ok: false, ralat: 'Kerjaya anda sudah tamat.' }; }
    kemaskiniJawatanTertinggi(); p = s.loadPlayer();
    var legasi = bina(p, sebab);
    var r = s.applyEffects({}, { kiraTindakan: false, patch: { tamat: legasi }, log: { tindakan: 'hayat', nama: legasi.tajuk + ' pada usia ' + legasi.umur, peringkat: 'hayat' } });
    return r && r.ok ? { ok: true, tamat: legasi } : { ok: false, ralat: (r && r.ralat) || 'Gagal menamatkan kerjaya.' };
  }
  /** Bersara awal atas pilihan pemain (v5.3). */
  function bersaraAwal() { return tamatkan('bersara_sukarela'); }

  /** Padam profil dan mulakan semula tidak dibuat di sini; UI memanggil Save.clearPlayer(). */
  return {
    CONFIG: CONFIG, umurSemasa: umurSemasa, risikoTahunan: risikoTahunan, labelRisiko: labelRisiko, ringkasan: ringkasan,
    sudahTamat: sudahTamat, nasihat: nasihat, jawabNasihat: jawabNasihat, prosesNasihat: prosesNasihat, faktorNasihat: faktorNasihat, bersaraAwal: bersaraAwal, tamatkan: tamatkan, prosesTahunBaharu: prosesTahunBaharu, kemaskiniJawatanTertinggi: kemaskiniJawatanTertinggi,
    jawatanTertinggiSemasa: jawatanTertinggiSemasa, gelaranPangkat: gelaranPangkat, anugerahGelaran: anugerahGelaran,
    kategoriSepatutnya: kategoriSepatutnya, prosesPeralihanKategori: prosesPeralihanKategori
  };
});
/* js/polling.js */
;/* ==========================================================================
   Nusa Politik — js/polling.js   (v12.7)
   Enjin Kaji Selidik & Unjuran Pilihan Raya semasa kempen PRU/PRN (14 hari).
   Keadaan disimpan dalam kempen aktif: pru.aktif.polling = { atasPagar, kira, sejarah, amaranHari }.
   Unjuran diambil daripada formula keputusan sebenar (pru.js hitungKeputusan) tanpa unsur rawak, jadi
   kaji selidik "jujur": Selamat / Marginal / Ketinggalan ikut margin ralat. Pengundi atas pagar TIDAK
   mengubah keputusan, tetapi menentukan margin ralat (lebih ramai atas pagar = unjuran kurang pasti).
   SEMUA ANGKA DI BAWAH IALAH ANDAIAN PERMAINAN, bukan data tinjauan sebenar. Badan tinjauan ialah rekaan.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPolling = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  var CONFIG = {
    PENINJAU: 'Pusat Kajian Pendapat Nusa',                 // rekaan
    ATAS_PAGAR_MULA: { URBAN: 30, MIXED: 26, RURAL: 22 },  // % pengundi atas pagar pada hari 1
    ATAS_PAGAR_MIN: 4,
    MANIFESTO_TEPAT: -4,                                    // manifesto kena isu tempatan
    BAJET_RENDAH: 4,                                        // peruntukan di bawah minimum
    JENTERA_PER: 5, JENTERA_MAKS: 6,                        // setiap 5% jentera melebihi 55 = -1% atas pagar (maks -6)
    HARIAN: 0.5,                                            // pengundi membuat keputusan sendiri setiap hari
    KURANG: { ceramah: 1, ziarah: 1.2, digital: 0.8, rehat: 0, derma: 0.3, jelajah: 1.5, bantuan: 1.5, media: 1.2 },   // x pengganda kawasan
    MOE_ASAS: 2, MOE_PAGAR: 0.15,                           // margin ralat = 2 + 0.15 x atas pagar
    DEMO_HAD: 10,
    DEMO: {
      bandar: { nama: 'Pengundi Bandar', ikon: '🏙️', asas: 0, profil: { URBAN: 1, MIXED: 0, RURAL: -2 }, tindakan: { digital: 1.2, media: 1.5, ceramah: 0.3 } },
      luar:   { nama: 'Luar Bandar / Pedalaman', ikon: '🌾', asas: 0, profil: { URBAN: -2, MIXED: 0, RURAL: 1 }, tindakan: { ziarah: 1.2, ceramah: 0.8, bantuan: 1.5, jelajah: 1 } },
      belia:  { nama: 'Belia (18-30)', ikon: '🧑‍🎓', asas: -2, profil: {}, tindakan: { digital: 1.5, media: 1, jelajah: 0.5 } }
    }
  };
  var STATUS = { SELAMAT: 'Selamat', MARGINAL: 'Marginal/Sengit', KETINGGALAN: 'Ketinggalan' };

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function r1(n) { return Math.round(n * 10) / 10; }
  function isuTepat(a) { return (a.manifestoChoice || []).indexOf(a.isuTempatan) >= 0; }

  /** Mulakan keadaan polling apabila kempen bermula (selepas manifesto dan peruntukan dana ditetapkan). */
  function mula(a) {
    if (!a) { return null; }
    var u = CONFIG.ATAS_PAGAR_MULA[a.constituencyType] || CONFIG.ATAS_PAGAR_MULA.MIXED;
    if (isuTepat(a)) { u += CONFIG.MANIFESTO_TEPAT; }
    if (a.bajetRendah) { u += CONFIG.BAJET_RENDAH; }
    u -= clamp(Math.floor(((Number(a.jentera) || 55) - 55) / CONFIG.JENTERA_PER), 0, CONFIG.JENTERA_MAKS);
    a.polling = { atasPagar: clamp(u, CONFIG.ATAS_PAGAR_MIN, 40), kira: {}, sejarah: [], amaranHari: null };
    a.polling.sejarah.push({ hari: a.hari || 0, anda: unjuran(a).anda });
    return a.polling;
  }
  /** Simpanan lama (kempen bermula sebelum v12.7): bina keadaan polling secara malas. */
  function pastikan(a) {
    if (!a.polling) { mula(a); a.polling.atasPagar = clamp(a.polling.atasPagar - (a.hari || 0) * CONFIG.HARIAN, CONFIG.ATAS_PAGAR_MIN, 40); }
    return a.polling;
  }

  /** Selepas tindakan kempen: kurangkan atas pagar (x pengganda kawasan) dan kira tindakan untuk demografi. */
  function selepasTindakan(a, id, pengganda) {
    var pl = pastikan(a), k = CONFIG.KURANG[id] || 0;
    pl.atasPagar = r1(clamp(pl.atasPagar - k * (pengganda || 1), CONFIG.ATAS_PAGAR_MIN, 40));
    pl.kira[id] = (pl.kira[id] || 0) + 1;
  }
  /** Setiap hari kempen berlalu: sebahagian pengundi membuat keputusan sendiri; rekod unjuran harian. */
  function selepasHari(a) {
    var pl = pastikan(a);
    pl.atasPagar = r1(clamp(pl.atasPagar - CONFIG.HARIAN, CONFIG.ATAS_PAGAR_MIN, 40));
    pl.sejarah.push({ hari: a.hari, anda: unjuran(a).anda });
    if (pl.sejarah.length > 16) { pl.sejarah = pl.sejarah.slice(-16); }
  }

  /** Unjuran akhir tanpa rawak, sama dengan pru.js hitungKeputusan (purata rawak = 0, purata isu = +2/-1 x 0.5). */
  function unjuran(a) {
    var s1 = clamp(30 + (Number(a.voterSupport) || 0) * 0.4 + (isuTepat(a) ? 1 : -0.5) + (a.ofsetKerusi || 0), 5, 95);
    var PECAH_3 = 0.8;
    try { var PR = root.MyPolitikPRU; if (PR && PR.CONFIG && PR.CONFIG.PECAH_3) { PECAH_3 = PR.CONFIG.PECAH_3; } } catch (e) { /* lalai */ }
    if (a.isThreeCorneredFight) { var an = s1 * PECAH_3; return { anda: r1(an), rakan: r1(s1 - an), lawan: r1(100 - s1) }; }
    return { anda: r1(s1), rakan: 0, lawan: r1(100 - s1) };
  }

  /** Hasil kaji selidik penuh untuk paparan. */
  function kira(a) {
    if (!a || a.fasa !== 'kempen') { return null; }
    var pl = pastikan(a), u = pl.atasPagar, pj = unjuran(a), saing = Math.max(pj.lawan, pj.rakan);
    var moe = r1(CONFIG.MOE_ASAS + u * CONFIG.MOE_PAGAR), lead = r1(pj.anda - saing);
    var status = lead > moe ? STATUS.SELAMAT : lead >= -moe ? STATUS.MARGINAL : STATUS.KETINGGALAN;
    var f = 1 - u / 100, h2h = pj.anda + saing > 0 ? pj.anda / (pj.anda + saing) * 100 : 50;
    var awal = pl.sejarah.length ? pl.sejarah[0].anda : pj.anda;
    var demo = Object.keys(CONFIG.DEMO).map(function (k) {
      var d = CONFIG.DEMO[k], off = d.asas + (d.profil[a.constituencyType] || 0);
      if (k === 'belia') { var MDl = root.MyPolitikMedia, Sl = root.MyPolitikSave, pl0 = Sl && Sl.loadPlayer ? Sl.loadPlayer() : null; if (MDl && MDl.getMedia && pl0) { off += Math.round(((Number(MDl.getMedia(pl0).belia) || 50) - 50) / 10); } }   // v14.51: segmen Belia ikut meter
      Object.keys(d.tindakan).forEach(function (t) { off += (pl.kira[t] || 0) * d.tindakan[t]; });
      var v = r1(clamp(h2h + clamp(off, -CONFIG.DEMO_HAD, CONFIG.DEMO_HAD), 5, 95));
      return { kod: k, nama: d.nama, ikon: d.ikon, anda: v, cenderung: cenderung(v) };
    });
    demo.push({ kod: 'pagar', nama: 'Atas Pagar', ikon: '🤔', anda: r1(h2h), atasPagar: u, cenderung: u <= 8 ? 'Kebanyakan sudah membuat keputusan' : cenderung(h2h) });
    return {
      peninjau: CONFIG.PENINJAU, hari: a.hari || 0,
      projectedVoteShare: pj,                                                        // unjuran akhir (atas pagar diagih)
      semasa: { anda: r1(pj.anda * f), rakan: r1(pj.rakan * f), lawan: r1(pj.lawan * f), atasPagar: u },   // bar tinjauan hari ini
      undecidedVoters: u, moe: moe, lead: lead, seatStatus: status,
      swing: r1(pj.anda - awal), sejarah: pl.sejarah.slice(), demografi: demo
    };
  }
  function cenderung(v) { return v >= 52 ? 'Condong kepada anda' : v >= 48 ? 'Berbelah bahagi' : 'Condong kepada lawan'; }

  /** Amaran Marginal sekali sehari (dipanggil dalam pru.js sebelum simpan, supaya bendera tersimpan). */
  function amaran(a) {
    var k = kira(a); if (!k || k.seatStatus !== STATUS.MARGINAL || a.campaignDaysLeft <= 0) { return null; }
    if (a.polling.amaranHari === a.hari) { return null; }
    a.polling.amaranHari = a.hari;
    return 'Kaji selidik: kerusi anda Marginal/Sengit (beza ' + (k.lead >= 0 ? '+' : '') + k.lead + ' mata, margin ralat ±' + k.moe + '). ' + a.campaignDaysLeft + ' hari lagi sebelum Hari Mengundi. Tumpukan sumber kempen di sini.';
  }

  return { CONFIG: CONFIG, STATUS: STATUS, mula: mula, selepasTindakan: selepasTindakan, selepasHari: selepasHari, unjuran: unjuran, kira: kira, amaran: amaran };
});
/* js/warroom.js */
;/* ==========================================================================
   Nusa Politik — js/warroom.js   (v12.8)
   Bilik Gerakan (War Room) & Pengagihan Jentera Lapangan semasa kempen PRU/PRN.
   Keadaan disimpan dalam kempen aktif: pru.aktif.warRoom = { zon:[...], burnout, hantarHari, log, perluNama }.
   partyMachineryPoints = a.jentera (Tenaga jentera sedia ada, 0-100); campaignBudget = a.campaignFunds (Dana kempen).
   Setiap zon: { nama, berat, kehadiran (machineryPresence: 0-100, 50 = seimbang dengan lawan), hotspot (1-3), ofset }.
   localSupport zon = a.voterSupport + ofset. Kesan harian zon dijumlah (ikut berat) dan ditambah kepada a.voterSupport,
   jadi War Room memang mengubah keputusan pilihan raya.
   SEMUA ANGKA DI BAWAH IALAH ANDAIAN PERMAINAN.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikWarRoom = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  var CONFIG = {
    ZON: 5,                                   // bilangan zon (DM terbesar bagi DUN; DUN bagi Parlimen)
    HOTSPOT_TINGGI: [1, 2],                   // bilangan zon tentangan tinggi
    HANTAR: { jentera: 12, dana: 1200, kehadiran: 20 },
    HANTAR_SEHARI: 2,
    PENGARUH: 0.05,                           // sokongan zon sehari = (kehadiran - paras asal zon) x 0.05
    PULANG: 0.1,                              // kehadiran kembali 10% sehari ke arah paras asal zon apabila jentera ditarik balik
    ASAS: { 1: 50, 2: 45, 3: 38 },            // paras asal kehadiran ikut tahap tentangan (lawan lebih kuat di zon Tinggi)
    TANGKIS: 60,                              // kehadiran >= 60 menangkis serangan
    RUGI_SERANG: 0.1,                          // sokongan zon hilang sehari = hotspot x 0.3 jika tidak ditangkis
    BURNOUT: { KOSONG: 20, RENDAH_JENTERA: 20, RENDAH_SEHARI: 6, PULIH_JENTERA: 50, PULIH_SEHARI: 4, REHAT: 15, KESAN_MAKS: 0.5 }
  };
  var HOTSPOT = { 1: 'Rendah', 2: 'Sederhana', 3: 'Tinggi' };
  var GENERIK = {
    URBAN: ['Pusat Bandar', 'Taman Perumahan', 'Kawasan Perindustrian', 'Pinggir Bandar', 'Kampung Bandar'],
    RURAL: ['Pekan Kecil', 'Kampung Tradisional', 'Tanah Rancangan', 'Kawasan Ladang', 'Kampung Pedalaman'],
    MIXED: ['Pekan Utama', 'Taman Perumahan', 'Kampung Tradisional', 'Tanah Rancangan', 'Pinggir Pekan']
  };

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function r1(n) { return Math.round(n * 10) / 10; }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rngDari(benih) { var a = benih | 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  /** Mulakan Bilik Gerakan apabila kempen bermula. Zon bernama generik dahulu; nama sebenar (DM / DUN) diisi oleh namakan(). */
  function mula(a, p) {
    if (!a) { return null; }
    var rng = rngDari(hash(((p && p.id) || '') + '|' + ((a.kerusi && a.kerusi.nama) || '') + '|' + (a.candidateType || ''))), n = CONFIG.ZON;
    var nama = GENERIK[a.constituencyType] || GENERIK.MIXED, tinggi = CONFIG.HOTSPOT_TINGGI[0] + Math.floor(rng() * (CONFIG.HOTSPOT_TINGGI[1] - CONFIG.HOTSPOT_TINGGI[0] + 1));
    var zon = [];
    for (var i = 0; i < n; i++) {
      zon.push({ nama: 'Zon ' + nama[i % nama.length], berat: 1 / n, hotspot: 1 + Math.floor(rng() * 2), ofset: 0, kehadiran: 0 });
    }
    for (var t = 0; t < tinggi; t++) { zon[Math.floor(rng() * n)].hotspot = 3; }
    zon.forEach(function (z) { z.kehadiran = CONFIG.ASAS[z.hotspot] + Math.round(rng() * 4 - 2); });
    zon.forEach(function (z) { z.ofset = z.hotspot === 3 ? -5 : z.hotspot === 1 ? 3 : 0; });
    seimbangOfset(zon);
    a.warRoom = { zon: zon, burnout: 0, hantarHari: { hari: a.hari || 0, n: 0 }, log: [], perluNama: true };
    return a.warRoom;
  }
  function pastikan(a) { if (!a.warRoom) { mula(a); } return a.warRoom; }
  /** Purata berwajaran ofset = 0, supaya a.voterSupport kekal purata kawasan. */
  function seimbangOfset(zon) { var m = zon.reduce(function (s, z) { return s + z.berat * z.ofset; }, 0); zon.forEach(function (z) { z.ofset = r1(z.ofset - m); }); }

  /** Isi nama sebenar zon: [{ nama, berat }]. Hanya bila belum ada penghantaran jentera (supaya zon tidak bertukar di tengah kempen). */
  function namakan(a, senarai) {
    var w = pastikan(a); if (!w.perluNama) { return false; }
    w.perluNama = false;
    if (!Array.isArray(senarai) || senarai.length < 2) { return true; }
    var ls = senarai.slice(0, CONFIG.ZON), jum = ls.reduce(function (s, x) { return s + (Number(x.berat) || 1); }, 0);
    if (ls.length !== w.zon.length) {
      var lama = w.zon; w.zon = ls.map(function (x, i) { var z = lama[i % lama.length]; return { nama: x.nama, berat: 0, hotspot: z.hotspot, ofset: z.ofset, kehadiran: z.kehadiran }; });
    }
    ls.forEach(function (x, i) { w.zon[i].nama = x.nama; w.zon[i].berat = (Number(x.berat) || 1) / jum; });
    seimbangOfset(w.zon);
    return true;
  }

  function kosHantar(a) { return { jentera: CONFIG.HANTAR.jentera, dana: CONFIG.HANTAR.dana }; }
  /** Boleh hantar jentera ke zon i? */
  function statusHantar(a, i) {
    var w = pastikan(a), z = w.zon[i];
    if (!a || a.fasa !== 'kempen' || a.campaignDaysLeft <= 0) { return { boleh: false, sebab: 'Kempen telah tamat.' }; }
    if (a.kejutanAktif) { return { boleh: false, sebab: 'Selesaikan kejutan kempen dahulu.' }; }
    if (!z) { return { boleh: false, sebab: 'Zon tidak sah.' }; }
    if (w.hantarHari.hari === a.hari && w.hantarHari.n >= CONFIG.HANTAR_SEHARI) { return { boleh: false, sebab: 'Had ' + CONFIG.HANTAR_SEHARI + ' penghantaran sehari.' }; }
    if ((Number(a.campaignFunds) || 0) < CONFIG.HANTAR.dana) { return { boleh: false, sebab: 'Dana kempen tidak cukup.' }; }
    if (z.kehadiran >= 95) { return { boleh: false, sebab: 'Jentera sudah menguasai zon ini.' }; }
    return { boleh: true, sebab: '' };
  }
  /** Hantar jentera ke zon i. Jika tenaga jentera tidak cukup, jentera habis (0) dan keletihan kempen naik. */
  function hantar(a, i) {
    var st = statusHantar(a, i); if (!st.boleh) { return { ok: false, ralat: st.sebab }; }
    var w = a.warRoom, z = w.zon[i], k = CONFIG.HANTAR, habis = (Number(a.jentera) || 0) < k.jentera;
    if (w.hantarHari.hari !== a.hari) { w.hantarHari = { hari: a.hari, n: 0 }; }
    w.hantarHari.n += 1;
    a.campaignFunds -= k.dana; a.jentera = clamp((Number(a.jentera) || 0) - k.jentera, 0, 100);
    var tambah = Math.round(k.kehadiran * faktor(a));
    z.kehadiran = clamp(z.kehadiran + tambah, 0, 95);
    if (habis) { w.burnout = clamp(w.burnout + CONFIG.BURNOUT.KOSONG, 0, 100); }
    var mesej = 'Jentera dihantar ke ' + z.nama + ': kehadiran +' + tambah + ' (kini ' + z.kehadiran + ').' + (habis ? ' Tenaga jentera habis: keletihan kempen +' + CONFIG.BURNOUT.KOSONG + '.' : '');
    catat(w, a.hari, mesej);
    return { ok: true, mesej: mesej, habis: habis };
  }
  function catat(w, hari, teks) { w.log.unshift({ hari: hari, teks: teks }); w.log = w.log.slice(0, 12); }

  /** Pengganda keberkesanan kempen akibat keletihan (1 = penuh, 0.5 = separuh). */
  function faktor(a) { var b = a && a.warRoom ? Number(a.warRoom.burnout) || 0 : 0; return Math.round((1 - clamp(b, 0, 100) / 100 * CONFIG.BURNOUT.KESAN_MAKS) * 100) / 100; }

  /** Selepas tindakan kempen biasa: Rehat menurunkan keletihan. */
  function selepasTindakan(a, id) {
    var w = pastikan(a);
    if (id === 'rehat') { w.burnout = clamp(w.burnout - CONFIG.BURNOUT.REHAT, 0, 100); }
  }

  /** Setiap hari: pengaruh jentera pada sokongan zon, serangan lawan (Machinery Clash), susut kehadiran, keletihan. Mengubah a.voterSupport. */
  function selepasHari(a, rng) {
    var w = pastikan(a), f = faktor(a), B = CONFIG.BURNOUT, D = 0, tangkis = [], kalah = [];
    rng = rng || Math.random;
    w.zon.forEach(function (z) {
      var d = (z.kehadiran - CONFIG.ASAS[z.hotspot]) * CONFIG.PENGARUH * f;
      if (z.hotspot >= 2) {
        if (z.kehadiran >= CONFIG.TANGKIS) { tangkis.push(z.nama); } else { d -= z.hotspot * CONFIG.RUGI_SERANG; kalah.push(z.nama); }
      }
      z.kehadiran = clamp(Math.round(z.kehadiran + (CONFIG.ASAS[z.hotspot] - z.kehadiran) * CONFIG.PULANG), 20, 95);
      z.d = d; D += z.berat * d;
    });
    w.zon.forEach(function (z) { z.ofset = r1(z.ofset + z.d - D); delete z.d; });
    a.voterSupport = clamp(Math.round(((Number(a.voterSupport) || 0) + D) * 10) / 10, 0, 100);
    if ((Number(a.jentera) || 0) < B.RENDAH_JENTERA) { w.burnout = clamp(w.burnout + B.RENDAH_SEHARI, 0, 100); }
    else if ((Number(a.jentera) || 0) >= B.PULIH_JENTERA) { w.burnout = clamp(w.burnout - B.PULIH_SEHARI, 0, 100); }
    if (tangkis.length) { catat(w, a.hari, 'Serangan lawan ditangkis di ' + tangkis.join(', ') + '.'); }
    if (kalah.length) { catat(w, a.hari, 'Lawan mara di ' + kalah.join(', ') + ' (jentera kita lemah).'); }
    return r1(D);
  }

  function statusZon(z) { return z.kehadiran >= 60 ? 'Dikuasai kita' : z.kehadiran >= 45 ? 'Seimbang' : 'Dikuasai lawan'; }
  /** Keadaan penuh untuk paparan. */
  function kira(a) {
    if (!a || a.fasa !== 'kempen') { return null; }
    var w = pastikan(a), vs = Number(a.voterSupport) || 0;
    return {
      partyMachineryPoints: Math.round(Number(a.jentera) || 0), campaignBudget: Math.round(Number(a.campaignFunds) || 0),
      burnout: Math.round(w.burnout), faktor: faktor(a), kos: kosHantar(a), perluNama: !!w.perluNama,
      hantarBaki: CONFIG.HANTAR_SEHARI - (w.hantarHari.hari === a.hari ? w.hantarHari.n : 0),
      zon: w.zon.map(function (z, i) {
        var st = statusHantar(a, i);
        return { i: i, zoneName: z.nama, berat: Math.round(z.berat * 100), machineryPresence: z.kehadiran, hotspotLevel: z.hotspot, hotspotNama: HOTSPOT[z.hotspot],
          localSupport: r1(clamp(vs + z.ofset, 0, 100)), status: statusZon(z), boleh: st.boleh, sebab: st.sebab };
      }),
      log: w.log.slice(0, 4)
    };
  }

  /* ---------- Nama zon sebenar (pelayar sahaja, tak segerak) ---------- */
  function nz(x) { return String(x || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  /** Pulang Promise<[{nama, berat}]> daripada data peta (UMNO: DM / DUN sebenar) atau data parti Sarawak. Gagal = []. */
  function cariNama(p, a) {
    var G = root.MyPolitikGeo, SWp = p && /^(PBB|PRS|SUPP|PDP|PSB)$/.test(p.parti), nama = a && a.kerusi ? a.kerusi.nama : '';
    try {
      if (SWp) { return cariNamaSW(p, a); }
      if (!G || !G.muat) { return Promise.resolve([]); }
      return G.muat(['parlimen', 'dun']).then(function () {
        if (a.candidateType === 'PARLIMEN') {
          var pl = G.getFitur('parlimen').filter(function (f) { return nz(f.nama) === nz(nama); })[0]; if (!pl) { return []; }
          var duns = G.getFitur('dun').filter(function (f) { return f.parlimen === pl.id; });
          if (duns.length >= 2) { return duns.map(function (f) { return { nama: f.nama, berat: 1 }; }); }
          return G.muatDM(pl.negeri).then(function () { return dmTerbesar(G, function (f) { return f.parlimen === pl.id; }); });
        }
        var dn = G.getFitur('dun').filter(function (f) { return nz(f.nama) === nz(nama); })[0]; if (!dn) { return []; }
        return G.muatDM(dn.negeri).then(function () { return dmTerbesar(G, function (f) { return f.dun === dn.id; }); });
      }).catch(function () { return []; });
    } catch (e) { return Promise.resolve([]); }
  }
  function dmTerbesar(G, tapis) {
    return G.getFitur('dm').filter(tapis).map(function (f) { var d = G.getDemografi ? G.getDemografi('dm', f.id) : null; return { nama: f.nama, berat: d && d.JUMLAH_PEMILIH ? d.JUMLAH_PEMILIH : 1 }; })
      .sort(function (x, y) { return y.berat - x.berat; }).slice(0, CONFIG.ZON);
  }
  function cariNamaSW(p, a) {
    var P = root.MyPolitikParti, D = root.MyPolitikData, nama = a.kerusi ? a.kerusi.nama : '';
    if (a.candidateType === 'PARLIMEN') {
      return fetch('data/pbb-dun.json').then(function (r) { return r.json(); }).then(function (j) {
        return Object.keys(j).map(function (k) { return j[k]; }).filter(function (d) { return nz(d.parlimen) === nz(nama) || (d.pl && nz(d.pl.nama) === nz(nama)); })
          .map(function (d) { return { nama: d.nama, berat: d.pemilih || 1 }; });
      }).catch(function () { return []; });
    }
    if (!P || !P.info || !D || typeof fetch !== 'function') { return Promise.resolve([]); }
    return fetch(P.info(p.parti).data).then(function (r) { return r.text(); }).then(function (t) {
      var h = D.rowsToHierarchy(D.teksKeBaris(t)), dun = null;
      h.bahagian.forEach(function (b) { (b.dun || []).forEach(function (d) { if (nz(d.nama) === nz(nama)) { dun = d; } }); });
      if (!dun) { return []; }
      return (dun.cawangan || []).map(function (c) { return { nama: c.nama, berat: Number(c.jumlah) || 1 }; }).sort(function (x, y) { return y.berat - x.berat; }).slice(0, CONFIG.ZON);
    }).catch(function () { return []; });
  }

  return { CONFIG: CONFIG, HOTSPOT: HOTSPOT, mula: mula, namakan: namakan, statusHantar: statusHantar, hantar: hantar, faktor: faktor,
    selepasTindakan: selepasTindakan, selepasHari: selepasHari, kira: kira, cariNama: cariNama };
});
