/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/krisis-negara.js */
;/* ==========================================================================
   Nusa Politik — js/krisis-negara.js   (v16.33, maklum balas baris 106, mockup v16-krisis-negara dipersetujui)
   Krisis Negara: amaran awal → Mesyuarat Kabinet → tindakan bulanan → pemulihan dan rekod.
     - PM: arahan semasa amaran, dua langkah setiap mesyuarat (sekali sebulan, 2 AP), jawab kejutan, pilih pemulihan.
     - Menteri berkaitan: cadang langkah (KPI). MB / Ketua Menteri / Premier: urus negeri. Wakil rakyat: turun padang. Pembangkang: bantu atau kritik.
       Pemain lain: PM (NPC) mengurus krisis; berita permulaan dan penamat sahaja.
     - Tahap 0-100: bawah 30 rendah, 30 sederhana, 55 tinggi, 80 kritikal. Naik 10 sebulan (4 selepas tiga bulan). Tamat apabila bawah 15 (atau 10 bulan).
     - Dana kecemasan RM 3.0 bilion setahun (Januari); sekurang-kurangnya RM 1.0 bilion pada permulaan krisis; jika habis dan pemain memegang rizab MOF, baki diambil daripada rizab.
   State p.krisisNegara = { aktif:{ id, negeri, fasa:'amaran'|'kabinet'|'tindakan', tahap, puncak, mula, belanja, sej:[], arahan, sedia, laporan, langkah:[id], bulanLangkah,
       guna:{id:n}, kejutan, kejutSudah:[], popTangguh, wakil, kritikal }, pulih:{ id, negeri, gred, belanja, puncak, tempoh, pop, rep } | null, dana, danaTahun, tebat:{id: idx}, akhir, rekod:[] }
   ANDAIAN: semua angka, kekerapan dan kos ialah angka permainan. Tiada kejadian atau negara sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKrisisNegara = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PMm() { return modul('MyPolitikPM', 'pm.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function r1(n) { return Math.round(n * 10) / 10; }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    DANA: 3.0, PELUANG: 0.12, JEDA: 8, PALSU: 0.25, NAIK: 10, NAIK_LEWAT: 4, DANA_KRISIS: 1.0, TAMAT: 15, MAKS_BULAN: 10,
    SEDIA: { kos: 0.2, ap: 1, tahap: -15 }, LAPORAN_AP: 1, MESY_AP: 2, PILIH: 2, ULANG: 0.8,
    KEJUTAN: 0.35, KEJUT_MAKS: 2, KEJUT_ABAI: 12, TEBAT: { kos: 0.8, bulan: 36, faktor: 0.5 }, BAIKI: { kos: 0.4, pop: 3 }, SIASAT: { ap: 2, integriti: 4, bocor: 0.3, reputasi: -3 }, PENIAGA: { kos: 0.4, pop: 4 }, TENANG: { reputasi: 3 }, BANTAH: { akarUmbi: 5, risiko: 0.3, reputasi: -4 },
    NPC: [16, 27], TAHAP: [30, 55, 80], POP: [0, 0, -1, -2], STABIL_KRITIKAL: -3, GOYAH_BULAN: 3, GOYAH: 3,
    MENTERI: { ap: 1, peluang: 0.65, tahap: -8, rating: 3, gagal: -1 }, MB: { ap: 1, myr: 1000, tahap: -6, akarUmbi: 3, reputasi: 1 }, WAKIL: { ap: 1, myr: 500, tahap: -2, akarUmbi: 3, ip: 4 },
    BANTU: { ap: 1, tahap: -4, reputasi: 2 }, KRITIK: { ap: 1, akarUmbi: 3, ip: 4, persepsi: 3 },
    GRED: [['A', 85, 6, 3], ['B+', 70, 4, 2], ['B', 58, 3, 1], ['C', 45, 0, 0], ['D', -999, -3, -1]]
  };
  function L(id, ikon, nama, kos, turun, pop, rep) { return { id: id, ikon: ikon, nama: nama, kos: kos, turun: turun, pop: pop || 0, rep: rep || 0 }; }
  var LUAR = L('luar', '🌏', 'Minta bantuan luar negara', 0, 12), MEDIA = L('media', '📺', 'Sidang media sahaja', 0, 0, 2);
  var KAT = {
    bencana: { nama: 'Bencana', langkah: [L('selamat', '🚁', 'Pasukan penyelamat dan pusat pemindahan', 0.4, 18), L('tunai', '💵', 'Bantuan tunai mangsa', 0.6, 10, 3), LUAR, MEDIA],
      kata: [['Menteri Dalam Negeri', 'Hantar pasukan penyelamat dahulu.'], ['Menteri Kewangan', 'Jangan habiskan dana kecemasan sekali gus.']],
      kejutan: [['🔌', 'Bekalan elektrik terputus'], ['🌉', 'Jambatan utama runtuh'], ['🥫', 'Bekalan makanan di pusat pemindahan berkurangan']], tebat: 'Tebatan dan sistem amaran' },
    ekonomi: { nama: 'Ekonomi', langkah: [L('rangsang', '💹', 'Pakej rangsangan', 1.0, 18, 2), L('jimat', '✂️', 'Potong perbelanjaan kerajaan', 0, 10, -3), L('pelabur', '🤝', 'Yakinkan pelabur', 0.2, 9), MEDIA],
      kata: [['Menteri Kewangan', 'Rangsangan berkesan, tetapi mahal.'], ['Menteri Ekonomi', 'Pelabur perlukan kepastian dasar.']],
      kejutan: [['🏭', 'Kilang besar ditutup'], ['📉', 'Pasaran saham jatuh mendadak'], ['⛽', 'Harga barang naik serentak']], tebat: 'Dana penstabilan ekonomi' },
    kesihatan: { nama: 'Kesihatan', langkah: [L('vaksin', '💉', 'Vaksin dan ubat segera', 0.7, 18), L('sekatan', '🚧', 'Sekatan pergerakan', 0, 14, -4), L('hospital', '🏥', 'Tambah kapasiti hospital', 0.5, 12, 1), LUAR],
      kata: [['Menteri Kesihatan', 'Hospital hampir penuh.'], ['Menteri Kewangan', 'Sekatan menjejaskan peniaga kecil.']],
      kejutan: [['🏥', 'Hospital kehabisan katil'], ['📱', 'Berita palsu tentang vaksin tular'], ['💊', 'Bekalan ubat terputus']], tebat: 'Makmal dan simpanan ubat negara' },
    teknologi: { nama: 'Teknologi', langkah: [L('pakar', '🧑‍💻', 'Pasukan pakar kecemasan', 0.4, 18), L('sandar', '🗄️', 'Sistem sandaran', 0.6, 12), L('tutup', '🔒', 'Tutup sistem sementara', 0, 11, -3), LUAR],
      kata: [['Menteri Digital', 'Asingkan sistem yang terjejas segera.'], ['Menteri Dalam Negeri', 'Rakyat perlu diberitahu perkara sebenar.']],
      kejutan: [['🏦', 'Perbankan dalam talian terganggu'], ['✈️', 'Sistem lapangan terbang terhenti'], ['🪪', 'Data rakyat bocor']], tebat: 'Pusat pertahanan siber' },
    luar: { nama: 'Luar negara', langkah: [L('subsidi', '⛽', 'Subsidi sementara', 0.8, 16, 3), L('stok', '🛢️', 'Lepaskan simpanan strategik', 0.3, 10), L('rundingan', '🕊️', 'Rundingan serantau', 0.1, 9), MEDIA],
      kata: [['Menteri Luar Negeri', 'Jiran kita menghadapi masalah yang sama.'], ['Menteri Ekonomi', 'Simpanan strategik cukup untuk tiga bulan.']],
      kejutan: [['🚢', 'Laluan kapal dagang tersekat'], ['🔥', 'Harga tenaga naik lagi'], ['🚚', 'Pemandu lori mogok']], tebat: 'Simpanan strategik tambahan' }
  };
  /* v17.01 (baris 345): rusuhan (punca ekonomi dan politik sahaja, js/darurat.js) */
  KAT.keselamatan = { nama: 'Keselamatan', langkah: [L('polis', '👮', 'Kawalan polis biasa', 0.2, 12), L('kurung', '🚧', 'Perintah berkurung', 0.3, 18, -4), L('damai', '🤝', 'Jawatankuasa perdamaian', 0.1, 13, 2), L('keras', '✊', 'Tindakan keras', 0.2, 22, 0, -6)],
    kata: [['Menteri Dalam Negeri', 'Keselamatan orang awam mesti didahulukan.'], ['Menteri Belia dan Sukan', 'Dengar dahulu apa yang mereka tuntut.']],
    kejutan: [['🔥', 'Kedai dan kenderaan dibakar'], ['📱', 'Khabar palsu tular'], ['🚑', 'Ramai orang awam cedera']], tebat: 'Program pekerjaan dan dialog rakyat' };
  /* v17.01: wabak gelombang kedua */
  var GEL2 = { peluang: 0.4, tahap: [58, 74], maks: 16, langkah: [L('penuh', '🚧', 'Sekatan penuh', 0, 24, -7), L('separa', '🟡', 'Sekatan separa', 0, 14, -3), L('vaksin2', '💉', 'Percepat vaksin', 0.7, 30), L('hospital', '🏥', 'Tambah kapasiti hospital', 0.5, 12, 1)] };
  var KRISIS = [
    { id: 'rusuhan', kat: 'keselamatan', ikon: '🔥', nama: 'Rusuhan', negeri: ['Kuala Lumpur', 'Selangor', 'Pulau Pinang', 'Johor'], berat: 0.8, awal: [50, 68], amaran: 'Bantahan di bandar besar semakin panas.', port: /Dalam Negeri|Belia/ },
    { id: 'banjir', kat: 'bencana', ikon: '🌧️', nama: 'Banjir besar', negeri: ['Kelantan', 'Terengganu', 'Pahang', 'Johor', 'Kedah', 'Sarawak', 'Sabah'], berat: 6, musim: [10, 11, 12, 1], awal: [40, 62], amaran: 'Hujan luar biasa dijangka bulan depan.', port: /Dalam Negeri|Luar Bandar|Kerja Raya/ },
    { id: 'kemarau', kat: 'bencana', ikon: '🏜️', nama: 'Kemarau panjang', negeri: ['Kedah', 'Perlis', 'Selangor', 'Johor', 'Sabah'], berat: 3, musim: [2, 3, 4, 7, 8], awal: [35, 55], amaran: 'Paras air empangan menurun dengan cepat.', port: /Pertanian|Tenaga|Alam|Luar Bandar/ },
    { id: 'gempa', kat: 'bencana', ikon: '🌋', nama: 'Gempa bumi', negeri: ['Sabah'], berat: 0.4, awal: [60, 82], amaran: 'Beberapa gegaran kecil dikesan minggu ini.', port: /Dalam Negeri|Luar Bandar|Kerja Raya/ },
    { id: 'meleset', kat: 'ekonomi', ikon: '📉', nama: 'Kemelesetan ekonomi', berat: 4, awal: [45, 65], amaran: 'Eksport jatuh tiga bulan berturut-turut.', port: /Kewangan|Ekonomi|Perdagangan/ },
    { id: 'ringgit', kat: 'ekonomi', ikon: '💱', nama: 'Kejatuhan ringgit', berat: 4, awal: [40, 60], amaran: 'Nilai ringgit mula jatuh dan pelabur berhati-hati.', port: /Kewangan|Ekonomi|Perdagangan/ },
    { id: 'wabak', kat: 'kesihatan', ikon: '🦠', nama: 'Wabak penyakit berjangkit', berat: 2, awal: [45, 70], amaran: 'Kes luar biasa dikesan di beberapa hospital.', port: /Kesihatan/ },
    { id: 'siber', kat: 'teknologi', ikon: '💻', nama: 'Serangan siber', berat: 2, awal: [40, 62], amaran: 'Cubaan menceroboh sistem kerajaan meningkat.', port: /Digital|Komunikasi|Dalam Negeri|Sains/ },
    { id: 'elektrik', kat: 'teknologi', ikon: '🔌', nama: 'Gangguan bekalan elektrik', berat: 2, awal: [38, 58], amaran: 'Permintaan tenaga menghampiri had grid.', port: /Tenaga|Digital|Kerja Raya/ },
    { id: 'tenaga', kat: 'luar', ikon: '🌐', nama: 'Krisis tenaga global', berat: 2, awal: [42, 62], amaran: 'Harga minyak dunia melonjak.', port: /Ekonomi|Luar Negeri|Tenaga|Perdagangan/ }
  ];
  var LABEL = ['Rendah', 'Sederhana', 'Tinggi', 'Kritikal'];
  function cari(id) { return KRISIS.filter(function (k) { return k.id === id; })[0] || null; }
  function aras(t) { var T = CONFIG.TAHAP; return t >= T[2] ? 3 : t >= T[1] ? 2 : t >= T[0] ? 1 : 0; }
  function langkahBagi(a) { return a.gelombang === 2 ? GEL2.langkah : KAT[cari(a.id).kat].langkah; }
  function pilihMaks(p) { var D = modul('MyPolitikDarurat', 'darurat.js'); return D && D.aktif(p) ? D.CONFIG.LANGKAH : CONFIG.PILIH; }
  function ambil(p) {
    var x = p && p.krisisNegara && typeof p.krisisNegara === 'object' ? JSON.parse(JSON.stringify(p.krisisNegara)) : {};
    return { aktif: x.aktif || null, pulih: x.pulih || null, dana: typeof x.dana === 'number' ? x.dana : CONFIG.DANA, danaTahun: x.danaTahun || 0, tebat: x.tebat || {}, akhir: typeof x.akhir === 'number' ? x.akhir : -99, rekod: Array.isArray(x.rekod) ? x.rekod : [] };
  }
  function simpan(st, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: false, patch: Object.assign({ krisisNegara: st }, patch || {}), log: log }); }
  function lpop(n, rating) { var K = KB(); if (K && K.laras && (n || rating)) { K.laras({ pop: n || 0, rating: rating || 0 }); } }
  function adalahPM(p) { var M = PMm(); return !!(p && M && M.isPrimeMinister(p)); }
  /** Peranan pemain dalam krisis k: 'pm' | 'menteri' | 'mb' | 'pembangkang' | 'wakil' | '' */
  function peranan(p, k) {
    if (!p || p.tamat) { return ''; } if (adalahPM(p)) { return 'pm'; }
    var K = KB(), kb = K ? K.getKabinet(p) : null, P = PRU(), st = P && P.semuaStatus ? P.semuaStatus(p) : [];
    if (kb && kb.hasGovernmentRole) {
      if (/^(MENTERI_PENUH|TIMBALAN_MENTERI|TIMBALAN_PM)$/.test(kb.roleLevel) && (kb.roleLevel === 'TIMBALAN_PM' || (k && k.port.test(String(kb.portfolioName || ''))))) { return 'menteri'; }
      if (kb.roleLevel === 'MENTERI_BESAR') { return 'mb'; }
    }
    if (!st.length) { return ''; }
    return st.some(function (s) { return s.kerajaan; }) || (kb && kb.hasGovernmentRole) ? 'wakil' : 'pembangkang';
  }
  function hubLuar(p) { return p.kln && typeof p.kln.diplomaticStanding === 'number' ? p.kln.diplomaticStanding : Number(p.reputasi) || 0; }
  /** Bayar kos (RM bilion): dana kecemasan dahulu, kemudian rizab MOF jika ada. */
  function bolehBayar(p, st, kos) { return kos <= st.dana + 0.001 || !!(p.mof && typeof p.mof === 'object' && (Number(p.mof.nationalTreasury) || 0) >= kos - st.dana); }
  function bayar(p, st, kos, patch) {
    var d = Math.min(st.dana, kos), baki = r1(kos - d); st.dana = r1(st.dana - d);
    if (baki > 0 && p.mof) { p.mof.nationalTreasury = r1((Number(p.mof.nationalTreasury) || 0) - baki); patch.mof = p.mof; }
    if (st.aktif) { st.aktif.belanja = r1((st.aktif.belanja || 0) + kos); }
  }
  function kesanLangkah(a, l) { return Math.round(l.turun * Math.max(0.65, Math.pow(CONFIG.ULANG, (a.guna && a.guna[l.id]) || 0))); }
  function semakLangkah(p, st, l) {
    if (l.id === 'luar' && hubLuar(p) < 45) { return p.kln ? 'Kedudukan diplomatik terlalu rendah.' : 'Perlu Reputasi 45.'; }
    return bolehBayar(p, st, l.kos) ? '' : 'Dana tidak mencukupi.';
  }

  function keadaan(p) {
    var st = ambil(p), a = st.aktif, k = a ? cari(a.id) : null, r = { dana: st.dana, rekod: st.rekod, pm: adalahPM(p), pulih: null, aktif: null };
    if (st.pulih && r.pm) { var kp = cari(st.pulih.id); r.pulih = Object.assign({ krisis: kp, tebatNama: KAT[kp.kat].tebat }, st.pulih, { rusuhan: st.pulih.id === 'rusuhan', siasatBoleh: (Number(p.ap) || 0) >= CONFIG.SIASAT.ap, tebatBoleh: bolehBayar(p, st, CONFIG.TEBAT.kos), baikiBoleh: bolehBayar(p, st, CONFIG.BAIKI.kos) }); }
    if (!k) { return r; }
    var ini = idx(p), pr = peranan(p, k), K = KAT[k.kat];
    r.aktif = { krisis: k, kat: K, negeri: a.negeri, fasa: a.fasa, tahap: a.tahap, aras: aras(a.tahap), label: LABEL[aras(a.tahap)], peranan: pr, bulanKe: ini - a.mula + 1, sej: a.sej, belanja: a.belanja || 0,
      arahan: a.arahan || '', laporan: a.laporan || null, jangkaAras: a.laporan ? aras(a.tahap) : aras((k.awal[0] + k.awal[1]) / 2), sudahMesy: a.bulanLangkah === ini, dipilih: a.bulanLangkah === ini ? a.langkah : [], sudahWakil: a.wakil === ini,
      kejutan: a.kejutan ? { ikon: K.kejutan[a.kejutan.i][0], nama: K.kejutan[a.kejutan.i][1] } : null, baikiBoleh: bolehBayar(p, st, 0.3),
      pilihMaks: pilihMaks(p), gelombang: a.gelombang || 1, kes: k.id === 'wabak' ? Math.round(a.tahap * 7) * 100 : 0, katil: k.id === 'wabak' ? clamp(Math.round(35 + a.tahap * 0.75), 35, 99) : 0,
      langkah: langkahBagi(a).map(function (l) { return Object.assign({}, l, { turun: kesanLangkah(a, l), sebab: semakLangkah(p, st, l) }); }) };
    r.aktif.jangka = jangka(a);
    return r;
  }
  function jangka(a) { var n = a.tahap + ((a.sej || []).length > 3 ? CONFIG.NAIK_LEWAT : CONFIG.NAIK) - (a.potong || 0); return clamp(Math.round(n), 0, 100); }
  function ralatPM(p, st, fasa) { return !adalahPM(p) ? 'Hanya Perdana Menteri.' : !st.aktif || (fasa && fasa.indexOf(st.aktif.fasa) < 0) ? 'Tiada krisis untuk diuruskan.' : ''; }
  function log(n) { return { tindakan: 'krisis_negara', nama: n, peringkat: 'ahli' }; }
  function hasil(r, m) { return r && r.ok ? { ok: true, mesej: m } : { ok: false, ralat: (r && r.ralat) || 'Gagal menyimpan.' }; }

  /** Arahan PM semasa amaran awal: 'sedia' | 'laporan' | 'pantau'. */
  function arahan(cara) {
    var p = S().loadPlayer(), st = ambil(p), e = ralatPM(p, st, ['amaran']), a = st.aktif, C = CONFIG, patch = {}, kes = {}; if (e) { return { ok: false, ralat: e }; }
    if (a.arahan) { return { ok: false, ralat: 'Arahan sudah diberi.' }; }
    var ap = cara === 'sedia' ? C.SEDIA.ap : cara === 'laporan' ? C.LAPORAN_AP : 0; if (cara === 'laporan' && a.laporan) { return { ok: false, ralat: 'Laporan sudah diterima.' }; }
    if ((Number(p.ap) || 0) < ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; } if (ap) { kes.ap = -ap; }
    if (cara === 'laporan') { a.laporan = { palsu: !!a.palsu }; return hasil(simpan(st, kes, null, patch), a.palsu ? 'Laporan: risiko rendah, krisis mungkin tidak berlaku.' : 'Laporan: risiko sebenar, tahap dijangka ' + LABEL[aras(a.tahap)] + '.'); }
    if (cara === 'sedia') { if (!bolehBayar(p, st, C.SEDIA.kos)) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; } bayar(p, st, C.SEDIA.kos, patch); a.tahap = clamp(a.tahap + C.SEDIA.tahap, 0, 100); }
    else if (cara !== 'pantau') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    a.arahan = cara; return hasil(simpan(st, kes, null, patch), cara === 'sedia' ? 'Agensi bersiap sedia. Tahap krisis ' + C.SEDIA.tahap + '.' : 'Anda memilih untuk memantau keadaan.');
  }
  /** Mesyuarat Kabinet: dua langkah, sekali sebulan. Kesan pada akhir bulan. */
  function mesyuarat(ids) {
    var p = S().loadPlayer(), st = ambil(p), e = ralatPM(p, st, ['kabinet', 'tindakan']), a = st.aktif, C = CONFIG, patch = {}; if (e) { return { ok: false, ralat: e }; }
    if (a.bulanLangkah === idx(p)) { return { ok: false, ralat: 'Mesyuarat krisis hanya sekali sebulan.' }; }
    var mk = pilihMaks(p), LK = langkahBagi(a), l = (ids || []).map(function (i) { return LK.filter(function (x) { return x.id === i; })[0]; }).filter(Boolean);
    if (l.length < C.PILIH || l.length > mk || l.some(function (z, i) { return l.indexOf(z) !== i; })) { return { ok: false, ralat: 'Pilih dua langkah berbeza.' }; }
    for (var i = 0; i < l.length; i++) { var sb = semakLangkah(p, st, l[i]); if (sb) { return { ok: false, ralat: sb }; } }
    var kos = l.reduce(function (n, z) { return n + z.kos; }, 0); if (!bolehBayar(p, st, kos)) { return { ok: false, ralat: 'Dana tidak mencukupi untuk semua langkah.' }; }
    if ((Number(p.ap) || 0) < C.MESY_AP) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    bayar(p, st, kos, patch); a.guna = a.guna || {}; a.potong = (a.potong || 0); var pop = 0, rep = 0;
    l.forEach(function (x) { rep += x.rep || 0; if (x.id === 'vaksin2') { a.vaksin = (a.vaksin || []).concat([{ i: idx(p) + 2, n: kesanLangkah(a, x) }]); } else { a.potong += kesanLangkah(a, x); } a.guna[x.id] = (a.guna[x.id] || 0) + 1; pop += x.pop; if (x.id === 'media') { a.popTangguh = -4; } });
    a.fasa = 'tindakan'; a.langkah = l.map(function (z) { return z.id; }); a.bulanLangkah = idx(p);
    var r = simpan(st, Object.assign({ ap: -C.MESY_AP }, rep ? { reputasi: rep } : {}), log('Mesyuarat krisis: ' + cari(a.id).nama), patch); if (r && r.ok) { lpop(pop); }
    return hasil(r, (l.length === 3 ? 'Kabinet meluluskan tiga langkah.' : 'Kabinet meluluskan dua langkah.') + ' Jangkaan tahap bulan depan: ' + jangka(a) + '.');
  }
  function jawabKejutan(cara) {
    var p = S().loadPlayer(), st = ambil(p), e = ralatPM(p, st), a = st.aktif, patch = {}; if (e) { return { ok: false, ralat: e }; }
    if (!a.kejutan) { return { ok: false, ralat: 'Tiada kejutan.' }; }
    if (cara === 'baiki') { if (!bolehBayar(p, st, 0.3)) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; } bayar(p, st, 0.3, patch); a.kejutan = null; return hasil(simpan(st, {}, null, patch), 'Kejutan diatasi segera.'); }
    if (cara !== 'negeri') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    a.kejutan = null; a.potong = (a.potong || 0) - 8;
    if (p.ppm && p.ppm.negeri && p.ppm.negeri.hub) { var h = p.ppm.negeri.hub; Object.keys(h).forEach(function (n) { if (!a.negeri || a.negeri === n) { h[n] = clamp(h[n] - 5, 0, 100); } }); patch.ppm = p.ppm; }
    return hasil(simpan(st, {}, null, patch), 'Kerajaan negeri mengambil alih. Tahap bulan depan +8.');
  }
  /** Peranan bukan PM: 'cadang' (menteri), 'negeri' (MB), 'padang' (wakil), 'bantu' | 'kritik' (pembangkang). Sekali sebulan. */
  function bertindak(cara, o) {
    var p = S().loadPlayer(), st = ambil(p), a = st.aktif, k = a && cari(a.id), pr = k ? peranan(p, k) : '', C = CONFIG, patch = {}, kes = {}, m, rat = 0;
    var perlu = { cadang: 'menteri', negeri: 'mb', padang: 'wakil', bantu: 'pembangkang', kritik: 'pembangkang' }[cara];
    if (!k || a.fasa === 'amaran' || !perlu || pr !== perlu) { return { ok: false, ralat: 'Tindakan ini tidak tersedia.' }; }
    if (a.wakil === idx(p)) { return { ok: false, ralat: 'Sekali sebulan sahaja.' }; }
    var X = { cadang: C.MENTERI, negeri: C.MB, padang: C.WAKIL, bantu: C.BANTU, kritik: C.KRITIK }[cara];
    if ((Number(p.ap) || 0) < X.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; } if (X.myr && (Number(p.myr) || 0) < X.myr) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
    kes.ap = -X.ap; if (X.myr) { kes.myr = -X.myr; } if (X.ip) { kes.ip = X.ip; } if (X.akarUmbi) { kes.kesetiaan = { akarUmbi: X.akarUmbi }; }
    if (cara === 'cadang') { var rg = (o && o.rng) || S().rngBerbenih(String(p.id) + '|kncadang|' + idx(p)), ya = rg() < C.MENTERI.peluang; rat = ya ? C.MENTERI.rating : C.MENTERI.gagal; if (ya) { a.potong = (a.potong || 0) - X.tahap; } m = ya ? 'PM menerima cadangan anda. Tahap krisis ' + X.tahap + ', Tadbir Urus +' + X.rating + '.' : 'PM memilih cadangan lain. Tadbir Urus ' + X.gagal + '.'; }
    else { if (X.tahap) { a.potong = (a.potong || 0) - X.tahap; } if (X.reputasi) { kes.reputasi = X.reputasi; }
      if (X.persepsi) { var M = modul('MyPolitikMedia', 'media.js'); if (M && M.getMedia) { var d = JSON.parse(JSON.stringify(M.getMedia(p))); d.persepsi = clamp((Number(d.persepsi) || 0) + X.persepsi, 0, 100); patch.media = d; } }
      m = { negeri: 'Negeri anda membantu mangsa krisis. Akar Umbi +3, Reputasi +1.', padang: 'Anda turun padang membantu rakyat. Akar Umbi +3, IP +4.', bantu: 'Anda menawarkan kerjasama kepada kerajaan. Reputasi +2.', kritik: 'Anda mengkritik pengurusan krisis. Akar Umbi +3, IP +4, Persepsi Negatif +3.' }[cara]; }
    if (k.id === 'rusuhan' && pr === 'pembangkang') {   // v17.01: seru bertenang atau sertai bantahan
      if (cara === 'bantu') { kes.reputasi = C.TENANG.reputasi; m = 'Anda menyeru semua pihak bertenang. Reputasi +3.'; }
      else { var rb = (o && o.rng) || S().rngBerbenih(String(p.id) + '|bantah|' + idx(p)), kena = rb() < C.BANTAH.risiko; kes = { ap: -X.ap, kesetiaan: { akarUmbi: C.BANTAH.akarUmbi } }; delete patch.media; if (kena) { kes.reputasi = C.BANTAH.reputasi; } m = kena ? 'Bantahan menjadi ganas dan anda dipersalahkan. Akar Umbi +5, Reputasi −4.' : 'Anda menyertai bantahan secara aman. Akar Umbi +5.'; }
    }
    a.wakil = idx(p); var r = simpan(st, kes, log('Tindakan krisis: ' + k.nama), patch); if (r && r.ok) { lpop(0, rat); }
    return hasil(r, m);
  }
  function pulihkan(cara, o) {
    var p = S().loadPlayer(), st = ambil(p), x = st.pulih, patch = {}, C = CONFIG; if (!adalahPM(p) || !x) { return { ok: false, ralat: 'Tiada pemulihan.' }; }
    var X = { tebat: C.TEBAT, baiki: x.id === 'rusuhan' ? null : C.BAIKI, peniaga: x.id === 'rusuhan' ? C.PENIAGA : null, siasat: x.id === 'rusuhan' ? { kos: 0, ap: C.SIASAT.ap } : null, tamat: { kos: 0 } }[cara]; if (!X) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (X.ap && (Number(p.ap) || 0) < X.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    if (!bolehBayar(p, st, X.kos)) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; } bayar(p, st, X.kos, patch);
    if (cara === 'tebat') { st.tebat[x.id] = idx(p) + C.TEBAT.bulan; } st.pulih = null;
    var bocor = cara === 'siasat' && ((o && o.rng) || Math.random)() < C.SIASAT.bocor, r = simpan(st, cara === 'siasat' ? Object.assign({ ap: -X.ap }, bocor ? { reputasi: C.SIASAT.reputasi } : {}) : {}, null, patch); if (r && r.ok && X.pop) { lpop(X.pop); }
    if (r && r.ok && cara === 'siasat') { var IGk = modul('MyPolitikIntegriti', 'integriti.js'); if (IGk && IGk.ubahSkor) { IGk.ubahSkor(C.SIASAT.integriti, 'Suruhanjaya siasatan rusuhan'); } return hasil(r, bocor ? 'Suruhanjaya mendedahkan kelemahan kerajaan. Integriti +4, Reputasi −3.' : 'Suruhanjaya siasatan ditubuhkan. Integriti +4.'); }
    if (cara === 'peniaga') { return hasil(r, 'Peniaga yang rugi dibantu. Populariti +4.'); }
    return hasil(r, cara === 'tebat' ? 'Projek pencegahan dimulakan. Risiko krisis yang sama berkurang separuh selama 3 tahun.' : cara === 'baiki' ? 'Sekolah dan klinik dibaiki. Populariti +3.' : 'Kes ditutup.');
  }
  function gred(puncak, tempoh, belanja) { var s = 100 - Math.max(0, puncak - 45) * 0.6 - (tempoh - 1) * 6 - Math.max(0, belanja - 1) * 6; return CONFIG.GRED.filter(function (g) { return s >= g[1]; })[0]; }

  /** v17.01: mulakan krisis terus pada fasa Kabinet (rusuhan daripada kemarahan rakyat). Mengubah st. */
  function cetus(p, st, id, r, tahap) {
    var k = cari(id), a = { id: id, negeri: k.negeri ? k.negeri[Math.floor(r() * k.negeri.length)] : '', fasa: 'kabinet', tahap: Math.round(tahap), mula: idx(p), belanja: 0, guna: {}, kejutSudah: [] }; a.sej = [a.tahap]; a.puncak = a.tahap; st.aktif = a; st.dana = r1(Math.max(st.dana, CONFIG.DANA_KRISIS)); return st;
  }
  function pilihKrisis(p, st, r) {
    var b = parseInt(p.bulan, 10), ini = idx(p), akhir = st.rekod.length ? st.rekod[st.rekod.length - 1].id : '';
    var w = KRISIS.map(function (k) { return k.id === akhir || (k.id === 'rusuhan' && adalahPM(p)) ? 0 : k.berat * (k.musim ? (k.musim.indexOf(b) >= 0 ? 1.6 : 0.2) : 1) * ((st.tebat[k.id] || 0) > ini ? CONFIG.TEBAT.faktor : 1); });
    var j = w.reduce(function (x, y) { return x + y; }, 0) * r(); for (var i = 0; i < w.length; i++) { j -= w[i]; if (j < 0) { return KRISIS[i]; } } return KRISIS[0];
  }
  function prosesBulan(o) {
    o = o || {}; var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; }
    var C = CONFIG, st = ambil(p), ini = idx(p), r = o.rng || Sv.rngBerbenih(String(p.id) + '|krisisneg|' + ini), pm = adalahPM(p), a = st.aktif, kes = {}, pop = 0, patch = {}, lg = null, P = PRU(), kempen = !!(P && P.getPRU && P.getPRU(p).aktif), m;
    function kata(t, penting) { ev.push({ jenis: penting ? 'krisis_negara_mula' : 'krisis_negara', mesej: t }); }
    if (parseInt(p.bulan, 10) === 1 && st.danaTahun !== p.tahun) { st.dana = C.DANA; st.danaTahun = p.tahun; }
    if (!a) {
      if (!kempen && !st.pulih && ini - st.akhir >= C.JEDA && r() < C.PELUANG) {
        var k0 = o.id ? cari(o.id) : pilihKrisis(p, st, r), nt = st.tebat[k0.id] > ini ? -12 : 0;
        a = st.aktif = { id: k0.id, negeri: k0.negeri ? k0.negeri[Math.floor(r() * k0.negeri.length)] : '', fasa: 'amaran', tahap: 6 + Math.round(k0.awal[0] + r() * (k0.awal[1] - k0.awal[0])) + nt, mula: ini, belanja: 0, sej: [], palsu: r() < C.PALSU, guna: {}, kejutSudah: [] }; a.puncak = a.tahap;
        if (pm) { kata(k0.ikon + ' Amaran awal: ' + k0.nama + (a.negeri ? ' (' + a.negeri + ')' : '') + '. Beri arahan di Pejabat PM.', true); }
      } else { if (parseInt(p.bulan, 10) === 1 && (p.krisisNegara || pm)) { simpan(st, {}); } return { peristiwa: ev }; }
    } else {
      var k = cari(a.id), nm = k.nama + (a.negeri ? ' di ' + a.negeri : '');
      if (a.fasa === 'amaran') {
        if (a.palsu) { if (pm) { kata('Amaran ' + k.nama + ' tidak menjadi krisis.' + (a.arahan === 'sedia' ? ' Persediaan anda dipuji: Reputasi +1.' : '')); if (a.arahan === 'sedia') { kes.reputasi = 1; } } st.aktif = null; st.akhir = ini - 5; }
        else { a.fasa = 'kabinet'; a.mula = ini; st.dana = r1(Math.max(st.dana, CONFIG.DANA_KRISIS)); a.sej = [a.tahap]; a.puncak = a.tahap; lg = { tindakan: 'krisis_neg_mula', nama: 'Krisis bermula: ' + k.nama + (a.negeri ? ' | ' + a.negeri : ''), peringkat: 'ahli' };
          var pr = peranan(p, k); kata(k.ikon + ' Krisis Negara: ' + nm + '.' + (pr === 'pm' ? ' Panggil Mesyuarat Kabinet.' : pr ? ' Lihat peranan anda di tab Tindakan.' : ' Kerajaan sedang bertindak.'), !!pr); }
      } else {
        if (a.kejutan) { a.potong = (a.potong || 0) - C.KEJUT_ABAI; kata('Kejutan krisis diabaikan: tahap +' + C.KEJUT_ABAI + '.'); a.kejutan = null; }
        if (!pm) { a.potong = (a.potong || 0) + C.NPC[0] + r() * (C.NPC[1] - C.NPC[0]); }
        (a.vaksin || []).forEach(function (v) { if (v.i <= ini) { a.potong = (a.potong || 0) + v.n; } }); a.vaksin = (a.vaksin || []).filter(function (v) { return v.i > ini; });
        var lama = a.tahap; a.tahap = jangka(a); a.potong = 0; a.puncak = Math.max(a.puncak, a.tahap); a.sej = (a.sej || []).concat([a.tahap]).slice(-12);
        if (pm && a.popTangguh) { pop += a.popTangguh; a.popTangguh = 0; }
        var tp = ini - a.mula;
        if (a.id === 'wabak' && a.tahap < C.TAMAT && !a.gelombang && r() < GEL2.peluang) {   // v17.01
          a.gelombang = 2; a.tahap = GEL2.tahap[0] + Math.round(r() * (GEL2.tahap[1] - GEL2.tahap[0])); a.sej = [a.tahap]; a.puncak = Math.max(a.puncak, a.tahap); a.guna = {}; a.kejutSudah = []; a.kritikal = 0; kata('🦠 Wabak merebak semula: gelombang kedua bermula.', !!peranan(p, k));
        } else if (a.tahap < C.TAMAT || tp >= (a.gelombang ? GEL2.maks : C.MAKS_BULAN)) {
          var g = a.tahap >= C.TAMAT ? C.GRED[C.GRED.length - 1] : gred(a.puncak, tp, a.belanja || 0), rk = { id: a.id, negeri: a.negeri, tahun: p.tahun, bulan: p.bulan, gred: g[0], tempoh: tp, belanja: a.belanja || 0, puncak: a.puncak, pm: pm };
          st.aktif = null; st.akhir = ini; lg = { tindakan: 'krisis_neg_tamat', nama: 'Krisis tamat: ' + k.nama + (a.negeri ? ' | ' + a.negeri : ''), peringkat: 'ahli' };
          if (pm) { st.rekod = st.rekod.concat([rk]).slice(-20); st.pulih = Object.assign({ pop: g[2], rep: g[3] }, rk); pop += g[2]; if (g[3]) { kes.reputasi = g[3]; } kata('✅ Krisis tamat: ' + nm + '. Gred pengurusan ' + g[0] + '.'); }
          else { kata('✅ Krisis tamat: ' + nm + '.'); }
        } else {
          if (pm) {
            var ar = aras(a.tahap); pop += C.POP[ar]; a.kritikal = ar === 3 ? (a.kritikal || 0) + 1 : 0;
            var M = PMm(); if (ar === 3 && M) { m = M.getPM(p); m.cabinetStability = clamp(m.cabinetStability + C.STABIL_KRITIKAL, 0, 100); if (a.kritikal >= C.GOYAH_BULAN) { m.goyah += C.GOYAH; kata('Krisis terlalu lama kritikal: ' + C.GOYAH + ' lagi MP goyah.'); } patch.pm = m; }
            if (a.kejutSudah.length < C.KEJUT_MAKS && r() < C.KEJUTAN) { var kj = [0, 1, 2].filter(function (i) { return a.kejutSudah.indexOf(i) < 0; }), pk = kj[Math.floor(r() * kj.length)]; a.kejutan = { i: pk }; a.kejutSudah.push(pk); kata('⚡ Kejutan krisis: ' + KAT[k.kat].kejutan[pk][1] + '.'); }
            kata('Krisis ' + k.nama + ': tahap ' + lama + ' → ' + a.tahap + '.');
          }
        }
      }
    }
    var rs = simpan(st, kes, lg, patch); if (rs && rs.ok && pm) { lpop(pop); }
    return { peristiwa: ev };
  }
  /** Sumbangan kepada sasaran krisis nasional (js/pm.js). */
  function tekanan(p) { var a = p && p.krisisNegara && p.krisisNegara.aktif; return a && a.fasa !== 'amaran' ? Math.round(a.tahap * 0.5) : 0; }

  return { CONFIG: CONFIG, KRISIS: KRISIS, KAT: KAT, LABEL: LABEL, cari: cari, aras: aras, gred: gred, ambil: ambil, peranan: peranan, keadaan: keadaan, bolehBayar: bolehBayar, bayar: bayar, cetus: cetus, GEL2: GEL2, arahan: arahan, mesyuarat: mesyuarat, jawabKejutan: jawabKejutan, bertindak: bertindak, pulihkan: pulihkan, prosesBulan: prosesBulan, tekanan: tekanan };
});
/* js/darurat.js */
;/* ==========================================================================
   Nusa Politik — js/darurat.js   (v17.01, maklum balas baris 345, mockup v16-rusuhan-darurat dipersetujui)
   Kemarahan rakyat → rusuhan, dan darurat yang bersambung dengan Krisis Negara (js/krisis-negara.js). Pemain PM.
     1. Kemarahan rakyat (0-100): harga barang, janji tidak ditunaikan, prestasi menteri dan persepsi, populariti rendah, krisis yang lama. 65 ke atas dua bulan berturut-turut: rusuhan boleh bermula.
     2. Sebelum merebak: jumpa wakil penunjuk perasaan atau bantuan segera, sekali sebulan.
     3. Darurat: tahap krisis 80 ke atas; negeri terjejas (3 bulan) atau seluruh negara (6 bulan); peluang ikut Hubungan Istana. Boleh dilanjutkan atau ditamatkan awal.
     4. Semasa darurat: tiga langkah setiap Mesyuarat Kabinet. Seluruh negara: Dewan digantung, PRU dan PRK ditangguh (p.pm.daruratHingga, dibaca pm.js, dewan.js, pembubaran.js, pru.js, prk.js).
   State p.darurat = { marah, sebab:{ harga, janji, skandal, popular, krisis }, panas:n, tindakI, jenis:'negeri'|'negara'|'', negeri, mula, hingga, lanjut:n, tolakI, akhir }
   ANDAIAN: semua faktor, peluang dan tempoh ialah angka permainan. Punca rusuhan hanya ekonomi dan politik. Tiada kejadian sebenar. Istana dipaparkan sebagai teks sahaja.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikDarurat = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KN() { return modul('MyPolitikKrisisNegara', 'krisis-negara.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PM() { return modul('MyPolitikPM', 'pm.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function num(v, d) { return isFinite(Number(v)) && v !== null && v !== undefined ? Number(v) : d; }
  function cuba(f, d) { try { return f(); } catch (e) { return d; } }

  var CONFIG = {
    AMARAN: 45, LETUS: 65, PANAS: 2, PELUANG: 0.5, GERAK: 0.35, REDA: 20,
    JUMPA: { ap: 1, marah: -15 }, BANTU: { kos: 0.4, marah: -20 },
    MIN: 80, JENIS: { negeri: { bulan: 3, ap: 2, laras: 0, pop: -1, luar: -1 }, negara: { bulan: 6, ap: 4, laras: -10, pop: -2, luar: -3 } },
    LANGKAH: 3, LANJUT: { bulan: 3, ap: 2, laras: -15, maks: 2 }, AWAL: { reputasi: 3 }, JEDA: 12, JEDA_TOLAK: 2
  };
  var SEBAB = { harga: 'Harga barang naik', janji: 'Janji tidak ditunaikan', skandal: 'Prestasi dan skandal menteri', popular: 'Populariti kerajaan rendah', krisis: 'Krisis belum selesai' };

  function ambil(p) { var x = p && p.darurat && typeof p.darurat === 'object' ? JSON.parse(JSON.stringify(p.darurat)) : {}; x.marah = clamp(Math.round(num(x.marah, 0)), 0, 100); x.panas = num(x.panas, 0); x.jenis = x.jenis || ''; return x; }
  function pm(p) { return !!(p && !p.tamat && PM() && PM().isPrimeMinister(p)); }
  function aktif(p) { var x = p && p.darurat; return !!(x && x.jenis && num(x.hingga, 0) > idx(p)); }
  function langkahMaks(p) { return aktif(p) ? CONFIG.LANGKAH : 2; }
  function simpan(x, kes, nama, patch, main) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ darurat: x }, patch || {}), log: nama ? { tindakan: 'darurat', nama: nama, peringkat: 'pusat' } : undefined }); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }

  /** Punca kemarahan semasa: { harga, janji, skandal, popular, krisis } (mata). */
  function punca(p) {
    var o = {}, k = cuba(function () { return KB().getKabinet(p); }, {}) || {}, pop = num(k.popularitiNasional, 50), a = p.krisisNegara && p.krisisNegara.aktif, kn = a && a.fasa !== 'amaran' ? KN().cari(a.id) : null, m = PRU().getPRU(p).manifesto;
    o.harga = p.mof && typeof p.mof.inflationRate === 'number' ? clamp((p.mof.inflationRate - 3) * 10, 0, 30) : kn && /^(ekonomi|luar)$/.test(kn.kat) ? clamp(a.tahap * 0.35, 0, 30) : 0;
    o.janji = m && m.dinilai && m.hasil ? clamp(num(m.hasil.ingkar, 0) * 9, 0, 27) : 0;
    var lemah = cuba(function () { return modul('MyPolitikRapor', 'rapor.js').menteri(p).filter(function (z) { return z.skor < 30; }).length; }, 0), ps = cuba(function () { return num(modul('MyPolitikMedia', 'media.js').getMedia(p).persepsi, 0); }, 0);
    o.skandal = clamp(lemah * 6 + Math.max(0, ps - 50) / 3, 0, 26); o.popular = clamp((45 - pop) * 0.9, 0, 32); o.krisis = kn && kn.id !== 'rusuhan' && a.tahap >= 55 ? 10 : 0;
    Object.keys(o).forEach(function (f) { o[f] = Math.round(o[f]); }); return o;
  }
  function jumlah(o) { return clamp(Object.keys(o).reduce(function (n, f) { return n + o[f]; }, 0), 0, 100); }

  /* ---------- sebelum merebak ---------- */
  function semakReda(p, cara) {
    var x = ambil(p); if (!pm(p)) { return 'Hanya Perdana Menteri.'; } if (x.marah < CONFIG.AMARAN) { return 'Keadaan terkawal.'; } if (x.tindakI === idx(p)) { return 'Sekali sebulan sahaja.'; }
    if (cara === 'jumpa') { return (Number(p.ap) || 0) < CONFIG.JUMPA.ap ? 'AP tidak mencukupi.' : ''; } if (cara === 'bantu') { return KN().bolehBayar(p, KN().ambil(p), CONFIG.BANTU.kos) ? '' : 'Dana tidak mencukupi.'; } return cara === 'biar' ? '' : 'Pilihan tidak sah.';
  }
  function reda(cara) {
    var p = S().loadPlayer(), e = semakReda(p, cara); if (e) { return gagal(e); } var x = ambil(p), kes = {}, patch = {}, n = cara === 'jumpa' ? CONFIG.JUMPA.marah : cara === 'bantu' ? CONFIG.BANTU.marah : 0; x.tindakI = idx(p); x.marah = clamp(x.marah + n, 0, 100);
    if (cara === 'jumpa') { kes.ap = -CONFIG.JUMPA.ap; } if (cara === 'bantu') { var st = KN().ambil(p); KN().bayar(p, st, CONFIG.BANTU.kos, patch); patch.krisisNegara = st; }
    var h = simpan(x, kes, cara === 'biar' ? null : cara === 'jumpa' ? 'Jumpa wakil penunjuk perasaan' : 'Bantuan segera diumumkan', patch, cara === 'jumpa'); return h.ok ? { ok: true, mesej: n ? 'Kemarahan rakyat −' + Math.abs(n) + '.' : 'Anda memilih untuk menunggu.' } : gagal(h);
  }

  /* ---------- darurat ---------- */
  function hub(p) { return p.ppm ? cuba(function () { return num(modul('MyPolitikPejabatPM', 'pejabat-pm.js').getPPM(p).istana.hub, 60); }, 60) : 60; }
  function tahap(p) { var a = p.krisisNegara && p.krisisNegara.aktif; return a && a.fasa !== 'amaran' ? num(a.tahap, 0) : 0; }
  function peluang(p, jenis, lanjut) { var x = ambil(p); return clamp(Math.round(hub(p) - 5 + (tahap(p) - CONFIG.MIN) / 2 + CONFIG.JENIS[jenis].laras + (lanjut ? CONFIG.LANJUT.laras * (num(x.lanjut, 0) + 1) : 0)), 5, 95); }
  function semakMohon(p, jenis) {
    var x = ambil(p), J = CONFIG.JENIS[jenis], a = p.krisisNegara && p.krisisNegara.aktif, pr = PRU().getPRU(p); if (!pm(p)) { return 'Hanya Perdana Menteri.'; } if (!J) { return 'Pilihan tidak sah.'; } if (aktif(p) || PM().daruratAktif(p)) { return 'Darurat sedang berkuat kuasa.'; } if (pr.aktif) { return 'Pilihan raya sedang berjalan.'; }
    if (tahap(p) < CONFIG.MIN) { return 'Tahap krisis mesti 80 ke atas.'; } if (jenis === 'negeri' && !(a && a.negeri)) { return 'Krisis ini melibatkan seluruh negara.'; } if (x.akhir && idx(p) - x.akhir < CONFIG.JEDA) { return 'Tunggu 12 bulan selepas darurat lalu.'; } if (x.tolakI && idx(p) - x.tolakI < CONFIG.JEDA_TOLAK) { return 'Permohonan lalu ditolak. Cuba lagi selepas 2 bulan.'; }
    return (Number(p.ap) || 0) < J.ap ? 'AP tidak mencukupi.' : '';
  }
  function pmPatch(p, hingga) { var m = PM().getPM(p); m.daruratHingga = hingga; return { pm: m }; }
  function mohon(jenis, o) {
    var p = S().loadPlayer(), e = semakMohon(p, jenis); if (e) { return gagal(e); } var x = ambil(p), J = CONFIG.JENIS[jenis], ya = ((o && o.rng) || Math.random)() * 100 < peluang(p, jenis), h;
    if (!ya) { x.tolakI = idx(p); h = simpan(x, { ap: -J.ap, reputasi: -1 }, 'Permohonan darurat tidak diperkenan', {}, true); return h.ok ? { ok: true, jaya: false, mesej: 'Istana tidak memperkenan permohonan darurat. Reputasi −1.' } : gagal(h); }
    x.jenis = jenis; x.negeri = jenis === 'negeri' ? p.krisisNegara.aktif.negeri : ''; x.mula = idx(p); x.hingga = idx(p) + J.bulan; x.lanjut = 0; delete x.tolakI;
    h = simpan(x, { ap: -J.ap }, 'Darurat diisytihar', jenis === 'negara' ? pmPatch(p, x.hingga) : {}, true); return h.ok ? { ok: true, jaya: true, mesej: 'Darurat diperkenan selama ' + J.bulan + ' bulan. Tiga langkah boleh diambil dalam setiap Mesyuarat Kabinet.' } : gagal(h);
  }
  function semakLanjut(p) { var x = ambil(p); return !pm(p) ? 'Hanya Perdana Menteri.' : !aktif(p) ? 'Tiada darurat.' : num(x.lanjut, 0) >= CONFIG.LANJUT.maks ? 'Sudah dilanjutkan dua kali.' : x.lanjutI === idx(p) ? 'Sekali sebulan sahaja.' : tahap(p) < 30 ? 'Krisis sudah reda.' : (Number(p.ap) || 0) < CONFIG.LANJUT.ap ? 'AP tidak mencukupi.' : ''; }
  function lanjutkan(o) {
    var p = S().loadPlayer(), e = semakLanjut(p); if (e) { return gagal(e); } var x = ambil(p), ya = ((o && o.rng) || Math.random)() * 100 < peluang(p, x.jenis, true), patch = {}; x.lanjutI = idx(p); if (ya) { x.hingga += CONFIG.LANJUT.bulan; x.lanjut = num(x.lanjut, 0) + 1; if (x.jenis === 'negara') { patch = pmPatch(p, x.hingga); } }
    var h = simpan(x, { ap: -CONFIG.LANJUT.ap }, ya ? 'Darurat dilanjutkan' : 'Pelanjutan darurat tidak diperkenan', patch, true); return h.ok ? { ok: true, jaya: ya, mesej: ya ? 'Darurat dilanjutkan 3 bulan.' : 'Istana tidak memperkenan pelanjutan darurat.' } : gagal(h);
  }
  function tutup(x, p) { x.akhir = idx(p); x.jenis = ''; x.negeri = ''; x.hingga = 0; return x; }
  function tamatkan() {
    var p = S().loadPlayer(); if (!pm(p) || !aktif(p)) { return gagal('Tiada darurat.'); } var x = ambil(p), patch = x.jenis === 'negara' ? pmPatch(p, 0) : {}; tutup(x, p);
    var h = simpan(x, { reputasi: CONFIG.AWAL.reputasi }, 'Darurat ditamatkan awal', patch); return h.ok ? { ok: true, mesej: 'Darurat ditamatkan lebih awal. Reputasi +' + CONFIG.AWAL.reputasi + '.' } : gagal(h);
  }

  /* ---------- bulanan (calendar.js, selepas krisis-negara.js) ---------- */
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat || (!pm(p) && !p.darurat)) { return { peristiwa: ev }; }
    var x = ambil(p), i = idx(p), kes = {}, patch = {}, r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|darurat|' + i), J;
    if (!pm(p)) { if (x.jenis || x.marah) { simpan({ marah: 0, akhir: x.jenis ? i : x.akhir }, {}); } return { peristiwa: ev }; }
    if (x.jenis) {
      if (num(x.hingga, 0) <= i) { tutup(x, p); ev.push({ jenis: 'krisis_negara', mesej: 'Tempoh darurat tamat.' }); }
      else {
        J = CONFIG.JENIS[x.jenis]; if (KB().laras) { KB().laras({ pop: J.pop }); }
        if (p.kln && typeof p.kln.diplomaticStanding === 'number') { patch.kln = Object.assign({}, p.kln, { diplomaticStanding: clamp(p.kln.diplomaticStanding + J.luar, 0, 100) }); } else if (x.jenis === 'negara') { kes.reputasi = -1; }
        ev.push({ jenis: 'krisis_negara', mesej: 'Darurat: baki ' + (x.hingga - i) + ' bulan. Populariti ' + J.pop + '.' });
      }
    }
    var s = punca(p), t = jumlah(s); x.sebab = s; x.marah = clamp(Math.round(x.marah + (t - x.marah) * CONFIG.GERAK), 0, 100); if (x.marah >= CONFIG.LETUS) { x.panas++; } else { x.panas = 0; }
    var st = KN().ambil(p), sibuk = st.aktif || st.pulih || PRU().getPRU(p).aktif || x.jenis;
    if (x.panas >= CONFIG.PANAS && !sibuk && r() < CONFIG.PELUANG) {
      KN().cetus(p, st, 'rusuhan', r, clamp(x.marah - 6, 50, 75)); patch.krisisNegara = st; x.panas = 0; x.marah = CONFIG.REDA;
      ev.push({ jenis: 'krisis_negara_mula', mesej: '🔥 Krisis Negara: Rusuhan di ' + st.aktif.negeri + '. Panggil Mesyuarat Kabinet.' });
    } else if (x.marah >= CONFIG.AMARAN && !st.aktif && x.amaranI !== i) { if (!x.amaranI || i - x.amaranI >= 6) { x.amaranI = i; ev.push({ jenis: 'krisis_negara_mula', mesej: '📢 Bantahan di bandar besar. Kemarahan rakyat ' + x.marah + '%. Bertindak di Pejabat PM.' }); } }
    simpan(x, kes, null, patch); return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!pm(p)) { return null; } var x = ambil(p), a = p.krisisNegara && p.krisisNegara.aktif, on = aktif(p);
    return { marah: x.marah, amaran: x.marah >= CONFIG.AMARAN && !(a && a.id === 'rusuhan'), sebab: Object.keys(SEBAB).map(function (f) { return { id: f, nama: SEBAB[f], n: num(x.sebab && x.sebab[f], 0) }; }).filter(function (z) { return z.n > 0; }).sort(function (b, c) { return c.n - b.n; }), sudah: x.tindakI === idx(p), reda: { jumpa: semakReda(p, 'jumpa'), bantu: semakReda(p, 'bantu') },
      tahap: tahap(p), hub: hub(p), boleh: tahap(p) >= CONFIG.MIN && !on, negeri: x.negeri || (a && a.negeri) || '', mohon: { negeri: semakMohon(p, 'negeri'), negara: semakMohon(p, 'negara') }, peluang: { negeri: peluang(p, 'negeri'), negara: peluang(p, 'negara') },
      aktif: on ? { jenis: x.jenis, baki: x.hingga - idx(p), lanjut: semakLanjut(p), peluang: peluang(p, x.jenis, true) } : null, luar: !!(p.kln && typeof p.kln.diplomaticStanding === 'number') };
  }
  return { CONFIG: CONFIG, SEBAB: SEBAB, keadaan: keadaan, punca: punca, aktif: aktif, langkahMaks: langkahMaks, semakReda: semakReda, reda: reda, peluang: peluang, semakMohon: semakMohon, mohon: mohon, lanjutkan: lanjutkan, tamatkan: tamatkan, prosesBulan: prosesBulan };
});
/* js/darurat-ui.js */
;/* ==========================================================================
   Nusa Politik — js/darurat-ui.js   (v17.01)
   Kemarahan rakyat dan darurat: bahagian dalam kad Krisis Negara (js/krisis-negara-ui.js). Logik dalam js/darurat.js. Istana: teks sahaja.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikDarurat, D = W.document; if (!M) { return; }
  var esc = W.NusaAsas.esc;
  function op(a, ikon, nama, ket, kesan, sebab) { return '<button type="button" class="kn-o" data-drt="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b>' + ket.concat(sebab ? [sebab] : []).filter(Boolean).map(function (x) { return '<small>' + esc(x) + '</small>'; }).join('') + '</span>' + (kesan ? '<em>' + esc(kesan) + '</em>' : '') + '</button>'; }
  var kv = W.NusaAsas.kv;
  function bar(l, n, c) { return '<div><div class="kn-m"><span>' + l + '</span><span>' + n + '%</span></div><div class="kn-b"><i class="a' + c + '" style="width:' + n + '%"></i></div></div>'; }
  function marah(k) {
    var C = M.CONFIG, h = '<div class="kn-h"><i aria-hidden="true">📢</i><div><b>Bantahan di bandar besar</b><small>Kemarahan rakyat terkumpul. Rusuhan boleh bermula pada 65%.</small></div></div>' + bar('Kemarahan rakyat', k.marah, k.marah >= C.LETUS ? 3 : k.marah >= C.AMARAN ? 2 : 1) + '<div>' + k.sebab.map(function (z) { return kv(z.nama, '+' + z.n); }).join('') + '</div>';
    if (k.sudah) { return h + '<p class="note">✅ Anda sudah bertindak bulan ini.</p>'; }
    return h + '<h4>Sebelum merebak</h4><div>' + op('reda:jumpa', '🎙️', 'Jumpa wakil penunjuk perasaan', ['1 AP'], 'Kemarahan ' + '−15', k.reda.jumpa) + op('reda:bantu', '💵', 'Umum bantuan segera', ['RM 0.4 bilion'], 'Kemarahan ' + '−20', k.reda.bantu) + op('reda:biar', '🙈', 'Biarkan', ['Mungkin reda sendiri'], '') + '</div>';
  }
  function darurat(k) {
    var J = M.CONFIG.JENIS, a = k.aktif, h;
    if (a) {
      h = '<div data-drt-aktif><h4>⏳ <span>' + (a.jenis === 'negara' ? 'Darurat seluruh negara' : 'Darurat negeri terjejas') + '</span></h4>' + kv('Baki', a.baki + ' bulan') + (a.jenis === 'negeri' && k.negeri ? kv('Negeri', '<span>' + esc(k.negeri) + '</span>') : '') + kv('Langkah krisis', '3 setiap mesyuarat') + (a.jenis === 'negara' ? kv('Dewan Rakyat', 'Digantung') + kv('PRU dan PRK', 'Ditangguh') : '') + kv('Populariti', '−' + Math.abs(J[a.jenis].pop) + ' sebulan') + (k.luar ? kv('Kedudukan diplomatik', '−' + Math.abs(J[a.jenis].luar) + ' sebulan') : a.jenis === 'negara' ? kv('Reputasi', '−1 sebulan') : '');
      return h + '<div>' + op('tamat', '🔓', 'Tamatkan awal', ['Percuma'], 'Reputasi +3') + op('lanjut', '🔁', 'Lanjutkan 3 bulan', ['2 AP', 'Peluang ' + a.peluang + '%'], '', a.lanjut) + '</div></div>';
    }
    return '<div data-drt-mohon><h4>🛑 <span>Permohonan darurat</span></h4><p>Pilihan terakhir. Perdana Menteri menasihati, Istana mempertimbangkan.</p>' + bar('Hubungan Istana', k.hub, 0) + '<div>' + op('mohon:negeri', '📜', 'Darurat negeri terjejas', ['3 bulan · 2 AP', 'Peluang ' + k.peluang.negeri + '%'], '', k.mohon.negeri) + op('mohon:negara', '🇲🇾', 'Darurat seluruh negara', ['6 bulan · 4 AP', 'Peluang ' + k.peluang.negara + '%', 'Dewan digantung, PRU dan PRK ditangguh'], '', k.mohon.negara) + '</div></div>';
  }
  /** Bahagian tambahan bagi PM dalam kad krisis. krisis = ada krisis aktif bukan amaran. */
  function bahagian(p) { var k = M.keadaan(p); if (!k) { return ''; } return (k.aktif || k.boleh ? darurat(k) : '') + (k.amaran ? '<div class="kn" data-drt-marah>' + marah(k) + '</div>' : ''); }
  function perlu(p) { var k = M.keadaan(p); return !!k && (k.amaran || !!k.aktif || k.boleh); }
  function bil(p) { var k = M.keadaan(p); return k && k.amaran && !k.sudah ? 1 : 0; }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-drt]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-drt').split(':'), U = W.NusaUI || {}, r;
    if (a[0] === 'mohon' && U.modal) { var ok = await U.modal({ tajuk: 'Mohon darurat?', isi: '<p>Kuasa kerajaan bertambah, tetapi Populariti turun setiap bulan. AP digunakan walaupun permohonan ditolak.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Mohon', nilai: true, kelas: 'btn--primary' }] }); if (!ok) { return; } }
    r = a[0] === 'reda' ? M.reda(a[1]) : a[0] === 'mohon' ? M.mohon(a[1]) : a[0] === 'lanjut' ? M.lanjutkan() : M.tamatkan(); if (U.toast) { U.toast(r.ok ? r.mesej : r.ralat, r.ok && r.jaya !== false ? 'ok' : 'ralat'); } if (U.render) { U.render(); }
  });
  W.NusaDaruratUI = { bahagian: bahagian, perlu: perlu, bil: bil };
})(window);
/* js/krisis-negara-ui.js */
;/* ==========================================================================
   Nusa Politik — js/krisis-negara-ui.js   (v16.33)
   Krisis Negara: kad tab Tindakan (semua peranan) dan sub-tab 🚨 Krisis dalam Pejabat PM. Logik dalam js/krisis-negara.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var K = W.MyPolitikKrisisNegara, D = W.document; if (!K) { return; }
  var pilih = [];
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function t(n) { return n > 0 ? '+' + n : n < 0 ? '−' + Math.abs(n) : '0'; }
  function rm(n) { return n ? 'RM ' + n.toFixed(1) + ' bilion' : 'Percuma'; }
  var CSS = '.kn{display:grid;gap:10px}.kn-h{display:flex;gap:10px;align-items:center}.kn-h>i{font-style:normal;font-size:1.7rem;line-height:1}.kn-h b{display:block;font-size:1.02rem;line-height:1.25}.kn-h small{font-size:.8rem;color:var(--text-muted)}' +
    '.kn-f{display:flex;gap:4px}.kn-f span{flex:1;border:2px solid var(--border);border-radius:8px;font-size:.7rem;font-weight:800;text-align:center;padding:4px 2px;background:#fff;color:#777}.kn-f .d{background:#dff3e6;color:#111}.kn-f .x{background:#111;color:#ffe45c}' +
    '.kn-m{display:flex;justify-content:space-between;font-weight:700;font-size:.86rem}.kn-b{height:13px;border:2px solid var(--border);border-radius:7px;background:#e8e5da;overflow:hidden;margin-top:3px}.kn-b i{display:block;height:100%;background:#159a50}.kn-b .a1{background:#f2b705}.kn-b .a2{background:#ef7d00}.kn-b .a3{background:#d3122a}' +
    '.kn-o{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:2px solid var(--border);border-radius:11px;padding:9px 11px;background:#fff;color:#111;font:inherit;cursor:pointer;margin-top:7px}html[data-skema="gelap"] .kn-o{background:#1B1F29;color:#F2F4F8}html[data-skema="gelap"] .kn-o small{color:#B9BFCE}html[data-skema="gelap"] .kn-o em{color:#5FD08F}html[data-skema="gelap"] .kn-o.on{background:#3A3320;color:#FFF3C4}.kn-o:first-child{margin-top:0}.kn-o>i{font-style:normal;font-size:1.2rem}.kn-o>span{flex:1;min-width:0;line-height:1.3}.kn-o b{display:block;font-size:.88rem}.kn-o small{font-size:.77rem;color:#444;display:block}.kn-o em{font-style:normal;font-weight:800;font-size:.88rem;color:#0e7a3e;white-space:nowrap}.kn-o.on{background:var(--pilih, #fff3b0);box-shadow:3px 3px 0 #111}.kn-o:disabled{opacity:.5;cursor:not-allowed}' +
    '.kn-g{display:flex;align-items:flex-end;gap:6px;height:64px}.kn-g i{flex:1;max-width:70px;border:2px solid var(--border);border-radius:6px 6px 0 0;background:#f2b705;color:#111;font-style:normal;font-size:.72rem;font-weight:800;text-align:center;min-height:18px}.kn-g i.j{background:#fff;border-style:dashed}.kn p{margin:0;font-size:.82rem}.kn h4{margin:4px 0 0;font-size:.95rem}.kn-gr{font-size:2rem;font-weight:800;line-height:1}';
  if (D && D.head && !D.getElementById('kn-css')) { var s = D.createElement('style'); s.id = 'kn-css'; s.textContent = CSS; D.head.appendChild(s); }

  function op(a, ikon, nama, ket, kesan, mati, on) { return '<button type="button" class="kn-o' + (on ? ' on' : '') + '" data-kn="' + a + '"' + (mati ? ' disabled' : '') + (on !== undefined ? ' aria-pressed="' + !!on + '"' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + esc(nama) + '</b>' + ket.map(function (x) { return '<small>' + esc(x) + '</small>'; }).join('') + '</span>' + (kesan ? '<em' + (/\+8$/.test(kesan) ? ' style="color:#c4161c"' : '') + '>' + esc(kesan) + '</em>' : '') + '</button>'; }
  function fasa(n) { return '<div class="kn-f">' + ['Amaran', 'Kabinet', 'Tindakan', 'Pulih'].map(function (x, i) { return '<span class="' + (i === n ? 'x' : i < n ? 'd' : '') + '">' + x + '</span>'; }).join('') + '</div>'; }
  function bar(a) { return '<div><div class="kn-m"><span>Tahap krisis: <span>' + a.label + '</span></span><span>' + a.tahap + ' / 100</span></div><div class="kn-b"><i class="a' + a.aras + '" style="width:' + a.tahap + '%"></i></div></div>'; }
  function kepala(a, kecil) { return '<div class="kn-h"><i aria-hidden="true">' + a.krisis.ikon + '</i><div><b>' + esc(a.krisis.nama) + '</b><small>' + kecil + (a.negeri ? ' · <span>' + esc(a.negeri) + '</span>' : '') + '</small></div></div>'; }
  var kv = W.NusaAsas.kv;

  function pm(r) { return pm0(r) + (W.NusaDaruratUI ? W.NusaDaruratUI.bahagian(W.MyPolitikSave.loadPlayer()) : ''); }   // v17.01
  function pm0(r) {
    var a = r.aktif, C = K.CONFIG, h = '';
    if (r.pulih && !a) {
      var x = r.pulih; return fasa(3) + '<div class="kn-h"><span class="kn-gr">' + x.gred + '</span><div><b>✅ Krisis tamat</b><small>' + esc(x.krisis.nama) + '</small></div></div><div>' + kv('Tempoh', x.tempoh + ' bulan') + kv('Belanja', rm(x.belanja)) + kv('Tahap tertinggi', x.puncak) + kv('Populariti', t(x.pop)) + kv('Reputasi', t(x.rep)) + '</div><h4>Pilih pemulihan</h4><div>' +
        (x.rusuhan ? op('pulih:siasat', '🔎', 'Suruhanjaya siasatan', ['2 AP', 'Kelemahan kerajaan mungkin terdedah'], 'Integriti +4', !x.siasatBoleh) + op('pulih:peniaga', '🏗️', 'Bantu peniaga yang rugi', [rm(C.PENIAGA.kos)], 'Populariti +4', !x.baikiBoleh) : '') + op('pulih:tebat', '🛡️', x.tebatNama, [rm(C.TEBAT.kos), 'Untuk krisis yang sama, 3 tahun'], 'Risiko −50%', !x.tebatBoleh) + (x.rusuhan ? '' : op('pulih:baiki', '🏫', 'Baiki sekolah dan klinik', [rm(C.BAIKI.kos)], 'Populariti +3', !x.baikiBoleh)) + op('pulih:tamat', '📁', 'Tutup kes', ['Percuma'], '') + '</div>';
    }
    if (!a) { return '<div class="kn-h"><i aria-hidden="true">🟢</i><div><b>Tiada krisis negara</b><small>Agensi akan memberi amaran awal jika ada risiko.</small></div></div>'; }
    if (a.fasa === 'amaran') {
      h = fasa(0) + kepala(a, 'Amaran awal') + '<p>“' + esc(a.krisis.amaran) + '”</p>' + kv('Jangkaan tahap', a.laporan && a.laporan.palsu ? 'Risiko rendah' : K.LABEL[a.jangkaAras]);
      if (a.arahan) { return h + '<p class="note">' + (a.arahan === 'sedia' ? 'Agensi sedang bersiap sedia. Tunggu bulan depan.' : 'Anda sedang memantau keadaan. Tunggu bulan depan.') + '</p>'; }
      return h + '<h4>Apa arahan anda?</h4><div>' + op('arah:sedia', '🚤', 'Bersedia awal', ['RM 0.2 bilion', '1 AP'], 'Tahap −15') + (a.laporan ? '' : op('arah:laporan', '📋', 'Minta laporan lanjut', ['1 AP', 'Tunjuk risiko sebenar'], '')) + op('arah:pantau', '👀', 'Pantau sahaja', ['Percuma'], '') + '</div>';
    }
    h = fasa(a.fasa === 'kabinet' ? 1 : 2) + kepala(a, '<span>Bulan</span> <span>' + a.bulanKe + '</span>') + bar(a);
    if (a.sej.length > 1 || a.sudahMesy) { h += '<div class="kn-g" role="img" aria-label="Tahap krisis setiap bulan">' + a.sej.slice(-5).map(function (n) { return '<i style="height:' + Math.max(28, n) + '%">' + n + '</i>'; }).join('') + '<i class="j" style="height:' + Math.max(28, a.jangka) + '%">' + a.jangka + '?</i></div><p class="note">Bar bergaris ialah jangkaan bulan depan.</p>'; }
    h += '<div>' + kv('Dana kecemasan', 'RM ' + r.dana.toFixed(1) + ' bilion') + '</div>';
    if (a.kejutan) { h += '<div class="banner banner--warn" role="alert"><strong>⚡ Kejutan: <span>' + esc(a.kejutan.nama) + '</span></strong><span>Tahap +12 jika diabaikan.</span></div><div>' + op('kejut:baiki', a.kejutan.ikon, 'Baiki segera', ['RM 0.3 bilion'], 'Tahap 0', !a.baikiBoleh) + op('kejut:negeri', '🏘️', 'Serah kepada kerajaan negeri', ['Hubungan negeri −5'], 'Tahap +8') + '</div>'; }
    if (a.kes) { h += '<div>' + (a.gelombang === 2 ? '<b>🦠 Gelombang kedua</b>' : '') + kv('Kes sebulan', a.kes.toLocaleString('en')) + kv('Katil hospital', a.katil + '% penuh') + '</div>'; }
    if (a.sudahMesy) { return h + '<p class="note">✅ Kabinet sudah bermesyuarat bulan ini. Kesan dikira pada akhir bulan.</p>'; }
    pilih = pilih.filter(function (i) { return a.langkah.some(function (l) { return l.id === i && !l.sebab; }); });
    h += '<h4>🏛️ Mesyuarat Kabinet</h4>' + a.kat.kata.map(function (q) { return '<p><b>' + esc(q[0]) + ':</b> <span>“' + esc(q[1]) + '”</span></p>'; }).join('') + '<div class="kn-m"><span>' + (a.pilihMaks === 3 ? 'Pilih sehingga tiga langkah' : 'Pilih dua langkah') + '</span><span>' + pilih.length + ' / ' + a.pilihMaks + '</span></div><div>' + a.langkah.map(function (l) {
      return op('langkah:' + l.id, l.ikon, l.nama, [rm(l.kos)].concat(l.pop ? ['Populariti ' + t(l.pop) + (l.id === 'media' ? ', kemudian −4' : '')] : [], l.rep ? ['Reputasi ' + t(l.rep)] : [], l.id === 'vaksin2' ? ['Kesan selepas 2 bulan'] : [], l.sebab ? [l.sebab] : []), 'Tahap ' + t(-l.turun), !!l.sebab, pilih.indexOf(l.id) >= 0); }).join('') + '</div>' +
      '<button type="button" class="btn btn--primary btn--block" data-kn="mesy"' + (pilih.length >= 2 ? '' : ' disabled') + '>Laksanakan (' + C.MESY_AP + ' AP)</button>';
    return h + '<p class="note">Langkah yang diulang kurang berkesan. Tahap naik setiap bulan, paling cepat dalam tiga bulan pertama.</p>';
  }
  function lain(r) {
    var a = r.aktif, h = kepala(a, '<span>Bulan</span> <span>' + a.bulanKe + '</span>') + bar(a);
    if (a.sudahWakil) { return h + '<p class="note">✅ Anda sudah bertindak bulan ini.</p>'; }
    var O = { menteri: [op('buat:cadang', '🗂️', 'Cadang langkah kepada PM', ['1 AP', '65% diterima'], 'Tadbir Urus +3')], mb: [op('buat:negeri', '🏠', 'Urus bantuan negeri', ['1 AP', 'RM 1,000'], 'Akar Umbi +3')], wakil: [op('buat:padang', '🤝', 'Turun padang', ['1 AP', 'RM 500'], 'Akar Umbi +3')],
      pembangkang: a.krisis.id === 'rusuhan' ? [op('buat:bantu', '🕊️', 'Seru bertenang', ['1 AP'], 'Reputasi +3'), op('buat:kritik', '📣', 'Sertai bantahan', ['1 AP', '30% risiko: Reputasi −4'], 'Akar Umbi +5')] : [op('buat:bantu', '🤝', 'Tawar kerjasama', ['1 AP'], 'Reputasi +2'), op('buat:kritik', '📣', 'Kritik kerajaan', ['1 AP', 'Persepsi Negatif +3'], 'Akar Umbi +3')] };
    return h + '<h4>' + { menteri: 'Peranan anda: Menteri', mb: 'Peranan anda: Ketua kerajaan negeri', wakil: 'Peranan anda: Wakil rakyat', pembangkang: 'Peranan anda: Pembangkang' }[a.peranan] + '</h4><div>' + (O[a.peranan] || []).join('') + '</div>';
  }
  /** Kad tab Tindakan: hanya apabila ada sesuatu untuk peranan pemain. */
  function kad(p) {
    try {
      var DR = W.NusaDaruratUI, dr = DR && p ? DR.perlu(p) : false; if (!p || ((!p.krisisNegara || !(p.krisisNegara.aktif || p.krisisNegara.pulih)) && !dr)) { return ''; }
      if (!p.krisisNegara || !(p.krisisNegara.aktif || p.krisisNegara.pulih)) { return '<section class="card isu-kad kn-kad" data-ss-t="Kemarahan rakyat" data-ss-k="Bertindak sekarang"><p class="isu-label">🚨 Krisis Negara</p><div class="kn">' + DR.bahagian(p) + '</div></section>'; }
      var r = K.keadaan(p), a = r.aktif; if (!r.pulih && (!a || !a.peranan || (a.peranan !== 'pm' && a.fasa === 'amaran'))) { return ''; }
      var kt = r.pulih && !a ? 'Pilih pemulihan' : a.peranan !== 'pm' ? 'Lihat peranan anda' : a.fasa === 'amaran' ? 'Amaran awal' : a.kejutan ? 'Ada kejutan' : a.sudahMesy ? 'Kabinet sudah bermesyuarat' : 'Panggil Mesyuarat Kabinet';
      return '<section class="card isu-kad kn-kad" data-ss-t="' + esc((a || r.pulih).krisis.nama) + '" data-ss-k="' + kt + '"><p class="isu-label">🚨 Krisis Negara</p><div class="kn">' + (r.pm ? pm(r) : lain(r)) + '</div></section>';
    } catch (e) { return ''; }
  }
  /** Sub-tab Pejabat PM. */
  function pejabat(p) {
    var r = K.keadaan(p), h = '<div class="kn">' + pm(r) + '</div>', l = r.rekod.slice().reverse();
    if (!r.aktif) { h += kv('Dana kecemasan', 'RM ' + r.dana.toFixed(1) + ' bilion'); }
    if (l.length) { h += '<h3 class="mof-h">📚 Rekod krisis</h3><table class="mof-bj"><thead><tr><th>Krisis</th><th>Tahun</th><th>Tempoh</th><th>Gred</th></tr></thead><tbody>' + l.slice(0, 8).map(function (x) { var k = K.cari(x.id); return '<tr><td>' + k.ikon + ' <span>' + esc(k.nama) + '</span></td><td>' + x.tahun + '</td><td>' + x.tempoh + ' bulan</td><td><b>' + x.gred + '</b></td></tr>'; }).join('') + '</tbody></table>'; }
    return h + '<p class="note">Dana kecemasan ditetapkan semula kepada RM 3.0 bilion setiap Januari. Semua krisis dan angka ialah rekaan permainan.</p>';
  }
  function bil(p) { var r = K.keadaan(p), a = r.aktif; if (W.NusaDaruratUI && W.NusaDaruratUI.bil(p)) { return 1; } return r.pulih || (a && (a.fasa === 'amaran' ? !a.arahan : !a.sudahMesy || a.kejutan)) ? 1 : 0; }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-kn]') : null; if (!b || b.disabled) { return; }
    var x = b.getAttribute('data-kn').split(':'), r = null;
    if (x[0] === 'langkah') { var i = pilih.indexOf(x[1]); if (i >= 0) { pilih.splice(i, 1); } else { pilih.push(x[1]); if (pilih.length > ((K.keadaan(W.MyPolitikSave.loadPlayer()).aktif || {}).pilihMaks || 2)) { pilih.shift(); } } }
    else if (x[0] === 'arah') { r = K.arahan(x[1]); } else if (x[0] === 'mesy') { r = K.mesyuarat(pilih); if (r.ok) { pilih = []; } } else if (x[0] === 'kejut') { r = K.jawabKejutan(x[1]); }
    else if (x[0] === 'buat') { r = K.bertindak(x[1]); } else if (x[0] === 'pulih') { r = K.pulihkan(x[1]); }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  W.NusaKrisisNegaraUI = { kad: kad, pejabat: pejabat, bil: bil };
})(window);
/* js/gps-parlimen.js */
;/* ==========================================================================
   Nusa Politik — js/gps-parlimen.js   (v16.34, maklum balas baris 110, mockup v16-gps-parlimen dipersetujui)
   Parti GPS di Parlimen (PBB, PRS, SUPP, PDP):
     1. Kuota 31 kerusi: PBB 14, SUPP 7, PRS 6, PDP 4 (pembahagian PRU15, 2022). PRS / SUPP / PDP: kerusi di luar kuota perlu dirunding
        dalam 12 bulan sebelum PRU (3 AP, sekali setiap PRU): kekal, tuntut (25% + Pengaruh GPS / 200) atau tukar kerusi. Penyandang sentiasa dibenarkan.
     2. Blok GPS di Dewan Rakyat (Ahli Parlimen): Hubungan dengan PM, Kuasa tawar-menawar dan tiga Tuntutan Sarawak (3 peringkat setiap satu).
     3. Jawatan persekutuan: kekosongan bahagian parti (Menteri 5, Timbalan Menteri 6 dalam GPS); mohon sekali setiap 6 bulan.
     4. Presiden parti: undi Majlis Tertinggi GPS ikut kerusi Parlimen (kekal / bersyarat / tarik sokongan).
   State p.gpsPL = { kitar, runding:{pilihan, jaya}, hub, tuntut:{jalan,hospital,ma63}, tuntutBulan, sokongPres, lobi, mohonIdx, bilPRU, undi:{idx, pujuk:{SUPP,..}} | null, undiAkhir }
   ANDAIAN: semua angka selain kuota PRU15 ialah angka permainan. GPS sentiasa dalam kerajaan persekutuan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikGPSParlimen = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function SW() { return modul('MyPolitikSarawak', 'sarawak.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function JW() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function hash(t) { var h = 7; t = String(t || ''); for (var i = 0; i < t.length; i++) { h = (h * 31 + t.charCodeAt(i)) >>> 0; } return h; }

  var PARTI = ['PBB', 'SUPP', 'PRS', 'PDP'];
  var CONFIG = {
    KUOTA: { PBB: 14, SUPP: 7, PRS: 6, PDP: 4 }, MENANG: { PBB: [13, 14], SUPP: [2, 4], PRS: [4, 6], PDP: [2, 3] }, JUMLAH: 31, DEWAN: 222,
    KERUSI: { SUPP: ['P.195', 'P.196', 'P.199', 'P.208', 'P.211', 'P.212', 'P.219'], PRS: ['P.202', 'P.203', 'P.209', 'P.210', 'P.214', 'P.216'], PDP: ['P.192', 'P.205', 'P.217', 'P.220'] },
    RUNDING: { ap: 3, bulan: 12, tukar: 0.4, gagalHub: -8, jayaPengaruh: 4 },
    HUB: 60, KUASA_ASAS: 25, PERINGKAT: 3, DESAK: { ap: 2, hub: -4, asas: 0.1 }, JUMPA: { ap: 1, myr: 1000, hub: 1 },
    SIAP: { jalan: { akarUmbi: 6, ip: 25, reputasi: 2 }, hospital: { akarUmbi: 6, ip: 25, reputasi: 2 }, ma63: { akarUmbi: 4, ip: 40, reputasi: 4 } },
    JAWATAN: { PBB: [3, 2], SUPP: [1, 1], PRS: [1, 2], PDP: [0, 1] }, MOHON: { jeda: 6, asas: 0.2, reputasi: 0.1, naib: 0.15, sokong: 0.15, lobi: 0.1, sokongAP: 1, lobiAP: 2, lobiMYR: 1500 }, TPM: { pangkat: 10.5, asas: 0.15, atas: 0.15, ip: 300, myr: 20000 },
    UNDI: { peluang: 0.08, jeda: 12, kekalHub: 6, syarat: 0.35, tarik: 0.05, pujuk: 0.12, pujukAP: 1, gagalHub: -10 }
  };
  var TUNTUT = { jalan: { ikon: '🛣️', nama: 'Jalan pedalaman' }, hospital: { ikon: '🏥', nama: 'Hospital dan klinik desa' }, ma63: { ikon: '⚖️', nama: 'Hak MA63' } };

  function gps(p) { var sb = p && p.sb ? modul('MyPolitikSoloBorneo', 'solo-borneo.js') : null; return !!(p && PARTI.indexOf(p.parti) >= 0 && !(sb && sb.solo(p))); }   // v17.12
  function rakan(p) { return gps(p) && p.parti !== 'PBB'; }
  function pemilik(kod) { for (var k in CONFIG.KERUSI) { if (CONFIG.KERUSI[k].indexOf(kod) >= 0) { return k; } } return 'PBB'; }
  function kerusi(p) { var m = SW() && SW().maklumatParlimen(p); return m && m.kod ? { kod: m.kod, nama: m.nama, pemilik: pemilik(m.kod) } : null; }
  function ambil(p) {
    var x = p && p.gpsPL && typeof p.gpsPL === 'object' ? JSON.parse(JSON.stringify(p.gpsPL)) : {}, t = x.tuntut || {};
    return { kitar: x.kitar || 0, runding: x.runding || null, hub: typeof x.hub === 'number' ? x.hub : CONFIG.HUB, tuntut: { jalan: t.jalan || 0, hospital: t.hospital || 0, ma63: t.ma63 || 0 }, tuntutBulan: x.tuntutBulan || 0,
      sokongPres: !!x.sokongPres, lobi: !!x.lobi, mohonIdx: typeof x.mohonIdx === 'number' ? x.mohonIdx : -99, undi: x.undi || null, undiAkhir: typeof x.undiAkhir === 'number' ? x.undiAkhir : -99, bilPRU: x.bilPRU || 0 };
  }
  function simpan(st, kes, nama, patch) { return S().applyEffects(kes || {}, { kiraTindakan: false, patch: Object.assign({ gpsPL: st }, patch || {}), log: nama ? { tindakan: 'gps_parlimen', nama: nama, peringkat: 'ahli' } : undefined }); }
  function jawab(r, m, x) { return r && r.ok ? Object.assign({ ok: true, mesej: m }, x || {}) : { ok: false, ralat: (r && r.ralat) || 'Gagal menyimpan.' }; }
  function rng(o, p, n) { return (o && o.rng) || S().rngBerbenih(String(p.id) + '|gpspl|' + n + '|' + idx(p)); }
  function mp(p) { var P = PRU(); return !!(P && P.pegang && P.pegang(p, 'MP')); }
  function presiden(p) { var P = PRU(); return !!(P && P.adalahPresiden && P.adalahPresiden(p)); }
  function cukup(p, ap, myr) { return (Number(p.ap) || 0) < ap ? 'AP tidak mencukupi.' : myr && (Number(p.myr) || 0) < myr ? 'Dana tidak mencukupi.' : ''; }

  /* ---------- 1. Kuota ---------- */
  function statusRunding(p) {
    if (!rakan(p)) { return null; }
    var pr = PRU().getPRU(p), st = ambil(p), kitar = parseInt(pr.tahunPRU, 10) || 0, pru = pr.jenisPBB === 'PRU', baki = kitar * 12 + (parseInt(pr.bulanPRU, 10) || 1) - idx(p), sudah = st.runding && st.kitar === kitar ? st.runding : null, k = kerusi(p);
    return { pru: pru, kitar: kitar, baki: baki, sudah: sudah, boleh: pru && !sudah && baki <= CONFIG.RUNDING.bulan && !(pr.aktif && pr.aktif.candidateType), kerusi: k, dalam: dalamKuota(p) };
  }
  function dalamKuota(p) {
    if (!rakan(p)) { return true; } var k = kerusi(p); if (!k || k.pemilik === p.parti || mp(p)) { return true; }
    var pr = PRU().getPRU(p), st = ambil(p); return !!(st.runding && st.runding.jaya && st.kitar === (parseInt(pr.tahunPRU, 10) || 0));
  }
  function sebabKuota(p) { if (!rakan(p) || dalamKuota(p)) { return ''; } return 'Kerusi Parlimen anda untuk parti GPS lain. Runding dahulu di tab Tindakan › Kerajaan'; }
  function peluangRunding(p, cara) { return cara === 'tuntut' ? SW().peluangTuntut(p) : cara === 'tukar' ? CONFIG.RUNDING.tukar : 1; }
  function runding(cara, o) {
    var p = S().loadPlayer(), s = statusRunding(p), C = CONFIG.RUNDING, st = ambil(p); if (!s) { return { ok: false, ralat: 'Hanya untuk PRS, SUPP dan PDP.' }; }
    if (['kekal', 'tuntut', 'tukar'].indexOf(cara) < 0 || (cara === 'tukar' && s.dalam)) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (s.sudah) { return { ok: false, ralat: 'Rundingan untuk PRU ini sudah selesai.' }; } if (!s.boleh) { return { ok: false, ralat: 'Rundingan dibuka 12 bulan sebelum PRU.' }; }
    var e = cukup(p, C.ap); if (e) { return { ok: false, ralat: e }; }
    var jaya = cara === 'kekal' ? s.dalam : rng(o, p, 'runding')() < peluangRunding(p, cara), pr = PRU().getPRU(p), patch = {};
    st.kitar = s.kitar; st.runding = { pilihan: cara, jaya: cara === 'kekal' ? false : jaya };
    if (cara !== 'kekal' && !jaya) { pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + C.gagalHub, 0, 100); patch.pru = pr; }
    if (cara === 'tuntut' && jaya) { patch.pengaruhGPS = clamp(SW().pengaruh ? SW().pengaruh(p) + C.jayaPengaruh : 44, 0, 100); }
    var n = cara === 'kekal' ? p.parti + ' mengekalkan kuota Parlimen.' : jaya ? (s.dalam ? p.parti + ' mendapat satu kerusi Parlimen tambahan. Pengaruh GPS +4.' : 'Berjaya! Anda boleh bertanding di ' + s.kerusi.nama + '.') : 'Majlis GPS menolak. Hubungan Gabungan −8.';
    return jawab(simpan(st, { ap: -C.ap }, 'Rundingan kuota Parlimen GPS', patch), n, { jaya: jaya });
  }

  /* ---------- 2. Blok ---------- */
  /** Kerusi Parlimen setiap parti GPS penggal ini (berbenih ikut pemain dan PRU). */
  function blok(p) {
    var pr = PRU().getPRU(p), h = hash(String(p.id || p.nama) + '|gpsblok|' + ((pr.sejarah || []).length ? pr.sejarah[pr.sejarah.length - 1].tahun : 2022)), awal = !(pr.sejarah || []).length, st = ambil(p), o = {}, j = 0;
    PARTI.forEach(function (k, i) { var r = CONFIG.MENANG[k], n = awal ? { PBB: 14, SUPP: 2, PRS: 5, PDP: 2 }[k] : r[0] + ((h >>> (i * 4)) % (r[1] - r[0] + 1)); if (k === p.parti && st.runding && st.runding.jaya && st.runding.pilihan === 'tuntut') { n++; } o[k] = n; j += n; });
    return { parti: o, jumlah: j };
  }
  function kuasa(p) { return clamp(CONFIG.KUASA_ASAS + blok(p).jumlah + (ambil(p).undi ? 15 : 0), 0, 100); }
  function peluangTuntutan(p, cara) { var st = ambil(p); return clamp(cara === 'desak' ? CONFIG.DESAK.asas + kuasa(p) / 100 : 0.1 + st.hub / 100, 0.1, 0.9); }
  function tuntut(id, cara, o) {
    var p = S().loadPlayer(), st = ambil(p), C = CONFIG, X = cara === 'desak' ? C.DESAK : cara === 'jumpa' ? C.JUMPA : null; if (!gps(p) || !mp(p)) { return { ok: false, ralat: 'Hanya Ahli Parlimen GPS.' }; }
    if (!TUNTUT[id] || !X) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (st.tuntut[id] >= C.PERINGKAT) { return { ok: false, ralat: 'Tuntutan ini sudah ditunaikan.' }; }
    if (st.tuntutBulan === idx(p)) { return { ok: false, ralat: 'Satu tindakan tuntutan sebulan sahaja.' }; } var e = cukup(p, X.ap, X.myr); if (e) { return { ok: false, ralat: e }; }
    var ya = rng(o, p, 'tuntut')() < peluangTuntutan(p, cara), kes = { ap: -X.ap }, patch = {}, T = TUNTUT[id], m; if (X.myr) { kes.myr = -X.myr; }
    st.tuntutBulan = idx(p); st.hub = clamp(st.hub + X.hub, 0, 100);
    if (ya) { st.tuntut[id]++; m = T.nama + ': kemajuan ' + st.tuntut[id] + ' / ' + C.PERINGKAT + '.'; if (st.tuntut[id] === C.PERINGKAT) { var B = C.SIAP[id]; kes.ip = B.ip; kes.reputasi = B.reputasi; kes.kesetiaan = { akarUmbi: B.akarUmbi }; if (id === 'ma63' && rakan(p)) { patch.pengaruhGPS = clamp(SW().pengaruh(p) + 10, 0, 100); } m = '🎉 ' + T.nama + ' ditunaikan! Akar Umbi +' + B.akarUmbi + ', Reputasi +' + B.reputasi + ', IP +' + B.ip + '.'; } }
    else { m = T.nama + ': tiada kemajuan bulan ini.'; }
    return jawab(simpan(st, kes, 'Tuntutan Sarawak: ' + T.nama, patch), m, { jaya: ya });
  }

  /* ---------- 3. Jawatan persekutuan ---------- */
  function jawatan(p) {
    var st = ambil(p), k = KB().getKabinet(p), M = CONFIG.MOHON, q = CONFIG.JAWATAN[p.parti], pk = JW() ? JW().pangkatTertinggi(p) : 0, naib = pk >= 10 || presiden(p), pres = presiden(p), tahap = pres && q[0] ? 'MENTERI_PENUH' : 'TIMBALAN_MENTERI';
    var r = clamp(M.asas + ((Number(p.reputasi) || 0) >= 60 ? M.reputasi : 0) + (naib ? M.naib : 0) + (st.sokongPres || pres ? M.sokong : 0) + (st.lobi ? M.lobi : 0), 0.05, 0.9), baki = M.jeda - (idx(p) - st.mohonIdx);
    return { menteri: q[0], tm: q[1], jumlah: [5, 6], pegang: k.hasGovernmentRole ? k.portfolioName : '', tahap: tahap, peluang: r, mp: mp(p), reputasi: (Number(p.reputasi) || 0) >= 60, naib: naib, presiden: pres, sokong: st.sokongPres || pres, lobi: st.lobi, tunggu: Math.max(0, baki),
      boleh: mp(p) && !k.hasGovernmentRole && !k.lobi && baki <= 0,
      tpm: p.parti === 'PBB' ? { layak: pk >= CONFIG.TPM.pangkat || pres, peluang: clamp(CONFIG.TPM.asas + ((Number(p.reputasi) || 0) >= 60 ? M.reputasi : 0) + (pk >= 11 || pres ? CONFIG.TPM.atas : 0) + (st.sokongPres || pres ? 0.1 : 0) + (st.lobi ? M.lobi : 0) + (st.hub - 50) / 400, 0.05, 0.75) } : null };   // v16.36 (baris 133)
  }
  function urus(cara, o) {
    var p = S().loadPlayer(), st = ambil(p), M = CONFIG.MOHON; if (!gps(p)) { return { ok: false, ralat: 'Hanya untuk parti GPS.' }; } var J = jawatan(p), e;
    if (!J.boleh) { return { ok: false, ralat: J.pegang ? 'Sudah memegang jawatan kerajaan.' : !J.mp ? 'Hanya Ahli Parlimen GPS.' : 'Tunggu ' + J.tunggu + ' bulan lagi.' }; }
    if (cara === 'sokong') { if (J.sokong) { return { ok: false, ralat: 'Sudah mendapat sokongan.' }; } e = cukup(p, M.sokongAP); if (e) { return { ok: false, ralat: e }; } st.sokongPres = true; return jawab(simpan(st, { ap: -M.sokongAP }), 'Presiden parti menyokong nama anda. Peluang +15%.'); }
    if (cara === 'lobi') { if (J.lobi) { return { ok: false, ralat: 'Sudah melobi.' }; } e = cukup(p, M.lobiAP, M.lobiMYR); if (e) { return { ok: false, ralat: e }; } st.lobi = true; return jawab(simpan(st, { ap: -M.lobiAP, myr: -M.lobiMYR }), 'Pengerusi GPS mendengar hujah anda. Peluang +10%.'); }
    if (cara === 'tpm') {
      if (!J.tpm || !J.tpm.layak) { return { ok: false, ralat: 'Perlu Naib Presiden Kanan atau lebih.' }; } if ((Number(p.ip) || 0) < CONFIG.TPM.ip) { return { ok: false, ralat: 'IP tidak mencukupi.' }; } e = cukup(p, 0, CONFIG.TPM.myr); if (e) { return { ok: false, ralat: e }; }
      var yT = rng(o, p, 'tpm')() < J.tpm.peluang; st.mohonIdx = idx(p); st.sokongPres = false; st.lobi = false; var rT = simpan(st, { ip: yT ? -CONFIG.TPM.ip : -CONFIG.TPM.ip / 2, myr: yT ? -CONFIG.TPM.myr : -CONFIG.TPM.myr / 2 }); if (!rT || !rT.ok) { return jawab(rT); }
      if (!yT) { return { ok: true, jaya: false, mesej: 'PM memilih nama lain sebagai Timbalan PM. Separuh kos hilang.' }; }
      var LT = KB().lantikBlok('TIMBALAN_PM', o); return LT.ok ? { ok: true, jaya: true, mesej: 'Tahniah! Anda dilantik: ' + LT.portfolio + '.' } : { ok: false, ralat: LT.ralat };
    }
    if (cara !== 'mohon') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var ya = rng(o, p, 'mohon')() < J.peluang; st.mohonIdx = idx(p); st.sokongPres = false; st.lobi = false; var r = simpan(st, {}); if (!r || !r.ok) { return jawab(r); }
    if (!ya) { return { ok: true, jaya: false, mesej: 'PM memilih nama lain. Cuba lagi selepas 6 bulan.' }; }
    var L = KB().lantikBlok(J.tahap, o); return L.ok ? { ok: true, jaya: true, mesej: 'Tahniah! Anda dilantik: ' + L.portfolio + '.' } : { ok: false, ralat: L.ralat };
  }

  /* ---------- 4. Majlis Tertinggi GPS ---------- */
  function majlis(p) {
    var st = ambil(p); if (!rakan(p) || !presiden(p) || !st.undi) { return null; } var b = blok(p), n = Object.keys(st.undi.pujuk || {}).length, U = CONFIG.UNDI, pg = SW().pengaruh(p);
    return { blok: b, perlu: Math.floor(b.jumlah / 2) + 1, pujuk: st.undi.pujuk || {}, peluang: { kekal: 1, syarat: clamp(U.syarat + pg / 250 + n * U.pujuk, 0.1, 0.9), tarik: clamp(U.tarik + pg / 400 + n * U.pujuk, 0.05, 0.6) } };
  }
  function pujuk(k) {
    var p = S().loadPlayer(), m = majlis(p), st = ambil(p), e; if (!m) { return { ok: false, ralat: 'Tiada undi Majlis GPS.' }; } if (PARTI.indexOf(k) < 0 || k === p.parti || m.pujuk[k]) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    e = cukup(p, CONFIG.UNDI.pujukAP); if (e) { return { ok: false, ralat: e }; } st.undi.pujuk = st.undi.pujuk || {}; st.undi.pujuk[k] = 1; return jawab(simpan(st, { ap: -CONFIG.UNDI.pujukAP }), 'Rakan GPS bersedia mendengar cadangan anda. Peluang +12%.');
  }
  function undi(cara, o) {
    var p = S().loadPlayer(), m = majlis(p), st = ambil(p), U = CONFIG.UNDI, kes = {}, patch = {}, t; if (!m || !(cara in m.peluang)) { return { ok: false, ralat: 'Tiada undi Majlis GPS.' }; }
    var ya = cara === 'kekal' || rng(o, p, 'undi')() < m.peluang[cara]; st.undi = null; st.undiAkhir = idx(p);
    function maju(n) { Object.keys(TUNTUT).filter(function (i) { return st.tuntut[i] < CONFIG.PERINGKAT; }).slice(0, n).forEach(function (i) { st.tuntut[i]++; }); }
    if (cara === 'kekal') { st.hub = clamp(st.hub + U.kekalHub, 0, 100); t = 'GPS kekal menyokong PM. Hubungan dengan PM +6.'; }
    else if (cara === 'syarat') { if (ya) { maju(1); st.hub = clamp(st.hub - 2, 0, 100); kes.reputasi = 1; t = 'Majlis GPS bersetuju. PM menerima syarat: satu tuntutan Sarawak maju.'; } else { st.hub = clamp(st.hub - 4, 0, 100); t = 'Majlis GPS memilih untuk kekal menyokong. Hubungan dengan PM −4.'; } }
    else if (ya) { maju(3); st.hub = clamp(st.hub - 20, 0, 100); kes.reputasi = 3; patch.pengaruhGPS = clamp(SW().pengaruh(p) + 8, 0, 100); t = 'Majlis GPS menyokong anda. PM tunduk: tiga tuntutan maju. Hubungan dengan PM −20.'; }
    else { st.hub = clamp(st.hub + U.gagalHub, 0, 100); kes.reputasi = -2; patch.pengaruhGPS = clamp(SW().pengaruh(p) - 5, 0, 100); t = 'Majlis GPS menolak cadangan anda. Reputasi −2, Pengaruh GPS −5.'; }
    return jawab(simpan(st, kes, 'Undi Majlis Tertinggi GPS', patch), t, { jaya: ya });
  }

  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat || !gps(p)) { return { peristiwa: ev }; }
    var st = ambil(p), ubah = false, ini = idx(p), s = statusRunding(p), r = rng(o, p, 'bulan'), P = PRU(), aktif = P.getPRU(p).aktif;
    if (st.hub !== CONFIG.HUB && p.gpsPL && ini % 2 === 0) { st.hub += st.hub > CONFIG.HUB ? -1 : 1; ubah = true; }
    if (s && s.pru && !s.sudah && s.baki === CONFIG.RUNDING.bulan) { ev.push({ jenis: 'gps_parlimen', mesej: 'Rundingan kuota Parlimen GPS dibuka. Lihat tab Tindakan › Kerajaan.' }); }
    if (st.undi && ini > st.undi.idx) { st.undi = null; st.undiAkhir = ini; st.hub = clamp(st.hub + 2, 0, 100); ubah = true; ev.push({ jenis: 'gps_parlimen', mesej: 'Majlis GPS membuat keputusan tanpa pendirian anda: kekal menyokong PM.' }); }
    else if (!st.undi && !aktif && rakan(p) && presiden(p) && ini - st.undiAkhir >= CONFIG.UNDI.jeda && r() < CONFIG.UNDI.peluang) { st.undi = { idx: ini + 1, pujuk: {} }; ubah = true; ev.push({ jenis: 'gps_majlis', mesej: 'PM bergantung pada sokongan GPS. Majlis Tertinggi GPS mahu mendengar pendirian ' + p.parti + '.' }); }
    var nP = (P.getPRU(p).sejarah || []).filter(function (x) { return x && x.jenis !== 'DUN'; }).length; if (nP !== st.bilPRU) { st.bilPRU = nP; if (p.gpsPL) { st.tuntut = { jalan: 0, hospital: 0, ma63: 0 }; ubah = true; } }   // PRU baharu: senarai tuntutan bermula semula
    if (ubah) { simpan(st, {}); } return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!gps(p)) { return null; } var st = ambil(p);
    return { rakan: rakan(p), mp: mp(p), presiden: presiden(p), runding: statusRunding(p), kuota: CONFIG.KUOTA, blok: blok(p), hub: st.hub, kuasa: kuasa(p), tuntutan: Object.keys(TUNTUT).map(function (i) { return Object.assign({ id: i, maju: st.tuntut[i], siap: st.tuntut[i] >= CONFIG.PERINGKAT }, TUNTUT[i]); }),
      tuntutBoleh: mp(p) && st.tuntutBulan !== idx(p), peluang: { desak: peluangTuntutan(p, 'desak'), jumpa: peluangTuntutan(p, 'jumpa') }, jawatan: jawatan(p), majlis: majlis(p) };
  }
  return { CONFIG: CONFIG, PARTI: PARTI, TUNTUT: TUNTUT, gps: gps, rakan: rakan, pemilik: pemilik, kerusi: kerusi, ambil: ambil, statusRunding: statusRunding, dalamKuota: dalamKuota, sebabKuota: sebabKuota, peluangRunding: peluangRunding, runding: runding, blok: blok, kuasa: kuasa, tuntut: tuntut, jawatan: jawatan, urus: urus, majlis: majlis, pujuk: pujuk, undi: undi, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/gps-parlimen-ui.js */
;/* ==========================================================================
   Nusa Politik — js/gps-parlimen-ui.js   (v16.34)
   Kad "GPS di Parlimen" (Tindakan › Kerajaan) dan undi Majlis Tertinggi GPS (atas tab Tindakan). Logik: js/gps-parlimen.js. Gaya .kn-*: js/krisis-negara-ui.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var G = W.MyPolitikGPSParlimen, D = W.document, tab = ''; if (!G) { return; }
  var WARNA = { PBB: '#c8102e', SUPP: '#f2b705', PRS: '#1f3c8f', PDP: '#159a50' }, NAMA = { PBB: 'PBB', SUPP: 'SUPP', PRS: 'PRS', PDP: 'PDP' };
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function pc(x) { return Math.round(x * 100) + '%'; }
  var kv = W.NusaAsas.kv;
  function op(a, ikon, nama, ket, kesan, mati, on) { return '<button type="button" class="kn-o' + (on ? ' on' : '') + '" data-gp="' + a + '"' + (mati ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b>' + ket.map(function (x) { return '<small>' + x + '</small>'; }).join('') + '</span>' + (kesan ? '<em>' + kesan + '</em>' : '') + '</button>'; }
  function bar(l, n) { return '<div><div class="kn-m"><span>' + l + '</span><span>' + n + ' / 100</span></div><div class="kn-b"><i class="a1" style="width:' + n + '%"></i></div></div>'; }
  var CSS = '.gp-k{display:grid;grid-template-columns:repeat(16,1fr);gap:3px}.gp-k i{aspect-ratio:1;border:1.5px solid var(--border);border-radius:4px}.gp-l{display:flex;flex-wrap:wrap;gap:4px 13px;font-size:.8rem;font-weight:700}.gp-l i{display:inline-block;width:12px;height:12px;border:1.5px solid var(--border);border-radius:3px;margin-right:5px;vertical-align:-1px}.gp-u{margin:0;padding:0;list-style:none;font-size:.84rem}.gp-u li{padding:3px 0}';
  if (D && D.head && !D.getElementById('gp-css')) { var s = D.createElement('style'); s.id = 'gp-css'; s.textContent = CSS; D.head.appendChild(s); }
  function petak(o) { return '<div class="gp-k" aria-hidden="true">' + G.PARTI.map(function (k) { return new Array(o[k] + 1).join('<i style="background:' + WARNA[k] + '"></i>'); }).join('') + '</div>' + legenda(o); }
  function legenda(o) { return '<div class="gp-l">' + G.PARTI.map(function (k) { return '<span data-i18n-skip><i style="background:' + WARNA[k] + '"></i>' + NAMA[k] + ' ' + o[k] + '</span>'; }).join('') + '</div>'; }

  function kuota(p, k) {
    var r = k.runding, h = '<p>31 kerusi Parlimen Sarawak dibahagi empat parti GPS.</p>' + petak(k.kuota); if (!r) { return h; }
    if (r.kerusi) { h += '<div>' + kv('Kerusi Parlimen anda', '<span data-i18n-skip>' + esc(r.kerusi.nama) + '</span>') + kv('Kuota', r.dalam ? '✅ Boleh bertanding' : '⛔ <span>Milik</span> <span data-i18n-skip>' + r.kerusi.pemilik + '</span>') + '</div>'; }
    if (r.sudah) { return h + '<p class="note">Rundingan untuk PRU ini sudah selesai.</p>'; }
    if (!r.boleh) { return h + '<p class="note">' + (r.pru ? 'Rundingan dibuka 12 bulan sebelum PRU.' : 'Rundingan dibuka selepas PRN Sarawak.') + '</p>'; }
    return h + '<h4>Rundingan kuota</h4><p class="note">3 AP. Sekali sahaja setiap PRU.</p><div>' + op('runding:kekal', '✋', 'Kekalkan kuota', ['Hubungan GPS tidak berubah'], 'Pasti') + op('runding:tuntut', '📈', r.dalam ? 'Tuntut satu kerusi lagi' : 'Tuntut kerusi ini', ['Gagal: Hubungan −8'], pc(G.peluangRunding(p, 'tuntut'))) + (r.dalam ? '' : op('runding:tukar', '🔁', 'Tukar kerusi', ['Gagal: Hubungan −8'], pc(G.peluangRunding(p, 'tukar')))) + '</div>';
  }
  function blok(p, k) {
    var C = G.CONFIG, h = '<div class="kn-m"><span>Blok GPS</span><span>' + k.blok.jumlah + ' / 222</span></div>' + legenda(k.blok.parti) + bar('Hubungan dengan PM', k.hub) + bar('Kuasa tawar-menawar', k.kuasa) + '<h4>📜 Tuntutan Sarawak</h4>';
    if (!k.mp) { return h + '<p class="note">Menang kerusi Parlimen untuk mendesak tuntutan ini.</p>' + k.tuntutan.map(function (t) { return kv(t.ikon + ' <span>' + t.nama + '</span>', t.maju + ' / 3'); }).join(''); }
    h += k.tuntutBoleh ? '' : '<p class="note">✅ Anda sudah bertindak bulan ini.</p>';
    return h + k.tuntutan.map(function (t) { return '<div>' + kv(t.ikon + ' <span>' + t.nama + '</span>', t.siap ? '✅ Siap' : t.maju + ' / 3') + (t.siap || !k.tuntutBoleh ? '' : '<div class="md-sel" style="margin-top:6px"><button type="button" class="btn btn--sm btn--primary" data-gp="desak:' + t.id + '">Desak di Parlimen (' + C.DESAK.ap + ' AP)</button> <button type="button" class="btn btn--sm" data-gp="jumpa:' + t.id + '">Jumpa PM (' + C.JUMPA.ap + ' AP)</button></div>') + '</div>'; }).join('') +
      (k.tuntutBoleh ? '<p class="note"><span>Desak: peluang ' + pc(k.peluang.desak) + ', Hubungan dengan PM −4.</span> <span>Jumpa: peluang ' + pc(k.peluang.jumpa) + ', RM 1,000.</span></p>' : '');
  }
  function jawatan(p, k) {
    var j = k.jawatan, M = G.CONFIG.MOHON, h = '<div>' + kv('Menteri GPS', '5') + kv('Timbalan Menteri GPS', '6') + kv('Bahagian parti <span data-i18n-skip>' + p.parti + '</span>', '<span>Menteri</span> <span>' + j.menteri + '</span> · <span>Timbalan Menteri</span> <span>' + j.tm + '</span>') + '</div>';
    if (j.pegang) { return h + kv('Jawatan anda', esc(j.pegang)); }
    function c(y, t) { return '<li>' + (y ? '✅' : '❌') + ' <span>' + t + '</span></li>'; }
    h += '<div class="kn-m"><span>Peluang anda</span><span>' + pc(j.peluang) + '</span></div><ul class="gp-u">' + c(j.mp, 'Ahli Parlimen') + c(j.reputasi, 'Reputasi 60 ke atas (+10%)') + c(j.naib, 'Naib Presiden ke atas (+15%)') + c(j.sokong, 'Sokongan Presiden parti (+15%)') + c(j.lobi, 'Lobi Pengerusi GPS (+10%)') + '</ul>';
    if (!j.mp) { return h + '<p class="note">Menang kerusi Parlimen dahulu.</p>'; } if (j.tunggu) { return h + '<p class="note">Boleh memohon semula dalam ' + j.tunggu + ' bulan.</p>'; }
    return h + '<div>' + (j.sokong ? '' : op('urus:sokong', '👔', 'Minta sokongan Presiden parti', [M.sokongAP + ' AP'], '+15%')) + (j.lobi ? '' : op('urus:lobi', '🤝', 'Lobi Pengerusi GPS', [M.lobiAP + ' AP', 'RM 1,500'], '+10%')) + '</div><button type="button" class="btn btn--primary btn--block" data-gp="urus:mohon"' + (j.boleh ? '' : ' disabled') + '>' + (j.tahap === 'MENTERI_PENUH' ? 'Mohon jawatan Menteri' : 'Mohon jawatan Timbalan Menteri') + '</button>' + (j.tpm ? '<div>' + op('urus:tpm', '👑', 'Mohon jawatan Timbalan PM', j.tpm.layak ? ['300 IP', 'RM 20,000'] : ['Perlu Naib Presiden Kanan atau lebih.'], pc(j.tpm.peluang), !j.boleh || !j.tpm.layak) + '</div>' : '');
  }
  function kad(p) {
    try {
      var k = G.keadaan(p); if (!k) { return ''; } var T = { kuota: '🪑 Kuota', blok: '🏛️ Blok', jawatan: '🗂️ Jawatan' }, t = T[tab] ? tab : k.mp ? 'blok' : 'kuota';
      return '<section class="card gp-kad" data-jenama-skip><h2 class="card__title" style="margin:0 0 8px">🏛️ GPS di Parlimen</h2><div class="tn-seg" role="tablist">' + Object.keys(T).map(function (i) { return '<button type="button" role="tab" class="tn-seg__b' + (i === t ? ' is-on' : '') + '" aria-selected="' + (i === t) + '" data-gp="tab:' + i + '">' + T[i] + (i === 'kuota' && k.runding && k.runding.boleh ? '<i>1</i>' : '') + '</button>'; }).join('') + '</div><div class="kn" style="margin-top:10px">' + (t === 'kuota' ? kuota(p, k) : t === 'blok' ? blok(p, k) : jawatan(p, k)) + '</div></section>';
    } catch (e) { return ''; }
  }
  function segera(p) {
    try {
      var m = G.gps(p) && G.majlis(p); if (!m) { return ''; }
      return '<section class="card isu-kad gp-undi" data-jenama-skip><p class="isu-label">🤝 Majlis Tertinggi GPS</p><div class="kn"><h2 class="card__title" style="margin:0">PM bergantung pada GPS</h2><p>“Kita kekal menyokong, atau tuntut lebih dahulu?”</p><div class="kn-m"><span>Undi ikut kerusi Parlimen</span><span><span>Perlu</span> <span>' + m.perlu + ' / ' + m.blok.jumlah + '</span></span></div>' + legenda(m.blok.parti) +
        '<h4>Pujuk rakan (1 AP)</h4><div class="md-sel">' + G.PARTI.filter(function (x) { return x !== p.parti; }).map(function (x) { return '<button type="button" class="btn btn--sm" data-gp="pujuk:' + x + '"' + (m.pujuk[x] ? ' disabled' : '') + '>' + (m.pujuk[x] ? '✅ ' : '') + '<span data-i18n-skip>' + x + '</span></button>'; }).join(' ') + '</div><h4>Pendirian anda</h4><div>' +
        op('undi:kekal', '🟢', 'Kekal menyokong PM', ['Hubungan dengan PM +6'], 'Pasti') + op('undi:syarat', '📜', 'Sokong dengan syarat', ['Satu tuntutan Sarawak maju'], pc(m.peluang.syarat)) + op('undi:tarik', '🔴', 'Ancam tarik sokongan', ['Berjaya: tiga tuntutan maju', 'Gagal: Reputasi −2'], pc(m.peluang.tarik)) + '</div></div></section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-gp]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-gp').split(':'), r = null;
    if (x[0] === 'tab') { tab = x[1]; } else if (x[0] === 'runding') { r = G.runding(x[1]); } else if (x[0] === 'desak' || x[0] === 'jumpa') { r = G.tuntut(x[1], x[0]); } else if (x[0] === 'urus') { r = G.urus(x[1]); } else if (x[0] === 'pujuk') { r = G.pujuk(x[1]); } else if (x[0] === 'undi') { r = G.undi(x[1]); }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaGPSParlimenUI = { kad: kad, segera: segera };
})(window);
