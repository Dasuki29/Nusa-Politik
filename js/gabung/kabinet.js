/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/kabinet.js */
;/* ==========================================================================
   Nusa Politik — js/kabinet.js   (v7.5)
   Sistem Pembentukan Kabinet & EXCO Negeri:
     1. State p.kabinet: hasGovernmentRole, roleLevel ('NONE'|'EXCO_NEGERI'|'TIMBALAN_MENTERI'|'MENTERI_PENUH'),
        portfolioName, governanceRating (0-100) dan tekananPolitik.
     2. Lobi Portfolio selepas menang kerusi (DUN -> EXCO; Parlimen -> Timbalan Menteri / Menteri Penuh),
        menggunakan Pengaruh (IP) dan Dana. Hanya dibuka jika parti membentuk kerajaan (diputuskan oleh pru.js).
     3. v2.0: KPI Portfolio (label & arah), Dilema Menteri/EXCO (Tindakan Tegas vs Jalan Pintas Politik) yang menjejaskan
        populariti nasional dan risiko rombakan, serta Peruntukan Projek Pembangunan (CDF) ke kawasan sendiri -> IP.
     4. Acara pentadbiran bulanan: elaun (Dana & IP), isu kementerian, penarafan tadbir urus dan tekanan politik.
        Penarafan di bawah 30% dua bulan berturut-turut = rombakan kabinet (jawatan hilang).
   Andaian (laras dalam CONFIG): semua nilai ialah anggaran permainan. Tiada sistem kerajaan sebenar;
   jawatan kerajaan hanya memberi elaun dan acara pentadbiran.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKabinet = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  /** v10.0: parti Sarawak (PBB mod penuh; PRS dan lain-lain mod ringan) guna enjin Sarawak yang sama. */
  function SW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function DATA() { return modul('MyPolitikKabinetData', 'kabinet-data.js'); }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = {
    LOBI_PERCUBAAN: 3, LOBI_GAGAL_PULANG: 0.5, HAD_PILIHAN: 5,                          // v7.42: had pilihan portfolio Parlimen dipaparkan
    RATING_AWAL: 50, TEKANAN_AWAL: 20,
    RATING_RENDAH: 30, BULAN_RENDAH_ROMBAK: 2,
    TEKANAN_TINGGI: 80, TEKANAN_SUSUT: 2,
    PELUANG_ACARA: 0.7,
    ROMBAK: { reputasi: -5 },
    POP_AWAL: 50, POP_RENDAH: 30, POP_IP_BAGI: 10, POP_IP_MIN: -3, POP_IP_MAKS: 5,       // populariti nasional -> bonus IP bulanan
    ROMBAK_AMBANG: 60, ROMBAK_SUSUT: 3, ROMBAK_SUSUT_TADBIR: [[70, 6], [50, 4]], KETUA_STABIL: -3, PM_RATING_SASARAN: 55,   // v14.59: susut ikut penarafan; tekanan kepimpinan PM / MB
    ROMBAK_POP_RENDAH: 4, ROMBAK_PELUANG_MIN: 0.1, ROMBAK_PELUANG_MAKS: 0.6,
    DILEMA_PELUANG: 0.5,                                                                  // sebahagian acara bulanan ialah dilema
    CDF: { BULANAN: { EXCO_NEGERI: 3000, MENTERI_BESAR: 6000, TIMBALAN_MENTERI: 5000, MENTERI_PENUH: 8000, TIMBALAN_PM: 9000, PERDANA_MENTERI: 12000 }, TOPI_BULAN: 2, HAD_KALI: 2, RM_SEIP: 200,
           PILIHAN: [2000, 5000, 10000], KECIL: 2000, RATING_BESAR: -2, TEKANAN_BESAR: 3, ROMBAK_BESAR: 4, TERSADAI_RATING: -2 }
  };

  var TAHAP = {
    EXCO_NEGERI: { nama: 'EXCO Negeri', elaun: { myr: 8000, ip: 8 } },
    MENTERI_BESAR: { nama: 'Menteri Besar', elaun: { myr: 18000, ip: 18 } },                           // v7.63: kerajaan negeri (label 'Ketua Menteri' ikut negeri)
    TIMBALAN_MENTERI: { nama: 'Timbalan Menteri', elaun: { myr: 10848, ip: 12 } },
    MENTERI_PENUH: { nama: 'Menteri Penuh', elaun: { myr: 14907, ip: 20 } },
    TIMBALAN_PM: { nama: 'Timbalan Perdana Menteri', elaun: { myr: 18168, ip: 25 } },        // v7.22: hanya melalui rundingan kerajaan (Presiden)
    PERDANA_MENTERI: { nama: 'Perdana Menteri', elaun: { myr: 22827, ip: 30 } }   // v14.42: skala elaun disusun semula (PM tertinggi)
  };
  var PORTFOLIO = {
    DUN: [
      /* v13.69: 9 portfolio EXCO yang boleh dilobi (portfolio 1, Tanah & Kewangan, dipegang MB/KM: PORTFOLIO_MB). ANDAIAN: IP, kos dan peluang ialah nilai permainan. */
      { id: 'exco_luarbandar', tahap: 'EXCO_NEGERI', nama: 'EXCO Pembangunan Luar Bandar, Pertanian & Keterjaminan Makanan', ip: 100, myr: 1500, asas: 0.75, risiko: 'rendah', kategori: 'ekonomi', ikon: '🌾' },
      { id: 'exco_kebajikan', tahap: 'EXCO_NEGERI', nama: 'EXCO Kebajikan, Pembangunan Wanita & Keluarga', ip: 100, myr: 1500, asas: 0.75, risiko: 'rendah', kategori: 'kesihatan', ikon: '🤝' },
      { id: 'exco_belia',     tahap: 'EXCO_NEGERI', nama: 'EXCO Pembangunan Belia, Sukan & NGO', ip: 100, myr: 1500, asas: 0.75, risiko: 'rendah', kategori: 'pendidikan', ikon: '⚽' },
      { id: 'exco_kerjaraya', tahap: 'EXCO_NEGERI', nama: 'EXCO Kerja Raya, Infrastruktur & Kemudahan Awam', ip: 120, myr: 2000, asas: 0.65, risiko: 'sederhana', kategori: 'infra', ikon: '🏗️' },
      { id: 'exco_pelancongan', tahap: 'EXCO_NEGERI', nama: 'EXCO Pelancongan, Kebudayaan & Warisan', ip: 120, myr: 2000, asas: 0.65, risiko: 'sederhana', kategori: 'infra', ikon: '🎭' },
      { id: 'exco_pendidikan', tahap: 'EXCO_NEGERI', nama: 'EXCO Pendidikan, Pengajian Tinggi & Sumber Manusia', ip: 130, myr: 2200, asas: 0.62, risiko: 'sederhana', kategori: 'pendidikan', ikon: '🎓' },
      { id: 'exco_agama',     tahap: 'EXCO_NEGERI', nama: 'EXCO Hal Ehwal Agama Islam & Adat Istiadat Melayu', ip: 140, myr: 2400, asas: 0.6, risiko: 'sederhana', kategori: 'kesihatan', ikon: '🕌', islam: true },
      { id: 'exco_ktp',       tahap: 'EXCO_NEGERI', nama: 'EXCO Kerajaan Tempatan, Perumahan & Pengangkutan', ip: 150, myr: 2500, asas: 0.58, risiko: 'sederhana', kategori: 'infra', ikon: '🏙️' },
      { id: 'exco_pelaburan', tahap: 'EXCO_NEGERI', nama: 'EXCO Pelaburan, Perdagangan, Perindustrian & PKS', ip: 200, myr: 3500, asas: 0.5, risiko: 'sederhana', kategori: 'ekonomi', ikon: '🏭' }
    ],
    /* v13.83: Kabinet Negeri Sarawak ikut susunan sebenar (Premier + 10 Menteri; 3 disertai Timbalan Premier). Kewangan dan Ekonomi Baharu,
       Sumber Asli dan Pembangunan Bandar, serta Tenaga dan Kelestarian Alam Sekitar dipegang Premier (tidak boleh dilobi).
       'tindakan' = set tindakan Pejabat EXCO yang dikongsi. ANDAIAN: IP, kos dan peluang ialah nilai permainan. */
    SARAWAK: [
      { id: 'sw_infra', tahap: 'EXCO_NEGERI', nama: 'Timbalan Premier & Menteri Infrastruktur dan Pembangunan Pelabuhan Sarawak', ip: 200, myr: 3500, asas: 0.5, risiko: 'sederhana', kategori: 'infra', ikon: '🏗️', tindakan: 'exco_kerjaraya' },
      { id: 'sw_perdagangan', tahap: 'EXCO_NEGERI', nama: 'Timbalan Premier & Menteri Perdagangan Antarabangsa, Industri dan Pelaburan Sarawak', ip: 200, myr: 3500, asas: 0.5, risiko: 'sederhana', kategori: 'ekonomi', ikon: '🏭', tindakan: 'exco_pelaburan' },
      { id: 'sw_kesihatan', tahap: 'EXCO_NEGERI', nama: 'Timbalan Premier & Menteri Kesihatan Awam, Perumahan dan Kerajaan Tempatan Sarawak', ip: 200, myr: 3500, asas: 0.5, risiko: 'sederhana', kategori: 'kesihatan', ikon: '🏥', tindakan: 'exco_ktp' },
      { id: 'sw_jpm', tahap: 'EXCO_NEGERI', nama: 'Menteri di Jabatan Premier Sarawak', ip: 150, myr: 2500, asas: 0.58, risiko: 'sederhana', kategori: 'kesihatan', ikon: '🏛️', tindakan: 'exco_kebajikan' },
      { id: 'sw_wilayah', tahap: 'EXCO_NEGERI', nama: 'Menteri Industri Makanan, Komoditi dan Pembangunan Wilayah Sarawak', ip: 120, myr: 2000, asas: 0.65, risiko: 'sederhana', kategori: 'ekonomi', ikon: '🌾', tindakan: 'exco_luarbandar' },
      { id: 'sw_pengangkutan', tahap: 'EXCO_NEGERI', nama: 'Menteri Pengangkutan Sarawak', ip: 120, myr: 2000, asas: 0.65, risiko: 'sederhana', kategori: 'infra', ikon: '🚌', tindakan: 'exco_kerjaraya' },
      { id: 'sw_utiliti', tahap: 'EXCO_NEGERI', nama: 'Menteri Utiliti dan Telekomunikasi Sarawak', ip: 120, myr: 2000, asas: 0.65, risiko: 'sederhana', kategori: 'infra', ikon: '💡', tindakan: 'exco_kerjaraya' },
      { id: 'sw_pelancongan', tahap: 'EXCO_NEGERI', nama: 'Menteri Pelancongan, Industri Kreatif dan Seni Persembahan Sarawak', ip: 120, myr: 2000, asas: 0.65, risiko: 'sederhana', kategori: 'infra', ikon: '🎭', tindakan: 'exco_pelancongan' },
      { id: 'sw_wanita', tahap: 'EXCO_NEGERI', nama: 'Menteri Wanita, Kanak-kanak dan Pembangunan Kesejahteraan Komuniti Sarawak', ip: 100, myr: 1500, asas: 0.75, risiko: 'rendah', kategori: 'kesihatan', ikon: '🤝', tindakan: 'exco_kebajikan' },
      { id: 'sw_pendidikan', tahap: 'EXCO_NEGERI', nama: 'Menteri Pendidikan, Inovasi dan Pembangunan Bakat Sarawak', ip: 130, myr: 2200, asas: 0.62, risiko: 'sederhana', kategori: 'pendidikan', ikon: '🎓', tindakan: 'exco_pendidikan' },
      /* v16.29 (maklum balas baris 121): Timbalan Menteri negeri. Tahap dan elaun sama dengan EXCO_NEGERI; tidak dikira sebagai Menteri untuk gelaran Dato Sri. */
      { id: 'sw_tm_infra', timbalan: true, tahap: 'EXCO_NEGERI', nama: 'Timbalan Menteri Pembangunan Infrastruktur Sarawak', ip: 80, myr: 1200, asas: 0.8, risiko: 'rendah', kategori: 'infra', ikon: '🏗️', tindakan: 'exco_kerjaraya' },
      { id: 'sw_tm_perumahan', timbalan: true, tahap: 'EXCO_NEGERI', nama: 'Timbalan Menteri Kesihatan Awam dan Perumahan Sarawak', ip: 80, myr: 1200, asas: 0.8, risiko: 'rendah', kategori: 'kesihatan', ikon: '🏥', tindakan: 'exco_kebajikan' },
      { id: 'sw_tm_pertanian', timbalan: true, tahap: 'EXCO_NEGERI', nama: 'Timbalan Menteri Industri Makanan dan Komoditi Sarawak', ip: 70, myr: 1000, asas: 0.82, risiko: 'rendah', kategori: 'ekonomi', ikon: '🌾', tindakan: 'exco_luarbandar' },
      { id: 'sw_tm_pendidikan', timbalan: true, tahap: 'EXCO_NEGERI', nama: 'Timbalan Menteri Pendidikan dan Inovasi Sarawak', ip: 80, myr: 1200, asas: 0.8, risiko: 'rendah', kategori: 'pendidikan', ikon: '🎓', tindakan: 'exco_pendidikan' },
      { id: 'sw_tm_belia', timbalan: true, tahap: 'EXCO_NEGERI', nama: 'Timbalan Menteri Belia dan Sukan Sarawak', ip: 70, myr: 1000, asas: 0.82, risiko: 'rendah', kategori: 'pendidikan', ikon: '⚽', tindakan: 'exco_belia' }
    ],
    /* v13.81: Kabinet Negeri Sabah (anggota bergelar Menteri), ikut susunan kabinet 2 Dis 2025. ANDAIAN: IP, kos dan peluang ialah nilai permainan.
       'tindakan' = set tindakan Pejabat EXCO yang dikongsi (TINDAKAN_EXCO). */
    SABAH: [
      { id: 'sb_kerjaraya', tahap: 'EXCO_NEGERI', nama: 'Timbalan Ketua Menteri I & Menteri Kerja Raya dan Utiliti Sabah', ip: 200, myr: 3500, asas: 0.5, risiko: 'sederhana', kategori: 'infra', ikon: '🏗️', tindakan: 'exco_kerjaraya' },
      { id: 'sb_kewangan', tahap: 'EXCO_NEGERI', nama: 'Timbalan Ketua Menteri II & Menteri Kewangan Sabah', ip: 250, myr: 5000, asas: 0.35, risiko: 'tinggi', kategori: 'ekonomi', ikon: '💰', tindakan: 'exco_tanah' },
      { id: 'sb_industri', tahap: 'EXCO_NEGERI', nama: 'Timbalan Ketua Menteri III & Menteri Perindustrian, Keusahawanan dan Pengangkutan Sabah', ip: 200, myr: 3500, asas: 0.5, risiko: 'sederhana', kategori: 'ekonomi', ikon: '🏭', tindakan: 'exco_pelaburan' },
      { id: 'sb_ktp', tahap: 'EXCO_NEGERI', nama: 'Menteri Kerajaan Tempatan dan Perumahan Sabah', ip: 150, myr: 2500, asas: 0.58, risiko: 'sederhana', kategori: 'infra', ikon: '🏙️', tindakan: 'exco_ktp' },
      { id: 'sb_luarbandar', tahap: 'EXCO_NEGERI', nama: 'Menteri Pembangunan Luar Bandar Sabah', ip: 100, myr: 1500, asas: 0.75, risiko: 'rendah', kategori: 'ekonomi', ikon: '🌾', tindakan: 'exco_luarbandar' },
      { id: 'sb_pertanian', tahap: 'EXCO_NEGERI', nama: 'Menteri Pertanian, Perikanan dan Industri Makanan Sabah', ip: 100, myr: 1500, asas: 0.75, risiko: 'rendah', kategori: 'ekonomi', ikon: '🐟', tindakan: 'exco_luarbandar' },
      { id: 'sb_pendidikan', tahap: 'EXCO_NEGERI', nama: 'Menteri Pendidikan, Sains, Teknologi dan Inovasi Sabah', ip: 130, myr: 2200, asas: 0.62, risiko: 'sederhana', kategori: 'pendidikan', ikon: '🎓', tindakan: 'exco_pendidikan' },
      { id: 'sb_pelancongan', tahap: 'EXCO_NEGERI', nama: 'Menteri Pelancongan, Kebudayaan dan Alam Sekitar Sabah', ip: 120, myr: 2000, asas: 0.65, risiko: 'sederhana', kategori: 'infra', ikon: '🎭', tindakan: 'exco_pelancongan' },
      { id: 'sb_wanita', tahap: 'EXCO_NEGERI', nama: 'Menteri Wanita, Kesihatan dan Kesejahteraan Rakyat Sabah', ip: 100, myr: 1500, asas: 0.75, risiko: 'rendah', kategori: 'kesihatan', ikon: '🤝', tindakan: 'exco_kebajikan' },
      { id: 'sb_belia', tahap: 'EXCO_NEGERI', nama: 'Menteri Pembangunan Belia, Kemajuan Sukan dan Ekonomi Kreatif Sabah', ip: 100, myr: 1500, asas: 0.75, risiko: 'rendah', kategori: 'pendidikan', ikon: '⚽', tindakan: 'exco_belia' }
    ],
    PARLIMEN: [
      { id: 'tm_pendidikan', tahap: 'TIMBALAN_MENTERI', nama: 'Timbalan Menteri Pendidikan', ip: 250, myr: 4000, asas: 0.80, risiko: 'rendah' },
      { id: 'tm_kesihatan',  tahap: 'TIMBALAN_MENTERI', nama: 'Timbalan Menteri Kesihatan', ip: 280, myr: 4500, asas: 0.70, risiko: 'sederhana' },
      { id: 'tm_kewangan',   tahap: 'TIMBALAN_MENTERI', nama: 'Timbalan Menteri Kewangan', ip: 350, myr: 6000, asas: 0.60, risiko: 'tinggi' },
      { id: 'm_luarbandar',  tahap: 'MENTERI_PENUH', nama: 'Menteri Pembangunan Luar Bandar', ip: 550, myr: 9000, asas: 0.40, risiko: 'sederhana' },
      { id: 'm_pertanian',   tahap: 'MENTERI_PENUH', nama: 'Menteri Pertanian', ip: 600, myr: 10000, asas: 0.35, risiko: 'sederhana' }
    ]
  };
  /** v7.42: senarai portfolio Parlimen daripada data/kabinet-persekutuan.csv (IP perlu = lajur IP).
      Menteri Penuh = nilai CSV. Timbalan Menteri dijana daripada setiap Menteri (andaian: IP perlu = IP Menteri - 250, minimum 250).
      Kos IP = IP perlu; Dana, peluang asas dan risiko ditentukan oleh IP (andaian, laras di sini). */
  function jenisDariIP(ip) { return { myr: Math.round(ip * 16 / 500) * 500, asas: clamp(1.05 - ip * 0.0011, 0.3, 0.85), risiko: ip <= 350 ? 'rendah' : ip <= 550 ? 'sederhana' : 'tinggi' }; }
  function binaParlimen() {
    var D = DATA(); if (!D || !D.menteri || !D.menteri.length) { return null; }
    var out = [];
    D.menteri.forEach(function (m, i) {
      var tm = Math.max(250, m.ip - 250), a = jenisDariIP(m.ip), b = jenisDariIP(tm);
      out.push({ id: 'm_' + i, tahap: 'MENTERI_PENUH', nama: m.nama, ip: m.ip, myr: a.myr, asas: a.asas, risiko: a.risiko });
      out.push({ id: 'tm_' + i, tahap: 'TIMBALAN_MENTERI', nama: m.nama.replace(/^Menteri /, 'Timbalan Menteri '), ip: tm, myr: b.myr, asas: b.asas, risiko: b.risiko });
    });
    return out;
  }
  var DARI_CSV = binaParlimen(); if (DARI_CSV) { PORTFOLIO.PARLIMEN = DARI_CSV; }
  /* v13.69: portfolio 1 dipegang terus oleh Menteri Besar / Ketua Menteri (bukan Sarawak); tidak boleh dilobi EXCO biasa. */
  var PORTFOLIO_MB = { id: 'exco_tanah', tahap: 'MENTERI_BESAR', nama: 'Tanah, Mineral, Perhutanan & Kewangan', kategori: 'ekonomi', ikon: '🏞️' };
  /* v13.69: portfolio Agama Islam tidak dibuka untuk parti berasaskan bukan Islam (ANDAIAN). PBS: hanya komuniti Bumiputera Islam. */
  var TANPA_AGAMA = { MCA: 1, MIC: 1, DAP: 1, PPP: 1, LDP: 1, UPKO: 1, PBRS: 1, PCS: 1, PHRS: 1 };
  /** v16.97 (baris 344): portfolio Hal Ehwal Agama Islam hanya untuk pemain Islam. */
  function bukanIslam(p) { var L = p && modul9(); if (!L || !L.agama) { return false; } try { return p.agama ? L.agama(p) !== 'islam' : /^(cina|india)$/.test(L.kaumKeluarga(p)); } catch (e) { return false; } }
  function modul9() { return root.MyPolitikKeluarga || (typeof require === 'function' ? (function () { try { return require('./keluarga.js'); } catch (e) { return null; } })() : null); }
  function bolehAgama(p) { if (!p) { return true; } if (p.parti === 'PBS') { return p.komunitiPBS === 'bi'; } return !TANPA_AGAMA[p.parti]; }
  /** v13.81: pemain di Sabah (bukan parti Sarawak) menggunakan Kabinet Negeri Sabah. */
  function SB(p) { return !!(p && !SW(p.parti) && String(p.negeri || '').toLowerCase() === 'sabah'); }
  /* v13.83: ID portfolio Sarawak lama (simpanan lama) dipetakan ke portfolio sebenar yang terdekat. */
  var ID_LAMA = { sw_pembangunan_sosial: 'sw_wanita', sw_sumber_asli: 'sw_perdagangan', sw_kewangan: 'sw_infra' };
  /** v14.37: pemain memegang portfolio Menteri ini? Menteri Penuh, atau TPM yang merangkap portfolio itu (js/tpm.js). */
  function pegangPortfolio(p, re) {
    var k = getKabinet(p); if (!p || !k.hasGovernmentRole) { return false; }
    if (k.roleLevel === 'PERDANA_MENTERI') { return !!(k.rangkap && k.rangkap.nama) && re.test(String(k.rangkap.nama)); }   // v14.59: PM rangkap Menteri Kewangan
    if (k.roleLevel === 'MENTERI_PENUH') { return re.test(String(k.portfolioName || '')); }
    return k.roleLevel === 'TIMBALAN_PM' && !!(k.rangkap && k.rangkap.nama) && re.test(String(k.rangkap.nama));
  }
  function cariPortfolio(id) {
    if (id === PORTFOLIO_MB.id) { return PORTFOLIO_MB; }
    if (ID_LAMA[id]) { id = ID_LAMA[id]; }
    var s = PORTFOLIO.DUN.concat(PORTFOLIO.SARAWAK, PORTFOLIO.SABAH, PORTFOLIO.PARLIMEN);
    for (var i = 0; i < s.length; i++) { if (s[i].id === id) { return s[i]; } }
    return null;
  }

  /* acara pentadbiran: kesan = { rating, tekanan, myr, ip, stress, rep } ; rawak = { p, jaya, gagal } */
  var ACARA = [
    { id: 'tender', ikon: '📑', tajuk: 'Isu Tender Projek', huraian: 'Sebuah syarikat berkaitan rakan parti menawarkan "terima kasih" jika projek pembinaan sekolah diberikan tanpa tender terbuka.',
      pilihan: [
        { id: 'beri', label: 'Beri tanpa tender', kesan: { myr: 8000, rating: -12, tekanan: 6 }, etika: { risiko: 12, lapor: { peluang: 35, berat: 2, perkara: 'Pemberian projek tanpa tender terbuka', fasal: 'Fasal 20.13' } } },
        { id: 'terbuka', label: 'Tender terbuka', kesan: { rating: 8, tekanan: 5 } },
        { id: 'sprm', label: 'Rujuk SPRM', kesan: { rating: 5, tekanan: 3, rep: 2 } }] },
    { id: 'krisis', ikon: '🚨', tajuk: 'Krisis Kementerian', huraian: 'Isu besar di bawah portfolio anda tular di media sosial. Rakyat menuntut jawapan.',
      pilihan: [
        { id: 'sidang', label: 'Tampil sidang media', kesan: { myr: -500, rating: 6, stress: 6 } },
        { id: 'salah', label: 'Salahkan pegawai bawahan', kesan: { rating: -10, rep: -3 } },
        { id: 'diam', label: 'Berdiam diri', kesan: { rating: -6, tekanan: 10 } }] },
    { id: 'lawatan', ikon: '✈️', tajuk: 'Lawatan Rasmi', huraian: 'Anda dijemput mewakili kerajaan dalam lawatan rasmi bagi memperkukuh kerjasama.',
      pilihan: [
        { id: 'pergi', label: 'Sertai rombongan penuh', kesan: { myr: -3000, ip: 25, rating: 3 } },
        { id: 'ringkas', label: 'Wakil ringkas', kesan: { myr: -1000, ip: 10, rating: 1 } },
        { id: 'tolak', label: 'Tolak, fokus kerja dalam negara', kesan: { rating: 2, stress: -2 } }] },
    { id: 'projek', ikon: '🏗️', tajuk: 'Merasmikan Projek', huraian: 'Satu projek komuniti di bawah kementerian anda siap dan menunggu perasmian.',
      pilihan: [
        { id: 'besar', label: 'Majlis besar-besaran', kesan: { myr: -2500, rating: 6, ip: 15 } },
        { id: 'sederhana', label: 'Majlis ringkas bersama penduduk', kesan: { myr: -600, rating: 4 } },
        { id: 'wakil', label: 'Serah kepada pegawai', kesan: { rating: 0, tekanan: 3 } }] },
    { id: 'audit', ikon: '🔎', tajuk: 'Laporan Ketua Audit Negara', huraian: 'Laporan audit mendedahkan kelemahan tadbir urus dalam beberapa projek kementerian.',
      pilihan: [
        { id: 'baiki', label: 'Umum pelan pemulihan', kesan: { myr: -1500, rating: 5, tekanan: 2 } },
        { id: 'jawab', label: 'Pertahankan keputusan', rawak: { p: 0.5, jaya: { rating: 3 }, gagal: { rating: -10, tekanan: 8 } } },
        { id: 'abai', label: 'Abaikan laporan', kesan: { rating: -8, tekanan: 8 } }] },
    { id: 'banjir', ikon: '🌊', tajuk: 'Bantuan Banjir', huraian: 'Banjir melanda sebahagian kawasan. Rakyat menunggu bantuan segera.',
      pilihan: [
        { id: 'turun', label: 'Turun padang & kerah bantuan', kesan: { myr: -2000, rating: 7, stress: 5 } },
        { id: 'arah', label: 'Arahkan jabatan dari pejabat', kesan: { rating: 1 } },
        { id: 'lewat', label: 'Lewat bertindak', kesan: { rating: -9, tekanan: 9 } }] },
    { id: 'media', ikon: '📰', tajuk: 'Tekanan Media', huraian: 'Media memetik dakwaan pembangkang bahawa prestasi anda mengecewakan.',
      pilihan: [
        { id: 'temuramah', label: 'Beri temu ramah terbuka', rawak: { p: 0.6, jaya: { rating: 5, tekanan: -4 }, gagal: { rating: -5, tekanan: 5 } } },
        { id: 'kenyataan', label: 'Keluarkan kenyataan bertulis', kesan: { rating: 2 } },
        { id: 'abai', label: 'Abaikan', kesan: { tekanan: 5 } }] },
    { id: 'ngo', ikon: '🤝', tajuk: 'Kerjasama NGO', huraian: 'Sebuah NGO menawarkan kerjasama untuk program kebajikan dalam kawasan anda.',
      pilihan: [
        { id: 'sokong', label: 'Terima & sumbang peruntukan', kesan: { myr: -1500, rating: 5, rep: 1 } },
        { id: 'terima', label: 'Terima tanpa peruntukan', kesan: { rating: 2 } },
        { id: 'tolak', label: 'Tolak kerjasama', kesan: { rating: -2 } }] },
    /* --- DILEMA v2.0: pop = populariti nasional, rombak = risiko rombakan kabinet --- */
    { id: 'dilema_subsidi', dilema: true, ikon: '⚖️', tajuk: 'Dilema: Subsidi Tidak Tepat Sasaran', huraian: 'Kajian dalaman mendapati sebahagian subsidi kementerian dinikmati golongan berkemampuan. Menyusunnya semula pasti mengundang rungutan.',
      pilihan: [
        { id: 'tegas', label: 'Tindakan Tegas: sasarkan semula subsidi', kesan: { myr: 3000, rating: 7, pop: -6, rombak: 6, tekanan: 4 } },
        { id: 'pintas', label: 'Jalan Pintas Politik: kekalkan subsidi demi undi', kesan: { myr: -3000, rating: -5, pop: 5, rombak: -3 } }] },
    { id: 'dilema_kontraktor', dilema: true, ikon: '⚖️', tajuk: 'Dilema: Projek Terbengkalai', huraian: 'Sebuah projek kementerian lewat berbulan-bulan. Kontraktornya mempunyai hubungan rapat dengan pemimpin kanan parti.',
      pilihan: [
        { id: 'tegas', label: 'Tindakan Tegas: saman & ambil alih projek', kesan: { rating: 9, pop: 3, rombak: 10, tekanan: 5, stress: 4 } },
        { id: 'pintas', label: 'Jalan Pintas Politik: beri lanjutan tanpa denda', kesan: { rating: -6, pop: -2, rombak: -3 } }] },
    { id: 'dilema_kroni', dilema: true, ikon: '⚖️', tajuk: 'Dilema: Arahan Pelantikan', huraian: 'Seorang pemimpin kanan "mencadangkan" seorang rakan rapat dilantik mengetuai agensi di bawah anda, walaupun calon lain lebih layak.',
      pilihan: [
        { id: 'tegas', label: 'Tindakan Tegas: lantik mengikut merit', kesan: { rating: 6, pop: 5, rombak: 12, tekanan: 6 } },
        { id: 'pintas', label: 'Jalan Pintas Politik: lantik rakan pemimpin itu', rawak: { p: 0.6, jaya: { rating: -2, rombak: -8 }, gagal: { rating: -10, pop: -10, rombak: 15, tekanan: 6 } } }] },
    { id: 'surat_calon', dilema: true, ikon: '✉️', tajuk: 'Surat Calon Jawatan', huraian: 'Anda kini pemimpin tertinggi parti. Beberapa orang menulis kepada anda dan memohon mengetuai agensi kerajaan.',
      pilihan: [
        { id: 'tegas', label: 'Lantik calon paling layak', kesan: { rating: 6, pop: 4, rombak: 4 } },
        { id: 'pintas', label: 'Lantik penyokong setia anda', rawak: { p: 0.6, jaya: { rating: -2, rombak: -8 }, gagal: { rating: -10, pop: -10, rombak: 12, tekanan: 5 } } }] },
    { id: 'dilema_keselamatan', dilema: true, ikon: '⚖️', tajuk: 'Dilema: Insiden Keselamatan Awam', huraian: 'Satu kes keselamatan awam di bawah selia kementerian mula dihidu media. Mendedahkannya segera boleh memalukan kerajaan.',
      pilihan: [
        { id: 'tegas', label: 'Tindakan Tegas: umum terbuka & ambil tindakan', kesan: { myr: -1000, rating: 6, pop: 4, rombak: 5, stress: 4 } },
        { id: 'pintas', label: 'Jalan Pintas Politik: tutup cerita senyap-senyap', rawak: { p: 0.5, jaya: { rating: -2, rombak: -3 }, gagal: { rating: -12, pop: -12, rombak: 18, tekanan: 8 } } }] },
    { id: 'dilema_lebihan', dilema: true, ikon: '⚖️', tajuk: 'Dilema: Peruntukan Lebihan', huraian: 'Terdapat lebihan peruntukan hujung tahun. Perbendaharaan mahu ia dipulangkan; penyokong anda mahu ia disalurkan ke kawasan sendiri.',
      pilihan: [
        { id: 'tegas', label: 'Tindakan Tegas: pulangkan ke Perbendaharaan', kesan: { rating: 5, pop: 2, rombak: -2 } },
        { id: 'pintas', label: 'Jalan Pintas Politik: salur ke kawasan sendiri', kesan: { ip: 30, rating: -5, pop: -3, rombak: 6, tekanan: 3 } }] }
  ];
  function acaraId(id) { for (var i = 0; i < ACARA.length; i++) { if (ACARA[i].id === id) { return ACARA[i]; } } return null; }

  function dasar() {
    return { hasGovernmentRole: false, roleLevel: 'NONE', portfolioName: '', portfolioId: '', governanceRating: CONFIG.RATING_AWAL, tekananPolitik: CONFIG.TEKANAN_AWAL,
      bulanBerjawatan: 0, ratingRendah: 0, lobi: null, acara: null, sejarah: [],
      popularitiNasional: CONFIG.POP_AWAL, risikoRombak: 0, ratingLalu: CONFIG.RATING_AWAL, cdfBaki: 0, cdfBulan: 0, cdfJumlah: 0 };
  }
  function getKabinet(p) {
    var b = dasar(), k = p && p.kabinet && typeof p.kabinet === 'object' ? p.kabinet : {};
    for (var f in b) { if (k[f] === undefined) { k[f] = b[f]; } }
    return k;
  }
  function simpan(k, kesan, opts) {
    opts = opts || {};
    var patch = { kabinet: k };
    if (opts.patch) { for (var f in opts.patch) { patch[f] = opts.patch[f]; } }
    return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: patch, log: opts.log });
  }

  /* ---------- Lobi ---------- */
  function bukaLobi(sumber) {
    var p = S().loadPlayer(), k = getKabinet(p);
    if (k.hasGovernmentRole) { return { ok: false, ralat: 'Sudah memegang jawatan kerajaan.' }; }
    var LT = modul('MyPolitikLetak', 'letak.js'), bt = LT && LT.bertenang ? LT.bertenang(p) : 0;          // v13.12: tempoh bertenang selepas letak jawatan
    if (bt) { return { ok: false, ralat: 'Tempoh bertenang selepas letak jawatan (sehingga ' + LT.tb(bt) + ').' }; }
    k.lobi = { sumber: sumber === 'DUN' ? 'DUN' : sumber === 'SENAT' ? 'SENAT' : 'PARLIMEN', baki: sumber === 'SENAT' ? 1 : CONFIG.LOBI_PERCUBAAN }; k.mbTertunda = false; k.tpmCuba = false;   // v13.40   // v14.22: Senator (1 percubaan)
    var r = simpan(k, {}, { log: { tindakan: 'lobi_buka', nama: 'Lobi Portfolio Kerajaan dibuka', peringkat: 'ahli' } });
    return { ok: !!(r && r.ok) };
  }
  function peluang(p, def) {
    var PD = modul('MyPolitikPendidikan', 'pendidikan.js'), bp = PD && PD.bonusLobi ? PD.bonusLobi(p, def) : 0;   // v14.76: + institusi dan bidang sepadan portfolio          // v13.13: pendidikan (Ijazah +2%, Sarjana +4%, PhD +6%)
    var PK = p && p.parti === 'PKR' ? modul('MyPolitikPKR', 'pkr.js') : null, kem = PK && PK.adjLantikan ? PK.adjLantikan(p) : 0;   // v13.36: kem lawan menguasai MPP
    var kl = p && p.kabinet && p.kabinet.lobi, SNl = kl && kl.sumber === 'SENAT' ? modul('MyPolitikSenat', 'senat.js') : null, sn = SNl ? SNl.kesanLobi(p) : 0;   // v14.22: Senator tiada kerusi; v16.24: ikut prestasi Senat (-10% hingga +10%)
    var BDl = modul('MyPolitikBadan', 'badan.js'), ea = BDl && BDl.bonusLantikan ? BDl.bonusLantikan(p) : 0;   // v15.04: Executive Apprentice (KULN)
    var PNl = modul('MyPolitikPrestasi', 'prestasi.js'), pnL = PNl ? PNl.bonusLobi(p, def) : 0;   // v16.08: indeks Prestasi Negeri
    var MJl = modul('MyPolitikMeja', 'meja.js'), wk = (MJl ? MJl.bonusLobi(p, def) : 0) + ((modul('MyPolitikPegawai', 'pegawai.js') || { bonusLobi: function () { return 0; } }).bonusLobi(p));   // v16.26: wakil runding berjaya
    var PFl = modul('MyPolitikProfesional', 'profesional.js'); if (PFl) { wk += PFl.bonusLobi(p, def); }   // v16.52: kerjaya sebelum politik
    return clamp(def.asas + ((Number(p.ip) || 0) - def.ip) / (def.ip * 8) + ((Number(p.reputasi) || 50) - 50) * 0.003 + bp + kem + sn + ea + pnL + wk, 0.1, 0.95);
  }
  /** v7.42: Parlimen: hanya portfolio dengan IP perlu <= IP pemain; paling HAMPIR dengan IP pemain dahulu, maks HAD_PILIHAN (rawak tetap bagi IP sama). */
  /** v9.2: kolam portfolio mengikut sumber; pemain PBB melobi portfolio Sarawak untuk kerusi DUN. */
  function kolamSumber(p, sumber) {
    if (sumber === 'DUN' && p && SW(p.parti)) { return PORTFOLIO.SARAWAK; }
    if (sumber === 'DUN' && SB(p)) { return PORTFOLIO.SABAH; }                     // v13.81
    if (sumber === 'DUN') { return PORTFOLIO.DUN.filter(function (d) { return !d.islam || (bolehAgama(p) && !bukanIslam(p)); }); }   // v13.69
    var LP = PORTFOLIO[sumber === 'SENAT' ? 'PARLIMEN' : sumber]; return LP && bukanIslam(p) ? LP.filter(function (d) { return !/Hal Ehwal Agama/.test(d.nama); }) : LP;
  }
  function kolamPaparan(p, sumber) {
    var semua = kolamSumber(p, sumber);
    if ((sumber !== 'PARLIMEN' && sumber !== 'SENAT') || !DARI_CSV) { return semua; }
    var ip = Number(p.ip) || 0, rg = S().rngBerbenih(String(p.id) + '|kabinet|' + p.tahun), kunci = {};
    semua.forEach(function (d) { kunci[d.id] = rg(); });
    // v14.37 (maklum balas baris 60): semua portfolio dipaparkan. Yang layak IP dahulu (paling hampir IP anda), kemudian yang terkunci (IP terendah dahulu).
    var ok = semua.filter(function (d) { return d.ip <= ip; }).sort(function (x, y) { return (y.ip - x.ip) || (kunci[x.id] - kunci[y.id]); });
    var kunciIP = semua.filter(function (d) { return d.ip > ip; }).sort(function (x, y) { return (x.ip - y.ip) || (kunci[x.id] - kunci[y.id]); });
    return ok.concat(kunciIP);
  }
  function senaraiPortfolio(p) {
    var k = getKabinet(p);
    if (!k.lobi) { return []; }
    return kolamPaparan(p, k.lobi.sumber).map(function (d) {
      var sebab = [], kosMyr = S().kosSebenar ? S().kosSebenar(p, d.myr) : d.myr;     // v8.0: kos ikut tahap kesukaran
      if ((Number(p.ip) || 0) < d.ip) { sebab.push('IP tidak cukup (perlu ' + d.ip + ')'); }
      if ((Number(p.myr) || 0) < kosMyr) { sebab.push('Dana tidak cukup (perlu RM ' + kosMyr.toLocaleString('ms-MY') + ')'); }
      return { id: d.id, nama: d.nama, tahap: d.tahap, tahapNama: d.timbalan ? 'Timbalan Menteri Negeri' : namaTahap(p, d.tahap), ip: d.ip, myr: kosMyr, peluang: Math.round(peluang(p, d) * 100),
        elaun: elaunJawatan(p, d.tahap), risiko: d.risiko, boleh: !sebab.length, sebab: sebab.join('; '), ikon: d.ikon || '', kurangIP: Math.max(0, d.ip - (Number(p.ip) || 0)) };   // v13.69: bar IP
    });
  }
  function lobiPortfolio(id, o) {
    var p = S().loadPlayer(), k = getKabinet(p), d = cariPortfolio(id), r = rng(o);
    if (!k.lobi || k.lobi.baki <= 0) { return { ok: false, ralat: 'Lobi tidak tersedia.' }; }
    if (!d || kolamSumber(p, k.lobi.sumber).indexOf(d) < 0) { return { ok: false, ralat: 'Portfolio tidak tersedia.' }; }
    var s = senaraiPortfolio(p).filter(function (x) { return x.id === id; })[0];
    if (!s) { return { ok: false, ralat: 'Portfolio tidak tersedia pada IP anda sekarang.' }; }
    if (!s.boleh) { return { ok: false, ralat: s.sebab }; }
    var lulus = r() < peluang(p, d), kes;
    k.lobi.baki -= 1;
    if (lulus) {
      kes = { ip: -d.ip, myr: -d.myr };
      k.hasGovernmentRole = true; k.roleLevel = d.tahap; k.portfolioName = d.nama; k.portfolioId = d.id; k.governanceRating = CONFIG.RATING_AWAL; k.tekananPolitik = CONFIG.TEKANAN_AWAL;
      k.bulanBerjawatan = 0; k.ratingRendah = 0; k.senatorMenteri = k.lobi.sumber === 'SENAT'; k.lobi = null; k.acara = null;
      k.popularitiNasional = CONFIG.POP_AWAL; k.risikoRombak = 0; k.ratingLalu = CONFIG.RATING_AWAL; k.cdfBaki = CONFIG.CDF.BULANAN[d.tahap]; k.cdfBulan = 0; k.cdfJumlah = 0;
      k.sejarah = (k.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, nama: d.nama, hasil: 'dilantik' }]).slice(-10);
      var res = simpan(k, kes, { log: { tindakan: 'lobi_jaya', nama: 'Dilantik: ' + d.nama, peringkat: 'ahli' } });
      if (!res.ok) { return { ok: false, ralat: res.ralat }; }
      return { ok: true, dilantik: true, mesej: 'Dilantik sebagai ' + d.nama + '. Elaun bulanan bermula.', portfolio: d.nama };
    }
    var h = CONFIG.LOBI_GAGAL_PULANG;
    kes = { ip: -Math.round(d.ip * (1 - h)), myr: -Math.round(d.myr * (1 - h)) };
    var tutup = k.lobi.baki <= 0;
    if (tutup) { var mbSah = k.lobi.sumber === 'PARLIMEN' && syaratMB(p).boleh; k.lobi = null; if (mbSah) { k.mbTertunda = true; } }   // v13.40
    var rs = simpan(k, kes, { log: { tindakan: 'lobi_gagal', nama: 'Lobi gagal: ' + d.nama, peringkat: 'ahli' } });
    if (!rs.ok) { return { ok: false, ralat: rs.ralat }; }
    return { ok: true, dilantik: false, tutup: tutup, mbTertunda: !!k.mbTertunda, mesej: 'Lobi ' + d.nama + ' gagal. Separuh kos hilang.' + (tutup ? (k.mbTertunda ? ' Peluang lobi Menteri Persekutuan habis, tetapi anda masih boleh menuntut jawatan Menteri Besar sekali.' : ' Peluang lobi penggal ini habis.') : ' Baki percubaan: ' + k.lobi.baki + '.') };
  }
  /** v7.22: Presiden parti dilantik terus ke jawatan tertinggi kerajaan (tanpa lobi/kos). tahap: 'PERDANA_MENTERI' | 'TIMBALAN_PM'. */
  function lantikKanan(tahap) {
    var t = TAHAP[tahap];
    if (tahap !== 'PERDANA_MENTERI' && tahap !== 'TIMBALAN_PM') { return { ok: false, ralat: 'Jawatan tidak sah.' }; }
    var p = S().loadPlayer(), k = getKabinet(p);
    k.hasGovernmentRole = true; k.roleLevel = tahap; k.portfolioName = t.nama; k.portfolioId = ''; k.governanceRating = CONFIG.RATING_AWAL; k.tekananPolitik = CONFIG.TEKANAN_AWAL;
    k.bulanBerjawatan = 0; k.ratingRendah = 0; k.lobi = null; k.acara = null;
    k.popularitiNasional = CONFIG.POP_AWAL; k.risikoRombak = 0; k.ratingLalu = CONFIG.RATING_AWAL; k.cdfBaki = CONFIG.CDF.BULANAN[tahap]; k.cdfBulan = 0; k.cdfJumlah = 0;
    k.sejarah = (k.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, nama: t.nama, hasil: 'dilantik' }]).slice(-10);
    var res = simpan(k, {}, { log: { tindakan: 'lantik_kanan', nama: 'Dilantik: ' + t.nama, peringkat: 'ahli' } });
    return { ok: !!(res && res.ok), ralat: res && res.ralat, mesej: 'Dilantik sebagai ' + t.nama + '. Elaun bulanan bermula.' };
  }
  /* ---------- v7.63: Menteri Besar / Ketua Menteri ---------- */
  var KETUA_MENTERI = ['melaka', 'pulau pinang', 'sabah', 'sarawak'];
  /** v9.3: di Sarawak anggota kabinet negeri dipanggil Menteri (bukan EXCO). Tahap dalaman kekal EXCO_NEGERI; hanya label berubah. */
  function namaTahap(p, tahap) {
    var t = TAHAP[tahap]; if (!t) { return ''; }
    if (tahap === 'MENTERI_BESAR' && p) { return labelKetua(p); }                     // v13.81: Ketua Menteri / Premier ikut negeri
    return p && (SW(p.parti) || SB(p)) && tahap === 'EXCO_NEGERI' ? 'Menteri Negeri' : t.nama;   // v13.81: Sabah juga Menteri Negeri
  }
  function SWk() { return modul('MyPolitikSarawak', 'sarawak.js'); }
  function labelKetua(p) { var n = String((p && p.negeri) || '').toLowerCase(); if (p && (SW(p.parti) || n === 'sarawak')) { return 'Premier'; } return KETUA_MENTERI.indexOf(n) >= 0 ? 'Ketua Menteri' : 'Menteri Besar'; }
  /** Syarat: lobi DUN dibuka (parti membentuk kerajaan negeri), pemain ADUN, Pengerusi Badan Perhubungan Negeri (induk), bukan Sarawak. */
  /** v13.17: status ADUN pemain (atau null). */
  function statusADUN(p) { var PR = modul('MyPolitikPRU', 'pru.js'); if (!PR || !PR.getPRU) { return null; } var pr = PR.getPRU(p); return [pr.status, pr.statusKedua].filter(function (x) { return x && x.jenis === 'ADUN'; })[0] || null; }
  /** v13.17 (maklum balas pemain): tetingkap tuntutan = mana-mana lobi selepas pilihan raya (bukan hanya lobi DUN). Pemain yang menang
      Parlimen + DUN serentak sebelum ini mendapat lobi Parlimen sahaja, jadi MB tidak pernah dibuka walaupun parti menang besar di DUN. */
  function syaratMB(p) {
    var k = getKabinet(p), PR = modul('MyPolitikPRU', 'pru.js'), NG = modul('MyPolitikNegeri', 'negeri.js'), sebab = '', sa = statusADUN(p);
    if (p && SW(p.parti)) {                                                // v9.1: Premier Sarawak: ADUN dan Presiden PBB
      var W9 = SWk();
      if (k.hasGovernmentRole) { sebab = 'Sudah memegang jawatan kerajaan.'; }
      else if (!k.lobi) { sebab = 'Tiada pembentukan kerajaan negeri.'; }
      else if (!sa) { sebab = 'Anda mesti ADUN.'; }
      else if (sa.kerajaan === false) { sebab = 'Parti anda tidak membentuk kerajaan negeri.'; }
      else if (W9 && W9.sebabPremier) { sebab = W9.sebabPremier(p); }
      return { boleh: !sebab, sebab: sebab };
    }
    if (k.hasGovernmentRole) { sebab = 'Sudah memegang jawatan kerajaan.'; }
    else if (!k.lobi && !k.mbTertunda) { sebab = 'Tiada pembentukan kerajaan negeri.'; }   // v13.40: MB masih boleh dituntut sekali selepas lobi Menteri Persekutuan gagal
    else if (String(p.negeri || '').toLowerCase() === 'sarawak') { sebab = 'UMNO tiada cawangan di Sarawak.'; }
    else if (!sa) { sebab = 'Anda mesti ADUN.'; }
    else if (sa.kerajaan === false) { sebab = 'Parti anda tidak membentuk kerajaan negeri.'; }
    else if ((pjNegeri(p) || {}).mbRakan) { sebab = 'Jawatan ' + labelKetua(p) + ' dipegang rakan gabungan yang lebih besar.'; }   // v16.28
    else if (PR.getPRU && [PR.getPRU(p).status, PR.getPRU(p).statusKedua].some(function (x) { return x && x.jenis === 'ADUN' && x.lain && !x.negeriSama; })) { sebab = 'Kerusi DUN anda bukan di negeri ini.'; }   // v8.17: calon kerusi negeri lain
    else {
      var srt = !!(NG && NG.serantau && NG.serantau(p));                         // v14.29: parti serantau (satu negeri): tiada Badan Perhubungan; Presiden parti
      var ada = false; try { var st = NG && NG.status ? NG.status(p) : null; ada = srt ? (p.jawatanList || []).some(function (j) { return j.kod === 'presiden'; }) : !!(st && st.bp && st.bp.pengerusi && st.bp.pengerusi.pemain); } catch (e) { ada = false; }
      if (!ada && srt) { sebab = 'Anda mesti Presiden parti.'; }   // v14.84: parti induk: mana-mana ADUN parti boleh dicalonkan (skor calon, js/laluan.js)
    }
    return { boleh: !sebab, sebab: sebab };
  }
  /** Anggaran kerusi parti sendiri dalam DUN: bahagian rakan dalam BN ditentukan benih tetap (andaian 10%-30% kerusi BN). */
  function pjNegeri(p) { var M = modul('MyPolitikMeja', 'meja.js'); return M && M.perjanjianNegeri ? M.perjanjianNegeri(p) : null; }
  function kerusiMB(p) {
    if (p && (p.parti === 'PBB' || (SW(p.parti) && p.sb && p.sb.solo))) { var W9 = SWk(); return W9 && W9.kerusiPremier ? W9.kerusiPremier(p) : null; }   // v9.1
    var A = modul('NusaPaparan', 'paparan.js'), g = A && A.kerusiGabungan ? A.kerusiGabungan(p) : null, d = g && g.dun;
    if (!d && A && A.kemaskiniKerusi) { try { A.kemaskiniKerusi(p); g = A.kerusiGabungan(S().loadPlayer()); d = g && g.dun; } catch (e) { d = null; } }
    if (!d) { return null; }
    var r = S().rngBerbenih ? S().rngBerbenih(String(p.id) + '|mb|' + p.tahun) : Math.random, kongsiRakan = 0.1 + r() * 0.2;
    var pj = pjNegeri(p), rakan = pj ? Math.round(pj.asal * kongsiRakan) + Math.max(0, d.BN - pj.asal) : Math.round(d.BN * kongsiRakan), parti = Math.max(0, d.BN - rakan);   // v16.28: rakan rundingan negeri (js/meja.js)
    return { jumlah: d.jumlah, ambang: d.ambang, parti: parti, rakan: rakan, gabungan: d.BN, sendiri: parti >= d.ambang, janji: !!(pj && !pj.mbRakan), kongsi: d.BN > 0 ? parti / d.BN : 1 };
  }
  function peluangMB(p) {
    var k = kerusiMB(p), PR = modul('MyPolitikPRU', 'pru.js'), hub = Number(PR && PR.getPRU ? PR.getPRU(p).hubunganGabungan : 50) || 50;
    if (!k) { return 0.5; }
    if (k.sendiri || k.janji) { return 1; }
    var W9 = p && p.parti === 'PBB' ? SWk() : null, adj = W9 && W9.pelarasPremier ? W9.pelarasPremier(p) : 0;       // v9.1: imbangan blok PBB
    return clamp(0.4 + (k.kongsi - 0.5) * 1.2 + (hub - 50) * 0.004 + ((Number(p.reputasi) || 50) - 50) * 0.002 + adj, 0.1, 0.9);
  }
  function maklumatMB(p) {
    var sy = syaratMB(p), k = kerusiMB(p);
    return { boleh: sy.boleh, sebab: sy.sebab, label: labelKetua(p), negeri: p.negeri || '', sendiri: !!(k && k.sendiri), janji: !!(k && k.janji), parti: k ? k.parti : 0, rakan: k ? k.rakan : 0, gabungan: k ? k.gabungan : 0, jumlah: k ? k.jumlah : 0, ambang: k ? k.ambang : 0,
      kongsi: k ? Math.round(k.kongsi * 100) : 100, peluang: Math.round(peluangMB(p) * 100), calon: (function () { var LL = modul('MyPolitikLaluan', 'laluan.js'); return LL && sy.boleh ? LL.calonMB(p) : null; })() };   // v14.84
  }
  /** v13.12: senarai semak syarat MB / Ketua Menteri / Premier untuk ADUN (dipaparkan dalam kad Kabinet). null = bukan ADUN atau sudah MB. */
  function semakMB(p) {
    var PR = modul('MyPolitikPRU', 'pru.js'), NG = modul('MyPolitikNegeri', 'negeri.js'), k = getKabinet(p);
    if (!p || !PR || !PR.getPRU || k.roleLevel === 'MENTERI_BESAR') { return null; }
    var pru = PR.getPRU(p), st = [pru.status, pru.statusKedua].filter(function (x) { return x && x.jenis === 'ADUN'; })[0];
    var srt = !!(NG && NG.serantau && NG.serantau(p)), presP = (p && p.jawatanList || []).some(function (j) { return j.kod === 'presiden'; });   // v14.29: parti serantau
    var bp = false; try { var sB = NG && NG.status ? NG.status(p) : null; bp = srt ? presP : !!(sB && sB.bp && sB.bp.pengerusi && sB.bp.pengerusi.pemain); } catch (eB) { bp = false; }
    if (!st && !bp) { return null; }                                                                 // v13.17: Pengerusi Badan Perhubungan tanpa kerusi DUN juga melihat senarai semak
    var sw = SW(p.parti), label = labelKetua(p), item = [];
    item.push({ ok: !!st && !(st.lain && !st.negeriSama) && !(!sw && String(p.negeri || '').toLowerCase() === 'sarawak'), teks: st ? 'Anda ADUN di negeri ini' : 'Anda mesti ADUN: bertanding kerusi DUN (atau Parlimen + DUN serentak) dalam PRU' });
    item.push({ ok: !!(st && st.kerajaan), teks: 'Parti / gabungan anda membentuk kerajaan negeri selepas PRU atau PRN' });
    if (sw) {
      var W9 = SWk(), sb = W9 && W9.sebabPremier ? W9.sebabPremier(p) : '';
      item.push({ ok: !sb, teks: sb ? sb : 'Anda Presiden PBB' });
    } else {
      var ada = bp;
      var LLc = modul('MyPolitikLaluan', 'laluan.js'), cm = !srt && LLc ? LLc.calonMB(p) : null;   // v14.84: calon pilihan Presiden (skor)
      item.push(srt ? { ok: ada, teks: ada ? 'Anda Presiden parti' : 'Anda Presiden parti: parti serantau tiada Badan Perhubungan Negeri' }
        : { ok: true, teks: ada ? 'Anda Pengerusi Badan Perhubungan Negeri: pasti dicalonkan Presiden' : 'Dicalonkan Presiden parti: skor calon ' + (cm ? cm.skor : '?') + ', peluang ± ' + (cm ? Math.round(cm.peluang * 100) : '?') + '% (Pengerusi Badan Perhubungan pasti dicalonkan)' });
    }
    var LLk = modul('MyPolitikLaluan', 'laluan.js'); if (!sw && LLk && LLk.sekatKaum && LLk.sekatKaum(p)) { item.push({ ok: true, teks: 'Perkenan Istana: peluang ± ' + Math.round(LLk.CONFIG.MB.istana.bukanMelayu * 100) + '% sahaja, kerana perlembagaan negeri beraja mensyaratkan Menteri Besar Melayu beragama Islam' }); }   // v17.29 (baris 284)
    var semua = item.every(function (x) { return x.ok; }), mb = (k.lobi || k.mbTertunda) && !k.hasGovernmentRole ? maklumatMB(p) : null;
    return { label: label, negeri: p.negeri || '', item: item, semua: semua, sedia: !!(mb && mb.boleh), peluang: mb ? mb.peluang : null, sendiri: !!(mb && mb.sendiri) };
  }
  function lantikDi(p, k, tahap, nama, log) {
    k.rangkap = null;   // v14.37: portfolio rangkap TPM dipilih semula setiap lantikan
    k.mbTertunda = false; k.hasGovernmentRole = true; k.roleLevel = tahap; k.portfolioName = nama; k.portfolioId = tahap === 'MENTERI_BESAR' && !SW(p.parti) && !SB(p) ? PORTFOLIO_MB.id : '';   // v13.81: KM Sabah mendapat Pejabat Ketua Menteri   // v13.69: MB/KM pegang portfolio 1 k.governanceRating = CONFIG.RATING_AWAL; k.tekananPolitik = CONFIG.TEKANAN_AWAL;
    k.bulanBerjawatan = 0; k.ratingRendah = 0; k.lobi = null; k.acara = null;
    k.popularitiNasional = CONFIG.POP_AWAL; k.risikoRombak = 0; k.ratingLalu = CONFIG.RATING_AWAL; k.cdfBaki = CONFIG.CDF.BULANAN[tahap]; k.cdfBulan = 0; k.cdfJumlah = 0;
    k.sejarah = (k.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, nama: nama, hasil: 'dilantik' }]).slice(-10);
    return simpan(k, {}, { log: { tindakan: log, nama: 'Dilantik: ' + nama, peringkat: 'ahli' } });
  }
  /** v16.71 (baris 208): Presiden parti sendiri yang membentuk kerajaan negeri Sarawak menjadi Premier. */
  function lantikPremier() { var p = S().loadPlayer(), k = getKabinet(p); if (k.hasGovernmentRole) { return { ok: false, ralat: 'Sudah memegang jawatan kerajaan.' }; } var r = lantikDi(p, k, 'MENTERI_BESAR', 'Premier Sarawak', 'lantik_premier'); return { ok: !!(r && r.ok), ralat: r && r.ralat }; }
  /** v13.53: lantikan terus Timbalan Menteri (BERJASA: tawaran sokongan Penentu kerajaan diterima). */
  function lantikTM(nama) { var p = S().loadPlayer(), k = getKabinet(p); if (k.hasGovernmentRole) { return { ok: false, ralat: 'Sudah memegang jawatan kerajaan.' }; } var r = lantikDi(p, k, 'TIMBALAN_MENTERI', nama || TAHAP.TIMBALAN_MENTERI.nama, 'lantik_tm'); return { ok: !!(r && r.ok), ralat: r && r.ralat }; }
  /** Tuntut Menteri Besar (v13.41: tiada kos AP atau Dana; angkat sumpah tidak boleh tersekat kerana AP habis). Majoriti sendiri = terus; gabungan = peluang. Gagal: hubungan gabungan -10 dan EXCO Kanan. */
  function tuntutMB(o) {
    var p = S().loadPlayer(), k = getKabinet(p), sy = syaratMB(p), r = rng(o);
    if (!sy.boleh) { return { ok: false, ralat: sy.sebab }; }
    var m = maklumatMB(p), PR = modul('MyPolitikPRU', 'pru.js'), LLm = modul('MyPolitikLaluan', 'laluan.js'), cal = LLm && LLm.pencalonanMB ? LLm.pencalonanMB(p, o) : { lulus: true };
    if (!cal.lulus) {                                                                 // v14.84: tidak dicalonkan Presiden / tidak diperkenan Istana: EXCO Kanan (tiada penalti gabungan)
      var knC = SW(p.parti) ? 'Timbalan Premier' : 'EXCO Kanan', rsC = lantikDi(p, k, 'EXCO_NEGERI', knC, 'lantik_exco_kanan');
      return { ok: !!(rsC && rsC.ok), dilantik: false, sebab: cal.sebab, mesej: cal.mesej + ' Anda ditawarkan ' + knC + '.' };
    }
    var lulus = m.sendiri || r() < peluangMB(p);
    if (lulus) {
      var res = lantikDi(p, k, 'MENTERI_BESAR', m.label + ' ' + (p.negeri || ''), 'lantik_mb');
      return { ok: !!(res && res.ok), dilantik: true, mesej: 'Dilantik sebagai ' + m.label + (p.negeri ? ' ' + p.negeri : '') + '. Elaun bulanan bermula.' };
    }
    if (PR && PR.getPRU) { var pru = PR.getPRU(p); pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) - 10, 0, 100); S().applyEffects({}, { kiraTindakan: false, patch: { pru: pru } }); }
    p = S().loadPlayer(); k = getKabinet(p);
    var kn = SW(p.parti) ? 'Timbalan Premier' : 'EXCO Kanan', rs = lantikDi(p, k, 'EXCO_NEGERI', kn, 'lantik_exco_kanan');
    return { ok: !!(rs && rs.ok), dilantik: false, mesej: 'Rakan gabungan menolak tuntutan ' + m.label + '. Hubungan gabungan -10 dan anda ditawarkan ' + kn + '.' };
  }
  /** Terima terus EXCO Kanan tanpa menuntut (tiada risiko). */
  function terimaExcoKanan() {
    var p = S().loadPlayer(), k = getKabinet(p), sy = syaratMB(p);
    if (!sy.boleh) { return { ok: false, ralat: sy.sebab }; }
    var kn = SW(p.parti) ? 'Timbalan Premier' : 'EXCO Kanan', res = lantikDi(p, k, 'EXCO_NEGERI', kn, 'lantik_exco_kanan');
    return { ok: !!(res && res.ok), mesej: 'Dilantik sebagai ' + kn + '. Elaun bulanan bermula.' };
  }
  function lepaskanLobi() {
    var p = S().loadPlayer(), k = getKabinet(p);
    if (!k.lobi) { return { ok: false }; }
    k.lobi = null;
    return { ok: !!simpan(k, {}, { log: { tindakan: 'lobi_lepas', nama: 'Tidak melobi portfolio', peringkat: 'ahli' } }).ok };
  }

  /* ---------- Tadbir urus bulanan ---------- */
  function laras(d) {
    var p = S() && S().loadPlayer();
    if (!p) { return { ok: false }; }
    var k = getKabinet(p);
    if (!k.hasGovernmentRole) { return { ok: false }; }
    k.governanceRating = clamp(k.governanceRating + (d.rating || 0), 0, 100);
    k.tekananPolitik = clamp(k.tekananPolitik + (d.tekanan || 0), 0, 100);
    if (d.pop) { k.popularitiNasional = clamp(k.popularitiNasional + d.pop, 0, 100); }          // v7.55: Dewan Rakyat
    if (d.rombak) { k.risikoRombak = clamp(k.risikoRombak + d.rombak, 0, 100); }
    simpan(k, {});
    return { ok: true };
  }
  function tamatPenggal(sebab) {
    var p = S() && S().loadPlayer();
    if (!p) { return null; }
    var k = getKabinet(p);
    if (!k.hasGovernmentRole && !k.lobi) { return null; }
    var nama = k.portfolioName, ph = k.hasGovernmentRole ? catatHilang(p, k, sebab || 'Dewan dibubarkan untuk pilihan raya. Semua jawatan kerajaan tamat bersama penggal.') : {};
    k.hasGovernmentRole = false; k.roleLevel = 'NONE'; k.portfolioName = ''; k.portfolioId = ''; k.acara = null; k.lobi = null; k.senatorMenteri = false; k.bulanBerjawatan = 0; k.ratingRendah = 0;
    simpan(k, {}, { patch: ph, log: { tindakan: 'kabinet_tamat', nama: 'Penggal tamat' + (nama ? ': ' + nama : ''), peringkat: 'ahli' } });
    return { mesej: nama ? 'Parlimen/Dewan dibubarkan. Jawatan ' + nama + ' tamat bersama penggal.' : '' };
  }
  /** v17.38: Presiden atau Timbalan Presiden parti. */
  function ketuaParti(p) { var P = modul('MyPolitikPRU', 'pru.js'); return !!(P && P.adalahPresiden && P.adalahPresiden(p)) || (p.jawatanList || []).some(function (j) { return j && /^(presiden|timbalan_presiden)$/.test(j.kod); }); }
  function jana(k, o) {
    var r = rng(o);
    if (r() > CONFIG.PELUANG_ACARA) { return null; }
    var dilema = ACARA.filter(function (a) { return a.dilema; }), biasa = ACARA.filter(function (a) { return !a.dilema; });
    var kolam = r() < CONFIG.DILEMA_PELUANG ? dilema : biasa, MDk = modul('MyPolitikMedia', 'media.js'), pk = S() && S().loadPlayer();
    if (MDk && MDk.bolehBerita && pk && !MDk.bolehBerita(pk)) { kolam = kolam.filter(function (a) { return a.id !== 'krisis' && a.id !== 'media'; }); }   // v14.51: satu kitaran berita sebulan
    if (pk) { var tp = ketuaParti(pk) ? 'dilema_kroni' : 'surat_calon'; kolam = kolam.filter(function (a) { return a.id !== tp; }); }   // v17.38 (baris 457): tiada pemimpin lebih kanan
    if (!kolam.length) { return null; }
    var pilihA = kolam[Math.floor(r() * kolam.length)];
    if ((pilihA.id === 'krisis' || pilihA.id === 'media') && MDk && MDk.tandaBerita) { MDk.tandaBerita('kabinet'); }
    return { id: pilihA.id };
  }
  /* ---------- KPI ---------- */
  function labelKPI(n) { return n >= 80 ? 'Cemerlang' : n >= 60 ? 'Baik' : n >= 40 ? 'Sederhana' : n >= CONFIG.RATING_RENDAH ? 'Lemah' : 'Kritikal'; }
  /** v16.91 (baris 339): sebab hilang jawatan disimpan supaya pemain sentiasa nampak, walaupun notis terlepas. */
  function catatHilang(p, k, sebab) { return { hilangJawatan: { nama: k.portfolioName || (TAHAP[k.roleLevel] || {}).nama || '', tahap: k.roleLevel, sebab: sebab, i: (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1), tahun: p.tahun, bulan: p.bulan, bulanJawatan: k.bulanBerjawatan || 0, lihat: false } }; }
  function hilang(p) { var x = p && p.hilangJawatan; return x && x.sebab && !getKabinet(p).hasGovernmentRole && (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1) - x.i <= 6 ? x : null; }
  function tutupHilang() { var p = S().loadPlayer(); if (!p || !p.hilangJawatan) { return { ok: false }; } return S().applyEffects({}, { kiraTindakan: false, patch: { hilangJawatan: null } }); }
  function gugurkan(p, k, sebab) {
    var nama = k.portfolioName, ph = catatHilang(p, k, sebab);
    k.sejarah = (k.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, nama: nama, hasil: 'digugurkan' }]).slice(-10);
    k.hasGovernmentRole = false; k.roleLevel = 'NONE'; k.portfolioName = ''; k.portfolioId = ''; k.bulanBerjawatan = 0; k.ratingRendah = 0; k.acara = null; k.risikoRombak = 0; k.cdfBaki = 0; k.cdfBulan = 0;
    simpan(k, { reputasi: CONFIG.ROMBAK.reputasi }, { patch: ph, log: { tindakan: 'rombakan', nama: 'Rombakan kabinet: digugurkan daripada ' + nama, peringkat: 'ahli' } });
    return { jenis: 'kabinet_rombak', mesej: 'Rombakan kabinet! ' + sebab + ' Anda digugurkan daripada ' + nama + '. Elaun dihentikan dan Reputasi -5.' };
  }
  /** v8.0: tamatkan jawatan kerajaan tanpa penalti tambahan (cth. dipecat daripada parti). Pulang { mesej } atau null. */
  /** v14.22: lantikan terus Senator-Menteri (tawaran PM selepas PRU). tahap: 'MENTERI_PENUH' | 'TIMBALAN_MENTERI'. */
  function kolamSenator(p, tahap) { return (PORTFOLIO.PARLIMEN || []).filter(function (d) { return d.tahap === tahap && (!/Hal Ehwal Agama/.test(d.nama) || bolehAgama(p)); }); }
  function lantikSenator(tahap, o) {
    var p = S().loadPlayer(), k = getKabinet(p), r = rng(o);
    if (k.hasGovernmentRole) { return { ok: false, ralat: 'Sudah memegang jawatan kerajaan.' }; }
    var pool = kolamSenator(p, tahap); if (!pool.length) { return { ok: false, ralat: 'Tiada portfolio.' }; }
    var d = (o && o.portfolio ? pool.filter(function (x) { return x.id === o.portfolio; })[0] : null) || pool[Math.floor(r() * pool.length)];   // v16.24: portfolio pilihan pemain
    k.hasGovernmentRole = true; k.roleLevel = d.tahap; k.portfolioName = d.nama; k.portfolioId = d.id; k.governanceRating = CONFIG.RATING_AWAL; k.tekananPolitik = CONFIG.TEKANAN_AWAL;
    k.bulanBerjawatan = 0; k.ratingRendah = 0; k.senatorMenteri = true; k.lobi = null; k.acara = null;
    k.popularitiNasional = CONFIG.POP_AWAL; k.risikoRombak = 0; k.ratingLalu = CONFIG.RATING_AWAL; k.cdfBaki = CONFIG.CDF.BULANAN[d.tahap]; k.cdfBulan = 0; k.cdfJumlah = 0;
    k.sejarah = (k.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, nama: d.nama, hasil: 'dilantik' }]).slice(-10);
    var res = simpan(k, {}, { log: { tindakan: 'kabinet_senator', nama: 'Dilantik (Senator): ' + d.nama, peringkat: 'ahli' } });
    return res.ok ? { ok: true, portfolio: d.nama, tahap: d.tahap } : { ok: false, ralat: res.ralat };
  }
  /** v16.34: lantikan tengah penggal daripada bahagian GPS (js/gps-parlimen.js). */
  function lantikBlok(tahap, o) {
    var p = S().loadPlayer(), k = getKabinet(p), pool = kolamSenator(p, tahap); if (k.hasGovernmentRole) { return { ok: false, ralat: 'Sudah memegang jawatan kerajaan.' }; }
    if (tahap === 'TIMBALAN_PM') { var rt = lantikDi(p, k, tahap, TAHAP.TIMBALAN_PM.nama, 'lantik_tpm'); return rt && rt.ok ? { ok: true, portfolio: TAHAP.TIMBALAN_PM.nama, tahap: tahap } : { ok: false, ralat: rt && rt.ralat }; }
    if (!pool.length) { return { ok: false, ralat: 'Tiada portfolio.' }; }
    var d = pool[Math.floor(rng(o)() * pool.length)]; k.governanceRating = CONFIG.RATING_AWAL; k.tekananPolitik = CONFIG.TEKANAN_AWAL; k.senatorMenteri = false;
    var r = lantikDi(p, k, d.tahap, d.nama, 'lantik_kanan'); return r && r.ok ? { ok: true, portfolio: d.nama, tahap: d.tahap } : { ok: false, ralat: r && r.ralat };
  }
  /** v16.39 (baris 136): waris mengekalkan jawatan MB / KM atau Menteri yang sudah dipegang sebelum bapa bersara. */
  function warisJawatan(kod, nama) {
    var p = S().loadPlayer(), k = getKabinet(p), mb = kod === 'mb'; if (k.hasGovernmentRole) { return { ok: false, ralat: 'Sudah memegang jawatan kerajaan.' }; }
    if (kod === 'exco') { var dx = PORTFOLIO.DUN[Math.floor(S().rngBerbenih(String(p.id) + '|excoBebas|' + p.tahun)() * PORTFOLIO.DUN.length)]; k.governanceRating = CONFIG.RATING_AWAL; k.tekananPolitik = CONFIG.TEKANAN_AWAL; var rx = lantikDi(p, k, 'EXCO_NEGERI', dx.nama, 'lantik_exco'); if (rx && rx.ok) { var kx = getKabinet(S().loadPlayer()); kx.portfolioId = dx.id; simpan(kx, {}); } return { ok: !!(rx && rx.ok), ralat: rx && rx.ralat }; }   // v16.41: wakil Bebas penentu kerajaan
    k.governanceRating = CONFIG.RATING_AWAL; k.tekananPolitik = CONFIG.TEKANAN_AWAL; var r = lantikDi(p, k, mb ? 'MENTERI_BESAR' : 'MENTERI_PENUH', nama, 'lantik_waris'); if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; } if (mb) { return { ok: true }; }
    var kata = function (s) { return String(s).toLowerCase().split(/[^a-z]+/).filter(function (x) { return x.length > 3 && x !== 'menteri'; }); }, w = kata(nama), skor = function (d) { return kata(d.nama).filter(function (x) { return w.indexOf(x) >= 0; }).length; };
    var d = kolamSenator(p, 'MENTERI_PENUH').slice().sort(function (a, b) { return (b.nama === nama) - (a.nama === nama) || skor(b) - skor(a); })[0], k2 = getKabinet(S().loadPlayer()); k2.portfolioId = d && skor(d) ? d.id : ''; k2.senatorMenteri = true; r = simpan(k2, {}); return { ok: !!(r && r.ok) };
  }
  function lucutJawatan(sebab) {
    var p = S() && S().loadPlayer();
    if (!p) { return null; }
    var k = getKabinet(p);
    if (!k.hasGovernmentRole && !k.lobi) { return null; }
    var adaJawatan = k.hasGovernmentRole, nama = k.portfolioName, rela = /^(Anda meletak jawatan|Kerusi dilepaskan|Dilantik Yang)/.test(sebab || ''), ph = adaJawatan && !rela ? catatHilang(p, k, sebab || 'Jawatan kerajaan anda ditamatkan.') : {};
    if (nama) { k.sejarah = (k.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, nama: nama, hasil: 'dilucut' }]).slice(-10); }
    k.hasGovernmentRole = false; k.roleLevel = 'NONE'; k.portfolioName = ''; k.portfolioId = ''; k.acara = null; k.lobi = null; k.senatorMenteri = false; k.bulanBerjawatan = 0; k.ratingRendah = 0; k.risikoRombak = 0; k.cdfBaki = 0; k.cdfBulan = 0;
    simpan(k, {}, { patch: ph, log: { tindakan: 'kabinet_lucut', nama: adaJawatan ? 'Jawatan kerajaan dilucutkan' + (nama ? ': ' + nama : '') : 'Lobi portfolio ditutup', peringkat: 'ahli' } });
    if (!adaJawatan) { return null; }                                          // hanya lobi terbuka: ditutup tanpa makluman
    return { jenis: 'kabinet_rombak', mesej: (sebab || 'Jawatan kerajaan anda ditamatkan.') + (nama ? ' Anda tidak lagi memegang jawatan ' + nama + '.' : '') };
  }
  /** v14.59: Ketua Kerajaan (PM / MB / KM / Premier) tidak dirombak; jatuh melalui undi tidak percaya. */
  function ketuaKerajaan(k) { return !!(k && (k.roleLevel === 'PERDANA_MENTERI' || k.roleLevel === 'MENTERI_BESAR')); }
  function susutRombak(rating) { var t = CONFIG.ROMBAK_SUSUT_TADBIR; for (var i = 0; i < t.length; i++) { if ((Number(rating) || 0) >= t[i][0]) { return t[i][1]; } } return CONFIG.ROMBAK_SUSUT; }
  /** v14.59: tekanan kepimpinan tinggi: PM = Kestabilan Kabinet −3 (pm.js); MB = Kestabilan Kerajaan Negeri −3 (meter pejabat ketua negeri). */
  function tekananKetua(p, k, patch) {
    var d = CONFIG.KETUA_STABIL;
    if (k.roleLevel === 'PERDANA_MENTERI') {
      if (!p.pm || typeof p.pm !== 'object') { return null; }
      var m = JSON.parse(JSON.stringify(p.pm)); m.cabinetStability = clamp((Number(m.cabinetStability) || 0) + d, 0, 100); patch.pm = m;
      return { jenis: 'kabinet', mesej: 'Tekanan Kepimpinan tinggi: Kestabilan Kabinet ' + d + '.' };
    }
    var EX = modul('MyPolitikExco', 'exco.js'), mp = EX && EX.meterPejabat ? EX.meterPejabat(p) : null;
    if (!mp || !p[mp.kunci] || typeof p[mp.kunci][mp.meter] !== 'number') { return null; }
    var pj = JSON.parse(JSON.stringify(p[mp.kunci])); pj[mp.meter] = clamp(pj[mp.meter] + d, 0, 100); patch[mp.kunci] = pj;
    return { jenis: 'kabinet', mesej: 'Tekanan Kepimpinan tinggi: Kestabilan Kerajaan Negeri ' + d + '.' };
  }
  /** v16.42 (baris 138): gaji jawatan kerajaan { kasar, caruman, cukai, bersih }; EXCO dan MB ikut negeri. */
  function gajiJawatan(p, tahap) {
    var GJ = modul('MyPolitikGaji', 'gaji.js'), asal = TAHAP[tahap].elaun.myr;
    return GJ ? GJ.tambahan(p, GJ.kadarJawatan(p, tahap, asal)) : { kasar: asal, caruman: 0, cukai: 0, bersih: asal };
  }
  function elaunJawatan(p, tahap) { return { myr: gajiJawatan(p, tahap).kasar, ip: TAHAP[tahap].elaun.ip }; }
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var k = getKabinet(p);
    if (!k.hasGovernmentRole) { return { peristiwa: ev }; }
    var tahap = TAHAP[k.roleLevel], gj = gajiJawatan(p, k.roleLevel), kes = { myr: gj.bersih, ip: tahap.elaun.ip };   // v16.42: bersih selepas caruman parti dan cukai
    var cdf = CONFIG.CDF, cdfHad = cdf.BULANAN[k.roleLevel] * cdf.TOPI_BULAN;
    k.bulanBerjawatan += 1; k.ratingLalu = k.governanceRating; k.cdfBulan = 0;
    if (k.cdfBaki >= cdfHad) { k.governanceRating = clamp(k.governanceRating + cdf.TERSADAI_RATING, 0, 100); ev.push({ jenis: 'kabinet', mesej: 'Peruntukan projek (CDF) tersadai tanpa digunakan (Tadbir Urus ' + cdf.TERSADAI_RATING + '%).' }); }
    else { k.cdfBaki = Math.min(cdfHad, k.cdfBaki + cdf.BULANAN[k.roleLevel]); }
    k.popularitiNasional = k.popularitiNasional + Math.sign(CONFIG.POP_AWAL - k.popularitiNasional);
    if (k.roleLevel === 'PERDANA_MENTERI') { var dR = CONFIG.PM_RATING_SASARAN - k.governanceRating; k.governanceRating = clamp(k.governanceRating + Math.sign(dR) * Math.min(2, Math.abs(dR)), 0, 100); }   // v14.59: tiada isu generik; KPI PM beransur ke 55          // populariti beransur pulih ke 50
    k.risikoRombak = clamp(k.risikoRombak - susutRombak(k.governanceRating) + (k.popularitiNasional < CONFIG.POP_RENDAH ? CONFIG.ROMBAK_POP_RENDAH : 0), 0, 100);   // v14.59
    kes.ip += clamp(Math.round((k.popularitiNasional - CONFIG.POP_AWAL) / CONFIG.POP_IP_BAGI), CONFIG.POP_IP_MIN, CONFIG.POP_IP_MAKS);
    if (k.acara) {                                                   // acara bulan lepas tidak dijawab: dianggap berdiam diri
      k.governanceRating = clamp(k.governanceRating - 6, 0, 100); k.tekananPolitik = clamp(k.tekananPolitik + 10, 0, 100);
      ev.push({ jenis: 'kabinet', mesej: 'Isu kementerian tidak dijawab: dianggap berdiam diri (Tadbir Urus -6%, Tekanan +10).' });
      k.acara = null;
    }
    k.tekananPolitik = clamp(k.tekananPolitik - CONFIG.TEKANAN_SUSUT, 0, 100);
    if (k.tekananPolitik >= CONFIG.TEKANAN_TINGGI) { k.governanceRating = clamp(k.governanceRating - 3, 0, 100); ev.push({ jenis: 'kabinet', mesej: 'Tekanan politik tinggi menjejas penarafan anda (-3%).' }); }
    if (k.governanceRating < CONFIG.RATING_RENDAH) { k.ratingRendah += 1; } else { k.ratingRendah = 0; }
    var patchK = {};
    if (ketuaKerajaan(k)) {                                          // v14.59: PM / MB tidak dirombak; tekanan kepimpinan menjejas kestabilan kerajaan
      if (k.ratingRendah >= CONFIG.BULAN_RENDAH_ROMBAK || k.risikoRombak >= CONFIG.ROMBAK_AMBANG) { var tk = tekananKetua(p, k, patchK); if (tk) { ev.push(tk); } }
    }
    else if (k.ratingRendah >= CONFIG.BULAN_RENDAH_ROMBAK) {
      ev.push(gugurkan(p, k, 'Penarafan tadbir urus terlalu rendah.'));
      return { peristiwa: ev };
    }
    if (!ketuaKerajaan(k) && k.risikoRombak >= CONFIG.ROMBAK_AMBANG && rng(o)() < clamp((k.risikoRombak - 50) / 100, CONFIG.ROMBAK_PELUANG_MIN, CONFIG.ROMBAK_PELUANG_MAKS)) {
      ev.push(gugurkan(p, k, 'Risiko rombakan memuncak akibat keputusan politik anda.'));
      return { peristiwa: ev };
    }
    else if (!ketuaKerajaan(k) && k.risikoRombak >= CONFIG.ROMBAK_AMBANG) { ev.push({ jenis: 'kabinet', mesej: 'Desas-desus rombakan kabinet semakin kuat (risiko ' + Math.round(k.risikoRombak) + '%).' }); }
    k.acara = k.roleLevel === 'PERDANA_MENTERI' ? null : jana(k, o);   // v14.59: PM diurus di Pejabat PM
    var ipE = kes.ip; delete kes.ip; patchK.ip = Math.max(0, (Number(p.ip) || 0) + ipE);
    var res = simpan(k, kes, { patch: patchK, log: { tindakan: 'elaun_kerajaan', nama: 'Elaun ' + tahap.nama + ': +RM ' + gj.bersih + ', +' + tahap.elaun.ip + ' IP', peringkat: 'bulan' } });
    if (k.acara) { ev.push({ jenis: 'kabinet_acara', mesej: 'Isu kementerian baharu menunggu keputusan anda.' }); }
    return { peristiwa: ev };
  }
  /** v14.43: kos & ganjaran Dana acara kabinet ikut peringkat (Menteri = asas). */
  var SKALA_ACARA = { EXCO_NEGERI: 0.6, TIMBALAN_MENTERI: 1, MENTERI_PENUH: 1, MENTERI_BESAR: 1, TIMBALAN_PM: 1.4, PERDANA_MENTERI: 1.7 };
  function skalaAcara(k) { return SKALA_ACARA[k && k.roleLevel] || 1; }
  function skalaKesan(x, f) { if (!x) { return x; } var o = JSON.parse(JSON.stringify(x)); if (o.myr && f !== 1) { o.myr = Math.round(o.myr * f / 10) * 10; } return o; }
  function skalaPilihan(c, f) { if (f === 1) { return c; } var o = Object.assign({}, c, { kesan: skalaKesan(c.kesan, f) }); if (c.rawak) { o.rawak = { p: c.rawak.p, jaya: skalaKesan(c.rawak.jaya, f), gagal: skalaKesan(c.rawak.gagal, f) }; } return o; }
  function acaraSemasa(p) {
    var k = getKabinet(p);
    if (!k.hasGovernmentRole || !k.acara) { return null; }
    var d = acaraId(k.acara.id);
    if (!d) { return null; }
    var Sv = S(), papar = function (k) { return k && Sv.kesanPapar ? Sv.kesanPapar(p, k) : (k || null); }, fs = skalaAcara(k);     // v8.0: kos ikut tahap kesukaran
    var negeriK = k.roleLevel === 'EXCO_NEGERI' || k.roleLevel === 'MENTERI_BESAR';   // v14.59: kerajaan negeri tiada kementerian
    return { id: d.id, ikon: d.ikon, tajuk: d.tajuk, huraian: negeriK ? d.huraian.replace(/kementerian/g, 'jabatan negeri') : d.huraian, negeri: negeriK, pengganda: fs, pilihan: d.pilihan.map(function (c0) {
      var c = skalaPilihan(c0, fs), kos = kosMaksAcara(c), boleh = !kos || (Sv.cukupDana ? Sv.cukupDana(p, kos) : (Number(p.myr) || 0) >= kos);
      return { id: c.id, label: c.label, kesan: papar(c.kesan), rawak: c.rawak ? { p: c.rawak.p, jaya: papar(c.rawak.jaya), gagal: papar(c.rawak.gagal) } : null, boleh: boleh, sebab: boleh ? '' : (Sv.ralatDana ? Sv.ralatDana(p, kos) : 'Dana tidak cukup.') };
    }) };
  }
  /** v8.0: kos MYR terbesar yang mungkin bagi satu pilihan acara (termasuk kedua-dua hasil rawak). */
  function kosMaksAcara(c) {
    var k = [c.kesan, c.rawak && c.rawak.jaya, c.rawak && c.rawak.gagal].reduce(function (m, x) { return x && x.myr < 0 ? Math.max(m, -x.myr) : m; }, 0);
    return k;
  }
  function jawabAcara(pilihanId, o) {
    var p = S().loadPlayer(), k = getKabinet(p), r = rng(o);
    if (!k.hasGovernmentRole || !k.acara) { return { ok: false, ralat: 'Tiada isu menunggu.' }; }
    var d = acaraId(k.acara.id), c = d && d.pilihan.filter(function (x) { return x.id === pilihanId; })[0];
    if (!c) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    c = skalaPilihan(c, skalaAcara(k));                              // v14.43: berskala ikut peringkat
    var kosMaks = kosMaksAcara(c);
    if (kosMaks && S().cukupDana && !S().cukupDana(p, kosMaks)) { return { ok: false, ralat: S().ralatDana(p, kosMaks) }; }   // v8.0: semak sebelum lambungan rawak
    var kes = {}, patch = {}, mesej = c.label + '.', jaya = null, x;
    if (c.rawak) { jaya = r() < c.rawak.p; x = jaya ? c.rawak.jaya : c.rawak.gagal; mesej += jaya ? ' Berjaya!' : ' Gagal.'; } else { x = c.kesan || {}; }
    if (x.myr) { kes.myr = x.myr; }
    var ipX = x.ip || 0;
    if (x.rep) { kes.reputasi = x.rep; }
    k.governanceRating = clamp(k.governanceRating + (x.rating || 0), 0, 100);
    k.tekananPolitik = clamp(k.tekananPolitik + (x.tekanan || 0), 0, 100);
    k.popularitiNasional = clamp(k.popularitiNasional + (x.pop || 0), 0, 100);
    k.risikoRombak = clamp(k.risikoRombak + (x.rombak || 0), 0, 100);
    // v14.47: salah laku kerajaan tidak lagi dilapor ke Lembaga Disiplin parti; hanya Risiko SPRM (satu kejadian, satu hukuman)
    k.acara = null;
    if (ipX) { patch.ip = Math.max(0, (Number(p.ip) || 0) + ipX); }
    var res = simpan(k, kes, { patch: patch, log: { tindakan: 'acara_kabinet', nama: d.tajuk + ': ' + c.label, peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    var rIg = (c.id === 'pintas' ? 12 : 0) + (c.etika && c.etika.risiko > 0 ? Math.round(c.etika.risiko * 1.5) : 0);
    if (rIg > 0 && root.MyPolitikIntegriti) { root.MyPolitikIntegriti.tambahRisiko(rIg, c.label); if (rIg >= 5) { mesej += ' Risiko SPRM +' + rIg + '.'; } }     // v7.58: jalan pintas menaikkan governanceRisk
    if (x.stress) { var s = ST(); if (s && s.laras) { s.laras({ stress: x.stress }); } }
    return { ok: true, mesej: mesej, rating: x.rating || 0, tekanan: x.tekanan || 0, pop: x.pop || 0, rombak: x.rombak || 0, jaya: jaya };
  }

  /* ---------- Peruntukan Projek Pembangunan (CDF) ---------- */
  function pilihanCDF(p) {
    var k = getKabinet(p), c = CONFIG.CDF;
    return c.PILIHAN.map(function (n) {
      var sebab = !k.hasGovernmentRole ? 'Tiada jawatan kerajaan.' : k.cdfBulan >= c.HAD_KALI ? 'Had ' + c.HAD_KALI + ' kali sebulan dicapai.' : n > k.cdfBaki ? 'Baki peruntukan tidak cukup.' : '';
      return { jumlah: n, ip: Math.round(n / c.RM_SEIP), besar: n > c.KECIL, boleh: !sebab, sebab: sebab };
    });
  }
  function salurCDF(jumlah, o) {
    var p = S().loadPlayer(), k = getKabinet(p), c = CONFIG.CDF, pil = pilihanCDF(p).filter(function (x) { return x.jumlah === Number(jumlah); })[0];
    if (!pil) { return { ok: false, ralat: 'Jumlah tidak sah.' }; }
    if (!pil.boleh) { return { ok: false, ralat: pil.sebab }; }
    k.cdfBaki -= pil.jumlah; k.cdfBulan += 1; k.cdfJumlah = (k.cdfJumlah || 0) + pil.jumlah;
    var kes = {}, mesej = 'RM ' + pil.jumlah.toLocaleString('ms-MY') + ' disalurkan ke kawasan anda: IP +' + pil.ip + '.';
    if (pil.besar) {
      k.governanceRating = clamp(k.governanceRating + c.RATING_BESAR, 0, 100); k.tekananPolitik = clamp(k.tekananPolitik + c.TEKANAN_BESAR, 0, 100); k.risikoRombak = clamp(k.risikoRombak + c.ROMBAK_BESAR, 0, 100);
      mesej += ' Peruntukan besar menjolok mata (Tadbir Urus ' + c.RATING_BESAR + '%, risiko rombakan +' + c.ROMBAK_BESAR + ').';
    }
    var res = simpan(k, kes, { patch: { ip: Math.max(0, (Number(p.ip) || 0) + pil.ip) }, log: { tindakan: 'cdf_salur', nama: 'Peruntukan CDF RM ' + pil.jumlah + ' ke kawasan: +' + pil.ip + ' IP', peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    if (pil.besar && root.MyPolitikIntegriti) { root.MyPolitikIntegriti.tambahRisiko(5, 'peruntukan CDF besar tanpa tatacara ketat'); }          // v7.58
    return { ok: true, mesej: mesej, ip: pil.ip, jumlah: pil.jumlah };
  }

  /* ---------- v13.40: Lobi Timbalan Perdana Menteri (maklum balas borang baris 23, mockup dipersetujui) ----------
     Timbalan Presiden parti (DAP: Pengerusi Kebangsaan), Ahli Parlimen, lobi kerajaan persekutuan dibuka, tiada jawatan kerajaan.
     ANDAIAN: kos 3 AP + RM 20,000 + 400 IP; peluang asas 60% jika PM dari parti sendiri, 30% jika PM dari rakan gabungan;
     Reputasi +/-10%, hubungan gabungan +/-10%, IP melebihi 400: +1% setiap 50 IP (maks. +10%). Gagal: separuh kos hilang; sekali bagi setiap lobi. */
  var TPM = { ap: 0, myr: 20000, ip: 400, asasSendiri: 0.6, asasRakan: 0.3, min: 0.05, maks: 0.9 };
  function statusMP(p) { var PR = modul('MyPolitikPRU', 'pru.js'); if (!PR || !PR.getPRU) { return null; } var pr = PR.getPRU(p); return [pr.status, pr.statusKedua].filter(function (x) { return x && x.jenis === 'MP'; })[0] || null; }
  /** PM dari parti sendiri? Hanya parti teraju gabungan; rakan gabungan yang lebih besar memegang PM (ANDAIAN). */
  function pmPartiSendiri(p) {
    var teraju = { UMNO: 1, PKR: 1, PAS: 1 }; if (!p || !teraju[p.parti]) { return false; }
    var kn = p.kerusiNasional || {}, PR = modul('MyPolitikPRU', 'pru.js'), n = PR && PR.getPRU ? PR.getPRU(p).nasional : null;
    if (n && n.rakanPM) { return false; }
    var u = kn.ubah || {}, tambah = Math.max(-(Number(u.PH) || 0), -(Number(u.PN) || 0), 0);
    return !(kn.gabungan && kn.gabungan.length && tambah > (Number(kn.parti) || 0));
  }
  function syaratTPM(p) {
    var k = getKabinet(p), J = modul('MyPolitikJawatan', 'jawatan.js'), sebab = '';
    if (k.hasGovernmentRole) { sebab = 'Sudah memegang jawatan kerajaan.'; }
    else if (!k.lobi || k.lobi.sumber !== 'PARLIMEN') { sebab = 'Lobi kerajaan persekutuan tidak dibuka.'; }
    else if (p.parti === 'PBB' ? !J || J.pangkatTertinggi(p) < 10.5 : !J || !J.pegang(p, 'timbalan_presiden')) { sebab = p.parti === 'PBB' ? 'Perlu Naib Presiden Kanan atau lebih.' : 'Hanya Timbalan Presiden parti.'; }   // v16.36 (baris 133)
    else if (!statusMP(p)) { sebab = 'Anda mesti Ahli Parlimen.'; }
    else if (k.tpmCuba) { sebab = 'Lobi Timbalan Perdana Menteri sudah dicuba bagi pembentukan kerajaan ini.'; }
    return { boleh: !sebab, sebab: sebab };
  }
  function peluangTPM(p) {
    var PR = modul('MyPolitikPRU', 'pru.js'), hub = Number(PR && PR.getPRU ? PR.getPRU(p).hubunganGabungan : 50) || 50, ip = Number(p.ip) || 0;
    return clamp((pmPartiSendiri(p) ? TPM.asasSendiri : TPM.asasRakan) + ((Number(p.reputasi) || 50) - 50) * 0.002 + (hub - 50) * 0.002 + Math.min(0.1, Math.max(0, Math.floor((ip - TPM.ip) / 50) * 0.01)), TPM.min, TPM.maks);
  }
  function maklumatTPM(p) {
    var sy = syaratTPM(p), kosMyr = S().kosSebenar ? S().kosSebenar(p, TPM.myr) : TPM.myr, kurang = [];
    if (TPM.ap && (Number(p.ap) || 0) < TPM.ap) { kurang.push('AP tidak mencukupi (perlu ' + TPM.ap + ')'); }
    if ((Number(p.myr) || 0) < kosMyr) { kurang.push('Dana tidak cukup (perlu RM ' + kosMyr.toLocaleString('ms-MY') + ')'); }
    if ((Number(p.ip) || 0) < TPM.ip) { kurang.push('IP tidak cukup (perlu ' + TPM.ip + ')'); }
    return { layak: sy.boleh, boleh: sy.boleh && !kurang.length, sebab: sy.sebab || kurang.join('; '), peluang: Math.round(peluangTPM(p) * 100), pmSendiri: pmPartiSendiri(p), ap: TPM.ap, myr: kosMyr, ip: TPM.ip };
  }
  function lobiTPM(o) {
    var p = S().loadPlayer(), m = maklumatTPM(p), r = rng(o); if (!m.boleh) { return { ok: false, ralat: m.sebab }; }
    var lulus = r() < peluangTPM(p), k = getKabinet(p);
    if (lulus) {
      S().applyEffects({ ap: -TPM.ap, myr: -m.myr, ip: -TPM.ip }, { kiraTindakan: false }); p = S().loadPlayer(); k = getKabinet(p);
      var res = lantikDi(p, k, 'TIMBALAN_PM', TAHAP.TIMBALAN_PM.nama, 'lantik_tpm');
      return { ok: !!(res && res.ok), dilantik: true, mesej: 'Dilantik sebagai Timbalan Perdana Menteri. Elaun bulanan bermula.' };
    }
    k.tpmCuba = true;
    var rs = simpan(k, { ap: -TPM.ap, myr: -Math.round(m.myr / 2), ip: -Math.round(TPM.ip / 2) }, { log: { tindakan: 'lobi_tpm_gagal', nama: 'Lobi Timbalan Perdana Menteri gagal', peringkat: 'ahli' } });
    if (!rs.ok) { return { ok: false, ralat: rs.ralat }; }
    return { ok: true, dilantik: false, mesej: 'Lobi Timbalan Perdana Menteri gagal. Separuh kos hilang. Anda masih boleh melobi portfolio Menteri.' };
  }
  /* ---------- v13.69: Pejabat EXCO / Portfolio Saya (mockup dipersetujui) ----------
     Satu tindakan khas sebulan bagi pemegang portfolio negeri: kos 1 AP + dana; kesan pada IP, sokongan akar umbi dan KPI portfolio.
     kesan: ip, akar (kesetiaan.akarUmbi), rating, tekanan, pop, rombak, dana (pendapatan); rawak: { p, jaya, gagal }; ig = risiko integriti. ANDAIAN: semua nilai permainan. */
  var TINDAKAN_EXCO = {
    exco_tanah: [
      { id: 'geran', ikon: '📜', nama: 'Luluskan geran tanah kampung', huraian: 'Selesaikan permohonan tanah rakyat yang tertangguh bertahun-tahun.', myr: 2000, kesan: { rating: 6, akar: 4, ip: 10 } },
      { id: 'lesen', ikon: '🌲', nama: 'Semak semula lesen balak dan lombong', huraian: 'Tarik balik lesen yang melanggar syarat alam sekitar. Syarikat yang terjejas ada kawan dalam parti.', myr: 0, kesan: { rating: 8, tekanan: 6, rombak: 5 } },
      { id: 'konsesi', ikon: '💰', nama: 'Luluskan konsesi untuk tambah hasil negeri', huraian: 'Hasil negeri naik, tetapi ada pihak mendakwa konsesi diberi kepada kroni.', myr: 0, kesan: { dana: 4000, pop: -4 }, rawak: { p: 0.5, jaya: { rating: 4 }, gagal: { rating: -8, ig: 10 } } }],
    exco_ktp: [
      { id: 'rumah', ikon: '🏠', nama: 'Luluskan projek rumah mampu milik', huraian: 'Projek perumahan rakyat untuk keluarga muda di kawasan anda.', myr: 3000, kesan: { rating: 5, akar: 5, ip: 12 } },
      { id: 'bas', ikon: '🚌', nama: 'Bas awam percuma', huraian: 'Laluan bas percuma menghubungkan kampung ke bandar.', myr: 2500, kesan: { rating: 4, akar: 3, pop: 3 } },
      { id: 'bersih', ikon: '🧹', nama: 'Kempen kebersihan PBT', huraian: 'Gerakkan majlis tempatan membersihkan longkang dan tapak sampah haram.', myr: 1000, kesan: { rating: 3, akar: 2, ip: 5 } }],
    exco_luarbandar: [
      { id: 'jalanair', ikon: '🚰', nama: 'Jalan dan bekalan air kampung', huraian: 'Turap jalan tanah dan sambung paip air ke rumah penduduk.', myr: 2500, kesan: { rating: 5, akar: 5, ip: 10 } },
      { id: 'baja', ikon: '🌱', nama: 'Agihan subsidi baja dan benih', huraian: 'Bantuan input pertanian untuk pesawah dan pekebun kecil.', myr: 2000, kesan: { rating: 3, akar: 6, ip: 8 } },
      { id: 'pasar', ikon: '🧺', nama: 'Pasar tani dan stok makanan negeri', huraian: 'Pastikan bekalan makanan asas cukup dan harga terkawal.', myr: 1500, kesan: { rating: 5, pop: 2, ip: 5 } }],
    exco_kerjaraya: [
      { id: 'jalan', ikon: '🛣️', nama: 'Peruntukan jalan raya DUN', huraian: 'Baiki jalan berlubang di kawasan DUN anda.', myr: 2500, kesan: { rating: 4, akar: 5, ip: 12 } },
      { id: 'terbengkalai', ikon: '🏚️', nama: 'Selamatkan projek terbengkalai', huraian: 'Ambil alih projek yang lewat dan lantik kontraktor baharu.', myr: 3000, kesan: { rating: 8, tekanan: 4, rombak: 3 } },
      { id: 'rundingterus', ikon: '📑', nama: 'Tender projek secara rundingan terus', huraian: 'Projek siap lebih cepat, tetapi tanpa tender terbuka.', myr: 0, kesan: { ip: 15, akar: 2 }, rawak: { p: 0.5, jaya: { rating: 2 }, gagal: { rating: -10, pop: -4, ig: 12 } } }],
    exco_agama: [
      { id: 'surau', ikon: '🕌', nama: 'Baik pulih surau dan masjid', huraian: 'Peruntukan membaiki surau dan masjid usang di kawasan anda.', myr: 2000, kesan: { rating: 4, akar: 6, ip: 8 } },
      { id: 'kafa', ikon: '📖', nama: 'Elaun imam dan guru KAFA', huraian: 'Naikkan elaun imam, bilal dan guru KAFA negeri.', myr: 2500, kesan: { rating: 5, akar: 4, pop: 2 } },
      { id: 'adat', ikon: '🎖️', nama: 'Majlis adat dan istiadat negeri', huraian: 'Anjurkan majlis adat bersama istana dan pembesar negeri.', myr: 1500, kesan: { rating: 2, ip: 15 } }],
    exco_pelaburan: [
      { id: 'misi', ikon: '✈️', nama: 'Misi pelaburan luar negara', huraian: 'Bawa pelabur asing melihat tapak industri negeri.', myr: 3000, kesan: { rating: 5, ip: 15, pop: 2 } },
      { id: 'pks', ikon: '🏪', nama: 'Geran PKS tempatan', huraian: 'Geran kecil untuk peniaga dan usahawan tempatan.', myr: 2000, kesan: { rating: 3, akar: 5, ip: 8 } },
      { id: 'taman', ikon: '🏭', nama: 'Buka taman perindustrian baharu', huraian: 'Kawasan industri membuka peluang kerja, tetapi ada bantahan penduduk.', myr: 2500, kesan: { rating: 6, akar: -2, ip: 12, tekanan: 3 } }],
    exco_pelancongan: [
      { id: 'festival', ikon: '🎪', nama: 'Festival budaya negeri', huraian: 'Pesta budaya yang menarik pelancong dan peniaga kecil.', myr: 2500, kesan: { rating: 4, akar: 3, ip: 10 } },
      { id: 'warisan', ikon: '🏛️', nama: 'Baik pulih tapak warisan', huraian: 'Pulihara bangunan dan tapak bersejarah negeri.', myr: 2000, kesan: { rating: 5, pop: 2, ip: 5 } },
      { id: 'promosi', ikon: '📣', nama: 'Kempen promosi pelancongan', huraian: 'Promosi di media sosial dan pameran pelancongan.', myr: 1500, kesan: { rating: 3, ip: 8 } }],
    exco_belia: [
      { id: 'sukan', ikon: '🏆', nama: 'Kejohanan sukan belia', huraian: 'Kejohanan antara kampung yang menghimpun anak muda.', myr: 2000, kesan: { rating: 3, akar: 5, ip: 8 } },
      { id: 'ngo', ikon: '🤝', nama: 'Geran NGO', huraian: 'Geran kecil untuk NGO kebajikan dan alam sekitar.', myr: 1500, kesan: { rating: 4, akar: 3, ip: 6 } },
      { id: 'usahawan', ikon: '💡', nama: 'Program keusahawanan belia', huraian: 'Latihan dan modal permulaan untuk usahawan muda.', myr: 2500, kesan: { rating: 5, akar: 3, pop: 2 } }],
    exco_kebajikan: [
      { id: 'warga', ikon: '👵', nama: 'Bantuan bulanan warga emas', huraian: 'Bantuan tunai bulanan untuk warga emas berpendapatan rendah.', myr: 2500, kesan: { rating: 4, akar: 6, ip: 8 } },
      { id: 'taska', ikon: '🧸', nama: 'Taska komuniti', huraian: 'Taska murah untuk ibu bekerja di kawasan anda.', myr: 2000, kesan: { rating: 5, akar: 3, pop: 2 } },
      { id: 'wanita', ikon: '👩‍💼', nama: 'Geran usahawan wanita', huraian: 'Geran untuk ibu tunggal dan suri rumah memulakan perniagaan.', myr: 1500, kesan: { rating: 3, akar: 4, ip: 6 } }],
    exco_pendidikan: [
      { id: 'biasiswa', ikon: '🎓', nama: 'Biasiswa negeri', huraian: 'Biasiswa untuk pelajar cemerlang dari keluarga miskin.', myr: 2500, kesan: { rating: 5, akar: 4, ip: 8 } },
      { id: 'tuisyen', ikon: '📚', nama: 'Pusat tuisyen rakyat', huraian: 'Kelas tuisyen percuma untuk calon peperiksaan.', myr: 1500, kesan: { rating: 3, akar: 5, ip: 6 } },
      { id: 'tvet', ikon: '🛠️', nama: 'Latihan kemahiran (TVET)', huraian: 'Latihan kemahiran untuk belia yang tercicir sekolah.', myr: 2000, kesan: { rating: 5, pop: 2, ip: 6 } }]
  };
  var EXCO_TINDAKAN_AP = 1;
  function idxBulan(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  /** Status kepimpinan negeri (dikira daripada p.kabinet supaya tidak bercanggah). */
  function kepimpinanNegeri(p) {
    var k = getKabinet(p), d = k.portfolioId ? cariPortfolio(k.portfolioId) : null, ldr = !!(k.hasGovernmentRole && k.roleLevel === 'MENTERI_BESAR');
    var negeri = !!(d && (d === PORTFOLIO_MB || PORTFOLIO.DUN.indexOf(d) >= 0 || PORTFOLIO.SARAWAK.indexOf(d) >= 0 || PORTFOLIO.SABAH.indexOf(d) >= 0));
    return { isStateLeader: ldr, stateExcoPortfolio: k.hasGovernmentRole && negeri ? String(d.nama).replace(/^EXCO /, '') : '', portfolioId: negeri ? d.id : '' };
  }
  function pejabatEXCO(p) {
    var k = getKabinet(p), kn = kepimpinanNegeri(p), dk = kn.portfolioId ? cariPortfolio(kn.portfolioId) : null, senarai = TINDAKAN_EXCO[(dk && dk.tindakan) || kn.portfolioId];   // v13.81: Sabah kongsi set tindakan
    if (!k.hasGovernmentRole || !senarai) { return null; }
    var sudah = k.excoTindakan === idxBulan(p), d = cariPortfolio(kn.portfolioId);
    return { portfolioId: kn.portfolioId, nama: kn.stateExcoPortfolio, ikon: d.ikon || '🏛️', sudah: sudah, ap: EXCO_TINDAKAN_AP,
      tindakan: senarai.map(function (t) {
        var kos = t.myr && S().kosSebenar ? S().kosSebenar(p, t.myr) : (t.myr || 0), sebab = sudah ? 'Tindakan khas bulan ini sudah dibuat.' : (Number(p.ap) || 0) < EXCO_TINDAKAN_AP ? 'AP tidak mencukupi.' : (Number(p.myr) || 0) < kos ? 'Dana tidak cukup.' : '';
        return { id: t.id, ikon: t.ikon, nama: t.nama, huraian: t.huraian, myr: kos, kesan: t.kesan, rawak: t.rawak || null, boleh: !sebab, sebab: sebab };
      }) };
  }
  function tindakanEXCO(id, o) {
    var p = S().loadPlayer(), k = getKabinet(p), pj = pejabatEXCO(p), r = rng(o);
    if (!pj) { return { ok: false, ralat: 'Anda tidak memegang portfolio negeri.' }; }
    var t = pj.tindakan.filter(function (x) { return x.id === id; })[0];
    if (!t) { return { ok: false, ralat: 'Tindakan tidak sah.' }; }
    if (!t.boleh) { return { ok: false, ralat: t.sebab }; }
    var x = {}, f, jaya = null;
    for (f in t.kesan) { x[f] = t.kesan[f]; }
    if (t.rawak) { jaya = r() < t.rawak.p; var tb = jaya ? t.rawak.jaya : t.rawak.gagal; for (f in tb) { x[f] = (x[f] || 0) + tb[f]; } }
    k.governanceRating = clamp(k.governanceRating + (x.rating || 0), 0, 100); k.tekananPolitik = clamp(k.tekananPolitik + (x.tekanan || 0), 0, 100);
    k.popularitiNasional = clamp(k.popularitiNasional + (x.pop || 0), 0, 100); k.risikoRombak = clamp(k.risikoRombak + (x.rombak || 0), 0, 100);
    k.excoTindakan = idxBulan(p);
    var kes = { ap: -EXCO_TINDAKAN_AP, myr: (x.dana || 0) - (t.myr || 0) };
    if (x.ip) { kes.ip = x.ip; }
    if (x.akar) { kes.kesetiaan = { akarUmbi: x.akar }; }
    var res = simpan(k, kes, { log: { tindakan: 'exco_tindakan', nama: t.nama, peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    if (x.ig && root.MyPolitikIntegriti) { root.MyPolitikIntegriti.tambahRisiko(x.ig, t.nama); }
    var bh = [];
    if (x.rating) { bh.push('KPI ' + (x.rating > 0 ? '+' : '') + x.rating); } if (x.ip) { bh.push('IP ' + (x.ip > 0 ? '+' : '') + x.ip); } if (x.akar) { bh.push('Akar umbi ' + (x.akar > 0 ? '+' : '') + x.akar); }
    if (x.dana) { bh.push('Dana +RM ' + x.dana.toLocaleString('ms-MY')); } if (x.pop) { bh.push('Populariti ' + (x.pop > 0 ? '+' : '') + x.pop); }
    if (x.tekanan) { bh.push('Tekanan politik +' + x.tekanan); } if (x.rombak) { bh.push('Risiko rombakan +' + x.rombak); } if (x.ig) { bh.push('Risiko integriti +' + x.ig); }
    var PNx = jaya === false ? null : modul('MyPolitikPrestasi', 'prestasi.js'), pnT = PNx ? PNx.selepasTindakan() : ''; if (pnT) { bh.push(pnT); }   // v16.08
    return { ok: true, jaya: jaya, mesej: (jaya === false ? 'Timbul dakwaan salah guna kuasa: ' : 'Dilaksanakan: ') + t.nama + '. ' + bh.join(' · ') + '.' };
  }

  function ringkasan(p) {
    var k = getKabinet(p), t = TAHAP[k.roleLevel] || null;
    return { hasGovernmentRole: k.hasGovernmentRole, roleLevel: k.roleLevel, tahapNama: t ? namaTahap(p, k.roleLevel) : '', portfolioName: k.portfolioName, governanceRating: k.governanceRating,
      tekananPolitik: k.tekananPolitik, ketua: ketuaKerajaan(k), elaun: t ? elaunJawatan(p, k.roleLevel) : null, bulanBerjawatan: k.bulanBerjawatan, ratingRendah: k.ratingRendah, lobi: k.lobi, acara: acaraSemasa(p),
      sejarah: k.sejarah, portfolio: senaraiPortfolio(p),
      kpiLabel: labelKPI(k.governanceRating), ratingLalu: k.ratingLalu, arah: k.governanceRating - k.ratingLalu, popularitiNasional: k.popularitiNasional, risikoRombak: k.risikoRombak,
      cdfBaki: k.cdfBaki, cdfBulan: k.cdfBulan, cdfHad: CONFIG.CDF.HAD_KALI, cdfPilihan: pilihanCDF(p), mb: k.lobi || k.mbTertunda ? maklumatMB(p) : null, tpm: k.lobi ? maklumatTPM(p) : null, mbTertunda: !!k.mbTertunda,
      isStateLeader: kepimpinanNegeri(p).isStateLeader, stateExcoPortfolio: kepimpinanNegeri(p).stateExcoPortfolio, pejabat: pejabatEXCO(p) };   // v13.69
  }

  return { hilang: hilang, tutupHilang: tutupHilang, gajiJawatan: gajiJawatan,
    CONFIG: CONFIG, TAHAP: TAHAP, PORTFOLIO: PORTFOLIO, ACARA: ACARA, SB: SB, SW: SW, PORTFOLIO_MB: PORTFOLIO_MB, TINDAKAN_EXCO: TINDAKAN_EXCO, cariPortfolio: cariPortfolio, bolehAgama: bolehAgama,
    kepimpinanNegeri: kepimpinanNegeri, pejabatEXCO: pejabatEXCO, tindakanEXCO: tindakanEXCO, pegangPortfolio: pegangPortfolio, ketuaKerajaan: ketuaKerajaan, susutRombak: susutRombak,
    setRng: function (f) { rngLalai = f || Math.random; },
    labelKetua: labelKetua, getKabinet: getKabinet, lantikSenator: lantikSenator, lantikBlok: lantikBlok, warisJawatan: warisJawatan, kolamSenator: kolamSenator, lantikKanan: lantikKanan, lantikPremier: lantikPremier, lantikTM: lantikTM, syaratMB: syaratMB, syaratTPM: syaratTPM, peluangTPM: peluangTPM, maklumatTPM: maklumatTPM, lobiTPM: lobiTPM, pmPartiSendiri: pmPartiSendiri, TPM: TPM, bukaLobi: bukaLobi, senaraiPortfolio: senaraiPortfolio, lobiPortfolio: lobiPortfolio, lepaskanLobi: lepaskanLobi, maklumatMB: maklumatMB, semakMB: semakMB, tuntutMB: tuntutMB, terimaExcoKanan: terimaExcoKanan, salurCDF: salurCDF, pilihanCDF: pilihanCDF, jana: jana, labelKPI: labelKPI,
    laras: laras, tamatPenggal: tamatPenggal, lucutJawatan: lucutJawatan, prosesBulan: prosesBulan, acaraSemasa: acaraSemasa, jawabAcara: jawabAcara, ringkasan: ringkasan
  };
});
/* js/mof.js */
;/* ==========================================================================
   Nusa Politik — js/mof.js   (v13.70)
   Modul Kementerian Kewangan (MOF Engine), mockup dipersetujui.
     State p.mof = { nationalTreasury (RM bilion), inflationRate (%), publicSatisfaction (0-100),
                     ministryBudgets { kod: RM bilion setahun }, hubungan { kod: 0-100 }, dasar { sst, pendapatan, minyak, barang },
                     draf { kod: langkah }, bajetTahun, dasarBulan, larasDewan, aliranLalu, kepuasanLalu }
     1. Tab "Pejabat MOF" hanya untuk pemegang portfolio Menteri Kewangan (js/mof-ui.js).
     2. Bajet Tahunan (bulan 9-10): laras peruntukan 6 kementerian, langkah 5%, had ±15%; dimuktamadkan sekali setahun.
     3. Cukai & Subsidi: satu perubahan dasar sebulan (SST, cukai pendapatan, subsidi bahan api, subsidi barangan asas).
     4. Bulanan: rizab += hasil cukai − subsidi − belanja kementerian; inflasi dan kepuasan bergerak ke arah sasaran dasar;
        kepuasan -> populariti nasional (kabinet.js); rizab < RM 10 bilion = krisis fiskal; menteri marah -> risiko rombakan.
   ANDAIAN: semua angka ialah anggaran permainan, bukan data rasmi.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikMOF = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function r1(n) { return Math.round(n * 10) / 10; }

  var CONFIG = {
    RIZAB_AWAL: 50, INFLASI_AWAL: 2.5, KEPUASAN_AWAL: 50, HASIL_ASAS: 6.0,             // RM bilion sebulan (petroleum, dividen, lain-lain)
    BULAN_BAJET: [9, 10], LANGKAH: 0.05, HAD_LANGKAH: 3,
    HUB_NAIK: 8, HUB_POTONG: 10, HUB_AWAL: 55, HUB_MARAH: 30,
    RIZAB_KRISIS: 10, KRISIS_RATING: -5, KRISIS_ROMBAK: 3, MARAH_ROMBAK: 3,
    LARAS_DEWAN: 0.01, LARAS_DEWAN_HAD: 0.05
  };
  var KEMENTERIAN = [
    { kod: 'pendidikan', nama: 'Pendidikan', bajet: 64.0, rakyat: true },
    { kod: 'kesihatan', nama: 'Kesihatan', bajet: 45.0, rakyat: true },
    { kod: 'pertahanan', nama: 'Pertahanan', bajet: 21.0 },
    { kod: 'dalamnegeri', nama: 'Dalam Negeri', bajet: 20.0 },
    { kod: 'kerjaraya', nama: 'Kerja Raya', bajet: 14.5 },
    { kod: 'luarbandar', nama: 'Luar Bandar', bajet: 11.0, rakyat: true }
  ];
  /* Tuil dasar: hasil/kos = RM bilion sebulan; inf = sumbangan kepada inflasi sasaran (mata %); puas = sumbangan kepada kepuasan sasaran. */
  var TUIL = {
    sst: { nama: 'SST', ikon: '🧾', jenis: 'cukai', pilihan: [
      { id: '6', label: '6%', hasil: 3.0, inf: -0.3, puas: 6 }, { id: '8', label: '8%', hasil: 4.0, inf: 0, puas: 0 }, { id: '10', label: '10%', hasil: 5.0, inf: 0.3, puas: -7 }] },
    pendapatan: { nama: 'Cukai pendapatan', ikon: '💼', jenis: 'cukai', pilihan: [
      { id: 'rendah', label: 'Rendah', hasil: 7.0, inf: 0, puas: 5 }, { id: 'sederhana', label: 'Sederhana', hasil: 8.5, inf: 0, puas: 0 }, { id: 'tinggi', label: 'Tinggi', hasil: 10.0, inf: 0, puas: -6 }] },
    minyak: { nama: 'Subsidi bahan api', ikon: '⛽', jenis: 'subsidi', pilihan: [
      { id: 'penuh', label: 'Penuh', kos: 3.0, inf: 0, puas: 8 }, { id: 'bersasar', label: 'Bersasar', kos: 1.5, inf: 0.8, puas: 0 }, { id: 'apung', label: 'Harga apung', kos: 0.3, inf: 1.8, puas: -10 }] },
    barang: { nama: 'Subsidi barangan asas', ikon: '🍚', jenis: 'subsidi', pilihan: [
      { id: 'penuh', label: 'Penuh', kos: 1.2, inf: -0.2, puas: 4 }, { id: 'bersasar', label: 'Bersasar', kos: 0.6, inf: 0, puas: 0 }, { id: 'tiada', label: 'Tiada', kos: 0, inf: 0.6, puas: -6 }] }
  };
  var URUTAN_TUIL = ['sst', 'pendapatan', 'minyak', 'barang'];

  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function dasar() {
    var b = {}, h = {};
    KEMENTERIAN.forEach(function (m) { b[m.kod] = m.bajet; h[m.kod] = CONFIG.HUB_AWAL; });
    return { nationalTreasury: CONFIG.RIZAB_AWAL, inflationRate: CONFIG.INFLASI_AWAL, publicSatisfaction: CONFIG.KEPUASAN_AWAL, ministryBudgets: b, hubungan: h,
      dasar: { sst: '8', pendapatan: 'sederhana', minyak: 'penuh', barang: 'bersasar' }, draf: {}, bajetTahun: 0, dasarBulan: 0, larasDewan: 0, aliranLalu: 0, kepuasanLalu: CONFIG.KEPUASAN_AWAL };
  }
  function getMOF(p) {
    var b = dasar(), m = p && p.mof && typeof p.mof === 'object' ? p.mof : {};
    for (var f in b) { if (m[f] === undefined) { m[f] = b[f]; } }
    KEMENTERIAN.forEach(function (k) { if (m.ministryBudgets[k.kod] === undefined) { m.ministryBudgets[k.kod] = k.bajet; } if (m.hubungan[k.kod] === undefined) { m.hubungan[k.kod] = CONFIG.HUB_AWAL; } });
    return m;
  }
  function simpan(m, kesan, log) { return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: { mof: m }, log: log }); }
  /** Pemain memegang portfolio Menteri Kewangan (Menteri Penuh). */
  function aktif(p) {
    var K = KB(); if (!p || !K) { return false; }
    var k = K.getKabinet(p);
    return !!(k.hasGovernmentRole && ((k.roleLevel === 'MENTERI_PENUH' && /^Menteri Kewangan$/.test(String(k.portfolioName || ''))) || (k.roleLevel === 'PERDANA_MENTERI' && k.rangkap && k.rangkap.id === 'mof') || (k.roleLevel === 'TIMBALAN_PM' && k.rangkap && k.rangkap.nama === 'Menteri Kewangan')));   // v14.59: PM rangkap
  }
  function pilihan(tuil, id) { var t = TUIL[tuil]; for (var i = 0; i < t.pilihan.length; i++) { if (t.pilihan[i].id === id) { return t.pilihan[i]; } } return t.pilihan[1]; }

  /* ---------- Pengiraan ---------- */
  function aliran(m, p) {
    var KL = p ? modul('MyPolitikKLN', 'kln.js') : null, KE = p ? modul('MyPolitikKE', 'ke.js') : null;   // v13.76: dagangan Wisma Putra; v13.79: KDNK (Ekonomi)
    var hasil = CONFIG.HASIL_ASAS + pilihan('sst', m.dasar.sst).hasil + pilihan('pendapatan', m.dasar.pendapatan).hasil + (KL && KL.hasilDagang ? KL.hasilDagang(p) : 0) + (KE && KE.hasilKDNK ? KE.hasilKDNK(p) : 0);
    var subsidi = pilihan('minyak', m.dasar.minyak).kos + pilihan('barang', m.dasar.barang).kos, belanja = 0;
    KEMENTERIAN.forEach(function (k) { belanja += Number(m.ministryBudgets[k.kod]) || 0; });
    belanja = belanja / 12;
    return { hasil: r1(hasil), subsidi: r1(subsidi), belanja: r1(belanja), bersih: r1(hasil - subsidi - belanja) };
  }
  function sasaran(m) {
    var inf = CONFIG.INFLASI_AWAL, puas = 50;
    URUTAN_TUIL.forEach(function (t) { var x = pilihan(t, m.dasar[t]); inf += x.inf; puas += x.puas; });
    puas -= Math.max(0, m.inflationRate - 3) * 6;
    return { inflasi: r1(clamp(inf, 0, 12)), kepuasan: Math.round(clamp(puas, 0, 100)) };
  }

  /* ---------- Bajet Tahunan ---------- */
  function bajetBuka(p) { var m = getMOF(p); return CONFIG.BULAN_BAJET.indexOf(parseInt(p.bulan, 10)) >= 0 && m.bajetTahun !== (parseInt(p.tahun, 10) || 0); }
  function ubahBajet(kod, arah) {
    var p = S().loadPlayer(), m = getMOF(p), d = arah > 0 ? 1 : -1;
    if (!aktif(p)) { return { ok: false, ralat: 'Hanya Menteri Kewangan.' }; }
    if (!bajetBuka(p)) { return { ok: false, ralat: 'Bajet Tahunan dibuka bulan ' + CONFIG.BULAN_BAJET.join(' dan ') + ', sekali setahun.' }; }
    if (!KEMENTERIAN.some(function (k) { return k.kod === kod; })) { return { ok: false, ralat: 'Kementerian tidak sah.' }; }
    var baru = (m.draf[kod] || 0) + d;
    if (Math.abs(baru) > CONFIG.HAD_LANGKAH) { return { ok: false, ralat: 'Had perubahan ±' + Math.round(CONFIG.HAD_LANGKAH * CONFIG.LANGKAH * 100) + '%.' }; }
    m.draf[kod] = baru;
    var r = simpan(m, {});
    return { ok: !!(r && r.ok), ralat: r && r.ralat };
  }
  function muktamadBajet() {
    var p = S().loadPlayer(), m = getMOF(p);
    if (!aktif(p)) { return { ok: false, ralat: 'Hanya Menteri Kewangan.' }; }
    if (!bajetBuka(p)) { return { ok: false, ralat: 'Bajet Tahunan dibuka bulan ' + CONFIG.BULAN_BAJET.join(' dan ') + ', sekali setahun.' }; }
    var laras = 0, naik = 0, potong = 0;
    KEMENTERIAN.forEach(function (k) {
      var l = m.draf[k.kod] || 0; if (!l) { return; }
      m.ministryBudgets[k.kod] = r1(m.ministryBudgets[k.kod] * (1 + CONFIG.LANGKAH * l));
      m.hubungan[k.kod] = clamp(m.hubungan[k.kod] + (l > 0 ? CONFIG.HUB_NAIK * l : CONFIG.HUB_POTONG * l), 0, 100);
      if (l > 0) { naik += 1; if (k.rakyat) { laras += CONFIG.LARAS_DEWAN * l; } } else { potong += 1; laras += CONFIG.LARAS_DEWAN * l; }
    });
    m.larasDewan = r1(clamp(laras, -CONFIG.LARAS_DEWAN_HAD, CONFIG.LARAS_DEWAN_HAD) * 100) / 100;
    m.bajetTahun = parseInt(p.tahun, 10) || 0; m.draf = {};
    var r = simpan(m, {}, { tindakan: 'mof_bajet', nama: 'Bajet ' + (m.bajetTahun + 1) + ' dimuktamadkan', peringkat: 'ahli' });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    return { ok: true, mesej: 'Bajet ' + (m.bajetTahun + 1) + ' dimuktamadkan: ' + naik + ' kementerian dinaikkan, ' + potong + ' dipotong. Bentang di Dewan Rakyat bulan 10.' };
  }
  /** Laras peluang lulus Bajet Negara di Dewan Rakyat (dewan.js): bajet tahun semasa yang dimuktamadkan sahaja. */
  function larasDewan(p) { var m = p && p.mof ? getMOF(p) : null; return m && m.bajetTahun === (parseInt(p.tahun, 10) || 0) ? (Number(m.larasDewan) || 0) : 0; }

  /* ---------- Cukai & Subsidi ---------- */
  function ubahDasar(tuil, id) {
    var p = S().loadPlayer(), m = getMOF(p), t = TUIL[tuil];
    if (!aktif(p)) { return { ok: false, ralat: 'Hanya Menteri Kewangan.' }; }
    if (!t || !t.pilihan.some(function (x) { return x.id === id; })) { return { ok: false, ralat: 'Dasar tidak sah.' }; }
    if (m.dasar[tuil] === id) { return { ok: false, ralat: 'Dasar itu sedang berkuat kuasa.' }; }
    if (m.dasarBulan === idx(p)) { return { ok: false, ralat: 'Satu perubahan dasar fiskal sebulan.' }; }
    var lama = pilihan(tuil, m.dasar[tuil]), baru = pilihan(tuil, id), kejut = Math.round((baru.puas - lama.puas) / 2);
    m.dasar[tuil] = id; m.dasarBulan = idx(p);
    m.publicSatisfaction = clamp(m.publicSatisfaction + kejut, 0, 100);                // kesan pengumuman serta-merta
    var r = simpan(m, {}, { tindakan: 'mof_dasar', nama: t.nama + ': ' + baru.label, peringkat: 'ahli' });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    return { ok: true, mesej: t.nama + ' ditukar kepada ' + baru.label + '. Kepuasan rakyat ' + (kejut >= 0 ? '+' : '') + kejut + '.' };
  }

  /* ---------- Bulanan (calendar.js) ---------- */
  function prosesBulan() {
    var p = S() && S().loadPlayer(), ev = [];
    if (!p || p.tamat || (!p.mof && !aktif(p))) { return { peristiwa: ev }; }
    var m = getMOF(p), a = aliran(m, p), K = KB(), on = aktif(p);
    m.nationalTreasury = r1(m.nationalTreasury + a.bersih); m.aliranLalu = a.bersih;
    var s = sasaran(m);
    m.inflationRate = r1(m.inflationRate + (s.inflasi - m.inflationRate) * 0.3);
    m.kepuasanLalu = m.publicSatisfaction;
    m.publicSatisfaction = Math.round(clamp(m.publicSatisfaction + (s.kepuasan - m.publicSatisfaction) * 0.25, 0, 100));
    var marah = 0;
    KEMENTERIAN.forEach(function (k) { var h = m.hubungan[k.kod]; if (h < CONFIG.HUB_MARAH) { marah += 1; } m.hubungan[k.kod] = h + Math.sign(CONFIG.HUB_AWAL - h); });   // hubungan beransur pulih
    if (m.bajetTahun !== (parseInt(p.tahun, 10) || 0) && parseInt(p.bulan, 10) > CONFIG.BULAN_BAJET[CONFIG.BULAN_BAJET.length - 1]) { m.bajetTahun = parseInt(p.tahun, 10) || 0; m.draf = {}; m.larasDewan = 0; }   // tidak dimuktamadkan: bajet lama diguna semula
    simpan(m, {});
    if (!on || !K || !K.laras) { return { peristiwa: ev }; }
    var d = { pop: clamp(Math.round((m.publicSatisfaction - 50) / 10), -3, 3), rating: 0, rombak: marah * CONFIG.MARAH_ROMBAK };
    if (m.nationalTreasury < CONFIG.RIZAB_KRISIS) { d.rating += CONFIG.KRISIS_RATING; d.rombak += CONFIG.KRISIS_ROMBAK; ev.push({ jenis: 'kabinet', mesej: 'Krisis fiskal: rizab perbendaharaan tinggal RM ' + m.nationalTreasury + ' bilion (KPI portfolio ' + CONFIG.KRISIS_RATING + ').' }); }
    if (marah) { ev.push({ jenis: 'kabinet', mesej: marah + ' menteri tidak puas hati dengan peruntukan bajet dan merungut kepada Perdana Menteri (risiko rombakan +' + marah * CONFIG.MARAH_ROMBAK + ').' }); }
    if (m.inflationRate > 4) { ev.push({ jenis: 'kabinet', mesej: 'Inflasi ' + m.inflationRate + '%: rakyat mengeluh tentang kos sara hidup.' }); }
    K.laras(d);
    return { peristiwa: ev };
  }

  /** v17.19 (baris 393): rizab untuk paparan Pejabat PM, walaupun Menteri Kewangan orang lain. { kini, arah, krisis } dalam RM bilion. */
  function rizab(p) { var m = getMOF(p && p.mof ? { mof: JSON.parse(JSON.stringify(p.mof)) } : {}); return { kini: m.nationalTreasury, arah: r1(aliran(m, p).bersih), krisis: m.nationalTreasury < CONFIG.RIZAB_KRISIS, had: CONFIG.RIZAB_KRISIS }; }
  function ringkasan(p) {
    var m = getMOF(p), a = aliran(m, p), s = sasaran(m), buka = bajetBuka(p), jumlah = 0, jumlahBaru = 0;
    var kem = KEMENTERIAN.map(function (k) {
      var l = m.draf[k.kod] || 0, sek = m.ministryBudgets[k.kod], baru = r1(sek * (1 + CONFIG.LANGKAH * l)); jumlah += sek; jumlahBaru += baru;
      return { kod: k.kod, nama: k.nama, bajet: sek, baru: baru, langkah: l, peratus: Math.round(l * CONFIG.LANGKAH * 100), hubungan: m.hubungan[k.kod], marah: m.hubungan[k.kod] < CONFIG.HUB_MARAH, rakyat: !!k.rakyat };
    });
    return { aktif: aktif(p), rizab: m.nationalTreasury, inflasi: m.inflationRate, kepuasan: m.publicSatisfaction, kepuasanArah: m.publicSatisfaction - m.kepuasanLalu,
      aliran: a, aliranLalu: m.aliranLalu, sasaran: s, krisis: m.nationalTreasury < CONFIG.RIZAB_KRISIS,
      bajet: { buka: buka, tahun: (parseInt(p.tahun, 10) || 0) + 1, sudah: m.bajetTahun === (parseInt(p.tahun, 10) || 0), kementerian: kem, jumlah: r1(jumlah), jumlahBaru: r1(jumlahBaru), beza: r1(jumlahBaru - jumlah) },
      dasar: URUTAN_TUIL.map(function (t) { var T = TUIL[t]; return { kod: t, nama: T.nama, ikon: T.ikon, jenis: T.jenis, semasa: m.dasar[t], pilihan: T.pilihan.map(function (x) { return { id: x.id, label: x.label }; }) }; }),
      dasarBoleh: m.dasarBulan !== idx(p) };
  }
  /** Mulakan rekod MOF (dipanggil oleh UI apabila pemain Menteri Kewangan membuka tab). */
  function pastikan() { var p = S().loadPlayer(); if (!p || p.mof || !aktif(p)) { return false; } simpan(getMOF(p), {}); return true; }

  return { CONFIG: CONFIG, KEMENTERIAN: KEMENTERIAN, TUIL: TUIL, getMOF: getMOF, aktif: aktif, aliran: aliran, sasaran: sasaran, bajetBuka: bajetBuka,
    ubahBajet: ubahBajet, muktamadBajet: muktamadBajet, larasDewan: larasDewan, ubahDasar: ubahDasar, prosesBulan: prosesBulan, rizab: rizab, ringkasan: ringkasan, pastikan: pastikan };
});
/* js/kdn.js */
;/* ==========================================================================
   Nusa Politik — js/kdn.js   (v13.72)
   Modul Kementerian Dalam Negeri (KDN Engine), mockup dipersetujui.
     State p.kdn = { publicOrderMeter (0-100), civilLiberties (0-100), policeReadiness (0-100), sokonganAktivis (0-100),
                     dana (RM juta), dasar { permit, pertubuhan }, ancaman { jenis, bulan } | null,
                     agensiBulan, dasarBulan, kecemasanIdx, sempadanHingga, lalu {...} }
     1. Tab "Pejabat KDN" hanya untuk pemegang portfolio Menteri Dalam Negeri (js/kdn-ui.js).
     2. Ancaman rawak (PATI, himpunan, jenayah terancang) menurunkan ketenteraman setiap bulan sehingga Operasi Khas berjaya.
     3. Arahan agensi (Imigresen, sempadan, PDRM, integriti): satu sebulan. Dasar kebebasan sivil (permit himpunan,
        pendaftaran pertubuhan): satu perubahan sebulan. Peruntukan kecemasan daripada Perbendaharaan: sekali 6 bulan.
     4. Bulanan: meter bergerak ke arah sasaran dasar; ketenteraman < 40 = KPI dan populariti jatuh; kebebasan sivil < 30 =
        Reputasi jatuh dan risiko rombakan naik.
   ANDAIAN: semua nilai ialah anggaran permainan; agensi dan operasi ialah label simulasi.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKDN = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = {
    TENTERAM_AWAL: 65, BEBAS_AWAL: 55, SIAP_AWAL: 55, AKTIVIS_AWAL: 45,
    DANA_AWAL: 80, DANA_BULAN: 40, DANA_HAD: 160, SUSUT_SIAP: 2,
    ANCAMAN_ASAS: 0.25, ANCAMAN_MIN: 0.1, ANCAMAN_MAKS: 0.5,
    OPS_IP: 15, OPS_TENTERAM: 8, OPS_RATING: 4, OPS_GAGAL_RATING: -2,
    KECEMASAN: { dana: 80, rombak: 4, rizab: 0.08, selang: 6 },
    TENTERAM_RENDAH: 40, RENDAH_RATING: -4, RENDAH_POP: -2,
    BEBAS_RENDAH: 30, BEBAS_REP: -1, BEBAS_ROMBAK: 2, AKTIVIS_RENDAH: 25
  };
  var ANCAMAN = {
    pati: { nama: 'Gelombang PATI di sempadan', ikon: '🚤', tenteram: -3, ops: 'Ops Sempadan Bersepadu (APMM, Imigresen, PDRM)', opsIkon: '⚓', kos: 60 },
    himpunan: { nama: 'Himpunan jalanan besar di ibu kota', ikon: '📢', tenteram: -4, ops: 'Ops Kawalan Himpunan', opsIkon: '🛡️', kos: 40, bebas: -3, aktivis: -5 },
    jenayah: { nama: 'Sindiket jenayah terancang', ikon: '🕵️', tenteram: -3, ops: 'Ops Basmi Sindiket', opsIkon: '🚔', kos: 50 }
  };
  var AGENSI = [
    { id: 'imigresen', ikon: '🛂', nama: 'Imigresen', huraian: 'Ops PATI dan pemutihan pekerja asing', kos: 25, kesan: { tenteram: 4, siap: 2, bebas: -1 } },
    { id: 'sempadan', ikon: '⚓', nama: 'Kawalan sempadan', huraian: 'Rondaan APMM dan pos sempadan; risiko gelombang PATI berkurang 3 bulan', kos: 30, kesan: { siap: 5 } },
    { id: 'pdrm', ikon: '👮', nama: 'PDRM', huraian: 'Latihan, peralatan dan polis peronda', kos: 35, kesan: { siap: 7, tenteram: 2 } },
    { id: 'integriti', ikon: '⚖️', nama: 'Siasatan integriti agensi', huraian: 'Bersihkan salah laku dalam agensi', kos: 10, kesan: { bebas: 3, aktivis: 4, siap: -2 } }
  ];
  var DASAR = {
    permit: { nama: 'Permit himpunan', ikon: '📣', pilihan: [
      { id: 'longgar', label: 'Longgar', bebas: 12, aktivis: 10, tenteram: -6 }, { id: 'sederhana', label: 'Sederhana', bebas: 0, aktivis: 0, tenteram: 0 }, { id: 'ketat', label: 'Ketat', bebas: -12, aktivis: -12, tenteram: 6 }] },
    pertubuhan: { nama: 'Pendaftaran pertubuhan', ikon: '🏛️', pilihan: [
      { id: 'mudah', label: 'Mudah', bebas: 8, aktivis: 6, tenteram: -2 }, { id: 'biasa', label: 'Biasa', bebas: 0, aktivis: 0, tenteram: 0 }, { id: 'ketat', label: 'Ketat', bebas: -8, aktivis: -8, tenteram: 3 }] }
  };
  var URUTAN_DASAR = ['permit', 'pertubuhan'];

  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function dasar() {
    return { publicOrderMeter: CONFIG.TENTERAM_AWAL, civilLiberties: CONFIG.BEBAS_AWAL, policeReadiness: CONFIG.SIAP_AWAL, sokonganAktivis: CONFIG.AKTIVIS_AWAL,
      dana: CONFIG.DANA_AWAL, dasar: { permit: 'sederhana', pertubuhan: 'biasa' }, ancaman: null, agensiBulan: 0, dasarBulan: 0, kecemasanIdx: -99, sempadanHingga: 0, siapBulan: 0, opsBulan: 0, lalu: null };
  }
  function getKDN(p) {
    var b = dasar(), m = p && p.kdn && typeof p.kdn === 'object' ? p.kdn : {};
    for (var f in b) { if (m[f] === undefined) { m[f] = b[f]; } }
    return m;
  }
  function simpan(m, kesan, log) { return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: { kdn: m }, log: log }); }
  /** Pemain memegang portfolio Menteri Dalam Negeri (Menteri Penuh). */
  function aktif(p) {
    var K = KB(); if (!p || !K) { return false; }
    var k = K.getKabinet(p);
    if (K.pegangPortfolio) { return K.pegangPortfolio(p, /^Menteri Dalam Negeri$/); }   // v14.37: termasuk TPM yang merangkap portfolio
    return !!(k.hasGovernmentRole && k.roleLevel === 'MENTERI_PENUH' && /^Menteri Dalam Negeri$/.test(String(k.portfolioName || '')));
  }
  function pilihan(d, id) { var t = DASAR[d]; for (var i = 0; i < t.pilihan.length; i++) { if (t.pilihan[i].id === id) { return t.pilihan[i]; } } return t.pilihan[1]; }
  function laras(m, x) {
    if (x.tenteram) { m.publicOrderMeter = clamp(Math.round(m.publicOrderMeter + x.tenteram), 0, 100); }
    if (x.bebas) { m.civilLiberties = clamp(Math.round(m.civilLiberties + x.bebas), 0, 100); }
    if (x.siap) { m.policeReadiness = clamp(Math.round(m.policeReadiness + x.siap), 0, 100); }
    if (x.aktivis) { m.sokonganAktivis = clamp(Math.round(m.sokonganAktivis + x.aktivis), 0, 100); }
  }
  function sasaran(m) {
    var a = pilihan('permit', m.dasar.permit), b = pilihan('pertubuhan', m.dasar.pertubuhan);
    var bebas = CONFIG.BEBAS_AWAL + a.bebas + b.bebas;
    return { bebas: clamp(bebas, 0, 100), aktivis: clamp(Math.round(CONFIG.AKTIVIS_AWAL + a.aktivis + b.aktivis + (m.civilLiberties - CONFIG.BEBAS_AWAL) * 0.3), 0, 100),
      tenteram: clamp(Math.round(70 + a.tenteram + b.tenteram + (m.policeReadiness - CONFIG.SIAP_AWAL) * 0.3), 0, 100) };
  }
  function peluangOps(m) { return clamp(m.policeReadiness / 100, 0.2, 0.9); }
  function peluangAncaman(m) { return clamp(CONFIG.ANCAMAN_ASAS + (60 - m.policeReadiness) / 200, CONFIG.ANCAMAN_MIN, CONFIG.ANCAMAN_MAKS); }

  /* ---------- Arahan agensi ---------- */
  function arahAgensi(id) {
    var p = S().loadPlayer(), m = getKDN(p), a = AGENSI.filter(function (x) { return x.id === id; })[0];
    if (!aktif(p)) { return { ok: false, ralat: 'Hanya Menteri Dalam Negeri.' }; }
    if (!a) { return { ok: false, ralat: 'Arahan tidak sah.' }; }
    if (m.agensiBulan === idx(p)) { return { ok: false, ralat: 'Satu arahan agensi sebulan.' }; }
    if (m.dana < a.kos) { return { ok: false, ralat: 'Peruntukan operasi tidak cukup.' }; }
    m.dana -= a.kos; m.agensiBulan = idx(p); laras(m, a.kesan);
    if (a.id === 'sempadan') { m.sempadanHingga = idx(p) + 3; }
    if (a.id === 'sempadan' || a.id === 'pdrm') { m.siapBulan = idx(p); }
    var r = simpan(m, {}, { tindakan: 'kdn_agensi', nama: a.nama + ': ' + a.huraian, peringkat: 'ahli' });
    return r && r.ok ? { ok: true, mesej: 'Arahan dikeluarkan: ' + a.nama + '.' } : { ok: false, ralat: r && r.ralat };
  }
  /* ---------- Dasar kebebasan sivil ---------- */
  function ubahDasar(d, id) {
    var p = S().loadPlayer(), m = getKDN(p), t = DASAR[d];
    if (!aktif(p)) { return { ok: false, ralat: 'Hanya Menteri Dalam Negeri.' }; }
    if (!t || !t.pilihan.some(function (x) { return x.id === id; })) { return { ok: false, ralat: 'Dasar tidak sah.' }; }
    if (m.dasar[d] === id) { return { ok: false, ralat: 'Dasar itu sedang berkuat kuasa.' }; }
    if (m.dasarBulan === idx(p)) { return { ok: false, ralat: 'Satu perubahan dasar sebulan.' }; }
    var lama = pilihan(d, m.dasar[d]), baru = pilihan(d, id);
    m.dasar[d] = id; m.dasarBulan = idx(p);
    laras(m, { bebas: (baru.bebas - lama.bebas) / 2, aktivis: (baru.aktivis - lama.aktivis) / 2, tenteram: (baru.tenteram - lama.tenteram) / 2 });   // kesan pengumuman serta-merta
    var r = simpan(m, {}, { tindakan: 'kdn_dasar', nama: t.nama + ': ' + baru.label, peringkat: 'ahli' });
    return r && r.ok ? { ok: true, mesej: t.nama + ' ditukar kepada ' + baru.label + '.' } : { ok: false, ralat: r && r.ralat };
  }
  /* ---------- Operasi Khas & peruntukan kecemasan ---------- */
  function lancarOps(o) {
    var p = S().loadPlayer(), m = getKDN(p), K = KB();
    if (!aktif(p)) { return { ok: false, ralat: 'Hanya Menteri Dalam Negeri.' }; }
    if (!m.ancaman) { return { ok: false, ralat: 'Tiada ancaman semasa.' }; }
    if (m.opsBulan === idx(p)) { return { ok: false, ralat: 'Satu Operasi Khas sebulan.' }; }
    var A = ANCAMAN[m.ancaman.jenis];
    if (m.dana < A.kos) { return { ok: false, ralat: 'Peruntukan operasi tidak cukup. Mohon peruntukan kecemasan.' }; }
    var jaya = rng(o)() < peluangOps(m);
    m.dana -= A.kos; m.opsBulan = idx(p);
    if (A.bebas || A.aktivis) { laras(m, { bebas: A.bebas || 0, aktivis: A.aktivis || 0 }); }
    if (jaya) { laras(m, { tenteram: CONFIG.OPS_TENTERAM }); m.ancaman = null; }
    else { laras(m, { tenteram: Math.round(CONFIG.OPS_TENTERAM / 2) }); }
    var r = simpan(m, jaya ? { ip: CONFIG.OPS_IP } : {}, { tindakan: 'kdn_ops', nama: A.ops + (jaya ? ' berjaya' : ' tidak berjaya'), peringkat: 'ahli' });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    if (K && K.laras) { K.laras({ rating: jaya ? CONFIG.OPS_RATING : CONFIG.OPS_GAGAL_RATING }); }
    return { ok: true, jaya: jaya, mesej: jaya ? A.ops + ' berjaya: ancaman ditangani. Ketenteraman +' + CONFIG.OPS_TENTERAM + ', IP +' + CONFIG.OPS_IP + '.' : A.ops + ' tidak berjaya sepenuhnya: ancaman masih berlarutan.' };
  }
  function bolehKecemasan(p, m) { return idx(p) - m.kecemasanIdx >= CONFIG.KECEMASAN.selang; }
  function mohonKecemasan() {
    var p = S().loadPlayer(), m = getKDN(p), K = KB(), C = CONFIG.KECEMASAN;
    if (!aktif(p)) { return { ok: false, ralat: 'Hanya Menteri Dalam Negeri.' }; }
    if (!bolehKecemasan(p, m)) { return { ok: false, ralat: 'Peruntukan kecemasan hanya sekali setiap ' + C.selang + ' bulan.' }; }
    m.dana = Math.min(CONFIG.DANA_HAD + C.dana, m.dana + C.dana); m.kecemasanIdx = idx(p);
    var patch = { kdn: m };
    if (p.mof && typeof p.mof === 'object') { var mf = p.mof; mf.nationalTreasury = Math.round(((Number(mf.nationalTreasury) || 0) - C.rizab) * 100) / 100; patch.mof = mf; }   // v13.70: rizab negara MOF
    var r = S().applyEffects({}, { kiraTindakan: false, patch: patch, log: { tindakan: 'kdn_kecemasan', nama: 'Peruntukan kecemasan KDN RM ' + C.dana + ' juta', peringkat: 'ahli' } });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    if (K && K.laras) { K.laras({ rombak: C.rombak }); }
    return { ok: true, mesej: 'Perbendaharaan meluluskan peruntukan kecemasan RM ' + C.dana + ' juta. Risiko rombakan +' + C.rombak + '.' };
  }

  /* ---------- Bulanan (calendar.js) ---------- */
  function pilihAncaman(m, p, r) {
    var berat = { pati: idx(p) <= m.sempadanHingga ? 0.5 : 2, himpunan: m.sokonganAktivis < CONFIG.AKTIVIS_RENDAH ? 3 : 1, jenayah: 1 }, jumlah = 0, k;
    for (k in berat) { jumlah += berat[k]; }
    var x = r() * jumlah;
    for (k in berat) { x -= berat[k]; if (x < 0) { return k; } }
    return 'jenayah';
  }
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = [];
    if (!p || p.tamat || (!p.kdn && !aktif(p))) { return { peristiwa: ev }; }
    var m = getKDN(p), K = KB(), on = aktif(p), r = rng(o), dahulu = idx(p) - 1;
    m.lalu = { tenteram: m.publicOrderMeter, bebas: m.civilLiberties, siap: m.policeReadiness, aktivis: m.sokonganAktivis };
    m.dana = Math.min(CONFIG.DANA_HAD, m.dana + CONFIG.DANA_BULAN);
    var s = sasaran(m);
    m.civilLiberties = Math.round(m.civilLiberties + (s.bebas - m.civilLiberties) * 0.25);
    m.sokonganAktivis = Math.round(m.sokonganAktivis + (s.aktivis - m.sokonganAktivis) * 0.25);
    m.publicOrderMeter = Math.round(m.publicOrderMeter + (s.tenteram - m.publicOrderMeter) * 0.25);
    if (m.siapBulan !== dahulu) { m.policeReadiness = clamp(m.policeReadiness - CONFIG.SUSUT_SIAP, 0, 100); }   // tiada arahan PDRM / sempadan bulan lalu
    if (m.ancaman) {
      var A = ANCAMAN[m.ancaman.jenis]; m.ancaman.bulan += 1; laras(m, { tenteram: A.tenteram });
      if (on) { ev.push({ jenis: 'kabinet', mesej: A.nama + ' masih berlarutan (' + m.ancaman.bulan + ' bulan): ketenteraman awam ' + A.tenteram + '.' }); }
    } else if (on && r() < peluangAncaman(m)) {
      var j = pilihAncaman(m, p, r); m.ancaman = { jenis: j, bulan: 0 };
      ev.push({ jenis: 'kabinet', mesej: 'Ancaman keselamatan baharu: ' + ANCAMAN[j].nama + '. Lancarkan Operasi Khas di Pejabat KDN.' });
    }
    var kes = {};
    var d = { rating: 0, pop: 0, rombak: 0 };
    if (on && m.publicOrderMeter < CONFIG.TENTERAM_RENDAH) { d.rating += CONFIG.RENDAH_RATING; d.pop += CONFIG.RENDAH_POP; ev.push({ jenis: 'kabinet', mesej: 'Ketenteraman awam rendah (' + m.publicOrderMeter + '%): KPI portfolio ' + CONFIG.RENDAH_RATING + '.' }); }
    if (on && m.civilLiberties < CONFIG.BEBAS_RENDAH) { kes.reputasi = CONFIG.BEBAS_REP; d.rombak += CONFIG.BEBAS_ROMBAK; ev.push({ jenis: 'kabinet', mesej: 'Media dan NGO mengkritik sekatan kebebasan sivil: Reputasi ' + CONFIG.BEBAS_REP + '.' }); }
    simpan(m, kes);
    if (on && K && K.laras && (d.rating || d.pop || d.rombak)) { K.laras(d); }
    return { peristiwa: ev };
  }

  function ringkasan(p) {
    var m = getKDN(p), ini = idx(p), A = m.ancaman ? ANCAMAN[m.ancaman.jenis] : null, l = m.lalu || {};
    return { aktif: aktif(p), tenteram: m.publicOrderMeter, bebas: m.civilLiberties, siap: m.policeReadiness, aktivis: m.sokonganAktivis,
      arah: { tenteram: m.publicOrderMeter - (l.tenteram === undefined ? m.publicOrderMeter : l.tenteram), bebas: m.civilLiberties - (l.bebas === undefined ? m.civilLiberties : l.bebas),
        siap: m.policeReadiness - (l.siap === undefined ? m.policeReadiness : l.siap), aktivis: m.sokonganAktivis - (l.aktivis === undefined ? m.sokonganAktivis : l.aktivis) },
      dana: m.dana, danaBulan: CONFIG.DANA_BULAN, danaHad: CONFIG.DANA_HAD,
      ancaman: A ? { jenis: m.ancaman.jenis, nama: A.nama, ikon: A.ikon, tenteram: A.tenteram, bulan: m.ancaman.bulan, ops: A.ops, opsIkon: A.opsIkon, kos: A.kos, peluang: Math.round(peluangOps(m) * 100),
        boleh: m.dana >= A.kos && m.opsBulan !== ini, sebab: m.opsBulan === ini ? 'Satu Operasi Khas sebulan.' : m.dana < A.kos ? 'Peruntukan operasi tidak cukup.' : '' } : null,
      kecemasan: { dana: CONFIG.KECEMASAN.dana, rombak: CONFIG.KECEMASAN.rombak, boleh: bolehKecemasan(p, m), selang: CONFIG.KECEMASAN.selang },
      agensi: AGENSI.map(function (a) { var sebab = m.agensiBulan === ini ? 'Satu arahan agensi sebulan.' : m.dana < a.kos ? 'Peruntukan operasi tidak cukup.' : ''; return { id: a.id, ikon: a.ikon, nama: a.nama, huraian: a.huraian, kos: a.kos, kesan: a.kesan, boleh: !sebab, sebab: sebab }; }),
      agensiSudah: m.agensiBulan === ini,
      dasar: URUTAN_DASAR.map(function (d) { var T = DASAR[d]; return { kod: d, nama: T.nama, ikon: T.ikon, semasa: m.dasar[d], pilihan: T.pilihan.map(function (x) { return { id: x.id, label: x.label }; }) }; }),
      dasarBoleh: m.dasarBulan !== ini, sasaran: sasaran(m) };
  }

  return { CONFIG: CONFIG, ANCAMAN: ANCAMAN, AGENSI: AGENSI, DASAR: DASAR, setRng: function (f) { rngLalai = f || Math.random; },
    getKDN: getKDN, aktif: aktif, sasaran: sasaran, peluangOps: peluangOps, peluangAncaman: peluangAncaman,
    arahAgensi: arahAgensi, ubahDasar: ubahDasar, lancarOps: lancarOps, mohonKecemasan: mohonKecemasan, prosesBulan: prosesBulan, ringkasan: ringkasan };
});
/* js/mindef.js */
;/* ==========================================================================
   Nusa Politik — js/mindef.js   (v13.73)
   Modul Kementerian Pertahanan (MINDEF Engine), mockup dipersetujui.
     State p.mindef = { nationalSecurityScore (0-100), militaryReadiness (purata cabang), cabang { darat, laut, udara } (0-100),
                        procurementScandalRisk (0-100), sokonganJeneral (0-100), dana (RM juta), perolehan (RM bilion),
                        insiden { jenis, bulan } | null, kontrak [ { aset, laluan, siapIdx } ], kontrakBulan, arahanBulan, auditBulan,
                        latihan { darat, laut, udara } (idx bulan terakhir), perolehanTahun, lalu }
     1. Tab "Pejabat MINDEF" hanya untuk pemegang portfolio Menteri Pertahanan (js/mindef-ui.js).
     2. Insiden sempadan rawak (laut paling kerap): tegas (peluang ikut kesiapsiagaan cabang) atau diplomatik (pasti tamat, jeneral kecewa).
     3. Perolehan aset strategik: tender terbuka (lambat, tiada risiko) atau rundingan terus (cepat, jeneral gembira, risiko skandal naik).
        Risiko > 50%: skandal boleh terbongkar (KPI, Reputasi, populariti jatuh; risiko integriti SPRM naik).
     4. Arahan bulanan: latihan bersama, penyelenggaraan aset atau kebajikan anggota (satu sebulan).
   ANDAIAN: semua nilai ialah anggaran permainan; aset dan insiden ialah label simulasi, tiada negara asing dinamakan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikMINDEF = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function r1(n) { return Math.round(n * 10) / 10; }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = {
    KESELAMATAN_AWAL: 60, SIAP_AWAL: 55, RISIKO_AWAL: 20, JENERAL_AWAL: 55,
    DANA_AWAL: 120, DANA_BULAN: 50, DANA_HAD: 250, PEROLEHAN_TAHUN: 3.0, PEROLEHAN_HAD: 6.0,
    SUSUT_SIAP: 1, RISIKO_SUSUT: 2, INSIDEN_ASAS: 0.25, INSIDEN_MIN: 0.1, INSIDEN_MAKS: 0.5,
    TEGAS: { kos: 40, keselamatan: 8, jeneral: 5, pop: 3, gagalKeselamatan: -5, gagalPop: -4 },
    DIPLOMATIK: { keselamatan: -2, jeneral: -6, pop: -1 },
    ASET_SIAP: { cabang: 15, keselamatan: 6 },
    SKANDAL: { ambang: 50, rating: -10, reputasi: -5, integriti: 15, pop: -5, kembali: 30 },
    AUDIT: { kos: 20, risiko: -15, jeneral: -5 },
    RENDAH: 40, RENDAH_RATING: -4, RENDAH_POP: -2, JENERAL_RENDAH: 30, JENERAL_ROMBAK: 3
  };
  var CABANG = [
    { kod: 'darat', nama: 'Darat', ikon: '🪖', kawasan: 'sempadan darat' },
    { kod: 'laut', nama: 'Laut', ikon: '⚓', kawasan: 'perairan & ZEE' },
    { kod: 'udara', nama: 'Udara', ikon: '✈️', kawasan: 'ruang udara' }
  ];
  var INSIDEN = {
    laut: { cabang: 'laut', ikon: '🚢', nama: 'Kapal pengawal pantai asing menceroboh perairan ZEE', berat: 2, keselamatan: -4, tegas: 'Kerah TLDM & APMM' },
    udara: { cabang: 'udara', ikon: '🛩️', nama: 'Pesawat tentera asing melanggar ruang udara negara', berat: 1, keselamatan: -3, tegas: 'Pintas dengan jet TUDM' },
    darat: { cabang: 'darat', ikon: '🏕️', nama: 'Kumpulan bersenjata menyusup di sempadan darat', berat: 1, keselamatan: -4, tegas: 'Kerah Tentera Darat' }
  };
  var ASET = [
    { id: 'kapal', cabang: 'laut', ikon: '⚓', nama: 'Kapal tempur pesisir', kos: 2.0, terbuka: 6, terus: 2, jeneral: 8, risiko: 20 },
    { id: 'jet', cabang: 'udara', ikon: '✈️', nama: 'Jet pejuang ringan', kos: 3.5, terbuka: 8, terus: 3, jeneral: 10, risiko: 25 },
    { id: 'perisai', cabang: 'darat', ikon: '🪖', nama: 'Kenderaan perisai', kos: 1.2, terbuka: 4, terus: 1, jeneral: 6, risiko: 15 }
  ];
  var ARAHAN = [
    { id: 'latihan', ikon: '🏋️', nama: 'Latihan bersama', huraian: 'Latihan cabang terpilih', kos: 30, cabang: 6 },
    { id: 'selenggara', ikon: '🔧', nama: 'Penyelenggaraan aset', huraian: 'Baiki dan siagakan aset semua cabang', kos: 40, semua: 3 },
    { id: 'kebajikan', ikon: '🎖️', nama: 'Kebajikan anggota tentera', huraian: 'Rumah, elaun dan kemudahan anggota', kos: 20, jeneral: 6 }
  ];

  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function dasar() {
    return { nationalSecurityScore: CONFIG.KESELAMATAN_AWAL, militaryReadiness: CONFIG.SIAP_AWAL, cabang: { darat: CONFIG.SIAP_AWAL, laut: CONFIG.SIAP_AWAL, udara: CONFIG.SIAP_AWAL },
      procurementScandalRisk: CONFIG.RISIKO_AWAL, sokonganJeneral: CONFIG.JENERAL_AWAL, dana: CONFIG.DANA_AWAL, perolehan: CONFIG.PEROLEHAN_TAHUN,
      insiden: null, kontrak: [], kontrakBulan: 0, arahanBulan: 0, auditBulan: 0, insidenBulan: 0, latihan: { darat: 0, laut: 0, udara: 0 }, perolehanTahun: 0, lalu: null };
  }
  function purata(m) { return Math.round((m.cabang.darat + m.cabang.laut + m.cabang.udara) / 3); }
  function getMINDEF(p) {
    var b = dasar(), m = p && p.mindef && typeof p.mindef === 'object' ? p.mindef : {};
    for (var f in b) { if (m[f] === undefined) { m[f] = b[f]; } }
    m.militaryReadiness = purata(m);
    return m;
  }
  function simpan(m, kesan, log) { m.militaryReadiness = purata(m); return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: { mindef: m }, log: log }); }
  /** Pemain memegang portfolio Menteri Pertahanan (Menteri Penuh). */
  function aktif(p) {
    var K = KB(); if (!p || !K) { return false; }
    var k = K.getKabinet(p);
    if (K.pegangPortfolio) { return K.pegangPortfolio(p, /^Menteri Pertahanan$/); }   // v14.37: termasuk TPM yang merangkap portfolio
    return !!(k.hasGovernmentRole && k.roleLevel === 'MENTERI_PENUH' && /^Menteri Pertahanan$/.test(String(k.portfolioName || '')));
  }
  function laras(m, x) {
    if (x.keselamatan) { m.nationalSecurityScore = clamp(Math.round(m.nationalSecurityScore + x.keselamatan), 0, 100); }
    if (x.jeneral) { m.sokonganJeneral = clamp(Math.round(m.sokonganJeneral + x.jeneral), 0, 100); }
    if (x.risiko) { m.procurementScandalRisk = clamp(Math.round(m.procurementScandalRisk + x.risiko), 0, 100); }
    if (x.cabang) { for (var c in x.cabang) { m.cabang[c] = clamp(Math.round(m.cabang[c] + x.cabang[c]), 0, 100); } }
  }
  function cariAset(id) { return ASET.filter(function (a) { return a.id === id; })[0] || null; }
  function ralatAm(p) { return aktif(p) ? '' : 'Hanya Menteri Pertahanan.'; }

  /* ---------- Insiden sempadan ---------- */
  function peluangTegas(m) { var I = m.insiden ? INSIDEN[m.insiden.jenis] : null; return I ? clamp(m.cabang[I.cabang] / 100, 0.2, 0.9) : 0; }
  function tanganiInsiden(cara, o) {
    var p = S().loadPlayer(), m = getMINDEF(p), K = KB(), e = ralatAm(p), C = CONFIG;
    if (e) { return { ok: false, ralat: e }; }
    if (!m.insiden) { return { ok: false, ralat: 'Tiada insiden sempadan.' }; }
    if (m.insidenBulan === idx(p)) { return { ok: false, ralat: 'Satu keputusan insiden sebulan.' }; }
    var I = INSIDEN[m.insiden.jenis], pop = 0, jaya = null, mesej;
    if (cara === 'tegas') {
      if (m.dana < C.TEGAS.kos) { return { ok: false, ralat: 'Peruntukan operasi tidak cukup.' }; }
      m.dana -= C.TEGAS.kos; jaya = rng(o)() < peluangTegas(m);
      if (jaya) { laras(m, { keselamatan: C.TEGAS.keselamatan, jeneral: C.TEGAS.jeneral }); pop = C.TEGAS.pop; m.insiden = null; mesej = I.tegas + ': pencerobohan berjaya diusir. Keselamatan +' + C.TEGAS.keselamatan + ', sokongan jeneral +' + C.TEGAS.jeneral + '.'; }
      else { laras(m, { keselamatan: C.TEGAS.gagalKeselamatan }); pop = C.TEGAS.gagalPop; mesej = I.tegas + ' tidak berjaya: insiden masih berlarutan. Keselamatan ' + C.TEGAS.gagalKeselamatan + '.'; }
    } else if (cara === 'diplomatik') {
      var KL = modul('MyPolitikKLN', 'kln.js'), bonus = !!(KL && KL.bonusDiplomatik && KL.bonusDiplomatik(p));   // v13.76: kedudukan diplomatik tinggi (Wisma Putra)
      laras(m, { keselamatan: bonus ? 0 : C.DIPLOMATIK.keselamatan, jeneral: bonus ? Math.round(C.DIPLOMATIK.jeneral / 2) : C.DIPLOMATIK.jeneral }); pop = bonus ? 0 : C.DIPLOMATIK.pop; m.insiden = null;
      mesej = 'Nota bantahan dihantar dan rundingan diadakan: insiden tamat. Sokongan jeneral ' + C.DIPLOMATIK.jeneral + '.';
    } else { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    m.insidenBulan = idx(p);
    var r = simpan(m, {}, { tindakan: 'mindef_insiden', nama: I.nama + ': ' + (cara === 'tegas' ? 'tegas' : 'diplomatik'), peringkat: 'ahli' });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    if (pop && K && K.laras) { K.laras({ pop: pop }); }
    return { ok: true, jaya: jaya, mesej: mesej };
  }

  /* ---------- Perolehan aset strategik ---------- */
  function lulusKontrak(id, laluan) {
    var p = S().loadPlayer(), m = getMINDEF(p), a = cariAset(id), e = ralatAm(p), I = modul('MyPolitikIntegriti', 'integriti.js');
    if (e) { return { ok: false, ralat: e }; }
    if (!a || (laluan !== 'terbuka' && laluan !== 'terus')) { return { ok: false, ralat: 'Kontrak tidak sah.' }; }
    if (m.kontrakBulan === idx(p)) { return { ok: false, ralat: 'Satu kontrak baharu sebulan.' }; }
    if (m.kontrak.some(function (k) { return k.aset === id; })) { return { ok: false, ralat: 'Kontrak aset ini sedang berjalan.' }; }
    if (m.perolehan < a.kos) { return { ok: false, ralat: 'Peruntukan perolehan tidak cukup.' }; }
    var terus = laluan === 'terus', siap = idx(p) + (terus ? a.terus : a.terbuka);
    m.perolehan = r1(m.perolehan - a.kos); m.kontrakBulan = idx(p);
    m.kontrak.push({ aset: id, laluan: laluan, siapIdx: siap });
    if (terus) { laras(m, { jeneral: a.jeneral, risiko: a.risiko }); }
    var r = simpan(m, {}, { tindakan: 'mindef_kontrak', nama: 'Kontrak ' + a.nama + ' (' + (terus ? 'rundingan terus' : 'tender terbuka') + ')', peringkat: 'ahli' });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    if (terus && I && I.tambahRisiko) { I.tambahRisiko(Math.round(a.risiko / 2), 'perolehan ' + a.nama + ' secara rundingan terus'); }
    var b = ((siap - 1) % 12) + 1, t = Math.floor((siap - 1) / 12);
    return { ok: true, mesej: 'Kontrak ' + a.nama + ' diluluskan (' + (terus ? 'rundingan terus' : 'tender terbuka') + '). Siap bulan ' + b + '/' + t + '.' + (terus ? ' Sokongan jeneral +' + a.jeneral + ', risiko skandal +' + a.risiko + '.' : '') };
  }
  function auditPerolehan() {
    var p = S().loadPlayer(), m = getMINDEF(p), e = ralatAm(p), A = CONFIG.AUDIT;
    if (e) { return { ok: false, ralat: e }; }
    if (m.auditBulan === idx(p)) { return { ok: false, ralat: 'Satu audit sebulan.' }; }
    if (m.dana < A.kos) { return { ok: false, ralat: 'Peruntukan operasi tidak cukup.' }; }
    m.dana -= A.kos; m.auditBulan = idx(p); laras(m, { risiko: A.risiko, jeneral: A.jeneral });
    var r = simpan(m, {}, { tindakan: 'mindef_audit', nama: 'Audit dalaman perolehan', peringkat: 'ahli' });
    return r && r.ok ? { ok: true, mesej: 'Audit dalaman perolehan diarahkan. Risiko skandal ' + A.risiko + ', sokongan jeneral ' + A.jeneral + '.' } : { ok: false, ralat: r && r.ralat };
  }

  /* ---------- Arahan bulanan ---------- */
  function arahan(id, cabang) {
    var p = S().loadPlayer(), m = getMINDEF(p), a = ARAHAN.filter(function (x) { return x.id === id; })[0], e = ralatAm(p), ini = idx(p);
    if (e) { return { ok: false, ralat: e }; }
    if (!a) { return { ok: false, ralat: 'Arahan tidak sah.' }; }
    if (m.arahanBulan === ini) { return { ok: false, ralat: 'Satu arahan sebulan.' }; }
    if (id === 'latihan' && !m.cabang.hasOwnProperty(cabang)) { return { ok: false, ralat: 'Pilih cabang.' }; }
    if (m.dana < a.kos) { return { ok: false, ralat: 'Peruntukan operasi tidak cukup.' }; }
    m.dana -= a.kos; m.arahanBulan = ini;
    if (id === 'latihan') { var x = {}; x[cabang] = a.cabang; laras(m, { cabang: x }); m.latihan[cabang] = ini; }
    else if (id === 'selenggara') { laras(m, { cabang: { darat: a.semua, laut: a.semua, udara: a.semua } }); m.latihan = { darat: ini, laut: ini, udara: ini }; }
    else { laras(m, { jeneral: a.jeneral }); }
    var r = simpan(m, {}, { tindakan: 'mindef_arahan', nama: a.nama + (cabang && id === 'latihan' ? ' (' + cabang + ')' : ''), peringkat: 'ahli' });
    return r && r.ok ? { ok: true, mesej: 'Arahan dikeluarkan: ' + a.nama + '.' } : { ok: false, ralat: r && r.ralat };
  }

  /* ---------- Bulanan (calendar.js) ---------- */
  function peluangInsiden(m) { return clamp(CONFIG.INSIDEN_ASAS + (60 - purata(m)) / 200, CONFIG.INSIDEN_MIN, CONFIG.INSIDEN_MAKS); }
  function pilihInsiden(m, r) {
    var berat = {}, jumlah = 0, k;
    for (k in INSIDEN) { berat[k] = INSIDEN[k].berat * (m.cabang[INSIDEN[k].cabang] < 45 ? 2 : 1); jumlah += berat[k]; }
    var x = r() * jumlah; for (k in berat) { x -= berat[k]; if (x < 0) { return k; } }
    return 'laut';
  }
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = [];
    if (!p || p.tamat || (!p.mindef && !aktif(p))) { return { peristiwa: ev }; }
    var m = getMINDEF(p), K = KB(), on = aktif(p), r = rng(o), ini = idx(p), dahulu = ini - 1, C = CONFIG, kes = {};
    m.lalu = { keselamatan: m.nationalSecurityScore, siap: purata(m), risiko: m.procurementScandalRisk, jeneral: m.sokonganJeneral };
    m.dana = Math.min(C.DANA_HAD, m.dana + C.DANA_BULAN);
    var tahun = parseInt(p.tahun, 10) || 0;
    if (m.perolehanTahun !== tahun && parseInt(p.bulan, 10) === 1) { m.perolehan = Math.min(C.PEROLEHAN_HAD, r1(m.perolehan + C.PEROLEHAN_TAHUN)); m.perolehanTahun = tahun; }
    CABANG.forEach(function (c) { if (m.latihan[c.kod] !== dahulu) { m.cabang[c.kod] = clamp(m.cabang[c.kod] - C.SUSUT_SIAP, 0, 100); } });
    m.kontrak = m.kontrak.filter(function (k) {                                       // aset siap
      if (k.siapIdx > ini) { return true; }
      var a = cariAset(k.aset); if (!a) { return false; }
      var x = {}; x[a.cabang] = C.ASET_SIAP.cabang; laras(m, { cabang: x, keselamatan: C.ASET_SIAP.keselamatan });
      if (on) { ev.push({ jenis: 'kabinet', mesej: a.nama + ' diserahkan kepada angkatan tentera: kesiapsiagaan ' + CABANG.filter(function (c) { return c.kod === a.cabang; })[0].nama + ' +' + C.ASET_SIAP.cabang + ', keselamatan +' + C.ASET_SIAP.keselamatan + '.' }); }
      return false;
    });
    var sasaran = clamp(Math.round(purata(m) * 0.7 + 22), 0, 100);
    m.nationalSecurityScore = Math.round(m.nationalSecurityScore + (sasaran - m.nationalSecurityScore) * 0.2);
    m.procurementScandalRisk = clamp(m.procurementScandalRisk - C.RISIKO_SUSUT, 0, 100);
    if (m.insiden) {
      var I = INSIDEN[m.insiden.jenis]; m.insiden.bulan += 1; laras(m, { keselamatan: I.keselamatan });
      if (on) { ev.push({ jenis: 'kabinet', mesej: I.nama + ' masih belum diputuskan (' + m.insiden.bulan + ' bulan): keselamatan ' + I.keselamatan + '.' }); }
    } else if (on && r() < peluangInsiden(m)) {
      var j = pilihInsiden(m, r); m.insiden = { jenis: j, bulan: 0 };
      ev.push({ jenis: 'kabinet', mesej: 'Insiden sempadan: ' + INSIDEN[j].nama + '. Buat keputusan di Pejabat MINDEF.' });
    }
    var d = { rating: 0, pop: 0, rombak: 0 }, skandal = false;
    if (on && m.procurementScandalRisk > C.SKANDAL.ambang && r() < (m.procurementScandalRisk - C.SKANDAL.ambang) / 100) {
      skandal = true; m.procurementScandalRisk = C.SKANDAL.kembali; d.rating += C.SKANDAL.rating; d.pop += C.SKANDAL.pop; kes.reputasi = C.SKANDAL.reputasi;
      ev.push({ jenis: 'kabinet', mesej: 'Skandal perolehan pertahanan terbongkar: KPI ' + C.SKANDAL.rating + ', Reputasi ' + C.SKANDAL.reputasi + ', SPRM menyiasat.' });
    }
    if (on && m.nationalSecurityScore < C.RENDAH) { d.rating += C.RENDAH_RATING; d.pop += C.RENDAH_POP; ev.push({ jenis: 'kabinet', mesej: 'Skor keselamatan negara rendah (' + m.nationalSecurityScore + '): KPI portfolio ' + C.RENDAH_RATING + '.' }); }
    if (on && m.sokonganJeneral < C.JENERAL_RENDAH) { d.rombak += C.JENERAL_ROMBAK; ev.push({ jenis: 'kabinet', mesej: 'Jeneral tentera mengadu kepada Perdana Menteri (risiko rombakan +' + C.JENERAL_ROMBAK + ').' }); }
    simpan(m, kes);
    if (skandal) { var IG = modul('MyPolitikIntegriti', 'integriti.js'); if (IG && IG.tambahRisiko) { IG.tambahRisiko(C.SKANDAL.integriti, 'skandal perolehan pertahanan'); } }
    if (on && K && K.laras && (d.rating || d.pop || d.rombak)) { K.laras(d); }
    return { peristiwa: ev };
  }

  function ringkasan(p) {
    var m = getMINDEF(p), ini = idx(p), I = m.insiden ? INSIDEN[m.insiden.jenis] : null, l = m.lalu || {}, C = CONFIG;
    function arah(nilai, lama) { return lama === undefined ? 0 : nilai - lama; }
    return { aktif: aktif(p), keselamatan: m.nationalSecurityScore, siap: purata(m), risiko: m.procurementScandalRisk, jeneral: m.sokonganJeneral,
      arah: { keselamatan: arah(m.nationalSecurityScore, l.keselamatan), siap: arah(purata(m), l.siap), risiko: arah(m.procurementScandalRisk, l.risiko), jeneral: arah(m.sokonganJeneral, l.jeneral) },
      dana: m.dana, danaBulan: C.DANA_BULAN, perolehan: m.perolehan, perolehanTahun: C.PEROLEHAN_TAHUN,
      cabang: CABANG.map(function (c) { return { kod: c.kod, nama: c.nama, ikon: c.ikon, kawasan: c.kawasan, siap: m.cabang[c.kod], ceroboh: !!(I && I.cabang === c.kod) }; }),
      insiden: I ? { jenis: m.insiden.jenis, nama: I.nama, ikon: I.ikon, keselamatan: I.keselamatan, bulan: m.insiden.bulan, tegas: I.tegas, cabang: I.cabang, peluang: Math.round(peluangTegas(m) * 100),
        kos: C.TEGAS.kos, sudah: m.insidenBulan === ini, bolehTegas: m.insidenBulan !== ini && m.dana >= C.TEGAS.kos } : null,
      aset: ASET.map(function (a) {
        var jalan = m.kontrak.some(function (k) { return k.aset === a.id; }), sebab = m.kontrakBulan === ini ? 'Satu kontrak baharu sebulan.' : jalan ? 'Kontrak aset ini sedang berjalan.' : m.perolehan < a.kos ? 'Peruntukan perolehan tidak cukup.' : '';
        return { id: a.id, ikon: a.ikon, nama: a.nama, cabang: a.cabang, kos: a.kos, terbuka: a.terbuka, terus: a.terus, jeneral: a.jeneral, risiko: a.risiko, boleh: !sebab, sebab: sebab };
      }),
      kontrak: m.kontrak.map(function (k) { var a = cariAset(k.aset); return { nama: a ? a.nama : k.aset, laluan: k.laluan, bulan: ((k.siapIdx - 1) % 12) + 1, tahun: Math.floor((k.siapIdx - 1) / 12) }; }),
      audit: { kos: C.AUDIT.kos, risiko: C.AUDIT.risiko, jeneral: C.AUDIT.jeneral, boleh: m.auditBulan !== ini && m.dana >= C.AUDIT.kos },
      arahan: ARAHAN.map(function (a) { var sebab = m.arahanBulan === ini ? 'Satu arahan sebulan.' : m.dana < a.kos ? 'Peruntukan operasi tidak cukup.' : ''; return { id: a.id, ikon: a.ikon, nama: a.nama, huraian: a.huraian, kos: a.kos, cabang: a.cabang || 0, semua: a.semua || 0, jeneral: a.jeneral || 0, boleh: !sebab, sebab: sebab }; }),
      arahanSudah: m.arahanBulan === ini, skandalAmbang: C.SKANDAL.ambang };
  }

  return { CONFIG: CONFIG, CABANG: CABANG, INSIDEN: INSIDEN, ASET: ASET, ARAHAN: ARAHAN, setRng: function (f) { rngLalai = f || Math.random; },
    getMINDEF: getMINDEF, aktif: aktif, peluangTegas: peluangTegas, peluangInsiden: peluangInsiden,
    tanganiInsiden: tanganiInsiden, lulusKontrak: lulusKontrak, auditPerolehan: auditPerolehan, arahan: arahan, prosesBulan: prosesBulan, ringkasan: ringkasan };
});
/* js/kkdw.js */
;/* ==========================================================================
   Nusa Politik — js/kkdw.js   (v13.74)
   Modul Kementerian Kemajuan Desa dan Wilayah (KKDW), mockup dipersetujui (pilihan 1: ikut struktur sebenar).
     State p.kkdw = { ruralSupportScore (0-100), ruralHousingSatisfaction (0-100, PPRS), infrastructureFund (RM juta),
                      fokus ('infra'|'seimbang'|'pprs'), fokusBulan, lulusBulan, lulusBil, projek [ { jenis, siapIdx, lewat } ],
                      aduan { jenis, bulan } | null, aduanBulan, baikPulihIdx, lalu }
     1. Tab "Pejabat KKDW" untuk Menteri Kemajuan Desa dan Wilayah (dan "Menteri Pembangunan Luar Bandar" dalam senarai sandaran).
     2. Fokus agihan bulanan: infrastruktur (sokongan luar bandar naik, perumahan turun, projek infra 20% lebih murah) atau PPRS (sebaliknya).
     3. Luluskan projek (2 kelulusan sebulan): jalan kampung, air bersih, dewan komuniti, PPRS bina rumah baharu (risiko kontraktor lewat),
        PPRS baik pulih rumah. Kesan diberi bila projek siap.
     4. Aduan rakyat rawak: baiki segera, senarai hitam kontraktor atau abaikan.
     5. Bulanan: skor -> populariti nasional; skor < 30 -> KPI jatuh; dana melebihi had tersadai -> KPI jatuh.
   Nota: PPR bandar di bawah KPKT (bukan modul ini). PPRS = Program Perumahan Rakyat Sejahtera (pengganti PPRT sejak 1 Okt 2024).
   ANDAIAN: semua nilai ialah anggaran permainan; nama projek ialah label simulasi.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKKDW = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = {
    LUAR_AWAL: 50, RUMAH_AWAL: 45, DANA_AWAL: 120, DANA_BULAN: 60, DANA_HAD: 300, TERSADAI_RATING: -2,
    LULUS_SEBULAN: 2, DISKAUN_FOKUS: 0.2, FOKUS_ALIR: 2,
    LEWAT_PELUANG: 0.15, LEWAT_BULAN: 2, LEWAT_RUMAH: -3,
    ADUAN_ASAS: 0.2, ADUAN_MAKS: 0.5, ADUAN_RUMAH_LAMA: 12,
    RENDAH: 30, RENDAH_RATING: -3
  };
  var PROJEK = [
    { id: 'jalan', ikon: '🛣️', nama: 'Jalan kampung', jenis: 'infra', kos: 30, bulan: 2, kesan: { luar: 6, akar: 2 } },
    { id: 'air', ikon: '🚰', nama: 'Bekalan air bersih', jenis: 'infra', kos: 25, bulan: 2, kesan: { luar: 5, akar: 2 } },
    { id: 'dewan', ikon: '🏛️', nama: 'Dewan komuniti', jenis: 'infra', kos: 15, bulan: 1, kesan: { luar: 3, ip: 8 } },
    { id: 'pprs_bina', ikon: '🏠', nama: 'PPRS: bina rumah baharu', jenis: 'pprs', kos: 40, bulan: 4, kesan: { rumah: 10, luar: 3 }, lewat: true },
    { id: 'pprs_baiki', ikon: '🔨', nama: 'PPRS: baik pulih rumah', jenis: 'pprs', kos: 15, bulan: 1, kesan: { rumah: 4 } }
  ];
  var FOKUS = [
    { id: 'infra', label: 'Infrastruktur', luar: 2, rumah: -2 },
    { id: 'seimbang', label: 'Agihan seimbang', luar: 0, rumah: 0 },
    { id: 'pprs', label: 'Perumahan PPRS', luar: -2, rumah: 2 }
  ];
  var ADUAN = {
    bocor: { nama: 'Rumah PPRS baharu bocor setiap kali hujan', ikon: '🏚️', sasaran: 'rumah' },
    lubang: { nama: 'Jalan kampung baharu sudah berlubang', ikon: '🕳️', sasaran: 'luar' },
    air: { nama: 'Bekalan air kampung terputus seminggu', ikon: '🚱', sasaran: 'luar' }
  };
  var JAWAB = {
    baiki: { label: 'Baiki segera', ikon: '🔧', kos: 12, skor: 4 },
    hitam: { label: 'Senarai hitam kontraktor', ikon: '📝', kos: 0, rating: 3, saman: 0.3, samanRating: -5 },
    abai: { label: 'Abaikan', ikon: '🙈', kos: 0, skor: -5, pop: -2 }
  };
  var ADUAN_BULANAN = -3;

  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function dasar() {
    return { ruralSupportScore: CONFIG.LUAR_AWAL, ruralHousingSatisfaction: CONFIG.RUMAH_AWAL, infrastructureFund: CONFIG.DANA_AWAL,
      fokus: 'seimbang', fokusBulan: 0, lulusBulan: 0, lulusBil: 0, projek: [], aduan: null, aduanBulan: 0, baikPulihIdx: 0, lalu: null };
  }
  function getKKDW(p) {
    var b = dasar(), m = p && p.kkdw && typeof p.kkdw === 'object' ? p.kkdw : {};
    for (var f in b) { if (m[f] === undefined) { m[f] = b[f]; } }
    return m;
  }
  function simpan(m, kesan, log) { return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: { kkdw: m }, log: log }); }
  /** Pemain memegang portfolio Menteri Kemajuan Desa dan Wilayah (atau Menteri Pembangunan Luar Bandar, senarai sandaran). */
  function aktif(p) {
    var K = KB(); if (!p || !K) { return false; }
    var k = K.getKabinet(p);
    if (K.pegangPortfolio) { return K.pegangPortfolio(p, /^Menteri (Kemajuan Desa dan Wilayah|Pembangunan Luar Bandar)$/); }   // v14.37: termasuk TPM yang merangkap portfolio
    return !!(k.hasGovernmentRole && k.roleLevel === 'MENTERI_PENUH' && /^Menteri (Kemajuan Desa dan Wilayah|Pembangunan Luar Bandar)$/.test(String(k.portfolioName || '')));
  }
  function cari(id) { return PROJEK.filter(function (x) { return x.id === id; })[0] || null; }
  function fokus(m) { return FOKUS.filter(function (x) { return x.id === m.fokus; })[0] || FOKUS[1]; }
  function kos(m, d) { return Math.round(d.kos * (fokus(m).id === d.jenis ? 1 - CONFIG.DISKAUN_FOKUS : 1)); }
  function laras(m, x) {
    if (x.luar) { m.ruralSupportScore = clamp(Math.round(m.ruralSupportScore + x.luar), 0, 100); }
    if (x.rumah) { m.ruralHousingSatisfaction = clamp(Math.round(m.ruralHousingSatisfaction + x.rumah), 0, 100); }
  }
  function ralatAm(p) { return aktif(p) ? '' : 'Hanya Menteri Kemajuan Desa dan Wilayah.'; }

  function tukarFokus(id) {
    var p = S().loadPlayer(), m = getKKDW(p), e = ralatAm(p);
    if (e) { return { ok: false, ralat: e }; }
    var f = FOKUS.filter(function (x) { return x.id === id; })[0];
    if (!f) { return { ok: false, ralat: 'Fokus tidak sah.' }; }
    if (m.fokus === id) { return { ok: false, ralat: 'Fokus itu sedang berkuat kuasa.' }; }
    if (m.fokusBulan === idx(p)) { return { ok: false, ralat: 'Satu perubahan fokus sebulan.' }; }
    m.fokus = id; m.fokusBulan = idx(p);
    var r = simpan(m, {}, { tindakan: 'kkdw_fokus', nama: 'Fokus agihan: ' + f.label, peringkat: 'ahli' });
    return r && r.ok ? { ok: true, mesej: 'Fokus agihan ditukar kepada ' + f.label + '.' } : { ok: false, ralat: r && r.ralat };
  }
  function lulusProjek(id) {
    var p = S().loadPlayer(), m = getKKDW(p), e = ralatAm(p), d = cari(id), ini = idx(p);
    if (e) { return { ok: false, ralat: e }; }
    if (!d) { return { ok: false, ralat: 'Projek tidak sah.' }; }
    if (m.lulusBulan !== ini) { m.lulusBulan = ini; m.lulusBil = 0; }
    if (m.lulusBil >= CONFIG.LULUS_SEBULAN) { return { ok: false, ralat: 'Had ' + CONFIG.LULUS_SEBULAN + ' kelulusan projek sebulan.' }; }
    var k = kos(m, d);
    if (m.infrastructureFund < k) { return { ok: false, ralat: 'Dana infrastruktur tidak cukup.' }; }
    m.infrastructureFund -= k; m.lulusBil += 1;
    m.projek.push({ jenis: id, siapIdx: ini + d.bulan, lewat: false });
    if (id === 'pprs_baiki') { m.baikPulihIdx = ini; }
    var r = simpan(m, {}, { tindakan: 'kkdw_projek', nama: 'Projek diluluskan: ' + d.nama, peringkat: 'ahli' });
    var s = ini + d.bulan, b = ((s - 1) % 12) + 1, t = Math.floor((s - 1) / 12);
    return r && r.ok ? { ok: true, mesej: 'Projek diluluskan: ' + d.nama + ' (RM ' + k + ' juta). Siap bulan ' + b + '/' + t + '.' } : { ok: false, ralat: r && r.ralat };
  }
  function jawabAduan(id, o) {
    var p = S().loadPlayer(), m = getKKDW(p), e = ralatAm(p), j = JAWAB[id], K = KB();
    if (e) { return { ok: false, ralat: e }; }
    if (!m.aduan) { return { ok: false, ralat: 'Tiada aduan rakyat.' }; }
    if (!j) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (m.infrastructureFund < j.kos) { return { ok: false, ralat: 'Dana infrastruktur tidak cukup.' }; }
    var A = ADUAN[m.aduan.jenis], x = {}, d = { rating: 0, pop: 0 }, mesej;
    m.infrastructureFund -= j.kos;
    if (id === 'baiki') { x[A.sasaran] = j.skor; mesej = 'Aduan diselesaikan: kerja baik pulih segera dijalankan.'; }
    else if (id === 'hitam') {
      d.rating += j.rating; mesej = 'Kontraktor disenarai hitam.';
      if (rng(o)() < j.saman) { d.rating += j.samanRating; mesej += ' Kontraktor menyaman kementerian (KPI ' + j.samanRating + ').'; }
    } else { x[A.sasaran] = j.skor; d.pop += j.pop; mesej = 'Aduan diabaikan: rakyat kecewa.'; }
    laras(m, x); m.aduan = null; m.aduanBulan = idx(p);
    var r = simpan(m, {}, { tindakan: 'kkdw_aduan', nama: A.nama + ': ' + j.label, peringkat: 'ahli' });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    if (K && K.laras && (d.rating || d.pop)) { K.laras(d); }
    return { ok: true, mesej: mesej };
  }

  /* ---------- Bulanan (calendar.js) ---------- */
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = [];
    if (!p || p.tamat || (!p.kkdw && !aktif(p))) { return { peristiwa: ev }; }
    var m = getKKDW(p), K = KB(), on = aktif(p), r = rng(o), ini = idx(p), C = CONFIG, kes = {}, d = { rating: 0, pop: 0 };
    m.lalu = { luar: m.ruralSupportScore, rumah: m.ruralHousingSatisfaction };
    if (m.infrastructureFund + C.DANA_BULAN > C.DANA_HAD) {
      if (on) { d.rating += C.TERSADAI_RATING; ev.push({ jenis: 'kabinet', mesej: 'Dana infrastruktur rakyat tersadai tanpa digunakan (KPI ' + C.TERSADAI_RATING + ').' }); }
    }
    m.infrastructureFund = Math.min(C.DANA_HAD, m.infrastructureFund + C.DANA_BULAN);
    var f = fokus(m); laras(m, { luar: f.luar, rumah: f.rumah });
    var lewatAda = false;
    m.projek = m.projek.filter(function (pr) {
      var D = cari(pr.jenis); if (!D) { return false; }
      if (pr.siapIdx > ini) {
        if (D.lewat && !pr.lewat && r() < C.LEWAT_PELUANG) { pr.lewat = true; pr.siapIdx += C.LEWAT_BULAN; laras(m, { rumah: C.LEWAT_RUMAH }); if (on) { ev.push({ jenis: 'kabinet', mesej: D.nama + ': kontraktor lewat ' + C.LEWAT_BULAN + ' bulan (kepuasan perumahan ' + C.LEWAT_RUMAH + ').' }); } }
        if (pr.lewat) { lewatAda = true; }
        return true;
      }
      laras(m, D.kesan);
      if (D.kesan.akar) { kes.kesetiaan = { akarUmbi: ((kes.kesetiaan && kes.kesetiaan.akarUmbi) || 0) + D.kesan.akar }; }
      if (D.kesan.ip) { kes.ip = (kes.ip || 0) + D.kesan.ip; }
      if (on) { ev.push({ jenis: 'kabinet', mesej: 'Projek siap: ' + D.nama + '.' }); }
      return false;
    });
    if (m.aduan) {
      var A = ADUAN[m.aduan.jenis], x = {}; m.aduan.bulan += 1; x[A.sasaran] = ADUAN_BULANAN; laras(m, x);
      if (on) { ev.push({ jenis: 'kabinet', mesej: 'Aduan rakyat belum dijawab: ' + A.nama + '.' }); }
    } else if (on) {
      var lama = ini - m.baikPulihIdx > C.ADUAN_RUMAH_LAMA, pel = clamp(C.ADUAN_ASAS + (lewatAda ? 0.1 : 0) + (lama ? 0.1 : 0), 0, C.ADUAN_MAKS);
      if (r() < pel) {
        var jenis = lama || lewatAda ? (r() < 0.6 ? 'bocor' : (r() < 0.5 ? 'lubang' : 'air')) : ['bocor', 'lubang', 'air'][Math.floor(r() * 3)];
        m.aduan = { jenis: jenis, bulan: 0 }; ev.push({ jenis: 'kabinet', mesej: 'Aduan rakyat baharu: ' + ADUAN[jenis].nama + '. Jawab di Pejabat KKDW.' });
      }
    }
    if (on) {
      d.pop += clamp(Math.round((m.ruralSupportScore + m.ruralHousingSatisfaction - 100) / 20), -3, 3);
      if (m.ruralSupportScore < C.RENDAH || m.ruralHousingSatisfaction < C.RENDAH) { d.rating += C.RENDAH_RATING; ev.push({ jenis: 'kabinet', mesej: 'Sokongan luar bandar atau kepuasan perumahan rendah: KPI portfolio ' + C.RENDAH_RATING + '.' }); }
    }
    simpan(m, kes);
    if (on && K && K.laras && (d.rating || d.pop)) { K.laras(d); }
    return { peristiwa: ev };
  }

  function ringkasan(p) {
    var m = getKKDW(p), ini = idx(p), l = m.lalu || {}, bil = m.lulusBulan === ini ? m.lulusBil : 0, A = m.aduan ? ADUAN[m.aduan.jenis] : null;
    return { aktif: aktif(p), luar: m.ruralSupportScore, rumah: m.ruralHousingSatisfaction, dana: m.infrastructureFund, danaBulan: CONFIG.DANA_BULAN, danaHad: CONFIG.DANA_HAD,
      arah: { luar: l.luar === undefined ? 0 : m.ruralSupportScore - l.luar, rumah: l.rumah === undefined ? 0 : m.ruralHousingSatisfaction - l.rumah },
      fokus: m.fokus, fokusBoleh: m.fokusBulan !== ini, fokusPilihan: FOKUS.map(function (f) { return { id: f.id, label: f.label }; }),
      lulusBaki: CONFIG.LULUS_SEBULAN - bil,
      projek: PROJEK.map(function (d) { var k = kos(m, d), sebab = bil >= CONFIG.LULUS_SEBULAN ? 'Had ' + CONFIG.LULUS_SEBULAN + ' kelulusan projek sebulan.' : m.infrastructureFund < k ? 'Dana infrastruktur tidak cukup.' : ''; return { id: d.id, ikon: d.ikon, nama: d.nama, jenis: d.jenis, kos: k, kosAsal: d.kos, bulan: d.bulan, kesan: d.kesan, lewat: !!d.lewat, boleh: !sebab, sebab: sebab }; }),
      binaan: m.projek.map(function (pr) { var D = cari(pr.jenis); return { nama: D ? D.nama : pr.jenis, bulan: ((pr.siapIdx - 1) % 12) + 1, tahun: Math.floor((pr.siapIdx - 1) / 12), lewat: pr.lewat }; }),
      aduan: A ? { nama: A.nama, ikon: A.ikon, sasaran: A.sasaran, bulan: m.aduan.bulan, pilihan: Object.keys(JAWAB).map(function (k) { var j = JAWAB[k]; return { id: k, label: j.label, ikon: j.ikon, kos: j.kos, boleh: m.infrastructureFund >= j.kos }; }) } : null };
  }

  return { CONFIG: CONFIG, PROJEK: PROJEK, FOKUS: FOKUS, ADUAN: ADUAN, JAWAB: JAWAB, setRng: function (f) { rngLalai = f || Math.random; },
    getKKDW: getKKDW, aktif: aktif, kos: kos, tukarFokus: tukarFokus, lulusProjek: lulusProjek, jawabAduan: jawabAduan, prosesBulan: prosesBulan, ringkasan: ringkasan };
});
/* js/pm.js */
;/* ==========================================================================
   Nusa Politik — js/pm.js   (v13.75)
   Modul Pejabat Perdana Menteri, mockup dipersetujui. Menyambung sistem sedia ada:
     - jawatan PM (kabinet.js roleLevel 'PERDANA_MENTERI'), Jemaah Menteri dan rombakan (jemaah.js),
     - kerusi kerajaan dan Usul Undi Tidak Percaya (dewan.js, ambang 112).
   State p.pm = { cabinetStability (0-100), nationalCrisisLevel (0-100), blok { rakan|borneo: { kepuasan, tarik } }, goyah,
                  tuntutan { blok, jenis, bulan } | null, agihIdx, dasarTahun, tegasBulan, daruratHingga, daruratPenggal, jemaahRujuk, lalu }
   Dikira: isPrimeMinister, parliamentaryMajority = kerusi kerajaan − blok yang menarik sokongan − MP goyah.
   Bulanan: krisis nasional bergerak ke sasaran (KDN/MOF jika ada) + acara rawak; blok tidak puas hati menuntut; kepuasan < 25 = tarik
   sokongan (pulih >= 45); kestabilan < 30 = MP goyah +3; krisis >= 60 = populariti dan kestabilan jatuh.
   dewan.js: majoriti < 112 mencetuskan Usul Undi Tidak Percaya; darurat menyekat usul 6 bulan.
   ANDAIAN: semua nilai ialah anggaran permainan; pecahan rakan 60% Semenanjung / 40% Sabah & Sarawak (data kerusi hanya ada jumlah rakan).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPM = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function DW() { return modul('MyPolitikDewan', 'dewan.js'); }
  function JM() { return modul('MyPolitikJemaah', 'jemaah.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = {
    AMBANG: 112, JUMLAH: 222, STABIL_AWAL: 60, KRISIS_AWAL: 25, BLOK_AWAL: 55, PECAH_RAKAN: 0.6,
    TARIK: 25, PULIH: 45, BLOK_SUSUT: 1, TUNTUTAN_PELUANG: 0.3, TUNTUTAN_MAKS_PUAS: 60, TUNTUTAN_ABAI: -5,
    STABIL_RENDAH: 30, GOYAH_TAMBAH: 3, KRISIS_TINGGI: 60, KRISIS_POP: -2, KRISIS_STABIL: -2, ACARA_PELUANG: 0.15, ACARA_KRISIS: 15,
    JAWAB: { terima: { blok: 20, stabil: -5, rizab: 1.0 }, runding: { ap: 1, peluang: 0.55, jaya: 10, gagal: -5 }, tolak: { blok: -15, stabil: 3 } },
    AGIH: { blok: 15, stabil: -6, selang: 3 },
    TEGAS: { krisis: -15, pop: -3, bebas: -8 },
    RANGKAP: { elaun: 2000, stress: 2 },                                                // v14.59: PM merangkap Menteri Kewangan (sama seperti rangkap TPM)
    DARURAT: { minKrisis: 60, krisis: -35, bulan: 6, pop: -8, reputasi: -5, bebas: -20, stabil: -10 },
    TP_JEDA_MAJORITI: 3, MANDAT: 12
  };
  var BLOK = [
    { kod: 'rakan', nama: 'Rakan gabungan (Semenanjung)' },
    { kod: 'borneo', nama: 'Blok Sabah & Sarawak' }
  ];
  var TUNTUTAN = {
    jawatan: 'mahu 2 jawatan menteri penuh tambahan',
    peruntukan: 'mahu peruntukan pembangunan RM 1 bilion untuk kawasan mereka'
  };
  var DASAR = [
    { id: 'rmk', ikon: '📘', nama: 'Rancangan Malaysia', huraian: 'Pelan pembangunan lima tahun', kesan: { pop: 5, krisis: -5 } },
    { id: 'gaji', ikon: '💵', nama: 'Gaji minimum baharu', huraian: 'Naikkan gaji minimum nasional', kesan: { pop: 6, rakan: -5 } },
    { id: 'reformasi', ikon: '⚖️', nama: 'Reformasi institusi', huraian: 'Pisah kuasa dan perkukuh badan pengawas', kesan: { stabil: -5, reputasi: 5 } },
    { id: 'mega', ikon: '🚄', nama: 'Projek infrastruktur mega', huraian: 'Rel laju dan lebuh raya baharu', kesan: { pop: 4, ip: 40, rizab: 3.0 } }
  ];
  var ACARA = ['Harga minyak dunia melonjak', 'Bantahan jalanan besar-besaran di ibu kota', 'Banjir besar melanda beberapa negeri', 'Nilai ringgit jatuh mendadak'];

  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function kab(p) { var K = KB(); return K ? K.getKabinet(p) : (p.kabinet || {}); }
  function isPrimeMinister(p) { var k = p ? kab(p) : null; return !!(k && k.hasGovernmentRole && k.roleLevel === 'PERDANA_MENTERI'); }
  function penggal(p) { var sj = (kab(p).sejarah || []).filter(function (x) { return x && x.hasil === 'dilantik'; }), x = sj[sj.length - 1]; return x ? x.tahun + '-' + x.bulan : ''; }
  function dasar() {
    return { cabinetStability: CONFIG.STABIL_AWAL, nationalCrisisLevel: CONFIG.KRISIS_AWAL, blok: { rakan: { kepuasan: CONFIG.BLOK_AWAL, tarik: false }, borneo: { kepuasan: CONFIG.BLOK_AWAL, tarik: false } },
      goyah: 0, tuntutan: null, rangkapTahun: 0, agihIdx: -99, dasarTahun: 0, tegasBulan: 0, daruratHingga: 0, daruratPenggal: '', jemaahRujuk: '', lalu: null };
  }
  function b0() { return dasar(); }
  function getPM(p) {
    var b = dasar(), m = p && p.pm && typeof p.pm === 'object' ? p.pm : {};
    for (var f in b) { if (m[f] === undefined) { m[f] = b[f]; } }
    BLOK.forEach(function (x) { if (!m.blok[x.kod]) { m.blok[x.kod] = { kepuasan: CONFIG.BLOK_AWAL, tarik: false }; } });
    /* v17.00 (baris 369, 370): kerajaan baharu bermula semula. Dahulu blok yang menarik sokongan kekal 'tarik' selepas PRU, jadi PRU berulang. */
    var kn = p && p.kerusiNasional, kM = kn && isPrimeMinister(p) ? kn.tahun + '-' + kn.bulan + '|' + penggal(p) : ''; if (kM && m.mandat !== kM) { var PRm = modul('MyPolitikPRU', 'pru.js'), lamaT = BLOK.some(function (x) { return m.blok[x.kod].tarik; }); if (m.mandat || (lamaT && PRm && PRm.bulanMandat(p) < CONFIG.MANDAT)) { m.blok = b0().blok; m.goyah = 0; m.tuntutan = null; } m.mandat = kM; }
    var j = p && p.jemaah;                                                          // Jemaah baharu / selepas rombakan: kestabilan ikut Kesetiaan
    if (j && j.umum && typeof j.kesetiaan === 'number') { var kunci = (j.kunci || '') + '|' + (j.tahunRombak || 0); if (m.jemaahRujuk !== kunci) { m.jemaahRujuk = kunci; m.cabinetStability = clamp(Math.round(j.kesetiaan), 0, 100); } }
    return m;
  }
  function simpan(m, kesan, log, patch) { var pt = { pm: m }; if (patch) { for (var f in patch) { pt[f] = patch[f]; } } return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: pt, log: log }); }
  /** Kerusi blok: parti sendiri = kerajaan − rakan; rakan dipecah 60/40 (ANDAIAN). */
  function kerusiBlok(p) {
    var D = DW(), k = D && D.kerusi ? D.kerusi(p) : null; if (!k) { return null; }
    var rakan = Math.max(0, Number(k.rakan) || 0), rs = Math.round(rakan * CONFIG.PECAH_RAKAN);
    return { kerajaan: k.BN, sendiri: Math.max(0, k.BN - rakan), rakan: rs, borneo: rakan - rs, jumlah: k.jumlah || CONFIG.JUMLAH };
  }
  function majoriti(p) {
    var kb = kerusiBlok(p); if (!kb) { return null; }
    var m = getPM(p), n = kb.kerajaan;
    BLOK.forEach(function (x) { if (m.blok[x.kod].tarik) { n -= kb[x.kod]; } });
    return Math.max(0, n - m.goyah);
  }
  function majoritiKurang(p) { if (!isPrimeMinister(p) || !p.pm) { return false; } var n = majoriti(p); return n !== null && n < CONFIG.AMBANG; }
  function daruratAktif(p) { return !!(p && p.pm && Number(p.pm.daruratHingga) > idx(p)); }
  function ralatAm(p) { return isPrimeMinister(p) ? '' : 'Hanya Perdana Menteri.'; }
  function blokNama(kod) { var b = BLOK.filter(function (x) { return x.kod === kod; })[0]; return b ? b.nama : kod; }
  function rizab(p, patch, jumlah) { if (!p.mof && isPrimeMinister(p)) { p.mof = modul('MyPolitikMOF', 'mof.js').getMOF({}); } if (p.mof && typeof p.mof === 'object') { var mf = p.mof; mf.nationalTreasury = Math.round(((Number(mf.nationalTreasury) || 0) - jumlah) * 10) / 10; patch.mof = mf; } }
  function bebas(p, patch, n) { if (p.kdn && typeof p.kdn === 'object') { var kd = p.kdn; kd.civilLiberties = clamp(Math.round((Number(kd.civilLiberties) || 0) + n), 0, 100); patch.kdn = kd; } }
  function lpop(d) { var K = KB(); if (K && K.laras && (d.pop || d.rating || d.rombak)) { K.laras({ pop: d.pop || 0, rating: d.rating || 0, rombak: d.rombak || 0 }); } }

  /* ---------- Tuntutan blok ---------- */
  function jawabTuntutan(cara, o) {
    var p = S().loadPlayer(), m = getPM(p), e = ralatAm(p), C = CONFIG.JAWAB, patch = {}, kes = {}, mesej;
    if (e) { return { ok: false, ralat: e }; }
    if (!m.tuntutan) { return { ok: false, ralat: 'Tiada tuntutan blok.' }; }
    var b = m.blok[m.tuntutan.blok], nm = blokNama(m.tuntutan.blok);
    if (cara === 'terima') { b.kepuasan = clamp(b.kepuasan + C.terima.blok, 0, 100); m.cabinetStability = clamp(m.cabinetStability + C.terima.stabil, 0, 100); rizab(p, patch, C.terima.rizab); mesej = 'Tuntutan ' + nm + ' diterima. Kepuasan blok +' + C.terima.blok + ', kestabilan kabinet ' + C.terima.stabil + '.'; }
    else if (cara === 'runding') {
      if ((Number(p.ap) || 0) < C.runding.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
      kes.ap = -C.runding.ap; var jaya = rng(o)() < C.runding.peluang; b.kepuasan = clamp(b.kepuasan + (jaya ? C.runding.jaya : C.runding.gagal), 0, 100);
      mesej = jaya ? 'Rundingan dengan ' + nm + ' berjaya: kompromi dicapai. Kepuasan blok +' + C.runding.jaya + '.' : 'Rundingan dengan ' + nm + ' gagal. Kepuasan blok ' + C.runding.gagal + '.';
    } else if (cara === 'tolak') { b.kepuasan = clamp(b.kepuasan + C.tolak.blok, 0, 100); m.cabinetStability = clamp(m.cabinetStability + C.tolak.stabil, 0, 100); mesej = 'Tuntutan ' + nm + ' ditolak. Kepuasan blok ' + C.tolak.blok + ', kestabilan kabinet +' + C.tolak.stabil + '.'; }
    else { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    m.tuntutan = null;
    var r = simpan(m, kes, { tindakan: 'pm_tuntutan', nama: 'Tuntutan ' + nm + ': ' + cara, peringkat: 'ahli' }, patch);
    return r && r.ok ? { ok: true, mesej: mesej } : { ok: false, ralat: r && r.ralat };
  }
  /* ---------- Kuasa eksekutif ---------- */
  function agihPortfolio(kod) {
    var p = S().loadPlayer(), m = getPM(p), e = ralatAm(p), A = CONFIG.AGIH, kb = kerusiBlok(p);
    if (e) { return { ok: false, ralat: e }; }
    if (!m.blok[kod] || !kb || !kb[kod]) { return { ok: false, ralat: 'Blok tidak sah.' }; }
    if (idx(p) - m.agihIdx < A.selang) { return { ok: false, ralat: 'Agihan portfolio hanya sekali setiap ' + A.selang + ' bulan.' }; }
    m.blok[kod].kepuasan = clamp(m.blok[kod].kepuasan + A.blok, 0, 100); m.cabinetStability = clamp(m.cabinetStability + A.stabil, 0, 100); m.agihIdx = idx(p);
    var r = simpan(m, {}, { tindakan: 'pm_agih', nama: 'Portfolio tambahan untuk ' + blokNama(kod), peringkat: 'ahli' });
    return r && r.ok ? { ok: true, mesej: 'Portfolio tambahan diberi kepada ' + blokNama(kod) + '. Kepuasan blok +' + A.blok + ', kestabilan kabinet ' + A.stabil + '.' } : { ok: false, ralat: r && r.ralat };
  }
  function rombakKabinet() {
    var p = S().loadPlayer(), e = ralatAm(p), J = JM();
    if (e) { return { ok: false, ralat: e }; }
    if (!J || !J.rombak) { return { ok: false, ralat: 'Jemaah Menteri tidak tersedia.' }; }
    return J.rombak();
  }
  function umumDasar(id) {
    var p = S().loadPlayer(), m = getPM(p), e = ralatAm(p), d = DASAR.filter(function (x) { return x.id === id; })[0], patch = {}, kes = {};
    if (e) { return { ok: false, ralat: e }; }
    if (!d) { return { ok: false, ralat: 'Dasar tidak sah.' }; }
    if (m.dasarTahun === (parseInt(p.tahun, 10) || 0)) { return { ok: false, ralat: 'Dasar mega nasional hanya sekali setahun.' }; }
    var x = d.kesan; m.dasarTahun = parseInt(p.tahun, 10) || 0;
    if (x.krisis) { m.nationalCrisisLevel = clamp(m.nationalCrisisLevel + x.krisis, 0, 100); }
    if (x.stabil) { m.cabinetStability = clamp(m.cabinetStability + x.stabil, 0, 100); }
    if (x.rakan) { BLOK.forEach(function (b) { m.blok[b.kod].kepuasan = clamp(m.blok[b.kod].kepuasan + x.rakan, 0, 100); }); }
    if (x.reputasi) { kes.reputasi = x.reputasi; } if (x.ip) { kes.ip = x.ip; } if (x.rizab) { rizab(p, patch, x.rizab); }
    var r = simpan(m, kes, { tindakan: 'pm_dasar', nama: 'Dasar mega: ' + d.nama, peringkat: 'ahli' }, patch);
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    var CPm = modul('MyPolitikCiriPemimpin', 'ciri-pemimpin.js'), fD = CPm ? CPm.faktorDasar(p) : 1; lpop({ pop: Math.round((x.pop || 0) * fD) }); if (CPm) { CPm.dasarBaharu(d); }   // v17.07: U-turn
    return { ok: true, mesej: 'Dasar mega nasional diumumkan: ' + d.nama + '.' };
  }
  /* ---------- Krisis ---------- */
  function langkahTegas() {
    var p = S().loadPlayer(), m = getPM(p), e = ralatAm(p), T = CONFIG.TEGAS, patch = {};
    if (e) { return { ok: false, ralat: e }; }
    if (m.tegasBulan === idx(p)) { return { ok: false, ralat: 'Langkah tegas hanya sekali sebulan.' }; }
    m.nationalCrisisLevel = clamp(m.nationalCrisisLevel + T.krisis, 0, 100); m.tegasBulan = idx(p); bebas(p, patch, T.bebas);
    var r = simpan(m, {}, { tindakan: 'pm_tegas', nama: 'Langkah tegas krisis nasional', peringkat: 'ahli' }, patch);
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    lpop({ pop: T.pop });
    return { ok: true, mesej: 'Langkah tegas diambil: krisis ' + T.krisis + ', populariti ' + T.pop + '.' };
  }
  function bolehDarurat(p, m) {
    if (m.nationalCrisisLevel < CONFIG.DARURAT.minKrisis) { return 'Darurat hanya boleh diisytihar jika krisis nasional ' + CONFIG.DARURAT.minKrisis + ' atau lebih.'; }
    if (m.daruratPenggal && m.daruratPenggal === penggal(p)) { return 'Darurat hanya sekali sepenggal.'; }
    if (daruratAktif(p)) { return 'Darurat sedang berkuat kuasa.'; }
    return '';
  }
  function isytiharDarurat() {
    var p = S().loadPlayer(), m = getPM(p), e = ralatAm(p), D = CONFIG.DARURAT, patch = {};
    if (e) { return { ok: false, ralat: e }; }
    var sb = bolehDarurat(p, m); if (sb) { return { ok: false, ralat: sb }; }
    var PPM = modul('MyPolitikPejabatPM', 'pejabat-pm.js'); if (PPM && PPM.perkenanDarurat && !PPM.perkenanDarurat(p, { rng: rngLalai })) { return { ok: false, ralat: 'Yang di-Pertuan Agong tidak memperkenan pengisytiharan darurat. Perbaiki Hubungan Istana (Pejabat PM › Istana).' }; }   // v14.36
    m.nationalCrisisLevel = clamp(m.nationalCrisisLevel + D.krisis, 0, 100); m.cabinetStability = clamp(m.cabinetStability + D.stabil, 0, 100);
    m.daruratHingga = idx(p) + D.bulan; m.daruratPenggal = penggal(p); bebas(p, patch, D.bebas);
    var r = simpan(m, { reputasi: D.reputasi }, { tindakan: 'pm_darurat', nama: 'Darurat diisytihar', peringkat: 'ahli' }, patch);
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    lpop({ pop: D.pop });
    return { ok: true, mesej: 'Darurat diisytihar selama ' + D.bulan + ' bulan. Usul Undi Tidak Percaya tidak boleh dikemukakan; populariti ' + D.pop + ', Reputasi ' + D.reputasi + '.' };
  }

  /* ---------- v16.36 (maklum balas baris 134): PM membubarkan Parlimen ---------- */
  function bolehBubar(p) {
    var P = modul('MyPolitikPRU', 'pru.js'), pr = P ? P.getPRU(p) : null, m = getPM(p), ini = idx(p); if (!isPrimeMinister(p)) { return 'Hanya Perdana Menteri.'; } if (!pr) { return 'Modul pilihan raya tidak dimuatkan.'; }
    if (pr.aktif) { return 'Pilihan raya sedang berjalan.'; } if (daruratAktif(p)) { return 'Parlimen tidak boleh dibubarkan semasa darurat.'; }
    var sejak = (pr.riwayat || []).filter(function (x) { return x && x.jenis !== 'PRN'; }).map(function (x) { return x.tahun * 12 + x.bulan; }).pop() || pr.mulaIdx; if (ini - sejak < 12) { return 'Tunggu sekurang-kurangnya 12 bulan selepas PRU.'; }
    if (m.bubarIdx && ini - m.bubarIdx < 6) { return 'Istana menolak permohonan lalu. Cuba semula selepas 6 bulan.'; } return '';
  }
  function bubarParlimen(o) {
    var p = S().loadPlayer(), e = bolehBubar(p); if (e) { return { ok: false, ralat: e }; } var m = getPM(p), PPM = modul('MyPolitikPejabatPM', 'pejabat-pm.js'), P = modul('MyPolitikPRU', 'pru.js');
    if (PPM && PPM.perkenanDarurat && !PPM.perkenanDarurat(p, { rng: rng(o) })) { m.bubarIdx = idx(p); var t = simpan(m, { reputasi: -2 }, { tindakan: 'pm_bubar_tolak', nama: 'Istana menolak pembubaran Parlimen', peringkat: 'ahli' }); return t && t.ok ? { ok: true, jaya: false, mesej: 'Istana tidak memperkenan pembubaran Parlimen. Reputasi −2.' } : { ok: false, ralat: t && t.ralat }; }
    var pr = P.getPRU(p); if (pr.jenisPBB === 'PRN') { pr.jenisPBB = 'PRU'; S().applyEffects({}, { kiraTindakan: false, patch: { pru: pr } }); }     // Sabah / Sarawak: ini PRU, bukan PRN
    var r = P.isytihar('pm', o); return r && r.ok ? { ok: true, jaya: true, peristiwa: r.peristiwa, mesej: 'Parlimen dibubarkan. Pilihan raya umum dalam 14 hari.' } : { ok: false, ralat: 'Gagal membubarkan Parlimen.' };
  }

  /* ---------- Bulanan (calendar.js, sebelum dewan.js) ---------- */
  /* ---------- v14.59: rangkap Menteri Kewangan ---------- */
  function rangkapMOF(p) { var k = kab(p); return !!(k.rangkap && k.rangkap.id === 'mof'); }
  function bolehRangkap(p) { var m = getPM(p); return m.rangkapTahun === (parseInt(p.tahun, 10) || 0) ? 'Portfolio rangkap boleh ditukar sekali setahun.' : ''; }
  function pilihRangkap(ya) {
    var p = S().loadPlayer(); if (!isPrimeMinister(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    var sb = bolehRangkap(p); if (sb) { return { ok: false, ralat: sb }; }
    var K = KB(), k = JSON.parse(JSON.stringify(K.getKabinet(p))), m = getPM(p);
    k.rangkap = ya ? { id: 'mof', nama: 'Menteri Kewangan' } : { id: 'tiada' }; m.rangkapTahun = parseInt(p.tahun, 10) || 0;
    var r = simpan(m, {}, { tindakan: 'pm_rangkap', nama: ya ? 'PM merangkap Menteri Kewangan' : 'PM tanpa portfolio', peringkat: 'ahli' }, { kabinet: k });
    return r.ok ? { ok: true, mesej: ya ? 'Anda kini Perdana Menteri merangkap Menteri Kewangan. Tab Pejabat MOF dibuka.' : 'Anda kekal Perdana Menteri tanpa portfolio.' } : r;
  }
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = [];
    if (!p || p.tamat || !isPrimeMinister(p)) { return { peristiwa: ev }; }
    var m = getPM(p), r = rng(o), C = CONFIG, kb = kerusiBlok(p), d = { pop: 0 };
    m.lalu = { majoriti: majoriti(p), stabil: m.cabinetStability, krisis: m.nationalCrisisLevel };
    if (daruratAktif(p) === false && m.daruratHingga && m.daruratHingga === idx(p)) { ev.push({ jenis: 'kabinet', mesej: 'Tempoh darurat tamat. Parlimen bersidang semula.' }); }
    var sas = 20;                                                                       // sasaran krisis
    if (p.kdn && typeof p.kdn.publicOrderMeter === 'number' && p.kdn.publicOrderMeter < 50) { sas += 50 - p.kdn.publicOrderMeter; }
    if (p.mof && typeof p.mof.inflationRate === 'number' && p.mof.inflationRate > 3) { sas += Math.round((p.mof.inflationRate - 3) * 8); }
    var KNg = modul('MyPolitikKrisisNegara', 'krisis-negara.js'); if (KNg) { sas += KNg.tekanan(p); }   // v16.33: Krisis Negara menggantikan acara krisis rawak
    m.nationalCrisisLevel = clamp(Math.round(m.nationalCrisisLevel + (sas - m.nationalCrisisLevel) * 0.2), 0, 100);
    if (r() < C.ACARA_PELUANG && !KNg) { var a = ACARA[Math.floor(r() * ACARA.length)]; m.nationalCrisisLevel = clamp(m.nationalCrisisLevel + C.ACARA_KRISIS, 0, 100); ev.push({ jenis: 'kabinet', mesej: 'Krisis nasional: ' + a + ' (krisis +' + C.ACARA_KRISIS + ').' }); }
    if (m.nationalCrisisLevel >= C.KRISIS_TINGGI) { d.pop += C.KRISIS_POP; m.cabinetStability = clamp(m.cabinetStability + C.KRISIS_STABIL, 0, 100); }
    if (m.cabinetStability < C.STABIL_RENDAH) { m.goyah += C.GOYAH_TAMBAH; ev.push({ jenis: 'kabinet', mesej: 'Puak dalam kerajaan mula berpaling: ' + C.GOYAH_TAMBAH + ' lagi MP goyah.' }); }
    else if (m.goyah > (p.mpGoyah && p.mpGoyah.l ? p.mpGoyah.l.filter(function (z) { return z.ingkar; }).length : 0) && m.cabinetStability >= 50 && (!p.mpGoyah || S().rngBerbenih(p.id + '|' + idx(p) + '|pulihGoyah')() < 0.35)) {   /* v16.93 */ m.goyah = Math.max(0, m.goyah - 1); }
    BLOK.forEach(function (x) {
      if (!kb || !kb[x.kod]) { return; }
      var b = m.blok[x.kod]; b.kepuasan = clamp(b.kepuasan - C.BLOK_SUSUT, 0, 100);
      if (m.tuntutan && m.tuntutan.blok === x.kod) { b.kepuasan = clamp(b.kepuasan + C.TUNTUTAN_ABAI, 0, 100); }
      if (!b.tarik && b.kepuasan < C.TARIK) { b.tarik = true; ev.push({ jenis: 'kabinet', mesej: x.nama + ' menarik sokongan terhadap kerajaan (' + kb[x.kod] + ' kerusi)!' }); }
      else if (b.tarik && b.kepuasan >= C.PULIH) { b.tarik = false; ev.push({ jenis: 'kabinet', mesej: x.nama + ' kembali menyokong kerajaan.' }); }
    });
    if (m.tuntutan) { m.tuntutan.bulan += 1; }
    else if (kb && r() < C.TUNTUTAN_PELUANG) {
      var calon = BLOK.filter(function (x) { return kb[x.kod] && !m.blok[x.kod].tarik && m.blok[x.kod].kepuasan < C.TUNTUTAN_MAKS_PUAS; }).sort(function (a, b) { return m.blok[a.kod].kepuasan - m.blok[b.kod].kepuasan; })[0];
      if (calon) { var j = r() < 0.5 ? 'jawatan' : 'peruntukan'; m.tuntutan = { blok: calon.kod, jenis: j, bulan: 0 }; ev.push({ jenis: 'kabinet', mesej: 'Tuntutan baharu: ' + calon.nama + ' ' + TUNTUTAN[j] + '. Jawab di Pejabat PM.' }); }
    }
    var rk = rangkapMOF(p) ? { myr: C.RANGKAP.elaun } : {}, ptR = rangkapMOF(p) ? { stress: clamp((Number(p.stress) || 0) + C.RANGKAP.stress, 0, 100) } : null;   // v14.59
    simpan(m, rk, null, ptR);
    lpop(d);
    var n = majoriti(S().loadPlayer());
    if (n !== null && n < C.AMBANG) { ev.push({ jenis: 'kabinet', mesej: 'Kerajaan kehilangan majoriti: ' + n + ' kerusi (ambang ' + C.AMBANG + ').' + (daruratAktif(p) ? ' Darurat menangguhkan usul tidak percaya.' : modul('MyPolitikPRU', 'pru.js') && modul('MyPolitikPRU', 'pru.js').bulanMandat(p) < C.MANDAT ? ' Usul tidak percaya hanya boleh dibentang 12 bulan selepas PRU.' : '') }); }
    return { peristiwa: ev };
  }

  function ringkasan(p) {
    var m = getPM(p), kb = kerusiBlok(p), l = m.lalu || {}, n = majoriti(p), ini = idx(p), C = CONFIG, sbD = bolehDarurat(p, m), J = JM(), rb = J && J.bolehRombak ? J.bolehRombak(p) : { boleh: false, sebab: '' };
    return { isPrimeMinister: isPrimeMinister(p), parliamentaryMajority: n, ambang: C.AMBANG, jumlah: kb ? kb.jumlah : C.JUMLAH, cabinetStability: m.cabinetStability, nationalCrisisLevel: m.nationalCrisisLevel,
      arah: { majoriti: l.majoriti == null || n == null ? 0 : n - l.majoriti, stabil: l.stabil == null ? 0 : m.cabinetStability - l.stabil, krisis: l.krisis == null ? 0 : m.nationalCrisisLevel - l.krisis },
      blok: [{ kod: 'sendiri', nama: 'Parti anda', kerusi: kb ? kb.sendiri : 0, kepuasan: null, tarik: false }].concat(BLOK.filter(function (x) { return kb && kb[x.kod]; }).map(function (x) {
        var b = m.blok[x.kod]; return { kod: x.kod, nama: x.nama, kerusi: kb[x.kod], kepuasan: b.kepuasan, tarik: b.tarik, status: b.tarik ? 'tarik' : b.kepuasan < 35 ? 'ugut' : b.kepuasan < 55 ? 'resah' : 'setia' }; })),
      goyah: m.goyah,
      tuntutan: m.tuntutan ? { blok: m.tuntutan.blok, nama: blokNama(m.tuntutan.blok), teks: TUNTUTAN[m.tuntutan.jenis], bulan: m.tuntutan.bulan, kepuasan: m.blok[m.tuntutan.blok].kepuasan, kerusi: kb ? kb[m.tuntutan.blok] : 0 } : null,
      agih: { boleh: ini - m.agihIdx >= C.AGIH.selang, selang: C.AGIH.selang },
      rombak: rb,
      dasar: DASAR.map(function (d) { return { id: d.id, ikon: d.ikon, nama: d.nama, huraian: d.huraian, kesan: d.kesan }; }), dasarBoleh: m.dasarTahun !== (parseInt(p.tahun, 10) || 0),
      tegasBoleh: m.tegasBulan !== ini, rangkap: { mof: rangkapMOF(p), bubar: bolehBubar(p), dipilih: !!kab(p).rangkap, sebab: bolehRangkap(p) }, darurat: { aktif: daruratAktif(p), hingga: m.daruratHingga, boleh: !sbD, sebab: sbD } };
  }

  return { CONFIG: CONFIG, BLOK: BLOK, DASAR: DASAR, setRng: function (f) { rngLalai = f || Math.random; },
    getPM: getPM, isPrimeMinister: isPrimeMinister, kerusiBlok: kerusiBlok, majoriti: majoriti, majoritiKurang: majoritiKurang, daruratAktif: daruratAktif,
    jawabTuntutan: jawabTuntutan, agihPortfolio: agihPortfolio, rombakKabinet: rombakKabinet, umumDasar: umumDasar, langkahTegas: langkahTegas, bolehBubar: bolehBubar, bubarParlimen: bubarParlimen, isytiharDarurat: isytiharDarurat,
    prosesBulan: prosesBulan, ringkasan: ringkasan, pilihRangkap: pilihRangkap, rangkapMOF: rangkapMOF };
});
/* js/kln.js */
;/* ==========================================================================
   Nusa Politik — js/kln.js   (v13.76)
   Modul Kementerian Luar Negeri (Wisma Putra), mockup dipersetujui.
     State p.kln = { diplomaticStanding (0-100), tradeIndex (0-100), dana (RM juta), hubungan { asean, oic, barat, timur } (0-100),
                     isu { id, bulan } | null, konsular { id, fasa, siapIdx } | null, lawatanBulan, sidangTahun, fta { blok, siapIdx } | null,
                     bonusDagang, lalu }
     1. Tab "Pejabat Wisma Putra" hanya untuk pemegang portfolio Menteri Luar Negeri (js/kln-ui.js).
     2. Lawatan rasmi (satu sebulan), isu antarabangsa (pilih pendirian), krisis konsular (pemindahan / saluran diplomatik),
        sidang kemuncak (sekali setahun), perjanjian perdagangan bebas (3 bulan).
     3. Bulanan: hubungan beransur ke 50; kedudukan dan dagangan bergerak ke sasaran; blok < 25 = hubungan dibekukan;
        kedudukan < 30 = KPI jatuh; >= 70 = populariti naik.
     Sambungan: MOF (dagangan menambah hasil), MINDEF (kedudukan tinggi = jalan diplomatik lebih murah), Pejabat PM (FTA: rakan gabungan −3).
   ANDAIAN: semua nilai ialah anggaran permainan; blok dan isu ialah label simulasi, tiada negara atau konflik sebenar dinamakan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKLN = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = {
    KEDUDUKAN_AWAL: 55, DAGANG_AWAL: 50, HUB_AWAL: 50, DANA_AWAL: 70, DANA_BULAN: 30, DANA_HAD: 150,
    LAWATAN: { kos: 20, hubungan: 8, ip: 10 }, SIDANG: { kos: 60, kedudukan: 10, asean: 10, ip: 30 },
    FTA: { bulan: 3, dagang: 8, rakanPM: -3 }, ISU_PELUANG: 0.3, ISU_ABAI: -2, ISU_TAMAT: 2, KONSULAR_PELUANG: 0.15, KONSULAR_ABAI: -2,
    PINDAH: { kos: 30, peluang: 0.8, pop: 4, ip: 15, gagalPop: -4 }, SALURAN: { bulan: 2, peluang: 0.6, pop: 2, gagalPop: -5 },
    BEKU: 25, BEKU_DAGANG: -3, BEKU_RATING: -2, RENDAH: 30, RENDAH_RATING: -3, TINGGI: 70, TINGGI_POP: 1, MINDEF_DIPLOMATIK: 70
  };
  var BLOK = [
    { kod: 'asean', ikon: '🌏', nama: 'ASEAN' },
    { kod: 'oic', ikon: '🕌', nama: 'Dunia Islam (OIC)' },
    { kod: 'barat', ikon: '🏛️', nama: 'Rakan dagang Barat' },
    { kod: 'timur', ikon: '🏯', nama: 'Rakan dagang Asia Timur' }
  ];
  var ISU = {
    konflik: { ikon: '🗞️', nama: 'Konflik bersenjata di Asia Barat; rakyat Malaysia mendesak kerajaan bersuara', pilihan: [
      { id: 'kecam', ikon: '📢', label: 'Kecam keras', kesan: { oic: 10, barat: -8, pop: 3 } },
      { id: 'pbb', ikon: '⚖️', label: 'Desak gencatan senjata melalui PBB', kesan: { kedudukan: 5, semua: 2 } },
      { id: 'senyap', ikon: '🤐', label: 'Berkecuali senyap', kesan: { barat: 3, oic: -8, pop: -3 } }] },
    perairan: { ikon: '🌊', nama: 'Ketegangan tuntutan bertindih di perairan serantau', pilihan: [
      { id: 'tegas', ikon: '📢', label: 'Bantahan rasmi yang tegas', kesan: { kedudukan: 3, timur: -8, asean: 3, pop: 2 } },
      { id: 'asean', ikon: '🤝', label: 'Bawa ke rundingan ASEAN', kesan: { asean: 8, kedudukan: 3 } },
      { id: 'diam', ikon: '🤐', label: 'Diplomasi senyap', kesan: { timur: 4, pop: -3 } }] },
    tarif: { ikon: '📦', nama: 'Rakan dagang Barat mengenakan tarif ke atas eksport elektronik negara', pilihan: [
      { id: 'balas', ikon: '⚔️', label: 'Balas dengan tarif', kesan: { barat: -8, dagang: -3, pop: 3 } },
      { id: 'runding', ikon: '🤝', label: 'Runding pengecualian tarif', kesan: { barat: 4, dagang: 2 } },
      { id: 'alih', ikon: '🔀', label: 'Alih pasaran ke Asia Timur', kesan: { timur: 6, barat: -4 } }] }
  };
  var KONSULAR = {
    terkandas: { ikon: '✈️', nama: '120 rakyat Malaysia terkandas di zon konflik' },
    sindiket: { ikon: '🕸️', nama: '60 rakyat Malaysia menjadi mangsa sindiket penipuan kerja di luar negara' }
  };
  var LABEL = { kedudukan: 'Kedudukan diplomatik', dagang: 'Dagangan', pop: 'Populariti', semua: 'Semua blok', asean: 'ASEAN', oic: 'Dunia Islam', barat: 'Rakan Barat', timur: 'Asia Timur' };

  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function dasar() {
    return { diplomaticStanding: CONFIG.KEDUDUKAN_AWAL, tradeIndex: CONFIG.DAGANG_AWAL, dana: CONFIG.DANA_AWAL, hubungan: { asean: 60, oic: 55, barat: CONFIG.HUB_AWAL, timur: CONFIG.HUB_AWAL },
      isu: null, konsular: null, lawatanBulan: 0, sidangTahun: 0, fta: null, bonusDagang: 0, lalu: null };
  }
  function getKLN(p) {
    var b = dasar(), m = p && p.kln && typeof p.kln === 'object' ? p.kln : {};
    for (var f in b) { if (m[f] === undefined) { m[f] = b[f]; } }
    BLOK.forEach(function (x) { if (m.hubungan[x.kod] === undefined) { m.hubungan[x.kod] = CONFIG.HUB_AWAL; } });
    return m;
  }
  function simpan(m, kesan, log, patch) { var DI = log ? modul('MyPolitikDiplomatik', 'diplomatik.js') : null, pt = Object.assign({ kln: m }, DI ? DI.catat(m, log.nama) : {}); if (patch) { for (var f in patch) { pt[f] = patch[f]; } } return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: pt, log: log }); }
  /** Pemain memegang portfolio Menteri Luar Negeri (Menteri Penuh). */
  function aktif(p) {
    var K = KB(); if (!p || !K) { return false; }
    var k = K.getKabinet(p);
    if (K.pegangPortfolio) { return K.pegangPortfolio(p, /^Menteri Luar Negeri$/); }   // v14.37: termasuk TPM yang merangkap portfolio
    return !!(k.hasGovernmentRole && k.roleLevel === 'MENTERI_PENUH' && /^Menteri Luar Negeri$/.test(String(k.portfolioName || '')));
  }
  function ralatAm(p) { return aktif(p) ? '' : 'Hanya Menteri Luar Negeri.'; }
  function laras(m, x) {
    var c;
    if (x.kedudukan) { m.diplomaticStanding = clamp(Math.round(m.diplomaticStanding + x.kedudukan), 0, 100); }
    if (x.dagang) { m.tradeIndex = clamp(Math.round(m.tradeIndex + x.dagang), 0, 100); }
    if (x.semua) { for (c in m.hubungan) { m.hubungan[c] = clamp(m.hubungan[c] + x.semua, 0, 100); } }
    BLOK.forEach(function (b) { if (x[b.kod]) { m.hubungan[b.kod] = clamp(Math.round(m.hubungan[b.kod] + x[b.kod]), 0, 100); } });
  }
  function lpop(d) { var K = KB(); if (K && K.laras && (d.pop || d.rating)) { K.laras({ pop: d.pop || 0, rating: d.rating || 0 }); } }
  function blokNama(kod) { var b = BLOK.filter(function (x) { return x.kod === kod; })[0]; return b ? b.nama : kod; }
  function bulanTahun(i) { return (((i - 1) % 12) + 1) + '/' + Math.floor((i - 1) / 12); }

  /* ---------- Tindakan ---------- */
  function lawatan(kod) {
    var p = S().loadPlayer(), m = getKLN(p), e = ralatAm(p), L = CONFIG.LAWATAN;
    if (e) { return { ok: false, ralat: e }; }
    if (m.hubungan[kod] === undefined) { return { ok: false, ralat: 'Blok tidak sah.' }; }
    if (m.lawatanBulan === idx(p)) { return { ok: false, ralat: 'Satu lawatan rasmi sebulan.' }; }
    if (m.dana < L.kos) { return { ok: false, ralat: 'Bajet diplomatik tidak cukup.' }; }
    m.dana -= L.kos; m.lawatanBulan = idx(p); m.hubungan[kod] = clamp(m.hubungan[kod] + L.hubungan, 0, 100);
    var r = simpan(m, { ip: L.ip }, { tindakan: 'kln_lawatan', nama: 'Lawatan rasmi: ' + blokNama(kod), peringkat: 'ahli' });
    return r && r.ok ? { ok: true, mesej: 'Lawatan rasmi ke ' + blokNama(kod) + '. Hubungan +' + L.hubungan + ', IP +' + L.ip + '.' } : { ok: false, ralat: r && r.ralat };
  }
  function pendirian(id) {
    var p = S().loadPlayer(), m = getKLN(p), e = ralatAm(p);
    if (e) { return { ok: false, ralat: e }; }
    if (!m.isu) { return { ok: false, ralat: 'Tiada isu antarabangsa.' }; }
    var I = ISU[m.isu.id], c = I.pilihan.filter(function (x) { return x.id === id; })[0];
    if (!c) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    laras(m, c.kesan); m.isu = null;
    var r = simpan(m, {}, { tindakan: 'kln_isu', nama: 'Pendirian: ' + c.label, peringkat: 'ahli' });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    lpop({ pop: c.kesan.pop || 0 });
    return { ok: true, mesej: 'Pendirian kerajaan diumumkan: ' + c.label + '.' };
  }
  function tanganiKonsular(cara, o) {
    var p = S().loadPlayer(), m = getKLN(p), e = ralatAm(p), P = CONFIG.PINDAH, Q = CONFIG.SALURAN;
    if (e) { return { ok: false, ralat: e }; }
    if (!m.konsular || m.konsular.fasa !== 'baru') { return { ok: false, ralat: 'Tiada krisis konsular untuk ditangani.' }; }
    var nm = KONSULAR[m.konsular.id].nama;
    if (cara === 'pindah') {
      if (m.dana < P.kos) { return { ok: false, ralat: 'Bajet diplomatik tidak cukup.' }; }
      m.dana -= P.kos; var jaya = rng(o)() < P.peluang; m.konsular = null;
      var r = simpan(m, jaya ? { ip: P.ip } : {}, { tindakan: 'kln_konsular', nama: 'Operasi pemindahan: ' + (jaya ? 'berjaya' : 'gagal'), peringkat: 'ahli' });
      if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
      lpop({ pop: jaya ? P.pop : P.gagalPop });
      return { ok: true, jaya: jaya, mesej: jaya ? 'Operasi pemindahan berjaya: semua rakyat dibawa pulang. Populariti +' + P.pop + ', IP +' + P.ip + '.' : 'Operasi pemindahan menghadapi masalah. Populariti ' + P.gagalPop + '.' };
    }
    if (cara === 'saluran') {
      m.konsular.fasa = 'saluran'; m.konsular.siapIdx = idx(p) + Q.bulan;
      var r2 = simpan(m, {}, { tindakan: 'kln_konsular', nama: 'Saluran diplomatik: ' + nm, peringkat: 'ahli' });
      return r2 && r2.ok ? { ok: true, mesej: 'Saluran diplomatik dibuka. Keputusan dijangka bulan ' + bulanTahun(m.konsular.siapIdx) + '.' } : { ok: false, ralat: r2 && r2.ralat };
    }
    return { ok: false, ralat: 'Pilihan tidak sah.' };
  }
  function sidangKemuncak() {
    var p = S().loadPlayer(), m = getKLN(p), e = ralatAm(p), K = CONFIG.SIDANG, t = parseInt(p.tahun, 10) || 0;
    if (e) { return { ok: false, ralat: e }; }
    if (m.sidangTahun === t) { return { ok: false, ralat: 'Sidang kemuncak hanya sekali setahun.' }; }
    if (m.dana < K.kos) { return { ok: false, ralat: 'Bajet diplomatik tidak cukup.' }; }
    m.dana -= K.kos; m.sidangTahun = t; laras(m, { kedudukan: K.kedudukan, asean: K.asean });
    var r = simpan(m, { ip: K.ip }, { tindakan: 'kln_sidang', nama: 'Hos sidang kemuncak serantau', peringkat: 'ahli' });
    return r && r.ok ? { ok: true, mesej: 'Sidang kemuncak serantau berjaya dianjurkan. Kedudukan diplomatik +' + K.kedudukan + ', IP +' + K.ip + '.' } : { ok: false, ralat: r && r.ralat };
  }
  function mulaFTA(kod) {
    var p = S().loadPlayer(), m = getKLN(p), e = ralatAm(p), F = CONFIG.FTA, patch = {};
    if (e) { return { ok: false, ralat: e }; }
    if (m.hubungan[kod] === undefined) { return { ok: false, ralat: 'Blok tidak sah.' }; }
    if (m.fta) { return { ok: false, ralat: 'Satu rundingan perdagangan bebas pada satu masa.' }; }
    m.fta = { blok: kod, siapIdx: idx(p) + F.bulan };
    if (p.pm && p.pm.blok && p.pm.blok.rakan) { var pm = p.pm; pm.blok.rakan.kepuasan = clamp(pm.blok.rakan.kepuasan + F.rakanPM, 0, 100); patch.pm = pm; }   // v13.75: peniaga tempatan bimbang
    var r = simpan(m, {}, { tindakan: 'kln_fta', nama: 'Rundingan perdagangan bebas: ' + blokNama(kod), peringkat: 'ahli' }, patch);
    return r && r.ok ? { ok: true, mesej: 'Rundingan perdagangan bebas dengan ' + blokNama(kod) + ' dimulakan. Dijangka siap bulan ' + bulanTahun(m.fta.siapIdx) + '.' } : { ok: false, ralat: r && r.ralat };
  }
  /** Laras untuk MINDEF: kedudukan diplomatik tinggi menjadikan jalan diplomatik lebih murah (dipanggil oleh mindef.js). */
  function bonusDiplomatik(p) { return !!(p && p.kln && Number(p.kln.diplomaticStanding) >= CONFIG.MINDEF_DIPLOMATIK); }
  /** Tambahan hasil MOF (RM bilion sebulan) daripada indeks dagangan (dipanggil oleh mof.js). */
  function hasilDagang(p) { return p && p.kln && typeof p.kln.tradeIndex === 'number' ? Math.round((p.kln.tradeIndex - 50) * 0.2) / 10 : 0; }

  /* ---------- Bulanan (calendar.js) ---------- */
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = [];
    if (!p || p.tamat || (!p.kln && !aktif(p))) { return { peristiwa: ev }; }
    var m = getKLN(p), r = rng(o), on = aktif(p), ini = idx(p), C = CONFIG, d = { pop: 0, rating: 0 }, kes = {};
    m.lalu = { kedudukan: m.diplomaticStanding, dagang: m.tradeIndex };
    m.dana = Math.min(C.DANA_HAD, m.dana + C.DANA_BULAN);
    BLOK.forEach(function (b) { var h = m.hubungan[b.kod]; m.hubungan[b.kod] = h + Math.sign(C.HUB_AWAL - h); });
    if (m.fta && m.fta.siapIdx <= ini) { m.bonusDagang += C.FTA.dagang; m.tradeIndex = clamp(m.tradeIndex + C.FTA.dagang, 0, 100); if (on) { ev.push({ jenis: 'kabinet', mesej: 'Perjanjian perdagangan bebas dengan ' + blokNama(m.fta.blok) + ' dimeterai: dagangan +' + C.FTA.dagang + '.' }); } m.fta = null; }
    var purata = 0, beku = 0; BLOK.forEach(function (b) { purata += m.hubungan[b.kod]; if (m.hubungan[b.kod] < C.BEKU) { beku += 1; } }); purata /= BLOK.length;
    m.diplomaticStanding = clamp(Math.round(m.diplomaticStanding + (purata * 0.6 + 20 - m.diplomaticStanding) * 0.2), 0, 100);
    var sasD = 50 + (m.hubungan.barat - 50) * 0.3 + (m.hubungan.timur - 50) * 0.3 + (m.hubungan.asean - 50) * 0.2 + m.bonusDagang;
    m.tradeIndex = clamp(Math.round(m.tradeIndex + (sasD - m.tradeIndex) * 0.2), 0, 100);
    if (beku) { m.tradeIndex = clamp(m.tradeIndex + C.BEKU_DAGANG * beku, 0, 100); if (on) { d.rating += C.BEKU_RATING * beku; ev.push({ jenis: 'kabinet', mesej: beku + ' blok antarabangsa membekukan hubungan: dagangan ' + C.BEKU_DAGANG * beku + ', KPI ' + C.BEKU_RATING * beku + '.' }); } }
    if (m.isu && !on) { m.isu = null; }   // v17.66 (baris 485): isu lama tidak lagi menolak mata selepas pemain meninggalkan Wisma Putra
    if (m.isu) { m.isu.bulan += 1; laras(m, { kedudukan: C.ISU_ABAI }); if (m.isu.bulan >= C.ISU_TAMAT) { if (on) { ev.push({ jenis: 'kabinet', mesej: 'Isu antarabangsa berlalu tanpa pendirian kerajaan.' }); } m.isu = null; } }
    else if (on && r() < C.ISU_PELUANG) { var ki = Object.keys(ISU), id = ki[Math.floor(r() * ki.length)]; m.isu = { id: id, bulan: 0 }; ev.push({ jenis: 'kabinet', mesej: 'Isu antarabangsa: ' + ISU[id].nama + '. Pilih pendirian di Pejabat Wisma Putra.' }); }
    if (m.konsular) {
      if (m.konsular.fasa === 'saluran' && m.konsular.siapIdx <= ini) {
        var jaya = r() < C.SALURAN.peluang; d.pop += jaya ? C.SALURAN.pop : C.SALURAN.gagalPop;
        if (on) { ev.push({ jenis: 'kabinet', mesej: jaya ? 'Saluran diplomatik berjaya: rakyat Malaysia dibebaskan dan pulang.' : 'Saluran diplomatik gagal: keluarga mangsa marah.' }); }
        m.konsular = null;
      } else if (m.konsular.fasa === 'baru') { d.pop += C.KONSULAR_ABAI; if (on) { ev.push({ jenis: 'kabinet', mesej: 'Krisis konsular belum ditangani: ' + KONSULAR[m.konsular.id].nama + '.' }); } }
    } else if (on && r() < C.KONSULAR_PELUANG) { var kk = Object.keys(KONSULAR), kid = kk[Math.floor(r() * kk.length)]; m.konsular = { id: kid, fasa: 'baru', siapIdx: 0 }; ev.push({ jenis: 'kabinet', mesej: 'Krisis konsular: ' + KONSULAR[kid].nama + '.' }); }
    if (on && m.diplomaticStanding < C.RENDAH) { d.rating += C.RENDAH_RATING; }
    if (on && m.diplomaticStanding >= C.TINGGI) { d.pop += C.TINGGI_POP; }
    simpan(m, kes);
    if (on) { lpop(d); }
    return { peristiwa: ev };
  }

  function ringkasan(p) {
    var m = getKLN(p), ini = idx(p), l = m.lalu || {}, C = CONFIG, I = m.isu ? ISU[m.isu.id] : null, K = m.konsular ? KONSULAR[m.konsular.id] : null;
    return { aktif: aktif(p), kedudukan: m.diplomaticStanding, dagang: m.tradeIndex, dana: m.dana, danaBulan: C.DANA_BULAN, danaHad: C.DANA_HAD,
      arah: { kedudukan: l.kedudukan == null ? 0 : m.diplomaticStanding - l.kedudukan, dagang: l.dagang == null ? 0 : m.tradeIndex - l.dagang },
      blok: BLOK.map(function (b) { var h = m.hubungan[b.kod]; return { kod: b.kod, ikon: b.ikon, nama: b.nama, hubungan: h, status: h < C.BEKU ? 'beku' : h < 45 ? 'dingin' : h < 65 ? 'baik' : 'erat' }; }),
      lawatan: { boleh: m.lawatanBulan !== ini && m.dana >= C.LAWATAN.kos, sebab: m.lawatanBulan === ini ? 'Satu lawatan rasmi sebulan.' : m.dana < C.LAWATAN.kos ? 'Bajet diplomatik tidak cukup.' : '' },
      isu: I ? { nama: I.nama, ikon: I.ikon, bulan: m.isu.bulan, pilihan: I.pilihan.map(function (c) { return { id: c.id, ikon: c.ikon, label: c.label, kesan: c.kesan }; }) } : null,
      konsular: K ? { nama: K.nama, ikon: K.ikon, fasa: m.konsular.fasa, siap: m.konsular.siapIdx ? bulanTahun(m.konsular.siapIdx) : '', bolehPindah: m.dana >= C.PINDAH.kos } : null,
      sidang: { boleh: m.sidangTahun !== (parseInt(p.tahun, 10) || 0) && m.dana >= C.SIDANG.kos },
      fta: m.fta ? { blok: blokNama(m.fta.blok), siap: bulanTahun(m.fta.siapIdx) } : null, label: LABEL };
  }

  return { CONFIG: CONFIG, BLOK: BLOK, ISU: ISU, KONSULAR: KONSULAR, setRng: function (f) { rngLalai = f || Math.random; },
    getKLN: getKLN, aktif: aktif, lawatan: lawatan, pendirian: pendirian, tanganiKonsular: tanganiKonsular, sidangKemuncak: sidangKemuncak, mulaFTA: mulaFTA,
    bonusDiplomatik: bonusDiplomatik, hasilDagang: hasilDagang, prosesBulan: prosesBulan, ringkasan: ringkasan };
});
/* js/kementerian.js */
;/* ==========================================================================
   Nusa Politik — js/kementerian.js   (v13.77)
   Enjin kementerian generik (dipacu takrif) untuk modul Pendidikan (kpm.js), Kesihatan (kkm.js) dan Ekonomi (ke.js).
   Setiap takrif memberi: meter (awal, julat, sasaran asas, kadar alir), dana (RM juta), tindakan bulanan (satu sebulan,
   boleh bertangguh), dasar (satu perubahan sebulan; mengubah sasaran meter, kejutan sekali, dana bulanan), isu rawak
   (pilihan dengan kos/peluang/kesan) dan akibat bulanan (KPI/populariti bila meter melepasi ambang).
   State p[kunci] = { meter..., dana, bonus {meter}, dasar {kod: id}, projek [ {id, siapIdx} ], isu { id, bulan } | null,
                      tindakanBulan, dasarBulan, lalu }
   Kesan khas: ip, pop, rating, reputasi, akar (kesetiaan.akarUmbi), rizab (MOF, RM bilion).
   ANDAIAN: semua nilai dalam takrif ialah anggaran permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKementerian = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var DAFTAR = [];

  function cipta(def) {
    var rngLalai = Math.random;
    function rng(o) { return (o && o.rng) || rngLalai; }
    function bulat(k, v) { var d = def.meter[k].desimal || 0, f = Math.pow(10, d); return Math.round(v * f) / f; }
    function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
    function bt(i) { return (((i - 1) % 12) + 1) + '/' + Math.floor((i - 1) / 12); }
    function dasarAwal() {
      var m = { dana: def.dana.awal, bonus: {}, dasar: {}, projek: [], isu: null, tindakanBulan: 0, dasarBulan: 0, lalu: null }, k;
      for (k in def.meter) { m[k] = def.meter[k].awal; m.bonus[k] = 0; }
      for (k in def.dasar) { m.dasar[k] = def.dasar[k].lalai; }
      return m;
    }
    function get(p) {
      var b = dasarAwal(), m = p && p[def.kunci] && typeof p[def.kunci] === 'object' ? p[def.kunci] : {}, f;
      for (f in b) { if (m[f] === undefined) { m[f] = b[f]; } }
      for (f in def.meter) { if (m.bonus[f] === undefined) { m.bonus[f] = 0; } }
      for (f in def.dasar) { if (m.dasar[f] === undefined) { m.dasar[f] = def.dasar[f].lalai; } }
      if (def.lantikan) {                                                              // v17.29 (baris 429): penggal baharu bermula dengan meter baharu, bukan baki kerajaan lama
        var kl = def.lantikan(p || {}); if (kl && m.lantik !== kl) {
          if (m.lantik === undefined) { if (p && p[def.kunci]) { m.kestabilan = Math.max(Number(m.kestabilan) || 0, 45); } }
          else { for (f in def.meter) { if (!def.meter[f].asas) { continue; } m[f] = def.meter[f].awal; m.bonus[f] = 0; } m.isu = null; m.lalu = null; m.mula = 0; }
          m.lantik = kl; m.sejakLantik = idx(p || {}); m.goyah = 0;
        }
      }
      if (def.mula && !m.mula) { def.mula(m, p || {}); m.mula = 1; }                  // v13.84: nilai awal ikut keadaan pemain
      return m;
    }
    function aktif(p) {
      var K = KB(); if (!p || !K) { return false; }
      var k = K.getKabinet(p);
      if (def.aktif) { return !!def.aktif(p, k); }                                     // v13.81: syarat khas (cth. Ketua Menteri Sabah)
      if (K.pegangPortfolio) { return K.pegangPortfolio(p, def.portfolio); }   // v14.37: termasuk TPM yang merangkap portfolio
    return !!(k.hasGovernmentRole && k.roleLevel === 'MENTERI_PENUH' && def.portfolio.test(String(k.portfolioName || '')));
    }
    function pilihanDasar(kod, id) { var t = def.dasar[kod]; for (var i = 0; i < t.pilihan.length; i++) { if (t.pilihan[i].id === id) { return t.pilihan[i]; } } return t.pilihan[0]; }
    /** Gunakan kesan: meter (dan separuh kekal ke bonus jika kekal), kesan khas dikumpul ke kes/patch/d. */
    function guna(p, m, x, ctx, kekal) {
      Object.keys(x || {}).forEach(function (k) {
        var v = x[k];
        if (def.meter[k]) { var M = def.meter[k]; m[k] = clamp(bulat(k, m[k] + v), M.min, M.maks); if (kekal && !def.tanpaBonus) { m.bonus[k] = bulat(k, m.bonus[k] + v * 0.5); } }
        else if (k === 'ip' || k === 'reputasi') { ctx.kes[k] = (ctx.kes[k] || 0) + v; }
        else if (k === 'akar') { ctx.kes.kesetiaan = { akarUmbi: ((ctx.kes.kesetiaan && ctx.kes.kesetiaan.akarUmbi) || 0) + v }; }
        else if (k === 'pop' || k === 'rating') { ctx.d[k] = (ctx.d[k] || 0) + v; }
        else if (k === 'dana') { m.dana = clamp(m.dana + v, 0, Math.max(def.dana.had, m.dana)); }          // v13.84: tindakan menambah dana
        else if (k === 'rizab' && p.mof && typeof p.mof === 'object') { var mf = ctx.patch.mof || p.mof; mf.nationalTreasury = Math.round(((Number(mf.nationalTreasury) || 0) - v) * 10) / 10; ctx.patch.mof = mf; }
      });
    }
    function ctxBaru() { return { kes: {}, patch: {}, d: { pop: 0, rating: 0 }, selepas: [] }; }
    function simpan(p, m, ctx, log) {
      var pt = ctx.patch; pt[def.kunci] = m;
      var r = S().applyEffects(ctx.kes, { kiraTindakan: false, patch: pt, log: log });
      if (r && r.ok) { var K = KB(); if (K && K.laras && (ctx.d.pop || ctx.d.rating || ctx.d.rombak)) { K.laras({ pop: ctx.d.pop || 0, rating: ctx.d.rating || 0, rombak: ctx.d.rombak || 0 }); } }
      return r;
    }
    function ralatAm(p) { return aktif(p) ? '' : def.ralat; }
    function cariTindakan(id) { return def.tindakan.filter(function (t) { return t.id === id; })[0] || null; }

    /** v13.81: sebab tindakan tidak boleh (had sebulan ikut kumpulan, selang, AP, dana, projek berjalan). */
    function sebabTindakan(p, m, t, ini) {
      var g = t.kumpulan, kump = m.kump || {}, sl = m.selangIdx || {};
      if (g ? kump[g] === ini : m.tindakanBulan === ini) { return g ? 'Satu tindakan ' + def.kumpulan[g] + ' sebulan.' : 'Satu tindakan utama sebulan.'; }
      if (t.selang && ini - (sl[t.id] == null ? -999 : sl[t.id]) < t.selang) { return 'Tindakan ini hanya sekali setiap ' + t.selang + ' bulan.'; }
      if (t.ap && (Number(p.ap) || 0) < t.ap) { return 'AP tidak mencukupi.'; }
      var DNk = root.MyPolitikDanaNegeri; if (DNk && DNk.untuk(def.kunci) && t.kos) { var sD = DNk.sebab(p, m.dana, t.kos); if (sD) { return sD; } }   // v17.11
      if (m.dana < t.kos) { return 'Dana tidak cukup.'; }
      if (t.siap && m.projek.some(function (x) { return x.id === t.id; })) { return 'Projek ini sedang berjalan.'; }
      if (def.sebabTambahan) { return def.sebabTambahan(t, m, p) || ''; }               // v13.82: syarat khas takrif
      return '';
    }
    function laksana(id, o) {
      var p = S().loadPlayer(), m = get(p), e = ralatAm(p), t = cariTindakan(id), ini = idx(p), ctx = ctxBaru();
      if (e) { return { ok: false, ralat: e }; }
      if (!t) { return { ok: false, ralat: 'Tindakan tidak sah.' }; }
      var sb = sebabTindakan(p, m, t, ini); if (sb) { return { ok: false, ralat: sb }; }
      m.dana -= t.kos;
      if (t.kumpulan) { m.kump = m.kump || {}; m.kump[t.kumpulan] = ini; } else { m.tindakanBulan = ini; }
      if (t.selang) { m.selangIdx = m.selangIdx || {}; m.selangIdx[t.id] = ini; }
      if (t.ap) { ctx.kes.ap = -t.ap; }
      var pl = def.ubahPeluang ? def.ubahPeluang(t, m, p) : t.peluang;              // v13.84: peluang ikut keadaan
      var jaya = pl == null ? null : rng(o)() < pl, kesan = def.ubahKesan ? def.ubahKesan(t, m, p) : t.kesan;
      if (t.siap) { m.projek.push({ id: id, siapIdx: ini + t.siap }); } else { guna(p, m, jaya === false ? (t.gagal || {}) : kesan, ctx, true); }
      var r = simpan(p, m, ctx, { tindakan: def.kunci + '_tindakan', nama: t.nama, peringkat: 'ahli' });
      if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
      if (jaya === false) { return { ok: true, jaya: false, mesej: t.mesejGagal || ('Tidak berjaya: ' + t.nama + '.') }; }
      return { ok: true, jaya: jaya, mesej: t.siap ? 'Diluluskan: ' + t.nama + '. Siap bulan ' + bt(ini + t.siap) + '.' : (t.mesej || 'Dilaksanakan: ' + t.nama + '.') };
    }
    function ubahDasar(kod, id) {
      var p = S().loadPlayer(), m = get(p), e = ralatAm(p), T = def.dasar[kod], ctx = ctxBaru();
      if (e) { return { ok: false, ralat: e }; }
      if (!T || !T.pilihan.some(function (x) { return x.id === id; })) { return { ok: false, ralat: 'Dasar tidak sah.' }; }
      if (m.dasar[kod] === id) { return { ok: false, ralat: 'Dasar itu sedang berkuat kuasa.' }; }
      if (m.dasarBulan === idx(p)) { return { ok: false, ralat: 'Satu perubahan dasar sebulan.' }; }
      if (def.sahDasar) { var sd = def.sahDasar(kod, id, m, p); if (sd) { return { ok: false, ralat: sd }; } }   // v13.82
      var c = pilihanDasar(kod, id); m.dasar[kod] = id; m.dasarBulan = idx(p); guna(p, m, c.kejut, ctx, false);
      var r = simpan(p, m, ctx, { tindakan: def.kunci + '_dasar', nama: T.nama + ': ' + c.label, peringkat: 'ahli' });
      return r && r.ok ? { ok: true, mesej: T.nama + ' ditukar kepada ' + c.label + '.' } : { ok: false, ralat: r && r.ralat };
    }
    function peluang(m, c) { return typeof c.peluang === 'string' ? clamp(m[c.peluang] / 100, 0.15, 0.9) : (c.peluang == null ? 1 : c.peluang); }
    function jawabIsu(id, o) {
      var p = S().loadPlayer(), m = get(p), e = ralatAm(p), ctx = ctxBaru();
      if (e) { return { ok: false, ralat: e }; }
      if (!m.isu) { return { ok: false, ralat: 'Tiada isu semasa.' }; }
      var I = def.isu[m.isu.id], c = I.pilihan.filter(function (x) { return x.id === id; })[0];
      if (!c) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
      if (m.isuBulan === idx(p)) { return { ok: false, ralat: 'Satu keputusan isu sebulan.' }; }
      if (m.dana < (c.kos || 0)) { return { ok: false, ralat: 'Dana tidak cukup.' }; }
      m.dana -= c.kos || 0; m.isuBulan = idx(p);
      var jaya = rng(o)() < peluang(m, c);
      guna(p, m, jaya ? c.kesan : (c.gagal || {}), ctx, false);
      if (jaya || !c.kekalJikaGagal) { m.isu = null; }
      var r = simpan(p, m, ctx, { tindakan: def.kunci + '_isu', nama: c.label, peringkat: 'ahli' });
      if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
      return { ok: true, jaya: c.peluang == null ? null : jaya, mesej: (jaya ? c.mesej : (c.mesejGagal || c.mesej)) || ('Keputusan dibuat: ' + c.label + '.') };
    }

    function prosesBulan(o) {
      var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || (!pI[def.kunci] && !aktif(pI))) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
      var p = S() && S().loadPlayer(), ev = [];
      if (!p || p.tamat || (!p[def.kunci] && !aktif(p))) { return { peristiwa: ev }; }
      var m = get(p), r = rng(o), on = aktif(p), ini = idx(p), ctx = ctxBaru(), k, kod;
      m.lalu = {}; for (k in def.meter) { m.lalu[k] = m[k]; }
      var tambah = def.dana.bulan + (m.danaTambah || 0); for (kod in def.dasar) { tambah += pilihanDasar(kod, m.dasar[kod]).dana || 0; }
      if (def.ubahDana) { tambah = def.ubahDana(tambah, m, p); }
      m.dana = Math.max(0, Math.min(Math.max(def.dana.had, m.dana), m.dana + tambah));   // v17.11: baki gabungan yang melebihi had tidak dipotong
      m.projek = m.projek.filter(function (x) {
        if (x.siapIdx > ini) { return true; }
        var t = cariTindakan(x.id); if (t) { guna(p, m, t.kesan, ctx, true); if (on) { ev.push({ jenis: 'kabinet', mesej: 'Projek siap: ' + t.nama + '.' }); } }
        return false;
      });
      for (k in def.meter) {
        var M = def.meter[k], sas = M.asas + m.bonus[k];
        for (kod in def.dasar) { var sp = pilihanDasar(kod, m.dasar[kod]).sas; if (sp && sp[k]) { sas += sp[k]; } }
        if (def.sasaran) { sas += def.sasaran(k, m, p) || 0; }
        m[k] = clamp(bulat(k, m[k] + (clamp(sas, M.min, M.maks) - m[k]) * (M.alir == null ? 0.2 : M.alir)), M.min, M.maks);
        if (M.desimal === 0 || !M.desimal) { m[k] = Math.round(m[k]); }
      }
      if (m.isu && on) {   // v17.29: isu tidak menjejaskan meter selepas pemain meninggalkan pejabat
        var I = def.isu[m.isu.id]; m.isu.bulan += 1; guna(p, m, I.abai, ctx, false);
        if (I.tamat && m.isu.bulan >= I.tamat) { if (on) { ev.push({ jenis: 'kabinet', mesej: 'Isu berlalu: ' + I.nama + '.' }); } m.isu = null; }
        else if (on) { ev.push({ jenis: 'kabinet', mesej: 'Isu belum diselesaikan: ' + I.nama + '.' }); }
      } else if (!on) { m.isu = null; } else if (r() < (typeof def.isuPeluang === 'function' ? def.isuPeluang(m, p) : def.isuPeluang)) {
        var ks = Object.keys(def.isu), id = ks[Math.floor(r() * ks.length)]; m.isu = { id: id, bulan: 0 };
        ev.push({ jenis: 'kabinet', mesej: 'Isu baharu: ' + def.isu[id].nama + '. Buat keputusan di ' + def.pejabat + '.' });
      }
      if (on) {
        (def.akibat || []).forEach(function (a) {
          var v = m[a.meter], kena = a.bawah != null ? v < a.bawah : v > a.atas;
          if (kena) { guna(p, m, a.kesan, ctx, false); if (a.mesej) { ev.push({ jenis: 'kabinet', mesej: a.mesej }); } }
        });
        if (def.bulanan) { def.bulanan(m, p, ctx, ev); }
      }
      simpan(p, m, ctx);
      ctx.selepas.forEach(function (fn) { var x = fn(); if (x && x.mesej) { ev.push(x); } });   // v13.81: cth. hilang jawatan
      return { peristiwa: ev };
    }

    function ringkasan(p) {
      var m = get(p), ini = idx(p), l = m.lalu || {};
      var meter = Object.keys(def.meter).map(function (k) { var M = def.meter[k]; return { kod: k, nama: M.nama, nilai: m[k], unit: M.unit || '', isi: M.isi ? M.isi(m[k]) : m[k], arah: l[k] == null ? 0 : bulat(k, m[k] - l[k]), cara: M.cara || '', bahaya: !!(M.bahaya && M.bahaya(m[k])), nota: M.nota || '' }; });
      var tambah = def.dana.bulan + (m.danaTambah || 0); for (var kod in def.dasar) { tambah += pilihanDasar(kod, m.dasar[kod]).dana || 0; }
      if (def.ubahDana) { tambah = def.ubahDana(tambah, m, p); }
      var I = m.isu ? def.isu[m.isu.id] : null;
      return { aktif: aktif(p), meter: meter, dana: m.dana, danaBulan: tambah, danaHad: def.dana.had, tindakanSudah: m.tindakanBulan === ini, dasarBoleh: m.dasarBulan !== ini,
        tindakan: def.tindakan.map(function (t) { var sebab = sebabTindakan(p, m, t, ini), kes = def.ubahKesan ? def.ubahKesan(t, m, p) : t.kesan;
          return { id: t.id, ikon: t.ikon, nama: t.nama, kos: t.kos, siap: t.siap || 0, kesan: kes, ap: t.ap || 0, selang: t.selang || 0, peluang: (function (pl) { return pl == null ? null : Math.round(pl * 100); })(def.ubahPeluang ? def.ubahPeluang(t, m, p) : t.peluang), gagal: t.gagal || null, kumpulan: t.kumpulan || '', boleh: !sebab, sebab: sebab }; }),
        kumpulan: Object.keys(def.kumpulan || {}).map(function (g) { return { kod: g, nama: def.kumpulan[g], sudah: !!(m.kump && m.kump[g] === ini) }; }),
        projek: m.projek.map(function (x) { var t = cariTindakan(x.id); return { nama: t ? t.nama : x.id, siap: bt(x.siapIdx) }; }),
        dasar: Object.keys(def.dasar).map(function (kod) { var T = def.dasar[kod]; return { kod: kod, nama: T.nama, ikon: T.ikon, nota: T.nota || '', semasa: m.dasar[kod], pilihan: T.pilihan.map(function (c) { return { id: c.id, label: c.label, tutup: !!(def.sahDasar && def.sahDasar(kod, c.id, m, p)) }; }) }; }),
        isu: I ? { nama: I.nama, ikon: I.ikon, abai: I.abai, bulan: m.isu.bulan, sudah: m.isuBulan === ini, pilihan: I.pilihan.map(function (c) { return { id: c.id, ikon: c.ikon, label: c.label, kos: c.kos || 0, peluang: c.peluang == null ? null : Math.round(peluang(m, c) * 100), kesan: c.kesan, gagal: c.gagal || null, boleh: m.dana >= (c.kos || 0) && m.isuBulan !== ini }; }) } : null };
    }

    var api = { def: def, setRng: function (f) { rngLalai = f || Math.random; }, get: get, aktif: aktif, laksana: laksana, ubahDasar: ubahDasar, jawabIsu: jawabIsu, prosesBulan: prosesBulan, ringkasan: ringkasan };
    DAFTAR.push(api);
    return api;
  }

  return { cipta: cipta, senarai: function () { return DAFTAR.slice(); } };
});
/* js/kpm.js */
;/* ==========================================================================
   Nusa Politik — js/kpm.js   (v13.77)
   Modul Kementerian Pendidikan (takrif untuk enjin generik js/kementerian.js), mockup dipersetujui.
   p.kpm: kualiti pendidikan, kepuasan guru, kepuasan ibu bapa, dana pembangunan (RM 50 juta sebulan, had RM 250 juta).
   Tindakan: sekolah daif (3 bulan), rekrut guru, pembelajaran digital, kurangkan beban tugas guru.
   Dasar: pentaksiran (bilik darjah / peperiksaan awam), bahasa pengantar Sains & Matematik (BM / dwibahasa / Inggeris).
   Isu: sekolah daif tular, buli di asrama, kebocoran soalan. Akibat: guru < 30 = protes kesatuan (KPI −3); ibu bapa < 30 = populariti −2.
   ANDAIAN: semua nilai ialah anggaran permainan; dasar dipermudahkan untuk permainan dan tidak menyatakan pendirian.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var KM = root.MyPolitikKementerian || (typeof require === 'function' ? require('./kementerian.js') : null);
  var api = factory(KM);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKPM = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (KM) {
  'use strict';
  return KM.cipta({
    kunci: 'kpm', tab: '📚 Pejabat KPM', pejabat: 'Pejabat KPM', portfolio: /^Menteri Pendidikan$/, ralat: 'Hanya Menteri Pendidikan.',
    meter: {
      kualiti: { nama: 'Kualiti pendidikan', awal: 58, min: 0, maks: 100, asas: 55, alir: 0.15, bahaya: function (v) { return v < 35; } },
      guru: { nama: 'Kepuasan guru', awal: 47, min: 0, maks: 100, asas: 48, alir: 0.2, bahaya: function (v) { return v < 30; } },
      ibubapa: { nama: 'Kepuasan ibu bapa', awal: 55, min: 0, maks: 100, asas: 52, alir: 0.2, bahaya: function (v) { return v < 30; } }
    },
    sasaran: function (k, m) { return k === 'kualiti' ? Math.round((m.guru - 50) * 0.2) : 0; },   // guru yang gembira mengajar lebih baik
    dana: { awal: 120, bulan: 50, had: 250 },
    tindakan: [
      { id: 'sekolah', ikon: '🏚️', nama: 'Baik pulih sekolah daif', kos: 40, siap: 3, kesan: { ibubapa: 6, kualiti: 2 } },
      { id: 'guru', ikon: '👩‍🏫', nama: 'Rekrut guru baharu', kos: 35, kesan: { guru: 6, kualiti: 3 } },
      { id: 'digital', ikon: '💻', nama: 'Pembelajaran digital', kos: 30, kesan: { kualiti: 4, ibubapa: 2 } },
      { id: 'beban', ikon: '📋', nama: 'Kurangkan beban tugas guru', kos: 10, kesan: { guru: 5 } }
    ],
    dasar: {
      pentaksiran: { nama: 'Pentaksiran', ikon: '📝', lalai: 'pbd', pilihan: [
        { id: 'pbd', label: 'Pentaksiran bilik darjah' },
        { id: 'awam', label: 'Peperiksaan awam', sas: { ibubapa: 6, guru: -4, kualiti: 1 } }] },
      bahasa: { nama: 'Bahasa pengantar Sains & Matematik', ikon: '🔤', lalai: 'dwi', pilihan: [
        { id: 'bm', label: 'Bahasa Melayu', sas: { guru: 2, kualiti: -1 } },
        { id: 'dwi', label: 'Dwibahasa' },
        { id: 'bi', label: 'Bahasa Inggeris', sas: { kualiti: 2, guru: -4 }, kejut: { akar: -2 } }] }
    },
    isuPeluang: 0.25,
    isu: {
      daif: { ikon: '🗞️', nama: 'Video sekolah daif tular di media sosial', abai: { ibubapa: -3 }, pilihan: [
        { id: 'kecemasan', ikon: '🔨', label: 'Peruntukan kecemasan', kos: 15, kesan: { ibubapa: 4 }, mesej: 'Peruntukan kecemasan diluluskan: sekolah dibaiki segera.' },
        { id: 'siasat', ikon: '🔍', label: 'Siasatan dan laporan', peluang: 0.6, kesan: {}, gagal: { pop: -2 }, mesej: 'Siasatan diarahkan; isu reda.', mesejGagal: 'Siasatan diarahkan, tetapi media terus mengkritik.' },
        { id: 'abai', ikon: '🙈', label: 'Abaikan', kesan: { ibubapa: -5, pop: -2 }, mesej: 'Isu diabaikan: ibu bapa kecewa.' }] },
      buli: { ikon: '😢', nama: 'Kes buli di asrama sekolah mencetuskan kemarahan', abai: { ibubapa: -3 }, pilihan: [
        { id: 'tegas', ikon: '⚖️', label: 'Tindakan tegas dan garis panduan baharu', kos: 10, kesan: { ibubapa: 5, guru: -2 }, mesej: 'Garis panduan anti-buli baharu diumumkan.' },
        { id: 'kaunselor', ikon: '🧑‍⚕️', label: 'Tambah kaunselor sekolah', kos: 20, kesan: { ibubapa: 3, kualiti: 1 }, mesej: 'Kaunselor tambahan ditempatkan di asrama.' },
        { id: 'abai', ikon: '🙈', label: 'Serahkan kepada sekolah', kesan: { ibubapa: -5, pop: -2 }, mesej: 'Ibu bapa kecewa dengan respons kementerian.' }] },
      bocor: { ikon: '📄', nama: 'Kebocoran soalan peperiksaan', abai: { ibubapa: -2, kualiti: -1 }, pilihan: [
        { id: 'ulang', ikon: '🔁', label: 'Peperiksaan semula', kos: 25, kesan: { kualiti: 2 }, gagal: {}, mesej: 'Peperiksaan semula diadakan.' },
        { id: 'polis', ikon: '👮', label: 'Laporan polis dan siasatan', peluang: 0.5, kesan: { ibubapa: 3 }, gagal: { ibubapa: -3, pop: -1 }, mesej: 'Dalang kebocoran ditangkap.', mesejGagal: 'Siasatan buntu: ibu bapa marah.' }] }
    },
    akibat: [
      { meter: 'guru', bawah: 30, kesan: { rating: -3 }, mesej: 'Kesatuan guru mengadakan protes (KPI −3).' },
      { meter: 'ibubapa', bawah: 30, kesan: { pop: -2 }, mesej: 'Ibu bapa tidak puas hati dengan sistem pendidikan (populariti −2).' }
    ]
  });
});
/* js/kkm.js */
;/* ==========================================================================
   Nusa Politik — js/kkm.js   (v13.78)
   Modul Kementerian Kesihatan (takrif untuk enjin generik js/kementerian.js), mockup dipersetujui.
   p.kkm: kapasiti hospital awam, kepuasan petugas kesihatan, indeks kesihatan awam, dana kesihatan (RM 60 juta sebulan, had RM 300 juta).
   Tindakan: lantik tetap doktor kontrak, tambah katil & klinik (4 bulan), naik taraf peralatan, kempen kesihatan awam.
   Dasar: caj hospital awam (kekal RM1 / caj bersasar / insurans kesihatan nasional), cukai minuman bergula (tiada / ada).
   Isu: wabak denggi, penyakit pernafasan (peluang kawalan ikut kapasiti), kesesakan zon kecemasan.
   Akibat: petugas < 30 = mogok doktor kontrak (KPI −4); kesihatan awam < 40 = populariti −2.
   ANDAIAN: semua nilai ialah anggaran permainan; isu dan wabak ialah label simulasi.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var KM = root.MyPolitikKementerian || (typeof require === 'function' ? require('./kementerian.js') : null);
  var api = factory(KM);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKKM = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (KM) {
  'use strict';
  return KM.cipta({
    kunci: 'kkm', tab: '🏥 Pejabat KKM', pejabat: 'Pejabat KKM', portfolio: /^Menteri Kesihatan$/, ralat: 'Hanya Menteri Kesihatan.',
    meter: {
      kapasiti: { nama: 'Kapasiti hospital awam', awal: 52, min: 0, maks: 100, asas: 48, alir: 0.15, bahaya: function (v) { return v < 30; } },
      petugas: { nama: 'Kepuasan petugas kesihatan', awal: 38, min: 0, maks: 100, asas: 40, alir: 0.2, bahaya: function (v) { return v < 30; } },
      kesihatan: { nama: 'Indeks kesihatan awam', awal: 61, min: 0, maks: 100, asas: 58, alir: 0.15, bahaya: function (v) { return v < 40; } }
    },
    sasaran: function (k, m) { return k === 'kesihatan' ? Math.round((m.kapasiti - 50) * 0.15) : 0; },   // hospital yang lapang = rawatan lebih baik
    dana: { awal: 140, bulan: 60, had: 300 },
    tindakan: [
      { id: 'doktor', ikon: '👨‍⚕️', nama: 'Lantik tetap doktor kontrak', kos: 40, kesan: { petugas: 8 } },
      { id: 'katil', ikon: '🏥', nama: 'Tambah katil & klinik', kos: 50, siap: 4, kesan: { kapasiti: 10 } },
      { id: 'peralatan', ikon: '🔬', nama: 'Naik taraf peralatan', kos: 30, kesan: { kapasiti: 4 } },
      { id: 'kempen', ikon: '📣', nama: 'Kempen kesihatan awam', kos: 15, kesan: { kesihatan: 4 } }
    ],
    dasar: {
      caj: { nama: 'Caj hospital awam', ikon: '💳', lalai: 'rm1', pilihan: [
        { id: 'rm1', label: 'Kekal RM1' },
        { id: 'sasar', label: 'Caj bersasar', dana: 15, kejut: { pop: -3 } },
        { id: 'insurans', label: 'Insurans kesihatan nasional', dana: 25, sas: { kapasiti: 8 }, kejut: { pop: -5 } }] },
      gula: { nama: 'Cukai minuman bergula', ikon: '🥤', lalai: 'tiada', pilihan: [
        { id: 'tiada', label: 'Tiada' },
        { id: 'ada', label: 'Ada', dana: 5, sas: { kesihatan: 5 }, kejut: { pop: -2 } }] }
    },
    isuPeluang: 0.25,
    isu: {
      denggi: { ikon: '🦟', nama: 'Kes denggi meningkat mendadak di beberapa negeri', abai: { kesihatan: -4 }, pilihan: [
        { id: 'operasi', ikon: '🧪', label: 'Operasi kawalan wabak', kos: 30, peluang: 'kapasiti', kekalJikaGagal: true, kesan: { ip: 15, kesihatan: 2 }, gagal: {}, mesej: 'Operasi kawalan berjaya: wabak denggi terkawal.', mesejGagal: 'Operasi kawalan belum berjaya: wabak masih merebak.' },
        { id: 'nasihat', ikon: '📢', label: 'Nasihat awam sahaja', peluang: 0.3, kekalJikaGagal: true, kesan: {}, gagal: { pop: -1 }, mesej: 'Wabak reda dengan sendirinya.', mesejGagal: 'Nasihat awam tidak cukup: wabak masih merebak.' }] },
      pernafasan: { ikon: '😷', nama: 'Penularan penyakit pernafasan di sekolah dan pejabat', abai: { kesihatan: -3, kapasiti: -2 }, pilihan: [
        { id: 'operasi', ikon: '💉', label: 'Kempen vaksinasi segera', kos: 35, peluang: 'kapasiti', kekalJikaGagal: true, kesan: { ip: 15, kesihatan: 3 }, gagal: {}, mesej: 'Kempen vaksinasi berjaya mengawal penularan.', mesejGagal: 'Kempen vaksinasi belum mencapai sasaran.' },
        { id: 'nasihat', ikon: '📢', label: 'Nasihat pakai pelitup', peluang: 0.35, kekalJikaGagal: true, kesan: {}, gagal: { pop: -1 }, mesej: 'Penularan reda.', mesejGagal: 'Penularan berterusan.' }] },
      sesak: { ikon: '🚑', nama: 'Video kesesakan zon kecemasan hospital tular', abai: { petugas: -2 }, pilihan: [
        { id: 'tambah', ikon: '🛏️', label: 'Buka wad sementara', kos: 20, kesan: { kapasiti: 3, petugas: 2 }, mesej: 'Wad sementara dibuka untuk mengurangkan kesesakan.' },
        { id: 'syif', ikon: '⏱️', label: 'Tambah syif petugas', kesan: { kapasiti: 2, petugas: -4 }, mesej: 'Syif tambahan diarahkan; petugas keletihan.' }] }
    },
    akibat: [
      { meter: 'petugas', bawah: 30, kesan: { rating: -4 }, mesej: 'Doktor kontrak mengadakan mogok (KPI −4).' },
      { meter: 'kesihatan', bawah: 40, kesan: { pop: -2 }, mesej: 'Rakyat bimbang tentang tahap kesihatan awam (populariti −2).' }
    ]
  });
});
/* js/ke.js */
;/* ==========================================================================
   Nusa Politik — js/ke.js   (v13.79)
   Modul Kementerian Ekonomi (takrif untuk enjin generik js/kementerian.js), mockup dipersetujui.
   p.ke: pertumbuhan KDNK (%), kadar pengangguran (%), keyakinan pelabur, jurang pendapatan (lebih rendah lebih baik),
   dana inisiatif (RM 40 juta sebulan, had RM 200 juta).
   Fokus ekonomi: pertumbuhan / seimbang / agihan saksama. Inisiatif: zon ekonomi khas (6 bulan), subsidi upah graduan,
   pelan peralihan tenaga, program usahawan B40. Isu: kemelesetan global (pakej rangsangan / disiplin fiskal), pemberhentian
   pekerja, penarafan kredit diturunkan.
   Akibat: pengangguran > 5% = KPI −3, populariti −2; jurang > 60 = populariti −1; KDNK mengalir ke populariti (KDNK − 3).
   Sambungan: KDNK menambah hasil MOF (hasilKDNK); pakej rangsangan menolak rizab MOF.
   ANDAIAN: semua nilai ialah anggaran permainan; krisis ialah label simulasi.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var KM = root.MyPolitikKementerian || (typeof require === 'function' ? require('./kementerian.js') : null);
  var api = factory(KM);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKE = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (KM) {
  'use strict';
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var api = KM.cipta({
    kunci: 'ke', tab: '📈 Pejabat Ekonomi', pejabat: 'Pejabat Ekonomi', portfolio: /^Menteri Ekonomi$/, ralat: 'Hanya Menteri Ekonomi.',
    meter: {
      kdnk: { nama: 'Pertumbuhan KDNK', awal: 4.2, min: -5, maks: 10, desimal: 1, unit: '%', asas: 4.0, alir: 0.25, isi: function (v) { return (v + 2) * 10; }, bahaya: function (v) { return v < 2; }, nota: 'sasaran 4–5%' },
      pengangguran: { nama: 'Kadar pengangguran', awal: 3.6, min: 1, maks: 15, desimal: 1, unit: '%', asas: 3.6, alir: 0.25, isi: function (v) { return v * 10; }, bahaya: function (v) { return v > 5; } },
      pelabur: { nama: 'Keyakinan pelabur', awal: 57, min: 0, maks: 100, asas: 55, alir: 0.2, bahaya: function (v) { return v < 35; } },
      jurang: { nama: 'Jurang pendapatan', awal: 48, min: 0, maks: 100, asas: 48, alir: 0.15, bahaya: function (v) { return v > 60; }, nota: 'lebih rendah lebih baik' }
    },
    sasaran: function (k, m) {
      if (k === 'pengangguran') { return -(m.kdnk - 4) * 0.3; }                       // ekonomi berkembang = lebih banyak kerja
      if (k === 'pelabur') { return Math.round((m.kdnk - 4) * 3); }
      return 0;
    },
    dana: { awal: 80, bulan: 40, had: 200 },
    tindakan: [
      { id: 'zon', ikon: '🏭', nama: 'Zon ekonomi khas', kos: 60, siap: 6, kesan: { kdnk: 0.4, pengangguran: -0.4, pelabur: 6 } },
      { id: 'upah', ikon: '💼', nama: 'Subsidi upah graduan', kos: 30, kesan: { pengangguran: -0.3 } },
      { id: 'tenaga', ikon: '⚡', nama: 'Pelan peralihan tenaga', kos: 40, kesan: { pelabur: 8, kdnk: -0.1 } },
      { id: 'b40', ikon: '🤝', nama: 'Program usahawan B40', kos: 25, kesan: { jurang: -4, akar: 2 } }
    ],
    dasar: {
      fokus: { nama: 'Fokus ekonomi', ikon: '🧭', lalai: 'seimbang', pilihan: [
        { id: 'tumbuh', label: 'Pertumbuhan', sas: { kdnk: 0.3, pelabur: 5, jurang: 6 } },
        { id: 'seimbang', label: 'Pendekatan seimbang' },
        { id: 'agihan', label: 'Agihan saksama', sas: { jurang: -6, kdnk: -0.2, pelabur: -3 }, kejut: { akar: 2 } }] }
    },
    isuPeluang: 0.2,
    isu: {
      meleset: { ikon: '🌍', nama: 'Kemelesetan ekonomi global', tamat: 3, abai: { kdnk: -0.5 }, pilihan: [
        { id: 'rangsangan', ikon: '💰', label: 'Pakej rangsangan', kesan: { kdnk: 0.8, pengangguran: -0.3, pelabur: -3, rizab: 2.0 }, mesej: 'Pakej rangsangan diumumkan untuk menahan kemelesetan.' },
        { id: 'disiplin', ikon: '📉', label: 'Disiplin fiskal', kesan: { pelabur: 6, pengangguran: 0.4, pop: -3 }, mesej: 'Kerajaan memilih disiplin fiskal; pelabur yakin, rakyat terkesan.' }] },
      buang: { ikon: '🏢', nama: 'Syarikat besar mengumumkan pemberhentian ribuan pekerja', tamat: 3, abai: { pengangguran: 0.2 }, pilihan: [
        { id: 'latih', ikon: '🎓', label: 'Geran latihan semula', kos: 20, kesan: { pengangguran: -0.3 }, mesej: 'Geran latihan semula disediakan untuk pekerja terjejas.' },
        { id: 'insentif', ikon: '🤝', label: 'Insentif kekalkan pekerja', kos: 30, kesan: { pengangguran: -0.2, pelabur: 2 }, mesej: 'Insentif diberi supaya syarikat mengekalkan pekerja.' }] },
      kredit: { ikon: '📊', nama: 'Agensi penarafan menurunkan prospek kredit negara', tamat: 3, abai: { pelabur: -3 }, pilihan: [
        { id: 'pelan', ikon: '📑', label: 'Umumkan pelan fiskal sederhana', kesan: { pelabur: 5, pop: -1 }, mesej: 'Pelan fiskal jangka sederhana diumumkan.' },
        { id: 'jelajah', ikon: '✈️', label: 'Jelajah pelabur antarabangsa', kos: 20, kesan: { pelabur: 4 }, mesej: 'Jelajah pelabur meyakinkan pasaran.' }] }
    },
    akibat: [
      { meter: 'pengangguran', atas: 5, kesan: { rating: -3, pop: -2 }, mesej: 'Pengangguran melebihi 5%: rakyat resah (KPI −3, populariti −2).' },
      { meter: 'jurang', atas: 60, kesan: { pop: -1 }, mesej: 'Jurang pendapatan melebar (populariti −1).' }
    ],
    bulanan: function (m, p, ctx) { ctx.d.pop = (ctx.d.pop || 0) + clamp(Math.round(m.kdnk - 3), -2, 2); }   // KDNK mengalir ke populariti
  });
  /** Tambahan hasil MOF (RM bilion sebulan) daripada pertumbuhan KDNK (dipanggil oleh mof.js). */
  api.hasilKDNK = function (p) { return p && p.ke && typeof p.ke.kdnk === 'number' ? Math.round((p.ke.kdnk - 4) * 1) / 10 : 0; };
  return api;
});
/* js/kpkt.js */
;/* ==========================================================================
   Nusa Politik — js/kpkt.js   (v13.80)
   Modul Kementerian Perumahan dan Kerajaan Tempatan (takrif untuk enjin generik js/kementerian.js), mockup dipersetujui.
   Nama rasmi sejak keputusan Kabinet 13 Disember 2023 (dahulu "Pembangunan Kerajaan Tempatan"; nama lama masih diterima
   untuk simpanan lama). PPR bandar diuruskan di sini (bukan KKDW).
   p.kpkt: kepuasan perumahan bandar (urbanHousingSatisfaction), perkhidmatan PBT, kesiapsiagaan bomba,
   dana (RM 60 juta sebulan, had RM 300 juta).
   Tindakan: bina PPR baharu (6 bulan), penyelenggaraan PPR, kebersihan & kutipan sampah PBT, balai bomba baharu (4 bulan).
   Dasar: sewa PPR (rendah / sewa-beli / bersasar), ahli majlis PBT (dilantik / pilihan raya kerajaan tempatan: suis dasar sahaja).
   Isu: lif PPR rosak, banjir kilat, kebakaran kawasan perindustrian, kontraktor PPR lari.
   Akibat: perumahan bandar < 30 = populariti −2; PBT < 30 = KPI −3; bomba < 35 = KPI −2.
   ANDAIAN: semua nilai ialah anggaran permainan; isu ialah label simulasi; dasar PBT dipermudahkan dan tidak menyatakan pendirian.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var KM = root.MyPolitikKementerian || (typeof require === 'function' ? require('./kementerian.js') : null);
  var api = factory(KM);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKPKT = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (KM) {
  'use strict';
  return KM.cipta({
    kunci: 'kpkt', tab: '🏙️ Pejabat KPKT', pejabat: 'Pejabat KPKT', portfolio: /^Menteri (Perumahan dan Kerajaan Tempatan|Pembangunan Kerajaan Tempatan)$/, ralat: 'Hanya Menteri Perumahan dan Kerajaan Tempatan.',
    meter: {
      urbanHousingSatisfaction: { nama: 'Kepuasan perumahan bandar (PPR)', awal: 44, min: 0, maks: 100, asas: 45, alir: 0.2, bahaya: function (v) { return v < 30; } },
      pbt: { nama: 'Perkhidmatan PBT', awal: 51, min: 0, maks: 100, asas: 50, alir: 0.2, bahaya: function (v) { return v < 30; } },
      bomba: { nama: 'Kesiapsiagaan bomba', awal: 57, min: 0, maks: 100, asas: 55, alir: 0.15, bahaya: function (v) { return v < 35; } }
    },
    dana: { awal: 150, bulan: 60, had: 300 },
    tindakan: [
      { id: 'ppr', ikon: '🏢', nama: 'Bina PPR baharu', kos: 80, siap: 6, kesan: { urbanHousingSatisfaction: 12, pop: 2 } },
      { id: 'selenggara', ikon: '🔧', nama: 'Penyelenggaraan PPR', kos: 15, kesan: { urbanHousingSatisfaction: 4 } },
      { id: 'bersih', ikon: '🧹', nama: 'Kebersihan & kutipan sampah PBT', kos: 20, kesan: { pbt: 5 } },
      { id: 'balai', ikon: '🚒', nama: 'Balai bomba baharu', kos: 40, siap: 4, kesan: { bomba: 10 } }
    ],
    dasar: {
      sewa: { nama: 'Sewa PPR', ikon: '🏠', lalai: 'rendah', pilihan: [
        { id: 'rendah', label: 'Sewa rendah' },
        { id: 'sewabeli', label: 'Sewa-beli', dana: -10, sas: { urbanHousingSatisfaction: 6 } },
        { id: 'sasar', label: 'Sewa bersasar', dana: 10, sas: { urbanHousingSatisfaction: -6 }, kejut: { pop: -2 } }] },
      majlis: { nama: 'Ahli majlis PBT', ikon: '🗳️', lalai: 'lantik', pilihan: [
        { id: 'lantik', label: 'Dilantik' },
        { id: 'undi', label: 'Pilihan raya kerajaan tempatan', sas: { pbt: 4 }, kejut: { pop: 2, akar: -2 } }] }
    },
    isuPeluang: 0.25,
    isu: {
      lif: { ikon: '🛗', nama: 'Lif PPR rosak tiga bulan, warga emas terpaksa naik tangga', abai: { urbanHousingSatisfaction: -3 }, pilihan: [
        { id: 'baiki', ikon: '🔧', label: 'Baiki segera', kos: 12, kesan: { urbanHousingSatisfaction: 4 }, mesej: 'Lif PPR dibaiki segera.' },
        { id: 'hitam', ikon: '📝', label: 'Senarai hitam kontraktor', peluang: 0.7, kesan: { rating: 2 }, gagal: { rating: -2 }, mesej: 'Kontraktor penyelenggaraan disenarai hitam.', mesejGagal: 'Kontraktor disenarai hitam, tetapi menyaman kementerian.' },
        { id: 'serah', ikon: '🙈', label: 'Serah kepada pengurusan bangunan', kesan: { urbanHousingSatisfaction: -4, pop: -2 }, mesej: 'Penduduk PPR kecewa dengan respons kementerian.' }] },
      banjir: { ikon: '🌧️', nama: 'Banjir kilat melanda pusat bandar selepas hujan lebat', abai: { pbt: -3 }, pilihan: [
        { id: 'longkang', ikon: '🚧', label: 'Naik taraf sistem longkang', kos: 25, kesan: { pbt: 5 }, mesej: 'Projek naik taraf longkang dimulakan.' },
        { id: 'pam', ikon: '💧', label: 'Pam air sementara', kos: 8, kesan: { pbt: 2 }, mesej: 'Pam sementara dipasang di kawasan rendah.' }] },
      kebakaran: { ikon: '🔥', nama: 'Kebakaran besar di kawasan perindustrian', abai: { bomba: -2 }, pilihan: [
        { id: 'siasat', ikon: '🔍', label: 'Siasatan dan penguatkuasaan', kos: 10, kesan: { bomba: 4, rating: 1 }, mesej: 'Siasatan punca kebakaran dan penguatkuasaan premis dijalankan.' },
        { id: 'aset', ikon: '🚒', label: 'Tambah jentera bomba', kos: 30, kesan: { bomba: 7 }, mesej: 'Jentera bomba tambahan dibeli.' }] },
      lari: { ikon: '🏗️', nama: 'Kontraktor PPR melarikan diri, projek terbengkalai', abai: { urbanHousingSatisfaction: -3 }, pilihan: [
        { id: 'ambil', ikon: '🏗️', label: 'Lantik kontraktor penyelamat', kos: 30, kesan: { urbanHousingSatisfaction: 5 }, mesej: 'Kontraktor penyelamat dilantik untuk menyiapkan projek.' },
        { id: 'saman', ikon: '⚖️', label: 'Saman kontraktor asal', peluang: 0.5, kesan: { rating: 2 }, gagal: { urbanHousingSatisfaction: -3 }, mesej: 'Mahkamah memihak kepada kementerian.', mesejGagal: 'Kes berlarutan; pembeli rumah terus menunggu.' }] }
    },
    akibat: [
      { meter: 'urbanHousingSatisfaction', bawah: 30, kesan: { pop: -2 }, mesej: 'Penduduk bandar tidak puas hati dengan perumahan awam (populariti −2).' },
      { meter: 'pbt', bawah: 30, kesan: { rating: -3 }, mesej: 'Aduan terhadap PBT melimpah (KPI −3).' },
      { meter: 'bomba', bawah: 35, kesan: { rating: -2 }, mesej: 'Kesiapsiagaan bomba rendah dipersoalkan (KPI −2).' }
    ]
  });
});
/* js/kbs.js */
;/* ==========================================================================
   Nusa Politik — js/kbs.js   (v17.35, baris 248, mockup v17-menteri-belia-sukan dipersetujui)
   Pejabat Menteri Belia dan Sukan (takrif untuk js/kementerian.js) serta bidaan dan temasya sukan.
     Temasya: Sukan SEA (tahun ganjil, bulan 12), Sukan Asia (2030, 2034 ...; bulan 9), Olimpik (2028, 2032 ...; bulan 8).
     Bidaan sekali setiap 2 tahun; menang = majlis 3 tahun kemudian (Sukan SEA dan Sukan Asia: tahun temasya berikutnya selepas 3 tahun).
   State p.kbs (meter), p.kbsT = { bida:{ id, i }, majlis:[{ id, tahun }], sasar:{ id, tahun, n }, hasil:[{ id, tahun, e, p, g, ked, ok }] }.
   ANDAIAN: pingat, kedudukan dan peluang ialah simulasi, bukan rekod sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var KM = root.MyPolitikKementerian || (typeof require === 'function' ? require('./kementerian.js') : null), api = factory(KM, root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKBS = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (KM, root) {
  'use strict';
  function S() { return root.MyPolitikSave || (typeof require === 'function' ? require('./save.js') : null); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  var M = function (nama, awal) { return { nama: nama, awal: awal, min: 0, maks: 100, asas: 50, alir: 0.12, bahaya: function (v) { return v < 30; } }; };
  var api = KM.cipta({
    kunci: 'kbs', tab: '⚽ Pejabat KBS', pejabat: 'Pejabat KBS', portfolio: /^Menteri Belia dan Sukan$/, ralat: 'Hanya Menteri Belia dan Sukan.',
    meter: { sukan: M('Prestasi sukan', 50), belia: M('Pembangunan belia', 52), atlet: M('Kebajikan atlet', 47), urus: M('Tadbir urus persatuan', 55) },
    sasaran: function (k, m) { return k === 'sukan' ? Math.round((m.atlet - 50) * 0.2 + (m.urus - 50) * 0.1) : 0; },
    dana: { awal: 60, bulan: 15, had: 320 },
    tindakan: [
      { id: 'kem', ikon: '🎓', nama: 'Kem kepimpinan belia kebangsaan', kos: 6, kesan: { belia: 4 } },
      { id: 'kerja', ikon: '💼', nama: 'Program kerja belia', kos: 10, kesan: { belia: 5, akar: 1 } },
      { id: 'pusat', ikon: '🏟️', nama: 'Naik taraf pusat latihan sukan', kos: 25, siap: 6, kesan: { sukan: 8, atlet: 2 } },
      { id: 'elaun', ikon: '🏅', nama: 'Naikkan elaun atlet', kos: 8, kesan: { atlet: 6 } },
      { id: 'audit', ikon: '🔎', nama: 'Audit persatuan sukan', kos: 3, kesan: { urus: 6, sukan: -1 } }
    ],
    dasar: { fokus: { nama: 'Fokus kementerian', ikon: '🧭', lalai: 'seimbang', pilihan: [{ id: 'podium', label: 'Sukan prestasi tinggi', sas: { sukan: 8, belia: -6 } }, { id: 'seimbang', label: 'Seimbang' }, { id: 'rakyat', label: 'Sukan untuk semua', sas: { belia: 8, sukan: -4 }, kejut: { akar: 1 } }] } },
    isuPeluang: 0.17,
    isu: {
      doping: { ikon: '🔬', nama: 'Ujian doping atlet negara positif', tamat: 2, abai: { urus: -4 }, pilihan: [{ id: 'siasat', ikon: '🔬', label: 'Siasat secara bebas', kos: 2, kesan: { urus: 6, sukan: -3 }, mesej: 'Siasatan bebas bermula.' }, { id: 'bela', ikon: '🛡️', label: 'Pertahankan atlet', peluang: 0.55, kesan: { atlet: 5, sukan: 2 }, gagal: { reputasi: -4, urus: -5 }, mesej: 'Atlet terbukti bersih.', mesejGagal: 'Ujian kedua juga positif. Anda dikritik.' }, { id: 'gantung', ikon: '🚫', label: 'Gantung serta-merta', kesan: { reputasi: 2, atlet: -5 }, mesej: 'Atlet digantung sementara.' }] },
      rasuah: { ikon: '💼', nama: 'Persatuan sukan didakwa menyeleweng dana', tamat: 2, abai: { urus: -5, pop: -1 }, pilihan: [{ id: 'serah', ikon: '📁', label: 'Serahkan kepada SPRM', kesan: { urus: 7, sukan: -2, reputasi: 1 }, mesej: 'Fail diserahkan kepada SPRM.' }, { id: 'dalam', ikon: '🤐', label: 'Selesaikan secara dalaman', peluang: 0.4, kesan: { urus: 2 }, gagal: { reputasi: -4, urus: -6 }, mesej: 'Pengurusan persatuan ditukar.', mesejGagal: 'Cerita itu bocor kepada media.' }] },
      tarik: { ikon: '🎽', nama: 'Atlet utama mahu menarik diri', tamat: 2, abai: { sukan: -4 }, pilihan: [{ id: 'jumpa', ikon: '💬', label: 'Jumpa dan dengar masalahnya', kos: 1, kesan: { atlet: 4, sukan: 1 }, mesej: 'Atlet itu kembali berlatih.' }, { id: 'ganti', ikon: '🔄', label: 'Panggil atlet muda', kesan: { belia: 3, sukan: -2 }, mesej: 'Atlet muda diberi peluang.' }] },
      konflik: { ikon: '⚔️', nama: 'Persatuan sukan berpecah dua', tamat: 2, abai: { urus: -3, sukan: -1 }, pilihan: [{ id: 'tengah', ikon: '🤝', label: 'Jadi orang tengah', peluang: 0.6, kesan: { urus: 6 }, gagal: { urus: -3 }, mesej: 'Kedua-dua pihak berdamai.', mesejGagal: 'Rundingan gagal.' }, { id: 'pilih', ikon: '🗳️', label: 'Arahkan pemilihan semula', kesan: { urus: 4, sukan: -2 }, mesej: 'Pemilihan semula diadakan.' }] },
      hutang: { ikon: '💸', nama: 'Persatuan sukan kehabisan wang', tamat: 2, abai: { atlet: -3, sukan: -2 }, pilihan: [{ id: 'bantu', ikon: '💰', label: 'Beri dana kecemasan', kos: 8, kesan: { atlet: 4, sukan: 1 }, mesej: 'Dana kecemasan disalurkan.' }, { id: 'taja', ikon: '🏢', label: 'Cari penaja swasta', peluang: 0.55, kesan: { atlet: 3, urus: 2 }, gagal: { atlet: -3 }, mesej: 'Penaja swasta bersetuju.', mesejGagal: 'Tiada penaja berminat.' }] },
      ganas: { ikon: '⚽', nama: 'Penyokong bola sepak bergaduh di stadium', tamat: 2, abai: { pop: -2 }, pilihan: [{ id: 'kosong', ikon: '🏟️', label: 'Main tanpa penonton sebulan', kesan: { urus: 4, akar: -1 }, mesej: 'Perlawanan diadakan tanpa penonton.' }, { id: 'didik', ikon: '📣', label: 'Kempen penyokong berhemah', kos: 3, kesan: { belia: 3, urus: 1 }, mesej: 'Kelab penyokong menyertai kempen.' }] }
    },
    akibat: [{ meter: 'urus', bawah: 30, kesan: { rating: -2 }, mesej: 'Persatuan sukan tidak terurus (KPI −2).' }, { meter: 'belia', bawah: 30, kesan: { pop: -1 }, mesej: 'Belia kecewa dengan kerajaan (populariti −1).' }]
  });
  /* ---------- Temasya ---------- */
  var T = api.TEMASYA = {
    esukan: { ikon: '🎮', nama: 'Kejohanan e-sukan dunia', kos: 15, peluang: 70, kesan: { belia: 8 }, rep: 2 }, maraton: { ikon: '🏃', nama: 'Maraton antarabangsa', kos: 8, peluang: 85, kesan: { belia: 4 }, rep: 1 },
    sea: { ikon: '🥇', nama: 'Sukan SEA', kos: 90, peluang: 52, kesan: { sukan: 6, belia: 4 }, rep: 5, bulan: 12, sah: function (t) { return t % 2 === 1; }, asas: [30, 95], negara: 11 }, asia: { ikon: '🌏', nama: 'Sukan Asia', kos: 300, peluang: 18, kesan: { sukan: 10, belia: 6 }, rep: 8, bulan: 9, sah: function (t) { return t >= 2026 && (t - 2026) % 4 === 0; }, asas: [2, 14], negara: 45 }
  };
  var OLIM = { ikon: '🏅', nama: 'Olimpik', bulan: 8, sah: function (t) { return t >= 2028 && (t - 2028) % 4 === 0; }, asas: [0, 3], negara: 200 };
  function takrif(id) { return id === 'olimpik' ? OLIM : T[id]; }
  function X(p) { var x = p && p.kbsT && typeof p.kbsT === 'object' ? salin(p.kbsT) : {}; x.majlis = x.majlis || []; x.hasil = x.hasil || []; x.sasar = x.sasar || {}; return x; }
  function peluang(p, id) { var m = api.get(p), b = T[id]; return Math.round(clamp(b.peluang + (m.sukan - 50) * 0.4 + (m.urus - 50) * 0.3, 5, 95)); }
  function semakBida(p, id) { var x = X(p), b = T[id]; if (!b) { return 'Pilihan tidak sah.'; } if (!api.aktif(p)) { return api.def.ralat; } if (x.bida && idx(p) - x.bida.i < 24) { return 'Bidaan seterusnya dalam ' + (24 - idx(p) + x.bida.i) + ' bulan.'; } return api.get(p).dana < b.kos ? 'Dana tidak cukup.' : (Number(p.ap) || 0) < 2 ? 'AP tidak mencukupi.' : ''; }
  function bida(id, o) {
    var p = S().loadPlayer(), e = semakBida(p, id); if (e) { return gagal(e); } var x = X(p), m = api.get(p), b = T[id], ok = ((o && o.rng) || Math.random)() * 100 < peluang(p, id), t = (parseInt(p.tahun, 10) || 0) + 3; if (b.sah) { while (!b.sah(t)) { t++; } }
    x.bida = { id: id, i: idx(p) }; if (ok) { m.dana -= b.kos; x.majlis.push({ id: id, tahun: t }); } else { m.dana -= Math.round(b.kos * 0.1); } var r = S().applyEffects(ok ? { ap: -2, reputasi: 1 } : { ap: -2 }, { kiraTindakan: true, patch: { kbs: m, kbsT: x }, log: { tindakan: 'kbs_bida', nama: 'Bidaan: ' + b.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, menang: ok, mesej: ok ? 'Malaysia menang bidaan ' + b.nama + ' ' + t + '!' : 'Bidaan ' + b.nama + ' kalah. Hanya 10% kos digunakan.' } : gagal(r);
  }
  /** Temasya seterusnya: { id, tahun, bulan }. */
  function seterusnya(p) { var i = idx(p), l = []; ['sea', 'asia', 'olimpik'].forEach(function (id) { var z = takrif(id), t = parseInt(p.tahun, 10); while (!z.sah(t) || t * 12 + z.bulan < i) { t++; } l.push({ id: id, tahun: t, bulan: z.bulan, i: t * 12 + z.bulan }); }); return l.sort(function (a, b) { return a.i - b.i; })[0]; }
  function jangkaEmas(p, id, tahun) { var z = takrif(id), m = api.get(p), tuan = X(p).majlis.some(function (q) { return q.id === id && q.tahun === tahun; }); return z.asas[0] + (z.asas[1] - z.asas[0]) * Math.pow(clamp(m.sukan, 0, 100) / 100, 1.3) * (tuan ? 1.3 : 1); }
  function pilihanSasar(p) { var n = seterusnya(p), e = Math.max(1, Math.round(jangkaEmas(p, n.id, n.tahun))); return { temasya: n, l: [{ id: 'rendah', n: Math.max(1, Math.round(e * 0.7)), rep: 2 }, { id: 'tepat', n: Math.max(1, e), rep: 4 }, { id: 'tinggi', n: Math.max(2, Math.ceil(e * 1.25)), rep: 7 }] }; }
  function semakSasar(p) { var n = seterusnya(p), x = X(p); return !api.aktif(p) ? api.def.ralat : n.i - idx(p) > 12 ? 'Dibuka 12 bulan sebelum temasya.' : x.sasar.id === n.id && x.sasar.tahun === n.tahun ? 'Sasaran sudah ditetapkan.' : ''; }
  function sasar(id) { var p = S().loadPlayer(), e = semakSasar(p), q = pilihanSasar(p), c = q.l.filter(function (z) { return z.id === id; })[0]; if (e || !c) { return gagal(e || 'Pilihan tidak sah.'); } var x = X(p); x.sasar = { id: q.temasya.id, tahun: q.temasya.tahun, n: c.n, rep: c.rep }; var r = S().applyEffects({}, { kiraTindakan: false, patch: { kbsT: x } }); return r.ok ? { ok: true, mesej: 'Sasaran: ' + c.n + ' emas.' } : gagal(r); }
  api.prosesTemasya = function (o) {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat || !api.aktif(p)) { return { peristiwa: ev }; } var x = X(p), b = parseInt(p.bulan, 10), th = parseInt(p.tahun, 10), m = api.get(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|kbsT|' + idx(p)), kes = {}, ada = false;
    ['esukan', 'maraton'].forEach(function (id) { x.majlis.forEach(function (q) { if (q.id === id && q.tahun === th && b === 6) { ada = true; m.belia = clamp(m.belia + T[id].kesan.belia, 0, 100); kes.reputasi = (kes.reputasi || 0) + T[id].rep; ev.push({ jenis: 'kabinet', mesej: T[id].ikon + ' ' + T[id].nama + ' berlangsung dengan jaya. Reputasi +' + T[id].rep + '.' }); } }); });
    ['sea', 'asia', 'olimpik'].forEach(function (id) {
      var z = takrif(id); if (!z.sah(th) || b !== z.bulan) { return; } ada = true; var j = jangkaEmas(p, id, th), e = Math.max(0, Math.round(j * (0.85 + r() * 0.3) + (id === 'olimpik' ? r() - 0.6 : 0))), per = Math.round(e * (0.9 + r() * 0.4) + r() * 2), g = Math.round(e * (1.1 + r() * 0.5) + r() * 3), ked = Math.round(clamp((1 - Math.pow(e / (z.asas[1] * 1.25), 0.6)) * z.negara * (id === 'sea' ? 0.8 : 0.5), 1, z.negara)), s = x.sasar.id === id && x.sasar.tahun === th ? x.sasar : null, ok = !!(s && e >= s.n), tuan = x.majlis.some(function (q) { return q.id === id && q.tahun === th; });
      if (s) { kes.reputasi = (kes.reputasi || 0) + (ok ? s.rep : -3); } if (tuan) { kes.reputasi = (kes.reputasi || 0) + z.rep; m.belia = clamp(m.belia + z.kesan.belia, 0, 100); m.sukan = clamp(m.sukan + z.kesan.sukan, 0, 100); }
      x.hasil = x.hasil.concat([{ id: id, tahun: th, e: e, p: per, g: g, ked: ked, s: s ? s.n : 0, ok: ok, tuan: tuan }]).slice(-8); ev.push({ jenis: 'kabinet', mesej: z.ikon + ' ' + z.nama + ' ' + th + ': ' + e + ' emas.' + (s ? (ok ? ' Sasaran tercapai, Reputasi +' + s.rep + '.' : ' Sasaran gagal, Reputasi −3.') : '') });
    });
    if (ada) { x.majlis = x.majlis.filter(function (q) { return q.tahun > th || (q.tahun === th && (takrif(q.id).bulan || 6) > b); }); S().applyEffects(kes, { kiraTindakan: false, patch: { kbs: m, kbsT: x } }); } return { peristiwa: ev };
  };
  api.bida = bida; api.semakBida = semakBida; api.sasar = sasar;
  api.keadaanTemasya = function (p) { var x = X(p), q = pilihanSasar(p); return { bida: Object.keys(T).map(function (id) { return { id: id, ikon: T[id].ikon, nama: T[id].nama, kos: T[id].kos, peluang: peluang(p, id), sebab: semakBida(p, id) }; }), majlis: x.majlis.map(function (z) { return { nama: T[z.id].nama, ikon: T[z.id].ikon, tahun: z.tahun }; }), seterusnya: Object.assign({ nama: takrif(q.temasya.id).nama, ikon: takrif(q.temasya.id).ikon }, q.temasya), pilihan: q.l, semakSasar: semakSasar(p), sasar: x.sasar.id === q.temasya.id && x.sasar.tahun === q.temasya.tahun ? x.sasar : null, hasil: x.hasil.slice().reverse().map(function (z) { return Object.assign({ nama: takrif(z.id).nama, ikon: takrif(z.id).ikon, negara: takrif(z.id).negara }, z); }) }; };
  return api;
});
/* js/sabah-km.js */
;/* ==========================================================================
   Nusa Politik — js/sabah-km.js   (v13.81)
   Pejabat Ketua Menteri Sabah (takrif untuk enjin generik js/kementerian.js), mockup dipersetujui.
   Hanya untuk Ketua Menteri Sabah (roleLevel MENTERI_BESAR, negeri Sabah, bukan parti Sarawak).
   p.sabahkm: kemajuan tuntutan MA63 (hak 40% hasil), kestabilan kerajaan negeri (sokongan ADUN), hubungan dengan Persekutuan,
   dana negeri (RM 40 juta sebulan; +RM 30 juta kekal setiap kali tuntutan selesai; tertangguh jika hubungan < 30).
   Tuntutan MA63 (satu sebulan): rundingan (1 AP), tekanan politik, laluan undang-undang (50%). Kemajuan 100 = pelan pembayaran
   dipersetujui (dana kekal +30, populariti +5, IP +50), kemudian tuntutan seterusnya bermula.
   Kestabilan (satu sebulan): tawar jawatan (sekali 3 bulan), majlis bersama ADUN, pembangunan kawasan ADUN.
   Isu: khabar ADUN menarik sokongan (lebih kerap bila kestabilan < 30). Kestabilan < 30 = KPI −5; kestabilan 0 = hilang jawatan.
   ANDAIAN: semua nilai ialah anggaran permainan. MA63 dan "hak 40% hasil" dirujuk dengan nama sebenar tanpa angka sebenar dan
   tanpa meramal keputusan mahkamah.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var KM = root.MyPolitikKementerian || (typeof require === 'function' ? require('./kementerian.js') : null);
  var api = factory(root, KM);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSabahKM = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root, KM) {
  'use strict';
  function KB() { return root.MyPolitikKabinet || (typeof require === 'function' ? require('./kabinet.js') : null); }
  function MB() { return root.MyPolitikMBKM || (typeof require === 'function' ? require('./mb-km.js') : null); }   // v17.29
  var CARA = 'Buka Kerajaan › Pejabat: Majlis bersama ADUN (+4, setiap bulan), Pembangunan kawasan ADUN (+6), Tawar jawatan (+12, setiap 3 bulan), jawab isu, dan pilih EXCO dengan Kesetiaan 60 ke atas (+2 sebulan).';
  var SELESAI = { dana: 30, pop: 5, ip: 50 }, HUB_RENDAH = 30, HUB_TINGGI = 70, POTONG = 20;
  return KM.cipta({
    kunci: 'sabahkm', tab: '🌴 Pejabat Ketua Menteri', pejabat: 'Pejabat Ketua Menteri', ralat: 'Hanya Ketua Menteri Sabah.', tanpaBonus: true, lantikan: function (p) { var M = MB(); return M ? M.lantikan(p) : ''; },
    aktif: function (p, k) { var K = KB(); return !!(k.hasGovernmentRole && k.roleLevel === 'MENTERI_BESAR' && K && K.SB && K.SB(p)); },
    meter: {
      ma63: { nama: 'Kemajuan tuntutan MA63 (hak 40% hasil)', awal: 30, min: 0, maks: 100, asas: 0, alir: 0 },
      kestabilan: { nama: 'Kestabilan kerajaan negeri', awal: 58, min: 0, maks: 100, asas: 55, alir: 0.08, nota: 'sokongan ADUN', cara: CARA, bahaya: function (v) { return v < 30; } },
      hubungan: { nama: 'Hubungan dengan Persekutuan', awal: 60, min: 0, maks: 100, asas: 55, alir: 0.08, bahaya: function (v) { return v < HUB_RENDAH; } }
    },
    dana: { awal: 90, bulan: 40, had: 350 },
    ubahDana: function (tambah, m) { return m.hubungan < HUB_RENDAH ? tambah - POTONG : tambah; },   // peruntukan Persekutuan tertangguh
    kumpulan: { ma63: 'Tuntutan MA63', stabil: 'Mengurus kestabilan' },
    tindakan: [
      { id: 'runding', kumpulan: 'ma63', ikon: '🤝', nama: 'Rundingan dengan Persekutuan', kos: 0, ap: 1, kesan: { ma63: 6 }, mesej: 'Rundingan MA63 dengan Persekutuan diadakan.' },
      { id: 'tekanan', kumpulan: 'ma63', ikon: '📢', nama: 'Tekanan politik: “Sabah untuk Sabahan”', kos: 0, kesan: { ma63: 4, pop: 3, hubungan: -8 }, mesej: 'Kerajaan negeri menekan Persekutuan secara terbuka.' },
      { id: 'mahkamah', kumpulan: 'ma63', ikon: '🏛️', nama: 'Laluan undang-undang', kos: 20, peluang: 0.5, kesan: { ma63: 10, hubungan: -4 }, gagal: { ma63: 2, hubungan: -4 }, mesej: 'Hujah undang-undang negeri diterima: tuntutan maju.', mesejGagal: 'Laluan undang-undang tersekat: kemajuan kecil sahaja.' },
      { id: 'jawatan', kumpulan: 'stabil', ikon: '🎁', nama: 'Tawar jawatan kepada ADUN parti rakan', kos: 10, selang: 3, kesan: { kestabilan: 12 } },
      { id: 'majlis', kumpulan: 'stabil', ikon: '🍽️', nama: 'Majlis bersama ADUN kerajaan', kos: 5, kesan: { kestabilan: 4 } },
      { id: 'kawasan', kumpulan: 'stabil', ikon: '🔨', nama: 'Pembangunan kawasan ADUN', kos: 25, kesan: { kestabilan: 6, akar: 2 } }
    ],
    ubahKesan: function (t, m) {                                                       // rundingan bergantung pada hubungan
      if (t.id !== 'runding') { return t.kesan; }
      return { ma63: m.hubungan < 50 ? 3 : m.hubungan >= HUB_TINGGI ? 8 : 6 };
    },
    dasar: {},
    isuPeluang: function (m) { return m.kestabilan < 30 ? 0.45 : 0.2; },
    isu: {
      lompat: { ikon: '🔄', nama: '4 ADUN kerajaan dikhabarkan akan menarik sokongan', abai: { kestabilan: -6 }, pilihan: [
        { id: 'pujuk', ikon: '🤝', label: 'Pujuk dengan jawatan', kos: 15, peluang: 0.7, kekalJikaGagal: true, kesan: { kestabilan: 10 }, gagal: {}, mesej: 'ADUN berjaya dipujuk dan kekal menyokong kerajaan.', mesejGagal: 'Pujukan gagal; ADUN masih berbelah bahagi.' },
        { id: 'undang', ikon: '⚖️', label: 'Ingatkan undang-undang anti-lompat parti', peluang: 0.5, kesan: {}, gagal: { kestabilan: -8 }, mesej: 'ADUN berundur selepas diingatkan tentang undang-undang anti-lompat parti.', mesejGagal: 'Amaran dianggap ugutan; hubungan dengan ADUN bertambah tegang.' },
        { id: 'rayu', ikon: '📣', label: 'Rayu kepada rakyat', peluang: 0.4, kesan: { pop: 2 }, gagal: { kestabilan: -5 }, mesej: 'Tekanan rakyat membuatkan ADUN kekal bersama kerajaan.', mesejGagal: 'Rayuan tidak memberi kesan; ADUN terus mengugut.' }] }
    },
    akibat: [
      { meter: 'kestabilan', bawah: 30, kesan: { rating: -5 }, mesej: 'Kerajaan negeri goyah: khabar angin tukar kerajaan merebak (KPI −5).' }
    ],
    bulanan: function (m, p, ctx, ev) {
      if (m.ma63 >= 100) {                                                             // tuntutan selesai
        m.ma63 = 0; m.danaTambah = (m.danaTambah || 0) + SELESAI.dana; m.tuntutanSelesai = (m.tuntutanSelesai || 0) + 1;
        ctx.d.pop = (ctx.d.pop || 0) + SELESAI.pop; ctx.kes.ip = (ctx.kes.ip || 0) + SELESAI.ip;
        ev.push({ jenis: 'kabinet', mesej: 'Persekutuan bersetuju dengan pelan pembayaran hak MA63: dana negeri +RM ' + SELESAI.dana + ' juta sebulan, populariti +' + SELESAI.pop + ', IP +' + SELESAI.ip + '.' });
      }
      if (m.hubungan >= HUB_TINGGI) { m.ma63 = Math.min(100, m.ma63 + 2); }
      if (MB() ? MB().semakGoyah(m, p, ev, CARA) : m.kestabilan <= 0) {
        ctx.selepas.push(function () { var K = KB(); return K && K.lucutJawatan ? K.lucutJawatan('Ketua Menteri hilang kepercayaan majoriti ADUN. Yang di-Pertua Negeri melantik ketua kerajaan baharu.') : null; });
      }
    }
  });
});
