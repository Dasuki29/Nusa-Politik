/* ==========================================================================
   Nusa Politik — js/sprm.js   (v14.40, maklum balas baris 44, mockup dipersetujui) — Kewangan Fasa 2: rasuah besar, SPRM, mahkamah, penjara
     💼 Tawaran rasuah besar: acara rawak (8% sebulan) bagi pemegang jawatan kerajaan; nilai ikut jawatan (EXCO RM 50 ribu - PM RM 5 juta).
        Tolak (Integriti Parti +3) · Terima (tunai, Risiko Siasatan +30, bukti tersimpan) · Lapor SPRM (Integriti +10, Reputasi +4, Penentang +5).
     ⚖️ Risiko Siasatan = risiko sendiri (rasuah, susut 1 sebulan) + 30% Risiko Audit harta (aset disembunyikan) + 30% risiko tadbir urus
        (maklumat dalaman, pengarah syarikat, jalan pintas kabinet). Risiko >= 50: peluang siasatan dibuka = (risiko - 40) / 200 sebulan.
     Kes 5 peringkat: siasatan -> ditahan reman (Stress +15, Reputasi -3) -> didakwa (jawatan kerajaan dilucutkan; pilih pembelaan dan peguam)
        -> perbicaraan 3-6 bulan -> keputusan. Bebas: Risiko -30, Reputasi +3. Bersalah: denda 5 x nilai rasuah (min RM 10,000) dan penjara
        (1-15 tahun; tawar pengakuan = separuh, segera); penjara >= 1 tahun: hilang kerusi dan hilang kelayakan bertanding 5 tahun selepas bebas (Perkara 48).
     🔒 Penjara: AP 0 setiap bulan, tiada elaun / jawatan kerajaan; rayuan (RM 100,000, sekali, 25%), pengampunan (selepas separuh hukuman,
        sekali setahun), memoir penjara (sekali: Reputasi +2, Sokongan Akar Umbi +3).
   State p.sprm = { risiko, bukti:[{nilai,tahun,bulan,sumber}], tawaran, kes, penjara, hilangLayak, sejarah }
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
    RISIKO: { susut: 1, harta: 0.3, tadbir: 0.3, ambang: 50, dasar: 40, bahagi: 200, tutup: 0.6, tutupTolak: 20 },
    REMAN: { stress: 15, reputasi: -3 },
    PEGUAM: [{ id: 'tiada', nama: 'Peguam bela percuma', kos: 0, bonus: 0 }, { id: 'biasa', nama: 'Firma guaman', kos: 50000, bonus: 0.1 }, { id: 'kanan', nama: 'Peguam kanan', kos: 150000, bonus: 0.2 }, { id: 'ternama', nama: 'Peguam ternama', kos: 400000, bonus: 0.3 }],
    BELA: [{ id: 'bicara', nama: 'Bicara penuh' }, { id: 'tawar', nama: 'Tawar pengakuan' }, { id: 'politik', nama: 'Dakwa "pendakwaan politik"', akar: 5, reputasi: -5 }],
    BICARA: { min: 3, maks: 6, asas: 0.35, tanpaBukti: 0.3, perBukti: 0.1, min_: 0.05, maks_: 0.9 },
    HUKUM: { denda: 5, dendaMin: 10000, tahunPer: 200000, tahunMin: 1, tahunMaks: 15, layak: 5 },
    PENJARA: { rayuan: { kos: 100000, peluang: 0.25 }, ampun: { asas: 0.15, kerajaan: 0.15, istana: 0.2 }, memoir: { reputasi: 2, akar: 3 } }
  };

  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : (p.kabinet || {}); }
  function getSPRM(p) {
    var x = p && p.sprm && typeof p.sprm === 'object' ? salin(p.sprm) : {};
    x.risiko = clamp(Number(x.risiko) || 0, 0, 100); x.bukti = Array.isArray(x.bukti) ? x.bukti : []; x.sejarah = Array.isArray(x.sejarah) ? x.sejarah.slice(-12) : [];
    x.tawaran = x.tawaran || null; x.kes = x.kes || null; x.penjara = x.penjara || null; x.hilangLayak = x.hilangLayak || null;
    return x;
  }
  function rekod(x, p, t) { x.sejarah = x.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, teks: t }]).slice(-12); }
  function simpan(x, kesan, log, patch) { return S().applyEffects(kesan || {}, { kiraTindakan: !!log, pindahan: true, patch: Object.assign({ sprm: x }, patch || {}), log: log }); }
  /** Risiko Siasatan berkesan (0-100). */
  function risiko(p) {
    var x = getSPRM(p), Hh = H(), I = IG(), R = CONFIG.RISIKO;
    var ha = Hh ? Hh.getHarta(p).risikoAudit : 0, ta = I && I.getIntegriti ? Number(I.getIntegriti(p).risiko) || 0 : 0;
    return clamp(Math.round(x.risiko + ha * R.harta + ta * R.tadbir), 0, 100);
  }
  function nilaiRasuah(x) { return x.bukti.reduce(function (t, b) { return t + (Number(b.nilai) || 0); }, 0); }
  function dipenjara(p) { var x = p && p.sprm; return !!(x && x.penjara && idx(p) < x.penjara.hingga); }
  /** Sebab hilang kelayakan bertanding (js/pru.js kelayakan), atau ''. */
  function hilangLayak(p) {
    var x = p && p.sprm; if (!x) { return ''; }
    if (dipenjara(p)) { return 'Sedang menjalani hukuman penjara'; }
    return x.hilangLayak && idx(p) < x.hilangLayak.hingga ? 'Hilang kelayakan bertanding hingga ' + tb(x.hilangLayak.hingga) + ' (Perkara 48)' : '';
  }

  /* ---------- 💼 Tawaran rasuah ---------- */
  function jawabTawaran(pil) {
    var p = S().loadPlayer(), x = getSPRM(p), t = x.tawaran, T = CONFIG.TAWARAN; if (!t) { return { ok: false, ralat: 'Tiada tawaran menunggu.' }; }
    var sn = CONFIG.SENARIO.filter(function (s) { return s.id === t.id; })[0] || CONFIG.SENARIO[0], kesan = {}, mesej, I = IG();
    x.tawaran = null;
    if (pil === 'tolak') { mesej = 'Tawaran ditolak: Integriti Parti +' + T.tolak + '.'; rekod(x, p, 'Tolak rasuah: ' + sn.nama); }
    else if (pil === 'terima') { kesan.myr = t.nilai; x.risiko = clamp(x.risiko + T.risiko, 0, 100); x.bukti.push({ nilai: t.nilai, tahun: p.tahun, bulan: p.bulan, sumber: sn.nama }); mesej = 'Wang ' + rm(t.nilai) + ' diterima. Risiko Siasatan +' + T.risiko + '; bukti transaksi kini wujud.'; rekod(x, p, 'Terima rasuah ' + rm(t.nilai)); }
    else if (pil === 'lapor') { kesan.reputasi = T.lapor.reputasi; kesan.kesetiaan = { penentang: T.lapor.penentang }; mesej = 'Tawaran dilaporkan kepada SPRM: Integriti Parti +' + T.lapor.skor + ', Reputasi +' + T.lapor.reputasi + '. Pihak yang dilaporkan kini memusuhi anda.'; rekod(x, p, 'Lapor rasuah kepada SPRM'); }
    else { x.tawaran = t; return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var r = simpan(x, kesan, { tindakan: 'sprm_tawaran', nama: sn.nama + ': ' + pil, peringkat: 'ahli' });
    if (r.ok && I && I.ubahSkor) { if (pil === 'tolak') { I.ubahSkor(T.tolak, 'Menolak tawaran rasuah'); } if (pil === 'lapor') { I.ubahSkor(T.lapor.skor, 'Melaporkan tawaran rasuah kepada SPRM'); } }
    return r.ok ? { ok: true, mesej: mesej } : r;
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
    return clamp(Bc.asas + G.bonus + (n ? -Bc.perBukti * n : Bc.tanpaBukti), Bc.min_, Bc.maks_);
  }
  function hukuman(x, tawar) {
    var H_ = CONFIG.HUKUM, nilai = nilaiRasuah(x), thn = clamp(Math.round(nilai / H_.tahunPer) + 1, H_.tahunMin, H_.tahunMaks);
    if (tawar) { thn = Math.max(H_.tahunMin, Math.floor(thn / 2)); }
    return { denda: Math.max(H_.dendaMin, nilai * H_.denda), tahun: thn };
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
  function peluangAmpun(p) {
    var A = CONFIG.PENJARA.ampun, R = PRU(), gov = R && R.kerajaanSemasa ? R.kerajaanSemasa(p, 'MP') !== false : false, P = PPM(), hub = 50;
    try { if (P && P.getPPM && p.ppm) { hub = P.getPPM(p).istana.hub; } } catch (e) { /* tiada */ }
    return clamp(A.asas + (gov ? A.kerajaan : 0) + A.istana * hub / 100, 0, 0.6);
  }
  function bolehAmpun(p, x) { if (!dipenjara(p)) { return 'Anda tidak dipenjara.'; } var j = x.penjara; if (idx(p) - j.mula < (j.hingga - j.mula) / 2) { return 'Pengampunan selepas separuh hukuman (' + tb(Math.ceil(j.mula + (j.hingga - j.mula) / 2)) + ').'; } if (j.ampun === p.tahun) { return 'Permohonan pengampunan sekali setahun.'; } return ''; }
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
    var r = simpan(x, { reputasi: M.reputasi, kesetiaan: { akarUmbi: M.akar } }, { tindakan: 'sprm_memoir', nama: 'Memoir penjara', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Memoir penjara diterbitkan: Reputasi +' + M.reputasi + ', Sokongan Akar Umbi +' + M.akar + ' (simpati).' } : r;
  }

  /* ---------- Bulanan (calendar.js, selepas harta / kewangan) ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var x = getSPRM(p), r = rng(o), C = CONFIG, ini = idx(p), kesan = {}, patch = {}, lucut = '';
    /* penjara */
    if (x.penjara) {
      if (ini >= x.penjara.hingga) { ev.push({ jenis: 'sprm', mesej: 'Anda dibebaskan dari penjara. ' + (x.hilangLayak ? 'Hilang kelayakan bertanding hingga ' + tb(x.hilangLayak.hingga) + ' (Perkara 48).' : '') }); x.penjara = null; rekod(x, p, 'Dibebaskan dari penjara'); }
      else { kesan.ap = -(Number(p.ap) || 0); }
      Sv.applyEffects(kesan, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: { sprm: x } });
      return { peristiwa: ev };
    }
    x.risiko = clamp(x.risiko - C.RISIKO.susut, 0, 100);
    /* tawaran rasuah */
    var k = kab(p), nilaiAsas = k.hasGovernmentRole ? C.TAWARAN.nilai[k.roleLevel] : 0;
    if (x.tawaran && x.tawaran.bulan < ini) { x.tawaran = null; }
    if (!x.tawaran && !x.kes && nilaiAsas && r() < C.TAWARAN.peluang) {
      var sn = C.SENARIO[Math.floor(r() * C.SENARIO.length)], nilai = Math.round(nilaiAsas * (0.7 + r() * 0.6) / 1000) * 1000;
      x.tawaran = { id: sn.id, nilai: nilai, bulan: ini }; ev.push({ jenis: 'sprm', mesej: '💼 Tawaran rasuah: ' + sn.nama + ' menawarkan ' + rm(nilai) + '. Jawab di tab Harta › SPRM bulan ini.' });
    }
    /* kes */
    var rs = risiko(Object.assign({}, p, { sprm: x }));
    if (!x.kes) {
      if (rs >= C.RISIKO.ambang && r() < (rs - C.RISIKO.dasar) / C.RISIKO.bahagi) { x.kes = { tahap: 'siasat', mula: ini, nilai: nilaiRasuah(x) }; ev.push({ jenis: 'sprm', mesej: '⚖️ SPRM membuka kertas siasatan terhadap anda (Risiko Siasatan ' + rs + ').' }); rekod(x, p, 'Siasatan SPRM dibuka'); }
    } else if (x.kes.tahap === 'siasat') {
      if (x.bukti.length || rs >= 60 || r() >= C.RISIKO.tutup) { x.kes.tahap = 'reman'; kesan.reputasi = C.REMAN.reputasi; ev.push({ jenis: 'sprm', mesej: '🚔 Anda ditahan reman oleh SPRM. Stress +' + C.REMAN.stress + ', Reputasi ' + C.REMAN.reputasi + '.' }); rekod(x, p, 'Ditahan reman'); if (ST() && ST().laras) { ST().laras({ stress: C.REMAN.stress }); p = Sv.loadPlayer(); } }
      else { x.kes = null; x.risiko = clamp(x.risiko - C.RISIKO.tutupTolak, 0, 100); ev.push({ jenis: 'sprm', mesej: 'SPRM menutup siasatan: tiada kes untuk didakwa.' }); rekod(x, p, 'Siasatan ditutup'); }
    } else if (x.kes.tahap === 'reman') {
      x.kes.tahap = 'dakwa'; x.kes.dakwa = ini; lucut = 'Didakwa di mahkamah (SPRM)';
      ev.push({ jenis: 'sprm', mesej: '⚖️ Anda didakwa di mahkamah. Jawatan kerajaan dilucutkan. Pilih pembelaan di tab Harta › SPRM.' }); rekod(x, p, 'Didakwa di mahkamah');
    } else if (x.kes.tahap === 'dakwa' && ini - x.kes.dakwa >= 1) {
      x.kes.bela = 'bicara'; x.kes.peguam = 'tiada'; x.kes.tahap = 'bicara'; x.kes.tamat = ini + C.BICARA.min; ev.push({ jenis: 'sprm', mesej: 'Tiada pembelaan dipilih: perbicaraan bermula dengan peguam bela percuma.' });
    } else if (x.kes.tahap === 'bicara' && ini >= x.kes.tamat) {
      var tawar = x.kes.bela === 'tawar', bebas = !tawar && r() < peluangBebas(x);
      if (bebas) { kesan.reputasi = (kesan.reputasi || 0) + 3; x.risiko = clamp(x.risiko - 30, 0, 100); x.bukti = []; x.kes = null; ev.push({ jenis: 'sprm', mesej: '🎉 Mahkamah membebaskan anda daripada semua pertuduhan. Reputasi +3.' }); rekod(x, p, 'Dibebaskan oleh mahkamah'); }
      else {
        var hk = hukuman(x, tawar), bayar = Math.min(Math.max(0, Number(p.myr) || 0), hk.denda), hilang = lucutKerusi(p, patch);
        kesan.myr = -bayar; x.penjara = { mula: ini, hingga: ini + hk.tahun * 12, tahun: hk.tahun, rayuan: false, ampun: 0, memoir: false };
        x.hilangLayak = { hingga: ini + hk.tahun * 12 + C.HUKUM.layak * 12 }; x.kes = null; x.bukti = []; x.risiko = 0;
        ev.push({ jenis: 'sprm', mesej: '🔒 Mahkamah mendapati anda BERSALAH: denda ' + rm(hk.denda) + ' dan penjara ' + hk.tahun + ' tahun (bebas ' + tb(x.penjara.hingga) + ').' + (hilang.length ? ' Kerusi dilucutkan: ' + hilang.join(', ') + '.' : '') + ' Hilang kelayakan bertanding hingga ' + tb(x.hilangLayak.hingga) + '.' });
        rekod(x, p, 'Bersalah: penjara ' + hk.tahun + ' tahun'); lucut = 'Disabitkan kesalahan rasuah';
      }
    }
    Sv.applyEffects(kesan, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: Object.assign({ sprm: x }, patch) });
    if (lucut) { lucutKerajaan(lucut); }
    return { peristiwa: ev };
  }

  function keadaan(p) {
    var x = getSPRM(p), t = x.tawaran && x.tawaran.bulan === idx(p) ? x.tawaran : null, sn = t ? CONFIG.SENARIO.filter(function (s) { return s.id === t.id; })[0] : null, Hh = H(), I = IG();
    return { risiko: risiko(p), sendiri: x.risiko, hartaRisiko: Hh ? Hh.getHarta(p).risikoAudit : 0, tadbirRisiko: I && I.getIntegriti ? Number(I.getIntegriti(p).risiko) || 0 : 0,
      bukti: x.bukti.length, nilaiRasuah: nilaiRasuah(x), tawaran: t ? Object.assign({}, t, { nama: sn.nama, ikon: sn.ikon }) : null, kes: x.kes, peluangBebas: Math.round(peluangBebas(x) * 100),
      penjara: dipenjara(p) ? x.penjara : null, bebasLabel: x.penjara ? tb(x.penjara.hingga) : '', bakiBulan: x.penjara ? Math.max(0, x.penjara.hingga - idx(p)) : 0,
      ampunSebab: x.penjara ? bolehAmpun(p, x) : '', peluangAmpun: Math.round(peluangAmpun(p) * 100), hilangLayak: hilangLayak(p), sejarah: x.sejarah, tbLabel: tb };
  }

  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, getSPRM: getSPRM, risiko: risiko, dipenjara: dipenjara, hilangLayak: hilangLayak, keadaan: keadaan,
    jawabTawaran: jawabTawaran, pilihBela: pilihBela, rayuan: rayuan, pengampunan: pengampunan, memoir: memoir, prosesBulan: prosesBulan, tb: tb };
});
