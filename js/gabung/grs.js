/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/grs.js */
;/* ==========================================================================
   Nusa Politik — js/grs.js   (v13.54)
   GRS (Gabungan Rakyat Sabah): enam parti boleh dimain, MOD RINGAN (enjin yang sama seperti PBRS: Cawangan, Bahagian = kawasan Parlimen, Pusat;
   DUN dipilih dalam PRN Sabah, js/sabah.js). Parti: Gagasan Rakyat (GAGASAN), PBS, UPKO, LDP, PHRS dan PCS.
   Mekanik khas "Kerajaan Negeri Sabah" (mockup GRS, dipersetujui):
     1. Kestabilan Gabungan (0-100, mula 62): susut ke arah 50; bawah 40 = risiko krisis ADUN lompat (pujuk, terima atau tuntut pembubaran DUN).
     2. Jamuan rakan gabungan (Kestabilan +6), Tuntut hak MA63 (akar umbi +5, hubungan Putrajaya -3), Sabah untuk Sabahan (kerusi GRS +1 dalam PRN, maks +5).
     3. Parti besar (Gagasan, PBS, UPKO): kuota kerusi tetap dalam GRS. Parti kecil (LDP, PHRS, PCS): Kekuatan Parti dan rundingan kuota GRS sebelum pilihan raya.
   State: p.grs = { kestabilan, kekuatan, jamuanBulan, ma63Bulan, sabahan, sabahanBulan, sabahanPRN, gerakBulan, kuota:{i, PL, DUN, peluang}, krisis:{i, sehingga}, pusat:{} }
   SEMUA ANGKA BERTANDA ANDAIAN IALAH ANDAIAN PERMAINAN. Permainan simulasi; bukan laman rasmi parti.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikGRS = api;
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
  function DATA() { return modul('MyPolitikGRSData', 'grs-data.js') || { parlimen: {}, dun: {}, parti: {} }; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(t, b) { return (parseInt(t, 10) || 0) * 12 + (parseInt(b, 10) || 1); }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  var KOD = ['GAGASAN', 'PBS', 'UPKO', 'LDP', 'PHRS', 'PCS'], KECIL = ['LDP', 'PHRS', 'PCS'];
  var NAMA = { GAGASAN: 'Gagasan Rakyat', PBS: 'PBS', UPKO: 'UPKO', LDP: 'LDP', PHRS: 'PHRS', PCS: 'PCS' };
  var CONFIG = {
    TAHUN_MULA: 2027, KITARAN_TAHUN: 3, BULAN_PUSAT: 9,                 // ANDAIAN: takwim bulan 3/5/9; pemilihan setiap 3 tahun dari 2027
    KUOTA_PARLIMEN: 0, KUOTA_DUN: 0,
    KESTABILAN: { awal: 62, tengah: 50, susut: 1, krisis: 40, peluangKrisis: 0.25, tempoh: 2, rendah: 30 },
    JAMUAN: { ap: 2, myr: 3000, naik: 6 },
    MA63: { ap: 1, akarUmbi: 5, putrajaya: -3 },
    SABAHAN: { ap: 2, myr: 1500, maks: 5 },
    KRISIS: { pujukAP: 2, pujukMyr: 10000, pujuk: 10, terima: -5, terimaReputasi: -2, bubar: 60, bubarAkarUmbi: -5 },
    KECIL: { awal: { LDP: 10, PHRS: 8, PCS: 12 }, gerakAP: 2, gerakMyr: 2000, gerak: 1, akarUmbi: 2, bulanSebelum: 12, asas: 15, skala: 0.8, maks: 65, gagal: -2, pangkatPL: 7, pangkatDUN: 3 },
    PUSAT: { sendiri: 60, lain: [30, 45], bonusSkala: 0.3, wakilBahagian: 10, mt: 30 }
  };

  function adalahKod(k) { return KOD.indexOf(k) >= 0; }
  function adalah(p) { return !!(p && adalahKod(p.parti)); }
  function kecil(p) { return !!(p && KECIL.indexOf(p.parti) >= 0); }
  function st(p) {
    var m = p && p.grs && typeof p.grs === 'object' ? p.grs : {};
    if (typeof m.kestabilan !== 'number') { m.kestabilan = CONFIG.KESTABILAN.awal; }
    if (typeof m.sabahan !== 'number') { m.sabahan = 0; }
    if (kecil(p) && typeof m.kekuatan !== 'number') { m.kekuatan = CONFIG.KECIL.awal[p.parti] || 10; }
    if (!m.pusat || typeof m.pusat !== 'object') { m.pusat = {}; }
    return m;
  }
  function simpan(p, m, kesan, log, patchTambah) {
    var patch = { grs: m }; if (patchTambah) { for (var k in patchTambah) { patch[k] = patchTambah[k]; } }
    return S().applyEffects(kesan || {}, { kiraTindakan: !!(log && log.kira), patch: patch, log: log && log.nama ? { tindakan: log.tindakan || 'grs', nama: log.nama, peringkat: 'ahli' } : undefined });
  }
  function pangkat(p) { var J0 = J(); return J0 ? Math.max(J0.pangkatTertinggi(p, 'utama'), Number(p.pangkatUtamaLalu) || 0) : 0; }
  function sekarang(p) { return idx(p.tahun, p.bulan); }
  function kodPL(p) { var k = p && p.kod && p.kod.parlimen; return k ? 'P.' + String(parseInt(k, 10)).padStart(3, '0') : null; }
  function info(p) { return DATA().parti[p && p.parti] || { ops: [], kaw: {}, qPL: [], qDUN: [] }; }

  /* ---------- Pilihan raya: jadual dan riwayat ---------- */
  function getPRU(p) { var P0 = PRU(); try { return P0 && P0.getPRU ? P0.getPRU(p) : (p && p.pru) || {}; } catch (e) { return (p && p.pru) || {}; } }
  function jadual(p) { var pr = getPRU(p); return pr && pr.tahunPRU ? idx(pr.tahunPRU, pr.bulanPRU || 11) : idx(2030, 11); }
  function pruAktif(p) { var pr = getPRU(p); return !!(pr && pr.aktif); }
  function pruTerakhir(p) { var r = getPRU(p).riwayat || []; var l = r[r.length - 1]; return l ? idx(l.tahun, l.bulan) : 0; }
  function prnTerakhir(p) { var r = (getPRU(p).riwayat || []).filter(function (x) { return x && x.jenis === 'PRN'; }); var l = r[r.length - 1]; return l ? idx(l.tahun, l.bulan) : 0; }
  /** Kerajaan negeri Sabah dipimpin GRS (anggaran PRN terakhir; lalai PRN 2025 = ya). */
  function SBg(p) { var m = p && p.sb ? modul('MyPolitikSoloBorneo', 'solo-borneo.js') : null; return m && m.solo(p) ? m : null; }   // v17.12: parti keluar GRS
  function kerajaanGRS(p) { if (SBg(p)) { return SBg(p).memerintah(p); } var sb = getPRU(p).sabahPRN; return sb && typeof sb.kerajaanGRS === 'boolean' ? sb.kerajaanGRS : true; }

  /* ---------- Kawasan (antara muka sama seperti MCA/MIC/PPP/PBRS untuk js/pru.js) ---------- */
  function kuotaSah(p) { var m = st(p); return m.kuota && pruTerakhir(p) < m.kuota.i ? m.kuota : null; }
  function kawasan(p) {
    var d = DATA(), I = info(p), kp = kodPL(p), pl = kp && I.ops.indexOf(kp) >= 0 ? d.parlimen[kp] : null, dn = null, kd = null;
    if (pl && p.kod && p.kod.dun && parseInt(p.kod.dun, 10) > 0) { kd = pl.ng + '_N.' + String(parseInt(p.kod.dun, 10)).padStart(2, '0'); dn = d.dun[kd] ? Object.assign({ kod: kd }, d.dun[kd]) : null; }
    var k = kecil(p) ? kuotaSah(p) : null, kw = kp && I.kaw ? I.kaw[kp] : null;
    return { parlimen: pl ? Object.assign({ kod: kp }, pl, kw || {}) : null, dun: dn, kuotaPL: !!(pl && (SBg(p) || I.qPL.indexOf(kp) >= 0 || (k && k.PL))), kuotaDUN: !!(dn && (SBg(p) || I.qDUN.indexOf(kd) >= 0 || (k && k.DUN))), bilBahagian: I.ops.length };
  }
  function sebabKuota(p, jenis) {
    return kecil(p) ? NAMA[p.parti] + ' belum mendapat kerusi ' + (jenis === 'DUN' ? 'DUN' : 'Parlimen') + ' ini daripada GRS (Runding kuota GRS di kad GRS, tab Profil)'
      : 'Kerusi ' + (jenis === 'DUN' ? 'DUN' : 'Parlimen') + ' anda di luar kuota ' + NAMA[p.parti] + ' dalam GRS';
  }
  /** Ofset undi kerusi: Sabah untuk Sabahan menambah kekuatan calon DUN (+0.5 setiap mata); Kestabilan rendah menjejas. */
  function ofset(p, jenis) { var m = st(p); return Math.round(((jenis === 'DUN' ? m.sabahan * 0.5 : 0) + (m.kestabilan < CONFIG.KESTABILAN.rendah ? -3 : 0)) * 10) / 10; }
  function lawan(p, jenis) { return jenis === 'DUN' ? ['Warisan', 'BN'] : ['Warisan', 'PN']; }
  /** Pelarasan kerusi GRS dalam anggaran PRN Sabah (js/sabah.js): Sabah untuk Sabahan +1 setiap mata (maks +5); Kestabilan rendah -2. */
  function bonusPRN(p) { if (!adalah(p)) { return 0; } var m = st(p); return Math.min(CONFIG.SABAHAN.maks, m.sabahan) - (m.kestabilan < CONFIG.KESTABILAN.rendah ? 2 : 0); }

  /* ---------- Kitaran pemilihan 3 tahun dari 2027 (ANDAIAN) ---------- */
  /** v13.65: kitaran pemilihan ikut parti (js/struktur.js: PBS / UPKO 2026, LDP 2024, PCS 2 tahun), atau lalai GRS. */
  function kit(p) { var St = typeof globalThis !== 'undefined' ? globalThis.MyPolitikStruktur : null, k = St && St.mesyuarat && p ? St.mesyuarat(p, 'kitaran') : null; return k ? { TAHUN_MULA: k.mula, KITARAN_TAHUN: k.tahun } : CONFIG; }
  function adalahTahunPemilihan(p, tahun) { var t = parseInt(tahun, 10), C = kit(p); return t >= C.TAHUN_MULA && (t - C.TAHUN_MULA) % C.KITARAN_TAHUN === 0; }
  function tahunSeterusnya(p, tahun) { var t = parseInt(tahun, 10), C = kit(p); if (t <= C.TAHUN_MULA) { return C.TAHUN_MULA; } var b = (t - C.TAHUN_MULA) % C.KITARAN_TAHUN; return b === 0 ? t : t + C.KITARAN_TAHUN - b; }
  function tahunLepas(p, tahun) { var t = parseInt(tahun, 10), C = kit(p); return t < C.TAHUN_MULA ? null : t - ((t - C.TAHUN_MULA) % C.KITARAN_TAHUN); }

  /* ---------- Pemilihan Pusat (ANDAIAN 10 perwakilan setiap Bahagian + Majlis Tertinggi) ---------- */
  function ringkasPusat(p) {
    var I = info(p), m = st(p), own = kodPL(p), ks = I.ops, jum = 0;
    ks.forEach(function (k) { var v = m.pusat[k]; if (typeof v !== 'number') { var c = CONFIG.PUSAT.lain; v = k === own ? CONFIG.PUSAT.sendiri : c[0] + (hash(String(p.id) + '|grs|' + k) % (c[1] - c[0] + 1)); } jum += v; });
    var purata = ks.length ? jum / ks.length : 0, pengundi = ks.length * CONFIG.PUSAT.wakilBahagian + CONFIG.PUSAT.mt;
    return { purata: Math.round(purata * 10) / 10, pengundi: pengundi, bilBahagian: ks.length, sokongUndi: Math.round(pengundi * purata / 100) };
  }
  function bonusPusat(p) { return adalah(p) ? Math.round((ringkasPusat(p).purata - 40) * CONFIG.PUSAT.bonusSkala * 10) / 10 : 0; }

  /* ---------- Tindakan ---------- */
  function semakAsas(p, ap, myr, kunci) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk parti GRS.' }; }
    var m = st(p); if (kunci && m[kunci] === sekarang(p)) { return { boleh: false, sebab: 'Sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < ap) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    if (myr && (Number(p.myr) || 0) < myr) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function statusJamuan(p) { return semakAsas(p, CONFIG.JAMUAN.ap, CONFIG.JAMUAN.myr, 'jamuanBulan'); }
  function statusMA63(p) { return semakAsas(p, CONFIG.MA63.ap, 0, 'ma63Bulan'); }
  function statusSabahan(p) { var s0 = semakAsas(p, CONFIG.SABAHAN.ap, CONFIG.SABAHAN.myr, 'sabahanBulan'); if (s0.boleh && st(p).sabahan >= CONFIG.SABAHAN.maks) { return { boleh: false, sebab: 'Bonus maksimum +' + CONFIG.SABAHAN.maks + ' untuk PRN ini.' }; } return s0; }
  function jamuan() {
    var p = S().loadPlayer(), s0 = statusJamuan(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var m = st(p), a = m.kestabilan; m.kestabilan = clamp(a + CONFIG.JAMUAN.naik, 0, 100); m.jamuanBulan = sekarang(p);
    var r = simpan(p, m, { ap: -CONFIG.JAMUAN.ap, myr: -CONFIG.JAMUAN.myr }, { kira: true, tindakan: 'grs_jamuan', nama: 'Jamuan rakan gabungan GRS' });
    return r.ok ? { ok: true, mesej: 'Jamuan bersama pemimpin rakan gabungan dan ADUN penyokong kerajaan. Kestabilan Gabungan ' + Math.round(a) + ' → ' + Math.round(m.kestabilan) + '.' } : { ok: false, ralat: r.ralat };
  }
  function ma63() {
    var p = S().loadPlayer(), s0 = statusMA63(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var m = st(p), C = CONFIG.MA63, pr = getPRU(p); m.ma63Bulan = sekarang(p);
    pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + C.putrajaya, 0, 100);
    var r = simpan(p, m, { ap: -C.ap, kesetiaan: { akarUmbi: C.akarUmbi } }, { kira: true, tindakan: 'grs_ma63', nama: 'Tuntut hak MA63' }, { pru: pr });
    return r.ok ? { ok: true, mesej: 'Anda menuntut hak Sabah di bawah Perjanjian Malaysia 1963 (40% hasil). Sokongan akar umbi +' + C.akarUmbi + ', hubungan dengan Putrajaya ' + C.putrajaya + '.' } : { ok: false, ralat: r.ralat };
  }
  function sabahan() {
    var p = S().loadPlayer(), s0 = statusSabahan(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var m = st(p); m.sabahan = Math.min(CONFIG.SABAHAN.maks, m.sabahan + 1); m.sabahanBulan = sekarang(p);
    var r = simpan(p, m, { ap: -CONFIG.SABAHAN.ap, myr: -CONFIG.SABAHAN.myr }, { kira: true, tindakan: 'grs_sabahan', nama: 'Ceramah Sabah untuk Sabahan' });
    return r.ok ? { ok: true, mesej: 'Ceramah "Sabah untuk Sabahan" mendapat sambutan. Bonus kerusi GRS dalam PRN Sabah: +' + m.sabahan + '.' } : { ok: false, ralat: r.ralat };
  }
  /* Krisis ADUN lompat */
  function statusKrisis(p) { var m = st(p); return m.krisis && !m.krisis.selesai ? m.krisis : null; }
  function jawabKrisis(pilihan) {
    var p = S().loadPlayer(); if (!adalah(p)) { return { ok: false, ralat: 'Hanya untuk parti GRS.' }; }
    var m = st(p), k = statusKrisis(p), C = CONFIG.KRISIS; if (!k) { return { ok: false, ralat: 'Tiada krisis ADUN lompat.' }; }
    var kes = {}, patch = null, msj;
    if (pilihan === 'pujuk') {
      if ((Number(p.ap) || 0) < C.pujukAP) { return { ok: false, ralat: 'Mata Tindakan (AP) tidak mencukupi.' }; }
      if ((Number(p.myr) || 0) < C.pujukMyr) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
      kes = { ap: -C.pujukAP, myr: -C.pujukMyr }; m.kestabilan = clamp(m.kestabilan + C.pujuk, 0, 100);
      msj = 'ADUN yang goyah berjaya dipujuk kekal bersama kerajaan GRS. Kestabilan Gabungan +' + C.pujuk + '.';
    } else if (pilihan === 'terima') {
      m.kestabilan = clamp(m.kestabilan + C.terima, 0, 100); kes = { reputasi: C.terimaReputasi };
      msj = 'Dua ADUN melompat ke pembangkang. Kerajaan GRS kekal dengan majoriti tipis. Kestabilan ' + C.terima + ', Reputasi ' + C.terimaReputasi + '.';
    } else if (pilihan === 'bubar') {
      var pr = getPRU(p); if (pr.jenisPBB !== 'PRN' || pruAktif(p)) { return { ok: false, ralat: 'Pembubaran DUN hanya sebelum PRN Sabah seterusnya.' }; }
      var t = sekarang(p) + 2; pr.tahunPRU = Math.floor((t - 1) / 12); pr.bulanPRU = ((t - 1) % 12) + 1; patch = { pru: pr };
      m.kestabilan = C.bubar; kes = { kesetiaan: { akarUmbi: C.bubarAkarUmbi } };
      msj = 'Ketua Menteri menasihati Yang di-Pertua Negeri membubarkan DUN. PRN Sabah mengejut dalam 2 bulan; Kestabilan ditetapkan semula ke ' + C.bubar + ', sokongan akar umbi ' + C.bubarAkarUmbi + '.';
    } else { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    k.selesai = true; k.pilihan = pilihan;
    var r = simpan(p, m, kes, { kira: true, tindakan: 'grs_krisis', nama: 'Krisis ADUN lompat: ' + { pujuk: 'pujuk', terima: 'terima', bubar: 'bubar DUN' }[pilihan] }, patch);
    return r.ok ? { ok: true, mesej: msj } : { ok: false, ralat: r.ralat };
  }
  /* Parti kecil: Gerak kerja dan rundingan kuota GRS */
  function kekuatan(p) { return kecil(p) ? st(p).kekuatan : null; }
  function statusGerak(p) { if (!kecil(p)) { return { boleh: false, sebab: 'Hanya untuk LDP, PHRS dan PCS.' }; } return semakAsas(p, CONFIG.KECIL.gerakAP, CONFIG.KECIL.gerakMyr, 'gerakBulan'); }
  function gerak() {
    var p = S().loadPlayer(), s0 = statusGerak(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var m = st(p), a = m.kekuatan, K = CONFIG.KECIL; m.kekuatan = clamp(a + K.gerak, 0, 100); m.gerakBulan = sekarang(p);
    var r = simpan(p, m, { ap: -K.gerakAP, myr: -K.gerakMyr, kesetiaan: { akarUmbi: K.akarUmbi } }, { kira: true, tindakan: 'grs_gerak', nama: 'Gerak kerja ' + NAMA[p.parti] });
    return r.ok ? { ok: true, mesej: 'Gerak kerja dan pendaftaran ahli baharu ' + NAMA[p.parti] + '. Kekuatan Parti ' + a + ' → ' + m.kekuatan + ', sokongan akar umbi +' + K.akarUmbi + '.' } : { ok: false, ralat: r.ralat };
  }
  function peluangKuota(p) { var K = CONFIG.KECIL; return Math.round(clamp(K.asas + (kekuatan(p) || 0) * K.skala, 0, K.maks)); }
  function statusKuota(p) {
    if (!kecil(p)) { return { boleh: false, sebab: 'Hanya untuk LDP, PHRS dan PCS.' }; }
    if (kuotaSah(p)) { return { boleh: false, sebab: 'Rundingan kuota untuk pilihan raya ini sudah dibuat.', sudah: true }; }
    var j = jadual(p), now = sekarang(p);
    if (!(pruAktif(p) || (now >= j - CONFIG.KECIL.bulanSebelum && now <= j))) { return { boleh: false, sebab: 'Hanya ' + CONFIG.KECIL.bulanSebelum + ' bulan sebelum pilihan raya.' }; }
    return { boleh: true, sebab: '' };
  }
  function rundingKuota(o) {
    var p = S().loadPlayer(), s0 = statusKuota(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var m = st(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|grs|kuota|' + sekarang(p)), pel = peluangKuota(p), K = CONFIG.KECIL, pk = pangkat(p), kw = kawasan(p);
    var jaya = r() * 100 < pel, PL = jaya && pk >= K.pangkatPL && !!kw.parlimen && kw.parlimen.ng === '12', DUN = jaya && pk >= K.pangkatDUN && !!kw.dun;
    m.kuota = { i: sekarang(p), PL: PL, DUN: DUN, jaya: jaya, peluang: pel };
    if (!jaya) { m.kekuatan = clamp(m.kekuatan + K.gagal, 0, 100); }
    var res = simpan(p, m, {}, { kira: true, tindakan: 'grs_kuota', nama: 'Rundingan kuota GRS' + (jaya ? ' (berjaya)' : ' (gagal)') });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    if (!jaya) { return { ok: true, jaya: false, mesej: 'Majlis Presiden GRS tidak memberi ' + NAMA[p.parti] + ' kerusi untuk pilihan raya ini (peluang ' + pel + '%). Kekuatan Parti ' + K.gagal + '.' }; }
    var anda = [PL ? 'Parlimen' : null, DUN ? 'DUN' : null].filter(Boolean).join(' dan ');
    return { ok: true, jaya: true, mesej: 'Majlis Presiden GRS memberi ' + NAMA[p.parti] + ' kerusi untuk pilihan raya ini. ' + (anda ? 'Kerusi ' + anda + ' di kawasan anda: anda boleh bertanding.' : 'Kerusi itu diberi kepada calon lain kerana anda belum memegang jawatan yang cukup tinggi (Ketua Bahagian untuk Parlimen, Ketua Cawangan untuk DUN).') };
  }

  /* ---------- Bulanan (rantaian kalendar) ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !adalah(p) || SBg(p)) { return { peristiwa: ev }; }
    var r = (o && o.rng) || Sv.rngBerbenih(String(p.id) + '|grs|bulan|' + sekarang(p)), m = st(p), K = CONFIG.KESTABILAN, now = sekarang(p), msj = [];
    // 1. Sabah untuk Sabahan: bonus luput selepas PRN Sabah
    var tPRN = prnTerakhir(p); if (m.sabahan && tPRN && (m.sabahanPRN || 0) < tPRN) { m.sabahan = 0; m.sabahanPRN = tPRN; }
    else if (!m.sabahanPRN) { m.sabahanPRN = tPRN; }
    // 2. krisis: tamat tempoh tanpa jawapan = terima
    var k = statusKrisis(p);
    if (k && now >= k.sehingga) { k.selesai = true; k.pilihan = 'terima'; m.kestabilan = clamp(m.kestabilan + CONFIG.KRISIS.terima, 0, 100); msj.push('Tiada tindakan diambil: dua ADUN melompat ke pembangkang. Kestabilan Gabungan ' + CONFIG.KRISIS.terima + '.'); }
    else if (!k && kerajaanGRS(p) && m.kestabilan < K.krisis && r() < K.peluangKrisis) {
      m.krisis = { i: now, sehingga: now + K.tempoh };
      msj.push('Krisis ADUN lompat: beberapa ADUN penyokong kerajaan GRS dilaporkan berunding dengan pembangkang. Pilih tindakan dalam kad GRS (tab Profil) dalam ' + K.tempoh + ' bulan: pujuk, terima, atau tuntut pembubaran DUN.');
    }
    // 3. Kestabilan bergerak perlahan ke arah 50
    if (m.kestabilan > K.tengah) { m.kestabilan = Math.max(K.tengah, m.kestabilan - K.susut); } else if (m.kestabilan < K.tengah && !statusKrisis(p)) { m.kestabilan = Math.min(K.tengah, m.kestabilan + 0.5); }
    // 4. parti kecil: peringatan rundingan kuota
    if (kecil(p) && !kuotaSah(p) && now === jadual(p) - CONFIG.KECIL.bulanSebelum) { msj.push('Pilihan raya dijangka dalam ' + CONFIG.KECIL.bulanSebelum + ' bulan. Runding kuota GRS dalam kad GRS (tab Profil) supaya ' + NAMA[p.parti] + ' mendapat kerusi.'); }
    simpan(p, m, {}, null);
    msj.forEach(function (t) { ev.push({ jenis: 'grs', mesej: t }); });
    return { peristiwa: ev };
  }

  /** Ringkasan untuk kad UI. */
  function keadaan(p) {
    var m = st(p), sb = getPRU(p).sabahPRN, B = modul('MyPolitikSabah', 'sabah.js'), P25 = B && B.CONFIG ? B.CONFIG.PRN_2025 : { tahun: 2025, GRS: 29, Warisan: 25, BN: 6, UPKO: 3, lain: 10 };
    var dun = sb && typeof sb.GRS === 'number' ? sb : P25;
    return { nama: NAMA[p.parti], kecil: kecil(p), kestabilan: Math.round(m.kestabilan), sabahan: m.sabahan, kerajaan: kerajaanGRS(p), dun: dun, kawasan: kawasan(p),
      kekuatan: kekuatan(p), kuota: kuotaSah(p), peluangKuota: kecil(p) ? peluangKuota(p) : null, krisis: statusKrisis(p),
      jamuan: statusJamuan(p), ma63: statusMA63(p), sabahanS: statusSabahan(p), gerak: statusGerak(p), statusKuota: statusKuota(p) };
  }

  /* v13.65: komuniti PBS (Timbalan Presiden, Naib Presiden dan Majlis Tertinggi ikut komuniti). Boleh ditukar sekali. */
  var NAMA_KOMUNITI = { bbi: 'Bumiputera Bukan Islam', bi: 'Bumiputera Islam', cina: 'Cina' };
  function komuniti(p) { var St = typeof globalThis !== 'undefined' ? globalThis.MyPolitikStruktur : null; return St && St.komunitiPBS ? St.komunitiPBS(p) : (p && p.komunitiPBS) || 'bbi'; }
  function tukarKomuniti(k) {
    var p = S().loadPlayer(); if (!p || p.parti !== 'PBS') { return { ok: false, ralat: 'Hanya untuk pemain PBS.' }; }
    if (!NAMA_KOMUNITI[k]) { return { ok: false, ralat: 'Komuniti tidak sah.' }; }
    if (p.komunitiTukar) { return { ok: false, ralat: 'Komuniti dalam PBS hanya boleh ditukar sekali.' }; }
    if (komuniti(p) === k) { return { ok: false, ralat: 'Itu komuniti anda sekarang.' }; }
    S().applyEffects({}, { kiraTindakan: false, patch: { komunitiPBS: k, komunitiTukar: true }, log: { tindakan: 'pbs_komuniti', nama: 'Tukar komuniti PBS', peringkat: 'parti' } });
    return { ok: true, mesej: 'Komuniti anda dalam PBS kini ' + NAMA_KOMUNITI[k] + '. Anda bertanding kerusi Timbalan Presiden, Naib Presiden dan Majlis Tertinggi bagi komuniti ini.' };
  }
  return { CONFIG: CONFIG, KOD: KOD, NAMA_KOMUNITI: NAMA_KOMUNITI, komuniti: komuniti, tukarKomuniti: tukarKomuniti, KECIL: KECIL, NAMA: NAMA, adalahKod: adalahKod, adalah: adalah, kecil: kecil, kawasan: kawasan, sebabKuota: sebabKuota, ofset: ofset, lawan: lawan, bonusPRN: bonusPRN, kerajaanGRS: kerajaanGRS,
    adalahTahunPemilihan: adalahTahunPemilihan, tahunLepas: tahunLepas, tahunSeterusnya: tahunSeterusnya, ringkasPusat: ringkasPusat, bonusPusat: bonusPusat,
    kestabilan: function (p) { return st(p).kestabilan; }, kekuatan: kekuatan, kuotaSah: kuotaSah, peluangKuota: peluangKuota, keadaan: keadaan,
    statusJamuan: statusJamuan, jamuan: jamuan, statusMA63: statusMA63, ma63: ma63, statusSabahan: statusSabahan, sabahan: sabahan,
    statusKrisis: statusKrisis, jawabKrisis: jawabKrisis, statusGerak: statusGerak, gerak: gerak, statusKuota: statusKuota, rundingKuota: rundingKuota, prosesBulan: prosesBulan };
});
/* js/grs-ui.js */
;/* ==========================================================================
   Nusa Politik — js/grs-ui.js   (v13.54)
   Kad "🏝️ GRS: Kerajaan Negeri Sabah" di tab Profil bagi enam parti GRS (logik dalam js/grs.js; PRN Sabah dalam js/sabah.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikGRS, S = W.MyPolitikSave;
  if (!M || !S) { return; }
  var esc = W.NusaAsas.esc;
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function UI() { return W.NusaUI || {}; }
  function btn(id, teks, t, kelas) { return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + '" data-grs="' + id + '"' + (t && t.boleh === false ? ' disabled' : '') + '>' + esc(teks) + '</button>'; }
  function act(tajuk, info, t, b) { return '<div class="prkl-act"><div><b>' + tajuk + '</b><small>' + esc(info) + '</small>' + (t && !t.boleh && t.sebab && !t.sudah ? '<small class="jm-amaran">' + esc(t.sebab) + '</small>' : '') + '</div>' + b + '</div>'; }
  function kad(p) {
    var sbK = W.MyPolitikSoloBorneo; if (sbK && sbK.solo(p)) { return ''; }   // v17.12
    try {
      if (!M.adalah(p)) { return ''; }
      var C = M.CONFIG, k = M.keadaan(p), d = k.dun, kw = k.kawasan, h = '<section class="card grs-kad">';
      var kerajaan = d.GRS + d.UPKO + d.BN + Math.floor(d.lain / 2);
      h += '<div class="grs-ban"><img src="assets/images/logo-grs.png" alt="" width="44" height="44"><div><b>🏝️ GRS: Kerajaan Negeri Sabah</b><small>' + esc(k.nama) + ' · Ketua Menteri: Hajiji Noor (NPC) · 37 / 73 untuk majoriti</small></div></div>';
      var seg = [['GRS', d.GRS + d.UPKO, '#1E5AA8'], ['BN', d.BN, '#2D50B8'], ['Warisan', d.Warisan, '#1E9E8A'], ['Lain-lain', d.lain, '#9AA0AA']];
      h += '<div class="grs-dun" role="img" aria-label="DUN Sabah">' + seg.map(function (x) { return '<i style="width:' + (x[1] / 73 * 100).toFixed(1) + '%;background:' + x[2] + '"></i>'; }).join('') + '</div>';
      h += '<small class="note">PRN ' + esc(d.tahun) + ': ' + seg.map(function (x) { return x[0] + ' ' + x[1]; }).join(' · ') + (k.kerajaan ? ' · kerajaan GRS ±' + kerajaan : ' · GRS pembangkang') + '</small>';
      if (kw.parlimen) { h += '<p class="note">Bahagian ' + esc(kw.parlimen.n) + (kw.parlimen.a ? ' · anggaran ' + Number(kw.parlimen.a).toLocaleString('en') + ' ahli dalam ' + kw.parlimen.b + ' Cawangan' : '') + ' · kuota GRS: Parlimen ' + (kw.kuotaPL ? '✔' : '✖') + (kw.dun ? ', DUN ' + esc(kw.dun.n) + ' ' + (kw.kuotaDUN ? '✔' : '✖') : '') + '</p>'; }
      h += '<div class="jm-meter__t"><span>Kestabilan Gabungan</span><b>' + k.kestabilan + '/100</b></div><div class="prkl-bar grs-bar"><i style="width:' + k.kestabilan + '%"></i></div>';
      h += '<small class="note">Bawah ' + C.KESTABILAN.krisis + ': risiko ADUN lompat / usul tidak percaya (Sabah 2020, Langkah Kinabalu 2023). Bawah ' + C.KESTABILAN.rendah + ': kerusi GRS −2 dalam PRN.</small>';
      if (k.krisis) {
        h += '<div class="tyt-ev"><b>⚖️ Krisis ADUN lompat</b><small>Beberapa ADUN penyokong kerajaan berunding dengan pembangkang. Pujuk: ' + C.KRISIS.pujukAP + ' AP + ' + rm(C.KRISIS.pujukMyr) + ', Kestabilan +' + C.KRISIS.pujuk + '. Terima: Kestabilan ' + C.KRISIS.terima + ', Reputasi ' + C.KRISIS.terimaReputasi + '. Bubar DUN: PRN mengejut dalam 2 bulan.</small>' +
          '<div class="pbg-3" style="justify-content:flex-start;margin-top:6px">' + btn('krisis:pujuk', '🤝 Pujuk', null, 'btn--primary') + btn('krisis:terima', 'Terima', null) + btn('krisis:bubar', '🗳️ Bubar DUN', null) + '</div></div>';
      }
      if (p.parti === 'PBS' && M.komuniti) {                                       // v13.65: komuniti dalam PBS
        var km = M.komuniti(p), NK = M.NAMA_KOMUNITI;
        h += '<h3 style="margin:10px 0 4px">👥 Komuniti dalam PBS</h3><p class="note">Anda: <b>' + esc(NK[km]) + '</b>. Timbalan Presiden (1 setiap komuniti), Naib Presiden (2 / 2 / 1) dan Majlis Tertinggi (7 / 5 / 4) dibahagi ikut komuniti.</p>';
        if (!p.komunitiTukar) { h += '<div class="pbg-3" style="justify-content:flex-start">' + Object.keys(NK).filter(function (x) { return x !== km; }).map(function (x) { return btn('kom:' + x, 'Tukar ke ' + NK[x], null); }).join('') + '</div><small class="note">Boleh ditukar sekali sahaja.</small>'; }
      }
      h += '<h3 style="margin:10px 0 4px">📋 Tindakan</h3>';
      h += act('🤝 Jamuan rakan gabungan', C.JAMUAN.ap + ' AP · ' + rm(C.JAMUAN.myr) + ' · sekali sebulan · Kestabilan +' + C.JAMUAN.naik, k.jamuan, btn('jamuan', 'Adakan', k.jamuan));
      h += act('📜 Tuntut hak MA63', C.MA63.ap + ' AP · sekali sebulan · sokongan akar umbi +' + C.MA63.akarUmbi + ' · hubungan Putrajaya ' + C.MA63.putrajaya, k.ma63, btn('ma63', 'Tuntut', k.ma63));
      h += act('🏝️ Sabah untuk Sabahan', C.SABAHAN.ap + ' AP · ' + rm(C.SABAHAN.myr) + ' · sekali sebulan · kerusi GRS +1 dalam PRN Sabah (sekarang +' + k.sabahan + ', maks +' + C.SABAHAN.maks + ')', k.sabahanS, btn('sabahan', 'Mula', k.sabahanS));
      if (k.kecil) {
        h += '<h3 style="margin:10px 0 4px">🌱 Parti kecil dalam GRS</h3>';
        h += '<div class="jm-meter__t"><span>Kekuatan Parti</span><b>' + Math.round(k.kekuatan) + '/100</b></div><div class="prkl-bar grs-bar"><i style="width:' + Math.round(k.kekuatan) + '%"></i></div>';
        h += act('📣 Gerak kerja & rekrut ahli', C.KECIL.gerakAP + ' AP · ' + rm(C.KECIL.gerakMyr) + ' · sekali sebulan · Kekuatan +' + C.KECIL.gerak + ', sokongan akar umbi +' + C.KECIL.akarUmbi, k.gerak, btn('gerak', 'Mula', k.gerak));
        if (k.kuota) { h += act('🗂️ Rundingan kuota GRS', k.kuota.jaya ? 'Berjaya: Parlimen ' + (k.kuota.PL ? '✔' : '✖') + ', DUN ' + (k.kuota.DUN ? '✔' : '✖') + ' untuk pilihan raya ini.' : 'Gagal: tiada kerusi untuk pilihan raya ini.', null, ''); }
        else { h += act('🗂️ Rundingan kuota GRS', C.KECIL.bulanSebelum + ' bulan sebelum pilihan raya · Majlis Presiden GRS · peluang ' + k.peluangKuota + '% · kerusi di kawasan anda jika anda Ketua Cawangan (DUN) atau Ketua Bahagian (Parlimen)', k.statusKuota, btn('kuota', 'Runding', k.statusKuota)); }
      }
      h += '<p class="note">⚠️ Kawasan operasi, kuota kerusi, takwim dan angka mekanik ialah andaian permainan.</p>';
      return h + '</section>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-grs]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-grs'), r = null;
    if (a === 'jamuan') { r = M.jamuan(); }
    else if (a === 'ma63') { r = M.ma63(); }
    else if (a === 'sabahan') { r = M.sabahan(); }
    else if (a === 'gerak') { r = M.gerak(); }
    else if (a === 'kuota') { r = M.rundingKuota(); }
    else if (a.indexOf('krisis:') === 0) { r = M.jawabKrisis(a.slice(7)); }
    else if (a.indexOf('kom:') === 0) { r = M.tukarKomuniti(a.slice(4)); }
    if (!r) { return; }
    if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); }
    if (UI().render) { UI().render(); }
  });
  W.MyPolitikGRSUI = { kad: kad };
})(window);
/* js/warisan-data.js */
;/* Dijana oleh tools/build-warisan.js. Jangan sunting dengan tangan. Kawasan operasi Warisan (andaian permainan): Sabah, Labuan dan Semenanjung; m = peratus Bumiputera, c = Cina, a = anggaran ahli Bahagian, b = bilangan Cawangan. */
(function (r) { var d = {"parlimen":{"P.001":{"n":"Padang Besar","m":89.8,"c":5.6,"ng":"9","b":27,"a":199},"P.002":{"n":"Kangar","m":87.3,"c":9.6,"ng":"9","b":31,"a":241},"P.003":{"n":"Arau","m":89.4,"c":6.6,"ng":"9","b":30,"a":199},"P.004":{"n":"Langkawi","m":91.9,"c":5.1,"ng":"2","b":27,"a":224},"P.005":{"n":"Jerlun","m":93.5,"c":4.2,"ng":"2","b":35,"a":217},"P.006":{"n":"Kubang Pasu","m":88.6,"c":7.4,"ng":"2","b":44,"a":350},"P.007":{"n":"Padang Terap","m":91.7,"c":0.8,"ng":"2","b":31,"a":196},"P.008":{"n":"Pokok Sena","m":85.2,"c":12.2,"ng":"2","b":52,"a":384},"P.009":{"n":"Alor Setar","m":68.5,"c":28.1,"ng":"2","b":52,"a":369},"P.010":{"n":"Kuala Kedah","m":75.6,"c":22.9,"ng":"2","b":52,"a":434},"P.011":{"n":"Pendang","m":90.8,"c":2.9,"ng":"2","b":44,"a":312},"P.012":{"n":"Jerai","m":87.5,"c":7.5,"ng":"2","b":53,"a":360},"P.013":{"n":"Sik","m":94.1,"c":0.8,"ng":"2","b":30,"a":207},"P.014":{"n":"Merbok","m":74.1,"c":13.5,"ng":"2","b":40,"a":437},"P.015":{"n":"Sungai Petani","m":69.2,"c":19.3,"ng":"2","b":50,"a":555},"P.016":{"n":"Baling","m":92.1,"c":3,"ng":"2","b":78,"a":461},"P.017":{"n":"Padang Serai","m":70.1,"c":14.2,"ng":"2","b":43,"a":445},"P.018":{"n":"Kulim-Bandar Baharu","m":73.8,"c":14.4,"ng":"2","b":41,"a":304},"P.019":{"n":"Tumpat","m":92.5,"c":4.1,"ng":"3","b":52,"a":470},"P.020":{"n":"Pengkalan Chepa","m":97.3,"c":2.1,"ng":"3","b":32,"a":340},"P.021":{"n":"Kota Bharu","m":92.7,"c":6.6,"ng":"3","b":33,"a":351},"P.022":{"n":"Pasir Mas","m":98.5,"c":1.3,"ng":"3","b":35,"a":299},"P.023":{"n":"Rantau Panjang","m":97.8,"c":1.6,"ng":"3","b":38,"a":313},"P.024":{"n":"Kubang Kerian","m":97.5,"c":2,"ng":"3","b":40,"a":361},"P.025":{"n":"Bachok","m":98.8,"c":0.9,"ng":"3","b":50,"a":389},"P.026":{"n":"Ketereh","m":97.7,"c":1.9,"ng":"3","b":29,"a":271},"P.027":{"n":"Tanah Merah","m":95.4,"c":3.8,"ng":"3","b":33,"a":313},"P.028":{"n":"Pasir Puteh","m":98.9,"c":0.5,"ng":"3","b":48,"a":370},"P.029":{"n":"Machang","m":98,"c":1.8,"ng":"3","b":36,"a":281},"P.030":{"n":"Jeli","m":99.4,"c":0.2,"ng":"3","b":28,"a":192},"P.031":{"n":"Kuala Krai","m":95.4,"c":3.5,"ng":"3","b":44,"a":310},"P.032":{"n":"Gua Musang","m":93.8,"c":4.5,"ng":"3","b":46,"a":296},"P.033":{"n":"Besut","m":98.6,"c":1,"ng":"11","b":45,"a":362},"P.034":{"n":"Setiu","m":99.6,"c":0.2,"ng":"11","b":49,"a":358},"P.035":{"n":"Kuala Nerus","m":97.9,"c":1.6,"ng":"11","b":37,"a":338},"P.036":{"n":"Kuala Terengganu","m":94.6,"c":4.8,"ng":"11","b":41,"a":379},"P.037":{"n":"Marang","m":98.5,"c":1.3,"ng":"11","b":45,"a":424},"P.038":{"n":"Hulu Terengganu","m":99.5,"c":0.2,"ng":"11","b":52,"a":327},"P.039":{"n":"Dungun","m":97.5,"c":2.2,"ng":"11","b":49,"a":415},"P.040":{"n":"Kemaman","m":95.7,"c":3.8,"ng":"11","b":48,"a":463},"P.041":{"n":"Kepala Batas","m":87.2,"c":9,"ng":"7","b":29,"a":278},"P.042":{"n":"Tasek Gelugor","m":78.2,"c":16.6,"ng":"7","b":27,"a":256},"P.043":{"n":"Bagan","m":21.6,"c":65.5,"ng":"7","b":24,"a":270},"P.044":{"n":"Permatang Pauh","m":78.4,"c":15.6,"ng":"7","b":28,"a":342},"P.045":{"n":"Bukit Mertajam","m":27.9,"c":61.3,"ng":"7","b":26,"a":377},"P.046":{"n":"Batu Kawan","m":34.2,"c":45.7,"ng":"7","b":24,"a":289},"P.047":{"n":"Nibong Tebal","m":50.4,"c":33,"ng":"7","b":25,"a":323},"P.048":{"n":"Bukit Bendera","m":17.9,"c":70,"ng":"7","b":30,"a":290},"P.049":{"n":"Tanjong","m":16.9,"c":71,"ng":"7","b":37,"a":213},"P.050":{"n":"Jelutong","m":26.7,"c":62.4,"ng":"7","b":27,"a":288},"P.051":{"n":"Bukit Gelugor","m":22.5,"c":66.8,"ng":"7","b":27,"a":360},"P.052":{"n":"Bayan Baru","m":42.4,"c":47.5,"ng":"7","b":25,"a":378},"P.053":{"n":"Balik Pulau","m":63.7,"c":31.6,"ng":"7","b":22,"a":260},"P.054":{"n":"Gerik","m":86.8,"c":8.2,"ng":"8","b":22,"a":161},"P.055":{"n":"Lenggong","m":91.9,"c":6.7,"ng":"8","b":33,"a":167},"P.056":{"n":"Larut","m":92.8,"c":2.5,"ng":"8","b":46,"a":253},"P.057":{"n":"Parit Buntar","m":72,"c":22.4,"ng":"8","b":32,"a":234},"P.058":{"n":"Bagan Serai","m":81.7,"c":10.6,"ng":"8","b":45,"a":280},"P.059":{"n":"Bukit Gantang","m":76.1,"c":15.3,"ng":"8","b":37,"a":324},"P.060":{"n":"Taiping","m":50.4,"c":36.7,"ng":"8","b":42,"a":403},"P.061":{"n":"Padang Rengas","m":82.6,"c":11.9,"ng":"8","b":31,"a":167},"P.062":{"n":"Sungai Siput","m":50.2,"c":27.2,"ng":"8","b":38,"a":268},"P.063":{"n":"Tambun","m":71.2,"c":18.1,"ng":"8","b":37,"a":520},"P.064":{"n":"Ipoh Timor","m":37.4,"c":54.2,"ng":"8","b":35,"a":371},"P.065":{"n":"Ipoh Barat","m":25.8,"c":47.8,"ng":"8","b":30,"a":350},"P.066":{"n":"Batu Gajah","m":25.2,"c":54.7,"ng":"8","b":34,"a":360},"P.067":{"n":"Kuala Kangsar","m":82.2,"c":13.2,"ng":"8","b":26,"a":171},"P.068":{"n":"Beruas","m":33.1,"c":49,"ng":"8","b":46,"a":381},"P.069":{"n":"Parit","m":95.9,"c":1.5,"ng":"8","b":37,"a":225},"P.070":{"n":"Kampar","m":44.6,"c":45.4,"ng":"8","b":51,"a":344},"P.071":{"n":"Gopeng","m":52.7,"c":38.6,"ng":"8","b":33,"a":455},"P.072":{"n":"Tapah","m":71.6,"c":15.1,"ng":"8","b":37,"a":243},"P.073":{"n":"Pasir Salak","m":86.8,"c":10.1,"ng":"8","b":53,"a":333},"P.074":{"n":"Lumut","m":81.6,"c":9.4,"ng":"8","b":26,"a":304},"P.075":{"n":"Bagan Datuk","m":55.1,"c":20.7,"ng":"8","b":41,"a":251},"P.076":{"n":"Teluk Intan","m":49.9,"c":32.6,"ng":"8","b":37,"a":298},"P.077":{"n":"Tanjong Malim","m":74.1,"c":13.4,"ng":"8","b":49,"a":343},"P.078":{"n":"Cameron Highlands","m":72.2,"c":18.8,"ng":"6","b":29,"a":184},"P.079":{"n":"Lipis","m":84.3,"c":11.4,"ng":"6","b":42,"a":220},"P.080":{"n":"Raub","m":61,"c":32.5,"ng":"6","b":39,"a":269},"P.081":{"n":"Jerantut","m":85.6,"c":11.1,"ng":"6","b":54,"a":346},"P.082":{"n":"Indera Mahkota","m":75.8,"c":19.5,"ng":"6","b":24,"a":392},"P.083":{"n":"Kuantan","m":82.5,"c":15.7,"ng":"6","b":25,"a":280},"P.084":{"n":"Paya Besar","m":91.5,"c":6.4,"ng":"6","b":24,"a":262},"P.085":{"n":"Pekan","m":96.3,"c":1.4,"ng":"6","b":56,"a":439},"P.086":{"n":"Maran","m":93.5,"c":4.7,"ng":"6","b":33,"a":201},"P.087":{"n":"Kuala Krau","m":97,"c":1.4,"ng":"6","b":34,"a":227},"P.088":{"n":"Temerloh","m":75.9,"c":16.9,"ng":"6","b":44,"a":370},"P.089":{"n":"Bentong","m":61.9,"c":28.8,"ng":"6","b":40,"a":292},"P.090":{"n":"Bera","m":67.4,"c":27.9,"ng":"6","b":36,"a":269},"P.091":{"n":"Rompin","m":96.5,"c":1.7,"ng":"6","b":38,"a":307},"P.092":{"n":"Sabak Bernam","m":84.2,"c":11,"ng":"10","b":32,"a":193},"P.093":{"n":"Sungai Besar","m":70.2,"c":26.3,"ng":"10","b":30,"a":215},"P.094":{"n":"Hulu Selangor","m":75.3,"c":11.4,"ng":"10","b":50,"a":526},"P.095":{"n":"Tanjong Karang","m":78.2,"c":13,"ng":"10","b":34,"a":226},"P.096":{"n":"Kuala Selangor","m":79.8,"c":7.6,"ng":"10","b":37,"a":357},"P.097":{"n":"Selayang","m":61.5,"c":21.6,"ng":"10","b":43,"a":609},"P.098":{"n":"Gombak","m":79.6,"c":10.1,"ng":"10","b":47,"a":659},"P.099":{"n":"Ampang","m":67.1,"c":24.5,"ng":"10","b":37,"a":425},"P.100":{"n":"Pandan","m":51.6,"c":40.2,"ng":"10","b":34,"a":475},"P.101":{"n":"Hulu Langat","m":71.7,"c":19.5,"ng":"10","b":41,"a":577},"P.102":{"n":"Bangi","m":62.2,"c":28.7,"ng":"10","b":53,"a":1016},"P.103":{"n":"Puchong","m":49.4,"c":41,"ng":"10","b":35,"a":523},"P.104":{"n":"Subang","m":36.8,"c":48.9,"ng":"10","b":49,"a":755},"P.105":{"n":"Petaling Jaya","m":52,"c":32.4,"ng":"10","b":56,"a":613},"P.106":{"n":"Damansara","m":33.7,"c":57.8,"ng":"10","b":57,"a":757},"P.107":{"n":"Sungai Buloh","m":71.2,"c":20.7,"ng":"10","b":28,"a":534},"P.108":{"n":"Shah Alam","m":74.5,"c":17,"ng":"10","b":40,"a":556},"P.109":{"n":"Kapar","m":77.9,"c":10.7,"ng":"10","b":44,"a":627},"P.110":{"n":"Klang","m":41.1,"c":37.3,"ng":"10","b":56,"a":665},"P.111":{"n":"Kota Raja","m":50.5,"c":26.4,"ng":"10","b":46,"a":821},"P.112":{"n":"Kuala Langat","m":67.3,"c":19.9,"ng":"10","b":45,"a":505},"P.113":{"n":"Sepang","m":71.3,"c":18.4,"ng":"10","b":51,"a":590},"P.114":{"n":"Kepong","m":20.2,"c":72.9,"ng":"14","b":19,"a":279},"P.115":{"n":"Batu","m":56.6,"c":30.1,"ng":"14","b":23,"a":354},"P.116":{"n":"Wangsa Maju","m":61.7,"c":30.6,"ng":"14","b":21,"a":365},"P.117":{"n":"Segambut","m":32.4,"c":55.8,"ng":"14","b":24,"a":370},"P.118":{"n":"Setiawangsa","m":69.7,"c":21.4,"ng":"14","b":17,"a":293},"P.119":{"n":"Titiwangsa","m":67.7,"c":23.3,"ng":"14","b":20,"a":245},"P.120":{"n":"Bukit Bintang","m":27.1,"c":56.5,"ng":"14","b":28,"a":237},"P.121":{"n":"Lembah Pantai","m":59.1,"c":26.2,"ng":"14","b":18,"a":303},"P.122":{"n":"Seputeh","m":31.1,"c":57.3,"ng":"14","b":22,"a":375},"P.123":{"n":"Cheras","m":32.2,"c":59.6,"ng":"14","b":24,"a":297},"P.124":{"n":"Bandar Tun Razak","m":67.9,"c":23.4,"ng":"14","b":19,"a":368},"P.125":{"n":"Putrajaya","m":97.9,"c":0.6,"ng":"16","b":7,"a":146},"P.126":{"n":"Jelebu","m":76.2,"c":17.8,"ng":"5","b":35,"a":217},"P.127":{"n":"Jempol","m":66.4,"c":19.9,"ng":"5","b":40,"a":333},"P.128":{"n":"Seremban","m":62.5,"c":23.9,"ng":"5","b":41,"a":508},"P.129":{"n":"Kuala Pilah","m":81,"c":13.4,"ng":"5","b":55,"a":302},"P.130":{"n":"Rasah","m":46,"c":34.2,"ng":"5","b":35,"a":527},"P.131":{"n":"Rembau","m":78.9,"c":7.1,"ng":"5","b":51,"a":485},"P.132":{"n":"Port Dickson","m":55.2,"c":25.5,"ng":"5","b":32,"a":358},"P.133":{"n":"Tampin","m":62.5,"c":23.2,"ng":"5","b":30,"a":280},"P.134":{"n":"Masjid Tanah","m":90.5,"c":6.1,"ng":"4","b":30,"a":232},"P.135":{"n":"Alor Gajah","m":73.3,"c":15.5,"ng":"4","b":41,"a":326},"P.136":{"n":"Tangga Batu","m":76.8,"c":19.6,"ng":"4","b":24,"a":371},"P.137":{"n":"Hang Tuah Jaya","m":68.4,"c":25.8,"ng":"4","b":32,"a":374},"P.138":{"n":"Kota Melaka","m":53.4,"c":41.9,"ng":"4","b":46,"a":515},"P.139":{"n":"Jasin","m":82.1,"c":9,"ng":"4","b":38,"a":320},"P.140":{"n":"Segamat","m":58,"c":33.1,"ng":"1","b":43,"a":298},"P.141":{"n":"Sekijang","m":60.5,"c":34.9,"ng":"1","b":26,"a":219},"P.142":{"n":"Labis","m":50,"c":33.4,"ng":"1","b":34,"a":212},"P.143":{"n":"Pagoh","m":72.8,"c":23.9,"ng":"1","b":47,"a":274},"P.144":{"n":"Ledang","m":65.7,"c":28.1,"ng":"1","b":49,"a":356},"P.145":{"n":"Bakri","m":50.3,"c":47.4,"ng":"1","b":34,"a":318},"P.146":{"n":"Muar","m":69.6,"c":29.4,"ng":"1","b":33,"a":232},"P.147":{"n":"Parit Sulong","m":89.1,"c":10.4,"ng":"1","b":43,"a":279},"P.148":{"n":"Ayer Hitam","m":64.9,"c":31.6,"ng":"1","b":27,"a":212},"P.149":{"n":"Sri Gading","m":70.1,"c":27.6,"ng":"1","b":30,"a":269},"P.150":{"n":"Batu Pahat","m":56.8,"c":41.8,"ng":"1","b":44,"a":421},"P.151":{"n":"Simpang Renggam","m":67.5,"c":24.7,"ng":"1","b":26,"a":211},"P.152":{"n":"Kluang","m":52.9,"c":37.6,"ng":"1","b":40,"a":433},"P.153":{"n":"Sembrong","m":68.3,"c":22.4,"ng":"1","b":29,"a":206},"P.154":{"n":"Mersing","m":88.9,"c":9.6,"ng":"1","b":44,"a":289},"P.155":{"n":"Tenggara","m":79.6,"c":14.6,"ng":"1","b":26,"a":234},"P.156":{"n":"Kota Tinggi","m":95.8,"c":3.1,"ng":"1","b":30,"a":213},"P.157":{"n":"Pengerang","m":93.2,"c":6,"ng":"1","b":25,"a":207},"P.158":{"n":"Tebrau","m":53.1,"c":38.7,"ng":"1","b":44,"a":749},"P.159":{"n":"Pasir Gudang","m":60.2,"c":31.8,"ng":"1","b":42,"a":636},"P.160":{"n":"Johor Bahru","m":54.8,"c":38.5,"ng":"1","b":40,"a":417},"P.161":{"n":"Pulai","m":47.3,"c":40.7,"ng":"1","b":40,"a":532},"P.162":{"n":"Iskandar Puteri","m":47.7,"c":39.5,"ng":"1","b":46,"a":738},"P.163":{"n":"Kulai","m":53.7,"c":35.3,"ng":"1","b":44,"a":510},"P.164":{"n":"Pontian","m":77.7,"c":21.3,"ng":"1","b":36,"a":264},"P.165":{"n":"Tanjung Piai","m":66.7,"c":31.6,"ng":"1","b":27,"a":235},"P.166":{"n":"Labuan","m":86.2,"c":11.7,"ng":"15","b":17,"a":12760},"P.167":{"n":"Kudat","m":94.1,"c":5.4,"ng":"12","b":49,"a":21294},"P.168":{"n":"Kota Marudu","m":97.6,"c":2,"ng":"12","b":57,"a":23127},"P.169":{"n":"Kota Belud","m":97.8,"c":1.7,"ng":"12","b":44,"a":22462},"P.170":{"n":"Tuaran","m":96.8,"c":2.4,"ng":"12","b":40,"a":23894},"P.171":{"n":"Sepanggar","m":85.6,"c":12.8,"ng":"12","b":26,"a":31865},"P.172":{"n":"Kota Kinabalu","m":62.2,"c":36.4,"ng":"12","b":22,"a":19267},"P.173":{"n":"Putatan","m":91.5,"c":6.8,"ng":"12","b":17,"a":18114},"P.174":{"n":"Penampang","m":74.7,"c":23.7,"ng":"12","b":20,"a":21737},"P.175":{"n":"Papar","m":94.4,"c":4.7,"ng":"12","b":20,"a":17307},"P.176":{"n":"Kimanis","m":97.9,"c":1.6,"ng":"12","b":19,"a":11451},"P.177":{"n":"Beaufort","m":94.4,"c":4.5,"ng":"12","b":24,"a":11975},"P.178":{"n":"Sipitang","m":95.4,"c":3.9,"ng":"12","b":30,"a":12818},"P.179":{"n":"Ranau","m":98.6,"c":0.9,"ng":"12","b":52,"a":18911},"P.180":{"n":"Keningau","m":93.1,"c":5.8,"ng":"12","b":37,"a":25116},"P.181":{"n":"Tenom","m":96,"c":3.5,"ng":"12","b":22,"a":11970},"P.182":{"n":"Pensiangan","m":98.6,"c":1,"ng":"12","b":36,"a":16259},"P.183":{"n":"Beluran","m":97.6,"c":0.6,"ng":"12","b":37,"a":12938},"P.184":{"n":"Libaran","m":86.7,"c":11,"ng":"12","b":25,"a":20615},"P.185":{"n":"Batu Sapi","m":75.9,"c":22.1,"ng":"12","b":13,"a":12717},"P.186":{"n":"Sandakan","m":73.1,"c":25,"ng":"12","b":17,"a":14932},"P.187":{"n":"Kinabatangan","m":95,"c":0.7,"ng":"12","b":27,"a":13080},"P.188":{"n":"Lahad Datu","m":90.1,"c":5.9,"ng":"12","b":31,"a":28978},"P.189":{"n":"Semporna","m":98,"c":1,"ng":"12","b":32,"a":20929},"P.190":{"n":"Tawau","m":77.9,"c":17.2,"ng":"12","b":23,"a":24679},"P.191":{"n":"Kalabakan","m":88.8,"c":8.4,"ng":"12","b":21,"a":24177}},"dun":{"9_N.01":{"n":"Titi Tinggi","m":80.6,"c":15.5,"p":"P.001"},"9_N.02":{"n":"Beseri","m":93.3,"c":5.1,"p":"P.001"},"9_N.03":{"n":"Chuping","m":84.7,"c":3.8,"p":"P.001"},"9_N.04":{"n":"Mata Ayer","m":97.6,"c":1.2,"p":"P.001"},"9_N.05":{"n":"Santan","m":99.7,"c":0.1,"p":"P.001"},"9_N.06":{"n":"Bintong","m":95.2,"c":3,"p":"P.002"},"9_N.07":{"n":"Sena","m":86.8,"c":5.1,"p":"P.002"},"9_N.08":{"n":"Indera Kayangan","m":75.1,"c":20.2,"p":"P.002"},"9_N.09":{"n":"Kuala Perlis","m":80.5,"c":18.8,"p":"P.002"},"9_N.10":{"n":"Kayang","m":95.2,"c":4.4,"p":"P.002"},"9_N.11":{"n":"Pauh","m":85,"c":9.5,"p":"P.003"},"9_N.12":{"n":"Tambun Tulang","m":86.5,"c":6.2,"p":"P.003"},"9_N.13":{"n":"Guar Sanji","m":98.4,"c":1.1,"p":"P.003"},"9_N.14":{"n":"Simpang Empat","m":93.7,"c":5.4,"p":"P.003"},"9_N.15":{"n":"Sanglang","m":95.6,"c":4,"p":"P.003"},"2_N.01":{"n":"Ayer Hangat","m":96.3,"c":0.7,"p":"P.004"},"2_N.02":{"n":"Kuah","m":87.9,"c":9,"p":"P.004"},"2_N.03":{"n":"Kota Siputeh","m":94.3,"c":4.4,"p":"P.005"},"2_N.04":{"n":"Ayer Hitam","m":92.7,"c":3.9,"p":"P.005"},"2_N.05":{"n":"Bukit Kayu Hitam","m":89.8,"c":6.5,"p":"P.006"},"2_N.06":{"n":"Jitra","m":87.6,"c":8.1,"p":"P.006"},"2_N.07":{"n":"Kuala Nerang","m":97.7,"c":0.8,"p":"P.007"},"2_N.08":{"n":"Pedu","m":84.9,"c":0.7,"p":"P.007"},"2_N.09":{"n":"Bukit Lada","m":92.3,"c":5.2,"p":"P.008"},"2_N.10":{"n":"Bukit Pinang","m":94.3,"c":4.4,"p":"P.008"},"2_N.11":{"n":"Derga","m":69,"c":27,"p":"P.008"},"2_N.12":{"n":"Suka Menanti","m":73,"c":23.7,"p":"P.009"},"2_N.13":{"n":"Kota Darul Aman","m":50.5,"c":43.9,"p":"P.009"},"2_N.14":{"n":"Alor Mengkudu","m":69.1,"c":28.2,"p":"P.009"},"2_N.15":{"n":"Anak Bukit","m":86.7,"c":11.5,"p":"P.010"},"2_N.16":{"n":"Kubang Rotan","m":72.4,"c":26.2,"p":"P.010"},"2_N.17":{"n":"Pengkalan Kundor","m":71.2,"c":27.5,"p":"P.010"},"2_N.18":{"n":"Tokai","m":94.4,"c":5.1,"p":"P.011"},"2_N.19":{"n":"Sungai Tiang","m":87.9,"c":1.2,"p":"P.011"},"2_N.20":{"n":"Sungai Limau","m":96.8,"c":3.1,"p":"P.012"},"2_N.21":{"n":"Guar Chempedak","m":95.3,"c":4.4,"p":"P.012"},"2_N.22":{"n":"Gurun","m":75.5,"c":12.6,"p":"P.012"},"2_N.23":{"n":"Belantek","m":94.2,"c":0.9,"p":"P.013"},"2_N.24":{"n":"Jeneri","m":94,"c":0.7,"p":"P.013"},"2_N.25":{"n":"Bukit Selambau","m":70.2,"c":14.9,"p":"P.014"},"2_N.26":{"n":"Tanjong Dawai","m":82.7,"c":10.4,"p":"P.014"},"2_N.27":{"n":"Pantai Merdeka","m":91.8,"c":5.7,"p":"P.015"},"2_N.28":{"n":"Bakar Arang","m":56.9,"c":28.8,"p":"P.015"},"2_N.29":{"n":"Sidam","m":65.9,"c":19.8,"p":"P.015"},"2_N.30":{"n":"Bayu","m":94,"c":3.1,"p":"P.016"},"2_N.31":{"n":"Kupang","m":95.2,"c":2.4,"p":"P.016"},"2_N.32":{"n":"Kuala Ketil","m":87.5,"c":3.6,"p":"P.016"},"2_N.33":{"n":"Merbau Pulas","m":80.3,"c":5.5,"p":"P.017"},"2_N.34":{"n":"Lunas","m":63.9,"c":19.4,"p":"P.017"},"2_N.35":{"n":"Kulim","m":67.7,"c":17.3,"p":"P.018"},"2_N.36":{"n":"Bandar Baharu","m":84.1,"c":9.6,"p":"P.018"},"3_N.01":{"n":"Pengkalan Kubor","m":93.8,"c":0.6,"p":"P.019"},"3_N.02":{"n":"Kelaboran","m":93.9,"c":1.1,"p":"P.019"},"3_N.03":{"n":"Pasir Pekan","m":96.1,"c":3.7,"p":"P.019"},"3_N.04":{"n":"Wakaf Bharu","m":85.9,"c":10.8,"p":"P.019"},"3_N.05":{"n":"Kijang","m":97.7,"c":1.6,"p":"P.020"},"3_N.06":{"n":"Chempaka","m":98.1,"c":1.3,"p":"P.020"},"3_N.07":{"n":"Panchor","m":96.6,"c":2.9,"p":"P.020"},"3_N.08":{"n":"Tanjong Mas","m":93.4,"c":5.9,"p":"P.021"},"3_N.09":{"n":"Kota Lama","m":83.6,"c":15.4,"p":"P.021"},"3_N.10":{"n":"Bunut Payong","m":95.8,"c":3.7,"p":"P.021"},"3_N.11":{"n":"Tendong","m":98.8,"c":1,"p":"P.022"},"3_N.12":{"n":"Pengkalan Pasir","m":97.1,"c":2.8,"p":"P.022"},"3_N.13":{"n":"Meranti","m":99.7,"c":0,"p":"P.022"},"3_N.14":{"n":"Chetok","m":95.8,"c":4.1,"p":"P.023"},"3_N.15":{"n":"Gual Periok","m":98.7,"c":0.8,"p":"P.023"},"3_N.16":{"n":"Apam Putra","m":98.6,"c":0.5,"p":"P.023"},"3_N.17":{"n":"Salor","m":98.3,"c":1.4,"p":"P.024"},"3_N.18":{"n":"Pasir Tumboh","m":98.9,"c":0.7,"p":"P.024"},"3_N.19":{"n":"Demit","m":95.2,"c":4,"p":"P.024"},"3_N.20":{"n":"Tawang","m":99.2,"c":0.7,"p":"P.025"},"3_N.21":{"n":"Pantai Irama","m":97.8,"c":1.4,"p":"P.025"},"3_N.22":{"n":"Jelawat","m":99.5,"c":0.5,"p":"P.025"},"3_N.23":{"n":"Melor","m":98.6,"c":0.8,"p":"P.026"},"3_N.24":{"n":"Kadok","m":99,"c":0.7,"p":"P.026"},"3_N.25":{"n":"Kok Lanas","m":96.4,"c":3.3,"p":"P.026"},"3_N.26":{"n":"Bukit Panau","m":92.8,"c":6.7,"p":"P.027"},"3_N.27":{"n":"Gual Ipoh","m":98.5,"c":0.6,"p":"P.027"},"3_N.28":{"n":"Kemahang","m":98.5,"c":0.2,"p":"P.027"},"3_N.29":{"n":"Selising","m":99.1,"c":0.4,"p":"P.028"},"3_N.30":{"n":"Limbongan","m":98.9,"c":0.8,"p":"P.028"},"3_N.31":{"n":"Semerak","m":98.1,"c":0.2,"p":"P.028"},"3_N.32":{"n":"Gaal","m":99.4,"c":0.2,"p":"P.028"},"3_N.33":{"n":"Pulai Chondong","m":98.3,"c":1.6,"p":"P.029"},"3_N.34":{"n":"Temangan","m":97.1,"c":2.5,"p":"P.029"},"3_N.35":{"n":"Kemuning","m":98.3,"c":1.5,"p":"P.029"},"3_N.36":{"n":"Bukit Bunga","m":99.6,"c":0.1,"p":"P.030"},"3_N.37":{"n":"Air Lanas","m":99.1,"c":0.4,"p":"P.030"},"3_N.38":{"n":"Kuala Balah","m":99.7,"c":0.1,"p":"P.030"},"3_N.39":{"n":"Mengkebang","m":95.7,"c":2.8,"p":"P.031"},"3_N.40":{"n":"Guchil","m":89.4,"c":8.9,"p":"P.031"},"3_N.41":{"n":"Manek Urai","m":99.7,"c":0.1,"p":"P.031"},"3_N.42":{"n":"Dabong","m":99.6,"c":0,"p":"P.031"},"3_N.43":{"n":"Nenggiri","m":98.5,"c":0.2,"p":"P.032"},"3_N.44":{"n":"Paloh","m":99.3,"c":0.1,"p":"P.032"},"3_N.45":{"n":"Galas","m":87.7,"c":9.7,"p":"P.032"},"11_N.01":{"n":"Kuala Besut","m":99.1,"c":0.5,"p":"P.033"},"11_N.02":{"n":"Kota Putera","m":99.2,"c":0.3,"p":"P.033"},"11_N.03":{"n":"Jertih","m":96.9,"c":2.7,"p":"P.033"},"11_N.04":{"n":"Hulu Besut","m":99.2,"c":0.6,"p":"P.033"},"11_N.05":{"n":"Jabi","m":99.5,"c":0.2,"p":"P.034"},"11_N.06":{"n":"Permaisuri","m":99.7,"c":0.1,"p":"P.034"},"11_N.07":{"n":"Langkap","m":99.7,"c":0.1,"p":"P.034"},"11_N.08":{"n":"Batu Rakit","m":99.6,"c":0.3,"p":"P.034"},"11_N.09":{"n":"Tepuh","m":98.3,"c":1.2,"p":"P.035"},"11_N.10":{"n":"Buluh Gading","m":97.9,"c":1.9,"p":"P.035"},"11_N.11":{"n":"Seberang Takir","m":98.4,"c":0.7,"p":"P.035"},"11_N.12":{"n":"Bukit Tunggal","m":96.2,"c":3.6,"p":"P.035"},"11_N.13":{"n":"Wakaf Mempelam","m":99.3,"c":0.5,"p":"P.036"},"11_N.14":{"n":"Bandar","m":89.1,"c":9.9,"p":"P.036"},"11_N.15":{"n":"Ladang","m":87.5,"c":11.1,"p":"P.036"},"11_N.16":{"n":"Batu Buruk","m":96.5,"c":3.2,"p":"P.036"},"11_N.17":{"n":"Alur Limbat","m":98.3,"c":1.5,"p":"P.037"},"11_N.18":{"n":"Bukit Payung","m":99.6,"c":0.3,"p":"P.037"},"11_N.19":{"n":"Ru Rendang","m":99.7,"c":0.2,"p":"P.037"},"11_N.20":{"n":"Pengkalan Berangan","m":96.6,"c":3,"p":"P.037"},"11_N.21":{"n":"Telemung","m":99.8,"c":0.1,"p":"P.038"},"11_N.22":{"n":"Manir","m":99.9,"c":0.1,"p":"P.038"},"11_N.23":{"n":"Kuala Berang","m":99.1,"c":0.3,"p":"P.038"},"11_N.24":{"n":"Ajil","m":99.4,"c":0.3,"p":"P.038"},"11_N.25":{"n":"Bukit Besi","m":99.5,"c":0.1,"p":"P.039"},"11_N.26":{"n":"Rantau Abang","m":98.3,"c":1.4,"p":"P.039"},"11_N.27":{"n":"Sura","m":96.8,"c":3,"p":"P.039"},"11_N.28":{"n":"Paka","m":96.8,"c":2.9,"p":"P.039"},"11_N.29":{"n":"Kemasik","m":97.8,"c":2,"p":"P.040"},"11_N.30":{"n":"Kijal","m":99,"c":0.8,"p":"P.040"},"11_N.31":{"n":"Cukai","m":90.2,"c":9.3,"p":"P.040"},"11_N.32":{"n":"Air Putih","m":96.1,"c":3,"p":"P.040"},"7_N.01":{"n":"Penaga","m":96.1,"c":3.3,"p":"P.041"},"7_N.02":{"n":"Bertam","m":76.4,"c":17.6,"p":"P.041"},"7_N.03":{"n":"Pinang Tunggal","m":87.3,"c":8.3,"p":"P.041"},"7_N.04":{"n":"Permatang Berangan","m":91.8,"c":4,"p":"P.042"},"7_N.05":{"n":"Sungai Dua","m":75.9,"c":21,"p":"P.042"},"7_N.06":{"n":"Telok Ayer Tawar","m":63.2,"c":27.6,"p":"P.042"},"7_N.07":{"n":"Sungai Puyu","m":19.4,"c":72.4,"p":"P.043"},"7_N.08":{"n":"Bagan Jermal","m":23.2,"c":60.7,"p":"P.043"},"7_N.09":{"n":"Bagan Dalam","m":23.7,"c":59.1,"p":"P.043"},"7_N.10":{"n":"Seberang Jaya","m":76.5,"c":15.1,"p":"P.044"},"7_N.11":{"n":"Permatang Pasir","m":78,"c":17.9,"p":"P.044"},"7_N.12":{"n":"Penanti","m":84.2,"c":14.3,"p":"P.044"},"7_N.13":{"n":"Berapit","m":12.2,"c":77.2,"p":"P.045"},"7_N.14":{"n":"Machang Bubuk","m":34.9,"c":53.3,"p":"P.045"},"7_N.15":{"n":"Padang Lalang","m":21.8,"c":69.4,"p":"P.045"},"7_N.16":{"n":"Perai","m":25.7,"c":43.4,"p":"P.046"},"7_N.17":{"n":"Bukit Tengah","m":41.5,"c":43.3,"p":"P.046"},"7_N.18":{"n":"Bukit Tambun","m":30.5,"c":49,"p":"P.046"},"7_N.19":{"n":"Jawi","m":30.5,"c":45.1,"p":"P.047"},"7_N.20":{"n":"Sungai Bakap","m":57,"c":27.6,"p":"P.047"},"7_N.21":{"n":"Sungai Acheh","m":63.4,"c":28,"p":"P.047"},"7_N.22":{"n":"Tanjong Bunga","m":24.2,"c":63.8,"p":"P.048"},"7_N.23":{"n":"Air Putih","m":12.2,"c":78.2,"p":"P.048"},"7_N.24":{"n":"Kebun Bunga","m":11.4,"c":73.2,"p":"P.048"},"7_N.25":{"n":"Pulau Tikus","m":17.4,"c":72.1,"p":"P.048"},"7_N.26":{"n":"Padang Kota","m":32.3,"c":50.9,"p":"P.049"},"7_N.27":{"n":"Pengkalan Kota","m":12.7,"c":76.3,"p":"P.049"},"7_N.28":{"n":"Komtar","m":16.7,"c":72,"p":"P.049"},"7_N.29":{"n":"Datok Keramat","m":32.1,"c":57.5,"p":"P.050"},"7_N.30":{"n":"Sungai Pinang","m":36.2,"c":49.5,"p":"P.050"},"7_N.31":{"n":"Batu Lancang","m":8.7,"c":85.5,"p":"P.050"},"7_N.32":{"n":"Seri Delima","m":27.2,"c":64.8,"p":"P.051"},"7_N.33":{"n":"Air Itam","m":26.2,"c":64.1,"p":"P.051"},"7_N.34":{"n":"Paya Terubong","m":20.3,"c":68,"p":"P.051"},"7_N.35":{"n":"Batu Uban","m":36.2,"c":52.5,"p":"P.052"},"7_N.36":{"n":"Pantai Jerejak","m":39,"c":50.4,"p":"P.052"},"7_N.37":{"n":"Batu Maung","m":53,"c":38.9,"p":"P.052"},"7_N.38":{"n":"Bayan Lepas","m":57.3,"c":37.3,"p":"P.053"},"7_N.39":{"n":"Pulau Betong","m":73.8,"c":22.4,"p":"P.053"},"7_N.40":{"n":"Telok Bahang","m":76.9,"c":20.7,"p":"P.053"},"8_N.01":{"n":"Pengkalan Hulu","m":85.7,"c":4.7,"p":"P.054"},"8_N.02":{"n":"Temengor","m":87.5,"c":10.5,"p":"P.054"},"8_N.03":{"n":"Kenering","m":93,"c":5.8,"p":"P.055"},"8_N.04":{"n":"Kota Tampan","m":90.3,"c":8.1,"p":"P.055"},"8_N.05":{"n":"Selama","m":88.7,"c":6,"p":"P.056"},"8_N.06":{"n":"Kubu Gajah","m":96.9,"c":0.8,"p":"P.056"},"8_N.07":{"n":"Batu Kurau","m":93.3,"c":0.7,"p":"P.056"},"8_N.08":{"n":"Titi Serong","m":76.2,"c":14.9,"p":"P.057"},"8_N.09":{"n":"Kuala Kurau","m":66.3,"c":32.5,"p":"P.057"},"8_N.10":{"n":"Alor Pongsu","m":81.4,"c":8.6,"p":"P.058"},"8_N.11":{"n":"Gunong Semanggol","m":94.2,"c":2.9,"p":"P.058"},"8_N.12":{"n":"Selinsing","m":68.8,"c":20.9,"p":"P.058"},"8_N.13":{"n":"Kuala Sepetang","m":78.7,"c":13.9,"p":"P.059"},"8_N.14":{"n":"Changkat Jering","m":71.6,"c":18.4,"p":"P.059"},"8_N.15":{"n":"Trong","m":81.7,"c":10.6,"p":"P.059"},"8_N.16":{"n":"Kamunting","m":71.1,"c":15.7,"p":"P.060"},"8_N.17":{"n":"Pokok Assam","m":38.3,"c":51.8,"p":"P.060"},"8_N.18":{"n":"Aulong","m":43.2,"c":42.2,"p":"P.060"},"8_N.19":{"n":"Chenderoh","m":86.2,"c":9.9,"p":"P.061"},"8_N.20":{"n":"Lubok Merbau","m":79.7,"c":13.6,"p":"P.061"},"8_N.21":{"n":"Lintang","m":71.2,"c":16.7,"p":"P.062"},"8_N.22":{"n":"Jalong","m":33.4,"c":35.5,"p":"P.062"},"8_N.23":{"n":"Manjoi","m":74.1,"c":15.6,"p":"P.063"},"8_N.24":{"n":"Hulu Kinta","m":67.4,"c":21.4,"p":"P.063"},"8_N.25":{"n":"Canning","m":22.7,"c":65.7,"p":"P.064"},"8_N.26":{"n":"Tebing Tinggi","m":63.5,"c":28.8,"p":"P.064"},"8_N.27":{"n":"Pasir Pinji","m":13.3,"c":81.7,"p":"P.064"},"8_N.28":{"n":"Bercham","m":25.8,"c":59.3,"p":"P.065"},"8_N.29":{"n":"Kepayang","m":46.8,"c":34.6,"p":"P.065"},"8_N.30":{"n":"Buntong","m":14.2,"c":35.7,"p":"P.065"},"8_N.31":{"n":"Jelapang","m":13.3,"c":56.9,"p":"P.066"},"8_N.32":{"n":"Menglembu","m":14.2,"c":69.9,"p":"P.066"},"8_N.33":{"n":"Tronoh","m":47.8,"c":37.6,"p":"P.066"},"8_N.34":{"n":"Bukit Chandan","m":84.9,"c":11.6,"p":"P.067"},"8_N.35":{"n":"Manong","m":79.3,"c":14.8,"p":"P.067"},"8_N.36":{"n":"Pengkalan Baharu","m":75.5,"c":15.9,"p":"P.068"},"8_N.37":{"n":"Pantai Remis","m":22.7,"c":53.1,"p":"P.068"},"8_N.38":{"n":"Astaka","m":25.3,"c":59,"p":"P.068"},"8_N.39":{"n":"Belanja","m":93,"c":1.9,"p":"P.069"},"8_N.40":{"n":"Bota","m":96.6,"c":1.4,"p":"P.069"},"8_N.41":{"n":"Malim Nawar","m":40.4,"c":48.6,"p":"P.070"},"8_N.42":{"n":"Keranji","m":20.8,"c":68.6,"p":"P.070"},"8_N.43":{"n":"Tualang Sekah","m":72.3,"c":19.3,"p":"P.070"},"8_N.44":{"n":"Sungai Rapat","m":59.9,"c":30.3,"p":"P.071"},"8_N.45":{"n":"Simpang Pulai","m":41.2,"c":51.4,"p":"P.071"},"8_N.46":{"n":"Teja","m":67.2,"c":23.1,"p":"P.071"},"8_N.47":{"n":"Chenderiang","m":71.1,"c":14.3,"p":"P.072"},"8_N.48":{"n":"Ayer Kuning","m":72.1,"c":15.6,"p":"P.072"},"8_N.49":{"n":"Sungai Manik","m":73.8,"c":20.8,"p":"P.073"},"8_N.50":{"n":"Kampong Gajah","m":98.8,"c":0.2,"p":"P.073"},"8_N.51":{"n":"Pasir Panjang","m":82.3,"c":7.2,"p":"P.074"},"8_N.52":{"n":"Pangkor","m":79.3,"c":16.2,"p":"P.074"},"8_N.53":{"n":"Rungkup","m":71.3,"c":22,"p":"P.075"},"8_N.54":{"n":"Hutan Melintang","m":49.1,"c":20.2,"p":"P.075"},"8_N.55":{"n":"Pasir Bedamar","m":23.1,"c":62.9,"p":"P.076"},"8_N.56":{"n":"Changkat Jong","m":66.4,"c":14,"p":"P.076"},"8_N.57":{"n":"Sungkai","m":42.1,"c":37.9,"p":"P.077"},"8_N.58":{"n":"Slim","m":80.4,"c":6.8,"p":"P.077"},"8_N.59":{"n":"Behrang","m":83.1,"c":7.2,"p":"P.077"},"6_N.01":{"n":"Tanah Rata","m":51.4,"c":34.6,"p":"P.078"},"6_N.02":{"n":"Jelai","m":96.9,"c":0.1,"p":"P.078"},"6_N.03":{"n":"Padang Tengku","m":94.1,"c":2.6,"p":"P.079"},"6_N.04":{"n":"Cheka","m":79,"c":15.9,"p":"P.079"},"6_N.05":{"n":"Benta","m":76.4,"c":18.8,"p":"P.079"},"6_N.06":{"n":"Batu Talam","m":85.9,"c":8.3,"p":"P.080"},"6_N.07":{"n":"Tras","m":42.6,"c":49.4,"p":"P.080"},"6_N.08":{"n":"Dong","m":79.6,"c":16.9,"p":"P.080"},"6_N.09":{"n":"Tahan","m":96.1,"c":2.2,"p":"P.081"},"6_N.10":{"n":"Damak","m":71.7,"c":23.2,"p":"P.081"},"6_N.11":{"n":"Pulau Tawar","m":98.2,"c":0,"p":"P.081"},"6_N.12":{"n":"Beserah","m":83.9,"c":13.5,"p":"P.082"},"6_N.13":{"n":"Semambu","m":68.7,"c":24.9,"p":"P.082"},"6_N.14":{"n":"Teruntum","m":47.6,"c":47.8,"p":"P.083"},"6_N.15":{"n":"Tanjung Lumpur","m":90.1,"c":8.7,"p":"P.083"},"6_N.16":{"n":"Inderapura","m":97.3,"c":2,"p":"P.083"},"6_N.17":{"n":"Sungai Lembing","m":93.7,"c":5.5,"p":"P.084"},"6_N.18":{"n":"Lepar","m":90.5,"c":6.5,"p":"P.084"},"6_N.19":{"n":"Panching","m":91.6,"c":6.6,"p":"P.084"},"6_N.20":{"n":"Pulau Manis","m":96.6,"c":1.6,"p":"P.085"},"6_N.21":{"n":"Peramu Jaya","m":94.8,"c":2.3,"p":"P.085"},"6_N.22":{"n":"Bebar","m":96.2,"c":0.3,"p":"P.085"},"6_N.23":{"n":"Chini","m":99.6,"c":0.1,"p":"P.085"},"6_N.24":{"n":"Luit","m":88.6,"c":9,"p":"P.086"},"6_N.25":{"n":"Kuala Sentul","m":92.5,"c":5.3,"p":"P.086"},"6_N.26":{"n":"Chenor","m":99.3,"c":0.1,"p":"P.086"},"6_N.27":{"n":"Jenderak","m":93,"c":3.4,"p":"P.087"},"6_N.28":{"n":"Kerdau","m":95.3,"c":3.1,"p":"P.087"},"6_N.29":{"n":"Jengka","m":99,"c":0.1,"p":"P.087"},"6_N.30":{"n":"Mentakab","m":60.6,"c":29.5,"p":"P.088"},"6_N.31":{"n":"Lanchang","m":78.4,"c":11.2,"p":"P.088"},"6_N.32":{"n":"Kuala Semantan","m":89.4,"c":8.6,"p":"P.088"},"6_N.33":{"n":"Bilut","m":51,"c":39.9,"p":"P.089"},"6_N.34":{"n":"Ketari","m":64.5,"c":29.2,"p":"P.089"},"6_N.35":{"n":"Sabai","m":60.4,"c":20.5,"p":"P.089"},"6_N.36":{"n":"Pelangai","m":77.8,"c":16.7,"p":"P.089"},"6_N.37":{"n":"Guai","m":91,"c":6.7,"p":"P.090"},"6_N.38":{"n":"Triang","m":45.1,"c":49.1,"p":"P.090"},"6_N.39":{"n":"Kemayan","m":80.2,"c":14.6,"p":"P.090"},"6_N.40":{"n":"Bukit Ibam","m":98.2,"c":0.3,"p":"P.091"},"6_N.41":{"n":"Muadzam Shah","m":96.9,"c":0.5,"p":"P.091"},"6_N.42":{"n":"Tioman","m":94.8,"c":4.2,"p":"P.091"},"10_N.01":{"n":"Sungai Air Tawar","m":90.1,"c":6.9,"p":"P.092"},"10_N.02":{"n":"Sabak","m":80.6,"c":13.5,"p":"P.092"},"10_N.03":{"n":"Sungai Panjang","m":81.3,"c":17.4,"p":"P.093"},"10_N.04":{"n":"Sekinchan","m":47.5,"c":44.2,"p":"P.093"},"10_N.05":{"n":"Hulu Bernam","m":72.8,"c":13.3,"p":"P.094"},"10_N.06":{"n":"Kuala Kubu Baharu","m":62.9,"c":18.5,"p":"P.094"},"10_N.07":{"n":"Batang Kali","m":79.6,"c":8.8,"p":"P.094"},"10_N.08":{"n":"Sungai Burong","m":89.4,"c":8.7,"p":"P.095"},"10_N.09":{"n":"Permatang","m":69.5,"c":16.3,"p":"P.095"},"10_N.10":{"n":"Bukit Melawati","m":68.3,"c":12.1,"p":"P.096"},"10_N.11":{"n":"Ijok","m":72.2,"c":9.1,"p":"P.096"},"10_N.12":{"n":"Jeram","m":89.2,"c":4.4,"p":"P.096"},"10_N.13":{"n":"Kuang","m":79.2,"c":11.6,"p":"P.097"},"10_N.14":{"n":"Rawang","m":47,"c":27.2,"p":"P.097"},"10_N.15":{"n":"Taman Templer","m":63.9,"c":23.5,"p":"P.097"},"10_N.16":{"n":"Sungai Tua","m":67.8,"c":12.4,"p":"P.098"},"10_N.17":{"n":"Gombak Setia","m":80.5,"c":9.2,"p":"P.098"},"10_N.18":{"n":"Hulu Kelang","m":86.3,"c":10,"p":"P.098"},"10_N.19":{"n":"Bukit Antarabangsa","m":67.4,"c":24.1,"p":"P.099"},"10_N.20":{"n":"Lembah Jaya","m":66.7,"c":25,"p":"P.099"},"10_N.21":{"n":"Pandan Indah","m":60.4,"c":30.6,"p":"P.100"},"10_N.22":{"n":"Teratai","m":44.5,"c":47.8,"p":"P.100"},"10_N.23":{"n":"Dusun Tua","m":60.3,"c":31.9,"p":"P.101"},"10_N.24":{"n":"Semenyih","m":77.2,"c":13.6,"p":"P.101"},"10_N.25":{"n":"Kajang","m":50.3,"c":38.5,"p":"P.102"},"10_N.26":{"n":"Sungai Ramal","m":81.4,"c":11.5,"p":"P.102"},"10_N.27":{"n":"Balakong","m":48.6,"c":42.3,"p":"P.102"},"10_N.28":{"n":"Seri Kembangan","m":25.2,"c":66.3,"p":"P.103"},"10_N.29":{"n":"Seri Serdang","m":61.3,"c":28.6,"p":"P.103"},"10_N.30":{"n":"Kinrara","m":35,"c":50.2,"p":"P.104"},"10_N.31":{"n":"Subang Jaya","m":39.3,"c":47.2,"p":"P.104"},"10_N.32":{"n":"Seri Setia","m":53.4,"c":32,"p":"P.105"},"10_N.33":{"n":"Taman Medan","m":67.4,"c":15.9,"p":"P.105"},"10_N.34":{"n":"Bukit Gasing","m":27.6,"c":55.5,"p":"P.105"},"10_N.35":{"n":"Kampung Tunku","m":26.5,"c":62.7,"p":"P.106"},"10_N.36":{"n":"Bandar Utama","m":21.8,"c":71,"p":"P.106"},"10_N.37":{"n":"Bukit Lanjan","m":39.9,"c":51.5,"p":"P.106"},"10_N.38":{"n":"Paya Jaras","m":78.6,"c":13.8,"p":"P.107"},"10_N.39":{"n":"Kota Damansara","m":64.1,"c":27.2,"p":"P.107"},"10_N.40":{"n":"Kota Anggerik","m":71.9,"c":20,"p":"P.108"},"10_N.41":{"n":"Batu Tiga","m":80.1,"c":10.7,"p":"P.108"},"10_N.42":{"n":"Meru","m":65.7,"c":14.3,"p":"P.109"},"10_N.43":{"n":"Sementa","m":83.1,"c":9.5,"p":"P.109"},"10_N.44":{"n":"Selat Klang","m":86.8,"c":7.7,"p":"P.109"},"10_N.45":{"n":"Bandar Baru Klang","m":28.9,"c":51.2,"p":"P.110"},"10_N.46":{"n":"Pelabuhan Klang","m":63.1,"c":18.1,"p":"P.110"},"10_N.47":{"n":"Pandamaran","m":31.9,"c":40.9,"p":"P.110"},"10_N.48":{"n":"Sentosa","m":26,"c":35.4,"p":"P.111"},"10_N.49":{"n":"Sungai Kandis","m":76.1,"c":12.7,"p":"P.111"},"10_N.50":{"n":"Kota Kemuning","m":54,"c":28.9,"p":"P.111"},"10_N.51":{"n":"Sijangkang","m":78.6,"c":11.9,"p":"P.112"},"10_N.52":{"n":"Banting","m":27.6,"c":51.1,"p":"P.112"},"10_N.53":{"n":"Morib","m":78.7,"c":8.6,"p":"P.112"},"10_N.54":{"n":"Tanjong Sepat","m":64,"c":24,"p":"P.113"},"10_N.55":{"n":"Dengkil","m":71.3,"c":19.5,"p":"P.113"},"10_N.56":{"n":"Sungai Pelek","m":74.5,"c":11.7,"p":"P.113"},"5_N.01":{"n":"Chennah","m":66.9,"c":29.4,"p":"P.126"},"5_N.02":{"n":"Pertang","m":77.8,"c":14.1,"p":"P.126"},"5_N.03":{"n":"Sungai Lui","m":88.6,"c":2.3,"p":"P.126"},"5_N.04":{"n":"Klawang","m":71,"c":25.3,"p":"P.126"},"5_N.05":{"n":"Serting","m":82.9,"c":9.3,"p":"P.127"},"5_N.06":{"n":"Palong","m":92,"c":2.1,"p":"P.127"},"5_N.07":{"n":"Jeram Padang","m":58.1,"c":14.2,"p":"P.127"},"5_N.08":{"n":"Bahau","m":39.9,"c":45.6,"p":"P.127"},"5_N.09":{"n":"Lenggeng","m":84.9,"c":10.6,"p":"P.128"},"5_N.10":{"n":"Nilai","m":59.7,"c":21.8,"p":"P.128"},"5_N.11":{"n":"Lobak","m":13.1,"c":65.2,"p":"P.128"},"5_N.12":{"n":"Temiang","m":49.5,"c":37.1,"p":"P.128"},"5_N.13":{"n":"Sikamat","m":76.8,"c":15.9,"p":"P.128"},"5_N.14":{"n":"Ampangan","m":78.5,"c":13.7,"p":"P.128"},"5_N.15":{"n":"Juasseh","m":84.6,"c":8.9,"p":"P.129"},"5_N.16":{"n":"Seri Menanti","m":97.4,"c":1.4,"p":"P.129"},"5_N.17":{"n":"Senaling","m":87.8,"c":6.9,"p":"P.129"},"5_N.18":{"n":"Pilah","m":68.7,"c":24.5,"p":"P.129"},"5_N.19":{"n":"Johol","m":81.4,"c":12.8,"p":"P.129"},"5_N.20":{"n":"Labu","m":77.7,"c":9.8,"p":"P.130"},"5_N.21":{"n":"Bukit Kepayang","m":39.4,"c":41.9,"p":"P.130"},"5_N.22":{"n":"Rahang","m":35.3,"c":38.1,"p":"P.130"},"5_N.23":{"n":"Mambau","m":30.6,"c":45.4,"p":"P.130"},"5_N.24":{"n":"Seremban Jaya","m":37.7,"c":37.8,"p":"P.130"},"5_N.25":{"n":"Paroi","m":82.7,"c":5.3,"p":"P.131"},"5_N.26":{"n":"Chembong","m":86.7,"c":4.4,"p":"P.131"},"5_N.27":{"n":"Rantau","m":65.2,"c":12.4,"p":"P.131"},"5_N.28":{"n":"Kota","m":86,"c":6.7,"p":"P.131"},"5_N.29":{"n":"Chuah","m":34.2,"c":44.4,"p":"P.132"},"5_N.30":{"n":"Lukut","m":40.8,"c":34.7,"p":"P.132"},"5_N.31":{"n":"Bagan Pinang","m":79.3,"c":10,"p":"P.132"},"5_N.32":{"n":"Linggi","m":49.9,"c":24.7,"p":"P.132"},"5_N.33":{"n":"Sri Tanjung","m":61.6,"c":22.1,"p":"P.132"},"5_N.34":{"n":"Gemas","m":89.1,"c":5.5,"p":"P.133"},"5_N.35":{"n":"Gemencheh","m":63.2,"c":16.6,"p":"P.133"},"5_N.36":{"n":"Repah","m":39.2,"c":43.5,"p":"P.133"},"4_N.01":{"n":"Kuala Linggi","m":92.6,"c":6.3,"p":"P.134"},"4_N.02":{"n":"Tanjung Bidara","m":91.2,"c":6.4,"p":"P.134"},"4_N.03":{"n":"Ayer Limau","m":93.1,"c":2.6,"p":"P.134"},"4_N.04":{"n":"Lendu","m":87.4,"c":8.6,"p":"P.134"},"4_N.05":{"n":"Taboh Naning","m":88.4,"c":6.2,"p":"P.134"},"4_N.06":{"n":"Rembia","m":79.1,"c":9.8,"p":"P.135"},"4_N.07":{"n":"Gadek","m":73.3,"c":9.3,"p":"P.135"},"4_N.08":{"n":"Machap Jaya","m":64.7,"c":23.3,"p":"P.135"},"4_N.09":{"n":"Durian Tunggal","m":71.2,"c":21,"p":"P.135"},"4_N.10":{"n":"Asahan","m":77.5,"c":12,"p":"P.135"},"4_N.11":{"n":"Sungai Udang","m":87,"c":10,"p":"P.136"},"4_N.12":{"n":"Pantai Kundor","m":89.4,"c":9.5,"p":"P.136"},"4_N.13":{"n":"Paya Rumput","m":68.1,"c":26.7,"p":"P.136"},"4_N.14":{"n":"Kelebang","m":77.6,"c":20.3,"p":"P.136"},"4_N.15":{"n":"Pengkalan Batu","m":71.5,"c":22.9,"p":"P.137"},"4_N.16":{"n":"Ayer Keroh","m":54.6,"c":37.5,"p":"P.137"},"4_N.17":{"n":"Bukit Katil","m":70.3,"c":25.1,"p":"P.137"},"4_N.18":{"n":"Ayer Molek","m":90.2,"c":6,"p":"P.137"},"4_N.19":{"n":"Kesidang","m":48.2,"c":47.3,"p":"P.138"},"4_N.20":{"n":"Kota Laksamana","m":33.9,"c":61.5,"p":"P.138"},"4_N.21":{"n":"Duyong","m":75.4,"c":20.6,"p":"P.138"},"4_N.22":{"n":"Bandar Hilir","m":18.1,"c":68.5,"p":"P.138"},"4_N.23":{"n":"Telok Mas","m":73.9,"c":23.6,"p":"P.138"},"4_N.24":{"n":"Bemban","m":70.2,"c":14,"p":"P.139"},"4_N.25":{"n":"Rim","m":77.9,"c":9.7,"p":"P.139"},"4_N.26":{"n":"Serkam","m":94.9,"c":2.4,"p":"P.139"},"4_N.27":{"n":"Merlimau","m":80.9,"c":10.1,"p":"P.139"},"4_N.28":{"n":"Sungai Rambai","m":92.5,"c":6.3,"p":"P.139"},"1_N.01":{"n":"Buloh Kasap","m":61.2,"c":29.4,"p":"P.140"},"1_N.02":{"n":"Jementah","m":55.8,"c":35.7,"p":"P.140"},"1_N.03":{"n":"Pemanis","m":62,"c":35.9,"p":"P.141"},"1_N.04":{"n":"Kemelah","m":59.5,"c":34.3,"p":"P.141"},"1_N.05":{"n":"Tenang","m":54.8,"c":33.7,"p":"P.142"},"1_N.06":{"n":"Bekok","m":45.2,"c":33.1,"p":"P.142"},"1_N.07":{"n":"Bukit Kepong","m":78.6,"c":18.9,"p":"P.143"},"1_N.08":{"n":"Bukit Pasir","m":69.2,"c":27,"p":"P.143"},"1_N.09":{"n":"Gambir","m":63.7,"c":30.6,"p":"P.144"},"1_N.10":{"n":"Tangkak","m":58.4,"c":31,"p":"P.144"},"1_N.11":{"n":"Serom","m":74.9,"c":23.2,"p":"P.144"},"1_N.12":{"n":"Bentayan","m":34.9,"c":62.1,"p":"P.145"},"1_N.13":{"n":"Simpang Jeram","m":52.3,"c":45.4,"p":"P.145"},"1_N.14":{"n":"Bukit Naning","m":68.1,"c":30.7,"p":"P.145"},"1_N.15":{"n":"Maharani","m":64.8,"c":33.7,"p":"P.146"},"1_N.16":{"n":"Sungai Balang","m":77.3,"c":22.5,"p":"P.146"},"1_N.17":{"n":"Semerah","m":85.1,"c":14.5,"p":"P.147"},"1_N.18":{"n":"Sri Medan","m":94.2,"c":5.2,"p":"P.147"},"1_N.19":{"n":"Yong Peng","m":47.3,"c":47,"p":"P.148"},"1_N.20":{"n":"Semarang","m":89.4,"c":10.1,"p":"P.148"},"1_N.21":{"n":"Parit Yaani","m":58.9,"c":40,"p":"P.149"},"1_N.22":{"n":"Parit Raja","m":79.5,"c":17.3,"p":"P.149"},"1_N.23":{"n":"Penggaram","m":42.4,"c":55.7,"p":"P.150"},"1_N.24":{"n":"Senggarang","m":67,"c":31.9,"p":"P.150"},"1_N.25":{"n":"Rengit","m":88.2,"c":11.5,"p":"P.150"},"1_N.26":{"n":"Machap","m":69.2,"c":25.5,"p":"P.151"},"1_N.27":{"n":"Layang-Layang","m":64.8,"c":23.4,"p":"P.151"},"1_N.28":{"n":"Mengkibol","m":48.3,"c":41,"p":"P.152"},"1_N.29":{"n":"Mahkota","m":58.8,"c":33.3,"p":"P.152"},"1_N.30":{"n":"Paloh","m":57,"c":27.3,"p":"P.153"},"1_N.31":{"n":"Kahang","m":78.9,"c":17.7,"p":"P.153"},"1_N.32":{"n":"Endau","m":87.4,"c":11.6,"p":"P.154"},"1_N.33":{"n":"Tenggaroh","m":90.2,"c":8.1,"p":"P.154"},"1_N.34":{"n":"Panti","m":83.1,"c":12.5,"p":"P.155"},"1_N.35":{"n":"Pasir Raja","m":74.9,"c":17.4,"p":"P.155"},"1_N.36":{"n":"Sedili","m":99.2,"c":0.4,"p":"P.156"},"1_N.37":{"n":"Johor Lama","m":92.6,"c":5.7,"p":"P.156"},"1_N.38":{"n":"Penawar","m":98.4,"c":0.9,"p":"P.157"},"1_N.39":{"n":"Tanjung Surat","m":86,"c":12.9,"p":"P.157"},"1_N.40":{"n":"Tiram","m":72.4,"c":19.1,"p":"P.158"},"1_N.41":{"n":"Puteri Wangsa","m":38.9,"c":53.2,"p":"P.158"},"1_N.42":{"n":"Johor Jaya","m":51.7,"c":40.9,"p":"P.159"},"1_N.43":{"n":"Permas","m":66.6,"c":25,"p":"P.159"},"1_N.44":{"n":"Larkin","m":63.9,"c":28.3,"p":"P.160"},"1_N.45":{"n":"Stulang","m":43,"c":51.5,"p":"P.160"},"1_N.46":{"n":"Perling","m":39.3,"c":47.5,"p":"P.161"},"1_N.47":{"n":"Kempas","m":63.3,"c":27.1,"p":"P.161"},"1_N.48":{"n":"Skudai","m":31.5,"c":54.5,"p":"P.162"},"1_N.49":{"n":"Kota Iskandar","m":55.2,"c":32.6,"p":"P.162"},"1_N.50":{"n":"Bukit Permai","m":61.7,"c":26.2,"p":"P.163"},"1_N.51":{"n":"Bukit Batu","m":49.7,"c":40.9,"p":"P.163"},"1_N.52":{"n":"Senai","m":50.6,"c":37.8,"p":"P.163"},"1_N.53":{"n":"Benut","m":83.9,"c":15.7,"p":"P.164"},"1_N.54":{"n":"Pulai Sebatang","m":74.3,"c":24.4,"p":"P.164"},"1_N.55":{"n":"Pekan Nanas","m":65.9,"c":32.2,"p":"P.165"},"1_N.56":{"n":"Kukup","m":67.8,"c":30.9,"p":"P.165"},"12_N.01":{"n":"Banggi","m":98.8,"c":0,"p":"P.167"},"12_N.02":{"n":"Bengkoka","m":98.9,"c":1,"p":"P.167"},"12_N.03":{"n":"Pitas","m":98.7,"c":0.6,"p":"P.167"},"12_N.04":{"n":"Tanjong Kapor","m":89.3,"c":10.3,"p":"P.167"},"12_N.05":{"n":"Matunggong","m":98.4,"c":1.4,"p":"P.168"},"12_N.06":{"n":"Bandau","m":97,"c":2.4,"p":"P.168"},"12_N.07":{"n":"Tandek","m":97.4,"c":2.1,"p":"P.168"},"12_N.08":{"n":"Pintasan","m":98.2,"c":1.2,"p":"P.169"},"12_N.09":{"n":"Tempasuk","m":99,"c":0.6,"p":"P.169"},"12_N.10":{"n":"Usukan","m":95.5,"c":4,"p":"P.169"},"12_N.11":{"n":"Kadamaian","m":99.1,"c":0.5,"p":"P.169"},"12_N.12":{"n":"Sulaman","m":97,"c":2,"p":"P.170"},"12_N.13":{"n":"Pantai Dalit","m":96.6,"c":2.7,"p":"P.170"},"12_N.14":{"n":"Tamparuli","m":95.8,"c":3.1,"p":"P.170"},"12_N.15":{"n":"Kiulu","m":99.3,"c":0.6,"p":"P.170"},"12_N.16":{"n":"Karambunai","m":92.2,"c":6.1,"p":"P.171"},"12_N.17":{"n":"Darau","m":85.1,"c":13.2,"p":"P.171"},"12_N.18":{"n":"Inanam","m":76.9,"c":21.8,"p":"P.171"},"12_N.19":{"n":"Likas","m":67.5,"c":30.5,"p":"P.172"},"12_N.20":{"n":"Api-Api","m":80.2,"c":19.3,"p":"P.172"},"12_N.21":{"n":"Luyang","m":53.3,"c":45.4,"p":"P.172"},"12_N.22":{"n":"Tanjong Aru","m":90.5,"c":8.3,"p":"P.173"},"12_N.23":{"n":"Petagas","m":92.7,"c":5.7,"p":"P.173"},"12_N.24":{"n":"Tanjung Keramat","m":91,"c":6.9,"p":"P.173"},"12_N.25":{"n":"Kapayan","m":68.2,"c":30,"p":"P.174"},"12_N.26":{"n":"Moyog","m":89.3,"c":9.6,"p":"P.174"},"12_N.27":{"n":"Limbahau","m":93.8,"c":5.6,"p":"P.175"},"12_N.28":{"n":"Kawang","m":95.5,"c":3.4,"p":"P.175"},"12_N.29":{"n":"Pantai Manis","m":92.8,"c":6.2,"p":"P.175"},"12_N.30":{"n":"Bongawan","m":98.8,"c":0.8,"p":"P.176"},"12_N.31":{"n":"Membakut","m":96.4,"c":2.8,"p":"P.176"},"12_N.32":{"n":"Klias","m":91.3,"c":7.4,"p":"P.177"},"12_N.33":{"n":"Kuala Penyu","m":98,"c":1.2,"p":"P.177"},"12_N.34":{"n":"Lumadan","m":92.6,"c":6.7,"p":"P.178"},"12_N.35":{"n":"Sindumin","m":97.7,"c":1.7,"p":"P.178"},"12_N.36":{"n":"Kundasang","m":98.8,"c":0.8,"p":"P.179"},"12_N.37":{"n":"Karanaan","m":97.8,"c":1.9,"p":"P.179"},"12_N.38":{"n":"Paginatan","m":99,"c":0.6,"p":"P.179"},"12_N.39":{"n":"Tambunan","m":99.2,"c":0.6,"p":"P.180"},"12_N.40":{"n":"Bingkor","m":95.9,"c":3.3,"p":"P.180"},"12_N.41":{"n":"Liawan","m":87.4,"c":10.9,"p":"P.180"},"12_N.42":{"n":"Melalap","m":94.3,"c":5.2,"p":"P.181"},"12_N.43":{"n":"Kemabong","m":97.7,"c":1.8,"p":"P.181"},"12_N.44":{"n":"Tulid","m":98.8,"c":1,"p":"P.182"},"12_N.45":{"n":"Sook","m":97.5,"c":1.8,"p":"P.182"},"12_N.46":{"n":"Nabawan","m":99.6,"c":0.3,"p":"P.182"},"12_N.47":{"n":"Telupid","m":96.5,"c":0.7,"p":"P.183"},"12_N.48":{"n":"Sugut","m":97.8,"c":0.6,"p":"P.183"},"12_N.49":{"n":"Labuk","m":98.5,"c":0.5,"p":"P.183"},"12_N.50":{"n":"Gum-Gum","m":88.2,"c":9.9,"p":"P.184"},"12_N.51":{"n":"Sungai Manila","m":88.6,"c":8.7,"p":"P.184"},"12_N.52":{"n":"Sungai Sibuga","m":85.3,"c":12.3,"p":"P.184"},"12_N.53":{"n":"Sekong","m":71.9,"c":26.2,"p":"P.185"},"12_N.54":{"n":"Karamunting","m":88.3,"c":9.2,"p":"P.185"},"12_N.55":{"n":"Elopura","m":71,"c":27.3,"p":"P.186"},"12_N.56":{"n":"Tanjong Papat","m":85.5,"c":11.7,"p":"P.186"},"12_N.57":{"n":"Kuamut","m":98.8,"c":0.8,"p":"P.187"},"12_N.58":{"n":"Lamag","m":92.4,"c":0.6,"p":"P.187"},"12_N.59":{"n":"Sukau","m":93.6,"c":0.6,"p":"P.187"},"12_N.60":{"n":"Tungku","m":95.8,"c":0.8,"p":"P.188"},"12_N.61":{"n":"Segama","m":84.5,"c":11.4,"p":"P.188"},"12_N.62":{"n":"Silam","m":93.2,"c":5,"p":"P.188"},"12_N.63":{"n":"Kunak","m":92,"c":1.8,"p":"P.188"},"12_N.64":{"n":"Sulabayan","m":99.4,"c":0.1,"p":"P.189"},"12_N.65":{"n":"Senallang","m":97.6,"c":1.5,"p":"P.189"},"12_N.66":{"n":"Bugaya","m":97.7,"c":0.9,"p":"P.189"},"12_N.67":{"n":"Balung","m":89,"c":6.3,"p":"P.190"},"12_N.68":{"n":"Apas","m":89.5,"c":5.9,"p":"P.190"},"12_N.69":{"n":"Sri Tanjong","m":53.3,"c":41.4,"p":"P.190"},"12_N.70":{"n":"Kukusan","m":78,"c":17.9,"p":"P.191"},"12_N.71":{"n":"Tanjung Batu","m":96,"c":2.1,"p":"P.191"},"12_N.72":{"n":"Merotai","m":85.1,"c":11.5,"p":"P.191"},"12_N.73":{"n":"Sebatik","m":98.1,"c":0.4,"p":"P.191"}}}; if (typeof module === 'object' && module.exports) { module.exports = d; } r.MyPolitikWarisanData = d; })(typeof globalThis !== 'undefined' ? globalThis : this);
/* js/warisan.js */
;/* ==========================================================================
   Nusa Politik — js/warisan.js   (v13.55)
   Parti Warisan (WARISAN), parti tanpa gabungan (kumpulan "Lain-lain"), MOD RINGAN: enjin yang sama seperti PPP/PBRS
   (Cawangan, Bahagian = kawasan Parlimen, Pusat). Kawasan operasi: Sabah, Labuan dan Semenanjung. DUN Sabah dipilih dalam PRN Sabah (js/sabah.js).
   Mekanik khas "Pembangkang Utama Sabah" (mockup Warisan, dipersetujui):
     1. Gelombang Warisan (0-100, mula 40, susut 1 sebulan ke arah 40): setiap 10 mata melebihi 40 = kerusi Warisan +2 dalam PRN Sabah (maks +12).
     2. Jelajah Sabah, Serang isu kerajaan GRS, Pikat ADUN goyah (kerusi +1, sekali setahun).
     3. Warisan + separuh kerusi lain >= 37 selepas PRN: Warisan membentuk kerajaan Sabah (laluan Ketua Menteri melalui aliran MB sedia ada).
     4. Tiada kuota gabungan: bertanding di semua kerusi kawasan operasi; di Semenanjung sangat sukar (ofset undi negatif).
   State: p.warisan = { gelombang, jelajahBulan, serangBulan, pikatTahun, pikat, pikatPRN, pusat:{} }
   SEMUA ANGKA BERTANDA ANDAIAN IALAH ANDAIAN PERMAINAN. Permainan simulasi; bukan laman rasmi parti.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikWarisan = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function DATA() { return modul('MyPolitikWarisanData', 'warisan-data.js') || { parlimen: {}, dun: {} }; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(t, b) { return (parseInt(t, 10) || 0) * 12 + (parseInt(b, 10) || 1); }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  var CONFIG = {
    TAHUN_MULA: 2027, KITARAN_TAHUN: 3, BULAN_PUSAT: 9,                 // ANDAIAN: takwim bulan 3/5/9; pemilihan setiap 3 tahun dari 2027
    KUOTA_PARLIMEN: 0, KUOTA_DUN: 0,
    GELOMBANG: { awal: 40, susut: 1, langkah: 10, kerusi: 2, maks: 12 },
    JELAJAH: { ap: 2, myr: 2500, naik: 4, akarUmbi: 2 },
    SERANG: { ap: 1, naik: 3, gagal: 0.3, reputasi: -1 },
    PIKAT: { ap: 3, myr: 15000, peluang: 0.25 },
    OFSET: { semenanjung: -14 },
    PUSAT: { sendiri: 60, lain: [30, 45], bonusSkala: 0.3, wakilBahagian: 6, mt: 30 }
  };

  function adalah(p) { return !!(p && p.parti === 'WARISAN'); }
  function st(p) {
    var m = p && p.warisan && typeof p.warisan === 'object' ? p.warisan : {};
    if (typeof m.gelombang !== 'number') { m.gelombang = CONFIG.GELOMBANG.awal; }
    if (typeof m.pikat !== 'number') { m.pikat = 0; }
    if (!m.pusat || typeof m.pusat !== 'object') { m.pusat = {}; }
    return m;
  }
  function simpan(p, m, kesan, log) {
    return S().applyEffects(kesan || {}, { kiraTindakan: !!(log && log.kira), patch: { warisan: m }, log: log && log.nama ? { tindakan: log.tindakan || 'warisan', nama: log.nama, peringkat: 'ahli' } : undefined });
  }
  function sekarang(p) { return idx(p.tahun, p.bulan); }
  function kodPL(p) { var k = p && p.kod && p.kod.parlimen; return k ? 'P.' + String(parseInt(k, 10)).padStart(3, '0') : null; }
  function getPRU(p) { var P0 = PRU(); try { return P0 && P0.getPRU ? P0.getPRU(p) : (p && p.pru) || {}; } catch (e) { return (p && p.pru) || {}; } }
  function prnTerakhir(p) { var r = (getPRU(p).riwayat || []).filter(function (x) { return x && x.jenis === 'PRN'; }); var l = r[r.length - 1]; return l ? idx(l.tahun, l.bulan) : 0; }
  /** Kawasan Sabah / Labuan (bukan Semenanjung). */
  function diSabah(p) { var d = DATA(), kp = kodPL(p), x = kp ? d.parlimen[kp] : null; return !!x && (x.ng === '12' || kp === 'P.166'); }

  /* ---------- Kawasan (antara muka sama seperti MCA/MIC/PPP untuk js/pru.js) ---------- */
  function kawasan(p) {
    var d = DATA(), kp = kodPL(p), pl = kp ? d.parlimen[kp] : null, dn = null;
    if (pl && p.kod && p.kod.dun && parseInt(p.kod.dun, 10) > 0) { var kd = pl.ng + '_N.' + String(parseInt(p.kod.dun, 10)).padStart(2, '0'); dn = d.dun[kd] ? Object.assign({ kod: kd }, d.dun[kd]) : null; }
    return { parlimen: pl ? Object.assign({ kod: kp }, pl) : null, dun: dn, kuotaPL: !!pl, kuotaDUN: !!dn, bilBahagian: Object.keys(d.parlimen).length };
  }
  function sebabKuota(p, jenis) { return 'Kerusi ' + (jenis === 'DUN' ? 'DUN' : 'Parlimen') + ' ini di luar kawasan operasi WARISAN'; }
  /** Ofset undi kerusi: kubu Sabah ikut Gelombang; Semenanjung sangat sukar. */
  function ofset(p) { return diSabah(p) ? Math.round((st(p).gelombang - CONFIG.GELOMBANG.awal) * 0.1 * 10) / 10 : CONFIG.OFSET.semenanjung; }
  function lawan(p, jenis) { return diSabah(p) ? (jenis === 'DUN' ? ['GRS', 'BN'] : ['GRS', 'PH']) : ['PH', 'PN']; }
  /** Kerusi tambahan Warisan dalam anggaran PRN Sabah (js/sabah.js). */
  function bonusPRN(p) { if (!adalah(p)) { return 0; } var m = st(p), G = CONFIG.GELOMBANG; return Math.min(G.maks, Math.floor(Math.max(0, m.gelombang - G.awal) / G.langkah) * G.kerusi) + m.pikat; }
  /** Anggaran kerusi Parlimen nasional (js/pru.js janaNasional, js/paparan.js): 2-8 kerusi, tiada rakan. */
  function kerusiParlimen(pop, rng) { var Sv = S(), p = Sv && Sv.loadPlayer ? Sv.loadPlayer() : null, g = p ? st(p).gelombang : CONFIG.GELOMBANG.awal; return { parti: clamp(Math.round(2 + (g - 40) / 15 + rng() * 4), 1, 10), rakan: 0 }; }
  /** Bahagian kerusi DUN negeri: Sabah ikut anggaran PRN (js/paparan.js mengatasi); negeri lain hampir tiada. */
  function kadarDUN(kodNegeri, pop, rng) { return String(kodNegeri) === '12' ? 0.34 : clamp(rng() * 0.02, 0, 0.02); }

  /* ---------- Kitaran pemilihan 3 tahun dari 2027 (ANDAIAN) ---------- */
  function adalahTahunPemilihan(p, tahun) { var t = parseInt(tahun, 10); return t >= CONFIG.TAHUN_MULA && (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN === 0; }
  function tahunSeterusnya(p, tahun) { var t = parseInt(tahun, 10); if (t <= CONFIG.TAHUN_MULA) { return CONFIG.TAHUN_MULA; } var b = (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN; return b === 0 ? t : t + CONFIG.KITARAN_TAHUN - b; }
  function tahunLepas(p, tahun) { var t = parseInt(tahun, 10); return t < CONFIG.TAHUN_MULA ? null : t - ((t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN); }

  /* ---------- Pemilihan Pusat (ANDAIAN 6 perwakilan setiap Bahagian + Majlis Tertinggi) ---------- */
  function ringkasPusat(p) {
    var d = DATA(), m = st(p), own = kodPL(p), ks = Object.keys(d.parlimen), jum = 0;
    ks.forEach(function (k) { var v = m.pusat[k]; if (typeof v !== 'number') { var c = CONFIG.PUSAT.lain; v = k === own ? CONFIG.PUSAT.sendiri : c[0] + (hash(String(p.id) + '|warisan|' + k) % (c[1] - c[0] + 1)); } jum += v; });
    var purata = ks.length ? jum / ks.length : 0, pengundi = ks.length * CONFIG.PUSAT.wakilBahagian + CONFIG.PUSAT.mt;
    return { purata: Math.round(purata * 10) / 10, pengundi: pengundi, bilBahagian: ks.length, sokongUndi: Math.round(pengundi * purata / 100) };
  }
  function bonusPusat(p) { return adalah(p) ? Math.round((ringkasPusat(p).purata - 40) * CONFIG.PUSAT.bonusSkala * 10) / 10 : 0; }

  /* ---------- Tindakan ---------- */
  function semakAsas(p, ap, myr, kunci, nilai) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk WARISAN.' }; }
    var m = st(p); if (kunci && m[kunci] === nilai) { return { boleh: false, sebab: kunci === 'pikatTahun' ? 'Sudah dibuat tahun ini.' : 'Sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < ap) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    if (myr && (Number(p.myr) || 0) < myr) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function statusJelajah(p) { return semakAsas(p, CONFIG.JELAJAH.ap, CONFIG.JELAJAH.myr, 'jelajahBulan', sekarang(p)); }
  function statusSerang(p) { return semakAsas(p, CONFIG.SERANG.ap, 0, 'serangBulan', sekarang(p)); }
  function statusPikat(p) { return semakAsas(p, CONFIG.PIKAT.ap, CONFIG.PIKAT.myr, 'pikatTahun', parseInt(p.tahun, 10)); }
  function jelajah() {
    var p = S().loadPlayer(), s0 = statusJelajah(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var m = st(p), a = m.gelombang, C = CONFIG.JELAJAH; m.gelombang = clamp(a + C.naik, 0, 100); m.jelajahBulan = sekarang(p);
    var r = simpan(p, m, { ap: -C.ap, myr: -C.myr, kesetiaan: { akarUmbi: C.akarUmbi } }, { kira: true, tindakan: 'warisan_jelajah', nama: 'Jelajah Sabah' });
    return r.ok ? { ok: true, mesej: 'Jelajah Warisan ke pekan dan kampung Sabah mendapat sambutan. Gelombang Warisan ' + Math.round(a) + ' → ' + Math.round(m.gelombang) + ', sokongan akar umbi +' + C.akarUmbi + '.' } : { ok: false, ralat: r.ralat };
  }
  function serang(o) {
    var p = S().loadPlayer(), s0 = statusSerang(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var m = st(p), C = CONFIG.SERANG, r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|warisan|serang|' + sekarang(p)), gagal = r() < C.gagal, a = m.gelombang;
    m.serangBulan = sekarang(p); if (!gagal) { m.gelombang = clamp(a + C.naik, 0, 100); }
    var res = simpan(p, m, gagal ? { ap: -C.ap, reputasi: C.reputasi } : { ap: -C.ap }, { kira: true, tindakan: 'warisan_serang', nama: 'Serang isu kerajaan GRS' + (gagal ? ' (gagal)' : '') });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    return { ok: true, jaya: !gagal, mesej: gagal ? 'Kerajaan GRS membalas dengan fakta dan angka; serangan anda dilihat tidak tepat. Reputasi ' + C.reputasi + '.'
      : 'Isu bekalan air, elektrik dan jalan rosak yang anda bangkitkan menjadi perbualan rakyat. Gelombang Warisan ' + Math.round(a) + ' → ' + Math.round(m.gelombang) + '.' };
  }
  function pikat(o) {
    var p = S().loadPlayer(), s0 = statusPikat(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var m = st(p), C = CONFIG.PIKAT, r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|warisan|pikat|' + sekarang(p)), jaya = r() < C.peluang;
    m.pikatTahun = parseInt(p.tahun, 10); if (jaya) { m.pikat += 1; }
    var res = simpan(p, m, { ap: -C.ap, myr: -C.myr }, { kira: true, tindakan: 'warisan_pikat', nama: 'Pikat ADUN goyah' + (jaya ? ' (berjaya)' : ' (gagal)') });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    return { ok: true, jaya: jaya, mesej: jaya ? 'Seorang ADUN penyokong kerajaan melompat ke Warisan. Kerusi Warisan dalam PRN Sabah +1 (jumlah +' + m.pikat + ').' : 'ADUN yang didekati memilih kekal bersama kerajaan GRS (peluang ' + Math.round(C.peluang * 100) + '%).' };
  }

  /* ---------- Bulanan (rantaian kalendar) ---------- */
  function prosesBulan() { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !adalah(pI)) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !adalah(p)) { return { peristiwa: ev }; }
    var m = st(p), G = CONFIG.GELOMBANG, tPRN = prnTerakhir(p);
    if (m.pikat && tPRN && (m.pikatPRN || 0) < tPRN) { m.pikat = 0; m.pikatPRN = tPRN; } else if (!m.pikatPRN) { m.pikatPRN = tPRN; }
    if (m.gelombang > G.awal) { m.gelombang = Math.max(G.awal, m.gelombang - G.susut); } else if (m.gelombang < G.awal) { m.gelombang = Math.min(G.awal, m.gelombang + G.susut); }
    simpan(p, m, {}, null);
    return { peristiwa: ev };
  }

  /** Ringkasan untuk kad UI. */
  function keadaan(p) {
    var m = st(p), sb = getPRU(p).sabahPRN, B = modul('MyPolitikSabah', 'sabah.js'), P25 = B && B.CONFIG ? B.CONFIG.PRN_2025 : { tahun: 2025, GRS: 29, Warisan: 25, BN: 6, UPKO: 3, lain: 10 };
    return { gelombang: Math.round(m.gelombang), bonus: bonusPRN(p), pikat: m.pikat, sabah: diSabah(p), dun: sb && typeof sb.Warisan === 'number' ? sb : P25, kawasan: kawasan(p),
      jelajah: statusJelajah(p), serang: statusSerang(p), pikatS: statusPikat(p) };
  }

  return { CONFIG: CONFIG, adalah: adalah, diSabah: diSabah, kawasan: kawasan, sebabKuota: sebabKuota, ofset: ofset, lawan: lawan, bonusPRN: bonusPRN, kerusiParlimen: kerusiParlimen, kadarDUN: kadarDUN,
    adalahTahunPemilihan: adalahTahunPemilihan, tahunLepas: tahunLepas, tahunSeterusnya: tahunSeterusnya, ringkasPusat: ringkasPusat, bonusPusat: bonusPusat,
    gelombang: function (p) { return st(p).gelombang; }, keadaan: keadaan,
    statusJelajah: statusJelajah, jelajah: jelajah, statusSerang: statusSerang, serang: serang, statusPikat: statusPikat, pikat: pikat, prosesBulan: prosesBulan };
});
/* js/warisan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/warisan-ui.js   (v13.55)
   Kad "⛵ Warisan: Pembangkang Utama Sabah" di tab Profil (logik dalam js/warisan.js; PRN Sabah dalam js/sabah.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikWarisan, S = W.MyPolitikSave;
  if (!M || !S) { return; }
  var esc = W.NusaAsas.esc;
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function UI() { return W.NusaUI || {}; }
  function btn(id, teks, t) { return '<button type="button" class="btn btn--sm" data-war="' + id + '"' + (t && t.boleh === false ? ' disabled' : '') + '>' + esc(teks) + '</button>'; }
  function act(tajuk, info, t, b) { return '<div class="prkl-act"><div><b>' + tajuk + '</b><small>' + esc(info) + '</small>' + (t && !t.boleh && t.sebab ? '<small class="jm-amaran">' + esc(t.sebab) + '</small>' : '') + '</div>' + b + '</div>'; }
  function kad(p) {
    try {
      if (!M.adalah(p)) { return ''; }
      var C = M.CONFIG, k = M.keadaan(p), d = k.dun, kw = k.kawasan, h = '<section class="card war-kad">';
      h += '<div class="war-ban"><img src="assets/images/logo-warisan.png" alt="" width="44" height="44"><div><b>⛵ Warisan: Pembangkang Utama Sabah</b><small>Ketua Pembangkang DUN: Shafie Apdal (NPC) · 37 / 73 untuk majoriti</small></div></div>';
      var seg = [['GRS', d.GRS + d.UPKO, '#1E5AA8'], ['BN', d.BN, '#2D50B8'], ['Warisan', d.Warisan, '#4FB3E8'], ['Lain-lain', d.lain, '#9AA0AA']];
      h += '<div class="grs-dun" role="img" aria-label="DUN Sabah">' + seg.map(function (x) { return '<i style="width:' + (x[1] / 73 * 100).toFixed(1) + '%;background:' + x[2] + '"></i>'; }).join('') + '</div>';
      h += '<small class="note">PRN ' + esc(d.tahun) + ': ' + seg.map(function (x) { return x[0] + ' ' + x[1]; }).join(' · ') + (d.kerajaanWarisan ? ' · Warisan membentuk kerajaan' : '') + '</small>';
      if (kw.parlimen) { h += '<p class="note">Bahagian ' + esc(kw.parlimen.n) + ' · anggaran ' + Number(kw.parlimen.a || 0).toLocaleString('en') + ' ahli dalam ' + kw.parlimen.b + ' Cawangan' + (k.sabah ? '' : ' · Semenanjung: calon Warisan sangat sukar menang (ofset undi ' + C.OFSET.semenanjung + ')') + '.</p>'; }
      h += '<div class="jm-meter__t"><span>Gelombang Warisan</span><b>' + k.gelombang + '/100</b></div><div class="prkl-bar war-bar"><i style="width:' + k.gelombang + '%"></i></div>';
      h += '<small class="note">Setiap ' + C.GELOMBANG.langkah + ' mata melebihi ' + C.GELOMBANG.awal + ' = kerusi Warisan +' + C.GELOMBANG.kerusi + ' dalam PRN Sabah (maks +' + C.GELOMBANG.maks + '). Susut ' + C.GELOMBANG.susut + ' sebulan. Bonus PRN sekarang: +' + k.bonus + ' kerusi.</small>';
      h += '<h3 style="margin:10px 0 4px">📋 Tindakan</h3>';
      h += act('⛵ Jelajah Sabah', C.JELAJAH.ap + ' AP · ' + rm(C.JELAJAH.myr) + ' · sekali sebulan · Gelombang +' + C.JELAJAH.naik + ', sokongan akar umbi +' + C.JELAJAH.akarUmbi, k.jelajah, btn('jelajah', 'Mula', k.jelajah));
      h += act('📢 Serang isu kerajaan GRS', C.SERANG.ap + ' AP · sekali sebulan · isu air, elektrik, jalan · Gelombang +' + C.SERANG.naik + '; gagal (' + Math.round(C.SERANG.gagal * 100) + '%): Reputasi ' + C.SERANG.reputasi, k.serang, btn('serang', 'Serang', k.serang));
      h += act('🤝 Pikat ADUN goyah', C.PIKAT.ap + ' AP · ' + rm(C.PIKAT.myr) + ' · sekali setahun · peluang ' + Math.round(C.PIKAT.peluang * 100) + '%: kerusi Warisan +1 dalam PRN (sekarang +' + k.pikat + ')', k.pikatS, btn('pikat', 'Pikat', k.pikatS));
      h += act('🏛️ Kerajaan baharu', 'Jika Warisan dan separuh kerusi lain mencapai 37 selepas PRN Sabah, Warisan membentuk kerajaan negeri: laluan Ketua Menteri.', null, '');
      h += '<p class="note">Persekutuan: Ahli Parlimen Warisan berada di blok pembangkang (kad pembangkang di tab Dewan). ⚠️ Gelombang, peluang dan kawasan operasi ialah andaian permainan.</p>';
      return h + '</section>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-war]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-war'), r = a === 'jelajah' ? M.jelajah() : a === 'serang' ? M.serang() : a === 'pikat' ? M.pikat() : null;
    if (!r) { return; }
    if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); }
    if (UI().render) { UI().render(); }
  });
  W.MyPolitikWarisanUI = { kad: kad };
})(window);
/* js/amanah-data.js */
;/* Dijana oleh tools/build-amanah.js. Jangan sunting dengan tangan. Kawasan Amanah (andaian permainan): kawasan Parlimen Bumiputera 30% ke atas (bukan Sarawak) + 4 Kawasan Sarawak (v14.38); m = peratus Bumiputera, r = kedudukan kuota Amanah dalam PH, a = anggaran ahli, w = Wakil Konvensyen Nasional (Fasal 12.1(d)), c = Cawangan, neg = negeri. */
(function (r) { var d = {"parlimen":{"P.089":{"n":"Bentong","m":61.9,"r":1,"ng":"6","neg":"Pahang","a":791,"w":5,"c":40},"P.102":{"n":"Bangi","m":62.2,"r":2,"ng":"10","neg":"Selangor","a":3029,"w":5,"c":53},"P.172":{"n":"Kota Kinabalu","m":62.2,"r":3,"ng":"12","neg":"Sabah","a":651,"w":5,"c":22},"P.116":{"n":"Wangsa Maju","m":61.7,"r":4,"ng":"14","neg":"WP Kuala Lumpur","a":1083,"w":5,"c":21},"P.097":{"n":"Selayang","m":61.5,"r":5,"ng":"10","neg":"Selangor","a":1767,"w":5,"c":43},"P.128":{"n":"Seremban","m":62.5,"r":6,"ng":"5","neg":"Negeri Sembilan","a":1497,"w":5,"c":41},"P.133":{"n":"Tampin","m":62.5,"r":7,"ng":"5","neg":"Negeri Sembilan","a":750,"w":5,"c":30},"P.080":{"n":"Raub","m":61,"r":8,"ng":"6","neg":"Pahang","a":672,"w":5,"c":39},"P.141":{"n":"Sekijang","m":60.5,"r":9,"ng":"1","neg":"Johor","a":580,"w":5,"c":26},"P.053":{"n":"Balik Pulau","m":63.7,"r":10,"ng":"7","neg":"Pulau Pinang","a":784,"w":5,"c":22},"P.159":{"n":"Pasir Gudang","m":60.2,"r":11,"ng":"1","neg":"Johor","a":1835,"w":5,"c":42},"P.121":{"n":"Lembah Pantai","m":59.1,"r":12,"ng":"14","neg":"WP Kuala Lumpur","a":851,"w":5,"c":18},"P.148":{"n":"Ayer Hitam","m":64.9,"r":13,"ng":"1","neg":"Johor","a":587,"w":5,"c":27},"P.144":{"n":"Ledang","m":65.7,"r":14,"ng":"1","neg":"Johor","a":1024,"w":5,"c":49},"P.140":{"n":"Segamat","m":58,"r":15,"ng":"1","neg":"Johor","a":609,"w":5,"c":43},"P.127":{"n":"Jempol","m":66.4,"r":16,"ng":"5","neg":"Negeri Sembilan","a":943,"w":5,"c":40},"P.165":{"n":"Tanjung Piai","m":66.7,"r":17,"ng":"1","neg":"Johor","a":696,"w":5,"c":27},"P.099":{"n":"Ampang","m":67.1,"r":18,"ng":"10","neg":"Selangor","a":1362,"w":5,"c":37},"P.150":{"n":"Batu Pahat","m":56.8,"r":19,"ng":"1","neg":"Johor","a":1123,"w":5,"c":44},"P.112":{"n":"Kuala Langat","m":67.3,"r":20,"ng":"10","neg":"Selangor","a":1577,"w":5,"c":45},"P.115":{"n":"Batu","m":56.6,"r":21,"ng":"14","neg":"WP Kuala Lumpur","a":953,"w":5,"c":23},"P.090":{"n":"Bera","m":67.4,"r":22,"ng":"6","neg":"Pahang","a":765,"w":5,"c":36},"P.151":{"n":"Simpang Renggam","m":67.5,"r":23,"ng":"1","neg":"Johor","a":597,"w":5,"c":26},"P.119":{"n":"Titiwangsa","m":67.7,"r":24,"ng":"14","neg":"WP Kuala Lumpur","a":791,"w":5,"c":20},"P.124":{"n":"Bandar Tun Razak","m":67.9,"r":25,"ng":"14","neg":"WP Kuala Lumpur","a":1206,"w":5,"c":19},"P.153":{"n":"Sembrong","m":68.3,"r":26,"ng":"1","neg":"Johor","a":554,"w":5,"c":29},"P.137":{"n":"Hang Tuah Jaya","m":68.4,"r":27,"ng":"4","neg":"Melaka","a":1224,"w":5,"c":32},"P.009":{"n":"Alor Setar","m":68.5,"r":28,"ng":"2","neg":"Kedah","a":1057,"w":5,"c":52},"P.132":{"n":"Port Dickson","m":55.2,"r":29,"ng":"5","neg":"Negeri Sembilan","a":897,"w":5,"c":32},"P.075":{"n":"Bagan Datuk","m":55.1,"r":30,"ng":"8","neg":"Perak","a":475,"w":5,"c":41},"P.015":{"n":"Sungai Petani","m":69.2,"r":31,"ng":"2","neg":"Kedah","a":1775,"w":5,"c":50},"P.160":{"n":"Johor Bahru","m":54.8,"r":32,"ng":"1","neg":"Johor","a":1086,"w":5,"c":40},"P.146":{"n":"Muar","m":69.6,"r":33,"ng":"1","neg":"Johor","a":711,"w":5,"c":33},"P.118":{"n":"Setiawangsa","m":69.7,"r":34,"ng":"14","neg":"WP Kuala Lumpur","a":984,"w":5,"c":17},"P.017":{"n":"Padang Serai","m":70.1,"r":35,"ng":"2","neg":"Kedah","a":1445,"w":5,"c":43},"P.149":{"n":"Sri Gading","m":70.1,"r":36,"ng":"1","neg":"Johor","a":841,"w":5,"c":30},"P.093":{"n":"Sungai Besar","m":70.2,"r":37,"ng":"10","neg":"Selangor","a":674,"w":5,"c":30},"P.163":{"n":"Kulai","m":53.7,"r":38,"ng":"1","neg":"Johor","a":1252,"w":5,"c":44},"P.138":{"n":"Kota Melaka","m":53.4,"r":39,"ng":"4","neg":"Melaka","a":1296,"w":5,"c":46},"P.158":{"n":"Tebrau","m":53.1,"r":40,"ng":"1","neg":"Johor","a":1881,"w":5,"c":44},"P.152":{"n":"Kluang","m":52.9,"r":41,"ng":"1","neg":"Johor","a":1042,"w":5,"c":40},"P.063":{"n":"Tambun","m":71.2,"r":42,"ng":"8","neg":"Perak","a":1730,"w":5,"c":37},"P.107":{"n":"Sungai Buloh","m":71.2,"r":43,"ng":"10","neg":"Selangor","a":1828,"w":5,"c":28},"P.071":{"n":"Gopeng","m":52.7,"r":44,"ng":"8","neg":"Perak","a":1126,"w":5,"c":33},"P.113":{"n":"Sepang","m":71.3,"r":45,"ng":"10","neg":"Selangor","a":1966,"w":5,"c":51},"P.072":{"n":"Tapah","m":71.6,"r":46,"ng":"8","neg":"Perak","a":646,"w":5,"c":37},"P.101":{"n":"Hulu Langat","m":71.7,"r":47,"ng":"10","neg":"Selangor","a":1932,"w":5,"c":41},"P.057":{"n":"Parit Buntar","m":72,"r":48,"ng":"8","neg":"Perak","a":703,"w":5,"c":32},"P.105":{"n":"Petaling Jaya","m":52,"r":49,"ng":"10","neg":"Selangor","a":1513,"w":5,"c":56},"P.078":{"n":"Cameron Highlands","m":72.2,"r":50,"ng":"6","neg":"Pahang","a":509,"w":5,"c":29},"P.100":{"n":"Pandan","m":51.6,"r":51,"ng":"10","neg":"Selangor","a":1162,"w":5,"c":34},"P.143":{"n":"Pagoh","m":72.8,"r":52,"ng":"1","neg":"Johor","a":768,"w":5,"c":47},"P.186":{"n":"Sandakan","m":73.1,"r":53,"ng":"12","neg":"Sabah","a":592,"w":5,"c":17},"P.135":{"n":"Alor Gajah","m":73.3,"r":54,"ng":"4","neg":"Melaka","a":1023,"w":5,"c":41},"P.111":{"n":"Kota Raja","m":50.5,"r":55,"ng":"10","neg":"Selangor","a":1983,"w":5,"c":46},"P.047":{"n":"Nibong Tebal","m":50.4,"r":56,"ng":"7","neg":"Pulau Pinang","a":772,"w":5,"c":25},"P.060":{"n":"Taiping","m":50.4,"r":57,"ng":"8","neg":"Perak","a":887,"w":5,"c":42},"P.145":{"n":"Bakri","m":50.3,"r":58,"ng":"1","neg":"Johor","a":728,"w":5,"c":34},"P.018":{"n":"Kulim-Bandar Baharu","m":73.8,"r":59,"ng":"2","neg":"Kedah","a":978,"w":5,"c":41},"P.062":{"n":"Sungai Siput","m":50.2,"r":60,"ng":"8","neg":"Perak","a":534,"w":5,"c":38},"P.142":{"n":"Labis","m":50,"r":61,"ng":"1","neg":"Johor","a":388,"w":5,"c":34},"P.014":{"n":"Merbok","m":74.1,"r":62,"ng":"2","neg":"Kedah","a":1495,"w":5,"c":40},"P.077":{"n":"Tanjong Malim","m":74.1,"r":63,"ng":"8","neg":"Perak","a":1022,"w":5,"c":49},"P.076":{"n":"Teluk Intan","m":49.9,"r":64,"ng":"8","neg":"Perak","a":639,"w":5,"c":37},"P.108":{"n":"Shah Alam","m":74.5,"r":65,"ng":"10","neg":"Selangor","a":1977,"w":5,"c":40},"P.103":{"n":"Puchong","m":49.4,"r":66,"ng":"10","neg":"Selangor","a":1196,"w":5,"c":35},"P.174":{"n":"Penampang","m":74.7,"r":67,"ng":"12","neg":"Sabah","a":888,"w":5,"c":20},"P.094":{"n":"Hulu Selangor","m":75.3,"r":68,"ng":"10","neg":"Selangor","a":1807,"w":5,"c":50},"P.010":{"n":"Kuala Kedah","m":75.6,"r":69,"ng":"2","neg":"Kedah","a":1482,"w":5,"c":52},"P.082":{"n":"Indera Mahkota","m":75.8,"r":70,"ng":"6","neg":"Pahang","a":1409,"w":5,"c":24},"P.088":{"n":"Temerloh","m":75.9,"r":71,"ng":"6","neg":"Pahang","a":1221,"w":5,"c":44},"P.185":{"n":"Batu Sapi","m":75.9,"r":72,"ng":"12","neg":"Sabah","a":523,"w":5,"c":13},"P.059":{"n":"Bukit Gantang","m":76.1,"r":73,"ng":"8","neg":"Perak","a":1056,"w":5,"c":37},"P.126":{"n":"Jelebu","m":76.2,"r":74,"ng":"5","neg":"Negeri Sembilan","a":665,"w":5,"c":35},"P.162":{"n":"Iskandar Puteri","m":47.7,"r":75,"ng":"1","neg":"Johor","a":1651,"w":5,"c":46},"P.161":{"n":"Pulai","m":47.3,"r":76,"ng":"1","neg":"Johor","a":1188,"w":5,"c":40},"P.136":{"n":"Tangga Batu","m":76.8,"r":77,"ng":"4","neg":"Melaka","a":1361,"w":5,"c":24},"P.164":{"n":"Pontian","m":77.7,"r":78,"ng":"1","neg":"Johor","a":861,"w":5,"c":36},"P.109":{"n":"Kapar","m":77.9,"r":79,"ng":"10","neg":"Selangor","a":2299,"w":5,"c":44},"P.190":{"n":"Tawau","m":77.9,"r":80,"ng":"12","neg":"Sabah","a":1044,"w":5,"c":23},"P.130":{"n":"Rasah","m":46,"r":81,"ng":"5","neg":"Negeri Sembilan","a":1115,"w":5,"c":35},"P.042":{"n":"Tasek Gelugor","m":78.2,"r":82,"ng":"7","neg":"Pulau Pinang","a":954,"w":5,"c":27},"P.095":{"n":"Tanjong Karang","m":78.2,"r":83,"ng":"10","neg":"Selangor","a":729,"w":5,"c":34},"P.044":{"n":"Permatang Pauh","m":78.4,"r":84,"ng":"7","neg":"Pulau Pinang","a":1260,"w":5,"c":28},"P.131":{"n":"Rembau","m":78.9,"r":85,"ng":"5","neg":"Negeri Sembilan","a":1627,"w":5,"c":51},"P.070":{"n":"Kampar","m":44.6,"r":86,"ng":"8","neg":"Perak","a":597,"w":5,"c":51},"P.098":{"n":"Gombak","m":79.6,"r":87,"ng":"10","neg":"Selangor","a":2515,"w":5,"c":47},"P.155":{"n":"Tenggara","m":79.6,"r":88,"ng":"1","neg":"Johor","a":824,"w":5,"c":26},"P.096":{"n":"Kuala Selangor","m":79.8,"r":89,"ng":"10","neg":"Selangor","a":1298,"w":5,"c":37},"P.129":{"n":"Kuala Pilah","m":81,"r":90,"ng":"5","neg":"Negeri Sembilan","a":760,"w":5,"c":55},"P.074":{"n":"Lumut","m":81.6,"r":91,"ng":"8","neg":"Perak","a":1156,"w":5,"c":26},"P.052":{"n":"Bayan Baru","m":42.4,"r":92,"ng":"7","neg":"Pulau Pinang","a":762,"w":5,"c":25},"P.058":{"n":"Bagan Serai","m":81.7,"r":93,"ng":"8","neg":"Perak","a":954,"w":5,"c":45},"P.139":{"n":"Jasin","m":82.1,"r":94,"ng":"4","neg":"Melaka","a":1193,"w":5,"c":38},"P.067":{"n":"Kuala Kangsar","m":82.2,"r":95,"ng":"8","neg":"Perak","a":559,"w":5,"c":26},"P.083":{"n":"Kuantan","m":82.5,"r":96,"ng":"6","neg":"Pahang","a":1082,"w":5,"c":25},"P.061":{"n":"Padang Rengas","m":82.6,"r":97,"ng":"8","neg":"Perak","a":465,"w":5,"c":31},"P.110":{"n":"Klang","m":41.1,"r":98,"ng":"10","neg":"Selangor","a":1289,"w":5,"c":56},"P.092":{"n":"Sabak Bernam","m":84.2,"r":99,"ng":"10","neg":"Selangor","a":648,"w":5,"c":32},"P.079":{"n":"Lipis","m":84.3,"r":100,"ng":"6","neg":"Pahang","a":590,"w":5,"c":42},"P.008":{"n":"Pokok Sena","m":85.2,"r":101,"ng":"2","neg":"Kedah","a":1448,"w":5,"c":52},"P.081":{"n":"Jerantut","m":85.6,"r":102,"ng":"6","neg":"Pahang","a":1106,"w":5,"c":54},"P.171":{"n":"Sepanggar","m":85.6,"r":103,"ng":"12","neg":"Sabah","a":1480,"w":5,"c":26},"P.166":{"n":"Labuan","m":86.2,"r":104,"ng":"15","neg":"WP Labuan","a":596,"w":5,"c":17},"P.064":{"n":"Ipoh Timor","m":37.4,"r":105,"ng":"8","neg":"Perak","a":638,"w":5,"c":35},"P.184":{"n":"Libaran","m":86.7,"r":106,"ng":"12","neg":"Sabah","a":974,"w":5,"c":25},"P.054":{"n":"Gerik","m":86.8,"r":107,"ng":"8","neg":"Perak","a":616,"w":5,"c":22},"P.073":{"n":"Pasir Salak","m":86.8,"r":108,"ng":"8","neg":"Perak","a":963,"w":5,"c":53},"P.041":{"n":"Kepala Batas","m":87.2,"r":109,"ng":"7","neg":"Pulau Pinang","a":1111,"w":5,"c":29},"P.104":{"n":"Subang","m":36.8,"r":110,"ng":"10","neg":"Selangor","a":1331,"w":5,"c":49},"P.002":{"n":"Kangar","m":87.3,"r":111,"ng":"9","neg":"Perlis","a":966,"w":5,"c":31},"P.012":{"n":"Jerai","m":87.5,"r":112,"ng":"2","neg":"Kedah","a":1358,"w":5,"c":53},"P.006":{"n":"Kubang Pasu","m":88.6,"r":113,"ng":"2","neg":"Kedah","a":1452,"w":5,"c":44},"P.191":{"n":"Kalabakan","m":88.8,"r":114,"ng":"12","neg":"Sabah","a":1165,"w":5,"c":21},"P.154":{"n":"Mersing","m":88.9,"r":115,"ng":"1","neg":"Johor","a":894,"w":5,"c":44},"P.147":{"n":"Parit Sulong","m":89.1,"r":116,"ng":"1","neg":"Johor","a":1052,"w":5,"c":43},"P.003":{"n":"Arau","m":89.4,"r":117,"ng":"9","neg":"Perlis","a":802,"w":5,"c":30},"P.001":{"n":"Padang Besar","m":89.8,"r":118,"ng":"9","neg":"Perlis","a":799,"w":5,"c":27},"P.046":{"n":"Batu Kawan","m":34.2,"r":119,"ng":"7","neg":"Pulau Pinang","a":461,"w":5,"c":24},"P.188":{"n":"Lahad Datu","m":90.1,"r":120,"ng":"12","neg":"Sabah","a":1413,"w":5,"c":31},"P.106":{"n":"Damansara","m":33.7,"r":121,"ng":"10","neg":"Selangor","a":1220,"w":5,"c":57},"P.134":{"n":"Masjid Tanah","m":90.5,"r":122,"ng":"4","neg":"Melaka","a":933,"w":5,"c":30},"P.011":{"n":"Pendang","m":90.8,"r":123,"ng":"2","neg":"Kedah","a":1276,"w":5,"c":44},"P.068":{"n":"Beruas","m":33.1,"r":124,"ng":"8","neg":"Perak","a":546,"w":5,"c":46},"P.084":{"n":"Paya Besar","m":91.5,"r":125,"ng":"6","neg":"Pahang","a":1118,"w":5,"c":24},"P.173":{"n":"Putatan","m":91.5,"r":126,"ng":"12","neg":"Sabah","a":897,"w":5,"c":17},"P.117":{"n":"Segambut","m":32.4,"r":127,"ng":"14","neg":"WP Kuala Lumpur","a":575,"w":5,"c":24},"P.007":{"n":"Padang Terap","m":91.7,"r":128,"ng":"2","neg":"Kedah","a":821,"w":5,"c":31},"P.123":{"n":"Cheras","m":32.2,"r":129,"ng":"14","neg":"WP Kuala Lumpur","a":453,"w":5,"c":24},"P.004":{"n":"Langkawi","m":91.9,"r":130,"ng":"2","neg":"Kedah","a":943,"w":5,"c":27},"P.055":{"n":"Lenggong","m":91.9,"r":131,"ng":"8","neg":"Perak","a":502,"w":5,"c":33},"P.016":{"n":"Baling","m":92.1,"r":132,"ng":"2","neg":"Kedah","a":1803,"w":5,"c":78},"P.019":{"n":"Tumpat","m":92.5,"r":133,"ng":"3","neg":"Kelantan","a":2055,"w":5,"c":52},"P.021":{"n":"Kota Bharu","m":92.7,"r":134,"ng":"3","neg":"Kelantan","a":1570,"w":5,"c":33},"P.056":{"n":"Larut","m":92.8,"r":135,"ng":"8","neg":"Perak","a":890,"w":5,"c":46},"P.122":{"n":"Seputeh","m":31.1,"r":136,"ng":"14","neg":"WP Kuala Lumpur","a":565,"w":5,"c":22},"P.180":{"n":"Keningau","m":93.1,"r":137,"ng":"12","neg":"Sabah","a":1265,"w":5,"c":37},"P.157":{"n":"Pengerang","m":93.2,"r":138,"ng":"1","neg":"Johor","a":790,"w":5,"c":25},"P.005":{"n":"Jerlun","m":93.5,"r":139,"ng":"2","neg":"Kedah","a":924,"w":5,"c":35},"P.086":{"n":"Maran","m":93.5,"r":140,"ng":"6","neg":"Pahang","a":739,"w":5,"c":33},"P.032":{"n":"Gua Musang","m":93.8,"r":141,"ng":"3","neg":"Kelantan","a":1005,"w":5,"c":46},"P.013":{"n":"Sik","m":94.1,"r":142,"ng":"2","neg":"Kedah","a":880,"w":5,"c":30},"P.167":{"n":"Kudat","m":94.1,"r":143,"ng":"12","neg":"Sabah","a":1091,"w":5,"c":49},"P.175":{"n":"Papar","m":94.4,"r":144,"ng":"12","neg":"Sabah","a":887,"w":5,"c":20},"P.177":{"n":"Beaufort","m":94.4,"r":145,"ng":"12","neg":"Sabah","a":613,"w":5,"c":24},"P.036":{"n":"Kuala Terengganu","m":94.6,"r":146,"ng":"11","neg":"Terengganu","a":1725,"w":5,"c":41},"P.187":{"n":"Kinabatangan","m":95,"r":147,"ng":"12","neg":"Sabah","a":675,"w":5,"c":27},"P.027":{"n":"Tanah Merah","m":95.4,"r":148,"ng":"3","neg":"Kelantan","a":1414,"w":5,"c":33},"P.031":{"n":"Kuala Krai","m":95.4,"r":149,"ng":"3","neg":"Kelantan","a":1304,"w":5,"c":44},"P.178":{"n":"Sipitang","m":95.4,"r":150,"ng":"12","neg":"Sabah","a":664,"w":5,"c":30},"P.040":{"n":"Kemaman","m":95.7,"r":151,"ng":"11","neg":"Terengganu","a":2047,"w":5,"c":48},"P.156":{"n":"Kota Tinggi","m":95.8,"r":152,"ng":"1","neg":"Johor","a":860,"w":5,"c":30},"P.069":{"n":"Parit","m":95.9,"r":153,"ng":"8","neg":"Perak","a":682,"w":5,"c":37},"P.181":{"n":"Tenom","m":96,"r":154,"ng":"12","neg":"Sabah","a":627,"w":5,"c":22},"P.085":{"n":"Pekan","m":96.3,"r":155,"ng":"6","neg":"Pahang","a":1769,"w":5,"c":56},"P.091":{"n":"Rompin","m":96.5,"r":156,"ng":"6","neg":"Pahang","a":1303,"w":5,"c":38},"P.170":{"n":"Tuaran","m":96.8,"r":157,"ng":"12","neg":"Sabah","a":1258,"w":5,"c":40},"P.087":{"n":"Kuala Krau","m":97,"r":158,"ng":"6","neg":"Pahang","a":871,"w":5,"c":34},"P.020":{"n":"Pengkalan Chepa","m":97.3,"r":159,"ng":"3","neg":"Kelantan","a":1572,"w":5,"c":32},"P.024":{"n":"Kubang Kerian","m":97.5,"r":160,"ng":"3","neg":"Kelantan","a":1670,"w":5,"c":40},"P.039":{"n":"Dungun","m":97.5,"r":161,"ng":"11","neg":"Terengganu","a":1720,"w":5,"c":49},"P.168":{"n":"Kota Marudu","m":97.6,"r":162,"ng":"12","neg":"Sabah","a":1224,"w":5,"c":57},"P.183":{"n":"Beluran","m":97.6,"r":163,"ng":"12","neg":"Sabah","a":691,"w":5,"c":37},"P.026":{"n":"Ketereh","m":97.7,"r":164,"ng":"3","neg":"Kelantan","a":1246,"w":5,"c":29},"P.023":{"n":"Rantau Panjang","m":97.8,"r":165,"ng":"3","neg":"Kelantan","a":1364,"w":5,"c":38},"P.169":{"n":"Kota Belud","m":97.8,"r":166,"ng":"12","neg":"Sabah","a":1192,"w":5,"c":44},"P.035":{"n":"Kuala Nerus","m":97.9,"r":167,"ng":"11","neg":"Terengganu","a":1580,"w":5,"c":37},"P.125":{"n":"Putrajaya","m":97.9,"r":168,"ng":"16","neg":"WP Putrajaya","a":689,"w":5,"c":7},"P.176":{"n":"Kimanis","m":97.9,"r":169,"ng":"12","neg":"Sabah","a":609,"w":5,"c":19},"P.029":{"n":"Machang","m":98,"r":170,"ng":"3","neg":"Kelantan","a":1280,"w":5,"c":36},"P.189":{"n":"Semporna","m":98,"r":171,"ng":"12","neg":"Sabah","a":1113,"w":5,"c":32},"P.022":{"n":"Pasir Mas","m":98.5,"r":172,"ng":"3","neg":"Kelantan","a":1376,"w":5,"c":35},"P.037":{"n":"Marang","m":98.5,"r":173,"ng":"11","neg":"Terengganu","a":1980,"w":5,"c":45},"P.033":{"n":"Besut","m":98.6,"r":174,"ng":"11","neg":"Terengganu","a":1675,"w":5,"c":45},"P.179":{"n":"Ranau","m":98.6,"r":175,"ng":"12","neg":"Sabah","a":1018,"w":5,"c":52},"P.182":{"n":"Pensiangan","m":98.6,"r":176,"ng":"12","neg":"Sabah","a":870,"w":5,"c":36},"P.025":{"n":"Bachok","m":98.8,"r":177,"ng":"3","neg":"Kelantan","a":1833,"w":5,"c":50},"P.028":{"n":"Pasir Puteh","m":98.9,"r":178,"ng":"3","neg":"Kelantan","a":1655,"w":5,"c":48},"P.030":{"n":"Jeli","m":99.4,"r":179,"ng":"3","neg":"Kelantan","a":868,"w":5,"c":28},"P.038":{"n":"Hulu Terengganu","m":99.5,"r":180,"ng":"11","neg":"Terengganu","a":1316,"w":5,"c":52},"P.034":{"n":"Setiu","m":99.6,"r":181,"ng":"11","neg":"Terengganu","a":1627,"w":5,"c":49},"P.193":{"n":"Santubong","m":90.9,"r":182,"ng":"13","neg":"Sarawak","a":367,"w":5,"c":38},"P.194":{"n":"Petra Jaya","m":86.9,"r":183,"ng":"13","neg":"Sarawak","a":445,"w":5,"c":25},"P.200":{"n":"Batang Sadong","m":96,"r":184,"ng":"13","neg":"Sarawak","a":203,"w":5,"c":30},"P.206":{"n":"Tanjong Manis","m":93.5,"r":185,"ng":"13","neg":"Sarawak","a":149,"w":5,"c":14}},"dun":{"1_N.03":{"n":"Pemanis","m":62,"r":1,"p":"P.141"},"1_N.50":{"n":"Bukit Permai","m":61.7,"r":2,"p":"P.163"},"5_N.33":{"n":"Sri Tanjung","m":61.6,"r":3,"p":"P.132"},"10_N.29":{"n":"Seri Serdang","m":61.3,"r":4,"p":"P.103"},"1_N.01":{"n":"Buloh Kasap","m":61.2,"r":5,"p":"P.140"},"10_N.06":{"n":"Kuala Kubu Baharu","m":62.9,"r":6,"p":"P.094"},"10_N.46":{"n":"Pelabuhan Klang","m":63.1,"r":7,"p":"P.110"},"5_N.35":{"n":"Gemencheh","m":63.2,"r":8,"p":"P.133"},"7_N.06":{"n":"Telok Ayer Tawar","m":63.2,"r":9,"p":"P.042"},"1_N.47":{"n":"Kempas","m":63.3,"r":10,"p":"P.161"},"6_N.30":{"n":"Mentakab","m":60.6,"r":11,"p":"P.088"},"7_N.21":{"n":"Sungai Acheh","m":63.4,"r":12,"p":"P.047"},"8_N.26":{"n":"Tebing Tinggi","m":63.5,"r":13,"p":"P.064"},"10_N.21":{"n":"Pandan Indah","m":60.4,"r":14,"p":"P.100"},"6_N.35":{"n":"Sabai","m":60.4,"r":15,"p":"P.089"},"1_N.09":{"n":"Gambir","m":63.7,"r":16,"p":"P.144"},"10_N.23":{"n":"Dusun Tua","m":60.3,"r":17,"p":"P.101"},"1_N.44":{"n":"Larkin","m":63.9,"r":18,"p":"P.160"},"10_N.15":{"n":"Taman Templer","m":63.9,"r":19,"p":"P.097"},"2_N.34":{"n":"Lunas","m":63.9,"r":20,"p":"P.017"},"10_N.54":{"n":"Tanjong Sepat","m":64,"r":21,"p":"P.113"},"10_N.39":{"n":"Kota Damansara","m":64.1,"r":22,"p":"P.107"},"8_N.44":{"n":"Sungai Rapat","m":59.9,"r":23,"p":"P.071"},"5_N.10":{"n":"Nilai","m":59.7,"r":24,"p":"P.128"},"1_N.04":{"n":"Kemelah","m":59.5,"r":25,"p":"P.141"},"6_N.34":{"n":"Ketari","m":64.5,"r":26,"p":"P.089"},"4_N.08":{"n":"Machap Jaya","m":64.7,"r":27,"p":"P.135"},"1_N.15":{"n":"Maharani","m":64.8,"r":28,"p":"P.146"},"1_N.27":{"n":"Layang-Layang","m":64.8,"r":29,"p":"P.151"},"1_N.21":{"n":"Parit Yaani","m":58.9,"r":30,"p":"P.149"},"1_N.29":{"n":"Mahkota","m":58.8,"r":31,"p":"P.152"},"5_N.27":{"n":"Rantau","m":65.2,"r":32,"p":"P.131"},"1_N.10":{"n":"Tangkak","m":58.4,"r":33,"p":"P.144"},"10_N.42":{"n":"Meru","m":65.7,"r":34,"p":"P.109"},"5_N.07":{"n":"Jeram Padang","m":58.1,"r":35,"p":"P.127"},"1_N.55":{"n":"Pekan Nanas","m":65.9,"r":36,"p":"P.165"},"2_N.29":{"n":"Sidam","m":65.9,"r":37,"p":"P.015"},"8_N.09":{"n":"Kuala Kurau","m":66.3,"r":38,"p":"P.057"},"8_N.56":{"n":"Changkat Jong","m":66.4,"r":39,"p":"P.076"},"1_N.43":{"n":"Permas","m":66.6,"r":40,"p":"P.159"},"10_N.20":{"n":"Lembah Jaya","m":66.7,"r":41,"p":"P.099"},"7_N.38":{"n":"Bayan Lepas","m":57.3,"r":42,"p":"P.053"},"5_N.01":{"n":"Chennah","m":66.9,"r":43,"p":"P.126"},"1_N.24":{"n":"Senggarang","m":67,"r":44,"p":"P.150"},"1_N.30":{"n":"Paloh","m":57,"r":45,"p":"P.153"},"7_N.20":{"n":"Sungai Bakap","m":57,"r":46,"p":"P.047"},"2_N.28":{"n":"Bakar Arang","m":56.9,"r":47,"p":"P.015"},"8_N.46":{"n":"Teja","m":67.2,"r":48,"p":"P.071"},"10_N.19":{"n":"Bukit Antarabangsa","m":67.4,"r":49,"p":"P.099"},"10_N.33":{"n":"Taman Medan","m":67.4,"r":50,"p":"P.105"},"8_N.24":{"n":"Hulu Kinta","m":67.4,"r":51,"p":"P.063"},"12_N.19":{"n":"Likas","m":67.5,"r":52,"p":"P.172"},"2_N.35":{"n":"Kulim","m":67.7,"r":53,"p":"P.018"},"1_N.56":{"n":"Kukup","m":67.8,"r":54,"p":"P.165"},"10_N.16":{"n":"Sungai Tua","m":67.8,"r":55,"p":"P.098"},"1_N.14":{"n":"Bukit Naning","m":68.1,"r":56,"p":"P.145"},"4_N.13":{"n":"Paya Rumput","m":68.1,"r":57,"p":"P.136"},"1_N.02":{"n":"Jementah","m":55.8,"r":58,"p":"P.140"},"12_N.25":{"n":"Kapayan","m":68.2,"r":59,"p":"P.174"},"10_N.10":{"n":"Bukit Melawati","m":68.3,"r":60,"p":"P.096"},"5_N.18":{"n":"Pilah","m":68.7,"r":61,"p":"P.129"},"6_N.13":{"n":"Semambu","m":68.7,"r":62,"p":"P.082"},"1_N.49":{"n":"Kota Iskandar","m":55.2,"r":63,"p":"P.162"},"8_N.12":{"n":"Selinsing","m":68.8,"r":64,"p":"P.058"},"2_N.11":{"n":"Derga","m":69,"r":65,"p":"P.008"},"2_N.14":{"n":"Alor Mengkudu","m":69.1,"r":66,"p":"P.009"},"1_N.05":{"n":"Tenang","m":54.8,"r":67,"p":"P.142"},"1_N.08":{"n":"Bukit Pasir","m":69.2,"r":68,"p":"P.143"},"1_N.26":{"n":"Machap","m":69.2,"r":69,"p":"P.151"},"4_N.16":{"n":"Ayer Keroh","m":54.6,"r":70,"p":"P.137"},"10_N.09":{"n":"Permatang","m":69.5,"r":71,"p":"P.095"},"10_N.50":{"n":"Kota Kemuning","m":54,"r":72,"p":"P.111"},"2_N.25":{"n":"Bukit Selambau","m":70.2,"r":73,"p":"P.014"},"4_N.24":{"n":"Bemban","m":70.2,"r":74,"p":"P.139"},"4_N.17":{"n":"Bukit Katil","m":70.3,"r":75,"p":"P.137"},"10_N.32":{"n":"Seri Setia","m":53.4,"r":76,"p":"P.105"},"12_N.21":{"n":"Luyang","m":53.3,"r":77,"p":"P.172"},"12_N.69":{"n":"Sri Tanjong","m":53.3,"r":78,"p":"P.190"},"12_N.55":{"n":"Elopura","m":71,"r":79,"p":"P.186"},"5_N.04":{"n":"Klawang","m":71,"r":80,"p":"P.126"},"7_N.37":{"n":"Batu Maung","m":53,"r":81,"p":"P.052"},"8_N.16":{"n":"Kamunting","m":71.1,"r":82,"p":"P.060"},"8_N.47":{"n":"Chenderiang","m":71.1,"r":83,"p":"P.072"},"2_N.17":{"n":"Pengkalan Kundor","m":71.2,"r":84,"p":"P.010"},"4_N.09":{"n":"Durian Tunggal","m":71.2,"r":85,"p":"P.135"},"8_N.21":{"n":"Lintang","m":71.2,"r":86,"p":"P.062"},"10_N.55":{"n":"Dengkil","m":71.3,"r":87,"p":"P.113"},"8_N.53":{"n":"Rungkup","m":71.3,"r":88,"p":"P.075"},"4_N.15":{"n":"Pengkalan Batu","m":71.5,"r":89,"p":"P.137"},"8_N.14":{"n":"Changkat Jering","m":71.6,"r":90,"p":"P.059"},"1_N.13":{"n":"Simpang Jeram","m":52.3,"r":91,"p":"P.145"},"6_N.10":{"n":"Damak","m":71.7,"r":92,"p":"P.081"},"10_N.40":{"n":"Kota Anggerik","m":71.9,"r":93,"p":"P.108"},"12_N.53":{"n":"Sekong","m":71.9,"r":94,"p":"P.185"},"8_N.48":{"n":"Ayer Kuning","m":72.1,"r":95,"p":"P.072"},"10_N.11":{"n":"Ijok","m":72.2,"r":96,"p":"P.096"},"1_N.42":{"n":"Johor Jaya","m":51.7,"r":97,"p":"P.159"},"8_N.43":{"n":"Tualang Sekah","m":72.3,"r":98,"p":"P.070"},"1_N.40":{"n":"Tiram","m":72.4,"r":99,"p":"P.158"},"2_N.16":{"n":"Kubang Rotan","m":72.4,"r":100,"p":"P.010"},"6_N.01":{"n":"Tanah Rata","m":51.4,"r":101,"p":"P.078"},"10_N.05":{"n":"Hulu Bernam","m":72.8,"r":102,"p":"P.094"},"2_N.12":{"n":"Suka Menanti","m":73,"r":103,"p":"P.009"},"6_N.33":{"n":"Bilut","m":51,"r":104,"p":"P.089"},"4_N.07":{"n":"Gadek","m":73.3,"r":105,"p":"P.135"},"1_N.52":{"n":"Senai","m":50.6,"r":106,"p":"P.163"},"2_N.13":{"n":"Kota Darul Aman","m":50.5,"r":107,"p":"P.009"},"10_N.25":{"n":"Kajang","m":50.3,"r":108,"p":"P.102"},"7_N.39":{"n":"Pulau Betong","m":73.8,"r":109,"p":"P.053"},"8_N.49":{"n":"Sungai Manik","m":73.8,"r":110,"p":"P.073"},"4_N.23":{"n":"Telok Mas","m":73.9,"r":111,"p":"P.138"},"8_N.23":{"n":"Manjoi","m":74.1,"r":112,"p":"P.063"},"5_N.32":{"n":"Linggi","m":49.9,"r":113,"p":"P.132"},"1_N.51":{"n":"Bukit Batu","m":49.7,"r":114,"p":"P.163"},"1_N.54":{"n":"Pulai Sebatang","m":74.3,"r":115,"p":"P.164"},"10_N.56":{"n":"Sungai Pelek","m":74.5,"r":116,"p":"P.113"},"5_N.12":{"n":"Temiang","m":49.5,"r":117,"p":"P.128"},"8_N.54":{"n":"Hutan Melintang","m":49.1,"r":118,"p":"P.075"},"1_N.11":{"n":"Serom","m":74.9,"r":119,"p":"P.144"},"1_N.35":{"n":"Pasir Raja","m":74.9,"r":120,"p":"P.155"},"9_N.08":{"n":"Indera Kayangan","m":75.1,"r":121,"p":"P.002"},"10_N.27":{"n":"Balakong","m":48.6,"r":122,"p":"P.102"},"4_N.21":{"n":"Duyong","m":75.4,"r":123,"p":"P.138"},"2_N.22":{"n":"Gurun","m":75.5,"r":124,"p":"P.012"},"8_N.36":{"n":"Pengkalan Baharu","m":75.5,"r":125,"p":"P.068"},"1_N.28":{"n":"Mengkibol","m":48.3,"r":126,"p":"P.152"},"4_N.19":{"n":"Kesidang","m":48.2,"r":127,"p":"P.138"},"7_N.05":{"n":"Sungai Dua","m":75.9,"r":128,"p":"P.042"},"10_N.49":{"n":"Sungai Kandis","m":76.1,"r":129,"p":"P.111"},"8_N.08":{"n":"Titi Serong","m":76.2,"r":130,"p":"P.057"},"6_N.14":{"n":"Teruntum","m":47.6,"r":131,"p":"P.083"},"6_N.05":{"n":"Benta","m":76.4,"r":132,"p":"P.079"},"7_N.02":{"n":"Bertam","m":76.4,"r":133,"p":"P.041"},"10_N.04":{"n":"Sekinchan","m":47.5,"r":134,"p":"P.093"},"7_N.10":{"n":"Seberang Jaya","m":76.5,"r":135,"p":"P.044"},"1_N.19":{"n":"Yong Peng","m":47.3,"r":136,"p":"P.148"},"5_N.13":{"n":"Sikamat","m":76.8,"r":137,"p":"P.128"},"12_N.18":{"n":"Inanam","m":76.9,"r":138,"p":"P.171"},"7_N.40":{"n":"Telok Bahang","m":76.9,"r":139,"p":"P.053"},"10_N.14":{"n":"Rawang","m":47,"r":140,"p":"P.097"},"10_N.24":{"n":"Semenyih","m":77.2,"r":141,"p":"P.101"},"1_N.16":{"n":"Sungai Balang","m":77.3,"r":142,"p":"P.146"},"4_N.10":{"n":"Asahan","m":77.5,"r":143,"p":"P.135"},"4_N.14":{"n":"Kelebang","m":77.6,"r":144,"p":"P.136"},"5_N.20":{"n":"Labu","m":77.7,"r":145,"p":"P.130"},"5_N.02":{"n":"Pertang","m":77.8,"r":146,"p":"P.126"},"6_N.36":{"n":"Pelangai","m":77.8,"r":147,"p":"P.089"},"4_N.25":{"n":"Rim","m":77.9,"r":148,"p":"P.139"},"12_N.70":{"n":"Kukusan","m":78,"r":149,"p":"P.191"},"7_N.11":{"n":"Permatang Pasir","m":78,"r":150,"p":"P.044"},"6_N.31":{"n":"Lanchang","m":78.4,"r":151,"p":"P.088"},"5_N.14":{"n":"Ampangan","m":78.5,"r":152,"p":"P.128"},"1_N.07":{"n":"Bukit Kepong","m":78.6,"r":153,"p":"P.143"},"10_N.38":{"n":"Paya Jaras","m":78.6,"r":154,"p":"P.107"},"10_N.51":{"n":"Sijangkang","m":78.6,"r":155,"p":"P.112"},"10_N.53":{"n":"Morib","m":78.7,"r":156,"p":"P.112"},"8_N.13":{"n":"Kuala Sepetang","m":78.7,"r":157,"p":"P.059"},"1_N.06":{"n":"Bekok","m":45.2,"r":158,"p":"P.142"},"6_N.38":{"n":"Triang","m":45.1,"r":159,"p":"P.090"},"1_N.31":{"n":"Kahang","m":78.9,"r":160,"p":"P.153"},"6_N.04":{"n":"Cheka","m":79,"r":161,"p":"P.079"},"4_N.06":{"n":"Rembia","m":79.1,"r":162,"p":"P.135"},"10_N.13":{"n":"Kuang","m":79.2,"r":163,"p":"P.097"},"5_N.31":{"n":"Bagan Pinang","m":79.3,"r":164,"p":"P.132"},"8_N.35":{"n":"Manong","m":79.3,"r":165,"p":"P.067"},"8_N.52":{"n":"Pangkor","m":79.3,"r":166,"p":"P.074"},"1_N.22":{"n":"Parit Raja","m":79.5,"r":167,"p":"P.149"},"10_N.22":{"n":"Teratai","m":44.5,"r":168,"p":"P.100"},"10_N.07":{"n":"Batang Kali","m":79.6,"r":169,"p":"P.094"},"6_N.08":{"n":"Dong","m":79.6,"r":170,"p":"P.080"},"8_N.20":{"n":"Lubok Merbau","m":79.7,"r":171,"p":"P.061"},"10_N.41":{"n":"Batu Tiga","m":80.1,"r":172,"p":"P.108"},"12_N.20":{"n":"Api-Api","m":80.2,"r":173,"p":"P.172"},"6_N.39":{"n":"Kemayan","m":80.2,"r":174,"p":"P.090"},"2_N.33":{"n":"Merbau Pulas","m":80.3,"r":175,"p":"P.017"},"8_N.58":{"n":"Slim","m":80.4,"r":176,"p":"P.077"},"10_N.17":{"n":"Gombak Setia","m":80.5,"r":177,"p":"P.098"},"9_N.09":{"n":"Kuala Perlis","m":80.5,"r":178,"p":"P.002"},"10_N.02":{"n":"Sabak","m":80.6,"r":179,"p":"P.092"},"9_N.01":{"n":"Titi Tinggi","m":80.6,"r":180,"p":"P.001"},"8_N.18":{"n":"Aulong","m":43.2,"r":181,"p":"P.060"},"4_N.27":{"n":"Merlimau","m":80.9,"r":182,"p":"P.139"},"1_N.45":{"n":"Stulang","m":43,"r":183,"p":"P.160"},"10_N.03":{"n":"Sungai Panjang","m":81.3,"r":184,"p":"P.093"},"6_N.07":{"n":"Tras","m":42.6,"r":185,"p":"P.080"},"10_N.26":{"n":"Sungai Ramal","m":81.4,"r":186,"p":"P.102"},"5_N.19":{"n":"Johol","m":81.4,"r":187,"p":"P.129"},"8_N.10":{"n":"Alor Pongsu","m":81.4,"r":188,"p":"P.058"},"1_N.23":{"n":"Penggaram","m":42.4,"r":189,"p":"P.150"},"8_N.15":{"n":"Trong","m":81.7,"r":190,"p":"P.059"},"8_N.57":{"n":"Sungkai","m":42.1,"r":191,"p":"P.077"},"8_N.51":{"n":"Pasir Panjang","m":82.3,"r":192,"p":"P.074"},"7_N.17":{"n":"Bukit Tengah","m":41.5,"r":193,"p":"P.046"},"2_N.26":{"n":"Tanjong Dawai","m":82.7,"r":194,"p":"P.014"},"5_N.25":{"n":"Paroi","m":82.7,"r":195,"p":"P.131"},"8_N.45":{"n":"Simpang Pulai","m":41.2,"r":196,"p":"P.071"},"5_N.05":{"n":"Serting","m":82.9,"r":197,"p":"P.127"},"1_N.34":{"n":"Panti","m":83.1,"r":198,"p":"P.155"},"10_N.43":{"n":"Sementa","m":83.1,"r":199,"p":"P.109"},"8_N.59":{"n":"Behrang","m":83.1,"r":200,"p":"P.077"},"5_N.30":{"n":"Lukut","m":40.8,"r":201,"p":"P.132"},"3_N.09":{"n":"Kota Lama","m":83.6,"r":202,"p":"P.021"},"8_N.41":{"n":"Malim Nawar","m":40.4,"r":203,"p":"P.070"},"1_N.53":{"n":"Benut","m":83.9,"r":204,"p":"P.164"},"6_N.12":{"n":"Beserah","m":83.9,"r":205,"p":"P.082"},"2_N.36":{"n":"Bandar Baharu","m":84.1,"r":206,"p":"P.018"},"10_N.37":{"n":"Bukit Lanjan","m":39.9,"r":207,"p":"P.106"},"5_N.08":{"n":"Bahau","m":39.9,"r":208,"p":"P.127"},"7_N.12":{"n":"Penanti","m":84.2,"r":209,"p":"P.044"},"12_N.61":{"n":"Segama","m":84.5,"r":210,"p":"P.188"},"5_N.15":{"n":"Juasseh","m":84.6,"r":211,"p":"P.129"},"5_N.21":{"n":"Bukit Kepayang","m":39.4,"r":212,"p":"P.130"},"1_N.46":{"n":"Perling","m":39.3,"r":213,"p":"P.161"},"10_N.31":{"n":"Subang Jaya","m":39.3,"r":214,"p":"P.104"},"9_N.03":{"n":"Chuping","m":84.7,"r":215,"p":"P.001"},"5_N.36":{"n":"Repah","m":39.2,"r":216,"p":"P.133"},"2_N.08":{"n":"Pedu","m":84.9,"r":217,"p":"P.007"},"5_N.09":{"n":"Lenggeng","m":84.9,"r":218,"p":"P.128"},"8_N.34":{"n":"Bukit Chandan","m":84.9,"r":219,"p":"P.067"},"7_N.36":{"n":"Pantai Jerejak","m":39,"r":220,"p":"P.052"},"9_N.11":{"n":"Pauh","m":85,"r":221,"p":"P.003"},"1_N.17":{"n":"Semerah","m":85.1,"r":222,"p":"P.147"},"12_N.17":{"n":"Darau","m":85.1,"r":223,"p":"P.171"},"12_N.72":{"n":"Merotai","m":85.1,"r":224,"p":"P.191"},"1_N.41":{"n":"Puteri Wangsa","m":38.9,"r":225,"p":"P.158"},"12_N.52":{"n":"Sungai Sibuga","m":85.3,"r":226,"p":"P.184"},"12_N.56":{"n":"Tanjong Papat","m":85.5,"r":227,"p":"P.186"},"8_N.01":{"n":"Pengkalan Hulu","m":85.7,"r":228,"p":"P.054"},"8_N.17":{"n":"Pokok Assam","m":38.3,"r":229,"p":"P.060"},"3_N.04":{"n":"Wakaf Bharu","m":85.9,"r":230,"p":"P.019"},"6_N.06":{"n":"Batu Talam","m":85.9,"r":231,"p":"P.080"},"1_N.39":{"n":"Tanjung Surat","m":86,"r":232,"p":"P.157"},"5_N.28":{"n":"Kota","m":86,"r":233,"p":"P.131"},"8_N.19":{"n":"Chenderoh","m":86.2,"r":234,"p":"P.061"},"10_N.18":{"n":"Hulu Kelang","m":86.3,"r":235,"p":"P.098"},"5_N.24":{"n":"Seremban Jaya","m":37.7,"r":236,"p":"P.130"},"9_N.12":{"n":"Tambun Tulang","m":86.5,"r":237,"p":"P.003"},"2_N.15":{"n":"Anak Bukit","m":86.7,"r":238,"p":"P.010"},"5_N.26":{"n":"Chembong","m":86.7,"r":239,"p":"P.131"},"10_N.44":{"n":"Selat Klang","m":86.8,"r":240,"p":"P.109"},"9_N.07":{"n":"Sena","m":86.8,"r":241,"p":"P.002"},"4_N.11":{"n":"Sungai Udang","m":87,"r":242,"p":"P.136"},"7_N.03":{"n":"Pinang Tunggal","m":87.3,"r":243,"p":"P.041"},"1_N.32":{"n":"Endau","m":87.4,"r":244,"p":"P.154"},"12_N.41":{"n":"Liawan","m":87.4,"r":245,"p":"P.180"},"4_N.04":{"n":"Lendu","m":87.4,"r":246,"p":"P.134"},"11_N.15":{"n":"Ladang","m":87.5,"r":247,"p":"P.036"},"2_N.32":{"n":"Kuala Ketil","m":87.5,"r":248,"p":"P.016"},"8_N.02":{"n":"Temengor","m":87.5,"r":249,"p":"P.054"},"2_N.06":{"n":"Jitra","m":87.6,"r":250,"p":"P.006"},"3_N.45":{"n":"Galas","m":87.7,"r":251,"p":"P.032"},"5_N.17":{"n":"Senaling","m":87.8,"r":252,"p":"P.129"},"7_N.35":{"n":"Batu Uban","m":36.2,"r":253,"p":"P.052"},"2_N.02":{"n":"Kuah","m":87.9,"r":254,"p":"P.004"},"2_N.19":{"n":"Sungai Tiang","m":87.9,"r":255,"p":"P.011"},"1_N.25":{"n":"Rengit","m":88.2,"r":256,"p":"P.150"},"12_N.50":{"n":"Gum-Gum","m":88.2,"r":257,"p":"P.184"},"12_N.54":{"n":"Karamunting","m":88.3,"r":258,"p":"P.185"},"4_N.05":{"n":"Taboh Naning","m":88.4,"r":259,"p":"P.134"},"12_N.51":{"n":"Sungai Manila","m":88.6,"r":260,"p":"P.184"},"5_N.03":{"n":"Sungai Lui","m":88.6,"r":261,"p":"P.126"},"6_N.24":{"n":"Luit","m":88.6,"r":262,"p":"P.086"},"5_N.22":{"n":"Rahang","m":35.3,"r":263,"p":"P.130"},"8_N.05":{"n":"Selama","m":88.7,"r":264,"p":"P.056"},"10_N.30":{"n":"Kinrara","m":35,"r":265,"p":"P.104"},"12_N.67":{"n":"Balung","m":89,"r":266,"p":"P.190"},"11_N.14":{"n":"Bandar","m":89.1,"r":267,"p":"P.036"},"5_N.34":{"n":"Gemas","m":89.1,"r":268,"p":"P.133"},"1_N.12":{"n":"Bentayan","m":34.9,"r":269,"p":"P.145"},"10_N.12":{"n":"Jeram","m":89.2,"r":270,"p":"P.096"},"12_N.04":{"n":"Tanjong Kapor","m":89.3,"r":271,"p":"P.167"},"12_N.26":{"n":"Moyog","m":89.3,"r":272,"p":"P.174"},"1_N.20":{"n":"Semarang","m":89.4,"r":273,"p":"P.148"},"10_N.08":{"n":"Sungai Burong","m":89.4,"r":274,"p":"P.095"},"3_N.40":{"n":"Guchil","m":89.4,"r":275,"p":"P.031"},"4_N.12":{"n":"Pantai Kundor","m":89.4,"r":276,"p":"P.136"},"6_N.32":{"n":"Kuala Semantan","m":89.4,"r":277,"p":"P.088"},"12_N.68":{"n":"Apas","m":89.5,"r":278,"p":"P.190"},"2_N.05":{"n":"Bukit Kayu Hitam","m":89.8,"r":279,"p":"P.006"},"5_N.29":{"n":"Chuah","m":34.2,"r":280,"p":"P.132"},"10_N.01":{"n":"Sungai Air Tawar","m":90.1,"r":281,"p":"P.092"},"6_N.15":{"n":"Tanjung Lumpur","m":90.1,"r":282,"p":"P.083"},"4_N.20":{"n":"Kota Laksamana","m":33.9,"r":283,"p":"P.138"},"1_N.33":{"n":"Tenggaroh","m":90.2,"r":284,"p":"P.154"},"11_N.31":{"n":"Cukai","m":90.2,"r":285,"p":"P.040"},"4_N.18":{"n":"Ayer Molek","m":90.2,"r":286,"p":"P.137"},"8_N.04":{"n":"Kota Tampan","m":90.3,"r":287,"p":"P.055"},"12_N.22":{"n":"Tanjong Aru","m":90.5,"r":288,"p":"P.173"},"6_N.18":{"n":"Lepar","m":90.5,"r":289,"p":"P.084"},"8_N.22":{"n":"Jalong","m":33.4,"r":290,"p":"P.062"},"12_N.24":{"n":"Tanjung Keramat","m":91,"r":291,"p":"P.173"},"6_N.37":{"n":"Guai","m":91,"r":292,"p":"P.090"},"4_N.02":{"n":"Tanjung Bidara","m":91.2,"r":293,"p":"P.134"},"12_N.32":{"n":"Klias","m":91.3,"r":294,"p":"P.177"},"6_N.19":{"n":"Panching","m":91.6,"r":295,"p":"P.084"},"2_N.27":{"n":"Pantai Merdeka","m":91.8,"r":296,"p":"P.015"},"7_N.04":{"n":"Permatang Berangan","m":91.8,"r":297,"p":"P.042"},"12_N.63":{"n":"Kunak","m":92,"r":298,"p":"P.188"},"5_N.06":{"n":"Palong","m":92,"r":299,"p":"P.127"},"10_N.47":{"n":"Pandamaran","m":31.9,"r":300,"p":"P.110"},"12_N.16":{"n":"Karambunai","m":92.2,"r":301,"p":"P.171"},"2_N.09":{"n":"Bukit Lada","m":92.3,"r":302,"p":"P.008"},"12_N.58":{"n":"Lamag","m":92.4,"r":303,"p":"P.187"},"1_N.48":{"n":"Skudai","m":31.5,"r":304,"p":"P.162"},"4_N.28":{"n":"Sungai Rambai","m":92.5,"r":305,"p":"P.139"},"6_N.25":{"n":"Kuala Sentul","m":92.5,"r":306,"p":"P.086"},"1_N.37":{"n":"Johor Lama","m":92.6,"r":307,"p":"P.156"},"12_N.34":{"n":"Lumadan","m":92.6,"r":308,"p":"P.178"},"4_N.01":{"n":"Kuala Linggi","m":92.6,"r":309,"p":"P.134"},"12_N.23":{"n":"Petagas","m":92.7,"r":310,"p":"P.173"},"2_N.04":{"n":"Ayer Hitam","m":92.7,"r":311,"p":"P.005"},"12_N.29":{"n":"Pantai Manis","m":92.8,"r":312,"p":"P.175"},"3_N.26":{"n":"Bukit Panau","m":92.8,"r":313,"p":"P.027"},"6_N.27":{"n":"Jenderak","m":93,"r":314,"p":"P.087"},"8_N.03":{"n":"Kenering","m":93,"r":315,"p":"P.055"},"8_N.39":{"n":"Belanja","m":93,"r":316,"p":"P.069"},"4_N.03":{"n":"Ayer Limau","m":93.1,"r":317,"p":"P.134"},"12_N.62":{"n":"Silam","m":93.2,"r":318,"p":"P.188"},"8_N.07":{"n":"Batu Kurau","m":93.3,"r":319,"p":"P.056"},"9_N.02":{"n":"Beseri","m":93.3,"r":320,"p":"P.001"},"5_N.23":{"n":"Mambau","m":30.6,"r":321,"p":"P.130"},"3_N.08":{"n":"Tanjong Mas","m":93.4,"r":322,"p":"P.021"},"7_N.18":{"n":"Bukit Tambun","m":30.5,"r":323,"p":"P.046"},"7_N.19":{"n":"Jawi","m":30.5,"r":324,"p":"P.047"},"12_N.59":{"n":"Sukau","m":93.6,"r":325,"p":"P.187"},"6_N.17":{"n":"Sungai Lembing","m":93.7,"r":326,"p":"P.084"},"9_N.14":{"n":"Simpang Empat","m":93.7,"r":327,"p":"P.003"},"12_N.27":{"n":"Limbahau","m":93.8,"r":328,"p":"P.175"},"3_N.01":{"n":"Pengkalan Kubor","m":93.8,"r":329,"p":"P.019"},"3_N.02":{"n":"Kelaboran","m":93.9,"r":330,"p":"P.019"},"2_N.24":{"n":"Jeneri","m":94,"r":331,"p":"P.013"},"2_N.30":{"n":"Bayu","m":94,"r":332,"p":"P.016"},"6_N.03":{"n":"Padang Tengku","m":94.1,"r":333,"p":"P.079"},"1_N.18":{"n":"Sri Medan","m":94.2,"r":334,"p":"P.147"},"2_N.23":{"n":"Belantek","m":94.2,"r":335,"p":"P.013"},"8_N.11":{"n":"Gunong Semanggol","m":94.2,"r":336,"p":"P.058"},"12_N.42":{"n":"Melalap","m":94.3,"r":337,"p":"P.181"},"2_N.03":{"n":"Kota Siputeh","m":94.3,"r":338,"p":"P.005"},"2_N.10":{"n":"Bukit Pinang","m":94.3,"r":339,"p":"P.008"},"2_N.18":{"n":"Tokai","m":94.4,"r":340,"p":"P.011"},"6_N.21":{"n":"Peramu Jaya","m":94.8,"r":341,"p":"P.085"},"6_N.42":{"n":"Tioman","m":94.8,"r":342,"p":"P.091"},"4_N.26":{"n":"Serkam","m":94.9,"r":343,"p":"P.139"},"10_N.45":{"n":"Bandar Baru Klang","m":28.9,"r":344,"p":"P.110"},"2_N.31":{"n":"Kupang","m":95.2,"r":345,"p":"P.016"},"3_N.19":{"n":"Demit","m":95.2,"r":346,"p":"P.024"},"9_N.06":{"n":"Bintong","m":95.2,"r":347,"p":"P.002"},"9_N.10":{"n":"Kayang","m":95.2,"r":348,"p":"P.002"},"2_N.21":{"n":"Guar Chempedak","m":95.3,"r":349,"p":"P.012"},"6_N.28":{"n":"Kerdau","m":95.3,"r":350,"p":"P.087"},"12_N.10":{"n":"Usukan","m":95.5,"r":351,"p":"P.169"},"12_N.28":{"n":"Kawang","m":95.5,"r":352,"p":"P.175"},"9_N.15":{"n":"Sanglang","m":95.6,"r":353,"p":"P.003"},"3_N.39":{"n":"Mengkebang","m":95.7,"r":354,"p":"P.031"},"12_N.14":{"n":"Tamparuli","m":95.8,"r":355,"p":"P.170"},"12_N.60":{"n":"Tungku","m":95.8,"r":356,"p":"P.188"},"3_N.10":{"n":"Bunut Payong","m":95.8,"r":357,"p":"P.021"},"3_N.14":{"n":"Chetok","m":95.8,"r":358,"p":"P.023"},"12_N.40":{"n":"Bingkor","m":95.9,"r":359,"p":"P.180"},"12_N.71":{"n":"Tanjung Batu","m":96,"r":360,"p":"P.191"},"11_N.32":{"n":"Air Putih","m":96.1,"r":361,"p":"P.040"},"3_N.03":{"n":"Pasir Pekan","m":96.1,"r":362,"p":"P.019"},"6_N.09":{"n":"Tahan","m":96.1,"r":363,"p":"P.081"},"7_N.01":{"n":"Penaga","m":96.1,"r":364,"p":"P.041"},"11_N.12":{"n":"Bukit Tunggal","m":96.2,"r":365,"p":"P.035"},"6_N.22":{"n":"Bebar","m":96.2,"r":366,"p":"P.085"},"2_N.01":{"n":"Ayer Hangat","m":96.3,"r":367,"p":"P.004"},"10_N.34":{"n":"Bukit Gasing","m":27.6,"r":368,"p":"P.105"},"10_N.52":{"n":"Banting","m":27.6,"r":369,"p":"P.112"},"12_N.31":{"n":"Membakut","m":96.4,"r":370,"p":"P.176"},"3_N.25":{"n":"Kok Lanas","m":96.4,"r":371,"p":"P.026"},"11_N.16":{"n":"Batu Buruk","m":96.5,"r":372,"p":"P.036"},"12_N.47":{"n":"Telupid","m":96.5,"r":373,"p":"P.183"},"11_N.20":{"n":"Pengkalan Berangan","m":96.6,"r":374,"p":"P.037"},"12_N.13":{"n":"Pantai Dalit","m":96.6,"r":375,"p":"P.170"},"3_N.07":{"n":"Panchor","m":96.6,"r":376,"p":"P.020"},"6_N.20":{"n":"Pulau Manis","m":96.6,"r":377,"p":"P.085"},"8_N.40":{"n":"Bota","m":96.6,"r":378,"p":"P.069"},"11_N.27":{"n":"Sura","m":96.8,"r":379,"p":"P.039"},"11_N.28":{"n":"Paka","m":96.8,"r":380,"p":"P.039"},"2_N.20":{"n":"Sungai Limau","m":96.8,"r":381,"p":"P.012"},"11_N.03":{"n":"Jertih","m":96.9,"r":382,"p":"P.033"},"6_N.02":{"n":"Jelai","m":96.9,"r":383,"p":"P.078"},"6_N.41":{"n":"Muadzam Shah","m":96.9,"r":384,"p":"P.091"},"8_N.06":{"n":"Kubu Gajah","m":96.9,"r":385,"p":"P.056"},"12_N.06":{"n":"Bandau","m":97,"r":386,"p":"P.168"},"12_N.12":{"n":"Sulaman","m":97,"r":387,"p":"P.170"},"3_N.12":{"n":"Pengkalan Pasir","m":97.1,"r":388,"p":"P.022"},"3_N.34":{"n":"Temangan","m":97.1,"r":389,"p":"P.029"},"6_N.16":{"n":"Inderapura","m":97.3,"r":390,"p":"P.083"},"12_N.07":{"n":"Tandek","m":97.4,"r":391,"p":"P.168"},"5_N.16":{"n":"Seri Menanti","m":97.4,"r":392,"p":"P.129"},"10_N.35":{"n":"Kampung Tunku","m":26.5,"r":393,"p":"P.106"},"12_N.45":{"n":"Sook","m":97.5,"r":394,"p":"P.182"},"12_N.65":{"n":"Senallang","m":97.6,"r":395,"p":"P.189"},"9_N.04":{"n":"Mata Ayer","m":97.6,"r":396,"p":"P.001"},"12_N.35":{"n":"Sindumin","m":97.7,"r":397,"p":"P.178"},"12_N.43":{"n":"Kemabong","m":97.7,"r":398,"p":"P.181"},"12_N.66":{"n":"Bugaya","m":97.7,"r":399,"p":"P.189"},"2_N.07":{"n":"Kuala Nerang","m":97.7,"r":400,"p":"P.007"},"3_N.05":{"n":"Kijang","m":97.7,"r":401,"p":"P.020"},"11_N.29":{"n":"Kemasik","m":97.8,"r":402,"p":"P.040"},"12_N.37":{"n":"Karanaan","m":97.8,"r":403,"p":"P.179"},"12_N.48":{"n":"Sugut","m":97.8,"r":404,"p":"P.183"},"3_N.21":{"n":"Pantai Irama","m":97.8,"r":405,"p":"P.025"},"11_N.10":{"n":"Buluh Gading","m":97.9,"r":406,"p":"P.035"},"10_N.48":{"n":"Sentosa","m":26,"r":407,"p":"P.111"},"12_N.33":{"n":"Kuala Penyu","m":98,"r":408,"p":"P.177"},"12_N.73":{"n":"Sebatik","m":98.1,"r":409,"p":"P.191"},"3_N.06":{"n":"Chempaka","m":98.1,"r":410,"p":"P.020"},"3_N.31":{"n":"Semerak","m":98.1,"r":411,"p":"P.028"},"12_N.08":{"n":"Pintasan","m":98.2,"r":412,"p":"P.169"},"6_N.11":{"n":"Pulau Tawar","m":98.2,"r":413,"p":"P.081"},"6_N.40":{"n":"Bukit Ibam","m":98.2,"r":414,"p":"P.091"},"11_N.09":{"n":"Tepuh","m":98.3,"r":415,"p":"P.035"},"11_N.17":{"n":"Alur Limbat","m":98.3,"r":416,"p":"P.037"},"11_N.26":{"n":"Rantau Abang","m":98.3,"r":417,"p":"P.039"},"3_N.17":{"n":"Salor","m":98.3,"r":418,"p":"P.024"},"3_N.33":{"n":"Pulai Chondong","m":98.3,"r":419,"p":"P.029"},"3_N.35":{"n":"Kemuning","m":98.3,"r":420,"p":"P.029"},"7_N.16":{"n":"Perai","m":25.7,"r":421,"p":"P.046"},"1_N.38":{"n":"Penawar","m":98.4,"r":422,"p":"P.157"},"11_N.11":{"n":"Seberang Takir","m":98.4,"r":423,"p":"P.035"},"12_N.05":{"n":"Matunggong","m":98.4,"r":424,"p":"P.168"},"9_N.13":{"n":"Guar Sanji","m":98.4,"r":425,"p":"P.003"},"12_N.49":{"n":"Labuk","m":98.5,"r":426,"p":"P.183"},"3_N.27":{"n":"Gual Ipoh","m":98.5,"r":427,"p":"P.027"},"3_N.28":{"n":"Kemahang","m":98.5,"r":428,"p":"P.027"},"3_N.43":{"n":"Nenggiri","m":98.5,"r":429,"p":"P.032"},"3_N.16":{"n":"Apam Putra","m":98.6,"r":430,"p":"P.023"},"3_N.23":{"n":"Melor","m":98.6,"r":431,"p":"P.026"},"12_N.03":{"n":"Pitas","m":98.7,"r":432,"p":"P.167"},"3_N.15":{"n":"Gual Periok","m":98.7,"r":433,"p":"P.023"},"8_N.38":{"n":"Astaka","m":25.3,"r":434,"p":"P.068"},"10_N.28":{"n":"Seri Kembangan","m":25.2,"r":435,"p":"P.103"},"12_N.01":{"n":"Banggi","m":98.8,"r":436,"p":"P.167"},"12_N.30":{"n":"Bongawan","m":98.8,"r":437,"p":"P.176"},"12_N.36":{"n":"Kundasang","m":98.8,"r":438,"p":"P.179"},"12_N.44":{"n":"Tulid","m":98.8,"r":439,"p":"P.182"},"12_N.57":{"n":"Kuamut","m":98.8,"r":440,"p":"P.187"},"3_N.11":{"n":"Tendong","m":98.8,"r":441,"p":"P.022"},"8_N.50":{"n":"Kampong Gajah","m":98.8,"r":442,"p":"P.073"},"12_N.02":{"n":"Bengkoka","m":98.9,"r":443,"p":"P.167"},"3_N.18":{"n":"Pasir Tumboh","m":98.9,"r":444,"p":"P.024"},"3_N.30":{"n":"Limbongan","m":98.9,"r":445,"p":"P.028"},"11_N.30":{"n":"Kijal","m":99,"r":446,"p":"P.040"},"12_N.09":{"n":"Tempasuk","m":99,"r":447,"p":"P.169"},"12_N.38":{"n":"Paginatan","m":99,"r":448,"p":"P.179"},"3_N.24":{"n":"Kadok","m":99,"r":449,"p":"P.026"},"6_N.29":{"n":"Jengka","m":99,"r":450,"p":"P.087"},"11_N.01":{"n":"Kuala Besut","m":99.1,"r":451,"p":"P.033"},"11_N.23":{"n":"Kuala Berang","m":99.1,"r":452,"p":"P.038"},"12_N.11":{"n":"Kadamaian","m":99.1,"r":453,"p":"P.169"},"3_N.29":{"n":"Selising","m":99.1,"r":454,"p":"P.028"},"3_N.37":{"n":"Air Lanas","m":99.1,"r":455,"p":"P.030"},"1_N.36":{"n":"Sedili","m":99.2,"r":456,"p":"P.156"},"11_N.02":{"n":"Kota Putera","m":99.2,"r":457,"p":"P.033"},"11_N.04":{"n":"Hulu Besut","m":99.2,"r":458,"p":"P.033"},"12_N.39":{"n":"Tambunan","m":99.2,"r":459,"p":"P.180"},"3_N.20":{"n":"Tawang","m":99.2,"r":460,"p":"P.025"},"11_N.13":{"n":"Wakaf Mempelam","m":99.3,"r":461,"p":"P.036"},"12_N.15":{"n":"Kiulu","m":99.3,"r":462,"p":"P.170"},"3_N.44":{"n":"Paloh","m":99.3,"r":463,"p":"P.032"},"6_N.26":{"n":"Chenor","m":99.3,"r":464,"p":"P.086"},"11_N.24":{"n":"Ajil","m":99.4,"r":465,"p":"P.038"},"12_N.64":{"n":"Sulabayan","m":99.4,"r":466,"p":"P.189"},"3_N.32":{"n":"Gaal","m":99.4,"r":467,"p":"P.028"},"11_N.05":{"n":"Jabi","m":99.5,"r":468,"p":"P.034"},"11_N.25":{"n":"Bukit Besi","m":99.5,"r":469,"p":"P.039"},"3_N.22":{"n":"Jelawat","m":99.5,"r":470,"p":"P.025"},"11_N.08":{"n":"Batu Rakit","m":99.6,"r":471,"p":"P.034"},"11_N.18":{"n":"Bukit Payung","m":99.6,"r":472,"p":"P.037"},"12_N.46":{"n":"Nabawan","m":99.6,"r":473,"p":"P.182"},"3_N.36":{"n":"Bukit Bunga","m":99.6,"r":474,"p":"P.030"},"3_N.42":{"n":"Dabong","m":99.6,"r":475,"p":"P.031"},"6_N.23":{"n":"Chini","m":99.6,"r":476,"p":"P.085"},"11_N.06":{"n":"Permaisuri","m":99.7,"r":477,"p":"P.034"},"11_N.07":{"n":"Langkap","m":99.7,"r":478,"p":"P.034"},"11_N.19":{"n":"Ru Rendang","m":99.7,"r":479,"p":"P.037"},"3_N.13":{"n":"Meranti","m":99.7,"r":480,"p":"P.022"},"3_N.38":{"n":"Kuala Balah","m":99.7,"r":481,"p":"P.030"},"3_N.41":{"n":"Manek Urai","m":99.7,"r":482,"p":"P.031"},"9_N.05":{"n":"Santan","m":99.7,"r":483,"p":"P.001"},"11_N.21":{"n":"Telemung","m":99.8,"r":484,"p":"P.038"},"11_N.22":{"n":"Manir","m":99.9,"r":485,"p":"P.038"},"8_N.55":{"n":"Pasir Bedamar","m":23.1,"r":486,"p":"P.076"},"8_N.25":{"n":"Canning","m":22.7,"r":487,"p":"P.064"},"8_N.37":{"n":"Pantai Remis","m":22.7,"r":488,"p":"P.068"},"10_N.36":{"n":"Bandar Utama","m":21.8,"r":489,"p":"P.106"},"8_N.42":{"n":"Keranji","m":20.8,"r":490,"p":"P.070"},"4_N.22":{"n":"Bandar Hilir","m":18.1,"r":491,"p":"P.138"},"8_N.27":{"n":"Pasir Pinji","m":13.3,"r":492,"p":"P.064"},"5_N.11":{"n":"Lobak","m":13.1,"r":493,"p":"P.128"},"13_N.03":{"n":"Tanjong Datu","m":86.1,"r":987,"p":"P.193"},"13_N.04":{"n":"Pantai Damai","m":97.9,"r":988,"p":"P.193"},"13_N.05":{"n":"Demak Laut","m":83.7,"r":989,"p":"P.193"},"13_N.06":{"n":"Tupong","m":81.6,"r":990,"p":"P.194"},"13_N.07":{"n":"Samariang","m":98.5,"r":991,"p":"P.194"},"13_N.08":{"n":"Satok","m":84.3,"r":992,"p":"P.194"},"13_N.24":{"n":"Sadong Jaya","m":95.4,"r":993,"p":"P.200"},"13_N.25":{"n":"Simunjan","m":94.3,"r":994,"p":"P.200"},"13_N.26":{"n":"Gedong","m":98.9,"r":995,"p":"P.200"},"13_N.41":{"n":"Kuala Rajang","m":90.2,"r":996,"p":"P.206"},"13_N.42":{"n":"Semop","m":98.4,"r":997,"p":"P.206"}}}; if (typeof module === 'object' && module.exports) { module.exports = d; } r.MyPolitikAmanahData = d; })(typeof globalThis !== 'undefined' ? globalThis : this);
/* js/amanah.js */
;/* ==========================================================================
   Nusa Politik — js/amanah.js   (v13.56)
   Parti Amanah Negara (AMANAH), komponen Pakatan Harapan (PH), MOD PENUH menggunakan enjin UMNO (seperti PKR / DAP), mockup Amanah (dipersetujui).
   Struktur ikut Perlembagaan Parti Amanah Negara 2022:
     - Fasal 10: Cawangan -> Kawasan -> Negeri -> Nasional. Fasal 16.3: Jawatankuasa Pimpinan Kawasan (Ketua, Timbalan Ketua, Naib Ketua ...);
       Fasal 16.4: Jawatankuasa Pimpinan Cawangan (Ketua, Timbalan Ketua ...). Kunci dalaman enjin Bahagian = Kawasan (istilah dalam js/parti.js).
     - Fasal 11.2(e), 14.1(e): pemilihan setiap 3 tahun. Pemilihan 2026 ditangguh (Februari 2026) -> ANDAIAN kitaran bermula 2028.
     - Fasal 12.1(d): Ketua Kawasan + 4 perwakilan setiap Kawasan ke Konvensyen Nasional (5 wakil setiap Kawasan).
     - Fasal 17.1: Konvensyen Nasional memilih 27 ahli Jawatankuasa Pimpinan Nasional (JPN); mesyuarat 27 + 3 ketua sayap + 14 Pengerusi Negeri
       (44 orang) memilih Presiden, Timbalan Presiden dan tidak lebih 3 Naib Presiden dari kalangan 27 itu. Presiden maksimum 3 penggal berturut-turut.
     - Fasal 14.1, 17.2: Konvensyen Negeri (dipertandingkan; mockup jawapan 2): Pengerusi, Timbalan Pengerusi, Naib Pengerusi Negeri.
     - Fasal 21: AWAN (wanita), Pemuda Amanah (40 tahun ke bawah), WARDA (wanita muda 35 tahun ke bawah). Fasal 4.2(a): umur minimum 18.
     - Fasal 23.7: JPN boleh mengarahkan Ahli Parlimen / ADUN mencarum daripada elaun (ANDAIAN kadar 10%).
   ANDAIAN takwim: Cawangan bulan 6, Kawasan bulan 8, Konvensyen Negeri bulan 10, Konvensyen Nasional bulan 11, Mesyuarat JPN bulan 12 (keputusan bulan 1).
   ANDAIAN: kuota Amanah dalam PH 32 Parlimen (sasaran PRU16) dan 60 DUN; meter Naratif Rahmah (Islam progresif menentang PAS di kerusi Melayu).
   State: p.amanah = { pusat:{kod:sokongan}, jelajahBulan, jpn:{tahun,sasaran,sokong,belum,lawan,lobiBulan,lobiBil,hasil}, hubJPN, hubTahunJPN, penggalPresiden,
     naratif, ceramahBulan, negeri:{tahun,sasaran,hasil,jawatan,nama}, hukumKunci }
   SEMUA ANGKA BERTANDA ANDAIAN IALAH ANDAIAN PERMAINAN. Permainan simulasi; bukan laman rasmi parti.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikAmanah = api;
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
  function DATA() { return modul('MyPolitikAmanahData', 'amanah-data.js') || { parlimen: {}, dun: {} }; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(t, b) { return (parseInt(t, 10) || 0) * 12 + (parseInt(b, 10) || 1); }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  var CONFIG = {
    KUOTA_PARLIMEN: 32, KUOTA_DUN: 60,                                     // ANDAIAN: sasaran PRU16 32 kerusi Parlimen (BH, Nov 2026)
    TAHUN_MULA: 2028, KITARAN_TAHUN: 3, BULAN_PUSAT: 11,                   // Fasal 11.2(e); ANDAIAN 2028 (pemilihan 2026 ditangguh)
    WAKIL_PUSAT: 210,                                                       // Fasal 12.1(a)(b)(c)(e)(f)(g): Speaker, JPN, 7 x 14 Negeri, 60 wakil sayap (ANDAIAN anggaran)
    PUSAT: { sendiri: 60, lain: [30, 45], bonusSkala: 0.3, jelajahAP: 2, jelajahMYR: 1500, jelajahNaik: 8 },
    JPN: { kerusi: 27, naib: 3 },                                           // Fasal 17.1(a), 17.1(b)
    MESYUARAT: { bulan: 12, ahli: 44, majoriti: 23, naibMin: 8, lobiAP: 2, lobiMYR: 500, lobiMaks: 3, lobiPeluang: 0.6, belumSokong: 0.4, pengerusiNegeri: 2 },
    SASARAN: { presiden: 'Presiden', timbalan_presiden: 'Timbalan Presiden', naib_presiden: 'Naib Presiden' },
    PRESIDEN_PENGGAL: 3,                                                    // Fasal 17.1(b)
    HUB: { asas: 50, ahliJPN: 10, caruman: 0.5, lobi: 1, hukum: -10, integritiRendah: -1, calon: 0.15, negeri: 5 },
    CARUMAN: { kadar: 0.25 },                          // Fasal 23.7 (ANDAIAN kadar)
    NEGERI: { bulan: [9, 10], keputusan: 11, ambang: { pengerusi: 50, timbalan: 42, naib: 35 }, ip: { pengerusi: 60, timbalan: 40, naib: 25 }, bonusPusat: { pengerusi: 3, timbalan: 2, naib: 1 } },
    NAMA_NEGERI: { pengerusi: 'Pengerusi Negeri', timbalan: 'Timbalan Pengerusi Negeri', naib: 'Naib Pengerusi Negeri' },
    NARATIF: { awal: 50, ap: 2, myr: 1500, naik: 4, susut: 1, ofset: 3 },
    /* ANDAIAN: peratus kerusi DUN blok kerajaan (PH + rakan Kerajaan Perpaduan) asas setiap negeri, sama seperti js/dap.js. */
    DUN_ASAS: { '10': 0.64, '7': 0.72, '5': 0.86, '8': 0.56, '4': 0.93, '1': 0.93, '6': 0.6, '12': 0.45, '2': 0.08, '3': 0.04, '11': 0.02, '9': 0.07, '13': 0.05 },
    KERAJAAN_NEGERI: ['Selangor', 'Pulau Pinang', 'Negeri Sembilan'],
    RAKAN: [
      { kod: 'PKR', nama: 'PKR', penuh: 'Parti Keadilan Rakyat', logo: 'assets/images/logo-pkr.png' },
      { kod: 'DAP', nama: 'DAP', penuh: 'Parti Tindakan Demokratik', logo: 'assets/images/logo-dap.svg' }
    ]
  };

  function adalah(p) { return !!(p && p.parti === 'AMANAH'); }
  function st(p) {
    var m = p && p.amanah && typeof p.amanah === 'object' ? p.amanah : {};
    if (!m.pusat || typeof m.pusat !== 'object') { m.pusat = {}; }
    if (typeof m.naratif !== 'number') { m.naratif = CONFIG.NARATIF.awal; }
    return m;
  }
  function simpan(p, m, kesan, log) { return S().applyEffects(kesan || {}, { kiraTindakan: !!(log && log.kira), patch: { amanah: m }, log: log && log.nama ? { tindakan: log.tindakan || 'amanah', nama: log.nama, peringkat: log.peringkat || 'ahli' } : undefined }); }
  function kodPL(p) { var k = p && p.kod && p.kod.parlimen; return k ? 'P.' + String(parseInt(k, 10)).padStart(3, '0') : null; }
  function idxP(p) { return idx(p.tahun, p.bulan); }

  /* ---------- Kawasan & kuota PH (antara muka sama seperti MCA / PAS / PKR / DAP untuk js/pru.js) ---------- */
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
    return jenis === 'PARLIMEN' ? 'Kerusi Parlimen anda di luar kuota AMANAH dalam PH (kuota ' + CONFIG.KUOTA_PARLIMEN + ' kerusi; kerusi ini untuk rakan PH)'
      : 'Kerusi DUN anda di luar kuota AMANAH dalam PH (kuota ' + CONFIG.KUOTA_DUN + ' kerusi; kerusi ini untuk rakan PH)';
  }
  /** Ofset kekuatan kerusi PRU (ANDAIAN): Amanah kuat di kawasan campuran; di kerusi Melayu (Bumiputera 50%+) Naratif Rahmah menentukan saingan dengan PAS. */
  function ofset(p, jenis) {
    var X = SWPH(); if (X && X.kawasan(p)) { return X.ofset(p, jenis); }   // v14.38: GPS dominan di Sarawak
    var k = kawasan(p), m = jenis === 'DUN' ? (k.dun && k.dun.m) : (k.parlimen && k.parlimen.m); if (!m) { return 0; }
    var asas = m < 45 ? -1 : m < 70 ? 2 : -3, n = st(p).naratif;
    return Math.round((asas + (m >= 50 ? (n - 50) / 50 * CONFIG.NARATIF.ofset : 0)) * 10) / 10;
  }
  function lawan(p, jenis) { var X = SWPH(); if (X && X.kawasan(p)) { return X.lawan(p, jenis); } var k = kawasan(p), m = jenis === 'DUN' ? (k.dun && k.dun.m) : (k.parlimen && k.parlimen.m); return m >= 50 ? ['PAS', 'Bersatu'] : ['Bersatu', 'Gerakan']; }
  function kerajaanNegeriAwal(nama) { return CONFIG.KERAJAAN_NEGERI.some(function (n) { return n.toLowerCase() === String(nama || '').toLowerCase(); }); }

  /* ---------- Kitaran 3 tahun (Fasal 11.2(e)) ---------- */
  function adalahTahunPemilihan(p, tahun) { var t = parseInt(tahun, 10); return t >= CONFIG.TAHUN_MULA && (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN === 0; }
  function tahunSeterusnya(p, tahun) { var t = parseInt(tahun, 10); if (t <= CONFIG.TAHUN_MULA) { return CONFIG.TAHUN_MULA; } var b = (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN; return b === 0 ? t : t + CONFIG.KITARAN_TAHUN - b; }
  function tahunLepas(p, tahun) { var t = parseInt(tahun, 10); return t < CONFIG.TAHUN_MULA ? null : t - ((t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN); }

  /* ---------- Konvensyen Nasional: Wakil Kawasan (Fasal 12.1(d)) ---------- */
  function sokonganBahagian(p) {
    var d = DATA(), m = st(p), own = kodPL(p), out = {};
    Object.keys(d.parlimen).forEach(function (k) {
      var v = m.pusat[k];
      if (typeof v !== 'number') { var c = CONFIG.PUSAT.lain; v = k === own ? CONFIG.PUSAT.sendiri : c[0] + (hash(String(p.id) + '|amanah|' + k) % (c[1] - c[0] + 1)); }
      out[k] = v;
    });
    return out;
  }
  function perwakilan(kod) { var x = DATA().parlimen[kod]; return x && x.w ? x.w : 0; }
  function ringkasPusat(p) {
    var sb = sokonganBahagian(p), d = DATA(), ks = Object.keys(sb), jum = 0, condong = 0, pengundi = 0;
    ks.forEach(function (k) { var w = perwakilan(k); pengundi += w; jum += sb[k] * w; if (sb[k] >= 50) { condong++; } });
    var purata = pengundi ? jum / pengundi : 0;
    return { purata: Math.round(purata * 10) / 10, condong: condong, bilBahagian: ks.length, wakilKawasan: pengundi, pengundi: pengundi + CONFIG.WAKIL_PUSAT,
      sokongUndi: Math.round((pengundi + CONFIG.WAKIL_PUSAT) * purata / 100),
      senarai: ks.map(function (k) { return { kod: k, nama: d.parlimen[k].n, neg: d.parlimen[k].neg, sokongan: Math.round(sb[k]), wakil: perwakilan(k) }; }).sort(function (a, b) { return a.sokongan - b.sokongan || a.nama.localeCompare(b.nama); }) };
  }
  function jawatanNegeri(p) { var n = st(p).negeri; return n && n.jawatan ? n : null; }
  function bonusPusat(p) {
    if (!adalah(p)) { return 0; }
    var jn = jawatanNegeri(p), b = jn ? CONFIG.NEGERI.bonusPusat[jn.jawatan] || 0 : 0;
    return Math.round(((ringkasPusat(p).purata - 40) * CONFIG.PUSAT.bonusSkala + b) * 10) / 10;
  }
  function statusJelajah(p) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk AMANAH.' }; }
    var J0 = J(); if (!J0 || J0.pangkatTertinggi(p) < 6) { return { boleh: false, sebab: 'Perlu Naib Ketua Kawasan atau lebih untuk berkempen di peringkat Negeri dan Nasional.' }; }
    var m = st(p); if (m.jelajahBulan === idxP(p)) { return { boleh: false, sebab: 'Jelajah Kawasan sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < CONFIG.PUSAT.jelajahAP) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    if ((Number(p.myr) || 0) < CONFIG.PUSAT.jelajahMYR) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function jelajah(kod) {
    var p = S().loadPlayer(), s0 = statusJelajah(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var d = DATA(); if (!d.parlimen[kod]) { return { ok: false, ralat: 'Kawasan tidak sah.' }; }
    var m = st(p), sb = sokonganBahagian(p), baru = clamp(sb[kod] + CONFIG.PUSAT.jelajahNaik, 0, 100);
    m.pusat[kod] = baru; m.jelajahBulan = idxP(p);
    var r = simpan(p, m, { ap: -CONFIG.PUSAT.jelajahAP, myr: -CONFIG.PUSAT.jelajahMYR }, { kira: true, tindakan: 'amanah_jelajah', nama: 'Jelajah Kawasan ' + d.parlimen[kod].n });
    return r.ok ? { ok: true, mesej: 'Jelajah Kawasan ' + d.parlimen[kod].n + ': sokongan perwakilan ' + Math.round(sb[kod]) + '% → ' + Math.round(baru) + '%.' } : { ok: false, ralat: r.ralat };
  }
  /** Bilangan kerusi enjin bagi jawatan pusat Amanah: Ahli JPN 27 (Fasal 17.1(a)), Naib Presiden 3 (Fasal 17.1(b)). */
  function kerusiJawatan(p, d) { if (!adalah(p) || !d) { return null; } return d.kod === 'ahli_mkt' ? CONFIG.JPN.kerusi : d.kod === 'naib_presiden' ? CONFIG.JPN.naib : null; }

  /* ---------- Hubungan JPN & calon PRU ---------- */
  function tahunKeahlian(p) { var k = p && p.keahlian; if (!k) { return 99; } return ((parseInt(p.tahun, 10) * 12 + (parseInt(p.bulan, 10) || 1)) - ((parseInt(k.sejakTahun, 10) || p.tahun) * 12 + (parseInt(k.sejakBulan, 10) || 1))) / 12; }
  function hubJPN(p) { var m = st(p); return typeof m.hubJPN === 'number' ? m.hubJPN : CONFIG.HUB.asas; }
  function adjCalon(p) { return adalah(p) ? Math.round((hubJPN(p) - 50) / 50 * CONFIG.HUB.calon * 1000) / 1000 : 0; }
  function penggalPresiden(p) { return Number(st(p).penggalPresiden) || 0; }
  /** v14.69: Ahli JPN dimenangi di Konvensyen Nasional tahun ini (langkah 1 dalam tab Pemilihan). */
  function ahliJPNTahunIni(p) { var J0 = J(), Y = parseInt(p.tahun, 10); return !!(J0 && J0.getJawatan && J0.getJawatan(p).some(function (j) { return j.kod === 'ahli_mkt' && j.tahun === Y; })); }
  /** v14.69: langkah semasa Pemilihan Pusat Amanah: 1 Konvensyen Nasional (hingga bulan 11), 2 Mesyuarat JPN (bulan 12), 3 Keputusan (bulan 1 tahun berikutnya); 0 di luar musim. */
  function langkahPusat(p) {
    if (!adalah(p)) { return 0; }
    var Y = parseInt(p.tahun, 10), B = parseInt(p.bulan, 10) || 1, m = st(p);
    if (B === 1 && m.jpn && m.jpn.tahun === Y - 1) { return 3; }
    if (!adalahTahunPemilihan(p, Y)) { return 0; }
    return B === CONFIG.MESYUARAT.bulan ? 2 : 1;
  }
  /** v14.69: lencana "!" pada tab Pemilihan: Ahli JPN belum memilih sasaran Mesyuarat JPN. */
  function perluSasaran(p) { var mt = mesyuarat(p); return !!(mt && !mt.hasil && !mt.sasaran && !mt.putus && (parseInt(p.bulan, 10) || 1) === CONFIG.MESYUARAT.bulan); }
  /** Sekatan jawatan (js/jawatan.js): Presiden, Timbalan Presiden dan Naib Presiden dipilih dalam Mesyuarat JPN, bukan di Konvensyen (Fasal 17.1(b)). */
  function sekatanJawatan(p, d) {
    if (!adalah(p) || !d) { return null; }
    if (CONFIG.SASARAN[d.kod]) { return CONFIG.SASARAN[d.kod] + ' dipilih oleh mesyuarat 44 orang (27 ahli JPN dipilih, 3 ketua sayap dan 14 Pengerusi Negeri) dari kalangan 27 ahli JPN, bukan di Konvensyen Nasional (Perlembagaan Amanah, Fasal 17.1(b)). Menangi kerusi Ahli JPN dahulu.'; }
    return null;
  }

  /* ---------- Mesyuarat JPN (Fasal 17.1(b)): bulan 12 tahun pemilihan, keputusan bulan 1 ---------- */
  function mesyuarat(p) { var m = st(p), Y = parseInt(p.tahun, 10); return m.jpn && (m.jpn.tahun === Y || (m.jpn.tahun === Y - 1 && (parseInt(p.bulan, 10) || 1) === 1)) ? m.jpn : null; }
  function bukaMesyuarat(p, m, ev) {
    var Y = parseInt(p.tahun, 10); if (m.jpn && m.jpn.tahun === Y) { return; }
    var J0 = J(), aj = J0 && J0.getJawatan ? J0.getJawatan(p).filter(function (j) { return j.kod === 'ahli_mkt' && j.tahun === Y; })[0] : null; if (!aj) { return; }
    if (m.hubTahunJPN !== Y) { m.hubJPN = clamp(hubJPN(p) + CONFIG.HUB.ahliJPN, 0, 100); m.hubTahunJPN = Y; }
    var M0 = CONFIG.MESYUARAT, lain = M0.ahli - 1, h = hubJPN({ amanah: m }), jn = m.negeri && m.negeri.jawatan === 'pengerusi' && m.negeri.tahun === Y ? M0.pengerusiNegeri : 0;
    var sok = clamp(Math.round(lain * (0.25 + (h - 50) / 150 + ((Number(p.reputasi) || 50) - 50) / 300)) + jn, 4, 30), law = Math.round((lain - sok) * 0.5);
    m.jpn = { tahun: Y, sasaran: null, sokong: sok, lawan: law, belum: lain - sok - law, lobiBulan: null, lobiBil: 0, hasil: null };
    ev.push({ jenis: 'amanah', mesej: 'Mesyuarat JPN dibuka: pilih jawatan sasaran dan lobi ahli mesyuarat bulan ini (' + sok + ' menyokong, ' + m.jpn.belum + ' belum memutuskan).' });
  }
  function statusMesyuarat(p) {
    var mt = mesyuarat(p); if (!adalah(p) || !mt) { return { boleh: false, sebab: 'Mesyuarat JPN dibuka pada bulan ' + CONFIG.MESYUARAT.bulan + ' selepas anda menang kerusi Ahli JPN di Konvensyen Nasional.' }; }
    if (mt.hasil) { return { boleh: false, sebab: 'Mesyuarat JPN sudah selesai.' }; }
    if ((parseInt(p.bulan, 10) || 1) !== CONFIG.MESYUARAT.bulan) { return { boleh: false, sebab: 'Mesyuarat JPN diadakan pada bulan ' + CONFIG.MESYUARAT.bulan + '.' }; }
    return { boleh: true, sebab: '' };
  }
  function pilihSasaran(kod) {
    var p = S().loadPlayer(), s0 = statusMesyuarat(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    if (kod && !CONFIG.SASARAN[kod]) { return { ok: false, ralat: 'Jawatan tidak sah.' }; }
    if (kod === 'presiden' && penggalPresiden(p) >= CONFIG.PRESIDEN_PENGGAL && !tiadaHad(p)) { return { ok: false, ralat: 'Presiden tidak boleh memegang jawatan melebihi 3 penggal berturut-turut (Perlembagaan Amanah, Fasal 17.1(b)).' }; }
    var m = st(p); m.jpn.sasaran = kod || null; m.jpn.putus = true;   // v14.69: sudah memutuskan (termasuk Tidak bertanding)
    var x = simpan(p, m, {}); return x.ok ? { ok: true, mesej: kod ? 'Sasaran anda dalam Mesyuarat JPN: ' + CONFIG.SASARAN[kod] + '.' : 'Anda tidak bertanding jawatan pimpinan dalam Mesyuarat JPN.' } : { ok: false, ralat: x.ralat };
  }
  function statusLobi(p) {
    var s0 = statusMesyuarat(p); if (!s0.boleh) { return s0; }
    var mt = mesyuarat(p), M0 = CONFIG.MESYUARAT; if (!mt.sasaran) { return { boleh: false, sebab: 'Pilih jawatan sasaran dahulu.' }; }
    if (mt.belum <= 0) { return { boleh: false, sebab: 'Semua ahli mesyuarat sudah membuat keputusan.' }; }
    if (mt.lobiBulan === idxP(p) && mt.lobiBil >= M0.lobiMaks) { return { boleh: false, sebab: 'Lobi maksimum 3 kali sebulan.' }; }
    if ((Number(p.ap) || 0) < M0.lobiAP) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    if ((Number(p.myr) || 0) < M0.lobiMYR) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function lobi(o) {
    var p = S().loadPlayer(), s0 = statusLobi(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var m = st(p), mt = m.jpn, M0 = CONFIG.MESYUARAT, r = (o && o.rng) || Math.random;
    if (mt.lobiBulan !== idxP(p)) { mt.lobiBulan = idxP(p); mt.lobiBil = 0; } mt.lobiBil++;
    var n = 0; for (var i = 0; i < 3 && mt.belum > 0; i++) { if (r() < M0.lobiPeluang) { mt.belum--; mt.sokong++; n++; } }
    m.hubJPN = clamp(hubJPN(p) + CONFIG.HUB.lobi, 0, 100);
    var x = simpan(p, m, { ap: -M0.lobiAP, myr: -M0.lobiMYR }, { kira: true, tindakan: 'amanah_lobi', nama: 'Lobi ahli Mesyuarat JPN' });
    return x.ok ? { ok: true, jadi: n > 0, mesej: n ? n + ' ahli mesyuarat bersetuju menyokong anda (' + mt.sokong + ' menyokong).' : 'Ahli mesyuarat yang dilobi belum membuat keputusan.' } : { ok: false, ralat: x.ralat };
  }
  function selesaiMesyuarat(p, m, ev) {
    var mt = m.jpn; if (!mt || mt.hasil) { return null; }
    var M0 = CONFIG.MESYUARAT, r = S().rngBerbenih(hash(String(p.id) + '|jpn|' + mt.tahun)), undi = 1 + mt.sokong;
    if (!mt.sasaran) { mt.hasil = { bertanding: false }; return null; }
    for (var i = 0; i < mt.belum; i++) { if (r() < M0.belumSokong) { undi++; } }
    var perlu = mt.sasaran === 'naib_presiden' ? M0.naibMin : M0.majoriti, menang = undi >= perlu;
    mt.hasil = { bertanding: true, undi: undi, perlu: perlu, menang: menang };
    ev.push({ jenis: 'amanah', mesej: 'Mesyuarat JPN: anda memperoleh ' + undi + ' / ' + M0.ahli + ' undi untuk ' + CONFIG.SASARAN[mt.sasaran] + (menang ? '. Anda dipilih.' : ' (perlu ' + perlu + '). Anda kekal Ahli JPN.') });
    if (menang && mt.sasaran === 'presiden') { m.penggalPresiden = penggalPresiden({ amanah: m }) + 1; }
    return menang ? mt.sasaran : null;
  }

  /* ---------- Konvensyen Negeri (Fasal 14.1, 17.2): dipertandingkan oleh pemegang jawatan Kawasan ---------- */
  function negeriPemain(p) { var x = DATA().parlimen[kodPL(p)]; return x ? x.neg : null; }
  function ringkasNegeri(p) {
    var d = DATA(), neg = negeriPemain(p), sb = sokonganBahagian(p), ks = Object.keys(d.parlimen).filter(function (k) { return d.parlimen[k].neg === neg; });
    var jum = ks.reduce(function (t, k) { return t + sb[k]; }, 0);
    return { negeri: neg, kawasan: ks.length, perwakilan: ks.length * 10, purata: ks.length ? Math.round(jum / ks.length * 10) / 10 : 0 };
  }
  function layakNegeri(p) { var J0 = J(); return !!(J0 && J0.pangkatTertinggi(p) >= 6); }
  function statusNegeri(p) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk AMANAH.' }; }
    var Y = parseInt(p.tahun, 10), B = parseInt(p.bulan, 10) || 1, N = CONFIG.NEGERI;
    if (!adalahTahunPemilihan(p, Y)) { return { boleh: false, sebab: 'Konvensyen Negeri memilih Jawatankuasa Pimpinan Negeri setiap 3 tahun (seterusnya ' + tahunSeterusnya(p, Y + 1) + ').' }; }
    if (B < N.bulan[0] || B > N.bulan[1]) { return { boleh: false, sebab: 'Pencalonan Konvensyen Negeri dibuka pada bulan ' + N.bulan[0] + ' hingga ' + N.bulan[1] + '; keputusan awal bulan ' + N.keputusan + '.' }; }
    if (!layakNegeri(p)) { return { boleh: false, sebab: 'Perlu memegang jawatan Kawasan (Naib Ketua Kawasan atau lebih) untuk bertanding di Konvensyen Negeri.' }; }
    var n = st(p).negeri; if (n && n.tahun === Y && n.hasil) { return { boleh: false, sebab: 'Konvensyen Negeri tahun ini sudah selesai.' }; }
    return { boleh: true, sebab: '' };
  }
  function pilihNegeri(kod) {
    var p = S().loadPlayer(), s0 = statusNegeri(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    if (kod && !CONFIG.NAMA_NEGERI[kod]) { return { ok: false, ralat: 'Jawatan tidak sah.' }; }
    var m = st(p), Y = parseInt(p.tahun, 10), lama = m.negeri && m.negeri.tahun !== Y ? m.negeri : null;
    m.negeri = { tahun: Y, sasaran: kod || null, hasil: null, jawatan: lama ? null : (m.negeri && m.negeri.jawatan) || null, nama: negeriPemain(p) };
    var x = simpan(p, m, {}); return x.ok ? { ok: true, mesej: kod ? 'Anda bertanding ' + CONFIG.NAMA_NEGERI[kod] + ' ' + m.negeri.nama + ' di Konvensyen Negeri.' : 'Anda tidak bertanding di Konvensyen Negeri.' } : { ok: false, ralat: x.ralat };
  }
  function selesaiNegeri(p, m, ev) {
    var n = m.negeri, Y = parseInt(p.tahun, 10); if (!n || n.tahun !== Y || n.hasil) { return null; }
    if (!n.sasaran) { n.hasil = { bertanding: false }; n.jawatan = null; return null; }
    var rn = ringkasNegeri(p), r = S().rngBerbenih(hash(String(p.id) + '|negeri|' + Y)), skor = Math.round((rn.purata + ((Number(p.reputasi) || 50) - 50) / 5 + (r() * 12 - 6)) * 10) / 10;
    var amb = CONFIG.NEGERI.ambang[n.sasaran], menang = skor >= amb;
    n.hasil = { bertanding: true, skor: clamp(skor, 0, 100), perlu: amb, menang: menang }; n.jawatan = menang ? n.sasaran : null;
    ev.push({ jenis: 'amanah', mesej: 'Konvensyen Negeri ' + n.nama + ': anda memperoleh ' + Math.round(clamp(skor, 0, 100)) + '% undi perwakilan untuk ' + CONFIG.NAMA_NEGERI[n.sasaran] + (menang ? '. Anda dipilih.' : ' (perlu ' + amb + '%).') });
    if (menang) { m.hubJPN = clamp(hubJPN({ amanah: m }) + CONFIG.HUB.negeri, 0, 100); return n.sasaran; }
    return null;
  }

  /* ---------- Naratif Rahmah (ANDAIAN) ---------- */
  function statusCeramah(p) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk AMANAH.' }; }
    var m = st(p); if (m.ceramahBulan === idxP(p)) { return { boleh: false, sebab: 'Sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < CONFIG.NARATIF.ap) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    if ((Number(p.myr) || 0) < CONFIG.NARATIF.myr) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function ceramah() {
    var p = S().loadPlayer(), s0 = statusCeramah(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var m = st(p), a = m.naratif, C = CONFIG.NARATIF; m.naratif = clamp(a + C.naik, 0, 100); m.ceramahBulan = idxP(p);
    var r = simpan(p, m, { ap: -C.ap, myr: -C.myr }, { kira: true, tindakan: 'amanah_ceramah', nama: 'Ceramah Rahmah' });
    return r.ok ? { ok: true, mesej: 'Ceramah Rahmah tentang Islam yang inklusif dan progresif mendapat sambutan. Naratif Rahmah ' + Math.round(a) + ' → ' + Math.round(m.naratif) + '.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- Anggaran kerusi PH (js/paparan.js anggarKerusi, js/pru.js janaNasional): sama seperti js/dap.js ---------- */
  function kerusiParlimen(pop, rng) {
    var J0 = 222, parti = clamp(Math.round(J0 * (0.24 + (pop - 30) / 40 * 0.3) + (rng() * 16 - 8)), 30, 150);
    return { parti: parti, rakan: Math.min(J0 - parti, Math.round(J0 * (0.12 + rng() * 0.04))) };
  }
  function kadarDUN(kodNegeri, pop, rng) {
    var a = CONFIG.DUN_ASAS[String(kodNegeri)]; if (a == null) { a = 0.3; }
    return clamp(a + ((Number(pop) || 45) - 45) / 100 + (rng() * 0.1 - 0.05), 0.02, 0.98);
  }

  /* ---------- Bulanan ---------- */
  function prosesBulan() { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !adalah(pI)) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !adalah(p)) { return { peristiwa: ev }; }
    var m = st(p), own = kodPL(p), Y = parseInt(p.tahun, 10), B = parseInt(p.bulan, 10) || 1, H = CONFIG.HUB, kesan = {}, menangJPN = null, menangNegeri = null;
    Object.keys(m.pusat).forEach(function (k) { var asal = k === own ? CONFIG.PUSAT.sendiri : 40; m.pusat[k] = Math.round((m.pusat[k] + (asal - m.pusat[k]) * 0.02) * 10) / 10; });
    if (m.naratif > CONFIG.NARATIF.awal) { m.naratif = Math.max(CONFIG.NARATIF.awal, m.naratif - CONFIG.NARATIF.susut); } else if (m.naratif < CONFIG.NARATIF.awal) { m.naratif = Math.min(CONFIG.NARATIF.awal, m.naratif + CONFIG.NARATIF.susut); }
    // Konvensyen Negeri: keputusan awal bulan 11
    if (adalahTahunPemilihan(p, Y) && B === CONFIG.NEGERI.keputusan) { menangNegeri = selesaiNegeri(p, m, ev); }
    // Mesyuarat JPN: dibuka bulan 12, keputusan bulan 1 tahun berikutnya
    if (adalahTahunPemilihan(p, Y) && B === CONFIG.MESYUARAT.bulan) { bukaMesyuarat(p, m, ev); }
    if (B === 1 && m.jpn && m.jpn.tahun === Y - 1) { menangJPN = selesaiMesyuarat(p, m, ev); }
    // Hubungan JPN: caruman elaun (Fasal 23.7), Integriti, hukuman Lembaga Tatatertib (Fasal 22)
    var pru = p.pru || {}, hb = hubJPN({ amanah: m }), sts = [pru.status, pru.statusKedua].filter(function (x) { return x && (x.jenis === 'MP' || x.jenis === 'ADUN'); });
    var GJc = modul('MyPolitikGaji', 'gaji.js'), car = sts.length && GJc ? GJc.wakil(p).caruman : 0;   // v16.42: dipotong bersama gaji (kerjaya.js)
    if (car > 0) { hb += H.caruman; }
    var ig = p.integriti && typeof p.integriti.skor === 'number' ? p.integriti.skor : 50; if (ig < 40) { hb += H.integritiRendah; }
    var hk = p.etika && p.etika.hukuman, kunci = hk ? hk.jenis + '|' + hk.tahun + '|' + hk.bulan : null;
    if (kunci && kunci !== m.hukumKunci) { m.hukumKunci = kunci; if (hk.jenis !== 'amaran') { hb += H.hukum; ev.push({ jenis: 'amanah', mesej: 'Tindakan Lembaga Tatatertib menjejaskan Hubungan JPN anda (' + H.hukum + ').' }); } }
    m.hubJPN = Math.round(clamp(hb, 0, 100) * 10) / 10;
    var patch = { amanah: m };
    if (menangJPN) { var J0 = J(), d = J0 && J0.cariDef ? J0.cariDef(menangJPN) : null; if (d) { Object.assign(patch, J0.terapkan(p, Object.assign({}, d, { jawatan: d.jawatan }), true)); } }
    if (menangNegeri) { kesan.ip = (kesan.ip || 0) + (CONFIG.NEGERI.ip[menangNegeri] || 0); kesan.reputasi = (kesan.reputasi || 0) + 2; }
    S().applyEffects(kesan, { kiraTindakan: false, patch: patch });
    if (car > 0) { ev.push({ jenis: 'amanah', mesej: 'Caruman elaun wakil rakyat kepada dana parti: RM ' + car + ' (Perlembagaan Amanah, Fasal 23.7).' }); }
    return { peristiwa: ev };
  }

  return { CONFIG: CONFIG, adalah: adalah, kawasan: kawasan, sebabKuota: sebabKuota, ofset: ofset, lawan: lawan, kerajaanNegeriAwal: kerajaanNegeriAwal,
    adalahTahunPemilihan: adalahTahunPemilihan, tahunLepas: tahunLepas, tahunSeterusnya: tahunSeterusnya,
    sokonganBahagian: sokonganBahagian, perwakilan: perwakilan, ringkasPusat: ringkasPusat, bonusPusat: bonusPusat, statusJelajah: statusJelajah, jelajah: jelajah,
    lantikanSemasa: function () { return null; }, kerusiParlimen: kerusiParlimen, kadarDUN: kadarDUN, prosesBulan: prosesBulan, kerusiJawatan: kerusiJawatan,
    tahunKeahlian: tahunKeahlian, hubJPN: hubJPN, adjCalon: adjCalon, sekatanJawatan: sekatanJawatan, penggalPresiden: penggalPresiden,
    mesyuarat: mesyuarat, statusMesyuarat: statusMesyuarat, pilihSasaran: pilihSasaran, statusLobi: statusLobi, lobi: lobi,
    ahliJPNTahunIni: ahliJPNTahunIni, langkahPusat: langkahPusat, perluSasaran: perluSasaran,
    negeriPemain: negeriPemain, ringkasNegeri: ringkasNegeri, jawatanNegeri: jawatanNegeri, statusNegeri: statusNegeri, pilihNegeri: pilihNegeri,
    naratif: function (p) { return st(p).naratif; }, statusCeramah: statusCeramah, ceramah: ceramah };
});
/* js/amanah-ui.js */
;/* ==========================================================================
   Nusa Politik — js/amanah-ui.js   (v13.56)
   Kad "🟠 Amanah: Parti & Konvensyen" di tab Profil (logik dalam js/amanah.js). Gaya kongsi .pkr-* daripada js/dap-ui.js / js/pkr-ui.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikAmanah, S = W.MyPolitikSave;
  if (!M || !S) { return; }
  var esc = W.NusaAsas.esc;
  function rm(n) { return 'RM ' + Number(n || 0).toLocaleString('en'); }
  function U() { return W.NusaUI || {}; }
  var kv = W.NusaAsas.kv;
  function meter(label, n, nilai) {
    var w = Math.max(0, Math.min(100, Math.round(n))), warna = w >= 50 ? 'var(--success)' : w >= 35 ? 'var(--warning)' : 'var(--danger)';
    return '<div class="loy__row"><div class="loy__label"><span>' + esc(label) + '</span><b>' + esc(nilai) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + w + '"><div class="progress__bar" style="width:' + w + '%;background:' + warna + '"></div></div></div>';
  }
  function butang(aksi, label, st0, extra) { return '<button type="button" class="btn btn--sm btn--ghost" data-amn="' + aksi + '"' + (extra || '') + (st0.boleh ? '' : ' disabled') + '>' + label + '</button>'; }
  function sebab(st0) { return st0.boleh ? '' : '<p class="note" style="margin:4px 0 0">' + esc(st0.sebab) + '</p>'; }
  function titik(n, w) { var x = ''; for (var i = 0; i < n; i++) { x += '<i style="background:' + w + '"></i>'; } return x; }
  var pilihKw = null;
  function kad(p) {
    try {
      if (!M.adalah(p)) { return ''; }
      var k = M.kawasan(p), C = M.CONFIG, h = '<section class="card amn-kad"><h2 class="card__title" style="margin:0 0 4px">🟠 Amanah: Parti &amp; Konvensyen</h2>';
      h += '<h3 class="pkr-h">Pakatan Harapan</h3><div class="pkr-rakan"><span class="pkr-chip pkr-chip--anda" style="border-color:#F7941D"><img src="assets/images/logo-amanah.png" alt="">Amanah</span>' +
        C.RAKAN.map(function (r) { return '<span class="pkr-chip" title="' + esc(r.penuh) + '"><img src="' + esc(r.logo) + '" alt="">' + esc(r.nama) + '</span>'; }).join('') + '</div>' +
        '<p class="note">Rakan PH dimainkan sebagai NPC. PH memimpin Kerajaan Perpaduan bersama rakan. Kerajaan negeri dipimpin PH: ' + esc(C.KERAJAAN_NEGERI.join(', ')) + '.</p>';
      var TGk = W.MyPolitikTukarGabungan, tk = TGk && TGk.teksKerusi ? TGk.teksKerusi(p) : null;   // v17.33 (baris 450)
      h += '<h3 class="pkr-h">' + (tk ? 'Kawasan' : 'Kawasan &amp; kuota PH') + '</h3>';
      if (k.parlimen) {
        h += kv('Kawasan ' + esc(k.parlimen.n), 'Pengundi Bumiputera ' + k.parlimen.m + '% · kedudukan ' + k.parlimen.r + '/' + k.bilBahagian) +
          kv('Kerusi Parlimen', tk ? tk : k.kuotaPL ? '✅ dalam kuota Amanah (' + C.KUOTA_PARLIMEN + ')' : '⛔ untuk rakan PH (kuota Amanah ' + C.KUOTA_PARLIMEN + ')') +
          kv('Kerusi DUN', k.dun ? esc(k.dun.n) + ' · ' + (tk ? tk : k.kuotaDUN ? '✅ dalam kuota (' + C.KUOTA_DUN + ')' : '⛔ untuk rakan PH (kuota ' + C.KUOTA_DUN + ')') : 'Tiada DUN');
      }
      h += kv('Pemilihan parti', M.adalahTahunPemilihan(p, p.tahun) ? '🗳️ Tahun ini (' + p.tahun + ')' : 'Seterusnya ' + M.tahunSeterusnya(p, p.tahun) + ' (setiap 3 tahun)');
      // Naratif Rahmah
      var nr = M.naratif(p), sc = M.statusCeramah(p);
      h += '<h3 class="pkr-h">🕌 Naratif Rahmah</h3>' + meter('Naratif Rahmah', nr, Math.round(nr) + ' / 100') +
        '<p class="note">Islam progresif menentang PAS di kerusi Melayu (Bumiputera 50%+): ofset undi kerusi ±' + C.NARATIF.ofset + ' ikut Naratif. Susut ' + C.NARATIF.susut + ' sebulan ke arah ' + C.NARATIF.awal + '.</p>' +
        butang('ceramah', '🕌 Ceramah Rahmah (' + C.NARATIF.ap + ' AP, ' + rm(C.NARATIF.myr) + ', +' + C.NARATIF.naik + ')', sc) + sebab(sc);
      // Konvensyen Negeri
      var rn = M.ringkasNegeri(p), sn = M.statusNegeri(p), n = p.amanah && p.amanah.negeri, jn = M.jawatanNegeri(p);
      h += '<h3 class="pkr-h">🏢 Konvensyen Negeri</h3><p class="note">Konvensyen Negeri memilih Jawatankuasa Pimpinan Negeri setiap 3 tahun; Pengerusi Negeri ialah salah seorang 14 ahli mesyuarat yang memilih Presiden (Perlembagaan Amanah, Fasal 14.1, 17.1, 17.2). 10 perwakilan setiap Kawasan. Calon: pemegang jawatan Kawasan; pilih pada bulan ' + C.NEGERI.bulan[0] + ' hingga ' + C.NEGERI.bulan[1] + ', keputusan awal bulan ' + C.NEGERI.keputusan + '.</p>' +
        kv('Negeri', esc(rn.negeri || '-') + ' · ' + rn.kawasan + ' Kawasan · ' + rn.perwakilan + ' perwakilan') + meter('Sokongan perwakilan negeri', rn.purata, rn.purata + '%') +
        kv('Jawatan anda', jn ? '✅ ' + esc(C.NAMA_NEGERI[jn.jawatan]) + ' ' + esc(jn.nama) + ' (' + jn.tahun + ')' : 'Tiada');
      if (n && n.tahun === parseInt(p.tahun, 10) && n.hasil && n.hasil.bertanding) { h += kv('Keputusan', Math.round(n.hasil.skor) + '% · perlu ' + n.hasil.perlu + '% · ' + (n.hasil.menang ? '✅ dipilih' : '❌ tidak dipilih')); }
      else if (n && n.tahun === parseInt(p.tahun, 10) && n.sasaran) { h += kv('Sasaran', esc(C.NAMA_NEGERI[n.sasaran]) + ' (ambang ' + C.NEGERI.ambang[n.sasaran] + '%)'); }
      h += Object.keys(C.NAMA_NEGERI).map(function (x) { return butang('negeri', esc(C.NAMA_NEGERI[x]), sn, ' data-kod="' + x + '"'); }).join(' ') + sebab(sn);
      // Konvensyen Nasional
      var r = M.ringkasPusat(p), sj = M.statusJelajah(p);
      h += '<h3 class="pkr-h">Konvensyen Nasional: perwakilan Kawasan</h3><p class="note">Ketua Kawasan dan 4 perwakilan setiap Kawasan mengundi di Konvensyen Nasional, yang memilih 27 ahli JPN setiap 3 tahun (Perlembagaan Amanah, Fasal 12.1, 17.1(a)). Jelajah: +' + C.PUSAT.jelajahNaik + '% di satu Kawasan pilihan, sekali sebulan.</p>' +
        meter('Sokongan perwakilan Konvensyen', r.purata, r.sokongUndi + ' / ' + r.pengundi) + kv('Kawasan condong kepada anda', r.condong + ' / ' + r.bilBahagian);
      if (!pilihKw || !r.senarai.some(function (x) { return x.kod === pilihKw; })) { pilihKw = r.senarai[0] && r.senarai[0].kod; }
      h += '<label class="note" for="amn-kw">Kawasan untuk dijelajah</label><select id="amn-kw" class="select" style="width:100%;margin:4px 0 6px" data-amn-kw>' +
        r.senarai.map(function (x) { return '<option value="' + esc(x.kod) + '"' + (x.kod === pilihKw ? ' selected' : '') + '>' + esc(x.nama) + ' (' + esc(x.neg) + ') · ' + x.sokongan + '%</option>'; }).join('') + '</select>' +
        butang('jelajah', '🚗 Jelajah Kawasan (' + C.PUSAT.jelajahAP + ' AP, ' + rm(C.PUSAT.jelajahMYR) + ', +' + C.PUSAT.jelajahNaik + '%)', sj) + sebab(sj);
      // Hubungan JPN & Mesyuarat JPN
      var hb = M.hubJPN(p), H = C.HUB;
      h += '<h3 class="pkr-h">🎯 Hubungan JPN</h3>' + meter('Hubungan JPN', hb, Math.round(hb) + ' / 100') +
        '<p class="note">Hubungan JPN memberi ±' + Math.round(H.calon * 100) + ' mata peluang dicalonkan dalam PRU. Naik apabila menjadi Ahli JPN (+' + H.ahliJPN + '), memenangi jawatan Negeri (+' + H.negeri + '), mencarum elaun (+' + H.caruman + ' sebulan, Fasal 23.7) atau melobi (+' + H.lobi + '); turun apabila dihukum Lembaga Tatatertib (' + H.hukum + ').</p>';
      // v14.69: Mesyuarat JPN dipindah ke tab Pemilihan › Pemilihan Pusat
      h += '<div class="dap-pautan"><b>🔗 Mesyuarat JPN</b><p class="note" style="margin:2px 0 6px">Kini di tab Pemilihan › Pemilihan Pusat, bersama pendaftaran Ahli JPN.</p>' +
        '<button type="button" class="btn btn--sm btn--primary" data-act="ke-tab" data-v="pemilihan">Buka tab Pemilihan</button></div>';
      return h + '<p class="note" style="margin-top:8px">Struktur ikut Perlembagaan Parti Amanah Negara 2022. ⚠️ Takwim, kuota kerusi, Naratif Rahmah dan ambang undi ialah andaian permainan.</p></section>';
    } catch (e) { return ''; }
  }
  /* ---------- v14.69: langkah JPN dalam tab Pemilihan › Pemilihan Pusat (seperti DAP v14.68) ---------- */
  var LANGKAH = [['1. Konvensyen Nasional', 'bulan 11'], ['2. Mesyuarat JPN', 'bulan 12'], ['3. Keputusan', 'bulan 1']];
  function pusat(p) {
    try {
      if (!M.adalah(p) || !M.langkahPusat) { return null; }
      var C = M.CONFIG, MS = C.MESYUARAT, L = M.langkahPusat(p), mt = M.mesyuarat(p), menang = M.ahliJPNTahunIni(p) || !!mt, sm = M.statusMesyuarat(p);
      var a = '<div class="dap-langkah" role="list" aria-label="Langkah Pemilihan Pusat Amanah">' + LANGKAH.map(function (x, i) {
        var n = i + 1, siap = L > n || (n === 3 && mt && mt.hasil), kl = siap ? ' is-siap' : L === n ? ' is-kini' : '';
        return '<span role="listitem" class="dap-langkah__b' + kl + '"' + (L === n ? ' aria-current="step"' : '') + '>' + x[0] + '<small>' + x[1] + '</small></span>'; }).join('') + '</div>';
      if (!L) { a += '<p class="note">Konvensyen Nasional seterusnya: ' + M.tahunSeterusnya(p, p.tahun) + ' (setiap 3 tahun). Langkah di bawah dibuka pada tahun pemilihan.</p>'; }
      a += '<h3 class="pkr-h">🗳️ Langkah 1: Konvensyen Nasional (Ahli JPN)</h3>' +
        (menang ? kv('Ahli JPN', '✅ Dipilih di Konvensyen Nasional') : L > 1 ? kv('Ahli JPN', 'Tidak dipilih tahun ini') : '<p class="note">Daftar bertanding Ahli JPN di bawah. Konvensyen Nasional memilih 27 ahli JPN pada bulan ' + C.BULAN_PUSAT + ' (Perlembagaan Amanah, Fasal 17.1(a)).</p>');
      var b = '<h3 class="pkr-h">🏛️ Langkah 2: Mesyuarat JPN</h3><p class="note">27 ahli JPN yang dipilih, 3 ketua sayap dan 14 Pengerusi Negeri (44 orang) memilih Presiden, Timbalan Presiden dan Naib Presiden dari kalangan 27 itu (Perlembagaan Amanah, Fasal 17.1(b)). Perlu ' + MS.majoriti + ' / ' + MS.ahli + ' undi untuk Presiden atau Timbalan Presiden; Naib Presiden sekurang-kurangnya ' + MS.naibMin + ' undi. Presiden maksimum ' + C.PRESIDEN_PENGGAL + ' penggal berturut-turut.</p>';
      if (mt) {
        b += '<div class="dap-titik">' + titik(1, '#F7941D') + titik(mt.sokong, '#2e7d32') + titik(mt.belum, '#bdbdbd') + titik(mt.lawan, '#455a64') + '</div>' +
          kv('Undian', 'Anda · ' + mt.sokong + ' menyokong · ' + mt.belum + ' belum memutuskan · ' + mt.lawan + ' menyokong lawan') +
          kv('Sasaran', mt.sasaran ? esc(C.SASARAN[mt.sasaran]) : mt.putus ? 'Tidak bertanding' : 'Belum dipilih');
        if (!mt.hasil) {
          b += Object.keys(C.SASARAN).map(function (x) { return butang('sasaran', esc(C.SASARAN[x]), sm, ' data-kod="' + x + '"'); }).join(' ') + ' ' + butang('sasaran', 'Tidak bertanding', sm, ' data-kod=""') + sebab(sm);
          var sl = M.statusLobi(p); b += '<div style="margin-top:6px">' + butang('lobi', '🤝 Lobi ahli mesyuarat (' + MS.lobiAP + ' AP, ' + rm(MS.lobiMYR) + ')', sl) + sebab(sl) + '</div>';
        }
      } else { b += '<p class="note">' + esc(sm.sebab) + '</p>'; }
      b += kv('Penggal Presiden anda', M.penggalPresiden(p) + (W.MyPolitikHadPenggal && W.MyPolitikHadPenggal.tiada(p) ? ' · tiada had' : ' / ' + C.PRESIDEN_PENGGAL));
      b += '<h3 class="pkr-h">📣 Langkah 3: Keputusan</h3>' + (mt && mt.hasil ? kv('Keputusan', mt.hasil.bertanding ? mt.hasil.undi + ' / ' + MS.ahli + ' undi · ' + (mt.hasil.menang ? '✅ dipilih' : '❌ tidak dipilih') : 'Tidak bertanding') : '<p class="note">Keputusan Mesyuarat JPN diumumkan pada awal bulan 1 tahun berikutnya dan direkodkan dalam Kronik.</p>');
      return { papar: L > 0, atas: a, bawah: b, buka: (L === 2 || L === 3) && !!mt, seru: !!(M.perluSasaran && M.perluSasaran(p)) };
    } catch (e) { return null; }
  }
  W.document.addEventListener('change', function (ev) { var t = ev.target; if (t && t.hasAttribute && t.hasAttribute('data-amn-kw')) { pilihKw = t.value; } });
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-amn]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-amn'), r = a === 'jelajah' ? M.jelajah(pilihKw) : a === 'lobi' ? M.lobi() : a === 'ceramah' ? M.ceramah()
      : a === 'sasaran' ? M.pilihSasaran(b.getAttribute('data-kod') || null) : a === 'negeri' ? M.pilihNegeri(b.getAttribute('data-kod') || null) : null;
    if (!r) { return; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.pkr-h{font-size:.92rem;margin:12px 0 4px}.pkr-rakan{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0}.pkr-chip{display:inline-flex;align-items:center;gap:5px;border:2px solid var(--garis,var(--border));border-radius:10px;padding:3px 8px;font-size:.8rem;font-weight:700;opacity:.75}' +
    '.pkr-chip img{width:26px;height:18px;object-fit:contain;border-radius:3px;background:#fff}.pkr-chip--anda{opacity:1}.dap-titik{display:flex;flex-wrap:wrap;gap:3px;margin:6px 0}.dap-titik i{display:inline-block;width:13px;height:13px;border-radius:50%}';
  W.document.head.appendChild(st);
  W.MyPolitikAmanahUI = { kad: kad, pusat: pusat };
})(window);
/* js/bersatu-data.js */
;/* Dijana oleh tools/build-bersatu.js. Jangan sunting dengan tangan. Bahagian BERSATU (andaian permainan): kawasan Parlimen Bumiputera 30% ke atas (bukan Sarawak); m = peratus Bumiputera, r = kedudukan kuota BERSATU dalam PN, a = anggaran ahli, w = wakil Perhimpunan Agung (Fasal 12.4.3), c = Cawangan, neg = negeri. */
(function (r) { var d = {"parlimen":{"P.148":{"n":"Ayer Hitam","m":64.9,"r":1,"ng":"1","neg":"Johor","a":2061,"w":7,"c":27},"P.144":{"n":"Ledang","m":65.7,"r":2,"ng":"1","neg":"Johor","a":3581,"w":7,"c":49},"P.053":{"n":"Balik Pulau","m":63.7,"r":3,"ng":"7","neg":"Pulau Pinang","a":2755,"w":7,"c":22},"P.127":{"n":"Jempol","m":66.4,"r":4,"ng":"5","neg":"Negeri Sembilan","a":3261,"w":7,"c":40},"P.165":{"n":"Tanjung Piai","m":66.7,"r":5,"ng":"1","neg":"Johor","a":2452,"w":7,"c":27},"P.099":{"n":"Ampang","m":67.1,"r":6,"ng":"10","neg":"Selangor","a":4782,"w":7,"c":37},"P.112":{"n":"Kuala Langat","m":67.3,"r":7,"ng":"10","neg":"Selangor","a":5526,"w":7,"c":45},"P.090":{"n":"Bera","m":67.4,"r":8,"ng":"6","neg":"Pahang","a":2649,"w":7,"c":36},"P.128":{"n":"Seremban","m":62.5,"r":9,"ng":"5","neg":"Negeri Sembilan","a":5255,"w":7,"c":41},"P.133":{"n":"Tampin","m":62.5,"r":10,"ng":"5","neg":"Negeri Sembilan","a":2604,"w":7,"c":30},"P.151":{"n":"Simpang Renggam","m":67.5,"r":11,"ng":"1","neg":"Johor","a":2070,"w":7,"c":26},"P.119":{"n":"Titiwangsa","m":67.7,"r":12,"ng":"14","neg":"WP Kuala Lumpur","a":2776,"w":7,"c":20},"P.102":{"n":"Bangi","m":62.2,"r":13,"ng":"10","neg":"Selangor","a":10614,"w":7,"c":53},"P.172":{"n":"Kota Kinabalu","m":62.2,"r":14,"ng":"12","neg":"Sabah","a":2278,"w":7,"c":22},"P.124":{"n":"Bandar Tun Razak","m":67.9,"r":15,"ng":"14","neg":"WP Kuala Lumpur","a":4232,"w":7,"c":19},"P.089":{"n":"Bentong","m":61.9,"r":16,"ng":"6","neg":"Pahang","a":2764,"w":7,"c":40},"P.116":{"n":"Wangsa Maju","m":61.7,"r":17,"ng":"14","neg":"WP Kuala Lumpur","a":3804,"w":7,"c":21},"P.153":{"n":"Sembrong","m":68.3,"r":18,"ng":"1","neg":"Johor","a":1917,"w":7,"c":29},"P.137":{"n":"Hang Tuah Jaya","m":68.4,"r":19,"ng":"4","neg":"Melaka","a":4288,"w":7,"c":32},"P.009":{"n":"Alor Setar","m":68.5,"r":20,"ng":"2","neg":"Kedah","a":3705,"w":7,"c":52},"P.097":{"n":"Selayang","m":61.5,"r":21,"ng":"10","neg":"Selangor","a":6199,"w":7,"c":43},"P.080":{"n":"Raub","m":61,"r":22,"ng":"6","neg":"Pahang","a":2347,"w":7,"c":39},"P.015":{"n":"Sungai Petani","m":69.2,"r":23,"ng":"2","neg":"Kedah","a":6215,"w":7,"c":50},"P.141":{"n":"Sekijang","m":60.5,"r":24,"ng":"1","neg":"Johor","a":2021,"w":7,"c":26},"P.146":{"n":"Muar","m":69.6,"r":25,"ng":"1","neg":"Johor","a":2510,"w":7,"c":33},"P.118":{"n":"Setiawangsa","m":69.7,"r":26,"ng":"14","neg":"WP Kuala Lumpur","a":3453,"w":7,"c":17},"P.159":{"n":"Pasir Gudang","m":60.2,"r":27,"ng":"1","neg":"Johor","a":6436,"w":7,"c":42},"P.017":{"n":"Padang Serai","m":70.1,"r":28,"ng":"2","neg":"Kedah","a":5067,"w":7,"c":43},"P.149":{"n":"Sri Gading","m":70.1,"r":29,"ng":"1","neg":"Johor","a":2942,"w":7,"c":30},"P.093":{"n":"Sungai Besar","m":70.2,"r":30,"ng":"10","neg":"Selangor","a":2353,"w":7,"c":30},"P.121":{"n":"Lembah Pantai","m":59.1,"r":31,"ng":"14","neg":"WP Kuala Lumpur","a":2986,"w":7,"c":18},"P.063":{"n":"Tambun","m":71.2,"r":32,"ng":"8","neg":"Perak","a":6074,"w":7,"c":37},"P.107":{"n":"Sungai Buloh","m":71.2,"r":33,"ng":"10","neg":"Selangor","a":6415,"w":7,"c":28},"P.113":{"n":"Sepang","m":71.3,"r":34,"ng":"10","neg":"Selangor","a":6882,"w":7,"c":51},"P.072":{"n":"Tapah","m":71.6,"r":35,"ng":"8","neg":"Perak","a":2263,"w":7,"c":37},"P.101":{"n":"Hulu Langat","m":71.7,"r":36,"ng":"10","neg":"Selangor","a":6775,"w":7,"c":41},"P.057":{"n":"Parit Buntar","m":72,"r":37,"ng":"8","neg":"Perak","a":2476,"w":7,"c":32},"P.140":{"n":"Segamat","m":58,"r":38,"ng":"1","neg":"Johor","a":2072,"w":7,"c":43},"P.078":{"n":"Cameron Highlands","m":72.2,"r":39,"ng":"6","neg":"Pahang","a":1751,"w":6,"c":29},"P.143":{"n":"Pagoh","m":72.8,"r":40,"ng":"1","neg":"Johor","a":2650,"w":7,"c":47},"P.186":{"n":"Sandakan","m":73.1,"r":41,"ng":"12","neg":"Sabah","a":2076,"w":7,"c":17},"P.150":{"n":"Batu Pahat","m":56.8,"r":42,"ng":"1","neg":"Johor","a":3933,"w":7,"c":44},"P.135":{"n":"Alor Gajah","m":73.3,"r":43,"ng":"4","neg":"Melaka","a":3596,"w":7,"c":41},"P.115":{"n":"Batu","m":56.6,"r":44,"ng":"14","neg":"WP Kuala Lumpur","a":3344,"w":7,"c":23},"P.018":{"n":"Kulim-Bandar Baharu","m":73.8,"r":45,"ng":"2","neg":"Kedah","a":3433,"w":7,"c":41},"P.014":{"n":"Merbok","m":74.1,"r":46,"ng":"2","neg":"Kedah","a":5243,"w":7,"c":40},"P.077":{"n":"Tanjong Malim","m":74.1,"r":47,"ng":"8","neg":"Perak","a":3565,"w":7,"c":49},"P.108":{"n":"Shah Alam","m":74.5,"r":48,"ng":"10","neg":"Selangor","a":6928,"w":7,"c":40},"P.174":{"n":"Penampang","m":74.7,"r":49,"ng":"12","neg":"Sabah","a":3087,"w":7,"c":20},"P.132":{"n":"Port Dickson","m":55.2,"r":50,"ng":"5","neg":"Negeri Sembilan","a":3124,"w":7,"c":32},"P.075":{"n":"Bagan Datuk","m":55.1,"r":51,"ng":"8","neg":"Perak","a":1617,"w":6,"c":41},"P.160":{"n":"Johor Bahru","m":54.8,"r":52,"ng":"1","neg":"Johor","a":3805,"w":7,"c":40},"P.094":{"n":"Hulu Selangor","m":75.3,"r":53,"ng":"10","neg":"Selangor","a":6341,"w":7,"c":50},"P.010":{"n":"Kuala Kedah","m":75.6,"r":54,"ng":"2","neg":"Kedah","a":5197,"w":7,"c":52},"P.082":{"n":"Indera Mahkota","m":75.8,"r":55,"ng":"6","neg":"Pahang","a":4947,"w":7,"c":24},"P.088":{"n":"Temerloh","m":75.9,"r":56,"ng":"6","neg":"Pahang","a":4249,"w":7,"c":44},"P.185":{"n":"Batu Sapi","m":75.9,"r":57,"ng":"12","neg":"Sabah","a":1834,"w":7,"c":13},"P.059":{"n":"Bukit Gantang","m":76.1,"r":58,"ng":"8","neg":"Perak","a":3692,"w":7,"c":37},"P.126":{"n":"Jelebu","m":76.2,"r":59,"ng":"5","neg":"Negeri Sembilan","a":2336,"w":7,"c":35},"P.163":{"n":"Kulai","m":53.7,"r":60,"ng":"1","neg":"Johor","a":4370,"w":7,"c":44},"P.138":{"n":"Kota Melaka","m":53.4,"r":61,"ng":"4","neg":"Melaka","a":4544,"w":7,"c":46},"P.136":{"n":"Tangga Batu","m":76.8,"r":62,"ng":"4","neg":"Melaka","a":4782,"w":7,"c":24},"P.158":{"n":"Tebrau","m":53.1,"r":63,"ng":"1","neg":"Johor","a":6587,"w":7,"c":44},"P.152":{"n":"Kluang","m":52.9,"r":64,"ng":"1","neg":"Johor","a":3644,"w":7,"c":40},"P.071":{"n":"Gopeng","m":52.7,"r":65,"ng":"8","neg":"Perak","a":3953,"w":7,"c":33},"P.164":{"n":"Pontian","m":77.7,"r":66,"ng":"1","neg":"Johor","a":3012,"w":7,"c":36},"P.109":{"n":"Kapar","m":77.9,"r":67,"ng":"10","neg":"Selangor","a":8064,"w":7,"c":44},"P.190":{"n":"Tawau","m":77.9,"r":68,"ng":"12","neg":"Sabah","a":3657,"w":7,"c":23},"P.105":{"n":"Petaling Jaya","m":52,"r":69,"ng":"10","neg":"Selangor","a":5299,"w":7,"c":56},"P.042":{"n":"Tasek Gelugor","m":78.2,"r":70,"ng":"7","neg":"Pulau Pinang","a":3351,"w":7,"c":27},"P.095":{"n":"Tanjong Karang","m":78.2,"r":71,"ng":"10","neg":"Selangor","a":2542,"w":7,"c":34},"P.100":{"n":"Pandan","m":51.6,"r":72,"ng":"10","neg":"Selangor","a":4084,"w":7,"c":34},"P.044":{"n":"Permatang Pauh","m":78.4,"r":73,"ng":"7","neg":"Pulau Pinang","a":4429,"w":7,"c":28},"P.131":{"n":"Rembau","m":78.9,"r":74,"ng":"5","neg":"Negeri Sembilan","a":5706,"w":7,"c":51},"P.111":{"n":"Kota Raja","m":50.5,"r":75,"ng":"10","neg":"Selangor","a":6959,"w":7,"c":46},"P.098":{"n":"Gombak","m":79.6,"r":76,"ng":"10","neg":"Selangor","a":8825,"w":7,"c":47},"P.155":{"n":"Tenggara","m":79.6,"r":77,"ng":"1","neg":"Johor","a":2873,"w":7,"c":26},"P.047":{"n":"Nibong Tebal","m":50.4,"r":78,"ng":"7","neg":"Pulau Pinang","a":2706,"w":7,"c":25},"P.060":{"n":"Taiping","m":50.4,"r":79,"ng":"8","neg":"Perak","a":3086,"w":7,"c":42},"P.145":{"n":"Bakri","m":50.3,"r":80,"ng":"1","neg":"Johor","a":2532,"w":7,"c":34},"P.062":{"n":"Sungai Siput","m":50.2,"r":81,"ng":"8","neg":"Perak","a":1852,"w":7,"c":38},"P.096":{"n":"Kuala Selangor","m":79.8,"r":82,"ng":"10","neg":"Selangor","a":4548,"w":7,"c":37},"P.142":{"n":"Labis","m":50,"r":83,"ng":"1","neg":"Johor","a":1269,"w":5,"c":34},"P.076":{"n":"Teluk Intan","m":49.9,"r":84,"ng":"8","neg":"Perak","a":2202,"w":7,"c":37},"P.103":{"n":"Puchong","m":49.4,"r":85,"ng":"10","neg":"Selangor","a":4198,"w":7,"c":35},"P.129":{"n":"Kuala Pilah","m":81,"r":86,"ng":"5","neg":"Negeri Sembilan","a":2637,"w":7,"c":55},"P.074":{"n":"Lumut","m":81.6,"r":87,"ng":"8","neg":"Perak","a":4051,"w":7,"c":26},"P.058":{"n":"Bagan Serai","m":81.7,"r":88,"ng":"8","neg":"Perak","a":3354,"w":7,"c":45},"P.139":{"n":"Jasin","m":82.1,"r":89,"ng":"4","neg":"Melaka","a":4179,"w":7,"c":38},"P.067":{"n":"Kuala Kangsar","m":82.2,"r":90,"ng":"8","neg":"Perak","a":1951,"w":7,"c":26},"P.162":{"n":"Iskandar Puteri","m":47.7,"r":91,"ng":"1","neg":"Johor","a":5763,"w":7,"c":46},"P.083":{"n":"Kuantan","m":82.5,"r":92,"ng":"6","neg":"Pahang","a":3799,"w":7,"c":25},"P.061":{"n":"Padang Rengas","m":82.6,"r":93,"ng":"8","neg":"Perak","a":1621,"w":6,"c":31},"P.161":{"n":"Pulai","m":47.3,"r":94,"ng":"1","neg":"Johor","a":4167,"w":7,"c":40},"P.130":{"n":"Rasah","m":46,"r":95,"ng":"5","neg":"Negeri Sembilan","a":3854,"w":7,"c":35},"P.092":{"n":"Sabak Bernam","m":84.2,"r":96,"ng":"10","neg":"Selangor","a":2259,"w":7,"c":32},"P.079":{"n":"Lipis","m":84.3,"r":97,"ng":"6","neg":"Pahang","a":2049,"w":7,"c":42},"P.008":{"n":"Pokok Sena","m":85.2,"r":98,"ng":"2","neg":"Kedah","a":5083,"w":7,"c":52},"P.070":{"n":"Kampar","m":44.6,"r":99,"ng":"8","neg":"Perak","a":1991,"w":7,"c":51},"P.081":{"n":"Jerantut","m":85.6,"r":100,"ng":"6","neg":"Pahang","a":3849,"w":7,"c":54},"P.171":{"n":"Sepanggar","m":85.6,"r":101,"ng":"12","neg":"Sabah","a":5186,"w":7,"c":26},"P.166":{"n":"Labuan","m":86.2,"r":102,"ng":"15","neg":"WP Labuan","a":2092,"w":7,"c":17},"P.184":{"n":"Libaran","m":86.7,"r":103,"ng":"12","neg":"Sabah","a":3399,"w":7,"c":25},"P.054":{"n":"Gerik","m":86.8,"r":104,"ng":"8","neg":"Perak","a":2154,"w":7,"c":22},"P.073":{"n":"Pasir Salak","m":86.8,"r":105,"ng":"8","neg":"Perak","a":3342,"w":7,"c":53},"P.041":{"n":"Kepala Batas","m":87.2,"r":106,"ng":"7","neg":"Pulau Pinang","a":3900,"w":7,"c":29},"P.002":{"n":"Kangar","m":87.3,"r":107,"ng":"9","neg":"Perlis","a":3402,"w":7,"c":31},"P.012":{"n":"Jerai","m":87.5,"r":108,"ng":"2","neg":"Kedah","a":4768,"w":7,"c":53},"P.052":{"n":"Bayan Baru","m":42.4,"r":109,"ng":"7","neg":"Pulau Pinang","a":2662,"w":7,"c":25},"P.006":{"n":"Kubang Pasu","m":88.6,"r":110,"ng":"2","neg":"Kedah","a":5106,"w":7,"c":44},"P.191":{"n":"Kalabakan","m":88.8,"r":111,"ng":"12","neg":"Sabah","a":4082,"w":7,"c":21},"P.110":{"n":"Klang","m":41.1,"r":112,"ng":"10","neg":"Selangor","a":4514,"w":7,"c":56},"P.154":{"n":"Mersing","m":88.9,"r":113,"ng":"1","neg":"Johor","a":3059,"w":7,"c":44},"P.147":{"n":"Parit Sulong","m":89.1,"r":114,"ng":"1","neg":"Johor","a":3674,"w":7,"c":43},"P.003":{"n":"Arau","m":89.4,"r":115,"ng":"9","neg":"Perlis","a":2811,"w":7,"c":30},"P.001":{"n":"Padang Besar","m":89.8,"r":116,"ng":"9","neg":"Perlis","a":2801,"w":7,"c":27},"P.188":{"n":"Lahad Datu","m":90.1,"r":117,"ng":"12","neg":"Sabah","a":4968,"w":7,"c":31},"P.134":{"n":"Masjid Tanah","m":90.5,"r":118,"ng":"4","neg":"Melaka","a":3281,"w":7,"c":30},"P.011":{"n":"Pendang","m":90.8,"r":119,"ng":"2","neg":"Kedah","a":4462,"w":7,"c":44},"P.084":{"n":"Paya Besar","m":91.5,"r":120,"ng":"6","neg":"Pahang","a":3919,"w":7,"c":24},"P.173":{"n":"Putatan","m":91.5,"r":121,"ng":"12","neg":"Sabah","a":3152,"w":7,"c":17},"P.007":{"n":"Padang Terap","m":91.7,"r":122,"ng":"2","neg":"Kedah","a":2877,"w":7,"c":31},"P.004":{"n":"Langkawi","m":91.9,"r":123,"ng":"2","neg":"Kedah","a":3309,"w":7,"c":27},"P.055":{"n":"Lenggong","m":91.9,"r":124,"ng":"8","neg":"Perak","a":1746,"w":6,"c":33},"P.016":{"n":"Baling","m":92.1,"r":125,"ng":"2","neg":"Kedah","a":6315,"w":7,"c":78},"P.019":{"n":"Tumpat","m":92.5,"r":126,"ng":"3","neg":"Kelantan","a":7224,"w":7,"c":52},"P.064":{"n":"Ipoh Timor","m":37.4,"r":127,"ng":"8","neg":"Perak","a":2219,"w":7,"c":35},"P.021":{"n":"Kota Bharu","m":92.7,"r":128,"ng":"3","neg":"Kelantan","a":5506,"w":7,"c":33},"P.056":{"n":"Larut","m":92.8,"r":129,"ng":"8","neg":"Perak","a":3122,"w":7,"c":46},"P.180":{"n":"Keningau","m":93.1,"r":130,"ng":"12","neg":"Sabah","a":4446,"w":7,"c":37},"P.104":{"n":"Subang","m":36.8,"r":131,"ng":"10","neg":"Selangor","a":4671,"w":7,"c":49},"P.157":{"n":"Pengerang","m":93.2,"r":132,"ng":"1","neg":"Johor","a":2742,"w":7,"c":25},"P.005":{"n":"Jerlun","m":93.5,"r":133,"ng":"2","neg":"Kedah","a":3244,"w":7,"c":35},"P.086":{"n":"Maran","m":93.5,"r":134,"ng":"6","neg":"Pahang","a":2584,"w":7,"c":33},"P.032":{"n":"Gua Musang","m":93.8,"r":135,"ng":"3","neg":"Kelantan","a":3523,"w":7,"c":46},"P.013":{"n":"Sik","m":94.1,"r":136,"ng":"2","neg":"Kedah","a":3084,"w":7,"c":30},"P.167":{"n":"Kudat","m":94.1,"r":137,"ng":"12","neg":"Sabah","a":3810,"w":7,"c":49},"P.175":{"n":"Papar","m":94.4,"r":138,"ng":"12","neg":"Sabah","a":3108,"w":7,"c":20},"P.177":{"n":"Beaufort","m":94.4,"r":139,"ng":"12","neg":"Sabah","a":2152,"w":7,"c":24},"P.036":{"n":"Kuala Terengganu","m":94.6,"r":140,"ng":"11","neg":"Terengganu","a":6051,"w":7,"c":41},"P.187":{"n":"Kinabatangan","m":95,"r":141,"ng":"12","neg":"Sabah","a":2361,"w":7,"c":27},"P.027":{"n":"Tanah Merah","m":95.4,"r":142,"ng":"3","neg":"Kelantan","a":4957,"w":7,"c":33},"P.031":{"n":"Kuala Krai","m":95.4,"r":143,"ng":"3","neg":"Kelantan","a":4572,"w":7,"c":44},"P.178":{"n":"Sipitang","m":95.4,"r":144,"ng":"12","neg":"Sabah","a":2327,"w":7,"c":30},"P.040":{"n":"Kemaman","m":95.7,"r":145,"ng":"11","neg":"Terengganu","a":7185,"w":7,"c":48},"P.046":{"n":"Batu Kawan","m":34.2,"r":146,"ng":"7","neg":"Pulau Pinang","a":1602,"w":6,"c":24},"P.156":{"n":"Kota Tinggi","m":95.8,"r":147,"ng":"1","neg":"Johor","a":3009,"w":7,"c":30},"P.069":{"n":"Parit","m":95.9,"r":148,"ng":"8","neg":"Perak","a":2382,"w":7,"c":37},"P.181":{"n":"Tenom","m":96,"r":149,"ng":"12","neg":"Sabah","a":2184,"w":7,"c":22},"P.085":{"n":"Pekan","m":96.3,"r":150,"ng":"6","neg":"Pahang","a":6184,"w":7,"c":56},"P.106":{"n":"Damansara","m":33.7,"r":151,"ng":"10","neg":"Selangor","a":4284,"w":7,"c":57},"P.091":{"n":"Rompin","m":96.5,"r":152,"ng":"6","neg":"Pahang","a":4547,"w":7,"c":38},"P.170":{"n":"Tuaran","m":96.8,"r":153,"ng":"12","neg":"Sabah","a":4398,"w":7,"c":40},"P.068":{"n":"Beruas","m":33.1,"r":154,"ng":"8","neg":"Perak","a":1828,"w":7,"c":46},"P.087":{"n":"Kuala Krau","m":97,"r":155,"ng":"6","neg":"Pahang","a":3051,"w":7,"c":34},"P.020":{"n":"Pengkalan Chepa","m":97.3,"r":156,"ng":"3","neg":"Kelantan","a":5510,"w":7,"c":32},"P.024":{"n":"Kubang Kerian","m":97.5,"r":157,"ng":"3","neg":"Kelantan","a":5861,"w":7,"c":40},"P.039":{"n":"Dungun","m":97.5,"r":158,"ng":"11","neg":"Terengganu","a":6034,"w":7,"c":49},"P.168":{"n":"Kota Marudu","m":97.6,"r":159,"ng":"12","neg":"Sabah","a":4295,"w":7,"c":57},"P.183":{"n":"Beluran","m":97.6,"r":160,"ng":"12","neg":"Sabah","a":2399,"w":7,"c":37},"P.117":{"n":"Segambut","m":32.4,"r":161,"ng":"14","neg":"WP Kuala Lumpur","a":2018,"w":7,"c":24},"P.026":{"n":"Ketereh","m":97.7,"r":162,"ng":"3","neg":"Kelantan","a":4377,"w":7,"c":29},"P.023":{"n":"Rantau Panjang","m":97.8,"r":163,"ng":"3","neg":"Kelantan","a":4782,"w":7,"c":38},"P.123":{"n":"Cheras","m":32.2,"r":164,"ng":"14","neg":"WP Kuala Lumpur","a":1593,"w":6,"c":24},"P.169":{"n":"Kota Belud","m":97.8,"r":165,"ng":"12","neg":"Sabah","a":4178,"w":7,"c":44},"P.035":{"n":"Kuala Nerus","m":97.9,"r":166,"ng":"11","neg":"Terengganu","a":5548,"w":7,"c":37},"P.125":{"n":"Putrajaya","m":97.9,"r":167,"ng":"16","neg":"WP Putrajaya","a":2419,"w":7,"c":7},"P.176":{"n":"Kimanis","m":97.9,"r":168,"ng":"12","neg":"Sabah","a":2134,"w":7,"c":19},"P.029":{"n":"Machang","m":98,"r":169,"ng":"3","neg":"Kelantan","a":4491,"w":7,"c":36},"P.189":{"n":"Semporna","m":98,"r":170,"ng":"12","neg":"Sabah","a":3902,"w":7,"c":32},"P.022":{"n":"Pasir Mas","m":98.5,"r":171,"ng":"3","neg":"Kelantan","a":4839,"w":7,"c":35},"P.037":{"n":"Marang","m":98.5,"r":172,"ng":"11","neg":"Terengganu","a":6947,"w":7,"c":45},"P.033":{"n":"Besut","m":98.6,"r":173,"ng":"11","neg":"Terengganu","a":5870,"w":7,"c":45},"P.179":{"n":"Ranau","m":98.6,"r":174,"ng":"12","neg":"Sabah","a":3544,"w":7,"c":52},"P.182":{"n":"Pensiangan","m":98.6,"r":175,"ng":"12","neg":"Sabah","a":3050,"w":7,"c":36},"P.025":{"n":"Bachok","m":98.8,"r":176,"ng":"3","neg":"Kelantan","a":6424,"w":7,"c":50},"P.122":{"n":"Seputeh","m":31.1,"r":177,"ng":"14","neg":"WP Kuala Lumpur","a":1981,"w":7,"c":22},"P.028":{"n":"Pasir Puteh","m":98.9,"r":178,"ng":"3","neg":"Kelantan","a":5811,"w":7,"c":48},"P.030":{"n":"Jeli","m":99.4,"r":179,"ng":"3","neg":"Kelantan","a":3052,"w":7,"c":28},"P.038":{"n":"Hulu Terengganu","m":99.5,"r":180,"ng":"11","neg":"Terengganu","a":4616,"w":7,"c":52},"P.034":{"n":"Setiu","m":99.6,"r":181,"ng":"11","neg":"Terengganu","a":5697,"w":7,"c":49}},"dun":{"1_N.15":{"n":"Maharani","m":64.8,"r":1,"p":"P.146"},"1_N.27":{"n":"Layang-Layang","m":64.8,"r":2,"p":"P.151"},"5_N.27":{"n":"Rantau","m":65.2,"r":3,"p":"P.131"},"4_N.08":{"n":"Machap Jaya","m":64.7,"r":4,"p":"P.135"},"6_N.34":{"n":"Ketari","m":64.5,"r":5,"p":"P.089"},"10_N.42":{"n":"Meru","m":65.7,"r":6,"p":"P.109"},"1_N.55":{"n":"Pekan Nanas","m":65.9,"r":7,"p":"P.165"},"10_N.39":{"n":"Kota Damansara","m":64.1,"r":8,"p":"P.107"},"2_N.29":{"n":"Sidam","m":65.9,"r":9,"p":"P.015"},"10_N.54":{"n":"Tanjong Sepat","m":64,"r":10,"p":"P.113"},"1_N.44":{"n":"Larkin","m":63.9,"r":11,"p":"P.160"},"10_N.15":{"n":"Taman Templer","m":63.9,"r":12,"p":"P.097"},"2_N.34":{"n":"Lunas","m":63.9,"r":13,"p":"P.017"},"1_N.09":{"n":"Gambir","m":63.7,"r":14,"p":"P.144"},"8_N.09":{"n":"Kuala Kurau","m":66.3,"r":15,"p":"P.057"},"8_N.56":{"n":"Changkat Jong","m":66.4,"r":16,"p":"P.076"},"8_N.26":{"n":"Tebing Tinggi","m":63.5,"r":17,"p":"P.064"},"1_N.43":{"n":"Permas","m":66.6,"r":18,"p":"P.159"},"7_N.21":{"n":"Sungai Acheh","m":63.4,"r":19,"p":"P.047"},"1_N.47":{"n":"Kempas","m":63.3,"r":20,"p":"P.161"},"10_N.20":{"n":"Lembah Jaya","m":66.7,"r":21,"p":"P.099"},"5_N.35":{"n":"Gemencheh","m":63.2,"r":22,"p":"P.133"},"7_N.06":{"n":"Telok Ayer Tawar","m":63.2,"r":23,"p":"P.042"},"10_N.46":{"n":"Pelabuhan Klang","m":63.1,"r":24,"p":"P.110"},"5_N.01":{"n":"Chennah","m":66.9,"r":25,"p":"P.126"},"1_N.24":{"n":"Senggarang","m":67,"r":26,"p":"P.150"},"10_N.06":{"n":"Kuala Kubu Baharu","m":62.9,"r":27,"p":"P.094"},"8_N.46":{"n":"Teja","m":67.2,"r":28,"p":"P.071"},"10_N.19":{"n":"Bukit Antarabangsa","m":67.4,"r":29,"p":"P.099"},"10_N.33":{"n":"Taman Medan","m":67.4,"r":30,"p":"P.105"},"8_N.24":{"n":"Hulu Kinta","m":67.4,"r":31,"p":"P.063"},"12_N.19":{"n":"Likas","m":67.5,"r":32,"p":"P.172"},"2_N.35":{"n":"Kulim","m":67.7,"r":33,"p":"P.018"},"1_N.56":{"n":"Kukup","m":67.8,"r":34,"p":"P.165"},"10_N.16":{"n":"Sungai Tua","m":67.8,"r":35,"p":"P.098"},"1_N.03":{"n":"Pemanis","m":62,"r":36,"p":"P.141"},"1_N.14":{"n":"Bukit Naning","m":68.1,"r":37,"p":"P.145"},"4_N.13":{"n":"Paya Rumput","m":68.1,"r":38,"p":"P.136"},"12_N.25":{"n":"Kapayan","m":68.2,"r":39,"p":"P.174"},"1_N.50":{"n":"Bukit Permai","m":61.7,"r":40,"p":"P.163"},"10_N.10":{"n":"Bukit Melawati","m":68.3,"r":41,"p":"P.096"},"5_N.33":{"n":"Sri Tanjung","m":61.6,"r":42,"p":"P.132"},"10_N.29":{"n":"Seri Serdang","m":61.3,"r":43,"p":"P.103"},"5_N.18":{"n":"Pilah","m":68.7,"r":44,"p":"P.129"},"6_N.13":{"n":"Semambu","m":68.7,"r":45,"p":"P.082"},"1_N.01":{"n":"Buloh Kasap","m":61.2,"r":46,"p":"P.140"},"8_N.12":{"n":"Selinsing","m":68.8,"r":47,"p":"P.058"},"2_N.11":{"n":"Derga","m":69,"r":48,"p":"P.008"},"2_N.14":{"n":"Alor Mengkudu","m":69.1,"r":49,"p":"P.009"},"1_N.08":{"n":"Bukit Pasir","m":69.2,"r":50,"p":"P.143"},"1_N.26":{"n":"Machap","m":69.2,"r":51,"p":"P.151"},"6_N.30":{"n":"Mentakab","m":60.6,"r":52,"p":"P.088"},"10_N.09":{"n":"Permatang","m":69.5,"r":53,"p":"P.095"},"10_N.21":{"n":"Pandan Indah","m":60.4,"r":54,"p":"P.100"},"6_N.35":{"n":"Sabai","m":60.4,"r":55,"p":"P.089"},"10_N.23":{"n":"Dusun Tua","m":60.3,"r":56,"p":"P.101"},"8_N.44":{"n":"Sungai Rapat","m":59.9,"r":57,"p":"P.071"},"2_N.25":{"n":"Bukit Selambau","m":70.2,"r":58,"p":"P.014"},"4_N.24":{"n":"Bemban","m":70.2,"r":59,"p":"P.139"},"4_N.17":{"n":"Bukit Katil","m":70.3,"r":60,"p":"P.137"},"5_N.10":{"n":"Nilai","m":59.7,"r":61,"p":"P.128"},"1_N.04":{"n":"Kemelah","m":59.5,"r":62,"p":"P.141"},"12_N.55":{"n":"Elopura","m":71,"r":63,"p":"P.186"},"5_N.04":{"n":"Klawang","m":71,"r":64,"p":"P.126"},"8_N.16":{"n":"Kamunting","m":71.1,"r":65,"p":"P.060"},"8_N.47":{"n":"Chenderiang","m":71.1,"r":66,"p":"P.072"},"1_N.21":{"n":"Parit Yaani","m":58.9,"r":67,"p":"P.149"},"1_N.29":{"n":"Mahkota","m":58.8,"r":68,"p":"P.152"},"2_N.17":{"n":"Pengkalan Kundor","m":71.2,"r":69,"p":"P.010"},"4_N.09":{"n":"Durian Tunggal","m":71.2,"r":70,"p":"P.135"},"8_N.21":{"n":"Lintang","m":71.2,"r":71,"p":"P.062"},"10_N.55":{"n":"Dengkil","m":71.3,"r":72,"p":"P.113"},"8_N.53":{"n":"Rungkup","m":71.3,"r":73,"p":"P.075"},"4_N.15":{"n":"Pengkalan Batu","m":71.5,"r":74,"p":"P.137"},"8_N.14":{"n":"Changkat Jering","m":71.6,"r":75,"p":"P.059"},"1_N.10":{"n":"Tangkak","m":58.4,"r":76,"p":"P.144"},"6_N.10":{"n":"Damak","m":71.7,"r":77,"p":"P.081"},"5_N.07":{"n":"Jeram Padang","m":58.1,"r":78,"p":"P.127"},"10_N.40":{"n":"Kota Anggerik","m":71.9,"r":79,"p":"P.108"},"12_N.53":{"n":"Sekong","m":71.9,"r":80,"p":"P.185"},"8_N.48":{"n":"Ayer Kuning","m":72.1,"r":81,"p":"P.072"},"10_N.11":{"n":"Ijok","m":72.2,"r":82,"p":"P.096"},"8_N.43":{"n":"Tualang Sekah","m":72.3,"r":83,"p":"P.070"},"1_N.40":{"n":"Tiram","m":72.4,"r":84,"p":"P.158"},"2_N.16":{"n":"Kubang Rotan","m":72.4,"r":85,"p":"P.010"},"7_N.38":{"n":"Bayan Lepas","m":57.3,"r":86,"p":"P.053"},"10_N.05":{"n":"Hulu Bernam","m":72.8,"r":87,"p":"P.094"},"1_N.30":{"n":"Paloh","m":57,"r":88,"p":"P.153"},"2_N.12":{"n":"Suka Menanti","m":73,"r":89,"p":"P.009"},"7_N.20":{"n":"Sungai Bakap","m":57,"r":90,"p":"P.047"},"2_N.28":{"n":"Bakar Arang","m":56.9,"r":91,"p":"P.015"},"4_N.07":{"n":"Gadek","m":73.3,"r":92,"p":"P.135"},"7_N.39":{"n":"Pulau Betong","m":73.8,"r":93,"p":"P.053"},"8_N.49":{"n":"Sungai Manik","m":73.8,"r":94,"p":"P.073"},"4_N.23":{"n":"Telok Mas","m":73.9,"r":95,"p":"P.138"},"8_N.23":{"n":"Manjoi","m":74.1,"r":96,"p":"P.063"},"1_N.02":{"n":"Jementah","m":55.8,"r":97,"p":"P.140"},"1_N.54":{"n":"Pulai Sebatang","m":74.3,"r":98,"p":"P.164"},"10_N.56":{"n":"Sungai Pelek","m":74.5,"r":99,"p":"P.113"},"1_N.49":{"n":"Kota Iskandar","m":55.2,"r":100,"p":"P.162"},"1_N.11":{"n":"Serom","m":74.9,"r":101,"p":"P.144"},"1_N.35":{"n":"Pasir Raja","m":74.9,"r":102,"p":"P.155"},"9_N.08":{"n":"Indera Kayangan","m":75.1,"r":103,"p":"P.002"},"1_N.05":{"n":"Tenang","m":54.8,"r":104,"p":"P.142"},"4_N.16":{"n":"Ayer Keroh","m":54.6,"r":105,"p":"P.137"},"4_N.21":{"n":"Duyong","m":75.4,"r":106,"p":"P.138"},"2_N.22":{"n":"Gurun","m":75.5,"r":107,"p":"P.012"},"8_N.36":{"n":"Pengkalan Baharu","m":75.5,"r":108,"p":"P.068"},"7_N.05":{"n":"Sungai Dua","m":75.9,"r":109,"p":"P.042"},"10_N.50":{"n":"Kota Kemuning","m":54,"r":110,"p":"P.111"},"10_N.49":{"n":"Sungai Kandis","m":76.1,"r":111,"p":"P.111"},"8_N.08":{"n":"Titi Serong","m":76.2,"r":112,"p":"P.057"},"6_N.05":{"n":"Benta","m":76.4,"r":113,"p":"P.079"},"7_N.02":{"n":"Bertam","m":76.4,"r":114,"p":"P.041"},"7_N.10":{"n":"Seberang Jaya","m":76.5,"r":115,"p":"P.044"},"10_N.32":{"n":"Seri Setia","m":53.4,"r":116,"p":"P.105"},"12_N.21":{"n":"Luyang","m":53.3,"r":117,"p":"P.172"},"12_N.69":{"n":"Sri Tanjong","m":53.3,"r":118,"p":"P.190"},"5_N.13":{"n":"Sikamat","m":76.8,"r":119,"p":"P.128"},"12_N.18":{"n":"Inanam","m":76.9,"r":120,"p":"P.171"},"7_N.40":{"n":"Telok Bahang","m":76.9,"r":121,"p":"P.053"},"7_N.37":{"n":"Batu Maung","m":53,"r":122,"p":"P.052"},"10_N.24":{"n":"Semenyih","m":77.2,"r":123,"p":"P.101"},"1_N.16":{"n":"Sungai Balang","m":77.3,"r":124,"p":"P.146"},"4_N.10":{"n":"Asahan","m":77.5,"r":125,"p":"P.135"},"4_N.14":{"n":"Kelebang","m":77.6,"r":126,"p":"P.136"},"1_N.13":{"n":"Simpang Jeram","m":52.3,"r":127,"p":"P.145"},"5_N.20":{"n":"Labu","m":77.7,"r":128,"p":"P.130"},"5_N.02":{"n":"Pertang","m":77.8,"r":129,"p":"P.126"},"6_N.36":{"n":"Pelangai","m":77.8,"r":130,"p":"P.089"},"4_N.25":{"n":"Rim","m":77.9,"r":131,"p":"P.139"},"12_N.70":{"n":"Kukusan","m":78,"r":132,"p":"P.191"},"7_N.11":{"n":"Permatang Pasir","m":78,"r":133,"p":"P.044"},"1_N.42":{"n":"Johor Jaya","m":51.7,"r":134,"p":"P.159"},"6_N.31":{"n":"Lanchang","m":78.4,"r":135,"p":"P.088"},"5_N.14":{"n":"Ampangan","m":78.5,"r":136,"p":"P.128"},"1_N.07":{"n":"Bukit Kepong","m":78.6,"r":137,"p":"P.143"},"10_N.38":{"n":"Paya Jaras","m":78.6,"r":138,"p":"P.107"},"10_N.51":{"n":"Sijangkang","m":78.6,"r":139,"p":"P.112"},"6_N.01":{"n":"Tanah Rata","m":51.4,"r":140,"p":"P.078"},"10_N.53":{"n":"Morib","m":78.7,"r":141,"p":"P.112"},"8_N.13":{"n":"Kuala Sepetang","m":78.7,"r":142,"p":"P.059"},"1_N.31":{"n":"Kahang","m":78.9,"r":143,"p":"P.153"},"6_N.04":{"n":"Cheka","m":79,"r":144,"p":"P.079"},"6_N.33":{"n":"Bilut","m":51,"r":145,"p":"P.089"},"4_N.06":{"n":"Rembia","m":79.1,"r":146,"p":"P.135"},"10_N.13":{"n":"Kuang","m":79.2,"r":147,"p":"P.097"},"5_N.31":{"n":"Bagan Pinang","m":79.3,"r":148,"p":"P.132"},"8_N.35":{"n":"Manong","m":79.3,"r":149,"p":"P.067"},"8_N.52":{"n":"Pangkor","m":79.3,"r":150,"p":"P.074"},"1_N.52":{"n":"Senai","m":50.6,"r":151,"p":"P.163"},"1_N.22":{"n":"Parit Raja","m":79.5,"r":152,"p":"P.149"},"2_N.13":{"n":"Kota Darul Aman","m":50.5,"r":153,"p":"P.009"},"10_N.07":{"n":"Batang Kali","m":79.6,"r":154,"p":"P.094"},"6_N.08":{"n":"Dong","m":79.6,"r":155,"p":"P.080"},"10_N.25":{"n":"Kajang","m":50.3,"r":156,"p":"P.102"},"8_N.20":{"n":"Lubok Merbau","m":79.7,"r":157,"p":"P.061"},"10_N.41":{"n":"Batu Tiga","m":80.1,"r":158,"p":"P.108"},"5_N.32":{"n":"Linggi","m":49.9,"r":159,"p":"P.132"},"12_N.20":{"n":"Api-Api","m":80.2,"r":160,"p":"P.172"},"6_N.39":{"n":"Kemayan","m":80.2,"r":161,"p":"P.090"},"1_N.51":{"n":"Bukit Batu","m":49.7,"r":162,"p":"P.163"},"2_N.33":{"n":"Merbau Pulas","m":80.3,"r":163,"p":"P.017"},"8_N.58":{"n":"Slim","m":80.4,"r":164,"p":"P.077"},"10_N.17":{"n":"Gombak Setia","m":80.5,"r":165,"p":"P.098"},"5_N.12":{"n":"Temiang","m":49.5,"r":166,"p":"P.128"},"9_N.09":{"n":"Kuala Perlis","m":80.5,"r":167,"p":"P.002"},"10_N.02":{"n":"Sabak","m":80.6,"r":168,"p":"P.092"},"9_N.01":{"n":"Titi Tinggi","m":80.6,"r":169,"p":"P.001"},"8_N.54":{"n":"Hutan Melintang","m":49.1,"r":170,"p":"P.075"},"4_N.27":{"n":"Merlimau","m":80.9,"r":171,"p":"P.139"},"10_N.03":{"n":"Sungai Panjang","m":81.3,"r":172,"p":"P.093"},"10_N.27":{"n":"Balakong","m":48.6,"r":173,"p":"P.102"},"10_N.26":{"n":"Sungai Ramal","m":81.4,"r":174,"p":"P.102"},"5_N.19":{"n":"Johol","m":81.4,"r":175,"p":"P.129"},"8_N.10":{"n":"Alor Pongsu","m":81.4,"r":176,"p":"P.058"},"1_N.28":{"n":"Mengkibol","m":48.3,"r":177,"p":"P.152"},"8_N.15":{"n":"Trong","m":81.7,"r":178,"p":"P.059"},"4_N.19":{"n":"Kesidang","m":48.2,"r":179,"p":"P.138"},"8_N.51":{"n":"Pasir Panjang","m":82.3,"r":180,"p":"P.074"},"6_N.14":{"n":"Teruntum","m":47.6,"r":181,"p":"P.083"},"10_N.04":{"n":"Sekinchan","m":47.5,"r":182,"p":"P.093"},"1_N.19":{"n":"Yong Peng","m":47.3,"r":183,"p":"P.148"},"2_N.26":{"n":"Tanjong Dawai","m":82.7,"r":184,"p":"P.014"},"5_N.25":{"n":"Paroi","m":82.7,"r":185,"p":"P.131"},"5_N.05":{"n":"Serting","m":82.9,"r":186,"p":"P.127"},"10_N.14":{"n":"Rawang","m":47,"r":187,"p":"P.097"},"1_N.34":{"n":"Panti","m":83.1,"r":188,"p":"P.155"},"10_N.43":{"n":"Sementa","m":83.1,"r":189,"p":"P.109"},"8_N.59":{"n":"Behrang","m":83.1,"r":190,"p":"P.077"},"3_N.09":{"n":"Kota Lama","m":83.6,"r":191,"p":"P.021"},"1_N.53":{"n":"Benut","m":83.9,"r":192,"p":"P.164"},"6_N.12":{"n":"Beserah","m":83.9,"r":193,"p":"P.082"},"2_N.36":{"n":"Bandar Baharu","m":84.1,"r":194,"p":"P.018"},"7_N.12":{"n":"Penanti","m":84.2,"r":195,"p":"P.044"},"12_N.61":{"n":"Segama","m":84.5,"r":196,"p":"P.188"},"5_N.15":{"n":"Juasseh","m":84.6,"r":197,"p":"P.129"},"9_N.03":{"n":"Chuping","m":84.7,"r":198,"p":"P.001"},"1_N.06":{"n":"Bekok","m":45.2,"r":199,"p":"P.142"},"6_N.38":{"n":"Triang","m":45.1,"r":200,"p":"P.090"},"2_N.08":{"n":"Pedu","m":84.9,"r":201,"p":"P.007"},"5_N.09":{"n":"Lenggeng","m":84.9,"r":202,"p":"P.128"},"8_N.34":{"n":"Bukit Chandan","m":84.9,"r":203,"p":"P.067"},"9_N.11":{"n":"Pauh","m":85,"r":204,"p":"P.003"},"1_N.17":{"n":"Semerah","m":85.1,"r":205,"p":"P.147"},"12_N.17":{"n":"Darau","m":85.1,"r":206,"p":"P.171"},"12_N.72":{"n":"Merotai","m":85.1,"r":207,"p":"P.191"},"12_N.52":{"n":"Sungai Sibuga","m":85.3,"r":208,"p":"P.184"},"10_N.22":{"n":"Teratai","m":44.5,"r":209,"p":"P.100"},"12_N.56":{"n":"Tanjong Papat","m":85.5,"r":210,"p":"P.186"},"8_N.01":{"n":"Pengkalan Hulu","m":85.7,"r":211,"p":"P.054"},"3_N.04":{"n":"Wakaf Bharu","m":85.9,"r":212,"p":"P.019"},"6_N.06":{"n":"Batu Talam","m":85.9,"r":213,"p":"P.080"},"1_N.39":{"n":"Tanjung Surat","m":86,"r":214,"p":"P.157"},"5_N.28":{"n":"Kota","m":86,"r":215,"p":"P.131"},"8_N.19":{"n":"Chenderoh","m":86.2,"r":216,"p":"P.061"},"10_N.18":{"n":"Hulu Kelang","m":86.3,"r":217,"p":"P.098"},"9_N.12":{"n":"Tambun Tulang","m":86.5,"r":218,"p":"P.003"},"2_N.15":{"n":"Anak Bukit","m":86.7,"r":219,"p":"P.010"},"5_N.26":{"n":"Chembong","m":86.7,"r":220,"p":"P.131"},"10_N.44":{"n":"Selat Klang","m":86.8,"r":221,"p":"P.109"},"8_N.18":{"n":"Aulong","m":43.2,"r":222,"p":"P.060"},"9_N.07":{"n":"Sena","m":86.8,"r":223,"p":"P.002"},"1_N.45":{"n":"Stulang","m":43,"r":224,"p":"P.160"},"4_N.11":{"n":"Sungai Udang","m":87,"r":225,"p":"P.136"},"7_N.03":{"n":"Pinang Tunggal","m":87.3,"r":226,"p":"P.041"},"6_N.07":{"n":"Tras","m":42.6,"r":227,"p":"P.080"},"1_N.32":{"n":"Endau","m":87.4,"r":228,"p":"P.154"},"12_N.41":{"n":"Liawan","m":87.4,"r":229,"p":"P.180"},"4_N.04":{"n":"Lendu","m":87.4,"r":230,"p":"P.134"},"11_N.15":{"n":"Ladang","m":87.5,"r":231,"p":"P.036"},"2_N.32":{"n":"Kuala Ketil","m":87.5,"r":232,"p":"P.016"},"8_N.02":{"n":"Temengor","m":87.5,"r":233,"p":"P.054"},"2_N.06":{"n":"Jitra","m":87.6,"r":234,"p":"P.006"},"1_N.23":{"n":"Penggaram","m":42.4,"r":235,"p":"P.150"},"3_N.45":{"n":"Galas","m":87.7,"r":236,"p":"P.032"},"5_N.17":{"n":"Senaling","m":87.8,"r":237,"p":"P.129"},"8_N.57":{"n":"Sungkai","m":42.1,"r":238,"p":"P.077"},"2_N.02":{"n":"Kuah","m":87.9,"r":239,"p":"P.004"},"2_N.19":{"n":"Sungai Tiang","m":87.9,"r":240,"p":"P.011"},"1_N.25":{"n":"Rengit","m":88.2,"r":241,"p":"P.150"},"12_N.50":{"n":"Gum-Gum","m":88.2,"r":242,"p":"P.184"},"12_N.54":{"n":"Karamunting","m":88.3,"r":243,"p":"P.185"},"4_N.05":{"n":"Taboh Naning","m":88.4,"r":244,"p":"P.134"},"7_N.17":{"n":"Bukit Tengah","m":41.5,"r":245,"p":"P.046"},"12_N.51":{"n":"Sungai Manila","m":88.6,"r":246,"p":"P.184"},"5_N.03":{"n":"Sungai Lui","m":88.6,"r":247,"p":"P.126"},"6_N.24":{"n":"Luit","m":88.6,"r":248,"p":"P.086"},"8_N.05":{"n":"Selama","m":88.7,"r":249,"p":"P.056"},"8_N.45":{"n":"Simpang Pulai","m":41.2,"r":250,"p":"P.071"},"12_N.67":{"n":"Balung","m":89,"r":251,"p":"P.190"},"11_N.14":{"n":"Bandar","m":89.1,"r":252,"p":"P.036"},"5_N.34":{"n":"Gemas","m":89.1,"r":253,"p":"P.133"},"10_N.12":{"n":"Jeram","m":89.2,"r":254,"p":"P.096"},"5_N.30":{"n":"Lukut","m":40.8,"r":255,"p":"P.132"},"12_N.04":{"n":"Tanjong Kapor","m":89.3,"r":256,"p":"P.167"},"12_N.26":{"n":"Moyog","m":89.3,"r":257,"p":"P.174"},"1_N.20":{"n":"Semarang","m":89.4,"r":258,"p":"P.148"},"10_N.08":{"n":"Sungai Burong","m":89.4,"r":259,"p":"P.095"},"3_N.40":{"n":"Guchil","m":89.4,"r":260,"p":"P.031"},"4_N.12":{"n":"Pantai Kundor","m":89.4,"r":261,"p":"P.136"},"6_N.32":{"n":"Kuala Semantan","m":89.4,"r":262,"p":"P.088"},"12_N.68":{"n":"Apas","m":89.5,"r":263,"p":"P.190"},"8_N.41":{"n":"Malim Nawar","m":40.4,"r":264,"p":"P.070"},"2_N.05":{"n":"Bukit Kayu Hitam","m":89.8,"r":265,"p":"P.006"},"10_N.01":{"n":"Sungai Air Tawar","m":90.1,"r":266,"p":"P.092"},"6_N.15":{"n":"Tanjung Lumpur","m":90.1,"r":267,"p":"P.083"},"10_N.37":{"n":"Bukit Lanjan","m":39.9,"r":268,"p":"P.106"},"5_N.08":{"n":"Bahau","m":39.9,"r":269,"p":"P.127"},"1_N.33":{"n":"Tenggaroh","m":90.2,"r":270,"p":"P.154"},"11_N.31":{"n":"Cukai","m":90.2,"r":271,"p":"P.040"},"4_N.18":{"n":"Ayer Molek","m":90.2,"r":272,"p":"P.137"},"8_N.04":{"n":"Kota Tampan","m":90.3,"r":273,"p":"P.055"},"12_N.22":{"n":"Tanjong Aru","m":90.5,"r":274,"p":"P.173"},"6_N.18":{"n":"Lepar","m":90.5,"r":275,"p":"P.084"},"5_N.21":{"n":"Bukit Kepayang","m":39.4,"r":276,"p":"P.130"},"1_N.46":{"n":"Perling","m":39.3,"r":277,"p":"P.161"},"10_N.31":{"n":"Subang Jaya","m":39.3,"r":278,"p":"P.104"},"5_N.36":{"n":"Repah","m":39.2,"r":279,"p":"P.133"},"12_N.24":{"n":"Tanjung Keramat","m":91,"r":280,"p":"P.173"},"6_N.37":{"n":"Guai","m":91,"r":281,"p":"P.090"},"7_N.36":{"n":"Pantai Jerejak","m":39,"r":282,"p":"P.052"},"1_N.41":{"n":"Puteri Wangsa","m":38.9,"r":283,"p":"P.158"},"4_N.02":{"n":"Tanjung Bidara","m":91.2,"r":284,"p":"P.134"},"12_N.32":{"n":"Klias","m":91.3,"r":285,"p":"P.177"},"6_N.19":{"n":"Panching","m":91.6,"r":286,"p":"P.084"},"8_N.17":{"n":"Pokok Assam","m":38.3,"r":287,"p":"P.060"},"2_N.27":{"n":"Pantai Merdeka","m":91.8,"r":288,"p":"P.015"},"7_N.04":{"n":"Permatang Berangan","m":91.8,"r":289,"p":"P.042"},"12_N.63":{"n":"Kunak","m":92,"r":290,"p":"P.188"},"5_N.06":{"n":"Palong","m":92,"r":291,"p":"P.127"},"12_N.16":{"n":"Karambunai","m":92.2,"r":292,"p":"P.171"},"2_N.09":{"n":"Bukit Lada","m":92.3,"r":293,"p":"P.008"},"5_N.24":{"n":"Seremban Jaya","m":37.7,"r":294,"p":"P.130"},"12_N.58":{"n":"Lamag","m":92.4,"r":295,"p":"P.187"},"4_N.28":{"n":"Sungai Rambai","m":92.5,"r":296,"p":"P.139"},"6_N.25":{"n":"Kuala Sentul","m":92.5,"r":297,"p":"P.086"},"1_N.37":{"n":"Johor Lama","m":92.6,"r":298,"p":"P.156"},"12_N.34":{"n":"Lumadan","m":92.6,"r":299,"p":"P.178"},"4_N.01":{"n":"Kuala Linggi","m":92.6,"r":300,"p":"P.134"},"12_N.23":{"n":"Petagas","m":92.7,"r":301,"p":"P.173"},"2_N.04":{"n":"Ayer Hitam","m":92.7,"r":302,"p":"P.005"},"12_N.29":{"n":"Pantai Manis","m":92.8,"r":303,"p":"P.175"},"3_N.26":{"n":"Bukit Panau","m":92.8,"r":304,"p":"P.027"},"6_N.27":{"n":"Jenderak","m":93,"r":305,"p":"P.087"},"8_N.03":{"n":"Kenering","m":93,"r":306,"p":"P.055"},"8_N.39":{"n":"Belanja","m":93,"r":307,"p":"P.069"},"4_N.03":{"n":"Ayer Limau","m":93.1,"r":308,"p":"P.134"},"12_N.62":{"n":"Silam","m":93.2,"r":309,"p":"P.188"},"8_N.07":{"n":"Batu Kurau","m":93.3,"r":310,"p":"P.056"},"9_N.02":{"n":"Beseri","m":93.3,"r":311,"p":"P.001"},"3_N.08":{"n":"Tanjong Mas","m":93.4,"r":312,"p":"P.021"},"12_N.59":{"n":"Sukau","m":93.6,"r":313,"p":"P.187"},"6_N.17":{"n":"Sungai Lembing","m":93.7,"r":314,"p":"P.084"},"9_N.14":{"n":"Simpang Empat","m":93.7,"r":315,"p":"P.003"},"12_N.27":{"n":"Limbahau","m":93.8,"r":316,"p":"P.175"},"3_N.01":{"n":"Pengkalan Kubor","m":93.8,"r":317,"p":"P.019"},"7_N.35":{"n":"Batu Uban","m":36.2,"r":318,"p":"P.052"},"3_N.02":{"n":"Kelaboran","m":93.9,"r":319,"p":"P.019"},"2_N.24":{"n":"Jeneri","m":94,"r":320,"p":"P.013"},"2_N.30":{"n":"Bayu","m":94,"r":321,"p":"P.016"},"6_N.03":{"n":"Padang Tengku","m":94.1,"r":322,"p":"P.079"},"1_N.18":{"n":"Sri Medan","m":94.2,"r":323,"p":"P.147"},"2_N.23":{"n":"Belantek","m":94.2,"r":324,"p":"P.013"},"8_N.11":{"n":"Gunong Semanggol","m":94.2,"r":325,"p":"P.058"},"12_N.42":{"n":"Melalap","m":94.3,"r":326,"p":"P.181"},"2_N.03":{"n":"Kota Siputeh","m":94.3,"r":327,"p":"P.005"},"2_N.10":{"n":"Bukit Pinang","m":94.3,"r":328,"p":"P.008"},"2_N.18":{"n":"Tokai","m":94.4,"r":329,"p":"P.011"},"5_N.22":{"n":"Rahang","m":35.3,"r":330,"p":"P.130"},"6_N.21":{"n":"Peramu Jaya","m":94.8,"r":331,"p":"P.085"},"6_N.42":{"n":"Tioman","m":94.8,"r":332,"p":"P.091"},"4_N.26":{"n":"Serkam","m":94.9,"r":333,"p":"P.139"},"10_N.30":{"n":"Kinrara","m":35,"r":334,"p":"P.104"},"1_N.12":{"n":"Bentayan","m":34.9,"r":335,"p":"P.145"},"2_N.31":{"n":"Kupang","m":95.2,"r":336,"p":"P.016"},"3_N.19":{"n":"Demit","m":95.2,"r":337,"p":"P.024"},"9_N.06":{"n":"Bintong","m":95.2,"r":338,"p":"P.002"},"9_N.10":{"n":"Kayang","m":95.2,"r":339,"p":"P.002"},"2_N.21":{"n":"Guar Chempedak","m":95.3,"r":340,"p":"P.012"},"6_N.28":{"n":"Kerdau","m":95.3,"r":341,"p":"P.087"},"12_N.10":{"n":"Usukan","m":95.5,"r":342,"p":"P.169"},"12_N.28":{"n":"Kawang","m":95.5,"r":343,"p":"P.175"},"9_N.15":{"n":"Sanglang","m":95.6,"r":344,"p":"P.003"},"3_N.39":{"n":"Mengkebang","m":95.7,"r":345,"p":"P.031"},"12_N.14":{"n":"Tamparuli","m":95.8,"r":346,"p":"P.170"},"12_N.60":{"n":"Tungku","m":95.8,"r":347,"p":"P.188"},"3_N.10":{"n":"Bunut Payong","m":95.8,"r":348,"p":"P.021"},"3_N.14":{"n":"Chetok","m":95.8,"r":349,"p":"P.023"},"5_N.29":{"n":"Chuah","m":34.2,"r":350,"p":"P.132"},"12_N.40":{"n":"Bingkor","m":95.9,"r":351,"p":"P.180"},"12_N.71":{"n":"Tanjung Batu","m":96,"r":352,"p":"P.191"},"11_N.32":{"n":"Air Putih","m":96.1,"r":353,"p":"P.040"},"3_N.03":{"n":"Pasir Pekan","m":96.1,"r":354,"p":"P.019"},"6_N.09":{"n":"Tahan","m":96.1,"r":355,"p":"P.081"},"7_N.01":{"n":"Penaga","m":96.1,"r":356,"p":"P.041"},"4_N.20":{"n":"Kota Laksamana","m":33.9,"r":357,"p":"P.138"},"11_N.12":{"n":"Bukit Tunggal","m":96.2,"r":358,"p":"P.035"},"6_N.22":{"n":"Bebar","m":96.2,"r":359,"p":"P.085"},"2_N.01":{"n":"Ayer Hangat","m":96.3,"r":360,"p":"P.004"},"12_N.31":{"n":"Membakut","m":96.4,"r":361,"p":"P.176"},"3_N.25":{"n":"Kok Lanas","m":96.4,"r":362,"p":"P.026"},"11_N.16":{"n":"Batu Buruk","m":96.5,"r":363,"p":"P.036"},"12_N.47":{"n":"Telupid","m":96.5,"r":364,"p":"P.183"},"11_N.20":{"n":"Pengkalan Berangan","m":96.6,"r":365,"p":"P.037"},"12_N.13":{"n":"Pantai Dalit","m":96.6,"r":366,"p":"P.170"},"3_N.07":{"n":"Panchor","m":96.6,"r":367,"p":"P.020"},"6_N.20":{"n":"Pulau Manis","m":96.6,"r":368,"p":"P.085"},"8_N.40":{"n":"Bota","m":96.6,"r":369,"p":"P.069"},"8_N.22":{"n":"Jalong","m":33.4,"r":370,"p":"P.062"},"11_N.27":{"n":"Sura","m":96.8,"r":371,"p":"P.039"},"11_N.28":{"n":"Paka","m":96.8,"r":372,"p":"P.039"},"2_N.20":{"n":"Sungai Limau","m":96.8,"r":373,"p":"P.012"},"11_N.03":{"n":"Jertih","m":96.9,"r":374,"p":"P.033"},"6_N.02":{"n":"Jelai","m":96.9,"r":375,"p":"P.078"},"6_N.41":{"n":"Muadzam Shah","m":96.9,"r":376,"p":"P.091"},"8_N.06":{"n":"Kubu Gajah","m":96.9,"r":377,"p":"P.056"},"12_N.06":{"n":"Bandau","m":97,"r":378,"p":"P.168"},"12_N.12":{"n":"Sulaman","m":97,"r":379,"p":"P.170"},"3_N.12":{"n":"Pengkalan Pasir","m":97.1,"r":380,"p":"P.022"},"3_N.34":{"n":"Temangan","m":97.1,"r":381,"p":"P.029"},"6_N.16":{"n":"Inderapura","m":97.3,"r":382,"p":"P.083"},"12_N.07":{"n":"Tandek","m":97.4,"r":383,"p":"P.168"},"5_N.16":{"n":"Seri Menanti","m":97.4,"r":384,"p":"P.129"},"12_N.45":{"n":"Sook","m":97.5,"r":385,"p":"P.182"},"12_N.65":{"n":"Senallang","m":97.6,"r":386,"p":"P.189"},"9_N.04":{"n":"Mata Ayer","m":97.6,"r":387,"p":"P.001"},"12_N.35":{"n":"Sindumin","m":97.7,"r":388,"p":"P.178"},"12_N.43":{"n":"Kemabong","m":97.7,"r":389,"p":"P.181"},"12_N.66":{"n":"Bugaya","m":97.7,"r":390,"p":"P.189"},"2_N.07":{"n":"Kuala Nerang","m":97.7,"r":391,"p":"P.007"},"3_N.05":{"n":"Kijang","m":97.7,"r":392,"p":"P.020"},"11_N.29":{"n":"Kemasik","m":97.8,"r":393,"p":"P.040"},"12_N.37":{"n":"Karanaan","m":97.8,"r":394,"p":"P.179"},"12_N.48":{"n":"Sugut","m":97.8,"r":395,"p":"P.183"},"3_N.21":{"n":"Pantai Irama","m":97.8,"r":396,"p":"P.025"},"11_N.10":{"n":"Buluh Gading","m":97.9,"r":397,"p":"P.035"},"12_N.33":{"n":"Kuala Penyu","m":98,"r":398,"p":"P.177"},"12_N.73":{"n":"Sebatik","m":98.1,"r":399,"p":"P.191"},"3_N.06":{"n":"Chempaka","m":98.1,"r":400,"p":"P.020"},"3_N.31":{"n":"Semerak","m":98.1,"r":401,"p":"P.028"},"10_N.47":{"n":"Pandamaran","m":31.9,"r":402,"p":"P.110"},"12_N.08":{"n":"Pintasan","m":98.2,"r":403,"p":"P.169"},"6_N.11":{"n":"Pulau Tawar","m":98.2,"r":404,"p":"P.081"},"6_N.40":{"n":"Bukit Ibam","m":98.2,"r":405,"p":"P.091"},"11_N.09":{"n":"Tepuh","m":98.3,"r":406,"p":"P.035"},"11_N.17":{"n":"Alur Limbat","m":98.3,"r":407,"p":"P.037"},"11_N.26":{"n":"Rantau Abang","m":98.3,"r":408,"p":"P.039"},"3_N.17":{"n":"Salor","m":98.3,"r":409,"p":"P.024"},"3_N.33":{"n":"Pulai Chondong","m":98.3,"r":410,"p":"P.029"},"3_N.35":{"n":"Kemuning","m":98.3,"r":411,"p":"P.029"},"1_N.38":{"n":"Penawar","m":98.4,"r":412,"p":"P.157"},"11_N.11":{"n":"Seberang Takir","m":98.4,"r":413,"p":"P.035"},"12_N.05":{"n":"Matunggong","m":98.4,"r":414,"p":"P.168"},"9_N.13":{"n":"Guar Sanji","m":98.4,"r":415,"p":"P.003"},"1_N.48":{"n":"Skudai","m":31.5,"r":416,"p":"P.162"},"12_N.49":{"n":"Labuk","m":98.5,"r":417,"p":"P.183"},"3_N.27":{"n":"Gual Ipoh","m":98.5,"r":418,"p":"P.027"},"3_N.28":{"n":"Kemahang","m":98.5,"r":419,"p":"P.027"},"3_N.43":{"n":"Nenggiri","m":98.5,"r":420,"p":"P.032"},"3_N.16":{"n":"Apam Putra","m":98.6,"r":421,"p":"P.023"},"3_N.23":{"n":"Melor","m":98.6,"r":422,"p":"P.026"},"12_N.03":{"n":"Pitas","m":98.7,"r":423,"p":"P.167"},"3_N.15":{"n":"Gual Periok","m":98.7,"r":424,"p":"P.023"},"12_N.01":{"n":"Banggi","m":98.8,"r":425,"p":"P.167"},"12_N.30":{"n":"Bongawan","m":98.8,"r":426,"p":"P.176"},"12_N.36":{"n":"Kundasang","m":98.8,"r":427,"p":"P.179"},"12_N.44":{"n":"Tulid","m":98.8,"r":428,"p":"P.182"},"12_N.57":{"n":"Kuamut","m":98.8,"r":429,"p":"P.187"},"3_N.11":{"n":"Tendong","m":98.8,"r":430,"p":"P.022"},"8_N.50":{"n":"Kampong Gajah","m":98.8,"r":431,"p":"P.073"},"12_N.02":{"n":"Bengkoka","m":98.9,"r":432,"p":"P.167"},"3_N.18":{"n":"Pasir Tumboh","m":98.9,"r":433,"p":"P.024"},"3_N.30":{"n":"Limbongan","m":98.9,"r":434,"p":"P.028"},"11_N.30":{"n":"Kijal","m":99,"r":435,"p":"P.040"},"12_N.09":{"n":"Tempasuk","m":99,"r":436,"p":"P.169"},"12_N.38":{"n":"Paginatan","m":99,"r":437,"p":"P.179"},"3_N.24":{"n":"Kadok","m":99,"r":438,"p":"P.026"},"6_N.29":{"n":"Jengka","m":99,"r":439,"p":"P.087"},"11_N.01":{"n":"Kuala Besut","m":99.1,"r":440,"p":"P.033"},"11_N.23":{"n":"Kuala Berang","m":99.1,"r":441,"p":"P.038"},"12_N.11":{"n":"Kadamaian","m":99.1,"r":442,"p":"P.169"},"3_N.29":{"n":"Selising","m":99.1,"r":443,"p":"P.028"},"3_N.37":{"n":"Air Lanas","m":99.1,"r":444,"p":"P.030"},"1_N.36":{"n":"Sedili","m":99.2,"r":445,"p":"P.156"},"11_N.02":{"n":"Kota Putera","m":99.2,"r":446,"p":"P.033"},"11_N.04":{"n":"Hulu Besut","m":99.2,"r":447,"p":"P.033"},"12_N.39":{"n":"Tambunan","m":99.2,"r":448,"p":"P.180"},"3_N.20":{"n":"Tawang","m":99.2,"r":449,"p":"P.025"},"11_N.13":{"n":"Wakaf Mempelam","m":99.3,"r":450,"p":"P.036"},"12_N.15":{"n":"Kiulu","m":99.3,"r":451,"p":"P.170"},"3_N.44":{"n":"Paloh","m":99.3,"r":452,"p":"P.032"},"6_N.26":{"n":"Chenor","m":99.3,"r":453,"p":"P.086"},"5_N.23":{"n":"Mambau","m":30.6,"r":454,"p":"P.130"},"11_N.24":{"n":"Ajil","m":99.4,"r":455,"p":"P.038"},"12_N.64":{"n":"Sulabayan","m":99.4,"r":456,"p":"P.189"},"3_N.32":{"n":"Gaal","m":99.4,"r":457,"p":"P.028"},"11_N.05":{"n":"Jabi","m":99.5,"r":458,"p":"P.034"},"11_N.25":{"n":"Bukit Besi","m":99.5,"r":459,"p":"P.039"},"3_N.22":{"n":"Jelawat","m":99.5,"r":460,"p":"P.025"},"7_N.18":{"n":"Bukit Tambun","m":30.5,"r":461,"p":"P.046"},"7_N.19":{"n":"Jawi","m":30.5,"r":462,"p":"P.047"},"11_N.08":{"n":"Batu Rakit","m":99.6,"r":463,"p":"P.034"},"11_N.18":{"n":"Bukit Payung","m":99.6,"r":464,"p":"P.037"},"12_N.46":{"n":"Nabawan","m":99.6,"r":465,"p":"P.182"},"3_N.36":{"n":"Bukit Bunga","m":99.6,"r":466,"p":"P.030"},"3_N.42":{"n":"Dabong","m":99.6,"r":467,"p":"P.031"},"6_N.23":{"n":"Chini","m":99.6,"r":468,"p":"P.085"},"11_N.06":{"n":"Permaisuri","m":99.7,"r":469,"p":"P.034"},"11_N.07":{"n":"Langkap","m":99.7,"r":470,"p":"P.034"},"11_N.19":{"n":"Ru Rendang","m":99.7,"r":471,"p":"P.037"},"3_N.13":{"n":"Meranti","m":99.7,"r":472,"p":"P.022"},"3_N.38":{"n":"Kuala Balah","m":99.7,"r":473,"p":"P.030"},"3_N.41":{"n":"Manek Urai","m":99.7,"r":474,"p":"P.031"},"9_N.05":{"n":"Santan","m":99.7,"r":475,"p":"P.001"},"11_N.21":{"n":"Telemung","m":99.8,"r":476,"p":"P.038"},"11_N.22":{"n":"Manir","m":99.9,"r":477,"p":"P.038"},"10_N.45":{"n":"Bandar Baru Klang","m":28.9,"r":478,"p":"P.110"},"10_N.34":{"n":"Bukit Gasing","m":27.6,"r":479,"p":"P.105"},"10_N.52":{"n":"Banting","m":27.6,"r":480,"p":"P.112"},"10_N.35":{"n":"Kampung Tunku","m":26.5,"r":481,"p":"P.106"},"10_N.48":{"n":"Sentosa","m":26,"r":482,"p":"P.111"},"7_N.16":{"n":"Perai","m":25.7,"r":483,"p":"P.046"},"8_N.38":{"n":"Astaka","m":25.3,"r":484,"p":"P.068"},"10_N.28":{"n":"Seri Kembangan","m":25.2,"r":485,"p":"P.103"},"8_N.55":{"n":"Pasir Bedamar","m":23.1,"r":486,"p":"P.076"},"8_N.25":{"n":"Canning","m":22.7,"r":487,"p":"P.064"},"8_N.37":{"n":"Pantai Remis","m":22.7,"r":488,"p":"P.068"},"10_N.36":{"n":"Bandar Utama","m":21.8,"r":489,"p":"P.106"},"8_N.42":{"n":"Keranji","m":20.8,"r":490,"p":"P.070"},"4_N.22":{"n":"Bandar Hilir","m":18.1,"r":491,"p":"P.138"},"8_N.27":{"n":"Pasir Pinji","m":13.3,"r":492,"p":"P.064"},"5_N.11":{"n":"Lobak","m":13.1,"r":493,"p":"P.128"}}}; if (typeof module === 'object' && module.exports) { module.exports = d; } r.MyPolitikBersatuData = d; })(typeof globalThis !== 'undefined' ? globalThis : this);
/* js/bersatu.js */
;/* ==========================================================================
   Nusa Politik — js/bersatu.js   (v13.89)
   Parti Pribumi Bersatu Malaysia (BERSATU), komponen Perikatan Nasional (PN), MOD PENUH menggunakan enjin UMNO (seperti PAS / Amanah),
   mockup BERSATU (dipersetujui: tanpa Pengerusi, Srikandi Muda dimasukkan). Struktur ikut Perlembagaan BERSATU (fail pengguna):
     - Fasal 7: Ahli Biasa (Pribumi) dan Ahli Bersekutu (bukan Pribumi); Fasal 7.5: hanya Ahli Biasa boleh mengundi dan bertanding.
     - Fasal 10.2: keahlian terhenti serta-merta jika menyertai parti lain atau bertanding sebagai calon Bebas (js/lompat.js, js/pru.js).
     - Fasal 11: Pusat (Perhimpunan Agung / MPT) -> Badan Pimpinan Negeri -> Bahagian (kawasan Parlimen) -> Cawangan (daerah mengundi).
     - Fasal 13.2-13.3: MPT: Presiden, Timbalan Presiden, 5 Naib Presiden (3 dipilih + Ketua Srikandi + Ketua Armada), 20 Ahli MPT dipilih,
       6 wakil sayap, <= 7 dilantik Presiden. Dipilih di Persidangan Bahagian setiap 3 tahun (Fasal 18.5.1). Fasal 13.8: Presiden maksimum 3 penggal.
     - Fasal 13.6: calon Presiden / Timbalan Presiden: ahli >= 3 tahun dan pernah Ahli MPT atau Ketua Bahagian.
     - Fasal 17.4: Ketua dan Timbalan Ketua Badan Pimpinan Negeri dilantik Presiden (enjin: lantikan Pengerusi Badan Perhubungan).
     - Fasal 19.2, 20.5.2: Ketua, Timbalan, Naib Ketua dan 10 AJK Bahagian dipilih oleh ahli di Persidangan Cawangan (js/struktur.js: pemilih 'ahli').
     - Fasal 22: Armada (lelaki 35 tahun ke bawah), Srikandi (semua ahli wanita); Srikandi Muda (pindaan 2021; ANDAIAN wanita 35 tahun ke bawah).
     - Fasal 23: Lembaga Disiplin dan Lembaga Rayuan (rujukan disiplin dipetakan dalam js/parti.js).
   ANDAIAN: takwim Cawangan 6, Bahagian 8, Perhimpunan Agung 11; kitaran 3 tahun bermula 2027 (pemilihan terakhir 2024); Jawatankuasa
   Cawangan (2 tahun, Fasal 21.2) dipermudahkan kepada kitaran yang sama. Kuota BERSATU dalam PN 60 Parlimen dan 150 DUN; meter Kesepaduan PN.
   State: p.bersatu = { pusat:{kod:sokongan}, jelajahBulan, kesepaduan, rundingBulan, penggalPresiden, presidenTahun }
   SEMUA ANGKA BERTANDA ANDAIAN IALAH ANDAIAN PERMAINAN. Permainan simulasi; bukan laman rasmi parti.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikBersatu = api;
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
  function DATA() { return modul('MyPolitikBersatuData', 'bersatu-data.js') || { parlimen: {}, dun: {} }; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(t, b) { return (parseInt(t, 10) || 0) * 12 + (parseInt(b, 10) || 1); }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  var CONFIG = {
    KUOTA_PARLIMEN: 60, KUOTA_DUN: 150,                                     // ANDAIAN: kuota BERSATU dalam PN
    TAHUN_MULA: 2027, KITARAN_TAHUN: 3, BULAN_PUSAT: 11,                   // Fasal 13.3, 19.2; ANDAIAN tahun mula dan bulan
    WAKIL_PUSAT: 80,                                                        // ANDAIAN: MPT, Pengerusi Tetap dan 20 wakil sayap (Fasal 12.4.1, 12.4.2, 12.4.5)
    PUSAT: { sendiri: 60, lain: [30, 45], bonusSkala: 0.3, jelajahAP: 2, jelajahMYR: 1500, jelajahNaik: 8 },
    MPT: { kerusi: 20, naib: 3 },                                           // Fasal 13.3
    PRESIDEN_PENGGAL: 3,                                                    // Fasal 13.8
    SYARAT_PRESIDEN: { tahun: 3, jawatan: ['ahli_mkt', 'naib_presiden', 'timbalan_presiden', 'presiden', 'ketua_bahagian'] },   // Fasal 13.6
    PN: { awal: 55, susut: 1, ap: 2, myr: 1000, naik: 6, ofset: 3, rendah: 30, tigaPenjuru: -4, calon: 0.1 },   // ANDAIAN: Kesepaduan PN
    /* ANDAIAN: peratus kerusi DUN PN asas setiap negeri (sama seperti js/pas.js). */
    DUN_ASAS: { '9': 0.93, '2': 0.92, '3': 0.95, '11': 0.99, '7': 0.28, '8': 0.44, '6': 0.4, '10': 0.39, '5': 0.14, '4': 0.07, '1': 0.05, '12': 0.05 },
    KERAJAAN_NEGERI: ['Perlis', 'Kedah', 'Kelantan', 'Terengganu'],
    RAKAN: [
      { kod: 'PAS', nama: 'PAS', penuh: 'Parti Islam Se-Malaysia', logo: 'assets/images/logo-pas.svg' },
      { kod: 'GERAKAN', nama: 'Gerakan', penuh: 'Parti Gerakan Rakyat Malaysia', logo: 'assets/images/logo-gerakan.png' },
      { kod: 'MIPP', nama: 'MIPP', penuh: 'Parti Rakyat India Malaysia', logo: 'assets/images/logo-mipp.jpg' },
      { kod: 'WAWASAN', nama: 'Wawasan', penuh: 'Parti Wawasan', logo: 'assets/images/logo-wawasan.jpg' }
    ]
  };

  function adalah(p) { return !!(p && p.parti === 'BERSATU'); }
  function bersekutu(p) { return adalah(p) && p.keahlianJenis === 'bersekutu'; }
  function st(p) {
    var m = p && p.bersatu && typeof p.bersatu === 'object' ? p.bersatu : {};
    if (!m.pusat || typeof m.pusat !== 'object') { m.pusat = {}; }
    if (typeof m.kesepaduan !== 'number') { m.kesepaduan = CONFIG.PN.awal; }
    return m;
  }
  function simpan(p, m, kesan, log) { return S().applyEffects(kesan || {}, { kiraTindakan: !!(log && log.kira), patch: { bersatu: m }, log: log && log.nama ? { tindakan: log.tindakan || 'bersatu', nama: log.nama, peringkat: log.peringkat || 'ahli' } : undefined }); }
  function kodPL(p) { var k = p && p.kod && p.kod.parlimen; return k ? 'P.' + String(parseInt(k, 10)).padStart(3, '0') : null; }
  function idxP(p) { return idx(p.tahun, p.bulan); }

  /* ---------- Bahagian & kuota PN (antara muka sama seperti PAS / Amanah untuk js/pru.js) ---------- */
  function kawasan(p) {
    var d = DATA(), kp = kodPL(p), pl = kp ? d.parlimen[kp] : null, dn = null;
    if (pl && p.kod && p.kod.dun && parseInt(p.kod.dun, 10) > 0) { var kd = pl.ng + '_N.' + String(parseInt(p.kod.dun, 10)).padStart(2, '0'); dn = d.dun[kd] ? Object.assign({ kod: kd }, d.dun[kd]) : null; }
    return { parlimen: pl ? Object.assign({ kod: kp }, pl) : null, dun: dn,
      kuotaPL: !!(pl && pl.r <= CONFIG.KUOTA_PARLIMEN), kuotaDUN: !!(dn && dn.r <= CONFIG.KUOTA_DUN), bilBahagian: Object.keys(d.parlimen).length };
  }
  function sebabKuota(p, jenis) {
    return jenis === 'PARLIMEN' ? 'Kerusi Parlimen anda di luar kuota BERSATU dalam PN (kuota ' + CONFIG.KUOTA_PARLIMEN + ' kerusi; kerusi ini untuk rakan PN)'
      : 'Kerusi DUN anda di luar kuota BERSATU dalam PN (kuota ' + CONFIG.KUOTA_DUN + ' kerusi; kerusi ini untuk rakan PN)';
  }
  function kesepaduan(p) { return st(p).kesepaduan; }
  /** Ofset kekuatan kerusi PRU (ANDAIAN): BERSATU kuat di kawasan Melayu bercampur; Kesepaduan PN menentukan sokongan pengundi PAS; bawah 30 = pertembungan 3 penjuru dengan PAS. */
  function ofset(p, jenis) {
    var k = kawasan(p), m = jenis === 'DUN' ? (k.dun && k.dun.m) : (k.parlimen && k.parlimen.m); if (!m) { return 0; }
    var asas = m < 45 ? -3 : m < 80 ? 1 : -2, n = kesepaduan(p), C = CONFIG.PN;
    return Math.round((asas + (n - 50) / 50 * C.ofset + (n < C.rendah ? C.tigaPenjuru : 0)) * 10) / 10;
  }
  function lawan(p, jenis) { var k = kawasan(p), m = jenis === 'DUN' ? (k.dun && k.dun.m) : (k.parlimen && k.parlimen.m); return kesepaduan(p) < CONFIG.PN.rendah ? ['UMNO', 'PAS'] : m >= 60 ? ['UMNO', 'Amanah'] : ['PKR', 'UMNO']; }
  function kerajaanNegeriAwal(nama) { return CONFIG.KERAJAAN_NEGERI.some(function (n) { return n.toLowerCase() === String(nama || '').toLowerCase(); }); }

  /* ---------- Kitaran 3 tahun (Fasal 13.3, 19.2) ---------- */
  function adalahTahunPemilihan(p, tahun) { var t = parseInt(tahun, 10); return t >= CONFIG.TAHUN_MULA && (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN === 0; }
  function tahunSeterusnya(p, tahun) { var t = parseInt(tahun, 10); if (t <= CONFIG.TAHUN_MULA) { return CONFIG.TAHUN_MULA; } var b = (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN; return b === 0 ? t : t + CONFIG.KITARAN_TAHUN - b; }
  function tahunLepas(p, tahun) { var t = parseInt(tahun, 10); return t < CONFIG.TAHUN_MULA ? null : t - ((t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN); }

  /* ---------- Persidangan Bahagian memilih MPT (Fasal 18.5.1); wakil Perhimpunan Agung (Fasal 12.4.3) ---------- */
  function sokonganBahagian(p) {
    var d = DATA(), m = st(p), own = kodPL(p), out = {};
    Object.keys(d.parlimen).forEach(function (k) {
      var v = m.pusat[k];
      if (typeof v !== 'number') { var c = CONFIG.PUSAT.lain; v = k === own ? CONFIG.PUSAT.sendiri : c[0] + (hash(String(p.id) + '|bersatu|' + k) % (c[1] - c[0] + 1)); }
      out[k] = v;
    });
    return out;
  }
  function perwakilan(kod) { var x = DATA().parlimen[kod]; return x && x.w ? x.w : 0; }
  function ringkasPusat(p) {
    var sb = sokonganBahagian(p), d = DATA(), ks = Object.keys(sb), jum = 0, condong = 0, pengundi = 0;
    ks.forEach(function (k) { var w = perwakilan(k); pengundi += w; jum += sb[k] * w; if (sb[k] >= 50) { condong++; } });
    var purata = pengundi ? jum / pengundi : 0;
    return { purata: Math.round(purata * 10) / 10, condong: condong, bilBahagian: ks.length, wakilBahagian: pengundi, pengundi: pengundi + CONFIG.WAKIL_PUSAT,
      sokongUndi: Math.round((pengundi + CONFIG.WAKIL_PUSAT) * purata / 100),
      senarai: ks.map(function (k) { return { kod: k, nama: d.parlimen[k].n, neg: d.parlimen[k].neg, sokongan: Math.round(sb[k]), wakil: perwakilan(k) }; }).sort(function (a, b) { return a.sokongan - b.sokongan || a.nama.localeCompare(b.nama); }) };
  }
  function bonusPusat(p) { if (!adalah(p)) { return 0; } return Math.round((ringkasPusat(p).purata - 40) * CONFIG.PUSAT.bonusSkala * 10) / 10; }
  function statusJelajah(p) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk BERSATU.' }; }
    if (bersekutu(p)) { return { boleh: false, sebab: 'Ahli Bersekutu tidak boleh bertanding jawatan parti (Perlembagaan BERSATU, Fasal 7.5).' }; }
    var J0 = J(); if (!J0 || J0.pangkatTertinggi(p) < 6) { return { boleh: false, sebab: 'Perlu Naib Ketua Bahagian atau lebih untuk berkempen di peringkat Pusat.' }; }
    var m = st(p); if (m.jelajahBulan === idxP(p)) { return { boleh: false, sebab: 'Jelajah Bahagian sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < CONFIG.PUSAT.jelajahAP) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    if ((Number(p.myr) || 0) < CONFIG.PUSAT.jelajahMYR) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function jelajah(kod) {
    var p = S().loadPlayer(), s0 = statusJelajah(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var d = DATA(); if (!d.parlimen[kod]) { return { ok: false, ralat: 'Bahagian tidak sah.' }; }
    var m = st(p), sb = sokonganBahagian(p), baru = clamp(sb[kod] + CONFIG.PUSAT.jelajahNaik, 0, 100);
    m.pusat[kod] = baru; m.jelajahBulan = idxP(p);
    var r = simpan(p, m, { ap: -CONFIG.PUSAT.jelajahAP, myr: -CONFIG.PUSAT.jelajahMYR }, { kira: true, tindakan: 'bersatu_jelajah', nama: 'Jelajah Bahagian ' + d.parlimen[kod].n });
    return r.ok ? { ok: true, mesej: 'Jelajah Bahagian ' + d.parlimen[kod].n + ': sokongan Persidangan Bahagian ' + Math.round(sb[kod]) + '% → ' + Math.round(baru) + '%.' } : { ok: false, ralat: r.ralat };
  }
  /** Bilangan kerusi enjin bagi jawatan pusat BERSATU: Ahli MPT 20, Naib Presiden 3 (Fasal 13.3). */
  function kerusiJawatan(p, d) { if (!adalah(p) || !d) { return null; } return d.kod === 'ahli_mkt' ? CONFIG.MPT.kerusi : d.kod === 'naib_presiden' ? CONFIG.MPT.naib : null; }

  /* ---------- Syarat calon (Fasal 7.5, 13.6, 13.8) ---------- */
  function tahunKeahlian(p) { var k = p && p.keahlian; if (!k) { return 99; } return ((parseInt(p.tahun, 10) * 12 + (parseInt(p.bulan, 10) || 1)) - ((parseInt(k.sejakTahun, 10) || p.tahun) * 12 + (parseInt(k.sejakBulan, 10) || 1))) / 12; }
  function pegangKod(p, kod) { var J0 = J(); return !!(J0 && J0.getJawatan && J0.getJawatan(p).some(function (j) { return j.kod === kod; })); }
  function pernahLayakPresiden(p) { var m = st(p); return !!m.pernahMPT || CONFIG.SYARAT_PRESIDEN.jawatan.some(function (k) { return pegangKod(p, k); }); }
  function penggalPresiden(p) { return Number(st(p).penggalPresiden) || 0; }
  function sekatanJawatan(p, d) {
    if (!adalah(p) || !d) { return null; }
    if (bersekutu(p)) { return 'Ahli Bersekutu tidak boleh bertanding jawatan parti; hanya Ahli Biasa (Pribumi) berhak mengundi dan bertanding (Perlembagaan BERSATU, Fasal 7.5).'; }
    if (d.kod === 'presiden' || d.kod === 'timbalan_presiden') {
      if (tahunKeahlian(p) < CONFIG.SYARAT_PRESIDEN.tahun) { return 'Calon Presiden / Timbalan Presiden mesti menjadi ahli sekurang-kurangnya ' + CONFIG.SYARAT_PRESIDEN.tahun + ' tahun.'; }   // Fasal 13.6
      if (!pernahLayakPresiden(p)) { return 'Calon Presiden / Timbalan Presiden mesti pernah memegang jawatan Ahli MPT atau Ketua Bahagian selama satu penggal.'; }
      if (d.kod === 'presiden' && penggalPresiden(p) >= CONFIG.PRESIDEN_PENGGAL && !tiadaHad(p)) { return 'Presiden tidak boleh memegang jawatan melebihi 3 penggal.'; }
    }
    return null;
  }
  /** Pelarasan peluang dicalonkan PRU (js/pru.js): Kesepaduan PN. */
  function adjCalon(p) { return adalah(p) ? Math.round((kesepaduan(p) - 50) / 50 * CONFIG.PN.calon * 1000) / 1000 : 0; }

  /* ---------- Kesepaduan PN (ANDAIAN) ---------- */
  function statusRunding(p) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk BERSATU.' }; }
    var m = st(p); if (m.rundingBulan === idxP(p)) { return { boleh: false, sebab: 'Sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < CONFIG.PN.ap) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    if ((Number(p.myr) || 0) < CONFIG.PN.myr) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function runding() {
    var p = S().loadPlayer(), s0 = statusRunding(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var m = st(p), a = m.kesepaduan, C = CONFIG.PN; m.kesepaduan = clamp(a + C.naik, 0, 100); m.rundingBulan = idxP(p);
    var r = simpan(p, m, { ap: -C.ap, myr: -C.myr }, { kira: true, tindakan: 'bersatu_pn', nama: 'Rundingan kerusi bersama PAS' });
    return r.ok ? { ok: true, mesej: 'Rundingan agihan kerusi bersama PAS berjalan lancar. Kesepaduan PN ' + Math.round(a) + ' → ' + Math.round(m.kesepaduan) + '.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- Anggaran kerusi PN (js/paparan.js anggarKerusi, js/pru.js janaNasional) ---------- */
  function kerusiParlimen(pop, rng) {
    var J0 = 222, parti = clamp(Math.round(J0 * (0.09 + (pop - 30) / 40 * 0.2) + (rng() * 10 - 5)), 10, 90);
    return { parti: parti, rakan: Math.min(J0 - parti, Math.round(J0 * (0.12 + rng() * 0.06))) };
  }
  function kadarDUN(kodNegeri, pop, rng) {
    var a = CONFIG.DUN_ASAS[String(kodNegeri)]; if (a == null) { a = 0.2; }
    return clamp(a + ((Number(pop) || 45) - 45) / 100 + (rng() * 0.1 - 0.05), 0.02, 0.98);
  }

  /* ---------- Bulanan ---------- */
  function prosesBulan() { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !adalah(pI)) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !adalah(p)) { return { peristiwa: ev }; }
    var m = st(p), own = kodPL(p), C = CONFIG.PN, Y = parseInt(p.tahun, 10);
    Object.keys(m.pusat).forEach(function (k) { var asal = k === own ? CONFIG.PUSAT.sendiri : 40; m.pusat[k] = Math.round((m.pusat[k] + (asal - m.pusat[k]) * 0.02) * 10) / 10; });
    var a = m.kesepaduan;
    if (a > C.awal) { m.kesepaduan = Math.max(C.awal, a - C.susut); } else if (a < C.awal) { m.kesepaduan = Math.min(C.awal, a + C.susut); }
    if (a >= C.rendah && m.kesepaduan < C.rendah) { ev.push({ jenis: 'bersatu', mesej: 'Kesepaduan PN merosot: PAS mungkin bertanding menentang BERSATU (3 penjuru) di kerusi anda.' }); }
    if (pegangKod(p, 'ahli_mkt') || pegangKod(p, 'ketua_bahagian') || pegangKod(p, 'naib_presiden') || pegangKod(p, 'timbalan_presiden')) { m.pernahMPT = true; }
    var tl = tahunLepas(p, Y);
    if (pegangKod(p, 'presiden') && tl && m.presidenTahun !== tl) { m.presidenTahun = tl; m.penggalPresiden = penggalPresiden({ bersatu: m }) + 1; }   // Fasal 13.8
    simpan(p, m, {});
    return { peristiwa: ev };
  }

  return { CONFIG: CONFIG, adalah: adalah, bersekutu: bersekutu, kawasan: kawasan, sebabKuota: sebabKuota, ofset: ofset, lawan: lawan, kerajaanNegeriAwal: kerajaanNegeriAwal,
    adalahTahunPemilihan: adalahTahunPemilihan, tahunLepas: tahunLepas, tahunSeterusnya: tahunSeterusnya,
    sokonganBahagian: sokonganBahagian, perwakilan: perwakilan, ringkasPusat: ringkasPusat, bonusPusat: bonusPusat, statusJelajah: statusJelajah, jelajah: jelajah,
    lantikanSemasa: function () { return null; }, kerusiParlimen: kerusiParlimen, kadarDUN: kadarDUN, prosesBulan: prosesBulan, kerusiJawatan: kerusiJawatan,
    tahunKeahlian: tahunKeahlian, adjCalon: adjCalon, sekatanJawatan: sekatanJawatan, penggalPresiden: penggalPresiden, pernahLayakPresiden: pernahLayakPresiden,
    kesepaduan: kesepaduan, statusRunding: statusRunding, runding: runding };
});
/* js/bersatu-ui.js */
;/* ==========================================================================
   Nusa Politik — js/bersatu-ui.js   (v13.89)
   Kad "🔴 BERSATU: Parti & Perhimpunan Agung" di tab Profil (logik dalam js/bersatu.js). Gaya kongsi .pkr-* daripada js/amanah-ui.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikBersatu, S = W.MyPolitikSave;
  if (!M || !S) { return; }
  var esc = W.NusaAsas.esc;
  function rm(n) { return 'RM ' + Number(n || 0).toLocaleString('en'); }
  function U() { return W.NusaUI || {}; }
  var kv = W.NusaAsas.kv;
  function meter(label, n, nilai) {
    var w = Math.max(0, Math.min(100, Math.round(n))), warna = w >= 50 ? 'var(--success)' : w >= 35 ? 'var(--warning)' : 'var(--danger)';
    return '<div class="loy__row"><div class="loy__label"><span>' + esc(label) + '</span><b>' + esc(nilai) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + w + '"><div class="progress__bar" style="width:' + w + '%;background:' + warna + '"></div></div></div>';
  }
  function butang(aksi, label, st0, extra) { return '<button type="button" class="btn btn--sm btn--ghost" data-bst="' + aksi + '"' + (extra || '') + (st0.boleh ? '' : ' disabled') + '>' + label + '</button>'; }
  function sebab(st0) { return st0.boleh ? '' : '<p class="note" style="margin:4px 0 0">' + esc(st0.sebab) + '</p>'; }
  var pilihB = null;
  function kad(p) {
    try {
      if (!M.adalah(p)) { return ''; }
      var k = M.kawasan(p), C = M.CONFIG, h = '<section class="card bst-kad"><h2 class="card__title" style="margin:0 0 4px">🔴 BERSATU: Parti &amp; Perhimpunan Agung</h2>';
      h += kv('Keahlian', M.bersekutu(p) ? '🤝 Ahli Bersekutu (tidak boleh mengundi atau bertanding jawatan parti)' : '👤 Ahli Biasa (boleh mengundi dan bertanding)');
      h += '<h3 class="pkr-h">Perikatan Nasional</h3><div class="pkr-rakan"><span class="pkr-chip pkr-chip--anda" style="border-color:#D71920"><img src="assets/images/logo-bersatu.png" alt="">BERSATU</span>' +
        C.RAKAN.map(function (r) { return '<span class="pkr-chip" title="' + esc(r.penuh) + '"><img src="' + esc(r.logo) + '" alt="">' + esc(r.nama) + '</span>'; }).join('') + '</div>' +
        '<p class="note">Rakan PN dimainkan sebagai NPC. PN bermula sebagai pembangkang persekutuan. Kerajaan negeri PN: ' + esc(C.KERAJAAN_NEGERI.join(', ')) + '.</p>';
      var TGk = W.MyPolitikTukarGabungan, tk = TGk && TGk.teksKerusi ? TGk.teksKerusi(p) : null;   // v17.33 (baris 450)
      h += '<h3 class="pkr-h">' + (tk ? 'Bahagian' : 'Bahagian &amp; kuota PN') + '</h3>';
      if (k.parlimen) {
        h += kv('Bahagian ' + esc(k.parlimen.n), 'Pengundi Bumiputera ' + k.parlimen.m + '% · kedudukan ' + k.parlimen.r + '/' + k.bilBahagian) +
          kv('Kerusi Parlimen', tk ? tk : k.kuotaPL ? '✅ dalam kuota BERSATU (' + C.KUOTA_PARLIMEN + ')' : '⛔ untuk rakan PN (kuota BERSATU ' + C.KUOTA_PARLIMEN + ')') +
          kv('Kerusi DUN', k.dun ? esc(k.dun.n) + ' · ' + (tk ? tk : k.kuotaDUN ? '✅ dalam kuota (' + C.KUOTA_DUN + ')' : '⛔ untuk rakan PN (kuota ' + C.KUOTA_DUN + ')') : 'Tiada DUN');
      }
      h += kv('Pemilihan parti', M.adalahTahunPemilihan(p, p.tahun) ? '🗳️ Tahun ini (' + p.tahun + ')' : 'Seterusnya ' + M.tahunSeterusnya(p, p.tahun) + ' (setiap 3 tahun)');
      // Kesepaduan PN
      var ks = M.kesepaduan(p), sr = M.statusRunding(p), PN = C.PN;
      h += '<h3 class="pkr-h">🤝 Kesepaduan PN</h3>' + meter('Kesepaduan PN', ks, Math.round(ks) + ' / 100') +
        '<p class="note">Kerjasama BERSATU dan PAS dalam agihan kerusi dan kempen bersama: kesan undi kerusi ±' + PN.ofset + '; bawah ' + PN.rendah + ' PAS bertanding menentang BERSATU (3 penjuru, ' + PN.tigaPenjuru + '). Juga menjejaskan peluang dicalonkan. Susut ' + PN.susut + ' sebulan ke arah ' + PN.awal + '.</p>' +
        butang('runding', '🤝 Rundingan kerusi bersama PAS (' + PN.ap + ' AP, ' + rm(PN.myr) + ', +' + PN.naik + ')', sr) + sebab(sr);
      // Persidangan Bahagian -> MPT
      var r = M.ringkasPusat(p), sj = M.statusJelajah(p);
      h += '<h3 class="pkr-h">Persidangan Bahagian: pemilihan MPT</h3><p class="note">Presiden, Timbalan Presiden, 3 Naib Presiden dan 20 Ahli Majlis Pimpinan Tertinggi dipilih dalam Persidangan Bahagian setiap 3 tahun; setiap Bahagian menghantar sehingga 7 wakil ke Perhimpunan Agung (Perlembagaan BERSATU, Fasal 12.4.3, 13.3, 18.5). Jelajah: +' + C.PUSAT.jelajahNaik + '% di satu Bahagian pilihan, sekali sebulan.</p>' +
        meter('Sokongan Persidangan Bahagian', r.purata, r.sokongUndi + ' / ' + r.pengundi) + kv('Bahagian condong kepada anda', r.condong + ' / ' + r.bilBahagian);
      if (!pilihB || !r.senarai.some(function (x) { return x.kod === pilihB; })) { pilihB = r.senarai[0] && r.senarai[0].kod; }
      h += '<label class="note" for="bst-b">Bahagian untuk dijelajah</label><select id="bst-b" class="select" style="width:100%;margin:4px 0 6px" data-bst-b>' +
        r.senarai.map(function (x) { return '<option value="' + esc(x.kod) + '"' + (x.kod === pilihB ? ' selected' : '') + '>' + esc(x.nama) + ' (' + esc(x.neg) + ') · ' + x.sokongan + '%</option>'; }).join('') + '</select>' +
        butang('jelajah', '🚗 Jelajah Bahagian (' + C.PUSAT.jelajahAP + ' AP, ' + rm(C.PUSAT.jelajahMYR) + ', +' + C.PUSAT.jelajahNaik + '%)', sj) + sebab(sj);
      // Syarat Presiden
      var th = Math.floor(M.tahunKeahlian(p)), sy = C.SYARAT_PRESIDEN;
      h += '<h3 class="pkr-h">🎯 Syarat calon Presiden / Timbalan Presiden</h3>' +
        kv('Tempoh keahlian', (th >= sy.tahun ? '✅ ' : '⛔ ') + Math.min(th, 99) + ' / ' + sy.tahun + ' tahun') +
        kv('Pernah Ahli MPT atau Ketua Bahagian', M.pernahLayakPresiden(p) ? '✅ Ya' : '⛔ Belum') +
        kv('Penggal Presiden anda', M.penggalPresiden(p) + (W.MyPolitikHadPenggal && W.MyPolitikHadPenggal.tiada(p) ? ' · tiada had' : ' / ' + C.PRESIDEN_PENGGAL)) +
        '<p class="note">Perlembagaan BERSATU, Fasal 13.6 dan 13.8. Ketua dan Timbalan Ketua Badan Pimpinan Negeri dilantik oleh Presiden (Fasal 17.4).</p>';
      return h + '<p class="note" style="margin-top:8px">Struktur ikut Perlembagaan BERSATU. ⚠️ Takwim, kuota kerusi, Kesepaduan PN dan sayap Srikandi Muda ialah andaian permainan.</p></section>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('change', function (ev) { var t = ev.target; if (t && t.hasAttribute && t.hasAttribute('data-bst-b')) { pilihB = t.value; } });
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-bst]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-bst'), r = a === 'jelajah' ? M.jelajah(pilihB) : a === 'runding' ? M.runding() : null;
    if (!r) { return; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  W.MyPolitikBersatuUI = { kad: kad };
})(window);
/* js/sabah.js */
;/* ==========================================================================
   Nusa Politik — js/sabah.js   (v13.9)
   PRN Sabah: pilihan raya DUN Sabah berasingan daripada PRU (mockup PRN Sabah + PBRS, dipersetujui).
   Terpakai kepada semua pemain di Sabah (UMNO Sabah dan PBRS); parti Sarawak kekal dengan js/sarawak.js.
     - PRN terakhir 29 November 2025 (DUN ke-17): GRS 29, Warisan 25, BN 6 (UMNO 5, PBRS 1), UPKO 3, lain-lain 10.
     - ANDAIAN: PRN Sabah seterusnya November 2030, kemudian setiap 5 tahun; PRU Mac 2031 (seperti sekarang), kemudian setiap 5 tahun.
     - DUN dipertandingkan dalam PRN sahaja, Parlimen dalam PRU sahaja; status ADUN kekal semasa PRU dan status MP kekal semasa PRN.
     - Kerajaan negeri selepas PRN: diketuai GRS (andaian); BN masuk kerajaan jika menang sekurang-kurangnya 3 kerusi.
   Kerusi parti lain ialah anggaran permainan, bukan ramalan.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSabah = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';
  function SW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function hash(t) { var h = 7; t = String(t || ''); for (var i = 0; i < t.length; i++) { h = (h * 31 + t.charCodeAt(i)) >>> 0; } return h; }

  var CONFIG = {
    PRN: { tahun: 2030, bulan: 11 }, PRU_SELEPAS_PRN: { tahun: 1, bulan: 3 }, PRN_SELEPAS_PRU: { tahun: 4, bulan: 11 },
    JUMLAH: 73, BN_AMBANG: 3,
    PRN_2025: { tahun: 2025, GRS: 29, Warisan: 25, BN: 6, UPKO: 3, lain: 10 },
    ANGGARAN: { GRS: [24, 34], Warisan: [18, 28], BN: [3, 9], UPKO: [1, 4] }
  };
  /** Pemain di Sabah (bukan parti Sarawak): UMNO Sabah atau PBRS. */
  function GRSk(k) { return k === 'GAGASAN' || k === 'PBS' || k === 'UPKO' || k === 'LDP' || k === 'PHRS' || k === 'PCS'; }   // v13.54: parti GRS
  function adalah(p) { return !!p && !SW(p.parti) && (p.parti === 'PBRS' || /sabah/i.test(String(p.negeri || ''))); }
  function jadual() { return { tahun: CONFIG.PRN.tahun, bulan: CONFIG.PRN.bulan }; }
  /** Jadual musim seterusnya selepas 'PRN' atau 'PRU' tamat: { jenis, tahun, bulan }. */
  function jadualBerikut(p, jenisTamat) {
    var t = parseInt(p.tahun, 10) || CONFIG.PRN.tahun;
    return jenisTamat === 'PRN' ? { jenis: 'PRU', tahun: t + CONFIG.PRU_SELEPAS_PRN.tahun, bulan: CONFIG.PRU_SELEPAS_PRN.bulan }
      : { jenis: 'PRN', tahun: t + CONFIG.PRN_SELEPAS_PRU.tahun, bulan: CONFIG.PRN_SELEPAS_PRU.bulan };
  }
  /** Jadual awal bagi simpanan yang belum ada jadual Sabah. sekarang = indeks bulan pemain. */
  function jadualAwal(p, pru) {
    var now = (parseInt(p.tahun, 10) || 2026) * 12 + (parseInt(p.bulan, 10) || 1), j = jadual();
    if (!(pru.sejarah && pru.sejarah.length) && !pru.aktif && now <= j.tahun * 12 + j.bulan) { return { jenis: 'PRN', tahun: j.tahun, bulan: j.bulan }; }
    return { jenis: 'PRU', tahun: pru.tahunPRU, bulan: pru.bulanPRU };          // simpanan lama: PRU sedia ada diteruskan, PRN Sabah selepasnya
  }
  /** Lawan utama (label simulasi). */
  function lawan(p, jenis) { return jenis === 'DUN' ? ['Warisan', 'GRS'] : ['Warisan', 'PKR']; }
  /** Anggaran kerusi PRN Sabah (73 DUN). Benih tetap ikut pemain dan tahun; populariti parti menggeser kerusi BN. */
  function kerusiPRN(p, pop) {
    var h = hash(String(p.id || p.nama) + '|prnSabah|' + p.tahun), A = CONFIG.ANGGARAN;
    function ambil(r, n) { return r[0] + ((h >>> n) % (r[1] - r[0] + 1)); }
    var bn = clamp(ambil(A.BN, 0) + Math.round(((Number(pop) || 45) - 45) / 5), 1, 14), grs = ambil(A.GRS, 5), war = ambil(A.Warisan, 10), upko = ambil(A.UPKO, 15);
    var G = GRSk(p.parti) ? (root.MyPolitikGRS || (typeof require === 'function' ? (function () { try { return require('./grs.js'); } catch (e) { return null; } })() : null)) : null;
    if (G) {                                                                         // v13.54: pemain GRS: UPKO dalam GRS (Jun 2026); populariti, Sabah untuk Sabahan dan Kestabilan menggeser kerusi GRS
      grs = clamp(grs + upko + Math.round(((Number(pop) || 45) - 45) / 5) + G.bonusPRN(p), 15, 50); upko = 0; war = Math.min(war, CONFIG.JUMLAH - grs - bn);
    }
    if (p.parti === 'WARISAN') {                                                     // v13.55: pemain Warisan: populariti, Gelombang Warisan dan ADUN dipikat menambah kerusi Warisan
      var Wm = root.MyPolitikWarisan || (typeof require === 'function' ? (function () { try { return require('./warisan.js'); } catch (e) { return null; } })() : null);
      var tambahW = Math.round(((Number(pop) || 45) - 45) / 5) + (Wm ? Wm.bonusPRN(p) : 0);
      war = clamp(war + tambahW, 10, 50); grs = clamp(grs - Math.max(0, tambahW), 10, 40);
    }
    var lain = Math.max(0, CONFIG.JUMLAH - bn - grs - war - upko);
    var ambang = Math.floor(CONFIG.JUMLAH / 2) + 1, kerajaanGRS = grs + upko + bn + Math.floor(lain / 2) >= ambang;   // ANDAIAN: GRS membentuk kerajaan bersama BN, UPKO dan separuh kerusi lain
    return { tahun: parseInt(p.tahun, 10), GRS: grs, Warisan: war, BN: bn, UPKO: upko, lain: lain, kerajaanBN: bn >= CONFIG.BN_AMBANG, kerajaanGRS: kerajaanGRS && !(war + Math.floor(lain / 2) >= ambang), kerajaanWarisan: war + Math.floor(lain / 2) >= ambang };   // v13.55: Warisan + separuh kerusi lain
  }
  return { CONFIG: CONFIG, GRSk: GRSk, adalah: adalah, jadual: jadual, jadualBerikut: jadualBerikut, jadualAwal: jadualAwal, lawan: lawan, kerusiPRN: kerusiPRN };
});
/* js/pbrs-data.js */
;/* Dijana oleh tools/build-pbrs.js. Jangan sunting dengan tangan. Kawasan operasi PBRS (andaian permainan): 7 kawasan Parlimen pedalaman Sabah; m = peratus Bumiputera, c = Cina, a = anggaran ahli Bahagian, b = bilangan Cawangan, q = 1 jika dalam kuota asas BN. */
(function (r) { var d = {"parlimen":{"P.168":{"n":"Kota Marudu","m":97.6,"c":2,"ng":"12","b":57,"q":0,"a":3532},"P.170":{"n":"Tuaran","m":96.8,"c":2.4,"ng":"12","b":40,"q":0,"a":3316},"P.174":{"n":"Penampang","m":74.7,"c":23.7,"ng":"12","b":20,"q":0,"a":2038},"P.179":{"n":"Ranau","m":98.6,"c":0.9,"ng":"12","b":52,"q":0,"a":2808},"P.180":{"n":"Keningau","m":93.1,"c":5.8,"ng":"12","b":37,"q":0,"a":3531},"P.181":{"n":"Tenom","m":96,"c":3.5,"ng":"12","b":22,"q":0,"a":1803},"P.182":{"n":"Pensiangan","m":98.6,"c":1,"ng":"12","b":36,"q":1,"a":2262}},"dun":{"12_N.05":{"n":"Matunggong","m":98.4,"c":1.4,"p":"P.168","q":0},"12_N.06":{"n":"Bandau","m":97,"c":2.4,"p":"P.168","q":0},"12_N.07":{"n":"Tandek","m":97.4,"c":2.1,"p":"P.168","q":0},"12_N.12":{"n":"Sulaman","m":97,"c":2,"p":"P.170","q":0},"12_N.13":{"n":"Pantai Dalit","m":96.6,"c":2.7,"p":"P.170","q":0},"12_N.14":{"n":"Tamparuli","m":95.8,"c":3.1,"p":"P.170","q":0},"12_N.15":{"n":"Kiulu","m":99.3,"c":0.6,"p":"P.170","q":0},"12_N.25":{"n":"Kapayan","m":68.2,"c":30,"p":"P.174","q":0},"12_N.26":{"n":"Moyog","m":89.3,"c":9.6,"p":"P.174","q":0},"12_N.36":{"n":"Kundasang","m":98.8,"c":0.8,"p":"P.179","q":0},"12_N.37":{"n":"Karanaan","m":97.8,"c":1.9,"p":"P.179","q":0},"12_N.38":{"n":"Paginatan","m":99,"c":0.6,"p":"P.179","q":0},"12_N.39":{"n":"Tambunan","m":99.2,"c":0.6,"p":"P.180","q":0},"12_N.40":{"n":"Bingkor","m":95.9,"c":3.3,"p":"P.180","q":1},"12_N.41":{"n":"Liawan","m":87.4,"c":10.9,"p":"P.180","q":0},"12_N.42":{"n":"Melalap","m":94.3,"c":5.2,"p":"P.181","q":0},"12_N.43":{"n":"Kemabong","m":97.7,"c":1.8,"p":"P.181","q":0},"12_N.44":{"n":"Tulid","m":98.8,"c":1,"p":"P.182","q":0},"12_N.45":{"n":"Sook","m":97.5,"c":1.8,"p":"P.182","q":1},"12_N.46":{"n":"Nabawan","m":99.6,"c":0.3,"p":"P.182","q":0}}}; if (typeof module === 'object' && module.exports) { module.exports = d; } r.MyPolitikPBRSData = d; })(typeof globalThis !== 'undefined' ? globalThis : this);
