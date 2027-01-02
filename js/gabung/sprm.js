/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/sprm.js */
;/* ==========================================================================
   Nusa Politik — js/sprm.js   (v14.40, maklum balas baris 44, mockup dipersetujui) — Kewangan Fasa 2: rasuah besar, SPRM, mahkamah, penjara
     💼 Tawaran rasuah besar: acara rawak (8% sebulan) bagi pemegang jawatan kerajaan; nilai ikut jawatan (EXCO RM 50 ribu - PM RM 5 juta).
        Tolak (Integriti Parti +3) · Terima (tunai, Risiko Siasatan +30, bukti tersimpan) · Lapor SPRM (Integriti +10, Reputasi +4, Penentang +5).
     ⚖️ Risiko Siasatan = risiko sendiri (rasuah, susut 1 sebulan) + 30% Risiko Audit harta (aset disembunyikan) + 30% risiko tadbir urus
        (maklumat dalaman, pengarah syarikat, jalan pintas kabinet). Risiko >= 50: peluang siasatan dibuka = (risiko - 40) / 200 sebulan.
     v17.22: peluang ikut risiko sebenar walaupun ada bukti; tiada siasatan bawah 20. Cara sah menurunkan risiko: js/bersih-sprm.js. v17.24: bukti jenis 'amla' (js/sumbangan.js).
     Kes 5 peringkat: siasatan -> ditahan reman (Stress +15, Reputasi -3) -> didakwa (v16.70: bercuti, jawatan kekal sehingga sabitan; pilih pembelaan dan peguam)
        -> perbicaraan 3-6 bulan -> keputusan. Bebas: Risiko -30, Reputasi +3. Bersalah: denda 5 x nilai rasuah (min RM 10,000) dan penjara
        (1-15 tahun; tawar pengakuan = separuh, segera); penjara >= 1 tahun: hilang kerusi dan hilang kelayakan bertanding 5 tahun selepas bebas (Perkara 48).
     ⚖️ v16.94: sabitan selepas bicara boleh dirayu (Mahkamah Rayuan, Mahkamah Persekutuan); kerusi dan jawatan kekal sehingga rayuan terakhir. Rayuan lama hanya bagi pengakuan bersalah.
     🔒 Penjara: AP 0 setiap bulan, tiada elaun / jawatan kerajaan; rayuan (RM 100,000, sekali, 25%), pengampunan (selepas separuh hukuman,
        sekali setahun), memoir penjara (sekali: Reputasi +2, Sokongan Akar Umbi +3).
   v14.47 (audit integriti, mockup dipersetujui): SATU meter Risiko SPRM (0-100) dengan pecahan sumber (rasuah, aset disembunyikan,
     jalan pintas kerajaan, konflik GLC / sampingan, lain-lain) menggantikan Risiko Tadbir Urus (integriti.js), Risiko Audit harta (harta.js)
     dan Risiko Audit GLC (glc.js). Rantaian: 40+ surat permintaan maklumat · 60+ satu Audit SPRM (cukai dielak + denda + yuran ikut jawatan;
     kerjasama = Risiko -25 dan tempoh tenang 12 bulan) · 75+ atau ada bukti: siasatan -> mahkamah. Parti ikut mahkamah: didakwa = keahlian
     digantung, bersalah = dipecat, bebas = dipulihkan (js/etika.js hukum()). Simpanan lama digabung sekali (v2).
   v16.30 (maklum balas baris 99): 🗑️ Musnahkan bukti dan 🕴️ Orang dalam SPRM (halangan keadilan). Sekali setiap 6 bulan, hanya sebelum didakwa.
     Berjaya: satu bukti hilang / siasatan ditutup, tetapi setiap percubaan (x.halang) menambah tahun penjara jika disabitkan kemudian.
     Gagal: terus ditahan reman, Risiko +25, hukuman lebih berat. x.halang = { berjaya, gagal, akhir }.
   State p.sprm = { v2, risiko, sumber:{rasuah,aset,kabinet,konflik,lain}, bukti:[{nilai,tahun,bulan,sumber}], tawaran, surat, audit, tenang, suratAkhir,
                    kes, penjara, hilangLayak, sejarah }
   ANDAIAN: proses dan nilai ialah anggaran permainan, bukan prosedur SPRM / mahkamah sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSPRM = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function H() { return modul('MyPolitikHarta', 'harta.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function PPM() { return modul('MyPolitikPejabatPM', 'pejabat-pm.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function tb(i) { return String(((i - 1) % 12) + 1).padStart(2, '0') + '/' + Math.floor((i - 1) / 12); }   // bulan/tahun (neutral BM / EN)
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = {
    TAWARAN: { peluang: 0.08, risiko: 30, tolak: 3, lapor: { skor: 10, reputasi: 4, penentang: 5 },
      nilai: { EXCO_NEGERI: 50000, TIMBALAN_MENTERI: 150000, MENTERI_BESAR: 400000, MENTERI_PENUH: 500000, TIMBALAN_PM: 1500000, PERDANA_MENTERI: 5000000 } },
    SENARIO: [{ id: 'lebuhraya', ikon: '🛣️', nama: 'Kontraktor projek lebuh raya' }, { id: 'balak', ikon: '🌲', nama: 'Syarikat konsesi balak' }, { id: 'tanah', ikon: '🗺️', nama: 'Pemaju menuntut kelulusan tanah' },
      { id: 'perolehan', ikon: '📦', nama: 'Pembekal kontrak perolehan kerajaan' }],
    RISIKO: { susut: 1, surat: 40, audit: 60, ambang: 75, dasar: 40, bahagi: 200, tutup: 0.6, tutupTolak: 20, tenang: 12, suratJeda: 12, minimum: 20 },
    BERSIH: { bulan: 12, susut: 2, reputasi: 4, serang: 0.7 },   // v17.22: rekod bersih
    AMLA: { min: 5, tambah: 5, maks: 20, denda: 5000000 },   // v17.24: Seksyen 4 AMLA: denda 5 kali nilai atau RM 5 juta, yang mana lebih tinggi
    SURAT: { ap: 1, kerjasama: -10, lewat: 5 },
    AUDIT: { yuran: 2500, denda: 1, kerjasama: -25, skor: 8, enggan: 15, reputasi: -5, konflikGLC: 60 },
    MIGRASI: { tadbir: 0.5, harta: 0.5, glc: 0.3 },
    REMAN: { stress: 15, reputasi: -3 }, CUTI_AP: 2, HAD_GLC: 55,   // v16.70: jawatan GLC sahaja tidak menaikkan Risiko SPRM melebihi 55 (bawah paras audit)
    PEGUAM: [{ id: 'tiada', nama: 'Peguam bela percuma', kos: 0, bonus: 0 }, { id: 'biasa', nama: 'Firma guaman', kos: 50000, bonus: 0.1 }, { id: 'kanan', nama: 'Peguam kanan', kos: 150000, bonus: 0.2 }, { id: 'ternama', nama: 'Peguam ternama', kos: 400000, bonus: 0.3 }],
    BELA: [{ id: 'bicara', nama: 'Bicara penuh' }, { id: 'tawar', nama: 'Tawar pengakuan' }, { id: 'politik', nama: 'Dakwa "pendakwaan politik"', akar: 5, reputasi: -5 }],
    BICARA: { min: 3, maks: 6, asas: 0.35, tanpaBukti: 0.3, perBukti: 0.1, min_: 0.05, maks_: 0.9 },
    HUKUM: { denda: 5, dendaMin: 10000, tahunPer: 200000, tahunMin: 1, tahunMaks: 15, layak: 5 },
    HALANG: { jeda: 6, risiko: 25, tahunJaya: 2, tahunGagal: 5, bebas: -0.15, tahunMaks: 20, reputasi: -5,
      cara: { musnah: { ap: 2, kadar: 0.2, min: 20000, peluang: 0.4, risiko: -10 }, dalam: { ap: 2, kadar: 0.4, min: 100000, peluang: 0.3, risiko: -30 } } },
    /* v16.94 (baris 333): Mahkamah Rayuan dan Mahkamah Persekutuan */
    RAYU: { rayuan: { nama: 'Mahkamah Rayuan', kos: 100000, min: 4, maks: 8, hakim: 0 }, persekutuan: { nama: 'Mahkamah Persekutuan', kos: 250000, min: 6, maks: 10, hakim: -0.05, izin: 0.4 }, tangguh: { asas: 0.6, jaminan: 500000 }, peguam: 0.5, halang: -0.1, semula: 0.2,
      alasan: { lemah: { ikon: '🔎', nama: 'Bukti lemah', ket: 'Lebih kuat jika bukti sedikit' }, undang: { ikon: '📜', nama: 'Kesilapan undang-undang', ket: 'Lebih kuat dengan peguam yang baik' }, berat: { ikon: '⚖️', nama: 'Hukuman terlalu berat', ket: 'Mengurangkan tempoh, bukan membebaskan' }, baharu: { ikon: '🆕', nama: 'Bukti baharu', ket: 'Tidak pasti, tambah tiga bulan' } } },
    PENJARA: { rayuan: { kos: 100000, peluang: 0.25 }, ampun: { asas: 0.15, kerajaan: 0.15, istana: 0.2 }, memoir: { reputasi: 2, akar: 3 } }
  };

  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : (p.kabinet || {}); }
  var SUMBER = [{ id: 'rasuah', ikon: '💰', nama: 'Rasuah diterima' }, { id: 'aset', ikon: '🏝️', nama: 'Aset disembunyikan' }, { id: 'kabinet', ikon: '📑', nama: 'Jalan pintas kerajaan' },
    { id: 'konflik', ikon: '🏢', nama: 'Konflik GLC / sampingan' }, { id: 'rizab', ikon: '🏦', nama: 'Dana rizab' }, { id: 'lain', ikon: '📌', nama: 'Lain-lain' }];   // v14.92: dana rizab
  function getSPRM(p) {
    var x = p && p.sprm && typeof p.sprm === 'object' ? salin(p.sprm) : {};
    x.risiko = clamp(Number(x.risiko) || 0, 0, 100); x.bukti = Array.isArray(x.bukti) ? x.bukti : []; x.sejarah = Array.isArray(x.sejarah) ? x.sejarah.slice(-12) : [];
    x.tawaran = x.tawaran || null; x.kes = x.kes || null; x.penjara = x.penjara || null; x.hilangLayak = x.hilangLayak || null;
    x.surat = x.surat || null; x.audit = x.audit || null; x.tenang = Number(x.tenang) || 0; x.suratAkhir = Number(x.suratAkhir) || 0;
    x.halang = x.halang && typeof x.halang === 'object' ? x.halang : null; x.bersih = Number(x.bersih) || 0; x.sijil = !!x.sijil;
    x.sumber = x.sumber && typeof x.sumber === 'object' ? x.sumber : {};
    if (!x.v2 && p) { migrasi(p, x); }
    return x;
  }
  /** v14.47: gabung meter lama (Risiko Tadbir Urus, Risiko Audit harta, Audit GLC) ke Risiko SPRM, sekali sahaja. */
  function migrasi(p, x) {
    var M = CONFIG.MIGRASI, I = p.integriti || {}, Hh = p.harta || {}, G = p.glc || {};
    var ta = Math.round((Number(I.risiko) || 0) * M.tadbir), ha = Math.round((Number(Hh.risikoAudit) || 0) * M.harta), ga = Math.round((Number(G.audit) || 0) * M.glc);
    x.sumber = { rasuah: x.risiko };
    if (ta) { x.sumber.kabinet = ta; } if (ha) { x.sumber.aset = ha; } if (ga) { x.sumber.konflik = ga; }
    x.risiko = clamp(x.risiko + ta + ha + ga, 0, 100); selaras(x); x.v2 = true;
  }
  /** Pecahan sumber tidak melebihi jumlah meter (susut / kerjasama mengurangkan semua sumber secara berkadar). */
  function selaras(x) {
    var j = 0; Object.keys(x.sumber).forEach(function (k) { x.sumber[k] = Math.max(0, Number(x.sumber[k]) || 0); j += x.sumber[k]; });
    if (j > x.risiko && j > 0) { var f = x.risiko / j; Object.keys(x.sumber).forEach(function (k) { x.sumber[k] = Math.round(x.sumber[k] * f * 10) / 10; }); }
  }
  function ubahRisiko(x, n, sumber) {
    x.risiko = clamp(Math.round(x.risiko + n), 0, 100);
    if (n > 0) { var s = sumber || 'lain'; x.sumber[s] = (Number(x.sumber[s]) || 0) + n; x.kotor = true; }
    selaras(x);
  }
  /** v14.47: pintu tunggal untuk menaikkan / menurunkan Risiko SPRM (integriti.tambahRisiko, harta, GLC, acara). Pulang nilai baharu. */
  function tambah(n, sumber, sebab) {
    var p = S().loadPlayer(); if (!p || p.tamat || !n) { return p ? getSPRM(p).risiko : 0; }
    var x = getSPRM(p); ubahRisiko(x, n, sumber);
    if (sebab && Math.abs(n) >= 3) { rekod(x, p, 'Risiko SPRM ' + (n > 0 ? '+' : '') + Math.round(n) + ': ' + sebab); }
    simpan(x, {}); return x.risiko;
  }
  function rekod(x, p, t) { x.sejarah = x.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, teks: t }]).slice(-12); }
  /** v17.22: peluang siasatan dibuka bulan ini. Bukti memberi peluang ikut risiko sebenar (20 = 2%, 60 = 10%); bawah 20 tiada siasatan. */
  function peluangSiasat(x) { var R = CONFIG.RISIKO, r = x.risiko; if (r < R.minimum || !(r >= R.ambang || x.bukti.length)) { return 0; } return r < 60 ? 0.02 + (r - R.minimum) / (60 - R.minimum) * 0.08 : (r - R.dasar) / R.bahagi; }
  function simpan(x, kesan, log, patch) { return S().applyEffects(kesan || {}, { kiraTindakan: !!log, pindahan: true, patch: Object.assign({ sprm: x }, patch || {}), log: log }); }
  /** Risiko Siasatan berkesan (0-100). */
  function risiko(p) { return Math.round(getSPRM(p).risiko); }   // v14.47: satu meter
  function nilaiRasuah(x) { return x.bukti.reduce(function (t, b) { return t + (Number(b.nilai) || 0); }, 0); }
  function dipenjara(p) { var x = p && p.sprm; return !!(x && x.penjara && idx(p) < x.penjara.hingga); }
  /** v16.70: didakwa atau sedang dibicarakan: bercuti daripada tugas, jawatan kekal. */
  function bercuti(p) { var x = p && p.sprm; if (x && x.rayu && !x.penjara) { return true; } return !!(x && x.kes && /^(dakwa|bicara)$/.test(x.kes.tahap)); }
  /** v16.70 (baris 218, 228, 242): sebab Risiko SPRM naik sendiri setiap bulan: [{ nama, n }]. */
  function punca(p) {
    var l = [], GL = modul('MyPolitikGLC', 'glc.js'), j = GL && GL.getGLC(p).jawatan, kj = !!kab(p).hasGovernmentRole; if (j && !kj && risiko(p) < CONFIG.HAD_GLC) { l.push({ nama: 'Jawatan GLC', n: (j.da || GL.CONFIG.AUDIT) + 1 }); }
    if (nilaiRasuah(getSPRM(p))) { l.push({ nama: 'Bukti rasuah masih wujud', n: 0 }); } return l;
  }
  /** Sebab hilang kelayakan bertanding (js/pru.js kelayakan), atau ''. */
  function hilangLayak(p) {
    var x = p && p.sprm; if (!x) { return ''; }
    if (dipenjara(p)) { return 'Sedang menjalani hukuman penjara'; } if (x.rayu) { return 'Sabitan sedang dirayu: belum boleh bertanding (Perkara 48)'; }
    return x.hilangLayak && idx(p) < x.hilangLayak.hingga ? 'Hilang kelayakan bertanding hingga ' + tb(x.hilangLayak.hingga) + ' (Perkara 48)' : '';
  }

  /* ---------- 💼 Tawaran rasuah ---------- */
  function jawabTawaran(pil) {
    var p = S().loadPlayer(), x = getSPRM(p), t = x.tawaran, T = CONFIG.TAWARAN; if (!t) { return { ok: false, ralat: 'Tiada tawaran menunggu.' }; }
    var sn = CONFIG.SENARIO.filter(function (s) { return s.id === t.id; })[0] || CONFIG.SENARIO[0], kesan = {}, mesej, I = IG();
    x.tawaran = null;
    if (pil === 'tolak') { mesej = 'Tawaran ditolak: Integriti Parti +' + T.tolak + '.'; rekod(x, p, 'Tolak rasuah: ' + sn.nama); }
    else if (pil === 'terima') { kesan.myr = t.nilai; ubahRisiko(x, T.risiko, 'rasuah'); x.bukti.push({ nilai: t.nilai, tahun: p.tahun, bulan: p.bulan, sumber: sn.nama }); mesej = 'Wang ' + rm(t.nilai) + ' diterima. Risiko SPRM +' + T.risiko + '; bukti transaksi kini wujud.'; rekod(x, p, 'Terima rasuah ' + rm(t.nilai)); }
    else if (pil === 'lapor') { kesan.reputasi = T.lapor.reputasi; kesan.kesetiaan = { penentang: T.lapor.penentang }; mesej = 'Tawaran dilaporkan kepada SPRM: Integriti Parti +' + T.lapor.skor + ', Reputasi +' + T.lapor.reputasi + '. Pihak yang dilaporkan kini memusuhi anda.'; rekod(x, p, 'Lapor rasuah kepada SPRM'); }
    else { x.tawaran = t; return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var r = simpan(x, kesan, { tindakan: 'sprm_tawaran', nama: sn.nama + ': ' + pil, peringkat: 'ahli' });
    if (r.ok && I && I.ubahSkor) { if (pil === 'tolak') { I.ubahSkor(T.tolak, 'Menolak tawaran rasuah'); } if (pil === 'lapor') { I.ubahSkor(T.lapor.skor, 'Melaporkan tawaran rasuah kepada SPRM'); } }
    return r.ok ? { ok: true, mesej: mesej } : r;
  }

  /* ---------- v16.30: 🗑️ Halang siasatan ---------- */
  function kosHalang(x, cara) { var c = CONFIG.HALANG.cara[cara]; return Math.max(c.min, Math.round(nilaiRasuah(x) * c.kadar / 1000) * 1000); }
  /** Sebab tidak boleh ('' = boleh). null = pilihan tidak dipaparkan. */
  function semakHalang(p, cara) {
    var x = getSPRM(p), c = CONFIG.HALANG.cara[cara]; if (!c || x.penjara || !x.bukti.length || (x.kes && x.kes.tahap !== 'siasat')) { return null; } if (cara === 'dalam' && !x.kes && x.risiko < CONFIG.RISIKO.surat) { return null; }
    return x.halang && idx(p) - (x.halang.akhir || 0) < CONFIG.HALANG.jeda ? 'Sekali setiap ' + CONFIG.HALANG.jeda + ' bulan.' : (Number(p.ap) || 0) < c.ap ? 'AP tidak mencukupi.' : (Number(p.myr) || 0) < kosHalang(x, cara) ? 'Dana tidak mencukupi.' : '';
  }
  function halang(cara, o) {
    var p = S().loadPlayer(), sb = semakHalang(p, cara); if (sb === null) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (sb) { return { ok: false, ralat: sb }; }
    var x = getSPRM(p), C = CONFIG.HALANG, c = C.cara[cara], kos = kosHalang(x, cara), ya = rng(o)() < c.peluang, kesan = { ap: -c.ap, myr: -kos }, hl = Object.assign({ berjaya: 0, gagal: 0 }, x.halang || {}), nama = cara === 'musnah' ? 'Musnahkan bukti' : 'Orang dalam SPRM', mesej; hl.akhir = idx(p);
    x.kotor = true; if (ya) {
      hl.berjaya++; ubahRisiko(x, c.risiko);
      if (cara === 'musnah') { x.bukti.sort(function (a, b) { return (b.nilai || 0) - (a.nilai || 0); }).shift(); mesej = 'Satu bukti hilang. Risiko SPRM ' + c.risiko + '.'; } else { x.kes = null; mesej = 'Siasatan ditutup secara senyap. Risiko SPRM ' + c.risiko + '.'; }
    } else {
      hl.gagal++; ubahRisiko(x, C.risiko, 'rasuah'); x.kes = Object.assign({ mula: idx(p) }, x.kes || {}, { tahap: 'reman' }); x.surat = null; x.audit = null; kesan.reputasi = C.reputasi;
      if (cara === 'dalam') { x.bukti.push({ nilai: kos, tahun: p.tahun, bulan: p.bulan, sumber: nama }); } x.kes.nilai = nilaiRasuah(x); mesej = '🚔 Anda ditangkap ketika menghalang siasatan. Kes terus ke mahkamah. Reputasi ' + C.reputasi + '.';
    }
    x.halang = hl; rekod(x, p, nama + ': ' + (ya ? 'berjaya' : 'gagal')); var r = simpan(x, kesan, { tindakan: 'sprm_halang', nama: nama, peringkat: 'ahli' }); return r.ok ? { ok: true, berjaya: ya, mesej: mesej } : r;
  }

  /* ---------- ⚖️ Kes ---------- */
  function pilihBela(bela, peguam) {
    var p = S().loadPlayer(), x = getSPRM(p), k = x.kes; if (!k || k.tahap !== 'dakwa') { return { ok: false, ralat: 'Tiada pertuduhan menunggu pembelaan.' }; }
    var B = CONFIG.BELA.filter(function (b) { return b.id === bela; })[0], G = CONFIG.PEGUAM.filter(function (g) { return g.id === peguam; })[0] || CONFIG.PEGUAM[0];
    if (!B) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (bela === 'tawar') { G = CONFIG.PEGUAM[0]; }
    if ((Number(p.myr) || 0) < G.kos) { return { ok: false, ralat: 'Dana tidak mencukupi untuk ' + G.nama + ' (' + rm(G.kos) + ').' }; }
    var kesan = { myr: -G.kos }, Bc = CONFIG.BICARA;
    k.bela = bela; k.peguam = G.id; k.tahap = 'bicara'; k.tamat = idx(p) + (bela === 'tawar' ? 1 : Bc.min + Math.floor(rng()() * (Bc.maks - Bc.min + 1)));
    if (B.akar) { kesan.kesetiaan = { akarUmbi: B.akar }; kesan.reputasi = B.reputasi; }
    rekod(x, p, 'Pembelaan: ' + B.nama + ', ' + G.nama);
    var r = simpan(x, kesan, { tindakan: 'sprm_bela', nama: 'Pembelaan kes SPRM: ' + B.nama, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: bela === 'tawar' ? 'Anda mengaku bersalah atas tawar pengakuan. Hukuman diputuskan bulan depan.' : 'Perbicaraan bermula; keputusan dijangka ' + tb(k.tamat) + '.' } : r;
  }
  function peluangBebas(x) {
    var k = x.kes, Bc = CONFIG.BICARA, G = CONFIG.PEGUAM.filter(function (g) { return g.id === (k && k.peguam); })[0] || CONFIG.PEGUAM[0], n = x.bukti.length;
    return clamp(Bc.asas + G.bonus + (n ? -Bc.perBukti * n : Bc.tanpaBukti) + (x.halang && x.halang.gagal ? CONFIG.HALANG.bebas : 0), Bc.min_, Bc.maks_);
  }
  function hukuman(x, tawar) {
    var H_ = CONFIG.HUKUM, nilai = nilaiRasuah(x), thn = clamp(Math.round(nilai / H_.tahunPer) + 1, H_.tahunMin, H_.tahunMaks);
    // v14.92: Pecah Amanah Jenayah oleh penjawat awam (Seksyen 409 Kanun Keseksaan): penjara 2-20 tahun; wang rizab dilucut hak
    var RZ = modul('MyPolitikRizab', 'rizab.js'), P9 = RZ ? RZ.CONFIG.S409 : { min: 2, maks: 20, perJuta: 1000000 }, rz = x.bukti.filter(function (b) { return b.jenis === 'rizab'; }).reduce(function (t, b) { return t + (Number(b.nilai) || 0); }, 0);
    if (rz) { var lain = nilai - rz, thL = lain > 0 ? clamp(Math.round(lain / H_.tahunPer) + 1, H_.tahunMin, H_.tahunMaks) : 0; thn = clamp(Math.max(thL, P9.min + Math.floor(rz / P9.perJuta)), P9.min, P9.maks); }
    var am = x.bukti.filter(function (b) { return b.jenis === 'amla'; }).reduce(function (t, b) { return t + (Number(b.nilai) || 0); }, 0), M9 = CONFIG.AMLA; if (am) { thn = clamp(thn + M9.tambah, M9.min, Math.max(M9.maks, thn)); }   // v17.24: wang kutipan masuk poket sendiri
    if (x.halang) { thn = Math.min(Math.max(CONFIG.HALANG.tahunMaks, thn), thn + CONFIG.HALANG.tahunJaya * (x.halang.berjaya || 0) + CONFIG.HALANG.tahunGagal * (x.halang.gagal || 0)); }   // v16.30: halangan keadilan
    if (tawar) { thn = Math.max(am ? M9.min : rz ? P9.min : H_.tahunMin, Math.floor(thn / 2)); } var sr = !!(x.kes && x.kes.sukarela), dn = am ? Math.max(M9.denda, nilai * H_.denda) : Math.max(H_.dendaMin, nilai * H_.denda); if (sr) { thn = Math.max(1, Math.round(thn / 2)); dn = Math.round(dn / 2); }   // v17.22: datang sendiri = hukuman separuh
    return { denda: dn, tahun: thn, rampas: rz + am, s409: !!rz, amla: !!am };
  }
  /** Lucut kerusi (penjara >= 1 tahun, Perkara 48) dan jawatan kerajaan. */
  function lucutKerusi(p, patch) {
    var R = PRU(); if (!R || !R.getPRU) { return []; }
    var pru = salin(R.getPRU(p)), hilang = [pru.status, pru.statusKedua].filter(Boolean).map(function (s) { return (s.jenis === 'ADUN' ? 'ADUN ' : 'Ahli Parlimen ') + (s.kerusi || ''); });
    pru.status = null; pru.statusKedua = null; patch.pru = pru; return hilang;
  }
  function lucutKerajaan(sebab) { var K = KB(), p = S().loadPlayer(); if (K && K.lucutJawatan && kab(p).hasGovernmentRole) { K.lucutJawatan(sebab); return true; } return false; }

  /* ---------- 🔒 Penjara ---------- */
  function rayuan(o) {
    var p = S().loadPlayer(), x = getSPRM(p), R = CONFIG.PENJARA.rayuan; if (!dipenjara(p)) { return { ok: false, ralat: 'Anda tidak dipenjara.' }; }
    if (x.penjara.rayuan) { return { ok: false, ralat: 'Rayuan hanya sekali.' }; }
    if ((Number(p.myr) || 0) < R.kos) { return { ok: false, ralat: 'Dana tidak mencukupi (perlu ' + rm(R.kos) + ').' }; }
    x.penjara.rayuan = true; var jaya = rng(o)() < R.peluang;
    if (jaya) { x.penjara = null; x.hilangLayak = null; x.bukti = []; x.risiko = 0; rekod(x, p, 'Rayuan berjaya: sabitan dibatalkan'); }
    else { rekod(x, p, 'Rayuan ditolak'); }
    var r = simpan(x, { myr: -R.kos }, { tindakan: 'sprm_rayuan', nama: 'Rayuan Mahkamah', peringkat: 'ahli' });
    return r.ok ? { ok: true, berjaya: jaya, mesej: jaya ? 'Mahkamah Rayuan membatalkan sabitan! Anda dibebaskan dan kelayakan bertanding dipulihkan.' : 'Rayuan ditolak. Hukuman dikekalkan.' } : r;
  }
  /* ---------- v16.94: ⚖️ rayuan dua peringkat ---------- */
  function peguamR(id) { return CONFIG.PEGUAM.filter(function (g) { return g.id === id; })[0] || CONFIG.PEGUAM[0]; }
  /** Peluang setiap hakim membenarkan rayuan (0-1). */
  function peluangHakim(y, alasan, peguam) {
    var R = CONFIG.RAYU, b = peguamR(peguam).bonus, q = alasan === 'lemah' ? 0.5 - 0.1 * y.bukti + (y.bukti ? 0 : 0.15) : alasan === 'undang' ? 0.22 + b * 0.5 : alasan === 'berat' ? 0.5 : 0.35;
    return clamp(q + b * R.peguam * 0.6 + R[y.per].hakim + (y.halang ? R.halang : 0), 0.05, 0.85);
  }
  function peluangRayu(q) { return q * q * q + 3 * q * q * (1 - q); }   // sekurang-kurangnya 2 daripada 3 hakim
  function semakRayu(p, peguam) { var x = getSPRM(p), y = x.rayu; if (!y || y.tahap !== 'pilih') { return 'Tiada rayuan untuk difailkan.'; } return (Number(p.myr) || 0) < CONFIG.RAYU[y.per].kos + peguamR(peguam).kos ? 'Dana tidak mencukupi.' : ''; }
  function failRayu(alasan, peguam, o) {
    var p = S().loadPlayer(), e = semakRayu(p, peguam), x = getSPRM(p), y = x.rayu, R = CONFIG.RAYU, r = rng(o); if (e) { return { ok: false, ralat: e }; } if (!R.alasan[alasan]) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } var P = R[y.per], kos = P.kos + peguamR(peguam).kos;
    if (P.izin && r() >= clamp(P.izin + peguamR(peguam).bonus * R.peguam, 0, 0.9)) { y.tahap = 'tamat'; rekod(x, p, 'Kebenaran merayu ditolak'); var t = simpan(x, { myr: -kos }, { tindakan: 'sprm_rayu', nama: 'Kebenaran merayu ditolak', peringkat: 'ahli' }); if (!t.ok) { return t; } var l = laksana(); return { ok: true, jaya: false, mesej: 'Mahkamah Persekutuan tidak memberi kebenaran merayu. ' + l.mesej }; }
    y.alasan = alasan; y.peguam = peguam; y.tahap = 'tunggu'; y.siap = idx(p) + P.min + Math.floor(r() * (P.maks - P.min + 1)) + (alasan === 'baharu' ? 3 : 0); rekod(x, p, 'Rayuan difailkan: ' + P.nama);
    var h = simpan(x, { myr: -kos }, { tindakan: 'sprm_rayu', nama: 'Rayuan: ' + P.nama, peringkat: 'ahli' }); return h.ok ? { ok: true, jaya: true, mesej: 'Rayuan difailkan di ' + P.nama + '. Keputusan dijangka ' + tb(y.siap) + '.' } : h;
  }
  function semakTangguh(p) { var y = getSPRM(p).rayu; return !y || y.tahap !== 'tunggu' || y.bebas || y.cubaT || dipenjara(p) ? 'Tidak tersedia.' : (Number(p.myr) || 0) < CONFIG.RAYU.tangguh.jaminan ? 'Dana tidak mencukupi.' : ''; }
  function mohonTangguh(o) {
    var p = S().loadPlayer(), e = semakTangguh(p), x = getSPRM(p), y = x.rayu, T = CONFIG.RAYU.tangguh; if (e) { return { ok: false, ralat: e }; } y.cubaT = true; var ya = rng(o)() < T.asas; if (ya) { y.bebas = true; y.jamin = T.jaminan; } rekod(x, p, ya ? 'Hukuman ditangguhkan' : 'Permohonan tangguh hukuman ditolak');
    var h = simpan(x, ya ? { myr: -T.jaminan } : {}, { tindakan: 'sprm_tangguh', nama: 'Permohonan tangguh hukuman', peringkat: 'ahli' }); if (!h.ok) { return h; } if (!ya) { masukPenjara(); } return { ok: true, jaya: ya, mesej: ya ? 'Hukuman ditangguhkan. Jaminan ' + rm(T.jaminan) + ' dipulangkan selepas keputusan.' : 'Permohonan ditolak. Anda menunggu keputusan rayuan dari penjara.' };
  }
  /** Mula menjalani hukuman sementara rayuan belum selesai (kerusi kekal sehingga rayuan terakhir; jawatan parti digantung dan jawatan kerajaan dilepaskan, v17.29). */
  /** v17.29 (baris 420): jawatan parti digantung selama di penjara; dipulangkan hanya jika sabitan dibatalkan. */
  function gantungJawatan() {
    var p = S().loadPlayer(), x = getSPRM(p), l = Array.isArray(p.jawatanList) ? p.jawatanList : []; if (!dipenjara(p) || !p.parti || (!l.length && /^Ahli Biasa$/i.test(p.jawatan || 'Ahli Biasa'))) { return ''; }
    x.jawatanGantung = { l: salin(l), j: p.jawatan }; var r = simpan(x, {}, { tindakan: 'sprm_jawatan', nama: 'Jawatan parti digantung semasa di penjara', peringkat: 'ahli' }, { jawatanList: [], jawatan: 'Ahli Biasa', perwakilan: { cawangan: 0, bahagian: 0 }, cabaran: null }); return r && r.ok ? '🏛️ Jawatan parti anda digantung selama anda di penjara: ' + (l.map(function (j) { return j.jawatan; }).join(', ') || p.jawatan) + '.' : '';
  }
  function pulangJawatan() {
    var p = S().loadPlayer(), x = getSPRM(p), g = x.jawatanGantung; if (!g) { return ''; } delete x.jawatanGantung; var ada = (p.jawatanList || []).length || statusParti(p) === 'dipecat';
    simpan(x, {}, undefined, ada ? {} : { jawatanList: g.l, jawatan: g.j }); return ada || !g.l.length ? '' : ' Jawatan parti anda dipulangkan.';
  }
  function masukPenjara() { var p = S().loadPlayer(), x = getSPRM(p), y = x.rayu; if (!y || x.penjara) { return; } x.penjara = { mula: idx(p), hingga: idx(p) + y.tahun * 12, tahun: y.tahun, rayuan: true, ampun: 0, memoir: false }; rekod(x, p, 'Dipenjara sementara menunggu rayuan'); simpan(x, {}); lucutKerajaan('Dipenjara sementara menunggu rayuan'); return gantungJawatan(); }
  /** Semua rayuan tamat: hukuman, kerusi, jawatan kerajaan dan keahlian parti. */
  function laksana() {
    var p = S().loadPlayer(), x = getSPRM(p), y = x.rayu, ini = idx(p), patch = {}; if (!y) { return { ok: false, ralat: 'Tiada hukuman.', mesej: '' }; } var hilang = lucutKerusi(p, patch), mula = x.penjara ? x.penjara.mula : ini, pulang = y.jamin || 0;
    x.penjara = Object.assign({ ampun: 0, memoir: false }, x.penjara || {}, { mula: mula, hingga: Math.max(ini + 1, mula + y.tahun * 12), tahun: y.tahun, rayuan: true }); x.hilangLayak = { hingga: x.penjara.hingga + CONFIG.HUKUM.layak * 12 }; x.rayu = null; rekod(x, p, 'Rayuan tamat: hukuman ' + y.tahun + ' tahun');
    var r = simpan(x, { myr: pulang }, { tindakan: 'sprm_laksana', nama: 'Hukuman penjara bermula', peringkat: 'ahli' }, patch); if (!r.ok) { return r; } lucutKerajaan('Disabitkan kesalahan rasuah'); var pt = ikutMahkamah('pecat');
    return { ok: true, mesej: 'Hukuman penjara ' + y.tahun + ' tahun dikuatkuasakan (bebas ' + tb(x.penjara.hingga) + ').' + (hilang.length ? ' Kerusi dilucutkan: ' + hilang.join(', ') + '.' : '') + (pt ? ' ' + pt : '') };
  }
  function prosesRayu(o) {
    var p = S().loadPlayer(), x = getSPRM(p), y = x.rayu, ini = idx(p), ev = [], r = rng(o), kata = function (m) { ev.push({ jenis: 'sprm_sabit', mesej: m }); }; if (!y) { return ev; }
    if (y.tahap === 'pilih' && ini > y.i) { kata('🔒 Tiada rayuan difailkan. ' + laksana().mesej); return ev; }
    if (y.tahap === 'tunggu' && !y.bebas && !x.penjara && ini > y.i) { var gj = masukPenjara(); kata('🔒 Hukuman tidak ditangguhkan. Anda menunggu keputusan rayuan dari penjara.'); if (gj) { kata(gj); } return ev; }
    if (y.tahap !== 'tunggu' || ini < y.siap) { return ev; }
    var q = peluangHakim(y, y.alasan, y.peguam); if (y.alasan === 'baharu') { q = clamp(q + (r() * 2 - 1) * 0.3, 0.05, 0.85); } var hk = [0, 1, 2].map(function () { return r() < q; }), ya = hk.filter(Boolean).length, P = CONFIG.RAYU[y.per], kira = ya + ' lawan ' + (3 - ya);
    if (ya >= 2) {
      if (y.alasan === 'berat') { y.tahun = Math.max(1, Math.floor(y.tahun / 2)); x.rayu = y; simpan(x, {}); kata('⚖️ ' + P.nama + ' mengurangkan hukuman anda (' + kira + '). ' + laksana().mesej); return ev; }
      var semula = r() < CONFIG.RAYU.semula, balik = (y.jamin || 0) + y.bayar; x.penjara = null; x.hilangLayak = null; x.rayu = null; if (semula) { x.kes = { tahap: 'dakwa', mula: ini, dakwa: ini, cuti: true, nilai: 0 }; x.bukti = y.asalBukti || []; }
      rekod(x, p, semula ? 'Rayuan: bicara semula diperintahkan' : 'Rayuan berjaya: sabitan dibatalkan'); simpan(x, { myr: balik, reputasi: semula ? 0 : 3 }); kata(semula ? '⚖️ ' + P.nama + ' memerintahkan perbicaraan semula (' + kira + '). Pilih pembelaan sekali lagi.' : '🎉 ' + P.nama + ' membatalkan sabitan (' + kira + '). Anda bebas. Denda dipulangkan dan Reputasi +3.'); var pj = pulangJawatan(); if (pj) { kata('🏛️' + pj); } return ev;
    }
    if (y.per === 'rayuan') { y.per = 'persekutuan'; y.tahap = 'pilih'; y.i = ini; y.alasan = null; rekod(x, p, 'Mahkamah Rayuan menolak rayuan'); simpan(x, {}); kata('❌ Mahkamah Rayuan menolak rayuan anda (' + kira + '). Mohon kebenaran merayu ke Mahkamah Persekutuan bulan ini, atau terima hukuman.'); return ev; }
    kata('❌ Mahkamah Persekutuan menolak rayuan terakhir anda (' + kira + '). ' + laksana().mesej); return ev;
  }
  function keadaanRayu(p) {
    var x = getSPRM(p), y = x.rayu; if (!y) { return null; } var P = CONFIG.RAYU[y.per];
    return { per: y.per, nama: P.nama, tahap: y.tahap, tahun: y.tahun, denda: y.denda, kos: P.kos, izin: P.izin ? function (g) { return Math.round(clamp(P.izin + peguamR(g).bonus * CONFIG.RAYU.peguam, 0, 0.9) * 100); } : null, siap: y.siap ? tb(y.siap) : '', bebas: !!y.bebas, penjara: !!x.penjara, tangguh: semakTangguh(p), alasan: y.alasan, peluang: function (a, g) { return Math.round(peluangRayu(peluangHakim(y, a, g)) * 100); }, semak: function (g) { return semakRayu(p, g); } };
  }
  function peluangAmpun(p) {
    var A = CONFIG.PENJARA.ampun, R = PRU(), gov = R && R.kerajaanSemasa ? R.kerajaanSemasa(p, 'MP') !== false : false, P = PPM(), hub = 50;
    try { if (P && P.getPPM && p.ppm) { hub = P.getPPM(p).istana.hub; } } catch (e) { /* tiada */ }
    return clamp(A.asas + (gov ? A.kerajaan : 0) + A.istana * hub / 100, 0, 0.6);
  }
  function bolehAmpun(p, x) { if (!dipenjara(p)) { return 'Anda tidak dipenjara.'; } if (x.rayu) { return 'Selepas semua rayuan tamat.'; } var j = x.penjara; if (idx(p) - j.mula < (j.hingga - j.mula) / 2) { return 'Pengampunan selepas separuh hukuman (' + tb(Math.ceil(j.mula + (j.hingga - j.mula) / 2)) + ').'; } if (j.ampun === p.tahun) { return 'Permohonan pengampunan sekali setahun.'; } return ''; }
  function pengampunan(o) {
    var p = S().loadPlayer(), x = getSPRM(p), sb = bolehAmpun(p, x); if (sb) { return { ok: false, ralat: sb }; }
    x.penjara.ampun = p.tahun; var jaya = rng(o)() < peluangAmpun(p);
    if (jaya) { x.penjara = null; x.hilangLayak = null; rekod(x, p, 'Diampunkan Lembaga Pengampunan'); } else { rekod(x, p, 'Permohonan pengampunan ditolak'); }
    var r = simpan(x, {}, { tindakan: 'sprm_ampun', nama: 'Permohonan pengampunan', peringkat: 'ahli' });
    return r.ok ? { ok: true, berjaya: jaya, mesej: jaya ? 'Lembaga Pengampunan memberi pengampunan penuh! Anda dibebaskan dan boleh bertanding semula.' : 'Permohonan pengampunan ditolak. Cuba lagi tahun depan.' } : r;
  }
  function memoir() {
    var p = S().loadPlayer(), x = getSPRM(p), M = CONFIG.PENJARA.memoir; if (!dipenjara(p)) { return { ok: false, ralat: 'Anda tidak dipenjara.' }; }
    if (x.penjara.memoir) { return { ok: false, ralat: 'Memoir penjara sudah ditulis.' }; }
    x.penjara.memoir = true; rekod(x, p, 'Menulis memoir penjara');
    if (ST() && ST().laras) { ST().laras({ stress: -10 }); p = S().loadPlayer(); }   // v14.49: memoir mengurangkan stres
    var r = simpan(x, { reputasi: M.reputasi, kesetiaan: { akarUmbi: M.akar } }, { tindakan: 'sprm_memoir', nama: 'Memoir penjara', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Memoir penjara diterbitkan: Reputasi +' + M.reputasi + ', Sokongan Akar Umbi +' + M.akar + ' (simpati), Stres -10.' } : r;
  }

  /* ---------- Bulanan (calendar.js, selepas harta / kewangan) ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev }; }
    ev = prosesRayu(o); if (ev.length) { p = Sv.loadPlayer(); if (p.tamat) { return { peristiwa: ev }; } }   // v16.94
    var x = getSPRM(p), r = rng(o), C = CONFIG, ini = idx(p), kesan = {}, patch = {}, lucut = '', parti = '';
    /* penjara */
    if (x.penjara) {
      if (ini < x.penjara.hingga) { var gj2 = gantungJawatan(); if (gj2) { ev.push({ jenis: 'sprm', mesej: gj2 }); p = Sv.loadPlayer(); x = getSPRM(p); } }   // v17.29: simpanan yang sudah di penjara
      if (ini >= x.penjara.hingga) { delete x.jawatanGantung; ev.push({ jenis: 'sprm', mesej: 'Anda dibebaskan dari penjara. ' + (x.hilangLayak ? 'Hilang kelayakan bertanding hingga ' + tb(x.hilangLayak.hingga) + ' (Perkara 48).' : '') }); x.penjara = null; rekod(x, p, 'Dibebaskan dari penjara'); }
      else { kesan.ap = -(Number(p.ap) || 0); }
      Sv.applyEffects(kesan, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: { sprm: x } });
      return { peristiwa: ev };
    }
    if (x.kotor || x.bukti.length || x.kes) { x.bersih = 0; x.sijil = false; x.kotor = false; } else {   // v17.22: rekod bersih
      x.bersih++; if (x.bersih >= C.BERSIH.bulan && !x.sijil) { x.sijil = true; if (kab(p).hasGovernmentRole || (PRU() && PRU().semuaStatus && PRU().semuaStatus(p).length)) { kesan.reputasi = C.BERSIH.reputasi; ev.push({ jenis: 'sprm', mesej: '🏅 12 bulan tanpa punca baharu: anda menerima sijil integriti. Reputasi +' + C.BERSIH.reputasi + '.' }); } }
    }
    x.risiko = clamp(x.risiko - (x.sijil ? C.BERSIH.susut : C.RISIKO.susut), 0, 100); selaras(x);
    /* tawaran rasuah */
    var k = kab(p), nilaiAsas = k.hasGovernmentRole ? C.TAWARAN.nilai[k.roleLevel] : 0;
    if (x.tawaran && x.tawaran.bulan < ini) { x.tawaran = null; }
    if (!x.tawaran && !x.kes && nilaiAsas && r() < C.TAWARAN.peluang) {
      var sn = C.SENARIO[Math.floor(r() * C.SENARIO.length)], nilai = Math.round(nilaiAsas * (0.7 + r() * 0.6) / 1000) * 1000;
      x.tawaran = { id: sn.id, nilai: nilai, bulan: ini }; ev.push({ jenis: 'sprm', mesej: '💼 Tawaran rasuah: ' + sn.nama + ' menawarkan ' + rm(nilai) + '. Jawab di tab Harta › Integriti bulan ini.' });
    }
    /* kes */
    if (bercuti(p) && x.kes && x.kes.gantungParti) { parti = 'pulih'; x.kes.gantungParti = false; x.kes.cuti = true; }   // v16.70: simpanan lama yang digantung sebelum sabitan dipulihkan
    if (bercuti(p)) { kesan.ap = -Math.min(CONFIG.CUTI_AP, Number(p.ap) || 0); }
    /* v14.47 rantaian: surat / audit tidak dijawab */
    if (x.surat && x.surat.bulan < ini) { x.surat = null; ubahRisiko(x, C.SURAT.lewat, 'lain'); rekod(x, p, 'Surat SPRM tidak dijawab'); ev.push({ jenis: 'sprm', mesej: 'Anda tidak menjawab surat SPRM: Risiko SPRM +' + C.SURAT.lewat + '.' }); }
    if (x.audit && x.audit.bulan < ini) { x.audit = null; ubahRisiko(x, C.AUDIT.enggan, 'lain'); kesan.reputasi = (kesan.reputasi || 0) + C.AUDIT.reputasi; rekod(x, p, 'Audit SPRM tidak dijawab'); ev.push({ jenis: 'sprm', mesej: 'Anda tidak memberi kerjasama kepada Audit SPRM: Risiko SPRM +' + C.AUDIT.enggan + ', Reputasi ' + C.AUDIT.reputasi + '.' }); }
    var rs = x.risiko, tenang = x.tenang && ini < x.tenang;
    if (!x.kes) {
      var pS = peluangSiasat(x); if (pS && r() < pS) { x.kes = { tahap: 'siasat', mula: ini, nilai: nilaiRasuah(x) }; x.surat = null; x.audit = null; ev.push({ jenis: 'sprm', mesej: '⚖️ SPRM membuka kertas siasatan terhadap anda (Risiko SPRM ' + Math.round(rs) + ').' }); rekod(x, p, 'Siasatan SPRM dibuka'); }
      else if (!tenang && !x.audit && !x.surat && rs >= C.RISIKO.audit) { var aj = jumlahAudit(p); x.audit = { bulan: ini, cukai: aj.cukai, yuran: aj.yuran }; ev.push({ jenis: 'sprm', mesej: '🟠 SPRM membuka Audit ke atas harta dan urusan anda (Risiko SPRM ' + Math.round(rs) + '). Jawab di tab Harta › Integriti bulan ini.' }); rekod(x, p, 'Audit SPRM dibuka'); }
      else if (!tenang && !x.audit && !x.surat && rs >= C.RISIKO.surat && (!x.suratAkhir || ini - x.suratAkhir >= C.RISIKO.suratJeda)) { x.surat = { bulan: ini }; x.suratAkhir = ini; ev.push({ jenis: 'sprm', mesej: '✉️ SPRM menghantar surat permintaan maklumat (Risiko SPRM ' + Math.round(rs) + '). Jawab di tab Harta › Integriti bulan ini.' }); rekod(x, p, 'Surat permintaan maklumat SPRM'); }
    } else if (x.kes.tahap === 'siasat') {
      if (x.bukti.length || rs >= 60 || r() >= C.RISIKO.tutup) { x.kes.tahap = 'reman'; kesan.reputasi = C.REMAN.reputasi; ev.push({ jenis: 'sprm', mesej: '🚔 Anda ditahan reman oleh SPRM. Stress +' + C.REMAN.stress + ', Reputasi ' + C.REMAN.reputasi + '.' }); rekod(x, p, 'Ditahan reman'); if (ST() && ST().laras) { ST().laras({ stress: C.REMAN.stress }); p = Sv.loadPlayer(); } }
      else { x.kes = null; x.risiko = clamp(x.risiko - C.RISIKO.tutupTolak, 0, 100); ev.push({ jenis: 'sprm', mesej: 'SPRM menutup siasatan: tiada kes untuk didakwa.' }); rekod(x, p, 'Siasatan ditutup'); }
    } else if (x.kes.tahap === 'reman') {
      x.kes.tahap = 'dakwa'; x.kes.dakwa = ini; x.kes.cuti = true;   // v16.70 (baris 255, 267, 271): jawatan hanya hilang selepas sabitan; semasa kes berjalan pemain bercuti
      ev.push({ jenis: 'sprm', mesej: '⚖️ Anda didakwa di mahkamah. Anda bercuti daripada tugas; semua jawatan kekal sehingga keputusan. Pilih pembelaan di tab Harta › Integriti.' }); rekod(x, p, 'Didakwa di mahkamah');
    } else if (x.kes.tahap === 'dakwa' && ini - x.kes.dakwa >= 1) {
      x.kes.bela = 'bicara'; x.kes.peguam = 'tiada'; x.kes.tahap = 'bicara'; x.kes.tamat = ini + C.BICARA.min; ev.push({ jenis: 'sprm', mesej: 'Tiada pembelaan dipilih: perbicaraan bermula dengan peguam bela percuma.' });
    } else if (x.kes.tahap === 'bicara' && ini >= x.kes.tamat) {
      var tawar = x.kes.bela === 'tawar', bebas = !tawar && r() < peluangBebas(x);
      if (bebas) { kesan.reputasi = (kesan.reputasi || 0) + 3; ubahRisiko(x, -30); x.bukti = []; x.halang = null; if (x.kes.gantungParti) { parti = 'pulih'; } x.kes = null; ev.push({ jenis: 'sprm', mesej: '🎉 Mahkamah membebaskan anda daripada semua pertuduhan. Reputasi +3.' }); rekod(x, p, 'Dibebaskan oleh mahkamah'); }
      else if (!tawar) {   // v16.94 (baris 333): sabitan boleh dirayu; jawatan kekal sehingga rayuan terakhir
        var h9 = hukuman(x, false), by9 = Math.min(Math.max(0, Number(p.myr) || 0), h9.denda + h9.rampas); if (h9.s409 && p.rizab) { patch.rizab = Object.assign({}, p.rizab, { yayasan: 0 }); } kesan.myr = -by9;
        x.rayu = { per: 'rayuan', tahap: 'pilih', i: ini, tahun: h9.tahun, denda: h9.denda, bayar: by9, bukti: x.bukti.length, halang: !!(x.halang && x.halang.gagal), peguam: x.kes.peguam || 'tiada', bebas: false, asalBukti: salin(x.bukti) }; x.kes = null; x.bukti = []; x.risiko = 0; x.halang = null; x.sumber = {};
        ev.push({ jenis: 'sprm_sabit', mesej: '🔒 Mahkamah Tinggi mendapati anda BERSALAH' + (h9.s409 ? ' (Pecah Amanah Jenayah, Seksyen 409; ' + rm(h9.rampas) + ' wang rizab dilucut hak)' : h9.amla ? ' (Seksyen 4 AMLA; ' + rm(h9.rampas) + ' dilucut hak)' : '') + ': denda ' + rm(h9.denda) + ' dan penjara ' + h9.tahun + ' tahun. Failkan rayuan bulan ini di tab Harta › Integriti, atau hukuman bermula bulan depan.' }); rekod(x, p, 'Bersalah: penjara ' + h9.tahun + ' tahun');
      }
      else {
        var hk = hukuman(x, tawar), bayar = Math.min(Math.max(0, Number(p.myr) || 0), hk.denda + hk.rampas), hilang = lucutKerusi(p, patch);
        if (hk.s409 && p.rizab) { patch.rizab = Object.assign({}, p.rizab, { yayasan: 0 }); }
        kesan.myr = -bayar; x.penjara = { mula: ini, hingga: ini + hk.tahun * 12, tahun: hk.tahun, rayuan: false, ampun: 0, memoir: false };
        x.hilangLayak = { hingga: ini + hk.tahun * 12 + C.HUKUM.layak * 12 }; x.kes = null; x.bukti = []; x.risiko = 0; x.halang = null;
        ev.push({ jenis: 'sprm', mesej: '🔒 Mahkamah mendapati anda BERSALAH' + (hk.s409 ? ' (Pecah Amanah Jenayah, Seksyen 409; ' + rm(hk.rampas) + ' wang rizab dilucut hak)' : hk.amla ? ' (Seksyen 4 AMLA; ' + rm(hk.rampas) + ' dilucut hak)' : '') + ': denda ' + rm(hk.denda) + ' dan penjara ' + hk.tahun + ' tahun (bebas ' + tb(x.penjara.hingga) + ').' + (hilang.length ? ' Kerusi dilucutkan: ' + hilang.join(', ') + '.' : '') + ' Hilang kelayakan bertanding hingga ' + tb(x.hilangLayak.hingga) + '.' });
        rekod(x, p, 'Bersalah: penjara ' + hk.tahun + ' tahun'); lucut = 'Disabitkan kesalahan rasuah'; parti = 'pecat'; x.sumber = {};
      }
    }
    if (parti === 'gantung' && x.kes) { x.kes.gantungParti = statusParti(p) === 'baik'; }
    Sv.applyEffects(kesan, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: Object.assign({ sprm: x }, patch) });
    if (lucut) { lucutKerajaan(lucut); }
    var pm = ikutMahkamah(parti); if (pm) { ev.push({ jenis: 'sprm', mesej: pm }); }
    return { peristiwa: ev };
  }

  /* ---------- v14.47: parti ikut keputusan mahkamah (satu kejadian, satu hukuman) ---------- */
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function statusParti(p) { var E = ET(); try { return E ? E.getEtika(p).status : 'baik'; } catch (e) { return 'baik'; } }
  function ikutMahkamah(jenis) {
    var E = ET(), p = S().loadPlayer(); if (!E || !jenis || !p || !p.parti || (p.duta && p.duta.aktif) || (p.tyt && p.tyt.aktif)) { return ''; }
    var st = statusParti(p);
    if (jenis === 'gantung' && st === 'baik' && E.hukum) { E.hukum('digantung', 'Didakwa di mahkamah atas pertuduhan rasuah (SPRM)', 'Perlembagaan parti'); return '🏛️ Parti menggantung hak keahlian anda sementara kes mahkamah berjalan.'; }
    if (jenis === 'pecat' && st !== 'dipecat' && E.hukum) { E.hukum('dipecat', 'Disabitkan kesalahan rasuah oleh mahkamah', 'Perlembagaan parti'); return '🏛️ Parti memecat anda selepas sabitan mahkamah.'; }
    if (jenis === 'pulih' && st === 'digantung') {
      var e = E.getEtika(p); e.status = 'baik'; e.hukuman = null; e.rekod = (e.rekod || []).concat([{ jenis: 'pulih', perkara: 'Keahlian dipulihkan selepas dibebaskan mahkamah', tahun: p.tahun, bulan: p.bulan }]).slice(-20);
      S().applyEffects({}, { kiraTindakan: false, patch: { etika: e } }); return '🏛️ Parti memulihkan hak keahlian anda selepas dibebaskan mahkamah.';
    }
    return '';
  }

  /* ---------- v14.47: surat permintaan maklumat & Audit SPRM ---------- */
  function pengganda(p) { var EV = modul('MyPolitikEvents', 'events.js'); try { return EV && EV.pengganda ? EV.pengganda(p) : 1; } catch (e) { return 1; } }
  function jumlahAudit(p) { var Hh = H(), elak = Hh ? Number(Hh.getHarta(p).cukaiElak) || 0 : 0, A = CONFIG.AUDIT; return { cukai: Math.round(elak * (1 + A.denda)), yuran: Math.round(A.yuran * pengganda(p)) }; }
  function jawabSurat(pil) {
    var p = S().loadPlayer(), x = getSPRM(p), C = CONFIG.SURAT; if (!x.surat) { return { ok: false, ralat: 'Tiada surat SPRM menunggu.' }; }
    if (pil === 'kerjasama') {
      if ((Number(p.ap) || 0) < C.ap) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + C.ap + ').' }; }
      x.surat = null; ubahRisiko(x, C.kerjasama); rekod(x, p, 'Surat SPRM: beri kerjasama');
      var r = simpan(x, { ap: -C.ap }, { tindakan: 'sprm_surat', nama: 'Surat SPRM: beri kerjasama', peringkat: 'ahli' });
      return r.ok ? { ok: true, mesej: 'Anda memberi maklumat yang diminta. Risiko SPRM ' + C.kerjasama + '.' } : r;
    }
    if (pil === 'lewat') { x.surat = null; ubahRisiko(x, C.lewat, 'lain'); rekod(x, p, 'Surat SPRM: dilewatkan'); var r2 = simpan(x, {}, { tindakan: 'sprm_surat', nama: 'Surat SPRM: lewatkan', peringkat: 'ahli' }); return r2.ok ? { ok: true, mesej: 'Anda melewatkan jawapan. Risiko SPRM +' + C.lewat + '.' } : r2; }
    return { ok: false, ralat: 'Pilihan tidak sah.' };
  }
  function jawabAudit(pil) {
    var p = S().loadPlayer(), x = getSPRM(p), A = CONFIG.AUDIT, au = x.audit; if (!au) { return { ok: false, ralat: 'Tiada Audit SPRM menunggu.' }; }
    var patch = {}, kesan = {}, mesej, I = IG();
    if (pil === 'kerjasama') {
      var aj = jumlahAudit(p), jumlah = aj.cukai + aj.yuran, bayar = Math.min(Math.max(0, Number(p.myr) || 0), jumlah), Hh = H();
      kesan.myr = -bayar;
      if (Hh && (aj.cukai || jumlah > bayar)) { var h = salin(Hh.getHarta(p)); h.cukaiElak = 0; h.risikoAudit = 0; h.tertunggak = (Number(h.tertunggak) || 0) + (jumlah - bayar); patch.harta = h; }
      var GL = modul('MyPolitikGLC', 'glc.js'), gm = '';
      if (GL && GL.getGLC) { var g = salin(GL.getGLC(p)); if (g.jawatan && g.konflik >= A.konflikGLC) { gm = ' Jawatan ' + g.jawatan.nama + ' dilepaskan kerana konflik kepentingan.'; g.sejarah = (g.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, nama: g.jawatan.nama, hasil: 'audit' }]).slice(-10); g.jawatan = null; g.konflik = 0; g.audit = 0; patch.glc = g; } }
      x.audit = null; x.tenang = idx(p) + CONFIG.RISIKO.tenang; ubahRisiko(x, A.kerjasama); rekod(x, p, 'Audit SPRM: kerjasama penuh (' + rm(jumlah) + ')');
      mesej = 'Kerjasama penuh: ' + rm(bayar) + ' dibayar' + (jumlah > bayar ? ' (baki ' + rm(jumlah - bayar) + ' ditangguh)' : '') + '. Risiko SPRM ' + A.kerjasama + ', Integriti Parti +' + A.skor + '. Tiada audit baharu selama ' + CONFIG.RISIKO.tenang + ' bulan.' + gm;
      var r = simpan(x, kesan, { tindakan: 'sprm_audit', nama: 'Audit SPRM: kerjasama penuh', peringkat: 'ahli' }, patch);
      if (r.ok && I && I.ubahSkor) { I.ubahSkor(A.skor, 'Kerjasama penuh dengan Audit SPRM'); }
      return r.ok ? { ok: true, mesej: mesej } : r;
    }
    if (pil === 'enggan') {
      x.audit = null; ubahRisiko(x, A.enggan, 'lain'); rekod(x, p, 'Audit SPRM: enggan bekerjasama');
      var r2 = simpan(x, { reputasi: A.reputasi }, { tindakan: 'sprm_audit', nama: 'Audit SPRM: enggan', peringkat: 'ahli' });
      return r2.ok ? { ok: true, mesej: 'Anda enggan bekerjasama. Risiko SPRM +' + A.enggan + ', Reputasi ' + A.reputasi + '.' } : r2;
    }
    return { ok: false, ralat: 'Pilihan tidak sah.' };
  }

  function keadaan(p) {
    var x = getSPRM(p), t = x.tawaran && x.tawaran.bulan === idx(p) ? x.tawaran : null, sn = t ? CONFIG.SENARIO.filter(function (s) { return s.id === t.id; })[0] : null, I = IG(), E = ET();
    var ig = I && I.getIntegriti ? I.getIntegriti(p) : { skor: 50 }, et = E ? E.getEtika(p) : { modal: 0, risiko: 0, status: 'baik' }, aj = x.audit ? jumlahAudit(p) : null;
    return { halang: x.halang, pilihHalang: ['musnah', 'dalam'].map(function (c) { return { id: c, sebab: semakHalang(p, c), kos: kosHalang(x, c), ap: CONFIG.HALANG.cara[c].ap, peluang: Math.round(CONFIG.HALANG.cara[c].peluang * 100) }; }).filter(function (z) { return z.sebab !== null; }), hukumJika: hukuman(x, false).tahun, hukumGagal: hukuman(Object.assign({}, x, { halang: { berjaya: x.halang ? x.halang.berjaya || 0 : 0, gagal: (x.halang ? x.halang.gagal || 0 : 0) + 1 } }), false).tahun, risiko: Math.round(x.risiko), sumber: SUMBER.map(function (s) { return Object.assign({}, s, { nilai: Math.round(Number(x.sumber[s.id]) || 0) }); }).filter(function (s) { return s.nilai > 0; }),
      surat: x.surat, audit: x.audit ? { cukai: aj.cukai, yuran: aj.yuran, jumlah: aj.cukai + aj.yuran } : null, tenang: x.tenang && idx(p) < x.tenang ? x.tenang - idx(p) : 0,
      skorParti: Math.round(Number(ig.skor) || 0), modal: Math.round(Number(et.modal) || 0), risikoEtika: Math.round(Number(et.risiko) || 0), statusParti: et.status || 'baik', siasatanParti: !!et.siasatan,
      bukti: x.bukti.length, nilaiRasuah: nilaiRasuah(x), tawaran: t ? Object.assign({}, t, { nama: sn.nama, ikon: sn.ikon }) : null, kes: x.kes, peluangBebas: Math.round(peluangBebas(x) * 100),
      penjara: dipenjara(p) ? x.penjara : null, bebasLabel: x.penjara ? tb(x.penjara.hingga) : '', bakiBulan: x.penjara ? Math.max(0, x.penjara.hingga - idx(p)) : 0,
      ampunSebab: x.penjara ? bolehAmpun(p, x) : '', peluangAmpun: Math.round(peluangAmpun(p) * 100), hilangLayak: hilangLayak(p), sejarah: x.sejarah, tbLabel: tb };
  }

  /** v16.65 (baris 205): buka siasatan terus (penyalahgunaan kuasa terbongkar). */
  function bukaSiasat(sebab) { var p = S().loadPlayer(), x = p && getSPRM(p); if (!x || x.kes || x.penjara) { return false; } x.kes = { tahap: 'siasat', mula: (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1), nilai: nilaiRasuah(x) }; x.surat = null; x.audit = null; rekod(x, p, 'Siasatan SPRM dibuka'); return S().applyEffects({}, { kiraTindakan: false, patch: { sprm: x } }).ok; }
  /** v16.67 (baris 192): pernah disabitkan rasuah dan sabitan tidak dibatalkan melalui rayuan. */
  function pernahSabit(p) { var x = getSPRM(p), s = false; if (x.penjara) { return true; } x.sejarah.forEach(function (z) { var t = String(z && (z.mesej || z.nama || z.teks || z.e) || ''); if (/^Bersalah/.test(t)) { s = true; } else if (/^Rayuan( berjaya|: bicara semula)/.test(t)) { s = false; } }); return s; }
  return { failRayu: failRayu, mohonTangguh: mohonTangguh, laksana: laksana, keadaanRayu: keadaanRayu, semakRayu: semakRayu, peluangHakim: peluangHakim, pernahSabit: pernahSabit, bercuti: bercuti, punca: punca, bukaSiasat: bukaSiasat, peluangSiasat: peluangSiasat, hukuman: hukuman, rekod: rekod, selaras: selaras, ubahRisiko: ubahRisiko, CONFIG: CONFIG, SUMBER: SUMBER, tambah: tambah, jawabSurat: jawabSurat, jawabAudit: jawabAudit, jumlahAudit: jumlahAudit, setRng: function (f) { rngLalai = f || Math.random; }, getSPRM: getSPRM, risiko: risiko, dipenjara: dipenjara, hilangLayak: hilangLayak, keadaan: keadaan,
    jawabTawaran: jawabTawaran, semakHalang: semakHalang, halang: halang, pilihBela: pilihBela, rayuan: rayuan, pengampunan: pengampunan, memoir: memoir, prosesBulan: prosesBulan, tb: tb };
});
/* js/riwayat.js */
;/* ==========================================================================
   Nusa Politik — js/riwayat.js   (v14.41, audit Rumusan Kerjaya, mockup dipersetujui)
   Riwayat politik penuh untuk Rumusan Kerjaya (js/hayat.js + js/app.js paparLegasi):
     - Setiap bulan (calendar.js) dan sebelum rumusan dibina, keadaan semasa dibandingkan dengan petikan terakhir; perubahan menjadi penanda:
       jawatan parti, jawatan kerajaan (dengan tempoh), kerusi wakil rakyat, keputusan pilihan raya (PRU / PRN / PRK, tanpa had 10 rekod),
       parti (lompat / dipecat), Senator / Speaker / Pengerusi JPK / Duta / TYT, kes SPRM / penjara, gelaran kurniaan.
     - Simpanan lama: diisi semula daripada sejarah sedia ada (pilihan raya, kabinet, lompat parti, jawatan semasa) pada kali pertama.
     - rumusan(p): cerita automatik, puncak parti / kerajaan / pilihan raya, garis masa 12 penanda utama + penuh, jalur parti, tempoh jawatan.
   State p.riwayat = { v, mula:{i, parti, cawangan, bahagian, umur}, snap, penanda:[{i,k,x,ik,w}], tempoh:[{k,n,m,t}], pr:[{i,j,m,kr,h}], prKunci:{} }
     i = indeks bulan (tahun*12+bulan); k = kategori (parti|pilihan|kerajaan|khas|krisis|gelaran); w = berat (untuk garis masa ringkas).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikRiwayat = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function cuba(f, lalai) { try { var v = f(); return v === undefined ? lalai : v; } catch (e) { return lalai; } }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function thn(i) { return Math.floor((i - 1) / 12); }

  var KERAJAAN = { PERDANA_MENTERI: { n: 'Perdana Menteri', ik: '👑', w: 10 }, TIMBALAN_PM: { n: 'Timbalan Perdana Menteri', ik: '🤝', w: 9 }, MENTERI_PENUH: { ik: '💼', w: 7 },
    TIMBALAN_MENTERI: { ik: '💼', w: 5 }, MENTERI_BESAR: { ik: '🏞️', w: 8 }, EXCO_NEGERI: { ik: '🏞️', w: 5 } };

  /* ---------- petikan keadaan semasa ---------- */
  function snap(p) {
    var s = { parti: p.mulaBebas ? 'Bebas' : p.parti || 'UMNO', pecat: false, jawatan: {}, kerajaan: null, kerusi: {}, khas: {}, sprm: '', gelaran: {} };
    s.pecat = cuba(function () { var e = modul('MyPolitikEtika', 'etika.js').getEtika(p); return e.status === 'dipecat' && !p.mulaBebas; }, false);
    cuba(function () { modul('MyPolitikJawatan', 'jawatan.js').getJawatan(p).forEach(function (j) {
      var tempat = j.peringkat === 'cawangan' ? (p.cawangan || '') : j.peringkat === 'bahagian' ? (p.bahagian || '') : '';
      var jn = j.jawatan, tm =   // v14.63: simpan bentuk asal; dijenamakan ikut parti pada masa itu semasa dipapar
        tempat || (j.peringkat === 'pusat' || j.peringkat === 'negeri' ? s.parti : ''); s.jawatan[(j.kod || j.jawatan) + '|' + j.peringkat] = { n: jn + (tm ? ' ' + tm : ''), j: jn, tm: tm, p: Number(j.pangkat) || 0, t: Number(j.tahun) || 0 };
    }); });
    cuba(function () { var k = modul('MyPolitikKabinet', 'kabinet.js').getKabinet(p); if (k.hasGovernmentRole) { var d = KERAJAAN[k.roleLevel] || { ik: '💼', w: 5 }, n = d.n || k.portfolioName || k.roleLevel;
      if (k.roleLevel === 'TIMBALAN_PM' && k.rangkap && k.rangkap.nama) { n += ' merangkap ' + k.rangkap.nama; } s.kerajaan = { n: n, ik: d.ik, w: d.w, lv: k.roleLevel }; } });
    cuba(function () { var pr = modul('MyPolitikPRU', 'pru.js').getPRU(p); [pr.status, pr.statusKedua].filter(Boolean).forEach(function (x) { s.kerusi[(x.jenis === 'ADUN' ? 'ADUN ' : 'Ahli Parlimen ') + (x.kerusi || '')] = 1; }); });
    cuba(function () { var a = p.senat && p.senat.aktif; if (a) { s.khas.senator = { n: a.ydp ? 'Yang di-Pertua Dewan Negara' : 'Senator Dewan Negara', ik: '🏛️', w: 6 }; } });
    cuba(function () { var D = modul('MyPolitikDewanRakyat', 'dewan-rakyat.js'); if (D && D.speaker(p)) { s.khas.speaker = { n: D.namaJawatan(p), ik: '⚖️', w: 7 }; }
      var j = p.dr && p.dr.jpk; if (j && j.pengerusi) { s.khas.jpk = { n: 'Pengerusi Jawatankuasa Pilihan Khas', ik: '📑', w: 4 }; } });
    cuba(function () { var a = p.duta && p.duta.aktif, DT = modul('MyPolitikDuta', 'duta.js'); if (a) { s.khas.duta = { n: DT && DT.gelaran ? DT.gelaran(a.pos) : 'Duta Malaysia', ik: '🌐', w: 6 }; } });
    cuba(function () { var a = p.tyt && p.tyt.aktif, T = modul('MyPolitikTYT', 'tyt.js'); if (a) { s.khas.tyt = { n: 'Yang di-Pertua Negeri ' + ((T && T.NEGERI[a.negeri] || {}).nama || ''), ik: '👑', w: 8 }; } });
    cuba(function () { var x = p.sprm; if (x) { s.sprm = x.penjara && idx(p) < x.penjara.hingga ? 'penjara:' + x.penjara.tahun : x.kes ? x.kes.tahap : ''; } });
    cuba(function () { var g = modul('MyPolitikGelaran', 'gelaran.js').ringkasan(p); if (g.dato) { s.gelaran.dato = 'Datuk'; } if (g.tansri) { s.gelaran.tansri = 'Tan Sri'; } if (g.tun) { s.gelaran.tun = 'Tun'; }
      var LK = g.sarawak ? { t1: 't1', ts: 'ts', t2: 'amar', t3: 'patinggi', t4: 'pehin' } : { t1: 't1', t2: 't2b', t3: 't2', t4: 't4' };   // v14.55: kunci serasi simpanan lama
      g.negeri.forEach(function (x) { if (x.diperoleh && !x.diperoleh.kehormat) { s.gelaran['n' + LK[x.kod]] = x.nama + ' (' + g.negeriNama + ')'; } });
      (g.semuaNegeri || []).forEach(function (x) { if (x.negeri !== g.negeriNama && !x.kehormat) { s.gelaran['n' + x.kod + '@' + x.negeri] = x.nama + ' (' + x.negeri + ')'; } }); });
    return s;
  }

  function dasar(p) {
    var mulaT = cuba(function () { return Number(p.dinasti && p.dinasti.tahunMula) || 0; }, 0) || 2026;   // tahun watak mula dimainkan (dinasti: tahun waris bermula)
    return { v: 1, mula: { i: mulaT * 12 + 1, parti: p.mulaBebas ? 'Bebas' : p.parti || 'UMNO', cawangan: p.cawangan || '', bahagian: p.bahagian || '', umur: (p.dinasti && p.dinasti.umurMula) || (p.demografik && p.demografik.umur) || null, sejakAhli: p.keahlian ? p.keahlian.sejakTahun : null },
      snap: null, penanda: [], tempoh: [], pr: [], prKunci: {}, pangkat: {} };
  }
  /** v14.63: parti pemain pada indeks bulan i (ikut tempoh parti). */
  function partiPada(R, i) { var t = R.tempoh.filter(function (x) { return x.k === 'parti' && x.m <= i && (x.t === null || i < x.t); }); return t.length ? t[t.length - 1].n : R.mula.parti; }
  /** v14.63: baiki rekod lama: parti permulaan diambil daripada lompat pertama (rekod dibina selepas lompat tersalah guna parti semasa). */
  function baiki(R, p) {
    var l = p && p.lompat && Array.isArray(p.lompat.sejarah) ? p.lompat.sejarah : [], d = l.length ? l[0].dari : null;
    if (!d && p && p.mulaBebas && !(p.partiSendiri && p.partiSendiri.tamat) && R.mula.parti !== 'Bebas') {   // v16.83 (baris 321): simpanan lama: bermula Bebas
      var lm = R.mula.parti; R.mula.parti = 'Bebas'; R.tempoh.forEach(function (t) { if (t.k === 'parti' && t.n === lm && t.m === R.mula.i) { t.n = 'Bebas'; } }); R.penanda.forEach(function (x) { if (x.x === 'Menyertai' && x.i === R.mula.i && x.s) { x.s = x.s.replace(new RegExp('^' + lm + '\\b'), 'Bebas'); } }); return R;
    }
    if (!d || R.mula.parti === d) { return R; }
    var lama = R.mula.parti, iL = l[0].tahun * 12 + (l[0].bulan || 1); R.mula.parti = d;
    R.tempoh.forEach(function (t) { if (t.k === 'parti' && t.n === lama && t.m === R.mula.i) { t.n = d; if (t.t === null || t.t > iL) { t.t = iL; } } });
    R.penanda.forEach(function (x) { if (x.x === 'Menyertai' && x.i === R.mula.i && x.s) { x.s = x.s.replace(new RegExp('^' + lama + '\\b'), d); } });
    return R;
  }
  function getR(p) { return p && p.riwayat && p.riwayat.v ? salin(p.riwayat) : null; }
  function tanda(R, i, k, x, ik, w, sf, m) { var o = { i: i, k: k, x: x, ik: ik || '', w: w || 3 }; if (sf) { o.s = sf; } if (m) { o.m = m; } R.penanda.push(o); }
  function buka(R, i, k, n) { R.tempoh.push({ k: k, n: n, m: i, t: null }); }
  function tutup(R, i, k, n) { for (var j = R.tempoh.length - 1; j >= 0; j--) { var t = R.tempoh[j]; if (t.k === k && t.n === n && t.t === null) { t.t = i; return; } } }

  /** Rekod keputusan pilihan raya baharu daripada p.pru.sejarah / p.prk.sejarah (tanpa pendua). */
  function serapPilihanRaya(R, p) {
    var pru = p.pru || {}, prk = p.prk || {};
    function serap(r, m) {
      if (!r || !r.tahun || r.hasil === 'tidak_bertanding' || r.hasil === 'ditolak') { return; }
      var i = r.tahun * 12 + (r.bulan || 1), kunci = [i, m, r.jenis, r.kerusi, r.hasil].join('|'); if (R.prKunci[kunci]) { return; }
      R.prKunci[kunci] = 1; var jn = r.jenis === 'DUN' ? 'DUN' : 'Parlimen', menang = r.hasil === 'menang';
      R.pr.push({ i: i, j: jn, m: m, kr: r.kerusi || '', h: r.hasil, b: !!r.bebas });
      var pertama = menang && !R.pr.some(function (x) { return x !== R.pr[R.pr.length - 1] && x.h === 'menang'; });
      tanda(R, i, menang ? 'pilihan' : 'krisis', (menang ? 'Menang ' : r.hasil === 'batal' ? 'Dibatalkan petisyen: ' : 'Kalah ') + jn, menang ? '🗳️' : '📉', menang ? (pertama ? 7 : 5) : 3, r.kerusi || '', m + (r.bebas ? ' · Bebas' : ''));
    }
    (pru.sejarah || []).forEach(function (r) { serap(r, r.musim || 'PRU'); });
    (prk.sejarah || []).forEach(function (r) { serap(r, 'PRK'); });
  }

  /** Bandingkan petikan dan tambah penanda. o.isi = isi semula (simpanan lama). Pulang R. */
  function banding(R, p, o) {
    var i = idx(p), a = R.snap, b = snap(p), isi = o && o.isi;
    if (a && a.jawatan) { Object.keys(b.jawatan).forEach(function (k) { var x = a.jawatan[k]; if (x) { b.jawatan[k].n = x.n; b.jawatan[k].j = x.j; } }); }   // v14.63: nama jawatan berterusan kekal (rekod lama berjenama)
    if (!a) {                                                             // kali pertama: titik mula
      var iM = R.mula.i;
      tanda(R, iM, 'parti', 'Menyertai', '🚩', 10, R.mula.parti + (R.mula.cawangan ? ' · ' + R.mula.cawangan : '') + (R.mula.bahagian ? ' · ' + R.mula.bahagian : ''));
      buka(R, iM, 'parti', R.mula.parti);
      if (isi) {
        cuba(function () { (p.lompat && p.lompat.sejarah || []).forEach(function (l) { var il = l.tahun * 12 + (l.bulan || 1); tutup(R, il, 'parti', l.dari); buka(R, il, 'parti', l.ke); if (l.dipecat) { tanda(R, il, 'parti', 'Menyertai parti baharu', '🚩', 7, l.dari + ' → ' + l.ke); } else { tanda(R, il, 'parti', 'Lompat parti', '🐸', 7, l.dari + ' → ' + l.ke); } }); });
        cuba(function () { (p.kabinet && p.kabinet.sejarah || []).forEach(function (k) { if (k.hasil === 'dilantik') { tanda(R, k.tahun * 12 + (k.bulan || 1), 'kerajaan', k.nama, /Perdana Menteri/.test(k.nama) ? '👑' : '💼', /^Perdana Menteri/.test(k.nama) ? 10 : /Timbalan Perdana/.test(k.nama) ? 9 : 6); } }); });
        Object.keys(b.jawatan).forEach(function (k) { var j = b.jawatan[k], ij = j.t ? j.t * 12 + 1 : i; buka(R, ij, 'jawatan', j.n); tanda(R, ij, 'parti', j.j || j.n, '⭐', Math.round(j.p * 0.8) + 1, j.tm); });
        if (b.kerajaan) { buka(R, i, 'kerajaan', b.kerajaan.n); }
        Object.keys(b.khas).forEach(function (k) { buka(R, i, 'khas', b.khas[k].n); });
        Object.keys(b.kerusi).forEach(function (k) { buka(R, i, 'kerusi', k); });
        Object.keys(b.gelaran).forEach(function (k) { tanda(R, i, 'gelaran', 'Dikurniakan', '🎖️', k === 'tun' ? 7 : k === 'tansri' ? 6 : 4, b.gelaran[k]); });
        a = b;
      } else { a = { parti: b.parti, pecat: false, jawatan: {}, kerajaan: null, kerusi: {}, khas: {}, sprm: '', gelaran: {} }; }
    }
    R.pangkat = R.pangkat || {}; Object.keys(b.jawatan).forEach(function (k) { R.pangkat[b.jawatan[k].n] = b.jawatan[k].p; });
    if (a.parti !== b.parti) { tutup(R, i, 'parti', a.parti); buka(R, i, 'parti', b.parti); if (a.pecat) { tanda(R, i, 'parti', 'Menyertai parti baharu', '🚩', 7, a.parti + ' → ' + b.parti); } else { tanda(R, i, 'parti', 'Lompat parti', '🐸', 7, a.parti + ' → ' + b.parti); } }
    if (!a.pecat && b.pecat) { tanda(R, i, 'krisis', 'Dipecat daripada parti', '⛔', 8, b.parti); }
    Object.keys(b.jawatan).forEach(function (k) { if (!a.jawatan[k]) { var j = b.jawatan[k]; buka(R, i, 'jawatan', j.n); tanda(R, i, 'parti', j.j || j.n, j.p >= 12 ? '🏛️' : '⭐', Math.round(j.p * 0.8) + 1, j.tm); } });
    Object.keys(a.jawatan).forEach(function (k) { if (!b.jawatan[k]) { tutup(R, i, 'jawatan', a.jawatan[k].n); } });
    var ka = a.kerajaan ? a.kerajaan.n : '', kb = b.kerajaan ? b.kerajaan.n : '';
    if (ka !== kb) { if (ka) { tutup(R, i, 'kerajaan', ka); } if (kb) { buka(R, i, 'kerajaan', kb); tanda(R, i, 'kerajaan', kb, b.kerajaan.ik, b.kerajaan.w); } }
    Object.keys(b.kerusi).forEach(function (k) { if (!a.kerusi[k]) { buka(R, i, 'kerusi', k); } });
    Object.keys(a.kerusi).forEach(function (k) { if (!b.kerusi[k]) { tutup(R, i, 'kerusi', k); } });
    Object.keys(b.khas).forEach(function (k) { var x = b.khas[k], y = a.khas[k]; if (!y || y.n !== x.n) { if (y) { tutup(R, i, 'khas', y.n); } buka(R, i, 'khas', x.n); tanda(R, i, 'khas', x.n, x.ik, x.w); } });
    Object.keys(a.khas).forEach(function (k) { if (!b.khas[k]) { tutup(R, i, 'khas', a.khas[k].n); } });
    if (a.sprm !== b.sprm && b.sprm) {
      var SP = { siasat: ['Siasatan SPRM dibuka', '🔎', 5], reman: ['Ditahan reman SPRM', '🚔', 6], dakwa: ['Didakwa di mahkamah (SPRM)', '⚖️', 7], bicara: ['Perbicaraan kes rasuah', '⚖️', 4] };
      if (/^penjara/.test(b.sprm)) { tanda(R, i, 'krisis', 'Disabitkan bersalah: penjara ' + b.sprm.split(':')[1] + ' tahun', '🔒', 9); buka(R, i, 'penjara', 'Penjara'); }
      else if (SP[b.sprm]) { tanda(R, i, 'krisis', SP[b.sprm][0], SP[b.sprm][1], SP[b.sprm][2]); }
    }
    if (a.sprm && !b.sprm) { if (/^penjara/.test(a.sprm)) { tutup(R, i, 'penjara', 'Penjara'); tanda(R, i, 'krisis', 'Dibebaskan dari penjara', '🔓', 6); } else if (a.sprm === 'bicara' || a.sprm === 'dakwa') { tanda(R, i, 'pilihan', 'Dibebaskan mahkamah', '🎉', 6); } }
    Object.keys(b.gelaran).forEach(function (k) { if (!a.gelaran[k]) { tanda(R, i, 'gelaran', 'Dikurniakan', '🎖️', k === 'tun' ? 7 : k === 'tansri' ? 6 : 4, b.gelaran[k]); } });
    serapPilihanRaya(R, p);
    R.snap = b; return R;
  }
  /** Kemas kini p.riwayat (calendar.js setiap bulan; hayat.js sebelum rumusan). */
  function kemaskini() {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p || p.tamat) { return null; }
    var R = getR(p), isi = !R; if (!R) { R = dasar(p); }
    banding(R, p, { isi: isi });
    Sv.applyEffects({}, { kiraTindakan: false, patch: { riwayat: R } });
    return R;
  }

  /* ---------- Rumusan ---------- */
  function tempohTahun(t, akhir) { return Math.max(0, ((t.t === null ? akhir : t.t) - t.m) / 12); }
  function label(t, akhir) { return thn(t.m) + '–' + (t.t === null ? thn(akhir) : thn(t.t)); }
  function bulat(n) { return n >= 1 ? Math.round(n) : Math.round(n * 10) / 10; }
  function rumusan(p, sebab) {
    var R = baiki(getR(p) || banding(dasar(p), p, { isi: true }), p), akhir = idx(p), pen = R.penanda.slice().sort(function (a, b) { return a.i - b.i; });
    var pecatP = null; pen = pen.map(function (x) {                      // v15.20: simpanan lama: "Lompat parti" selepas dipecat -> "Menyertai parti baharu"
      if (x.x === 'Dipecat daripada parti') { pecatP = x.s || null; return x; }
      if (x.x === 'Lompat parti' && pecatP && String(x.s || '').split(' → ')[0] === pecatP) { pecatP = null; return Object.assign({}, x, { x: 'Menyertai parti baharu', ik: '🚩' }); }
      if (x.x === 'Lompat parti' || x.x === 'Menyertai parti baharu') { pecatP = null; }
      return x;
    });
    var TS = { meninggal: 'Meninggal dunia', bersara_kesihatan: 'Bersara atas nasihat doktor', had_umur: 'Mencapai usia 100 tahun', bersara_sukarela: 'Bersara daripada politik', kesihatan_merosot: 'Bersara kerana kesihatan merosot', senator: 'Bersara selepas penggal Senator', tyt: 'Bersara selepas penggal Yang di-Pertua Negeri', duta: 'Bersara selepas tugas diplomatik' };
    var umur = cuba(function () { return modul('MyPolitikHayat', 'hayat.js').umurSemasa(p); }, null);
    pen.push({ i: akhir, k: sebab === 'meninggal' ? 'krisis' : 'parti', x: TS[sebab] || 'Kerjaya tamat', m: umur ? umur + ' tahun' : '', ik: sebab === 'meninggal' ? '🕊️' : '🌅', w: 10 });
    /* puncak */
    var jaw = R.tempoh.filter(function (t) { return t.k === 'jawatan'; }), pk = null;
    var pangkatN = R.pangkat || {};
    jaw.forEach(function (t) { var s = pangkatN[t.n] || 0; if (!pk || s > pk.s || (s === pk.s && tempohTahun(t, akhir) > pk.tahun)) { pk = { n: t.n, s: s, tahun: tempohTahun(t, akhir), l: label(t, akhir), m: t.m }; } });
    var ker = R.tempoh.filter(function (t) { return t.k === 'kerajaan' || t.k === 'khas'; }), wK = function (n) { return /^Perdana Menteri/.test(n) ? 10 : /^Timbalan Perdana/.test(n) ? 9 : /Yang di-Pertua Negeri/.test(n) ? 8.5 : /Menteri Besar|Ketua Menteri|Premier/.test(n) ? 8 : /^Speaker|Yang di-Pertua Dewan/.test(n) ? 7.5 : /^Menteri/.test(n) ? 7 : /Duta|Pesuruhjaya/.test(n) ? 6.5 : /Senator|Timbalan Speaker/.test(n) ? 6 : 5; };
    var gk = null; ker.forEach(function (t) { var s = wK(t.n); if (!gk || s > gk.s) { gk = { n: t.n, s: s, tahun: tempohTahun(t, akhir), l: label(t, akhir) }; } });
    var tempohK = {}; ker.forEach(function (t) { var n = /^Perdana Menteri/.test(t.n) ? 'Perdana Menteri' : /^Timbalan Perdana/.test(t.n) ? 'Timbalan Perdana Menteri' : t.n; tempohK[n] = (tempohK[n] || 0) + tempohTahun(t, akhir); });
    /* pilihan raya */
    var pr = R.pr, menang = pr.filter(function (x) { return x.h === 'menang'; }), kira = function (m) { return pr.filter(function (x) { return x.m === m; }).length; };
    var kerusi = {}; menang.forEach(function (x) { var n = x.j + ' ' + x.kr; kerusi[n] = (kerusi[n] || []).concat([thn(x.i)]); });
    /* parti */
    var parti = R.tempoh.filter(function (t) { return t.k === 'parti'; }).map(function (t) { return { n: t.n, l: label(t, akhir), tahun: bulat(tempohTahun(t, akhir)) }; });
    var pecat = R.penanda.some(function (x) { return /^Dipecat daripada/.test(x.x); });
    var sprm = { kes: R.penanda.filter(function (x) { return /^Siasatan SPRM/.test(x.x); }).length, dakwa: R.penanda.filter(function (x) { return /^Didakwa/.test(x.x); }).length,
      penjara: R.penanda.filter(function (x) { return /^Disabitkan/.test(x.x); }).length, bebas: R.penanda.filter(function (x) { return /^Dibebaskan mahkamah/.test(x.x); }).length };
    /* garis masa ringkas: 12 penanda paling berat, susunan masa (mula dan akhir sentiasa) */
    var wajib = function (x) { return /^(Menyertai|Lompat parti|Menyertai parti baharu|Dipecat daripada parti)$/.test(x.x) ? 100 : 0; };   // v14.70: pertukaran parti sentiasa dalam garis masa ringkas
    var dipilih = pen.map(function (x, n) { return { x: x, n: n }; }).sort(function (a, b) { return (b.x.w + wajib(b.x) - a.x.w - wajib(a.x)) || (a.n - b.n); }).slice(0, 12).sort(function (a, b) { return a.n - b.n; }).map(function (o) { return o.x; });
    var PT = modul('MyPolitikParti', 'parti.js'), normal = function (s, pt) { return PT && PT.dariUntuk && pt && pt !== 'UMNO' ? PT.dariUntuk(s, pt) : s; };   // v14.63
    var gm = function (L) { return L.map(function (x) {
      var pt = partiPada(R, x.i), eks = /^(Menyertai|Lompat parti|Menyertai parti baharu|Dipecat daripada parti)$/.test(x.x), jw = x.k === 'parti' && !eks && (x.ik === '⭐' || x.ik === '🏛️');
      return { tahun: thn(x.i), k: x.k, ik: x.ik, x: jw ? normal(x.x, pt) : x.x, s: jw ? normal(x.s || '', pt) : (x.s || ''), m: x.m || '', jenama: eks ? 'skip' : pt };   // jenama: parti pada masa itu, atau 'skip' (nama parti eksplisit)
    }); };
    /* cerita: ayat berasingan supaya setiap ayat boleh diterjemah (templat) */
    var c = [], m0 = R.mula, km = Object.keys(kerusi);
    c.push(m0.cawangan && m0.bahagian && m0.umur ? 'Bermula sebagai ahli ' + m0.parti + ' di Cawangan ' + String(m0.cawangan).replace(/^Cawangan /, '') + ', Bahagian ' + String(m0.bahagian).replace(/^Bahagian /, '') + ' pada usia ' + m0.umur + ' tahun.' : 'Bermula sebagai ahli ' + m0.parti + '.');
    var cj = [m0.parti];                                                  // v14.63: jenama setiap ayat (parti pada masa itu / 'skip')
    if (pk) { pk.pt = partiPada(R, pk.m); pk.n = normal(pk.n, pk.pt); c.push('Jawatan parti tertinggi: ' + pk.n + ' (' + pk.l + ').'); cj.push(pk.pt); }
    var nC = c.length; if (km.length) { var utama = km.slice().sort(function (a, b) { return kerusi[b].length - kerusi[a].length; })[0]; c.push('Memenangi ' + menang.length + ' pilihan raya di ' + km.length + ' kerusi; paling lama mewakili ' + utama + ' (' + kerusi[utama].length + ' penggal).'); }
    else if (pr.length) { c.push('Bertanding ' + pr.length + ' kali tetapi tidak pernah menang.'); }
    if (gk) { c.push('Puncak kerjaya kerajaan: ' + gk.n + ' selama ' + bulat(gk.tahun) + ' tahun (' + gk.l + ').'); }
    if (parti.length > 1) { c.push('Berpindah parti ' + (parti.length - 1) + ' kali: ' + parti.map(function (x) { return x.n; }).join(' → ') + '.'); }
    if (pecat) { c.push('Pernah dipecat daripada parti.'); }
    if (sprm.penjara) { c.push('Disabitkan kesalahan rasuah dan dipenjarakan.'); } else if (sprm.dakwa && sprm.bebas) { c.push('Pernah didakwa SPRM tetapi dibebaskan mahkamah.'); } else if (sprm.dakwa) { c.push('Pernah didakwa SPRM.'); }
    while (cj.length < nC) { cj.push(null); }
    for (var q = nC; q < c.length; q++) { cj.push(/^Berpindah parti/.test(c[q]) ? 'skip' : null); }
    var akhirP = pen[pen.length - 1]; cj.push(null); c.push(akhirP.m ? akhirP.x + ' pada usia ' + umur + ' tahun.' : akhirP.x + '.');
    return { v: 1, mula: thn(m0.i), akhir: thn(akhir), tahunAktif: bulat((akhir - m0.i) / 12), cerita: c.join(' '), ceritaAyat: c, ceritaJenama: cj,
      puncakParti: pk ? { n: pk.n, l: pk.l, tahun: bulat(pk.tahun), s: pk.s, pt: pk.pt } : null, puncakKerajaan: gk ? { n: gk.n, l: gk.l, tahun: bulat(gk.tahun) } : null,
      pilihanRaya: { jumlah: pr.length, menang: menang.length, kalah: pr.filter(function (x) { return x.h === 'kalah'; }).length, PRU: kira('PRU'), PRN: kira('PRN'), PRK: kira('PRK'),
        kerusi: km.map(function (k) { return k + ' (' + kerusi[k].join(', ') + ')'; }) },
      tempohKerajaan: Object.keys(tempohK).map(function (n) { return { n: n, tahun: bulat(tempohK[n]) }; }).sort(function (a, b) { return wK(b.n) - wK(a.n); }),
      parti: parti, pecat: pecat, sprm: sprm, garisMasa: gm(dipilih), penuh: gm(pen) };
  }

  return { kemaskini: kemaskini, rumusan: rumusan, partiPada: partiPada, baiki: baiki, snap: snap, banding: banding, dasar: dasar, getR: getR };
});
/* js/pencapaian.js */
;/* ==========================================================================
   Nusa Politik — js/pencapaian.js   (v8.6, v13.30: 10 pencapaian kerjaya tambahan)
   Sistem Pencapaian & Trofi (achievementsSystem).

   Reka bentuk:
   - Simpanan BERASINGAN (kunci 'myPolitik_pencapaian'), bukan dalam profil pemain, supaya
     modul lain yang menyimpan profil lama tidak memadam trofi. v13.45: trofi dan pembilang kemajuan
     disimpan bagi SETIAP WATAK (kunci = tarikh profil dicipta); watak baharu bermula tanpa trofi.
   - semak(p, meta, st) ialah fungsi tulen: tidak menyimpan apa-apa, pulang { st, baru }.
     proses(meta) memuat profil, memanggil semak() dan menyimpan. Dipanggil oleh
     js/pencapaian-ui.js setiap kali profil disimpan (MyPolitikSave.subscribe).
   - Mod Latihan Amir tidak melayakkan trofi.

   Syarat (andaian dilaporkan dalam CHANGELOG):
   - akar_umbi_teguh : menang pemilihan Ketua Cawangan tanpa pernah kalah mana-mana pemilihan
                       jawatan sebelum itu (kekalahan perwakilan tidak dikira).
   - ikon_sayap      : memegang Ketua sayap Bahagian terkumpul 72 bulan (2 penggal x 3 tahun).
   - wira_pru        : menang kerusi PRU di kawasan berprofil URBAN atau MIXED.
   - bapa_reformasi  : memegang kerusi wakil rakyat dan Integriti Parti > 90 pada setiap
                       semakan bulanan selama 60 bulan berturut-turut (satu penggal Parlimen).
   - negarawan_utama : jawatan kerajaan Menteri Penuh, Timbalan Perdana Menteri atau Perdana Menteri.

   API (window.MyPolitikPencapaian):
     SENARAI                  pangkalan data pencapaian
     muat() / simpan(st)      baca / tulis simpanan
     semak(p, meta, st)       -> { st, baru:[id] }  (tulen)
     proses(meta)             semak + simpan; pulang senarai id baharu
     kemajuan(p, st, id)      teks kemajuan untuk pencapaian berkunci
     bilBaru(st)              bilangan trofi belum dilihat
     tandaDilihat()           tandakan semua sudah dilihat
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPencapaian = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  var KUNCI = 'myPolitik_pencapaian';
  var BULAN_SAYAP = 72, BULAN_INTEGRITI = 60, SKOR_INTEGRITI = 90;
  var TAHAP_NEGARAWAN = ['MENTERI_PENUH', 'TIMBALAN_PM'];   // v14.48: PM ada trofi sendiri (tidak bertindih)

  var SENARAI = [
    { id: 'akar_umbi_teguh', ikon: '🏆', nama: 'Akar Umbi Teguh', huraian: 'Menang jawatan Ketua Cawangan tanpa kekalahan pemilihan.' },
    { id: 'ikon_sayap', ikon: '🏆', nama: 'Ikon Sayap', huraian: 'Pimpin sayap di peringkat Bahagian selama 2 penggal.' },
    { id: 'wira_pru', ikon: '🏆', nama: 'Wira PRU (Giant Killer)', huraian: 'Menang kerusi di kawasan Bandar/Campuran yang mencabar.' },
    { id: 'bapa_reformasi', ikon: '🏆', nama: 'Bapa Reformasi', huraian: 'Skor integriti melebihi 90 sepanjang satu penggal Parlimen.' },
    { id: 'negarawan_utama', ikon: '🏆', nama: 'Negarawan Utama', huraian: 'Dilantik Menteri Penuh atau Timbalan Perdana Menteri.' },
    // v13.30 (maklum balas pemain, mockup dipersetujui)
    { id: 'ketua_negeri', ikon: '🏛️', nama: 'Ketua Kerajaan Negeri', huraian: 'Dilantik Menteri Besar / Ketua Menteri / Premier.' },
    { id: 'perdana_menteri', ikon: '⭐', nama: 'Perdana Menteri', huraian: 'Dilantik Perdana Menteri.' },
    { id: 'pm_akuan', ikon: '📜', nama: 'Majoriti Akuan Berkanun', huraian: 'Dilantik Perdana Menteri di tengah penggal atau sebagai calon kompromi, tanpa menjadi Presiden parti.' },   // v14.84
    { id: 'hatrik_pru', ikon: '🎯', nama: 'Hatrik PRU', huraian: 'Menang kerusi dalam 3 PRU berturut-turut.' },
    { id: 'raja_prk', ikon: '🔄', nama: 'Raja PRK', huraian: 'Menang satu Pilihan Raya Kecil.' },
    { id: 'nakhoda_parti', ikon: '👔', nama: 'Nakhoda Parti', huraian: 'Menang jawatan Presiden parti.' },
    { id: 'tokoh_negara', ikon: '🌏', nama: 'Tokoh Seluruh Negara', huraian: 'Gelaran daripada 3 negeri lain.' },
    { id: 'bebas_tiga', ikon: '🏠', nama: 'Tiga Penggal Bebas', huraian: 'Memegang kerusi sebagai wakil Bebas selama 3 penggal.' },
    { id: 'bebas_penentu', ikon: '⚖️', nama: 'Penentu Kerajaan', huraian: 'Menyokong kerajaan sebagai wakil Bebas ketika Dewan tergantung.' },   // v16.41
    { id: 'orang_baharu', ikon: '🧭', nama: 'Orang Baharu', huraian: 'Selesaikan panduan 12 bulan pertama.' },   // v17.30
    { id: 'suara_malaysia', ikon: '🎤', nama: 'Suara Malaysia', huraian: 'Berucap di pentas antarabangsa sebagai Menteri.' }, { id: 'diplomat_dihormati', ikon: '🌐', nama: 'Diplomat Dihormati', huraian: 'Berucap tiga kali di pentas antarabangsa.' },   // v17.50
    { id: 'suara_dunia', ikon: '🕊️', nama: 'Suara Dunia', huraian: 'Capai kedudukan diplomatik 75 sebagai Perdana Menteri atau Menteri Luar Negeri.' },   // v16.88
    { id: 'tun', ikon: '🎖️', nama: 'Tun', huraian: 'Dikurniakan gelaran Tun.' },
    { id: 'suara_rakyat', ikon: '📢', nama: 'Suara Rakyat', huraian: 'Selesaikan 20 keluhan / isu tempatan.' },
    { id: 'penggubal', ikon: '📜', nama: 'Penggubal Undang-undang', huraian: 'Bentang 5 RUU yang lulus di Dewan.' },
    { id: 'doktor_falsafah', ikon: '🎓', nama: 'Doktor Falsafah', huraian: 'Tamatkan PhD (gelaran Dr.).' },
    { id: 'jutawan_politik', ikon: '💰', nama: 'Jutawan Politik', huraian: 'Kekayaan bersih mencecah RM 1 juta tanpa kes SPRM.' },
    { id: 'katak_politik', ikon: '🐸', nama: 'Katak Politik', huraian: 'Lompat ke parti lain.' },   // v13.51
    // v14.48 (audit pencapaian, mockup dipersetujui): 24 baharu untuk sistem v13.52-v14.47
    { id: 'naik_tangga', ikon: '🧭', nama: 'Naik Tangga', huraian: 'Pegang jawatan di peringkat Cawangan, Bahagian dan Pusat.' },
    { id: 'raja_perwakilan', ikon: '🏅', nama: 'Raja Perwakilan', huraian: 'Menang 5 pemilihan jawatan parti.' },
    { id: 'ahli_setia', ikon: '🤝', nama: 'Ahli Setia', huraian: 'Patuh 10 arahan Whip.' },
    { id: 'pejuang_borneo', ikon: '🌴', nama: 'Pejuang Borneo', huraian: 'Menang kerusi di Sabah atau Sarawak.' },
    { id: 'bebas_menang', ikon: '🧍', nama: 'Bebas Menang', huraian: 'Menang kerusi sebagai calon Bebas.' },
    { id: 'penyandang_abadi', ikon: '🏰', nama: 'Penyandang Abadi', huraian: 'Wakili kerusi yang sama 5 penggal.' },
    { id: 'dua_kerusi', ikon: '🔁', nama: 'Dua Kerusi', huraian: 'Pegang kerusi DUN dan Parlimen serentak.' },
    { id: 'orang_nombor_dua', ikon: '🥈', nama: 'Orang Nombor Dua', huraian: 'Dilantik Timbalan Perdana Menteri.' },
    { id: 'pemangku_pm', ikon: '🛡️', nama: 'Pemangku PM', huraian: 'Menjadi Pemangku Perdana Menteri.' },
    { id: 'bajet_lulus', ikon: '📊', nama: 'Bajet Diluluskan', huraian: 'Bajet anda lulus di Dewan Rakyat sebagai Perdana Menteri.' },
    { id: 'tadbir_cemerlang', ikon: '🌟', nama: 'Tadbir Urus Cemerlang', huraian: 'Penarafan Tadbir Urus 90 ke atas.' },
    { id: 'barisan_exco', ikon: '📋', nama: 'Barisan EXCO', huraian: 'Lantik Barisan EXCO sebagai Ketua Kerajaan Negeri.' },
    { id: 'tuan_speaker', ikon: '🔨', nama: 'Tuan Speaker', huraian: 'Dipilih Speaker Dewan Rakyat.' },
    { id: 'senator', ikon: '🎓', nama: 'Senator', huraian: 'Mengangkat sumpah Senator.' },
    { id: 'ketua_pembangkang', ikon: '📣', nama: 'Ketua Pembangkang', huraian: 'Menjadi Ketua Pembangkang.' },
    { id: 'duta_besar', ikon: '🌐', nama: 'Duta Besar', huraian: 'Dilantik Duta / Pesuruhjaya Tinggi.' },
    { id: 'tuan_yang_terutama', ikon: '👑', nama: 'Tuan Yang Terutama', huraian: 'Dilantik Yang di-Pertua Negeri.' },
    { id: 'tangan_bersih', ikon: '🧼', nama: 'Tangan Bersih', huraian: 'Tolak atau lapor 3 tawaran rasuah.' },
    { id: 'bebas_mahkamah', ikon: '⚖️', nama: 'Bebas di Mahkamah', huraian: 'Dibebaskan daripada pertuduhan SPRM.' },
    { id: 'raja_bursa', ikon: '📈', nama: 'Raja Bursa', huraian: 'Portfolio saham bernilai RM 500,000.' },
    { id: 'bebas_hutang', ikon: '🏦', nama: 'Bebas Hutang', huraian: 'Lunaskan pinjaman bank.' },
    { id: 'keluarga_politik', ikon: '💍', nama: 'Keluarga Politik', huraian: 'Berkahwin dan mempunyai anak.' },
    { id: 'pewaris_muda', ikon: '🧒', nama: 'Pewaris Muda', huraian: 'Anak memegang jawatan sayap.' },
    { id: 'dinasti_3', ikon: '🌳', nama: 'Dinasti 3 Generasi', huraian: 'Teruskan dinasti hingga generasi ketiga.' },
    // v15.03: Veteran UMNO
    { id: 'veteran_berjasa', ikon: '🎖️', nama: 'Veteran Berjasa', huraian: 'Sertai Veteran UMNO.' },
    { id: 'tangan_kanan_veteran', ikon: '🎖️', nama: 'Tangan Kanan Veteran', huraian: '10 aktiviti khidmat kebajikan veteran.' },
    { id: 'pengerusi_veteran', ikon: '🎖️', nama: 'Pengerusi Veteran', huraian: 'Menang Pengerusi Veteran Bahagian.' },
    { id: 'suara_veteran_mkt', ikon: '🎖️', nama: 'Suara Veteran di MKT', huraian: 'Menang Pengerusi Veteran UMNO Malaysia (Ahli MKT Dilantik).' }
  ];
  /* v14.48: kategori dan tahap (1 Gangsa, 2 Perak, 3 Emas) */
  var KATEGORI = [{ id: 'parti', ikon: '🗳️', nama: 'Parti' }, { id: 'pilihan', ikon: '📮', nama: 'Pilihan Raya' }, { id: 'kerajaan', ikon: '🏛️', nama: 'Kerajaan' },
    { id: 'parlimen', ikon: '📜', nama: 'Parlimen & Diplomasi' }, { id: 'integriti', ikon: '⚖️', nama: 'Integriti & Kewangan' }, { id: 'hayat', ikon: '👨‍👩‍👧', nama: 'Hayat & Dinasti' }];
  var TAHAP = { 1: 'Pingat Gangsa', 2: 'Pingat Perak', 3: 'Pingat Emas' };   // 'Pingat' supaya tidak keliru dengan negeri Perak (terjemahan)
  var META = {
    akar_umbi_teguh: 'parti2', ikon_sayap: 'parti2', nakhoda_parti: 'parti3', katak_politik: 'parti1', naik_tangga: 'parti2', raja_perwakilan: 'parti2', ahli_setia: 'parti1',
    wira_pru: 'pilihan2', hatrik_pru: 'pilihan2', raja_prk: 'pilihan1', suara_rakyat: 'pilihan1', pejuang_borneo: 'pilihan1', bebas_menang: 'pilihan3', penyandang_abadi: 'pilihan3', dua_kerusi: 'pilihan2', bebas_tiga: 'pilihan3', bebas_penentu: 'pilihan2',
    suara_malaysia: 'kerajaan1', diplomat_dihormati: 'kerajaan2', suara_dunia: 'kerajaan3', negarawan_utama: 'kerajaan2', ketua_negeri: 'kerajaan2', perdana_menteri: 'kerajaan3', pm_akuan: 'kerajaan3', orang_nombor_dua: 'kerajaan2', pemangku_pm: 'kerajaan2', bajet_lulus: 'kerajaan3', tadbir_cemerlang: 'kerajaan2', barisan_exco: 'kerajaan1',
    penggubal: 'parlimen2', tuan_speaker: 'parlimen3', senator: 'parlimen1', ketua_pembangkang: 'parlimen2', duta_besar: 'parlimen2', tuan_yang_terutama: 'parlimen3',
    bapa_reformasi: 'integriti3', jutawan_politik: 'integriti2', tangan_bersih: 'integriti2', bebas_mahkamah: 'integriti2', raja_bursa: 'integriti2', bebas_hutang: 'integriti1',
    tokoh_negara: 'hayat2', tun: 'hayat3', doktor_falsafah: 'hayat2', keluarga_politik: 'hayat1', pewaris_muda: 'hayat2', dinasti_3: 'hayat3',
    veteran_berjasa: 'parti1', tangan_kanan_veteran: 'parti1', pengerusi_veteran: 'parti2', suara_veteran_mkt: 'parti3'
  };
  SENARAI.forEach(function (d) { var m = META[d.id] || 'parti1'; d.kategori = m.slice(0, -1); d.tahap = Number(m.slice(-1)); });
  var KELUHAN_SASAR = 20, RUU_SASAR = 5, NEGERI_SASAR = 3, JUTA = 1000000;

  function storan() { try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch (e) { return null; } }
  function kosong() { return { dibuka: {}, jejak: {}, dilihat: {} }; }

  /* v13.45 (maklum balas baris 30): trofi SETIAP WATAK. Simpanan: { versi: 2, watak: { kunci: { dibuka, dilihat } }, jejak: { kunci: {...} } }.
     Kunci watak = tarikh profil dicipta (unik bagi setiap watak; p.id ialah id cawangan dan boleh dikongsi watak lain), atau p.id bagi profil lama.
     Simpanan lama (v1, trofi dikongsi): dipindahkan kepada watak semasa sahaja; watak baharu bermula kosong. */
  function kunciWatak(p) { return p ? (p.dicipta ? 'w:' + p.dicipta : (p.id ? String(p.id) : '')) : ''; }
  function pemainKini() { var S = root.MyPolitikSave; try { return S && S.loadPlayer ? S.loadPlayer() : null; } catch (e) { return null; } }
  function bacaMentah(p) {
    var s = storan(), r = null;
    try { r = s ? JSON.parse(s.getItem(KUNCI) || 'null') : null; } catch (e) { r = null; }
    if (!r || typeof r !== 'object') { r = {}; }
    if (r.versi !== 2) {                                                   // migrasi v1 -> v2
      var lama = r, k = kunciWatak(p), jj = {};
      r = { versi: 2, watak: {}, jejak: {} };
      if (k) {
        r.watak[k] = { dibuka: lama.dibuka && typeof lama.dibuka === 'object' ? lama.dibuka : {}, dilihat: lama.dilihat && typeof lama.dilihat === 'object' ? lama.dilihat : {} };
        if (lama.jejak && typeof lama.jejak === 'object' && p && lama.jejak[p.id]) { jj[k] = lama.jejak[p.id]; }
      }
      r.jejak = jj;
    }
    if (!r.watak || typeof r.watak !== 'object') { r.watak = {}; }
    if (!r.jejak || typeof r.jejak !== 'object') { r.jejak = {}; }
    return r;
  }
  /** Trofi watak semasa (atau watak p). st.kunci menandakan pemilik. */
  function muat(p) {
    p = p || pemainKini();
    var r = bacaMentah(p), k = kunciWatak(p), w = (k && r.watak[k]) || {}, st = kosong();
    st.kunci = k;
    st.dibuka = w.dibuka && typeof w.dibuka === 'object' ? w.dibuka : {};
    st.dilihat = w.dilihat && typeof w.dilihat === 'object' ? w.dilihat : {};
    if (k && r.jejak[k]) { st.jejak[k] = r.jejak[k]; }
    return st;
  }
  function simpan(st) {
    var s = storan(); if (!s || !st) { return false; }
    var p = pemainKini(), k = st.kunci || kunciWatak(p), r = bacaMentah(p);
    if (!k) { return false; }
    r.watak[k] = { dibuka: st.dibuka || {}, dilihat: st.dilihat || {} };
    if (st.jejak && st.jejak[k]) { r.jejak[k] = st.jejak[k]; }
    try { s.setItem(KUNCI, JSON.stringify(r)); return true; } catch (e) { /* abaikan */ }
    return false;
  }

  function jawatanSayapBahagian(p) {
    return (p.jawatanList || []).some(function (j) { return j && typeof j.kod === 'string' && j.kod.indexOf('sayap_bahagian_') === 0; });
  }
  function profilKawasanPRU(p) {
    var pru = p.pru && typeof p.pru === 'object' ? p.pru : null;
    if (pru && pru.profil) { return pru.profil; }
    var M = root.MyPolitikPRU;
    try { return M && M.profilKawasan ? M.profilKawasan(p) : null; } catch (e) { return null; }
  }

  /** Semak semua syarat. Tulen: salinan st dipulangkan; p dan simpanan tidak diubah. */
  function semak(p, meta, stAsal) {
    var st = JSON.parse(JSON.stringify(stAsal || kosong())), baru = [];
    if (!p || typeof p !== 'object' || !p.id) { return { st: st, baru: baru }; }
    var kw = kunciWatak(p); st.kunci = st.kunci || kw;
    var jej = st.jejak[kw] = Object.assign({ kalah: 0, bulanSayap: 0, bulanIntegriti: 0, kunci: 0, mandat: '', keluhan: 0, ruu: 0, menang: 0, whip: 0, rasuah: 0, peringkat: {}, pinjam: 0 }, st.jejak[kw] || {});
    var tindakan = meta && meta.tindakan ? String(meta.tindakan) : '';
    function buka(id) {
      if (st.dibuka[id]) { return; }
      st.dibuka[id] = { tahun: p.tahun, bulan: p.bulan, watak: p.nama || '' };
      baru.push(id);
    }

    /* 1. Pemilihan jawatan (log terkini ialah keputusan yang baru disimpan) */
    var l0 = Array.isArray(p.log) ? p.log[0] : null;
    if (/^pemilihan_/.test(tindakan) && !/perwakilan/.test(tindakan) && l0 && l0.tindakan === tindakan) {
      if (/^Menang/.test(l0.nama || '')) { jej.menang += 1; }   // v14.48: Raja Perwakilan
      if (/^Kalah/.test(l0.nama || '')) { jej.kalah += 1; }
      else if (/^Menang/.test(l0.nama || '') && tindakan === 'pemilihan_ketua_cawangan' && jej.kalah === 0) { buka('akar_umbi_teguh'); }
    }

    /* 2. Keputusan PRU */
    if (tindakan === 'pru_keputusan') {
      var sej = (p.pru && p.pru.sejarah) || [], menang = sej.slice(-2).some(function (r) { return r && r.hasil === 'menang'; });
      var prof = profilKawasanPRU(p);
      if (menang && (prof === 'URBAN' || prof === 'MIXED')) { buka('wira_pru'); }
    }

    /* 3. Pembilang bulanan (sekali setiap bulan permainan) */
    var kunci = (Number(p.tahun) || 0) * 12 + (Number(p.bulan) || 0);
    if (kunci > jej.kunci) {
      if (jej.kunci > 0) {
        if (jawatanSayapBahagian(p)) { jej.bulanSayap += 1; }
        var st0 = p.pru && p.pru.status, sk = p.integriti && Number(p.integriti.skor);
        var mandat = st0 ? (st0.jenis + '|' + st0.kerusi + '|' + st0.sejakTahun + '|' + st0.sejakBulan) : '';
        if (!mandat || mandat !== jej.mandat || !(sk > SKOR_INTEGRITI)) { jej.bulanIntegriti = 0; }
        jej.mandat = mandat;
        if (mandat && sk > SKOR_INTEGRITI) { jej.bulanIntegriti += 1; }
      }
      jej.kunci = kunci;
    }
    if (jej.bulanSayap >= BULAN_SAYAP) { buka('ikon_sayap'); }
    if (jej.bulanIntegriti >= BULAN_INTEGRITI) { buka('bapa_reformasi'); }

    /* 4. Jawatan kerajaan */
    var k = p.kabinet;
    if (k && k.hasGovernmentRole && TAHAP_NEGARAWAN.indexOf(k.roleLevel) >= 0) { buka('negarawan_utama'); }

    /* 5. v13.30: pencapaian kerjaya tambahan */
    if (k && k.hasGovernmentRole && k.roleLevel === 'MENTERI_BESAR') { buka('ketua_negeri'); }
    if (k && k.hasGovernmentRole && k.roleLevel === 'PERDANA_MENTERI') { buka('perdana_menteri'); if (p.laluan && (p.laluan.pmSD || p.laluan.pmKompromi)) { buka('pm_akuan'); } }   // v14.84
    if (hatrik(p)) { buka('hatrik_pru'); }
    var prk = p.prk && Array.isArray(p.prk.sejarah) ? p.prk.sejarah : [];
    if (prk.some(function (r) { return r && r.hasil === 'menang'; }) || [p.pru && p.pru.status, p.pru && p.pru.statusKedua].some(function (x) { return x && x.prk; })) { buka('raja_prk'); }
    if ((p.jawatanList || []).some(function (j) { return j && j.kod === 'presiden'; })) { buka('nakhoda_parti'); }
    var gl = p.gelaran || {};
    if (p.khidmat && p.khidmat.bilPenggal >= 3) { buka('bebas_tiga'); } if (p.khidmat && p.khidmat.jumPenentu) { buka('bebas_penentu'); }   // v16.41
    if (Array.isArray(gl.luar) && gl.luar.length >= NEGERI_SASAR) { buka('tokoh_negara'); }
    if (p.panduan && p.panduan.n >= 12) { buka('orang_baharu'); }
    if (p.ptg && p.ptg.ucap >= 1) { buka('suara_malaysia'); } if (p.ptg && p.ptg.ucap >= 3) { buka('diplomat_dihormati'); }
    if (gl.tun) { buka('tun'); }
    if (p.dunia && Number(p.dunia.puncak) >= 75) { buka('suara_dunia'); }
    if (/^(kawasan_selesai|kawasan_dana|isu_dana)$/.test(tindakan) && l0 && l0.tindakan === tindakan) { jej.keluhan += 1; }
    if (bilKeluhan(p, jej) >= KELUHAN_SASAR) { buka('suara_rakyat'); }
    if (tindakan === 'dewan_undi' && l0 && l0.tindakan === tindakan && /^Lulus: /.test(l0.nama || '')) {
      var sj = p.dewan && Array.isArray(p.dewan.sejarah) ? p.dewan.sejarah : [], akhir = sj[sj.length - 1];
      if (akhir && akhir.jenis === 'ruu' && akhir.lulus) { jej.ruu += 1; }
    }
    if (jej.ruu >= RUU_SASAR) { buka('penggubal'); }
    if (p.pendidikan && p.pendidikan.tahap === 'phd') { buka('doktor_falsafah'); }
    if (p.lompat && p.lompat.kali > 0) { buka('katak_politik'); }   // v13.51: Lompat Parti
    if (bersih(p) >= JUTA && !(p.sprm && (p.sprm.kes || p.sprm.penjara)) && !(p.etika && p.etika.siasatan)) { buka('jutawan_politik'); }   // v14.48: kekayaan bersih
    baharu(p, jej, tindakan, l0, buka);

    baru.forEach(function (id) { delete st.dilihat[id]; });
    return { st: st, baru: baru };
  }

  /** v14.48: kekayaan bersih (tunai + aset + bank + saham - pinjaman). */
  function bersih(p) { var H = root.MyPolitikHarta; try { return H && H.ringkasan ? Number(H.ringkasan(p).bersih) || 0 : Number(p.myr) || 0; } catch (e) { return Number(p.myr) || 0; } }
  function statusKerusi(p) { var r = p.pru || {}; return [r.status, r.statusKedua].filter(function (x) { return x && (x.jenis === 'MP' || x.jenis === 'ADUN'); }); }
  /** v14.48: kerusi yang paling kerap dimenangi (riwayat v14.41, rekod tanpa had). */
  function penggalKerusi(p) {
    var pr = p.riwayat && Array.isArray(p.riwayat.pr) ? p.riwayat.pr : [], n = {};
    pr.forEach(function (x) { if (x && x.h === 'menang' && x.kr) { n[x.kr] = (n[x.kr] || 0) + 1; } });
    return Object.keys(n).reduce(function (m, k) { return Math.max(m, n[k]); }, 0);
  }
  function nilaiSaham(p) { var K = root.MyPolitikKewangan; try { return K && K.keadaan ? Number(K.keadaan(p).nilaiSaham) || 0 : 0; } catch (e) { return 0; } }
  var SASAR = { menang: 5, whip: 10, rasuah: 3, penggal: 5, saham: 500000, kebajikan: 10 };
  /** v14.48: 24 pencapaian baharu. */
  function baharu(p, jej, tindakan, l0, buka) {
    var k = p.kabinet || {}, gov = !!k.hasGovernmentRole, lg = l0 && l0.tindakan === tindakan ? (l0.nama || '') : '';
    (p.jawatanList || []).forEach(function (j) { if (j && /^(cawangan|bahagian|pusat)$/.test(j.peringkat)) { jej.peringkat[j.peringkat] = 1; } });
    if (jej.peringkat.cawangan && jej.peringkat.bahagian && jej.peringkat.pusat) { buka('naik_tangga'); }
    if (jej.menang >= SASAR.menang) { buka('raja_perwakilan'); }
    if (tindakan === 'integriti_whip' && /^Patuh/.test(lg)) { jej.whip += 1; }
    if (jej.whip >= SASAR.whip) { buka('ahli_setia'); }
    var kr = statusKerusi(p);
    if (kr.length && /^(Sabah|Sarawak)$/i.test(String(p.negeri || ''))) { buka('pejuang_borneo'); }
    if (kr.some(function (x) { return x.bebas; })) { buka('bebas_menang'); }
    if (penggalKerusi(p) >= SASAR.penggal) { buka('penyandang_abadi'); }
    if (kr.some(function (x) { return x.jenis === 'MP'; }) && kr.some(function (x) { return x.jenis === 'ADUN'; })) { buka('dua_kerusi'); }
    if (gov && k.roleLevel === 'TIMBALAN_PM') { buka('orang_nombor_dua'); }
    if (p.tpm && p.tpm.pemangku) { buka('pemangku_pm'); }
    if (p.ppm && p.ppm.bajet && Number(p.ppm.bajet.lulus) > 0) { buka('bajet_lulus'); }
    if (gov && k.roleLevel === 'PERDANA_MENTERI' && ((p.dewan && p.dewan.sejarah) || []).some(function (z) { return z && z.jenis === 'bajet' && z.lulus; })) { buka('bajet_lulus'); }   // v17.66 (baris 477): bajet yang lulus melalui tab Dewan
    if (gov && Number(k.governanceRating) >= 90) { buka('tadbir_cemerlang'); }
    if (p.exco && p.exco.umum) { buka('barisan_exco'); }
    if (p.dr && p.dr.speaker && p.dr.speaker.jawatan === 'speaker') { buka('tuan_speaker'); }
    if (p.senat && p.senat.aktif) { buka('senator'); }
    if (p.pembangkang && p.pembangkang.kp) { buka('ketua_pembangkang'); }
    if (p.duta && p.duta.aktif) { buka('duta_besar'); }
    if (p.tyt && p.tyt.aktif) { buka('tuan_yang_terutama'); }
    if (tindakan === 'sprm_tawaran' && /: (tolak|lapor)$/.test(lg)) { jej.rasuah += 1; }
    if (jej.rasuah >= SASAR.rasuah) { buka('tangan_bersih'); }
    var sj = p.sprm && Array.isArray(p.sprm.sejarah) ? p.sprm.sejarah : [];
    if (sj.some(function (x) { return x && /Dibebaskan oleh mahkamah|Rayuan berjaya/.test(x.teks || ''); })) { buka('bebas_mahkamah'); }
    if (nilaiSaham(p) >= SASAR.saham) { buka('raja_bursa'); }
    var pj = !!(p.kw && p.kw.bank && p.kw.bank.pinjaman);
    if (pj) { jej.pinjam = 1; } else if (jej.pinjam) { buka('bebas_hutang'); }
    var kl = p.keluarga || {};
    if (kl.pasangan && Array.isArray(kl.anak) && kl.anak.length) { buka('keluarga_politik'); }
    if (Array.isArray(kl.anak) && kl.anak.some(function (a) { return a && a.aras > 0; })) { buka('pewaris_muda'); }
    if (p.dinasti && Array.isArray(p.dinasti.generasi) && p.dinasti.generasi.length >= 2) { buka('dinasti_3'); }
    var vt = p.veteran || null;                                                                                    // v15.03: Veteran UMNO
    if (vt && vt.ahli) { buka('veteran_berjasa'); }
    if (vt && (Number(vt.kebajikan) || 0) >= SASAR.kebajikan) { buka('tangan_kanan_veteran'); }
    if (vt && vt.pernah && vt.pernah.pengerusi) { buka('pengerusi_veteran'); }
    if (vt && vt.pernah && vt.pernah.malaysia) { buka('suara_veteran_mkt'); }
  }

  /** v13.30: menang kerusi dalam 3 PRU berturut-turut (rekod p.pru.sejarah dikumpul ikut tarikh PRU). */
  function hatrik(p) {
    var sej = (p.pru && Array.isArray(p.pru.sejarah)) ? p.pru.sejarah : [], ikut = {};
    sej.forEach(function (r) { if (!r) { return; } var kk = (r.tahun || 0) * 12 + (r.bulan || 0); ikut[kk] = ikut[kk] || (r.hasil === 'menang'); });
    var kunci = Object.keys(ikut).map(Number).sort(function (a, b) { return a - b; }), siri = 0, maks = 0;
    kunci.forEach(function (kk) { siri = ikut[kk] ? siri + 1 : 0; maks = Math.max(maks, siri); });
    return maks >= 3;
  }
  function bilKeluhan(p, jej) {
    var isu = Array.isArray(p.isu) ? p.isu : [];
    return (jej.keluhan || 0) + isu.filter(function (x) { return x && x.selesai && x.cara !== 'dana_peribadi'; }).length;
  }
  function latihanAktif() { var L = root.MyPolitikLatihan; try { return !!(L && L.aktif && L.aktif()); } catch (e) { return false; } }

  /** Muat profil, semak, simpan jika ada perubahan. Pulang senarai id baharu. */
  function proses(meta) {
    var S = root.MyPolitikSave;
    if (!S || latihanAktif()) { return []; }
    var p = S.loadPlayer();
    if (!p) { return []; }
    var lama = muat(p), h = semak(p, meta, lama);
    if (JSON.stringify(h.st) !== JSON.stringify(lama)) { simpan(h.st); }
    return h.baru;
  }

  function kemajuan(p, st, id) {
    var j = (st && st.jejak && p && st.jejak[kunciWatak(p)]) || {};
    if (id === 'ikon_sayap') { return (j.bulanSayap || 0) + ' / ' + BULAN_SAYAP + ' bulan'; }
    if (id === 'bapa_reformasi') { return (j.bulanIntegriti || 0) + ' / ' + BULAN_INTEGRITI + ' bulan berturut-turut'; }
    if (id === 'suara_rakyat') { return Math.min(bilKeluhan(p, j), KELUHAN_SASAR) + ' / ' + KELUHAN_SASAR; }
    if (id === 'penggubal') { return Math.min(j.ruu || 0, RUU_SASAR) + ' / ' + RUU_SASAR + ' RUU'; }
    if (id === 'tokoh_negara') { var lu = p.gelaran && Array.isArray(p.gelaran.luar) ? p.gelaran.luar.length : 0; return Math.min(lu, NEGERI_SASAR) + ' / ' + NEGERI_SASAR + ' negeri'; }
    if (id === 'jutawan_politik') { return 'RM ' + Math.round(Math.max(0, bersih(p))).toLocaleString('en') + ' / RM 1,000,000'; }
    if (id === 'raja_perwakilan') { return Math.min(j.menang || 0, SASAR.menang) + ' / ' + SASAR.menang; }
    if (id === 'ahli_setia') { return Math.min(j.whip || 0, SASAR.whip) + ' / ' + SASAR.whip; }
    if (id === 'tangan_bersih') { return Math.min(j.rasuah || 0, SASAR.rasuah) + ' / ' + SASAR.rasuah; }
    if (id === 'penyandang_abadi') { return Math.min(penggalKerusi(p), SASAR.penggal) + ' / ' + SASAR.penggal + ' penggal'; }
    if (id === 'raja_bursa') { return 'RM ' + Math.round(Math.min(nilaiSaham(p), SASAR.saham)).toLocaleString('en') + ' / RM 500,000'; }
    if (id === 'naik_tangga') { var pg = j.peringkat || {}; return ['cawangan', 'bahagian', 'pusat'].filter(function (x) { return pg[x]; }).length + ' / 3 peringkat'; }
    if (id === 'tangan_kanan_veteran') { return Math.min(Number(p.veteran && p.veteran.kebajikan) || 0, SASAR.kebajikan) + ' / ' + SASAR.kebajikan; }   // v15.03
    if (id === 'akar_umbi_teguh') { return j.kalah ? 'Kalah pemilihan jawatan: ' + j.kalah + ' (syarat gagal untuk watak ini)' : ''; }
    return '';
  }

  function bilBaru(st) {
    st = st || muat();
    return Object.keys(st.dibuka).filter(function (id) { return !st.dilihat[id]; }).length;
  }
  function tandaDilihat() {
    var st = muat(), ubah = false;
    Object.keys(st.dibuka).forEach(function (id) { if (!st.dilihat[id]) { st.dilihat[id] = 1; ubah = true; } });
    if (ubah) { simpan(st); }
  }

  /** v14.52: trofi watak p untuk eksport simpanan ({ dibuka, dilihat, jejak }), atau null jika tiada. */
  function eksportWatak(p) {
    var k = kunciWatak(p); if (!k) { return null; }
    var r = bacaMentah(p), w = r.watak[k];
    if (!w || !w.dibuka || !Object.keys(w.dibuka).length) { return null; }
    return { dibuka: w.dibuka, dilihat: w.dilihat || {}, jejak: r.jejak[k] || null };
  }
  /** v14.52: gabung trofi daripada kod simpanan yang diimport (trofi sedia ada tidak dipadam). Pulang bilangan trofi. */
  function importWatak(p, d) {
    var k = kunciWatak(p), s = storan();
    if (!k || !s || !d || typeof d !== 'object' || !d.dibuka || typeof d.dibuka !== 'object') { return 0; }
    var r = bacaMentah(p), w = r.watak[k] || { dibuka: {}, dilihat: {} };
    w.dibuka = Object.assign({}, d.dibuka, w.dibuka || {});
    w.dilihat = Object.assign({}, d.dilihat && typeof d.dilihat === 'object' ? d.dilihat : {}, w.dilihat || {});
    r.watak[k] = w;
    if (d.jejak && typeof d.jejak === 'object' && !r.jejak[k]) { r.jejak[k] = d.jejak; }
    try { s.setItem(KUNCI, JSON.stringify(r)); } catch (e) { return 0; }
    return Object.keys(w.dibuka).length;
  }

  return {
    KUNCI: KUNCI, SENARAI: SENARAI, KATEGORI: KATEGORI, TAHAP: TAHAP, BULAN_SAYAP: BULAN_SAYAP, BULAN_INTEGRITI: BULAN_INTEGRITI,
    muat: muat, simpan: simpan, kunciWatak: kunciWatak, semak: semak, proses: proses, kemajuan: kemajuan, bilBaru: bilBaru, tandaDilihat: tandaDilihat, eksportWatak: eksportWatak, importWatak: importWatak
  };
});
/* js/integriti-ui.js */
;/* ==========================================================================
   Nusa Politik — js/integriti-ui.js   (v7.58)
   UI Integriti & Disiplin Parti (js/integriti.js): kad meter (Integriti Parti, Kepatuhan Whip, Risiko Tadbir Urus),
   modal Arahan Whip, Amaran Lembaga Disiplin dan Audit Ketelusan SPRM.
   Bergantung pada W.NusaUI (modal, toast, render, esc) daripada js/app.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var IG = W.MyPolitikIntegriti, S = W.MyPolitikSave;
  if (!IG || !S) { return; }
  var sibuk = false;

  function U() { return W.NusaUI; }
  function esc(s) { return U() ? U().esc(s) : String(s); }
  function toast(t, j) { if (U()) { U().toast(t, j); } }
  function segarkan() { if (U()) { U().render(); } }
  function modal(o) { return U().modal(o); }

  function bar(label, nilai, bahaya, teks) {
    nilai = Math.max(0, Math.min(100, Math.round(nilai)));
    return '<div class="loy__row"><div class="loy__label"><span>' + esc(label) + '</span><b>' + esc(teks || (nilai + '%')) + '</b></div>' +
      '<div class="progress progress--sm' + (bahaya ? ' progress--danger' : '') + '" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + nilai + '"><div class="progress__bar" style="width:' + nilai + '%"></div></div></div>';
  }
  function opsi(id, tajuk, kecil, boleh) {
    return '<li><button type="button" class="acara__opsi' + (boleh ? '' : ' is-off') + '" data-pilih="' + esc(id) + '"' + (boleh ? '' : ' disabled') + '><b>' + esc(tajuk) + '</b><small>' + esc(kecil) + '</small></button></li>';
  }

  /** Kad di tab Tindakan. */
  function kad(p) {
    try {
      var r = IG.ringkasan(p);
      if (!r.aktif && !r.bebas) { return ''; }
      var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">⚖️ Integriti &amp; Disiplin Parti' + (r.bebas ? ' · Ahli Politik Bebas' : '') + '</h2>';
      h += bar('Integriti Parti', r.skor, r.skor < 30) + bar('Kepatuhan Whip', r.whip, r.whip < 30);
      if (r.tunjukRisiko) { h += bar('Risiko Tadbir Urus (SPRM)', r.risiko, r.risiko >= IG.CONFIG.RISIKO_AUDIT, r.risiko + '% · ' + r.labelRisiko); }
      var btn = '';
      if (r.amaran) { btn += '<button type="button" class="btn btn--danger btn--block" data-integriti="amaran">⚠️ Amaran Lembaga Disiplin: Jawab</button>'; }
      if (r.whipAcara) { btn += '<button type="button" class="btn btn--primary btn--block" data-integriti="whip">📣 Arahan Parti (Whip): ' + esc(r.whipAcara.tajuk) + '</button>'; }
      if (r.audit) { btn += '<button type="button" class="btn btn--danger btn--block" data-integriti="audit">🔎 Audit Ketelusan SPRM: Jawab</button>'; }
      h += btn + '<p class="note" style="font-size:.78rem">' + (r.tunjukRisiko ? 'Risiko ' + IG.CONFIG.RISIKO_AUDIT + '% ke atas boleh mencetuskan Audit Ketelusan SPRM. ' : '') + 'Risiko SPRM, audit dan kes mahkamah: tab Harta › ⚖️ Integriti. Simulasi permainan.</p></section>';
      return h;
    } catch (e) { return ''; }
  }

  /* ---------- Modal ---------- */
  async function amaran() {
    var s = IG.amaranSemasa(S.loadPlayer()); if (!s) { return; }
    var id = await modal({ tajuk: '⚠️ Amaran Lembaga Disiplin', isi: '<p>' + esc(s.perkara) + '. Lembaga Disiplin Parti mengeluarkan <b>amaran rasmi</b>.</p><ul class="acara__pil">' + s.pilihan.map(function (c) { return opsi(c.id, c.nama, c.huraian, true); }).join('') + '</ul>', butang: [] });
    if (!id) { toast('Amaran masih menunggu jawapan anda.'); return; }
    var r = IG.jawabAmaran(id);
    if (!r.ok) { toast(r.ralat, 'ralat'); return; }
    if (r.hukuman) { await modal({ tajuk: r.hukuman === 'dipecat' ? '🚫 Dipecat Parti' : '⛔ Keahlian Digantung', isi: '<p>' + esc(r.mesej) + '</p>' + (r.hukumanMesej ? '<p style="font-size:.85rem">' + esc(r.hukumanMesej) + '</p>' : '') }); }
    else { toast(r.mesej, id === 'patuh' ? 'ok' : 'ralat'); }
    segarkan();
  }
  async function whip() {
    var s = IG.whipSemasa(S.loadPlayer()); if (!s) { return; }
    var id = await modal({ tajuk: '📣 Arahan Parti (Whip)', isi: '<p>' + esc(s.huraian) + '</p><ul class="acara__pil">' + s.pilihan.map(function (c) { return opsi(c.id, c.nama, c.huraian, true); }).join('') + '</ul>', butang: [] });
    if (!id) { toast('Arahan parti masih menunggu respons anda.'); return; }
    var r = IG.jawabWhip(id);
    if (!r.ok) { toast(r.ralat, 'ralat'); return; }
    toast(r.mesej, r.amaran ? 'ralat' : 'ok'); segarkan();
    if (r.amaran) { await amaran(); }
  }
  async function audit() {
    var s = IG.auditSemasa(S.loadPlayer()); if (!s) { return; }
    var id = await modal({ tajuk: '🔎 Audit Ketelusan SPRM', isi: '<p>Risiko tadbir urus anda mencecah <b>' + s.risiko + '%</b>. SPRM membuka audit ke atas projek di bawah <b>' + esc(s.portfolio || 'jawatan anda') + '</b>.</p><ul class="acara__pil">' + s.pilihan.map(function (c) { return opsi(c.id, c.nama, c.huraian + (c.boleh ? '' : ' (' + c.sebab + ')'), c.boleh); }).join('') + '</ul>', butang: [] });
    if (!id) { toast('Audit SPRM masih menunggu keputusan anda.'); return; }
    var r = IG.jawabAudit(id);
    toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); segarkan();
  }

  async function selepasBulan(peristiwa) {
    var s = peristiwa || [];
    if (sibuk) { return false; }
    sibuk = true;
    try {
      if (s.some(function (e) { return e.jenis === 'integriti_audit'; })) { await audit(); return true; }
      if (s.some(function (e) { return e.jenis === 'integriti_whip'; })) { await whip(); return true; }
    } finally { sibuk = false; }
    return false;
  }

  W.document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-integriti]') : null;
    if (!t || t.disabled) { return; }
    var a = t.getAttribute('data-integriti');
    if (a === 'whip') { whip(); } else if (a === 'amaran') { amaran(); } else if (a === 'audit') { audit(); }
  });

  W.NusaIntegriti_UI = { kad: kad, selepasBulan: selepasBulan, whip: whip, amaran: amaran, audit: audit };
})(window);
/* js/pencapaian-ui.js */
;/* ==========================================================================
   Nusa Politik — js/pencapaian-ui.js   (v8.6; v14.48: kategori, tahap, penapis, trofi dalam Rumusan Kerjaya)
   Tab "Pencapaian": senarai trofi, kemajuan dan toast apabila trofi dibuka.
   Bergantung pada js/pencapaian.js, js/save.js dan W.NusaUI (toast, render, esc) daripada js/app.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var PC = W.MyPolitikPencapaian, S = W.MyPolitikSave;
  if (!PC || !S) { return; }
  var sedangProses = false;

  function U() { return W.NusaUI; }
  function esc(s) { return U() ? U().esc(s) : String(s); }

  function pasangGaya() {
    if (!W.document || W.document.getElementById('pc-gaya')) { return; }
    var g = W.document.createElement('style');
    g.id = 'pc-gaya';
    g.textContent =
      '.pc-sum{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}' +
      '.pc-bar{height:6px;background:var(--bg-elev-3,#262A34);border-radius:9px;overflow:hidden;margin-top:6px;width:160px;max-width:100%}.pc-bar i{display:block;height:100%;background:var(--gold,#F2B705)}' +
      '.pc-kad{display:flex;gap:12px;padding:12px 14px;margin-top:10px;border:1px solid var(--border,#2E333F);border-radius:12px;background:var(--bg-elev-1,#16181E)}' +
      '.pc-kad.is-buka{border-color:var(--gold,#F2B705)}.pc-kad.is-kunci{opacity:.7}' +
      '.pc-ikon{flex:none;width:44px;height:44px;display:grid;place-items:center;font-size:1.7rem;border-radius:10px;background:var(--bg-elev-3,#262A34)}' +
      '.pc-kad.is-kunci .pc-ikon{filter:grayscale(1)}.pc-kad.is-buka .pc-ikon{background:rgba(242,183,5,.15)}' +
      '.pc-kad b{display:block}.pc-kad small{display:block;color:var(--text-muted,#A3A9B8)}' +
      '.pc-tarikh{color:var(--gold,#F2B705);font-size:.78rem}.pc-baru{background:var(--gold,#F2B705);color:#111;border-radius:999px;font-size:.7rem;font-weight:700;padding:0 6px;margin-left:6px}' +
      '.pc-tk{display:block;margin-top:4px}.pc-cip{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 2px}.pc-c{border:1.5px solid var(--border,#2E333F);border-radius:999px;padding:3px 10px;font-size:.78rem;background:transparent;color:inherit;cursor:pointer}' +
      '.pc-c.is-on{background:var(--red,#C8102E);border-color:var(--red,#C8102E);color:#fff}.pc-kat{margin:14px 0 0;font-size:.85rem;text-transform:uppercase;letter-spacing:.04em}.pc-kat small{font-weight:400;opacity:.7}' +
      '.pc-tahap{float:right;font-size:.68rem;font-weight:700;border-radius:999px;padding:0 7px;margin-left:6px}.pc-t1{background:#E8C9A0;color:#111}.pc-t2{background:#DDE3EA;color:#111}.pc-t3{background:#F2B705;color:#111}' +
      '.lg-trofi{margin-top:10px;padding:8px 10px;border:1.5px dashed currentColor;border-radius:10px}.lg-trofi__i{font-size:1.2rem;letter-spacing:2px;margin:4px 0}.lg-trofi small{display:block}';
    W.document.head.appendChild(g);
  }

  /** Kandungan panel tab Pencapaian. v14.48: kategori, tahap Gangsa / Perak / Emas, penapis. */
  var tapis = 'semua';
  var TIKON = { 1: '🥉', 2: '🥈', 3: '🥇' };
  function panel(p) {
    var st = PC.muat(), L = PC.SENARAI, n = L.length, dibuka = L.filter(function (d) { return st.dibuka[d.id]; }), pct = Math.round(100 * dibuka.length / n);
    var tk = { 1: 0, 2: 0, 3: 0 }; dibuka.forEach(function (d) { tk[d.tahap] = (tk[d.tahap] || 0) + 1; });
    var h = '<section class="card"><div class="pc-sum"><div><h2 class="card__title" style="margin:0">🏆 Pencapaian</h2><b>' + dibuka.length + ' / ' + n + ' <span>dibuka</span> (' + pct + '%)</b>' +
      '<div class="pc-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + dibuka.length + '"><i style="width:' + pct + '%"></i></div>' +
      '<small class="pc-tk">' + [1, 2, 3].map(function (t) { return TIKON[t] + ' <span>' + PC.TAHAP[t] + '</span> ' + tk[t]; }).join(' · ') + '</small></div>' +
      '<small class="note">Trofi watak ini sahaja; watak baharu bermula semula.</small></div>';
    function palang(t) {                                                       // v13.30: bar kemajuan "a / b"
      var m = /([\d,]+)\s*\/\s*(?:RM\s*)?([\d,]+)/.exec(String(t)); if (!m) { return ''; }
      var a = Number(m[1].replace(/,/g, '')), b = Number(m[2].replace(/,/g, '')); if (!(b > 0)) { return ''; }
      var w = Math.max(0, Math.min(100, Math.round(a / b * 100)));
      return '<div class="progress progress--sm" style="margin-top:3px" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + w + '"><div class="progress__bar" style="width:' + w + '%"></div></div>';
    }
    var cip = [{ id: 'semua', nama: 'Semua' }].concat(PC.KATEGORI).concat([{ id: 'kunci', nama: 'Belum dibuka' }]);
    h += '<div class="pc-cip" role="tablist">' + cip.map(function (c) { return '<button type="button" class="pc-c' + (c.id === tapis ? ' is-on' : '') + '" data-pc-kat="' + c.id + '" aria-pressed="' + (c.id === tapis) + '">' + (c.ikon ? c.ikon + ' ' : '') + '<span>' + esc(c.nama) + '</span></button>'; }).join('') + '</div>';
    PC.KATEGORI.forEach(function (kt) {
      var ls = L.filter(function (d) { return d.kategori === kt.id && (tapis === 'semua' || tapis === kt.id || (tapis === 'kunci' && !st.dibuka[d.id])); });
      if (!ls.length) { return; }
      h += '<h3 class="pc-kat">' + kt.ikon + ' <span>' + esc(kt.nama) + '</span> <small>' + ls.filter(function (d) { return st.dibuka[d.id]; }).length + ' / ' + ls.length + '</small></h3>';
      ls.forEach(function (d) {
        var o = st.dibuka[d.id], kem = o ? '' : PC.kemajuan(p, st, d.id);
        h += '<div data-pc-id="' + d.id + '" class="pc-kad ' + (o ? 'is-buka' : 'is-kunci') + '"><div class="pc-ikon" aria-hidden="true">' + (o ? d.ikon : '🔒') + '</div><div style="flex:1"><b>' + esc(d.nama) + (o && !st.dilihat[d.id] ? '<span class="pc-baru">Baharu</span>' : '') +
          '<span class="pc-tahap pc-t' + d.tahap + '">' + TIKON[d.tahap] + ' <span>' + PC.TAHAP[d.tahap] + '</span></span></b>' +
          '<small>' + esc(d.huraian) + '</small>' +
          (o ? '<span class="pc-tarikh"><span>Dibuka</span> · ' + esc(o.bulan + '/' + o.tahun) + '</span>' : (kem ? '<small>Kemajuan: ' + esc(kem) + '</small>' + palang(kem) : '')) + '</div></div>';
      });
    });
    return h + '</section>';
  }
  /** v17.64: pencapaian belum dibuka yang paling hampir siap: { d, kem, w } atau null. */
  function hampir(p) {
    try {
      var st = PC.muat(), o = null; PC.SENARAI.forEach(function (d) {
        if (st.dibuka[d.id]) { return; } var kem = PC.kemajuan(p, st, d.id), m = /([\d,]+)\s*\/\s*(?:RM\s*)?([\d,]+)/.exec(String(kem || '')); if (!m) { return; }
        var a = Number(m[1].replace(/,/g, '')), b = Number(m[2].replace(/,/g, '')), w = b > 0 ? a / b : 0; if (w > 0 && w < 1 && (!o || w > o.w)) { o = { d: d, kem: kem, w: w }; }
      }); return o;
    } catch (e) { return null; }
  }
  /** v14.48: ringkasan trofi untuk Rumusan Kerjaya. */
  function ringkas(p) {
    var st = PC.muat(p), L = PC.SENARAI, d = L.filter(function (x) { return st.dibuka[x.id]; }); if (!d.length) { return ''; }
    var emas = d.filter(function (x) { return x.tahap === 3; });
    return '<div class="lg-trofi"><b>🏆 <span>Trofi kerjaya</span>: ' + d.length + ' / ' + L.length + '</b><div class="lg-trofi__i" aria-hidden="true">' + d.map(function (x) { return x.ikon; }).join(' ') + '</div>' +
      (emas.length ? '<small>🥇 <span>' + PC.TAHAP[3] + '</span>: ' + emas.map(function (x) { return '<span>' + esc(x.nama) + '</span>'; }).join(', ') + '</small>' : '') + '</div>';
  }
  W.document && W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pc-kat]') : null; if (!b) { return; }
    tapis = b.getAttribute('data-pc-kat'); if (U() && U().render) { U().render(); }
  });

  function nama(id) { var d = PC.SENARAI.filter(function (x) { return x.id === id; })[0]; return d ? d.nama : id; }

  function bendera(profil, meta) {
    if (sedangProses) { return; }
    sedangProses = true;
    try {
      var baru = PC.proses(meta);
      if (baru.length && U()) {
        baru.forEach(function (id) { U().toast('Pencapaian Dibuka: ' + nama(id) + '!', 'ok'); });
        (W.setTimeout || setTimeout)(function () { U().render(); }, 0);
      }
    } catch (e) { /* pencapaian tidak kritikal: jangan ganggu permainan */ }
    sedangProses = false;
  }

  pasangGaya();
  S.subscribe(bendera);
  W.NusaPencapaian_UI = { hampir: hampir, panel: panel, ringkas: ringkas, bilBaru: function () { return PC.bilBaru(); }, tandaDilihat: PC.tandaDilihat };
})(window);
/* js/kewangan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/kewangan-ui.js   (v14.39)
   Sub-tab tab 💰 Harta: 🏠 Aset (js/harta-ui.js) · 🏦 Bank · 📈 Saham · 💼 Pendapatan. Dipanggil oleh harta-ui.js panel().
   v14.42: Penyata Pendapatan (js/pendapatan.js) + sejarah 12 bulan di sub-tab Pendapatan; penyata() juga dipakai app.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var KW = W.MyPolitikKewangan; if (!KW) { return; }
  var tab = 'aset';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function UI() { return W.NusaUI || {}; }
  function pc(x) { return String(Math.round(x * 1000) / 10); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function kv(l, n, cls) { return '<div class="kv"><span>' + l + '</span><b' + (cls ? ' class="' + cls + '"' : '') + '>' + n + '</b></div>'; }
  function bh(s) { return String(s).split(' · ').map(function (x) { return '<span>' + x + '</span>'; }).join(' · '); }
  function btn(a, id, teks, boleh, cls) { return '<button type="button" class="ht-btn' + (cls ? ' ' + cls : '') + '" data-kw="' + a + '"' + (id != null ? ' data-id="' + esc(id) + '"' : '') + (boleh === false ? ' disabled' : '') + '>' + teks + '</button>'; }
  function nombor(v) { return Number(String(v).replace(/rm|[,\s]/gi, '')) || 0; }   // v17.14 (baris 391): terima "RM 100,000"
  function borang(nama, butang) { return '<div class="kw-borang"><input type="text" autocomplete="off" inputmode="numeric" class="kw-n" aria-label="' + nama + '" placeholder="RM">' + butang + '</div>'; }
  function baris(tajuk, isi, butang) { return '<div class="ht-aset"><div><b>' + tajuk + '</b><small>' + bh(isi) + '</small></div>' + (butang || '') + '</div>'; }

  function bank(k) {
    var B = KW.CONFIG.BANK, b = k.bank, h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏦 Bank Nusa</h2><p class="note">Bank rekaan. Wang di bank dikira dalam kekayaan bersih (cukai dan pengisytiharan harta).</p>' +
      kv('Tunai', rm(k.tunai)) + kv('Akaun simpanan (' + pc(B.simpanan ) + '% setahun)', rm(b.simpanan)) +
      kv('Simpanan tetap (' + pc(B.tetap ) + '% setahun)', b.tetap ? rm(b.tetap.jumlah) : '—') + kv('Pinjaman (' + pc(B.pinjaman ) + '% setahun)', b.pinjaman ? '−' + rm(b.pinjaman.baki) : '—', b.pinjaman ? 'kw-dn' : '');
    h += '<h3 class="mof-h">💵 Akaun simpanan</h3><p class="note">Faedah dikreditkan setiap bulan.' + (b.pinjaman ? ' <span>Jika tunai tidak cukup, ansuran pinjaman diambil dari sini.</span>' : '') + '</p>' +
      (b.gerak && (b.gerak.faedah || b.gerak.ansuran) ? kv('Faedah bulan lepas', '+' + rm(b.gerak.faedah)) + (b.gerak.ansuran ? kv('Ansuran pinjaman bulan lepas', '−' + rm(b.gerak.ansuran), 'kw-dn') : '') : '') + borang('Jumlah simpanan', btn('simpan', null, 'Simpan') + btn('keluar', null, 'Keluarkan', true, 'ht-btn--jual') + (b.simpanan > 0 ? btn('keluar-semua', null, 'Keluarkan semua', true, 'ht-btn--jual') : ''));
    h += '<h3 class="mof-h">🔒 Simpanan tetap</h3>' + (b.tetap ? '<p class="note"><span>Matang dalam</span> <b>' + Math.max(0, b.tetap.matang - (k.idx || 0)) + '</b> <span>bulan</span></p>' + btn('keluar-tetap', null, 'Keluar awal (tiada faedah)', true, 'ht-btn--jual')
      : '<p class="note">' + bh(B.tetapBulan + ' bulan · minimum ' + rm(B.minTetap) + ' · keluar awal = tiada faedah') + '</p>' + borang('Jumlah simpanan tetap', btn('tetap', null, 'Buka')));
    h += '<h3 class="mof-h">📄 Pinjaman peribadi</h3><p class="note">' + bh('Had ' + rm(k.had) + ' · ' + B.tempoh + ' ansuran bulanan automatik · gagal bayar ' + B.tunggak + ' bulan: Reputasi ' + B.reputasi + ', aset dilelong') + '</p>';
    if (b.pinjaman) { h += kv('Ansuran sebulan', rm(b.pinjaman.ansuran)) + (b.pinjaman.tunggak ? kv('Tertunggak', b.pinjaman.tunggak + ' / ' + B.tunggak, 'kw-dn') : '') + btn('lunas', null, 'Lunaskan (' + rm(b.pinjaman.baki) + ')', k.tunai >= b.pinjaman.baki); }
    h += borang('Jumlah pinjaman', btn('pinjam', null, 'Pinjam')) + '<div class="kw-ang" data-kw-ang aria-live="polite"><p class="note">Isi jumlah untuk melihat ansuran sebulan.</p></div>';
    return h + '</section>';
  }
  /** v17.10 (baris 378): anggaran ansuran sebelum meminjam. */
  W.document.addEventListener('input', function (ev) {
    var t = ev.target, f = t && t.classList && t.classList.contains('kw-n') ? t.closest('.kw-borang') : null, d = f && f.querySelector('[data-kw="pinjam"]') ? f.nextElementSibling : null; if (!d || !d.hasAttribute('data-kw-ang')) { return; }
    var n = nombor(t.value), a = n > 0 ? KW.anggarAnsuran(W.MyPolitikSave.loadPlayer(), n) : null;
    d.innerHTML = !a ? '<p class="note">Isi jumlah untuk melihat ansuran sebulan.</p>' : a.lebih ? '<p class="note neg">Melebihi had pinjaman anda.</p>' : kv('Ansuran sebulan', rm(a.ansuran)) + kv('Faedah', rm(a.faedah)) + kv('Jumlah perlu dibayar', rm(a.jumlah));
  });
  /** v16.77 (baris 312): lot bagi setiap tekan butang beli: 1, 10, 100 atau 'maks'. */
  var lotBeli = 1;
  function lotMaks(k, x) { var L = KW.CONFIG.SAHAM; return Math.max(0, Math.floor(k.tunai / (x.harga * L.lot * (1 + L.yuran)))); }
  function saham(k) {
    var L = KW.CONFIG.SAHAM, h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">📈 Bursa Nusa</h2><p class="note">' + bh('6 kaunter rekaan · lot ' + L.lot + ' unit · yuran broker ' + (L.yuran * 100).toFixed(1) + '% · dividen setiap Disember') + '</p>';
    if (k.tip) { h += '<div class="ht-tunggu"><b>🤫 <span>Maklumat dalaman</span></b><p style="margin:4px 0 0">' + bh('Dasar kerajaan akan menguntungkan ' + k.tip.nama + ' bulan depan. · Membeli kaunter ini bulan ini: Risiko SPRM +' + L.risikoDalam) + '</p></div>'; }
    h += '<div class="kw-lot" role="group" aria-label="Lot setiap tekan"><span>Lot setiap tekan</span>' + [1, 10, 100, 'maks'].map(function (n) { return '<button type="button" class="tn-seg__b' + (n === lotBeli ? ' is-on' : '') + '" aria-pressed="' + (n === lotBeli) + '" data-kw="lot" data-id="' + n + '">' + (n === 'maks' ? '<span>Maks</span>' : '<span data-i18n-skip>' + n + '</span>') + '</button>'; }).join('') + '<label class="kw-lot__l"><span>Taip bilangan lot</span><input type="number" class="input" inputmode="numeric" min="1" max="1000000" step="1" data-kw-lot value="' + (lotBeli === 'maks' || [1, 10, 100].indexOf(lotBeli) >= 0 ? '' : lotBeli) + '"></label></div>';
    h += '<table class="ht-jadual kw-saham"><tr><th>Kaunter</th><th class="r">Harga</th><th class="r">Bulan ini</th><th class="r">Pegangan</th><th></th></tr>' + k.kaunter.map(function (x) {
      return '<tr' + (x.tip ? ' class="kw-tip"' : '') + '><td>' + x.ikon + ' <span data-i18n-skip>' + esc(x.nama) + '</span><small>' + esc(x.sektor) + '</small></td><td class="r">' + x.harga.toFixed(2) + '</td><td class="r ' + (x.ubah >= 0 ? 'kw-up' : 'kw-dn') + '">' + (x.ubah > 0 ? '+' : '') + x.ubah.toFixed(1) + '%</td>' +
        '<td class="r">' + (x.unit ? x.unit.toLocaleString('en') + '<small class="' + (x.untung >= 0 ? 'kw-up' : 'kw-dn') + '">' + (x.untung >= 0 ? '+' : '−') + rm(Math.abs(x.untung)) + '</small>' : '—') + '</td>' +
        '<td class="r kw-ak">' + (function () { var m = lotMaks(k, x), n = lotBeli === 'maks' ? m : lotBeli; return btn('beli', x.id, '<span data-i18n-skip>+' + n.toLocaleString('en') + (n < 10 ? ' lot' : '') + '</span>', n > 0 && n <= m); })() + (x.unit ? (function () { var ada = Math.floor(x.unit / L.lot), n = lotBeli === 'maks' ? ada : Math.min(lotBeli, ada); return btn('jual', x.id, '<span data-i18n-skip>−' + n.toLocaleString('en') + (n < 10 ? ' lot' : '') + '</span>', n > 0, 'ht-btn--jual') + (n < ada ? btn('jual-semua', x.id, 'Jual semua', true, 'ht-btn--jual') : ''); })() : '') + '</td></tr>';
    }).join('') + '</table>';
    return h + kv('Nilai portfolio saham', rm(k.nilaiSaham)) + '<p class="note">Harga bergerak setiap bulan ikut sektor dan turun naik pasaran. Butang tambah dan tolak menggunakan bilangan lot yang dipilih di atas.</p></section>';
  }
  /** v16.51 (baris 160): pencen jawatan awam (js/pencen.js). */
  function pencen(p) {
    var PN = W.MyPolitikPencen; if (!PN || !p) { return ''; } var r = PN.ringkasan(p), C = PN.CONFIG, h = '<section class="card pcn"><h2 class="card__title" style="margin:0 0 4px">🏅 Pencen</h2>';
    h += r.senarai.length ? r.senarai.map(function (x) { return '<div class="pcn-r"><span aria-hidden="true">' + x.ikon + '</span><div><b>' + x.nama + '</b><small><span>' + (x.bulan >= 12 ? Math.floor(x.bulan / 12) + ' tahun ' : '') + (x.bulan % 12 || x.bulan < 12 ? x.bulan % 12 + ' bulan ' : '') + 'berkhidmat</span>' + (x.perlu ? ' · <span>' + x.perlu + ' bulan lagi untuk layak</span>' : x.penuh ? ' · <span>kadar maksimum</span>' : '') + '</small><i><u style="width:' + Math.min(100, Math.round(x.bulan / (C.BAHAGI * C.HAD) * 100)) + '%"></u></i></div><strong>' + (x.jumlah ? rm(x.jumlah) : '—') + '</strong></div>'; }).join('') + kv('Jumlah sebulan', rm(r.jumlah)) + kv('Status', r.sebab || 'Sedang dibayar', r.sebab ? '' : 'kw-up')
      : '<p class="note">Pencen dibina apabila anda menjadi Ahli Parlimen, ADUN, Senator, EXCO, Menteri Besar, Menteri atau Perdana Menteri.</p>';
    if (r.waris) { h += kv('Pencen terbitan keluarga', rm(r.waris.jumlah)) + '<p class="note"><span>' + r.waris.baki + ' bulan lagi</span></p>'; }
    return h + '<p class="note"><span>Layak selepas ' + C.MIN + ' bulan.</span> <span>Dibayar mulai umur ' + C.UMUR + ', selepas tidak lagi memegang jawatan awam.</span> <span>Maksimum 60% gaji terakhir.</span></p></section>';
  }
  function pendapatan(k) {
    var P = KW.CONFIG.PENDAPATAN, pd = k.pendapatan, h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">💼 Pendapatan tambahan</h2>' +
      '';
    h += baris('🎤 Ceramah berbayar', P.ceramah.ap + ' AP · ' + rm(k.bayaranCeramah) + ' (ikut IP) · sekali sebulan', btn('ceramah', null, 'Ceramah', k.ceramahBoleh));
    h += baris('📚 Tulis buku / memoir', pd.bukuSiap ? (pd.buku ? 'Royalti ' + rm(P.buku.royalti) + ' sebulan · baki ' + pd.buku.baki + ' bulan' : 'Buku sudah diterbitkan') : P.buku.ap + ' AP · sekali · royalti ' + rm(P.buku.royalti) + ' sebulan selama ' + P.buku.bulan + ' bulan · Reputasi +' + P.buku.reputasi, pd.bukuSiap ? '' : btn('buku', null, 'Terbitkan'));
    h += baris('🏢 Pengarah syarikat', rm(P.pengarah.gaji) + ' sebulan · dilarang untuk Menteri / Timbalan / EXCO (Kod Etika)' + (k.kerajaan ? ' · anda pemegang jawatan kerajaan: Risiko SPRM +' + P.pengarah.risiko + ' sebulan' : ''), btn('togol', 'pengarah', pd.pengarah ? 'Berhenti' : 'Terima', true, pd.pengarah ? 'ht-btn--jual' : ''));
    h += baris('🤝 Perunding swasta', 'Bukan pemegang jawatan kerajaan · ' + rm(P.perunding.gaji) + ' sebulan · Sokongan Akar Umbi ' + P.perunding.akar + ' sebulan', btn('togol', 'perunding', pd.perunding ? 'Berhenti' : 'Terima', pd.perunding || !k.kerajaan, pd.perunding ? 'ht-btn--jual' : ''));
    h += '</section>';
    h += pencen(k.p);
    if (W.MyPolitikPendapatan) { h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🧾 <span>Penyata pendapatan bulan depan</span> <span class="pn-chip">anggaran</span></h2>' + penyata(k.p, { sejarah: true }) + '</section>' + h; }
    return h;
  }
  /** v14.42: Penyata Pendapatan (js/pendapatan.js) — dipakai juga oleh tetingkap Teruskan bulan (app.js). */
  function rmT(n) { return (n < 0 ? '−' : n > 0 ? '+' : '') + rm(Math.abs(n)); }
  /** v15.02: kotak dana bersih (hijau / merah) + baki dana sekarang → selepas bulan ini. o.modal: versi tetingkap Teruskan (baki di tajuk, pecahan masuk − keluar). */
  function kotakDana(p, pn, o) {
    o = o || {}; var b = pn.bersih, kini = Math.round(Number(p && p.myr) || 0), lepas = kini + b, rugi = b < 0;
    var tajuk = o.modal ? '<span>Dana: </span>' + rm(kini) + ' → ' + rm(lepas) : (rugi ? 'Dana anda berkurang' : 'Dana anda bertambah'),
      kecil = o.modal ? '<span>masuk</span> ' + rm(pn.masuk) + ' − <span>keluar</span> ' + rm(pn.keluar) : 'bersih selepas kos &amp; potongan';
    return '<div class="pn-kotak' + (rugi ? ' is-rugi' : '') + '"><span><b>' + tajuk + '</b><small>' + kecil + '</small></span><strong>' + rmT(b) + '</strong></div>' +
      (o.modal ? '' : '<p class="pn-dana">💰 <span>Dana:</span> <b>' + rm(kini) + ' → ' + rm(lepas) + '</b> <span>selepas bulan ini</span></p>');
  }
  function penyata(p, o) {
    var PD = W.MyPolitikPendapatan; if (!PD) { return ''; }
    o = o || {}; var pn = PD.penyata(p), h = '';
    if (!o.tanpaKotak) { h += kotakDana(p, pn); }   // v15.02 (baris 83): bersih & baki dana didahulukan supaya "Jumlah masuk" (kasar) tidak disangka kenaikan dana
    pn.kumpulan.forEach(function (k) {
      if (!k.item.length) { return; }
      h += '<p class="pn-grp">' + k.ikon + ' <span>' + esc(k.nama) + '</span></p>' + k.item.map(function (i) {
        return '<div class="pn-ln' + (i.info ? ' is-info' : '') + '"><span><span>' + esc(i.nama) + '</span>' + (i.nota ? ' <small>' + bh(esc(i.nota)) + '</small>' : '') + '</span><b class="' + (i.info ? '' : i.jumlah > 0 ? 'kw-up' : i.jumlah < 0 ? 'kw-dn' : '') + '">' + (i.info ? rm(Math.abs(i.jumlah)) : i.jumlah ? rmT(i.jumlah) : 'RM 0') + '</b></div>';
      }).join('');
    });
    h += '<div class="kv pn-jum"><span>Jumlah masuk (kasar)</span><b class="kw-up">' + rmT(pn.masuk) + '</b></div><div class="kv pn-jum"><span>Jumlah keluar (kos &amp; potongan)</span><b class="kw-dn">' + rmT(-pn.keluar) + '</b></div>' +
      '<div class="kv pn-jum pn-bersih"><span>Bersih sebulan</span><b class="' + (pn.bersih >= 0 ? 'kw-up' : 'kw-dn') + '">' + rmT(pn.bersih) + '</b></div>';
    if (o.sejarah) {
      var sj = PD.sejarah(p), maks = sj.reduce(function (m, x) { return Math.max(m, Math.abs(x.bersih)); }, 1);
      h += '<p class="pn-grp">📊 <span>12 bulan lepas (sebenar)</span></p>';
      if (!sj.length) { h += '<p class="note">Sejarah direkod mulai bulan depan.</p>'; }
      else {
        h += '<div class="pn-chart" role="img" aria-label="Pendapatan bersih 12 bulan">' + sj.map(function (x) {
          return '<div class="pn-bar' + (x.bersih < 0 ? ' is-rugi' : '') + '" style="height:' + Math.max(4, Math.round(Math.abs(x.bersih) / maks * 100)) + '%" title="' + x.b + '/' + x.t + ': ' + rmT(x.bersih) + '"></div>';
        }).join('') + '</div><div class="pn-paksi">' + sj.map(function (x) { return '<span>' + x.b + '</span>'; }).join('') + '</div>';
        var t = sj.reduce(function (a, x) { a.m += x.masuk; a.k += x.keluar; return a; }, { m: 0, k: 0 }), akhir = sj[sj.length - 1];
        h += kv('Bulan lepas · ' + akhir.b + '/' + akhir.t, rmT(akhir.bersih), akhir.bersih >= 0 ? 'kw-up' : 'kw-dn') + kv('Purata bersih sebulan', rmT(Math.round((t.m - t.k) / sj.length)));
        h += '<p class="note">Sebenar: semua wang masuk dan keluar sepanjang bulan, termasuk kos tindakan. Merah = bulan rugi.</p>';
      }
    }
    return h;
  }
  function sprm(p) {
    var SP = W.MyPolitikSPRM; if (!SP) { return ''; }
    var k = SP.keadaan(p), C = SP.CONFIG, R = C.RISIKO, h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">⚖️ <span>Integriti</span></h2>';   // v14.47: Papan Integriti
    function meter(l, n, bahaya, cls) { return kv(l, n + ' / 100', bahaya ? 'kw-dn' : '') + '<div class="ht-bar"><i class="' + (bahaya ? 'is-bahaya' : cls || '') + '" style="width:' + n + '%"></i></div>'; }
    h += meter('Integriti Parti', k.skorParti, k.skorParti < 30) + meter('Modal Sosial', k.modal, false) + meter('Risiko Etika parti', k.risikoEtika, k.risikoEtika >= 50) +
      meter('<b>Risiko SPRM</b>', k.risiko, k.risiko >= R.audit);
    if (k.sumber.length) { h += '<table class="ht-jadual">' + k.sumber.map(function (s) { return '<tr><td>' + s.ikon + ' <span>' + esc(s.nama) + '</span></td><td class="r">' + s.nilai + '</td></tr>'; }).join('') + '</table>'; }
    h += '<p class="note">' + bh(R.surat + '+ surat permintaan maklumat · ' + R.audit + '+ Audit SPRM · ' + R.ambang + '+ atau ada bukti: siasatan') + '</p>' +
      (k.bukti ? kv('Bukti rasuah', k.bukti + ' · ' + rm(k.nilaiRasuah), 'kw-dn') : '');
    if (k.pilihHalang && k.pilihHalang.length) {   // v16.30 (maklum balas baris 99)
      h += '<div class="ht-tunggu"><b>🗑️ <span>Halang siasatan</span></b><p style="margin:4px 0 0"><span>Jika gagal, anda terus ditahan.</span> <span>Jangkaan penjara ' + k.hukumJika + ' tahun menjadi ' + k.hukumGagal + ' tahun.</span></p></div>' +
        k.pilihHalang.map(function (z) { return baris(z.id === 'musnah' ? '🔥 Musnahkan bukti' : '🕴️ Orang dalam SPRM', rm(z.kos) + ' · ' + z.ap + ' AP · peluang ' + z.peluang + '%' + (z.sebab ? ' · ' + z.sebab : ''), btn('halang', z.id, 'Cuba', !z.sebab, 'ht-btn--jual')); }).join('');
    }
    h += '<details class="pg-det"' + (k.risiko >= R.surat ? ' open' : '') + '><summary><span>📉 Cara menurunkan Risiko SPRM</span></summary>' + kv('Setiap bulan, dengan sendiri', '<span data-i18n-skip>−' + R.susut + '</span>') + kv('Beri kerjasama kepada surat SPRM', '<span data-i18n-skip>−' + Math.abs(C.SURAT.kerjasama) + '</span>') + kv('Kerjasama penuh dalam Audit SPRM', '<span data-i18n-skip>−' + Math.abs(C.AUDIT.kerjasama) + '</span>') + kv('Pulangkan dana rizab', '<span data-i18n-skip>−20</span>') + '<p class="note">Tiada siasatan jika Risiko SPRM bawah 20, walaupun ada bukti. Bukti dana rizab hanya hilang selepas wang dipulangkan.</p><p class="note">Projek negeri melalui tender terbuka tidak menambah Risiko SPRM. Rundingan terus menambahnya jika audit menemui masalah.</p></details>';   // v16.77 (baris 242)
    if (k.surat) { h += '<div class="ht-tunggu"><b>✉️ <span>Surat permintaan maklumat SPRM</span></b><p style="margin:4px 0 0"><span>Jawab bulan ini.</span></p></div>' +
      baris('🤝 Beri kerjasama', C.SURAT.ap + ' AP · Risiko SPRM ' + C.SURAT.kerjasama, btn('surat', 'kerjasama', 'Pilih', (Number(p.ap) || 0) >= C.SURAT.ap)) + baris('⏳ Lewatkan', 'Risiko SPRM +' + C.SURAT.lewat, btn('surat', 'lewat', 'Pilih', true, 'ht-btn--jual')); }
    if (k.audit) { h += '<div class="ht-tunggu"><b>🟠 <span>Audit SPRM sedang berjalan</span></b><p style="margin:4px 0 0">' + bh('Cukai dielak + denda ' + rm(k.audit.cukai) + ' · yuran audit ' + rm(k.audit.yuran)) + '</p></div>' +
      baris('⚖️ Kerjasama penuh', 'Bayaran audit ' + rm(k.audit.jumlah) + ' · Risiko SPRM ' + C.AUDIT.kerjasama + ' · Integriti Parti +' + C.AUDIT.skor + ' · tiada audit ' + R.tenang + ' bulan', btn('audit', 'kerjasama', 'Pilih')) +
      baris('🙅 Enggan bekerjasama', 'Risiko SPRM +' + C.AUDIT.enggan + ' · Reputasi ' + C.AUDIT.reputasi, btn('audit', 'enggan', 'Pilih', true, 'ht-btn--jual')); }
    var ST_ = { baik: 'Baik', digantung: 'Digantung', dilarang: 'Dilarang bertanding', dipecat: 'Dipecat' };
    h += '<h3 class="mof-h">📋 <span>Status</span></h3>' + kv('Lembaga Disiplin parti', esc(ST_[k.statusParti] || k.statusParti) + (k.siasatanParti ? ' · <span>aduan disiasat</span>' : ''), k.statusParti !== 'baik' ? 'kw-dn' : '') +
      kv('Kes mahkamah', W.MyPolitikSPRM.keadaanRayu(p) ? '<span>Sedang dirayu</span>' : k.kes ? '<span>Ada</span>' : (k.penjara ? '<span>Dipenjara</span>' : '<span>Tiada</span>'), k.kes || k.penjara ? 'kw-dn' : '') + kv('Tempoh tenang audit', k.tenang ? k.tenang + ' <span>bulan</span>' : '—');
    if (k.hilangLayak) { h += '<div class="ht-tunggu"><b>⛔ <span>' + esc(k.hilangLayak) + '</span></b></div>'; }
    if (W.MyPolitikSPRM.keadaanRayu(p)) { h += rayuanUI(p, W.MyPolitikSPRM.keadaanRayu(p), C); if (!k.penjara) { return h + '<p class="note">Kerusi dan jawatan kekal sehingga rayuan terakhir. Anda tidak boleh bertanding selagi sabitan belum dibatalkan.</p></section>'; } }
    if (k.penjara) {
      var P = C.PENJARA;
      h += '<div class="ht-tunggu"><b>🔒 <span>Dipenjara</span> · <span>' + k.penjara.tahun + ' tahun</span> · <span>bebas</span> ' + esc(k.bebasLabel) + '</b><p style="margin:4px 0 0"><span>Baki hukuman</span> <b>' + k.bakiBulan + '</b> <span>bulan</span></p></div>' +
        (k.penjara.rayuan ? '' : baris('📜 Rayuan', rm(P.rayuan.kos) + ' · peluang ' + Math.round(P.rayuan.peluang * 100) + '% · sekali', btn('rayuan', null, 'Failkan', true))) +
        baris('👑 Pengampunan', k.ampunSebab || ('Peluang ' + k.peluangAmpun + '% · sekali setahun'), btn('ampun', null, 'Mohon', !k.ampunSebab)) +
        baris('✍️ Memoir penjara', 'Reputasi +' + P.memoir.reputasi + ' · Sokongan Akar Umbi +' + P.memoir.akar + ' · sekali', btn('memoir', null, 'Tulis', !k.penjara.memoir));
      return h + (W.MyPolitikSPRM.keadaanRayu(p) ? '<p class="note">Tiada AP semasa dipenjara. Kerusi kekal sehingga rayuan terakhir. Jawatan parti digantung dan jawatan kerajaan dilepaskan.</p></section>' : '<p class="note">Teruskan bulan untuk menjalani hukuman. Tiada AP, elaun atau jawatan kerajaan semasa dipenjara.</p></section>');
    }
    if (k.tawaran) {
      var T = C.TAWARAN; h += '<div class="ht-tunggu"><b>' + k.tawaran.ikon + ' <span>' + esc(k.tawaran.nama) + '</span></b><p style="margin:4px 0 0"><span>Tawaran</span> <b>' + rm(k.tawaran.nilai) + '</b> · <span>jawab bulan ini</span></p></div>' +
        baris('🙅 Tolak', 'Integriti Parti +' + T.tolak, btn('tawaran', 'tolak', 'Pilih')) +
        baris('💰 Terima', 'Tunai +' + rm(k.tawaran.nilai) + ' · Risiko Siasatan +' + T.risiko + ' · bukti tersimpan', btn('tawaran', 'terima', 'Pilih', true, 'ht-btn--jual')) +
        baris('🚨 Lapor kepada SPRM', 'Integriti Parti +' + T.lapor.skor + ' · Reputasi +' + T.lapor.reputasi + ' · Penentang +' + T.lapor.penentang, btn('tawaran', 'lapor', 'Pilih'));
    }
    var pc = W.MyPolitikSPRM.punca(p); if (pc.length) { h += '<p class="note"><b>Naik setiap bulan kerana</b>: ' + pc.map(function (z) { return '<span>' + esc(z.nama) + '</span>' + (z.n ? ' <b data-i18n-skip>+' + z.n + '</b>' : ''); }).join(' · ') + '</p>'; }
    if (W.MyPolitikSPRM.bercuti(p)) { h += '<div class="ht-tunggu"><b>⏸️ <span>Bercuti daripada tugas</span></b><p style="margin:4px 0 0"><span>Jawatan parti dan kerajaan kekal sehingga keputusan mahkamah.</span> <b data-i18n-skip>−' + C.CUTI_AP + ' AP</b> <span>sebulan</span></p></div>'; }
    var TAHAP = [['siasat', '1️⃣ Siasatan dibuka'], ['reman', '2️⃣ Ditahan reman'], ['dakwa', '3️⃣ Didakwa di mahkamah'], ['bicara', '4️⃣ Perbicaraan'], ['keputusan', '5️⃣ Keputusan']], kini = k.kes ? k.kes.tahap : '';
    h += '<h3 class="mof-h">⚖️ <span>Kes</span></h3><table class="ht-jadual">' + TAHAP.map(function (t) { return '<tr' + (t[0] === kini ? ' class="kw-tip"' : '') + '><td>' + t[1].split(' ')[0] + ' <span>' + t[1].slice(t[1].indexOf(' ') + 1) + '</span></td><td class="r">' + (t[0] === kini ? '◀' : '') + '</td></tr>'; }).join('') + '</table>';
    if (!k.kes) { h += '<p class="note">' + bh('Tiada kes · Risiko ' + C.RISIKO.ambang + '+ boleh membuka siasatan') + '</p>'; }
    if (k.kes && k.kes.tahap === 'dakwa') {
      h += '<div class="ht-tunggu"><b>⚖️ <span>Pilih pembelaan</span></b><p style="margin:4px 0 6px"><span>Tanpa pilihan, perbicaraan bermula bulan depan dengan peguam bela percuma.</span></p>' +
        C.BELA.map(function (b) { return '<label class="kw-pil"><input type="radio" name="kw-bela" value="' + b.id + '"' + (b.id === 'bicara' ? ' checked' : '') + '> <span>' + esc(b.nama) + '</span>' + (b.akar ? ' <small>' + bh('Akar Umbi +' + b.akar + ' · Reputasi ' + b.reputasi) + '</small>' : '') + '</label>'; }).join('') +
        '<p style="margin:6px 0 2px"><b><span>Peguam</span></b></p>' + C.PEGUAM.map(function (g) { return '<label class="kw-pil"><input type="radio" name="kw-peguam" value="' + g.id + '"' + (g.id === 'tiada' ? ' checked' : '') + '> <span>' + esc(g.nama) + '</span> <small>' + (g.kos ? rm(g.kos) + ' · ' : '') + '+' + Math.round(g.bonus * 100) + '%</small></label>'; }).join('') +
        btn('bela', null, 'Sahkan pembelaan') + '</div>';
    }
    if (k.kes && k.kes.tahap === 'bicara') { h += '<p class="note">' + bh('Perbicaraan · keputusan ' + k.tbLabel(k.kes.tamat) + (k.kes.bela === 'tawar' ? '' : ' · peluang bebas ' + k.peluangBebas + '%')) + '</p>'; }
    return h + '<p class="note">Bersalah dengan penjara: kerusi dilucutkan dan hilang kelayakan bertanding ' + C.HUKUM.layak + ' tahun selepas bebas (Perkara 48). Simulasi, bukan prosedur sebenar.</p></section>';
  }
  /* ---------- v16.94 (baris 333): ⚖️ rayuan ---------- */
  var ra = 'lemah', rg = 'tiada';
  function pilR(a, id, ikon, nama, ket, kanan, on) { return '<button type="button" class="pdk-o" data-kw="' + a + '" data-id="' + id + '" aria-pressed="' + on + '"' + (on ? ' style="background:var(--pilih,#FFF1A8);color:var(--pilih-t,#111)"' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + esc(nama) + '</b>' + (ket ? '<small' + (on ? ' style="color:inherit"' : '') + '>' + ket + '</small>' : '') + '</span><em data-i18n-skip style="white-space:nowrap;font-style:normal;margin-left:auto">' + kanan + '</em></button>'; }
  function rayuanUI(p, y, C) {
    var R = C.RAYU, h = '<h3 class="mof-h">⚖️ <span>' + esc(y.nama) + '</span></h3>' + kv('Hukuman Mahkamah Tinggi', '<span>' + y.tahun + ' tahun</span>') + kv('Kos rayuan', rm(y.kos));
    if (y.tahap === 'pilih') {
      if (y.izin) { h += kv('Peluang kebenaran merayu', '<span data-i18n-skip>' + y.izin(rg) + '%</span>'); }
      h += '<p class="note">Pilih satu alasan. Dua daripada tiga hakim mesti bersetuju.</p>' + Object.keys(R.alasan).map(function (a) { var z = R.alasan[a]; return pilR('rayu-a', a, z.ikon, z.nama, '<span>' + esc(z.ket) + '</span>', y.peluang(a, rg) + '%', ra === a); }).join('') +
        '<p class="note"><b>Peguam</b></p>' + C.PEGUAM.map(function (g) { return pilR('rayu-g', g.id, '👤', g.nama, '', g.kos ? rm(g.kos) : 'RM 0', rg === g.id); }).join('');
      var sb = y.semak(rg), kos = y.kos + C.PEGUAM.filter(function (g) { return g.id === rg; })[0].kos;
      return h + baris('📜 Failkan rayuan', sb || ('Jumlah kos ' + rm(kos)), btn('rayu-fail', null, 'Failkan', !sb)) + baris('🔒 Terima hukuman', 'Penjara bermula sekarang. Kerusi dan jawatan dilucutkan.', btn('rayu-terima', null, 'Terima', true, 'ht-btn--jual'));
    }
    h += kv('Alasan', '<span>' + esc((R.alasan[y.alasan] || {}).nama || '') + '</span>') + kv('Keputusan dijangka', esc(y.siap)) + kv('Hukuman', '<span>' + (y.bebas ? 'Ditangguhkan dengan jaminan' : y.penjara ? 'Sedang dijalani' : 'Bermula bulan depan') + '</span>', y.bebas ? '' : 'kw-dn');
    if (!y.bebas && !y.penjara) { h += baris('⏸️ Mohon tangguh hukuman', y.tangguh || ('Peluang ' + Math.round(R.tangguh.asas * 100) + '% · jaminan ' + rm(R.tangguh.jaminan)), btn('rayu-tangguh', null, 'Mohon', !y.tangguh)); }
    return h;
  }
  /** Dipanggil oleh harta-ui.js panel(): aset = kandungan tab Harta sedia ada. */
  function bungkus(p, aset) {
    try {
      var k = KW.keadaan(p); k.p = p; k.idx = (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1);
      var SPk = W.MyPolitikSPRM ? W.MyPolitikSPRM.keadaan(p) : null;
      var LBL = { aset: '🏠 Aset', bank: '🏦 Bank', saham: '📈 Saham', pendapatan: '💼 Pendapatan' }, bil = { saham: k.tip ? 1 : 0, sprm: SPk ? (SPk.tawaran ? 1 : 0) + (SPk.surat ? 1 : 0) + (SPk.audit ? 1 : 0) + (SPk.kes && SPk.kes.tahap === 'dakwa' ? 1 : 0) + (SPk.penjara ? 1 : 0) : 0 };
      if (SPk) { LBL.sprm = '⚖️ Integriti'; }
      var h = '<div class="tn-seg kw-seg" role="tablist" aria-label="Harta">' + Object.keys(LBL).map(function (id) {
        return '<button type="button" role="tab" class="tn-seg__b' + (id === tab ? ' is-on' : '') + '" aria-selected="' + (id === tab) + '" data-kw="tab" data-id="' + id + '">' + LBL[id] + (bil[id] ? '<i>' + bil[id] + '</i>' : '') + '</button>';
      }).join('') + '</div><div class="kw-isi">';
      return h + (tab === 'bank' ? bank(k) : tab === 'saham' ? saham(k) : tab === 'pendapatan' ? pendapatan(k) + (W.NusaKerjaTambahanUI ? W.NusaKerjaTambahanUI.kad(p) : '') : tab === 'sprm' ? sprm(p) + (W.NusaBersihUI ? W.NusaBersihUI.kad(p) : '') : aset) + '</div>';
    } catch (e) { return aset; }
  }
  W.document.addEventListener('change', function (ev) {   // v16.78 (baris 315)
    var t = ev.target; if (!t || !t.hasAttribute || !t.hasAttribute('data-kw-lot')) { return; } var n = Math.floor(Number(t.value)); if (n >= 1) { lotBeli = Math.min(1000000, n); } var Uk = W.NusaUI || {}; if (Uk.render) { Uk.render(); }
  });
  W.document.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-kw]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-kw'), id = b.getAttribute('data-id'), r = null, f = b.closest('.kw-borang'), n = f ? nombor(f.querySelector('.kw-n').value) : 0;
    if (a === 'tab') { tab = id; }
    else if (a === 'simpan') { r = KW.simpanWang(n); } else if (a === 'keluar') { r = KW.keluarWang(n); } else if (a === 'keluar-semua') { r = KW.keluarWang(Math.floor(KW.keadaan(W.MyPolitikSave.loadPlayer()).bank.simpanan)); } else if (a === 'tetap') { r = KW.bukaTetap(n); } else if (a === 'keluar-tetap') { r = KW.keluarTetap(); }
    else if (a === 'pinjam') { r = KW.pinjam(n); } else if (a === 'lunas') { r = KW.bayarPinjaman(); }
    else if (a === 'beli') { var kB = KW.keadaan(W.MyPolitikSave.loadPlayer()), xB = kB.kaunter.filter(function (z) { return z.id === id; })[0]; r = KW.beliSaham(id, lotBeli === 'maks' && xB ? lotMaks(kB, xB) : lotBeli); } else if (a === 'lot') { lotBeli = id === 'maks' ? id : Number(id); } else if (a === 'jual') { r = KW.jualSaham(id, lotBeli === 'maks' ? 'semua' : Math.min(lotBeli, Math.floor((KW.getKW(W.MyPolitikSave.loadPlayer()).saham.pegang[id] || 0) / KW.CONFIG.SAHAM.lot))); } else if (a === 'jual-semua') { r = KW.jualSaham(id, 'semua'); }
    else if (a === 'halang') { var Uh = W.NusaUI || {}, kh = W.MyPolitikSPRM.keadaan(W.MyPolitikSave.loadPlayer()); if (Uh.modal && !(await Uh.modal({ tajuk: '⚠️ Teruskan?', isi: '<p><span>Jika gagal, anda ditahan dan boleh dipenjara ' + kh.hukumGagal + ' tahun.</span></p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }))) { return; } r = W.MyPolitikSPRM.halang(id); }
    else if (a === 'tawaran') { r = W.MyPolitikSPRM.jawabTawaran(id); } else if (a === 'surat') { r = W.MyPolitikSPRM.jawabSurat(id); } else if (a === 'audit') { r = W.MyPolitikSPRM.jawabAudit(id); } else if (a === 'rayuan') { r = W.MyPolitikSPRM.rayuan(); } else if (a === 'ampun') { r = W.MyPolitikSPRM.pengampunan(); } else if (a === 'memoir') { r = W.MyPolitikSPRM.memoir(); }
    else if (a === 'rayu-a') { ra = id; } else if (a === 'rayu-g') { rg = id; }
    else if (/^rayu-/.test(a)) {
      if (a === 'rayu-terima') { var Ut = W.NusaUI || {}; if (Ut.modal && !(await Ut.modal({ tajuk: '🔒 Terima hukuman?', isi: '<p>Kerusi, jawatan kerajaan dan keahlian parti akan hilang. Keputusan ini tidak boleh ditarik balik.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Terima', nilai: true, kelas: 'btn--gold' }] }))) { return; } }
      r = a === 'rayu-fail' ? W.MyPolitikSPRM.failRayu(ra, rg) : a === 'rayu-tangguh' ? W.MyPolitikSPRM.mohonTangguh() : W.MyPolitikSPRM.laksana(); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); }
    }
    else if (a === 'bela') { var bl = W.document.querySelector('input[name=kw-bela]:checked'), pg = W.document.querySelector('input[name=kw-peguam]:checked'); r = W.MyPolitikSPRM.pilihBela(bl ? bl.value : 'bicara', pg ? pg.value : 'tiada'); }
    else if (a === 'ceramah') { r = KW.ceramah(); } else if (a === 'buku') { r = KW.tulisBuku(); } else if (a === 'togol') { r = KW.togol(id); }
    if (r && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (UI().render) { UI().render(); }
  });
  W.NusaKewangan_UI = { bungkus: bungkus, penyata: penyata, kotakDana: function (p, o) { return W.MyPolitikPendapatan ? kotakDana(p, W.MyPolitikPendapatan.penyata(p), o) : ''; }, tab: function (t) { if (t) { tab = t; } return tab; } };
})(typeof window !== 'undefined' ? window : globalThis);
/* js/harta-ui.js */
;/* ==========================================================================
   Nusa Politik — js/harta-ui.js   (v8.13)
   Tab "💰 Harta": kekayaan, katalog aset (beli / jual), kurungan cukai dan Pengisytiharan Harta SPRM (modal wajib).
   Bergantung pada js/harta.js, js/save.js dan W.NusaUI (modal, toast, render, esc, fmt) daripada js/app.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var H = W.MyPolitikHarta, S = W.MyPolitikSave;
  if (!H || !S) { return; }
  var sibuk = false, kat0 = '';

  function U() { return W.NusaUI; }
  function esc(s) { return U() ? U().esc(s) : String(s); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }

  function pasangGaya() {
    if (!W.document || W.document.getElementById('ht-gaya')) { return; }
    var g = W.document.createElement('style'); g.id = 'ht-gaya';
    g.textContent =
      '.ht-aset{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 14px;margin-top:10px;border:1px solid var(--border,#2E333F);border-radius:12px;background:var(--bg-elev-1,#161922)}' +
      '.ht-aset.is-milik{border-color:var(--gold,#F2B705)}.ht-aset b{display:block}.ht-aset small{display:block;color:var(--text-muted,#A3A9B8)}' +
      '.ht-btn{min-height:40px;padding:6px 14px;border-radius:10px;border:1px solid var(--gold,#F2B705);background:var(--gold,#F2B705);color:#111;font:700 .85rem inherit;font-family:inherit;cursor:pointer}' +
      '.ht-btn--jual{background:transparent;color:var(--text)}[data-ht-amanah] .pd3-o.is-on{background:var(--pilih,#FFF1A8);color:var(--pilih-t,#111)}.ht-btn:disabled{opacity:.45;cursor:not-allowed}' +
      '.ht-tunggu{border:2px solid var(--gold,#F2B705);border-radius:12px;padding:12px 14px;margin-top:10px;background:rgba(242,183,5,.1)}' +
      '.ht-jadual{width:100%;border-collapse:collapse;font-size:.82rem}.ht-jadual th,.ht-jadual td{text-align:left;padding:4px 6px;border-bottom:1px solid var(--border,#2E333F)}.ht-jadual td.r,.ht-jadual th.r{text-align:right}' +
      '.ht-bar{height:7px;background:var(--bg-elev-3,#262A34);border-radius:9px;overflow:hidden;margin-top:4px}.ht-bar i{display:block;height:100%;background:var(--gold,#F2B705)}.ht-bar i.is-bahaya{background:#FF5468}';
    W.document.head.appendChild(g);
  }

  function kv(l, n) { return '<div class="kv"><span>' + l + '</span><b>' + n + '</b></div>'; }

  /** v17.05: peristiwa aset, gaya hidup pemimpin, pemegang amanah. */
  function tambahan(p) {
    var x = H.acara(p), g = H.gaya(p), k = H.konflik(p), h = '';
    if (x) { h += '<section class="card" data-ht-acara><h3 class="card__title" style="margin:0 0 4px">' + x.ikon + ' <span><span>' + esc(x.aset.nama) + '</span>: <span>' + esc(x.tajuk) + '</span></span></h3><p>' + esc(x.isi) + '</p>' + x.pilih.map(function (z) { return '<button type="button" class="pd3-o" data-act="harta-acara" data-id="' + z.id + '"' + (z.boleh ? '' : ' disabled') + '><i aria-hidden="true">' + z.ikon + '</i><span><b>' + z.nama + '</b><small>' + z.kesan + '</small></span>' + (z.kos ? '<em data-i18n-skip>' + rm(z.kos) + '</em>' : '') + '</button>'; }).join('') + '</section>'; }
    if (g.n >= 3) { h += '<section class="card" data-ht-gaya><h3 class="card__title" style="margin:0 0 4px">📰 <span>Gaya hidup pemimpin</span></h3>' + kv('Perhatian rakyat', g.nilai + '%') + '<div class="ht-bar"><i class="' + (g.tinggi ? 'is-bahaya' : '') + '" style="width:' + g.nilai + '%"></i></div>' + kv('Aset mewah dimiliki', g.n) + '<p class="note">' + (g.kena ? (g.kerajaan ? 'Populariti kerajaan −1 sebulan.' : 'Reputasi −1 setiap tiga bulan.') : 'Jika anda wakil rakyat atau menteri, 4 aset mewah ke atas menjejaskan sokongan.') + '</p></section>'; }
    if (k.ada || k.amanah) { h += '<section class="card" data-ht-amanah><h3 class="card__title" style="margin:0 0 4px">⚖️ <span>Perniagaan dan jawatan kerajaan</span></h3><button type="button" class="pd3-o' + (k.amanah ? ' is-on' : '') + '" data-act="harta-amanah" data-id="ya" aria-pressed="' + k.amanah + '"><i aria-hidden="true">📜</i><span><b>Serah kepada pemegang amanah</b><small>Tiada konflik kepentingan · pendapatan −20%</small></span></button><button type="button" class="pd3-o' + (k.amanah ? '' : ' is-on') + '" data-act="harta-amanah" data-id="tidak" aria-pressed="' + !k.amanah + '"><i aria-hidden="true">🙈</i><span><b>Urus sendiri</b><small>Risiko SPRM +2 sebulan</small></span></button></section>'; }
    return h;
  }
  /** Kandungan panel tab Harta. */
  function panel(p) {
    pasangGaya();
    var r = H.ringkasan(p), kat = H.katalog(p), h = '';
    h += '<section class="card"><h2 class="card__title" style="margin:0 0 4px">💰 Harta &amp; Aset Peribadi</h2><p class="note">Simulasi: tidak mewakili peraturan cukai atau SPRM sebenar.</p>' +
      kv('Tunai', rm(r.tunai)) + kv('Nilai aset', rm(r.nilaiAset)) + (r.kewangan ? kv('Bank dan saham (bersih pinjaman)', rm(r.kewangan)) : '') + kv('Kekayaan bersih', rm(r.bersih)) +
      kv('Kadar cukai (kurungan)', Math.round(r.kadar * 100) + '%') + kv('Cukai terkumpul', rm(r.cukaiTerkumpul + r.tertunggak)) +
      kv('Kesan pasif sebulan', (r.pasif.ip ? '+' + NusaIP(r.pasif.ip) + ' IP' : '') + (r.pasif.ip && r.pasif.stress ? ', ' : '') + (r.pasif.stress ? 'Stress -' + r.pasif.stress : '') + (!r.pasif.ip && !r.pasif.stress ? 'tiada' : '')) +
      kv('Sewa hartanah sebulan', rm(r.pasif.sewa)) + (r.pasif.niaga ? kv('Perniagaan sebulan (anggaran)', rm(r.pasif.niaga)) : '') +
      kv('Kos penyelenggaraan sebulan', rm(r.pasif.kos)) +
      kv('Peluang krisis politik', r.pasif.imej ? Math.round((1 - r.pasif.imej) * 100) + '% daripada asas' : '100% asas') +
      (W.MyPolitikSPRM ? kv('Risiko SPRM (Harta › ⚖️ Integriti)', W.MyPolitikSPRM.risiko(p) + ' / 100') : '') +   // v14.47: meter tunggal
      kv('Pengisytiharan seterusnya', r.menunggu ? 'menunggu jawapan' : 'dalam ' + r.bulanBaki + ' bulan');
    if (r.menunggu) {
      h += '<div class="ht-tunggu" role="alert"><b>📋 Pengisytiharan Harta SPRM wajib</b><p style="margin:4px 0 8px">' + (r.menunggu.sebab === 'kerajaan' ? 'Anda dilantik ke jawatan kerajaan.' : 'Tiba masa pengisytiharan tahunan.') +
        ' Bulan tidak boleh dimajukan sehingga anda menjawab.</p><button type="button" class="ht-btn" data-act="harta-isytihar">Buat Pengisytiharan</button></div>';
    }
    h += '</section>' + tambahan(p) + '<section class="card"><h3 class="card__title" style="margin:0 0 4px">Katalog aset</h3>';
    h += '<div class="tn-seg" role="tablist" aria-label="Kategori aset" style="flex-wrap:wrap">' + H.KATEGORI.map(function (z) { var n = kat.filter(function (a) { return a.jenis === z[0] && a.milik; }).length, on = z[0] === (kat0 || 'hartanah'); return '<button type="button" role="tab" class="tn-seg__b' + (on ? ' is-on' : '') + '" aria-selected="' + on + '" data-act="harta-kat" data-id="' + z[0] + '">' + z[1] + ' <span>' + z[2] + '</span>' + (n ? '<i data-i18n-skip>' + n + '</i>' : '') + '</button>'; }).join('') + '</div>';
    kat.forEach(function (a) {
      if ((a.naikDari && !a.milik && !a.naik) || a.jenis !== (kat0 || 'hartanah')) { return; }
      h += '<div class="ht-aset' + (a.milik ? ' is-milik' : '') + '"><div><b>' + a.ikon + ' ' + '<span>' + esc(a.nama) + '</span> · <span data-i18n-skip>' + rm(a.milik ? a.nilai : a.harga) + '</span></b>' + (a.milik && a.nilai !== a.harga ? '<small>' + (a.nilai > a.harga ? '📈 <span>Nilai naik</span> ' : '📉 <span>Nilai turun</span> ') + '<span data-i18n-skip>' + Math.abs(Math.round((a.nilai / a.harga - 1) * 100)) + '%</span></small>' : '') + (a.pend ? '<small><span>Pendapatan sebulan</span> <span data-i18n-skip>' + rm(a.pend[0] * (a.cawangan ? 2 : 1)) + ' – ' + rm(a.pend[1] * (a.cawangan ? 2 : 1)) + '</span></small>' : '') + (a.musim ? '<small><span>Musim buah</span> <span data-i18n-skip>+' + rm(a.musim.myr) + '</span></small>' : '') + (a.belia ? '<small><span>Belia</span> <span data-i18n-skip>+' + a.belia + '</span></small>' : '') + (a.mewah ? '<small>✨ <span>Aset mewah: menarik perhatian rakyat</span></small>' : '') + '<small>' + esc(a.huraian) + '</small>' + (a.sewa ? '<small>Sewa ' + rm(a.sewa) + ' sebulan · bersih +' + rm(a.sewa - a.kos) + ' sebulan</small>' : '') + (a.kos ? '<small>Penyelenggaraan ' + rm(a.kos) + ' sebulan' + (a.milik ? ' · jual ' + rm(a.jual) : '') + '</small>' : a.milik ? '<small><span>Harga jual</span> <span data-i18n-skip>' + rm(a.jual) + '</span></small>' : '') +
        (!a.milik && a.sebab ? '<small>' + esc(a.sebab) + '</small>' : '') + (a.naik ? '<small>Naik taraf: bayar beza ' + rm(a.beza) + ' (aset lama diganti).</small>' + (a.naikSebab ? '<small>' + esc(a.naikSebab) + '</small>' : '') : '') + '</div>' +
        (a.milik ? '<button type="button" class="ht-btn ht-btn--jual" data-act="harta-jual" data-id="' + a.id + '">Jual</button>' : a.naik ? '<button type="button" class="ht-btn" data-act="harta-naik" data-id="' + a.id + '"' + (a.bolehNaik ? '' : ' disabled') + '>Naik taraf</button>' : '<button type="button" class="ht-btn" data-act="harta-beli" data-id="' + a.id + '"' + (a.boleh ? '' : ' disabled') + '>Beli</button>') + '</div>';
    });
    h += '</section><section class="card"><h3 class="card__title" style="margin:0 0 4px">Kurungan cukai (kekayaan bersih, tahunan)</h3><table class="ht-jadual"><tr><th>Kekayaan bersih</th><th class="r">Kadar marginal</th></tr>';
    H.KURUNGAN.forEach(function (k) {
      h += '<tr><td>' + (k.dari === 0 ? 'Hingga ' + rm(k.hingga) : k.hingga > 1e12 ? 'Melebihi ' + rm(k.dari) : rm(k.dari + 1) + ' hingga ' + rm(k.hingga)) + '</td><td class="r">' + Math.round(k.kadar * 100) + '%</td></tr>';
    });
    h += '</table><p class="note" style="margin-top:8px">Cukai dikumpul 1/12 setiap bulan dan dilunaskan semasa pengisytiharan.</p></section>';
    return W.NusaKewangan_UI ? W.NusaKewangan_UI.bungkus(p, h) : h;   // v14.39: sub-tab Aset / Bank / Saham / Pendapatan
  }

  function opsi(o) {
    return '<li><button type="button" class="acara__opsi' + (o.id === 'telus' ? ' is-utama' : '') + '" data-pilih="' + o.id + '"><b>' + esc(o.label) + '</b><small class="acara__kesan">' + esc(o.ringkas) + '</small></button></li>';
  }

  /** Modal wajib Pengisytiharan Harta SPRM. Pulang true jika dijawab. */
  async function isytihar() {
    var u = U(); if (!u || !u.modal || sibuk) { return false; }
    var p = S.loadPlayer(), m = p && H.menunggu(p); if (!m) { return false; }
    sibuk = true;
    try {
      for (var cuba = 0; cuba < 3; cuba++) {
        p = S.loadPlayer(); if (!H.menunggu(p)) { return true; }
        var r = H.ringkasan(p), ops = H.pilihanDeklarasi(p);
        var id = await u.modal({ tajuk: '📋 Pengisytiharan Harta SPRM',
          isi: '<p>' + (m.sebab === 'kerajaan' ? 'Anda dilantik ke jawatan kerajaan. ' : 'Tiba masa pengisytiharan tahunan. ') + 'Pengisytiharan ini wajib.</p>' +
            '<p class="note" style="font-size:.82rem">Kekayaan bersih anda ' + rm(r.bersih) + ' (tunai ' + rm(r.tunai) + ' dan aset ' + rm(r.nilaiAset) + '). Cukai terkumpul ' + rm(r.cukaiTerkumpul + r.tertunggak) + '.</p><ul class="acara__pil">' + ops.map(opsi).join('') + '</ul>', butang: [] });
        if (!id) { continue; }
        var res = H.isytihar(id);
        u.toast(res.ok ? res.mesej : res.ralat, res.ok ? 'ok' : 'ralat');
        if (u.render) { u.render(); }
        if (res.ok) { return true; }
      }
      return false;
    } finally { sibuk = false; }
  }

  function aksi(act, el) {
    var id = el && el.getAttribute ? el.getAttribute('data-id') : null, u = U(), r;
    if (act === 'harta-kat') { kat0 = id; if (u && u.render) { u.render(); } return; }
    if (act === 'harta-acara') { r = H.jawabAcara(id); } else if (act === 'harta-amanah') { r = H.tukarAmanah(id === 'ya'); }
    else if (act === 'harta-beli') { r = H.beli(id); }
    else if (act === 'harta-jual') { r = H.jual(id); }
    else if (act === 'harta-naik') { r = H.naikTaraf(id); }
    else if (act === 'harta-isytihar') { isytihar(); return; }
    if (r) { if (u) { u.toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); if (u.render) { u.render(); } } }
  }

  /** Dipanggil selepas setiap bulan / semasa memuatkan halaman: buka pengisytiharan yang menunggu. */
  async function selepasBulan() { return isytihar(); }

  W.NusaHarta_UI = { panel: panel, isytihar: isytihar, aksi: aksi, selepasBulan: selepasBulan };
})(typeof window !== 'undefined' ? window : globalThis);
/* js/media.js */
;/* ==========================================================================
   Nusa Politik — js/media.js   (v7.59)
   Jentera Media Digital & Komunikasi Awam (Digital Communications Engine).
     1. digitalFleetManagement: Skuad Penerangan Digital. Pemain memperuntukkan Dana (MYR) pada tiga peringkat
        (Asas / Sederhana / Besar) bagi tiga tugas:
          - naratif    : Persetujuan Naratif / Penjelasan Isu   -> kurangkan Persepsi Negatif secara berfakta
          - infografik : Kempen Infografik & Pencapaian Parti   -> naikkan Sokongan Belia
          - komuniti   : Gelombang Komuniti Digital (musim PRU) -> kesedaran manifesto + sokongan pengundi semasa kempen
     2. pressConferenceMiniGame: Sidang Media Rasmi / Temu Bual TV / Siaran Langsung Dalam Talian muncul secara rawak.
        3 soalan wartawan; setiap soalan dijawab dengan
          - 'berfakta' : Berfakta & Diplomatis -> +IP, +Integriti Parti (lebih berkesan untuk soalan teknikal)
          - 'populis'  : Populis & Lantang     -> +IP besar, akar umbi naik drastik, +Stress; berisiko serang balas / perdebatan terbuka
   v14.51 (audit media, mockup dipersetujui): Imej Awam = 100 - Persepsi Negatif (dipapar sebagai meter positif); Imej dan Sokongan Belia
     kini mempengaruhi sokongan permulaan kempen PRU / PRK (bonusKempen); satu kitaran berita sebulan (bolehBerita / tandaBerita): sidang media,
     krisis tular, acara media kabinet, acara Fitnah dan serangan Pemfitnah berkongsi satu slot krisis sebulan. Kesedaran Manifesto tidak lagi dipapar.
   State: p.media = { persepsi, belia, kesedaran, terakhir:{tugas:idx}, sidang, sidangTerakhir, berita, sejarah }.
   Disambung ke: Integriti (MyPolitikIntegriti.ubahSkor), Stress (MyPolitikStres.laras), PRU (a.voterSupport semasa kempen), Etika.
   ANDAIAN: 'Dana' ialah p.myr (Dana pemain). Semua angka ialah penyeimbang simulasi, bukan data sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikMedia = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var rngLalai = null;
  function rng(o, p) { return (o && o.rng) || rngLalai || S().rngBerbenih(String(p && p.id) + '|' + (p && p.tahun) + '|' + (p && p.bulan) + '|media'); }

  var CONFIG = {
    PERSEPSI_AWAL: 35, BELIA_AWAL: 40, KESEDARAN_AWAL: 20,
    PERUNTUKAN: {
      asas:      { nama: 'Asas',      kos: 1000, k: 0.6 },
      sederhana: { nama: 'Sederhana', kos: 2500, k: 1.0 },
      besar:     { nama: 'Besar',     kos: 5000, k: 1.6 }
    },
    TUGAS: {
      naratif:    { nama: 'Persetujuan Naratif / Penjelasan Isu', ikon: '📰', jeda: 2, persepsi: -18, reputasi: 2, ip: 2,
                    huraian: 'Atur kenyataan media rasmi untuk menangkis persepsi negatif secara berfakta.' },
      infografik: { nama: 'Kempen Infografik & Pencapaian Parti', ikon: '📊', jeda: 2, belia: 12, akarUmbi: 2, ip: 3,
                    huraian: 'Sebarkan kejayaan dasar parti untuk menambah sokongan pengundi muda.' },
      komuniti:   { nama: 'Gelombang Komuniti Digital', ikon: '🌐', jeda: 1, kesedaran: 15, belia: 4, undi: 5, akarUmbi: 1, musim: true,
                    huraian: 'Tingkatkan kesedaran awam tentang manifesto parti semasa musim pilihan raya.' }
    },
    KREDIBILITI: { min: 0.6, maks: 1.2 },                         // pengganda kesan mengikut Integriti Parti (skor 0 hingga 100)
    PERSEPSI: { lantai: 20, susut: 2, etikaBuruk: 3, skorRendah: 2, auditTinggi: 2, tinggi: 70, kesanTinggi: { akarUmbi: -1, reputasi: -1 } },
    BELIA: { lantai: 30, susut: 1, tinggi: 70, kesanTinggi: { ip: 1 } },
    SIDANG: { peluangSarawak: 0.5, peluang: 0.18, peluangPersepsi: 0.002, peluangPRU: 0.08, jeda: 3, bilSoalan: 3, jenis: ['SIDANG', 'TV', 'ONLINE'],
              tidakJawab: { persepsi: 8, skor: -3 } },
    BERFAKTA: { ip: 4, skor: 3, reputasi: 1, padan: 1.5, tidakPadan: 0.7 },
    DIAM: { persepsi: 3 },                                                    // v12.2: Tiada komen
    SERANG: { akarUmbi: 6, reputasi: -1, lapor: 15, risiko: 5 },              // v12.2: Serang balik pembangkang (aduan Tataetika ~15%)
    POPULIS: { ip: 6, akarUmbi: 4, stress: 4, padan: 1.5, tidakPadan: 0.7,
               serangBalas: { asas: 0.30, persepsi: 0.002, tidakPadan: 0.10 }, rugi: { persepsi: 12, skor: -4, reputasi: -2 } }
  };

  /* ---------- v14.51: Imej Awam, kesan kempen, kitaran berita ---------- */
  var KEMPEN = { imej: 3, belia: { URBAN: 3, MIXED: 2, RURAL: 0 } };
  function imej(p) { return 100 - Math.round(Number(getMedia(p).persepsi) || 0); }
  /** Bonus sokongan permulaan kempen: Imej (50 = 0, ±10 = ±1, had ±3) dan Belia (ikut profil kawasan). */
  function bonusKempen(p, profil) {
    var d = getMedia(p), im = 100 - (Number(d.persepsi) || 0), bl = Number(d.belia) || 0, hb = KEMPEN.belia[profil] || 0;
    var a = clamp(Math.round((im - 50) / 10), -KEMPEN.imej, KEMPEN.imej), b = hb ? clamp(Math.round((bl - 50) / 10 * hb / 3), -hb, hb) : 0;
    return { imej: a, belia: b, jumlah: a + b };
  }
  function idxB(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  /** Satu krisis media sebulan daripada semua sumber. */
  function bolehBerita(p) { var b = p && p.media && p.media.berita; return !(b && Number(b) === idxB(p)); }
  function tandaBerita(sumber) {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p) { return; }
    var d = getMedia(p); d.berita = idxB(p); d.beritaSumber = sumber || '';
    Sv.applyEffects({}, { kiraTindakan: false, patch: { media: d } });
  }

  var JENIS_SIDANG = {
    SIDANG: { nama: 'Sidang Media Rasmi', ikon: '🎤' },
    TV:     { nama: 'Temu Bual Eksklusif TV', ikon: '📺' },
    ONLINE: { nama: 'Siaran Langsung Dalam Talian', ikon: '💻' }
  };

  /* soalan wartawan; jenis 'fakta' = soalan teknikal/dasar, 'emosi' = soalan emosi/kontroversi */
  var SOALAN = [
    { id: 'kos_sara', jenis: 'fakta', isu: 'kos sara hidup', soal: 'Harga barang terus naik. Apa langkah konkrit parti anda untuk meringankan beban kos sara hidup rakyat?' },
    { id: 'subsidi', jenis: 'fakta', isu: 'rasionalisasi subsidi', soal: 'Ada cadangan rasionalisasi subsidi. Adakah ini beban baharu kepada golongan B40?' },
    { id: 'belanjawan', jenis: 'fakta', isu: 'peruntukan pembangunan', soal: 'Bagaimana peruntukan pembangunan di kawasan anda dibelanjakan, dan apakah ukuran kejayaannya?' },
    { id: 'pengangguran', jenis: 'fakta', isu: 'pengangguran belia', soal: 'Kadar pengangguran siswazah masih tinggi. Apa pelan parti anda untuk belia?' },
    { id: 'lompat', jenis: 'emosi', isu: 'politik lompat parti', soal: 'Ada khabar wakil rakyat bakal melompat parti. Adakah parti anda risau kerajaan tidak stabil?' },
    { id: 'tuduhan', jenis: 'emosi', isu: 'tuduhan rasuah', soal: 'Pembangkang menuduh pemimpin parti anda terlibat penyelewengan. Apa jawapan anda?' },
    { id: 'kepimpinan', jenis: 'emosi', isu: 'perpecahan dalaman', soal: 'Dikatakan wujud perpecahan dalam parti mengenai kepimpinan. Benarkah?' },
    { id: 'tular', jenis: 'emosi', isu: 'isu tular media sosial', soal: 'Satu video tular mempersoalkan sikap pemimpin parti terhadap rakyat. Apa respons anda?' },
    { id: 'gabungan', jenis: 'fakta', isu: 'rundingan gabungan', soal: 'Bagaimana parti anda menyeimbangkan kepentingan rakan gabungan dengan suara akar umbi?' },
    /* v12.2: soalan ikut konteks pemain (kump bukan 'umum'; syarat(c) dengan c = konteks(p)). {kunci} diisi daripada konteks. Semua rekaan. */
    { id: 'port_lewat', kump: 'portfolio', jenis: 'fakta', isu: 'projek kementerian', syarat: function (c) { return !!c.portfolio; }, soal: 'Beberapa projek di bawah {portfolio} lewat siap. Siapa yang bertanggungjawab?' },
    { id: 'port_bajet', kump: 'portfolio', jenis: 'fakta', isu: 'peruntukan kementerian', syarat: function (c) { return !!c.portfolio; }, soal: 'Peruntukan {portfolio} dikatakan tidak sampai kepada rakyat bawahan. Apa jawapan anda?' },
    { id: 'port_kpi', kump: 'portfolio', jenis: 'fakta', isu: 'prestasi kementerian', syarat: function (c) { return !!c.portfolio; }, soal: 'Apakah tiga pencapaian utama anda sebagai {portfolio} setakat ini?' },
    { id: 'port_rombak', kump: 'portfolio', jenis: 'emosi', isu: 'khabar rombakan kabinet', syarat: function (c) { return !!c.portfolio && !c.pm; }, soal: 'Ada khabar anda akan digugurkan dalam rombakan kabinet. Adakah anda risau?' },
    { id: 'port_kontrak', kump: 'portfolio', jenis: 'emosi', isu: 'kontrak kerajaan', syarat: function (c) { return !!c.portfolio; }, soal: 'Syarikat yang dikaitkan dengan ahli parti anda mendapat kontrak {portfolio}. Adakah ini konflik kepentingan?' },
    { id: 'kaw_jalan', kump: 'kawasan', jenis: 'fakta', isu: 'infrastruktur kawasan', syarat: function (c) { return !!c.kerusi; }, soal: 'Penduduk {kerusi} mengadu jalan rosak sejak pilihan raya lalu. Bila akan dibaiki?' },
    { id: 'kaw_janji', kump: 'kawasan', jenis: 'emosi', isu: 'janji pilihan raya', syarat: function (c) { return !!c.kerusi; }, soal: 'Pengundi {kerusi} berkata janji manifesto anda belum ditunaikan. Apa komen anda?' },
    { id: 'kaw_jarang', kump: 'kawasan', jenis: 'emosi', isu: 'kehadiran wakil rakyat', syarat: function (c) { return !!c.kerusi; }, soal: 'Ada dakwaan anda jarang turun ke {kerusi}. Benarkah?' },
    { id: 'kaw_peruntukan', kump: 'kawasan', jenis: 'fakta', isu: 'peruntukan wakil rakyat', syarat: function (c) { return !!c.kerusi; }, soal: 'Bagaimana peruntukan wakil rakyat untuk {kerusi} dibelanjakan tahun ini?' },
    { id: 'sw_ma63', kump: 'sarawak', jenis: 'fakta', isu: 'MA63', syarat: function (c) { return c.sw; }, soal: 'Sejauh mana tuntutan hak Sarawak di bawah MA63 telah dipenuhi oleh kerajaan persekutuan?' },
    { id: 'sw_royalti', kump: 'sarawak', jenis: 'emosi', isu: 'royalti minyak', syarat: function (c) { return c.sw; }, soal: 'Adakah {parti} akan terus mendesak royalti minyak 20% walaupun ditolak kerajaan pusat?' },
    { id: 'sw_inggeris', kump: 'sarawak', jenis: 'fakta', isu: 'bahasa Inggeris di sekolah', syarat: function (c) { return c.sw; }, soal: 'Apakah pendirian {parti} tentang penggunaan bahasa Inggeris untuk Sains dan Matematik di sekolah Sarawak?' },
    { id: 'sw_elektrik', kump: 'sarawak', jenis: 'fakta', isu: 'bekalan elektrik luar bandar', syarat: function (c) { return c.sw; }, soal: 'Masih ada rumah panjang tanpa bekalan elektrik 24 jam. Bila masalah ini akan selesai?' },
    { id: 'sw_jalan', kump: 'sarawak', jenis: 'fakta', isu: 'jalan Pan Borneo', syarat: function (c) { return c.sw; }, soal: 'Sebahagian jalan Pan Borneo masih belum siap dan kerap berlaku kemalangan. Apa tindakan anda?' },
    { id: 'sw_tempatan', kump: 'sarawak', jenis: 'emosi', isu: 'parti tempatan', syarat: function (c) { return c.sw; }, soal: 'Ramai pengundi Sarawak memilih parti tempatan. Adakah parti dari Semenanjung masih relevan di sini?' },
    { id: 'pem_cabar', kump: 'pemilihan', jenis: 'emosi', isu: 'pemilihan parti', syarat: function (c) { return c.pemilihan || c.rival; }, soal: 'Benarkah anda akan dicabar dalam pemilihan parti tahun ini?' },
    { id: 'pem_wang', kump: 'pemilihan', jenis: 'emosi', isu: 'politik wang', syarat: function (c) { return c.pemilihan; }, soal: 'Ada dakwaan politik wang dalam pemilihan parti. Adakah kem anda bersih?' },
    { id: 'pem_pelan', kump: 'pemilihan', jenis: 'fakta', isu: 'hala tuju parti', syarat: function (c) { return c.pemilihan; }, soal: 'Jika menang pemilihan, apakah pelan anda untuk memperkukuh parti?' },
    { id: 'ev_kalah', kump: 'peristiwa', jenis: 'emosi', isu: 'kekalahan pilihan raya', syarat: function (c) { return c.kalah; }, soal: 'Anda kalah dalam pilihan raya lalu. Adakah anda akan bertanding lagi?' },
    { id: 'ev_gantung', kump: 'peristiwa', jenis: 'emosi', isu: 'tindakan disiplin', syarat: function (c) { return c.gantung; }, soal: 'Keahlian anda sedang digantung. Adakah anda akan membuat rayuan atau keluar parti?' },
    { id: 'ev_siasat', kump: 'peristiwa', jenis: 'emosi', isu: 'siasatan disiplin', syarat: function (c) { return c.siasatan; }, soal: 'Jawatankuasa Disiplin sedang menyiasat anda. Apa sebenarnya yang berlaku?' },
    { id: 'ev_lain', kump: 'peristiwa', jenis: 'emosi', isu: 'calon dari luar', syarat: function (c) { return c.lain; }, soal: 'Pengundi tempatan mempersoalkan kenapa calon dari luar bertanding di kawasan mereka. Apa jawapan anda?' },
    { id: 'ev_jemaah', kump: 'peristiwa', jenis: 'emosi', isu: 'lantikan kabinet', syarat: function (c) { return c.jemaahPencabar; }, soal: 'Kenapa anda melantik pencabar dalaman sendiri ke dalam Jemaah Menteri? Adakah ini untuk menutup mulutnya?' },
    { id: 'ev_rombak', kump: 'peristiwa', jenis: 'emosi', isu: 'rombakan kabinet', syarat: function (c) { return c.rombak; }, soal: 'Menteri yang digugurkan dalam rombakan kabinet berkata dia dianiaya. Apa respons anda?' },
    { id: 'ev_krisis', kump: 'peristiwa', jenis: 'emosi', isu: 'krisis tempatan', syarat: function (c) { return c.krisis; }, soal: 'Penduduk kecewa krisis di kawasan mereka dibiarkan terlalu lama. Kenapa anda lambat bertindak?' },
    { id: 'int_kontraktor', kump: 'integriti', jenis: 'emosi', isu: 'sumbangan kontraktor', syarat: function (c) { return c.risiko; }, soal: 'Ada laporan anda menerima sumbangan daripada kontraktor. Apa komen anda?' },
    { id: 'int_harta', kump: 'integriti', jenis: 'fakta', isu: 'pengisytiharan harta', syarat: function (c) { return c.risiko || !!c.portfolio; }, soal: 'Adakah anda bersedia mendedahkan pengisytiharan harta anda kepada umum?' },
    { id: 'susulan', kump: 'susulan', jenis: 'emosi', isu: 'konsistensi pendirian', syarat: function (c) { return !!c.pendirian; }, soal: 'Anda pernah {pendirian} dalam isu {isuTajuk}. Adakah pendirian itu masih sama?' },
    { id: 'kj_stabil', kump: 'kerajaan', jenis: 'fakta', isu: 'kestabilan kerajaan', syarat: function (c) { return c.kerajaan && (!!c.kerusi || !!c.portfolio); }, soal: 'Bagaimana kerajaan memastikan kestabilan sehingga penggal tamat?' },
    { id: 'pb_alternatif', kump: 'kerajaan', jenis: 'fakta', isu: 'dasar alternatif', syarat: function (c) { return !c.kerajaan && !!c.kerusi; }, soal: 'Apakah dasar alternatif parti anda jika diberi peluang memerintah?' }
  ];
  var PENDIRIAN = { pertahan: 'mempertahankan dasar kerajaan', kritik: 'mengkritik dasar itu', neutral: 'memilih untuk berkecuali' };
  /** v12.2: konteks pemain untuk soalan wartawan. */
  function konteks(p) {
    var K = KB(), k = K ? K.getKabinet(p) : null, P = PRU(), st = P && P.semuaStatus ? P.semuaStatus(p) : [], E = ET(), et = E ? E.getEtika(p) : {};
    var sj = (p.pru && p.pru.sejarah) || [], akhir = sj[sj.length - 1], IS = modul('MyPolitikIsu', 'isu.js'), pa = IS && IS.pendirianAkhir ? IS.pendirianAkhir(p) : null;
    var EL = modul('MyPolitikElection', 'election.js'), j = p.jemaah || {};
    return { portfolio: k && k.hasGovernmentRole ? (k.portfolioName || '') : '', pm: !!(k && k.roleLevel === 'PERDANA_MENTERI'), kerusi: st[0] ? st[0].kerusi || '' : '',
      parti: p.parti || 'UMNO', sw: /^(PBB|PRS|SUPP|PDP|PSB)$/.test(p.parti || ''), kerajaan: IS && IS.kerajaan ? IS.kerajaan(p) : st.some(function (s) { return s.kerajaan; }),
      pemilihan: !!(EL && EL.adalahTahunPemilihan && EL.adalahTahunPemilihan(p.tahun)), rival: !!(p.rival && p.rival.senaraiPencabar && Object.keys(p.rival.senaraiPencabar).length),
      kalah: !!(akhir && akhir.hasil === 'kalah' && idx(p) - ((parseInt(akhir.tahun, 10) || 0) * 12 + (parseInt(akhir.bulan, 10) || 1)) <= 12),
      gantung: et.status === 'digantung' || et.status === 'dilarang', siasatan: !!et.siasatan, lain: st.some(function (s) { return s.lain; }),
      jemaahPencabar: !!(j.umum && j.pencabar), rombak: !!(j.umum && j.tahunRombak && j.tahunRombak === p.tahun), krisis: !!(p.krisisPeta && p.krisisPeta.terabai > 0),
      risiko: (Number(et.risiko) || 0) >= 25, pendirian: pa ? PENDIRIAN[pa.pilihan] : '', isuTajuk: pa ? pa.isu.tajuk : '' };
  }
  function isiSoal(q, c) { return String(q.soal).replace(/\{(\w+)\}/g, function (m, k) { return c[k] != null && c[k] !== '' ? c[k] : m; }); }

  function dasar0() { return { persepsi: CONFIG.PERSEPSI_AWAL, belia: CONFIG.BELIA_AWAL, kesedaran: CONFIG.KESEDARAN_AWAL, terakhir: {}, sidang: null, sidangTerakhir: -999, sejarah: [] }; }
  function getMedia(p) {
    var b = dasar0(), d = p && p.media && typeof p.media === 'object' ? p.media : {};
    for (var f in b) { if (d[f] === undefined) { d[f] = b[f]; } }
    if (!d.terakhir || typeof d.terakhir !== 'object') { d.terakhir = {}; }
    return d;
  }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rekod(d, p, jenis, mesej) { d.sejarah = (d.sejarah || []).concat([{ jenis: jenis, mesej: mesej, tahun: p.tahun, bulan: p.bulan }]).slice(-10); }
  function simpan(d, kesan, opts) {
    opts = opts || {};
    var patch = { media: d };
    if (opts.patch) { for (var f in opts.patch) { patch[f] = opts.patch[f]; } }
    return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: patch, log: opts.log });
  }
  function skorIntegriti(p) { var I = IG(); return I ? I.getIntegriti(p).skor : 70; }
  function ubahSkor(n, sebab) { var I = IG(); if (I && I.ubahSkor && n) { I.ubahSkor(n, sebab); } }
  function stres(n) { var s = ST(); if (s && s.laras && n) { s.laras({ stress: n }); } }

  /* ---------- Status ---------- */
  function wakil(p) { var P = PRU(); return !!(P && P.semuaStatus && P.semuaStatus(p).length); }
  function pegangKerajaan(p) { var K = KB(); return !!(K && K.getKabinet(p).hasGovernmentRole); }
  /** Jentera Media dipapar untuk pemegang jawatan parti / wakil rakyat / pemegang jawatan kerajaan. */
  function aktif(p) {
    if (!p || p.tamat) { return false; }
    var E = ET(); if (E && E.getEtika(p).status === 'dipecat' && !wakil(p)) { return false; }
    return (p.jawatan && p.jawatan !== 'Ahli Biasa') || wakil(p) || pegangKerajaan(p);
  }
  function kredibiliti(p) { return clamp(CONFIG.KREDIBILITI.min + (skorIntegriti(p) / 100) * (CONFIG.KREDIBILITI.maks - CONFIG.KREDIBILITI.min), CONFIG.KREDIBILITI.min, CONFIG.KREDIBILITI.maks); }
  function kempenPRU(p) {
    var pru = p && p.pru, a = pru && pru.aktif;
    return a ? { aktif: true, kempen: a.fasa === 'kempen' && a.candidateType !== 'NONE' } : { aktif: false, kempen: false };
  }

  /* ---------- digitalFleetManagement ---------- */
  function tugasBoleh(p, id, aras) {
    var t = CONFIG.TUGAS[id], a = CONFIG.PERUNTUKAN[aras], d = getMedia(p);
    if (!t || !a) { return { boleh: false, sebab: 'Tugas tidak sah.' }; }
    if (!aktif(p)) { return { boleh: false, sebab: 'Skuad Penerangan hanya untuk pemegang jawatan atau wakil rakyat.' }; }
    if (t.musim && !kempenPRU(p).aktif) { return { boleh: false, sebab: 'Hanya semasa musim pilihan raya.' }; }
    var baki = (d.terakhir[id] !== undefined) ? t.jeda - (idx(p) - d.terakhir[id]) : 0;
    if (baki > 0) { return { boleh: false, sebab: 'Skuad sedang berehat (' + baki + ' bulan lagi).' }; }
    if ((Number(p.myr) || 0) < a.kos) { return { boleh: false, sebab: 'Dana tidak mencukupi (RM ' + a.kos.toLocaleString('ms-MY') + ').' }; }
    if (id === 'naratif' && d.persepsi <= CONFIG.PERSEPSI.lantai) { return { boleh: false, sebab: 'Tiada persepsi negatif yang ketara untuk ditangkis.' }; }
    return { boleh: true, sebab: '' };
  }
  /** Senarai tugas Skuad Penerangan bersama kos dan kesan dijangka bagi setiap peringkat peruntukan. */
  function senaraiTugas(p) {
    var kr = kredibiliti(p);
    return Object.keys(CONFIG.TUGAS).map(function (id) {
      var t = CONFIG.TUGAS[id];
      return { id: id, nama: t.nama, ikon: t.ikon, huraian: t.huraian, musim: !!t.musim, peringkat: Object.keys(CONFIG.PERUNTUKAN).map(function (aras) {
        var a = CONFIG.PERUNTUKAN[aras], b = tugasBoleh(p, id, aras), f = a.k * kr, jangka;
        if (id === 'naratif') { jangka = 'Imej Awam +' + Math.abs(Math.round(t.persepsi * f)); }
        else if (id === 'infografik') { jangka = 'Sokongan belia +' + Math.round(t.belia * f) + '%'; }
        else { jangka = kempenPRU(p).kempen ? 'Sokongan pengundi +' + Math.max(1, Math.round(t.undi * f)) + '%' : 'Musim kempen sahaja'; }
        return { aras: aras, nama: a.nama, kos: a.kos, jangka: jangka, boleh: b.boleh, sebab: b.sebab };
      }) };
    });
  }
  function gerakkanSkuad(id, aras, o) {
    var p = S().loadPlayer(), t = CONFIG.TUGAS[id], a = CONFIG.PERUNTUKAN[aras || 'sederhana'];
    var b = tugasBoleh(p, id, aras || 'sederhana');
    if (!b.boleh) { return { ok: false, ralat: b.sebab }; }
    var d = getMedia(p), f = a.k * kredibiliti(p), kes = { myr: -a.kos }, kb = {}, mesej, patch = null;
    if (id === 'naratif') {
      d.persepsi = clamp(d.persepsi + Math.round(t.persepsi * f), 0, 100); kes.reputasi = t.reputasi; kes.ip = t.ip;
      mesej = 'Skuad Penerangan menerbitkan kenyataan media berfakta. Imej Awam kini ' + (100 - d.persepsi) + '.';
    } else if (id === 'infografik') {
      d.belia = clamp(d.belia + Math.round(t.belia * f), 0, 100); kes.ip = t.ip; kes.kesetiaan = { akarUmbi: t.akarUmbi };
      mesej = 'Infografik pencapaian parti tersebar luas. Sokongan belia meningkat kepada ' + d.belia + '%.';
    } else {
      d.kesedaran = clamp(d.kesedaran + Math.round(t.kesedaran * f), 0, 100); d.belia = clamp(d.belia + Math.round(t.belia * f), 0, 100); kes.kesetiaan = { akarUmbi: t.akarUmbi };
      var kp = kempenPRU(p); mesej = 'Gelombang komuniti digital menyebarkan manifesto anda.';
      if (kp.kempen && p.pru && p.pru.aktif) {
        var u = Math.max(1, Math.round(t.undi * f)), pru = p.pru; pru.aktif.voterSupport = clamp(Number(pru.aktif.voterSupport || 0) + u, 0, 70);
        patch = { pru: pru }; mesej += ' Sokongan pengundi kempen +' + u + '%.';
      }
    }
    d.terakhir[id] = idx(p); rekod(d, p, 'skuad', t.nama + ' (' + a.nama + ')');
    var res = simpan(d, kes, { patch: patch, log: { tindakan: 'media_skuad', nama: 'Skuad Penerangan Digital: ' + t.nama + ' (' + a.nama + ')', peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: mesej, kos: a.kos, persepsi: d.persepsi, belia: d.belia, kesedaran: d.kesedaran } : { ok: false, ralat: res.ralat };
  }

  /* ---------- pressConferenceMiniGame ---------- */
  function mulaSidang(o) {
    var p = S().loadPlayer(), d = getMedia(p), r = rng(o, p);
    if (!aktif(p)) { return { ok: false, ralat: 'Tidak layak.' }; }
    if (d.sidang) { return { ok: false, ralat: 'Sidang media sedang menunggu.' }; }
    var jenis = (o && o.jenis) || CONFIG.SIDANG.jenis[Math.floor(r() * CONFIG.SIDANG.jenis.length)];
    var c = konteks(p), sesuai = SOALAN.filter(function (q) { return !q.syarat || q.syarat(c); }), khas = sesuai.filter(function (q) { return q.kump && q.kump !== 'umum'; }), ids = [];
    var khasSW = khas.filter(function (q) { return q.kump === 'sarawak'; }), khasLain = khas.filter(function (q) { return q.kump !== 'sarawak'; });
    if (khasSW.length) {                                                                         // v12.3: soalan Sarawak dalam kira-kira separuh sidang sahaja, maksimum satu
      var calonK = r() < CONFIG.SIDANG.peluangSarawak ? khasSW : khasLain;
      if (calonK.length) { ids.push(calonK[Math.floor(r() * calonK.length)].id); }
    } else if (khas.length) { ids.push(khas[Math.floor(r() * khas.length)].id); }                // v12.2: sekurang-kurangnya satu soalan ikut konteks pemain
    var pool = sesuai.filter(function (q) { return ids.indexOf(q.id) < 0 && q.kump !== 'sarawak'; });
    var im = 100 - (Number(d.persepsi) || 0), suka = im < 40 ? 'emosi' : im >= 70 ? 'fakta' : null;   // v14.51: Imej Awam menentukan nada soalan
    while (ids.length < CONFIG.SIDANG.bilSoalan && pool.length) {
      var pilihP = suka && r() < 0.7 ? pool.filter(function (q) { return q.jenis === suka; }) : [], dari = pilihP.length ? pilihP : pool, q0 = dari[Math.floor(r() * dari.length)];
      pool.splice(pool.indexOf(q0), 1); ids.push(q0.id);
    }
    var teks = ids.map(function (id) { return isiSoal(soalanById(id), c); });
    d.sidang = { jenis: jenis, soalan: ids, teks: teks, i: 0, jawab: [], tahun: p.tahun, bulan: p.bulan };
    var res = simpan(d, {});
    return res.ok ? { ok: true, sidang: d.sidang } : { ok: false, ralat: res.ralat };
  }
  function soalanById(id) { return SOALAN.filter(function (x) { return x.id === id; })[0]; }
  function sidangSemasa(p) {
    var d = getMedia(p), s = d.sidang; if (!s) { return null; }
    var q0 = soalanById(s.soalan[s.i]); if (!q0) { return null; }
    var q = { id: q0.id, jenis: q0.jenis, isu: q0.isu, kump: q0.kump || 'umum', soal: (s.teks && s.teks[s.i]) || isiSoal(q0, konteks(p)) };
    var j = JENIS_SIDANG[s.jenis] || JENIS_SIDANG.SIDANG, B = CONFIG.BERFAKTA, P = CONFIG.POPULIS, Dm = CONFIG.DIAM, Sg = CONFIG.SERANG;
    return { jenis: s.jenis, nama: j.nama, ikon: j.ikon, nombor: s.i + 1, jumlah: s.soalan.length, soalan: q,
      pilihan: [
        { id: 'berfakta', nama: '📘 Pendekatan Berfakta & Diplomatis', huraian: 'Imej matang & berwibawa · IP +' + B.ip + ' · Integriti Parti +' + B.skor + (q.jenis === 'fakta' ? ' (padan dengan soalan teknikal)' : '') },
        { id: 'populis', nama: '🔥 Pendekatan Populis & Lantang', huraian: 'Akar umbi +' + P.akarUmbi + ' · IP +' + P.ip + ' · Stress +' + P.stress + ' · risiko perdebatan terbuka ' + Math.round(peluangSerang(p, q) * 100) + '%' + (q.jenis === 'emosi' ? ' (padan dengan soalan emosi)' : '') },
        { id: 'diam', nama: '🤐 Tiada komen', huraian: 'Tiada IP · tiada risiko · Imej Awam -' + Dm.persepsi },
        { id: 'serang', nama: '🎯 Serang balik pembangkang', huraian: 'Akar umbi +' + Sg.akarUmbi + ' · Reputasi ' + Sg.reputasi + ' · risiko aduan Tataetika kira-kira ' + Sg.lapor + '%' }
      ] };
  }
  function peluangSerang(p, q) {
    var c = CONFIG.POPULIS.serangBalas, d = getMedia(p);
    return clamp(c.asas + d.persepsi * c.persepsi + (q.jenis === 'fakta' ? c.tidakPadan : 0), 0.1, 0.85);
  }
  function gred(jumlah, skorBersih) {
    if (skorBersih >= 2) { return 'Cemerlang'; }
    if (skorBersih >= 0) { return 'Memuaskan'; }
    return 'Lemah';
  }
  function jawabSidang(id, o) {
    var p = S().loadPlayer(), d = getMedia(p), s = d.sidang, r = rng(o, p);
    if (!s) { return { ok: false, ralat: 'Tiada sidang media menunggu.' }; }
    if (['berfakta', 'populis', 'diam', 'serang'].indexOf(id) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var q = soalanById(s.soalan[s.i]), kes = {}, dSkor = 0, dStres = 0, mesej, serang = false, nilai = 1, patchEt = null;
    if (id === 'diam') {
      d.persepsi = clamp(d.persepsi + CONFIG.DIAM.persepsi, 0, 100); nilai = 0;
      mesej = 'Anda enggan mengulas tentang ' + q.isu + '. Wartawan menulis bahawa anda mengelak (persepsi negatif +' + CONFIG.DIAM.persepsi + '%).';
    } else if (id === 'serang') {
      var Sg = CONFIG.SERANG, Et = ET();
      kes.kesetiaan = { akarUmbi: Sg.akarUmbi }; kes.reputasi = Sg.reputasi; nilai = q.jenis === 'emosi' ? 1 : 0;
      mesej = 'Anda menyerang balik pembangkang tentang ' + q.isu + '. Ahli akar umbi bersorak (akar umbi +' + Sg.akarUmbi + ', reputasi ' + Sg.reputasi + ').';
      if (Et && Et.selepasAcara) {
        var hs = Et.selepasAcara(p, { risiko: Sg.risiko, lapor: { peluang: Sg.lapor, perkara: 'Kenyataan berunsur fitnah terhadap pembangkang dalam sidang media (Tataetika)', fasal: 'Fasal 20.13', berat: 1 } }, { rng: r });
        if (hs && hs.etika) { patchEt = hs.etika; if (hs.mesej) { mesej += hs.mesej; serang = true; nilai = -1; } }
      }
    } else if (id === 'berfakta') {
      var B = CONFIG.BERFAKTA, m = q.jenis === 'fakta' ? B.padan : B.tidakPadan;
      kes.ip = Math.round(B.ip * m); dSkor = Math.round(B.skor * m); kes.reputasi = B.reputasi;
      mesej = 'Anda menjawab dengan tenang dan berfakta tentang ' + q.isu + '. Imej parti kelihatan matang dan berwibawa (IP +' + kes.ip + ', Integriti Parti +' + dSkor + ').';
      nilai = q.jenis === 'fakta' ? 2 : 1;
    } else {
      var P = CONFIG.POPULIS, m2 = q.jenis === 'emosi' ? P.padan : P.tidakPadan;
      kes.ip = Math.round(P.ip * m2); kes.kesetiaan = { akarUmbi: Math.round(P.akarUmbi * m2) }; dStres = P.stress;
      mesej = 'Jawapan lantang anda tentang ' + q.isu + ' disambut hangat oleh ahli akar umbi (IP +' + kes.ip + ', akar umbi +' + kes.kesetiaan.akarUmbi + ', Stress +' + dStres + ').';
      nilai = q.jenis === 'emosi' ? 2 : 1;
      if (r() < peluangSerang(p, q)) {
        serang = true; d.persepsi = clamp(d.persepsi + P.rugi.persepsi, 0, 100); dSkor += P.rugi.skor; kes.reputasi = P.rugi.reputasi;
        mesej += ' Namun, kenyataan itu dipotong dan dijadikan perdebatan terbuka di media sosial (persepsi negatif +' + P.rugi.persepsi + '%, Integriti Parti ' + P.rugi.skor + ', reputasi ' + P.rugi.reputasi + ').';
        nilai = -1;
      }
    }
    s.jawab.push({ soalan: q.id, pilihan: id, serang: serang }); s.skorBersih = (s.skorBersih || 0) + nilai; s.i += 1;
    var tamat = s.i >= s.soalan.length, ringkas = null;
    if (tamat) {
      var g = gred(s.soalan.length, s.skorBersih), nBerfakta = s.jawab.filter(function (x) { return x.pilihan === 'berfakta'; }).length;
      ringkas = { gred: g, berfakta: nBerfakta, populis: s.jawab.filter(function (x) { return x.pilihan === 'populis'; }).length, serang: s.jawab.filter(function (x) { return x.serang; }).length };
      d.sidangTerakhir = idx(p); d.sidang = null; rekod(d, p, 'sidang', (JENIS_SIDANG[s.jenis] || JENIS_SIDANG.SIDANG).nama + ': prestasi ' + g);
      if (g === 'Cemerlang') { kes.reputasi = (kes.reputasi || 0) + 2; }
    }
    var res = simpan(d, kes, { patch: patchEt ? { etika: patchEt } : null, log: { tindakan: 'media_sidang', nama: (JENIS_SIDANG[s.jenis] || JENIS_SIDANG.SIDANG).nama + ': ' + q.isu + ' (' + ({ berfakta: 'berfakta', populis: 'populis', diam: 'tiada komen', serang: 'serang balik' })[id] + ')', peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    ubahSkor(dSkor, 'Sidang media: ' + q.isu); stres(dStres);
    return { ok: true, mesej: mesej, serang: serang, tamat: tamat, ringkasan: ringkas };
  }

  /* ---------- Denyut bulanan ---------- */
  function prosesBulan(o) {
    var ev = [], p = S() && S().loadPlayer();
    if (!p || p.tamat || !aktif(p)) { return { peristiwa: ev }; }
    var d = getMedia(p), r = rng(o, p), kes = {}, c = CONFIG.PERSEPSI, now = idx(p), E = ET(), st = E ? E.getEtika(p).status : 'baik';
    // 1. sidang tidak dijawab
    if (d.sidang) { var t = CONFIG.SIDANG.tidakJawab; d.persepsi = clamp(d.persepsi + t.persepsi, 0, 100); ubahSkor(t.skor, 'Sidang media diabaikan'); d.sidang = null; d.sidangTerakhir = now; ev.push({ jenis: 'media', mesej: 'Anda tidak hadir sidang media. Wartawan menulis dahulu: persepsi negatif +' + t.persepsi + '%, Integriti Parti ' + t.skor + '.' }); }
    // 2. denyut persepsi
    var pers = -c.susut;
    if (st !== 'baik') { pers += c.etikaBuruk; }
    if (skorIntegriti(p) < 40) { pers += c.skorRendah; }
    var I = IG(); if (I && I.getIntegriti(p).risiko >= I.CONFIG.RISIKO_AUDIT) { pers += c.auditTinggi; }
    d.persepsi = pers < 0 ? Math.max(c.lantai, d.persepsi + pers) : clamp(d.persepsi + pers, 0, 100);
    if (d.persepsi >= c.tinggi) { kes.kesetiaan = { akarUmbi: c.kesanTinggi.akarUmbi }; kes.reputasi = c.kesanTinggi.reputasi; ev.push({ jenis: 'media', mesej: 'Imej Awam anda hanya ' + (100 - d.persepsi) + ' dan akar umbi mula goyah. Gerakkan Skuad Penerangan.' }); }
    if (d.belia > CONFIG.BELIA.lantai) { d.belia = Math.max(CONFIG.BELIA.lantai, d.belia - CONFIG.BELIA.susut); }
    if (d.belia >= CONFIG.BELIA.tinggi) { kes.ip = CONFIG.BELIA.kesanTinggi.ip; }
    // 3. sidang media rawak
    var kp = kempenPRU(p), peluang = CONFIG.SIDANG.peluang + d.persepsi * CONFIG.SIDANG.peluangPersepsi + (kp.aktif ? CONFIG.SIDANG.peluangPRU : 0);
    if (!kp.kempen && now - d.sidangTerakhir >= CONFIG.SIDANG.jeda && bolehBerita(p) && r() < peluang) {   // v14.51: satu kitaran berita sebulan
      d.berita = now; d.beritaSumber = 'sidang';
      simpan(d, kes); kes = {}; var m = mulaSidang({ rng: r }); d = getMedia(S().loadPlayer());
      if (m.ok) { ev.push({ jenis: 'media_sidang', mesej: 'Wartawan menjemput anda ke ' + (JENIS_SIDANG[d.sidang.jenis] || JENIS_SIDANG.SIDANG).nama + '.' }); }
      return { peristiwa: ev };
    }
    simpan(d, kes);
    return { peristiwa: ev };
  }

  function ringkasan(p) {
    var d = getMedia(p);
    return { aktif: aktif(p), persepsi: d.persepsi, imej: 100 - d.persepsi, belia: d.belia, kesedaran: d.kesedaran, berita: bolehBerita(p), bonus: bonusKempen(p, 'URBAN'), kredibiliti: Math.round(kredibiliti(p) * 100) / 100,
      musimPRU: kempenPRU(p).aktif, tugas: aktif(p) ? senaraiTugas(p) : [], sidang: sidangSemasa(p), sejarah: d.sejarah || [] };
  }

  return {
    CONFIG: CONFIG, SOALAN: SOALAN, JENIS_SIDANG: JENIS_SIDANG, setRng: function (f) { rngLalai = f || null; },
    getMedia: getMedia, aktif: aktif, konteks: konteks, senaraiTugas: senaraiTugas, tugasBoleh: tugasBoleh, gerakkanSkuad: gerakkanSkuad,
    mulaSidang: mulaSidang, sidangSemasa: sidangSemasa, jawabSidang: jawabSidang, prosesBulan: prosesBulan, ringkasan: ringkasan,
    imej: imej, bonusKempen: bonusKempen, bolehBerita: bolehBerita, tandaBerita: tandaBerita, KEMPEN: KEMPEN
  };
});
/* js/media-ui.js */
;/* ==========================================================================
   Nusa Politik — js/media-ui.js   (v7.59)
   UI Jentera Media Digital & Komunikasi Awam (js/media.js): panel 'Penerangan & Media Digital' di tab Tindakan
   (meter Persepsi Negatif, Sokongan Belia, Kesedaran Manifesto; Skuad Penerangan Digital) dan modal Sidang Media 3 soalan.
   Bergantung pada W.NusaUI (modal, toast, render, esc) daripada js/app.js. Menggunakan gaya kad sedia ada (tiada CSS baharu).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikMedia, S = W.MyPolitikSave;
  if (!M || !S) { return; }
  var sibuk = false;

  function U() { return W.NusaUI; }
  function esc(s) { return U() ? U().esc(s) : String(s); }
  function toast(t, j) { if (U()) { U().toast(t, j); } }
  function segarkan() { if (U()) { U().render(); } }
  function modal(o) { return U().modal(o); }
  function rm(n) { return 'RM ' + Number(n).toLocaleString('ms-MY'); }

  function bar(label, nilai, bahaya, teks) {
    nilai = Math.max(0, Math.min(100, Math.round(nilai)));
    return '<div class="loy__row"><div class="loy__label"><span>' + esc(label) + '</span><b>' + esc(teks || (nilai + '%')) + '</b></div>' +
      '<div class="progress progress--sm' + (bahaya ? ' progress--danger' : '') + '" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + nilai + '"><div class="progress__bar" style="width:' + nilai + '%"></div></div></div>';
  }
  function opsi(id, tajuk, kecil, boleh) {
    return '<li><button type="button" class="acara__opsi' + (boleh ? '' : ' is-off') + '" data-pilih="' + esc(id) + '"' + (boleh ? '' : ' disabled') + '><b>' + esc(tajuk) + '</b><small>' + esc(kecil) + '</small></button></li>';
  }

  /** Panel di tab Tindakan. */
  function kad(p) {
    try {
      var r = M.ringkasan(p);
      if (!r.aktif) { return ''; }
      var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">📡 Media &amp; Imej</h2>';   // v14.51: satu kad (Media Digital + Pertahanan Digital / Krisis Tular)
      var TL = W.MyPolitikTular, tk = TL && TL.keadaan ? TL.keadaan(p) : null, b = r.bonus;
      h += bar('🪞 Imej Awam', r.imej, r.imej <= 100 - M.CONFIG.PERSEPSI.tinggi) + bar('🧑‍🎓 Sokongan Belia', r.belia, false) + (tk ? bar('🛡️ Pertahanan Digital', tk.cyberDefenseScore, tk.cyberDefenseScore < 20) : '');
      var tanda = function (n) { return (n >= 0 ? '+' : '') + n; };
      h += '<p class="note" style="font-size:.78rem;margin:4px 0 0"><span>Kesan kempen</span>: <span>Imej</span> ' + tanda(b.imej) + ' · <span>Belia</span> ' + tanda(b.belia) + ' (<span>Bandar</span>) · <span>Kitaran berita bulan ini</span>: <span>' + (r.berita ? 'tersedia' : 'penuh') + '</span></p>';
      if (W.MyPolitikTularUI) { h += W.MyPolitikTularUI.kad(p, null, true); }
      if (r.sidang) { h += '<button type="button" class="btn btn--primary btn--block" data-media="sidang">' + esc(r.sidang.ikon) + ' ' + esc(r.sidang.nama) + ': Hadir (soalan ' + r.sidang.nombor + '/' + r.sidang.jumlah + ')</button>'; }
      h += '<details class="note" style="margin-top:8px"' + (r.sidang ? '' : ' open') + '><summary>Skuad Penerangan Digital</summary><div style="margin-top:6px">';
      r.tugas.forEach(function (t) {
        h += '<div style="margin:8px 0"><b>' + esc(t.ikon) + ' ' + esc(t.nama) + '</b><div class="note" style="font-size:.78rem;margin:2px 0 4px">' + esc(t.huraian) + '</div><div style="display:flex;gap:6px;flex-wrap:wrap">';
        t.peringkat.forEach(function (a) {
          h += '<button type="button" class="btn btn--sm' + (a.boleh ? '' : ' is-off') + '" data-media="skuad" data-tugas="' + esc(t.id) + '" data-aras="' + esc(a.aras) + '"' + (a.boleh ? '' : ' disabled title="' + esc(a.sebab) + '"') + '>' + esc(a.nama) + ' · ' + esc(rm(a.kos)) + '</button>';
        });
        var sebab = t.peringkat.filter(function (a) { return !a.boleh; })[0];
        h += '</div><div class="note" style="font-size:.76rem;margin-top:2px">' + esc(t.peringkat[1].jangka) + (sebab && !t.peringkat[0].boleh && !/Dana/.test(sebab.sebab) ? ' · ' + esc(sebab.sebab) : '') + '</div></div>';
      });
      h += '</div></details><p class="note" style="font-size:.78rem">Kredibiliti kenyataan: ×' + r.kredibiliti + ' (mengikut Integriti Parti). Simulasi permainan.</p></section>';
      return h;
    } catch (e) { return ''; }
  }

  /* ---------- Sidang Media ---------- */
  async function sidang() {
    var guna = 0, SR = W.NusaSiaran; if (SR) { SR.mula(S.loadPlayer()); }   // v17.51
    for (;;) {
      var s = M.sidangSemasa(S.loadPlayer()); if (!s) { return; }
      var q = s.soalan;
      if (W.MyPolitikSFX) { W.MyPolitikSFX.flash(); }                                  // v8.7: denyar kamera pada setiap soalan wartawan
      var id = await modal({ tajuk: s.ikon + ' ' + s.nama + ' (' + s.nombor + '/' + s.jumlah + ')',
        isi: (SR ? SR.live(S.loadPlayer()) : '') + '<p><b>Wartawan:</b> “' + esc(q.soal) + '”</p><p class="note" style="font-size:.8rem">Isu: ' + esc(q.isu) + ' · ' + (q.jenis === 'fakta' ? 'soalan teknikal/dasar' : 'soalan emosi/kontroversi') + '</p><ul class="acara__pil">' + s.pilihan.map(function (c) { return opsi(c.id, c.nama, c.huraian, true); }).join('') + '</ul>', butang: [] });
      if (!id) { toast('Sidang media masih menunggu anda.'); segarkan(); return; }
      var r = M.jawabSidang(id);
      if (!r.ok) { toast(r.ralat, 'ralat'); return; }
      guna += 1; if (SR) { SR.jawab(id); }
      if (r.tamat) {
        await modal({ tajuk: '🏁 Sidang Media Tamat: ' + r.ringkasan.gred, isi: (SR ? SR.live(S.loadPlayer()) : '') + '<p>' + esc(r.mesej) + '</p><p>Pendekatan berfakta: ' + r.ringkasan.berfakta + ' · populis: ' + r.ringkasan.populis + ' · serang balas: ' + r.ringkasan.serang + '.</p>' });
        segarkan(); return;
      }
      toast(r.mesej, r.serang ? 'ralat' : 'ok'); segarkan();
    }
  }
  async function skuad(el) {
    var r = M.gerakkanSkuad(el.getAttribute('data-tugas'), el.getAttribute('data-aras'));
    toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); if (r.ok) { segarkan(); }
  }

  async function selepasBulan(peristiwa) {
    if (sibuk) { return false; }
    sibuk = true;
    try {
      if ((peristiwa || []).some(function (e) { return e.jenis === 'media_sidang'; })) { await sidang(); return true; }
    } finally { sibuk = false; }
    return false;
  }

  W.document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-media]') : null;
    if (!t || t.disabled) { return; }
    var a = t.getAttribute('data-media');
    if (a === 'sidang') { sidang(); } else if (a === 'skuad') { skuad(t); }
  });

  W.NusaMedia_UI = { kad: kad, selepasBulan: selepasBulan, sidang: sidang };
})(window);
/* js/tular.js */
;/* ==========================================================================
   Nusa Politik — js/tular.js   (v12.9)
   Krisis Media Sosial & Pertahanan Digital (Cybertrooper & Viral Crisis Engine).
   State: p.tular = { pertahanan (cyberDefenseScore 0-100), krisis (null | { id, k, konteks, tahun, bulan, hari, dipapar }),
                      akhir (indeks bulan krisis terakhir), kempenKunci, latihAkhir, sejarah }.
   Disambung kepada meter sedia ada (js/media.js), bukan meter baharu:
     publicPerception = 100 - p.media.persepsi (Persepsi Negatif), pengundi muda = p.media.belia (Sokongan Belia).
   mediaCrisisActive = !!p.tular.krisis.
   Krisis muncul (a) bulanan bagi pemegang jawatan / wakil rakyat, atau (b) semasa kempen PRU/PRN (sekali sekempen).
   Semua senario ialah rekaan. SEMUA ANGKA IALAH ANDAIAN PERMAINAN.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikTular = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function MD() { return modul('MyPolitikMedia', 'media.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    PERTAHANAN_AWAL: 20, PERTAHANAN_SUSUT: 2,
    BULANAN: { asas: 0.10, persepsi: 0.002, etikaBuruk: 0.05, pertahanan: 0.0008, min: 0.03, maks: 0.30, jeda: 3 },
    KEMPEN: { asas: 0.06, pertahanan: 0.0004, min: 0.02, harian: { undi: 1, persepsi: 2 } },
    LINDUNG: 200,                                                   // kerosakan x (1 - pertahanan / 200): pertahanan 100 = separuh
    KONTRA: { dana: 3000, danaKempen: 1500, asas: 0.65, pertahanan: 0.003, maks: 0.95, persepsi: -6, pertahananNaik: 5,
              gagal: { persepsi: 3, etika: 8 } },
    SIDANG: { ap: 1, asas: 0.45, integriti: 0.004, maks: 0.85, persepsi: -4, skor: 4, reputasi: 2,
              gagal: { persepsi: 6, skor: -3, reputasi: -2, stress: 5 } },
    DIAM: { persepsi: 8, belia: -6, undi: -2 },
    LATIH: { dana: 3000, pertahanan: 10, jeda: 2 }
  };
  var KRISIS = [
    { id: 'video', ikon: '🎬', tajuk: 'Video ucapan anda disunting dan tular', huraian: 'Klip pendek ucapan anda dipotong dan diberi sari kata yang memutar belit maksud. Ia dikongsi beribu kali dalam sehari.' },
    { id: 'dokumen', ikon: '🧾', tajuk: 'Dokumen palsu: dakwaan salah guna dana program', huraian: 'Tangkap layar dokumen yang kononnya menunjukkan dana program kebajikan disalurkan kepada syarikat kenalan anda. Dokumen itu tidak sahih, tetapi sudah tular.' },
    { id: 'petikan', ikon: '💬', tajuk: 'Kenyataan anda dipetik separuh', huraian: 'Sebahagian kenyataan anda dalam forum dipetik tanpa konteks sehingga kedengaran seperti menghina golongan petani.' },
    { id: 'akaun', ikon: '👤', tajuk: 'Akaun palsu menyamar sebagai anda', huraian: 'Satu akaun media sosial menggunakan nama dan gambar anda untuk menyiarkan kenyataan yang menyinggung masyarakat setempat.' },
    { id: 'gambar', ikon: '📷', tajuk: 'Gambar lama disalah konteks', huraian: 'Gambar anda di sebuah majlis bertahun lalu dikaitkan dengan individu yang kini disiasat. Kapsyen tular mendakwa anda rakan niaganya.' },
    { id: 'keluarga', ikon: '🏠', tajuk: 'Fitnah tentang ahli keluarga', huraian: 'Hantaran tular mendakwa ahli keluarga anda mendapat kontrak kerajaan tanpa tender. Tiada bukti dikemukakan.' }
  ];
  var KETERUKAN = { 1: 'Sederhana', 2: 'Serius', 3: 'Sangat serius' };

  function dasar() { return { pertahanan: CONFIG.PERTAHANAN_AWAL, krisis: null, akhir: -999, kempenKunci: null, latihAkhir: -999, sejarah: [] }; }
  function ambil(p) {
    var b = dasar(), d = p && p.tular && typeof p.tular === 'object' ? p.tular : {};
    for (var f in b) { if (d[f] === undefined) { d[f] = b[f]; } }
    return d;
  }
  function cari(id) { return KRISIS.filter(function (x) { return x.id === id; })[0] || null; }
  function layak(p) { var M = MD(); return !!(p && !p.tamat && M && M.aktif && M.aktif(p)); }
  function kempenAktif(p) { var P = PRU(), a = P && P.getPRU ? P.getPRU(p).aktif : null; return a && a.fasa === 'kempen' ? a : null; }
  function media(p) { var M = MD(); return M && M.getMedia ? M.getMedia(p) : { persepsi: 35, belia: 40 }; }
  function lindung(t) { return 1 - clamp(t.pertahanan, 0, 100) / CONFIG.LINDUNG; }
  function skorIntegriti(p) { var I = IG(); return I && I.getIntegriti ? I.getIntegriti(p).skor : 70; }
  function rng(o, p, tag) { return (o && o.rng) || S().rngBerbenih(String(p.id) + '|tular|' + tag + '|' + idx(p)); }

  /** Ringkasan untuk paparan. */
  function keadaan(p) {
    var t = ambil(p), m = media(p), k = t.krisis, def = k ? cari(k.id) : null;
    return { cyberDefenseScore: Math.round(t.pertahanan), publicPerception: 100 - Math.round(m.persepsi), belia: Math.round(m.belia), mediaCrisisActive: !!k,
      krisis: k && def ? { id: k.id, ikon: def.ikon, tajuk: def.tajuk, huraian: def.huraian, keterukan: k.k, keterukanNama: KETERUKAN[k.k], konteks: k.konteks, dipapar: !!k.dipapar, pilihan: pilihan(p, t, k) } : null,
      latih: statusLatih(p, t) };
  }
  /** Pilihan tindak balas dengan kos, peluang dan kesan (untuk popup). */
  function pilihan(p, t, k) {
    var a = k.konteks === 'kempen' ? kempenAktif(p) : null, L = lindung(t), C = CONFIG;
    var kos = a ? C.KONTRA.danaKempen * k.k : C.KONTRA.dana * k.k, dana = a ? Number(a.campaignFunds) || 0 : Number(p.myr) || 0;
    var pk = Math.round(clamp(C.KONTRA.asas + t.pertahanan * C.KONTRA.pertahanan, 0, C.KONTRA.maks) * 100);
    var ps = Math.round(clamp(C.SIDANG.asas + skorIntegriti(p) * C.SIDANG.integriti, 0, C.SIDANG.maks) * 100);
    return [
      { id: 'kontra', nama: '📣 Lancar Kontra-Naratif (agensi PR & pasukan digital)', kos: kos, sumber: a ? 'dana kempen' : 'Dana', peluang: pk,
        teks: 'Kos RM ' + kos.toLocaleString('ms-MY') + ' (' + (a ? 'dana kempen' : 'Dana') + ') · berjaya ' + pk + '%: persepsi negatif ' + C.KONTRA.persepsi * k.k + '%, pertahanan digital +' + C.KONTRA.pertahananNaik + ' · gagal: dikesan sebagai kempen berbayar, persepsi negatif +' + Math.round(C.KONTRA.gagal.persepsi * k.k * L) + '% dan risiko Tataetika',
        boleh: dana >= kos, sebab: dana >= kos ? '' : (a ? 'Dana kempen tidak cukup.' : 'Dana tidak cukup.') },
      { id: 'sidang', nama: '🎤 Adakan Sidang Media Terbuka', peluang: ps,
        teks: (a ? 'Tiada kos' : 'Kos ' + C.SIDANG.ap + ' AP') + ' · berjaya ' + ps + '% (ikut Integriti Parti): persepsi negatif ' + C.SIDANG.persepsi * k.k + '%, Integriti +' + C.SIDANG.skor + ', Reputasi +' + C.SIDANG.reputasi + ' · silap cakap: persepsi negatif +' + Math.round(C.SIDANG.gagal.persepsi * k.k * L) + '%, Integriti ' + C.SIDANG.gagal.skor + ', Reputasi ' + C.SIDANG.gagal.reputasi,
        boleh: a || (Number(p.ap) || 0) >= C.SIDANG.ap, sebab: 'AP tidak cukup.' },
      { id: 'diam', nama: '🤐 Diam, biarkan berlalu',
        teks: 'Tiada kos · persepsi negatif +' + Math.round(C.DIAM.persepsi * k.k * L) + '%, Sokongan Belia ' + Math.round(C.DIAM.belia * k.k * L) + (a ? ', sokongan pengundi ' + Math.round(C.DIAM.undi * k.k * L * 10) / 10 + '%' : ''),
        boleh: true, sebab: '' }
    ];
  }
  function statusLatih(p, t) {
    var C = CONFIG.LATIH, baki = C.jeda - (idx(p) - t.latihAkhir);
    if (!layak(p)) { return { boleh: false, sebab: 'Perlu memegang jawatan atau menjadi wakil rakyat.' }; }
    if (baki > 0) { return { boleh: false, sebab: 'Boleh dilatih semula dalam ' + baki + ' bulan.' }; }
    if (t.pertahanan >= 100) { return { boleh: false, sebab: 'Pertahanan digital sudah maksimum.' }; }
    if ((Number(p.myr) || 0) < C.dana) { return { boleh: false, sebab: 'Dana tidak cukup.' }; }
    return { boleh: true, sebab: '', dana: C.dana, naik: C.pertahanan };
  }

  /** Cipta krisis (dalaman). */
  function cipta(p, t, r, konteks) {
    var baru = t.sejarah.slice(-3).map(function (h) { return h.id; }), calon = KRISIS.filter(function (x) { return baru.indexOf(x.id) < 0; });
    var def = calon[Math.floor(r() * calon.length)] || KRISIS[0], k = 1 + Math.floor(r() * 3);
    var a = konteks === 'kempen' ? kempenAktif(p) : null;
    t.krisis = { id: def.id, k: k, konteks: konteks, tahun: p.tahun, bulan: p.bulan, hari: a ? a.hari : null, dipapar: false };
    t.akhir = idx(p);
    return def;
  }

  /** Kesan pilihan. Pulang { ok, mesej, jaya }. */
  function jawab(id, o) {
    var Sv = S(), p = Sv.loadPlayer(), t = ambil(p), k = t.krisis;
    if (!k) { return { ok: false, ralat: 'Tiada krisis tular.' }; }
    var op = pilihan(p, t, k).filter(function (x) { return x.id === id; })[0];
    if (!op) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (!op.boleh) { return { ok: false, ralat: op.sebab }; }
    var r = rng(o, p, 'jawab'), C = CONFIG, L = lindung(t), m = media(p), a = k.konteks === 'kempen' ? kempenAktif(p) : null;
    var kes = {}, patch = {}, mesej, jaya = null, skor = 0, etika = 0, stress = 0, undi = 0, def = cari(k.id);
    if (id === 'kontra') {
      jaya = r() < op.peluang / 100;
      if (a) { a.campaignFunds -= op.kos; } else { kes.myr = -op.kos; }
      if (jaya) { m.persepsi = clamp(m.persepsi + C.KONTRA.persepsi * k.k, 0, 100); t.pertahanan = clamp(t.pertahanan + C.KONTRA.pertahananNaik, 0, 100); mesej = 'Kontra-naratif berjaya: fakta sebenar tersebar lebih luas daripada fitnah. Persepsi negatif kini ' + m.persepsi + '%.'; }
      else { m.persepsi = clamp(m.persepsi + Math.round(C.KONTRA.gagal.persepsi * k.k * L), 0, 100); etika = C.KONTRA.gagal.etika; mesej = 'Kontra-naratif gagal: netizen mendedahkan ia kempen berbayar. Persepsi negatif kini ' + m.persepsi + '%.'; }
    } else if (id === 'sidang') {
      jaya = r() < op.peluang / 100;
      if (!a) { kes.ap = -C.SIDANG.ap; }
      if (jaya) { m.persepsi = clamp(m.persepsi + C.SIDANG.persepsi * k.k, 0, 100); skor = C.SIDANG.skor; kes.reputasi = C.SIDANG.reputasi; mesej = 'Sidang media meyakinkan: anda menjawab setiap dakwaan dengan bukti. Persepsi negatif kini ' + m.persepsi + '%.'; }
      else { var g = C.SIDANG.gagal; m.persepsi = clamp(m.persepsi + Math.round(g.persepsi * k.k * L), 0, 100); skor = g.skor; kes.reputasi = g.reputasi; stress = g.stress; mesej = 'Silap cakap dalam sidang media: satu jawapan anda pula menjadi klip tular baharu. Persepsi negatif kini ' + m.persepsi + '%.'; }
    } else {
      m.persepsi = clamp(m.persepsi + Math.round(C.DIAM.persepsi * k.k * L), 0, 100); m.belia = clamp(m.belia + Math.round(C.DIAM.belia * k.k * L), 0, 100);
      if (a) { undi = Math.round(C.DIAM.undi * k.k * L * 10) / 10; }
      mesej = 'Anda memilih untuk diam. Fitnah terus beredar tanpa jawapan: persepsi negatif kini ' + m.persepsi + '%, Sokongan Belia ' + m.belia + '%.';
    }
    if (a && undi) { a.voterSupport = clamp(Math.round((a.voterSupport + undi) * 10) / 10, 0, 100); }
    t.sejarah.push({ id: k.id, k: k.k, pilihan: id, jaya: jaya, tahun: p.tahun, bulan: p.bulan }); t.sejarah = t.sejarah.slice(-12); t.krisis = null;
    patch.tular = t; patch.media = m;
    if (a) { var pru = PRU().getPRU(p); pru.aktif = a; patch.pru = pru; }
    var res = Sv.applyEffects(kes, { kiraTindakan: false, patch: patch, log: { tindakan: 'tular_' + id, nama: 'Krisis tular: ' + (id === 'kontra' ? (jaya ? 'Kontra-naratif berjaya' : 'Kontra-naratif gagal') : id === 'sidang' ? (jaya ? 'Sidang media berjaya' : 'Sidang media, silap cakap') : 'Diam'), peringkat: 'ahli' } });
    if (!res || !res.ok) { return { ok: false, ralat: res ? res.ralat : 'Gagal disimpan.' }; }
    var I = IG(); if (I && I.ubahSkor && skor) { I.ubahSkor(skor, 'Krisis tular: sidang media'); }
    var St = ST(); if (St && St.laras && stress) { St.laras({ stress: stress }); }
    var E = ET(); if (E && E.selepasAcara && etika) { try { var eo = E.selepasAcara(Sv.loadPlayer(), { risiko: etika }, { rng: r }); if (eo && eo.etika) { Sv.applyEffects({}, { kiraTindakan: false, patch: { etika: eo.etika } }); } } catch (eE) { /* abaikan */ } }
    return { ok: true, jaya: jaya, mesej: mesej };
  }

  /** Tandakan popup sudah dipapar (supaya tidak muncul berulang). */
  function tandaDipapar() {
    var Sv = S(), p = Sv.loadPlayer(), t = ambil(p); if (!t.krisis || t.krisis.dipapar) { return false; }
    t.krisis.dipapar = true; return !!Sv.applyEffects({}, { kiraTindakan: false, patch: { tular: t } }).ok;
  }

  /** Latih pasukan pertahanan digital: Dana -> pertahanan. */
  function latih() {
    var Sv = S(), p = Sv.loadPlayer(), t = ambil(p), st = statusLatih(p, t);
    if (!st.boleh) { return { ok: false, ralat: st.sebab }; }
    t.pertahanan = clamp(t.pertahanan + CONFIG.LATIH.pertahanan, 0, 100); t.latihAkhir = idx(p);
    var res = Sv.applyEffects({ myr: -CONFIG.LATIH.dana }, { kiraTindakan: false, patch: { tular: t }, log: { tindakan: 'tular_latih', nama: 'Latih pasukan pertahanan digital', peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: 'Pasukan pertahanan digital dilatih: semak fakta pantas, pemantauan akaun palsu dan saluran rasmi. Pertahanan digital kini ' + t.pertahanan + '.' } : { ok: false, ralat: res.ralat };
  }

  /** Bulanan (rantaian kalendar): krisis tidak dijawab = diam; susut pertahanan; peluang krisis baharu (bukan semasa kempen). */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || !layak(p)) { return { peristiwa: ev }; }
    if (ambil(p).krisis && (ambil(p).krisis.tahun !== p.tahun || ambil(p).krisis.bulan !== p.bulan) && !kempenAktif(p)) {
      var lama = cari(ambil(p).krisis.id), rj = jawab('diam', o);
      if (rj.ok) { ev.push({ jenis: 'tular', mesej: 'Krisis tular "' + (lama ? lama.tajuk : '') + '" tidak dijawab. ' + rj.mesej }); }
      p = Sv.loadPlayer();
    }
    var t = ambil(p), r = rng(o, p, 'bulan'), C = CONFIG.BULANAN, m = media(p), E = ET(), buruk = E && E.getEtika(p).status !== 'baik';
    t.pertahanan = clamp(t.pertahanan - CONFIG.PERTAHANAN_SUSUT, 0, 100);
    var MDb = MD(), berita = !MDb || !MDb.bolehBerita || MDb.bolehBerita(p);                    // v14.51: satu kitaran berita sebulan
    if (!t.krisis && !kempenAktif(p) && berita && idx(p) - t.akhir >= C.jeda) {
      var peluang = clamp(C.asas + (m.persepsi - 35) * C.persepsi + (buruk ? C.etikaBuruk : 0) - t.pertahanan * C.pertahanan, C.min, C.maks);
      if (r() < peluang) { if (MDb && MDb.tandaBerita) { MDb.tandaBerita('tular'); } var d = cipta(p, t, r, 'bulanan'); ev.push({ jenis: 'tular', mesej: d.ikon + ' Krisis tular: ' + d.tajuk + '. Pilih tindak balas anda sebelum bulan depan.' }); }
    }
    Sv.applyEffects({}, { kiraTindakan: false, patch: { tular: t } });
    return { peristiwa: ev };
  }

  /** Setiap hari kempen (dipanggil oleh pru.js selepas tindakan kempen disimpan): kerosakan krisis kempen yang belum dijawab, atau peluang krisis baharu (sekali sekempen). */
  function hariKempen(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p || p.tamat) { return null; }
    var a = kempenAktif(p); if (!a || a.campaignDaysLeft <= 0) { return null; }
    var t = ambil(p), C = CONFIG.KEMPEN, L = lindung(t), pru = PRU().getPRU(p), kunci = (a.kerusi ? a.kerusi.nama : '') + '|' + pru.tahunPRU + '|' + pru.bulanPRU;
    if (t.krisis && t.krisis.konteks === 'kempen') {
      var m = media(p), u = Math.round(C.harian.undi * t.krisis.k * L * 10) / 10;
      m.persepsi = clamp(m.persepsi + Math.round(C.harian.persepsi * L), 0, 100); a.voterSupport = clamp(Math.round((a.voterSupport - u) * 10) / 10, 0, 100); pru.aktif = a;
      Sv.applyEffects({}, { kiraTindakan: false, patch: { media: m, pru: pru } });
      return { baru: false, mesej: 'Fitnah tular belum dijawab: sokongan pengundi −' + u + '% hari ini.' };
    }
    if (t.krisis || t.kempenKunci === kunci) { return null; }
    var r = (o && o.rng) || Sv.rngBerbenih(String(p.id) + '|tular|kempen|' + kunci + '|' + a.hari);
    if (r() >= clamp(C.asas - t.pertahanan * C.pertahanan, C.min, 1)) { return null; }
    var d = cipta(p, t, r, 'kempen'); t.kempenKunci = kunci;
    Sv.applyEffects({}, { kiraTindakan: false, patch: { tular: t } });
    return { baru: true, mesej: d.ikon + ' Krisis tular semasa kempen: ' + d.tajuk + '.' };
  }

  return { CONFIG: CONFIG, KRISIS: KRISIS, ambil: ambil, keadaan: keadaan, jawab: jawab, latih: latih, tandaDipapar: tandaDipapar, prosesBulan: prosesBulan, hariKempen: hariKempen,
    _cipta: function (konteks, o) { var Sv = S(), p = Sv.loadPlayer(), t = ambil(p); var d = cipta(p, t, (o && o.rng) || Math.random, konteks || 'bulanan'); Sv.applyEffects({}, { kiraTindakan: false, patch: { tular: t } }); return d; } };
});
/* js/tular-ui.js */
;/* ==========================================================================
   Nusa Politik — js/tular-ui.js   (v12.9)
   Popup krisis tular + kad "Pertahanan Digital" (tab Tindakan; juga tab Pilihan Raya semasa krisis kempen).
   Logik dalam js/tular.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var T = W.MyPolitikTular, S = W.MyPolitikSave;
  if (!T || !S) { return; }
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function meter(label, n, baik) {
    var w = Math.max(0, Math.min(100, n)), warna = baik ? (w >= 60 ? 'var(--success)' : w >= 40 ? 'var(--warning)' : 'var(--danger)') : 'var(--info, #2B6CB0)';
    return '<div class="loy__row"><div class="loy__label"><span>' + esc(label) + '</span><b>' + w + '%</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + w + '"><div class="progress__bar" style="width:' + w + '%;background:' + warna + '"></div></div></div>';
  }
  function htmlPilihan(k) {
    return '<ul class="acara__pil">' + k.pilihan.map(function (o) {
      return '<li><button type="button" class="acara__opsi" data-tular="' + esc(o.id) + '" data-pilih="' + esc(o.id) + '"' + (o.boleh ? '' : ' disabled') + '><b>' + esc(o.nama) + '</b><small class="acara__kesan">' + esc(o.teks) + '</small>' + (o.boleh ? '' : '<small class="acara__kesan" style="color:var(--danger)">' + esc(o.sebab) + '</small>') + '</button></li>';
    }).join('') + '</ul>';
  }
  function htmlKrisis(k) {
    return '<p class="note" style="margin-top:10px"><b><span aria-hidden="true">' + esc(k.ikon) + '</span> <span>' + esc(k.tajuk) + '</span></b></p><p class="note"><span>Keterukan:</span> <b>' + esc(k.keterukanNama) + '</b>' + (k.konteks === 'kempen' ? ' <span>· semasa kempen</span>' : '') + '</p><p>' + esc(k.huraian) + '</p>' +
      (k.konteks === 'kempen' ? '<p class="note" style="color:var(--danger)">Setiap hari kempen tanpa jawapan, sokongan pengundi terus susut.</p>' : '<p class="note">Jawab sebelum bulan depan. Jika tidak, ia dikira sebagai diam.</p>');
  }
  /** Kad pertahanan digital + krisis aktif. jenis 'pilihanraya': hanya jika krisis kempen aktif. */
  function kad(p, jenis, dalam) {
    try {
      var k = T.keadaan(p); if (!k) { return ''; }
      if (dalam) {   // v14.51: dalam kad Media & Imej (tanpa meter berasingan)
        if (k.krisis) { return '<div class="tl-kad tl-dalam"><b>🚨 <span>Krisis Tular</span></b>' + htmlKrisis(k.krisis) + htmlPilihan(k.krisis) + '</div>'; }
        if (!k.latih.boleh && /jawatan atau menjadi wakil/.test(k.latih.sebab)) { return ''; }
        return '<div style="margin-top:6px"><button type="button" class="btn btn--sm" data-tular-latih' + (k.latih.boleh ? '' : ' disabled') + '>🛡️ Latih pasukan pertahanan digital (RM ' + T.CONFIG.LATIH.dana.toLocaleString('ms-MY') + ', +' + T.CONFIG.LATIH.pertahanan + ')</button>' + (k.latih.boleh ? '' : ' <small class="note">' + esc(k.latih.sebab) + '</small>') + '</div>';
      }
      if (jenis === 'pilihanraya' && !(k.krisis && k.krisis.konteks === 'kempen')) { return ''; }
      if (!k.krisis && !k.latih.boleh && /jawatan atau menjadi wakil/.test(k.latih.sebab)) { return ''; }
      var h = '<section class="card tl-kad" aria-labelledby="tl-tajuk"><h2 class="card__title" id="tl-tajuk" style="margin:0 0 4px">' + (k.krisis ? '🚨 Krisis Tular' : '🛡️ Pertahanan Digital') + '</h2>' +
        meter('Pertahanan digital', k.cyberDefenseScore, true) + meter('Imej Awam', k.publicPerception, true) + meter('Sokongan Belia', k.belia, true);
      if (k.krisis) { h += htmlKrisis(k.krisis) + htmlPilihan(k.krisis); }
      else {
        h += '<p class="note">Pertahanan digital mengurangkan peluang dan kesan fitnah tular, dan menaikkan peluang kontra-naratif berjaya. Susut 2 sebulan.</p>' +
          '<button type="button" class="btn btn--sm" data-tular-latih' + (k.latih.boleh ? '' : ' disabled') + '>🛡️ Latih pasukan pertahanan digital (RM ' + T.CONFIG.LATIH.dana.toLocaleString('ms-MY') + ', +' + T.CONFIG.LATIH.pertahanan + ')</button>' +
          (k.latih.boleh ? '' : ' <small class="note">' + esc(k.latih.sebab) + '</small>');
      }
      return h + '</section>';
    } catch (e) { return ''; }
  }
  function jawab(id) {
    var r = T.jawab(id);
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false || id === 'diam' ? 'ralat' : 'ok') : 'ralat'); }
    if (U().render) { U().render(); }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-tular],[data-tular-latih]') : null;
    if (!b || b.disabled || b.closest('#modal')) { return; }                 // butang dalam popup diurus oleh modal()
    if (b.hasAttribute('data-tular-latih')) { var r = T.latih(); if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } return; }
    jawab(b.getAttribute('data-tular'));
  });

  /* Popup: muncul sekali bagi setiap krisis baharu, apabila tiada modal lain terbuka. */
  var sibuk = false;
  function semakPopup() {
    if (sibuk) { return; }
    var p = S.loadPlayer(), k = p && T.keadaan(p), m = W.document.getElementById('modal');
    if (!k || !k.krisis || k.krisis.dipapar || !U().modal) { return; }
    if (m && m.classList.contains('is-open')) { W.setTimeout(semakPopup, 1500); return; }
    sibuk = true; T.tandaDipapar();
    U().modal({ tajuk: '🚨 Krisis Tular di Media Sosial', isi: htmlKrisis(k.krisis) + htmlPilihan(k.krisis), butang: [{ label: 'Fikir dahulu', nilai: null, kelas: 'btn--ghost' }] })
      .then(function (pil) { sibuk = false; if (pil && pil !== 'true' && pil !== 'null') { jawab(pil); } else if (U().render) { U().render(); } }, function () { sibuk = false; });
  }
  S.subscribe(function () { W.setTimeout(semakPopup, 300); });
  if (W.document.readyState === 'loading') { W.document.addEventListener('DOMContentLoaded', function () { W.setTimeout(semakPopup, 1200); }); } else { W.setTimeout(semakPopup, 1200); }

  W.MyPolitikTularUI = { kad: kad, semakPopup: semakPopup };
})(window);
