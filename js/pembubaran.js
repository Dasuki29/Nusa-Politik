/* ==========================================================================
   Nusa Politik — js/pembubaran.js   (v16.75, maklum balas baris 214, mockup v16-pembubaran dipersetujui)
   Pulangkan mandat kepada rakyat sebelum tamat penggal.
     1. Siapa: PM (Parlimen) dan MB / KM / Premier (DUN) memberi nasihat terus; Presiden dan Timbalan Presiden parti kerajaan memohon kepada PM;
        Presiden parti pembangkang atau Ketua Pembangkang mendesak melalui kempen.
     2. Had: bukan dalam 12 bulan pertama penggal, sekali setahun, tiada pilihan raya, darurat atau permohonan lain.
     3. Istana (atau Yang di-Pertua Negeri / Sultan bagi negeri) memutuskan pada bulan berikutnya. Tiada tokoh diraja dipaparkan.
     4. PM boleh meminta negeri sekutu mengadakan PRN serentak: kos kempen −20%.
     5. Selepas pilihan raya, pemohon berkongsi pujian atau kesalahan.
   State: p.pembubaran = { cuba, hub, mohon:{ jenis:'pru'|'prn', cara, idx, fasa:'istana'|'tarikh' }, nilai:{ jenis, cara, kerusi, idx }, akhir:{ hasil, tahun, bulan } }
   ANDAIAN: semua peluang dan kesan ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPembubaran = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PM() { return modul('MyPolitikPM', 'pm.js'); }
  function PPM() { return modul('MyPolitikPejabatPM', 'pejabat-pm.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(o) { return (o && o.rng) || Math.random; }
  function pct(r, n) { return r() * 100 < n; }

  var CONFIG = {
    BULAN: 12, JEDA: 12, AP: 2, MAJORITI: 112,
    HUJAH: {
      popular: { ikon: '📈', nama: 'Populariti sedang tinggi', asas: 45, syarat: 60 },
      mandat: { ikon: '⚖️', nama: 'Kerajaan tiada mandat kukuh', asas: 30, syarat: 127 },
      rakan: { ikon: '🔥', nama: 'Rakan gabungan mengugut keluar', asas: 35, syarat: 45 }
    }, SESUAI: 15, TAK_SESUAI: -15, TOLAK_HUB: -10,
    DESAK: { asas: 15, lemah: 10, tidakPopular: 10, reputasi: 1 },
    ISTANA: { asas: 85, baharu: -25, bulanBaharu: 24, krisis: -20, majoriti: -45, min: 10, maks: 95, reputasi: -3 },
    SERENTAK: { diskaun: 0.2 },
    HASIL: { besar: { reputasi: 5, gabungan: 10 }, kecil: { tekanan: 10, hub: -5 }, kalah: { reputasi: -8 } }
  };

  function ambil(p) { var x = p && p.pembubaran && typeof p.pembubaran === 'object' ? salin(p.pembubaran) : {}; x.hub = x.hub === undefined ? 50 : clamp(Number(x.hub) || 0, 0, 100); return x; }
  function simpan(x, kes, nama, patch, main) {
    return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ pembubaran: x }, patch || {}), log: nama ? { tindakan: 'pembubaran', nama: nama, peringkat: 'pusat' } : undefined });
  }
  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : {}; }
  function kerusi(p) { var k = p && p.kerusiNasional; return k ? { n: (Number(k.parti) || 0) + (Number(k.rakan) || 0), kerajaan: !!k.kerajaan } : null; }
  function timbalan(p) { return (p.jawatanList || []).some(function (j) { return j && j.kod === 'timbalan_presiden'; }); }

  /** Laluan yang terbuka kepada pemain: 'pm' | 'mb' | 'mohon' | 'desak' (kosong = tiada). */
  function laluan(p) {
    var o = [], k = kab(p), P = PR(); if (!p || p.tamat || !P) { return o; } var pres = P.adalahPresiden(p), kr = kerusi(p), bebas = P.dipecat(p);
    if (k.hasGovernmentRole && k.roleLevel === 'PERDANA_MENTERI') { return ['pm']; }
    if (k.hasGovernmentRole && k.roleLevel === 'MENTERI_BESAR') { o.push('mb'); }
    if (!bebas && kr && kr.kerajaan && (pres || timbalan(p))) { o.push('mohon'); }
    if (kr && !kr.kerajaan && (!bebas && pres || p.pembangkang && p.pembangkang.kp)) { o.push('desak'); }
    return o;
  }
  /** Bulan sejak mandat semasa bermula. */
  function mandat(p, jenis) {
    var pr = PR().getPRU(p), l = (pr.riwayat || []).filter(function (x) { return x && (jenis === 'prn' || x.jenis !== 'PRN'); }).pop(); return Math.max(0, idx(p) - (l ? l.tahun * 12 + l.bulan : Number(pr.mulaIdx) || 0));
  }
  function sebab(p, cara) {
    if (laluan(p).indexOf(cara) < 0) { return 'Jawatan anda tidak membenarkan tindakan ini.'; }
    var pr = PR().getPRU(p), x = ambil(p), jenis = cara === 'mb' ? 'prn' : 'pru', M = PM(); if (pr.aktif) { return 'Pilihan raya sedang berjalan.'; }
    if (pr.nasional && !pr.nasional.selesai) { return 'Selesaikan pembentukan kerajaan dahulu.'; } if (x.mohon) { return 'Permohonan sedang dipertimbangkan.'; }
    if (M && M.daruratAktif && M.daruratAktif(p)) { return 'Parlimen tidak boleh dibubarkan semasa darurat.'; } if (mandat(p, jenis) < CONFIG.BULAN) { return 'Tunggu 12 bulan selepas pilihan raya.'; }
    if (x.cuba && idx(p) - x.cuba < CONFIG.JEDA) { return 'Sekali setahun sahaja.'; } return '';
  }

  function popular(p) { var k = kab(p); return k.hasGovernmentRole && k.popularitiNasional !== undefined ? Math.round(Number(k.popularitiNasional) || 0) : Math.round(PP(p)); }
  function PP(p) { var M = modul('MyPolitikPopulariti', 'populariti.js'); return M && M.getPP ? Number(M.getPP(p).nilai) || 50 : Number(p.reputasi) || 50; }
  function dana(p) { var K = modul('MyPolitikKewanganParti', 'kewangan-parti.js'), k = null; try { k = K && K.keadaan(p); } catch (e) { k = null; } return clamp(Math.round(k ? k.dana / Math.max(1, k.calon.kos * 6) * 100 : (Number(p.myr) || 0) / 1000), 0, 100); }
  /** Kesediaan sebelum keputusan. Anggaran: 20 simulasi enjin pilihan raya sebenar, julat tengah 60%. */
  function sedia(p) {
    var kr = kerusi(p), P = PR(), l = [], r = S().rngBerbenih(String(p.id) + '|bubar|' + idx(p)); if (kr && P.janaNasional) { try { for (var i = 0; i < 20; i++) { var q = P.janaNasional(p, P.getPRU(p), null, { rng: r }, true); l.push(q.parti + q.rakan); } l.sort(function (a, b) { return a - b; }); } catch (e) { l = []; } }
    return { popular: popular(p), dana: dana(p), jentera: clamp(55 + Math.round((Number(p.kesetiaan && p.kesetiaan.akarUmbi) || 50) * 0.35), 40, 85), kerusi: kr ? kr.n : null, dari: l.length ? l[4] : null, hingga: l.length ? l[15] : null };
  }
  function sesuai(p, id) { var H = CONFIG.HUJAH[id], kr = kerusi(p); return id === 'popular' ? popular(p) >= H.syarat : id === 'mandat' ? !!kr && kr.n < H.syarat : (Number(PR().getPRU(p).hubunganGabungan) || 50) < H.syarat; }
  function peluangHujah(p, id) { return clamp(CONFIG.HUJAH[id].asas + (sesuai(p, id) ? CONFIG.SESUAI : CONFIG.TAK_SESUAI) + Math.round((ambil(p).hub - 50) / 5), 5, 90); }
  function peluangDesak(p) { var D = CONFIG.DESAK, lawan = 222 - kerusi(p).n; return D.asas + (lawan < 127 ? D.lemah : 0) + (PP(p) >= 55 ? D.tidakPopular : 0); }
  function peluangIstana(p, jenis, cara) {
    var I = CONFIG.ISTANA, n = I.asas, kr = kerusi(p), a = p.krisisNegara && p.krisisNegara.aktif, M = PPM(); if (mandat(p, jenis) < I.bulanBaharu) { n += I.baharu; } if (a && a.fasa !== 'amaran') { n += I.krisis; }
    if (jenis === 'pru' && kr && (kr.kerajaan ? kr.n : 222 - kr.n) < CONFIG.MAJORITI) { n += I.majoriti; } if (cara === 'pm' && p.ppm && M) { n += Math.min(0, Math.round((M.getPPM(p).istana.hub - 60) / 2)); }
    return clamp(n, I.min, I.maks);
  }
  /** Negeri bagi PRN serentak: [{ negeri, jawapan:'setuju'|'tolak'|'asing' }]. */
  function negeri(p) {
    var M = PPM(); if (!M || !M.kerajaanNegeri) { return []; } return M.CONFIG.NEGERI.map(function (n) { return { negeri: n, jawapan: /^(Sabah|Sarawak)$/.test(n) ? 'asing' : M.kerajaanNegeri(p, n) === 'sekutu' ? 'setuju' : 'tolak' }; });
  }

  function mula(p, x, cara, kes, nama, ok, lain) {
    x.cuba = idx(p); if (ok) { x.mohon = { jenis: cara === 'mb' ? 'prn' : 'pru', cara: cara, idx: idx(p), fasa: 'istana' }; }
    var h = simpan(x, kes, nama, lain, true); return h && h.ok ? null : { ok: false, ralat: h && h.ralat || 'Gagal menyimpan.' };
  }
  /** PM atau ketua kerajaan negeri: nasihat terus kepada Istana. */
  function nasihat() {
    var p = S().loadPlayer(), cara = laluan(p)[0] === 'pm' ? 'pm' : 'mb', e = sebab(p, cara); if (e) { return { ok: false, ralat: e }; }
    return mula(p, ambil(p), cara, {}, cara === 'pm' ? 'Nasihat pembubaran Parlimen dihantar' : 'Nasihat pembubaran DUN dihantar', true) || { ok: true, mesej: 'Nasihat dihantar. Keputusan pada bulan hadapan.' };
  }
  function mohon(id, o) {
    var p = S().loadPlayer(), e = sebab(p, 'mohon'); if (e) { return { ok: false, ralat: e }; } if (!CONFIG.HUJAH[id]) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if ((Number(p.ap) || 0) < CONFIG.AP) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var x = ambil(p), ya = pct(rng(o), peluangHujah(p, id)); if (!ya) { x.hub = clamp(x.hub + CONFIG.TOLAK_HUB, 0, 100); }
    return mula(p, x, 'mohon', { ap: -CONFIG.AP }, ya ? 'PM bersetuju membubarkan Parlimen' : 'PM menolak permohonan pembubaran', ya) || { ok: true, jaya: ya, mesej: ya ? 'PM bersetuju. Keputusan Istana pada bulan hadapan.' : 'PM menolak permohonan anda.' };
  }
  function desak(o) {
    var p = S().loadPlayer(), e = sebab(p, 'desak'); if (e) { return { ok: false, ralat: e }; } if ((Number(p.ap) || 0) < CONFIG.AP) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var ya = pct(rng(o), peluangDesak(p)); return mula(p, ambil(p), 'desak', { ap: -CONFIG.AP, reputasi: CONFIG.DESAK.reputasi }, ya ? 'Kerajaan tunduk kepada desakan pembubaran' : 'Kempen desak pembubaran Parlimen', ya) || { ok: true, jaya: ya, mesej: ya ? 'Kerajaan tunduk. Keputusan Istana pada bulan hadapan.' : 'Kerajaan enggan. Kempen anda mendapat perhatian.' };
  }

  function mulaPilihanRaya(p, m, o, serentak) {
    var P = PR(), x = ambil(p), kr = kerusi(p), pr = P.getPRU(p); delete x.mohon; x.nilai = { jenis: m.jenis, cara: m.cara, kerusi: kr ? kr.n : null, idx: idx(p) };
    if (m.jenis === 'pru' && pr.jenisPBB === 'PRN') { pr.jenisPBB = 'PRU'; } var h = simpan(x, {}, '', { pru: pr }); if (!h || !h.ok) { return { ok: false, ralat: h && h.ralat }; }
    var r = P.isytihar(m.jenis === 'prn' ? 'prn' : m.cara === 'pm' ? 'pm' : 'mandat', o); if (!r || !r.ok) { return { ok: false, ralat: 'Gagal membubarkan Parlimen.' }; }
    if (serentak && serentak.length) { var q = S().loadPlayer(), pq = P.getPRU(q); if (pq.aktif) { pq.aktif.serentak = serentak.slice(); S().applyEffects({}, { kiraTindakan: false, patch: { pru: pq } }); } }
    return { ok: true, jaya: true, peristiwa: r.peristiwa, mesej: m.jenis === 'prn' ? 'DUN dibubarkan. Pilihan raya negeri bermula.' : 'Parlimen dibubarkan. Pilihan raya umum bermula.' };
  }
  /** Selepas perkenan: ketua kerajaan mengumumkan tarikh (dan negeri sekutu yang serentak). */
  function umum(senarai, o) {
    var p = S().loadPlayer(), m = ambil(p).mohon; if (!m || m.fasa !== 'tarikh') { return { ok: false, ralat: 'Tiada perkenan pembubaran.' }; }
    var boleh = m.jenis === 'pru' ? negeri(p).filter(function (z) { return z.jawapan === 'setuju'; }).map(function (z) { return z.negeri; }) : []; return mulaPilihanRaya(p, m, o, boleh.filter(function (n) { return (senarai || []).indexOf(n) >= 0; }));
  }

  function nilaiHasil(p, x, ev) {
    var n = x.nilai, P = PR(), pr = P.getPRU(p), kr = kerusi(p), H = CONFIG.HASIL, hasil = ''; if (pr.aktif || pr.nasional && !pr.nasional.selesai || pr.wakilBuka === p.tahun + '-' + p.bulan) { return false; }
    if (idx(p) - n.idx < 1) { return false; } var kes = {}, patch = {};
    if (n.jenis === 'prn') { var kn = P.kerajaanSemasa ? P.kerajaanSemasa(p, 'ADUN') : null; if (kn === null) { delete x.nilai; return true; } hasil = kn ? 'besar' : 'kalah'; }
    else { if (!kr) { delete x.nilai; return true; } hasil = !kr.kerajaan ? 'kalah' : n.cara === 'desak' || kr.n >= n.kerusi ? 'besar' : 'kecil'; if (n.cara === 'desak' && hasil === 'kalah') { delete x.nilai; return true; } }
    if (hasil === 'besar') { kes.reputasi = H.besar.reputasi; pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + H.besar.gabungan, 0, 100); patch.pru = pr; if (n.cara === 'mohon') { x.hub = clamp(x.hub + 10, 0, 100); } }
    else if (hasil === 'kalah') { kes.reputasi = H.kalah.reputasi; } else if (n.cara === 'mohon') { x.hub = clamp(x.hub + H.kecil.hub, 0, 100); }
    delete x.nilai; x.akhir = { hasil: hasil, jenis: n.jenis, dahulu: n.kerusi, kini: kr ? kr.n : null, tahun: p.tahun, bulan: p.bulan }; simpan(x, kes, hasil === 'besar' ? 'Mandat rakyat diperkukuh' : hasil === 'kecil' ? 'Mandat rakyat mengecil' : 'Pembubaran awal memakan diri', patch);
    if (hasil === 'kecil' && KB().laras) { KB().laras({ tekanan: H.kecil.tekanan }); }
    ev.push({ jenis: 'pembubaran', mesej: hasil === 'besar' ? '🎉 Mandat rakyat diperkukuh. Reputasi +5, Hubungan gabungan +10.' : hasil === 'kecil' ? '😐 Kerajaan menang, tetapi dengan kerusi yang kurang. Tekanan Politik +10.' : '📉 Pembubaran awal memakan diri. Anda dipersalahkan: Reputasi −8.' }); return false;
  }
  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.pembubaran) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !p.pembubaran) { return { peristiwa: ev }; } var x = ambil(p), m = x.mohon, ubah = false, pr = PR().getPRU(p);
    if (x.nilai) { ubah = nilaiHasil(p, x, ev); if (!ubah && !x.nilai) { return { peristiwa: ev }; } }
    if (m && (pr.aktif || laluan(p).indexOf(m.cara) < 0)) { delete x.mohon; ubah = true; if (!pr.aktif) { ev.push({ jenis: 'pembubaran', mesej: 'Permohonan pembubaran gugur kerana jawatan anda berubah.' }); } m = null; }
    if (m && m.fasa === 'istana' && idx(p) > m.idx) {
      if (pct(rng(o), peluangIstana(p, m.jenis, m.cara))) {
        if (m.cara === 'pm' || m.cara === 'mb') { m.fasa = 'tarikh'; m.idx = idx(p); simpan(x, {}, 'Istana memperkenan pembubaran'); ev.push({ jenis: 'pembubaran', mesej: '👑 Istana memperkenan pembubaran. Umumkan tarikh pilihan raya dalam bulan ini.' }); return { peristiwa: ev }; }
        var r = mulaPilihanRaya(p, m, o); return { peristiwa: ev.concat(r.peristiwa || []) };
      }
      delete x.mohon; simpan(x, m.cara === 'pm' || m.cara === 'mb' ? { reputasi: CONFIG.ISTANA.reputasi } : {}, 'Istana tidak memperkenan pembubaran'); ev.push({ jenis: 'pembubaran', mesej: '👑 Istana tidak memperkenan pembubaran. Penggal diteruskan.' }); return { peristiwa: ev };
    }
    if (m && m.fasa === 'tarikh' && idx(p) > m.idx) { var q = mulaPilihanRaya(p, m, o); return { peristiwa: ev.concat(q.peristiwa || []) }; }
    if (x.hub !== 50) { x.hub += x.hub < 50 ? 1 : -1; ubah = true; }
    if (ubah) { simpan(x, {}, ''); } return { peristiwa: ev };
  }
  /** Diskaun kos tindakan kempen apabila PRN serentak (js/pru.js). */
  function kosKempen(a, n) { return a && a.serentak && a.serentak.length ? Math.round(n * (1 - CONFIG.SERENTAK.diskaun) / 50) * 50 : n; }

  function keadaan(p) {
    var l = laluan(p), x = ambil(p); if (!l.length) { return null; } var c = l[0];
    return { laluan: l, hub: x.hub, mohon: x.mohon || null, akhir: x.akhir || null, sebab: l.reduce(function (o, z) { o[z] = sebab(p, z); return o; }, {}), mandat: mandat(p, c === 'mb' ? 'prn' : 'pru'), cubaLagi: x.cuba ? Math.max(0, x.cuba + CONFIG.JEDA - idx(p)) : 0, hujah: Object.keys(CONFIG.HUJAH).map(function (id) { return { id: id, ikon: CONFIG.HUJAH[id].ikon, nama: CONFIG.HUJAH[id].nama, peluang: l.indexOf('mohon') >= 0 ? peluangHujah(p, id) : 0 }; }), desak: l.indexOf('desak') >= 0 ? peluangDesak(p) : 0, istana: peluangIstana(p, x.mohon ? x.mohon.jenis : c === 'mb' ? 'prn' : 'pru', x.mohon ? x.mohon.cara : c) };
  }
  return { CONFIG: CONFIG, laluan: laluan, sebab: sebab, mandat: mandat, sedia: sedia, peluangHujah: peluangHujah, peluangDesak: peluangDesak, peluangIstana: peluangIstana, negeri: negeri, nasihat: nasihat, mohon: mohon, desak: desak, umum: umum, prosesBulan: prosesBulan, kosKempen: kosKempen, keadaan: keadaan, ambil: ambil };
});
