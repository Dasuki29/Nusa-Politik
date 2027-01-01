/* ==========================================================================
   Nusa Politik — js/parti-sarawak.js   (v16.71, maklum balas baris 208, mockup v16-parti-sendiri-sarawak dipersetujui)
   Parti sendiri yang berpangkalan di Sarawak: kerusi DUN yang layak, tumpuan PRN, keputusan 82 kerusi, haluan selepas PRN
   (sertai GPS / rakan bebas / ketua pembangkang) dan pembentukan kerajaan negeri (42 kerusi) dengan pemain sebagai Premier.
   Keputusan PRN disimpan dalam pru.sarawakPRN (SENDIRI = kerusi parti pemain); pilihan dalam partiSendiri.sw = { kunci, fokus, hal, tolakGps, cuba, tambah }.
   ANDAIAN: semua angka ialah penyeimbang permainan. DUN Sarawak kekal 82 kerusi. Semua tokoh ialah rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPartiSarawak = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PS() { return modul('MyPolitikPartiSendiri', 'parti-sendiri.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  var CONFIG = {
    JUMLAH: 82, AMBANG: 42, PARLIMEN: 31, HAK: { undi: 8, luar: -10 }, LUAR_KEKUATAN: 50,
    BANDAR: ['P.194', 'P.195', 'P.196', 'P.197', 'P.208', 'P.211', 'P.212', 'P.217', 'P.219'],
    PEDALAMAN: ['P.203', 'P.214', 'P.215', 'P.216', 'P.220', 'P.221', 'P.222'], BUKA_PEDALAMAN: { ap: 4, myr: 14000 },
    MENANG: { asas: 4, skala: 0.42, tumpu: 10, lain: -5, min: 2, maks: 70 },
    GPS: { kekuatan: 40, kerusi: 3, ap: 2, asas: 25, maks: 70 }, RAKAN: { ip: 20 }, LAWAN: { imej: 5 }, KECIL: { ap: 2, asas: 35 }, BEBAS: { ap: 2, asas: 45, n: 3 }, REPUTASI: 3
  };
  function sarawak(p) { return /sarawak/i.test(String((p && p.negeri) || '')); }
  function adalah(p) { var M = PS(); return !!(p && M && M.adalah(p) && p.partiSendiri && sarawak(p)); }
  function X(p) { return (p && p.partiSendiri) || {}; }
  function presiden(p) { var P = PRU(); return !!(P && P.adalahPresiden && P.adalahPresiden(p)); }
  function adun(p) { var P = PRU(), q = P.getPRU(p); return [q.status, q.statusKedua].filter(function (z) { return z && z.jenis === 'ADUN'; })[0] || null; }
  function kosBuka(kod) { var M = PS(); var k = CONFIG.PEDALAMAN.indexOf(kod) >= 0 ? CONFIG.BUKA_PEDALAMAN : M.CONFIG.BUKA, T = modul('MyPolitikPratetap', 'parti-pratetap.js'), c = T && S() ? T.ciri(S().loadPlayer()) : null; return c && c.kos ? { ap: k.ap, myr: Math.round(k.myr * c.kos) } : k; }   // v17.43: PWR kos −20%

  /* ---------- sebelum PRN ---------- */
  function bahagian(p) { return (X(p).bahagian || []).filter(function (k) { var n = parseInt(String(k).replace('P.', ''), 10); return n >= 192 && n <= 222; }); }
  /** Kerusi DUN yang layak ditandingi ikut Bahagian yang sudah dibuka: { bandar, luar, jumlah }. */
  function layak(p) { var l = bahagian(p), u = l.filter(function (k) { return CONFIG.BANDAR.indexOf(k) >= 0; }).length, f = CONFIG.JUMLAH / CONFIG.PARLIMEN, a = Math.round(u * f), b = Math.round((l.length - u) * f); return { bandar: a, luar: b, jumlah: a + b }; }
  function peluang(p) {
    var C = CONFIG.MENANG, x = X(p), n = C.asas + (Number(x.kekuatan) || 0) * C.skala + (x.a === 4 ? CONFIG.HAK.undi : 0), f = (x.sw || {}).fokus;
    function s(j) { return Math.round(clamp(n + (x.a === 0 ? (j === 'luar' ? 8 : -4) : 0) + (f ? (f === j ? C.tumpu : C.lain) : 0), C.min, C.maks)); } return { bandar: s('bandar'), luar: s('luar') };
  }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, pindahan: true, patch: Object.assign({ partiSendiri: x }, patch || {}), log: log ? { tindakan: log[0], nama: log[1], peringkat: 'ahli' } : undefined }); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : r.ralat }; }
  function tumpu(j) { var p = S().loadPlayer(); if (!adalah(p) || ['bandar', 'luar'].indexOf(j) < 0) { return gagal('Pilihan tidak sah.'); } if (PRU().getPRU(p).aktif) { return gagal('Pilihan raya sedang berlangsung.'); } var x = salin(X(p)); x.sw = Object.assign({}, x.sw, { fokus: j }); var r = simpan(x, {}); return r.ok ? { ok: true, mesej: j === 'bandar' ? 'Parti menumpukan calon di kerusi bandar.' : 'Parti menumpukan calon di kerusi luar bandar.' } : gagal(r); }

  /* ---------- keputusan PRN ---------- */
  /** 82 kerusi DUN Sarawak (dipanggil js/ph-sarawak.js kerusiPRN). menang = pemain menang kerusi DUN sendiri. */
  function kerusiPRN(p, asal, menang) {
    var l = layak(p), q = peluang(p), r = S().rngBerbenih(String(p.id) + '|psswk|' + p.tahun), n = Math.floor((l.bandar * q.bandar + l.luar * q.luar) / 100 * (0.75 + r() * 0.5) + r() * 0.5); n = clamp(n, menang ? 1 : 0, l.jumlah);
    var psb = Math.min(asal.PSB, CONFIG.JUMLAH - n), ph = Math.min(2 + Math.floor(r() * 4), CONFIG.JUMLAH - n - psb), lain = Math.min(Math.floor(r() * 3), CONFIG.JUMLAH - n - psb - ph);
    return { tahun: asal.tahun, GPS: CONFIG.JUMLAH - n - psb - ph - lain, PH: ph, PSB: psb, lain: lain, SENDIRI: n, kerajaanPH: false };
  }
  function keputusan(p) { var z = adalah(p) ? PRU().getPRU(p).sarawakPRN : null; return z && typeof z.SENDIRI === 'number' ? z : null; }
  function rekod(p) { var z = keputusan(p), w = X(p).sw || {}; return z && w.kunci === z.tahun ? w : { fokus: w.fokus, kunci: z ? z.tahun : null }; }
  function jumlah(p) { var z = keputusan(p); return z ? z.SENDIRI + (Number(rekod(p).tambah) || 0) : 0; }
  function peluangGps(p) { var z = keputusan(p), G = CONFIG.GPS, k = Number(X(p).kekuatan) || 0; return z ? Math.round(clamp(G.asas + (k - G.kekuatan) * 0.5 + Math.min(15, z.SENDIRI * 1.5), 5, G.maks)) : 0; }
  function sebabUmum(p) { if (!keputusan(p)) { return 'Dibuka selepas PRN Sarawak.'; } if (!presiden(p)) { return 'Hanya Presiden parti.'; } if (PRU().getPRU(p).aktif) { return 'Pilihan raya sedang berlangsung.'; } return rekod(p).hal ? 'Haluan sudah dipilih untuk penggal ini.' : ''; }
  /** v17.31 (baris 441): PM, TPM atau Menteri Persekutuan kekal di Putrajaya; Timbalan Presiden menjadi Premier. */
  function persekutuan(p) { var k = KB().getKabinet(p); return !!(k.hasGovernmentRole && /^(TIMBALAN_MENTERI|MENTERI_PENUH|TIMBALAN_PM|PERDANA_MENTERI)$/.test(k.roleLevel)); }
  function semak(p, h) {
    var e = sebabUmum(p); if (e) { return e; } var z = keputusan(p), G = CONFIG.GPS, w = rekod(p), ap = Number(p.ap) || 0;
    if (h === 'gps') { return w.tolakGps ? 'GPS sudah menolak permohonan anda.' : (Number(X(p).kekuatan) || 0) < G.kekuatan ? 'Perlu Kekuatan ' + G.kekuatan + '.' : z.SENDIRI < G.kerusi ? 'Perlu ' + G.kerusi + ' kerusi DUN.' : ap < G.ap ? 'AP tidak mencukupi.' : ''; }
    if (h === 'rakan') { return z.SENDIRI < 1 ? 'Perlu 1 kerusi DUN.' : ''; }
    if (h === 'lawan') { return z.SENDIRI > Math.max(z.PH, z.PSB) ? '' : 'Perlu kerusi pembangkang terbanyak.'; }
    if (h === 'kecil' || h === 'bebas') { return (w.cuba || {})[h] ? 'Sudah dicuba.' : ap < CONFIG[h === 'kecil' ? 'KECIL' : 'BEBAS'].ap ? 'AP tidak mencukupi.' : h === 'kecil' && !(z.PH + z.PSB) ? 'Tiada calon rakan.' : ''; }
    if (h === 'kerajaan') { return jumlah(p) < CONFIG.AMBANG ? 'Perlu ' + CONFIG.AMBANG + ' kerusi.' : KB().getKabinet(p).hasGovernmentRole && !persekutuan(p) ? 'Letak jawatan kerajaan anda dahulu.' : ''; }
    return 'Pilihan tidak sah.';
  }
  function mungkin(p) { var z = keputusan(p); return !!z && z.SENDIRI + z.PH + z.PSB + CONFIG.BEBAS.n >= CONFIG.AMBANG; }
  /** Patch kerusi DUN supaya kad Kerusi DUN sama dengan keputusan PRN dan haluan. */
  function selarasDun(p, pru, w) {
    var kn = p.kerusiNasional, z = pru.sarawakPRN; if (!kn || !kn.dun || !z || typeof z.SENDIRI !== 'number' || !/sarawak/i.test(String(kn.dun.negeri || ''))) { return null; } var h = (w && w.hal) || '', tanda = z.tahun + '|' + h; if (kn.dun.swk === tanda) { return null; }
    var o = salin(kn), t = h === 'kerajaan' ? Number(w.tambah) || 0 : 0, gps = h === 'gps', kr = z.SENDIRI + (gps ? z.GPS : t), kecil = h === 'kerajaan' && w.dapatKecil, amb = Math.max(0, t - (kecil ? z.PH + z.PSB : 0)), lain = Math.max(0, z.lain - amb), g = gps ? 0 : z.GPS - Math.max(0, amb - z.lain), k = kecil ? 0 : z.PH + z.PSB;
    o.dun = Object.assign({}, o.dun, { jumlah: CONFIG.JUMLAH, kerajaan: kr, bebas: lain, pembangkang: g + k, pecah: { PH: g, PN: k }, ubah: { PH: 0, PN: 0 }, swk: tanda }); return o;
  }
  function pilih(h, o) {
    var p = S().loadPlayer(), e = semak(p, h); if (e) { return gagal(e); } var x = salin(X(p)), w = Object.assign({}, rekod(p)), pru = salin(PRU().getPRU(p)), z = pru.sarawakPRN, r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|swk|' + h + '|' + p.tahun + '|' + p.bulan), kes = {}, patch = {}, jaya = true, m, premier = false;
    w.cuba = Object.assign({}, w.cuba);
    if (h === 'gps') { kes.ap = -CONFIG.GPS.ap; jaya = r() * 100 < peluangGps(p); if (jaya) { w.hal = 'gps'; m = 'GPS menerima parti anda. Parti anda kini sebahagian daripada kerajaan negeri.'; } else { w.tolakGps = true; m = 'GPS menolak permohonan anda. Pilih haluan lain.'; } }
    else if (h === 'rakan') { w.hal = 'rakan'; kes.ip = CONFIG.RAKAN.ip; m = 'Parti anda menyokong kerajaan negeri isu demi isu. IP +' + CONFIG.RAKAN.ip + '.'; }
    else if (h === 'lawan') { w.hal = 'lawan'; var md = salin(p.media || {}); md.persepsi = clamp((Number(md.persepsi) || 0) - CONFIG.LAWAN.imej, 0, 100); patch.media = md; m = 'Parti anda mengetuai pembangkang di DUN Sarawak. Imej Awam +' + CONFIG.LAWAN.imej + '.'; }
    else if (h === 'kecil' || h === 'bebas') {
      var C = CONFIG[h === 'kecil' ? 'KECIL' : 'BEBAS'], n = h === 'kecil' ? z.PH + z.PSB : CONFIG.BEBAS.n; kes.ap = -C.ap; w.cuba[h] = true; jaya = r() * 100 < peluangPujuk(p, h); if (jaya) { w.tambah = (Number(w.tambah) || 0) + n; if (h === 'kecil') { w.dapatKecil = true; } } m = jaya ? 'Mereka bersetuju. Kerusi +' + n + '.' : 'Mereka menolak tawaran anda.';
    } else { w.hal = 'kerajaan'; kes.reputasi = CONFIG.REPUTASI; premier = !!adun(p) && !persekutuan(p); m = premier ? 'Kerajaan negeri baharu dibentuk. Anda Premier Sarawak!' : persekutuan(p) ? 'Kerajaan negeri baharu dibentuk. Timbalan Presiden anda menjadi Premier. Anda kekal dalam Kabinet Persekutuan.' : 'Kerajaan negeri baharu dibentuk. Timbalan Presiden anda menjadi Premier kerana anda bukan ADUN.'; }
    var kj = w.hal === 'gps' || w.hal === 'kerajaan'; z.kerajaanPH = kj; [pru.status, pru.statusKedua].forEach(function (s) { if (s && s.jenis === 'ADUN') { s.kerajaan = kj; } });
    w.kunci = z.tahun; x.sw = w; patch.pru = pru; var kd = selarasDun(p, pru, w); if (kd) { patch.kerusiNasional = kd; }
    var q = simpan(x, kes, ['swk_' + h, 'Haluan parti di Sarawak'], patch); if (!q.ok) { return gagal(q); }
    if (premier && KB().lantikPremier) { KB().lantikPremier(); } else if (w.hal === 'gps' && adun(p) && !KB().getKabinet(p).hasGovernmentRole) { KB().bukaLobi('DUN'); }
    return { ok: true, jaya: jaya, mesej: m };
  }
  function peluangPujuk(p, h) { var C = CONFIG[h === 'kecil' ? 'KECIL' : 'BEBAS']; return Math.round(clamp(C.asas + ((Number(p.reputasi) || 50) - 50) * 0.6 + (Number(X(p).kekuatan) || 0) * 0.15, 10, 85)); }
  function prosesBulan() {
    var p = S().loadPlayer(); if (!adalah(p) || p.tamat) { return { peristiwa: [] }; } var pru = PRU().getPRU(p), k = selarasDun(p, pru, rekod(p)); if (k) { S().applyEffects({}, { kiraTindakan: false, patch: { kerusiNasional: k } }); } return { peristiwa: [] };
  }
  function keadaan(p) { var z = keputusan(p); return { kekal: persekutuan(p), layak: layak(p), peluang: peluang(p), fokus: (X(p).sw || {}).fokus || '', keputusan: z, hal: rekod(p).hal || '', jumlah: jumlah(p), mungkin: mungkin(p), gps: peluangGps(p), presiden: presiden(p), semak: ['gps', 'rakan', 'lawan', 'kecil', 'bebas', 'kerajaan'].reduce(function (o, h) { o[h] = semak(p, h); return o; }, {}), pujuk: { kecil: peluangPujuk(p, 'kecil'), bebas: peluangPujuk(p, 'bebas') } }; }
  return { CONFIG: CONFIG, sarawak: sarawak, adalah: adalah, kosBuka: kosBuka, layak: layak, peluang: peluang, tumpu: tumpu, kerusiPRN: kerusiPRN, keputusan: keputusan, semak: semak, pilih: pilih, prosesBulan: prosesBulan, keadaan: keadaan, selarasDun: selarasDun };
});
