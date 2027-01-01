/* ==========================================================================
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
