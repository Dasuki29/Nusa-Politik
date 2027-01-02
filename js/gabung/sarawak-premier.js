/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/sarawak-premier.js */
;/* ==========================================================================
   Nusa Politik — js/sarawak-premier.js   (v13.82)
   Pejabat Premier Sarawak (takrif untuk enjin generik js/kementerian.js), mockup dipersetujui.
   Hanya untuk Premier Sarawak (roleLevel MENTERI_BESAR, parti Sarawak). Syarat jawatan Premier dan 8 Menteri Negeri Sarawak sedia ada.
   p.premier: 5 perkara agenda MA63 (formula geran khas, autonomi kesihatan, autonomi pendidikan, kuasa alam sekitar,
   pemilikan entiti strategik), perpaduan GPS, hubungan dengan Persekutuan, dana negeri (RM 50 juta sebulan, had RM 400 juta).
   Agenda MA63 berunding perkara demi perkara: pilih fokus (satu perubahan sebulan), satu tindakan sebulan memajukan perkara itu;
   perkara selesai (100) memberi ganjaran kekal dan tidak boleh difokus lagi.
   Perpaduan GPS: satu tindakan sebulan; isu rawak. Perpaduan < 30 = KPI −5; perpaduan 0 = GPS pecah, Premier hilang jawatan.
   Hubungan < 30 = dana −RM 20 juta sebulan; hubungan >= 70 = perkara difokus +2 sebulan.
   ANDAIAN: semua nilai ialah anggaran permainan; perkara MA63 dirujuk dengan nama umum tanpa angka sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var KM = root.MyPolitikKementerian || (typeof require === 'function' ? require('./kementerian.js') : null);
  var api = factory(root, KM);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSarawakPremier = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root, KM) {
  'use strict';
  function KB() { return root.MyPolitikKabinet || (typeof require === 'function' ? require('./kabinet.js') : null); }
  var HUB_RENDAH = 30, HUB_TINGGI = 70, POTONG = 20, TEKANAN_MIN = 50;
  var PERKARA = {
    geran: { nama: 'Formula geran khas', ganjaran: { danaTambah: 30 }, mesej: 'dana negeri +RM 30 juta sebulan (kekal)' },
    kesihatan: { nama: 'Autonomi kesihatan', ganjaran: { pop: 3, akar: 3 }, mesej: 'populariti +3, akar umbi +3' },
    pendidikan: { nama: 'Autonomi pendidikan', ganjaran: { ip: 40 }, mesej: 'IP +40' },
    alam: { nama: 'Kuasa alam sekitar', ganjaran: { hubungan: 5 }, mesej: 'hubungan Persekutuan +5' },
    entiti: { nama: 'Pemilikan entiti strategik', ganjaran: { danaTambah: 20 }, mesej: 'dana negeri +RM 20 juta sebulan (kekal)' }
  };
  function meterPerkara(nama, awal) { return { nama: nama, awal: awal, min: 0, maks: 100, asas: 0, alir: 0 }; }
  function selesai(m, k) { return (m.selesai || []).indexOf(k) >= 0; }
  var api = KM.cipta({
    kunci: 'premier', tab: '🦅 Pejabat Premier', pejabat: 'Pejabat Premier', ralat: 'Hanya Premier Sarawak.', tanpaBonus: true,
    aktif: function (p, k) { var K = KB(); return !!(k.hasGovernmentRole && k.roleLevel === 'MENTERI_BESAR' && K && K.SW && K.SW(p.parti)); },
    meter: {
      perpaduan: { nama: 'Perpaduan GPS', awal: 63, min: 0, maks: 100, asas: 58, alir: 0.08, nota: 'PBB, PRS, SUPP, PDP', bahaya: function (v) { return v < 30; } },
      hubungan: { nama: 'Hubungan dengan Persekutuan', awal: 58, min: 0, maks: 100, asas: 55, alir: 0.08, bahaya: function (v) { return v < HUB_RENDAH; } },
      geran: meterPerkara('Formula geran khas', 30),
      kesihatan: meterPerkara('Autonomi kesihatan', 20),
      pendidikan: meterPerkara('Autonomi pendidikan', 15),
      alam: meterPerkara('Kuasa alam sekitar', 40),
      entiti: meterPerkara('Pemilikan entiti strategik', 5)
    },
    dana: { awal: 160, bulan: 50, had: 400 },
    ubahDana: function (tambah, m) { return m.hubungan < HUB_RENDAH ? tambah - POTONG : tambah; },
    kumpulan: { ma63: 'Agenda MA63 Sarawak', gps: 'Perpaduan GPS' },
    dasar: {
      fokus: { nama: 'Fokus rundingan MA63', ikon: '🎯', lalai: 'geran', pilihan: Object.keys(PERKARA).map(function (k) { return { id: k, label: PERKARA[k].nama }; }) }
    },
    sahDasar: function (kod, id, m) { return kod === 'fokus' && selesai(m, id) ? 'Perkara ini sudah selesai.' : ''; },
    tindakan: [
      { id: 'runding', kumpulan: 'ma63', ikon: '🤝', nama: 'Rundingan jawatankuasa MA63 dengan Persekutuan', kos: 0, ap: 1, kesan: { ma63: 10 }, mesej: 'Jawatankuasa MA63 bersidang.' },
      { id: 'tekanan', kumpulan: 'ma63', ikon: '🦅', nama: 'Tekanan GPS bersatu', kos: 0, kesan: { ma63: 8, hubungan: -6 }, mesej: 'GPS bersatu menekan Persekutuan.' },
      { id: 'ordinan', kumpulan: 'ma63', ikon: '📜', nama: 'Pinda ordinan negeri', kos: 20, peluang: 0.6, kesan: { ma63: 12, hubungan: -4 }, gagal: { ma63: 3, hubungan: -4 }, mesej: 'Ordinan negeri dipinda: hak negeri diperkukuh.', mesejGagal: 'Pindaan ordinan dipertikai: kemajuan kecil sahaja.' },
      { id: 'mesyuarat', kumpulan: 'gps', ikon: '🏛️', nama: 'Mesyuarat Majlis Tertinggi GPS', kos: 5, kesan: { perpaduan: 5 } },
      { id: 'agih', kumpulan: 'gps', ikon: '🎁', nama: 'Agih peruntukan kepada parti komponen', kos: 25, selang: 3, kesan: { perpaduan: 10 } },
      { id: 'kempen', kumpulan: 'gps', ikon: '📣', nama: 'Kempen “Sarawak First”', kos: 0, kesan: { perpaduan: 3, pop: 2, hubungan: -3 } }
    ],
    ubahKesan: function (t, m) {                                                       // 'ma63' dipetakan ke perkara yang difokus
      if (!t.kesan || t.kesan.ma63 == null) { return t.kesan; }
      var x = {}, f = m.dasar.fokus, k;
      for (k in t.kesan) { if (k !== 'ma63') { x[k] = t.kesan[k]; } }
      var n = t.kesan.ma63; if (t.id === 'runding' && m.hubungan < 50) { n = Math.round(n / 2); }
      x[f] = n; return x;
    },
    sebabTambahan: function (t, m) {
      if (t.kumpulan === 'ma63' && selesai(m, m.dasar.fokus)) { return 'Perkara yang difokus sudah selesai; tukar fokus rundingan.'; }
      if (t.id === 'tekanan' && m.perpaduan < TEKANAN_MIN) { return 'Tekanan GPS hanya jika perpaduan GPS ' + TEKANAN_MIN + ' ke atas.'; }
      return '';
    },
    isuPeluang: function (m) { return m.perpaduan < 30 ? 0.4 : 0.2; },
    isu: {
      kerusi: { ikon: '⚡', nama: 'Parti komponen GPS bertelagah soal agihan kerusi PRN', abai: { perpaduan: -5 }, pilihan: [
        { id: 'pengantara', ikon: '🤝', label: 'Pengantaraan Premier', kos: 10, peluang: 0.7, kekalJikaGagal: true, kesan: { perpaduan: 6 }, gagal: {}, mesej: 'Pengantaraan Premier meredakan pertelingkahan.', mesejGagal: 'Pengantaraan belum berhasil; parti komponen masih bertegang.' },
        { id: 'formula', ikon: '⚖️', label: 'Formula kerusi berasaskan prestasi', kesan: { perpaduan: 3, akar: -2 }, mesej: 'Formula kerusi berasaskan prestasi dipersetujui.' },
        { id: 'muktamad', ikon: '✋', label: 'Keputusan muktamad Premier', peluang: 0.5, kesan: { perpaduan: 4 }, gagal: { perpaduan: -8 }, mesej: 'Parti komponen menerima keputusan Premier.', mesejGagal: 'Keputusan Premier ditentang; GPS bertambah retak.' }] },
      sumber: { ikon: '🛢️', nama: 'Pertikaian hak sumber dengan syarikat minyak nasional', abai: { hubungan: -3 }, pilihan: [
        { id: 'runding', ikon: '🤝', label: 'Rundingan peringkat tertinggi', kesan: { hubungan: 4, entiti: 4 }, mesej: 'Rundingan mencapai persefahaman sementara.' },
        { id: 'ordinan', ikon: '📜', label: 'Kuatkuasakan ordinan negeri', peluang: 0.6, kesan: { entiti: 8, hubungan: -6 }, gagal: { hubungan: -6 }, mesej: 'Ordinan negeri dikuatkuasakan: hak negeri ditegaskan.', mesejGagal: 'Pertikaian dibawa ke mahkamah; hubungan tegang.' }] },
      lewat: { ikon: '⏳', nama: 'Peruntukan Persekutuan untuk projek Sarawak lewat', abai: { perpaduan: -2 }, pilihan: [
        { id: 'dana', ikon: '💰', label: 'Biayai dengan dana negeri dahulu', kos: 30, kesan: { perpaduan: 3, pop: 1 }, mesej: 'Projek diteruskan dengan dana negeri.' },
        { id: 'desak', ikon: '📢', label: 'Desak Persekutuan secara terbuka', kesan: { hubungan: -4, pop: 2 }, mesej: 'Premier mendesak Persekutuan menyalurkan peruntukan.' }] }
    },
    akibat: [
      { meter: 'perpaduan', bawah: 30, kesan: { rating: -5 }, mesej: 'GPS retak: parti komponen mula berbincang dengan pembangkang (KPI −5).' }
    ],
    bulanan: function (m, p, ctx, ev) {
      if (m.hubungan >= HUB_TINGGI && !selesai(m, m.dasar.fokus)) { m[m.dasar.fokus] = Math.min(100, m[m.dasar.fokus] + 2); }
      m.selesai = m.selesai || [];
      Object.keys(PERKARA).forEach(function (k) {
        if (m[k] >= 100 && m.selesai.indexOf(k) < 0) {
          var G = PERKARA[k].ganjaran; m.selesai.push(k);
          if (G.danaTambah) { m.danaTambah = (m.danaTambah || 0) + G.danaTambah; }
          if (G.hubungan) { m.hubungan = Math.min(100, m.hubungan + G.hubungan); }
          if (G.pop) { ctx.d.pop = (ctx.d.pop || 0) + G.pop; }
          if (G.ip) { ctx.kes.ip = (ctx.kes.ip || 0) + G.ip; }
          if (G.akar) { ctx.kes.kesetiaan = { akarUmbi: ((ctx.kes.kesetiaan && ctx.kes.kesetiaan.akarUmbi) || 0) + G.akar }; }
          ev.push({ jenis: 'kabinet', mesej: 'Perkara MA63 selesai: ' + PERKARA[k].nama + ' (' + PERKARA[k].mesej + ').' });
        }
      });
      if (m.perpaduan <= 0) {
        ctx.selepas.push(function () { var K = KB(); return K && K.lucutJawatan ? K.lucutJawatan('GPS pecah dan Premier hilang sokongan majoriti ADUN.') : null; });
      }
    }
  });
  api.PERKARA = PERKARA;
  return api;
});
/* js/mb-km.js */
;/* ==========================================================================
   Nusa Politik — js/mb-km.js   (v13.84)
   Pejabat Menteri Besar / Ketua Menteri Semenanjung (takrif untuk enjin generik js/kementerian.js), mockup dipersetujui.
   Dua varian berkongsi satu pembina:
   - p.mb  : Menteri Besar 9 negeri beraja (tab "Pejabat Menteri Besar", hubungan dengan Istana, isu perkenan calon EXCO).
   - p.kmsj: Ketua Menteri Melaka / Pulau Pinang (tab "Pejabat Ketua Menteri", hubungan dengan Yang di-Pertua Negeri).
   Bukan Sabah (js/sabah-km.js) dan bukan Sarawak (js/sarawak-premier.js). Tab Portfolio Saya (Tanah & Kewangan) kekal.
   Meter: kestabilan kerajaan negeri (sokongan ADUN), hubungan Istana / YDP Negeri, hubungan Persekutuan (awal 65 jika parti
   dalam Kerajaan Persekutuan, 35 jika pembangkang), dana negeri (RM 30 juta sebulan, had RM 300 juta sejak v17.11: Dana Negeri tunggal).
   Dua kumpulan tindakan (satu sebulan setiap satu), dua dasar, isu rawak.
   Akibat: kestabilan < 30 = KPI −5; kestabilan 0 = hilang jawatan; Istana < 25 = kestabilan −2; Persekutuan < 30 = dana −RM 10 juta.
   ANDAIAN: semua nilai ialah anggaran permainan. "Sejajar dengan Persekutuan" dikira daripada status kerajaan kerusi Parlimen
   (pru.kerajaanSemasa), bukan senarai gabungan sebenar. Isu Istana ialah label simulasi umum.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var KM = root.MyPolitikKementerian || (typeof require === 'function' ? require('./kementerian.js') : null);
  var api = factory(root, KM);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikMBKM = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root, KM) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  var NEGERI_KM = ['melaka', 'pulau pinang'], PERSEKUTUAN_RENDAH = 30, POTONG = 10;
  function negeriKM(p) { return NEGERI_KM.indexOf(String((p && p.negeri) || '').toLowerCase()) >= 0; }
  var GOYAH = { madu: 6, lantai: 20, bulan: 2 }, CARA = 'Buka Kerajaan › Pejabat: MMKN (+3, setiap bulan), Peruntukan kawasan ADUN (+8, setiap 3 bulan), jawab isu negeri, dan pilih EXCO dengan Kesetiaan 60 ke atas (+2 sebulan).';
  /** v17.29 (baris 429): kunci lantikan ketua kerajaan negeri (tahun-bulan) supaya setiap penggal bermula segar. */
  function lantikan(p) { var K = KB(), k = K ? K.getKabinet(p) : null; if (!k || !k.hasGovernmentRole || k.roleLevel !== 'MENTERI_BESAR') { return ''; } var l = (k.sejarah || []).filter(function (x) { return x && x.hasil === 'dilantik'; }), z = l[l.length - 1]; return z ? z.tahun + '-' + z.bulan : 'ada'; }
  /** Enam bulan pertama kestabilan tidak jatuh bawah 20; selepas itu jawatan hilang hanya jika kestabilan 0 dua bulan berturut-turut. Pulang true jika jawatan hilang. */
  function semakGoyah(m, p, ev, cara) {
    var kini = (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); if (m.sejakLantik && kini - m.sejakLantik < GOYAH.madu) { m.kestabilan = Math.max(GOYAH.lantai, m.kestabilan); }
    if (m.kestabilan > 0) { m.goyah = 0; return false; } m.goyah = (Number(m.goyah) || 0) + 1; if (m.goyah >= GOYAH.bulan) { return true; }
    ev.push({ jenis: 'kabinet', mesej: '🚨 Kestabilan kerajaan negeri 0. Jika masih 0 bulan depan, anda hilang jawatan. ' + cara }); return false;
  }
  /** Parti pemain dalam Kerajaan Persekutuan? (status kerusi Parlimen; tidak pasti = ya). */
  function sejajar(p) {
    var PR = modul('MyPolitikPRU', 'pru.js'), v = PR && PR.kerajaanSemasa ? PR.kerajaanSemasa(p, 'MP') : null;
    if (v === null && p && p.kerusiNasional && typeof p.kerusiNasional.kerajaan === 'boolean') { v = p.kerusiNasional.kerajaan; }
    return v !== false;
  }

  function bina(km) {
    var gelaran = km ? 'Ketua Menteri' : 'Menteri Besar', pejabat = 'Pejabat ' + gelaran, ketua = km ? 'Yang di-Pertua Negeri' : 'Sultan';
    var isu = {
      adun: { ikon: '🔄', nama: 'ADUN kerajaan bertelagah dengan kepimpinan negeri', abai: { kestabilan: -5 }, pilihan: [
        { id: 'glc', ikon: '🎁', label: 'Pujuk dengan jawatan GLC negeri', kos: 10, peluang: 0.7, kekalJikaGagal: true, kesan: { kestabilan: 8 }, gagal: {}, mesej: 'ADUN dipujuk dan kembali menyokong kepimpinan negeri.', mesejGagal: 'Pujukan belum berhasil; ADUN masih bertelagah.' },
        { id: 'disiplin', ikon: '⚖️', label: 'Tindakan disiplin parti', peluang: 0.5, kesan: { kestabilan: 3, rating: 1 }, gagal: { kestabilan: -8 }, mesej: 'Tindakan disiplin menundukkan ADUN yang bertelagah.', mesejGagal: 'Tindakan disiplin memarakkan lagi pertelingkahan.' }] },
      banjir: { ikon: '🌊', nama: 'Banjir besar melanda beberapa daerah negeri', tamat: 3, abai: { kestabilan: -2 }, pilihan: [
        { id: 'pusat', ikon: '🤝', label: 'Mohon bantuan Persekutuan', peluang: 'persekutuan', kesan: { pop: 3 }, gagal: { pop: -2 }, mesej: 'Bantuan Persekutuan disalurkan dengan pantas.', mesejGagal: 'Bantuan Persekutuan lambat; mangsa banjir kecewa.' },
        { id: 'negeri', ikon: '💰', label: 'Biayai dengan dana negeri', kos: 30, kesan: { pop: 2, akar: 2 }, mesej: 'Kerajaan negeri menyalurkan bantuan banjir sendiri.' }] },
      air: { ikon: '💧', nama: 'Pertikaian bekalan air dengan negeri jiran', abai: { persekutuan: -1 }, pilihan: [
        { id: 'runding', ikon: '🤝', label: 'Runding dengan negeri jiran', peluang: 0.6, kesan: { rating: 2 }, gagal: { pop: -1 }, mesej: 'Perjanjian bekalan air dicapai dengan negeri jiran.', mesejGagal: 'Rundingan air buntu; isu berlarutan.' },
        { id: 'pusat', ikon: '🏛️', label: 'Bawa ke Persekutuan', kesan: { persekutuan: 2, akar: -1 }, mesej: 'Persekutuan menjadi pengantara pertikaian air.' }] }
    };
    if (!km) {
      isu.istana = { ikon: '👑', nama: 'Istana tidak memperkenan calon EXCO yang dicadangkan', abai: { istana: -3 }, pilihan: [
        { id: 'tukar', ikon: '🔁', label: 'Tukar calon', kesan: { istana: 5, kestabilan: -4 }, mesej: 'Calon baharu dikemukakan dan diperkenan Istana.' },
        { id: 'hadap', ikon: '🙏', label: 'Menghadap memohon perkenan', peluang: 'istana', kesan: { istana: 2 }, gagal: { istana: -4 }, mesej: 'Istana memperkenan calon selepas menghadap.', mesejGagal: 'Permohonan tidak diperkenan; Istana kurang senang.' },
        { id: 'pertahan', ikon: '✋', label: 'Pertahan calon', peluang: 0.5, kesan: { kestabilan: 3 }, gagal: { istana: -10 }, mesej: 'Calon akhirnya diterima.', mesejGagal: 'Istana murka; hubungan bertambah dingin.' }] };
    }
    return KM.cipta({
      kunci: km ? 'kmsj' : 'mb', tab: '🏛️ ' + pejabat, pejabat: pejabat, ralat: 'Hanya ' + gelaran + (km ? ' Melaka atau Pulau Pinang.' : ' negeri beraja.'), tanpaBonus: true, lantikan: lantikan,
      aktif: function (p, k) { var K = KB(); return !!(k.hasGovernmentRole && k.roleLevel === 'MENTERI_BESAR' && K && !K.SW(p.parti) && !K.SB(p) && negeriKM(p) === km); },
      meter: {
        kestabilan: { nama: 'Kestabilan kerajaan negeri', awal: 58, min: 0, maks: 100, asas: 55, alir: 0.08, nota: 'sokongan ADUN', cara: CARA, bahaya: function (v) { return v < 30; } },
        istana: { nama: km ? 'Hubungan dengan Yang di-Pertua Negeri' : 'Hubungan dengan Istana', awal: 62, min: 0, maks: 100, asas: 60, alir: 0.08, nota: km ? '' : 'Sultan / Raja negeri', bahaya: function (v) { return v < 25; } },
        persekutuan: { nama: 'Hubungan dengan Persekutuan', awal: 65, min: 0, maks: 100, asas: 55, alir: 0.08, bahaya: function (v) { return v < PERSEKUTUAN_RENDAH; } }
      },
      mula: function (m, p) { if (!sejajar(p)) { m.persekutuan = 35; } },
      sasaran: function (k, m, p) { return k === 'persekutuan' ? (sejajar(p) ? 10 : -20) : 0; },   // sasaran 65 / 35
      dana: { awal: 80, bulan: 30, had: 300 },
      ubahDana: function (tambah, m) { return m.persekutuan < PERSEKUTUAN_RENDAH ? tambah - POTONG : tambah; },
      kumpulan: { tadbir: 'Pentadbiran negeri', hubungan: km ? 'Yang di-Pertua Negeri & Persekutuan' : 'Istana & Persekutuan' },
      tindakan: [
        { id: 'mmkn', kumpulan: 'tadbir', ikon: '🏛️', nama: 'Mesyuarat Majlis Mesyuarat Kerajaan Negeri (MMKN)', kos: 0, kesan: { kestabilan: 3, rating: 1 }, mesej: 'MMKN bersidang.' },
        { id: 'peruntukan', kumpulan: 'tadbir', ikon: '🎁', nama: 'Peruntukan kawasan ADUN kerajaan', kos: 20, selang: 3, kesan: { kestabilan: 8 } },
        { id: 'projek', kumpulan: 'tadbir', ikon: '🏗️', nama: 'Projek berimpak tinggi negeri', kos: 60, siap: 6, kesan: { pop: 3, akar: 3, rating: 2 } },
        { id: 'hadap', kumpulan: 'hubungan', ikon: '👑', nama: 'Menghadap ' + ketua, kos: 0, ap: 1, kesan: { istana: 6 } },
        { id: 'runding', kumpulan: 'hubungan', ikon: '🤝', nama: 'Rundingan peruntukan Persekutuan', kos: 0, kesan: { persekutuan: 4, dana: 20 }, gagal: { persekutuan: 4 }, mesej: 'Persekutuan meluluskan peruntukan tambahan.', mesejGagal: 'Rundingan diadakan, tetapi peruntukan belum diluluskan.' },
        { id: 'desak', kumpulan: 'hubungan', ikon: '📢', nama: 'Desak hak negeri secara terbuka', kos: 0, kesan: { pop: 2, akar: 3, persekutuan: -8 }, mesej: 'Kerajaan negeri mendesak hak negeri secara terbuka.' }
      ],
      ubahKesan: function (t, m, p) { return t.id === 'runding' && !sejajar(p) ? { persekutuan: 4, dana: 10 } : t.kesan; },
      ubahPeluang: function (t, m, p) { return t.id === 'runding' && !sejajar(p) ? 0.5 : t.peluang; },
      dasar: {
        hasil: { nama: 'Hasil negeri', ikon: '💰', lalai: 'hemat', pilihan: [
          { id: 'hemat', label: 'Berhemat' },
          { id: 'sumber', label: 'Hasil sumber asli', dana: 15, sas: { istana: -6 }, kejut: { pop: -2 } },
          { id: 'rakyat', label: 'Rakyat didahulukan', dana: -10, kejut: { pop: 3, akar: 2 } }] },
        pusat: { nama: 'Pendekatan dengan Persekutuan', ikon: '🤝', lalai: 'seimbang', pilihan: [
          { id: 'kerjasama', label: 'Kerjasama', sas: { persekutuan: 10 }, kejut: { akar: -2 } },
          { id: 'seimbang', label: 'Pendekatan seimbang' },
          { id: 'tegas', label: 'Tegas hak negeri', sas: { persekutuan: -10 }, kejut: { akar: 3, pop: 1 } }] }
      },
      isuPeluang: function (m) { return m.kestabilan < 30 ? 0.4 : 0.2; },
      isu: isu,
      akibat: [
        { meter: 'kestabilan', bawah: 30, kesan: { rating: -5 }, mesej: 'Kerajaan negeri goyah: khabar angin tukar kerajaan negeri (KPI −5).' },
        { meter: 'istana', bawah: 25, kesan: { kestabilan: -2 }, mesej: km ? 'Hubungan dengan Yang di-Pertua Negeri dingin: ADUN mula ragu (kestabilan −2).' : 'Istana dingin: ADUN mula ragu (kestabilan −2).' }
      ],
      bulanan: function (m, p, ctx, ev) {
        if (semakGoyah(m, p, ev, CARA)) {
          ctx.selepas.push(function () { var K = KB(); return K && K.lucutJawatan ? K.lucutJawatan(gelaran + ' hilang kepercayaan majoriti ADUN. ' + (km ? 'Yang di-Pertua Negeri' : 'Raja') + ' melantik ketua kerajaan negeri baharu.') : null; });
        }
      }
    });
  }
  return { mb: bina(false), km: bina(true), sejajar: sejajar, lantikan: lantikan, semakGoyah: semakGoyah, GOYAH: GOYAH };
});
/* js/prk.js */
;/* ==========================================================================
   Nusa Politik — js/prk.js   (v7.6)
   Sistem Pilihan Raya Kecil (PRK / By-Election):
     1. triggerByElection: kekosongan kerusi DUN / Parlimen pertengahan penggal (kematian atau peletakan jawatan penyandang).
     2. byElectionCampaign: kempen kilat 7 hari, kos dana tinggi, Stress naik pantas (kenaikan harian tetap + kos tindakan).
     3. Keputusan PRK dipengaruhi sentimen nasional semasa (reputasi anda, prestasi kerajaan, hanyutan rawak).
        Menang = ganjaran besar (IP, reputasi, sokongan akar umbi, kestabilan jawatan kerajaan).
        Kalah = penalti berat (lebih berat jika kerusi dipertahankan oleh parti).
   Andaian (semua boleh dilaras dalam CONFIG): kerusi kosong ialah kerusi DUN / Parlimen kawasan pemain; kelayakan calon sama seperti PRU
   (IP & jawatan); lawan hanya label simulasi; tiada rundingan 3-penjuru dalam PRK.
   State: p.prk = { sentimen, aktif, sejarah }.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPRK = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function r1(n) { return Math.round(n * 10) / 10; }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }
  function antara(r, a, b) { return a + r() * (b - a); }

  var CONFIG = {
    BEBAS_POPULARITI: 30,               // v14.66: calon Bebas PRK (keahlian terhenti) tanpa sokongan parti
    HARI: 7,
    PELUANG_BULAN: 0.02,                 // peluang kekosongan setiap bulan dalam tetingkap yang dibenarkan
    MIN_BULAN_SELEPAS_PRU: 12, MIN_BULAN_SEBELUM_PRU: 6,
    PELUANG_DUN: 0.6, PELUANG_KEMATIAN: 0.6, PELUANG_PERTAHAN: 0.65,
    DUN:      { minPeruntukan: 4000, pengundi: [22000, 34000], ganjaranIp: 250, penaltiIp: 180 },
    PARLIMEN: { minPeruntukan: 8000, pengundi: [60000, 95000], ganjaranIp: 350, penaltiIp: 250 },
    TERIMA_BONUS: 0.10,                  // Majlis Tertinggi lebih mudah meluluskan calon PRK
    STRESS_HARIAN: 2,                    // Stress naik pantas setiap hari kempen (selain kos tindakan)
    TEKANAN_LAWAN_HARIAN: 1.5, SKALA_GAIN: 0.85, DERMA_MAKS: 2, JENTERA_MIN: 35,
    STRESS_LETIH: 70, FAKTOR_LETIH: 0.7, // Stress tinggi melemahkan keberkesanan kempen
    SENTIMEN_MAKS: 20, SENTIMEN_KESAN: 0.25, SENTIMEN_SUSUT: 0.9, SENTIMEN_RAWAK: 3,
    MENANG: { reputasi: 4, akarUmbi: 5, ajk: 3, kabRating: 10, kabRombak: -15, kabPop: 5, stress: -4 },
    KALAH: { reputasi: -4, akarUmbi: -8, ajk: -5, kabRating: -12, kabRombak: 20, kabPop: -8, kabTekanan: 10, stress: 10, penaltiPertahan: 1.3 }
  };

  /* tindakan kempen kilat: lebih mahal, lebih intensif dan lebih memenatkan daripada PRU */
  var TINDAKAN = {
    ceramah: { id: 'ceramah', ikon: '🎤', nama: 'Ceramah Kilat', dana: 4500, jentera: -25, gain: [6, 14], stress: 8, pengganda: 'ceramah', perluJentera: true },
    ziarah:  { id: 'ziarah',  ikon: '🤝', nama: 'Ziarah Maraton', dana: 1200, jentera: -12, gain: [4, 9], stress: 4, pengganda: 'ziarah', perluJentera: true },
    digital: { id: 'digital', ikon: '📱', nama: 'Blitz Media Digital', dana: 2200, jentera: -10, gain: [5, 11], stress: 6, pengganda: 'digital' },
    rehat:   { id: 'rehat',   ikon: '⛺', nama: 'Rehatkan Jentera', dana: 0, jentera: 25, gain: [0, 0], stress: -4 },
    derma:   { id: 'derma',   ikon: '💰', nama: 'Kutip Derma Penyokong', dana: 0, jentera: 0, gain: [0, 0], stress: 2 }
  };
  var SEBAB = { kematian: 'Penyandang meninggal dunia', peletakan: 'Penyandang meletakkan jawatan', petisyen: 'Mahkamah Pilihan Raya membatalkan keputusan (petisyen)' };   // v14.78

  /* ---------------------------------------------------------------- STATE */
  function dasar() { return { sentimen: 0, aktif: null, sejarah: [] }; }
  function getPRK(p) {
    var b = dasar(), x = p && p.prk && typeof p.prk === 'object' ? p.prk : {};
    for (var k in b) { if (x[k] === undefined) { x[k] = b[k]; } }
    return x;
  }
  function simpan(prk, kesan, opts) {
    opts = opts || {};
    var patch = { prk: prk };
    if (opts.patch) { for (var f in opts.patch) { patch[f] = opts.patch[f]; } }
    return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: patch, log: opts.log, pindahan: !!opts.pindahan });
  }
  function laras(d) { var s = ST(); return s && s.laras ? s.laras(d) : null; }

  /* ----------------------------------------------------- SENTIMEN NASIONAL */
  /** Sentimen nasional semasa (-20..+20): reputasi anda + prestasi kerajaan (jika ada jawatan) + hanyutan rawak bulanan. */
  function sentimenNasional(p) {
    var prk = getPRK(p), kb = KB() && KB().getKabinet ? KB().getKabinet(p) : null, s = (Number(prk.sentimen) || 0) + ((Number(p.reputasi) || 50) - 50) * 0.2;
    if (kb && kb.hasGovernmentRole) { s += (kb.popularitiNasional - 50) * 0.2 + (kb.governanceRating - 50) * 0.1; }
    return r1(clamp(s, -CONFIG.SENTIMEN_MAKS, CONFIG.SENTIMEN_MAKS));
  }

  /* ----------------------------------------------- 1. PENCETUS KEKOSONGAN */
  /** Jenis kerusi yang boleh kosong: bukan kerusi yang sedang anda pegang. */
  function jenisBoleh(p) {
    var sts = PRU().semuaStatus ? PRU().semuaStatus(p) : [], senarai = ['DUN', 'PARLIMEN'];
    if (!p.dun) { senarai = ['PARLIMEN']; }                                  // v7.14: Wilayah Persekutuan tiada DUN
    if (sts.some(function (s) { return s.jenis === 'ADUN'; })) { senarai = senarai.filter(function (x) { return x !== 'DUN'; }); }
    if (sts.some(function (s) { return s.jenis === 'MP'; })) { senarai = senarai.filter(function (x) { return x !== 'PARLIMEN'; }); }
    return senarai;
  }
  /* v13.85 (maklum balas pemain): lawan PRK tidak boleh dari parti / gabungan pemain sendiri (dahulu pemain PAS berdepan PAS).
     Selepas lompat parti, parti lama mempertahankan kerusi yang dikosongkan dan menjadi lawan utama. */
  var GAB_LAWAN = { PAS: 'PN', Bersatu: 'PN', Gerakan: 'PN', DAP: 'PH', PKR: 'PH', Amanah: 'PH', UMNO: 'BN', MCA: 'BN', MIC: 'BN' };
  var LABEL_LAWAN = { BERSATU: 'Bersatu', AMANAH: 'Amanah', GERAKAN: 'Gerakan' };
  function gabPemainPRK(kod) { return GAB_LAWAN[LABEL_LAWAN[kod] || kod] || null; }
  function lawanPRK(p, profil, lompat, bebas) {
    var GSx = root.MyPolitikGabunganSendiri || (typeof require === 'function' ? require('./gabungan-sendiri.js') : null), kod = p && p.parti, g = gabPemainPRK(GSx ? GSx.wakilKod(p) : kod), L;   // v16.13
    var SWX = root.MyPolitikSarawakPH || null; if (!SWX) { try { SWX = typeof require === 'function' ? require('./ph-sarawak.js') : null; } catch (eX) { SWX = null; } }
    if (g === 'PH' && SWX && SWX.diSW(p)) { L = ['GPS', 'PSB']; }   // v14.38: PH di Sarawak berdepan GPS / PSB
    else if (g === 'PH') { L = { RURAL: ['PAS', 'Bersatu'], URBAN: ['Gerakan', 'Bersatu'], MIXED: ['Bersatu', 'PAS'] }[profil] || ['Bersatu', 'PAS']; }   // v13.37: pemain PH tidak berdepan rakan sendiri
    else if (g === 'PN') { L = { RURAL: ['UMNO', 'PKR'], URBAN: ['DAP', 'PKR'], MIXED: ['UMNO', 'PKR'] }[profil] || ['UMNO', 'PKR']; }
    else { L = { RURAL: ['PAS', 'Bersatu'], URBAN: ['DAP', 'PKR'], MIXED: ['PKR', 'PAS'] }[profil] || ['PKR', 'PAS']; }
    var sj = lompat && p.lompat && Array.isArray(p.lompat.sejarah) ? p.lompat.sejarah : [], dari = sj.length ? sj[sj.length - 1].dari : '';
    var lbl = LABEL_LAWAN[dari] || dari, gd = GAB_LAWAN[lbl];
    if (gd && gd !== g && (g === 'PN' || g === 'PH' || gd !== 'BN')) { L = [lbl].concat(L); }   // parti lama mempertahankan kerusi
    if (bebas) { L = [LABEL_LAWAN[kod] || kod].concat(L); var tb = L.filter(function (x, i) { return L.indexOf(x) === i; }); return tb; }   // v14.66: calon Bebas berdepan bekas parti sendiri
    var t = L.filter(function (x, i) { return L.indexOf(x) === i && x !== kod && !(g && GAB_LAWAN[x] === g); });
    return t.length ? t : L;
  }
  /**
   * Cetuskan kekosongan kerusi. o.paksa melangkau syarat tetingkap/peluang (untuk ujian & peristiwa khas);
   * o.jenis ('DUN'|'PARLIMEN') dan o.sebab ('kematian'|'peletakan') boleh ditetapkan.
   */
  function triggerByElection(o) {
    o = o || {};
    var p = S().loadPlayer(), prk = getPRK(p), pru = PRU().getPRU(p), r = rng(o);
    if (!p || p.tamat) { return { ok: false, peristiwa: [] }; }
    if (p.prkWaris && !o.waris) { return { ok: false, peristiwa: [], ralat: 'PRK kerusi keluarga menunggu.' }; }   // v16.85
    if (pru.aktif || prk.aktif) { return { ok: false, peristiwa: [], ralat: 'Pilihan raya lain sedang berlangsung.' }; }
    if (!o.paksa) {
      var now = idx(p), jadual = pru.tahunPRU * 12 + pru.bulanPRU;
      if (now - pru.mulaIdx < CONFIG.MIN_BULAN_SELEPAS_PRU || now > jadual - CONFIG.MIN_BULAN_SEBELUM_PRU) { return { ok: false, peristiwa: [] }; }
      if (r() >= CONFIG.PELUANG_BULAN) { return { ok: false, peristiwa: [] }; }
    }
    var boleh = jenisBoleh(p);
    var jenis = o.jenis && boleh.indexOf(o.jenis) >= 0 ? o.jenis : (boleh.length === 1 ? boleh[0] : (r() < CONFIG.PELUANG_DUN ? 'DUN' : 'PARLIMEN'));
    if (boleh.indexOf(jenis) < 0) { return { ok: false, peristiwa: [], ralat: 'Jenis kerusi tidak sah.' }; }
    var KLa = modul('MyPolitikKeluarga', 'keluarga.js'), anakDUN = KLa && KLa.kerusiAnak ? KLa.kerusiAnak(p) : [];   // v14.86 (baris 74): kerusi DUN ini dipegang anak pemain
    if (jenis === 'DUN' && anakDUN.some(function (kr) { return String(kr || '').toLowerCase() === String(p.dun || '').toLowerCase(); })) {
      if (boleh.indexOf('PARLIMEN') >= 0 && !o.jenis) { jenis = 'PARLIMEN'; } else { return { ok: false, peristiwa: [], ralat: 'Kerusi DUN ini dipegang anak anda.' }; }
    }
    var sebab = o.sebab === 'kematian' || o.sebab === 'peletakan' || o.sebab === 'petisyen' ? o.sebab : (r() < CONFIG.PELUANG_KEMATIAN ? 'kematian' : 'peletakan');
    var pertahan = o.pertahan !== undefined ? !!o.pertahan : r() < CONFIG.PELUANG_PERTAHAN;
    var profil = PRU().profilKawasan(p);
    if (!o.lompat && !o.bebas && dipecatK(p)) { o = Object.assign({}, o, { bebas: true }); }   // v15.16: pemain dipecat hanya boleh bertanding Bebas
    var lawanSenarai = lawanPRK(p, profil, o.lompat, o.bebas);
    prk.aktif = {
      fasa: 'isytihar', jenis: jenis, sebab: sebab, pertahan: pertahan, constituencyType: profil, lawan: lawanSenarai[0],
      nama: jenis === 'DUN' ? (p.dun || 'DUN') : (p.bahagian || 'Parlimen'), kod: jenis === 'DUN' ? ((p.kod && p.kod.dun) || p.dun || '') : ((p.kod && p.kod.parlimen) || p.bahagian || ''),
      mula: (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1),   // v15.22: kunci rundingan kerusi
      hari: 0, hariBaki: CONFIG.HARI, voterSupport: 0, campaignFunds: 0, jentera: 70, dermaGuna: 0, log: [],
      partiPopulariti: clamp(Math.round(45 + ((Number(p.reputasi) || 50) - 50) * 0.3 + sentimenNasional(p) * 0.3), 25, 75), sentimenSemasa: sentimenNasional(p)
    };
    if (o.waris) { prk.aktif.waris = { restu: o.waris.restu, simpati: o.waris.simpati }; if (o.waris.nama) { prk.aktif.nama = o.waris.nama; } }   // v16.85
    if (o.lompat) { prk.aktif.lompat = true; }
    if (o.bebas) { prk.aktif.bebas = true; prk.aktif.pertahan = false; prk.aktif.partiPopulariti = popBebas(p); }   // v14.66: keahlian terhenti, bertanding Bebas                                  // v13.51: kerusi dikosongkan selepas lompat parti (pencalonan dijamin)
    var kes = simpan(prk, {}, { log: { tindakan: 'prk_isytihar', nama: 'Kekosongan kerusi ' + (jenis === 'DUN' ? 'DUN ' : 'Parlimen ') + prk.aktif.nama + ': ' + SEBAB[sebab], peringkat: 'bulan' } });
    var mesej = SEBAB[sebab] + ' (kerusi ' + (jenis === 'DUN' ? 'DUN ' : 'Parlimen ') + prk.aktif.nama + '). Pilihan Raya Kecil diadakan dalam 7 hari' + (pertahan ? '; kerusi ini dipertahankan oleh parti anda.' : '; kerusi ini dimenangi pihak lawan sebelum ini.');
    return { ok: !!(kes && kes.ok), peristiwa: [{ jenis: 'prk_isytihar', mesej: mesej }], aktif: prk.aktif };
  }

  /** Dipanggil setiap bulan baharu oleh Calendar.majuBulan. */
  function prosesBulan(o) {
    var p = S() && S().loadPlayer();
    if (!p || p.tamat) { return { peristiwa: [] }; }
    var prk = getPRK(p), r = rng(o);
    prk.sentimen = r1(clamp((Number(prk.sentimen) || 0) * CONFIG.SENTIMEN_SUSUT + antara(r, -CONFIG.SENTIMEN_RAWAK, CONFIG.SENTIMEN_RAWAK), -CONFIG.SENTIMEN_MAKS, CONFIG.SENTIMEN_MAKS));
    simpan(prk, {});
    var PMd = modul('MyPolitikPM', 'pm.js'); if (PMd && PMd.daruratAktif && PMd.isPrimeMinister(p) && PMd.daruratAktif(p)) { return { peristiwa: [] }; }   // v17.01
    var w = p.prkWaris; if (w) {   // v16.85 (baris 328): kerusi yang dikosongkan ibu atau bapa
      if (idx(p) < w.i) { return { peristiwa: [] }; }
      var t = PRU().getPRU(p).aktif ? { peristiwa: [] } : triggerByElection({ paksa: true, jenis: w.jenis, sebab: w.sebab, pertahan: true, waris: w, rng: o && o.rng });
      S().applyEffects({}, { kiraTindakan: false, patch: { prkWaris: null } }); return { peristiwa: t.peristiwa };
    }
    return { peristiwa: triggerByElection(o).peristiwa };
  }

  /* --------------------------------------------------------- PENCALONAN */
  function popBebas(p) { var K = root.MyPolitikKhidmat || (typeof require === 'function' ? require('./pejabat-khidmat.js') : null); return K ? K.populPRK(p, CONFIG.BEBAS_POPULARITI) : CONFIG.BEBAS_POPULARITI; }   // v16.41
  function dipecatK(p) { var Pr = PRU(); try { return !!(Pr && Pr.dipecat && Pr.dipecat(p)); } catch (e) { return false; } }
  function kelayakan(p) {
    var prk = getPRK(p), a = prk.aktif;
    if (!a) { return null; }
    var kl = PRU().kelayakan(p)[a.jenis], c = CONFIG[a.jenis];
    if (a.waris && !a.bebas) { return { boleh: true, sebab: [], ipMin: 0, minPeruntukan: 0, peluang: a.waris.restu, waris: true }; }   // v16.85
    if (a.lompat || a.bebas) { return { boleh: true, sebab: [], ipMin: 0, minPeruntukan: c.minPeruntukan, peluang: 100, bebas: !!a.bebas }; }
    if (dipecatK(p)) { return { boleh: true, sebab: [], ipMin: 0, minPeruntukan: c.minPeruntukan, peluang: 100, bebas: true, bebasBaru: true }; }   // v15.16: dipecat -> bertanding Bebas (dahulu tiada pilihan)   // v13.51: bekas penyandang yang lompat parti
    return { boleh: kl.boleh, sebab: kl.sebab, ipMin: kl.ipMin, minPeruntukan: c.minPeruntukan, presiden: !!kl.presiden, peluang: kl.presiden ? 100 : clamp(kl.peluang + Math.round(CONFIG.TERIMA_BONUS * 100), 20, 95) };
  }
  function mohonCalon(o) {
    var p = S().loadPlayer(), prk = getPRK(p), a = prk.aktif;
    if (!a || a.fasa !== 'isytihar') { return { ok: false, ralat: 'Tiada fasa pencalonan.' }; }
    var kl = kelayakan(p);
    if (!kl.boleh) { return { ok: false, ralat: kl.sebab.join('; ') }; }
    if ((Number(p.myr) || 0) < kl.minPeruntukan) { return { ok: false, ralat: 'Dana tidak cukup (minimum RM ' + kl.minPeruntukan.toLocaleString('ms-MY') + ').' }; }
    if (kl.bebasBaru) { a.bebas = true; a.pertahan = false; a.partiPopulariti = popBebas(p); a.lawan = lawanPRK(p, a.constituencyType, false, true)[0] || a.lawan; }   // v15.16
    if (kl.bebas) {
      a.fasa = 'calon';
      simpan(prk, {}, { log: { tindakan: 'prk_calon', nama: 'Calon Bebas PRK ' + a.nama, peringkat: 'ahli' } });
      return { ok: true, diluluskan: true, mesej: 'Anda menghantar borang pencalonan sebagai calon Bebas untuk PRK ' + a.nama + '. Tetapkan peruntukan kempen kilat.' };
    }
    if (rng(o)() * 100 < kl.peluang) {
      a.fasa = 'calon'; var kr = a.waris ? Math.max(0, CONFIG[a.jenis].minPeruntukan - (Number(p.myr) || 0)) : 0;   // v16.85: parti menanggung kekurangan kempen waris
      simpan(prk, kr ? { myr: kr } : {}, { pindahan: true, log: { tindakan: 'prk_calon', nama: 'Dicalonkan PRK ' + a.nama, peringkat: 'ahli' } });
      return { ok: true, diluluskan: true, mesej: 'Anda dicalonkan untuk PRK ' + a.nama + '. Tetapkan peruntukan kempen kilat.' };
    }
    var rek = { jenis: a.jenis, kerusi: a.nama, hasil: 'ditolak', tahun: p.tahun, bulan: p.bulan };
    prk.sejarah = (prk.sejarah || []).concat([rek]).slice(-10); prk.aktif = null;
    simpan(prk, { reputasi: -1 }, { log: { tindakan: 'prk_tolak', nama: 'Pencalonan PRK ditolak', peringkat: 'ahli' } });
    return { ok: true, diluluskan: false, mesej: 'Majlis Tertinggi memilih calon lain untuk PRK ' + a.nama + '.' };
  }
  function tidakBertanding() {
    var p = S().loadPlayer(), prk = getPRK(p), a = prk.aktif;
    if (!a || (a.fasa !== 'isytihar' && a.fasa !== 'calon')) { return { ok: false, ralat: 'Tidak boleh ditarik balik.' }; }
    prk.sejarah = (prk.sejarah || []).concat([{ jenis: a.jenis, kerusi: a.nama, hasil: 'tidak_bertanding', tahun: p.tahun, bulan: p.bulan }]).slice(-10); prk.aktif = null;
    simpan(prk, {}, { log: { tindakan: 'prk_tamat', nama: 'Tidak bertanding PRK', peringkat: 'bulan' } });
    return { ok: true, mesej: 'Anda tidak bertanding dalam PRK ini.' };
  }

  /* ----------------------------------------------- 2. KEMPEN KILAT 7 HARI */
  function peruntukanPilihan(p) {
    var prk = getPRK(p), a = prk.aktif;
    if (!a) { return { min: 0, pilihan: [] }; }
    var min = CONFIG[a.jenis].minPeruntukan, myr = Number(p.myr) || 0, s = [];
    [min, 8000, 15000, 25000].forEach(function (n) { if (n >= min && n <= myr && s.indexOf(n) < 0) { s.push(n); } });
    if (myr >= min && s.indexOf(myr) < 0) { s.push(myr); }
    return { min: min, pilihan: s.sort(function (x, y) { return x - y; }) };
  }
  /** Mulakan kempen kilat 7 hari dengan peruntukan dana. */
  function byElectionCampaign(peruntukan) {
    var p = S().loadPlayer(), prk = getPRK(p), a = prk.aktif;
    if (!a || a.fasa !== 'calon') { return { ok: false, ralat: 'Belum dicalonkan.' }; }
    var pil = peruntukanPilihan(p), dana = Math.round(Number(peruntukan) || 0);
    if (dana < pil.min) { return { ok: false, ralat: 'Peruntukan minimum RM ' + pil.min.toLocaleString('ms-MY') + '.' }; }
    if (dana > (Number(p.myr) || 0)) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
    var akar = Number(p.kesetiaan && p.kesetiaan.akarUmbi) || 50;
    var asas = 0.35 * a.partiPopulariti + 15 + Math.min(10, (Number(p.ip) || 0) / 90) + (akar - 50) * 0.1 + ((Number(p.reputasi) || 50) - 50) * 0.04 + a.sentimenSemasa * 0.1;
    var MDq = root.MyPolitikMedia || (typeof require === 'function' ? (function () { try { return require('./media.js'); } catch (e) { return null; } })() : null), bkQ = MDq && MDq.bonusKempen ? MDq.bonusKempen(p, a.constituencyType) : null;   // v14.51
    a.voterSupport = clamp(Math.round(asas * 0.85) + (bkQ ? bkQ.jumlah : 0), 15, 65); if (bkQ) { a.bonusMedia = bkQ; }
    a.campaignFunds = dana; var KHk = root.MyPolitikKhidmat || (typeof require === 'function' ? require('./pejabat-khidmat.js') : null); a.jentera = a.bebas ? (KHk ? KHk.jentera(p, clamp(30 + Math.round(akar * 0.15), 30, 50)) : clamp(30 + Math.round(akar * 0.15), 30, 50)) : clamp(60 + Math.round(akar * 0.25), 40, 85);   // v14.66: Bebas tanpa jentera parti
    a.hari = 0; a.hariBaki = CONFIG.HARI; a.fasa = 'kempen'; a.bonusKhas = bkQ ? Math.max(0, bkQ.jumlah) : 0; pastikan81(a);   // v14.81
    a.log = [{ hari: 0, teks: 'Kempen kilat 7 hari bermula. Peruntukan RM ' + dana.toLocaleString('ms-MY') + '. Sentimen nasional ' + (a.sentimenSemasa > 0 ? '+' : '') + a.sentimenSemasa + '.' }];
    var res = simpan(prk, { myr: -dana }, { pindahan: true, log: { tindakan: 'prk_kempen', nama: 'Kempen kilat PRK (RM ' + dana + ')', peringkat: 'ahli' } });   // v8.0: peruntukan = pindahan dana
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    return { ok: true, mesej: 'Kempen kilat 7 hari bermula.' };
  }

  function faktorJentera(j) { return 0.6 + 0.4 * (clamp(j, 0, 100) / 100); }
  function faktorTurun(vs) { return clamp(1 - Math.max(0, vs - 60) / 80, 0.35, 1); }
  function statusTindakan(a, t) {
    if (a.hariBaki <= 0) { return { boleh: false, sebab: 'Kempen tamat.' }; }
    if (t.dana > a.campaignFunds) { return { boleh: false, sebab: 'Dana tidak cukup (RM ' + t.dana.toLocaleString('ms-MY') + ').' }; }
    if (t.perluJentera && a.jentera < CONFIG.JENTERA_MIN) { return { boleh: false, sebab: 'Jentera terlalu letih (min ' + CONFIG.JENTERA_MIN + '%).' }; }
    if (t.id === 'derma' && a.dermaGuna >= CONFIG.DERMA_MAKS) { return { boleh: false, sebab: 'Had derma (' + CONFIG.DERMA_MAKS + ' kali) dicapai.' }; }
    return { boleh: true, sebab: '' };
  }
  function keadaanKempen(p) {
    var a = getPRK(p).aktif;
    if (!a || a.fasa !== 'kempen') { return null; }
    var pg = PRU().PENGGANDA[a.constituencyType];
    var sent = a.sentimenSemasa * CONFIG.SENTIMEN_KESAN * (a.pertahan ? 1 : 0.8), s1 = clamp(30 + a.voterSupport * 0.4 + sent, 5, 95);      // v7.46: anggaran undi semasa (tanpa unsur rawak hari mengundi)
    return { aktif: a, hariSemasa: a.hari, hariBaki: a.hariBaki, sentimen: a.sentimenSemasa, profil: a.constituencyType,
      pecahan: [{ nama: a.bebas ? 'Anda (Bebas)' : 'Anda (UMNO)', nilai: Math.round(s1 * 10) / 10, ke: 'anda' }, { nama: a.lawan, nilai: Math.round((100 - s1) * 10) / 10, ke: 'lawan' }],
      tindakan: ['ceramah', 'ziarah', 'digital', 'rehat', 'derma'].map(function (k) {
        var t = TINDAKAN[k], st = statusTindakan(a, t);
        return { id: t.id, ikon: t.ikon, nama: t.nama, dana: t.dana, jentera: t.jentera, gain: t.gain, stress: t.stress + CONFIG.STRESS_HARIAN, pengganda: t.pengganda ? pg[t.pengganda] : 1, boleh: st.boleh, sebab: st.sebab };
      }) };
  }
  function tindakanKilat(id, o) {
    var p = S().loadPlayer(), prk = getPRK(p), a = prk.aktif, t = TINDAKAN[id], r = rng(o);
    if (!a || a.fasa !== 'kempen') { return { ok: false, ralat: 'Tiada kempen kilat aktif.' }; }
    if (!t) { return { ok: false, ralat: 'Tindakan tidak dikenali.' }; }
    var st = statusTindakan(a, t);
    if (!st.boleh) { return { ok: false, ralat: st.sebab }; }
    var pg = PRU().PENGGANDA[a.constituencyType], m = t.pengganda ? pg[t.pengganda] : 1, mesej, gain = 0;
    var letih = (Number(p.stress) || 0) >= CONFIG.STRESS_LETIH ? CONFIG.FAKTOR_LETIH : 1;
    a.campaignFunds -= t.dana; pastikan81(a); a.belanja += t.dana;   // v14.81: jejak perbelanjaan
    if (t.gain[1] > 0) { gain = r1(antara(r, t.gain[0], t.gain[1]) * m * faktorJentera(a.jentera) * faktorTurun(a.voterSupport) * CONFIG.SKALA_GAIN * letih); }
    a.jentera = clamp(a.jentera + t.jentera, 0, 100);
    a.voterSupport = clamp(r1(a.voterSupport + gain), 0, 100);
    if (t.id === 'derma') { var d = Math.round(antara(r, 1000, 3000) * (0.5 + a.partiPopulariti / 100) / 50) * 50; a.campaignFunds += d; a.dermaGuna += 1; mesej = 'Derma terkumpul RM ' + d.toLocaleString('ms-MY') + '.'; }
    else if (t.id === 'rehat') { mesej = 'Jentera berehat (+' + t.jentera + '%).'; }
    else { mesej = t.nama + ': sokongan +' + gain + '%' + (m !== 1 ? ' (×' + m + ')' : '') + (letih < 1 ? ' (keletihan mengurangkan kesan)' : '') + '.'; }
    a.hari += 1; a.hariBaki = CONFIG.HARI - a.hari;
    a.voterSupport = clamp(r1(a.voterSupport - CONFIG.TEKANAN_LAWAN_HARIAN), 0, 100);
    a.log.unshift({ hari: a.hari, teks: mesej }); a.log = a.log.slice(0, 10);
    var res = simpan(prk, {}, { log: { tindakan: 'prk_hari', nama: t.nama + ' (hari ' + a.hari + ')', peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    laras({ stress: t.stress + CONFIG.STRESS_HARIAN });                  // Stress naik pantas: kos tindakan + kenaikan harian
    return { ok: true, mesej: mesej, gain: gain, tamat: a.hariBaki <= 0 };
  }

  /* ------------------------------------------------------------------------
     v14.81: ciri pilihan raya v14.78 untuk PRK (kempen 7 hari): Hari Penamaan, debat calon, tokoh turun padang,
     hari mengundi (keluar mengundi, gerak / PACA), kiraan langsung, kiraan semula (< 4%), penyata 31 hari.
     Tidak dibawa: undi awal, balik mengundi, lawatan kem. Angka daripada PRU CONFIG.V78; pulangan berkurang (KHAS) terpakai.
     ------------------------------------------------------------------------ */
  var P78 = { DEBAT: { hariMin: 2, hariMaks: 5 }, TOKOH: { hariMaks: 5 }, TURNOUT: { DUN: 60, PARLIMEN: 64 } };
  function V78() { var P = PRU(); return P && P.CONFIG ? P.CONFIG.V78 : null; }
  function benihPRK(teks) { var Sv = S(); return Sv && Sv.rngBerbenih ? Sv.rngBerbenih(teks) : Math.random; }
  function pastikan81(a) {
    var V = V78(); if (!a || !V) { return a; }
    if (a.belanja == null) { a.belanja = 0; }
    if (!a.mengundi) { var rb = benihPRK('prk81|' + a.nama + '|' + a.jenis); a.mengundi = { hari: rb() < V.MENGUNDI.peluangKerja ? 'kerja' : 'sabtu', cuaca: rb() < V.MENGUNDI.peluangHujan ? 'hujan' : 'cerah', arahan: null }; }
    a.candidateType = a.jenis === 'DUN' ? 'DUN' : 'PARLIMEN';
    return a;
  }
  function turnoutPRK(a) {
    var V = V78(), M = V.MENGUNDI, m = a.mengundi || {}, t = P78.TURNOUT[a.jenis === 'DUN' ? 'DUN' : 'PARLIMEN'];
    if (m.cuaca === 'hujan') { t += M.hujan; } if (m.hari === 'kerja') { t += M.kerja; } if (m.arahan === 'gerak') { t += M.gerak.turnout; }
    return t;
  }
  function aktifPRK() { var p = S().loadPlayer(), prk = getPRK(p), a = prk.aktif; if (!a || a.fasa !== 'kempen') { return null; } pastikan81(a); return { p: p, prk: prk, a: a }; }
  function logPRK(a, teks) { a.log.unshift({ hari: a.hari, teks: teks }); a.log = a.log.slice(0, 10); }
  function status81(p, a) {
    var x = {};
    x.penamaan = a.hari === 0 && !a.penamaan && !a.tanpaBertanding ? null : 'Hanya pada hari penamaan (sebelum hari pertama kempen).';
    x.debat = a.debat ? 'Debat sudah diadakan.' : a.hari < P78.DEBAT.hariMin || a.hari > P78.DEBAT.hariMaks ? 'Debat diadakan antara hari ke-' + P78.DEBAT.hariMin + ' dan ke-' + P78.DEBAT.hariMaks + '.' : null;
    x.tokoh = a.tokoh ? 'Tokoh sudah dijemput.' : a.hari < 1 || a.hari > P78.TOKOH.hariMaks ? 'Boleh dijemput dari hari ke-1 hingga ke-' + P78.TOKOH.hariMaks + '.' : a.bebas ? 'Calon Bebas tiada tokoh parti.' : null;
    return x;
  }
  function penamaanPRK(pilihan, o) {
    var x = aktifPRK(); if (!x) { return { ok: false, ralat: 'Tiada kempen kilat aktif.' }; }
    var a = x.a, p = x.p, P0 = V78().PENAMAAN, r = rng(o), kes = {}, m, stres = 0, Pk = PRU(), st = status81(p, a);
    if (st.penamaan) { return { ok: false, ralat: st.penamaan }; }
    if (['bantah', 'arak', 'sederhana'].indexOf(pilihan) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (pilihan === 'bantah') {
      if ((Number(p.ap) || 0) < P0.bantah.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
      kes.ap = -P0.bantah.ap;
      if (r() < P0.bantah.semua) { a.tanpaBertanding = true; a.hari = CONFIG.HARI; a.hariBaki = 0; m = 'Bantahan diterima: kertas penamaan lawan ditolak. Anda MENANG TANPA BERTANDING!'; }
      else { m = 'Pegawai Pengurus menolak bantahan anda. Semua calon sah.'; stres = 1; }
    } else if (pilihan === 'arak') {
      a.jentera = clamp(a.jentera + P0.arak.jentera, 0, 100);
      if (r() < P0.arak.gaduh) { a.voterSupport = clamp(a.voterSupport + P0.arak.vsGaduh, 0, 100); m = 'Perarakan penyokong bertembung dengan penyokong lawan. Sokongan ' + P0.arak.vsGaduh + '%, jentera +' + P0.arak.jentera + '%.'; stres = 2; }
      else { a.voterSupport = clamp(a.voterSupport + P0.arak.vs, 0, 100); Pk.tambahKhas(a, P0.arak.vs); m = 'Perarakan penyokong meriah. Sokongan +' + P0.arak.vs + '%, jentera +' + P0.arak.jentera + '%.'; }
    } else { m = 'Penamaan sederhana tanpa perarakan. Stres ' + P0.sederhana.stress + '.'; stres = P0.sederhana.stress; }
    a.penamaan = pilihan; logPRK(a, '📝 Hari Penamaan: ' + m);
    var res = simpan(x.prk, kes, { log: { tindakan: 'prk_penamaan', nama: 'Hari Penamaan PRK: ' + pilihan, peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    if (stres) { laras({ stress: stres }); }
    return { ok: true, mesej: '📝 ' + m, tanpaBertanding: !!a.tanpaBertanding };
  }
  function debatPRK(pendekatan, o) {
    var x = aktifPRK(); if (!x) { return { ok: false, ralat: 'Tiada kempen kilat aktif.' }; }
    var a = x.a, p = x.p, D = V78().DEBAT, c = D.pilihan[pendekatan], kes = {}, m, st = status81(p, a), Pk = PRU();
    if (st.debat) { return { ok: false, ralat: st.debat }; }
    if (!c) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var prf = PRU().PENGGANDA ? a.constituencyType : null;
    if (pendekatan === 'tolak') {
      a.voterSupport = clamp(a.voterSupport + c.vs, 0, 100); m = 'Anda menolak jemputan debat. Lawan menuduh anda "lari debat": sokongan ' + c.vs + '%.';
    } else {
      var PDb = modul('MyPolitikPendidikan', 'pendidikan.js'), bd = 0; try { bd = PDb && PDb.bonusDebat ? PDb.bonusDebat(p) : 0; } catch (e) { bd = 0; }
      var pel = clamp(c.p + bd + ((Number(p.reputasi) || 50) - 50) / 200 - ((Number(p.stress) || 0) >= 70 ? 0.1 : 0), 0.1, 0.9), tv = o && typeof o.nilai === 'number' ? clamp(o.nilai, 0, 1) : null, jaya = tv === null ? rng(o)() < pel : tv >= 0.5;   // v16.48
      var ml = c.profil && c.profil[prf] ? c.profil[prf] : 1, vs = r1(tv === null ? (jaya ? c.jaya * ml : c.gagal) : c.gagal + (c.jaya * ml - c.gagal) * tv);
      a.voterSupport = clamp(r1(a.voterSupport + vs), 0, 100); if (vs > 0) { Pk.tambahKhas(a, vs); }
      m = 'Debat calon (' + c.nama + '): ' + (jaya ? 'anda menguasai pentas' : 'anda tersilap langkah') + '. Sokongan ' + (vs > 0 ? '+' : '') + vs + '%' + (tv === null ? ' (peluang ' + Math.round(pel * 100) + '%)' : '') + '.';
    }
    a.debat = pendekatan; logPRK(a, '🎙️ ' + m);
    var res = simpan(x.prk, kes, { log: { tindakan: 'prk_debat', nama: 'Debat calon PRK: ' + pendekatan, peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    laras({ stress: D.stress });
    return { ok: true, mesej: '🎙️ ' + m };
  }
  function tokohPRK(jenis, o) {
    var x = aktifPRK(); if (!x) { return { ok: false, ralat: 'Tiada kempen kilat aktif.' }; }
    var a = x.a, p = x.p, T = V78().TOKOH, c = T[jenis], kes = {}, m, st = status81(p, a), Pk = PRU();
    if (st.tokoh) { return { ok: false, ralat: st.tokoh }; }
    if (!c || !c.vs) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (jenis === 'presiden' && Pk.adalahPresiden && Pk.adalahPresiden(p)) { return { ok: false, ralat: 'Anda sendiri Presiden parti.' }; }
    if (jenis === 'gabungan' && (Number(Pk.getPRU(p).hubunganGabungan) || 0) < c.hubungan) { return { ok: false, ralat: 'Hubungan gabungan perlu sekurang-kurangnya ' + c.hubungan + '.' }; }
    var pel = clamp(T.asas + T.marginal + (((p.kesetiaan && p.kesetiaan.ajk) || 50) - 50) / 200, 0.1, 0.95), setuju = rng(o)() < pel;   // PRK sentiasa dianggap kerusi panas
    a.tokoh = { jenis: jenis, setuju: setuju };
    if (setuju) {
      a.voterSupport = clamp(a.voterSupport + c.vs, 0, 100); Pk.tambahKhas(a, c.vs); if (c.jentera) { a.jentera = clamp(a.jentera + c.jentera, 0, 100); } if (c.ajk) { kes.kesetiaan = { ajk: c.ajk }; }
      m = c.nama + ' turun padang ke kawasan anda. Sokongan +' + c.vs + '%' + (c.jentera ? ', jentera +' + c.jentera + '%' : '') + (c.ajk ? '. Anda kini terhutang budi (Kesetiaan AJK ' + c.ajk + ')' : '') + '.';
    } else { m = c.nama + ' tidak dapat hadir kerana jadual padat (peluang ' + Math.round(pel * 100) + '%).'; }
    logPRK(a, '⭐ ' + m);
    var res = simpan(x.prk, kes, { log: { tindakan: 'prk_tokoh', nama: 'Jemput tokoh PRK: ' + c.nama, peringkat: 'ahli' } });
    return res.ok ? { ok: true, setuju: setuju, mesej: '⭐ ' + m } : { ok: false, ralat: res.ralat };
  }
  function arahanMengundiPRK(id) {
    var x = aktifPRK(); if (!x) { return { ok: false, ralat: 'Tiada kempen kilat aktif.' }; }
    var a = x.a, M = V78().MENGUNDI;
    if (a.hariBaki > 0) { return { ok: false, ralat: 'Hari mengundi belum tiba.' }; }
    if (a.tanpaBertanding) { return { ok: false, ralat: 'Anda menang tanpa bertanding.' }; }
    if (['gerak', 'paca', 'biasa'].indexOf(id) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (a.mengundi.arahan) { return { ok: false, ralat: 'Arahan sudah diberi.' }; }
    var dana = id === 'gerak' ? M.gerak.dana[a.candidateType] : id === 'paca' ? M.paca.dana : 0;
    if (dana > a.campaignFunds) { return { ok: false, ralat: 'Dana kempen tidak cukup (RM ' + dana.toLocaleString('ms-MY') + ').' }; }
    a.campaignFunds -= dana; a.belanja += dana; a.mengundi.arahan = id;
    var res = simpan(x.prk, {}, { log: { tindakan: 'prk_mengundi', nama: 'Arahan hari mengundi PRK: ' + id, peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: id === 'gerak' ? '🚐 Jentera menggerakkan penyokong keluar mengundi.' : id === 'paca' ? '🧾 PACA ditempatkan di setiap saluran.' : '☕ Hari mengundi berjalan seperti biasa.' } : { ok: false, ralat: res.ralat };
  }
  function infoMengundiPRK(a) {
    pastikan81(a); var V = V78(), Pk = PRU();
    return { hari: a.mengundi.hari, cuaca: a.mengundi.cuaca, arahan: a.mengundi.arahan, turnout: turnoutPRK(a), paca: Pk.adaPACA(a), undiAwal: 0, belanja: a.belanja, had: V.HAD[a.candidateType],
      kos: { gerak: V.MENGUNDI.gerak.dana[a.candidateType], paca: V.MENGUNDI.paca.dana }, tanpaBertanding: !!a.tanpaBertanding };
  }

  /* ------------------------------------------- 3. KEPUTUSAN & IMPAK PRK */
  /** Undi PRK: sokongan kempen + sentimen nasional (ayunan protes lebih besar daripada PRU) + isu rawak. */
  function hitungKeputusan(p, a, o) {
    var r = rng(o), rawak = (r() + r() + r() - 1.5) * 5;                         // +/- ~7.5: PRK lebih tidak menentu
    var sentimen = a.sentimenSemasa * CONFIG.SENTIMEN_KESAN * (a.pertahan ? 1 : 0.8);    // kerusi lawan kurang terkesan sentimen parti
    var s1 = clamp(30 + a.voterSupport * 0.4 + sentimen + rawak * 0.5, 5, 95);
    /* v14.81: keluar mengundi, gerak / PACA, pulangan berkurang (seperti PRU v14.78 / v14.80) */
    pastikan81(a); var Pk = PRU(), V = V78(), M78 = V.MENGUNDI, to = turnoutPRK(a);
    if (a.tanpaBertanding) { return { menang: true, tanpaBertanding: true, anda: 100, lawan: 0, lawanNama: a.lawan, sentimen: r1(sentimen), majoritiPct: 100, jumlahUndi: 0, majoriti: 0, kiraan: [] }; }
    s1 += (to - P78.TURNOUT[a.candidateType]) * M78.kesan * (s1 >= 50 ? 1 : -1);
    if (a.mengundi.arahan === 'gerak') { s1 += M78.gerak.s1; }
    if (!Pk.adaPACA(a) && (Number(a.jentera) || 0) < M78.tanpaPaca.jentera) { s1 += M78.tanpaPaca.s1; }
    s1 = clamp(s1 - Pk.potongKhas(a) + (a.waris ? Number(a.waris.simpati) || 0 : 0), 5, 95);
    var lawan = 100 - s1, menang = s1 > lawan, c = CONFIG[a.jenis];
    var jumlah = Math.round(antara(r, c.pengundi[0], c.pengundi[1]) * 0.7 / 100) * 100;     // keluar mengundi PRK lebih rendah
    var majPct = Math.abs(s1 - lawan);
    return { menang: menang, anda: r1(s1), lawan: r1(lawan), lawanNama: a.lawan, sentimen: r1(sentimen), majoritiPct: r1(majPct), jumlahUndi: jumlah, majoriti: Math.round(majPct / 100 * jumlah / 10) * 10,
      turnout: to, undiAwal: 0, undiRosak: r1(1.2 + (Pk.adaPACA(a) ? 0 : 0.8)), paca: Pk.adaPACA(a), arahan: a.mengundi.arahan || 'biasa' };   // v14.81
  }
  function selesaikan(o) {
    var p = S().loadPlayer(), prk = getPRK(p), a = prk.aktif;
    if (!a || a.fasa !== 'kempen') { return { ok: false, ralat: 'Tiada kempen untuk diselesaikan.' }; }
    if (a.hariBaki > 0) { return { ok: false, ralat: 'Kempen belum tamat (' + a.hariBaki + ' hari lagi).' }; }
    var k = hitungKeputusan(p, a, o), c = CONFIG[a.jenis], kes = { myr: Math.max(0, a.campaignFunds || 0) }, ipD, patch = {}, kab = KB(), kb = kab && kab.getKabinet ? kab.getKabinet(p) : null;
    var pru = PRU().getPRU(p);
    if (!a.tanpaBertanding) {   // v14.81: kiraan semula (< 4%), kiraan langsung, perbelanjaan, penyata 31 hari
      var Pk = PRU(), kk = { menang: k.menang, anda: k.anda, tertinggiLain: k.lawan, majoritiPct: k.majoritiPct, majoriti: k.majoriti, jumlahUndi: k.jumlahUndi, pecah: [{ ke: 'anda', nilai: k.anda }, { ke: 'lawan', nilai: k.lawan }] };
      Pk.kiraSemula(a, kk, rng(o));
      k.menang = kk.menang; k.anda = kk.anda; k.lawan = kk.tertinggiLain; k.majoritiPct = kk.majoritiPct; k.majoriti = kk.majoriti; if (kk.kiraSemula) { k.kiraSemula = kk.kiraSemula; }
      k.kiraan = Pk.janaKiraan({ kerusi: { nama: a.nama }, undiAwal: 0, candidateType: a.candidateType }, { anda: k.anda, tertinggiLain: k.lawan });
      k.belanja = Number(a.belanja) || 0; k.had = V78().HAD[a.candidateType]; k.lebihHad = k.belanja > k.had;
      pru.penyata = { tenggat: idx(p) + V78().PENYATA.bulan, belanja: k.belanja, had: k.had, kerusi: a.nama, siap: false };
    }
    if (k.menang) {
      var bonus = clamp(c.ganjaranIp + Math.round(Math.min(60, k.majoritiPct * 3)), c.ganjaranIp, c.ganjaranIp + 60) + (a.pertahan ? 0 : 40);   // merampas kerusi lawan = bonus tambahan
      ipD = bonus; k.bonusIp = bonus;
      kes.reputasi = CONFIG.MENANG.reputasi;
      var kes2 = p.kesetiaan || {};
      patch.kesetiaan = Object.assign({}, kes2, { akarUmbi: clamp((Number(kes2.akarUmbi) || 50) + CONFIG.MENANG.akarUmbi, 0, 100), ajk: clamp((Number(kes2.ajk) || 50) + CONFIG.MENANG.ajk, 0, 100) });
      var jnPrk = a.jenis === 'DUN' ? 'ADUN' : 'MP', Pk = PRU(), kjPrk = Pk && Pk.kerajaanSemasa ? Pk.kerajaanSemasa(p, jnPrk, { rampas: !a.pertahan }) : null;   // v13.29: ikut kad kerusi, bukan status kerusi lain
      var stSama = [pru.status, pru.statusKedua].filter(function (x) { return x && x.jenis === jnPrk; })[0];
      var stPrk = { jenis: jnPrk, kerusi: a.nama, sejakTahun: p.tahun, sejakBulan: p.bulan, kerajaan: a.bebas ? false : (kjPrk !== null ? kjPrk : !!((stSama || pru.status || {}).kerajaan)), prk: true };
      if (a.bebas) { stPrk.bebas = true; }   // v14.66: menang sebagai Bebas (menyertai parti kemudian = kerusi dikosongkan, Perkara 49A(1)(b))
      if (pru.status && pru.status.jenis !== stPrk.jenis) { pru.statusKedua = stPrk; } else { pru.status = stPrk; }      // v7.55: menang PRK jenis lain = kerusi kedua
      k.stabil = kb && kb.hasGovernmentRole ? 'KPI Portfolio +' + CONFIG.MENANG.kabRating + '%, risiko rombakan ' + CONFIG.MENANG.kabRombak : 'Sokongan akar umbi & AJK kukuh';
    } else {
      var f = a.pertahan ? CONFIG.KALAH.penaltiPertahan : 1;
      ipD = -Math.min(Number(p.ip) || 0, Math.round(c.penaltiIp * f)); k.penaltiIp = -ipD;
      kes.reputasi = Math.round(CONFIG.KALAH.reputasi * f);
      var ks = p.kesetiaan || {};
      patch.kesetiaan = Object.assign({}, ks, { akarUmbi: clamp((Number(ks.akarUmbi) || 50) + Math.round(CONFIG.KALAH.akarUmbi * f), 0, 100), ajk: clamp((Number(ks.ajk) || 50) + Math.round(CONFIG.KALAH.ajk * f), 0, 100) });
      k.stabil = kb && kb.hasGovernmentRole ? 'KPI Portfolio ' + CONFIG.KALAH.kabRating + '%, risiko rombakan +' + CONFIG.KALAH.kabRombak + ', tekanan +' + CONFIG.KALAH.kabTekanan : 'Sokongan akar umbi & AJK merosot';
    }
    patch.ip = Math.max(0, (Number(p.ip) || 0) + ipD);
    var rek = { jenis: a.jenis, kerusi: a.nama, hasil: k.menang ? 'menang' : 'kalah', anda: k.anda, majoriti: k.majoriti, pertahan: a.pertahan, tahun: p.tahun, bulan: p.bulan };
    prk.sejarah = (prk.sejarah || []).concat([rek]).slice(-10);
    k.rekod = rek; var SBk = root.MyPolitikSumbangan; if (SBk) { Object.assign(patch, SBk.bakiKempen(p, a, kes)); } a.fasa = 'keputusan'; a.keputusan = k; a.campaignFunds = 0;   // v17.24
    var res = S().applyEffects(kes, { kiraTindakan: false, pindahan: true, patch: Object.assign({ prk: prk, pru: pru }, patch), log: { tindakan: 'prk_keputusan', nama: (k.menang ? 'MENANG PRK ' : 'KALAH PRK ') + a.nama, peringkat: 'ahli' } });   // v8.0: baki dana kempen dipulangkan tanpa bonus sayap
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    try { var KSm = modul('MyPolitikKerusiSemasa', 'kerusi-semasa.js'); if (KSm && KSm.selepasPRKPemain) { KSm.selepasPRKPemain(a, k.menang); } } catch (eKS) { /* v13.26: carta hemisikal; abaikan */ }
    laras({ stress: k.menang ? CONFIG.MENANG.stress : CONFIG.KALAH.stress });
    if (kab && kab.getKabinet && kb && kb.hasGovernmentRole) {                       // kestabilan jawatan kerajaan
      var p2 = S().loadPlayer(), k2 = kab.getKabinet(p2), m = k.menang ? CONFIG.MENANG : CONFIG.KALAH;
      k2.governanceRating = clamp(k2.governanceRating + m.kabRating, 0, 100);
      k2.risikoRombak = clamp(k2.risikoRombak + m.kabRombak, 0, 100);
      k2.popularitiNasional = clamp(k2.popularitiNasional + m.kabPop, 0, 100);
      if (!k.menang) { k2.tekananPolitik = clamp(k2.tekananPolitik + CONFIG.KALAH.kabTekanan, 0, 100); }
      S().applyEffects({}, { kiraTindakan: false, patch: { kabinet: k2 } });
    }
    return { ok: true, keputusan: k };
  }
  function tutupKeputusan() {
    var p = S().loadPlayer(), prk = getPRK(p), a = prk.aktif;
    if (!a || a.fasa !== 'keputusan') { return { ok: false }; }
    prk.aktif = null;
    var res = simpan(prk, {}, { log: { tindakan: 'prk_tamat', nama: 'PRK ditutup', peringkat: 'bulan' } });
    return { ok: !!(res && res.ok) };
  }

  function ringkasan(p) {
    var prk = getPRK(p), a = prk.aktif;
    return { aktif: a, fasa: a ? a.fasa : null, sentimen: sentimenNasional(p), sejarah: prk.sejarah, kelayakan: a ? kelayakan(p) : null, sebab: a ? SEBAB[a.sebab] : '', peruntukan: a ? peruntukanPilihan(p) : null };
  }

  return {
    CONFIG: CONFIG, TINDAKAN: TINDAKAN, SEBAB: SEBAB,
    setRng: function (f) { rngLalai = f || Math.random; },
    getPRK: getPRK, sentimenNasional: sentimenNasional, triggerByElection: triggerByElection, prosesBulan: prosesBulan,
    kelayakan: kelayakan, mohonCalon: mohonCalon, tidakBertanding: tidakBertanding, peruntukanPilihan: peruntukanPilihan,
    byElectionCampaign: byElectionCampaign, keadaanKempen: keadaanKempen, tindakanKilat: tindakanKilat,
    hitungKeputusan: hitungKeputusan, selesaikan: selesaikan, tutupKeputusan: tutupKeputusan, ringkasan: ringkasan,
    /* v14.81 */ penamaanPRK: penamaanPRK, debatPRK: debatPRK, tokohPRK: tokohPRK, arahanMengundiPRK: arahanMengundiPRK, infoMengundiPRK: infoMengundiPRK, status81: status81, turnoutPRK: turnoutPRK
  };
});
/* js/ElectionEngine.js */
;/* ==========================================================================
   Nusa Politik — js/ElectionEngine.js   (v7.25)
   Fasad nipis ("enjin") yang menyatukan modul sedia ada di bawah satu nama. TIADA kod dialihkan:
     .PRU        = MyPolitikPRU       (pru.js)       PRU/PRN: pencalonan, kempen, manifesto, keputusan FPTP, keputusan nasional
     .PRK        = MyPolitikPRK       (prk.js)       Pilihan Raya Kecil
     .Pemilihan  = MyPolitikElection  (election.js)  pemilihan dalaman parti (blok, undi, jawatan)
     .Demografi  = MyPolitikData      (data.js)      demografi kawasan & data Sheets
   Modul asal dimuat secara malas (lazy) pada akses pertama, jadi susunan <script> tidak kritikal.
   Penggunaan: NusaEngine.Election.PRU.kelayakan(p);  ElectionEngine.PRK.getPRK(p);
   ========================================================================== */
(function (root) {
  'use strict';
  function ambil(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  var enjin = {};
  Object.defineProperty(enjin, 'PRU', { enumerable: true, get: function () { return ambil('MyPolitikPRU', 'pru.js'); } });
  Object.defineProperty(enjin, 'PRK', { enumerable: true, get: function () { return ambil('MyPolitikPRK', 'prk.js'); } });
  Object.defineProperty(enjin, 'Pemilihan', { enumerable: true, get: function () { return ambil('MyPolitikElection', 'election.js'); } });
  Object.defineProperty(enjin, 'Demografi', { enumerable: true, get: function () { return ambil('MyPolitikData', 'data.js'); } });
  root.NusaEngine = root.NusaEngine || {};
  root.NusaEngine.Election = enjin;
  root.ElectionEngine = enjin;
  if (typeof module === 'object' && module.exports) { module.exports = enjin; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
/* js/CabinetEngine.js */
;/* ==========================================================================
   Nusa Politik — js/CabinetEngine.js   (v7.25)
   Fasad nipis ("enjin") yang menyatukan modul sedia ada di bawah satu nama. TIADA kod dialihkan:
     .Kabinet = MyPolitikKabinet (kabinet.js)  pelantikan portfolio (lobi, PM/TPM), KPI tadbir urus, dilema kementerian, CDF, rombakan
   Modul asal dimuat secara malas (lazy) pada akses pertama, jadi susunan <script> tidak kritikal.
   Penggunaan: CabinetEngine.ringkasan(p);  CabinetEngine.lobiPortfolio(id);  CabinetEngine.lantikKanan('PERDANA_MENTERI');
   ========================================================================== */
(function (root) {
  'use strict';
  function ambil(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  var enjin = {};
  Object.defineProperty(enjin, 'Kabinet', { enumerable: true, get: function () { return ambil('MyPolitikKabinet', 'kabinet.js'); } });
  enjin.ringkasan = function () { var m = ambil('MyPolitikKabinet', 'kabinet.js'); return m.ringkasan.apply(m, arguments); };
  enjin.bukaLobi = function () { var m = ambil('MyPolitikKabinet', 'kabinet.js'); return m.bukaLobi.apply(m, arguments); };
  enjin.lobiPortfolio = function () { var m = ambil('MyPolitikKabinet', 'kabinet.js'); return m.lobiPortfolio.apply(m, arguments); };
  enjin.lantikKanan = function () { var m = ambil('MyPolitikKabinet', 'kabinet.js'); return m.lantikKanan.apply(m, arguments); };
  enjin.prosesBulan = function () { var m = ambil('MyPolitikKabinet', 'kabinet.js'); return m.prosesBulan.apply(m, arguments); };
  enjin.jawabAcara = function () { var m = ambil('MyPolitikKabinet', 'kabinet.js'); return m.jawabAcara.apply(m, arguments); };
  enjin.salurCDF = function () { var m = ambil('MyPolitikKabinet', 'kabinet.js'); return m.salurCDF.apply(m, arguments); };
  root.NusaEngine = root.NusaEngine || {};
  root.NusaEngine.Cabinet = enjin;
  root.CabinetEngine = enjin;
  if (typeof module === 'object' && module.exports) { module.exports = enjin; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
/* js/WingEngine.js */
;/* ==========================================================================
   Nusa Politik — js/WingEngine.js   (v7.25)
   Fasad nipis ("enjin") yang menyatukan modul sedia ada di bawah satu nama. TIADA kod dialihkan:
     .Sayap = MyPolitikSayap (sayap.js)  Pemuda/Puteri/Wanita, peralihan umur
     .Blok  = MyPolitikBlok  (blok.js)   undi blok & tawar-menawar Ketua Bahagian
     .Misi  = MyPolitikMisi  (misi.js)   misi sayap bulanan
   Modul asal dimuat secara malas (lazy) pada akses pertama, jadi susunan <script> tidak kritikal.
   Penggunaan: WingEngine.Sayap.cadangan(jantina, umur);  WingEngine.Blok;  WingEngine.Misi;
   ========================================================================== */
(function (root) {
  'use strict';
  function ambil(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  var enjin = {};
  Object.defineProperty(enjin, 'Sayap', { enumerable: true, get: function () { return ambil('MyPolitikSayap', 'sayap.js'); } });
  Object.defineProperty(enjin, 'Blok', { enumerable: true, get: function () { return ambil('MyPolitikBlok', 'blok.js'); } });
  Object.defineProperty(enjin, 'Misi', { enumerable: true, get: function () { return ambil('MyPolitikMisi', 'misi.js'); } });
  root.NusaEngine = root.NusaEngine || {};
  root.NusaEngine.Wing = enjin;
  root.WingEngine = enjin;
  if (typeof module === 'object' && module.exports) { module.exports = enjin; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
/* js/pru-ui.js */
;/* ==========================================================================
   Nusa Politik — js/pru-ui.js   (v7.3 / v7.4)
   UI Dashboard bagi Sistem PRU/PRN (js/pru.js) dan Kabinet & EXCO (js/kabinet.js):
     - kad status PRU, Dashboard Kempen 14 hari (Tindakan / Final Push / kejutan), kad Janji Manifesto,
       kad Pentadbiran (Tadbir Urus), lencana ADUN / MP / EXCO / Menteri;
     - modal: Pengisytiharan & Pencalonan, Rundingan Kerusi, Manifesto (3 janji) & Peruntukan, Kejutan, Keputusan,
       Lobi Portfolio, Acara Pentadbiran.
   Bergantung pada W.NusaUI (modal, toast, render, esc, fmt) yang didedahkan oleh js/app.js.
   ========================================================================== */
(function (W) {
  'use strict';
  /** v10.0: parti Sarawak (PBB mod penuh; PRS dan lain-lain mod ringan) guna enjin Sarawak yang sama. */
  function SW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }
  var PRU = W.MyPolitikPRU, KB = W.MyPolitikKabinet, S = W.MyPolitikSave;
  if (!PRU || !S) { return; }
  var BULAN = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
  var sibuk = false;
  var PK = W.MyPolitikPRK;

  function U() { return W.NusaUI; }
  function esc(s) { return U() ? U().esc(s) : String(s); }
  function fmt(n) { return Number(n || 0).toLocaleString('ms-MY'); }
  function modal(o) { return U().modal(o); }
  function toast(t, j) { if (U()) { U().toast(t, j); } }
  function segarkan() { if (U()) { U().render(); } }
  function tanda(n) { return (n > 0 ? '+' : '') + n; }

  var CSS = '' +
    '.exco-tab{display:flex;gap:4px;border-bottom:2px solid var(--garis,var(--border));margin:8px 0}.exco-tab button{background:none;border:0;padding:6px 10px;font-weight:700;color:var(--muted,inherit);cursor:pointer}.exco-tab button.on{color:var(--text,inherit);border-bottom:3px solid var(--gold);margin-bottom:-2px}' +
    '.exco-tx{border:1px solid var(--garis,var(--border));border-left:4px solid var(--gold);border-radius:8px;padding:8px 10px;margin:6px 0}.exco-tx p{margin:2px 0 4px;font-size:.82rem}.exco-tx small{display:inline-block;background:var(--bg-elev-1);border-radius:6px;padding:1px 6px;margin:2px 4px 2px 0;font-size:.74rem}' +
    '.exco-ip{display:block;height:6px;background:var(--bg-elev-1);border-radius:6px;overflow:hidden;margin:4px 0 2px;max-width:220px}.exco-ip i{display:block;height:100%;background:var(--gold)}' +
    '.pru-hari{display:flex;gap:3px;margin:6px 0 10px}.pru-hari i{flex:1;height:14px;border:2px solid var(--garis,var(--border));border-radius:2px;background:var(--bg-elev-1)}' +
    '.pru-hari i.d{background:var(--red)}.pru-hari i.n{background:var(--gold)}.pru-hari i.f{border-style:dashed}' +
    '.pru-pecah{display:flex;height:26px;border:2px solid var(--garis,var(--border));border-radius:4px;overflow:hidden;margin:6px 0}' +
    '.pru-pecah div{display:flex;align-items:center;justify-content:center;gap:4px;padding:0 4px;color:#fff;font-size:.72rem;font-weight:800;min-width:0;white-space:nowrap;overflow:hidden}' +
    '.pru-pecah div span{overflow:hidden;text-overflow:ellipsis;min-width:0}.pru-pecah div b{flex-shrink:0}' +
    '.pru-pecah-ket{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:.76rem;margin:-2px 0 6px}.pru-pecah-ket i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px;vertical-align:-1px}' +
    '.pru-pecah-ket .anda i{background:#14994F}.pru-pecah-ket .lawan i{background:#C8102E}.pru-pecah-ket .rakan i{background:#555}' +
    '.pru-pecah .anda{background:#14994F}.pru-pecah .lawan{background:#C8102E}.pru-pecah .rakan{background:#555}' +
    '.pru-log{margin:8px 0 0;padding:0;list-style:none;font-size:.8rem}.pru-log li{border-left:4px solid var(--garis,var(--border));padding-left:8px;margin:4px 0;color:var(--text-muted)}' +
    '.pru-final{background:var(--red);color:#fff;border:2px solid var(--garis,#111);padding:6px 10px;font-weight:900;font-size:.8rem;text-transform:uppercase;margin:10px 0 8px;text-align:center}' +
    '.pru-menang{background:#14994F;color:#fff;border:3px solid var(--garis,#111);padding:10px;text-align:center;font-weight:900;font-size:1.1rem;text-transform:uppercase;margin-bottom:8px}' +
    '.pru-nas{display:flex;height:28px;border:2px solid var(--garis,var(--border));border-radius:6px;overflow:hidden;margin:8px 0}.pru-nas div{display:flex;align-items:center;justify-content:center;gap:4px;color:#fff;font-size:.72rem;font-weight:800;min-width:0;white-space:nowrap;overflow:hidden}' +
    '.pru-nas .p{background:#C8102E}.pru-nas .r{background:#2B6CB0}.pru-nas .b{background:#555}' +
    '.pru-kalah{background:#555}.pru-ok{color:#14994F;font-weight:800}.pru-ng{color:#D3162F;font-weight:800}' +
    '.pru-jns{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0}.pru-pilih{display:grid;gap:8px;margin:8px 0}' +
    '.pru-pilih label{display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border:2px solid var(--garis,var(--border));border-radius:6px;cursor:pointer;background:var(--bg-elev-2)}' +
    '.pru-pilih label small{display:block;color:var(--text-muted)}.pru-pilih input{margin-top:3px;accent-color:var(--red)}' +
    /* v12.7: panel Kaji Selidik */
    '.pl-kad{border:2px solid var(--garis,var(--border));border-radius:8px;padding:8px 10px;margin:10px 0;background:var(--bg-elev-2)}.pl-kad summary{cursor:pointer;font-weight:800;min-height:32px;display:flex;gap:6px;align-items:flex-start;list-style:none}.pl-kad summary::-webkit-details-marker{display:none}.pl-kad summary::before{content:"▸";flex:none}.pl-kad[open] summary::before{content:"▾"}' +
    '.pl-sum{display:inline-flex;flex-direction:column;gap:2px;vertical-align:top}.pl-sum__r{font-weight:600;font-size:.78rem;color:var(--text-muted)}.pl-sum__r .pl-st{font-size:.7rem;padding:0 8px}.pl-kad[open] .pl-sum__r{display:none}' +
    '.pl-meta{font-size:.75rem;color:var(--text-muted);margin:2px 0 6px}.pl-atas{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:4px 0}' +
    '.pl-st{display:inline-block;padding:2px 10px;border:2px solid var(--garis,#111);border-radius:999px;font-weight:900;font-size:.78rem;color:#fff}.pl-st--Selamat{background:#14994F}.pl-st--Marginal{background:#C98A00}.pl-st--Ketinggalan{background:#C8102E}' +
    '.pl-bar{display:flex;height:22px;border:2px solid var(--garis,var(--border));border-radius:4px;overflow:hidden;margin:6px 0 2px}.pl-bar i{display:grid;place-items:center;font:800 .68rem/1 system-ui;font-style:normal;color:#fff;white-space:nowrap;overflow:hidden;min-width:0}' +
    '.pl-bar .a{background:#14994F}.pl-bar .r{background:#555}.pl-bar .l{background:#C8102E}.pl-bar .u{background:repeating-linear-gradient(45deg,#9AA0AA 0 6px,#B8BDC6 6px 12px);color:#111}' +
    '.pl-swing{font-size:.8rem;margin:2px 0 8px}.pl-spark{display:flex;align-items:flex-end;gap:2px;height:26px;margin:2px 0 8px}.pl-spark i{flex:1;background:#14994F;opacity:.75;border-radius:2px 2px 0 0}' +
    '.pl-demo{display:grid;grid-template-columns:auto 1fr auto;gap:4px 8px;align-items:center;font-size:.8rem}.pl-demo .pl-m{height:8px;border-radius:4px;background:#C8102E;overflow:hidden}.pl-demo .pl-m b{display:block;height:100%;background:#14994F}.pl-demo .pl-m--u{background:rgba(128,128,128,.25)}.pl-demo .pl-m--u b{background:repeating-linear-gradient(45deg,#9AA0AA 0 6px,#B8BDC6 6px 12px)}' +
    '.wr-stat{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:6px 0 8px}.wr-stat div{border:2px solid var(--garis,var(--border));border-radius:6px;padding:4px 8px;font-size:.75rem;background:var(--bg-elev-1)}.wr-stat b{display:block;font-size:1rem}' +
    '.wr-zon{display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}.wr-z{border:2px solid var(--garis,var(--border));border-radius:8px;padding:8px;background:var(--bg-elev-1)}.wr-z--3{border-color:#C8102E}' +
    '.wr-z h4{margin:0;font-size:.9rem;display:flex;justify-content:space-between;gap:6px;align-items:center}.wr-hs{font-size:.68rem;font-weight:800;border-radius:999px;padding:1px 8px;color:#fff;white-space:nowrap}.wr-hs--1{background:#14994F}.wr-hs--2{background:#C98A00}.wr-hs--3{background:#C8102E}' +
    '.wr-kh{display:flex;height:10px;border-radius:5px;overflow:hidden;margin:6px 0 2px;background:#C8102E}.wr-kh b{background:#14994F}.wr-meta{display:flex;justify-content:space-between;font-size:.72rem;color:var(--text-muted);margin-bottom:6px}' +
    '.wr-log{margin:8px 0 0;padding:0;list-style:none;font-size:.75rem}.wr-log li{border-left:3px solid var(--garis,var(--border));padding-left:6px;margin:3px 0;color:var(--text-muted)}' +
    '.v78{border:2px dashed var(--border);border-radius:10px;padding:8px 10px;margin:8px 0}.v78 h3{margin:0 0 6px;font-size:.92rem}.v78-btn{display:flex;flex-wrap:wrap;gap:6px}' +
    '.v78-tick{font-family:ui-monospace,monospace;font-size:.76rem;background:#111;color:#fff;border-radius:8px;padding:6px 8px;line-height:1.55;margin:8px 0}.v78-tick b{color:#ffd23f}' +
    '.pl-demo small{color:var(--text-muted);grid-column:2/4;margin-top:-3px}.pl-amaran{background:#FFF2A8;color:#111;border:2px solid #C98A00;border-radius:6px;padding:6px 8px;font-size:.8rem;margin:8px 0 0;font-weight:700}';
  (function () { var s = W.document.createElement('style'); s.textContent = CSS; W.document.head.appendChild(s); })();

  function bar(label, nilai, bahaya, teks) {
    nilai = Math.max(0, Math.min(100, Math.round(nilai)));
    return '<div class="loy__row"><div class="loy__label"><span>' + esc(label) + '</span><b>' + esc(teks || (nilai + '%')) + '</b></div>' +
      '<div class="progress progress--sm' + (bahaya ? ' progress--danger' : '') + '" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + nilai + '"><div class="progress__bar" style="width:' + nilai + '%"></div></div></div>';
  }
  function pecahHtml(pk) {
    /* v16.51 (baris 169, 171): nama parti lawan tidak dijenamakan semula (dahulu UMNO bertukar menjadi parti pemain) */
    /* v15.09: label + peratus sebaris (dahulu display:grid meletakkan peratus pada baris kedua yang terpotong); segmen sempit: peratus sahaja */
    return '<div class="pru-pecah">' + pk.map(function (x) { var lbl = x.nama.replace(/ \((?!Bebas)[^)]+\)$/, ''); return '<div class="' + x.ke + '"' + (x.ke === 'anda' ? '' : ' data-jenama-skip') + ' style="width:' + Math.max(10, x.nilai) + '%" title="' + esc(x.nama + ' ' + Math.round(x.nilai) + '%') + '">' + (x.nilai >= 20 ? '<span>' + esc(lbl) + '</span> ' : '') + '<b>' + Math.round(x.nilai) + '%</b></div>'; }).join('') + '</div>' +
      '<div class="pru-pecah-ket">' + pk.map(function (x) { return '<span class="' + x.ke + '"' + (x.ke === 'anda' ? '' : ' data-jenama-skip') + '><i></i>' + esc(x.nama) + ' <b>' + Math.round(x.nilai) + '%</b></span>'; }).join('') + '</div>';
  }
  function fx(r) { return r ? '<span class="badge badge--gold">' + esc(r) + '</span>' : ''; }

  /* ---------------------------------------------------------------- KAD */
  function ringkasKesan(t) {
    var h = [];
    if (t.dana) { h.push('−RM ' + fmt(t.dana)); }
    if (t.jentera) { h.push('Jentera ' + (t.jentera > 0 ? '+' : '') + t.jentera + '%'); }
    if (t.gain && t.gain[1] > 0) { h.push('Sokongan +' + t.gain[0] + '–' + t.gain[1] + '%'); }
    if (t.hasil) { h.push('Dana +RM ' + fmt(t.hasil[0]) + '–' + fmt(t.hasil[1])); }
    if (t.stress) { h.push('Stress ' + tanda(t.stress)); }
    if (t.risiko) { h.push('Risiko ' + (t.jenisRisiko === 'sprm' ? 'siasatan SPRM' : 'fitnah') + ' ' + Math.round(t.risiko * 100) + '%'); }
    return h.join(' · ');
  }
  /* ---------- v14.78: Hari Penamaan, debat, tokoh, undi awal, perbelanjaan, hari mengundi ---------- */
  var V78 = PRU.CONFIG.V78;
  var HARI_M = { sabtu: 'Sabtu (hujung minggu)', kerja: 'Hari bekerja (cuti umum diisytihar)' }, CUACA = { cerah: '☀️ Cerah', hujan: '🌧️ Hujan petang' };
  function b78(act, label, sebab) { return '<button type="button" class="btn btn--sm btn--ghost" data-pru="v78" data-act="' + act + '"' + (sebab ? ' disabled title="' + esc(sebab) + '"' : '') + '>' + label + '</button>'; }
  function panel78(ck) {
    var v = ck.v78; if (!v) { return ''; }
    var st = v.status, m = v.mengundi, h = '';
    if (!st.penamaan) {
      var P0 = V78.PENAMAAN;
      h += '<div class="v78"><h3>📝 Hari Penamaan Calon</h3><p class="note" style="margin:0 0 6px"><span>Kertas penamaan dan deposit diserahkan.</span> <span>Tempoh bantahan 1 jam: pilih satu sebelum hari pertama kempen.</span></p><div class="v78-btn">' +
        b78('penamaan:bantah', '⚖️ Bantah kertas lawan (' + P0.bantah.ap + ' AP)', null) + b78('penamaan:arak', '🎺 Perarakan penyokong', null) + b78('penamaan:sederhana', '🙏 Penamaan sederhana', null) + '</div>' +
        '<p class="note" style="margin:6px 0 0"><span>Bantahan: ' + Math.round(P0.bantah.tolak * 100) + '% satu kertas ditolak (3-penjuru jadi 1-lawan-1); ' + Math.round(P0.bantah.semua * 100) + '% menang tanpa bertanding (1-lawan-1).</span> <span>Perarakan: jentera +' + P0.arak.jentera + '%, sokongan +' + P0.arak.vs + '%, ' + Math.round(P0.arak.gaduh * 100) + '% pergaduhan.</span></p></div>';
    }
    h += '<div class="v78"><h3>🎯 Tindakan khas kempen</h3><div class="v78-btn">' +
      b78('debat', '🎙️ Debat calon' + (v.debat ? ' ✓' : ''), st.debat) + b78('tokoh', '⭐ Jemput tokoh' + (v.tokoh ? (v.tokoh.setuju ? ' ✓' : ' ✗') : ''), st.tokoh) +
      (m.undiAwal >= V78.AWAL.kemMin ? b78('kem', '🪖 Lawatan kem (' + V78.AWAL.kem.ap + ' AP)' + (v.lawatKem ? ' ✓' : ''), st.kem) : '') + b78('balik', '🚌 Balik mengundi (RM ' + fmt(V78.BALIK.dana) + ')' + (v.balik ? ' ✓' : ''), st.balik) + '</div>' +
      '<p class="note" style="margin:6px 0 0"><span>Undi awal (tentera / polis): ' + m.undiAwal + '% pengundi, dikunci pada hari ke-' + V78.AWAL.hari + '.</span> <span>Debat: hari ke-' + V78.DEBAT.hariMin + ' hingga ke-' + V78.DEBAT.hariMaks + '.</span></p>' +
      bar('Perbelanjaan kempen (had Akta Kesalahan Pilihan Raya 1954)', m.belanja / m.had * 100, m.belanja > m.had, 'RM ' + fmt(m.belanja) + ' / ' + fmt(m.had)) +
      (m.belanja > m.had ? '<p class="note pru-ng">⚠️ Perbelanjaan melebihi had: risiko petisyen pilihan raya jika anda menang.</p>' : '') + '</div>';
    return h;
  }
  function kadMengundi(m, tanpaButang) {
    if (!m || m.tanpaBertanding) { return m && m.tanpaBertanding ? '<p class="note">🏆 Anda menang tanpa bertanding. Tiada pengundian di kawasan anda.</p>' : ''; }
    return '<div class="v78"><h3>🗳️ Hari mengundi</h3><div class="kv"><span>Hari</span><b>' + esc(HARI_M[m.hari]) + '</b></div><div class="kv"><span>Cuaca</span><b>' + esc(CUACA[m.cuaca]) + '</b></div>' +
      '<div class="kv"><span>Unjuran keluar mengundi</span><b>' + m.turnout + '%</b></div><div class="kv"><span>PACA (ejen tempat mengundi & mengira)</span><b>' + (m.paca ? '✓ Mencukupi' : '✗ Tidak mencukupi') + '</b></div>' +
      (tanpaButang ? '' : m.arahan ? '<p class="note">Arahan jentera: <b>' + esc({ gerak: '🚐 Gerak keluar mengundi', paca: '🧾 PACA penuh', biasa: '☕ Biar semula jadi' }[m.arahan]) + '</b></p>' :
        '<p class="note" style="margin:6px 0">Arahan jentera hari mengundi (pilih satu):</p><div class="v78-btn">' + b78('arahan:gerak', '🚐 Gerak keluar mengundi (RM ' + fmt(m.kos.gerak) + ')', null) + b78('arahan:paca', '🧾 PACA penuh (RM ' + fmt(m.kos.paca) + ')', null) + b78('arahan:biasa', '☕ Biar semula jadi', null) + '</div>') + '</div>';
  }
  async function aksi78(act) {
    if (sibuk) { return; }
    var r = null, x = act.split(':');
    if (x[0] === 'penamaan') { r = PRU.penamaan(x[1]); }
    else if (x[0] === 'arahan') { r = PRU.arahanMengundi(x[1]); }
    else if (x[0] === 'kem') { r = PRU.lawatKem(); }
    else if (x[0] === 'balik') { r = PRU.balikMengundi(); }
    else if (x[0] === 'debat') {
      var D = V78.DEBAT.pilihan, ck = PRU.keadaanKempen(S.loadPlayer()), prf = ck ? ck.profil : '';
      var id = await modal({ tajuk: '🎙️ Debat calon', isi: '<p class="note">Kejayaan bergantung pada Reputasi, bonus debat (Pendidikan / Bahasa Inggeris) dan Stres.</p><ul class="acara__pil">' +
        (W.NusaMini3D && W.NusaMini3D.guna() ? opsi('studio', '📺 Pergi ke studio TV', '<span>Mini game 3D: tiga topik. Hasil ikut persembahan anda.</span>', true) : '') +
        ['fakta', 'serang', 'rakyat'].map(function (k) { var c = D[k], mm = c.profil && c.profil[prf]; return opsi(k, esc(c.nama), '<span>' + Math.round(c.p * 100) + '% asas</span> · <span>berjaya +' + c.jaya + '%</span> · <span>gagal ' + c.gagal + '%</span>' + (mm ? ' · <span>×' + mm + ' kawasan ini</span>' : ''), true); }).join('') +
        opsi('tolak', esc(D.tolak.nama), '<span>Sokongan ' + D.tolak.vs + '% ("lari debat")</span>' + (prf === 'URBAN' ? ' · <span>Reputasi ' + D.tolak.repBandar + ' (tular di bandar)</span>' : ''), true) + '</ul>', butang: [] });
      if (!id) { return; } if (id === 'studio') { var tv = await W.NusaMini3D.debatTV(prf, 'pru'); if (!tv) { return; } r = PRU.debat(tv.k, { nilai: tv.nilai }); if (W.MyPolitikUndo) { W.MyPolitikUndo.rawak(); } } else { r = PRU.debat(id); }
    } else if (x[0] === 'tokoh') {
      var T = V78.TOKOH, ck2 = PRU.keadaanKempen(S.loadPlayer()), v = ck2 ? ck2.v78 : {};
      var id2 = await modal({ tajuk: '⭐ Jemput tokoh turun padang', isi: '<p class="note">Sekali sahaja. Peluang tokoh bersetuju lebih tinggi di kerusi Marginal dan jika Kesetiaan AJK tinggi. Semua tokoh ialah watak rekaan.</p><ul class="acara__pil">' +
        opsi('presiden', esc(T.presiden.nama), '<span>Sokongan +' + T.presiden.vs + '%</span> · <span>Kesetiaan AJK ' + T.presiden.ajk + ' (terhutang budi)</span>', !v.presiden) +
        opsi('sayap', esc(T.sayap.nama), '<span>Sokongan +' + T.sayap.vs + '%</span> · <span>jentera +' + T.sayap.jentera + '%</span>', true) +
        opsi('gabungan', esc(T.gabungan.nama), '<span>Sokongan +' + T.gabungan.vs + '%</span> · <span>perlu hubungan gabungan ' + T.gabungan.hubungan + '+ (kini ' + (v.hubungan || 0) + ')</span>', (v.hubungan || 0) >= T.gabungan.hubungan) + '</ul>', butang: [] });
      if (!id2) { return; } r = PRU.jemputTokoh(id2);
    }
    if (!r) { return; }
    toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); segarkan(); if (r.ok && x[0] === 'penamaan' && W.NusaSiaran) { var kS = PRU.getPRU(S.loadPlayer()).aktif; await W.NusaSiaran.penamaan(x[1], kS && kS.kerusi ? kS.kerusi.nama : ''); }   // v17.51
  }
  function kiraanHtml(kp) {
    if (!kp.kiraan || !kp.kiraan.length) { return ''; }
    return '<div class="v78-tick">' + kp.kiraan.map(function (x) {
      return x.awal ? x.masa + ' · <span>Undi awal dikira</span> · <b>' + x.anda + '%</b> · ' + x.lawan + '%' : x.masa + ' · <span>Saluran ' + x.saluran + '/' + x.jumlah + '</span> · <b>' + x.anda + '%</b> · ' + x.lawan + '%';
    }).join('<br>') + '</div>';
  }
  function info78(kp) {
    if (kp.tanpaBertanding) { return '<p style="text-align:center;font-size:.9rem">🏆 Menang tanpa bertanding: kertas penamaan lawan ditolak pada Hari Penamaan.</p>'; }
    var h = kiraanHtml(kp);
    if (kp.turnout) { h += '<div class="kv"><span>Keluar mengundi</span><b>' + kp.turnout + '%</b></div><div class="kv"><span>Undi rosak</span><b>' + kp.undiRosak + '%</b></div>' + (kp.undiAwal ? '<div class="kv"><span>Undi awal</span><b>' + kp.undiAwal + '%</b></div>' : ''); }
    if (kp.kiraSemula) {
      var ks = kp.kiraSemula;
      h += '<p class="note">⚖️ ' + (!ks.dipohon ? esc(ks.sebab) : (ks.oleh === 'lawan' ? 'Pihak lawan memohon kiraan semula.' : 'PACA anda memohon kiraan semula.') + ' ' + (ks.terbalik ? 'Keputusan TERBALIK selepas kiraan semula!' : ks.berubah ? 'Majoriti berubah sedikit.' : 'Keputusan kekal.')) + '</p>';
    }
    if (kp.belanja) { h += '<div class="kv"><span>Perbelanjaan kempen</span><b class="' + (kp.lebihHad ? 'pru-ng' : '') + '">RM ' + fmt(kp.belanja) + ' / ' + fmt(kp.had) + '</b></div><p class="note">🧾 Serahkan penyata perbelanjaan dalam 31 hari (tab Tindakan).</p>'; }
    return h;
  }
  function kadKempen(p, ck) {
    var a = ck.aktif, h = '<section class="card pru-kempen"><h2 class="card__title" style="margin:0 0 4px">🗳️ Kempen · ' + esc(a.kerusi ? a.kerusi.nama : '') + ' (' + (a.candidateType === 'DUN' ? 'DUN' : 'Parlimen') + ') ' + ck.ikonProfil + ' ' + esc(ck.profilNama) + lencanaKekuatan(ck.kekuatan) + '</h2>';
    h += '<p class="note">Hari <b>' + ck.hariSemasa + '/14</b> · ' + (a.isThreeCorneredFight ? '<b class="pru-ng">⚠️ Pertandingan 3-penjuru</b>' : 'Pertandingan 1-lawan-1') + ' · Populariti parti ' + a.partiPopulariti + '%</p>';
    h += '<div class="pru-hari" aria-hidden="true">';
    for (var i = 0; i < 14; i++) { h += '<i class="' + (i < ck.hariSemasa ? 'd' : i === ck.hariSemasa ? 'n' : '') + (i >= 12 ? ' f' : '') + '"></i>'; }
    h += '</div>' + pecahHtml(ck.pecahan);
    h += bar('Sokongan pengundi', a.voterSupport, a.voterSupport < 30) + bar('Dana kempen', Math.min(100, a.campaignFunds / 100), a.campaignFunds < 1500, 'RM ' + fmt(a.campaignFunds)) + bar('Tenaga jentera', a.jentera, a.jentera < 40) + bar('Stress', p.stress || 0, (p.stress || 0) >= 60);
    h += '<p class="note" style="margin-top:6px">📜 ' + ck.janji.map(function (j) { return esc(j.ikon + ' ' + j.nama); }).join(' · ') + '</p>';
    h += panel78(ck);   // v14.78
    if (ck.kejutan) { h += '<button type="button" class="btn btn--primary btn--block" data-pru="kejutan">⚡ Kejutan Kempen hari ke-' + ck.kejutan.hari + ': ' + esc(ck.kejutan.tajuk) + '</button>'; }
    else if (ck.hariBaki <= 0) { h += kadMengundi(ck.v78 && ck.v78.mengundi) + '<button type="button" class="btn btn--primary btn--block" data-pru="selesai">🗳️ ' + (ck.v78 && ck.v78.mengundi.tanpaBertanding ? 'Lihat Keputusan' : 'Hari Mengundi: Lihat Keputusan') + '</button>'; }
    else {
      if (ck.hariFinal) { h += '<div class="pru-final">🚨 War Room · Hari ' + (ck.hariSemasa + 1) + ' · Final Push dibuka (satu sehari, risiko berganda jika diulang)</div><div class="choice-list">' + ck.final.map(btnTindak).join('') + '</div><p class="note" style="margin:10px 0 4px">Tindakan biasa:</p>'; }
      h += '<div class="choice-list">' + ck.biasa.map(btnTindak).join('') + (W.MyPolitikFBNUI ? W.MyPolitikFBNUI.butangKempen(p) : '') + '</div>' + (W.NusaCeramah3D ? W.NusaCeramah3D.togol() : '');   // v13.15: Friends of BN; v16.04: togol ceramah 3D
    }
    if (a.log && a.log.length) { h += '<ul class="pru-log">' + a.log.slice(0, 4).map(function (l) { return '<li><b>Hari ' + l.hari + ':</b> ' + esc(l.teks) + '</li>'; }).join('') + '</ul>'; }
    h += (W.NusaPresidenPRUUI ? W.NusaPresidenPRUUI.jentera(p) : '') + kadPolling(ck.polling) + kadWarRoom(ck.warRoom, p);                   // v13.0: panel analisis selepas butang tindakan (mudah alih)
    return h + '</section>';
  }
  /* v13.0: Kaji Selidik dan War Room tertutup secara lalai dengan ringkasan satu baris; pilihan buka/tutup diingati dalam sesi. */
  var panelBuka = (function () { try { return JSON.parse(W.sessionStorage.getItem('nusa_panel_kempen') || '{}') || {}; } catch (e) { return {}; } })();
  W.document.addEventListener('toggle', function (ev) {
    var d = ev.target; if (!d || !d.getAttribute || !d.getAttribute('data-panel')) { return; }
    panelBuka[d.getAttribute('data-panel')] = d.open;
    try { W.sessionStorage.setItem('nusa_panel_kempen', JSON.stringify(panelBuka)); } catch (e) { /* abaikan */ }
  }, true);
  function bukaAttr(kunci) { return panelBuka[kunci] ? ' open' : ''; }
  /** v12.7: panel Kaji Selidik Pilihan Raya (js/polling.js). */
  function kadPolling(k) {
    if (!k) { return ''; }
    var st = k.seatStatus, kls = st.split('/')[0], s = k.semasa, pj = k.projectedVoteShare;
    var seg = function (c, n, t) { return n > 0 ? '<i class="' + c + '" style="width:' + n + '%" title="' + esc(t) + ' ' + n + '%">' + (n >= 9 ? Math.round(n) + '%' : '') + '</i>' : ''; };
    var mx = Math.max.apply(null, k.sejarah.map(function (x) { return x.anda; }).concat([55])), mn = Math.min.apply(null, k.sejarah.map(function (x) { return x.anda; }).concat([45]));
    var h = '<details class="pl-kad" data-panel="polling"' + bukaAttr('polling') + '><summary><span class="pl-sum"><span class="pl-sum__t">📊 Kaji Selidik Pilihan Raya</span><span class="pl-sum__r"><span class="pl-st pl-st--' + kls + '">' + esc(st) + '</span> <span>Anda ' + pj.anda + '%</span> <span>· Atas pagar ' + k.undecidedVoters + '%</span></span></span></summary>' +
      '<p class="pl-meta">' + esc(k.peninjau) + ' (rekaan) · Hari ' + k.hari + ' · margin ralat ±' + k.moe + '</p>' +
      '<div class="pl-atas"><span class="pl-st pl-st--' + kls + '">' + esc(st) + '</span><span><span>Unjuran undi:</span> <b>Anda ' + pj.anda + '%</b>' + (pj.rakan ? ' <span>· Rakan ' + pj.rakan + '%</span>' : '') + ' <span>· Lawan ' + pj.lawan + '%</span></span></div>' +
      '<div class="pl-bar" role="img" aria-label="Tinjauan hari ini">' + seg('a', s.anda, 'Anda') + seg('r', s.rakan, 'Rakan') + seg('u', s.atasPagar, 'Atas pagar') + seg('l', s.lawan, 'Lawan') + '</div>' +
      '<p class="pl-swing"><span>Swing sejak hari pertama:</span> <b class="' + (k.swing >= 0 ? 'pru-ok' : 'pru-ng') + '">' + (k.swing >= 0 ? '▲ +' : '▼ ') + k.swing + ' mata</b> <span>· Atas pagar</span> <b>' + k.undecidedVoters + '%</b></p>';
    if (k.sejarah.length > 2) { h += '<div class="pl-spark" aria-hidden="true">' + k.sejarah.map(function (x) { return '<i style="height:' + Math.max(8, (x.anda - mn) / Math.max(1, mx - mn) * 100) + '%" title="Hari ' + x.hari + ': ' + x.anda + '%"></i>'; }).join('') + '</div>'; }
    h += '<div class="pl-demo">' + k.demografi.map(function (d) {
      var nilai = d.kod === 'pagar' ? d.atasPagar + '%' : Math.round(d.anda) + '%';
      return '<span><span aria-hidden="true">' + d.ikon + '</span> <span>' + esc(d.nama) + '</span></span>' + (d.kod === 'pagar' ? '<span class="pl-m pl-m--u"><b style="width:' + d.atasPagar + '%"></b></span>' : '<span class="pl-m" title="Anda ' + d.anda + '% lawan ' + Math.round((100 - d.anda) * 10) / 10 + '%"><b style="width:' + d.anda + '%"></b></span>') + '<b>' + nilai + '</b><small>' + esc(d.cenderung) + '</small>';
    }).join('') + '</div>';
    if (st === 'Marginal/Sengit') { h += '<p class="pl-amaran">⚠️ Kerusi sengit. Tumpukan dana dan jentera pada tindakan yang sesuai dengan kawasan ini sebelum Hari Mengundi.</p>'; }
    return h + '<p class="pl-meta" style="margin-top:8px">Anggaran simulasi. Setiap tindakan kempen mengurangkan pengundi atas pagar dan mengecilkan margin ralat.</p></details>';
  }
  /** v12.8: Bilik Gerakan (War Room): tenaga jentera, dana operasi, keletihan, zon dan penghantaran jentera (js/warroom.js). */
  var namaDiminta = null;
  function kadWarRoom(w, p) {
    if (!w) { return ''; }
    var a = PRU.getPRU(p).aktif, kunci = (a && a.kerusi ? a.kerusi.nama : '') + '|' + (a && a.candidateType);
    if (w.perluNama && namaDiminta !== kunci && W.MyPolitikWarRoom && W.MyPolitikWarRoom.cariNama) {        // nama DM / DUN sebenar (tak segerak)
      namaDiminta = kunci;
      W.MyPolitikWarRoom.cariNama(p, a).then(function (ls) { if (PRU.namakanZon(ls)) { segarkan(); } }, function () { PRU.namakanZon([]); });
    }
    var lemah = w.zon.filter(function (z) { return z.machineryPresence < 45; }).length;
    var h = '<details class="pl-kad" data-panel="warroom"' + bukaAttr('warroom') + '><summary><span class="pl-sum"><span class="pl-sum__t">🎯 Bilik Gerakan (War Room)</span><span class="pl-sum__r"><span>Tenaga ' + w.partyMachineryPoints + '/100</span> <span>· Keletihan ' + w.burnout + '%</span>' + (lemah ? ' <span class="pru-ng">· ' + lemah + ' zon dikuasai lawan</span>' : '') + '</span></span></summary>' +
      '<div class="wr-stat"><div><span>Tenaga jentera</span><b>' + w.partyMachineryPoints + '/100</b></div><div><span>Dana operasi</span><b>RM ' + fmt(w.campaignBudget) + '</b></div>' +
      '<div><span>Keletihan kempen</span><b class="' + (w.burnout >= 30 ? 'pru-ng' : '') + '">' + w.burnout + '%</b></div><div><span>Keberkesanan kempen</span><b class="' + (w.faktor < 1 ? 'pru-ng' : 'pru-ok') + '">' + Math.round(w.faktor * 100) + '%</b></div></div>' +
      '<p class="pl-meta">Hantar jentera: −' + w.kos.jentera + ' tenaga, −RM ' + fmt(w.kos.dana) + ' · baki hari ini ' + Math.max(0, w.hantarBaki) + '. Jika tenaga tidak cukup, keletihan kempen naik.</p>' +
      (w.zon.length && w.zon.every(function (z) { return !z.boleh && z.sebab === w.zon[0].sebab; }) ? '<p class="pl-meta pru-ng">' + esc(w.zon[0].sebab) + '</p>' : '') + '<div class="wr-zon">';
    w.zon.forEach(function (z) {
      h += '<div class="wr-z wr-z--' + z.hotspotLevel + '"><h4><span>' + esc(z.zoneName) + '</span><span class="wr-hs wr-hs--' + z.hotspotLevel + '">Tentangan ' + esc(z.hotspotNama) + '</span></h4>' +
        '<div class="wr-kh" role="img" aria-label="Kehadiran jentera ' + z.machineryPresence + '%"><b style="width:' + z.machineryPresence + '%"></b></div>' +
        '<div class="wr-meta"><span>Jentera kita ' + z.machineryPresence + '% · ' + esc(z.status) + '</span><span>Sokongan tempatan ' + z.localSupport + '%</span></div>' +
        '<button type="button" class="btn btn--sm btn--block" data-pru="jentera" data-i="' + z.i + '"' + (z.boleh ? '' : ' disabled title="' + esc(z.sebab) + '"') + '>🚩 Hantar Jentera UMNO</button></div>';
    });
    h += '</div>';
    if (w.log.length) { h += '<ul class="wr-log">' + w.log.map(function (l) { return '<li><b>Hari ' + l.hari + ':</b> ' + esc(l.teks) + '</li>'; }).join('') + '</ul>'; }
    return h + '<p class="pl-meta" style="margin-top:8px">Zon tentangan Sederhana dan Tinggi diserang lawan setiap hari. Kehadiran jentera 60% ke atas menangkis serangan. Anggaran simulasi.</p></details>';
  }
  function hantarJentera(i) {
    if (sibuk) { return; }
    var r = PRU.hantarJentera(i);
    toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.habis ? 'ralat' : 'ok') : 'ralat'); segarkan();
  }
  function btnTindak(t) {
    return '<button type="button" class="choice" data-pru="tindak" data-id="' + esc(t.id) + '"' + (t.boleh ? '' : ' disabled') + '><span class="choice__title">' + t.ikon + ' ' + esc(t.nama) +
      (t.pengganda && t.pengganda !== 1 ? ' <span class="badge ' + (t.pengganda > 1 ? 'badge--gold' : 'badge--red') + '">×' + t.pengganda + '</span>' : '') + '</span><span class="choice__fx">' + fx(ringkasKesan(t)) + '</span>' +
      (t.ulang && t.ulang < 1 ? '<span class="choice__desc" style="color:var(--warning, #d98b06)">Ulangan: kesan ' + Math.round(t.ulang * 100) + '%</span>' : '') +   // v14.57
      (t.boleh ? '' : '<span class="choice__desc" style="color:var(--danger)">' + esc(t.sebab) + '</span>') + '</button>';
  }
  function kadPRU(p) {
    var r = PRU.ringkasan(p), a = r.aktif, h = '';
    if (!a) {
      var bl = r.bulanKePRU;
      var tek = (r.semuaStatus || []).map(function (s) { return '<b>' + (s.jenis === 'ADUN' ? 'ADUN' : 'Ahli Parlimen') + ' ' + esc(s.kerusi) + '</b>'; }).join(' + ');
      tek = tek ? tek + ' · ' : '';
      h = '<div class="banner' + (bl <= 12 && bl >= 0 ? ' banner--gold' : '') + '"><strong>🗳️ ' + (r.jenisPBB === 'PRU' ? 'PRU' : r.jenisPBB === 'PRN' ? esc(PRU.namaPRN(p)) : 'PRU/PRN') + ': ' + BULAN[(r.bulanPRU || 1) - 1] + ' ' + r.tahunPRU + '</strong>' + tek +
        (bl > 0 ? bl + ' bulan lagi' : 'Bila-bila masa') + ' · kawasan ' + r.ikonProfil + ' ' + esc(r.profilNama) + '. Kelayakan: DUN ' + (r.kelayakan.DUN.boleh ? '✓' : '✗ (IP ' + r.kelayakan.DUN.ipMin + ' + jawatan)') + ', Parlimen ' + (r.kelayakan.PARLIMEN.boleh ? '✓' : '✗ (IP ' + r.kelayakan.PARLIMEN.ipMin + ' + Ketua Bahagian)') + '.</div>';
      if (/^(BN|PH|PN|GPS|GRS)$/.test(p.gabungan || '')) { h += '<div class="banner"><strong>🤝 <span>Hubungan gabungan</span>: ' + (Number(p.pru && p.pru.hubunganGabungan) || 50) + '/100</strong><span>Menentukan rundingan kerusi dan peluang jawatan PM.</span></div>'; }   // v16.68 (baris 217)
      h += W.MyPolitikFBNUI ? W.MyPolitikFBNUI.notaKuota(p) : '';                     // v13.15: kuota Friends of BN
      return h;
    }
    if (a.fasa === 'kempen') { return kadKempen(p, PRU.keadaanKempen(p)); }
    if (a.fasa === 'keputusan') { return '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🗳️ Keputusan Pilihan Raya</h2><p class="note">Hari mengundi telah selesai.</p><button type="button" class="btn btn--primary btn--block" data-pru="keputusan">Lihat Keputusan</button></section>'; }
    return '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🗳️ Pilihan Raya Diisytiharkan</h2><p class="note">Fasa: <b>' + ({ isytihar: 'Pencalonan', calon: 'Pencalonan', runding: 'Rundingan kerusi', manifesto: 'Manifesto & peruntukan' }[a.fasa] || a.fasa) + '</b>. Bulan tidak boleh dimajukan sehingga pilihan raya selesai.</p>' +
      '<button type="button" class="btn btn--primary btn--block" data-pru="buka">Teruskan</button>' +
      (a.fasa === 'runding' || a.fasa === 'manifesto' || a.fasa === 'calon' ? '<button type="button" class="btn btn--ghost btn--block" style="margin-top:8px" data-pru="tarik">Tarik diri (tidak bertanding)</button>' : '') + '</section>';
  }
  function kadJanji(p) {
    var j = PRU.janjiStatus(p);
    if (!j) { return ''; }
    var h = '<section class="card pru-janji-kad"><h2 class="card__title" style="margin:0 0 4px">📜 Janji Manifesto' + (j.dinilai ? ' (telah dinilai)' : '') + '</h2>';
    if (j.dinilai) { return h + '<p class="note">' + esc(j.hasil && j.hasil.ringkas ? j.hasil.ringkas.join(' · ') : '') + '</p></section>'; }
    h += '<p class="note">Dinilai dalam <b>' + j.baki + ' bulan</b>. Belanjakan Dana untuk memajukan janji; pentadbir kerajaan juga menyumbang kemajuan bulanan. Kemajuan ≥ 60% dianggap ditunai.</p>';
    j.senarai.forEach(function (x) {
      h += bar(x.ikon + ' ' + x.nama, x.kemajuan, x.kemajuan < 30) + '<div style="margin:-2px 0 8px"><button type="button" class="btn btn--sm" data-pru="janji" data-id="' + esc(x.id) + '"' + (x.kemajuan >= 100 ? ' disabled' : '') + '>Majukan (−RM ' + fmt(x.kosMaju || x.kos * 2) + ', +34%)</button></div>';
    });
    return h + '</section>';
  }
  /** v8.16: terangkan kenapa tiada tetingkap lobi (parti pembangkang penggal ini, atau peluang telah digunakan). */
  function kadTiadaLobi(p) {
    var pr = PRU.getPRU(p), st = [pr.status, pr.statusKedua].filter(function (x) { return x && x.kerajaan !== undefined; });
    if (!st.length || pr.nasional) { return ''; }
    var ada = st.some(function (x) { return x.kerajaan; });
    return '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏛️ Lobi Portfolio Kerajaan</h2><p class="note">' +
      (ada ? 'Peluang lobi penggal ini telah digunakan. Lobi dibuka semula selepas pilihan raya akan datang jika parti membentuk kerajaan.'
           : 'Tiada lobi penggal ini: parti anda tidak membentuk kerajaan pada pilihan raya terakhir. Lobi dibuka selepas pilihan raya akan datang jika parti membentuk kerajaan (peluang bergantung pada populariti parti).') + '</p></section>';
  }
  /** v13.12: senarai semak syarat Menteri Besar / Ketua Menteri / Premier untuk ADUN. */
  function kadSemakMB(p) {
    var m = KB && KB.semakMB ? KB.semakMB(p) : null;
    if (!m || m.sedia) { return ''; }
    var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">👑 ' + esc(m.label) + (m.negeri ? ' ' + esc(m.negeri) : '') + '</h2><p class="note">Syarat menuntut jawatan ' + esc(m.label) + ' selepas PRU atau PRN:</p><ul class="mbsemak">' +
      m.item.map(function (x) { return '<li>' + (x.ok ? '✅ ' : '⛔ ') + esc(x.teks) + '</li>'; }).join('') +
      '<li>ℹ️ Peluang: 100% jika parti menang majoriti sendiri; jika gabungan, ikut bahagian kerusi parti dan hubungan gabungan.</li></ul>';
    return h + (m.semua ? '<p class="note">Semua syarat dipenuhi. Tuntutan dibuka selepas pilihan raya akan datang jika parti membentuk kerajaan negeri.</p>' : '') + '</section>';
  }
  function kadKabinet(p, tanpaInfo) {
    if (!KB) { return ''; }
    var k = KB.ringkasan(p), h = '', smb = tanpaInfo ? '' : kadSemakMB(p);   // v14.19: kad maklumat sahaja dipindah ke tab Profil
    if (k.lobi && !k.hasGovernmentRole) {
      var mb = k.mb && k.mb.boleh ? k.mb : null;
      var bMB = mb ? '<div class="banner banner--gold"><strong>🏛️ Kerajaan negeri dibentuk</strong>Parti anda membentuk kerajaan negeri ' + esc(mb.negeri) + '. ' + (mb.calon && !mb.calon.pasti ? 'Anda ADUN: Presiden parti akan mencalonkan seorang ADUN (peluang anda ± ' + Math.round(mb.calon.peluang * 100) + '%).' : 'Anda Pengerusi Badan Perhubungan Negeri dan ADUN.') + ' <button type="button" class="btn btn--sm btn--gold" data-pru="mb">' + (mb.sendiri && (!mb.calon || mb.calon.pasti) ? 'Angkat Sumpah ' + esc(mb.label) : 'Runding ' + esc(mb.label)) + '</button></div>' : '';
      return smb + bMB + '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏛️ Lobi Portfolio Kerajaan</h2><p class="note">Parti membentuk kerajaan. Anda boleh melobi satu portfolio (' + k.lobi.baki + ' percubaan tinggal).</p><button type="button" class="btn btn--primary btn--block" data-pru="lobi">Buka Lobi Portfolio</button>' + (SW(p.parti) ? '<p class="note" style="font-size:.78rem;margin-top:8px">Di Sarawak, anggota kabinet negeri dipanggil Menteri, bukan EXCO. Dalam permainan, elaun dan peraturan sama dengan EXCO Negeri.</p>' : '') + '</section>';
    }
    if (!k.hasGovernmentRole && k.mbTertunda && k.mb && k.mb.boleh) {   // v13.40: lobi Menteri Persekutuan gagal, MB masih boleh dituntut sekali
      return smb + '<div class="banner banner--gold"><strong>👔 ' + esc(k.mb.label) + ' ' + esc(k.mb.negeri) + '</strong>Lobi Menteri Persekutuan tidak berjaya, tetapi anda masih boleh menuntut jawatan ' + esc(k.mb.label) + ' sekali. <button type="button" class="btn btn--sm btn--gold" data-pru="mb">Tuntut ' + esc(k.mb.label) + '</button></div>' + kadTiadaLobi(p);
    }
    if (!k.hasGovernmentRole) { return smb + (tanpaInfo ? '' : kadTiadaLobi(p)); }
    h = smb + '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏛️ ' + esc(k.portfolioName) + '</h2><p class="note">' + esc(k.tahapNama) + ' · ' + k.bulanBerjawatan + ' bulan berkhidmat · elaun +RM ' + fmt(k.elaun.myr) + ' &amp; +' + k.elaun.ip + ' IP sebulan.</p>';
    var tabK = [], MOFUI = W.MyPolitikMOFUI, adaMOF = !!(MOFUI && W.MyPolitikMOF && W.MyPolitikMOF.aktif(p));   // v13.69 Portfolio Saya; v13.70 Pejabat MOF
    if (k.pejabat) { tabK.push(['pejabat', '🏛️ Portfolio Saya']); }
    if (adaMOF) { tabK.push(['mof', '💰 Pejabat MOF']); }
    var KDNUI = W.MyPolitikKDNUI; if (KDNUI && W.MyPolitikKDN && W.MyPolitikKDN.aktif(p)) { tabK.push(['kdn', '🛡️ Pejabat KDN']); }   // v13.72
    var MDUI = W.MyPolitikMINDEFUI; if (MDUI && W.MyPolitikMINDEF && W.MyPolitikMINDEF.aktif(p)) { tabK.push(['mindef', '🎖️ Pejabat MINDEF']); }   // v13.73
    var KWUI = W.MyPolitikKKDWUI; if (KWUI && W.MyPolitikKKDW && W.MyPolitikKKDW.aktif(p)) { tabK.push(['kkdw', '🏡 Pejabat KKDW']); }   // v13.74
    var PMUI = W.MyPolitikPMUI; if (PMUI && W.MyPolitikPM && W.MyPolitikPM.isPrimeMinister(p)) { tabK.push(['pm', '👑 Pejabat PM']); }   // v13.75
    var TPMUI = W.MyPolitikTPMUI; if (TPMUI && W.MyPolitikTPM && W.MyPolitikTPM.adalahTPM(p)) { tabK.unshift(['tpm', '🤝 Pejabat TPM']); }   // v14.37
    var KLUI = W.MyPolitikKLNUI; if (KLUI && W.MyPolitikKLN && W.MyPolitikKLN.aktif(p)) { tabK.push(['kln', '🌐 Wisma Putra']); }   // v13.76
    var KEMUI = W.MyPolitikKementerianUI, KEMS = W.MyPolitikKementerian ? W.MyPolitikKementerian.senarai() : [];   // v13.77: kementerian generik
    KEMS.forEach(function (mk) { if (KEMUI && mk.aktif(p)) { tabK.push([mk.def.kunci, mk.def.tab]); } });
    if (tabK.length) {
      if (tabEXCO !== 'ringkasan' && !tabK.some(function (x) { return x[0] === tabEXCO; })) { tabEXCO = 'ringkasan'; }
      h += '<div class="exco-tab" role="tablist">' + [['ringkasan', 'Ringkasan']].concat(tabK).map(function (x) { return '<button type="button" role="tab" data-pru="exco-tab" data-id="' + x[0] + '"' + (tabEXCO === x[0] ? ' class="on" aria-selected="true"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>';
      if (tabEXCO === 'pejabat') { return h + kadPejabat(k.pejabat) + '</section>'; }
      if (tabEXCO === 'mof') { return h + MOFUI.kad(p) + '</section>'; }
      if (tabEXCO === 'kdn') { return h + KDNUI.kad(p) + '</section>'; }
      if (tabEXCO === 'mindef') { return h + MDUI.kad(p) + '</section>'; }
      if (tabEXCO === 'kkdw') { return h + KWUI.kad(p) + '</section>'; }
      if (tabEXCO === 'pm') { return h + PMUI.kad(p) + '</section>'; }
      if (tabEXCO === 'tpm') { return h + TPMUI.kad(p) + '</section>'; }
      if (tabEXCO === 'kln') { return h + KLUI.kad(p) + '</section>'; }
      if (KEMS.some(function (mk) { return mk.def.kunci === tabEXCO; })) { return h + KEMUI.kad(tabEXCO, p) + (tabEXCO === 'kbs' && W.NusaKBSUI ? W.NusaKBSUI.kad(p) : '') + '</section>'; }
    }
    var arah = k.arah > 0 ? ' ▲ +' + k.arah : k.arah < 0 ? ' ▼ ' + k.arah : ' ▬';
    h += bar('KPI Portfolio · ' + k.kpiLabel + arah, k.governanceRating, k.governanceRating < 30) + bar('Tekanan politik', k.tekananPolitik, k.tekananPolitik >= 70) +
      bar('Populariti nasional', k.popularitiNasional, k.popularitiNasional < 30) + (k.ketua ? bar('Tekanan Kepimpinan', k.risikoRombak, k.risikoRombak >= 60) : bar('Risiko rombakan kabinet', k.risikoRombak, k.risikoRombak >= 60));   // v14.59
    h += '<p class="note" style="margin:6px 0 4px"><b>🏗️ Peruntukan Projek (CDF)</b> · baki RM ' + fmt(k.cdfBaki) + ' · digunakan ' + k.cdfBulan + '/' + k.cdfHad + ' bulan ini. Salur ke kawasan sendiri untuk IP; jumlah besar menjejaskan KPI.</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">' +
      k.cdfPilihan.map(function (x) { return '<button type="button" class="btn btn--sm" data-pru="cdf" data-jumlah="' + x.jumlah + '"' + (x.boleh ? '' : ' disabled title="' + esc(x.sebab) + '"') + '>RM ' + fmt(x.jumlah) + ' → +' + x.ip + ' IP</button>'; }).join('') + '</div>';
    if (k.ratingRendah > 0) { h += k.ketua ? '<div class="banner banner--warn" role="alert"><strong>Tekanan Kepimpinan</strong>Penarafan di bawah 30% menjejaskan kestabilan kerajaan setiap bulan.</div>' : '<div class="banner banner--warn" role="alert"><strong>Amaran rombakan</strong>Penarafan di bawah 30% sudah ' + k.ratingRendah + ' bulan. Satu bulan lagi anda digugurkan.</div>'; }   // v14.59
    if (k.acara) { h += '<button type="button" class="btn btn--primary btn--block" data-pru="acara">⚠️ <span>' + (k.roleLevel === 'EXCO_NEGERI' || k.roleLevel === 'MENTERI_BESAR' ? 'Isu kerajaan negeri menunggu:' : 'Isu kementerian menunggu:') + '</span> <span>' + esc(k.acara.tajuk) + '</span></button>'; }
    return h + '</section>' + (SW(p.parti) ? '<p class="note" style="font-size:.78rem">Di Sarawak, anggota kabinet negeri dipanggil Menteri, bukan EXCO. Dalam permainan, elaun dan peraturan sama dengan EXCO Negeri.</p>' : '');
  }
  /* v13.69: Pejabat EXCO / Portfolio Saya: satu tindakan khas sebulan. */
  var tabEXCO = 'ringkasan';
  function teksKesan(t) {
    var x = t.kesan || {}, l = [];
    if (x.rating) { l.push('KPI ' + tanda(x.rating)); } if (x.ip) { l.push('IP ' + tanda(x.ip)); } if (x.akar) { l.push('Akar umbi ' + tanda(x.akar)); }
    if (x.dana) { l.push('Dana +RM ' + fmt(x.dana)); } if (x.pop) { l.push('Populariti ' + tanda(x.pop)); } if (x.tekanan) { l.push('Tekanan politik ' + tanda(x.tekanan)); } if (x.rombak) { l.push('Risiko rombakan ' + tanda(x.rombak)); }
    if (t.rawak) { l.push(Math.round(t.rawak.p * 100) + '% berjaya; gagal: KPI ' + t.rawak.gagal.rating + ' &amp; risiko integriti'); }
    return l.map(function (z) { return '<small>' + z + '</small>'; }).join('');
  }
  function kadPejabat(pj) {
    return '<p class="note">' + esc(pj.ikon) + ' <b>' + esc(pj.nama) + '</b> · satu tindakan khas sebulan (' + pj.ap + ' AP + dana).' + (W.MyPolitikPrestasi ? (function (f) { return f ? ' <span>Setiap tindakan juga menaikkan petunjuk negeri:</span> <b>' + esc(W.MyPolitikPrestasi.teksKesan(f).join(' · ')) + '</b>.' : ''; })(W.MyPolitikPrestasi.KESAN_TINDAKAN[W.MyPolitikPrestasi.setPortfolio(S.loadPlayer())]) : '') + (pj.sudah ? ' <b>Tindakan bulan ini sudah dibuat.</b>' : '') + '</p>' +
      pj.tindakan.map(function (t) {
        return '<div class="exco-tx"><b>' + t.ikon + ' ' + esc(t.nama) + '</b><p>' + esc(t.huraian) + '</p><small>' + pj.ap + ' AP' + (t.myr ? ' · RM ' + fmt(t.myr) : '') + '</small>' + teksKesan(t) +
          '<div><button type="button" class="btn btn--sm btn--primary" data-pru="exco-tindak" data-id="' + esc(t.id) + '"' + (t.boleh ? '' : ' disabled title="' + esc(t.sebab) + '"') + '>Laksana</button></div></div>';
      }).join('');
  }
  function tindakEXCO(id) { var r = KB.tindakanEXCO(id); toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'ralat' : 'ok') : 'ralat'); segarkan(); }
  /** Musim pilihan raya aktif (PRU/PRN atau PRK): tab khas Pilihan Raya dipaparkan. */
  function musim(p) { return !!((PRU.getPRU(p).aktif) || (PK && PK.getPRK(p).aktif)); }
  function bannerMusim(p) {
    var prk = PK && PK.getPRK(p).aktif, a = prk || PRU.getPRU(p).aktif;
    if (!a) { return ''; }
    return '<div class="banner banner--gold"><strong>📣 Musim pilihan raya sedang berlangsung' + (prk ? ' (PRK)' : '') + '</strong>Urus pencalonan, kempen dan keputusan di tab <b>Pilihan Raya</b>. <button type="button" class="btn btn--sm btn--gold" data-tab="pilihanraya">Buka tab Pilihan Raya</button></div>';
  }
  /**
   * jenis: 'pilihanraya' = kad kempen/pencalonan (tab khas); 'pemilihan' = pengira masa PRU atau banner musim;
   * 'tindakan' (lalai) = janji manifesto, kabinet dan banner musim.
   */
  function kad(p, jenis) {
    try {
      if (jenis === 'pilihanraya') { return musim(p) ? kadPRK(p) + (W.MyPolitikTularUI ? W.MyPolitikTularUI.kad(p, 'pilihanraya') : '') + (PRU.getPRU(p).aktif ? kadPRU(p) : '') : '<div class="banner"><strong>Bukan musim pilihan raya</strong>Tab ini hanya aktif semasa PRU/PRN atau PRK.</div>'; }
      if (jenis === 'pemilihan') { return (musim(p) ? bannerMusim(p) : kadPRU(p)) + (W.MyPolitikPRKLuarUI ? W.MyPolitikPRKLuarUI.kad(p) : ''); }   // v13.47: PRK luar kawasan
      return bannerNasional(p) + bannerMusim(p) + (W.MyPolitikIsuUI ? W.MyPolitikIsuUI.kad(p) : '') + (W.MyPolitikTularUI ? W.MyPolitikTularUI.kad(p) : '') + (W.MyPolitikNPCUI ? W.MyPolitikNPCUI.kad(p) : '') + (W.MyPolitikFBNUI ? W.MyPolitikFBNUI.kad(p) : '') + kadJanji(p) + kadKabinet(p) + (W.MyPolitikJemaahUI ? W.MyPolitikJemaahUI.kad(p) : '');      // v12.1: Jemaah Menteri
    } catch (e) { return ''; }
  }
  /** v14.19: kandungan tab Tindakan mengikut sub-tab (banner, media, parti, kawasan, kerajaan). */
  function bahagianTindakan(p) {
    var o = { banner: '', segera: '', media: '', parti: '', kawasan: '', kerajaan: '' };
    try {
      o.banner = bannerNasional(p) + bannerMusim(p);
      if (W.NusaPembubaranUI) { o.kerajaan = (o.kerajaan || '') + W.NusaPembubaranUI.kad(p, 'kerajaan'); o.parti = (o.parti || '') + W.NusaPembubaranUI.kad(p, 'parti'); }   // v16.75 (baris 214)
      if (W.NusaKewanganPartiUI) { o.parti += W.NusaKewanganPartiUI.kad(p); }   // v16.37
      if (W.NusaTukarKerajaanUI) { o.kerajaan += W.NusaTukarKerajaanUI.kad(p); }   // v16.38
      var SKu = W.NusaSkandalUI, skh = SKu ? SKu.kad(p) : '', skp = !!(SKu && SKu.perlu(p));   // v17.23
      if (W.NusaNegeriLainUI) { o.kerajaan += W.NusaNegeriLainUI.kad(p); }   // v17.42 (baris 459)
      if (W.NusaPresidenPRUUI) { o.parti += W.NusaPresidenPRUUI.kad(p); }   // v17.38 (baris 454, 457, 460)
      if (W.NusaDunNegeriUI) { o.parti += W.NusaDunNegeriUI.kad(p); } if (W.NusaPersefahamanUI) { o.parti += W.NusaPersefahamanUI.kad(p); } if (W.NusaWakilNegeriUI) { o.kerajaan += W.NusaWakilNegeriUI.kad(p); }   // v17.32
      var DBu = W.NusaDewanBaharuUI, PGu = W.NusaPengawalUI; if (W.NusaPejabatTinggiUI) { o.kerajaan += W.NusaPejabatTinggiUI.kad(p); } if (W.NusaSarananUI) { o.kerajaan += W.NusaSarananUI.kadGLC(p); } if (DBu) { o.kerajaan += DBu.kad(p); } if (W.NusaSasaranMenteriUI) { o.kerajaan += W.NusaSasaranMenteriUI.kad(p); } if (PGu) { o.kerajaan += PGu.kad(p); }   // v17.34
      o.segera = (W.NusaNegeriLainUI ? W.NusaNegeriLainUI.segera(p) : '') + (DBu ? DBu.segera(p) : '') + (PGu ? PGu.segera(p) : '') + (W.NusaWakilNegeriUI ? W.NusaWakilNegeriUI.segera(p) : '') + (skp ? skh : '') + (W.NusaPembubaranUI ? W.NusaPembubaranUI.segera(p) : '') + (W.NusaTukarKerajaanUI ? W.NusaTukarKerajaanUI.segera(p) : '') + (W.NusaKewanganPartiUI ? W.NusaKewanganPartiUI.segera(p) : '') + (W.NusaGPSParlimenUI ? W.NusaGPSParlimenUI.segera(p) : '') + (W.NusaKrisisNegaraUI ? W.NusaKrisisNegaraUI.kad(p) : '') + (W.MyPolitikIsuUI ? W.MyPolitikIsuUI.kad(p) : '') + (W.MyPolitikNPCUI ? W.MyPolitikNPCUI.kad(p) : '') + (W.MyPolitikFBNUI ? W.MyPolitikFBNUI.kad(p) : '');   // keputusan menunggu
      o.media = (skp ? '' : skh) + (W.MyPolitikTularUI && !(W.MyPolitikMedia && W.MyPolitikMedia.ringkasan(p).aktif) ? W.MyPolitikTularUI.kad(p) : '');   // v14.51: digabung dalam kad Media & Imej
      if (W.NusaGPSParlimenUI) { o.kerajaan += W.NusaGPSParlimenUI.kad(p); } if (W.NusaPemerintahUI) { o.kerajaan += W.NusaPemerintahUI.kad(p); } if (W.NusaSenaraiJanjiUI) { o.kerajaan += W.NusaSenaraiJanjiUI.kad(p); } if (W.NusaUsulRaporUI) { o.kerajaan += W.NusaUsulRaporUI.kadRapor(p); } if (W.NusaPegawaiUI) { o.kerajaan += W.NusaPegawaiUI.kad(p); } o.kawasan = (W.MyPolitikKhidmatUI ? W.MyPolitikKhidmatUI.kad(p) : '') + kadJanji(p); if (W.NusaMejaUI) { o.kerajaan += W.NusaMejaUI.kadJanji(p); }   // v16.26
      var kk = kadKabinet(p, true), peranan = KB && KB.ringkasan(p).hasGovernmentRole;
      if (peranan) { o.kerajaan += kk; } else { o.segera += kk; }
      if (W.MyPolitikSenatUI) { o.segera += W.MyPolitikSenatUI.kadTawaran(p); o.kerajaan += W.MyPolitikSenatUI.kadKuota(p); }   // v14.22: tawaran Senator-Menteri, kuota Senator (PM)   // lobi / tuntutan MB (boleh bertindak) di atas
      if (W.NusaKosongKerusiUI && W.NusaKosongKerusiUI.segera) { o.segera += W.NusaKosongKerusiUI.segera(p); }   // v17.17: kerajaan negeri goyah
      var CPu = W.NusaCiriPemimpinUI; if (CPu) { if (CPu.perlu(p)) { o.segera += CPu.kadKerajaan(p); } else { o.kerajaan += CPu.kadKerajaan(p); } }   // v17.07: kereta rasmi, dasar ditentang
      var PJu = W.NusaPejabatMenteriUI; if (PJu) { if (PJu.perlu(p)) { o.segera += PJu.kad(p); } else { o.kerajaan += PJu.kad(p); } }   // v17.09
      var DNu = W.NusaDanaNegeriUI; if (DNu) { if (DNu.perlu(p)) { o.segera += DNu.kad(p); } else { o.kerajaan += DNu.kad(p); } }   // v17.11
      var JM = W.MyPolitikJemaah, jk = W.MyPolitikJemaahUI ? W.MyPolitikJemaahUI.kad(p) : '';
      if (JM && JM.perluBentuk && JM.perluBentuk(p)) { o.segera += jk; } else { o.kerajaan += jk; }
      var EXm = W.MyPolitikExco, exk = W.MyPolitikExcoUI ? W.MyPolitikExcoUI.kad(p) : '';   // v14.34: Barisan EXCO Negeri
      if (EXm && EXm.perluBentuk && EXm.perluBentuk(p)) { o.segera += exk; } else { o.kerajaan += exk; }   // bentuk / rombak Jemaah Menteri = keputusan menunggu
      var PNm = W.MyPolitikPrestasi, pnk = W.MyPolitikPrestasiUI ? W.MyPolitikPrestasiUI.kad(p) : '';   // v16.08: Prestasi Negeri (keputusan projek menunggu = atas)
      if (PNm && PNm.perluKeputusan(p)) { o.segera += pnk; } else { o.kerajaan += pnk; }
    } catch (e) { /* abaikan */ }
    return o;
  }
  /** v14.19: kad maklumat (syarat Menteri Besar, tiada lobi) untuk tab Profil. */
  function kadProfil(p) {
    function lip(html, buka) { if (!html) { return ''; } var m = /<h2 class="card__title"[^>]*>([\s\S]*?)<\/h2>/.exec(html); return '<details class="card pf-info"' + (buka ? ' open' : '') + '><summary>' + (m ? m[1] : '') + '</summary>' + html.replace(m ? m[0] : '', '').replace(/^\s*<section[^>]*>/, '').replace(/<\/section>\s*$/, '') + '</details>'; }
    try { return (W.MyPolitikBebasUI ? W.MyPolitikBebasUI.kad(p) : '') + lip(kadSemakMB(p), true) + (KB && !KB.ringkasan(p).hasGovernmentRole && !KB.ringkasan(p).lobi ? lip(kadTiadaLobi(p), false) : ''); } catch (e) { return ''; }
  }
  function bannerPenyata(p) {      // v14.78: penyata perbelanjaan pilihan raya (31 hari)
    var r = PRU.ringkasan(p), py = r.penyata, pt = r.petisyen, h = '';
    if (py && !py.siap) { h += '<div class="banner banner--gold"><strong>🧾 Penyata perbelanjaan pilihan raya</strong><span>Serahkan kepada Pengarah Pilihan Raya Negeri dalam 31 hari (Akta Kesalahan Pilihan Raya 1954).</span> <span>Perbelanjaan: RM ' + fmt(py.belanja) + ' / had RM ' + fmt(py.had) + '.</span> <button type="button" class="btn btn--sm btn--gold" data-pru="penyata">Serah penyata (' + V78.PENYATA.ap + ' AP)</button></div>'; }
    if (pt) { h += '<div class="banner"><strong>⚖️ Petisyen pilihan raya</strong>Mahkamah Pilihan Raya sedang mendengar petisyen anda.</div>'; }
    return h;
  }
  function bannerNasional(p) {      // v7.22: keputusan nasional menunggu Presiden (cth. pemain memuat semula halaman)
    return bannerPenyata(p) + (W.NusaMejaUI ? W.NusaMejaUI.banner(p) : '') + (PRU.nasionalTertunggak(p) ? '<div class="banner banner--gold"><strong>🗳️ Keputusan nasional menunggu</strong>Anda Presiden parti: tentukan pembentukan kerajaan. <button type="button" class="btn btn--sm btn--gold" data-pru="nasional">Lihat Keputusan Nasional</button></div>' : '');
  }
  function lencana(p) {
    var h = '', pru = PRU.getPRU(p), kb = KB ? KB.getKabinet(p) : null;
    PRU.semuaStatus(p).forEach(function (s) { h += '<span class="badge-office badge-office--menteri" title="Kerusi ' + esc(s.kerusi) + '">' + (s.jenis === 'ADUN' ? 'ADUN' : 'Ahli Parlimen') + (s.bebas ? (s.sikap === 'kerajaan' ? ' (Bebas, mesra kerajaan)' : s.sikap === 'pembangkang' ? ' (Bebas, pembangkang)' : ' (Bebas)') : '') + '</span> '; });   // v15.17
    if (PRU.pengkhianat && PRU.pengkhianat(p)) { h += '<span class="badge-office badge-office--gantung" title="Bertanding sebagai calon Bebas menentang calon parti">Pengkhianat Parti</span> '; }   // v13.87    // v7.55: dua jawatan wakil rakyat dipapar serentak
    if (kb && kb.hasGovernmentRole) { h += '<span class="badge-office badge-office--menteri">' + esc(kb.portfolioName) + '</span>'; }
    if (W.MyPolitikSenat ? W.MyPolitikSenat.aktif(p) : (W.MyPolitikSabahBN && W.MyPolitikSabahBN.adalah(p) && W.MyPolitikSabahBN.senatorAktif(p))) { h += ' <span class="badge-office badge-office--menteri">Senator</span>'; }   // v14.21: semua parti   // v13.16: MIC Sabah
    if (W.MyPolitikDewanRakyat && W.MyPolitikDewanRakyat.speaker(p)) { h += ' <span class="badge-office badge-office--menteri">' + esc(W.MyPolitikDewanRakyat.namaJawatan(p)) + '</span>'; }   // v14.35
    return h;
  }

  /* ---------------------------------------------------------------- ALIRAN */
  /** v14.57: lencana kekuatan kerusi (Selamat / Marginal / Sukar). */
  function lencanaKekuatan(k) {
    if (!k) { return ''; }
    var w = k.label === 'Selamat' ? 'badge--gold' : k.label === 'Sukar' ? 'badge--red' : '';
    return ' <span class="badge ' + w + '" title="Kekuatan kerusi ikut parti dan kawasan">Kerusi ' + esc(k.label) + ' (' + (k.nilai > 0 ? '+' : '') + k.nilai + ')</span>';
  }
  function opsi(id, tajuk, kecil, boleh) {
    return '<li><button type="button" class="acara__opsi' + (boleh ? '' : ' is-off') + '" data-pilih="' + esc(id) + '"' + (boleh ? '' : ' disabled') + '><b>' + tajuk + '</b><small>' + kecil + '</small></button></li>';
  }
  async function modPencalonan(p) {
    var r = PRU.ringkasan(p), a = r.aktif, kl = r.kelayakan, kl2 = PRU.kelayakan(p, true);
    var bolehLain = ['DUN', 'PARLIMEN'].some(function (z) { return kl2[z].boleh && !a.ditolak[z]; });          // v8.17
    var sebabLawan = p.pru && p.pru.prnSatu ? 'DUN ' + esc(p.pru.prnSatu.negeri) + ' dibubarkan: PRN negeri ini sahaja' : a.sebab === 'pm' ? 'Parlimen dibubarkan atas nasihat anda' : a.sebab === 'mandat' ? 'Parlimen dibubarkan atas nasihat Perdana Menteri' : a.sebab === 'krisis' ? 'Krisis Pembubaran Dewan' : 'Tamat penggal 5 tahun';
    var kb = PRU.kelayakanBebas ? PRU.kelayakanBebas(p) : null, pecat = PRU.dipecat && PRU.dipecat(p);   // v13.87: calon Bebas
    var pres = !!(PRU.presidenCalon && PRU.presidenCalon(p));   // v17.29 (baris 433)
    function barisBebas(jenis, nama) {
      var x = kb && kb[jenis]; if (!x || (!pecat && !a.ditolak[jenis] && kl[jenis].boleh) || (jenis === 'DUN' && !p.dun)) { return ''; }
      return opsi('BEBAS_' + jenis, '🧍 Calon Bebas: ' + nama, 'Deposit RM ' + fmt(x.deposit) + ' (hangus jika undi kurang daripada 1/8) · tanpa jentera parti · pertandingan 3 penjuru' +
        (x.keluarParti ? '<br><b>Keahlian parti terlucut automatik.</b>' : '') + (x.boleh ? '' : '<br>' + esc(x.sebab.join('; '))), x.boleh);
    }
    function barisRunding() {                                            // v15.22: mini game rundingan kerusi (kerusi di luar kuota)
      var RDu = W.NusaRundingUI; if (!RDu) { return ''; }
      return ['PARLIMEN', 'DUN'].map(function (z) { if (a.ditolak[z] || (z === 'DUN' && !p.dun)) { return ''; } var x = RDu.pilihan(p, 'pru', z, kl[z].sebab); return x ? opsi('RUNDING_' + z, x.tajuk + ' (' + (z === 'DUN' ? 'DUN' : 'Parlimen') + ')', x.kecil, x.boleh) : ''; }).join('');
    }
    function baris(jenis, nama) {
      var k = kl[jenis], ditolak = a.ditolak[jenis];
      return opsi(jenis, (jenis === 'DUN' ? '🏛️ ' : '🏢 ') + 'Kerusi ' + nama + ' <span class="badge">' + r.ikonProfil + ' ' + esc(r.profilNama) + '</span>' + (PRU.kekuatanKerusi ? lencanaKekuatan(PRU.kekuatanKerusi(p, jenis)) : ''),
        (jenis === 'DUN' ? esc(p.dun || 'DUN') : esc(p.bahagian || 'Parlimen')) + ' ' + (pres ? '' : '· syor IP ≥ ' + k.ipMin + ' ') + '· peruntukan minimum RM ' + fmt(k.minPeruntukan) + '<br>' + (ditolak ? 'Tidak dipilih jawatankuasa.' : k.presiden ? '✍️ <span>Anda Presiden: anda sendiri menandatangani watikah pencalonan.</span>' : k.boleh ? 'Serahkan nama · peluang dipilih ± ' + k.peluang + '%' + (k.kurangTahap ? ' (−' + k.kurangTahap + ': ' + esc(k.tahap) + ')' : '') : k.sebab.map(function (z) { return '<span>' + esc(z) + '</span>'; }).join('; ')), k.boleh && !ditolak);   // v14.74: senarai pencalonan
    }
    return modal({
      tajuk: 'Pengisytiharan Pilihan Raya',
      isi: '<p class="acara__ikon" aria-hidden="true">🗳️</p><p><b>' + sebabLawan + '.</b> Hari mengundi dalam 14 hari. Populariti parti: <b>' + a.partiPopulariti + '%</b>. ' + (pres ? '<span>✍️ Pilih kerusi yang anda mahu tandingi:</span>' : '<span>📋 Serahkan nama ke senarai pencalonan:</span>') + '</p>' +
        '<ul class="acara__pil">' + baris('DUN', 'DUN') + baris('PARLIMEN', 'Parlimen') + barisRunding() + (kl.DUN.boleh && kl.PARLIMEN.boleh && !a.ditolak.DUN && !a.ditolak.PARLIMEN ? opsi('KEDUA', '🏛️🏢 Kedua-dua: Parlimen + DUN (serentak)', 'Satu kempen 14 hari, dua keputusan. Tumpuan terbahagi: sokongan -3%, jentera -8. Peluang diluluskan: Parlimen ' + kl.PARLIMEN.peluang + '%, DUN ' + kl.DUN.peluang + '%. Menang kedua-dua = dua jawatan wakil rakyat.', true) : p.dun && !r.jenisPBB && !a.ditolak.DUN && !a.ditolak.PARLIMEN ? opsi('KEDUA', '🏛️🏢 Kedua-dua: Parlimen + DUN (serentak)', '🔒 Dibuka apabila anda layak untuk kedua-dua kerusi di atas.', false) : '') + barisBebas('DUN', 'DUN') + barisBebas('PARLIMEN', 'Parlimen') + opsi('NONE', 'Tidak bertanding', 'Fokus jawatan parti. Tiada risiko kehilangan IP.', true) + '</ul>' +
        (W.NusaPencalonanUI && W.MyPolitikPencalonan.boleh(p) ? opsi('PELUANG2', '📍 Peluang kedua', 'Mohon satu kerusi lain, atau serah kepada parti untuk menempatkan anda.', true) : '') +   // v17.16 (baris 387)
        (bolehLain ? opsi('LAIN', '🗺️ Kerusi lain…', pres ? 'Bertanding di Parlimen atau DUN lain. Anda mencalonkan diri terus, tetapi sokongan awal lebih rendah dan kos kempen lebih tinggi.' : 'Bertanding di Parlimen atau DUN lain (calon dari luar). Peluang diluluskan lebih rendah, sokongan awal dan kos kempen terjejas; kerusi sukar memberi ganjaran IP lebih tinggi.', true) : '') +
        ((a.ditolak.DUN || a.ditolak.PARLIMEN) ? '<ul class="acara__pil">' + opsi('BANTU', '🤝 Bantu kempen calon parti', 'Tidak bertanding; Reputasi +1 dan sokongan akar umbi +3.', true) + '</ul>' : '') +   // v14.74
        (pres ? '' : '<p style="font-size:.8rem">Bahagian menghantar senarai nama; calon dipilih oleh ' + esc(PRU.jawatankuasaCalon ? PRU.jawatankuasaCalon(p) : 'Majlis Tertinggi') + ' (IP, reputasi, kedudukan parti). Parlimen: Ketua Bahagian diutamakan, tetapi bukan syarat mutlak.</p>'),
      butang: []
    });
  }
  /** v14.74: senarai pendek Jawatankuasa Pemilihan Calon: anda + 2 pesaing, lobi sekali, dengar keputusan. Pulang 'dengar' atau null. */
  async function modSenarai(jenis, lk) {
    for (var g = 0; g < 4; g++) {
      var p = S.loadPlayer(), a = PRU.getPRU(p).aktif, jl = jenis === 'KEDUA' ? ['PARLIMEN', 'DUN'] : [jenis], kl = PRU.kelayakan(p, !!lk), st = PRU.statusLobiCalon(p), C = PRU.CONFIG && PRU.CONFIG.SENARAI, tambah = a && a.lobiCalon && C ? C.lobiTambah : 0, jk = PRU.jawatankuasaCalon(p), alm = W.MyPolitikPendidikan && W.MyPolitikPendidikan.bonusLantikan ? W.MyPolitikPendidikan.bonusLantikan(p) : 0;
      var isi = '<p class="acara__ikon" aria-hidden="true">🏛️</p><p style="margin:0">Senarai pendek:</p><p style="margin:0 0 4px"><b>' + esc(jk) + '</b></p><p class="note">Pesaing ialah nama lain dari Bahagian anda; jawatankuasa boleh juga memilih calon muka baharu.</p>' + jl.map(function (z) {
        var sp = PRU.senaraiPendek(p, z), pel = kl[z].peluang;
        if (lk) { try { pel = PRU.peluangKerusi(p, z, lk.kerusi).peluang || pel; } catch (e) { /* abaikan */ } }
        pel = Math.min(95, pel + tambah + alm);   // v14.76: alumni / kaitan parti institusi
        return '<h3 class="pkr-h" style="margin:8px 0 2px">' + (z === 'DUN' ? '🏛️ DUN ' : '🏢 Parlimen ') + esc(lk ? lk.kerusi.nama || '' : (z === 'DUN' ? p.dun || '' : p.bahagian || '')) + '</h3>' +
          (sp ? sp.pesaing.map(function (x) { return '<div class="kv"><span><span data-i18n-skip>' + esc(x.nama) + '</span> · <i>' + esc(x.jawatan) + '</i></span><b>' + esc(x.kuat) + '</b></div>'; }).join('') : '') +
          '<div class="kv"><span><b>Anda</b>' + (kl[z].tahap ? ' · <i>' + esc(kl[z].tahap) + '</i>' : '') + '</span><b>' + pel + '%</b></div>';
      }).join('') + (tambah ? '<p class="note">🤝 Lobi jawatankuasa: +' + tambah + ' peluang.</p>' : '') + (alm ? '<p class="note">🎓 Alumni / rangkaian institusi: +' + alm + ' peluang.</p>' : '') + (st.boleh || tambah ? '' : '<p class="note">Lobi: ' + esc(st.sebab) + '</p>');
      var pil = await modal({ tajuk: '📋 Senarai Pencalonan', isi: isi, butang: [{ label: 'Kembali', nilai: false }, { label: '🤝 Lobi (' + (C ? C.lobiAP : 2) + ' AP, RM ' + fmt(C ? C.lobiMYR : 2000) + ')', nilai: 'lobi', nonaktif: !st.boleh }, { label: '⚖️ Dengar keputusan', nilai: 'dengar', kelas: 'btn--gold' }] });
      if (pil === 'lobi') { var lr = PRU.lobiCalon(); toast(lr.mesej || lr.ralat, lr.ok ? 'ok' : 'ralat'); segarkan(); continue; }
      return pil;
    }
    return null;
  }
  /** v8.17: pemilih kerusi lain (Parlimen / DUN, negeri ikut parti). Pulang { jenis, kerusi } atau null. */
  async function modKerusiLain(p) {
    var Geo = W.MyPolitikGeo, a = PRU.getPRU(p).aktif, kl2 = PRU.kelayakan(p, true);
    if (!Geo || !Geo.muat) { toast('Data kerusi tidak tersedia.', 'ralat'); return null; }
    toast('Memuatkan senarai kerusi…', 'ok');
    try { await Geo.muat(['negeri', 'parlimen', 'dun']); } catch (e) { toast('Senarai kerusi tidak dapat dimuatkan. Semak sambungan internet.', 'ralat'); return null; }
    function nm(x) { return String(x || '').toLowerCase().replace(/[^a-z]/g, ''); }
    var negeri = Geo.getFitur('negeri').filter(function (n) { return PRU.bolehTanding(p.parti, n.nama); }).sort(function (x, y) { return x.nama < y.nama ? -1 : 1; });   // v17.21: ikut parti (dahulu Sarawak disembunyikan untuk semua parti)
    var kunci = Geo.kunciDariCawangan ? Geo.kunciDariCawangan(p) : {}, ownNeg = kunci && kunci.negeri != null ? String(kunci.negeri) : '';
    if (!ownNeg) { var jumpa = negeri.filter(function (n) { return nm(n.nama) === nm(p.negeri); })[0]; ownNeg = jumpa ? jumpa.id : ''; }
    var disusun = { PARLIMEN: Geo.getFitur('parlimen'), DUN: Geo.getFitur('dun') };
    var terpilih = null, jenisSemasa = kl2.PARLIMEN.boleh && !a.ditolak.PARLIMEN ? 'PARLIMEN' : 'DUN';
    function radio(j, label) { var ok = kl2[j].boleh && !a.ditolak[j]; return '<label><input type="radio" name="kjenis" value="' + j + '"' + (j === jenisSemasa ? ' checked' : '') + (ok ? '' : ' disabled') + '><span><b>' + label + '</b>' + (ok ? '' : '<small>' + (a.ditolak[j] ? 'Permohonan sudah ditolak.' : esc(kl2[j].sebab.join('; '))) + '</small>') + '</span></label>'; }
    var isi = '<p>Pilih kerusi untuk bertanding sebagai calon dari luar. Peluang diluluskan lebih rendah, sokongan awal dan kos kempen terjejas. Tahap kerusi ialah anggaran simulasi.</p>' +
      '<div class="pru-pilih">' + radio('PARLIMEN', '🏢 Parlimen') + radio('DUN', '🏛️ DUN') + '</div>' +
      '<label class="note" for="kl-negeri">Negeri</label><select id="kl-negeri" style="width:100%;margin:4px 0 8px">' + negeri.map(function (n) { return '<option value="' + esc(n.id) + '"' + (n.id === ownNeg ? ' selected' : '') + '>' + esc(n.nama) + '</option>'; }).join('') + '</select>' +
      '<label class="note" for="kl-kerusi">Kerusi</label><select id="kl-kerusi" size="6" style="width:100%;margin:4px 0 8px"></select>' +
      '<div class="note" id="kl-ringkas" aria-live="polite"></div>';
    var pr = modal({ tajuk: '🗺️ Kerusi Lain', isi: isi, butang: [{ label: 'Kembali', nilai: false }, { label: 'Mohon Dicalonkan', nilai: true, kelas: 'btn--gold', nonaktif: true }] });
    var isiEl = W.document.getElementById('modal-isi'), kaki = W.document.getElementById('modal-kaki'), mula = kaki && kaki.querySelector('button:last-child');
    if (isiEl) {
      var sNeg = isiEl.querySelector('#kl-negeri'), sKr = isiEl.querySelector('#kl-kerusi'), rg = isiEl.querySelector('#kl-ringkas');
      var isiKerusi = function () {
        var j = (isiEl.querySelector('input[name=kjenis]:checked') || {}).value || jenisSemasa, neg = sNeg.value;
        var sendiriNama = nm(j === 'DUN' ? p.dun : p.bahagian);
        var senarai = (disusun[j] || []).filter(function (f) { return String(f.negeri) === neg && !(neg === ownNeg && nm(f.nama) === sendiriNama); }).sort(function (x, y) { return x.nama < y.nama ? -1 : 1; });
        sKr.innerHTML = senarai.map(function (f) { return '<option value="' + esc(f.id) + '">' + esc(f.nama) + '</option>'; }).join('');
        if (senarai.length) { sKr.selectedIndex = 0; }
        kemas();
      };
      var kemas = function () {
        var j = (isiEl.querySelector('input[name=kjenis]:checked') || {}).value || jenisSemasa, opt = sKr.options[sKr.selectedIndex];
        terpilih = null;
        if (!opt) { rg.textContent = 'Tiada kerusi untuk pilihan ini.'; if (mula) { mula.disabled = true; } return; }
        var kr = { nama: opt.text, kod: opt.value, negeri: (negeri.filter(function (n) { return n.id === sNeg.value; })[0] || {}).nama || '', negeriSama: sNeg.value === ownNeg, sendiri: false };
        var pk = PRU.peluangKerusi(p, j, kr);
        terpilih = { jenis: j, kerusi: kr, boleh: pk.boleh };
        var tahapNota = pk.tahap === 'selamat' ? 'Kerusi selamat: sokongan awal +4.' : pk.tahap === 'marginal' ? 'Kerusi marginal: ganjaran IP lebih tinggi jika menang (+15%).' : 'Kerusi sukar: sokongan awal -5, ganjaran IP lebih tinggi jika menang (+30%).';
        rg.innerHTML = '<div><b>' + esc(kr.nama) + '</b></div><div>' + (kr.negeriSama ? 'Negeri sama' : 'Negeri lain') + '</div><div>Peluang diluluskan ± ' + pk.peluang + '% (penalti -' + pk.penalti + ')</div><div>' + tahapNota + '</div><div>' +
          (pk.pernahMenang ? 'Anda pernah menang kerusi ini: tiada penalti sokongan awal. Minimum peruntukan RM ' + fmt(pk.minPeruntukan) + '.' : 'Calon dari luar: sokongan awal -' + pk.sokongan + ', minimum peruntukan RM ' + fmt(pk.minPeruntukan) + ' (+20%).') + '</div>';
        if (mula) { mula.disabled = !pk.boleh; }
      };
      isiEl.addEventListener('change', function (e) { if (e.target && (e.target.name === 'kjenis' || e.target.id === 'kl-negeri')) { isiKerusi(); } else if (e.target && e.target.id === 'kl-kerusi') { kemas(); } });
      isiKerusi();
    }
    var ya = await pr;
    return ya && terpilih && terpilih.boleh ? { jenis: terpilih.jenis, kerusi: terpilih.kerusi } : null;
  }
  async function modRunding(p) {
    var a = PRU.getPRU(p).aktif, rk = PRU.KOS_RUNDING;
    return modal({
      tajuk: 'Rundingan Kerusi & Gabungan',
      isi: '<p class="acara__ikon" aria-hidden="true">🤝</p><p>Kerusi <b>' + esc(a.kerusi.nama) + '</b> turut dituntut oleh rakan gabungan. Jika rundingan gagal, undi terbahagi tiga (3-penjuru) dan kemenangan lebih sukar.</p><p style="font-size:.85rem">IP: <b>' + fmt(p.ip) + '</b> · Hubungan gabungan: <b>' + PRU.getPRU(p).hubunganGabungan + '</b>/100</p><ul class="acara__pil">' +
        opsi('berdepan', 'Runding berdepan', 'Kos IP ' + rk.berdepan.ip + ' · Berjaya ± ' + Math.round(rk.berdepan.jaya * 100) + '% → 1-lawan-1; gagal → 3-penjuru', p.ip >= rk.berdepan.ip) +
        (a.candidateType === 'PARLIMEN' && !a.kerusi2 && p.dun && !a.calonImport ? opsi('ganti', 'Tawar kerusi DUN sebagai ganti', 'Kos IP ' + rk.ganti.ip + ' · Berjaya ± ' + Math.round(rk.ganti.jaya * 100) + '% · anda melepaskan kerusi Parlimen ini', p.ip >= rk.ganti.ip) : '') +
        opsi('abai', 'Bertanding juga (abaikan rakan)', 'Pasti 3-penjuru · hubungan gabungan −15 · Reputasi −3', true) + '</ul>',
      butang: []
    });
  }
  /** v8.11: peruntukan kempen tidak lagi ditanda lalai (dahulu pilihan terkecil, mudah terlepas pandang). Satu pilihan sahaja = ditanda. */
  function tandaDana(pil, i) { return pil.pilihan.length === 1 && i === 0 ? ' checked' : ''; }
  function ringkasDana(p, n) {
    return n ? 'Anda melabur RM ' + fmt(n) + ' daripada Dana RM ' + fmt(p.myr) + ' (baki di tangan RM ' + fmt(Math.max(0, p.myr - n)) + '). Wang kempen yang tidak terpakai dipulangkan selepas pilihan raya.'
      : 'Sila pilih jumlah peruntukan kempen. Peruntukan lebih besar menguatkan kempen; wang yang tidak terpakai dipulangkan.';
  }
  function pasangRingkasDana(p, isiEl, semak) {
    var el = isiEl.querySelector('#pru-ringkas-dana');
    function kemas() { var d = isiEl.querySelector('input[name=dana]:checked'); if (el) { el.innerHTML = ringkasDana(p, d ? Number(d.value) : 0); } if (semak) { semak(); } }
    isiEl.addEventListener('change', function (e) { if (e.target && e.target.name === 'dana') { kemas(); } });
    kemas();
  }
  async function modManifesto(p) {
    var a = PRU.getPRU(p).aktif, pil = PRU.peruntukanPilihan(p, a), prof = a.constituencyType;
    var isi = '<p>Pilih <b>tepat 3 janji</b> manifesto. Janji yang sesuai dengan kawasan ' + PRU.IKON_PROFIL[prof] + ' <b>' + esc(PRU.PROFIL[prof]) + '</b> memberi bonus sokongan lebih besar. Janji dinilai 12 bulan selepas anda menang.</p><div class="pru-pilih" id="pru-janji">' +
      PRU.JANJI.map(function (j) { return '<label><input type="checkbox" name="janji" value="' + j.id + '"><span><b>' + j.ikon + ' ' + esc(j.nama) + '</b><small>Bonus kawasan ini +' + (j.sesuai[prof] || 0) + ' · kos pelaksanaan RM ' + fmt(j.kosBulan) + '/bulan · risiko dimungkiri ' + Math.round(j.ingkar * 100) + '%</small></span></label>'; }).join('') + '</div>' +
      '<p><b>Peruntukan kempen</b> (diambil daripada Dana anda RM ' + fmt(p.myr) + '; baki dipulangkan):</p><div class="pru-pilih" id="pru-dana">' +
      (pil.pilihan.length ? pil.pilihan.map(function (n, i) { return '<label><input type="radio" name="dana" value="' + n + '"' + tandaDana(pil, i) + '><span><b>RM ' + fmt(n) + '</b>' + (pil.bawahMin ? '<small>Bawah minimum RM ' + fmt(pil.min) + ': sokongan awal -' + pil.penalti.sokongan + '%, jentera -' + pil.penalti.jentera + '%</small>' : '') + '</span></label>'; }).join('') : '<p class="pru-ng">Dana tidak mencukupi (minimum RM ' + fmt(pil.min) + ').</p>') + '</div><p class="note" id="pru-ringkas-dana" aria-live="polite"></p>' +
      (pil.bawahMin ? '<p class="note">Dana anda kurang daripada minimum. Anda boleh bertanding dengan semua dana yang ada (kempen lebih lemah), atau menarik diri. Bulan tidak boleh dimajukan semasa pilihan raya.</p>' : '');
    var pr = modal({ tajuk: 'Manifesto & Peruntukan Kempen', isi: isi, butang: [{ label: 'Tunda', nilai: false }, { label: 'Tarik Diri', nilai: 'tarik', kelas: 'btn--danger' }, { label: 'Mula Kempen 14 Hari', nilai: true, kelas: 'btn--gold', nonaktif: true }] });
    var kaki = W.document.getElementById('modal-kaki'), mula = kaki && kaki.querySelector('button:last-child'), isiEl = W.document.getElementById('modal-isi');
    function semak() {   // v16.80 (baris 282): butang menyatakan apa yang belum dipilih
      if (!mula) { return; } var nj = isiEl.querySelectorAll('input[name=janji]:checked').length, dn = isiEl.querySelector('input[name=dana]:checked');
      mula.disabled = !(nj === 3 && pil.pilihan.length && dn); mula.textContent = nj < 3 ? 'Pilih 3 janji (' + nj + '/3)' : !dn ? 'Pilih peruntukan kempen' : 'Mula Kempen 14 Hari';
      if (nj === 3 && !dn && !ditunjuk) { ditunjuk = true; var kd = isiEl.querySelector('#pru-dana'); if (kd && kd.scrollIntoView) { kd.scrollIntoView({ block: 'center' }); } }
    }
    var ditunjuk = false;
    pasangRingkasDana(p, isiEl, semak);
    isiEl.addEventListener('change', function (e) {
      var terpilih = isiEl.querySelectorAll('input[name=janji]:checked');
      if (e.target.name === 'janji' && terpilih.length > 3) { e.target.checked = false; toast('Hanya 3 janji boleh dipilih.', 'ralat'); }
      semak();
    });
    var ya = await pr;
    if (ya === 'tarik') { return { tarik: true }; }
    if (!ya) { return null; }
    var ids = [].map.call(isiEl.querySelectorAll('input[name=janji]:checked'), function (x) { return x.value; });
    var d = isiEl.querySelector('input[name=dana]:checked');
    return { ids: ids, dana: d ? Number(d.value) : 0 };
  }

  async function alir() {
    if (sibuk) { return; }
    sibuk = true;
    try {
      var guard = 0;
      while (guard++ < 12) {
        var p = S.loadPlayer(), a = PRU.getPRU(p).aktif;
        if (!a || a.fasa === 'kempen' || a.fasa === 'keputusan') { break; }
        if (a.fasa === 'isytihar' || a.fasa === 'calon') {
          var j = await modPencalonan(p), lk = null;
          if (!j) { break; }
          if (/^RUNDING_/.test(j)) { await W.NusaRundingUI.main('pru', j.slice(8)); segarkan(); continue; }   // v15.22
          if (j === 'LAIN') { lk = await modKerusiLain(p); if (!lk) { continue; } j = lk.jenis; }                 // v8.17: kerusi lain
          if (/^BEBAS_/.test(j)) {                                                   // v13.87: calon Bebas
            var jb = j.slice(6), xb = PRU.kelayakanBebas(p)[jb];
            if (xb.keluarParti) {
              var sah = await modal({ tajuk: '🧍 Bertanding sebagai Calon Bebas?', isi: '<p>Anda akan bertanding menentang calon parti sendiri. <b>Keahlian parti anda akan terlucut dan semua jawatan parti hilang.</b> Label "Pengkhianat Parti" selama 24 bulan.</p><p>Deposit RM ' + fmt(xb.deposit) + ' dibayar daripada Dana dan hangus jika undi kurang daripada 1/8.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Ya, Teruskan', nilai: true, kelas: 'btn--danger' }] });
              if (!sah) { continue; }
            }
            var rb = PRU.bertandingBebas(jb); toast(rb.mesej || rb.ralat, rb.ok ? 'ok' : 'ralat'); segarkan(); if (!rb.ok) { continue; }
            continue;
          }
          if (j === 'PELUANG2') { var d2 = await W.NusaPencalonanUI.ditolak(''); if (d2 !== 'BANTU') { continue; } j = 'BANTU'; }   // v17.16
          if (j === 'NONE') {
            var tb = PRU.tidakBertanding(); toast(tb.mesej || tb.ralat, tb.ok ? 'ok' : 'ralat'); segarkan(); if (tb.nasional) { await nasional(); } break;
          }
          if (j === 'BANTU') { var bt = PRU.tidakBertanding({ bantu: true }); toast(bt.mesej || bt.ralat, bt.ok ? 'ok' : 'ralat'); segarkan(); if (bt.nasional) { await nasional(); } break; }   // v14.74
          var adaPL = j === 'DUN' && PRU.lepasParlimen && PRU.lepasParlimen(S.loadPlayer());   // v17.32 (baris 448)
          if (adaPL && !lk && !(await modal({ tajuk: '⚠️ Lepaskan kerusi Parlimen?', isi: '<p>Parlimen dan DUN dibubarkan serentak. Jika anda bertanding DUN sahaja, kerusi Parlimen anda diserahkan kepada calon lain.</p><p class="note">Untuk mengekalkan kedua-duanya, pilih "Kedua-dua: Parlimen + DUN".</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'DUN sahaja', nilai: true, kelas: 'btn--gold' }] }))) { continue; }
          if ((j === 'PARLIMEN' || j === 'KEDUA') && W.MyPolitikSenatUI && !(await W.MyPolitikSenatUI.sahkanBertanding())) { continue; }   // v14.21: Senator perlu letak jawatan (Perkara 49)
          if (PRU.senaraiPendek && !(PRU.presidenCalon && PRU.presidenCalon(p)) && (await modSenarai(j, lk)) !== 'dengar') { continue; }   // v14.74: senarai pendek & Jawatankuasa Pemilihan Calon
          var r = PRU.pilihKerusi(j, lk ? { kerusi: lk.kerusi } : undefined);
          if (!r.ok) { toast(r.ralat, 'ralat'); continue; }
          segarkan();
          var PCm = W.MyPolitikPencalonan, PCu = W.NusaPencalonanUI; if (!r.diluluskan && PCm && r.pilihan && j !== 'KEDUA' && !lk) { PCm.catatTolak(j, r.pilihan); }
          if (!r.diluluskan && PCu && PCm.boleh(S.loadPlayer())) { var dk = await PCu.ditolak(r.mesej); if (dk === 'BANTU') { var bt2 = PRU.tidakBertanding({ bantu: true }); toast(bt2.mesej || bt2.ralat, bt2.ok ? 'ok' : 'ralat'); segarkan(); if (bt2.nasional) { await nasional(); } break; } if (dk && dk.diluluskan) { continue; } }
          else if (r.diluluskan) { toast(r.mesej, 'ok'); } else { await modal({ tajuk: '❌ Tidak dipilih', isi: '<p>' + esc(r.mesej) + '</p><p class="note">Anda boleh menyerahkan nama bagi kerusi lain, membantu kempen calon parti, atau bertanding Bebas.</p>' }); }
          if (r.diluluskan && lk && j === 'DUN' && PRU.semakTambahParlimen && !PRU.semakTambahParlimen(S.loadPlayer())) {   // v17.32 (baris 448): DUN negeri lain + Parlimen sendiri
            if (await modal({ tajuk: '🏛️🏢 Pertahankan Parlimen juga?', isi: '<p>Anda boleh bertanding di DUN ini dan kerusi Parlimen anda serentak.</p><p class="note">Satu kempen, dua keputusan. Sokongan −3%, jentera −8.</p>', butang: [{ label: 'DUN sahaja', nilai: false }, { label: 'Kedua-dua', nilai: true, kelas: 'btn--gold' }] })) { var tp = PRU.tambahParlimen(); toast(tp.mesej || tp.ralat, tp.ok && tp.diluluskan ? 'ok' : 'info'); segarkan(); }
          }
          if (r.lain && r.diluluskan) { toast('Calon dari luar: sokongan awal lebih rendah dan kos kempen lebih tinggi.', 'ok'); }
          if (!r.diluluskan) {
            var p2 = S.loadPlayer(), k2 = PRU.kelayakan(p2), a2 = PRU.getPRU(p2).aktif;
            var kb2 = PRU.kelayakanBebas ? PRU.kelayakanBebas(p2) : null;
            var masihBoleh = ['DUN', 'PARLIMEN'].some(function (z) { return (!a2.ditolak[z] && k2[z].boleh) || (kb2 && kb2[z].boleh); }) || !!(PCm && PCm.boleh(p2));   // v13.87: pilihan Bebas; v17.16: peluang kedua
            if (!masihBoleh) { var t2 = PRU.tidakBertanding(); toast('Tiada kerusi lain yang layak. ' + (t2.mesej || ''), 'ralat'); segarkan(); if (t2.nasional) { await nasional(); } break; }
          }
        } else if (W.NusaPencalonanUI && (W.MyPolitikPencalonan.perluUmum(p) || W.MyPolitikPencalonan.adaBantah(p))) {   // v17.16: malam pengumuman calon
          if (!(await W.NusaPencalonanUI.umum())) { break; }
        } else if (a.fasa === 'runding') {
          var o = await modRunding(p);
          if (!o) { break; }
          var rn = PRU.runding(o);
          if (!rn.ok) { toast(rn.ralat, 'ralat'); continue; }
          segarkan(); await modal({ tajuk: rn.penjuru3 ? '⚠️ Pertandingan 3-Penjuru' : 'Rundingan Berjaya', isi: '<p>' + esc(rn.mesej) + '</p>' });
        } else if (a.fasa === 'manifesto') {
          var m = await modManifesto(p);
          if (!m) { break; }
          if (m.tarik) { await tarikDiriPRU(); break; }
          var mk = PRU.mulaKempen(m.ids, m.dana);
          if (!mk.ok) { toast(mk.ralat, 'ralat'); continue; }
          segarkan(); toast('Kempen 14 hari bermula!', 'ok');
        } else { break; }
      }
    } finally { sibuk = false; segarkan(); }
  }

  /** v7.18: menarik diri selepas dicalonkan (supaya pemain tidak tersekat jika dana tidak cukup). */
  async function tarikDiriPRU() {
    var ya = await modal({ tajuk: 'Tarik Diri?', isi: '<p>Anda tidak akan bertanding pada pilihan raya ini. Reputasi <b>-3</b> kerana menarik diri selepas dicalonkan. Bulan boleh dimajukan semula selepas itu.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Ya, Tarik Diri', nilai: true, kelas: 'btn--danger' }] });
    if (!ya) { return; }
    var t = PRU.tidakBertanding(); toast(t.mesej || t.ralat, t.ok ? 'ok' : 'ralat'); segarkan();
    if (t.nasional) { await nasional(); }
  }

  async function kejutan() {
    var p = S.loadPlayer(), ck = PRU.keadaanKempen(p);
    if (!ck || !ck.kejutan) { return; }
    var k = ck.kejutan;
    function kesanTeks(c) {
      var x = c.kesan || null, t = [];
      if (c.rawak) { return 'Berjaya ' + Math.round(c.rawak.p * 100) + '%: ' + ringkasX(c.rawak.jaya) + ' · Gagal: ' + ringkasX(c.rawak.gagal); }
      return ringkasX(x);
    }
    function ringkasX(x) {
      if (!x) { return ''; }
      var t = [];
      if (x.dana) { t.push('Dana ' + (x.dana > 0 ? '+' : '−') + 'RM ' + fmt(Math.abs(x.dana))); }
      if (x.vs) { t.push('Sokongan ' + tanda(x.vs) + '%'); } if (x.vsMin) { t.push('Sokongan +' + x.vsMin + '–' + x.vsMaks + '%'); }
      if (x.jentera) { t.push('Jentera ' + tanda(x.jentera) + '%'); } if (x.stress) { t.push('Stress ' + tanda(x.stress)); } if (x.ip) { t.push('IP ' + tanda(x.ip)); }
      return t.join(' · ');
    }
    var id = await modal({
      tajuk: '⚡ Kejutan Kempen · Hari ' + k.hari,
      isi: '<p class="acara__ikon" aria-hidden="true">' + k.ikon + '</p><p><b>' + esc(k.tajuk) + '</b></p><p>' + esc(k.huraian) + '</p><p style="font-size:.82rem">Dana kempen: <b>RM ' + fmt(ck.aktif.campaignFunds) + '</b> · Jentera ' + Math.round(ck.aktif.jentera) + '%</p><ul class="acara__pil">' +
        k.pilihan.map(function (c) { return opsi(c.id, esc(c.label), esc(kesanTeks(c)) + (c.etika ? ' · berisiko Tataetika' : '') + (c.boleh ? '' : '<br>' + esc(c.sebab)), c.boleh); }).join('') + '</ul>',
      butang: []
    });
    if (!id) { toast('Kejutan masih menunggu keputusan anda.'); segarkan(); return; }
    var r = PRU.jawabKejutan(id);
    if (!r.ok) { toast(r.ralat, 'ralat'); segarkan(); return; }
    toast(r.mesej, r.vs < 0 ? 'ralat' : 'ok'); segarkan();
    if (r.tamat) { await selesai(); }
  }

  function htmlKeputusan(kp, a) {
    var menang = kp.menang && !kp.petisyen;
    var h = '<div class="pru-menang' + (menang ? '' : ' pru-kalah') + '">' + (menang ? '🎉 Anda Menang!' : kp.petisyen ? 'Kerusi Dibatalkan' : 'Anda Kalah') + '</div>';
    h += '<p style="text-align:center"><b>' + (menang ? (a.candidateType === 'DUN' ? 'ADUN ' : 'Ahli Parlimen ') : 'Kerusi ') + esc(a.kerusi ? a.kerusi.nama : '') + '</b>' + (kp.penjuru3 ? ' · pertandingan 3-penjuru' : '') + '</p>';
    h += pecahHtml(kp.pecah) + info78(kp);   // v14.78
    h += '<div class="kv"><span>Majoriti</span><b>' + (kp.tanpaBertanding ? 'tanpa bertanding' : kp.menang ? fmt(kp.majoriti) + ' undi' : 'kalah ' + fmt(kp.majoriti) + ' undi') + '</b></div><div class="kv"><span>Isu tempatan</span><b>' + esc(((PRU.JANJI.filter(function (j) { return j.id === kp.isuTempatan; })[0] || {}).nama) || '') + (kp.isuTepat ? ' (manifesto anda tepat)' : '') + '</b></div>';
    if (a.sabahPRN) { var sb = a.sabahPRN; h += '<div class="kv"><span>DUN Sabah (73 kerusi, anggaran)</span><b>GRS ' + sb.GRS + ' · Warisan ' + sb.Warisan + ' · BN ' + sb.BN + ' · UPKO ' + sb.UPKO + ' · Lain ' + sb.lain + '</b></div><p class="note" style="font-size:.78rem">' + (sb.kerajaanBN ? 'GRS membentuk kerajaan negeri dan BN menyertainya sebagai rakan.' : 'GRS membentuk kerajaan negeri tanpa BN (BN menang kurang daripada 3 kerusi).') + '</p>'; }   // v13.9
    if (a.sarawakPRN) { var sx = a.sarawakPRN, pSx = W.MyPolitikSave && W.MyPolitikSave.loadPlayer(), gSx = pSx && pSx.parti === 'PAS' ? 'PN' : 'PH'; h += '<div class="kv"><span>DUN Sarawak (82 kerusi, anggaran)</span><b>' + (typeof sx.SENDIRI === 'number' ? '<span data-i18n-skip data-jenama-skip>' + esc(pSx.partiSendiri.sk) + ' ' + sx.SENDIRI + '</span> · ' : '') + 'GPS ' + sx.GPS + ' · ' + gSx + ' ' + sx.PH + ' · PSB ' + sx.PSB + (sx.lain ? ' · Lain ' + sx.lain : '') + '</b></div><p class="note" style="font-size:.78rem">GPS membentuk kerajaan negeri Sarawak. ADUN ' + gSx + ' berada di blok pembangkang negeri' + (gSx === 'PH' ? '; Ahli Parlimen PH kekal ikut kerajaan Persekutuan' : '') + '.</p>'; }   // v14.38
    if (menang) {
      h += '<h3 style="margin:12px 0 4px">Ganjaran</h3><div class="kv"><span>Pengaruh (IP)</span><b class="pru-ok">+' + kp.bonusIp + '</b></div><div class="kv"><span>Reputasi</span><b class="pru-ok">+3</b></div>';
      h += '<p style="font-size:.85rem;margin-top:8px">' + (kp.kerajaan ? '🏛️ Parti anda membentuk kerajaan. <b>Lobi Portfolio</b> (' + (a.candidateType === 'DUN' ? (SW(S.loadPlayer().parti) ? 'Menteri Negeri Sarawak' : 'EXCO Negeri') : 'Timbalan Menteri / Menteri') + ') kini dibuka.' : 'Parti anda tidak membentuk kerajaan. Jawatan kerajaan tidak dibuka penggal ini.') + '</p>';
    } else if (!kp.petisyen) {
      h += '<h3 style="margin:12px 0 4px">Kesan</h3><div class="kv"><span>Pengaruh (IP)</span><b class="pru-ng">−100</b></div><p style="font-size:.85rem;margin-top:8px">Anda kekal dengan jawatan dalam parti. Boleh bertanding semula pada pilihan raya akan datang.</p>';
    }
    if (kp.siasatMsg) { h += '<p class="' + (kp.petisyen ? 'pru-ng' : '') + '" style="font-size:.85rem;margin-top:8px">' + esc(kp.siasatMsg) + '</p>'; }
    if (kp.anakPRU && kp.anakPRU.length) { h += kp.anakPRU.map(function (m) { return '<p style="font-size:.85rem;margin-top:6px">' + esc(m) + '</p>'; }).join(''); }   // v14.77: kerusi anak
    if (kp.kedua) {                                                          // v7.55: kerusi kedua (kempen serentak)
      var k2 = kp.kedua, m2 = k2.menang && !k2.petisyen;
      h += '<hr><div class="pru-menang' + (m2 ? '' : ' pru-kalah') + '">' + (m2 ? '🎉 Menang kerusi kedua!' : 'Kalah kerusi kedua') + '</div><p style="text-align:center"><b>' + (m2 ? (k2.jenis === 'DUN' ? 'ADUN ' : 'Ahli Parlimen ') : 'Kerusi ') + esc(k2.kerusi || '') + '</b></p>' + pecahHtml(k2.pecah) +
        '<div class="kv"><span>Majoriti</span><b>' + (k2.menang ? fmt(k2.majoriti) + ' undi' : 'kalah ' + fmt(k2.majoriti) + ' undi') + '</b></div>' + (m2 ? '<div class="kv"><span>Pengaruh (IP)</span><b class="pru-ok">+' + k2.bonusIp + '</b></div>' : '<p style="font-size:.85rem">Kekalahan kerusi kedua dikira separuh kesan.</p>');
    }
    return h;
  }
  /* v7.22: keputusan nasional & rundingan kerajaan (Presiden parti) */
  /** v17.44: kerusi bebas dan pembangkang sama dengan kad Kerusi Parlimen. */
  function bebasNas(n) { var A = W.NusaPaparan, k = null; try { k = A && A.anggarKerusi ? A.anggarKerusi(S.loadPlayer(), { tahun: n.tahun, bulan: n.bulan }, {}) : null; } catch (e) { k = null; } return k ? { bebas: k.bebas, pembangkang: k.pembangkang, bil: k.bil, gs: k.gs } : { bebas: 0 }; }
  function htmlNasional(n) {
    var j = n.jumlah, pc = function (x) { return Math.max(0, x / j * 100).toFixed(1) + '%'; };
    var ket = n.status === 'MAJORITI' ? '<b>Majoriti mutlak.</b> <span>Parti anda membentuk kerajaan sendirian.</span>'
      : n.status === 'GABUNGAN' ? (n.gabungan ? '<b>Kerajaan gabungan.</b> <span>Rakan baharu: ' + esc(n.gabungan.join(', ')) + '.</span> ' : '<b>Tiada majoriti mutlak.</b> ') + '<span>Parti + rakan = ' + (n.parti + n.rakan) + ' kerusi (cukup ' + n.majoriti + ').</span> <span>Rundingan pembentukan kerajaan diperlukan.</span>'
      : '<b>Gabungan anda ' + (n.parti + n.rakan) + ' kerusi, kurang daripada ' + n.majoriti + '.</b> <span>' + (adaRundingan(n) ? 'Parlimen tergantung: anda boleh mengajak gabungan lain membentuk kerajaan.' : n.ahliGab || n.gs ? 'Gabungan anda menjadi pembangkang.' : 'Parti anda menjadi pembangkang.') + '</span>';
    return '<p style="font-size:.85rem">Anda Presiden parti. ' + j + ' kerusi Parlimen; majoriti mudah ' + n.majoriti + '.</p>' +
      '<div class="pru-nas"><div class="p" style="width:' + pc(n.parti) + '"><span>Parti</span> ' + n.parti + '</div>' + (n.rakan ? '<div class="r" style="width:' + pc(n.rakan) + '"><span>Rakan</span> ' + n.rakan + '</div>' : '') + '<div class="b" style="width:' + pc(n.pembangkang) + '"><span>Lawan</span> ' + n.pembangkang + '</div></div>' +
      '<div class="kv"><span>🔴 Parti anda</span><b>' + n.parti + ' kerusi</b></div><div class="kv"><span>🔵 Rakan gabungan</span><b>' + n.rakan + ' kerusi</b></div><div class="kv"><span>⚫ Pembangkang</span><b>' + n.pembangkang + ' kerusi</b></div>' +
      '<p style="font-size:.85rem;margin-top:8px">' + ket + '</p>' + (W.NusaRundinganPartiUI ? W.NusaRundinganPartiUI.butiran(S.loadPlayer(), Object.assign({}, n, bebasNas(n)), true) : '') +
      (n.partiKecil ? '<p style="font-size:.8rem;color:var(--text-muted)">Parti anda parti kecil dalam gabungan: jawatan Perdana Menteri dan Timbalan dipegang parti utama. Anda boleh melobi portfolio Menteri.</p>' : n.bolehPM || n.status === 'PEMBANGKANG' ? '' : '<p style="font-size:.8rem;color:var(--text-muted)">Anda bukan Ahli Parlimen yang menang, jadi tidak layak menjadi Perdana Menteri.</p>') +
      '<p style="font-size:.72rem;color:var(--text-muted)">Anggaran permainan, bukan data pilihan raya sebenar.</p>';
  }
  /* v13.33 (Fasa 3): Rundingan Gabungan selepas Parlimen tergantung (js/rundingan.js). */
  function RGm() { return W.MyPolitikRundingan; }
  function adaRundingan(n) { var R = RGm(); return !!(n && n.status === 'PEMBANGKANG' && R && R.calon(S.loadPlayer()).length); }
  /** v16.27: istiadat angkat sumpah 3D (js/sumpah-3d.js), sekali setiap pilihan raya. */
  async function sumpah() { if (W.NusaSumpah3D) { try { await W.NusaSumpah3D.semak(); } catch (e) { /* paparan sahaja */ } } }
  /** v16.28: DUN tergantung: Pengerusi Badan Perhubungan Negeri berunding 3 hari (js/meja.js). Pulangan: true jika lobi kerajaan negeri dibuka. */
  async function negeriTergantung() { if (!W.NusaMejaUI || !W.NusaMejaUI.negeri) { return false; } var r = await W.NusaMejaUI.negeri(); segarkan(); return !!(r && r.buka); }
  async function nasional() {
    var p = S.loadPlayer(), n = PRU.nasionalTertunggak(p);
    if (!n) { return; }
    var tgS = W.MyPolitikGabunganSendiri && W.MyPolitikGabunganSendiri.penentu(p);   // v16.14: gabungan sendiri menentukan kerajaan
    if (tgS && W.NusaGabunganSendiriUI) { await W.NusaGabunganSendiriUI.penentu(); p = S.loadPlayer(); n = PRU.nasionalTertunggak(p) || n; }
    var boleRG = adaRundingan(n);
    await modal({ tajuk: '🗳️ Keputusan Nasional', isi: htmlNasional(n), butang: [{ label: n.status === 'PEMBANGKANG' ? (boleRG ? 'Runding Gabungan' : 'Teruskan') : n.status === 'MAJORITI' && n.bolehPM ? 'Teruskan' : 'Runding Pembentukan Kerajaan', nilai: true, kelas: 'btn--gold' }] });
    var pil;
    if (n.status === 'PEMBANGKANG' && boleRG) {
      var hg = W.NusaMejaUI ? await W.NusaMejaUI.buka('presiden') : null;             // v16.26: meja rundingan 5 hari (js/meja.js, js/meja-ui.js)
      if (hg && hg.ok) { await modal({ tajuk: hg.berjaya ? '🤝 Kerajaan Gabungan' : hg.guna ? '❌ Rundingan Gagal' : '🪧 Pembangkang', isi: '<p>' + (hg.ayat || [hg.mesej]).map(function (s) { return '<span>' + esc(s) + '</span>'; }).join(' ') + '</p>', butang: [{ label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }); }
      p = S.loadPlayer(); n = PRU.nasionalTertunggak(p) || n;
    }
    var mbP = PRU.mbPresiden ? PRU.mbPresiden(S.loadPlayer()) : null;   // v14.85: Presiden juga ADUN di negeri yang dimenangi
    var opsiMB = function (majoriti) { return mbP ? opsi('MB', '🏛️ ' + (majoriti ? 'Kekal di negeri: ' : 'Tuntut ') + esc(mbP.label) + ' ' + esc(mbP.negeri), majoriti ? 'Timbalan Presiden (NPC) menjadi Perdana Menteri. Anda pasti dicalonkan ' + esc(mbP.label) + (mbP.sendiri ? ' (majoriti sendiri di DUN).' : mbP.peluang == null ? '; perlu persetujuan rakan gabungan jika tiada majoriti sendiri di DUN.' : '; persetujuan rakan gabungan ± ' + mbP.peluang + '%.')
      : 'Anda ADUN ' + esc(mbP.kerusi) + ' dan Presiden: anda mencalonkan diri sendiri. ' + (mbP.sendiri ? 'Majoriti sendiri di DUN.' : mbP.peluang == null ? 'Perlu persetujuan rakan gabungan jika tiada majoriti sendiri di DUN.' : 'Peluang rakan gabungan ± ' + mbP.peluang + '%.') + ' Anda kekal Ahli Parlimen (penyokong kerajaan), tanpa jawatan kabinet.', true) : ''; };
    function opsiCalon() {   // v17.44
      var RP = W.MyPolitikRundinganParti, c = RP ? RP.calonPM(S.loadPlayer()) : null, t = c && c.timbalan; if (!c) { return ''; }
      return (t ? opsi('PM_TIMBALAN', '👤 <span>Namakan Timbalan Presiden</span>', '<span data-i18n-skip>' + esc(t.nama) + '</span>' + (t.setia ? ' · <span>Setia ' + t.setia + '</span>' : '') + ' · <span>Perwakilan +' + RP.CONFIG.PM_TIMBALAN.perwakilan + '. Anda melobi portfolio.</span>', true) : '') +
        (c.rakan ? opsi('PM_RAKAN', '🤝 <span>Namakan calon rakan</span>', 'Hubungan gabungan +' + RP.CONFIG.PM_RAKAN.hubungan + '. Anda melobi portfolio.', true) : '');
    }
    if (n.status === 'PEMBANGKANG') { pil = 'PEMBANGKANG'; }
    else if (n.status === 'MAJORITI' && n.bolehPM && mbP) {
      pil = await modal({ tajuk: '👑 Majoriti Mudah', isi: '<p style="font-size:.85rem">Parti anda menang ' + n.parti + ' kerusi Parlimen.</p><ul class="acara__pil">' + opsi('PM', '👑 Angkat sumpah Perdana Menteri', 'Pasti (majoriti sendiri).', true) + opsiCalon() + opsiMB(true) + '</ul>', butang: [] });
      if (!pil) { pil = 'PM'; }
    }
    else if (n.status === 'MAJORITI' && n.bolehPM) {   // v17.44 (baris 335, 343): Presiden memilih calon Perdana Menteri
      pil = opsiCalon() ? await modal({ tajuk: '👑 Siapa Jadi Perdana Menteri?', isi: '<p style="font-size:.85rem">Parti anda yang terbesar. Anda menamakan calon Perdana Menteri.</p><ul class="acara__pil">' + opsi('PM', '👑 Anda sendiri', 'Pasti (majoriti sendiri).', true) + opsiCalon() + '</ul>', butang: [] }) : 'PM'; if (!pil) { pil = 'PM'; }
    }
    else {
      pil = await modal({
        tajuk: n.bolehPM ? '👑 Siapa Jadi Perdana Menteri?' : '🏛️ Pembentukan Kerajaan',
        isi: '<p style="font-size:.85rem">Parti ' + n.parti + ' daripada ' + (n.parti + n.rakan) + ' kerusi gabungan. Hubungan gabungan ' + n.hubungan + '/100.</p><ul class="acara__pil">' +
          (n.bolehPM ? opsi('PM', '👑 Tuntut jawatan Perdana Menteri', n.perjanjian && n.peluangPM >= 100 ? 'Pasti: dipersetujui dalam perjanjian gabungan.' : (n.penyandang ? 'PM penyandang. ' : '') + 'Peluang berjaya ± ' + n.peluangPM + '%. Gagal: hubungan gabungan ' + PRU.CONFIG.NASIONAL.GAGAL_PM_HUBUNGAN + ' dan anda menerima Timbalan PM.', true) : '') +
          ((n.bolehPM || n.rakanPM) && !(n.perjanjian && n.perjanjian.tpm) ? opsi('TPM', '🤝 Terima Timbalan Perdana Menteri', 'Selamat. Rakan gabungan memegang jawatan Perdana Menteri.', true) : '') +
          opsiCalon() + opsiMB(false) + opsi('KABINET', '🗂️ Pilih portfolio kabinet', 'Lobi Menteri seperti biasa (guna IP dan Dana).', true) +
          (n.ahliGab ? '' : opsi('PEMBANGKANG', '🪧 Jadi pembangkang', 'Tolak gabungan. Kerajaan dibentuk tanpa anda.', true)) + '</ul>',
        butang: []
      });
      if (!pil) { pil = n.ahliGab ? 'KABINET' : 'PEMBANGKANG'; }
    }
    var r = PRU.rundingKerajaan(pil);
    if (!r.ok) { toast(r.ralat, 'ralat'); segarkan(); return; }
    segarkan();
    await modal({ tajuk: r.hasil === 'PM' ? '👑 Perdana Menteri Malaysia' : r.hasil === 'TPM' ? '🤝 Timbalan Perdana Menteri' : r.hasil === 'KABINET' ? '🗂️ Kabinet' : r.hasil === 'MB' ? '🏛️ ' + (mbP ? mbP.label : 'Menteri Besar') : '🪧 Pembangkang', isi: '<p>' + esc(r.mesej) + '</p>' + (r.hasil === 'PM' || r.hasil === 'TPM' ? '<p style="font-size:.85rem">Elaun bulanan, isu kementerian dan risiko rombakan berjalan seperti jawatan kabinet lain.</p>' : '') });
    if (await negeriTergantung()) { r.bukaLobi = true; }                          // v16.28
    if (r.bukaLobi) { var mbN = KB && KB.maklumatMB ? KB.maklumatMB(S.loadPlayer()) : null; if (mbN && mbN.boleh) { await menteriBesar(); } else { await lobi(); } }   // v13.21: MB dahulu jika layak (pilihan Lobi portfolio biasa kekal)
    segarkan();
    await sumpah();                                                             // v16.27
  }
  async function keputusan() {
    var p = S.loadPlayer(), a = PRU.getPRU(p).aktif;
    if (!a || a.fasa !== 'keputusan' || !a.keputusan) { return; }
    var kpu = a.keputusan, U0 = V78.UCAPAN;
    var u3 = W.NusaUndi3D && W.NusaUndi3D.layak(p) ? [{ label: '📺 Tonton malam undi (3D)', nilai: 'undi3d' }] : [];   // v16.02
    var uc = await modal({ tajuk: 'Keputusan Pengundian', isi: htmlKeputusan(kpu, a), butang: kpu.ucapan ? [{ label: 'Teruskan', nilai: true, kelas: 'btn--gold' }].concat(u3) :
      [{ label: (kpu.menang ? '🤝 Ucapan kemenangan beradab' : '🤝 Terima keputusan') + ' (Reputasi +' + U0.terima + ')', nilai: 'terima', kelas: 'btn--gold' }].concat(!kpu.menang && !kpu.tanpaBertanding ? [{ label: '⚖️ Failkan petisyen (RM ' + fmt(U0.petisyen.myr) + ')', nilai: 'petisyen' }] : []).concat([{ label: 'Teruskan', nilai: true }]).concat(u3) });
    if (uc === 'undi3d') { await W.NusaUndi3D.semula(); return keputusan(); }
    if (uc === 'terima' || uc === 'petisyen') { var ru = PRU.ucapan(uc); toast(ru.ok ? ru.mesej : ru.ralat, ru.ok ? 'ok' : 'ralat'); }   // v14.78
    var buka = a.keputusan.kabinetBuka;
    PRU.tutupKeputusan(); segarkan();
    if (PRU.nasionalTertunggak(S.loadPlayer())) { await nasional(); }
    else { var hw = W.NusaMejaUI ? await W.NusaMejaUI.wakil() : null; if (hw && hw.buka) { buka = true; } if (await negeriTergantung()) { buka = true; } }   // v16.26: wakil runding (Timbalan / Naib Presiden)
    if (PRU.nasionalTertunggak(S.loadPlayer())) { segarkan(); }
    else if (buka && W.MyPolitikLaluanUI && await W.MyPolitikLaluanUI.kompromi()) { segarkan(); }   // v14.84: calon kompromi PM (Presiden bukan Ahli Parlimen)
    else if (buka) { var mbk = KB && KB.maklumatMB ? KB.maklumatMB(S.loadPlayer()) : null; if (mbk && mbk.boleh) { await menteriBesar(); } else { await lobi(); } }
    await sumpah();                                                             // v16.27
  }
  async function selesai() {
    var ckm = PRU.keadaanKempen(S.loadPlayer()), mg = ckm && ckm.v78 ? ckm.v78.mengundi : null;   // v14.78: arahan hari mengundi sebelum keputusan
    if (mg && !mg.tanpaBertanding && !mg.arahan) {
      var ar = await modal({ tajuk: '🗳️ Hari Mengundi', isi: kadMengundi(mg, true) + '<p class="note">Arahan jentera hari mengundi (pilih satu):</p><ul class="acara__pil">' +
        opsi('gerak', '🚐 Gerak keluar mengundi', '<span>RM ' + fmt(mg.kos.gerak) + '</span> · <span>keluar mengundi +' + V78.MENGUNDI.gerak.turnout + '%, penyokong anda turun</span>', ckm.aktif.campaignFunds >= mg.kos.gerak) +
        opsi('paca', '🧾 PACA penuh', '<span>RM ' + fmt(mg.kos.paca) + '</span> · <span>elak undi rosak dan pertikaian; perlu untuk kiraan semula</span>', ckm.aktif.campaignFunds >= mg.kos.paca) +
        opsi('biasa', '☕ Biar semula jadi', '<span>Tiada kos</span>' + (mg.paca ? '' : ' · <span>jentera rendah: PACA tidak mencukupi</span>'), true) + '</ul>', butang: [] });
      if (!ar) { segarkan(); return; }
      var ra = PRU.arahanMengundi(ar); if (!ra.ok) { toast(ra.ralat, 'ralat'); segarkan(); return; }
    }
    W.document.body.classList.add('d3-sidang');                                  // v16.02: notis MENANG / KALAH disorok sehingga malam pengiraan undi selesai
    try {
      var r = PRU.selesaikan();
      if (!r.ok) { toast(r.ralat, 'ralat'); segarkan(); return; }
      segarkan(); if (W.NusaUndi3D) { await W.NusaUndi3D.tanya(); }
      var kS = PRU.getPRU(S.loadPlayer()).aktif; if (W.NusaSiaran && kS && kS.keputusan) { await W.NusaSiaran.detik({ menang: kS.keputusan.menang, beza: kS.keputusan.majoritiPct, tempat: kS.kerusi ? kS.kerusi.nama : '' }); }   // v17.51
    } finally { W.document.body.classList.remove('d3-sidang'); }
    await keputusan();
  }

  async function tindak(id) {
    if (sibuk) { return; }
    var r = null, C3 = id === 'ceramah' ? W.NusaCeramah3D : null;                     // v16.04: Ceramah Perdana 3D (pilihan)
    if (C3 && C3.guna()) {
      sibuk = true; try { r = await C3.main(function (s) { return PRU.tindakanKempen(id, s === null ? null : { sambutan: s }); }); } finally { sibuk = false; }
      if (!r) { segarkan(); return; }                                                 // ditutup sebelum naik ke pentas: tiada kos
    } else { r = PRU.tindakanKempen(id); }
    if (!r.ok) { toast(r.ralat, 'ralat'); segarkan(); return; }
    toast(r.mesej + (r.risiko ? (r.risiko === 'sprm' ? ' ⚠️ Pihak berkuasa mula memerhati.' : ' ⚠️ Dakwaan fitnah dibuat.') : ''), r.risiko ? 'ralat' : 'ok');
    if (r.amaran) { toast('📊 ' + r.amaran, 'ralat'); }
    if (r.tular && r.tular.mesej) { toast(r.tular.mesej, 'ralat'); }                // v12.9: krisis tular semasa kempen                     // v12.7: amaran kerusi Marginal
    segarkan();
    sibuk = true;
    try { if (r.kejutan) { await kejutan(); } else if (r.tamat) { await selesai(); } } finally { sibuk = false; segarkan(); }
  }

  /* ---- Kabinet ---- */
  /** v8.16: jika Dana tidak cukup untuk portfolio termurah yang IP anda layak, nyatakan kekurangan dan cadangkan tangguh. */
  function amaranDanaLobi(p, k) {
    var layak = (k.portfolio || []).filter(function (x) { return (Number(p.ip) || 0) >= x.ip; });
    if (!layak.length || layak.some(function (x) { return (Number(p.myr) || 0) >= x.myr; })) { return ''; }
    var min = layak.reduce(function (a, x) { return x.myr < a ? x.myr : a; }, layak[0].myr), kurang = min - (Number(p.myr) || 0);
    return '<div class="banner banner--gold"><strong>Dana tidak mencukupi</strong>Portfolio termurah yang anda layak perlukan RM ' + fmt(min) + ' (kurang RM ' + fmt(kurang) + '). Pilih Tangguh dan kembali bila Dana cukup.</div>';
  }
  /** v14.37 (maklum balas baris 60): semua portfolio dipaparkan; cip tapis Boleh dilobi / Menteri / Timbalan / Semua (lalai: Boleh dilobi). */
  function tapisLobi(L) {
    if (!L || L.length <= 8) { return ''; }
    var n = function (f) { return L.filter(f).length; };
    var C = [['boleh', 'Boleh dilobi', n(function (x) { return x.boleh; })], ['MENTERI_PENUH', 'Menteri', n(function (x) { return x.tahap === 'MENTERI_PENUH'; })], ['TIMBALAN_MENTERI', 'Timbalan', n(function (x) { return x.tahap === 'TIMBALAN_MENTERI'; })], ['semua', 'Semua', L.length]];
    return '<div class="lb-tapis" role="group" aria-label="Tapis portfolio">' + C.map(function (c, i) { return '<button type="button" class="tn-seg__b' + (i === 0 ? ' is-on' : '') + '" data-lt="' + c[0] + '"><span>' + c[1] + '</span> (' + c[2] + ')</button>'; }).join('') + '</div>';
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-lt]') : null; if (!b) { return; }
    var f = b.getAttribute('data-lt');
    Array.prototype.forEach.call(W.document.querySelectorAll('[data-lt]'), function (x) { x.classList.toggle('is-on', x === b); });
    Array.prototype.forEach.call(W.document.querySelectorAll('[data-lt-t]'), function (li) { li.hidden = !(f === 'semua' || (f === 'boleh' ? li.getAttribute('data-lt-b') === '1' : li.getAttribute('data-lt-t') === f)); });
  });
  async function lobi() {
    if (!KB) { return; }
    var guard = 0;
    while (guard++ < 5) {
      var p = S.loadPlayer(), k = KB.ringkasan(p);
      if (!k.lobi) { break; }
      var id = await modal({
        tajuk: '🏛️ Lobi Portfolio Kerajaan',
        isi: '<p>Parti membentuk kerajaan. Guna <b>IP</b> dan <b>Dana</b> untuk melobi satu portfolio. Lobi gagal = separuh kos hilang. Percubaan tinggal: <b>' + k.lobi.baki + '</b>.</p><p style="font-size:.85rem">IP: <b>' + fmt(p.ip) + '</b> · Dana: <b>RM ' + fmt(p.myr) + '</b></p>' + amaranDanaLobi(p, k) + tapisLobi(k.portfolio) + '<ul class="acara__pil">' +
          (k.tpm && k.tpm.layak ? opsi('TPM', '🤝 Lobi Timbalan Perdana Menteri', 'Timbalan Presiden · kos ' + (k.tpm.ap ? k.tpm.ap + ' AP + ' : '') + 'RM ' + fmt(k.tpm.myr) + ' + ' + k.tpm.ip + ' IP · peluang ± ' + k.tpm.peluang + '% (' + (k.tpm.pmSendiri ? 'PM dari parti anda' : 'PM dari rakan gabungan') + ') · elaun +RM ' + fmt(W.MyPolitikKabinet.gajiJawatan(p, 'TIMBALAN_PM').kasar) + ' &amp; +25 IP/bulan' + (k.tpm.boleh ? '' : '<br>' + esc(k.tpm.sebab)), k.tpm.boleh) : '') +   // v13.40
          (k.portfolio.length ? '' : '<li class="muted" style="list-style:none">Tiada portfolio dibuka pada IP anda sekarang (minimum 250 IP).</li>') + k.portfolio.map(function (x) { return opsi(x.id, (x.ikon ? x.ikon + ' ' : '') + esc(x.nama) + (x.kurangIP ? ' 🔒' : ''), (x.kurangIP ? '<span class="exco-ip"><i style="width:' + Math.round(100 * (1 - x.kurangIP / x.ip)) + '%"></i></span>Kurang ' + x.kurangIP + ' IP · ' : '') + esc(x.tahapNama) + ' · kos IP ' + x.ip + ' + RM ' + fmt(x.myr) + ' · peluang ± ' + x.peluang + '% · elaun +RM ' + fmt(x.elaun.myr) + ' &amp; +' + x.elaun.ip + ' IP/bulan' + (x.boleh ? '' : '<br>' + esc(x.sebab)), x.boleh).replace('<li>', '<li data-lt-t="' + x.tahap + '" data-lt-b="' + (x.boleh ? 1 : 0) + '"' + (k.portfolio.length > 8 && !x.boleh ? ' hidden' : '') + '>'); }).join('') +
          opsi('TANGGUH', 'Tangguh', 'Lobi kekal terbuka sehingga pilihan raya akan datang. Buka semula dari tab Pemilihan bila sedia.', true) + '</ul>',
        butang: []
      });
      if (!id) { break; }
      if (id === 'LEPAS') { KB.lepaskanLobi(); break; }
      if (id === 'TANGGUH') { toast('Lobi ditangguh. Anda boleh membukanya semula dari tab Pemilihan.', 'ok'); break; }   // v8.16: kekal terbuka
      var r = id === 'TPM' ? KB.lobiTPM() : KB.lobiPortfolio(id);
      if (!r.ok) { toast(r.ralat, 'ralat'); continue; }
      segarkan();
      await modal({ tajuk: r.dilantik ? '🏛️ Dilantik!' : 'Lobi Gagal', isi: '<p>' + esc(r.mesej) + '</p>' });
      if (r.dilantik) { break; }
      if (r.tutup) { if (r.mbTertunda) { await menteriBesar(); } break; }   // v13.40: MB masih boleh dituntut sekali
    }
    segarkan();
    await sumpah();                                                             // v16.27
  }
  /** v7.63: Menteri Besar / Ketua Menteri (majoriti sendiri = terus; gabungan = rundingan). */
  async function menteriBesar() {
    if (!KB || !KB.maklumatMB) { return; }
    var p = S.loadPlayer(), m = KB.maklumatMB(p);
    if (!m.boleh) { toast(m.sebab || 'Tidak tersedia.', 'ralat'); return; }
    var isi = m.sendiri
      ? '<p>Parti anda menang <b>' + m.parti + '</b> daripada ' + m.jumlah + ' kerusi DUN (majoriti ' + m.ambang + '). Anda boleh mengangkat sumpah sebagai <b>' + esc(m.label) + '</b>.</p>'
      : !m.jumlah ? '<p>Rakan gabungan turut menuntut jawatan itu. Peluang menuntut ' + esc(m.label) + ': ± <b>' + m.peluang + '%</b>.</p><p style="font-size:.82rem">Gagal: hubungan gabungan -10 dan anda ditawarkan ' + (SW(p.parti) ? 'Timbalan Premier' : 'EXCO Kanan') + '.</p>'
      : '<p>Parti anda <b>' + m.parti + '</b> kerusi + rakan gabungan <b>' + m.rakan + '</b> = <b>' + m.gabungan + '</b> daripada ' + m.jumlah + ' (majoriti ' + m.ambang + '). Bahagian kerusi parti dalam gabungan: <b>' + m.kongsi + '%</b>. ' + (m.janji ? '<span>Jawatan ini sudah dipersetujui dalam perjanjian gabungan.</span></p>' : 'Peluang menuntut ' + esc(m.label) + ': ± <b>' + m.peluang + '%</b>.</p><p style="font-size:.82rem">Gagal: hubungan gabungan -10 dan anda ditawarkan EXCO Kanan.</p>');
    var LUI = W.MyPolitikLaluanUI, cm = m.calon; if (LUI && cm) { isi += LUI.htmlCalonMB(cm); }   // v14.84: calon pilihan Presiden
    var kL = KB.ringkasan(p), laluan = !!(kL.lobi && kL.lobi.sumber === 'PARLIMEN');   // v13.40: Pilih Laluan Kerajaan (MP + ADUN + Pengerusi Badan Perhubungan)
    var id = await modal({ tajuk: laluan ? '🏛️ Pilih Laluan Kerajaan' : '👔 ' + esc(m.label) + ' ' + esc(m.negeri),
      isi: (laluan ? '<p>Anda menang kerusi Parlimen dan DUN. Pilih satu laluan: <b>' + esc(m.label) + ' ' + esc(m.negeri) + '</b> atau <b>Menteri / Timbalan Menteri Persekutuan</b>. Hanya satu jawatan kerajaan pada satu masa.</p>' : '') + isi + '<ul class="acara__pil">' +
        opsi('TUNTUT', m.sendiri && (!cm || cm.pasti) ? '👔 Angkat sumpah ' + esc(m.label) : '👔 Tuntut ' + esc(m.label), 'Tanpa AP · gaji RM ' + fmt(W.MyPolitikKabinet.gajiJawatan(p, 'MENTERI_BESAR').kasar) + ' &amp; +18 IP sebulan · Stress lebih berat', true) +
        (cm && !cm.pasti ? opsi('LOBIP', '🙏 Lobi Presiden parti', cm.lobi.ap + ' AP · ' + cm.lobi.ip + ' IP · skor calon +' + cm.lobi.skor + (cm.lobi.sebab ? ' · ' + esc(cm.lobi.sebab) : ''), cm.lobi.boleh) : '') +
        (m.sendiri ? '' : opsi('KANAN', SW(p.parti) ? '🤝 Terima Timbalan Premier' : '🤝 Terima EXCO Kanan', SW(p.parti) ? 'Selamat, tanpa menuntut. Elaun Menteri Negeri.' : 'Selamat, tanpa menuntut. Elaun EXCO.', true)) +
        (laluan ? opsi('LAIN', '🏛️ Menteri / Timbalan Menteri Persekutuan', 'Lobi portfolio Parlimen ikut IP anda; kekal ADUN. Jika semua percubaan gagal, ' + esc(m.label) + ' masih boleh dituntut sekali.' + (kL.tpm && kL.tpm.layak ? ' Termasuk lobi Timbalan Perdana Menteri.' : ''), true)
          : kL.lobi ? opsi('LAIN', 'Lobi portfolio biasa', (SW(p.parti) ? 'Tidak menuntut jawatan tertinggi; pilih portfolio Menteri seperti biasa.' : 'Tidak menuntut jawatan tertinggi; pilih portfolio EXCO seperti biasa.'), true) : '') +
        (laluan ? opsi('TANGGUH', 'Tangguh', 'Lobi kekal terbuka sehingga pilihan raya akan datang. Buka semula dari tab Pemilihan bila sedia.', true) : '') + '</ul>', butang: [] });
    if (!id) { return; }
    if (id === 'LAIN') { await lobi(); return; }
    if (id === 'TANGGUH') { toast('Lobi ditangguh. Anda boleh membukanya semula dari tab Pemilihan.', 'ok'); return; }
    if (id === 'LOBIP') { var rl = W.MyPolitikLaluan.lobiPresidenMB(); toast(rl.ok ? rl.mesej : rl.ralat, rl.ok ? 'ok' : 'ralat'); segarkan(); await menteriBesar(); return; }   // v14.84
    var r = id === 'TUNTUT' ? KB.tuntutMB() : KB.terimaExcoKanan();
    if (!r.ok) { toast(r.ralat, 'ralat'); return; }
    segarkan();
    await modal({ tajuk: r.dilantik === false ? 'Tuntutan Ditolak' : '👔 Dilantik!', isi: '<p>' + esc(r.mesej) + '</p>' });
    await sumpah();                                                             // v16.27
  }
  async function acara() {
    if (!KB) { return; }
    var p = S.loadPlayer(), a = KB.acaraSemasa(p);
    if (!a) { return; }
    function teks(c) {
      function r(x) { var t = []; if (!x) { return ''; } if (x.rating) { t.push('Tadbir Urus ' + tanda(x.rating) + '%'); } if (x.tekanan) { t.push('Tekanan ' + tanda(x.tekanan)); } if (x.myr) { t.push('Dana ' + (x.myr > 0 ? '+' : '−') + 'RM ' + fmt(Math.abs(x.myr))); } if (x.ip) { t.push('IP ' + tanda(x.ip)); } if (x.stress) { t.push('Stress ' + tanda(x.stress)); } if (x.rep) { t.push('Reputasi ' + tanda(x.rep)); } if (x.pop) { t.push('Populariti ' + tanda(x.pop)); } if (x.rombak) { t.push('Risiko rombakan ' + tanda(x.rombak)); } return t.join(' · '); }
      return c.rawak ? 'Berjaya ' + Math.round(c.rawak.p * 100) + '%: ' + r(c.rawak.jaya) + ' · Gagal: ' + r(c.rawak.gagal) : r(c.kesan);
    }
    var id = await modal({
      tajuk: a.ikon + ' ' + a.tajuk,
      isi: '<p>' + esc(a.huraian) + '</p><p style="font-size:.82rem">Penarafan Tadbir Urus: <b>' + KB.getKabinet(p).governanceRating + '%</b></p>' + (a.pengganda && a.pengganda !== 1 ? '<p class="acara__skala"><span class="pn-chip">×' + a.pengganda + '</span> <span>Kos dan ganjaran Dana ikut peringkat jawatan anda.</span></p>' : '') + '<ul class="acara__pil">' + a.pilihan.map(function (c) { return opsi(c.id, esc(c.label), esc(teks(c)) + (c.boleh ? '' : '<br>' + esc(c.sebab)), c.boleh); }).join('') + '</ul>',
      butang: []
    });
    if (!id) { toast('Isu kementerian masih menunggu keputusan anda.'); return; }
    var r = KB.jawabAcara(id);
    if (!r.ok) { toast(r.ralat, 'ralat'); return; }
    toast(r.mesej + (r.rating ? ' Tadbir Urus ' + tanda(r.rating) + '%.' : ''), r.rating < 0 ? 'ralat' : 'ok'); segarkan();
  }

  /* ---- PRK (Pilihan Raya Kecil) ---- */
  function kadPRK(p) {
    if (!PK) { return ''; }
    var r = PK.ringkasan(p), a = r.aktif;
    if (!a) { return ''; }
    var kenal = (a.jenis === 'DUN' ? 'DUN ' : 'Parlimen ') + esc(a.nama);
    if (a.fasa === 'kempen') {
      var ck = PK.keadaanKempen(p), h = '<section class="card pru-kempen"><h2 class="card__title" style="margin:0 0 4px">⚡ Kempen Kilat PRK · ' + kenal + '</h2>';
      h += '<p class="note">Hari <b>' + ck.hariSemasa + '/7</b> · sentimen nasional <b>' + (ck.sentimen > 0 ? '+' : '') + ck.sentimen + '</b> · lawan: <span data-jenama-skip>' + esc(a.lawan) + '</span>' + (a.pertahan ? ' · kerusi dipertahankan' : ' · kerusi lawan') + '</p><div class="pru-hari" aria-hidden="true">';
      for (var i = 0; i < 7; i++) { h += '<i class="' + (i < ck.hariSemasa ? 'd' : i === ck.hariSemasa ? 'n' : '') + '"></i>'; }
      h += '</div>' + pecahHtml(ck.pecahan) + bar('Sokongan pengundi', a.voterSupport, a.voterSupport < 30) + bar('Dana kempen', Math.min(100, a.campaignFunds / 150), a.campaignFunds < 2500, 'RM ' + fmt(a.campaignFunds)) + bar('Tenaga jentera', a.jentera, a.jentera < 35) + bar('Stress', p.stress || 0, (p.stress || 0) >= 60);
      h += panelPRK81(p, a);   // v14.81
      if (ck.hariBaki <= 0) { var mgP = PK.infoMengundiPRK ? PK.infoMengundiPRK(a) : null; return h + kadMengundi(mgP, true) + '<button type="button" class="btn btn--primary btn--block" data-pru="prk-selesai">🗳️ ' + (mgP && mgP.tanpaBertanding ? 'Lihat Keputusan' : 'Hari Mengundi: Lihat Keputusan') + '</button></section>'; }
      h += '<div class="choice-list">' + ck.tindakan.map(function (t) {
        return '<button type="button" class="choice" data-pru="prk-tindak" data-id="' + esc(t.id) + '"' + (t.boleh ? '' : ' disabled') + '><span class="choice__title">' + t.ikon + ' ' + esc(t.nama) + (t.pengganda !== 1 ? ' <span class="badge ' + (t.pengganda > 1 ? 'badge--gold' : 'badge--red') + '">×' + t.pengganda + '</span>' : '') + '</span><span class="choice__fx">' +
          fx((t.dana ? '−RM ' + fmt(t.dana) + ' · ' : '') + (t.gain[1] ? 'Sokongan +' + t.gain[0] + '–' + t.gain[1] + '% · ' : '') + 'Stress ' + tanda(t.stress)) + '</span>' + (t.boleh ? '' : '<span class="choice__desc" style="color:var(--danger)">' + esc(t.sebab) + '</span>') + '</button>';
      }).join('') + '</div>';
      if (a.log && a.log.length) { h += '<ul class="pru-log">' + a.log.slice(0, 3).map(function (l) { return '<li><b>Hari ' + l.hari + ':</b> ' + esc(l.teks) + '</li>'; }).join('') + '</ul>'; }
      return h + '</section>';
    }
    if (a.fasa === 'keputusan') { return '<section class="card"><h2 class="card__title" style="margin:0 0 4px">⚡ Keputusan PRK ' + kenal + '</h2><button type="button" class="btn btn--primary btn--block" data-pru="prk-keputusan">Lihat Keputusan</button></section>'; }
    return '<section class="card"><h2 class="card__title" style="margin:0 0 4px">⚡ Pilihan Raya Kecil · ' + kenal + '</h2><p class="note">' + esc(r.sebab) + '. Bulan tidak boleh dimajukan sehingga PRK selesai.</p>' + (a.waris ? '<p class="note">🕊️ <span>Kerusi keluarga anda. Parti menanggung kekurangan dana kempen.</span> <span>Restu parti</span> <b data-i18n-skip>' + a.waris.restu + '%</b></p>' : '') + '<button type="button" class="btn btn--primary btn--block" data-pru="prk-buka">Teruskan</button>' + (a.fasa === 'calon' ? '<button type="button" class="btn btn--ghost btn--block" style="margin-top:8px" data-pru="prk-tarik">Tarik diri (tidak bertanding)</button>' : '') + '</section>';
  }
  /* v14.81: ciri v14.78 dalam kempen kilat PRK */
  function panelPRK81(p, a) {
    if (!PK || !PK.status81) { return ''; }
    var st = PK.status81(p, a), h = '';
    if (!st.penamaan) {
      var P0 = V78.PENAMAAN;
      h += '<div class="v78"><h3>📝 Hari Penamaan Calon</h3><p class="note" style="margin:0 0 6px"><span>Kertas penamaan dan deposit diserahkan.</span> <span>Tempoh bantahan 1 jam: pilih satu sebelum hari pertama kempen.</span></p><div class="v78-btn">' +
        b78p('penamaan:bantah', '⚖️ Bantah kertas lawan (' + P0.bantah.ap + ' AP)', null) + b78p('penamaan:arak', '🎺 Perarakan penyokong', null) + b78p('penamaan:sederhana', '🙏 Penamaan sederhana', null) + '</div></div>';
    }
    var mg = PK.infoMengundiPRK(a);
    h += '<div class="v78"><h3>🎯 Tindakan khas kempen</h3><div class="v78-btn">' + b78p('debat', '🎙️ Debat calon' + (a.debat ? ' ✓' : ''), st.debat) + b78p('tokoh', '⭐ Jemput tokoh' + (a.tokoh ? (a.tokoh.setuju ? ' ✓' : ' ✗') : ''), st.tokoh) + '</div>' +
      bar('Perbelanjaan kempen (had Akta Kesalahan Pilihan Raya 1954)', mg.belanja / mg.had * 100, mg.belanja > mg.had, 'RM ' + fmt(mg.belanja) + ' / ' + fmt(mg.had)) + '</div>';
    return h;
  }
  function b78p(act, label, sebab) { return '<button type="button" class="btn btn--sm btn--ghost" data-pru="prk78" data-act="' + act + '"' + (sebab ? ' disabled title="' + esc(sebab) + '"' : '') + '>' + label + '</button>'; }
  async function aksiPRK81(act) {
    if (sibuk || !PK) { return; }
    var r = null, x = act.split(':'), a = PK.getPRK(S.loadPlayer()).aktif;
    if (x[0] === 'penamaan') { r = PK.penamaanPRK(x[1]); }
    else if (x[0] === 'debat') {
      var D = V78.DEBAT.pilihan, prf = a ? a.constituencyType : '';
      var id = await modal({ tajuk: '🎙️ Debat calon', isi: '<p class="note">Kejayaan bergantung pada Reputasi, bonus debat (Pendidikan / Bahasa Inggeris) dan Stres.</p><ul class="acara__pil">' +
        (W.NusaMini3D && W.NusaMini3D.guna() ? opsi('studio', '📺 Pergi ke studio TV', '<span>Mini game 3D: tiga topik. Hasil ikut persembahan anda.</span>', true) : '') +
        ['fakta', 'serang', 'rakyat'].map(function (k) { var c = D[k], mm = c.profil && c.profil[prf]; return opsi(k, esc(c.nama), '<span>' + Math.round(c.p * 100) + '% asas</span> · <span>berjaya +' + c.jaya + '%</span> · <span>gagal ' + c.gagal + '%</span>' + (mm ? ' · <span>×' + mm + ' kawasan ini</span>' : ''), true); }).join('') +
        opsi('tolak', esc(D.tolak.nama), '<span>Sokongan ' + D.tolak.vs + '% ("lari debat")</span>', true) + '</ul>', butang: [] });
      if (!id) { return; } if (id === 'studio') { var tv = await W.NusaMini3D.debatTV(prf, 'prk'); if (!tv) { return; } r = PK.debatPRK(tv.k, { nilai: tv.nilai }); if (W.MyPolitikUndo) { W.MyPolitikUndo.rawak(); } } else { r = PK.debatPRK(id); }
    } else if (x[0] === 'tokoh') {
      var T = V78.TOKOH, pr = PRU.ringkasan ? S.loadPlayer() : null, hub = Number(PRU.getPRU(S.loadPlayer()).hubunganGabungan) || 0, pres = PRU.adalahPresiden ? PRU.adalahPresiden(S.loadPlayer()) : false;
      var id2 = await modal({ tajuk: '⭐ Jemput tokoh turun padang', isi: '<p class="note">Sekali sahaja. Peluang tokoh bersetuju lebih tinggi di kerusi Marginal dan jika Kesetiaan AJK tinggi. Semua tokoh ialah watak rekaan.</p><ul class="acara__pil">' +
        opsi('presiden', esc(T.presiden.nama), '<span>Sokongan +' + T.presiden.vs + '%</span> · <span>Kesetiaan AJK ' + T.presiden.ajk + ' (terhutang budi)</span>', !pres) +
        opsi('sayap', esc(T.sayap.nama), '<span>Sokongan +' + T.sayap.vs + '%</span> · <span>jentera +' + T.sayap.jentera + '%</span>', true) +
        opsi('gabungan', esc(T.gabungan.nama), '<span>Sokongan +' + T.gabungan.vs + '%</span> · <span>perlu hubungan gabungan ' + T.gabungan.hubungan + '+ (kini ' + hub + ')</span>', hub >= T.gabungan.hubungan) + '</ul>', butang: [] });
      if (!id2) { return; } r = PK.tokohPRK(id2);
    }
    if (!r) { return; }
    toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); segarkan(); if (r.ok && x[0] === 'penamaan' && W.NusaSiaran) { await W.NusaSiaran.penamaan(x[1], a ? a.nama : ''); }   // v17.51
  }
  async function alirPRK() {
    if (sibuk || !PK) { return; }
    sibuk = true;
    try {
      for (var g = 0; g < 8; g++) {
        var p = S.loadPlayer(), r = PK.ringkasan(p), a = r.aktif;
        if (!a || a.fasa === 'kempen' || a.fasa === 'keputusan') { break; }
        if (a.fasa === 'isytihar') {
          var kl = r.kelayakan, RDu = W.NusaRundingUI, rdP = RDu && !kl.bebas ? RDu.pilihan(p, 'prk', a.jenis, kl.sebab) : null, kxP = rdP && W.MyPolitikRunding ? W.MyPolitikRunding.konteks(p, a.jenis) : null;   // v15.22
          var j = await modal({
            tajuk: '⚡ Pilihan Raya Kecil',
            isi: '<p class="acara__ikon" aria-hidden="true">🗳️</p><p><b>' + esc(r.sebab) + '</b> (kerusi ' + (a.jenis === 'DUN' ? 'DUN ' : 'Parlimen ') + esc(a.nama) + '). Hari mengundi dalam <b>7 hari</b>.</p><p style="font-size:.85rem">Sentimen nasional: <b>' + (r.sentimen > 0 ? '+' : '') + r.sentimen + '</b> · ' + (a.pertahan && kxP && kxP.rakan ? 'Kerusi dipertahankan oleh gabungan anda (' + esc(kxP.gab) + '); calon daripada ' + esc(W.MyPolitikRunding.namaParti(kxP.rakan)) + '.' : a.pertahan ? 'Kerusi dipertahankan oleh parti anda (kalah = penalti lebih berat).' : 'Kerusi dimenangi pihak lawan sebelum ini (menang = bonus tambahan).') + '</p><ul class="acara__pil">' +
              (kl.bebas ? opsi('calon', '🧍 Bertanding sebagai calon Bebas', 'Tanpa jentera & tokoh parti · peruntukan minimum RM ' + fmt(kl.minPeruntukan), (Number(p.myr) || 0) >= kl.minPeruntukan) :   // v15.16
              opsi('calon', kl.presiden ? '✍️ Tandatangani watikah untuk diri sendiri' : 'Mohon dicalonkan', (kl.presiden ? '' : 'Syor IP ≥ ' + kl.ipMin + ' · ') + 'peruntukan minimum RM ' + fmt(kl.minPeruntukan) + '<br>' + (kl.presiden ? 'Anda Presiden: anda sendiri menandatangani watikah pencalonan.' : kl.boleh ? 'Peluang diluluskan ± ' + kl.peluang + '%' : esc(kl.sebab.join('; '))), kl.boleh && (Number(p.myr) || 0) >= kl.minPeruntukan)) +
              (rdP ? opsi('runding', rdP.tajuk, rdP.kecil, rdP.boleh) : '') +
              opsi('tidak', 'Tidak bertanding', 'Tiada risiko kehilangan IP.', true) + '</ul>', butang: [] });
          if (!j) { break; }
          if (j === 'runding') { await RDu.main('prk', a.jenis); segarkan(); continue; }   // v15.22: mini game rundingan kerusi
          if (j === 'tidak') { var t = PK.tidakBertanding(); toast(t.mesej || t.ralat, t.ok ? 'ok' : 'ralat'); segarkan(); break; }
          var m = PK.mohonCalon(); toast(m.mesej || m.ralat, m.diluluskan ? 'ok' : 'ralat'); segarkan();
          if (!m.ok || !m.diluluskan) { break; }
        } else if (a.fasa === 'calon') {
          var pil = r.peruntukan;
          var pr = modal({ tajuk: 'Peruntukan Kempen Kilat', isi: '<p>Kempen kilat <b>7 hari</b>: kos tinggi dan Stress naik pantas (+2 sehari selain kos tindakan). Dana anda: <b>RM ' + fmt(p.myr) + '</b>. Baki dipulangkan.</p><div class="pru-pilih" id="pru-dana">' +
            pil.pilihan.map(function (n, i) { return '<label><input type="radio" name="dana" value="' + n + '"' + tandaDana(pil, i) + '><span><b>RM ' + fmt(n) + '</b></span></label>'; }).join('') + '</div><p class="note" id="pru-ringkas-dana" aria-live="polite"></p>',
            butang: [{ label: 'Tunda', nilai: false }, { label: 'Mula Kempen 7 Hari', nilai: true, kelas: 'btn--gold', nonaktif: true }] });
          var kakiK = W.document.getElementById('modal-kaki'), mulaK = kakiK && kakiK.querySelector('button:last-child'), isiK = W.document.getElementById('modal-isi');
          if (isiK) { pasangRingkasDana(p, isiK, function () { if (mulaK) { var dk = isiK.querySelector('input[name=dana]:checked'); mulaK.disabled = !dk; mulaK.textContent = dk ? 'Mula Kempen 7 Hari' : 'Pilih peruntukan kempen'; } }); }
          var ya = await pr;
          if (!ya) { break; }
          var d = W.document.querySelector('#modal-isi input[name=dana]:checked');
          var dana = d ? Number(d.value) : pil.min;
          var kk = PK.byElectionCampaign(dana); if (!kk.ok) { toast(kk.ralat, 'ralat'); break; }
          segarkan(); toast('Kempen kilat 7 hari bermula!', 'ok');
        } else { break; }
      }
    } finally { sibuk = false; segarkan(); }
  }
  async function tindakPRK(id) {
    if (sibuk) { return; }
    var r = PK.tindakanKilat(id);
    if (!r.ok) { toast(r.ralat, 'ralat'); segarkan(); return; }
    toast(r.mesej, 'ok'); segarkan();
    if (r.tamat) { await selesaiPRK(); }
  }
  async function tarikDiriPRK() {                                  // v7.18
    var ya = await modal({ tajuk: 'Tarik Diri daripada PRK?', isi: '<p>Anda tidak akan bertanding dalam PRK ini. Bulan boleh dimajukan semula selepas itu.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Ya, Tarik Diri', nilai: true, kelas: 'btn--danger' }] });
    if (!ya) { return; }
    var t = PK.tidakBertanding(); toast(t.mesej || t.ralat, t.ok ? 'ok' : 'ralat'); segarkan();
  }
  async function selesaiPRK() {
    var aP = PK.getPRK(S.loadPlayer()).aktif, mg = aP && PK.infoMengundiPRK ? PK.infoMengundiPRK(aP) : null;   // v14.81: arahan hari mengundi
    if (mg && !mg.tanpaBertanding && !mg.arahan) {
      var ar = await modal({ tajuk: '🗳️ Hari Mengundi', isi: kadMengundi(mg, true) + '<p class="note">Arahan jentera hari mengundi (pilih satu):</p><ul class="acara__pil">' +
        opsi('gerak', '🚐 Gerak keluar mengundi', '<span>RM ' + fmt(mg.kos.gerak) + '</span> · <span>keluar mengundi +' + V78.MENGUNDI.gerak.turnout + '%, penyokong anda turun</span>', aP.campaignFunds >= mg.kos.gerak) +
        opsi('paca', '🧾 PACA penuh', '<span>RM ' + fmt(mg.kos.paca) + '</span> · <span>elak undi rosak dan pertikaian; perlu untuk kiraan semula</span>', aP.campaignFunds >= mg.kos.paca) +
        opsi('biasa', '☕ Biar semula jadi', '<span>Tiada kos</span>' + (mg.paca ? '' : ' · <span>jentera rendah: PACA tidak mencukupi</span>'), true) + '</ul>', butang: [] });
      if (!ar) { segarkan(); return; }
      var ra = PK.arahanMengundiPRK(ar); if (!ra.ok) { toast(ra.ralat, 'ralat'); segarkan(); return; }
    }
    var r = PK.selesaikan();
    if (!r.ok) { toast(r.ralat, 'ralat'); segarkan(); return; }
    segarkan(); var kS = PK.getPRK(S.loadPlayer()).aktif; if (W.NusaSiaran && kS && kS.keputusan) { await W.NusaSiaran.detik({ menang: kS.keputusan.menang, beza: kS.keputusan.anda - kS.keputusan.lawan, tempat: kS.nama }); }   // v17.51
    await keputusanPRK();
  }
  async function keputusanPRK() {
    var p = S.loadPlayer(), a = PK.getPRK(p).aktif;
    if (!a || a.fasa !== 'keputusan' || !a.keputusan) { return; }
    var k = a.keputusan, h = '<div class="pru-menang' + (k.menang ? '' : ' pru-kalah') + '">' + (k.menang ? '🎉 Anda Menang PRK!' : 'Anda Tewas PRK') + '</div>';
    h += '<p style="text-align:center"><b>' + (k.menang ? (a.jenis === 'DUN' ? 'ADUN ' : 'Ahli Parlimen ') : 'Kerusi ') + esc(a.nama) + '</b></p>';
    h += pecahHtml([{ nama: a.bebas ? 'Anda (Bebas)' : 'Anda (UMNO)', nilai: k.anda, ke: 'anda' }, { nama: k.lawanNama, nilai: k.lawan, ke: 'lawan' }]);   // v15.18
    h += info78(k);   // v14.81: kiraan langsung, keluar mengundi, kiraan semula, perbelanjaan
    h += '<div class="kv"><span>Majoriti</span><b>' + (k.tanpaBertanding ? 'tanpa bertanding' : (k.menang ? '' : 'kalah ') + fmt(k.majoriti) + ' undi') + '</b></div><div class="kv"><span>Ayunan sentimen nasional</span><b>' + (k.sentimen > 0 ? '+' : '') + k.sentimen + '%</b></div>';
    h += k.menang ? '<h3 style="margin:12px 0 4px">Ganjaran</h3><div class="kv"><span>Pengaruh (IP)</span><b class="pru-ok">+' + k.bonusIp + '</b></div><div class="kv"><span>Kestabilan</span><b class="pru-ok">' + esc(k.stabil) + '</b></div>'
      : '<h3 style="margin:12px 0 4px">Penalti</h3><div class="kv"><span>Pengaruh (IP)</span><b class="pru-ng">−' + k.penaltiIp + '</b></div><div class="kv"><span>Kestabilan</span><b class="pru-ng">' + esc(k.stabil) + '</b></div>';
    await modal({ tajuk: 'Keputusan PRK', isi: h, butang: [{ label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] });
    PK.tutupKeputusan(); segarkan();
  }

  async function salurCDF(jumlah) {
    var r = KB.salurCDF(jumlah);
    toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); segarkan();
  }
  async function majuJanji(id) {
    var r = PRU.majukanJanji(id);
    toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); segarkan();
  }

  async function selepasBulan(peristiwa) {
    var senarai = peristiwa || [];
    if (senarai.some(function (e) { return e.jenis === 'prk_isytihar'; })) { await alirPRK(); return; }
    if (senarai.some(function (e) { return e.jenis === 'pru_isytihar'; })) { await alir(); return; }
    if (senarai.some(function (e) { return e.jenis === 'kabinet_acara'; })) { await acara(); }
  }

  W.document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-pru]') : null;
    if (!t || t.disabled) { return; }
    var a = t.getAttribute('data-pru');
    if (a === 'buka') { alir(); } else if (a === 'tindak') { tindak(t.getAttribute('data-id')); } else if (a === 'jentera') { hantarJentera(t.getAttribute('data-i')); } else if (a === 'kejutan') { sibuk = true; kejutan().then(function () { sibuk = false; segarkan(); }, function () { sibuk = false; }); }
    else if (a === 'penyata') { var rp = PRU.serahPenyata(); toast(rp.ok ? rp.mesej : rp.ralat, rp.ok ? 'ok' : 'ralat'); segarkan(); }
    else if (a === 'v78') { aksi78(t.getAttribute('data-act')); }   // v14.78
    else if (a === 'prk78') { aksiPRK81(t.getAttribute('data-act')); }   // v14.81
    else if (a === 'selesai') { selesai(); } else if (a === 'nasional') { nasional(); } else if (a === 'keputusan') { keputusan(); } else if (a === 'lobi') { lobi(); } else if (a === 'mb') { menteriBesar(); } else if (a === 'acara') { acara(); } else if (a === 'tarik') { tarikDiriPRU(); } else if (a === 'prk-tarik') { tarikDiriPRK(); } else if (a === 'prk-buka') { alirPRK(); } else if (a === 'prk-tindak') { tindakPRK(t.getAttribute('data-id')); } else if (a === 'prk-selesai') { selesaiPRK(); } else if (a === 'prk-keputusan') { keputusanPRK(); } else if (a === 'cdf') { salurCDF(t.getAttribute('data-jumlah')); } else if (a === 'janji') { majuJanji(t.getAttribute('data-id')); }
    else if (a === 'exco-tab') { var tid = t.getAttribute('data-id'), kems = W.MyPolitikKementerian ? W.MyPolitikKementerian.senarai().map(function (mk) { return mk.def.kunci; }) : []; tabEXCO = ['pejabat', 'mof', 'kdn', 'mindef', 'kkdw', 'pm', 'tpm', 'kln'].concat(kems).indexOf(tid) >= 0 ? tid : 'ringkasan'; segarkan(); } else if (a === 'exco-tindak') { tindakEXCO(t.getAttribute('data-id')); }   // v13.69
  });

  W.NusaPRU_UI = {  nasional: nasional, musim: musim, kad: kad, bahagianTindakan: bahagianTindakan, kadProfil: kadProfil, lencana: lencana, selepasBulan: selepasBulan, alir: alir, kejutan: kejutan, keputusan: keputusan, lobi: lobi, menteriBesar: menteriBesar, acara: acara, selesai: selesai };
})(window);
/* js/mof-ui.js */
;/* ==========================================================================
   Nusa Politik — js/mof-ui.js   (v13.70)
   Tab "Pejabat MOF" dalam kad kerajaan (js/pru-ui.js) untuk Menteri Kewangan: petunjuk ekonomi,
   Bajet Tahunan Negara dan Cukai & Subsidi. Bergantung pada js/mof.js dan W.NusaUI.
   ========================================================================== */
(function (W) {
  'use strict';
  var MF = W.MyPolitikMOF;
  if (!MF) { return; }
  function esc(s) { return W.NusaUI ? W.NusaUI.esc(s) : String(s); }
  function toast(t, j) { if (W.NusaUI) { W.NusaUI.toast(t, j); } }
  function segarkan() { if (W.NusaUI) { W.NusaUI.render(); } }
  function bil(n) { return 'RM ' + Number(n).toLocaleString('ms-MY', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' bilion'; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }

  var CSS = '' +
    '.mof-stat{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px;margin:8px 0}.mof-stat div{border:1px solid var(--garis,var(--border));border-radius:8px;padding:6px 8px}' +
    '.mof-stat span{display:block;font-size:.74rem;opacity:.8}.mof-stat b{display:block;font-size:1.1rem}.mof-stat .ng{color:var(--red)}.mof-stat .ps{color:var(--green,#1f7a4d)}' +
    '.mof-h{font-size:.92rem;margin:12px 0 4px}.mof-bj{width:100%;border-collapse:collapse;font-size:.8rem}.mof-bj td,.mof-bj th{padding:4px 3px;border-bottom:1px solid var(--garis,var(--border));text-align:left;vertical-align:middle}' +
    '.mof-bj button{min-width:26px;padding:1px 6px;font-weight:800}.mof-hub{display:inline-block;width:46px;height:6px;background:var(--bg-elev-1);border-radius:6px;overflow:hidden;vertical-align:middle;margin-right:4px}.mof-hub i{display:block;height:100%;background:var(--green,#1f7a4d)}.mof-hub.marah i{background:var(--red)}' +
    '.mof-bj td:nth-child(3){white-space:nowrap}.mof-bj td:nth-child(3) button{min-width:24px;min-height:24px;padding:0 4px;line-height:1}.mof-seg button.on,.mof-seg button.on:disabled{opacity:1;background:var(--gold);color:var(--text,#111);box-shadow:inset 0 0 0 2px var(--text,#111)}' +
    '.mof-tuil{border:1px solid var(--garis,var(--border));border-radius:8px;padding:6px 8px;margin:6px 0}.mof-seg{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.mof-seg button.on{background:var(--gold);font-weight:800}';
  (function () { var s = W.document.createElement('style'); s.textContent = CSS; W.document.head.appendChild(s); })();

  function kad(p) {
    if (!MF.aktif(p)) { return ''; }
    var r = MF.ringkasan(p), a = r.aliran, h = '';
    h += '<div class="mof-stat"><div><span>Rizab Perbendaharaan</span><b' + (r.krisis ? ' class="ng"' : '') + '>' + bil(r.rizab) + '</b><span class="' + (r.aliranLalu < 0 ? 'ng' : 'ps') + '">' + (r.aliranLalu < 0 ? '▼ ' : '▲ ') + bil(Math.abs(r.aliranLalu)) + ' bulan lalu</span></div>' +
      '<div><span>Inflasi</span><b' + (r.inflasi > 4 ? ' class="ng"' : '') + '>' + r.inflasi + '%</b><span>sasaran dasar ' + r.sasaran.inflasi + '%</span></div>' +
      '<div><span>Kepuasan rakyat</span><b' + (r.kepuasan < 35 ? ' class="ng"' : '') + '>' + r.kepuasan + ' / 100</b><span>' + (r.kepuasanArah > 0 ? '▲ ' : r.kepuasanArah < 0 ? '▼ ' : '▬ ') + tanda(r.kepuasanArah) + ' · sasaran ' + r.sasaran.kepuasan + '</span></div></div>';
    h += '<p class="note">Aliran bulanan: hasil cukai ' + bil(a.hasil) + ' − belanja kementerian ' + bil(a.belanja) + ' − subsidi ' + bil(a.subsidi) + ' = <b>' + (a.bersih < 0 ? '−' : '+') + bil(Math.abs(a.bersih)) + '</b></p>';
    if (r.krisis) { h += '<div class="banner banner--warn" role="alert"><strong>Krisis fiskal</strong>Rizab di bawah RM 10 bilion. KPI portfolio jatuh setiap bulan sehingga rizab pulih.</div>'; }
    var b = r.bajet;
    h += '<h3 class="mof-h">📊 Bajet Tahunan Negara ' + b.tahun + '</h3>';
    h += '<p class="note">' + (b.sudah ? 'Bajet tahun ini sudah dimuktamadkan.' : b.buka ? 'Laras peruntukan (langkah 5%, had ±15%). Naikkan: rizab berkurang, hubungan menteri naik. Potong: rizab bertambah, menteri tidak puas hati.' : 'Bajet Tahunan dibuka bulan 9 dan 10.') + '</p>';
    h += '<table class="mof-bj"><thead><tr><th>Kementerian</th><th>Peruntukan</th><th>Ubah</th><th>Hubungan menteri</th></tr></thead><tbody>' + b.kementerian.map(function (k) {
      var x = b.buka && !b.sudah;
      return '<tr><td>' + esc(k.nama) + '</td><td>' + bil(k.langkah ? k.baru : k.bajet) + '</td><td>' + (x ? '<button type="button" class="btn btn--sm" data-mof="bajet" data-kod="' + k.kod + '" data-arah="-1" aria-label="Kurangkan">−</button> <b>' + (k.peratus ? tanda(k.peratus) + '%' : '0') + '</b> <button type="button" class="btn btn--sm" data-mof="bajet" data-kod="' + k.kod + '" data-arah="1" aria-label="Tambah">+</button>' : '—') +
        '</td><td><span class="mof-hub' + (k.marah ? ' marah' : '') + '"><i style="width:' + Math.round(k.hubungan) + '%"></i></span>' + Math.round(k.hubungan) + '</td></tr>';
    }).join('') + '</tbody></table>';
    h += '<p class="note">Jumlah: ' + bil(b.jumlahBaru) + (b.beza ? ' (' + (b.beza > 0 ? '+' : '−') + bil(Math.abs(b.beza)) + ' berbanding sekarang)' : '') + '</p>';
    if (b.buka && !b.sudah) { h += '<button type="button" class="btn btn--primary btn--sm" data-mof="muktamad">Muktamadkan Bajet ' + b.tahun + '</button>'; }
    h += '<h3 class="mof-h">⚖️ Cukai &amp; Subsidi</h3><p class="note">' + (r.dasarBoleh ? 'Satu perubahan dasar fiskal sebulan.' : 'Perubahan dasar bulan ini sudah dibuat.') + ' Cukai lebih tinggi menambah rizab tetapi menurunkan kepuasan rakyat; subsidi menjaga kepuasan tetapi menekan rizab.</p>';
    h += r.dasar.map(function (t) {
      return '<div class="mof-tuil"><b>' + t.ikon + ' ' + esc(t.nama) + '</b><div class="mof-seg">' + t.pilihan.map(function (x) {
        var on = x.id === t.semasa;
        return '<button type="button" class="btn btn--sm' + (on ? ' on' : '') + '" data-mof="dasar" data-tuil="' + t.kod + '" data-id="' + esc(x.id) + '"' + (on || !r.dasarBoleh ? ' disabled' : '') + (on ? ' aria-pressed="true"' : '') + '>' + esc(x.label) + '</button>';
      }).join('') + '</div></div>';
    }).join('');
    return h + '<p class="note" style="font-size:.76rem">Nilai kewangan ialah anggaran permainan, bukan data rasmi.</p>';
  }

  W.document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-mof]') : null;
    if (!t || t.disabled) { return; }
    var a = t.getAttribute('data-mof'), r = null;
    if (a === 'bajet') { r = MF.ubahBajet(t.getAttribute('data-kod'), Number(t.getAttribute('data-arah'))); if (!r.ok) { toast(r.ralat, 'ralat'); } segarkan(); return; }
    if (a === 'muktamad') { r = MF.muktamadBajet(); } else if (a === 'dasar') { r = MF.ubahDasar(t.getAttribute('data-tuil'), t.getAttribute('data-id')); }
    if (r) { toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); segarkan(); }
  });

  W.MyPolitikMOFUI = { kad: kad };
})(window);
/* js/kdn-ui.js */
;/* ==========================================================================
   Nusa Politik — js/kdn-ui.js   (v13.72)
   Tab "Pejabat KDN" dalam kad kerajaan (js/pru-ui.js) untuk Menteri Dalam Negeri: meter keselamatan,
   ancaman semasa dan Operasi Khas, peruntukan kecemasan, arahan agensi dan dasar kebebasan sivil.
   Bergantung pada js/kdn.js, W.NusaUI dan gaya .mof-* (js/mof-ui.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var KD = W.MyPolitikKDN;
  if (!KD) { return; }
  function esc(s) { return W.NusaUI ? W.NusaUI.esc(s) : String(s); }
  function toast(t, j) { if (W.NusaUI) { W.NusaUI.toast(t, j); } }
  function segarkan() { if (W.NusaUI) { W.NusaUI.render(); } }
  function jt(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY') + ' juta'; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  var LABEL = { tenteram: 'Ketenteraman', bebas: 'Kebebasan sivil', siap: 'Kesiapsiagaan', aktivis: 'Sokongan aktivis' };

  var CSS = '' +
    '.kdn-m{border:1px solid var(--garis,var(--border));border-radius:8px;padding:6px 8px}.kdn-m span{display:block;font-size:.74rem;opacity:.8}.kdn-m b{display:block;font-size:1.1rem}' +
    '.kdn-m s{display:block;height:6px;background:var(--bg-elev-1);border-radius:6px;overflow:hidden;margin-top:3px;text-decoration:none}.kdn-m s i{display:block;height:100%;background:var(--green,#1f7a4d)}.kdn-m.bahaya s i{background:var(--red)}.kdn-m.bahaya b{color:var(--red)}' +
    '.kdn-ag{display:flex;gap:6px;align-items:center;justify-content:space-between;border:1px solid var(--garis,var(--border));border-radius:8px;padding:6px 8px;margin:6px 0}.kdn-ag p{margin:2px 0 0;font-size:.78rem}' +
    '.kdn-ag small,.exco-tx small.k{display:inline-block;background:var(--bg-elev-1);border-radius:6px;padding:1px 6px;margin:2px 4px 0 0;font-size:.72rem}';
  (function () { var s = W.document.createElement('style'); s.textContent = CSS; W.document.head.appendChild(s); })();

  function meter(label, nilai, arah, bahaya, unit) {
    return '<div class="kdn-m' + (bahaya ? ' bahaya' : '') + '"><span>' + label + '</span><b>' + nilai + (unit || '') + '</b><s><i style="width:' + Math.round(nilai) + '%"></i></s><span>' + (arah > 0 ? '▲ ' : arah < 0 ? '▼ ' : '▬ ') + tanda(arah) + ' bulan lalu</span></div>';
  }
  function kesan(x) {
    var l = []; ['tenteram', 'siap', 'bebas', 'aktivis'].forEach(function (k) { if (x[k]) { l.push('<small>' + LABEL[k] + ' ' + tanda(x[k]) + '</small>'); } });
    return l.join('');
  }
  function kad(p) {
    if (!KD.aktif(p)) { return ''; }
    var r = KD.ringkasan(p), C = KD.CONFIG, h = '';
    h += '<div class="mof-stat">' + meter('Ketenteraman awam', r.tenteram, r.arah.tenteram, r.tenteram < C.TENTERAM_RENDAH, '%') + meter('Kebebasan sivil', r.bebas, r.arah.bebas, r.bebas < C.BEBAS_RENDAH) +
      meter('Kesiapsiagaan penguatkuasa', r.siap, r.arah.siap, r.siap < 35, '%') + meter('Sokongan aktivis & pembangkang', r.aktivis, r.arah.aktivis, r.aktivis < C.AKTIVIS_RENDAH) + '</div>';
    h += '<p class="note">💼 Peruntukan operasi KDN: <b>' + jt(r.dana) + '</b> · +' + jt(r.danaBulan) + ' sebulan · had ' + jt(r.danaHad) + '</p>';
    h += '<h3 class="mof-h">🚔 Operasi Khas Keselamatan</h3>';
    if (r.ancaman) {
      var a = r.ancaman;
      h += '<div class="banner banner--warn" role="alert"><strong>🚨 Ancaman semasa: ' + esc(a.nama) + '</strong>Ketenteraman awam ' + a.tenteram + ' sebulan sehingga ditangani · ' + a.bulan + ' bulan berlarutan</div>';
      h += '<div class="exco-tx"><b>' + a.opsIkon + ' ' + esc(a.ops) + '</b><p>Kos ' + jt(a.kos) + ' · peluang berjaya ' + a.peluang + '% (ikut kesiapsiagaan). Berjaya: ancaman tamat, ketenteraman +' + C.OPS_TENTERAM + ', IP +' + NusaIP(C.OPS_IP) + '. Gagal: separuh kesan, ancaman kekal.</p>' +
        '<button type="button" class="btn btn--sm btn--primary" data-kdn="ops"' + (a.boleh ? '' : ' disabled title="' + esc(a.sebab) + '"') + '>Lancar operasi</button></div>';
    } else {
      h += '<p class="note">Tiada ancaman semasa. Peluang ancaman baharu bulan depan lebih tinggi jika kesiapsiagaan rendah.</p>';
    }
    var k = r.kecemasan;
    h += '<div class="exco-tx"><b>🆘 Mohon peruntukan kecemasan daripada Perbendaharaan</b><p>+' + jt(k.dana) + ' ke peruntukan operasi. Rizab negara berkurang; risiko rombakan +' + k.rombak + '. Sekali setiap ' + k.selang + ' bulan.</p>' +
      '<button type="button" class="btn btn--sm" data-kdn="kecemasan"' + (k.boleh ? '' : ' disabled title="Peruntukan kecemasan hanya sekali setiap ' + k.selang + ' bulan."') + '>Mohon</button></div>';
    h += '<h3 class="mof-h">🏢 Arahan agensi</h3><p class="note">' + (r.agensiSudah ? 'Arahan agensi bulan ini sudah dikeluarkan.' : 'Satu arahan agensi sebulan. Kesiapsiagaan susut ' + C.SUSUT_SIAP + ' mata sebulan tanpa arahan PDRM atau kawalan sempadan.') + '</p>';
    h += r.agensi.map(function (x) {
      return '<div class="kdn-ag"><div><b>' + x.ikon + ' ' + esc(x.nama) + '</b><p>' + esc(x.huraian) + '</p><small>' + jt(x.kos) + '</small>' + kesan(x.kesan) + '</div>' +
        '<button type="button" class="btn btn--sm" data-kdn="agensi" data-id="' + x.id + '"' + (x.boleh ? '' : ' disabled title="' + esc(x.sebab) + '"') + '>Arah</button></div>';
    }).join('');
    h += '<h3 class="mof-h">📜 Dasar kebebasan sivil</h3><p class="note">' + (r.dasarBoleh ? 'Satu perubahan dasar sebulan.' : 'Perubahan dasar bulan ini sudah dibuat.') + ' Melonggarkan syarat menaikkan kebebasan sivil dan sokongan aktivis; memperketat menaikkan ketenteraman tetapi menurunkan sokongan aktivis dan pembangkang.</p>';
    h += r.dasar.map(function (t) {
      return '<div class="mof-tuil"><b>' + t.ikon + ' ' + esc(t.nama) + '</b><div class="mof-seg">' + t.pilihan.map(function (x) {
        var on = x.id === t.semasa;
        return '<button type="button" class="btn btn--sm' + (on ? ' on' : '') + '" data-kdn="dasar" data-d="' + t.kod + '" data-id="' + esc(x.id) + '"' + (on || !r.dasarBoleh ? ' disabled' : '') + (on ? ' aria-pressed="true"' : '') + '>' + esc(x.label) + '</button>';
      }).join('') + '</div></div>';
    }).join('');
    return h + '<p class="note" style="font-size:.76rem">Agensi dan operasi ialah label simulasi; nilai ialah anggaran permainan.</p>';
  }

  W.document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-kdn]') : null;
    if (!t || t.disabled) { return; }
    var a = t.getAttribute('data-kdn'), r = null;
    if (a === 'ops') { r = KD.lancarOps(); } else if (a === 'kecemasan') { r = KD.mohonKecemasan(); }
    else if (a === 'agensi') { r = KD.arahAgensi(t.getAttribute('data-id')); } else if (a === 'dasar') { r = KD.ubahDasar(t.getAttribute('data-d'), t.getAttribute('data-id')); }
    if (r) { toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'ralat' : 'ok') : 'ralat'); segarkan(); }
  });

  W.MyPolitikKDNUI = { kad: kad };
})(window);
/* js/mindef-ui.js */
;/* ==========================================================================
   Nusa Politik — js/mindef-ui.js   (v13.73)
   Tab "Pejabat MINDEF" dalam kad kerajaan (js/pru-ui.js) untuk Menteri Pertahanan: meter pertahanan,
   pemantauan sempadan, insiden (tegas / diplomatik), perolehan aset strategik, audit dan arahan bulanan.
   Bergantung pada js/mindef.js, W.NusaUI dan gaya .mof-* / .kdn-* (js/mof-ui.js, js/kdn-ui.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var MD = W.MyPolitikMINDEF;
  if (!MD) { return; }
  function esc(s) { return W.NusaUI ? W.NusaUI.esc(s) : String(s); }
  function toast(t, j) { if (W.NusaUI) { W.NusaUI.toast(t, j); } }
  function segarkan() { if (W.NusaUI) { W.NusaUI.render(); } }
  function jt(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY') + ' juta'; }
  function bil(n) { return 'RM ' + Number(n).toLocaleString('ms-MY', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' bilion'; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  var NAMA_CABANG = { darat: 'Darat', laut: 'Laut', udara: 'Udara' };

  var CSS = '.md-sel{display:flex;gap:4px;flex-wrap:wrap;margin-top:4px}.md-tag{display:inline-block;font-size:.72rem;font-weight:700;border-radius:99px;padding:1px 8px;background:var(--bg-elev-1)}.md-tag.x{background:var(--red);color:#fff}' +
    '.md-aset td{font-size:.78rem}.md-aset td:last-child{white-space:nowrap}';
  (function () { var s = W.document.createElement('style'); s.textContent = CSS; W.document.head.appendChild(s); })();

  function meter(label, nilai, arah, bahaya, unit) {
    return '<div class="kdn-m' + (bahaya ? ' bahaya' : '') + '"><span>' + label + '</span><b>' + nilai + (unit || '') + '</b><s><i style="width:' + Math.round(nilai) + '%"></i></s><span>' + (arah > 0 ? '▲ ' : arah < 0 ? '▼ ' : '▬ ') + tanda(arah) + ' bulan lalu</span></div>';
  }
  function kad(p) {
    if (!MD.aktif(p)) { return ''; }
    var r = MD.ringkasan(p), C = MD.CONFIG, h = '';
    h += '<div class="mof-stat">' + meter('Skor keselamatan negara', r.keselamatan, r.arah.keselamatan, r.keselamatan < C.RENDAH) + meter('Kesiapsiagaan tentera', r.siap, r.arah.siap, r.siap < 40, '%') +
      meter('Risiko skandal perolehan', r.risiko, r.arah.risiko, r.risiko > r.skandalAmbang, '%') + meter('Sokongan jeneral', r.jeneral, r.arah.jeneral, r.jeneral < C.JENERAL_RENDAH) + '</div>';
    h += '<p class="note">💼 Peruntukan operasi: <b>' + jt(r.dana) + '</b> · +' + jt(r.danaBulan) + ' sebulan · Peruntukan perolehan: <b>' + bil(r.perolehan) + '</b> · +' + bil(r.perolehanTahun) + ' setiap Januari</p>';
    h += '<h3 class="mof-h">🛰️ Pemantauan sempadan</h3><table class="mof-bj"><thead><tr><th>Cabang</th><th>Kesiapsiagaan</th><th>Status</th></tr></thead><tbody>' + r.cabang.map(function (c) {
      return '<tr><td>' + c.ikon + ' ' + esc(c.nama) + ' <span class="note">(' + esc(c.kawasan) + ')</span></td><td><span class="mof-hub' + (c.siap < 40 ? ' marah' : '') + '"><i style="width:' + c.siap + '%"></i></span>' + c.siap + '%</td><td>' + (c.ceroboh ? '<span class="md-tag x">Pencerobohan</span>' : '<span class="md-tag">Aman</span>') + '</td></tr>';
    }).join('') + '</tbody></table>';
    if (r.insiden) {
      var i = r.insiden;
      h += '<div class="banner banner--warn" role="alert"><strong>' + i.ikon + ' Insiden: ' + esc(i.nama) + '</strong>Skor keselamatan ' + i.keselamatan + ' sebulan sehingga diputuskan · ' + i.bulan + ' bulan</div>';
      h += '<div class="exco-tx"><b>⚔️ Bertindak tegas (ketenteraan)</b><p>' + jt(i.kos) + ' · peluang berjaya ' + i.peluang + '% (kesiapsiagaan ' + esc(NAMA_CABANG[i.cabang]) + '). Berjaya: keselamatan +' + C.TEGAS.keselamatan + ', sokongan jeneral +' + C.TEGAS.jeneral + ', populariti +' + C.TEGAS.pop + '. Gagal: keselamatan ' + C.TEGAS.gagalKeselamatan + ', populariti ' + C.TEGAS.gagalPop + ', insiden kekal.</p>' +
        '<button type="button" class="btn btn--sm btn--primary" data-mindef="tegas"' + (i.bolehTegas ? '' : ' disabled') + '>' + esc(i.tegas) + '</button></div>';
      h += '<div class="exco-tx"><b>🤝 Berunding secara diplomatik</b><p>Tanpa kos · insiden tamat. Keselamatan ' + C.DIPLOMATIK.keselamatan + ', sokongan jeneral ' + C.DIPLOMATIK.jeneral + ', populariti ' + C.DIPLOMATIK.pop + '.</p>' +
        '<button type="button" class="btn btn--sm" data-mindef="diplomatik"' + (i.sudah ? ' disabled' : '') + '>Nota bantahan &amp; rundingan</button></div>';
    } else {
      h += '<p class="note">Tiada insiden sempadan. Insiden lebih kerap jika kesiapsiagaan cabang rendah.</p>';
    }
    h += '<h3 class="mof-h">🛒 Perolehan aset strategik</h3><p class="note">Satu kontrak baharu sebulan. Aset siap: kesiapsiagaan cabang +' + C.ASET_SIAP.cabang + ', keselamatan +' + C.ASET_SIAP.keselamatan + '. Rundingan terus lebih cepat dan disukai jeneral, tetapi menaikkan risiko skandal.</p>';
    h += '<table class="mof-bj md-aset"><thead><tr><th>Aset</th><th>Kos</th><th>Lulus</th></tr></thead><tbody>' + r.aset.map(function (a) {
      var d = a.boleh ? '' : ' disabled title="' + esc(a.sebab) + '"';
      return '<tr><td>' + a.ikon + ' ' + esc(a.nama) + '<br><span class="note">Tender terbuka: siap ' + a.terbuka + ' bulan · Rundingan terus: siap ' + a.terus + ' bulan, jeneral +' + a.jeneral + ', risiko +' + a.risiko + '</span></td><td>' + bil(a.kos) + '</td><td>' +
        '<button type="button" class="btn btn--sm" data-mindef="kontrak" data-id="' + a.id + '" data-laluan="terbuka"' + d + '>Tender</button> <button type="button" class="btn btn--sm" data-mindef="kontrak" data-id="' + a.id + '" data-laluan="terus"' + d + '>Terus</button></td></tr>';
    }).join('') + '</tbody></table>';
    if (r.kontrak.length) { h += '<p class="note">Kontrak dalam proses: ' + r.kontrak.map(function (k) { return '<b>' + esc(k.nama) + '</b> (siap bulan ' + k.bulan + '/' + k.tahun + ')'; }).join(' · ') + '</p>'; }
    h += '<div class="exco-tx"><b>🔍 Audit dalaman perolehan</b><p>' + jt(r.audit.kos) + ' · risiko skandal ' + r.audit.risiko + ', sokongan jeneral ' + r.audit.jeneral + '.</p><button type="button" class="btn btn--sm" data-mindef="audit"' + (r.audit.boleh ? '' : ' disabled') + '>Arah audit</button></div>';
    h += '<h3 class="mof-h">🏋️ Arahan bulanan</h3><p class="note">' + (r.arahanSudah ? 'Arahan bulan ini sudah dikeluarkan.' : 'Satu arahan sebulan. Kesiapsiagaan setiap cabang susut ' + C.SUSUT_SIAP + ' mata sebulan tanpa latihan atau penyelenggaraan.') + '</p>';
    h += r.arahan.map(function (a) {
      var d = a.boleh ? '' : ' disabled title="' + esc(a.sebab) + '"', kes = a.cabang ? 'kesiapsiagaan cabang +' + a.cabang : a.semua ? 'semua cabang +' + a.semua : 'sokongan jeneral +' + a.jeneral;
      var btn = a.id === 'latihan' ? '<div class="md-sel">' + ['darat', 'laut', 'udara'].map(function (c) { return '<button type="button" class="btn btn--sm" data-mindef="arahan" data-id="latihan" data-cabang="' + c + '"' + d + '>' + NAMA_CABANG[c] + '</button>'; }).join('') + '</div>'
        : '<button type="button" class="btn btn--sm" data-mindef="arahan" data-id="' + a.id + '"' + d + '>Arah</button>';
      return '<div class="kdn-ag"><div><b>' + a.ikon + ' ' + esc(a.nama) + '</b><p>' + esc(a.huraian) + '</p><small>' + jt(a.kos) + '</small><small>' + kes + '</small></div>' + btn + '</div>';
    }).join('');
    return h + '<p class="note" style="font-size:.76rem">Aset dan insiden ialah label simulasi; tiada negara asing dinamakan. Nilai ialah anggaran permainan.</p>';
  }

  W.document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-mindef]') : null;
    if (!t || t.disabled) { return; }
    var a = t.getAttribute('data-mindef'), r = null;
    if (a === 'tegas' || a === 'diplomatik') { r = MD.tanganiInsiden(a); }
    else if (a === 'kontrak') { r = MD.lulusKontrak(t.getAttribute('data-id'), t.getAttribute('data-laluan')); }
    else if (a === 'audit') { r = MD.auditPerolehan(); } else if (a === 'arahan') { r = MD.arahan(t.getAttribute('data-id'), t.getAttribute('data-cabang')); }
    if (r) { toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'ralat' : 'ok') : 'ralat'); segarkan(); }
  });

  W.MyPolitikMINDEFUI = { kad: kad };
})(window);
/* js/kkdw-ui.js */
;/* ==========================================================================
   Nusa Politik — js/kkdw-ui.js   (v13.74)
   Tab "Pejabat KKDW" dalam kad kerajaan (js/pru-ui.js) untuk Menteri Kemajuan Desa dan Wilayah: meter,
   fokus agihan, kelulusan projek (infrastruktur mini dan PPRS), projek dalam pembinaan dan aduan rakyat.
   Bergantung pada js/kkdw.js, W.NusaUI dan gaya .mof-* / .kdn-* (js/mof-ui.js, js/kdn-ui.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var KW = W.MyPolitikKKDW;
  if (!KW) { return; }
  function esc(s) { return W.NusaUI ? W.NusaUI.esc(s) : String(s); }
  function toast(t, j) { if (W.NusaUI) { W.NusaUI.toast(t, j); } }
  function segarkan() { if (W.NusaUI) { W.NusaUI.render(); } }
  function jt(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY') + ' juta'; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }

  function meter(label, nilai, arah, bahaya) {
    return '<div class="kdn-m' + (bahaya ? ' bahaya' : '') + '"><span>' + label + '</span><b>' + nilai + '</b><s><i style="width:' + Math.round(nilai) + '%"></i></s><span>' + (arah > 0 ? '▲ ' : arah < 0 ? '▼ ' : '▬ ') + tanda(arah) + ' bulan lalu</span></div>';
  }
  function kesan(x) {
    var l = [];
    if (x.luar) { l.push('Luar bandar ' + tanda(x.luar)); } if (x.rumah) { l.push('Kepuasan perumahan ' + tanda(x.rumah)); }
    if (x.akar) { l.push('Akar umbi ' + tanda(x.akar)); } if (x.ip) { l.push('IP ' + tanda(x.ip)); }
    return l.map(function (z) { return '<small>' + z + '</small>'; }).join('');
  }
  function kad(p) {
    if (!KW.aktif(p)) { return ''; }
    var r = KW.ringkasan(p), C = KW.CONFIG, h = '';
    h += '<div class="mof-stat">' + meter('Sokongan pengundi luar bandar', r.luar, r.arah.luar, r.luar < C.RENDAH) + meter('Kepuasan perumahan rakyat (PPRS)', r.rumah, r.arah.rumah, r.rumah < C.RENDAH) +
      '<div class="kdn-m"><span>Dana infrastruktur rakyat</span><b>' + jt(r.dana) + '</b><span>+' + jt(r.danaBulan) + ' sebulan · had ' + jt(r.danaHad) + '</span></div></div>';
    h += '<h3 class="mof-h">🧭 Fokus agihan</h3><div class="mof-tuil"><div class="mof-seg">' + r.fokusPilihan.map(function (f) {
      var on = f.id === r.fokus; return '<button type="button" class="btn btn--sm' + (on ? ' on' : '') + '" data-kkdw="fokus" data-id="' + f.id + '"' + (on || !r.fokusBoleh ? ' disabled' : '') + (on ? ' aria-pressed="true"' : '') + '>' + esc(f.label) + '</button>';
    }).join('') + '</div></div><p class="note">Infrastruktur: sokongan luar bandar +2 sebulan, kepuasan perumahan −2 sebulan, projek infrastruktur 20% lebih murah. Perumahan PPRS: sebaliknya. ' + (r.fokusBoleh ? 'Satu perubahan fokus sebulan.' : 'Fokus bulan ini sudah ditukar.') + '</p>';
    h += '<h3 class="mof-h">🏗️ Luluskan projek</h3><p class="note">Baki kelulusan bulan ini: <b>' + r.lulusBaki + '</b>. Kesan diberi bila projek siap.</p>';
    h += r.projek.map(function (d) {
      return '<div class="kdn-ag"><div><b>' + d.ikon + ' ' + esc(d.nama) + '</b><p>' + jt(d.kos) + (d.kos < d.kosAsal ? ' (diskaun fokus)' : '') + ' · siap ' + d.bulan + ' bulan' + (d.lewat ? ' · 15% sebulan kontraktor lewat' : '') + '</p>' + kesan(d.kesan) + '</div>' +
        '<button type="button" class="btn btn--sm" data-kkdw="projek" data-id="' + d.id + '"' + (d.boleh ? '' : ' disabled title="' + esc(d.sebab) + '"') + '>Lulus</button></div>';
    }).join('');
    if (r.binaan.length) { h += '<p class="note">Projek dalam pembinaan: ' + r.binaan.map(function (b) { return '<b>' + esc(b.nama) + '</b> (siap bulan ' + b.bulan + '/' + b.tahun + (b.lewat ? ', lewat' : '') + ')'; }).join(' · ') + '</p>'; }
    if (r.aduan) {
      var a = r.aduan;
      h += '<div class="banner banner--warn" role="alert"><strong>📣 Aduan rakyat: ' + esc(a.nama) + '</strong>' + (a.sasaran === 'rumah' ? 'Kepuasan perumahan' : 'Sokongan luar bandar') + ' −3 sebulan jika tidak dijawab</div>';
      var J = KW.JAWAB;
      h += a.pilihan.map(function (x) {
        var k = x.id === 'baiki' ? jt(x.kos) + ' · ' + (a.sasaran === 'rumah' ? 'kepuasan perumahan' : 'sokongan luar bandar') + ' +' + J.baiki.skor + ', aduan selesai' : x.id === 'hitam' ? 'Tanpa kos · KPI +' + J.hitam.rating + ', aduan selesai, ' + Math.round(J.hitam.saman * 100) + '% kontraktor saman (KPI ' + J.hitam.samanRating + ')' : (a.sasaran === 'rumah' ? 'Kepuasan perumahan' : 'Sokongan luar bandar') + ' ' + J.abai.skor + ', populariti ' + J.abai.pop;
        return '<div class="kdn-ag"><div><b>' + x.ikon + ' ' + esc(x.label) + '</b><p>' + k + '</p></div><button type="button" class="btn btn--sm" data-kkdw="aduan" data-id="' + x.id + '"' + (x.boleh ? '' : ' disabled') + '>Pilih</button></div>';
      }).join('');
    }
    return h + '<p class="note" style="font-size:.76rem">PPRS (Program Perumahan Rakyat Sejahtera) di bawah KKDW; PPR bandar di bawah KPKT. Nama projek ialah label simulasi; nilai ialah anggaran permainan.</p>';
  }

  W.document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-kkdw]') : null;
    if (!t || t.disabled) { return; }
    var a = t.getAttribute('data-kkdw'), id = t.getAttribute('data-id'), r = null;
    if (a === 'fokus') { r = KW.tukarFokus(id); } else if (a === 'projek') { r = KW.lulusProjek(id); } else if (a === 'aduan') { r = KW.jawabAduan(id); }
    if (r) { toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); segarkan(); }
  });

  W.MyPolitikKKDWUI = { kad: kad };
})(window);
/* js/pm-ui.js */
;/* ==========================================================================
   Nusa Politik — js/pm-ui.js   (v13.75)
   Tab "Pejabat PM" dalam kad kerajaan (js/pru-ui.js) untuk Perdana Menteri: majoriti Parlimen, kestabilan kabinet,
   krisis nasional, blok gabungan dan tuntutan, kuasa eksekutif (rombakan, agih portfolio, dasar mega), langkah tegas dan darurat.
   Bergantung pada js/pm.js, W.NusaUI dan gaya .mof-* / .kdn-* / .md-* (js/mof-ui.js, js/kdn-ui.js, js/mindef-ui.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var PM = W.MyPolitikPM;
  if (!PM) { return; }
  function esc(s) { return W.NusaUI ? W.NusaUI.esc(s) : String(s); }
  function toast(t, j) { if (W.NusaUI) { W.NusaUI.toast(t, j); } }
  function segarkan() { if (W.NusaUI) { W.NusaUI.render(); } }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  var STATUS = { setia: ['Setia', ''], resah: ['Resah', ''], ugut: ['Mengugut tarik sokongan', ' x'], tarik: ['Tarik sokongan', ' x'] };
  var KESAN = { pop: 'Populariti', krisis: 'Krisis', rakan: 'Kepuasan rakan', stabil: 'Kestabilan', reputasi: 'Reputasi', ip: 'IP' };

  function meter(label, nilai, isi, arah, bahaya, nota) {
    return '<div class="kdn-m' + (bahaya ? ' bahaya' : '') + '"><span>' + label + '</span><b>' + nilai + '</b><s><i style="width:' + Math.round(isi) + '%"></i></s><span>' + (nota ? nota + ' · ' : '') + (arah > 0 ? '▲ ' : arah < 0 ? '▼ ' : '▬ ') + tanda(arah) + ' bulan lalu</span></div>';
  }
  function kesanTeks(x) {
    var l = []; Object.keys(x).forEach(function (k) { if (k === 'rizab') { l.push('Rizab MOF −RM ' + x[k].toFixed(1) + ' bilion'); } else if (KESAN[k]) { l.push(KESAN[k] + ' ' + tanda(x[k])); } });
    return l.map(function (z) { return '<small>' + z + '</small>'; }).join('');
  }
  function kad(p) {
    if (!PM.isPrimeMinister(p)) { return ''; }
    var r = PM.ringkasan(p), C = PM.CONFIG, h = '', n = r.parliamentaryMajority, J = C.JAWAB, A = C.AGIH, T = C.TEGAS;
    h += '<div class="mof-stat">' + meter('Majoriti Parlimen', (n === null ? '—' : n) + ' / ' + r.jumlah, n === null ? 0 : n / r.jumlah * 100, r.arah.majoriti, n !== null && n < r.ambang, 'ambang ' + r.ambang + (n === null ? '' : n >= r.ambang ? ' · lebihan ' + (n - r.ambang) : ' · kurang ' + (r.ambang - n))) +
      meter('Kestabilan kabinet', r.cabinetStability, r.cabinetStability, r.arah.stabil, r.cabinetStability < C.STABIL_RENDAH) +
      meter('Tahap krisis nasional', r.nationalCrisisLevel, r.nationalCrisisLevel, r.arah.krisis, r.nationalCrisisLevel >= C.KRISIS_TINGGI) + '</div>';
    if (r.darurat.aktif) { h += '<div class="banner banner--warn"><strong>🛑 Darurat berkuat kuasa</strong>Usul Undi Tidak Percaya tidak boleh dikemukakan sehingga bulan ' + (((r.darurat.hingga - 1) % 12) + 1) + '/' + Math.floor((r.darurat.hingga - 1) / 12) + '.</div>'; }
    else if (n !== null && n < r.ambang) { h += '<div class="banner banner--warn" role="alert"><strong>⚠️ Kerajaan kehilangan majoriti</strong>Usul Undi Tidak Percaya akan dikemukakan. Pulihkan sokongan blok atau bersedia di Dewan Rakyat.</div>'; }
    h += '<h3 class="mof-h">🤝 Blok gabungan</h3><table class="mof-bj"><thead><tr><th>Blok</th><th>Kerusi</th><th>Kepuasan</th><th>Status</th></tr></thead><tbody>' + r.blok.map(function (b) {
      var st = b.kepuasan === null ? ['Setia', ''] : STATUS[b.status];
      return '<tr><td>' + esc(b.nama) + '</td><td>' + b.kerusi + '</td><td>' + (b.kepuasan === null ? '—' : '<span class="mof-hub' + (b.kepuasan < 35 ? ' marah' : '') + '"><i style="width:' + b.kepuasan + '%"></i></span>' + b.kepuasan) + '</td><td><span class="md-tag' + st[1] + '">' + st[0] + '</span></td></tr>';
    }).join('') + (r.goyah ? '<tr><td>MP goyah <button type="button" class="btn btn--sm" data-ppm="tab" data-id="goyah">Lihat</button></td><td>−' + r.goyah + '</td><td>—</td><td><span class="md-tag x">Mungkin lompat</span></td></tr>' : '') + '</tbody></table>';
    if (r.tuntutan) {
      var t = r.tuntutan;
      h += '<div class="banner banner--warn" role="alert"><strong>📜 Tuntutan: ' + esc(t.nama) + ' ' + esc(t.teks) + '</strong>Jika kepuasan blok jatuh bawah ' + C.TARIK + ', blok menarik sokongan: majoriti −' + t.kerusi + ' kerusi. Kepuasan semasa ' + t.kepuasan + '.</div>';
      h += '<div class="kdn-ag"><div><b>✅ Terima</b><p>Kepuasan blok +' + J.terima.blok + ' · kestabilan kabinet ' + J.terima.stabil + ' · rizab MOF −RM ' + J.terima.rizab.toFixed(1) + ' bilion</p></div><button type="button" class="btn btn--sm" data-pm="tuntutan" data-id="terima">Pilih</button></div>' +
        '<div class="kdn-ag"><div><b>🤝 Runding (kompromi)</b><p>' + J.runding.ap + ' AP · ' + Math.round(J.runding.peluang * 100) + '% berjaya: kepuasan +' + J.runding.jaya + ' · gagal: kepuasan ' + J.runding.gagal + '</p></div><button type="button" class="btn btn--sm" data-pm="tuntutan" data-id="runding">Pilih</button></div>' +
        '<div class="kdn-ag"><div><b>✋ Tolak</b><p>Kepuasan blok ' + J.tolak.blok + ' · kestabilan kabinet +' + J.tolak.stabil + '</p></div><button type="button" class="btn btn--sm" data-pm="tuntutan" data-id="tolak">Pilih</button></div>';
    }
    var hRingkas = h; h = '';   // v14.36: dipecah kepada sub-tab Ringkasan / Kuasa (js/pejabat-pm-ui.js)
    h += '<h3 class="mof-h">🏛️ Kuasa eksekutif</h3>';
    var RK = r.rangkap, RC = C.RANGKAP;                                              // v14.59: rangkap Menteri Kewangan
    h += '<div class="kdn-ag"><div><b>💰 Rangkap portfolio Menteri Kewangan</b><p>' + (RK.mof ? '<span>Kini merangkap Menteri Kewangan: tab Pejabat MOF dibuka; Bajet tahunan diurus di MOF.</span> · ' : '<span>Membuka tab Pejabat MOF (Bajet, cukai dan subsidi).</span> · ') +
      'elaun rangkap RM ' + RC.elaun.toLocaleString('en') + ' · Stress +' + RC.stress + ' sebulan · tukar sekali setahun</p></div><div class="md-sel">' +
      '<button type="button" class="btn btn--sm" data-pm="rangkap" data-id="ya"' + (RK.sebab || RK.mof ? ' disabled' + (RK.sebab ? ' title="' + esc(RK.sebab) + '"' : '') : '') + '>Rangkap Menteri Kewangan</button>' +
      '<button type="button" class="btn btn--sm" data-pm="rangkap" data-id="tidak"' + (RK.sebab || (RK.dipilih && !RK.mof) ? ' disabled' + (RK.sebab ? ' title="' + esc(RK.sebab) + '"' : '') : '') + '>Kekal tanpa portfolio</button></div></div>';
    h += '<div class="kdn-ag"><div><b>🔄 Rombakan Kabinet</b><p>Pilih semula menteri di kad Jemaah Menteri · sekali setahun · kestabilan kabinet ikut Kesetiaan baharu</p></div><button type="button" class="btn btn--sm" data-pm="rombak"' + (r.rombak.boleh ? '' : ' disabled title="' + esc(r.rombak.sebab) + '"') + '>Rombak</button></div>';
    var blokRakan = r.blok.filter(function (b) { return b.kod !== 'sendiri'; });
    h += '<div class="kdn-ag"><div><b>🎁 Agih portfolio kepada blok</b><p>Kepuasan blok +' + A.blok + ' · kestabilan kabinet ' + A.stabil + ' · sekali setiap ' + A.selang + ' bulan</p></div><div class="md-sel">' +
      (blokRakan.length ? blokRakan.map(function (b) { return '<button type="button" class="btn btn--sm" data-pm="agih" data-id="' + b.kod + '"' + (r.agih.boleh ? '' : ' disabled') + '>' + esc(b.nama) + '</button>'; }).join('') : '<span class="note">Tiada rakan gabungan.</span>') + '</div></div>';
    h += '<p class="note"><b>📣 Dasar mega nasional</b> · ' + (r.dasarBoleh ? 'sekali setahun, pilih satu:' : 'dasar mega tahun ini sudah diumumkan.') + '</p>' + r.dasar.map(function (d) {
      return '<div class="kdn-ag"><div><b>' + d.ikon + ' ' + esc(d.nama) + '</b><p>' + esc(d.huraian) + '</p>' + kesanTeks(d.kesan) + '</div><button type="button" class="btn btn--sm" data-pm="dasar" data-id="' + d.id + '"' + (r.dasarBoleh ? '' : ' disabled') + '>Umumkan</button></div>';
    }).join('');
    h += '<div class="kdn-ag"><div><b>🗳️ Bubar Parlimen</b><p><span>Pulangkan mandat kepada rakyat. Semua jawatan menteri tamat dan PRU bermula.</span> · <span>Perlu perkenan Istana</span></p></div><button type="button" class="btn btn--sm" data-pm="bubar">Buka</button></div>';
    h += '<h3 class="mof-h">🚨 Krisis &amp; langkah drastik</h3>';
    h += '<div class="kdn-ag"><div><b>⚖️ Langkah tegas</b><p>Krisis ' + T.krisis + ' · populariti ' + T.pop + ' · kebebasan sivil KDN ' + T.bebas + ' jika ada · sekali sebulan</p></div><button type="button" class="btn btn--sm" data-pm="tegas"' + (r.tegasBoleh ? '' : ' disabled') + '>Laksana</button></div>';
    h += '<div class="kdn-ag"><div><b>🛑 Permohonan darurat</b><p><span>Pilihan terakhir apabila tahap krisis 80 ke atas.</span> · <span>Perlu perkenan Istana</span></p></div><button type="button" class="btn btn--sm" data-ppm="tab" data-id="krisis">Lihat</button></div>';   // v17.01: js/darurat.js
    h += '<p class="note" style="font-size:.76rem">Pecahan kerusi rakan (60% Semenanjung, 40% Sabah dan Sarawak) ialah anggaran. Darurat ialah mekanik simulasi. Nilai ialah anggaran permainan.</p>';
    return W.MyPolitikPejabatPMUI ? W.MyPolitikPejabatPMUI.bungkus(p, hRingkas, h) : hRingkas + h;
  }

  W.document.addEventListener('click', async function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-pm]') : null;
    if (!t || t.disabled) { return; }
    var a = t.getAttribute('data-pm'), id = t.getAttribute('data-id'), r = null;
    if (a === 'bubar') { if (W.NusaPembubaranUI) { W.NusaPembubaranUI.lihat(); } return; }   // v16.75: kad Pulangkan mandat
    else if (a === 'tuntutan') { r = PM.jawabTuntutan(id); } else if (a === 'agih') { r = PM.agihPortfolio(id); } else if (a === 'rombak') { r = PM.rombakKabinet(); }
    else if (a === 'dasar') { r = PM.umumDasar(id); } else if (a === 'tegas') { r = PM.langkahTegas(); } else if (a === 'darurat') { r = PM.isytiharDarurat(); } else if (a === 'rangkap') { r = PM.pilihRangkap(id === 'ya'); }
    if (r) { toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); segarkan(); }
  });

  W.MyPolitikPMUI = { kad: kad };
})(window);
/* js/kln-ui.js */
;/* ==========================================================================
   Nusa Politik — js/kln-ui.js   (v13.76)
   Tab "Pejabat Wisma Putra" dalam kad kerajaan (js/pru-ui.js) untuk Menteri Luar Negeri: kedudukan diplomatik,
   dagangan, hubungan blok dan lawatan, isu antarabangsa, krisis konsular, sidang kemuncak dan perjanjian perdagangan bebas.
   Bergantung pada js/kln.js, W.NusaUI dan gaya .mof-* / .kdn-* / .md-* (js/mof-ui.js, js/kdn-ui.js, js/mindef-ui.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var KL = W.MyPolitikKLN;
  if (!KL) { return; }
  function esc(s) { return W.NusaUI ? W.NusaUI.esc(s) : String(s); }
  function toast(t, j) { if (W.NusaUI) { W.NusaUI.toast(t, j); } }
  function segarkan() { if (W.NusaUI) { W.NusaUI.render(); } }
  function jt(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY') + ' juta'; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  var STATUS = { beku: ['Beku', ' x'], dingin: ['Dingin', ' x'], baik: ['Baik', ''], erat: ['Erat', ''] };

  function meter(label, nilai, arah, bahaya) {
    return '<div class="kdn-m' + (bahaya ? ' bahaya' : '') + '"><span>' + label + '</span><b>' + nilai + '</b><s><i style="width:' + Math.round(nilai) + '%"></i></s><span>' + (arah > 0 ? '▲ ' : arah < 0 ? '▼ ' : '▬ ') + tanda(arah) + ' bulan lalu</span></div>';
  }
  function kesan(x, L) { return Object.keys(x).map(function (k) { return '<small>' + (L[k] || k) + ' ' + tanda(x[k]) + '</small>'; }).join(''); }
  function kad(p) {
    if (!KL.aktif(p)) { return ''; }
    var r = KL.ringkasan(p), C = KL.CONFIG, h = '';
    h += '<div class="mof-stat">' + meter('Kedudukan diplomatik negara', r.kedudukan, r.arah.kedudukan, r.kedudukan < C.RENDAH) + meter('Indeks dagangan & pelaburan asing', r.dagang, r.arah.dagang, r.dagang < 35) +
      '<div class="kdn-m"><span>Bajet diplomatik</span><b>' + jt(r.dana) + '</b><span>+' + jt(r.danaBulan) + ' sebulan · had ' + jt(r.danaHad) + '</span></div></div>';
    h += '<h3 class="mof-h">🤝 Hubungan dengan blok antarabangsa</h3><table class="mof-bj"><thead><tr><th>Blok</th><th>Hubungan</th><th>Status</th><th></th></tr></thead><tbody>' + r.blok.map(function (b) {
      var st = STATUS[b.status];
      return '<tr><td>' + b.ikon + ' ' + esc(b.nama) + '</td><td><span class="mof-hub' + (b.hubungan < 45 ? ' marah' : '') + '"><i style="width:' + b.hubungan + '%"></i></span>' + b.hubungan + '</td><td><span class="md-tag' + st[1] + '">' + st[0] + '</span></td>' +
        '<td><button type="button" class="btn btn--sm" data-kln="lawatan" data-id="' + b.kod + '"' + (r.lawatan.boleh ? '' : ' disabled title="' + esc(r.lawatan.sebab) + '"') + '>Lawatan</button></td></tr>';
    }).join('') + '</tbody></table><p class="note">Lawatan rasmi: ' + jt(C.LAWATAN.kos) + ' · hubungan blok +' + C.LAWATAN.hubungan + ' · IP +' + NusaIP(C.LAWATAN.ip) + ' · satu lawatan sebulan.</p>';
    if (r.isu) {
      h += '<div class="banner banner--warn" role="alert"><strong>' + r.isu.ikon + ' Isu antarabangsa: ' + esc(r.isu.nama) + '</strong>Pilih pendirian (kedudukan diplomatik ' + C.ISU_ABAI + ' sebulan jika tiada pendirian)</div>';
      h += r.isu.pilihan.map(function (c) { return '<div class="kdn-ag"><div><b>' + c.ikon + ' ' + esc(c.label) + '</b><div>' + kesan(c.kesan, r.label) + '</div></div><button type="button" class="btn btn--sm" data-kln="isu" data-id="' + c.id + '">Pilih</button></div>'; }).join('');
    }
    if (r.konsular) {
      var k = r.konsular;
      h += '<div class="banner banner--warn" role="alert"><strong>' + k.ikon + ' Krisis konsular: ' + esc(k.nama) + '</strong>' + (k.fasa === 'saluran' ? 'Saluran diplomatik sedang berjalan · keputusan bulan ' + k.siap : 'Populariti ' + C.KONSULAR_ABAI + ' sebulan jika tidak ditangani') + '</div>';
      if (k.fasa === 'baru') {
        h += '<div class="kdn-ag"><div><b>🛫 Operasi pemindahan segera</b><p>' + jt(C.PINDAH.kos) + ' · ' + Math.round(C.PINDAH.peluang * 100) + '% berjaya: populariti +' + C.PINDAH.pop + ', IP +' + NusaIP(C.PINDAH.ip) + ' · gagal: populariti ' + C.PINDAH.gagalPop + '</p></div><button type="button" class="btn btn--sm" data-kln="konsular" data-id="pindah"' + (k.bolehPindah ? '' : ' disabled') + '>Pilih</button></div>' +
          '<div class="kdn-ag"><div><b>📞 Saluran diplomatik</b><p>Tanpa kos · ' + C.SALURAN.bulan + ' bulan · ' + Math.round(C.SALURAN.peluang * 100) + '% berjaya: populariti +' + C.SALURAN.pop + ' · gagal: populariti ' + C.SALURAN.gagalPop + '</p></div><button type="button" class="btn btn--sm" data-kln="konsular" data-id="saluran">Pilih</button></div>';
      }
    }
    if (W.NusaPentasDunia) { h += W.NusaPentasDunia.kad(p); }   // v16.63: konflik dunia dan undian PBB
    h += '<h3 class="mof-h">🏛️ Inisiatif diplomatik</h3>';
    h += '<div class="kdn-ag"><div><b>🌐 Hos sidang kemuncak serantau</b><p>Sekali setahun · ' + jt(C.SIDANG.kos) + ' · kedudukan diplomatik +' + C.SIDANG.kedudukan + ', ASEAN +' + C.SIDANG.asean + ', IP +' + NusaIP(C.SIDANG.ip) + '</p></div><button type="button" class="btn btn--sm" data-kln="sidang"' + (r.sidang.boleh ? '' : ' disabled') + '>Anjur</button></div>';
    h += '<div class="kdn-ag"><div><b>📑 Rundingan perjanjian perdagangan bebas</b><p>' + (r.fta ? 'Sedang berunding dengan ' + esc(r.fta.blok) + ' · siap bulan ' + r.fta.siap : C.FTA.bulan + ' bulan · dagangan +' + C.FTA.dagang + ' · peniaga tempatan bimbang (rakan gabungan ' + C.FTA.rakanPM + ' jika ada Pejabat PM)') + '</p></div>' +
      (r.fta ? '' : '<div class="md-sel">' + r.blok.map(function (b) { return '<button type="button" class="btn btn--sm" data-kln="fta" data-id="' + b.kod + '">' + esc(b.nama) + '</button>'; }).join('') + '</div>') + '</div>';
    return h + '<p class="note" style="font-size:.76rem">Blok dan isu ialah label simulasi; tiada negara atau konflik sebenar dinamakan. Nilai ialah anggaran permainan.</p>';
  }

  W.document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-kln]') : null;
    if (!t || t.disabled) { return; }
    var a = t.getAttribute('data-kln'), id = t.getAttribute('data-id'), r = null;
    if (a === 'lawatan') { r = KL.lawatan(id); } else if (a === 'isu') { r = KL.pendirian(id); } else if (a === 'konsular') { r = KL.tanganiKonsular(id); }
    else if (a === 'sidang') { r = KL.sidangKemuncak(); } else if (a === 'fta') { r = KL.mulaFTA(id); }
    if (r) { toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'ralat' : 'ok') : 'ralat'); segarkan(); }
  });

  W.MyPolitikKLNUI = { kad: kad };
})(window);
/* js/kementerian-ui.js */
;/* ==========================================================================
   Nusa Politik — js/kementerian-ui.js   (v13.77)
   Paparan tab generik untuk modul kementerian yang dibina dengan js/kementerian.js (Pendidikan, Kesihatan, Ekonomi):
   meter, dana, tindakan bulanan, projek dalam pembinaan, dasar dan isu. Dipanggil oleh js/pru-ui.js.
   Bergantung pada W.NusaUI dan gaya .mof-* / .kdn-* (js/mof-ui.js, js/kdn-ui.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var KM = W.MyPolitikKementerian;
  if (!KM) { return; }
  function esc(s) { return W.NusaUI ? W.NusaUI.esc(s) : String(s); }
  function toast(t, j) { if (W.NusaUI) { W.NusaUI.toast(t, j); } }
  function segarkan() { if (W.NusaUI) { W.NusaUI.render(); } }
  function jt(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY') + ' juta'; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  (function () { var st = W.document.createElement('style'); st.textContent = '.kem-abai small{display:inline-block;background:var(--bg-elev-1);border-radius:6px;padding:1px 6px;margin:2px 4px 0 0;font-size:.72rem}'; W.document.head.appendChild(st); })();
  var KHAS = { ap: 'AP', ip: 'IP', pop: 'Populariti', rating: 'KPI', reputasi: 'Reputasi', akar: 'Akar umbi' };

  function cari(kunci) { return KM.senarai().filter(function (x) { return x.def.kunci === kunci; })[0] || null; }
  function kesan(mod, x) {
    return Object.keys(x || {}).map(function (k) {
      if (k === 'dana') { return '<small>Dana ' + (x[k] < 0 ? '−' : '+') + jt(Math.abs(x[k])) + '</small>'; }   // v13.84
      if (k === 'rizab') { return '<small>Rizab MOF −RM ' + Number(x[k]).toFixed(1) + ' bilion</small>'; }
      var M = mod.def.meter[k], n = M ? M.nama : (KHAS[k] || k);
      return '<small>' + n + ' ' + tanda(x[k]) + (M && M.unit ? M.unit : '') + '</small>';
    }).join('');
  }
  function kad(kunci, p) {
    var mod = cari(kunci); if (!mod || !mod.aktif(p)) { return ''; }
    var r = mod.ringkasan(p), h = '<div class="mof-stat">';
    h += r.meter.map(function (x) {
      return '<div class="kdn-m' + (x.bahaya ? ' bahaya' : '') + '"><span>' + esc(x.nama) + '</span><b>' + x.nilai + x.unit + '</b><s><i style="width:' + Math.max(0, Math.min(100, Math.round(x.isi))) + '%"></i></s>' + (x.nota ? '<span>' + esc(x.nota) + '</span>' : '') + '<span>' + (x.arah > 0 ? '▲ ' : x.arah < 0 ? '▼ ' : '▬ ') + tanda(x.arah) + x.unit + ' bulan lalu</span>' + (x.cara ? '<details class="kdn-cara"' + (x.bahaya ? ' open' : '') + '><summary>Cara menaikkan</summary><span>' + esc(x.cara) + '</span></details>' : '') + '</div>';
    }).join('');
    h += '<div class="kdn-m"><span>' + (W.MyPolitikDanaNegeri && W.MyPolitikDanaNegeri.untuk(kunci) ? 'Dana Negeri' : 'Dana') + '</span><b>' + jt(r.dana) + '</b><span>+' + jt(r.danaBulan) + ' sebulan · had ' + jt(r.danaHad) + '</span></div></div>';
    function kadT(t) {                                                                 // v13.81: AP, selang, peluang dan kesan gagal
      var info = [t.kos ? jt(t.kos) : 'Tanpa kos'];
      if (t.ap) { info.push(t.ap + ' AP'); } if (t.siap) { info.push('siap ' + t.siap + ' bulan'); } if (t.selang) { info.push('sekali setiap ' + t.selang + ' bulan'); } if (t.peluang != null) { info.push(t.peluang + '% berjaya'); }
      return '<div class="kdn-ag"><div><b>' + t.ikon + ' ' + esc(t.nama) + '</b><p>' + info.join(' · ') + '</p>' + kesan(mod, t.kesan) + (t.gagal && Object.keys(t.gagal).length ? '<small>Gagal:</small>' + kesan(mod, t.gagal) : '') + '</div>' +
        '<button type="button" class="btn btn--sm" data-kem="laksana" data-mod="' + kunci + '" data-id="' + t.id + '"' + (t.boleh ? '' : ' disabled title="' + esc(t.sebab) + '"') + '>Laksana</button></div>';
    }
    if (r.kumpulan && r.kumpulan.length) {
      r.kumpulan.forEach(function (g) {
        h += '<h3 class="mof-h">' + esc(g.nama) + '</h3><p class="note">' + (g.sudah ? 'Tindakan bulan ini sudah dibuat.' : 'Satu tindakan sebulan.') + '</p>';
        h += r.tindakan.filter(function (t) { return t.kumpulan === g.kod; }).map(kadT).join('');
      });
    } else {
      h += '<h3 class="mof-h">🏗️ Tindakan bulanan</h3><p class="note">' + (r.tindakanSudah ? 'Tindakan bulan ini sudah dibuat.' : 'Satu tindakan utama sebulan.') + '</p>';
      h += r.tindakan.map(kadT).join('');
    }
    if (r.projek.length) { h += '<p class="note">Projek dalam pembinaan: ' + r.projek.map(function (x) { return '<b>' + esc(x.nama) + '</b> (siap bulan ' + x.siap + ')'; }).join(' · ') + '</p>'; }
    if (r.dasar.length) {                                                              // v13.81: tiada dasar = tiada bahagian
    h += '<h3 class="mof-h">📜 Dasar</h3><p class="note">' + (r.dasarBoleh ? 'Satu perubahan dasar sebulan.' : 'Perubahan dasar bulan ini sudah dibuat.') + '</p>';
    h += r.dasar.map(function (t) {
      return '<div class="mof-tuil"><b>' + t.ikon + ' ' + esc(t.nama) + '</b>' + (t.nota ? '<p class="note">' + esc(t.nota) + '</p>' : '') + '<div class="mof-seg">' + t.pilihan.map(function (c) {
        var on = c.id === t.semasa;
        return '<button type="button" class="btn btn--sm' + (on ? ' on' : '') + '" data-kem="dasar" data-mod="' + kunci + '" data-d="' + t.kod + '" data-id="' + c.id + '"' + (on || !r.dasarBoleh || c.tutup ? ' disabled' : '') + (on ? ' aria-pressed="true"' : '') + '>' + esc(c.label) + '</button>';
      }).join('') + '</div></div>';
    }).join('');
    }
    if (r.isu) {
      h += '<div class="banner banner--warn" role="alert"><strong>' + r.isu.ikon + ' Isu: ' + esc(r.isu.nama) + '</strong>Setiap bulan jika tidak diselesaikan: <span class="kem-abai">' + kesan(mod, r.isu.abai) + '</span></div>';
      h += r.isu.pilihan.map(function (c) {
        return '<div class="kdn-ag"><div><b>' + c.ikon + ' ' + esc(c.label) + '</b><p>' + (c.kos ? jt(c.kos) : 'Tanpa kos') + (c.peluang != null ? ' · ' + c.peluang + '% berjaya' : '') + '</p>' + kesan(mod, c.kesan) + (c.gagal && Object.keys(c.gagal).length ? '<small>Gagal:</small>' + kesan(mod, c.gagal) : '') + '</div>' +
          '<button type="button" class="btn btn--sm" data-kem="isu" data-mod="' + kunci + '" data-id="' + c.id + '"' + (c.boleh ? '' : ' disabled') + '>Pilih</button></div>';
      }).join('');
    }
    return h + '<p class="note" style="font-size:.76rem">Isu dan dasar ialah label simulasi yang dipermudahkan; nilai ialah anggaran permainan.</p>';
  }

  W.document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-kem]') : null;
    if (!t || t.disabled) { return; }
    var mod = cari(t.getAttribute('data-mod')); if (!mod) { return; }
    var a = t.getAttribute('data-kem'), id = t.getAttribute('data-id'), r = null;
    if (a === 'laksana') { r = mod.laksana(id); } else if (a === 'dasar') { r = mod.ubahDasar(t.getAttribute('data-d'), id); } else if (a === 'isu') { r = mod.jawabIsu(id); }
    if (r) { toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'ralat' : 'ok') : 'ralat'); segarkan(); }
  });

  W.MyPolitikKementerianUI = { kad: kad };
})(window);
