/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/meeting.js */
;/* ==========================================================================
   Nusa Politik — js/meeting.js
   Simulasi Mesyuarat Tahunan dan Usul.

   Peringkat dalam satu tahun, mengikut urutan:
     1. Persidangan Tahunan Cawangan   Usul Lokaliti. Pada tahun pemilihan: undi 5 perwakilan ke Bahagian.
     1b. Mesyuarat Sayap     (v6.0) Bulan 5-6, sebelum Bahagian. Hanya laluan sayap (Pemuda / Puteri / Wanita).
                             Usul isu golongan sayap itu. v7.27: pada tahun pemilihan, kepimpinan sayap (Ketua Sayap Cawangan / Bahagian / Pusat) juga dipilih di sini, bersama wakil sayap.
     2. Mesyuarat Perwakilan Bahagian   Usul Kerusi PRU / Politik. Pada tahun pemilihan: undi 10 perwakilan ke PAU.
     3. PAU                  Usul Dasar Nasional dan Ucapan Dasar.

   Bagi setiap usul pemain memilih satu peranan:
     Pembawa Usul   membawa usul (kos 2 AP). Kredit penuh dan risiko terbesar.
     Pembahas       berbahas menyokong atau membantah (kos 1 AP).
     Mengundi       mengundi sokong, bantah atau berkecuali (percuma).
   Peranan, pendirian, pengaruh (IP) dan sokongan menentukan sama ada usul lulus
   serta perubahan IP dan Reputasi pemain.

   Hanya perwakilan yang dipilih (atau pemegang jawatan yang berkaitan) menghadiri
   mesyuarat Bahagian dan PAU. Usul Lokaliti mengambil isu daripada Sembang Warung.

   Disimpan dalam profil.mesyuarat (localStorage) melalui MyPolitikSave.applyEffects().
   Perlu dimuatkan selepas js/save.js. js/election.js adalah pilihan tetapi diperlukan
   untuk pemilihan perwakilan dan penentuan kelayakan hadir.

   Cara guna dalam dashboard.html:
     var M = MyPolitikMeeting;
     M.getKeadaanMesyuarat();                       // status tiga peringkat
     M.mulaMesyuarat('cawangan');                   // jana agenda
     M.pilihPeranan('cawangan', usulId, 'pembawa'); // 'pembahas' + 'sokong', 'undi' + 'bantah'
     M.tutupMesyuarat('cawangan');                  // selesaikan baki dan pemilihan perwakilan
   ========================================================================== */
