/* ==========================================================================
   Nusa Politik — js/pejabat-tinggi.js   (v17.50)
   Baris 309, 310, 336 (mockup v18-pejabat-tinggi dipersetujui).
     PM, TPM, MB / KM / Premier: (1) nasihat projek setiap dua bulan daripada Pegawai khas dan Pegawai kewangan, setiap nasihat tepat kira-kira 75%;
       (2) ADC menyusun dua acara sebulan; hadir acara yang disokong ADC = risiko −40%.
     EXCO, Menteri, Timbalan Menteri: (3) tiga tugas ikut portfolio, paling banyak dua sebulan.
     Menteri dan TPM: (5) berucap di pentas antarabangsa sekali setahun.
     Lantikan baharu (4) berada dalam js/pegawai.js.
   State p.ptg = { i, nas:{ i, k, pk, kw, baik, buat, siap }, adc:[{ k, ya, buat, jadi }], t:{ i, l:[] }, th, ucap, nama:{ pk, kw, adc } }.
   ANDAIAN: semua angka, acara dan projek ialah rekaan permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPejabatTinggi = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function aras(p) { var k = KB().getKabinet(p); return k.hasGovernmentRole ? k.roleLevel : ''; }
  var CONFIG = { TEPAT: 0.75, BAIK: 0.55, JEDA: 2, NAS: { ap: 1, baik: { pop: 3, rating: 2 }, buruk: { pop: -2, rating: -3 }, elak: { rating: 2 }, rugi: { pop: -1 } }, ADC: { ap: 1, ikut: 0.6, stres: 6, rep: -2, akar: 1, tolak: -1 }, TUGAS: { ap: 1, had: 2, kpi: 3, integriti: 2, pop: 2 }, UCAP: { ap: 2, ip: 15, rep: 2, gelar: 3 } };
  var PROJEK = [{ ikon: '🌉', nama: 'Jambatan baharu' }, { ikon: '🏥', nama: 'Hospital daerah' }, { ikon: '🏟️', nama: 'Stadium baharu' }, { ikon: '🚈', nama: 'Rel ringan bandar' }, { ikon: '🛒', nama: 'Pasar moden' }, { ikon: '🏫', nama: 'Kolej vokasional' }, { ikon: '💧', nama: 'Loji air baharu' }, { ikon: '🏘️', nama: 'Rumah mampu milik' }];
  var SEBAB = { pk: { ya: ['Undi naik, kos tinggi', 'Penduduk sudah lama menunggu', 'Rakan gabungan menyokong'], tidak: ['Penduduk membantah', 'Tapak masih bermasalah', 'Manfaat terlalu kecil'] }, kw: { ya: ['Kos terkawal', 'Peruntukan sudah ada', 'Pulangan baik'], tidak: ['Tunggu Bajet', 'Kos boleh naik dua kali ganda', 'Kontraktor lemah'] } };
  var ACARA = [{ ikon: '🎪', nama: 'Majlis besar', nota: 'Ramai orang', r: 15, pop: 2 }, { ikon: '🌧️', nama: 'Lawatan banjir', nota: 'Jalan ditutup', r: 35, pop: 4 }, { ikon: '🏠', nama: 'Rumah terbuka rakyat', nota: 'Pengawal mencukupi', r: 10, pop: 1 }, { ikon: '🎤', nama: 'Ceramah malam', nota: 'Ada kumpulan membantah', r: 30, pop: 3 }, { ikon: '🏗️', nama: 'Lawatan tapak projek', nota: 'Tapak belum siap', r: 25, pop: 2 }, { ikon: '🕌', nama: 'Gotong-royong kampung', nota: 'Tempat selamat', r: 8, pop: 1 }];
  var TUGAS = [[/kesihatan/i, 'Lawat klinik daerah', 'Semak kontrak ubat'], [/pendidikan|pengajian/i, 'Lawat sekolah luar bandar', 'Semak kontrak kantin'], [/kebajikan|wanita|keluarga/i, 'Lawat rumah warga emas', 'Semak senarai bantuan'], [/luar bandar|pertanian|makanan|komoditi/i, 'Lawat kampung', 'Semak subsidi baja'], [/belia|sukan|pelancongan|kebudayaan/i, 'Lawat pusat belia', 'Semak geran program'], [/kerja raya|infrastruktur|pengangkutan|utiliti|perumahan|tempatan/i, 'Lawat tapak jalan', 'Semak tender projek'], [/kewangan|ekonomi|pelaburan|perdagangan|perindustrian/i, 'Lawat kilang tempatan', 'Semak bil tertunggak'], [/./, 'Lawat pejabat daerah', 'Semak perbelanjaan pejabat']];
  var PENTAS = ['Persidangan di Geneva', 'Persidangan di New York', 'Persidangan di Paris', 'Persidangan di Jakarta'];
  function X(p) { var x = p && p.ptg && typeof p.ptg === 'object' ? salin(p.ptg) : {}; x.nama = x.nama || {}; x.adc = Array.isArray(x.adc) ? x.adc : []; return x; }
  function hidup(p) { return !!p && !p.tamat; }
  function pemimpin(p) { return hidup(p) && /^(PERDANA_MENTERI|TIMBALAN_PM|MENTERI_BESAR)$/.test(aras(p)); }
  function bertugas(p) { return hidup(p) && /^(EXCO_NEGERI|MENTERI_PENUH|TIMBALAN_MENTERI)$/.test(aras(p)); }
  function pentas(p) { return hidup(p) && /^(MENTERI_PENUH|TIMBALAN_PM)$/.test(aras(p)); }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!(kes && kes.ap), ipPenuh: !!(kes && kes.ip), patch: Object.assign({ ptg: x }, patch || {}), log: log ? { tindakan: 'pejabat_tinggi', nama: log, peringkat: 'ahli' } : undefined }); }
  function laras(d) { if (d) { KB().laras(d); } }
  function risiko(z) { return Math.round(ACARA[z.k].r * (z.ya ? CONFIG.ADC.ikut : 1)); }
  function teks(d) { var n = { pop: 'Populariti', rating: 'KPI' }; return Object.keys(d).map(function (k) { return n[k] + ' ' + (d[k] > 0 ? '+' : '−') + Math.abs(d[k]); }).join(', '); }
  /* ---------- Nasihat projek ---------- */
  function semakNas(p, a) { var n = X(p).nas; return !pemimpin(p) || !n || !/^(ya|tidak)$/.test(a) ? 'Pilihan tidak sah.' : n.buat ? 'Keputusan sudah dibuat.' : a === 'ya' ? apKurang(p, CONFIG.NAS.ap) : ''; }
  function putus(a) {
    var p = S().loadPlayer(), e = semakNas(p, a), x, n, r, d; if (e) { return gagal(e); } x = X(p); n = x.nas; n.buat = a; n.b = idx(p); r = simpan(x, a === 'ya' ? { ap: -CONFIG.NAS.ap } : {}, (a === 'ya' ? 'Meneruskan projek: ' : 'Menangguhkan projek: ') + PROJEK[n.k].nama); return r.ok ? { ok: true, mesej: 'Keputusan direkodkan. Hasilnya bulan depan.' } : gagal(r);
  }
  /* ---------- ADC ---------- */
  function semakAdc(p, i, a) { var z = X(p).adc[i]; return !pemimpin(p) || !z || !/^(hadir|tidak)$/.test(a) ? 'Pilihan tidak sah.' : z.buat ? 'Keputusan sudah dibuat.' : a === 'hadir' ? apKurang(p, CONFIG.ADC.ap) : ''; }
  function acara(i, a, o) {
    var p = S().loadPlayer(), C = CONFIG.ADC, e, x, z, A, r, kes, jadi, ST; i = Number(i); e = semakAdc(p, i, a); if (e) { return gagal(e); } x = X(p); z = x.adc[i]; A = ACARA[z.k]; z.buat = a;
    if (a === 'tidak') { kes = z.ya ? { kesetiaan: { akarUmbi: C.tolak } } : {}; r = simpan(x, kes, 'Tidak hadir: ' + A.nama); return r.ok ? { ok: true, mesej: z.ya ? 'Anda tidak hadir. Akar Umbi −1.' : 'Anda mengikut nasihat ADC dan tidak hadir.' } : gagal(r); }
    jadi = ((o && o.rng) || Math.random)() * 100 < risiko(z); z.jadi = jadi; kes = { ap: -C.ap, kesetiaan: { akarUmbi: C.akar } }; if (jadi) { kes.reputasi = C.rep; } r = simpan(x, kes, 'Hadir: ' + A.nama); if (!r.ok) { return gagal(r); }
    if (jadi) { ST = modul('MyPolitikStres', 'stress.js'); if (ST && ST.laras) { ST.laras({ stress: C.stres }); } return { ok: true, buruk: true, mesej: 'Kejadian tidak diingini semasa acara. Reputasi −2, Stres +' + C.stres + '.' }; } laras({ pop: A.pop }); return { ok: true, mesej: 'Acara berjalan lancar. Populariti +' + A.pop + ', Akar Umbi +' + C.akar + '.' };
  }
  /* ---------- Tugas EXCO dan menteri ---------- */
  function daftar(p) { var k = KB().getKabinet(p), t = TUGAS.filter(function (z) { return z[0].test(String(k.portfolioName || '-')); })[0], C = CONFIG.TUGAS; return [{ id: 'lawat', ikon: '📍', nama: t[1], nota: 'KPI +' + C.kpi }, { id: 'semak', ikon: '🧾', nama: t[2], nota: 'Integriti +' + C.integriti }, { id: 'aduan', ikon: '🗣️', nama: 'Jawab aduan awam', nota: 'Populariti +' + C.pop }]; }
  function dibuat(p) { var t = p.ptg && p.ptg.t; return t && t.i === idx(p) ? t.l : []; }
  function semakTugas(p, id) { if (!bertugas(p) || !/^(lawat|semak|aduan)$/.test(id)) { return 'Pilihan tidak sah.'; } var l = dibuat(p); return l.indexOf(id) >= 0 ? 'Sudah dibuat bulan ini.' : l.length >= CONFIG.TUGAS.had ? 'Dua tugas sebulan sahaja.' : apKurang(p, CONFIG.TUGAS.ap); }
  function tugas(id) {
    var p = S().loadPlayer(), e = semakTugas(p, id), C = CONFIG.TUGAS, x, T, r, IG; if (e) { return gagal(e); } x = X(p); T = daftar(p).filter(function (z) { return z.id === id; })[0]; x.t = { i: idx(p), l: dibuat(p).concat([id]) }; r = simpan(x, { ap: -C.ap }, T.nama); if (!r.ok) { return gagal(r); }
    if (id === 'semak') { IG = modul('MyPolitikIntegriti', 'integriti.js'); if (IG && IG.ubahSkor) { IG.ubahSkor(C.integriti, T.nama); } } else { laras(id === 'lawat' ? { rating: C.kpi } : { pop: C.pop }); } return { ok: true, mesej: T.nota + '.' };
  }
  /* ---------- Pentas antarabangsa ---------- */
  function semakUcap(p) { return !pentas(p) ? 'Hanya Menteri dan Timbalan Perdana Menteri.' : X(p).th === parseInt(p.tahun, 10) ? 'Sekali setahun.' : apKurang(p, CONFIG.UCAP.ap); }
  function tempat(p) { return PENTAS[(parseInt(p.tahun, 10) || 0) % PENTAS.length]; }
  function ucap() { var p = S().loadPlayer(), e = semakUcap(p), C = CONFIG.UCAP, x, r; if (e) { return gagal(e); } x = X(p); x.th = parseInt(p.tahun, 10); x.ucap = (Number(x.ucap) || 0) + 1; r = simpan(x, { ap: -C.ap, ip: C.ip, reputasi: C.rep }, 'Berucap: ' + tempat(p)); return r.ok ? { ok: true, mesej: 'Ucapan anda mendapat perhatian. IP +' + C.ip + ', Reputasi +' + C.rep + '.' } : gagal(r); }
  /* ---------- Bulanan ---------- */
  function namaNPC(p, r, umur) { var d = modul('MyPolitikData', 'data.js'); return d && d.janaNama ? d.janaNama(r, r() < 0.7 ? 'L' : 'P', null, { polos: true, umur: umur, tahun: parseInt(p.tahun, 10) }) : 'Pegawai'; }
  function jana(p, x, r) {
    if (!x.nama.adc) { x.nama = { pk: namaNPC(p, r, 38), kw: namaNPC(p, r, 45), adc: namaNPC(p, r, 35) }; }
    if (!x.nas || idx(p) - x.nas.i >= CONFIG.JEDA) { var baik = r() < CONFIG.BAIK, k; do { k = Math.floor(r() * PROJEK.length); } while (x.nas && x.nas.k === k && r() < 0.95); var s = function () { return (r() < CONFIG.TEPAT) === baik; }; x.nas = { i: idx(p), k: k, baik: baik, pk: [s(), Math.floor(r() * 3)], kw: [s(), Math.floor(r() * 3)] }; }
    var a = Math.floor(r() * ACARA.length), b = (a + 1 + Math.floor(r() * (ACARA.length - 1))) % ACARA.length; x.adc = [a, b].map(function (q) { return { k: q, ya: ACARA[q].r < 20 }; }); x.i = idx(p);
  }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], x, r, n, d; if (!hidup(p)) { return { peristiwa: ev }; } x = X(p); r = (o && o.rng) || S().rngBerbenih([p.id, 'ptg', idx(p)].join('|'));
    if (!pemimpin(p)) { if (p.ptg && (p.ptg.nas || x.adc.length)) { delete x.nas; x.adc = []; simpan(x); } return { peristiwa: ev }; } if (x.i === idx(p)) { return { peristiwa: ev }; } n = x.nas;
    if (n && n.buat && !n.siap) { n.siap = 1; d = n.buat === 'ya' ? (n.baik ? CONFIG.NAS.baik : CONFIG.NAS.buruk) : n.baik ? CONFIG.NAS.rugi : CONFIG.NAS.elak; ev.push({ jenis: 'kabinet', mesej: '🧑‍💼 ' + PROJEK[n.k].nama + ': ' + (n.buat === 'ya' ? (n.baik ? 'projek berjaya.' : 'projek bermasalah.') : n.baik ? 'rakyat kecewa projek ditangguh.' : 'penangguhan menjimatkan wang.') + ' ' + teks(d) + '.' }); }
    jana(p, x, r); simpan(x); laras(d); return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!hidup(p)) { return null; } var x = X(p), o = { pemimpin: pemimpin(p), bertugas: bertugas(p), pentas: pentas(p) }; if (!o.pemimpin && !o.bertugas && !o.pentas) { return null; }
    if (o.pemimpin) { var n = x.nas; if (n) { o.nas = { projek: PROJEK[n.k], buat: n.buat || '', l: ['pk', 'kw'].map(function (w) { var ya = n[w][0]; return { w: w, nama: x.nama[w], ya: ya, sebab: SEBAB[w][ya ? 'ya' : 'tidak'][n[w][1]] }; }) }; } o.adc = x.adc.map(function (z, i) { return Object.assign({ i: i, ya: z.ya, buat: z.buat || '', jadi: !!z.jadi, risiko: risiko(z) }, { A: ACARA[z.k] }); }); o.namaAdc = x.nama.adc; }
    if (o.bertugas) { var l = dibuat(p); o.tugas = daftar(p).map(function (z) { return Object.assign(z, { sebab: semakTugas(p, z.id), siap: l.indexOf(z.id) >= 0 }); }); o.baki = CONFIG.TUGAS.had - l.length; o.portfolio = KB().getKabinet(p).portfolioName || ''; }
    if (o.pentas) { o.tempat = tempat(p); o.ucap = Number(x.ucap) || 0; o.sebabUcap = semakUcap(p); } return o;
  }
  return { CONFIG: CONFIG, PROJEK: PROJEK, ACARA: ACARA, TUGAS: TUGAS, PENTAS: PENTAS, SEBAB: SEBAB, pemimpin: pemimpin, bertugas: bertugas, pentas: pentas, semakNas: semakNas, putus: putus, semakAdc: semakAdc, acara: acara, semakTugas: semakTugas, tugas: tugas, semakUcap: semakUcap, ucap: ucap, prosesBulan: prosesBulan, keadaan: keadaan };
});
