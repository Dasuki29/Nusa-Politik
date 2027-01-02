/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/dap.js */
;/* ==========================================================================
   Nusa Politik — js/dap.js   (v13.37)
   DAP (Parti Tindakan Demokratik), komponen Pakatan Harapan (PH), MOD PENUH menggunakan enjin UMNO (seperti PAS / PKR), Fasa 1 mockup
   skop DAP (dipersetujui). Struktur ikut Perlembagaan DAP (seperti pada 22.10.2019):
     - Cawangan (Fasal XX-XXIV: Pengerusi, Naib Pengerusi, Setiausaha ...), Jawatankuasa Perhubungan Kawasan Parlimen (JPKP, Fasal XVII-XIX),
       Jawatankuasa Negeri (Fasal XIV: 15 dipilih di Konvensyen Biasa Negeri), Jawatankuasa Tertinggi Pusat (JTP, Fasal X: 30 ahli dipilih Kongres;
       30% dikhaskan untuk wanita, Fasal VIII.16) dan Kongres Kebangsaan setiap 3 tahun (Fasal VIII.1(b)).
       Istilah ditukar dalam js/parti.js (kunci dalaman Cawangan / Bahagian / PAU dikekalkan).
     - Pilihan (b) mockup: Penyelaras JPKP ialah Ahli Parlimen DAP kawasan itu (Fasal XIX.2). Tanpa kerusi Parlimen, jawatan tertinggi pemain
       di kawasan ialah Setiausaha JPKP; selepas menang kerusi Parlimen, jawatan itu dipaparkan sebagai Penyelaras JPKP.
     - Wakil Cawangan ke Kongres (Fasal VIII.3): 25-50 ahli berbayar = 2 wakil, 51-100 = +1, +1 bagi setiap 100 ahli seterusnya; Ahli Parlimen,
       ADUN dan ahli JTP = wakil tambahan (Fasal VIII.3(b)). Jelajah Kawasan menaikkan sokongan wakil sesuatu kawasan.
     - DAPSY (ANDAIAN had umur 35 tahun; tiada dalam Perlembagaan) dan Wanita DAP; tiada Puteri. Umur minimum ahli 17 tahun (Fasal III.2).
     - Gabungan PH: rakan PKR dan Amanah sebagai NPC. ANDAIAN: kuota DAP 55 Parlimen dan 120 DUN dalam PH, kawasan majoriti Cina dahulu.
     - Kerajaan (ANDAIAN): sama seperti PKR: PH memimpin Kerajaan Perpaduan; kekuatan DUN blok kerajaan ikut negeri.
   ANDAIAN takwim: Mesyuarat Agung Cawangan bulan 1, MB JPKP bulan 2, Kongres Kebangsaan bulan 3 (Kongres 2025: 16 Mac 2025).
   v13.38 (Fasa 2, mockup "DAP Fasa 2" dipersetujui):
     - Mesyuarat Pertama JTP (Fasal X.1(a)): Setiausaha Agung, Pengerusi Kebangsaan dan Naib Pengerusi Kebangsaan dipilih oleh 30 ahli JTP,
       bukan di Kongres. Pemain yang menang Ahli JTP di Kongres (bulan 3) memilih jawatan sasaran dan melobi rakan JTP pada bulan 4;
       keputusan pada awal bulan 5. Perlu 16 / 30 (Setiausaha Agung, Pengerusi); Naib Pengerusi >= 6 undi (ANDAIAN).
     - Syarat calon JTP (Fasal XXX): pencalonan >= 2 Cawangan dan ahli >= 2 tahun; Kumpul Pencalonan Cawangan (bulan 1-2 tahun Kongres).
     - Calon PRU = prerogatif JTP (Fasal XII): meter Hubungan JTP (0-100, ANDAIAN) +/-15 mata peluang dicalonkan; ahli >= 2 tahun.
     - Setiausaha Agung maksimum 3 penggal (Fasal X.2(b)); Kongres ditangguh automatik jika dalam 24 bulan sebelum PRU (Fasal VIII.1(c)),
       diadakan pada bulan 3 tahun selepas PRU (ANDAIAN; Perlembagaan: dalam 6 bulan).
     - Caruman elaun wakil rakyat 10% (Fasal IV.12(a), ANDAIAN kadar); rujukan disiplin -> Fasal VII (js/parti.js);
       v14.65: pemain dipecat semasa wakil rakyat kekal kerusi sebagai Ahli Politik Bebas (Perkara 49A(2)(c)); dahulu kerusi dikosongkan.
   State: p.dap = { pusat:{kod:sokongan}, jelajahBulan, jtp:{tahun,sasaran,sokong,belum,lawan,lobiBulan,lobiBil,hasil}, pencalonan:{tahun,n,bulan},
     hubJTP, hubTahunJTP, hukumKunci, penggalSA, tangguhDari, asas, kosongKunci }
   SEMUA ANGKA BERTANDA ANDAIAN IALAH ANDAIAN PERMAINAN. Permainan simulasi; bukan laman rasmi parti.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikDAP = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function tiadaHad(p) { var H = modul('MyPolitikHadPenggal', 'had-penggal.js'); return !!(H && H.tiada(p)); }   // v17.38 (baris 460)
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function DATA() { return modul('MyPolitikDAPData', 'dap-data.js') || { parlimen: {}, dun: {} }; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(t, b) { return (parseInt(t, 10) || 0) * 12 + (parseInt(b, 10) || 1); }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  var CONFIG = {
    KUOTA_PARLIMEN: 55, KUOTA_DUN: 120,                                    // ANDAIAN: kuota DAP dalam PH (PRU15: bertanding 55 kerusi Parlimen)
    TAHUN_MULA: 2025, KITARAN_TAHUN: 3, BULAN_PUSAT: 3,                    // Fasal VIII.1(b): Kongres sekali setiap tiga tahun (36 bulan); ANDAIAN bulan 3
    WAKIL_PUSAT: 160,                                                       // Fasal VIII.3(b): Ahli Parlimen, ADUN dan ahli JTP (ANDAIAN anggaran)
    PUSAT: { sendiri: 60, lain: [30, 45], bonusSkala: 0.3, jelajahAP: 2, jelajahMYR: 1500, jelajahNaik: 8 },
    JTP: { kerusi: 30, wanita: 9, bonusWanita: 6, naib: 5 },              // Fasal VIII.14, VIII.16, X.1(a); bonus calon wanita (ANDAIAN)
    DAPSY_UMUR: 35, UMUR_MIN: 17,                                           // ANDAIAN; Fasal III.2
    /* v13.38: Fasa 2 (ANDAIAN angka permainan) */
    MESYUARAT: { bulan: 4, ahli: 30, majoriti: 16, naibMin: 6, lobiAP: 1, lobiMYR: 500, lobiMaks: 3, lobiPeluang: 0.6, belumSokong: 0.4 },
    SASARAN: { presiden: 'Setiausaha Agung', timbalan_presiden: 'Pengerusi Kebangsaan', naib_presiden: 'Naib Pengerusi Kebangsaan' },
    PENCALONAN: { perlu: 2, ap: 1, kali: 2, pasti: 70, bulanAkhir: 2, tahunAhli: 2 },
    HUB: { asas: 50, ahliJTP: 10, caruman: 0.5, lobi: 1, hukum: -10, integritiRendah: -1, calon: 0.15 },
    CARUMAN: { kadar: 0.25 }, SA_PENGGAL: 3, TANGGUH_BULAN: 24,
    /* ANDAIAN: peratus kerusi DUN blok kerajaan (PH + rakan Kerajaan Perpaduan) asas setiap negeri (kod negeri data peta), dipermudahkan. */
    DUN_ASAS: { '10': 0.64, '7': 0.72, '5': 0.86, '8': 0.56, '4': 0.93, '1': 0.93, '6': 0.6, '12': 0.45, '2': 0.08, '3': 0.04, '11': 0.02, '9': 0.07, '13': 0.05 },
    KERAJAAN_NEGERI: ['Selangor', 'Pulau Pinang', 'Negeri Sembilan'],
    RAKAN: [
      { kod: 'PKR', nama: 'PKR', penuh: 'Parti Keadilan Rakyat', logo: 'assets/images/logo-pkr.png' },
      { kod: 'AMANAH', nama: 'Amanah', penuh: 'Parti Amanah Negara', logo: 'assets/images/logo-amanah.png' }
    ]                                                                       // v13.35: UPKO keluar PH (10 November 2025)
  };

  function adalah(p) { return !!(p && p.parti === 'DAP'); }
  function st(p) {
    var m = p && p.dap && typeof p.dap === 'object' ? p.dap : {};
    if (!m.pusat || typeof m.pusat !== 'object') { m.pusat = {}; }
    return m;
  }
  function simpan(p, m, kesan, log) { return S().applyEffects(kesan || {}, { kiraTindakan: !!(log && log.kira), patch: { dap: m }, log: log && log.nama ? { tindakan: log.tindakan || 'dap', nama: log.nama, peringkat: log.peringkat || 'ahli' } : undefined }); }
  function kodPL(p) { var k = p && p.kod && p.kod.parlimen; return k ? 'P.' + String(parseInt(k, 10)).padStart(3, '0') : null; }

  /* ---------- Kawasan (JPKP) & kuota PH (antara muka sama seperti MCA / PAS / PKR untuk js/pru.js) ---------- */
  function SWPH() { var R = typeof globalThis !== 'undefined' ? globalThis : {}; if (R.MyPolitikSarawakPH) { return R.MyPolitikSarawakPH; } try { return typeof require === 'function' ? require('./ph-sarawak.js') : null; } catch (e) { return null; } }   // v14.38
  function kawasan(p) {
    var X = SWPH(), ks = X ? X.kawasan(p) : null; if (ks) { return ks; }   // v14.38: pembahagian kerusi PH Sarawak
    var d = DATA(), kp = kodPL(p), pl = kp ? d.parlimen[kp] : null, dn = null;
    if (pl && p.kod && p.kod.dun && parseInt(p.kod.dun, 10) > 0) { var kd = pl.ng + '_N.' + String(parseInt(p.kod.dun, 10)).padStart(2, '0'); dn = d.dun[kd] ? Object.assign({ kod: kd }, d.dun[kd]) : null; }
    return { parlimen: pl ? Object.assign({ kod: kp }, pl) : null, dun: dn,
      kuotaPL: !!(pl && pl.r <= CONFIG.KUOTA_PARLIMEN), kuotaDUN: !!(dn && dn.r <= CONFIG.KUOTA_DUN), bilBahagian: Object.keys(d.parlimen).length };
  }
  function sebabKuota(p, jenis) {
    var X = SWPH(), sw = X ? X.sebabKuota(p, jenis) : null; if (sw) { return sw; }   // v14.38
    return jenis === 'PARLIMEN' ? 'Kawasan Parlimen anda di luar kuota DAP dalam PH (kuota ' + CONFIG.KUOTA_PARLIMEN + ' kerusi; kerusi ini untuk rakan PH)'
      : 'DUN anda di luar kuota DAP dalam PH (kuota ' + CONFIG.KUOTA_DUN + ' kerusi; kerusi ini untuk rakan PH)';
  }
  /** Ofset kekuatan kerusi PRU (ANDAIAN): DAP lebih kuat di kawasan majoriti bukan Bumiputera. */
  function ofset(p, jenis) {
    var X = SWPH(); if (X && X.kawasan(p)) { return X.ofset(p, jenis); }   // v14.38: GPS dominan di Sarawak
    var k = kawasan(p), m = jenis === 'DUN' ? (k.dun && k.dun.m) : (k.parlimen && k.parlimen.m);
    if (!m) { return 0; }
    return m < 35 ? 5 : m < 50 ? 2 : m < 65 ? -2 : -6;
  }
  function lawan(p, jenis) { var X = SWPH(); if (X && X.kawasan(p)) { return X.lawan(p, jenis); } var k = kawasan(p), m = jenis === 'DUN' ? (k.dun && k.dun.m) : (k.parlimen && k.parlimen.m); return m < 50 ? ['Gerakan', 'MCA'] : ['Bersatu', 'PAS']; }
  /** Negeri yang dipimpin PH pada permulaan permainan (ANDAIAN). */
  function kerajaanNegeriAwal(nama) { return CONFIG.KERAJAAN_NEGERI.some(function (n) { return n.toLowerCase() === String(nama || '').toLowerCase(); }); }

  /* ---------- Kongres Kebangsaan setiap 3 tahun (Fasal VIII.1(b)) ---------- */
  /** v13.38: tangguh (Fasal VIII.1(c)): tahun tangguhDari hingga asas-1 bukan tahun Kongres; kitaran baharu bermula pada asas. */
  /** v14.33 (maklum balas baris 54/61): semua penangguhan disimpan (m.sejarahTangguh). Dahulu hanya penangguhan terakhir disimpan, jadi
      selepas penangguhan kedua, tahun sebelumnya dikira semula dengan kitaran asal (cth 2034 / 2043) dan jawatan luput "pada pemilihan" yang tidak pernah berlaku. */
  function senaraiTangguh(m) {
    var L = (Array.isArray(m.sejarahTangguh) ? m.sejarahTangguh : []).filter(function (x) { return x && typeof x.d === 'number' && typeof x.a === 'number'; }).slice();
    if (typeof m.tangguhDari === 'number' && typeof m.asas === 'number' && !L.some(function (x) { return x.d === m.tangguhDari; })) { L.push({ d: m.tangguhDari, a: m.asas }); }
    return L.sort(function (a, b) { return a.d - b.d; });
  }
  function adalahTahunPemilihan(p, tahun) {
    var t = parseInt(tahun, 10), m = p && p.dap && typeof p.dap === 'object' ? p.dap : {}, K = CONFIG.KITARAN_TAHUN, L = senaraiTangguh(m);
    if (t < CONFIG.TAHUN_MULA) { return false; }
    if (!L.length) { return (t - CONFIG.TAHUN_MULA) % K === 0; }
    if (t < L[0].d) { return (L[0].d - t) % K === 0; }                       // sebelum penangguhan pertama: tahun Kongres sebenar = tahun yang ditangguh - 3, -6, ...
    for (var i = L.length - 1; i >= 0; i--) {
      if (t >= L[i].d) { return t < L[i].a ? false : (t - L[i].a) % K === 0; }   // dalam tempoh tangguh: bukan tahun Kongres; selepas itu kitaran bermula pada asas
    }
    return false;
  }
  function tahunSeterusnya(p, tahun) { var t = Math.max(parseInt(tahun, 10), CONFIG.TAHUN_MULA); for (var y = t; y < t + 10; y++) { if (adalahTahunPemilihan(p, y)) { return y; } } return t; }
  function tahunLepas(p, tahun) { for (var y = parseInt(tahun, 10); y >= CONFIG.TAHUN_MULA; y--) { if (adalahTahunPemilihan(p, y)) { return y; } } return null; }

  /* ---------- Pemilihan JTP oleh Wakil Cawangan di Kongres Kebangsaan (Fasal VIII.3, VIII.14) ---------- */
  function sokonganBahagian(p) {
    var d = DATA(), m = st(p), own = kodPL(p), out = {};
    Object.keys(d.parlimen).forEach(function (k) {
      var v = m.pusat[k];
      if (typeof v !== 'number') { var c = CONFIG.PUSAT.lain; v = k === own ? CONFIG.PUSAT.sendiri : c[0] + (hash(String(p.id) + '|dap|' + k) % (c[1] - c[0] + 1)); }
      out[k] = v;
    });
    return out;
  }
  /** Fasal VIII.3(a): wakil sesuatu Cawangan ikut ahli berbayar (25-50 = 2, 51-100 = 3, +1 bagi setiap 100 ahli seterusnya). */
  function wakilCawangan(ahli) { var a = Number(ahli) || 0; return a < 25 ? 0 : 2 + (a > 50 ? 1 : 0) + (a > 100 ? Math.ceil((a - 100) / 100) : 0); }
  /** Jumlah Wakil Kongres daripada Cawangan dalam sesuatu kawasan Parlimen (dijana oleh tools/build-dap.js). */
  function perwakilan(kod) { var x = DATA().parlimen[kod]; return x && x.w ? x.w : 0; }
  function ringkasPusat(p) {
    var sb = sokonganBahagian(p), d = DATA(), ks = Object.keys(sb), jum = 0, condong = 0, pengundi = 0;
    ks.forEach(function (k) { var w = perwakilan(k); if (!w) { return; } pengundi += w; jum += sb[k] * w; if (sb[k] >= 50) { condong++; } });
    var purata = pengundi ? jum / pengundi : 0;
    ks = ks.filter(function (k) { return perwakilan(k) > 0; });
    return { purata: Math.round(purata * 10) / 10, condong: condong, bilBahagian: ks.length, wakilKawasan: pengundi, pengundi: pengundi + CONFIG.WAKIL_PUSAT,
      sokongUndi: Math.round((pengundi + CONFIG.WAKIL_PUSAT) * purata / 100),
      senarai: ks.map(function (k) { return { kod: k, nama: d.parlimen[k].n, sokongan: Math.round(sb[k]), wakil: perwakilan(k) }; }).sort(function (a, b) { return a.sokongan - b.sokongan || a.nama.localeCompare(b.nama); }) };
  }
  function bonusPusat(p) { if (!adalah(p)) { return 0; } return Math.round((ringkasPusat(p).purata - 40) * CONFIG.PUSAT.bonusSkala * 10) / 10; }
  function statusJelajah(p) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk DAP.' }; }
    var J0 = J(); if (!J0 || J0.pangkatTertinggi(p) < 7) { return { boleh: false, sebab: 'Perlu Setiausaha JPKP atau lebih untuk berkempen di peringkat Pusat.' }; }
    var m = st(p); if (m.jelajahBulan === idx(p.tahun, p.bulan)) { return { boleh: false, sebab: 'Jelajah Kawasan sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < CONFIG.PUSAT.jelajahAP) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    if ((Number(p.myr) || 0) < CONFIG.PUSAT.jelajahMYR) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function jelajah(kod) {
    var p = S().loadPlayer(), s0 = statusJelajah(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var d = DATA(); if (!d.parlimen[kod] || !perwakilan(kod)) { return { ok: false, ralat: 'Kawasan tidak sah atau tiada Wakil Kongres.' }; }
    var m = st(p), sb = sokonganBahagian(p), baru = clamp(sb[kod] + CONFIG.PUSAT.jelajahNaik, 0, 100);
    m.pusat[kod] = baru; m.jelajahBulan = idx(p.tahun, p.bulan);
    var r = simpan(p, m, { ap: -CONFIG.PUSAT.jelajahAP, myr: -CONFIG.PUSAT.jelajahMYR }, { kira: true, tindakan: 'dap_jelajah', nama: 'Jelajah Kawasan ' + d.parlimen[kod].n });
    return r.ok ? { ok: true, mesej: 'Jelajah Kawasan ' + d.parlimen[kod].n + ': sokongan Wakil Kongres ' + Math.round(sb[kod]) + '% → ' + Math.round(baru) + '%.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- Pilihan (b): Penyelaras JPKP = Ahli Parlimen DAP kawasan itu (Fasal XIX.2) ---------- */
  function ahliParlimen(p) { var s0 = p && p.pru && p.pru.status; return !!(s0 && s0.jenis === 'MP'); }
  function pegangKetuaBahagian(p) { var J0 = J(); return !!(J0 && J0.getJawatan && J0.getJawatan(p).some(function (j) { return j.kod === 'ketua_bahagian'; })); }
  /** true jika pemain Setiausaha JPKP (ketua_bahagian) yang juga Ahli Parlimen: jawatan dipaparkan sebagai Penyelaras JPKP. */
  function penyelaras(p) { return adalah(p) && ahliParlimen(p) && pegangKetuaBahagian(p); }
  /** Bendera untuk js/parti.js (istilah dinamik); dikemas kini setiap kali kad DAP / bulan diproses. */
  function segarPenyelaras(p) { try { root.__dapPenyelaras = penyelaras(p || S().loadPlayer()); } catch (e) { root.__dapPenyelaras = false; } return root.__dapPenyelaras; }
  /** Bilangan kerusi enjin bagi jawatan pusat DAP: Ahli JTP 30 (Fasal VIII.14), Naib Pengerusi maks. 5 (Fasal X.1(a)). */
  function kerusiJawatan(p, d) { if (!adalah(p) || !d) { return null; } return d.kod === 'ahli_mkt' ? CONFIG.JTP.kerusi : d.kod === 'naib_presiden' ? CONFIG.JTP.naib : null; }
  /** Kuota wanita JTP (Fasal VIII.16): 9 kerusi dikhaskan; calon wanita bersaing untuk kerusi khas (ANDAIAN bonus kekuatan). */
  function bonusJTP(p, d) { if (!adalah(p) || !d || d.kod !== 'ahli_mkt') { return 0; } var j = p.demografik && p.demografik.jantina; return /^p/i.test(String(j || '')) ? CONFIG.JTP.bonusWanita : 0; }

  /* ---------- v13.38: Fasa 2 ---------- */
  function idxP(p) { return idx(p.tahun, p.bulan); }
  function tahunKeahlian(p) { var k = p && p.keahlian; if (!k) { return 99; } return ((parseInt(p.tahun, 10) * 12 + (parseInt(p.bulan, 10) || 1)) - ((parseInt(k.sejakTahun, 10) || p.tahun) * 12 + (parseInt(k.sejakBulan, 10) || 1))) / 12; }
  function hubJTP(p) { var m = st(p); return typeof m.hubJTP === 'number' ? m.hubJTP : CONFIG.HUB.asas; }
  /** Pelarasan peluang dicalonkan PRU (js/pru.js): -0.15 .. +0.15. */
  function adjCalon(p) { return adalah(p) ? Math.round((hubJTP(p) - 50) / 50 * CONFIG.HUB.calon * 1000) / 1000 : 0; }
  /** Fasal XXX: calon PRU mesti ahli >= 2 tahun (kecuali kelulusan JTP). */
  function sekatanCalon(p) { return adalah(p) && tahunKeahlian(p) < CONFIG.PENCALONAN.tahunAhli ? 'Ahli DAP kurang daripada 2 tahun tidak layak menjadi calon pilihan raya (Perlembagaan DAP, Fasal XXX).' : null; }
  function pegangKod(p, kod) { var J0 = J(); return !!(J0 && J0.getJawatan && J0.getJawatan(p).some(function (j) { return j.kod === kod; })); }
  function penggalSA(p) { return Number(st(p).penggalSA) || 0; }
  /** v14.68: Ahli JTP dimenangi di Kongres tahun ini (langkah 2 dalam tab Pemilihan). */
  function ahliJTPTahunIni(p) { var J0 = J(), Y = parseInt(p.tahun, 10); return !!(J0 && J0.getJawatan && J0.getJawatan(p).some(function (j) { return j.kod === 'ahli_mkt' && j.tahun === Y; })); }
  /** v14.68: langkah semasa Pemilihan Pusat DAP: 1 Pencalonan (bulan 1-2), 2 Kongres (bulan 3), 3 Mesyuarat JTP (bulan 4), 4 Keputusan (bulan 5+); 0 di luar tahun Kongres. */
  function langkahPusat(p) {
    if (!adalah(p) || !adalahTahunPemilihan(p, p.tahun)) { return 0; }
    var B = parseInt(p.bulan, 10) || 1;
    return B <= CONFIG.PENCALONAN.bulanAkhir ? 1 : B <= CONFIG.BULAN_PUSAT ? 2 : B === CONFIG.MESYUARAT.bulan ? 3 : 4;
  }
  /** v14.68: lencana "!" pada tab Pemilihan: Ahli JTP belum memilih sasaran Mesyuarat Pertama JTP. */
  function perluSasaran(p) { var mt = mesyuarat(p); return !!(mt && !mt.hasil && !mt.sasaran && !mt.putus && (parseInt(p.bulan, 10) || 1) === CONFIG.MESYUARAT.bulan); }
  function pencalonan(p) { var m = st(p), c = m.pencalonan && m.pencalonan.tahun === parseInt(p.tahun, 10) ? m.pencalonan.n : 0; return c + (pegangKod(p, 'ketua_cawangan') ? 1 : 0); }
  /** Sekatan jawatan (js/jawatan.js): jawatan pegawai JTP tidak dipertandingkan di Kongres; syarat calon Ahli JTP (Fasal XXX). */
  function sekatanJawatan(p, d) {
    if (!adalah(p) || !d) { return null; }
    if (CONFIG.SASARAN[d.kod]) { return CONFIG.SASARAN[d.kod] + ' dipilih oleh 30 ahli Jawatankuasa Tertinggi Pusat dalam Mesyuarat Pertama JTP, bukan di Kongres (Perlembagaan DAP, Fasal X.1). Menangi kerusi Ahli JTP dahulu.'; }
    if (d.kod === 'ahli_mkt') {
      if (tahunKeahlian(p) < CONFIG.PENCALONAN.tahunAhli) { return 'Calon JTP mesti menjadi ahli sekurang-kurangnya 2 tahun (Perlembagaan DAP, Fasal XXX).'; }
      if (pencalonan(p) < CONFIG.PENCALONAN.perlu) { return 'Calon JTP perlu dicalonkan oleh sekurang-kurangnya 2 Cawangan (Perlembagaan DAP, Fasal XXX). Pencalonan semasa: ' + pencalonan(p) + ' / 2.'; }
    }
    return null;
  }
  function statusPencalonan(p) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk DAP.' }; }
    if (!adalahTahunPemilihan(p, p.tahun) || (parseInt(p.bulan, 10) || 1) > CONFIG.PENCALONAN.bulanAkhir) { return { boleh: false, sebab: 'Pencalonan Cawangan dikumpul pada bulan 1 hingga 2 tahun Kongres (seterusnya ' + tahunSeterusnya(p, (parseInt(p.bulan, 10) || 1) > CONFIG.PENCALONAN.bulanAkhir ? p.tahun + 1 : p.tahun) + ').' }; }
    if (pencalonan(p) >= CONFIG.PENCALONAN.perlu) { return { boleh: false, sebab: 'Pencalonan sudah mencukupi.' }; }
    var m = st(p); if (m.pencalonan && m.pencalonan.bulan === idxP(p) && (m.pencalonan.kali || 1) >= CONFIG.PENCALONAN.kali) { return { boleh: false, sebab: 'Pencalonan sudah dicuba bulan ini.' }; }
    if ((Number(p.ap) || 0) < CONFIG.PENCALONAN.ap) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function kumpulPencalonan(o) {
    var p = S().loadPlayer(), s0 = statusPencalonan(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var m = st(p), Y = parseInt(p.tahun, 10), sb = sokonganBahagian(p)[kodPL(p)] || CONFIG.PUSAT.sendiri, r = (o && o.rng) || S().rngBerbenih(hash(String(p.id) + '|calon|' + idxP(p) + (m.pencalonan && m.pencalonan.bulan === idxP(p) ? '|' + (m.pencalonan.kali || 1) : '')));
    if (!m.pencalonan || m.pencalonan.tahun !== Y) { m.pencalonan = { tahun: Y, n: 0 }; }
    var dapat = sb >= CONFIG.PENCALONAN.pasti || r() * 100 < sb; if (dapat) { m.pencalonan.n++; } m.pencalonan.kali = m.pencalonan.bulan === idxP(p) ? (m.pencalonan.kali || 1) + 1 : 1; m.pencalonan.bulan = idxP(p);   // v17.66 (baris 483): dua cubaan sebulan; sokongan tinggi pasti berjaya
    var x = simpan(p, m, { ap: -CONFIG.PENCALONAN.ap }, { kira: true, tindakan: 'dap_calon', nama: 'Kumpul pencalonan Cawangan untuk JTP' });
    return x.ok ? { ok: true, dapat: dapat, mesej: dapat ? 'Satu Cawangan mencalonkan anda ke JTP. Pencalonan: ' + pencalonan(S().loadPlayer()) + ' / 2.' : 'Cawangan yang didekati belum bersedia mencalonkan anda. Naikkan sokongan Bahagian anda.' } : { ok: false, ralat: x.ralat };
  }
  /** Mesyuarat Pertama JTP: dibuka bulan 4 tahun Kongres bagi pemain yang memegang Ahli JTP dimenangi tahun itu. */
  function mesyuarat(p) { var m = st(p); return m.jtp && m.jtp.tahun === parseInt(p.tahun, 10) ? m.jtp : null; }
  function bukaMesyuarat(p, m, ev) {
    var Y = parseInt(p.tahun, 10); if (m.jtp && m.jtp.tahun === Y) { return; }
    var J0 = J(), aj = J0 && J0.getJawatan ? J0.getJawatan(p).filter(function (j) { return j.kod === 'ahli_mkt' && j.tahun === Y; })[0] : null; if (!aj) { return; }
    if (m.hubTahunJTP !== Y) { m.hubJTP = clamp(hubJTP(p) + CONFIG.HUB.ahliJTP, 0, 100); m.hubTahunJTP = Y; }
    var M0 = CONFIG.MESYUARAT, lain = M0.ahli - 1, h = hubJTP({ dap: m }), sok = clamp(Math.round(lain * (0.25 + (h - 50) / 150 + ((Number(p.reputasi) || 50) - 50) / 300)), 3, 20), law = Math.round((lain - sok) * 0.5);
    m.jtp = { tahun: Y, sasaran: null, sokong: sok, lawan: law, belum: lain - sok - law, lobiBulan: null, lobiBil: 0, hasil: null };
    ev.push({ jenis: 'dap', mesej: 'Mesyuarat Pertama JTP dibuka: pilih jawatan sasaran dan lobi rakan JTP bulan ini (' + sok + ' menyokong, ' + m.jtp.belum + ' belum memutuskan).' });
  }
  function statusMesyuarat(p) {
    var mt = mesyuarat(p); if (!adalah(p) || !mt) { return { boleh: false, sebab: 'Mesyuarat Pertama JTP dibuka selepas anda menang kerusi Ahli JTP di Kongres.' }; }
    if (mt.hasil) { return { boleh: false, sebab: 'Mesyuarat Pertama JTP tahun ini sudah selesai.' }; }
    if ((parseInt(p.bulan, 10) || 1) !== CONFIG.MESYUARAT.bulan) { return { boleh: false, sebab: 'Mesyuarat Pertama JTP diadakan pada bulan ' + CONFIG.MESYUARAT.bulan + '.' }; }
    return { boleh: true, sebab: '' };
  }
  function pilihSasaran(kod) {
    var p = S().loadPlayer(), s0 = statusMesyuarat(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    if (kod && !CONFIG.SASARAN[kod]) { return { ok: false, ralat: 'Jawatan tidak sah.' }; }
    if (kod === 'presiden' && penggalSA(p) >= CONFIG.SA_PENGGAL && !tiadaHad(p)) { return { ok: false, ralat: 'Setiausaha Agung tidak boleh memegang jawatan melebihi 3 penggal (Perlembagaan DAP, Fasal X.2(b)).' }; }
    var m = st(p); m.jtp.sasaran = kod || null; m.jtp.putus = true;   // v14.68: sudah memutuskan (termasuk Tidak bertanding)
    var x = simpan(p, m, {}); return x.ok ? { ok: true, mesej: kod ? 'Sasaran anda dalam Mesyuarat Pertama JTP: ' + CONFIG.SASARAN[kod] + '.' : 'Anda tidak bertanding jawatan pegawai JTP.' } : { ok: false, ralat: x.ralat };
  }
  function statusLobi(p) {
    var s0 = statusMesyuarat(p); if (!s0.boleh) { return s0; }
    var mt = mesyuarat(p), M0 = CONFIG.MESYUARAT; if (!mt.sasaran) { return { boleh: false, sebab: 'Pilih jawatan sasaran dahulu.' }; }
    if (mt.belum <= 0) { return { boleh: false, sebab: 'Semua ahli JTP sudah membuat keputusan.' }; }
    if (mt.lobiBulan === idxP(p) && mt.lobiBil >= M0.lobiMaks) { return { boleh: false, sebab: 'Lobi maksimum 3 kali sebulan.' }; }
    if ((Number(p.ap) || 0) < M0.lobiAP) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    if ((Number(p.myr) || 0) < M0.lobiMYR) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function lobi(o) {
    var p = S().loadPlayer(), s0 = statusLobi(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var m = st(p), mt = m.jtp, M0 = CONFIG.MESYUARAT, r = (o && o.rng) || Math.random;
    if (mt.lobiBulan !== idxP(p)) { mt.lobiBulan = idxP(p); mt.lobiBil = 0; } mt.lobiBil++;
    var jadi = r() < M0.lobiPeluang; if (jadi) { mt.belum--; mt.sokong++; } m.hubJTP = clamp(hubJTP(p) + CONFIG.HUB.lobi, 0, 100);
    var x = simpan(p, m, { ap: -M0.lobiAP, myr: -M0.lobiMYR }, { kira: true, tindakan: 'dap_lobi', nama: 'Lobi rakan JTP' });
    return x.ok ? { ok: true, jadi: jadi, mesej: jadi ? 'Seorang ahli JTP bersetuju menyokong anda (' + mt.sokong + ' menyokong).' : 'Ahli JTP yang dilobi belum membuat keputusan.' } : { ok: false, ralat: x.ralat };
  }
  function selesaiMesyuarat(p, m, ev) {
    var mt = m.jtp; if (!mt || mt.hasil || mt.tahun !== parseInt(p.tahun, 10)) { return null; }
    var M0 = CONFIG.MESYUARAT, r = S().rngBerbenih(hash(String(p.id) + '|jtp|' + mt.tahun)), undi = 1 + mt.sokong;
    if (!mt.sasaran) { mt.hasil = { bertanding: false }; return null; }
    for (var i = 0; i < mt.belum; i++) { if (r() < M0.belumSokong) { undi++; } }
    var perlu = mt.sasaran === 'naib_presiden' ? M0.naibMin : M0.majoriti, menang = undi >= perlu;
    mt.hasil = { bertanding: true, undi: undi, perlu: perlu, menang: menang };
    ev.push({ jenis: 'dap', mesej: 'Mesyuarat Pertama JTP: anda memperoleh ' + undi + ' / ' + M0.ahli + ' undi untuk ' + CONFIG.SASARAN[mt.sasaran] + (menang ? '. Anda dipilih.' : ' (perlu ' + perlu + '). Anda kekal Ahli JTP.') });
    if (menang && mt.sasaran === 'presiden') { m.penggalSA = penggalSA({ dap: m }) + 1; }
    return menang ? mt.sasaran : null;
  }

  /* ---------- Anggaran kerusi PH (dipanggil oleh js/paparan.js anggarKerusi dan js/pru.js janaNasional) ---------- */
  /** Sama seperti js/pkr.js: pulang { parti: kerusi PH, rakan: rakan Sabah / Sarawak (GPS, GRS) } bagi Dewan Rakyat (222). */
  function kerusiParlimen(pop, rng) {
    var J0 = 222, parti = clamp(Math.round(J0 * (0.24 + (pop - 30) / 40 * 0.3) + (rng() * 16 - 8)), 30, 150);
    return { parti: parti, rakan: Math.min(J0 - parti, Math.round(J0 * (0.12 + rng() * 0.04))) };
  }
  /** Bahagian kerusi DUN blok kerajaan bagi negeri (kod negeri data peta). */
  function kadarDUN(kodNegeri, pop, rng) {
    var a = CONFIG.DUN_ASAS[String(kodNegeri)]; if (a == null) { a = 0.3; }
    return clamp(a + ((Number(pop) || 45) - 45) / 100 + (rng() * 0.1 - 0.05), 0.02, 0.98);
  }

  /* ---------- Bulanan ---------- */
  /** v14.5 (maklum balas baris 54): tahun Y akan ditangguh pada Januari (PRU dalam 24 bulan sebelum Kongres)? */
  function akanTangguh(p, Y) {
    var m = st(p), pru = p.pru || {}, pruIdx = (parseInt(pru.tahunPRU, 10) || 0) * 12 + (parseInt(pru.bulanPRU, 10) || 1), kIdx = Y * 12 + CONFIG.BULAN_PUSAT;
    return adalahTahunPemilihan(p, Y) && m.tangguhDari !== Y && pruIdx > kIdx && pruIdx - kIdx <= CONFIG.TANGGUH_BULAN;
  }
  function prosesBulan() { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !adalah(pI)) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !adalah(p)) { return { peristiwa: ev }; }
    var m = st(p), own = kodPL(p), Y = parseInt(p.tahun, 10), B = parseInt(p.bulan, 10) || 1, H = CONFIG.HUB, kesan = {}, menangJTP = null;
    Object.keys(m.pusat).forEach(function (k) { var asal = k === own ? CONFIG.PUSAT.sendiri : 40; m.pusat[k] = Math.round((m.pusat[k] + (asal - m.pusat[k]) * 0.02) * 10) / 10; });
    // v13.38: Kongres ditangguh automatik jika dalam 24 bulan sebelum PRU (Fasal VIII.1(c))
    var pru = p.pru || {}, pruIdx = (parseInt(pru.tahunPRU, 10) || 0) * 12 + (parseInt(pru.bulanPRU, 10) || 1), kIdx = Y * 12 + CONFIG.BULAN_PUSAT;
    if (B === 1 && adalahTahunPemilihan(p, Y) && pruIdx > kIdx && pruIdx - kIdx <= CONFIG.TANGGUH_BULAN && m.tangguhDari !== Y) {
      if (typeof m.tangguhDari === 'number' && typeof m.asas === 'number') { m.sejarahTangguh = senaraiTangguh(m); }   // v14.33: simpan penangguhan lama
      m.tangguhDari = Y; m.asas = (parseInt(pru.tahunPRU, 10) || Y) + 1;
      ev.push({ jenis: 'dap', mesej: 'JTP menangguhkan Kongres Kebangsaan ' + Y + ' kerana PRU dijangka dalam 24 bulan; Kongres diadakan pada ' + m.asas + ' (Perlembagaan DAP, Fasal VIII.1(c)).' });
    }
    // v13.38: Mesyuarat Pertama JTP (bulan 4) dan keputusan (bulan 5)
    if (adalahTahunPemilihan({ dap: m }, Y) && B === CONFIG.MESYUARAT.bulan) { bukaMesyuarat(p, m, ev); }
    if (B === CONFIG.MESYUARAT.bulan + 1) { menangJTP = selesaiMesyuarat(p, m, ev); }
    // v13.38: Hubungan JTP: caruman elaun (Fasal IV.12(a)), Integriti, hukuman Jawatankuasa Tatatertib
    var hb = hubJTP({ dap: m }), sts = [pru.status, pru.statusKedua].filter(function (x) { return x && (x.jenis === 'MP' || x.jenis === 'ADUN'); });
    var GJc = modul('MyPolitikGaji', 'gaji.js'), car = sts.length && GJc ? GJc.wakil(p).caruman : 0;   // v16.42: dipotong bersama gaji (kerjaya.js)
    if (car > 0) { hb += H.caruman; }
    var ig = p.integriti && typeof p.integriti.skor === 'number' ? p.integriti.skor : 50; if (ig < 40) { hb += H.integritiRendah; }
    var hk = p.etika && p.etika.hukuman, kunci = hk ? hk.jenis + '|' + hk.tahun + '|' + hk.bulan : null;
    if (kunci && kunci !== m.hukumKunci) { m.hukumKunci = kunci; if (hk.jenis !== 'amaran') { hb += H.hukum; ev.push({ jenis: 'dap', mesej: 'Hukuman Jawatankuasa Tatatertib menjejaskan Hubungan JTP anda (' + H.hukum + ').' }); } }
    m.hubJTP = Math.round(clamp(hb, 0, 100) * 10) / 10;
    var patch = { dap: m };
    if (menangJTP) { var J0 = J(), d = J0 && J0.cariDef ? J0.cariDef(menangJTP) : null; if (d) { Object.assign(patch, J0.terapkan(p, Object.assign({}, d, { jawatan: d.jawatan }), true)); } }
    S().applyEffects(kesan, { kiraTindakan: false, patch: patch });
    if (car > 0) { ev.push({ jenis: 'dap', mesej: 'Caruman elaun wakil rakyat kepada dana parti: RM ' + car + ' (Perlembagaan DAP, Fasal IV.12(a)).' }); }
    // v14.65 (laporan pemain): pemecatan TIDAK lagi mengosongkan kerusi. Perkara 49A(2)(c): wakil rakyat yang dipecat kekal kerusi
    // (Ahli Politik Bebas) dan boleh menyertai parti lain tanpa PRK (js/lompat.js). Dahulu v13.38 mengosongkan kerusi bulan berikutnya.
    segarPenyelaras();
    return { peristiwa: ev };
  }

  return { CONFIG: CONFIG, adalah: adalah, kawasan: kawasan, sebabKuota: sebabKuota, ofset: ofset, lawan: lawan, kerajaanNegeriAwal: kerajaanNegeriAwal,
    adalahTahunPemilihan: adalahTahunPemilihan, tahunLepas: tahunLepas, tahunSeterusnya: tahunSeterusnya,
    sokonganBahagian: sokonganBahagian, perwakilan: perwakilan, ringkasPusat: ringkasPusat, bonusPusat: bonusPusat, statusJelajah: statusJelajah, jelajah: jelajah,
    lantikanSemasa: function () { return null; }, akanTangguh: akanTangguh, kerusiParlimen: kerusiParlimen, kadarDUN: kadarDUN, prosesBulan: prosesBulan,
    wakilCawangan: wakilCawangan, ahliParlimen: ahliParlimen, penyelaras: penyelaras, segarPenyelaras: segarPenyelaras, kerusiJawatan: kerusiJawatan, bonusJTP: bonusJTP,
    tahunKeahlian: tahunKeahlian, hubJTP: hubJTP, adjCalon: adjCalon, sekatanCalon: sekatanCalon, sekatanJawatan: sekatanJawatan, pencalonan: pencalonan, statusPencalonan: statusPencalonan, kumpulPencalonan: kumpulPencalonan,
    mesyuarat: mesyuarat, statusMesyuarat: statusMesyuarat, pilihSasaran: pilihSasaran, statusLobi: statusLobi, lobi: lobi, penggalSA: penggalSA,
    ahliJTPTahunIni: ahliJTPTahunIni, langkahPusat: langkahPusat, perluSasaran: perluSasaran };
});
/* js/dap-ui.js */
;/* ==========================================================================
   Nusa Politik — js/dap-ui.js   (v13.37; v13.38: Fasa 2: Hubungan JTP, Pencalonan Cawangan, Mesyuarat Pertama JTP, caruman, tangguh Kongres; v14.68: langkah JTP dalam tab Pemilihan)
   Kad "DAP: Parti & Kongres Kebangsaan" di tab Profil (logik dalam js/dap.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikDAP, S = W.MyPolitikSave;
  if (!M || !S) { return; }
  var esc = W.NusaAsas.esc;
  function rm(n) { return 'RM ' + Number(n || 0).toLocaleString('en'); }
  function U() { return W.NusaUI || {}; }
  var kv = W.NusaAsas.kv;
  function meter(label, n, nilai) {
    var w = Math.max(0, Math.min(100, Math.round(n))), warna = w >= 50 ? 'var(--success)' : w >= 35 ? 'var(--warning)' : 'var(--danger)';
    return '<div class="loy__row"><div class="loy__label"><span>' + esc(label) + '</span><b>' + esc(nilai) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + w + '"><div class="progress__bar" style="width:' + w + '%;background:' + warna + '"></div></div></div>';
  }
  var pilihKw = null;
  function kad(p) {
    try {
      if (!M.adalah(p)) { return ''; }
      M.segarPenyelaras(p);
      var k = M.kawasan(p), C = M.CONFIG, h = '<section class="card dap-kad"><h2 class="card__title" style="margin:0 0 4px">🚀 DAP: Parti &amp; Kongres Kebangsaan</h2>';
      // Gabungan PH
      h += '<h3 class="pkr-h">Pakatan Harapan</h3><div class="pkr-rakan"><span class="pkr-chip pkr-chip--anda"><img src="assets/images/logo-dap.svg" alt="">DAP</span>' +
        C.RAKAN.map(function (r) { return '<span class="pkr-chip" title="' + esc(r.penuh) + '">' + (r.logo ? '<img src="' + esc(r.logo) + '" alt="">' : '') + esc(r.nama) + '</span>'; }).join('') + '</div>' +
        '<p class="note">Rakan PH dimainkan sebagai NPC. PH memimpin Kerajaan Perpaduan bersama rakan; selepas PRU, rakan gabungan perlu dirundingkan semula. Kerajaan negeri dipimpin PH: ' + esc(C.KERAJAAN_NEGERI.join(', ')) + '.</p>';
      // Kawasan & kuota
      var TGk = W.MyPolitikTukarGabungan, tk = TGk && TGk.teksKerusi ? TGk.teksKerusi(p) : null;   // v17.33 (baris 450)
      h += '<h3 class="pkr-h">' + (tk ? 'Kawasan' : 'Kawasan &amp; kuota PH') + '</h3>';
      if (k.parlimen) {
        h += kv('Kawasan ' + esc(k.parlimen.n), 'Pengundi bukan Bumiputera ' + Math.round((100 - k.parlimen.m) * 10) / 10 + '% · kubu DAP #' + k.parlimen.r + ' / ' + k.bilBahagian) +   // v13.93
          kv('Wakil Kongres kawasan ini', M.perwakilan(k.parlimen.kod) + ' wakil · ' + (k.parlimen.c || 0) + ' Cawangan layak') +
          kv('Penyelaras JPKP', M.penyelaras(p) ? '✅ Anda (Ahli Parlimen)' : M.ahliParlimen(p) ? 'Ahli Parlimen DAP kawasan ini' : 'Ahli Parlimen DAP kawasan ini (NPC)') +
          kv('Kerusi Parlimen', tk ? tk : k.kuotaPL ? '✅ dalam kuota DAP (' + C.KUOTA_PARLIMEN + ')' : '⛔ untuk rakan PH (kuota DAP ' + C.KUOTA_PARLIMEN + ')') +
          kv('Kerusi DUN', k.dun ? esc(k.dun.n) + ' · ' + (tk ? tk : k.kuotaDUN ? '✅ dalam kuota (' + C.KUOTA_DUN + ')' : '⛔ untuk rakan PH (kuota ' + C.KUOTA_DUN + ')') : 'Tiada DUN');
      }
      var seterus = M.tahunSeterusnya(p, p.tahun), kini = M.adalahTahunPemilihan(p, p.tahun);
      h += kv('Pemilihan parti', kini ? '🗳️ Tahun ini (' + p.tahun + ')' : 'Seterusnya ' + seterus + ' (setiap 3 tahun)');
      // Pemilihan Pusat
      var r = M.ringkasPusat(p), sj = M.statusJelajah(p);
      h += '<h3 class="pkr-h">Kongres Kebangsaan: Wakil Cawangan</h3><p class="note">Kongres Kebangsaan memilih 30 ahli Jawatankuasa Tertinggi Pusat setiap 3 tahun; 30% kerusi dikhaskan untuk calon wanita. Setiap Wakil mengundi 30 calon. Cawangan dengan 25 hingga 50 ahli berbayar menghantar 2 Wakil, ditambah 1 bagi 51 hingga 100 ahli dan 1 lagi bagi setiap 100 ahli seterusnya (Perlembagaan DAP, Fasal VIII). Ahli JTP kemudian memilih Setiausaha Agung, Pengerusi Kebangsaan dan Naib Pengerusi Kebangsaan sesama sendiri (Fasal X).</p>' +
        '<p class="note pkr-panduan">Naikkan sokongan Wakil sebelum Kongres Kebangsaan. Jelajah: +' + C.PUSAT.jelajahNaik + '% di satu kawasan pilihan, sekali sebulan.</p>' +
        meter('Sokongan Wakil Kongres', r.purata, r.sokongUndi + ' / ' + r.pengundi) + kv('Kawasan condong kepada anda', r.condong + ' / ' + r.bilBahagian);
      if (!pilihKw || !r.senarai.some(function (x) { return x.kod === pilihKw; })) { pilihKw = r.senarai[0] && r.senarai[0].kod; }
      h += '<label class="note" for="dap-kw">Kawasan untuk dijelajah</label><select id="dap-kw" class="select" style="width:100%;margin:4px 0 6px" data-dap-kw>' +
        r.senarai.map(function (x) { return '<option value="' + esc(x.kod) + '"' + (x.kod === pilihKw ? ' selected' : '') + '>' + esc(x.nama) + ' · ' + x.sokongan + '% · ' + x.wakil + ' wakil</option>'; }).join('') + '</select>' +
        '<button type="button" class="btn btn--sm btn--ghost" data-dap="jelajah"' + (sj.boleh ? '' : ' disabled') + '>🚗 Jelajah Kawasan (' + C.PUSAT.jelajahAP + ' AP, ' + rm(C.PUSAT.jelajahMYR) + ', +' + C.PUSAT.jelajahNaik + '%)</button>' + (sj.boleh ? '' : ' <small class="note">' + esc(sj.sebab) + '</small>');
      h += fasa2(p, C);
      return h + '<p class="note" style="margin-top:8px">Struktur ikut Perlembagaan DAP (seperti pada 22.10.2019); kuota kerusi dan kekuatan negeri ialah andaian permainan.</p></section>';
    } catch (e) { return ''; }
  }
  /* ---------- v13.38: Fasa 2 ---------- */
  function butang(aksi, label, st0, extra) { return '<button type="button" class="btn btn--sm btn--ghost" data-dap="' + aksi + '"' + (extra || '') + (st0.boleh ? '' : ' disabled') + '>' + label + '</button>'; }
  function sebab(st0) { return st0.boleh ? '' : '<p class="note" style="margin:4px 0 0">' + esc(st0.sebab) + '</p>'; }
  function titik(n, w) { var x = ''; for (var i = 0; i < n; i++) { x += '<i style="background:' + w + '"></i>'; } return x; }
  function fasa2(p, C) {
    var h = '', H = C.HUB, hb = M.hubJTP(p), m = p.dap || {};
    // Hubungan JTP
    h += '<h3 class="pkr-h">🎯 Hubungan JTP</h3>' + meter('Hubungan JTP', hb, Math.round(hb) + ' / 100') +
      '<p class="note">Pemilihan calon pilihan raya ialah hak mutlak Jawatankuasa Tertinggi Pusat (Perlembagaan DAP, Fasal XII). Hubungan JTP memberi ±' + Math.round(H.calon * 100) + ' mata peluang dicalonkan. Naik apabila menjadi Ahli JTP (+' + H.ahliJTP + '), mencarum elaun (+' + H.caruman + ' sebulan) atau melobi rakan JTP (+' + H.lobi + '); turun apabila dihukum Jawatankuasa Tatatertib (' + H.hukum + ') atau skor Integriti bawah 40 (' + H.integritiRendah + ' sebulan).</p>' +
      kv('Tempoh keahlian', Math.floor(M.tahunKeahlian(p)) + ' tahun' + (M.tahunKeahlian(p) < C.PENCALONAN.tahunAhli ? ' ⚠️ perlu 2 tahun untuk calon JTP dan calon PRU' : ' ✅'));
    // v14.68: Pencalonan Cawangan dan Mesyuarat Pertama JTP dipindah ke tab Pemilihan › Pemilihan Pusat
    h += '<div class="dap-pautan"><b>🔗 Pencalonan Cawangan &amp; Mesyuarat Pertama JTP</b><p class="note" style="margin:2px 0 6px">Kini di tab Pemilihan › Pemilihan Pusat, bersama pendaftaran Ahli JTP.</p>' +
      '<button type="button" class="btn btn--sm btn--primary" data-act="ke-tab" data-v="pemilihan">Buka tab Pemilihan</button></div>';
    // Peraturan Kongres dan caruman
    h += '<h3 class="pkr-h">⏳ Kongres &amp; caruman</h3>' +
      (typeof m.tangguhDari === 'number' ? kv('Kongres ditangguh', m.tangguhDari + ' → ' + m.asas) : '') +
      '<p class="note">Jika Kongres jatuh dalam 24 bulan sebelum PRU, JTP menangguhkannya; Kongres diadakan selepas PRU (Perlembagaan DAP, Fasal VIII.1(c)). Wakil rakyat mencarum ' + Math.round(C.CARUMAN.kadar * 100) + '% elaun kepada dana parti (Fasal IV.12(a)). Wakil rakyat yang terus ingkar arahan parti hilang keahlian secara automatik dan kerusinya dikosongkan (pindaan 2022); yang dipecat atas sebab lain kekal kerusi (Perkara 49A).</p>';
    return h;
  }
  /* ---------- v14.68: langkah JTP dalam tab Pemilihan › Pemilihan Pusat ---------- */
  var LANGKAH = [['1. Pencalonan', 'bulan 1–2'], ['2. Kongres', 'bulan 3'], ['3. Mesyuarat JTP', 'bulan 4'], ['4. Keputusan', 'bulan 5']];
  function pusat(p) {
    try {
      if (!M.adalah(p) || !M.langkahPusat) { return null; }
      var C = M.CONFIG, MS = C.MESYUARAT, L = M.langkahPusat(p), mt = M.mesyuarat(p), menang = M.ahliJTPTahunIni(p), sp = M.statusPencalonan(p), sm = M.statusMesyuarat(p);
      var a = '<div class="dap-langkah" role="list" aria-label="Langkah Pemilihan Pusat DAP">' + LANGKAH.map(function (x, i) {
        var n = i + 1, siap = L > n || (n === 4 && mt && mt.hasil), kl = siap ? ' is-siap' : L === n ? ' is-kini' : '';
        return '<span role="listitem" class="dap-langkah__b' + kl + '"' + (L === n ? ' aria-current="step"' : '') + '>' + x[0] + '<small>' + x[1] + '</small></span>'; }).join('') + '</div>';
      if (!L) { a += '<p class="note">Kongres Kebangsaan seterusnya: ' + M.tahunSeterusnya(p, p.tahun) + ' (setiap 3 tahun). Langkah di bawah dibuka pada tahun Kongres.</p>'; }
      // Langkah 1
      a += '<h3 class="pkr-h">📋 Langkah 1: Pencalonan Cawangan</h3><p class="note">Calon JTP mesti dicalonkan oleh sekurang-kurangnya 2 Cawangan dan menjadi ahli sekurang-kurangnya 2 tahun (Perlembagaan DAP, Fasal XXX). Pengerusi Cawangan mendapat 1 pencalonan daripada Cawangannya sendiri.</p>' +
        kv('Pencalonan', M.pencalonan(p) + ' / ' + C.PENCALONAN.perlu + (M.pencalonan(p) >= C.PENCALONAN.perlu ? ' ✅' : '')) +
        kv('Tempoh keahlian', Math.floor(M.tahunKeahlian(p)) + ' tahun' + (M.tahunKeahlian(p) < C.PENCALONAN.tahunAhli ? ' ⚠️ perlu 2 tahun' : ' ✅')) +
        butang('calon', '📨 Kumpul Pencalonan Cawangan (' + C.PENCALONAN.ap + ' AP)', sp) + sebab(sp);
      // Langkah 2
      a += '<h3 class="pkr-h">🗳️ Langkah 2: Kongres Kebangsaan (Ahli JTP)</h3>' +
        (menang ? kv('Ahli JTP', '✅ Dipilih di Kongres ' + p.tahun) : L > 2 ? kv('Ahli JTP', 'Tidak dipilih tahun ini') : '<p class="note">Daftar bertanding Ahli JTP di bawah. Wakil Cawangan mengundi di Kongres pada bulan ' + C.BULAN_PUSAT + '.</p>');
      // Langkah 3 & 4
      var b = '<h3 class="pkr-h">🏛️ Langkah 3: Mesyuarat Pertama JTP</h3><p class="note">30 ahli JTP memilih Setiausaha Agung, Pengerusi Kebangsaan dan Naib Pengerusi Kebangsaan dari kalangan mereka (Perlembagaan DAP, Fasal X.1). Perlu ' + MS.majoriti + ' / ' + MS.ahli + ' undi untuk Setiausaha Agung atau Pengerusi Kebangsaan; Naib Pengerusi sekurang-kurangnya ' + MS.naibMin + ' undi. Setiausaha Agung maksimum ' + C.SA_PENGGAL + ' penggal (Fasal X.2(b)).</p>';
      if (mt) {
        b += '<div class="dap-titik">' + titik(1, '#E50019') + titik(mt.sokong, '#2e7d32') + titik(mt.belum, '#bdbdbd') + titik(mt.lawan, '#455a64') + '</div>' +
          kv('Undian', 'Anda · ' + mt.sokong + ' menyokong · ' + mt.belum + ' belum memutuskan · ' + mt.lawan + ' menyokong lawan') +
          kv('Sasaran', mt.sasaran ? esc(C.SASARAN[mt.sasaran]) : mt.putus ? 'Tidak bertanding' : 'Belum dipilih');
        if (!mt.hasil) {
          b += Object.keys(C.SASARAN).map(function (k) { return butang('sasaran', esc(C.SASARAN[k]), sm, ' data-kod="' + k + '"'); }).join(' ') + ' ' + butang('sasaran', 'Tidak bertanding', sm, ' data-kod=""') + sebab(sm);
          var sl = M.statusLobi(p); b += '<div style="margin-top:6px">' + butang('lobi', '🤝 Lobi rakan JTP (' + MS.lobiAP + ' AP, ' + rm(MS.lobiMYR) + ')', sl) + sebab(sl) + '</div>';
        }
      } else { b += '<p class="note">' + esc(sm.sebab) + '</p>'; }
      b += kv('Penggal Setiausaha Agung anda', M.penggalSA(p) + (W.MyPolitikHadPenggal && W.MyPolitikHadPenggal.tiada(p) ? ' · tiada had' : ' / ' + C.SA_PENGGAL));
      b += '<h3 class="pkr-h">📣 Langkah 4: Keputusan</h3>' + (mt && mt.hasil ? kv('Keputusan', mt.hasil.bertanding ? mt.hasil.undi + ' / ' + MS.ahli + ' undi · ' + (mt.hasil.menang ? '✅ dipilih' : '❌ tidak dipilih') : 'Tidak bertanding') : '<p class="note">Keputusan Mesyuarat Pertama JTP diumumkan pada awal bulan ' + (MS.bulan + 1) + ' dan direkodkan dalam Kronik.</p>');
      return { papar: L > 0, atas: a, bawah: b, buka: L === 3 && !!mt, seru: !!(M.perluSasaran && M.perluSasaran(p)) };
    } catch (e) { return null; }
  }
  W.document.addEventListener('change', function (ev) { var t = ev.target; if (t && t.hasAttribute && t.hasAttribute('data-dap-kw')) { pilihKw = t.value; } });
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-dap]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-dap'), r = a === 'jelajah' ? M.jelajah(pilihKw) : a === 'calon' ? M.kumpulPencalonan() : a === 'lobi' ? M.lobi()
      : a === 'sasaran' ? M.pilihSasaran(b.getAttribute('data-kod') || null) : null;
    if (!r) { return; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.pkr-h{font-size:.92rem;margin:12px 0 4px}.pkr-rakan{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0}.pkr-chip{display:inline-flex;align-items:center;gap:5px;border:2px solid var(--garis,var(--border));border-radius:10px;padding:3px 8px;font-size:.8rem;font-weight:700;opacity:.75}' +
    '.pkr-chip img{width:26px;height:18px;object-fit:contain;border-radius:3px;background:#fff}.pkr-chip--anda{opacity:1;border-color:#00AEEF}';
  st.textContent += '.dap-titik{display:flex;flex-wrap:wrap;gap:3px;margin:6px 0}.dap-titik i{display:inline-block;width:13px;height:13px;border-radius:50%}';
  W.document.head.appendChild(st);
  W.MyPolitikDAPUI = { kad: kad, pusat: pusat };
})(window);
/* js/umno-data.js */
;/* Dijana oleh tools/build-umno.js. Jangan sunting dengan tangan. Bahagian UMNO (andaian permainan): semua kawasan Parlimen kecuali Sarawak; d = bilangan Daerah Mengundi, w = perwakilan Mesyuarat Perwakilan Bahagian (70 + 6 x d). */
(function (r) { var d = {"bahagian":{"P.001":{"n":"Padang Besar","ng":"9","d":27,"w":232},"P.002":{"n":"Kangar","ng":"9","d":31,"w":256},"P.003":{"n":"Arau","ng":"9","d":30,"w":250},"P.004":{"n":"Langkawi","ng":"2","d":27,"w":232},"P.005":{"n":"Jerlun","ng":"2","d":35,"w":280},"P.006":{"n":"Kubang Pasu","ng":"2","d":44,"w":334},"P.007":{"n":"Padang Terap","ng":"2","d":31,"w":256},"P.008":{"n":"Pokok Sena","ng":"2","d":52,"w":382},"P.009":{"n":"Alor Setar","ng":"2","d":52,"w":382},"P.010":{"n":"Kuala Kedah","ng":"2","d":52,"w":382},"P.011":{"n":"Pendang","ng":"2","d":44,"w":334},"P.012":{"n":"Jerai","ng":"2","d":53,"w":388},"P.013":{"n":"Sik","ng":"2","d":30,"w":250},"P.014":{"n":"Merbok","ng":"2","d":40,"w":310},"P.015":{"n":"Sungai Petani","ng":"2","d":50,"w":370},"P.016":{"n":"Baling","ng":"2","d":78,"w":538},"P.017":{"n":"Padang Serai","ng":"2","d":43,"w":328},"P.018":{"n":"Kulim-Bandar Baharu","ng":"2","d":41,"w":316},"P.019":{"n":"Tumpat","ng":"3","d":52,"w":382},"P.020":{"n":"Pengkalan Chepa","ng":"3","d":32,"w":262},"P.021":{"n":"Kota Bharu","ng":"3","d":33,"w":268},"P.022":{"n":"Pasir Mas","ng":"3","d":35,"w":280},"P.023":{"n":"Rantau Panjang","ng":"3","d":38,"w":298},"P.024":{"n":"Kubang Kerian","ng":"3","d":40,"w":310},"P.025":{"n":"Bachok","ng":"3","d":50,"w":370},"P.026":{"n":"Ketereh","ng":"3","d":29,"w":244},"P.027":{"n":"Tanah Merah","ng":"3","d":33,"w":268},"P.028":{"n":"Pasir Puteh","ng":"3","d":48,"w":358},"P.029":{"n":"Machang","ng":"3","d":36,"w":286},"P.030":{"n":"Jeli","ng":"3","d":28,"w":238},"P.031":{"n":"Kuala Krai","ng":"3","d":44,"w":334},"P.032":{"n":"Gua Musang","ng":"3","d":46,"w":346},"P.033":{"n":"Besut","ng":"11","d":45,"w":340},"P.034":{"n":"Setiu","ng":"11","d":49,"w":364},"P.035":{"n":"Kuala Nerus","ng":"11","d":37,"w":292},"P.036":{"n":"Kuala Terengganu","ng":"11","d":41,"w":316},"P.037":{"n":"Marang","ng":"11","d":45,"w":340},"P.038":{"n":"Hulu Terengganu","ng":"11","d":52,"w":382},"P.039":{"n":"Dungun","ng":"11","d":49,"w":364},"P.040":{"n":"Kemaman","ng":"11","d":48,"w":358},"P.041":{"n":"Kepala Batas","ng":"7","d":29,"w":244},"P.042":{"n":"Tasek Gelugor","ng":"7","d":27,"w":232},"P.043":{"n":"Bagan","ng":"7","d":24,"w":214},"P.044":{"n":"Permatang Pauh","ng":"7","d":28,"w":238},"P.045":{"n":"Bukit Mertajam","ng":"7","d":26,"w":226},"P.046":{"n":"Batu Kawan","ng":"7","d":24,"w":214},"P.047":{"n":"Nibong Tebal","ng":"7","d":25,"w":220},"P.048":{"n":"Bukit Bendera","ng":"7","d":30,"w":250},"P.049":{"n":"Tanjong","ng":"7","d":37,"w":292},"P.050":{"n":"Jelutong","ng":"7","d":27,"w":232},"P.051":{"n":"Bukit Gelugor","ng":"7","d":27,"w":232},"P.052":{"n":"Bayan Baru","ng":"7","d":25,"w":220},"P.053":{"n":"Balik Pulau","ng":"7","d":22,"w":202},"P.054":{"n":"Gerik","ng":"8","d":22,"w":202},"P.055":{"n":"Lenggong","ng":"8","d":33,"w":268},"P.056":{"n":"Larut","ng":"8","d":46,"w":346},"P.057":{"n":"Parit Buntar","ng":"8","d":32,"w":262},"P.058":{"n":"Bagan Serai","ng":"8","d":45,"w":340},"P.059":{"n":"Bukit Gantang","ng":"8","d":37,"w":292},"P.060":{"n":"Taiping","ng":"8","d":42,"w":322},"P.061":{"n":"Padang Rengas","ng":"8","d":31,"w":256},"P.062":{"n":"Sungai Siput","ng":"8","d":38,"w":298},"P.063":{"n":"Tambun","ng":"8","d":37,"w":292},"P.064":{"n":"Ipoh Timor","ng":"8","d":35,"w":280},"P.065":{"n":"Ipoh Barat","ng":"8","d":30,"w":250},"P.066":{"n":"Batu Gajah","ng":"8","d":34,"w":274},"P.067":{"n":"Kuala Kangsar","ng":"8","d":26,"w":226},"P.068":{"n":"Beruas","ng":"8","d":46,"w":346},"P.069":{"n":"Parit","ng":"8","d":37,"w":292},"P.070":{"n":"Kampar","ng":"8","d":51,"w":376},"P.071":{"n":"Gopeng","ng":"8","d":33,"w":268},"P.072":{"n":"Tapah","ng":"8","d":37,"w":292},"P.073":{"n":"Pasir Salak","ng":"8","d":53,"w":388},"P.074":{"n":"Lumut","ng":"8","d":26,"w":226},"P.075":{"n":"Bagan Datuk","ng":"8","d":41,"w":316},"P.076":{"n":"Teluk Intan","ng":"8","d":37,"w":292},"P.077":{"n":"Tanjong Malim","ng":"8","d":49,"w":364},"P.078":{"n":"Cameron Highlands","ng":"6","d":29,"w":244},"P.079":{"n":"Lipis","ng":"6","d":42,"w":322},"P.080":{"n":"Raub","ng":"6","d":39,"w":304},"P.081":{"n":"Jerantut","ng":"6","d":54,"w":394},"P.082":{"n":"Indera Mahkota","ng":"6","d":24,"w":214},"P.083":{"n":"Kuantan","ng":"6","d":25,"w":220},"P.084":{"n":"Paya Besar","ng":"6","d":24,"w":214},"P.085":{"n":"Pekan","ng":"6","d":56,"w":406},"P.086":{"n":"Maran","ng":"6","d":33,"w":268},"P.087":{"n":"Kuala Krau","ng":"6","d":34,"w":274},"P.088":{"n":"Temerloh","ng":"6","d":44,"w":334},"P.089":{"n":"Bentong","ng":"6","d":40,"w":310},"P.090":{"n":"Bera","ng":"6","d":36,"w":286},"P.091":{"n":"Rompin","ng":"6","d":38,"w":298},"P.092":{"n":"Sabak Bernam","ng":"10","d":32,"w":262},"P.093":{"n":"Sungai Besar","ng":"10","d":30,"w":250},"P.094":{"n":"Hulu Selangor","ng":"10","d":50,"w":370},"P.095":{"n":"Tanjong Karang","ng":"10","d":34,"w":274},"P.096":{"n":"Kuala Selangor","ng":"10","d":37,"w":292},"P.097":{"n":"Selayang","ng":"10","d":43,"w":328},"P.098":{"n":"Gombak","ng":"10","d":47,"w":352},"P.099":{"n":"Ampang","ng":"10","d":37,"w":292},"P.100":{"n":"Pandan","ng":"10","d":34,"w":274},"P.101":{"n":"Hulu Langat","ng":"10","d":41,"w":316},"P.102":{"n":"Bangi","ng":"10","d":53,"w":388},"P.103":{"n":"Puchong","ng":"10","d":35,"w":280},"P.104":{"n":"Subang","ng":"10","d":49,"w":364},"P.105":{"n":"Petaling Jaya","ng":"10","d":56,"w":406},"P.106":{"n":"Damansara","ng":"10","d":57,"w":412},"P.107":{"n":"Sungai Buloh","ng":"10","d":28,"w":238},"P.108":{"n":"Shah Alam","ng":"10","d":40,"w":310},"P.109":{"n":"Kapar","ng":"10","d":44,"w":334},"P.110":{"n":"Klang","ng":"10","d":56,"w":406},"P.111":{"n":"Kota Raja","ng":"10","d":46,"w":346},"P.112":{"n":"Kuala Langat","ng":"10","d":45,"w":340},"P.113":{"n":"Sepang","ng":"10","d":51,"w":376},"P.114":{"n":"Kepong","ng":"14","d":19,"w":184},"P.115":{"n":"Batu","ng":"14","d":23,"w":208},"P.116":{"n":"Wangsa Maju","ng":"14","d":21,"w":196},"P.117":{"n":"Segambut","ng":"14","d":24,"w":214},"P.118":{"n":"Setiawangsa","ng":"14","d":17,"w":172},"P.119":{"n":"Titiwangsa","ng":"14","d":20,"w":190},"P.120":{"n":"Bukit Bintang","ng":"14","d":28,"w":238},"P.121":{"n":"Lembah Pantai","ng":"14","d":18,"w":178},"P.122":{"n":"Seputeh","ng":"14","d":22,"w":202},"P.123":{"n":"Cheras","ng":"14","d":24,"w":214},"P.124":{"n":"Bandar Tun Razak","ng":"14","d":19,"w":184},"P.125":{"n":"Putrajaya","ng":"16","d":7,"w":112},"P.126":{"n":"Jelebu","ng":"5","d":35,"w":280},"P.127":{"n":"Jempol","ng":"5","d":40,"w":310},"P.128":{"n":"Seremban","ng":"5","d":41,"w":316},"P.129":{"n":"Kuala Pilah","ng":"5","d":55,"w":400},"P.130":{"n":"Rasah","ng":"5","d":35,"w":280},"P.131":{"n":"Rembau","ng":"5","d":51,"w":376},"P.132":{"n":"Port Dickson","ng":"5","d":32,"w":262},"P.133":{"n":"Tampin","ng":"5","d":30,"w":250},"P.134":{"n":"Masjid Tanah","ng":"4","d":30,"w":250},"P.135":{"n":"Alor Gajah","ng":"4","d":41,"w":316},"P.136":{"n":"Tangga Batu","ng":"4","d":24,"w":214},"P.137":{"n":"Hang Tuah Jaya","ng":"4","d":32,"w":262},"P.138":{"n":"Kota Melaka","ng":"4","d":46,"w":346},"P.139":{"n":"Jasin","ng":"4","d":38,"w":298},"P.140":{"n":"Segamat","ng":"1","d":43,"w":328},"P.141":{"n":"Sekijang","ng":"1","d":26,"w":226},"P.142":{"n":"Labis","ng":"1","d":34,"w":274},"P.143":{"n":"Pagoh","ng":"1","d":47,"w":352},"P.144":{"n":"Ledang","ng":"1","d":49,"w":364},"P.145":{"n":"Bakri","ng":"1","d":34,"w":274},"P.146":{"n":"Muar","ng":"1","d":33,"w":268},"P.147":{"n":"Parit Sulong","ng":"1","d":43,"w":328},"P.148":{"n":"Ayer Hitam","ng":"1","d":27,"w":232},"P.149":{"n":"Sri Gading","ng":"1","d":30,"w":250},"P.150":{"n":"Batu Pahat","ng":"1","d":44,"w":334},"P.151":{"n":"Simpang Renggam","ng":"1","d":26,"w":226},"P.152":{"n":"Kluang","ng":"1","d":40,"w":310},"P.153":{"n":"Sembrong","ng":"1","d":29,"w":244},"P.154":{"n":"Mersing","ng":"1","d":44,"w":334},"P.155":{"n":"Tenggara","ng":"1","d":26,"w":226},"P.156":{"n":"Kota Tinggi","ng":"1","d":30,"w":250},"P.157":{"n":"Pengerang","ng":"1","d":25,"w":220},"P.158":{"n":"Tebrau","ng":"1","d":44,"w":334},"P.159":{"n":"Pasir Gudang","ng":"1","d":42,"w":322},"P.160":{"n":"Johor Bahru","ng":"1","d":40,"w":310},"P.161":{"n":"Pulai","ng":"1","d":40,"w":310},"P.162":{"n":"Iskandar Puteri","ng":"1","d":46,"w":346},"P.163":{"n":"Kulai","ng":"1","d":44,"w":334},"P.164":{"n":"Pontian","ng":"1","d":36,"w":286},"P.165":{"n":"Tanjung Piai","ng":"1","d":27,"w":232},"P.166":{"n":"Labuan","ng":"15","d":17,"w":172},"P.167":{"n":"Kudat","ng":"12","d":49,"w":364},"P.168":{"n":"Kota Marudu","ng":"12","d":57,"w":412},"P.169":{"n":"Kota Belud","ng":"12","d":44,"w":334},"P.170":{"n":"Tuaran","ng":"12","d":40,"w":310},"P.171":{"n":"Sepanggar","ng":"12","d":26,"w":226},"P.172":{"n":"Kota Kinabalu","ng":"12","d":22,"w":202},"P.173":{"n":"Putatan","ng":"12","d":17,"w":172},"P.174":{"n":"Penampang","ng":"12","d":20,"w":190},"P.175":{"n":"Papar","ng":"12","d":20,"w":190},"P.176":{"n":"Kimanis","ng":"12","d":19,"w":184},"P.177":{"n":"Beaufort","ng":"12","d":24,"w":214},"P.178":{"n":"Sipitang","ng":"12","d":30,"w":250},"P.179":{"n":"Ranau","ng":"12","d":52,"w":382},"P.180":{"n":"Keningau","ng":"12","d":37,"w":292},"P.181":{"n":"Tenom","ng":"12","d":22,"w":202},"P.182":{"n":"Pensiangan","ng":"12","d":36,"w":286},"P.183":{"n":"Beluran","ng":"12","d":37,"w":292},"P.184":{"n":"Libaran","ng":"12","d":25,"w":220},"P.185":{"n":"Batu Sapi","ng":"12","d":13,"w":148},"P.186":{"n":"Sandakan","ng":"12","d":17,"w":172},"P.187":{"n":"Kinabatangan","ng":"12","d":27,"w":232},"P.188":{"n":"Lahad Datu","ng":"12","d":31,"w":256},"P.189":{"n":"Semporna","ng":"12","d":32,"w":262},"P.190":{"n":"Tawau","ng":"12","d":23,"w":208},"P.191":{"n":"Kalabakan","ng":"12","d":21,"w":196}}}; if (typeof module === 'object' && module.exports) { module.exports = d; } r.MyPolitikUMNOData = d; })(typeof globalThis !== 'undefined' ? globalThis : this);
/* js/umno.js */
;/* ==========================================================================
   Nusa Politik — js/umno.js   (v13.5)
   Mekanik pemilihan UMNO mengikut Perlembagaan UMNO 2025 (Fasa B, dipersetujui dalam mockup):
     - pimpinan Pusat (Presiden, Timbalan Presiden, 3 Naib Presiden, 25 MKT) diundi oleh perwakilan Mesyuarat Perwakilan Bahagian
       di 191 Bahagian (Fasal 9.3, 14.5.4); Ketua sayap Malaysia diundi oleh Mesyuarat Perwakilan sayap Bahagian (Fasal 9.4)
     - takwim: Cawangan bulan 4-5, Bahagian + Pusat bulan 6, PAU bulan 9 (Fasal 14.3, 17.3; js/calendar.js)
     - MKT menangguhkan pemilihan selepas PRU (Fasal 10.16): automatik jika PRU dijangka dalam 12 bulan selepas musim biasa
       dan pemilihan sudah diadakan dalam penggal Parlimen semasa; musim khas dalam 6 bulan selepas PRU; kitaran 3 tahun bermula semula
     - kuasa lantikan Ketua Cawangan / Ketua Bahagian (Fasal 18.1.8, 15.1.8) dan Presiden (Fasal 9.8.1); mohon lantikan Presiden
     - Perhimpunan Agung Khas (Fasal 8.5, 9.12); Tempoh Pemilihan Tataetika (Perkara 2.1.2, 5.5, 5.6)
   State: p.umno = { kit:{ biasa, tangguh, khas, lepas:[{tahun,i,khas}], putus:{} }, pusat:{kod:sokongan}, jelajahBulan, penerangan:{bulan,negeri},
                     lantikKetua:{cawangan,bahagian}, belia, lantikPresiden, lantikPresidenPilihan, lantikan, lantikanIdx, mohonBulan, notis }
   SEMUA ANGKA BERTANDA ANDAIAN IALAH ANDAIAN PERMAINAN (dipersetujui dalam mockup Fasa B).
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikUMNO = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function DATA() { return modul('MyPolitikUMNOData', 'umno-data.js') || { bahagian: {} }; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(t, b) { return (parseInt(t, 10) || 0) * 12 + (parseInt(b, 10) || 1); }
  function dariIdx(i) { return { tahun: Math.floor((i - 1) / 12), bulan: ((i - 1) % 12) + 1 }; }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }

  var CONFIG = {
    TAHUN_MULA: 2026, KITARAN_TAHUN: 3,
    BIASA: { c1: 4, c2: 5, b: 6, a: 9 },                     // takwim biasa (Fasal 14.3, 17.3)
    PRU_LALU: idx(2022, 11),                                 // PRU-15 (permulaan penggal Parlimen semasa)
    TANGGUH: { jangkaBulan: 12, selamat: 6 },                // ANDAIAN: PRU dijangka dalam 12 bulan selepas musim biasa; jika PRU belum berlaku menjelang bulan 6 tahun berikutnya, musim biasa diadakan
    TEMPOH: 6,                                               // Tempoh Pemilihan: 6 bulan sebelum musim Cawangan hingga 6 bulan selepas undi Pusat (Tataetika 2.1.2)
    PUSAT: { sendiri: 60, lain: [30, 45], bonusSkala: 0.3, jelajahAP: 2, jelajahMYR: 2000, jelajahNaik: 8, penerangAP: 1, penerangMYR: 500, penerangNaik: 3, pangkatMin: 7 },
    KETUA: { setia: { ajk: 5, akarUmbi: -1 }, puak: { akarUmbi: 4, ajk: -1 }, muda: { belia: 5, ajk: 2 } },
    LANTIKAN: [
      { kod: 'ahli_mkt_lantikan', jawatan: 'Ahli MKT (Lantikan Presiden)', ip: 6, pusat: 4 },
      { kod: 'setiausaha_agung', jawatan: 'Setiausaha Agung', ip: 10, pusat: 6 },
      { kod: 'bendahari_agung', jawatan: 'Bendahari Agung', ip: 8, pusat: 5 },
      { kod: 'ketua_penerangan', jawatan: 'Ketua Penerangan', ip: 8, pusat: 5 }
    ],
    MOHON: { ap: 2, faktor: 0.8, dekatLalai: 30, pangkatMin: 7 },
    PAK: { sokongan: 25, peluang: 0.10, kadar: 0.03, maks: 0.6 },               // Perhimpunan Agung Khas (Fasal 8.5, 9.12)
    ETIKA: { jamuan: 1.5, lobi: { tahap: 'kelabu', modal: -1, risiko: 6, tambahRisiko: 4, berat: 1, perkara: 'Melobi Ketua Bahagian sebagai ejen calon dalam Tempoh Pemilihan (Tataetika Perkara 5.5)', fasal: 'Tataetika 5.5' } }
  };

  function adalah(p) { return !!p && (!p.parti || p.parti === 'UMNO'); }
  /** Simpanan lama (sebelum v13.5) yang berada di tengah musim pemilihan: takwim dan peraturan lama sehingga tahun berikutnya. */
  function lama(p) { return !!(p && p.umno && p.umno.lama && p.umno.lama === parseInt(p.tahun, 10)); }
  /** Peraturan Fasa B (Pusat diundi di Bahagian, PAU tanpa undi) berkuat kuasa untuk profil ini. */
  function baharu(p) { return adalah(p) && !lama(p); }
  function st(p) {
    var m = p && p.umno && typeof p.umno === 'object' ? p.umno : {};
    if (!m.pusat || typeof m.pusat !== 'object') { m.pusat = {}; }
    if (!m.lantikKetua || typeof m.lantikKetua !== 'object') { m.lantikKetua = {}; }
    return m;
  }
  function pegang(p, kod) { var J0 = J(); return !!(J0 && J0.pegang && J0.pegang(p, kod)); }
  function pangkat(p) { var J0 = J(); return J0 ? Math.max(J0.pangkatTertinggi(p, 'utama'), Number(p.pangkatUtamaLalu) || 0) : 0; }
  function kodPL(p) { var k = p && p.kod && p.kod.parlimen; return k ? 'P.' + String(parseInt(k, 10)).padStart(3, '0') : null; }
  function sekarang(p) { return idx(p.tahun, p.bulan); }

  /* ======================================================================
     1. KITARAN PEMILIHAN, TANGGUH DAN MUSIM KHAS (Fasal 10.16)
     ====================================================================== */
  function pruRiwayat(p) {
    return (p && p.pru && Array.isArray(p.pru.riwayat) ? p.pru.riwayat : []).filter(function (r) { return r && r.jenis !== 'PRN'; })
      .map(function (r) { return idx(r.tahun, r.bulan); }).sort(function (a, b) { return a - b; });
  }
  function pruJangka(p) {
    var P0 = PRU(), pr = null;
    try { pr = P0 && P0.getPRU ? P0.getPRU(p) : (p && p.pru); } catch (e) { pr = p && p.pru; }
    return pr && pr.tahunPRU ? idx(pr.tahunPRU, pr.bulanPRU || 3) : idx(2031, 3);
  }
  /** Musim khas selepas PRU bulan m (jadual dipersetujui; semua dalam lingkungan 6 bulan). */
  function khasDari(i) {
    var d = dariIdx(i), m = d.bulan, T = d.tahun;
    if (m <= 6) { return { tahun: T, c: m + 2, b: m + 4, a: m + 6 }; }
    if (m === 7) { return { tahun: T, c: 9, b: 11, a: 12 }; }
    if (m === 8) { return { tahun: T + 1, c: 1, b: 2, a: 4 }; }
    if (m <= 11) { return { tahun: T + 1, c: 1, b: 3, a: 5 }; }
    return { tahun: T + 1, c: 2, b: 4, a: 6 };
  }
  function kitAsal(p) {
    var m = p && p.umno && p.umno.kit, k = m && typeof m === 'object' ? salin(m) : {};
    if (!Array.isArray(k.lepas)) { k.lepas = []; }
    if (!k.putus || typeof k.putus !== 'object') { k.putus = {}; }
    if (typeof k.biasa !== 'number' && typeof k.tangguh !== 'number' && !k.khas) {
      var t = parseInt(p && p.tahun, 10) || CONFIG.TAHUN_MULA, Y = CONFIG.TAHUN_MULA;        // simpanan lama: kitaran 3 tahun asal
      while (Y + CONFIG.KITARAN_TAHUN <= t) { k.lepas.push({ tahun: Y, i: idx(Y, CONFIG.BIASA.b), khas: false }); Y += CONFIG.KITARAN_TAHUN; }
      k.biasa = Y;
    }
    return k;
  }
  function pemilihanDalamPenggal(k, mulaPenggal) { return k.lepas.some(function (x) { return x.i > mulaPenggal; }); }
  /** Majukan kitaran sehingga bulan semasa (fungsi tulen; prosesBulan menyimpan hasilnya). */
  function maju(p, k0) {
    var k = k0 || kitAsal(p), now = sekarang(p), B = CONFIG.BIASA, riw = pruRiwayat(p), guard = 0, ev = [];
    while (guard++ < 40) {
      if (k.khas) {
        if (now > idx(k.khas.tahun, k.khas.a)) {
          if (!k.lepas.some(function (x) { return x.tahun === k.khas.tahun && x.khas; })) { k.lepas.push({ tahun: k.khas.tahun, i: idx(k.khas.tahun, k.khas.b), khas: true, c: k.khas.c, b: k.khas.b, a: k.khas.a }); }
          k.biasa = k.khas.tahun + CONFIG.KITARAN_TAHUN; k.khas = null; continue;
        }
        break;
      }
      if (typeof k.tangguh === 'number') {
        var Y0 = k.tangguh, pruSelepas = riw.filter(function (i) { return i >= idx(Y0, 1); })[0];
        if (pruSelepas !== undefined && pruSelepas <= now) {
          k.khas = khasDari(pruSelepas); k.khas.pru = pruSelepas; k.tangguh = null;
          ev.push({ jenis: 'umno_khas', khas: salin(k.khas) }); continue;
        }
        if (now >= idx(Y0 + 1, 1) && pruJangka(p) > idx(Y0 + 1, CONFIG.TANGGUH.selamat)) {                // pengaman: PRU tidak berlaku, musim biasa diadakan
          k.tangguh = null; k.biasa = Y0 + 1; ev.push({ jenis: 'umno_batal_tangguh', tahun: Y0 + 1 }); continue;
        }
        break;
      }
      var Y = k.biasa;
      if (typeof Y !== 'number' || now < idx(Y, 1)) { break; }
      if (k.putus[Y] === undefined) {
        var mulaPenggal = Math.max(CONFIG.PRU_LALU, riw.filter(function (i) { return i <= idx(Y, 1); }).pop() || 0);
        var j = pruJangka(p), tangguh = Y !== CONFIG.TAHUN_MULA && j > idx(Y, B.b) && j <= idx(Y, B.b) + CONFIG.TANGGUH.jangkaBulan && pemilihanDalamPenggal(k, mulaPenggal);
        k.putus[Y] = tangguh;
        if (tangguh) { ev.push({ jenis: 'umno_tangguh', tahun: Y, pru: j }); }
      }
      if (k.putus[Y]) { k.tangguh = Y; k.biasa = null; continue; }
      if (now > idx(Y, B.a)) {
        if (!k.lepas.some(function (x) { return x.tahun === Y && !x.khas; })) { k.lepas.push({ tahun: Y, i: idx(Y, B.b), khas: false }); }
        k.biasa = Y + CONFIG.KITARAN_TAHUN; continue;
      }
      break;
    }
    return { kit: k, peristiwa: ev };
  }
  function kit(p) { return maju(p).kit; }
  /** Musim pemilihan semasa atau akan datang: { tahun, c1, c2, b, a, khas } atau null jika ditangguh (menunggu PRU). */
  function musim(p, k0) {
    var k = k0 || kit(p), B = CONFIG.BIASA;
    if (k.khas) { var c2 = Math.max(k.khas.c, Math.min(k.khas.b - 1, k.khas.c + 1)); return { tahun: k.khas.tahun, c1: k.khas.c, c2: c2, b: k.khas.b, a: k.khas.a, khas: true, pru: k.khas.pru }; }
    if (typeof k.tangguh === 'number') { return null; }
    return { tahun: k.biasa, c1: B.c1, c2: B.c2, b: B.b, a: B.a, khas: false };
  }
  /** Senarai tahun pemilihan (lepas, semasa dan unjuran 3 tahun sekali). */
  function senaraiTahun(p, hingga) {
    var k = kit(p), out = k.lepas.map(function (x) { return x.tahun; }), m = musim(p, k), mula;
    if (m) { out.push(m.tahun); mula = m.tahun; }
    else { var kh = khasDari(pruJangka(p)); out.push(kh.tahun); mula = kh.tahun; }
    for (var y = mula + CONFIG.KITARAN_TAHUN; y <= (hingga || mula + 30); y += CONFIG.KITARAN_TAHUN) { out.push(y); }
    return out.filter(function (y, i, a) { return a.indexOf(y) === i; }).sort(function (a, b) { return a - b; });
  }
  /** Tahun t ialah tahun pemilihan yang sudah pasti (unjuran tahun yang mungkin ditangguh dikira, kecuali sedang ditangguh). */
  function adalahTahunPemilihan(p, tahun) {
    var t = parseInt(tahun, 10); if (t < CONFIG.TAHUN_MULA) { return false; }
    var k = kit(p), m = musim(p, k);
    if (typeof k.tangguh === 'number' && t === k.tangguh) { return false; }
    if (!m && t >= parseInt(p.tahun, 10)) { return false; }                           // ditangguh: menunggu PRU, tahun khas belum pasti
    return senaraiTahun(p, t).indexOf(t) >= 0;
  }
  function tahunLepas(p, tahun) {
    var t = parseInt(tahun, 10), k = kit(p), ls = k.lepas.map(function (x) { return x.tahun; }), m = musim(p, k);
    if (m && m.tahun <= t) { ls.push(m.tahun); }
    if (t > parseInt(p.tahun, 10)) { ls = senaraiTahun(p, t); }
    ls = ls.filter(function (y) { return y <= t; }).sort(function (a, b) { return a - b; });
    return ls.length ? ls[ls.length - 1] : (t >= CONFIG.TAHUN_MULA ? CONFIG.TAHUN_MULA : null);
  }
  function tahunSeterusnya(p, tahun) {
    var t = parseInt(tahun, 10), ls = senaraiTahun(p, t + 30).filter(function (y) { return y >= t; }), k = kit(p);
    ls = ls.filter(function (y) { return !(typeof k.tangguh === 'number' && y === k.tangguh); });
    return ls.length ? ls[0] : t;
  }
  /** Indeks kitaran (sama seperti kitaran 3 tahun asal jika tiada penangguhan). */
  function kitaranId(p, tahun) {
    var t = parseInt(tahun, 10), L = tahunLepas(p, t); if (!L) { return 0; }
    return senaraiTahun(p, t).indexOf(L);
  }
  /** Takwim UMNO untuk js/calendar.js: 'lama' (simpanan lama), { c, b, a } (musim khas tahun semasa) atau null. Dicache ikut rentetan simpanan. */
  var cache = { raw: null, val: null };
  function takwimKini(p0) {
    var Sv = S(), raw = null, p = p0 || null;
    if (!p) {
      try { raw = root.localStorage && Sv && Sv.KEY ? root.localStorage.getItem(Sv.KEY) : null; } catch (e) { raw = null; }
      if (raw !== null && raw === cache.raw) { return cache.val; }
      try { p = Sv && Sv.intip ? Sv.intip() : Sv && Sv.loadPlayer ? Sv.loadPlayer() : null; } catch (e2) { p = null; }
    }
    var v = null;
    if (adalah(p)) {
      if (lama(p)) { v = 'lama'; }
      else {
        var k = kit(p), m = musim(p, k), t = parseInt(p.tahun, 10), sl = k.lepas.filter(function (x) { return x.khas && x.tahun === t && x.c; })[0];
        if (m && m.khas && m.tahun === t) { v = { c: m.c1, b: m.b, a: m.a }; } else if (sl) { v = { c: sl.c, b: sl.b, a: sl.a }; }      // takwim khas kekal hingga hujung tahun
      }
    }
    if (raw !== null) { cache.raw = raw; cache.val = v; }
    return v;
  }
  function musimKhasKini(p0) { var v = takwimKini(p0); return v && v !== 'lama' ? v : null; }
  /** Kunci mesyuarat tahunan (musim khas mendapat set mesyuarat baharu dalam tahun yang sama). */
  function kunciMesyuarat(p) { return adalah(p) && musimKhasKini(p) ? p.tahun + '-khas' : p.tahun; }
  /** Tempoh Pemilihan (Tataetika 2.1.2): 6 bulan sebelum musim Cawangan hingga 6 bulan selepas undi Pusat. */
  function tempohPemilihan(p) {
    if (!adalah(p)) { return { aktif: false }; }
    var k = kit(p), now = sekarang(p), m = musim(p, k), T = CONFIG.TEMPOH, out = { aktif: false };
    var lp = k.lepas.length ? k.lepas[k.lepas.length - 1] : null;
    if (lp && now <= lp.i + T && now >= lp.i - 8) { out = { aktif: true, mula: dariIdx(lp.i - 8), tamat: dariIdx(lp.i + T) }; }
    if (m) { var a = idx(m.tahun, m.c1) - T, b = idx(m.tahun, m.b) + T; if (now >= a && now <= b) { out = { aktif: true, mula: dariIdx(a), tamat: dariIdx(b) }; } else if (!out.aktif) { out.akanDatang = { mula: dariIdx(a), tamat: dariIdx(b) }; } }
    return out;
  }
  /** Ringkasan untuk kad Pemilihan / kad UMNO. */
  function statusKitaran(p) {
    var k = kit(p), m = musim(p, k), j = pruJangka(p), tp = tempohPemilihan(p);
    return { musim: m, tangguh: typeof k.tangguh === 'number' ? k.tangguh : null, pruJangka: dariIdx(j), unjuranKhas: m ? null : khasDari(j), lepas: k.lepas.slice(-3), tempoh: tp, tahunPemilihan: adalahTahunPemilihan(p, p.tahun) };
  }

  /* ======================================================================
     2. PEMILIHAN PUSAT DI MESYUARAT PERWAKILAN BAHAGIAN (Fasal 9.3, 14.5.4)
     ====================================================================== */
  function sokonganBahagian(p) {
    var d = DATA(), m = st(p), own = kodPL(p), out = {};
    Object.keys(d.bahagian).forEach(function (k) {
      var v = m.pusat[k];
      if (typeof v !== 'number') { var c = CONFIG.PUSAT.lain; v = k === own ? CONFIG.PUSAT.sendiri : c[0] + (hash(String(p.id) + '|umno|' + k) % (c[1] - c[0] + 1)); }
      out[k] = v;
    });
    return out;
  }
  function perwakilan(kod) { var x = DATA().bahagian[kod]; return x ? x.w : 190; }
  function ringkasPusat(p) {
    var sb = sokonganBahagian(p), d = DATA(), ks = Object.keys(sb), jum = 0, condong = 0, pengundi = 0;
    ks.forEach(function (k) { var w = perwakilan(k); pengundi += w; jum += sb[k] * w; if (sb[k] >= 50) { condong++; } });
    var purata = pengundi ? jum / pengundi : 0, sengit = ks.filter(function (k) { return sb[k] >= 45 && sb[k] < 55; }).length;   // v14.73: Bahagian sengit (45-55%)
    return { purata: Math.round(purata * 10) / 10, condong: condong, sengit: sengit, bilBahagian: ks.length, pengundi: pengundi, sokongUndi: Math.round(pengundi * purata / 100),
      senarai: ks.map(function (k) { return { kod: k, nama: d.bahagian[k].n, negeri: d.bahagian[k].ng, sokongan: Math.round(sb[k]), wakil: perwakilan(k) }; }).sort(function (a, b) { return a.sokongan - b.sokongan || a.nama.localeCompare(b.nama); }) };
  }
  /** v14.73: kolej Bahagian (Fasal 9.3; amalan 2013, 2018, 2023): sokongan dan perwakilan setiap Bahagian untuk undian satu Bahagian satu undi.
   *  sayap: tiada sokongan sayap ikut Bahagian, jadi semua Bahagian = purata (hanya hingar tempatan). */
  function kolejPusat(p, sayap) {
    var sb = sokonganBahagian(p), ks = Object.keys(sb), r = ringkasPusat(p);
    return { purata: r.purata, b: ks.map(function (k) { return { kod: k, w: perwakilan(k), s: sayap ? r.purata : sb[k] }; }) };
  }
  function bonusPusat(p) {
    if (!adalah(p)) { return 0; }
    var l = lantikanSemasa(p), b = (ringkasPusat(p).purata - 40) * CONFIG.PUSAT.bonusSkala + (l ? l.pusat : 0);
    return Math.round(b * 10) / 10;
  }
  /** ANDAIAN: Pelapis muda (lantikan Ketua Bahagian) menambah kekuatan dalam pertandingan sayap (Sokongan Belia +5) sepanjang penggal. */
  function bonusSayap(p, d) {
    if (!adalah(p) || !d || d.kumpulan !== 'sayap') { return 0; }
    var m = st(p); return m.belia && m.belia === (tahunLepas(p, p.tahun) || p.tahun) ? CONFIG.KETUA.muda.belia : 0;
  }
  function statusJelajah(p) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk UMNO.' }; }
    if (pangkat(p) < CONFIG.PUSAT.pangkatMin) { return { boleh: false, sebab: 'Perlu Ketua Bahagian atau lebih untuk berkempen di peringkat Pusat.' }; }
    var m = st(p); if (m.jelajahBulan === sekarang(p)) { return { boleh: false, sebab: 'Jelajah Bahagian sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < CONFIG.PUSAT.jelajahAP) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    if ((Number(p.myr) || 0) < CONFIG.PUSAT.jelajahMYR) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function simpan(p, m, kesan, log, patchTambah) {
    var patch = { umno: m }; if (patchTambah) { for (var k in patchTambah) { patch[k] = patchTambah[k]; } }
    return S().applyEffects(kesan || {}, { kiraTindakan: !!(log && log.kira), patch: patch, log: log && log.nama ? { tindakan: log.tindakan || 'umno', nama: log.nama, peringkat: log.peringkat || 'ahli' } : undefined });
  }
  function jelajah(kod) {
    var p = S().loadPlayer(), s0 = statusJelajah(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var d = DATA(); if (!d.bahagian[kod]) { return { ok: false, ralat: 'Bahagian tidak sah.' }; }
    var m = st(p), sb = sokonganBahagian(p), baru = clamp(sb[kod] + CONFIG.PUSAT.jelajahNaik, 0, 100);
    m.pusat[kod] = baru; m.jelajahBulan = sekarang(p);
    var ngJ = NEGERI[String(d.bahagian[kod].ng)]; if (ngJ) { m.jelajahNegeri = m.jelajahNegeri || {}; m.jelajahNegeri[ngJ] = (m.jelajahNegeri[ngJ] || 0) + 1; }   // v13.30: untuk gelaran negeri lain
    var r = simpan(p, m, { ap: -CONFIG.PUSAT.jelajahAP, myr: -CONFIG.PUSAT.jelajahMYR }, { kira: true, tindakan: 'umno_jelajah', nama: 'Jelajah Bahagian ' + d.bahagian[kod].n });
    if (!r.ok) { return { ok: false, ralat: r.ralat }; }
    return { ok: true, mesej: 'Jelajah Bahagian ' + d.bahagian[kod].n + ': sokongan perwakilan ' + Math.round(sb[kod]) + '% → ' + Math.round(baru) + '%.' };
  }
  function statusPenerangan(p) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk UMNO.' }; }
    if (pangkat(p) < CONFIG.PUSAT.pangkatMin) { return { boleh: false, sebab: 'Perlu Ketua Bahagian atau lebih untuk berkempen di peringkat Pusat.' }; }
    var m = st(p); if (m.penerangan && m.penerangan.bulan === sekarang(p)) { return { boleh: false, sebab: 'Majlis Penerangan sudah diadakan bulan ini.' }; }
    if ((Number(p.ap) || 0) < CONFIG.PUSAT.penerangAP) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    if ((Number(p.myr) || 0) < CONFIG.PUSAT.penerangMYR) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  /** Senarai negeri dengan Bahagian UMNO: [{ kod, nama, bil }]. */
  function senaraiNegeri() {
    var d = DATA(), D0 = modul('MyPolitikData', 'data.js'), o = {};
    Object.keys(d.bahagian).forEach(function (k) { var ng = d.bahagian[k].ng; o[ng] = (o[ng] || 0) + 1; });
    return Object.keys(o).map(function (ng) { var nm = D0 && D0.namaNegeriKod ? D0.namaNegeriKod(ng) : null; return { kod: ng, nama: nm || NEGERI[ng] || ng, bil: o[ng] }; }).sort(function (a, b) { return a.nama.localeCompare(b.nama); });
  }
  var NEGERI = { '1': 'Johor', '2': 'Kedah', '3': 'Kelantan', '4': 'Melaka', '5': 'Negeri Sembilan', '6': 'Pahang', '7': 'Pulau Pinang', '8': 'Perak', '9': 'Perlis', '10': 'Selangor', '11': 'Terengganu', '12': 'Sabah', '13': 'Sarawak', '14': 'W.P. Kuala Lumpur', '15': 'W.P. Labuan', '16': 'W.P. Putrajaya' };
  function penerangan(negeri) {
    var p = S().loadPlayer(), s0 = statusPenerangan(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var d = DATA(), ks = Object.keys(d.bahagian).filter(function (k) { return d.bahagian[k].ng === String(negeri); });
    if (!ks.length) { return { ok: false, ralat: 'Negeri tidak sah.' }; }
    var m = st(p), sb = sokonganBahagian(p), r0 = ringkasPusat(p).purata;
    ks.forEach(function (k) { m.pusat[k] = clamp(sb[k] + CONFIG.PUSAT.penerangNaik, 0, 100); });
    m.penerangan = { bulan: sekarang(p), negeri: String(negeri) };
    var ngP = NEGERI[String(negeri)]; if (ngP) { m.jelajahNegeri = m.jelajahNegeri || {}; m.jelajahNegeri[ngP] = (m.jelajahNegeri[ngP] || 0) + 1; }   // v13.30
    var nm = NEGERI[String(negeri)] || String(negeri);
    var r = simpan(p, m, { ap: -CONFIG.PUSAT.penerangAP, myr: -CONFIG.PUSAT.penerangMYR }, { kira: true, tindakan: 'umno_penerangan', nama: 'Majlis Penerangan Badan Perhubungan ' + nm });
    if (!r.ok) { return { ok: false, ralat: r.ralat }; }
    var r1 = ringkasPusat(S().loadPlayer()).purata;
    return { ok: true, mesej: 'Majlis Penerangan Badan Perhubungan ' + nm + ' (kempen dibenarkan Tataetika 5.5): sokongan perwakilan +' + CONFIG.PUSAT.penerangNaik + '% di ' + ks.length + ' Bahagian. Purata kebangsaan ' + r0 + '% → ' + r1 + '%.' };
  }

  /* ======================================================================
     3. KUASA LANTIKAN (Fasal 18.1.8, 15.1.8, 9.8.1)
     ====================================================================== */
  function penggal(p) { return tahunLepas(p, p.tahun) || p.tahun; }
  function statusLantikKetua(p, peringkat) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk UMNO.' }; }
    if (!pegang(p, 'ketua_' + peringkat)) { return { boleh: false, sebab: 'Hanya Ketua ' + (peringkat === 'cawangan' ? 'Cawangan' : 'Bahagian') + '.' }; }
    var m = st(p); if (m.lantikKetua[peringkat] && m.lantikKetua[peringkat].tahun === penggal(p)) { return { boleh: false, sebab: 'Lantikan penggal ini sudah dibuat.', sudah: m.lantikKetua[peringkat].pilihan }; }
    return { boleh: true, sebab: '' };
  }
  function lantikKetua(peringkat, pilihan) {
    var p = S().loadPlayer(), s0 = statusLantikKetua(p, peringkat); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    if (['setia', 'puak', 'muda'].indexOf(pilihan) < 0 || (pilihan === 'muda' && peringkat !== 'bahagian')) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var m = st(p), C = CONFIG.KETUA, kes, msj, L = penggal(p), N = peringkat === 'cawangan' ? 'Cawangan' : 'Bahagian', bil = peringkat === 'cawangan' ? 6 : 12;
    m.lantikKetua[peringkat] = { tahun: L, pilihan: pilihan };
    if (pilihan === 'setia') { kes = { kesetiaan: { ajk: C.setia.ajk, akarUmbi: C.setia.akarUmbi } }; msj = 'Anda melantik penyokong setia sebagai Setiausaha, Bendahari, Ketua Penerangan dan ' + bil + ' AJK lantikan ' + N + '. Sokongan AJK +' + C.setia.ajk + ', akar umbi ' + C.setia.akarUmbi + '.'; }
    else if (pilihan === 'puak') { kes = { kesetiaan: { akarUmbi: C.puak.akarUmbi, ajk: C.puak.ajk } }; msj = 'Anda melantik wakil semua puak ke jawatan lantikan ' + N + '. Sokongan akar umbi +' + C.puak.akarUmbi + ', AJK ' + C.puak.ajk + '.'; }
    else { m.belia = L; kes = { kesetiaan: { ajk: C.muda.ajk } }; msj = 'Anda melantik 4 AJK bawah 30 tahun sebagai pelapis muda (Fasal 15.1.8). Sokongan Belia +' + C.muda.belia + ' dalam pertandingan sayap penggal ini, sokongan AJK +' + C.muda.ajk + '.'; }
    var r = simpan(p, m, kes, { kira: true, tindakan: 'umno_lantik_ketua', nama: 'Lantikan Ketua ' + N + ' (' + ({ setia: 'penyokong setia', puak: 'wakil semua puak', muda: 'pelapis muda' })[pilihan] + ')' });
    return r.ok ? { ok: true, mesej: msj } : { ok: false, ralat: r.ralat };
  }
  function adalahPresiden(p) { return pegang(p, 'presiden'); }
  function statusLantikPresiden(p) {
    if (!adalah(p) || !adalahPresiden(p)) { return { boleh: false, sebab: '' }; }
    var m = st(p); if (m.lantikPresiden === penggal(p)) { return { boleh: false, sebab: 'Lantikan penggal ini sudah dibuat.', sudah: m.lantikPresidenPilihan }; }
    return { boleh: true, sebab: '' };
  }
  function lantikPresiden(pilihan) {
    var p = S().loadPlayer(), s0 = statusLantikPresiden(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab || 'Hanya Presiden UMNO.' }; }
    if (pilihan !== 'setia' && pilihan !== 'pencabar') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var m = st(p); m.lantikPresiden = penggal(p); m.lantikPresidenPilihan = pilihan;
    var kes = pilihan === 'setia' ? { kesetiaan: { ajk: 4 } } : { kesetiaan: { perwakilan: 4, ajk: -2 } };
    var r = simpan(p, m, kes, { tindakan: 'umno_lantik', nama: 'Lantik Setiausaha Agung, Bendahari, Ketua Penerangan dan 13 ahli MKT (' + (pilihan === 'setia' ? 'penyokong setia' : 'pencabar dalaman') + ')' });
    return r.ok ? { ok: true, mesej: pilihan === 'setia' ? 'Anda melantik penyokong setia sebagai Setiausaha Agung, Bendahari, Ketua Penerangan dan 13 ahli MKT (termasuk 2 Wanita, 1 Pemuda dan 1 Puteri). Sokongan AJK +4.' : 'Anda melantik pencabar dalaman ke jawatan lantikan MKT untuk menyatukan parti. Sokongan perwakilan +4, sokongan AJK -2.' } : { ok: false, ralat: r.ralat };
  }
  function lantikanSemasa(p) {
    var m = st(p); if (!m.lantikan) { return null; }
    var def = CONFIG.LANTIKAN.filter(function (x) { return x.kod === m.lantikan; })[0];
    return def ? Object.assign({ idx: m.lantikanIdx }, def) : null;
  }
  function dekat(p) { var bp = p && p.negeriBP; return bp && typeof bp.dekat === 'number' ? bp.dekat : CONFIG.MOHON.dekatLalai; }
  function statusMohon(p, kod) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk UMNO.' }; }
    if (adalahPresiden(p)) { return { boleh: false, sebab: 'Anda Presiden: anda yang melantik.' }; }
    var def = CONFIG.LANTIKAN.filter(function (x) { return x.kod === kod; })[0]; if (!def) { return { boleh: false, sebab: 'Jawatan tidak sah.' }; }
    var m = st(p); if (m.lantikan) { return { boleh: false, sebab: 'Anda sudah memegang lantikan ' + lantikanSemasa(p).jawatan + '.' }; }
    if (pangkat(p) < CONFIG.MOHON.pangkatMin) { return { boleh: false, sebab: 'Perlu Ketua Bahagian atau lebih.' }; }
    if (m.mohonBulan === sekarang(p)) { return { boleh: false, sebab: 'Satu permohonan sebulan.' }; }
    if ((Number(p.ap) || 0) < CONFIG.MOHON.ap) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    return { boleh: true, sebab: '', peluang: Math.round(clamp(dekat(p) * CONFIG.MOHON.faktor, 5, 90)) };
  }
  function mohon(kod, o) {
    var p = S().loadPlayer(), s0 = statusMohon(p, kod); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|umno|mohon|' + sekarang(p)), m = st(p), def = CONFIG.LANTIKAN.filter(function (x) { return x.kod === kod; })[0];
    var jaya = r() < s0.peluang / 100; m.mohonBulan = sekarang(p);
    if (jaya) { m.lantikan = kod; m.lantikanIdx = sekarang(p); }
    var res = simpan(p, m, { ap: -CONFIG.MOHON.ap }, { kira: true, tindakan: 'umno_mohon', nama: 'Mohon lantikan ' + def.jawatan + (jaya ? ' (dilantik)' : ' (tidak dilantik)') });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    return { ok: true, jaya: jaya, mesej: jaya ? 'Presiden melantik anda sebagai ' + def.jawatan + '. IP +' + def.ip + ' sebulan dan sokongan dalam pemilihan Pusat bertambah.' : 'Presiden belum bersedia melantik anda sebagai ' + def.jawatan + '. Tingkatkan kedekatan dengan Presiden dan cuba lagi bulan depan.' };
  }

  /* ======================================================================
     4. TATAETIKA: TEMPOH PEMILIHAN (Perkara 5.5, 5.6)
     ====================================================================== */
  /** Laraskan takrif etika aktiviti kempen dalam Tempoh Pemilihan. */
  function etikaKempen(p, id, e) {
    if (!adalah(p) || !tempohPemilihan(p).aktif) { return e; }
    if (id === 'jamuan_mesyuarat' && e) { var x = salin(e); x.risiko = Math.round(x.risiko * CONFIG.ETIKA.jamuan); x.tambahRisiko = Math.round((x.tambahRisiko || 0) * CONFIG.ETIKA.jamuan); return x; }
    if (id === 'lobi_ketua_bahagian') { return salin(CONFIG.ETIKA.lobi); }
    return e;
  }

  /* ======================================================================
     5. BULANAN (rantaian kalendar)
     ====================================================================== */
  function nb(b) { return ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'][b - 1]; }
  function lucut(p, kod, kes, nama) {
    var J0 = J(), d = J0 && J0.cariDef(kod); if (!d) { return null; }
    var patch = J0.terapkan(p, d, false); patch.umno = st(p);
    return S().applyEffects(kes || {}, { kiraTindakan: false, patch: patch, log: { tindakan: 'umno_lucut', nama: nama, peringkat: 'ahli' } });
  }
  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !adalah(pI)) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !adalah(p)) { return { peristiwa: ev }; }
    var r = (o && o.rng) || Sv.rngBerbenih(String(p.id) + '|umno|bulan|' + sekarang(p)), m = st(p), kes = {}, C = CONFIG;
    // 1. kitaran pemilihan (tangguh / musim khas)
    var mj = maju(p); m.kit = mj.kit;
    mj.peristiwa.forEach(function (e) {
      if (e.jenis === 'umno_tangguh') { var dj = dariIdx(e.pru); ev.push({ jenis: 'umno', mesej: 'MKT menangguhkan pemilihan parti ' + e.tahun + ' kerana PRU dijangka pada ' + nb(dj.bulan) + ' ' + dj.tahun + ' (Fasal 10.16). Penggal semua pemegang jawatan dilanjutkan; pemilihan diadakan dalam tempoh 6 bulan selepas PRU.' }); }
      else if (e.jenis === 'umno_khas') { var k = e.khas; ev.push({ jenis: 'umno', mesej: 'PRU selesai. Musim Pemilihan Khas UMNO ' + k.tahun + ' (Fasal 10.16): Cawangan ' + nb(k.c) + ', Mesyuarat Perwakilan Bahagian dan undi Pusat ' + nb(k.b) + ', PAU ' + nb(k.a) + '. Kitaran 3 tahun bermula semula daripada pemilihan ini.' }); }
      else if (e.jenis === 'umno_batal_tangguh') { ev.push({ jenis: 'umno', mesej: 'PRU belum diadakan. MKT memutuskan pemilihan parti diadakan mengikut takwim biasa tahun ' + e.tahun + '.' }); }
    });
    // 2. lantikan Presiden: IP bulanan; tamat apabila Presiden baharu dipilih (undi Pusat selepas lantikan)
    var l = lantikanSemasa(p);
    if (l) {
      var baru = m.kit.lepas.some(function (x) { return x.i >= (l.idx || 0) && x.i < sekarang(p); }) || (function () { var ms = musim(p, m.kit); return ms && sekarang(p) === idx(ms.tahun, ms.b) + 1 && idx(ms.tahun, ms.b) > (l.idx || 0); })();
      if (baru) { m.lantikan = null; ev.push({ jenis: 'umno', mesej: 'Pemilihan Pusat selesai. Lantikan ' + l.jawatan + ' anda tamat; Presiden membuat lantikan baharu.' }); }
      else { kes.ip = (kes.ip || 0) + l.ip; }
    }
    // 3. Perhimpunan Agung Khas (Fasal 8.5, 9.12): separuh Bahagian menuntut apabila sokongan perwakilan Bahagian Presiden rendah
    if (adalahPresiden(p) && ringkasPusat(p).purata < C.PAK.sokongan && r() < C.PAK.peluang) {
      var pl = clamp((C.PAK.sokongan - ringkasPusat(p).purata) * C.PAK.kadar, 0, C.PAK.maks);
      if (r() < pl) { var re = lucut(p, 'presiden', { reputasi: -5 }, 'Dilucutkan dalam Perhimpunan Agung Khas'); if (re && re.ok) { ev.push({ jenis: 'umno', mesej: 'Separuh Bahagian menuntut Perhimpunan Agung Khas (Fasal 8.5) dan usul melucutkan Presiden diluluskan dengan dua pertiga undi (Fasal 9.12). Anda tidak lagi Presiden. Reputasi -5.' }); } p = Sv.loadPlayer(); m.lantikPresiden = null; }
      else { kes.reputasi = (kes.reputasi || 0) - 1; ev.push({ jenis: 'umno', mesej: 'Separuh Bahagian menuntut Perhimpunan Agung Khas (Fasal 8.5), tetapi usul melucutkan Presiden gagal mendapat dua pertiga undi (Fasal 9.12). Reputasi -1. Pulihkan sokongan perwakilan Bahagian.' }); }
    }
    // 4. sokongan perwakilan Bahagian susut perlahan ke arah asal
    Object.keys(m.pusat).forEach(function (k) { var asal = k === kodPL(p) ? C.PUSAT.sendiri : 40; m.pusat[k] = Math.round((m.pusat[k] + (asal - m.pusat[k]) * 0.02) * 10) / 10; });
    simpan(p, m, kes, null);
    cache.raw = null;
    return { peristiwa: ev };
  }

  /** v13.30: bilangan Jelajah Bahagian + Majlis Penerangan mengikut nama negeri. */
  function kiraJelajahNegeri(p) { try { var m = st(p); return Object.assign({}, m.jelajahNegeri || {}); } catch (e) { return {}; } }
  return { CONFIG: CONFIG, kiraJelajahNegeri: kiraJelajahNegeri, adalah: adalah, khasDari: khasDari, kit: kit, musim: musim, senaraiTahun: senaraiTahun, adalahTahunPemilihan: adalahTahunPemilihan, tahunLepas: tahunLepas, tahunSeterusnya: tahunSeterusnya,
    lama: lama, baharu: baharu, kitaranId: kitaranId, takwimKini: takwimKini, musimKhasKini: musimKhasKini, kunciMesyuarat: kunciMesyuarat, tempohPemilihan: tempohPemilihan, statusKitaran: statusKitaran,
    sokonganBahagian: sokonganBahagian, perwakilan: perwakilan, ringkasPusat: ringkasPusat, kolejPusat: kolejPusat, bonusPusat: bonusPusat, bonusSayap: bonusSayap,
    statusJelajah: statusJelajah, jelajah: jelajah, statusPenerangan: statusPenerangan, penerangan: penerangan, senaraiNegeri: senaraiNegeri,
    statusLantikKetua: statusLantikKetua, lantikKetua: lantikKetua, adalahPresiden: adalahPresiden, statusLantikPresiden: statusLantikPresiden, lantikPresiden: lantikPresiden,
    lantikanSemasa: lantikanSemasa, dekat: dekat, statusMohon: statusMohon, mohon: mohon, etikaKempen: etikaKempen, prosesBulan: prosesBulan };
});
/* js/umno-ui.js */
;/* ==========================================================================
   Nusa Politik — js/umno-ui.js   (v13.5)
   Kad "UMNO: Pemilihan & Lantikan" di tab Profil dan banner kitaran pemilihan di tab Pemilihan (logik dalam js/umno.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikUMNO, S = W.MyPolitikSave;
  if (!M || !S) { return; }
  var esc = W.NusaAsas.esc;
  function rm(n) { return 'RM ' + Number(n || 0).toLocaleString('en'); }
  function fmt(n) { return Number(n || 0).toLocaleString('en'); }
  function U() { return W.NusaUI || {}; }
  var kv = W.NusaAsas.kv;
  var BULAN = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
  function tb(x) { return x ? BULAN[x.bulan - 1] + ' ' + x.tahun : ''; }
  function meter(label, n, nilai) {
    var w = Math.max(0, Math.min(100, Math.round(n))), warna = w >= 50 ? 'var(--success)' : w >= 35 ? 'var(--warning)' : 'var(--danger)';
    return '<div class="loy__row"><div class="loy__label"><span>' + esc(label) + '</span><b>' + esc(nilai) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + w + '"><div class="progress__bar" style="width:' + w + '%;background:' + warna + '"></div></div></div>';
  }
  /** Ringkasan kitaran pemilihan (dipakai oleh kad dan banner tab Pemilihan). */
  function teksKitaran(p) {
    var s = M.statusKitaran(p), m = s.musim;
    if (s.tangguh) { return { tajuk: 'Pemilihan ' + s.tangguh + ' ditangguhkan (Fasal 10.16)', isi: 'MKT menangguhkan pemilihan kerana PRU dijangka pada ' + tb(s.pruJangka) + '. Penggal semua pemegang jawatan dilanjutkan. Musim pemilihan khas dijangka: Cawangan ' + BULAN[s.unjuranKhas.c - 1] + ', Bahagian dan Pusat ' + BULAN[s.unjuranKhas.b - 1] + ', PAU ' + BULAN[s.unjuranKhas.a - 1] + ' ' + s.unjuranKhas.tahun + '.', amaran: true }; }
    if (m && m.khas) { return { tajuk: 'Musim Pemilihan Khas ' + m.tahun + ' (Fasal 10.16)', isi: 'Selepas PRU: Cawangan ' + BULAN[m.c1 - 1] + ', Mesyuarat Perwakilan Bahagian dan undi Pusat ' + BULAN[m.b - 1] + ', PAU ' + BULAN[m.a - 1] + '. Kitaran 3 tahun bermula semula daripada pemilihan ini.', amaran: true }; }
    return null;
  }
  function banner(p) {
    try {
      if (!M.adalah(p)) { return ''; }
      var t = teksKitaran(p), tp = M.tempohPemilihan(p), h = '';
      if (t) { h += '<div class="banner banner--warn umno-banner"><strong>' + esc(t.tajuk) + '</strong><span>' + esc(t.isi) + '</span></div>'; }
      if (tp.aktif) { h += '<div class="banner umno-banner"><strong>Tempoh Pemilihan (Tataetika Perkara 2.1.2)</strong><span>' + esc(tb(tp.mula)) + ' hingga ' + esc(tb(tp.tamat)) + '. Jamuan Mesyuarat lebih berisiko dan Lobi Ketua Bahagian menjadi zon kelabu (Perkara 5.5, 5.6). Majlis Penerangan Badan Perhubungan ialah kempen yang dibenarkan.</span></div>'; }
      if (M.lama(p)) { h += '<div class="banner umno-banner"><strong>Takwim lama hingga hujung tahun</strong><span>Simpanan anda berada di tengah musim pemilihan semasa kemas kini dipasang. Musim tahun ini diteruskan mengikut takwim lama; takwim Perlembagaan UMNO 2025 bermula tahun depan.</span></div>'; }
      return h;
    } catch (e) { return ''; }
  }
  var pilihBhg = null, pilihNg = null;
  function kad(p) {
    try {
      if (!M.adalah(p)) { return ''; }
      var C = M.CONFIG, J0 = W.MyPolitikJawatan, s = M.statusKitaran(p), t = teksKitaran(p);
      var h = '<section class="card umno-kad"><h2 class="card__title" style="margin:0 0 4px">🗳️ UMNO: Pemilihan &amp; Lantikan</h2>';
      // Kitaran
      h += '<h3 class="umno-h">Kitaran pemilihan</h3>';
      h += kv('Pemilihan parti', s.tahunPemilihan ? '🗳️ Tahun ini (' + p.tahun + ')' : (s.tangguh ? '⏸️ Ditangguhkan' : 'Seterusnya ' + M.tahunSeterusnya(p, p.tahun) + ' (setiap 3 tahun)'));
      if (s.musim && !M.lama(p)) { h += kv('Takwim musim', 'Cawangan ' + BULAN[s.musim.c1 - 1] + (s.musim.c2 !== s.musim.c1 ? '-' + BULAN[s.musim.c2 - 1] : '') + ' · Bahagian dan Pusat ' + BULAN[s.musim.b - 1] + ' · PAU ' + BULAN[s.musim.a - 1] + ' ' + s.musim.tahun); }
      h += kv('PRU dijangka', esc(tb(s.pruJangka)));
      if (t) { h += '<p class="note">' + esc(t.isi) + '</p>'; }
      else { h += '<p class="note">MKT boleh menangguhkan pemilihan jika PRU dijangka dalam 12 bulan selepas musim pemilihan, dengan syarat pemilihan sudah diadakan dalam penggal Parlimen semasa (Fasal 10.16).</p>'; }
      // Pemilihan Pusat
      var r = M.ringkasPusat(p), sj = M.statusJelajah(p), sp = M.statusPenerangan(p);
      var sengit = r.senarai.filter(function (x) { return x.sokongan >= 45 && x.sokongan < 55; }).sort(function (x, y) { return Math.abs(x.sokongan - 50) - Math.abs(y.sokongan - 50) || y.wakil - x.wakil; }).slice(0, 4);   // v14.73: Bahagian sengit
      h += '<h3 class="umno-h">Pemilihan Pusat: kolej ' + r.bilBahagian + ' Bahagian</h3><p class="note">Presiden, Timbalan Presiden, 3 Naib Presiden dan 25 ahli MKT diundi dalam Mesyuarat Perwakilan Bahagian (Fasal 9.3); Ketua sayap Malaysia dalam Mesyuarat Perwakilan sayap Bahagian (Fasal 9.4). Setiap Bahagian = 1 undi kepada calon teratas di Bahagian itu (Naib Presiden: 3 teratas; MKT: 25 teratas). Pemenang = paling banyak Bahagian; tidak perlu 50% + 1. Seri: undi perwakilan.</p>' +
        '<div class="umno-strip"><div><span>Bahagian condong</span><b>' + r.condong + ' / ' + r.bilBahagian + '</b></div><div><span>Sengit (45–55%)</span><b>' + r.sengit + '</b></div><div><span>Undi popular</span><b>' + Math.round(r.purata) + '%</b></div></div>' +
        (sengit.length ? '<p class="note" style="margin:6px 0 2px"><b>🎯 Bahagian sengit (jelajah di sini paling berbaloi)</b></p>' + sengit.map(function (x) { return kv(esc(x.nama), x.sokongan + '% · ' + fmt(x.wakil) + ' perwakilan'); }).join('') : '') +
        '<p class="note">Menang besar di Bahagian sendiri tidak menambah undi kolej: 1 Bahagian tetap 1 undi.</p>' +
        '<p class="note umno-panduan">Naikkan sokongan perwakilan sebelum PAU. Jelajah: +' + C.PUSAT.jelajahNaik + '% di satu Bahagian pilihan. Majlis Penerangan: +' + C.PUSAT.penerangNaik + '% di semua Bahagian dalam satu negeri. Setiap satu sekali sebulan.</p>' +
        meter('Sokongan perwakilan Bahagian', r.purata, fmt(r.sokongUndi) + ' / ' + fmt(r.pengundi));
      if (!pilihBhg || !r.senarai.some(function (x) { return x.kod === pilihBhg; })) { pilihBhg = r.senarai[0] && r.senarai[0].kod; }
      h += '<label class="note" for="umno-bhg">Bahagian untuk jelajah</label><select id="umno-bhg" class="select" style="width:100%;margin:4px 0 6px" data-umno-bhg>' +
        r.senarai.map(function (x) { return '<option value="' + esc(x.kod) + '"' + (x.kod === pilihBhg ? ' selected' : '') + '>' + esc(x.nama) + ' · ' + x.sokongan + '% · ' + fmt(x.wakil) + ' perwakilan</option>'; }).join('') + '</select>' +
        '<button type="button" class="btn btn--sm btn--ghost" data-umno="jelajah"' + (sj.boleh ? '' : ' disabled') + '>🚗 Jelajah Bahagian (' + C.PUSAT.jelajahAP + ' AP, ' + rm(C.PUSAT.jelajahMYR) + ', +' + C.PUSAT.jelajahNaik + '%)</button>' + (sj.boleh ? '' : ' <small class="note">' + esc(sj.sebab) + '</small>');
      var ng = M.senaraiNegeri(); if (!pilihNg || !ng.some(function (x) { return x.kod === pilihNg; })) { pilihNg = (p.kod && p.kod.negeri) ? String(parseInt(p.kod.negeri, 10)) : ng[0].kod; if (!ng.some(function (x) { return x.kod === pilihNg; })) { pilihNg = ng[0].kod; } }
      h += '<label class="note" for="umno-ng" style="display:block;margin-top:8px">Negeri untuk Majlis Penerangan</label><select id="umno-ng" class="select" style="width:100%;margin:4px 0 6px" data-umno-ng>' +
        ng.map(function (x) { return '<option value="' + esc(x.kod) + '"' + (x.kod === pilihNg ? ' selected' : '') + '>' + esc(x.nama) + ' · ' + x.bil + ' Bahagian</option>'; }).join('') + '</select>' +
        '<button type="button" class="btn btn--sm btn--ghost" data-umno="penerangan"' + (sp.boleh ? '' : ' disabled') + '>📢 Majlis Penerangan Badan Perhubungan (' + C.PUSAT.penerangAP + ' AP, ' + rm(C.PUSAT.penerangMYR) + ', +' + C.PUSAT.penerangNaik + '% satu negeri)</button>' + (sp.boleh ? '' : ' <small class="note">' + esc(sp.sebab) + '</small>');
      // Lantikan Ketua
      ['cawangan', 'bahagian'].forEach(function (pr) {
        if (!(J0 && J0.pegang(p, 'ketua_' + pr))) { return; }
        var N = pr === 'cawangan' ? 'Cawangan' : 'Bahagian', sl = M.statusLantikKetua(p, pr), K = C.KETUA;
        h += '<h3 class="umno-h">Lantikan Ketua ' + N + ' (Fasal ' + (pr === 'cawangan' ? '18.1.8' : '15.1.8') + ')</h3>';
        if (sl.boleh) {
          h += '<p class="note">Sekali setiap penggal, lantik Setiausaha, Bendahari, Ketua Penerangan dan ' + (pr === 'cawangan' ? 6 : 12) + ' AJK lantikan:</p>' +
            '<button type="button" class="btn btn--sm btn--ghost" data-umno="ketua" data-pr-umno="' + pr + '" data-pilih-umno="setia">🤝 Penyokong setia (AJK +' + K.setia.ajk + ', akar umbi ' + K.setia.akarUmbi + ')</button> ' +
            '<button type="button" class="btn btn--sm btn--ghost" data-umno="ketua" data-pr-umno="' + pr + '" data-pilih-umno="puak">🕊️ Wakil semua puak (akar umbi +' + K.puak.akarUmbi + ', AJK ' + K.puak.ajk + ')</button>' +
            (pr === 'bahagian' ? ' <button type="button" class="btn btn--sm btn--ghost" data-umno="ketua" data-pr-umno="bahagian" data-pilih-umno="muda">🌱 Pelapis muda (Belia +' + K.muda.belia + ', AJK +' + K.muda.ajk + ')</button>' : '');
        } else { h += '<p class="note">Lantikan penggal ini: ' + ({ setia: 'penyokong setia', puak: 'wakil semua puak', muda: 'pelapis muda' })[sl.sudah] + '.</p>'; }
      });
      // Lantikan Presiden
      h += '<h3 class="umno-h">Lantikan Presiden (Fasal 9.8.1)</h3>';
      if (M.adalahPresiden(p)) {
        var slp = M.statusLantikPresiden(p);
        if (slp.boleh) {
          h += '<p class="note">Lantik Setiausaha Agung, Bendahari, Ketua Penerangan dan 13 ahli MKT (sekurang-kurangnya 2 Wanita, 1 Pemuda dan 1 Puteri):</p>' +
            '<button type="button" class="btn btn--sm btn--ghost" data-umno="lantik" data-pilih-umno="setia">🤝 Penyokong setia (AJK +4)</button> ' +
            '<button type="button" class="btn btn--sm btn--ghost" data-umno="lantik" data-pilih-umno="pencabar">🕊️ Pencabar dalaman (perwakilan +4, AJK -2)</button>';
        } else { h += '<p class="note">Lantikan penggal ini: ' + (slp.sudah === 'pencabar' ? 'pencabar dalaman' : 'penyokong setia') + '.</p>'; }
        h += '<p class="note">Jika sokongan perwakilan Bahagian anda di bawah ' + C.PAK.sokongan + '%, separuh Bahagian boleh menuntut Perhimpunan Agung Khas untuk melucutkan anda (Fasal 8.5, 9.12).</p>';
      } else {
        var l = M.lantikanSemasa(p);
        h += kv('Kedekatan dengan Presiden', M.dekat(p) + '%');
        if (l) { h += kv('Lantikan anda', esc(l.jawatan) + ' · IP +' + NusaIP(l.ip) + ' sebulan'); }
        else {
          h += '<p class="note">Mohon lantikan Presiden. Lantikan memberi IP bulanan dan bonus pemilihan Pusat, dan tamat apabila Presiden baharu dipilih. Peluang ikut kedekatan anda dengan Presiden.</p>';
          C.LANTIKAN.forEach(function (d) {
            var s0 = M.statusMohon(p, d.kod);
            h += '<button type="button" class="btn btn--sm btn--ghost" style="margin:2px 4px 2px 0" data-umno="mohon" data-kod-umno="' + d.kod + '"' + (s0.boleh ? '' : ' disabled title="' + esc(s0.sebab) + '"') + '>' + esc(d.jawatan) + (s0.boleh ? ' (' + C.MOHON.ap + ' AP, ' + s0.peluang + '%)' : '') + '</button>';
          });
          var s1 = M.statusMohon(p, C.LANTIKAN[0].kod); if (!s1.boleh) { h += '<p class="note">' + esc(s1.sebab) + '</p>'; }
        }
      }
      return h + '<p class="note" style="margin-top:8px">Peraturan daripada Perlembagaan UMNO 2025; angka ialah andaian permainan.</p></section>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('change', function (ev) {
    var t = ev.target; if (!t || !t.hasAttribute) { return; }
    if (t.hasAttribute('data-umno-bhg')) { pilihBhg = t.value; } else if (t.hasAttribute('data-umno-ng')) { pilihNg = t.value; }
  });
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-umno]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-umno'), r = null;
    if (a === 'jelajah') { var sel = W.document.querySelector('[data-umno-bhg]'); r = M.jelajah(sel ? sel.value : pilihBhg); }
    else if (a === 'penerangan') { var sn = W.document.querySelector('[data-umno-ng]'); r = M.penerangan(sn ? sn.value : pilihNg); }
    else if (a === 'ketua') { r = M.lantikKetua(b.getAttribute('data-pr-umno'), b.getAttribute('data-pilih-umno')); }
    else if (a === 'lantik') { r = M.lantikPresiden(b.getAttribute('data-pilih-umno')); }
    else if (a === 'mohon') { r = M.mohon(b.getAttribute('data-kod-umno')); }
    if (!r) { return; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok && r.jaya !== false ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.umno-h{font-size:.92rem;margin:12px 0 4px}';
  W.document.head.appendChild(st);
  W.MyPolitikUMNOUI = { kad: kad, banner: banner };
})(window);
/* js/letak.js */
;/* ==========================================================================
   Nusa Politik — js/letak.js   (v13.12)
   Letak Jawatan: wakil rakyat (MP / ADUN) dan jawatan kerajaan (Menteri / EXCO / MB / TPM / PM).
   Mockup "Letak Jawatan & Syarat MB" (dipersetujui). Maklum balas pemain: lepaskan kerusi tanpa bersara supaya boleh Pindah Cawangan.
     - Letak jawatan kerajaan: kerusi kekal; jawatan tamat; Reputasi −2; tidak boleh dilobi semula selama 6 bulan.
     - Letak kerusi MP / ADUN: Reputasi −3, akar umbi −5; jawatan kerajaan yang bergantung pada kerusi itu turut tamat
       (MP → Timbalan Menteri, Menteri, TPM, PM; ADUN → EXCO, MB / Ketua Menteri / Premier, Menteri Negeri).
     - PRK bulan depan dengan calon parti (NPC); jika parti kalah, Reputasi −3 lagi.
       Tiada PRK jika 12 bulan atau kurang sebelum PRU / PRN yang mempertandingkan kerusi itu.
     - Dikunci semasa PRU / PRN atau PRK sedang berjalan.
   v13.19 (mockup "Letak Jawatan Parti", dipersetujui; maklum balas pemain di borang):
     - Letak jawatan parti: Stress −2 × beban jawatan serta-merta dan beban bulanan hilang; Reputasi 0 (Cawangan), −1 (Bahagian),
       −2 (Pusat), −3 (Presiden). Pengganti NPC; boleh bertanding semula pada pemilihan seterusnya. Tangga kerjaya kekal.
     - Presiden: Timbalan Presiden (NPC) menjadi Presiden; jika pemain PM, PM kekal hingga PRU dengan tekanan politik +10.
     - Dikunci semasa musim pemilihan parti (tahun pemilihan, bulan tetingkap dibuka) dan semasa PRU / PRK.
   ANDAIAN: peluang calon parti dalam PRK ikut Reputasi dan sentimen nasional (formula permainan, bukan ramalan).
   State: p.letak = { kabinetSehingga, prk:[{ jenis, nama, i }], sejarah:[] }.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikLetak = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function PRK() { return modul('MyPolitikPRK', 'prk.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function E() { return modul('MyPolitikElection', 'election.js'); }
  function CAL() { return modul('MyPolitikCalendar', 'calendar.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }
  var BULAN = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
  function neg(n) { return n < 0 ? '−' + Math.abs(n) : '+' + n; }
  function tb(i) { return BULAN[(i - 1) % 12] + ' ' + Math.floor((i - 1) / 12); }

  var CONFIG = {
    KERAJAAN: { reputasi: -2, bertenang: 6 },
    KERUSI: { reputasi: -3, akarUmbi: -5 },
    PARTI: { stressKali: 2, presiden: -3, pusat: -2, bahagian: -1, cawangan: 0, pmTekanan: 10 },
    PRK: { bulanDepan: 1, tanpaPRK: 12, kalahReputasi: -3, asas: 0.55, rep: 0.008, sentimen: 0.012, min: 0.2, maks: 0.85 }
  };
  var PERSEKUTUAN = ['TIMBALAN_MENTERI', 'MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI'];
  var NEGERI = ['EXCO_NEGERI', 'MENTERI_BESAR'];

  function dasar() { return { kabinetSehingga: 0, prk: [], sejarah: [] }; }
  function getLetak(p) {
    var b = dasar(), x = p && p.letak && typeof p.letak === 'object' ? p.letak : {};
    for (var k in b) { if (x[k] === undefined) { x[k] = b[k]; } }
    if (!Array.isArray(x.prk)) { x.prk = []; }
    if (!Array.isArray(x.sejarah)) { x.sejarah = []; }
    return x;
  }
  function simpan(l, kesan, log) { return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: { letak: l }, log: log }); }

  /** Jenis status → jenis kerusi PRK. */
  function jenisKerusi(st) { return st.jenis === 'ADUN' ? 'DUN' : 'PARLIMEN'; }
  /** Tahap kerajaan bergantung pada kerusi: 'MP' → persekutuan, 'ADUN' → negeri. */
  function bergantung(jenis, tahap) { return (jenis === 'MP' ? PERSEKUTUAN : NEGERI).indexOf(tahap) >= 0; }

  /** Dikunci semasa pilihan raya (PRU/PRN atau PRK) sedang berjalan. */
  function kunci(p) {
    var R = PRU(), K = PRK();
    if (R && R.getPRU && R.getPRU(p).aktif) { return 'Pilihan raya sedang berjalan.'; }
    if (K && K.getPRK && K.getPRK(p).aktif) { return 'PRK sedang berjalan.'; }
    if (p && p.tamat) { return 'Kerjaya sudah tamat.'; }
    return '';
  }
  /** Bulan lagi ke pilihan raya yang mempertandingkan kerusi ini (PRU, atau PRN bagi pemain Sarawak/Sabah). null = tidak diketahui. */
  function bulanKePilihanRaya(p, jenis) {
    var R = PRU(); if (!R || !R.getPRU) { return null; }
    var pru = R.getPRU(p), baki = (Number(pru.tahunPRU) || 0) * 12 + (Number(pru.bulanPRU) || 0) - idx(p);
    if (pru.jadualPBB) {                                                        // Sarawak / Sabah: DUN dalam PRN, Parlimen dalam PRU
      var musim = pru.jenisPBB === 'PRU' ? 'PRU' : 'PRN', perlu = jenis === 'ADUN' ? 'PRN' : 'PRU';
      if (musim !== perlu) { return baki + 12; }                                // pilihan raya kerusi ini selepas musim seterusnya (sekurang-kurangnya setahun lagi)
    }
    return baki;
  }
  function adaPRK(p, jenis) { var b = bulanKePilihanRaya(p, jenis); return b == null || b > CONFIG.PRK.tanpaPRK; }

  /** Senarai yang boleh dilepaskan: [{ id:'MP'|'ADUN'|'KERAJAAN', label, kerusi, sejak, kerajaan, ikut, prk }]. */
  function senarai(p) {
    var R = PRU(), K = KB(), h = [];
    var kb = K && K.getKabinet ? K.getKabinet(p) : null;
    (R && R.semuaStatus ? R.semuaStatus(p) : []).forEach(function (st) {
      var ikut = kb && kb.hasGovernmentRole && bergantung(st.jenis, kb.roleLevel) ? kb.portfolioName : '';
      h.push({ id: st.jenis, label: st.jenis === 'ADUN' ? 'ADUN' : 'Ahli Parlimen', kerusi: st.kerusi || '', sejak: st.sejakTahun ? tb(Number(st.sejakTahun) * 12 + (Number(st.sejakBulan) || 1)) : '',
        kerajaan: !!st.kerajaan, ikut: ikut, prk: adaPRK(p, st.jenis) });
    });
    if (kb && kb.hasGovernmentRole) {
      var fed = PERSEKUTUAN.indexOf(kb.roleLevel) >= 0;
      h.push({ id: 'KERAJAAN', label: kb.portfolioName, tahap: kb.roleLevel, persekutuan: fed, pm: kb.roleLevel === 'PERDANA_MENTERI' });
    }
    return h;
  }
  function status(p) { var s = kunci(p); return { boleh: !s, sebab: s }; }

  /* ---------- v13.19: jawatan parti ---------- */
  /** Musim pemilihan parti: tahun pemilihan dan bulan semasa dalam mana-mana tetingkap pencalonan / undi. */
  function musimPemilihan(p) {
    var Ee = E(), C = CAL();
    if (!Ee || !Ee.adalahTahunPemilihan || !Ee.adalahTahunPemilihan(p.tahun) || !C || !C.getTetingkap) { return false; }
    return ['cawangan', 'sayap_cawangan', 'bahagian', 'sayap_bahagian', 'pau'].some(function (k) { var w = null; try { w = C.getTetingkap(k, parseInt(p.bulan, 10)); } catch (e) { w = null; } return !!(w && w.status === 'dibuka'); });
  }
  function kunciParti(p) { var s = kunci(p); if (s) { return s; } return musimPemilihan(p) ? 'Musim pemilihan parti sedang berjalan.' : ''; }
  function statusParti(p) { var s = kunciParti(p); return { boleh: !s, sebab: s }; }
  function presidenJ(x) { return /^Presiden$/i.test(String(x && x.jawatan || '')); }
  function reputasiParti(x) { var C = CONFIG.PARTI, pg = Number(x.pangkat) || 0; return presidenJ(x) ? C.presiden : pg >= 8 ? C.pusat : pg >= 4 ? C.bahagian : C.cawangan; }
  function peringkatNama(x) { var pg = Number(x.pangkat) || 0; return presidenJ(x) || pg >= 8 ? 'Pusat' : pg >= 4 ? 'Bahagian' : 'Cawangan'; }
  /** Jawatan parti: [{ kod, jawatan, peringkat, pangkat, beban, reputasi, presiden }]. */
  function senaraiParti(p) {
    var Sx = ST(); if (!Sx || !Sx.pecahanBeban) { return []; }
    return Sx.pecahanBeban(p).filter(function (x) { return x.peringkat !== 'peranan' && !(p.parti === 'BERSAMA' && x.peringkat !== 'pusat'); }).map(function (x) { return { kod: x.kod, jawatan: x.jawatan, peringkat: peringkatNama(x), pangkat: x.pangkat, beban: x.beban, reputasi: reputasiParti(x), presiden: presidenJ(x) }; });
  }
  function bebanSebulan(p) { var Sx = ST(); return Sx && Sx.bebanEfektif ? Sx.bebanEfektif(p) : 0; }
  /** Letak jawatan parti mengikut kod. */
  function letakParti(kod) {
    var p = S().loadPlayer(), Sx = ST(); if (!p || !Sx) { return { ok: false, ralat: 'Tiada profil.' }; }
    var s = kunciParti(p); if (s) { return { ok: false, ralat: s }; }
    var x = senaraiParti(p).filter(function (y) { return y.kod === kod; })[0];
    if (!x) { return { ok: false, ralat: 'Anda tidak memegang jawatan ini.' }; }
    var r = Sx.lepasJawatan(kod); if (!r || !r.ok) { return { ok: false, ralat: 'Gagal meletak jawatan.' }; }
    var turun = CONFIG.PARTI.stressKali * x.beban, mesej = ['Anda meletak jawatan ' + x.jawatan + '.'];
    if (turun && Sx.laras) { Sx.laras({ stress: -turun }); mesej.push('Stress −' + turun + ', beban bulanan −' + x.beban + '.'); }
    p = S().loadPlayer();
    var l = getLetak(p); rekod(l, p, 'Letak jawatan parti: ' + x.jawatan);
    var K = KB(), kb = K && K.getKabinet ? K.getKabinet(p) : null;
    if (x.presiden) {
      mesej.push('Timbalan Presiden mengambil alih sebagai Presiden.');
      if (kb && kb.hasGovernmentRole && kb.roleLevel === 'PERDANA_MENTERI' && K.laras) { K.laras({ tekanan: CONFIG.PARTI.pmTekanan }); mesej.push('Anda kekal Perdana Menteri hingga PRU, tetapi tekanan politik +' + CONFIG.PARTI.pmTekanan + '.'); }
    }
    if (x.reputasi) { mesej.push('Reputasi ' + neg(x.reputasi) + '.'); }
    simpan(l, x.reputasi ? { reputasi: x.reputasi } : {}, { tindakan: 'letak_parti', nama: 'Letak jawatan parti: ' + x.jawatan, peringkat: 'ahli' });
    return { ok: true, mesej: mesej.join(' ') };
  }
  /** Tempoh bertenang lobi jawatan kerajaan selepas letak jawatan. */
  function bertenang(p) { var l = getLetak(p); return l.kabinetSehingga && idx(p) < l.kabinetSehingga ? l.kabinetSehingga : 0; }

  function rekod(l, p, teks) { l.sejarah = l.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, teks: teks }]).slice(-10); }

  /** Letak jawatan kerajaan (kerusi kekal). */
  function letakKerajaan() {
    var p = S().loadPlayer(), K = KB(); if (!p || !K) { return { ok: false, ralat: 'Tiada profil.' }; }
    var s = kunci(p); if (s) { return { ok: false, ralat: s }; }
    var kb = K.getKabinet(p); if (!kb.hasGovernmentRole) { return { ok: false, ralat: 'Anda tidak memegang jawatan kerajaan.' }; }
    var nama = kb.portfolioName, pm = kb.roleLevel === 'PERDANA_MENTERI';
    K.lucutJawatan('Anda meletak jawatan.');
    p = S().loadPlayer();
    var l = getLetak(p); l.kabinetSehingga = idx(p) + CONFIG.KERAJAAN.bertenang;
    rekod(l, p, 'Letak jawatan: ' + nama);
    var r = simpan(l, { reputasi: CONFIG.KERAJAAN.reputasi }, { tindakan: 'letak_kerajaan', nama: 'Letak jawatan: ' + nama, peringkat: 'ahli' });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    return { ok: true, mesej: 'Anda meletak jawatan ' + nama + '. Reputasi ' + neg(CONFIG.KERAJAAN.reputasi) + '.' + (pm ? ' Timbalan Perdana Menteri mengambil alih sebagai Perdana Menteri.' : '') +
      ' Anda tidak boleh dilobi untuk jawatan kerajaan sehingga ' + tb(l.kabinetSehingga) + '.' };
  }

  /** Letak kerusi wakil rakyat. jenis: 'MP' | 'ADUN'. */
  function letakKerusi(jenis) {
    var p = S().loadPlayer(), R = PRU(), K = KB(); if (!p || !R) { return { ok: false, ralat: 'Tiada profil.' }; }
    var s = kunci(p); if (s) { return { ok: false, ralat: s }; }
    var pru = R.getPRU(p), st = [pru.status, pru.statusKedua].filter(function (x) { return x && x.jenis === jenis; })[0];
    if (!st) { return { ok: false, ralat: 'Anda tidak memegang kerusi ini.' }; }
    var label = jenis === 'ADUN' ? 'ADUN' : 'Ahli Parlimen', kerusi = st.kerusi || '', prk = adaPRK(p, jenis), mesej = [];
    var kb = K && K.getKabinet ? K.getKabinet(p) : null, ikut = kb && kb.hasGovernmentRole && bergantung(jenis, kb.roleLevel) ? kb.portfolioName : '';
    // 1. jawatan kerajaan bergantung
    if (ikut) { K.lucutJawatan('Kerusi dilepaskan.'); mesej.push('Jawatan ' + ikut + ' turut tamat.'); }
    // 2. buang status kerusi
    p = S().loadPlayer(); pru = R.getPRU(p);
    if (pru.status && pru.status.jenis === jenis) { pru.status = pru.statusKedua || null; pru.statusKedua = null; }
    else if (pru.statusKedua && pru.statusKedua.jenis === jenis) { pru.statusKedua = null; }
    // 3. PRK
    var l = getLetak(p);
    if (ikut) { l.kabinetSehingga = Math.max(Number(l.kabinetSehingga) || 0, idx(p) + CONFIG.KERAJAAN.bertenang); }
    if (prk) { l.prk = l.prk.concat([{ jenis: jenisKerusi(st), nama: kerusi, i: idx(p) + CONFIG.PRK.bulanDepan }]); mesej.push('PRK ' + (jenis === 'ADUN' ? 'DUN ' : 'Parlimen ') + kerusi + ' diadakan ' + tb(idx(p) + CONFIG.PRK.bulanDepan) + ' dengan calon parti.'); }
    else { mesej.push('Tiada PRK: kerusi kosong sehingga pilihan raya akan datang.'); }
    rekod(l, p, 'Letak kerusi ' + label + ' ' + kerusi);
    var r = S().applyEffects({ reputasi: CONFIG.KERUSI.reputasi, kesetiaan: { akarUmbi: CONFIG.KERUSI.akarUmbi } }, { kiraTindakan: false, patch: { pru: pru, letak: l },
      log: { tindakan: 'letak_kerusi', nama: 'Letak jawatan ' + label + ' ' + kerusi, peringkat: 'ahli' } });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    return { ok: true, prk: prk, mesej: 'Anda meletak jawatan ' + label + ' ' + kerusi + '. Reputasi ' + neg(CONFIG.KERUSI.reputasi) + ', akar umbi ' + neg(CONFIG.KERUSI.akarUmbi) + '. ' + mesej.join(' ') };
  }

  /** Peluang calon parti menang PRK (ANDAIAN: ikut Reputasi dan sentimen nasional). */
  function peluangPRK(p) {
    var K = PRK(), sen = K && K.sentimenNasional ? Number(K.sentimenNasional(p)) || 0 : 0, C = CONFIG.PRK;
    return clamp(C.asas + ((Number(p.reputasi) || 50) - 50) * C.rep + sen * C.sentimen, C.min, C.maks);
  }
  /** Bulanan: selesaikan PRK calon parti yang sudah tiba. */
  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.letak) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S() && S().loadPlayer(), ev = [];
    if (!p || p.tamat || !p.letak) { return { peristiwa: ev }; }
    var l = getLetak(p), kini = idx(p), tiba = l.prk.filter(function (x) { return x.i <= kini; });
    if (!tiba.length) { return { peristiwa: ev }; }
    var r = rng(o), rep = 0, kalahList = [];
    l.prk = l.prk.filter(function (x) { return x.i > kini; });
    tiba.forEach(function (x) {
      var pel = peluangPRK(p), menang = r() < pel, n = (x.jenis === 'DUN' ? 'DUN ' : 'Parlimen ') + x.nama;
      if (!menang) { rep += CONFIG.PRK.kalahReputasi; kalahList.push(x); }
      rekod(l, p, 'PRK ' + n + ': calon parti ' + (menang ? 'menang' : 'kalah'));
      ev.push({ jenis: menang ? 'letak_prk_menang' : 'letak_prk_kalah', mesej: 'PRK ' + n + ' (selepas anda meletak jawatan): calon parti ' + (menang ? 'MENANG. Kerusi kekal milik parti.' : 'KALAH. Reputasi ' + neg(CONFIG.PRK.kalahReputasi) + '.') });
    });
    simpan(l, rep ? { reputasi: rep } : {}, { tindakan: 'letak_prk', nama: 'Keputusan PRK selepas letak jawatan', peringkat: 'ahli' });
    var KSm = modul('MyPolitikKerusiSemasa', 'kerusi-semasa.js');                // v13.26: kerusi bertukar tangan dalam carta hemisikal
    if (KSm && KSm.selepasPRKLetak) { kalahList.forEach(function (x) { try { KSm.selepasPRKLetak(x, false, r); } catch (eK) { /* abaikan */ } }); }
    return { peristiwa: ev };
  }

  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, getLetak: getLetak, senarai: senarai, status: status, kunci: kunci, adaPRK: adaPRK, bulanKePilihanRaya: bulanKePilihanRaya,
    bertenang: bertenang, senaraiParti: senaraiParti, statusParti: statusParti, musimPemilihan: musimPemilihan, bebanSebulan: bebanSebulan, letakParti: letakParti, letakKerajaan: letakKerajaan, letakKerusi: letakKerusi, peluangPRK: peluangPRK, prosesBulan: prosesBulan, tb: tb, neg: neg };
});
/* js/letak-ui.js */
;/* ==========================================================================
   Nusa Politik — js/letak-ui.js   (v13.12)
   Kad "🏛️ Jawatan & Letak Jawatan" di tab Profil (v13.19: dahulu "Wakil Rakyat & Kerajaan"; kini termasuk jawatan parti) dan skrin pengesahan Letak Jawatan (logik dalam js/letak.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikLetak, S = W.MyPolitikSave;
  if (!M || !S) { return; }
  var esc = W.NusaAsas.esc;
  function neg(n) { return M.neg(n); }
  function U() { return W.NusaUI || {}; }
  function baris(x, boleh) {
    var ik = x.id === 'MP' ? '🏢' : x.id === 'ADUN' ? '🏛️' : '👔';
    var tajuk = x.id === 'KERAJAAN' ? esc(x.label) : esc(x.label) + ' <span>' + esc(x.kerusi) + '</span>';
    var kecil = x.id === 'KERAJAAN' ? (x.persekutuan ? 'Jawatan kerajaan persekutuan' : 'Jawatan kerajaan negeri') : (x.sejak ? 'Sejak ' + esc(x.sejak) : '') + (x.kerajaan ? ' · kerajaan' : ' · pembangkang');
    var lbl = x.id === 'KERAJAAN' ? 'Letak jawatan' : 'Letak jawatan ' + (x.id === 'MP' ? 'MP' : 'ADUN');
    return '<div class="letak-baris"><span class="letak-ikon" aria-hidden="true">' + ik + '</span><div class="letak-teks"><b>' + tajuk + '</b><small class="note">' + kecil + '</small></div>' +
      '<button type="button" class="btn btn--sm btn--ghost letak-btn" data-letak="' + esc(x.id) + '"' + (boleh ? '' : ' disabled') + '>' + lbl + '</button></div>';
  }
  function barisParti(x, boleh) {
    return '<div class="letak-baris"><span class="letak-ikon" aria-hidden="true">' + (x.presiden ? '👑' : x.peringkat === 'Pusat' ? '🏛️' : x.peringkat === 'Bahagian' ? '🏢' : '🏠') + '</span><div class="letak-teks"><b>' + esc(x.jawatan) + '</b><small class="note">' + esc(x.peringkat) + ' · beban Stress +' + x.beban + ' sebulan</small></div>' +
      '<button type="button" class="btn btn--sm btn--ghost letak-btn" data-letak-parti="' + esc(x.kod) + '"' + (boleh ? '' : ' disabled') + '>Letak jawatan</button></div>';
  }
  function kad(p) {
    try {
      var s = M.senarai(p), sp = M.senaraiParti ? M.senaraiParti(p) : [];
      if (!s.length && !sp.length) { return ''; }
      var st = M.status(p), stp = M.statusParti ? M.statusParti(p) : st, h = '<section class="card letak-kad"><h2 class="card__title" style="margin:0 0 6px">🏛️ Jawatan &amp; Letak Jawatan</h2>';
      var bb = M.bebanSebulan ? M.bebanSebulan(p) : 0, w = Math.max(0, Math.min(100, bb * 4));
      h += '<div class="loy__row"><div class="loy__label"><span>Beban Stress sebulan (semua jawatan)</span><b>+' + bb + '</b></div><div class="progress progress--sm" role="img" aria-label="Beban Stress sebulan +' + bb + '"><div class="progress__bar" style="width:' + w + '%;background:var(--danger)"></div></div></div>';
      if (sp.length) { h += '<h3 class="letak-h">Jawatan parti</h3>' + sp.map(function (x) { return barisParti(x, stp.boleh); }).join(''); }
      if (s.length) { h += '<h3 class="letak-h">Wakil rakyat &amp; kerajaan</h3>' + s.map(function (x) { return baris(x, st.boleh); }).join(''); }
      h += '<p class="note" style="margin-top:6px">' + (stp.boleh ? 'Butang dikunci semasa musim pemilihan parti, pilihan raya atau PRK.' : '🔒 ' + esc(stp.sebab) + (st.boleh && s.length ? ' Jawatan parti dikunci buat sementara.' : ' Letak jawatan dikunci buat sementara.')) + '</p>';
      var l = M.getLetak(p);
      if (l.prk && l.prk.length) { h += l.prk.map(function (x) { return '<p class="note">🗳️ PRK ' + (x.jenis === 'DUN' ? 'DUN ' : 'Parlimen ') + esc(x.nama) + ': ' + esc(M.tb(x.i)) + ' (calon parti)</p>'; }).join(''); }
      var bt = M.bertenang(p); if (bt) { h += '<p class="note">⏳ Tidak boleh dilobi untuk jawatan kerajaan sehingga ' + esc(M.tb(bt)) + '.</p>'; }
      return h + '</section>';
    } catch (e) { return ''; }
  }
  function isiSahkan(p, x) {
    var C = M.CONFIG, li = [];
    if (x.id === 'KERAJAAN') {
      li.push('Reputasi ' + neg(C.KERAJAAN.reputasi) + '. Elaun dan peruntukan (CDF) tamat.');
      li.push('Kerusi wakil rakyat anda kekal.');
      if (x.pm) { li.push('Timbalan Perdana Menteri mengambil alih sebagai Perdana Menteri.'); }
      li.push('Tidak boleh dilobi untuk jawatan kerajaan selama ' + C.KERAJAAN.bertenang + ' bulan.');
    } else {
      li.push('Reputasi ' + neg(C.KERUSI.reputasi) + ', sokongan akar umbi ' + neg(C.KERUSI.akarUmbi) + '.');
      if (x.ikut) { li.push('Jawatan ' + esc(x.ikut) + ' juga tamat (bergantung pada kerusi ' + (x.id === 'MP' ? 'Parlimen' : 'DUN') + ').'); }
      li.push(x.prk ? 'PRK ' + (x.id === 'MP' ? 'Parlimen ' : 'DUN ') + esc(x.kerusi) + ' diadakan bulan depan. Parti meletakkan calon lain; anda tidak bertanding. Jika parti kalah dalam PRK: Reputasi ' + neg(C.PRK.kalahReputasi) + ' lagi.'
        : 'Tiada PRK (' + C.PRK.tanpaPRK + ' bulan atau kurang sebelum pilihan raya): kerusi kosong sehingga pilihan raya akan datang.');
    }
    var lain = M.senarai(p).filter(function (y) { return y.id !== x.id && !(x.id !== 'KERAJAAN' && y.id === 'KERAJAAN' && x.ikut); });
    if (!lain.length) { li.push('Selepas tiada kerusi dan jawatan kerajaan, Pindah Cawangan boleh dibuka (syarat lain kekal).'); }
    return '<p class="acara__ikon" aria-hidden="true">⚠️</p><ul class="letak-sahkan">' + li.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>';
  }
  async function sahkan(id) {
    var p = S.loadPlayer(), x = M.senarai(p).filter(function (y) { return y.id === id; })[0];
    if (!x || !U().modal) { return; }
    var tajuk = x.id === 'KERAJAAN' ? 'Letak jawatan ' + x.label + '?' : 'Letak jawatan ' + x.label + ' ' + x.kerusi + '?';
    var ya = await U().modal({ tajuk: tajuk, isi: isiSahkan(p, x), butang: [{ label: 'Ya, letak jawatan', nilai: 'ya', kelas: 'btn--danger' }, { label: 'Batal', nilai: '', kelas: 'btn--ghost' }] });
    if (ya !== 'ya') { return; }
    var r = x.id === 'KERAJAAN' ? M.letakKerajaan() : M.letakKerusi(x.id);
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  }
  async function sahkanParti(kod) {
    var p = S.loadPlayer(), x = (M.senaraiParti(p) || []).filter(function (y) { return y.kod === kod; })[0], C = M.CONFIG.PARTI;
    if (!x || !U().modal) { return; }
    var li = ['Beban Stress −' + x.beban + ' sebulan mulai bulan depan; Stress −' + (C.stressKali * x.beban) + ' serta-merta.'];
    li.push(x.reputasi ? 'Reputasi ' + neg(x.reputasi) + '.' : 'Tiada kesan Reputasi.');
    li.push(x.presiden ? 'Timbalan Presiden (NPC) menjadi Presiden. Rundingan kerajaan selepas PRU tidak lagi dibuat oleh anda.' : 'Pengganti NPC mengambil alih sehingga pemilihan seterusnya; anda boleh bertanding semula ketika itu.');
    if (x.presiden) { var kb = W.MyPolitikKabinet ? W.MyPolitikKabinet.getKabinet(p) : null; if (kb && kb.roleLevel === 'PERDANA_MENTERI') { li.push('Anda kekal Perdana Menteri hingga PRU seterusnya, tetapi tekanan politik +' + C.pmTekanan + '.'); } }
    li.push('Jawatan lain kekal.');
    var ya = await U().modal({ tajuk: 'Letak jawatan ' + x.jawatan + '?', isi: '<p class="acara__ikon" aria-hidden="true">⚠️</p><ul class="letak-sahkan">' + li.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>',
      butang: [{ label: 'Ya, letak jawatan', nilai: 'ya', kelas: 'btn--danger' }, { label: 'Batal', nilai: '', kelas: 'btn--ghost' }] });
    if (ya !== 'ya') { return; }
    var r = M.letakParti(kod);
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-letak],[data-letak-parti]') : null; if (!b || b.disabled) { return; }
    if (b.hasAttribute('data-letak-parti')) { sahkanParti(b.getAttribute('data-letak-parti')); return; }
    sahkan(b.getAttribute('data-letak'));
  });
  var st = W.document.createElement('style');
  st.textContent = '.letak-baris{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--border,rgba(127,127,127,.2))}.letak-baris:first-of-type{border-top:0}' +
    '.letak-ikon{flex:none;font-size:1.2rem}.letak-teks{flex:1;min-width:0;display:flex;flex-direction:column;overflow-wrap:anywhere}.letak-btn{flex:none;color:var(--danger,#c0392b)}' +
    '.letak-sahkan{margin:6px 0 0;padding-left:1.1rem;text-align:left}.letak-sahkan li{margin:4px 0}' +
    '.letak-h{font-size:.92rem;margin:12px 0 2px}.mbsemak{list-style:none;padding:0;margin:6px 0}.mbsemak li{margin:4px 0}';
  W.document.head.appendChild(st);
  W.MyPolitikLetakUI = { kad: kad };
})(window);