(function (root, factory) {
  function muat(fail, nama) {
    if (root[nama]) { return root[nama]; }
    if (typeof module === 'object' && typeof require === 'function') {
      try { return require('./' + fail); } catch (e) { return null; }
    }
    return null;
  }
  var S = muat('save.js', 'MyPolitikSave');
  if (!S) { throw new Error('meeting.js memerlukan js/save.js dimuatkan dahulu.'); }
  var E = muat('election.js', 'MyPolitikElection');   // pilihan
  var J = muat('jawatan.js', 'MyPolitikJawatan');     // pilihan (v3.0: pegangan berbilang, perwakilan tahunan)
  var api = factory(S, E, J);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikMeeting = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (S, E, J) {
  'use strict';

  var CONFIG = {
    BIL_USUL: 3,
    ASAS_LULUS: 50,                                   // sokongan (0 hingga 100) untuk lulus
    SISIHAN_RAWAK: 8,
    KOS_AP: { pembawa: 2, pembahas: 1, undi: 0 },
    KREDIT: { pembawa: 1, pembahas: 0.5, undi: 0.25 }, // bahagian kredit Reputasi
    GANJARAN_IP: {
      pembawa: { lulus: 12, ditolak: -4 },
      pembahas: { padan: 6, tidakPadan: 2 },
      undi: { padan: 2, tidakPadan: 0 }
    },
    HADIR: { cawangan: null, sayap_cawangan: null, sayap_bahagian: 60, sayap_pau: 300, bahagian: 125, pau: 1500 },
    TAHAP_HADIR_SAYAP: 0.2,                           // kehadiran sayap = 20% ahli cawangan, minimum 20 // pengundi simulasi (cawangan = 35% ahli, min 30)
    TAHAP_HADIR_CAWANGAN: 0.35,
    /* v14.58 (audit mesyuarat): pengaruh ikut peringkat (IP rujukan & skala dewan), ganjaran Pembawa ikut kesukaran, tiada ulangan usul 2 tahun. */
    IP_RUJUK: { cawangan: 100, sayap_cawangan: 100, bahagian: 400, sayap_bahagian: 400, pau: 1500, sayap_pau: 1500 },
    SKALA_DEWAN: { cawangan: 1, sayap_cawangan: 1, bahagian: 0.8, sayap_bahagian: 0.8, pau: 0.6, sayap_pau: 0.6 },
    SKALA_BAHAS: { cawangan: 1, sayap_cawangan: 1, bahagian: 0.7, sayap_bahagian: 0.7, pau: 0.4, sayap_pau: 0.4 },
    KESUKARAN: { min: 0.6, maks: 1.5, bahagi: 40 }, REP_BURUK: 1.5, ULANG_SIMPAN: 6,
    /* v14.61 (audit tab Mesyuarat): ganjaran Sokongan (tidak diredam), blok penentang, pengerusi tidak hadir. */
    SOKONGAN: { pembawaLulus: { cawangan: { akarUmbi: 2, ajk: 2 }, atas: { perwakilan: 3 } }, pembahasPadan: { cawangan: { akarUmbi: 1 }, atas: { perwakilan: 1 } },
                pembawaDitolak: { cawangan: { akarUmbi: -1 }, atas: { perwakilan: -2 } } },
    PENENTANG_MAKS: 20, PENENTANG_LABEL: [[14, 'Kuat'], [7, 'Sederhana'], [0, 'Lemah']],
    PENGERUSI_PONTENG: { cawangan: { akarUmbi: -5, ajk: -5 }, bahagian: { perwakilan: -5 } }
  };

  // v6.1: setiap peringkat utama didahului mesyuarat sayap yang membawa SATU usul ke mesyuarat utama (laluan sayap sahaja).
  var URUTAN = ['sayap_cawangan', 'cawangan', 'sayap_bahagian', 'bahagian', 'sayap_pau', 'pau'];
  var INDUK = { sayap_cawangan: 'cawangan', sayap_bahagian: 'bahagian', sayap_pau: 'pau' };      // sayap -> mesyuarat utama
  var SAYAP_UNTUK = { cawangan: 'sayap_cawangan', bahagian: 'sayap_bahagian', pau: 'sayap_pau' };
  function adalahSayap(k) { return !!INDUK[k]; }

  var PERINGKAT = {
    cawangan: { kod: 'cawangan', nama: 'Persidangan Tahunan Cawangan', jenisUsul: 'Usul Lokaliti', kesetiaan: ['akarUmbi', 'ketuaCawangan'], perwakilan: { kerusi: 5, ke: 'Bahagian', kod: 'perwakilan_cawangan' } },
    sayap_cawangan: { kod: 'sayap_cawangan', nama: 'Persidangan Tahunan Sayap Cawangan', jenisUsul: 'Usul Isu Golongan Sayap', kesetiaan: ['akarUmbi', 'ajk'], perwakilan: null, sayapSahaja: true },
    sayap_bahagian: { kod: 'sayap_bahagian', nama: 'Mesyuarat Perwakilan Sayap Bahagian', jenisUsul: 'Usul Isu Golongan Sayap', kesetiaan: ['perwakilan'], perwakilan: null, sayapSahaja: true },
    sayap_pau: { kod: 'sayap_pau', nama: 'Perhimpunan Sayap (Pra-PAU)', jenisUsul: 'Usul Isu Golongan Sayap', kesetiaan: ['perwakilan'], perwakilan: null, sayapSahaja: true },
    bahagian: { kod: 'bahagian', nama: 'Mesyuarat Perwakilan Bahagian', jenisUsul: 'Usul Kerusi PRU dan Politik', kesetiaan: ['perwakilan'], perwakilan: { kerusi: 10, ke: 'PAU', kod: 'perwakilan_bahagian' } },
    pau: { kod: 'pau', nama: 'Perhimpunan Agung UMNO (PAU)', jenisUsul: 'Usul Dasar Nasional', kesetiaan: ['perwakilan'], perwakilan: null, pusat: true }
  };

  /* ------------------------------------------------------------------------
     1. KOLAM USUL
     populariti: sokongan asas (0 hingga 100). nilai: kesan pada Reputasi jika diluluskan.
     ------------------------------------------------------------------------ */
  var KOLAM = {
    cawangan: [
      { kod: 'jalan_longkang',  tajuk: 'Baik pulih jalan dan longkang kawasan lokaliti', penerangan: 'Memohon peruntukan segera bagi jalan berlubang dan longkang tersumbat.', populariti: 70, nilai: 3 },
      { kod: 'dewan_surau',     tajuk: 'Naik taraf dewan komuniti dan surau', penerangan: 'Membaiki bumbung dan kemudahan asas untuk kegunaan majlis dan kenduri.', populariti: 65, nilai: 2 },
      { kod: 'latihan_belia',   tajuk: 'Program latihan kemahiran untuk belia lokaliti', penerangan: 'Bekerjasama dengan institusi latihan bagi belia yang menganggur.', populariti: 60, nilai: 4 },
      { kod: 'bantuan_warga',   tajuk: 'Bantuan bulanan tambahan untuk warga emas', penerangan: 'Menyalurkan bantuan kepada warga emas yang tinggal bersendirian.', populariti: 62, nilai: 3 },
      { kod: 'lampu_cctv',      tajuk: 'Pasang lampu jalan dan CCTV di taman perumahan', penerangan: 'Mengurangkan kes kecurian dan meningkatkan keselamatan.', populariti: 66, nilai: 3 },
      { kod: 'naik_yuran',      tajuk: 'Naikkan yuran keahlian cawangan', penerangan: 'Menaikkan yuran bagi menampung kos aktiviti cawangan.', populariti: 30, nilai: -3 },
      { kod: 'sumbangan_wajib', tajuk: 'Wajibkan sumbangan dana tahunan setiap ahli', penerangan: 'Setiap ahli diwajibkan menyumbang kepada dana kempen cawangan.', populariti: 28, nilai: -4 },
      { kod: 'had_gerai',       tajuk: 'Hadkan waktu operasi gerai malam', penerangan: 'Gerai ditutup awal bagi mengurangkan aduan kebisingan.', populariti: 35, nilai: -2 },
      { kod: 'harga_runcit', tajuk: 'Pantau harga barang runcit di kedai lokaliti', penerangan: 'Sukarelawan cawangan merekod harga mingguan dan melapor kenaikan melampau.', populariti: 64, nilai: 3 },
      { kod: 'banjir_kampung', tajuk: 'Pelan tindakan banjir dan pusat pemindahan kampung', penerangan: 'Menyediakan bot, bekalan makanan dan senarai rumah berisiko sebelum musim tengkujuh.', populariti: 68, nilai: 4 },
      { kod: 'wifi_komuniti', tajuk: 'Wi-Fi percuma di dewan dan perpustakaan desa', penerangan: 'Membantu pelajar dan peniaga kecil yang tiada akses internet di rumah.', populariti: 63, nilai: 3 },
      { kod: 'klinik_bergerak', tajuk: 'Klinik bergerak bulanan untuk warga emas dan OKU', penerangan: 'Pemeriksaan kesihatan asas tanpa perlu ke hospital daerah.', populariti: 66, nilai: 3 },
      { kod: 'tuisyen_percuma', tajuk: 'Kelas tuisyen percuma untuk calon SPM', penerangan: 'Guru sukarelawan membantu murid dari keluarga berpendapatan rendah.', populariti: 61, nilai: 3 },
      { kod: 'tutup_padang', tajuk: 'Tukar padang permainan kepada tapak parkir', penerangan: 'Menambah parkir tetapi kanak-kanak kehilangan tempat bermain.', populariti: 33, nilai: -3 },
      { kod: 'kebun_komuniti', tajuk: 'Buka kebun komuniti di tanah terbiar', penerangan: 'Penduduk menanam sayur bersama dan berkongsi hasil jualan.', populariti: 62, nilai: 3 },
      { kod: 'bengkel_ibu', tajuk: 'Bengkel kemahiran untuk ibu tunggal', penerangan: 'Kelas jahitan dan masakan supaya mereka boleh menjana pendapatan sendiri.', populariti: 65, nilai: 3 },
      { kod: 'rondaan_malam', tajuk: 'Hidupkan semula rondaan malam', penerangan: 'Sukarelawan bergilir meronda selepas beberapa kes pecah rumah.', populariti: 61, nilai: 2 },
      { kod: 'bas_sekolah', tajuk: 'Tambah bas sekolah untuk kawasan pedalaman', penerangan: 'Murid menunggu terlalu lama dan ada yang ponteng.', populariti: 67, nilai: 4 },
      { kod: 'tabung_kecemasan', tajuk: 'Wujudkan tabung kecemasan cawangan', penerangan: 'Bantuan segera untuk ahli yang ditimpa kebakaran atau kematian.', populariti: 69, nilai: 3 },
      { kod: 'pusat_kitar', tajuk: 'Pusat kitar semula di setiap taman', penerangan: 'Hasil jualan barang kitar semula disalurkan kepada aktiviti belia.', populariti: 58, nilai: 2 },
      { kod: 'larang_konsert', tajuk: 'Larang semua konsert belia di kawasan ini', penerangan: 'Cadangan yang memecahkan pendapat antara ahli lama dengan ahli muda.', populariti: 34, nilai: -2 },
      { kod: 'jual_dewan', tajuk: 'Sewakan dewan cawangan kepada syarikat luar', penerangan: 'Menambah dana, tetapi penduduk hilang tempat bermesyuarat.', populariti: 31, nilai: -3 }   // v14.58
    ],
    bahagian: [
      { kod: 'calon_muda',      tajuk: 'Tampilkan calon muda untuk kerusi PRU bahagian', penerangan: 'Memberi ruang kepada pemimpin muda yang aktif di peringkat cawangan.', populariti: 55, nilai: 4 },
      { kod: 'kerusi_adil',     tajuk: 'Tuntut rundingan agihan kerusi PRU yang adil dalam gabungan', penerangan: 'Bahagian mahu pendirian jelas mengenai agihan kerusi sebelum PRU.', populariti: 60, nilai: 2 },
      { kod: 'pusat_khidmat',   tajuk: 'Wujudkan pusat khidmat penduduk di setiap DUN', penerangan: 'Pusat khidmat tetap untuk aduan dan bantuan penduduk.', populariti: 68, nilai: 4 },
      { kod: 'jentera_cawangan', tajuk: 'Mantapkan jentera pilihan raya peringkat cawangan', penerangan: 'Latihan dan pemetaan pengundi dibuat lebih awal.', populariti: 64, nilai: 3 },
      { kod: 'calon_luar',      tajuk: 'Terima calon luar bahagian untuk kerusi DUN', penerangan: 'Calon dibawa dari luar walaupun ada pemimpin setempat.', populariti: 32, nilai: -3 },
      { kod: 'kempen_awal',     tajuk: 'Mulakan kempen PRU 18 bulan lebih awal', penerangan: 'Kempen awal berisiko meletihkan jentera dan membazir dana.', populariti: 40, nilai: -1 },
      { kod: 'perumahan_mampu', tajuk: 'Kuota rumah mampu milik dalam setiap projek baharu', penerangan: 'Pemaju diwajibkan menyediakan unit mampu milik untuk penduduk tempatan.', populariti: 63, nilai: 3 },
      { kod: 'tvet_daerah', tajuk: 'Pusat TVET di setiap daerah', penerangan: 'Latihan kemahiran teknikal dan vokasional dekat dengan rumah belia.', populariti: 62, nilai: 4 },
      { kod: 'tebatan_banjir', tajuk: 'Desak projek tebatan banjir disegerakan', penerangan: 'Kawasan rendah dilanda banjir hampir setiap tahun.', populariti: 67, nilai: 3 },
      { kod: 'bas_luar_bandar', tajuk: 'Laluan bas awam ke kawasan luar bandar', penerangan: 'Menghubungkan kampung dengan pekan, sekolah dan hospital.', populariti: 60, nilai: 3 },
      { kod: 'digital_jentera', tajuk: 'Pangkalan data pengundi digital untuk jentera', penerangan: 'Pemetaan pengundi menggunakan aplikasi, dengan latihan untuk petugas berusia.', populariti: 55, nilai: 2 },
      { kod: 'potong_peruntukan', tajuk: 'Potong peruntukan cawangan yang kurang aktif', penerangan: 'Peruntukan ditarik balik walaupun cawangan kecil bergantung kepadanya.', populariti: 35, nilai: -3 },
      { kod: 'calon_wanita', tajuk: 'Kuota calon wanita dalam senarai bahagian', penerangan: 'Sekurang-kurangnya satu nama wanita bagi setiap kerusi.', populariti: 57, nilai: 3 },
      { kod: 'audit_bahagian', tajuk: 'Audit kewangan bahagian setiap tahun', penerangan: 'Penyata dibentang kepada semua cawangan supaya ahli lebih yakin.', populariti: 63, nilai: 3 },
      { kod: 'pusat_digital', tajuk: 'Pusat latihan digital di setiap daerah', penerangan: 'Latihan jualan dalam talian untuk peniaga kecil dan suri rumah.', populariti: 61, nilai: 3 },
      { kod: 'hospital_daerah', tajuk: 'Naik taraf hospital daerah', penerangan: 'Menambah katil dan doktor pakar supaya pesakit tidak perlu ke bandar.', populariti: 70, nilai: 4 },
      { kod: 'tanah_waris', tajuk: 'Selesaikan isu tanah pusaka tertangguh', penerangan: 'Kaunter bergerak membantu waris mengemas kini geran tanah.', populariti: 59, nilai: 3 },
      { kod: 'sukan_daerah', tajuk: 'Kejohanan sukan antara cawangan', penerangan: 'Merapatkan ahli muda dan menarik ahli baharu.', populariti: 60, nilai: 2 },
      { kod: 'pecat_senyap', tajuk: 'Gantung ahli yang mengkritik pucuk pimpinan', penerangan: 'Dilihat sebagai cubaan menutup mulut ahli.', populariti: 29, nilai: -4 },
      { kod: 'mewah_mesyuarat', tajuk: 'Adakan mesyuarat di hotel mewah', penerangan: 'Kos tinggi ketika ramai ahli sedang berjimat.', populariti: 27, nilai: -3 }   // v14.58
    ],
    pau: [
      { kod: 'sara_hidup',      tajuk: 'Bantuan sara hidup bersasar untuk isi rumah berpendapatan rendah', penerangan: 'Bantuan diberi kepada kumpulan yang paling terkesan oleh kos sara hidup.', populariti: 70, nilai: 4 },
      { kod: 'latihan_teknikal', tajuk: 'Perluas biasiswa dan latihan teknikal untuk anak muda', penerangan: 'Menambah tempat latihan teknikal dan biasiswa di luar bandar.', populariti: 66, nilai: 4 },
      { kod: 'rumah_belia',     tajuk: 'Skim pemilikan rumah mampu milik untuk belia', penerangan: 'Skim pembiayaan dengan bayaran awal rendah untuk pembeli pertama.', populariti: 64, nilai: 3 },
      { kod: 'digital_luar',    tajuk: 'Pendigitalan perkhidmatan kerajaan di luar bandar', penerangan: 'Menambah akses internet dan kaunter digital di kawasan luar bandar.', populariti: 62, nilai: 3 },
      { kod: 'had_tempoh',      tajuk: 'Had tempoh memegang jawatan utama parti', penerangan: 'Pemegang jawatan utama dihadkan kepada dua penggal berturut-turut.', populariti: 45, nilai: 2 },
      { kod: 'cukai_baharu',    tajuk: 'Perkenalkan cukai baharu bagi menampung subsidi', penerangan: 'Cukai baharu dicadang untuk membiayai bantuan, dengan risiko bantahan awam.', populariti: 30, nilai: -3 },
      { kod: 'ekonomi_digital', tajuk: 'Pelan ekonomi digital untuk PKS', penerangan: 'Insentif pendigitalan dan latihan e-dagang untuk perniagaan kecil.', populariti: 60, nilai: 3 },
      { kod: 'keselamatan_siber', tajuk: 'Perkukuh keselamatan siber dan lawan penipuan dalam talian', penerangan: 'Undang-undang lebih tegas dan pusat aduan penipuan sehenti.', populariti: 65, nilai: 3 },
      { kod: 'tenaga_baharu', tajuk: 'Tenaga boleh baharu dan solar bumbung rakyat', penerangan: 'Rebat pemasangan panel solar untuk rumah dan masjid.', populariti: 58, nilai: 3 },
      { kod: 'kesihatan_mental_nasional', tajuk: 'Dasar kesihatan mental nasional', penerangan: 'Kaunselor di sekolah dan klinik kesihatan di setiap daerah.', populariti: 61, nilai: 3 },
      { kod: 'pengangkutan_awam', tajuk: 'Perluas pengangkutan awam bersepadu', penerangan: 'Rangkaian bas dan rel yang menghubungkan bandar kecil.', populariti: 62, nilai: 3 },
      { kod: 'kurang_subsidi', tajuk: 'Mansuhkan subsidi minyak secara menyeluruh', penerangan: 'Penjimatan besar untuk kerajaan tetapi kos hidup rakyat meningkat mendadak.', populariti: 25, nilai: -4 },
      { kod: 'makanan_negara', tajuk: 'Dasar keselamatan makanan negara', penerangan: 'Menambah pengeluaran beras, ayam dan sayur tempatan.', populariti: 68, nilai: 4 },
      { kod: 'caruman_gig', tajuk: 'Caruman wajib untuk pekerja gig', penerangan: 'Penghantar makanan dan pemandu e-panggilan mendapat perlindungan sosial.', populariti: 62, nilai: 3 },
      { kod: 'penjagaan_warga', tajuk: 'Pelan negara menua', penerangan: 'Pusat jagaan, elaun penjaga dan pekerjaan separuh masa untuk warga emas.', populariti: 64, nilai: 4 },
      { kod: 'dana_iklim', tajuk: 'Dana tindakan iklim dan banjir', penerangan: 'Peruntukan khas untuk kawasan yang berulang kali dilanda bencana.', populariti: 63, nilai: 3 },
      { kod: 'rasuah_politik', tajuk: 'Undang-undang pendanaan politik', penerangan: 'Semua sumbangan besar mesti diisytiharkan kepada umum.', populariti: 66, nilai: 4 },
      { kod: 'pengasuhan', tajuk: 'Pusat asuhan di tempat kerja', penerangan: 'Membantu ibu bapa kekal bekerja selepas mempunyai anak.', populariti: 65, nilai: 3 },
      { kod: 'kerja_empat', tajuk: 'Percubaan kerja empat hari seminggu', penerangan: 'Ada yang menyokong, ada majikan yang bimbang kos meningkat.', populariti: 49, nilai: 1 },
      { kod: 'gaji_wakil', tajuk: 'Naikkan elaun semua pemimpin parti', penerangan: 'Sukar dipertahankan ketika kos hidup meningkat.', populariti: 22, nilai: -4 }   // v14.58
    ],
    /* v6.0: usul isu golongan bagi Mesyuarat Sayap. Setiap sayap membincangkan isu kumpulannya sendiri. */
    sayap_cawangan_pemuda: [
      { kod: 'kerja_siswazah',  tajuk: 'Skim penempatan kerja dan gaji permulaan siswazah', penerangan: 'Siswazah muda sukar mendapat pekerjaan setimpal. Sayap mahu skim penempatan dengan gaji permulaan yang adil.', populariti: 70, nilai: 4 },
      { kod: 'rumah_pertama',   tajuk: 'Pembiayaan rumah pertama dengan bayaran muka rendah', penerangan: 'Belia berpendapatan sederhana gagal memiliki rumah pertama akibat harga dan syarat pembiayaan.', populariti: 66, nilai: 3 },
      { kod: 'kemahiran_gig',   tajuk: 'Latihan kemahiran digital dan perlindungan pekerja gig', penerangan: 'Ramai belia bergantung kepada kerja gig tanpa caruman dan perlindungan.', populariti: 64, nilai: 3 },
      { kod: 'dana_usahawan_belia', tajuk: 'Dana pemula untuk usahawan belia', penerangan: 'Modal kecil dan bimbingan untuk belia yang mahu memulakan perniagaan.', populariti: 62, nilai: 3 },
      { kod: 'had_umur_pemuda', tajuk: 'Turunkan had umur keahlian Pemuda kepada 35 tahun', penerangan: 'Cadangan yang mengasingkan ramai ahli yang kini berusia 36 hingga 40 tahun.', populariti: 28, nilai: -3 },
      { kod: 'yuran_program',   tajuk: 'Kenakan yuran lebih tinggi untuk program Pemuda', penerangan: 'Yuran dinaikkan bagi menampung kos, walaupun ramai ahli belum bekerja tetap.', populariti: 33, nilai: -2 }
    ],
    sayap_cawangan_puteri: [
      { kod: 'keselamatan_muda', tajuk: 'Keselamatan dan pencegahan gangguan di tempat kerja dan kampus', penerangan: 'Ahli Puteri mahu saluran aduan yang selamat dan tindakan tegas terhadap gangguan.', populariti: 70, nilai: 4 },
      { kod: 'gaji_setara',     tajuk: 'Perjuangkan gaji dan peluang kerjaya yang setara', penerangan: 'Perempuan muda sering terlepas kenaikan pangkat dan gaji yang sama dengan rakan lelaki.', populariti: 66, nilai: 3 },
      { kod: 'geran_usahawan_puteri', tajuk: 'Geran perniagaan kecil untuk usahawan muda perempuan', penerangan: 'Menyediakan modal permulaan dan latihan untuk usahawan perempuan muda.', populariti: 64, nilai: 3 },
      { kod: 'kesihatan_mental', tajuk: 'Program kesihatan mental dan sokongan rakan sebaya', penerangan: 'Tekanan kerja dan buli siber menjejaskan ramai perempuan muda.', populariti: 60, nilai: 3 },
      { kod: 'kurang_rangkaian', tajuk: 'Kurangkan peruntukan program rangkaian Puteri', penerangan: 'Peruntukan dikurangkan walaupun program rangkaian menjadi nadi sayap.', populariti: 30, nilai: -2 },
      { kod: 'wajib_hadir',     tajuk: 'Wajibkan kehadiran semua aktiviti sayap', penerangan: 'Ahli yang bekerja dan belajar merungut tidak mampu hadir semua program.', populariti: 32, nilai: -2 }
    ],
    sayap_cawangan_wanita: [
      { kod: 'jagaan_warga',    tajuk: 'Pusat jagaan harian dan elaun penjaga warga emas', penerangan: 'Ramai wanita menjaga ibu bapa dan mentua tanpa sokongan kewangan atau kemudahan jagaan.', populariti: 70, nilai: 4 },
      { kod: 'harga_dapur',     tajuk: 'Kawalan harga barang keperluan dapur', penerangan: 'Kos makanan isi rumah naik dan ibu rumah tangga menanggung bebannya.', populariti: 68, nilai: 4 },
      { kod: 'saringan_wanita', tajuk: 'Saringan kesihatan wanita percuma (payudara dan serviks)', penerangan: 'Saringan awal menyelamatkan nyawa tetapi kosnya membebankan golongan berpendapatan rendah.', populariti: 66, nilai: 3 },
      { kod: 'ibu_tunggal',     tajuk: 'Bantuan modal dan latihan untuk ibu tunggal', penerangan: 'Ibu tunggal memerlukan modal kecil dan kemahiran untuk menjana pendapatan sendiri.', populariti: 64, nilai: 3 },
      { kod: 'kurang_taska',    tajuk: 'Kurangkan subsidi tadika dan taska komuniti', penerangan: 'Subsidi dikurangkan bagi menjimatkan peruntukan, walaupun ibu bekerja bergantung kepadanya.', populariti: 28, nilai: -3 },
      { kod: 'caj_klinik',      tajuk: 'Naikkan caj klinik komuniti', penerangan: 'Caj dinaikkan bagi menampung kos, tetapi warga emas dan isi rumah miskin terkesan.', populariti: 30, nilai: -3 }
    ],
    sayap_bahagian_pemuda: [
      { kod: 'bhg_pemuda_latihan', tajuk: 'Pusat latihan kemahiran belia di setiap DUN', penerangan: 'Bahagian diminta menaja pusat latihan kemahiran untuk belia menganggur di kawasan DUN.', populariti: 68, nilai: 3 },
      { kod: 'bhg_pemuda_calon', tajuk: 'Beri kuota calon muda dalam senarai calon PRU', penerangan: 'Pemuda mahu sekurang-kurangnya satu pertiga calon bahagian terdiri daripada belia.', populariti: 64, nilai: 4 },
      { kod: 'bhg_pemuda_sukan', tajuk: 'Dana tetap sukan dan kerja sukarela belia', penerangan: 'Peruntukan tahunan bahagian bagi program sukan dan khidmat komuniti belia.', populariti: 60, nilai: 2 },
      { kod: 'bhg_pemuda_skim_rumah', tajuk: 'Skim sewa-beli rumah belia di kawasan bahagian', penerangan: 'Bahagian mendesak kerajaan negeri menyediakan rumah mampu milik untuk belia.', populariti: 66, nilai: 3 },
      { kod: 'bhg_pemuda_potong', tajuk: 'Potong peruntukan aktiviti Pemuda bahagian', penerangan: 'Peruntukan dikurangkan bagi menampung kos jentera pilihan raya.', populariti: 27, nilai: -3 }
    ],
    sayap_bahagian_puteri: [
      { kod: 'bhg_puteri_selamat', tajuk: 'Pusat aduan dan bantuan guaman percuma untuk perempuan muda', penerangan: 'Bahagian menyediakan kaunter aduan gangguan dan bantuan guaman asas.', populariti: 68, nilai: 3 },
      { kod: 'bhg_puteri_calon', tajuk: 'Kuota calon perempuan muda dalam pilihan raya', penerangan: 'Puteri mahu wakil perempuan muda dalam senarai calon bahagian.', populariti: 63, nilai: 4 },
      { kod: 'bhg_puteri_biasiswa', tajuk: 'Dana latihan kerjaya dan mentor untuk Puteri', penerangan: 'Program mentor dengan pemimpin wanita untuk perempuan muda bekerjaya.', populariti: 61, nilai: 3 },
      { kod: 'bhg_puteri_ruang', tajuk: 'Ruang kerja bersama dan taska di pejabat bahagian', penerangan: 'Menyediakan ruang yang mesra keluarga untuk ahli yang bekerja.', populariti: 58, nilai: 2 },
      { kod: 'bhg_puteri_hapus', tajuk: 'Hapuskan jawatankuasa kebajikan Puteri bahagian', penerangan: 'Jawatankuasa dibubarkan bagi menjimatkan kos pentadbiran.', populariti: 26, nilai: -3 }
    ],
    sayap_bahagian_wanita: [
      { kod: 'bhg_wanita_klinik', tajuk: 'Klinik bergerak untuk warga emas dan ibu mengandung', penerangan: 'Bahagian menaja klinik bergerak ke kampung dan taman perumahan.', populariti: 69, nilai: 3 },
      { kod: 'bhg_wanita_bantuan', tajuk: 'Dana kecemasan isi rumah untuk ibu tunggal', penerangan: 'Tabung bantuan segera bagi ibu tunggal dan isi rumah berpendapatan rendah.', populariti: 66, nilai: 3 },
      { kod: 'bhg_wanita_calon', tajuk: 'Kuota calon wanita dalam senarai calon bahagian', penerangan: 'Wanita mahu lebih ramai calon wanita bagi kerusi DUN dan Parlimen.', populariti: 62, nilai: 4 },
      { kod: 'bhg_wanita_koperasi', tajuk: 'Koperasi dan pasar mini usahawan wanita', penerangan: 'Menyediakan tapak niaga dan koperasi untuk usahawan mikro wanita.', populariti: 60, nilai: 2 },
      { kod: 'bhg_wanita_yuran', tajuk: 'Naikkan yuran keahlian Wanita bahagian', penerangan: 'Yuran dinaikkan walaupun ramai ahli warga emas berpendapatan tetap.', populariti: 25, nilai: -3 }
    ],
    sayap_pau_pemuda: [
      { kod: 'pau_pemuda_gaji', tajuk: 'Gaji minimum belia dan skim latihan industri kebangsaan', penerangan: 'Pemuda membawa usul dasar gaji permulaan dan latihan industri ke peringkat nasional.', populariti: 70, nilai: 4 },
      { kod: 'pau_pemuda_umur', tajuk: 'Turunkan umur layak mengundi dan bertanding', penerangan: 'Belia mahu penyertaan politik yang lebih awal.', populariti: 55, nilai: 3 },
      { kod: 'pau_pemuda_digital', tajuk: 'Dasar ekonomi digital dan perlindungan pekerja gig', penerangan: 'Dasar nasional bagi caruman dan perlindungan sosial pekerja gig.', populariti: 66, nilai: 3 },
      { kod: 'pau_pemuda_perumahan', tajuk: 'Dasar perumahan belia kebangsaan', penerangan: 'Pembiayaan dan bayaran muka rendah bagi pembeli rumah pertama.', populariti: 65, nilai: 3 },
      { kod: 'pau_pemuda_hadkan', tajuk: 'Hadkan jawatan Pemuda kepada mereka di bawah 30 tahun', penerangan: 'Usul yang menyingkirkan ramai pemimpin Pemuda yang sedia ada.', populariti: 24, nilai: -4 }
    ],
    sayap_pau_puteri: [
      { kod: 'pau_puteri_undang', tajuk: 'Akta anti-gangguan yang lebih tegas', penerangan: 'Puteri membawa usul pindaan undang-undang gangguan ke peringkat nasional.', populariti: 70, nilai: 4 },
      { kod: 'pau_puteri_gaji', tajuk: 'Dasar gaji setara dan cuti keluarga', penerangan: 'Dasar nasional bagi pembayaran setara dan cuti keluarga yang adil.', populariti: 66, nilai: 3 },
      { kod: 'pau_puteri_usahawan', tajuk: 'Dana usahawan perempuan muda kebangsaan', penerangan: 'Dana pembiayaan mudah untuk usahawan perempuan muda.', populariti: 63, nilai: 3 },
      { kod: 'pau_puteri_mental', tajuk: 'Perkhidmatan kesihatan mental dalam sistem awam', penerangan: 'Kaunseling dan sokongan kesihatan mental di klinik kerajaan.', populariti: 64, nilai: 3 },
      { kod: 'pau_puteri_kuota', tajuk: 'Kurangkan kuota sayap Puteri dalam MKT', penerangan: 'Usul yang melemahkan perwakilan sayap Puteri dalam Majlis Kerja Tertinggi.', populariti: 22, nilai: -4 }
    ],
    sayap_pau_wanita: [
      { kod: 'pau_wanita_penjaga', tajuk: 'Elaun penjaga dan skim jagaan warga emas nasional', penerangan: 'Wanita membawa usul bantuan penjaga keluarga ke peringkat nasional.', populariti: 70, nilai: 4 },
      { kod: 'pau_wanita_harga', tajuk: 'Kawalan harga barang asas dan subsidi dapur', penerangan: 'Dasar nasional bagi mengawal kos sara hidup isi rumah.', populariti: 67, nilai: 3 },
      { kod: 'pau_wanita_saringan', tajuk: 'Saringan kesihatan wanita percuma peringkat nasional', penerangan: 'Saringan kanser payudara dan serviks percuma untuk semua wanita.', populariti: 65, nilai: 3 },
      { kod: 'pau_wanita_taska', tajuk: 'Subsidi taska dan tadika komuniti nasional', penerangan: 'Mengurangkan beban penjagaan anak bagi ibu bekerja.', populariti: 62, nilai: 3 },
      { kod: 'pau_wanita_cukai', tajuk: 'Kenakan cukai tambahan ke atas barang keperluan wanita', penerangan: 'Cukai dikenakan bagi menambah hasil negara, tetapi membebankan isi rumah.', populariti: 20, nilai: -4 }
    ]
  };

  var TEMA_UCAPAN = ['Perpaduan dan Pembangunan', 'Ekonomi Rakyat', 'Kesinambungan dan Pembaharuan', 'Parti Dekat dengan Akar Umbi'];
  /* v13.60 (audit enjin mesyuarat Fasa 1, mockup dipersetujui): usul dan tema Ucapan Dasar ikut komuniti parti. Usul parti diutamakan (maks 2), baki daripada kolam umum. */
  var KOLAM_PARTI = {
    MCA: {
      cawangan: [
        { kod: 'mca_sjkc', tajuk: 'Peruntukan baik pulih sekolah jenis kebangsaan Cina di kawasan ini', penerangan: 'Bangunan SJK(C) setempat usang dan memerlukan peruntukan segera.', populariti: 72, nilai: 4 },
        { kod: 'mca_penjaja', tajuk: 'Tapak niaga dan lesen penjaja yang lebih mudah', penerangan: 'Penjaja dan peniaga kecil mahu proses lesen pihak berkuasa tempatan dipermudah.', populariti: 66, nilai: 3 },
        { kod: 'mca_rukun', tajuk: 'Rondaan rukun tetangga di taman perumahan', penerangan: 'Kes pecah rumah meningkat; penduduk mahu rondaan bersama polis.', populariti: 63, nilai: 3 }
      ],
      bahagian: [
        { kod: 'mca_uec', tajuk: 'Desak pengiktirafan Sijil UEC secara berperingkat', penerangan: 'Bahagian mahu MCA membawa isu pengiktirafan UEC ke peringkat kerajaan.', populariti: 68, nilai: 3 },
        { kod: 'mca_pks', tajuk: 'Geran digital dan pinjaman mudah untuk PKS', penerangan: 'Perniagaan kecil keluarga terjejas oleh kos operasi dan persaingan dalam talian.', populariti: 65, nilai: 3 },
        { kod: 'mca_kerusi_bn', tajuk: 'Tuntut kerusi tradisional MCA dikembalikan dalam BN', penerangan: 'Bahagian mahu kerusi majoriti campuran diserahkan semula kepada calon MCA.', populariti: 60, nilai: 2 }
      ],
      pau: [
        { kod: 'mca_pendidikan', tajuk: 'Dasar pendidikan yang adil untuk sekolah vernakular', penerangan: 'Peruntukan tetap tahunan untuk SJK(C) dan sekolah menengah persendirian Cina.', populariti: 70, nilai: 4 },
        { kod: 'mca_ekonomi', tajuk: 'Pelan pemulihan ekonomi PKS dan peniaga Cina', penerangan: 'Insentif cukai dan pembiayaan bagi perniagaan kecil dan sederhana.', populariti: 66, nilai: 3 },
        { kod: 'mca_suara', tajuk: 'Kukuhkan suara MCA dalam kerajaan dan BN', penerangan: 'MCA mahu jawatan kabinet dan kerusi yang setimpal dengan sokongannya.', populariti: 62, nilai: 2 }
      ]
    },
    MIC: {
      cawangan: [
        { kod: 'mic_sjkt', tajuk: 'Bantuan peralatan dan pengangkutan murid sekolah Tamil', penerangan: 'Murid SJK(T) setempat kekurangan peralatan dan bas sekolah.', populariti: 72, nilai: 4 },
        { kod: 'mic_dokumen', tajuk: 'Klinik bantuan dokumen kerakyatan dan MyKad', penerangan: 'Ramai keluarga masih tidak mempunyai dokumen pengenalan yang lengkap.', populariti: 68, nilai: 4 },
        { kod: 'mic_kuil', tajuk: 'Tanah tetap untuk kuil dan tanah perkuburan', penerangan: 'Kuil kecil di kawasan ini berdepan notis pindah tanpa tapak ganti.', populariti: 64, nilai: 3 }
      ],
      bahagian: [
        { kod: 'mic_tvet', tajuk: 'Kuota latihan TVET untuk belia India', penerangan: 'Bahagian mahu tempat latihan teknikal dikhaskan untuk belia India B40.', populariti: 67, nilai: 3 },
        { kod: 'mic_usahawan', tajuk: 'Dana usahawan India melalui agensi kerajaan', penerangan: 'Usahawan kecil sukar mendapat pembiayaan tanpa cagaran.', populariti: 63, nilai: 3 },
        { kod: 'mic_kerusi_bn', tajuk: 'Kembalikan kerusi tradisional MIC dalam BN', penerangan: 'Bahagian mahu MIC bertanding semula di kerusi bercampur yang pernah dimenanginya.', populariti: 60, nilai: 2 }
      ],
      pau: [
        { kod: 'mic_pelan', tajuk: 'Pelan tindakan ekonomi masyarakat India', penerangan: 'Sasaran pemilikan ekuiti, pekerjaan dan pendidikan yang boleh diukur.', populariti: 70, nilai: 4 },
        { kod: 'mic_tamil', tajuk: 'Naik taraf semua sekolah Tamil separa bantuan', penerangan: 'Sekolah Tamil separa bantuan memerlukan status bantuan penuh.', populariti: 67, nilai: 3 },
        { kod: 'mic_kerakyatan', tajuk: 'Selesaikan isu kerakyatan tertunggak', penerangan: 'MIC mahu pasukan khas menyelesaikan permohonan kerakyatan yang lama tertangguh.', populariti: 64, nilai: 3 }
      ]
    },
    PPP: {
      cawangan: [
        { kod: 'ppp_ppr', tajuk: 'Penyelenggaraan rumah PPR dan flat kos rendah', penerangan: 'Lif rosak dan sampah tidak dikutip di blok kediaman kos rendah.', populariti: 68, nilai: 3 },
        { kod: 'ppp_sara', tajuk: 'Bantuan sara hidup tanpa mengira kaum untuk B40', penerangan: 'Keluarga B40 bandar daripada semua kaum memerlukan bantuan bersasar.', populariti: 66, nilai: 3 }
      ],
      bahagian: [
        { kod: 'ppp_graduan', tajuk: 'Program penempatan kerja graduan bandar', penerangan: 'Graduan muda berbilang kaum sukar mendapat pekerjaan setimpal.', populariti: 64, nilai: 3 },
        { kod: 'ppp_kerusi', tajuk: 'Tuntut satu kerusi untuk PPP dalam rundingan BN', penerangan: 'Bahagian mahu PPP diberi peluang bertanding di kawasan bercampur.', populariti: 58, nilai: 2 }
      ],
      pau: [
        { kod: 'ppp_majmuk', tajuk: 'Politik berbilang kaum sebagai teras BN', penerangan: 'PPP mahu BN kembali kepada perkongsian kuasa berbilang kaum yang sebenar.', populariti: 66, nilai: 3 },
        { kod: 'ppp_rumah', tajuk: 'Rumah mampu milik bandar untuk semua kaum', penerangan: 'Skim perumahan bandar yang terbuka kepada semua isi rumah berpendapatan rendah.', populariti: 64, nilai: 3 }
      ]
    },
    PKR: {
      cawangan: [
        { kod: 'pkr_aduan', tajuk: 'Pusat aduan rakyat di setiap Ranting', penerangan: 'Penduduk mahu saluran aduan tetap untuk masalah jalan, sampah dan bantuan.', populariti: 66, nilai: 3 },
        { kod: 'pkr_gaji', tajuk: 'Desak gaji wajar untuk pekerja tempatan', penerangan: 'Pekerja kilang dan perkhidmatan di kawasan ini bergaji rendah.', populariti: 64, nilai: 3 }
      ],
      bahagian: [
        { kod: 'pkr_rasuah', tajuk: 'Perangi rasuah dan salah guna kuasa di peringkat negeri', penerangan: 'Cabang mahu siasatan telus terhadap projek yang dipertikaikan.', populariti: 68, nilai: 4 },
        { kod: 'pkr_anak_muda', tajuk: 'Beri ruang anak muda dalam senarai calon', penerangan: 'AMK mahu lebih ramai calon muda dalam pilihan raya akan datang.', populariti: 62, nilai: 3 }
      ],
      pau: [
        { kod: 'pkr_reformasi', tajuk: 'Teruskan reformasi institusi: had tempoh Perdana Menteri', penerangan: 'Kongres mendesak had dua penggal bagi jawatan Perdana Menteri.', populariti: 66, nilai: 3 },
        { kod: 'pkr_sara', tajuk: 'Tangani kos sara hidup dan subsidi bersasar', penerangan: 'Subsidi diberi kepada yang memerlukan, tanpa membebankan rakyat.', populariti: 64, nilai: 3 },
        { kod: 'pkr_kehakiman', tajuk: 'Pemisahan kuasa Peguam Negara dan Pendakwa Raya', penerangan: 'Kongres mahu peranan pendakwaan diasingkan daripada penasihat kerajaan.', populariti: 60, nilai: 3 }
      ]
    },
    DAP: {
      cawangan: [
        { kod: 'dap_bas', tajuk: 'Laluan bas awam ke taman perumahan', penerangan: 'Penduduk bergantung kepada kereta kerana tiada bas awam yang kerap.', populariti: 66, nilai: 3 },
        { kod: 'dap_banjir_kilat', tajuk: 'Atasi banjir kilat di kawasan bandar', penerangan: 'Longkang tersumbat menyebabkan banjir kilat setiap kali hujan lebat.', populariti: 68, nilai: 3 }
      ],
      bahagian: [
        { kod: 'dap_telus', tajuk: 'Ketelusan perolehan kerajaan tempatan', penerangan: 'JPKP mahu tender majlis tempatan diumumkan secara terbuka.', populariti: 66, nilai: 4 },
        { kod: 'dap_pbt', tajuk: 'Pilihan raya kerajaan tempatan', penerangan: 'Ahli majlis tempatan dipilih rakyat, bukan dilantik.', populariti: 58, nilai: 3 }
      ],
      pau: [
        { kod: 'dap_peluang', tajuk: 'Pendidikan dan peluang sama rata untuk semua', penerangan: 'Kemasukan universiti dan biasiswa berasaskan merit dan keperluan.', populariti: 66, nilai: 3 },
        { kod: 'dap_integriti', tajuk: 'Integriti dan kecekapan dalam kerajaan', penerangan: 'Akta pembiayaan politik dan pengisytiharan harta wakil rakyat.', populariti: 64, nilai: 4 },
        { kod: 'dap_transit', tajuk: 'Pengangkutan awam bandar yang bersepadu', penerangan: 'Sistem rel dan bas bersepadu untuk bandar-bandar utama.', populariti: 62, nilai: 3 }
      ]
    },
    AMANAH: {
      cawangan: [
        { kod: 'amanah_masjid', tajuk: 'Tadbir urus masjid dan surau yang inklusif', penerangan: 'Ahli kariah mahu masjid terbuka untuk program masyarakat dan anak muda.', populariti: 66, nilai: 3 },
        { kod: 'amanah_kebajikan', tajuk: 'Tabung kebajikan untuk keluarga miskin bandar', penerangan: 'Keluarga B40 memerlukan bantuan makanan dan yuran sekolah.', populariti: 68, nilai: 3 }
      ],
      bahagian: [
        { kod: 'amanah_dakwah', tajuk: 'Dakwah rahmah kepada masyarakat berbilang kaum', penerangan: 'Kawasan mahu program dialog dan kebajikan bersama masyarakat bukan Islam.', populariti: 60, nilai: 3 },
        { kod: 'amanah_ph', tajuk: 'Kukuhkan jentera bersama PH di kerusi Melayu', penerangan: 'Amanah perlu menawan pengundi Melayu bersama PKR dan DAP.', populariti: 62, nilai: 3 }
      ],
      pau: [
        { kod: 'amanah_rahmah', tajuk: 'Islam rahmah dan progresif sebagai dasar negara', penerangan: 'Konvensyen mendukung pendekatan Islam yang adil, inklusif dan sederhana.', populariti: 64, nilai: 3 },
        { kod: 'amanah_keadilan', tajuk: 'Keadilan sosial: gaji wajar dan perumahan rakyat', penerangan: 'Konvensyen mendesak dasar gaji wajar dan rumah mampu milik.', populariti: 66, nilai: 3 }
      ]
    },
    BERSATU: {                                                                      // v13.89: isu simulasi BERSATU (ANDAIAN)
      cawangan: [
        { kod: 'bersatu_ahli', tajuk: 'Kempen tambah ahli baharu di daerah mengundi', penerangan: 'Cawangan perlu menarik pengundi muda Melayu menyertai parti.', populariti: 64, nilai: 3 },
        { kod: 'bersatu_kebajikan', tajuk: 'Bantuan kebajikan untuk keluarga B40', penerangan: 'Penduduk meminta bantuan makanan dan yuran sekolah.', populariti: 66, nilai: 3 }
      ],
      bahagian: [
        { kod: 'bersatu_pn', tajuk: 'Kukuhkan jentera bersama PAS di kerusi campuran', penerangan: 'Bahagian mahu persefahaman agihan kerusi PN lebih awal.', populariti: 62, nilai: 3 },
        { kod: 'bersatu_armada', tajuk: 'Program kepimpinan Armada dan Srikandi Muda', penerangan: 'Anak muda mahu latihan kepimpinan dan keusahawanan.', populariti: 60, nilai: 3 }
      ],
      pau: [
        { kod: 'bersatu_rasuah', tajuk: 'Membasmi rasuah dan salah guna kuasa', penerangan: 'Perhimpunan Agung menegaskan cogan perjuangan parti (Mukadimah).', populariti: 66, nilai: 4 },
        { kod: 'bersatu_ekonomi', tajuk: 'Ekonomi mapan dan kos sara hidup', penerangan: 'Perhimpunan Agung mendesak dasar harga barang dan pekerjaan.', populariti: 64, nilai: 3 }
      ]
    },
    BERJASA: {
      cawangan: [{ kod: 'bj_fardu', tajuk: 'Kelas fardu ain dan tahfiz untuk anak-anak', penerangan: 'Ibu bapa mahu kelas agama yang tetap di kawasan ini.', populariti: 70, nilai: 3 }],
      bahagian: [{ kod: 'bj_ekonomi', tajuk: 'Ekonomi Islam untuk peniaga kecil', penerangan: 'Pembiayaan patuh syariah dan koperasi untuk peniaga kecil Melayu.', populariti: 64, nilai: 3 }],
      pau: [{ kod: 'bj_dasar', tajuk: 'Islam sebagai teras dasar negara', penerangan: 'Muktamar mendesak nilai Islam diterapkan dalam dasar awam.', populariti: 66, nilai: 3 }, { kod: 'bj_ummah', tajuk: 'Kerjasama ummah dalam PN dan GTA', penerangan: 'BERJASA mahu kerjasama parti Islam dan Melayu diperkukuh.', populariti: 62, nilai: 3 }]
    },
    PSENDIRI: {   // v16.11
      cawangan: [{ kod: 'ps_dengar', tajuk: 'Pusat khidmat rakyat di setiap Cawangan', penerangan: 'Ahli baharu mahu parti hadir setiap hari, bukan hanya semasa pilihan raya.', populariti: 68, nilai: 3 }],
      bahagian: [{ kod: 'ps_calon', tajuk: 'Calon muda dan bersih untuk PRU', penerangan: 'Bahagian mahu calon baharu yang dikenali penduduk setempat.', populariti: 66, nilai: 3 }],
      pau: [{ kod: 'ps_hala', tajuk: 'Hala tuju parti lima tahun akan datang', penerangan: 'Perwakilan membahaskan dasar utama dan sasaran kerusi parti.', populariti: 66, nilai: 3 }]
    },
    PEJUANG: {   // v16.17 (ANDAIAN)
      cawangan: [{ kod: 'pj_ahli', tajuk: 'Tambah ahli Cawangan sebelum PRU', penerangan: 'Cawangan mahu mendaftar ahli baharu di setiap kampung dan taman.', populariti: 64, nilai: 3 }, { kod: 'pj_harga', tajuk: 'Kawal harga barang keperluan', penerangan: 'Penduduk mengadu harga ayam dan sayur naik lagi.', populariti: 68, nilai: 3 }],
      bahagian: [{ kod: 'pj_kuota', tajuk: 'Tuntut kerusi yang munasabah dalam PN', penerangan: 'Bahagian mahu rundingan kerusi selesai awal.', populariti: 62, nilai: 3 }, { kod: 'pj_padi', tajuk: 'Naikkan subsidi untuk pesawah', penerangan: 'Pesawah menghadapi kos baja dan racun yang tinggi.', populariti: 66, nilai: 3 }],
      pau: [{ kod: 'pj_rasuah', tajuk: 'Tolak rasuah dalam semua peringkat kerajaan', penerangan: 'Perwakilan mahu calon parti mengisytiharkan harta.', populariti: 70, nilai: 3 }, { kod: 'pj_pn', tajuk: 'Kekalkan kerjasama dengan PN', penerangan: 'Perwakilan menilai hubungan parti kecil dengan parti utama PN.', populariti: 58, nilai: 3 }, { kod: 'pj_muda', tajuk: 'Lebih banyak calon daripada Pejuang Muda', penerangan: 'Perwakilan mahu barisan pelapis diberi peluang.', populariti: 60, nilai: 3 }]
    },
    MUDA: {   // v16.16 (ANDAIAN)
      bahagian: [{ kod: 'mu_bas', tajuk: 'Tambah kekerapan bas dan tren di kawasan ini', penerangan: 'Ahli mengumpul tandatangan penumpang dan pelajar.', populariti: 66, nilai: 3 }, { kod: 'mu_sewa', tajuk: 'Bantu anak muda menyewa rumah pertama', penerangan: 'Bahagian mahu garis panduan sewa yang adil untuk pekerja baharu.', populariti: 68, nilai: 3 }],
      pau: [{ kod: 'mu_gaji', tajuk: 'Gaji permulaan yang setimpal untuk graduan', penerangan: 'Perwakilan mahu parti mengemukakan pelan gaji dan latihan kerja.', populariti: 70, nilai: 3 }, { kod: 'mu_dana', tajuk: 'Undang-undang pembiayaan politik yang telus', penerangan: 'Perwakilan mahu semua derma politik diumumkan.', populariti: 67, nilai: 3 }, { kod: 'mu_blok', tajuk: 'Kekalkan kerjasama Blok Progresif', penerangan: 'Perwakilan menilai pembahagian kerusi dengan PSM.', populariti: 55, nilai: 3 }]
    },
    BERSAMA: {   // v16.15 (ANDAIAN)
      pau: [{ kod: 'bs_kos', tajuk: 'Turunkan kos sara hidup di bandar', penerangan: 'Ahli muda mahu gaji, sewa rumah dan pengangkutan awam menjadi keutamaan parti.', populariti: 68, nilai: 3 }, { kod: 'bs_calon', tajuk: 'Tujuh daripada sepuluh calon bawah 50 tahun', penerangan: 'Konvensyen menilai sasaran calon muda dan lebih ramai calon wanita.', populariti: 66, nilai: 3 }, { kod: 'bs_urus', tajuk: 'Isytihar harta semua wakil rakyat', penerangan: 'Ahli mahu semua calon dan wakil rakyat parti mengisytiharkan harta.', populariti: 70, nilai: 3 }]
    },
    PSM: {   // v14.96 (ANDAIAN)
      cawangan: [{ kod: 'psm_gaji', tajuk: 'Gaji minimum dan hak pekerja kilang', penerangan: 'Pekerja di kawasan ini mahu gaji minimum dikuatkuasakan dan kesatuan sekerja dihormati.', populariti: 68, nilai: 3 }],
      bahagian: [{ kod: 'psm_rumah', tajuk: 'Perumahan untuk peneroka bandar dan pekerja ladang', penerangan: 'Penduduk yang diusir mahu rumah ganti dan pampasan yang adil.', populariti: 66, nilai: 3 }],
      pau: [{ kod: 'psm_kuasa3', tajuk: 'Bina Kuasa Ketiga bersama parti kecil kiri', penerangan: 'Kongres Nasional membincangkan pakatan pilihan raya di luar BN, PH dan PN.', populariti: 62, nilai: 3 }, { kod: 'psm_iklim', tajuk: 'Keadilan iklim dan alam sekitar', penerangan: 'Kongres mendesak dasar iklim yang melindungi rakyat miskin.', populariti: 60, nilai: 3 }]
    },
    WARISAN: {
      cawangan: [{ kod: 'wr_air', tajuk: 'Air dan jalan untuk kampung luar bandar', penerangan: 'Penduduk masih bergantung kepada air tangki dan jalan tanah.', populariti: 68, nilai: 3 }],
      bahagian: [{ kod: 'wr_kerja', tajuk: 'Peluang kerja untuk anak muda Sabah', penerangan: 'Bahagian mahu pelaburan yang membuka peluang kerja tempatan.', populariti: 66, nilai: 3 }, { kod: 'wr_semenanjung', tajuk: 'Kembangkan Warisan di Semenanjung', penerangan: 'Bahagian mahu Warisan membuka lebih banyak cawangan di Semenanjung.', populariti: 58, nilai: 2 }],
      pau: [{ kod: 'wr_perpaduan', tajuk: 'Parti milik semua kaum', penerangan: 'Warisan memperjuangkan perpaduan tanpa mengira kaum dan agama.', populariti: 66, nilai: 3 }]
    },
    GAGASAN: {
      cawangan: [{ kod: 'gag_air', tajuk: 'Bekalan air dan elektrik yang stabil di Sabah', penerangan: 'Gangguan air dan elektrik masih kerap di kawasan ini.', populariti: 70, nilai: 4 }],
      bahagian: [{ kod: 'gag_kerja', tajuk: 'Utamakan anak Sabah dalam peluang pekerjaan', penerangan: 'Belia Sabah terpaksa berhijrah ke Semenanjung untuk bekerja.', populariti: 66, nilai: 3 }],
      pau: [{ kod: 'gag_40', tajuk: 'Tuntut 40% hasil persekutuan dari Sabah (MA63)', penerangan: 'Perhimpunan mendesak hak 40% hasil dibayar kepada Sabah.', populariti: 72, nilai: 4 }]
    },
    PBS: {
      cawangan: [{ kod: 'pbs_bahasa', tajuk: 'Bahasa Kadazandusun di sekolah', penerangan: 'Ibu bapa mahu lebih banyak kelas Bahasa Kadazandusun.', populariti: 68, nilai: 3 }],
      bahagian: [{ kod: 'pbs_ncr', tajuk: 'Selesaikan tuntutan tanah adat (NCR)', penerangan: 'Ramai penduduk kampung belum mendapat geran tanah adat.', populariti: 70, nilai: 4 }],
      pau: [{ kod: 'pbs_ma63', tajuk: 'Pertahankan hak Sabah di bawah MA63', penerangan: 'PBS mahu autonomi Sabah dipulihkan sepenuhnya.', populariti: 70, nilai: 4 }]
    },
    UPKO: {
      cawangan: [{ kod: 'upko_mahkamah', tajuk: 'Kukuhkan Mahkamah Anak Negeri', penerangan: 'Kes adat kampung memerlukan Mahkamah Anak Negeri yang lebih berkesan.', populariti: 64, nilai: 3 }],
      bahagian: [{ kod: 'upko_geran', tajuk: 'Percepat geran tanah adat', penerangan: 'Bahagian mahu ukur dan geran tanah adat diselesaikan.', populariti: 68, nilai: 4 }],
      pau: [{ kod: 'upko_pedalaman', tajuk: 'Pembangunan pedalaman Kadazandusun Murut', penerangan: 'Jalan, air dan sekolah untuk kawasan pedalaman.', populariti: 68, nilai: 3 }]
    },
    LDP: {
      cawangan: [{ kod: 'ldp_keselamatan', tajuk: 'Keselamatan kawasan bandar', penerangan: 'Penduduk mahu rondaan polis yang lebih kerap.', populariti: 64, nilai: 3 }],
      bahagian: [{ kod: 'ldp_sekolah', tajuk: 'Bantuan untuk sekolah Cina di Sabah', penerangan: 'Sekolah Cina memerlukan peruntukan baik pulih.', populariti: 66, nilai: 3 }],
      pau: [{ kod: 'ldp_pelancongan', tajuk: 'PKS dan pelancongan Kota Kinabalu dan Sandakan', penerangan: 'LDP mahu insentif untuk peniaga kecil dan sektor pelancongan.', populariti: 66, nilai: 3 }]
    },
    PHRS: {
      cawangan: [{ kod: 'phrs_nelayan', tajuk: 'Bantuan untuk nelayan Tawau', penerangan: 'Nelayan pantai timur memerlukan subsidi minyak dan peralatan.', populariti: 66, nilai: 3 }],
      bahagian: [{ kod: 'phrs_pati', tajuk: 'Tangani isu PATI di pantai timur', penerangan: 'Penduduk mahu penguatkuasaan yang lebih tegas.', populariti: 66, nilai: 3 }],
      pau: [{ kod: 'phrs_esszone', tajuk: 'Kukuhkan keselamatan pantai timur (ESSZONE)', penerangan: 'Kawalan keselamatan perairan Sabah perlu ditambah.', populariti: 66, nilai: 3 }]
    },
    PCS: {
      cawangan: [{ kod: 'pcs_belia', tajuk: 'Program belia luar bandar', penerangan: 'Belia kampung memerlukan latihan kemahiran dan peluang kerja.', populariti: 64, nilai: 3 }],
      bahagian: [{ kod: 'pcs_anak_negeri', tajuk: 'Lindungi identiti Anak Negeri Sabah', penerangan: 'Status Anak Negeri perlu dilindungi dalam dasar negeri.', populariti: 66, nilai: 3 }],
      pau: [{ kod: 'pcs_autonomi', tajuk: 'Autonomi dan kedaulatan Sabah', penerangan: 'Mesyuarat mendesak lebih banyak kuasa dikembalikan kepada Sabah.', populariti: 68, nilai: 3 }]
    },
    PBB: {
      cawangan: [
        { kod: 'pbb_elektrik', tajuk: 'Bekalan elektrik dan air ke kampung luar bandar', penerangan: 'Beberapa kampung masih menggunakan janakuasa sendiri dan air hujan.', populariti: 70, nilai: 4 },
        { kod: 'pbb_jalan', tajuk: 'Jalan penghubung kampung ke bandar', penerangan: 'Penduduk mengambil masa berjam-jam ke klinik dan sekolah.', populariti: 66, nilai: 3 }
      ],
      bahagian: [
        { kod: 'pbb_ncr', tajuk: 'Percepat ukur dan geran tanah adat (NCR)', penerangan: 'Cawangan mahu tanah adat penduduk diukur di bawah Seksyen 6 Kanun Tanah.', populariti: 68, nilai: 4 },
        { kod: 'pbb_belia', tajuk: 'Peluang kerja belia dalam ekonomi hijau Sarawak', penerangan: 'Belia mahu latihan dalam projek tenaga hidrogen dan hidro.', populariti: 62, nilai: 3 }
      ],
      pau: [
        { kod: 'pbb_ma63', tajuk: 'Tuntutan hak Sarawak di bawah MA63', penerangan: 'Perhimpunan menuntut hak hasil minyak dan gas serta autonomi Sarawak.', populariti: 72, nilai: 4 },
        { kod: 'pbb_pcds', tajuk: 'Strategi Pembangunan Pasca-COVID 2030 (PCDS)', penerangan: 'Sarawak maju berpendapatan tinggi menjelang 2030.', populariti: 64, nilai: 3 }
      ]
    },
    PRS: {
      cawangan: [
        { kod: 'prs_rumah_panjang', tajuk: 'Baik pulih rumah panjang dan bekalan air graviti', penerangan: 'Rumah panjang usang memerlukan bantuan dan bekalan air bersih.', populariti: 70, nilai: 4 },
        { kod: 'prs_jalan', tajuk: 'Jalan ke rumah panjang di hulu sungai', penerangan: 'Penduduk masih bergantung kepada bot dan jalan balak.', populariti: 66, nilai: 3 }
      ],
      bahagian: [{ kod: 'prs_ncr', tajuk: 'Lindungi tanah adat (NCR) masyarakat Dayak', penerangan: 'Bahagian mahu pertikaian tanah adat diselesaikan dengan adil.', populariti: 68, nilai: 4 }],
      pau: [{ kod: 'prs_dayak', tajuk: 'Penyatuan politik masyarakat Dayak dalam GPS', penerangan: 'PRS mahu suara Dayak lebih kuat dalam kerajaan Sarawak.', populariti: 64, nilai: 3 }]
    },
    SUPP: {
      cawangan: [
        { kod: 'supp_sekolah', tajuk: 'Peruntukan negeri untuk sekolah Cina di Sarawak', penerangan: 'Sekolah Cina bantuan dan persendirian memerlukan geran tahunan negeri.', populariti: 70, nilai: 4 },
        { kod: 'supp_pasar', tajuk: 'Naik taraf pasar dan tapak penjaja bandar', penerangan: 'Peniaga kecil mahu kemudahan pasar yang bersih dan selamat.', populariti: 64, nilai: 3 }
      ],
      bahagian: [{ kod: 'supp_uec', tajuk: 'Kekalkan pengiktirafan UEC oleh kerajaan Sarawak', penerangan: 'Lepasan UEC boleh berkhidmat dalam perkhidmatan awam negeri.', populariti: 68, nilai: 3 }],
      pau: [{ kod: 'supp_pks', tajuk: 'Insentif PKS dan pelaburan di bandar Sarawak', penerangan: 'SUPP mahu peniaga kecil mendapat manfaat daripada pertumbuhan ekonomi negeri.', populariti: 64, nilai: 3 }]
    },
    PDP: {
      cawangan: [{ kod: 'pdp_rumah', tajuk: 'Rumah mampu milik di Miri dan Bintulu', penerangan: 'Harga rumah di bandar industri terlalu tinggi bagi pekerja tempatan.', populariti: 66, nilai: 3 }],
      bahagian: [{ kod: 'pdp_kerja', tajuk: 'Utamakan pekerja tempatan dalam projek industri', penerangan: 'Projek petrokimia dan tenaga perlu mengambil anak Sarawak.', populariti: 66, nilai: 3 }],
      pau: [{ kod: 'pdp_bandar', tajuk: 'Pembangunan seimbang bandar dan luar bandar utara Sarawak', penerangan: 'Kemudahan di Miri, Bintulu dan pedalaman Baram perlu ditambah.', populariti: 64, nilai: 3 }]
    },
    PAS: {
      cawangan: [
        { kod: 'pas_tahfiz', tajuk: 'Kelas pengajian dan tahfiz di surau kawasan', penerangan: 'Ibu bapa mahu kelas al-Quran dan fardu ain yang tetap untuk anak-anak.', populariti: 72, nilai: 4 },
        { kod: 'pas_banjir', tajuk: 'Tabung dan pasukan bantuan mangsa banjir', penerangan: 'Banjir tahunan memerlukan pasukan sukarela dan bekalan kecemasan yang tersusun.', populariti: 68, nilai: 3 },
        { kod: 'pas_air', tajuk: 'Desak bekalan air bersih yang konsisten', penerangan: 'Penduduk masih berdepan air keruh dan gangguan bekalan.', populariti: 66, nilai: 3 }
      ],
      bahagian: [
        { kod: 'pas_jentera_pn', tajuk: 'Jentera bersama PN dengan BERSATU di kerusi campuran', penerangan: 'Kawasan mahu jentera PAS dan BERSATU digabungkan sebelum pilihan raya.', populariti: 62, nilai: 3 },
        { kod: 'pas_pondok', tajuk: 'Dana pendidikan pondok dan maahad tahfiz', penerangan: 'Institusi pondok dan tahfiz memerlukan sumbangan tetap dan kemudahan asrama.', populariti: 67, nilai: 3 },
        { kod: 'pas_tarbiyah', tajuk: 'Program tarbiyah untuk ahli baharu', penerangan: 'Ahli baharu perlu usrah dan kefahaman perjuangan sebelum diberi tugas.', populariti: 64, nilai: 2 }
      ],
      pau: [
        { kod: 'pas_rang355', tajuk: 'Pindaan Akta 355: perluas bidang kuasa Mahkamah Syariah', penerangan: 'Muktamar mendesak hukuman Mahkamah Syariah dipertingkat melalui pindaan akta.', populariti: 70, nilai: 3 },
        { kod: 'pas_ekonomi_islam', tajuk: 'Kewangan dan ekonomi Islam untuk rakyat', penerangan: 'Pembiayaan patuh syariah dan zakat produktif bagi golongan miskin.', populariti: 66, nilai: 3 },
        { kod: 'pas_royalti', tajuk: 'Hak royalti minyak Kelantan dan Terengganu', penerangan: 'PAS menuntut bayaran royalti minyak kepada kerajaan negeri secara terus.', populariti: 68, nilai: 3 }
      ]
    },
    PBRS: {
      cawangan: [
        { kod: 'pbrs_air', tajuk: 'Bekalan air bersih untuk kampung pedalaman', penerangan: 'Kampung di pedalaman Pensiangan masih bergantung kepada air sungai.', populariti: 72, nilai: 4 },
        { kod: 'pbrs_jalan', tajuk: 'Naik taraf jalan balak ke jalan berturap', penerangan: 'Jalan kampung sukar dilalui pada musim hujan.', populariti: 68, nilai: 3 },
        { kod: 'pbrs_ketua_kampung', tajuk: 'Naikkan elaun ketua kampung dan JKKK', penerangan: 'Ketua kampung menanggung kos sendiri untuk urusan penduduk.', populariti: 62, nilai: 2 }
      ],
      bahagian: [
        { kod: 'pbrs_ncr', tajuk: 'Percepat pengukuran dan geran tanah adat (NCR)', penerangan: 'Ramai penduduk asal masih menunggu geran tanah adat mereka.', populariti: 70, nilai: 4 },
        { kod: 'pbrs_internet', tajuk: 'Menara telekomunikasi di kawasan pedalaman', penerangan: 'Pelajar dan peniaga kecil tidak mendapat liputan internet.', populariti: 64, nilai: 3 }
      ],
      pau: [
        { kod: 'pbrs_ma63', tajuk: 'Tuntutan hak Sabah di bawah MA63', penerangan: 'PBRS mahu hak hasil dan autonomi Sabah dipulihkan sepenuhnya.', populariti: 70, nilai: 4 },
        { kod: 'pbrs_orang_asal', tajuk: 'Dasar pembangunan masyarakat Orang Asal Sabah', penerangan: 'Pendidikan, kesihatan dan ekonomi luar bandar untuk masyarakat Kadazandusun dan Murut.', populariti: 67, nilai: 3 }
      ]
    }
  };
  var TEMA_PARTI = {
    MCA: ['Suara Masyarakat Cina dalam Kerajaan', 'Ekonomi dan Pendidikan untuk Semua', 'MCA Bangkit Semula'],
    MIC: ['Memperkasa Masyarakat India', 'Pendidikan dan Peluang untuk Generasi Baharu', 'MIC Bersama Rakyat'],
    PPP: ['Politik Berbilang Kaum', 'Keadilan Sosial untuk Rakyat Bandar'],
    PBRS: ['Hak Orang Asal Sabah', 'Pembangunan Pedalaman dan MA63'],
    PAS: ['Islam Memimpin', 'Kepimpinan Ulamak', 'Malaysia Sejahtera'],
    BERJASA: ['Malaysia Bermaruah dan Berhikmat', 'Gandingan Profesional, Ulama dan Orang Muda'], PSENDIRI: ['Parti Baharu, Harapan Baharu', 'Dari Akar Umbi ke Parlimen'], PEJUANG: ['Berjuang untuk Tanah Air', 'Maruah Bangsa, Amanah Negara'], MUDA: ['Suara Generasi Baharu', 'Politik Berkhidmat, Bukan Berebut Kuasa'], BERSAMA: ['Politik Baharu untuk Semua', 'Calon Muda, Data Terbuka'], PSM: ['Rakyat Didahulukan, Bukan Keuntungan Korporat', 'Membina Kuasa Ketiga'], WARISAN: ['Bangsa Kita, Warisan Kita, Masa Depan Kita'],
    GAGASAN: ['Sabah Maju Jaya', 'Parti Tempatan untuk Sabah'], PBS: ['Hak Anak Negeri Sabah', 'Perpaduan Masyarakat Sabah'], UPKO: ['Suara Kadazandusun Murut', 'Sabah Berautonomi'],
    LDP: ['Ekonomi Terbuka Sabah', 'Liberal dan Demokratik'], PHRS: ['Sabah untuk Rakyat Sabah'], PCS: ['Demi Autonomi dan Kedaulatan Sabah'],
    PBB: ['Sarawak Maju dan Sejahtera', 'Hak Sarawak di bawah MA63'],
    PRS: ['Dayak Bersatu', 'Pembangunan Luar Bandar'],
    SUPP: ['Sarawak untuk Semua', 'Masyarakat Majmuk Sarawak'],
    PDP: ['Perjuangan Rakyat, Sarawak Diutamakan'],
    PKR: ['Reformasi', 'Malaysia MADANI'],
    DAP: ['Malaysian Malaysia', 'Integriti dan Kecekapan'],
    AMANAH: ['Rahmatan lil Alamin', 'Negara Rahmah'],
    BERSATU: ['Bersatu Membela Rakyat', 'Membasmi Rasuah dan Salah Guna Kuasa']
  };
  var TIADA_UMUM = { PBS: ['dewan_surau'], UPKO: ['dewan_surau'], LDP: ['dewan_surau'], MCA: ['dewan_surau'], MIC: ['dewan_surau'], PPP: ['dewan_surau'], PBRS: ['dewan_surau'], PRS: ['dewan_surau'], SUPP: ['dewan_surau'], PDP: ['dewan_surau'] };   // usul umum yang tidak sesuai dengan komuniti parti
  /* v13.22 (mockup "Ucapan Dasar Presiden", dipersetujui; maklum balas 3 pemain): pemain Presiden menyampaikan Ucapan Dasar sendiri.
     Kos 2 AP; perwakilan mengundi sokongan (>= 50% diterima: kesan penuh + IP 20; < 50%: Reputasi separuh, penentang +5). Angka ialah andaian. */
  var TEMA_PRESIDEN = [
    { kod: 'perpaduan', ikon: '🤝', nama: 'Perpaduan dan Pembangunan', ringkas: 'Reputasi +3 · hubungan gabungan +3', reputasi: 3, hubungan: 3, mod: 5 },
    { kod: 'ekonomi', ikon: '💰', nama: 'Ekonomi Rakyat', ringkas: 'Reputasi +2 · akar umbi +4 · sentimen nasional +1', reputasi: 2, kesetiaan: { akarUmbi: 4 }, sentimen: 1, mod: 5 },
    { kod: 'kesinambungan', ikon: '🔄', nama: 'Kesinambungan dan Pembaharuan', ringkas: 'Reputasi +2 · sokongan perwakilan +5', reputasi: 2, kesetiaan: { perwakilan: 5 }, mod: 5 },
    { kod: 'akar_umbi', ikon: '🌾', nama: 'Parti Dekat dengan Akar Umbi', ringkas: 'Reputasi +1 · akar umbi +6 · kesetiaan Ketua Cawangan +3', reputasi: 1, kesetiaan: { akarUmbi: 6, ketuaCawangan: 3 }, mod: 5 },
    { kod: 'serang', ikon: '⚔️', nama: 'Serang Pembangkang', ringkas: 'Berisiko: 60% Reputasi +5; 40% Reputasi −3 dan tular negatif', reputasi: 5, gagal: { peluang: 0.4, reputasi: -3, tular: true }, mod: -5 },
    { kod: 'reformasi', ikon: '🧹', nama: 'Reformasi Dalaman', ringkas: 'Reputasi +5 · penentang dalam parti +8 · sokongan AJK −3', reputasi: 5, kesetiaan: { penentang: 8, ajk: -3 }, mod: -5 }
  ];
  var UCAPAN = { ap: 2, ip: 20, ambang: 50, penentangKurang: 5 };

  /* ------------------------------------------------------------------------
     2. PEMBANTU
     ------------------------------------------------------------------------ */
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function gagal(kod, ralat) { return { ok: false, kod: kod, ralat: ralat }; }

  function normal(rng, min, sd) {
    var u = 1 - rng(), v = rng();
    return min + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  function peringkatJawatan(jawatan) {
    var j = String(jawatan || '');
    if (/Bahagian/i.test(j)) { return 'bahagian'; }
    if (/Cawangan/i.test(j)) { return 'cawangan'; }
    return 'pusat';
  }

  /** v6.0: sayap pemain (pemuda | puteri | wanita) atau null (laluan Utama). */
  function sayapPemain(p) {
    var Sy = typeof globalThis !== 'undefined' ? globalThis.MyPolitikSayap : null;
    if (Sy && Sy.sayapJawatan) { return Sy.sayapJawatan(p); }
    return J && J.sayapPemain ? J.sayapPemain(p) : null;
  }
  var NAMA_SAYAP = { pemuda: 'Pemuda', puteri: 'Puteri', wanita: 'Wanita', putera: 'Putera' };
  /** Namakan Mesyuarat Sayap mengikut sayap pemain. */
  function labelSayap(p) {
    var s = sayapPemain(p), N = s ? NAMA_SAYAP[s] : 'Sayap', u = 'Usul Isu Golongan ' + N;
    PERINGKAT.sayap_cawangan.nama = 'Persidangan Tahunan ' + N + ' Cawangan';
    PERINGKAT.sayap_bahagian.nama = 'Mesyuarat Perwakilan ' + N + ' Bahagian';
    PERINGKAT.sayap_pau.nama = 'Perhimpunan ' + N + ' (Pra-PAU)';
    PERINGKAT.pau.nama = jenisPusat(p) === 'persidangan' ? 'Persidangan Parti DAP' : 'Perhimpunan Agung UMNO (PAU)';   // v13.62: DAP Persidangan Parti (Fasal IX.1)
    ['sayap_cawangan', 'sayap_bahagian', 'sayap_pau'].forEach(function (k) { PERINGKAT[k].jenisUsul = u; });
  }

  function keadaanMesyuarat(p) {
    var m = p.mesyuarat;
    if (!m || m.tahun !== kunci(p)) { return { tahun: kunci(p), cawangan: null, bahagian: null, pau: null }; }   // peringkat sayap_* dicipta apabila dimulakan
    return salin(m);
  }

  /* v13.5: UMNO (js/umno.js): kunci mesyuarat tahunan (musim pemilihan khas mendapat set mesyuarat baharu) dan Pusat diundi di Bahagian. */
  function umnoM() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikUMNO) { return g.MyPolitikUMNO; } try { return typeof require === 'function' ? require('./umno.js') : null; } catch (e) { return null; } }
  function m2() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikMesyuarat2) { return g.MyPolitikMesyuarat2; } if (typeof require === 'function') { try { return require('./mesyuarat2.js'); } catch (e) { return null; } } return null; }   // v14.79
  function kunci(p) { var U = umnoM(); return U && U.kunciMesyuarat ? U.kunciMesyuarat(p) : p.tahun; }
  /** v13.61: tetapan mesyuarat parti (js/struktur.js): gabungMesyuarat, g10, tanpaG2, wakilDewanPA. */
  function mz(p, k) { var St = typeof globalThis !== 'undefined' ? globalThis.MyPolitikStruktur : null; return St && St.mesyuarat ? St.mesyuarat(p, k) : null; }
  /** v13.62: DAP Fasal VIII.1(b), IX.1: 'kongres' (tahun pemilihan), 'persidangan' (tahun berikutnya, ANDAIAN) atau null. Parti lain: 'kongres'. */
  function jenisPusat(p) {
    var pb = mz(p, 'pusatBerkala'); if (!pb) { return 'kongres'; }
    if (E && E.adalahTahunPemilihan(p.tahun)) { return 'kongres'; }
    if (pb === 'pemilihan') { return null; }                                       // v13.64: PBB: Perhimpunan Agung setiap 3 tahun (tahun pemilihan sahaja)
    return E && E.adalahTahunPemilihan(p.tahun - 1) ? 'persidangan' : null;
  }
  function pusatDiBahagian(p) { var U = umnoM(); return !!(U && U.baharu && U.baharu(p)); }
  function pemilihanAktif(p) { return !!(E && E.adalahTahunPemilihan(p.tahun)); }

  /** Adakah mesyuarat peringkat ini mengadakan pengundian? Perwakilan: setiap tahun. Pusat (PAU): tahun pemilihan sahaja. */
  function adaPemilihan(p, peringkat) { if (peringkat === 'sayap_pau' && E && mz(p, 'wakilDewanPA') && sayapPemain(p)) { return true; } return !!E && ((peringkat === 'pau' || peringkat === 'sayap_pau') ? pemilihanAktif(p) && !pusatDiBahagian(p) : true); }   // v13.61: PAS: Muktamar Dewan memilih wakil ke Muktamar setiap tahun   // v13.5: PAU UMNO tiada undi jawatan   // v6.2: sayap Cawangan dan Bahagian memilih wakil

  function pegangan(p) {
    if (J) { return { per: J.peringkatTertinggi(p), pw: J.perwakilanSah(p, 'cawangan'), pp: J.perwakilanSah(p, 'bahagian'), exB: J.exOfficio(p, 'bahagian'), exP: J.exOfficio(p, 'pau') }; }
    var per = p.jawatan === 'Ahli Biasa' ? null : peringkatJawatan(p.jawatan), perw = E ? E.getKeadaanPemilihan(p).perwakilan : { cawangan: false, bahagian: false };
    return { per: per, pw: { sah: perw.cawangan }, pp: { sah: perw.bahagian },
             exB: { sah: per === 'bahagian' || per === 'pusat', sumber: p.jawatan }, exP: { sah: per === 'pusat' || p.jawatan === 'Ketua Bahagian', sumber: p.jawatan } };
  }

  /** Siapa boleh hadir. Bahagian dan PAU: perwakilan TAHUN INI atau pemegang jawatan ex-officio. */
  function bolehHadir(p, peringkat) {
    if (mz(p, 'tanpaStruktur')) { return peringkat === 'pau' ? { ok: true } : { ok: false, sebab: 'BERSAMA tiada cawangan, bahagian atau sayap.' }; }   // v16.15
    if (p.parti === 'MUDA' && /cawangan|^sayap/.test(peringkat)) { return { ok: false, sebab: 'MUDA tiada cawangan atau sayap.' }; }   // v16.16
    if (peringkat === 'cawangan') { return { ok: true }; }
    if (adalahSayap(peringkat)) {                                         // v6.1: mesyuarat sayap
      if (!sayapPemain(p)) { return { ok: false, sebab: 'Mesyuarat sayap hanya untuk laluan sayap (Pemuda, Puteri atau Wanita). Laluan anda ialah Utama / Induk.' }; }
      if (peringkat === 'sayap_cawangan') {                                   // mesyuarat peringkat Cawangan: semua ahli sayap boleh hadir
        var gmH = mz(p, 'gabungMesyuarat'); if (gmH && gmH.cawangan === 'sayap_cawangan') { return { ok: false, sebab: 'Tiada mesyuarat sayap Cawangan berasingan: Ketua Jawatankuasa ' + NAMA_SAYAP[sayapPemain(p)] + ' Cawangan dipilih dalam Persidangan Tahunan Cawangan.' }; }   // v13.61: PAS Fasal 44(2)
        return { ok: true };
      }
      var gs = pegangan(p), pws = p.perwakilan || {}, N = NAMA_SAYAP[sayapPemain(p)];
      if (peringkat === 'sayap_bahagian') {                                  // hanya wakil sayap Cawangan tahun ini atau pemegang jawatan Bahagian/Pusat
        return (pws.sayapCawangan === p.tahun || gs.exB.sah || (J && J.pegang && J.pegang(p, 'sayap_cawangan_' + sayapPemain(p)))) ? { ok: true }
          : { ok: false, sebab: 'Hanya wakil ' + N + ' Cawangan tahun ' + p.tahun + ' yang terpilih, Ketua ' + N + ' Cawangan dan pemegang jawatan Bahagian/Pusat boleh hadir Mesyuarat Perwakilan ' + N + ' Bahagian.' };
      }
      if (mz(p, 'sayapKongres')) {                                            // v13.93: DAP: Kongres sayap kebangsaan dihadiri Wakil sayap Cawangan tahun ini
        return (pws.sayapCawangan === p.tahun || gs.exP.sah || (J && J.pegang && (J.pegang(p, 'sayap_cawangan_' + sayapPemain(p)) || J.pegang(p, 'sayap_bahagian_' + sayapPemain(p))))) ? { ok: true }
          : { ok: false, sebab: 'Hanya Wakil ' + N + ' Cawangan tahun ' + p.tahun + ', Ketua ' + N + ' Cawangan / JPKP dan pemegang jawatan Pusat boleh hadir Kongres ' + N + ' Kebangsaan.' };
      }
      return (pws.g2 === p.tahun || gs.exP.sah || (J && J.pegang && J.pegang(p, 'sayap_bahagian_' + sayapPemain(p)))) ? { ok: true }               // sayap_pau: G2 tahun ini atau pemegang jawatan ex-officio
        : { ok: false, sebab: mz(p, 'g2Kerusi') ? 'Hanya Perwakilan ' + N + ' Bahagian tahun ' + p.tahun + ', Ketua ' + N + ' Bahagian, Ketua Bahagian dan pemegang jawatan Pusat boleh hadir Perhimpunan ' + N + ' Pusat.'   // v14.3
          : mz(p, 'tanpaG2') ? 'Hanya Ketua ' + N + ' Bahagian, Ketua Bahagian dan pemegang jawatan Pusat boleh hadir Perhimpunan ' + N + ' Pusat.'
          : 'Hanya G2 ' + N + ' (2 wakil Bahagian) tahun ' + p.tahun + ', Ketua ' + N + ' Bahagian, Ketua Bahagian dan pemegang jawatan Pusat boleh hadir Perhimpunan ' + N + ' Pusat.' };
    }
    var g = pegangan(p);
    if (peringkat === 'bahagian' && mz(p, 'hadirSemuaBahagian')) { return { ok: true }; }                 // v13.62: PKR Fasal 33.2: semua anggota Cabang
    if (peringkat === 'bahagian' && mz(p, 'jpkpSahaja')) {                                                  // v13.62: DAP Fasal XIX.1: ahli JPKP sahaja
      return g.exB.sah ? { ok: true } : { ok: false, sebab: 'Hanya ahli JPKP (Ahli Parlimen, ADUN, Ketua Pemuda / Wanita dan Pengerusi Cawangan) boleh hadir MB JPKP.' };
    }
    if ((peringkat === 'pau' || peringkat === 'sayap_pau') && mz(p, 'pusatBerkala') && !jenisPusat(p)) {
      return { ok: false, sebab: mz(p, 'pusatBerkala') === 'pemilihan' ? 'Tiada Perhimpunan Agung UMNO (PAU) tahun ini: Perhimpunan Agung diadakan setiap ' + ((mz(p, 'kitaran') || {}).tahun || 3) + ' tahun, pada tahun pemilihan parti.' : 'Tiada Kongres Kebangsaan atau Persidangan Parti tahun ini: Kongres diadakan setiap 3 tahun dan Persidangan Parti 18 bulan selepasnya.' };
    }
    if (peringkat === 'bahagian') {
      return (g.pw.sah || g.exB.sah || (p.perwakilan && p.perwakilan.g10 === p.tahun)) ? { ok: true }
        : { ok: false, sebab: 'Hanya Perwakilan Cawangan' + (mz(p, 'tanpaG10') ? '' : mz(p, 'g10') ? ' atau Wakil sayap' : ' atau G10 sayap') + ' tahun ' + p.tahun + ' yang terpilih, Ketua Cawangan dan pemegang jawatan Bahagian/Pusat boleh hadir. Mandat tahun lepas sudah luput.' };   // v14.3
    }
    return (g.pp.sah || g.exP.sah || (p.perwakilan && p.perwakilan.dewanMuktamar === p.tahun)) ? { ok: true }
      : { ok: false, sebab: 'Hanya Perwakilan Bahagian tahun ' + p.tahun + ' yang terpilih, Ketua Bahagian dan pemegang jawatan Pusat boleh hadir PAU.' };
  }

  /* ---- Takwim bulanan (js/calendar.js, pilihan) ---- */
  function kalendar() { var g = typeof globalThis !== 'undefined' ? globalThis : null; return g && g.MyPolitikCalendar ? g.MyPolitikCalendar : null; }
  function tetingkap(p, peringkat) { var K = kalendar(); return K ? K.getTetingkap(peringkat, p.bulan) : null; }

  function statusPeringkat(p, ms, peringkat) {
    var s = ms[peringkat];
    if (s && s.status === 'selesai') { return { status: 'selesai', sebab: '' }; }
    if (s && s.status === 'sedang') { return { status: 'sedang', sebab: '' }; }
    var w = tetingkap(p, peringkat);
    var EtH = typeof globalThis !== 'undefined' ? globalThis.MyPolitikEtika : null;   // v8.0: hak keahlian (gantung/pecat) disemak dahulu, sama seperti mulaMesyuarat()
    if (EtH) { var hk = EtH.semakHak(p, 'perwakilan'); if (!hk.boleh) { return { status: 'tidak_layak', sebab: hk.sebab }; } }
    var PPs = typeof globalThis !== 'undefined' ? globalThis.MyPolitikPPP : null, hPs = PPs && PPs.halangan ? PPs.halangan(p) : null; if (hPs) { return { status: 'tidak_layak', sebab: hPs }; }   // v17.58: PPP dibekukan: butang Mula tidak lagi dipaparkan
    var h = bolehHadir(p, peringkat);
    if (!h.ok) { return { status: 'tidak_layak', sebab: h.sebab }; }          // kelayakan disemak dahulu supaya sebab sebenar dipaparkan
    if (w && w.status === 'belum_tiba') {
      return { status: 'belum_tiba', sebab: PERINGKAT[peringkat].nama + ' dibuka pada ' + w.label.replace('Bulan', 'bulan') + '. Sekarang bulan ' + (kalendar() && kalendar().bulanTeks ? kalendar().bulanTeks(p.bulan) : p.bulan) + '.' +
        (peringkat !== 'cawangan' ? ' Anda layak hadir.' : '') };
    }
    if (w && w.status === 'tamat') {
      return { status: 'terlepas', sebab: 'Musim ' + PERINGKAT[peringkat].nama + ' (' + w.label.replace('Bulan', 'bulan') + ') tahun ' + p.tahun + ' sudah tamat.' };
    }
    var sy = SAYAP_UNTUK[peringkat];                                            // v6.1: mesyuarat utama terkunci sehingga mesyuarat sayap selesai
    if (sy && sayapPemain(p) && bolehHadir(p, sy).ok && !(ms[sy] && ms[sy].status === 'selesai')) {
      return { status: 'terkunci', sebab: 'Mulakan dan selesaikan ' + PERINGKAT[sy].nama + ' dahulu. Sayap anda membawa satu usul ke ' + PERINGKAT[peringkat].nama + '.' };
    }
    for (var i = 0; !w && i < URUTAN.indexOf(peringkat); i++) {            // tanpa takwim: urutan peringkat dikuatkuasakan
      var sebelum = URUTAN[i], ss = ms[sebelum];
      if (bolehHadir(p, sebelum).ok && !(ss && ss.status === 'selesai')) {
        return { status: 'terkunci', sebab: 'Selesaikan ' + PERINGKAT[sebelum].nama + ' dahulu.' };
      }
    }
    return { status: 'boleh_mula', sebab: '' };
  }

  /** v13.60: senarai jawatan Pusat utama parti untuk tajuk agenda (UMNO: "Presiden, Timbalan Presiden, 3 Naib Presiden, MKT"). dan=true: "... dan MKT". */
  function senaraiPusat(p, dan) {
    var Eg = typeof globalThis !== 'undefined' ? globalThis.MyPolitikElection : null;
    var x = J ? J.katalogUntuk(p).filter(function (d) { return d.peringkat === 'pusat' && d.kumpulan === 'utama'; }).sort(function (a, b) { return b.pangkat - a.pangkat; }).map(function (d) {
      if (d.kod === 'ahli_mkt') { return 'MKT'; }
      var n = Eg && Eg.kerusiParti ? Eg.kerusiParti(p, d) : d.kerusi || 1; return n > 1 ? n + ' ' + d.jawatan : d.jawatan;
    }) : ['Presiden', 'Timbalan Presiden', '3 Naib Presiden', 'MKT'];
    return dan && x.length > 1 ? x.slice(0, -1).join(', ') + ' dan ' + x[x.length - 1] : x.join(', ');
  }
  /** v13.60: peranan jawatan sayap yang dipertandingkan pada aras itu (UMNO: "Ketua, Naib Ketua, AJK"). dan=true: "Ketua, Naib Ketua dan AJK". */
  function peranSayap(p, aras, dan) {
    var w = sayapPemain(p), PR = [['sayap_' + aras + '_', 'Ketua'], ['sayap_timbalan_' + aras + '_', 'Timbalan Ketua'], ['sayap_naib_' + aras + '_', 'Naib Ketua'], ['sayap_ajk_' + aras + '_', 'AJK']];
    var ada = J ? J.katalogUntuk(p).map(function (d) { return d.kod; }) : null;
    var x = PR.filter(function (r) { return !ada || ada.indexOf(r[0] + w) >= 0; }).map(function (r) { return r[1]; });
    if (!x.length) { x = ['Ketua']; }
    return dan && x.length > 1 ? x.slice(0, -1).join(', ') + ' dan ' + x[x.length - 1] : x.join(', ');
  }
  /** v13.60: bilangan hadir Mesyuarat Bahagian / Perhimpunan Agung dikira daripada kuota wakil sebenar parti (bukan 125 / 1,500 tetap). */
  function hadirKira(p, peringkat) {
    var Eg = typeof globalThis !== 'undefined' ? globalThis.MyPolitikElection : null; if (!Eg || !Eg.kuotaBahagian) { return null; }
    var kodM = /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS)$/.test(p.parti || '') ? 'MyPolitikGRS' : { BERJASA: 'MyPolitikBERJASA', PSM: 'MyPolitikPSM', BERSAMA: 'MyPolitikBersama', MUDA: 'MyPolitikMuda', PEJUANG: 'MyPolitikPejuang', PSENDIRI: 'MyPolitikPartiSendiri', WARISAN: 'MyPolitikWarisan', MCA: 'MyPolitikMCA', MIC: 'MyPolitikMIC', PPP: 'MyPolitikPPP', PBRS: 'MyPolitikPBRS', UMNO: 'MyPolitikUMNO', PAS: 'MyPolitikPAS', PKR: 'MyPolitikPKR', DAP: 'MyPolitikDAP', BERSATU: 'MyPolitikBersatu', AMANAH: 'MyPolitikAmanah' }[p.parti || 'UMNO'];
    var pas = p.parti === 'PAS';                                                   // v13.61: PAS Fasal 18(4): + Yang Dipertua Kawasan, 100 wakil Dewan, JK Pusat dan Majlis Syura; 19(4)(e): 45 wakil Dewan di Kawasan
    var M = kodM && typeof globalThis !== 'undefined' ? globalThis[kodM] : null, rp = null;
    if (M && M.ringkasPusat) { try { rp = M.ringkasPusat(p); } catch (e) { rp = null; } }
    if (!rp && mz(p, 'bilBahagian')) { rp = { bilBahagian: mz(p, 'bilBahagian') }; }   // v13.64: parti Sarawak tanpa modul Pusat (PBB 82, PRS 34, SUPP 20, PDP 15 DUN)
    var nB = rp && rp.bilBahagian; if (!nB) { return null; }
    var St = globalThis.MyPolitikStruktur, had = St && St.hadPA ? St.hadPA(p) : null;
    if ((kodM === 'MyPolitikBERJASA' || kodM === 'MyPolitikPSM' || kodM === 'MyPolitikBersama' || kodM === 'MyPolitikMuda' || kodM === 'MyPolitikPejuang' || kodM === 'MyPolitikPartiSendiri' || kodM === 'MyPolitikWarisan') && rp && rp.pengundi && (peringkat === 'pau' || peringkat === 'sayap_pau')) { return peringkat === 'pau' ? rp.pengundi : Math.max(30, Math.round(rp.pengundi / 4)); }   // v13.68: BERJASA / Warisan: perwakilan modul parti
    if (kodM === 'MyPolitikGRS' && rp && rp.pengundi && (peringkat === 'pau' || peringkat === 'sayap_pau')) { return peringkat === 'pau' ? rp.pengundi : Math.max(30, Math.round(rp.pengundi / 4)); }   // v13.66: GRS: perwakilan modul GRS
    if (p.parti === 'BERSATU' && rp && rp.pengundi && (peringkat === 'pau' || peringkat === 'sayap_pau')) { return peringkat === 'pau' ? rp.pengundi : Math.max(40, Math.round(rp.pengundi / 5)); }   // v13.89: Fasal 12.4
    if (p.parti === 'PKR' || p.parti === 'DAP' || p.parti === 'AMANAH') {      // v13.62: PH: PKR semua anggota Cabang (≈10% hadir, ANDAIAN); DAP ahli JPKP; Amanah 14.3; Pusat = perwakilan modul parti
      var nCw = (Eg.bilPemilih ? Eg.bilPemilih(p, 'bahagian') / Math.max(1, Eg.kuotaCawangan(p)) : 10);
      if (peringkat === 'bahagian') { return p.parti === 'PKR' ? Math.max(100, Math.round((Eg.ahliBahagian ? Eg.ahliBahagian(p) : 2000) * 0.1)) : p.parti === 'DAP' ? Math.max(10, Math.round(nCw) + 4) : Math.max(30, Math.round(nCw * 5) + 23 + 60); }
      if (peringkat === 'pau') { return p.parti === 'PKR' && !(E && E.adalahTahunPemilihan(p.tahun)) ? nB * 10 + 150 : (rp.pengundi || nB * 5); }
      if (peringkat === 'sayap_pau') { return Math.max(40, Math.round((rp.pengundi || nB * 5) / 5)); }
    }
    if (peringkat === 'bahagian') { return Eg.bilPemilih ? Math.max(30, Math.round(Eg.bilPemilih(p, 'bahagian')) + 20 + (pas ? 45 : 0)) : null; }
    if (peringkat === 'pau') { var n = Eg.kuotaBahagian(p) * nB + (pas ? nB + 150 : 40); return had ? Math.min(had, n) : n; }
    if (peringkat === 'sayap_pau') { return Math.max(40, Math.round((Eg.kuotaBahagian(p) * nB + 40) / 4)); }
    return null;
  }
  function bilHadir(p, peringkat) {
    var hk = (peringkat === 'bahagian' || peringkat === 'pau' || peringkat === 'sayap_pau') ? hadirKira(p, peringkat) : null; if (hk) { return hk; }
    if (peringkat === 'sayap_cawangan') {
      var Eh = typeof globalThis !== 'undefined' ? globalThis.MyPolitikElection : null;     // v6.3: hadir = 35% ahli sayap dalam Cawangan
      if (Eh && Eh.ahliSayap) { return Math.max(10, Math.round(Eh.ahliSayap(p) * CONFIG.TAHAP_HADIR_CAWANGAN)); }
      var j2 = p.cawanganInfo && p.cawanganInfo.jumlahAhli ? p.cawanganInfo.jumlahAhli : 100;
      return Math.max(20, Math.round(j2 * CONFIG.TAHAP_HADIR_SAYAP));
    }
    if (peringkat === 'cawangan') {
      var jumlah = p.cawanganInfo && p.cawanganInfo.jumlahAhli ? p.cawanganInfo.jumlahAhli : 100;
      return Math.max(30, Math.round(jumlah * CONFIG.TAHAP_HADIR_CAWANGAN));
    }
    return CONFIG.HADIR[peringkat];
  }

  /** v6.1: usul yang dibawa oleh sayap ke mesyuarat utama (daripada ringkasan mesyuarat sayap yang selesai), atau null. */
  function usulDibawa(p, peringkat) {
    var sk = SAYAP_UNTUK[peringkat], m = p.mesyuarat && p.mesyuarat.tahun === kunci(p) ? p.mesyuarat[sk] : null;
    return m && m.status === 'selesai' && m.ringkasan && m.ringkasan.usulDibawa ? m.ringkasan.usulDibawa : null;
  }

  /* ------------------------------------------------------------------------
     3. AGENDA
     ------------------------------------------------------------------------ */
  function janaAgenda(p, peringkat) {
    var rng = S.rngBerbenih(p.id + '|' + p.tahun + '|mesyuarat|' + peringkat);
    var agenda = [], pool = (adalahSayap(peringkat) ? (KOLAM[peringkat + '_' + sayapPemain(p)] || KOLAM[peringkat + '_pemuda']) : KOLAM[peringkat]).slice(), dipakai = {};
    var kp = !adalahSayap(peringkat) && KOLAM_PARTI[p.parti] ? (KOLAM_PARTI[p.parti][peringkat] || []).slice() : [], buang = TIADA_UMUM[p.parti] || [];   // v13.60: usul ikut komuniti parti
    if (buang.length) { pool = pool.filter(function (u) { return buang.indexOf(u.kod) < 0; }); }
    var lalu = (p.usulLalu && p.usulLalu[peringkat]) || [], segar = pool.filter(function (u) { return lalu.indexOf(u.kod) < 0; });   // v14.58: tiada ulangan dalam 2 tahun
    if (segar.length >= CONFIG.BIL_USUL) { pool = segar; }

    // Usul Lokaliti bermula daripada isu tempatan yang dicatat melalui Sembang Warung.
    if (peringkat === 'cawangan') {
      (p.isu || []).filter(function (i) { return !i.selesai; }).slice(0, 2).forEach(function (i) {
        agenda.push({
          id: 'cawangan-' + p.tahun + '-isu-' + i.kod, jenis: 'usul', kod: 'isu_' + i.kod, sumber: 'sembang_warung',
          tajuk: 'Atasi isu: ' + i.tajuk, penerangan: i.penerangan,
          populariti: clamp(55 + i.tahap * 5, 0, 100), nilai: i.tahap, status: 'terbuka', pilihan: null, keputusan: null
        });
        dipakai['isu_' + i.kod] = true;
      });
    }

    // v6.1: usul yang dibawa oleh sayap (lulus dalam mesyuarat sayap) ialah usul pertama dalam mesyuarat utama.
    var bawa = usulDibawa(p, peringkat);
    if (bawa) {
      agenda.push({
        id: peringkat + '-' + p.tahun + '-sayap-' + bawa.kod, jenis: 'usul', kod: bawa.kod, sumber: 'sayap', sayap: bawa.sayap,
        tajuk: 'Usul ' + NAMA_SAYAP[bawa.sayap] + ': ' + bawa.tajuk, penerangan: bawa.penerangan + ' (Dibawa oleh sayap ' + NAMA_SAYAP[bawa.sayap] + ' selepas diluluskan dalam mesyuarat sayap.)',
        populariti: clamp(bawa.populariti + 6, 5, 95), nilai: bawa.nilai, status: 'terbuka', pilihan: null, keputusan: null
      });
    }

    // Isi baki daripada kolam, susunan berbenih supaya tetap sepanjang tahun.
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1)), t = pool[i]; pool[i] = pool[j]; pool[j] = t;
    }
    if (kp.length) {
      for (var i2 = kp.length - 1; i2 > 0; i2--) { var j2 = Math.floor(rng() * (i2 + 1)), t2 = kp[i2]; kp[i2] = kp[j2]; kp[j2] = t2; }
      pool = kp.slice(0, 2).concat(pool, kp.slice(2));
    }
    for (var k = 0; k < pool.length && agenda.length < CONFIG.BIL_USUL; k++) {
      var u = pool[k];
      agenda.push({
        id: peringkat + '-' + p.tahun + '-' + u.kod, jenis: 'usul', kod: u.kod, sumber: 'kolam',
        tajuk: u.tajuk, penerangan: u.penerangan,
        populariti: clamp(Math.round(u.populariti + (rng() * 16 - 8)), 5, 95), nilai: u.nilai,
        status: 'terbuka', pilihan: null, keputusan: null
      });
      agenda[agenda.length - 1].penentang = Math.round(rng() * CONFIG.PENENTANG_MAKS);   // v14.61: blok penentang usul
    }

    if (peringkat === 'pau') {
      agenda.push({
        id: 'pau-' + p.tahun + '-ucapan', jenis: 'ucapan_dasar', kod: 'ucapan_dasar', sumber: 'presiden',
        tajuk: 'Ucapan Dasar Presiden: ' + (function (t) { return t[Math.floor(rng() * t.length)]; })(TEMA_PARTI[p.parti] || TEMA_UCAPAN),
        penerangan: 'Presiden menyampaikan hala tuju parti. Perwakilan berbahas dan mengundi sokongan terhadap ucapan.' + (p.parti === 'LDP' ? ' Perhimpunan dipengerusikan oleh Speaker LDP.' : ''),   // v13.66: LDP ada Speaker dan Timbalan Speaker (Wikipedia)
        populariti: 72, nilai: 3, status: 'terbuka', pilihan: null, keputusan: null
      });
    }

    if (adaPemilihan(p, peringkat) && adalahSayap(peringkat)) {            // v6.2: pemilihan wakil sayap
      var Ns = NAMA_SAYAP[sayapPemain(p)], Es = typeof globalThis !== 'undefined' ? globalThis.MyPolitikElection : null;
      agenda.push({
        id: peringkat + '-' + p.tahun + '-pemilihan', jenis: 'pemilihan', kod: 'pemilihan_' + peringkat, sumber: 'pemilihan',
        tajuk: peringkat === 'sayap_cawangan' ? 'Pemilihan ' + (pemilihanAktif(p) ? peranSayap(p, 'cawangan') + ' ' + Ns + ' Cawangan dan ' : '') + 'wakil ' + Ns + ' Cawangan ke Mesyuarat Perwakilan ' + Ns + ' Bahagian (' + (Es && Es.kuotaSayapCawangan ? Es.kuotaSayapCawangan(p) : 3) + ' kerusi)'
                                              : peringkat === 'sayap_pau' ? (mz(p, 'wakilDewanPA') ? 'Pemilihan ' + (pemilihanAktif(p) ? peranSayap(p, 'pusat') + ' ' + Ns + ' (Pusat) dan ' : '') + mz(p, 'wakilDewanPA') + ' wakil ' + Ns + ' ke Perhimpunan Agung UMNO (PAU)' : 'Pemilihan ' + peranSayap(p, 'pusat', true) + ' ' + Ns + ' (Pusat)')
                                              : mz(p, 'tanpaG10') && !mz(p, 'g2Kerusi') && !pemilihanAktif(p) ? 'Usul sayap ke Mesyuarat Perwakilan Bahagian'   // v14.3: PKR tiada wakil sayap
                                              : 'Pemilihan ' + (pemilihanAktif(p) ? peranSayap(p, 'bahagian') + ' ' + Ns + ' Bahagian, ' + (pusatDiBahagian(p) ? 'undi ' + peranSayap(p, 'pusat', true) + ' ' + Ns + ' Pusat, ' : '') : '') + (mz(p, 'tanpaG10') && mz(p, 'g2Kerusi') ? mz(p, 'g2Kerusi') + ' Perwakilan ' + Ns + ' Bahagian ke Perhimpunan ' + Ns + ' Pusat' : mz(p, 'tanpaG10') ? 'usul sayap ke Mesyuarat Perwakilan Bahagian' : mz(p, 'tanpaG2') ? mz(p, 'g10') + ' wakil ' + Ns + ' ke Mesyuarat Perwakilan Bahagian' : 'G10 (10 wakil ke Mesyuarat Perwakilan Bahagian) dan G2 (2 wakil ke Perhimpunan ' + Ns + ' Pusat)'),   // v14.3: tanpa istilah G10 / G2 bagi parti selain UMNO
                                             
        penerangan: 'Pengundian dijalankan apabila mesyuarat ditutup. Daftar pencalonan anda melalui tab Pemilihan sebelum itu.',
        kerusi: null, status: 'menunggu', keputusan: null
      });
    }
    else if (adaPemilihan(p, peringkat)) {
      var buka = pemilihanAktif(p), tajuk, perw = PERINGKAT[peringkat].perwakilan;
      var Eg = typeof globalThis !== 'undefined' ? globalThis.MyPolitikElection : null;      // kuota sebenar (Fasal 14.4.4 / 8.4.3)
      if (perw && Eg && Eg.kuotaCawangan) { perw = { kerusi: peringkat === 'cawangan' ? Eg.kuotaCawangan(p) : Eg.kuotaBahagian(p) }; }
      if (peringkat === 'cawangan') { tajuk = 'Pemilihan Cawangan: ' + (buka ? 'jawatan Cawangan, serta ' : '') + 'perwakilan ke Bahagian (' + perw.kerusi + ' kerusi)'; }
      else if (peringkat === 'bahagian') { tajuk = 'Pemilihan Bahagian: ' + (buka ? 'jawatan Bahagian, ' + (pusatDiBahagian(p) ? 'undi jawatan Pusat (' + senaraiPusat(p, true) + '), ' : '') + 'serta ' : '') + 'perwakilan ke PAU (' + perw.kerusi + ' kerusi)'; }
      else { tajuk = 'Pemilihan Pusat: ' + senaraiPusat(p) + ' dan Ketua Sayap'; }
      agenda.push({
        id: peringkat + '-' + p.tahun + '-pemilihan', jenis: 'pemilihan', kod: 'pemilihan_' + peringkat, sumber: 'pemilihan', tajuk: tajuk,
        penerangan: 'Pengundian dijalankan apabila mesyuarat ditutup. Daftar pencalonan anda melalui tab Pemilihan sebelum itu.',
        kerusi: perw ? perw.kerusi : null, status: 'menunggu', keputusan: null
      });
    }
    return agenda;
  }

  /* ------------------------------------------------------------------------
     4. MODEL KEPUTUSAN USUL
     ------------------------------------------------------------------------ */
  function pengaruhPemain(p, peringkat, peranan, pendirian) {
    if (pendirian !== 'sokong' && pendirian !== 'bantah') { return 0; }
    var tanda = pendirian === 'sokong' ? 1 : -1, ipN = Math.min(1, (Number(p.ip) || 0) / (CONFIG.IP_RUJUK[peringkat] || 100));   // v14.58: IP rujukan ikut peringkat
    var kes = PERINGKAT[peringkat].kesetiaan.map(function (k) { return p.kesetiaan[k]; });
    var lyl = kes.reduce(function (a, b) { return a + b; }, 0) / kes.length / 100;   // 0 hingga 1
    var sd = CONFIG.SKALA_DEWAN[peringkat] || 1, sb = CONFIG.SKALA_BAHAS[peringkat] || 1;
    var asas = peranan === 'pembawa' ? (6 + 24 * ipN) * sd : (peranan === 'pembahas' ? (3 + 14 * ipN) * sb : 2 * sd);
    return tanda * asas * (0.6 + 0.8 * lyl);
  }

  function selesaikanUsul(usul, pengaruh, hadir, rng) {
    var sokongan = clamp(Math.round(popBersih(usul) + pengaruh + normal(rng, 0, CONFIG.SISIHAN_RAWAK)), 0, 100);   // v14.61: tolak blok penentang
    return kiraUndi(sokongan, hadir);
  }
  function kiraUndi(sokongan, hadir) {
    var sokong = Math.round(hadir * clamp(sokongan / 100, 0.02, 0.98));
    return { lulus: sokong > hadir - sokong, sokongan: sokongan, hadir: hadir, undiSokong: sokong, undiBantah: hadir - sokong };
  }

  /** v16.31: sokongan jangkaan (tanpa rawak) bagi peranan pemain, termasuk lobi. */
  function jangkaSokongan(p, peringkat, usul, peranan, pendirian) { labelSayap(p); return clamp(Math.round(popBersih(usul) + pengaruhPemain(p, peringkat, peranan, pendirian) + (Number(usul.lobiBonus) || 0)), 0, 100); }

  /** v14.61: populariti bersih = populariti − blok penentang. */
  function popBersih(usul) { return (Number(usul && usul.populariti) || 50) - (Number(usul && usul.penentang) || 0); }
  function labelPenentang(n) { var L = CONFIG.PENENTANG_LABEL; for (var i = 0; i < L.length; i++) { if (n >= L[i][0]) { return L[i][1]; } } return L[L.length - 1][1]; }
  /** v14.61: perubahan Sokongan (tidak diredam) bagi peranan & keputusan. */
  function sokonganPeranan(peringkat, peranan, padan, lulus) {
    var S0 = CONFIG.SOKONGAN, aras = String(peringkat).replace(/^sayap_/, '') === 'cawangan' ? 'cawangan' : 'atas', x = null;
    if (peranan === 'pembawa') { x = lulus ? S0.pembawaLulus[aras] : S0.pembawaDitolak[aras]; }
    else if (peranan === 'pembahas' && padan) { x = S0.pembahasPadan[aras]; }
    return x ? salin(x) : null;
  }
  /** v14.58: faktor ganjaran Pembawa = (100 - populariti) / 40, had 0.6 hingga 1.5 (usul buruk tidak melebihi 1). v14.61: populariti bersih. */
  function faktorKesukaran(usul) {
    var K = CONFIG.KESUKARAN, f = clamp((100 - popBersih(usul)) / K.bahagi, K.min, K.maks);
    return usul && usul.nilai < 0 ? Math.min(1, f) : f;
  }
  /** v14.58: label kesukaran usul untuk paparan. */
  function kesukaran(usul, p, peringkat) {
    if (!usul || usul.jenis !== 'usul') { return null; }
    var pop = popBersih(usul), ipA = Math.round(CONFIG.GANJARAN_IP.pembawa.lulus * faktorKesukaran(usul)), pd = Number(usul.penentang) || 0;
    var lv = peringkat || String(usul.id || '').split('-')[0];
    return { label: usul.nilai < 0 ? 'Kontroversi' : pop >= 65 ? 'Mudah' : pop >= 50 ? 'Sederhana' : 'Sukar', ip: p && S.ipSebenar ? S.ipSebenar(p, ipA) : ipA, ipAsas: ipA,   // v14.61: IP sebenar selepas redaman
      ipDitolak: p ? ipKalah(p) : CONFIG.GANJARAN_IP.pembawa.ditolak, penentang: usul.penentang == null ? null : { nilai: pd, label: labelPenentang(pd) },
      sokongan: sokonganPeranan(lv, 'pembawa', true, true), sokonganDitolak: sokonganPeranan(lv, 'pembawa', false, false) };
  }
  /** v14.61: penalti IP Pembawa ditolak diredam seperti ganjaran (−4 × faktor redaman, sekurang-kurangnya −1). */
  function ipKalah(p) { var g = -CONFIG.GANJARAN_IP.pembawa.ditolak; return -(S.ipSebenar ? S.ipSebenar(p, g) : g); }
  function kesanPeranan(peranan, pendirian, lulus, usul) {
    var padan = pendirian === 'sokong' || pendirian === 'bantah' ? ((pendirian === 'sokong') === lulus) : false;
    var ip = 0, reputasi = 0, g = CONFIG.GANJARAN_IP[peranan];
    if (peranan === 'pembawa') { ip = lulus ? Math.round(g.lulus * faktorKesukaran(usul)) : g.ditolak; }   // v14.58
    else if (pendirian === 'berkecuali') { ip = 0; }
    else { ip = padan ? g.padan : g.tidakPadan; }
    if (padan) { reputasi = Math.round((pendirian === 'sokong' ? 1 : -1) * usul.nilai * CONFIG.KREDIT[peranan] * (peranan === 'pembawa' && usul.nilai < 0 ? CONFIG.REP_BURUK : 1)); }   // v14.58: usul buruk dibawa lulus
    return { ip: ip, reputasi: reputasi, padan: padan };
  }


  /* ------------------------------------------------------------------------
     4b. STATUS PERWAKILAN DAN LANGKAH SETERUSNYA
     ------------------------------------------------------------------------ */
  function bulanKe(p, peringkat) {
    var w = tetingkap(p, peringkat);
    return w ? { label: w.label, mula: w.mula, tamat: w.tamat, status: w.status, jarak: w.status === 'belum_tiba' ? w.mula - p.bulan : 0 } : null;
  }

  /**
   * Status kelayakan hadir ke Mesyuarat Perwakilan Bahagian dan PAU.
   * Pulang { bahagian:{layak,lencana,sumber,sebab,tetingkap}, pau:{...} }
   * lencana = "Perwakilan Bahagian" / "Perwakilan PAU" (null jika bukan perwakilan, cth. pemegang jawatan Bahagian).
   */
  function getStatusPerwakilan(profil) {
    var p = profil || S.loadPlayer();
    if (!p) { return null; }
    var g = pegangan(p);
    var b = { layak: false, lencana: null, sumber: '', sebab: '', tetingkap: bulanKe(p, 'bahagian') };
    if (g.pw.sah) { b.layak = true; b.lencana = 'Perwakilan Bahagian ' + p.tahun; b.sumber = 'Menang kerusi Perwakilan Cawangan ke Bahagian (sah tahun ' + p.tahun + ' sahaja)'; }
    else if (p.perwakilan && p.perwakilan.g10 === p.tahun) { b.layak = true; b.lencana = (mz(p, 'g10') ? 'Wakil ' : 'G10 ') + (NAMA_SAYAP[sayapPemain(p)] || 'Sayap') + ' ' + p.tahun; b.sumber = mz(p, 'g10') ? 'Terpilih sebagai wakil sayap ke Mesyuarat Perwakilan Bahagian (sah tahun ' + p.tahun + ' sahaja)' : 'Terpilih dalam G10 (10 wakil sayap) di Mesyuarat Perwakilan Sayap Bahagian (sah tahun ' + p.tahun + ' sahaja)'; }
    else if (g.exB.sah) { b.layak = true; b.sumber = 'Ex-officio sebagai ' + g.exB.sumber; }
    else { b.sebab = (g.pw.luput ? 'Mandat perwakilan tahun lepas sudah luput. ' : '') + 'Menangi kerusi Perwakilan Cawangan semasa Persidangan Tahunan Cawangan (bulan 4-5) tahun ' + p.tahun + '.'; }

    var u = { layak: false, lencana: null, sumber: '', sebab: '', tetingkap: bulanKe(p, 'pau') };
    if (g.pp.sah) { u.layak = true; u.lencana = 'Perwakilan PAU ' + p.tahun; u.sumber = 'Menang kerusi Perwakilan Bahagian ke PAU (sah tahun ' + p.tahun + ' sahaja)'; }
    else if (g.exP.sah) { u.layak = true; u.sumber = 'Ex-officio sebagai ' + g.exP.sumber; }
    else { u.sebab = 'Menangi kerusi Perwakilan Bahagian semasa Mesyuarat Perwakilan Bahagian (bulan 6) tahun ' + p.tahun + ', atau pegang jawatan Ketua Bahagian / Pusat.'; }
    return { tahun: p.tahun, bulan: p.bulan, bahagian: b, pau: u };
  }

  /** Senarai langkah yang disyorkan selepas satu mesyuarat ditutup. */
  function langkahSeterusnya(p, peringkat) {
    var langkah = [], sp = getStatusPerwakilan(p), K = kalendar();
    function buka(sasaran, nama, st) {
      var w = st.tetingkap;
      if (st.layak) {
        langkah.push('Anda layak hadir ' + nama + (st.lencana ? ' sebagai ' + st.lencana : '') + '. ' +
          (w ? (w.status === 'dibuka' ? 'Dibuka sekarang (' + w.label.replace('Bulan', 'bulan') + ').' : w.status === 'belum_tiba' ? 'Dibuka pada ' + w.label.replace('Bulan', 'bulan') + ', ' + w.jarak + ' bulan lagi.' : 'Musim tahun ini sudah tamat.') : ''));
      } else { langkah.push('Anda belum layak hadir ' + nama + '. ' + st.sebab); }
    }
    if (adalahSayap(peringkat)) {                                          // v6.1: selepas mesyuarat sayap, mesyuarat utama dibuka
      var ut = INDUK[peringkat], db = usulDibawa(p, ut), wu = tetingkap(p, ut);
      langkah.push(db ? 'Usul "' + db.tajuk + '" diluluskan dan akan dibawa oleh sayap anda ke ' + PERINGKAT[ut].nama + '.' : 'Tiada usul sayap yang diluluskan, jadi tiada usul sayap dibawa ke ' + PERINGKAT[ut].nama + '.');
      var pw = p.perwakilan || {}, Nn = NAMA_SAYAP[sayapPemain(p)] || 'Sayap';
      if (peringkat === 'sayap_cawangan' && mz(p, 'sayapKongres')) { langkah.push(pw.sayapCawangan === p.tahun ? 'Anda terpilih sebagai Wakil ' + Nn + ' Cawangan ke Kongres ' + Nn + ' Kebangsaan.' : 'Anda bukan Wakil ' + Nn + ' Cawangan tahun ini.'); }   // v13.93: DAP
      else if (peringkat === 'sayap_cawangan') { langkah.push(pw.sayapCawangan === p.tahun ? 'Anda terpilih sebagai wakil ' + Nn + ' Cawangan ke Mesyuarat Perwakilan ' + Nn + ' Bahagian (bulan 6).' : 'Anda bukan wakil ' + Nn + ' Cawangan tahun ini, jadi tidak boleh hadir Mesyuarat Perwakilan ' + Nn + ' Bahagian kecuali memegang jawatan Bahagian/Pusat.'); }
      if (peringkat === 'sayap_bahagian' && mz(p, 'tanpaG10') && mz(p, 'g2Kerusi')) { langkah.push(pw.g2 === p.tahun ? 'Anda terpilih sebagai Perwakilan ' + Nn + ' Bahagian dan layak hadir Perhimpunan ' + Nn + ' Pusat.' : 'Anda bukan Perwakilan ' + Nn + ' Bahagian tahun ini.'); }   // v14.3
      if (peringkat === 'sayap_bahagian' && !mz(p, 'tanpaG10')) {
        if (mz(p, 'g10')) { langkah.push(pw.g10 === p.tahun ? 'Anda terpilih sebagai Wakil ' + Nn + ' ke Mesyuarat Perwakilan Bahagian.' : 'Anda bukan Wakil ' + Nn + ' ke Mesyuarat Perwakilan Bahagian tahun ini.'); }   // v14.3
        else { langkah.push(pw.g10 === p.tahun ? 'Anda terpilih dalam G10 ' + Nn + ' dan layak hadir Mesyuarat Perwakilan Bahagian.' : 'Anda tidak termasuk dalam G10 ' + Nn + ' tahun ini.'); }
        if (!mz(p, 'tanpaG2')) { langkah.push(pw.g2 === p.tahun ? 'Anda terpilih dalam G2 ' + Nn + ' dan layak hadir Perhimpunan ' + Nn + ' Pusat (bulan 9).' : 'Anda tidak termasuk dalam G2 ' + Nn + ' tahun ini.'); }
      }
      if (bolehHadir(p, ut).ok) { langkah.push('Anda kini boleh memulakan ' + PERINGKAT[ut].nama + (wu && wu.status === 'belum_tiba' ? ' (dibuka pada ' + wu.label.replace('Bulan', 'bulan') + ').' : '.')); }
      else { langkah.push('Anda belum layak hadir ' + PERINGKAT[ut].nama + ' melalui laluan sayap. ' + bolehHadir(p, ut).sebab); }
    }
    else if (peringkat === 'cawangan') { buka('bahagian', 'Mesyuarat Perwakilan Bahagian', sp.bahagian); }
    else if (peringkat === 'bahagian') { buka('pau', 'Perhimpunan Agung (PAU)', sp.pau); }
    else { langkah.push('Perhimpunan Agung tahun ' + p.tahun + ' selesai. Bulan 10 hingga 12 ialah fasa pasca-PAU. Mandat perwakilan anda tamat pada hujung tahun; bertanding semula di Cawangan tahun depan.'); }
    if (K) {
      var tk = K.getTakwim(p);
      langkah.push('Tekan "Teruskan ke Bulan ' + tk.bulanSeterusnya + '" untuk menyambung permainan; AP dan Dana akan diperbaharui.');
    }
    return langkah;
  }

  function nilaiSumber(p) { return { ip: p.ip, myr: p.myr, ap: p.ap, reputasi: p.reputasi }; }
  function beza(a, b) { return { ip: b.ip - a.ip, myr: b.myr - a.myr, ap: b.ap - a.ap, reputasi: b.reputasi - a.reputasi }; }

  /** Ringkasan tersimpan bagi peringkat yang sudah selesai (dengan langkah dikira semula). */
  function getRingkasan(peringkat, profil) {
    var p = profil || S.loadPlayer();
    if (!p || !PERINGKAT[peringkat]) { return null; }
    labelSayap(p);
    var m = keadaanMesyuarat(p)[peringkat];
    if (!m || m.status !== 'selesai' || !m.ringkasan) { return null; }
    var r = salin(m.ringkasan);
    r.peringkat = peringkat; r.nama = PERINGKAT[peringkat].nama; r.tahun = p.tahun;
    r.perwakilanStatus = getStatusPerwakilan(p);
    r.langkah = langkahSeterusnya(p, peringkat);
    r.baki = nilaiSumber(p);
    return r;
  }

  /* ------------------------------------------------------------------------
     5. API
     ------------------------------------------------------------------------ */

  /** Senarai peranan dan kos untuk melukis butang. */
  function senaraiPeranan() {
    return [
      { id: 'pembawa', nama: 'Pembawa Usul', kosAP: CONFIG.KOS_AP.pembawa, pendirian: ['sokong'], penerangan: 'Membawa usul. Kredit penuh jika lulus, IP berkurang jika ditolak.' },
      { id: 'pembahas', nama: 'Pembahas', kosAP: CONFIG.KOS_AP.pembahas, pendirian: ['sokong', 'bantah'], penerangan: 'Berbahas menyokong atau membantah. Kredit separuh.' },
      { id: 'undi', nama: 'Mengundi', kosAP: CONFIG.KOS_AP.undi, pendirian: ['sokong', 'bantah', 'berkecuali'], penerangan: 'Mengundi sahaja. Kesan kecil dan percuma.' }
    ];
  }

  /** Status ketiga-tiga peringkat. Untuk lukisan dashboard. */
  function getKeadaanMesyuarat(profil) {
    var p = profil || S.loadPlayer();
    if (!p) { return null; }
    var ms = keadaanMesyuarat(p); labelSayap(p);
    var sy = sayapPemain(p);
    return {
      tahun: p.tahun, pemilihan: pemilihanAktif(p),
      peringkat: URUTAN.filter(function (k) { return mz(p, 'tanpaStruktur') ? k === 'pau' : p.parti === 'MUDA' ? k === 'bahagian' || k === 'pau' : !adalahSayap(k) || !!sy; }).map(function (k) {
        var st = statusPeringkat(p, ms, k), m = ms[k], agenda = m ? m.agenda : null;
        return {
          kod: k, nama: PERINGKAT[k].nama, jenisUsul: PERINGKAT[k].jenisUsul,
          status: st.status, sebab: st.sebab, tetingkap: tetingkap(p, k),
          bilUsul: agenda ? agenda.filter(function (a) { return a.jenis !== 'pemilihan'; }).length : null,
          bilSelesai: agenda ? agenda.filter(function (a) { return a.jenis !== 'pemilihan' && a.status === 'selesai'; }).length : null,
          agenda: agenda, ringkasan: m && m.ringkasan ? m.ringkasan : null, sayap: adalahSayap(k), induk: INDUK[k] || null
        };
      })
    };
  }

  function mulaMesyuarat(peringkat) {
    if (!PERINGKAT[peringkat]) { return gagal('tidak_dikenali', 'Peringkat tidak dikenali: ' + peringkat); }
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    labelSayap(p);
    var Et = typeof globalThis !== 'undefined' ? globalThis.MyPolitikEtika : null;     // hak keahlian (Fasal 20.10)
    if (Et) { var hak = Et.semakHak(p, 'perwakilan'); if (!hak.boleh) { return gagal('hak_dicabut', hak.sebab); } }
    var PPm = typeof globalThis !== 'undefined' ? globalThis.MyPolitikPPP : null, hP = PPm && PPm.halangan ? PPm.halangan(p) : null;      // v13.8: PPP dibekukan ROS
    if (hP) { return gagal('dibekukan', hP); }
    var ms = keadaanMesyuarat(p), st = statusPeringkat(p, ms, peringkat);
    if (st.status === 'selesai') { return gagal('selesai', PERINGKAT[peringkat].nama + ' tahun ' + p.tahun + ' sudah selesai.'); }
    if (st.status === 'sedang') { return gagal('sedang', PERINGKAT[peringkat].nama + ' sedang berjalan.'); }
    if (st.status !== 'boleh_mula') { return gagal(st.status, st.sebab); }

    ms[peringkat] = { status: 'sedang', mula: new Date().toISOString(), bulanMula: p.bulan, asas: nilaiSumber(p), agenda: janaAgenda(p, peringkat), ringkasan: null };
    var M2s = m2(), sis = M2s && M2s.sisipAgenda ? M2s.sisipAgenda(p, peringkat, ms[peringkat].agenda) : null;   // v14.79: draf usul pemain & usul tergempar
    if (sis) { ms[peringkat].agenda = sis.agenda; }
    var ul = Object.assign({}, p.usulLalu || {});                                   // v14.58: rekod usul kolam yang dibahas
    ul[peringkat] = (ul[peringkat] || []).concat(ms[peringkat].agenda.filter(function (u) { return u.sumber === 'kolam'; }).map(function (u) { return u.kod; })).slice(-CONFIG.ULANG_SIMPAN);
    var r = S.applyEffects({}, {
      kiraTindakan: false, patch: sis ? { mesyuarat: ms, usulLalu: ul, mesy2: sis.mesy2 } : { mesyuarat: ms, usulLalu: ul },
      log: { tindakan: 'mula_mesyuarat', nama: PERINGKAT[peringkat].nama + ' ' + p.tahun, peringkat: peringkat }
    });
    if (!r.ok) { return r; }
    return { ok: true, mesej: PERINGKAT[peringkat].nama + ' dimulakan. ' + ms[peringkat].agenda.length + ' perkara dalam agenda.' + (sis && sis.nota.length ? ' ' + sis.nota.join(' ') : ''), mesyuarat: ms[peringkat], profil: r.profil };
  }

  /**
   * Pilih peranan bagi satu usul dan selesaikan usul itu serta-merta.
   * peranan: 'pembawa' | 'pembahas' | 'undi'
   * pendirian: 'sokong' | 'bantah' | 'berkecuali' (berkecuali hanya untuk peranan 'undi').
   * Pembawa sentiasa menyokong. Pembawa tidak boleh dipilih untuk Ucapan Dasar.
   * opts: { rng } untuk ujian.
   */
  function pilihPeranan(peringkat, usulId, peranan, pendirian, opts) {
    opts = opts || {};
    if (!PERINGKAT[peringkat]) { return gagal('tidak_dikenali', 'Peringkat tidak dikenali: ' + peringkat); }
    if (!CONFIG.KOS_AP.hasOwnProperty(peranan)) { return gagal('peranan', 'Peranan tidak sah: ' + peranan); }
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    labelSayap(p);
    var ms = keadaanMesyuarat(p), m = ms[peringkat];
    if (!m || m.status !== 'sedang') { return gagal('belum_mula', 'Mulakan ' + PERINGKAT[peringkat].nama + ' dahulu.'); }

    var usul = null;
    m.agenda.forEach(function (a) { if (a.id === usulId) { usul = a; } });
    if (!usul || usul.jenis === 'pemilihan') { return gagal('tiada_usul', 'Usul tidak ditemui: ' + usulId); }
    if (usul.status === 'selesai') { return gagal('sudah_selesai', 'Usul ini sudah diputuskan.'); }
    if (peranan === 'pembawa' && usul.jenis === 'ucapan_dasar') { return gagal('peranan', 'Ucapan Dasar disampaikan oleh Presiden. Pilih Pembahas atau Mengundi.'); }

    if (peranan === 'pembawa') { pendirian = 'sokong'; }
    var sah = peranan === 'pembahas' ? ['sokong', 'bantah'] : ['sokong', 'bantah', 'berkecuali'];
    if (sah.indexOf(pendirian) < 0) { return gagal('pendirian', 'Pendirian tidak sah untuk ' + peranan + ': ' + pendirian); }
    if (p.ap < CONFIG.KOS_AP[peranan]) { return gagal('ap', 'AP tidak mencukupi (perlu ' + CONFIG.KOS_AP[peranan] + ').'); }

    var rng = opts.rng || Math.random;
    var M2p = m2(), ub = M2p && M2p.ubahSuai ? M2p.ubahSuai(p, peringkat, usul, peranan, pendirian, opts) : null;   // v14.79: lobi, bahas interaktif, draf / tergempar, pakatan
    var hasil = opts.sokonganTetap != null ? kiraUndi(clamp(Math.round(Number(opts.sokonganTetap) || 0), 0, 100), bilHadir(p, peringkat)) :   // v16.31: undi blok PAU (js/mini-game.js)
      selesaikanUsul(usul, pengaruhPemain(p, peringkat, peranan, pendirian) + (ub ? ub.pengaruh : 0), bilHadir(p, peringkat), rng);
    var kesan = kesanPeranan(peranan, pendirian, hasil.lulus, usul);
    if (ub && kesan.ip > 0 && ub.faktorIP !== 1) { kesan.ip = Math.round(kesan.ip * ub.faktorIP); }
    if (ub && ub.rep) { kesan.reputasi += ub.rep; }
    if (peranan === 'pembawa' && !hasil.lulus) { kesan.ip = ipKalah(p); }               // v14.61: penalti diredam
    var ipTerima = kesan.ip > 0 && S.ipSebenar ? S.ipSebenar(p, kesan.ip) : kesan.ip;   // v13.43 (baris 33): simpan IP sebenar selepas redaman, bukan nilai asas
    var sokP = sokonganPeranan(peringkat, peranan, kesan.padan, hasil.lulus);            // v14.61: ganjaran Sokongan (tidak diredam)

    usul.status = 'selesai';
    usul.pilihan = { peranan: peranan, pendirian: pendirian };
    usul.keputusan = { lulus: hasil.lulus, sokongan: hasil.sokongan, hadir: hasil.hadir, undiSokong: hasil.undiSokong, undiBantah: hasil.undiBantah, padan: kesan.padan, ip: ipTerima, ipAsas: kesan.ip, reputasi: kesan.reputasi, ganjaran: sokP };   // v17.58: dahulu kunci 'sokongan' dua kali, jadi peratus sokongan usul Presiden terpapar rosak dan susunan usul sayap salah

    // v7.54: usul isu tempatan (Sembang Warung) yang LULUS menyelesaikan isu itu pada papan Isu Tempatan; akar umbi +3.
    var patchUsul = { mesyuarat: ms }, kesetiaanUsul = null, isuSelesai = null;
    if (hasil.lulus && usul.sumber === 'sembang_warung' && Array.isArray(p.isu)) {
      var kodIsu = String(usul.kod || '').replace(/^isu_/, '');
      var senaraiIsu = p.isu.map(function (x) { return x; }), ix = -1;
      senaraiIsu.forEach(function (x, n) { if (ix < 0 && x && x.kod === kodIsu && !x.selesai) { ix = n; } });
      if (ix >= 0) {
        isuSelesai = senaraiIsu[ix];
        senaraiIsu[ix] = Object.assign({}, isuSelesai, { selesai: true, cara: 'usul', selesaiTahun: p.tahun, selesaiBulan: p.bulan });
        patchUsul.isu = senaraiIsu; kesetiaanUsul = { akarUmbi: 3 };
      }
    }
    var kesanUsul = { ap: -CONFIG.KOS_AP[peranan], ip: kesan.ip, reputasi: kesan.reputasi };
    if (sokP) { kesetiaanUsul = kesetiaanUsul || {}; Object.keys(sokP).forEach(function (k) { kesetiaanUsul[k] = (kesetiaanUsul[k] || 0) + sokP[k]; }); }
    if (ub && ub.kesetiaan) { kesetiaanUsul = kesetiaanUsul || {}; Object.keys(ub.kesetiaan).forEach(function (k) { kesetiaanUsul[k] = (kesetiaanUsul[k] || 0) + ub.kesetiaan[k]; }); }
    if (ub) { patchUsul.mesy2 = p.mesy2; }   // v14.79
    if (kesetiaanUsul) { kesanUsul.kesetiaan = kesetiaanUsul; }
    var r = S.applyEffects(kesanUsul, {
      patch: patchUsul,
      log: { tindakan: 'usul_' + peranan, nama: usul.tajuk + ' (' + peranan + ', ' + pendirian + ')', peringkat: peringkat }
    });
    if (!r.ok) { return r; }

    var nama = { pembawa: 'Pembawa', pembahas: 'Pembahas', undi: 'Mengundi' }[peranan];
    var mesej = nama + ' (' + pendirian + '): usul ' + (hasil.lulus ? 'LULUS' : 'DITOLAK') + ' dengan ' + hasil.undiSokong + ' sokong dan ' +
                hasil.undiBantah + ' bantah. ' + S.ringkasPerubahan(r.perubahan) + '.' + (isuSelesai ? ' Isu tempatan diselesaikan: ' + isuSelesai.tajuk + ' (Akar Umbi +3).' : '') + (ub && ub.nota.length ? ' ' + ub.nota.join(' ') : '');
    return { ok: true, mesej: mesej, keputusan: usul.keputusan, usul: usul, perubahan: r.perubahan, profil: r.profil };
  }

  /** v14.61: pemain ialah pengerusi mesyuarat peringkat ini (Ketua Cawangan / Ketua Bahagian / Ketua Sayap). Pulang nama jawatan atau null. */
  function pengerusi(p, peringkat) {
    if (!J || !J.pegang || !p) { return null; }
    var w = sayapPemain(p), kod = { cawangan: 'ketua_cawangan', bahagian: 'ketua_bahagian', sayap_cawangan: w ? 'sayap_cawangan_' + w : null, sayap_bahagian: w ? 'sayap_bahagian_' + w : null }[peringkat];
    if (!kod || !J.pegang(p, kod)) { return null; }
    var j = (J.getJawatan ? J.getJawatan(p) : []).filter(function (x) { return x.kod === kod; })[0];
    return (j && j.jawatan) || kod;
  }
  /** v14.61: pengerusi tidak membuka mesyuarat sendiri sebelum musim tamat (dipanggil oleh calendar.tutupMusim). */
  function pengerusiPonteng(peringkat) {
    var p = S.loadPlayer(), jw = pengerusi(p, peringkat); if (!jw) { return null; }
    var k = CONFIG.PENGERUSI_PONTENG[String(peringkat).replace(/^sayap_/, '')]; if (!k) { return null; }
    var r = S.applyEffects({ kesetiaan: salin(k) }, { kiraTindakan: false, log: { tindakan: 'pengerusi_ponteng', nama: PERINGKAT[peringkat].nama + ' tidak dipengerusikan', peringkat: peringkat } });
    if (!r.ok) { return null; }
    return { jenis: 'pengerusi_ponteng', mesej: 'Sebagai ' + jw + ', anda tidak mempengerusikan ' + PERINGKAT[peringkat].nama + '. ' + S.ringkasPerubahan(r.perubahan) + '.' };
  }
  function presidenPemain(p) { var l = Array.isArray(p && p.jawatanList) ? p.jawatanList : []; return /^Presiden$/i.test(String((p && p.jawatan) || '')) || l.some(function (j) { return /^Presiden$/i.test(String(j && j.jawatan || '')); }); }
  /** v13.22: Presiden menyampaikan Ucapan Dasar dengan tema pilihan. */
  function ucapanPresiden(peringkat, usulId, kodTema, opts) {
    opts = opts || {};
    var p = S.loadPlayer(); if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    if (!presidenPemain(p)) { return gagal('bukan_presiden', 'Hanya Presiden menyampaikan Ucapan Dasar.'); }
    labelSayap(p);
    var ms = keadaanMesyuarat(p), m = ms[peringkat];
    if (!m || m.status !== 'sedang') { return gagal('belum_mula', 'Mulakan mesyuarat dahulu.'); }
    var usul = null; m.agenda.forEach(function (a) { if (a.id === usulId) { usul = a; } });
    if (!usul || usul.jenis !== 'ucapan_dasar') { return gagal('tiada_usul', 'Ucapan Dasar tidak ditemui.'); }
    if (usul.status === 'selesai') { return gagal('sudah_selesai', 'Ucapan Dasar sudah disampaikan.'); }
    var tm = TEMA_PRESIDEN.filter(function (x) { return x.kod === kodTema; })[0]; if (!tm) { return gagal('tema', 'Tema tidak sah.'); }
    if ((Number(p.ap) || 0) < UCAPAN.ap) { return gagal('ap', 'AP tidak mencukupi (perlu ' + UCAPAN.ap + ').'); }
    var rng = opts.rng || Math.random, kes = p.kesetiaan || {};
    var sok = clamp(Math.round(55 + ((Number(p.reputasi) || 50) - 50) * 0.6 + ((Number(kes.perwakilan) || 40) - 40) * 0.3 + tm.mod + (rng() * 20 - 10)), 5, 95);
    var terima = sok >= UCAPAN.ambang, rep = tm.reputasi, gagalRisiko = false, kset = {}, k;
    if (tm.gagal && rng() < tm.gagal.peluang) { gagalRisiko = true; rep = tm.gagal.reputasi; }
    if (!terima && rep > 0) { rep = Math.round(rep / 2); }
    if (tm.kesetiaan && !gagalRisiko) { for (k in tm.kesetiaan) { kset[k] = tm.kesetiaan[k]; } }
    if (!terima) { kset.penentang = (kset.penentang || 0) + UCAPAN.penentangKurang; }
    var patch = { mesyuarat: ms }, R = typeof globalThis !== 'undefined' ? globalThis.MyPolitikPRU : null, PK = typeof globalThis !== 'undefined' ? globalThis.MyPolitikPRK : null;
    if (tm.hubungan && R && R.getPRU) { var pru = R.getPRU(p); pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) + tm.hubungan, 0, 100); patch.pru = pru; }
    if (tm.sentimen && PK && PK.getPRK) { var prk = PK.getPRK(p); prk.sentimen = clamp((Number(prk.sentimen) || 0) + tm.sentimen, -20, 20); patch.prk = prk; }
    usul.status = 'selesai'; usul.pilihan = { peranan: 'presiden', pendirian: tm.kod };
    usul.keputusan = { lulus: terima, sokongan: sok, tema: tm.nama, reputasi: rep, ip: terima ? (S.ipSebenar ? S.ipSebenar(p, UCAPAN.ip) : UCAPAN.ip) : 0, ipAsas: terima ? UCAPAN.ip : 0, gagalRisiko: gagalRisiko };
    usul.tajuk = 'Ucapan Dasar Presiden: ' + tm.nama;
    var kesan = { ap: -UCAPAN.ap, reputasi: rep, ip: terima ? UCAPAN.ip : 0 }; if (Object.keys(kset).length) { kesan.kesetiaan = kset; }
    var r = S.applyEffects(kesan, { patch: patch, log: { tindakan: 'ucapan_presiden', nama: 'Ucapan Dasar Presiden: ' + tm.nama + ' (' + sok + '% sokongan)', peringkat: peringkat } });
    if (!r.ok) { return r; }
    if (gagalRisiko && tm.gagal.tular) { try { var TL = globalThis.MyPolitikTular; if (TL && TL._cipta) { TL._cipta('bulanan', { rng: rng }); } } catch (eT) { /* abaikan */ } }
    var mesej = 'Ucapan Dasar "' + tm.nama + '": ' + sok + '% perwakilan menyokong (' + (terima ? 'diterima' : 'kurang sambutan') + ').' + (gagalRisiko ? ' Serangan anda dikritik dan menjadi tular.' : '') + ' ' + S.ringkasPerubahan(r.perubahan) + '.';
    return { ok: true, mesej: mesej, keputusan: usul.keputusan, usul: usul, perubahan: r.perubahan, profil: r.profil };
  }

  /**
   * Tutup mesyuarat: usul yang tidak disertai diputuskan tanpa kesan pada pemain,
   * kemudian pemilihan perwakilan peringkat itu dijalankan (tahun pemilihan sahaja).
   * opts: { rng }
   */
  function tutupMesyuarat(peringkat, opts) {
    opts = opts || {};
    if (!PERINGKAT[peringkat]) { return gagal('tidak_dikenali', 'Peringkat tidak dikenali: ' + peringkat); }
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    labelSayap(p);
    var ms = keadaanMesyuarat(p), m = ms[peringkat];
    if (!m || m.status !== 'sedang') { return gagal('belum_mula', PERINGKAT[peringkat].nama + ' tidak sedang berjalan.'); }

    // 1. Pemilihan dijalankan dahulu kerana ia mengubah profil (jawatan, perwakilan).
    var pemilihan = [], sebelumPemilihan = nilaiSumber(p);
    if (adaPemilihan(p, peringkat)) {
      pemilihan = E.jalankanPemilihanPeringkat(peringkat, { rng: opts.rng });
    }
    var kertas = E && E.jalankanKertas ? E.jalankanKertas(peringkat) : null;          // v14.27: jawatan lain dalam kertas undi anda

    // 2. Muat semula profil dan putuskan baki usul.
    p = S.loadPlayer();
    var kesanPemilihan = beza(sebelumPemilihan, nilaiSumber(p));
    ms = keadaanMesyuarat(p); m = ms[peringkat];
    var rng = opts.rng || Math.random, hadir = bilHadir(p, peringkat), tanpaPenyertaan = [];
    m.agenda.forEach(function (a) {
      if (a.jenis === 'pemilihan') {
        var hs = pemilihan.filter(function (x) { return x.ok; });
        a.status = 'selesai';
        a.keputusan = hs.length ? { dijalankan: true, bil: hs.length, menang: hs.filter(function (x) { return x.keputusan.menang; }).length } : { dijalankan: false, bil: 0, menang: 0 };
      } else if (a.status !== 'selesai') {
        var k = selesaikanUsul(a, Number(a.lobiBonus) || 0, hadir, rng);   // v14.79: lobi kekal walaupun pemain tidak berbahas
        a.status = 'selesai'; a.pilihan = null;
        a.keputusan = { lulus: k.lulus, sokongan: k.sokongan, hadir: k.hadir, undiSokong: k.undiSokong, undiBantah: k.undiBantah, padan: false, ip: 0, reputasi: 0 };
        tanpaPenyertaan.push(a.tajuk);
      }
    });

    var usulList = m.agenda.filter(function (a) { return a.jenis !== 'pemilihan'; });
    var ringkasan = {
      lulus: usulList.filter(function (a) { return a.keputusan.lulus; }).length,
      ditolak: usulList.filter(function (a) { return !a.keputusan.lulus; }).length,
      disertai: usulList.filter(function (a) { return a.pilihan; }).length,
      tanpaPenyertaan: tanpaPenyertaan.length,
      pemilihan: pemilihan.filter(function (x) { return x.ok; }).map(function (x) {
        var k = x.keputusan;
        return { kod: k.kod, jawatan: k.jawatan, menang: k.menang, kedudukan: k.kedudukan, jumlahCalon: k.jumlahCalon, kerusi: k.kerusi, undi: k.undi, bahagian: k.bahagian, kolej: k.kolej, ip: x.perubahan ? x.perubahan.ip : 0 };
      }),
      bulanTutup: p.bulan,
      usul: usulList.map(function (a) {
        var k = a.keputusan, pl = a.pilihan;
        return { tajuk: a.tajuk, lulus: k.lulus, undiSokong: k.undiSokong, undiBantah: k.undiBantah, hadir: k.hadir,
                 pilihan: pl ? { peranan: pl.peranan, pendirian: pl.pendirian } : null, padan: !!k.padan, ip: k.ip || 0, ipAsas: k.ipAsas != null ? k.ipAsas : (k.ip || 0), reputasi: k.reputasi || 0 };
      }),
      tidakDidaftar: (E && adaPemilihan(p, peringkat) ? E.senaraiPertandingan(p) : []).filter(function (c) {
        return c.peringkat === (peringkat === 'pau' ? 'pusat' : peringkat) && c.terbuka && !c.didaftar && !c.selesai && !c.pertahan;
      }).map(function (c) { return c.jawatan; }),
      peristiwa: [],
      kertas: kertas || null
    };
    ringkasan.usulDibawa = null;                                              // v6.1: satu usul sayap dibawa ke mesyuarat utama
    if (adalahSayap(peringkat)) {
      var calon = m.agenda.filter(function (a) { return a.jenis === 'usul' && a.keputusan && a.keputusan.lulus && a.nilai > 0; });
      calon.sort(function (a, b) {
        var pa = a.pilihan && a.pilihan.peranan === 'pembawa' ? 1 : 0, pb = b.pilihan && b.pilihan.peranan === 'pembawa' ? 1 : 0;
        return pb - pa || b.keputusan.sokongan - a.keputusan.sokongan;
      });
      if (calon.length) {
        var c = calon[0];
        ringkasan.usulDibawa = { kod: c.kod, tajuk: c.tajuk, penerangan: c.penerangan, populariti: c.populariti, nilai: c.nilai, sayap: sayapPemain(p), ke: PERINGKAT[INDUK[peringkat]].nama };
      }
    }
    var apUsul = 0;
    usulList.forEach(function (a) { if (a.pilihan) { apUsul += CONFIG.KOS_AP[a.pilihan.peranan] || 0; } });
    ringkasan.perubahan = {
      ip: ringkasan.usul.reduce(function (n, u) { return n + u.ip; }, 0) + kesanPemilihan.ip,
      reputasi: ringkasan.usul.reduce(function (n, u) { return n + u.reputasi; }, 0) + kesanPemilihan.reputasi,
      ap: -apUsul + kesanPemilihan.ap,
      myr: kesanPemilihan.myr
    };
    ringkasan.perubahanUsulIP = ringkasan.usul.reduce(function (n, u) { return n + u.ip; }, 0);
    ringkasan.perubahanPemilihanIP = kesanPemilihan.ip;
    pemilihan.forEach(function (x) { if (x.ok) { x.peristiwa.forEach(function (e) { ringkasan.peristiwa.push(e.mesej); }); } });
    m.status = 'selesai'; m.tamat = new Date().toISOString(); m.ringkasan = ringkasan;
    var M2t = m2(), st2 = M2t && M2t.selepasTutup ? M2t.selepasTutup(p, peringkat, m) : null;   // v14.79: minit, resolusi, pakatan dimungkiri

    var r = S.applyEffects(st2 ? st2.kesan : {}, {
      kiraTindakan: false, patch: st2 ? { mesyuarat: ms, mesy2: st2.mesy2 } : { mesyuarat: ms },
      log: { tindakan: 'tutup_mesyuarat', nama: PERINGKAT[peringkat].nama + ' ' + p.tahun + ' ditutup', peringkat: peringkat }
    });
    if (!r.ok) { return r; }

    var peristiwa = [];
    pemilihan.forEach(function (x) { if (x.ok) { x.peristiwa.forEach(function (e) { peristiwa.push(e); }); } });
    var mesej = PERINGKAT[peringkat].nama + ' ditutup. ' + ringkasan.lulus + ' usul lulus, ' + ringkasan.ditolak + ' ditolak.' +
      (adalahSayap(peringkat) ? (ringkasan.usulDibawa ? ' Usul dibawa ke ' + ringkasan.usulDibawa.ke + ': ' + ringkasan.usulDibawa.tajuk + '.' : ' Tiada usul dibawa ke mesyuarat utama.') : '');
    pemilihan.forEach(function (x) { if (x.ok) { mesej += ' ' + x.mesej; } else { mesej += ' ' + x.ralat; } });
    var penuh = getRingkasan(peringkat, r.profil);
    return { ok: true, mesej: mesej, ringkasan: penuh || ringkasan, pemilihan: pemilihan, peristiwa: peristiwa, profil: r.profil };
  }

  return {
    CONFIG: CONFIG,
    TEMA_PRESIDEN: TEMA_PRESIDEN, UCAPAN: UCAPAN, presidenPemain: presidenPemain, ucapanPresiden: ucapanPresiden,
    PERINGKAT: PERINGKAT,
    KOLAM: KOLAM, KOLAM_PARTI: KOLAM_PARTI, TEMA_PARTI: TEMA_PARTI, senaraiPusat: senaraiPusat, peranSayap: peranSayap, bilHadir: bilHadir, janaAgendaUji: janaAgenda,
    jangkaSokongan: jangkaSokongan, pengerusi: pengerusi, pengerusiPonteng: pengerusiPonteng, sokonganPeranan: sokonganPeranan, popBersih: popBersih, senaraiPeranan: senaraiPeranan, kesukaran: kesukaran, faktorKesukaran: faktorKesukaran, pengaruhPemain: pengaruhPemain,
    getKeadaanMesyuarat: getKeadaanMesyuarat,
    getStatusPerwakilan: getStatusPerwakilan,
    getRingkasan: getRingkasan,
    mulaMesyuarat: mulaMesyuarat,
    pilihPeranan: pilihPeranan,
    tutupMesyuarat: tutupMesyuarat
  };
});
/* js/mesyuarat2.js */
;/* ==========================================================================
   Nusa Politik — js/mesyuarat2.js   (v14.79, mockup dipersetujui "Expand mesyuarat")
   Lanjutan Mesyuarat & Usul (js/meeting.js):
     A  Gubal usul sendiri (isu, nada, penyokong usul / seconder) dimasukkan ke agenda mesyuarat seterusnya.
     B  Lobi perwakilan: telefon (AP), jamuan (RM, risiko politik wang), pakatan puak (terikat menyokong usul lain).
     C  Perbahasan interaktif: 2 hujah + celahan; sorakan dewan menjadi pengaruh tambahan.
     D  Pindaan usul oleh penentang (terima: lebih mudah lulus, nilai berkurang).
     E  Usul tergempar (Bahagian / PAU, berbenih).
     F  Resolusi: usul lulus dijejak 12 bulan (dilaksana / diabaikan); pantau pelaksanaan.
     G  Mesyuarat AJK bulanan untuk pemegang jawatan (satu keputusan; ponteng 3 kali = amaran).
     H  Usul tidak percaya: kumpul tandatangan ⅓ perwakilan Bahagian untuk Mesyuarat Agung Khas; Ketua Bahagian boleh menjadi sasaran.
     I  Minit & rekod usul pemain.
   Disimpan dalam profil.mesy2. Semua nama NPC rekaan. Angka ialah andaian permainan.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikMesyuarat2 = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } if (typeof require === 'function') { try { return require('./' + fail); } catch (e) { return null; } } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function M() { return modul('MyPolitikMeeting', 'meeting.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function gagal(r) { return { ok: false, ralat: r }; }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rngB(seed) { var Sv = S(); return Sv && Sv.rngBerbenih ? Sv.rngBerbenih(seed) : Math.random; }
  function rngO(o) { return o && o.rng ? o.rng : Math.random; }

  var CONFIG = {
    UTAMA: ['cawangan', 'bahagian', 'pau'],
    DRAF: {
      ap: 1, kredit: 1.3,
      nada: { sederhana: { nama: 'Nada sederhana', pop: 5, nilai: 0.8, penentang: 0 }, tegas: { nama: 'Nada tegas', pop: 0, nilai: 1, penentang: 0 }, radikal: { nama: 'Nada radikal', pop: 0, nilai: 1.5, penentang: 8 } },
      penyokongAsas: 0.4, penyokongKes: 0.6
    },
    LOBI: { telefon: { nama: 'Telefon perwakilan', ap: 1, n: 3 }, jamuan: { nama: 'Jamuan perwakilan', myr: 5000, n: 6, risiko: 0.1, rep: -3, integriti: -3 }, pakatan: { nama: 'Pakatan puak', n: 8, mungkir: -5 }, maks: 15 },
    HUJAH: { fakta: { nama: 'Fakta', ikon: '📊' }, sentimen: { nama: 'Sentimen', ikon: '❤️' }, serang: { nama: 'Serang penentang', ikon: '⚔️' }, kompromi: { nama: 'Kompromi', ikon: '🤝' } },
    CELAHAN: { peluang: 0.5, tenang: 2, sinis: 5, sinisRep: -1, abaikan: -3 },
    PINDAAN: { penentangMin: 14, pop: 8, nilai: 0.7, tolak: 3 },
    /* v16.46 (baris 156): enam bentuk pindaan; ditetapkan oleh id usul supaya tidak berubah */
    PINDAAN_JENIS: [
      { id: 'sasar', nama: 'Hadkan kepada kumpulan sasaran', pop: 8, nilai: 0.7 }, { id: 'tangguh', nama: 'Laksanakan secara berperingkat selama dua tahun', pop: 11, nilai: 0.55 },
      { id: 'audit', nama: 'Tambah syarat audit dan laporan tahunan', pop: 5, nilai: 0.9 }, { id: 'luas', nama: 'Perluas kepada semua penduduk', pop: -4, nilai: 1.35 },
      { id: 'cuba', nama: 'Mulakan dengan projek percubaan', pop: 9, nilai: 0.65 }, { id: 'kos', nama: 'Kongsi kos dengan sektor swasta', pop: 3, nilai: 1.1 }
    ],   // v14.81: hanya apabila blok penentang "Kuat"
    TERGEMPAR: { peluang: 0.45, faktorIP: 1.5 },
    RESOLUSI: { bulan: 12, kadar: { cawangan: 12, bahagian: 9, pau: 6 }, pantau: { ap: 1, n: 25, pemegang: 40 }, rep: 2, kecewa: -3, maks: 12 },
    AJK: { ponteng: 3, amaran: -5 },
    MOMENTUM: { bonus: 8, tahun: 3 },   // v14.81: usul tidak percaya berjaya → kekuatan pemilihan Bahagian
    TIDAK_PERCAYA: { ap: 1, myr: 1000, asas: 5, rawak: 8, nisbah: 1 / 3, jaya: 0.35, ganjaran: { rep: 3, ip: 40, perwakilan: 5 }, gagal: { rep: -3, ajk: -8 }, sasaran: { peluang: 0.03, perwakilan: 40, pujuk: { ap: 2, perwakilan: 8 }, kekal: 0.4 } },
    MINIT: 40
  };
  var TERGEMPAR = [
    { kod: 'tg_banjir', tajuk: 'Usul tergempar: bantuan segera mangsa banjir besar', penerangan: 'Banjir besar melanda beberapa negeri minggu ini. Perwakilan menuntut parti menggerakkan bantuan segera.', populariti: 70, nilai: 3 },
    { kod: 'tg_skandal', tajuk: 'Usul tergempar: siasatan dalaman skandal pemimpin', penerangan: 'Laporan media mengaitkan seorang pemimpin parti dengan salah guna dana. Perwakilan menuntut siasatan dalaman.', populariti: 52, nilai: 4 },
    { kod: 'tg_harga', tajuk: 'Usul tergempar: kenaikan harga barang keperluan', penerangan: 'Harga barang keperluan naik mendadak. Usul menggesa kerajaan bertindak segera.', populariti: 66, nilai: 3 },
    { kod: 'tg_lompat', tajuk: 'Usul tergempar: kecam wakil rakyat lompat parti', penerangan: 'Seorang wakil rakyat parti dilaporkan berunding untuk melompat. Usul mendesak tindakan tegas.', populariti: 60, nilai: 2 }
  ];
  var TOPIK = {
    cawangan: [{ kod: 'df_jalan', tajuk: 'Baiki jalan kampung dan lampu jalan', penerangan: 'Menggesa pihak berkuasa tempatan membaiki jalan dan lampu jalan di kawasan cawangan.', populariti: 62, nilai: 2 },
      { kod: 'df_belia', tajuk: 'Program kemahiran belia cawangan', penerangan: 'Mewujudkan program kemahiran dan keusahawanan untuk belia setempat.', populariti: 58, nilai: 2 }],
    bahagian: [{ kod: 'df_kerusi', tajuk: 'Calon PRU mesti anak tempatan', penerangan: 'Mendesak pucuk pimpinan memilih anak tempatan sebagai calon di kerusi bahagian.', populariti: 60, nilai: 3 },
      { kod: 'df_jentera', tajuk: 'Peruntukan jentera pilihan raya bahagian', penerangan: 'Meminta peruntukan khas untuk melatih jentera dan PACA bahagian.', populariti: 56, nilai: 2 }],
    pau: [{ kod: 'df_ekonomi', tajuk: 'Dasar ekonomi rakyat dan kos sara hidup', penerangan: 'Parti mendesak dasar ekonomi yang menurunkan kos sara hidup rakyat.', populariti: 64, nilai: 4 },
      { kod: 'df_reformasi', tajuk: 'Reformasi dalaman dan had penggal pemimpin', penerangan: 'Mencadangkan had dua penggal bagi jawatan tertinggi parti.', populariti: 45, nilai: 5 }]
  };
  var NAMA_AJK = ['Rahman', 'Salleh', 'Zaini', 'Hamidah', 'Kamarul', 'Rosli', 'Faridah', 'Azman', 'Suhaimi', 'Norlela'];
  var AGENDA_AJK = [
    { kod: 'disiplin', tajuk: 'Disiplin ahli: mengkritik pemimpin di media sosial', pilihan: [
      { id: 'amaran', label: 'Amaran bertulis', kes: { ajk: 3, akarUmbi: -1 } }, { id: 'gantung', label: 'Gantung keahlian', kes: { ajk: 5, akarUmbi: -4 } }, { id: 'ampun', label: 'Ampunkan', kes: { akarUmbi: 3, ajk: -3 } }] },
    { kod: 'bajet', tajuk: 'Bajet program: Hari Keluarga atau program kebajikan', pilihan: [
      { id: 'keluarga', label: 'Hari Keluarga ahli', kes: { ajk: 3 } }, { id: 'kebajikan', label: 'Program kebajikan rakyat', kes: { akarUmbi: 3 }, rep: 1 }, { id: 'simpan', label: 'Simpan dana untuk PRU', kes: { ajk: 1 } }] },
    { kod: 'aduan', tajuk: 'Aduan ahli: pengagihan bantuan tidak adil', pilihan: [
      { id: 'siasat', label: 'Tubuh jawatankuasa siasatan', kes: { akarUmbi: 3, ajk: -1 } }, { id: 'nafi', label: 'Nafikan aduan', kes: { ajk: 2, akarUmbi: -3 } }, { id: 'tangguh', label: 'Tangguh ke mesyuarat depan', kes: { akarUmbi: -1 } }] },
    { kod: 'keahlian', tajuk: 'Kempen keahlian baharu', pilihan: [
      { id: 'agresif', label: 'Kempen agresif dari rumah ke rumah', kes: { akarUmbi: 2, ajk: 1 }, ap: -1 }, { id: 'digital', label: 'Pendaftaran dalam talian', kes: { akarUmbi: 1 } }, { id: 'tunggu', label: 'Tunggu musim pemilihan', kes: {} }] },
    { kod: 'audit', tajuk: 'Laporan kewangan: perbelanjaan tanpa resit', pilihan: [
      { id: 'audit', label: 'Audit penuh', kes: { ajk: -2 }, rep: 1 }, { id: 'tutup', label: 'Tutup buku dan teruskan', kes: { ajk: 2 }, rep: -1 }, { id: 'pulang', label: 'Minta bendahari pulangkan wang', kes: { ajk: -1, akarUmbi: 1 } }] },
    { kod: 'program', tajuk: 'Program ziarah ahli uzur dan warga emas', pilihan: [
      { id: 'semua', label: 'Ziarah semua cawangan', kes: { akarUmbi: 3 }, ap: -1 }, { id: 'pilih', label: 'Ziarah kawasan pilihan', kes: { akarUmbi: 1, ajk: 1 } }, { id: 'serah', label: 'Serahkan kepada sayap', kes: { ajk: 1 } }] }
  ];

  function getM2(p) {
    var m = p && p.mesy2 && typeof p.mesy2 === 'object' ? salin(p.mesy2) : {};
    m.draf = m.draf || {}; m.resolusi = Array.isArray(m.resolusi) ? m.resolusi : []; m.minit = Array.isArray(m.minit) ? m.minit : [];
    m.ajk = m.ajk || null; m.ponteng = Number(m.ponteng) || 0; m.tp = m.tp || null; m.sasaran = m.sasaran || null; m.pakatan = m.pakatan || null;
    return m;
  }
  function simpan(m2, kesan, log, patchLain) {
    var Sv = S(), patch = Object.assign({ mesy2: m2 }, patchLain || {});
    return Sv.applyEffects(kesan || {}, { kiraTindakan: !!(kesan && kesan.ap), patch: patch, log: log });
  }
  function tahapKes(peringkat) { return String(peringkat).replace(/^sayap_/, '') === 'cawangan' ? 'ajk' : 'perwakilan'; }
  function jawatanPemain(p) { return Array.isArray(p.jawatanList) ? p.jawatanList : []; }
  function pemegang(p, peringkat) {
    var aras = peringkat === 'pau' ? 'pusat' : peringkat;
    return jawatanPemain(p).some(function (j) { return j && j.peringkat === aras; });
  }
  function ketuaBahagian(p) { return jawatanPemain(p).some(function (j) { return j && j.kod === 'ketua_bahagian'; }); }

  /* ---------- A: draf usul ---------- */
  function statusMesy(p, peringkat) {
    var Mm = M(); if (!Mm) { return null; }
    var k = Mm.getKeadaanMesyuarat(p); if (!k) { return null; }
    return k.peringkat.filter(function (x) { return x.kod === peringkat; })[0] || null;
  }
  /** Pilihan isu untuk draf: isu Sembang Warung (cawangan) + topik peringkat. */
  function pilihanIsu(p, peringkat) {
    var out = (TOPIK[peringkat] || []).map(function (t) { return salin(t); });
    if (peringkat === 'cawangan') { (p.isu || []).filter(function (i) { return i && !i.selesai; }).slice(0, 2).forEach(function (i) { out.unshift({ kod: 'df_isu_' + i.kod, tajuk: 'Atasi isu: ' + i.tajuk, penerangan: i.penerangan || '', populariti: clamp(55 + (i.tahap || 1) * 5, 0, 95), nilai: i.tahap || 2, isu: i.kod }); }); }
    return out;
  }
  function semakDraf(p, peringkat) {
    if (CONFIG.UTAMA.indexOf(peringkat) < 0) { return 'Draf usul untuk Cawangan, Bahagian atau PAU sahaja.'; }
    var st = statusMesy(p, peringkat); if (!st) { return 'Mesyuarat tidak dijumpai.'; }
    if (st.status === 'sedang' || st.status === 'selesai') { return 'Mesyuarat sudah bermula; draf untuk tahun hadapan.'; }
    if (st.status === 'tidak_layak' || st.status === 'terkunci') { return st.sebab || 'Anda tidak layak hadir.'; }
    return null;
  }
  function gubalUsul(peringkat, isuKod, nada) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var e = semakDraf(p, peringkat); if (e) { return gagal(e); }
    var t = pilihanIsu(p, peringkat).filter(function (x) { return x.kod === isuKod; })[0], N = CONFIG.DRAF.nada[nada];
    if (!t || !N) { return gagal('Pilihan tidak sah.'); }
    var m2 = getM2(p);
    m2.draf[peringkat] = { kod: t.kod, tajuk: t.tajuk, penerangan: t.penerangan, populariti: clamp(t.populariti + N.pop, 5, 95), nilai: Math.round(t.nilai * N.nilai * 10) / 10, penentang: N.penentang, nada: nada, isu: t.isu || null, penyokong: null, cuba: null, tahun: p.tahun };
    var r = simpan(m2, {}, { tindakan: 'draf_usul', nama: 'Draf usul: ' + t.tajuk, peringkat: peringkat });
    return r.ok ? { ok: true, mesej: '✍️ Draf usul "' + t.tajuk + '" (' + N.nama.toLowerCase() + ') disediakan. Cari penyokong usul sebelum mesyuarat.' } : r;
  }
  function cariPenyokong(peringkat, o) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var m2 = getM2(p), d = m2.draf[peringkat], C = CONFIG.DRAF;
    if (!d || d.tahun !== p.tahun) { return gagal('Tiada draf usul.'); }
    if (d.penyokong) { return gagal('Penyokong usul sudah ada.'); }
    if (d.cuba === idx(p)) { return gagal('Cuba lagi bulan hadapan.'); }
    if ((Number(p.ap) || 0) < C.ap) { return gagal('AP tidak mencukupi.'); }
    var kes = (p.kesetiaan && p.kesetiaan[tahapKes(peringkat)]) || 50, pel = clamp(C.penyokongAsas + kes / 100 * C.penyokongKes - (d.nada === 'radikal' ? 0.15 : 0), 0.1, 0.95), r = rngO(o);
    d.cuba = idx(p); var ok = r() < pel, ms;
    if (ok) { d.penyokong = (peringkat === 'cawangan' ? 'AJK ' : 'Perwakilan ') + NAMA_AJK[Math.floor(r() * NAMA_AJK.length)]; ms = '🤝 ' + d.penyokong + ' bersetuju menyokong usul anda.'; }
    else { ms = 'Tiada yang sanggup menyokong usul anda bulan ini (peluang ' + Math.round(pel * 100) + '%).'; }
    var h = simpan(m2, { ap: -C.ap }, { tindakan: 'cari_penyokong', nama: 'Cari penyokong usul', peringkat: peringkat });
    return h.ok ? { ok: ok, mesej: ms, ralat: ok ? undefined : ms } : h;
  }
  /** Hook meeting.js mulaMesyuarat: sisip draf (jika ada penyokong) dan usul tergempar. Mutasi p.mesy2. */
  function sisipAgenda(p, peringkat, agenda) {
    var m2 = getM2(p), d = m2.draf[peringkat], baru = agenda.slice(), nota = [];
    if (d && d.tahun === p.tahun) {
      if (d.penyokong) {
        baru.unshift({ id: peringkat + '-' + p.tahun + '-draf-' + d.kod, jenis: 'usul', kod: d.kod, sumber: 'draf', milik: true, nada: d.nada, penyokong: d.penyokong, isu: d.isu,
          tajuk: 'Usul anda: ' + d.tajuk, penerangan: d.penerangan + ' (Disokong oleh ' + d.penyokong + '.)', populariti: d.populariti, nilai: d.nilai, penentang: d.penentang, status: 'terbuka', pilihan: null, keputusan: null });
      } else { nota.push('Draf usul anda gugur kerana tiada penyokong.'); }
      delete m2.draf[peringkat];
    }
    if (peringkat === 'bahagian' || peringkat === 'pau') {
      var rb = rngB((p.id || '') + '|' + p.tahun + '|tergempar|' + peringkat);
      if (rb() < CONFIG.TERGEMPAR.peluang) {
        var t = TERGEMPAR[Math.floor(rb() * TERGEMPAR.length)];
        baru.push({ id: peringkat + '-' + p.tahun + '-' + t.kod, jenis: 'usul', kod: t.kod, sumber: 'tergempar', tergempar: true, tajuk: t.tajuk, penerangan: t.penerangan + ' Pengerusi membenarkan usul ini dibahas.', populariti: t.populariti, nilai: t.nilai, penentang: Math.round(rb() * 10), status: 'terbuka', pilihan: null, keputusan: null });
      }
    }
    p.mesy2 = m2;
    return { agenda: baru, mesy2: m2, nota: nota };
  }
  /* ---------- B: lobi ---------- */
  function cariUsul(p, peringkat, usulId) {
    var ms = p.mesyuarat || {}, m = ms[peringkat];
    if (!m || m.status !== 'sedang') { return { ralat: 'Mesyuarat tidak sedang berjalan.' }; }
    var u = (m.agenda || []).filter(function (a) { return a.id === usulId; })[0];
    if (!u || u.jenis !== 'usul') { return { ralat: 'Usul tidak dijumpai.' }; }
    if (u.status === 'selesai') { return { ralat: 'Usul sudah diputuskan.' }; }
    return { ms: ms, m: m, u: u };
  }
  function lobi(peringkat, usulId, cara, o) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var x = cariUsul(p, peringkat, usulId); if (x.ralat) { return gagal(x.ralat); }
    var L = CONFIG.LOBI, c = L[cara], u = x.u; if (!c || !c.n) { return gagal('Pilihan tidak sah.'); }
    u.lobi = u.lobi || {}; if (u.lobi[cara]) { return gagal('Cara lobi ini sudah digunakan.'); }
    if ((Number(u.lobiBonus) || 0) >= L.maks) { return gagal('Lobi sudah maksimum (+' + L.maks + ').'); }
    var kesan = {}, ms = '', m2 = getM2(p), igRisiko = false;
    if (c.ap) { if ((Number(p.ap) || 0) < c.ap) { return gagal('AP tidak mencukupi.'); } kesan.ap = -c.ap; }
    if (c.myr) { if (!S().cukupDana(p, c.myr)) { return gagal('Dana tidak mencukupi.'); } kesan.myr = -c.myr; }
    if (cara === 'pakatan') {
      var lain = x.m.agenda.filter(function (a) { return a.jenis === 'usul' && a.status !== 'selesai' && a.id !== usulId && !a.pakatan; })[0];
      if (!lain) { return gagal('Tiada usul lain untuk dipakatkan.'); }
      lain.pakatan = true; m2.pakatan = { peringkat: peringkat, usul: lain.id, tajuk: lain.tajuk, tahun: p.tahun };
      ms = ' Sebagai balasan, anda mesti menyokong usul "' + lain.tajuk + '".';
    }
    var tambah = Math.min(c.n, L.maks - (Number(u.lobiBonus) || 0)); u.lobi[cara] = true; u.lobiBonus = (Number(u.lobiBonus) || 0) + tambah;
    if (cara === 'jamuan' && rngO(o)() < c.risiko) { kesan.reputasi = c.rep; igRisiko = true; ms += ' Jamuan itu didedahkan sebagai "politik wang": Reputasi ' + c.rep + ', Integriti ' + c.integriti + '.'; }
    var r = simpan(m2, kesan, { tindakan: 'lobi_' + cara, nama: c.nama + ': ' + u.tajuk, peringkat: peringkat }, { mesyuarat: x.ms });
    if (!r.ok) { return r; }
    if (igRisiko) { var IG = modul('MyPolitikIntegriti', 'integriti.js'); try { if (IG && IG.ubahSkor) { IG.ubahSkor(c.integriti, 'politik wang (jamuan perwakilan)'); } } catch (e) { /* abaikan */ } }
    return { ok: true, mesej: '🤝 ' + c.nama + ': unjuran sokongan usul +' + tambah + '.' + ms };
  }
  /* ---------- C: perbahasan interaktif ---------- */
  var CELAHAN = ['"Mana sumber angka itu?"', '"Usul ini cuma retorik!"', '"Di mana anda semasa banjir lalu?"', '"Siapa yang akan membiayainya?"'];
  /** Sediakan giliran bahas (berbenih ikut usul): ada celahan atau tidak. */
  function sediaBahas(p, usulId) {
    var rb = rngB((p.id || '') + '|bahas|' + usulId), ada = rb() < CONFIG.CELAHAN.peluang;
    return { celahan: ada ? { oleh: 'Perwakilan ' + NAMA_AJK[Math.floor(rb() * NAMA_AJK.length)], teks: CELAHAN[Math.floor(rb() * CELAHAN.length)] } : null };
  }
  function nilaiHujah(h, r, u) {
    if (h === 'fakta') { return { n: 4 }; }
    if (h === 'sentimen') { return { n: 2 + Math.round(r() * 6) }; }
    if (h === 'serang') { return r() < 0.6 ? { n: 6 } : { n: -4 }; }
    if (h === 'kompromi') { return { n: 1, penentang: -3 }; }
    return { n: 0 };
  }
  /** Bahas interaktif: hujah [2], celahan 'tenang' | 'sinis' | 'abaikan'. Memanggil meeting.pilihPeranan dengan bonus. */
  function bahas(peringkat, usulId, peranan, pendirian, hujah, celahan, o) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var x = cariUsul(p, peringkat, usulId); if (x.ralat) { return gagal(x.ralat); }
    if (peranan !== 'pembahas' && peranan !== 'pembawa') { return gagal('Peranan tidak sah.'); }
    if (!Array.isArray(hujah) || hujah.length !== 2 || hujah[0] === hujah[1] || hujah.some(function (h) { return !CONFIG.HUJAH[h]; })) { return gagal('Pilih dua hujah berbeza.'); }
    var r = rngO(o), jum = 0, teks = [], rep = 0;
    hujah.forEach(function (h) { var v = nilaiHujah(h, r, x.u); jum += v.n; if (v.penentang) { x.u.penentang = Math.max(0, (Number(x.u.penentang) || 0) + v.penentang); } teks.push(CONFIG.HUJAH[h].ikon + ' ' + CONFIG.HUJAH[h].nama + ' ' + (v.n >= 0 ? '+' : '') + v.n); });
    var sb = sediaBahas(p, usulId), C = CONFIG.CELAHAN;
    if (sb.celahan) { var cv = celahan === 'sinis' ? C.sinis : celahan === 'tenang' ? C.tenang : C.abaikan; jum += cv; if (celahan === 'sinis') { rep = C.sinisRep; } teks.push('✋ celahan ' + (cv >= 0 ? '+' : '') + cv); }
    var sorakan = clamp(50 + jum * 3, 0, 100);
    S().applyEffects({}, { kiraTindakan: false, patch: { mesyuarat: x.ms } });   // simpan perubahan penentang (kompromi)
    var hasil = M().pilihPeranan(peringkat, usulId, peranan, pendirian, { rng: o && o.rng, bonusBahas: jum, repBahas: rep });
    if (!hasil.ok) { return hasil; }
    hasil.sorakan = sorakan; hasil.mesej = '🎙️ Sorakan dewan ' + sorakan + ' (' + teks.join(', ') + '). ' + hasil.mesej;
    return hasil;
  }
  /** v16.31: hasil mini game. Bahagian: skor perbahasan (null = langkau) menjadi pengaruh. PAU: bilangan blok menyokong menentukan undi (null = undian biasa). */
  function bahasMini(peringkat, usulId, peranan, pendirian, skor, o) {
    var p = S().loadPlayer(), x = p ? cariUsul(p, peringkat, usulId) : { ralat: 'Tiada profil.' }, MG = modul('MyPolitikMini', 'mini-game.js'), b = {}, hasil; if (x.ralat) { return gagal(x.ralat); } if (!MG || (peranan !== 'pembahas' && peranan !== 'pembawa')) { return gagal('Peranan tidak sah.'); }
    if (peringkat === 'pau') { if (pendirian !== 'sokong') { return gagal('Pendirian tidak sah.'); } if (skor != null) { b.sokonganTetap = MG.sokonganBlok(clamp(Number(skor) || 0, 0, 6), rngO(o)); } } else { b.bonusBahas = MG.bonusDebat(skor == null ? null : Number(skor) || 0); }
    b.rng = o && o.rng; hasil = M().pilihPeranan(peringkat, usulId, peranan, pendirian, b); return hasil;
  }
  /* ---------- D: pindaan ---------- */
  function adaPindaan(u) { return !!(u && u.jenis === 'usul' && u.status !== 'selesai' && !u.pindaan && (Number(u.penentang) || 0) >= CONFIG.PINDAAN.penentangMin && (Number(u.nilai) || 0) > 0); }
  function jenisPindaan(u) { var L = CONFIG.PINDAAN_JENIS, h = 0, t = String(u && u.id || ''); for (var i = 0; i < t.length; i++) { h = (h * 31 + t.charCodeAt(i)) >>> 0; } return L[h % L.length]; }
  function jawabPindaan(peringkat, usulId, terima) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var x = cariUsul(p, peringkat, usulId); if (x.ralat) { return gagal(x.ralat); }
    var u = x.u, P0 = CONFIG.PINDAAN; if (!adaPindaan(u)) { return gagal('Tiada pindaan untuk usul ini.'); }
    var ms, J0 = jenisPindaan(u);
    if (terima) { u.populariti = clamp((Number(u.populariti) || 50) + J0.pop, 5, 95); u.nilai = Math.round(u.nilai * J0.nilai * 10) / 10; u.pindaan = 'terima'; u.tajuk += ' (dipinda)'; ms = '📝 Pindaan diterima: sokongan ' + (J0.pop > 0 ? '+' : '') + J0.pop + ', nilai usul ×' + J0.nilai + '.'; }
    else { u.penentang = (Number(u.penentang) || 0) + P0.tolak; u.pindaan = 'tolak'; ms = '📝 Pindaan ditolak: blok penentang +' + P0.tolak + '.'; }
    var r = S().applyEffects({}, { kiraTindakan: false, patch: { mesyuarat: x.ms }, log: { tindakan: 'pindaan_usul', nama: 'Pindaan ' + (terima ? 'diterima' : 'ditolak') + ': ' + u.tajuk, peringkat: peringkat } });
    return r.ok ? { ok: true, mesej: ms } : r;
  }
  /** Hook meeting.js pilihPeranan: pengaruh tambahan, faktor IP, Reputasi & kesetiaan tambahan. Mutasi p.mesy2 (pakatan, minit). */
  function ubahSuai(p, peringkat, usul, peranan, pendirian, opts) {
    var tanda = pendirian === 'sokong' ? 1 : pendirian === 'bantah' ? -1 : 0, out = { pengaruh: 0, faktorIP: 1, rep: 0, kesetiaan: null, nota: [] };
    out.pengaruh += Number(usul.lobiBonus) || 0;                                     // lobi sentiasa ke arah menyokong usul
    if (opts && opts.bonusBahas) { out.pengaruh += tanda * opts.bonusBahas; }
    if (opts && opts.repBahas) { out.rep += opts.repBahas; }
    if (usul.sumber === 'draf' && peranan === 'pembawa') { out.faktorIP *= CONFIG.DRAF.kredit; }
    if (usul.tergempar && peranan === 'pembawa') { out.faktorIP *= CONFIG.TERGEMPAR.faktorIP; }
    var m2 = getM2(p);
    if (usul.pakatan && m2.pakatan && m2.pakatan.usul === usul.id) {
      if (pendirian !== 'sokong') { out.kesetiaan = { perwakilan: CONFIG.LOBI.pakatan.mungkir }; out.nota.push('Anda mungkir janji pakatan puak: Kesetiaan Perwakilan ' + CONFIG.LOBI.pakatan.mungkir + '.'); }
      else { out.nota.push('Janji pakatan puak ditunaikan.'); }
      m2.pakatan = null;
    }
    p.mesy2 = m2;
    return out;
  }
  /** Hook meeting.js tutupMesyuarat: minit, resolusi, pakatan yang dimungkiri. Pulang { mesy2, kesan }. */
  function selepasTutup(p, peringkat, m) {
    var m2 = getM2(p), kesan = {};
    (m.agenda || []).forEach(function (a) {
      if (a.jenis !== 'usul' || !a.keputusan) { return; }
      if (a.pilihan) { m2.minit.unshift({ tahun: p.tahun, peringkat: peringkat, tajuk: a.tajuk, peranan: a.pilihan.peranan, pendirian: a.pilihan.pendirian, lulus: !!a.keputusan.lulus, ip: a.keputusan.ip || 0, milik: !!a.milik }); }
      if (CONFIG.UTAMA.indexOf(peringkat) >= 0 && a.keputusan.lulus && (Number(a.nilai) || 0) > 0) {
        m2.resolusi.unshift({ id: a.id, tajuk: a.tajuk.replace(/^Usul anda: /, ''), peringkat: peringkat, tahun: p.tahun, mula: idx(p), kemajuan: 0, status: 'menunggu', milik: !!(a.pilihan && a.pilihan.peranan === 'pembawa'), pantau: null });
      }
    });
    if (m2.pakatan && m2.pakatan.peringkat === peringkat) { kesan.kesetiaan = { perwakilan: CONFIG.LOBI.pakatan.mungkir }; m2.pakatan = null; }
    m2.minit = m2.minit.slice(0, CONFIG.MINIT); m2.resolusi = m2.resolusi.slice(0, CONFIG.RESOLUSI.maks);
    p.mesy2 = m2;
    return { mesy2: m2, kesan: kesan };
  }
  /* ---------- F: resolusi ---------- */
  function pantau(id) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var m2 = getM2(p), r0 = m2.resolusi.filter(function (x) { return x.id === id; })[0], P0 = CONFIG.RESOLUSI.pantau;
    if (!r0 || r0.status !== 'menunggu') { return gagal('Resolusi tidak aktif.'); }
    if (r0.pantau === idx(p)) { return gagal('Sudah dipantau bulan ini.'); }
    if ((Number(p.ap) || 0) < P0.ap) { return gagal('AP tidak mencukupi.'); }
    var n = pemegang(p, r0.peringkat) ? P0.pemegang : P0.n; r0.pantau = idx(p); r0.kemajuan = Math.min(100, r0.kemajuan + n);
    var ev = tamatResolusi(r0), kes = ev.kesan;
    kes.ap = -P0.ap;
    var h = simpan(m2, kes, { tindakan: 'pantau_resolusi', nama: 'Pantau resolusi: ' + r0.tajuk, peringkat: r0.peringkat });
    return h.ok ? { ok: true, mesej: '🔍 Pelaksanaan "' + r0.tajuk + '" +' + n + '% (kini ' + r0.kemajuan + '%).' + (ev.mesej ? ' ' + ev.mesej : '') } : h;
  }
  function tamatResolusi(r0) {
    var R = CONFIG.RESOLUSI, kesan = {}, mesej = '';
    if (r0.status === 'menunggu' && r0.kemajuan >= 100) { r0.status = 'dilaksana'; if (r0.milik) { kesan.reputasi = R.rep; } mesej = '📌 Resolusi "' + r0.tajuk + '" dilaksanakan.' + (r0.milik ? ' Reputasi +' + R.rep + '.' : ''); }
    return { kesan: kesan, mesej: mesej };
  }
  /* ---------- G: mesyuarat AJK bulanan ---------- */
  function arasAJK(p) {
    var j = jawatanPemain(p), urut = ['pusat', 'bahagian', 'cawangan'];
    for (var i = 0; i < urut.length; i++) { if (j.some(function (x) { return x && x.peringkat === urut[i]; })) { return urut[i]; } }
    return null;
  }
  var NAMA_AJK_ARAS = { cawangan: 'Mesyuarat AJK Cawangan', bahagian: 'Mesyuarat AJK Bahagian', pusat: 'Mesyuarat Majlis Tertinggi' };
  function jawabAJK(pilihan) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var m2 = getM2(p), a = m2.ajk; if (!a || a.status !== 'terbuka') { return gagal('Tiada mesyuarat AJK bulan ini.'); }
    var ag = AGENDA_AJK.filter(function (x) { return x.kod === a.kod; })[0], c = ag && ag.pilihan.filter(function (x) { return x.id === pilihan; })[0];
    if (!c) { return gagal('Pilihan tidak sah.'); }
    if (c.ap && (Number(p.ap) || 0) < -c.ap) { return gagal('AP tidak mencukupi.'); }
    a.status = 'selesai'; a.pilihan = pilihan; m2.ponteng = 0;
    var kesan = {}; if (Object.keys(c.kes).length) { kesan.kesetiaan = salin(c.kes); } if (c.rep) { kesan.reputasi = c.rep; } if (c.ap) { kesan.ap = c.ap; }
    var h = simpan(m2, kesan, { tindakan: 'mesyuarat_ajk', nama: NAMA_AJK_ARAS[a.aras] + ': ' + c.label, peringkat: a.aras });
    return h.ok ? { ok: true, mesej: '🗂️ ' + NAMA_AJK_ARAS[a.aras] + ' memutuskan: ' + c.label + '.' } : h;
  }
  /* ---------- H: usul tidak percaya ---------- */
  function semakTP(p) {
    if (ketuaBahagian(p)) { return 'Anda sendiri Ketua Bahagian.'; }
    var Mm = M(), sp = Mm && Mm.getStatusPerwakilan ? Mm.getStatusPerwakilan(p) : null, aras = arasAJK(p);
    if (!(sp && sp.bahagian && sp.bahagian.layak) && aras !== 'bahagian' && aras !== 'pusat') { return 'Perlu perwakilan Bahagian atau AJK Bahagian ke atas.'; }
    return null;
  }
  function sasaranTP(p) { var Mm = M(), n = Mm && Mm.bilHadir ? Mm.bilHadir(p, 'bahagian') : 125; return Math.ceil(n * CONFIG.TIDAK_PERCAYA.nisbah); }
  function kumpulTandatangan(o) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var e = semakTP(p); if (e) { return gagal(e); }
    var T = CONFIG.TIDAK_PERCAYA, m2 = getM2(p);
    if (m2.tp && m2.tp.bulan === idx(p)) { return gagal('Sudah mengumpul tandatangan bulan ini.'); }
    if ((Number(p.ap) || 0) < T.ap) { return gagal('AP tidak mencukupi.'); }
    if (!S().cukupDana(p, T.myr)) { return gagal('Dana tidak mencukupi.'); }
    var r = rngO(o), kes = (p.kesetiaan && p.kesetiaan.perwakilan) || 50, n = Math.round(T.asas + r() * T.rawak + kes / 10), sas = sasaranTP(p);
    m2.tp = m2.tp || { tandatangan: 0, mula: idx(p) }; m2.tp.tandatangan = Math.min(sas, m2.tp.tandatangan + n); m2.tp.bulan = idx(p); m2.tp.sasaran = sas;
    var h = simpan(m2, { ap: -T.ap, myr: -T.myr }, { tindakan: 'tandatangan_tp', nama: 'Kumpul tandatangan usul tidak percaya', peringkat: 'bahagian' });
    return h.ok ? { ok: true, mesej: '✍️ ' + n + ' perwakilan menandatangani usul tidak percaya (' + m2.tp.tandatangan + ' / ' + sas + ').' + (m2.tp.tandatangan >= sas ? ' Cukup untuk Mesyuarat Agung Khas!' : '') } : h;
  }
  function egm(o) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var T = CONFIG.TIDAK_PERCAYA, m2 = getM2(p);
    if (!m2.tp || m2.tp.tandatangan < sasaranTP(p)) { return gagal('Tandatangan belum mencukupi.'); }
    var kes = (p.kesetiaan && p.kesetiaan.perwakilan) || 50, pel = clamp(T.jaya + (kes - 50) / 150 + Math.min(0.15, (Number(p.ip) || 0) / 4000), 0.1, 0.85), jaya = rngO(o)() < pel, kesan, ms;
    if (jaya) { kesan = { reputasi: T.ganjaran.rep, ip: T.ganjaran.ip, kesetiaan: { perwakilan: T.ganjaran.perwakilan } }; m2.momentum = { tahun: parseInt(p.tahun, 10) || 0 }; ms = '⚖️ Mesyuarat Agung Khas meluluskan usul tidak percaya. Ketua Bahagian meletak jawatan; anda dilihat sebagai pemimpin baharu bahagian. Reputasi +' + T.ganjaran.rep + ', IP +' + T.ganjaran.ip + '. Kekuatan pemilihan Bahagian +' + CONFIG.MOMENTUM.bonus + ' selama ' + CONFIG.MOMENTUM.tahun + ' tahun.'; }
    else { kesan = { reputasi: T.gagal.rep, kesetiaan: { ajk: T.gagal.ajk } }; ms = '⚖️ Mesyuarat Agung Khas menolak usul tidak percaya (peluang ' + Math.round(pel * 100) + '%). Anda dilabel pengkhianat: Reputasi ' + T.gagal.rep + ', Kesetiaan AJK ' + T.gagal.ajk + '.'; }
    m2.tp = null; m2.minit.unshift({ tahun: p.tahun, peringkat: 'bahagian', tajuk: 'Usul tidak percaya terhadap Ketua Bahagian', peranan: 'pembawa', pendirian: 'sokong', lulus: jaya, ip: jaya ? T.ganjaran.ip : 0, milik: true });
    var h = simpan(m2, kesan, { tindakan: 'egm', nama: 'Mesyuarat Agung Khas (usul tidak percaya)', peringkat: 'bahagian' });
    return h.ok ? { ok: true, jaya: jaya, mesej: ms } : h;
  }
  /** Ketua Bahagian disasarkan: 'pujuk' (AP, Kesetiaan Perwakilan) atau 'undi' (EGM terus). */
  function jawabSasaran(cara, o) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var T = CONFIG.TIDAK_PERCAYA.sasaran, m2 = getM2(p);
    if (!m2.sasaran) { return gagal('Tiada usul tidak percaya terhadap anda.'); }
    if (cara === 'pujuk') {
      if ((Number(p.ap) || 0) < T.pujuk.ap) { return gagal('AP tidak mencukupi.'); }
      m2.sasaran = null;
      var h = simpan(m2, { ap: -T.pujuk.ap, kesetiaan: { perwakilan: T.pujuk.perwakilan } }, { tindakan: 'pujuk_perwakilan', nama: 'Pujuk perwakilan (usul tidak percaya digugurkan)', peringkat: 'bahagian' });
      return h.ok ? { ok: true, mesej: '🤝 Anda memujuk perwakilan satu demi satu. Usul tidak percaya digugurkan. Kesetiaan Perwakilan +' + T.pujuk.perwakilan + '.' } : h;
    }
    if (cara !== 'undi') { return gagal('Pilihan tidak sah.'); }
    var kes = (p.kesetiaan && p.kesetiaan.perwakilan) || 50, pel = clamp(T.kekal + kes / 150, 0.15, 0.9), kekal = rngO(o)() < pel;
    m2.sasaran = null;
    if (kekal) {
      var h2 = simpan(m2, { reputasi: 1 }, { tindakan: 'egm_sasaran', nama: 'Usul tidak percaya terhadap anda ditolak', peringkat: 'bahagian' });
      return h2.ok ? { ok: true, kekal: true, mesej: '⚖️ Mesyuarat Agung Khas menolak usul tidak percaya. Anda kekal sebagai Ketua Bahagian (Reputasi +1).' } : h2;
    }
    var h3 = simpan(m2, { reputasi: -3 }, { tindakan: 'egm_sasaran', nama: 'Usul tidak percaya terhadap anda diluluskan', peringkat: 'bahagian' });
    if (!h3.ok) { return h3; }
    var ST = modul('MyPolitikStress', 'stress.js'); try { if (ST && ST.lepasJawatan) { ST.lepasJawatan('ketua_bahagian'); } } catch (e) { /* abaikan */ }
    return { ok: true, kekal: false, mesej: '⚖️ Mesyuarat Agung Khas meluluskan usul tidak percaya. Anda hilang jawatan Ketua Bahagian (Reputasi −3).' };
  }
  /* ---------- proses bulanan ---------- */
  function prosesBulan(o) {
    var p = S().loadPlayer(); if (!p || p.tamat) { return { peristiwa: [] }; }
    var m2 = getM2(p), r = rngO(o), ev = [], kesan = {}, ubah = false, now = idx(p), R = CONFIG.RESOLUSI;
    function tambahKes(k, n) { kesan.kesetiaan = kesan.kesetiaan || {}; kesan.kesetiaan[k] = (kesan.kesetiaan[k] || 0) + n; }
    // F: resolusi
    m2.resolusi.forEach(function (x) {
      if (x.status !== 'menunggu') { return; }
      ubah = true; x.kemajuan = Math.min(100, x.kemajuan + Math.round((R.kadar[x.peringkat] || 8) * (0.5 + r())));
      var t = tamatResolusi(x); if (t.mesej) { if (t.kesan.reputasi) { kesan.reputasi = (kesan.reputasi || 0) + t.kesan.reputasi; } ev.push({ jenis: 'mesyuarat', mesej: t.mesej }); return; }
      if (now - x.mula >= R.bulan) { x.status = 'diabaikan'; if (x.milik) { tambahKes(x.peringkat === 'cawangan' ? 'akarUmbi' : 'perwakilan', R.kecewa); } ev.push({ jenis: 'mesyuarat', mesej: '📌 Resolusi "' + x.tajuk + '" diabaikan selepas 12 bulan.' + (x.milik ? ' Perwakilan kecewa dengan anda: ' + R.kecewa + '.' : '') }); }
    });
    // G: mesyuarat AJK bulanan
    var aras = arasAJK(p);
    if (m2.ajk && m2.ajk.status === 'terbuka' && m2.ajk.idx < now) {
      m2.ponteng += 1; ubah = true; m2.ajk.status = 'ponteng';
      if (m2.ponteng >= CONFIG.AJK.ponteng) { tambahKes('ajk', CONFIG.AJK.amaran); m2.ponteng = 0; ev.push({ jenis: 'mesyuarat', mesej: '⚠️ Anda tidak menghadiri ' + CONFIG.AJK.ponteng + ' mesyuarat AJK berturut-turut. Surat amaran dikeluarkan: Kesetiaan AJK ' + CONFIG.AJK.amaran + '.' }); }
    }
    if (aras && (!m2.ajk || m2.ajk.idx !== now)) {
      var rb = rngB((p.id || '') + '|ajk|' + now), ag = AGENDA_AJK[Math.floor(rb() * AGENDA_AJK.length)];
      m2.ajk = { idx: now, aras: aras, kod: ag.kod, status: 'terbuka', pilihan: null }; ubah = true;
    } else if (!aras && m2.ajk) { m2.ajk = null; ubah = true; }
    // H: Ketua Bahagian menjadi sasaran
    var T = CONFIG.TIDAK_PERCAYA.sasaran;
    if (ketuaBahagian(p) && !m2.sasaran && ((p.kesetiaan && p.kesetiaan.perwakilan) || 50) < T.perwakilan && r() < T.peluang) {
      m2.sasaran = { mula: now, oleh: 'Perwakilan ' + NAMA_AJK[Math.floor(r() * NAMA_AJK.length)] }; ubah = true;
      ev.push({ jenis: 'mesyuarat', mesej: '⚠️ ' + m2.sasaran.oleh + ' mengumpul tandatangan untuk usul tidak percaya terhadap anda sebagai Ketua Bahagian. Bertindak di tab Mesyuarat.' });
    }
    if (ubah) { simpan(m2, kesan, { tindakan: 'mesy2_bulan', nama: 'Resolusi / Mesyuarat AJK', peringkat: 'bulan' }); }
    return { peristiwa: ev };
  }
  /** v14.81: bonus kekuatan pemilihan Bahagian selepas usul tidak percaya berjaya (election.js). */
  function bonusPemilihan(p, peringkat) {
    var m = p && p.mesy2 && p.mesy2.momentum; if (!m || peringkat !== 'bahagian') { return 0; }
    return (parseInt(p.tahun, 10) || 0) - m.tahun < CONFIG.MOMENTUM.tahun ? CONFIG.MOMENTUM.bonus : 0;
  }
  function ringkasan(p) {
    var m2 = getM2(p), ag = m2.ajk ? AGENDA_AJK.filter(function (x) { return x.kod === m2.ajk.kod; })[0] : null, st = { lulus: 0, ditolak: 0 };
    m2.minit.forEach(function (x) { if (x.peranan === 'pembawa') { if (x.lulus) { st.lulus++; } else { st.ditolak++; } } });
    return {
      draf: CONFIG.UTAMA.map(function (k) { var st0 = statusMesy(p, k); return { peringkat: k, nama: st0 ? st0.nama : k, draf: m2.draf[k] && m2.draf[k].tahun === p.tahun ? m2.draf[k] : null, sebab: semakDraf(p, k), isu: pilihanIsu(p, k) }; }),
      resolusi: m2.resolusi, minit: m2.minit, statistik: st, pakatan: m2.pakatan,
      ajk: m2.ajk && ag ? { aras: m2.ajk.aras, nama: NAMA_AJK_ARAS[m2.ajk.aras], tajuk: ag.tajuk, pilihan: ag.pilihan, status: m2.ajk.status, dipilih: m2.ajk.pilihan, ponteng: m2.ponteng } : null,
      momentum: m2.momentum && (parseInt(p.tahun, 10) || 0) - m2.momentum.tahun < CONFIG.MOMENTUM.tahun ? m2.momentum.tahun + CONFIG.MOMENTUM.tahun - 1 : null,
      tp: { sebab: semakTP(p), tandatangan: m2.tp ? m2.tp.tandatangan : 0, sasaran: sasaranTP(p), bulanIni: !!(m2.tp && m2.tp.bulan === idx(p)) }, sasaran: m2.sasaran, ketuaBahagian: ketuaBahagian(p)
    };
  }
  return { CONFIG: CONFIG, TERGEMPAR: TERGEMPAR, AGENDA_AJK: AGENDA_AJK, getM2: getM2, pilihanIsu: pilihanIsu, semakDraf: semakDraf, gubalUsul: gubalUsul, cariPenyokong: cariPenyokong, sisipAgenda: sisipAgenda,
    lobi: lobi, sediaBahas: sediaBahas, bahas: bahas, bahasMini: bahasMini, adaPindaan: adaPindaan, jenisPindaan: jenisPindaan, jawabPindaan: jawabPindaan, ubahSuai: ubahSuai, selepasTutup: selepasTutup, pantau: pantau,
    jawabAJK: jawabAJK, kumpulTandatangan: kumpulTandatangan, egm: egm, jawabSasaran: jawabSasaran, prosesBulan: prosesBulan, ringkasan: ringkasan, sasaranTP: sasaranTP, bonusPemilihan: bonusPemilihan };
});
/* js/laluan.js */
;/* ==========================================================================
   Nusa Politik — js/laluan.js   (v14.84, mockup "Laluan PM & MB" dipersetujui)
   Laluan realistik ke jawatan ketua kerajaan (rujukan kes sebenar: PM ke-9 dilantik sebagai Naib Presiden parti di tengah
   penggal selepas akuan sokongan majoriti Ahli Dewan Rakyat; MB Negeri Sembilan 2026 ialah ADUN veteran dan Ketua Penerangan
   parti negeri, bukan Pengerusi Perhubungan). Semua watak NPC fiksyen.
     1. Calon Menteri Besar: Presiden parti mencadangkan seorang ADUN parti; skor calon (jawatan negeri, penggal ADUN, bekas EXCO,
        kedekatan Presiden, Reputasi, Integriti). Pengerusi Badan Perhubungan yang ADUN tetap dicalonkan (seperti sebelum ini).
        Istana (negeri beraja) boleh tidak memperkenan jika Integriti < 50. Lobi Presiden: AP 2, IP 10, skor +6 (sekali setiap pilihan raya).
     2. Krisis Majoriti (tengah penggal): PM (NPC) kehilangan majoriti; pemain Ahli Parlimen kerajaan (Naib Presiden ke atas, atau TPM
        dengan Pengaruh pewaris >= 60) mengumpul Akuan Berkanun (SD) dalam 3 pusingan, kemudian menghadap Agong. >= 112 / 222 = PM tanpa PRU.
     3. Calon kompromi selepas PRU: Presiden parti (NPC) bukan Ahli Parlimen (15%); parti mencalonkan pemimpin lain (Naib Presiden ke atas).
   State p.laluan = { lobiMB, krisis, krisisTerakhir, kompromi, kompromiKunci, pmSD }
   ANDAIAN: semua angka ialah anggaran permainan. Nama calon NPC dijana rawak (fiksyen).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikLaluan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function NG() { return modul('MyPolitikNegeri', 'negeri.js'); }
  function JW() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function DT() { return modul('MyPolitikData', 'data.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function rng(o) { return (o && o.rng) || Math.random; }
  function benih(p, k) { var s = S(); return s && s.rngBerbenih ? s.rngBerbenih(String(p.id) + '|laluan|' + k) : Math.random; }
  function rint(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }

  var CONFIG = {
    MB: { asas: 20, pengerusi: 40, negeri: 15, bahagian: 10, penggal: 5, penggalMaks: 20, exco: 10, laras: 15, lobi: { ap: 2, ip: 10, skor: 6 },
      istana: { integriti: 50, tolak: 0.5, bukanMelayu: 0.02 }, npcPengerusiADUN: 0.55 },
    KRISIS: { peluang: 1 / 120, hubunganRendah: 40, gandaan: 2, jeda: 24, pangkat: 10, pewaris: 60, majoriti: 112, jumlah: 222, pusingan: 3, tindakanPusingan: 2,
      tarik: [1, 4], gagal: { percaya: -15, reputasi: -2 }, jaya: { reputasi: 3 } },
    TINDAKAN: {
      borneo: { ikon: '🤝', nama: 'Runding blok Borneo', huraian: 'Janji 3 kementerian', ap: 2, peluang: 0.6, sd: 12, blok: 'borneo', sekali: true },
      rakan: { ikon: '🏛️', nama: 'Pujuk parti rakan', huraian: 'Jawatan TPM untuk mereka', ap: 3, peluang: 0.45, sd: 20, blok: 'rakan', sekali: true },
      bebas: { ikon: '🧍', nama: 'Ahli Parlimen bebas', huraian: 'Janji peruntukan kawasan', myr: 30000, peluang: 1, sd: 2, blok: 'bebas', integriti: -3 },
      kukuh: { ikon: '📞', nama: 'Kukuhkan parti sendiri', huraian: 'Elak Ahli Parlimen parti "lompat" ke saingan', ap: 1, peluang: 1, sd: 0 }
    },
    KOMPROMI: { peluang: 0.15, pangkat: 10, asas: 30, tp: 15, npk: 12, np: 8, kabinet: 10, gabungan: 0.85 }
  };

  function getLaluan(p) { var l = p && p.laluan && typeof p.laluan === 'object' ? salin(p.laluan) : {}; return l; }
  function simpan(l, kesan, opts) { opts = opts || {}; return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: Object.assign({ laluan: l }, opts.patch || {}), log: opts.log }); }
  function pangkatUtama(p) { var J = JW(); return J && J.pangkatTertinggi ? J.pangkatTertinggi(p, 'utama') : 0; }
  function pegang(p, kod) { var J = JW(); return !!(J && J.pegang && J.pegang(p, kod)); }
  function adalahPresiden(p) { return pegang(p, 'presiden') || /^Presiden$/i.test(String(p.jawatan || '')); }
  function serantau(p) { var N = NG(); return !!(N && N.serantau && N.serantau(p)); }
  function partiSW(p) { var K = KB(); return !!(K && K.SW && K.SW(p.parti)); }
  function negeriKM(p) { return ['melaka', 'pulau pinang', 'sabah', 'sarawak'].indexOf(String(p.negeri || '').toLowerCase()) >= 0; }
  function skorIntegriti(p) { var I = IG(); try { return I && I.getIntegriti ? I.getIntegriti(p).skor : 70; } catch (e) { return 70; } }
  /** v15.10: jantina & generasi ikut jawatan (Ketua Wanita / Puteri Negeri = perempuan; Ketua Pemuda / Puteri = muda). */
  function namaNPC(r, p, tag) {
    var D = DT(), t = String(tag || ''), j = /Wanita|Puteri/.test(t) ? 'P' : /Pemuda/.test(t) ? 'L' : (r() < 0.2 ? 'P' : 'L'), sy = /Pemuda/.test(t) ? 'pemuda' : /Puteri/.test(t) ? 'puteri' : null;
    try { return D && D.janaNama ? D.janaNama(r, j, 'dato', sy ? { sayap: sy } : null) : 'Datuk Ahmad'; } catch (e) { return 'Datuk Ahmad'; }
  }
  function kunciPRU(p) { var P = PR(), pr = P && P.getPRU ? P.getPRU(p) : {}; return String(pr.tahunPRU || p.tahun) + '-' + String(pr.bulanPRU || 0); }
  function statusKerusi(p, jenis) { var P = PR(); if (!P || !P.getPRU) { return null; } var pr = P.getPRU(p); return [pr.status, pr.statusKedua].filter(function (x) { return x && x.jenis === jenis; })[0] || null; }
  function kabSejarah(p, re) { var K = KB(), k = K ? K.getKabinet(p) : null; return !!(k && ((k.hasGovernmentRole && re.test(String(k.portfolioName || '') + ' ' + k.roleLevel)) || (k.sejarah || []).some(function (x) { return re.test(String(x.nama || '')); }))); }

  /* ------------------------------------------------------------------ 1. Calon Menteri Besar */
  function bp(p) { var N = NG(); try { var st = N && N.status ? N.status(p) : null; return st && st.bp ? st.bp : null; } catch (e) { return null; } }
  function adalahPengerusi(p) { var b = bp(p); return !!(b && b.pengerusi && b.pengerusi.pemain); }
  function jawatanNegeri(p) {
    var b = bp(p), out = [];
    if (b && (b.ajk || []).some(function (a) { return a.id === 'pemain'; })) { out.push((b.ajk.filter(function (a) { return a.id === 'pemain'; })[0].jawatan || 'AJK') + ' Negeri'); }
    var sy = p.negeriSayap; if (sy && sy.pengerusi && sy.pengerusi.pemain) { out.push('Ketua Sayap Negeri'); }
    return out;
  }
  function penggalADUN(p) { var P = PR(), pr = P && P.getPRU ? P.getPRU(p) : {}; return (pr.sejarah || []).filter(function (x) { return x && (x.jenis === 'ADUN' || x.jenis === 'DUN') && x.hasil === 'menang'; }).length; }
  function skorPemainMB(p) {
    var C = CONFIG.MB, b = bp(p), l = getLaluan(p), butir = [], s = C.asas;
    function tambah(t, n) { if (n) { s += n; butir.push({ teks: t, n: n }); } }
    if (adalahPengerusi(p)) { tambah('Pengerusi Badan Perhubungan', C.pengerusi); }
    var jn = jawatanNegeri(p); if (jn.length) { tambah(jn[0], C.negeri); }
    if (pegang(p, 'ketua_bahagian')) { tambah('Ketua Bahagian', C.bahagian); }
    var pg = Math.max(1, penggalADUN(p)); tambah(pg + ' penggal ADUN', Math.min(C.penggalMaks, pg * C.penggal));
    if (kabSejarah(p, /EXCO|Menteri Negeri|Menteri Kanan|Timbalan Premier|EXCO_NEGERI/)) { tambah('Bekas EXCO', C.exco); }
    var dekat = b ? Number(b.dekat) || 15 : 15, lr = clamp(Math.round((dekat - 30) * 0.15 + ((Number(p.reputasi) || 50) - 50) * 0.15 + (skorIntegriti(p) - 60) * 0.1), -C.laras, C.laras);
    tambah('Kedekatan Presiden · Reputasi · Integriti', lr);
    if (l.lobiMB === kunciPRU(p)) { tambah('Lobi Presiden', C.lobi.skor); }
    var KR = modul('MyPolitikKerabat', 'kerabat.js'); if (KR && KR.bonusMB) { tambah('Kerabat Diraja (perkenan Istana)', KR.bonusMB(p)); }   // v14.93
    return { skor: Math.max(5, Math.round(s)), butir: butir, jawatan: jn.concat(pegang(p, 'ketua_bahagian') ? ['Ketua Bahagian'] : []), penggal: pg };
  }
  /** v17.29 (baris 284): perlembagaan negeri beraja mensyaratkan Menteri Besar Melayu beragama Islam; Raja boleh memberi pengecualian. Peluang amat rendah, bukan sifar. */
  function sekatKaum(p) {
    if (negeriKM(p)) { return false; } var K = modul('MyPolitikKeluarga', 'keluarga.js'); if (!K || !K.agama || !K.kaumPemain) { return false; } return !(K.kaumPemain(p) === 'melayu' && K.agama(p) === 'islam');
  }
  /** Senarai calon MB (pemain + NPC berbenih). Pulang { calon, peluang (0-1), pasti, istana:{risiko}, lobi:{boleh,sebab} }. */
  function calonMB(p) {
    var C = CONFIG.MB, r = benih(p, 'mb|' + (p.negeri || '') + '|' + kunciPRU(p)), b = bp(p), saya = skorPemainMB(p), pres = adalahPresiden(p), peng = adalahPengerusi(p);
    var calon = [{ nama: p.nama || 'Anda', pemain: true, skor: saya.skor, tag: saya.jawatan.slice(0, 2), penggal: saya.penggal }];
    if (!peng && b && b.pengerusi && !b.pengerusi.pemain) {
      var adun = r() < C.npcPengerusiADUN;
      calon.push({ nama: b.pengerusi.nama, pemain: false, skor: adun ? rint(r, 66, 80) : null, tag: ['Pengerusi Perhubungan'], bukanADUN: !adun, penggal: adun ? rint(r, 2, 5) : 0 });
    }
    [['Timbalan Pengerusi Negeri', 'Ketua Bahagian'], ['Ketua Wanita Negeri', 'Ketua Pemuda Negeri', 'Setiausaha Negeri']].forEach(function (pil) {
      var tg = pil[Math.floor(r() * pil.length)]; calon.push({ nama: namaNPC(r, p, tg), pemain: false, skor: rint(r, 36, 56), tag: [tg], penggal: rint(r, 1, 4) });   // v15.10: jawatan dipilih dahulu (dahulu 'Ketua Wanita Negeri' boleh bernama lelaki)
    });
    var layak = calon.filter(function (c) { return c.skor; }), jum = layak.reduce(function (a, c) { return a + c.skor * c.skor; }, 0);
    var pasti = pres || peng || serantau(p) || partiSW(p), peluang = pasti ? 1 : (jum ? (saya.skor * saya.skor) / jum : 1);
    var beraja = !negeriKM(p), ig = skorIntegriti(p), risiko = beraja && ig < C.istana.integriti ? C.istana.tolak : 0, kaum = sekatKaum(p); if (kaum) { risiko = 1 - C.istana.bukanMelayu; }
    var l = getLaluan(p), lobiSebab = pasti ? 'Anda sudah pasti dicalonkan.' : l.lobiMB === kunciPRU(p) ? 'Sudah melobi Presiden bagi pilihan raya ini.' : (Number(p.ap) || 0) < C.lobi.ap ? 'AP tidak mencukupi.' : (Number(p.ip) || 0) < C.lobi.ip ? 'IP tidak mencukupi.' : '';
    calon.sort(function (a, c) { return (c.skor || 0) - (a.skor || 0); });
    return { calon: calon, peluang: peluang, pasti: pasti, presiden: pres, pengerusi: peng, butir: saya.butir, skor: saya.skor, istana: { beraja: beraja, integriti: ig, risiko: risiko, kaum: kaum }, lobi: { boleh: !lobiSebab, sebab: lobiSebab, ap: C.lobi.ap, ip: C.lobi.ip, skor: C.lobi.skor } };
  }
  function lobiPresidenMB() {
    var p = S().loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada watak.' }; }
    var c = calonMB(p), C = CONFIG.MB.lobi; if (!c.lobi.boleh) { return { ok: false, ralat: c.lobi.sebab }; }
    var l = getLaluan(p); l.lobiMB = kunciPRU(p);
    var r = simpan(l, { ap: -C.ap, ip: -C.ip }, { log: { tindakan: 'lobi_presiden_mb', nama: 'Lobi Presiden: calon Menteri Besar', peringkat: 'negeri' } });
    return r.ok ? { ok: true, mesej: 'Anda menghadap Presiden parti. Skor calon +' + C.skor + '.' } : { ok: false, ralat: r.ralat };
  }
  /** Dipanggil oleh kabinet.tuntutMB sebelum persetujuan gabungan. Pulang { lulus, sebab:'calon'|'istana'|null, mesej, dipilih }. */
  function pencalonanMB(p, o) {
    var c = calonMB(p), r = rng(o);
    if (!c.pasti && r() >= c.peluang) {
      var lain = c.calon.filter(function (x) { return !x.pemain && x.skor; })[0];
      return { lulus: false, sebab: 'calon', dipilih: lain ? lain.nama : '', mesej: 'Presiden parti mencalonkan ' + (lain ? lain.nama : 'ADUN lain') + ' sebagai Menteri Besar (peluang anda ' + Math.round(c.peluang * 100) + '%).' };
    }
    if (c.istana.risiko && r() < c.istana.risiko) { return { lulus: false, sebab: 'istana', mesej: c.istana.kaum ? 'Istana tidak memberi pengecualian: perlembagaan negeri mensyaratkan Menteri Besar Melayu beragama Islam.' : 'Istana tidak memperkenan pencalonan anda (Integriti ' + c.istana.integriti + ' < ' + CONFIG.MB.istana.integriti + ').' }; }
    return { lulus: true, sebab: null, mesej: '' };
  }

  /* ------------------------------------------------------------------ 2. Krisis Majoriti */
  function layakKrisis(p) {
    var K = KB(), k = K ? K.getKabinet(p) : null, mp = statusKerusi(p, 'MP'), P = PR(), T = modul('MyPolitikTPM', 'tpm.js'), sebab = '';
    if (!mp) { sebab = 'Anda mesti Ahli Parlimen.'; }
    else if (mp.kerajaan === false) { sebab = 'Parti anda bukan dalam Kerajaan Persekutuan.'; }
    else if (k && k.hasGovernmentRole && k.roleLevel === 'PERDANA_MENTERI') { sebab = 'Anda sudah Perdana Menteri.'; }
    else if (partiSW(p)) { sebab = 'Parti Sarawak tidak menuntut jawatan Perdana Menteri.'; }
    else {
      var tpm = !!(k && k.hasGovernmentRole && k.roleLevel === 'TIMBALAN_PM'), pw = tpm && T && T.getTPM ? Number(T.getTPM(p).pengaruh) || 0 : 0;
      if (pangkatUtama(p) < CONFIG.KRISIS.pangkat && !(tpm && pw >= CONFIG.KRISIS.pewaris)) { sebab = 'Perlu Naib Presiden ke atas, atau Timbalan Perdana Menteri dengan Pengaruh pewaris ≥ ' + CONFIG.KRISIS.pewaris + '.'; }
    }
    if (!sebab && P && P.getPRU && P.getPRU(p).aktif) { sebab = 'Pilihan raya sedang berlangsung.'; }
    return { boleh: !sebab, sebab: sebab };
  }
  function jumlahSD(k) { return (k.sd.parti || 0) + (k.sd.rakan || 0) + (k.sd.borneo || 0) + (k.sd.bebas || 0); }
  function hadKolam(k) { var C = CONFIG.KRISIS; return C.jumlah - jumlahSD(k) - k.saingan; }
  function mulaKrisis(p, r) {
    var k = { tahun: p.tahun, bulan: p.bulan, idx: idx(p), pusingan: 1, sd: { parti: rint(r, 52, 66), rakan: rint(r, 15, 25), borneo: 0, bebas: 0 }, saingan: rint(r, 88, 100), guna: {}, bil: 0, kukuh: false, log: [] };
    k.saingan = Math.min(k.saingan, CONFIG.KRISIS.jumlah - jumlahSD(k));
    return k;
  }
  function krisisSemasa(p) { var l = getLaluan(p); return l.krisis && !l.krisis.selesai ? l.krisis : null; }
  function ringkasanKrisis(p) {
    var k = krisisSemasa(p); if (!k) { return null; }
    var C = CONFIG.KRISIS, ap = Number(p.ap) || 0, myr = Number(p.myr) || 0, habis = k.bil >= C.tindakanPusingan;
    var tindakan = Object.keys(CONFIG.TINDAKAN).map(function (id) {
      var t = CONFIG.TINDAKAN[id], sebab = '';
      if (habis) { sebab = 'Had ' + C.tindakanPusingan + ' tindakan setiap pusingan.'; }
      else if (t.sekali && k.guna[id]) { sebab = 'Sudah digunakan.'; }
      else if (id === 'kukuh' && k.kukuh) { sebab = 'Sudah dikukuhkan pusingan ini.'; }
      else if (t.ap && ap < t.ap) { sebab = 'AP tidak mencukupi.'; }
      else if (t.myr && myr < t.myr) { sebab = 'Dana tidak mencukupi.'; }
      else if (t.sd && hadKolam(k) <= 0 && id !== 'rakan' && id !== 'borneo') { sebab = 'Tiada Ahli Parlimen berkecuali lagi.'; }
      return { id: id, ikon: t.ikon, nama: t.nama, huraian: t.huraian, ap: t.ap || 0, myr: t.myr || 0, peluang: Math.round(t.peluang * 100), sd: t.sd, integriti: t.integriti || 0, boleh: !sebab, sebab: sebab };
    });
    return { krisis: k, jumlah: jumlahSD(k), perlu: C.majoriti, kerusi: C.jumlah, pusingan: k.pusingan, maksPusingan: C.pusingan, tindakan: tindakan, baki: C.tindakanPusingan - k.bil };
  }
  function tindakKrisis(id, o) {
    var p = S().loadPlayer(), l = getLaluan(p), k = l.krisis, r = rng(o), rk = p ? ringkasanKrisis(p) : null;
    if (!k || k.selesai || !rk) { return { ok: false, ralat: 'Tiada krisis majoriti.' }; }
    var t = CONFIG.TINDAKAN[id], x = rk.tindakan.filter(function (y) { return y.id === id; })[0];
    if (!t || !x) { return { ok: false, ralat: 'Tindakan tidak sah.' }; }
    if (!x.boleh) { return { ok: false, ralat: x.sebab }; }
    var kes = {}, jaya = r() < t.peluang, n = 0, mesej;
    if (t.ap) { kes.ap = -t.ap; } if (t.myr) { kes.myr = -t.myr; }
    k.bil += 1; if (t.sekali) { k.guna[id] = true; }
    if (id === 'kukuh') { k.kukuh = true; mesej = 'Ahli Parlimen parti anda diingatkan tentang disiplin parti.'; }
    else if (jaya) {
      n = t.sd; var kolam = hadKolam(k);
      if (n > kolam) { var ambil = Math.min(k.saingan, n - kolam); k.saingan -= ambil; n = kolam + ambil; }   // blok berpaling daripada saingan
      k.sd[t.blok] = (k.sd[t.blok] || 0) + n; mesej = t.nama + ': +' + n + ' Akuan Berkanun.';
    } else { mesej = t.nama + ': rundingan gagal.'; }
    k.log = (k.log || []).concat([mesej]).slice(-8); l.krisis = k;
    var res = simpan(l, kes, { log: { tindakan: 'krisis_sd', nama: mesej, peringkat: 'ahli' } });
    if (t.integriti && jaya) { var I = IG(); try { if (I && I.ubahSkor) { I.ubahSkor(t.integriti, 'janji peruntukan kepada Ahli Parlimen bebas'); } } catch (e) { /* abaikan */ } }
    return res.ok ? { ok: true, berjaya: jaya, sd: n, mesej: mesej } : { ok: false, ralat: res.ralat };
  }
  /** Tamat pusingan: parti sendiri boleh "lompat" (kecuali dikukuhkan), saingan mengumpul SD. Selepas pusingan 3: menghadap Agong. */
  function pusinganSeterusnya(o) {
    var p = S().loadPlayer(), l = getLaluan(p), k = l.krisis, r = rng(o);
    if (!k || k.selesai) { return { ok: false, ralat: 'Tiada krisis majoriti.' }; }
    var ms = [];
    if (!k.kukuh) { var lompat = Math.min(k.sd.parti, rint(r, 0, 3)); if (lompat) { k.sd.parti -= lompat; k.saingan += lompat; ms.push(lompat + ' Ahli Parlimen parti anda beralih kepada saingan.'); } }
    var naik = Math.min(hadKolam(k), rint(r, 2, 6)); if (naik > 0) { k.saingan += naik; ms.push('Saingan memperoleh ' + naik + ' SD.'); }
    k.kukuh = false; k.bil = 0;
    if (k.pusingan >= CONFIG.KRISIS.pusingan) { l.krisis = k; simpan(l, {}); return menghadap(o, ms); }
    k.pusingan += 1; k.log = (k.log || []).concat(ms).slice(-8); l.krisis = k;
    var res = simpan(l, {});
    return res.ok ? { ok: true, selesai: false, pusingan: k.pusingan, mesej: ms.join(' ') || 'Pusingan ' + k.pusingan + ' bermula.' } : { ok: false, ralat: res.ralat };
  }
  function menghadap(o, awal) {
    var p = S().loadPlayer(), l = getLaluan(p), k = l.krisis, r = rng(o), C = CONFIG.KRISIS, K = KB(), T = modul('MyPolitikTPM', 'tpm.js');
    if (!k || k.selesai) { return { ok: false, ralat: 'Tiada krisis majoriti.' }; }
    var tarik = rint(r, C.tarik[0], C.tarik[1]), baki = tarik;
    ['bebas', 'borneo', 'rakan', 'parti'].forEach(function (b) { var a = Math.min(baki, k.sd[b] || 0); k.sd[b] -= a; baki -= a; });
    var jum = jumlahSD(k), jaya = jum >= C.majoriti, ms = (awal || []).slice();
    ms.push('Agong menemu bual Ahli Parlimen satu per satu: ' + tarik + ' SD ditarik balik. Jumlah akhir ' + jum + ' / ' + C.jumlah + ' (perlu ' + C.majoriti + ').');
    k.selesai = true; k.hasil = jaya ? 'PM' : 'gagal'; k.jumlahAkhir = jum; l.krisis = k; l.krisisTerakhir = idx(p);
    var kes = {}, patch = {};
    if (jaya) {
      l.pmSD = { tahun: p.tahun, bulan: p.bulan, sd: jum }; kes.reputasi = C.jaya.reputasi;
      simpan(l, kes, { log: { tindakan: 'krisis_pm', nama: 'Dilantik Perdana Menteri: ' + jum + ' Akuan Berkanun', peringkat: 'ahli' } });
      if (K && K.lantikKanan) { K.lantikKanan('PERDANA_MENTERI'); }
      ms.push('Anda dilantik Perdana Menteri tanpa pilihan raya.');
    } else {
      kes.reputasi = C.gagal.reputasi;
      if (T && T.adalahTPM && T.adalahTPM(p)) { var tp = T.getTPM(p); tp.percaya = clamp((Number(tp.percaya) || 0) + C.gagal.percaya, 0, 100); patch.tpm = tp; ms.push('Kepercayaan PM ' + C.gagal.percaya + '.'); }
      simpan(l, kes, { patch: patch, log: { tindakan: 'krisis_pm', nama: 'Gagal mendapat majoriti (' + jum + ' SD)', peringkat: 'ahli' } });
      ms.push('Saingan dilantik Perdana Menteri. Anda kekal dalam jawatan semasa. Reputasi ' + C.gagal.reputasi + '.');
    }
    return { ok: true, selesai: true, jaya: jaya, jumlah: jum, tarik: tarik, mesej: ms.join(' ') };
  }

  /* ------------------------------------------------------------------ 3. Calon kompromi selepas PRU */
  function skorKompromi(p) {
    var C = CONFIG.KOMPROMI, s = C.asas, P = PR(), hub = P && P.getPRU ? Number(P.getPRU(p).hubunganGabungan) || 50 : 50;
    s += pegang(p, 'timbalan_presiden') ? C.tp : pegang(p, 'naib_presiden_kanan') ? C.npk : C.np;
    if (kabSejarah(p, /Menteri(?! Negeri| Besar| Kanan)|Perdana|TIMBALAN_PM|MENTERI_PENUH/)) { s += C.kabinet; }
    s += clamp(Math.round(((Number(p.reputasi) || 50) - 50) * 0.2 + (hub - 50) * 0.1), -10, 10);
    return Math.max(5, s);
  }
  /** Selepas keputusan PRU (dipanggil UI / ujian). Jana tawaran kompromi sekali setiap PRU. Pulang kompromi tertunggak atau null. */
  function semakKompromi(p, o) {
    p = p || S().loadPlayer(); if (!p) { return null; }
    var l = getLaluan(p);
    if (l.kompromi && !l.kompromi.selesai) { return l.kompromi; }
    var C = CONFIG.KOMPROMI, kunci = kunciPRU(p), K = KB(), k = K ? K.getKabinet(p) : null, P = PR(), mp = statusKerusi(p, 'MP');
    if (l.kompromiKunci === kunci) { return null; }
    if (adalahPresiden(p) || pangkatUtama(p) < C.pangkat || !mp || !mp.kerajaan || !k || k.hasGovernmentRole || !k.lobi || partiSW(p) || serantau(p) || ['MCA', 'MIC', 'PPP', 'GERAKAN', 'PSENDIRI'].indexOf(p.parti) >= 0) { return null; }
    var r = (o && o.rng) || benih(p, 'kompromi|' + kunci);
    l.kompromiKunci = kunci;
    if (r() >= C.peluang) { simpan(l, {}); return null; }
    var pr = P.getPRU(p), n = P.janaNasional ? P.janaNasional(p, pr, pr.aktif || null, { rng: benih(p, 'kompromiN|' + kunci) }, true) : { status: 'GABUNGAN', parti: 80, rakan: 40 };
    if (n.status === 'PEMBANGKANG' || (n.status === 'GABUNGAN' && n.parti < n.rakan)) { simpan(l, {}); return null; }
    var rn = benih(p, 'kompromiC|' + kunci), saya = skorKompromi(p);
    var calon = [{ nama: p.nama || 'Anda', pemain: true, skor: saya, tag: pegang(p, 'timbalan_presiden') ? 'Timbalan Presiden' : 'Naib Presiden' }];
    if (!pegang(p, 'timbalan_presiden')) { var tpMP = rn() < 0.5; calon.push({ nama: namaNPC(rn, p), pemain: false, tag: 'Timbalan Presiden', skor: tpMP ? rint(rn, 50, 62) : null, bukanMP: !tpMP }); }
    calon.push({ nama: namaNPC(rn, p), pemain: false, tag: 'Naib Presiden', skor: rint(rn, 40, 56) });
    var jum = calon.reduce(function (a, c) { return a + (c.skor ? c.skor * c.skor : 0); }, 0);
    l.kompromi = { kunci: kunci, calon: calon, skor: saya, peluang: Math.round(saya * saya / jum * 100), status: n.status, gabungan: n.status === 'MAJORITI' ? 100 : Math.round(C.gabungan * 100), selesai: false };
    simpan(l, {}, { log: { tindakan: 'pm_kompromi', nama: 'Presiden parti bukan Ahli Parlimen: calon kompromi PM', peringkat: 'ahli' } });
    return l.kompromi;
  }
  function kompromiTertunggak(p) { var l = getLaluan(p); return l.kompromi && !l.kompromi.selesai ? l.kompromi : null; }
  /** pilihan: 'terima' (bertanding pencalonan) | 'tolak'. */
  function jawabKompromi(pilihan, o) {
    var p = S().loadPlayer(), l = getLaluan(p), c = l.kompromi, r = rng(o), K = KB();
    if (!c || c.selesai) { return { ok: false, ralat: 'Tiada pencalonan kompromi.' }; }
    c.selesai = true; l.kompromi = c;
    if (pilihan !== 'terima') { c.hasil = 'tolak'; simpan(l, {}); return { ok: true, hasil: 'tolak', mesej: 'Anda tidak menawarkan diri. Lobi kabinet diteruskan.' }; }
    if (r() * 100 >= c.peluang) {
      var lain = c.calon.filter(function (x) { return !x.pemain && x.skor; }).sort(function (a, b) { return b.skor - a.skor; })[0];
      c.hasil = 'kalah'; simpan(l, {});
      return { ok: true, hasil: 'kalah', mesej: 'Parti mencalonkan ' + (lain ? lain.nama : 'pemimpin lain') + ' sebagai Perdana Menteri. Lobi kabinet diteruskan.' };
    }
    if (r() * 100 >= c.gabungan) { c.hasil = 'TPM'; simpan(l, {}); if (K && K.lantikKanan) { K.lantikKanan('TIMBALAN_PM'); } return { ok: true, hasil: 'TPM', mesej: 'Anda dicalonkan parti, tetapi rakan gabungan enggan. Anda dilantik Timbalan Perdana Menteri.' }; }
    c.hasil = 'PM'; l.pmKompromi = { tahun: p.tahun, bulan: p.bulan }; simpan(l, { reputasi: 3 }, { log: { tindakan: 'pm_kompromi', nama: 'Dilantik Perdana Menteri (calon kompromi)', peringkat: 'ahli' } });
    if (K && K.lantikKanan) { K.lantikKanan('PERDANA_MENTERI'); }
    return { ok: true, hasil: 'PM', mesej: 'Anda dilantik Perdana Menteri sebagai calon kompromi parti. Reputasi +3.' };
  }

  /* ------------------------------------------------------------------ Bulanan */
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; }
    var l = getLaluan(p), r = rng(o), C = CONFIG.KRISIS;
    if (l.krisis && !l.krisis.selesai && l.krisis.idx < idx(p)) {                    // tidak diselesaikan dalam bulan itu: terus menghadap
      var h = menghadap(o); if (h.ok) { ev.push({ jenis: 'krisis_pm', mesej: '📜 Krisis majoriti: ' + h.mesej }); }
      return { peristiwa: ev };
    }
    if (l.krisis && !l.krisis.selesai) { return { peristiwa: ev }; }
    if (l.krisisTerakhir && idx(p) - l.krisisTerakhir < C.jeda) { return { peristiwa: ev }; }
    if (!layakKrisis(p).boleh) { return { peristiwa: ev }; }
    var P = PR(), hub = P && P.getPRU ? Number(P.getPRU(p).hubunganGabungan) || 50 : 50, pel = C.peluang * (hub < C.hubunganRendah ? C.gandaan : 1);
    if (r() >= pel) { return { peristiwa: ev }; }
    l.krisis = mulaKrisis(p, r); l.krisisTerakhir = idx(p);
    simpan(l, {}, { log: { tindakan: 'krisis_mula', nama: 'Krisis majoriti: PM meletak jawatan', peringkat: 'ahli' } });
    ev.push({ jenis: 'krisis_pm', mesej: '⚠️ Ahli Parlimen rakan gabungan menarik sokongan. Perdana Menteri meletak jawatan. Anda layak mengumpul Akuan Berkanun (3 pusingan, bulan ini).' });
    return { peristiwa: ev };
  }
  /** Ujian / pembangun: mulakan krisis terus. */
  function mulakanKrisis(o) {
    var p = S().loadPlayer(), sy = layakKrisis(p); if (!sy.boleh) { return { ok: false, ralat: sy.sebab }; }
    var l = getLaluan(p); l.krisis = mulaKrisis(p, rng(o)); l.krisisTerakhir = idx(p); simpan(l, {}); return { ok: true, krisis: l.krisis };
  }

  return { CONFIG: CONFIG, getLaluan: getLaluan, calonMB: calonMB, sekatKaum: sekatKaum, skorPemainMB: skorPemainMB, lobiPresidenMB: lobiPresidenMB, pencalonanMB: pencalonanMB,
    layakKrisis: layakKrisis, krisisSemasa: krisisSemasa, ringkasanKrisis: ringkasanKrisis, tindakKrisis: tindakKrisis, pusinganSeterusnya: pusinganSeterusnya, mulakanKrisis: mulakanKrisis,
    semakKompromi: semakKompromi, kompromiTertunggak: kompromiTertunggak, jawabKompromi: jawabKompromi, prosesBulan: prosesBulan };
});
/* js/populariti.js */
;/* ==========================================================================
   Nusa Politik — js/populariti.js   (v14.88, maklum balas baris 70 (3) & 68, mockup dipersetujui)
   Meter Populariti Parti nasional (30-70) yang kekal. Sebelum ini populariti parti PRU = 45 + (Reputasi - 50) x 0.3 +- 6
   (dikira sekali semasa PRU). Kini: meter (asas 45, hanyut 5% sebulan ke arah asas dinamik 45 + (Reputasi - 50) x 0.15),
   dipengaruhi Tadbir Urus (jika parti memerintah), skandal SPRM dan tindakan pemain. PRU = meter + (Reputasi - 50) x 0.15 +- 4,
   jadi pemain yang tidak berkempen kekal hampir sama seperti formula lama.
   State p.popParti = { nilai, guna: { id: idx }, bulan: { tindakan, tadbir, skandal, hanyut }, tindakanBulan }
   ANDAIAN: semua angka ialah anggaran permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPopulariti = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function bulat1(n) { return Math.round(n * 10) / 10; }

  var CONFIG = {
    ASAS: 45, MIN: 30, MAKS: 70, HANYUT: 0.05, REP: 0.15, PRU_RAWAK: 4,
    TADBIR: 0.02, SKANDAL: { risiko: 60, kesan: -0.5 },
    TINDAKAN: {
      turun: { ikon: '🚶', nama: 'Program Turun Padang', siapa: 'Semua ahli', ap: 2, myr: 3000, n: 0.5, jeda: 1, pangkat: 0 },
      imej: { ikon: '📣', nama: 'Kempen Imej Parti', siapa: 'Ketua Bahagian ke atas', ap: 3, myr: 20000, n: 1.5, jeda: 1, pangkat: 7 },
      ceramah: { ikon: '📺', nama: 'Ceramah Perdana Nasional', siapa: 'Naib Presiden ke atas', ap: 4, ip: 30, n: 3, jeda: 3, pangkat: 10 }
    }
  };

  function getPP(p) {
    var x = p && p.popParti && typeof p.popParti === 'object' ? JSON.parse(JSON.stringify(p.popParti)) : {};
    if (typeof x.nilai !== 'number') { x.nilai = asasDinamik(p); }
    x.guna = x.guna || {}; x.bulan = x.bulan || null; x.tindakanBulan = Number(x.tindakanBulan) || 0;
    return x;
  }
  function KPt() { return modul('MyPolitikKewanganParti', 'kewangan-parti.js'); }   // v16.37
  function asasDinamik(p) { return clamp((KPt() ? KPt().ofsetPop(p) : 0) + CONFIG.ASAS + ((Number(p && p.reputasi) || 50) - 50) * CONFIG.REP, CONFIG.MIN, CONFIG.MAKS); }
  function simpan(x, kesan, log) { return S().applyEffects(kesan || {}, { kiraTindakan: !!log, patch: { popParti: x }, log: log }); }
  function pangkat(p) { var J = modul('MyPolitikJawatan', 'jawatan.js'); return J && J.pangkatTertinggi ? (Number(J.pangkatTertinggi(p, 'utama')) || 0) : 0; }
  function partiMemerintah(p) { var k = p && p.kerusiNasional; return !!(k && k.kerajaan); }
  function tadbirUrus(p) { var D = modul('MyPolitikDewan', 'dewan.js'); try { var r = D && D.ringkasan ? D.ringkasan(p) : null; return r && r.rating !== null && r.rating !== undefined ? Number(r.rating) : null; } catch (e) { return null; } }
  function risikoSPRM(p) { var x = p && p.sprm; return x ? Number(x.risiko) || 0 : 0; }

  /** Nilai populariti parti untuk PRU (dipanggil js/pru.js partiPopulariti). */
  function untukPRU(p, rng) {
    var x = getPP(p), r = rng || Math.random;
    var NLp = p && p.nlain ? modul('MyPolitikNegeriLain', 'negeri-lain.js') : null; return clamp((NLp ? NLp.bonusPRU(p) : 0) + (KPt() ? KPt().bonusPRU(p) : 0) + Math.round(x.nilai + ((Number(p.reputasi) || 50) - 50) * CONFIG.REP + (r() * 2 - 1) * CONFIG.PRU_RAWAK), CONFIG.MIN, CONFIG.MAKS);
  }
  function semak(p, id) {
    var t = CONFIG.TINDAKAN[id], x = getPP(p); if (!t) { return 'Tindakan tidak sah.'; }
    if (!p || p.tamat) { return 'Tiada watak.'; }
    if (p.etika && (p.etika.status === 'digantung' || p.etika.status === 'dipecat')) { return 'Keahlian tidak aktif.'; }
    if (pangkat(p) < t.pangkat) { return 'Perlu ' + t.siapa + '.'; }
    if (x.guna[id] && idx(p) - x.guna[id] < t.jeda) { return t.jeda > 1 ? 'Sekali setiap ' + t.jeda + ' bulan.' : 'Sudah dibuat bulan ini.'; }
    if ((Number(p.ap) || 0) < t.ap) { return 'AP tidak mencukupi.'; }
    if (t.myr && (Number(p.myr) || 0) < t.myr) { return 'Dana tidak mencukupi.'; }
    if (t.ip && (Number(p.ip) || 0) < t.ip) { return 'IP tidak mencukupi.'; }
    if (x.nilai >= CONFIG.MAKS) { return 'Populariti parti sudah maksimum.'; }
    return '';
  }
  function tindak(id) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return { ok: false, ralat: e }; }
    var t = CONFIG.TINDAKAN[id], x = getPP(p), kes = { ap: -t.ap };
    if (t.myr) { kes.myr = -t.myr; } if (t.ip) { kes.ip = -t.ip; }
    var lama = x.nilai; x.nilai = bulat1(clamp(x.nilai + t.n, CONFIG.MIN, CONFIG.MAKS)); x.guna[id] = idx(p); x.tindakanBulan = bulat1(x.tindakanBulan + (x.nilai - lama));
    var r = simpan(x, kes, { tindakan: 'pop_' + id, nama: t.nama + ': populariti parti +' + bulat1(x.nilai - lama), peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: t.ikon + ' ' + t.nama + ': populariti parti ' + bulat1(lama) + '% → ' + x.nilai + '%.' } : { ok: false, ralat: r.ralat };
  }
  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p || p.tamat) { return { peristiwa: [] }; }
    var x = getPP(p), rt = partiMemerintah(p) ? tadbirUrus(p) : null;
    var tadbir = rt === null ? 0 : bulat1((rt - 50) * CONFIG.TADBIR), skandal = risikoSPRM(p) > CONFIG.SKANDAL.risiko ? CONFIG.SKANDAL.kesan : 0;
    var hanyut = bulat1((asasDinamik(p) - x.nilai) * CONFIG.HANYUT), lama = x.nilai;
    x.nilai = bulat1(clamp(x.nilai + tadbir + skandal + hanyut, CONFIG.MIN, CONFIG.MAKS));
    x.bulan = { tindakan: x.tindakanBulan, tadbir: tadbir, skandal: skandal, hanyut: hanyut, rating: rt, dari: lama }; x.tindakanBulan = 0;
    Sv.applyEffects({}, { kiraTindakan: false, patch: { popParti: x } });
    return { peristiwa: [] };
  }
  function negeriLemah(p) {
    var G = modul('MyPolitikGerakan', 'gerakan.js'); try { var sn = G && G.senarai ? G.senarai(p) : null; return sn ? sn.negeri.slice().sort(function (a, b) { return a.jumlah - b.jumlah; }).slice(0, 3) : []; } catch (e) { return []; }
  }
  function ringkasan(p) {
    var x = getPP(p);
    return { nilai: x.nilai, asas: bulat1(asasDinamik(p)), min: CONFIG.MIN, maks: CONFIG.MAKS, bulan: x.bulan, tindakanBulan: x.tindakanBulan, memerintah: partiMemerintah(p),
      tindakan: Object.keys(CONFIG.TINDAKAN).map(function (id) { var t = CONFIG.TINDAKAN[id], e = semak(p, id); return { id: id, ikon: t.ikon, nama: t.nama, siapa: t.siapa, ap: t.ap, myr: t.myr || 0, ip: t.ip || 0, n: t.n, jeda: t.jeda, boleh: !e, sebab: e }; }),
      lemah: negeriLemah(p) };
  }
  return { CONFIG: CONFIG, getPP: getPP, untukPRU: untukPRU, semak: semak, tindak: tindak, prosesBulan: prosesBulan, ringkasan: ringkasan, asasDinamik: asasDinamik };
});
/* js/kerusi-parti.js */
;/* ==========================================================================
   Nusa Politik — js/kerusi-parti.js   (v14.89, maklum balas baris 72, mockup dipersetujui)
   1. Kerusi Parti: pembahagian kerusi Parlimen dalam gabungan BN / PH / PN (dan DUN di bawahnya) dijana secara tetap
      daripada data/demografi.json (komposisi kaum setiap kerusi): cth. BN — MIC 10 kerusi India tertinggi, MCA 44 kerusi
      Cina tertinggi, PPP 1, UMNO selebihnya. Sarawak tidak termasuk (GPS / PH Sarawak sedia ada).
   2. Rundingan Kerusi Gabungan: Presiden / Timbalan Presiden, 12 hingga 1 bulan sebelum PRU, sekali setiap PRU, 3 AP.
      Tegas: kerusi parti +8% (diambil daripada rakan; kerusi paling serasi), hubungan gabungan -10. Seimbang: 0.
      Beralah: -8%, hubungan +10. Kesan dalam js/pru.js janaNasional: kerusi parti x (1 +- 0.08), beza kepada / daripada rakan.
   ANDAIAN: kuota dan peraturan pembahagian ialah anggaran permainan, bukan pembahagian kerusi sebenar. DUN ikut Parlimen induk.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKerusiParti = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function JW() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    GABUNGAN: {
      BN: { ahli: ['MIC', 'MCA', 'PPP', 'UMNO'], kuota: { MIC: 10, MCA: 44, PPP: 1 }, baki: 'UMNO' },
      PH: { ahli: ['DAP', 'AMANAH', 'PKR'], kuota: { DAP: 47, AMANAH: 40 }, baki: 'PKR' },
      PN: { ahli: ['GERAKAN', 'PAS', 'BERSATU'], kuota: { GERAKAN: 24, PAS: 70 }, baki: 'BERSATU' }
    },
    /* v17.48: kerusi yang boleh dimenangi tidak melebihi kuota yang ditandingi. kuota = bilangan kerusi ditandingi (termasuk Sarawak bagi PH); menang = bahagian tertinggi; asas = bahagian parti kecil daripada anggaran gabungan */
    HAD: { UMNO: { kuota: 136, menang: 0.8 }, MCA: { kuota: 44, menang: 0.75, asas: 0.14 }, MIC: { kuota: 10, menang: 0.9, asas: 0.05 }, PPP: { kuota: 1, menang: 1, asas: 0.008 }, PKR: { kuota: 112, menang: 0.8 }, DAP: { kuota: 55, menang: 0.9, asas: 0.62 }, AMANAH: { kuota: 42, menang: 0.75, asas: 0.24 }, PAS: { kuota: 75, menang: 0.85 }, BERSATU: { kuota: 90, menang: 0.75 } },
    LEMBUT: 0.55, BORNEO: 38,
    KECUALI_NEGERI: ['13'],                     // Sarawak: GPS / PH Sarawak sedia ada
    RUNDING: { ap: 3, bulanAwal: 12, bulanAkhir: 1, kadar: 0.08, pilihan: {
      tegas: { id: 'tegas', ikon: '💪', nama: 'Tegas', arah: 1, hubungan: -10 },
      seimbang: { id: 'seimbang', ikon: '⚖️', nama: 'Seimbang', arah: 0, hubungan: 0 },
      beralah: { id: 'beralah', ikon: '🤲', nama: 'Beralah', arah: -1, hubungan: 10 } } }
  };
  var NAMA_PARTI = { GERAKAN: 'Gerakan' };
  function gabunganParti(kod) { if (kod === 'PEJUANG') { return 'PN'; } var g = null; Object.keys(CONFIG.GABUNGAN).forEach(function (k) { if (CONFIG.GABUNGAN[k].ahli.indexOf(kod) >= 0 && kod !== 'GERAKAN') { g = k; } }); return g; }
  /** Keserasian kerusi dengan parti (lebih tinggi = lebih serasi). */
  function serasi(kod, s) {
    if (kod === 'MCA' || kod === 'DAP' || kod === 'GERAKAN') { return s.cina; }
    if (kod === 'MIC') { return s.india; }
    if (kod === 'PPP') { return s.india + s.cina * 0.5; }
    if (kod === 'PKR') { return 100 - Math.abs(s.bumi - 55); }
    if (kod === 'PAS') { return s.bumi + (['3', '11', '2', '9'].indexOf(String(s.negeri)) >= 0 ? 20 : 0); }
    return s.bumi;   // UMNO, AMANAH, BERSATU
  }

  var cacheData = null, janji = null;
  function setData(d) { cacheData = d; agihCache = {}; }
  function muat() {
    if (cacheData) { return Promise.resolve(cacheData); }
    if (janji) { return janji; }
    if (typeof window === 'undefined') {
      try { var fs = require('fs'), path = require('path'); setData(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'demografi.json'), 'utf8'))); return Promise.resolve(cacheData); } catch (e) { return Promise.resolve(null); }
    }
    janji = fetch('data/demografi.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (d) { setData(d); } return d; }).catch(function () { janji = null; return null; });
    return janji;
  }
  function dataSegera() {
    if (cacheData) { return cacheData; }
    if (typeof window === 'undefined') { try { var fs = require('fs'), path = require('path'); setData(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'demografi.json'), 'utf8'))); } catch (e) { /* tiada */ } }
    return cacheData;
  }

  /** Pembahagian asas kerusi Parlimen gabungan: { kodParti: [kodParlimen...] }. */
  var agihCache = {};
  function agihAsas(gab) {
    var d = dataSegera(), G = CONFIG.GABUNGAN[gab]; if (!d || !G) { return null; }
    if (agihCache[gab]) { return JSON.parse(JSON.stringify(agihCache[gab])); }
    var kerusi = Object.keys(d.parlimen).map(function (k) { return d.parlimen[k]; }).filter(function (s) { return CONFIG.KECUALI_NEGERI.indexOf(String(s.negeri)) < 0; });
    var ambil = {}, out = {};
    G.ahli.forEach(function (kod) {
      if (kod === G.baki) { return; }
      var n = G.kuota[kod] || 0, cal = kerusi.filter(function (s) { return !ambil[s.kod]; }).sort(function (a, b) { return serasi(kod, b) - serasi(kod, a) || (a.kod < b.kod ? -1 : 1); });
      if (kod === 'AMANAH') { cal = cal.filter(function (s, i) { return i % 3 === 1; }); }   // AMANAH: setiap kerusi ketiga daripada senarai Melayu tertinggi (berselang dengan PKR)
      out[kod] = cal.slice(0, n).map(function (s) { ambil[s.kod] = kod; return s.kod; });
    });
    out[G.baki] = kerusi.filter(function (s) { return !ambil[s.kod]; }).map(function (s) { return s.kod; });
    agihCache[gab] = out;
    return JSON.parse(JSON.stringify(out));
  }
  function kitarPRU(p) { var P = PR(), pr = P && P.getPRU ? P.getPRU(p) : {}; return { tahun: parseInt(pr.tahunPRU, 10) || 0, bulan: parseInt(pr.bulanPRU, 10) || 1, kunci: String(pr.tahunPRU || 0) + '-' + String(pr.bulanPRU || 1), pr: pr }; }
  function rundinganSemasa(p) { var k = kitarPRU(p), r = p && p.rundingKerusi; return r && r.kunci === k.kunci ? r : null; }
  /** Pembahagian selepas rundingan (jika ada) — kerusi bertukar antara parti pemain dan rakan. */
  function agih(p) { var x = agih0(p); if (x) { mini(p, x); } return x; }
  /** v15.22: mini game rundingan: kerusi pemain diperoleh, kerusi diserah (kad Tukar kerusi). */
  function mini(p, x) {
    var RD = modul('MyPolitikRunding', 'runding.js'); if (!RD || !p || !p.rundingMini) { return; }
    function pindah(kod, ke) { Object.keys(x.agih).forEach(function (z) { x.agih[z] = x.agih[z].filter(function (k) { return k !== kod; }); }); (x.agih[ke] = x.agih[ke] || []).push(kod); }
    RD.dapatKod(p).forEach(function (m) { pindah(m.kod, p.parti); }); RD.serahan(p).forEach(function (z) { pindah(z.kod, z.ke); });
  }
  function agih0(p) {
    var gab = gabunganParti(p.parti), a = gab ? agihAsas(gab) : null; if (!a) { return null; }
    if (p.parti === 'PEJUANG') { Object.keys(a).forEach(function (z) { a[z] = a[z].filter(function (k) { return k !== 'P.005'; }); }); a.PEJUANG = ['P.005']; }   // v16.17: Jerlun
    var r = rundinganSemasa(p), d = dataSegera(); if (!r || !r.arah || !a[p.parti]) { return { gab: gab, agih: a, pindah: 0 }; }
    var sendiri = p.parti, n = Math.max(1, Math.round(a[sendiri].length * CONFIG.RUNDING.kadar)), pindah = 0;
    if (r.arah > 0) {
      var cal = []; Object.keys(a).forEach(function (kod) { if (kod !== sendiri) { a[kod].forEach(function (k) { cal.push({ k: k, dari: kod }); }); } });
      cal.sort(function (x, y) { return serasi(sendiri, d.parlimen[y.k]) - serasi(sendiri, d.parlimen[x.k]) || (x.k < y.k ? -1 : 1); }).slice(0, n).forEach(function (c) { a[c.dari] = a[c.dari].filter(function (z) { return z !== c.k; }); a[sendiri].push(c.k); pindah += 1; });
    } else {
      a[sendiri].slice().sort(function (x, y) { return serasi(sendiri, d.parlimen[x]) - serasi(sendiri, d.parlimen[y]) || (x < y ? -1 : 1); }).slice(0, n).forEach(function (k) {
        var ke = Object.keys(a).filter(function (z) { return z !== sendiri; }).sort(function (x, y) { return serasi(y, d.parlimen[k]) - serasi(x, d.parlimen[k]); })[0];
        a[sendiri] = a[sendiri].filter(function (z) { return z !== k; }); a[ke].push(k); pindah -= 1;
      });
    }
    return { gab: gab, agih: a, pindah: pindah };
  }
  /** v17.48 (maklum balas pemain): hadkan kerusi parti kepada kuota yang ditandingi. Lebihan dipindah kepada rakan gabungan (ikut kuota mereka), selebihnya kepada lawan.
      kecil = true: parti kecil (MCA, MIC, PPP, AMANAH) mula daripada bahagiannya dalam gabungan. Pulang { parti, rakan }. */
  function hadKerusi(p, parti, rakan, kecil) {
    var H = p && CONFIG.HAD[p.parti], gab = H ? gabunganParti(p.parti) : null, tk = H && bertukar(p), teras = /^(UMNO|PAS|PKR|DAP)$/.test(p && p.parti); if (!H || !gab || p.sb || (tk && !teras)) { return { parti: parti, rakan: rakan }; }
    var n = kecil && H.asas ? parti * H.asas : parti, maks = H.kuota * H.menang, h = maks * CONFIG.LEMBUT; if (n > h) { n = h + (maks - h) * (1 - Math.exp(-(n - h) / (maks - h))); } n = Math.round(n); if (H.asas && parti > 0 && p.parti !== 'PPP') { n = Math.max(1, n); }
    var lebih = Math.max(0, parti - n), muatR = CONFIG.BORNEO + CONFIG.GABUNGAN[gab].ahli.reduce(function (a, z) { var x = CONFIG.HAD[z]; return a + (z !== p.parti && x ? x.kuota * x.menang : 0); }, 0);
    if (tk && p.tg && p.tg.kini && (p.tg.kini.kod === 'SOLO' || p.tg.kini.baharu)) { return { parti: Math.min(n, parti), rakan: rakan }; }   // bersendirian: lebihan kepada lawan
    return { parti: Math.min(n, parti), rakan: rakan + Math.min(lebih, Math.max(0, Math.floor(muatR) - rakan)) };
  }
  function samaNama(a, b) { return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase(); }
  /** Ringkasan untuk kad: jumlah Parlimen / DUN parti, ikut negeri, kerusi pemain. */
  function ringkasan(p) {
    var d = dataSegera(); if (!p) { return null; }
    var gab = gabunganParti(p.parti); if (!gab || bertukar(p)) { return { gab: null }; }
    if (!d) { return { gab: gab, memuat: true }; }
    var x = agih(p), milik = x.agih[p.parti] || [], set = {}; milik.forEach(function (k) { set[k] = true; });
    var dunP = {}; Object.keys(d.dun).forEach(function (k) { var u = d.dun[k]; if (set[u.parlimen]) { (dunP[u.parlimen] = dunP[u.parlimen] || []).push(u); } });
    var ng = {}; milik.forEach(function (k) { var s = d.parlimen[k], n = d.negeri[s.negeri] ? d.negeri[s.negeri].nama : s.negeri; ng[n] = ng[n] || { nama: n, parlimen: [], dun: 0 }; ng[n].parlimen.push({ kod: k, nama: s.nama, dun: (dunP[k] || []).map(function (u) { return u.nama; }), anda: samaNama(s.nama, p.bahagian) }); ng[n].dun += (dunP[k] || []).length; });
    var negeri = Object.keys(ng).map(function (k) { var v = ng[k]; v.parlimen.sort(function (a, b) { return a.kod < b.kod ? -1 : 1; }); v.anda = v.parlimen.some(function (z) { return z.anda || z.dun.some(function (u) { return samaNama(u, p.dun); }); }); return v; }).sort(function (a, b) { return b.parlimen.length - a.parlimen.length; });
    var dalam = negeri.some(function (v) { return v.anda; }), k = kitarPRU(p), r = rundinganSemasa(p);
    var rakan = Object.keys(x.agih).filter(function (z) { return z !== p.parti; }).map(function (z) { return { kod: z, nama: NAMA_PARTI[z] || z, bil: x.agih[z].length }; });
    return { gab: gab, tahunPRU: k.tahun, parlimen: milik.length, dun: negeri.reduce(function (a, v) { return a + v.dun; }, 0), jumlahGab: Object.keys(x.agih).reduce(function (a, z) { return a + x.agih[z].length; }, 0),
      negeri: negeri, kerusiAndaDalam: dalam, rakan: rakan, rundingan: r, pindah: x.pindah, semak: semakRunding(p) };
  }

  /* ---------- Rundingan ---------- */
  function pegang(p, kod) { var J = JW(); return !!(J && J.pegang && J.pegang(p, kod)); }
  function semakRunding(p) {
    var gab = gabunganParti(p && p.parti), R = CONFIG.RUNDING; if (!gab || bertukar(p)) { return { boleh: false, sebab: 'Parti anda tidak berada dalam gabungan BN / PH / PN.' }; }
    if (p.parti === 'PEJUANG') { return { boleh: false, sebab: 'Parti kecil dalam PN: minta kerusi di Tindakan › Parti.' }; }   // v16.17
    var pemimpin = pegang(p, 'presiden') || pegang(p, 'timbalan_presiden') || /^(Presiden|Timbalan Presiden)$/i.test(String(p.jawatan || ''));
    var k = kitarPRU(p), baki = (k.tahun * 12 + k.bulan) - idx(p);
    if (!pemimpin) { return { boleh: false, sebab: 'Hanya Presiden atau Timbalan Presiden boleh berunding.', baki: baki }; }
    if (rundinganSemasa(p)) { return { boleh: false, sebab: 'Rundingan sudah dibuat bagi PRU ini.', baki: baki }; }
    if (k.pr.aktif) { return { boleh: false, sebab: 'Pilihan raya sedang berlangsung.', baki: baki }; }
    if (baki > R.bulanAwal || baki < R.bulanAkhir) { return { boleh: false, sebab: 'Rundingan dibuka ' + R.bulanAwal + ' hingga ' + R.bulanAkhir + ' bulan sebelum PRU (kini ' + baki + ' bulan).', baki: baki }; }
    if ((Number(p.ap) || 0) < R.ap) { return { boleh: false, sebab: 'AP tidak mencukupi.', baki: baki }; }
    return { boleh: true, sebab: '', baki: baki };
  }
  function runding(pilihan) {
    var Sv = S(), p = Sv.loadPlayer(), R = CONFIG.RUNDING, o = R.pilihan[pilihan]; if (!o) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var s = semakRunding(p); if (!s.boleh) { return { ok: false, ralat: s.sebab }; }
    var k = kitarPRU(p), pr = Object.assign({}, k.pr), hub = clamp((Number(pr.hubunganGabungan) || 50) + o.hubungan, 0, 100); pr.hubunganGabungan = hub;
    var rk = { kunci: k.kunci, pilihan: o.id, arah: o.arah, hubungan: o.hubungan, tahun: p.tahun, bulan: p.bulan, oleh: p.jawatan || '' };
    var h = Sv.applyEffects({ ap: -R.ap }, { kiraTindakan: true, patch: { rundingKerusi: rk, pru: pr }, log: { tindakan: 'runding_kerusi', nama: 'Rundingan kerusi ' + gabunganParti(p.parti) + ': ' + o.nama, peringkat: 'pusat' } });
    if (!h.ok) { return h; }
    var x = agih(Sv.loadPlayer());
    return { ok: true, mesej: o.ikon + ' Rundingan kerusi ' + gabunganParti(p.parti) + ': ' + o.nama + (x && x.pindah ? ' (' + (x.pindah > 0 ? '+' : '') + x.pindah + ' kerusi Parlimen)' : '') + (o.hubungan ? ' · hubungan gabungan ' + (o.hubungan > 0 ? '+' : '') + o.hubungan : '') + '.' };
  }
  /** Faktor kerusi untuk janaNasional (js/pru.js): 1 + arah x 0.08 bagi PRU semasa. */
  function bertukar(p) { var T = modul('MyPolitikTukarGabungan', 'tukar-gabungan.js'); return !!(T && p && T.kini(p)); }   // v16.47: kuota gabungan asal tidak lagi berkuat kuasa
  function faktorNasional(p) { if (bertukar(p)) { return 1; } var r = p ? rundinganSemasa(p) : null; return r && r.arah ? 1 + r.arah * CONFIG.RUNDING.kadar : 1; }

  return { CONFIG: CONFIG, muat: muat, setData: setData, dataSegera: dataSegera, serasi: serasi, gabunganParti: gabunganParti, agihAsas: agihAsas, agih: agih, ringkasan: ringkasan, hadKerusi: hadKerusi, semakRunding: semakRunding, runding: runding, faktorNasional: faktorNasional, rundinganSemasa: rundinganSemasa };
});
/* js/dhpp.js */
;/* ==========================================================================
   Nusa Politik — js/dhpp.js   (v14.91, maklum balas baris 75 "DHPP diperluas", 2 mockup dipersetujui)
   Dewan Himpunan Pendukung PAS (DHPP): sayap Ahli Bersekutu bukan Islam (pindaan Perlembagaan PAS Fasal 10, 60; berkuat kuasa
   Ogos 2025). Keahlian & jawatan pemain kekal dalam p.pas.dewan.pendukung (js/pas.js v13.32); modul ini menambah:
     1. Keahlian DHPP nasional (p.dhpp.ahli, mula ~63,000) + 3 program; bonus undi calon PAS di kerusi bukan Bumiputera >= 30%
        (+0.5% setiap 10,000 ahli melebihi 60,000, maks +3%).
     2. Pemilihan DHPP (tab Pemilihan): Ketua Kawasan (bulan 5) -> Ketua Negeri (7) -> Timbalan Ketua Pusat (9, baharu) -> Ketua Pusat (9),
        tahun pemilihan PAS sahaja; 2 calon NPC; kempen (lawatan +5 x3, manifesto +8); keputusan ikut bahagian sokongan.
     3. Struktur DHPP (NPC fiksyen Cina / India / lain-lain) + pemilihan NPC Ketua Pusat (Ahli PAS perwakilan boleh menyokong).
     4. Muktamar (bulan 9): Ketua DHPP Negeri ke atas berucap (3 tema); kuota calon PRU DHPP (asas 3 Parlimen / 12 DUN, maks 6 / 24).
     5. Peristiwa istilah "kafir / pendatang" (Ahli DHPP).
   State p.dhpp = { ahli, guna:{}, calon:{ ke, tahun, skor, npc:[...], lawatan, manifesto }, keputusan, ucapan, peristiwa, kuotaPL, kuotaDUN,
                    npcKunci, sokongPusat, pusatNPC }
   ANDAIAN: semua angka (ahli, bonus, kuota, kesan, bilangan pengundi) ialah anggaran permainan. Watak NPC fiksyen.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikDHPP = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PAS() { return modul('MyPolitikPAS', 'pas.js'); }
  function DT() { return modul('MyPolitikData', 'data.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function benih(p, k) { var s = S(); return s && s.rngBerbenih ? s.rngBerbenih(String(p.id) + '|dhpp|' + k) : Math.random; }

  var CONFIG = {
    AHLI: { mula: [60000, 66000], asas: 60000, setiap: 10000, bonus: 0.5, maks: 3, sasaran: 150000, hanyut: 0.01, bukanBumi: 30 },
    TANGGA: ['kawasan', 'negeri', 'timbalan', 'pusat'],
    BULAN: { kawasan: 5, negeri: 7, timbalan: 9, pusat: 9 },
    IP: { kawasan: 120, negeri: 300, timbalan: 500, pusat: 700 },
    PENGUNDI: { kawasan: 'Ahli DHPP Kawasan', negeri: 'Perwakilan DHPP Kawasan ({n})', timbalan: 'Perwakilan DHPP ke Muktamar (20)', pusat: 'Perwakilan DHPP ke Muktamar (20)' },
    KEMPEN: { lawatan: { ap: 1, myr: 500, skor: 5, maks: 3 }, manifesto: { ap: 2, ip: 15, skor: 8 } },
    PROGRAM: {
      rumah: { ikon: '🏮', nama: 'Rumah Terbuka Perayaan', siapa: 'Ahli DHPP', ap: 1, myr: 1000, ahli: 800, akar: 1, bulan: [1, 2, 10, 11, 12], jeda: 1, aras: 0 },
      dialog: { ikon: '🗣️', nama: 'Dialog Antara Agama', siapa: 'Ketua DHPP Kawasan ke atas', ap: 2, myr: 3000, ahli: 2000, reputasi: 1, pop: 0.5, jeda: 1, aras: 1 },
      jelajah: { ikon: '📣', nama: 'Jelajah DHPP Negeri', siapa: 'Ketua DHPP Negeri ke atas', ap: 3, ip: 20, ahli: 5000, restu: 1, jeda: 3, aras: 2 }
    },
    UCAPAN: {
      jambatan: { ikon: '🌉', nama: 'Jambatan perpaduan', huraian: 'Tegur istilah "kafir / pendatang"', ahli: 3000, restu: -2 },
      sokong: { ikon: '🤲', nama: 'Sokong dasar Presiden', huraian: 'Restu Majlis Syura +3', restu: 3 },
      kerusi: { ikon: '🗳️', nama: 'Tuntut kerusi DHPP', huraian: 'Kuota calon DHPP +1 Parlimen / +2 DUN', restu: -1, pl: 1, dun: 2 }
    },
    KUOTA: { pl: 3, dun: 12, maksPL: 6, maksDUN: 24 },
    PERISTIWA: { peluang: 1 / 24, pilihan: {
      tegur: { nama: 'Tegur secara terbuka', ahli: 2000, restu: -3 },
      syura: { nama: 'Bawa ke Majlis Syura', restu: 1, maaf: 0.5, ahliMaaf: 1000 },
      diam: { nama: 'Diam', ahli: -3000 } } },
    NEGERI: ['Perlis', 'Kedah', 'Kelantan', 'Terengganu', 'Pulau Pinang', 'Perak', 'Pahang', 'Selangor', 'Negeri Sembilan', 'Melaka', 'Johor', 'Sabah', 'W.P. Kuala Lumpur'],
    SOKONG_NPC: 3, PANGKAT_PERWAKILAN: 5
  };
  var NAMA_JAWATAN = { kawasan: 'Ketua DHPP Kawasan', negeri: 'Ketua DHPP Negeri', timbalan: 'Timbalan Ketua DHPP Pusat', pusat: 'Ketua DHPP Pusat' };
  function namaJawatan(pr) { return NAMA_JAWATAN[pr] || 'Ahli DHPP'; }

  function adalahPAS(p) { return !!(p && p.parti === 'PAS'); }
  function bersekutu(p) { var P = PAS(); return !!(P && P.bersekutu && P.bersekutu(p)); }
  function dewan(p) { var P = PAS(); return P && P.dewanPemain ? P.dewanPemain(p, 'pendukung') : { ahli: false, jawatan: null }; }
  function aras(p) { var d = dewan(p); return d.ahli ? (d.jawatan ? CONFIG.TANGGA.indexOf(d.jawatan) + 1 : 0) : -1; }
  function tahunPemilihan(p, t) { var P = PAS(); return !!(P && P.adalahTahunPemilihan && P.adalahTahunPemilihan(p, t)); }
  function tahunSeterusnya(p) { var P = PAS(); return P && P.tahunSeterusnya ? P.tahunSeterusnya(p, p.tahun) : p.tahun; }
  function getD(p) {
    var x = p && p.dhpp && typeof p.dhpp === 'object' ? salin(p.dhpp) : {};
    if (typeof x.ahli !== 'number') { var r = benih(p || {}, 'ahli'); x.ahli = Math.round((CONFIG.AHLI.mula[0] + r() * (CONFIG.AHLI.mula[1] - CONFIG.AHLI.mula[0])) / 100) * 100; }
    x.guna = x.guna || {}; x.kuotaPL = x.kuotaPL || CONFIG.KUOTA.pl; x.kuotaDUN = x.kuotaDUN || CONFIG.KUOTA.dun;
    return x;
  }
  function simpan(x, kesan, log, patchLain) { return S().applyEffects(kesan || {}, { kiraTindakan: !!log, patch: Object.assign({ dhpp: x }, patchLain || {}), log: log }); }
  function larasRestu(p, n) { var P = PAS(); if (!n || !P) { return null; } var m = salin(p.pas || {}); m.restu = Math.round(clamp((typeof m.restu === 'number' ? m.restu : 50) + n, 0, 100) * 10) / 10; return m; }

  /* ---------- 1. Keahlian & bonus undi ---------- */
  function bonusUndi(p) {
    if (!adalahPAS(p)) { return 0; }
    var x = getD(p), A = CONFIG.AHLI, b = clamp((x.ahli - A.asas) / A.setiap * A.bonus, 0, A.maks);
    var P = PAS(), k = P && P.kawasan ? P.kawasan(p) : null, bumi = k && k.parlimen ? Number(k.parlimen.m) : null;
    return bumi !== null && !isNaN(bumi) && 100 - bumi >= A.bukanBumi ? Math.round(b * 10) / 10 : 0;
  }
  function bonusAsas(p) { var x = getD(p), A = CONFIG.AHLI; return Math.round(clamp((x.ahli - A.asas) / A.setiap * A.bonus, 0, A.maks) * 10) / 10; }
  function semakProgram(p, id) {
    var t = CONFIG.PROGRAM[id], x = getD(p); if (!t) { return 'Program tidak sah.'; }
    if (!bersekutu(p)) { return 'Untuk Ahli Bersekutu (DHPP) sahaja.'; }
    if (aras(p) < 0) { return 'Sertai DHPP dahulu (kad PAS).'; }
    if (aras(p) < t.aras) { return 'Perlu ' + t.siapa + '.'; }
    if (t.bulan && t.bulan.indexOf(Number(p.bulan)) < 0) { return 'Hanya pada bulan perayaan (1, 2, 10, 11, 12).'; }
    if (x.guna[id] && idx(p) - x.guna[id] < t.jeda) { return t.jeda > 1 ? 'Sekali setiap ' + t.jeda + ' bulan.' : 'Sudah dibuat bulan ini.'; }
    if ((Number(p.ap) || 0) < t.ap) { return 'AP tidak mencukupi.'; }
    if (t.myr && (Number(p.myr) || 0) < t.myr) { return 'Dana tidak mencukupi.'; }
    if (t.ip && (Number(p.ip) || 0) < t.ip) { return 'IP tidak mencukupi.'; }
    return '';
  }
  function program(id) {
    var p = S().loadPlayer(), e = semakProgram(p, id); if (e) { return { ok: false, ralat: e }; }
    var t = CONFIG.PROGRAM[id], x = getD(p), kes = { ap: -t.ap }, patch = {};
    if (t.myr) { kes.myr = -t.myr; } if (t.ip) { kes.ip = -t.ip; } if (t.reputasi) { kes.reputasi = t.reputasi; } if (t.akar) { kes.kesetiaan = { akarUmbi: t.akar }; }
    x.ahli += t.ahli; x.guna[id] = idx(p);
    if (t.restu) { patch.pas = larasRestu(p, t.restu); }
    if (t.pop) { var PPm = modul('MyPolitikPopulariti', 'populariti.js'); if (PPm && PPm.getPP) { var p2 = PPm.getPP(p); p2.nilai = Math.round(clamp(p2.nilai + t.pop, 30, 70) * 10) / 10; p2.tindakanBulan = Math.round(((Number(p2.tindakanBulan) || 0) + t.pop) * 10) / 10; patch.popParti = p2; } }
    var r = simpan(x, kes, { tindakan: 'dhpp_' + id, nama: 'Program DHPP: ' + t.nama, peringkat: 'ahli' }, patch);
    return r.ok ? { ok: true, mesej: t.ikon + ' ' + t.nama + ': ahli DHPP +' + t.ahli.toLocaleString('en') + '.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- 2. Pemilihan DHPP ---------- */
  function npcNama(r) { var D = DT(), et = r() < 0.55 ? 'cina' : r() < 0.85 ? 'india' : 'kdm'; try { return D.janaNama(r, r() < 0.3 ? 'P' : 'L', null, { etnik: et }); } catch (e) { return 'Tan Ah Kow'; } }
  function pilihanBertanding(p) {
    var a = aras(p); if (a < 0) { return []; }
    var d = dewan(p), cur = d.jawatan;
    if (!cur) { return ['kawasan']; } if (cur === 'kawasan') { return ['negeri']; } if (cur === 'negeri') { return ['timbalan', 'pusat']; } if (cur === 'timbalan') { return ['pusat']; } return [];
  }
  function skorPemain(p, ke) { var P = PAS(), ipM = CONFIG.IP[ke], rs = P && P.restu ? P.restu(p) : 50; return Math.round(clamp(30 + ((Number(p.ip) || 0) - ipM) / ipM * 25 + (rs - 50) * 0.3 + (Number(p.reputasi) || 50) * 0.1, 10, 70)); }
  function semakDaftar(p, ke) {
    if (!bersekutu(p)) { return 'Untuk Ahli Bersekutu (DHPP) sahaja.'; }
    if (aras(p) < 0) { return 'Sertai DHPP dahulu (kad PAS).'; }
    if (pilihanBertanding(p).indexOf(ke) < 0) { return 'Jawatan ini bukan langkah seterusnya anda.'; }
    var x = getD(p); if (x.calon && !x.calon.selesai) { return 'Anda sudah calon ' + namaJawatan(x.calon.ke) + '.'; }
    if (!tahunPemilihan(p, p.tahun)) { return 'Pemilihan DHPP pada tahun pemilihan PAS (seterusnya ' + tahunSeterusnya(p) + ').'; }
    if (Number(p.bulan) >= CONFIG.BULAN[ke]) { return 'Pendaftaran ' + namaJawatan(ke) + ' ditutup (keputusan bulan ' + CONFIG.BULAN[ke] + ').'; }
    if ((Number(p.ip) || 0) < CONFIG.IP[ke]) { return 'Perlukan ' + CONFIG.IP[ke] + ' IP (anda ' + Math.round(Number(p.ip) || 0) + ').'; }
    return '';
  }
  function daftar(ke) {
    var p = S().loadPlayer(), e = semakDaftar(p, ke); if (e) { return { ok: false, ralat: e }; }
    var x = getD(p), r = benih(p, 'calon|' + p.tahun + '|' + ke);
    x.calon = { ke: ke, tahun: p.tahun, skor: skorPemain(p, ke), lawatan: 0, manifesto: false, selesai: false, npc: [0, 1].map(function () { return { nama: npcNama(r), skor: 15 + Math.floor(r() * 22) }; }) };
    var r2 = simpan(x, {}, { tindakan: 'dhpp_calon', nama: 'Calon ' + namaJawatan(ke), peringkat: 'ahli' });
    return r2.ok ? { ok: true, mesej: 'Anda mendaftar sebagai calon ' + namaJawatan(ke) + '. Keputusan awal bulan ' + CONFIG.BULAN[ke] + '.' } : { ok: false, ralat: r2.ralat };
  }
  function kongsi(c) { var j = c.skor + c.npc.reduce(function (a, n) { return a + n.skor; }, 0); return { anda: Math.round(c.skor / j * 100), npc: c.npc.map(function (n) { return Math.round(n.skor / j * 100); }) }; }
  function semakKempen(p, id) {
    var x = getD(p), c = x.calon, K = CONFIG.KEMPEN[id]; if (!K) { return 'Kempen tidak sah.'; }
    if (!c || c.selesai) { return 'Tiada pencalonan aktif.'; }
    if (id === 'lawatan' && c.lawatan >= K.maks) { return 'Maksimum ' + K.maks + ' kali.'; }
    if (id === 'manifesto' && c.manifesto) { return 'Manifesto sudah dilancarkan.'; }
    if ((Number(p.ap) || 0) < K.ap) { return 'AP tidak mencukupi.'; }
    if (K.myr && (Number(p.myr) || 0) < K.myr) { return 'Dana tidak mencukupi.'; }
    if (K.ip && (Number(p.ip) || 0) < K.ip) { return 'IP tidak mencukupi.'; }
    return '';
  }
  function kempen(id) {
    var p = S().loadPlayer(), e = semakKempen(p, id); if (e) { return { ok: false, ralat: e }; }
    var x = getD(p), K = CONFIG.KEMPEN[id], kes = { ap: -K.ap }; if (K.myr) { kes.myr = -K.myr; } if (K.ip) { kes.ip = -K.ip; }
    x.calon.skor += K.skor; if (id === 'lawatan') { x.calon.lawatan += 1; } else { x.calon.manifesto = true; }
    var r = simpan(x, kes, { tindakan: 'dhpp_kempen', nama: (id === 'lawatan' ? 'Lawatan perwakilan DHPP' : 'Manifesto DHPP'), peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: (id === 'lawatan' ? '🤝 Lawatan perwakilan DHPP' : '📜 Manifesto DHPP') + ': sokongan anda ' + kongsi(x.calon).anda + '%.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- 3. Struktur NPC ---------- */
  function kitar(p) { var t = Number(p.tahun) || 2026; for (var y = t; y > t - 4; y--) { if (tahunPemilihan(p, y)) { return Number(p.bulan) >= CONFIG.BULAN.pusat || y < t ? y : y - 2; } } return t; }
  function strukturNPC(p) {
    var x = getD(p), k = kitar(p), r = benih(p, 'struktur|' + k), out = { kitar: k, pusat: {}, negeri: {} };
    ['ketua', 'timbalan', 'setiausaha', 'penerangan'].forEach(function (s) { out.pusat[s] = npcNama(r); });
    CONFIG.NEGERI.forEach(function (n) { out.negeri[n] = npcNama(r); });
    if (x.pusatNPC && x.pusatNPC.kitar === k) { out.pusat.ketua = x.pusatNPC.nama; }
    return out;
  }
  function struktur(p) {
    var s = strukturNPC(p), d = dewan(p), b = bersekutu(p), nm = p.nama || 'Anda';
    var rows = [{ jawatan: 'Ketua DHPP Pusat', nama: b && d.jawatan === 'pusat' ? nm : s.pusat.ketua, pemain: b && d.jawatan === 'pusat' },
      { jawatan: 'Timbalan Ketua', nama: b && d.jawatan === 'timbalan' ? nm : s.pusat.timbalan, pemain: b && d.jawatan === 'timbalan' },
      { jawatan: 'Setiausaha', nama: s.pusat.setiausaha }, { jawatan: 'Ketua Penerangan', nama: s.pusat.penerangan }];
    var negeri = CONFIG.NEGERI.map(function (n) { var saya = b && d.jawatan === 'negeri' && String(p.negeri || '').toLowerCase() === n.toLowerCase(); return { jawatan: 'Ketua DHPP Negeri', negeri: n, nama: saya ? nm : s.negeri[n], pemain: saya }; });
    var kaw = b && d.jawatan === 'kawasan' ? { jawatan: 'Ketua DHPP Kawasan', negeri: p.bahagian || '', nama: nm, pemain: true } : null;
    return { pusat: rows, negeri: negeri, kawasan: kaw, kitar: s.kitar };
  }
  function htmlStruktur(p) {
    if (!adalahPAS(p)) { return ''; }
    var st = struktur(p), esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var baris = function (x) { return '<div class="org-baris' + (x.pemain ? ' is-anda' : '') + '"><span><span>' + esc(x.jawatan) + '</span>' + (x.negeri ? ' <span data-i18n-skip>' + esc(x.negeri) + '</span>' : '') + '</span><span data-i18n-skip>' + esc(x.nama) + '</span>' + (x.pemain ? '<span> (anda)</span>' : '') + '</div>'; };
    return '<div data-jenama-skip><h3 class="org-h">🤝 Dewan Himpunan Pendukung PAS (DHPP)</h3>' + st.pusat.map(baris).join('') + (st.kawasan ? baris(st.kawasan) : '') +
      '<details class="org-ajk"><summary>Ketua DHPP Negeri (' + st.negeri.length + ')</summary>' + st.negeri.map(baris).join('') + '</details></div>';
  }
  /** Pemilihan NPC Ketua DHPP Pusat (setiap tahun pemilihan PAS, bulan 9) jika pemain tidak menang jawatan itu. */
  function calonPusatNPC(p) { var r = benih(p, 'pusatNPC|' + p.tahun); return [0, 1, 2].map(function () { return { nama: npcNama(r), skor: 20 + Math.floor(r() * 20) }; }); }
  function bolehSokongPusat(p) {
    if (!adalahPAS(p) || bersekutu(p)) { return 'Untuk Ahli PAS perwakilan Muktamar.'; }
    var J = modul('MyPolitikJawatan', 'jawatan.js'), pk = J && J.pangkatTertinggi ? J.pangkatTertinggi(p) : 0; if (pk < CONFIG.PANGKAT_PERWAKILAN) { return 'Perlu jawatan Kawasan ke atas (perwakilan Muktamar).'; }
    if (!tahunPemilihan(p, p.tahun) || Number(p.bulan) >= CONFIG.BULAN.pusat) { return 'Sokongan dibuka dalam tahun pemilihan PAS sebelum bulan ' + CONFIG.BULAN.pusat + '.'; }
    var x = getD(p); if (x.sokongPusat && x.sokongPusat.tahun === p.tahun) { return 'Anda sudah menyokong ' + x.sokongPusat.nama + '.'; }
    return '';
  }
  function sokongPusat(i) {
    var p = S().loadPlayer(), e = bolehSokongPusat(p); if (e) { return { ok: false, ralat: e }; }
    var c = calonPusatNPC(p)[i]; if (!c) { return { ok: false, ralat: 'Calon tidak sah.' }; }
    var x = getD(p); x.sokongPusat = { tahun: p.tahun, i: i, nama: c.nama };
    var r = simpan(x, {}, { tindakan: 'dhpp_sokong', nama: 'Sokong calon Ketua DHPP Pusat', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: '🤝 Anda menyokong ' + c.nama + ' (+' + CONFIG.SOKONG_NPC + '%).' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- 4 & 5. Muktamar, kuota, peristiwa ---------- */
  function jawabUcapan(id) {
    var p = S().loadPlayer(), x = getD(p), u = CONFIG.UCAPAN[id];
    if (!x.ucapan || x.ucapan.selesai) { return { ok: false, ralat: 'Tiada ucapan Muktamar menunggu.' }; }
    if (!u) { return { ok: false, ralat: 'Tema tidak sah.' }; }
    x.ucapan.selesai = true; x.ucapan.tema = id; if (u.ahli) { x.ahli += u.ahli; }
    if (u.pl) { x.kuotaPL = Math.min(CONFIG.KUOTA.maksPL, x.kuotaPL + u.pl); x.kuotaDUN = Math.min(CONFIG.KUOTA.maksDUN, x.kuotaDUN + u.dun); }
    var patch = {}; if (u.restu) { patch.pas = larasRestu(p, u.restu); }
    var r = simpan(x, { ip: 10 }, { tindakan: 'dhpp_ucapan', nama: 'Ucapan DHPP di Muktamar: ' + u.nama, peringkat: 'pusat' }, patch);
    return r.ok ? { ok: true, mesej: '🕌 Ucapan Muktamar: ' + u.nama + '.' + (u.ahli ? ' Ahli DHPP +' + u.ahli.toLocaleString('en') + '.' : '') + (u.pl ? ' Kuota calon DHPP ' + x.kuotaPL + ' Parlimen / ' + x.kuotaDUN + ' DUN.' : '') + (u.restu ? ' Restu ' + (u.restu > 0 ? '+' : '') + u.restu + '.' : '') } : { ok: false, ralat: r.ralat };
  }
  function jawabPeristiwa(id) {
    var p = S().loadPlayer(), x = getD(p), o = CONFIG.PERISTIWA.pilihan[id], r0 = benih(p, 'peristiwa|' + idx(p));
    if (!x.peristiwa || x.peristiwa.selesai) { return { ok: false, ralat: 'Tiada peristiwa menunggu.' }; }
    if (!o) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    x.peristiwa.selesai = true; x.peristiwa.pilihan = id; var ms = o.nama + '.', maaf = false;
    if (o.ahli) { x.ahli = Math.max(0, x.ahli + o.ahli); ms += ' Ahli DHPP ' + (o.ahli > 0 ? '+' : '−') + Math.abs(o.ahli).toLocaleString('en') + '.'; }
    if (o.maaf && r0() < o.maaf) { maaf = true; x.ahli += o.ahliMaaf; ms += ' Pemimpin itu memohon maaf: ahli DHPP +' + o.ahliMaaf.toLocaleString('en') + '.'; }
    var patch = {}; if (o.restu) { patch.pas = larasRestu(p, o.restu); ms += ' Restu ' + (o.restu > 0 ? '+' : '') + o.restu + '.'; }
    var r = simpan(x, {}, { tindakan: 'dhpp_peristiwa', nama: 'Isu istilah: ' + o.nama, peringkat: 'ahli' }, patch);
    return r.ok ? { ok: true, mesej: ms, maaf: maaf } : { ok: false, ralat: r.ralat };
  }
  /** Pelarasan peluang dicalonkan PRU (js/pas.js adjCalon) bagi Ahli Bersekutu: jawatan DHPP & kuota. */
  function adjCalon(p) { if (!bersekutu(p)) { return 0; } var x = getD(p), a = Math.max(0, aras(p)); return a * 0.03 + (x.kuotaPL - CONFIG.KUOTA.pl) * 0.02; }
  function sekatanCalon(p) { return bersekutu(p) && aras(p) < 1 ? 'Ahli Bersekutu perlu sekurang-kurangnya ' + namaJawatan('kawasan') + ' untuk dicalonkan (kuota calon DHPP).' : null; }

  /* ---------- Bulanan ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !adalahPAS(p)) { return { peristiwa: ev }; }
    var x = getD(p), rng = (o && o.rng) || benih(p, 'bulan|' + idx(p)), kes = {}, patch = {}, P = PAS();
    var lebih = x.ahli - CONFIG.AHLI.asas; if (lebih > 0) { x.ahli = Math.round(x.ahli - lebih * CONFIG.AHLI.hanyut); }
    // pemilihan pemain
    var c = x.calon;
    if (c && !c.selesai && (Number(p.tahun) > c.tahun || Number(p.bulan) >= CONFIG.BULAN[c.ke])) {
      var ks = kongsi(c), menang = rng() * 100 < ks.anda; c.selesai = true; c.menang = menang;
      x.keputusan = { ke: c.ke, tahun: c.tahun, menang: menang, anda: ks.anda, npc: c.npc.map(function (n, i) { return { nama: n.nama, kongsi: ks.npc[i] }; }) };
      if (menang && P) {
        var m = salin(p.pas || {}); m.dewan = m.dewan || {}; m.dewan.pendukung = Object.assign({}, m.dewan.pendukung || { ahli: true }, { jawatan: c.ke, calon: null }); patch.pas = m;
        ev.push({ jenis: 'pas', mesej: '🤝 Anda menang ' + namaJawatan(c.ke) + ' (' + ks.anda + '%).' });
      } else { ev.push({ jenis: 'pas', mesej: '🤝 Anda kalah dalam pemilihan ' + namaJawatan(c.ke) + ' (' + ks.anda + '%).' }); }
    }
    // pemilihan NPC Ketua DHPP Pusat
    var d0 = (patch.pas && patch.pas.dewan && patch.pas.dewan.pendukung) || dewan(p);
    if (tahunPemilihan(p, p.tahun) && Number(p.bulan) === CONFIG.BULAN.pusat && !(x.pusatNPC && x.pusatNPC.tahun === p.tahun)) {
      var cal = calonPusatNPC(p); if (x.sokongPusat && x.sokongPusat.tahun === p.tahun && cal[x.sokongPusat.i]) { cal[x.sokongPusat.i].skor += CONFIG.SOKONG_NPC; }
      var jum = cal.reduce(function (a, n) { return a + n.skor; }, 0), t = rng() * jum, pilih = cal[cal.length - 1];
      for (var i = 0; i < cal.length; i++) { t -= cal[i].skor; if (t <= 0) { pilih = cal[i]; break; } }
      x.pusatNPC = { tahun: p.tahun, kitar: p.tahun, nama: pilih.nama };
      if (!(bersekutu(p) && d0 && d0.jawatan === 'pusat')) { ev.push({ jenis: 'pas', mesej: '🤝 ' + pilih.nama + ' dipilih Ketua DHPP Pusat di Muktamar.' }); }
    }
    // ucapan Muktamar (setiap tahun, bulan 9)
    var arasK = d0 && d0.ahli ? (d0.jawatan ? CONFIG.TANGGA.indexOf(d0.jawatan) + 1 : 0) : -1;
    if (x.ucapan && !x.ucapan.selesai && x.ucapan.idx < idx(p)) { x.ucapan.selesai = true; x.ucapan.tema = null; }
    if (bersekutu(p) && arasK >= 2 && Number(p.bulan) === CONFIG.BULAN.pusat && !(x.ucapan && x.ucapan.tahun === p.tahun)) {
      x.ucapan = { tahun: p.tahun, idx: idx(p), selesai: false };
      ev.push({ jenis: 'pas', mesej: '🕌 Muktamar: anda dijemput berucap sebagai perwakilan DHPP. Pilih tema dalam kad DHPP (tab Profil › Parti).' });
    }
    // peristiwa istilah
    if (x.peristiwa && !x.peristiwa.selesai && x.peristiwa.idx < idx(p)) { x.peristiwa.selesai = true; x.peristiwa.pilihan = 'diam'; x.ahli = Math.max(0, x.ahli + CONFIG.PERISTIWA.pilihan.diam.ahli); }
    if (bersekutu(p) && arasK >= 0 && !(x.peristiwa && !x.peristiwa.selesai) && rng() < CONFIG.PERISTIWA.peluang) {
      x.peristiwa = { idx: idx(p), selesai: false };
      ev.push({ jenis: 'pas', mesej: '⚠️ Seorang pemimpin PAS (NPC) menggunakan istilah "kafir" dalam ceramah. Ahli DHPP resah — pilih tindakan dalam kad DHPP.' });
    }
    simpan(x, kes, null, patch);
    return { peristiwa: ev };
  }

  function ringkasan(p) {
    if (!adalahPAS(p)) { return null; }
    var x = getD(p), d = dewan(p), b = bersekutu(p), c = x.calon && !x.calon.selesai ? x.calon : null;
    return { bersekutu: b, ahliDewan: !!d.ahli, jawatan: d.jawatan, namaJawatan: d.jawatan ? namaJawatan(d.jawatan) : (d.ahli ? 'Ahli DHPP' : null), ahli: x.ahli, sasaran: CONFIG.AHLI.sasaran,
      bonus: bonusAsas(p), bonusKerusi: bonusUndi(p), kuotaPL: x.kuotaPL, kuotaDUN: x.kuotaDUN,
      program: Object.keys(CONFIG.PROGRAM).map(function (id) { var t = CONFIG.PROGRAM[id], e = semakProgram(p, id); return Object.assign({ id: id, boleh: !e, sebab: e }, t); }),
      tahunPemilihan: tahunPemilihan(p, p.tahun), tahunSeterusnya: tahunSeterusnya(p), bulan: CONFIG.BULAN,
      pilihan: pilihanBertanding(p).map(function (ke) { var e = semakDaftar(p, ke); return { ke: ke, nama: namaJawatan(ke), bulan: CONFIG.BULAN[ke], ip: CONFIG.IP[ke], boleh: !e, sebab: e }; }),
      calon: c ? { ke: c.ke, nama: namaJawatan(c.ke), bulan: CONFIG.BULAN[c.ke], pengundi: CONFIG.PENGUNDI[c.ke].replace('{n}', String(18 + (String(p.negeri || '').length % 10))), kongsi: kongsi(c), npc: c.npc, lawatan: c.lawatan, manifesto: c.manifesto,
        kempen: Object.keys(CONFIG.KEMPEN).map(function (id) { var e = semakKempen(p, id); return Object.assign({ id: id, boleh: !e, sebab: e }, CONFIG.KEMPEN[id]); }) } : null,
      keputusan: x.keputusan || null, ucapan: x.ucapan && !x.ucapan.selesai ? x.ucapan : null, peristiwa: x.peristiwa && !x.peristiwa.selesai ? x.peristiwa : null,
      struktur: struktur(p), calonPusat: !b ? calonPusatNPC(p) : null, sokongSebab: !b ? bolehSokongPusat(p) : '', sokongPusat: x.sokongPusat && x.sokongPusat.tahun === p.tahun ? x.sokongPusat : null };
  }

  return { CONFIG: CONFIG, getD: getD, namaJawatan: namaJawatan, bonusUndi: bonusUndi, bonusAsas: bonusAsas, semakProgram: semakProgram, program: program, pilihanBertanding: pilihanBertanding,
    semakDaftar: semakDaftar, daftar: daftar, semakKempen: semakKempen, kempen: kempen, struktur: struktur, htmlStruktur: htmlStruktur, calonPusatNPC: calonPusatNPC, bolehSokongPusat: bolehSokongPusat,
    sokongPusat: sokongPusat, jawabUcapan: jawabUcapan, jawabPeristiwa: jawabPeristiwa, adjCalon: adjCalon, sekatanCalon: sekatanCalon, prosesBulan: prosesBulan, ringkasan: ringkasan };
});
/* js/rizab.js */
;/* ==========================================================================
   Nusa Politik — js/rizab.js   (v14.92, maklum balas baris 66, mockup dipersetujui)
   🏦 Dana Rizab Kerajaan: pemegang jawatan kerajaan boleh menyeleweng dana rizab negeri / MOF (sekali setiap 6 bulan):
     💼 Pindah terus (tunai penuh, Risiko SPRM +30) · 🏗️ Kontrak kroni (60%, 2 AP, Risiko +15, Tadbir Urus −3)
     🎗️ "Yayasan" untuk kempen (dana kempen PRU, bukan tunai; Risiko +20, Akar Umbi +3) · 🔙 Pulangkan (bukti + 10%, Risiko −20).
   Setiap pengambilan menjadi bukti (jenis 'rizab') dalam kes SPRM sedia ada (js/sprm.js): surat → audit → siasatan → dakwaan.
   Sabit: Pecah Amanah Jenayah oleh penjawat awam (Seksyen 409 Kanun Keseksaan): penjara 2–20 tahun, denda, wang rizab dilucut hak.
   Pendedahan: Laporan Ketua Audit Negara (Oktober) 10% + 5% setiap RM 1 juta; pemberi maklumat 3% sebulan (sekali setahun).
   State p.rizab = { akhir (idx), jumlah, yayasan, dedahAudit (tahun), dedahMaklumat (idx) }
   ANDAIAN: had, risiko dan peluang ialah anggaran permainan. Sebatan tidak dimodelkan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikRizab = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function SP() { return modul('MyPolitikSPRM', 'sprm.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }

  var CONFIG = {
    HAD: { EXCO_NEGERI: 300000, TIMBALAN_MENTERI: 500000, MENTERI_BESAR: 2000000, MENTERI_PENUH: 3000000, TIMBALAN_PM: 5000000, PERDANA_MENTERI: 20000000 },
    NEGERI: { EXCO_NEGERI: true, MENTERI_BESAR: true },
    JEDA: 6,
    CARA: {
      terus: { ikon: '💼', nama: 'Pindah terus ke akaun peribadi', ap: 1, kadar: 1, risiko: 30, tadbir: -2 },
      kroni: { ikon: '🏗️', nama: 'Kontrak kroni ("projek naik taraf longkang")', ap: 2, kadar: 0.6, risiko: 15, tadbir: -3 },
      yayasan: { ikon: '🎗️', nama: 'Salur ke "yayasan" untuk kempen', ap: 1, kadar: 1, risiko: 20, tadbir: -2, akar: 3 }
    },
    PULANG: { tambah: 0.1, risiko: -20 },
    AUDIT: { bulan: 10, asas: 0.10, perJuta: 0.05, maks: 0.8, risiko: 20, reputasi: -5 },
    MAKLUMAT: { peluang: 0.03, risiko: 15, jeda: 12 },
    YAYASAN: { per: 100000, maks: 5 },
    S409: { min: 2, maks: 20, perJuta: 1000000 }
  };

  function getR(p) {
    var x = p && p.rizab && typeof p.rizab === 'object' ? salin(p.rizab) : {};
    x.akhir = Number(x.akhir) || 0; x.jumlah = Number(x.jumlah) || 0; x.yayasan = Number(x.yayasan) || 0;
    return x;
  }
  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : (p.kabinet || {}); }
  function had(p) { var k = kab(p); return k.hasGovernmentRole ? (CONFIG.HAD[k.roleLevel] || 0) : 0; }
  function sumber(p) { var k = kab(p); return CONFIG.NEGERI[k.roleLevel] ? 'Rizab Negeri' : 'Rizab MOF'; }
  function buktiRizab(p) { var Sp = SP(), x = Sp ? Sp.getSPRM(p) : { bukti: [] }; return x.bukti.filter(function (b) { return b.jenis === 'rizab'; }).reduce(function (t, b) { return t + (Number(b.nilai) || 0); }, 0); }

  function semak(p, id) {
    var c = CONFIG.CARA[id], Sp = SP(); if (!c) { return 'Pilihan tidak sah.'; }
    if (!had(p)) { return 'Untuk pemegang jawatan kerajaan sahaja.'; }
    if (Sp && Sp.dipenjara && Sp.dipenjara(p)) { return 'Anda dipenjara.'; }
    var k0 = Sp ? Sp.getSPRM(p).kes : null; if (k0 && /^(dakwa|bicara)$/.test(k0.tahap)) { return 'Anda sedang didakwa di mahkamah.'; }
    var x = getR(p); if (x.akhir && idx(p) - x.akhir < CONFIG.JEDA) { return 'Sekali setiap ' + CONFIG.JEDA + ' bulan.'; }
    if ((Number(p.ap) || 0) < c.ap) { return 'AP tidak mencukupi.'; }
    return '';
  }
  function tadbir(p, patch, n) { var k = p.kabinet && typeof p.kabinet === 'object' ? salin(p.kabinet) : null; if (k && typeof k.governanceRating === 'number') { k.governanceRating = clamp(k.governanceRating + n, 0, 100); patch.kabinet = k; } }
  function ambil(id) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return { ok: false, ralat: e }; }
    var c = CONFIG.CARA[id], h = had(p), nilai = Math.round(h * c.kadar), x = getR(p), Sp = SP(), s = salin(Sp.getSPRM(p)), kes = { ap: -c.ap }, patch = {};
    s.risiko = clamp(Math.round(s.risiko + c.risiko), 0, 100); s.sumber = s.sumber || {}; s.sumber.rizab = (Number(s.sumber.rizab) || 0) + c.risiko;
    s.bukti = (s.bukti || []).concat([{ nilai: h, tahun: p.tahun, bulan: p.bulan, sumber: 'Dana rizab: ' + c.nama, jenis: 'rizab' }]);
    s.sejarah = (s.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, teks: 'Dana rizab ' + rm(h) + ': ' + c.nama }]).slice(-12);
    if (id === 'yayasan') { x.yayasan += nilai; } else { kes.myr = nilai; }
    if (c.akar) { kes.kesetiaan = { akarUmbi: c.akar }; }
    x.akhir = idx(p); x.jumlah += h; patch.sprm = s; patch.rizab = x;
    tadbir(p, patch, c.tadbir);
    if (!CONFIG.NEGERI[kab(p).roleLevel] && p.mof && typeof p.mof === 'object') { var m = salin(p.mof); m.nationalTreasury = Math.round(((Number(m.nationalTreasury) || 0) - h / 1e9) * 1000) / 1000; patch.mof = m; }
    var r = S().applyEffects(kes, { kiraTindakan: true, pindahan: true, patch: patch, log: { tindakan: 'rizab_' + id, nama: 'Dana rizab: ' + c.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: c.ikon + ' ' + rm(nilai) + (id === 'yayasan' ? ' disalur ke "yayasan" (dana kempen PRU).' : ' masuk ke akaun anda.') + ' Risiko SPRM +' + c.risiko + '.' } : { ok: false, ralat: r.ralat };
  }
  function semakPulang(p, kos) {
    var n = buktiRizab(p), Sp = SP(), k0 = Sp ? Sp.getSPRM(p).kes : null; if (!n) { return 'Tiada dana rizab untuk dipulangkan.'; }
    if (k0 && /^(dakwa|bicara)$/.test(k0.tahap)) { return 'Terlambat: anda sudah didakwa.'; }
    if (Sp && Sp.dipenjara && Sp.dipenjara(p)) { return 'Anda dipenjara.'; }
    var bayar = kos === undefined ? kosPulang(p) : kos; if ((Number(p.myr) || 0) < bayar) { return 'Dana tidak mencukupi (perlu ' + rm(bayar) + ').'; }
    return '';
  }
  function kosPulang(p) { var x = getR(p), n = buktiRizab(p); return Math.max(0, Math.round(n * (1 + CONFIG.PULANG.tambah)) - x.yayasan); }
  /** v16.78 (baris 242): ansuran. Bahagian dikira daripada jumlah asal, jadi beberapa ansuran memberi pengurangan risiko yang sama seperti bayaran penuh. */
  function ansuran(p, bhg) {
    var n = buktiRizab(p), x = getR(p), asas = Math.max(n, Number(p.rizab && p.rizab.asas) || 0), f = [0.25, 0.5].indexOf(Number(bhg)) >= 0 ? Number(bhg) : 1, nilai = f === 1 ? n : Math.min(n, Math.round(asas * f)), kos = n ? Math.round(kosPulang(p) * nilai / n) : 0;
    return { nilai: nilai, baki: n - nilai, asas: asas, kos: kos, risiko: asas ? -Math.round(Math.abs(CONFIG.PULANG.risiko) * nilai / asas) : 0, sebab: semakPulang(p, kos) };
  }
  function pulang(bhg) {
    var p = S().loadPlayer(), a = ansuran(p, bhg), e = a.sebab; if (e) { return { ok: false, ralat: e }; }
    var bayar = a.kos, x = getR(p), s = salin(SP().getSPRM(p));
    if (a.baki > 0) {
      var tolak = a.nilai; s.bukti = s.bukti.filter(function (b) { if (b.jenis !== 'rizab' || !tolak) { return true; } var t = Math.min(tolak, Number(b.nilai) || 0); b.nilai = (Number(b.nilai) || 0) - t; tolak -= t; return b.nilai > 0; }); s.risiko = clamp(s.risiko + a.risiko, 0, 100); if (s.sumber) { s.sumber.rizab = Math.max(0, (Number(s.sumber.rizab) || 0) + a.risiko); }
      s.sejarah = (s.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, teks: 'Ansuran dana rizab dipulangkan (' + rm(bayar) + ')' }]).slice(-12); x.asas = a.asas; x.yayasan = Math.round((Number(x.yayasan) || 0) * a.baki / (a.baki + a.nilai));
      var ra = S().applyEffects({ myr: -bayar }, { kiraTindakan: true, pindahan: true, patch: { sprm: s, rizab: x }, log: { tindakan: 'rizab_pulang', nama: 'Ansuran dana rizab', peringkat: 'ahli' } });
      return ra.ok ? { ok: true, mesej: '🔙 Ansuran dibayar: ' + rm(bayar) + '. Baki bukti ' + rm(a.baki) + '. Risiko SPRM −' + Math.abs(a.risiko) + '.' } : { ok: false, ralat: ra.ralat };
    }
    s.bukti = s.bukti.filter(function (b) { return b.jenis !== 'rizab'; }); s.risiko = clamp(s.risiko + a.risiko, 0, 100); x.asas = 0;
    if (s.sumber) { s.sumber.rizab = Math.max(0, (Number(s.sumber.rizab) || 0) + a.risiko); }
    s.sejarah = (s.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, teks: 'Dana rizab dipulangkan (' + rm(bayar) + ')' }]).slice(-12);
    x.yayasan = 0;
    var r = S().applyEffects({ myr: -bayar }, { kiraTindakan: true, pindahan: true, patch: { sprm: s, rizab: x }, log: { tindakan: 'rizab_pulang', nama: 'Pulangkan dana rizab', peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: '🔙 Dana rizab dipulangkan: ' + rm(bayar) + '. Risiko SPRM −' + Math.abs(a.risiko) + '.' } : { ok: false, ralat: r.ralat };
  }
  /** Bonus sokongan kempen PRU daripada dana "yayasan" (js/pru.js): +1 setiap RM 100,000, maks +5. */
  function bonusYayasan(p) { var x = getR(p); return Math.min(CONFIG.YAYASAN.maks, Math.floor(x.yayasan / CONFIG.YAYASAN.per)); }
  function habiskanYayasan() { var p = S().loadPlayer(), x = getR(p); if (!x.yayasan) { return; } x.yayasan = 0; S().applyEffects({}, { kiraTindakan: false, patch: { rizab: x } }); }
  function peluangAudit(p) { var A = CONFIG.AUDIT, n = buktiRizab(p); return n ? clamp(A.asas + A.perJuta * Math.floor(n / 1e6), 0, A.maks) : 0; }

  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.rizab) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat || !p.rizab) { return { peristiwa: ev }; }
    var Sp = SP(); if (!Sp || (Sp.dipenjara && Sp.dipenjara(p))) { return { peristiwa: ev }; }
    var n = buktiRizab(p), x = getR(p), rng = (o && o.rng) || Math.random, A = CONFIG.AUDIT, M = CONFIG.MAKLUMAT, kes = {}, naik = 0;
    if (!n) { return { peristiwa: ev }; }
    if (Number(p.bulan) === A.bulan && x.dedahAudit !== p.tahun) {
      x.dedahAudit = p.tahun;
      if (rng() < peluangAudit(p)) { naik += A.risiko; kes.reputasi = A.reputasi; ev.push({ jenis: 'sprm', mesej: '📰 Laporan Ketua Audit Negara mendedahkan penyelewengan ' + sumber(p) + ' bernilai ' + rm(n) + '. Risiko SPRM +' + A.risiko + ', Reputasi ' + A.reputasi + '.' }); }
    }
    if (!naik && (!x.dedahMaklumat || idx(p) - x.dedahMaklumat >= M.jeda) && rng() < M.peluang) {
      x.dedahMaklumat = idx(p); naik += M.risiko; ev.push({ jenis: 'sprm', mesej: '🕵️ Seorang pegawai kewangan menjadi pemberi maklumat kepada SPRM tentang dana rizab. Risiko SPRM +' + M.risiko + '.' });
    }
    var patch = { rizab: x };
    if (naik) { var s = salin(Sp.getSPRM(p)); s.risiko = clamp(s.risiko + naik, 0, 100); s.sumber = s.sumber || {}; s.sumber.rizab = (Number(s.sumber.rizab) || 0) + naik; patch.sprm = s; }
    S().applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: patch });
    return { peristiwa: ev };
  }

  function ringkasan(p) {
    var h = had(p); if (!h) { return null; }
    var Sp = SP(), k = kab(p), x = getR(p), n = buktiRizab(p), e = semakPulang(p);
    return { had: h, sumber: sumber(p), jawatan: k.portfolioName || '', risiko: Sp ? Sp.risiko(p) : 0, bukti: n, yayasan: x.yayasan, bonusYayasan: bonusYayasan(p), jeda: CONFIG.JEDA,
      cara: Object.keys(CONFIG.CARA).map(function (id) { var c = CONFIG.CARA[id], s = semak(p, id); return Object.assign({ id: id, nilai: Math.round(h * c.kadar), boleh: !s, sebab: s }, c); }),
      ansuran: n ? [0.25, 0.5].map(function (f) { var a = ansuran(p, f); return { f: f, kos: a.kos, baki: a.baki, risiko: a.risiko, sebab: a.sebab }; }).filter(function (a) { return a.baki > 0; }) : [],
      pulang: { boleh: !!n && !e, sebab: n ? e : '', kos: n ? kosPulang(p) : 0 }, peluangAudit: Math.round(peluangAudit(p) * 100) };
  }

  return { CONFIG: CONFIG, getR: getR, had: had, sumber: sumber, buktiRizab: buktiRizab, semak: semak, ambil: ambil, semakPulang: semakPulang, kosPulang: kosPulang, pulang: pulang, ansuran: ansuran,
    bonusYayasan: bonusYayasan, habiskanYayasan: habiskanYayasan, peluangAudit: peluangAudit, prosesBulan: prosesBulan, ringkasan: ringkasan };
});
