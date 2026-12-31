/* ==========================================================================
   Nusa Politik — js/sumbangan.js   (v16.84, maklum balas baris 325)
   🤲 Kutipan dana bersih: empat cara menambah Dana pemain tanpa Risiko SPRM. Semua kutipan berresit dan diisytihar.
   v17.24 (baris 399): kutipan masuk ke TABUNG KUTIPAN (x.tabung), bukan terus ke Dana. Tabung boleh dibelanjakan untuk program kawasan, kempen semasa
     pilihan raya (baki kembali ke tabung) atau diserahkan kepada parti. Masuk poket sendiri = Dana peribadi, Risiko SPRM +35, bukti jenis 'amla' (hukuman Seksyen 4 AMLA).
   Satu kutipan sebulan. Jumlah ikut Reputasi (0.7 hingga 1.3 kali) dan peringkat jawatan (cawangan 1, Bahagian 1.5, pusat 2.2).
   State: p.sumbangan = { i: indeks bulan akhir, a: { id: indeks bulan }, jumlah }
   ANDAIAN: semua angka penyeimbang simulasi. Penalti rasuah tidak diubah.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikSumbangan = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  var JENIS = [
    { id: 'talian', ikon: '📲', nama: 'Tabung dalam talian', ap: 1, jumlah: 1500, jeda: 1, sosial: true, ket: 'Derma kecil orang ramai. Pengikut media sosial menambah kutipan.' },
    { id: 'barang', ikon: '👕', nama: 'Jualan baju dan barangan', ap: 1, jumlah: 3000, jeda: 2, akar: 1, ket: 'Untung bersih jualan kepada penyokong.' },
    { id: 'jamuan', ikon: '🍽️', nama: 'Jamuan dana penyokong', ap: 2, jumlah: 9000, jeda: 4, ip: 5, ket: 'Tiket meja dijual kepada penyokong. Setiap tiket berresit.' },
    { id: 'peniaga', ikon: '🏪', nama: 'Sumbangan peniaga, diisytihar', ap: 1, jumlah: 6000, jeda: 6, integriti: 1, ket: 'Nama penyumbang dan jumlah diumumkan.' }
  ];
  var CONFIG = { SOSIAL: { kadar: 0.04, maks: 10000 }, PROGRAM: { kos: 5000, ap: 1, akar: 3, reputasi: 1 }, POKET: { risiko: 35, integriti: -5, min: 1000 } };
  function cari(id) { return JENIS.filter(function (d) { return d.id === id; })[0] || null; }
  function get(p) { var x = p && p.sumbangan; return { i: x && Number(x.i) || 0, a: Object.assign({}, x && x.a || {}), jumlah: x && Number(x.jumlah) || 0, tabung: Math.max(0, x && Number(x.tabung) || 0), prog: x && Number(x.prog) || 0 }; }
  function aras(p) { var J = modul('MyPolitikJawatan', 'jawatan.js'), m = 0; try { (J.getJawatan(p) || []).forEach(function (z) { m = Math.max(m, Number(z.pangkat) || 0); }); } catch (e) { /* tiada */ } return m >= 10 ? 2.2 : m >= 7 ? 1.5 : 1; }
  function nilai(p, d) {
    var n = d.jumlah * (0.7 + 0.6 * Math.max(0, Math.min(100, Number(p.reputasi) || 0)) / 100) * aras(p), SO = d.sosial ? modul('MyPolitikSosial', 'sosial.js') : null;
    if (SO && SO.getSO) { n += Math.min(CONFIG.SOSIAL.maks, (Number(SO.getSO(p).pengikut) || 0) * CONFIG.SOSIAL.kadar); } return Math.round(n / 100) * 100;
  }
  function semak(p, id) {
    var d = cari(id), x = get(p), b; if (!d) { return 'Pilihan tidak sah.'; } if (!p || p.tamat) { return 'Tiada profil pemain.'; } if (x.i === idx(p)) { return 'Satu kutipan sahaja setiap bulan.'; }
    b = x.a[id] ? d.jeda - (idx(p) - x.a[id]) : 0; return b > 0 ? 'Boleh dibuat semula dalam ' + b + ' bulan.' : (Number(p.ap) || 0) < d.ap ? 'AP tidak mencukupi.' : '';
  }
  function kutip(id) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return { ok: false, ralat: e }; } var d = cari(id), n = nilai(p, d), x = get(p), kes = { ap: -d.ap }; x.tabung += n; x.i = idx(p); x.a[id] = x.i; x.jumlah += n;
    if (d.ip) { kes.ip = d.ip; } if (d.akar) { kes.kesetiaan = { akarUmbi: d.akar }; }
    var r = S().applyEffects(kes, { kiraTindakan: false, pindahan: true, patch: { sumbangan: x }, log: { tindakan: 'sumbangan', nama: d.nama, peringkat: 'ahli' } }); if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat || 'Gagal.' }; }
    if (d.integriti) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { I.ubahSkor(d.integriti, 'Sumbangan diisytihar'); } catch (e2) { /* abai */ } }
    return { ok: true, jumlah: n, mesej: 'Tabung kutipan +' + rm(n) + '. Semua sumbangan berresit.' };
  }
  /* ---------- v17.24: guna tabung ---------- */
  function kempen(p) { var a = p.pru && p.pru.aktif, k = p.prk && p.prk.aktif; return a && a.fasa === 'kempen' && !a.tanpaBertanding ? 'pru' : k && k.fasa === 'kempen' && !k.tanpaBertanding ? 'prk' : ''; }
  function kosProgram(p) { return Math.round(CONFIG.PROGRAM.kos * aras(p) / 100) * 100; }
  function semakGuna(p, id) {
    var x = get(p), KP = modul('MyPolitikKewanganParti', 'kewangan-parti.js'), Sp = modul('MyPolitikSPRM', 'sprm.js'); if (!p || p.tamat) { return 'Tiada profil pemain.'; } if (!x.tabung) { return 'Tabung kosong.'; }
    if (id === 'program') { return x.prog === idx(p) ? 'Sekali sebulan.' : x.tabung < kosProgram(p) ? 'Tabung tidak mencukupi.' : (Number(p.ap) || 0) < CONFIG.PROGRAM.ap ? 'AP tidak mencukupi.' : ''; }
    if (id === 'kempen') { return kempen(p) ? '' : 'Hanya semasa kempen pilihan raya.'; }
    if (id === 'parti') { return !KP || !p.parti || p.parti === 'BEBAS' || p.mulaBebas ? 'Anda tiada parti.' : ''; }
    if (id === 'poket') { return x.tabung < CONFIG.POKET.min ? 'Tabung tidak mencukupi.' : Sp && Sp.dipenjara(p) ? 'Tidak tersedia semasa dipenjara.' : ''; } return 'Pilihan tidak sah.';
  }
  function guna(id) {
    var p = S().loadPlayer(), e = semakGuna(p, id); if (e) { return { ok: false, ralat: e }; } var x = get(p), n = x.tabung, kes = {}, patch = {}, m, nama, P = CONFIG.PROGRAM, Sp = modul('MyPolitikSPRM', 'sprm.js');
    if (id === 'program') { n = kosProgram(p); x.prog = idx(p); kes = { ap: -P.ap, reputasi: P.reputasi, kesetiaan: { akarUmbi: P.akar } }; nama = 'Program kawasan daripada tabung'; m = 'Program kawasan dijalankan. Akar Umbi +' + P.akar + ', Reputasi +' + P.reputasi + '.'; }
    else if (id === 'kempen') { var j = kempen(p), y = JSON.parse(JSON.stringify(p[j])); y.aktif.campaignFunds = (Number(y.aktif.campaignFunds) || 0) + n; y.aktif.tabung = (Number(y.aktif.tabung) || 0) + n; patch[j] = y; nama = 'Tabung untuk kempen'; m = 'Dana kempen +' + rm(n) + '. Baki kembali ke tabung selepas pilihan raya.'; }
    else if (id === 'parti') { var kp = modul('MyPolitikKewanganParti', 'kewangan-parti.js').ambil(p); kp.dana = Math.round(kp.dana + n); if (kp.bulan) { kp.bulan.derma = (Number(kp.bulan.derma) || 0) + n; } patch.kparti = kp; kes = { kesetiaan: { ajk: 2 } }; nama = 'Tabung diserahkan kepada parti'; m = rm(n) + ' diserahkan kepada parti. Sokongan AJK +2.'; }
    else { var s = Sp.getSPRM(p); Sp.ubahRisiko(s, CONFIG.POKET.risiko, 'rasuah'); s.bukti.push({ nilai: n, tahun: p.tahun, bulan: p.bulan, jenis: 'amla', sumber: 'Wang kutipan orang ramai' }); Sp.rekod(s, p, 'Wang kutipan masuk poket sendiri: ' + rm(n)); patch.sprm = s; kes = { myr: n }; nama = 'Wang kutipan masuk poket sendiri'; m = rm(n) + ' masuk ke Dana anda. Risiko SPRM +' + CONFIG.POKET.risiko + ' dan bukti kini wujud.'; }
    x.tabung -= n; patch.sumbangan = x; var r = S().applyEffects(kes, { kiraTindakan: false, pindahan: true, patch: patch, log: { tindakan: 'tabung_' + id, nama: nama, peringkat: 'ahli' } }); if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat || 'Gagal.' }; }
    if (id === 'poket') { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { I.ubahSkor(CONFIG.POKET.integriti, 'Wang kutipan disalah guna'); } catch (e3) { /* abai */ } } return { ok: true, jumlah: n, mesej: m };
  }
  /** Baki kempen selepas pilihan raya: bahagian daripada tabung kembali ke tabung (js/pru.js, js/prk.js). Mengubah kes.myr; pulang patch. */
  function bakiKempen(p, a, kes) { var t = Math.min(Number(a && a.tabung) || 0, Number(kes.myr) || 0), x; if (t <= 0) { return {}; } kes.myr -= t; x = get(p); x.tabung += t; return { sumbangan: x }; }
  /** Hukuman jika wang ini dijumpai: { tahun, denda }. */
  function jangka(p) { var Sp = modul('MyPolitikSPRM', 'sprm.js'), s = Sp.getSPRM(p); s.bukti = s.bukti.concat([{ nilai: get(p).tabung, jenis: 'amla' }]); return Sp.hukuman(s, false); }
  function keadaan(p) { var x = get(p); return { tabung: x.tabung, kosProgram: kosProgram(p), sebab: { program: semakGuna(p, 'program'), kempen: semakGuna(p, 'kempen'), parti: semakGuna(p, 'parti'), poket: semakGuna(p, 'poket') }, jumlah: x.jumlah, senarai: JENIS.map(function (d) { return Object.assign({}, d, { nilai: nilai(p, d), sebab: semak(p, d.id) }); }) }; }
  return { CONFIG: CONFIG, JENIS: JENIS, get: get, nilai: nilai, semak: semak, kutip: kutip, guna: guna, semakGuna: semakGuna, bakiKempen: bakiKempen, jangka: jangka, keadaan: keadaan };
});
