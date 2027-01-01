/* ==========================================================================
   Nusa Politik — js/peta-prn.js   (v17.48)
   Baris 274 (mockup v18-prn-dun dipersetujui): kempen negeri di atas peta DUN dan tindakan pembangkang dalam sidang DUN.
     Peta: setiap DUN dikelaskan ikut jurang undi terakhir (js/wakil.js). Ceramah +2, ketuk pintu +1, isu tempatan +1.5; setiap tindakan sekali sebulan bagi setiap DUN.
       Undi yang dibina susut 0.5 sebulan dan dikira dalam kerusi DUN pilihan raya berikutnya (js/paparan.js anggarKerusi), paling banyak 15% kerusi negeri.
     Pembangkang: empat tindakan setiap sidang menaikkan Pengaruh negeri (0-100), yang menambah undi di DUN sengit. Susut 1 sebulan jika tiada tindakan.
     Sabah, Sarawak dan Wilayah Persekutuan tidak terlibat (anggaran PRN tersendiri).
   State p.ppn = { d: { '1_N.05': { n, a: { jenis: idx } } }, pg, pgI, sidang: { kunci, buat: [] }, beku: { kunci, n } }.
   ANDAIAN: jurang, undi dan kesan ialah angka permainan, bukan data pilihan raya sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPetaPRN = api;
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
  var CONFIG = {
    TINDAK: { ceramah: { ikon: '🎤', nama: 'Ceramah', undi: 2, ap: 2 }, pintu: { ikon: '🏠', nama: 'Ketuk pintu', undi: 1, ap: 1 }, isu: { ikon: '🔧', nama: 'Bawa isu tempatan', undi: 1.5, ap: 1 } },
    LAWAN: { soal: { ikon: '❓', nama: 'Soal ketua kerajaan negeri', pg: 2, ap: 1 }, bajet: { ikon: '✂️', nama: 'Usul potong bajet', pg: 3, ap: 2 }, keluar: { ikon: '🚶', nama: 'Keluar dewan', pg: 1, ap: 1, akar: 3, pagar: -2 }, audit: { ikon: '📑', nama: 'Laporan audit negeri', pg: 4, ap: 2 } },
    SENGIT: 8, MAKS: 12, SUSUT: 0.5, MULA: 20, HAD: 0.15, LAWAN_F: 0.55, TAHAN_F: 0.25, PG: 10
  };
  function X(p) { var x = p && p.ppn && typeof p.ppn === 'object' ? salin(p.ppn) : {}; x.d = x.d || {}; x.pg = typeof x.pg === 'number' ? x.pg : CONFIG.MULA; x.sidang = x.sidang || { kunci: '', buat: [] }; return x; }
  function simpan(x, kes, log) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: { ppn: x }, log: log ? { tindakan: 'peta_prn', nama: log, peringkat: 'negeri' } : undefined }); }
  function terlibat(p) { var kn = p && p.kerusiNasional, d = kn && kn.dun; return !!(d && !p.tamat && !d.lab && !/sabah|sarawak|wilayah|kuala lumpur|putrajaya|labuan/i.test(String(d.negeri || ''))); }
  function WK() { return modul('MyPolitikWakil', 'wakil.js'); }
  function DT() { var K = modul('MyPolitikKerusiParti', 'kerusi-parti.js'), d = K && K.dataSegera ? K.dataSegera() : null; return d && d.dun ? d.dun : null; }
  /** Semua DUN negeri pemain: [{ id, kod, nama, kami, jurang (asas), undi, kini, kelas: 'kuat'|'sengit'|'sukar', anda }] atau null. */
  function senarai(p) {
    if (!terlibat(p)) { return null; } var D0 = DT(), w = D0 ? WK().wakilDUN(p) : null; if (!w) { return null; } var x = X(p);
    return w.kerusi.map(function (z) {
      var s = D0[z.id] || {}, m = z.maj == null ? 9 : clamp(z.maj / ((Number(s.pemilih) || 20000) * 0.74) * 100, 0.5, 45), kami = z.blok === 'PARTI', u = x.d[z.id] ? x.d[z.id].n : 0, j = Math.round((kami ? m : -m) * 10) / 10, k = Math.round((j + u) * 10) / 10;
      return { id: z.id, kod: z.kod, nama: z.nama, kami: kami, jurang: j, undi: u, kini: k, kelas: k >= CONFIG.SENGIT ? 'kuat' : k <= -CONFIG.SENGIT ? 'sukar' : 'sengit', anda: !!z.anda };
    });
  }
  function ringkas(l) { var o = { kuat: 0, sengit: 0, sukar: 0 }; l.forEach(function (z) { o[z.kelas]++; }); return o; }
  function bulanPR(p) { var k = p.kerusiNasional; return !!k && k.tahun * 12 + k.bulan === idx(p); }
  function semak(p, id, a) {
    var T = CONFIG.TINDAK[a], l = senarai(p), z = l && l.filter(function (q) { return q.id === id; })[0]; if (!T || !z) { return 'Pilihan tidak sah.'; } var P = modul('MyPolitikPRU', 'pru.js'), x = X(p), r = x.d[id];
    if (P.getPRU(p).aktif) { return 'Kempen pilihan raya sedang berjalan.'; } if (bulanPR(p)) { return 'Pilihan raya baru selesai. Tunggu bulan depan.'; } if (r && r.a && r.a[a] === idx(p)) { return 'Sudah dibuat bulan ini.'; } if (r && r.n >= CONFIG.MAKS) { return 'Undi di DUN ini sudah pada had.'; } return apKurang(p, T.ap);
  }
  function buat(id, a) {
    var p = S().loadPlayer(), e = semak(p, id, a); if (e) { return gagal(e); } var x = X(p), T = CONFIG.TINDAK[a], z = x.d[id] || { n: 0, a: {} }, nm = senarai(p).filter(function (q) { return q.id === id; })[0].nama; z.n = Math.min(CONFIG.MAKS, Math.round((z.n + T.undi) * 10) / 10); z.a = z.a || {}; z.a[a] = idx(p); x.d[id] = z;
    var r = simpan(x, { ap: -T.ap }, T.nama + ' di DUN ' + nm); return r.ok ? { ok: true, mesej: T.nama + ' di DUN ' + nm + ': undi +' + T.undi + '%.' } : gagal(r);
  }

  /* ---------- pembangkang dalam sidang DUN ---------- */
  function pembangkang(p) { var k = p && p.kerusiNasional && p.kerusiNasional.dun, D = modul('MyPolitikDUN', 'dun.js'), g = D && D.sidangADUN ? D.sidangADUN(p) : null; return terlibat(p) && !!g && k.kerajaan < Math.floor(k.jumlah / 2) + 1 ? g : null; }
  function semakLawan(p, a) { var T = CONFIG.LAWAN[a], g = pembangkang(p), x = X(p), kc = p.tahun + '-' + p.bulan; if (!T || !g) { return 'Hanya ADUN pembangkang.'; } return !g.buka ? 'DUN tidak bersidang bulan ini.' : x.sidang.kunci === kc && x.sidang.buat.indexOf(a) >= 0 ? 'Sudah dilakukan dalam sidang ini.' : apKurang(p, T.ap); }
  function lawan(a) {
    var p = S().loadPlayer(), e = semakLawan(p, a); if (e) { return gagal(e); } var x = X(p), T = CONFIG.LAWAN[a], kc = p.tahun + '-' + p.bulan, kes = { ap: -T.ap }; if (x.sidang.kunci !== kc) { x.sidang = { kunci: kc, buat: [] }; } x.sidang.buat.push(a); x.pg = clamp(x.pg + T.pg, 0, 100); x.pgI = idx(p);
    if (T.akar) { kes.kesetiaan = { akarUmbi: T.akar, penentang: T.pagar }; } var r = simpan(x, kes, 'DUN: ' + T.nama); return r.ok ? { ok: true, mesej: T.nama + ': Pengaruh negeri +' + T.pg + (T.akar ? ', Akar Umbi +' + T.akar + ', Atas Pagar −2' : '') + '.' } : gagal(r);
  }

  /* ---------- kesan pilihan raya ---------- */
  /** Kerusi DUN tambahan daripada kerja di peta. Dikira langsung pada bulan pilihan raya, kemudian dibekukan. */
  function bonus(p, tahun, bulan, jumlah) {
    var x = p && p.ppn, kc = tahun + '-' + bulan; if (!x) { return 0; } if (x.beku && x.beku.kunci === kc) { return x.beku.n; } if (parseInt(p.tahun, 10) !== tahun || parseInt(p.bulan, 10) !== bulan) { return 0; }
    return x.asas && x.asas.kunci === kc ? Math.min(x.asas.n, Math.floor((jumlah || 0) * CONFIG.HAD)) : 0;
  }
  function nilai(p, jumlah) {
    var l = senarai(p), x = X(p), t = 0, pg = pembangkang(p) ? x.pg / CONFIG.PG : 0; if (!l) { return 0; }
    l.forEach(function (z) { var m = Math.max(1, Math.abs(z.jurang)); if (z.kami) { if (z.undi && z.jurang < CONFIG.SENGIT) { t += Math.min(1, z.undi / CONFIG.SENGIT) * CONFIG.TAHAN_F; } return; } var u = z.undi + (z.jurang > -CONFIG.SENGIT ? pg : 0); if (u > 0) { t += Math.min(1, u / m) * CONFIG.LAWAN_F * (m > 20 ? 0.5 : 1); } });
    return Math.min(Math.round(t), Math.floor((jumlah || l.length) * CONFIG.HAD));
  }
  function prosesBulan() {
    var p = S().loadPlayer(), x, ubah = false, kn = p && p.kerusiNasional, i; if (!p || p.tamat || !p.ppn) { return { peristiwa: [] }; } x = X(p); i = idx(p);
    if (kn && kn.dun && kn.tahun * 12 + kn.bulan >= i - 1 && (!x.beku || x.beku.kunci !== kn.tahun + '-' + kn.bulan)) { x.beku = { kunci: kn.tahun + '-' + kn.bulan, n: x.asas && x.asas.kunci === kn.tahun + '-' + kn.bulan ? x.asas.n : 0 }; x.d = {}; x.pg = Math.round(x.pg / 2); ubah = true; }
    var lama = x.asas ? x.asas.n : 0; Object.keys(x.d).forEach(function (k) { x.d[k].n = Math.round((x.d[k].n - CONFIG.SUSUT) * 10) / 10; if (x.d[k].n <= 0) { delete x.d[k]; } ubah = true; }); if (x.pg > 0 && (x.pgI || 0) < i - 1) { x.pg = Math.max(0, x.pg - 1); ubah = true; }
    /* nilai bulan ini dikunci dahulu: selepas kerusi baharu direkod, jurang setiap DUN berubah */
    var q = Object.assign({}, p, { ppn: x }); if (terlibat(p)) { x.asas = { kunci: p.tahun + '-' + p.bulan, n: senarai(q) ? nilai(q, kn.dun.jumlah) : lama }; } else { delete x.asas; } simpan(x); return { peristiwa: [] };
  }
  function keadaan(p) { var l = senarai(p); if (!l) { return null; } var x = X(p), g = pembangkang(p); return { negeri: p.kerusiNasional.dun.negeri, l: l, kira: ringkas(l), bonus: nilai(p, l.length), pg: x.pg, lawan: g ? Object.keys(CONFIG.LAWAN).map(function (a) { var T = CONFIG.LAWAN[a]; return { id: a, ikon: T.ikon, nama: T.nama, pg: T.pg, ap: T.ap, akar: T.akar || 0, sebab: semakLawan(p, a) }; }) : null }; }
  return { CONFIG: CONFIG, terlibat: terlibat, senarai: senarai, semak: semak, buat: buat, pembangkang: pembangkang, semakLawan: semakLawan, lawan: lawan, bonus: bonus, nilai: nilai, prosesBulan: prosesBulan, keadaan: keadaan };
});
