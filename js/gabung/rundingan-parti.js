/* Dijana oleh tools/gabung.js: jangan sunting. */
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
/* js/meja.js */
;/* ==========================================================================
   Nusa Politik — js/meja.js   (v16.26, maklum balas baris 102, mockup v16-runding-kerajaan dipersetujui)
   Meja rundingan membentuk kerajaan persekutuan selepas Parlimen tergantung (gabungan sendiri kurang 112 kerusi).
     - Presiden parti: 5 hari. Sehari satu rakan dan satu tawaran. Persetujuan 70 = rakan bersetuju.
       Persetujuan mula = separuh Kesediaan (js/rundingan.js); rakan lebih besar daripada gabungan sendiri +10 (jawatan PM menjadi miliknya).
     - Tawaran: Timbalan PM +25 (seorang rakan, perwakilan -6), Menteri +10 (maks 3 setiap rakan, perwakilan -2),
       janji dasar +15 (tunaikan dalam 24 bulan), hujah +8 hingga +14 (separuh setiap kali diulang dengan rakan yang sama), desak (peluang ikut persetujuan semasa, 45 = 50%; gagal = rakan keluar).
     - Lawan tradisi (PH, PN, BN mengikut pemain): semua tawaran hanya 60% berkesan.
     - Seorang rakan turut didekati gabungan lawan: persetujuannya turun 5 setiap hari yang dia tidak dirunding.
     - Timbalan / Naib Presiden: dilantik wakil runding (2 hari, paling banyak dua rakan, tanpa tawaran Timbalan PM). Hasil hanya menambah kerusi.
     - Janji gabungan: 3 langkah (1 AP, RM 5,000). Tidak ditunaikan: kestabilan gabungan -15, hubungan gabungan -8.
     - v16.28 Kerajaan negeri: DUN tergantung (gabungan sendiri kurang separuh DUN + 1, tiada blok lawan bermajoriti), Pengerusi Badan Perhubungan Negeri,
       3 hari. Tawaran: kerusi EXCO (maks 2 setiap rakan) dan janji negeri; tiada jawatan Timbalan PM. Rakan lebih besar memegang jawatan MB / KM.
       Sabah, Sarawak dan Wilayah Persekutuan: tidak terlibat (anggaran PRN sendiri / tiada DUN).
   State: p.pru.nasional.meja (Presiden), p.pru.wakil { kunci, status, meja, jaya } , p.janjiGabungan [{ kod, tahun, mula, tamat, maju }]
   ANDAIAN: semua angka ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikMeja = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function RG() { return modul('MyPolitikRundingan', 'rundingan.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var rngLalai = Math.random; function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = { MAJORITI: 112, HARI: 5, SETUJU: 70, MULA: 0.5, BESAR: 10, TRADISI: 0.6, TRADISI_KOMPONEN: 0.8, SUSUT: 5, MIN: 5,
    TAWARAN: { tpm: { nilai: 25, perwakilan: -6 }, menteri: { nilai: 10, perwakilan: -2, maks: 3 }, janji: { nilai: 15, bulan: 24 }, hujah: { min: 8, maks: 14, ulang: 0.5 }, desak: { bahagi: 90, min: 0.05, maks: 0.8 }, speaker: { nilai: 12 }, glc: { nilai: 15, integriti: -3 }, csa: { nilai: 20 } },   // v17.44 (baris 465)
    GAGAL_HUBUNGAN: -5,
    WAKIL: { hari: 2, rakan: 2, pangkat: 10, ip: 15, lobi: 0.10, maksKerusi: 32 },
    JANJI: { langkah: 3, ap: 1, myr: 5000, kestabilan: -15, hubungan: -8, siap: { hubungan: 5, reputasi: 1 } },
    NEGERI: { hari: 3, mula: 0.6, exco: 2, ip: 10, reputasi: 2, janjiReputasi: -3 },
    DASAR_NEGERI: { PH: 'Pakej tadbir urus negeri', PN: 'Dana masjid dan sekolah agama negeri', BN: 'Dana jalan luar bandar negeri', BEBAS: 'Peruntukan kawasan ADUN Bebas' },
    DASAR: { GPS: 'Peruntukan luar bandar Sarawak', GRS: 'Dana pembangunan Sabah', BEBAS: 'Peruntukan kawasan Ahli Parlimen Bebas', PH: 'Pakej reformasi institusi', PN: 'Dana pembangunan Pantai Timur', BN: 'Dana ekonomi luar bandar',
      MCA: 'Dana sekolah jenis kebangsaan', MIC: 'Dana pembangunan komuniti India', PPP: 'Geran perniagaan kecil', DAP: 'Dana naik taraf bandar', PKR: 'Pakej gaji dan kos sara hidup', AMANAH: 'Dana kebajikan dan masjid', BERSATU: 'Dana usahawan muda', GERAKAN: 'Dana pembangunan Pulau Pinang', UMNO: 'Dana ekonomi luar bandar', PAS: 'Dana pembangunan Pantai Timur' } };

  function tawaranDiberi(m) { return Object.keys(m.r).some(function (k) { return m.r[k].tpm && !m.r[k].keluar; }); }
  /** Bina meja daripada calon rakan (js/rundingan.js). */
  function bina(calon, sendiri, hari, ng) {
    var mula = ng ? CONFIG.NEGERI.mula : CONFIG.MULA, m = { hari: 1, had: hari, guna: 0, sendiri: sendiri, r: {}, dekat: null, lawan: null }, lawan = null, dekat = null;
    calon.forEach(function (x) {
      var besar = x.slot !== 'BEBAS' && x.n > sendiri;
      m.r[x.kod] = { kod: x.kod, nama: x.nama, slot: x.slot, n: x.n, akarUmbi: x.akarUmbi || 0, sebab: x.sebab || '', besar: besar, s: x.kesediaan ? clamp(Math.round(x.kesediaan * mula) + (besar ? CONFIG.BESAR : 0), CONFIG.MIN, CONFIG.SETUJU - 1) : 0, menteri: 0, hujah: 0, tpm: false, janji: false, setuju: false, keluar: false };
      if (/^(PH|PN|BN)$/.test(x.kod) && (!lawan || x.n > lawan.n)) { lawan = x; }
      if (x.slot !== 'BEBAS' && !x.akarUmbi && x.kesediaan && (!dekat || x.n > dekat.n)) { dekat = x; }
    });
    if (ng) { m.maj = ng.maj; m.jum = ng.jum; m.negeri = ng.negeri; return m; }
    if (lawan && dekat && lawan.kod !== dekat.kod) { m.lawan = lawan.kod; m.dekat = dekat.kod; }
    return m;
  }
  function jumlah(m) { return m.sendiri + Object.keys(m.r).reduce(function (a, k) { return a + (m.r[k].setuju ? m.r[k].n : 0); }, 0); }
  function RP() { return modul('MyPolitikRundinganParti', 'rundingan-parti.js'); }
  function setuju(m) { return Object.keys(m.r).map(function (k) { return m.r[k]; }).filter(function (x) { return x.setuju; }); }
  /** Harga perjanjian semasa (rakan yang bersetuju sahaja). */
  function harga(m) {
    var T = CONFIG.TAWARAN, o = { tpm: null, menteri: 0, janji: [], perwakilan: 0, akarUmbi: 0, speaker: null, glc: 0, csa: [] };
    setuju(m).forEach(function (x) { if (x.tpm) { o.tpm = x.kod; o.perwakilan += T.tpm.perwakilan; } o.menteri += x.menteri; o.perwakilan += x.menteri * T.menteri.perwakilan; if (x.janji) { o.janji.push(x.kod); } if (x.speaker) { o.speaker = x.kod; } if (x.glc) { o.glc++; } if (x.csa) { o.csa.push(x.kod); } o.akarUmbi += x.akarUmbi; });
    return o;
  }

  /* ---------- Presiden ---------- */
  function mejaPresiden(p) { var P = PR(), n = P && P.nasionalTertunggak ? P.nasionalTertunggak(p) : null; return n && n.status === 'PEMBANGKANG' ? n.meja || null : null; }
  function mulaPresiden() {
    var p = S().loadPlayer(), P = PR(), pru = P.getPRU(p), n = P.nasionalTertunggak(p), m = mejaPresiden(p); if (m) { return { ok: true, meja: m }; }
    var c = n && RG() ? RG().calon(p) : []; if (!c.length) { return { ok: false, ralat: 'Tiada rundingan kerajaan.' }; }
    pru = salin(pru); pru.nasional.meja = bina(c, n.parti + n.rakan, CONFIG.HARI); if (RP()) { RP().tambahMeja(p, pru.nasional.meja, n); }   // v17.44: parti komponen
    var h = S().applyEffects({}, { kiraTindakan: false, patch: { pru: pru } }); return h.ok ? { ok: true, meja: pru.nasional.meja } : { ok: false, ralat: h.ralat };
  }

  /* ---------- Wakil runding (Timbalan / Naib Presiden) ---------- */
  function pangkatUtama(p) { var j = modul('MyPolitikJawatan', 'jawatan.js'); return j && j.pangkatTertinggi ? Number(j.pangkatTertinggi(p, 'utama')) || 0 : 0; }
  /** Tugasan wakil: { kunci, status, presiden:[kod], calon:[...], kerajaan, jumlah } atau null. Bulan PRU itu sahaja. */
  function wakil(p) {
    var P = PR(), pru = P && P.getPRU ? P.getPRU(p) : null, kunci = p ? p.tahun + '-' + p.bulan : '', kn = p && p.kerusiNasional, W = CONFIG.WAKIL, R = RG();
    if (!p || p.tamat || !pru || pru.aktif || pru.wakilBuka !== kunci || !kn || kn.tahun + '-' + kn.bulan !== kunci || !kn.rundingNPC || !R || /^(PEJUANG|PSENDIRI)$/.test(p.parti)) { return null; }
    if (pangkatUtama(p) < W.pangkat || (P.adalahPresiden && P.adalahPresiden(p))) { return null; }
    var w = pru.wakil && pru.wakil.kunci === kunci ? pru.wakil : null; if (w && w.status === 'selesai') { return null; }
    if (w && w.meja) { return { kunci: kunci, status: w.status, meja: w.meja, presiden: w.presiden, kerajaan: w.kerajaan }; }
    var a = kn.rundingNPC, dasar = { tahun: kn.tahun, bulan: kn.bulan, parti: kn.parti, rakan: a.rakan, bebas: a.bebas, pembangkang: a.pembangkang }, semua = R.calonDari(p, dasar, pru.hubunganGabungan);
    var ok = semua.filter(function (x) { return a.setuju.indexOf(x.kod) >= 0; }), jum = kn.parti + a.rakan + ok.reduce(function (t, x) { return t + x.n; }, 0), perlu = CONFIG.MAJORITI - jum;
    var baki = semua.filter(function (x) { return a.setuju.indexOf(x.kod) < 0 && x.kesediaan > 0 && x.n > 0; }), pilih;
    if (perlu > 0) { pilih = baki.sort(function (x, y) { return y.kesediaan - x.kesediaan || y.n - x.n; }).slice(0); var c = [], t = 0; pilih.forEach(function (x) { if (t < perlu && c.length < W.rakan) { c.push(x); t += x.n; } }); if (t < perlu) { c = baki.sort(function (x, y) { return y.n - x.n; }).slice(0, W.rakan); t = c.reduce(function (z, x) { return z + x.n; }, 0); } pilih = t >= perlu ? c : []; }
    else { pilih = baki.filter(function (x) { return !x.akarUmbi && x.n <= W.maksKerusi; }).sort(function (x, y) { return y.kesediaan - x.kesediaan; }).slice(0, W.rakan); }
    if (!pilih.length) { return null; }
    var m = bina(pilih, jum, W.hari); m.dekat = null; m.lawan = null; m.wakil = true;
    return { kunci: kunci, status: 'tawar', meja: m, presiden: ok.map(function (x) { return { kod: x.kod, slot: x.slot, n: x.n, nama: x.nama }; }), kerajaan: perlu <= 0 };
  }
  function simpanWakil(p, x) { var pru = salin(PR().getPRU(p)); pru.wakil = x; return S().applyEffects({}, { kiraTindakan: false, patch: { pru: pru } }); }
  function mulaWakil(ya) {
    var p = S().loadPlayer(), w = wakil(p); if (!w) { return { ok: false, ralat: 'Tiada tugasan wakil runding.' }; }
    if (!ya) { simpanWakil(p, { kunci: w.kunci, status: 'selesai', jaya: false }); return { ok: true, mesej: 'Anda menyerahkan rundingan kepada Presiden.' }; }
    var h = simpanWakil(p, { kunci: w.kunci, status: 'runding', meja: w.meja, presiden: w.presiden, kerajaan: w.kerajaan }); return h.ok ? { ok: true, meja: w.meja } : { ok: false, ralat: h.ralat };
  }

  /* ---------- Tawaran ---------- */
  function semak(m, kod, jenis) {
    var x = m && m.r[kod], T = CONFIG.TAWARAN; if (!x) { return 'Rakan tidak dijumpai.'; }
    if (m.hari > m.had) { return 'Tempoh rundingan sudah tamat.'; } if (x.setuju) { return 'Rakan ini sudah bersetuju.'; } if (x.keluar) { return 'Rakan ini sudah keluar daripada rundingan.'; } if (!x.s) { return x.sebab || 'Rakan ini tidak boleh dirunding.'; }
    if (jenis === 'tpm') { if (m.negeri) { return 'Tawaran tidak sah.'; } if (m.wakil) { return 'Hanya Presiden boleh menawarkan jawatan ini.'; } if (x.csa) { return 'Sokongan bersyarat: tiada jawatan Menteri.'; } if (x.besar || x.slot === 'BEBAS') { return 'Tidak sesuai untuk rakan ini.'; } return tawaranDiberi(m) ? 'Jawatan ini sudah ditawarkan.' : ''; }
    if (x.csa && jenis === 'menteri') { return 'Sokongan bersyarat: tiada jawatan Menteri.'; }
    if (jenis === 'menteri') { var mk = m.negeri ? CONFIG.NEGERI.exco : T.menteri.maks; return x.menteri >= mk ? 'Paling banyak ' + mk + ' jawatan.' : ''; }
    if (jenis === 'janji') { return x.janji ? 'Sudah dijanjikan.' : ''; }
    if (/^(speaker|glc|csa)$/.test(jenis)) {   // v17.44
      if (m.negeri || m.wakil) { return 'Hanya Presiden boleh menawarkan jawatan ini.'; }
      if (jenis === 'speaker') { return Object.keys(m.r).some(function (k) { return m.r[k].speaker && !m.r[k].keluar; }) ? 'Jawatan ini sudah ditawarkan.' : ''; }
      if (jenis === 'glc') { return x.glc ? 'Sudah ditawarkan.' : ''; } return x.csa ? 'Sudah ditawarkan.' : x.menteri || x.tpm ? 'Rakan ini sudah dijanjikan jawatan Kabinet.' : '';
    }
    return T[jenis] ? '' : 'Tawaran tidak sah.';
  }
  /** Nilai sebenar satu tawaran kepada rakan ini: [min, maks]. */
  function nilaiTawaran(x, jenis) {
    var T = CONFIG.TAWARAN[jenis], f = x.akarUmbi ? (x.induk ? CONFIG.TRADISI_KOMPONEN : CONFIG.TRADISI) : 1; if (jenis === 'hujah') { f *= Math.pow(T.ulang, x.hujah || 0); return [Math.max(1, Math.round(T.min * f)), Math.max(1, Math.round(T.maks * f))]; }
    return T.nilai ? [Math.round(T.nilai * f), Math.round(T.nilai * f)] : [0, 0];
  }
  function peluangDesak(x) { var D = CONFIG.TAWARAN.desak; return clamp(x.s / D.bahagi, D.min, D.maks); }
  /** Buat satu tawaran (satu hari). siapa = 'presiden' | 'wakil'. */
  function tawar(siapa, kod, jenis, o) {
    var p = S().loadPlayer(), w = siapa === 'wakil' ? wakil(p) : null, m0 = siapa === 'negeri' ? mejaNegeri(p) : siapa === 'wakil' ? (w && w.status === 'runding' ? w.meja : null) : mejaPresiden(p); if (!m0) { return { ok: false, ralat: 'Tiada rundingan kerajaan.' }; }
    var e = semak(m0, kod, jenis); if (e) { return { ok: false, ralat: e }; }
    var m = salin(m0), x = m.r[kod], T = CONFIG.TAWARAN, r = rng(o), v = nilaiTawaran(x, jenis), n = v[0], putus = false;
    if (jenis === 'tpm') { x.tpm = true; } else if (jenis === 'menteri') { x.menteri++; } else if (jenis === 'janji') { x.janji = true; } else if (/^(speaker|glc|csa)$/.test(jenis)) { x[jenis] = true; }
    else if (jenis === 'hujah') { n = v[0] + Math.floor(r() * (v[1] - v[0] + 1)); x.hujah = (x.hujah || 0) + 1; }
    else if (r() < peluangDesak(x)) { n = CONFIG.SETUJU - x.s; } else { putus = true; }
    if (putus) { x.keluar = true; x.s = 0; x.tpm = false; x.menteri = 0; x.janji = false; x.speaker = x.glc = x.csa = false; } else { x.s = clamp(x.s + n, 0, 100); if (x.s >= CONFIG.SETUJU) { x.setuju = true; if (RP()) { RP().selepasSetuju(m, x); } } }
    var d = m.dekat && m.dekat !== kod ? m.r[m.dekat] : null, turun = 0; if (d && !d.setuju && !d.keluar) { turun = Math.max(0, Math.min(CONFIG.SUSUT, d.s - CONFIG.MIN)); d.s -= turun; }
    m.hari++; m.guna++;
    var pru = salin(PR().getPRU(p)); if (siapa === 'negeri') { pru.mejaNegeri.meja = m; } else if (siapa === 'wakil') { pru.wakil.meja = m; } else { pru.nasional.meja = m; }
    var h = S().applyEffects({}, { kiraTindakan: false, patch: { pru: pru } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var nm = kod === 'BEBAS' ? 'Calon bebas' : kod;
    return { ok: true, setuju: x.setuju, keluar: putus, n: n, meja: m, mesej: putus ? nm + ' keluar daripada rundingan.' : x.setuju ? nm + ' bersetuju menyertai kerajaan.' : nm + ': persetujuan +' + n + ' (' + x.s + ' / ' + CONFIG.SETUJU + ').', turun: turun > 0 ? m.dekat : null };
  }
  /** Keputusan meja: boleh disahkan? masih ada hari? masih mungkin? */
  function status(m) { var j = jumlah(m), baki = Math.max(0, m.had - m.hari + 1), ada = Object.keys(m.r).some(function (k) { var x = m.r[k]; return x.s && !x.setuju && !x.keluar; }); return { jumlah: j, cukup: j >= (m.maj || CONFIG.MAJORITI), baki: baki, terus: baki > 0 && ada, harga: harga(m) }; }

  function sahkanPresiden() {
    var p = S().loadPlayer(), m = mejaPresiden(p); if (!m) { return { ok: false, ralat: 'Tiada rundingan kerajaan.' }; }
    var st = status(m); if (!st.cukup) { return { ok: false, ralat: 'Jumlah kerusi ' + st.jumlah + ' belum mencapai ' + CONFIG.MAJORITI + '.' }; }
    var h = PR().terimaGabungan(setuju(m), st.harga); if (!h.ok) { return h; }
    if (st.harga.glc) { var IG = modul('MyPolitikIntegriti', 'integriti.js'); if (IG && IG.ubahSkor) { IG.ubahSkor(CONFIG.TAWARAN.glc.integriti * st.harga.glc, 'Jawatan GLC dalam rundingan kerajaan'); } }
    if (st.harga.janji.length) { p = S().loadPlayer(); S().applyEffects({}, { kiraTindakan: false, patch: { janjiGabungan: (Array.isArray(p.janjiGabungan) ? p.janjiGabungan : []).filter(function (x) { return x.negeri; }).concat(st.harga.janji.map(function (k) { return { kod: k, tahun: p.tahun, bulan: p.bulan, mula: idx(p), tamat: idx(p) + CONFIG.TAWARAN.janji.bulan, maju: 0 }; })) } }); }
    return h;
  }
  function gagalPresiden() {
    var p = S().loadPlayer(), pru = salin(PR().getPRU(p)), n = pru.nasional; if (!n || n.selesai || n.status !== 'PEMBANGKANG') { return { ok: false, ralat: 'Tiada rundingan kerajaan.' }; }
    var guna = n.meja && n.meja.guna > 0; n.mejaGagal = true; if (guna) { pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) + CONFIG.GAGAL_HUBUNGAN, 0, 100); }
    var h = S().applyEffects({}, { kiraTindakan: false, patch: { pru: pru }, log: { tindakan: 'pru_gabungan', nama: guna ? 'Rundingan kerajaan gagal' : 'Memilih menjadi pembangkang', peringkat: 'ahli' } });
    return h.ok ? { ok: true, guna: guna, mesej: guna ? 'Rundingan tamat tanpa majoriti. Pihak lain membentuk kerajaan. Hubungan gabungan ' + CONFIG.GAGAL_HUBUNGAN + '.' : 'Anda memilih menjadi pembangkang.' } : { ok: false, ralat: h.ralat };
  }
  /** Tamat tugasan wakil: tambah kerusi rakan yang bersetuju pada keputusan nasional. */
  function tamatWakil() {
    var p = S().loadPlayer(), w = wakil(p); if (!w || w.status !== 'runding') { return { ok: false, ralat: 'Tiada tugasan wakil runding.' }; }
    var m = w.meja, st = status(m), ya = setuju(m), kn = salin(p.kerusiNasional), pru = salin(PR().getPRU(p)), hg = st.harga, W = CONFIG.WAKIL, baharu = false, kes = {};
    var guna = ya.length && (w.kerajaan || st.cukup) ? (w.kerajaan ? ya : ya.concat(w.presiden)) : [];
    if (guna.length) {
      kn.ubah = Object.assign({ PH: 0, PN: 0 }, kn.ubah || {});
      guna.forEach(function (x) { kn.rakan += x.n; if (x.slot === 'BEBAS') { kn.bebas = Math.max(0, (kn.bebas || 0) - x.n); } else { kn.ubah[x.slot] = (kn.ubah[x.slot] || 0) - x.n; } });
      kn.pembangkang = 222 - kn.parti - kn.rakan - (kn.bebas || 0); kn.gabungan = (kn.gabungan || []).concat(guna.map(function (x) { return x.kod; })); kn.npcGabungan = true; kn.pecahTetap = false; baharu = !kn.kerajaan; kn.kerajaan = true;
      if (hg.perwakilan) { kes.kesetiaan = { perwakilan: hg.perwakilan }; } if (hg.akarUmbi) { kes.kesetiaan = Object.assign(kes.kesetiaan || {}, { akarUmbi: hg.akarUmbi }); }
      kes.ip = W.ip; if (baharu) { kes.reputasi = 2; }
    }
    pru.wakil = { kunci: w.kunci, status: 'selesai', jaya: guna.length > 0, lobi: guna.length > 0 };
    var patch = { pru: pru, kerusiNasional: kn }; if (guna.length && hg.janji.length) { patch.janjiGabungan = hg.janji.map(function (k) { return { kod: k, tahun: p.tahun, bulan: p.bulan, mula: idx(p), tamat: idx(p) + CONFIG.TAWARAN.janji.bulan, maju: 0 }; }); }
    var h = S().applyEffects(kes, { kiraTindakan: false, patch: patch, log: { tindakan: 'pru_wakil', nama: guna.length ? 'Wakil runding berjaya: ' + ya.map(function (x) { return x.kod; }).join(' + ') : 'Wakil runding: tiada persetujuan', peringkat: 'ahli' } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var buka = baharu && PR().baikiStatusKerajaan ? PR().baikiStatusKerajaan() : false;
    return { ok: true, jaya: guna.length > 0, baharu: baharu, buka: buka, setuju: ya.map(function (x) { return x.kod; }), jumlah: guna.length ? st.jumlah : null,
      mesej: guna.length ? (baharu ? 'Berkat rundingan anda, gabungan anda membentuk kerajaan dengan ' + st.jumlah + ' kerusi.' : 'Majoriti kerajaan bertambah kepada ' + st.jumlah + ' kerusi.') + ' IP +' + W.ip + (baharu ? ', Reputasi +2' : '') + '. Peluang lobi jawatan Kabinet +' + Math.round(W.lobi * 100) + '%.' : ya.length ? 'Rakan anda bersetuju, tetapi jumlah kerusi masih belum cukup.' : 'Tiada rakan yang bersetuju. Presiden meneruskan dengan sokongan sedia ada.' };
  }
  /** Bonus lobi portfolio (js/kabinet.js): wakil runding yang berjaya, penggal itu sahaja. */
  function bonusLobi(p, def) { var w = p && p.pru && p.pru.wakil, kn = p && p.kerusiNasional; return w && w.lobi && kn && w.kunci === kn.tahun + '-' + kn.bulan && def && !/^EXCO/.test(def.tahap || '') ? CONFIG.WAKIL.lobi : 0; }

  /* ---------- Kerajaan negeri (v16.28) ---------- */
  function ketuaNegeri(p) { var N = modul('MyPolitikNegeri', 'negeri.js'); try { if (N && N.serantau && N.serantau(p)) { return false; } return !!(N && N.status && N.status(p).sayaPengerusi); } catch (e) { return false; } }
  function kunciDun(p) { var kn = p && p.kerusiNasional; return kn && kn.dun ? kn.tahun + '-' + kn.bulan : ''; }
  function rekodNegeri(p) { var x = p && p.pru && p.pru.mejaNegeri; return x && x.kunci === kunciDun(p) && x.negeri === p.kerusiNasional.dun.negeri ? x : null; }
  /** v16.83 (baris 318): rakan DUN boleh dirunding pada pertengahan penggal, berasingan daripada gabungan di Parlimen. '' jika boleh. */
  function sebabTengah(p) {
    var P = PR(), kn = p && p.kerusiNasional, d = kn && kn.dun, x = rekodNegeri(p), pru = P.getPRU(p); if (!d || d.lab) { return 'Dibuka selepas pilihan raya akan datang.'; }
    if (!P.adalahPresiden(p) && !ketuaNegeri(p)) { return 'Perlu jawatan Presiden atau Pengerusi Negeri.'; } if (pru.aktif || (P.nasionalTertunggak && P.nasionalTertunggak(p))) { return 'Tunggu pilihan raya selesai dahulu.'; }
    if (pru.tahunPRU * 12 + pru.bulanPRU - idx(p) < 12) { return 'Ditutup 12 bulan sebelum PRU.'; } return x && x.selesai && !x.jaya && x.i && idx(p) - x.i < 12 ? 'Boleh dicuba semula dalam ' + (12 - idx(p) + x.i) + ' bulan.' : '';
  }
  function tengah(p) { return kunciDun(p) !== p.tahun + '-' + p.bulan && !sebabTengah(p); }
  /** Keadaan kad Rakan di DUN atau null: { negeri, sendiri, jumlah, maj, rakan:[{kod,n}], boleh, sebab, bolehTamat }. */
  function kadDun(p) {
    var kn = p && p.kerusiNasional, d = kn && kn.dun, R = RG(); if (!d || !R || !R.gabPemain(p) || /sabah|sarawak|wilayah|kuala lumpur|putrajaya|labuan/i.test(String(d.negeri || ''))) { return null; } var x = perjanjianNegeri(p), maj = Math.floor(d.jumlah / 2) + 1, e = sebabTengah(p), c = calonNegeri(p);
    return { negeri: d.negeri, kerusi: d.kerajaan, jumlah: d.jumlah, maj: maj, rakan: x ? (x.bil || x.rakan.map(function (k) { return { kod: k, n: 0 }; })) : [], boleh: c.length > 0, sebab: c.length ? '' : d.kerajaan >= maj ? '' : e || 'Tiada rakan yang boleh dirunding.', bolehTamat: !!(x && x.bil && !e) };
  }
  function tamatNegeri() {
    var p = S().loadPlayer(), k = kadDun(p), x = perjanjianNegeri(p); if (!k || !k.bolehTamat) { return { ok: false, ralat: 'Tiada kerjasama untuk ditamatkan.' }; } var A = modul('NusaPaparan', 'paparan.js'), v = A.kerusiGabungan(p).dun, kn = salin(p.kerusiNasional), d = kn.dun, pc = { PH: v.PH, PN: v.PN }, pru = salin(PR().getPRU(p)), maj = k.maj;
    x.bil.forEach(function (z) { var n = Math.min(z.n, d.kerajaan); d.kerajaan -= n; if (z.slot === 'BEBAS') { d.bebas += n; } else { pc[z.slot] += n; } }); d.pecah = pc; d.ubah = { PH: 0, PN: 0 }; d.pembangkang = d.jumlah - d.kerajaan - d.bebas; delete pru.mejaNegeri;
    if (d.kerajaan < maj) { [pru.status, pru.statusKedua].forEach(function (s) { if (s && s.jenis === 'ADUN' && !s.bebas && !(s.lain && !s.negeriSama)) { s.kerajaan = false; } }); }
    var h = S().applyEffects({ reputasi: -3 }, { kiraTindakan: true, patch: { pru: pru, kerusiNasional: kn, janjiGabungan: (Array.isArray(p.janjiGabungan) ? p.janjiGabungan : []).filter(function (z) { return !z.negeri; }) }, log: { tindakan: 'pru_negeri', nama: 'Kerjasama kerajaan negeri ' + d.negeri + ' ditamatkan', peringkat: 'ahli' } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var K = modul('MyPolitikKabinet', 'kabinet.js'); if (d.kerajaan < maj && K && /^(MENTERI_BESAR|EXCO_NEGERI)$/.test(K.getKabinet(S().loadPlayer()).roleLevel || '')) { K.lucutJawatan('Kerjasama kerajaan negeri ditamatkan.'); } return { ok: true, mesej: 'Kerjasama di DUN ' + d.negeri + ' ditamatkan. Reputasi −3.' };
  }
  /** Calon rakan di DUN: [{ kod, slot, nama, n, kesediaan, akarUmbi }] apabila DUN tergantung, bulan pilihan raya itu sahaja; [] jika tiada. */
  function calonNegeri(p) {
    var P = PR(), R = RG(), A = modul('NusaPaparan', 'paparan.js'), pru = P && P.getPRU ? P.getPRU(p) : null, kn = p && p.kerusiNasional, d = kn && kn.dun, g = R && R.gabPemain ? R.gabPemain(p) : null, x = rekodNegeri(p);
    if (!p || p.tamat || !pru || pru.aktif || !d || !g || !A || (kunciDun(p) !== p.tahun + '-' + p.bulan && !tengah(p)) || (P.nasionalTertunggak && P.nasionalTertunggak(p)) || (x && x.selesai && !(tengah(p) && !x.jaya)) || d.lab || /sabah|sarawak|wilayah|kuala lumpur|putrajaya|labuan/i.test(String(d.negeri || '')) || String(d.negeri || '').toLowerCase() !== String(p.negeri || '').toLowerCase()) { return []; }
    var maj = Math.floor(d.jumlah / 2) + 1, v = A.kerusiGabungan(p).dun; if (!v || d.kerajaan < 1 || d.kerajaan >= maj || v.PH >= maj || v.PN >= maj || !(ketuaNegeri(p) || (PR().adalahPresiden(p) && tengah(p)))) { return []; }
    var KS = R.CONFIG.KESEDIAAN[g], TR = R.CONFIG.TRADISI[g] || {}, kod = g === 'PH' ? { PH: 'BN', PN: 'PN' } : { PH: 'PH', PN: g === 'PN' ? 'BN' : 'PN' }, adj = ((Number(pru.hubunganGabungan) || 50) - 50) * R.CONFIG.ADJ.hubungan + ((Number(p.reputasi) || 50) - 50) * R.CONFIG.ADJ.reputasi;
    var PS = g === 'PN' ? modul('MyPolitikPAS', 'pas.js') : null, restu = PS && PS.restu ? PS.restu(p) : null, had = R.CONFIG.PAS;
    return [{ kod: kod.PH, slot: 'PH', n: v.PH }, { kod: kod.PN, slot: 'PN', n: v.PN }, { kod: 'BEBAS', slot: 'BEBAS', n: v.LAIN }].filter(function (z) { return z.n > 0; }).map(function (z) {
      var k = clamp(Math.round(KS[z.kod] + adj), 5, 95), sebab = '', perlu = z.kod === 'PH' ? had.restuPH : had.restu; if (restu !== null && restu < perlu) { k = 0; sebab = 'Perlu Restu Majlis Syura sekurang-kurangnya ' + perlu + '.'; }
      return { kod: z.kod, slot: z.slot, nama: R.CONFIG.NAMA[z.kod], n: z.n, kesediaan: k, akarUmbi: TR[z.kod] || 0, sebab: sebab };
    });
  }
  function adaNegeri(p) { var x = rekodNegeri(p); return !!(x && !x.selesai && x.meja && !(PR().nasionalTertunggak && PR().nasionalTertunggak(p))) || calonNegeri(p).length > 0; }
  function mejaNegeri(p) { var x = rekodNegeri(p); return x && !x.selesai ? x.meja || null : null; }
  function mulaNegeri() {
    var p = S().loadPlayer(), m = mejaNegeri(p); if (m) { return { ok: true, meja: m }; } var c = calonNegeri(p), d = p && p.kerusiNasional && p.kerusiNasional.dun; if (!c.length) { return { ok: false, ralat: 'Tiada rundingan kerajaan negeri.' }; }
    var pru = salin(PR().getPRU(p)); pru.mejaNegeri = { kunci: kunciDun(p), negeri: d.negeri, meja: bina(c, d.kerajaan, CONFIG.NEGERI.hari, { maj: Math.floor(d.jumlah / 2) + 1, jum: d.jumlah, negeri: d.negeri }) };
    var h = S().applyEffects({}, { kiraTindakan: false, patch: { pru: pru } }); return h.ok ? { ok: true, meja: pru.mejaNegeri.meja } : { ok: false, ralat: h.ralat };
  }
  function sahkanNegeri() {
    var p = S().loadPlayer(), m = mejaNegeri(p); if (!m) { return { ok: false, ralat: 'Tiada rundingan kerajaan negeri.' }; } var st = status(m), ya = setuju(m), hg = st.harga, N = CONFIG.NEGERI;
    if (!st.cukup) { return { ok: false, ralat: 'Jumlah kerusi ' + st.jumlah + ' belum mencapai ' + m.maj + '.' }; }
    var v = modul('NusaPaparan', 'paparan.js').kerusiGabungan(p).dun, kn = salin(p.kerusiNasional), d = kn.dun, pc = { PH: v.PH, PN: v.PN }, pru = salin(PR().getPRU(p)), besar = ya.filter(function (x) { return x.besar; }).sort(function (a, b) { return b.n - a.n; })[0], kes = { ip: N.ip, reputasi: N.reputasi };
    ya.forEach(function (x) { d.kerajaan += x.n; if (x.slot === 'BEBAS') { d.bebas = Math.max(0, d.bebas - x.n); } else { pc[x.slot] = Math.max(0, pc[x.slot] - x.n); } });
    d.pecah = pc; d.ubah = { PH: 0, PN: 0 }; d.pembangkang = d.jumlah - d.kerajaan - d.bebas;
    pru.mejaNegeri = { kunci: kunciDun(p), negeri: d.negeri, selesai: true, jaya: true, mbRakan: besar ? besar.kod : null, asal: m.sendiri, rakan: ya.map(function (x) { return x.kod; }), exco: hg.menteri, janji: hg.janji, i: idx(p), bil: ya.map(function (x) { return { kod: x.kod, slot: x.slot, n: x.n }; }) }; var adun = false;
    [pru.status, pru.statusKedua].forEach(function (x) { if (x && x.jenis === 'ADUN' && !x.bebas && !(x.lain && !x.negeriSama)) { x.kerajaan = true; adun = true; } });
    if (hg.perwakilan) { kes.kesetiaan = { perwakilan: hg.perwakilan }; } if (hg.akarUmbi) { kes.kesetiaan = Object.assign(kes.kesetiaan || {}, { akarUmbi: hg.akarUmbi }); }
    var patch = { pru: pru, kerusiNasional: kn }; if (hg.janji.length) { patch.janjiGabungan = (Array.isArray(p.janjiGabungan) ? p.janjiGabungan : []).filter(function (x) { return !x.negeri; }).concat(hg.janji.map(function (k) { return { kod: k, negeri: d.negeri, tahun: kn.tahun, bulan: kn.bulan, mula: idx(p), tamat: idx(p) + CONFIG.TAWARAN.janji.bulan, maju: 0 }; })); }
    var h = S().applyEffects(kes, { kiraTindakan: false, patch: patch, log: { tindakan: 'pru_negeri', nama: 'Kerajaan negeri ' + d.negeri + ': bersama ' + pru.mejaNegeri.rakan.join(' + '), peringkat: 'ahli' } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var K = modul('MyPolitikKabinet', 'kabinet.js'), kb = K ? K.getKabinet(S().loadPlayer()) : null, buka = false; if (adun && kb && !kb.hasGovernmentRole) { buka = !!kb.lobi || !!(K.bukaLobi('DUN') || {}).ok; }
    var lb = K && K.labelKetua ? K.labelKetua(p) : 'Menteri Besar', ay = ['Gabungan anda membentuk kerajaan negeri ' + d.negeri + ' dengan ' + st.jumlah + ' kerusi.', 'Rakan baharu: ' + pru.mejaNegeri.rakan.map(function (k) { return k === 'BEBAS' ? 'Bebas' : k; }).join(', ') + '.']; if (besar) { ay.push('Rakan lebih besar memegang jawatan ' + lb + '.'); }
    return { ok: true, berjaya: true, buka: buka, jumlah: st.jumlah, mbRakan: !!besar, ayat: ay, mesej: ay.join(' ') };
  }
  function gagalNegeri() {
    var p = S().loadPlayer(), m = mejaNegeri(p); if (!m) { return { ok: false, ralat: 'Tiada rundingan kerajaan negeri.' }; } var pru = salin(PR().getPRU(p)), guna = m.guna > 0; pru.mejaNegeri = { kunci: kunciDun(p), negeri: m.negeri, selesai: true, jaya: false, i: idx(p) }; if (guna) { pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) + CONFIG.GAGAL_HUBUNGAN, 0, 100); }
    var h = S().applyEffects({}, { kiraTindakan: false, patch: { pru: pru }, log: { tindakan: 'pru_negeri', nama: guna ? 'Rundingan kerajaan negeri gagal' : 'Memilih menjadi pembangkang negeri', peringkat: 'ahli' } });
    return h.ok ? { ok: true, guna: guna, mesej: guna ? 'Rundingan tamat tanpa majoriti. Pihak lain membentuk kerajaan negeri. Hubungan gabungan ' + CONFIG.GAGAL_HUBUNGAN + '.' : 'Anda memilih menjadi pembangkang di DUN.' } : { ok: false, ralat: h.ralat };
  }
  /** Perjanjian kerajaan negeri yang berkuat kuasa: { mbRakan, asal, rakan, exco, janji } atau null (js/kabinet.js, js/pemerintah.js, js/exco.js). */
  function perjanjianNegeri(p) { var x = rekodNegeri(p); return x && x.selesai && x.jaya ? x : null; }
  function namaJanji(x) { return (x.negeri ? CONFIG.DASAR_NEGERI : CONFIG.DASAR)[x.kod] || x.kod; }

  /* ---------- Janji gabungan ---------- */
  function janji(p) {
    var l = p && Array.isArray(p.janjiGabungan) ? p.janjiGabungan : [], kos = p && S().kosSebenar ? S().kosSebenar(p, CONFIG.JANJI.myr) : CONFIG.JANJI.myr;
    return l.map(function (x, i) { return { i: i, kod: x.kod, negeri: x.negeri || '', nama: namaJanji(x), maju: x.maju, langkah: CONFIG.JANJI.langkah, baki: x.tamat - idx(p), kos: kos, sebab: (Number(p.ap) || 0) < CONFIG.JANJI.ap ? 'AP tidak mencukupi.' : (Number(p.myr) || 0) < kos ? 'Dana tidak mencukupi.' : '' }; });
  }
  function majuJanji(i) {
    var p = S().loadPlayer(), x = janji(p)[i], J = CONFIG.JANJI; if (!x) { return { ok: false, ralat: 'Janji tidak dijumpai.' }; } if (x.sebab) { return { ok: false, ralat: x.sebab }; }
    var l = salin(p.janjiGabungan), kes = { ap: -J.ap, myr: -x.kos }, patch = {}; l[i].maju++; var siap = l[i].maju >= J.langkah;
    if (siap) { l.splice(i, 1); kes.reputasi = J.siap.reputasi; var pru = salin(PR().getPRU(p)); pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) + J.siap.hubungan, 0, 100); patch.pru = pru; }
    patch.janjiGabungan = l;
    var h = S().applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'janji_gabungan', nama: 'Janji gabungan: ' + x.nama, peringkat: 'ahli' } });
    return h.ok ? { ok: true, siap: siap, mesej: siap ? 'Janji ditunaikan: ' + x.nama + '. Hubungan gabungan +' + J.siap.hubungan + ', Reputasi +' + J.siap.reputasi + '.' : x.nama + ': langkah ' + (x.maju + 1) + ' daripada ' + J.langkah + ' selesai.' } : { ok: false, ralat: h.ralat };
  }
  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !Array.isArray(p.janjiGabungan) || !p.janjiGabungan.length) { return { peristiwa: ev }; }
    var P = PR(), pru = P.getPRU(p), kn = p.kerusiNasional || {}, J = CONFIG.JANJI, kini = idx(p); if (P.nasionalTertunggak(p)) { return { peristiwa: ev }; }
    var sah = kn.kerajaan && !(pru.nasional && pru.nasional.hasil === 'PEMBANGKANG' && pru.nasional.tahun === kn.tahun), dn = kn.dun, sahN = !!(dn && dn.kerajaan >= Math.floor(dn.jumlah / 2) + 1), l = p.janjiGabungan.filter(function (x) { return (x.negeri ? sahN && dn.negeri === x.negeri : sah) && x.tahun === kn.tahun && x.bulan === kn.bulan; });
    var luput = l.filter(function (x) { return x.tamat <= kini; }), baki = l.filter(function (x) { return x.tamat > kini; }), patch = { janjiGabungan: baki };
    if (luput.length) {
      var pusat = luput.filter(function (x) { return !x.negeri; }), nLuput = luput.length - pusat.length;
      var DW = modul('MyPolitikDewan', 'dewan.js'), d = DW && DW.getDewan ? salin(DW.getDewan(p)) : null; if (d && pusat.length) { d.laras = clamp((Number(d.laras) || 0) + J.kestabilan * pusat.length, -60, 60); patch.dewan = d; }
      var pr = salin(pru); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + J.hubungan * luput.length, 0, 100); patch.pru = pr;
      luput.forEach(function (x) { ev.push({ jenis: 'janji_gabungan', mesej: '💔 Janji kepada ' + (x.kod === 'BEBAS' ? (x.negeri ? 'ADUN Bebas' : 'Ahli Parlimen Bebas') : x.kod) + ' tidak ditunaikan: ' + namaJanji(x) + '. ' + (x.negeri ? 'Reputasi ' + CONFIG.NEGERI.janjiReputasi : 'Kestabilan gabungan ' + J.kestabilan) + ', hubungan gabungan ' + J.hubungan + '.' }); });
    }
    if (luput.length || baki.length !== p.janjiGabungan.length) { Sv.applyEffects(nLuput ? { reputasi: CONFIG.NEGERI.janjiReputasi * nLuput } : {}, { kiraTindakan: false, patch: patch }); }
    return { peristiwa: ev };
  }
  /** Perjanjian gabungan yang berkuat kuasa (js/jemaah.js): { tpm, menteri } atau null. */
  function perjanjian(p) { var n = p && p.pru && p.pru.nasional, kn = p && p.kerusiNasional; return n && n.perjanjian && n.selesai && n.hasil !== 'PEMBANGKANG' && kn && kn.tahun === n.tahun && kn.bulan === n.bulan ? n.perjanjian : null; }

  return { tengah: tengah, kadDun: kadDun, tamatNegeri: tamatNegeri, CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, bina: bina, jumlah: jumlah, harga: harga, status: status, semak: semak, nilaiTawaran: nilaiTawaran, peluangDesak: peluangDesak, mejaPresiden: mejaPresiden, mulaPresiden: mulaPresiden, tawar: tawar, sahkanPresiden: sahkanPresiden, gagalPresiden: gagalPresiden,
    wakil: wakil, mulaWakil: mulaWakil, tamatWakil: tamatWakil, bonusLobi: bonusLobi, janji: janji, majuJanji: majuJanji, prosesBulan: prosesBulan, perjanjian: perjanjian,
    calonNegeri: calonNegeri, adaNegeri: adaNegeri, mejaNegeri: mejaNegeri, mulaNegeri: mulaNegeri, sahkanNegeri: sahkanNegeri, gagalNegeri: gagalNegeri, perjanjianNegeri: perjanjianNegeri };
});
/* js/rundingan-parti-ui.js */
;/* ==========================================================================
   Nusa Politik — js/rundingan-parti-ui.js   (v17.44)
   Paparan kerusi setiap parti (js/rundingan-parti.js) dalam Keputusan Nasional dan kad Kerusi Parlimen.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikRundinganParti; if (!M) { return; }
  var WARNA = { BN: '#1F3C8F', PH: '#C41230', PN: '#0B6A4F', GPS: '#8A5A00', GRS: '#0B6673', GS: '#5B2A86' };
  var esc = W.NusaAsas.esc;
  function baris(z) { var kod = /^[A-Z]+$/.test(z.kod); return '<div class="rpt-b' + (z.anda ? ' is-anda' : '') + '"><i style="background:' + (WARNA[z.gab] || '#555B66') + '"></i><span' + (kod || z.anda ? ' data-i18n-skip data-jenama-skip' : '') + '>' + esc(z.kod) + '</span>' + (z.anda ? '<small>anda</small>' : WARNA[z.gab] && z.gab !== z.kod && z.gab !== 'GS' ? '<small data-i18n-skip data-jenama-skip>' + esc(z.gab) + '</small>' : '') + '<b>' + z.n + '</b></div>'; }
  function isi(p, k) {
    var r = M.ringkas(p, k), a = r.l.filter(function (z) { return z.dalam; }), b = r.l.filter(function (z) { return !z.dalam; }), jb = r.jumlah - r.kami; if (!r.l.length || r.jumlah !== 222) { return ''; }
    return '<div class="rpt-k"><h4><span>Gabungan anda</span><b>' + r.kami + '</b></h4>' + a.map(baris).join('') + '</div><div class="rpt-k"><h4><span>Parti lain</span><b>' + jb + '</b></h4>' + b.map(baris).join('') + '</div>';
  }
  function butiran(p, k, buka) { var h = ''; try { h = isi(p, k); } catch (e) { h = ''; } return h ? '<details class="rpt"' + (buka ? ' open' : '') + '><summary>🏛️ <span>Kerusi setiap parti</span></summary>' + h + '<p class="pp-nota">Anggaran permainan.</p></details>' : ''; }
  W.NusaRundinganPartiUI = { butiran: butiran };
})(window);
/* js/saranan.js */
;/* ==========================================================================
   Nusa Politik — js/saranan.js   (v17.57)
   Baris 474 (mockup v18-saranan-glc dipersetujui).
     A. Saranan Presiden: dalam tahun pemilihan, sebelum pengundian Pusat, Presiden menyokong paling banyak tiga nama (anak atau orang kepercayaan, js/calon-pilihan.js) untuk jawatan Pusat.
        Undi calon +6%. Orang kepercayaan: Perwakilan −1; ahli keluarga: −4. Keputusan sebulan selepas pengundian. Menang: nama masuk Struktur (p.npc.nama), Sokongan AJK +3. Kalah: Perwakilan −3.
     B. Lantikan GLC: Menteri melantik ahli lembaga tiga syarikat rekaan di bawah kementeriannya. Laporan setiap 6 bulan.
   State p.srn = { kunci, buka, l:[{ nama, j, anak, cekap, kod, jaw }], lapor:[{ nama, jaw, ok, n }] }, p.lgl = { port, s:{ id:{ n:[kat|null x3], pres } }, mula, akhir, sprm }.
   ANDAIAN: semua nama syarikat, undi dan kesan ialah rekaan permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSaranan = api;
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
  function E() { return modul('MyPolitikElection', 'election.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function CP() { return modul('MyPolitikCalonPilihan', 'calon-pilihan.js'); }
  function KG() { return modul('MyPolitikKeluarga', 'keluarga.js'); }
  var CONFIG = { MAKS: 3, UNDI: 6, AP: 1, PW: { orang: -1, anak: -4 }, MENANG: 3, KALAH: -3, RAWAK: 14, TANPA: /^(BERSAMA|PSENDIRI|DAP|AMANAH|MUDA|PBB)$/, KOD: { naib_presiden: { asas: 40 }, ahli_mkt: { asas: 52 }, sayap_pusat_pemuda: { asas: 42, j: 'L', umur: 40 }, sayap_pusat_puteri: { asas: 44, j: 'P', umur: 35 }, sayap_pusat_wanita: { asas: 42, j: 'P' } },
    KAT: { pro: { ikon: '🎓', nama: 'Profesional', pres: 6 }, parti: { ikon: '🟢', nama: 'Ahli parti', pres: 0, akar: 3, sprm: 3 }, rakan: { ikon: '🤝', nama: 'Ahli parti rakan', pres: 1, hub: 4, sprm: 2 }, keluarga: { ikon: '👪', nama: 'Ahli keluarga', pres: -6, harmoni: 5, sprm: 12 } }, LAPOR: 6, BAIK: 60, LEMAH: 45, GANTI: 1 };
  var SYARIKAT = [[/pengangkutan/i, ['✈️', 'Penerbangan Nusa'], ['🚆', 'Rel Nusa'], ['⚓', 'Pelabuhan Nusa']], [/kewangan|ekonomi/i, ['🏦', 'Bank Nusa Raya'], ['💹', 'Dana Simpanan Nusa'], ['🏢', 'Hartanah Nusa']], [/kerja raya|infrastruktur/i, ['🛣️', 'Lebuhraya Nusa'], ['🏗️', 'Binaan Nusa'], ['🌉', 'Jambatan Nusa']], [/kesihatan/i, ['🏥', 'Hospital Nusa'], ['💊', 'Farmasi Nusa'], ['❤️', 'Pusat Jantung Nusa']], [/digital|komunikasi/i, ['📡', 'Telekom Nusa'], ['📮', 'Pos Nusa'], ['💾', 'Rangkaian Nusa']], [/pertahanan/i, ['🚢', 'Limbungan Nusa'], ['🛩️', 'Aero Nusa'], ['📦', 'Logistik Nusa']], [/pertanian|makanan|komoditi|luar bandar/i, ['🍚', 'Beras Nusa'], ['🌾', 'Bank Tani Nusa'], ['🌴', 'Ladang Nusa']], [/tenaga|air|sumber/i, ['⚡', 'Elektrik Nusa'], ['💧', 'Air Nusa'], ['🔥', 'Gas Nusa']], [/./, ['🏢', 'Perbadanan Nusa'], ['🏨', 'Hotel Nusa'], ['🛒', 'Niaga Nusa']]];
  function simpan(patch, kes, log) { return S().applyEffects(kes || {}, { kiraTindakan: !!(kes && kes.ap), patch: patch, log: log ? { tindakan: 'saranan', nama: log, peringkat: 'pusat' } : undefined }); }
  /* ---------- A. Saranan Presiden ---------- */
  function X(p) { var x = p && p.srn && typeof p.srn === 'object' ? salin(p.srn) : {}; x.l = x.l || []; return x; }
  function presiden(p) { return !!(p && !p.tamat && !p.mulaBebas && !CONFIG.TANPA.test(p.parti) && J().pegang(p, 'presiden')); }
  function kunci(p) { return p.parti + '-' + p.tahun; }
  /** Jawatan Pusat yang boleh disaran tahun ini: [{ kod, jawatan, mula }]. */
  function jawatan(p) { if (!E().adalahTahunPemilihan(p.tahun)) { return []; } return E().senaraiPertandingan(p).filter(function (e) { return CONFIG.KOD[e.kod] && e.tetingkap && e.tetingkap.mula > 1; }).map(function (e) { return { kod: e.kod, jawatan: e.jawatan, mula: e.tetingkap.mula }; }); }
  function buka(p) { if (!presiden(p)) { return null; } var l = jawatan(p).filter(function (z) { return parseInt(p.bulan, 10) < z.mula; }); return l.length ? l : null; }
  function calon(p) { var x = X(p), g = x.kunci === kunci(p) ? x.l : []; return CP().calon(p).filter(function (c) { return !g.some(function (y) { return y.nama === c.nama; }); }); }
  function padan(c, kod) { var K = CONFIG.KOD[kod]; return !!K && (!K.j || K.j === c.j) && (!K.umur || !c.umur || c.umur <= K.umur); }
  function undi(c, kod) { return Math.round(clamp(CONFIG.KOD[kod].asas + (c.cekap - 65) * 0.35 + CONFIG.UNDI, 10, 80)); }
  function semak(p, id, kod) { var b = buka(p), x = X(p), g = x.kunci === kunci(p) ? x.l : [], c; if (!b) { return 'Dibuka sebelum pengundian Pusat dalam tahun pemilihan.'; } if (g.length >= CONFIG.MAKS) { return 'Paling banyak tiga nama.'; } c = calon(p).filter(function (z) { return z.id === id; })[0]; if (!c || !b.some(function (z) { return z.kod === kod; }) || !padan(c, kod)) { return 'Pilihan tidak sah.'; } return g.some(function (y) { return y.kod === kod; }) ? 'Satu nama bagi setiap jawatan.' : apKurang(p, CONFIG.AP); }
  function saran(id, kod) {
    var p = S().loadPlayer(), e = semak(p, id, kod), x, c, z, pw, r; if (e) { return gagal(e); } c = calon(p).filter(function (y) { return y.id === id; })[0]; z = jawatan(p).filter(function (y) { return y.kod === kod; })[0]; x = X(p); if (x.kunci !== kunci(p)) { x = { kunci: kunci(p), l: [] }; }
    x.buka = z.mula; x.l.push({ nama: c.nama, j: c.j, anak: c.anak || null, cekap: c.cekap, kod: kod, jaw: z.jawatan }); pw = c.anak ? CONFIG.PW.anak : CONFIG.PW.orang; r = simpan({ srn: x }, { ap: -CONFIG.AP, kesetiaan: { perwakilan: pw } }, 'Presiden menyokong ' + c.nama); return r.ok ? { ok: true, mesej: 'Saranan diumumkan. Undi +' + CONFIG.UNDI + '%, Perwakilan −' + Math.abs(pw) + '.' } : gagal(r);
  }
  function masukStruktur(p, npc, y) { var O = modul('MyPolitikOrganisasi', 'organisasi.js'), s = O.slotDariKod(y.kod), b, k = ''; if (!s) { return; } b = O.blok(Object.assign({}, p, { npc: npc }), s.peringkat, s.sayap); if (s.slot === 'naibpresiden') { var l = b.tambahan.filter(function (z) { return /naibpresiden/.test(z.kunci || '') && !z.pemain; }); k = l.length ? l[l.length - 1].kunci : ''; } else if (s.slot === 'ajk') { var a = b.ajk.filter(function (z) { return !z.pemain && !z.hub; }); k = a.length ? a[a.length - 1].kunci : ''; } else if (b[s.slot] && !b[s.slot].pemain) { k = b[s.slot].kunci; } if (k) { npc.nama[k] = y.nama; } }
  /* ---------- B. Lantikan GLC ---------- */
  function menteri(p) { return !!p && !p.tamat && aras(p) === 'MENTERI_PENUH'; }
  function port(p) { return String(KB().getKabinet(p).portfolioName || '-'); }
  function daftar(p) { var q = port(p), t = SYARIKAT.filter(function (z) { return z[0].test(q); })[0]; return t.slice(1).map(function (z, i) { return { id: 's' + i, ikon: z[0], nama: z[1] }; }); }
  function G(p) { var x = p && p.lgl && typeof p.lgl === 'object' ? salin(p.lgl) : null, r; if (x && x.port === port(p)) { return x; } r = S().rngBerbenih([p.id, 'lgl', port(p), p.tahun].join('|')); x = { port: port(p), s: {}, mula: idx(p), akhir: idx(p) }; daftar(p).forEach(function (z) { x.s[z.id] = { pres: Math.round(48 + r() * 14), n: [0, 1, 2].map(function () { return r() < 0.5 ? null : r() < 0.5 ? 'pro' : 'parti'; }) }; }); return x; }
  function adaKeluarga(p) { return ((p.keluarga && KG().getK(p).anak) || []).some(function (a) { return !a.meninggal && parseInt(p.tahun, 10) - a.lahir >= 21; }); }
  function semakLantik(p, id, kat) { if (!menteri(p)) { return 'Hanya Menteri.'; } var s = G(p).s[id]; if (!s || !CONFIG.KAT[kat]) { return 'Pilihan tidak sah.'; } if (kat === 'keluarga' && !adaKeluarga(p)) { return 'Perlu anak berumur 21 tahun ke atas.'; } return s.n.indexOf(null) < 0 ? 'Tiada kerusi kosong.' : apKurang(p, CONFIG.AP); }
  function lantik(id, kat) {
    var p = S().loadPlayer(), e = semakLantik(p, id, kat), x, s, K = CONFIG.KAT[kat], kes = { ap: -CONFIG.AP }, patch = {}, r, pr, t = []; if (e) { return gagal(e); } x = G(p); s = x.s[id]; s.n[s.n.indexOf(null)] = kat; s.pres = clamp(s.pres + K.pres, 0, 100); patch.lgl = x;
    if (K.akar) { kes.kesetiaan = { akarUmbi: K.akar }; t.push('Akar Umbi +' + K.akar); } if (K.hub) { pr = salin(modul('MyPolitikPRU', 'pru.js').getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + K.hub, 0, 100); patch.pru = pr; t.push('Hubungan +' + K.hub); } if (kat === 'pro') { t.push('Prestasi +' + K.pres); } if (K.harmoni) { t.push('Keharmonian +' + K.harmoni); } if (K.sprm) { t.push('Risiko SPRM +' + K.sprm); }
    r = simpan(patch, kes, 'Melantik ahli lembaga: ' + daftar(p).filter(function (z) { return z.id === id; })[0].nama); if (!r.ok) { return gagal(r); } if (K.harmoni && KG().tambahHarmoni) { KG().tambahHarmoni(K.harmoni); } if (K.sprm) { modul('MyPolitikSPRM', 'sprm.js').tambah(K.sprm, 'konflik', 'Lantikan ahli lembaga GLC'); } return { ok: true, mesej: 'Ahli lembaga dilantik. ' + t.join(', ') + '.' };
  }
  function semakGanti(p, id) { if (!menteri(p)) { return 'Hanya Menteri.'; } var s = G(p).s[id]; return !s ? 'Pilihan tidak sah.' : s.pres >= CONFIG.LEMAH ? 'Prestasi masih baik.' : !s.n.some(function (k) { return k && k !== 'pro'; }) ? 'Tiada yang perlu diganti.' : apKurang(p, CONFIG.GANTI); }
  function ganti(id) { var p = S().loadPlayer(), e = semakGanti(p, id), x, s, i, r; if (e) { return gagal(e); } x = G(p); s = x.s[id]; i = s.n.map(function (k) { return !!k && k !== 'pro'; }).lastIndexOf(true); s.n[i] = null; s.pres = clamp(s.pres + 5, 0, 100); r = simpan({ lgl: x }, { ap: -CONFIG.GANTI }, 'Mengganti ahli lembaga GLC'); return r.ok ? { ok: true, mesej: 'Satu kerusi dikosongkan. Prestasi +5.' } : gagal(r); }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], x, r, kes = { kesetiaan: {} }, patch = {}, npc, g, pu; if (!p || p.tamat) { return { peristiwa: ev }; } r = (o && o.rng) || S().rngBerbenih([p.id, 'srn', idx(p)].join('|'));
    if (p.srn) { x = X(p); if (x.l.length && (parseInt(p.tahun, 10) > parseInt(String(x.kunci).split('-').pop(), 10) || parseInt(p.bulan, 10) > x.buka)) {
      npc = salin(p.npc || {}); npc.nama = npc.nama || {}; x.lapor = x.l.map(function (y) { var n = Math.round(clamp(undi(y, y.kod) + (r() * 2 - 1) * CONFIG.RAWAK, 3, 92)), ok = n > 50 && presiden(p) && x.kunci.split('-')[0] === p.parti; if (ok) { masukStruktur(p, npc, y); } kes.kesetiaan[ok ? 'ajk' : 'perwakilan'] = (kes.kesetiaan[ok ? 'ajk' : 'perwakilan'] || 0) + (ok ? CONFIG.MENANG : CONFIG.KALAH); ev.push({ jenis: 'parti', mesej: (ok ? '🎉 ' : '❌ ') + y.nama + (ok ? ' menang jawatan ' : ' kalah bagi jawatan ') + y.jaw + ' (' + n + '%). ' + (ok ? 'Sokongan AJK +3.' : 'Perwakilan −3.') }); return { nama: y.nama, jaw: y.jaw, ok: ok, n: n }; }); x.l = []; patch.srn = x; patch.npc = npc; } }
    if (p.lgl) { if (!menteri(p)) { patch.lgl = null; } else { g = G(p); if (g.akhir !== idx(p)) { g.akhir = idx(p); Object.keys(g.s).forEach(function (k) { var s = g.s[k], t = s.n.reduce(function (a, z) { return a + (z === 'pro' ? 2 : z === 'keluarga' ? -2 : z ? -0.3 : -0.5); }, 0) * 0.5; s.pres = Math.round(clamp(s.pres + t + (r() * 2 - 1) * 2, 5, 98)); });
      if (idx(p) - g.mula > 0 && (idx(p) - g.mula) % CONFIG.LAPOR === 0) { pu = Math.round(Object.keys(g.s).reduce(function (a, k) { return a + g.s[k].pres; }, 0) / 3); if (pu >= CONFIG.BAIK) { ev.push({ jenis: 'kabinet', mesej: '📊 Syarikat di bawah kementerian anda berprestasi baik (' + pu + '). KPI +2.' }); } else if (pu < CONFIG.LEMAH) { ev.push({ jenis: 'kabinet', mesej: '📊 Syarikat di bawah kementerian anda lemah (' + pu + '). KPI −2.' }); } else { pu = 0; } } patch.lgl = g; } } }
    if (Object.keys(patch).length) { simpan(patch, kes); } if (pu) { KB().laras({ rating: pu >= CONFIG.BAIK ? 2 : -2 }); } return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!p || p.tamat) { return null; } var x = X(p), b = buka(p), o = {}, g; if (presiden(p) && (b || x.l.length || x.lapor)) { o.saran = { buka: !!b, jawatan: b || [], l: x.l, lapor: x.lapor || [], calon: b && x.l.length < CONFIG.MAKS ? calon(p) : [] }; }
    if (menteri(p)) { g = G(p); o.glc = daftar(p).map(function (z) { return Object.assign(z, g.s[z.id], { kosong: g.s[z.id].n.filter(function (k) { return !k; }).length }); }); } return o.saran || o.glc ? o : null;
  }
  return { CONFIG: CONFIG, SYARIKAT: SYARIKAT, buka: buka, calon: calon, padan: padan, undi: undi, semak: semak, saran: saran, semakLantik: semakLantik, lantik: lantik, semakGanti: semakGanti, ganti: ganti, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/saranan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/saranan-ui.js   (v17.57)
   Kad "Saranan Presiden" (tab Pemilihan) dan "Lantikan GLC" (Tindakan › Kerajaan). Atribut: data-srn. Logik: js/saranan.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikSaranan; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-srn="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  var pilih = null, buka = null;
  function kadSaran(p) {
    try {
      var k = M.keadaan(p), s = k && k.saran, h; if (!s || (!s.buka && !s.l.length && !s.lapor.length)) { return ''; } h = '<section class="card" id="kad-saranan"><h2 class="card__title" style="margin:0 0 4px">👑 <span>Saranan Presiden</span></h2>';
      if (s.l.length) { h += s.l.map(function (y) { return kv((y.anak ? '👪 ' : '🤝 ') + no(y.nama), t(y.jaw)); }).join('') + '<p class="note">' + t('Keputusan sebulan selepas pengundian Pusat.') + '</p>'; }
      if (s.buka) {
        h += '<p class="note">' + t('Sokong paling banyak tiga nama. Undi calon +6%.') + '</p>'; var c = s.calon.filter(function (x) { return x.id === pilih; })[0];
        h += c ? '<div class="kjt-m"><b>' + no(c.nama) + '</b>' + s.jawatan.filter(function (z) { return M.padan(c, z.kod); }).map(function (z) { return op('saran:' + c.id + ':' + z.kod, '🗳️', t(z.jawatan), t('Jangkaan undi') + ' ' + no(M.undi(c, z.kod) + '%'), no(M.CONFIG.AP + ' AP'), M.semak(p, c.id, z.kod)); }).join('') + '<button type="button" class="btn btn--sm btn--ghost" data-srn="pilih:">' + t('Kembali') + '</button></div>'
          : s.calon.map(function (x) { return op('pilih:' + x.id, x.anak ? '👪' : '🤝', no(x.nama), t(x.anak ? 'Ahli keluarga: Perwakilan −4' : 'Orang kepercayaan: Perwakilan −1') + ' · ' + t('Cekap') + ' ' + no(x.cekap), ''); }).join('');
      }
      if (!s.l.length && s.lapor.length) { h += '<h3 style="margin:10px 0 4px">' + t('Keputusan terakhir') + '</h3>' + s.lapor.map(function (y) { return kv((y.ok ? '🎉 ' : '❌ ') + no(y.nama), no(y.n + '%')); }).join(''); } return h + '</section>';
    } catch (e) { return ''; }
  }
  function kadGLC(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG; if (!k || !k.glc) { return ''; }
      return '<section class="card" id="kad-lembaga-glc"><h2 class="card__title" style="margin:0 0 4px">🏢 <span>Syarikat kementerian</span></h2><p class="note">' + t('Lantik ahli lembaga. Semua syarikat ialah rekaan.') + '</p>' + k.glc.map(function (z) {
        var h = op('buka:' + z.id, z.ikon, no(z.nama), t(z.kosong ? z.kosong + ' kerusi kosong' : 'Penuh') + ' · ' + t('Prestasi') + ' ' + no(z.pres), z.n.map(function (q) { return q ? C.KAT[q].ikon : '⚪'; }).join('')); if (buka !== z.id) { return h; }
        return h + '<div class="kjt-m">' + (z.kosong ? Object.keys(C.KAT).map(function (q) { var K = C.KAT[q]; return op('lantik:' + z.id + ':' + q, K.ikon, t(K.nama), t({ pro: 'Prestasi +6', parti: 'Akar Umbi +3, Risiko SPRM +3', rakan: 'Hubungan +4, Risiko SPRM +2', keluarga: 'Keharmonian +5, Risiko SPRM +12' }[q]), no(C.AP + ' AP'), M.semakLantik(p, z.id, q)); }).join('') : '') + op('ganti:' + z.id, '🔁', t('Ganti ahli lembaga'), t('Hanya jika prestasi bawah 45'), no(C.GANTI + ' AP'), M.semakGanti(p, z.id)) + '</div>';
      }).join('') + '<p class="note">' + t('Laporan setiap 6 bulan: prestasi purata 60 ke atas KPI +2, bawah 45 KPI −2.') + '</p></section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-srn]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-srn').split(':'); if (x[0] === 'pilih') { pilih = x[1] || null; U().render(); } else if (x[0] === 'buka') { buka = buka === x[1] ? null : x[1]; U().render(); } else if (x[0] === 'saran') { pilih = null; lapor(M.saran(x[1], x[2])); } else if (x[0] === 'lantik') { lapor(M.lantik(x[1], x[2])); } else { lapor(M.ganti(x[1])); } });
  W.NusaSarananUI = { kadSaran: kadSaran, kadGLC: kadGLC };
})(window);
/* js/nikah-tertutup.js */
;/* ==========================================================================
   Nusa Politik — js/nikah-tertutup.js   (v17.55)
   Baris 473 (mockup v18-nikah-tertutup dipersetujui): nikah tanpa majlis besar dan tanpa hebahan, untuk watak yang belum berkahwin (js/keluarga.js MAJLIS.tertutup).
     Perkahwinan sah dan didaftarkan. Selagi belum diumumkan: Stres −2 sebulan, 4% sebulan media tahu. Umumkan sendiri atau jawab media.
     Dibiarkan sebulan: dikira sebagai minta privasi. Tiada pilihan curang dan tiada kandungan lucah.
   State p.nkt = { i, tahun, isu: idx|null, akhir } (dipadam selepas diumumkan atau perkahwinan tamat).
   ANDAIAN: semua angka rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikNikahTertutup = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function KL() { return modul('MyPolitikKeluarga', 'keluarga.js'); }
  var CONFIG = { STRES: -2, TAHU: 0.04, UMUM: { gambar: { ikon: '📸', nama: 'Kongsi gambar keluarga', ap: 1, rep: 2 }, kenduri: { ikon: '🎉', nama: 'Kenduri kesyukuran', rm: 20000, akar: 3 } }, JAWAB: { mengaku: { ikon: '🙂', nama: 'Mengaku dengan tenang', rep: -1 }, privasi: { ikon: '🔒', nama: 'Minta privasi', rep: -2 }, nafi: { ikon: '🙅', nama: 'Menafikan', rep: -5, integriti: -3 } } };
  function aktif(p) { var x = p && !p.tamat && p.nkt, k = x ? KL().getK(p) : null; return x && k.pasangan && k.pasangan.tahun === x.tahun ? x : null; }
  function simpan(x, kes, log) { return S().applyEffects(kes || {}, { kiraTindakan: !!(kes && kes.ap), patch: { nkt: x }, log: log ? { tindakan: 'nikah_tertutup', nama: log, peringkat: 'ahli' } : undefined }); }
  /** Dipanggil oleh js/keluarga.js selepas nikah tertutup. */
  function mula() { var p = S().loadPlayer(); return simpan({ i: idx(p), tahun: parseInt(p.tahun, 10), isu: null, akhir: idx(p) }); }
  function kos(p, n) { return S().kosSebenar ? S().kosSebenar(p, n) : n; }
  function semak(p, a, id) { var x = aktif(p), U = CONFIG.UMUM[id]; if (!x) { return 'Tiada apa-apa untuk diumumkan.'; } if (a === 'jawab') { return x.isu && CONFIG.JAWAB[id] ? '' : 'Pilihan tidak sah.'; } if (!U || x.isu) { return x.isu ? 'Jawab media dahulu.' : 'Pilihan tidak sah.'; } return U.rm && (Number(p.myr) || 0) < kos(p, U.rm) ? 'Dana tidak mencukupi.' : apKurang(p, U.ap || 0); }
  function umum(id) { var p = S().loadPlayer(), e = semak(p, 'umum', id), U = CONFIG.UMUM[id], r; if (e) { return gagal(e); } r = simpan(null, { ap: -(U.ap || 0), myr: -(U.rm || 0), reputasi: U.rep || 0, kesetiaan: U.akar ? { akarUmbi: U.akar } : {} }, 'Mengumumkan perkahwinan'); return r.ok ? { ok: true, mesej: 'Perkahwinan anda diumumkan. ' + (U.rep ? 'Reputasi +' + U.rep + '.' : 'Akar Umbi +' + U.akar + '.') } : gagal(r); }
  function tamatIsu(id) { var J = CONFIG.JAWAB[id], r = simpan(null, { reputasi: J.rep }, 'Media bertanya: ' + J.nama); if (r.ok && J.integriti) { var IG = modul('MyPolitikIntegriti', 'integriti.js'); if (IG && IG.ubahSkor) { IG.ubahSkor(J.integriti, 'Menafikan perkahwinan'); } } return r; }
  function jawab(id) { var p = S().loadPlayer(), e = semak(p, 'jawab', id), J = CONFIG.JAWAB[id], r; if (e) { return gagal(e); } r = tamatIsu(id); return r.ok ? { ok: true, mesej: id === 'nafi' ? 'Penafian anda terbukti tidak benar. Reputasi −5, Integriti −3.' : 'Perkahwinan anda kini diketahui umum. Reputasi −' + Math.abs(J.rep) + '.' } : gagal(r); }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], x, r, ST; if (!p || !p.nkt) { return { peristiwa: ev }; } if (!aktif(p)) { simpan(null); return { peristiwa: ev }; } x = salin(p.nkt); if (x.akhir === idx(p)) { return { peristiwa: ev }; }
    if (x.isu) { tamatIsu('privasi'); ev.push({ jenis: 'keluarga', mesej: '🔒 Anda tidak menjawab media. Perkahwinan anda kini diketahui umum. Reputasi −2.' }); return { peristiwa: ev }; }
    x.akhir = idx(p); r = (o && o.rng) || S().rngBerbenih([p.id, 'nkt', idx(p)].join('|')); if (r() < CONFIG.TAHU) { x.isu = idx(p); ev.push({ jenis: 'keluarga', mesej: '📰 Media bertanya tentang perkahwinan anda. Jawab di Profil › Keluarga.' }); } simpan(x); ST = modul('MyPolitikStres', 'stress.js'); if (ST && ST.laras) { ST.laras({ stress: CONFIG.STRES }); } return { peristiwa: ev };
  }
  function keadaan(p) { var x = aktif(p); return x ? { bulan: idx(p) - x.i, isu: !!x.isu, nama: KL().getK(p).pasangan.nama } : null; }
  return { CONFIG: CONFIG, aktif: aktif, mula: mula, kos: kos, semak: semak, umum: umum, jawab: jawab, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/nikah-tertutup-ui.js */
;/* ==========================================================================
   Nusa Politik — js/nikah-tertutup-ui.js   (v17.55)
   Kad "Nikah tertutup" (Profil › Keluarga). Atribut: data-nkt. Logik: js/nikah-tertutup.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikNikahTertutup; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-nkt="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function kad(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG, h; if (!k) { return ''; } h = '<section class="card" id="kad-nikah-tertutup"><h2 class="card__title" style="margin:0 0 4px">' + (k.isu ? '📰 <span>Media bertanya</span>' : '🤫 <span>Belum diketahui umum</span>') + '</h2>';
      if (k.isu) { return h + '<p class="note">' + t('Wartawan bertanya sama ada anda sudah berkahwin.') + '</p>' + Object.keys(C.JAWAB).map(function (a) { var J = C.JAWAB[a]; return op('jawab:' + a, J.ikon, t(J.nama), t(J.integriti ? 'Reputasi −5, Integriti −3' : 'Reputasi −' + Math.abs(J.rep)), '', M.semak(p, 'jawab', a)); }).join('') + '</section>'; }
      return h + '<p class="note">' + t('Anda sudah berkahwin dengan') + ' ' + no(k.nama) + '. ' + t('Perkahwinan ini sah dan didaftarkan.') + '</p>' + kv(t('Stres'), t('−2 sebulan')) + kv(t('Peluang diketahui media'), t('4% sebulan')) + Object.keys(C.UMUM).map(function (a) { var V = C.UMUM[a]; return op('umum:' + a, V.ikon, t(V.nama), t(V.rep ? 'Reputasi +' + V.rep : 'Akar Umbi +' + V.akar), no(V.ap ? V.ap + ' AP' : 'RM ' + M.kos(p, V.rm).toLocaleString('en')), M.semak(p, 'umum', a)); }).join('') + '</section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-nkt]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-nkt').split(':'); lapor(x[0] === 'umum' ? M.umum(x[1]) : M.jawab(x[1])); });
  W.NusaNikahTertutupUI = { kad: kad };
})(window);
/* js/dun-negeri.js */
;/* ==========================================================================
   Nusa Politik — js/dun-negeri.js   (v17.54)
   Baris 472 dan 474 (mockup v18-dun-negeri-lain dipersetujui): Presiden parti melihat kerusi DUN 10 atau 11 negeri Semenanjung yang lain.
     Kerusi: bilangan kerusi blok kawan ikut kerajaan dan majoriti dalam js/negeri-lain.js; setiap kerusi diagih ikut demografi (js/kerusi-parti.js serasi) dan benih tetap.
     Bantuan (setiap jenis sekali sebulan bagi satu negeri, paling banyak tiga negeri sebulan): lawatan Jentera +4, Dana parti +5, ketua negeri baharu +6 selepas 3 bulan.
       Jentera negeri (0-25) susut 0.5 sebulan dan menambah peluang negeri itu (js/negeri-lain.js kuat).
     Bahagi kerusi (BN, PH, PN): 12 hingga 1 bulan sebelum PRU. Minta 2 kerusi: hubungan gabungan −4; beri 2: +5; had ±4 setiap negeri. Setuju: Perwakilan ikut kerusi.
     Sabah, Sarawak dan Wilayah Persekutuan tidak terlibat.
   State p.dnl = { j:{ negeri: n }, a:{ 'negeri|jenis': idx }, kt:{ negeri: idx }, bg:{ kunci, n:{ negeri: { d, ok } } } }.
   ANDAIAN: kerusi, jurang undi dan kesan ialah angka permainan, bukan keputusan pilihan raya sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikDunNegeri = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function NL() { return modul('MyPolitikNegeriLain', 'negeri-lain.js'); }
  function KP() { return modul('MyPolitikKerusiParti', 'kerusi-parti.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function KW() { return modul('MyPolitikKewanganParti', 'kewangan-parti.js'); }
  var KOD = { Johor: '1', Kedah: '2', Kelantan: '3', Melaka: '4', 'Negeri Sembilan': '5', Pahang: '6', 'Pulau Pinang': '7', Perak: '8', Perlis: '9', Selangor: '10', Terengganu: '11' };
  var CONFIG = { MAKS: 25, SUSUT: 0.5, NEGERI: 3, SENGIT: 8, BUAT: { lawat: { ikon: '🎤', nama: 'Lawatan Presiden', n: 4, ap: 2 }, dana: { ikon: '💰', nama: 'Hantar Dana parti', n: 5, rm: 20000 }, ketua: { ikon: '👤', nama: 'Tukar ketua negeri', n: 6, ap: 2, tunggu: 3, jeda: 24 } }, BAHAGI: { awal: 12, n: 2, had: 4, minta: -4, beri: 5, ap: 1 } };
  function sama(a, b) { return String(a || '').toLowerCase() === String(b || '').toLowerCase(); }
  function X(p) { var x = p && p.dnl && typeof p.dnl === 'object' ? salin(p.dnl) : {}; x.j = x.j || {}; x.a = x.a || {}; x.kt = x.kt || {}; return x; }
  var BORNEO = /^(PBB|PRS|SUPP|PDP|PSB|PBK|ASPIRASI|PBDS|PBDSB|SEDAR|PWR|GAGASAN|PBS|UPKO|LDP|PHRS|PCS|PBRS|WARISAN)$/;   // parti Sabah dan Sarawak tidak bertanding di Semenanjung
  function presiden(p) { return !!(p && !p.tamat && !p.mulaBebas && !BORNEO.test(p.parti) && !(modul('MyPolitikPratetap', 'parti-pratetap.js') || { kod: function () { return ''; } }).kod(p) && PR().adalahPresiden(p)); }
  function negeri(p) { return NL().CONFIG.NEGERI.filter(function (n) { return !sama(n, p.negeri); }); }
  function jentera(p, n) { var x = p && p.dnl && p.dnl.j; return x && x[n] ? Number(x[n]) || 0 : 0; }
  /* ---------- kerusi ---------- */
  function gab(p) { return KP().gabunganParti(p.parti); }
  function pn(p) { return NL().kawan(Object.assign({}, p, { nlain: { n: { Perlis: { g: 'PN', m: 1 } } } }), 'Perlis'); }
  /** Kerusi DUN satu negeri: [{ id, kod, nama, kawan, parti, anda, jurang, kelas }] atau null (data belum dimuat). */
  function kerusi(p, n) {
    var d = KP().dataSegera(), k = KOD[n]; if (!d || !d.dun || !k) { return null; }
    var l = Object.keys(d.dun).filter(function (q) { return d.dun[q].negeri === k; }), J = l.length, kd = NL().keadaan(p), z = kd && kd.l.filter(function (y) { return y.n === n; })[0]; if (!z) { return null; }
    var mj = Math.floor(J / 2) + Math.min(z.m, Math.floor(J / 2) - 1), K = z.kawan ? mj : J - mj, ag = KP().agih(p), G = gab(p), P = pn(p), kn = p.kerusiNasional || {}, fr = G ? 0 : clamp((Number(kn.parti) || 1) / Math.max(20, (Number(kn.parti) || 1) + (Number(kn.rakan) || 0)), 0.02, 0.9);
    var r = function (q, s) { return S().rngBerbenih([p.id, 'dnl', n, q, s].join('|'))(); }, skor = l.map(function (q) { var s = d.dun[q], c = KP().serasi(G === 'PN' ? 'PAS' : G === 'BN' ? 'UMNO' : P ? 'PAS' : G === 'PH' ? 'PKR' : 'UMNO', s); return { q: q, v: c * 0.5 + r(q, 'v') * 60 }; }).sort(function (a, b) { return b.v - a.v; });
    var fG = G ? (P ? 1 : z.g === G ? 0.7 : 0.35) : 1, dg = pindaan(p, n), sendiri = [], out;
    out = skor.map(function (y, i) {
      var s = d.dun[y.q], kw = i < K, j = Math.round((kw ? (K - i) / K : -(i - K + 1) / Math.max(1, J - K)) * 30 * 10) / 10 + (kw ? 1 : -1) * Math.round(r(y.q, 'j') * 30) / 10, pt = '';
      j = Math.round((j + jentera(p, n) * 0.2) * 10) / 10; if (G && ag) { pt = Object.keys(ag.agih).filter(function (x) { return ag.agih[x].indexOf(s.parlimen) >= 0; })[0] || p.parti; if (/^(MCA|DAP|GERAKAN)$/.test(pt) && s.cina < 40 || pt === 'MIC' && s.india < 15) { pt = KP().CONFIG.GABUNGAN[G].baki; } if (kw && r(y.q, 'g') > fG) { pt = ''; } } else if (kw && r(y.q, 'p') < fr) { pt = p.parti; }
      return { id: y.q, kod: s.noDun, nama: s.nama, kawan: kw, parti: pt, jurang: j, kelas: j >= CONFIG.SENGIT ? 'kuat' : j <= -CONFIG.SENGIT ? 'sukar' : 'sengit' };
    });
    if (G && dg) { sendiri = out.filter(function (y) { return dg > 0 ? y.parti && y.parti !== p.parti : y.parti === p.parti; }).sort(function (a, b) { return a.id < b.id ? -1 : 1; }).slice(0, Math.abs(dg)); var rk = rakan(p)[0]; sendiri.forEach(function (y) { y.parti = dg > 0 ? p.parti : rk; }); }
    out.forEach(function (y) { y.anda = y.kawan && y.parti === p.parti; }); return out.sort(function (a, b) { return a.id.split('_')[1] < b.id.split('_')[1] ? -1 : 1; });
  }
  function rakan(p) { var G = gab(p); return G ? KP().CONFIG.GABUNGAN[G].ahli.filter(function (x) { return x !== p.parti; }).sort(function (a, b) { return (KP().agihAsas(G)[b] || []).length - (KP().agihAsas(G)[a] || []).length; }) : []; }
  /* ---------- bantuan ---------- */
  function kos(p) { return Math.round(CONFIG.BUAT.dana.rm * KW().skala(p) / 100 / 1000) * 1000 || CONFIG.BUAT.dana.rm; }
  function dibantu(x, i) { var o = {}; Object.keys(x.a).forEach(function (k) { if (x.a[k] === i) { o[k.split('|')[0]] = 1; } }); return Object.keys(o); }
  function semak(p, n, a) {
    var B = CONFIG.BUAT[a], x = X(p), i = idx(p), db; if (!B || negeri(p).indexOf(n) < 0) { return 'Pilihan tidak sah.'; } if (!presiden(p)) { return 'Hanya Presiden parti.'; } if (a !== 'ketua' && x.a[n + '|' + a] === i) { return 'Sudah dibuat bulan ini.'; }
    if (a === 'ketua' && x.a[n + '|ketua'] && i - x.a[n + '|ketua'] < B.jeda) { return 'Ketua negeri baru ditukar.'; } db = dibantu(x, i); if (db.length >= CONFIG.NEGERI && db.indexOf(n) < 0) { return 'Tiga negeri sebulan sahaja.'; } if (a !== 'ketua' && jentera(p, n) >= CONFIG.MAKS) { return 'Jentera negeri ini sudah pada had.'; }
    if (B.rm && KW().ambil(p).dana < kos(p)) { return 'Dana parti tidak mencukupi.'; } return apKurang(p, B.ap || 0);
  }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!(kes && kes.ap), patch: Object.assign({ dnl: x }, patch || {}), log: log ? { tindakan: 'dun_negeri', nama: log, peringkat: 'pusat' } : undefined }); }
  function buat(n, a) {
    var p = S().loadPlayer(), e = semak(p, n, a), B = CONFIG.BUAT[a], x, r, patch = {}, k, c; if (e) { return gagal(e); } x = X(p); x.a[n + '|' + a] = idx(p); if (a === 'ketua') { x.kt[n] = idx(p) + B.tunggu; } else { x.j[n] = Math.min(CONFIG.MAKS, jentera(p, n) + B.n); }
    if (B.rm) { c = kos(p); k = KW().ambil(p); k.dana -= c; k.belanja += c; k.bulan.program -= c; patch.kparti = k; } r = simpan(x, B.ap ? { ap: -B.ap } : {}, B.nama + ': ' + n, patch); return r.ok ? { ok: true, mesej: a === 'ketua' ? 'Ketua baharu dilantik. Jentera +6 selepas 3 bulan.' : 'Jentera negeri +' + B.n + '.' } : gagal(r);
  }
  /* ---------- pembahagian kerusi ---------- */
  function kitar(p) { var q = PR().getPRU(p), t = parseInt(q.tahunPRU, 10) || 0, b = parseInt(q.bulanPRU, 10) || 1; return { kunci: t + '-' + b, baki: t * 12 + b - idx(p) }; }
  function buka(p) { var k = kitar(p); return presiden(p) && !!gab(p) && k.baki >= 1 && k.baki <= CONFIG.BAHAGI.awal; }
  function bg(p) { var x = X(p), k = kitar(p).kunci; return x.bg && x.bg.kunci === k ? x.bg : { kunci: k, n: {} }; }
  function pindaan(p, n) { var b = p && p.dnl && p.dnl.bg, z = b && b.n && b.n[n]; return z ? Number(z.d) || 0 : 0; }
  function semakBahagi(p, n, a) { var z = bg(p).n[n] || { d: 0 }, B = CONFIG.BAHAGI; if (!buka(p) || negeri(p).indexOf(n) < 0) { return 'Dibuka 12 bulan sebelum PRU.'; } if (z.ok) { return 'Sudah dipersetujui.'; } return a === 'setuju' ? '' : a === 'minta' ? (z.d >= B.had ? 'Had negeri ini dicapai.' : apKurang(p, B.ap)) : a === 'beri' ? (z.d <= -B.had ? 'Had negeri ini dicapai.' : '') : 'Pilihan tidak sah.'; }
  function bahagi(n, a) {
    var p = S().loadPlayer(), e = semakBahagi(p, n, a), B = CONFIG.BAHAGI, x, b, z, r, pru, kes = {}, patch = {}; if (e) { return gagal(e); } x = X(p); b = bg(p); z = b.n[n] || { d: 0 }; b.n[n] = z; x.bg = b;
    if (a === 'setuju') { z.ok = 1; if (z.d) { kes.kesetiaan = { perwakilan: z.d / 2 }; } r = simpan(x, kes, 'Kerusi DUN ' + n + ' dipersetujui'); return r.ok ? { ok: true, mesej: 'Pembahagian kerusi dipersetujui.' + (z.d ? ' Perwakilan ' + (z.d > 0 ? '+' : '−') + Math.abs(z.d / 2) + '.' : '') } : gagal(r); }
    z.d += a === 'minta' ? B.n : -B.n; pru = salin(PR().getPRU(p)); pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) + (a === 'minta' ? B.minta : B.beri), 0, 100); patch.pru = pru; if (a === 'minta') { kes.ap = -B.ap; }
    r = simpan(x, kes, (a === 'minta' ? 'Meminta' : 'Memberi') + ' dua kerusi DUN: ' + n, patch); return r.ok ? { ok: true, mesej: a === 'minta' ? 'Dua kerusi lagi untuk parti anda. Hubungan −4.' : 'Dua kerusi diberi kepada rakan. Hubungan +5.' } : gagal(r);
  }
  function prosesBulan() { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.dnl) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S().loadPlayer(), x, i, ev = [], ubah = false; if (!p || p.tamat || !p.dnl) { return { peristiwa: ev }; } x = X(p); i = idx(p); if (x.akhir === i) { return { peristiwa: ev }; } x.akhir = i;
    Object.keys(x.j).forEach(function (n) { x.j[n] = Math.round((x.j[n] - CONFIG.SUSUT) * 10) / 10; if (x.j[n] <= 0) { delete x.j[n]; } }); Object.keys(x.kt).forEach(function (n) { if (i >= x.kt[n]) { delete x.kt[n]; x.j[n] = Math.min(CONFIG.MAKS, (x.j[n] || 0) + CONFIG.BUAT.ketua.n); ev.push({ jenis: 'parti', mesej: '👤 Ketua baharu di ' + n + ' mula memberi kesan. Jentera +6.' }); } });
    if (x.bg && x.bg.kunci !== kitar(p).kunci) { delete x.bg; } if (presiden(p) && gab(p) && kitar(p).baki === CONFIG.BAHAGI.awal) { ev.push({ jenis: 'parti', mesej: '⚖️ Rundingan kerusi DUN setiap negeri dibuka. Lihat Tindakan › Parti.' }); } simpan(x); void ubah; return { peristiwa: ev };
  }
  function ringkas(l, p) { var o = { jumlah: l.length, anda: 0, kawan: 0, kuat: 0, sengit: 0, sukar: 0, tanding: {} }; l.forEach(function (z) { o[z.kelas]++; if (z.kawan) { o.kawan++; } if (z.anda) { o.anda++; } if (z.parti) { o.tanding[z.parti] = (o.tanding[z.parti] || 0) + 1; } }); void p; return o; }
  function keadaan(p) {
    if (!presiden(p)) { return null; } if (!KP().dataSegera()) { return { muat: true }; } var nl = NL().keadaan(p), b = bg(p), bk = buka(p);
    return { buka: bk, gab: !!gab(p), rakan: rakan(p), l: negeri(p).map(function (n) { var z = nl.l.filter(function (y) { return y.n === n; })[0], q = ringkas(kerusi(p, n), p), h = b.n[n]; return { n: n, kawan: z.kawan, goyah: z.goyah || z.m <= 3, g: z.g, m: z.m, r: q, jentera: jentera(p, n), rundingan: bk ? (h ? (h.ok ? 'Setuju' : 'Dirunding') : 'Belum') : '', d: h ? h.d : 0 }; }) };
  }
  return { CONFIG: CONFIG, KOD: KOD, presiden: presiden, kerusi: kerusi, ringkas: ringkas, rakan: rakan, jentera: jentera, kos: kos, semak: semak, buat: buat, buka: buka, semakBahagi: semakBahagi, bahagi: bahagi, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/dun-negeri-ui.js */
;/* ==========================================================================
   Nusa Politik — js/dun-negeri-ui.js   (v17.54)
   Kad "Kerusi DUN setiap negeri" (Tindakan › Parti, Presiden sahaja). Atribut: data-dnl. Logik: js/dun-negeri.js; sempadan: js/geo.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikDunNegeri; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-dnl="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  var KELAS = { kuat: ['#1B8A4B', 'Kubu kuat', '🟢'], sengit: ['#F2B705', 'Sengit', '🟡'], sukar: ['#C4161C', 'Sukar', '🔴'] }, buka = false, neg = null, pilih = null, geo = null, muat = false;
  function pc(n) { return no((n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n) + '%'); }
  function R() { if (U().render) { U().render(); } }
  function sedia() { var G = W.MyPolitikGeo, K = W.MyPolitikKerusiParti; if (!K.dataSegera()) { K.muat().then(R); } if (geo || muat || !G) { return; } muat = true; G.muat(['dun']).then(function () { geo = (G.getFitur ? G.getFitur('dun') : null) || []; muat = false; R(); }).catch(function () { geo = []; muat = false; }); }
  function peta(l) {
    if (!geo) { return '<p class="note">' + t('Memuatkan peta…') + '</p>'; } var ada = {}, b = [1e9, 1e9, -1e9, -1e9], f; l.forEach(function (z) { ada[z.id] = z; }); f = geo.filter(function (x) { return ada[x.id]; }); if (!f.length) { return ''; }
    f.forEach(function (x) { b = [Math.min(b[0], x.bbox[0]), Math.min(b[1], x.bbox[1]), Math.max(b[2], x.bbox[2]), Math.max(b[3], x.bbox[3])]; }); var w = b[2] - b[0], h = b[3] - b[1], g = Math.max(w, h) / 260;
    f.sort(function (x, y) { return (x.id === pilih ? 1 : 0) - (y.id === pilih ? 1 : 0); });
    return '<svg class="ppn-svg" viewBox="' + [b[0] - g * 3, b[1] - g * 3, w + g * 6, h + g * 6].join(' ') + '" role="group" aria-label="Peta DUN">' + f.map(function (x) { var z = ada[x.id]; return '<path d="' + x.d + '" fill="' + KELAS[z.kelas][0] + '" stroke="' + (x.id === pilih ? '#111' : '#fff') + '" stroke-width="' + (x.id === pilih ? g * 2.6 : g * 0.7) + '" data-dnl="kerusi:' + x.id + '"><title>' + esc(z.nama) + '</title></path>'; }).join('') + '</svg>';
  }
  function satu(p, z, k) {
    var l = M.kerusi(p, z.n), C = M.CONFIG, B = C.BAHAGI, q = l.filter(function (x) { return x.id === pilih; })[0], h = '<button type="button" class="btn btn--sm btn--ghost" data-dnl="balik">← ' + t('Semua negeri') + '</button><h3 style="margin:10px 0 4px">' + (z.goyah ? '🟡' : z.kawan ? '🟢' : '🔴') + ' ' + no(z.n) + '</h3>';
    h += kv(t('Kerajaan'), no(z.g) + ' · ' + t('majoriti') + ' ' + no(z.m)) + kv(t('Kerusi parti anda'), no(z.r.anda + ' / ' + z.r.jumlah)) + '<div class="ppn-k">' + ['kuat', 'sengit', 'sukar'].map(function (c) { return '<div><i style="background:' + KELAS[c][0] + '"></i>' + t(KELAS[c][1]) + '<b>' + z.r[c] + '</b></div>'; }).join('') + '</div>' + peta(l);
    h += '<label class="ppn-l"><span>Pilih DUN</span><select data-dnl-pilih><option value="">–</option>' + l.map(function (x) { return '<option value="' + x.id + '"' + (x.id === pilih ? ' selected' : '') + '>' + KELAS[x.kelas][2] + ' ' + esc(x.kod + ' ' + x.nama) + '</option>'; }).join('') + '</select></label>';
    if (q) { h += '<div class="ppn-d"><b>📍 ' + no(q.kod + ' ' + q.nama) + '</b>' + kv(t('Penyandang'), t(q.anda ? 'Parti anda' : q.kawan ? 'Parti rakan' : 'Parti lawan')) + kv(t('Jurang undi'), pc(q.jurang)) + kv(t('Keadaan'), t(KELAS[q.kelas][1])) + (k.gab && q.parti ? kv(t('Ditandingi oleh'), no(q.parti)) : '') + '</div>'; }
    h += '<div class="kjt-m"><b>🤝 ' + t('Bantuan Presiden') + '</b>' + bar('Jentera negeri', z.jentera * 4) + Object.keys(C.BUAT).map(function (a) { var T = C.BUAT[a]; return op('buat:' + z.n + ':' + a, T.ikon, t(T.nama), t(a === 'ketua' ? 'Jentera +6 selepas 3 bulan' : 'Jentera +' + T.n), no(T.ap ? T.ap + ' AP' : 'RM ' + M.kos(p).toLocaleString('en')), M.semak(p, z.n, a)); }).join('') + '<p class="note">' + t('Jentera menambah peluang menang di negeri ini. Paling banyak tiga negeri sebulan.') + '</p></div>';
    if (k.gab) { h += '<div class="kjt-m"><b>⚖️ ' + t('Bahagi kerusi DUN') + '</b>' + Object.keys(z.r.tanding).sort(function (a, b) { return z.r.tanding[b] - z.r.tanding[a]; }).map(function (x) { return kv(no(x), no(z.r.tanding[x])); }).join('') + op('bahagi:' + z.n + ':minta', '➕', t('Minta 2 kerusi lagi'), t('Hubungan −4'), no(B.ap + ' AP'), M.semakBahagi(p, z.n, 'minta')) + op('bahagi:' + z.n + ':beri', '🎁', t('Beri 2 kerusi'), t('Hubungan +5'), '', M.semakBahagi(p, z.n, 'beri')) + op('bahagi:' + z.n + ':setuju', '✅', t('Setuju dengan pembahagian'), t('Perwakilan berubah ikut kerusi'), '', M.semakBahagi(p, z.n, 'setuju')) + '</div>'; }
    return h;
  }
  function kad(p) {
    try {
      if (!M.presiden(p)) { return ''; } var h = '<section class="card" id="kad-dun-negeri"><h2 class="card__title" style="margin:0 0 4px">🗺️ <span>Kerusi DUN setiap negeri</span></h2>', k, z;
      if (!buka) { return h + '<p class="note">' + t('Lihat kerusi DUN negeri lain, hantar bantuan dan bahagikan kerusi dengan rakan.') + '</p><button type="button" class="btn btn--gold btn--block" data-dnl="buka">' + t('Lihat semua negeri') + '</button></section>'; }
      sedia(); k = M.keadaan(p); if (!k || k.muat) { return h + '<p class="note">' + t('Memuatkan peta…') + '</p></section>'; } z = k.l.filter(function (x) { return x.n === neg; })[0]; if (z) { return h + satu(p, z, k) + '</section>'; }
      return h + k.l.map(function (x) { return op('negeri:' + x.n, x.goyah ? '🟡' : x.kawan ? '🟢' : '🔴', no(x.n), no(x.r.jumlah) + ' ' + t('kerusi') + ' · ' + t('parti anda') + ' ' + no(x.r.anda) + (x.rundingan ? ' · ⚖️ ' + t(x.rundingan) : ''), t(x.goyah ? 'Goyah' : x.kawan ? 'Kawan' : 'Lawan')); }).join('') + '<p class="note">' + t('Sabah dan Sarawak mempunyai cara sendiri. Negeri anda ada dalam Peta PRN.') + (k.gab ? ' ' + t(k.buka ? 'Rundingan kerusi dibuka.' : 'Rundingan kerusi dibuka 12 bulan sebelum PRU.') : '') + '</p><button type="button" class="btn btn--sm btn--ghost" data-dnl="tutup">' + t('Tutup') + '</button></section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-dnl]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-dnl').split(':');
    if (x[0] === 'buka') { buka = true; sedia(); R(); } else if (x[0] === 'tutup') { buka = false; R(); } else if (x[0] === 'balik') { neg = null; pilih = null; R(); } else if (x[0] === 'negeri') { neg = x[1]; pilih = null; R(); } else if (x[0] === 'kerusi') { pilih = x[1]; R(); } else if (x[0] === 'buat') { lapor(M.buat(x[1], x[2])); } else if (x[0] === 'bahagi') { lapor(M.bahagi(x[1], x[2])); }
  });
  D.addEventListener('change', function (ev) { var b = ev.target; if (b && b.hasAttribute && b.hasAttribute('data-dnl-pilih')) { pilih = b.value || null; R(); } });
  W.NusaDunNegeriUI = { kad: kad };
})(window);
/* js/penyokong.js */
;/* ==========================================================================
   Nusa Politik — js/penyokong.js   (v17.53)
   Baris 469 (mockup v18-lantikan-penyokong dipersetujui): siapa yang disokong oleh calon lantikan.
     Setiap calon mempunyai Cekap dan Setia yang tetap (benih = pemain + nama). Setia 60 ke atas: penyokong anda; 40 hingga 59: atas pagar; bawah 40: penyokong lawan.
     js/negeri.js dan js/npc.js merekod siapa yang dilantik. Penyokong lawan yang cekap menaikkan Sokongan AJK, tetapi 15% sebulan membuat hal dan 5% sebulan berpaling kepada anda.
     Empat lantikan atau lebih yang hampir semuanya penyokong sendiri: Akar Umbi −2.
   State p.pys = { l:[{ nama, jaw, src, b, cekap, setia }], isu:{ nama, i }|null, akhir }.
   ANDAIAN: semua nama dan angka ialah rekaan permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPenyokong = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  var CONFIG = { KAMI: 60, TENGAH: 40, HAL: 0.15, PALING: 0.05, KERJA: 4, CEKAP: 70, RAMAI: { had: 0.75, min: 4, akar: -2 }, JUMPA: { ap: 1, setia: 10 }, AMARAN: -5, GUGUR: -2, ABAI: { ajk: -3, reputasi: -2 } };
  var KEM = { kami: { ikon: '🟢', nama: 'Penyokong anda' }, tengah: { ikon: '🟡', nama: 'Atas pagar' }, lawan: { ikon: '🔴', nama: 'Penyokong lawan' } };
  function X(p) { var x = p && p.pys && typeof p.pys === 'object' ? salin(p.pys) : {}; x.l = Array.isArray(x.l) ? x.l : []; return x; }
  function kem(s) { return s >= CONFIG.KAMI ? 'kami' : s >= CONFIG.TENGAH ? 'tengah' : 'lawan'; }
  /** Sifat tetap seorang calon: { cekap, setia, kem, ikon }. */
  function sifat(p, nama) { var r = S().rngBerbenih(String(p.id) + '|sokong|' + nama), ada = X(p).l.filter(function (z) { return z.nama === nama; })[0], s = ada ? ada.setia : Math.round(15 + r() * 75), c = ada ? ada.cekap : Math.round(clamp(40 + r() * 40 + (s < CONFIG.TENGAH ? 12 : 0), 35, 95)), k = kem(s); return { cekap: c, setia: s, kem: k, ikon: KEM[k].ikon }; }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!(kes && kes.ap), patch: Object.assign({ pys: x }, patch || {}), log: log ? { tindakan: 'penyokong', nama: log, peringkat: 'ahli' } : undefined }); }
  /** Rekod lantikan: l = [{ nama, jaw, src, b }]; rekod lama dengan src dan jawatan yang sama diganti. Pulang teks kesan. */
  function rekod(l) {
    var p = S().loadPlayer(), x, baru, kes = { kesetiaan: {} }, t = [], n, k; if (!p || !l || !l.length) { return ''; } x = X(p); baru = l.map(function (z) { var s = sifat(p, z.nama); return { nama: z.nama, jaw: z.jaw, src: z.src, b: z.b || '', cekap: s.cekap, setia: s.setia }; });
    x.l = x.l.filter(function (z) { return !baru.some(function (y) { return y.src === z.src && y.b === z.b && y.jaw === z.jaw; }); }).concat(baru).slice(-40); if (x.isu && !x.l.some(function (z) { return z.nama === x.isu.nama; })) { x.isu = null; }
    if (baru.some(function (z) { return kem(z.setia) === 'lawan' && z.cekap >= CONFIG.CEKAP; })) { kes.kesetiaan.ajk = CONFIG.KERJA; t.push('Penyokong lawan yang cekap dilantik: Sokongan AJK +' + CONFIG.KERJA + '.'); }
    n = baru.length; k = baru.filter(function (z) { return kem(z.setia) === 'kami'; }).length; if (n >= CONFIG.RAMAI.min && k / n > CONFIG.RAMAI.had) { kes.kesetiaan.akarUmbi = CONFIG.RAMAI.akar; t.push('Hampir semua yang dilantik ialah penyokong anda: Akar Umbi −2.'); } simpan(x, kes); return t.join(' ');
  }
  function semak(p, a) { var x = X(p); return !x.isu || !/^(jumpa|amaran|gugur)$/.test(a) ? 'Tiada hal untuk diselesaikan.' : a === 'jumpa' ? apKurang(p, CONFIG.JUMPA.ap) : ''; }
  function namaGanti(p) { var d = modul('MyPolitikData', 'data.js'), i, n; for (i = 0; i < 30; i++) { n = d.janaNama(S().rngBerbenih([p.id, 'ganti', idx(p), i].join('|')), 'L', 'bahagian', {}); if (sifat(p, n).kem === 'kami') { return n; } } return n; }
  function tukar(p, z, n) { var patch = {}, o, e; if (z.src === 'npc') { o = salin(p.npc || { nama: {} }); o.nama = o.nama || {}; o.nama[z.b] = n; patch.npc = o; return patch; } var kk = z.src === 'lain' ? z.b + 'Lain' : z.b; if (!p[kk]) { return patch; } o = salin(p[kk]); e = z.src === 'lain' ? o.ada && o.ada[z.jaw] : z.src === 'peng' ? o.pengerusi : (o.ajk || []).filter(function (y) { return y.jawatan === z.jaw; })[0]; if (e && e.nama === z.nama) { e.nama = n; patch[kk] = o; } return patch; }
  function buat(a) {
    var p = S().loadPlayer(), e = semak(p, a), x, z, r, n, C = CONFIG; if (e) { return gagal(e); } x = X(p); z = x.l.filter(function (y) { return y.nama === x.isu.nama; })[0]; x.isu = null; if (!z) { simpan(x); return gagal('Tiada hal untuk diselesaikan.'); }
    if (a === 'gugur') { n = namaGanti(p); var patch = tukar(p, z, n); z.nama = n; z.setia = sifat(p, n).setia; z.cekap = sifat(p, n).cekap; r = simpan(x, { kesetiaan: { perwakilan: C.GUGUR } }, 'Menggugurkan seorang lantikan', patch); return r.ok ? { ok: true, mesej: 'Penggantinya: ' + n + '. Perwakilan −2.' } : gagal(r); }
    z.setia = clamp(z.setia + (a === 'jumpa' ? C.JUMPA.setia : C.AMARAN), 0, 100); r = simpan(x, a === 'jumpa' ? { ap: -C.JUMPA.ap } : {}, a === 'jumpa' ? 'Memujuk seorang lantikan' : 'Memberi amaran kepada seorang lantikan'); return r.ok ? { ok: true, mesej: a === 'jumpa' ? 'Perbincangan berjalan baik. Setia +10.' : 'Dia berhenti membuat hal. Setia −5.' } : gagal(r);
  }
  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.pys) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S().loadPlayer(), ev = [], x, r, l, z; if (!p || p.tamat || !p.pys) { return { peristiwa: ev }; } x = X(p); if (x.akhir === idx(p)) { return { peristiwa: ev }; } x.akhir = idx(p); r = (o && o.rng) || S().rngBerbenih([p.id, 'pys', idx(p)].join('|')); var kes = {};
    if (x.isu) { kes = { kesetiaan: { ajk: CONFIG.ABAI.ajk }, reputasi: CONFIG.ABAI.reputasi }; ev.push({ jenis: 'penyokong', mesej: '⚠️ Anda membiarkan bantahan ' + x.isu.nama + '. Sokongan AJK −3, Reputasi −2.' }); x.isu = null; }
    l = x.l.filter(function (y) { return kem(y.setia) === 'lawan'; });
    if (l.length) { z = l[Math.floor(r() * l.length) % l.length]; if (r() < CONFIG.PALING) { z.setia = 65; ev.push({ jenis: 'penyokong', mesej: '🟢 ' + z.nama + ' kini menyokong anda.' }); } else if (r() < CONFIG.HAL) { x.isu = { nama: z.nama, i: idx(p) }; ev.push({ jenis: 'penyokong', mesej: '⚠️ ' + z.nama + ' membantah anda secara terbuka. Selesaikan dalam tab Pemilihan.' }); } }
    simpan(x, kes); return { peristiwa: ev };
  }
  function keadaan(p) { var x = X(p), z; if (!p || p.tamat || !x.l.length) { return null; } z = x.isu && x.l.filter(function (y) { return y.nama === x.isu.nama; })[0]; return { isu: z ? { nama: z.nama, setia: z.setia, cekap: z.cekap } : null, kira: x.l.reduce(function (a, y) { a[kem(y.setia)]++; return a; }, { kami: 0, tengah: 0, lawan: 0 }) }; }
  return { CONFIG: CONFIG, KEM: KEM, kem: kem, sifat: sifat, rekod: rekod, semak: semak, buat: buat, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/penyokong-ui.js */
;/* ==========================================================================
   Nusa Politik — js/penyokong-ui.js   (v17.53)
   Lencana sokongan pada senarai lantikan (js/negeri.js, js/npc-ui.js), butang tapis, dan kad "Orang yang anda lantik" (tab Pemilihan). Atribut: data-pys. Logik: js/penyokong.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikPenyokong; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-pys="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function kad(p) {
    try {
      var k = M.keadaan(p); if (!k) { return ''; } var h = '<section class="card" id="kad-penyokong"><h2 class="card__title" style="margin:0 0 4px">🤝 <span>Orang yang anda lantik</span></h2>' + ['kami', 'tengah', 'lawan'].map(function (x) { return kv(M.KEM[x].ikon + ' ' + t(M.KEM[x].nama), no(k.kira[x])); }).join('');
      if (k.isu) { h += '<div class="kjt-m"><b>⚠️ ' + no(k.isu.nama) + ' ' + t('membantah anda') + '</b><p class="note">' + t('Cekap') + ' ' + no(k.isu.cekap) + ' · ' + t('Setia') + ' ' + no(k.isu.setia) + '</p>' + op('buat:jumpa', '🗣️', t('Jumpa dan pujuk'), t('Setia +10'), no(M.CONFIG.JUMPA.ap + ' AP'), M.semak(p, 'jumpa')) + op('buat:amaran', '📋', t('Beri amaran'), t('Setia −5, bantahan berhenti'), '', M.semak(p, 'amaran')) + op('buat:gugur', '🚪', t('Gugurkan'), t('Perwakilan −2, diganti penyokong anda'), '', M.semak(p, 'gugur')) + '</div>'; }
      return h + '</section>';
    } catch (e) { return ''; }
  }
  /** Pilih calon pada setiap senarai dalam kad yang sama. */
  function tapis(b, cara) {
    var k = b.closest('.ng-senarai'), guna = {}; if (!k) { return; }
    k.querySelectorAll('select[data-ngp]').forEach(function (s, n) {
      if (s.value === '__langkau') { return; } var l = [].slice.call(s.options).filter(function (o) { return o.hasAttribute('data-s') && !guna[s.options.length + o.value]; }), mode = cara === 'imbang' ? (n % 2 ? 'cekap' : 'kami') : cara;
      l.sort(function (a, c) { var f = mode === 'kami' ? 'data-s' : 'data-c'; return Number(c.getAttribute(f)) - Number(a.getAttribute(f)); }); if (l[0]) { s.value = l[0].value; if (/^ajk/.test(s.getAttribute('data-ngp'))) { guna[s.options.length + l[0].value] = 1; } s.dispatchEvent(new Event('change', { bubbles: true })); }
    });
    k.querySelectorAll('[data-pys]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-pys]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-pys').split(':'); if (x[0] === 'tapis') { tapis(b, x[1]); } else { lapor(M.buat(x[1])); } });
  W.NusaPenyokongUI = { kad: kad };
})(window);
/* js/titik-balik.js */
;/* ==========================================================================
   Nusa Politik — js/titik-balik.js   (v17.52)
   Baris 354 (mockup v18-simpanan dipersetujui): "Main semula" selepas watak meninggal dunia.
     Titik balik disimpan secara automatik setiap 60 bulan permainan (dipanggil sebelum bulan dimajukan, js/app.js); dua titik terakhir bagi setiap watak.
     Main semula memuatkan titik itu ke slot kosong sebagai watak berasingan dengan lencana "Main semula"; watak asal tidak diubah.
   Simpanan: localStorage 'nusa_titik' = { kunciWatak: [{ i, k }] } (k = kod NUSA2 mampat). Titik dibuang dahulu jika storan hampir penuh.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikTitikBalik = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function SL() { return modul('MyPolitikSlot', 'slot.js'); }
  var KUNCI = 'nusa_titik', JARAK = 60, MAKS = 2, HAD = 3600000;
  function ls() { try { return root.localStorage || null; } catch (e) { return null; } }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function baca() { try { var r = JSON.parse(ls().getItem(KUNCI) || '{}'); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } }
  function saiz() { var s = ls(), n = 0; for (var i = 0; i < s.length; i++) { var k = s.key(i); n += k.length + (s.getItem(k) || '').length; } return n; }
  /** Kunci semua watak yang masih ada dalam slot. */
  function hidup() { var L = SL(), o = {}; for (var n = 1; n <= L.MAKS; n++) { try { var p = JSON.parse(ls().getItem(n === L.aktif() ? 'myPolitik_player' : L.kunci(n, 'player')) || 'null'); if (p) { o[L.kunciWatak(p)] = 1; } } catch (e) { /* abai */ } } return o; }
  /** Simpan titik jika sudah 60 bulan sejak titik terakhir. Pulang true jika disimpan. */
  function semak() {
    try {
      var p = S().loadPlayer(), L = SL(), k = p && L.kunciWatak(p), r, l, ada, o; if (!p || p.tamat || !k || p.latihan) { return false; } r = baca(); l = Array.isArray(r[k]) ? r[k] : [];
      if (l.length && idx(p) - l[l.length - 1].i < JARAK && idx(p) >= l[l.length - 1].i) { return false; }
      o = L.eksport(); if (!o) { return false; } l = l.filter(function (z) { return z.i < idx(p); }).concat([{ i: idx(p), k: L.kod(o) }]).slice(-MAKS); ada = hidup(); Object.keys(r).forEach(function (x) { if (!ada[x]) { delete r[x]; } }); r[k] = l;
      var lama = (ls().getItem(KUNCI) || '').length, t = JSON.stringify(r); if (saiz() - lama + t.length > HAD) { r[k] = l.slice(-1); t = JSON.stringify(r); if (saiz() - lama + t.length > HAD) { return false; } } ls().setItem(KUNCI, t); return true;
    } catch (e) { return false; }
  }
  /** Titik bagi watak p, terbaharu dahulu: [{ i, tahun, bulan, undur (bulan) }]. */
  function senarai(p) { var l = p ? baca()[SL().kunciWatak(p)] : null, ini = p ? idx(p) : 0; return (Array.isArray(l) ? l : []).filter(function (z) { return z.i < ini; }).map(function (z) { return { i: z.i, tahun: Math.floor((z.i - 1) / 12), bulan: (z.i - 1) % 12 + 1, undur: ini - z.i }; }).reverse(); }
  function boleh(p) { return !!(p && p.tamat && p.tamat.sebab === 'meninggal' && senarai(p).length); }
  /** Muatkan titik i ke slot kosong. Pulang { ok, slot } atau { ok:false, ralat }. */
  function mula(i) {
    var p = S().loadPlayer(), L = SL(), z, u, q, r; if (!boleh(p)) { return { ok: false, ralat: 'Tiada titik balik.' }; } z = (baca()[L.kunciWatak(p)] || []).filter(function (y) { return y.i === Number(i); })[0]; if (!z) { return { ok: false, ralat: 'Tiada titik balik.' }; }
    u = L.urai(z.k); if (!u.ok) { return u; } q = u.data.player; q.semula = (Number(p.semula) || 0) + 1; q.dicipta = new Date().toISOString(); r = L.pasangPantas(u.data); return r.ok ? { ok: true, slot: r.slot } : { ok: false, ralat: r.penuh ? 'Semua slot penuh. Padam satu watak dahulu.' : r.ralat };
  }
  return { JARAK: JARAK, MAKS: MAKS, KUNCI: KUNCI, semak: semak, senarai: senarai, boleh: boleh, mula: mula };
});
/* js/titik-balik-ui.js */
;/* ==========================================================================
   Nusa Politik — js/titik-balik-ui.js   (v17.52)
   Kad "Main semula" dalam Rumusan Kerjaya selepas watak meninggal dunia. Atribut: data-ttk. Logik: js/titik-balik.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikTitikBalik, S = W.MyPolitikSave; if (!D || !M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function t(s) { return '<span>' + s + '</span>'; }
  function undur(b) { var y = Math.floor(b / 12), m = b % 12; return (y ? t('Undur ' + y + ' tahun') : '') + (m ? (y ? ' ' : '') + t((y ? '' : 'Undur ') + m + ' bulan') : ''); }
  function kad(p) { return !M.boleh(p) ? '' : '<div class="ttk-kad"><h2 class="legasi__sub">🔁 ' + t('Main semula') + '</h2><p class="note">' + t('Kembali ke satu titik sebelum watak meninggal dunia. Ia disimpan dalam slot baharu, dan watak ini tidak berubah.') + '</p>' + M.senarai(p).map(function (z) { return '<button type="button" class="pdk-o" data-ttk="' + z.i + '"><i aria-hidden="true">🔁</i><span><b data-i18n-skip>' + z.bulan + '/' + z.tahun + '</b><small>' + undur(z.undur) + '</small></span></button>'; }).join('') + '<p class="note">' + t('Atau sambung sebagai waris di bawah.') + '</p></div>'; }
  function pasang(l, p) { try { var h = kad(p), k = l.querySelector('.legasi__kepala'); if (h && k) { k.insertAdjacentHTML('afterend', h); } } catch (e) { /* abaikan */ } }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-ttk]') : null; if (!b) { return; }
    if (U().modal && !(await U().modal({ tajuk: '🔁 Main semula?', isi: '<p>' + t('Watak baharu dalam slot kosong akan membawa lencana Main semula.') + '</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Main semula', nilai: true, kelas: 'btn--gold' }] }))) { return; }
    var r = M.mula(b.getAttribute('data-ttk')), a = r.ok ? W.MyPolitikSlot.aktifkan(r.slot) : r; if (!a.ok) { if (U().toast) { U().toast(a.ralat, 'ralat'); } return; } W.location.reload();
  });
  W.NusaTitikBalikUI = { pasang: pasang, kad: kad };
})(window);
/* js/siaran.js */
;/* ==========================================================================
   Nusa Politik — js/siaran.js   (v17.51)
   Baris 265 dan 358 (mockup v18-siaran-animasi dipersetujui). Paparan 2D sahaja (SVG dan CSS, tiada muat turun); tiada kesan kepada permainan.
     1. live(): wartawan dan pemain bergerak dalam modal Sidang Media (js/media-ui.js), bilangan penonton dan reaksi ikut jawapan.
     2. penamaan(): Hari Penamaan Calon PRU dan PRK: serah borang, berjalan bersama penyokong (js/pru-ui.js). Setiap babak 6 saat, boleh dilangkau.
     3. detik(): menang, kalah tipis (beza 10 mata peratus atau kurang) dan kalah besar bagi PRU, PRK dan pemilihan parti (js/pru-ui.js, js/app.js).
     4. Tetapan Animasi dalam Menu: penuh, penting (detik keputusan sahaja) atau tutup. Tutup turut mematikan babak 3D (kunci nusa-gelaran-3d).
   Peranti yang meminta kurang gerakan: babak tidak dimainkan. Ujian automatik: hanya jika W.__UJI_SIARAN__.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave, A = W.MyPolitikAvatar, KUNCI = 'nusa-animasi', MASA = 6000, TIPIS = 10; if (!D || !S || !A) { return; }
  var el = null, lepas = null, jam = null, penonton = 0, lalu = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function mod() { try { var v = W.localStorage.getItem(KUNCI); return v === 'penting' || v === 'tutup' ? v : 'penuh'; } catch (e) { return 'penuh'; } }
  function setMod(v) { try { if (v === 'penuh') { W.localStorage.removeItem(KUNCI); } else { W.localStorage.setItem(KUNCI, v); } if (v === 'tutup') { W.localStorage.setItem('nusa-gelaran-3d', '0'); } else { W.localStorage.removeItem('nusa-gelaran-3d'); } } catch (e) { /* abai */ } }
  function kurangGerak() { try { return W.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function boleh(penting) { var m = mod(); return !el && m !== 'tutup' && (m === 'penuh' || penting) && !kurangGerak() && !(W.navigator.webdriver && !W.__UJI_SIARAN__); }

  /* ---------- Orang ---------- */
  /** Kandungan avatar tanpa latar: mata boleh berkelip, mulut boleh bergerak. Pulang { isi, baju, kulit }. */
  function orang(kod, parti, cakap) {
    var s = A.svg(kod, parti ? { parti: parti } : {}), i = s.indexOf('<g clip-path'), isi = s.slice(s.indexOf('>', i) + 1, s.lastIndexOf('</g>')), bj = /d="M6 96 C8 76[^"]*" fill="(#[0-9A-Fa-f]{3,6})"/.exec(isi), kl = /<rect x="42" y="56"[^>]*fill="(#[0-9A-Fa-f]{3,6})"/.exec(isi) || /<ellipse cx="48" cy="4[5-8][\d.]*" rx="1[0-5][\d.]*" ry="1[5-8][\d.]*" fill="(#E[0-9A-Fa-f]{5}|#F[0-9A-Fa-f]{5}|#D[0-9A-Fa-f]{5}|#C[0-9A-Fa-f]{5})"/.exec(isi);
    isi = isi.replace(/<ellipse cx="(4[23][\d.]*|5[34][\d.]*)" cy="(4[56][\d.]*)" rx="2"[^>]*\/><circle[^>]*\/>/g, function (m, x, y) { return '<g class="sr-mata" style="transform-origin:' + x + 'px ' + y + 'px">' + m + '</g>'; });
    return { isi: isi + '<ellipse class="sr-mulut' + (cakap ? ' sr-mulut--' + cakap : '') + '" cx="48" cy="57.4" rx="3.9" ry="2.7" fill="#5B1A1A"/>', baju: bj ? bj[1] : '#2F3E5C', kulit: kl ? kl[1] : '#D9A97E' };
  }
  function saya(p, cakap) { var a = A.untuk(p), kod = a.kod === 'veteran' && p.demografik && p.demografik.jantina === 'Perempuan' ? 'veteran_p' : a.kod; return orang(kod, a.parti || p.parti, cakap); }
  function letak(o, x, y, s, kls, gaya, badan) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="' + (kls || '') + '"' + (gaya ? ' style="' + gaya + '"' : '') + '>' + (badan ? '<path d="M6 95h84v90H6z" fill="' + o.baju + '"/>' : '') + o.isi + '</g></g>'; }
  function lengan(d, o, tebal, hx, hy, r) { return '<path d="' + d + '" fill="none" stroke="#111" stroke-opacity=".22" stroke-width="' + (tebal + 4) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + o.baju + '" stroke-width="' + tebal + '" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' + hx + '" cy="' + hy + '" r="' + r + '" fill="' + o.kulit + '"/>'; }
  function bendera(p, x, y, s, lewat) { var P = W.MyPolitikParti, i = P && P.info && !p.mulaBebas ? P.info(p.parti) : null; return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="sr-bendera" style="animation-delay:-' + lewat + 's"><path d="M0 0V110" stroke="#5A4128" stroke-width="4" stroke-linecap="round"/><path d="M2 2h54v36H2z" fill="#fff" stroke="#111" stroke-width="1.5"/>' + (i && i.logo ? '<image href="' + esc(i.logo) + '" x="14" y="5" width="30" height="30" preserveAspectRatio="xMidYMid meet"/>' : '<circle cx="29" cy="20" r="10" fill="#6B7387"/>') + '</g></g>'; }
  function belakang(x, y, s, w, lewat) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="sr-angguk" style="animation-delay:-' + lewat + 's"><path d="M-34 90C-34 52-16 44 0 44S34 52 34 90Z" fill="' + w + '"/><circle cx="0" cy="24" r="19" fill="#1B1A1D"/></g></g>'; }
  function penyokong(p, i) { var k = ['pemuda', 'wanita', 'biasa', 'veteran', 'pemuda', 'wanita'][i % 6], a = A.untuk(Object.assign({}, p, { avatar: k })); return orang(a.kod, a.parti || p.parti); }
  function ramai(p, n, x, jarak, y, s) { var h = ''; for (var i = 0; i < n; i++) { h += letak(penyokong(p, i), x + i * jarak, y + (i % 2) * 10, s, 'sr-angguk', 'animation-delay:-' + (i * 0.23).toFixed(2) + 's', true); } return h; }

  /* ---------- Babak ---------- */
  var KERTAS = '<g class="sr-borang"><rect x="0" y="0" width="52" height="66" rx="3" fill="#fff" stroke="#111" stroke-width="2"/><path d="M9 14h34M9 25h34M9 36h24" stroke="#8A8F9C" stroke-width="3"/><path class="sr-cop" d="M30 50l6 7 12-15" fill="none" stroke="#0E7A3E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>';
  var BABAK = {
    borang: { tajuk: 'Hari Penamaan Calon', nota: 'Anda menyerahkan borang pencalonan.', latar: '#F1E4C6', lukis: function (p) {
      var a = saya(p), b = orang('biasa', 'BEBAS', 'dua');
      return '<rect width="360" height="640" fill="#F1E4C6"/><path d="M0 120h360v10H0z" fill="#D9C59A"/><g fill="#BFE0EE" stroke="#8C7446" stroke-width="5"><rect x="48" y="160" width="74" height="92"/><rect x="238" y="160" width="74" height="92"/></g><circle cx="180" cy="190" r="26" fill="#fff" stroke="#111" stroke-width="4"/><path d="M180 190V174M180 190l11 7" stroke="#111" stroke-width="4" stroke-linecap="round"/>' +
        letak(a, 22, 268, 1.7, 'sr-angguk') + letak(b, 178, 262, 1.7, 'sr-angguk', 'animation-delay:-.6s') + '<path d="M0 424h360v216H0z" fill="#8A5A34"/><path d="M0 424h360v16H0z" fill="#B47B4C"/><path d="M40 480h120v110H40zM200 480h120v110H200z" fill="none" stroke="#6E4526" stroke-width="5"/>' +
        '<g class="sr-hulur">' + lengan('M62 418 Q92 440 128 424', a, 24, 138, 420, 12) + '</g><g class="sr-terima">' + lengan('M300 418 Q270 440 236 424', b, 24, 226, 420, 12) + '</g><g transform="translate(132 366)">' + KERTAS + '</g>';
    } },
    jalan: { tajuk: 'Perarakan penyokong', nota: 'Penyokong mengiringi anda ke pusat penamaan.', latar: '#A9DCF0', lukis: function (p) {
      var a = saya(p, 'terus'), k = '', w = ['#F2B705', '#D8553A', '#3C8D7C', '#F3E6C8']; for (var i = 0; i < 8; i++) { k += '<g transform="translate(' + i * 100 + ' 0)"><path d="M0 190h96v170H0z" fill="' + w[i % 4] + '" stroke="#111" stroke-width="2"/><path d="M-3 180h102v16H-3z" fill="#7A3B2A"/><path d="M14 216h26v40H14zM56 216h26v40H56z" fill="#fff" stroke="#111" stroke-width="2"/><path d="M12 290h72v70H12z" fill="#4B3A2A"/></g>'; }
      return '<rect width="360" height="640" fill="#A9DCF0"/><circle cx="290" cy="110" r="34" fill="#FFE45C"/><g class="sr-kedai">' + k + '</g><path d="M0 360h360v280H0z" fill="#8D939E"/><path class="sr-garis" d="M-80 470H440" stroke="#fff" stroke-width="7" stroke-dasharray="40 40"/>' +
        bendera(p, 44, 200, 1.1, 0.2) + bendera(p, 262, 190, 1.1, 0.7) + ramai(p, 4, 6, 84, 286, 1) + letak(a, 90, 282, 1.9, 'sr-jalan', '', true) + belakang(60, 440, 1.5, '#33405E', 0) + belakang(180, 462, 1.6, '#7B2230', 0.4) + belakang(300, 440, 1.5, '#2C6B58', 0.8) + '<path d="M0 570h360v70H0z" fill="#33405E"/>';
    } },
    menang: { tajuk: 'Anda menang!', nota: 'Penyokong menjulang anda.', latar: '#1D2340', lukis: function (p) {
      var a = saya(p, 'terus'), c = '', w = ['#FFE45C', '#F2555A', '#4CC38A', '#5AB0F2', '#fff']; for (var i = 0; i < 26; i++) { c += '<rect class="sr-hujan" x="' + (i * 53 % 350) + '" y="-20" width="8" height="13" fill="' + w[i % 5] + '" style="animation-delay:-' + (i * 0.37 % 3).toFixed(2) + 's"/>'; }
      var tg = ''; [20, 74, 286, 338].forEach(function (x, j) { tg += '<g class="sr-angguk" style="animation-delay:-' + j * 0.2 + 's"><path d="M' + x + ' 520V' + (430 - j % 2 * 18) + '" stroke="' + ['#33405E', '#7B2230', '#2C6B58', '#B8860B'][j] + '" stroke-width="20" stroke-linecap="round"/><circle cx="' + x + '" cy="' + (418 - j % 2 * 18) + '" r="12" fill="#D9A97E"/></g>'; });
      return '<rect width="360" height="640" fill="#1D2340"/><path d="M40 0L150 420H0V60z" fill="#FFF3B0" opacity=".16"/><path d="M320 0L210 420H360V60z" fill="#FFF3B0" opacity=".16"/>' + bendera(p, 46, 210, 1.2, 0.1) + bendera(p, 254, 200, 1.2, 0.6) +
        '<g class="sr-julang">' + lengan('M122 424 Q48 340 82 238', a, 30, 84, 222, 16) + lengan('M238 424 Q312 340 278 238', a, 30, 276, 222, 16) + letak(a, 78, 236, 2.12, '') + '<path d="M90 430h180v90H90z" fill="' + a.baju + '"/></g>' + tg + ramai(p, 4, -4, 88, 448, 1.08) + belakang(50, 520, 1.5, '#33405E', 0) + belakang(180, 535, 1.6, '#7B2230', 0.4) + belakang(310, 520, 1.5, '#2C6B58', 0.8) + c;
    } },
    tipis: { tajuk: 'Kalah tipis', nota: 'Anda bersalam dengan lawan dan menerima keputusan.', latar: '#DCE6EE', lukis: function (p) {
      var a = saya(p), b = orang(p.demografik && p.demografik.jantina === 'Perempuan' ? 'wanita' : 'biasa', 'BEBAS');
      return '<rect width="360" height="640" fill="#DCE6EE"/><path d="M0 130h360v250H0z" fill="#B9CBD8"/><path d="M0 130q45 40 90 0t90 0 90 0 90 0v-20H0z" fill="#8FA9BC"/><path d="M0 430h360v210H0z" fill="#7C8C99"/>' +
        letak(a, 8, 268, 1.75, 'sr-angguk') + letak(b, 184, 268, 1.75, 'sr-angguk', 'animation-delay:-.5s') + '<path d="M19 434h147v206H19z" fill="' + a.baju + '"/><path d="M194 434h148v206H194z" fill="' + b.baju + '"/>' +
        '<g class="sr-salam">' + lengan('M64 452 Q92 500 158 478', a, 30, 172, 474, 16) + lengan('M296 452 Q268 500 202 478', b, 30, 190, 476, 16) + '</g>';
    } },
    besar: { tajuk: 'Kalah', nota: 'Anda memberi ucapan ringkas dan berterima kasih kepada penyokong.', latar: '#3B4256', lukis: function (p) {
      var a = saya(p, 'terus');
      return '<rect width="360" height="640" fill="#3B4256"/><path d="M180 60L320 470H40z" fill="#fff" opacity=".1"/>' + letak(a, 76, 246, 2.16, 'sr-tunduk') + '<path d="M84 424h192l-14 216H98z" fill="#8A5A34" stroke="#111" stroke-width="3"/><path d="M74 410h212v22H74z" fill="#B47B4C" stroke="#111" stroke-width="3"/><path d="M138 412Q138 400 158 398M222 412Q222 400 202 398" fill="none" stroke="#111" stroke-width="4"/><circle cx="162" cy="398" r="7" fill="#111"/><circle cx="198" cy="398" r="7" fill="#111"/>' +
        belakang(40, 520, 1.5, '#2A3044', 0) + belakang(326, 526, 1.5, '#2A3044', 0.7);
    } }
  };
  function tutup() { clearTimeout(jam); if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka'); var f = lepas; lepas = null; if (f) { f(true); } }
  /** Mainkan senarai babak satu demi satu. tambah = teks kecil (contoh nama kerusi). */
  function main(l, tambah) {
    var p = S.loadPlayer(); if (!p || el) { return Promise.resolve(false); }
    return new Promise(function (ok) {
      var i = -1; lepas = ok; el = D.createElement('div'); el.className = 'sr'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); D.body.appendChild(el); D.body.classList.add('u3-buka');
      function terus() { clearTimeout(jam); i++; if (!el) { return; } if (i >= l.length) { tutup(); return; } var b = BABAK[l[i]]; el.setAttribute('aria-label', b.tajuk); el.style.background = b.latar;
        el.innerHTML = '<div class="sr-pentas" data-babak="' + l[i] + '"><svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + b.lukis(p) + '</svg></div><div class="sr-kad"><h2>' + t(b.tajuk) + '</h2><p>' + t(b.nota) + (tambah ? ' ' + no(tambah) : '') + '</p><i class="sr-masa"><u></u></i><button type="button" class="btn btn--gold" data-sr="langkau">⏭️ ' + t('Langkau') + '</button></div>';
        var k = el.querySelector('[data-sr]'); if (k) { k.focus({ preventScroll: true }); } jam = setTimeout(terus, MASA); }
      terus();
    });
  }
  function penamaan(cara, tempat) { return boleh(false) ? main(cara === 'arak' ? ['borang', 'jalan'] : ['borang'], tempat) : Promise.resolve(false); }
  /** k = { menang, beza (mata peratus), tempat }. */
  function jenis(k) { return k.menang ? 'menang' : Math.abs(Number(k.beza) || 0) <= TIPIS ? 'tipis' : 'besar'; }
  function detik(k) { return boleh(true) ? main([jenis(k)], k.tempat) : Promise.resolve(false); }
  function detikParti(k) { var j = k && Array.isArray(k.jadual) ? k.jadual : [], jum = j.reduce(function (a, z) { return a + (Number(z.undi) || 0); }, 0) || 1, s = j.filter(function (z) { return z.pemain; })[0], o = j.filter(function (z) { return !z.pemain; }).reduce(function (a, z) { return Math.max(a, Number(z.undi) || 0); }, 0); return detik({ menang: !!k.menang, beza: s ? (o - (Number(s.undi) || 0)) / jum * 100 : 100, tempat: k.jawatan }); }

  /* ---------- Siaran langsung ---------- */
  var REAKSI = { berfakta: { ikon: '❤️', f: 1.12, l: ['Jawapan jelas dan ada angka.', 'Inilah pemimpin yang kami mahu.'] }, populis: { ikon: '🔥', f: 1.3, l: ['Padu! Teruskan bersuara.', 'Terlalu lantang, tetapi betul.'] }, serang: { ikon: '😡', f: 1.25, l: ['Jawab soalan, jangan serang orang.', 'Pembangkang pasti membalas.'] }, diam: { ikon: '😐', f: 0.72, l: ['Kenapa mengelak?', 'Saya tutup siaran dahulu.'] } };
  function mula(p) { lalu = null; penonton = Math.round(1200 + Math.min(9000, (Number(p.ip) || 0) * 6) + (Number(p.reputasi) || 50) * 20); }
  function jawab(id) { var r = REAKSI[id]; if (!r) { return; } penonton = Math.max(60, Math.round(penonton * (r.f + (Math.random() - 0.5) * 0.08))); lalu = id; }
  function petak(o, w1, w2, nama, kls, tangan) { return '<figure class="sr-petak ' + kls + '"><svg viewBox="0 0 96 96" aria-hidden="true"><path d="M0 0h96v96H0z" fill="' + w1 + '"/><path d="M0 62h96v34H0z" fill="' + w2 + '"/><g class="sr-angguk-' + kls + '">' + o.isi + '</g>' + tangan + '</svg><figcaption>' + nama + '</figcaption></figure>'; }
  function live(p) {
    if (mod() !== 'penuh') { return ''; } if (!penonton) { mula(p); } var w = orang('wanita', 'BEBAS', 'tanya'), a = saya(p), r = lalu ? REAKSI[lalu] : null, h = '';
    if (r) { for (var i = 0; i < 6; i++) { h += '<i style="left:' + (8 + i * 15) + '%;animation-delay:' + (i * 0.18).toFixed(2) + 's">' + r.ikon + '</i>'; } }
    return '<div class="sr-live"><div class="sr-atas"><b>🔴 ' + t('Siaran langsung') + '</b><span>👁️ ' + no(penonton.toLocaleString('en')) + ' ' + t('menonton') + '</span></div><div class="sr-dua">' +
      petak(w, '#D8E7F3', '#9DB8CC', t('Wartawan'), 'w', '<g class="sr-mik"><path d="M70 96L62 78" stroke="' + w.baju + '" stroke-width="11" stroke-linecap="round"/><path d="M62 82L58 68" stroke="#222" stroke-width="4" stroke-linecap="round"/><circle cx="57.4" cy="66" r="4.4" fill="#C8102E"/><circle cx="62" cy="79" r="5" fill="' + w.kulit + '"/></g>') +
      petak(a, '#F6E7C2', '#D9BE86', t('Anda'), 'a', '<g class="sr-tangan"><path d="M18 98L27 85" stroke="' + a.baju + '" stroke-width="11" stroke-linecap="round"/><circle cx="28" cy="83" r="5" fill="' + a.kulit + '"/></g>') + (r ? '<div class="sr-naik" aria-hidden="true">' + h + '</div>' : '') + '</div>' +
      (r ? '<div class="sr-komen">' + r.l.map(function (z, n) { return '<p>' + r.ikon + ' ' + no(['@rakyat_biasa', '@anak_pekan', '@kopi_pagi', '@suara_jiran'][(penonton + n) % 4]) + ' ' + t(z) + '</p>'; }).join('') + '</div>' : '') + '</div>';
  }
  function tamat() { penonton = 0; lalu = null; }

  /* ---------- Tetapan ---------- */
  function pilihan() { var m = mod(); return '<h3 class="menu-sub">' + t('Animasi') + '</h3><div class="sr-set" role="group" aria-label="Animasi">' + [['penuh', '✅', 'Penuh'], ['penting', '🔸', 'Saat penting sahaja'], ['tutup', '⛔', 'Tutup']].map(function (z) { return '<button type="button" data-sr="mod:' + z[0] + '" aria-pressed="' + (m === z[0]) + '">' + z[1] + ' ' + t(z[2]) + '</button>'; }).join('') + '</div>'; }
  function isiMenu() { var s = D.getElementById('menu-animasi'); if (s) { s.innerHTML = pilihan(); } }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-sr]') : null; if (!b) { return; } var x = b.getAttribute('data-sr').split(':'); if (x[0] === 'langkau') { tutup(); } else if (x[0] === 'mod') { setMod(x[1]); isiMenu(); } });
  D.addEventListener('keydown', function (ev) { if (el && ev.key === 'Escape') { ev.stopPropagation(); tutup(); } }, true);
  var st = D.createElement('style');
  st.textContent = '.sr{position:fixed;inset:0;z-index:430;display:grid;place-items:center;overflow:hidden}.sr-pentas{position:absolute;inset:0;margin:auto;max-width:calc(100vh*.66);overflow:hidden}.sr-pentas svg{display:block;width:100%;height:100%}' +
    '.sr-kad{position:absolute;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));max-width:440px;margin:auto;background:#fffdf3;color:#111;border:3px solid #111;border-radius:14px;padding:12px 14px;box-shadow:4px 4px 0 #111}.sr-kad h2{margin:0;font-size:1.2rem;color:#111}.sr-kad p{margin:4px 0 8px;font-size:.94rem;color:#111}.sr-kad .btn{width:100%}.sr-masa{display:block;height:6px;border-radius:6px;background:#ddd;overflow:hidden;margin-bottom:10px}.sr-masa u{display:block;height:100%;background:#c8102e;animation:srmasa 6s linear both;transform-origin:left}@keyframes srmasa{from{transform:scaleX(0)}}' +
    '.sr-mata{animation:srkelip 3.4s infinite}@keyframes srkelip{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}.sr-mulut{transform-origin:48px 57.4px;transform:scaleY(0)}.sr-mulut--terus{animation:srcakap .34s infinite alternate}.sr-mulut--dua{animation:srcakap .34s 2s 8 alternate}.sr-mulut--tanya{animation:srcakap .32s 14 alternate}@keyframes srcakap{from{transform:scaleY(.1)}to{transform:scaleY(1)}}' +
    '.sr-angguk{animation:srangguk 1.3s infinite alternate ease-in-out}@keyframes srangguk{from{transform:translateY(0)}to{transform:translateY(-3px)}}.sr-jalan{animation:srjalan .42s infinite alternate ease-in-out}@keyframes srjalan{from{transform:translate(-1px,0) rotate(-1deg)}to{transform:translate(1px,-4px) rotate(1deg)}}.sr-julang{animation:srjulang .6s infinite alternate ease-in-out}@keyframes srjulang{from{transform:translateY(10px)}to{transform:translateY(-14px)}}.sr-tunduk{animation:srtunduk 2.4s infinite alternate ease-in-out}@keyframes srtunduk{to{transform:translateY(3px)}}' +
    '.sr-bendera{transform-origin:0 110px;animation:srbend 1s infinite alternate ease-in-out}@keyframes srbend{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}.sr-kedai{animation:srkedai 6s linear both}@keyframes srkedai{to{transform:translateX(-400px)}}.sr-garis{animation:srgaris .8s linear infinite}@keyframes srgaris{to{transform:translateX(-80px)}}.sr-hujan{animation:srhujan 3s linear infinite}@keyframes srhujan{to{transform:translateY(700px) rotate(540deg)}}' +
    '.sr-hulur{animation:srhulur 6s both}@keyframes srhulur{0%{transform:translateX(-24px)}25%,55%{transform:translateX(0)}80%,100%{transform:translateX(-24px)}}.sr-terima{animation:srterima 6s both}@keyframes srterima{0%,20%{transform:translateX(24px)}40%,55%{transform:translateX(0)}80%,100%{transform:translateX(18px)}}.sr-borang{animation:srborang 6s both}@keyframes srborang{0%{transform:translateX(-24px)}25%,52%{transform:translateX(0)}80%,100%{transform:translateX(52px)}}.sr-cop{stroke-dasharray:40;stroke-dashoffset:40;animation:srcop .4s 4.6s forwards}@keyframes srcop{to{stroke-dashoffset:0}}.sr-salam{animation:srsalam .5s infinite alternate ease-in-out}@keyframes srsalam{from{transform:translateY(-5px)}to{transform:translateY(6px)}}' +
    '.sr-live{border:2px solid #111;border-radius:12px;overflow:hidden;background:#15171d;margin:0 0 10px}.sr-atas{display:flex;justify-content:space-between;gap:8px;padding:7px 11px;color:#fff;font-size:.86rem}.sr-atas *{color:#fff}.sr-dua{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:2px}.sr-petak{margin:0;position:relative}.sr-petak svg{display:block;width:100%;height:auto;max-height:190px}.sr-petak figcaption{position:absolute;left:6px;bottom:6px;background:#111;color:#fff;border-radius:6px;padding:2px 8px;font-size:.78rem;font-weight:700}.sr-petak figcaption *{color:#fff}' +
    '.sr-angguk-a{animation:srangguk 1.1s infinite alternate ease-in-out}.sr-angguk-w{animation:srangguk 1.9s infinite alternate ease-in-out}.sr-mik{transform-origin:70px 96px;animation:srmik 1.6s infinite alternate ease-in-out}@keyframes srmik{from{transform:rotate(-2deg)}to{transform:rotate(4deg)}}.sr-tangan{animation:srtangan 2.2s infinite alternate ease-in-out}@keyframes srtangan{from{transform:translateY(5px)}to{transform:translateY(-3px)}}' +
    '.sr-naik{position:absolute;inset:0;pointer-events:none;overflow:hidden}.sr-naik i{position:absolute;bottom:0;font-style:normal;font-size:1.5rem;opacity:0;animation:srnaik 2s ease-out both}@keyframes srnaik{0%{opacity:0;transform:translateY(20px)}20%{opacity:1}100%{opacity:0;transform:translateY(-150px)}}.sr-komen{background:#fffdf3;padding:6px 11px}.sr-komen p{margin:3px 0;font-size:.86rem;color:#111}.sr-komen p *{color:#111}' +
    '.sr-set{display:grid;gap:8px;margin:8px 0 12px}.sr-set button{min-height:46px;text-align:left;padding:8px 14px;border:2px solid #111;border-radius:11px;background:#fff;color:#111;font:inherit;font-weight:700;cursor:pointer}.sr-set button *{color:#111}.sr-set button[aria-pressed="true"]{background:#fff3b0;box-shadow:3px 3px 0 #111}' +
    '@media (prefers-reduced-motion:reduce){.sr-live *{animation:none!important}.sr-naik{display:none}}';
  D.head.appendChild(st); isiMenu();
  W.NusaSiaran = { mod: mod, setMod: setMod, boleh: boleh, main: main, penamaan: penamaan, detik: detik, detikParti: detikParti, jenis: jenis, live: live, mula: mula, jawab: jawab, tamat: tamat, BABAK: BABAK, REAKSI: REAKSI, orang: orang };
})(window);
/* js/pejabat-tinggi.js */
;/* ==========================================================================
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
/* js/pejabat-tinggi-ui.js */
;/* ==========================================================================
   Nusa Politik — js/pejabat-tinggi-ui.js   (v17.50)
   Kad "Pejabat pemimpin" (PM, TPM, MB, KM, Premier) dan "Tugas bulan ini" (EXCO, Menteri) dalam Tindakan › Kerajaan. Atribut: data-ptg. Logik: js/pejabat-tinggi.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikPejabatTinggi; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-ptg="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function blok(h) { return '<div class="kjt-m">' + h + '</div>'; }
  function kad(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG, h = '', W1 = { pk: ['🧑‍💼', 'Pegawai khas'], kw: ['🧮', 'Pegawai kewangan'] }; if (!k) { return ''; }
      if (k.pemimpin && k.nas) {
        h += '<section class="card" id="kad-pejabat-pemimpin"><h2 class="card__title" style="margin:0 0 4px">🏛️ <span>Pejabat pemimpin</span></h2>';
        h += blok('<b>' + k.nas.projek.ikon + ' ' + t('Nasihat projek') + ': ' + t(k.nas.projek.nama) + '</b>' + k.nas.l.map(function (z) { return '<div class="kv"><span>' + W1[z.w][0] + ' ' + t(W1[z.w][1]) + ' ' + no(z.nama) + '<br><small>' + t(z.sebab) + '</small></span><b>' + t(z.ya ? 'Teruskan' : 'Tangguh') + '</b></div>'; }).join('') + '<p class="note">' + t('Setiap nasihat tepat kira-kira 75%.') + '</p>' +
          (k.nas.buat ? kv(t('Keputusan anda'), t(k.nas.buat === 'ya' ? 'Teruskan' : 'Tangguh')) : op('nas:ya', '👍', t('Teruskan projek'), t('Hasil diketahui bulan depan'), no(C.NAS.ap + ' AP'), M.semakNas(p, 'ya')) + op('nas:tidak', '✋', t('Tangguh projek'), t('Hasil diketahui bulan depan'), '', M.semakNas(p, 'tidak'))));
        h += blok('<b>🎖️ ' + t('Jadual bulan ini') + '</b><p class="note">' + t('ADC anda') + ': ' + no(k.namaAdc) + '. ' + t('Hadir acara yang disokong ADC: risiko −40%.') + '</p>' + k.adc.map(function (z) {
          var s = '<div style="margin-top:10px"><b>' + z.A.ikon + ' ' + t(z.A.nama) + '</b>' + kv(t(z.A.nota), t('Risiko') + ' ' + no(z.risiko + '%')) + kv(t('Nasihat ADC'), t(z.ya ? 'Hadir' : 'Jangan'));
          return s + (z.buat ? kv(t('Keputusan anda'), t(z.buat === 'hadir' ? (z.jadi ? 'Hadir, ada kejadian' : 'Hadir, selamat') : 'Tidak hadir')) : op('adc:' + z.i + ':hadir', '✅', t('Hadir'), t('Populariti +' + z.A.pop + ', Akar Umbi +1'), no(C.ADC.ap + ' AP'), M.semakAdc(p, z.i, 'hadir')) + op('adc:' + z.i + ':tidak', '🚫', t('Tidak hadir'), t(z.ya ? 'Akar Umbi −1' : 'Tiada kesan'), '', M.semakAdc(p, z.i, 'tidak'))) + '</div>';
        }).join('')) + '</section>';
      }
      if (k.bertugas || k.pentas) {
        h += '<section class="card" id="kad-tugas-menteri"><h2 class="card__title" style="margin:0 0 4px">📋 <span>Tugas pejabat</span></h2>';
        if (k.bertugas) { h += (k.portfolio ? '<p class="note">' + t(k.portfolio) + '</p>' : '') + kv(t('Baki tugas bulan ini'), no(k.baki)) + k.tugas.map(function (z) { return op('tugas:' + z.id, z.siap ? '✅' : z.ikon, t(z.nama), t(z.nota), no(C.TUGAS.ap + ' AP'), z.sebab); }).join(''); }
        if (k.pentas) { h += blok('<b>🌐 ' + t('Pentas antarabangsa') + '</b>' + op('ucap', '🎤', t(k.tempat), t('IP +' + C.UCAP.ip + ', Reputasi +' + C.UCAP.rep), no(C.UCAP.ap + ' AP'), k.sebabUcap) + kv(t('Ucapan setakat ini'), no(k.ucap + ' / ' + C.UCAP.gelar))); } h += '</section>';
      }
      return h;
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-ptg]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-ptg').split(':'); lapor(x[0] === 'nas' ? M.putus(x[1]) : x[0] === 'adc' ? M.acara(x[1], x[2]) : x[0] === 'tugas' ? M.tugas(x[1]) : M.ucap()); });
  W.NusaPejabatTinggiUI = { kad: kad };
})(window);
/* js/usul-tanding.js */
;/* ==========================================================================
   Nusa Politik — js/usul-tanding.js   (v17.49)
   Baris 334 (mockup v18-jawatan-dipertanding dipersetujui): mesyuarat sebelum pemilihan parti menentukan jawatan tertinggi yang dipertandingkan.
     Tiga bulan sebelum pengundian Pusat, pimpinan mencadangkan Presiden, Timbalan atau Naib Presiden tidak dipertandingkan. Undian dikira bulan berikutnya (lebih 50%).
     Semua ahli: setuju (Kedekatan Presiden +5), bantah (Akar Umbi +3, Kedekatan −8), lobi (1 AP, undi ±6%, tiga kali).
     Presiden: minta tidak dipertandingkan (2 AP) atau buka pertandingan (menang: Perwakilan +6).
     Usul lulus: penyandang menang tanpa bertanding; AJK +5, Integriti −3.
     DAP, AMANAH dan MUDA (jawatan dipilih oleh jawatankuasa), BERSAMA (undi digital semua ahli) dan parti sendiri tidak terlibat.
   State p.ust = { kunci: 'PARTI-tahun', i, usul: { kod: { sikap, lobi, lulus, n } }, pres: 'lindung'|'buka', siap, ganjar }.
   ANDAIAN: undi dan kesan ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikUsulTanding = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function E() { return modul('MyPolitikElection', 'election.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  var CONFIG = { KOD: { presiden: { ikon: '👑', p: 0.65 }, naib_presiden_kanan: { ikon: '🎖️', p: 0.4 }, timbalan_presiden: { ikon: '🥈', p: 0.5 }, naib_presiden: { ikon: '🥉', p: 0.15 } }, TANPA: /^(BERSAMA|PSENDIRI|DAP|AMANAH|MUDA)$/, AWAL: 3, ASAS: 56, RAWAK: 9, LOBI: { ap: 1, undi: 6, maks: 3 }, LINDUNG: 2, SETUJU: 5, BANTAH: { akar: 3, dekat: -8 }, LULUS: { ajk: 5, integriti: -3 }, BUKA: 6 };
  function X(p) { var x = p && p.ust, k = kunci(p); return x && x.kunci === k ? salin(x) : { kunci: k, i: 0, usul: {} }; }
  function kunci(p) { return p.parti + '-' + p.tahun; }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!(kes && kes.ap), patch: Object.assign({ ust: x }, patch || {}), log: log ? { tindakan: 'usul_tanding', nama: log, peringkat: 'pusat' } : undefined }); }
  function pegang(p, kod) { return !!J().pegang(p, kod); }
  /** Jawatan Pusat yang dipertandingkan tahun ini: [{ kod, jawatan, mula }]. */
  function jawatan(p) { if (!p || p.tamat || CONFIG.TANPA.test(p.parti) || !E().adalahTahunPemilihan(p.tahun) || (p.pro && p.pro.aktif && p.mulaBebas)) { return []; } return E().senaraiPertandingan(p).filter(function (e) { return CONFIG.KOD[e.kod] && e.jenis === 'jawatan' && e.tetingkap && e.tetingkap.mula > 1; }).map(function (e) { return { kod: e.kod, jawatan: e.jawatan, mula: e.tetingkap.mula }; }).sort(function (a, b) { var K = Object.keys(CONFIG.KOD); return K.indexOf(a.kod) - K.indexOf(b.kod); }); }
  function bulanBuka(l) { return Math.max(1, l[0].mula - CONFIG.AWAL); }
  function aktif(p) { var x = p && p.ust; return !!(x && x.kunci === kunci(p) && !x.siap && Object.keys(x.usul).length); }
  /** js/election.js: penyandang menang tanpa bertanding. */
  function tetap(p, kod) { var x = p && p.ust; return !!(x && x.siap && x.kunci === kunci(p) && x.usul[kod] && x.usul[kod].lulus); }
  function pemain(p) { return pegang(p, 'presiden'); }
  function peluang(p, x, kod) {
    var u = x.usul[kod], n = kod === 'presiden' && pemain(p) ? 22 + (Number(p.kesetiaan && p.kesetiaan.perwakilan) || 40) * 0.5 + (Number(p.reputasi) || 50) * 0.2 : CONFIG.ASAS, w = Math.min(4, (J().pangkatTertinggi(p) || 0) / 3);
    return Math.round(clamp(n + (u.sikap === 'setuju' ? 1 : u.sikap === 'bantah' ? -1 : 0) * (w + (u.lobi || 0) * CONFIG.LOBI.undi), 5, 95));
  }
  function dekat(p, n) { var N = modul('MyPolitikNegeri', 'negeri.js'); return !pemain(p) && N && N.larasDekat ? N.larasDekat(p, n) : {}; }
  function semak(p, a, kod) {
    if (!aktif(p)) { return 'Tiada usul sekarang.'; } var x = X(p), u = x.usul[kod];
    if (a === 'lindung' || a === 'buka') { return !pemain(p) ? 'Hanya Presiden parti.' : x.pres ? 'Keputusan sudah dibuat.' : a === 'lindung' ? apKurang(p, CONFIG.LINDUNG) : ''; }
    if (!u || (kod === 'presiden' && pemain(p) && a !== 'lobi')) { return 'Pilihan tidak sah.'; } if (a === 'lobi') { return !u.sikap ? 'Nyatakan pendirian dahulu.' : (u.lobi || 0) >= CONFIG.LOBI.maks ? 'Had lobi dicapai.' : apKurang(p, CONFIG.LOBI.ap); } return u.sikap ? 'Pendirian sudah dinyatakan.' : '';
  }
  function buat(a, kod) {
    var p = S().loadPlayer(), e = semak(p, a, kod), C = CONFIG, x, r, u; if (e) { return gagal(e); } x = X(p); u = x.usul[kod];
    if (a === 'buka') { x.pres = 'buka'; delete x.usul.presiden; if (!Object.keys(x.usul).length) { x.siap = true; } r = simpan(x, {}, 'Presiden membuka pertandingan'); return r.ok ? { ok: true, mesej: 'Anda membuka pertandingan Presiden. Menang: Perwakilan +' + C.BUKA + '.' } : gagal(r); }
    if (a === 'lindung') { x.pres = 'lindung'; x.usul.presiden = Object.assign(x.usul.presiden || { lobi: 0 }, { sikap: 'setuju' }); r = simpan(x, { ap: -C.LINDUNG }, 'Presiden meminta jawatan tidak dipertandingkan'); return r.ok ? { ok: true, mesej: 'Usul dihantar kepada perwakilan. Keputusan bulan depan.' } : gagal(r); }
    if (a === 'lobi') { u.lobi = (u.lobi || 0) + 1; r = simpan(x, { ap: -C.LOBI.ap }, 'Melobi perwakilan tentang usul pertandingan'); return r.ok ? { ok: true, mesej: 'Lobi berjaya: undi ke arah pendirian anda +' + C.LOBI.undi + '%.' } : gagal(r); }
    u.sikap = a; r = simpan(x, a === 'bantah' ? { kesetiaan: { akarUmbi: C.BANTAH.akar } } : {}, a === 'bantah' ? 'Membantah usul tidak dipertandingkan' : 'Menyokong usul tidak dipertandingkan', dekat(p, a === 'bantah' ? C.BANTAH.dekat : C.SETUJU));
    return r.ok ? { ok: true, mesej: a === 'bantah' ? 'Anda membantah usul. Akar Umbi +' + C.BANTAH.akar + (pemain(p) ? '.' : ', Kedekatan Presiden −8.') : 'Anda menyokong usul.' + (pemain(p) ? '' : ' Kedekatan Presiden +' + C.SETUJU + '.') } : gagal(r);
  }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], l, x, r, b; if (!p || p.tamat) { return { peristiwa: ev }; } r = (o && o.rng) || S().rngBerbenih([p.id, 'ust', idx(p)].join('|'));
    var xl = p.ust; if (xl && xl.ganjar && xl.kunci !== kunci(p)) { xl = salin(xl); delete xl.ganjar; simpan(xl); }
    if (xl && xl.kunci === kunci(p) && xl.pres === 'buka' && !xl.ganjar) { var kp = p.pemilihan && p.pemilihan.keputusan && p.pemilihan.keputusan.presiden; if (kp && kp.tahun === p.tahun) { xl = salin(xl); xl.ganjar = true; simpan(xl, kp.menang ? { kesetiaan: { perwakilan: CONFIG.BUKA } } : {}); if (kp.menang) { ev.push({ jenis: 'parti', mesej: '🥊 Anda mempertahankan jawatan Presiden dalam pertandingan terbuka. Perwakilan +' + CONFIG.BUKA + '.' }); } p = S().loadPlayer(); } }
    l = jawatan(p); if (!l.length) { return { peristiwa: ev }; } b = parseInt(p.bulan, 10); x = X(p);
    if (!x.i && b === bulanBuka(l) && b < l[0].mula) {
      x.i = idx(p); x.usul = {}; l.forEach(function (z) { if (z.kod === 'presiden' && pemain(p)) { x.usul.presiden = { lobi: 0 }; return; } if (r() < CONFIG.KOD[z.kod].p) { x.usul[z.kod] = { lobi: 0 }; } }); if (!Object.keys(x.usul).length) { x.siap = true; }
      simpan(x); if (!x.siap) { ev.push({ jenis: 'parti', mesej: '🪑 Mesyuarat sebelum pemilihan parti: ada usul supaya jawatan tertentu tidak dipertandingkan. Nyatakan pendirian di tab Pemilihan.' }); } return { peristiwa: ev };
    }
    if (aktif(p) && idx(p) > x.i) {
      var lulus = [], tolak = []; if (x.usul.presiden && pemain(p) && !x.pres) { delete x.usul.presiden; }   // Presiden tidak memohon perlindungan
      l.forEach(function (z) { var u = x.usul[z.kod]; if (!u) { return; } u.n = Math.round(clamp(peluang(p, x, z.kod) + (r() * 2 - 1) * CONFIG.RAWAK, 3, 97)); u.lulus = u.n > 50; (u.lulus ? lulus : tolak).push(z.jawatan + ' (' + u.n + '%)'); }); x.siap = true;
      simpan(x, lulus.length ? { kesetiaan: { ajk: CONFIG.LULUS.ajk } } : {}, 'Keputusan usul pertandingan jawatan'); if (lulus.length) { var IG = modul('MyPolitikIntegriti', 'integriti.js'); if (IG && IG.ubahSkor) { IG.ubahSkor(CONFIG.LULUS.integriti, 'Jawatan parti tidak dipertandingkan'); } ev.push({ jenis: 'parti', mesej: '📣 Tidak dipertandingkan: ' + lulus.join(', ') + '. AJK +' + CONFIG.LULUS.ajk + ', Integriti ' + CONFIG.LULUS.integriti + '.' }); }
      if (tolak.length) { ev.push({ jenis: 'parti', mesej: '🗳️ Usul ditolak, jawatan tetap dipertandingkan: ' + tolak.join(', ') + '.' }); }
      l.forEach(function (z) { if (x.usul[z.kod] && x.usul[z.kod].lulus && pegang(S().loadPlayer(), z.kod)) { E().daftarBertanding(z.kod); } });   // penyandang: dicalonkan semula
    }
    return { peristiwa: ev };
  }
  function keadaan(p) {
    var l = jawatan(p), x = p && p.ust; if (!l.length || !x || x.kunci !== kunci(p) || (!Object.keys(x.usul).length)) { return null; } var y = X(p);
    return { siap: !!x.siap, presiden: pemain(p), pres: x.pres || '', l: l.filter(function (z) { return y.usul[z.kod]; }).map(function (z) { var u = y.usul[z.kod]; return { kod: z.kod, ikon: CONFIG.KOD[z.kod].ikon, jawatan: z.jawatan, sikap: u.sikap || '', lobi: u.lobi || 0, lulus: u.lulus, n: u.n, peluang: peluang(p, y, z.kod), saya: pegang(p, z.kod) }; }) };
  }
  return { CONFIG: CONFIG, jawatan: jawatan, bulanBuka: bulanBuka, aktif: aktif, tetap: tetap, peluang: peluang, semak: semak, buat: buat, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/usul-tanding-ui.js */
;/* ==========================================================================
   Nusa Politik — js/usul-tanding-ui.js   (v17.49)
   Kad "Mesyuarat sebelum pemilihan" (tab Pemilihan). Atribut: data-ust. Logik: js/usul-tanding.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikUsulTanding; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-ust="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function kad(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG; if (!k) { return ''; } var h = '<section class="card" id="kad-usul-tanding"><h2 class="card__title" style="margin:0 0 4px">🪑 <span>Mesyuarat sebelum pemilihan</span></h2>';
      if (k.siap) { return h + k.l.map(function (z) { return kv(z.ikon + ' ' + t(z.jawatan), t(z.lulus ? 'Tidak dipertandingkan' : 'Dipertandingkan') + ' · ' + no(z.n + '%')); }).join('') + '<p class="note">' + t('Penyandang kekal jika jawatannya tidak dipertandingkan.') + '</p></section>'; }
      h += '<p class="note">' + t('Pimpinan mencadangkan jawatan ini tidak dipertandingkan. Undian dikira bulan depan dan perlu lebih separuh.') + '</p>';
      return h + k.l.map(function (z) {
        var s = '<div class="kjt-m"><b>' + z.ikon + ' ' + t(z.jawatan) + '</b>' + bar('Jangkaan setuju', z.peluang);
        if (z.kod === 'presiden' && k.presiden) {
          if (!k.pres) { return s + '<p class="note">' + t('Usul ini melindungi anda, tetapi ada harganya.') + '</p>' + op('lindung:presiden', '🛡️', t('Minta tidak dipertandingkan'), t('Jika lulus: selamat, Integriti −3'), no(C.LINDUNG + ' AP'), M.semak(p, 'lindung', z.kod)) + op('buka:presiden', '🥊', t('Buka pertandingan'), t('Menang: Perwakilan +6'), '', M.semak(p, 'buka', z.kod)) + '</div>'; }
        } else if (!z.sikap) { return s + op('setuju:' + z.kod, '✅', t('Setuju'), k.presiden ? '' : t('Kedekatan Presiden +5'), '', M.semak(p, 'setuju', z.kod)) + op('bantah:' + z.kod, '❌', t('Bantah'), t('Akar Umbi +3') + (k.presiden ? '' : ' · ' + t('Kedekatan Presiden −8')), '', M.semak(p, 'bantah', z.kod)) + '</div>'; }
        return s + kv(t('Pendirian anda'), t(z.sikap === 'bantah' ? 'Bantah' : 'Setuju')) + op('lobi:' + z.kod, '🤝', t('Lobi perwakilan'), t('Undi ke arah anda +6%') + ' · ' + no(z.lobi + ' / ' + C.LOBI.maks), no(C.LOBI.ap + ' AP'), M.semak(p, 'lobi', z.kod)) + '</div>';
      }).join('') + '</section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-ust]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-ust').split(':'); lapor(M.buat(x[0], x[1])); });
  W.NusaUsulTandingUI = { kad: kad };
})(window);
/* js/peta-prn.js */
;/* ==========================================================================
   Nusa Politik — js/peta-prn.js   (v17.48)
   Baris 274 (mockup v18-prn-dun dipersetujui): kempen negeri di atas peta DUN dan tindakan pembangkang dalam sidang DUN.
     Peta: setiap DUN dikelaskan ikut jurang undi terakhir (js/wakil.js). Ceramah +2, ketuk pintu +1, isu tempatan +1.5; setiap tindakan sekali sebulan bagi setiap DUN.
       Undi yang dibina susut 0.5 sebulan dan dikira dalam kerusi DUN pilihan raya berikutnya (js/paparan.js anggarKerusi), paling banyak 15% kerusi negeri.
     Pembangkang: empat tindakan setiap sidang menaikkan Pengaruh negeri (0-100), yang menambah undi di DUN sengit. Susut 1 sebulan jika tiada tindakan.
     Sabah, Sarawak dan Wilayah Persekutuan tidak terlibat (anggaran PRN tersendiri).
   State p.ppn = { d: { '1_N.05': { n, a: { jenis: idx } } }, pg, pgI, sidang: { kunci, buat: [] }, beku: { kunci, n } }.
   ANDAIAN: jurang, undi dan kesan ialah angka permainan, bukan data pilihan raya sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPetaPRN = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  var CONFIG = {
    TINDAK: { ceramah: { ikon: '🎤', nama: 'Ceramah', undi: 2, ap: 2 }, pintu: { ikon: '🏠', nama: 'Ketuk pintu', undi: 1, ap: 1 }, isu: { ikon: '🔧', nama: 'Bawa isu tempatan', undi: 1.5, ap: 1 } },
    LAWAN: { soal: { ikon: '❓', nama: 'Soal ketua kerajaan negeri', pg: 2, ap: 1 }, bajet: { ikon: '✂️', nama: 'Usul potong bajet', pg: 3, ap: 2 }, keluar: { ikon: '🚶', nama: 'Keluar dewan', pg: 1, ap: 1, akar: 3, pagar: -2 }, audit: { ikon: '📑', nama: 'Laporan audit negeri', pg: 4, ap: 2 } },
    SENGIT: 8, MAKS: 12, SUSUT: 0.5, MULA: 20, HAD: 0.15, LAWAN_F: 0.55, TAHAN_F: 0.25, PG: 10
  };
  function X(p) { var x = p && p.ppn && typeof p.ppn === 'object' ? salin(p.ppn) : {}; x.d = x.d || {}; x.pg = typeof x.pg === 'number' ? x.pg : CONFIG.MULA; x.sidang = x.sidang || { kunci: '', buat: [] }; return x; }
  function simpan(x, kes, log) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: { ppn: x }, log: log ? { tindakan: 'peta_prn', nama: log, peringkat: 'negeri' } : undefined }); }
  function terlibat(p) { var kn = p && p.kerusiNasional, d = kn && kn.dun; return !!(d && !p.tamat && !d.lab && !/sabah|sarawak|wilayah|kuala lumpur|putrajaya|labuan/i.test(String(d.negeri || ''))); }
  function WK() { return modul('MyPolitikWakil', 'wakil.js'); }
  function DT() { var K = modul('MyPolitikKerusiParti', 'kerusi-parti.js'), d = K && K.dataSegera ? K.dataSegera() : null; return d && d.dun ? d.dun : null; }
  /** Semua DUN negeri pemain: [{ id, kod, nama, kami, jurang (asas), undi, kini, kelas: 'kuat'|'sengit'|'sukar', anda }] atau null. */
  function senarai(p) {
    if (!terlibat(p)) { return null; } var D0 = DT(), w = D0 ? WK().wakilDUN(p) : null; if (!w) { return null; } var x = X(p);
    return w.kerusi.map(function (z) {
      var s = D0[z.id] || {}, m = z.maj == null ? 9 : clamp(z.maj / ((Number(s.pemilih) || 20000) * 0.74) * 100, 0.5, 45), kami = z.blok === 'PARTI', u = x.d[z.id] ? x.d[z.id].n : 0, j = Math.round((kami ? m : -m) * 10) / 10, k = Math.round((j + u) * 10) / 10;
      return { id: z.id, kod: z.kod, nama: z.nama, kami: kami, jurang: j, undi: u, kini: k, kelas: k >= CONFIG.SENGIT ? 'kuat' : k <= -CONFIG.SENGIT ? 'sukar' : 'sengit', anda: !!z.anda };
    });
  }
  function ringkas(l) { var o = { kuat: 0, sengit: 0, sukar: 0 }; l.forEach(function (z) { o[z.kelas]++; }); return o; }
  function bulanPR(p) { var k = p.kerusiNasional; return !!k && k.tahun * 12 + k.bulan === idx(p); }
  function semak(p, id, a) {
    var T = CONFIG.TINDAK[a], l = senarai(p), z = l && l.filter(function (q) { return q.id === id; })[0]; if (!T || !z) { return 'Pilihan tidak sah.'; } var P = modul('MyPolitikPRU', 'pru.js'), x = X(p), r = x.d[id];
    if (P.getPRU(p).aktif) { return 'Kempen pilihan raya sedang berjalan.'; } if (bulanPR(p)) { return 'Pilihan raya baru selesai. Tunggu bulan depan.'; } if (r && r.a && r.a[a] === idx(p)) { return 'Sudah dibuat bulan ini.'; } if (r && r.n >= CONFIG.MAKS) { return 'Undi di DUN ini sudah pada had.'; } return apKurang(p, T.ap);
  }
  function buat(id, a) {
    var p = S().loadPlayer(), e = semak(p, id, a); if (e) { return gagal(e); } var x = X(p), T = CONFIG.TINDAK[a], z = x.d[id] || { n: 0, a: {} }, nm = senarai(p).filter(function (q) { return q.id === id; })[0].nama; z.n = Math.min(CONFIG.MAKS, Math.round((z.n + T.undi) * 10) / 10); z.a = z.a || {}; z.a[a] = idx(p); x.d[id] = z;
    var r = simpan(x, { ap: -T.ap }, T.nama + ' di DUN ' + nm); return r.ok ? { ok: true, mesej: T.nama + ' di DUN ' + nm + ': undi +' + T.undi + '%.' } : gagal(r);
  }

  /* ---------- pembangkang dalam sidang DUN ---------- */
  function pembangkang(p) { var k = p && p.kerusiNasional && p.kerusiNasional.dun, D = modul('MyPolitikDUN', 'dun.js'), g = D && D.sidangADUN ? D.sidangADUN(p) : null; return terlibat(p) && !!g && k.kerajaan < Math.floor(k.jumlah / 2) + 1 ? g : null; }
  function semakLawan(p, a) { var T = CONFIG.LAWAN[a], g = pembangkang(p), x = X(p), kc = p.tahun + '-' + p.bulan; if (!T || !g) { return 'Hanya ADUN pembangkang.'; } return !g.buka ? 'DUN tidak bersidang bulan ini.' : x.sidang.kunci === kc && x.sidang.buat.indexOf(a) >= 0 ? 'Sudah dilakukan dalam sidang ini.' : apKurang(p, T.ap); }
  function lawan(a) {
    var p = S().loadPlayer(), e = semakLawan(p, a); if (e) { return gagal(e); } var x = X(p), T = CONFIG.LAWAN[a], kc = p.tahun + '-' + p.bulan, kes = { ap: -T.ap }; if (x.sidang.kunci !== kc) { x.sidang = { kunci: kc, buat: [] }; } x.sidang.buat.push(a); x.pg = clamp(x.pg + T.pg, 0, 100); x.pgI = idx(p);
    if (T.akar) { kes.kesetiaan = { akarUmbi: T.akar, penentang: T.pagar }; } var r = simpan(x, kes, 'DUN: ' + T.nama); return r.ok ? { ok: true, mesej: T.nama + ': Pengaruh negeri +' + T.pg + (T.akar ? ', Akar Umbi +' + T.akar + ', Atas Pagar −2' : '') + '.' } : gagal(r);
  }

  /* ---------- kesan pilihan raya ---------- */
  /** Kerusi DUN tambahan daripada kerja di peta. Dikira langsung pada bulan pilihan raya, kemudian dibekukan. */
  function bonus(p, tahun, bulan, jumlah) {
    var x = p && p.ppn, kc = tahun + '-' + bulan; if (!x) { return 0; } if (x.beku && x.beku.kunci === kc) { return x.beku.n; } if (parseInt(p.tahun, 10) !== tahun || parseInt(p.bulan, 10) !== bulan) { return 0; }
    return x.asas && x.asas.kunci === kc ? Math.min(x.asas.n, Math.floor((jumlah || 0) * CONFIG.HAD)) : 0;
  }
  function nilai(p, jumlah) {
    var l = senarai(p), x = X(p), t = 0, pg = pembangkang(p) ? x.pg / CONFIG.PG : 0; if (!l) { return 0; }
    l.forEach(function (z) { var m = Math.max(1, Math.abs(z.jurang)); if (z.kami) { if (z.undi && z.jurang < CONFIG.SENGIT) { t += Math.min(1, z.undi / CONFIG.SENGIT) * CONFIG.TAHAN_F; } return; } var u = z.undi + (z.jurang > -CONFIG.SENGIT ? pg : 0); if (u > 0) { t += Math.min(1, u / m) * CONFIG.LAWAN_F * (m > 20 ? 0.5 : 1); } });
    return Math.min(Math.round(t), Math.floor((jumlah || l.length) * CONFIG.HAD));
  }
  function prosesBulan() { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.ppn) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S().loadPlayer(), x, ubah = false, kn = p && p.kerusiNasional, i; if (!p || p.tamat || !p.ppn) { return { peristiwa: [] }; } x = X(p); i = idx(p);
    if (kn && kn.dun && kn.tahun * 12 + kn.bulan >= i - 1 && (!x.beku || x.beku.kunci !== kn.tahun + '-' + kn.bulan)) { x.beku = { kunci: kn.tahun + '-' + kn.bulan, n: x.asas && x.asas.kunci === kn.tahun + '-' + kn.bulan ? x.asas.n : 0 }; x.d = {}; x.pg = Math.round(x.pg / 2); ubah = true; }
    var lama = x.asas ? x.asas.n : 0; Object.keys(x.d).forEach(function (k) { x.d[k].n = Math.round((x.d[k].n - CONFIG.SUSUT) * 10) / 10; if (x.d[k].n <= 0) { delete x.d[k]; } ubah = true; }); if (x.pg > 0 && (x.pgI || 0) < i - 1) { x.pg = Math.max(0, x.pg - 1); ubah = true; }
    /* nilai bulan ini dikunci dahulu: selepas kerusi baharu direkod, jurang setiap DUN berubah */
    var q = Object.assign({}, p, { ppn: x }); if (terlibat(p)) { x.asas = { kunci: p.tahun + '-' + p.bulan, n: senarai(q) ? nilai(q, kn.dun.jumlah) : lama }; } else { delete x.asas; } simpan(x); return { peristiwa: [] };
  }
  function keadaan(p) { var l = senarai(p); if (!l) { return null; } var x = X(p), g = pembangkang(p); return { negeri: p.kerusiNasional.dun.negeri, l: l, kira: ringkas(l), bonus: nilai(p, l.length), pg: x.pg, lawan: g ? Object.keys(CONFIG.LAWAN).map(function (a) { var T = CONFIG.LAWAN[a]; return { id: a, ikon: T.ikon, nama: T.nama, pg: T.pg, ap: T.ap, akar: T.akar || 0, sebab: semakLawan(p, a) }; }) : null }; }
  return { CONFIG: CONFIG, terlibat: terlibat, senarai: senarai, semak: semak, buat: buat, pembangkang: pembangkang, semakLawan: semakLawan, lawan: lawan, bonus: bonus, nilai: nilai, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/peta-prn-ui.js */
;/* ==========================================================================
   Nusa Politik — js/peta-prn-ui.js   (v17.48)
   Kad "Peta PRN" (Tindakan › Kawasan) dan kad "Pembangkang di DUN" (tab DUN). Atribut: data-ppn. Logik: js/peta-prn.js; sempadan: js/geo.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikPetaPRN; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-ppn="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  var KELAS = { kuat: ['#1B8A4B', 'Kubu kuat', '🟢'], sengit: ['#F2B705', 'Sengit', '🟡'], sukar: ['#C4161C', 'Sukar', '🔴'] }, buka = false, pilih = null, muat = false, geo = null;
  function pc(n) { return no((n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n) + '%'); }
  function sedia() { var G = W.MyPolitikGeo; if (geo || muat || !G) { return; } muat = true; G.muat(['dun']).then(function () { geo = G.getFitur ? G.getFitur('dun') : null; if (!geo) { geo = []; } muat = false; if (U().render) { U().render(); } }).catch(function () { muat = false; geo = []; if (U().render) { U().render(); } }); }
  function peta(k) {
    if (!geo) { return '<p class="note">' + t('Memuatkan peta…') + '</p>'; } var ada = {}, b = [1e9, 1e9, -1e9, -1e9], f; k.l.forEach(function (z) { ada[z.id] = z; }); f = geo.filter(function (x) { return ada[x.id]; }); if (!f.length) { return ''; }
    f.forEach(function (x) { b = [Math.min(b[0], x.bbox[0]), Math.min(b[1], x.bbox[1]), Math.max(b[2], x.bbox[2]), Math.max(b[3], x.bbox[3])]; }); var w = b[2] - b[0], h = b[3] - b[1], g = Math.max(w, h) / 260;
    f.sort(function (x, y) { return (x.id === pilih ? 1 : 0) - (y.id === pilih ? 1 : 0); });
    return '<svg class="ppn-svg" viewBox="' + [b[0] - g * 3, b[1] - g * 3, w + g * 6, h + g * 6].join(' ') + '" role="group" aria-label="Peta DUN">' + f.map(function (x) { var z = ada[x.id]; return '<path d="' + x.d + '" fill="' + KELAS[z.kelas][0] + '" stroke="' + (x.id === pilih ? '#111' : '#fff') + '" stroke-width="' + (x.id === pilih ? g * 2.6 : g * 0.7) + '" data-ppn="pilih:' + x.id + '"><title>' + esc(z.nama) + '</title></path>'; }).join('') + '</svg>';
  }
  function kad(p) {
    try {
      if (!M.terlibat(p)) { return ''; } var h = '<section class="card" id="kad-peta-prn"><h2 class="card__title" style="margin:0 0 4px">🗺️ <span>Peta PRN</span></h2>';
      if (!buka) { return h + '<p class="note">' + t('Bina undi di setiap DUN sebelum pilihan raya negeri akan datang.') + '</p><button type="button" class="btn btn--gold btn--block" data-ppn="buka">' + t('Buka peta') + '</button></section>'; }
      var k = M.keadaan(p), C = M.CONFIG; if (!k) { return h + '<p class="note">' + t('Memuatkan peta…') + '</p></section>'; } sedia(); var z = k.l.filter(function (x) { return x.id === pilih; })[0] || null;
      h += '<p class="note">' + no(k.l.length + ' DUN ' + k.negeri) + '</p><div class="ppn-k">' + ['kuat', 'sengit', 'sukar'].map(function (c) { return '<div><i style="background:' + KELAS[c][0] + '"></i>' + t(KELAS[c][1]) + '<b>' + k.kira[c] + '</b></div>'; }).join('') + '</div>' + peta(k);
      h += '<label class="ppn-l"><span>Pilih DUN</span><select data-ppn-pilih>' + '<option value="">–</option>' + k.l.map(function (x) { return '<option value="' + x.id + '"' + (x.id === pilih ? ' selected' : '') + '>' + KELAS[x.kelas][2] + ' ' + esc(x.kod + ' ' + x.nama) + '</option>'; }).join('') + '</select></label>';
      if (z) {
        h += '<div class="ppn-d"><b>📍 ' + no(z.kod + ' ' + z.nama) + '</b>' + kv(t('Jurang undi'), pc(z.kini)) + (z.undi ? kv(t('Undi yang dibina'), pc(z.undi)) : '') + kv(t('Keadaan'), t(KELAS[z.kelas][1])) + Object.keys(C.TINDAK).map(function (a) { var T = C.TINDAK[a]; return op('buat:' + z.id + ':' + a, T.ikon, t(T.nama), t('Undi +' + T.undi + '%'), no(T.ap + ' AP'), M.semak(p, z.id, a)); }).join('') + '</div>';
      } else { h += '<p class="note">' + t('Ketik satu DUN untuk bertindak.') + '</p>'; }
      return h + kv(t('Jangkaan kerusi tambahan'), no('+' + k.bonus)) + '<p class="note">' + t('Undi yang dibina susut 0.5% sebulan. Kerja paling berkesan dalam setahun sebelum pilihan raya.') + '</p><button type="button" class="btn btn--sm btn--ghost" data-ppn="tutup">' + t('Tutup peta') + '</button></section>';
    } catch (e) { return ''; }
  }
  /** Tab DUN: tindakan ADUN pembangkang. */
  function kadLawan(p) {
    try {
      var g = M.pembangkang(p); if (!g) { return ''; } var k = M.keadaan(p), pg = k ? k.pg : M.CONFIG.MULA, L = M.CONFIG.LAWAN;
      return '<section class="card" id="kad-lawan-dun"><h2 class="card__title" style="margin:0 0 4px">✊ <span>Pembangkang di DUN</span></h2>' + bar('Pengaruh negeri', pg) + kv(t('Kesan di DUN sengit'), pc(Math.round(pg) / 10)) + Object.keys(L).map(function (a) { var T = L[a]; return op('lawan:' + a, T.ikon, t(T.nama), t('Pengaruh +' + T.pg) + (T.akar ? ' · ' + t('Akar Umbi +3, Atas Pagar −2') : ''), no(T.ap + ' AP'), M.semakLawan(p, a)); }).join('') + '<p class="note">' + t('Setiap tindakan sekali dalam setiap sidang. Pengaruh susut 1 sebulan jika tiada tindakan.') + '</p></section>';
    } catch (e) { return ''; }
  }
  function R() { if (U().render) { U().render(); } }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-ppn]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-ppn').split(':');
    if (x[0] === 'buka') { buka = true; sedia(); R(); } else if (x[0] === 'tutup') { buka = false; R(); } else if (x[0] === 'pilih') { pilih = x[1]; R(); } else if (x[0] === 'buat') { lapor(M.buat(x[1], x[2])); } else { lapor(M.lawan(x[1])); }
  });
  D.addEventListener('change', function (ev) { var b = ev.target; if (b && b.hasAttribute && b.hasAttribute('data-ppn-pilih')) { pilih = b.value || null; R(); } });
  W.NusaPetaPRNUI = { kad: kad, kadLawan: kadLawan };
})(window);
/* js/meja-ui.js */
;/* ==========================================================================
   Nusa Politik — js/meja-ui.js   (v16.26, mockup v16-runding-kerajaan dipersetujui)
   Paparan meja rundingan membentuk kerajaan (js/meja.js): senarai rakan, meja, perjanjian, surat wakil runding, kad janji gabungan.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikMeja, S = W.MyPolitikSave, D = W.document; if (!M || !S) { return; }
  var C = M.CONFIG, T = C.TAWARAN, WARNA = { BN: '#1F3C8F', PH: '#C41230', PN: '#0B6A4F', GPS: '#8A5A00', GRS: '#0B6673', BEBAS: '#555B66' }, INDUK = { MCA: 'BN', MIC: 'BN', PPP: 'BN', UMNO: 'BN', DAP: 'PH', PKR: 'PH', AMANAH: 'PH', PAS: 'PN', BERSATU: 'PN', GERAKAN: 'PN' }; Object.keys(INDUK).forEach(function (k) { WARNA[k] = WARNA[INDUK[k]]; });
  var esc = W.NusaAsas.esc;
  function mj(m) { return m.maj || C.MAJORITI; }
  function jum(m) { return m.jum || 222; }
  function dasar(m) { return m.negeri ? C.DASAR_NEGERI : C.DASAR; }
  function lbK() { var K = W.MyPolitikKabinet; return K && K.labelKetua ? K.labelKetua(S.loadPlayer()) : 'Menteri Besar'; }
  function UI() { return W.NusaUI || {}; }
  function toast(r) { if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok && !r.keluar ? 'ok' : 'ralat'); } }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function tolak(n) { return n < 0 ? '−' + Math.abs(n) : '+' + n; }
  function kod(k) { return k === 'BEBAS' ? 'Calon bebas' : k; }
  function btn(a, teks, kelas, mati) { return '<button type="button" class="btn ' + (kelas || '') + '" data-mj="' + esc(a) + '"' + (mati ? ' disabled' : '') + '>' + esc(teks) + '</button>'; }
  function gab(p) { return W.MyPolitikWakil ? W.MyPolitikWakil.labelGab(p) : 'BN'; }
  function meter(s, besar) { return '<div class="mj-mt' + (s >= C.SETUJU ? ' is-g' : '') + (besar ? ' mj-mt--b' : '') + '"><i style="width:' + s + '%"></i><u style="left:' + C.SETUJU + '%"></u></div>'; }
  function hari(m) { var h = ''; for (var i = 1; i <= m.had; i++) { h += '<i class="' + (i < m.hari ? 'x' : i === m.hari ? 'n' : '') + '"></i>'; } return '<div class="mj-hari" aria-hidden="true">' + h + '</div>'; }
  function bar(p, m) {
    var l = [{ k: gab(p), n: m.sendiri, w: WARNA[gab(p)] || '#1F3C8F', on: true }], ada = m.sendiri;
    var r = Object.keys(m.r).map(function (k) { return m.r[k]; }).filter(function (x) { return !x.induk || x.setuju; }), ur = r.filter(function (x) { return x.setuju; }).concat(r.filter(function (x) { return !x.setuju; }).sort(function (a, b) { return (a.akarUmbi ? 1 : 0) - (b.akarUmbi ? 1 : 0) || b.n - a.n; }));
    ur.forEach(function (x) { ada += x.n; l.push({ k: x.kod, n: x.n, w: WARNA[x.kod] || '#555', on: x.setuju }); }); if (ada < jum(m)) { l.push({ k: 'Lain-lain', n: jum(m) - ada, w: '#8A8F99', on: false }); }
    return '<div class="mj-bar" role="img" aria-label="Kerusi">' + l.map(function (x) { return '<span class="' + (x.on ? '' : 'is-luar') + '" style="width:' + (x.n / jum(m) * 100).toFixed(2) + '%;background:' + x.w + '">' + (x.n / jum(m) > 0.17 ? esc(x.k) + ' ' + x.n : x.n / jum(m) > 0.027 ? x.n : '') + '</span>'; }).join('') + '<u style="left:' + (mj(m) / jum(m) * 100).toFixed(1) + '%">' + mj(m) + '</u></div>';
  }
  function rakan(m, x, klik) {
    var ket = x.setuju ? '<span>Bersetuju</span>' : x.ikut ? '<span>Bersama ' + esc(x.induk) + '</span>' : x.keluar ? '<span>Keluar daripada rundingan</span>' : !x.s ? '<span>' + esc(x.sebab) + '</span>' : (x.akarUmbi ? (x.induk ? '<span>Setia kepada ' + esc(x.induk) + ': ' + x.setia + '</span> · ' : '') + '<span>Lawan tradisi: Akar Umbi ' + tolak(x.akarUmbi) + '</span>' : m.dekat === x.kod ? '<span>Turut didekati ' + esc(m.lawan) + '</span>' : x.induk ? '<span>Setia kepada ' + esc(x.induk) + ': ' + x.setia + '</span>' : '<span>Terbuka</span>') + (x.besar ? ' · <span>Lebih besar: jawatan ' + (m.negeri ? lbK() : 'PM') + ' miliknya</span>' : '');
    var boleh = klik && x.s && !x.setuju && !x.keluar && m.hari <= m.had, tag = boleh ? 'button type="button" data-mj="rakan:' + x.kod + '"' : 'div';
    return '<' + tag + ' class="mj-rk' + (x.setuju ? ' is-ok' : x.keluar || !x.s ? ' is-off' : '') + '"><span class="mj-lg" style="background:' + (WARNA[x.kod] || '#555') + '" data-i18n-skip>' + (x.kod === 'BEBAS' ? 'BBS' : esc(x.induk ? x.kod.slice(0, 4) : x.kod)) + '</span><span class="mj-rk__n"><b>' + esc(x.nama) + '</b><small>' + ket + '</small>' + meter(x.s) + '</span><b class="mj-n">' + x.n + '</b></' + (boleh ? 'button' : 'div') + '>';
  }
  var AYAT_NG = { PH: 'Rakyat negeri ini mahu tadbir urus yang telus. Itu syarat kami.', PN: 'Kami mahu suara kami didengar dalam EXCO, bukan sekadar cukupkan nombor.', BN: 'Kawasan luar bandar negeri ini perlu perhatian. Apa jaminan awak?', BEBAS: 'Saya dipilih oleh pengundi, bukan parti. Apa yang kawasan saya dapat?' };
  var AYAT = { GPS: 'Kami mahu suara Sarawak didengar dalam Kabinet, bukan sekadar cukupkan nombor.', GRS: 'Sabah sudah lama menunggu. Kami mahu janji yang ada tarikh.', BEBAS: 'Saya dipilih oleh pengundi, bukan parti. Apa yang kawasan saya dapat?', PH: 'Penyokong kami akan bertanya mengapa. Beri kami sebab yang kukuh.', PN: 'Kita pernah berlawan habis-habisan. Yakinkan kami.', BN: 'Parti lama tidak mudah terpikat. Apa tawaran sebenar anda?' };

  /* ---------- skrin ---------- */
  function serasi(p, k) { var Z = W.MyPolitikRundinganParti; return Z ? Z.serasi(p, k) : 100; }
  function skrinSenarai(p, m, siapa) {
    var st = M.status(m), r = Object.keys(m.r).map(function (k) { return m.r[k]; }), h;
    if (siapa === 'wakil') { h = '<section class="mj-kd"><h2>🤝 Wakil runding</h2><p>Dapatkan rakan yang ditugaskan kepada anda.</p>'; }
    else if (m.negeri) { h = '<section class="mj-kd"><h2>🏛️ DUN tergantung</h2><p><span>Tiada gabungan cukup ' + mj(m) + ' kerusi.</span> <span>Sebagai Pengerusi Badan Perhubungan Negeri, anda ada ' + m.had + ' hari untuk mencari rakan.</span></p>'; }
    else { h = '<section class="mj-kd"><h2>🏛️ Parlimen tergantung</h2><p><span>Tiada gabungan cukup ' + mj(m) + ' kerusi.</span> <span>Sebagai Presiden, anda ada ' + m.had + ' hari untuk mencari rakan.</span></p>'; }
    h += bar(p, m) + '<div class="mj-gg"><span>' + (m.hari > m.had ? 'Tempoh tamat' : 'Hari ' + m.hari + ' daripada ' + m.had) + '</span><span>' + (st.cukup ? '✅ ' + st.jumlah + ' kerusi' : 'Kurang ' + (mj(m) - st.jumlah) + ' kerusi') + '</span></div>' + hari(m) + '</section>';
    if (st.cukup || (siapa === 'wakil' && !st.terus)) { h += perjanjian(p, m, st, siapa); }
    if (st.terus || !st.cukup) {
      h += '<section class="mj-kd"><h3>' + (st.terus ? 'Pilih rakan untuk dirunding' : 'Rakan') + '</h3>' + r.sort(function (a, b) { return (b.setuju - a.setuju) || (a.keluar - b.keluar) || ((a.akarUmbi ? 1 : 0) - (b.akarUmbi ? 1 : 0)) || (b.s - a.s); }).filter(function (x) { return !x.induk; }).map(function (x) { return rakan(m, x, true); }).join('') + komponen(m, r) + '<p class="mj-nt"><span>Garis pada bar ialah tahap setuju, ' + C.SETUJU + '.</span> <span>Setiap rundingan mengambil satu hari.</span></p>';
      if (siapa !== 'wakil' && !st.cukup) { h += '<div class="mj-kk">' + btn('gagal', st.terus ? '🪧 Jadi pembangkang' : 'Akui rundingan gagal', st.terus ? '' : 'btn--gold') + '</div>'; }
      if (siapa === 'wakil' && st.terus) { h += '<div class="mj-kk">' + btn('sah', 'Tamatkan rundingan') + '</div>'; }
      h += '</section>';
    }
    return h;
  }
  /** v17.44 (baris 465): parti komponen boleh dirunding satu-satu. */
  function komponen(m, r) { var l = r.filter(function (x) { return x.induk; }); return l.length ? '<h3>🚪 Parti komponen</h3><p class="mj-nt">Ambil satu parti sahaja. Gabungan asalnya kecewa: hubungan −20.</p>' + l.map(function (x) { return rakan(m, x, true); }).join('') : ''; }
  function skrinMeja(p, m, k, siapa) {
    var x = m.r[k], v = function (j) { var z = M.nilaiTawaran(x, j); return z[0] === z[1] ? '+' + z[0] : '+' + z[0] + ' hingga +' + z[1]; }, pd = Math.round(M.peluangDesak(x) * 100);
    var L = [['tpm', '👑', 'Jawatan Timbalan PM', 'Sokongan perwakilan ' + tolak(T.tpm.perwakilan), v('tpm')], ['menteri', '🗂️', m.negeri ? 'Satu kerusi EXCO' : 'Satu jawatan Menteri', 'Paling banyak ' + (m.negeri ? C.NEGERI.exco : T.menteri.maks) + ' · Perwakilan ' + tolak(T.menteri.perwakilan), v('menteri')],
      ['janji', '📜', 'Janji dasar: ' + dasar(m)[k], 'Tunaikan dalam ' + T.janji.bulan + ' bulan', v('janji')], ['hujah', '🗣️', 'Hujah kestabilan', x.hujah ? 'Percuma · kurang berkesan jika diulang' : 'Percuma · hasil tidak pasti', v('hujah')], ['desak', '😤', 'Desak jawapan hari ini', pd + '% setuju, jika tidak rakan keluar', pd + '%']];
    if (!m.negeri && !m.wakil) {   // v17.44
      L.splice(3, 0, ['speaker', '⚖️', 'Jawatan Speaker', 'Seorang rakan sahaja', v('speaker')], ['glc', '🏢', 'Jawatan dalam GLC', 'Integriti Parti ' + tolak(T.glc.integriti), v('glc')], ['csa', '📝', 'Sokongan bersyarat (CSA)', 'Tiada jawatan Menteri · boleh ditarik jika hubungan lemah', v('csa')]);
    }
    if (!pilih || M.semak(m, k, pilih)) { pilih = (L.filter(function (l) { return !M.semak(m, k, l[0]); }).filter(function (l) { return l[0] !== 'desak'; })[0] || ['desak'])[0]; }
    var h = '<section class="mj-kd"><div class="mj-wk" style="border-bottom-color:' + WARNA[k] + '"><span class="mj-lg mj-lg--b" style="background:' + WARNA[k] + '" data-i18n-skip>' + (k === 'BEBAS' ? 'BBS' : esc(k)) + '</span><div><small>' + esc('WAKIL ' + (k === 'BEBAS' ? 'CALON BEBAS' : k) + ' · HARI ' + m.hari) + '</small><b>' + x.n + ' kerusi</b><p>“' + esc((m.negeri ? AYAT_NG : AYAT)[k] || (x.induk ? 'Kami kini bersama ' + x.induk + '. Mengapa kami perlu berpindah?' : AYAT.BEBAS)) + '”</p></div></div>' + (k === 'BEBAS' || m.negeri ? '' : '<div class="mj-gg"><span>Keserasian dasar</span><span>' + serasi(p, k) + '%</span></div>') + '<div class="mj-gg"><span>Persetujuan</span><span>' + x.s + ' / ' + C.SETUJU + '</span></div>' + meter(x.s, true) + '</section>';
    h += '<section class="mj-kd"><h3>Tawaran anda hari ini</h3><div role="radiogroup" aria-label="Tawaran">' + L.map(function (l) {
      var e = M.semak(m, k, l[0]), on = pilih === l[0]; if (l[0] === 'tpm' && e && (m.wakil || m.negeri || x.besar || k === 'BEBAS')) { return ''; }
      return '<button type="button" role="radio" aria-checked="' + on + '" class="mj-tw' + (on ? ' is-on' : '') + '" data-mj="pilih:' + l[0] + '"' + (e ? ' disabled' : '') + '><span aria-hidden="true">' + l[1] + '</span><span class="mj-tw__n"><b>' + esc(l[2]) + '</b><small>' + esc(e || l[3]) + '</small></span><em>' + esc(l[4]) + '</em></button>';
    }).join('') + '</div>' + (x.akarUmbi ? '<p class="mj-nt">Lawan tradisi: tawaran anda kurang berkesan.</p>' : '') + '<div class="mj-kk">' + btn('tawar', 'Buat tawaran', 'btn--gold') + btn('kembali', 'Kembali ke senarai') + '</div>' +
      (m.dekat && !m.r[m.dekat].setuju && !m.r[m.dekat].keluar ? '<p class="mj-nt">⚠️ <span>' + esc(m.lawan) + ' turut menawar ' + esc(m.dekat) + '.</span> <span>Persetujuan turun ' + C.SUSUT + ' setiap hari jika anda tidak berunding dengannya.</span></p>' : '') + '</section>';
    void p; void siapa; return h;
  }
  function kv(a, b, r) { return '<div class="mj-kv"><span>' + esc(a) + '</span><b' + (r ? ' class="is-r"' : '') + '>' + esc(b) + '</b></div>'; }
  /** v17.44: gabungan janggal dihukum pengundi pada PRU berikutnya. */
  function janggal(p, m, l, ng) { var Z = W.MyPolitikRundinganParti, j = Z && !ng ? Z.nilaiJanggal(p, l.filter(function (x) { return x.kod !== 'BEBAS'; }).map(function (x) { return x.kod; })) : null; return j && j.serasi < Z.CONFIG.JANGGAL.had ? kv('Keserasian dengan ' + j.kod, j.serasi + '%', true) + kv('Kerusi parti pada PRU depan', '−' + Math.round(Z.CONFIG.JANGGAL.kerusi * 100) + '%', true) : ''; }
  function perjanjian(p, m, st, siapa) {
    var hg = st.harga, w = siapa === 'wakil', l = Object.keys(m.r).map(function (k) { return m.r[k]; }).filter(function (x) { return x.setuju; }), besar = l.filter(function (x) { return x.besar; }).sort(function (a, b) { return b.n - a.n; })[0], n = W.MyPolitikPRU.nasionalTertunggak(p), ng = !!m.negeri;
    var h = '<section class="mj-kd"><h2>' + (st.cukup ? '✅ Cukup majoriti' : l.length ? 'Belum cukup majoriti' : 'Tiada persetujuan') + '</h2><p class="mj-big">' + st.jumlah + ' <small>/ ' + mj(m) + ' kerusi</small></p>' + l.map(function (x) { return rakan(m, x, false); }).join('');
    if (l.length) {
      h += '<h3>📜 Perjanjian gabungan</h3>' + (w ? '' : ng ? kv(lbK(), besar ? kod(besar.kod) : 'Gabungan anda') : kv('Perdana Menteri', besar ? kod(besar.kod) : n && n.bolehPM && n.parti >= n.rakan ? 'Anda' : 'Ditentukan gabungan anda') + kv('Timbalan PM', besar ? 'Gabungan anda' : hg.tpm || 'Belum dijanjikan')) + kv(ng ? 'EXCO untuk rakan' : 'Menteri untuk rakan', hg.menteri ? String(hg.menteri) : 'Tiada') + kv('Janji dasar', hg.janji.length ? hg.janji.map(function (k) { return dasar(m)[k]; }).join(', ') : 'Tiada') + (hg.speaker ? kv('Jawatan Speaker', hg.speaker) : '') + (hg.glc ? kv('Jawatan GLC untuk rakan', String(hg.glc)) : '') + (hg.csa.length ? kv('Sokongan bersyarat', hg.csa.map(kod).join(', ')) : '') + (st.cukup ? kv('Lebihan majoriti', (st.jumlah - mj(m)) + ' kerusi') : '') +
        (!ng && !w && st.jumlah >= 148 ? kv('Dua pertiga (148)', 'Boleh pinda Perlembagaan') : '') + janggal(p, m, l, ng) +
        (hg.perwakilan ? kv('Sokongan perwakilan', tolak(hg.perwakilan), true) : '') + (hg.akarUmbi ? kv('Akar Umbi', tolak(hg.akarUmbi), true) : '');
    }
    if (st.cukup && st.terus) { h += '<p class="mj-nt"><span>Anda masih ada ' + st.baki + ' hari.</span> <span>Tambah rakan untuk majoriti lebih selamat, atau terus sahkan.</span></p>'; }
    return h + '<div class="mj-kk">' + btn('sah', w ? 'Lapor kepada Presiden' : ng ? 'Serah senarai sokongan' : 'Serah senarai sokongan ke Istana', 'btn--gold') + '</div></section>';
  }
  function skrinTugas(p, w) {
    var m = w.meja, r = Object.keys(m.r).map(function (k) { return m.r[k]; }), W0 = C.WAKIL;
    return '<section class="mj-kd"><div class="mj-wk"><span class="mj-mk" aria-hidden="true">🤝</span><div><small>PRESIDEN PARTI</small><b>Awak wakil kita</b><p>' + (w.kerajaan ? '“Majoriti kita nipis. Dapatkan rakan di bawah untuk mengukuhkannya.”' : '“Kita masih kurang ' + (mj(m) - m.sendiri) + ' kerusi. Dapatkan rakan di bawah.”') + '</p></div></div><h3>Tugas anda</h3>' + r.map(function (x) { return rakan(m, x, false); }).join('') + w.presiden.map(function (x) { return '<div class="mj-rk is-ok"><span class="mj-lg" style="background:' + WARNA[x.kod] + '" data-i18n-skip>' + (x.kod === 'BEBAS' ? 'BBS' : esc(x.kod)) + '</span><span class="mj-rk__n"><b>' + esc(x.nama) + '</b><small>Dirunding Presiden: bersetuju</small></span><b class="mj-n">' + x.n + '</b></div>'; }).join('') + '</section>' +
      '<section class="mj-kd"><h3>Jika berjaya</h3>' + kv('Pengaruh', 'IP +' + NusaIP(W0.ip)) + kv('Peluang lobi jawatan Kabinet', '+' + Math.round(W0.lobi * 100) + '%') + '<p class="mj-nt"><span>Had anda: ' + W0.hari + ' hari rundingan.</span> <span>Anda boleh menawarkan jawatan Menteri dan janji dasar, tetapi bukan jawatan Timbalan PM.</span></p><div class="mj-kk">' + btn('tugas:ya', 'Mula berunding', 'btn--gold') + btn('tugas:tidak', 'Serah kepada Presiden') + '</div></section>';
  }

  /* ---------- kawalan ---------- */
  var el = null, pilih = null, meja = null, siapaK = null, selesaiK = null;
  function lukis() {
    if (!el) { return; } var p = S.loadPlayer(), w = siapaK === 'wakil' ? M.wakil(p) : null, m = siapaK === 'negeri' ? M.mejaNegeri(p) : siapaK === 'wakil' ? w && w.meja : M.mejaPresiden(p), h = '';
    if (!m) { tamat(null); return; }
    h = w && w.status === 'tawar' ? skrinTugas(p, w) : meja && m.r[meja] && !m.r[meja].setuju && !m.r[meja].keluar && m.hari <= m.had ? skrinMeja(p, m, meja, siapaK) : skrinSenarai(p, m, siapaK);
    el.querySelector('.mj-isi').innerHTML = h;
  }
  function tamat(v) { if (el) { el.remove(); el = null; } D.removeEventListener('keydown', kunci, true); D.body.classList.remove('modal-open'); var f = selesaiK; selesaiK = null; if (f) { f(v); } }
  function kunci(ev) {
    if (!el || ev.key !== 'Tab') { return; } var f = Array.prototype.filter.call(el.querySelectorAll('button:not([disabled])'), function (b) { return b.offsetParent; }); if (!f.length) { return; }
    var i = f.indexOf(D.activeElement); if (ev.shiftKey && i <= 0) { ev.preventDefault(); f[f.length - 1].focus(); } else if (!ev.shiftKey && (i < 0 || i === f.length - 1)) { ev.preventDefault(); f[0].focus(); }
  }
  /** siapa = 'presiden' | 'wakil'. Pulangan: Promise<hasil atau null>. */
  function buka(siapa) {
    if (el) { return Promise.resolve(null); } if (siapa !== 'wakil') { var a = siapa === 'negeri' ? M.mulaNegeri() : M.mulaPresiden(); if (!a.ok) { return Promise.resolve(null); } }
    siapaK = siapa; meja = null; pilih = null; el = D.createElement('div'); el.className = 'mj'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Rundingan membentuk kerajaan'); el.innerHTML = '<div class="mj-isi" tabindex="-1"></div>';
    D.body.appendChild(el); D.body.classList.add('modal-open'); D.addEventListener('keydown', kunci, true); el.addEventListener('click', klik);
    return new Promise(function (f) { selesaiK = f; lukis(); var i = el && el.querySelector('.mj-isi'); if (i) { i.focus({ preventScroll: true }); } });
  }
  function klik(ev) {
    var b = ev.target.closest ? ev.target.closest('[data-mj]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-mj').split(':'), r;
    if (x[0] === 'rakan') { meja = x[1]; pilih = null; } else if (x[0] === 'kembali') { meja = null; } else if (x[0] === 'pilih') { pilih = x[1]; }
    else if (x[0] === 'tawar') { r = M.tawar(siapaK, meja, pilih); toast(r); if (r.ok) { meja = r.setuju || r.keluar ? null : meja; pilih = null; } }
    else if (x[0] === 'gagal') { r = siapaK === 'negeri' ? M.gagalNegeri() : M.gagalPresiden(); toast(r); if (r.ok) { r.berjaya = false; tamat(r); return; } }
    else if (x[0] === 'sah') { r = siapaK === 'negeri' ? M.sahkanNegeri() : siapaK === 'wakil' ? M.tamatWakil() : M.sahkanPresiden(); if (r.ok) { tamat(r); return; } toast(r); }
    else if (x[0] === 'tugas') { r = M.mulaWakil(x[1] === 'ya'); if (x[1] !== 'ya') { toast(r); tamat(null); return; } if (!r.ok) { toast(r); } }
    lukis(); if (el && x[0] !== 'pilih') { el.scrollTop = 0; } if (el && x[0] === 'pilih') { var q = el.querySelector('[data-mj="pilih:' + pilih + '"]'); if (q) { q.focus({ preventScroll: true }); } }
  }
  /** Wakil runding: buka, kemudian papar hasil. Pulangan: Promise<hasil atau null>. */
  async function wakil() {
    if (!M.wakil(S.loadPlayer())) { return null; } var r = await buka('wakil'); if (UI().render) { UI().render(); }
    if (r && r.ok && UI().modal) { await UI().modal({ tajuk: r.jaya ? '🤝 Rundingan Berjaya' : 'Rundingan Tamat', isi: '<p>' + esc(r.mesej) + '</p>', butang: [{ label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }); }
    return r;
  }
  /** v16.28: DUN tergantung (Pengerusi Badan Perhubungan Negeri). Pulangan: Promise<hasil atau null>. */
  async function negeri() {
    if (!M.adaNegeri(S.loadPlayer())) { return null; } var r = await buka('negeri');
    if (r && r.ok && UI().modal) { await UI().modal({ tajuk: r.berjaya ? '🤝 Kerajaan Negeri Dibentuk' : r.guna ? '❌ Rundingan Gagal' : '🪧 Pembangkang', isi: '<p>' + (r.ayat || [r.mesej]).map(function (s) { return '<span>' + esc(s) + '</span>'; }).join(' ') + '</p>', butang: [{ label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }); }
    return r;
  }
  function banner(p) { var w = M.wakil(p); if (!w && M.adaNegeri(p) && !M.tengah(p)) { return '<div class="banner banner--gold"><strong>🏛️ DUN tergantung</strong><span>Cari rakan untuk membentuk kerajaan negeri bulan ini.</span> <button type="button" class="btn btn--sm btn--gold" data-mj-buka="negeri">Buka rundingan</button></div>'; } return w ? '<div class="banner banner--gold"><strong>🤝 Anda wakil runding</strong>Presiden menugaskan anda mendapatkan rakan gabungan bulan ini. <button type="button" class="btn btn--sm btn--gold" data-mj-buka="wakil">Buka rundingan</button></div>' : ''; }
  /** Kad janji gabungan (tab Tindakan › Kerajaan). */
  function kadJanji(p) {
    var l = M.janji(p), J = C.JANJI; if (!l.length) { return ''; }
    return '<section class="card mj-janji"><h2 class="card__title" style="margin:0 0 4px">📜 Janji gabungan</h2><p class="note"><span>Dijanjikan semasa membentuk kerajaan.</span> <span>Tidak ditunaikan: kestabilan gabungan ' + tolak(J.kestabilan) + ', hubungan gabungan ' + tolak(J.hubungan) + '.</span></p>' + l.map(function (x) {
      return '<div class="prkl-act"><div><b>' + esc(x.nama) + '</b><small>' + esc((x.kod === 'BEBAS' ? (x.negeri ? 'ADUN Bebas' : 'Ahli Parlimen Bebas') : x.kod) + ' · langkah ' + x.maju + ' / ' + x.langkah + ' · baki ' + x.baki + ' bulan') + '</small>' + (x.sebab ? '<small>' + esc(x.sebab) + '</small>' : '') + '</div><button type="button" class="btn btn--sm btn--gold" data-mj-janji="' + x.i + '"' + (x.sebab ? ' disabled' : '') + '>' + esc('Laksana (' + J.ap + ' AP, ' + rm(x.kos) + ')') + '</button></div>';
    }).join('') + '</section>';
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-mj-buka],[data-mj-janji]') : null; if (!b || b.disabled) { return; }
    if (b.getAttribute('data-mj-buka') === 'negeri') { negeri().then(async function (r) { if (UI().render) { UI().render(); } if (r && r.buka && W.NusaPRU_UI) { var K = W.MyPolitikKabinet, mb = K && K.maklumatMB ? K.maklumatMB(S.loadPlayer()) : null; if (mb && mb.boleh && W.NusaPRU_UI.menteriBesar) { await W.NusaPRU_UI.menteriBesar(); } else { W.NusaPRU_UI.lobi(); } } }); return; }
    if (b.hasAttribute('data-mj-buka')) { wakil().then(function (r) { if (r && r.buka && W.NusaPRU_UI) { W.NusaPRU_UI.lobi(); } }); return; }
    toast(M.majuJanji(Number(b.getAttribute('data-mj-janji')))); if (UI().render) { UI().render(); }
  });
  W.NusaMejaUI = { buka: buka, wakil: wakil, negeri: negeri, banner: banner, kadJanji: kadJanji };
})(window);
/* js/pemerintah.js */
;/* ==========================================================================
   Nusa Politik — js/pemerintah.js   (v16.27, maklum balas baris 116 dan 122)
   Siapa memerintah: Perdana Menteri, gabungan kerajaan dan kabinet persekutuan; Menteri Besar / Ketua Menteri / Premier dan EXCO negeri pemain.
   Untuk semua pemain (kerajaan atau pembangkang). NPC ialah watak rekaan. Rekod pertukaran disimpan setiap bulan.
   State: p.pemerintah = { pm:{nama,gab,sejak,anda}, mb:{nama,gab,sejak,anda,negeri}, sejarah:[{jwt:'pm'|'mb',nama,gab,dari,hingga,anda,negeri}] }
   ANDAIAN: sebelum PRU pertama, kerajaan persekutuan dilabel Kerajaan Perpaduan; pemimpin NPC yang gabungannya menang semula diganti selepas dua penggal.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPemerintah = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function KS() { return modul('MyPolitikKerusiSemasa', 'kerusi-semasa.js'); }
  function WK() { return modul('MyPolitikWakil', 'wakil.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function J() { return modul('MyPolitikJemaah', 'jemaah.js'); }
  function D() { return modul('MyPolitikData', 'data.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  var ETNIK = { DAP: 'cina', MCA: 'cina', MIC: 'india', GPS: 'melayu', SUPP: 'cina' }, MAKS_SEJARAH = 120;
  function ng(p) { return String((p && p.negeri) || ''); }
  function wilayah(p) { return /wilayah|kuala lumpur|putrajaya|labuan/i.test(ng(p)); }
  function lawan(p, kod, dun) { var A = modul('NusaPaparan', 'paparan.js'), l = A && A.lawanGab ? A.lawanGab(p, dun)[kod] : null; return l ? l.pendek || l.nama : kod; }
  function labelSendiri(p, dun) { var W = WK(), g = W ? W.labelGab(p) : 'BN'; if (!dun || g !== 'Perpaduan') { return g; } return /sarawak/i.test(ng(p)) ? 'GPS' : 'GRS'; }
  /** Gabungan yang memerintah: { gab, rakan:[], kerusi, jumlah, kami } atau null. */
  function kuasa(p, dun) {
    var kn = p && p.kerusiNasional; if (!kn) { return null; } var k = KS(), b = k && k.blok ? k.blok(p, dun) : null; if (!b) { return null; }
    var P = PR(), n = P && P.getPRU ? P.getPRU(p).nasional : null, sendiri = b.PARTI + b.RAKAN, kami = P && P.kerajaanSemasa ? P.kerajaanSemasa(p, dun ? 'ADUN' : 'MP') : null; if (kami === null) { kami = sendiri >= b.ambang; }
    var JK = !dun && !kami ? J() : null; if (JK && JK.dalamKerajaan(p) && sendiri >= b.ambang) { return { gab: labelSendiri(p, dun), rakan: kn.gabungan ? kn.gabungan.slice() : [], kerusi: sendiri, jumlah: b.jumlah, ambang: b.ambang, kami: true }; }   // v16.70 (baris 287): pemain dalam kabinet = gabungannya memerintah
    if (!dun && n && n.selesai && n.hasil === 'PEMBANGKANG' && n.tahun === kn.tahun && n.bulan === kn.bulan) { kami = false; }
    var MJ = dun ? modul('MyPolitikMeja', 'meja.js') : null, pj = kami && MJ && MJ.perjanjianNegeri ? MJ.perjanjianNegeri(p) : null;   // v16.28
    if (pj) { var gs = labelSendiri(p, true); return { gab: pj.mbRakan || gs, rakan: (pj.mbRakan ? [gs] : []).concat(pj.rakan.filter(function (x) { return x !== pj.mbRakan; })), kerusi: sendiri, jumlah: b.jumlah, ambang: b.ambang, kami: true, mbRakan: !!pj.mbRakan }; }
    if (kami) { return { gab: labelSendiri(p, dun), rakan: !dun && kn.gabungan ? kn.gabungan.slice() : [], kerusi: sendiri, jumlah: b.jumlah, ambang: b.ambang, kami: true, rakanPM: !dun && !!(n && n.rakanPM && n.tahun === kn.tahun) }; }
    var ph = b.PH >= b.PN, mx = Math.max(b.PH, b.PN); if (mx < b.ambang && mx + b.LAIN >= b.ambang) { return { gab: lawan(p, ph ? 'PH' : 'PN', dun), rakan: ['Bebas'], kerusi: mx + b.LAIN, jumlah: b.jumlah, ambang: b.ambang, kami: false }; }   // v16.70 (baris 296, 308): bukan semua gabungan masuk kerajaan
    return { gab: lawan(p, ph ? 'PH' : 'PN', dun), rakan: (ph ? b.PH : b.PN) >= b.ambang ? [] : [lawan(p, ph ? 'PN' : 'PH', dun)], kerusi: Math.max(b.PH, b.PN) >= b.ambang ? Math.max(b.PH, b.PN) : b.jumlah - sendiri, jumlah: b.jumlah, ambang: b.ambang, kami: false };
  }
  function nama(p, garam, gab) {
    var d = D(), r = S().rngBerbenih(String(p.id || '') + '|pemerintah|' + garam), et = ETNIK[gab] || 'melayu', j = r() < 0.86 ? 'L' : 'P'; if (!d || !d.janaNama) { return 'Pemimpin NPC'; }
    return awalan(p, garam) + d.janaNama(r, j, null, { etnik: et, polos: true, umur: 50 + Math.floor(r() * 14), tahun: parseInt(p.tahun, 10) });
  }
  /** v16.55 (baris 191): gelaran ketua kerajaan negeri ikut negeri. */
  function awalan(p, garam) { var n = /^(awal\|)?mb\|/.test(garam) ? ng(p) : ''; return /sarawak/i.test(n) ? 'Datuk Patinggi ' : /sabah|melaka|pinang/i.test(n) ? 'Datuk Seri ' : "Dato' Sri "; }
  function labelKetua(p) { var K = KB(); return K && K.labelKetua ? K.labelKetua(p) : 'Menteri Besar'; }
  /** v16.36 (baris 135): pemimpin sebelum permainan bermula (rekaan): 3 PM, 3 ketua kerajaan negeri, 3 Presiden parti. */
  function awal(p, jwt, sehingga) {
    if (p.pemerintah && p.pemerintah.asal && p.pemerintah.asal !== p.id) { p = Object.assign({}, p, { id: p.pemerintah.asal }); }   // v16.73 (baris 256): nama pemimpin awal tidak bertukar selepas tukar parti
    var r = S().rngBerbenih(String(p.id || '') + '|pemimpinAwal|' + jwt + '|' + (jwt === 'pm' ? '' : jwt === 'mb' ? ng(p) : p.parti)), t = sehingga, o = [], g = jwt === 'pm' ? ['PN', 'BN', 'BN'] : jwt === 'mb' ? [labelMula(p), labelMula(p), 'BN'] : [p.parti, p.parti, p.parti];
    if (jwt === 'mb' && /sarawak|sabah/i.test(ng(p))) { g[2] = 'BN'; }
    for (var i = 0; i < 3; i++) { var n = 3 + Math.floor(r() * 6); o.push({ jwt: jwt, nama: nama(p, 'awal|' + jwt + '|' + i + '|' + (jwt === 'pm' ? '' : jwt === 'mb' ? ng(p) : p.parti), g[i]), gab: g[i], dari: t - n, hingga: t, anda: false, negeri: jwt === 'mb' ? ng(p) : '', awal: true }); t -= n; }
    return o.reverse();
  }
  function presidenKini(p) { var O = modul('MyPolitikOrganisasi', 'organisasi.js'), P = PR(); try { if (P && P.adalahPresiden && P.adalahPresiden(p)) { return { nama: p.nama, anda: true }; } var k = O.getStruktur(p).induk.pusat.ketua; return k && k.nama ? { nama: k.nama, anda: false } : null; } catch (e) { return null; } }
  /** Senarai pemimpin satu jawatan, terkini dahulu: rekod permainan + pemimpin awal. */
  function senaraiPemimpin(p, k, jwt) {
    var rk = k.rekod, sj = rk.sejarah.filter(function (x) { return x.jwt === jwt && (jwt !== 'mb' || x.negeri === ng(p)) && (jwt !== 'presiden' || x.gab === p.parti); }), kini1 = rk[jwt], pertama = sj.length ? sj[0].dari : kini1 ? kini1.sejak : parseInt(p.tahun, 10), l = (p.parti === 'PSENDIRI' && jwt === 'presiden' ? [] : awal(p, jwt, pertama)).concat(sj);
    if (kini1) { l.push({ jwt: jwt, nama: kini1.anda ? p.nama : kini1.nama, gab: kini1.gab, dari: kini1.sejak, hingga: null, anda: !!kini1.anda }); } return l.reverse();
  }
  function sementara(p) { var P = PR(), q = P && P.getPRU ? P.getPRU(p) : null; return !!(q && ((q.aktif && !q.prnSatu) || (P.nasionalTertunggak && P.nasionalTertunggak(p)))); }
  /** Kira pemerintah semasa berdasarkan rekod lama (tulen: tidak menyimpan). */
  function kira(p) {
    var x = p.pemerintah && typeof p.pemerintah === 'object' ? salin(p.pemerintah) : { sejarah: [] }, K = KB(), kb = K ? K.getKabinet(p) : {}, lv = kb.hasGovernmentRole ? kb.roleLevel : '', kn = p.kerusiNasional || {}, kunci = kn.tahun ? kn.tahun + '-' + kn.bulan : 'mula', th = parseInt(p.tahun, 10);
    x.sejarah = Array.isArray(x.sejarah) ? x.sejarah : [];
    x.asal = x.asal || p.id; var tukarPt = !!(x.pt && x.pt !== p.parti); x.pt = p.parti;   // v16.73 (baris 256)
    /* v16.54 (baris 178): semasa pilihan raya dan rundingan, PM / MB lama kekal sebagai kerajaan sementara; rekod sisipan lama dibuang */
    [x.mb].concat(x.sejarah.filter(function (z) { return z.jwt === 'mb'; })).forEach(function (z) { if (z && !z.anda && z.nama && z.negeri === ng(p)) { z.nama = z.nama.replace(/^Dato' Sri /, awalan(p, 'mb|')); } });   // v16.55
    ['pm', 'mb'].forEach(function (z) { x.sejarah = x.sejarah.filter(function (s, i, l) { if (s.jwt !== z || s.anda || s.dari !== s.hingga) { return true; } var a = l.slice(0, i).filter(function (y) { return y.jwt === z; }).pop(), b = l.slice(i + 1).filter(function (y) { return y.jwt === z; })[0] || x[z]; return !(a && b && a.anda && b.anda && a.negeri === (b.negeri || '')); }); });
    if (sementara(p) && x.pm) { return { rekod: x, pusat: kuasa(p, false), negeri: wilayah(p) ? null : kuasa(p, true), sementara: true }; }
    function tetap(jwt, q, anda, nm) {
      var lama = x[jwt], gab = q ? q.gab : jwt === 'pm' ? 'Kerajaan Perpaduan' : labelMula(p), baru = null, n0 = jwt === 'mb' ? ng(p) : '';
      if (tukarPt && !anda && lama && !lama.anda && lama.kunci === kunci && lama.negeri === n0) { lama.gab = gab; return; }   // tukar parti: pemimpin sama, hanya label gabungan ikut perspektif baharu
      if (anda) { if (!lama || !lama.anda || lama.negeri !== n0) { baru = { nama: p.nama, anda: true, gab: gab, sejak: th, penggal: 1, kunci: kunci, negeri: n0 }; } else { lama.gab = gab; } }
      else if (jwt === 'pm' && nm && !x.pmParti && lama && !lama.anda && lama.gab === gab && lama.kunci === kunci) { lama.nama = nm; }   // v17.08: simpanan lama, sekali sahaja
      else if (!lama || lama.anda || lama.gab !== gab || lama.negeri !== n0 || (nm && lama.nama !== nm)) { baru = { nama: nm || nama(p, jwt + '|' + gab + '|' + kunci + '|' + n0 + '|' + (lama ? 1 : 0), gab), anda: false, gab: gab, sejak: th, penggal: 1, kunci: kunci, negeri: n0 }; }
      else if (lama.kunci !== kunci) { if (lama.penggal >= 2) { baru = { nama: nama(p, jwt + '|' + gab + '|' + kunci + '|' + n0, gab), anda: false, gab: gab, sejak: th, penggal: 1, kunci: kunci, negeri: n0 }; } else { lama.penggal++; lama.kunci = kunci; } }
      if (baru) { if (lama) { x.sejarah.push({ jwt: jwt, nama: lama.nama, gab: lama.gab, dari: lama.sejak, hingga: th, anda: !!lama.anda, negeri: lama.negeri || '' }); } x[jwt] = baru; }
    }
    var f = kuasa(p, false), s = wilayah(p) ? null : kuasa(p, true), JM = J(), l = f && f.kami && lv !== 'PERDANA_MENTERI' && JM ? JM.senarai(p) : null, np = l && l[0] && l[0].menteri;
    var pS = PR(), qS = pS && pS.getPRU ? pS.getPRU(p) : null;
    tetap('pm', f, lv === 'PERDANA_MENTERI', np); if (np) { x.pmParti = true; } if (wilayah(p)) { x.mb = null; } else if (qS && qS.prnSatu && qS.aktif && x.mb) { /* v16.54: kerajaan negeri sementara semasa PRN */ } else { tetap('mb', s, lv === 'MENTERI_BESAR', s && s.kami ? namaAnakMB(p) : null); }
    var pq = presidenKini(p), lp = x.presiden; if (pq && (!lp || lp.gab !== p.parti || !!lp.anda !== pq.anda || (!pq.anda && lp.nama !== pq.nama))) { if (lp) { x.sejarah.push({ jwt: 'presiden', nama: lp.nama, gab: lp.gab, dari: lp.sejak, hingga: th, anda: !!lp.anda, negeri: '' }); } x.presiden = { nama: pq.nama, anda: pq.anda, gab: p.parti, sejak: th }; }   // v16.36
    x.sejarah = x.sejarah.slice(-MAKS_SEJARAH); return { rekod: x, pusat: f, negeri: s };
  }
  /** v16.29: anak pemain yang dilantik MB / KM atas cadangan Presiden (js/keluarga-pilihan.js). */
  function namaAnakMB(p) { var a = p.keluarga && Array.isArray(p.keluarga.anak) ? p.keluarga.anak.filter(function (z) { return z.lantik && z.lantik.kod === 'mb'; })[0] : null; if (a) { return a.nama; } var WN = p.wakilMB ? modul('MyPolitikWakilNegeri', 'wakil-negeri.js') : null; return WN ? WN.nama(p) : null; }   // v17.32 (baris 441)
  function labelMula(p) { var n = ng(p).toLowerCase(); return /sarawak/.test(n) ? 'GPS' : /sabah/.test(n) ? 'GRS' : /kelantan|terengganu|kedah|perlis/.test(n) ? 'PN' : /johor|pahang|melaka|perak/.test(n) ? 'BN' : 'PH'; }
  /** Kabinet apabila gabungan lawan memerintah: [{ portfolio, menteri, timbalan }]. */
  function kabinetLawan(p, k) {
    var JM = J(), KD = root.MyPolitikKabinetData || modul('MyPolitikKabinetData', 'kabinet-data.js'), port = KD && KD.menteri ? KD.menteri.map(function (m) { return m.nama; }) : [], d = D(), kunci = k.rekod.pm.kunci + '|' + k.rekod.pm.gab, r = S().rngBerbenih(String(p.id || '') + '|kablawan|' + kunci), th = parseInt(k.rekod.pm.kunci, 10) || parseInt(p.tahun, 10);
    var campur = k.rekod.pm.gab === 'PH' ? [0.5, 0.35, 0.15] : k.rekod.pm.gab === 'PN' ? [0.92, 0.04, 0.04] : [0.7, 0.2, 0.1];
    function satu(islam) { var z = r(), e = islam || z < campur[0] ? 'melayu' : z < campur[0] + campur[1] ? 'cina' : 'india', j = r() < 0.75 ? 'L' : 'P'; return d && d.janaNama ? d.janaNama(r, j, null, { etnik: e, polos: true, tahun: th, umur: 40 + Math.floor(r() * 24) }) : 'Pemimpin NPC'; }
    var RPk = p.rapor ? modul('MyPolitikRapor', 'rapor.js') : null, hs = [{ portfolio: 'Perdana Menteri', menteri: k.rekod.pm.nama, jawatanParti: 'Presiden parti' }, { portfolio: 'Timbalan Perdana Menteri', menteri: satu(false) }].concat(port.map(function (nm) { var a = JM && JM.portfolioAgama && JM.portfolioAgama(nm); return { portfolio: nm, menteri: satu(a), timbalan: satu(a) }; })); hs = RPk ? RPk.pasang(p, hs) : hs; return KPg() ? KPg().pasang(p, hs, false) : hs;   // v16.56
  }
  /** EXCO negeri pemain: senarai kerajaan (js/exco.js) atau senarai lawan. */
  function KPg() { return modul('MyPolitikKeluargaPolitik', 'keluarga-politik.js'); }
  function exco(p, k) { var l = excoAsal(p, k); return l && KPg() ? KPg().pasang(p, l, true) : l; }
  function excoAsal(p, k) {
    var X = modul('MyPolitikExco', 'exco.js'); if (!X || !k.negeri && !k.rekod.mb) { return []; } if (!k.negeri || k.negeri.kami) { return X.senarai(p).map(function (x) { return { portfolio: x.portfolio, ikon: x.ikon, nama: x.nama, anda: !!x.anda }; }); }
    var d = D(), r = S().rngBerbenih(String(p.id || '') + '|excolawan|' + k.rekod.mb.kunci + '|' + k.rekod.mb.gab), g = k.rekod.mb.gab;
    return X.senarai(Object.assign({}, p, { kabinet: null, exco: null })).map(function (x) { var z = r(), e = x.id === 'exco_agama' || z < (g === 'PH' ? 0.55 : 0.88) ? 'melayu' : z < 0.95 ? 'cina' : 'india'; return { portfolio: x.portfolio, ikon: x.ikon, nama: d.janaNama(r, r() < 0.75 ? 'L' : 'P', null, { etnik: e, polos: true, umur: 38 + Math.floor(r() * 24) }) }; });
  }
  function kini(p) { var k = kira(p), lp = !k.rekod.pm.anda && k.pusat && k.pusat.kami && J() ? J().senarai(p) : null; return { pmParti: k.rekod.pm.anda ? '' : lp && lp[0] && lp[0].menteri === k.rekod.pm.nama && lp[0].jawatanParti || 'Presiden parti', pm: k.rekod.pm, mb: k.rekod.mb, labelMB: labelKetua(p), pusat: k.pusat, negeri: k.negeri, sejarah: k.rekod.sejarah, k: k }; }
  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p || p.tamat) { return { peristiwa: [] }; } var P = PR(); if (P && P.nasionalTertunggak && P.nasionalTertunggak(p)) { return { peristiwa: [] }; }
    var k = kira(p).rekod; if (JSON.stringify(k) !== JSON.stringify(p.pemerintah || null)) { Sv.applyEffects({}, { kiraTindakan: false, patch: { pemerintah: k } }); } return { peristiwa: [] };
  }
  return { sementara: sementara, kini: kini, kira: kira, kuasa: kuasa, kabinetLawan: kabinetLawan, exco: exco, senaraiPemimpin: senaraiPemimpin, prosesBulan: prosesBulan };
});
/* js/pemerintah-ui.js */
;/* ==========================================================================
   Nusa Politik — js/pemerintah-ui.js   (v16.27)
   Kad "Siapa memerintah" (tab Tindakan › Kerajaan) dan "Carta kepimpinan terkini" (tab Pemilihan).
   ========================================================================== */
