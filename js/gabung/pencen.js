/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/pencen.js */
;/* ==========================================================================
   Nusa Politik — js/pencen.js   (v16.51, maklum balas baris 160, cadangan dipersetujui)
   Pencen jawatan awam: Ahli Parlimen, Senator, ADUN, EXCO, MB / KM, Timbalan Menteri, Menteri, TPM, PM.
     - Layak selepas 36 bulan berkhidmat dalam jawatan itu; dibayar mulai umur 50.
     - Pencen sebulan = 1/144 x bulan berkhidmat x gaji terakhir, had 60% gaji (formula Akta 237).
     - Terhenti selama pemain memegang mana-mana jawatan awam bergaji; bulan berkhidmat terus dikira.
     - Pencen berlainan jawatan bertindih. Waris menerima pencen terbitan separuh selama 120 bulan (ANDAIAN).
   State p.pencen = { khid:{ kod:{ b, g } }, akhir:'2030-4', mula:bool, waris:{ jumlah, baki, nama } }
   ANDAIAN: formula persekutuan dipakai untuk semua negeri. Simpanan lama: tempoh dianggar daripada rekod pilihan raya.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  root.MyPolitikPencen = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function GJ() { return modul('MyPolitikGaji', 'gaji.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(t, b) { return (parseInt(t, 10) || 0) * 12 + (parseInt(b, 10) || 1); }
  var CONFIG = { MIN: 36, UMUR: 50, BAHAGI: 144, HAD: 0.6, WARIS: { kadar: 0.5, bulan: 120 }, PENGGAL: 60 };
  var JAWATAN = {
    MP: ['🏛️', 'Ahli Parlimen'], SENATOR: ['🏛️', 'Senator'], ADUN: ['🏢', 'ADUN'], EXCO_NEGERI: ['💼', 'EXCO Negeri'], MENTERI_BESAR: ['👑', 'Menteri Besar'], TIMBALAN_MENTERI: ['💼', 'Timbalan Menteri'],
    MENTERI_PENUH: ['💼', 'Menteri'], TIMBALAN_PM: ['⭐', 'Timbalan Perdana Menteri'], PERDANA_MENTERI: ['🌟', 'Perdana Menteri']
  };
  function umur(p) { var H = modul('MyPolitikHayat', 'hayat.js'); return H && H.umurSemasa ? H.umurSemasa(p) : 0; }
  /** Jawatan awam yang dipegang sekarang: [{ kod, gaji }] */
  function semasa(p) {
    var o = [], P = modul('MyPolitikPRU', 'pru.js'), G = GJ(), K = modul('MyPolitikKabinet', 'kabinet.js'), k = K && K.getKabinet ? K.getKabinet(p) : null, sn = p && p.senat && p.senat.aktif; if (!p || !G) { return o; }
    if (P && P.pegang && P.pegang(p, 'MP')) { o.push({ kod: 'MP', gaji: G.CONFIG.MP }); } if (P && P.pegang && P.pegang(p, 'ADUN')) { o.push({ kod: 'ADUN', gaji: G.kadarADUN(p) }); } if (sn && sn.sumber !== 'sbn') { o.push({ kod: 'SENATOR', gaji: G.CONFIG.SENATOR }); }
    if (k && k.hasGovernmentRole && JAWATAN[k.roleLevel] && K.TAHAP[k.roleLevel]) { o.push({ kod: k.roleLevel, gaji: G.kadarJawatan(p, k.roleLevel, K.TAHAP[k.roleLevel].elaun.myr) }); } return o;
  }
  /** Simpanan lama: anggar bulan berkhidmat daripada kemenangan pilihan raya dan jawatan semasa. */
  function anggar(p) {
    var kh = {}, G = GJ(), kini = idx(p.tahun, p.bulan), pr = p.pru && p.pru.sejarah || [];
    ['PARLIMEN', 'DUN'].forEach(function (j) {
      var l = pr.concat(p.prk && p.prk.sejarah || []).filter(function (x) { return x && x.jenis === j && x.tahun; }).sort(function (a, b) { return idx(a.tahun, a.bulan) - idx(b.tahun, b.bulan); }), n = 0;
      l.forEach(function (x, i) { if (x.hasil !== 'menang') { return; } var a = idx(x.tahun, x.bulan), z = l[i + 1] ? idx(l[i + 1].tahun, l[i + 1].bulan) : kini; n += Math.max(0, Math.min(CONFIG.PENGGAL, z - a)); });
      if (n) { kh[j === 'DUN' ? 'ADUN' : 'MP'] = { b: n, g: j === 'DUN' ? G.kadarADUN(p) : G.CONFIG.MP }; }
    });
    var k = p.kabinet, s = semasa(p).filter(function (x) { return k && x.kod === k.roleLevel; })[0]; if (s && k.bulanBerjawatan) { kh[s.kod] = { b: Number(k.bulanBerjawatan) || 0, g: s.gaji }; } return kh;
  }
  function get(p) { var x = p && p.pencen && typeof p.pencen === 'object' ? salin(p.pencen) : null; if (!x) { x = { khid: p ? anggar(p) : {}, akhir: '', mula: false, waris: null }; } x.khid = x.khid || {}; return x; }
  function kira(b, g) { return b < CONFIG.MIN ? 0 : Math.round(Math.min(CONFIG.HAD, b / CONFIG.BAHAGI) * g); }
  function ringkasan(p) {
    var x = get(p), u = umur(p), pegang = semasa(p), kini = {}; pegang.forEach(function (z) { kini[z.kod] = 1; });
    var l = Object.keys(JAWATAN).filter(function (k) { return x.khid[k] || kini[k]; }).map(function (k) { var h = x.khid[k] || { b: 0, g: 0 }; return { kod: k, ikon: JAWATAN[k][0], nama: JAWATAN[k][1], bulan: h.b, gaji: h.g, jumlah: kira(h.b, h.g), perlu: Math.max(0, CONFIG.MIN - h.b), penuh: h.b / CONFIG.BAHAGI >= CONFIG.HAD, kini: !!kini[k] }; });
    var j = l.reduce(function (a, z) { return a + z.jumlah; }, 0), sebab = !j ? 'Belum layak' : pegang.length ? 'Terhenti semasa memegang jawatan awam' : u < CONFIG.UMUR ? 'Dibayar mulai umur ' + CONFIG.UMUR : '';
    return { senarai: l, jumlah: j, dibayar: sebab ? 0 : j, sebab: sebab, umur: u, waris: x.waris && x.waris.baki > 0 ? x.waris : null };
  }
  /** Jumlah dana masuk bulan ini (pencen sendiri + pencen terbitan). */
  function bayaran(p) { var r = ringkasan(p); return { sendiri: r.dibayar, waris: r.waris ? r.waris.jumlah : 0 }; }
  function prosesBulan() {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; } var x = get(p), kunci = p.tahun + '-' + p.bulan; if (x.akhir === kunci) { return { peristiwa: ev }; } x.akhir = kunci;
    semasa(p).forEach(function (z) { var h = x.khid[z.kod] || { b: 0, g: 0 }, lama = h.b; h.b += 1; h.g = z.gaji; x.khid[z.kod] = h; if (lama < CONFIG.MIN && h.b >= CONFIG.MIN) { ev.push({ jenis: 'pencen', mesej: '🏅 Anda kini layak menerima pencen ' + JAWATAN[z.kod][1] + ' selepas 36 bulan berkhidmat.' }); } });
    var lamaMula = !!x.mula, b = bayaran(Object.assign({}, p, { pencen: x })); if (b.sendiri && !x.mula) { x.mula = true; ev.push({ jenis: 'pencen_mula', mesej: 'Pencen anda mula dibayar: RM ' + b.sendiri.toLocaleString('en') + ' sebulan. Ia masuk ke Dana setiap bulan. Butirannya ada di Profil › Harta.' }); } if (!b.sendiri) { x.mula = false; }
    if (lamaMula && !b.sendiri) { ev.push({ jenis: 'pencen_mula', mesej: 'Pencen anda terhenti kerana anda memegang jawatan awam semula. Ia disambung apabila anda berhenti.' }); }   // v16.84 (baris 327)
    if (b.waris) { x.waris.baki -= 1; }
    S().applyEffects(b.sendiri + b.waris ? { myr: b.sendiri + b.waris } : {}, { kiraTindakan: false, tanpaKesukaran: true, pindahan: true, patch: { pencen: x } }); return { peristiwa: ev };
  }
  /** js/keluarga.js: pencen terbitan bagi waris yang meneruskan permainan, atau null. */
  function warisi(p) { var j = Math.round(ringkasan(p).jumlah * CONFIG.WARIS.kadar); return j ? { khid: {}, akhir: '', mula: false, waris: { jumlah: j, baki: CONFIG.WARIS.bulan, nama: String(p.nama || '') } } : { khid: {}, akhir: '', mula: false, waris: null }; }
  return { CONFIG: CONFIG, JAWATAN: JAWATAN, get: get, semasa: semasa, kira: kira, ringkasan: ringkasan, bayaran: bayaran, prosesBulan: prosesBulan, warisi: warisi };
});
/* js/kampus.js */
;/* ==========================================================================
   Nusa Politik — js/kampus.js   (v16.53, maklum balas baris 165, 170, 172, 173)
   Kehidupan mahasiswa Sarjana Muda: persatuan, politik kampus (MPP), politik luar, tokoh, peristiwa dan pencapaian.
     - Hanya semasa Ijazah Sarjana Muda (js/profesional.js, p.pro.fasa 'belajar'). Satu giliran = 2 bulan, 3 giliran satu semester, 6 AP.
     - Pilihan raya kampus: giliran kedua semester ganjil (sekali setahun). Ahli MPP -> Exco -> Timbalan Presiden / Presiden -> Pemimpin belia kebangsaan.
     - Politik luar menaikkan IP dan kenalan tetapi menambah mata disiplin: 40 amaran, 70 digantung satu semester, 100 dibuang universiti.
     - Enam peringkat: Mahasiswa Biasa, Aktivis Mahasiswa, Ahli MPP, Pemimpin MPP, Pemimpin Belia Kebangsaan, Tokoh Politik Muda.
   State p.pro.kampus = { popular, disiplin, persatuan:0-2, mpp:0-4, mppHingga (bil. giliran), belia, parti, program, debat, menangDebat, antarabangsa, presiden, luar, acara:{id}, lalu:[], amaran, gantung, trofi:[], aras }
   ANDAIAN: syarat jawatan, mata disiplin dan peluang ialah angka permainan; peraturan sebenar berbeza mengikut universiti.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  root.MyPolitikKampus = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PF() { return modul('MyPolitikProfesional', 'profesional.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  var CONFIG = { AP: 6, DISIPLIN: { amaran: 40, gantung: 70, buang: 100, susut: 4 }, PENGGAL: 6, PERISTIWA: 0.8, PNGK: 2.5, PENCEN: 0 };

  /* kesan: ip, rep, ken (kenalan), pop (populariti), dis (disiplin), myr, stres */
  var AKTIVITI = [
    { id: 'persatuan', kump: 'kampus', ikon: '🏕️', nama: 'Aktif dalam persatuan', ap: 1, maks: 2, k: { pop: 4, ken: 2 } },
    { id: 'program', kump: 'kampus', ikon: '🤲', nama: 'Anjur program kemasyarakatan', ap: 2, maks: 1, k: { pop: 5, rep: 1, myr: -200 } },
    { id: 'debat', kump: 'kampus', ikon: '🎙️', nama: 'Debat antara universiti', ap: 2, maks: 1, peluang: true, k: { ip: 10, ken: 4, pop: 6 }, gagal: { ip: 2, ken: 2 } },
    { id: 'seminar', kump: 'kampus', ikon: '📋', nama: 'Seminar kepimpinan', ap: 1, maks: 1, k: { ken: 3, ip: 2 } },
    { id: 'artikel', kump: 'kampus', ikon: '✍️', nama: 'Tulis analisis politik', ap: 1, maks: 1, k: { ip: 4, pop: 2, dis: 3 } },
    { id: 'antarabangsa', kump: 'kampus', ikon: '✈️', nama: 'Persidangan belia antarabangsa', ap: 3, maks: 1, setahun: true, perlu: 30, k: { rep: 2, ken: 6, ip: 6, myr: -1200 } },
    { id: 'kebajikan', kump: 'mpp', ikon: '🛟', nama: 'Bela kebajikan pelajar', ap: 2, maks: 1, mpp: 1, k: { pop: 7, rep: 1, stres: 2 } },
    { id: 'temuhep', kump: 'mpp', ikon: '🏫', nama: 'Runding dengan pentadbiran', ap: 1, maks: 1, mpp: 2, k: { dis: -10, ken: 2 } },
    { id: 'kempen', kump: 'mpp', ikon: '📣', nama: 'Kempen dari bilik ke bilik', ap: 1, maks: 2, k: { pop: 5, stres: 1 } },
    { id: 'ceramah', kump: 'luar', ikon: '🎤', nama: 'Hadir ceramah parti', ap: 1, maks: 1, k: { ip: 5, ken: 3, dis: 7 } },
    { id: 'jentera', kump: 'luar', ikon: '🚩', nama: 'Sukarelawan kempen pilihan raya', ap: 2, maks: 1, k: { ip: 9, ken: 5, dis: 12 } },
    { id: 'ngo', kump: 'luar', ikon: '🌱', nama: 'Forum NGO dan politik kebangsaan', ap: 1, maks: 1, k: { ip: 3, ken: 3, dis: 2 } },
    { id: 'pembantu', kump: 'luar', ikon: '🗂️', nama: 'Pembantu wakil rakyat', ap: 2, maks: 1, perlu: 25, k: { ken: 6, ip: 4, myr: 600, dis: 4 } }
  ];
  var MPP = [null, { nama: 'Ahli MPP', pop: 15, ken: 0, dari: 0 }, { nama: 'Exco MPP', pop: 30, ken: 20, dari: 1 }, { nama: 'Timbalan Presiden MPP', pop: 45, ken: 30, dari: 2 }, { nama: 'Presiden MPP', pop: 55, ken: 40, dari: 2 }];
  var ARAS = ['Mahasiswa Biasa', 'Aktivis Mahasiswa', 'Ahli MPP', 'Pemimpin MPP', 'Pemimpin Belia Kebangsaan', 'Tokoh Politik Muda'];
  var TROFI = [
    { id: 'ikon', ikon: '👑', nama: 'Ikon Kepimpinan Kampus', syarat: 'Menjadi Presiden MPP' }, { id: 'pendebat', ikon: '🎙️', nama: 'Pendebat Terbaik', syarat: 'Menang tiga pertandingan debat' },
    { id: 'aktivis', ikon: '🤲', nama: 'Aktivis Mahasiswa', syarat: 'Lima program kemasyarakatan' }, { id: 'belia', ikon: '🌏', nama: 'Pemimpin Belia Antarabangsa', syarat: 'Menyertai persidangan belia antarabangsa' }
  ];
  /* syarat: p = persatuan, m = MPP minimum. Setiap pilihan: [teks, kesan] */
  var PERISTIWA = [
    { id: 'dana', p: 1, ikon: '💰', tajuk: 'Dana persatuan hampir habis', isi: 'Bendahari melaporkan baki persatuan tidak cukup untuk program akhir semester.', pilih: [['Cari penaja daripada peniaga sekitar', { ken: 4, stres: 2 }], ['Dahulukan wang sendiri', { myr: -300, pop: 6 }], ['Batalkan program', { pop: -5 }]] },
    { id: 'ajk', p: 1, ikon: '🧑‍🤝‍🧑', tajuk: 'Melantik ahli jawatankuasa', isi: 'Kawan baik anda mahu menjadi setiausaha, tetapi calon lain lebih berpengalaman.', pilih: [['Pilih calon berpengalaman', { rep: 1, ken: -1 }], ['Pilih kawan baik', { ken: 3, pop: -4 }], ['Adakan undian terbuka', { pop: 4, stres: 1 }]] },
    { id: 'konflik', p: 1, ikon: '⚡', tajuk: 'Dua AJK bergaduh', isi: 'Pertengkaran di kumpulan sembang mula diketahui ahli lain.', pilih: [['Temukan kedua-duanya secara tertutup', { pop: 3, stres: 2 }], ['Gugurkan kedua-duanya', { pop: -3, rep: 1 }], ['Biarkan reda sendiri', { pop: -4 }]] },
    { id: 'pesta', p: 1, ikon: '🎪', tajuk: 'Merancang pesta universiti', isi: 'Jawatankuasa mahu pesta tiga hari, tetapi minggu peperiksaan semakin dekat.', pilih: [['Ringkaskan kepada satu hari', { pop: 4 }], ['Teruskan tiga hari', { pop: 9, stres: 6 }], ['Tangguh ke semester depan', { pop: -2, stres: -2 }]] },
    { id: 'asrama', ikon: '🚰', tajuk: 'Bekalan air kolej terputus', isi: 'Sudah tiga hari pelajar menadah air. Rakan-rakan mahu seseorang bersuara.', pilih: [['Bawa petisyen kepada pentadbiran', { pop: 6, dis: 3 }], ['Tular di media sosial', { pop: 8, dis: 10 }], ['Atur lori air bersama NGO', { ken: 4, rep: 1, myr: -150 }]] },
    { id: 'yuran', m: 1, ikon: '📄', tajuk: 'Cadangan kenaikan yuran kolej', isi: 'Pentadbiran meminta pandangan MPP sebelum yuran dinaikkan.', pilih: [['Bantah dengan data kewangan pelajar', { pop: 7, rep: 1, stres: 3 }], ['Terima dengan syarat tabung bantuan', { ken: 4, dis: -5, pop: -2 }], ['Anjur himpunan aman', { pop: 10, dis: 15 }]] },
    { id: 'krisis', m: 1, ikon: '🍛', tajuk: 'Keracunan makanan di kafe', isi: 'Dua puluh pelajar dirawat. Ibu bapa mula menelefon.', pilih: [['Tutup kafe dan urus rawatan', { rep: 2, stres: 3 }], ['Tunggu laporan kesihatan', { pop: -4 }], ['Kumpul derma untuk mangsa', { pop: 5, ken: 2 }]] },
    { id: 'tokoh_mp', ikon: '🤝', tajuk: 'Jemputan bertemu Ahli Parlimen', isi: 'Ahli Parlimen setempat mahu mendengar pandangan mahasiswa.', pilih: [['Bentang isu pengangkutan pelajar', { ken: 6, ip: 4 }], ['Minta peluang latihan di pejabatnya', { ken: 8 }], ['Hadir dan mendengar sahaja', { ken: 3 }]] },
    { id: 'parlimen', ikon: '🏛️', tajuk: 'Lawatan ke Parlimen Malaysia', isi: 'Universiti memilih wakil untuk menyaksikan sidang Dewan Rakyat.', pilih: [['Sertai dan tulis laporan', { ip: 6, ken: 3 }], ['Tanya soalan dalam sesi taklimat', { ip: 4, rep: 1 }], ['Beri tempat kepada junior', { pop: 5 }]] },
    { id: 'mb', m: 1, ikon: '🎖️', tajuk: 'Program bersama ketua kerajaan negeri', isi: 'Pejabat ketua kerajaan negeri menjemput pemimpin mahasiswa ke majlis dialog.', pilih: [['Tanya tentang peluang kerja graduan', { ip: 7, rep: 1 }], ['Puji dasar kerajaan negeri', { ken: 7, pop: -3 }], ['Serahkan memorandum pelajar', { pop: 7, dis: 4 }]] },
    { id: 'belia', ikon: '🇲🇾', tajuk: 'Persidangan belia kebangsaan', isi: 'Anda ditawarkan tempat sebagai perwakilan negeri.', pilih: [['Sertai sebagai penceramah', { ip: 8, stres: 3 }], ['Sertai sebagai perwakilan', { ken: 5 }], ['Tolak kerana peperiksaan', { stres: -4 }]] },
    { id: 'khabar', ikon: '📱', tajuk: 'Khabar angin tentang anda', isi: 'Satu akaun tanpa nama mendakwa anda menyalahgunakan dana program.', pilih: [['Terbit penyata penuh', { rep: 1, pop: 3 }], ['Lapor kepada pentadbiran', { dis: -4 }], ['Balas dengan jenaka', { pop: 4, rep: -1 }]] },
    { id: 'sukarela', ikon: '🏝️', tajuk: 'Misi sukarelawan luar negara', isi: 'Pasukan mengajar di sebuah pulau memerlukan seorang lagi sukarelawan.', pilih: [['Pergi sepanjang cuti', { rep: 2, ken: 3, myr: -400 }], ['Bantu mengumpul dana', { ken: 3, pop: 2 }], ['Berehat di rumah', { stres: -6 }]] },
    { id: 'teman', ikon: '📚', tajuk: 'Rakan sebilik gagal dua subjek', isi: 'Dia bercadang berhenti belajar dan malu memberitahu keluarganya.', pilih: [['Ajar dia setiap malam', { ken: 3, stres: 3, rep: 1 }], ['Bawa berjumpa kaunselor', { ken: 2 }], ['Hormati keputusannya', {}]] }
  ];
  function dasar() { return { popular: 5, disiplin: 0, persatuan: 0, mpp: 0, mppHingga: 0, belia: false, parti: '', program: 0, menangDebat: 0, antarabangsa: 0, antaraTahun: 0, presiden: false, luar: 0, acara: null, lalu: [], amaran: false, gantung: 0, trofi: [], sejarah: [], undiSem: 0 }; }
  function get(p) { var x = p && p.pro, k = x && x.kampus; return Object.assign(dasar(), k ? salin(k) : {}); }
  /** Benar semasa pengajian Sarjana Muda. */
  function aktif(p) { var F = PF(), x = p && p.pro; return !!(F && F.aktif(p) && x.fasa === 'belajar' && x.belajar && x.belajar.tahap === 'ijazah'); }
  function aras(p) { var k = get(p), rep = Number(p && p.reputasi) || 0; return k.belia && k.luar >= 3 && rep >= 60 ? 5 : k.belia ? 4 : k.mpp >= 2 || k.presiden ? 3 : k.mpp >= 1 || k.sejarah.length ? 2 : k.program >= 2 || k.persatuan ? 1 : 0; }
  function kursi(p) { var b = p.pro.belajar; return b.sem % 2 === 1 && (b.separuh || 0) === 1; }
  function pngkKini(p) { var g = p.pro.belajar.gpa || []; return g.length ? g.reduce(function (a, z) { return a + z; }, 0) / g.length : 3; }

  function semak(p, id) {
    var A = AKTIVITI.filter(function (z) { return z.id === id; })[0], x = p && p.pro, k = get(p); if (!A || !aktif(p)) { return 'Tidak berkenaan.'; } if (k.gantung > 0) { return 'Anda digantung daripada aktiviti kampus.'; } if (((x.guna || {})['k_' + id] || 0) >= A.maks) { return 'Had giliran ini dicapai.'; }
    if (A.mpp && k.mpp < A.mpp) { return 'Perlu jawatan ' + MPP[A.mpp].nama; } if (A.perlu && x.kenalan < A.perlu) { return 'Perlu Kenalan ' + A.perlu; } if (A.setahun && k.antaraTahun === p.tahun) { return 'Sekali setahun.'; } if (A.k.myr < 0 && (Number(p.myr) || 0) < -A.k.myr) { return 'Dana tidak mencukupi.'; } return (Number(p.ap) || 0) < A.ap ? 'AP tidak mencukupi.' : '';
  }
  function peluangDebat(p) { return Math.round(clamp(30 + get(p).popular / 3 + (pngkKini(p) - 2.5) * 15 + (p.pro.kenalan || 0) / 6, 20, 85)); }
  function kenakan(x, k, z, kes) { if (z.pop) { k.popular = clamp(k.popular + z.pop, 0, 100); } if (z.dis) { k.disiplin = clamp(k.disiplin + z.dis, 0, 100); } if (z.ken) { x.kenalan = clamp(x.kenalan + z.ken, 0, 100); } if (z.ip) { kes.ip = (kes.ip || 0) + z.ip; } if (z.rep) { kes.reputasi = (kes.reputasi || 0) + z.rep; } if (z.myr) { kes.myr = (kes.myr || 0) + z.myr; } }
  var LBL = [['ip', 'IP'], ['rep', 'Reputasi'], ['ken', 'Kenalan'], ['pop', 'Populariti'], ['dis', 'Disiplin'], ['stres', 'Stres'], ['myr', 'RM']];
  /** Senarai kesan untuk paparan: ['IP +5', ...] */
  function teks(z) { return LBL.filter(function (l) { return z[l[0]]; }).map(function (l) { return l[1] + ' ' + (z[l[0]] > 0 ? '+' : '−') + Math.abs(z[l[0]]).toLocaleString('en'); }); }
  function trofi(k) { var baru = []; [['ikon', k.presiden], ['pendebat', k.menangDebat >= 3], ['aktivis', k.program >= 5], ['belia', k.antarabangsa > 0]].forEach(function (z) { if (z[1] && k.trofi.indexOf(z[0]) < 0) { k.trofi.push(z[0]); baru.push(TROFI.filter(function (q) { return q.id === z[0]; })[0].nama); } }); return baru; }
  function simpan(x, k, kes, log, stres) {
    var b = trofi(k); x.kampus = k; if (b.length) { kes.reputasi = (kes.reputasi || 0) + b.length; } var r = S().applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: { pro: x }, log: log ? { tindakan: log[0], nama: log[1], peringkat: 'ahli' } : undefined });
    if (r.ok && stres) { var ST = modul('MyPolitikStres', 'stress.js'); if (ST && ST.laras) { ST.laras({ stress: stres }); } } return { ok: r.ok, ralat: r.ralat, trofi: b, nota: b.length ? ' 🏆 Pencapaian baharu: ' + b.join(', ') + '.' : '' };
  }
  function buat(id, o) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return { ok: false, ralat: e }; } var A = AKTIVITI.filter(function (z) { return z.id === id; })[0], x = salin(p.pro), k = get(p), kes = { ap: -A.ap }, z = A.k, jaya = true; x.guna = x.guna || {}; x.guna['k_' + id] = (x.guna['k_' + id] || 0) + 1;
    if (A.peluang) { jaya = ((o && o.rng) || S().rngBerbenih([p.id, 'debat', p.tahun, p.bulan].join('|')))() * 100 < peluangDebat(p); z = jaya ? A.k : A.gagal; if (jaya) { k.menangDebat++; } }
    if (id === 'program') { k.program++; } if (id === 'antarabangsa') { k.antarabangsa++; k.antaraTahun = p.tahun; } if (A.kump === 'luar') { k.luar++; }
    kenakan(x, k, z, kes); var r = simpan(x, k, kes, ['kampus_' + id, A.nama], z.stres); return r.ok ? { ok: true, jaya: jaya, trofi: r.trofi, mesej: (A.peluang ? (jaya ? 'Pasukan anda menang debat!' : 'Pasukan anda kalah tipis.') : A.nama + '.') + ' ' + teks(z).join(', ') + '.' + r.nota } : { ok: false, ralat: r.ralat };
  }
  /* ---------- persatuan, parti, MPP ---------- */
  function semakPersatuan(p) { var k = get(p); return !aktif(p) ? 'Tidak berkenaan.' : k.persatuan >= 2 ? 'Anda sudah Presiden persatuan.' : k.persatuan === 1 && k.popular < 25 ? 'Perlu Populariti 25' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
  function naikPersatuan() { var p = S().loadPlayer(), e = semakPersatuan(p); if (e) { return { ok: false, ralat: e }; } var x = salin(p.pro), k = get(p); k.persatuan++; k.popular = clamp(k.popular + 3, 0, 100); var r = simpan(x, k, { ap: -1 }, ['kampus_persatuan', k.persatuan === 2 ? 'Menjadi Presiden persatuan' : 'Menjadi AJK persatuan']); return r.ok ? { ok: true, mesej: k.persatuan === 2 ? 'Anda kini Presiden persatuan mahasiswa.' : 'Anda kini AJK persatuan mahasiswa.' } : { ok: false, ralat: r.ralat }; }
  /** Sertai sayap pemuda parti sebagai penyokong; parti itu diutamakan apabila jemputan parti datang kemudian. */
  function sertaiParti(kod) {
    var p = S().loadPlayer(), F = PF(); if (!aktif(p)) { return { ok: false, ralat: 'Tidak berkenaan.' }; } var k = get(p), x = salin(p.pro); if (kod && !F.partiSesuai(p).some(function (z) { return z.kod === kod; })) { return { ok: false, ralat: 'Parti tidak sah.' }; } if ((Number(p.ap) || 0) < 1) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    k.parti = kod; if (kod) { k.luar++; } var kes = { ap: -1 }; if (kod) { kenakan(x, k, { ip: 5, ken: 4, dis: 10 }, kes); } var r = simpan(x, k, kes, ['kampus_parti', kod ? 'Menyertai sayap pemuda parti' : 'Keluar daripada sayap pemuda parti']); return r.ok ? { ok: true, mesej: kod ? 'Anda menjadi sukarelawan sayap pemuda. IP +5, Kenalan +4, Disiplin +10.' : 'Anda keluar daripada sayap pemuda.' } : { ok: false, ralat: r.ralat };
  }
  /** Calon jawatan MPP: [{ aras, nama, peluang, syarat:[..], sebab }] */
  function calon(p) {
    var k = get(p), x = p.pro, buka = kursi(p), pg = pngkKini(p); return [1, 2, 3, 4].map(function (i) {
      var M = MPP[i], pernah = Math.max(k.mpp, k.sejarah.reduce(function (a, z) { return Math.max(a, z.aras); }, 0)), e = !buka ? 'Pilihan raya kampus belum dibuka' : k.undiSem === x.belajar.sem ? 'Anda sudah bertanding tahun ini' : k.gantung > 0 ? 'Anda digantung daripada aktiviti kampus.' : pernah < M.dari ? 'Perlu pernah menjadi ' + MPP[M.dari].nama : pg < CONFIG.PNGK ? 'Perlu PNGK 2.5' : k.popular < M.pop ? 'Perlu Populariti ' + M.pop : x.kenalan < M.ken ? 'Perlu Kenalan ' + M.ken : (Number(p.ap) || 0) < 2 ? 'AP tidak mencukupi.' : '';
      return { aras: i, nama: M.nama, kini: k.mpp === i, peluang: Math.round(clamp(40 + (k.popular - M.pop) * 1.1 + (x.kenalan - M.ken) / 3 + k.persatuan * 4 - Math.max(0, k.disiplin - 30) / 3, 15, 92)), sebab: e };
    });
  }
  function tanding(i, o) {
    var p = S().loadPlayer(); if (!aktif(p)) { return { ok: false, ralat: 'Tidak berkenaan.' }; } var c = calon(p)[i - 1]; if (!c || c.sebab) { return { ok: false, ralat: c ? c.sebab : 'Tidak sah.' }; }
    var x = salin(p.pro), k = get(p), ya = ((o && o.rng) || S().rngBerbenih([p.id, 'mpp', p.tahun, p.bulan].join('|')))() * 100 < c.peluang, kes = { ap: -2 }, undi = ya ? 51 + Math.round((c.peluang - 15) / 4) : 35 + Math.round(c.peluang / 8); k.undiSem = x.belajar.sem;
    if (ya) { k.mpp = i; k.mppHingga = (x.turn || 0) + CONFIG.PENGGAL; k.presiden = k.presiden || i === 4; k.sejarah = k.sejarah.concat([{ aras: i, tahun: p.tahun }]).slice(-6); kenakan(x, k, { ip: 6 + i * 4, ken: 3 + i, pop: 5, rep: i >= 3 ? 1 : 0 }, kes); } else { k.popular = clamp(k.popular - 3, 0, 100); kes.ip = 2; }
    var r = simpan(x, k, kes, ['kampus_undi', (ya ? 'Menang: ' : 'Kalah: ') + c.nama], 2); return r.ok ? { ok: true, jaya: ya, undi: undi, nama: c.nama, mesej: (ya ? 'Anda menang jawatan ' + c.nama + ' dengan ' + undi + '% undi.' : 'Anda kalah jawatan ' + c.nama + ' dengan ' + undi + '% undi.') + r.nota } : { ok: false, ralat: r.ralat };
  }
  function semakBelia(p) { var k = get(p); return !aktif(p) ? 'Tidak berkenaan.' : k.belia ? 'Anda sudah dilantik.' : k.mpp < 3 ? 'Perlu Timbalan Presiden atau Presiden MPP' : k.popular < 65 ? 'Perlu Populariti 65' : p.pro.kenalan < 50 ? 'Perlu Kenalan 50' : (Number(p.ap) || 0) < 3 ? 'AP tidak mencukupi.' : ''; }
  function jadiBelia() { var p = S().loadPlayer(), e = semakBelia(p); if (e) { return { ok: false, ralat: e }; } var x = salin(p.pro), k = get(p), kes = { ap: -3 }; k.belia = true; kenakan(x, k, { ip: 25, rep: 3, ken: 8 }, kes); var r = simpan(x, k, kes, ['kampus_belia', 'Wakil mahasiswa kebangsaan']); return r.ok ? { ok: true, mesej: 'Anda dilantik wakil mahasiswa kebangsaan. IP +25, Reputasi +3, Kenalan +8.' + r.nota } : { ok: false, ralat: r.ralat }; }
  /* ---------- peristiwa ---------- */
  function acara(p) { var k = get(p), e = k.acara ? PERISTIWA.filter(function (z) { return z.id === k.acara; })[0] : null; return e && aktif(p) ? { id: e.id, ikon: e.ikon, tajuk: e.tajuk, isi: e.isi, pilih: e.pilih.map(function (z) { return { nama: z[0], kesan: teks(z[1]), boleh: !(z[1].myr < 0 && (Number(p.myr) || 0) < -z[1].myr) }; }) } : null; }
  function jawab(i) {
    var p = S().loadPlayer(), a = acara(p), q = a && a.pilih[i]; if (!q) { return { ok: false, ralat: 'Tiada peristiwa.' }; } if (!q.boleh) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; } var z = PERISTIWA.filter(function (y) { return y.id === a.id; })[0].pilih[i][1], x = salin(p.pro), k = get(p), kes = {}; k.acara = null; kenakan(x, k, z, kes);
    var r = simpan(x, k, kes, ['kampus_acara', a.tajuk], z.stres); return r.ok ? { ok: true, mesej: (teks(z).join(', ') || 'Tiada kesan') + '.' + r.nota } : { ok: false, ralat: r.ralat };
  }
  /** Dipanggil oleh js/profesional.js prosesGiliran (x diubah terus). Pulang { ev, kes, gantung, buang }. */
  function giliran(p, x, r) {
    var k = get(p), ev = [], D = CONFIG.DISIPLIN, o = { ev: ev, gantung: false, buang: false, kes: {} };
    if (k.acara) { k.acara = null; } k.popular = clamp(k.popular - 1, 0, 100); if (k.mpp && x.turn >= k.mppHingga) { ev.push({ jenis: 'pro', mesej: '🗳️ Penggal anda sebagai ' + MPP[k.mpp].nama + ' tamat.' }); k.mpp = 0; }
    if (k.gantung > 0) { k.gantung--; }
    if (k.disiplin >= D.buang) { o.buang = true; ev.push({ jenis: 'pro', mesej: '❌ Lembaga Tatatertib membuang anda daripada universiti.' }); }
    else if (k.disiplin >= D.gantung) { o.gantung = true; k.gantung = 3; k.mpp = 0; k.disiplin = 45; k.amaran = true; ev.push({ jenis: 'pro', mesej: '⛔ Anda digantung satu semester kerana mata disiplin tinggi. Jawatan MPP dilucutkan.' }); }
    else if (k.disiplin >= D.amaran && !k.amaran) { k.amaran = true; ev.push({ jenis: 'pro', mesej: '⚠️ Pejabat Hal Ehwal Pelajar memberi surat amaran. Mata disiplin 70 membawa penggantungan.' }); } else if (k.disiplin < 25) { k.amaran = false; }
    k.disiplin = clamp(k.disiplin - D.susut, 0, 100);
    if (!o.buang && k.gantung <= 0 && r() < CONFIG.PERISTIWA) { var L = PERISTIWA.filter(function (z) { return k.lalu.indexOf(z.id) < 0 && (!z.p || k.persatuan) && (!z.m || k.mpp >= z.m); }); if (L.length) { var e = L[Math.floor(r() * L.length)]; k.acara = e.id; k.lalu = k.lalu.concat([e.id]).slice(-7); } }
    x.kampus = k; return o;
  }
  /** Bekal ke politik (js/profesional.js bekal): mengikut peringkat tertinggi. */
  function bekal(p) { if (!p || !p.pro || !p.pro.kampus) { return { reputasi: 0, ip: 0 }; } var a = aras(p); return { reputasi: Math.floor(a / 2), ip: a * 5 }; }
  function keadaan(p) {
    var k = get(p), a = aras(p); return Object.assign(k, { aras: a, arasNama: ARAS[a], mppNama: k.mpp ? MPP[k.mpp].nama : '', persatuanNama: ['', 'AJK persatuan', 'Presiden persatuan'][k.persatuan], buka: kursi(p), peristiwa: acara(p), calon: calon(p), sebabPersatuan: semakPersatuan(p), sebabBelia: semakBelia(p), peluangDebat: peluangDebat(p),
      aktiviti: AKTIVITI.map(function (z) { return { id: z.id, kump: z.kump, ikon: z.ikon, nama: z.nama, ap: z.ap, kesan: teks(z.k), peluang: z.peluang ? peluangDebat(p) : null, sebab: semak(p, z.id) }; }) });
  }
  return { CONFIG: CONFIG, AKTIVITI: AKTIVITI, MPP: MPP, ARAS: ARAS, TROFI: TROFI, PERISTIWA: PERISTIWA, get: get, aktif: aktif, aras: aras, semak: semak, buat: buat, semakPersatuan: semakPersatuan, naikPersatuan: naikPersatuan, sertaiParti: sertaiParti, calon: calon, tanding: tanding, jadiBelia: jadiBelia, acara: acara, jawab: jawab, giliran: giliran, bekal: bekal, keadaan: keadaan, teks: teks };
});
/* js/kampus-ui.js */
;/* ==========================================================================
   Nusa Politik — js/kampus-ui.js   (v16.53, baris 165, 170, 172, 173)
   Kad kampus Sarjana Muda: Belajar, Persatuan, MPP, Politik luar, Rekod. Dipanggil oleh js/profesional-ui.js. Logik: js/kampus.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, K = W.MyPolitikKampus, M = W.MyPolitikProfesional, S = W.MyPolitikSave, tab = 'belajar'; if (!K || !M || !S) { return; }
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function t(s) { return '<span>' + s + '</span>'; }
  var kv = W.NusaAsas.kv;
  function meter(n, l, kls) { return '<div class="pfk-m' + (kls ? ' ' + kls : '') + '"><div><span>' + l + '</span><b data-i18n-skip>' + n + '</b></div><i role="img" aria-label="' + l + ' ' + n + '"><u style="width:' + n + '%"></u></i></div>'; }
  function opsi(a, ik, nm, sb, kn, mati) { return '<button type="button" class="pfk-o" data-kps="' + a + '"' + (mati ? ' disabled' : '') + '><i aria-hidden="true">' + ik + '</i><span class="pfk-t"><b>' + nm + '</b>' + (sb ? '<small>' + sb + '</small>' : '') + '</span>' + (kn ? '<em>' + kn + '</em>' : '') + '</button>'; }
  function kunci(s) { return '🔒 ' + t(esc(s)); }
  function senarai(k, kump) { return k.aktiviti.filter(function (a) { return a.kump === kump; }).map(function (a) { return opsi('buat:' + a.id, a.ikon, a.nama, a.sebab && !/^AP/.test(a.sebab) ? kunci(a.sebab) : (a.peluang ? t('Peluang ' + a.peluang + '%') + ' · ' : '') + a.kesan.map(t).join(' · '), a.ap + ' AP', !!a.sebab); }).join(''); }

  var TAB = [['belajar', '📖', 'Belajar'], ['kampus', '🏕️', 'Kampus'], ['mpp', '🗳️', 'MPP'], ['luar', '🚩', 'Politik'], ['rekod', '🏆', 'Rekod']];
  /** belajar = HTML bahagian pengajian daripada js/profesional-ui.js. */
  function kad(p, x, belajar) {
    var k = x.kampus, h = '', isi = { belajar: belajar };
    if (k.peristiwa) { h += '<section class="card pfk kps-e"><h2 class="card__title">' + k.peristiwa.ikon + ' ' + t(k.peristiwa.tajuk) + '</h2><p class="note">' + k.peristiwa.isi + '</p>' + k.peristiwa.pilih.map(function (z, i) { return opsi('jawab:' + i, ['🅰️', '🅱️', '🅾️'][i], z.nama, z.kesan.map(t).join(' · ') || 'Tiada kesan', '', !z.boleh); }).join('') + '</section>'; }
    isi.kampus = kv('Peranan persatuan', k.persatuanNama ? t(k.persatuanNama) : 'Belum menyertai') + (k.persatuan < 2 ? opsi('persatuan', '🙌', k.persatuan ? 'Bertanding Presiden persatuan' : 'Jadi AJK persatuan', k.sebabPersatuan && !/^AP/.test(k.sebabPersatuan) ? kunci(k.sebabPersatuan) : 'Membuka peristiwa pengurusan persatuan', '1 AP', !!k.sebabPersatuan) : '') + senarai(k, 'kampus');
    isi.mpp = (k.mppNama ? kv('Jawatan sekarang', t(k.mppNama)) : '') + '<p class="note">' + (k.buka ? '🗳️ ' + t('Pilihan raya kampus dibuka giliran ini.') : t('Pilihan raya kampus diadakan sekali setahun, pada giliran kedua semester ganjil.')) + '</p>' +
      k.calon.map(function (c) { return opsi('tanding:' + c.aras, ['', '👤', '📌', '🥈', '👑'][c.aras], c.nama, c.kini ? 'Jawatan anda sekarang' : c.sebab ? kunci(c.sebab) : t('Peluang ' + c.peluang + '%'), '2 AP', !!c.sebab || c.kini); }).join('') +
      opsi('belia', '🇲🇾', 'Wakil mahasiswa kebangsaan', k.belia ? 'Sudah dilantik' : k.sebabBelia && !/^AP/.test(k.sebabBelia) ? kunci(k.sebabBelia) : 'Pelantikan peringkat kebangsaan', '3 AP', !!k.sebabBelia) + '<h3>Tugas dan kempen</h3>' + senarai(k, 'mpp');
    var pr = M.partiSesuai(p); isi.luar = '<p class="note">⚠️ ' + t('Setiap aktiviti menambah mata disiplin. 40: surat amaran. 70: digantung satu semester. 100: dibuang universiti.') + '</p>' + senarai(k, 'luar') + '<h3>Sayap pemuda parti</h3>' +
      (k.parti ? kv('Penyokong', '<span data-i18n-skip data-jenama-skip>' + esc(k.parti) + '</span>') + '<p class="note">' + t('Parti ini akan menjemput anda selepas tamat pengajian.') + '</p>' + opsi('parti:', '🚪', 'Keluar daripada sayap pemuda', '', '1 AP', p.ap < 1) : '<div class="kps-p">' + pr.map(function (z) { return '<button type="button" class="btn btn--sm" data-kps="parti:' + z.kod + '"' + (p.ap < 1 || k.gantung ? ' disabled' : '') + ' data-i18n-skip data-jenama-skip>' + esc(z.kod) + '</button>'; }).join('') + '</div>');
    isi.rekod = '<ol class="kps-l">' + K.ARAS.map(function (n, i) { return '<li class="' + (i === k.aras ? 'is-kini' : i < k.aras ? 'is-siap' : '') + '"><b data-i18n-skip>' + (i < k.aras ? '✓' : i + 1) + '</b><span>' + n + '</span></li>'; }).join('') + '</ol><h3>Pencapaian mahasiswa</h3>' + K.TROFI.map(function (z) { var ada = k.trofi.indexOf(z.id) >= 0; return '<div class="kps-t' + (ada ? ' is-ada' : '') + '"><i aria-hidden="true">' + (ada ? z.ikon : '🔒') + '</i><span><b>' + z.nama + '</b><small>' + z.syarat + '</small></span></div>'; }).join('') +
      kv('Program kemasyarakatan', '<span data-i18n-skip>' + k.program + '</span>') + kv('Debat dimenangi', '<span data-i18n-skip>' + k.menangDebat + '</span>');
    return h + '<section class="card pfk"><h2 class="card__title">🎓 ' + t(k.arasNama) + '</h2>' + (k.gantung ? '<p class="note">⛔ ' + t('Digantung daripada aktiviti kampus: ' + k.gantung + ' giliran lagi') + '</p>' : '') + '<div class="kps-m">' + meter(k.popular, 'Populariti kampus') + meter(k.disiplin, 'Mata disiplin', k.disiplin >= 40 ? 'is-merah' : '') + '</div>' +
      '<div class="kps-tab" role="tablist" aria-label="Kehidupan kampus">' + TAB.map(function (z) { return '<button type="button" role="tab" aria-selected="' + (tab === z[0]) + '" data-kps="tab:' + z[0] + '"><i aria-hidden="true">' + z[1] + '</i><span>' + z[2] + '</span></button>'; }).join('') + '</div>' + isi[tab] + '</section>';
  }
  function lapor(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); } if (r.ok && W.MyPolitikUndo && W.MyPolitikUndo.rawak && r.jaya != null) { W.MyPolitikUndo.rawak(); } if (U().render) { U().render(); } }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-kps]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-kps').split(':');
    if (a[0] === 'tab') { tab = a[1]; if (U().render) { U().render(); } } else if (a[0] === 'buat') { lapor(K.buat(a[1])); } else if (a[0] === 'persatuan') { lapor(K.naikPersatuan()); } else if (a[0] === 'belia') { lapor(K.jadiBelia()); } else if (a[0] === 'parti') { lapor(K.sertaiParti(a[1] || '')); } else if (a[0] === 'jawab') { lapor(K.jawab(Number(a[1]))); }
    else if (a[0] === 'tanding') { var r = K.tanding(Number(a[1])); lapor(r); if (r.ok) { if (r.jaya) { try { W.MyPolitikSFX.sorak(); } catch (e) { /* tiada bunyi */ } } await U().modal({ tajuk: r.jaya ? '🎉 Anda menang!' : '😔 Anda kalah', isi: '<p>' + t(esc(r.mesej)) + '</p>', butang: [{ label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }); } }
  });
  var st = D.createElement('style'); st.textContent = '.kps-e{border-color:#1f3a93;box-shadow:4px 4px 0 #1f3a93}.kps-m{display:grid;grid-template-columns:1fr 1fr;gap:12px}.is-merah u{background:#D0021B!important}.kps-tab{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin:10px 0}.kps-tab button{min-height:50px;padding:4px 2px;font:inherit;font-size:.74rem;font-weight:700;color:#111;background:#fff;border:2px solid #111;border-radius:10px;cursor:pointer}.kps-tab i{display:block;font-style:normal;font-size:1.1rem}.kps-tab [aria-selected=true]{background:#111;color:#FFE45C}' +
    '.kps-p{display:flex;flex-wrap:wrap;gap:7px}.kps-p .btn{background:#fff;color:#111}.kps-l{list-style:none;margin:4px 0 0;padding:0;display:grid;gap:5px}.kps-l li{display:flex;gap:10px;align-items:center;padding:7px 11px;border:2px solid #111;border-radius:10px;background:#f1f1f3;color:#111;font-weight:700;font-size:.9rem}.kps-l b{min-width:18px;text-align:center}.kps-l .is-siap{background:#dff3e4}.kps-l .is-kini{background:#FFE45C;box-shadow:3px 3px 0 #111}' +
    '.kps-t{display:flex;gap:10px;align-items:center;padding:7px 0;opacity:.65}.kps-t.is-ada{opacity:1}.kps-t i{font-style:normal;font-size:1.4rem}.kps-t b,.kps-t small{display:block}.kps-t small{font-size:.8rem}';
  D.head.appendChild(st); W.NusaKampusUI = { kad: kad };
})(window);
/* js/profesional-ui.js */
;/* ==========================================================================
   Nusa Politik — js/profesional-ui.js   (v16.49, mockup v16-pendidikan-kerjaya dipersetujui; peringkat 1)
   Panel sebelum politik: pengajian (kursus, universiti, bayaran), kampus, mencari kerja, kerja semasa, masuk politik. Logik: js/profesional.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikProfesional, S = W.MyPolitikSave; if (!M || !S) { return; } var C = M.CONFIG, plh = { kursus: null, uni: null, bayar: 'pinjaman', sek: 'awam' }, sibuk = false;
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function t(s) { return '<span>' + s + '</span>'; }
  function sk(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }
  function kv(a, b, k) { return '<div class="kv"><span>' + a + '</span><b' + (k ? ' class="' + k + '"' : '') + '>' + b + '</b></div>'; }
  function meter(n, l, v) { return '<div class="pfk-m"><div><span>' + l + '</span><b data-i18n-skip>' + v + '</b></div><i role="img" aria-label="' + esc(l) + ' ' + v + '"><u style="width:' + Math.max(0, Math.min(100, n)) + '%"></u></i></div>'; }
  function opsi(a, on, ik, nm, sb, kn, mati) { return '<button type="button" class="pfk-o" data-pfk="' + a + '"' + (on == null ? '' : ' aria-pressed="' + !!on + '"') + (mati ? ' disabled' : '') + '><i aria-hidden="true">' + ik + '</i><span class="pfk-t"><b>' + nm + '</b>' + (sb ? '<small>' + sb + '</small>' : '') + '</span>' + (kn ? '<em>' + kn + '</em>' : '') + '</button>'; }
  function kad(tj, isi, kls) { return '<section class="card pfk ' + (kls || '') + '"><h2 class="card__title">' + tj + '</h2>' + isi + '</section>'; }
  function dana(n) { return n >= 1000 ? 'RM ' + (Math.round(n / 100) / 10) + 'k' : rm(n); }

  /* ---------- kepala ---------- */
  function atas(p, x) {
    return kad(t(x.gelaran), kv('Dana', rm(p.myr)) + (x.hutang ? kv('Pinjaman pendidikan', rm(x.hutang), 'neg') : '') + meter(x.kenalan, 'Rangkaian kenalan', x.kenalan) + meter(Number(p.stress) || 0, 'Stres', Math.round(Number(p.stress) || 0)) + (x.pengalaman ? kv('Pengalaman', tahunS(x.pengalaman).trim()) : '') +
      x.akademik.map(function (a) { var k = M.cariK(a.kursus), u = M.cariU(a.uni); return '<div class="kv"><span>🎓 ' + t(M.TAHAP[a.tahap]) + ' ' + t(k.nama) + ' · ' + sk(u.nama) + '</span><b data-i18n-skip>' + a.pngk.toFixed(2) + '</b></div>'; }).join(''));
  }
  /* ---------- pilih pengajian ---------- */
  function mohon(p, x) {
    var th = x.seterusnya, k0 = x.akademik.length ? x.akademik[x.akademik.length - 1].kursus : null; if (!th) { return ''; } if (k0) { plh.kursus = k0; } var k = plh.kursus ? M.cariK(plh.kursus) : null, L = k ? M.universiti(p, k.kod, th).filter(function (u) { return u.sek === plh.sek; }) : [];
    var u = L.filter(function (z) { return z.kod === plh.uni; })[0], h = kv(x.akademik.length ? 'PNGK ijazah terakhir' : 'Keputusan pra-universiti', '<span data-i18n-skip>' + x.pngkMasuk.toFixed(2) + '</span>');
    if (!k0) { h += '<h3>Pilih kursus</h3>' + (k ? opsi('kursus:', true, k.ikon, k.nama, t(k.tahun + ' tahun') + ' · ' + t(k.kerja), 'Tukar') : '<div class="pfk-g">' + M.KURSUS.map(function (z) { return opsi('kursus:' + z.kod, null, z.ikon, z.nama, t(z.tahun + ' tahun') + ' · ' + t(z.kerja), dana(z.yuran)); }).join('') + '</div>'); }
    if (k) {
      h += '<h3>Pilih universiti</h3><div class="pfk-s" role="group" aria-label="Jenis universiti">' + [['awam', '🏛️ Awam'], ['swasta', '🏢 Swasta'], ['luar', '✈️ Luar negara']].map(function (z) { return '<button type="button" class="btn btn--sm" data-pfk="sek:' + z[0] + '" aria-pressed="' + (plh.sek === z[0]) + '">' + z[1] + '</button>'; }).join('') + '</div>' +
        (L.length ? L.map(function (z) { return opsi('uni:' + z.kod, plh.uni === z.kod, z.ikon, sk(z.nama), z.sebab ? '🔒 ' + t(z.sebab) : t('PNGK ' + z.min.toFixed(1)) + ' · ' + t(z.sem + ' semester') + ' · <span data-i18n-skip>' + '★★★★★'.slice(0, z.prestij) + '</span>', dana(z.yuran), !!z.sebab); }).join('') : '<p class="note">Kursus ini tidak ditawarkan di sini.</p>');
    }
    if (u) {
      var bs = M.bolehBiasiswa(x, u), e = M.semakDaftar(p, k.kod, u.kod, plh.bayar);
      h += '<h3>Cara bayar</h3>' + opsi('bayar:biasiswa', plh.bayar === 'biasiswa', '🏅', 'Biasiswa', bs ? 'Yuran percuma dan elaun. Kekalkan PNGK 3.0.' : '🔒 ' + t('Perlu PNGK ' + (u.sek === 'luar' ? C.BIASISWA.luar : C.BIASISWA.min)), '', !bs) + opsi('bayar:pinjaman', plh.bayar === 'pinjaman', '🏦', 'Pinjaman', 'Bayar balik 10% gaji selepas bekerja', '') + opsi('bayar:sendiri', plh.bayar === 'sendiri', '💵', 'Bayar sendiri', t(rm(u.yuran / u.sem) + ' setiap semester'), '') +
        (e ? '<p class="note">🔒 ' + t(esc(e)) + '</p>' : '') + '<button type="button" class="btn btn--gold btn--block" data-pfk="daftar"' + (e ? ' disabled' : '') + '>🎓 Daftar pengajian</button>';
    }
    return kad(x.akademik.length ? '📘 ' + t('Sambung ' + M.TAHAP[th]) : '🎓 ' + t('Mohon universiti'), h);
  }
  /* ---------- profesional: ijazah yang sudah ada ---------- */
  function pilihIjazah(p) {
    var k = plh.kursus ? M.cariK(plh.kursus) : null, h = '<p class="note">Anda baru menamatkan ijazah. Pilih kursus dan universiti anda.</p>' + (k ? opsi('kursus:', true, k.ikon, k.nama, t(k.kerja), 'Tukar') : '<div class="pfk-g">' + M.KURSUS.map(function (z) { return opsi('kursus:' + z.kod, null, z.ikon, z.nama, t(z.kerja)); }).join('') + '</div>');
    if (k) { h += '<h3>Universiti</h3><div class="pfk-g">' + M.universiti(p, k.kod, 'ijazah').filter(function (u) { return u.sek !== 'luar' && u.sebab !== 'Bumiputera sahaja'; }).map(function (u) { return opsi('ij:' + u.kod, null, u.ikon, sk(u.nama), '<span data-i18n-skip>' + '★★★★★'.slice(0, u.prestij) + '</span>'); }).join('') + '</div>'; } return kad('🎓 ' + t('Apakah ijazah anda?'), h);
  }
  function tindakan(x) { return x.tindakan.length ? '<h3>Guna AP giliran ini</h3>' + x.tindakan.map(function (z) { return opsi('buat:' + z.id, null, z.ikon, z.nama, z.sebab && !/^AP/.test(z.sebab) ? '🔒 ' + t(z.sebab) : t(z.kesan), z.ap + ' AP', !!z.sebab); }).join('') : ''; }
  function kampus(p, x) {
    var b = x.belajar, i = x.info, g = x.pngkKini, sem = t('Semester ' + b.sem) + ' <small class="pfk-k" data-i18n-skip>' + b.sem + ' / ' + b.jum + '</small>', isi = '<p class="note">' + i.ikon + ' ' + t(i.tahap) + ' ' + t(i.kursus) + ' · ' + sk(i.uni) + '</p>' + (g == null ? kv('PNGK', 'Belum ada') : meter(g / 4 * 100, 'PNGK', g.toFixed(2))) +
      kv('Bahagian semester', '<span data-i18n-skip>' + (b.separuh + 1) + ' / ' + x.tempo.bahagian + '</span>') + kv('Ulang kaji semester ini', b.studi + ' kali') + kv('Yuran', b.bayar === 'biasiswa' ? 'Biasiswa' : b.bayar === 'pinjaman' ? 'Pinjaman' : 'Bayar sendiri') + tindakan(x) + '<button type="button" class="btn btn--ghost btn--sm" data-pfk="berhenti" style="margin-top:10px">Berhenti belajar</button>';
    return x.kampus && W.NusaKampusUI ? W.NusaKampusUI.kad(p, x, '<h3>' + sem + '</h3>' + isi) : kad('📚 ' + sem, isi);   // v16.53: kehidupan kampus Sarjana Muda
  }
  function kerja(p, x) {
    var k = x.kerjaInfo; return kad('💼 ' + t(k.nama) + ' <small class="pfk-k">' + (k.sektor === 'awam' ? 'Sektor awam' : 'Sektor swasta') + '</small>', kv('Gaji kasar', rm(k.gaji)) + kv('Simpanan selepas sara hidup', '+' + rm(k.bersih) + ' <small>sebulan</small>', 'pos') + meter(k.prestasi, 'Prestasi kerja', k.prestasi + '%') + kv('Tempoh berkhidmat', k.bulan + ' bulan') +
      '<p class="note">' + (k.sektor === 'awam' ? 'Stabil. Kenaikan gaji sehingga 4.5% setahun.' : 'Prestasi tinggi menaikkan gaji lebih cepat. Prestasi bawah 30% berisiko diberhentikan.') + '</p>' + tindakan(x) + '<button type="button" class="btn btn--ghost btn--sm" data-pfk="letak" style="margin-top:10px">Letak jawatan</button>');
  }
  /* ---------- v16.52: tangga kerjaya ---------- */
  function tahunS(b) { return ((b >= 12 ? Math.floor(b / 12) + ' tahun ' : '') + (b % 12 ? b % 12 + ' bulan' : '')).trim(); }
  function tangga(x) {
    var g = x.tangga; if (!g) { return ''; } var n = g.naik, k = g.tukar;
    var h = '<ol class="pfk-tg">' + g.senarai.slice().reverse().map(function (z) { return '<li class="is-' + z.keadaan + '"><i aria-hidden="true">' + (z.keadaan === 'siap' ? '✓' : z.aras + 1) + '</i><span class="pfk-t"><b>' + z.nama + '</b><small>' + (z.keadaan === 'kini' ? 'Jawatan sekarang' : z.keadaan === 'siap' ? 'Selesai' : t(z.bulan / 12 + ' tahun pengalaman') + (z.sarjana ? ' · ' + t('Ijazah Sarjana') : '')) + '</small></span><em>' + (z.keadaan === 'kini' ? rm(x.kerja.gaji) : z.gaji ? dana(z.gaji) : '') + '</em></li>'; }).join('') + '</ol>';
    if (n) {
      h += '<h3>' + t('Kenaikan ke') + ' ' + t(n.nama) + '</h3>' + n.syarat.map(function (q) { return kv((q.lulus ? '✅ ' : '⬜ ') + t(q.nama), q.kod === 'sarjana' ? (q.lulus ? 'Ada' : 'Belum ada') : q.kod === 'bulan' ? t(tahunS(q.kini) || '0 bulan') + ' / ' + t(tahunS(q.perlu)) : '<span data-i18n-skip>' + q.kini + ' / ' + q.perlu + '</span>'); }).join('') +
        opsi('naik', null, '⬆️', 'Mohon naik pangkat', n.sebab ? '🔒 ' + t(n.sebab) : t('Peluang ' + n.peluang + '%') + ' · ' + t('Gaji ' + rm(n.gaji)), C.PANGKAT.ap + ' AP', !!n.sebab);
    } else { h += '<p class="note">🏆 ' + t('Anda berada di puncak tangga kerjaya ini.') + '</p>'; }
    if (k) { h += opsi('tukar', null, '🔁', 'Tukar syarikat', k.sebab ? '🔒 ' + t(k.sebab) : t('Gaji baharu ' + rm(k.gaji)) + ' · ' + t('prestasi mula semula'), C.TUKAR.ap + ' AP', !!k.sebab); }
    return kad('🪜 ' + (g.syarikat ? sk(g.syarikat) : t('Tangga kerjaya')), h);
  }
  function jemputan(x) {
    var j = x.jemputan; if (!j) { return ''; } return '<section class="card pfk pfk-j" data-jenama-skip><h2 class="card__title">🤝 ' + t('Jemputan parti') + '</h2><p><b data-i18n-skip>' + esc(j.nama) + '</b></p><p class="note"><span>"Kami perlukan orang seperti anda."</span> <span>Ketua Bahagian setempat</span></p>' +
      opsi('jemput:biasa', null, '🏛️', 'Sertai sebagai ahli biasa', j.sebab ? '🔒 ' + t(j.sebab) : 'Mula dari cawangan', 'Selamat', !!j.sebab) + opsi('jemput:calon', null, '🪂', 'Terus bertanding sebagai calon', j.sebabCalon ? '🔒 ' + t(j.sebabCalon) : 'Dicalonkan dalam pilihan raya pertama', 'Akar umbi −' + C.JEMPUT.akar, !!j.sebabCalon) +
      (j.awam ? '<p class="note">⚠️ ' + t('Penjawat awam mesti meletak jawatan dahulu.') + '</p>' : '') + '<button type="button" class="btn btn--ghost btn--sm" data-pfk="jemput:tolak" style="margin-top:10px">Tolak jemputan</button></section>';
  }
  /* v17.47 (baris 275): pasukan beruniform */
  function pasukan(p, x) {
    var B = W.MyPolitikBeruniform; if (!B || (x.kerja && B.pecah(x.kerja.id))) { return ''; } var L = B.senarai(p); if (!L.length || L.every(function (z) { return /^Umur/.test(z.sebab); })) { return ''; }
    return kad('🎽 ' + t('Pasukan beruniform'), '<p class="note">' + t('Latihan enam bulan, kemudian naik pangkat ikut tempoh khidmat.') + ' ' + t('Tidak boleh aktif berparti semasa berkhidmat.') + '</p>' + L.map(function (z) { return opsi('pasukan:' + z.ps, null, z.ikon, t(z.nama), z.sebab ? '🔒 ' + t(z.sebab) : t(z.pangkat) + ' · ' + t('Umur 18–' + z.maks) + ' · ' + t('Peluang ' + z.peluang + '%'), rm(z.gaji), !!z.sebab); }).join(''));
  }
  function latihan(x) {
    var l = x.kerja.latih, C0 = W.MyPolitikBeruniform.CONFIG.LATIH; return kad('🏋️ ' + t('Latihan') + ' <small class="pfk-k" data-i18n-skip>' + l.bulan + ' / ' + C0.bulan + '</small>', '<p class="note">' + x.kerjaInfo.ikon + ' ' + t(x.kerjaInfo.nama) + '</p>' + meter(l.cergas, 'Kecergasan', l.cergas + '%') + meter(l.disiplin, 'Disiplin', l.disiplin + '%') + kv('Elaun latihan', rm(x.kerja.gaji)) + '<p class="note">' + t('Kedua-duanya mesti ' + C0.lulus + '% ke atas pada bulan keenam. Jika tidak, latihan diulang.') + '</p>' + tindakan(x) + '<button type="button" class="btn btn--ghost btn--sm" data-pfk="letak" style="margin-top:10px">' + t('Keluar latihan') + '</button>');
  }
  function cari(p, x) {
    var L = M.jawatan(p); if (!L.length) { return ''; } var isi = '<p class="note">Setiap temu duga menggunakan 1 AP. Peluang ikut PNGK, pengalaman dan kenalan.</p>' + L.map(function (j) { var e = j.sebab || (p.ap < 1 ? 'AP tidak mencukupi.' : ''); return opsi('mohon:' + j.id + ':' + j.sektor, null, j.ikon, j.nama, t(j.sektor === 'awam' ? 'Awam' : 'Swasta') + ' · ' + (e ? '🔒 ' + t(e) : t('Peluang ' + j.peluang + '%')), rm(j.gaji), !!e); }).join('');
    return x.kerja ? '<details class="card pfk"><summary><b>🔎 ' + t('Cari kerja lain') + '</b></summary>' + isi + '</details>' : kad('🔎 ' + t('Jawatan kosong'), isi);
  }
  function politik(p, x) {
    var aw = x.kerja && x.kerja.sektor === 'awam'; return kad('🗳️ ' + t('Masuk politik'), '<p class="note">Bila-bila masa anda bersedia. Pengalaman, ijazah dan kenalan memberi Reputasi dan IP permulaan.</p>' + (aw ? '<p class="note">⚠️ ' + t('Penjawat awam mesti meletak jawatan dahulu.') + '</p>' : '') + (x.politik ? '<p class="note">🔒 ' + t(esc(x.politik)) + '</p>' : '') + '<button type="button" class="btn btn--primary btn--block" data-pfk="politik"' + (x.politik ? ' disabled' : '') + '>Mulakan kerjaya politik</button>');
  }
  function panel(p, id) {
    var x = M.keadaan(p); if (!x) { return ''; }
    if (id !== 'tindakan') { return kad('🔒 ' + t('Belum dibuka'), '<p class="note">Bahagian ini dibuka selepas anda memulakan kerjaya politik.</p><button type="button" class="btn btn--gold btn--sm" data-pfk="tab">🎓 ' + t('Pengajian dan kerjaya') + '</button>'); }
    if (x.pilih) { return atas(p, x) + pilihIjazah(p); }
    return '<div class="pfk-w">' + jemputan(x) + atas(p, x) + (x.fasa === 'belajar' ? kampus(p, x) : x.fasa === 'latihan' ? latihan(x) : x.fasa === 'kerja' ? kerja(p, x) + tangga(x) : x.akademik.length ? '' : mohon(p, x)) + (x.fasa === 'belajar' || x.fasa === 'latihan' ? '' : cari(p, x) + pasukan(p, x)) + (x.fasa === 'rehat' && x.akademik.length ? mohon(p, x) : '') + (x.fasa === 'rehat' ? kad('⏳ ' + t('Giliran ini'), tindakan(x)) : '') + politik(p, x) + '</div>';
  }
  function lapor(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); } }
  async function maju() {
    if (sibuk) { return; } var p = S.loadPlayer(), x = M.keadaan(p); if ((x.fasa === 'belajar' || x.fasa === 'kerja' || x.fasa === 'latihan') && p.ap >= 3) { var ya = await U().modal({ tajuk: 'Teruskan ke giliran seterusnya?', isi: '<p>' + t('Anda masih ada ' + p.ap + ' AP. AP tidak dibawa ke giliran seterusnya.') + '</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }); if (!ya) { return; } }
    sibuk = true; var r; try { r = M.maju(); } finally { sibuk = false; } if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (!r.ok) { lapor(r); return; } if (U().render) { U().render(); } if (r.tamat) { return; }
    var tm = (r.peristiwa || []).filter(function (z) { return z.jenis === 'pro_tamat'; })[0]; if (tm) { try { W.MyPolitikSFX.sorak(); } catch (e) { /* tiada bunyi */ } }
    if (tm && tm.grad && W.NusaGelaran3D && W.NusaGelaran3D.konvo) { try { if (await W.NusaGelaran3D.konvo(tm.grad)) { r.peristiwa = r.peristiwa.filter(function (z) { return z !== tm; }); tm = null; } } catch (e) { /* modal biasa */ } }   // v16.53 (baris 165)
    if ((r.peristiwa || []).length) { await U().modal({ tajuk: tm ? '🎓 Majlis konvokesyen' : '🗓️ ' + (r.bulan === 2 ? 'Dua bulan berlalu' : 'Tiga bulan berlalu'), isi: r.peristiwa.map(function (z) { return '<p>' + t(esc(z.mesej)) + '</p>'; }).join(''), butang: [{ label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }); }
    else if (U().toast) { U().toast((r.bulan === 2 ? 'Dua' : 'Tiga') + ' bulan berlalu. Dana ' + (r.dana < 0 ? '−' : '+') + 'RM ' + Math.abs(r.dana).toLocaleString('en') + '.', 'ok'); }
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pfk]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-pfk').split(':'), R = function () { if (U().render) { U().render(); } };
    if (a[0] === 'tab') { U().gotoTab('tindakan'); } else if (a[0] === 'kursus') { plh.kursus = a[1] || null; plh.uni = null; R(); } else if (a[0] === 'sek') { plh.sek = a[1]; plh.uni = null; R(); } else if (a[0] === 'uni') { plh.uni = a[1]; if (plh.bayar === 'biasiswa') { plh.bayar = 'pinjaman'; } R(); } else if (a[0] === 'bayar') { plh.bayar = a[1]; R(); }
    else if (a[0] === 'daftar') { lapor(M.daftar(plh.kursus, plh.uni, plh.bayar)); } else if (a[0] === 'ij') { lapor(M.pilihIjazah(plh.kursus, a[1])); } else if (a[0] === 'buat') { lapor(M.tindak(a[1])); } else if (a[0] === 'mohon') { lapor(M.mohonKerja(a[1], a[2])); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } }
    else if (a[0] === 'pasukan') { lapor(W.MyPolitikBeruniform.mohon(a[1])); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } }
    else if (a[0] === 'naik' || a[0] === 'tukar') { lapor(a[0] === 'naik' ? M.naikPangkat() : M.tukarSyarikat()); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } }
    else if (a[0] === 'jemput') {
      if (a[1] === 'tolak') { lapor(M.tolakJemputan()); return; }
      var jy = await U().modal({ tajuk: '🤝 Terima jemputan?', isi: '<p>' + t('Kehidupan sebelum politik tamat selepas anda memilih cawangan. Selepas ini satu giliran ialah sebulan.') + '</p>', butang: [{ label: 'Belum lagi', nilai: false }, { label: 'Ya, saya bersedia', nilai: true, kelas: 'btn--gold' }] }); if (!jy) { return; }
      var jr = M.terimaJemputan(a[1]); if (jr.ok) { W.location.assign(jr.url); } else { lapor(jr); }
    }
    else if (a[0] === 'letak' || a[0] === 'berhenti') { var y = await U().modal({ tajuk: a[0] === 'letak' ? 'Letak jawatan?' : 'Berhenti belajar?', isi: '<p>' + (a[0] === 'letak' ? 'Gaji anda berhenti serta-merta.' : 'Semester yang sudah siap tidak dikira jika anda mendaftar semula.') + '</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Ya, teruskan', nilai: true, kelas: 'btn--danger' }] }); if (y) { lapor(a[0] === 'letak' ? M.letak() : M.berhenti()); } }
    else if (a[0] === 'politik') { var z = await U().modal({ tajuk: '🗳️ Mulakan kerjaya politik?', isi: '<p>Anda tidak boleh kembali ke mod pengajian dan kerjaya. Selepas ini satu giliran ialah sebulan.</p>', butang: [{ label: 'Belum lagi', nilai: false }, { label: 'Ya, saya bersedia', nilai: true, kelas: 'btn--gold' }] }); if (z) { var q = M.masukPolitik(); lapor(q); if (q.ok && U().gotoTab) { U().gotoTab('profil'); if (U().subProfil) { U().subProfil('kerjaya'); } } } }
  });
  var st = D.createElement('style'); st.textContent = '.pfk-w{display:grid;gap:12px}.pfk-w>*{margin:0}.pfk h3{font-size:.95rem;font-weight:800;margin:14px 0 6px}.pfk .card__title{margin:0 0 6px}.pfk-k{float:right;font-weight:700;font-size:.8rem}.pfk-m{margin:8px 0}.pfk-m>div{display:flex;justify-content:space-between;font-size:.9rem}.pfk-m>i{display:block;height:11px;border:2px solid var(--border,#111);border-radius:7px;overflow:hidden;background:rgba(127,127,127,.18)}.pfk-m u{display:block;height:100%;background:#F2B705}' +
    '.pfk-o{display:grid;grid-template-columns:26px 1fr auto;gap:9px;align-items:center;width:100%;min-height:50px;margin:7px 0 0;padding:7px 11px;text-align:left;font:inherit;color:#111;background:#fff;border:2.5px solid #111;border-radius:11px;cursor:pointer}.pfk-o i{font-style:normal;font-size:1.25rem}.pfk-t{min-width:0}.pfk-o b{display:block;font-size:.95rem;line-height:1.25}.pfk-o small{display:block;font-size:.8rem;color:#444}.pfk-o em{font-style:normal;font-weight:800;font-size:.85rem;color:#0e6b36;white-space:nowrap}.pfk-o[aria-pressed=true]{background:var(--pilih, #FFF1A8);box-shadow:3px 3px 0 #111}.pfk-o:disabled{background:#e7e7ea;opacity:.75;cursor:default}' +
    '.pfk-tg{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:5px}.pfk-tg li{display:grid;grid-template-columns:26px 1fr auto;gap:9px;align-items:center;padding:6px 10px;border:2px solid #111;border-radius:10px;background:#fff;color:#111}.pfk-tg i{font-style:normal;font-weight:800;text-align:center}.pfk-tg b{display:block;font-size:.92rem}.pfk-tg small{display:block;font-size:.78rem;color:#444}.pfk-tg em{font-style:normal;font-weight:800;font-size:.85rem;white-space:nowrap}.pfk-tg .is-kini{background:#FFE45C;box-shadow:3px 3px 0 #111}.pfk-tg .is-siap{background:#dff3e4}.pfk-tg .is-kunci{background:#f1f1f3}.pfk-j{border-color:#0e6b36;box-shadow:4px 4px 0 #0e6b36}' +
    '.pfk-s{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.pfk-s .btn{background:#fff;color:#111;padding:6px 4px}.pfk-s .btn[aria-pressed=true]{background:#111;color:#FFE45C}.pfk .btn--block{margin-top:12px}@media(min-width:900px){.pfk-g{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}}';
  D.head.appendChild(st);
  W.NusaProfesional_UI = { panel: panel, maju: maju };
})(window);
/* js/mesyuarat2-ui.js */
;/* ==========================================================================
   Nusa Politik — js/mesyuarat2-ui.js   (v14.79)
   Paparan tab Mesyuarat & Usul untuk js/mesyuarat2.js: draf usul, mesyuarat AJK bulanan, resolusi, usul tidak percaya, minit;
   kawalan dalam setiap usul (lobi, pindaan, bahas interaktif). Dipanggil oleh app.js (panelMesyuarat).
   ========================================================================== */
