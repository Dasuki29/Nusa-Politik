/* ==========================================================================
   Nusa Politik — js/diplomatik.js   (v16.88, maklum balas baris 331, mockup dipersetujui)
   🌐 Malaysia di mata dunia: kedudukan diplomatik untuk semua pemain (angka p.kln daripada js/kln.js).
     - Menteri Luar NPC bertindak setiap bulan jika pemain bukan Menteri Luar; hasil ikut prestasi beliau (js/rapor.js).
     - Setiap perubahan direkod (12 terakhir). Ukuran kelima dalam rapor kerajaan.
     - Kesan: 70 ke atas: Populariti parti pemerintah +1 setiap tiga bulan; bawah 30: prestasi Menteri Luar −3 (rapor.js, kln.js); pelabur asing (legasi-pm.js).
     - Pembangkang (Ahli Parlimen): soal di Dewan jika kedudukan bawah 40 (2 AP, sekali setiap 6 bulan).
   State p.dunia = { akhir, log:[{ i, t, n, h }], tahun, lalu, puncak, soal }
   ANDAIAN: semua angka penyeimbang simulasi; tiada negara sebenar dinilai.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikDiplomatik = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KL() { return modul('MyPolitikKLN', 'kln.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var CONFIG = { LOG: 12, NPC: { lawatan: 0.35, hub: 6, isu: 0.2, sidang: 5, pbb: 9 }, HANYUT: { prestasi: 1.1, dasar: 40, kadar: 0.14, terus: 0.07 }, TINGGI: 70, RENDAH: 30, SOAL: { ambang: 40, ap: 2, jeda: 6, imej: -2, pop: 1, ip: 15, gagal: -1 } };
  var TAHAP = [[80, 'Berpengaruh'], [60, 'Dihormati'], [40, 'Sederhana'], [25, 'Terpinggir'], [0, 'Terasing']];
  function tahap(n) { return TAHAP.filter(function (z) { return n >= z[0]; })[0][1]; }
  function kln(p) { return KL().getKLN(p && p.kln ? { kln: salin(p.kln) } : {}); }
  function nilai(p) { return Math.round(kln(p).diplomaticStanding); }
  function get(p) { var x = p && p.dunia && typeof p.dunia === 'object' ? salin(p.dunia) : {}; x.log = Array.isArray(x.log) ? x.log : []; return x; }
  function jumHub(m) { var h = m && m.hubungan || {}; return Object.keys(h).reduce(function (t, k) { return t + (Number(h[k]) || 0); }, 0); }
  function tambahLog(x, p, t, n, h) { n = Math.round(n || 0); h = Math.round(h || 0); if (!n && !h) { return; } x.log = [{ i: idx(p), t: t, n: n, h: h }].concat(x.log).slice(0, CONFIG.LOG); }
  /** js/kln.js dan js/legasi-pm.js: patch dunia bagi tindakan pemain (m = keadaan KLN baharu). */
  function catat(m, teks) {
    try { var p = S().loadPlayer(); if (!p) { return {}; } var a = kln(p), x = get(p), n0 = x.log.length ? x.log[0] : null; tambahLog(x, p, teks, m.diplomaticStanding - a.diplomaticStanding, jumHub(m) - jumHub(a)); return x.log[0] !== n0 ? { dunia: x } : {}; } catch (e) { return {}; }
  }
  /** Prestasi Menteri Luar NPC (0-100), atau 55 jika kabinet belum wujud. */
  function prestasi(p) { var R = modul('MyPolitikRapor', 'rapor.js'); try { var m = R.menteri(p).filter(function (z) { return z.portfolio === 'Menteri Luar Negeri'; })[0]; return m ? m.skor : 55; } catch (e) { return 55; } }
  function memerintah(p) { return !!(p && p.kerusiNasional && p.kerusiNasional.kerajaan); }
  function ubahPop(p, n) { var P = modul('MyPolitikPopulariti', 'populariti.js'); if (!P || !P.getPP) { return {}; } var x = P.getPP(p); x.nilai = Math.round(clamp(x.nilai + n, P.CONFIG.MIN, P.CONFIG.MAKS) * 10) / 10; return { popParti: x }; }
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(); if (!p || p.tamat) { return { peristiwa: [] }; } var x = get(p), i = idx(p), b = parseInt(p.bulan, 10), C = CONFIG.NPC; if (x.akhir === i) { return { peristiwa: [] }; } x.akhir = i;
    var r = (o && o.rng) || S().rngBerbenih(p.id + '|' + i + '|dunia'), m = kln(p), sendiri = KL().aktif(p), L = modul('MyPolitikLegasiPM', 'legasi-pm.js'), pm = !!(L && L.adalahPM(p)), patch = {}, st = function (n) { m.diplomaticStanding = clamp(m.diplomaticStanding + n, 0, 100); };
    if (!sendiri) {
      var ps = prestasi(p), baik = ps / 100, bl = KL().BLOK.slice().sort(function (a, c) { return m.hubungan[a.kod] - m.hubungan[c.kod]; })[0], s0 = m.diplomaticStanding, kj = p.kerusiNasional && p.kerusiNasional.tahun || 0, D0 = CONFIG.HANYUT;
      /* hanyutan: prestasi Menteri Luar dan arah dasar penggal ini (berbenih) */
      KL().BLOK.forEach(function (z) { var sas = clamp(50 + (ps - 55) * D0.prestasi + (S().rngBerbenih(p.id + '|' + kj + '|' + z.kod + '|dasar')() - 0.5) * D0.dasar, 8, 95), h = m.hubungan[z.kod]; m.hubungan[z.kod] = clamp(Math.round(h + clamp((sas - h) * D0.kadar, -3, 3)), 0, 100); }); m.diplomaticStanding = clamp(m.diplomaticStanding + (ps - 55) * D0.terus, 0, 100); s0 = m.diplomaticStanding;
      if (r() < C.lawatan * (0.5 + baik)) { m.hubungan[bl.kod] = clamp(m.hubungan[bl.kod] + C.hub, 0, 100); st(baik > 0.6 ? 1 : 0); tambahLog(x, p, 'Lawatan rasmi: ' + bl.nama, m.diplomaticStanding - s0, C.hub); }
      if (b === C.pbb && !pm) { s0 = m.diplomaticStanding; var u = r() < baik ? 4 : 1; st(u); tambahLog(x, p, 'Ucapan di PBB', m.diplomaticStanding - s0, 0); }
      if (b === 5 && !pm) { s0 = m.diplomaticStanding; var j = r() < 0.3 + baik * 0.6; m.hubungan.asean = clamp(m.hubungan.asean + (j ? C.sidang : -2), 0, 100); st(j ? 3 : -1); tambahLog(x, p, 'Sidang Kemuncak ASEAN', m.diplomaticStanding - s0, j ? C.sidang : -2); }
      if (r() < C.isu) { s0 = m.diplomaticStanding; if (r() < baik) { st(2); tambahLog(x, p, 'Pendirian tegas dalam isu antarabangsa', m.diplomaticStanding - s0, 0); } else { st(-3); bl = KL().BLOK[Math.floor(r() * 4)]; m.hubungan[bl.kod] = clamp(m.hubungan[bl.kod] - 5, 0, 100); tambahLog(x, p, 'Wisma Putra lambat bertindak dalam isu antarabangsa', m.diplomaticStanding - s0, -5); } }
    }
    var n = Math.round(m.diplomaticStanding); if (x.tahun !== p.tahun) { x.lalu = x.kini === undefined ? n : x.kini; x.tahun = p.tahun; x.kini = n; } x.puncak = Math.max(Number(x.puncak) || 0, sendiri || pm ? n : 0);
    if (n >= CONFIG.TINGGI && b % 3 === 0 && memerintah(p)) { patch = ubahPop(p, 1); }
    S().applyEffects({}, { kiraTindakan: false, patch: Object.assign({ kln: m, dunia: x }, patch) }); return { peristiwa: [] };
  }
  function pembangkangMP(p) { var P = PR(), l = P && P.semuaStatus ? P.semuaStatus(p) : []; return l.some(function (z) { return z && z.jenis === 'MP' && !z.kerajaan; }) && !memerintah(p); }
  function semakSoal(p) { var C = CONFIG.SOAL, x = get(p); return !pembangkangMP(p) ? 'Hanya Ahli Parlimen pembangkang.' : nilai(p) >= C.ambang ? 'Dibuka jika kedudukan bawah ' + C.ambang + '.' : x.soal && idx(p) - x.soal < C.jeda ? 'Boleh dibuat semula dalam ' + (C.jeda - idx(p) + x.soal) + ' bulan.' : (Number(p.ap) || 0) < C.ap ? 'AP tidak mencukupi.' : ''; }
  function peluangSoal(p) { return Math.round(clamp(45 + (Number(p.reputasi) || 50) * 0.3 + (CONFIG.SOAL.ambang - nilai(p)) * 0.8, 20, 90)); }
  function soal(o) {
    var p = S().loadPlayer(), e = semakSoal(p), C = CONFIG.SOAL; if (e) { return { ok: false, ralat: e }; } var x = get(p), jaya = ((o && o.rng) || S().rngBerbenih(p.id + '|' + idx(p) + '|soal'))() * 100 < peluangSoal(p), patch = {}; x.soal = idx(p);
    if (jaya) { patch = ubahPop(p, C.pop); if (p.rapor && p.rapor.v) { var R = salin(p.rapor); R.imej = clamp((Number(R.imej) || 0) + C.imej, -10, 10); patch.rapor = R; } }
    var r = S().applyEffects(jaya ? { ap: -C.ap, ip: C.ip } : { ap: -C.ap, reputasi: C.gagal }, { kiraTindakan: false, patch: Object.assign({ dunia: x }, patch), log: { tindakan: 'soal_diplomatik', nama: 'Soalan Dewan: kedudukan diplomatik negara', peringkat: 'ahli' } });
    return r && r.ok ? { ok: true, jaya: jaya, mesej: jaya ? 'Soalan anda menarik perhatian media. Populariti parti anda +' + C.pop + ', IP +' + C.ip + '. Markah rapor kerajaan ' + C.imej + '.' : 'Menteri menjawab dengan yakin. Reputasi anda ' + C.gagal + '.' } : { ok: false, ralat: r && r.ralat };
  }
  /** Bonus peluang rundingan pelabur (js/legasi-pm.js). */
  function bonusPelabur(p) { var n = nilai(p); return n >= CONFIG.TINGGI ? 0.05 : n < CONFIG.RENDAH ? -0.05 : 0; }
  function keadaan(p) {
    if (!p || p.tamat || !p.kerusiNasional) { return null; } var m = kln(p), x = get(p), n = nilai(p), L = modul('MyPolitikLegasiPM', 'legasi-pm.js'), kd = 0, jm = 11, R = modul('MyPolitikRapor', 'rapor.js');
    try { var g = R.getR(p), lx = L.getL(p); kd = L.kedudukan({ v: p.lpm && p.lpm.v ? p.lpm.v : g.v, lain: lx.lain }); jm = Object.keys(lx.lain).length + 1; } catch (e) { kd = 0; }
    var bl = KL().BLOK.map(function (b) { var h = Math.round(m.hubungan[b.kod]); return { kod: b.kod, ikon: b.ikon, nama: b.nama, n: h, beku: h < KL().CONFIG.BEKU }; }), sk = semakSoal(p);
    return { n: n, tahap: tahap(n), beza: x.lalu === undefined ? null : n - x.lalu, asean: kd, jumlah: jm, blok: bl, lemah: bl.slice().sort(function (a, b) { return a.n - b.n; })[0], log: x.log, pembangkang: pembangkangMP(p), soal: sk, peluang: peluangSoal(p), dagang: Math.round(m.tradeIndex) };
  }
  return { CONFIG: CONFIG, TAHAP: TAHAP, tahap: tahap, nilai: nilai, get: get, catat: catat, prestasi: prestasi, prosesBulan: prosesBulan, soal: soal, semakSoal: semakSoal, peluangSoal: peluangSoal, bonusPelabur: bonusPelabur, keadaan: keadaan };
});
