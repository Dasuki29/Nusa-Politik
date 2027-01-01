/* ==========================================================================
   Nusa Politik — js/honorarium.js   (v17.41)
   Baris 464 (mockup v17-honorarium dipersetujui): honorarium pemegang jawatan Pusat dan had bajet tahunan parti.
     Presiden memilih kadar (sekali setahun) dan mengusulkan kenaikan bajet +20%, +40% atau +60% (sekali setahun, 1 AP). Dana bawah 3 bulan kos: honorarium ditangguh.
     Presiden NPC membayar saguhati (parti besar dan sederhana). Pemain berjawatan Pusat menerima bayaran itu sebagai pendapatan sendiri.
   State p.kparti.hono = { kadar, tahun, tangguh }, p.kparti.had = { n, pct, usul: tahun }.
   ANDAIAN: semua angka rekaan, bukan kadar parti sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikHonorarium = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function aras(p) { var k = KB().getKabinet(p); return k.hasGovernmentRole ? k.roleLevel : ''; }
  var CONFIG = { KADAR: { tiada: { ikon: '🚫', nama: 'Tiada', n: [0, 0, 0], ajk: 0 }, saguhati: { ikon: '🪙', nama: 'Saguhati', n: [1000, 600, 200], ajk: 2 }, sederhana: { ikon: '💵', nama: 'Sederhana', n: [2500, 1500, 500], ajk: 4 }, tinggi: { ikon: '💎', nama: 'Tinggi', n: [5000, 3000, 1000], ajk: 6, akar: -2 } }, BIL: [1, 6, 33], SKALA_MIN: 0.3, RIZAB: 3, TANGGUH: -3, HAD: { 20: 38, 40: 21, 60: 3 }, AP: 1, GAGAL: -2 };
  function KP() { return modul('MyPolitikKewanganParti', 'kewangan-parti.js'); }
  function presiden(p) { var P = modul('MyPolitikPRU', 'pru.js'); return !!(p && P.adalahPresiden(p)); }
  function sah(p) { return !!(p && p.parti && !p.tamat && p.parti !== 'BEBAS' && !p.mulaBebas); }
  function bundar(n) { return Math.round(n / 50) * 50; }
  function f(p) { return Math.max(CONFIG.SKALA_MIN, KP().skala(p)); }
  /** Aras jawatan Pusat pemain: 0 Presiden, 1 pimpinan tertinggi atau ketua sayap, 2 ahli Pusat, -1 tiada. */
  function aras(p) { var l = (p.jawatanList || []).filter(function (j) { return j && j.peringkat === 'pusat'; }); if (presiden(p)) { return 0; } return !l.length ? -1 : l.some(function (j) { return /^(timbalan_presiden|naib_presiden)/.test(j.kod) || /^sayap_pusat_/.test(j.kod); }) ? 1 : 2; }
  function kadar(p, x) { if (!presiden(p)) { return KP().skala(p) >= 0.5 ? 'saguhati' : 'tiada'; } x = x || KP().ambil(p); return x.hono && CONFIG.KADAR[x.hono.kadar] ? x.hono.kadar : 'tiada'; }
  function kos(p, id) { var K = CONFIG.KADAR[id], s = f(p); return CONFIG.BIL.reduce(function (a, n, i) { return a + n * bundar(K.n[i] * s); }, 0); }
  function bayar(p, id) { var a = aras(p); return a < 0 ? 0 : bundar(CONFIG.KADAR[id].n[a] * f(p)); }
  /** Jumlah yang pemain terima bulan ini (js/pendapatan.js). */
  function terima(p) { if (!sah(p) || aras(p) < 0) { return 0; } var x = presiden(p) ? KP().ambil(p) : null; return x && x.hono && x.hono.tangguh ? 0 : bayar(p, kadar(p, x)); }
  function semakKadar(p, id) { var x; if (!sah(p) || !presiden(p)) { return 'Hanya Presiden parti.'; } x = KP().ambil(p); return !CONFIG.KADAR[id] || kadar(p, x) === id ? 'Pilihan tidak sah.' : x.hono && x.hono.tahun === parseInt(p.tahun, 10) ? 'Kadar sudah ditukar tahun ini.' : x.dana < kos(p, id) * CONFIG.RIZAB ? 'Dana parti tidak mencukupi.' : ''; }
  function pilih(id) {
    var p = S().loadPlayer(), e = semakKadar(p, id); if (e) { return gagal(e); } var x = KP().ambil(p), l = CONFIG.KADAR[kadar(p, x)], K = CONFIG.KADAR[id], n = K.ajk - l.ajk, kes = { kesetiaan: { ajk: n } }; if (K.akar) { kes.kesetiaan.akarUmbi = K.akar; } x.hono = { kadar: id, tahun: parseInt(p.tahun, 10) };
    var r = S().applyEffects(kes, { kiraTindakan: true, patch: { kparti: x }, log: { tindakan: 'kparti', nama: 'Honorarium parti: ' + K.nama, peringkat: 'pusat' } }); return r.ok ? { ok: true, mesej: 'Kadar honorarium ditukar. Sokongan AJK ' + (n < 0 ? '−' : '+') + Math.abs(n) + '.' } : gagal(r);
  }
  /* had bajet */
  /** Bajet asas (tanpa usul terdahulu) dinaikkan pct peratus. */
  function bajet(p, pct) { var x = KP().ambil(p); x.had = null; return Math.round(KP().bajet(p, x) * (1 + pct / 100) / 1000) * 1000; }
  function peluang(p, pct) { var k = p.kesetiaan || {}; return Math.round(clamp((Number(k.ajk) || 0) * 0.5 + (Number(k.perwakilan) || 0) * 0.3 + CONFIG.HAD[pct], 5, 95)); }
  function semakHad(p, pct) { var x; if (!sah(p) || !presiden(p)) { return 'Hanya Presiden parti.'; } if (!CONFIG.HAD[pct] && CONFIG.HAD[pct] !== 0) { return 'Pilihan tidak sah.'; } x = KP().ambil(p); return x.had && x.had.usul === parseInt(p.tahun, 10) ? 'Usul bajet sekali setahun.' : apKurang(p, CONFIG.AP); }
  function usul(pct, o) {
    pct = Number(pct); var p = S().loadPlayer(), e = semakHad(p, pct); if (e) { return gagal(e); } var x = KP().ambil(p), ok = ((o && o.rng) || Math.random)() * 100 < peluang(p, pct), n = bajet(p, pct), kes = { ap: -CONFIG.AP }, h = x.had || {}; h.usul = parseInt(p.tahun, 10); if (ok) { h.n = n; h.pct = pct; } else { kes.kesetiaan = { ajk: CONFIG.GAGAL }; } x.had = h;
    var r = S().applyEffects(kes, { kiraTindakan: true, patch: { kparti: x }, log: { tindakan: 'kparti', nama: 'Usul bajet parti', peringkat: 'pusat' } }); return r.ok ? { ok: true, lulus: ok, mesej: ok ? 'Usul bajet diluluskan: ' + KP().rm(n) + ' setahun.' : 'Usul bajet ditolak. Sokongan AJK −2.' } : gagal(r);
  }
  function prosesBulan() {
    var p = S().loadPlayer(), ev = [], n, x, id; if (!sah(p)) { return { peristiwa: ev }; }
    if (presiden(p)) {
      x = KP().ambil(p); id = kadar(p, x); if (id === 'tiada') { return { peristiwa: ev }; } var k = kos(p, id), kes = {}, lama = !!x.hono.tangguh; x.hono.tangguh = x.dana < k * CONFIG.RIZAB; if (x.hono.tangguh) { if (!lama) { kes.kesetiaan = { ajk: CONFIG.TANGGUH }; ev.push({ jenis: 'kparti', mesej: '⚠️ Honorarium parti ditangguh kerana dana rendah. Sokongan AJK −3.' }); } else { return { peristiwa: ev }; } } else { x.dana -= k; x.belanja += k; kes.myr = bayar(p, id); }
      S().applyEffects(kes, { kiraTindakan: false, tanpaKesukaran: true, pindahan: true, patch: { kparti: x } });
    } else { n = terima(p); if (n) { S().applyEffects({ myr: n }, { kiraTindakan: false, tanpaKesukaran: true, pindahan: true }); } } return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!sah(p) || !presiden(p)) { return null; } var x = KP().ambil(p), kd = kadar(p, x), s = f(p);
    return { kadar: kd, tangguh: !!(x.hono && x.hono.tangguh), kos: kos(p, kd), terima: terima(p), pilih: Object.keys(CONFIG.KADAR).map(function (id) { var K = CONFIG.KADAR[id]; return { id: id, ikon: K.ikon, nama: K.nama, akar: K.akar || 0, pres: bundar(K.n[0] * s), mt: bundar(K.n[2] * s), kos: kos(p, id), on: id === kd, sebab: id === kd ? '' : semakKadar(p, id) }; }),
      had: Object.keys(CONFIG.HAD).map(function (q) { return { pct: Number(q), n: bajet(p, q), peluang: peluang(p, q), sebab: semakHad(p, Number(q)) }; }), hadKini: x.had && x.had.n || 0 };
  }
  return { CONFIG: CONFIG, aras: aras, kadar: kadar, kos: kos, terima: terima, pilih: pilih, usul: usul, peluang: peluang, bajet: bajet, prosesBulan: prosesBulan, keadaan: keadaan };
});