(function (W) {
  'use strict';
  var M2 = W.MyPolitikMesyuarat2, S = W.MyPolitikSave;
  if (!M2 || !S) { return; }
  var C = M2.CONFIG;
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function nm(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }
  function rm(n) { return Number(n || 0).toLocaleString('en'); }
  function btn(act, label, sebab, kelas) { return '<button type="button" class="btn btn--sm ' + (kelas || 'btn--ghost') + '" data-m2="' + esc(act) + '"' + (sebab ? ' disabled title="' + esc(sebab) + '"' : '') + '>' + label + '</button>'; }
  function opsi(id, tajuk, kecil, boleh) { return '<li><button type="button" class="acara__opsi' + (boleh === false ? ' is-off' : '') + '" data-pilih="' + esc(id) + '"' + (boleh === false ? ' disabled' : '') + '><b>' + tajuk + '</b><small>' + kecil + '</small></button></li>'; }
  var NAMA_PER = { cawangan: 'Cawangan', bahagian: 'Bahagian', pau: 'PAU' };
  var STATUS_RES = { menunggu: '⏳', dilaksana: '✓', diabaikan: '✗' };
  var NAMA_PERANAN = { pembawa: 'Pembawa', pembahas: 'Pembahas', undi: 'Mengundi', presiden: 'Presiden' };

  /** Kad atas tab Mesyuarat. */
  function atas(p) {
    try {
      var r = M2.ringkasan(p), h = '<section class="card m2-kad"><h2 class="card__title" style="margin:0 0 6px">🧭 Gerak kerja mesyuarat</h2>';
      if (r.sasaran) {
        var T = C.TIDAK_PERCAYA.sasaran;
        h += '<div class="banner banner--warn"><strong>⚠️ Usul tidak percaya terhadap anda</strong><span>' + nm(r.sasaran.oleh) + ' <span>mengumpul tandatangan perwakilan untuk menjatuhkan anda sebagai Ketua Bahagian.</span></span> ' +
          btn('sasaran:pujuk', '🤝 Pujuk perwakilan (' + T.pujuk.ap + ' AP)', null, 'btn--gold') + ' ' + btn('sasaran:undi', '⚖️ Hadapi undian Mesyuarat Agung Khas', null) + '</div>';
      }
      if (r.ajk) {
        var a = r.ajk;
        h += '<div class="item"><div class="item__head"><div class="item__title">🗂️ ' + esc(a.nama) + ' <span>(bulan ini)</span></div><span class="status-chip' + (a.status === 'selesai' ? ' is-done' : ' is-open') + '">' + (a.status === 'selesai' ? 'Selesai' : 'Terbuka') + '</span></div>' +
          '<p class="item__desc"><span>Agenda:</span> <b>' + esc(a.tajuk) + '</b></p>';
        if (a.status === 'terbuka') { h += '<div class="roles">' + a.pilihan.map(function (c) { return btn('ajk:' + c.id, esc(c.label) + ' <small>' + kesTeks(c) + '</small>', null); }).join('') + '</div>'; }
        else { h += '<p class="item__desc">✓ <span>Keputusan:</span> ' + esc((a.pilihan.filter(function (c) { return c.id === a.dipilih; })[0] || {}).label || '') + '</p>'; }
        h += '<p class="note">Ponteng ' + C.AJK.ponteng + ' kali berturut-turut: surat amaran (Kesetiaan AJK ' + C.AJK.amaran + '). Ponteng kini: ' + a.ponteng + '.</p></div>';
      }
      // A: draf usul
      var dr = r.draf.filter(function (d) { return !d.sebab || d.draf; });
      if (dr.length) {
        h += '<h3 class="m2-h">✍️ Draf usul anda</h3>';
        dr.forEach(function (d) {
          if (d.draf) {
            h += '<div class="kv"><span>' + esc(NAMA_PER[d.peringkat]) + ': ' + esc(d.draf.tajuk) + ' <small>(' + esc(C.DRAF.nada[d.draf.nada].nama) + ')</small></span><b>' + (d.draf.penyokong ? '✓ ' + nm(d.draf.penyokong) : btn('penyokong:' + d.peringkat, '🤝 Cari penyokong (' + C.DRAF.ap + ' AP)', null)) + '</b></div>';
          } else { h += '<div class="kv"><span>' + esc(NAMA_PER[d.peringkat]) + '</span><b>' + btn('gubal:' + d.peringkat, '✍️ Gubal usul', null) + '</b></div>'; }
        });
        h += '<p class="note">Usul anda masuk ke agenda jika ada penyokong usul (seconder). Pembawa usul sendiri: IP ×' + C.DRAF.kredit + '.</p>';
      }
      // F: resolusi
      if (r.resolusi.length) {
        h += '<h3 class="m2-h">📌 Resolusi diluluskan</h3>' + r.resolusi.slice(0, 6).map(function (x) {
          return '<div class="kv"><span>' + esc(x.tajuk) + ' <small>(' + esc(NAMA_PER[x.peringkat]) + ' ' + x.tahun + (x.milik ? ', usul anda' : '') + ')</small></span><b>' + STATUS_RES[x.status] + ' ' + (x.status === 'menunggu' ? x.kemajuan + '% ' + btn('pantau:' + x.id, '🔍 Pantau', null) : esc({ dilaksana: 'Dilaksana', diabaikan: 'Diabaikan' }[x.status])) + '</b></div>';
        }).join('') + '<p class="note">Pantau pelaksanaan: ' + C.RESOLUSI.pantau.ap + ' AP, +' + C.RESOLUSI.pantau.n + '% (+' + C.RESOLUSI.pantau.pemegang + '% jika anda pemegang jawatan peringkat itu). Resolusi usul anda dilaksana: Reputasi +' + C.RESOLUSI.rep + '; diabaikan selepas 12 bulan: ' + C.RESOLUSI.kecewa + '.</p>';
      }
      // H: usul tidak percaya
      if (r.momentum) { h += '<p class="note">🚀 Momentum Bahagian: kekuatan pemilihan Bahagian +' + C.MOMENTUM.bonus + ' hingga ' + r.momentum + '.</p>'; }   // v14.81
      if (!r.tp.sebab) {
        var tp = r.tp, w = Math.round(tp.tandatangan / tp.sasaran * 100);
        h += '<h3 class="m2-h">⚠️ Usul tidak percaya terhadap Ketua Bahagian</h3><div class="loy__row"><div class="loy__label"><span>Tandatangan perwakilan (⅓ untuk Mesyuarat Agung Khas)</span><b>' + tp.tandatangan + ' / ' + tp.sasaran + '</b></div>' +
          '<div class="progress progress--sm"><div class="progress__bar" style="width:' + w + '%"></div></div></div><div class="roles">' +
          btn('tp', '✍️ Kumpul tandatangan (' + C.TIDAK_PERCAYA.ap + ' AP, RM ' + rm(C.TIDAK_PERCAYA.myr) + ')', tp.bulanIni ? 'Sudah mengumpul tandatangan bulan ini.' : null) + (tp.tandatangan >= tp.sasaran ? btn('egm', '⚖️ Mesyuarat Agung Khas', null, 'btn--gold') : '') + '</div>' +
          '<p class="note">Berjaya: Reputasi +' + C.TIDAK_PERCAYA.ganjaran.rep + ', IP +' + NusaIP(C.TIDAK_PERCAYA.ganjaran.ip) + '. Gagal: Reputasi ' + C.TIDAK_PERCAYA.gagal.rep + ', Kesetiaan AJK ' + C.TIDAK_PERCAYA.gagal.ajk + '.</p>';
      }
      // I: minit
      h += '<h3 class="m2-h">📚 Minit &amp; rekod</h3><p class="note"><span>Pembawa usul: ' + r.statistik.lulus + ' lulus / ' + r.statistik.ditolak + ' ditolak.</span>' + (r.pakatan ? ' <span>🤝 Pakatan puak: anda mesti menyokong</span> "' + esc(r.pakatan.tajuk) + '".' : '') + '</p>';
      if (r.minit.length) { h += r.minit.slice(0, 6).map(function (x) { return '<div class="kv"><span>' + x.tahun + ' · ' + esc(NAMA_PER[x.peringkat] || x.peringkat) + ': ' + esc(x.tajuk) + '</span><b>' + esc(NAMA_PERANAN[x.peranan] || x.peranan) + ' · ' + (x.lulus ? 'LULUS' : 'DITOLAK') + (x.ip ? ' · ' + (x.ip > 0 ? '+' : '') + x.ip + ' IP' : '') + '</b></div>'; }).join(''); }
      else { h += '<p class="note">Belum ada rekod usul.</p>'; }
      return h + '</section>';
    } catch (e) { return ''; }
  }
  function kesTeks(c) {
    var N = { akarUmbi: 'Akar Umbi', ajk: 'AJK', perwakilan: 'Perwakilan' }, t = Object.keys(c.kes || {}).map(function (k) { return N[k] + ' ' + (c.kes[k] > 0 ? '+' : '') + c.kes[k]; });
    if (c.rep) { t.push('Reputasi ' + (c.rep > 0 ? '+' : '') + c.rep); } if (c.ap) { t.push(c.ap + ' AP'); }
    return t.join(', ') || 'tiada kesan';
  }
  /** Kawalan tambahan dalam satu usul terbuka. */
  function usul(lvl, u, p) {
    try {
      if (!u || u.jenis !== 'usul' || u.status === 'selesai') { return u && u.jenis === 'usul' ? lencana(u) : ''; }
      var L = C.LOBI, lb = u.lobi || {}, h = lencana(u);
      h += '<div class="m2-usul"><span class="m2-lbl">🤝 Lobi' + (u.lobiBonus ? ' (+' + u.lobiBonus + ')' : '') + ':</span> ' +
        ['telefon', 'jamuan', 'pakatan'].map(function (k) { var c = L[k]; return btn('lobi:' + lvl + ':' + u.id + ':' + k, (lb[k] ? '✓ ' : '') + esc(c.nama) + ' +' + c.n + (c.ap ? ' (' + c.ap + ' AP)' : c.myr ? ' (RM ' + rm(c.myr) + ')' : ''), lb[k] ? 'Sudah digunakan.' : (Number(u.lobiBonus) || 0) >= L.maks ? 'Lobi maksimum.' : null); }).join(' ') + '</div>';
      if (M2.adaPindaan(u)) {
        var P0 = C.PINDAAN;
        h += '<div class="m2-pindaan">📝 <b>Penentang mencadangkan pindaan</b> <p><span>' + M2.jenisPindaan(u).nama + '</span></p>' + btn('pindaan:' + lvl + ':' + u.id + ':1', 'Terima (sokongan ' + (M2.jenisPindaan(u).pop > 0 ? '+' : '') + M2.jenisPindaan(u).pop + ', nilai ×' + M2.jenisPindaan(u).nilai + ')', null) + ' ' + btn('pindaan:' + lvl + ':' + u.id + ':0', 'Tolak (penentang +' + P0.tolak + ')', null) + '</div>';
      }
      h += '<div class="m2-usul">' + btn('bahas:' + lvl + ':' + u.id, '🎙️ Bahas interaktif', null, 'btn--gold') + ' <small class="note">Pilih 2 hujah; sorakan dewan menjadi pengaruh tambahan.</small></div>';
      return h;
    } catch (e) { return ''; }
  }
  function lencana(u) {
    var b = [];
    if (u.sumber === 'draf') { b.push('<span class="badge badge--gold">✍️ Usul anda</span>'); }
    if (u.tergempar) { b.push('<span class="badge badge--red">🔔 Usul tergempar · IP ×' + C.TERGEMPAR.faktorIP + '</span>'); }
    if (u.pakatan) { b.push('<span class="badge">🤝 Usul pakatan: anda mesti menyokong</span>'); }
    if (u.pindaan) { b.push('<span class="badge">📝 Pindaan ' + (u.pindaan === 'terima' ? 'diterima' : 'ditolak') + '</span>'); }
    return b.length ? '<p class="item__desc">' + b.join(' ') + '</p>' : '';
  }
  /* ---------- modal ---------- */
  async function gubal(peringkat) {
    var p = S.loadPlayer(), isu = M2.pilihanIsu(p, peringkat), md = U().modal; if (!md) { return null; }
    var i = await md({ tajuk: '✍️ Gubal usul: ' + NAMA_PER[peringkat], isi: '<p class="note">Pilih isu usul.</p><ul class="acara__pil">' + isu.map(function (x) { return opsi(x.kod, esc(x.tajuk), '<span>Populariti ' + x.populariti + '</span>' + (x.isu ? ' · <span>isu Sembang Warung</span>' : '')); }).join('') + '</ul>', butang: [] });
    if (!i) { return null; }
    var N = C.DRAF.nada;
    var n = await md({ tajuk: '✍️ Nada usul', isi: '<ul class="acara__pil">' + opsi('sederhana', '🕊️ ' + esc(N.sederhana.nama), '<span>Populariti +' + N.sederhana.pop + ', nilai ×' + N.sederhana.nilai + '</span>') +
      opsi('tegas', '⚖️ ' + esc(N.tegas.nama), '<span>Asas</span>') + opsi('radikal', '🔥 ' + esc(N.radikal.nama), '<span>Penentang +' + N.radikal.penentang + ', nilai ×' + N.radikal.nilai + ', lebih sukar mendapat penyokong</span>') + '</ul>', butang: [] });
    return n ? M2.gubalUsul(peringkat, i, n) : null;
  }
  async function bahasModal(lvl, id) {
    var md = U().modal; if (!md) { return null; }
    var p = S.loadPlayer(), H = C.HUJAH;
    var per = await md({ tajuk: '🎙️ Bahas interaktif', isi: '<p class="note">Pilih peranan dan pendirian.</p><ul class="acara__pil">' + opsi('pembawa:sokong', 'Bawa usul (2 AP)', '<span>Pembawa sentiasa menyokong</span>') + opsi('pembahas:sokong', 'Bahas: Sokong (1 AP)', '') + opsi('pembahas:bantah', 'Bahas: Bantah (1 AP)', '') + '</ul>', butang: [] });
    if (!per) { return null; }
    var M3 = W.NusaMini3D, ps = per.split(':'), jenisM = lvl === 'pau' ? (ps[1] === 'sokong' ? 'pau' : '') : /^(bahagian|sayap_bahagian)$/.test(lvl) ? 'debat' : '';   // v16.31: mini game 3D
    if (M3 && M3.guna() && jenisM && M2.bahasMini) {
      var kos = W.MyPolitikMeeting.CONFIG.KOS_AP[ps[0]]; if ((Number(p.ap) || 0) < kos) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + kos + ').' }; }
      var cr = await md({ tajuk: '🎙️ Bahas interaktif', isi: '<p class="note">Pilih cara.</p><ul class="acara__pil">' + (jenisM === 'pau' ? opsi('mini', '🏟️ Pujuk blok perwakilan', '<span>Mini game 3D</span>') : opsi('mini', '⚔️ Perbahasan Usul', '<span>Mini game 3D</span>')) + opsi('biasa', '📝 Pilih dua hujah', '<span>Cara biasa</span>') + '</ul>', butang: [] }); if (!cr) { return null; }
      if (cr === 'mini') {
        var ag = ((p.mesyuarat || {})[lvl] || {}).agenda || [], us = ag.filter(function (z) { return z.id === id; })[0], v = jenisM === 'pau' ? await M3.pau(id, W.MyPolitikMeeting.jangkaSokongan(p, lvl, us, ps[0], ps[1])) : await M3.debat(id);
        if (v === undefined) { return null; } var rm3 = M2.bahasMini(lvl, id, ps[0], ps[1], v); if (W.MyPolitikUndo) { W.MyPolitikUndo.rawak(); } return rm3;
      }
    }
    var hj = function (kecuali) { return '<ul class="acara__pil">' + Object.keys(H).filter(function (k) { return k !== kecuali; }).map(function (k) {
      return opsi(k, H[k].ikon + ' ' + esc(H[k].nama), { fakta: '<span>Stabil +4</span>', sentimen: '<span>+2 hingga +8</span>', serang: '<span>60%: +6, jika gagal −4</span>', kompromi: '<span>+1, blok penentang −3</span>' }[k]); }).join('') + '</ul>'; };
    var h1 = await md({ tajuk: '🎙️ Hujah pertama', isi: hj(null), butang: [] }); if (!h1) { return null; }
    var h2 = await md({ tajuk: '🎙️ Hujah kedua', isi: hj(h1), butang: [] }); if (!h2) { return null; }
    var sb = M2.sediaBahas(p, id), cel = null, CL = C.CELAHAN;
    if (sb.celahan) {
      cel = await md({ tajuk: '✋ Celahan!', isi: '<p>' + nm(sb.celahan.oleh) + ' <span>mencelah:</span> ' + esc(sb.celahan.teks) + '</p><ul class="acara__pil">' + opsi('tenang', 'Jawab dengan tenang', '<span>+' + CL.tenang + '</span>') + opsi('sinis', 'Balas sinis', '<span>Sorakan +' + CL.sinis + ', Reputasi ' + CL.sinisRep + '</span>') + opsi('abaikan', 'Abaikan', '<span>' + CL.abaikan + '</span>') + '</ul>', butang: [] });
      if (!cel) { cel = 'abaikan'; }
    }
    var x = per.split(':');
    return M2.bahas(lvl, id, x[0], x[1], [h1, h2], cel);
  }
  function lapor(r) { if (!r) { return; } if (U().toast) { U().toast(r.ok ? r.mesej : (r.ralat || r.mesej), r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  W.document.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-m2]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-m2').split(':'), r = null;
    if (a[0] === 'ajk') { r = M2.jawabAJK(a[1]); }
    else if (a[0] === 'gubal') { r = await gubal(a[1]); }
    else if (a[0] === 'penyokong') { r = M2.cariPenyokong(a[1]); }
    else if (a[0] === 'pantau') { r = M2.pantau(a.slice(1).join(':')); }
    else if (a[0] === 'tp') { r = M2.kumpulTandatangan(); }
    else if (a[0] === 'egm') { r = M2.egm(); }
    else if (a[0] === 'sasaran') { r = M2.jawabSasaran(a[1]); }
    else if (a[0] === 'lobi') { r = M2.lobi(a[1], a[2], a[3]); }
    else if (a[0] === 'pindaan') { r = M2.jawabPindaan(a[1], a[2], a[3] === '1'); }
    else if (a[0] === 'bahas') { r = await bahasModal(a[1], a[2]); }
    lapor(r);
  });
  var st = W.document.createElement('style');
  st.textContent = '.m2-h{font-size:.95rem;margin:12px 0 4px}.m2-usul{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0 0}.m2-lbl{font-size:.8rem;font-weight:700}' +
    '.m2-pindaan{border:2px solid var(--gold,#f5b400);background:rgba(245,180,0,.12);border-radius:10px;padding:6px 8px;margin:8px 0 0;font-size:.85rem}';
  W.document.head.appendChild(st);
  W.MyPolitikMesyuarat2UI = { atas: atas, usul: usul };
})(window);
/* js/laluan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/laluan-ui.js   (v14.84)
   Paparan js/laluan.js: jadual calon Menteri Besar (dalam tetingkap MB, js/pru-ui.js), banner & tetingkap Krisis Majoriti
   (Akuan Berkanun), tetingkap calon kompromi PM selepas PRU.
   ========================================================================== */
