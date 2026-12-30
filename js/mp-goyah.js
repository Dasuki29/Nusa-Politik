/* ==========================================================================
   Nusa Politik — js/mp-goyah.js   (v16.93, maklum balas baris 338, mockup dipersetujui)
   ⚠️ MP goyah: setiap MP goyah (js/pm.js m.goyah) kini bernama, ada sebab dan risiko lompat. Perdana Menteri boleh berbincang.
     - Perbincangan sekali sebulan bagi setiap MP. Tawaran yang sepadan dengan sebab memberi kesan lebih besar. 80% berjaya.
     - Risiko 25% ke bawah: MP kembali menyokong (Kestabilan Kabinet +3).
     - Janji jawatan mesti ditunaikan (rombakan) dalam 8 bulan; jika tidak, tiga MP lain goyah.
     - MP yang lompat: tukar parti = kerusi dikosongkan (Perkara 49A), PRK dibuka; atau kekal dalam parti tetapi tidak menyokong ("ingkar").
     - ✍️ Akuan setia: sekali sepenggal, dalam 6 bulan pertama. Peluang lompat −40%, Kestabilan naik, Populariti −2, segelintir enggan.
   State p.mpGoyah = { l:[{ id, nama, kw, sebab, r, i, cakap, ingkar }], n, janji:{ i, tr }|null, akuan:{ k, cara, enggan, jumlah }|null, akhir }
   ANDAIAN: semua angka penyeimbang simulasi; nama dan sebab rekaan. Akuan tidak mengikat di sisi undang-undang dalam permainan ini.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikMPGoyah = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PM() { return modul('MyPolitikPM', 'pm.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var SEBAB = {
    jawatan: { nama: 'Tiada jawatan kerajaan', kata: 'Saya sudah lama berkhidmat. Nama saya tidak pernah disebut.', padan: ['glc', 'janji'] },
    dana: { nama: 'Kawasan tidak dapat peruntukan', kata: 'Jalan di kawasan saya masih rosak. Apa saya mahu jawab kepada pengundi?', padan: ['dana'] },
    dasar: { nama: 'Tidak setuju dasar kerajaan', kata: 'Saya tidak pernah ditanya sebelum dasar itu diumumkan.', padan: ['dengar'] },
    parti: { nama: 'Didekati parti lawan', kata: 'Mereka menawarkan masa depan yang lebih cerah.', padan: ['undang', 'dengar'] }
  };
  var CARA = {
    glc: { ikon: '🏢', nama: 'Tawar jawatan GLC', ap: 1, r: 20, padan: 50, integriti: -2 },
    dana: { ikon: '🏗️', nama: 'Tambah peruntukan kawasan', ap: 0, myr: 50000, r: 15, padan: 50 },
    janji: { ikon: '🤝', nama: 'Janji jawatan selepas rombakan', ap: 1, r: 15, padan: 45 },
    dengar: { ikon: '👂', nama: 'Dengar dan jelaskan dasar', ap: 1, r: 12, padan: 40 },
    undang: { ikon: '⚖️', nama: 'Ingatkan kesan Perkara 49A', ap: 1, r: 5, padan: 45 }
  };
  var CONFIG = { MULA: [40, 80], SELAMAT: 25, JAYA: 0.8, GAGAL: 10, BOCOR: 0.2, STABIL: 3, NAIK: 4, LOMPAT: 1 / 3, TUKAR: 0.5, BAHARU: 0.08, PULIH: 0.35, JANJI: 8,
    AKUAN: { semua: { ap: 3, stabil: 5, enggan: 0.12 }, rakan: { ap: 2, stabil: 2, enggan: 0.08 } }, AKUAN_BULAN: 6, AKUAN_FAKTOR: 0.6, AKUAN_POP: -2 };
  function pm(p) { return !!(PM() && PM().isPrimeMinister(p)); }
  function get(p) { var x = p && p.mpGoyah && typeof p.mpGoyah === 'object' ? salin(p.mpGoyah) : {}; x.l = Array.isArray(x.l) ? x.l : []; x.n = Number(x.n) || 0; return x; }
  function kunci(p) { var k = p.kerusiNasional; return k ? String(k.tahun || '') + '-' + (k.bulan || '') : ''; }
  function akuan(p, x) { x = x || get(p); return x.akuan && x.akuan.k === kunci(p) ? x.akuan : null; }
  function baharu(p, x) {
    x.n += 1; var r = S().rngBerbenih(p.id + '|goyah|' + x.n), D = modul('MyPolitikData', 'data.js'), L = modul('MyPolitikPRKLuar', 'prk-luar.js'), ks = Object.keys(SEBAB), et = r(), kaum = et < 0.6 ? 'melayu' : et < 0.8 ? 'cina' : et < 0.88 ? 'india' : 'dayak', j = r() < 0.8 ? 'L' : 'P', kw = { nama: '' };
    try { kw = L.namaKerusi(p, false, r, r() < 0.6 ? 'PARTI' : 'RAKAN'); } catch (e) { /* tiada */ }
    return { id: 'g' + x.n, nama: D.janaNama(r, j, null, { etnik: kaum, polos: true, umur: 40 + Math.floor(r() * 22), tahun: parseInt(p.tahun, 10) }), kw: kw.nama, sebab: ks[Math.floor(r() * ks.length)], r: Math.round(CONFIG.MULA[0] + r() * (CONFIG.MULA[1] - CONFIG.MULA[0])), i: idx(p), cakap: 0, ingkar: false };
  }
  /** Samakan senarai bernama dengan kiraan m.goyah. */
  function selaras(p, x, n) {
    while (x.l.length < n && x.l.length < 40) { x.l.push(baharu(p, x)); }
    while (x.l.length > n) { var a = x.l.filter(function (z) { return !z.ingkar; }).sort(function (u, v) { return u.r - v.r; })[0] || x.l[0]; x.l = x.l.filter(function (z) { return z !== a; }); } return x;
  }
  function simpan(p, x, m, kes, log, patch) { m.goyah = x.l.length; var r = S().applyEffects(kes || {}, { kiraTindakan: false, patch: Object.assign({ mpGoyah: x, pm: m }, patch || {}), log: log ? { tindakan: 'mp_goyah', nama: log, peringkat: 'ahli' } : undefined }); return r && r.ok ? { ok: true } : { ok: false, ralat: r && r.ralat || 'Gagal.' }; }
  function ambilM(p) { return salin(PM().getPM(p)); }
  function kini(p) { return selaras(p, get(p), Number(PM().getPM(p).goyah) || 0); }
  function semak(p, id, cara) {
    var C = CARA[cara], z = kini(p).l.filter(function (q) { return q.id === id; })[0]; if (!pm(p)) { return 'Hanya Perdana Menteri.'; } if (!C || !z) { return 'Pilihan tidak sah.'; } if (z.ingkar) { return 'MP ini sudah menarik sokongan.'; }
    return z.cakap === idx(p) ? 'Sudah berbincang bulan ini.' : cara === 'janji' && get(p).janji ? 'Janji terdahulu belum ditunaikan.' : (Number(p.ap) || 0) < C.ap ? 'AP tidak mencukupi.' : C.myr && (Number(p.myr) || 0) < C.myr ? 'Dana tidak mencukupi.' : '';
  }
  function bincang(id, cara, o) {
    var p = S().loadPlayer(), e = semak(p, id, cara); if (e) { return { ok: false, ralat: e }; } var x = kini(p), z = x.l.filter(function (q) { return q.id === id; })[0], C = CARA[cara], m = ambilM(p), r = (o && o.rng) || S().rngBerbenih(p.id + '|' + idx(p) + '|bincang|' + id), jaya = r() < CONFIG.JAYA, kes = { ap: -C.ap }, bocor = false, j = SEBAB[z.sebab], lama = z.r; z.cakap = idx(p);
    if (C.myr) { kes.myr = -C.myr; } if (jaya) { z.r = Math.max(5, z.r - (j.padan.indexOf(cara) >= 0 ? C.padan : C.r)); if (cara === 'janji') { x.janji = { i: idx(p), tr: p.jemaah && p.jemaah.tahunRombak || 0 }; } } else { z.r = Math.min(95, z.r + CONFIG.GAGAL); bocor = r() < CONFIG.BOCOR; }
    var balik = z.r <= CONFIG.SELAMAT; if (balik) { x.l = x.l.filter(function (q) { return q !== z; }); m.cabinetStability = clamp((Number(m.cabinetStability) || 0) + CONFIG.STABIL, 0, 100); }
    var h = simpan(p, x, m, kes, 'Berbincang dengan MP goyah: ' + z.nama); if (!h.ok) { return h; } if (jaya && C.integriti) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { I.ubahSkor(C.integriti, 'Jawatan GLC untuk MP goyah'); } catch (e2) { /* abai */ } } if (bocor) { var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.laras) { K.laras({ pop: -1 }); } }
    return { ok: true, jaya: jaya, balik: balik, dari: lama, ke: z.r, mesej: balik ? z.nama + ' kembali menyokong kerajaan. Kestabilan Kabinet +' + CONFIG.STABIL + '.' : jaya ? 'Risiko lompat ' + z.nama + ' turun kepada ' + z.r + '%.' : z.nama + ' tidak yakin. Risiko lompat naik kepada ' + z.r + '%.' + (bocor ? ' Perbincangan bocor kepada media: Populariti −1.' : '') };
  }
  /* ---------- ✍️ Akuan setia ---------- */
  function semakAkuan(p, cara) {
    var A = CONFIG.AKUAN[cara], k = p.kerusiNasional; if (!pm(p) || !k) { return 'Hanya Perdana Menteri.'; } if (akuan(p)) { return 'Akuan sudah dibuat penggal ini.'; } if (idx(p) - ((parseInt(k.tahun, 10) || 0) * 12 + (parseInt(k.bulan, 10) || 1)) > CONFIG.AKUAN_BULAN) { return 'Hanya dalam 6 bulan pertama penggal.'; }
    return !A ? 'Pilihan tidak sah.' : (Number(p.ap) || 0) < A.ap ? 'AP tidak mencukupi.' : '';
  }
  function mintaAkuan(cara) {
    var p = S().loadPlayer(), e = semakAkuan(p, cara); if (e) { return { ok: false, ralat: e }; } var A = CONFIG.AKUAN[cara], kb = PM().kerusiBlok(p) || { kerajaan: 112, sendiri: 80 }, jum = cara === 'semua' ? kb.kerajaan : Math.max(1, kb.kerajaan - kb.sendiri), eg = Math.round(jum * A.enggan * (1.4 - clamp(Number(p.reputasi) || 50, 0, 100) / 125)), x = kini(p), m = ambilM(p);
    x.akuan = { k: kunci(p), cara: cara, enggan: eg, jumlah: jum }; m.cabinetStability = clamp((Number(m.cabinetStability) || 0) + A.stabil, 0, 100); if (eg >= 6) { x.l.push(baharu(p, x)); }
    var h = simpan(p, x, m, { ap: -A.ap }, 'Akuan setia kepada Perdana Menteri'); if (!h.ok) { return h; } var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.laras) { K.laras({ pop: CONFIG.AKUAN_POP }); }
    return { ok: true, mesej: (jum - eg) + ' daripada ' + jum + ' MP menandatangani akuan. Kestabilan Kabinet +' + A.stabil + ', Populariti ' + CONFIG.AKUAN_POP + '.' };
  }
  /* ---------- Bulanan (selepas pm.js) ---------- */
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat || !pm(p) || !p.kerusiNasional) { return { peristiwa: ev }; } var i = idx(p), x = get(p); if (x.akhir === i) { return { peristiwa: ev }; } x.akhir = i;
    var m = ambilM(p), r = (o && o.rng) || S().rngBerbenih(p.id + '|' + i + '|goyah'), ak = akuan(p, x), kata = function (t) { ev.push({ jenis: 'mp_goyah', mesej: t }); }, ingkar = x.l.filter(function (z) { return z.ingkar; }).length;
    selaras(p, x, Math.max(Number(m.goyah) || 0, ingkar)); if (r() < CONFIG.BAHARU * (ak ? CONFIG.AKUAN_FAKTOR : 1) * (m.cabinetStability < 50 ? 1.6 : 1)) { var b = baharu(p, x); x.l.push(b); kata('⚠️ ' + b.nama + ' (' + b.kw + ') mula goyah. Berbincang di Pejabat PM › MP goyah.'); }
    if (x.janji) { if ((p.jemaah && p.jemaah.tahunRombak || 0) !== x.janji.tr) { x.janji = null; } else if (i - x.janji.i >= CONFIG.JANJI) { x.janji = null; for (var q = 0; q < 3; q++) { x.l.push(baharu(p, x)); } kata('Janji jawatan tidak ditunaikan. Tiga lagi MP kini goyah.'); } }
    var pergi = null; x.l.forEach(function (z) { if (z.ingkar) { return; } if (z.i < i && !pergi && r() < z.r / 100 * CONFIG.LOMPAT * (ak ? CONFIG.AKUAN_FAKTOR : 1)) { pergi = z; } else if (z.cakap !== i - 1) { z.r = Math.min(95, z.r + CONFIG.NAIK); } });
    var tukar = false; if (pergi) { tukar = r() < (pergi.sebab === 'parti' ? 0.9 : CONFIG.TUKAR); if (tukar) { x.l = x.l.filter(function (z) { return z !== pergi; }); } else { pergi.ingkar = true; pergi.r = 100; kata('🔀 ' + pergi.nama + ' (' + pergi.kw + ') kekal dalam parti tetapi tidak lagi menyokong kerajaan. Majoriti berkurang satu.'); } }
    simpan(p, x, m); if (tukar) { kosong(p, pergi, r, kata); } return { peristiwa: ev };
  }
  /** Tukar parti: Perkara 49A. PRK dibuka jika tiada PRK lain; jika ada, kerusi berpindah kepada blok lawan. */
  function kosong(p0, z, r, kata) {
    var L = modul('MyPolitikPRKLuar', 'prk-luar.js'), K = modul('MyPolitikKerusiSemasa', 'kerusi-semasa.js'), p = S().loadPlayer(), dibuka = false;
    try { if (L && !L.getPL(p).aktif && !(p.pru && p.pru.aktif)) { var b = K && K.blok ? K.blok(p, false) : null; L.buka(p, b || { RAKAN: 0 }, false, 'PARTI', r); var q = S().loadPlayer(), pl = salin(L.getPL(q)); if (pl.aktif && z.kw) { pl.aktif.kerusi = z.kw; pl.aktif.id = idx(q) + '-' + z.kw; S().applyEffects({}, { kiraTindakan: false, patch: { prkLuar: pl } }); } dibuka = !!pl.aktif; } else if (K && K.geser) { K.geser({ dun: false, dari: 'PARTI', ke: 'PN', kerusi: z.kw, sebab: 'lompat' }); } } catch (e) { dibuka = false; }
    kata('🚪 ' + z.nama + ' (' + z.kw + ') menyertai parti lawan. Kerusinya dikosongkan (Perkara 49A).' + (dibuka ? ' PRK diadakan bulan ini.' : ''));
  }
  function keadaan(p) {
    if (!pm(p)) { return null; } var x = kini(p), kb = PM().kerusiBlok(p), ak = akuan(p, x), n = PM().majoriti(p);
    return { senarai: x.l.map(function (z) { return Object.assign({}, z, { sebabNama: SEBAB[z.sebab].nama, kata: SEBAB[z.sebab].kata, pilihan: z.ingkar ? [] : Object.keys(CARA).map(function (c) { var C = CARA[c]; return { id: c, ikon: C.ikon, nama: C.nama, ap: C.ap, myr: C.myr || 0, kesan: SEBAB[z.sebab].padan.indexOf(c) >= 0 ? C.padan : C.r, padan: SEBAB[z.sebab].padan.indexOf(c) >= 0, sebab: semak(p, z.id, c) }; }) }); }).sort(function (a, b) { return b.r - a.r; }),
      kerajaan: kb ? kb.kerajaan : null, sokong: n, akuan: ak, bolehAkuan: semakAkuan(p, 'rakan') !== 'Hanya dalam 6 bulan pertama penggal.' && !ak, semakAkuan: { semua: semakAkuan(p, 'semua'), rakan: semakAkuan(p, 'rakan') }, janji: x.janji ? CONFIG.JANJI - (idx(p) - x.janji.i) : null };
  }
  /** js/disiplin-ahli.js: buang MP ingkar yang dikenakan tindakan. */
  function buang(id) { var p = S().loadPlayer(), x = kini(p), m = ambilM(p), z = x.l.filter(function (q) { return q.id === id; })[0]; if (!z) { return null; } x.l = x.l.filter(function (q) { return q !== z; }); simpan(p, x, m); return z; }
  return { CONFIG: CONFIG, SEBAB: SEBAB, CARA: CARA, get: get, kini: kini, semak: semak, bincang: bincang, akuan: akuan, semakAkuan: semakAkuan, mintaAkuan: mintaAkuan, prosesBulan: prosesBulan, keadaan: keadaan, buang: buang };
});