(function (W) {
  'use strict';
  var G = W.MyPolitikPemerintah; if (!G) { return; } var buka = {};
  var esc = W.NusaAsas.esc;
  function nm(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function det(id, tajuk, isi) { return '<details class="pg-det" data-pg="' + id + '"' + (buka[id] ? ' open' : '') + '><summary>' + tajuk + '</summary>' + isi + '</details>'; }
  function tokoh(ikon, jwt, x, q, p, jp) {
    var gab = q ? [q.gab].concat(q.rakan) : [x.gab];
    return '<div class="pg-t' + (x.anda ? ' is-anda' : '') + '"><span class="pg-i" aria-hidden="true">' + ikon + '</span><div><small>' + esc(jwt) + '</small><b>' + nm(x.anda ? p.nama : x.nama) + (x.anda ? ' <span class="badge">Anda</span>' : '') + '</b>' + (jp ? '<small>' + esc(jp) + '</small>' : '') + '<div class="pg-g">' + gab.map(function (g) { return '<span class="pg-c">' + esc(g) + '</span>'; }).join('') + (q ? '<span class="pg-k">' + q.kerusi + ' / ' + q.jumlah + ' kerusi</span>' : '') + '</div><small>Sejak ' + x.sejak + '</small></div></div>';
  }
  function jadual(l) { return '<ul class="pg-j">' + l.map(function (r) { return '<li' + (r.anda ? ' class="is-anda"' : '') + '><small>' + (r.ikon ? esc(r.ikon) + ' ' : '') + '<span>' + esc(r.portfolio) + '</span></small><b>' + nm(r.menteri || r.nama || '') + (r.anda ? ' <span class="badge">Anda</span>' : '') + '</b>' + (r.jawatanParti && !r.anda ? '<small>' + esc(r.jawatanParti) + '</small>' : '') + (r.timbalan ? '<small><span>Timbalan:</span> ' + nm(r.timbalan) + '</small>' : '') + '</li>'; }).join('') + '</ul>'; }
  function kad(p) {
    try {
      if (!p || p.tamat) { return ''; } var k = G.kini(p), h = '<section class="card pg-kad"><h2 class="card__title" style="margin:0 0 6px">🏛️ Siapa memerintah</h2><div class="pg-2">' + tokoh('👑', 'Perdana Menteri', k.pm, k.pusat, p, k.pmParti) + (k.mb ? tokoh('🏞️', k.labelMB + ' ' + (p.negeri || ''), k.mb, k.negeri, p) : '') + '</div>' + (G.sementara(p) ? '<p class="note"><b>⏳ <span>Kerajaan sementara</span></b> · <span>Kabinet lama menjalankan tugas harian sehingga kerajaan baharu dibentuk.</span></p>' : '');
      if (!k.pusat) { h += '<p class="note">Kabinet dan bilangan kerusi dipaparkan selepas PRU pertama.</p>'; }
      else if (!k.pusat.kami) { h += det('kab', '🗂️ Kabinet persekutuan', jadual(G.kabinetLawan(p, k.k))); }
      else { h += '<p class="note">Senarai kabinet penuh ada dalam kad Jemaah Menteri di bawah.</p>'; }
      var XU = W.MyPolitikExco, papar = XU && (XU.adalahKetua(p) || XU.adalahExco(p)), ex = k.mb && !papar ? G.exco(p, k.k) : []; if (ex.length) { h += det('ex', '<span>📋 Barisan EXCO</span>&nbsp;' + nm(p.negeri || ''), jadual(ex)); }
      var SJ = [['pm', '👑', 'Perdana Menteri']].concat(k.mb ? [['mb', '🏞️', k.labelMB + ' ' + (p.negeri || '')]] : []).concat([['presiden', '🚩', 'Presiden parti']]);
      h += det('sj', '🕰️ Sejarah pemimpin', SJ.map(function (z) { var l = G.senaraiPemimpin(p, k.k, z[0]); return '<h3 class="pg-sh">' + z[1] + ' <span>' + esc(z[2]) + '</span></h3><ol class="pg-s">' + l.map(function (x) { return '<li><b>' + x.dari + '–' + (x.hingga || '<span>kini</span>') + '</b> ' + nm(x.nama) + (x.anda ? ' <span class="badge">Anda</span>' : '') + (z[0] === 'presiden' ? '' : ' <small>(<span>' + esc(x.gab) + '</span>)</small>') + '</li>'; }).join('') + '</ol>'; }).join(''));
      return h + '<p class="note" style="font-size:.76rem">Nama pemimpin lain ialah watak rekaan.</p></section>';
    } catch (e) { return ''; }
  }
  /** Carta kepimpinan parti terkini (tab Pemilihan). */
  function carta(p) {
    try {
      var O = W.MyPolitikOrganisasi, st = O && p && !p.tamat ? O.getStruktur(p) : null, i = st && st.induk; if (!i) { return ''; }
      function lajur(t, b) { if (!b || !b.ketua) { return ''; } return '<div class="pg-l"><h3>' + t + '</h3>' + [b.ketua, b.timbalan, b.naib].filter(function (x) { return x && x.nama; }).map(function (x) { return '<div' + (x.pemain ? ' class="is-anda"' : '') + '><small>' + esc(x.jawatan) + '</small><b>' + nm(x.nama) + (x.pemain ? ' <span class="badge">Anda</span>' : '') + '</b></div>'; }).join('') + '</div>'; }
      var KP = W.MyPolitikKeluargaPilihan, kl = KP && KP.dalamParti ? KP.dalamParti(p) : [];   // v16.30 (maklum balas baris 126)
      var h = lajur('Pusat', i.pusat) + lajur('Bahagian', i.bahagian) + lajur('Cawangan', i.cawangan); if (!h) { return ''; }
      return '<section class="card pg-carta"><h2 class="card__title" style="margin:0 0 4px">📊 Carta kepimpinan terkini</h2><p class="note">Dikemas kini setiap kali jawatan bertukar.</p><div class="pg-3">' + h + (kl.length ? '<div class="pg-l"><h3>Keluarga anda</h3>' + kl.map(function (x) { return '<div><small><span>' + esc(x.hubungan) + '</span> · <span>' + esc(x.jawatan) + '</span></small><b>' + nm(x.nama) + '</b></div>'; }).join('') + '</div>' : '') + '</div><button type="button" class="btn btn--sm btn--block" data-pg-struktur>Lihat carta penuh</button></section>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('toggle', function (ev) { var d = ev.target; if (d && d.hasAttribute && d.hasAttribute('data-pg')) { buka[d.getAttribute('data-pg')] = d.open; } }, true);
  W.document.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-pg-struktur]') : null; if (b) { var s = W.document.getElementById('btn-struktur'); if (s) { s.click(); } } });
  W.NusaPemerintahUI = { kad: kad, carta: carta };
})(window);
/* js/rapor.js */
;/* ==========================================================================
   Nusa Politik — js/rapor.js   (v16.56)
   Rapor kerajaan persekutuan setiap penggal (maklum balas baris 182, mockup dipersetujui). Semua pemain boleh membacanya.
     - Indeks Ekonomi / Kesihatan / Pendidikan / Integriti: ikut p.lpm (js/legasi-pm.js) jika ada; jika tidak, bergerak sendiri setiap bulan.
     - Rapor dikemas kini setiap Januari; rapor penuh dua bulan sebelum PRU; diarkib apabila PRU baharu selesai.
     - menteri(p): prestasi 8 Menteri utama (skor permainan), juga dipakai oleh js/usul-mp.js.
     - ganti: Menteri yang digugurkan selepas usul Dewan (js/jemaah.js dan js/pemerintah.js membaca namaGanti()).
   ANDAIAN: semua skor ialah angka simulasi, bukan penilaian kerajaan sebenar.
   State: p.rapor = { kunci, dari, v, tuju, ruu, siap, siap0, janji, k0, imej, papar, ganti:{portfolio:{nama,skor}}, sejarah:[] }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikRapor = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function L() { return modul('MyPolitikLegasiPM', 'legasi-pm.js'); }
  function PG() { return modul('MyPolitikPemerintah', 'pemerintah.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function JM() { return modul('MyPolitikJemaah', 'jemaah.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function b1(n) { return Math.round(n * 10) / 10; }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var CONFIG = { JANJI: 5, RUU: 0.75, PROJEK: 0.022, JANJI_BULAN: 0.075, SIDANG: [3, 7, 10], MAKS: 6 };
  var UKUR = [['ekonomi', '💹', 'Ekonomi'], ['kesihatan', '🏥', 'Kesihatan'], ['pendidikan', '🎓', 'Pendidikan'], ['integriti', '⚖️', 'Integriti'], ['diplomatik', '🌐', 'Diplomatik']];
  function DIP() { return modul('MyPolitikDiplomatik', 'diplomatik.js'); }   // v16.88 (baris 331)

  function kunci(p) { var k = p && p.kerusiNasional; return k && k.tahun ? String(k.tahunPL || k.tahun) : 'mula'; }
  function bn(p, g) { return S().rngBerbenih(String(p.id || 'nusa') + '|rapor|' + g); }
  function baharu(p, lama) {
    var k = kunci(p), r = bn(p, k), x = lama && Array.isArray(lama.sejarah) ? { sejarah: lama.sejarah.slice(-CONFIG.MAKS) } : { sejarah: [] }, lp = p.lpm && p.lpm.v ? p.lpm : null;
    x.kunci = k; x.dari = k === 'mula' ? parseInt(p.tahun, 10) : parseInt(k, 10); x.v = {}; x.tuju = {};
    ['ekonomi', 'kesihatan', 'pendidikan', 'integriti', 'alam'].forEach(function (u) { x.v[u] = lp ? lp.v[u] : lama && lama.v ? lama.v[u] : b1(52 + r() * 14); x.tuju[u] = b1(38 + r() * 44); });
    x.ruu = 0; x.siap = 0; x.siap0 = lp && lp.siap ? Object.keys(lp.siap).length : 0; x.janji = 0; x.imej = 0; x.ganti = {}; x.k0 = kedudukan(p, x); x.mula = idx(p); return x;
  }
  function kedudukan(p, x) { try { var M = L(); return M.kedudukan({ v: x.v, lain: M.getL(p).lain }); } catch (e) { return 0; } }
  function getR(p) { var x = p && p.rapor && typeof p.rapor === 'object' ? salin(p.rapor) : null; return x && x.v && x.kunci === kunci(p) ? x : baharu(p, x); }
  function indeks(p, x) { return p.lpm && p.lpm.v ? p.lpm.v : x.v; }
  function tamat(p) { var q = PR() && PR().getPRU ? PR().getPRU(p) : null; return q && q.tahunPRU ? q.tahunPRU : null; }
  function gab(p) { var k = null; try { k = PG().kini(p); } catch (e) { k = null; } return k && k.pusat ? k.pusat.gab : 'Kerajaan Perpaduan'; }
  function siapN(p, x) { return x.siap + Math.max(0, (p.lpm && p.lpm.siap ? Object.keys(p.lpm.siap).length : 0) - x.siap0); }
  function janjiN(p, x) {
    var K = KB(), kb = K ? K.getKabinet(p) : {}, j = null; if (kb.hasGovernmentRole && kb.roleLevel === 'PERDANA_MENTERI') { try { j = PR().janjiStatus(p); } catch (e) { j = null; } }
    return j && j.senarai && j.senarai.length ? { tepat: j.senarai.filter(function (z) { return z.kemajuan >= 60; }).length, jumlah: j.senarai.length } : { tepat: Math.min(CONFIG.JANJI, Math.floor(x.janji)), jumlah: CONFIG.JANJI };
  }

  /* ---------- prestasi Menteri ---------- */
  function pendek(nm) { return String(nm || '').replace(/^Menteri /, ''); }
  /** 8 portfolio utama: [{ portfolio, pendek, nama, skor, anda }] (skor 0-100). */
  function menteri(p) {
    var J = JM(), G = PG(), l = null; if (!J || !p || !p.kerusiNasional) { return []; }
    try { l = J.senarai(p) || G.kabinetLawan(p, G.kira(p)); } catch (e) { l = null; } if (!l) { return []; }
    var x = getR(p), K = KB(), kb = K ? K.getKabinet(p) : {}, kpi = p.ppm && p.ppm.menteri && p.ppm.menteri.kpi || {}, v = indeks(p, x), PADAN = { 'Menteri Pendidikan': 'pendidikan', 'Menteri Kesihatan': 'kesihatan', 'Menteri Ekonomi': 'ekonomi' };
    return J.CONFIG.UTAMA.map(function (nm) {
      var b = l.filter(function (z) { return z.portfolio === nm; })[0]; if (!b || !b.menteri) { return null; }
      var g = x.ganti && x.ganti[nm], r = bn(p, x.kunci + '|' + nm + '|' + (g ? g.n : 0)), s = 34 + r() * 48, r2 = bn(p, x.kunci + '|' + nm + '|' + p.tahun), anda = b.menteri === p.nama;
      s += (r2() - 0.5) * 12; if (PADAN[nm]) { s = s * 0.6 + v[PADAN[nm]] * 0.4; } if (nm === 'Menteri Luar Negeri' && DIP()) { var dn = DIP().nilai(p); s = s * 0.8 + dn * 0.2 - (dn < 30 ? 3 : 0); } if (g && g.cekap) { s = g.cekap + (r2() - 0.5) * 8; } if (typeof kpi[nm] === 'number') { s = kpi[nm]; } if (anda && typeof kb.governanceRating === 'number') { s = kb.governanceRating; }
      return { portfolio: nm, pendek: pendek(nm), nama: b.menteri, skor: Math.round(clamp(s, 5, 98)), anda: anda };
    }).filter(Boolean);
  }
  /** Nama Menteri pengganti bagi portfolio (selepas usul), atau null. */
  function namaGanti(p, nm) { var x = p && p.rapor; return x && x.ganti && x.kunci === kunci(p) && x.ganti[nm] ? x.ganti[nm].nama : null; }
  /** Pasang pengganti pada senarai kabinet [{portfolio, menteri}]. */
  function pasang(p, l) { if (!l || !p || !p.rapor || !p.rapor.ganti) { return l; } return l.map(function (z) { var g = z.menteri !== p.nama ? namaGanti(p, z.portfolio) : null; return g ? Object.assign({}, z, { menteri: g }) : z; }); }
  function gugurkan(p, nm) {
    var x = getR(p), n = (x.ganti[nm] ? x.ganti[nm].n : 0) + 1, r = bn(p, x.kunci + '|ganti|' + nm + '|' + n), D = modul('MyPolitikData', 'data.js'), J = JM(), islam = J && J.portfolioAgama && J.portfolioAgama(nm);
    x.ganti[nm] = { n: n, nama: "Dato' " + D.janaNama(r, islam || r() < 0.7 ? 'L' : 'P', null, { etnik: islam || r() < 0.7 ? 'melayu' : r() < 0.6 ? 'cina' : 'india', polos: true, umur: 42 + Math.floor(r() * 18), tahun: parseInt(p.tahun, 10) }) }; return x;
  }

  /* ---------- rapor ---------- */
  function gred(n) { var M = L(); return M && M.gred ? M.gred(n) : n >= 75 ? 'B+' : n >= 65 ? 'B' : n >= 50 ? 'C' : 'D'; }
  function kira(p, x0) {
    var x = x0 || getR(p), v = indeks(p, x), u = UKUR.map(function (z) { return { kod: z[0], ikon: z[1], nama: z[2], nilai: z[0] === 'diplomatik' ? (DIP() ? DIP().nilai(p) : 50) : Math.round(v[z[0]]) }; }), j = janjiN(p, x), s = siapN(p, x), k1 = kedudukan(p, { v: v });
    var pu = u.reduce(function (a, z) { return a + z.nilai; }, 0) / u.length, m = menteri(p).slice().sort(function (a, b) { return b.skor - a.skor; });
    var awal = Math.max(0, 1 - (idx(p) - (x.mula || 0)) / 24);   // awal penggal: belum sempat menunaikan janji
    var skor = Math.round(clamp(awal * 16 + pu * 0.75 + j.tepat / j.jumlah * 16 + Math.min(12, s * 4) + Math.min(7, x.ruu * 0.6) + (x.k0 - k1) * 2 + x.imej, 0, 100));
    return { awal: awal > 0.5, dari: x.dari, hingga: tamat(p), gab: gab(p), tahun: p.tahun, skor: skor, gred: gred(skor), ukur: u, ruu: x.ruu, siap: s, janji: j, k0: x.k0, k1: k1, baik: m[0] || null, lemah: m.length > 1 ? m[m.length - 1] : null,
      ayat: skor >= 85 ? 'Penggal yang dikenang rakyat.' : skor >= 65 ? 'Penggal yang membawa kemajuan.' : skor >= 50 ? 'Penggal yang stabil, tanpa banyak perubahan.' : 'Penggal yang sukar dan dikritik.' };
  }
  /** Rapor terkini untuk dipapar: { kini, sejarah } atau null (sebelum PRU pertama). */
  function ringkasan(p) { if (!p || p.tamat || !p.kerusiNasional) { return null; } var x = getR(p); return { kini: x.papar || kira(p, x), sejarah: x.sejarah.slice().reverse() }; }

  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.kerusiNasional) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !p.kerusiNasional) { return { peristiwa: ev }; }
    var lama = p.rapor && p.rapor.v ? salin(p.rapor) : null, r = (o && o.rng) || Math.random, x;
    if (lama && lama.kunci !== kunci(p)) { if (lama.papar) { lama.sejarah = (lama.sejarah || []).concat([Object.assign({}, lama.papar, { hingga: parseInt(kunci(p), 10) || p.tahun })]).slice(-CONFIG.MAKS); } x = baharu(p, lama); }
    else { x = lama || baharu(p, null); }
    if (x.idx === idx(p)) { return { peristiwa: ev }; } x.idx = idx(p);
    if (p.lpm && p.lpm.v) { Object.keys(x.v).forEach(function (u) { x.v[u] = p.lpm.v[u]; }); } else { Object.keys(x.v).forEach(function (u) { x.v[u] = b1(clamp(x.v[u] + (x.tuju[u] - x.v[u]) * 0.03 + (r() - 0.5) * 1.2, 5, 97)); }); }
    var b = parseInt(p.bulan, 10); if (CONFIG.SIDANG.indexOf(b) >= 0) { x.ruu += r() < CONFIG.RUU ? 1 : 0; }
    x.janji = Math.min(CONFIG.JANJI, x.janji + CONFIG.JANJI_BULAN * (0.4 + r() * 1.1)); if (!(L() && L().adalahPM(p)) && r() < CONFIG.PROJEK) { x.siap += 1; }
    var q = PR().getPRU(p), baki = q && q.tahunPRU && !q.aktif ? q.tahunPRU * 12 + q.bulanPRU - idx(p) : 99;
    if (!x.papar || b === 1) { x.papar = kira(p, x); if (b === 1) { ev.push({ jenis: 'rapor', mesej: '📊 Rapor kerajaan ' + p.tahun + ': Gred ' + x.papar.gred + '. Baca di Tindakan › Kerajaan.' }); } }
    if (baki === 2 && !x.penuh) { x.penuh = true; x.papar = Object.assign(kira(p, x), { penuh: true }); ev.push({ jenis: 'rapor', mesej: '📊 Rapor penuh kerajaan sebelum PRU: Gred ' + x.papar.gred + '. Baca di Tindakan › Kerajaan.' }); }
    Sv.applyEffects({}, { kiraTindakan: false, patch: { rapor: x } }); return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, UKUR: UKUR, getR: getR, kunci: kunci, menteri: menteri, namaGanti: namaGanti, pasang: pasang, gugurkan: gugurkan, kira: kira, ringkasan: ringkasan, prosesBulan: prosesBulan };
});
/* js/usul-mp.js */
;/* ==========================================================================
   Nusa Politik — js/usul-mp.js   (v16.56)
   Usul percaya / tidak percaya oleh mana-mana Ahli Parlimen, terhadap PM atau seorang Menteri (maklum balas baris 183, mockup dipersetujui).
     1. hantar(sasaran, jenis): Speaker menerima atau menolak; sekali setahun.
     2. Tiga hari kumpul undi: pujuk (belum pasti -> pihak anda), media (pihak lawan -> belum pasti), tarik balik, undi.
     3. undi(): setiap undi belum pasti dikira secara rawak; perlu 112. Usul yang tertangguh diundi pada akhir bulan.
   Terhadap PM: lulus = kerajaan tumbang (PRU mengejut). Terhadap Menteri: teguran sahaja; PM menggugurkan (60%) atau mempertahankan (40%).
   Pemain dalam kerajaan yang mengemukakan usul tidak percaya hilang jawatan kerajaan.
   ANDAIAN: semua peluang dan kesan ialah angka permainan.
   State: p.usulMP = { tahun, aktif:{ sasaran, nama, jenis, sokong, belum, bantah, hari, q }, sejarah:[] }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikUsulMP = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function DW() { return modul('MyPolitikDewan', 'dewan.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function RP() { return modul('MyPolitikRapor', 'rapor.js'); }
  function PG() { return modul('MyPolitikPemerintah', 'pemerintah.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function rng(o) { return (o && o.rng) || Math.random; }
  var CONFIG = {
    AMBANG: 112, JUMLAH: 222, HARI: 3, AP: { percaya: 2, tidak: 3 }, SPEAKER: { percaya: 0.85, tidak: 0.55, menteri: 0.65 }, PUJUK: { ap: 1, undi: [2, 5] }, MEDIA: { ap: 1, undi: [2, 5] }, TARIK: -2, GUGUR: 0.6,
    PM: { lulus: 3, gagal: -4 }, MENTERI: { gagal: -2, bela: -4 }, PERCAYA: { stabil: 10, hubungan: 5, gagal: -2 }
  };
  function getU(p) { var x = p && p.usulMP && typeof p.usulMP === 'object' ? salin(p.usulMP) : {}; x.tahun = Number(x.tahun) || 0; x.aktif = x.aktif || null; x.sejarah = Array.isArray(x.sejarah) ? x.sejarah : []; return x; }
  function kab(p) { var K = KB(); return K ? K.getKabinet(p) : {}; }
  function kerusiMP(p) { var P = PR(); return !!(P && P.pegang && P.pegang(p, 'MP')); }
  function kiraan(p) {
    var D = DW(), k = D && D.kerusi ? D.kerusi(p) : null; if (!k) { return null; } var B = modul('MyPolitikBebas', 'bebas.js'), st = B && B.statusBebas ? B.statusBebas(p).filter(function (s) { return s.jenis === 'MP'; })[0] : null, kj = k.kerajaanBN === false ? k.jumlah - k.BN : k.BN;
    if (st && k.kerajaanBN !== false) { kj -= 1; } if (st && st.sikap === 'kerajaan') { kj += 1; } return { kerajaan: kj, lawan: k.jumlah - kj, dalam: st ? st.sikap === 'kerajaan' : k.kerajaanBN !== false };
  }
  /** Sebab kad tidak boleh digunakan ('' jika boleh); null = kad tidak dipapar. */
  function halang(p) {
    if (!p || p.tamat || !kerusiMP(p) || !p.kerusiNasional || kab(p).roleLevel === 'PERDANA_MENTERI') { return null; }
    var q = PR().getPRU(p), d = p.dewan || {}, pb = p.pembangkang || {}; if (q.aktif || (PR().nasionalTertunggak && PR().nasionalTertunggak(p))) { return 'Parlimen dibubarkan.'; }
    if (d.tp || pb.tp) { return 'Usul Undi Tidak Percaya sedang berlangsung.'; } return getU(p).tahun === p.tahun ? 'Sekali setahun sahaja.' : '';
  }
  function peluangSpeaker(sasaran, jenis) { return jenis === 'percaya' ? CONFIG.SPEAKER.percaya : sasaran === 'pm' ? CONFIG.SPEAKER.tidak : CONFIG.SPEAKER.menteri; }
  function sasaran(p) {
    var G = PG(), pm = null; try { pm = G.kini(p).pm; } catch (e) { pm = null; } var l = [{ id: 'pm', portfolio: 'Perdana Menteri', nama: pm ? pm.nama : '', skor: null }];
    var m = RP() ? RP().menteri(p).filter(function (x) { return !x.anda; }).sort(function (a, b) { return a.skor - b.skor; }) : []; return l.concat(m.slice(0, 4).map(function (x, i) { return { id: x.portfolio, portfolio: x.portfolio, nama: x.nama, skor: x.skor, lemah: i === 0 }; }));
  }
  /** v17.66 (baris 518): jawatan kerajaan persekutuan sahaja; MB dan EXCO dilantik di peringkat negeri, jadi usul di Parlimen tidak melucutkannya. */
  function persekutuan(p) { var k = kab(p); return !!k.hasGovernmentRole && k.roleLevel !== 'MENTERI_BESAR' && k.roleLevel !== 'EXCO_NEGERI'; }
  /** Pecahan undi permulaan. */
  function mula(p, s, jenis) {
    var k = kiraan(p), pop = Number(kab(p).popularitiNasional) || 50, rp = RP() ? RP().getR(p) : null; if (rp && rp.papar) { pop = rp.papar.skor; }
    var goyah = clamp(0.05 + (60 - pop) / 100 * 0.12 + (s.skor != null ? (55 - s.skor) / 100 * 0.2 : 0), 0.02, 0.2), gK = Math.round(k.kerajaan * goyah), gL = Math.round(k.lawan * 0.06), belum = gK + gL, kj = k.kerajaan - gK, lw = k.lawan - gL;
    return jenis === 'percaya' ? { sokong: kj, belum: belum, bantah: lw } : { sokong: lw, belum: belum, bantah: kj };
  }
  function pUndi(p) { return clamp(0.4 + ((Number(p.reputasi) || 50) - 50) * 0.004, 0.25, 0.6); }
  /** Peluang tepat (binomial) sekurang-kurangnya `perlu` daripada n undi belum pasti menyokong. */
  function binom(n, q, perlu) { if (perlu <= 0) { return 1; } if (perlu > n) { return 0; } var a = [1], i, j; for (i = 0; i < n; i++) { var b = [1]; a.push(0); for (j = 0; j <= i + 1; j++) { b[j] = (a[j] || 0) * (1 - q) + (j ? a[j - 1] * q : 0); } a = b; } return a.slice(perlu).reduce(function (x, y) { return x + y; }, 0); }
  function keadaan(p) {
    var h = halang(p), x = getU(p); if (h === null && !x.aktif) { return null; } var a = x.aktif, ap = Number(p.ap) || 0;
    return { sebab: h || '', ap: ap, sasaran: a ? [] : sasaran(p), dalam: persekutuan(p), aktif: a ? Object.assign({ peluang: Math.round(binom(a.belum, pUndi(p), CONFIG.AMBANG - a.sokong) * 100), habis: a.hari > CONFIG.HARI }, a) : null, sejarah: x.sejarah.slice().reverse(), CONFIG: CONFIG };
  }
  function simpan(x, kesan, nama, patch) { var r = S().applyEffects(kesan || {}, { kiraTindakan: true, patch: Object.assign({ usulMP: x }, patch || {}), log: { tindakan: 'usul_mp', nama: nama, peringkat: 'ahli' } }); return r && r.ok ? { ok: true } : { ok: false, ralat: (r && r.ralat) || 'Gagal.' }; }
  function label(a) { return (a.jenis === 'percaya' ? 'Usul percaya' : 'Usul tidak percaya') + ' terhadap ' + a.portfolio; }

  function hantar(id, jenis, o) {
    var p = S().loadPlayer(), h = halang(p); if (h === null) { return { ok: false, ralat: 'Hanya Ahli Parlimen boleh mengemukakan usul.' }; } if (h) { return { ok: false, ralat: h }; }
    var s = sasaran(p).filter(function (z) { return z.id === id; })[0], ap = CONFIG.AP[jenis]; if (!s || !ap) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (id === 'pm' && jenis === 'tidak' && PR().bulanMandat && PR().bulanMandat(p) < 12) { return { ok: false, ralat: 'Tunggu 12 bulan selepas pilihan raya.' }; } if ((Number(p.ap) || 0) < ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }   // v17.00
    var x = getU(p), r = rng(o), a = Object.assign({ sasaran: id, portfolio: s.portfolio, nama: s.nama, jenis: jenis, hari: 1 }, mula(p, s, jenis)); x.tahun = p.tahun;
    if (r() >= peluangSpeaker(id, jenis)) { x.sejarah = x.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, portfolio: s.portfolio, jenis: jenis, hasil: 'tolak' }]).slice(-8); var t = simpan(x, { ap: -ap }, label(a) + ': ditolak Speaker'); return t.ok ? { ok: true, terima: false, mesej: 'Speaker menolak usul anda. Cuba lagi tahun depan.' } : t; }
    x.aktif = a; var g = simpan(x, { ap: -ap }, label(a) + ' dikemukakan'); if (!g.ok) { return g; } var hilang = null;
    if (jenis === 'tidak' && persekutuan(p) && KB().lucutJawatan) { hilang = KB().lucutJawatan('Anda mengemukakan usul terhadap kerajaan sendiri.'); }
    return { ok: true, terima: true, mesej: 'Speaker menerima usul anda. Kumpul undi dalam ' + CONFIG.HARI + ' hari.' + (hilang ? ' ' + hilang.mesej : ''), peristiwa: hilang ? [hilang] : [] };
  }
  function tindak(kod, o) {
    var p = S().loadPlayer(), x = getU(p), a = x.aktif, C = kod === 'pujuk' ? CONFIG.PUJUK : kod === 'media' ? CONFIG.MEDIA : null; if (!a || !C) { return { ok: false, ralat: 'Tiada usul.' }; } if (a.hari > CONFIG.HARI) { return { ok: false, ralat: 'Masa sudah tamat. Undi sekarang.' }; } if ((Number(p.ap) || 0) < C.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var r = rng(o), n = C.undi[0] + Math.floor(r() * (C.undi[1] - C.undi[0] + 1)); n = Math.min(n, kod === 'pujuk' ? a.belum : a.bantah); if (kod === 'pujuk') { a.belum -= n; a.sokong += n; } else { a.bantah -= n; a.belum += n; } a.hari += 1;
    var g = simpan(x, { ap: -C.ap }, kod === 'pujuk' ? 'Pujuk Ahli Parlimen (+' + n + ')' : 'Sidang media usul (' + n + ')'); return g.ok ? { ok: true, mesej: kod === 'pujuk' ? n + ' Ahli Parlimen kini bersama anda.' : n + ' Ahli Parlimen mula ragu selepas sidang media anda.' } : g;
  }
  function tarik() {
    var p = S().loadPlayer(), x = getU(p), a = x.aktif; if (!a) { return { ok: false, ralat: 'Tiada usul.' }; } x.aktif = null; x.sejarah = x.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, portfolio: a.portfolio, jenis: a.jenis, hasil: 'tarik' }]).slice(-8);
    var g = simpan(x, { reputasi: CONFIG.TARIK }, label(a) + ' ditarik balik'); return g.ok ? { ok: true, mesej: 'Usul ditarik balik. Reputasi ' + CONFIG.TARIK + '.' } : g;
  }
  function popKerajaan(p, n) { var K = KB(); if (K && K.laras && kab(S().loadPlayer()).hasGovernmentRole) { K.laras({ pop: n }); } var q = S().loadPlayer(), R = RP(); if (R) { var y = R.getR(q); y.imej = (y.imej || 0) + n; S().applyEffects({}, { kiraTindakan: false, patch: { rapor: y } }); } }
  function undi(o) {
    var p = S().loadPlayer(), x = getU(p), a = x.aktif; if (!a) { return { ok: false, ralat: 'Tiada usul.' }; }
    var r = rng(o), q = pUndi(p), t = 0, i; for (i = 0; i < a.belum; i++) { if (r() < q) { t += 1; } } var sokong = a.sokong + t, bantah = a.sokong + a.belum + a.bantah - sokong, lulus = sokong >= CONFIG.AMBANG, ev = [], rep = 0, m, hasil = lulus ? 'lulus' : 'gagal', patch = {}, akhir = '';
    if (a.jenis === 'percaya') { rep = lulus ? 0 : CONFIG.PERCAYA.gagal; m = lulus ? 'Usul percaya LULUS.' : 'Usul percaya GAGAL.'; }
    else if (a.sasaran === 'pm') { rep = lulus ? CONFIG.PM.lulus : CONFIG.PM.gagal; m = lulus ? 'Usul tidak percaya terhadap Perdana Menteri LULUS. Kerajaan tumbang.' : 'Usul tidak percaya terhadap Perdana Menteri GAGAL.'; }
    else { rep = lulus ? 0 : CONFIG.MENTERI.gagal; m = lulus ? 'Teguran terhadap Menteri LULUS.' : 'Teguran terhadap Menteri GAGAL.'; }
    if (lulus && a.jenis === 'percaya') {
      var d = salin(p.dewan || {}); d.laras = (Number(d.laras) || 0) + CONFIG.PERCAYA.stabil; patch.dewan = d; akhir = 'Kestabilan kerajaan +' + CONFIG.PERCAYA.stabil + '.';
      var k = kiraan(p); if (k && k.dalam) { var pr = salin(PR().getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + CONFIG.PERCAYA.hubungan, 0, 100); patch.pru = pr; akhir += ' Hubungan dengan PM +' + CONFIG.PERCAYA.hubungan + '.'; }
    }
    x.aktif = null; x.sejarah = x.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, portfolio: a.portfolio, jenis: a.jenis, hasil: hasil, sokong: sokong, bantah: bantah }]).slice(-8);
    var g = simpan(x, rep ? { reputasi: rep } : {}, label(a) + ': ' + hasil + ' (' + sokong + ')', patch); if (!g.ok) { return g; }
    if (lulus && a.jenis === 'tidak' && a.sasaran !== 'pm') {
      if (r() < CONFIG.GUGUR) { var y = RP().gugurkan(S().loadPlayer(), a.sasaran); S().applyEffects({}, { kiraTindakan: false, patch: { rapor: y } }); akhir = 'PM menggugurkan Menteri. Pengganti: ' + y.ganti[a.sasaran].nama + '.'; }
      else { popKerajaan(p, CONFIG.MENTERI.bela); akhir = 'PM mempertahankan Menteri. Populariti kerajaan ' + CONFIG.MENTERI.bela + '.'; }
    }
    ev.push({ jenis: 'usul_mp', mesej: '📜 ' + m + ' ' + sokong + ' sokong, ' + bantah + ' bantah.' + (akhir ? ' ' + akhir : '') });
    if (lulus && a.jenis === 'tidak' && a.sasaran === 'pm') { var z = PR().isytihar('krisis', o); if (z && z.peristiwa) { ev = ev.concat(z.peristiwa); } }
    return { ok: true, lulus: lulus, sokong: sokong, bantah: bantah, reputasi: rep, tajuk: m, akhir: akhir, mesej: ev[0].mesej, peristiwa: ev };
  }
  /** Usul yang masih terbuka diundi pada akhir bulan. */
  function prosesBulan(o) { var p = S() && S().loadPlayer(), x = p ? getU(p) : null; if (!p || p.tamat || !x.aktif) { return { peristiwa: [] }; } if (!kerusiMP(p) || PR().getPRU(p).aktif) { x.aktif = null; S().applyEffects({}, { kiraTindakan: false, patch: { usulMP: x } }); return { peristiwa: [] }; } return { peristiwa: undi(o).peristiwa || [] }; }
  return { CONFIG: CONFIG, getU: getU, halang: halang, kiraan: kiraan, sasaran: sasaran, peluangSpeaker: peluangSpeaker, binom: binom, keadaan: keadaan, hantar: hantar, tindak: tindak, tarik: tarik, undi: undi, prosesBulan: prosesBulan };
});
