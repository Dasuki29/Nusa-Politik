/* ==========================================================================
   Nusa Politik — js/jemaah-rakan.js   (v17.04, maklum balas baris 369 dan 370, mockup v17-bentuk-kabinet dipersetujui)
   Permintaan dan kepuasan parti rakan semasa PM membentuk Jemaah Menteri (js/jemaah.js, js/jemaah-ui.js).
     - rakan(p): parti rakan dalam kerajaan mengikut kerusi, permintaan setiap satu (TPM, Menteri Kanan atau portfolio).
     - tanda(p, kolam): calon rakan dan Borneo diberi parti (calon.parti), padan dengan kaum nama.
     - puas(p, pilih, kolam): kepuasan setiap parti 0-100 bagi pilihan semasa.
     - Selepas diumumkan: kepuasan menjadi kepuasan blok di Pejabat PM (js/pm.js). Enam bulan kemudian rakan yang bawah 45 menjadi kurang puas.
   ANDAIAN: permintaan, kepuasan dan pecahan kerusi rakan ialah angka permainan, bukan pendirian parti sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikJemaahRakan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function cuba(f, d) { try { return f(); } catch (e) { return d; } }
  var CONFIG = { ASAS: 40, HUB: 0.2, TPM: 26, PORT: 18, LAIN: 7, LAIN_MAKS: 3, KANAN: 9, KURANG: 6, KERUSI: 9, TIMBALAN: 6, RENDAH: 30, NILAI: { bulan: 6, had: 45, turun: -5 }, KAUM: { UMNO: 'melayu', PAS: 'melayu', AMANAH: 'melayu', BERSATU: 'melayu', PEJUANG: 'melayu', MCA: 'cina', MIC: 'india' }, BORNEO: { GPS: 0.75, GRS: 0.25 } };
  var MAHU = ['Menteri Pendidikan', 'Menteri Kerja Raya', 'Menteri Kesihatan', 'Menteri Ekonomi', 'Menteri Pertahanan', 'Menteri Luar Negeri'];

  /** Parti rakan dalam kerajaan: [{ kod, n, jenis:'rakan'|'borneo', mahu:['tpm'|'kanan'|portfolio], pilih1 }] terbesar dahulu. */
  function rakan(p) {
    var PM = modul('MyPolitikPM', 'pm.js'), kb = cuba(function () { return PM.kerusiBlok(p); }, null), R = modul('MyPolitikRundingan', 'rundingan.js'), J = modul('MyPolitikJatuhRakan', 'jatuh-rakan.js'), g = cuba(function () { return R.gabPemain(p); }, null), kn = p.kerusiNasional || {}, out = [];
    if (!kb || kb.rakan + kb.borneo <= 0) { return out; }
    var w = {}, B = g && J ? J.CONFIG.BAHAGIAN[g] : null; if (B) { Object.keys(B).forEach(function (z) { if (z !== p.parti) { w[z] = B[z]; } }); }
    (kn.gabungan || []).forEach(function (z) { if (/^(PH|BN|PN)$/.test(z)) { w[z] = 28; } }); (kn.bil || []).forEach(function (z) { if (z.induk) { w[z.kod] = Math.max(1, z.n); } }); (p.pikat && Array.isArray(p.pikat.ahli) ? p.pikat.ahli : []).forEach(function (a) { w[a.kod] = Math.max(1, a.n); });
    if (!Object.keys(w).length) { w.RAKAN = 1; } var t = Object.keys(w).reduce(function (a, z) { return a + w[z]; }, 0);
    Object.keys(w).forEach(function (z) { var n = Math.round(kb.rakan * w[z] / t); if (n > 0) { out.push({ kod: z, n: n, jenis: 'rakan' }); } });
    Object.keys(CONFIG.BORNEO).forEach(function (z) { var n = Math.round(kb.borneo * CONFIG.BORNEO[z]); if (n > 0) { out.push({ kod: z, n: n, jenis: 'borneo' }); } });
    out.sort(function (a, b) { return b.n - a.n || (a.kod < b.kod ? -1 : 1); });
    var r = modul('MyPolitikSave', 'save.js').rngBerbenih(String(p.id) + '|jmrakan|' + kn.tahun + '|' + kn.bulan), sisa = MAHU.slice(), besar = out.filter(function (x) { return x.jenis === 'rakan'; })[0], bb = out.filter(function (x) { return x.jenis === 'borneo'; })[0];
    out.forEach(function (x) { x.mahu = []; if (x === besar && x.n >= 8) { x.mahu.push('tpm'); } if (x === bb && x.n >= 8) { x.mahu.push('tpm', 'kanan'); return; } if (x.n >= 6 && sisa.length) { x.mahu.push(sisa.splice(Math.floor(r() * sisa.length), 1)[0]); } else if (!x.mahu.length) { x.mahu.push('menteri'); } });
    return out;
  }
  function kaumNama(n) { return /\s(bin|binti)\s/i.test(n) ? 'melayu' : /\sa\/[lp]\s|\s(Singh|Kaur)\b/i.test(n) ? 'india' : 'cina'; }
  /** Beri parti kepada calon rakan dan Borneo (mengubah kolam). */
  function tanda(p, k) {
    var l = rakan(p); ['rakan', 'borneo'].forEach(function (j) {
      var ps = l.filter(function (x) { return x.jenis === j; }), ketua = (k.tpm || []).filter(function (c) { return c.jenis === j; })[0], jum = ps.reduce(function (a, x) { return a + x.n; }, 0), beri = {}; if (!ps.length) { return; }
      if (ketua) { ketua.parti = ps[0].kod; ketua.jawatan = 'Ketua parti'; if (j === 'rakan') { ketua.nama = padanNama(p, ketua); } }   // v17.39 (baris 474): Ketua UMNO tidak lagi bernama India
      k[j].forEach(function (c) { if (c.tetap) { beri[c.parti] = (beri[c.parti] || 0) + 1; } }); k[j].forEach(function (c, i) { if (c.tetap) { return; } var km = kaumNama(c.nama), m = ps.filter(function (x) { return j === 'borneo' || !CONFIG.KAUM[x.kod] || CONFIG.KAUM[x.kod] === km; }); if (!m.length) { m = ps.filter(function (x) { return !CONFIG.KAUM[x.kod]; }); } if (!m.length) { m = ps; } m = m.slice().sort(function (a, b) { return (b.n / jum * (i + 1) - (beri[b.kod] || 0)) - (a.n / jum * (i + 1) - (beri[a.kod] || 0)); }); c.parti = m[0].kod; if (j === 'rakan') { c.nama = padanNama(p, c); } beri[c.parti] = (beri[c.parti] || 0) + 1; });
    }); return l;
  }
  /** v17.29 (baris 423): nama mengikut kaum parti (MCA Cina, MIC India) jika kolam nama tidak sepadan. */
  function padanNama(p, c) {
    var km = CONFIG.KAUM[c.parti] || (c.jawatan === 'Ketua parti' && /^(BN|PN)$/.test(c.parti) ? 'melayu' : ''), D = modul('MyPolitikData', 'data.js'); if (!km || kaumNama(c.nama) === km || !D || !D.janaNama) { return c.nama; }
    var r = modul('MyPolitikSave', 'save.js').rngBerbenih(String(p.id) + '|jmpadan|' + c.id + '|' + c.nama), w = /^(Datin|Puan)|\b(binti|a\/p)\b/i.test(c.nama); return D.janaNama(r, w ? 'P' : 'L', /^(Dat|Tan Sri|Puan Sri)/.test(c.nama) ? 'dato' : null, { etnik: km });
  }
  /** v17.16: parti bagi seorang calon tunggal, padan dengan kaum namanya. '' jika tiada rakan jenis itu. */
  function partiNama(l, jenis, nama, i) { var ps = (l || []).filter(function (x) { return x.jenis === jenis; }), km = kaumNama(nama), m = ps.filter(function (x) { return jenis === 'borneo' || CONFIG.KAUM[x.kod] === km; }); if (!m.length) { m = ps.filter(function (x) { return !CONFIG.KAUM[x.kod]; }); } return m.length ? m[(Number(i) || 0) % m.length].kod : ''; }
  /** pl = pilihan dinormalkan (jemaah.js); cari(id) = calon. */
  function puas(p, pl, k, cari) {
    var l = tanda(p, k), hub = cuba(function () { return Number(modul('MyPolitikPRU', 'pru.js').getPRU(p).hubunganGabungan) || 50; }, 50), tp = [pl.tpm, pl.tpm2].map(function (i) { return i ? cari(i) : null; }), kn = pl.kanan || [];
    return l.map(function (x) {
      var s = CONFIG.ASAS + (hub - 50) * CONFIG.HUB, dapat = [], jaw = 0, tpm = tp.some(function (c) { return c && c.parti === x.kod; }), pr = Object.keys(pl.m).filter(function (nm) { var c = pl.m[nm] ? cari(pl.m[nm]) : null; return c && c.parti === x.kod; }), kan = kn.filter(function (nm) { return pr.indexOf(nm) >= 0; });
      [[pl.tpm, pl.tpmP], [pl.tpm2, pl.tpm2P]].forEach(function (z) { var c = z[0] ? cari(z[0]) : null; if (c && c.parti === x.kod && z[1]) { pr.push(z[1]); } });
      if (tpm) { s += CONFIG.TPM; dapat.push('tpm'); jaw++; } var mahuP = x.mahu.filter(function (m) { return pr.indexOf(m) >= 0; }); s += mahuP.length * CONFIG.PORT; dapat = dapat.concat(mahuP); if (kan.length) { dapat.push('kanan'); s += CONFIG.KANAN * Math.min(2, kan.length); if (x.mahu.indexOf('kanan') >= 0 && !tpm) { s += CONFIG.PORT * 0.6; } }
      if (pr.length) { dapat.push('menteri'); } var lain = pr.length - mahuP.length; s += Math.min(CONFIG.LAIN_MAKS, lain) * CONFIG.LAIN; jaw += pr.length; var patut = Math.max(1, Math.round(x.n / CONFIG.KERUSI)); s -= Math.max(0, patut - jaw) * CONFIG.KURANG; if (pl.timbalan && pl.timbalan[x.kod]) { s += CONFIG.TIMBALAN; }
      return Object.assign({}, x, { puas: Math.round(clamp(s, 0, 100)), jawatan: jaw, patut: patut, dapat: dapat, timbalan: !!(pl.timbalan && pl.timbalan[x.kod]), ok: x.mahu.some(function (m) { return dapat.indexOf(m) >= 0; }) });
    });
  }
  /** Purata berwajaran kepuasan blok 'rakan' dan 'borneo'. */
  function blok(l) { var o = {}; ['rakan', 'borneo'].forEach(function (j) { var a = l.filter(function (x) { return x.jenis === j; }), n = a.reduce(function (s, x) { return s + x.n; }, 0); if (n) { o[j] = Math.round(a.reduce(function (s, x) { return s + x.puas * x.n; }, 0) / n); } }); return o; }
  return { CONFIG: CONFIG, rakan: rakan, tanda: tanda, puas: puas, partiNama: partiNama, kaumNama: kaumNama, blok: blok };
});
