/* ==========================================================================
   Nusa Politik — js/harta.js   (v8.13)
   Harta & Aset Peribadi (assetPortfolio), Cukai Terkumpul (taxEngine) dan Pengisytiharan Harta SPRM (assetDeclarationEvent).

   1. Aset: Hartanah (IP pasif sebulan), Agensi / Syarikat Media (kurangkan peluang krisis politik bulanan), Kenderaan Mewah / Jet
      (kurangkan Stress sebulan). Setiap aset dimiliki sekali, nilai tetap, kos penyelenggaraan 0.5% sebulan, jual pada 80%.
   2. Cukai: kekayaan bersih = tunai + nilai aset. Cukai tahunan ikut kurungan marginal; 1/12 dikumpul setiap bulan (tidak ditolak
      serta-merta) dan dilunaskan semasa pengisytiharan.
   3. Pengisytiharan Harta SPRM: wajib setiap 12 bulan atau apabila baru dilantik ke jawatan kerajaan. Bulan tidak boleh dimajukan
      sehingga dijawab.
        Telus  : bayar cukai terkumpul, Integriti Parti +15, Risiko Audit -15.
        Sembunyi (offshore): tunai dikekalkan, cukai dihapuskan; Risiko Audit +25 dan risiko tadbir urus +15 (pemegang jawatan kerajaan).
                 Setiap bulan peluang diaudit = Risiko Audit / 2 (%). Audit: bayar cukai dielak + denda 100%, Integriti -15, Reputasi -8.
   State: p.harta = { aset:{id:true}, cukaiTerkumpul, cukaiElak, tertunggak, risikoAudit, terakhir, akhir, menunggu, kerajaanDilihat, sejarah }.
   ANDAIAN: semua angka ialah penyeimbang simulasi, bukan peraturan cukai atau SPRM sebenar.

   API (window.MyPolitikHarta):
     ASET, CONFIG, KURUNGAN
     getHarta(p)              state yang disahkan
     katalog(p)               aset + status milik / boleh beli
     cukaiTahunan(bersih)     cukai tahunan ikut kurungan
     ringkasan(p)             tunai, nilaiAset, bersih, kadar, cukaiTerkumpul, kesan pasif, risikoAudit, menunggu
     faktorKrisis(p)          pengganda peluang krisis politik (1 = tiada kesan)
     naikTaraf(id)            bayar beza harga, aset lama diganti (rumah > banglo > kompleks)
     sewaBulanan(p)           jumlah sewa hartanah sebulan
     beli(id) / jual(id)      pulang { ok, mesej } atau { ok:false, ralat }
     pilihanDeklarasi(p)      pilihan Telus / Sembunyi
     isytihar(pilihId, o)     jawab pengisytiharan yang menunggu
     menunggu(p)              acara menunggu atau null
     prosesBulan(o)           dipanggil oleh calendar.js; pulang { peristiwa }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikHarta = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var ASET = [
    { id: 'rumah',  jenis: 'hartanah', ikon: '🏠', nama: 'Hartanah: Rumah teres', harga: 40000,  ip: 2, huraian: 'Disewakan kepada penyewa, +2 IP sebulan. Boleh dinaik taraf kepada Rumah banglo.' },
    { id: 'banglo', jenis: 'hartanah', ikon: '🏡', nama: 'Hartanah: Rumah banglo', harga: 100000, ip: 4, naikDari: 'rumah', huraian: 'Hanya melalui naik taraf Rumah teres. +4 IP sebulan. Boleh dinaik taraf kepada Kompleks perniagaan.' },
    { id: 'kompleks', jenis: 'hartanah', ikon: '🏬', nama: 'Hartanah: Kompleks perniagaan', harga: 250000, ip: 8, naikDari: 'banglo', huraian: 'Hanya melalui naik taraf Rumah banglo. +8 IP sebulan.' },
    { id: 'wisma',  jenis: 'hartanah', ikon: '🏢', nama: 'Hartanah: Wisma Pejabat', harga: 120000, ip: 6, huraian: 'Bangunan pejabat untuk gerak kerja anda, +6 IP sebulan.' },
    { id: 'agensi', jenis: 'media',    ikon: '📰', nama: 'Agensi Penerangan', harga: 30000,  imej: 0.25, huraian: 'Mengurangkan peluang krisis politik bulanan sebanyak 25%.' },
    { id: 'media',  jenis: 'media',    ikon: '📺', nama: 'Syarikat Media', harga: 90000,  imej: 0.45, huraian: 'Mengurangkan peluang krisis politik bulanan sebanyak 45%.' },
    { id: 'kereta', jenis: 'kenderaan', ikon: '🚗', nama: 'Kenderaan mewah', harga: 25000, stress: 2, huraian: 'Mengurangkan Stress 2 mata sebulan.' },
    { id: 'jet',    jenis: 'kenderaan', ikon: '🛩️', nama: 'Jet persendirian', harga: 150000, stress: 5, huraian: 'Mengurangkan Stress 5 mata sebulan.' },
    /* v17.05 (baris 351, 352, 356, 362, 366; mockup v17-aset-baharu). pend = pendapatan sebulan [min, maks]; naikNilai = perubahan nilai sebulan. */
    { id: 'pangsapuri', jenis: 'hartanah', ikon: '🏢', nama: 'Pangsapuri sewa', harga: 25000, baharu: 1, huraian: 'Sewa bulanan yang tetap.' },
    { id: 'dusun', jenis: 'hartanah', ikon: '🌴', nama: 'Dusun buah', harga: 18000, baharu: 1, tiadaSewa: 1, musim: { bulan: [6, 7, 12], myr: 900 }, huraian: 'Hasil hanya pada musim buah: bulan 6, 7 dan 12.' },
    { id: 'pantai', jenis: 'hartanah', ikon: '🏖️', nama: 'Rumah rehat pantai', harga: 90000, baharu: 1, tiadaSewa: 1, stress: 3, mewah: 1, huraian: 'Mengurangkan Stress 3 mata sebulan.' },
    { id: 'dobi', jenis: 'perniagaan', ikon: '🧺', nama: 'Dobi layan diri', harga: 15000, pend: [90, 130], huraian: 'Kecil dan stabil.' },
    { id: 'kopi', jenis: 'perniagaan', ikon: '☕', nama: 'Kedai kopi', harga: 20000, pend: [120, 300], huraian: 'Pendapatan berubah setiap bulan.' },
    { id: 'sawit', jenis: 'perniagaan', ikon: '🌾', nama: 'Ladang sawit kecil', harga: 70000, pend: [250, 900], huraian: 'Pendapatan mengikut harga sawit.' },
    { id: 'minyak', jenis: 'perniagaan', ikon: '⛽', nama: 'Stesen minyak', harga: 180000, pend: [1200, 1600], huraian: 'Pendapatan besar dan stabil.' },
    { id: 'hotel', jenis: 'perniagaan', ikon: '🏨', nama: 'Hotel bajet', harga: 220000, pend: [800, 2600], huraian: 'Untung semasa cuti, sunyi pada bulan biasa.' },
    { id: 'skuter', jenis: 'kenderaan', ikon: '🛵', nama: 'Skuter', harga: 3000, baharu: 1, belia: 1, naikNilai: -0.008, huraian: 'Orang muda suka pemimpin yang ringkas.' },
    { id: 'motor', jenis: 'kenderaan', ikon: '🏍️', nama: 'Motosikal berkuasa tinggi', harga: 30000, baharu: 1, belia: 3, mewah: 1, naikNilai: -0.008, huraian: 'Popular dalam kalangan belia.' },
    { id: 'bot', jenis: 'kenderaan', ikon: '🚤', nama: 'Bot rekreasi', harga: 60000, baharu: 1, stress: 3, mewah: 1, naikNilai: -0.008, huraian: 'Mengurangkan Stress 3 mata sebulan.' },
    { id: 'emas', jenis: 'koleksi', ikon: '🪙', nama: 'Emas', harga: 10000, naikNilai: 0.002, krisis: 0.012, huraian: 'Nilai naik lebih cepat semasa krisis.' },
    { id: 'jam', jenis: 'koleksi', ikon: '⌚', nama: 'Jam tangan mewah', harga: 12000, mewah: 1, naikNilai: 0.004, huraian: 'Nilai naik, tetapi rakyat perasan.' },
    { id: 'lukisan', jenis: 'koleksi', ikon: '🖼️', nama: 'Lukisan', harga: 25000, naikNilai: 0.003, huraian: 'Nilai naik perlahan.' },
    { id: 'setem', jenis: 'koleksi', ikon: '📮', nama: 'Koleksi setem lama', harga: 4000, naikNilai: 0.003, huraian: 'Simpanan nilai yang murah.' },
    /* v17.32 (baris 438, mockup v17-kecil-435-438). akar = Akar Umbi setiap Januari; tenang = tiada peristiwa pelanggan. */
    { id: 'kampung', jenis: 'hartanah', ikon: '🏚️', nama: 'Rumah kampung', harga: 12000, baharu: 1, tiadaSewa: 1, akar: 1, huraian: 'Tempat bertemu orang kampung. Akar Umbi +1 setahun.' },
    { id: 'inap', jenis: 'hartanah', ikon: '🛖', nama: 'Inap desa', harga: 45000, baharu: 1, tiadaSewa: 1, musim: { bulan: [3, 6, 9, 12], myr: 1600 }, huraian: 'Untung pada cuti sekolah: bulan 3, 6, 9 dan 12.' },
    { id: 'restoran', jenis: 'perniagaan', ikon: '🍽️', nama: 'Restoran', harga: 55000, pend: [200, 700], huraian: 'Untung besar, tetapi tidak menentu.' },
    { id: 'ikan', jenis: 'perniagaan', ikon: '🐟', nama: 'Kolam ternakan ikan', harga: 22000, pend: [80, 260], tenang: 1, huraian: 'Pendapatan mengikut harga pasar.' },
    { id: 'solar', jenis: 'perniagaan', ikon: '☀️', nama: 'Ladang solar', harga: 130000, pend: [900, 900], tenang: 1, huraian: 'Pendapatan tetap setiap bulan.' },
    { id: 'pacuan', jenis: 'kenderaan', ikon: '🚙', nama: 'Pacuan empat roda', harga: 35000, baharu: 1, akar: 1, naikNilai: -0.008, huraian: 'Mudah masuk ke pedalaman. Akar Umbi +1 setahun.' },
    { id: 'klasik', jenis: 'kenderaan', ikon: '🏎️', nama: 'Kereta klasik', harga: 48000, baharu: 1, mewah: 1, naikNilai: 0.003, huraian: 'Nilai naik perlahan, tetapi rakyat perasan.' },
    { id: 'kuda', jenis: 'kenderaan', ikon: '🐎', nama: 'Kuda', harga: 40000, baharu: 1, stress: 2, mewah: 1, naikNilai: -0.004, huraian: 'Mengurangkan Stress 2 mata sebulan. Kos jagaan setiap bulan.' },
    { id: 'keris', jenis: 'koleksi', ikon: '🗡️', nama: 'Koleksi keris lama', harga: 9000, naikNilai: 0.003, huraian: 'Warisan yang nilainya naik perlahan.' },
    { id: 'kamera', jenis: 'koleksi', ikon: '📷', nama: 'Koleksi kamera lama', harga: 6000, naikNilai: 0.003, huraian: 'Hobi yang menyimpan nilai.' }
  ];
  ASET.forEach(function (a) { if (/^(banglo|kereta|jet)$/.test(a.id)) { a.mewah = 1; } if (a.jenis === 'hartanah') { a.naikNilai = 0.003; a.krisis = -0.006; } });
  var KATEGORI = [['hartanah', '🏠', 'Hartanah'], ['perniagaan', '🏪', 'Perniagaan'], ['kenderaan', '🚗', 'Kenderaan'], ['koleksi', '💎', 'Koleksi'], ['media', '📺', 'Media']];
  /* Peristiwa aset: satu pada satu masa, luput selepas sebulan (pilihan 'biar'). */
  var ACARA = {
    sesak: { jenis: 'perniagaan', ikon: '📈', tajuk: 'sesak dengan pelanggan', isi: 'Pelanggan bertambah selepas gambar anda tular.', pilih: [['cawangan', '🏬', 'Buka cawangan kedua', 'Pendapatan dua kali ganda'], ['jamu', '🎁', 'Jamu orang kampung percuma', 'Akar Umbi +3'], ['biar', '👌', 'Biarkan', 'Pendapatan +10%, 3 bulan']] },
    pekerja: { jenis: 'perniagaan', ikon: '🧑‍🍳', tajuk: 'kekurangan pekerja', isi: 'Dua pekerja terbaik mahu berhenti.', pilih: [['gaji', '💵', 'Naikkan gaji mereka', 'Reputasi +1'], ['biar', '🤷', 'Biarkan mereka pergi', 'Pendapatan −50%, 3 bulan']] },
    banjir: { jenis: 'hartanah', ikon: '🌧️', tajuk: 'dinaiki air banjir', isi: 'Lantai dan pendawaian perlu dibaiki.', pilih: [['baiki', '🔧', 'Baiki segera', 'Sewa tidak terjejas'], ['biar', '⏳', 'Tangguhkan', 'Tiada sewa, 3 bulan']] },
    sewa: { jenis: 'hartanah', ikon: '📭', tajuk: 'penyewa tidak membayar', isi: 'Penyewa anda baru kehilangan kerja.', pilih: [['masa', '🤝', 'Beri masa sebulan', 'Akar Umbi +2'], ['halau', '🚪', 'Cari penyewa baharu', 'Reputasi −1'], ['biar', '⏳', 'Tunggu sahaja', 'Tiada sewa, 2 bulan']] }
  };
  var KURUNGAN = [{ dari: 0, hingga: 50000, kadar: 0 }, { dari: 50000, hingga: 200000, kadar: 0.01 }, { dari: 200000, hingga: 500000, kadar: 0.02 }, { dari: 500000, hingga: 1e15, kadar: 0.03 }];
  var CONFIG = {
    SEWA: 0.009, JUAL: 0.8, PENYELENGGARAAN: 0.005, KITARAN: 12,
    TELUS: { skor: 15, risikoAudit: -15 },
    SEMBUNYI: { risikoAudit: 25, risikoTadbir: 15 },
    ACARA: 0.14, CAWANGAN: 0.75, JAMU: 500, GAJI: 0.04, BAIKI: 0.05, KRISIS_NIAGA: 0.6, KOLEKSI_JUAL: 0.95, MEWAH: { setiap: 17, had: 60, pop: -1, reputasi: -1 }, AMANAH: { potong: 0.2, risiko: 2 }, AUDIT: { bahagi: 2, denda: 1, skor: -15, reputasi: -8, selepas: 10 }
  };

  function dasar() { return { aset: {}, cukaiTerkumpul: 0, cukaiElak: 0, tertunggak: 0, risikoAudit: 0, terakhir: 0, akhir: '', menunggu: null, kerajaanDilihat: false, sejarah: [] }; }
  function getHarta(p) {
    var h = p && p.harta && typeof p.harta === 'object' ? p.harta : {}, o = dasar();
    ASET.forEach(function (a) { if (h.aset && h.aset[a.id]) { o.aset[a.id] = true; } });
    ['cukaiTerkumpul', 'cukaiElak', 'tertunggak', 'terakhir'].forEach(function (k) { o[k] = Math.max(0, Math.round(Number(h[k]) || 0)); });
    o.risikoAudit = clamp(Math.round(Number(h.risikoAudit) || 0), 0, 100);
    o.akhir = String(h.akhir || ''); o.kerajaanDilihat = !!h.kerajaanDilihat;
    o.menunggu = h.menunggu && typeof h.menunggu === 'object' ? { sebab: String(h.menunggu.sebab || 'kitaran'), tahun: h.menunggu.tahun, bulan: h.menunggu.bulan } : null;
    ['nilai', 'boost', 'cawangan'].forEach(function (f) { o[f] = {}; ASET.forEach(function (a) { if (o.aset[a.id] && h[f] && h[f][a.id]) { o[f][a.id] = h[f][a.id]; } }); }); o.amanah = !!h.amanah; o.acara = h.acara && ACARA[h.acara.id] && o.aset[h.acara.aset] ? { id: h.acara.id, aset: h.acara.aset, i: Number(h.acara.i) || 0 } : null; o.niagaLalu = Number(h.niagaLalu) || 0;   // v17.05
    o.sejarah = Array.isArray(h.sejarah) ? h.sejarah.slice(-10) : [];
    return o;
  }
  function simpan(h, kesan, opts) {
    opts = opts || {}; var patch = Object.assign({ harta: h }, opts.patch || {});
    return S().applyEffects(kesan || {}, { kiraTindakan: false, pindahan: !!opts.pindahan, tanpaKesukaran: !!opts.tanpaKesukaran, patch: patch, log: opts.log });
  }
  function rekod(h, p, jenis, mesej) { h.sejarah = h.sejarah.concat([{ jenis: jenis, mesej: mesej, tahun: p.tahun, bulan: p.bulan }]).slice(-10); }

  /** v17.05: nilai semasa satu aset (harga asas x perubahan nilai + cawangan). */
  function nilaiSatu(h, a) { return Math.round(a.harga * (Number(h.nilai && h.nilai[a.id]) || 1) * (h.cawangan && h.cawangan[a.id] ? 1 + CONFIG.CAWANGAN : 1)); }
  function hargaJual(h, a) { return Math.round(nilaiSatu(h, a) * (a.jenis === 'koleksi' ? CONFIG.KOLEKSI_JUAL : CONFIG.JUAL)); }
  function nilaiAset(h) { return ASET.reduce(function (a, x) { return a + (h.aset[x.id] ? nilaiSatu(h, x) : 0); }, 0); }
  function cukaiTahunan(bersih) {
    bersih = Math.max(0, Number(bersih) || 0);
    return Math.round(KURUNGAN.reduce(function (t, k) { return t + Math.max(0, Math.min(bersih, k.hingga) - k.dari) * k.kadar; }, 0));
  }
  function kadarMarginal(bersih) { var k = KURUNGAN.filter(function (x) { return bersih > x.dari && bersih <= x.hingga; })[0]; return k ? k.kadar : (bersih > KURUNGAN[0].hingga ? KURUNGAN[KURUNGAN.length - 1].kadar : 0); }
  function kosAset(a) { return a.jenis === 'perniagaan' || a.jenis === 'koleksi' ? 0 : Math.round(a.harga * CONFIG.PENYELENGGARAAN); }
  function sewaAset(a) { return a.jenis === 'hartanah' && !a.tiadaSewa ? Math.round(a.harga * CONFIG.SEWA) : 0; }
  function kesanPasif(h) {
    var o = { ip: 0, stress: 0, imej: 0, kos: 0, sewa: 0, niaga: 0, mewah: 0 };
    ASET.forEach(function (a) {
      if (!h.aset[a.id]) { return; }
      o.ip += a.ip || 0; o.stress += a.stress || 0; o.imej = Math.max(o.imej, a.imej || 0); o.kos += kosAset(a); o.sewa += h.boost && h.boost[a.id] && h.boost[a.id].k === 0 ? 0 : sewaAset(a); if (a.pend) { o.niaga += Math.round((a.pend[0] + a.pend[1]) / 2 * (h.cawangan && h.cawangan[a.id] ? 2 : 1) * (h.amanah ? 1 - CONFIG.AMANAH.potong : 1)); } if (a.mewah) { o.mewah++; }
    });
    return o;
  }
  function faktorKrisis(p) { return 1 - kesanPasif(getHarta(p)).imej; }
  function SPm() { return modul('MyPolitikSPRM', 'sprm.js'); }
  function KWn(p) { var K = modul('MyPolitikKewangan', 'kewangan.js'); return K && K.nilaiBersih && p ? K.nilaiBersih(p) : 0; }   // v14.39: bank + saham - pinjaman
  function pegangKerajaan(p) { var K = KB(); return !!(K && K.getKabinet && K.getKabinet(p).hasGovernmentRole); }
  function menunggu(p) { return getHarta(p).menunggu; }

  function ringkasan(p) {
    var h = getHarta(p), nilai = nilaiAset(h), tunai = Number(p && p.myr) || 0, kw = KWn(p), bersih = Math.max(0, tunai + nilai + kw), ps = kesanPasif(h), kini = idx(p);
    var baki = h.terakhir ? Math.max(0, CONFIG.KITARAN - (kini - h.terakhir)) : CONFIG.KITARAN;
    return { tunai: tunai, nilaiAset: nilai, kewangan: kw, bersih: bersih, kadar: kadarMarginal(bersih), cukaiTahunan: cukaiTahunan(bersih), cukaiTerkumpul: h.cukaiTerkumpul, tertunggak: h.tertunggak,
      pasif: ps, risikoAudit: h.risikoAudit, cukaiElak: h.cukaiElak, bulanBaki: baki, menunggu: h.menunggu, kerajaan: pegangKerajaan(p) };
  }

  function katalog(p) {
    var h = getHarta(p), tunai = Number(p && p.myr) || 0;
    return ASET.map(function (a) {
      var milik = !!h.aset[a.id], dari = a.naikDari ? cariAset(a.naikDari) : null, beza = dari ? a.harga - dari.harga : 0;
      var boleh = !milik && !a.naikDari && tunai >= a.harga && !h.menunggu;
      var naik = !!(dari && !milik && h.aset[dari.id]), bolehNaik = naik && tunai >= beza && !h.menunggu;
      var seterusnya = ASET.filter(function (x) { return x.naikDari === a.id; })[0] || null;
      return Object.assign({}, a, { milik: milik, boleh: boleh, sewa: sewaAset(a), naik: naik, bolehNaik: bolehNaik, beza: beza, naikSebab: naik && !bolehNaik ? (h.menunggu ? 'Jawab Pengisytiharan Harta dahulu.' : 'Dana tidak mencukupi (perlu ' + rm(beza) + ').') : '',
        naikKe: seterusnya ? seterusnya.id : '', sebab: milik ? '' : h.menunggu ? 'Jawab Pengisytiharan Harta dahulu.' : tunai < a.harga ? 'Dana tidak mencukupi (perlu ' + rm(a.harga) + ').' : '',
        nilai: nilaiSatu(h, a), cawangan: !!h.cawangan[a.id], jual: milik ? hargaJual(h, a) : Math.round(a.harga * CONFIG.JUAL), kos: kosAset(a) });
    });
  }
  function cariAset(id) { return ASET.filter(function (a) { return a.id === id; })[0] || null; }

  function beliaPatch(p, n) { var M = n ? modul('MyPolitikMedia', 'media.js') : null; if (!M || !M.getMedia) { return {}; } var d = JSON.parse(JSON.stringify(M.getMedia(p))); d.belia = clamp((Number(d.belia) || 0) + n, 0, 100); return { media: d }; }
  function beli(id) {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var a = cariAset(id), h = getHarta(p); if (!a) { return { ok: false, ralat: 'Aset tidak dikenali.' }; }
    if (h.menunggu) { return { ok: false, ralat: 'Jawab Pengisytiharan Harta SPRM dahulu.' }; }
    if (h.aset[id]) { return { ok: false, ralat: 'Anda sudah memiliki aset ini.' }; }
    if (a.naikDari) { return { ok: false, ralat: 'Aset ini hanya boleh diperoleh melalui naik taraf.' }; }
    if ((Number(p.myr) || 0) < a.harga) { return { ok: false, ralat: 'Dana tidak mencukupi (perlu ' + rm(a.harga) + ').' }; }
    h.aset[id] = true; rekod(h, p, 'beli', 'Membeli ' + a.nama);
    var r = simpan(h, { myr: -a.harga }, { pindahan: true, patch: beliaPatch(p, a.belia), log: { tindakan: 'harta_beli', nama: 'Membeli ' + a.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: 'Membeli ' + a.nama + ' (' + rm(a.harga) + '). Kos penyelenggaraan ' + rm(kosAset(a)) + ' sebulan' + (sewaAset(a) ? ', sewa ' + rm(sewaAset(a)) + ' sebulan.' : '.') } : { ok: false, ralat: r.ralat };
  }
  function jual(id) {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var a = cariAset(id), h = getHarta(p); if (!a) { return { ok: false, ralat: 'Aset tidak dikenali.' }; }
    if (!h.aset[id]) { return { ok: false, ralat: 'Anda tidak memiliki aset ini.' }; }
    var hasil = hargaJual(h, a), asas = hasil === Math.round(a.harga * CONFIG.JUAL);
    delete h.aset[id]; delete h.nilai[id]; delete h.boost[id]; delete h.cawangan[id]; if (h.acara && h.acara.aset === id) { h.acara = null; } rekod(h, p, 'jual', 'Menjual ' + a.nama);
    var r = simpan(h, { myr: hasil }, { pindahan: true, patch: beliaPatch(p, a.belia ? -a.belia : 0), log: { tindakan: 'harta_jual', nama: 'Menjual ' + a.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: 'Menjual ' + a.nama + ' pada ' + rm(hasil) + (asas ? ' (80% harga beli).' : '.') } : { ok: false, ralat: r.ralat };
  }

  function naikTaraf(id) {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var a = cariAset(id), h = getHarta(p); if (!a || !a.naikDari) { return { ok: false, ralat: 'Aset ini tiada naik taraf.' }; }
    var dari = cariAset(a.naikDari);
    if (h.menunggu) { return { ok: false, ralat: 'Jawab Pengisytiharan Harta SPRM dahulu.' }; }
    if (h.aset[id]) { return { ok: false, ralat: 'Anda sudah memiliki aset ini.' }; }
    if (!h.aset[dari.id]) { return { ok: false, ralat: 'Perlu memiliki ' + dari.nama + ' dahulu.' }; }
    var beza = a.harga - dari.harga;
    if ((Number(p.myr) || 0) < beza) { return { ok: false, ralat: 'Dana tidak mencukupi (perlu ' + rm(beza) + ').' }; }
    delete h.aset[dari.id]; delete h.nilai[dari.id]; delete h.boost[dari.id]; h.aset[id] = true; rekod(h, p, 'naik', 'Menaik taraf ' + dari.nama + ' kepada ' + a.nama);
    var r = simpan(h, { myr: -beza }, { pindahan: true, log: { tindakan: 'harta_naik', nama: 'Menaik taraf kepada ' + a.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: 'Menaik taraf kepada ' + a.nama + ' (bayar beza ' + rm(beza) + '). Sewa ' + rm(sewaAset(a)) + ' sebulan.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- Pengisytiharan Harta SPRM ---------- */
  function pilihanDeklarasi(p) {
    var h = getHarta(p), t = h.cukaiTerkumpul + h.tertunggak, bayar = Math.min(Number(p.myr) || 0, t), kerajaan = pegangKerajaan(p);
    return [
      { id: 'telus', label: '🤝 Pengisytiharan 100% Telus', boleh: true,
        ringkas: 'Bayar ' + rm(bayar) + (t > bayar ? ' (baki ' + rm(t - bayar) + ' ditangguh)' : '') + ', Integriti Parti +' + CONFIG.TELUS.skor + ', Risiko SPRM ' + CONFIG.TELUS.risikoAudit },
      { id: 'sembunyi', label: '🏝️ Sembunyi Aset (Offshore)', boleh: true,
        ringkas: 'Tunai dikekalkan, cukai ' + rm(t) + ' dielak, Risiko SPRM +' + CONFIG.SEMBUNYI.risikoAudit }
    ];
  }

  function isytihar(pilihId) {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var h = getHarta(p); if (!h.menunggu) { return { ok: false, ralat: 'Tiada pengisytiharan menunggu.' }; }
    var jumlah = h.cukaiTerkumpul + h.tertunggak, I = IG(), mesej, r;
    if (pilihId === 'telus') {
      var bayar = Math.min(Number(p.myr) || 0, jumlah);
      h.tertunggak = jumlah - bayar; h.cukaiTerkumpul = 0; h.cukaiElak = 0;
      h.terakhir = idx(p); h.menunggu = null; mesej = 'Pengisytiharan telus: cukai ' + rm(bayar) + ' dibayar, Integriti Parti +' + CONFIG.TELUS.skor + (h.tertunggak ? '. Baki ' + rm(h.tertunggak) + ' ditangguh.' : '.');
      rekod(h, p, 'telus', mesej);
      r = simpan(h, bayar ? { myr: -bayar } : {}, { pindahan: true, log: { tindakan: 'harta_isytihar', nama: 'Pengisytiharan Harta SPRM (telus)', peringkat: 'ahli' } });
      if (!r.ok) { return { ok: false, ralat: r.ralat }; }
      if (I && I.ubahSkor) { I.ubahSkor(CONFIG.TELUS.skor, 'Pengisytiharan harta telus'); }
      if (SPm() && SPm().tambah) { SPm().tambah(CONFIG.TELUS.risikoAudit, 'aset'); }   // v14.47: Risiko SPRM tunggal
      return { ok: true, pilihan: 'telus', mesej: mesej };
    }
    if (pilihId === 'sembunyi') {
      h.cukaiElak += jumlah; h.cukaiTerkumpul = 0; h.tertunggak = 0;
      h.terakhir = idx(p); h.menunggu = null; mesej = 'Aset disembunyikan di luar negara. Cukai ' + rm(jumlah) + ' dielak. Risiko SPRM +' + CONFIG.SEMBUNYI.risikoAudit + '.';
      rekod(h, p, 'sembunyi', mesej);
      r = simpan(h, {}, { log: { tindakan: 'harta_isytihar', nama: 'Pengisytiharan Harta SPRM (sembunyi aset)', peringkat: 'ahli' } });
      if (!r.ok) { return { ok: false, ralat: r.ralat }; }
      if (SPm() && SPm().tambah) { SPm().tambah(CONFIG.SEMBUNYI.risikoAudit, 'aset', 'aset disembunyikan semasa pengisytiharan harta'); }   // v14.47
      return { ok: true, pilihan: 'sembunyi', mesej: mesej };
    }
    return { ok: false, ralat: 'Pilihan tidak sah.' };
  }

  /* ---------- v17.05: peristiwa aset, pemegang amanah, gaya hidup ---------- */
  function acara(p) {
    var h = getHarta(p), x = h.acara; if (!x) { return null; } var A = ACARA[x.id], a = cariAset(x.aset);
    return { id: x.id, aset: a, ikon: A.ikon, tajuk: A.tajuk, isi: A.isi, pilih: A.pilih.map(function (z) { var kos = kosAcara(a, z[0]); return { id: z[0], ikon: z[1], nama: z[2], kesan: z[3], kos: kos, boleh: (Number(p.myr) || 0) >= kos }; }) };
  }
  function kosAcara(a, k) { return k === 'cawangan' ? Math.round(a.harga * CONFIG.CAWANGAN) : k === 'jamu' ? CONFIG.JAMU : k === 'gaji' ? Math.max(300, Math.round(a.harga * CONFIG.GAJI)) : k === 'baiki' ? Math.max(500, Math.round(a.harga * CONFIG.BAIKI)) : 0; }
  function terapAcara(h, k, i) {   // mengubah h; pulang { kesan, mesej }
    var x = h.acara, id = x.aset, kes = {}, m = ''; h.acara = null; if (k === 'cawangan') { h.cawangan[id] = true; m = 'Cawangan kedua dibuka. Pendapatan dua kali ganda.'; } else if (k === 'jamu') { kes.kesetiaan = { akarUmbi: 3 }; m = 'Orang kampung berterima kasih. Akar Umbi +3.'; } else if (k === 'gaji') { kes.reputasi = 1; m = 'Pekerja kekal bersama anda. Reputasi +1.'; } else if (k === 'baiki') { m = 'Hartanah anda sudah dibaiki.'; }
    else if (k === 'masa') { h.boost[id] = { k: 0, h: i + 1 }; kes.kesetiaan = { akarUmbi: 2 }; m = 'Penyewa berterima kasih. Akar Umbi +2.'; } else if (k === 'halau') { kes.reputasi = -1; m = 'Penyewa baharu dijumpai. Reputasi −1.'; }
    else { h.boost[id] = x.id === 'sesak' ? { k: 1.1, h: i + 3 } : x.id === 'pekerja' ? { k: 0.5, h: i + 3 } : { k: 0, h: i + (x.id === 'sewa' ? 2 : 3) }; m = 'Anda membiarkan perkara itu.'; } return { kesan: kes, mesej: m };
  }
  function jawabAcara(k) {
    var p = S().loadPlayer(), x = acara(p), z = x && x.pilih.filter(function (q) { return q.id === k; })[0]; if (!z) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (!z.boleh) { return { ok: false, ralat: 'Dana tidak mencukupi (perlu ' + rm(z.kos) + ').' }; }
    var h = getHarta(p), t = terapAcara(h, k, idx(p)); if (z.kos) { t.kesan.myr = -z.kos; } var r = simpan(h, t.kesan, { pindahan: true, log: { tindakan: 'harta_acara', nama: x.aset.nama + ': ' + z.nama, peringkat: 'ahli' } }); return r.ok ? { ok: true, mesej: t.mesej } : { ok: false, ralat: r.ralat };
  }
  function niagaAda(h) { return ASET.some(function (a) { return a.pend && h.aset[a.id]; }); }
  /** Konflik kepentingan: perniagaan semasa memegang jawatan kerajaan. */
  function konflik(p) { var h = getHarta(p); return { ada: niagaAda(h) && pegangKerajaan(p), amanah: h.amanah }; }
  function tukarAmanah(ya) { var p = S().loadPlayer(), h = getHarta(p); if (ya && !niagaAda(h)) { return { ok: false, ralat: 'Anda tiada perniagaan.' }; } h.amanah = !!ya; var r = simpan(h, {}, {}); return r.ok ? { ok: true, mesej: ya ? 'Perniagaan diurus oleh pemegang amanah. Pendapatan −20%.' : 'Anda mengurus perniagaan sendiri.' } : { ok: false, ralat: r.ralat }; }
  function berjawatan(p) { var P = modul('MyPolitikPRU', 'pru.js'); return pegangKerajaan(p) || !!(P && P.semuaStatus && P.semuaStatus(p).some(function (s) { return s.jenis === 'MP' || s.jenis === 'ADUN'; })); }
  function gaya(p) { var n = kesanPasif(getHarta(p)).mewah, v = Math.min(100, n * CONFIG.MEWAH.setiap); return { n: n, nilai: v, tinggi: v >= CONFIG.MEWAH.had, kena: v >= CONFIG.MEWAH.had && berjawatan(p), kerajaan: pegangKerajaan(p) }; }

  /* ---------- Proses bulanan ---------- */
  function prosesBulan(o) {
    o = o || {};
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var h = getHarta(p), kunciBulan = p.tahun + '-' + p.bulan, kini = idx(p);
    if (h.akhir === kunciBulan) { return { peristiwa: ev }; }
    var ps = kesanPasif(h), kesan = {}, rng = o.rng || Sv.rngBerbenih(String(p.id) + '|harta|' + kunciBulan), kerajaan = pegangKerajaan(p);
    if (!h.terakhir) { h.terakhir = kini; }
    /* v17.05: perubahan nilai, pendapatan perniagaan, musim, peristiwa */
    var kr = p.krisisNegara && p.krisisNegara.aktif, kn = kr && kr.fasa !== 'amaran' && /^(meleset|ringgit|tenaga|wabak|rusuhan)$/.test(kr.id), niaga = 0, r2 = Sv.rngBerbenih(String(p.id) + '|niaga|' + kunciBulan), bulanN = parseInt(p.bulan, 10), kesA = {};
    if (h.acara && kini > h.acara.i) { kesA = terapAcara(h, 'biar', kini - 1).kesan; } ps = kesanPasif(h);
    ASET.forEach(function (a) {
      if (!h.aset[a.id]) { return; } if (a.naikNilai) { h.nilai[a.id] = Math.round(clamp((h.nilai[a.id] || 1) * (1 + (kn && a.krisis ? a.krisis : a.naikNilai)), 0.4, 3) * 10000) / 10000; }
      var bs = h.boost[a.id], kb = bs && bs.h >= kini ? bs.k : 1; if (bs && bs.h <= kini) { delete h.boost[a.id]; }
      if (a.pend) { niaga += Math.round((a.pend[0] + r2() * (a.pend[1] - a.pend[0])) * kb * (h.cawangan[a.id] ? 2 : 1) * (kn ? CONFIG.KRISIS_NIAGA : 1) * (h.amanah ? 1 - CONFIG.AMANAH.potong : 1)); } if (a.musim && a.musim.bulan.indexOf(bulanN) >= 0) { niaga += a.musim.myr; }
    });
    h.niagaLalu = niaga; if (h.amanah && !niagaAda(h)) { h.amanah = false; }
    if (!h.acara && !h.menunggu && !(p.pru && p.pru.aktif)) {
      var cal = ASET.filter(function (a) { return h.aset[a.id] && !h.boost[a.id] && !a.tenang && (a.pend || sewaAset(a)); }); if (cal.length && r2() < CONFIG.ACARA) { var ca = cal[Math.floor(r2() * cal.length)], ac = ca.pend ? (r2() < 0.6 && !h.cawangan[ca.id] ? 'sesak' : 'pekerja') : [10, 11, 12, 1].indexOf(bulanN) >= 0 && r2() < 0.6 ? 'banjir' : 'sewa'; h.acara = { id: ac, aset: ca.id, i: kini }; ev.push({ jenis: 'harta', mesej: ACARA[ac].ikon + ' ' + ca.nama + ': ' + ACARA[ac].tajuk + '. Jawab di Profil › Harta.' }); }
    }
    var gy = gaya(p); if (gy.kena) { if (gy.kerajaan && KB() && KB().laras) { KB().laras({ pop: CONFIG.MEWAH.pop }); } else if (kini % 3 === 0) { kesan.reputasi = CONFIG.MEWAH.reputasi; } }
    if (kerajaan && niagaAda(h) && !h.amanah) { var SPk = SPm(); if (SPk && SPk.tambah) { h._konflik = true; } }
    if (kesA.kesetiaan) { kesan.kesetiaan = kesA.kesetiaan; } var akA = bulanN === 1 ? ASET.reduce(function (t, a) { return t + (h.aset[a.id] ? a.akar || 0 : 0); }, 0) : 0; if (akA) { kesan.kesetiaan = Object.assign({}, kesan.kesetiaan); kesan.kesetiaan.akarUmbi = (Number(kesan.kesetiaan.akarUmbi) || 0) + akA; }
    /* 1. kesan pasif aset */
    var kos = Math.min(ps.kos, Math.max(0, (Number(p.myr) || 0) + ps.sewa));
    if (ps.ip) { kesan.ip = ps.ip; }
    if (kos || ps.sewa || niaga) { kesan.myr = ps.sewa - kos + niaga; } var kf = !!h._konflik; delete h._konflik;
    /* 2. cukai terkumpul: 1/12 cukai tahunan atas kekayaan bersih (selepas penyelenggaraan) */
    var bersih = Math.max(0, (Number(p.myr) || 0) + ps.sewa - kos + nilaiAset(h) + KWn(p));   // v14.39: termasuk bank dan saham
    h.cukaiTerkumpul += Math.round(cukaiTahunan(bersih) / CONFIG.KITARAN);
    /* 3. audit SPRM bagi aset yang disembunyikan */
    var auditDenda = null, kesanAudit = null;
    if (false && h.cukaiElak > 0 && rng() < h.risikoAudit / CONFIG.AUDIT.bahagi / 100) {   // v14.47: digantikan Audit SPRM tunggal (sprm.js)
      var jumlahAudit = Math.round(h.cukaiElak * (1 + CONFIG.AUDIT.denda)), bayar = Math.min(Math.max(0, (Number(p.myr) || 0) + ps.sewa - kos), jumlahAudit);
      auditDenda = jumlahAudit; kesan.myr = (kesan.myr || 0) - bayar; h.tertunggak += jumlahAudit - bayar; h.cukaiElak = 0; h.risikoAudit = CONFIG.AUDIT.selepas;
      kesan.reputasi = CONFIG.AUDIT.reputasi; kesanAudit = jumlahAudit;
      var m = 'Audit SPRM menemui aset yang disembunyikan! Cukai dan denda ' + rm(jumlahAudit) + ' (Integriti Parti ' + CONFIG.AUDIT.skor + ', Reputasi ' + CONFIG.AUDIT.reputasi + ').';
      rekod(h, p, 'audit', m); ev.push({ jenis: 'harta_audit', mesej: m });
    }
    /* 4. pengisytiharan wajib: setiap 12 bulan atau baru dilantik ke jawatan kerajaan */
    if (!h.menunggu) {
      var sebab = null;
      if (kerajaan && !h.kerajaanDilihat) { sebab = 'kerajaan'; }
      else if (kini - h.terakhir >= CONFIG.KITARAN) { sebab = 'kitaran'; }
      if (sebab) {
        h.menunggu = { sebab: sebab, tahun: p.tahun, bulan: p.bulan };
        ev.push({ jenis: 'harta_isytihar', mesej: sebab === 'kerajaan' ? 'Anda dilantik ke jawatan kerajaan. Pengisytiharan Harta SPRM diwajibkan.' : 'Tiba masa Pengisytiharan Harta SPRM tahunan.' });
      }
    }
    h.kerajaanDilihat = kerajaan; h.akhir = kunciBulan;
    var r = simpan(h, kesan, { tanpaKesukaran: true, pindahan: true, log: kos || ps.ip || ps.sewa || niaga ? { tindakan: 'harta_bulanan', nama: 'Aset: ' + (ps.ip ? '+' + ps.ip + ' IP, ' : '') + (ps.sewa ? 'sewa ' + rm(ps.sewa) + ', ' : '') + (niaga ? 'perniagaan ' + rm(niaga) + ', ' : '') + 'penyelenggaraan ' + rm(kos), peringkat: 'bulan' } : undefined });
    if (!r.ok) { return { peristiwa: [] }; }
    if (kf) { SPm().tambah(CONFIG.AMANAH.risiko, 'aset'); }   // v17.05: konflik kepentingan
    if (ps.stress && ST() && ST().laras) { ST().laras({ stress: -ps.stress }); }
    if (kesanAudit && IG() && IG().ubahSkor) { IG().ubahSkor(CONFIG.AUDIT.skor, 'Audit SPRM: aset disembunyikan'); }
    return { peristiwa: ev };
  }

  return { KATEGORI: KATEGORI, ACARA: ACARA, acara: acara, jawabAcara: jawabAcara, konflik: konflik, tukarAmanah: tukarAmanah, gaya: gaya, ASET: ASET, CONFIG: CONFIG, KURUNGAN: KURUNGAN, getHarta: getHarta, katalog: katalog, cukaiTahunan: cukaiTahunan, ringkasan: ringkasan, faktorKrisis: faktorKrisis,
    beli: beli, jual: jual, naikTaraf: naikTaraf, sewaBulanan: function (p) { return kesanPasif(getHarta(p)).sewa; }, pilihanDeklarasi: pilihanDeklarasi, isytihar: isytihar, menunggu: menunggu, prosesBulan: prosesBulan };
});
