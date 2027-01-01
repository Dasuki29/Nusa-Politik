/* ==========================================================================
   Nusa Politik — js/tukar-gabungan.js   (v16.47, baris 154, mockup v16-tukar-gabungan dipersetujui)
   Presiden parti sedia ada menukar haluan parti: kekal, bersendirian, atau menyertai gabungan lain.
     1. Undian Majlis Tertinggi (3 AP, satu daripada tiga hujah): sokongan mesti melebihi 50%.
     2. Bersendirian: berkuat kuasa serta-merta. Gabungan lain: mohon (kuota ditawarkan / minta 2 lagi), keputusan selepas 3 bulan.
     3. Kerusi di Dewan tidak berubah; blok disusun semula (gabungan-sendiri.js tukarBlok). Jawatan Kabinet dilucut.
   Had: sekali setiap penggal; ditutup 6 bulan sebelum PRU; kembali ke gabungan lama selepas 24 bulan.
   v16.83 (baris 261, 318, 324; mockup v16-parti-teras): parti teras (UMNO, PAS, PKR, DAP) dan WARISAN turut boleh bertukar haluan.
     Teras: dua undian (Majlis Tertinggi > 50%, perhimpunan khas 60%), sekali setiap 5 tahun, ditutup 12 bulan sebelum PRU.
     Teras yang bersendirian kekal menggunakan enjin partinya sendiri (wakil = null); rakan gabungan lama dikira dalam Bebas & lain-lain (kini.lain).
     Haluan BAHARU: gabungan sendiri bersama 2-3 parti rekaan (kini.baharu). Kerajaan negeri (kerusi DUN) tidak berubah apabila teras bersendirian.
   GPS, parti Sabah lain dan PSENDIRI (sistem sendiri) tidak terlibat.
   Keadaan: p.tg = { parti, kini:{ kod:'BN'|'PH'|'PN'|'SOLO', i, kuota }|null, undi:{ haluan, i }, mohon:{ kod, q, n, i }, larang:{ kod: idx }, penggal, tunggu, mt, rekod:[] }.
     kini = null bermakna parti berada di gabungan asalnya; semua logik parti asal kekal.
     Kod wakil gabungan dibaca melalui gabungan-sendiri.js wakilKod / kodP ('TGSOLO' = bersendirian).
   ANDAIAN: semua angka ialah angka permainan, bukan ramalan pendirian parti sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  root.MyPolitikTukarGabungan = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function G() { return modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    KEKAL: { ap: 2, hub: 6 }, UNDI: { ap: 3, asas: 46, rawak: 6, sah: 6, tunggu: 6, gagal: -1 }, MOHON: { ap: 2, bulan: 3, asas: 42, minta: 2, mintaPeluang: -10, tunggu: 6 },
    TUTUP: 6, LARANG: 24, REPUTASI: -3, HUB_BARU: 55, SOLO: -4, MASUK: 12, BEBAS: 0.3, TENTANG: 8,
    HUJAH: {
      kerusi: { ikon: '📈', nama: 'Lebih banyak kerusi', ket: 'Menarik minat calon', sokong: 6, hub: 0 },
      dasar: { ikon: '⚖️', nama: 'Dasar lebih dekat', ket: 'Menarik minat penyokong lama', sokong: 4, hub: 0 },
      gagal: { ikon: '🔥', nama: 'Gabungan sekarang gagal', ket: 'Menarik minat belia', sokong: 9, hub: -15 }
    },
    ASAL: { MCA: 'BN', MIC: 'BN', PPP: 'BN', AMANAH: 'PH', BERSATU: 'PN', PEJUANG: 'PN', MUDA: 'SOLO', PSM: 'SOLO', BERSAMA: 'SOLO', BERJASA: 'SOLO', UMNO: 'BN', PAS: 'PN', PKR: 'PH', DAP: 'PH', WARISAN: 'SOLO' },
    TERAS: { ap: 3, khas: 60, asas: 52, rawak: 5, jeda: 60, tutup: 12, reputasi: -5, gagal: { perwakilan: -6 }, tumbang: 0.5, solo: 0.9, baharu: { ap: 4, myr: 40000, rakan: [2, 3], undi: 2 } },
    KUOTA: { BERSATU: 24, AMANAH: 18, MCA: 14, MIC: 8, MUDA: 6, BERSAMA: 5, PSM: 4, BERJASA: 4, PPP: 3, PEJUANG: 3, UMNO: 95, PAS: 80, PKR: 60, DAP: 50, WARISAN: 8 },
    DASAR: { MUDA: { BN: -4, PH: 14, PN: -6 }, PSM: { BN: -14, PH: 10, PN: -16 }, BERSAMA: { BN: -4, PH: 6, PN: -10 }, PEJUANG: { BN: 0, PH: -6, PN: 12 }, BERJASA: { BN: 4, PH: -20, PN: 14 },
      MCA: { BN: 16, PH: 4, PN: -8 }, MIC: { BN: 16, PH: 4, PN: 2 }, PPP: { BN: 12, PH: 2, PN: 4 }, AMANAH: { BN: -2, PH: 16, PN: -8 }, BERSATU: { BN: 4, PH: -4, PN: 16 }, UMNO: { BN: 16, PH: 4, PN: 6 }, PAS: { BN: 6, PH: -20, PN: 16 }, PKR: { BN: 4, PH: 16, PN: -14 }, DAP: { BN: -2, PH: 16, PN: -26 }, WARISAN: { BN: -2, PH: 12, PN: -8 } },
    WAKIL: { BN: 'UMNO', PH: 'PKR', PN: 'PAS', SOLO: 'TGSOLO' },
    NAMA: { BN: 'Barisan Nasional', PH: 'Pakatan Harapan', PN: 'Perikatan Nasional', SOLO: 'Bersendirian', BLOK: 'Blok Progresif' }, WARNA: { BN: '#0B3B8C', PH: '#C8102E', PN: '#0B6470', SOLO: '#555B66', BLOK: '#5B2A86' },
    PARTI: { MCA: 'Persatuan Cina Malaysia', MIC: 'Kongres India Malaysia', PPP: 'Parti Progresif Penduduk', AMANAH: 'Parti Amanah Negara', BERSATU: 'Parti Pribumi Bersatu Malaysia', PEJUANG: 'Parti Pejuang Tanah Air', MUDA: 'Ikatan Demokratik Malaysia', PSM: 'Parti Sosialis Malaysia', BERSAMA: 'Parti Bersama Malaysia', BERJASA: 'BERJASA', UMNO: 'UMNO', PAS: 'Parti Islam Se-Malaysia', PKR: 'Parti Keadilan Rakyat', DAP: 'Parti Tindakan Demokratik', WARISAN: 'Parti Warisan' }
  };
  function layak(p) { return !!(p && CONFIG.ASAL[p.parti]); }
  function getT(p) { var t = p && p.tg; return t && t.parti === p.parti ? t : { parti: p && p.parti, kini: null, larang: {}, rekod: [] }; }
  /** Kod haluan yang bukan gabungan asal: 'BN' | 'PH' | 'PN' | 'SOLO' | null. */
  function kini(p) { var k = p && p.tg && layak(p) ? getT(p).kini : null; return k && CONFIG.WAKIL[k.kod] ? k.kod : null; }
  function teras(p) { return !!p && /^(UMNO|PAS|PKR|DAP)$/.test(p.parti); }
  /** Parti teras yang bersendirian (atau mengetuai gabungan baharu): enjin parti sendiri kekal. */
  function soloTeras(p) { return teras(p) && kini(p) === 'SOLO'; }
  /** Undi kerusi pemain apabila partinya bersendirian. */
  function undiSolo(p) { return !teras(p) ? CONFIG.SOLO : p.parti === 'PAS' && /kelantan|terengganu|kedah|perlis/i.test(p.negeri || '') ? -2 : p.parti === 'DAP' ? -3 : -6; }
  function baharu(p) { var k = p && p.tg ? getT(p).kini : null; return k && k.baharu ? k.baharu : null; }
  function wakil(p) { var k = kini(p); return k && !soloTeras(p) ? CONFIG.WAKIL[k] : null; }
  function semasa(p) { return kini(p) || CONFIG.ASAL[p.parti]; }
  function dalamGab(p) { return semasa(p) !== 'SOLO'; }
  function labelKini(p) { var k = semasa(p); return k === 'SOLO' && !kini(p) && (p.parti === 'MUDA' || p.parti === 'PSM') ? 'BLOK' : k; }
  function pres(p) { var P = PRU(); return !!(P && P.adalahPresiden && P.adalahPresiden(p)); }
  function hubungan(p) { return Math.round(G().hubungan(p)); }
  function kitar(p) { var pr = PRU().getPRU(p); return { baki: (Number(pr.tahunPRU) || 0) * 12 + (Number(pr.bulanPRU) || 1) - idx(p), kunci: (pr.tahunPRU || 0) + '-' + (pr.bulanPRU || 1), pr: pr }; }
  var BUKAN = 'Hanya Presiden parti boleh buat ini.';

  /* ---------- syarat ---------- */
  function semakUmum(p) {
    if (!layak(p)) { return 'Tidak berkenaan.'; } if (p.tamat) { return 'Kerjaya sudah tamat.'; } if (!pres(p)) { return BUKAN; } var k = kitar(p), pr = k.pr, t = getT(p);
    if (pr.aktif) { return 'Pilihan raya sedang berlangsung.'; } if (pr.nasional && !pr.nasional.selesai) { return 'Selesaikan rundingan kerajaan dahulu.'; }
    var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.getKabinet && K.getKabinet(p).roleLevel === 'PERDANA_MENTERI') { return 'Perdana Menteri tidak boleh menukar gabungan.'; }
    if (teras(p)) { var TC = CONFIG.TERAS; if (t.pindahI && idx(p) - t.pindahI < TC.jeda) { return 'Boleh bertukar haluan semula dalam ' + (TC.jeda - idx(p) + t.pindahI) + ' bulan.'; } return k.baki >= 0 && k.baki < TC.tutup ? 'Ditutup 12 bulan sebelum PRU.' : ''; }
    if (t.penggal === k.kunci) { return 'Parti sudah bertukar haluan dalam penggal ini.'; } if (k.baki >= 0 && k.baki < CONFIG.TUTUP) { return 'Ditutup 6 bulan sebelum PRU.'; } return '';
  }
  function semakUndi(p, haluan) {
    var e = semakUmum(p), t = getT(p); if (e) { return e; } if (haluan !== 'SOLO' && haluan !== 'GAB' && !(haluan === 'BAHARU' && teras(p))) { return 'Pilih haluan dahulu.'; } if (haluan === 'SOLO' && !dalamGab(p)) { return 'Parti anda sudah bersendirian.'; } if (undiMenunggu(p)) { return 'Perhimpunan khas belum mengundi.'; }
    if (t.mohon) { return 'Permohonan sedang dinilai.'; } if (undiSah(p)) { return 'Majlis Tertinggi sudah bersetuju.'; } if (t.tunggu && idx(p) < t.tunggu) { return 'Boleh dibawa semula dalam ' + (t.tunggu - idx(p)) + ' bulan.'; }
    return (Number(p.ap) || 0) < CONFIG.UNDI.ap ? 'AP tidak mencukupi.' : '';
  }
  function undiSah(p) { var u = getT(p).undi; return !!u && u.haluan === 'GAB' && (!teras(p) || !!u.khas) && idx(p) - u.i <= CONFIG.UNDI.sah; }
  /** v16.83: undian kedua parti teras. */
  function undiMenunggu(p) { var u = getT(p).undi; return teras(p) && u && !u.khas && idx(p) - u.i <= CONFIG.UNDI.sah ? u : null; }
  function sokonganKhas(p, hujah) { var h = CONFIG.HUJAH[hujah] || { sokong: 0 }, u = undiMenunggu(p); return Math.round(clamp(CONFIG.TERAS.asas + h.sokong + (((p.kesetiaan && Number(p.kesetiaan.perwakilan)) || 50) - 50) / 3 + ((Number(p.reputasi) || 50) - 50) / 6 + (dalamGab(p) ? (50 - hubungan(p)) / 6 : 2) - (u && u.haluan !== 'GAB' ? 2 : 0), 15, 90)); }
  function semakKhas(p) { var e = semakUmum(p); return e || (!undiMenunggu(p) ? 'Perlu persetujuan Majlis Tertinggi dahulu.' : (Number(p.ap) || 0) < CONFIG.TERAS.ap ? 'AP tidak mencukupi.' : ''); }
  /** o: { sikap:'sokong'|'bangkang', baharu:{ nm, sk, rakan }, rng } */
  function undiKhas(hujah, o) {
    o = o || {}; var p = S().loadPlayer(), e = semakKhas(p), H = CONFIG.HUJAH[hujah], C = CONFIG.TERAS; if (e) { return { ok: false, ralat: e }; } if (!H) { return { ok: false, ralat: 'Pilih satu hujah.' }; }
    var u = undiMenunggu(p), t = salin(getT(p)), bh = null; if (u.haluan === 'BAHARU') { bh = o.baharu || {}; var eB = semakBaharu(p, bh); if (eB) { return { ok: false, ralat: eB }; } }
    var r = o.rng || S().rngBerbenih(String(p.id) + '|tg-khas|' + idx(p)), n = Math.round(clamp(sokonganKhas(p, hujah) + (r() * 2 - 1) * C.rawak, 5, 95)), lulus = n >= C.khas;
    if (lulus) { t.undi = Object.assign({}, t.undi, { khas: n }); } else { t.undi = null; t.tunggu = idx(p) + CONFIG.UNDI.tunggu; }
    var h = simpan(t, Object.assign({ ap: -C.ap }, lulus ? {} : { kesetiaan: C.gagal }), ['tg_undi', 'Perhimpunan khas: ' + (lulus ? 'bersetuju' : 'menolak') + ' (' + n + '%)'], null, true); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    if (!lulus) { return { ok: true, lulus: false, n: n, mesej: 'Perhimpunan khas menolak cadangan anda: ' + n + '%, perlu ' + C.khas + '%. Sokongan Perwakilan ' + C.gagal.perwakilan + '.' }; }
    if (u.haluan === 'GAB') { return { ok: true, lulus: true, n: n, mesej: 'Perhimpunan khas bersetuju (' + n + '%). Pilih gabungan untuk dipohon.' }; }
    var q = pindah('SOLO', 0, Object.assign({}, o, { baharu: bh })); return q.ok ? { ok: true, lulus: true, n: n, tumbang: q.tumbang, mesej: 'Perhimpunan khas bersetuju (' + n + '%). ' + q.mesej } : q;
  }
  function semakBaharu(p, b) {
    var B = CONFIG.TERAS.baharu, GG = G(), l = (b.rakan || []).filter(function (z, i, a) { return GG.CONFIG.RAKAN[z] && a.indexOf(z) === i; }), e = GG.semakNamaGS(p, b.nm, b.sk); if (e) { return e; } if (l.length < B.rakan[0] || l.length > B.rakan[1]) { return 'Pilih 2 atau 3 parti rakan.'; }
    return (Number(p.ap) || 0) < CONFIG.TERAS.ap ? 'AP tidak mencukupi.' : (Number(p.myr) || 0) < B.myr ? 'Dana tidak mencukupi.' : '';
  }
  /** Kerajaan persekutuan jika parti anda keluar: { sebelum, anda, baki, kerajaan, tumbang } atau null (belum ada PRU). */
  function kesanKerajaan(p) { var A = modul('NusaPaparan', 'paparan.js'), v = A && A.kerusiGabungan ? A.kerusiGabungan(p) : null, k = p.kerusiNasional; if (!v || !k || typeof k.parti !== 'number') { return null; } var st = PRU().semuaStatus(p).filter(function (z) { return z.jenis === 'MP'; })[0], gv = v.kerajaanBN && !(st && st.kerajaan === false && k.tolakKerajaan); return { sebelum: v.BN, anda: k.parti, baki: v.BN - k.parti, kerajaan: gv, tumbang: gv && v.BN - k.parti < v.ambang }; }
  /** Mata kerusi parti dalam gabungan baharu (parti rekaan); deterministik. */
  function kerusiBaharu(p, th, b) { var z = baharu(p); return z ? G().kerusiRakan(p, th, b, z.rakan).reduce(function (a, x) { return a + x.n; }, 0) : 0; }
  /** PRU: parti teras bersendirian. kp = { parti, rakan } enjin parti. Pulang { parti, rakan, lain }. */
  function kerusiSolo(p, kp, th, b) { var r = baharu(p) ? kerusiBaharu(p, th, b) : 0, n = Math.round(kp.parti * CONFIG.TERAS.solo); return { parti: n, rakan: r, lain: Math.max(0, Math.min(222 - n - r, kp.rakan + kp.parti - n - r)) }; }
  /** Susun semula kerusi Parlimen apabila teras bertukar haluan. ke: 'SOLO' | 'BN' | 'PH' | 'PN'. Pulang { kerusiNasional, kerusiSejarah, lain } atau {}. */
  function blokTeras(p, ke) {
    var k = p.kerusiNasional, A = modul('NusaPaparan', 'paparan.js'); if (!k || typeof k.parti !== 'number' || !A || !A.kerusiGabungan) { return {}; }
    var asal = CONFIG.ASAL[p.parti], g0 = semasa(p), own = k.parti, v = A.kerusiGabungan(p), L = Number(getT(p).kini && getT(p).kini.lain) || 0, z;                  // z = { PH, PN, lain, bebas } mengikut slot parti teras bersendirian
    if (g0 === 'SOLO') { L = Math.min(L, v.LAIN + k.rakan); z = { PH: v.PH, PN: v.PN, lain: L, bebas: v.LAIN + k.rakan - L }; }
    else if (g0 === asal) { var t = A.tolakKerajaan(k), vt = A.kerusiGabungan(Object.assign({}, p, { kerusiNasional: t })); z = { PH: vt.PH, PN: vt.PN, lain: Math.max(0, t.bebas - k.bebas), bebas: Math.min(t.bebas, k.bebas) }; }
    else {
      var pp = g0 === 'PN' ? v.PH + v.PN : v.BN - own + v.PH, pn = g0 === 'PN' ? v.BN - own : v.PN, n1 = Math.round(pp * 0.42);
      z = p.parti === 'PAS' ? { PH: pp - n1, PN: n1, lain: pn } : p.parti === 'UMNO' ? { PH: Math.round(pp * 0.9), PN: pn, lain: pp - Math.round(pp * 0.9) } : { PH: n1, PN: pn, lain: pp - n1 }; z.bebas = v.LAIN;
    }
    var n = { tahun: k.tahun, bulan: k.bulan, parti: own, rakan: 0, bebas: z.bebas, ubah: { PH: 0, PN: 0 } }; if (k.tahunPL) { n.tahunPL = k.tahunPL; }
    if (ke === 'SOLO') { n.bebas += z.lain; n.pecah = { PH: z.PH, PN: z.PN }; }
    else if (ke === asal) { n.rakan = z.lain; n.pecah = { PH: z.PH, PN: z.PN }; }
    else {
      var a = p.parti === 'PAS' ? { pp: z.PH + z.PN, pn: z.lain } : { pp: z.PH + z.lain, pn: z.PN }, h = Math.round(a.pp * 0.58);
      if (ke === 'PN') { n.rakan = a.pn; n.pecah = { PH: h, PN: a.pp - h }; } else { n.rakan = a.pp; n.pecah = { PH: 0, PN: a.pn }; n.gabungan = [ke === 'BN' ? 'PH' : 'BN']; }
    }
    n.pembangkang = 222 - n.parti - n.rakan - n.bebas; n.kerajaan = n.parti + n.rakan >= 112;
    if (k.dun) { n.dun = salin(k.dun); if (ke === 'SOLO' || ke === asal) { delete n.dun.lab; } else if (!n.dun.lab) { n.dun.lab = { bn: A.labelBN(p, true), lw: A.lawanGab(p, true) }; } }                                       // v16.83 (baris 318): kerajaan negeri diuruskan berasingan
    return { kerusiNasional: n, kerusiSejarah: (p.kerusiSejarah || []).filter(function (x) { return !(x.tahun === k.tahun && x.bulan === k.bulan); }), lain: z.lain };
  }
  /** Anggaran sokongan Majlis Tertinggi (%). */
  function sokongan(p, haluan, hujah) {
    var h = CONFIG.HUJAH[hujah] || { sokong: 0 }, s = CONFIG.UNDI.asas + h.sokong + ((Number(p.reputasi) || 50) - 50) / 5 + (((p.kesetiaan && Number(p.kesetiaan.ajk)) || 50) - 50) / 5 + (dalamGab(p) ? (50 - hubungan(p)) / 5 : 3) - (haluan === 'SOLO' ? 3 : 0); return Math.round(clamp(s, 15, 85));
  }
  function simpan(t, kes, log, patch, kira) { return S().applyEffects(kes || {}, { kiraTindakan: !!kira, pindahan: true, patch: Object.assign({ tg: t }, patch || {}), log: log ? { tindakan: log[0], nama: log[1], peringkat: 'pusat' } : undefined }); }
  function pruHub(p, h) { var pr = salin(PRU().getPRU(p)); pr.hubunganGabungan = clamp(h, 0, 100); return pr; }

  /* ---------- tindakan ---------- */
  function semakKekal(p) { return !layak(p) ? 'Tidak berkenaan.' : !pres(p) ? BUKAN : !dalamGab(p) ? 'Parti anda tiada gabungan.' : getT(p).mt === idx(p) ? 'Sudah dibuat bulan ini.' : (Number(p.ap) || 0) < CONFIG.KEKAL.ap ? 'AP tidak mencukupi.' : ''; }
  function kekal() {
    var p = S().loadPlayer(), e = semakKekal(p); if (e) { return { ok: false, ralat: e }; } var t = salin(getT(p)), h = clamp(hubungan(p) + CONFIG.KEKAL.hub, 0, 100); t.mt = idx(p); t.undi = null;
    var r = simpan(t, { ap: -CONFIG.KEKAL.ap }, ['tg_kekal', 'Mengukuhkan hubungan dengan ' + CONFIG.NAMA[semasa(p)]], { pru: pruHub(p, h) }, true); return r.ok ? { ok: true, mesej: 'Parti anda kekal dalam ' + CONFIG.NAMA[semasa(p)] + '. Hubungan kini ' + h + '.' } : { ok: false, ralat: r.ralat };
  }
  function undi(haluan, hujah, o) {
    var p = S().loadPlayer(), e = semakUndi(p, haluan), H = CONFIG.HUJAH[hujah], C = CONFIG.UNDI; if (e) { return { ok: false, ralat: e }; } if (!H) { return { ok: false, ralat: 'Pilih satu hujah.' }; }
    var r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|tg-undi|' + idx(p)), n = Math.round(clamp(sokongan(p, haluan, hujah) + (r() * 2 - 1) * C.rawak, 5, 95)), lulus = n > 50, t = salin(getT(p));
    var pt = H.hub && dalamGab(p) ? { pru: pruHub(p, hubungan(p) + H.hub) } : {};
    if (lulus) { t.undi = { haluan: haluan, i: idx(p), n: n }; } else { t.undi = null; t.tunggu = idx(p) + C.tunggu; }
    var h = simpan(t, { ap: -C.ap, reputasi: lulus ? 0 : C.gagal }, ['tg_undi', 'Undian Majlis Tertinggi: ' + (lulus ? 'bersetuju' : 'menolak') + ' (' + n + '%)'], pt, true); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    if (lulus && teras(p)) { return { ok: true, lulus: true, n: n, khas: true, mesej: 'Majlis Tertinggi bersetuju (' + n + '%). Bawa cadangan ke perhimpunan khas.' }; }
    if (lulus && haluan === 'SOLO') { var q = pindah('SOLO', 0, o); if (!q.ok) { return q; } return { ok: true, lulus: true, n: n, mesej: 'Majlis Tertinggi bersetuju (' + n + '%). ' + q.mesej }; }
    return { ok: true, lulus: lulus, n: n, mesej: lulus ? 'Majlis Tertinggi bersetuju (' + n + '%). Pilih gabungan untuk dipohon.' : 'Majlis Tertinggi menolak cadangan anda (' + n + '%).' };
  }
  function kuota(p, q) { return Math.max(1, (CONFIG.KUOTA[p.parti] || 3) + Math.round(((Number(p.reputasi) || 50) - 50) / 15) + (q === 'minta' ? CONFIG.MOHON.minta : 0)); }
  /** Tawaran setiap gabungan selain yang sekarang: [{ kod, peluang, kuota, dasar, kunci }]. */
  function tawaran(p, q) {
    var t = getT(p), kn = semasa(p); return ['BN', 'PH', 'PN'].filter(function (g) { return g !== kn; }).map(function (g) {
      var d = (CONFIG.DASAR[p.parti] || {})[g] || 0, L = (t.larang || {})[g] || 0, kunci = L > idx(p) ? L - idx(p) : 0;
      return { kod: g, nama: CONFIG.NAMA[g], dasar: d, serasi: clamp(Math.round(2.5 + d / 7), 0, 5), kuota: kuota(p, q), kunci: kunci, peluang: Math.round(clamp(CONFIG.MOHON.asas + d + ((Number(p.reputasi) || 50) - 50) / 3 + (q === 'minta' ? CONFIG.MOHON.mintaPeluang : 0) + (p.psf ? modul('MyPolitikPersefahaman', 'persefahaman.js').bonusMohon(p, g) : 0), 5, 95)) }; });
  }
  function semakMohon(p, g) {
    var e = semakUmum(p), t = getT(p); if (e) { return e; } if (t.mohon) { return 'Permohonan sedang dinilai.'; } if (!undiSah(p)) { return 'Perlu persetujuan Majlis Tertinggi dahulu.'; }
    if (g) { var w = tawaran(p).filter(function (z) { return z.kod === g; })[0]; if (!w) { return 'Pilih gabungan lain.'; } if (w.kunci) { return g + ' menutup pintu selama ' + w.kunci + ' bulan lagi.'; } } return (Number(p.ap) || 0) < CONFIG.MOHON.ap ? 'AP tidak mencukupi.' : '';
  }
  function mohon(g, q) {
    var p = S().loadPlayer(), e = semakMohon(p, g); if (e || !g) { return { ok: false, ralat: e || 'Pilih gabungan lain.' }; } var t = salin(getT(p)), w = tawaran(p, q).filter(function (z) { return z.kod === g; })[0]; t.mohon = { kod: g, q: q === 'minta' ? 'minta' : 'terima', n: w.kuota, i: idx(p) }; t.undi = null;
    var r = simpan(t, { ap: -CONFIG.MOHON.ap }, ['tg_mohon', p.parti + ' memohon menyertai ' + CONFIG.NAMA[g]], null, true); return r.ok ? { ok: true, mesej: CONFIG.NAMA[g] + ' menilai permohonan parti anda. Keputusan dalam ' + CONFIG.MOHON.bulan + ' bulan.' } : { ok: false, ralat: r.ralat };
  }
  function batal() { var p = S().loadPlayer(), t = salin(getT(p)); if (!t.mohon) { return { ok: false, ralat: 'Tiada permohonan.' }; } if (!pres(p)) { return { ok: false, ralat: BUKAN }; } t.mohon = null; t.tunggu = idx(p) + CONFIG.MOHON.tunggu; var r = simpan(t, {}, ['tg_batal', 'Permohonan gabungan ditarik balik']); return r.ok ? { ok: true, mesej: 'Permohonan ditarik balik.' } : { ok: false, ralat: r.ralat }; }

  /* ---------- perpindahan ---------- */
  function pindah(ke, kt, o) {
    var p = S().loadPlayer(), t = salin(getT(p)), lama = semasa(p), g0 = lama === 'SOLO' ? null : lama, solo = ke === 'SOLO', GG = G(), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|tg-pindah|' + idx(p));
    o = o || {}; var tr = teras(p), kk = tr ? kesanKerajaan(p) : null, sok = !!(tr && solo && kk && kk.kerajaan && o.sikap === 'sokong'), pt = tr ? blokTeras(p, ke) : GG.tukarBlok(p, solo ? null : ke, { g0: g0 }), lainN = pt.lain || 0; delete pt.lain; if (p.parti === 'WARISAN' && pt.kerusiNasional && p.kerusiNasional.dun) { pt.kerusiNasional.dun = salin(p.kerusiNasional.dun); } var kn = pt.kerusiNasional || null, lepas = false;
    if (kn && kn.parti >= 2 && r() < CONFIG.BEBAS) { lepas = true; kn.parti -= 1; kn.bebas += 1; kn.kerajaan = kn.parti + kn.rakan >= 112; }
    var pr = kn ? GG.pruBaharu(p, solo ? 50 : CONFIG.HUB_BARU, kn) : pruHub(p, solo ? 50 : CONFIG.HUB_BARU); if (solo) { [pr.status, pr.statusKedua].forEach(function (z) { if (z && !(tr && z.jenis === 'ADUN')) { z.kerajaan = sok; } }); }
    if (tr || p.parti === 'WARISAN') { var pl = PRU().getPRU(p); ['status', 'statusKedua'].forEach(function (s) { if (pr[s] && pl[s] && pl[s].jenis === 'ADUN') { pr[s].kerajaan = pl[s].kerajaan; } }); }
    t.parti = p.parti; t.kini = CONFIG.ASAL[p.parti] === ke ? null : Object.assign({ kod: ke, i: idx(p), kuota: kt || kuota(p) }, tr && solo ? { lain: lainN, sokong: sok } : {}, tr && solo && o.baharu ? { baharu: { nm: String(o.baharu.nm).trim(), sk: String(o.baharu.sk).trim().toUpperCase(), rakan: o.baharu.rakan.slice(0, 3) } } : {}); t.pindahI = idx(p); var tb = !!(tr && kk && kk.tumbang && !sok && ke !== lama && r() < CONFIG.TERAS.tumbang); t.tumbang = tb ? idx(p) + 1 : 0; t.larang = Object.assign({}, t.larang); if (g0) { t.larang[g0] = idx(p) + CONFIG.LARANG; } t.penggal = kitar(p).kunci; t.undi = null; t.mohon = null; t.rekod = (t.rekod || []).concat([{ dari: lama, ke: ke, tahun: p.tahun, bulan: p.bulan }]).slice(-12);
    var h = simpan(t, Object.assign({ reputasi: tr ? CONFIG.TERAS.reputasi : CONFIG.REPUTASI }, tr && solo && o.baharu ? { myr: -CONFIG.TERAS.baharu.myr } : {}), ['tg_pindah', p.parti + (solo ? (o.baharu ? ' menubuhkan ' + o.baharu.nm : ' kini bersendirian') : ' menyertai ' + CONFIG.NAMA[ke])], Object.assign({}, pt, { pru: pr }, kn ? { kerusiNasional: kn } : {})); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.lucutJawatan && !(tr && /^(MENTERI_BESAR|EXCO_NEGERI)$/.test(K.getKabinet(p).roleLevel || ''))) { K.lucutJawatan('Parti anda bertukar gabungan.'); }
    return { ok: true, lepas: lepas, tumbang: tb, mesej: (solo ? (o.baharu ? o.baharu.nm + ' ditubuhkan.' : 'Parti anda kini bersendirian.') + (sok ? ' Anda menyokong kerajaan dari luar.' : tb ? ' Kerajaan kehilangan majoriti. Pilihan raya mengejut dijangka bulan depan.' : '') : 'Parti anda kini dalam ' + CONFIG.NAMA[ke] + '.') + (lepas ? ' Seorang wakil rakyat keluar parti dan menjadi Bebas.' : '') };
  }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], t = p && p.tg ? getT(p) : null;
    if (t && !p.tamat && t.tumbang && idx(p) >= t.tumbang) {   // v16.83: kerajaan kehilangan majoriti selepas parti teras keluar
      var prT = PRU().getPRU(p), tt = salin(t); tt.tumbang = 0; simpan(tt, {}); if (!prT.aktif && !(prT.nasional && !prT.nasional.selesai)) { var sn = PRU().isytihar('krisis', o); ev.push({ jenis: 'pru', mesej: 'Kerajaan tumbang selepas parti anda keluar gabungan. Parlimen dibubarkan.' }); if (sn && sn.peristiwa) { ev = ev.concat(sn.peristiwa); } return { peristiwa: ev }; } t = tt; p = S().loadPlayer();
    }
    if (!t || p.tamat || !t.mohon || idx(p) - t.mohon.i < CONFIG.MOHON.bulan) { return { peristiwa: ev }; }
    var pr = PRU().getPRU(p), m = t.mohon; if (pr.aktif || (pr.nasional && !pr.nasional.selesai)) { return { peristiwa: ev }; }                                                       // ditangguh sehingga PRU selesai
    var w = tawaran(p, m.q).filter(function (z) { return z.kod === m.kod; })[0], r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|tg-putus|' + idx(p));
    if (pres(p) && w && !semakUmum(p) && r() * 100 < w.peluang) { var h = pindah(m.kod, m.n, o); if (h.ok) { ev.push({ jenis: 'tg', mesej: CONFIG.NAMA[m.kod] + ' menerima parti anda. ' + h.mesej }); } return { peristiwa: ev }; }
    t = salin(t); t.mohon = null; t.tunggu = idx(p) + CONFIG.MOHON.tunggu; simpan(t, {}, ['tg_tolak', CONFIG.NAMA[m.kod] + ' menolak permohonan parti']); ev.push({ jenis: 'tg', mesej: CONFIG.NAMA[m.kod] + ' menolak permohonan parti anda. Boleh cuba lagi selepas ' + CONFIG.MOHON.tunggu + ' bulan.' }); return { peristiwa: ev };
  }

  /* ---------- kesan pada pilihan raya ---------- */
  /** Ofset undi kerusi sendiri: parti kecil yang masuk gabungan mendapat jentera rakan; parti gabungan yang bersendirian kehilangannya. */
  function ofset(p) { var sb = p && p.sb ? modul('MyPolitikSoloBorneo', 'solo-borneo.js') : null; if (sb && sb.solo(p)) { return sb.ofset(p); } var k = kini(p); if (k === 'SOLO' && teras(p)) { return (baharu(p) ? CONFIG.TERAS.baharu.undi : 0) + undiSolo(p); } return !k ? 0 : k === 'SOLO' ? CONFIG.SOLO : CONFIG.ASAL[p.parti] === 'SOLO' ? CONFIG.MASUK : 0; }
  /** Anggaran kerusi Parlimen parti pemain selain kerusi pemain sendiri (deterministik). */
  function menangLain(p, pop, th, b) {
    var k = getT(p).kini, solo = k && k.kod === 'SOLO', n = Math.max(0, (k ? k.kuota : 0) - 1), r = S().rngBerbenih(String(p.id) + '|tg-kerusi|' + th + '|' + b), w = clamp((solo ? 0.12 : 0.38) + ((Number(pop) || 45) - 45) * 0.012, 0.03, 0.75), j = 0; for (var i = 0; i < n; i++) { if (r() < w) { j++; } } return j;
  }
  function asing(p, parti, rakan, pop, th, b, adaMP) { if (teras(p)) { var m = Math.min(110, menangLain(p, pop, th, b) + (adaMP ? 1 : 0)); return { parti: m, rakan: Math.max(0, Math.min(175 - m, rakan + parti - Math.round(m * 0.4))) }; } var n = Math.min(parti, menangLain(p, pop, th, b) + (adaMP ? 1 : 0)); return { parti: n, rakan: rakan + parti - n }; }
  /** Antara muka modul gabungan bagi parti yang bersendirian (js/paparan.js modGab, js/pru.js janaNasional). */
  var SOLO = {
    kerusiParlimen: function (pop, rng) { var p = S().loadPlayer(), k = p && getT(p).kini, n = k ? k.kuota : 5; return { parti: Math.round(n * clamp(0.12 + ((Number(pop) || 45) - 45) * 0.01 + rng() * 0.12, 0.02, 0.6)), rakan: 0 }; },
    kadarDUN: function (kod, pop, rng) { return clamp(0.02 + ((Number(pop) || 45) - 45) * 0.002 + rng() * 0.02, 0, 0.12); }
  };
  /** Label blok pemain di Dewan apabila bersendirian. */
  function labelSolo(p) { var z = baharu(p); if (z) { return { nama: z.nm, pendek: z.sk, warna: '#5B2A86' }; } return { nama: CONFIG.PARTI[p.parti] || p.parti, pendek: p.parti, warna: CONFIG.WARNA.SOLO }; }
  /** v17.33 (baris 450): kad profil parti. null = masih dalam gabungan asal (kuota biasa). */
  function teksKerusi(p) { var k = kini(p); return !k ? null : k === 'SOLO' ? '✅ boleh ditandingi, tiada kuota' : '✅ ikut rundingan kerusi ' + k; }
  return { teksKerusi: teksKerusi, undiSolo: undiSolo, teras: teras, soloTeras: soloTeras, baharu: baharu, undiMenunggu: undiMenunggu, sokonganKhas: sokonganKhas, semakKhas: semakKhas, undiKhas: undiKhas, semakBaharu: semakBaharu, kesanKerajaan: kesanKerajaan, kerusiSolo: kerusiSolo, blokTeras: blokTeras, CONFIG: CONFIG, SOLO: SOLO, layak: layak, getT: getT, kini: kini, wakil: wakil, semasa: semasa, dalamGab: dalamGab, labelKini: labelKini, hubungan: hubungan, kitar: kitar, semakUmum: semakUmum, semakUndi: semakUndi, undiSah: undiSah, sokongan: sokongan, semakKekal: semakKekal, kekal: kekal, undi: undi,
    tawaran: tawaran, kuota: kuota, semakMohon: semakMohon, mohon: mohon, batal: batal, pindah: pindah, prosesBulan: prosesBulan, ofset: ofset, asing: asing, labelSolo: labelSolo };
});
