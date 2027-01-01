/* ==========================================================================
   Nusa Politik — js/tpm.js   (v14.37, maklum balas baris 60, mockup dipersetujui)
   Pejabat Timbalan Perdana Menteri (Fasa 3):
     - Portfolio rangkap: TPM memilih satu portfolio Menteri Penuh (kecuali Kewangan) atau kekal tanpa portfolio. k.rangkap = { id, nama } | { id: 'tiada' }.
       Portfolio berpejabat (KDN, MINDEF, KKDW, KLN, KPM, KKM, Ekonomi, KPKT) membuka tab pejabat kementerian itu (kabinet.pegangPortfolio).
       Rangkap: elaun tambahan RM 2,000 dan Stress +2 sebulan. Tanpa portfolio: had tugas TPM +1 sebulan. Tukar sekali setahun.
     - Meter Kepercayaan PM dan Pengaruh pewaris; Jawatankuasa Kabinet (pilih satu setahun); tugas bulanan; acara Pemangku PM; dilema kesetiaan.
   State p.tpm = { kunci, percaya, pengaruh, jk:{id,tahun}, tugas:{id: idx}, bilTugas:{idx, n}, pemangku:{id,bulan}|null, dilema:{bulan}|null }
   ANDAIAN: semua nilai ialah anggaran permainan. Pemain TPM tiada state Pejabat PM, jadi kesan acara dipetakan kepada Tadbir Urus / Populariti / Hubungan Gabungan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikTPM = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = {
    PERCAYA_AWAL: 60, PENGARUH_AWAL: 35, PERCAYA_SASARAN: 55, PENGARUH_LUNTUR: 1, GUGUR: 30, GUGUR_PELUANG: 0.25, PEWARIS: 60,
    RANGKAP: { elaun: 2000, stress: 2 }, MOF: { percaya: 65, pengaruh: 5, susut: -1 },   // v17.32 (baris 437)
    HAD_TUGAS: 2, HAD_TANPA: 3,
    PEJABAT: [[/^Menteri Kewangan$/, 'Pejabat MOF'], [/^Menteri Dalam Negeri$/, 'Pejabat KDN'], [/^Menteri Pertahanan$/, 'Pejabat MINDEF'], [/^Menteri Kemajuan Desa dan Wilayah$/, 'Pejabat KKDW'], [/^Menteri Luar Negeri$/, 'Wisma Putra'],
      [/^Menteri Pendidikan$/, 'Pejabat KPM'], [/^Menteri Kesihatan$/, 'Pejabat KKM'], [/^Menteri Ekonomi$/, 'Pejabat Ekonomi'], [/^Menteri Perumahan dan Kerajaan Tempatan$/, 'Pejabat KPKT'], [/^Menteri Belia dan Sukan$/, 'Pejabat KBS']],
    JK: [{ id: 'kos', ikon: '🛒', nama: 'Jawatankuasa Kabinet Kos Sara Hidup', kesan: { pop: 1 } }, { id: 'bencana', ikon: '🌊', nama: 'Jawatankuasa Kabinet Pengurusan Bencana', kesan: { rating: 1 } },
      { id: 'miskin', ikon: '🏘️', nama: 'Jawatankuasa Kabinet Pembasmian Kemiskinan', kesan: { akar: 2 } }],
    TUGAS: {
      jk: { ikon: '🏛️', nama: 'Pengerusikan Jawatankuasa Kabinet', ap: 2, ip: 15, rating: 2 },
      selaras: { ikon: '🤝', nama: 'Selaras rakan gabungan', ap: 2, hubungan: 3, percaya: 2 },
      wakil: { ikon: '✈️', nama: 'Wakil PM ke luar negara / negeri', ap: 3, myr: 3000, reputasi: 2, pengaruh: 3 },
      jelajah: { ikon: '🎤', nama: 'Jelajah akar umbi parti', ap: 2, pengaruh: 5, percaya: -3, akar: 2 }
    },
    PEMANGKU_PELUANG: 0.1, DILEMA_PELUANG: 0.08, DILEMA_MIN: 40, ABAI_PEMANGKU: -5,
    PEMANGKU: [
      { id: 'banjir', ikon: '🌊', nama: 'Banjir besar di pantai timur', pilihan: [
        { id: 'isytihar', label: 'Isytihar bencana dan gerakkan jentera', kesan: { rating: 3, myr: -2000, percaya: 4 } },
        { id: 'tunggu', label: 'Tunggu PM pulang', kesan: { pop: -3 } }] },
      { id: 'rakan', ikon: '🗳️', nama: 'Rakan gabungan mengugut tarik sokongan', pilihan: [
        { id: 'runding', label: 'Runding sendiri', peluang: 0.55, jaya: { hubungan: 6, pengaruh: 2 }, gagal: { hubungan: -5 } },
        { id: 'rujuk', label: 'Rujuk kepada PM', kesan: { percaya: 2 } }] },
      { id: 'mogok', ikon: '📢', nama: 'Himpunan besar membantah kenaikan harga', pilihan: [
        { id: 'temui', label: 'Temui wakil penunjuk perasaan', kesan: { pop: 2, percaya: -2, pengaruh: 2 } },
        { id: 'tegas', label: 'Arahkan polis kawal ketat', kesan: { pop: -2, percaya: 2 } }] }
    ],
    DILEMA: [{ id: 'setia', label: 'Setia kepada PM', kesan: { percaya: 8, pengaruh: -5 } }, { id: 'diam', label: 'Diam', kesan: { pengaruh: 4, percaya: -6 } },
      { id: 'sertai', label: 'Sertai desakan', kesan: { percaya: -25, pengaruh: 10, perwakilan: 5 } }]
  };

  function kab(p) { var K = KB(); return K ? K.getKabinet(p) : (p.kabinet || {}); }
  function adalahTPM(p) { var k = p ? kab(p) : null; return !!(k && k.hasGovernmentRole && k.roleLevel === 'TIMBALAN_PM'); }
  function kunci(p) { var sj = (kab(p).sejarah || []).filter(function (x) { return x && x.hasil === 'dilantik'; }), x = sj[sj.length - 1]; return x ? x.tahun + '-' + x.bulan : ''; }
  function getTPM(p) {
    var t = p && p.tpm && typeof p.tpm === 'object' ? salin(p.tpm) : {}, kc = kunci(p);
    if (t.kunci !== kc) { t = { kunci: kc, percaya: CONFIG.PERCAYA_AWAL, pengaruh: CONFIG.PENGARUH_AWAL, jk: null, tugas: {}, bilTugas: { idx: 0, n: 0 }, pemangku: null, dilema: null, rangkapTahun: 0 }; }
    t.tugas = t.tugas || {}; t.bilTugas = t.bilTugas || { idx: 0, n: 0 };
    return t;
  }
  function simpan(t, kesan, log, patch) { return S().applyEffects(kesan || {}, { kiraTindakan: !!log, patch: Object.assign({ tpm: t }, patch || {}), log: log }); }
  function ap(p, n) { return (Number(p.ap) || 0) >= n ? '' : 'AP tidak mencukupi (perlu ' + n + ').'; }
  function lapor(p) { return adalahTPM(p) ? '' : 'Hanya Timbalan Perdana Menteri.'; }
  function kesanKB(d) { var K = KB(); if (K && K.laras && (d.pop || d.rating)) { K.laras({ pop: d.pop || 0, rating: d.rating || 0 }); } }
  function hubungan(p, patch, n) { var P = PRU(); if (!P || !P.getPRU || !n) { return; } var pr = salin(P.getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + n, 0, 100); patch.pru = pr; }
  /** Guna kesan meter (percaya, pengaruh) dan kesan pemain; pulang { kesan, patch, kb }. */
  function guna(p, t, x) {
    var kesan = {}, patch = {}, kb = { pop: x.pop || 0, rating: x.rating || 0 };
    if (x.percaya) { t.percaya = clamp(t.percaya + x.percaya, 0, 100); }
    if (x.pengaruh) { t.pengaruh = clamp(t.pengaruh + x.pengaruh, 0, 100); }
    if (x.myr) { kesan.myr = x.myr; } if (x.reputasi) { kesan.reputasi = x.reputasi; } if (x.ip) { kesan.ip = x.ip; }
    if (x.akar || x.perwakilan) { kesan.kesetiaan = {}; if (x.akar) { kesan.kesetiaan.akarUmbi = x.akar; } if (x.perwakilan) { kesan.kesetiaan.perwakilan = x.perwakilan; } }
    hubungan(p, patch, x.hubungan || 0);
    return { kesan: kesan, patch: patch, kb: kb };
  }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  var LABEL = { percaya: 'Kepercayaan PM', pengaruh: 'Pengaruh pewaris', pop: 'Populariti', rating: 'Tadbir Urus', reputasi: 'Reputasi', hubungan: 'Hubungan Gabungan', akar: 'Sokongan Akar Umbi', perwakilan: 'Sokongan Perwakilan', ip: 'IP' };
  function teksKesan(x) { return Object.keys(x).filter(function (k) { return LABEL[k] && x[k]; }).map(function (k) { return LABEL[k] + ' ' + tanda(x[k]); }).concat(x.myr ? ['RM ' + Math.abs(x.myr).toLocaleString('en') + (x.myr < 0 ? ' dibelanjakan' : '')] : []).join(', '); }

  /* ---------- Portfolio rangkap ---------- */
  function pejabatUntuk(nama) { var x = CONFIG.PEJABAT.filter(function (z) { return z[0].test(nama); })[0]; return x ? x[1] : ''; }
  function senaraiRangkap(p) {
    var K = KB(), L = K && K.PORTFOLIO ? (K.PORTFOLIO.PARLIMEN || []) : [];
    return L.filter(function (d) { return d.tahap === 'MENTERI_PENUH'; }).map(function (d) { return { id: d.id, nama: d.nama, pejabat: pejabatUntuk(d.nama), kunci: /^Menteri Kewangan$/.test(d.nama) && getTPM(p).percaya < CONFIG.MOF.percaya ? 'perlu Kepercayaan PM ' + CONFIG.MOF.percaya : '' }; })
      .sort(function (a, b) { return (b.pejabat ? 1 : 0) - (a.pejabat ? 1 : 0) || a.nama.localeCompare(b.nama); });
  }
  function bolehRangkap(p) {
    if (!adalahTPM(p)) { return 'Hanya Timbalan Perdana Menteri.'; }
    var k = kab(p), t = getTPM(p);
    if (k.rangkap && t.rangkapTahun === p.tahun) { return 'Portfolio rangkap boleh ditukar sekali setahun.'; }
    return '';
  }
  function pilihRangkap(id) {
    var p = S().loadPlayer(), e = bolehRangkap(p); if (e) { return { ok: false, ralat: e }; }
    var k = salin(kab(p)), t = getTPM(p), d = id === 'tiada' ? { id: 'tiada', nama: '' } : senaraiRangkap(p).filter(function (x) { return x.id === id; })[0];
    if (!d) { return { ok: false, ralat: 'Portfolio tidak sah.' }; } if (d.kunci) { return { ok: false, ralat: 'Menteri Kewangan: ' + d.kunci + '.' }; } if (/^Menteri Kewangan$/.test(d.nama)) { t.pengaruh = clamp(t.pengaruh + CONFIG.MOF.pengaruh, 0, 100); }
    k.rangkap = { id: d.id, nama: d.nama }; t.rangkapTahun = p.tahun;
    var r = simpan(t, {}, { tindakan: 'tpm_rangkap', nama: d.nama ? 'TPM merangkap ' + d.nama : 'TPM tanpa portfolio', peringkat: 'ahli' }, { kabinet: k });
    return r.ok ? { ok: true, mesej: d.nama ? 'Anda kini Timbalan Perdana Menteri merangkap ' + d.nama + '.' + (d.pejabat ? ' Tab ' + d.pejabat + ' dibuka.' : '') : 'Anda kekal Timbalan Perdana Menteri tanpa portfolio: had tugas TPM +1 sebulan.' } : r;
  }
  function rangkap(p) { var k = kab(p); return k.rangkap || null; }

  /* ---------- Tugas ---------- */
  function hadTugas(p) { var r = rangkap(p); return r && r.id === 'tiada' ? CONFIG.HAD_TANPA : CONFIG.HAD_TUGAS; }
  function bilTugas(p, t) { return t.bilTugas.idx === idx(p) ? t.bilTugas.n : 0; }
  function sebabTugas(p, t, id) {
    var T = CONFIG.TUGAS[id]; if (!T) { return 'Tugas tidak sah.'; }
    if (id === 'jk' && !(t.jk && t.jk.tahun === p.tahun)) { return 'Pilih Jawatankuasa Kabinet tahun ini dahulu.'; }
    if (t.tugas[id] === idx(p)) { return 'Tugas ini sekali sebulan.'; }
    if (bilTugas(p, t) >= hadTugas(p)) { return 'Had ' + hadTugas(p) + ' tugas TPM sebulan.'; }
    if (T.myr && (Number(p.myr) || 0) < T.myr) { return 'Dana tidak mencukupi.'; }
    return ap(p, T.ap);
  }
  function pilihJK(id) {
    var p = S().loadPlayer(), e = lapor(p), t = getTPM(p), j = CONFIG.JK.filter(function (x) { return x.id === id; })[0]; if (e) { return { ok: false, ralat: e }; }
    if (!j) { return { ok: false, ralat: 'Jawatankuasa tidak sah.' }; } if (t.jk && t.jk.tahun === p.tahun) { return { ok: false, ralat: 'Jawatankuasa Kabinet dipilih sekali setahun.' }; }
    t.jk = { id: id, tahun: p.tahun }; var r = simpan(t, {}, { tindakan: 'tpm_jk', nama: j.nama, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Anda mempengerusikan ' + j.nama + ' tahun ini.' } : r;
  }
  function tugas(id) {
    var p = S().loadPlayer(), e = lapor(p), t = getTPM(p); if (e) { return { ok: false, ralat: e }; }
    var sb = sebabTugas(p, t, id); if (sb) { return { ok: false, ralat: sb }; }
    var T = CONFIG.TUGAS[id], x = { ip: T.ip, rating: T.rating, hubungan: T.hubungan, percaya: T.percaya, reputasi: T.reputasi, pengaruh: T.pengaruh, akar: T.akar, myr: T.myr ? -T.myr : 0 };
    if (id === 'jk') { var j = CONFIG.JK.filter(function (z) { return z.id === t.jk.id; })[0]; Object.keys(j.kesan).forEach(function (k) { x[k] = (x[k] || 0) + j.kesan[k]; }); }
    t.tugas[id] = idx(p); t.bilTugas = { idx: idx(p), n: bilTugas(p, t) + 1 };
    var g = guna(p, t, x); g.kesan.ap = -T.ap;
    var r = simpan(t, g.kesan, { tindakan: 'tpm_tugas', nama: T.nama, peringkat: 'ahli' }, g.patch); if (r.ok) { kesanKB(g.kb); }
    var n = r.ok && r.perubahan ? r.perubahan.ip : 0; if (n > 0) { x.ip = n; }
    return r.ok ? { ok: true, mesej: T.nama + ': ' + teksKesan(x) + '.' } : r;
  }

  /* ---------- Acara ---------- */
  function jawabPemangku(pil, o) {
    var p = S().loadPlayer(), e = lapor(p), t = getTPM(p); if (e) { return { ok: false, ralat: e }; }
    var a = t.pemangku && CONFIG.PEMANGKU.filter(function (z) { return z.id === t.pemangku.id; })[0], c = a && a.pilihan.filter(function (z) { return z.id === pil; })[0];
    if (!c) { return { ok: false, ralat: 'Tiada keputusan menunggu.' }; }
    var x = c.kesan, jaya = true; if (c.peluang !== undefined) { jaya = rng(o)() < c.peluang; x = jaya ? c.jaya : c.gagal; }
    if (x.myr && (Number(p.myr) || 0) < -x.myr) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
    t.pemangku = null; var g = guna(p, t, x), r = simpan(t, g.kesan, { tindakan: 'tpm_pemangku', nama: 'Pemangku PM: ' + a.nama, peringkat: 'ahli' }, g.patch); if (r.ok) { kesanKB(g.kb); }
    return r.ok ? { ok: true, mesej: c.label + (c.peluang !== undefined ? (jaya ? ' berjaya' : ' gagal') : '') + ': ' + teksKesan(x) + '.' } : r;
  }
  function jawabDilema(pil) {
    var p = S().loadPlayer(), e = lapor(p), t = getTPM(p); if (e) { return { ok: false, ralat: e }; }
    var c = t.dilema && CONFIG.DILEMA.filter(function (z) { return z.id === pil; })[0]; if (!c) { return { ok: false, ralat: 'Tiada keputusan menunggu.' }; }
    t.dilema = null; var g = guna(p, t, c.kesan), r = simpan(t, g.kesan, { tindakan: 'tpm_dilema', nama: 'Dilema kesetiaan: ' + c.label, peringkat: 'ahli' }, g.patch);
    return r.ok ? { ok: true, mesej: c.label + ': ' + teksKesan(c.kesan) + '.' + (pil === 'sertai' ? ' Hubungan dengan PM kini dingin; puak anda bersedia mencabar dalam pemilihan parti.' : '') } : r;
  }

  /* ---------- Bulanan (calendar.js) ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !adalahTPM(p)) { return { peristiwa: ev }; }
    var t = getTPM(p), r = rng(o), C = CONFIG, kesan = {}, patch = {}, ini = idx(p), rk = rangkap(p);
    if (rk && rk.nama) { kesan.myr = C.RANGKAP.elaun; patch.stress = clamp((Number(p.stress) || 0) + C.RANGKAP.stress, 0, 100); }
    t.percaya = clamp(t.percaya + (t.percaya < C.PERCAYA_SASARAN ? 1 : t.percaya > C.PERCAYA_SASARAN + 10 ? -1 : 0), 0, 100);
    if (rk && rk.nama === 'Menteri Kewangan') { t.percaya = clamp(t.percaya + C.MOF.susut, 0, 100); }
    if (t.pengaruh > C.PENGARUH_AWAL - 5) { t.pengaruh = clamp(t.pengaruh - C.PENGARUH_LUNTUR, 0, 100); }
    if (t.pengaruh >= C.PEWARIS) { kesan.kesetiaan = { perwakilan: 1 }; }
    if (t.pemangku && ini - t.pemangku.bulan >= 1) { t.percaya = clamp(t.percaya + C.ABAI_PEMANGKU, 0, 100); t.pemangku = null; ev.push({ jenis: 'kabinet', mesej: 'PM pulang dan mendapati keputusan tertangguh: Kepercayaan PM ' + C.ABAI_PEMANGKU + '.' }); }
    else if (!t.pemangku && r() < C.PEMANGKU_PELUANG) { var a = C.PEMANGKU[Math.floor(r() * C.PEMANGKU.length)]; t.pemangku = { id: a.id, bulan: ini }; ev.push({ jenis: 'kabinet', mesej: 'PM ke luar negara: anda Pemangku Perdana Menteri. ' + a.nama + ' (Pejabat TPM).' }); }
    if (t.dilema && ini - t.dilema.bulan >= 2) { t.dilema = null; t.pengaruh = clamp(t.pengaruh + 4, 0, 100); t.percaya = clamp(t.percaya - 6, 0, 100); }
    else if (!t.dilema && t.pengaruh >= C.DILEMA_MIN && r() < C.DILEMA_PELUANG) { t.dilema = { bulan: ini }; ev.push({ jenis: 'kabinet', mesej: 'Puak anda mendesak anda mencabar Perdana Menteri. Pilih pendirian di Pejabat TPM.' }); }
    var gugur = t.percaya < C.GUGUR && r() < C.GUGUR_PELUANG;
    if (gugur) {
      var k = salin(kab(p)), jadi = rk && rk.nama && pejabatUntuk(rk.nama) !== '' ? rk.nama : (rk && rk.nama ? rk.nama : '');
      if (jadi) { k.roleLevel = 'MENTERI_PENUH'; k.portfolioName = jadi; k.portfolioId = rk.id; } else { k.hasGovernmentRole = false; k.roleLevel = 'NONE'; k.portfolioName = ''; k.portfolioId = ''; }
      k.rangkap = null; k.sejarah = (k.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, nama: 'Timbalan Perdana Menteri', hasil: 'digugurkan' }]).slice(-10); patch.kabinet = k;
      ev.push({ jenis: 'kabinet', mesej: 'Rombakan kabinet: PM menggugurkan anda sebagai Timbalan Perdana Menteri' + (jadi ? '. Anda kekal ' + jadi + '.' : '.') });
    }
    Sv.applyEffects(kesan, { kiraTindakan: false, patch: Object.assign({ tpm: t }, patch) });
    return { peristiwa: ev };
  }

  function keadaan(p) {
    var t = getTPM(p), rk = rangkap(p), jk = t.jk && t.jk.tahun === p.tahun ? CONFIG.JK.filter(function (x) { return x.id === t.jk.id; })[0] : null;
    return { aktif: adalahTPM(p), percaya: t.percaya, pengaruh: t.pengaruh, rangkap: rk, rangkapPejabat: rk && rk.nama ? pejabatUntuk(rk.nama) : '', rangkapSebab: bolehRangkap(p), senaraiRangkap: senaraiRangkap(p),
      jk: jk, bil: bilTugas(p, t), had: hadTugas(p),
      tugas: Object.keys(CONFIG.TUGAS).map(function (id) { var T = CONFIG.TUGAS[id], sb = sebabTugas(p, t, id); return { id: id, ikon: T.ikon, nama: T.nama, ap: T.ap, myr: T.myr || 0, boleh: !sb, sebab: sb }; }),
      pemangku: t.pemangku ? CONFIG.PEMANGKU.filter(function (z) { return z.id === t.pemangku.id; })[0] : null, dilema: !!t.dilema };
  }

  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, adalahTPM: adalahTPM, getTPM: getTPM, keadaan: keadaan, senaraiRangkap: senaraiRangkap, pilihRangkap: pilihRangkap,
    pilihJK: pilihJK, tugas: tugas, jawabPemangku: jawabPemangku, jawabDilema: jawabDilema, prosesBulan: prosesBulan, teksKesan: teksKesan };
});
