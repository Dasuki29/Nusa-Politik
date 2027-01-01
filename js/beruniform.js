/* ==========================================================================
   Nusa Politik — js/beruniform.js   (v17.47)
   Baris 275 (mockup v18-badan-beruniform dipersetujui): kerjaya polis dan tentera sebelum politik (js/profesional.js, p.pro).
     Memohon selepas SPM (anggota) atau ijazah (pegawai), umur 18-28 (polis) atau 18-27 (tentera). Latihan enam bulan: Kecergasan dan Disiplin 50 ke atas.
     Naik pangkat ikut tempoh khidmat dan prestasi. Penjawat awam beruniform tidak boleh aktif berparti: bersara dahulu.
     Bersara: pangkat terakhir kekal di hadapan nama dengan (B). Khidmat 10 tahun ke atas: pencen bulanan. Politik: Reputasi +5, sokongan awal kempen +2.
   State p.pro.kerja = { id: 'u_polis_p', sektor: 'awam', latih: { bulan, cergas, disiplin } }; p.pro.pangkat = { id, aras, bulan, sorok, pencen }.
   ANDAIAN: tempoh, gaji, pencen dan peluang ialah angka permainan, bukan skala perkhidmatan sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikBeruniform = api;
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
  function PF() { return modul('MyPolitikProfesional', 'profesional.js'); }
  var CONFIG = {
    PASUKAN: { polis: { ikon: '👮', nama: 'Polis', maks: 28 }, darat: { ikon: '🪖', nama: 'Tentera Darat', maks: 27 }, laut: { ikon: '⚓', nama: 'Tentera Laut', maks: 27 }, udara: { ikon: '✈️', nama: 'Tentera Udara', maks: 27 } },
    /* pangkat: [nama, singkatan]; p = pegawai, a = anggota */
    PANGKAT: {
      polis_p: [['Inspektor', 'Insp'], ['ASP', 'ASP'], ['DSP', 'DSP'], ['Superintendan', 'Supt'], ['ACP', 'ACP']], polis_a: [['Konstabel', 'Konst'], ['Koperal', 'Kpl'], ['Sarjan', 'Sjn'], ['Sub-Inspektor', 'SI']],
      darat_p: [['Leftenan', 'Lt'], ['Kapten', 'Kapt'], ['Mejar', 'Mej'], ['Leftenan Kolonel', 'Lt Kol'], ['Kolonel', 'Kol']], darat_a: [['Prebet', 'Pbt'], ['Koperal', 'Kpl'], ['Sarjan', 'Sjn'], ['Pegawai Waran', 'PW']],
      laut_p: [['Leftenan Madya', 'Lt Madya'], ['Leftenan', 'Lt'], ['Leftenan Komander', 'Lt Kdr'], ['Komander', 'Kdr'], ['Kepten', 'Kept']], laut_a: [['Laskar', 'Lask'], ['Bintara Muda', 'BM'], ['Bintara Kanan', 'BK'], ['Pegawai Waran', 'PW']],
      udara_p: [['Leftenan', 'Lt'], ['Kapten', 'Kapt'], ['Mejar', 'Mej'], ['Leftenan Kolonel', 'Lt Kol'], ['Kolonel', 'Kol']], udara_a: [['Laskar Udara', 'LU'], ['Koperal Udara', 'Kpl U'], ['Sarjan Udara', 'Sjn U'], ['Pegawai Waran', 'PW']]
    },
    BULAN: [0, 60, 120, 192, 264], PRESTASI: 60, GAJI: { p: [3600, 5200, 7500, 10000, 13000], a: [2200, 2900, 3700, 4800] }, LATIH: { bulan: 6, lulus: 50, mula: 42, gaji: 1200 }, PELUANG: { asas: 52, had: [20, 92] }, TUNGGU: 6, PENCEN: { bulan: 120, kadar: 0.25, tambah: 0.01, maks: 0.5 }, REPUTASI: 5, KEMPEN: 2
  };
  function pecah(id) { var m = /^u_(polis|darat|laut|udara)_([pa])$/.exec(String(id || '')); return m ? { ps: m[1], lal: m[2], L: CONFIG.PANGKAT[m[1] + '_' + m[2]] } : null; }
  /** Entri KERJA untuk js/profesional.js (tidak disenaraikan sebagai jawatan kosong biasa). */
  function kerja(id) { var z = pecah(id); return z ? { id: id, ikon: CONFIG.PASUKAN[z.ps].ikon, nama: z.L[0][0], kursus: [], awam: CONFIG.GAJI[z.lal][0], bg: 'korporat', uniform: true } : null; }
  function nama(id, a) { var z = pecah(id); return z ? (z.L[a] || z.L[z.L.length - 1])[0] : ''; }
  function gaji(id, a) { var z = pecah(id); return z ? CONFIG.GAJI[z.lal][a] || 0 : 0; }
  function maks(id) { var z = pecah(id); return z ? z.L.length - 1 : 0; }
  function umur(p) { var H = modul('MyPolitikHayat', 'hayat.js'), u = H && H.umurSemasa ? H.umurSemasa(p) : 0; return u || parseInt(p.umur, 10) || 0; }
  function peluang(p, x) { var t = x.akademik[x.akademik.length - 1], C = CONFIG.PELUANG; return Math.round(clamp(C.asas + (t ? (t.pngk - 2.5) * 14 : (x.pra - 2.5) * 10) + ((Number(p.reputasi) || 50) - 50) / 4 + x.kenalan / 8, C.had[0], C.had[1])); }
  function semak(p, ps) {
    var M = PF(), x = M.get(p), P = CONFIG.PASUKAN[ps]; if (!M.aktif(p) || !x || !P) { return 'Tidak berkenaan.'; } if (x.fasa === 'belajar') { return 'Habiskan pengajian dahulu.'; } if (x.pilih) { return 'Pilih ijazah anda dahulu.'; } if (x.kerja && pecah(x.kerja.id)) { return 'Anda sudah berkhidmat.'; }
    var u = umur(p); return u < 18 || u > P.maks ? 'Umur 18–' + P.maks + ' sahaja.' : (x.tolak['u_' + ps] || 0) > idx(p) ? 'Boleh memohon semula kemudian.' : apKurang(p, 1);
  }
  function senarai(p) { var M = PF(), x = M.get(p); if (!x || !M.aktif(p)) { return []; } var lal = x.akademik.length ? 'p' : 'a', q = peluang(p, x); return Object.keys(CONFIG.PASUKAN).map(function (ps) { var P = CONFIG.PASUKAN[ps]; return { ps: ps, ikon: P.ikon, nama: P.nama, maks: P.maks, pangkat: nama('u_' + ps + '_' + lal, 0), gaji: gaji('u_' + ps + '_' + lal, 0), peluang: q, sebab: semak(p, ps) }; }); }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: Object.assign({ pro: x }, patch || {}), log: log ? { tindakan: 'pro_uniform', nama: log, peringkat: 'ahli' } : undefined }); }
  function mohon(ps, o) {
    var p = S().loadPlayer(), e = semak(p, ps); if (e) { return gagal(e); } var M = PF(), x = M.get(p), r = (o && o.rng) || S().rngBerbenih([p.id, 'uniform', ps, idx(p)].join('|')), ya = r() * 100 < peluang(p, x), id = 'u_' + ps + '_' + (x.akademik.length ? 'p' : 'a'), L = CONFIG.LATIH, P = CONFIG.PASUKAN[ps];
    if (ya) { if (x.kerja) { M.tamatKerja(x, p, 'Menyertai pasukan beruniform'); } x.kerja = { id: id, sektor: 'awam', gaji: L.gaji, aras: 0, syk: '', bulan: 0, prestasi: 60, mula: p.tahun, latih: { bulan: 0, cergas: L.mula + Math.floor(r() * 10), disiplin: L.mula + Math.floor(r() * 10) } }; x.fasa = 'latihan'; } else { x.tolak['u_' + ps] = idx(p) + CONFIG.TUNGGU; }
    var h = simpan(x, { ap: -1 }, (ya ? 'Diterima: ' : 'Permohonan gagal: ') + P.nama, ya ? { careerBackground: 'korporat' } : null); return h.ok ? { ok: true, jaya: ya, mesej: ya ? 'Anda diterima menyertai ' + P.nama + '. Latihan enam bulan bermula.' : 'Permohonan ke ' + P.nama + ' tidak berjaya. Cuba lagi enam bulan lagi.' } : gagal(h);
  }
  /** Satu giliran latihan (js/profesional.js prosesGiliran). Pulang peristiwa. */
  function giliranLatih(x, bulan) {
    var w = x.kerja, l = w.latih, L = CONFIG.LATIH, ev = []; l.bulan += bulan; if (l.bulan < L.bulan) { return ev; }
    if (l.cergas >= L.lulus && l.disiplin >= L.lulus) { delete w.latih; w.gaji = gaji(w.id, 0); w.prestasi = clamp(Math.round((l.cergas + l.disiplin) / 2), 50, 80); x.fasa = 'kerja'; ev.push({ jenis: 'pro', mesej: '🎖️ Tamat latihan! Anda kini berpangkat ' + nama(w.id, 0) + '.' }); }
    else { l.bulan = 0; ev.push({ jenis: 'pro', mesej: '🏋️ Kecergasan atau Disiplin di bawah ' + L.lulus + '%. Anda mengulang latihan enam bulan.' }); } return ev;
  }
  /** Dipanggil apabila kerja tamat (letak jawatan, bertukar kerja, masuk politik): simpan pangkat terakhir. */
  function bersara(x) {
    var w = x.kerja; if (!w || !pecah(w.id) || w.latih) { return null; } var C = CONFIG.PENCEN, b = w.bulan || 0, pn = b >= C.bulan ? Math.round(w.gaji * Math.min(C.maks, C.kadar + (b - C.bulan) / 12 * C.tambah) / 10) * 10 : 0, L = x.pangkat;
    if (!L || (w.aras || 0) >= L.aras || pn > (L.pencen || 0)) { x.pangkat = { id: w.id, aras: w.aras || 0, bulan: b, sorok: !!(L && L.sorok), pencen: Math.max(pn, L && L.pencen || 0) }; } return x.pangkat;
  }
  /** Singkatan pangkat di hadapan nama: "DSP" semasa berkhidmat, "DSP (B)" selepas bersara. */
  function gelaran(p) { var x = p && p.pro, w = x && x.kerja, z; if (!x) { return ''; } if (w && !w.latih && (z = pecah(w.id))) { return (z.L[w.aras || 0] || z.L[0])[1]; } var g = x.pangkat; z = g && pecah(g.id); return z && !g.sorok ? (z.L[g.aras] || z.L[0])[1] + ' (B)' : ''; }
  function setSorok(v) { var p = S().loadPlayer(); if (!p || !p.pro || !p.pro.pangkat) { return gagal('Tidak berkenaan.'); } var x = salin(p.pro); x.pangkat.sorok = !!v; var r = simpan(x, {}); return r.ok ? { ok: true, mesej: v ? 'Pangkat disembunyikan.' : 'Pangkat dipaparkan.' } : gagal(r); }
  function bekas(p) { return !!(p && p.pro && p.pro.pangkat); }
  function bonusReputasi(x) { return x && x.pangkat ? CONFIG.REPUTASI : 0; }
  function bonusKempen(p) { return bekas(p) ? CONFIG.KEMPEN : 0; }
  function pencen(p) { return bekas(p) ? Number(p.pro.pangkat.pencen) || 0 : 0; }
  function prosesBulan() { var p = S().loadPlayer(), n = p && !p.tamat ? pencen(p) : 0; if (n) { S().applyEffects({ myr: n }, { kiraTindakan: false, pindahan: true }); } return { peristiwa: [] }; }
  return { CONFIG: CONFIG, pecah: pecah, kerja: kerja, nama: nama, gaji: gaji, maks: maks, semak: semak, senarai: senarai, mohon: mohon, giliranLatih: giliranLatih, bersara: bersara, gelaran: gelaran, setSorok: setSorok, bekas: bekas, bonusReputasi: bonusReputasi, bonusKempen: bonusKempen, pencen: pencen, prosesBulan: prosesBulan };
});