(function (W) {
  'use strict';
  var LL = W.MyPolitikLaluan, S = W.MyPolitikSave;
  if (!LL || !S) { return; }
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function nm(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }
  function rm(n) { return Number(n || 0).toLocaleString('en'); }
  function opsi(id, tajuk, kecil, boleh) { return '<li><button type="button" class="acara__opsi' + (boleh === false ? ' is-off' : '') + '" data-pilih="' + esc(id) + '"' + (boleh === false ? ' disabled' : '') + '><b>' + tajuk + '</b><small>' + kecil + '</small></button></li>'; }
  function lapor(r) { if (!r) { return; } if (U().toast) { U().toast(r.ok ? r.mesej : (r.ralat || r.mesej), r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }

  /* ---------- 1. Calon Menteri Besar ---------- */
  function htmlCalonMB(c) {
    if (!c) { return ''; }
    var h = '<div class="ll-kad"><p class="ll-h">👑 Calon pilihan Presiden parti</p>';
    var nK = c.istana.kaum ? '<p class="note neg">⚠️ <span>Negeri beraja: perlembagaan negeri mensyaratkan Menteri Besar Melayu beragama Islam. Peluang pengecualian Istana kira-kira ' + Math.round(LL.CONFIG.MB.istana.bukanMelayu * 100) + '%.</span></p>' : '';   // v17.29
    if (c.pasti) { return h + '<p class="note">' + (c.presiden ? 'Anda Presiden parti: anda mencalonkan diri sendiri.' : c.pengerusi ? 'Anda Pengerusi Badan Perhubungan Negeri: pasti dicalonkan.' : 'Anda pasti dicalonkan.') + '</p>' + nK + '</div>'; }
    h += '<table class="ll-t"><tr><th>Calon (ADUN)</th><th>Kelebihan</th><th class="r">Skor</th></tr>' + c.calon.map(function (x) {
      return '<tr' + (x.pemain ? ' class="is-anda"' : '') + '><td>' + (x.pemain ? '<b>Anda</b>' : nm(x.nama)) + (x.penggal ? ' · ' + x.penggal + ' penggal' : '') + '</td><td>' + (x.tag || []).map(function (t) { return '<span class="ll-tag">' + esc(t) + '</span>'; }).join(' ') +
        (x.bukanADUN ? ' <span class="neg">bukan ADUN</span>' : '') + '</td><td class="r">' + (x.skor ? (x.pemain ? '<b>' + x.skor + '</b>' : x.skor) : '—') + '</td></tr>';
    }).join('') + '</table>';
    h += '<p class="note"><span>Skor anda:</span> ' + c.butir.map(function (b) { return '<span>' + esc(b.teks) + '</span> ' + (b.n > 0 ? '+' : '') + b.n; }).join(' · ') + ' · <span>Peluang dicalonkan ±</span> <b>' + Math.round(c.peluang * 100) + '%</b></p>';
    if (nK) { h += nK; } else if (c.istana.risiko) { h += '<p class="note neg">⚠️ Istana mungkin tidak memperkenan (Integriti ' + c.istana.integriti + ' &lt; ' + LL.CONFIG.MB.istana.integriti + ').</p>'; }
    return h + '</div>';
  }

  /* ---------- 2. Krisis Majoriti ---------- */
  function bar(r) {
    var k = r.krisis, w = function (n) { return (n / r.kerusi * 100).toFixed(1) + '%'; }, baki = Math.max(0, r.perlu - r.jumlah);
    return '<div class="ll-bar" aria-label="Akuan Berkanun ' + r.jumlah + ' / ' + r.perlu + '"><span style="width:' + w(k.sd.parti) + ';background:#C8102E">' + k.sd.parti + '</span><span style="width:' + w(k.sd.rakan) + ';background:#F2B705;color:#111">' + k.sd.rakan + '</span>' +
      (k.sd.borneo ? '<span style="width:' + w(k.sd.borneo) + ';background:#5B5BD6">' + k.sd.borneo + '</span>' : '') + (k.sd.bebas ? '<span style="width:' + w(k.sd.bebas) + ';background:#1E7F4F">' + k.sd.bebas + '</span>' : '') + '</div>' +
      '<p class="note">🟥 Parti · 🟨 Rakan gabungan · 🟪 Borneo · 🟩 Bebas — <b>' + r.jumlah + ' / ' + r.perlu + '</b>' + (baki ? ' (perlu ' + baki + ' lagi)' : ' ✓') + ' · Saingan: ' + k.saingan + ' SD</p>';
  }
  function banner(p) {
    try {
      var r = LL.ringkasanKrisis(p); if (!r) { return ''; }
      return '<div class="banner banner--warn" role="alert"><strong>📜 Krisis majoriti: Perdana Menteri meletak jawatan</strong><span>Kumpul Akuan Berkanun: ' + r.jumlah + ' / ' + r.perlu + ' · pusingan ' + r.pusingan + ' / ' + r.maksPusingan + '. Jika tidak diselesaikan bulan ini, anda menghadap Agong dengan jumlah semasa.</span> ' +
        '<button type="button" class="btn btn--sm btn--gold" data-laluan="krisis">Buka</button></div>';
    } catch (e) { return ''; }
  }
  async function krisis() {
    var md = U().modal; if (!md) { return; }
    for (var i = 0; i < 20; i++) {
      var p = S.loadPlayer(), r = LL.ringkasanKrisis(p); if (!r) { return; }
      var k = r.krisis, isi = '<p>Agong meminta setiap Ahli Parlimen menamakan calon Perdana Menteri. Anda perlu <b>' + r.perlu + '</b> daripada ' + r.kerusi + ' Akuan Berkanun (SD).</p>' + bar(r) +
        '<div class="ll-langkah"><span class="is-on">1. Kumpul SD (pusingan ' + r.pusingan + ' / ' + r.maksPusingan + ')</span><span>2. Menghadap Agong</span><span>3. Angkat sumpah</span></div>' +
        (k.log && k.log.length ? '<p class="note">' + k.log.slice(-3).map(esc).join('<br>') + '</p>' : '') +
        '<p class="note">Tindakan pusingan ini: baki ' + r.baki + '.</p><ul class="acara__pil">' + r.tindakan.map(function (t) {
          var kos = (t.ap ? t.ap + ' AP' : '') + (t.myr ? 'RM ' + rm(t.myr) : ''), hasil = t.sd ? '+' + t.sd + ' SD' + (t.peluang < 100 ? ' · peluang ' + t.peluang + '%' : '') : 'elak SD beralih';
          return opsi(t.id, t.ikon + ' ' + esc(t.nama) + ' <span class="ll-kos">' + kos + '</span>', esc(t.huraian) + ' · ' + hasil + (t.integriti ? ' · ⚠️ Integriti ' + t.integriti : '') + (t.sebab ? ' · ' + esc(t.sebab) : ''), t.boleh);
        }).join('') + opsi('pusingan', r.pusingan >= r.maksPusingan ? '👑 Menghadap Agong' : '⏭️ Tamat pusingan ' + r.pusingan, r.pusingan >= r.maksPusingan ? 'Agong mengesahkan sokongan satu per satu (1–4 SD boleh ditarik balik).' : 'Saingan terus mengumpul SD; Ahli Parlimen parti boleh beralih jika tidak dikukuhkan.', true) + '</ul>';
      var id = await md({ tajuk: '📜 Krisis Majoriti: Akuan Berkanun', isi: isi, butang: [] });
      if (!id) { lapor({ ok: true, mesej: 'Krisis majoriti masih berjalan. Buka semula dari banner.' }); return; }
      var h = id === 'pusingan' ? LL.pusinganSeterusnya() : LL.tindakKrisis(id);
      if (!h.ok) { if (U().toast) { U().toast(h.ralat, 'ralat'); } continue; }
      if (h.selesai) { if (U().render) { U().render(); } await md({ tajuk: h.jaya ? '👑 Perdana Menteri Malaysia' : '📜 Majoriti tidak dicapai', isi: '<p>' + esc(h.mesej) + '</p>' }); return; }
      if (U().toast) { U().toast(h.mesej, h.berjaya === false ? 'ralat' : 'ok'); }
    }
  }

  /* ---------- 3. Calon kompromi selepas PRU ---------- */
  /** Pulang true jika pemain dilantik PM / TPM (lobi kabinet tidak perlu dibuka). */
  async function kompromi() {
    var md = U().modal, c = LL.semakKompromi(); if (!c || !md) { return false; }
    var isi = '<div class="banner banner--gold"><strong>Presiden parti bukan Ahli Parlimen</strong><span>Parti perlu mencalonkan pemimpin lain sebagai Perdana Menteri.</span></div>' +
      '<table class="ll-t"><tr><th>Calon (Ahli Parlimen)</th><th class="r">Skor</th></tr>' + c.calon.map(function (x) {
        return '<tr' + (x.pemain ? ' class="is-anda"' : '') + '><td>' + (x.pemain ? '<b>Anda</b>' : nm(x.nama)) + ' · ' + esc(x.tag) + '</td><td class="r">' + (x.skor ? x.skor : '— <span class="note">bukan Ahli Parlimen</span>') + '</td></tr>';
      }).join('') + '</table><p class="note">Peluang dicalonkan ± <b>' + c.peluang + '%</b>' + (c.gabungan < 100 ? '; persetujuan rakan gabungan ± ' + c.gabungan + '% (gagal: Timbalan Perdana Menteri)' : '') + '. Gagal dicalonkan: lobi kabinet seperti biasa.</p><ul class="acara__pil">' +
      opsi('terima', '👑 Tawarkan diri sebagai calon PM', 'Tanpa kos', true) + opsi('tolak', '🤝 Sokong calon lain', 'Teruskan ke lobi kabinet', true) + '</ul>';
    var id = await md({ tajuk: '👑 Siapa jadi Perdana Menteri?', isi: isi, butang: [] });
    var r = LL.jawabKompromi(id === 'terima' ? 'terima' : 'tolak');
    if (!r.ok) { return false; }
    if (U().render) { U().render(); }
    await md({ tajuk: r.hasil === 'PM' ? '👑 Perdana Menteri Malaysia' : r.hasil === 'TPM' ? '🤝 Timbalan Perdana Menteri' : '🗳️ Pencalonan PM', isi: '<p>' + esc(r.mesej) + '</p>' });
    return r.hasil === 'PM' || r.hasil === 'TPM';
  }

  async function selepasBulan(peristiwa) {
    if (!(peristiwa || []).some(function (e) { return e && e.jenis === 'krisis_pm' && /meletak jawatan/.test(e.mesej || ''); })) { return; }
    if (LL.krisisSemasa(S.loadPlayer())) { await krisis(); }
  }

  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-laluan]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-laluan');
    if (a === 'krisis') { krisis(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.ll-kad{border:2px solid var(--line,#111);border-radius:10px;padding:6px 8px;margin:8px 0}.ll-h{font-weight:800;font-size:.85rem;margin:0 0 4px}' +
    '.ll-t{width:100%;border-collapse:collapse;font-size:.8rem}.ll-t td,.ll-t th{border-bottom:1px dashed #bbb;padding:3px 4px;text-align:left}.ll-t .r{text-align:right}.ll-t tr.is-anda{background:rgba(245,180,0,.18)}' +
    '.ll-tag{display:inline-block;border:1.5px solid currentColor;border-radius:10px;padding:0 6px;line-height:1.35;font-size:.7rem;font-weight:700;margin:1px 0}.neg{color:#b3261e}' +
    '.ll-bar{display:flex;height:20px;border:2px solid var(--line,#111);border-radius:6px;overflow:hidden;font-size:.68rem;font-weight:800;background:#ddd;margin:6px 0 2px}.ll-bar span{display:flex;align-items:center;justify-content:center;color:#fff;white-space:nowrap;overflow:hidden}' +
    '.ll-langkah{display:flex;gap:4px;margin:6px 0}.ll-langkah span{flex:1;text-align:center;border:2px solid var(--line,#111);border-radius:8px;font-size:.72rem;padding:3px}.ll-langkah .is-on{background:#F2B705;color:#111}.ll-kos{font-size:.75rem;opacity:.8}';
  W.document.head.appendChild(st);
  W.MyPolitikLaluanUI = { htmlCalonMB: htmlCalonMB, banner: banner, krisis: krisis, kompromi: kompromi, selepasBulan: selepasBulan };
})(window);
/* js/populariti-ui.js */
;/* ==========================================================================
   Nusa Politik — js/populariti-ui.js   (v14.88)
   Kad "📈 Populariti Parti" (tab Profil › Parti): meter, faktor bulan lalu, 3 tindakan, negeri paling lemah (pautan Gerakan Parti Negeri).
   ========================================================================== */
(function (W) {
  'use strict';
  var PP = W.MyPolitikPopulariti, S = W.MyPolitikSave;
  if (!PP || !S) { return; }
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function rm(n) { return Number(n || 0).toLocaleString('en'); }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(Math.round(n * 10) / 10); }
  function nama(p) { var J = W.MyPolitikParti && W.MyPolitikParti.jenama ? W.MyPolitikParti.jenama(p.parti) : null; return (J && J.pendek) || p.parti || 'Parti'; }

  function kad(p) {
    if (!p || p.tamat) { return ''; }
    var r = PP.ringkasan(p), w = Math.round((r.nilai - r.min) / (r.maks - r.min) * 100), b = r.bulan;
    var h = '<section class="card pp-kad"><h2 class="card__title">📈 Populariti ' + esc(nama(p)) + ' (nasional)</h2>' +
      '<div class="pp-bar" aria-label="Populariti parti ' + r.nilai + '%"><i style="width:' + w + '%"></i><b>' + r.nilai + '%</b></div>' +
      '<p class="note">Julat ' + r.min + '–' + r.maks + '%. Setiap bulan populariti hanyut 5% ke arah asas ' + r.asas + '% (45 + Reputasi anda). Pilihan raya: populariti parti = meter + (Reputasi − 50) × 0.15 ± 4.</p>';
    if (b) {
      h += '<p class="pp-h">Faktor bulan lalu</p>' +
        '<div class="kv"><span>Tindakan anda</span><b class="' + (b.tindakan > 0 ? 'pos' : '') + '">' + tanda(b.tindakan) + '</b></div>' +
        (b.rating !== null && b.rating !== undefined ? '<div class="kv"><span>Tadbir Urus kerajaan ' + Math.round(b.rating) + '%</span><b class="' + (b.tadbir >= 0 ? 'pos' : 'neg') + '">' + tanda(b.tadbir) + '</b></div>' : '') +
        (b.skandal ? '<div class="kv"><span>Skandal SPRM (risiko siasatan tinggi)</span><b class="neg">' + tanda(b.skandal) + '</b></div>' : '') +
        '<div class="kv"><span>Hanyut ke arah asas</span><b class="' + (b.hanyut >= 0 ? 'pos' : 'neg') + '">' + tanda(b.hanyut) + '</b></div>';
    }
    if (r.tindakanBulan) { h += '<p class="note">Bulan ini: tindakan anda ' + tanda(r.tindakanBulan) + '.</p>'; }
    h += '<p class="pp-h">Tindakan</p><div class="pp-tin">' + r.tindakan.map(function (t) {
      var kos = t.ap + ' AP' + (t.myr ? ' · RM ' + rm(t.myr) : '') + (t.ip ? ' · ' + t.ip + ' IP' : '');
      return '<button type="button" class="btn btn--ghost pp-btn" data-pop="' + t.id + '"' + (t.boleh ? '' : ' disabled') + '><b>' + t.ikon + ' ' + esc(t.nama) + '</b><small>' + esc(t.siapa) + ' · +' + t.n + ' · ' + (t.jeda > 1 ? 'sekali setiap ' + t.jeda + ' bulan' : 'sebulan sekali') + ' · ' + kos + (t.sebab ? ' · ' + esc(t.sebab) : '') + '</small></button>';
    }).join('') + '</div>';
    if (r.lemah && r.lemah.length) {
      h += '<p class="pp-h">🗺️ Negeri paling lemah</p><p class="note">' + r.lemah.map(function (n) { return '<span data-i18n-skip>' + esc(n.nama) + '</span> ' + Math.round(n.jumlah) + '%'; }).join(' · ') +
        '</p><button type="button" class="btn btn--sm btn--gold" data-pop="peta">🗺️ Gerakan Parti Negeri (tab Peta)</button>';
    }
    return h + '</section>';
  }

  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pop]') : null; if (!b || b.disabled) { return; }
    var id = b.getAttribute('data-pop');
    if (id === 'peta') { var t = W.document.querySelector('#tab-peta'); if (t) { t.click(); W.scrollTo(0, 0); } return; }
    var r = PP.tindak(id);
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.pp-bar{position:relative;height:22px;border:2px solid var(--border,#111);border-radius:8px;background:#ddd;overflow:hidden;margin:6px 0}' +
    '.pp-bar i{position:absolute;left:0;top:0;bottom:0;background:#C8102E}.pp-bar b{position:relative;display:block;text-align:center;font-size:.78rem;line-height:18px;color:#111}' +
    '.pp-h{font-weight:800;font-size:.85rem;margin:10px 0 4px}.pp-tin{display:grid;gap:6px}.pp-btn{display:block;text-align:left;white-space:normal;height:auto;padding:6px 8px}' +
    '.pp-btn small{display:block;font-weight:400;font-size:.74rem}.pp-kad .pos{color:#1b8a4a}.pp-kad .neg{color:#c0392b}';
  W.document.head.appendChild(st);
  W.MyPolitikPopularitiUI = { kad: kad };
})(window);
/* js/kerusi-parti-ui.js */
;/* ==========================================================================
   Nusa Politik — js/kerusi-parti-ui.js   (v14.89)
   Kad "🗳️ Kerusi Parti dalam gabungan" (tab Pemilihan): jumlah Parlimen / DUN, senarai ikut negeri (lipat), kerusi anda,
   rakan gabungan, dan Rundingan Kerusi Gabungan (Presiden / Timbalan Presiden).
   ========================================================================== */
(function (W) {
  'use strict';
  var KP = W.MyPolitikKerusiParti, S = W.MyPolitikSave;
  if (!KP || !S) { return; }
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  var dimuat = false, buka = {};   // kekalkan details terbuka merentas render
  function op(id) { return ' data-kpid="' + esc(id) + '"' + (buka[id] ? ' open' : ''); }

  function kad(p) {
    if (!p || p.tamat) { return ''; }
    var r = KP.ringkasan(p); if (!r || !r.gab) { return ''; }
    if (r.memuat) {
      if (!dimuat) { dimuat = true; KP.muat().then(function (d) { if (d && U().render) { U().render(); } }); }
      return '<details class="card kp-kad"><summary class="kp-sum">🗳️ Kerusi ' + esc(p.parti) + ' dalam ' + esc(r.gab) + '</summary><p class="note">Memuatkan data kerusi…</p></details>';
    }
    var R = KP.CONFIG.RUNDING, s = r.semak, rd = r.rundingan;
    var h = '<details class="card kp-kad"' + op('kad') + '><summary class="kp-sum">🗳️ Kerusi ' + esc(p.parti) + ' dalam ' + esc(r.gab) + ' (PRU ' + r.tahunPRU + ') · <b>' + r.parlimen + '</b> Parlimen</summary>' +
      '<div class="kv"><span>Parlimen ditandingi</span><b>' + r.parlimen + ' / ' + r.jumlahGab + '</b></div>' +
      '<div class="kv"><span>DUN di bawah kerusi Parlimen itu</span><b>' + r.dun + '</b></div>' +
      '<p class="note"><span>Rakan:</span> ' + r.rakan.map(function (x) { return '<span data-i18n-skip>' + esc(x.nama) + '</span> ' + x.bil; }).join(' · ') + (r.pindah ? ' · <b>' + (r.pindah > 0 ? '+' : '') + r.pindah + ' kerusi dirunding</b>' : '') + '</p>';
    h += '<p class="kp-h">Ikut negeri</p>' + r.negeri.map(function (v) {
      return '<details class="kp-ng' + (v.anda ? ' is-anda' : '') + '"' + op('ng:' + v.nama) + '><summary><span data-i18n-skip>' + esc(v.nama) + '</span>' + (v.anda ? ' · ⭐' : '') + ' <b>' + v.parlimen.length + ' Parlimen · ' + v.dun + ' DUN</b></summary><ul>' +
        v.parlimen.map(function (x) { return '<li' + (x.anda ? ' class="is-anda"' : '') + '><b data-i18n-skip>' + esc(x.kod + ' ' + x.nama) + '</b>' + (x.anda ? ' ⭐' : '') + (x.dun.length ? '<small data-i18n-skip>' + esc(x.dun.join(', ')) + '</small>' : '') + '</li>'; }).join('') + '</ul></details>';
    }).join('');
    if (!r.kerusiAndaDalam) { h += '<p class="note">Kerusi anda tiada dalam senarai pembahagian parti (dirunding kepada rakan). Pencalonan anda tidak terjejas.</p>'; }
    h += '<p class="kp-h">🤝 Rundingan kerusi ' + esc(r.gab) + '</p>';
    if (rd) {
      var o = R.pilihan[rd.pilihan] || {};
      h += '<div class="banner banner--gold"><strong>' + esc((o.ikon || '') + ' ' + (o.nama || rd.pilihan)) + '</strong><span>Rundingan selesai bagi PRU ini' + (rd.hubungan ? ' · hubungan gabungan ' + (rd.hubungan > 0 ? '+' : '') + rd.hubungan : '') + '.</span></div>';
    } else {
      h += '<p class="note">Presiden / Timbalan Presiden · ' + R.bulanAwal + ' hingga ' + R.bulanAkhir + ' bulan sebelum PRU · sekali setiap PRU · ' + R.ap + ' AP. Bahagian kerusi menentukan peluang menuntut PM / MB.</p><div class="kp-pil">' +
        Object.keys(R.pilihan).map(function (k) { var o = R.pilihan[k]; return '<button type="button" class="btn btn--ghost kp-btn" data-krp="' + k + '"' + (s.boleh ? '' : ' disabled') + '><b>' + o.ikon + ' ' + esc(o.nama) + '</b><small>' +
          (o.arah ? 'Kerusi parti ' + (o.arah > 0 ? '+' : '−') + Math.round(R.kadar * 100) + '% · ' : 'Tiada perubahan kerusi · ') + 'Hubungan gabungan ' + (o.hubungan > 0 ? '+' : o.hubungan < 0 ? '−' : '+') + Math.abs(o.hubungan) + '</small></button>'; }).join('') + '</div>' +
        (s.sebab ? '<p class="note">' + esc(s.sebab) + '</p>' : '');
    }
    h += '<p class="note">⚠️ Pembahagian ialah anggaran permainan daripada komposisi kaum setiap kerusi, bukan pembahagian sebenar. Sarawak: GPS / PH Sarawak.</p>';
    return h + '</details>';
  }

  W.document.addEventListener('toggle', function (ev) { var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-kpid')) { buka[t.getAttribute('data-kpid')] = t.open; } }, true);
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-krp]') : null; if (!b || b.disabled) { return; }
    var r = KP.runding(b.getAttribute('data-krp'));
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.kp-kad{padding:10px 12px}.kp-sum{font-weight:800;cursor:pointer}.kp-h{font-weight:800;font-size:.85rem;margin:10px 0 4px}' +
    '.kp-ng{border-bottom:1px dashed var(--border,#bbb);padding:3px 0}.kp-ng summary{cursor:pointer;font-size:.85rem}.kp-ng summary b{float:right;font-weight:600}.kp-ng.is-anda>summary{background:rgba(245,180,0,.18)}' +
    '.kp-ng ul{margin:4px 0 6px;padding-left:16px;font-size:.8rem}.kp-ng li small{display:block;opacity:.75}.kp-ng li.is-anda{background:rgba(245,180,0,.18)}' +
    '.kp-pil{display:grid;gap:6px}.kp-btn{display:block;text-align:left;white-space:normal;height:auto;padding:6px 8px}.kp-btn small{display:block;font-weight:400;font-size:.74rem}';
  W.document.head.appendChild(st);
  W.MyPolitikKerusiPartiUI = { kad: kad };
})(window);
/* js/dhpp-ui.js */
;/* ==========================================================================
   Nusa Politik — js/dhpp-ui.js   (v14.91)
   1. kad(p): "🤝 DHPP" (Profil › Parti) — meter keahlian nasional, bonus undi, kuota calon, program, ucapan Muktamar, peristiwa istilah.
   2. kadPemilihan(p): "🗳️ Pemilihan DHPP" (tab Pemilihan) — garis masa, calon (anda + 2 NPC), kempen, keputusan;
      Ahli PAS (Islam): kad info dilipat (Ketua DHPP Pusat, pemilihan seterusnya, sokong calon).
   ========================================================================== */
(function (W) {
  'use strict';
  var DH = W.MyPolitikDHPP, S = W.MyPolitikSave;
  if (!DH || !S) { return; }
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function rm(n) { return Number(n || 0).toLocaleString('en'); }
  function nm(t) { return '<span data-i18n-skip>' + esc(t) + '</span>'; }
  function kos(t) { return t.ap + ' AP' + (t.myr ? ' · RM ' + rm(t.myr) : '') + (t.ip ? ' · ' + t.ip + ' IP' : ''); }

  function kad(p) {
    if (!p || p.tamat || p.parti !== 'PAS') { return ''; }
    var r = DH.ringkasan(p); if (!r) { return ''; }
    var C = DH.CONFIG, w = Math.round(Math.min(100, r.ahli / r.sasaran * 100));
    var h = '<section class="card dh-kad" data-jenama-skip><h2 class="card__title">🤝 Dewan Himpunan Pendukung PAS (DHPP)</h2>' +
      '<p class="note"><span>Sayap Ahli Bersekutu bukan Islam (pindaan Perlembagaan PAS, Fasal 10 & 60).</span> ' + (r.namaJawatan ? '<span>Jawatan anda:</span> <b>' + esc(r.namaJawatan) + '</b>' : r.bersekutu ? '<span>Anda belum menyertai DHPP (kad PAS di atas).</span>' : '<span>Anda Ahli PAS biasa; DHPP untuk Ahli Bersekutu.</span>') + '</p>' +
      '<div class="dh-bar" aria-label="Ahli DHPP ' + rm(r.ahli) + '"><i style="width:' + w + '%"></i><b>Ahli: ' + rm(r.ahli) + ' / ' + rm(r.sasaran) + '</b></div>' +
      '<div class="kv"><span>Bonus undi calon PAS (kerusi bukan Bumiputera ≥ ' + C.AHLI.bukanBumi + '%)</span><b class="pos">+' + r.bonus + '%</b></div>' +
      '<div class="kv"><span>Kerusi anda</span><b>' + (r.bonusKerusi ? '+' + r.bonusKerusi + '%' : 'tiada bonus') + '</b></div>' +
      '<div class="kv"><span>Kuota calon PRU DHPP</span><b>' + r.kuotaPL + ' Parlimen / ' + r.kuotaDUN + ' DUN</b></div>' +
      '<p class="note">+' + C.AHLI.bonus + '% setiap ' + rm(C.AHLI.setiap) + ' ahli melebihi ' + rm(C.AHLI.asas) + ' (maks +' + C.AHLI.maks + '%). Ahli melebihi ' + rm(C.AHLI.asas) + ' susut ' + Math.round(C.AHLI.hanyut * 100) + '% sebulan.</p>';
    if (r.peristiwa) {
      var P0 = C.PERISTIWA.pilihan;
      h += '<div class="banner banner--gold dh-ev"><strong>⚠️ Istilah "kafir" dalam ceramah pemimpin PAS</strong><span>Ahli DHPP resah. Pilih tindakan (tamat bulan ini; tiada pilihan = Diam).</span><div class="dh-pil">' +
        Object.keys(P0).map(function (k) { var o = P0[k]; return '<button type="button" class="btn btn--ghost dh-btn" data-dhpp="ev:' + k + '"><b>' + esc(o.nama) + '</b><small>' +
          (o.ahli ? 'Ahli ' + (o.ahli > 0 ? '+' : '−') + rm(Math.abs(o.ahli)) : '') + (o.restu ? (o.ahli ? ' · ' : '') + 'Restu ' + (o.restu > 0 ? '+' : '') + o.restu : '') + (o.maaf ? ' · ' + Math.round(o.maaf * 100) + '% pemimpin memohon maaf' : '') + '</small></button>'; }).join('') + '</div></div>';
    }
    if (r.ucapan) {
      var U0 = C.UCAPAN;
      h += '<div class="banner banner--gold"><strong>🕌 Ucapan DHPP di Muktamar</strong><span>Pilih tema ucapan anda (IP +10).</span><div class="dh-pil">' +
        Object.keys(U0).map(function (k) { var o = U0[k]; return '<button type="button" class="btn btn--ghost dh-btn" data-dhpp="uc:' + k + '"><b>' + o.ikon + ' ' + esc(o.nama) + '</b><small>' +
          (o.ahli ? 'Ahli +' + rm(o.ahli) + ' · ' : '') + (o.pl ? 'Kuota +' + o.pl + ' Parlimen / +' + o.dun + ' DUN · ' : '') + 'Restu ' + (o.restu > 0 ? '+' : '') + o.restu + '</small></button>'; }).join('') + '</div></div>';
    }
    if (r.bersekutu) {
      h += '<p class="dh-h">Program DHPP</p><div class="dh-pil">' + r.program.map(function (t) {
        return '<button type="button" class="btn btn--ghost dh-btn" data-dhpp="pr:' + t.id + '"' + (t.boleh ? '' : ' disabled') + '><b>' + t.ikon + ' ' + esc(t.nama) + '</b><small>' + esc(t.siapa) + ' · ' + kos(t) + ' · ahli +' + rm(t.ahli) +
          (t.akar ? ' · Akar Umbi +' + t.akar : '') + (t.reputasi ? ' · Reputasi +' + t.reputasi : '') + (t.pop ? ' · Populariti PAS +' + t.pop : '') + (t.restu ? ' · Restu +' + t.restu : '') + (t.jeda > 1 ? ' · sekali setiap ' + t.jeda + ' bulan' : '') + '</small>' +
          (t.boleh ? '' : '<small class="dh-sebab">' + esc(t.sebab) + '</small>') + '</button>';
      }).join('') + '</div>';
    }
    return h + '<p class="note">⚠️ Angka keahlian, bonus dan kuota ialah anggaran permainan. Watak NPC fiksyen.</p></section>';
  }

  function garisMasa(r) {
    var B = r.bulan;
    return '<div class="dh-gm">' + [['kawasan', 'Ketua Kawasan'], ['negeri', 'Ketua Negeri'], ['pusat', 'Timbalan & Ketua Pusat (Muktamar)']].map(function (x) {
      return '<span><b>Bulan ' + B[x[0]] + '</b> ' + esc(x[1]) + '</span>';
    }).join('') + '</div>';
  }
  function kadPemilihan(p) {
    if (!p || p.tamat || p.parti !== 'PAS') { return ''; }
    var r = DH.ringkasan(p); if (!r) { return ''; }
    var st = r.struktur, ketua = st.pusat[0], h;
    if (!r.bersekutu) {
      h = '<details class="card dh-kad" data-jenama-skip><summary class="dh-sum">🤝 Pemilihan DHPP · Ketua Pusat: ' + nm(ketua.nama) + '</summary>' +
        '<p class="note">DHPP memilih pemimpinnya sendiri (Ahli Bersekutu). Ketua DHPP Pusat dipilih di Muktamar, bulan ' + r.bulan.pusat + ' tahun pemilihan PAS (seterusnya ' + r.tahunSeterusnya + ').</p>';
      if (r.sokongPusat) { h += '<p class="note">✅ Anda menyokong ' + nm(r.sokongPusat.nama) + '.</p>'; }
      else if (r.tahunPemilihan && !r.sokongSebab) {
        h += '<p class="dh-h">Calon Ketua DHPP Pusat · sokongan anda +' + DH.CONFIG.SOKONG_NPC + '%</p><div class="dh-pil">' + r.calonPusat.map(function (c, i) {
          return '<button type="button" class="btn btn--ghost dh-btn" data-dhpp="sk:' + i + '"><b>🤝 Sokong ' + nm(c.nama) + '</b></button>'; }).join('') + '</div>';
      } else { h += '<p class="note">' + esc(r.sokongSebab) + '</p>'; }
      return h + '</details>';
    }
    h = '<section class="card dh-kad" data-jenama-skip><h2 class="card__title">🗳️ Pemilihan DHPP</h2>';
    if (!r.ahliDewan) { return h + '<p class="note">Sertai DHPP dahulu (tab Profil › Parti, kad PAS).</p></section>'; }
    h += '<div class="kv"><span>Jawatan anda</span><b>' + esc(r.namaJawatan || 'Ahli DHPP') + '</b></div>';
    if (r.calon) {
      var c = r.calon, ks = c.kongsi;
      h += garisMasa(r) + '<p class="dh-h">Calon ' + esc(c.nama) + ' · keputusan bulan ' + c.bulan + '</p><p class="note">Pengundi: ' + esc(c.pengundi) + '</p>' +
        '<div class="dh-calon is-anda"><span><span data-i18n-skip>' + esc(p.nama || '') + '</span> <span>(anda)</span></span><b>' + ks.anda + '%</b></div>' +
        c.npc.map(function (n, i) { return '<div class="dh-calon"><span data-i18n-skip>' + esc(n.nama) + '</span><b>' + ks.npc[i] + '%</b></div>'; }).join('') +
        '<p class="dh-h">Kempen</p><div class="dh-pil">' + c.kempen.map(function (k) {
          var t = k.id === 'lawatan' ? '🤝 Lawatan perwakilan (' + c.lawatan + '/' + k.maks + ')' : '📜 Lancar manifesto DHPP';
          return '<button type="button" class="btn btn--ghost dh-btn" data-dhpp="km:' + k.id + '"' + (k.boleh ? '' : ' disabled') + '><b>' + t + '</b><small>' + kos(k) + ' · sokongan +' + k.skor + '</small>' + (k.boleh ? '' : '<small class="dh-sebab">' + esc(k.sebab) + '</small>') + '</button>';
        }).join('') + '</div>';
    } else if (r.tahunPemilihan) {
      h += garisMasa(r) + (r.pilihan.length ? '<div class="dh-pil">' + r.pilihan.map(function (x) {
        return '<button type="button" class="btn btn--primary dh-btn" data-dhpp="df:' + x.ke + '"' + (x.boleh ? '' : ' disabled') + '><b>🗳️ Bertanding ' + esc(x.nama) + '</b><small>' + x.ip + ' IP · keputusan bulan ' + x.bulan + '</small>' + (x.boleh ? '' : '<small class="dh-sebab">' + esc(x.sebab) + '</small>') + '</button>';
      }).join('') + '</div>' : '<p class="note">Anda sudah Ketua DHPP Pusat.</p>');
    } else {
      h += '<p class="note">Pemilihan DHPP seterusnya: tahun ' + r.tahunSeterusnya + '.</p>' + garisMasa(r);
    }
    if (r.keputusan) {
      var k0 = r.keputusan;
      h += '<p class="dh-h">Keputusan lalu (' + k0.tahun + ')</p><p class="note"><span>' + (k0.menang ? '✅ Menang' : '❌ Kalah') + ' · ' + esc(DH.namaJawatan(k0.ke)) + ' · Anda ' + k0.anda + '%</span>' +
        k0.npc.map(function (n) { return ' · ' + nm(n.nama) + ' ' + n.kongsi + '%'; }).join('') + '</p>';
    }
    h += '<details class="dh-st"><summary>Struktur DHPP</summary>' + st.pusat.map(function (x) { return '<div class="dh-calon' + (x.pemain ? ' is-anda' : '') + '"><span>' + esc(x.jawatan) + '</span><b data-i18n-skip>' + esc(x.nama) + '</b></div>'; }).join('') + '</details>';
    return h + '</section>';
  }

  W.document.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('[data-dhpp-tab]') : null;
    if (t) { if (U().gotoTab) { U().gotoTab(t.getAttribute('data-dhpp-tab')); if (U().render) { U().render(); } W.scrollTo(0, 0); } return; }
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-dhpp]') : null; if (!b || b.disabled) { return; }
    var v = b.getAttribute('data-dhpp').split(':'), k = v[0], id = v[1], r;
    r = k === 'pr' ? DH.program(id) : k === 'df' ? DH.daftar(id) : k === 'km' ? DH.kempen(id) : k === 'uc' ? DH.jawabUcapan(id) : k === 'ev' ? DH.jawabPeristiwa(id) : k === 'sk' ? DH.sokongPusat(Number(id)) : { ok: false, ralat: 'Tidak sah.' };
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.dh-kad{padding:10px 12px}.dh-sum{font-weight:800;cursor:pointer}.dh-h{font-weight:800;font-size:.85rem;margin:10px 0 4px}' +
    '.dh-bar{position:relative;height:22px;border:2px solid var(--border,#111);border-radius:8px;background:#ddd;overflow:hidden;margin:6px 0}' +
    '.dh-bar i{position:absolute;left:0;top:0;bottom:0;background:#0b7a3b}.dh-bar b{position:relative;display:block;text-align:center;font-size:.78rem;line-height:18px;color:#111}' +
    '.dh-pil{display:grid;gap:6px;margin-top:6px}.dh-btn{display:block;text-align:left;white-space:normal;height:auto;padding:6px 8px}.dh-btn small{display:block;font-weight:400;font-size:.74rem}' +
    '.dh-sebab{color:#c0392b}.dh-kad .pos{color:#1b8a4a}.dh-gm{display:flex;flex-wrap:wrap;gap:6px;font-size:.78rem;margin:6px 0}.dh-gm span{border:1px solid var(--border,#999);border-radius:6px;padding:2px 6px}' +
    '.dh-calon{display:flex;justify-content:space-between;border-bottom:1px dashed var(--border,#bbb);padding:3px 0;font-size:.85rem}.dh-calon.is-anda{background:rgba(245,180,0,.18)}' +
    '.dh-st{margin-top:8px}.dh-st summary{cursor:pointer;font-weight:700;font-size:.85rem}';
  W.document.head.appendChild(st);
  W.MyPolitikDHPPUI = { kad: kad, kadPemilihan: kadPemilihan };
})(window);
/* js/veteran-ui.js */
;/* ==========================================================================
   Nusa Politik — js/veteran-ui.js   (v15.03)
   Kad "🎖️ Veteran UMNO" (tab Tindakan › Parti: syarat, sertai, tangga jawatan, pengaruh, aktiviti) dan
   kad pemilihan veteran (tab Pemilihan: pencalonan Bahagian / Konvensyen, kempen, rundingan, keputusan).
   ========================================================================== */
(function (W) {
  'use strict';
  var VT = W.MyPolitikVeteran, S = W.MyPolitikSave;
  if (!VT || !S) { return; }
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function fmt(n) { return Math.round(Number(n) || 0).toLocaleString('en'); }
  var C = VT.CONFIG;

  function kesanTeks(a) {
    if (a.id === 'kebajikan') { return 'Reputasi +' + a.reputasi + ' · Sokongan Akar Umbi +' + a.akar + ' · pengaruh veteran +' + a.pengaruh; }
    if (a.id === 'nasihat') { return 'IP +' + NusaIP(a.ip) + ' · Sokongan Belia +' + a.belia + ' · pengaruh veteran +' + a.pengaruh; }
    if (a.id === 'jentera') { return 'Musim PRU / PRN: sokongan kempen anda +' + a.sokongan + ' (atau Sokongan Akar Umbi +' + a.akar + ', IP +' + NusaIP(a.ip) + ')'; }
    return '';
  }
  function kosTeks(a) { return a.ap + ' AP' + (a.myr ? ' · RM ' + fmt(a.myr) : ''); }

  function kad(p) {
    if (!p || p.tamat || p.parti !== 'UMNO' || !VT.ringkasan(p).umno) { return ''; }
    var r = VT.ringkasan(p), x = r.x, h = '<section class="card vt-kad"><h2 class="card__title">' + VT.pingatSVG(16, r.pengerusi) + ' <span>Veteran UMNO</span>' + (r.ahli ? ' · <span data-i18n-skip>' + esc(p.bahagian || '') + '</span>' : '') + '</h2>';
    if (!r.ahli) {
      h += '<p class="note">Kelab bekas pemimpin dan ahli lama UMNO. Bukan sayap rasmi: tiada undi PAU, tetapi ada pemilihan jawatan kelab sendiri.</p>' +
        r.syarat.senarai.map(function (c) { return '<div class="kv"><span>' + esc(c.teks) + '</span><b class="' + (c.ok ? 'vt-pos' : 'vt-neg') + '">' + (c.ok ? '✓' : '✗') + (c.nilai ? ' <span>' + esc(c.nilai) + '</span>' : '') + '</b></div>'; }).join('');
      if (r.syarat.layak) {
        h += '<div class="vt-pil"><button type="button" class="btn btn--primary" data-veteran="sertai">Sertai Veteran UMNO · ' + C.AP_SERTAI + ' AP</button></div>' +
          '<p class="note">Boleh sertai sambil masih memegang jawatan parti. Jawatan Pengerusi Veteran hanya untuk ahli yang tidak memegang jawatan Ketua Bahagian ke atas.</p>';
      }
      return h + '</section>';
    }
    if (r.tanpaJawatanParti) {
      h += '<div class="banner banner--gold"><strong>Anda tiada jawatan parti sekarang.</strong><span>Kekal relevan melalui Veteran UMNO: aktiviti kebajikan, kenyataan media dan pemilihan veteran.</span>' +
        '<div class="vt-pil vt-pil--baris"><button type="button" class="btn btn--ghost" data-veteran="ke-pemilihan">🗳️ Pemilihan Veteran</button><button type="button" class="btn btn--ghost" data-veteran="bersara">Bersara (pilihan selepas politik)</button></div></div>';
    }
    var aras = x.malaysia ? 6 : x.negeri ? 5 : C.TANGGA.indexOf(x.jawatan);
    var tangga = [['Ahli Veteran', ''], [C.JAWATAN.ajk.nama, ''], [C.JAWATAN.setiausaha.nama, ''], [C.JAWATAN.timbalan.nama, ''], [C.JAWATAN.pengerusi.nama, '+ AJK UMNO Bahagian'], [C.NEGERI.nama, '+ Badan Perhubungan'], [C.JAWATAN.malaysia.nama, '+ Ahli MKT Dilantik']];
    h += '<ol class="vt-tangga">' + tangga.map(function (t, i) { return '<li class="' + (i === aras ? 'is-anda' : i < aras ? 'is-lepas' : '') + '"><span>' + esc(t[0]) + '</span>' + (i === aras ? '<small>(anda)</small>' : t[1] ? '<small>' + esc(t[1]) + '</small>' : '') + '</li>'; }).join('') + '</ol>' +
      '<div class="kv"><span>Pengaruh veteran</span><b>' + x.pengaruh + ' / 100</b></div><div class="vt-bar"><i style="width:' + x.pengaruh + '%"></i></div>' +
      '<div class="kv"><span>Restu Presiden</span><b>' + x.restu + ' / 100</b></div>' +
      '<div class="kv"><span>Pemilihan Veteran seterusnya</span><b>' + (r.tahunPilih && r.fasa !== 'selesai' ? '<span>Tahun ini</span> · ' : '<span>' + r.tahunSeterusnya + '</span> · ') + '<span>Bahagian bulan ' + C.BULAN.bahagian + ', Konvensyen bulan ' + C.BULAN.konvensyen + '</span></b></div>' +
      (r.pengerusi ? '<p class="note">Kesan jawatan Pengerusi: AP +' + C.BULANAN.ap + ' sebulan' + (x.malaysia ? ', IP +' + NusaIP(C.BULANAN.ipMalaysia) + ' sebulan' : '') + '.</p>' : '') +
      '<p class="vt-h">Aktiviti</p><div class="vt-pil">';
    r.aktiviti.forEach(function (a) {
      if (a.id === 'media') {
        h += '<div class="vt-akt"><b>' + a.ikon + ' ' + esc(a.nama) + '</b><small>Sekali sebulan · ' + kosTeks(a) + '</small><div class="vt-pil vt-pil--baris">' +
          '<button type="button" class="btn btn--ghost" data-veteran="media:sokong"' + (a.boleh ? '' : ' disabled') + '>Sokong Presiden: Restu +' + C.MEDIA.sokong.restu + '</button>' +
          '<button type="button" class="btn btn--ghost" data-veteran="media:tekan"' + (a.boleh ? '' : ' disabled') + '>Tekan Presiden: pengaruh +' + C.MEDIA.tekan.pengaruh + ', risiko disiplin</button></div>' + (a.boleh ? '' : '<small class="vt-sebab">' + esc(a.sebab) + '</small>') + '</div>';
        return;
      }
      h += '<button type="button" class="btn btn--ghost vt-btn" data-veteran="a:' + a.id + '"' + (a.boleh ? '' : ' disabled') + '><b><span>' + a.ikon + ' ' + esc(a.nama) + '</span> · <span>' + kosTeks(a) + '</span></b><small>' + esc(kesanTeks(a)) + '</small>' +
        (a.boleh ? '' : '<small class="vt-sebab">' + esc(a.sebab) + '</small>') + '</button>';
    });
    return h + '</div><p class="note">⚠️ Syarat, bulan dan angka kesan ialah penyeimbang simulasi.</p></section>';
  }

  function kadPemilihan(p) {
    if (!p || p.tamat || p.parti !== 'UMNO' || !VT.ringkasan(p).umno) { return ''; }
    var r = VT.ringkasan(p); if (!r.ahli) { return ''; }
    var h = '<section class="card vt-kad"><h2 class="card__title">' + VT.pingatSVG(16, r.pengerusi) + ' <span>Pemilihan Veteran UMNO</span></h2>' +
      '<p class="note">Enjin pemilihan yang sama seperti sayap: calon, kempen, rundingan dan undi perwakilan. Bahagian: pengundi perwakilan veteran Cawangan (bulan ' + C.BULAN.bahagian + '). Konvensyen Veteran: Pengerusi + 2 wakil setiap Bahagian (bulan ' + C.BULAN.konvensyen + ').</p>';
    if (r.calon) {
      var pl = r.peluang, d = C.JAWATAN[r.calon.kod];
      h += '<div class="kv"><span><b>' + esc(d.nama) + '</b><br><small>Anda vs <span data-i18n-skip>' + esc(r.calon.npc.map(function (n) { return n.nama; }).slice(0, 3).join(', ') || '–') + '</span>' + (r.calon.npc.length > 3 ? ' +' + (r.calon.npc.length - 3) : '') + '</small></span><b>' +
        (pl ? 'Kekuatan ' + pl.kekuatan + ' · peluang ' + pl.peratus + '% (' + esc(pl.label) + ')' : '') + '</b></div>' +
        '<div class="kv"><span>Mata kempen</span><b>' + r.calon.kempen + ' / 100</b></div>' +
        '<div class="kv"><span>Pengundian</span><b>Bulan ' + (r.calon.kod === 'malaysia' ? C.BULAN.konvensyen : C.BULAN.bahagian) + ' · ' + fmt(pl ? pl.pemilih : 0) + ' perwakilan</b></div>' +
        '<div class="vt-pil vt-pil--baris"><button type="button" class="btn btn--primary" data-veteran="kempen">Kempen · ' + C.AP.kempen + ' AP</button>' +
        '<button type="button" class="btn btn--ghost" data-veteran="runding"' + (r.calon.runding || !r.calon.npc.length ? ' disabled' : '') + '>Runding · RM ' + fmt(C.RUNDING.myr) + '</button>' +
        '<button type="button" class="btn btn--ghost" data-veteran="tarik">Tarik balik</button></div>';
    } else if (r.fasa === 'bahagian' || r.fasa === 'konvensyen') {
      h += '<p class="vt-h">' + (r.fasa === 'bahagian' ? 'Pencalonan Bahagian dibuka' : 'Pencalonan Konvensyen Veteran dibuka') + '</p>' +
        r.daftar.filter(function (d) { return r.fasa === 'bahagian' ? d.kod !== 'malaysia' : d.kod === 'malaysia'; }).map(function (d) {
          return '<div class="kv"><span>' + esc(d.nama) + (d.kerusi > 1 ? ' <small>(' + d.kerusi + ' kerusi)</small>' : '') + '<br><small>' + d.calon + ' calon</small>' + (d.boleh ? '' : '<br><small class="vt-sebab">' + esc(d.sebab) + '</small>') + '</span>' +
            '<button type="button" class="btn btn--primary btn--sm" data-veteran="daftar:' + d.kod + '"' + (d.boleh ? '' : ' disabled') + '>Daftar calon · ' + C.AP.daftar + ' AP</button></div>';
        }).join('');
    } else {
      h += '<div class="banner"><strong>Pemilihan Veteran ditutup</strong><span>Pencalonan dibuka pada tahun pemilihan ' + r.tahunSeterusnya + ': Bahagian bulan 1–' + (C.BULAN.bahagian - 1) + ', Konvensyen bulan ' + (C.BULAN.bahagian + 1) + '–' + (C.BULAN.konvensyen - 1) + '.</span></div>';
    }
    var k = r.keputusan;
    if (k && k.jadual) {
      h += '<details class="vt-kep"><summary>Keputusan ' + esc(C.JAWATAN[k.kod].nama) + ' ' + k.tahun + ': ' + (k.menang ? 'menang' : 'kalah') + '</summary>' +
        k.jadual.map(function (j) { return '<div class="kv' + (j.pemain ? ' is-anda' : '') + '"><span data-i18n-skip>' + esc(j.pemain ? p.nama : j.nama) + '</span><b>' + fmt(j.undi) + (j.menang ? ' ✓' : '') + '</b></div>'; }).join('') + '</details>';
    }
    return h + '</section>';
  }

  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-veteran]') : null; if (!b || b.disabled) { return; }
    var v = b.getAttribute('data-veteran').split(':'), r = null;
    if (v[0] === 'bersara') { var bs = W.document.getElementById('btn-bersara') || W.document.getElementById('btn-menu-bersara'); if (bs) { bs.click(); } return; }
    if (v[0] === 'ke-pemilihan') { if (U().gotoTab) { U().gotoTab('pemilihan'); } return; }
    if (v[0] === 'sertai') { r = VT.sertai(); }
    else if (v[0] === 'a') { r = VT.aktiviti(v[1]); }
    else if (v[0] === 'media') { r = VT.aktiviti('media', { arah: v[1] }); }
    else if (v[0] === 'daftar') { r = VT.daftar(v[1]); }
    else if (v[0] === 'kempen') { r = VT.kempen(); }
    else if (v[0] === 'runding') { r = VT.runding(); }
    else if (v[0] === 'tarik') { r = VT.tarikBalik(); }
    if (!r) { return; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.vt-kad{padding:10px 12px}.vt-kad .card__title{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.vt-h{font-weight:800;font-size:.85rem;margin:10px 0 4px}.vt-pos{color:#1b8a4a}.vt-neg{color:#c0392b}' +
    '.vt-bar{height:10px;border:2px solid var(--border,#111);border-radius:6px;background:#ddd;overflow:hidden;margin:4px 0}.vt-bar i{display:block;height:100%;background:#7B1E2B}' +
    '.vt-tangga{list-style:none;padding:0;margin:6px 0;display:grid;gap:4px}.vt-tangga li{display:flex;justify-content:space-between;gap:8px;border:2px solid var(--border,#111);border-radius:8px;padding:4px 8px;font-size:.8rem}' +
    '.vt-tangga li small{opacity:.75}.vt-tangga li.is-anda{background:rgba(242,183,5,.18);border-color:#C8102E;font-weight:800}.vt-tangga li.is-lepas{opacity:.6}' +
    '.vt-pil{display:grid;gap:6px}.vt-pil--baris{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.vt-btn{display:block;text-align:left;white-space:normal;height:auto;padding:6px 8px}.vt-btn b{display:block;line-height:1.3}.vt-btn small,.vt-akt small{display:block;font-weight:400;font-size:.74rem;line-height:1.35;margin-top:2px}' +
    '.vt-akt{border:2px solid var(--border,#111);border-radius:10px;padding:6px 8px}.vt-sebab{color:#c0392b}.vt-kep{margin-top:8px}.vt-kep .is-anda{font-weight:800}' +
    '.badge-veteran{display:inline-flex;align-items:center;gap:4px;border:2px solid #111;border-radius:999px;padding:1px 8px 1px 3px;background:#FFF4C2;color:#111;font-weight:800;font-size:.72rem;vertical-align:middle}' +
    '.badge-office--veteran{background:#7B1E2B!important;color:#fff!important}.vt-pingat{flex:none;vertical-align:middle}';
  W.document.head.appendChild(st);
  W.MyPolitikVeteranUI = { kad: kad, kadPemilihan: kadPemilihan };
})(window);
/* js/bebas-ui.js */
;/* ==========================================================================
   Nusa Politik — js/bebas-ui.js   (v15.17)
   Modal "🧍 Kedudukan anda di Dewan" (selepas menang sebagai Bebas / penggal baharu) dan kad Wakil Rakyat Bebas (Profil).
   ========================================================================== */
(function (W) {
  'use strict';
  var B = W.MyPolitikBebas, S = W.MyPolitikSave;
  if (!B || !S) { return; }
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  var sibuk = false;
  function kerusiH(r) { return r.kerusi.map(function (k) { return '<span>' + esc(k.label) + '</span> <span data-i18n-skip>' + esc(k.nama) + '</span>'; }).join(' · '); }
  function opsi(id, tajuk, kecil) { return '<li><button type="button" class="acara__opsi" data-pilih="' + id + '"><b>' + tajuk + '</b><small>' + kecil + '</small></button></li>'; }
  async function tanya() {
    var p = S.loadPlayer(); if (sibuk || !p || !B.perluPilih(p) || !U().modal) { return; }
    sibuk = true;
    try {
      var r = B.ringkasan(p), C = B.CONFIG;
      var j = await U().modal({ tajuk: '🧍 Kedudukan anda di Dewan',
        isi: '<p><b>' + kerusiH(r) + '</b> <span>(Bebas)</span></p><p class="note">Sebagai wakil Bebas, anda boleh menyokong kerajaan atau kekal pembangkang. Pilihan dibuat semula setiap penggal; boleh ditukar sekali setahun.</p><ul class="acara__pil">' +
          opsi('kerajaan', '🤝 Mesra kerajaan', '<span>Peruntukan kawasan penuh</span> · <span>peluang dilantik Pengerusi GLC</span> · <span>Imej Awam ' + C.MESRA.imej + '</span> · <span>wajib menyokong kerajaan dalam Dewan</span>') +
          opsi('berkecuali', '🕊️ Berkecuali', '<span>Mengundi ikut isu</span> · <span>Imej Awam tidak berubah</span> · <span>peruntukan kawasan ×0.4</span>') +
          opsi('pembangkang', '⚖️ Pembangkang bebas', '<span>Bebas mengundi</span> · <span>Imej Awam +' + C.PEMBANGKANG.imej + '</span> · <span>peruntukan kawasan ×0.4</span>') + '</ul>', butang: [] });
      if (j === 'kerajaan' || j === 'pembangkang' || j === 'berkecuali') { var h = B.pilih(j); if (U().toast) { U().toast(h.ok ? h.mesej : h.ralat, h.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
    } finally { sibuk = false; }
  }
  var NAMA_T = { kerajaan: 'Tukar ke mesra kerajaan', berkecuali: 'Tukar ke berkecuali', pembangkang: 'Tukar ke pembangkang' };
  /** v16.56 (baris 182) */
  function kadLantikan(p) {
    var l = B.lantikan(p); function b(k, ik, nm, sb, kn) { return '<div class="pfk-o"' + (l.skop === k ? ' aria-pressed="true" style="background:var(--pilih, #FFF1A8)"' : '') + '><i aria-hidden="true">' + ik + '</i><span class="pfk-t"><b>' + nm + '</b><small>' + sb + '</small></span><em>' + kn + '</em></div>'; }
    return '<h3 style="margin:14px 0 2px">🏢 <span>Lantikan untuk wakil Bebas</span></h3>' + b('semua', '🤝', 'Menyokong kerajaan', 'Semua jawatan syarikat kerajaan', 'Peluang penuh') + b('badan', '🕊️', 'Berkecuali', 'Badan negeri dan yayasan sahaja', 'Peluang separuh') + b('swasta', '⚖️', 'Bersama pembangkang', 'Syarikat swasta sahaja', 'Tiada GLC') +
      '<ul class="um-l">' + l.syarat.map(function (z) { return '<li>' + (z.ok ? '✅' : '❌') + ' <span>' + z.teks + '</span></li>'; }).join('') + '</ul>' + (l.jawatan ? '<div class="kv"><span>Jawatan sekarang</span><b data-i18n-skip>' + esc(l.jawatan) + '</b></div>' : '') +
      '<p class="note">Tukar kedudukan menamatkan lantikan ini.</p><button type="button" class="btn btn--primary btn--block" data-bebas="lantik"' + (l.sebab ? ' disabled' : '') + '>Mohon lantikan</button>' + (l.sebab ? '<p class="note">🔒 <span>' + esc(l.sebab) + '</span></p>' : '');
  }
  function kad(p) {
    if (!p) { return ''; }
    var r = B.ringkasan(p); if (!r.ada) { return ''; }
    var C = B.CONFIG, h = '<section class="card"><h2 class="card__title">🧍 <span>Wakil Rakyat Bebas</span></h2>' +
      '<div class="kv"><span>Kerusi</span><b>' + kerusiH(r) + '</b></div>' +
      '<div class="kv"><span>Kedudukan</span><b>' + (r.sikap === 'kerajaan' ? '🤝 <span>Mesra kerajaan</span>' : r.sikap === 'berkecuali' ? '🕊️ <span>Berkecuali</span>' : r.sikap === 'pembangkang' ? '⚖️ <span>Pembangkang bebas</span>' : '<span>Belum dipilih</span>') + '</b></div>' +
      (r.glc ? '<div class="kv"><span>GLC</span><b><span>Pengerusi</span> <span data-i18n-skip>' + esc(r.glc.nama) + '</span></b></div>' : '') +
      (r.sikap === 'kerajaan' ? '<p class="note">' + (r.langgar ? '⚠️ Amaran kerajaan: ' + r.langgar + '/' + C.LANGGAR.maks + '. ' : '') + 'Membangkang kerajaan dalam perbahasan Dewan ("Bangkang keras") dikira melanggar sokongan.</p>' : '');
    h += r.perluPilih ? '<button type="button" class="btn btn--primary" data-bebas="pilih">Pilih kedudukan</button>' :
      ['kerajaan', 'berkecuali', 'pembangkang'].filter(function (z) { return z !== r.sikap; }).map(function (z) { return '<button type="button" class="btn btn--ghost" data-bebas="tukar:' + z + '"' + (r.semakTukar ? ' disabled title="' + esc(r.semakTukar) + '"' : '') + '><span>' + NAMA_T[z] + '</span> · <span>' + C.TUKAR.ap + ' AP</span></button>'; }).join(' ') + '<p class="note">Sekali setahun · Imej Awam ' + C.TUKAR.imej + ' (dilihat tidak konsisten).</p>';
    h += kadLantikan(p);
    return h + '</section>';
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-bebas]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-bebas');
    if (a === 'pilih') { tanya(); return; }
    if (a.slice(0, 5) === 'tukar' || a === 'lantik') { var r = a === 'lantik' ? B.mohonLantikan() : B.tukar(a.slice(6)); if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  });
  async function selepasBulan() { if (W.MyPolitikKhidmatUI) { await W.MyPolitikKhidmatUI.penentu(); } await tanya(); }
  W.MyPolitikBebasUI = { kad: kad, tanya: tanya, selepasBulan: selepasBulan };
})(window);
/* js/runding-ui.js */
;/* ==========================================================================
   Nusa Politik — js/runding-ui.js   (v15.22)
   Modal mini game Rundingan Kerusi (3 pusingan, satu kad setiap pusingan) dan keputusan.
   Dipanggil dari modal PRK / pencalonan PRU (pru-ui.js) dan butang Runding Kerusi Negeri (app.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var RD = W.MyPolitikRunding, S = W.MyPolitikSave;
  if (!RD || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function toast(m, j) { if (U().toast) { U().toast(m, j); } }
  function opsi(k) {
    return '<li><button type="button" class="acara__opsi' + (k.boleh ? '' : ' is-off') + '" data-pilih="' + esc(k.id) + '"' + (k.boleh ? '' : ' disabled') + '><b>' + k.ikon + ' <span>' + esc(k.nama) + '</span> <span class="rd-nilai">' + esc(k.nilai) + '</span></b><small>' + esc(k.ket) + '</small></button></li>';
  }
  function hati(a) { var h = ''; for (var i = 0; i < RD.CONFIG.SABAR; i++) { h += i < a.sabar ? '♥' : '♡'; } return h; }
  function isiPusingan(a, sebelum) {
    var w = Math.max(0, Math.min(100, a.persetujuan));
    return (sebelum ? '<p class="note">' + esc(sebelum) + '</p>' : '') +
      '<div class="rd-npc">🧑‍💼 <b><span>Wakil</span> <span data-i18n-skip>' + esc(a.namaRakan) + '</span>:</b> <span>' + esc(a.ayat || '') + '</span></div>' +
      '<div class="kv"><span>Persetujuan</span><b>' + a.persetujuan + ' / ' + a.sasaran + '</b></div>' +
      '<div class="rd-bar"><i style="width:' + w + '%"></i><span class="rd-sas" style="left:' + a.sasaran + '%"></span></div>' +
      '<div class="kv"><span>Kesabaran rakan</span><b class="rd-hati" aria-label="' + a.sabar + '/' + RD.CONFIG.SABAR + '">' + hati(a) + '</b></div>' +
      '<div class="kv"><span>Kekuatan tuntutan <span data-i18n-skip>' + esc(a.namaRakan) + '</span></span><b><span>' + esc(a.tuntutan.label) + '</span>' + (a.tuntutan.ket ? ' (<span>' + esc(a.tuntutan.ket) + '</span>)' : '') + '</b></div>' +
      '<p class="note">Pilih satu kad:</p><ul class="acara__pil">' + a.kad.map(opsi).join('') + '</ul>';
  }
  function sk(t) { return '<span data-i18n-skip>' + esc(t) + '</span>'; }
  function mesejH(h) {
    var rk = RD.namaParti(h.rakan), pt = (S.loadPlayer() || {}).parti || '';
    if (h.tamat === 'berjaya') { return '<span>Rundingan berjaya</span>: ' + sk(rk) + ' <span>bersetuju menyerahkan kerusi</span> ' + sk(h.kerusi) + ' <span>kepada</span> ' + sk(pt) + '.'; }
    return '<span>' + (h.tamat === 'putus' ? 'Rundingan putus' : 'Rundingan gagal') + '</span>: <span>kerusi</span> ' + sk(h.kerusi) + ' <span>kekal untuk</span> ' + sk(rk) + '.';
  }
  function isiHasil(h) {
    var ok = h.tamat === 'berjaya';
    return '<p class="acara__ikon" aria-hidden="true">' + (ok ? '✅' : h.tamat === 'putus' ? '💥' : '❌') + '</p><p><b>' + mesejH(h) + '</b></p>' +
      '<div class="kv"><span>Persetujuan</span><b>' + h.persetujuan + ' / ' + h.sasaran + '</b></div>' +
      (ok ? '<div class="kv"><span>Kerusi</span><b><span>kuota</span> <span data-i18n-skip>' + esc(W.MyPolitikSave.loadPlayer().parti || '') + '</span> (' + (h.sumber === 'ps' ? '<span>kekal</span>' : h.sumber === 'prk' ? '<span>PRK ini</span>' : '<span>PRU semasa</span>') + ')</b></div>' : '') +
      (ok && h.tukar ? '<div class="kv"><span>Ditukar</span><b><span data-i18n-skip>' + esc(h.tukar.nama) + '</span> → <span data-i18n-skip>' + esc(RD.namaParti(h.rakan)) + '</span> (<span>PRU seterusnya</span>)</b></div>' : '') +
      (ok && h.dunKongsi ? '<div class="kv"><span>Kongsi DUN</span><b><span>satu DUN kepada</span> <span data-i18n-skip>' + esc(RD.namaParti(h.rakan)) + '</span></b></div>' : '') +
      (h.hubungan ? '<div class="kv"><span>Hubungan gabungan</span><b class="' + (h.hubungan < 0 ? 'neg' : 'pos') + '">' + (h.hubungan > 0 ? '+' : '') + h.hubungan + '</b></div>' : '') +
      '<div class="kv"><span>IP</span><b class="' + (h.ip < 0 ? 'neg' : 'pos') + '">' + (h.ip > 0 ? '+' : '') + h.ip + '</b></div>' +
      (ok ? '<p class="note">Syarat lain pencalonan (IP, jawatan) masih terpakai.</p>' : '');
  }
  var sibuk = false;
  /** Mula (atau sambung) rundingan. Pulang hasil akhir atau null. */
  async function main(sumber, jenis) {
    if (sibuk || !U().modal) { return null; }
    sibuk = true;
    try {
      var r = RD.ringkasan(S.loadPlayer());
      if (!r.aktif) { var m = RD.mula(sumber, jenis); if (!m.ok) { toast(m.ralat, 'ralat'); return null; } }
      var sebelum = '';
      for (var g = 0; g < 8; g++) {
        var a = RD.ringkasan(S.loadPlayer()).aktif; if (!a) { break; }
        var pil = await U().modal({ tajuk: '🤝 Rundingan Kerusi · ' + a.kerusi + ' (' + a.pusingan + ' / ' + a.maksPusingan + ')', isi: isiPusingan(a, sebelum), butang: [] });
        if (!pil) { toast('Rundingan ditangguh. Sambung semula daripada butang rundingan.', 'ok'); return null; }
        var h = RD.main(pil); if (!h.ok) { toast(h.ralat, 'ralat'); continue; }
        if (U().render) { U().render(); }
        if (h.tamat) { await U().modal({ tajuk: '🤝 Keputusan Rundingan', isi: isiHasil(h.hasil), butang: [{ label: 'OK', nilai: true, kelas: 'btn--gold' }] }); return h.hasil; }
        sebelum = '+' + h.naik + ' persetujuan.';
      }
      return null;
    } finally { sibuk = false; if (U().render) { U().render(); } }
  }
  /** Teks pilihan untuk modal PRK / PRU. Pulang null jika tidak relevan. */
  function pilihan(p, sumber, jenis, sebab) {
    if (!p || !(sebab || []).some(RD.sebabKuota)) { return null; }
    var r = RD.ringkasan(p), c = RD.semak(p, sumber, jenis), kx = c.kx || {};
    if (r.aktif && r.aktif.jenis === jenis) { return { boleh: true, tajuk: '🤝 Sambung rundingan dengan ' + RD.namaParti(r.aktif.rakan), kecil: 'Pusingan ' + r.aktif.pusingan + ' / ' + RD.CONFIG.PUSINGAN }; }
    if (!kx.rakan) { return null; }
    return { boleh: c.boleh, tajuk: '🤝 Runding kerusi dengan ' + RD.namaParti(kx.rakan), kecil: RD.CONFIG.AP + ' AP · sekali bagi ' + (sumber === 'prk' ? 'PRK ini' : 'PRU ini') + ' · mini game ' + RD.CONFIG.PUSINGAN + ' pusingan. Berjaya: kerusi jadi kuota ' + p.parti + ' (syarat IP kekal)' + (c.boleh ? '' : '<br>' + esc(c.sebab)) };
  }
  W.NusaRundingUI = { main: main, pilihan: pilihan };
})(typeof window !== 'undefined' ? window : this);
/* js/badan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/badan-ui.js   (v15.04)
   Kad "🏛️ Badan UMNO" (Tindakan › Parti): kelayakan, 🎓 UMNOSiswa, ✈️ Kelab UMNO Luar Negara, 🕌 Majlis Ulama, 📜 Lantikan Presiden
   (tawaran / jawatan semasa / barisan jika pemain Presiden).
   ========================================================================== */
(function (W) {
  'use strict';
  var BD = W.MyPolitikBadan, S = W.MyPolitikSave;
  if (!BD || !S) { return; }
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  var C = BD.CONFIG, tab = null;

  function kesan(a) {
    var o = [];
    if (a.belia) { o.push('Sokongan Belia +' + a.belia); } if (a.ip) { o.push('IP +' + NusaIP(a.ip)); } if (a.nilai) { o.push('penilaian Pemuda +' + a.nilai); }
    if (a.imej) { o.push('Imej Awam +' + a.imej); } if (a.pengajian) { o.push('pengajian +' + a.pengajian + ' bulan'); } if (a.pengaruh) { o.push('pengaruh kelab +' + a.pengaruh); }
    if (a.lantikan) { o.push('peluang lantikan kerajaan +' + Math.round(a.lantikan * 100) + '%'); } if (a.akar) { o.push('Sokongan Akar Umbi +' + a.akar); } if (a.modal) { o.push('Modal Sosial +' + a.modal); }
    if (a.restu) { o.push('Restu Presiden +' + a.restu); }
    return o.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join(' · ');
  }
  function butangAkt(a) {
    return '<button type="button" class="btn btn--ghost bd-btn" data-badan="a:' + a.kod + ':' + a.id + '"' + (a.boleh ? '' : ' disabled') + '><b><span>' + a.ikon + ' ' + esc(a.nama) + '</span> · <span>' + a.ap + ' AP</span></b><small>' + kesan(a) + '</small>' + (a.boleh ? '' : '<small class="bd-sebab">' + esc(a.sebab) + '</small>') + '</button>';
  }
  function tangga(senarai, aras) { return '<ol class="vt-tangga">' + senarai.map(function (t, i) { return '<li class="' + (i === aras ? 'is-anda' : i < aras ? 'is-lepas' : '') + '"><span>' + esc(t[0]) + '</span>' + (i === aras ? '<small>(anda)</small>' : t[1] ? '<small>' + esc(t[1]) + '</small>' : '') + '</li>'; }).join('') + '</ol>'; }
  function bahagianBadan(r, kod) {
    var x = r.x[kod], b = C.BADAN[kod], h = '', e = r.layak[kod];
    if (!x.ahli) {
      h += '<div class="kv"><span>Kelayakan</span><b class="' + (e ? 'vt-neg' : 'vt-pos') + '">' + (e ? '✗ <span>' + esc(e) + '</span>' : '✓ <span>' + esc(r.nilai[kod]) + '</span>') + '</b></div>';
      if (!e) { h += '<div class="vt-pil"><button type="button" class="btn btn--primary" data-badan="sertai:' + kod + '"><span>Sertai ' + esc(b.nama) + '</span> · <span>1 AP</span></button></div>'; }
      if (kod === 'kuln' && r.x.pernah && r.x.pernah.kuln) { h += '<p class="note">Anda alumni Kelab UMNO Luar Negara: layak ditawarkan Ketua Sekretariat KULN (lantikan Presiden).</p>'; }
      return h;
    }
    if (kod === 'siswa') {
      h += tangga([['Ahli UMNOSiswa', ''], ['Pengerusi UMNOSiswa Kampus', 'dilantik Pemuda Negeri'], ['Presiden UMNOSiswa Malaysia', 'dilantik Ketua Pemuda']], x.jawatan === 'presiden' ? 2 : x.jawatan === 'kampus' ? 1 : 0) +
        '<div class="kv"><span>Penilaian Pemuda</span><b>' + x.nilai + ' / 100</b></div><div class="vt-bar"><i style="width:' + x.nilai + '%"></i></div>' +
        '<p class="note">Tamat apabila tamat pengajian atau melebihi umur ' + C.SISWA.umur + '. Pengerusi Kampus: kekuatan pemilihan Pemuda Cawangan +' + C.SISWA.bonusPemuda + '.</p>';
    } else if (kod === 'kuln') {
      h += tangga([['Ahli Kelab UMNO Luar Negara', ''], ['Pengerusi Kelab UMNO Luar Negara', 'wakil PAU']], x.jawatan === 'kelab' ? 1 : 0) +
        '<div class="kv"><span>Kelab</span><b>' + esc(x.negara || '') + '</b></div><div class="kv"><span>Pengaruh kelab</span><b>' + x.pengaruh + ' / 100</b></div><div class="vt-bar"><i style="width:' + x.pengaruh + '%"></i></div>' +
        '<div class="kv"><span>Executive Apprentice</span><b>' + x.apprentice + '</b></div>';
    } else {
      h += tangga(C.ULAMA.TAHAP.map(function (t) { return [t, '']; }).concat([['Pengerusi Majlis Ulama UMNO', 'lantikan Presiden']]), r.lantikan && r.lantikan.kod === 'ulama' ? 3 : x.tahap) +
        '<div class="kv"><span>Halaqah · Muzakarah</span><b>' + x.halaqah + ' · ' + x.muzakarah + '</b></div>' +
        '<p class="note">Panel Muzakarah selepas ' + C.ULAMA.naik.panel + ' halaqah; Anggota Tertinggi selepas ' + C.ULAMA.naik.tertinggi + ' muzakarah dan IP ' + C.ULAMA.naik.ipTertinggi + '. Panel ke atas: kempen PRU +' + C.ULAMA.bonusKempen + '.</p>';
    }
    return h + '<p class="vt-h">Aktiviti</p><div class="vt-pil">' + r.aktiviti[kod].map(butangAkt).join('') + '</div>';
  }
  function kecil(k) { return '<small><span>Ahli MKT turut hadir</span> · <span>AP +' + C.AP_BULAN + ' sebulan</span> · ' + String(k).split(' · ').map(function (t) { return '<span>' + esc(t) + '</span>'; }).join(' · ') + '</small>'; }
  /** v15.06: syarat badan bebas (Lembaga Disiplin, Jawatankuasa Perlembagaan). */
  function bebasH(r) {
    if (r.layak.lantikan) { return ''; }
    var h = ['disiplin', 'perlembagaan'].filter(function (k) { return r.bebas[k]; }).map(function (k) { var d = C.LANTIKAN[k]; return '<div class="kv"><span>' + d.ikon + ' ' + esc(d.nama) + '</span><b class="vt-neg">✗ <span>' + esc(r.bebas[k]) + '</span></b></div>'; }).join('');
    if (!r.bebas.disiplin && r.diutamakan) { h += '<p class="note">⚖️ Anda calon diutamakan Pengerusi Lembaga Disiplin (veteran / undang-undang / bekas Menteri): peluang tawaran ×2.</p>'; }
    return h;
  }
  function bahagianLantikan(r) {
    var h = '<div class="kv"><span>Restu Presiden</span><b>' + r.restu + ' / 100</b></div>';
    if (r.presiden) {
      h += '<p class="note">Anda Presiden: lantik barisan Jemaah Penasihat, Majlis &amp; Sekretariat. Cekap: kesan jabatan lebih besar (Jabatan Pilihanraya: kempen PRU +' + C.PRESIDEN.cekapKempen + '). Setia: kekuatan mempertahankan jawatan Presiden +' + C.PRESIDEN.setia + ' setiap satu (maks ' + C.PRESIDEN.setiaMaks + ').</p>';
      return h + r.barisan.map(function (j) {
        return '<div class="bd-of"><b>' + j.ikon + ' ' + esc(j.nama) + '</b><div class="vt-pil vt-pil--baris">' + j.calon.map(function (c) {
          return '<button type="button" class="btn ' + (j.pilih === c.jenis ? 'btn--primary' : 'btn--ghost') + ' btn--sm" data-badan="npc:' + j.kod + ':' + c.jenis + '"><span data-i18n-skip>' + esc(c.nama) + '</span> · <span>' + (c.label || (c.jenis === 'cekap' ? 'cekap' : 'setia')) + ' ' + (c.jenis === 'cekap' ? c.cekap : c.setia) + '</span>' + (c.latar ? ' · <span>' + esc(c.latar) + '</span>' : '') + '</button>'; }).join('') + (j.kod === 'disiplin' ? '<p class="note">Bebas: Integriti +' + C.PRESIDEN.disiplinBebas + ' setiap PAU. Setia: kekuatan Presiden +' + C.PRESIDEN.setia + ' tetapi Risiko Etika parti +' + C.PRESIDEN.disiplinSetiaRisiko + ' setiap PAU.</p>' : '') + '</div></div>';
      }).join('');
    }
    if (r.lantikan) {
      var K = C.KES_DISIPLIN, tg = function (n) { return (n >= 0 ? '+' : '') + n; }, kesH = r.kesDisiplin && r.lantikan.kod === 'disiplin' ? '<div class="bd-of bd-kes"><b>⚖️ Kes disiplin pemimpin kanan</b><small><span>Pejabat Presiden meminta pendengaran kes Naib Presiden</span> <span data-i18n-skip>' + esc(r.kesDisiplin.nama) + '</span> <span>ditangguhkan.</span></small>' +
        '<div class="vt-pil vt-pil--baris"><button type="button" class="btn btn--ghost btn--sm" data-badan="kes:tangguh"><span>Tangguh ikut arahan</span></button><button type="button" class="btn btn--primary btn--sm" data-badan="kes:teruskan"><span>Teruskan pendengaran</span></button><button type="button" class="btn btn--ghost btn--sm" data-badan="kes:letak"><span>Letak jawatan sebagai bantahan</span></button></div>' +
        '<small><span>Tangguh: Restu Presiden ' + tg(K.tangguh.restu) + '</span> · <span>Integriti ' + tg(K.tangguh.integriti) + '</span> · <span>Reputasi ' + tg(K.tangguh.reputasi) + '</span></small>' +
        '<small><span>Teruskan: Restu Presiden ' + tg(K.teruskan.restu) + '</span> · <span>Integriti ' + tg(K.teruskan.integriti) + '</span> · <span>Reputasi ' + tg(K.teruskan.reputasi) + '</span></small>' +
        '<small><span>Letak jawatan: Integriti ' + tg(K.letak.integriti) + '</span> · <span>Imej Awam ' + tg(K.letak.imej) + '</span> · <span>Restu Presiden ' + tg(K.letak.restu) + '</span></small></div>' : '';
      return h + '<div class="bd-of"><b>' + r.lantikan.ikon + ' ' + esc(r.lantikan.nama) + '</b>' + kecil(r.lantikan.kesan) + '</div>' + kesH +
        (r.lantikan.bebas ? '<p class="note">' + (r.lantikan.kod === 'disiplin' ? 'Lembaga Disiplin' : 'Jawatankuasa Perlembagaan') + ' bebas daripada jawatan politik aktif. Memegang jawatan kerajaan atau jawatan tertinggi parti akan menamatkan lantikan.</p>' : '') +
        '<p class="note">Rombakan selepas PAU tahun pemilihan. Dilucutkan jika Restu Presiden di bawah ' + C.RESTU.lucut + '.</p><div class="vt-pil vt-pil--baris"><button type="button" class="btn btn--ghost" data-badan="letak">Letak jawatan</button></div>';
    }
    if (r.tawaran.length) {
      return h + bebasH(r) + '<p class="vt-h">Tawaran lantikan Presiden</p>' + r.tawaran.map(function (t) {
        return '<div class="bd-of"><b>' + t.ikon + ' ' + esc(t.nama) + '</b>' + kecil(t.kesan) + '<div class="vt-pil vt-pil--baris"><button type="button" class="btn btn--primary btn--sm" data-badan="terima:' + t.kod + '">Terima</button></div></div>'; }).join('') +
        '<div class="vt-pil vt-pil--baris"><button type="button" class="btn btn--ghost" data-badan="tolak">Tolak semua (Restu ' + C.TAWARAN.tolak + ')</button></div>';
    }
    return h + bebasH(r) + (r.layak.lantikan ? '<div class="kv"><span>Kelayakan</span><b class="vt-neg">✗ <span>' + esc(r.layak.lantikan) + '</span></b></div>' : '<p class="note">Tawaran lantikan dibuat selepas PAU (bulan ' + C.TAWARAN.bulan + '): rombakan pada tahun pemilihan, peluang ' + Math.round(C.TAWARAN.peluangBukanPilihan * 100) + '% pada tahun lain jika tiada jawatan.</p>');
  }

  function kad(p) {
    if (!p || p.tamat || p.parti !== 'UMNO' || !BD.ringkasan(p).umno) { return ''; }
    var r = BD.ringkasan(p), x = r.x;
    if (!tab) { tab = x.siswa.ahli ? 'siswa' : x.kuln.ahli ? 'kuln' : x.ulama.ahli ? 'ulama' : (x.lantikan || x.tawaran || r.presiden) ? 'lantikan' : !r.layak.siswa ? 'siswa' : !r.layak.kuln ? 'kuln' : !r.layak.ulama ? 'ulama' : 'lantikan'; }
    var TAB = [['siswa', '🎓 UMNOSiswa'], ['kuln', '✈️ Kelab UMNO Luar Negara'], ['ulama', '🕌 Majlis Ulama'], ['lantikan', '📜 Lantikan Presiden']];
    var ok = function (k) { return k === 'lantikan' ? (!r.layak.lantikan || x.lantikan || x.tawaran) : (x[k].ahli || !r.layak[k]); };
    var h = '<section class="card vt-kad bd-kad"><h2 class="card__title">🏛️ <span>Badan UMNO</span>' + (x.tawaran ? ' <span class="badge badge--gold">Tawaran</span>' : '') + '</h2>' +
      '<p class="note">Badan di luar sayap rasmi: semua jawatan dilantik (bukan pemilihan). Kelayakan ikut profil anda.</p>' +
      TAB.map(function (t) { return '<div class="kv"><span>' + t[1] + '</span><b class="' + (ok(t[0]) ? 'vt-pos' : 'vt-neg') + '">' + (ok(t[0]) ? '✓' : '✗') + '</b></div>'; }).join('') +
      '<div class="bd-seg" role="tablist">' + TAB.map(function (t) { return '<button type="button" role="tab" class="bd-seg__b' + (t[0] === tab ? ' is-on' : '') + '" aria-selected="' + (t[0] === tab) + '" data-badan="tab:' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>';
    h += tab === 'lantikan' ? bahagianLantikan(r) : bahagianBadan(r, tab);
    return h + '<p class="note">⚠️ Syarat, cara lantikan dan angka kesan ialah penyeimbang simulasi. Semua NPC rekaan.</p></section>';
  }

  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-badan]') : null; if (!b || b.disabled) { return; }
    var v = b.getAttribute('data-badan').split(':'), r = null;
    if (v[0] === 'tab') { tab = v[1]; if (U().render) { U().render(); } return; }
    if (v[0] === 'sertai') { r = BD.sertai(v[1]); }
    else if (v[0] === 'a') { r = BD.aktiviti(v[1], v[2]); }
    else if (v[0] === 'terima') { r = BD.terima(v[1]); }
    else if (v[0] === 'tolak') { r = BD.tolak(); }
    else if (v[0] === 'letak') { r = BD.letak(); }
    else if (v[0] === 'npc') { r = BD.lantikNPC(v[1], v[2]); }
    else if (v[0] === 'kes') { r = BD.jawabKes(v[1]); }
    if (!r) { return; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.bd-seg{display:flex;flex-wrap:wrap;gap:4px;margin:8px 0}.bd-seg__b{border:2px solid var(--border,#111);border-radius:999px;padding:3px 10px;font-weight:800;font-size:.74rem;background:var(--bg-elev-1,#fff);color:inherit;cursor:pointer}' +
    '.bd-seg__b.is-on{background:#111;color:#fff}.bd-btn{display:block;text-align:left;white-space:normal;height:auto;padding:6px 8px}.bd-btn b{display:block;line-height:1.3}.bd-btn small{display:block;font-weight:400;font-size:.74rem;line-height:1.35;margin-top:2px}.bd-sebab{color:#c0392b}.bd-kes{background:rgba(192,57,43,.08)}.bd-kes small{margin-top:3px}' +
    '.bd-of{border:2px solid var(--border,#111);border-radius:10px;padding:6px 8px;margin:6px 0;background:rgba(242,183,5,.14)}.bd-of b{display:block}.bd-of small{display:block;font-size:.74rem}' +
    '.badge-badan{display:inline-flex;align-items:center;gap:4px;border:2px solid #111;border-radius:999px;padding:1px 8px;color:#111;font-weight:800;font-size:.72rem;vertical-align:middle}';
  W.document.head.appendChild(st);
  W.MyPolitikBadanUI = { kad: kad };
})(window);
/* js/rizab-ui.js */
;/* ==========================================================================
   Nusa Politik — js/rizab-ui.js   (v14.92)
   Kad "🏦 Dana Rizab Kerajaan" (tab Tindakan › 💼 Kerajaan, pemegang jawatan kerajaan sahaja).
   ========================================================================== */
(function (W) {
  'use strict';
  var RZ = W.MyPolitikRizab, S = W.MyPolitikSave;
  if (!RZ || !S) { return; }
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }

  function kad(p) {
    if (!p || p.tamat) { return ''; }
    var r = RZ.ringkasan(p); if (!r) { return ''; }
    var C = RZ.CONFIG, A = C.AUDIT, P9 = C.S409;
    var h = '<section class="card rz-kad"><h2 class="card__title">🏦 Dana Rizab Kerajaan</h2>' +
      '<p class="note"><b>Apakah ini?</b> <span>Dana rizab ialah simpanan kerajaan untuk kecemasan, bukan wang anda.</span> <span>Semua pilihan mengambil wang di bawah ialah rasuah.</span> <span>Anda boleh abaikan kad ini tanpa sebarang kesan.</span></p>' +   // v17.34 (baris 455)
      (r.jawatan ? '<div class="kv"><span>Jawatan</span><b data-i18n-skip>' + esc(r.jawatan) + '</b></div>' : '') +
      '<div class="kv"><span>Akses</span><b>' + esc(r.sumber) + ' · had ' + rm(r.had) + '</b></div>' +
      '<div class="kv"><span>Risiko SPRM</span><b class="neg">' + r.risiko + '%</b></div>' +
      '<div class="rz-bar"><i style="width:' + r.risiko + '%"></i></div>' +
      '<div class="kv"><span>Dana rizab diambil (bukti)</span><b>' + rm(r.bukti) + '</b></div>' +
      (r.yayasan ? '<div class="kv"><span>Dana "yayasan" (kempen PRU)</span><b>' + rm(r.yayasan) + ' · sokongan +' + r.bonusYayasan + '</b></div>' : '') +
      '<p class="note">Sekali setiap ' + r.jeda + ' bulan. Wang diambil menjadi bukti dalam kes SPRM (surat → audit → siasatan → dakwaan).</p>' +
      '<p class="rz-h">Pilih cara</p><div class="rz-pil">' + r.cara.map(function (c) {
        return '<button type="button" class="btn btn--ghost rz-btn" data-rizab="' + c.id + '"' + (c.boleh ? '' : ' disabled') + '><b>' + c.ikon + ' ' + esc(c.nama) + '</b><small>' +
          '+' + rm(c.nilai) + (c.id === 'yayasan' ? ' dana kempen PRU' : ' tunai') + ' · ' + c.ap + ' AP · Risiko SPRM +' + c.risiko + ' · Tadbir Urus ' + c.tadbir + (c.akar ? ' · Akar Umbi +' + c.akar : '') + '</small>' +
          (c.boleh ? '' : '<small class="rz-sebab">' + esc(c.sebab) + '</small>') + '</button>';
      }).join('') +
      (r.ansuran || []).map(function (a) { return '<button type="button" class="btn btn--ghost rz-btn" data-rizab="pulang:' + a.f + '"' + (a.sebab ? ' disabled' : '') + '><b>🔙 <span>Pulangkan ansuran</span> <span data-i18n-skip>' + a.f * 100 + '%</span></b><small>Bayar ' + rm(a.kos) + ' · Risiko SPRM −' + Math.abs(a.risiko) + '</small>' + (a.sebab ? '<small class="rz-sebab">' + esc(a.sebab) + '</small>' : '') + '</button>'; }).join('') +
      (r.bukti ? '<button type="button" class="btn btn--gold rz-btn" data-rizab="pulang"' + (r.pulang.boleh ? '' : ' disabled') + '><b>🔙 Pulangkan dana (sebelum didakwa)</b><small>Bayar ' + rm(r.pulang.kos) + ' · Risiko SPRM ' + C.PULANG.risiko + ' · bukti rizab dipadam</small>' +
        (r.pulang.sebab ? '<small class="rz-sebab">' + esc(r.pulang.sebab) + '</small>' : '') + '</button>' : '') + '</div>' +
      '<p class="rz-h">Pendedahan & hukuman</p>' +
      '<p class="note"><span>📰 Laporan Ketua Audit Negara (bulan ' + A.bulan + '): peluang terdedah ' + r.peluangAudit + '%.</span> <span>🕵️ Pemberi maklumat: ' + Math.round(C.MAKLUMAT.peluang * 100) + '% sebulan.</span></p>' +
      '<p class="note">⚖️ Pecah Amanah Jenayah oleh penjawat awam (Seksyen 409 Kanun Keseksaan): penjara ' + P9.min + '–' + P9.maks + ' tahun, denda, wang rizab dilucut hak, jawatan kerajaan dilucutkan, hilang kelayakan bertanding 5 tahun selepas bebas.</p>' +
      '<p class="note">⚠️ Had, risiko dan peluang ialah anggaran permainan. Sebatan tidak dimodelkan.</p>';
    return h + '</section>';
  }

  W.document.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-rizab]') : null; if (!b || b.disabled) { return; }
    var id = b.getAttribute('data-rizab'), cS = (RZ.CONFIG.CARA || {})[id]; if (cS && W.NusaPapan && !(await W.NusaPapan.sahkan({ sprm: cS.risiko, tajuk: cS.nama }))) { return; }   // v16.76
    var r = id.indexOf('pulang') === 0 ? RZ.pulang(Number(id.split(':')[1]) || 1) : RZ.ambil(id);
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.rz-kad{padding:10px 12px}.rz-h{font-weight:800;font-size:.85rem;margin:10px 0 4px}.rz-kad .neg{color:#c0392b}' +
    '.rz-bar{height:10px;border:2px solid var(--border,#111);border-radius:6px;background:#ddd;overflow:hidden;margin:4px 0}.rz-bar i{display:block;height:100%;background:#c0392b}' +
    '.rz-btn.btn--ghost:hover{color:var(--text)}.rz-pil{display:grid;gap:6px}.rz-btn{display:block;text-align:left;white-space:normal;height:auto;padding:6px 8px}.rz-btn small{display:block;font-weight:400;font-size:.74rem}.rz-sebab{color:#c0392b}';
  W.document.head.appendChild(st);
  W.MyPolitikRizabUI = { kad: kad };
})(window);
/* js/kerabat-ui.js */
;/* ==========================================================================
   Nusa Politik — js/kerabat-ui.js   (v14.93)
   Kad "👑 Kerabat Diraja" (tab Profil › Peribadi): gelaran keturunan, Hubungan Istana, kesan, Majlis Istana.
   ========================================================================== */
(function (W) {
  'use strict';
  var KR = W.MyPolitikKerabat, S = W.MyPolitikSave;
  if (!KR || !S) { return; }
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function namaPapar(p) { var G = W.MyPolitikGelaran, a = G && G.awalan ? G.awalan(p) : ''; return a + (p.nama || ''); }

  function kad(p) {
    if (!p || p.tamat) { return ''; }
    var r = KR.ringkasan(p); if (!r) { return ''; }
    var C = KR.CONFIG, M = C.MAJLIS, ket = r.jenis === 'keturunan';
    var h = '<section class="card kr-kad"><h2 class="card__title">👑 Kerabat Diraja</h2>' +
      '<div class="kv"><span>Nama</span><b data-i18n-skip>' + esc(namaPapar(p)) + '</b></div>' +
      '<div class="kv"><span>' + (ket ? 'Keturunan' : 'Perkahwinan') + '</span><b>' + (ket ? 'Kerabat Diraja (jauh)' : 'Berkahwin dengan kerabat diraja') + ' · <span data-i18n-skip>' + esc(r.negeri) + '</span></b></div>' +
      '<div class="kv"><span>Hubungan Istana</span><b>' + r.istana + ' / 100</b></div>' +
      '<div class="kr-bar"><i style="width:' + r.istana + '%"></i></div>' +
      (r.aktif ? '' : '<p class="note kr-neg">Hubungan Istana bawah ' + C.ISTANA.min + ': kelebihan tidak aktif.</p>') +
      '<p class="kr-h">Kesan</p><ul class="kr-sen">' +
      (ket ? '<li class="kr-pos">Mula: Reputasi +' + C.MULA.reputasi + ', harta warisan +RM ' + C.MULA.myr.toLocaleString('en') + '</li>' : '') +
      '<li class="kr-pos">Gelaran negeri asal lebih cepat: khidmat ' + r.bulan + ' bulan (biasa 48)</li>' +
      (ket ? '<li class="kr-pos">Calon MB / KM di negeri asal: skor +' + r.mb + ' (perkenan Istana)</li>' : '') +
      (ket ? '<li class="kr-neg">Akar Umbi −' + Math.abs(C.MULA.akar) + ' pada mula (dilihat elitis)</li>' : '') +
      '<li class="kr-neg">Skandal (didakwa SPRM, dipecat parti): Hubungan Istana ' + C.ISTANA.skandal + '. Bawah ' + C.ISTANA.min + ': kelebihan hilang.</li>' +
      '<li class="kr-neg">Sabitan mahkamah: Istana menarik balik gelaran kurniaan; gelaran keturunan kekal.</li></ul>' +
      '<button type="button" class="btn btn--ghost kr-btn" data-kerabat="majlis"' + (r.majlis.boleh ? '' : ' disabled') + '><b>🕌 Hadir majlis Istana</b><small>' + M.ap + ' AP · RM ' + M.myr.toLocaleString('en') + ' · Hubungan Istana +' + M.istana + ' · sekali setiap ' + M.jeda + ' bulan</small>' +
      (r.majlis.boleh ? '' : '<small class="kr-sebab">' + esc(r.majlis.sebab) + '</small>') + '</button>' +
      '<p class="note">⚠️ Kerabat dekat (anak Sultan) tidak dimodelkan. Angka ialah anggaran permainan.</p>';
    return h + '</section>';
  }

  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-kerabat]') : null; if (!b || b.disabled) { return; }
    var r = KR.majlis();
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  /* Kesan permulaan (sekali) selepas watak kerabat dicipta. */
  W.addEventListener('load', function () {
    try { var p = S.loadPlayer(), x = KR.getKB(p); if (x && !x.mula) { KR.selaras(); if (U().render) { U().render(); } } } catch (e) { /* abai */ }
  });
  var st = W.document.createElement('style');
  st.textContent = '.kr-kad{padding:10px 12px}.kr-h{font-weight:800;font-size:.85rem;margin:10px 0 4px}' +
    '.kr-bar{height:10px;border:2px solid var(--border,#111);border-radius:6px;background:#ddd;overflow:hidden;margin:4px 0}.kr-bar i{display:block;height:100%;background:#7a3fb0}' +
    '.kr-sen{margin:0;padding-left:18px;font-size:.82rem}.kr-sen li{margin:2px 0}.kr-pos::marker{content:"+ ";color:#1b8a4a}.kr-neg::marker{content:"− ";color:#c0392b}.kr-kad .kr-neg{color:inherit}' +
    '.kr-btn{display:block;width:100%;text-align:left;white-space:normal;height:auto;padding:6px 8px;margin-top:8px}.kr-btn small{display:block;font-weight:400;font-size:.74rem}.kr-sebab{color:#c0392b}';
  W.document.head.appendChild(st);
  W.MyPolitikKerabatUI = { kad: kad };
})(window);
/* js/sosial-ui.js */
;/* ==========================================================================
   Nusa Politik — js/sosial-ui.js   (v14.95)
   Kad "📱 Media Sosial" (tab Tindakan › Media): pengikut, tahap, hantaran, kontroversi, pengurus media sosial.
   ========================================================================== */
(function (W) {
  'use strict';
  var SO = W.MyPolitikSosial, S = W.MyPolitikSave;
  if (!SO || !S) { return; }
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function fmt(n) { return Math.round(Number(n) || 0).toLocaleString('en'); }

  function kad(p) {
    if (!p || p.tamat) { return ''; }
    var r = SO.ringkasan(p), C = SO.CONFIG, K = C.KONTRO, t = r.tahap, nx = r.seterusnya;
    var h = '<section class="card so-kad"><h2 class="card__title">📱 Media Sosial</h2>' +
      '<div class="kv"><span>Pengikut</span><b>' + fmt(r.pengikut) + (t ? ' · <span>tahap ' + esc(t.nama) + '</span>' : '') + '</b></div>' +
      '<div class="so-bar"><i style="width:' + Math.min(100, r.peratus) + '%"></i></div>' +
      (nx ? '<div class="kv"><span>Tahap seterusnya</span><b>' + esc(nx.nama) + ' (' + fmt(nx.min) + ')</b></div>' : '') +
      '<div class="kv"><span>Bonus semasa</span><b class="so-pos">' + (t ? 'Sokongan Belia +' + t.belia + ' · kempen PRU +' + t.kempen + (t.ip ? ' · IP +' + NusaIP(t.ip) + ' sebulan' : '') : 'tiada (perlu 10,000 pengikut)') + '</b></div>' +
      '<div class="kv"><span>Pendapatan sebulan</span><b class="so-pos">' + (r.pendapatan ? 'RM ' + fmt(r.pendapatan) : 'tiada (perlu 10,000 pengikut)') + '</b></div><p class="note">Pendapatan dibayar jika anda menghantar kandungan pada bulan itu.</p>' +
      '<p class="note">Pengikut susut 2% sebulan jika tiada hantaran. Hantaran bulan ini: ' + r.kali + ' / ' + r.maks + '.</p>';
    if (r.kontroversi) {
      h += '<div class="banner banner--gold"><strong>⚠️ Kontroversi media sosial</strong><span>Hantaran anda dikritik hebat. Pilih tindakan sebelum akhir bulan.</span><div class="so-pil">' +
        '<button type="button" class="btn btn--ghost so-btn" data-sosial="k:maaf"><b>🙏 Padam & mohon maaf</b><small>Reputasi ' + K.maaf.reputasi + ' · pengikut −' + Math.round(-K.maaf.pengikut * 100) + '%</small></button>' +
        '<button type="button" class="btn btn--ghost so-btn" data-sosial="k:tahan"><b>💪 Pertahankan</b><small>Pengikut +' + Math.round(K.tahan.pengikut * 100) + '% · ' + Math.round(K.tahan.polis * 100) + '% laporan polis (Integriti ' + K.tahan.integriti + ', Stres +' + K.tahan.stres + ')</small></button></div></div>';
    }
    h += '<p class="so-h">Hantar kandungan (1 AP setiap satu)</p><div class="so-pil">' + r.hantar.map(function (x) {
      return '<button type="button" class="btn btn--ghost so-btn" data-sosial="h:' + x.id + '"' + (x.boleh ? '' : ' disabled') + '><b>' + x.ikon + ' ' + esc(x.nama) + '</b><small>Pengikut +' + Math.round(x.naik * 100) + '%' +
        (x.akar ? ' · Akar Umbi +' + x.akar : '') + (x.belia ? ' · Sokongan Belia +' + x.belia : '') + (x.ip ? ' · IP +' + x.ip : '') + (x.persepsi ? ' · Persepsi Negatif +' + x.persepsi : '') +
        (x.tular ? ' · peluang tular ' + Math.round(x.tular * 100) + '%' : '') + (x.kontro ? ' · peluang kontroversi ' + Math.round(x.kontro * 100) + '%' : '') + (!x.tular && !x.kontro ? ' · selamat' : '') + '</small>' +
        (x.boleh ? '' : '<small class="so-sebab">' + esc(x.sebab) + '</small>') + '</button>';
    }).join('') +
      '<button type="button" class="btn btn--gold so-btn" data-sosial="p:' + (r.pengurus ? '0' : '1') + '"><b>👥 ' + (r.pengurus ? 'Berhentikan pengurus media sosial' : 'Upah pengurus media sosial') + '</b><small>RM ' + fmt(C.PENGURUS.myr) + ' sebulan · 1 hantaran "Kerja kawasan" automatik setiap bulan</small></button></div>' +
      '<p class="note">⚠️ Semua angka ialah penyeimbang simulasi.</p>';
    return h + '</section>';
  }

  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-sosial]') : null; if (!b || b.disabled) { return; }
    var v = b.getAttribute('data-sosial').split(':'), r = v[0] === 'h' ? SO.hantar(v[1]) : v[0] === 'k' ? SO.jawabKontroversi(v[1]) : SO.pengurus(v[1] === '1');
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.so-kad{padding:10px 12px}.so-h{font-weight:800;font-size:.85rem;margin:10px 0 4px}.so-pos{color:#1b8a4a}' +
    '.so-bar{height:10px;border:2px solid var(--border,#111);border-radius:6px;background:#ddd;overflow:hidden;margin:4px 0}.so-bar i{display:block;height:100%;background:#1d6fd1}' +
    '.so-pil{display:grid;gap:6px}.so-btn{display:block;text-align:left;white-space:normal;height:auto;padding:6px 8px}.so-btn b{display:block;line-height:1.3}.so-btn small{display:block;line-height:1.35;margin-top:2px;font-weight:400;font-size:.74rem}.so-sebab{color:#c0392b}';
  W.document.head.appendChild(st);
  W.MyPolitikSosialUI = { kad: kad };
})(window);
/* js/friends-bn.js */
;/* ==========================================================================
   Nusa Politik — js/friends-bn.js   (v13.15)
   Friends of BN sebagai NPC (mockup "Friends of BN", dipersetujui): KIMMA, Makkal Sakti, IPF dan MIUP.
   Parti rakan BN yang belum menjadi komponen penuh (berita Jan-Apr 2026). Tidak boleh dimainkan; tiada nama pemimpin sebenar.
     - Kuota PRU: 3 kerusi Parlimen (5 jika diterima sebagai komponen). Diambil daripada kerusi tradisi BN yang kalah; tidak pernah kerusi pemain.
     - Kempen: "Jemput Friends of BN berkempen" (calon BN, kerusi dengan pengundi India >= 10%): 1 AP, sokongan +2%, sekali setiap kempen.
     - Keputusan PRU: kerusi yang dimenangi Friends of BN dikira dalam kerusi BN (paparan).
     - Majlis Tertinggi BN (bulan 1 setiap tahun): Presiden parti komponen BN mengundi Sokong / Tolak / Berkecuali.
       Peluang diterima 25% asas, +20% jika pemain menyokong, −15% jika menolak. Sokong: hubungan gabungan +3 dan sokongan pengundi India +1%
       pada PRU seterusnya; Tolak: hubungan gabungan −3. Pemain bukan Presiden: berita sahaja.
     - MIC: kuota kerusi tidak berubah; jika Friends of BN diterima, hubungan MIC dalam BN −5 sekali.
   ANDAIAN: semua angka ialah angka permainan.
   State: p.fbn = { komponen, tahunMT, menunggu, bonusIndia, sejarah:[] }.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikFBN = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function MICD() { return modul('MyPolitikMICData', 'mic-data.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function hash(t) { var h = 7; t = String(t || ''); for (var i = 0; i < t.length; i++) { h = (h * 31 + t.charCodeAt(i)) >>> 0; } return h; }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var PARTI = [
    { kod: 'KIMMA', nama: 'KIMMA', penuh: 'Kongres India Muslim Malaysia' },
    { kod: 'MS', nama: 'Makkal Sakti', penuh: 'Parti Makkal Sakti Malaysia' },
    { kod: 'IPF', nama: 'IPF', penuh: 'Barisan Kemajuan India SeMalaysia' },
    { kod: 'MIUP', nama: 'MIUP', penuh: 'Parti Bersatu India Malaysia' }
  ];
  var CONFIG = {
    BN: ['UMNO', 'MCA', 'MIC', 'PPP', 'PBRS'], KUOTA: 3, KUOTA_KOMPONEN: 5,
    JEMPUT: { ap: 1, sokongan: 2, india: 10 },
    MT: { bulan: 1, asas: 0.25, sokong: 0.2, tolak: -0.15, hubungan: 3, bonusIndia: 1, micHubungan: -5 }
  };

  function dasar() { return { komponen: false, tahunMT: 0, menunggu: 0, bonusIndia: 0, sejarah: [] }; }
  function getFBN(p) {
    var b = dasar(), x = p && p.fbn && typeof p.fbn === 'object' ? p.fbn : {};
    for (var k in b) { if (x[k] === undefined) { x[k] = b[k]; } }
    if (!Array.isArray(x.sejarah)) { x.sejarah = []; }
    return x;
  }
  function rekod(f, p, teks) { f.sejarah = f.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, teks: teks }]).slice(-10); }
  /** Pemain parti komponen BN (bukan GPS). */
  function adalahBN(p) { var GS = root.MyPolitikGabunganSendiri; return !!p && CONFIG.BN.indexOf((GS && GS.kodP && p.tg ? GS.kodP(p) : p.parti) || 'UMNO') >= 0; }   // v16.47
  function kuota(p) { return getFBN(p).komponen ? CONFIG.KUOTA_KOMPONEN : CONFIG.KUOTA; }
  /** Parti yang diberi kerusi (urutan tetap). */
  function penerima(p) { var n = kuota(p), urut = ['KIMMA', 'Makkal Sakti', 'IPF', 'MIUP', 'KIMMA']; return urut.slice(0, n); }
  function ringkasKuota(p) {
    var s = penerima(p), u = s.filter(function (x, i) { return s.indexOf(x) === i; });
    return { kuota: s.length, parti: u, komponen: getFBN(p).komponen };
  }
  /** Peratus pengundi India kerusi Parlimen pemain (data MIC; Semenanjung sahaja). null = tiada data. */
  function peratusIndia(p) {
    var D = MICD(), k = p && p.kod && p.kod.parlimen, kp = k ? 'P.' + String(parseInt(k, 10)).padStart(3, '0') : null, pl = D && kp ? D.parlimen[kp] : null;
    return pl && typeof pl.i === 'number' ? pl.i : null;
  }
  /** Kerusi dimenangi Friends of BN dalam PRU terakhir (paparan; benih tetap). Dikira dalam kerusi BN. */
  function kerusiMenang(p) {
    var k = p && p.kerusiNasional; if (!adalahBN(p) || !k || typeof k.parti !== 'number') { return 0; }
    var bn = (Number(k.parti) || 0) + (Number(k.rakan) || 0), peluang = clamp(bn / 222 * 0.9, 0.05, 0.8), h = hash(String(p.id || p.nama) + '|fbn|' + k.tahun), n = 0;
    for (var i = 0; i < kuota(p); i++) { if (((h >>> (i * 5)) % 100) / 100 < peluang) { n += 1; } }
    return Math.min(n, Number(k.rakan) || 0);
  }

  /* ---------- Kempen ---------- */
  function statusJemput(p) {
    var R = PRU(), a = R && R.getPRU ? R.getPRU(p).aktif : null, ind = peratusIndia(p);
    if (!adalahBN(p)) { return { tunjuk: false }; }
    if (!a || a.fasa !== 'kempen') { return { tunjuk: false }; }
    if (ind == null || ind < CONFIG.JEMPUT.india) { return { tunjuk: false }; }
    if (a.fbnJemput) { return { tunjuk: true, boleh: false, sebab: 'Sudah dijemput dalam kempen ini.', india: ind }; }
    if ((Number(p.ap) || 0) < CONFIG.JEMPUT.ap) { return { tunjuk: true, boleh: false, sebab: 'AP tidak mencukupi.', india: ind }; }
    return { tunjuk: true, boleh: true, sebab: '', india: ind };
  }
  function jemput() {
    var p = S().loadPlayer(), st = statusJemput(p);
    if (!st.tunjuk || !st.boleh) { return { ok: false, ralat: st.sebab || 'Tidak tersedia.' }; }
    var pru = PRU().getPRU(p), a = pru.aktif, J = CONFIG.JEMPUT;
    a.voterSupport = clamp(Math.round((Number(a.voterSupport) + J.sokongan) * 10) / 10, 0, 100); a.fbnJemput = true;
    a.log = [{ hari: a.hari, teks: 'Friends of BN berkempen bersama anda: sokongan +' + J.sokongan + '%.' }].concat(a.log || []).slice(0, 20);
    var r = S().applyEffects({ ap: -J.ap }, { kiraTindakan: false, patch: { pru: pru }, log: { tindakan: 'fbn_jemput', nama: 'Jemput Friends of BN berkempen', peringkat: 'ahli' } });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    return { ok: true, mesej: 'Friends of BN turun berkempen di kawasan anda. Sokongan +' + J.sokongan + '%.' };
  }

  /* ---------- Majlis Tertinggi BN ---------- */
  function presiden(p) { var R = PRU(); return !!(R && R.adalahPresiden && R.adalahPresiden(p)); }
  function selesai(p, f, pilihan, o) {
    var M = CONFIG.MT, peluang = clamp(M.asas + (pilihan === 'sokong' ? M.sokong : pilihan === 'tolak' ? M.tolak : 0), 0, 1), terima = rng(o)() < peluang, ev = [], R = PRU(), pru = R && R.getPRU ? R.getPRU(p) : null, ubahPRU = false;
    f.tahunMT = parseInt(p.tahun, 10); f.menunggu = 0;
    if (pru && pilihan === 'sokong') { pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) + M.hubungan, 0, 100); f.bonusIndia = M.bonusIndia; ubahPRU = true; }
    if (pru && pilihan === 'tolak') { pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) - M.hubungan, 0, 100); ubahPRU = true; }
    if (terima) {
      f.komponen = true; rekod(f, p, 'Diterima sebagai komponen BN');
      ev.push({ jenis: 'fbn_terima', mesej: 'Majlis Tertinggi BN menerima KIMMA, Makkal Sakti, IPF dan MIUP sebagai parti komponen penuh. Kuota mereka naik kepada ' + CONFIG.KUOTA_KOMPONEN + ' kerusi Parlimen.' });
      if (pru && p.parti === 'MIC') { pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) + M.micHubungan, 0, 100); ubahPRU = true; ev.push({ jenis: 'fbn_mic', mesej: 'MIC kini bersaing dengan komponen baharu dalam Majlis Tertinggi BN. Hubungan gabungan ' + M.micHubungan + '.' }); }
    } else {
      rekod(f, p, 'Permohonan ditangguh');
      ev.push({ jenis: 'fbn_tolak', mesej: 'Majlis Tertinggi BN menangguhkan permohonan Friends of BN menjadi komponen penuh. Mereka kekal sebagai rakan BN.' });
    }
    var patch = { fbn: f }; if (ubahPRU) { patch.pru = pru; }
    S().applyEffects({}, { kiraTindakan: false, patch: patch, log: { tindakan: 'fbn_mt', nama: ev[0].mesej, peringkat: 'ahli' } });
    return { terima: terima, peristiwa: ev };
  }
  /** Undi pemain (Presiden). pilihan: 'sokong' | 'tolak' | 'berkecuali'. */
  function undi(pilihan, o) {
    var p = S().loadPlayer(), f = getFBN(p);
    if (!f.menunggu) { return { ok: false, ralat: 'Tiada usul Friends of BN.' }; }
    if (['sokong', 'tolak', 'berkecuali'].indexOf(pilihan) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var r = selesai(p, f, pilihan, o);
    return { ok: true, terima: r.terima, mesej: r.peristiwa.map(function (e) { return e.mesej; }).join(' ') };
  }
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = [];
    if (!p || p.tamat || !adalahBN(p)) { return { peristiwa: ev }; }
    var f = getFBN(p), t = parseInt(p.tahun, 10), b = parseInt(p.bulan, 10), simpan = false;
    // usul tidak dijawab sebelum bulan berikut: dikira berkecuali
    if (f.menunggu && (f.menunggu !== t || b !== CONFIG.MT.bulan)) { ev = ev.concat(selesai(p, f, 'berkecuali', o).peristiwa); p = S().loadPlayer(); f = getFBN(p); }
    if (!f.komponen && b === CONFIG.MT.bulan && f.tahunMT !== t && !f.menunggu) {
      if (presiden(p)) {
        f.menunggu = t; simpan = true;
        ev.push({ jenis: 'fbn_usul', mesej: 'Majlis Tertinggi BN: Friends of BN memohon menjadi komponen penuh. Tentukan pendirian parti anda di tab Tindakan bulan ini.' });
      } else { ev = ev.concat(selesai(p, f, 'berkecuali', o).peristiwa); p = S().loadPlayer(); f = getFBN(p); }
    }
    if (simpan) { S().applyEffects({}, { kiraTindakan: false, patch: { fbn: f } }); }
    return { peristiwa: ev };
  }
  /** Dipanggil oleh pru.js semasa kempen bermula: bonus sokongan India sekali selepas pemain menyokong usul (a diubah terus; pru.js menyimpan). */
  function bonusKempen(p, a) {
    var f = getFBN(p), ind = peratusIndia(p);
    if (!f.bonusIndia || !a) { return 0; }
    var n = ind != null && ind >= CONFIG.JEMPUT.india ? f.bonusIndia : 0;
    if (n) { a.voterSupport = clamp(Number(a.voterSupport) + n, 0, 100); }
    f.bonusIndia = 0; p.fbn = f;
    return n;
  }
  return { CONFIG: CONFIG, bonusKempen: bonusKempen, PARTI: PARTI, setRng: function (f) { rngLalai = f || Math.random; }, getFBN: getFBN, adalahBN: adalahBN, kuota: kuota, ringkasKuota: ringkasKuota,
    peratusIndia: peratusIndia, kerusiMenang: kerusiMenang, statusJemput: statusJemput, jemput: jemput, undi: undi, prosesBulan: prosesBulan };
});
/* js/friends-bn-ui.js */
;/* ==========================================================================
   Nusa Politik — js/friends-bn-ui.js   (v13.15)
   Paparan Friends of BN (logik dalam js/friends-bn.js): usul Majlis Tertinggi BN (tab Tindakan),
   butang "Jemput Friends of BN berkempen" (kad kempen) dan nota kuota kerusi (tab Pemilihan).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikFBN, S = W.MyPolitikSave;
  if (!M || !S) { return; }
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  /** Kad usul Majlis Tertinggi BN (hanya semasa menunggu undi Presiden). */
  function kad(p) {
    try {
      var f = M.getFBN(p); if (!f.menunggu || !M.adalahBN(p)) { return ''; }
      var C = M.CONFIG.MT;
      return '<section class="card fbn-kad"><h2 class="card__title" style="margin:0 0 4px">🤝 Friends of BN memohon menjadi komponen penuh</h2>' +
        '<p class="note">KIMMA, Makkal Sakti, IPF dan MIUP mahu diterima tanpa syarat. Pendirian parti anda dalam Majlis Tertinggi BN? Jika tidak dijawab bulan ini, parti anda dikira berkecuali.</p>' +
        '<button type="button" class="opsi-fbn" data-fbn="sokong"><b>👍 Sokong</b><small>Hubungan gabungan +' + C.hubungan + ' · sokongan pengundi India +' + C.bonusIndia + '% pada PRU seterusnya</small></button>' +
        '<button type="button" class="opsi-fbn" data-fbn="tolak"><b>✋ Tolak</b><small>Hubungan gabungan −' + C.hubungan + '</small></button>' +
        '<button type="button" class="opsi-fbn" data-fbn="berkecuali"><b>⚖️ Berkecuali</b><small>Tiada kesan</small></button>' +
        '<p class="note">Peluang diterima: ' + Math.round(C.asas * 100) + '% asas, +' + Math.round(C.sokong * 100) + '% jika anda menyokong, −' + Math.round(-C.tolak * 100) + '% jika menolak.</p></section>';
    } catch (e) { return ''; }
  }
  /** Butang kempen (dalam kad kempen PRU). */
  function butangKempen(p) {
    try {
      var st = M.statusJemput(p); if (!st.tunjuk) { return ''; }
      var J = M.CONFIG.JEMPUT;
      return '<button type="button" class="choice" data-fbn="jemput"' + (st.boleh ? '' : ' disabled') + '><span class="choice__title">🤝 Jemput Friends of BN berkempen</span>' +
        '<span class="choice__fx">' + J.ap + ' AP · sokongan +' + J.sokongan + '% · pengundi India ' + Math.round(st.india) + '%</span>' + (st.boleh ? '' : '<span class="choice__desc" style="color:var(--danger)">' + esc(st.sebab) + '</span>') + '</button>';
    } catch (e) { return ''; }
  }
  /** Nota kuota kerusi PRU (tab Pemilihan). */
  function notaKuota(p) {
    try {
      if (!M.adalahBN(p)) { return ''; }
      var k = M.ringkasKuota(p);
      return '<p class="note fbn-nota">🤝 Friends of BN: ' + k.kuota + ' kerusi Parlimen (' + esc(k.parti.join(', ')) + ')' + (k.komponen ? ' · kini komponen BN' : '') + '. Tidak melibatkan kerusi anda.</p>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-fbn]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-fbn'), r = a === 'jemput' ? M.jemput() : M.undi(a);
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.opsi-fbn{display:block;width:100%;text-align:left;border:2px solid var(--border);border-radius:8px;padding:10px 12px;margin:8px 0;background:var(--bg-elev-2,#fff);font:inherit;color:inherit;cursor:pointer}' +
    '.opsi-fbn b{display:block}.opsi-fbn small{color:var(--text-muted);font-size:.8rem}.opsi-fbn:hover{border-color:var(--gold)}.fbn-nota{margin:6px 0 0}';
  W.document.head.appendChild(st);
  W.MyPolitikFBNUI = { kad: kad, butangKempen: butangKempen, notaKuota: notaKuota };
})(window);
/* js/sabah-bn.js */
;/* ==========================================================================
   Nusa Politik — js/sabah-bn.js   (v13.16)
   MCA & MIC di Sabah (mockup "MCA & MIC Sabah", dipersetujui). Kedudukan kedua-dua parti lemah selepas 2018:
     - MCA Sabah kalah 4 kerusi DUN pada PRN 2020 (Kapayan, Likas, Karamunting, Elopura) dan 2 kerusi pada PRN 2025 (Tanjong Kapor, Karamunting).
     - MIC Sabah: 25 cawangan, tidak bertanding (pengundi India kecil).
   Meter Pemulihan Sabah (andaian): mula 20, susut 1 sebulan ke arah 20.
     Khidmat Masyarakat Bandar: 1 AP, RM 1,000, +5 (sekali sebulan).
     Jentera untuk calon BN Sabah (musim PRN: 6 bulan sebelum PRN Sabah atau semasa PRN): 2 AP, +6, hubungan gabungan +2 (sekali sebulan).
     Selepas PRN: kalah kerusi −10, menang kerusi +15.
   MCA Sabah (andaian): kuota DUN 2 / 3 / 4 dan Parlimen 0 / 0 / 1 ikut Pemulihan (<50 / 50-69 / >=70), dipilih daripada 6 DUN sasaran
     (DUN pemain didahulukan). Kekuatan kerusi: ofset −12, berkurang 1 bagi setiap 10 Pemulihan melebihi 20. Lawan: Warisan, DAP, GRS.
   MIC Sabah: tiada kuota kerusi. Senator (andaian): selepas PRN Sabah, Ketua Bahagian ke atas di Sabah dengan Pemulihan >= 60,
     peluang 30%; penggal 36 bulan, IP +10 dan RM 2,000 sebulan.
   State: p.sbn = { pemulihan, khidmat, jentera, semakPRN, senator:{mula,sehingga}|null, sejarah:[] }.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSabahBN = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function HY() { return modul('MyPolitikHayat', 'hayat.js'); }
  function DATA(p) { return p && p.parti === 'MIC' ? modul('MyPolitikMICData', 'mic-data.js') : modul('MyPolitikMCAData', 'mca-data.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }
  var BULAN = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
  function tb(i) { return BULAN[(i - 1) % 12] + ' ' + Math.floor((i - 1) / 12); }

  var CONFIG = {
    MULA: 20, SUSUT: 1,
    KHIDMAT: { ap: 1, myr: 1000, naik: 5 },
    JENTERA: { ap: 2, naik: 6, hubungan: 2, bulanSebelum: 6 },
    PRN: { kalah: -10, menang: 15 },
    KUOTA: [{ min: 70, dun: 4, pl: 1 }, { min: 50, dun: 3, pl: 0 }, { min: 0, dun: 2, pl: 0 }],
    OFSET: { asas: -12, setiap: 10 },
    SENATOR: { pemulihan: 60, peluang: 0.3, bulan: 36, ip: 10, myr: 2000, pangkat: 7 }
  };

  /** Pemain MCA atau MIC yang berpangkalan di Sabah. */
  function adalah(p) { return !!p && (p.parti === 'MCA' || p.parti === 'MIC') && /sabah/i.test(String(p.negeri || '')); }
  function dasar() { return { pemulihan: CONFIG.MULA, khidmat: 0, jentera: 0, semakPRN: 0, senator: null, sejarah: [] }; }
  function getSBN(p) {
    var b = dasar(), x = p && p.sbn && typeof p.sbn === 'object' ? p.sbn : {};
    for (var k in b) { if (x[k] === undefined) { x[k] = b[k]; } }
    if (!Array.isArray(x.sejarah)) { x.sejarah = []; }
    return x;
  }
  function rekod(s, p, teks) { s.sejarah = s.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, teks: teks }]).slice(-10); }
  function simpan(s, kesan, log, patch) { var pt = patch || {}; pt.sbn = s; return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: pt, log: log }); }

  /* ---------- Kuota & kekuatan kerusi (MCA Sabah) ---------- */
  function tahapKuota(p) { var n = getSBN(p).pemulihan; for (var i = 0; i < CONFIG.KUOTA.length; i++) { if (n >= CONFIG.KUOTA[i].min) { return CONFIG.KUOTA[i]; } } return CONFIG.KUOTA[CONFIG.KUOTA.length - 1]; }
  function kodDUN(p, d) { var k = p && p.kod; if (!k || !k.dun || !(parseInt(k.dun, 10) > 0)) { return null; } return '12_N.' + String(parseInt(k.dun, 10)).padStart(2, '0'); }
  /** Senarai DUN kuota MCA Sabah (DUN pemain didahulukan jika sasaran). */
  function senaraiKuota(p) {
    var d = DATA(p), sas = (d && d.sasaranSabah) || [], kd = kodDUN(p), t = tahapKuota(p);
    if (p.parti !== 'MCA') { return []; }
    var urut = sas.indexOf(kd) >= 0 ? [kd].concat(sas.filter(function (x) { return x !== kd; })) : sas.slice();
    return urut.slice(0, t.dun);
  }
  function kuota(p) {
    var t = tahapKuota(p), kd = kodDUN(p), d = DATA(p);
    if (p.parti !== 'MCA') { return { pl: false, dun: false, bilDUN: 0, bilPL: 0, senarai: [] }; }
    var sen = senaraiKuota(p);
    return { pl: t.pl > 0, dun: !!kd && sen.indexOf(kd) >= 0, bilDUN: t.dun, bilPL: t.pl,
      senarai: sen.map(function (k) { return (d && d.dun[k] && d.dun[k].n) || k; }) };
  }
  function sebabKuota(p, jenis) {
    if (p.parti === 'MIC') { return 'MIC Sabah tidak diberi kerusi oleh BN (pengundi India kecil).'; }
    var t = tahapKuota(p);
    return jenis === 'PARLIMEN' ? 'BN tidak memberi MCA Sabah kerusi Parlimen sehingga Pemulihan Sabah mencapai 70.' : 'DUN anda bukan antara ' + t.dun + ' kerusi kuota MCA Sabah.';
  }
  function ofset(p) { var n = getSBN(p).pemulihan, C = CONFIG.OFSET; return Math.min(0, C.asas + Math.max(0, Math.floor((n - CONFIG.MULA) / C.setiap))); }
  function lawan() { return ['Warisan', 'DAP', 'GRS']; }

  /* ---------- Tindakan ---------- */
  function musimPRN(p) {
    var R = PRU(); if (!R || !R.getPRU) { return false; }
    var pru = R.getPRU(p), a = pru.aktif;
    if (a) { return pru.jenisPBB !== 'PRU'; }
    if (pru.jenisPBB === 'PRU') { return false; }
    var baki = (Number(pru.tahunPRU) || 0) * 12 + (Number(pru.bulanPRU) || 0) - idx(p);
    return baki >= 0 && baki <= CONFIG.JENTERA.bulanSebelum;
  }
  function statusKhidmat(p) {
    var s = getSBN(p), C = CONFIG.KHIDMAT, kos = S().kosSebenar ? S().kosSebenar(p, C.myr) : C.myr;
    if (s.khidmat === idx(p)) { return { boleh: false, sebab: 'Sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < C.ap) { return { boleh: false, sebab: 'AP tidak mencukupi.' }; }
    if ((Number(p.myr) || 0) < kos) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function statusJentera(p) {
    var s = getSBN(p);
    if (!musimPRN(p)) { return { boleh: false, sebab: 'Hanya pada musim PRN Sabah (6 bulan sebelum PRN).' }; }
    if (s.jentera === idx(p)) { return { boleh: false, sebab: 'Sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < CONFIG.JENTERA.ap) { return { boleh: false, sebab: 'AP tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function khidmat() {
    var p = S().loadPlayer(); if (!adalah(p)) { return { ok: false, ralat: 'Bukan pemain MCA/MIC Sabah.' }; }
    var st = statusKhidmat(p); if (!st.boleh) { return { ok: false, ralat: st.sebab }; }
    var s = getSBN(p), C = CONFIG.KHIDMAT; s.khidmat = idx(p); s.pemulihan = clamp(s.pemulihan + C.naik, 0, 100);
    var r = simpan(s, { ap: -C.ap, myr: -C.myr }, { tindakan: 'sbn_khidmat', nama: 'Khidmat Masyarakat Bandar (Sabah)', peringkat: 'ahli' });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    return { ok: true, mesej: 'Khidmat Masyarakat Bandar selesai. Pemulihan Sabah +' + C.naik + '.' };
  }
  function jentera() {
    var p = S().loadPlayer(); if (!adalah(p)) { return { ok: false, ralat: 'Bukan pemain MCA/MIC Sabah.' }; }
    var st = statusJentera(p); if (!st.boleh) { return { ok: false, ralat: st.sebab }; }
    var s = getSBN(p), C = CONFIG.JENTERA, R = PRU(), pru = R.getPRU(p);
    s.jentera = idx(p); s.pemulihan = clamp(s.pemulihan + C.naik, 0, 100);
    pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) + C.hubungan, 0, 100);
    var r = simpan(s, { ap: -C.ap }, { tindakan: 'sbn_jentera', nama: 'Jentera untuk calon BN Sabah', peringkat: 'ahli' }, { pru: pru });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    return { ok: true, mesej: 'Jentera anda membantu calon BN Sabah. Pemulihan Sabah +' + C.naik + ', hubungan gabungan +' + C.hubungan + '.' };
  }

  /* ---------- Bulanan ---------- */
  function pangkat(p) { var H = HY(), t = H && H.jawatanTertinggiSemasa ? H.jawatanTertinggiSemasa(p) : null; return t ? (t.pangkat || 0) : 0; }
  function senatorAktif(p) { var s = getSBN(p); return !!(s.senator && idx(p) < s.senator.sehingga); }
  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !adalah(pI)) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S() && S().loadPlayer(), ev = [];
    if (!p || p.tamat || !adalah(p)) { return { peristiwa: ev }; }
    var s = getSBN(p), kes = {}, kini = idx(p), R = PRU(), pru = R && R.getPRU ? R.getPRU(p) : null, C = CONFIG;
    if (s.pemulihan > C.MULA) { s.pemulihan = Math.max(C.MULA, s.pemulihan - C.SUSUT); }
    // keputusan PRN Sabah baharu (riwayat pilihan raya)
    var rw = pru && Array.isArray(pru.riwayat) ? pru.riwayat : [], akhir = rw.length ? rw[rw.length - 1] : null, ia = akhir ? akhir.tahun * 12 + akhir.bulan : 0;
    if (akhir && akhir.jenis === 'PRN' && ia > (Number(s.semakPRN) || 0)) {
      s.semakPRN = ia;
      var sj = (pru.sejarah || []).filter(function (x) { return x && (x.tahun * 12 + (x.bulan || 0)) >= ia - 1 && (x.hasil === 'menang' || x.hasil === 'kalah'); });
      if (sj.length) {
        var menang = sj.some(function (x) { return x.hasil === 'menang'; }), d = menang ? C.PRN.menang : C.PRN.kalah;
        s.pemulihan = clamp(s.pemulihan + d, 0, 100); rekod(s, p, 'PRN Sabah: ' + (menang ? 'menang' : 'kalah'));
        ev.push({ jenis: 'sbn_prn', mesej: 'PRN Sabah: ' + (menang ? 'anda menang. Pemulihan Sabah +' + d + '.' : 'anda kalah. Pemulihan Sabah ' + d + '.') });
      }
      if (p.parti === 'MIC' && !senatorAktif(p) && pangkat(p) >= C.SENATOR.pangkat && s.pemulihan >= C.SENATOR.pemulihan) {
        if (rng(o)() < C.SENATOR.peluang) {
          s.senator = { mula: kini, sehingga: kini + C.SENATOR.bulan }; rekod(s, p, 'Dilantik Senator');
          ev.push({ jenis: 'sbn_senator', mesej: 'Anda dilantik sebagai Senator (Dewan Negara) mewakili MIC Sabah sehingga ' + tb(s.senator.sehingga) + '. IP +' + C.SENATOR.ip + ' dan RM ' + C.SENATOR.myr.toLocaleString('en') + ' sebulan.' });
        } else { ev.push({ jenis: 'sbn_senator_tiada', mesej: 'Kerajaan tidak melantik wakil MIC Sabah sebagai Senator kali ini.' }); }
      }
    }
    if (s.senator) {
      if (kini < s.senator.sehingga) { kes.ip = C.SENATOR.ip; kes.myr = C.SENATOR.myr; }
      else if (kini === s.senator.sehingga) { ev.push({ jenis: 'sbn_senator_tamat', mesej: 'Penggal anda sebagai Senator tamat.' }); s.senator = null; }
    }
    S().applyEffects(kes, { kiraTindakan: false, tanpaKesukaran: true, pindahan: true, patch: { sbn: s }, log: ev.length ? { tindakan: 'sbn', nama: ev[0].mesej, peringkat: 'ahli' } : undefined });
    return { peristiwa: ev };
  }
  function ringkasan(p) {
    var s = getSBN(p);
    return { pemulihan: s.pemulihan, kuota: kuota(p), ofset: ofset(p), khidmat: statusKhidmat(p), jentera: statusJentera(p), musimPRN: musimPRN(p),
      senator: senatorAktif(p) ? s.senator : null };
  }
  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, adalah: adalah, getSBN: getSBN, kuota: kuota, sebabKuota: sebabKuota, ofset: ofset, lawan: lawan,
    tahapKuota: tahapKuota, musimPRN: musimPRN, statusKhidmat: statusKhidmat, statusJentera: statusJentera, khidmat: khidmat, jentera: jentera,
    senatorAktif: senatorAktif, prosesBulan: prosesBulan, ringkasan: ringkasan, tb: tb };
});
/* js/sabah-bn-ui.js */
;/* ==========================================================================
   Nusa Politik — js/sabah-bn-ui.js   (v13.16)
   Kad "MCA Sabah / MIC Sabah: Membina Semula" di tab Profil (logik dalam js/sabah-bn.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikSabahBN, S = W.MyPolitikSave;
  if (!M || !S) { return; }
  var esc = W.NusaAsas.esc;
  function rm(n) { return 'RM ' + Number(n || 0).toLocaleString('en'); }
  function U() { return W.NusaUI || {}; }
  var kv = W.NusaAsas.kv;
  function butang(aksi, label, s0) { return '<div style="margin-top:6px"><button type="button" class="btn btn--sm btn--ghost" data-sbn="' + aksi + '"' + (s0.boleh ? '' : ' disabled') + '>' + label + '</button>' + (s0.boleh ? '' : ' <small class="note">' + esc(s0.sebab) + '</small>') + '</div>'; }
  function kad(p) {
    try {
      if (!M.adalah(p)) { return ''; }
      var r = M.ringkasan(p), C = M.CONFIG, mca = p.parti === 'MCA', w = Math.round(r.pemulihan);
      var h = '<section class="card sbn-kad"><h2 class="card__title" style="margin:0 0 4px">' + (mca ? '🏙️ MCA Sabah: Membina Semula' : '🤝 MIC Sabah: Membina Semula') + '</h2>';
      h += '<p class="note">' + (mca ? 'MCA kalah semua kerusi yang ditandingi di Sabah pada PRN 2020 dan 2025. Bina semula sokongan sebelum PRN Sabah.' : 'MIC Sabah ada 25 cawangan dan tidak bertanding kerana pengundi India kecil. Bantu calon BN dan bina semula pengaruh.') + '</p>';
      h += '<div class="loy__row"><div class="loy__label"><span>Pemulihan Sabah</span><b>' + w + ' / 100</b></div><div class="progress progress--sm" role="progressbar" aria-label="Pemulihan Sabah" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + w + '"><div class="progress__bar" style="width:' + w + '%"></div></div></div>';
      h += butang('khidmat', '🏙️ Khidmat Masyarakat Bandar (' + C.KHIDMAT.ap + ' AP, ' + rm(C.KHIDMAT.myr) + ', +' + C.KHIDMAT.naik + ')', r.khidmat) +
        butang('jentera', '🤝 Jentera untuk calon BN Sabah (' + C.JENTERA.ap + ' AP, +' + C.JENTERA.naik + ', hubungan gabungan +' + C.JENTERA.hubungan + ')', r.jentera);
      if (mca) {
        var q = r.kuota;
        h += '<h3 class="sbn-h">Kuota BN untuk MCA Sabah</h3>' + kv('Kerusi DUN', q.bilDUN + ' (' + esc(q.senarai.join(', ')) + ')') + kv('Kerusi Parlimen', String(q.bilPL)) +
          kv('DUN anda', q.dun ? '✅ Dalam kuota' : '⛔ Di luar kuota') + kv('Kekuatan kerusi', String(r.ofset));
        h += '<p class="note">Pemulihan 50 ke atas: 3 kerusi DUN; 70 ke atas: 4 kerusi DUN dan 1 kerusi Parlimen. Kerusi sasaran ialah kubu DAP, Warisan dan GRS.</p>';
      } else {
        h += r.senator ? kv('Senator', '✅ Sehingga ' + esc(M.tb(r.senator.sehingga))) : '<p class="note">Selepas PRN Sabah, Ketua Bahagian ke atas dengan Pemulihan ' + C.SENATOR.pemulihan + ' ke atas berpeluang ' + Math.round(C.SENATOR.peluang * 100) + '% dilantik Senator (' + C.SENATOR.bulan + ' bulan, IP +' + NusaIP(C.SENATOR.ip) + ' dan ' + rm(C.SENATOR.myr) + ' sebulan).</p>';
      }
      return h + '<p class="note" style="margin-top:8px">Pemulihan susut 1 sebulan ke arah ' + C.MULA + '. Kalah PRN ' + C.PRN.kalah + ', menang kerusi +' + C.PRN.menang + '. Angka ialah andaian permainan.</p></section>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-sbn]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-sbn'), r = a === 'khidmat' ? M.khidmat() : a === 'jentera' ? M.jentera() : null;
    if (!r) { return; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.sbn-h{font-size:.92rem;margin:12px 0 4px}';
  W.document.head.appendChild(st);
  W.MyPolitikSabahBNUI = { kad: kad };
})(window);
/* js/npc.js */
;/* ==========================================================================
   Nusa Politik — js/npc.js   (v13.20)
   Lantikan selepas menang Ketua (Cawangan / Bahagian) atau Presiden: Kekalkan atau Ubah pegawai dilantik
   (Setiausaha, Bendahari, Ketua Penerangan) dalam Struktur Organisasi (mockup "Satu Senarai Nama NPC", dipersetujui).
     Kekalkan: sokongan AJK +2. Ubah: pilih daripada 3 penyokong (AJK dalam Struktur); sokongan AJK −2, kesetiaan Ketua Cawangan +1.
     Dibuka hingga akhir bulan keputusan; yang belum dipilih dikekalkan secara automatik.
   ANDAIAN: kesan ialah angka permainan.
   State: p.npc = { nama:{ kunci: nama }, lantikan:{ peringkat, tahun, bulan, keputusan:{ indeks: 'kekal'|'ubah' } }|null }.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikNPC = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function OG() { return modul('MyPolitikOrganisasi', 'organisasi.js'); }
  var CONFIG = { KEKAL: { ajk: 2 }, UBAH: { ajk: -2, ketuaCawangan: 1 }, PILIHAN: 3 };

  function getNPC(p) { var x = p && p.npc && typeof p.npc === 'object' ? JSON.parse(JSON.stringify(p.npc)) : {}; x.nama = x.nama || {}; return x; }
  /** Lantikan aktif (bulan keputusan sahaja) atau null. */
  function lantikanAktif(p) {
    var l = getNPC(p).lantikan; if (!l) { return null; }
    if (parseInt(l.tahun, 10) !== parseInt(p.tahun, 10) || parseInt(l.bulan, 10) !== parseInt(p.bulan, 10)) { return null; }
    return l;
  }
  /** Senarai pegawai dilantik bagi lantikan aktif: [{ i, jawatan, nama, kunci, keputusan, pilihan:[nama] }]. */
  function senarai(p) {
    var l = getNPC(p).lantikan, O = OG(); if (!l || !O || !O.blok) { return []; }
    var b = O.blok(p, l.peringkat, null), peg = b.tambahan.filter(function (x) { return x.dilantik; });
    var semasa = peg.map(function (x) { return x.nama; }), kolam = b.ajk.filter(function (x) { return !x.pemain && semasa.indexOf(x.nama) < 0; }).map(function (x) { return x.nama; });
    return peg.map(function (x, i) {
      var mula = (i * CONFIG.PILIHAN) % Math.max(1, kolam.length), pil = [];
      for (var k = 0; k < kolam.length && pil.length < CONFIG.PILIHAN; k++) { var n = kolam[(mula + k) % kolam.length]; if (pil.indexOf(n) < 0) { pil.push(n); } }
      return { i: i, jawatan: x.jawatan.replace(/ \(dilantik\)$/, ''), nama: x.nama, kunci: x.kunci, keputusan: (l.keputusan || {})[i] || null, pilihan: pil };
    });
  }
  function simpan(npc, kes, log) { return S().applyEffects(kes || {}, { kiraTindakan: false, patch: { npc: npc }, log: log }); }
  function kekal(i) {
    var p = S().loadPlayer(), l = lantikanAktif(p); if (!l) { return { ok: false, ralat: 'Tiada lantikan dibuka.' }; }
    var x = senarai(p).filter(function (y) { return y.i === i; })[0]; if (!x || x.keputusan) { return { ok: false, ralat: 'Sudah diputuskan.' }; }
    var npc = getNPC(p); npc.lantikan.keputusan = npc.lantikan.keputusan || {}; npc.lantikan.keputusan[i] = 'kekal';
    var r = simpan(npc, { kesetiaan: { ajk: CONFIG.KEKAL.ajk } }, { tindakan: 'lantikan_kekal', nama: 'Kekalkan ' + x.jawatan + ': ' + x.nama, peringkat: 'ahli' });
    return { ok: !!(r && r.ok), mesej: x.nama + ' dikekalkan sebagai ' + x.jawatan + '. Sokongan AJK +' + CONFIG.KEKAL.ajk + '.' };
  }
  function ubah(i, nama) {
    var p = S().loadPlayer(), l = lantikanAktif(p); if (!l) { return { ok: false, ralat: 'Tiada lantikan dibuka.' }; }
    var x = senarai(p).filter(function (y) { return y.i === i; })[0]; if (!x || x.keputusan) { return { ok: false, ralat: 'Sudah diputuskan.' }; }
    if (x.pilihan.indexOf(nama) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var npc = getNPC(p); npc.lantikan.keputusan = npc.lantikan.keputusan || {}; npc.lantikan.keputusan[i] = 'ubah'; npc.nama[x.kunci] = nama;
    var r = simpan(npc, { kesetiaan: { ajk: CONFIG.UBAH.ajk, ketuaCawangan: CONFIG.UBAH.ketuaCawangan } }, { tindakan: 'lantikan_ubah', nama: 'Lantik ' + nama + ' sebagai ' + x.jawatan, peringkat: 'ahli' }); var PY = modul('MyPolitikPenyokong', 'penyokong.js'); if (r && r.ok && PY) { PY.rekod([{ nama: nama, jaw: x.jawatan, src: 'npc', b: x.kunci }]); }   // v17.53
    return { ok: !!(r && r.ok), mesej: nama + ' dilantik sebagai ' + x.jawatan + '. Sokongan AJK ' + CONFIG.UBAH.ajk + ', kesetiaan Ketua Cawangan +' + CONFIG.UBAH.ketuaCawangan + '.' };
  }
  /** Kekalkan semua yang belum diputuskan dan tutup lantikan. */
  function kekalSemua(p0, auto) {
    var p = p0 || S().loadPlayer(), npc = getNPC(p); if (!npc.lantikan) { return { ok: false, ralat: 'Tiada lantikan dibuka.' }; }
    var baki = senarai(p).filter(function (x) { return !x.keputusan; }), naik = baki.length * CONFIG.KEKAL.ajk;
    npc.lantikan = null;
    var r = simpan(npc, naik ? { kesetiaan: { ajk: naik } } : {}, { tindakan: 'lantikan_tutup', nama: (auto ? 'Lantikan dikekalkan secara automatik' : 'Lantikan selesai') + (baki.length ? ' (' + baki.length + ' dikekalkan)' : ''), peringkat: 'ahli' });
    return { ok: !!(r && r.ok), mesej: baki.length ? baki.length + ' pegawai dikekalkan. Sokongan AJK +' + naik + '.' : 'Lantikan selesai.' };
  }
  function prosesBulan() {
    var p = S() && S().loadPlayer(), ev = [];
    if (!p || p.tamat || !p.npc || !p.npc.lantikan) { return { peristiwa: ev }; }
    if (!lantikanAktif(p)) {
      var ada = senarai(p).filter(function (x) { return !x.keputusan; }).length;
      kekalSemua(p, true);
      if (ada) { ev.push({ jenis: 'lantikan_auto', mesej: 'Pegawai dilantik yang belum diputuskan dikekalkan secara automatik (' + ada + ').' }); }
    }
    return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, getNPC: getNPC, lantikanAktif: lantikanAktif, senarai: senarai, kekal: kekal, ubah: ubah, kekalSemua: kekalSemua, prosesBulan: prosesBulan };
});
/* js/npc-ui.js */
;/* ==========================================================================
   Nusa Politik — js/npc-ui.js   (v13.20)
   Kad "Lantikan: Kekalkan atau Ubah" di tab Tindakan (logik dalam js/npc.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikNPC, S = W.MyPolitikSave;
  if (!M || !S) { return; }
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function ik(p, n) { var P = W.MyPolitikPenyokong; return P ? P.sifat(p, n).ikon : '🔄'; }   // v17.53 (baris 469)
  function kad(p) {
    try {
      var l = M.lantikanAktif(p), s = l ? M.senarai(p) : [];
      if (!l || !s.length) { return ''; }
      var C = M.CONFIG, h = '<section class="card npc-kad"><h2 class="card__title" style="margin:0 0 4px">📋 Lantikan: Kekalkan atau Ubah</h2>' +
        '<p class="note">Anda menang sebagai Ketua. Kekalkan pegawai sedia ada atau lantik penyokong anda. Yang belum dipilih dikekalkan pada akhir bulan.</p><p class="note">🟢 <span>Penyokong anda</span> · 🟡 <span>Atas pagar</span> · 🔴 <span>Penyokong lawan</span></p>';
      s.forEach(function (x) {
        h += '<div class="npc-baris"><div class="npc-teks"><b>' + esc(x.jawatan) + '</b><small class="note">' + ik(p, x.nama) + ' ' + esc(x.nama) + (x.keputusan ? ' · ' + (x.keputusan === 'kekal' ? '✅ dikekalkan' : '🔄 baharu') : '') + '</small></div>';
        if (!x.keputusan) {
          h += '<div class="npc-btn"><button type="button" class="btn btn--sm btn--ghost" data-npc="kekal" data-i="' + x.i + '">Kekalkan</button>' +
            x.pilihan.map(function (n) { return '<button type="button" class="btn btn--sm btn--ghost" data-npc="ubah" data-i="' + x.i + '" data-nama="' + esc(n) + '">' + ik(p, n) + ' ' + esc(n) + '</button>'; }).join('') + '</div>';
        }
        h += '</div>';
      });
      return h + '<button type="button" class="btn btn--sm btn--primary" style="margin-top:8px" data-npc="semua">Kekalkan semua yang belum dipilih</button>' +
        '<p class="note" style="margin-top:6px">Kekalkan: sokongan AJK +' + C.KEKAL.ajk + '. Ubah: sokongan AJK ' + C.UBAH.ajk + ', kesetiaan Ketua Cawangan +' + C.UBAH.ketuaCawangan + '.</p></section>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-npc]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-npc'), i = parseInt(b.getAttribute('data-i'), 10), r = a === 'kekal' ? M.kekal(i) : a === 'ubah' ? M.ubah(i, b.getAttribute('data-nama')) : a === 'semua' ? M.kekalSemua() : null;
    if (!r) { return; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.npc-baris{padding:8px 0;border-top:1px solid var(--border,rgba(127,127,127,.2))}.npc-teks{display:flex;flex-direction:column}.npc-btn{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}';
  W.document.head.appendChild(st);
  W.MyPolitikNPCUI = { kad: kad };
})(window);
/* js/kerusi-semasa.js */
;/* ==========================================================================
   Nusa Politik — js/kerusi-semasa.js   (v13.26)
   Perubahan kerusi semasa penggal dan sejarah PRU untuk carta hemisikal (mockup Fasa 2, dipersetujui).
     - geser(): satu kerusi berpindah antara blok (PARTI, RAKAN, LAIN, PH, PN) dalam p.kerusiNasional (Parlimen) atau .dun.
       Pecahan PH / PN disimpan sebagai pelarasan (ubah) di atas pecahan asal paparan.js.
     - PRK pemain (prk.js) dan PRK selepas letak jawatan (letak.js) memanggil geser() apabila kerusi bertukar tangan.
     - prosesBulan(): PRK di kawasan lain (NPC), peluang 15% sebulan (v13.47: dibuka sebulan melalui js/prk-luar.js; o.serta = cara lama serta-merta); tiada PRK dalam 12 bulan terakhir penggal
       atau semasa PRU. Penyandang kekal 70%; jika bertukar, pemenang ikut Reputasi pemain (proksi sentimen nasional).
       PRK NPC tidak boleh menukar kerajaan (kerusi kekal jika pertukaran merentas ambang majoriti).
     - Sejarah: setiap keputusan PRU baharu diarkibkan (pecahan penuh) dalam p.kerusiSejarah (5 terakhir).
   Lompat parti tidak dimodelkan (Akta Anti Lompat Parti: kerusi dikosongkan, jadi muncul sebagai PRK).
   ANDAIAN: semua peluang ialah angka permainan, bukan ramalan.
   State: p.kerusiNasional.ubah {PH,PN}, .dun.ubah {PH,PN}, .perubahan [{ tahun, bulan, dun, dari, ke, kerusi, sebab }];
          p.kerusiSejarah [{ tahun, bulan, jumlah, ambang, PARTI, RAKAN, LAIN, PH, PN, kerajaan, dun }].
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKerusiSemasa = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PAP() { return modul('NusaPaparan', 'paparan.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function LTK() { return modul('MyPolitikLetak', 'letak.js'); }
  function PLR() { return modul('MyPolitikPRKLuar', 'prk-luar.js'); }
  function SW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }

  var CONFIG = { PELUANG: 0.15, DUN: 0.3, KEKAL: 0.7, MAKS_LOG: 40, MAKS_SEJARAH: 5, JUMLAH: 222, MAJORITI: 112,
    LAWAN: { PAS: 'PN', Bersatu: 'PN', DAP: 'PH', PKR: 'PH', Amanah: 'PH' },
    LAWAN_PAS: { UMNO: 'PN', MCA: 'PN', MIC: 'PN', DAP: 'PH', PKR: 'PH', Amanah: 'PH' },   // v13.31: pemain PAS: slot 'PN' dalaman = BN
    LAWAN_PKR: { UMNO: 'PH', MCA: 'PH', MIC: 'PH', PAS: 'PN', Bersatu: 'PN', Gerakan: 'PN' } };   // v13.34: pemain PKR: slot 'PH' dalaman = BN   // v13.31: pemain PAS: slot 'PN' dalaman = BN
  var rngLalai = Math.random;
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  /** Kiraan blok semasa (dengan pelarasan) bagi Parlimen atau DUN: { jumlah, ambang, PARTI, RAKAN, LAIN, PH, PN } atau null. */
  function blok(p, dun) {
    var A = PAP(), g = A && A.kerusiGabungan ? A.kerusiGabungan(p) : null; if (!g) { return null; }
    if (dun) { var d = g.dun; return d ? { jumlah: d.jumlah, ambang: d.ambang, PARTI: d.BN, RAKAN: 0, LAIN: d.LAIN, PH: d.PH, PN: d.PN } : null; }
    return { jumlah: g.jumlah, ambang: g.ambang, PARTI: g.BN - (g.rakan || 0), RAKAN: g.rakan || 0, LAIN: g.LAIN, PH: g.PH, PN: g.PN };
  }
  /** Pindah satu kerusi dari blok `dari` ke blok `ke`. Pulang { ok, k } (k = kerusiNasional baharu, belum disimpan). */
  function geserObjek(p, o) {
    var k0 = p && p.kerusiNasional; if (!k0 || typeof k0.parti !== 'number') { return { ok: false, ralat: 'Tiada data kerusi.' }; }
    var b = blok(p, o.dun); if (!b || o.dari === o.ke || !(b[o.dari] > 0) || !(o.ke in b)) { return { ok: false, ralat: 'Pindahan kerusi tidak sah.' }; }
    var k = salin(k0), t = o.dun ? k.dun : k; if (!t) { return { ok: false, ralat: 'Tiada data DUN.' }; }
    t.ubah = t.ubah || { PH: 0, PN: 0 };
    function laras(kod, n) {
      if (kod === 'PARTI') { if (o.dun) { t.kerajaan += n; } else { t.parti += n; } }
      else if (kod === 'RAKAN') { t.rakan += n; }
      else if (kod === 'LAIN') { t.bebas += n; }
      else { t.pembangkang += n; t.ubah[kod] = (Number(t.ubah[kod]) || 0) + n; }
    }
    laras(o.dari, -1); laras(o.ke, 1);
    k.perubahan = (Array.isArray(k0.perubahan) ? k0.perubahan : []).concat([{ tahun: p.tahun, bulan: p.bulan, dun: !!o.dun, dari: o.dari, ke: o.ke, kerusi: o.kerusi || '', sebab: o.sebab || 'prk' }]).slice(-CONFIG.MAKS_LOG);
    return { ok: true, k: k };
  }
  /** Pindah dan simpan. */
  function geser(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var r = geserObjek(p, o); if (!r.ok) { return r; }
    var h = Sv.applyEffects({}, { kiraTindakan: false, patch: { kerusiNasional: r.k } });
    return h && h.ok ? { ok: true } : { ok: false, ralat: (h && h.ralat) || 'Gagal.' };
  }
  /** Blok lawan daripada nama parti lawan PRK (PAS / Bersatu = PN; DAP / PKR / Amanah = PH). */
  function kodP(p) { var G = root.MyPolitikGabunganSendiri || null; if (!G && typeof require === 'function') { try { G = require('./gabungan-sendiri.js'); } catch (e) { G = null; } } return G && G.kodP ? G.kodP(p) : p && p.parti; }   // v16.47: parti yang bertukar gabungan
  function kodG(p) { var G = root.MyPolitikGabunganSendiri || null; if (!G && typeof require === 'function') { try { G = require('./gabungan-sendiri.js'); } catch (e) { G = null; } } return G ? G.wakilKod(p) : p && p.parti; }   // v16.13: parti sendiri dalam gabungan
  function blokLawan(nama, r, p) { var M = p && (kodG(p) === 'PAS' || kodP(p) === 'BERSATU') ? CONFIG.LAWAN_PAS : p && (kodG(p) === 'PKR' || kodP(p) === 'DAP' || kodP(p) === 'AMANAH') ? CONFIG.LAWAN_PKR : CONFIG.LAWAN; return M[nama] || ((r || rngLalai)() < 0.5 ? 'PH' : 'PN'); }
  /** Dipanggil oleh prk.js selepas keputusan PRK pemain. */
  function selepasPRKPemain(a, menang) {
    if (!a) { return null; }
    var dun = a.jenis === 'DUN', o = { dun: dun, kerusi: a.nama, sebab: 'prk_pemain' };
    var pS = S() && S().loadPlayer ? S().loadPlayer() : null;
    if (a.pertahan && !menang) { o.dari = 'PARTI'; o.ke = blokLawan(a.lawan, null, pS); }
    else if (!a.pertahan && menang) { o.dari = blokLawan(a.lawan, null, pS); o.ke = 'PARTI'; }
    else { return null; }
    /* v16.55 (baris 195): blok lawan yang tiada kerusi (cth PN dalam DUN) : ambil daripada blok lawan terbesar supaya kerusi tetap bertukar */
    if (o.ke === 'PARTI') { var bL = pS ? blok(pS, dun) : null; if (bL && !(bL[o.dari] > 0)) { o.dari = ['PH', 'PN', 'LAIN'].sort(function (x, y) { return bL[y] - bL[x]; })[0]; } }
    return geser(o);
  }
  /** Dipanggil oleh letak.js apabila calon parti kalah PRK selepas pemain meletak jawatan. */
  function selepasPRKLetak(x, menang, r) {
    if (!x || menang) { return null; }
    return geser({ dun: x.jenis === 'DUN', dari: 'PARTI', ke: (r || rngLalai)() < 0.5 ? 'PH' : 'PN', kerusi: x.nama, sebab: 'prk_letak' });
  }

  /* ---------- Sejarah PRU ---------- */
  function arkibkan(p) {
    var k = p && p.kerusiNasional; if (!k || typeof k.parti !== 'number') { return null; }
    var sj = Array.isArray(p.kerusiSejarah) ? p.kerusiSejarah : [];
    if (sj.some(function (x) { return x.tahun === k.tahun && x.bulan === k.bulan; })) { return null; }
    var b = blok(p, false); if (!b) { return null; }
    var e = { tahun: k.tahun, bulan: k.bulan, jumlah: b.jumlah, ambang: b.ambang, PARTI: b.PARTI, RAKAN: b.RAKAN, LAIN: b.LAIN, PH: b.PH, PN: b.PN, kerajaan: (b.PARTI + b.RAKAN) >= b.ambang };
    var d = blok(p, true); if (d) { e.dun = { jumlah: d.jumlah, ambang: d.ambang, PARTI: d.PARTI, LAIN: d.LAIN, PH: d.PH, PN: d.PN, negeri: k.dun && k.dun.negeri }; }
    return sj.concat([e]).slice(-CONFIG.MAKS_SEJARAH);
  }
  /** Senarai PRU lepas (lama ke baharu): arkib penuh, ditambah PRU lama daripada pru.sejarahNasional (tanpa pecahan pembangkang). */
  function sejarah(p) {
    var arkib = Array.isArray(p && p.kerusiSejarah) ? p.kerusiSejarah.slice() : [];
    var Pr = PRU(), pr = Pr && Pr.getPRU ? Pr.getPRU(p) : null, lama = pr && Array.isArray(pr.sejarahNasional) ? pr.sejarahNasional : [];
    lama.forEach(function (n) {
      if (!n || typeof n.parti !== 'number' || (n.pt && n.pt !== p.parti) || arkib.some(function (x) { return x.tahun === n.tahun && x.bulan === n.bulan; })) { return; }
      var rk = Number(n.rakan) || 0, lawan = Math.max(0, CONFIG.JUMLAH - n.parti - rk);
      arkib.push({ tahun: n.tahun, bulan: n.bulan, jumlah: CONFIG.JUMLAH, ambang: CONFIG.MAJORITI, PARTI: n.parti, RAKAN: rk, LAWAN: lawan, kerajaan: (n.parti + rk) >= CONFIG.MAJORITI, ringkas: true });
    });
    return arkib.sort(function (a, b) { return (a.tahun * 12 + a.bulan) - (b.tahun * 12 + b.bulan); }).slice(-CONFIG.MAKS_SEJARAH);
  }

  /* ---------- PRK NPC ---------- */
  function bolehPRK(p, dun) {
    var Pr = PRU(), pr = Pr && Pr.getPRU ? Pr.getPRU(p) : null; if (pr && pr.aktif) { return false; }
    var L = LTK(); return !(L && L.adaPRK) || L.adaPRK(p, dun ? 'ADUN' : 'MP');
  }
  function pilihBerat(b, r) {
    var kod = ['PARTI', 'RAKAN', 'LAIN', 'PH', 'PN'].filter(function (x) { return b[x] > 0; }), jum = kod.reduce(function (a, x) { return a + b[x]; }, 0), t = r() * jum;
    for (var i = 0; i < kod.length; i++) { t -= b[kod[i]]; if (t < 0) { return kod[i]; } }
    return kod[kod.length - 1];
  }
  function namaKerusi(dun, r) { var n = dun ? 1 + Math.floor(r() * 45) : 1 + Math.floor(r() * 222); return (dun ? 'N.' : 'P.') + (n < 10 ? '00' : n < 100 ? '0' : '') + n; }
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; o = o || {};
    if (!p || p.tamat || !p.kerusiNasional || typeof p.kerusiNasional.parti !== 'number') { return { peristiwa: ev }; }
    var r = o.rng || rngLalai, ark = arkibkan(p);
    if (ark) { Sv.applyEffects({}, { kiraTindakan: false, patch: { kerusiSejarah: ark } }); p = Sv.loadPlayer(); }
    var PL = PLR();                                                          // v13.47: PRK luar kawasan sebulan, pemain boleh membantu (js/prk-luar.js)
    if (PL && !o.serta) {
      var hs = PL.prosesBulan(o); ev = ev.concat(hs.peristiwa || []);
      if (hs.selesai || hs.aktif) { return { peristiwa: ev }; }
      p = Sv.loadPlayer();
    }
    if (r() >= CONFIG.PELUANG) { return { peristiwa: ev }; }
    var dun = !!(p.kerusiNasional.dun && !SW(p.parti) && r() < CONFIG.DUN);
    if (!bolehPRK(p, dun)) { return { peristiwa: ev }; }
    var b = blok(p, dun); if (!b) { return { peristiwa: ev }; }
    if (PL && !o.serta) { ev.push(PL.buka(p, b, dun, pilihBerat(b, r), r)); return { peristiwa: ev }; }
    var dari = pilihBerat(b, r), kerusi = namaKerusi(dun, r), ke = dari;
    if (r() >= CONFIG.KEKAL) {
      var pK = clamp(0.5 + ((Number(p.reputasi) || 50) - 50) / 100, 0.25, 0.75);
      ke = r() < pK ? (dun || r() < 0.6 || !b.RAKAN ? 'PARTI' : 'RAKAN') : (r() < 0.5 ? 'PH' : 'PN');
      if (ke === dari) { ke = dari === 'PH' ? 'PN' : dari === 'PN' ? 'PH' : 'PH'; }
      var kj0 = (b.PARTI + b.RAKAN) >= b.ambang, d1 = (ke === 'PARTI' || ke === 'RAKAN' ? 1 : 0) - (dari === 'PARTI' || dari === 'RAKAN' ? 1 : 0);
      if (((b.PARTI + b.RAKAN + d1) >= b.ambang) !== kj0) { ke = dari; }      // PRK NPC tidak menukar kerajaan
    }
    var dw = dun ? 'DUN' : 'Parlimen';
    if (ke === dari) { ev.push({ jenis: 'prk_npc', mesej: 'PRK ' + dw + ' ' + kerusi + ' (kekosongan kerusi): ' + label(p, dari) + ' mengekalkan kerusi.' }); return { peristiwa: ev }; }
    var g = geser({ dun: dun, dari: dari, ke: ke, kerusi: kerusi, sebab: 'prk_npc' });
    if (g.ok) { ev.push({ jenis: 'prk_npc', mesej: 'PRK ' + dw + ' ' + kerusi + ' (kekosongan kerusi): ' + label(p, ke) + ' merampas kerusi daripada ' + label(p, dari) + '.' }); }
    return { peristiwa: ev };
  }
  /** Label blok untuk mesej. */
  function label(p, kod) {
    if (kod === 'PARTI') { return (p && p.parti) || 'BN'; }
    if (kod === 'RAKAN') { return 'Rakan gabungan'; }
    if (kod === 'LAIN') { return 'Calon bebas'; }
    if (kod === 'PN' && p && (kodG(p) === 'PAS' || kodP(p) === 'BERSATU')) { return 'BN'; }
    if (kod === 'PH' && p && (kodG(p) === 'PKR' || kodP(p) === 'DAP' || kodP(p) === 'AMANAH')) { return 'BN'; }
    return kod;
  }
  /** Perubahan terkini (dalam `bulan` bulan): senarai log. */
  function terkini(p, bulan) {
    var k = p && p.kerusiNasional, l = k && Array.isArray(k.perubahan) ? k.perubahan : [], kini = idx(p);
    return l.filter(function (x) { return kini - ((x.tahun || 0) * 12 + (x.bulan || 1)) <= (bulan == null ? 3 : bulan); });
  }
  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, blok: blok, geser: geser, geserObjek: geserObjek, blokLawan: blokLawan,
    selepasPRKPemain: selepasPRKPemain, selepasPRKLetak: selepasPRKLetak, arkibkan: arkibkan, sejarah: sejarah, prosesBulan: prosesBulan, label: label, terkini: terkini };
});
/* js/prk-luar.js */
;/* ==========================================================================
   Nusa Politik — js/prk-luar.js   (v13.47)
   PRK di kawasan lain (maklum balas borang baris 28, mockup dipersetujui). Menggantikan PRK NPC serta-merta
   dalam js/kerusi-semasa.js: PRK kini dibuka selama sebulan dan semua pemain boleh membantu kempen calon
   parti sendiri atau rakan gabungan. Keputusan diumumkan pada peralihan bulan berikutnya.
     - Peluang PRK: CONFIG.PELUANG kerusi-semasa (15% sebulan, ± 2 setahun); tiada PRK semasa PRU.
     - Undi asas: mempertahankan 52%, merampas 45%; + (Reputasi - 50) x 0.15 + sentimen nasional x 0.3 ± 5.
     - Bantuan (sekali setiap PRK): jentera 1 AP + RM 2,000 (+2%), ceramah 2 AP + RM 3,000 (+3%, Stress +5),
       ziarah 2 AP (+2%, Stress +3), digital 1 AP + RM 1,500 (+1.5%), dana RM 5,000 = +1% (maks 4 kali).
       Pengganda jawatan: Ketua Bahagian x1.25, jawatan Pusat x1.5. Sumbangan = jumlah undi tambahan anda.
     - Keputusan: undi = asas + bantuan ± 3; menang jika >= 50%. PRK tidak boleh menukar kerajaan.
       Menang (jika menyumbang): Reputasi +1 + sumbangan / 4 (maks +4), IP +60, Sokongan AJK +2;
       calon rakan gabungan menang: Hubungan Gabungan +3. Kalah (jika menyumbang): Reputasi -1.
   ANDAIAN: semua angka ialah angka permainan. Kerusi DUN hanya bernombor (tiada senarai nama DUN).
   State: p.prkLuar = { aktif: {...} | null, sejarah: [5 terakhir] }.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPRKLuar = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KS() { return modul('MyPolitikKerusiSemasa', 'kerusi-semasa.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function PRK() { return modul('MyPolitikPRK', 'prk.js'); }
  function D() { return modul('MyPolitikData', 'data.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function r1(n) { return Math.round(n * 10) / 10; }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  var rngLalai = Math.random;

  var CONFIG = {
    ASAS: { pertahan: 52, rampas: 45, rawak: 5, akhir: 3, min: 35, maks: 65 },
    TINDAKAN: {
      jentera: { id: 'jentera', ikon: '🚌', nama: 'Hantar jentera', ap: 1, myr: 2000, undi: 2, stress: 0 },
      ceramah: { id: 'ceramah', ikon: '🎤', nama: 'Ceramah sokongan', ap: 2, myr: 3000, undi: 3, stress: 5 },
      ziarah:  { id: 'ziarah', ikon: '🏠', nama: 'Ziarah rumah ke rumah', ap: 2, myr: 0, undi: 2, stress: 3 },
      digital: { id: 'digital', ikon: '📱', nama: 'Kempen digital', ap: 1, myr: 1500, undi: 1.5, stress: 0 }
    },
    DANA: { langkah: 5000, maks: 4, undi: 1 },
    PENGGANDA: { bahagian: 1.25, pusat: 1.5 },
    MENANG: { repAsas: 1, repBahagi: 4, repMaks: 4, ip: 60, ajk: 2, hubungan: 3 },
    KALAH: { reputasi: -1 },
    MAKS_SEJARAH: 5
  };

  function dasar() { return { aktif: null, sejarah: [] }; }
  function getPL(p) {
    var x = p && p.prkLuar && typeof p.prkLuar === 'object' ? p.prkLuar : dasar();
    if (!Array.isArray(x.sejarah)) { x.sejarah = []; }
    return x;
  }
  /** Pengganda kesan bantuan ikut jawatan tertinggi pemain. */
  function pengganda(p) {
    var l = Array.isArray(p && p.jawatanList) ? p.jawatanList : [];
    if (l.some(function (j) { return j && j.peringkat === 'pusat'; })) { return CONFIG.PENGGANDA.pusat; }
    if (l.some(function (j) { return j && j.kod === 'ketua_bahagian'; })) { return CONFIG.PENGGANDA.bahagian; }
    return 1;
  }
  /** Nama kerusi PRK: Parlimen bernama (222 kerusi, kecuali kerusi pemain dan negeri yang tidak ditandingi parti); DUN bernombor. */
  function namaKerusi(p, dun, r, dari) {
    if (dun) { var n = 1 + Math.floor(r() * 45), ng = p.kerusiNasional && p.kerusiNasional.dun && p.kerusiNasional.dun.negeri; return { nama: 'N.' + (n < 10 ? '0' : '') + n, negeri: ng || p.negeri || '' }; }
    var U = root.MyPolitikPKRData, b = U && U.parlimen ? U.parlimen : null, sendiri = String(p.bahagian || '').toLowerCase();
    var Pt = modul('MyPolitikPRU', 'pru.js'), Dn = D(); function negK(k) { return Dn && Dn.negeriDariKod ? Dn.negeriDariKod(k.replace(/^P\./, '')) : ''; }
    var kod = b ? Object.keys(b).filter(function (k) { return String(b[k].n || '').toLowerCase() !== sendiri && (!Pt || Pt.bolehTanding(p.parti, k === 'P.166' ? 'Labuan' : negK(k))); }) : [];   // v17.21: 222 kerusi, ditapis ikut negeri yang ditandingi parti
    var Wk = modul('MyPolitikWakil', 'wakil.js'), mb = null; try { mb = Wk && dari ? Wk.milikBlok(p, dari) : null; } catch (e) { mb = null; }   // v16.09: kerusi yang memang dipegang blok itu dalam senarai Ahli Parlimen
    if (mb) { var km = kod.filter(function (k) { return mb.indexOf(k) >= 0; }); if (km.length) { kod = km; } }
    if (!kod.length) { var m = 1 + Math.floor(r() * 222); return { nama: 'P.' + (m < 10 ? '00' : m < 100 ? '0' : '') + m, negeri: '' }; }
    var k = kod[Math.floor(r() * kod.length)], Dd = D();
    return { nama: k + ' ' + b[k].n, negeri: Dd && Dd.negeriDariKod ? Dd.negeriDariKod(k.replace(/^P\./, '')) : '' };
  }
  function anggaran(a) { return r1(clamp(a.asas + a.bantuan, 0, 100)); }

  /** Buka PRK baharu (dipanggil oleh kerusi-semasa.prosesBulan selepas semakan peluang). */
  function buka(p, b, dun, dari, r, khas) {   // khas (v17.06): { kerusi, negeri, calon, asas, khas }
    var K = KS(), pertahan = dari === 'PARTI' || dari === 'RAKAN';
    var calon = pertahan ? dari : (dun || r() < 0.6 || !b.RAKAN ? 'PARTI' : 'RAKAN');
    var lawan = pertahan ? (r() < 0.5 ? 'PH' : 'PN') : dari;
    var Pk = PRK(), sent = Pk && Pk.sentimenNasional ? Pk.sentimenNasional(p) : 0;
    var asas = (pertahan ? CONFIG.ASAS.pertahan : CONFIG.ASAS.rampas) + ((Number(p.reputasi) || 50) - 50) * 0.15 + sent * 0.3 + (r() * 2 - 1) * CONFIG.ASAS.rawak;
    var nk = namaKerusi(p, dun, r, dari);
    var a = { id: idx(p) + '-' + nk.nama, idx: idx(p), tahun: p.tahun, bulan: p.bulan, dun: dun, kerusi: nk.nama, negeri: nk.negeri, dari: dari, calon: calon, lawan: lawan,
      pertahan: pertahan, asas: r1(clamp(asas, CONFIG.ASAS.min, CONFIG.ASAS.maks)), bantuan: 0, sumbangan: 0, tindakan: {}, dana: 0 };
    if (khas) { calon = khas.calon || calon; Object.assign(a, { kerusi: khas.kerusi, negeri: khas.negeri || '', calon: calon, asas: khas.asas, khas: khas.khas, id: idx(p) + '-' + khas.kerusi }); }
    var pl = getPL(p); pl.aktif = a;
    S().applyEffects({}, { kiraTindakan: false, patch: { prkLuar: pl }, log: { tindakan: 'prk_luar_buka', nama: 'PRK ' + (dun ? 'DUN ' : 'Parlimen ') + a.kerusi + ' diadakan', peringkat: 'bulan' } });
    var lbl = K && K.label ? K.label : function (q, x) { return x; };
    return { jenis: 'prk_luar', mesej: 'PRK ' + (dun ? 'DUN ' : 'Parlimen ') + a.kerusi + (a.negeri ? ' (' + a.negeri + ')' : '') + ' diadakan: calon ' + (calon === 'PARTI' ? 'parti anda' : 'rakan gabungan') +
      (pertahan ? ' mempertahankan kerusi' : ' cuba merampas kerusi daripada ' + lbl(p, dari)) + '. Bantu kempen di tab Pemilihan sebelum hujung bulan.' };
  }

  /** Selesaikan PRK aktif (bulan berikutnya). Pulang senarai peristiwa. */
  function selesai(o) {
    var Sv = S(), p = Sv.loadPlayer(), pl = getPL(p), a = pl.aktif, r = (o && o.rng) || rngLalai, K = KS(), ev = [];
    if (!a) { return ev; }
    var undi = r1(clamp(anggaran(a) + (r() * 2 - 1) * CONFIG.ASAS.akhir, 0, 100)), menang = undi >= 50;
    var tunda = false, ke = menang ? a.calon : a.lawan, dari = a.dari, tukar = ke !== dari;
    if (tukar && K && K.blok) {                                                  // PRK tidak menukar kerajaan
      var b = K.blok(p, a.dun);
      if (b) {
        var kami = function (x) { return x === 'PARTI' || x === 'RAKAN' ? 1 : 0; }, kj0 = (b.PARTI + b.RAKAN) >= b.ambang, d1 = kami(ke) - kami(dari);
        if (((b.PARTI + b.RAKAN + d1) >= b.ambang) !== kj0 && a.khas === 'kkd' && menang) { tukar = false; tunda = true; }   // v17.17: kerajaan negeri goyah; js/kosong-dun.js memindahkan kerusi selepas pemain memilih
        else if (((b.PARTI + b.RAKAN + d1) >= b.ambang) !== kj0) { menang = a.pertahan; ke = dari; tukar = false; undi = menang ? Math.max(undi, 50) : Math.min(undi, 49.9); }
      }
    }
    if (tukar && K && K.geser) { K.geser({ dun: a.dun, dari: dari, ke: ke, kerusi: a.kerusi, sebab: 'prk_luar' }); }
    p = Sv.loadPlayer(); pl = getPL(p);
    var kes = {}, rep = 0, hub = 0, patch = {};
    if (a.sumbangan > 0) {
      if (menang) {
        rep = Math.min(CONFIG.MENANG.repMaks, CONFIG.MENANG.repAsas + Math.floor(a.sumbangan / CONFIG.MENANG.repBahagi));
        kes = { reputasi: rep, ip: CONFIG.MENANG.ip, kesetiaan: { ajk: CONFIG.MENANG.ajk } };
        if (a.calon === 'RAKAN') {
          var Pr = PRU(); if (Pr && Pr.getPRU) { var pr = salin(Pr.getPRU(p)); hub = CONFIG.MENANG.hubungan; pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + hub, 0, 100); patch.pru = pr; }
        }
      } else { rep = CONFIG.KALAH.reputasi; kes = { reputasi: rep }; }
    }
    var rek = { tahun: a.tahun, bulan: a.bulan, dun: a.dun, kerusi: a.kerusi, negeri: a.negeri, calon: a.calon, pertahan: a.pertahan, menang: menang, undi: undi, sumbangan: r1(a.sumbangan), reputasi: rep, hubungan: hub }; if (tunda) { rek.tunda = true; }
    pl.aktif = null; pl.sejarah = pl.sejarah.concat([rek]).slice(-CONFIG.MAKS_SEJARAH); patch.prkLuar = pl;
    var h = Sv.applyEffects(kes, { kiraTindakan: false, patch: patch, log: { tindakan: 'prk_luar_keputusan', nama: 'PRK ' + a.kerusi + ': ' + (menang ? 'menang' : 'kalah'), peringkat: 'bulan' } });
    var lbl = K && K.label ? K.label : function (q, x) { return x; }, siapa = a.calon === 'PARTI' ? 'Calon parti anda' : 'Calon rakan gabungan';
    var m = 'PRK ' + (a.dun ? 'DUN ' : 'Parlimen ') + a.kerusi + ': ' + siapa + (menang ? ' MENANG' : ' KALAH') + ' dengan ' + undi + '% undi' +
      (menang ? (a.pertahan ? ' (kerusi dipertahankan).' : ' (kerusi dirampas daripada ' + lbl(p, dari) + ').') : (a.pertahan ? ' (kerusi jatuh kepada ' + lbl(p, ke) + ').' : '.'));
    if (a.sumbangan > 0) { m += ' Sumbangan anda ' + r1(a.sumbangan) + ' mata: ' + (h && h.ok ? Sv.ringkasPerubahan(h.perubahan) : '') + (hub ? ', Hubungan Gabungan +' + hub : '') + '.'; }
    ev.push({ jenis: 'prk_luar', mesej: m });
    return ev;
  }

  /** Dipanggil oleh kerusi-semasa.prosesBulan. Pulang { peristiwa, selesai } . */
  function prosesBulan(o) {
    var p = S().loadPlayer(), pl = getPL(p), ev = [];
    if (pl.aktif && idx(p) > pl.aktif.idx) { ev = ev.concat(selesai(o)); return { peristiwa: ev, selesai: true }; }
    return { peristiwa: ev, selesai: false, aktif: !!pl.aktif };
  }

  function statusTindakan(p, a, t) {
    if (!a) { return 'Tiada PRK aktif.'; }
    if (a.tindakan[t.id]) { return 'Sudah dibuat.'; }
    if ((Number(p.ap) || 0) < t.ap) { return 'AP tidak mencukupi (perlu ' + t.ap + ').'; }
    var Sv = S(); if (t.myr && Sv.cukupDana && !Sv.cukupDana(p, t.myr)) { return Sv.ralatDana ? Sv.ralatDana(p, t.myr) : 'Dana tidak mencukupi.'; }
    return '';
  }
  function keadaan(p) {
    var pl = getPL(p), a = pl.aktif, g = pengganda(p), Sv = S();
    return { aktif: a, anggaran: a ? anggaran(a) : null, pengganda: g, sejarah: pl.sejarah.slice().reverse(),
      tindakan: Object.keys(CONFIG.TINDAKAN).map(function (k) { var t = CONFIG.TINDAKAN[k], s = statusTindakan(p, a, t); return { id: t.id, ikon: t.ikon, nama: t.nama, ap: t.ap, myr: t.myr ? (Sv.kosSebenar ? Sv.kosSebenar(p, t.myr) : t.myr) : 0, undi: r1(t.undi * g), stress: t.stress, boleh: !s, sebab: s, dibuat: !!(a && a.tindakan[t.id]) }; }),
      dana: a ? { langkah: Sv.kosSebenar ? Sv.kosSebenar(p, CONFIG.DANA.langkah) : CONFIG.DANA.langkah, kali: a.dana, maks: CONFIG.DANA.maks, undi: r1(CONFIG.DANA.undi * g),
        boleh: a.dana < CONFIG.DANA.maks && (!Sv.cukupDana || Sv.cukupDana(p, CONFIG.DANA.langkah)), sebab: a.dana >= CONFIG.DANA.maks ? 'Had sumbangan dana dicapai.' : (Sv.cukupDana && !Sv.cukupDana(p, CONFIG.DANA.langkah) ? (Sv.ralatDana ? Sv.ralatDana(p, CONFIG.DANA.langkah) : 'Dana tidak mencukupi.') : '') } : null };
  }
  function simpanAktif(p, a, kesan, log) {
    var pl = getPL(p); pl.aktif = a;
    return S().applyEffects(kesan, { patch: { prkLuar: pl }, log: log });
  }
  /** Bantu kempen: id = jentera | ceramah | ziarah | digital. */
  function bantu(id) {
    var Sv = S(), p = Sv.loadPlayer(), pl = getPL(p), a = pl.aktif ? salin(pl.aktif) : null, t = CONFIG.TINDAKAN[id];
    if (!t) { return { ok: false, ralat: 'Tindakan tidak sah.' }; }
    var s = statusTindakan(p, a, t); if (s) { return { ok: false, ralat: s }; }
    var g = r1(t.undi * pengganda(p)); a.tindakan[id] = 1; a.bantuan = r1(a.bantuan + g); a.sumbangan = r1(a.sumbangan + g);
    var kesan = { ap: -t.ap }; if (t.myr) { kesan.myr = -t.myr; }
    var r = simpanAktif(p, a, kesan, { tindakan: 'prk_luar_' + id, nama: t.nama + ': PRK ' + a.kerusi, peringkat: 'ahli' });
    if (!r.ok) { return { ok: false, ralat: r.ralat }; }
    if (t.stress) { var St = ST(); if (St && St.laras) { St.laras({ stress: t.stress }); } }
    return { ok: true, mesej: t.nama + ' untuk PRK ' + a.kerusi + ': undi calon +' + g + '%. Anggaran undi kini ' + anggaran(a) + '%.' };
  }
  /** Sumbang dana kempen (RM 5,000 setiap kali, maks 4 kali). */
  function sumbangDana() {
    var Sv = S(), p = Sv.loadPlayer(), pl = getPL(p), a = pl.aktif ? salin(pl.aktif) : null;
    if (!a) { return { ok: false, ralat: 'Tiada PRK aktif.' }; }
    if (a.dana >= CONFIG.DANA.maks) { return { ok: false, ralat: 'Had sumbangan dana dicapai.' }; }
    if (Sv.cukupDana && !Sv.cukupDana(p, CONFIG.DANA.langkah)) { return { ok: false, ralat: Sv.ralatDana ? Sv.ralatDana(p, CONFIG.DANA.langkah) : 'Dana tidak mencukupi.' }; }
    var g = r1(CONFIG.DANA.undi * pengganda(p)); a.dana += 1; a.bantuan = r1(a.bantuan + g); a.sumbangan = r1(a.sumbangan + g);
    var r = simpanAktif(p, a, { myr: -CONFIG.DANA.langkah }, { tindakan: 'prk_luar_dana', nama: 'Sumbang dana kempen: PRK ' + a.kerusi, peringkat: 'ahli' });
    if (!r.ok) { return { ok: false, ralat: r.ralat }; }
    return { ok: true, mesej: 'Dana kempen disumbang untuk PRK ' + a.kerusi + ': undi calon +' + g + '%. Anggaran undi kini ' + anggaran(a) + '%.' };
  }

  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, getPL: getPL, namaKerusi: namaKerusi, pengganda: pengganda, buka: buka, selesai: selesai, prosesBulan: prosesBulan,
    keadaan: keadaan, bantu: bantu, sumbangDana: sumbangDana, anggaran: anggaran };
});
/* js/prk-luar-ui.js */
;/* ==========================================================================
   Nusa Politik — js/prk-luar-ui.js   (v13.47)
   Kad "🗳️ PRK Luar Kawasan" dalam tab Pemilihan: PRK aktif, bantuan kempen dan keputusan terkini.
   Logik dalam js/prk-luar.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var PL = W.MyPolitikPRKLuar, S = W.MyPolitikSave;
  if (!PL || !S) { return; }
  var esc = W.NusaAsas.esc;
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function label(p, k) { var K = W.MyPolitikKerusiSemasa; return K && K.label ? K.label(p, k) : k; }
  function kad(p) {
    try {
      if (!p) { return ''; }
      var k = PL.keadaan(p), a = k.aktif, h = '';
      if (!a && !k.sejarah.length) { return ''; }
      h += '<section class="card prkl" aria-labelledby="prkl-tajuk"><h2 class="card__title" id="prkl-tajuk" style="margin:0 0 4px">🗳️ PRK Luar Kawasan</h2>';
      if (a) {
        var lw = label(p, a.lawan), kita = a.calon === 'PARTI' ? 'Calon parti anda' : 'Calon rakan gabungan';
        var lg = a.calon === 'PARTI' && W.MyPolitikParti && W.MyPolitikParti.info ? (W.MyPolitikParti.info(p.parti) || {}).logo || '' : '';   // v17.17 (baris 381): logo parti pemain
        h += '<div class="prkl-aktif">' + (lg ? '<img src="' + esc(lg) + '" alt="" width="34" height="34" data-netral style="float:right;border-radius:8px;object-fit:contain;background:#fff">' : '') + '<b>PRK ' + (a.dun ? 'DUN ' : 'Parlimen ') + esc(a.kerusi) + '</b>' + (a.negeri ? ' (' + esc(a.negeri) + ')' : '') +
          ' <span class="jm-tag jm-tag--' + (a.calon === 'PARTI' ? 'anda' : 'rakan') + '">' + esc(kita) + '</span>' +
          '<small>' + (a.pertahan ? 'Mempertahankan kerusi' : '<span>Merampas kerusi daripada</span> <span data-jenama-skip>' + esc(label(p, a.dari)) + '</span>') + ' · <span>Keputusan pada awal bulan depan</span></small>' +
          '<div class="jm-meter__t"><span>Anggaran undi calon kita</span><b>' + k.anggaran + '%</b></div>' +
          '<div class="prkl-bar"><i style="width:' + k.anggaran + '%"></i></div><small>Lawan: ' + esc(lw) + ' ' + Math.round((100 - k.anggaran) * 10) / 10 + '%</small></div>';
        h += '<p class="note">Bantu kempen: setiap tindakan sekali bagi setiap PRK.' + (k.pengganda > 1 ? ' Jawatan anda: kesan ×' + k.pengganda + '.' : ' Ketua Bahagian ×1.25, jawatan Pusat ×1.5.') + '</p>';
        k.tindakan.forEach(function (t) {
          var kos = t.ap + ' AP' + (t.myr ? ' · ' + rm(t.myr) : '') + ' · undi +' + t.undi + '%' + (t.stress ? ' · Stress +' + t.stress : '');
          h += '<div class="prkl-act"><div><b>' + t.ikon + ' ' + esc(t.nama) + '</b><small>' + esc(kos) + '</small>' + (!t.boleh && !t.dibuat ? '<small class="jm-amaran">' + esc(t.sebab) + '</small>' : '') + '</div>' +
            '<button type="button" class="btn btn--sm" data-prkl="' + t.id + '"' + (t.boleh ? '' : ' disabled') + '>' + (t.dibuat ? '✔ Dibuat' : 'Bantu') + '</button></div>';
        });
        var d = k.dana;
        h += '<div class="prkl-act"><div><b>💰 Sumbang dana kempen</b><small>' + esc(rm(d.langkah) + ' = undi +' + d.undi + '% · ' + d.kali + ' / ' + d.maks + ' kali') + '</small>' + (!d.boleh && d.sebab ? '<small class="jm-amaran">' + esc(d.sebab) + '</small>' : '') + '</div>' +
          '<button type="button" class="btn btn--sm" data-prkl="dana"' + (d.boleh ? '' : ' disabled') + '>' + esc(rm(d.langkah)) + '</button></div>';
        h += '<div class="jm-meter__t" style="margin-top:6px"><span>Sumbangan anda</span><b>' + a.sumbangan + ' mata</b></div>' +
          '<small class="note">Menang: Reputasi +1 hingga +4 (ikut sumbangan), IP +60, Sokongan AJK +2' + (a.calon === 'RAKAN' ? ', Hubungan Gabungan +3' : '') + '. Kalah: Reputasi -1. Tiada sumbangan: tiada kesan.</small>';
      }
      if (k.sejarah.length) {
        h += '<details class="prkl-sejarah"' + (a ? '' : ' open') + '><summary>Keputusan PRK terkini</summary><ul>' + k.sejarah.map(function (x) {
          return '<li><b>' + esc(x.kerusi) + '</b>' + (x.negeri ? ' (' + esc(x.negeri) + ')' : '') + ' · <span class="' + (x.menang ? 'jm-ok' : 'jm-amaran') + '">' + (x.menang ? 'MENANG' : 'KALAH') + '</span> ' + x.undi + '%' +
            '<small>' + (x.calon === 'PARTI' ? 'Calon parti anda' : 'Calon rakan gabungan') + ' · ' + x.bulan + '/' + x.tahun + ' · Sumbangan anda: ' + x.sumbangan + ' mata' + (x.reputasi ? ' · Reputasi ' + (x.reputasi > 0 ? '+' : '') + x.reputasi : '') + '</small></li>';
        }).join('') + '</ul></details>';
      }
      return h + '</section>';
    } catch (e) { return ''; }
  }
  function UI() { return W.NusaUI || {}; }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-prkl]') : null; if (!b || b.disabled) { return; }
    var id = b.getAttribute('data-prkl'), r = id === 'dana' ? PL.sumbangDana() : PL.bantu(id);
    if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (UI().render) { UI().render(); }
  });
  W.MyPolitikPRKLuarUI = { kad: kad };
})(window);
/* js/rundingan.js */
;/* ==========================================================================
   Nusa Politik — js/rundingan.js   (v13.33)
   Nusa Politik — js/rundingan.js   (v13.33; v13.34: versi PH untuk pemain PKR)
     - Pemain Presiden: jika gabungan sendiri kurang 112 kerusi, pilih rakan (PH, PN atau BN, GPS, GRS, Bebas) sehingga 112.
       Setiap rakan bersetuju ikut Kesediaan; jika baki yang bersetuju masih >= 112, kerajaan dibentuk.
     - Pemain bukan Presiden: NPC Presiden parti memilih rakan paling bersedia secara automatik (js/paparan.js anggarKerusi).
     - PAS: perlu Restu Majlis Syura >= 50 untuk sebarang rakan baharu dan >= 70 untuk PH (Fasal 39(9)(k)).
     - Lawan tradisi (BN-PH, BN-PN, PAS-PH): sokongan akar umbi berkurang apabila menyertai kerajaan bersama.
   Kerusi rakan diambil daripada anggaran PRU (kad kerusi): PH dan blok lawan kedua ikut pecahan js/paparan.js; GPS 23-28 dan GRS 5-8
   diasingkan daripada blok lawan kedua (ANDAIAN); Bebas ikut kad kerusi. Rakan yang bersetuju dikira sebagai rakan kerajaan
   (p.kerusiNasional.rakan; pelarasan pecahan PH / PN dalam ubah).
   ANDAIAN: semua angka kesediaan dan penalti ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikRundingan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PAP() { return modul('NusaPaparan', 'paparan.js'); }
  function PASm() { return modul('MyPolitikPAS', 'pas.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function SW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  var CONFIG = { MIN_KEDUA: 0.3,
    MAJORITI: 112,
    KESEDIAAN: { SOLO: { PH: 55, BN: 55, PN: 45, GPS: 70, GRS: 70, BEBAS: 70 }, BN: { PH: 60, PN: 45, GPS: 90, GRS: 80, BEBAS: 70 }, PN: { BN: 55, PH: 15, GPS: 60, GRS: 60, BEBAS: 70 }, PH: { BN: 70, PN: 10, BEBAS: 70 } },
    TRADISI: { BN: { PH: -6, PN: -3 }, PN: { PH: -6 }, PH: { BN: -4, PN: -8 } },
    GPS: [23, 28], GRS: [5, 8],
    ADJ: { hubungan: 0.3, reputasi: 0.2, saiz: 0.2, saizAsas: 90 },
    PAS: { restu: 50, restuPH: 70 }, GAGAL_HUBUNGAN: -5, SOLO_MIN: 15, SOLO: { BN: 0.32, borneo: 0.35 },
    NAMA: { PH: 'Pakatan Harapan', PN: 'Perikatan Nasional', BN: 'Barisan Nasional', GPS: 'Gabungan Parti Sarawak', GRS: 'Gabungan Rakyat Sabah', BEBAS: 'Calon bebas' }
  };
  /** Gabungan pemain: 'BN' (UMNO dan komponen), 'PN' (PAS), 'PH' (PKR, v13.34) atau null (parti Sarawak: tiada rundingan). */
  function kodP(p) { var G = root.MyPolitikGabunganSendiri || null; if (!G && typeof require === 'function') { try { G = require('./gabungan-sendiri.js'); } catch (e) { G = null; } } return G && G.kodP ? G.kodP(p) : p && p.parti; }   // v16.47: parti yang bertukar gabungan
  function kodG(p) { var G = root.MyPolitikGabunganSendiri || null; if (!G && typeof require === 'function') { try { G = require('./gabungan-sendiri.js'); } catch (e) { G = null; } } return G ? G.wakilKod(p) : p && p.parti; }   // v16.13: parti sendiri dalam gabungan
  function gabPemain(p) { if (!p || SW(p.parti) || kodP(p) === 'TGSOLO' || kodG(p) === 'PSENDIRI' || kodP(p) === 'BERSAMA' || kodP(p) === 'MUDA') { return null; } return kodG(p) === 'PAS' || kodP(p) === 'BERSATU' ? 'PN' : kodG(p) === 'PKR' || kodP(p) === 'DAP' || kodP(p) === 'AMANAH' ? 'PH' : 'BN'; }
  function antara(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }

  /** Senarai calon rakan bagi keputusan kerusi { parti, rakan, bebas, pembangkang, tahun, bulan }. */
  /** v17.44 (baris 376, 465): parti tanpa gabungan boleh berunding apabila kerusinya cukup besar. */
  function solo(p) { return !!p && !(p.partiSendiri && p.partiSendiri.gs) && !p.sb && (kodG(p) === 'PSENDIRI' || /^(TGSOLO|BERJASA|PSM|BERSAMA|MUDA|WARISAN)$/.test(kodP(p))); }
  function calonDari(p, ka, hub, bacaSolo) {
    var g = gabPemain(p), A = PAP(); if (bacaSolo && solo(p)) { g = 'SOLO'; } if (!g || !ka || !A || !A.pecahPembangkang) { return []; }
    var r = S().rngBerbenih(hash((p.id || '') + '|rundingan|' + ka.tahun + '|' + ka.bulan));
    var pp = A.pecahPembangkang(p, ka, ka.pembangkang, false, 'parlimen'), gps = antara(r, CONFIG.GPS[0], CONFIG.GPS[1]), grs = antara(r, CONFIG.GRS[0], CONFIG.GRS[1]);
    var lain = Math.max(0, pp.PN - gps - grs); if (pp.PN < gps + grs) { gps = Math.min(gps, pp.PN); grs = Math.max(0, pp.PN - gps); }
    if (g !== 'PH' && pp.PN > 0) { var had = Math.max(1, Math.round(pp.PN * CONFIG.MIN_KEDUA)); if (lain < had) { var bk = pp.PN - had, js = gps + grs; gps = js ? Math.round(bk * gps / js) : 0; grs = bk - gps; lain = had; } }   // v17.00 (baris 369): BN (atau PN) sentiasa ada dalam rundingan
    if (g === 'SOLO') { var hdS = Math.round(pp.PH * CONFIG.SOLO.borneo), jS = gps + grs; if (jS > hdS) { gps = Math.round(hdS * gps / Math.max(1, jS)); grs = hdS - gps; } var duaS = pp.PH - gps - grs, bnS = Math.round(duaS * CONFIG.SOLO.BN); }   // slot 'PH' = Kerajaan Perpaduan (PH, BN, GPS, GRS)
    var kedua = g === 'PN' ? 'BN' : 'PN', K = CONFIG.KESEDIAAN[g], gabung = ka.parti + ka.rakan;
    var adj = ((Number(hub) || 50) - 50) * CONFIG.ADJ.hubungan + ((Number(p.reputasi) || 50) - 50) * CONFIG.ADJ.reputasi + (gabung - CONFIG.ADJ.saizAsas) * CONFIG.ADJ.saiz;
    var restu = g === 'PN' && p.parti !== 'PSENDIRI' && PASm() && PASm().restu ? PASm().restu(p) : null;
    var senarai = g === 'SOLO' ? [{ kod: 'PH', slot: 'PH', n: duaS - bnS }, { kod: 'BN', slot: 'PH', n: bnS }, { kod: 'GPS', slot: 'PH', n: gps }, { kod: 'GRS', slot: 'PH', n: grs }, { kod: 'PN', slot: 'PN', n: pp.PN }, { kod: 'BEBAS', slot: 'BEBAS', n: ka.bebas || 0 }] : g === 'PH' ? [{ kod: 'BN', slot: 'PH', n: pp.PH }, { kod: 'PN', slot: 'PN', n: pp.PN }, { kod: 'BEBAS', slot: 'BEBAS', n: ka.bebas || 0 }]   // v13.34: PH: slot 'PH' = BN; GPS dan GRS sudah dalam rakan
      : [{ kod: 'PH', slot: 'PH', n: pp.PH }, { kod: kedua, slot: 'PN', n: lain }, { kod: 'GPS', slot: 'PN', n: gps }, { kod: 'GRS', slot: 'PN', n: grs }, { kod: 'BEBAS', slot: 'BEBAS', n: ka.bebas || 0 }];
    return senarai
      .filter(function (x) { return x.n > 0; }).map(function (x) {
        var PKt = p.pikat ? modul('MyPolitikPikatParti', 'pikat-parti.js') : null, PSt = p.psf ? modul('MyPolitikPersefahaman', 'persefahaman.js') : null, RPt = p.rpt ? modul('MyPolitikRundinganParti', 'rundingan-parti.js') : null, k = clamp(Math.round(K[x.kod] + adj + (RPt ? RPt.hubLawan(p, x.kod) : 0) + (PKt ? PKt.hubLawan(p, x.kod) : 0) + (PSt ? PSt.hubLawan(p, x.kod) : 0)), 5, 95), sebab = '';   // v17.02
        if (restu !== null && restu < CONFIG.PAS.restu) { k = 0; sebab = 'Perlu Restu Majlis Syura sekurang-kurangnya ' + CONFIG.PAS.restu + ' (Perlembagaan PAS, Fasal 39(9)(k)).'; }
        else if (restu !== null && x.kod === 'PH' && restu < CONFIG.PAS.restuPH) { k = 0; sebab = 'Kerjasama dengan PH perlu Restu Majlis Syura sekurang-kurangnya ' + CONFIG.PAS.restuPH + '.'; }
        return { kod: x.kod, slot: x.slot, nama: x.kod === 'BEBAS' && p.tg && p.tg.kini && p.tg.kini.kod === 'SOLO' ? 'Bebas dan bekas rakan' : CONFIG.NAMA[x.kod], n: x.n, kesediaan: k, akarUmbi: (CONFIG.TRADISI[g] || {})[x.kod] || 0, sebab: sebab };
      });
  }
  /** Calon rakan bagi pemain Presiden (keputusan nasional menunggu). */
  function calon(p) {
    var PR = modul('MyPolitikPRU', 'pru.js'), n = PR && PR.nasionalTertunggak ? PR.nasionalTertunggak(p) : null, A = PAP();
    var sl = solo(p); if (!n || n.tanpaRunding || n.mejaGagal || n.status !== 'PEMBANGKANG' || !A || !(gabPemain(p) || (sl && n.parti >= CONFIG.SOLO_MIN))) { return []; }
    var ka = A.anggarKerusi(p, { tahun: n.tahun, bulan: n.bulan }, {});
    return calonDari(p, ka, n.hubungan, sl);
  }
  /** Peluang semua rakan dipilih bersetuju (0..1). */
  function peluangSemua(senarai) { return senarai.reduce(function (a, x) { return a * x.kesediaan / 100; }, 1); }
  /** Uji rundingan: { berjaya, setuju:[...], tolak:[...], jumlah, akarUmbi, ubah:{PH,PN}, ambilBebas, gab }. */
  function nilai(p, ka, pilihan, r) {
    var gabung = ka.parti + ka.rakan, setuju = [], tolak = [], j = gabung, au = 0, u = { PH: 0, PN: 0 }, bb = 0;
    pilihan.forEach(function (x) {
      if (x.kesediaan > 0 && r() * 100 < x.kesediaan) { setuju.push(x); j += x.n; au += x.akarUmbi; if (x.slot === 'BEBAS') { bb += x.n; } else { u[x.slot] -= x.n; } }
      else { tolak.push(x); }
    });
    return { berjaya: j >= CONFIG.MAJORITI && setuju.length > 0, setuju: setuju, tolak: tolak, jumlah: j, akarUmbi: au, ubah: u, ambilBebas: bb, tambah: j - gabung };
  }
  /** Pilihan automatik NPC (pemain bukan Presiden): rakan paling bersedia sehingga >= 112. Pulang hasil nilai() atau null. */
  function npc(p, ka) { var x = npcPenuh(p, ka); return x && x.hasil.berjaya ? x.hasil : null; }
  /** v16.26: hasil NPC termasuk apabila gagal (js/meja.js: wakil runding). */
  function npcPenuh(p, ka) {
    if (!gabPemain(p) || !ka || ka.kerajaan) { return null; }
    var senarai = calonDari(p, ka, p.pru && p.pru.hubunganGabungan).filter(function (x) { return x.kesediaan > 0; }).sort(function (a, b) { return b.kesediaan - a.kesediaan || b.n - a.n; });
    var pilih = [], j = ka.parti + ka.rakan;
    senarai.forEach(function (x) { if (j < CONFIG.MAJORITI) { pilih.push(x); j += x.n; } });
    if (j < CONFIG.MAJORITI) { return null; }
    var r = S().rngBerbenih(hash((p.id || '') + '|npc-gabungan|' + ka.tahun + '|' + ka.bulan)), h = nilai(p, ka, pilih, r);
    return { hasil: h };
  }
  return { CONFIG: CONFIG, gabPemain: gabPemain, solo: solo, calonDari: calonDari, calon: calon, peluangSemua: peluangSemua, nilai: nilai, npc: npc, npcPenuh: npcPenuh };
});
/* js/rundingan-parti.js */
;/* ==========================================================================
   Nusa Politik — js/rundingan-parti.js   (v17.44)
   Baris 465, 308, 335, 343, 376 (mockup v17-gabungan-112 dipersetujui): rundingan kerajaan yang lebih mendalam.
     1. Kerusi setiap parti: jumlah setiap blok dipecahkan kepada parti komponen (keputusan nasional dan kad kerusi).
     2. Parti komponen PH, BN dan PN boleh dirunding satu-satu di meja rundingan (js/meja.js). Gabungan asalnya: hubungan −20 selama 60 bulan.
     3. Tawaran baharu Presiden: jawatan Speaker (+12, sekali), jawatan GLC (+15, Integriti −3), sokongan bersyarat (CSA +20, tiada menteri, boleh ditarik).
     4. Presiden parti terbesar memilih Perdana Menteri: diri sendiri, Timbalan Presiden atau calon rakan (hubungan gabungan +25).
     5. Gabungan janggal (keserasian bawah 40%): kerusi parti −5% pada PRU berikutnya.
   State p.rpt = { hub: { PH|BN|PN: { n, i } }, janggal: { kod, serasi, i } }; p.pru.nasional.bil = [{ kod, slot, n, induk }]; p.pru.nasional.perjanjian.csa = [kod].
   ANDAIAN: pecahan parti, setia, keserasian dan semua angka ialah angka permainan, bukan penilaian parti sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikRundinganParti = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function RG() { return modul('MyPolitikRundingan', 'rundingan.js'); }
  function TG() { return modul('MyPolitikTukarGabungan', 'tukar-gabungan.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    BAHAGIAN: { BN: { UMNO: 26, MCA: 3, MIC: 1.5, PPP: 0.4 }, PH: { PKR: 31, DAP: 38, AMANAH: 8 }, PN: { PAS: 43, BERSATU: 25, GERAKAN: 1 }, GPS: { PBB: 14, PRS: 5, SUPP: 2, PDP: 2 }, GRS: { GAGASAN: 4, UPKO: 2, PBS: 1 } },
    UTAMA: { BN: 'UMNO', PH: 'PKR', PN: 'PAS' }, KOMPONEN: 0.6, PUJUK: { maks: 2, min: 2, hubAsal: -20, bulan: 60, blok: -20 },
    NAMA: { MCA: 'Persatuan Cina Malaysia', MIC: 'Kongres India Malaysia', PPP: 'Parti Progresif Penduduk', DAP: 'Parti Tindakan Demokratik', PKR: 'Parti Keadilan Rakyat', AMANAH: 'Parti Amanah Negara', BERSATU: 'Parti Pribumi Bersatu Malaysia', GERAKAN: 'Parti Gerakan Rakyat', UMNO: 'UMNO', PAS: 'Parti Islam Se-Malaysia' },
    JANGGAL: { had: 40, kerusi: 0.05, bulan: 66 }, DUA_PERTIGA: 148, PM_RAKAN: { hubungan: 25 }, PM_TIMBALAN: { perwakilan: 3 }, CSA: { hub: 45, peluang: 0.03, rendah: 25, peluangRendah: 0.08 }, SOLO_MIN: 15
  };
  /** Pecahkan n kerusi mengikut berat (baki terbesar); deterministik mengikut pemain dan pilihan raya. */
  function bahagi(p, masa, kunci, W, n) {
    var k = Object.keys(W), t = 0, o = [], ada = 0; if (!k.length || n <= 0) { return []; }
    k.forEach(function (z) { var r = S().rngBerbenih(String(p.id || '') + '|rpt|' + masa + '|' + kunci + '|' + z), b = W[z] * (0.88 + r() * 0.24); t += b; o.push({ kod: z, b: b }); });
    o.forEach(function (x) { var q = n * x.b / t; x.n = Math.floor(q); x.s = q - x.n; ada += x.n; });
    o.slice().sort(function (a, b) { return b.s - a.s || b.b - a.b; }).forEach(function (x) { if (ada < n) { x.n++; ada++; } });
    return o.map(function (x) { return { kod: x.kod, n: x.n }; });
  }
  function masa(k) { return k.tahun + '-' + k.bulan; }
  /** Parti komponen blok lawan: parti pemain dan parti yang sudah menyertai gabungan pemain tidak dikira. */
  function komponen(p, k, gab, n) {
    var B = CONFIG.BAHAGIAN[gab], W = {}, a = p.pikat && Array.isArray(p.pikat.ahli) ? p.pikat.ahli.map(function (z) { return z.kod; }) : []; if (!B) { return [{ kod: gab, n: n }]; }
    Object.keys(B).forEach(function (z) { if (z !== p.parti && a.indexOf(z) < 0) { W[z] = B[z]; } }); return bahagi(p, masa(k), gab, W, n);
  }
  /** Keserasian dasar 0-100 antara parti pemain dan parti atau blok lain. */
  function serasi(p, kod) {
    var D = TG().CONFIG.DASAR, g = RG().gabPemain(p), u = CONFIG.UTAMA[kod], d; if (/^(GPS|GRS|BEBAS)$/.test(kod)) { return 75; }
    if (D[p.parti] && u) { d = D[p.parti][kod]; } else if (u && g) { d = (D[CONFIG.UTAMA[g]] || {})[kod]; } else if (g) { d = (D[kod] || {})[g]; } else { d = D[p.parti] && Object.keys(CONFIG.UTAMA).filter(function (z) { return CONFIG.BAHAGIAN[z][kod]; }).map(function (z) { return D[p.parti][z]; })[0]; }
    return clamp(50 + 2 * (Number(d) || 0), 2, 98);
  }
  function hubLawan(p, kod) { var x = p && p.rpt && p.rpt.hub && p.rpt.hub[kod]; return x && idx(p) - x.i < CONFIG.PUJUK.bulan ? x.n : 0; }

  /* ---------- 2. parti komponen di meja ---------- */
  /** Tambah parti komponen (bukan parti utama) pada meja Presiden. */
  function tambahMeja(p, m, k) {
    Object.keys(m.r).forEach(function (g) {
      var b = m.r[g]; if (!CONFIG.UTAMA[g]) { return; }
      komponen(p, k, g, b.n).filter(function (z) { return z.kod !== CONFIG.UTAMA[g] && z.n >= CONFIG.PUJUK.min; }).sort(function (a, c) { return c.n - a.n; }).slice(0, CONFIG.PUJUK.maks).forEach(function (z) {
        var r = S().rngBerbenih(String(p.id || '') + '|setia|' + masa(k) + '|' + z.kod), D = (TG().CONFIG.DASAR[z.kod] || {})[g] || 0, st = clamp(Math.round(52 + D * 0.6 + (r() - 0.5) * 36), 20, 90), kunci = b.s === 0 && b.sebab;
        m.r[z.kod] = { kod: z.kod, nama: CONFIG.NAMA[z.kod] || z.kod, slot: b.slot, n: z.n, induk: g, setia: st, akarUmbi: Math.round((b.akarUmbi || 0) / 2), sebab: kunci ? b.sebab : '', besar: false, s: kunci ? 0 : clamp(Math.round((100 - st) * 0.6 + serasi(p, z.kod) * 0.2), 5, 60), menteri: 0, hujah: 0, tpm: false, janji: false, setuju: false, keluar: false };
      });
    }); return m;
  }
  /** Selepas satu rakan bersetuju: kerusi komponen ditolak daripada blok asal; komponen ikut blok yang bersetuju. */
  function selepasSetuju(m, x) {
    if (x.induk) { var b = m.r[x.induk]; if (b && !b.setuju) { b.n = Math.max(0, b.n - x.n); b.besar = b.besar && b.n > m.sendiri; if (b.s && !b.keluar) { b.s = clamp(b.s + CONFIG.PUJUK.blok, 5, 100); } } return; }
    Object.keys(m.r).forEach(function (k) { var z = m.r[k]; if (z.induk === x.kod && !z.setuju) { z.keluar = true; z.ikut = true; z.s = 0; } });
  }

  /* ---------- 1. kerusi setiap parti ---------- */
  function namaPendek(p) { return p.parti === 'PSENDIRI' ? (p.partiSendiri && p.partiSendiri.sk) || 'Parti anda' : p.parti; }
  /** k = kerusi { tahun, bulan, parti, rakan, bebas, pembangkang, gabungan, bil, gs } -> [{ kod, n, anda, dalam, gab }], jumlah 222. */
  function senarai(p, k) {
    if (!p || !k || typeof k.parti !== 'number') { return []; }
    var o = [], R = RG(), g = R.gabPemain(p), A = modul('NusaPaparan', 'paparan.js'), bil = Array.isArray(k.bil) ? k.bil : [], tb = 0, bb = 0, sw = /^(PBB|PRS|SUPP|PDP)$/.test(p.parti) && !p.sb;
    function t(kod, n, dalam, gab, anda) { if (n > 0) { var z = o.filter(function (q) { return q.kod === kod && q.dalam === !!dalam; })[0]; if (z) { z.n += n; } else { o.push({ kod: kod, n: n, dalam: !!dalam, gab: gab || kod, anda: !!anda }); } } }
    function pecah(gab, n, dalam) { komponen(p, k, gab, n).forEach(function (z) { t(z.kod, z.n, dalam, gab); }); }
    bil.forEach(function (z) { tb += z.n; if (z.slot === 'BEBAS') { bb += z.n; } });
    var rakan = Math.max(0, k.rakan - tb), bebas = (Number(k.bebas) || 0) + (k.rakan >= tb ? bb : 0), lawan = 222 - k.parti - rakan - bebas;
    if (sw) { bahagi(p, masa(k), 'GPS', CONFIG.BAHAGIAN.GPS, k.parti).forEach(function (z) { t(z.kod, z.n, true, 'GPS', z.kod === p.parti); }); } else { t(namaPendek(p), k.parti, true, g || '', true); }
    if (k.gs && Array.isArray(k.gs.r)) {
      var js = 0; k.gs.r.forEach(function (z) { js += z.n; var rk = modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js').CONFIG.RAKAN[z.i]; t(rk ? rk.sk : 'Rakan lain', z.n, true, 'GS'); }); (k.gabungan || []).forEach(function (q) { if (CONFIG.UTAMA[q]) { js += k.gs[q] || 0; pecah(q, k.gs[q] || 0, true); } }); if (k.rakan > js) { t('Rakan lain', k.rakan - js, true); }
      ['PH', 'BN', 'PN'].forEach(function (q) { if ((k.gabungan || []).indexOf(q) < 0) { pecah(q, k.gs[q] || 0, false); } }); var ada = o.reduce(function (a, z) { return a + z.n; }, 0); if (ada < 222) { t('Bebas dan lain', 222 - ada, false); } return ada > 222 ? [] : o;
    }
    if (rakan) {
      var sisa = rakan;
      if (g) {   // sama dengan js/jatuh-rakan.js: 60% kerusi rakan milik parti komponen
        var B = (modul('MyPolitikJatuhRakan', 'jatuh-rakan.js') || { CONFIG: { BAHAGIAN: CONFIG.BAHAGIAN } }).CONFIG.BAHAGIAN[g], ks = Object.keys(B).filter(function (z) { return z !== p.parti; }), jb = ks.reduce(function (a, z) { return a + B[z]; }, 0), ak = Math.round(rakan * CONFIG.KOMPONEN);
        ks.forEach(function (z) { var nz = Math.min(sisa, Math.round(ak * B[z] / jb)); t(z, nz, true, g); sisa -= nz; });
        (p.pikat && Array.isArray(p.pikat.ahli) ? p.pikat.ahli : []).forEach(function (a) { var nz = Math.min(sisa, a.n); t(a.kod, nz, true, g); sisa -= nz; });
        if (g === 'PH' && sisa > 0) { bahagi(p, masa(k), 'BORNEO', { GPS: 25, GRS: 6 }, sisa).forEach(function (z) { t(z.kod, z.n, true, z.kod); }); sisa = 0; }
      }
      t('Rakan lain', sisa, true);
    }
    var c = R.calonDari(p, { tahun: k.tahun, bulan: k.bulan, parti: k.parti, rakan: rakan, bebas: bebas, pembangkang: lawan, kerajaan: false }, 50, true);
    if (!c.length) { if (sw || !A) { t('Pembangkang', lawan, false); } else { var pp = A.pecahPembangkang(p, k, k.pembangkang, k.kerajaan, 'parlimen'), lg = A.lawanGab(p); t(lg.PH.pendek, pp.PH, false); t(lg.PN.pendek, pp.PN, false); } t('Bebas', bebas, false); return o; }
    c.forEach(function (x) {
      var ikut = bil.filter(function (z) { return z.kod === x.kod; })[0], km = bil.filter(function (z) { return z.induk === x.kod; }), npc = !bil.length && (k.gabungan || []).indexOf(x.kod) >= 0;
      if (x.kod === 'BEBAS') { t('Bebas', x.n, !!ikut || npc); return; }
      komponen(p, k, x.kod, x.n).forEach(function (z) { t(z.kod, z.n, !!ikut || km.some(function (q) { return q.kod === z.kod; }), x.kod); });
    });
    return o;
  }
  /** Jumlah setiap kumpulan: { kami, lawan, l } tersusun (parti anda, rakan, lawan). */
  function ringkas(p, k) { var l = senarai(p, k).sort(function (a, b) { return (b.anda ? 1 : 0) - (a.anda ? 1 : 0) || (b.dalam ? 1 : 0) - (a.dalam ? 1 : 0) || (/lain$|^Bebas/.test(a.kod) ? 1 : 0) - (/lain$|^Bebas/.test(b.kod) ? 1 : 0) || b.n - a.n; }); return { l: l, kami: l.reduce(function (a, z) { return a + (z.dalam ? z.n : 0); }, 0), jumlah: l.reduce(function (a, z) { return a + z.n; }, 0) }; }

  /* ---------- 4. siapa Perdana Menteri ---------- */
  function terbesar(p, n) { var l = senarai(p, Object.assign({ bebas: 0 }, n)).filter(function (z) { return z.dalam; }), a = l.filter(function (z) { return z.anda; }).reduce(function (t, z) { return t + z.n; }, 0); return !!l.length && !l.some(function (z) { return !z.anda && z.n > a; }); }
  /** Pilihan calon PM Presiden: { timbalan: { nama, setia } | null, rakan: bool } atau null jika parti bukan yang terbesar. */
  function calonPM(p) {
    var P = PR(), n = P.nasionalTertunggak(p); if (!n || !P.adalahPresiden(p) || n.status === 'PEMBANGKANG' || n.rakanPM || n.partiKecil || (n.ahliGab && !n.gs) || !terbesar(p, n)) { return null; }
    var J = modul('MyPolitikJemaah', 'jemaah.js'), k = null, t = null; try { k = J.ketuaParti(p); t = J.kolam(p).parti.filter(function (z) { return z.kat === 'tp'; })[0]; } catch (e) { k = null; }
    return { timbalan: k ? { nama: k.nama, jawatan: k.jawatan, setia: t && t.nama === k.nama ? t.kesetiaan : null } : null, rakan: n.rakan > 0 };
  }

  /* ---------- 5. gabungan janggal dan kesan ---------- */
  function nilaiJanggal(p, kods) { return kods.map(function (k) { return { kod: k, serasi: serasi(p, k) }; }).sort(function (a, b) { return a.serasi - b.serasi; })[0] || null; }
  /** Rekod selepas kerajaan dibentuk (js/pru.js jayaGabungan): hubungan gabungan asal dan gabungan janggal. */
  function rekod(p, setuju) {
    var x = salin(p.rpt || {}), j = nilaiJanggal(p, setuju.filter(function (z) { return z.slot !== 'BEBAS'; }).map(function (z) { return z.kod; })), ay = []; x.hub = x.hub || {}; delete x.janggal;
    setuju.forEach(function (z) { if (z.induk && !setuju.some(function (q) { return q.kod === z.induk; })) { x.hub[z.induk] = { n: CONFIG.PUJUK.hubAsal, i: idx(p) }; ay.push(z.induk + ' kecewa kehilangan ' + z.kod + ': hubungan ' + CONFIG.PUJUK.hubAsal + '.'); } });
    if (j && j.serasi < CONFIG.JANGGAL.had) { x.janggal = { kod: j.kod, serasi: j.serasi, i: idx(p) }; ay.push('Pengundi teras tidak selesa dengan ' + j.kod + ': kerusi parti −' + Math.round(CONFIG.JANGGAL.kerusi * 100) + '% pada PRU berikutnya.'); }
    return { rpt: x, ayat: ay };
  }
  function faktorKerusi(p) { var j = p && p.rpt && p.rpt.janggal, d = j ? idx(p) - j.i : 0; return j && d > 0 && d <= CONFIG.JANGGAL.bulan ? 1 - CONFIG.JANGGAL.kerusi : 1; }
  /** Selepas rundingan PRU berikutnya: kesan gabungan janggal lama tamat. */
  function bersih(p) { if (!p.rpt || !p.rpt.janggal || p.rpt.janggal.i >= idx(p)) { return null; } var x = salin(p.rpt); delete x.janggal; return x; }

  /* ---------- sokongan bersyarat boleh ditarik ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv.loadPlayer(), ev = [], n = p && p.pru && p.pru.nasional, kn = p && p.kerusiNasional, c = n && n.perjanjian && n.perjanjian.csa; if (!p || p.tamat || !c || !c.length || !kn || !kn.kerajaan || !n.selesai || n.tahun !== kn.tahun || n.bulan !== kn.bulan || p.pru.aktif) { return { peristiwa: ev }; }
    var h = Number(p.pru.hubunganGabungan) || 50, C = CONFIG.CSA, q = h < C.rendah ? C.peluangRendah : h < C.hub ? C.peluang : 0; if (!q || ((o && o.rng) || Math.random)() >= q) { return { peristiwa: ev }; }
    var kod = c[0], b = (kn.bil || []).filter(function (z) { return z.kod === kod; })[0], pru = salin(p.pru), k = salin(kn), nn = Math.min(b ? b.n : 0, k.rakan); pru.nasional.perjanjian.csa = c.slice(1); if (!nn) { Sv.applyEffects({}, { kiraTindakan: false, patch: { pru: pru } }); return { peristiwa: ev }; }
    k.rakan -= nn; if (b.slot === 'BEBAS') { k.bebas += nn; } else { k.ubah = Object.assign({ PH: 0, PN: 0 }, k.ubah || {}); k.ubah[b.slot] += nn; } k.pembangkang = 222 - k.parti - k.rakan - k.bebas; k.bil = k.bil.filter(function (z) { return z.kod !== kod; }); k.gabungan = (k.gabungan || []).filter(function (z) { return z !== kod; }); pru.nasional.bil = salin(k.bil); pru.nasional.gabungan = k.gabungan.slice();
    Sv.applyEffects({}, { kiraTindakan: false, patch: { pru: pru, kerusiNasional: k } }); ev.push({ jenis: 'janji_gabungan', mesej: '📝 ' + (kod === 'BEBAS' ? 'Ahli Parlimen Bebas' : kod) + ' menarik sokongan bersyarat kerana hubungan gabungan lemah. Kerusi kerajaan kini ' + (k.parti + k.rakan) + '.' }); return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, komponen: komponen, serasi: serasi, hubLawan: hubLawan, tambahMeja: tambahMeja, selepasSetuju: selepasSetuju, senarai: senarai, ringkas: ringkas, terbesar: terbesar, calonPM: calonPM, nilaiJanggal: nilaiJanggal, rekod: rekod, faktorKerusi: faktorKerusi, bersih: bersih, prosesBulan: prosesBulan };
});
