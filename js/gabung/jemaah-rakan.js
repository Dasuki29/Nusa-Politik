/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/jemaah-rakan.js */
;/* ==========================================================================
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
/* js/jemaah.js */
;/* ==========================================================================
   Nusa Politik — js/jemaah.js   (v12.1)
   Jemaah Menteri: Perdana Menteri memilih menteri bagi 8 portfolio utama (3 calon setiap satu); 21 portfolio lain
   diisi automatik. Semua pemain dalam kerajaan boleh melihat senarai Jemaah Menteri (watak rekaan).

   Kesan (mockup v12 dipersetujui pengguna; nombor andaian permainan):
     - purata Kecekapan  -> Penarafan Tadbir Urus awal = 40 + Kecekapan x 0.3
     - purata Kesetiaan  -> Tekanan Politik setiap bulan: >= 60: -2, 45-59: 0, < 45: +2
     - kuota rakan gabungan (bukan parti anda) sekurang-kurangnya 3/8; setiap kekurangan: Hubungan Gabungan -10
     - wakil Sabah/Sarawak sekurang-kurangnya 2/8; jika kurang: Hubungan Gabungan -5
       (ANDAIAN: tiada statistik sokongan wilayah dalam permainan, jadi dipetakan kepada hubungan dengan rakan Borneo)
     - melantik pencabar dalam parti: kuasa semua pencabar (js/rival.js) -15%
     - rombakan kabinet: sekali setahun, 3 AP
   v13.46 (maklum balas baris 25, mockup dipersetujui):
     - PM memilih TPM: Timbalan Presiden (tradisi, Kesetiaan +10), Naib Presiden, ketua parti rakan (Hubungan Gabungan +8)
       atau ketua rakan Sabah/Sarawak (Hubungan +5, dikira wakil Borneo). Timbalan Presiden bukan TPM: Kesetiaan -15, kuasa pencabar +10%.
     - PM boleh mengisi semua 29 portfolio (8 utama wajib, 21 lain pilihan; dibiar = automatik).
     - calon parti sendiri daripada struktur parti (js/organisasi.js): Timbalan Presiden, Naib Presiden, ketua sayap,
       pegawai Pusat dan Ahli MKT. Seorang satu jawatan. Naib Presiden / ketua sayap tidak dilantik: Kesetiaan -3 setiap seorang.
     - pilih: { tpm: id, m: { portfolio: id } } (tatasusunan indeks lama bagi 8 slot masih diterima).
   State: p.jemaah = { kunci, umum, rombak, tahunRombak, pilih:{tpm, m:{portfolio: id}} (lama: [8]), senarai:[{portfolio, menteri, timbalan, jenis, jenisT}], kecekapan, kesetiaan, rakan, borneo, pencabar }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikJemaah = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function D() { return modul('MyPolitikData', 'data.js'); }
  function KD() { return modul('MyPolitikKabinetData', 'kabinet-data.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  var CONFIG = {
    UTAMA: ['Menteri Kewangan', 'Menteri Dalam Negeri', 'Menteri Pertahanan', 'Menteri Pendidikan', 'Menteri Kesihatan', 'Menteri Luar Negeri', 'Menteri Ekonomi', 'Menteri Kerja Raya'],
    MUNGKIR_TPM: 15, KUOTA_RAKAN: 3, KUOTA_BORNEO: 2, PENALTI_RAKAN: 10, PENALTI_BORNEO: 5,
    TADBIR_ASAS: 40, TADBIR_FAKTOR: 0.3,
    TEKANAN: { tinggi: -2, sederhana: 0, rendah: 2 }, SETIA_TINGGI: 60, SETIA_SEDERHANA: 45,
    PENCABAR_KURANG: 0.15, ROMBAK_AP: 3, BIL_PENCABAR: 2,
    ETNIK_RAKAN: { melayu: 0.4, cina: 0.4, india: 0.2 },
    TPM_TRADISI: 10, TPM_LANGKAU: 15, TPM_PENCABAR: 0.10, TPM_HUB_RAKAN: 8, TPM_HUB_BORNEO: 5, PEMIMPIN_TERTINGGAL: 3, SAYA: { elaun: 2000, stress: 2 }, TPM2: { setia: -3 }, KANAN: { maks: 4, setia: 2, rizab: 0.1 }, TIMBALAN: { maks: 2, setia: -1 }, PUJUK: { ap: 1, faktor: 0.5 },   // v13.46: andaian (mockup baris 25)
    TEKNOKRAT_MAKS: 4, TEKNOKRAT_PERWAKILAN: 2   // v14.22: teknokrat dilantik Senator (kesetiaan perwakilan -2 setiap seorang)
  };
  var JENIS_LABEL = { anda: 'Parti anda', rakan: 'Rakan gabungan', borneo: 'Sabah/Sarawak', teknokrat: '🎓 Teknokrat · Senator baharu' };

  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : (p.kabinet || {}); }
  function adalahPM(p) { return !!p && kab(p).roleLevel === 'PERDANA_MENTERI'; }
  function dalamKerajaan(p) { var k = p ? kab(p) : null; return !!(k && k.hasGovernmentRole && ['TIMBALAN_MENTERI', 'MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI'].indexOf(k.roleLevel) >= 0); }
  /** v16.27 (maklum balas baris 122): senarai kabinet untuk semua ahli gabungan kerajaan, bukan pemegang jawatan sahaja. */
  function gabunganMemerintah(p) { var kn = p && p.kerusiNasional, P = modul('MyPolitikPRU', 'pru.js'), n = P && P.getPRU ? P.getPRU(p).nasional : null; return !!(kn && kn.kerajaan && !(n && !n.selesai) && !(n && n.hasil === 'PEMBANGKANG' && n.tahun === kn.tahun && n.bulan === kn.bulan)); }
  /** Kunci penggal: lantikan kerajaan persekutuan terakhir (tahun-bulan). */
  function kunciPenggal(p) {
    var sj = (kab(p).sejarah || []).filter(function (x) { return x && x.hasil === 'dilantik'; }), x = sj[sj.length - 1];
    var kn = p.kerusiNasional; if (kn && kn.tahun && !adalahPM(p) && !(x && x.tahun * 12 + x.bulan > kn.tahun * 12 + kn.bulan && dalamKerajaan(p))) { return kn.tahun + '-' + kn.bulan; }   // v16.27: kunci PRU, supaya nama menteri tidak bertukar apabila pemain dilantik
    return x ? x.tahun + '-' + x.bulan : String(p.tahun || '');
  }
  var thnNama = null;   // v16.09: nama menteri ikut tahun penggal, bukan tahun semasa (dahulu bertukar setiap Januari bagi pemain bukan PM)
  function rngUntuk(p, garam) { var Sv = S(); thnNama = parseInt(kunciPenggal(p), 10) || null; return Sv.rngBerbenih(String(p.id || p.nama || 'nusa') + '|jemaah|' + garam); }
  function senaraiPortfolio() { var d = KD(); return d && d.menteri && d.menteri.length ? d.menteri.map(function (m) { return m.nama; }) : CONFIG.UTAMA.slice(); }
  /** v13.42 (maklum balas baris 32): menteri rakan gabungan termasuk wakil Cina dan India (cth MCA, MIC, DAP). ANDAIAN: Melayu 40%, Cina 40%, India 20%. */
  function etnikRakan(x) { return x < CONFIG.ETNIK_RAKAN.melayu ? 'melayu' : x < CONFIG.ETNIK_RAKAN.melayu + CONFIG.ETNIK_RAKAN.cina ? 'cina' : 'india'; }
  function nama(rng, jenis, gelar) {
    var d = D(), j = rng() < 0.75 ? 'L' : 'P';
    if (!d || !d.janaNama) { return 'Pemimpin NPC'; }
    var n = d.janaNama(rng, j, gelar ? 'dato' : null, { tahun: thnNama, etnik: jenis === 'borneo' ? (rng() < 0.6 ? 'dayak' : 'melayu') : jenis === 'rakan' ? etnikRakan(rng()) : undefined });   // 'anda': ikut kaum parti pemain (cth DAP / MCA)
    return n.replace(/^Datin( Paduka)? /, "Dato' ");                // menteri wanita memegang gelaran sendiri (bukan gelaran isteri)
  }
  function bulat(n) { return Math.round(n); }
  /** v16.25 (maklum balas baris 120): portfolio Hal Ehwal Agama (Menteri dan Timbalan) dipegang orang Islam. rng berasingan supaya nama jawatan lain tidak berubah. */
  function portfolioAgama(nm) { return /Hal Ehwal Agama/.test(String(nm || '')); }
  function orangIslam(n) { return /\s(bin|binti|bt|bte)\s/i.test(String(n || '')); }
  function namaIslam(p, garam, gelar) { var r = rngUntuk(p, 'agama|' + garam), d = D(), n = ''; for (var i = 0; i < 12; i++) { n = d && d.janaNama ? d.janaNama(r, 'L', gelar ? 'dato' : null, { tahun: thnNama, etnik: 'melayu' }) : 'Pemimpin NPC'; if (orangIslam(n)) { break; } } return n; }
  function betulAgama(p, l) {
    return l ? l.map(function (r) {
      if (!portfolioAgama(r.portfolio)) { return r; } var m = r.menteri && !orangIslam(r.menteri), t = r.timbalan && !orangIslam(r.timbalan); if (!m && !t) { return r; }
      var x = Object.assign({}, r), g = kunciPenggal(p); if (m) { x.menteri = namaIslam(p, 'm|' + g, true); delete x.jawatanParti; } if (t) { x.timbalan = namaIslam(p, 't|' + g, false); } return x;
    }) : l;
  }

  function JR() { return modul('MyPolitikJemaahRakan', 'jemaah-rakan.js'); }
  function ORG() { return modul('MyPolitikOrganisasi', 'organisasi.js'); }
  function antara(r, a, b) { return bulat(a + r() * (b - a)); }
  /** v13.46: kolam calon parti sendiri daripada struktur Pusat (deterministik bagi setiap penggal / rombakan). */
  function kolamParti(p, rng) {
    var O = ORG(), out = [], dilihat = {};
    var st = null; try { st = O && O.getStruktur ? O.getStruktur(p) : null; } catch (e) { st = null; }
    var b = st && st.induk && st.induk.pusat;
    function tambah(x, kat, kec, kes) {
      if (!x || x.pemain || !x.nama || dilihat[x.nama]) { return; }
      dilihat[x.nama] = 1;
      out.push({ id: 's:' + out.length, nama: x.nama, jawatan: x.jawatan, jenis: 'anda', kat: kat, kecekapan: antara(rng, kec[0], kec[1]), kesetiaan: antara(rng, kes[0], kes[1]), pencabar: false });
    }
    if (b) {
      tambah(b.naib && b.naib.kod === 'timbalan_presiden' ? b.naib : b.timbalan, 'tp', [60, 85], [50, 75]);
      (b.tambahan || []).forEach(function (x) {
        var j = String(x.jawatan || ''), kat = /^Naib Presiden/.test(j) ? 'np' : /^Ketua (Wanita|Pemuda|Puteri|Putera)/.test(j) ? 'sayap' : 'peg';
        tambah(x, kat, kat === 'peg' ? [50, 82] : [55, 88], kat === 'peg' ? [60, 88] : [50, 85]);
      });
      // UMNO: ketua sayap sudah dalam senarai pegawai Pusat; parti lain: ambil ketua sayap Pusat
      var PT = modul('MyPolitikParti', 'parti.js'), sayapParti = PT && PT.SENARAI && PT.SENARAI[p.parti] && PT.SENARAI[p.parti].sayap;
      if (!out.some(function (x) { return x.kat === 'sayap'; })) Object.keys((st && st.sayap) || {}).filter(function (w) { return !sayapParti || sayapParti.indexOf(w) >= 0; }).forEach(function (w) { var k = st.sayap[w] && st.sayap[w].peringkat && st.sayap[w].peringkat.pusat && st.sayap[w].peringkat.pusat.ketua; if (k) { tambah(k, 'sayap', [55, 85], [50, 85]); } });
      (b.ajk || []).forEach(function (x) { tambah(x, 'mkt', [45, 85], [40, 85]); });
    }
    if (!out.length) {                                                        // tiada struktur: nama rawak (sama seperti sebelum v13.46)
      for (var i = 0; i < 12; i++) { out.push({ id: 's:' + i, nama: nama(rng, 'anda', true), jawatan: 'Pemimpin parti', jenis: 'anda', kat: 'mkt', kecekapan: antara(rng, 52, 90), kesetiaan: antara(rng, 58, 88), pencabar: false }); }
    }
    var calonP = out.filter(function (x) { return x.kat === 'np' || x.kat === 'mkt'; }), n = 0;
    while (n < Math.min(CONFIG.BIL_PENCABAR, calonP.length)) { var c = calonP[Math.floor(rng() * calonP.length)]; if (!c.pencabar) { c.pencabar = true; c.kecekapan = antara(rng, 60, 75); c.kesetiaan = antara(rng, 22, 36); n++; } }
    return out;
  }
  /** v17.28 (baris 406): setiap parti rakan ada sekurang-kurangnya dua calon, supaya permintaannya boleh dipenuhi. */
  function lengkapRakan(p, kl, l) {
    (l || []).filter(function (x) { return x.jenis === 'rakan' && x.kod !== 'RAKAN'; }).forEach(function (x) {
      var km = JR().CONFIG.KAUM[x.kod], ada = kl.rakan.filter(function (c) { return c.parti === x.kod; }).length, r = rngUntuk(p, 'rakan2|' + x.kod + '|' + garamCalon(p));
      for (var i = ada; i < 2; i++) { var d = D(), nm = km === 'melayu' ? namaIslam(p, 'rakan2|' + x.kod + i + '|' + garamCalon(p), true) : d && d.janaNama ? d.janaNama(r, 'L', 'dato', { tahun: thnNama, etnik: km || etnikRakan(r()) }) : 'Pemimpin NPC';
        kl.rakan.push({ id: 'r:' + x.kod + i, nama: nm, jawatan: 'Rakan gabungan', jenis: 'rakan', kat: 'rakan', kecekapan: antara(r, 52, 90), kesetiaan: antara(r, 38, 70), pencabar: false, parti: x.kod }); }
    }); kl.rakan.forEach(function (c) { if (c.parti) { c.tetap = true; } });   // agihan tidak berubah apabila ditanda semula
  }
  function garamCalon(p) { var j = p.jemaah || {}; return kunciPenggal(p) + '|' + (j.tahunRombak || 0); }
  /** v13.46: semua calon: parti (struktur), rakan (8), Borneo (8), dan ketua rakan / Borneo untuk TPM. */
  function kolam(p) {
    var rng = rngUntuk(p, 'kolam|' + garamCalon(p)), parti = kolamParti(p, rng), rakan = [], borneo = [];
    for (var i = 0; i < CONFIG.UTAMA.length; i++) {
      rakan.push({ id: 'r:' + i, nama: nama(rng, 'rakan', true), jawatan: 'Rakan gabungan', jenis: 'rakan', kat: 'rakan', kecekapan: antara(rng, 52, 90), kesetiaan: antara(rng, 38, 70), pencabar: false });
      borneo.push({ id: 'b:' + i, nama: nama(rng, 'borneo', true), jawatan: 'Sabah/Sarawak', jenis: 'borneo', kat: 'borneo', kecekapan: antara(rng, 52, 90), kesetiaan: antara(rng, 38, 70), pencabar: false });
    }
    var tpmR = { id: 't:r', nama: nama(rng, 'rakan', true).replace(/^Dato' /, "Dato' Sri "), jawatan: 'Presiden parti rakan', jenis: 'rakan', kat: 'ketua_rakan', kecekapan: antara(rng, 65, 85), kesetiaan: antara(rng, 45, 65), pencabar: false };
    var tpmB = { id: 't:b', nama: nama(rng, 'borneo', true), jawatan: 'Ketua rakan Sabah/Sarawak', jenis: 'borneo', kat: 'ketua_borneo', kecekapan: antara(rng, 60, 80), kesetiaan: antara(rng, 45, 65), pencabar: false };
    var rt = rngUntuk(p, 'tekno|' + garamCalon(p)), LATAR = ['Bekas Ketua Ekonomi Bank', 'Bekas CEO GLC', 'Profesor universiti awam', 'Bekas Ketua Setiausaha', 'Pakar kesihatan awam', 'Bekas diplomat kanan', 'Tokoh korporat', 'Bekas Ketua Hakim Mahkamah'], tekno = [];   // v14.22
    for (var t = 0; t < CONFIG.UTAMA.length; t++) { tekno.push({ id: 'k:' + t, nama: nama(rt, 'rakan', true), jawatan: LATAR[t % LATAR.length], jenis: 'teknokrat', kat: 'teknokrat', kecekapan: antara(rt, 78, 95), kesetiaan: antara(rt, 30, 50), pencabar: false }); }
    var kl = { parti: parti, rakan: rakan, borneo: borneo, tpm: [tpmR, tpmB], teknokrat: tekno }; if (JR() && adalahPM(p)) { try { lengkapRakan(p, kl, JR().tanda(p, kl)); } catch (eJ) { /* abai */ } } return kl;   // v17.04: parti setiap calon rakan
  }
  function semuaCalon(k) { return k.parti.concat(k.rakan, k.borneo, k.tpm, k.teknokrat || []); }
  function cariCalon(k, id) { return semuaCalon(k).filter(function (x) { return x.id === id; })[0] || null; }
  /** Calon TPM: Timbalan Presiden, Naib Presiden paling cekap, ketua parti rakan, ketua rakan Borneo. */
  function calonTPM(p, k) {
    k = k || kolam(p);
    var tp = k.parti.filter(function (x) { return x.kat === 'tp'; })[0], np = k.parti.filter(function (x) { return x.kat === 'np'; }).sort(function (a, b) { return b.kecekapan - a.kecekapan; })[0];
    return [tp, np, k.tpm[0], k.tpm[1]].filter(Boolean);
  }

  /** 8 slot portfolio utama, setiap satu 3 calon (parti, rakan, Borneo). Deterministik bagi setiap penggal / rombakan. */
  function calon(p) {
    var k = kolam(p), rng = rngUntuk(p, 'slot|' + garamCalon(p));
    var parti = k.parti.filter(function (x) { return x.kat !== 'tp'; });
    return CONFIG.UTAMA.map(function (portfolio, i) {
      var c = [parti[i % Math.max(1, parti.length)] || k.parti[0], k.rakan[i], k.borneo[i]];
      for (var m = c.length - 1; m > 0; m--) { var t = Math.floor(rng() * (m + 1)), x = c[m]; c[m] = c[t]; c[t] = x; }   // susunan rawak tetap
      if (k.teknokrat && k.teknokrat[i]) { c.push(k.teknokrat[i]); }   // v14.22: calon teknokrat (dilantik Senator) sentiasa di hujung
      return { portfolio: portfolio, calon: c };
    });
  }
  /** Tukar pilihan (tatasusunan indeks lama atau objek baharu) kepada { tpm, m }. */
  function normal(p, pilih, k) {
    if (Array.isArray(pilih)) {
      var sl = calon(p), m = {}, tp = calonTPM(p, k)[0];
      sl.forEach(function (s, i) { var n = pilih[i]; if (n != null && s.calon[n]) { m[s.portfolio] = s.calon[n].id; } });
      return { tpm: tp ? tp.id : null, m: m, lama: true };
    }
    pilih = pilih || {};
    /* v17.04: TPM kedua, portfolio TPM, Menteri Kanan, timbalan untuk rakan, pujuk pemimpin parti */
    var o = { tpm: pilih.tpm || null, m: Object.assign({}, pilih.m || {}), tpm2: pilih.tpm && pilih.tpm2 && pilih.tpm2 !== pilih.tpm ? pilih.tpm2 : null, timbalan: Object.assign({}, pilih.timbalan || {}), pujuk: !!pilih.pujuk }, sah = senaraiPortfolio();
    o.tpmP = o.tpm && sah.indexOf(pilih.tpmP) >= 0 ? pilih.tpmP : null; o.tpm2P = o.tpm2 && sah.indexOf(pilih.tpm2P) >= 0 && pilih.tpm2P !== o.tpmP ? pilih.tpm2P : null; [o.tpmP, o.tpm2P].forEach(function (z) { if (z) { delete o.m[z]; } });   // v17.32 (baris 437): termasuk Menteri Kewangan
   
    Object.keys(o.m).forEach(function (nm) { if (o.m[nm] === 'saya' && nm !== 'Menteri Kewangan') { delete o.m[nm]; } }); o.kanan = (pilih.kanan || []).filter(function (nm, i, a) { return a.indexOf(nm) === i && o.m[nm] && o.m[nm] !== 'saya'; }).slice(0, CONFIG.KANAN.maks); return o;
  }
  function perluBentuk(p) {
    if (!adalahPM(p)) { return false; }
    var j = p.jemaah;
    return !j || j.kunci !== kunciPenggal(p) || !j.umum;
  }

  /** Ringkasan pilihan (untuk meter pratonton dan umumkan). */
  function nilai(p, pilihIn) {
    var k = kolam(p), pl = normal(p, pilihIn, k), ids = [], dup = [];
    function ambil(id) { if (!id) { return null; } if (ids.indexOf(id) >= 0) { if (dup.indexOf(id) < 0) { dup.push(id); } } else { ids.push(id); } return cariCalon(k, id); }
    var tpm = ambil(pl.tpm), tpm2 = ambil(pl.tpm2), saya = pl.m['Menteri Kewangan'] === 'saya', utama = CONFIG.UTAMA.map(function (nm) { return pl.tpmP === nm ? tpm : pl.tpm2P === nm ? tpm2 : pl.m[nm] === 'saya' ? null : ambil(pl.m[nm]); }), dipilih = utama.filter(Boolean), bilU = dipilih.length + (saya ? 1 : 0);
    var lain = Object.keys(pl.m).filter(function (nm) { return CONFIG.UTAMA.indexOf(nm) < 0; }).map(function (nm) { return ambil(pl.m[nm]); }).filter(Boolean);
    var semua = dipilih.concat(lain, tpm ? [tpm] : [], tpm2 ? [tpm2] : []).filter(function (c, i, a) { return a.indexOf(c) === i; }), n = semua.length || 1;
    var cek = bulat(semua.reduce(function (a, c) { return a + c.kecekapan; }, 0) / n), set = bulat(semua.reduce(function (a, c) { return a + c.kesetiaan; }, 0) / n);
    var tp = k.parti.filter(function (x) { return x.kat === 'tp'; })[0] || null, tpTPM = !!(tp && ((tpm && tpm.id === tp.id) || (tpm2 && tpm2.id === tp.id)));
    var MJ0 = modul('MyPolitikMeja', 'meja.js'), pj0 = MJ0 ? MJ0.perjanjian(p) : null, tpLangkau = !!(tp && tpm && !tpTPM && !pl.lama) && !(pj0 && pj0.tpm);   // v16.26: TPM dijanjikan kepada rakan
    var pemimpin = k.parti.filter(function (x) { return x.kat === 'np' || x.kat === 'sayap'; }), tertinggal = pemimpin.filter(function (x) { return ids.indexOf(x.id) < 0; });
    var npDalam = k.parti.filter(function (x) { return x.kat === 'np' && ids.indexOf(x.id) >= 0; }).length, npJumlah = k.parti.filter(function (x) { return x.kat === 'np'; }).length;
    var adjSetia = pl.lama ? 0 : (tpTPM ? CONFIG.TPM_TRADISI : tpLangkau ? -CONFIG.TPM_LANGKAU : 0) - Math.round(tertinggal.length * CONFIG.PEMIMPIN_TERTINGGAL * (pl.pujuk ? CONFIG.PUJUK.faktor : 1)) + (tpm2 ? CONFIG.TPM2.setia : 0) + (pl.kanan || []).filter(function (nm) { var c = cariCalon(k, pl.m[nm]); return c && c.jenis === 'anda'; }).length * CONFIG.KANAN.setia + Object.keys(pl.timbalan || {}).filter(function (z) { return pl.timbalan[z]; }).length * CONFIG.TIMBALAN.setia;
    if (semua.length) { set = clamp(set + adjSetia, 0, 100); }
    var tekno = semua.filter(function (c) { return c.jenis === 'teknokrat'; }).length;   // v14.22
    var rakan = dipilih.filter(function (c) { return c.jenis === 'rakan' || c.jenis === 'borneo'; }).length, borneo = dipilih.filter(function (c) { return c.jenis === 'borneo'; }).length + [tpm, tpm2].filter(function (c) { return c && c.jenis === 'borneo' && dipilih.indexOf(c) < 0; }).length;
    var tekanan = set >= CONFIG.SETIA_TINGGI ? CONFIG.TEKANAN.tinggi : set >= CONFIG.SETIA_SEDERHANA ? CONFIG.TEKANAN.sederhana : CONFIG.TEKANAN.rendah;
    var MJ = modul('MyPolitikMeja', 'meja.js'), pj = MJ ? MJ.perjanjian(p) : null, kuotaR = Math.min(6, Math.max(CONFIG.KUOTA_RAKAN, pj ? pj.menteri : 0)), katT = pj && pj.tpm ? (/^(GPS|GRS)$/.test(pj.tpm) ? 'ketua_borneo' : 'ketua_rakan') : null, mungkir = !!(katT && tpm && tpm.kat !== katT && !(tpm2 && tpm2.kat === katT));   // v16.26: perjanjian gabungan
    var penaltiHub = (mungkir ? CONFIG.MUNGKIR_TPM : 0) + Math.max(0, kuotaR - rakan) * CONFIG.PENALTI_RAKAN + (borneo < CONFIG.KUOTA_BORNEO ? CONFIG.PENALTI_BORNEO : 0);
    var bonusHub = [tpm, tpm2].reduce(function (a, c) { return a + (c && c.kat === 'ketua_rakan' ? CONFIG.TPM_HUB_RAKAN : c && c.kat === 'ketua_borneo' ? CONFIG.TPM_HUB_BORNEO : 0); }, 0), pihak = []; if (JR() && !pl.lama) { try { pihak = JR().puas(p, pl, k, function (id) { return cariCalon(k, id); }); } catch (eP) { pihak = []; } }
    var pencabarTiada = k.parti.filter(function (x) { return x.pencabar && ids.indexOf(x.id) < 0; });
    return { saya: saya, tpm2: tpm2, pihak: pihak, lengkap: bilU === CONFIG.UTAMA.length && !!tpm && !dup.length, kuotaRakan: kuotaR, janjiTPM: pj && pj.tpm || null, mungkir: mungkir, bil: bilU, bilLain: lain.length, kecekapan: semua.length ? cek : 0, kesetiaan: semua.length ? set : 0, rakan: rakan, borneo: borneo,
      tadbir: bulat(CONFIG.TADBIR_ASAS + (semua.length ? cek : 0) * CONFIG.TADBIR_FAKTOR), tekananBulanan: tekanan, penaltiHubungan: penaltiHub, bonusHubungan: bonusHub,
      pencabar: semua.filter(function (c) { return c.pencabar; }).length, tpm: tpm, tp: tp, tpTPM: tpTPM, tpLangkau: tpLangkau, npDalam: npDalam, npJumlah: npJumlah,
      tertinggal: tertinggal.map(function (x) { return x.jawatan; }), pencabarTiada: pencabarTiada.map(function (x) { return x.jawatan; }),
      duplikat: dup.map(function (id) { var c = cariCalon(k, id); return c ? c.nama : id; }), pilih: pl, teknokrat: tekno };
  }

  /** v16.15 (maklum balas baris 105): bahagian kerusi kerajaan milik parti pemain. kecil = parti kecil dalam kerajaan: PM daripada rakan, menteri ikut bilangan kerusi. */
  function bahagianParti(p) {
    var kn = p && p.kerusiNasional, a = kn ? Number(kn.parti) || 0 : 0, r = kn ? Number(kn.rakan) || 0 : 0, PR = modul('MyPolitikPRU', 'pru.js'), n = PR && PR.getPRU ? PR.getPRU(p).nasional : null;
    if (!kn || !kn.kerajaan || a + r <= 0) { return { kecil: false, had: 999 }; }
    var kecil = a / (a + r) < 0.34; return { kecil: kecil, pmRakan: kecil || !!(n && n.rakanPM), bahagi: a / (a + r), had: kecil ? Math.max(0, a - 1) : 999 };
  }
  /** v17.08: Presiden parti pemain; jika pemain sendiri Presiden, Timbalan Presiden. */
  function ketuaParti(p) {
    var O = modul('MyPolitikOrganisasi', 'organisasi.js'), b = null; try { b = O.pusat(p); } catch (e) { b = null; } if (!b) { return null; }
    var x = [b.ketua, b.timbalan, b.naib].filter(function (z) { return z && z.nama && !z.pemain && z.nama !== p.nama; })[0]; return x ? { nama: x.nama, jawatan: x.jawatan } : null;
  }
  /** Senarai penuh Jemaah Menteri (29 portfolio + PM/TPM). pilihan: { 'Timbalan Perdana Menteri': calon, portfolio: calon } (jika ada). */
  function binaSenarai(p, garam, pilihan) {
    var rng = rngUntuk(p, 'senarai|' + garam), k = kab(p), port = senaraiPortfolio(), out = [];
    pilihan = pilihan || {};
    var pm = k.roleLevel === 'PERDANA_MENTERI', tpm = k.roleLevel === 'TIMBALAN_PM', bp = pm ? { kecil: false, had: 999 } : bahagianParti(p), baki = bp.had, jpm = pm || !bp.pmRakan ? 'anda' : 'rakan';
    function jenisRawak() {
      var r = rng(); if (!bp.kecil) { return r < 0.6 ? 'anda' : r < 0.85 ? 'rakan' : 'borneo'; }
      var a = Math.min(0.34, bp.bahagi * 1.3); if (r < a && baki > 0) { baki--; return 'anda'; } return r < a + (1 - a) * 0.72 ? 'rakan' : 'borneo';
    }
    var nPM = nama(rng, jpm, true), kPM = pm ? null : jpm === 'anda' ? ketuaParti(p) : { jawatan: 'Presiden parti rakan' };   // v17.08 (baris 363): PM NPC memegang jawatan parti
    out.push({ portfolio: 'Perdana Menteri', menteri: pm ? null : kPM && kPM.nama || nPM, jenis: jpm, jawatanParti: kPM ? kPM.jawatan : undefined, anda: pm });
    var jt = rng() < 0.5 ? 'borneo' : 'rakan', ct = pilihan['Timbalan Perdana Menteri'], nt = nama(rng, jt, true);
    var ct2 = pilihan['Timbalan Perdana Menteri Kedua'];
    out.push({ portfolio: 'Timbalan Perdana Menteri', menteri: tpm ? null : ct ? ct.nama : nt, jenis: tpm ? 'anda' : ct ? ct.jenis : jt, jawatanParti: ct && ct.jenis === 'anda' ? ct.jawatan : undefined, anda: tpm });
    if (ct2) { out.push({ portfolio: 'Timbalan Perdana Menteri Kedua', menteri: ct2.nama, jenis: ct2.jenis, jawatanParti: ct2.jenis === 'anda' ? ct2.jawatan : undefined, parti: ct2.parti, anda: false }); }   // v17.04
    port.forEach(function (nm) {
      var u = pilihan[nm] || null;
      var jm = u ? u.jenis : (/Sabah dan Sarawak/.test(nm) ? 'borneo' : jenisRawak()), jtm = jenisRawak(), na = nama(rng, jm, true);
      var r = { portfolio: nm, menteri: u ? u.nama : na, jenis: jm, timbalan: nama(rng, jtm, false), jenisT: jtm };
      if (u && u.jenis === 'anda') { r.jawatanParti = u.jawatan; } if (u && u.parti) { r.parti = u.parti; } if (u && u.id === 'saya') { r.menteri = null; r.anda = true; r.ganti = na; } if (pilihan._kanan && pilihan._kanan.indexOf(nm) >= 0) { r.kanan = true; }   // v17.04
      if ((k.roleLevel === 'MENTERI_PENUH' && k.portfolioName === nm) || (tpm && k.rangkap && k.rangkap.nama === nm)) { r.menteri = null; r.jenis = 'anda'; r.anda = true; }   // v14.37: TPM merangkap portfolio
      if (k.roleLevel === 'TIMBALAN_MENTERI' && k.portfolioName === nm.replace(/^Menteri /, 'Timbalan Menteri ')) { r.timbalan = null; r.jenisT = 'anda'; r.andaT = true; }
      out.push(r);
    });
    return out;
  }
  /** v16.29: anak pemain yang dilantik Menteri (js/keluarga-pilihan.js) menggantikan nama NPC portfolio itu. */
  function anakMenteri(p, l) {
    var a = l && p.keluarga && Array.isArray(p.keluarga.anak) ? p.keluarga.anak.filter(function (z) { return z.lantik && z.lantik.kod === 'menteri'; })[0] : null; if (!a) { return l; }
    return l.map(function (r) { if (r.portfolio !== a.lantik.portfolio || r.anda || r.jenis === 'anda' && r.menteri === p.nama) { return r; } var x = Object.assign({}, r, { menteri: a.nama }); delete x.jawatanParti; return x; });
  }
  /** v16.56 (baris 183): Menteri yang digugurkan selepas usul Dewan diganti (js/rapor.js). */
  function senarai(p) { var l = senaraiAsal(p), R = l && p.rapor ? modul('MyPolitikRapor', 'rapor.js') : null; l = R ? R.pasang(p, l) : l; var KPm = l ? modul('MyPolitikKeluargaPolitik', 'keluarga-politik.js') : null; return KPm && KPm.pasang ? KPm.pasang(p, l, false) : l; }
  /** v17.04: PM merangkap Menteri Kewangan dipaparkan sebagai "Anda"; jika dilepaskan kemudian, pengganti NPC. */
  function rangkapPM(p, l) { var kr = kab(p).rangkap, ya = !!(kr && kr.id === 'mof'); return l.map(function (r) { if (r.portfolio !== 'Menteri Kewangan' || !!r.anda === ya) { return r; } var x = Object.assign({}, r); if (ya) { x.ganti = r.menteri; x.menteri = null; x.anda = true; } else { x.menteri = r.ganti || nama(rngUntuk(p, 'gantiMOF'), 'anda', true); delete x.anda; } return x; }); }
  function senaraiAsal(p) {
    if (!dalamKerajaan(p) && !gabunganMemerintah(p)) { return null; }
    var j = p.jemaah;
    if (adalahPM(p) && j && j.umum && j.kunci === kunciPenggal(p) && j.senarai) { return anakMenteri(p, betulAgama(p, rangkapPM(p, j.senarai))); }
    return anakMenteri(p, betulAgama(p, binaSenarai(p, kunciPenggal(p), null)));
  }

  function umumkan(pilih) {
    var Sv = S(), p = Sv && Sv.loadPlayer();
    if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri boleh membentuk Jemaah Menteri.' }; }
    if (!perluBentuk(p)) { return { ok: false, ralat: 'Jemaah Menteri penggal ini sudah diumumkan.' }; }
    var n = nilai(p, pilih);
    if (n.duplikat.length) { return { ok: false, ralat: 'Seorang hanya boleh memegang satu jawatan: ' + n.duplikat.join(', ') + '.' }; }
    if (!n.tpm) { return { ok: false, ralat: 'Pilih Timbalan Perdana Menteri.' }; }
    if (!n.lengkap) { return { ok: false, ralat: 'Pilih menteri bagi semua ' + CONFIG.UTAMA.length + ' portfolio utama.' }; }
    if (n.teknokrat > CONFIG.TEKNOKRAT_MAKS) { return { ok: false, ralat: 'Maksimum ' + CONFIG.TEKNOKRAT_MAKS + ' teknokrat (Senator baharu).' }; }
    var salahA = Object.keys(n.pilih.m).some(function (nm) { var c = portfolioAgama(nm) && n.pilih.m[nm] ? cariCalon(kolam(p), n.pilih.m[nm]) : null; return c && !orangIslam(c.nama); });
    if (salahA) { return { ok: false, ralat: 'Portfolio Hal Ehwal Agama perlu dipegang orang Islam.' }; }
    if (n.pilih.pujuk && (Number(p.ap) || 0) < CONFIG.PUJUK.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var kl = kolam(p), pilihan = { 'Timbalan Perdana Menteri': n.tpm }, lama = p.jemaah || {};
    Object.keys(n.pilih.m).forEach(function (nm) { var c = cariCalon(kl, n.pilih.m[nm]); if (c) { pilihan[nm] = c; } }); if (n.saya) { pilihan['Menteri Kewangan'] = { id: 'saya', nama: p.nama, jenis: 'anda' }; } if (n.pilih.tpmP) { pilihan[n.pilih.tpmP] = n.tpm; } if (n.tpm2) { pilihan['Timbalan Perdana Menteri Kedua'] = n.tpm2; if (n.pilih.tpm2P) { pilihan[n.pilih.tpm2P] = n.tpm2; } } pilihan._kanan = n.pilih.kanan || [];
    var kunci = kunciPenggal(p), j = { kunci: kunci, umum: true, rombak: false, tahunRombak: lama.tahunRombak || 0, pilih: { tpm: n.pilih.tpm, m: n.pilih.m, tpm2: n.pilih.tpm2 || null, tpmP: n.pilih.tpmP || null, tpm2P: n.pilih.tpm2P || null, kanan: n.pilih.kanan || [] },
      senarai: binaSenarai(p, kunci + '|' + (lama.tahunRombak || 0), pilihan), kecekapan: n.kecekapan, kesetiaan: n.kesetiaan, rakan: n.rakan, borneo: n.borneo, pencabar: n.pencabar, tekananBulanan: n.tekananBulanan };
    var k = kab(p); k.governanceRating = clamp(n.tadbir, 0, 100);
    if (!n.pilih.lama && (n.saya || (k.rangkap && k.rangkap.id === 'mof'))) { k.rangkap = n.saya ? { id: 'mof', nama: 'Menteri Kewangan' } : { id: 'tiada' }; }
    var patch = { jemaah: j, kabinet: k }, ubahHub = n.bonusHubungan - n.penaltiHubungan;
    var PRm = modul('MyPolitikPRU', 'pru.js');
    if (ubahHub && PRm && PRm.getPRU) { var pr = JSON.parse(JSON.stringify(PRm.getPRU(p))); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + ubahHub, 0, 100); patch.pru = pr; }
    var PMk = modul('MyPolitikPM', 'pm.js'), bl = JR() && n.pihak.length ? JR().blok(n.pihak) : null;
    if (PMk && (n.saya || bl)) {
      var mp = JSON.parse(JSON.stringify(PMk.getPM(Object.assign({}, p, { jemaah: j })))); if (n.saya) { mp.rangkapTahun = parseInt(p.tahun, 10) || 0; } if (bl) { Object.keys(bl).forEach(function (z) { mp.blok[z].kepuasan = bl[z]; if (bl[z] >= 45) { mp.blok[z].tarik = false; } }); j.pihak = n.pihak.map(function (x) { return { kod: x.kod, n: x.n, jenis: x.jenis, puas: x.puas }; }); j.nilaiI = (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1) + JR().CONFIG.NILAI.bulan; } patch.pm = mp;
    }
    if (n.pilih.kanan && n.pilih.kanan.length && p.mof && typeof p.mof.nationalTreasury === 'number') { patch.mof = Object.assign({}, p.mof, { nationalTreasury: Math.round((p.mof.nationalTreasury - CONFIG.KANAN.rizab * n.pilih.kanan.length) * 10) / 10 }); }
    var faktor = (n.pencabar ? 1 - CONFIG.PENCABAR_KURANG : 1) * (n.tpLangkau ? 1 + CONFIG.TPM_PENCABAR : 1);
    if (faktor !== 1 && p.rival && p.rival.senaraiPencabar) {
      var rv = JSON.parse(JSON.stringify(p.rival));
      Object.keys(rv.senaraiPencabar).forEach(function (lv) { var x = rv.senaraiPencabar[lv]; if (x && typeof x.kuasa === 'number') { x.kuasa = Math.round(x.kuasa * faktor * 10) / 10; } });
      patch.rival = rv;
    }
    var kesT = n.pilih.pujuk ? { ap: -CONFIG.PUJUK.ap } : {};
    if (n.teknokrat) { kesT.kesetiaan = { perwakilan: -CONFIG.TEKNOKRAT_PERWAKILAN * n.teknokrat }; var SNt = modul('MyPolitikSenat', 'senat.js'); if (SNt && SNt.tambahKerajaan) { patch.senat = SNt.tambahKerajaan(p, n.teknokrat); } }   // v14.22
    var r = Sv.applyEffects(kesT, { kiraTindakan: false, patch: patch, log: { tindakan: 'jemaah_umum', nama: 'Jemaah Menteri diumumkan (TPM: ' + n.tpm.nama + ')', peringkat: 'ahli' } });
    if (!r.ok) { return { ok: false, ralat: r.ralat || 'Gagal menyimpan.' }; }
    var m = 'Jemaah Menteri diumumkan. Timbalan Perdana Menteri: ' + n.tpm.nama + '. Penarafan Tadbir Urus ' + n.tadbir + '.';
    if (n.bonusHubungan) { m += ' TPM daripada rakan gabungan: Hubungan Gabungan +' + n.bonusHubungan + '.'; }
    if (n.penaltiHubungan) { m += ' Hubungan Gabungan -' + n.penaltiHubungan + '.'; }
    if (n.pencabar) { m += ' Pencabar dalam parti dilantik: kuasa pencabar -15%.'; }
    if (n.tpLangkau) { m += ' Timbalan Presiden dilangkau: kuasa pencabar +10%.'; }
    if (n.saya) { m += ' Anda merangkap Menteri Kewangan.'; }
    if (n.teknokrat) { m += ' ' + n.teknokrat + ' teknokrat dilantik Senator: Sokongan perwakilan -' + (CONFIG.TEKNOKRAT_PERWAKILAN * n.teknokrat) + '.'; }
    return { ok: true, mesej: m, nilai: n };
  }

  function bolehRombak(p) {
    if (!adalahPM(p) || !p.jemaah || !p.jemaah.umum) { return { boleh: false, sebab: 'Bentuk Jemaah Menteri dahulu.' }; }
    if (p.jemaah.tahunRombak === p.tahun) { return { boleh: false, sebab: 'Rombakan kabinet hanya sekali setahun.' }; }
    if ((Number(p.ap) || 0) < CONFIG.ROMBAK_AP) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + CONFIG.ROMBAK_AP + ').' }; }
    return { boleh: true, sebab: '' };
  }
  function rombak() {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var b = bolehRombak(p); if (!b.boleh) { return { ok: false, ralat: b.sebab }; }
    var j = JSON.parse(JSON.stringify(p.jemaah)); j.umum = false; j.rombak = true; j.tahunRombak = p.tahun;
    var r = Sv.applyEffects({ ap: -CONFIG.ROMBAK_AP }, { kiraTindakan: false, patch: { jemaah: j }, log: { tindakan: 'jemaah_rombak', nama: 'Rombakan kabinet dimulakan', peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: 'Rombakan kabinet: pilih semula menteri bagi portfolio utama.' } : { ok: false, ralat: r.ralat };
  }

  /** Setiap bulan (calendar.js): kesetiaan kabinet melaras Tekanan Politik PM. */
  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || !adalahPM(p) || !p.jemaah || !p.jemaah.umum) { return { peristiwa: ev }; }
    if (p.jemaah.nilaiI && (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1) >= p.jemaah.nilaiI && Array.isArray(p.jemaah.pihak) && JR()) {   // v17.04: rakan menilai semula selepas 6 bulan
      var NI = JR().CONFIG.NILAI, rs = p.jemaah.pihak.filter(function (x) { return x.puas < NI.had; }), jn = Object.assign({}, p.jemaah), pmN = JSON.parse(JSON.stringify(modul('MyPolitikPM', 'pm.js').getPM(p))); delete jn.nilaiI;
      rs.forEach(function (x) { if (pmN.blok[x.jenis]) { pmN.blok[x.jenis].kepuasan = clamp(pmN.blok[x.jenis].kepuasan + NI.turun, 0, 100); } ev.push({ jenis: 'kabinet', mesej: x.kod + ' tidak berpuas hati dengan jawatan mereka selepas 6 bulan. Kepuasan blok ' + NI.turun + '.' }); }); Sv.applyEffects({}, { kiraTindakan: false, patch: rs.length ? { jemaah: jn, pm: pmN } : { jemaah: jn } }); p = Sv.loadPlayer();
    }
    if (!p.jemaah.tekananBulanan) { return { peristiwa: ev }; }
    var k = kab(p); k.tekananPolitik = clamp((Number(k.tekananPolitik) || 0) + p.jemaah.tekananBulanan, 0, 100);
    Sv.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
    return { peristiwa: ev };
  }

  return { ketuaParti: ketuaParti, portfolioAgama: portfolioAgama, orangIslam: orangIslam, CONFIG: CONFIG, JENIS_LABEL: JENIS_LABEL, adalahPM: adalahPM, dalamKerajaan: dalamKerajaan, perluBentuk: perluBentuk, calon: calon, nilai: nilai, kolam: kolam, calonTPM: calonTPM, senaraiPortfolio: senaraiPortfolio,
    senarai: senarai, umumkan: umumkan, bolehRombak: bolehRombak, rombak: rombak, prosesBulan: prosesBulan };
});
/* js/wakil.js */
;/* ==========================================================================
   Nusa Politik — js/wakil.js   (v16.09)
   Siapa memegang setiap kerusi Parlimen (maklum balas baris 95): pemenang 222 kawasan, nama Ahli Parlimen, dan kerusi setiap
   menteri / timbalan menteri. Paparan sahaja: tiada kesan pada IP, AP atau undi.
     - Permainan hanya menyimpan JUMLAH kerusi setiap blok (p.kerusiNasional). Pemenang setiap kawasan ialah ANGGARAN yang
       sentiasa berjumlah sama dengan carta Dewan; kerusi pemain dan kerusi PRK semasa penggal ikut rekod sebenar permainan.
     - padan() dipindah dari js/undi-3d.js supaya Malam Pengiraan Undi dan senarai ini memberi pemenang yang sama.
     - Menteri: parti anda = kerusi parti anda; rakan = kerusi rakan; Sabah/Sarawak = kerusi di sana; teknokrat = Senator.
       Kerusi parti anda tidak cukup (parti kecil): pegawai parti = Senator; yang lain memegang kerusi rakan gabungan.
     - Deterministik (benih = id pemain + PRU); tiada data baharu disimpan. ANDAIAN: semua nama, undi dan majoriti orang lain rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikWakil = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function KP() { return modul('MyPolitikKerusiParti', 'kerusi-parti.js'); }
  function KS() { return modul('MyPolitikKerusiSemasa', 'kerusi-semasa.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function sama(a, b) { return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase(); }
  function benih(t) { var s = 2166136261; t = String(t); for (var i = 0; i < t.length; i++) { s ^= t.charCodeAt(i); s = Math.imul(s, 16777619); } return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
  function acak(t) { return benih(t)(); }
  function borneo(s) { return /^(12|13|15)$/.test(String(s.negeri)); }
  function SW(k) { return /^(PBB|PRS|SUPP|PDP|PSB)$/.test(k); }
  function kodP(p) { var G = root.MyPolitikGabunganSendiri || null; if (!G && typeof require === 'function') { try { G = require('./gabungan-sendiri.js'); } catch (e) { G = null; } } return G && G.kodP ? G.kodP(p) : p && p.parti; }   // v16.47: parti yang bertukar gabungan
  function kodG(p) { var G = root.MyPolitikGabunganSendiri || null; if (!G && typeof require === 'function') { try { G = require('./gabungan-sendiri.js'); } catch (e) { G = null; } } return G ? G.wakilKod(p) : p && p.parti; }   // v16.13: parti sendiri dalam gabungan
  function PN(p) { return /^(PAS|BERSATU)$/.test(kodG(p)); }
  function PH(p) { return /^(PKR|DAP|AMANAH)$/.test(kodG(p)); }
  function labelGab(p) { var TGw = p && p.tg ? modul('MyPolitikTukarGabungan', 'tukar-gabungan.js') : null; return kodP(p) === 'TGSOLO' || (TGw && TGw.soloTeras(p)) ? p.parti : SW(p.parti) ? 'Perpaduan' : PN(p) ? 'PN' : PH(p) ? 'PH' : kodP(p) === 'BERJASA' ? 'BERJASA' : kodP(p) === 'PSM' ? 'PSM' : kodP(p) === 'BERSAMA' ? 'BERSAMA' : kodP(p) === 'MUDA' ? 'MUDA' : kodG(p) === 'PSENDIRI' ? (p.partiSendiri && p.partiSendiri.gs ? p.partiSendiri.gs.sk : 'PSENDIRI') : p.parti === 'WARISAN' ? 'Warisan' : /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS)$/.test(p.parti) ? 'Perpaduan' : 'BN'; }
  /** v16.25 (maklum balas baris 114): label YB pembangkang yang menyoal pemain kerajaan. Tolak gabungan sendiri dan rakan dalam kerajaan; [] = tidak pasti. */
  function gabunganLawan(p, dun) {
    var g = labelGab(p), kn = (p && p.kerusiNasional) || {}, P = PR(), n = (P && P.getPRU ? P.getPRU(p).nasional : null) || {}, rakan = dun ? [] : [].concat(kn.gabungan || [], n.gabungan || []);
    var sendiri = g === 'Perpaduan' ? (dun ? (SW(p.parti) ? [] : ['BN', 'PH']) : ['BN', 'PH']) : /^(BN|PH|PN)$/.test(g) ? [g] : p.partiSendiri && p.partiSendiri.gs ? [] : null; if (!sendiri) { return []; }
    return (dun && SW(p.parti) ? ['PH', 'PN'] : ['PN', 'PH', 'BN']).filter(function (x) { return sendiri.indexOf(x) < 0 && rakan.indexOf(x) < 0; });
  }
  function ybLawan(p, dun, r) { var l = gabunganLawan(p, dun); return 'YB Pembangkang' + (l.length ? ' (' + l[Math.floor(r() * l.length)] + ')' : ''); }
  /** Soalan yang sudah tersimpan dengan label salah (sebelum v16.25) dibetulkan semasa dipaparkan. */
  function betulYB(p, dun, yb) { var m = /\((\w+)\)/.exec(String(yb || '')), l = gabunganLawan(p, dun); return m && l.indexOf(m[1]) < 0 ? 'YB Pembangkang' + (l.length ? ' (' + l[0] + ')' : '') : yb; }

  /* ---------- kesesuaian blok dengan kawasan ---------- */
  var SARAWAK = /^(PBB|PRS|SUPP|PDP|PSB)$/, SABAH = /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PBRS)$/;
  function padanParti(kod, s) {
    var ng = String(s.negeri), bo = borneo(s), K = KP();
    if (SARAWAK.test(kod)) { return ng === '13' ? 130 : -90; } if (SABAH.test(kod)) { return ng === '12' || ng === '15' ? 125 : -90; }
    if (kod === 'PH') { return Math.max(s.cina * 1.1 + s.india * 0.8, 72 - Math.abs(s.bumi - 55) * 1.1) - (bo ? 18 : 0); }
    if (kod === 'PN') { return s.bumi * 0.75 + (['2', '3', '9', '11'].indexOf(ng) >= 0 ? 26 : 0) - (bo ? 45 : 0) - (ng === '13' ? 75 : 0); }
    if (kod === 'BN') { return s.bumi * 0.7 + (['1', '4', '5', '6', '8'].indexOf(ng) >= 0 ? 15 : 0) - (ng === '13' ? 240 : bo ? 12 : 0); }
    var g = K && K.gabunganParti ? K.gabunganParti(kod) : null, asas = K && K.serasi ? K.serasi(kod, s) * 0.8 : 40;
    return asas + (kod === 'UMNO' && ['1', '4', '5', '6', '8'].indexOf(ng) >= 0 ? 15 : 0) - (bo ? (g === 'PH' ? 20 : 40) : 0) - (ng === '13' ? (g === 'BN' ? 240 : g === 'PN' ? 120 : g === 'PH' ? 5 : 0) : 0);   // v17.48: BN tidak bertanding di Sarawak
  }
  function skor(b, p, s, gab) {
    var bo = borneo(s);
    if (b.kod === 'PARTI') { return padanParti(p.parti, s); }
    if (b.kod === 'BN') { return Math.max(padanParti(p.parti, s), padanParti(/^(PH|PN|BN)$/.test(gab) ? gab : 'BN', s)); }
    if (b.kod === 'RAKAN') { return Math.max(bo ? 100 : -99, padanParti(/^(PH|PN|BN)$/.test(gab) ? gab : 'PH', s) - 4); }
    if (b.kod === 'LAIN') { return bo ? 62 : 22; }
    return padanParti(b.nama, s);
  }
  function kunciBlok(k) { return k === 'BN' ? 'PARTI' : k; }
  /** Padankan jumlah kerusi setiap blok dengan 222 kawasan. ids = kod kawasan; tetap = { i, blok }. Pulang indeks blok bagi setiap ids (sama untuk mana-mana susunan ids / blok). */
  function padan(ids, d, B, p, tetap, masa) {
    var PKw = modul('MyPolitikPartiKecil', 'parti-kecil.js'), m = masa || p, bn = (p.id || '') + '|undi3d|' + m.tahun + '|' + m.bulan + '|', baki = B.blok.map(function (b) { return b.n; }), out = [], L = [], jarak = [];
    if (tetap && baki[tetap.blok] > 0) { out[tetap.i] = tetap.blok; baki[tetap.blok]--; }
    var luarSwk = /^(UMNO|MCA|MIC|PPP|PAS|BERSATU|PEJUANG|BERJASA|PSM|MUDA)$/.test(p.parti) && B.blok.some(function (b) { return !/^(PARTI|BN)$/.test(b.kod) && b.n > 0; });   // v17.48: kerusi Sarawak diagih dahulu antara parti yang bertanding di sana
    ids.forEach(function (id, i) {
      var s = d.parlimen[id], utama = luarSwk && String(s.negeri) === '13' && ids.length > 100, v = B.blok.map(function (b) { return skor(b, p, s, B.gab) + (kunciBlok(b.kod) === 'PARTI' && PKw ? PKw.condong(p, id, s, m) : 0) + (acak(bn + id + '|' + kunciBlok(b.kod)) - 0.5) * 34; }), u = v.slice().sort(function (x, y) { return y - x; });
      jarak[i] = Math.max(0, u[0] - (u[1] || 0)); v.forEach(function (x, n) { L.push([x + (utama ? (/^(PARTI|BN)$/.test(B.blok[n].kod) ? -1000 : 1000) : 0), i, n]); });
    });
    L.sort(function (x, y) { return y[0] - x[0] || (ids[x[1]] < ids[y[1]] ? -1 : ids[x[1]] > ids[y[1]] ? 1 : 0); }).forEach(function (x) { if (out[x[1]] === undefined && baki[x[2]] > 0) { out[x[1]] = x[2]; baki[x[2]]--; } });
    return { blok: out, tinggi: jarak.map(function (x) { return Math.min(1, 0.12 + x / 70); }) };
  }

  /* ---------- pemenang semasa ---------- */
  var KOD = ['PARTI', 'RAKAN', 'LAIN', 'PH', 'PN'];
  function namaBlok(p, kod, dun) { var A = dun && /^P[HN]$/.test(kod) ? modul('NusaPaparan', 'paparan.js') : null; if (A && A.slotDUN) { return A.slotDUN(p, kod).nama; } return kod === 'PARTI' ? (p.parti || 'BN') : kod === 'RAKAN' ? 'Rakan gabungan' : kod === 'LAIN' ? 'Bebas/lain' : kod === 'PH' ? (PH(p) ? 'BN' : 'PH') : (PN(p) ? 'BN' : 'PN'); }
  function cariKod(d, nama) { var m = /^P\.\s?(\d{3})/.exec(String(nama || '')); if (m && d.parlimen['P.' + m[1]]) { return 'P.' + m[1]; } return Object.keys(d.parlimen).filter(function (k) { return sama(d.parlimen[k].nama, nama); })[0] || null; }
  function statusMP(p) { var P = PR(); return P && P.semuaStatus ? P.semuaStatus(p).filter(function (s) { return s.jenis === 'MP'; })[0] || null : null; }
  /** { milik: {kod: blok}, asas: {kod: blok}, anda, jumlah, kj:[blok kerajaan] } atau null (belum ada PRU / data belum dimuat). */
  function susunSebenar(p, d, kini) {
    var kn = p.kerusiNasional, masa = { tahun: kn.tahun, bulan: kn.bulan }, ids = Object.keys(d.parlimen).sort(), st = statusMP(p), pru = PR() && PR().getPRU ? PR().getPRU(p) : {};
    var ark = kn.lompatDari ? null : (p.kerusiSejarah || []).filter(function (x) { return x && x.tahun === kn.tahun && x.bulan === kn.bulan && x.PH != null; })[0], as = ark || kini;
    var B = { gab: labelGab(p), blok: KOD.filter(function (k) { return as[k] > 0; }).map(function (k) { return { kod: k === 'PARTI' && !(as.RAKAN > 0) ? 'BN' : k, nama: namaBlok(p, k), n: as[k] }; }) }, iB = function (k) { return B.blok.map(function (b) { return kunciBlok(b.kod); }).indexOf(k); };
    var rek = (pru.sejarah || []).filter(function (x) { return x && x.jenis === 'PARLIMEN' && x.tahun === kn.tahun && x.bulan === kn.bulan; }).pop(), kr = rek ? cariKod(d, rek.kerusi) : null, menang = rek && rek.hasil === 'menang';
    var milik = {}, kunci = {}, r = padan(ids, d, B, p, kr && menang && iB(rek.bebas ? 'LAIN' : 'PARTI') >= 0 ? { i: ids.indexOf(kr), blok: iB(rek.bebas ? 'LAIN' : 'PARTI') } : null, masa);
    ids.forEach(function (id, i) { milik[id] = kunciBlok(B.blok[r.blok[i]].kod); });
    var susun = ids.slice().sort(function (a, b) { return acak(p.id + '|tukar|' + a) - acak(p.id + '|tukar|' + b); });
    function tukar(id, ke) {                                                        // beri kawasan `id` kepada blok `ke` tanpa mengubah jumlah
      if (milik[id] === ke) { return; }
      var z = susun.filter(function (x) { return x !== id && milik[x] === ke && !kunci[x]; })[0]; if (z) { milik[z] = milik[id]; } milik[id] = ke;
    }
    if (kr && !menang && !rek.bebas && milik[kr] === 'PARTI') { tukar(kr, as.PH >= as.PN ? 'PH' : 'PN'); }
    if (kr) { kunci[kr] = 1; }
    var asas = Object.assign({}, milik), prk = {};
    if (ark) { (kn.perubahan || []).filter(function (x) { return x && !x.dun; }).forEach(function (x) { var id = cariKod(d, x.kerusi); if (!id) { return; } tukar(id, x.dari); milik[id] = x.ke; kunci[id] = 1; prk[id] = 1; }); }
    var anda = st ? cariKod(d, st.kerusi) : null; if (anda) { tukar(anda, st.bebas ? 'LAIN' : 'PARTI'); kunci[anda] = 1; }
    var bil = {}; KOD.forEach(function (k) { bil[k] = 0; }); ids.forEach(function (id) { bil[milik[id]]++; });
    orangPilihan(p, 'MP').forEach(function (y) { var id = cariKod(d, y.kerusi); if (id && !kunci[id] && milik[id] !== 'PARTI' && id !== anda) { tukar(id, 'PARTI'); kunci[id] = 1; } });   // v17.66 (baris 512)
    KOD.forEach(function (ke) { while (bil[ke] < kini[ke]) { var dari = KOD.filter(function (k) { return bil[k] > kini[k]; })[0], z = dari && (susun.filter(function (x) { return milik[x] === dari && !kunci[x]; })[0] || susun.filter(function (x) { return milik[x] === dari && x !== anda; })[0]); if (!z) { break; } milik[z] = ke; bil[ke]++; bil[dari]--; } });
    var kerajaan = kini.PARTI + kini.RAKAN + (st && st.bebas ? 1 : 0) >= kini.ambang;
    return { milik: milik, asas: asas, prk: prk, anda: anda, st: st, jumlah: kini, ids: ids, kerajaanKami: kerajaan, kj: kerajaan ? ['PARTI', 'RAKAN'] : ['PH', 'PN', 'LAIN'] };
  }
  /** v17.66 (baris 512): calon pilihan Presiden yang menang (js/calon-pilihan.js): [{ nama, kerusi }] tanpa awalan "Parlimen " / "DUN ". Kerusi sama: yang terkini sahaja. */
  function orangPilihan(p, jenis) { var g = {}; ((p.cpl && (!p.cpl.parti || p.cpl.parti === p.parti) && p.cpl.orang) || []).forEach(function (y) { if (y && y.jenis === jenis && y.nama) { var n = String(y.kerusi || '').replace(/^(Parlimen|DUN)\s+/, ''); delete g[n]; g[n] = { nama: y.nama, kerusi: n }; } }); return Object.keys(g).map(function (k) { return g[k]; }); }
  var cS = { k: null, v: null }, cW = { k: null, v: null };
  function blokKini(p) {
    var K = KS(), b = K && K.blok ? K.blok(p, false) : null; if (!b || KOD.reduce(function (a, k) { return a + b[k]; }, 0) !== 222) { return null; }
    var st = statusMP(p); if (st && st.bebas && b.PARTI > 0) { b.PARTI--; b.LAIN++; } return b;                          // sama dengan carta: wakil Bebas dikira dalam Bebas/lain
  }
  function data() { var K = KP(); return K && K.dataSegera ? K.dataSegera() : null; }
  function susun(p) {
    var d = data(); if (!p || !d || !p.kerusiNasional) { return null; } var b = blokKini(p); if (!b) { return null; }
    var st = statusMP(p), k = JSON.stringify([p.id, p.parti, kodP(p), b, p.kerusiNasional.tahun, p.kerusiNasional.bulan, p.kerusiNasional.perubahan, st, (p.kerusiSejarah || []).length, p.kerusiNasional.lompatDari, kodG(p), p.pkecil ? [p.pkecil.sasar, p.pkecil.kubu] : 0, orangPilihan(p, 'MP')]);
    if (cS.k !== k) { cS = { k: k, v: susunSebenar(p, d, b) }; } return cS.v;
  }

  /* ---------- menteri dan Ahli Parlimen ---------- */
  function kaum(n, jenis) { return /\sa\/[lp]\s|\b(Singh|Kaur)\b/.test(n) ? 'india' : /\s(bin|binti)\s/.test(n) ? 'bumi' : jenis === 'borneo' || /\sanak\s/.test(n) ? 'dayak' : 'cina'; }
  /** Kerusi setiap jawatan kabinet: [{ portfolio, nama, jenis, anda, t (timbalan), kod | null (Senator), papar }]. */
  function kabinet(p, x, d) {
    var J = modul('MyPolitikJemaah', 'jemaah.js'), l = J && J.senarai ? J.senarai(p) : null; if (!l || !x.kerajaanKami) { return null; }   // carta kerusi tidak menyokong kabinet ini (parti kecil / kerajaan bertukar): senarai tanpa kerusi
    var out = [], pakai = {}; if (x.anda) { pakai[x.anda] = 1; }
    l.forEach(function (r) {
      out.push({ portfolio: r.portfolio, nama: r.menteri, jenis: r.jenis, jp: r.jawatanParti, anda: !!r.anda, t: false });
      if (r.timbalan !== undefined) { out.push({ portfolio: r.portfolio, nama: r.timbalan, jenis: r.jenisT, anda: !!r.andaT, t: true }); }
    });
    function pilih(o, peta) {
      var kj = x.kj, S1 = function (id) { return !borneo(d.parlimen[id]); }, et = kaum(o.nama || '', o.jenis);
      var tapis = o.jenis === 'anda' ? [function (id) { return peta[id] === 'PARTI'; }] : o.jenis === 'borneo' ? [function (id) { return peta[id] === 'RAKAN' && !S1(id); }, function (id) { return kj.indexOf(peta[id]) >= 0 && !S1(id); }] : [function (id) { return peta[id] === 'RAKAN' && S1(id); }, function (id) { return peta[id] === 'RAKAN'; }];
      if (o.jenis === 'anda' && o.jp) { /* pegawai parti tanpa kerusi: Senator */ } else { tapis.push(function (id) { return peta[id] === 'RAKAN'; }, function (id) { return kj.indexOf(peta[id]) >= 0; }); }
      for (var i = 0; i < tapis.length; i++) {
        var c = x.ids.filter(function (id) { return !pakai[id] && tapis[i](id) && kj.indexOf(x.milik[id]) >= 0; });
        if (c.length) { return c.map(function (id) { var s = d.parlimen[id]; return [(o.jenis === 'anda' && borneo(s) && !SARAWAK.test(p.parti) && !SABAH.test(p.parti) ? -200 : 0) + (et === 'cina' ? s.cina : et === 'india' ? s.india * 2.2 : et === 'bumi' ? s.bumi * 0.6 : s.bumi * 0.5) + acak(p.id + '|kab|' + o.portfolio + o.t + '|' + o.nama + '|' + id) * 45, id]; }).sort(function (a, b) { return b[0] - a[0]; })[0][1]; }
      }
      return null;
    }
    var duduk = {};   // v17.04: TPM yang merangkap portfolio berkongsi satu kerusi
    out.filter(function (o) { return !o.anda; }).sort(function (a, b) { return (b.jp ? 1 : 0) - (a.jp ? 1 : 0) || (a.t ? 1 : 0) - (b.t ? 1 : 0); }).forEach(function (o) {
      o.kod = o.jenis === 'teknokrat' ? null : o.nama && duduk[o.nama] || pilih(o, x.asas); if (o.nama && o.kod) { duduk[o.nama] = o.kod; } if (o.kod) { pakai[o.kod] = 1; }
      o.papar = o.kod && o.jenis === 'anda' && x.asas[o.kod] === 'RAKAN' ? 'rakan' : o.jenis;
    });
    out.forEach(function (o) { if (o.anda) { o.kod = x.anda; o.papar = 'anda'; } });
    return out;
  }
  function undi(p, id, blok, masa, s) {                                              // peratus dan majoriti rekaan yang munasabah
    var r = benih(p.id + '|undi|' + masa + '|' + id + '|' + blok), pct = Math.round((41 + (r() + r()) / 2 * 27) * 10) / 10, atas = Math.min(pct - 0.3, 100 - pct), bawah = Math.min(atas, (100 - pct) * 0.6), kedua = bawah + r() * (atas - bawah);
    return { pct: pct, maj: Math.max(37, Math.round((pct - kedua) / 100 * (s.pemilih || 60000) * (0.68 + r() * 0.12))) };
  }
  /** v17.08 (baris 368): kerusi ahli keluarga pemain. Pulang { kod: { nama, label } }. sedia = kerusi yang sudah dipegang (nama -> kod). */
  function kerabat(p, dun) { var M = modul('MyPolitikKeluargaPolitik', 'keluarga-politik.js'); try { return M && M.pemegang ? M.pemegang(p, dun ? 'ADUN' : 'MP') : []; } catch (e) { return []; } }
  function dudukKeluarga(p, l, ids, milik, elakId, set, dun, sedia, cari) {
    var o = {}, kn = p.kerusiNasional || {}, g0 = labelGab(p);
    l.forEach(function (z) {
      if (sedia && sedia[z.nama]) { o[sedia[z.nama]] = z; return; }
      var tepat = z.kerusi && cari ? cari(z.kerusi) : null; if (tepat && !elakId(tepat) && !o[tepat]) { o[tepat] = z; return; }
      var u = z.parti === p.parti ? ['PARTI'] : ['PH', 'PN'].filter(function (k) { return namaBlok(p, k, dun) === z.gab; }); if (!u.length) { u = g0 === z.gab || (kn.gabungan || []).indexOf(z.gab) >= 0 ? (dun ? ['PARTI'] : ['RAKAN', 'PARTI']) : ['LAIN', 'RAKAN']; }
      var bo = z.gab === 'GPS' ? '13' : /^(GRS|WARISAN)$/.test(z.gab) ? '12' : '';
      for (var i = 0; i < u.length; i++) {
        var c = ids.filter(function (id) { return milik[id] === u[i] && !elakId(id) && !o[id] && (!bo || String(set[id].negeri) === bo) && (bo || dun || !borneo(set[id])); });
        if (c.length) { o[c.sort(function (a, b) { return acak(p.id + '|kerabat|' + z.nama + '|' + b) - acak(p.id + '|kerabat|' + z.nama + '|' + a); })[0]] = z; return; }
      }
    }); return o;
  }
  /** Semua Ahli Parlimen: { kerusi: [{ kod, nama, negeri, ng, blok, blokNama, mp, pct, maj, anda, jawatan:[{portfolio,t}], menteri }], kabinet, kerajaanKami } atau null. */
  function wakil(p) {
    var x = susun(p), d = data(); if (!x) { return null; }
    var J = modul('MyPolitikJemaah', 'jemaah.js'), kr = kerabat(p, false), k = cS.k + '|' + p.nama + '|' + JSON.stringify(kr) + JSON.stringify(J && J.senarai ? J.senarai(p) : 0); if (cW.k === k) { return cW.v; }
    var D = modul('MyPolitikData', 'data.js'), kab = kabinet(p, x, d), oleh = {}, elak = {}, kn = p.kerusiNasional, masa = kn.tahun + '-' + kn.bulan; elak[p.nama] = true;
    (kab || []).forEach(function (o) { if (o.nama) { elak[o.nama] = true; } if (o.kod) { (oleh[o.kod] = oleh[o.kod] || []).push(o); } });
    var sd = {}; (kab || []).forEach(function (o) { if (o.nama && o.kod) { sd[o.nama] = o.kod; } }); var kel = dudukKeluarga(p, kr, x.ids, x.milik, function (id) { return id === x.anda || !!oleh[id]; }, d.parlimen, false, sd); kr.forEach(function (z) { elak[z.nama] = true; });
    var pil = {}; orangPilihan(p, 'MP').forEach(function (y) { var id = cariKod(d, y.kerusi); if (id && x.milik[id] === 'PARTI' && !elak[y.nama]) { pil[id] = y.nama; elak[y.nama] = true; } });
    var pru = PR().getPRU(p), prk = p.prk && p.prk.sejarah || [], kerusi = x.ids.map(function (id) {
      var s = d.parlimen[id], bl = x.milik[id], o = oleh[id] || [], u = undi(p, id, bl, masa, s), nm;
      if (id === x.anda) {
        var rk = (pru.sejarah || []).concat(prk).filter(function (z) { return z && z.hasil === 'menang' && cariKod(d, z.kerusi) === id && z.jenis !== 'DUN'; }).pop();
        nm = p.nama; u = rk && rk.majoriti != null ? { pct: rk.anda, maj: rk.majoriti } : null;
      } else if (o.length) { nm = o[0].nama; } else if (kel[id]) { nm = kel[id].nama; } else if (pil[id]) { nm = pil[id]; }
      else {
        var r = benih(p.id + '|mp|' + masa + '|' + id + '|' + bl), q = r() * 100, cn = bl === 'PN' && !PN(p) ? 0 : s.cina, et = borneo(s) ? (q < s.cina ? 'cina' : String(s.negeri) === '13' ? (r() < 0.6 ? 'dayak' : 'melayu') : r() < 0.55 ? 'kdm' : 'melayu') : q < cn ? 'cina' : q < cn + s.india && cn ? 'india' : 'melayu';
        nm = D && D.janaNama ? D.janaNama(r, r() < 0.82 ? 'L' : 'P', null, { tahun: kn.tahun, etnik: bl === 'PARTI' && !borneo(s) ? undefined : et, umur: 38 + Math.floor(r() * 26), elak: elak, polos: true }) : 'Ahli Parlimen';
      }
      return { kod: id, nama: s.nama, ng: String(s.negeri), negeri: d.negeri[s.negeri] ? d.negeri[s.negeri].nama : '', blok: bl, blokNama: namaBlok(p, bl), mp: nm, pct: u ? u.pct : null, maj: u ? u.maj : null, anda: id === x.anda, keluarga: kel[id] ? kel[id].label : '', prk: !!x.prk[id], jawatan: o.map(function (z) { return { portfolio: z.portfolio, t: z.t, papar: z.papar }; }) };
    });
    cW = { k: k, v: { kerusi: kerusi, kabinet: kab, kerajaanKami: x.kerajaanKami, kj: x.kj, anda: x.anda, jumlah: x.jumlah } }; return cW.v;
  }
  /** Kawasan Parlimen milik blok (untuk PRK di kawasan lain): kecuali kerusi pemain dan menteri jika boleh. */
  function milikBlok(p, blok) { var w = wakil(p); if (!w) { return null; } var l = w.kerusi.filter(function (z) { return z.blok === blok && !z.anda; }), t = l.filter(function (z) { return !z.jawatan.length; }); return (t.length ? t : l).map(function (z) { return z.kod; }); }

  /* ---------- v16.43 (baris 152): pemenang setiap kerusi DUN negeri pemain ---------- */
  var cD = { k: null, v: null }, NAMA_NG = { '14': 1, '15': 1, '16': 1 };
  function statusADUN(p) { var P = PR(); return P && P.semuaStatus ? P.semuaStatus(p).filter(function (s) { return s.jenis === 'ADUN'; })[0] || null : null; }
  /** Kiraan blok DUN semasa, sama dengan carta. Sarawak: BN = GPS. */
  function blokDUN(p) {
    if (SW(p.parti)) { var DU = modul('MyPolitikDUN', 'dun.js'), q = DU && DU.kerusi ? DU.kerusi(p) : null; return q ? { PARTI: q.BN, RAKAN: 0, LAIN: q.LAIN, PH: q.PH, PN: q.PN, ambang: q.ambang, negeri: 'Sarawak' } : null; }
    var K = KS(), b = K && K.blok ? K.blok(p, true) : null, n = p.kerusiNasional && p.kerusiNasional.dun; return b && n ? { PARTI: b.PARTI, RAKAN: 0, LAIN: b.LAIN, PH: b.PH, PN: b.PN, ambang: b.ambang, negeri: n.negeri || p.negeri } : null;
  }
  /** { negeri, jumlah, kerusi: [{ kod, id, nama, parlimen, blok, blokNama, mp, pct, maj, anda, prk, ketua }] } atau null. */
  function wakilDUN(p) {
    var d = data(); if (!p || !d || !d.dun || !p.kerusiNasional) { return null; } var b = blokDUN(p); if (!b) { return null; }
    var ngk = Object.keys(d.negeri).filter(function (k) { return !NAMA_NG[k] && sama(d.negeri[k].nama, b.negeri); })[0]; if (!ngk) { return null; }
    var ids = Object.keys(d.dun).filter(function (k) { return String(d.dun[k].negeri) === ngk; }).sort(), jum = KOD.reduce(function (a, k) { return a + b[k]; }, 0); if (!ids.length || jum !== ids.length) { return null; }
    var kn = p.kerusiNasional, st = statusADUN(p); if (st && st.bebas && b.PARTI > 0) { b.PARTI--; b.LAIN++; }
    var PM = modul('MyPolitikPemerintah', 'pemerintah.js'), rk = null; try { rk = PM ? PM.kira(p).rekod.mb : null; } catch (e) { rk = null; }
    var log = (kn.perubahan || []).filter(function (x) { return x && x.dun; }), kunci = JSON.stringify([p.id, p.nama, p.parti, b, kn.tahun, kn.bulan, log, st, rk, kodG(p), kerabat(p, true), orangPilihan(p, 'ADUN')]); if (cD.k === kunci) { return cD.v; }
    var asal = {}; KOD.forEach(function (k) { asal[k] = b[k]; }); log.slice().reverse().forEach(function (x) { if (asal[x.ke] > 0 && x.dari in asal) { asal[x.ke]--; asal[x.dari]++; } });
    var peta = { parlimen: d.dun }, gab = labelGab(p), masa = { tahun: kn.tahun, bulan: kn.bulan }, B = { gab: gab, blok: KOD.filter(function (k) { return asal[k] > 0; }).map(function (k) { return { kod: k === 'PARTI' ? 'BN' : k, nama: namaBlok(p, k), n: asal[k] }; }) };
    var r = padan(ids, peta, B, p, null, masa), milik = {}, kun = {}, prk = {}; ids.forEach(function (id, i) { milik[id] = kunciBlok(B.blok[r.blok[i]].kod); });
    var susunan = ids.slice().sort(function (x, y) { return acak(p.id + '|tukar|' + x) - acak(p.id + '|tukar|' + y); });
    function tukar(id, ke) { if (milik[id] === ke) { return true; } var z = susunan.filter(function (x) { return x !== id && milik[x] === ke && !kun[x]; })[0]; if (!z) { return false; } milik[z] = milik[id]; milik[id] = ke; return true; }
    function cari(nm) { var m = /N\.\s?(\d+)/.exec(String(nm || '')), n = m ? ngk + '_N.' + (m[1].length < 2 ? '0' + m[1] : m[1]) : null; return n && milik[n] ? n : ids.filter(function (k) { return sama(d.dun[k].nama, nm); })[0] || null; }
    log.forEach(function (x) { var id = cari(x.kerusi) || susunan.filter(function (z) { return milik[z] === x.dari && !kun[z]; })[0]; if (id && (milik[id] === x.dari || tukar(id, x.dari))) { milik[id] = x.ke; kun[id] = 1; prk[id] = 1; } });
    var anda = st ? cari(st.kerusi) : null; if (anda) { tukar(anda, st.bebas ? 'LAIN' : 'PARTI'); kun[anda] = 1; }
    var pilD = {}; orangPilihan(p, 'ADUN').forEach(function (y) { var id = cari(y.kerusi); if (id && !kun[id] && id !== anda && tukar(id, 'PARTI')) { kun[id] = 1; pilD[id] = y.nama; } });
    var D = modul('MyPolitikData', 'data.js'), elak = {}, kami = b.PARTI >= b.ambang, mbId = null; elak[p.nama] = true;
    if (rk && sama(rk.negeri, b.negeri)) { mbId = rk.anda ? anda : susunan.filter(function (id) { return id !== anda && (kami ? milik[id] === 'PARTI' : milik[id] === (b.PH >= b.PN ? 'PH' : 'PN')); })[0] || null; if (!rk.anda) { elak[rk.nama] = true; } }
    var wMB = p.wakilMB; if (rk && wMB && wMB.dunId && rk.nama === wMB.nama && milik[wMB.dunId] === 'PARTI' && wMB.dunId !== anda) { mbId = wMB.dunId; }   // v17.38: ketua negeri kekal di kerusi DUN sendiri
    var krD = kerabat(p, true), kel = dudukKeluarga(p, krD, ids, milik, function (id) { return id === anda || id === mbId; }, d.dun, true, null, cari); krD.forEach(function (z) { elak[z.nama] = true; }); Object.keys(pilD).forEach(function (id) { if (elak[pilD[id]] || kel[id] || id === mbId) { delete pilD[id]; } else { elak[pilD[id]] = true; } });
    var ks = ids.map(function (id) {
      var s = d.dun[id], bl = milik[id], u = undi(p, id, bl, kn.tahun + '-' + kn.bulan, s), nm = p.nama;
      if (id !== anda) {
        var g = benih(p.id + '|adun|' + kn.tahun + '-' + kn.bulan + '|' + id + '|' + bl), q = g() * 100, cn = bl === 'PN' && !PN(p) ? 0 : s.cina, et = borneo(s) ? (q < s.cina ? 'cina' : ngk === '13' ? (g() < 0.6 ? 'dayak' : 'melayu') : g() < 0.55 ? 'kdm' : 'melayu') : q < cn ? 'cina' : q < cn + s.india ? 'india' : 'melayu';
        nm = id === mbId ? rk.nama : kel[id] ? kel[id].nama : pilD[id] ? pilD[id] : D && D.janaNama ? D.janaNama(g, g() < 0.82 ? 'L' : 'P', null, { tahun: kn.tahun, etnik: bl === 'PARTI' && !borneo(s) ? undefined : et, umur: 34 + Math.floor(g() * 28), elak: elak, polos: true }) : 'ADUN'; elak[nm] = true;
      }
      return { kod: s.noDun, id: id, nama: s.nama, parlimen: d.parlimen[s.parlimen] ? d.parlimen[s.parlimen].nama : '', blok: bl, blokNama: SW(p.parti) && bl === 'PARTI' && !(p.sb && p.sb.solo) ? 'GPS' : namaBlok(p, bl, true), mp: nm, pct: id === anda ? null : u.pct, maj: id === anda ? null : u.maj, anda: id === anda, keluarga: kel[id] ? kel[id].label : '', prk: !!prk[id], ketua: id === mbId, jawatan: [] };
    });
    cD = { k: kunci, v: { negeri: b.negeri, jumlah: ids.length, ambang: b.ambang, kerusi: ks } }; return cD.v;
  }

  return { wakilDUN: wakilDUN, padan: padan, labelGab: labelGab, gabunganLawan: gabunganLawan, ybLawan: ybLawan, betulYB: betulYB, namaBlok: namaBlok, cariKod: cariKod, susun: susun, wakil: wakil, milikBlok: milikBlok, benih: benih };
});
/* js/wakil-ui.js */
;/* ==========================================================================
   Nusa Politik — js/wakil-ui.js   (v16.09)
   Kerusi menteri dan 222 Ahli Parlimen (maklum balas baris 95, mockup v16-kerusi-menteri dipersetujui).
     - kabinet(p): isi kad Jemaah Menteri: Senarai / Peta kerusi / 222 kerusi.
     - buka(): tetingkap Peta + 222 kerusi untuk semua pemain (kad Kerusi Parlimen).
   Logik: js/wakil.js. Bentuk kawasan: data/parlimen.json, dimuat hanya apabila peta dibuka.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikWakil, S = W.MyPolitikSave, K = W.MyPolitikKerusiParti; if (!M || !S || !K) { return; }
  var WJ = { anda: '#C8102E', rakan: '#E0A100', borneo: '#2A4FC0' }, LJ = { anda: 'Parti anda', rakan: 'Rakan gabungan', borneo: 'Sabah/Sarawak', teknokrat: 'Senator' };
  var IKON = { 'Perdana Menteri': '👑', 'Timbalan Perdana Menteri': '🤝', 'Menteri Kewangan': '💰', 'Menteri Dalam Negeri': '🛡️', 'Menteri Pertahanan': '🎖️', 'Menteri Pendidikan': '🎓', 'Menteri Kesihatan': '🏥', 'Menteri Luar Negeri': '🌐', 'Menteri Ekonomi': '📈', 'Menteri Kerja Raya': '🏗️' };
  var LANGKAH = 25, st = { jm: { tab: 's', semua: false }, sm: { tab: 'a' } }, geo = null, gagal = false, tunggu = false;
  var esc = W.NusaAsas.esc;
  var sk = W.NusaAsas.tetap;
  function fmt(n) { return Math.round(n).toLocaleString('en'); }
  function warna(kod, p, dun) { return W.NusaDewan_UI && W.NusaDewan_UI.warna ? W.NusaDewan_UI.warna(kod, p, dun) : '#777'; }
  function tempat(z) { return '<b data-i18n-skip data-jenama-skip>' + esc(z.kod + ' ' + z.nama) + '</b>, ' + sk(z.negeri); }
  function angka(z) { return z.pct == null ? '' : '<span>Undi</span> ' + sk(z.pct + '%') + ' · <span>majoriti</span> ' + sk(fmt(z.maj)); }
  function label(z, p) { return z.blok === 'RAKAN' || z.blok === 'LAIN' ? '<span>' + esc(z.blokNama) + '</span>' : sk(z.blokNama); }
  function kelTag(z) { return z.keluarga ? ' <span class="jm-tag">👪 ' + z.keluarga + ' anda</span>' : ''; }   // v17.08 (baris 368)
  function jwt(j) { return '<span>' + esc(j.t ? j.portfolio.replace(/^Menteri/, 'Timbalan Menteri') : j.portfolio) + '</span>'; }
  function data() {                                                                 // demografi (kecil, dikongsi dengan kad kerusi parti)
    if (K.dataSegera()) { return true; }
    if (!tunggu) { tunggu = true; K.muat().then(function (d) { tunggu = false; if (d) { segar(); segarDUN(); } }); } return false;
  }
  function muatPeta() { if (geo || gagal === 'muat') { return; } gagal = 'muat'; W.fetch('data/parlimen.json').then(function (r) { if (!r.ok) { throw new Error('peta'); } return r.json(); }).then(function (j) { geo = j.fitur; gagal = false; segar(); }).catch(function () { gagal = true; segar(); }); }

  function seg(m, T) { return '<div class="tn-seg wk-seg" role="group" aria-label="Paparan kerusi">' + T.map(function (t) { return '<button type="button" class="tn-seg__b' + (st[m].tab === t[0] ? ' is-on' : '') + '" aria-pressed="' + (st[m].tab === t[0]) + '" data-wk="tab:' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>'; }
  function orang(o, w) {                                                          // satu menteri atau timbalan: nama, parti, kerusi
    var z = o.kod ? w.kerusi.filter(function (x) { return x.kod === o.kod; })[0] : null, jenis = o.papar || o.jenis;
    var h = (o.anda ? '<b class="wk-nm">Anda</b>' : '<b class="wk-nm" data-i18n-skip data-jenama-skip>' + esc(o.nama) + '</b>') + ' ' + (o.kod === undefined ? tagAsal(o.jenis) : '<span class="jm-tag jm-tag--' + jenis + '">' + esc(z ? LJ[jenis] : LJ.teknokrat) + '</span>') + (o.jp ? '<small class="jm-jp">' + esc(o.jp) + '</small>' : '');
    if (o.kod === undefined) { return h; }
    return h + (z ? '<button type="button" class="wk-ke" data-wk="ke:' + z.kod + '"><span aria-hidden="true">📍</span> <span>' + tempat(z) + (o.t ? '' : '<br>' + angka(z)) + '</span></button>' : '<small class="wk-sn">🏛️ <span>Senator Dewan Negara, tiada kerusi Parlimen</span></small>');
  }
  function tagAsal(j) { return W.MyPolitikJemaahUI.tag(j); }
  function senarai(p, w) {
    var J = W.MyPolitikJemaah, l = J.senarai(p), kab = w && w.kabinet, U = J.CONFIG.UTAMA, cari = {}; if (kab) { kab.forEach(function (o) { cari[o.portfolio + (o.t ? '|t' : '')] = o; }); }
    var ut = function (r) { return r.anda || r.andaT || /Perdana Menteri( Kedua)?$/.test(r.portfolio) || r.kanan || U.indexOf(r.portfolio) >= 0; }, papar = st.jm.semua ? l : l.filter(ut);
    return '<div class="wk-jm">' + papar.map(function (r) {
      var a = cari[r.portfolio] || { portfolio: r.portfolio, nama: r.menteri, jenis: r.jenis, jp: r.jawatanParti, anda: r.anda }, t = r.timbalan === undefined ? null : cari[r.portfolio + '|t'] || { nama: r.timbalan, jenis: r.jenisT, anda: r.andaT, t: true };
      return '<div class="wk-b' + (r.anda || r.andaT ? ' is-anda' : '') + '"><i aria-hidden="true">' + (IKON[r.portfolio] || '🏛️') + '</i><div><span class="wk-p">' + esc(r.portfolio) + '</span>' + (r.kanan ? ' <span class="jm-tag">⭐ Menteri Kanan</span>' : '') + (r.parti ? ' <span class="jm-tag" data-i18n-skip data-jenama-skip>' + esc(r.parti === 'GERAKAN' ? 'Gerakan' : r.parti) + '</span>' : '') + orang(a, w) + (t ? '<div class="wk-t"><span class="wk-p">Timbalan</span>' + orang(t, w) + '</div>' : '') + '</div></div>';
    }).join('') + '</div><button type="button" class="btn btn--sm btn--block" data-wk="semua">' + (st.jm.semua ? 'Tunjuk portfolio utama sahaja' : 'Senarai penuh (' + l.length + ' jawatan)') + '</button>';
  }
  function warnaKerusi(z, p, w, m) {
    if (m !== 'jm' || !w.kabinet) { return warna(z.blok, p); }
    var j = z.jawatan.filter(function (x) { return !x.t; })[0]; return j ? WJ[j.papar] || WJ.anda : w.kj.indexOf(z.blok) >= 0 ? '#F4E7B8' : '#DFE1E6';
  }
  function kotak(z, p) {
    if (!z) { return '<p>Ketik satu kerusi pada peta untuk melihat Ahli Parlimennya.</p>'; }
    return '<b data-i18n-skip data-jenama-skip>' + esc(z.kod + ' ' + z.nama) + '</b> · ' + sk(z.negeri) + '<p>' + (z.anda ? '<b>Anda</b>' : '<b data-i18n-skip data-jenama-skip>' + esc(z.mp) + '</b>' + kelTag(z)) + ' · ' + label(z, p) + '</p>' + (z.jawatan.length ? '<p>🏛️ ' + z.jawatan.map(jwt).join(' · ') + '</p>' : '') + '<p class="wk-kc">' + angka(z) + '</p>';
  }
  function peta(p, w, m) {
    if (!geo) { if (gagal === true) { return '<p class="note">Peta tidak dapat dimuat. Semak sambungan internet.</p><button type="button" class="btn btn--sm" data-wk="cuba">Cuba lagi</button>'; } muatPeta(); return '<p class="note">Memuat peta…</p>'; }
    var ix = {}, s = st[m], jm = m === 'jm' && w.kabinet; w.kerusi.forEach(function (z) { ix[z.kod] = z; }); if (!s.kod && w.anda) { s.kod = w.anda; }
    function satu(F, nama, kelas) {
      var q = F.reduce(function (a, f) { return [Math.min(a[0], f.bbox[0]), Math.min(a[1], f.bbox[1]), Math.max(a[2], f.bbox[2]), Math.max(a[3], f.bbox[3])]; }, [1e9, 1e9, -1e9, -1e9]), g = (q[2] - q[0]) * 0.02;
      var ment = function (f) { return jm && ix[f.id].jawatan.some(function (j) { return !j.t; }) ? 1 : 0; }, ini = function (f) { return f.id === s.kod ? 2 : 0; };
      return '<svg class="' + kelas + '" viewBox="' + [q[0] - g, q[1] - g, q[2] - q[0] + 2 * g, q[3] - q[1] + 2 * g].join(' ') + '" role="img" aria-label="' + nama + '">' + F.slice().sort(function (a, b) { return ment(a) + ini(a) - ment(b) - ini(b); }).map(function (f) { return '<path d="' + f.d + '" fill="' + warnaKerusi(ix[f.id], p, w, m) + '" class="' + (ini(f) ? 'is-ini' : ment(f) ? 'is-mn' : '') + '" data-wk="kod:' + f.id + '"/>'; }).join('') + '</svg>';
    }
    var bo = function (f) { return /^(12|13|15)$/.test(String(f.negeri)); }, bil = {}; w.kerusi.forEach(function (z) { bil[z.blok] = (bil[z.blok] || 0) + 1; });
    var lg = jm ? ['anda', 'rakan', 'borneo'].map(function (j) { return '<span><i style="background:' + WJ[j] + '"></i><span>Menteri: ' + LJ[j] + '</span></span>'; }).join('') + '<span><i style="background:#F4E7B8"></i><span>Kerusi kerajaan lain</span></span><span><i style="background:#DFE1E6"></i><span>Pembangkang</span></span>'
      : ['PARTI', 'RAKAN', 'LAIN', 'PH', 'PN'].filter(function (k) { return bil[k]; }).map(function (k) { return '<span><i style="background:' + warna(k, p) + '"></i>' + label({ blok: k, blokNama: M.namaBlok(p, k) }, p) + ' ' + sk(bil[k]) + '</span>'; }).join('');
    return '<div class="wk-kt" role="status">' + kotak(ix[s.kod], p) + '</div>' + satu(geo.filter(function (f) { return !bo(f); }), 'Peta kerusi Semenanjung', 'wk-sem') + satu(geo.filter(bo), 'Peta kerusi Sabah dan Sarawak', 'wk-bor') + '<div class="wk-lg">' + lg + '</div><p class="note">Kerusi bandar kecil pada peta: cari namanya dalam 222 kerusi.</p>';
  }
  function tapis(w, m) { var s = st[m], c = String(s.cari || '').trim().toLowerCase(); return w.kerusi.filter(function (z) { return (!s.ng || z.ng === s.ng) && (!s.blok || (s.blok === 'MN' ? z.jawatan.length : z.blok === s.blok)) && (!c || (z.kod + ' ' + z.nama + ' ' + z.mp).toLowerCase().indexOf(c) >= 0); }); }
  function jadual(p, w, m) {
    var l = tapis(w, m), n = st[m].had || LANGKAH;
    return '<p class="note" role="status">' + l.length + ' kerusi</p>' + (l.length ? '' : '<p>Tiada kerusi yang sepadan.</p>') + '<ul class="wk-l">' + l.slice(0, n).map(function (z) {
      return '<li' + (z.anda ? ' class="is-anda"' : '') + '><button type="button" data-wk="ke:' + z.kod + '"><span><b data-i18n-skip data-jenama-skip>' + esc(z.kod + ' ' + z.nama) + '</b><br>' + (z.anda ? '<b>Anda</b>' : sk(z.mp) + kelTag(z)) + (z.jawatan.length ? '<br><b>🏛️ ' + z.jawatan.map(jwt).join(' · ') + '</b>' : '') + '</span><span><i style="background:' + warna(z.blok, p) + '"></i>' + label(z, p) + (z.pct == null ? '' : '<br>' + sk(z.pct + '%')) + '</span></button></li>';
    }).join('') + '</ul>' + (l.length > n ? '<button type="button" class="btn btn--sm btn--block" data-wk="lagi">Tunjuk lagi</button>' : '');
  }
  function semuaK(p, w, m) {
    var s = st[m], ng = {}, bl = {}; w.kerusi.forEach(function (z) { ng[z.ng] = z.negeri; bl[z.blok] = z.blokNama; });
    return '<div class="wk-cr"><input type="search" data-wk-cari aria-label="Cari kerusi atau nama" placeholder="Cari kerusi atau nama" value="' + esc(s.cari || '') + '"><select data-wk-ng aria-label="Negeri"><option value="">Semua negeri</option>' + Object.keys(ng).sort(function (a, b) { return ng[a] < ng[b] ? -1 : 1; }).map(function (k) { return '<option value="' + k + '"' + (s.ng === k ? ' selected' : '') + ' data-i18n-skip>' + esc(ng[k]) + '</option>'; }).join('') + '</select>' +
      '<select data-wk-blok aria-label="Parti"><option value="">Semua parti</option>' + (w.kabinet ? '<option value="MN"' + (s.blok === 'MN' ? ' selected' : '') + '>Kabinet sahaja</option>' : '') + ['PARTI', 'RAKAN', 'LAIN', 'PH', 'PN'].filter(function (k) { return bl[k]; }).map(function (k) { return '<option value="' + k + '"' + (s.blok === k ? ' selected' : '') + '>' + esc(bl[k]) + '</option>'; }).join('') + '</select></div><div data-wk-jadual>' + jadual(p, w, m) + '</div>';
  }
  function isi(p, m) {
    var t = st[m].tab, ada = data(), w = ada ? M.wakil(p) : null, T = [['p', '🗺️ Peta kerusi'], ['a', '222 kerusi']], h; if (m === 'jm') { T.unshift(['s', 'Senarai']); }
    if (m === 'jm' && !(w && w.kabinet) && ada) { st.jm.tab = 's'; return senarai(p, null); }                // tiada data kerusi yang sepadan: senarai biasa
    if (t === 's') { h = senarai(p, w); } else if (!w) { h = '<p class="note">' + (ada ? 'Belum ada keputusan PRU untuk dipaparkan.' : 'Memuat data kerusi…') + '</p>'; } else { h = t === 'p' ? peta(p, w, m) : semuaK(p, w, m); }
    return seg(m, T) + h + '<p class="note wk-nota">Ahli Parlimen lain ialah watak rekaan. Pemenang setiap kerusi ialah anggaran yang sama jumlahnya dengan carta Dewan.</p>';
  }
  function kabinet(p) { try { return '<div class="wk" data-wk-kad="jm">' + isi(p, 'jm') + '</div>'; } catch (e) { return ''; } }
  function segar(m) { var p = S.loadPlayer(); if (!p) { return; } Array.prototype.forEach.call(D.querySelectorAll('[data-wk-kad]'), function (x) { var n = x.getAttribute('data-wk-kad'); if (!m || m === n) { x.innerHTML = isi(p, n); } }); }
  function buka() { var p = S.loadPlayer(), U = W.NusaUI; if (!p || !U || !U.modal) { return; } st.sm = { tab: 'a' }; return U.modal({ tajuk: '🏛️ Ahli Parlimen', isi: '<div class="wk" data-wk-kad="sm">' + isi(p, 'sm') + '</div>' }); }

  /* v16.43 (baris 152): senarai pemenang DUN */
  var sd = { cari: '', blok: '', had: 0 };
  function senaraiDUN(p, w) {
    var c = sd.cari.trim().toLowerCase(), l = w.kerusi.filter(function (z) { return (!sd.blok || z.blok === sd.blok) && (!c || (z.kod + ' ' + z.nama + ' ' + z.mp + ' ' + z.parlimen).toLowerCase().indexOf(c) >= 0); }), n = sd.had || LANGKAH, K0 = W.MyPolitikKabinet;
    return '<p class="note" role="status">' + l.length + ' kerusi</p>' + (l.length ? '' : '<p>Tiada kerusi yang sepadan.</p>') + '<ul class="wk-l wk-dn">' + l.slice(0, n).map(function (z) {
      return '<li' + (z.anda ? ' class="is-anda"' : '') + '><div><span><b data-i18n-skip data-jenama-skip>' + esc(z.kod + ' ' + z.nama) + '</b><br>' + (z.anda ? '<b>Anda</b>' : sk(z.mp) + kelTag(z)) + (z.ketua ? '<br><b>🏛️ <span>' + esc(K0 && K0.labelKetua ? K0.labelKetua(p) : 'Menteri Besar') + '</span></b>' : '') + (z.prk ? '<br><small>Menang PRK</small>' : '') + '</span><span><i style="background:' + warna(z.blok, p, true) + '"></i>' + label(z, p) + (z.pct == null ? '' : '<br>' + sk(z.pct + '%') + '<br><small><span>majoriti</span> ' + sk(fmt(z.maj)) + '</small>') + '</span></div></li>';
    }).join('') + '</ul>' + (l.length > n ? '<button type="button" class="btn btn--sm btn--block" data-wkd="lagi">Tunjuk lagi</button>' : '');
  }
  function isiDUN(p) {
    if (!data()) { return '<p class="note">Memuat data kerusi…</p>'; } var w = M.wakilDUN(p); if (!w) { return '<p class="note">Belum ada keputusan DUN untuk dipaparkan.</p>'; }
    var bl = {}; w.kerusi.forEach(function (z) { bl[z.blok] = (bl[z.blok] || 0) + 1; });
    return '<p><b data-i18n-skip>' + esc(w.negeri) + '</b> · <span>' + w.jumlah + ' kerusi</span> · <span>majoriti</span> ' + w.ambang + '</p><div class="wk-lg">' + KD.filter(function (k) { return bl[k]; }).map(function (k) { return '<span><i style="background:' + warna(k, p, true) + '"></i>' + label(w.kerusi.filter(function (z) { return z.blok === k; })[0], p) + ' ' + sk(bl[k]) + '</span>'; }).join('') + '</div>' +
      '<div class="wk-cr"><input type="search" data-wkd-cari aria-label="Cari kerusi atau nama" placeholder="Cari kerusi atau nama" value="' + esc(sd.cari) + '"><select data-wkd-blok aria-label="Parti"><option value="">Semua parti</option>' + KD.filter(function (k) { return bl[k]; }).map(function (k) { return '<option value="' + k + '"' + (sd.blok === k ? ' selected' : '') + '>' + esc(w.kerusi.filter(function (z) { return z.blok === k; })[0].blokNama) + '</option>'; }).join('') + '</select></div><div data-wkd-jadual>' + senaraiDUN(p, w) + '</div>' +
      '<p class="note wk-nota">ADUN lain ialah watak rekaan. Pemenang setiap kerusi ialah anggaran yang sama jumlahnya dengan carta Dewan.</p>';
  }
  var KD = ['PARTI', 'RAKAN', 'LAIN', 'PH', 'PN'];
  function bukaDUN() { var p = S.loadPlayer(), U = W.NusaUI; if (!p || !U || !U.modal) { return; } sd = { cari: '', blok: '', had: 0 }; return U.modal({ tajuk: '🏛️ ADUN negeri anda', isi: '<div class="wk" data-wkd-kad>' + isiDUN(p) + '</div>' }); }
  function segarDUN() { var x = D.querySelector('[data-wkd-kad]'), p = S.loadPlayer(); if (x && p) { x.innerHTML = isiDUN(p); } }
  function ubahDUN(ev) {
    var t = ev.target; if (!t || !t.hasAttribute) { return; } if (t.hasAttribute('data-wkd-cari')) { sd.cari = t.value; } else if (t.hasAttribute('data-wkd-blok')) { sd.blok = t.value; } else { return; }
    sd.had = 0; var p = S.loadPlayer(), w = M.wakilDUN(p), j = D.querySelector('[data-wkd-jadual]'); if (w && j) { j.innerHTML = senaraiDUN(p, w); }
  }
  D.addEventListener('input', ubahDUN); D.addEventListener('change', ubahDUN);
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-wkd]') : null; if (!b) { return; } if (b.getAttribute('data-wkd') === 'buka') { bukaDUN(); return; }
    var p = S.loadPlayer(), w = M.wakilDUN(p), j = D.querySelector('[data-wkd-jadual]'), n = sd.had || LANGKAH; sd.had = n + LANGKAH; if (w && j) { j.innerHTML = senaraiDUN(p, w); var li = j.querySelectorAll('li')[n]; if (li) { li.tabIndex = -1; li.focus({ preventScroll: true }); } }
  });

  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-wk]') : null; if (!b) { return; }
    var a = b.getAttribute('data-wk').split(':'), k = b.closest('[data-wk-kad]'), m = k ? k.getAttribute('data-wk-kad') : null; if (a[0] === 'buka') { buka(); return; } if (!m) { return; } var s = st[m];
    if (a[0] === 'tab') { s.tab = a[1]; } else if (a[0] === 'kod') { s.kod = a[1]; } else if (a[0] === 'ke') { s.kod = a[1]; s.tab = 'p'; } else if (a[0] === 'semua') { s.semua = !s.semua; } else if (a[0] === 'lagi') { s.had = (s.had || LANGKAH) + LANGKAH; } else if (a[0] === 'cuba') { gagal = false; } else { return; }
    var lama = a[0] === 'lagi' ? k.querySelectorAll('.wk-l li').length : 0; segar(m);
    var f = a[0] === 'tab' || a[0] === 'ke' ? k.querySelector('[data-wk="tab:' + s.tab + '"]') : a[0] === 'semua' ? k.querySelector('[data-wk="semua"]') : lama ? k.querySelectorAll('.wk-l button')[lama] : null; if (f) { f.focus({ preventScroll: a[0] !== 'ke' }); }
    if (a[0] === 'ke' && k.scrollIntoView) { k.scrollIntoView({ block: 'start' }); }
  });
  function ubah(ev) {
    var t = ev.target, k = t && t.closest ? t.closest('[data-wk-kad]') : null; if (!k) { return; } var m = k.getAttribute('data-wk-kad'), s = st[m];
    if (t.hasAttribute('data-wk-cari')) { s.cari = t.value; } else if (t.hasAttribute('data-wk-ng')) { s.ng = t.value; } else if (t.hasAttribute('data-wk-blok')) { s.blok = t.value; } else { return; }
    s.had = LANGKAH; var p = S.loadPlayer(), w = M.wakil(p), j = k.querySelector('[data-wk-jadual]'); if (w && j) { j.innerHTML = jadual(p, w, m); }
  }
  D.addEventListener('input', ubah); D.addEventListener('change', ubah);
  W.NusaWakilUI = { kabinet: kabinet, buka: buka, bukaDUN: bukaDUN, segar: segar };
})(window);
/* js/jemaah-ui.js */
;/* ==========================================================================
   Nusa Politik — js/jemaah-ui.js   (v12.1; v13.46: pilih TPM, 29 portfolio, calon daripada struktur parti)
   Kad "Bentuk Jemaah Menteri" (Perdana Menteri) dan "Jemaah Menteri" (semua pemain dalam kerajaan) di tab Tindakan,
   di bawah kad Kabinet. Logik dalam js/jemaah.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var J = W.MyPolitikJemaah, S = W.MyPolitikSave;
  if (!J || !S) { return; }
  var pilih = null, kunciPilih = null;                    // pilihan sementara (sebelum diumumkan), kekal walaupun panel dilukis semula

  var esc = W.NusaAsas.esc;
  function tag(jenis, pencabar) {
    return '<span class="jm-tag jm-tag--' + jenis + '">' + esc(J.JENIS_LABEL[jenis] || jenis) + '</span>' + (pencabar ? '<span class="jm-tag jm-tag--pencabar">Pencabar</span>' : '');
  }
  function meter(label, nilai, peratus, nota) {
    var w = Math.max(0, Math.min(100, peratus)), warna = w >= 60 ? 'var(--success)' : w >= 40 ? 'var(--warning)' : 'var(--danger)';
    return '<div class="jm-meter"><div class="jm-meter__t"><span>' + esc(label) + '</span><b>' + esc(nilai) + '</b></div><div class="jm-meter__b"><i style="width:' + w + '%;background:' + warna + '"></i></div><small>' + esc(nota) + '</small></div>';
  }
  function htmlMeter(p) {
    var n = J.nilai(p, pilih), C = J.CONFIG;
    var h = meter('Kecekapan', n.kecekapan + '/100', n.kecekapan, 'Penarafan Tadbir Urus awal ' + n.tadbir) +
      meter('Kesetiaan kepada anda', n.kesetiaan + '/100', n.kesetiaan, 'Tekanan Politik setiap bulan ' + (n.tekananBulanan > 0 ? '+' : '') + n.tekananBulanan) +
      meter('Kuota rakan gabungan', n.rakan + '/' + n.kuotaRakan, n.rakan / n.kuotaRakan * 100, n.rakan >= n.kuotaRakan ? 'Kuota dipenuhi' : 'Kurang ' + (n.kuotaRakan - n.rakan) + ': Hubungan Gabungan -' + (n.kuotaRakan - n.rakan) * C.PENALTI_RAKAN) +
      meter('Wakil Sabah dan Sarawak', n.borneo + '/' + C.KUOTA_BORNEO, n.borneo / C.KUOTA_BORNEO * 100, n.borneo >= C.KUOTA_BORNEO ? 'Wakil Borneo mencukupi' : 'Hubungan Gabungan -' + C.PENALTI_BORNEO);
    if (n.janjiTPM) { h += '<p class="note">' + (n.mungkir ? '⚠️ ' : '🤝 ') + '<span>' + esc('Perjanjian gabungan: jawatan Timbalan PM dijanjikan kepada ' + n.janjiTPM + '.') + '</span>' + (n.mungkir ? ' <span>' + esc('Mungkir janji: Hubungan Gabungan -' + C.MUNGKIR_TPM + '.') + '</span>' : '') + '</p>'; }   // v16.26
    return h;
  }
  /** v13.46: semakan struktur parti (di bawah senarai portfolio). */
  function htmlSemak(p) {
    var n = J.nilai(p, pilih), C = J.CONFIG, h = '<h3 style="margin:4px 0">③ Semakan</h3>', baris = [];
    baris.push(['Timbalan Presiden diberi jawatan', !n.tpm ? '–' : n.tpTPM ? 'TPM ✔' : 'Dilangkau ✖', n.tpTPM]);
    baris.push(['Naib Presiden dalam Kabinet', n.npDalam + ' / ' + n.npJumlah + (n.npDalam >= n.npJumlah ? ' ✔' : ''), n.npDalam >= n.npJumlah]);
    baris.push(['Portfolio lain dipilih', n.bilLain + ' / ' + (J.senaraiPortfolio().length - C.UTAMA.length) + ' (selebihnya automatik)', true]);
    h += '<ul class="jm-semak">' + baris.map(function (b) { return '<li><span>' + esc(b[0]) + '</span><b class="' + (b[2] ? 'jm-ok' : 'jm-amaran') + '">' + esc(b[1]) + '</b></li>'; }).join('') + '</ul>';
    if (n.tertinggal.length) { h += '<p class="note jm-amaran">Pemimpin parti tiada jawatan: ' + esc(n.tertinggal.join(', ')) + ' (Kesetiaan -' + C.PEMIMPIN_TERTINGGAL + ' setiap seorang).</p>'; }
    if (n.pencabarTiada.length) { h += '<p class="note">Pencabar belum dilantik: ' + esc(n.pencabarTiada.join(', ')) + '. Melantik pencabar melemahkan mereka (-15%).</p>'; }
    if (n.duplikat.length) { h += '<p class="note jm-amaran">⚠️ Seorang hanya boleh memegang satu jawatan: ' + esc(n.duplikat.join(', ')) + '.</p>'; }
    return h;
  }
  function lbl() { return (W.MyPolitikI18n && W.MyPolitikI18n.getLanguage() === 'EN' ? ['Skill ', 'Loyalty '] : ['Cekap ', 'Setia ']); }
  function labelCalon(c) { var z = lbl(); return (c.jenis === 'anda' ? c.jawatan + ': ' : /^ketua_/.test(c.kat) ? 'Ketua: ' : '') + c.nama + ' · ' + z[0] + c.kecekapan + ' · ' + z[1] + c.kesetiaan + (c.pencabar ? ' · Pencabar' : ''); }
  /** v17.34 (baris 451): jawatan yang sudah diberi kepada calon ini ('' = belum). Nama yang sudah dipilih dikunci dalam senarai lain. */
  function sudahPilih(id, nm) { if (!pilih || !id || id === 'saya') { return ''; } if (pilih.tpm === id || pilih.tpm2 === id) { return 'TPM'; } var m = pilih.m || {}, k; for (k in m) { if (m[k] === id && k !== nm) { return k.replace(/^Menteri /, ''); } } return ''; }
  function tandaPilih() { Array.prototype.forEach.call(W.document.querySelectorAll('.jm-kad select[data-jm-port] option'), function (o) { if (!o.value || o.value === 'saya') { return; } var sl = o.closest('select'), z = sudahPilih(o.value, sl.getAttribute('data-jm-port')), a = o.getAttribute('data-asal') || o.textContent; o.setAttribute('data-asal', a); o.disabled = !!z && sl.value !== o.value; o.textContent = z ? '✓ ' + a + ' (' + z + ')' : a; }); }
  function pn(k) { return k === 'GERAKAN' ? 'Gerakan' : k === 'RAKAN' ? 'Rakan' : k; }
  var sk = W.NusaAsas.tetap;
  function pilihan(k, nilaiKini, auto, nm) {
    var agama = J.portfolioAgama(nm);   // v16.25
    var kt = function (j) { return (k.tpm || []).filter(function (c) { return c.jenis === j; }); }, kump = [[J.JENIS_LABEL.anda, k.parti]];   // v17.00 (baris 369): ketua parti rakan yang tidak menjadi TPM boleh dilantik menteri
    ['rakan', 'borneo'].forEach(function (j) { var l = kt(j).concat(k[j]), ps = l.map(function (c) { return c.parti; }).filter(function (z, i, a) { return z && a.indexOf(z) === i; }); if (!ps.length) { kump.push([J.JENIS_LABEL[j], l]); } ps.forEach(function (z) { kump.push([pn(z), l.filter(function (c) { return c.parti === z; })]); }); });   // v17.04: ikut parti
    kump.push(['🎓 Teknokrat', k.teknokrat || []]);
    return '<option value="">' + (auto ? 'Automatik' : '— Pilih —') + '</option>' + (nm === 'Menteri Kewangan' ? '<option value="saya"' + (nilaiKini === 'saya' ? ' selected' : '') + '>👑 Saya sendiri (merangkap PM)</option>' : '') + kump.map(function (g) {
      return '<optgroup label="' + esc(g[0]) + '">' + g[1].filter(function (c) { return !agama || J.orangIslam(c.nama); }).map(function (c) { var z = sudahPilih(c.id, nm); return '<option value="' + esc(c.id) + '" data-asal="' + esc(labelCalon(c)) + '"' + (nilaiKini === c.id ? ' selected' : z ? ' disabled' : '') + '>' + esc((z ? '✓ ' : '') + labelCalon(c) + (z ? ' (' + z + ')' : '')) + '</option>'; }).join('') + '</optgroup>';
    }).join('');
  }
  /* v17.04: permintaan rakan, TPM kedua dan portfolio TPM, Menteri Kanan, runding */
  var MAHU = { tpm: 'Timbalan PM', kanan: 'Menteri Kanan', menteri: 'Satu jawatan menteri' };
  function mahuTeks(m) { return MAHU[m] || String(m).replace(/^Menteri /, ''); }
  function htmlRakan(p) {
    var n = J.nilai(p, pilih); if (!n.pihak || !n.pihak.length) { return ''; }
    return '<h3 style="margin:4px 0">🤝 <span>Permintaan rakan</span></h3>' + n.pihak.map(function (x) {
      var pr = Math.max(0, Math.min(100, x.puas)), w = pr >= 60 ? 'var(--success)' : pr >= 40 ? 'var(--warning)' : 'var(--danger)';
      return '<div class="jm-rk"><div class="jm-meter__t"><span>' + sk(pn(x.kod)) + ' · <span>' + x.n + ' kerusi</span></span><b data-i18n-skip>' + x.puas + '</b></div><div class="jm-meter__b"><i style="width:' + pr + '%;background:' + w + '"></i></div><small><span>Mahu:</span> ' + x.mahu.map(function (m) { return '<span' + (x.dapat.indexOf(m) >= 0 ? ' class="jm-ok"' : '') + '>' + (x.dapat.indexOf(m) >= 0 ? '✅ ' : '') + '<span>' + esc(mahuTeks(m)) + '</span></span>'; }).join(x.mahu.length > 1 && x.jenis === 'borneo' ? ' <span>atau</span> ' : ' · ') + ' · <span>Jawatan</span> <span data-i18n-skip>' + x.jawatan + ' / ' + x.patut + '</span></small></div>';
    }).join('') + '<p class="note">Kepuasan ini menjadi kepuasan blok di Pejabat PM. Bawah 25: mereka menarik sokongan.</p>';
  }
  function htmlRunding(p) {
    var n = J.nilai(p, pilih), C = J.CONFIG, l = (n.pihak || []).filter(function (x) { return x.puas < 60 || x.timbalan; }).slice(0, 4), bil = (n.pihak || []).filter(function (x) { return x.timbalan; }).length, h = ''; if (!l.length && !n.tertinggal.length) { return ''; }
    h = '<h3 style="margin:8px 0 4px">💬 <span>Runding sebelum umum</span></h3>'; l.forEach(function (x) { h += '<button type="button" class="jm-rb' + (x.timbalan ? ' is-on' : '') + '" data-jm-tim="' + x.kod + '" aria-pressed="' + !!x.timbalan + '"' + (!x.timbalan && bil >= C.TIMBALAN.maks ? ' disabled' : '') + '><b>' + sk(pn(x.kod)) + ': <span>satu lagi timbalan menteri</span></b><small>Kepuasan mereka +6 · Kesetiaan parti −1</small></button>'; });
    if (n.tertinggal.length) { h += '<button type="button" class="jm-rb' + (pilih.pujuk ? ' is-on' : '') + '" data-jm-pujuk aria-pressed="' + !!pilih.pujuk + '"' + (!pilih.pujuk && (Number(p.ap) || 0) < C.PUJUK.ap ? ' disabled' : '') + '><b>Pujuk pemimpin parti yang tiada jawatan</b><small><span data-i18n-skip>1 AP</span> · <span>Kekecewaan mereka separuh</span></small></button>'; } return h;
  }
  function pilihPort(nilaiKini, lain, attr) { return '<select ' + attr + '><option value="">Tanpa portfolio</option>' + J.senaraiPortfolio().filter(function (nm) { return nm !== lain; }).map(function (nm) { return '<option value="' + esc(nm) + '"' + (nilaiKini === nm ? ' selected' : '') + '>' + esc(nm) + '</option>'; }).join('') + '</select>'; }
  function htmlTPM2(k, p) {
    return '<label class="jm-port"><span>Portfolio TPM</span>' + pilihPort(pilih.tpmP, pilih.tpm2P, 'data-jm-tpmp') + '</label><label class="jm-port"><span>TPM kedua</span><select data-jm-tpm2><option value="">Tiada</option>' + J.calonTPM(p, k).filter(function (c) { return c.id !== pilih.tpm; }).map(function (c) { return '<option value="' + esc(c.id) + '"' + (pilih.tpm2 === c.id ? ' selected' : '') + '>' + esc((c.parti ? pn(c.parti) + ': ' : c.jawatan + ': ') + c.nama) + '</option>'; }).join('') + '</select></label>' +
      (pilih.tpm2 ? '<label class="jm-port"><span>Portfolio TPM kedua</span>' + pilihPort(pilih.tpm2P, pilih.tpmP, 'data-jm-tpm2p') + '</label>' : '') + '<p class="note">TPM kedua memuaskan satu lagi rakan, tetapi Kesetiaan −3.</p>';
  }
  function baris(k, nm, auto) {
    var tp = pilih.tpmP === nm || pilih.tpm2P === nm, v = pilih.m[nm], on = (pilih.kanan || []).indexOf(nm) >= 0;
    return '<div class="jm-port"><span>' + esc(nm) + (v && v !== 'saya' && !tp ? '<button type="button" class="jm-kn' + (on ? ' is-on' : '') + '" data-jm-kanan="' + esc(nm) + '" aria-pressed="' + on + '"' + (!on && (pilih.kanan || []).length >= J.CONFIG.KANAN.maks ? ' disabled' : '') + '>⭐ <span>Menteri Kanan</span></button>' : '') + '</span>' + (tp ? '<b>Dipegang TPM</b>' : '<select data-jm-port="' + esc(nm) + '" aria-label="' + esc(nm) + '">' + pilihan(k, v, auto, nm) + '</select>') + '</div>';
  }
  function notaTPM(c, n) {
    var C = J.CONFIG;
    if (c.kat === 'tp') { return 'Tradisi: Timbalan Presiden menjadi TPM. Kesetiaan +' + C.TPM_TRADISI + '.'; }
    if (c.kat === 'ketua_rakan') { return 'Hubungan Gabungan +' + C.TPM_HUB_RAKAN + '. Timbalan Presiden dilangkau: Kesetiaan -' + C.TPM_LANGKAU + ', kuasa pencabar +10%.'; }
    if (c.kat === 'ketua_borneo') { return 'Dikira wakil Borneo; Hubungan Gabungan +' + C.TPM_HUB_BORNEO + '. Timbalan Presiden dilangkau: Kesetiaan -' + C.TPM_LANGKAU + ', kuasa pencabar +10%.'; }
    return 'Timbalan Presiden dilangkau: Kesetiaan -' + C.TPM_LANGKAU + ', kuasa pencabar +10%.';
  }
  function kadBentuk(p) {
    var k = J.kolam(p), C = J.CONFIG, kunci = (p.jemaah && p.jemaah.kunci) + '|' + p.id + '|' + ((p.jemaah && p.jemaah.tahunRombak) || 0);
    if (!pilih || kunciPilih !== kunci || Array.isArray(pilih)) { pilih = { tpm: null, m: {}, kanan: [], timbalan: {} }; kunciPilih = kunci; }
    var lain = J.senaraiPortfolio().filter(function (nm) { return C.UTAMA.indexOf(nm) < 0; });
    var bukaL = !!(W.document.querySelector('.jm-lain') || {}).open;
    var h = '<section class="card jm-kad" aria-labelledby="jm-tajuk"><h2 class="card__title" id="jm-tajuk" style="margin:0 0 4px">🏛️ ' + (p.jemaah && p.jemaah.rombak ? 'Rombakan Kabinet' : 'Bentuk Jemaah Menteri') + '</h2>' +
      '<p class="note">Pilih Timbalan Perdana Menteri dan menteri bagi ' + C.UTAMA.length + ' portfolio utama. ' + lain.length + ' portfolio lain pilihan (dibiar = automatik). Calon parti anda ialah pemimpin dalam struktur parti; seorang satu jawatan. Nama ialah watak rekaan.</p><div class="jm-grid"><div><div data-jm-rakan>' + htmlRakan(p) + '</div>';
    h += '<fieldset class="jm-slot"><legend>① Timbalan Perdana Menteri</legend>' + J.calonTPM(p, k).map(function (c) {
      return '<label class="jm-calon"><input type="radio" name="jm-tpm" value="' + esc(c.id) + '" data-jm-tpm' + (pilih.tpm === c.id ? ' checked' : '') + '>' +
        '<span><b>' + esc(c.nama) + '</b> ' + tag(c.jenis) + '<small>' + esc(c.jawatan) + ' · Kecekapan ' + c.kecekapan + ' · Kesetiaan ' + c.kesetiaan + '</small><small>' + esc(notaTPM(c)) + '</small></span></label>';
    }).join('') + htmlTPM2(k, p) + '</fieldset>';
    h += '<fieldset class="jm-slot"><legend>② Portfolio utama (' + C.UTAMA.length + ' · wajib)</legend>' + C.UTAMA.map(function (nm) {
      return baris(k, nm, false);
    }).join('') + '</fieldset>';
    h += '<details class="jm-slot jm-lain"' + (bukaL ? ' open' : '') + '><summary>Portfolio lain (' + lain.length + ' · pilihan)</summary>' + lain.map(function (nm) {
      return baris(k, nm, true);
    }).join('') + '</details>';
    h += '<p class="note">⭐ <span>Menteri Kanan: maksimum 4. Memuaskan rakan tanpa menambah TPM.</span></p><div data-jm-semak>' + htmlSemak(p) + '</div><div data-jm-runding>' + htmlRunding(p) + '</div></div><div class="jm-imbangan" data-jm-meter>' + htmlMeter(p) + '</div></div>' +
      '<button type="button" class="btn btn--primary btn--block" data-jm="umum">📜 Umumkan Jemaah Menteri</button></section>';
    return h;
  }
  function kadSenarai(p) {
    var l = J.senarai(p); if (!l) { return ''; }
    var h = '<section class="card jm-kad"><h2 class="card__title" style="margin:0 0 4px">🏛️ Jemaah Menteri</h2><p class="note">Anggota kabinet persekutuan penggal ini. Jawatan anda diserlahkan. Nama ialah watak rekaan.</p>' + (W.MyPolitikPemerintah && W.MyPolitikPemerintah.sementara(p) ? '<p class="note"><b>⏳ <span>Kerajaan sementara</span></b> · <span>Kabinet lama menjalankan tugas harian sehingga kerajaan baharu dibentuk.</span></p>' : '');   // v16.54 (baris 181)
    if (J.adalahPM(p)) {
      var b = J.bolehRombak(p);
      h += '<button type="button" class="btn btn--sm" data-jm="rombak"' + (b.boleh ? '' : ' disabled') + '>🔄 Rombak kabinet (' + J.CONFIG.ROMBAK_AP + ' AP)</button>' + (b.boleh ? '' : ' <small class="note">' + esc(b.sebab) + '</small>');
    }
    h += (W.NusaWakilUI ? W.NusaWakilUI.kabinet(p) : '') + '</section>';   // v16.09: senarai, peta kerusi, 222 kerusi (js/wakil-ui.js)
    return h;
  }
  function kad(p) {
    try {
      if (!p) { return ''; }
      if (J.perluBentuk(p)) { return kadBentuk(p); }
      return kadSenarai(p);
    } catch (e) { return ''; }
  }

  function UI() { return W.NusaUI || {}; }
  W.document.addEventListener('change', function (ev) {
    var t = ev.target; if (!t || !t.hasAttribute || !pilih || Array.isArray(pilih)) { return; }
    var penuh = true;
    if (t.hasAttribute('data-jm-tpm2')) { pilih.tpm2 = t.value || null; if (!t.value) { pilih.tpm2P = null; } }
    else if (t.hasAttribute('data-jm-tpmp')) { pilih.tpmP = t.value || null; }
    else if (t.hasAttribute('data-jm-tpm2p')) { pilih.tpm2P = t.value || null; }
    else if (t.hasAttribute('data-jm-tpm')) { pilih.tpm = t.value; if (pilih.tpm2 === t.value) { pilih.tpm2 = null; pilih.tpm2P = null; } }
    else if (t.hasAttribute('data-jm-port')) { var nm = t.getAttribute('data-jm-port'); penuh = false; if (t.value) { pilih.m[nm] = t.value; } else { delete pilih.m[nm]; } if (!t.value || t.value === 'saya') { pilih.kanan = (pilih.kanan || []).filter(function (z) { return z !== nm; }); } }
    else { return; } segar(penuh, t);
  });
  /** v17.04: lukis semula kad (penuh) atau bahagian yang berubah sahaja. */
  function segar(penuh, t) {
    var p = S.loadPlayer(), D = W.document, box = D.querySelector('[data-jm-meter]'), kd = box && box.closest('.jm-kad'); if (!kd) { return; }
    if (penuh) { var sf = t && ['data-jm-tpm2p', 'data-jm-tpmp', 'data-jm-tpm2', 'data-jm-tpm', 'data-jm-kanan', 'data-jm-tim', 'data-jm-pujuk'].filter(function (x) { return t.hasAttribute(x); })[0], v = sf ? t.getAttribute(sf) : ''; kd.outerHTML = kadBentuk(p); var f = sf && D.querySelector('.jm-kad [' + sf + (v ? '="' + v + '"' : '') + ']' + (sf === 'data-jm-tpm' ? ':checked' : '')); if (f) { f.focus({ preventScroll: true }); } return; }
    tandaPilih(); box.innerHTML = htmlMeter(p); D.querySelector('[data-jm-semak]').innerHTML = htmlSemak(p); D.querySelector('[data-jm-rakan]').innerHTML = htmlRakan(p); D.querySelector('[data-jm-runding]').innerHTML = htmlRunding(p);
    if (t) { var nm = t.getAttribute('data-jm-port'), x = D.createElement('div'); x.innerHTML = baris(J.kolam(p), nm, true); t.closest('.jm-port').firstElementChild.innerHTML = x.querySelector('.jm-port').firstElementChild.innerHTML; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-jm-kanan],[data-jm-tim],[data-jm-pujuk]') : null; if (!b || b.disabled || !pilih || Array.isArray(pilih)) { return; } ev.preventDefault();
    if (b.hasAttribute('data-jm-kanan')) { var nm = b.getAttribute('data-jm-kanan'), i = (pilih.kanan = pilih.kanan || []).indexOf(nm); if (i >= 0) { pilih.kanan.splice(i, 1); } else { pilih.kanan.push(nm); } }
    else if (b.hasAttribute('data-jm-tim')) { var z = b.getAttribute('data-jm-tim'); pilih.timbalan = pilih.timbalan || {}; pilih.timbalan[z] = !pilih.timbalan[z]; } else { pilih.pujuk = !pilih.pujuk; } segar(true, b);
  });
  var st = W.document.createElement('style'); st.textContent = '.jm-rk{padding:6px 0;border-bottom:1.5px dashed var(--border)}.jm-rk small{font-size:.78rem;color:var(--text-muted)}.jm-kn{display:block;margin-top:4px;border:2px solid var(--border);border-radius:999px;background:var(--bg-elev-1);color:var(--text);font:inherit;font-size:.72rem;font-weight:700;padding:3px 9px;min-height:30px;cursor:pointer}.jm-kn.is-on,.jm-rb.is-on{background:var(--pilih,#FFF1A8);color:var(--pilih-t,#111)}.jm-kn:disabled,.jm-rb:disabled{opacity:.5}.jm-rb{display:block;width:100%;text-align:left;border:2px solid var(--border);border-radius:11px;background:var(--bg-elev-1);color:var(--text);font:inherit;padding:8px 11px;margin:0 0 7px;cursor:pointer}.jm-rb b{display:block;font-size:.88rem}.jm-rb small{font-size:.78rem}'; W.document.head.appendChild(st);
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-jm]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-jm'), r = a === 'umum' ? J.umumkan(pilih || {}) : a === 'rombak' ? J.rombak() : null;
    if (!r) { return; }
    if (r.ok && a === 'umum') { pilih = null; }
    if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (UI().render) { UI().render(); }
  });

  W.MyPolitikJemaahUI = { kad: kad, tag: tag };
})(window);
/* js/exco.js */
;/* ==========================================================================
   Nusa Politik — js/exco.js   (v14.34, maklum balas baris 57, mockup dipersetujui)
   Barisan EXCO Negeri: MB / Ketua Menteri / Premier memilih ADUN bagi setiap portfolio EXCO dalam satu senarai
   (calon terbaik dipilih awal; sahkan sekali). Portfolio ikut negeri: Semenanjung (kabinet.PORTFOLIO.DUN; MB pegang
   Tanah & Kewangan), Sabah (PORTFOLIO.SABAH), Sarawak (PORTFOLIO.SARAWAK). Pemain lain dalam kerajaan negeri melihat senarai.
   Kesan (ANDAIAN nilai permainan; sama corak dengan js/jemaah.js):
     - purata Kecekapan -> Penarafan Tadbir Urus awal = 40 + K x 0.3
     - purata Kesetiaan -> kestabilan kerajaan negeri setiap bulan: >= 60 +2, 45-59 0, < 45 -2 (Sarawak: Perpaduan GPS)
     - kerajaan campuran (gabungan ada parti lain): sekurang-kurangnya 2 EXCO rakan; setiap kekurangan Hubungan Gabungan -8
     - sekurang-kurangnya 1 EXCO wanita; jika tiada Reputasi -3
     - pencabar dalam parti dilantik: kuasa pencabar -15%; Ketua Bahagian kanan tidak dilantik: Sokongan Perwakilan -3 setiap seorang (maks 3)
     - negeri beraja: calon Integriti < 40 berpeluang 50% tidak diperkenan Istana (Hubungan Istana -5, calon kedua dilantik)
     - tidak disahkan dalam bulan dibuka: calon terbaik dilantik automatik bulan berikutnya; rombakan sekali setahun (3 AP)
   State: p.exco = { kunci, umum, sejak, tahunRombak, pilih:{portfolioId: calonId}, senarai:[{id, portfolio, nama, parti, jenis, wanita, anda}],
                     kecekapan, kesetiaan, stabilBulanan }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikExco = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function D() { return modul('MyPolitikData', 'data.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    TADBIR_ASAS: 40, TADBIR_FAKTOR: 0.3, SETIA_TINGGI: 60, SETIA_SEDERHANA: 45, STABIL: { tinggi: 2, sederhana: 0, rendah: -2 },
    KUOTA_RAKAN: 2, PENALTI_RAKAN: 8, KUOTA_WANITA: 1, PENALTI_WANITA: 3, PENCABAR_KURANG: 0.15, KANAN_PENALTI: 3, KANAN_MAKS: 3,
    INTEGRITI_ISTANA: 40, PELUANG_TOLAK: 0.5, ISTANA_PENALTI: 5, ROMBAK_AP: 3,
    /* v16.79 (baris 233): prestasi setiap EXCO */
    PRES: { tarik: 0.15, hingar: 3, had: 6, sasar: { ap: 1, bulan: 6, naik: 2 }, tegur: { ap: 1, naik: 8, setia: -6, jeda: 6 }, ganti: { ap: 2, jeda: 3, perwakilan: -2, hubungan: -4 }, TINGGI: 65, RENDAH: 45, LEMAH: 45, pop: 2, tekanan: 5 }
  };
  var JENIS_LABEL = { anda: 'Parti anda', rakan: 'Rakan gabungan' };
  /* Rakan gabungan dalam kerajaan negeri (ANDAIAN: komposisi gabungan semasa). */
  var RAKAN = { UMNO: ['MCA', 'MIC'], MCA: ['UMNO', 'MIC'], MIC: ['UMNO', 'MCA'], PPP: ['UMNO', 'MCA'], PAS: ['BERSATU'], BERSATU: ['PAS'], PEJUANG: ['PAS', 'BERSATU'], PKR: ['DAP', 'AMANAH'], DAP: ['PKR', 'AMANAH'],
    AMANAH: ['PKR', 'DAP'], PBB: ['PRS', 'SUPP', 'PDP'], PRS: ['PBB', 'SUPP', 'PDP'], SUPP: ['PBB', 'PRS', 'PDP'], PDP: ['PBB', 'PRS', 'SUPP'], GAGASAN: ['PBS', 'UPKO'], PBS: ['GAGASAN', 'UPKO'],
    UPKO: ['GAGASAN', 'PBS'], LDP: ['GAGASAN', 'PBS'], PHRS: ['GAGASAN', 'PBS'], PCS: ['GAGASAN', 'PBS'], PBRS: ['UMNO', 'GAGASAN'], WARISAN: [] };
  var BERAJA = ['johor', 'kedah', 'kelantan', 'negeri sembilan', 'pahang', 'perak', 'perlis', 'selangor', 'terengganu'];

  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : (p.kabinet || {}); }
  function adalahKetua(p) { var k = p ? kab(p) : null; return !!(k && k.hasGovernmentRole && k.roleLevel === 'MENTERI_BESAR'); }
  function adalahExco(p) { var k = p ? kab(p) : null; return !!(k && k.hasGovernmentRole && k.roleLevel === 'EXCO_NEGERI'); }
  function negeri(p) { return String((p && p.negeri) || '').toLowerCase(); }
  function beraja(p) { var K = KB(); return BERAJA.indexOf(negeri(p)) >= 0 && !(K && (K.SW(p.parti) || K.SB(p))); }
  var RAKAN_NG = { PH: ['PKR', 'DAP', 'AMANAH'], PN: ['PAS', 'BERSATU'], BN: ['UMNO', 'MCA'] };
  function pjNegeri(p) { var M = modul('MyPolitikMeja', 'meja.js'); return M && M.perjanjianNegeri ? M.perjanjianNegeri(p) : null; }   // v16.28
  function rakanParti(p) { var TGx = modul('MyPolitikTukarGabungan', 'tukar-gabungan.js'), tg = p && TGx ? TGx.kini(p) : null, l = (tg ? RAKAN_NG[tg] || [] : RAKAN[p && p.parti] || []).slice(), pj = pjNegeri(p); if (pj) { pj.rakan.forEach(function (k) { (RAKAN_NG[k] || []).forEach(function (x) { if (x !== p.parti && l.indexOf(x) < 0) { l.push(x); } }); }); } return l; }
  /** v16.28: kerusi EXCO yang dijanjikan kepada rakan rundingan ditambah kepada kuota rakan. */
  function kuotaRakan(p) { var pj = pjNegeri(p); return CONFIG.KUOTA_RAKAN + (pj ? Math.min(3, pj.exco || 0) : 0); }
  /** Senarai portfolio EXCO bagi negeri pemain (tanpa portfolio MB). */
  function portfolio(p) {
    var K = KB(); if (!K || !K.PORTFOLIO) { return []; }
    var L = K.SW(p.parti) ? K.PORTFOLIO.SARAWAK.filter(function (d) { return !d.timbalan; }) : K.SB(p) ? K.PORTFOLIO.SABAH : K.PORTFOLIO.DUN;
    return (L || []).filter(function (d) { return d.id !== 'exco_agama' || !K.bolehAgama || K.bolehAgama(p); }).map(function (d) { return { id: d.id, nama: String(d.nama), ikon: d.ikon || '' }; });
  }
  /** Kunci penggal: lantikan MB terakhir (tahun-bulan) + negeri. */
  function kunciPenggal(p) {
    var sj = (kab(p).sejarah || []).filter(function (x) { return x && x.hasil === 'dilantik'; }), x = sj[sj.length - 1];
    return negeri(p) + '|' + (x ? x.tahun + '-' + x.bulan : String(p.tahun || ''));
  }
  function rngUntuk(p, garam) { return S().rngBerbenih(String(p.id || p.nama || 'nusa') + '|exco|' + garam); }
  function antara(r, a, b) { return Math.round(a + r() * (b - a)); }
  function nama(rng, jenis) {
    var d = D(), j = rng() < 0.7 ? 'L' : 'P';
    if (!d || !d.janaNama) { return { nama: 'ADUN NPC', wanita: j === 'P' }; }
    var et = jenis === 'rakan' ? (rng() < 0.5 ? 'cina' : 'india') : undefined;
    var n = d.janaNama(rng, j, rng() < 0.4 ? 'dato' : null, { etnik: et });
    return { nama: n.replace(/^Datin( Paduka)? /, "Dato' "), wanita: j === 'P' };
  }
  /** v16.25: EXCO Agama Islam dipegang orang Islam (rng berasingan). */
  function orangIslam(n) { return /\s(bin|binti|bt|bte)\s/i.test(String(n || '')); }
  function namaIslam(p, garam, wanita) { var r = rngUntuk(p, 'agama|' + garam), d = D(), n = ''; for (var i = 0; i < 12; i++) { n = d && d.janaNama ? d.janaNama(r, wanita ? 'P' : 'L', null, { etnik: 'melayu' }) : 'ADUN NPC'; if (orangIslam(n)) { break; } } return n; }
  function partiIslam(k) { return !/^(MCA|MIC|DAP|PPP|SUPP|GERAKAN)$/.test(String(k || '')); }
  /** v17.29 (baris 423): ADUN MCA bernama Cina dan ADUN MIC bernama India. */
  function padanNama(p, x) {
    var R = modul('MyPolitikJemaahRakan', 'jemaah-rakan.js'), km = R && R.CONFIG.KAUM[x.parti], d = D(); if (!km || !d || !d.janaNama || R.kaumNama(x.nama) === km) { return x.nama; }
    return d.janaNama(rngUntuk(p, 'padan|' + garamCalon(p) + '|' + x.id), x.wanita ? 'P' : 'L', /^Dat/.test(x.nama) ? 'dato' : null, { etnik: km }).replace(/^Datin( Paduka)? /, "Dato' ");
  }
  function garamCalon(p) { var e = p.exco || {}; return kunciPenggal(p) + '|' + (e.tahunRombak || 0); }
  /** Calon: 3 bagi setiap portfolio (parti sendiri x2, rakan x1 jika ada rakan; jika tiada rakan, 3 parti sendiri). */
  function calon(p) {
    var rng = rngUntuk(p, 'calon|' + garamCalon(p)), rk = rakanParti(p), port = portfolio(p), dipakai = {}, bilPencabar = 0;
    function satu(i, jenis, k) {
      if (port[i].id === 'exco_agama' && jenis === 'rakan' && !rk.some(partiIslam)) { jenis = 'anda'; }   // v16.79: MCA, MIC dan DAP tidak memegang EXCO Agama
      var n; do { n = nama(rng, jenis); } while (dipakai[n.nama]); if (port[i].id === 'exco_agama' && !orangIslam(n.nama)) { n = { nama: namaIslam(p, garamCalon(p) + '|' + k, n.wanita), wanita: n.wanita }; } dipakai[n.nama] = 1;
      var x = { id: port[i].id + ':' + k, nama: n.nama, wanita: n.wanita, jenis: jenis, parti: jenis === 'rakan' ? (port[i].id === 'exco_agama' ? rk.filter(partiIslam)[0] : rk[Math.floor(rng() * rk.length)]) : p.parti,
        dun: 'N.' + ('0' + antara(rng, 1, 45)).slice(-2), kecekapan: antara(rng, 50, 88), kesetiaan: antara(rng, jenis === 'rakan' ? 40 : 50, jenis === 'rakan' ? 72 : 88),
        integriti: antara(rng, 30, 90), pencabar: false, kanan: false };
      if (jenis === 'anda' && bilPencabar < 2 && rng() < 0.18) { x.pencabar = true; x.kecekapan = antara(rng, 62, 78); x.kesetiaan = antara(rng, 22, 38); bilPencabar++; }
      else if (jenis === 'anda' && rng() < 0.12) { x.kanan = true; x.kesetiaan = antara(rng, 60, 85); }
      if (jenis === 'rakan') { x.nama = padanNama(p, x); }   // v17.29 (baris 423)
      return x;
    }
    return port.map(function (d, i) {
      var c = [satu(i, 'anda', 0), rk.length ? satu(i, 'rakan', 1) : satu(i, 'anda', 1), satu(i, 'anda', 2)];
      c.forEach(function (x) { x.skor = Math.round(x.kecekapan * 0.55 + x.kesetiaan * 0.45) + (x.kanan ? 6 : 0); });   // Ketua Bahagian kanan diutamakan
      c.sort(function (a, b) { return b.skor - a.skor; });
      return { id: d.id, portfolio: d.nama, ikon: d.ikon, calon: c };
    });
  }
  function cari(sl, id) { var r = null; sl.forEach(function (s) { s.calon.forEach(function (c) { if (c.id === id) { r = c; } }); }); return r; }
  /** Pilihan lalai: calon terbaik setiap portfolio; jika kuota rakan / wanita tidak dipenuhi, tukar portfolio yang paling sedikit kehilangan skor. */
  function lalai(p) {
    var sl = calon(p), pl = {};
    sl.forEach(function (s) { pl[s.id] = s.calon[0].id; });
    function penuhi(syarat, perlu) {
      var ada = sl.filter(function (s) { return syarat(cari(sl, pl[s.id])); }).length;
      while (ada < perlu) {
        var terbaik = null;
        sl.forEach(function (s) { var cur = cari(sl, pl[s.id]); if (syarat(cur)) { return; } s.calon.forEach(function (c) { if (syarat(c) && (!terbaik || cur.skor - c.skor < terbaik.rugi)) { terbaik = { s: s, c: c, rugi: cur.skor - c.skor }; } }); });
        if (!terbaik) { break; } pl[terbaik.s.id] = terbaik.c.id; ada++;
      }
    }
    if (rakanParti(p).length) { penuhi(function (c) { return c.jenis === 'rakan'; }, kuotaRakan(p)); }
    penuhi(function (c) { return c.wanita; }, CONFIG.KUOTA_WANITA);
    return pl;
  }
  /** Ringkasan pilihan (meter pratonton). */
  function nilai(p, pilih) {
    var sl = calon(p), d = lalai(p), pl = Object.assign({}, d, pilih || {}), dipilih = [], kanan = [];
    sl.forEach(function (s) { var c = cari(sl, pl[s.id]) || s.calon[0]; dipilih.push(c); s.calon.forEach(function (x) { if (x.kanan && x !== c) { kanan.push(x); } }); });
    var n = dipilih.length || 1, cek = Math.round(dipilih.reduce(function (a, c) { return a + c.kecekapan; }, 0) / n), set = Math.round(dipilih.reduce(function (a, c) { return a + c.kesetiaan; }, 0) / n);
    var rakan = dipilih.filter(function (c) { return c.jenis === 'rakan'; }).length, wanita = dipilih.filter(function (c) { return c.wanita; }).length, adaRakan = rakanParti(p).length > 0;
    var kananTertinggal = Math.min(CONFIG.KANAN_MAKS, kanan.filter(function (x) { return dipilih.indexOf(x) < 0; }).length);
    return { slot: sl, pilih: pl, dipilih: dipilih, kecekapan: cek, kesetiaan: set, tadbir: Math.round(CONFIG.TADBIR_ASAS + cek * CONFIG.TADBIR_FAKTOR),
      stabilBulanan: set >= CONFIG.SETIA_TINGGI ? CONFIG.STABIL.tinggi : set >= CONFIG.SETIA_SEDERHANA ? CONFIG.STABIL.sederhana : CONFIG.STABIL.rendah,
      rakan: rakan, adaRakan: adaRakan, kuotaRakan: kuotaRakan(p), penaltiRakan: adaRakan ? Math.max(0, kuotaRakan(p) - rakan) * CONFIG.PENALTI_RAKAN : 0,
      wanita: wanita, penaltiWanita: wanita < CONFIG.KUOTA_WANITA ? CONFIG.PENALTI_WANITA : 0, pencabar: dipilih.filter(function (c) { return c.pencabar; }).length,
      kananTertinggal: kananTertinggal, beraja: beraja(p), risikoIstana: beraja(p) ? dipilih.filter(function (c) { return c.integriti < CONFIG.INTEGRITI_ISTANA; }).length : 0 };
  }
  function perluBentuk(p) { if (!adalahKetua(p)) { return false; } var e = p.exco; return !e || e.kunci !== kunciPenggal(p) || !e.umum; }
  /** Kunci meter pejabat ketua negeri (kestabilan; Sarawak: Perpaduan GPS). */
  function meterPejabat(p) {
    var K = KB(); if (!K) { return null; }
    if (K.SW(p.parti)) { return { kunci: 'premier', meter: 'perpaduan' }; }
    if (K.SB(p)) { return { kunci: 'sabahkm', meter: 'kestabilan' }; }
    return { kunci: ['melaka', 'pulau pinang'].indexOf(negeri(p)) >= 0 ? 'kmsj' : 'mb', meter: 'kestabilan', istana: 'istana' };
  }

  function umumkan(pilih, o) {
    o = o || {};
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    if (!adalahKetua(p)) { return { ok: false, ralat: 'Hanya Menteri Besar / Ketua Menteri boleh melantik EXCO.' }; }
    if (!perluBentuk(p)) { return { ok: false, ralat: 'Barisan EXCO penggal ini sudah dilantik.' }; }
    var n = nilai(p, pilih), rng = o.rng || rngUntuk(p, 'istana|' + garamCalon(p)), ditolak = [];
    if (n.beraja) {                                                                     // perkenan Istana
      n.slot.forEach(function (s, i) {
        var c = n.dipilih[i];
        if (c.integriti < CONFIG.INTEGRITI_ISTANA && rng() < CONFIG.PELUANG_TOLAK) {
          var ganti = s.calon.filter(function (x) { return x !== c && n.dipilih.indexOf(x) < 0; })[0];
          if (ganti) { ditolak.push(c.nama); n.dipilih[i] = ganti; n.pilih[s.id] = ganti.id; }
        }
      });
      if (ditolak.length) { n = nilai(p, n.pilih); }
    }
    var e = p.exco || {}, kunci = kunciPenggal(p);
    var x = { kunci: kunci, umum: true, sejak: e.kunci === kunci ? e.sejak : idx(p), tahunRombak: e.tahunRombak || 0, pilih: n.pilih, kecekapan: n.kecekapan, kesetiaan: n.kesetiaan, stabilBulanan: n.stabilBulanan,
      senarai: n.slot.map(function (s, i) { var c = n.dipilih[i]; return { id: s.id, portfolio: s.portfolio, ikon: s.ikon, nama: c.nama, parti: c.parti, jenis: c.jenis, wanita: c.wanita, kecekapan: c.kecekapan, kesetiaan: c.kesetiaan }; }) };
    var k = kab(p); k.governanceRating = clamp(n.tadbir, 0, 100);
    var patch = { exco: x, kabinet: k }, kesan = {}, mesej = [(o.auto ? 'Calon terbaik dilantik secara automatik: ' : '') + 'Barisan EXCO dilantik (' + n.dipilih.length + ' portfolio).', 'Penarafan Tadbir Urus ' + n.tadbir + '.'];
    var PRm = modul('MyPolitikPRU', 'pru.js');
    if (n.penaltiRakan && PRm && PRm.getPRU) { var pr = salin(PRm.getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) - n.penaltiRakan, 0, 100); patch.pru = pr; mesej.push('Rakan gabungan kurang kerusi EXCO: Hubungan Gabungan -' + n.penaltiRakan + '.'); }
    if (n.penaltiWanita) { kesan.reputasi = -n.penaltiWanita; mesej.push('Tiada EXCO wanita: Reputasi -' + n.penaltiWanita + '.'); }
    if (n.kananTertinggal) { kesan.kesetiaan = { perwakilan: -CONFIG.KANAN_PENALTI * n.kananTertinggal }; mesej.push('Ketua Bahagian kanan tidak dilantik: Sokongan Perwakilan -' + (CONFIG.KANAN_PENALTI * n.kananTertinggal) + '.'); }
    if (n.pencabar && p.rival && p.rival.senaraiPencabar) {
      var rv = salin(p.rival); Object.keys(rv.senaraiPencabar).forEach(function (lv) { var r = rv.senaraiPencabar[lv]; if (r && typeof r.kuasa === 'number') { r.kuasa = Math.round(r.kuasa * (1 - CONFIG.PENCABAR_KURANG) * 10) / 10; } });
      patch.rival = rv; mesej.push('Pencabar dalam parti dilantik: kuasa pencabar -15%.');
    }
    var mp = meterPejabat(p);
    if (ditolak.length && mp && mp.istana && p[mp.kunci] && typeof p[mp.kunci][mp.istana] === 'number') {
      var pj = salin(p[mp.kunci]); pj[mp.istana] = clamp(pj[mp.istana] - CONFIG.ISTANA_PENALTI * ditolak.length, 0, 100); patch[mp.kunci] = pj;
    }
    if (ditolak.length) { mesej.push('Istana tidak memperkenan ' + ditolak.join(', ') + ': calon lain dilantik, Hubungan Istana -' + (CONFIG.ISTANA_PENALTI * ditolak.length) + '.'); }
    var r = Sv.applyEffects(kesan, { kiraTindakan: false, patch: patch, log: { tindakan: 'exco_lantik', nama: 'Barisan EXCO ' + (p.negeri || '') + ' dilantik', peringkat: 'negeri' } });
    return r.ok ? { ok: true, mesej: mesej.join(' '), nilai: n, ditolak: ditolak } : { ok: false, ralat: r.ralat || 'Gagal menyimpan.' };
  }
  /* ---------- v16.79 (maklum balas baris 233, mockup v16-prestasi-calon): prestasi EXCO ---------- */
  function wangKecil(n, a, b) { return Math.max(a, Math.min(b, n)); }
  /** Salinan p.exco dengan kecekapan, kesetiaan dan prestasi pada setiap EXCO (simpanan lama dilengkapkan). */
  function lengkapPres(p) {
    var e = salin(p.exco), sl = null; e.senarai.forEach(function (x) {
      if (x.id === 'exco_agama' && x.jenis === 'rakan' && !partiIslam(x.parti)) { x.jenis = 'anda'; x.parti = p.parti; }
      if (x.kecekapan === undefined) { sl = sl || calon(p); var c = cari(sl, (e.pilih || {})[x.id]); x.kecekapan = c ? c.kecekapan : Number(e.kecekapan) || 60; x.kesetiaan = c ? c.kesetiaan : Number(e.kesetiaan) || 60; }
      if (x.pres === undefined) { x.pres = Math.round(wangKecil(50 + (x.kecekapan - 60) * 0.6, 25, 80)); x.lalu = x.pres; } }); return e;
  }
  function adaBarisan(p) { return !!(adalahKetua(p) && p.exco && p.exco.umum && p.exco.kunci === kunciPenggal(p) && Array.isArray(p.exco.senarai) && p.exco.senarai.length); }
  function simpanPres(p, e, kes, nama, patch) {
    var n = e.senarai.length; e.kesetiaan = Math.round(e.senarai.reduce(function (a, x) { return a + x.kesetiaan; }, 0) / n); e.kecekapan = Math.round(e.senarai.reduce(function (a, x) { return a + x.kecekapan; }, 0) / n); e.stabilBulanan = e.kesetiaan >= CONFIG.SETIA_TINGGI ? CONFIG.STABIL.tinggi : e.kesetiaan >= CONFIG.SETIA_SEDERHANA ? CONFIG.STABIL.sederhana : CONFIG.STABIL.rendah;
    return S().applyEffects(kes || {}, { kiraTindakan: !!nama, patch: Object.assign({ exco: e }, patch || {}), log: nama ? { tindakan: 'exco_prestasi', nama: nama, peringkat: 'negeri' } : undefined });
  }
  /** Ringkasan untuk paparan MB: senarai lemah di atas, purata, dan sebab setiap tindakan dikunci. */
  function prestasi(p) {
    if (!adaBarisan(p)) { return null; } var e = lengkapPres(p), C = CONFIG.PRES, i = idx(p), ap = Number(p.ap) || 0, l = e.senarai.map(function (x) {
      return Object.assign({ arah: x.pres - x.lalu, sasarBaki: x.sasar && x.sasar > i ? x.sasar - i : 0, sebab: { sasar: x.sasar && x.sasar > i ? 'Sasaran sedang berjalan.' : ap < C.sasar.ap ? 'AP tidak mencukupi.' : '', tegur: x.tegur && i - x.tegur < C.tegur.jeda ? 'Teguran sekali setiap enam bulan.' : ap < C.tegur.ap ? 'AP tidak mencukupi.' : '', ganti: e.gantiIdx && i - e.gantiIdx < C.ganti.jeda ? 'Pertukaran sekali setiap tiga bulan.' : ap < C.ganti.ap ? 'AP tidak mencukupi.' : '' } }, x); });
    l.sort(function (a, b) { return a.pres - b.pres; }); return { senarai: l, purata: Math.round(l.reduce(function (a, x) { return a + x.pres; }, 0) / l.length) };
  }
  function satuExco(p, id) { var e = adaBarisan(p) ? lengkapPres(p) : null, x = e && e.senarai.filter(function (z) { return z.id === id; })[0], r = x && prestasi(p).senarai.filter(function (z) { return z.id === id; })[0]; return x ? { e: e, x: x, r: r } : null; }
  function sasaran(id) {
    var p = S().loadPlayer(), q = satuExco(p, id), C = CONFIG.PRES.sasar; if (!q) { return { ok: false, ralat: 'EXCO tidak dijumpai.' }; } if (q.r.sebab.sasar) { return { ok: false, ralat: q.r.sebab.sasar }; }
    q.x.sasar = idx(p) + C.bulan; var h = simpanPres(p, q.e, { ap: -C.ap }, 'Sasaran EXCO ' + q.x.portfolio); return h.ok ? { ok: true, mesej: 'Sasaran enam bulan diberi.' } : { ok: false, ralat: h.ralat };
  }
  function tegur(id) {
    var p = S().loadPlayer(), q = satuExco(p, id), C = CONFIG.PRES.tegur; if (!q) { return { ok: false, ralat: 'EXCO tidak dijumpai.' }; } if (q.r.sebab.tegur) { return { ok: false, ralat: q.r.sebab.tegur }; }
    q.x.tegur = idx(p); q.x.pres = clamp(q.x.pres + C.naik, 0, 100); q.x.kesetiaan = clamp(q.x.kesetiaan + C.setia, 0, 100); var h = simpanPres(p, q.e, { ap: -C.ap }, 'Teguran kepada EXCO ' + q.x.portfolio); return h.ok ? { ok: true, mesej: 'Teguran diberi. Prestasi naik, Kesetiaan turun.' } : { ok: false, ralat: h.ralat };
  }
  /** Dua calon pengganti (berbenih ikut portfolio dan bilangan pertukaran). */
  function pengganti(p, id) {
    var q = satuExco(p, id); if (!q) { return []; } var r = rngUntuk(p, 'ganti|' + garamCalon(p) + '|' + id + '|' + (q.e.bilGanti || 0)), rk = rakanParti(p), o = [], guna = {}; q.e.senarai.forEach(function (x) { guna[x.nama] = 1; });
    for (var i = 0; i < 2; i++) { var n, c = 0, jn = q.x.jenis === 'rakan' && rk.length ? 'rakan' : 'anda'; do { n = nama(r, jn); if (id === 'exco_agama' && !orangIslam(n.nama)) { n = { nama: namaIslam(p, 'ganti|' + (q.e.bilGanti || 0) + '|' + i + '|' + c, n.wanita), wanita: n.wanita }; } } while (guna[n.nama] && ++c < 8); guna[n.nama] = 1; o.push({ no: i, nama: n.nama, wanita: n.wanita, jenis: jn, parti: jn === 'rakan' ? q.x.parti : p.parti, kecekapan: antara(r, 55, 86), kesetiaan: antara(r, 45, 85) }); }
    return o;
  }
  function ganti(id, no) {
    var p = S().loadPlayer(), q = satuExco(p, id), C = CONFIG.PRES.ganti; if (!q) { return { ok: false, ralat: 'EXCO tidak dijumpai.' }; } if (q.r.sebab.ganti) { return { ok: false, ralat: q.r.sebab.ganti }; } var b = pengganti(p, id)[Number(no) || 0]; if (!b) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var lama = q.x.nama, rakan = q.x.jenis === 'rakan', kes = { ap: -C.ap }, patch = {}; Object.assign(q.x, { nama: b.nama, wanita: b.wanita, jenis: b.jenis, parti: b.parti, kecekapan: b.kecekapan, kesetiaan: b.kesetiaan, pres: 50, lalu: 50 }); delete q.x.sasar; delete q.x.tegur; q.e.gantiIdx = idx(p); q.e.bilGanti = (q.e.bilGanti || 0) + 1;
    if (rakan) { var PRm = modul('MyPolitikPRU', 'pru.js'), pr = salin(PRm.getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + C.hubungan, 0, 100); patch.pru = pr; } else { kes.kesetiaan = { perwakilan: C.perwakilan }; }
    var h = simpanPres(p, q.e, kes, 'EXCO ' + q.x.portfolio + ' ditukar', patch); return h.ok ? { ok: true, lama: lama, nama: b.nama, mesej: 'EXCO baharu dilantik.' } : { ok: false, ralat: h.ralat };
  }
  function bulanPres(o) {
    var p = S().loadPlayer(), ev = []; if (!adaBarisan(p)) { return ev; } var e = lengkapPres(p), C = CONFIG.PRES, i = idx(p), r = (o && o.rng) || rngUntuk(p, 'pres|' + i), des = parseInt(p.bulan, 10) === 12;
    e.senarai.forEach(function (x) { x.lalu = x.pres; var d = (x.kecekapan - x.pres) * C.tarik + (r() * 2 - 1) * C.hingar + (x.sasar && x.sasar >= i ? C.sasar.naik : 0); x.pres = clamp(Math.round(x.pres + wangKecil(d, -C.had, C.had)), 0, 100); });
    var n = e.senarai.length, pur = Math.round(e.senarai.reduce(function (a, x) { return a + x.pres; }, 0) / n); if (des) { var su = e.senarai.slice().sort(function (a, b) { return a.pres - b.pres; }); e.rapor = { tahun: Number(p.tahun), purata: pur, baik: { portfolio: su[n - 1].portfolio, pres: su[n - 1].pres }, lemah: { portfolio: su[0].portfolio, pres: su[0].pres } }; }
    simpanPres(p, e, {}, ''); if (des) { var kl = pur >= C.TINGGI ? { pop: C.pop } : pur < C.RENDAH ? { tekanan: C.tekanan } : null; if (kl && KB().laras) { KB().laras(kl); } ev.push({ jenis: 'exco', mesej: '📊 Rapor tahunan EXCO: purata prestasi ' + pur + '.' + (kl ? kl.pop ? ' Populariti +2.' : ' Tekanan Politik +5.' : '') }); }
    return ev;
  }
  function bolehRombak(p) {
    if (!adalahKetua(p) || !p.exco || !p.exco.umum) { return { boleh: false, sebab: 'Lantik Barisan EXCO dahulu.' }; }
    if (p.exco.tahunRombak === p.tahun) { return { boleh: false, sebab: 'Rombakan EXCO hanya sekali setahun.' }; }
    if ((Number(p.ap) || 0) < CONFIG.ROMBAK_AP) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + CONFIG.ROMBAK_AP + ').' }; }
    return { boleh: true, sebab: '' };
  }
  function rombak() {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var b = bolehRombak(p); if (!b.boleh) { return { ok: false, ralat: b.sebab }; }
    var e = salin(p.exco); e.umum = false; e.tahunRombak = p.tahun; e.sejak = idx(p);
    var r = Sv.applyEffects({ ap: -CONFIG.ROMBAK_AP }, { kiraTindakan: false, patch: { exco: e }, log: { tindakan: 'exco_rombak', nama: 'Rombakan EXCO dimulakan', peringkat: 'negeri' } });
    return r.ok ? { ok: true, mesej: 'Rombakan EXCO: pilih semula ADUN bagi setiap portfolio.' } : { ok: false, ralat: r.ralat };
  }
  /** Senarai EXCO untuk paparan: MB (pemain) -> senarai dilantik; pemain EXCO / ADUN kerajaan -> senarai NPC berbenih, portfolio pemain = Anda. */
  function senarai(p) {
    if (!p) { return []; }
    if (adalahKetua(p) && p.exco && p.exco.umum && p.exco.kunci === kunciPenggal(p)) { return p.exco.senarai.map(function (x) { return x.id === 'exco_agama' && !orangIslam(x.nama) ? Object.assign({}, x, { nama: namaIslam(p, garamCalon(p) + '|s', x.wanita) }) : x; }); }
    var K = KB(), kn = K && K.kepimpinanNegeri ? K.kepimpinanNegeri(p) : {}, rng = rngUntuk(p, 'npc|' + negeri(p) + '|' + ((p.pru && p.pru.tahunPRN) || p.tahun)), rk = rakanParti(p);
    return portfolio(p).map(function (d) {
      var jenis = rk.length && rng() < 0.3 && (d.id !== 'exco_agama' || rk.every(partiIslam)) ? 'rakan' : 'anda', n = nama(rng, jenis), anda = kn.portfolioId === d.id; if (d.id === 'exco_agama' && !orangIslam(n.nama)) { n.nama = namaIslam(p, 'npc', n.wanita); }
      var pt = jenis === 'rakan' ? rk[Math.floor(rng() * rk.length)] : p.parti;
      return { id: d.id, portfolio: d.nama, ikon: d.ikon, nama: anda ? (p.nama || 'Anda') : jenis === 'rakan' ? padanNama(p, { id: 's|' + d.id, nama: n.nama, parti: pt, wanita: n.wanita }) : n.nama, parti: pt, jenis: jenis, wanita: n.wanita, anda: anda };
    });
  }
  /** Setiap bulan (calendar.js): automatik jika lewat; kesetiaan EXCO melaras kestabilan kerajaan negeri. */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !adalahKetua(p)) { return { peristiwa: ev }; }
    if (perluBentuk(p)) {
      var e = p.exco || {}, kunci = kunciPenggal(p);
      if (e.kunci !== kunci || !e.sejak) { var e2 = { kunci: kunci, umum: false, sejak: idx(p), tahunRombak: e.kunci === kunci ? e.tahunRombak || 0 : 0 }; Sv.applyEffects({}, { kiraTindakan: false, patch: { exco: e2 } });
        ev.push({ jenis: 'exco', mesej: 'Lantik Barisan EXCO ' + (p.negeri || '') + ': calon terbaik sudah dipilih dalam kad Bentuk Barisan EXCO (tab Tindakan).' }); return { peristiwa: ev }; }
      if (e.sejak < idx(p)) { var r = umumkan(null, { auto: true, rng: o && o.rng }); if (r.ok) { ev.push({ jenis: 'exco', mesej: r.mesej }); } }
      return { peristiwa: ev };
    }
    var x = p.exco, mp = meterPejabat(p);
    if (x && x.stabilBulanan && mp && p[mp.kunci] && typeof p[mp.kunci][mp.meter] === 'number') {
      var pj = salin(p[mp.kunci]); pj[mp.meter] = clamp(pj[mp.meter] + x.stabilBulanan, 0, 100); var pt = {}; pt[mp.kunci] = pj;
      Sv.applyEffects({}, { kiraTindakan: false, patch: pt });
    }
    if (x && x.umum) { ev = ev.concat(bulanPres(o)); }
    return { peristiwa: ev };
  }

  return { prestasi: prestasi, sasaran: sasaran, tegur: tegur, pengganti: pengganti, ganti: ganti, CONFIG: CONFIG, JENIS_LABEL: JENIS_LABEL, adalahKetua: adalahKetua, adalahExco: adalahExco, portfolio: portfolio, calon: calon, lalai: lalai, nilai: nilai,
    perluBentuk: perluBentuk, umumkan: umumkan, bolehRombak: bolehRombak, rombak: rombak, senarai: senarai, prosesBulan: prosesBulan, kunciPenggal: kunciPenggal, beraja: beraja, meterPejabat: meterPejabat };
});
/* js/exco-ui.js */
;/* ==========================================================================
   Nusa Politik — js/exco-ui.js   (v14.34)
   Kad 🏛️ Bentuk Barisan EXCO (MB / KM / Premier) dan 📋 Barisan EXCO (EXCO / ADUN kerajaan) dalam tab Tindakan › Kerajaan.
   ========================================================================== */
(function (W) {
  'use strict';
  var EX = W.MyPolitikExco; if (!EX) { return; }
  var esc = W.NusaAsas.esc;
  function UI() { return W.NusaUI || {}; }
  function S() { return W.MyPolitikSave; }
  function nm(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }
  function gelaran(p) { var K = W.MyPolitikKabinet; return K && K.SW && K.SW(p.parti) ? 'Premier' : ['melaka', 'pulau pinang', 'sabah'].indexOf(String(p.negeri || '').toLowerCase()) >= 0 ? 'Ketua Menteri' : 'Menteri Besar'; }

  function meter(n) {
    function m(label, isi, ok) { return '<div class="ex-m"><span>' + label + '</span><b class="' + (ok === true ? 'ex-ok' : ok === false ? 'ex-no' : '') + '">' + isi + '</b></div>'; }
    return '<div class="ex-meter">' + m('Kecekapan purata', n.kecekapan + ' → <span>Tadbir Urus</span> ' + n.tadbir) +
      m('Kesetiaan purata', n.kesetiaan + ' → <span>Kestabilan</span> ' + (n.stabilBulanan > 0 ? '+' : '') + n.stabilBulanan + '/<span>bulan</span>') +
      (n.adaRakan ? m('Rakan gabungan', n.rakan + ' / ' + (n.kuotaRakan || EX.CONFIG.KUOTA_RAKAN) + (n.penaltiRakan ? ' (−' + n.penaltiRakan + ')' : ' ✓'), !n.penaltiRakan) : '') +
      m('EXCO wanita', n.wanita + ' / ' + EX.CONFIG.KUOTA_WANITA + (n.penaltiWanita ? ' (−' + n.penaltiWanita + ')' : ' ✓'), !n.penaltiWanita) + '</div>' +
      (n.pencabar ? '<p class="note">⚠️ <span>Pencabar dalam parti dilantik: kuasa pencabar -15%.</span></p>' : '') +
      (n.kananTertinggal ? '<p class="note">⚠️ <span>Ketua Bahagian kanan tidak dilantik: Sokongan Perwakilan</span> −' + (n.kananTertinggal * EX.CONFIG.KANAN_PENALTI) + '.</p>' : '') +
      (n.risikoIstana ? '<p class="note">👑 <span>Calon Integriti rendah mungkin tidak diperkenan Istana:</span> ' + n.risikoIstana + '.</p>' : '');
  }
  function kadBentuk(p) {
    var n = EX.nilai(p, null), g = gelaran(p);
    var h = '<section class="card ex-kad" data-ex-kad><h2 class="card__title" style="margin:0 0 4px">🏛️ <span>Bentuk Barisan EXCO</span> ' + nm(p.negeri || '') + ' <span class="chip-kira">' + n.slot.length + '</span></h2>' +
      '<p class="note">Setiap EXCO mesti ADUN kerajaan negeri. Calon terbaik sudah dipilih untuk setiap portfolio. Tukar mana-mana yang anda mahu, kemudian sahkan sekali.</p><table class="ng-jadual ex-jadual"><tbody>';
    n.slot.forEach(function (s) {
      h += '<tr><th>' + esc(s.ikon) + ' <span>' + esc(s.portfolio) + '</span></th><td><select data-exs="' + esc(s.id) + '">' + s.calon.map(function (c, i) {
        var t = c.nama + ' · ' + c.dun + ' · ' + c.parti + (c.jenis === 'rakan' ? ' 🤝' : '') + ' · ' + (W.MyPolitikI18n && W.MyPolitikI18n.getLanguage() === 'EN' ? ['Skill ', 'Loyalty '] : ['Cekap ', 'Setia '])[0] + c.kecekapan + ' · ' + (W.MyPolitikI18n && W.MyPolitikI18n.getLanguage() === 'EN' ? ['Skill ', 'Loyalty '] : ['Cekap ', 'Setia '])[1] + c.kesetiaan + (c.wanita ? ' ♀' : '') + (c.pencabar ? ' ⚠️' : '') + (c.kanan ? ' 🎖️' : '') + (i === 0 ? ' ★' : '');
        return '<option value="' + esc(c.id) + '"' + (n.pilih[s.id] === c.id ? ' selected' : '') + ' data-i18n-skip>' + esc(t) + '</option>';
      }).join('') + '</select></td></tr>';
    });
    h += '</tbody></table><p class="note"><span>Petunjuk:</span> K = <span>Kecekapan</span>, S = <span>Kesetiaan</span>, ♀ = <span>wanita</span>, ⚠️ = <span>pencabar dalam parti</span>, 🎖️ = <span>Ketua Bahagian kanan</span>, 🤝 = <span>rakan gabungan</span>.</p><div data-ex-meter>' + meter(n) + '</div>' +
      '<button type="button" class="btn btn--primary" data-ex="umum" style="margin-top:.5rem">✅ ' + (n.beraja ? '<span>Hantar senarai untuk perkenan Sultan</span>' : '<span>Lantik Barisan EXCO</span>') + '</button>' +
      '<p class="note">Jika tidak disahkan bulan ini, calon terbaik dilantik secara automatik bulan depan. Rombakan EXCO: sekali setahun, 3 AP.</p></section>';
    return h;
  }
  function kadSenarai(p, tajuk) {
    var L = EX.senarai(p); if (!L.length) { return ''; }
    var h = '<section class="card ex-kad"><h2 class="card__title" style="margin:0 0 4px">📋 <span>Barisan EXCO</span> ' + nm(p.negeri || '') + '</h2>' + (tajuk ? '<p class="note">' + tajuk + '</p>' : '') + '<table class="ng-jadual ex-jadual"><tbody>';
    if (EX.adalahKetua(p)) { h += '<tr><th>🏞️ <span>Ketua kerajaan negeri</span></th><td><b>' + nm(p.nama) + '</b> <span class="badge">Anda</span></td></tr>'; }
    L.forEach(function (x) { h += '<tr><th>' + esc(x.ikon || '') + ' <span>' + esc(x.portfolio) + '</span></th><td>' + (x.anda ? '<b>' + nm(x.nama) + '</b> <span class="badge">Anda</span>' : nm(x.nama) + ' <small>(' + esc(x.parti) + ')</small>') + '</td></tr>'; });
    h += '</tbody></table>';
    if (EX.adalahKetua(p)) { var b = EX.bolehRombak(p); h += '<button type="button" class="btn btn--sm" data-ex="rombak"' + (b.boleh ? '' : ' disabled') + ' style="margin-top:.5rem">🔁 <span>Rombak EXCO (3 AP)</span></button>' + (b.boleh ? '' : '<p class="note">' + esc(b.sebab) + '</p>'); }
    return h + '</section>';
  }
  /** v16.79 (baris 233): prestasi setiap EXCO, sasaran, teguran dan pertukaran. */
  var pilih = '', tukar = false;
  function tn(n) { return (n > 0 ? '+' : '−') + Math.abs(n); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function op(a, ik, nmr, nt, kn, sebab) { return '<button type="button" class="pd3-o" data-ex="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ik + '</i><span><b>' + nmr + '</b><small>' + nt + (sebab ? ' · 🔒 <span>' + esc(sebab) + '</span>' : '') + '</small></span><em>' + kn + '</em></button>'; }
  function kadPrestasi(p) {
    var r = EX.prestasi(p); if (!r) { return ''; } var C = EX.CONFIG.PRES, x = r.senarai.filter(function (z) { return z.id === pilih; })[0], h = '<section class="card ex-kad ex-pres"><h2 class="card__title" style="margin:0 0 4px">📊 <span>Barisan EXCO</span> ' + nm(p.negeri || '') + '</h2>';
    if (x) {
      h += '<button type="button" class="btn btn--sm" data-ex="senarai">‹ <span>Kembali</span></button><h3>' + esc(x.ikon || '') + ' <span>' + esc(x.portfolio) + '</span> · ' + nm(x.pres) + '</h3>' + kv('EXCO', nm(x.nama) + ' <small>(' + nm(x.parti) + ')</small>') + kv('Kecekapan', nm(x.kecekapan)) + kv('Kesetiaan', nm(x.kesetiaan)) + (x.sasarBaki ? kv('Baki sasaran', '<span>' + x.sasarBaki + ' bulan</span>') : '');
      if (tukar) { h += '<h4 class="pd-h">Calon pengganti</h4>' + EX.pengganti(p, x.id).map(function (c) { return op('ganti:' + c.no, '👤', nm(c.nama), nm(c.parti) + ' · <span>Kecekapan</span> ' + nm(c.kecekapan) + ' · <span>Kesetiaan</span> ' + nm(c.kesetiaan), 'Lantik', x.sebab.ganti); }).join('') + '<p class="note">' + (x.jenis === 'rakan' ? '<span>Menggugurkan EXCO parti rakan: Hubungan gabungan −4.</span>' : '<span>Menggugurkan EXCO parti sendiri: Sokongan Perwakilan −2.</span>') + '</p><button type="button" class="btn btn--sm" data-ex="batal">Batal</button>'; }
      else { h += op('sasar', '🎯', 'Beri sasaran 6 bulan', '<span>Prestasi +2 sebulan</span>', nm(C.sasar.ap + ' AP'), x.sebab.sasar) + op('tegur', '⚠️', 'Beri teguran', '<span>Prestasi +8 sekarang</span> · <span>Kesetiaan −6</span>', nm(C.tegur.ap + ' AP'), x.sebab.tegur) + op('tukar', '🔄', 'Ganti EXCO', '<span>Pilih ADUN lain</span>', nm(C.ganti.ap + ' AP'), x.sebab.ganti); }
      return h + '</section>';
    }
    h += '<p class="note">Yang lemah berada di atas. Tekan satu EXCO untuk bertindak.</p>' + r.senarai.map(function (z) { return '<button type="button" class="pd3-o" data-ex="lihat:' + esc(z.id) + '"><i aria-hidden="true">' + (z.pres < C.LEMAH ? '🔴' : z.pres < C.TINGGI ? '🟠' : '🟢') + '</i><span><b><span>' + esc(z.portfolio) + '</span></b><small>' + nm(z.nama) + (z.arah ? ' · ' + nm(tn(z.arah)) : '') + (z.sasarBaki ? ' · 🎯' : '') + '</small></span><em>' + nm(z.pres) + '</em></button>'; }).join('') + kv('Purata barisan', nm(r.purata));
    var ra = p.exco.rapor; if (ra) { h += '<details class="pg-det"><summary><span>🏞️ Rapor tahunan</span> ' + nm(ra.tahun) + '</summary>' + kv('EXCO terbaik', '<span>' + esc(ra.baik.portfolio) + '</span> · ' + nm(ra.baik.pres)) + kv('EXCO paling lemah', '<span>' + esc(ra.lemah.portfolio) + '</span> · ' + nm(ra.lemah.pres), 1) + kv('Purata', nm(ra.purata)) + '</details>'; }
    h += '<p class="note">Setiap Disember: purata 65 ke atas menaikkan Populariti, bawah 45 menaikkan Tekanan Politik.</p>'; var b = EX.bolehRombak(p); return h + '<button type="button" class="btn btn--sm" data-ex="rombak"' + (b.boleh ? '' : ' disabled') + ' style="margin-top:.5rem">🔁 <span>Rombak EXCO (3 AP)</span></button>' + (b.boleh ? '' : '<p class="note">' + esc(b.sebab) + '</p>') + '</section>';
  }
  /** Kad untuk tab Tindakan › Kerajaan. */
  function kad(p) {
    try {
      if (!p || p.tamat) { return ''; }
      if (EX.perluBentuk(p)) { return kadBentuk(p); }
      if (EX.adalahKetua(p)) { return kadPrestasi(p) || kadSenarai(p, ''); }
      if (EX.adalahExco(p)) { return kadSenarai(p, 'Dilantik oleh ' + gelaran(p) + '.'); }
      return '';
    } catch (e) { return ''; }
  }
  function pilihanKad(el) { var o = {}; Array.prototype.forEach.call(el.querySelectorAll('select[data-exs]'), function (x) { o[x.getAttribute('data-exs')] = x.value; }); return o; }
  W.document.addEventListener('change', function (ev) {
    var s = ev.target && ev.target.closest ? ev.target.closest('select[data-exs]') : null; if (!s) { return; }
    var kd = s.closest('[data-ex-kad]'), mt = kd && kd.querySelector('[data-ex-meter]'); if (!mt) { return; }
    mt.innerHTML = meter(EX.nilai(S().loadPlayer(), pilihanKad(kd)));
  });
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-ex]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-ex'), r = null;
    if (a === 'umum') { var kd = b.closest('[data-ex-kad]'); r = EX.umumkan(kd ? pilihanKad(kd) : null); }
    else if (a === 'rombak') { r = EX.rombak(); }
    else if (a.indexOf('lihat:') === 0) { pilih = a.slice(6); tukar = false; } else if (a === 'senarai') { pilih = ''; tukar = false; } else if (a === 'tukar') { tukar = true; } else if (a === 'batal') { tukar = false; }   // v16.79
    else if (a === 'sasar') { r = EX.sasaran(pilih); } else if (a === 'tegur') { r = EX.tegur(pilih); } else if (a.indexOf('ganti:') === 0) { r = EX.ganti(pilih, a.slice(6)); if (r.ok) { tukar = false; } }
    if (!r && UI().render) { UI().render(); }
    if (r) { if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (UI().render) { UI().render(); } }
  });
  W.MyPolitikExcoUI = { kad: kad, kadSenarai: kadSenarai };
})(window);
/* js/berita.js */
;/* ==========================================================================
   Nusa Politik — js/berita.js   (v16.10)
   Berita bulanan (maklum balas baris 93, mockup v16-berita dipersetujui): akhbar daripada kejadian SEBENAR dalam permainan.
     - susun(p): baca log bulan yang tamat (p.log) + rekod PRU / PRK, pilih tajuk utama ikut skor, dua berita sampingan dan ringkasan.
       Tiada kejadian besar: isu kawasan rekaan. Dipanggil calendar.majuBulan sebelum bulan bertukar; terbit() menyimpannya di hujung.
     - teks(x, akhbar, bahasa): tajuk dan isi. Suara Nusa = neutral; Warta Perdana = menyokong kerajaan; Lensa Rakyat = mengkritik kerajaan
       (pemain pembangkang: Warta mengkritik pemain, Lensa menyebelahi pemain).
     - Paparan sahaja: TIADA kesan pada IP, undi, Imej Awam atau AP. Nama akhbar, petikan dan watak lain rekaan.
   State: p.berita = { edisi:[3 terkini], keratan:[≤ 24 muka depan penting] };
          edisi = { t, b, kj (pemain di pihak kerajaan), nama, tempat, negeri, parti, av:{kod,jantina,rasmi}, u:{k,d,s}, s:[...], r:[...] }.
   Teks BM dan EN disimpan di sini (bukan kamus) kerana ayat dibina daripada nama kerusi dan orang.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikBerita = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function salin(x) { return JSON.parse(JSON.stringify(x)); }
  var CONFIG = { EDISI: 3, KERATAN: 24, PENTING: 68, SAMPING: 2, RINGKAS: 3 };
  var AKHBAR = { suara: { nama: 'Suara Nusa', gaya: ['Neutral', 'Neutral'] }, warta: { nama: 'Warta Perdana', gaya: ['Pro-kerajaan', 'Pro-government'] }, lensa: { nama: 'Lensa Rakyat', gaya: ['Kritikal', 'Critical'] } };

  /* K[kod] = { s: skor, g: latar, j: jenis [BM, EN], n / p / k: tajuk neutral / puji / kritik, f: fakta, tp / tk: ayat tambahan puji / kritik, q: petikan pemain, c: kapsyen }.
     {o} pemain, {x} {y} butiran, {k} tempat, {m} majoriti, {u} peratus undi, {w} negeri, {z} parti. */
  var K = {
    pru_menang: { s: 100, g: 'menang', j: ['Menang pilihan raya', 'Election win'], n: ['{o} menang di {x}', '{o} wins {x}'], p: ['Rakyat {x} beri mandat kepada {o}', '{x} gives {o} its mandate'], k: ['{o} menang, tetapi ramai pilih calon lain', '{o} wins, but many voted for others'],
      f: ['{o} ({z}) memenangi kerusi {x} dengan majoriti {m} undi.', '{o} ({z}) won the {x} seat with a majority of {m} votes.'], tp: ['Penyokong menyifatkan keputusan ini bukti kepercayaan rakyat.', 'Supporters call the result proof of public trust.'], tk: ['Beliau memperoleh {u}% undi. Pengkritik mahu janji manifesto ditunaikan segera.', 'The winner took {u}% of the vote. Critics want manifesto promises kept soon.'],
      q: ['Kemenangan ini milik rakyat {x}.', 'This victory belongs to the people of {x}.'], c: ['{o} disambut penyokong selepas keputusan diumumkan.', '{o} greets supporters after the result.'] },
    pru_kalah: { s: 99, g: 'kalah', j: ['Tewas pilihan raya', 'Election loss'], n: ['{o} tewas di {x}', '{o} loses in {x}'], p: ['{o} tewas selepas saingan sengit', '{o} falls after a hard fight'], k: ['Pengundi {x} tolak {o}', '{x} voters reject {o}'],
      f: ['{o} ({z}) tewas di {x} dengan beza {m} undi.', '{o} ({z}) lost {x} by {m} votes.'], tp: ['Beliau memperoleh {u}% undi dan berjanji untuk terus berkhidmat.', 'The candidate took {u}% of the vote and promised to keep serving.'], tk: ['Pemerhati mempersoalkan strategi kempen beliau.', 'Observers question the campaign strategy.'],
      q: ['Saya terima keputusan rakyat {x}.', 'I accept the decision of the people of {x}.'], c: ['{o} bercakap kepada penyokong selepas keputusan diumumkan.', '{o} speaks to supporters after the result.'] },
    prk_menang: { s: 90, g: 'menang', j: ['Menang PRK', 'By-election win'], n: ['{o} menang PRK {x}', '{o} wins {x} by-election'], p: ['PRK {x}: kemenangan bergaya {o}', '{x} by-election: strong win for {o}'], k: ['PRK {x}: {o} menang, banyak kerja menanti', '{x} by-election: {o} wins, hard work ahead'],
      f: ['{o} memenangi pilihan raya kecil {x} dengan majoriti {m} undi.', '{o} won the {x} by-election with a majority of {m} votes.'], tp: ['Jentera parti menyifatkan keputusan itu sebagai petanda baik.', 'The party machinery calls it a good sign.'], tk: ['Penduduk mahu melihat hasil kerja, bukan sekadar kempen.', 'Residents want results, not just campaigning.'],
      q: ['Kerja bermula esok pagi.', 'The work starts tomorrow morning.'], c: ['{o} meraikan kemenangan bersama jentera parti.', '{o} celebrates with the party machinery.'] },
    prk_kalah: { s: 89, g: 'kalah', j: ['Tewas PRK', 'By-election loss'], n: ['{o} tewas PRK {x}', '{o} loses {x} by-election'], p: ['PRK {x}: {o} berjuang hingga akhir', '{x} by-election: {o} fought to the end'], k: ['PRK {x}: tamparan buat {o}', '{x} by-election: a blow to {o}'],
      f: ['{o} tewas dalam pilihan raya kecil {x} dengan beza {m} undi.', '{o} lost the {x} by-election by {m} votes.'], tp: ['Beliau mengucapkan terima kasih kepada semua petugas parti.', 'The candidate thanked all party workers.'], tk: ['Keputusan ini menimbulkan persoalan tentang masa depan politik beliau.', 'The result raises questions about the candidate\'s political future.'],
      q: ['Kami akan belajar daripada keputusan ini.', 'We will learn from this result.'], c: ['{o} menemui media selepas penjumlahan undi.', '{o} meets the media after the count.'] },
    lantik: { s: 86, g: 'parlimen', j: ['Jawatan baharu', 'New post'], n: ['{o} dilantik {x}', '{o} appointed {x}'], p: ['{o} pilihan tepat sebagai {x}', '{o} the right choice as {x}'], k: ['Mampukah {o} galas tugas {x}?', 'Can {o} handle the job of {x}?'],
      f: ['{o} dilantik sebagai {x}.', '{o} has been appointed {x}.'], tp: ['Pelantikan itu disambut baik oleh rakan separti.', 'Party colleagues welcomed the appointment.'], tk: ['Pengkritik mahu melihat hasil dalam 100 hari pertama.', 'Critics want results within the first 100 days.'],
      q: ['Saya akan mulakan tugas dengan segera.', 'I will start work at once.'], c: ['{o} selepas pelantikan diumumkan.', '{o} after the appointment was announced.'] },
    gugur: { s: 85, g: 'kalah', j: ['Hilang jawatan', 'Lost post'], n: ['{o} hilang jawatan {x}', '{o} loses post of {x}'], p: ['{o} tinggalkan jawatan {x} dengan tenang', '{o} leaves post of {x} calmly'], k: ['{o} digugurkan sebagai {x}', '{o} dropped as {x}'],
      f: ['{o} tidak lagi memegang jawatan {x}.', '{o} no longer holds the post of {x}.'], tp: ['Beliau mengucapkan terima kasih kepada kakitangan.', 'Staff were thanked for their service.'], tk: ['Prestasi beliau menjadi bualan sejak beberapa bulan lalu.', 'Performance in the post had been under discussion for months.'],
      q: ['Saya akan terus berkhidmat dengan cara lain.', 'I will keep serving in other ways.'], c: ['{o} menjawab soalan wartawan.', '{o} answers reporters.'] },
    letak: { s: 84, g: 'kalah', j: ['Letak jawatan', 'Resignation'], n: ['{o} letak jawatan {x}', '{o} resigns as {x}'], p: ['{o} undur diri secara terhormat', '{o} steps down with dignity'], k: ['Kenapa {o} letak jawatan?', 'Why did {o} resign?'],
      f: ['{o} meletakkan jawatan {x}.', '{o} has resigned as {x}.'], tp: ['Keputusan itu dihormati oleh rakan seperjuangan.', 'Colleagues respect the decision.'], tk: ['Sebab sebenar peletakan jawatan itu masih dipersoalkan.', 'The real reason is still being questioned.'],
      q: ['Ini keputusan saya sendiri.', 'This is my own decision.'], c: ['{o} mengumumkan peletakan jawatan.', '{o} announces the resignation.'] },
    jemaah: { s: 87, g: 'parlimen', j: ['Kabinet baharu', 'New cabinet'], n: ['PM {o} umum Jemaah Menteri', 'PM {o} names Cabinet'], p: ['Kabinet {o} sedia berkhidmat', '{o}\'s Cabinet ready to serve'], k: ['Kabinet {o}: siapa untung, siapa tercicir?', '{o}\'s Cabinet: who gained, who missed out?'],
      f: ['Perdana Menteri {o} mengumumkan barisan Jemaah Menteri. {x} dilantik Timbalan Perdana Menteri.', 'Prime Minister {o} announced the Cabinet. {x} becomes Deputy Prime Minister.'], tp: ['Barisan itu disifatkan seimbang antara parti dan wilayah.', 'The line-up is described as balanced across parties and regions.'], tk: ['Beberapa pemimpin parti dikatakan kecewa kerana tidak tersenarai.', 'Some party leaders are said to be disappointed at being left out.'],
      q: ['Setiap menteri akan dinilai melalui hasil kerja.', 'Every minister will be judged on results.'], c: ['{o} pada sidang media pengumuman Kabinet.', '{o} at the Cabinet announcement.'] },
    exco: { s: 72, g: 'parlimen', j: ['Barisan EXCO', 'State EXCO'], n: ['Barisan EXCO {x} diumumkan', '{x} EXCO line-up announced'], p: ['EXCO {x} sedia bekerja', '{x} EXCO ready to work'], k: ['EXCO {x}: muka baharu, masalah lama?', '{x} EXCO: new faces, old problems?'],
      f: ['{o} mengumumkan barisan EXCO {x}.', '{o} announced the {x} EXCO line-up.'], tp: ['Pelantikan itu menggabungkan muka baharu dan berpengalaman.', 'The line-up mixes new and experienced faces.'], tk: ['Penduduk mahu isu jalan dan air diselesaikan dahulu.', 'Residents want roads and water fixed first.'],
      q: ['Pasukan ini bekerja untuk semua rakyat {x}.', 'This team works for everyone in {x}.'], c: ['{o} bersama barisan EXCO baharu.', '{o} with the new EXCO line-up.'] },
    tumbang: { s: 98, g: 'parlimen', j: ['Kerajaan tumbang', 'Government falls'], n: ['Kerajaan tumbang: undi tidak percaya lulus', 'Government falls: no-confidence vote passes'], p: ['Negara hadapi krisis politik baharu', 'Country faces a new political crisis'], k: ['Kerajaan hilang kepercayaan Dewan', 'Government loses the confidence of the House'],
      f: ['Usul undi tidak percaya diluluskan. {o} antara tokoh yang menjadi tumpuan.', 'The no-confidence motion passed. {o} is among those in the spotlight.'], tp: ['Semua pihak diminta bertenang.', 'All sides are urged to stay calm.'], tk: ['Kegagalan menjaga majoriti menjadi punca utama.', 'Failing to protect the majority was the main cause.'],
      q: ['Kita hormati keputusan Dewan.', 'We respect the decision of the House.'], c: ['{o} meninggalkan Dewan selepas undian.', '{o} leaves the House after the vote.'] },
    selamat: { s: 83, g: 'parlimen', j: ['Undi tidak percaya', 'No-confidence vote'], n: ['Usul undi tidak percaya gagal', 'No-confidence motion fails'], p: ['Kerajaan kekal kukuh', 'Government stands firm'], k: ['Kerajaan terselamat, soalan masih ada', 'Government survives, questions remain'],
      f: ['Usul undi tidak percaya tidak mendapat sokongan mencukupi. {o} hadir semasa undian.', 'The no-confidence motion did not get enough support. {o} was present for the vote.'], tp: ['Keputusan itu memberi ruang untuk menumpukan kerja.', 'The result lets the government focus on its work.'], tk: ['Beza undi menunjukkan sokongan tidak sekukuh dahulu.', 'The margin shows support is not as firm as before.'],
      q: ['Sekarang masa untuk bekerja.', 'Now it is time to work.'], c: ['{o} di lobi Dewan selepas undian.', '{o} in the lobby after the vote.'] },
    pru_isytihar: { s: 80, g: 'prk', bebas: 1, j: ['Pilihan raya', 'Election called'], n: ['Pilihan raya diisytiharkan', 'Election called'], p: ['Kerajaan sedia hadapi pilihan raya', 'Government ready for the election'], k: ['Pilihan raya: masa rakyat menilai', 'Election: time for the people to judge'],
      f: ['Pilihan raya diisytiharkan. Parti politik mula memuktamadkan senarai calon.', 'An election has been called. Parties are finalising their candidates.'], tp: ['Jentera kerajaan dikatakan sudah bersedia.', 'The government machinery is said to be ready.'], tk: ['Kos sara hidup dijangka menjadi isu utama.', 'Cost of living is expected to be the main issue.'],
      q: ['Kami sedia berkhidmat jika diberi mandat.', 'We are ready to serve if given the mandate.'], c: ['Bendera parti mula dipasang di {k}.', 'Party flags go up in {k}.'] },
    calon: { s: 73, g: 'prk', j: ['Pencalonan', 'Candidacy'], n: ['{o} calon di {x}', '{o} to contest {x}'], p: ['{o} calon pilihan di {x}', '{o} the favourite in {x}'], k: ['{x}: adakah {o} calon terbaik?', '{x}: is {o} the best candidate?'],
      f: ['{o} ({z}) disahkan sebagai calon di {x}.', '{o} ({z}) is confirmed as a candidate in {x}.'], tp: ['Beliau dikenali kerana kerja di akar umbi.', 'The candidate is known for grassroots work.'], tk: ['Pencalonan itu dikatakan tidak disenangi sesetengah pihak dalam parti.', 'Some in the party are said to be unhappy with the choice.'],
      q: ['Saya mahu dengar suara setiap pengundi.', 'I want to hear every voter.'], c: ['{o} bertemu penduduk di {x}.', '{o} meets residents in {x}.'] },
    lompat: { s: 88, g: 'skandal', j: ['Tukar parti', 'Party switch'], n: ['{o} sertai {x}', '{o} joins {x}'], p: ['{o} pilih haluan baharu bersama {x}', '{o} takes a new path with {x}'], k: ['{o} tinggalkan {y}: prinsip atau kuasa?', '{o} leaves {y}: principle or power?'],
      f: ['{o} meninggalkan {y} dan menyertai {x}.', '{o} has left {y} to join {x}.'], tp: ['Beliau berkata keputusan itu dibuat untuk rakyat.', 'The move was made for the people, according to a statement.'], tk: ['Bekas rakan separti menyifatkan tindakan itu mengecewakan.', 'Former party colleagues call the move disappointing.'],
      q: ['Perjuangan saya tidak berubah.', 'My struggle has not changed.'], c: ['{o} menerima borang keahlian {x}.', '{o} receives a {x} membership form.'] },
    ps_mohon: { s: 87, g: 'prk', j: ['Parti baharu', 'New party'], n: ['{o} mahu tubuh parti sendiri', '{o} seeks to form own party'], p: ['{o} buka lembaran baharu', '{o} opens a new chapter'], k: ['{o} tubuh parti: mampukah bertahan?', '{o} forms party: can it last?'],
      f: ['{o} keluar parti dan memohon mendaftarkan {x} dengan ROS.', '{o} left the party and applied to register {x} with the ROS.'], tp: ['Penyokong menyifatkan langkah itu berani.', 'Supporters call it a bold move.'], tk: ['Pengkritik berkata negara sudah ada terlalu banyak parti.', 'Critics say the country already has too many parties.'],
      q: ['Rakyat perlukan pilihan baharu.', 'The people need a new choice.'], c: ['{o} menunjukkan dokumen permohonan.', '{o} shows the application documents.'] },
    ps_lulus: { s: 81, g: 'menang', j: ['Parti baharu', 'New party'], n: ['ROS luluskan {x}', 'ROS approves {x}'], p: ['{x} sah: pilihan baharu untuk rakyat', '{x} official: a new choice for voters'], k: ['{x} lulus, ujian sebenar baru bermula', '{x} approved, the real test begins'],
      f: ['Jabatan Pendaftaran Pertubuhan meluluskan pendaftaran {x} yang diketuai {o}.', 'The Registrar of Societies approved the registration of {x}, led by {o}.'], tp: ['Pendaftaran ahli dijangka dibuka segera.', 'Membership is expected to open soon.'], tk: ['Parti itu belum mempunyai jentera di kebanyakan negeri.', 'The party has no machinery in most states yet.'],
      q: ['Hari ini kita mula dari bawah.', 'Today we start from the ground up.'], c: ['{o} bersama penaja parti.', '{o} with the party\'s founding members.'] },
    ps_tolak: { s: 76, g: 'kalah', j: ['Parti baharu', 'New party'], n: ['ROS tolak {x}', 'ROS rejects {x}'], p: ['{o} tidak putus asa selepas ROS tolak permohonan', '{o} undeterred after ROS rejection'], k: ['{x} gagal di ROS', '{x} fails at the ROS'],
      f: ['Permohonan {x} ditolak kerana perlembagaannya belum lengkap.', 'The application for {x} was rejected because its constitution was incomplete.'], tp: ['Permohonan itu boleh dipinda dan dihantar semula.', 'It can be amended and resubmitted.'], tk: ['Penolakan itu menimbulkan soalan tentang persediaan {o}.', 'The rejection raises questions about how prepared {o} is.'],
      q: ['Kami akan perbaiki dan kembali.', 'We will fix it and come back.'], c: ['{o} keluar dari pejabat ROS.', '{o} leaves the ROS office.'] },
    ps_lancar: { s: 94, g: 'menang', j: ['Parti baharu', 'New party'], n: ['{o} lancar {x}', '{o} launches {x}'], p: ['Ribuan hadir pelancaran {x}', 'Thousands attend {x} launch'], k: ['{x} dilancarkan: satu lagi parti serpihan?', '{x} launched: just another splinter party?'],
      f: ['{x} dilancarkan dengan {o} sebagai Presiden pengasas.', '{x} was launched with {o} as founding President.'], tp: ['Majlis itu dihadiri penyokong dari beberapa negeri.', 'Supporters came from several states.'], tk: ['Pemerhati berkata parti baharu sukar memenangi kerusi.', 'Observers say new parties struggle to win seats.'],
      q: ['Parti ini milik rakyat.', 'This party belongs to the people.'], c: ['{o} melancarkan logo parti.', '{o} unveils the party logo.'] },
    ps_gab_masuk: { s: 90, g: 'menang', j: ['Gabungan parti', 'Coalition'], n: ['{x} sertai {y}', '{x} joins {y}'], p: ['{y} makin kuat dengan {x}', '{y} grows stronger with {x}'], k: ['{x} jual prinsip untuk kerusi?', 'Did {x} trade principles for seats?'],
      f: ['{y} menerima {x} pimpinan {o} sebagai parti komponen.', '{y} has accepted {x}, led by {o}, as a component party.'], tp: ['Kedua-dua pihak bersetuju tentang kuota kerusi.', 'Both sides agreed on a seat quota.'], tk: ['Sebahagian ahli bimbang identiti parti akan hilang.', 'Some members fear the party will lose its identity.'],
      q: ['Kami masuk untuk membawa suara rakyat.', 'We are joining to bring the people\'s voice.'], c: ['{o} selepas mesyuarat gabungan.', '{o} after the coalition meeting.'] },
    ps_gab_tolak: { s: 74, g: 'kalah', j: ['Gabungan parti', 'Coalition'], n: ['{y} tolak permohonan {x}', '{y} rejects {x}'], p: ['{x} terus bergerak sendiri', '{x} carries on alone'], k: ['{x} tidak laku di mata {y}', '{x} fails to impress {y}'],
      f: ['{y} memutuskan untuk tidak menerima {x} buat masa ini.', '{y} has decided not to accept {x} for now.'], tp: ['Permohonan baharu boleh dibuat kemudian.', 'A new application can be made later.'], tk: ['Parti komponen bimbang tentang pembahagian kerusi.', 'Component parties worry about seat allocation.'],
      q: ['Kami hormati keputusan itu.', 'We respect the decision.'], c: ['{o} selepas keputusan diumumkan.', '{o} after the decision was announced.'] },
    ps_gab_keluar: { s: 88, g: 'gugur', j: ['Gabungan parti', 'Coalition'], n: ['{x} keluar daripada {y}', '{x} leaves {y}'], p: ['{x} pilih jalan sendiri', '{x} chooses its own path'], k: ['Perpecahan: {x} tinggalkan {y}', 'Split: {x} walks out on {y}'],
      f: ['{x} pimpinan {o} tidak lagi menjadi parti komponen {y}.', '{x}, led by {o}, is no longer a component of {y}.'], tp: ['Parti itu kini bebas menentukan calonnya.', 'The party is now free to choose its candidates.'], tk: ['Pemerhati menjangka parti itu sukar mempertahankan kerusi.', 'Observers expect it to struggle to hold its seats.'],
      q: ['Prinsip lebih penting daripada jawatan.', 'Principles matter more than posts.'], c: ['{o} mengumumkan keputusan parti.', '{o} announces the party\'s decision.'] },
    ps_gs_tubuh: { s: 93, g: 'menang', j: ['Gabungan parti', 'Coalition'], n: ['{o} ketuai gabungan baharu {x}', '{o} leads new coalition {x}'], p: ['{x}: kuasa ketiga sudah lahir', '{x}: a third force is born'], k: ['{x}: gabungan parti kecil, cabaran besar', '{x}: small parties, big challenge'],
      f: ['{x} didaftarkan ROS dengan {o} sebagai Pengerusi.', '{x} has been registered by the ROS with {o} as Chairman.'], tp: ['Gabungan itu menyasarkan pengundi yang mahukan pilihan baharu.', 'The coalition targets voters who want a new choice.'], tk: ['Pemerhati meragui parti kecil boleh kekal bersatu.', 'Observers doubt small parties can stay united.'],
      q: ['Kami kecil, tetapi kami bersama.', 'We are small, but we are together.'], c: ['{o} bersama ketua parti rakan.', '{o} with partner party leaders.'] },
    ps_gs_pecah: { s: 83, g: 'gugur', j: ['Gabungan parti', 'Coalition'], n: ['{x} keluar daripada {y}', '{x} quits {y}'], p: ['{y} terus kukuh walaupun {x} keluar', '{y} stands firm despite {x} exit'], k: ['Retak: {y} hilang {x}', 'Cracks: {y} loses {x}'],
      f: ['{x} tidak lagi bersama gabungan pimpinan {o}.', '{x} is no longer part of the coalition led by {o}.'], tp: ['Parti rakan lain menyatakan sokongan kepada {o}.', 'Other partners voiced support for {o}.'], tk: ['Tuntutan parti rakan didakwa tidak dilayan.', 'Partner demands were allegedly ignored.'],
      q: ['Pintu kami sentiasa terbuka.', 'Our door is always open.'], c: ['{o} selepas mesyuarat gabungan.', '{o} after the coalition meeting.'] },
    ps_gs_bubar: { s: 87, g: 'gugur', j: ['Gabungan parti', 'Coalition'], n: ['{x} dibubarkan', '{x} dissolved'], p: ['{o} buka lembaran baharu selepas {x}', '{o} turns a new page after {x}'], k: ['Berakhirnya {x}', 'The end of {x}'],
      f: ['{x} yang diketuai {o} tidak lagi wujud.', '{x}, led by {o}, no longer exists.'], tp: ['Parti {o} akan bergerak sendiri.', '{o}\'s party will move on alone.'], tk: ['Kegagalan itu menjejaskan nama {o}.', 'The failure hurts {o}\'s standing.'],
      q: ['Perjuangan parti kami diteruskan.', 'Our party\'s struggle continues.'], c: ['{o} mengumumkan pembubaran.', '{o} announces the dissolution.'] },
    disiplin: { s: 78, g: 'skandal', j: ['Tindakan disiplin', 'Disciplinary action'], n: ['Parti kenakan tindakan ke atas {o}', 'Party takes action against {o}'], p: ['{o} akur tindakan parti', '{o} accepts party decision'], k: ['{o} dihukum parti sendiri', '{o} punished by own party'],
      f: ['Lembaga Disiplin {z} mengenakan tindakan terhadap {o}: {x}.', 'The {z} Disciplinary Board took action against {o}: {x}.'], tp: ['Beliau dijangka mengemukakan penjelasan.', 'An explanation is expected.'], tk: ['Kes itu menjejaskan imej parti di peringkat akar umbi.', 'The case hurts the party\'s image at the grassroots.'],
      q: ['Saya hormati proses parti.', 'I respect the party process.'], c: ['{o} keluar dari ibu pejabat parti.', '{o} leaves party headquarters.'] },
    parti_menang: { s: 70, g: 'menang', j: ['Pemilihan parti', 'Party election'], n: ['{o} menang jawatan {x}', '{o} wins post of {x}'], p: ['Perwakilan pilih {o} sebagai {x}', 'Delegates choose {o} as {x}'], k: ['{o} menang {x}, parti masih berpecah?', '{o} wins {x}, is the party still split?'],
      f: ['{o} memenangi jawatan {x} dalam pemilihan {z}.', '{o} won the post of {x} in the {z} party election.'], tp: ['Kemenangan itu mengukuhkan kedudukan beliau dalam parti.', 'The win strengthens the leader\'s position in the party.'], tk: ['Penyokong calon yang tewas dikatakan belum berpuas hati.', 'Supporters of the losing side are said to be unhappy.'],
      q: ['Pertandingan sudah selesai. Kita satu pasukan.', 'The contest is over. We are one team.'], c: ['{o} selepas keputusan pemilihan parti.', '{o} after the party election result.'] },
    parti_kalah: { s: 64, g: 'kalah', j: ['Pemilihan parti', 'Party election'], n: ['{o} tewas jawatan {x}', '{o} loses contest for {x}'], p: ['{o} terima keputusan pemilihan parti', '{o} accepts party election result'], k: ['Perwakilan tolak {o} sebagai {x}', 'Delegates reject {o} as {x}'],
      f: ['{o} tewas dalam pertandingan jawatan {x} {z}.', '{o} lost the {z} contest for {x}.'], tp: ['Beliau berjanji menyokong pimpinan baharu.', 'Support was pledged to the new leadership.'], tk: ['Pengaruh beliau dalam parti dikatakan semakin berkurang.', 'The leader\'s influence in the party is said to be shrinking.'],
      q: ['Saya akan terus bekerja untuk parti.', 'I will keep working for the party.'], c: ['{o} mengucapkan tahniah kepada pemenang.', '{o} congratulates the winner.'] },
    sprm: { s: 79, g: 'skandal', j: ['Siasatan SPRM', 'MACC probe'], n: ['SPRM teliti kes {o}', 'MACC looks into {o}\'s case'], p: ['{o} beri kerjasama kepada SPRM', '{o} cooperates with MACC'], k: ['SPRM: apa yang {o} sembunyikan?', 'MACC: what is {o} hiding?'],
      f: ['Suruhanjaya Pencegahan Rasuah Malaysia menghubungi {o} berkaitan satu semakan.', 'The Malaysian Anti-Corruption Commission contacted {o} over a review.'], tp: ['Beliau belum didapati bersalah atas apa-apa kesalahan.', 'No wrongdoing has been found.'], tk: ['Orang ramai mahu semua dokumen didedahkan.', 'The public wants all documents disclosed.'],
      q: ['Saya sedia menjawab semua soalan.', 'I am ready to answer every question.'], c: ['{o} tiba untuk memberi keterangan.', '{o} arrives to give a statement.'] },
    sprm_kes: { s: 91, g: 'skandal', j: ['Kes mahkamah', 'Court case'], n: ['Kes {o} di mahkamah', '{o}\'s case in court'], p: ['{o} pertahankan diri di mahkamah', '{o} mounts a defence in court'], k: ['{o} di kandang tertuduh', '{o} in the dock'],
      f: ['{o} membela diri di mahkamah dalam kes yang dibawa SPRM.', '{o} is defending a case brought by the MACC.'], tp: ['Peguam beliau yakin dengan hujah pembelaan.', 'The defence lawyers are confident of their case.'], tk: ['Kes itu mendapat perhatian besar di {k}.', 'The case has drawn wide attention in {k}.'],
      q: ['Biar mahkamah yang menentukan.', 'Let the court decide.'], c: ['{o} di pekarangan mahkamah.', '{o} outside the courthouse.'] },
    tular: { s: 74, g: 'skandal', j: ['Krisis tular', 'Viral crisis'], n: ['Dakwaan tular: {o} jawab', 'Viral claims: {o} responds'], p: ['{o} mangsa fitnah media sosial', '{o} a victim of online slander'], k: ['Dakwaan tular: jawapan {o} belum memuaskan', 'Viral claims: {o}\'s answers fall short'],
      f: ['Satu dakwaan terhadap {o} tersebar di media sosial. Beliau menafikannya.', 'A claim about {o} spread on social media and was denied.'], tp: ['Pasukan beliau berkata kandungan itu palsu.', 'The leader\'s team says the content is fake.'], tk: ['Beberapa persoalan masih belum dijawab.', 'Some questions remain unanswered.'],
      q: ['Dakwaan itu tidak benar.', 'The claim is not true.'], c: ['{o} menjawab soalan wartawan.', '{o} answers reporters.'] },
    tular_diam: { s: 74, g: 'skandal', j: ['Krisis tular', 'Viral crisis'], n: ['Dakwaan tular: {o} belum mengulas', 'Viral claims: no comment from {o}'], p: ['{o} pilih tumpu kerja, abaikan fitnah', '{o} focuses on work, ignores slander'], k: ['Kenapa {o} berdiam diri?', 'Why is {o} silent?'],
      f: ['Satu dakwaan terhadap {o} tersebar di media sosial. Tiada ulasan diberikan.', 'A claim about {o} spread on social media. No comment was given.'], tp: ['Pasukan beliau berkata kerja lebih penting daripada fitnah.', 'The team says work matters more than slander.'], tk: ['Pengguna media sosial terus menuntut jawapan.', 'Social media users keep demanding answers.'],
      q: ['Tiada ulasan buat masa ini.', 'No comment for now.'], c: ['{o} meninggalkan majlis tanpa mengulas.', '{o} leaves an event without comment.'] },
    gelaran: { s: 71, g: 'istana', j: ['Anugerah', 'Honours'], n: ['{o} dikurniakan {x}', '{o} conferred {x}'], p: ['Jasa {o} diiktiraf', '{o}\'s service recognised'], k: ['{o} terima {x}: berbaloikah?', '{o} receives {x}: deserved?'],
      f: ['{o} menerima {x} dalam satu istiadat.', '{o} received {x} at an investiture.'], tp: ['Pengurniaan itu mengiktiraf khidmat beliau.', 'The honour recognises years of service.'], tk: ['Ada pihak mahu tumpuan diberi kepada kerja di kawasan.', 'Some would rather see more focus on constituency work.'],
      q: ['Saya menerimanya bagi pihak semua yang membantu.', 'I accept it on behalf of everyone who helped.'], c: ['{o} selepas istiadat pengurniaan.', '{o} after the investiture.'] },
    projek: { s: 69, g: 'projek', j: ['Projek siap', 'Project completed'], n: ['{x} {w} siap', '{x} in {w} completed'], p: ['{x}: kejayaan buat {w}', '{x}: a win for {w}'], k: ['{x} siap: siapa yang untung?', '{x} done: who benefits?'],
      f: ['Projek {x} di {w} siap sepenuhnya. {o} hadir ke majlis perasmian.', 'The {x} project in {w} is complete. {o} attended the opening.'], tp: ['Projek itu dijangka membuka peluang pekerjaan.', 'It is expected to create jobs.'], tk: ['Kos projek itu masih menjadi persoalan.', 'The cost is still being questioned.'],
      q: ['Projek ini untuk rakyat {w}.', 'This project is for the people of {w}.'], c: ['{o} merasmikan projek itu.', '{o} opens the project.'] },
    projek_lulus: { s: 58, g: 'projek', j: ['Projek mega', 'Mega project'], n: ['{w} luluskan {x}', '{w} approves {x}'], p: ['{x} bakal ubah wajah {w}', '{x} set to transform {w}'], k: ['{x}: perlukah projek ini?', '{x}: is it needed?'],
      f: ['Kerajaan negeri {w} meluluskan projek {x}.', 'The {w} state government approved the {x} project.'], tp: ['Projek itu dijangka merancakkan ekonomi setempat.', 'It is expected to boost the local economy.'], tk: ['Penduduk mahu kajian kesan didedahkan.', 'Residents want the impact study released.'],
      q: ['Kami akan pastikan projek ini telus.', 'We will make sure this project is transparent.'], c: ['{o} meneliti pelan projek.', '{o} studies the project plan.'] },
    ruu_lulus: { s: 66, g: 'parlimen', j: ['Undian Dewan', 'House vote'], n: ['Dewan luluskan {x}', 'House passes {x}'], p: ['{x} lulus, langkah besar kerajaan', '{x} passes, a big step by the government'], k: ['{x} lulus: apa kesannya kepada rakyat?', '{x} passes: what does it mean for the people?'],
      f: ['{x} diluluskan selepas perbahasan. {o} hadir semasa undian.', '{x} was passed after debate. {o} was present for the vote.'], tp: ['Kerajaan berkata langkah itu memberi manfaat kepada rakyat.', 'The government says it will benefit the people.'], tk: ['Ada pihak berkata perbahasan terlalu singkat.', 'Some say the debate was too short.'],
      q: ['Undang-undang mesti berpihak kepada rakyat.', 'The law must be on the side of the people.'], c: ['{o} di Dewan semasa perbahasan.', '{o} in the House during debate.'] },
    ruu_gagal: { s: 67, g: 'parlimen', j: ['Undian Dewan', 'House vote'], n: ['{x} gagal di Dewan', '{x} fails in the House'], p: ['{x} ditangguh untuk diperbaiki', '{x} held back for improvement'], k: ['{x} gagal: tamparan kepada kerajaan', '{x} fails: a blow to the government'],
      f: ['{x} tidak mendapat sokongan mencukupi. {o} hadir semasa undian.', '{x} did not get enough support. {o} was present for the vote.'], tp: ['Cadangan itu dijangka dibentang semula.', 'It is expected to be tabled again.'], tk: ['Kekalahan itu menunjukkan majoriti yang rapuh.', 'The defeat shows how fragile the majority is.'],
      q: ['Kita akan perbaiki dan cuba lagi.', 'We will improve it and try again.'], c: ['{o} di Dewan selepas undian.', '{o} in the House after the vote.'] },
    bajet: { s: 68, g: 'parlimen', j: ['Bajet', 'Budget'], n: ['{o} muktamadkan {x}', '{o} finalises {x}'], p: ['{x}: fokus kepada rakyat', '{x}: focus on the people'], k: ['{x}: cukupkah untuk rakyat?', '{x}: is it enough for the people?'],
      f: ['{o} memuktamadkan {x}.', '{o} has finalised {x}.'], tp: ['Peruntukan itu dijangka membantu isi rumah.', 'The allocations are expected to help households.'], tk: ['Pakar mahu perincian perbelanjaan didedahkan.', 'Experts want spending details released.'],
      q: ['Setiap ringgit mesti sampai kepada rakyat.', 'Every ringgit must reach the people.'], c: ['{o} bersama dokumen bajet.', '{o} with the budget documents.'] },
    prk_luar: { s: 60, g: 'prk', bebas: 1, j: ['Pilihan raya kecil', 'By-election'], n: ['PRK {x}: keputusan diumumkan', '{x} by-election: result announced'], p: ['PRK {x}: jentera kerajaan dipuji', '{x} by-election: government machinery praised'], k: ['PRK {x}: isyarat kepada kerajaan', '{x} by-election: a signal to the government'],
      f: ['Calon {y} dalam pilihan raya kecil {x}, dengan {u}% undi.', 'The candidate backed by {z} {y} the {x} by-election with {u}% of the vote.'], tp: ['Keluar mengundi berjalan lancar.', 'Polling went smoothly.'], tk: ['Pengundi muda dikatakan menjadi penentu.', 'Young voters are said to have been decisive.'],
      q: ['Terima kasih kepada semua petugas.', 'Thank you to all the workers.'], c: ['Pengundi beratur di {x}.', 'Voters queue in {x}.'] },
    krisis: { s: 56, g: 'biasa', j: ['Krisis tempatan', 'Local crisis'], n: ['{x} di {y}: {o} bertindak', '{x} in {y}: {o} steps in'], p: ['{o} pantas bantu {y}', '{o} quick to help {y}'], k: ['{x} di {y}: kenapa baru sekarang?', '{x} in {y}: why only now?'],
      f: ['{o} turun ke {y} untuk menangani {x}.', '{o} went to {y} to deal with {x}.'], tp: ['Penduduk menghargai tindakan segera itu.', 'Residents appreciated the quick action.'], tk: ['Penduduk berkata masalah itu sudah lama berlaku.', 'Residents say the problem is an old one.'],
      q: ['Keselamatan penduduk diutamakan.', 'Residents\' safety comes first.'], c: ['{o} meninjau keadaan di {y}.', '{o} inspects the situation in {y}.'] },
    krisis_abai: { s: 56, g: 'biasa', j: ['Krisis tempatan', 'Local crisis'], n: ['{x} di {y} belum selesai', '{x} in {y} still unresolved'], p: ['{y} tunggu bantuan tambahan', '{y} awaits more help'], k: ['{o} abaikan {x} di {y}', '{o} ignores {x} in {y}'],
      f: ['Penduduk {y} masih menunggu penyelesaian bagi {x}.', 'Residents of {y} are still waiting for a solution to {x}.'], tp: ['Pihak berkuasa sedang memantau keadaan.', 'The authorities are monitoring the situation.'], tk: ['Mereka mendakwa aduan tidak dijawab.', 'They claim their complaints were not answered.'],
      q: ['Kami akan lihat perkara ini.', 'We will look into it.'], c: ['Penduduk {y} berkumpul menuntut tindakan.', '{y} residents gather to demand action.'] },
    krisis_neg: { s: 79, g: 'biasa', j: ['Krisis negara', 'National crisis'], n: ['{x}: negara berdepan krisis', '{x}: nation faces a crisis'], p: ['{x}: kerajaan bertindak pantas', '{x}: government moves quickly'], k: ['{x}: adakah kerajaan bersedia?', '{x}: is the government ready?'],
      f: ['{x} kini menjadi krisis negara dan Kabinet dijangka bermesyuarat.', '{x} is now a national crisis and the Cabinet is expected to meet.'], tp: ['Agensi berkaitan sudah digerakkan.', 'The agencies involved have been mobilised.'], tk: ['Pengkritik mempersoalkan persediaan awal kerajaan.', 'Critics question how well the government prepared.'],
      q: ['Keselamatan rakyat didahulukan.', 'The people\'s safety comes first.'], c: ['Petugas agensi membuat persediaan.', 'Agency staff make preparations.'] },
    krisis_neg_t: { s: 74, g: 'menang', j: ['Krisis negara', 'National crisis'], n: ['{x}: krisis tamat', '{x}: crisis over'], p: ['{x}: negara bangkit semula', '{x}: nation recovers'], k: ['{x} tamat, siapa bertanggungjawab?', '{x} is over, who is responsible?'],
      f: ['Krisis {x} diisytiharkan tamat.', 'The {x} crisis has been declared over.'], tp: ['Kerja pemulihan kini bermula.', 'Recovery work now begins.'], tk: ['Mangsa berkata bantuan sampai lewat.', 'Victims say aid arrived late.'],
      q: ['Terima kasih kepada semua petugas.', 'Thank you to everyone on duty.'], c: ['Penduduk kembali ke rumah masing-masing.', 'Residents return to their homes.'] },
    isu: { s: 53, g: 'parlimen', j: ['Isu semasa', 'Current issue'], n: ['{x}: {o} nyatakan pendirian', '{x}: {o} takes a stand'], p: ['{x}: pendirian {o} dipuji', '{x}: {o}\'s stand praised'], k: ['{x}: {o} cuba selamatkan diri?', '{x}: is {o} playing it safe?'],
      f: ['{o} memberi pendirian tentang isu {x}.', '{o} has taken a position on {x}.'], tp: ['Kenyataan itu disifatkan jelas dan tegas.', 'The statement is described as clear and firm.'], tk: ['Pengkritik berkata kenyataan itu terlalu berhati-hati.', 'Critics say the statement is too cautious.'],
      q: ['Isu ini perlu dibincang dengan jujur.', 'This issue needs an honest discussion.'], c: ['{o} bercakap kepada media.', '{o} speaks to the media.'] },
    sidang: { s: 47, g: 'parlimen', j: ['Sidang media', 'Press conference'], n: ['{o} jawab soalan media', '{o} takes media questions'], p: ['{o} yakin di hadapan media', '{o} confident before the media'], k: ['{o} elak soalan sukar?', 'Did {o} dodge the hard questions?'],
      f: ['{o} mengadakan sidang media tentang isu semasa.', '{o} held a press conference on current issues.'], tp: ['Beliau menjawab setiap soalan.', 'Every question was answered.'], tk: ['Wartawan mahu lebih banyak butiran.', 'Reporters wanted more detail.'],
      q: ['Tanya apa sahaja, saya jawab.', 'Ask me anything.'], c: ['{o} dalam sidang media.', '{o} at the press conference.'] },
    keluhan: { s: 45, g: 'biasa', j: ['Isu kawasan', 'Local issue'], n: ['{k}: aduan penduduk selesai', '{k}: residents\' complaint resolved'], p: ['{o} selesaikan masalah penduduk', '{o} solves residents\' problem'], k: ['{k}: satu selesai, banyak lagi menunggu', '{k}: one solved, many more waiting'],
      f: ['{o} menyelesaikan satu aduan penduduk di {k}: {x}.', '{o} resolved a residents\' complaint in {k}: {x}.'], tp: ['Penduduk mengucapkan terima kasih.', 'Residents expressed their thanks.'], tk: ['Penduduk berkata masih ada aduan lama yang belum dijawab.', 'Residents say older complaints are still open.'],
      q: ['Aduan rakyat mesti dijawab.', 'Residents\' complaints must be answered.'], c: ['{o} bersama penduduk {k}.', '{o} with residents of {k}.'] },
    aktiviti: { s: 42, g: 'biasa', j: ['Isu kawasan', 'Local news'], n: ['{o} bersama rakyat {k}', '{o} joins residents of {k}'], p: ['{o} dekat di hati rakyat {k}', '{o} close to the people of {k}'], k: ['{o} turun padang: ikhlas atau gimik?', '{o} on the ground: sincere or a gimmick?'],
      f: ['{o} menyertai aktiviti rakyat di {k}: {x}.', '{o} joined a community event in {k}: {x}.'], tp: ['Orang ramai menyambut baik kehadiran beliau.', 'The crowd welcomed the visit.'], tk: ['Ada penduduk mahu bantuan yang lebih kekal.', 'Some residents want longer-lasting help.'],
      q: ['Saya mahu mendengar sendiri suara rakyat.', 'I want to hear from the people myself.'], c: ['{o} beramah mesra dengan penduduk.', '{o} chats with residents.'] },
    /* isu kawasan rekaan (bulan tanpa kejadian besar); tiada pemain */
    sekolah: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Penduduk {k} minta sekolah dibaiki', '{k} residents ask for school repairs'], p: ['Sekolah di {k} bakal dibaiki', 'Schools in {k} to be repaired'], k: ['Sekolah bocor di {k}, penduduk hilang sabar', 'Leaking school in {k}, residents lose patience'],
      f: ['Penduduk {k} menghadiri dialog tentang keadaan sekolah.', 'Residents of {k} attended a dialogue on the state of their school.'], tp: ['Kerja membaiki dijangka bermula tidak lama lagi.', 'Repairs are expected to start soon.'], tk: ['Mereka mendakwa aduan tidak dijawab sejak tahun lalu.', 'They say complaints have gone unanswered since last year.'], q: ['Kami perlukan bilik darjah, bukan janji.', 'We need classrooms, not promises.'], c: ['Penduduk menghadiri dialog.', 'Residents attend the dialogue.'] },
    jalan: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Jalan berlubang di {k} dibaiki berperingkat', 'Potholes in {k} fixed in stages'], p: ['Jalan di {k} semakin selamat', 'Roads in {k} getting safer'], k: ['Jalan {k}: tampal hari ini, berlubang esok', '{k} roads: patched today, broken tomorrow'],
      f: ['Kerja menurap jalan bermula di beberapa taman di {k}.', 'Resurfacing work has begun in several neighbourhoods in {k}.'], tp: ['Pemandu menyambut baik kerja itu.', 'Drivers welcomed the work.'], tk: ['Penduduk mahu kontraktor dipantau.', 'Residents want the contractors monitored.'], q: ['Saya sudah dua kali tukar tayar.', 'I have changed my tyres twice.'], c: ['Kerja menurap jalan di {k}.', 'Road works in {k}.'] },
    pasar: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Harga barang jadi bualan di {k}', 'Prices the talk of {k}'], p: ['Jualan murah bantu penduduk {k}', 'Discount sale helps {k} residents'], k: ['Harga naik, dapur {k} terhimpit', 'Prices up, {k} kitchens squeezed'],
      f: ['Peniaga dan pembeli di pasar {k} bercakap tentang harga barang bulan ini.', 'Traders and shoppers at the {k} market talked about prices this month.'], tp: ['Program jualan murah menarik ramai pengunjung.', 'The discount programme drew a crowd.'], tk: ['Pembeli berkata bantuan sedia ada tidak mencukupi.', 'Shoppers say current aid is not enough.'], q: ['Semua barang perlu dikira dua kali.', 'Everything has to be counted twice.'], c: ['Suasana di pasar {k}.', 'The scene at the {k} market.'] },
    klinik: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Klinik {k} tambah waktu operasi', '{k} clinic extends hours'], p: ['Klinik {k} semakin mudah untuk rakyat', '{k} clinic easier for the public'], k: ['Klinik {k}: menunggu berjam-jam', '{k} clinic: hours of waiting'],
      f: ['Klinik di {k} menambah waktu operasi untuk mengurangkan kesesakan.', 'The clinic in {k} extended its hours to ease crowding.'], tp: ['Pesakit warga emas paling mendapat manfaat.', 'Elderly patients benefit the most.'], tk: ['Kakitangan pula dikatakan tidak cukup.', 'Staff numbers are said to be too low.'], q: ['Saya datang sebelum subuh untuk ambil nombor.', 'I came before dawn to take a number.'], c: ['Pesakit menunggu giliran di klinik {k}.', 'Patients wait at the {k} clinic.'] },
    internet: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Capaian internet {k} dipertingkat', '{k} internet access upgraded'], p: ['Internet {k} semakin laju', 'Faster internet for {k}'], k: ['Internet {k} masih putus-putus', '{k} internet still patchy'],
      f: ['Menara baharu mula beroperasi di pinggir {k}.', 'A new tower is now operating on the edge of {k}.'], tp: ['Pelajar dan peniaga kecil paling gembira.', 'Students and small traders are the happiest.'], tk: ['Beberapa kampung masih tiada isyarat.', 'Several villages still have no signal.'], q: ['Dulu anak saya belajar di tepi jalan besar.', 'My child used to study by the main road.'], c: ['Menara baharu di pinggir {k}.', 'The new tower on the edge of {k}.'] },
    bas: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Laluan bas baharu di {k}', 'New bus route in {k}'], p: ['Bas baharu mudahkan penduduk {k}', 'New buses help {k} residents'], k: ['Bas {k}: laluan ada, bas tak sampai', '{k} buses: a route, but no bus'],
      f: ['Laluan bas baharu menghubungkan {k} dengan pusat bandar.', 'A new bus route links {k} to the town centre.'], tp: ['Tambang diskaun ditawarkan pada bulan pertama.', 'Discounted fares are offered in the first month.'], tk: ['Penumpang berkata masa menunggu terlalu lama.', 'Passengers say the wait is too long.'], q: ['Saya harap bas sampai ikut jadual.', 'I hope the bus comes on time.'], c: ['Penumpang menunggu bas di {k}.', 'Passengers wait for a bus in {k}.'] },
    belia: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Belia {k} minta lebih banyak kerja', '{k} youth ask for more jobs'], p: ['Karnival kerjaya bantu belia {k}', 'Career fair helps {k} youth'], k: ['Belia {k}: ijazah ada, kerja tiada', '{k} youth: degrees but no jobs'],
      f: ['Ratusan belia menghadiri karnival kerjaya di {k}.', 'Hundreds of young people attended a career fair in {k}.'], tp: ['Beberapa syarikat menjalankan temu duga terbuka.', 'Several companies held open interviews.'], tk: ['Kebanyakan tawaran dikatakan bergaji rendah.', 'Most offers were said to be low-paid.'], q: ['Saya mahu bekerja dekat dengan keluarga.', 'I want to work close to my family.'], c: ['Belia di karnival kerjaya {k}.', 'Young people at the {k} career fair.'] },
    sawah: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Pekebun kecil {k} bincang hasil musim ini', '{k} smallholders discuss this season\'s yield'], p: ['Hasil pekebun kecil {k} meningkat', '{k} smallholders see better yields'], k: ['Pekebun kecil {k}: kos naik, untung hilang', '{k} smallholders: costs up, profits gone'],
      f: ['Pekebun kecil di {k} berbincang tentang hasil dan kos baja.', 'Smallholders in {k} discussed yields and fertiliser costs.'], tp: ['Bantuan baja dijangka diagihkan tidak lama lagi.', 'Fertiliser aid is expected soon.'], tk: ['Mereka mahu orang tengah dipantau.', 'They want middlemen monitored.'], q: ['Kami jual murah, orang beli mahal.', 'We sell cheap, people buy dear.'], c: ['Pekebun kecil berkumpul di {k}.', 'Smallholders gather in {k}.'] },
    air: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Bekalan air {k} pulih selepas gangguan', '{k} water supply restored after disruption'], p: ['Bekalan air {k} dipulihkan segera', '{k} water supply quickly restored'], k: ['Paip kering lagi di {k}', 'Taps run dry again in {k}'],
      f: ['Bekalan air di beberapa kampung di {k} kembali pulih.', 'Water supply has returned to several villages in {k}.'], tp: ['Pasukan teknikal bekerja sepanjang malam.', 'Technical teams worked through the night.'], tk: ['Penduduk mahu paip lama diganti.', 'Residents want the old pipes replaced.'], q: ['Kami simpan air dalam setiap baldi.', 'We store water in every bucket.'], c: ['Lori tangki menghantar air ke {k}.', 'A tanker delivers water to {k}.'] },
    /* v16.54 (baris 176): berita PM, diplomasi dan negara */
    kln_lawat: { s: 76, g: 'parlimen', j: ['Diplomasi', 'Diplomacy'], n: ['{o} ke {x} untuk rundingan dua hala', '{o} in {x} for bilateral talks'], p: ['Lawatan {o} eratkan hubungan dengan {x}', '{o}\'s visit strengthens ties with {x}'], k: ['Lawatan ke {x}: perlukah rombongan besar?', 'Visit to {x}: was a big entourage needed?'],
      f: ['{o} mengetuai delegasi Malaysia ke {x}.', '{o} led a Malaysian delegation to {x}.'], tp: ['Beberapa memorandum persefahaman ditandatangani.', 'Several memoranda were signed.'], tk: ['Ada pihak mempersoalkan perbelanjaan delegasi.', 'Some question the delegation\'s spending.'], q: ['Persahabatan memerlukan usaha.', 'Friendship takes work.'], c: ['{o} bersama rakan sejawat.', '{o} with counterparts.'] },
    pm_lawat: { s: 82, g: 'parlimen', j: ['Diplomasi', 'Diplomacy'], n: ['{o} mulakan lawatan rasmi ke {x}', '{o} begins official visit to {x}'], p: ['Hubungan dengan {x} semakin kukuh', 'Ties with {x} grow stronger'], k: ['{o} ke {x}: berapa kosnya?', '{o} in {x}: what did it cost?'],
      f: ['Perdana Menteri {o} mengadakan lawatan rasmi ke {x}.', 'Prime Minister {o} made an official visit to {x}.'], tp: ['Kerjasama perdagangan dan pendidikan menjadi tumpuan.', 'Trade and education were the focus.'], tk: ['Pembangkang mahu hasil lawatan dibentangkan.', 'The opposition wants the results presented.'], q: ['Kita pulang dengan kerjasama baharu.', 'We return with new cooperation.'], c: ['{o} disambut dengan istiadat rasmi.', '{o} is given an official welcome.'] },
    pm_asean: { s: 88, g: 'parlimen', j: ['Diplomasi', 'Diplomacy'], n: ['Sidang ASEAN: {x}', 'ASEAN Summit: {x}'], p: ['{o} teraju suara ASEAN', '{o} leads the ASEAN voice'], k: ['Sidang ASEAN: banyak bergambar, sedikit hasil?', 'ASEAN Summit: many photos, few results?'],
      f: ['{o} mewakili Malaysia di Sidang Kemuncak ASEAN. Agenda utama: {x}.', '{o} represented Malaysia at the ASEAN Summit. Main agenda: {x}.'], tp: ['Pemimpin serantau memuji peranan Malaysia.', 'Regional leaders praised Malaysia\'s role.'], tk: ['Penganalisis meragui pelaksanaannya.', 'Analysts doubt it will be carried out.'], q: ['ASEAN mesti bergerak bersama.', 'ASEAN must move together.'], c: ['{o} bersama pemimpin ASEAN.', '{o} with ASEAN leaders.'] },
    pm_oic: { s: 81, g: 'parlimen', j: ['Diplomasi', 'Diplomacy'], n: ['OIC setuju dana kemanusiaan bersama', 'OIC agrees joint humanitarian fund'], p: ['Cadangan Malaysia diterima OIC', 'Malaysia\'s proposal accepted by OIC'], k: ['Dana OIC: siapa yang akan membayar?', 'OIC fund: who will pay?'],
      f: ['Sidang OIC bersetuju dengan dana kemanusiaan yang dicadangkan {o}.', 'The OIC agreed to the humanitarian fund proposed by {o}.'], tp: ['Bantuan dijangka disalurkan segera.', 'Aid is expected to flow soon.'], tk: ['Butiran sumbangan setiap negara belum jelas.', 'Each country\'s share is still unclear.'], q: ['Kemanusiaan tidak mengenal sempadan.', 'Humanity knows no borders.'], c: ['{o} berucap di sidang OIC.', '{o} addresses the OIC.'] },
    mega_mula: { s: 79, g: 'projek', j: ['Projek mega', 'Mega project'], n: ['{x} dilancarkan', '{x} launched'], p: ['{x}: langkah besar negara', '{x}: a big step for the nation'], k: ['{x}: mampukah negara menanggungnya?', '{x}: can the country afford it?'],
      f: ['{o} melancarkan {x}.', '{o} launched {x}.'], tp: ['Ribuan peluang pekerjaan dijangka diwujudkan.', 'Thousands of jobs are expected.'], tk: ['Pengkritik mahu semua kontrak didedahkan.', 'Critics want every contract disclosed.'], q: ['Projek ini untuk generasi akan datang.', 'This project is for future generations.'], c: ['{o} pada majlis pelancaran.', '{o} at the launch.'] },
    mega_siap: { s: 89, g: 'projek', j: ['Projek mega', 'Mega project'], n: ['{x} siap sepenuhnya', '{x} fully completed'], p: ['{x} siap: kebanggaan negara', '{x} done: a source of national pride'], k: ['{x} siap, tetapi siapa mampu guna?', '{x} done, but who can afford to use it?'],
      f: ['{x} kini dibuka kepada orang ramai. {o} hadir merasmikannya.', '{x} is now open to the public. {o} opened it.'], tp: ['Kawasan sekitar mula menarik pelabur.', 'The surrounding area is drawing investors.'], tk: ['Kos akhirnya masih dipersoalkan.', 'The final cost is still being questioned.'], q: ['Hari ini kita tunaikan janji.', 'Today we kept our promise.'], c: ['{o} memotong reben perasmian.', '{o} cuts the ribbon.'] },
    fta: { s: 77, g: 'parlimen', j: ['Ekonomi', 'Economy'], n: ['Rundingan perdagangan bebas dengan {x}', 'Free trade talks with {x}'], p: ['Pintu pasaran {x} semakin terbuka', '{x} market opens wider'], k: ['Perdagangan bebas {x}: peniaga kecil bimbang', '{x} free trade: small traders worried'],
      f: ['Malaysia memulakan rundingan perdagangan bebas dengan {x}.', 'Malaysia began free trade talks with {x}.'], tp: ['Pengeksport menyambut baik langkah itu.', 'Exporters welcomed the move.'], tk: ['Peniaga kecil mahu perlindungan.', 'Small traders want protection.'], q: ['Kami mahu perjanjian yang adil.', 'We want a fair deal.'], c: ['{o} selepas pusingan pertama rundingan.', '{o} after the first round of talks.'] },
    dasar: { s: 78, g: 'parlimen', j: ['Dasar baharu', 'New policy'], n: ['Kerajaan umum {x}', 'Government announces {x}'], p: ['{x} dijangka bantu rakyat', '{x} expected to help the people'], k: ['{x}: baik di atas kertas sahaja?', '{x}: good only on paper?'],
      f: ['{o} mengumumkan {x}.', '{o} announced {x}.'], tp: ['Pelaksanaan bermula tahun ini.', 'It starts this year.'], tk: ['Butiran perbelanjaan belum diumumkan.', 'Spending details are not out yet.'], q: ['Dasar ini dibina daripada suara rakyat.', 'This policy was built on the people\'s voice.'], c: ['{o} pada sidang media dasar.', '{o} at the policy briefing.'] },
    pelabur: { s: 10, g: 'projek', isi: 1, j: ['Ekonomi', 'Economy'], n: ['Pelaburan RM10 bilion masuk ke negara', 'RM10 billion investment enters the country'], p: ['Keyakinan pelabur: RM10 bilion disahkan', 'Investor confidence: RM10 billion confirmed'], k: ['RM10 bilion: berapa kerja untuk anak tempatan?', 'RM10 billion: how many local jobs?'],
      f: ['Sebuah syarikat teknologi mengesahkan pelaburan RM10 bilion.', 'A technology company confirmed a RM10 billion investment.'], tp: ['Kilang pertama dijangka beroperasi dalam dua tahun.', 'The first plant should run within two years.'], tk: ['Kesatuan pekerja mahu gaji permulaan dinaikkan.', 'Unions want higher starting pay.'], q: ['Kami memilih Malaysia kerana tenaga mahirnya.', 'We chose Malaysia for its skilled workers.'], c: ['Majlis menandatangani perjanjian pelaburan.', 'The investment signing ceremony.'] },
    ringgit: { s: 10, g: 'biasa', isi: 1, j: ['Ekonomi', 'Economy'], n: ['Ringgit mengukuh berbanding dolar', 'Ringgit strengthens against the dollar'], p: ['Ringgit terus menguat', 'Ringgit keeps gaining'], k: ['Ringgit naik, harga barang masih sama', 'Ringgit up, prices unchanged'],
      f: ['Ringgit dibuka lebih tinggi untuk minggu ketiga.', 'The ringgit opened higher for a third week.'], tp: ['Pengimport mula merasai kelegaan.', 'Importers are feeling some relief.'], tk: ['Pengguna belum melihat harga turun.', 'Shoppers have not seen lower prices.'], q: ['Kami harap kadar ini kekal.', 'We hope the rate holds.'], c: ['Kaunter tukaran wang di ibu kota.', 'A currency counter in the capital.'] },
    duta: { s: 10, g: 'parlimen', isi: 1, j: ['Diplomasi', 'Diplomacy'], n: ['Malaysia dan jiran sepakati rondaan bersama', 'Malaysia and neighbours agree joint patrols'], p: ['Hubungan serantau kukuh', 'Regional ties hold firm'], k: ['Rondaan bersama: nelayan mahu bukti', 'Joint patrols: fishermen want proof'],
      f: ['Negara jiran bersetuju meningkatkan rondaan maritim.', 'Neighbouring countries agreed to step up maritime patrols.'], tp: ['Laluan perdagangan dijangka lebih selamat.', 'Trade routes should be safer.'], tk: ['Nelayan berkata pencerobohan masih berlaku.', 'Fishermen say intrusions still happen.'], q: ['Laut ini punca rezeki kami.', 'This sea is our livelihood.'], c: ['Kapal ronda di Selat Melaka.', 'Patrol vessels in the Strait of Malacca.'] },
    lrt: { s: 10, g: 'projek', isi: 1, j: ['Negara', 'Nation'], n: ['Laluan rel baharu dibuka', 'New rail line opens'], p: ['Rel baharu pendekkan perjalanan', 'New rail line cuts travel time'], k: ['Rel baharu: tambang masih mahal', 'New rail line: fares still high'],
      f: ['Laluan rel sepanjang 40 kilometer mula beroperasi.', 'A 40-kilometre rail line has begun service.'], tp: ['Ribuan penumpang mencuba pada hari pertama.', 'Thousands tried it on day one.'], tk: ['Tempat letak kereta di stesen tidak mencukupi.', 'Station parking is not enough.'], q: ['Saya jimat sejam setiap hari.', 'I save an hour every day.'], c: ['Penumpang di stesen baharu.', 'Passengers at a new station.'] },
    pelancong: { s: 10, g: 'menang', isi: 1, j: ['Ekonomi', 'Economy'], n: ['Ketibaan pelancong cecah rekod', 'Tourist arrivals hit a record'], p: ['Dunia jatuh hati pada Malaysia', 'The world falls for Malaysia'], k: ['Pelancong ramai, tandas awam tak cukup', 'Plenty of tourists, too few public toilets'],
      f: ['Bilangan pelancong suku ini tertinggi dalam sepuluh tahun.', 'This quarter\'s arrivals are the highest in ten years.'], tp: ['Hotel dan peniaga kecil meraih manfaat.', 'Hotels and small traders benefit.'], tk: ['Kemudahan awam dikatakan tidak terurus.', 'Public facilities are said to be neglected.'], q: ['Gerai saya sibuk sampai malam.', 'My stall is busy until night.'], c: ['Pelancong di pusat bandar raya.', 'Tourists in the city centre.'] },
    sukan: { s: 10, g: 'menang', isi: 1, j: ['Negara', 'Nation'], n: ['Atlet negara bawa pulang emas', 'National athletes bring home gold'], p: ['Emas! Seluruh negara berbangga', 'Gold! The whole nation is proud'], k: ['Emas dimenangi, elaun atlet masih rendah', 'Gold won, athletes\' pay still low'],
      f: ['Kontinjen negara memenangi tiga pingat emas di temasya serantau.', 'The national team won three golds at a regional games.'], tp: ['Kementerian berjanji menambah peruntukan latihan.', 'The ministry promised more training funds.'], tk: ['Bekas atlet mahu kebajikan diutamakan.', 'Former athletes want welfare put first.'], q: ['Kemenangan ini untuk semua rakyat Malaysia.', 'This win is for all Malaysians.'], c: ['Penyokong menyambut atlet di lapangan terbang.', 'Fans greet the athletes at the airport.'] },
    banjir_n: { s: 10, g: 'kalah', isi: 1, j: ['Negara', 'Nation'], n: ['Pusat pemindahan bersedia hadapi tengkujuh', 'Relief centres ready for the monsoon'], p: ['Persediaan tengkujuh lebih awal', 'Earlier monsoon preparations'], k: ['Tengkujuh tiba, longkang belum dibersihkan', 'Monsoon arrives, drains still blocked'],
      f: ['Agensi bencana membuka bilik gerakan di beberapa negeri.', 'Disaster agencies opened control rooms in several states.'], tp: ['Bot dan bekalan makanan sudah diagihkan.', 'Boats and food have been distributed.'], tk: ['Penduduk kawasan rendah masih bimbang.', 'Residents of low-lying areas remain worried.'], q: ['Kami sudah kemas barang penting.', 'We have packed our important things.'], c: ['Sukarelawan menyusun bekalan bantuan.', 'Volunteers sort relief supplies.'] },
    ai: { s: 10, g: 'biasa', isi: 1, j: ['Negara', 'Nation'], n: ['Kelas kecerdasan buatan dibuka di sekolah', 'AI classes open in schools'], p: ['Murid Malaysia sedia hadapi masa depan', 'Malaysian pupils ready for the future'], k: ['Kelas AI bermula, komputer pula tak cukup', 'AI classes begin, but computers are short'],
      f: ['Lima ratus sekolah memulakan kelas kecerdasan buatan.', 'Five hundred schools started AI classes.'], tp: ['Guru menerima latihan khas.', 'Teachers received special training.'], tk: ['Sekolah luar bandar masih menunggu peralatan.', 'Rural schools are still waiting for equipment.'], q: ['Anak saya kini mengajar saya.', 'Now my child teaches me.'], c: ['Murid mencuba perisian baharu.', 'Pupils try new software.'] }
  };
  var LAIN = [                                                                          // berita ringkas pengisi: [BM, EN]
    ['Pasukan bola sepak {w} menang 2-1 di tempat sendiri.', 'The {w} football team won 2-1 at home.'], ['Hujan lebat dijangka di beberapa kawasan {w}.', 'Heavy rain is expected in parts of {w}.'],
    ['Pesta buku {w} menarik ramai pengunjung.', 'The {w} book fair drew a big crowd.'], ['Pasar tani {k} menambah tapak niaga.', 'The {k} farmers\' market added new stalls.'],
    ['Perpustakaan di {k} dibuka semula.', 'The library in {k} has reopened.'], ['Gotong-royong di {k} disertai penduduk pelbagai umur.', 'Residents of all ages joined a clean-up in {k}.'],
    ['Harga durian turun di {w} apabila musim tiba.', 'Durian prices fall in {w} as the season arrives.'], ['Muzium {w} mempamerkan foto lama.', 'The {w} museum is showing old photographs.'], ['Larian amal di {k} mengumpul dana hospital.', 'A charity run in {k} raised hospital funds.'],
    ['Jeti {w} dinaik taraf menjelang musim cuti.', 'The {w} jetty is upgraded ahead of the holidays.'], ['Kucing jalanan di {k} mendapat rumah baharu.', 'Stray cats in {k} find new homes.'], ['Pesta makanan {w} memecahkan rekod pengunjung.', 'The {w} food festival broke its visitor record.'],
    ['Pelajar {w} menang pertandingan robotik.', 'Students from {w} won a robotics contest.'], ['Laluan basikal baharu dicadangkan di {k}.', 'A new cycling route is proposed in {k}.']
  ];
  var PETA_BULAN = [['Januari', 'January'], ['Februari', 'February'], ['Mac', 'March'], ['April', 'April'], ['Mei', 'May'], ['Jun', 'June'], ['Julai', 'July'], ['Ogos', 'August'], ['September', 'September'], ['Oktober', 'October'], ['November', 'November'], ['Disember', 'December']];
  var HUKUM = { 'Amaran': 'a warning', 'Gantung hak keahlian': 'membership suspended', 'Dilarang bertanding': 'barred from contesting', 'Dipecat daripada parti': 'expelled from the party' };

  /** Nama pendek untuk tajuk: tanpa gelaran dan nama bapa. */
  function pendek(n) {
    var s = String(n || '').trim(), s0 = s, i; for (i = 0; i < 4; i++) { s = s.replace(/^(YB|YAB|Tun|Toh Puan|Tan Sri|Puan Sri|Pehin Sri|Datuk Patinggi|Datuk Amar|Dato Sri|Tuan Guru|Datin Paduka|Datuk Seri|Dato' Sri|Dato' Seri|Dato' Paduka|Datuk|Dato'|Datin|Haji|Hajah|Dr\.?|Ir\.?|Ts\.?|Ar\.|Sr\.|Gs\.|TPr\.|Prof\.?|Ustaz|Ustazah)\s+/i, ''); }
    s = s.split(/\s+(?:bin|binti|bt\.?|b\.|a\/l|a\/p|anak)\s+/i)[0].trim(); return s || s0;
  }
  /** v17.00 (baris 355): gelaran keturunan (Tengku, Tunku, Raja ...) kekal dalam akhbar; gelaran kurniaan dan profesional tidak. */
  function namaAkhbar(p) { var K = modul('MyPolitikKerabat', 'kerabat.js'), g = K && K.gelaranPemain ? K.gelaranPemain(p) : '', n = pendek(p.nama); return g && n.indexOf(g + ' ') !== 0 ? g + ' ' + n : n; }
  /** v16.83 (baris 321): pemain tidak berparti (mula Bebas atau dipecat). */
  function bebasP(p) { return !!(p && (p.mulaBebas || (p.etika && p.etika.status === 'dipecat'))); }
  function pihakKerajaan(p) {
    var k = p.kerusiNasional; if (k && typeof k.kerajaan === 'boolean') { var B = modul('MyPolitikBebas', 'bebas.js'), sk = B && B.sikap ? B.sikap(p) : null; return sk ? sk === 'kerajaan' : k.kerajaan; }
    return !/^(PAS|BERSATU|PSM|BERJASA|WARISAN|PSB|PSENDIRI|BERSAMA|MUDA|PEJUANG|TGSOLO)$/.test((modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js') || { wakilKod: function (z) { return z.parti; } }).wakilKod(p) || 'UMNO');
  }
  function skorJawatan(x) { return /^Presiden/.test(x) ? 93 : /Timbalan Presiden|Naib Presiden/.test(x) ? 84 : /Perwakilan/.test(x) ? 41 : /Majlis|MKT|Pusat|Malaysia|Kebangsaan|Jawatankuasa Kerja/.test(x) ? 78 : /Negeri|Perhubungan/.test(x) ? 72 : /Cawangan|Ranting/.test(x) ? 48 : /Ketua/.test(x) ? 71 : 55; }

  /** Tafsir satu entri log kepada kejadian { k, d, s } atau null. */
  function tafsir(e, p) {
    var t = String(e.tindakan || ''), n = String(e.nama || ''), m, x;
    function hasil(k, d, s) { return { k: k, d: d || {}, s: s || K[k].s }; }
    function rekod(l, nama) { return (l || []).filter(function (r) { return r && r.tahun === p.tahun && r.bulan === p.bulan && /^(menang|kalah)$/.test(r.hasil) && (!nama || r.kerusi === nama); }); }
    if (t === 'pru_keputusan') {
      var r = rekod(p.pru && p.pru.sejarah), u = r.filter(function (z) { return z.hasil === 'menang'; }).sort(function (a, b) { return (b.jenis === 'PARLIMEN') - (a.jenis === 'PARLIMEN'); })[0] || r[0]; if (!u || !u.kerusi) { return null; }
      return hasil(u.hasil === 'menang' ? 'pru_menang' : 'pru_kalah', { x: u.kerusi, m: u.majoriti, u: u.anda });
    }
    if (t === 'prk_keputusan') { m = /^(MENANG|KALAH) PRK (.+)$/.exec(n); if (!m) { return null; } x = rekod(p.prk && p.prk.sejarah, m[2]).pop() || {}; return hasil(m[1] === 'MENANG' ? 'prk_menang' : 'prk_kalah', { x: m[2], m: x.majoriti, u: x.anda }); }
    if (t === 'prk_luar_keputusan') { m = /^PRK (.+): (menang|kalah)$/.exec(n); x = m && ((p.prkLuar && p.prkLuar.sejarah) || []).filter(function (z) { return z.kerusi === m[1]; }).pop(); return x ? hasil('prk_luar', { x: m[1], y: m[2] === 'menang' ? 'M' : 'K', r: x.calon === 'RAKAN' ? 1 : 0, u: x.undi }) : null; }
    if (/^(lobi_jaya|kabinet_senator|lantik_kanan|duta_lantik|tyt_lantik|krisis_pm|pm_kompromi|senat_lantik)$/.test(t) && (m = /^Dilantik(?: \(Senator\))?:? ([^:(]+)/.exec(n))) { x = m[1].trim(); return hasil('lantik', { x: x }, /^Perdana Menteri/.test(x) ? 97 : /Timbalan Perdana|Menteri Besar|Ketua Menteri|Premier|Yang di-Pertua/.test(x) ? 95 : 0); }
    if (t === 'rombakan' && (m = /digugurkan daripada (.+)$/.exec(n))) { return hasil('gugur', { x: m[1] }); }
    if (t === 'kabinet_lucut' && (m = /^Jawatan kerajaan dilucutkan: (.+)$/.exec(n))) { return hasil('gugur', { x: m[1] }); }
    if ((t === 'letak_kerajaan' || t === 'letak_kerusi' || t === 'letak_parti') && (m = /^Letak jawatan(?: parti)?:? (.+)$/.exec(n))) { return hasil('letak', { x: m[1] }, t === 'letak_parti' ? 70 : 0); }
    if (t === 'jemaah_umum') { m = /\(TPM: (.+)\)/.exec(n); return m ? hasil('jemaah', { x: m[1] }) : null; }
    if (t === 'exco_lantik') { m = /^Barisan EXCO (.*?) ?dilantik/.exec(n); return m && m[1] ? hasil('exco', { x: m[1] }) : null; }
    if (t === 'dewan_tp' || t === 'dun_tp' || t === 'pembangkang_tp_undi') { return hasil(/tumbang/.test(n) ? 'tumbang' : 'selamat', {}, t === 'dun_tp' ? (/tumbang/.test(n) ? 94 : 76) : 0); }
    if (t === 'pru_isytihar') { return hasil('pru_isytihar'); }
    if ((t === 'pru_calon' || t === 'pru_bebas' || t === 'prk_calon') && (m = /(?:Dicalonkan(?: serentak)?:?|Calon Bebas(?: PRK)?:?)(?: PRK)? ([^(+]+)/.exec(n))) { return hasil('calon', { x: m[1].trim() }); }
    if (t === 'lompat_parti' && (m = /: (\S+) → (\S+)/.exec(n))) { return hasil('lompat', { x: m[2], y: m[1] }); }
    if (/^ps_(mohon|lulus|tolak|lancar)$/.test(t) && (m = /(?:mendaftarkan|meluluskan|permohonan|Melancarkan) ([^(]+?)(?: \(\w+\))?$/.exec(n))) { return hasil(t, { x: m[1] }); }   // v16.11
    if (t === 'ps_gs_tubuh' && (m = /^(.+) ditubuhkan$/.exec(n))) { return hasil(t, { x: m[1] }); }   // v16.14
    if (t === 'ps_gs_bubar' && (m = /^(.+) dibubarkan$/.exec(n))) { return hasil(t, { x: m[1] }); }
    if (t === 'ps_gs_pecah' && (m = /^(\S+) keluar daripada (.+)$/.exec(n))) { return hasil(t, { x: m[1], y: m[2] }); }
    if (t === 'ps_gab_masuk' && (m = /^(\S+) menyertai (.+)$/.exec(n))) { return hasil(t, { x: m[1], y: m[2] }); }   // v16.13
    if (t === 'ps_gab_keluar' && (m = /^(\S+) keluar daripada (.+)$/.exec(n))) { return hasil(t, { x: m[1], y: m[2] }); }
    if ((t === 'ps_gab_tolak' || t === 'ps_gab_singkir') && (m = /^(.+) (?:menolak|menyingkirkan) (\S+)$/.exec(n))) { return hasil(t === 'ps_gab_tolak' ? t : 'ps_gab_keluar', { x: m[2], y: m[1] }); }
    if (t === 'disiplin' && (m = /^(Amaran|Gantung hak keahlian|Dilarang bertanding|Dipecat daripada parti):/.exec(n))) { return hasil('disiplin', { x: m[1] }, /Dipecat/.test(m[1]) ? 92 : m[1] === 'Amaran' ? 62 : 0); }
    if (/^pemilihan_/.test(t) && (m = /^(Menang|Kalah) (.+)$/.exec(n))) { return hasil(m[1] === 'Menang' ? 'parti_menang' : 'parti_kalah', { x: m[2] }, skorJawatan(m[2]) - (m[1] === 'Menang' ? 0 : 6)); }
    if (t === 'sprm_bela') { return hasil('sprm_kes'); } if (t === 'sprm_surat' || t === 'sprm_audit') { return hasil('sprm'); }
    if (t === 'tular_diam') { return hasil('tular_diam'); } if (t === 'tular_kontra' || t === 'tular_sidang') { return hasil('tular'); }
    if (t === 'gelaran') { m = /gelaran (?:negeri )?(.+?) (?:oleh|atas|\(fiksyen)/.exec(n); if (m && /dikurniakan/.test(n)) { return hasil('gelaran', { x: m[1], g: 1 }, /Tun|Tan Sri/.test(m[1]) ? 82 : 0); } m = /^Anugerah diterima: \S+ (.+?)\. Reputasi/.exec(n); return m ? hasil('gelaran', { x: m[1] }, 57) : null; }
    if (t === 'prestasi_siap') { m = /^Projek siap: (.+)$/.exec(n); return m ? hasil('projek', { x: m[1] }) : null; }
    if (t === 'kawasan_projek_siap') { m = /^Projek kawasan siap: (.+)$/.exec(n); x = ((p.projekKawasan && p.projekKawasan.siap) || []).slice(-1)[0]; return m ? hasil('projek', { x: m[1], w: x ? x.kerusi : '' }, 76) : null; }   // v16.50 (baris 163)
    if (t === 'tg_pindah' && (m = /^(\S+) menyertai (.+)$/.exec(n))) { return hasil('ps_gab_masuk', { x: m[1], y: m[2] }); }
    if (t === 'prestasi_cadang') { m = /^Projek diluluskan: (.+)$/.exec(n); return m ? hasil('projek_lulus', { x: m[1] }) : null; }
    if ((t === 'dewan_undi' || t === 'dun_undi') && (m = /^(Lulus|Gagal): (.+)$/.exec(n))) { return hasil(m[1] === 'Lulus' ? 'ruu_lulus' : 'ruu_gagal', { x: m[2] }); }
    if (t === 'mof_bajet' && (m = /^(Bajet \d+)/.exec(n))) { return hasil('bajet', { x: m[1] }); }
    if (t === 'krisis_peta' && (m = /^(Mengabaikan|Menyelesaikan) (.+) di (.+)$/.exec(n))) { return hasil(m[1] === 'Mengabaikan' ? 'krisis_abai' : 'krisis', { x: m[2], y: m[3] }); }
    if ((t === 'krisis_neg_mula' || t === 'krisis_neg_tamat') && (m = /^Krisis (?:bermula|tamat): ([^|]+?)(?: \| (.+))?$/.exec(n))) { return hasil(t === 'krisis_neg_mula' ? 'krisis_neg' : 'krisis_neg_t', { x: m[1] }); }   // v16.33
    if (t === 'isu_semasa' && (m = /^Isu Semasa: (.+) \([^()]*\)$/.exec(n))) { return hasil('isu', { x: m[1] }); }
    if (t === 'legasi_pm') {                                             // v16.54 (baris 176)
      if ((m = /^Lawatan rasmi PM: (.+)$/.exec(n))) { return hasil('pm_lawat', { x: m[1] }); } if ((m = /^Sidang Kemuncak ASEAN: (.+?) \(/.exec(n))) { return hasil('pm_asean', { x: m[1] }); } if (/^Sidang OIC/.test(n)) { return hasil('pm_oic'); }
      if ((m = /^Projek negara dilancarkan: (.+)$/.exec(n))) { return hasil('mega_mula', { x: m[1] }); } if ((m = /^Projek negara siap: (.+)$/.exec(n))) { return hasil('mega_siap', { x: m[1] }); } return null;
    }
    if (t === 'kln_lawatan' && (m = /^Lawatan rasmi: (.+)$/.exec(n))) { return hasil('kln_lawat', { x: m[1] }); } if (t === 'kln_fta' && (m = /: (.+)$/.exec(n))) { return hasil('fta', { x: m[1] }); }
    if (t === 'pm_dasar' && (m = /^Dasar mega: (.+)$/.exec(n))) { return hasil('dasar', { x: m[1] }); }
    if (t === 'media_sidang') { return hasil('sidang'); }
    if ((t === 'kawasan_selesai' || t === 'kawasan_dana') && (m = /: (.+)$/.exec(n))) { return hasil('keluhan', { x: m[1] }); }
    if (t === 'kawasan_aktiviti' && (m = /: (.+)$/.exec(n))) { return hasil('aktiviti', { x: m[1] }); }
    return null;
  }
  /** Edisi bagi bulan semasa p (dipanggil sebelum bulan bertukar). Tidak menyimpan. */
  function susun(p) {
    if (!p || p.tamat || !p.nama) { return null; }
    var Sv = S(), rng = Sv.rngBerbenih(String(p.id || p.nama) + '|berita|' + p.tahun + '|' + p.bulan), L = [], ada = {};
    (p.log || []).filter(function (e) { return e && Number(e.tahun) === Number(p.tahun) && Number(e.bulan) === Number(p.bulan); }).forEach(function (e, i) {
      var x = null; try { x = tafsir(e, p); } catch (er) { x = null; } if (!x) { return; }
      var kunci = x.k.replace(/_diam$/, '') + '|' + (/^(aktiviti|keluhan|sidang|sprm|calon)$/.test(x.k) ? '' : x.d.x || ''); if (ada[kunci]) { return; } ada[kunci] = 1; x.i = i; L.push(x);
    });
    if (L.some(function (x) { return /^pru_(menang|kalah)$/.test(x.k); })) {
      L = L.filter(function (x) { return x.k !== 'calon' && x.k !== 'pru_isytihar'; }); var kn = p.kerusiNasional;
      if (kn && kn.tahun === p.tahun && kn.bulan === p.bulan && (p.pru.sejarah || []).some(function (r) { return r.tahun === p.tahun && r.bulan === p.bulan && r.jenis === 'PARLIMEN'; })) { L.push({ k: 'nasional', d: { x: kn.parti + (kn.rakan || 0), y: kn.kerajaan ? 1 : 0, z: bebasP(p) ? 'BN' : undefined }, s: 98 }); }
    }
    L.sort(function (a, b) { return b.s - a.s || (a.i || 0) - (b.i || 0); });
    var isi = Object.keys(K).filter(function (k) { return K[k].isi && !(k === 'sawah' && /Kuala Lumpur|Putrajaya|Labuan|Pinang|Selangor/.test(p.negeri || '')); }), mula = (p.tahun * 12 + p.bulan) * 5 % isi.length, n = 0, lain = Math.floor(rng() * LAIN.length);
    function pengisi() { return { k: isi[(mula + n++) % isi.length], d: {}, s: 10 }; }
    var utama = L.filter(function (x) { return x.k !== 'nasional'; })[0] || pengisi(), baki = L.filter(function (x) { return x !== utama; }), samping = baki.slice(0, CONFIG.SAMPING); while (samping.length < CONFIG.SAMPING) { samping.push(pengisi()); }
    var ringkas = baki.slice(CONFIG.SAMPING, CONFIG.SAMPING + CONFIG.RINGKAS); for (var q = 0; ringkas.length < 2; q++) { ringkas.push({ k: 'lain', d: { n: (lain + q * 3) % LAIN.length } }); }
    function bersih(x) { return { k: x.k, d: x.d }; }
    var A = modul('MyPolitikAvatar', 'avatar.js');
    return { t: p.tahun, b: p.bulan, kj: pihakKerajaan(p), nama: namaAkhbar(p), tempat: p.bahagian || p.dun || p.negeri || 'Malaysia', negeri: p.negeri || 'Malaysia', parti: bebasP(p) ? 'Bebas' : p.parti === 'PSENDIRI' && p.partiSendiri ? p.partiSendiri.sk : p.parti || 'UMNO', skor: utama.s,
      av: { kod: A && A.untuk ? A.untuk(p).kod : p.avatar || 'pemuda', jantina: p.demografik && p.demografik.jantina, rasmi: A && A.rasmiDari ? A.rasmiDari(p) : null }, u: bersih(utama), s: samping.map(bersih), r: ringkas.map(bersih) };
  }
  function getB(p) { var b = p && p.berita && typeof p.berita === 'object' ? p.berita : {}; return { edisi: Array.isArray(b.edisi) ? b.edisi : [], keratan: Array.isArray(b.keratan) ? b.keratan : [] }; }
  /** Simpan edisi (calendar.js, hujung majuBulan). */
  function terbit(ed) {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!ed || !p) { return { ok: false }; }
    var b = salin(getB(p)), lain = function (x) { return !(x.t === ed.t && x.b === ed.b); };
    b.edisi = [ed].concat(b.edisi.filter(lain)).slice(0, CONFIG.EDISI); if (ed.skor >= CONFIG.PENTING) { b.keratan = [ed].concat(b.keratan.filter(lain)).slice(0, CONFIG.KERATAN); }
    return Sv.applyEffects({}, { kiraTindakan: false, patch: { berita: b } });
  }

  /* ---------- teks ---------- */
  function istilah(s, en) { if (!en || !s) { return s; } var I = root.MyPolitikI18n, r = null; try { r = I && I.terjemah ? I.terjemah(String(s)) : null; } catch (e) { r = null; } return r || s; }
  function sisi(ed, akhbar) { return akhbar === 'suara' ? 'n' : (akhbar === 'warta') === !!ed.kj ? 'p' : 'k'; }
  function sudut(x, ed, akhbar) { return K[x.k] && (K[x.k].isi || /^(ruu_|tumbang|selamat|pru_isytihar|prk_luar)/.test(x.k)) ? (akhbar === 'suara' ? 'n' : akhbar === 'warta' ? 'p' : 'k') : sisi(ed, akhbar); }   // berita tentang kerajaan / kawasan: ikut akhbar, bukan pemain
  function isiTempat(s, x, ed, en) {
    var d = x.d || {}, v = { o: ed.nama, k: ed.tempat, w: d.w || ed.negeri, z: d.z || (x.k === 'nasional' && ed.parti === 'Bebas' ? 'BN' : ed.parti), m: d.m == null ? '0' : Number(d.m).toLocaleString('en'), u: d.u == null ? '0' : d.u, x: d.x == null ? '' : d.x, y: d.y == null ? '' : d.y };
    if (x.k === 'disiplin') { v.x = en ? HUKUM[d.x] || d.x : String(d.x).toLowerCase(); } else if (x.k === 'gelaran') { v.x = d.g ? (en ? 'the title ' : 'gelaran ') + d.x : istilah(d.x, en); }
    else if (x.k === 'prk_luar') { v.y = en ? (d.y === 'M' ? 'won' : 'lost') : (d.r ? 'rakan gabungan' : ed.parti) + (d.y === 'M' ? ' menang' : ' tewas'); }
    else if (/^(lantik|gugur|letak|parti_|projek|mega_|pm_|fta|kln_|dasar|ruu_|bajet|isu|keluhan|aktiviti|krisis)/.test(x.k)) { v.x = istilah(d.x, en); if (!en && /^(parti_|letak)/.test(x.k)) { var PTb = root.MyPolitikParti; if (PTb && PTb.ke) { v.x = PTb.ke(String(d.x)); } } }   // v16.73 (baris 260): Perhimpunan Agung UMNO -> nama perhimpunan parti pemain

    return s.replace(/\{(\w)\}/g, function (_, h) { return v[h]; });
  }
  /** { tajuk, isi, petikan, kapsyen, jenis, latar, pemain } bagi satu berita. */
  function teks(x, ed, akhbar, bahasa) {
    var en = bahasa === 'EN' ? 1 : 0, t = K[x.k], a = function (q) { return isiTempat(q[en], x, ed, en); };
    if (x.k === 'lain') { return { tajuk: '', isi: a(LAIN[x.d.n] || LAIN[0]), jenis: '' }; }
    if (x.k === 'nasional') { var g = !!x.d.y; return { jenis: en ? 'National' : 'Nasional', tajuk: a(g ? ['{z} dan rakan bentuk kerajaan', '{z} and partners form government'] : ['{z} dan rakan gagal capai majoriti', '{z} and partners miss majority']), isi: a(['Mereka memperoleh {x} daripada 222 kerusi. Majoriti mudah ialah 112.', 'They won {x} of 222 seats. A simple majority is 112.']) }; }
    if (!t) { return { tajuk: '', isi: '', jenis: '' }; }
    var s = sudut(x, ed, akhbar), F = x.k === 'pru_menang' && !x.d.m ? ['{o} ({z}) menang di {x} tanpa bertanding.', '{o} ({z}) won {x} unopposed.'] : t.f;
    return { jenis: t.j[en], latar: t.g, pemain: !t.isi && !t.bebas, tajuk: a(t[s]), fakta: a(F), isi: a(F) + (s === 'n' ? '' : ' ' + (x.k === 'pru_menang' && !x.d.m && s === 'k' ? '' : a(s === 'p' ? t.tp : t.tk))), petikan: a(t.q), kapsyen: a(t.c) };
  }
  function masa(ed, bahasa) { return PETA_BULAN[(ed.b || 1) - 1][bahasa === 'EN' ? 1 : 0] + ' ' + ed.t; }

  return { CONFIG: CONFIG, AKHBAR: AKHBAR, K: K, LAIN: LAIN, susun: susun, terbit: terbit, getB: getB, teks: teks, masa: masa, pendek: pendek, tafsir: tafsir };
});
/* js/berita-ui.js */
;/* ==========================================================================
   Nusa Politik — js/berita-ui.js   (v16.10)
   Akhbar bulanan (maklum balas baris 93, mockup v16-berita dipersetujui): kad dalam Tindakan › Utama, tetingkap akhbar (3 akhbar, bulan
   sebelumnya, keratan) dan "Simpan gambar" (PNG, dengan tanda "berita rekaan"). Logik dan teks: js/berita.js.
   Teks akhbar sudah dalam bahasa pilihan, jadi ditanda data-i18n-skip; hanya butang dan label melalui kamus biasa.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, B = W.MyPolitikBerita, S = W.MyPolitikSave; if (!B || !S) { return; }
  var KUNCI = 'nusa-berita-baca', st = { a: 'suara', id: null };
  var esc = W.NusaAsas.esc;
  var sk = W.NusaAsas.tetap;
  function bahasa() { var I = W.MyPolitikI18n; return I && I.getLanguage ? I.getLanguage() : 'BM'; }
  function toast(m, j) { if (W.NusaUI && W.NusaUI.toast) { W.NusaUI.toast(m, j); } }
  function kunci(e) { return e.t + '-' + e.b; }
  function dibaca(p, e) { try { return W.localStorage.getItem(KUNCI) === p.id + '|' + kunci(e); } catch (x) { return true; } }

  /* ---------- gambar ---------- */
  function orang(x, y, s, w) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + w + '"><circle cy="-34" r="13"/><path d="M-22 14c0-26 8-34 22-34s22 8 22 34z"/></g>'; }
  function ramai(y, s, w, n) { var h = ''; for (var i = 0; i < n; i++) { h += orang(400 / (n - 1) * i, y + (i % 3) * 5, s, w); } return h; }
  function penduduk(x, w, tudung, kulit) { return '<g transform="translate(' + x + ' 212)" stroke="#111" stroke-width="3" stroke-linejoin="round"><path d="M-44 0c0-46 14-60 44-60s44 14 44 60z" fill="' + w + '"/>' + (tudung ? '<path d="M-30-50c-6-52 6-74 30-74s36 22 30 74c-12 14-48 14-60 0z" fill="' + tudung + '"/><ellipse cy="-86" rx="17" ry="21" fill="' + kulit + '" stroke-width="2"/>' : '<path d="M-9-70h18v16h-18z" fill="' + kulit + '" stroke="none"/><ellipse cy="-86" rx="21" ry="25" fill="' + kulit + '"/><path d="M-22-88c-3-26 8-34 22-34s25 8 22 34c-6-14-38-14-44 0z" fill="#1b1b22"/>') + '<g fill="#111" stroke="none"><circle cx="-7" cy="-86" r="2.4"/><circle cx="7" cy="-86" r="2.4"/></g><path d="M-6-75q6 4 12 0" fill="none" stroke-width="2.4"/></g>'; }
  var R = '<rect width="400" height="210" fill="', LATAR = {
    menang: function () { var s = '', i, q; for (i = 0; i < 12; i++) { q = i * Math.PI / 6; s += '<path d="M200 130L' + (200 + 420 * Math.cos(q)).toFixed(0) + ' ' + (130 + 420 * Math.sin(q)).toFixed(0) + 'L' + (200 + 420 * Math.cos(q + 0.26)).toFixed(0) + ' ' + (130 + 420 * Math.sin(q + 0.26)).toFixed(0) + 'z"/>'; }
      return R + '#C8102E"/><g fill="#D93049">' + s + '</g>' + [[40, 40], [90, 85], [330, 35], [356, 90], [292, 88], [62, 120]].map(function (z, k) { return '<path d="M' + z[0] + ' ' + z[1] + 'v62" stroke="#111" stroke-width="4"/><path d="M' + z[0] + ' ' + z[1] + 'h36l-8 11 8 11h-36z" fill="' + (k % 2 ? '#fff' : '#FFE45C') + '" stroke="#111" stroke-width="2.5"/>'; }).join('') + ramai(196, 1.05, '#7E0A1E', 9); },
    kalah: function () { return R + '#8793A8"/><path d="M0 150h400v60H0z" fill="#5B667A"/>' + [[50, 60, 14], [330, 52, -12]].map(function (z) { return '<g transform="translate(' + z[0] + ' ' + z[1] + ') rotate(' + z[2] + ')"><path d="M0 0v100" stroke="#111" stroke-width="5"/><path d="M0 0c14 10 22 26 20 46l-20-8z" fill="#fff" stroke="#111" stroke-width="3"/></g>'; }).join('') + ramai(202, 0.85, '#465064', 7); },
    skandal: function () { return R + '#2B2B36"/><path d="M0 0L150 210H0zM400 0L250 210H400z" fill="#373745"/>' + [[52, 54, -9], [300, 44, 8], [318, 122, -6], [26, 132, 7]].map(function (z) { return '<g transform="translate(' + z[0] + ' ' + z[1] + ') rotate(' + z[2] + ')"><rect width="66" height="50" rx="4" fill="#fff" stroke="#111" stroke-width="3"/><path d="M9 14h48M9 24h40M9 34h30" stroke="#8b8b99" stroke-width="4"/></g>'; }).join(''); },
    prk: function () { return R + '#7FB8E6"/><path d="M0 130q60-46 130-12t140-18 130 14v96H0z" fill="#3C8A56"/><path d="M160 210l28-74h24l28 74z" fill="#666"/><path d="M200 140v12M200 164v14M200 190v20" stroke="#FFE45C" stroke-width="4"/>' + [[70, 112], [330, 108]].map(function (z) { return '<path d="M' + (z[0] - 26) + ' ' + (z[1] + 42) + 'v-32h56v32z" fill="#FBF7EC" stroke="#111" stroke-width="3"/><path d="M' + (z[0] - 34) + ' ' + (z[1] + 12) + 'l36-24 36 24z" fill="#C8102E" stroke="#111" stroke-width="3"/>'; }).join('') + ramai(204, 0.8, '#1E4D31', 7); },
    parlimen: function () { return R + '#BFDDF2"/><path d="M0 160h400v50H0z" fill="#4C8B5A"/><g stroke="#111" stroke-width="3" stroke-linejoin="round"><path d="M40 160V96h320v64z" fill="#FBF7EC"/><path d="M30 96h340l-26-24H56z" fill="#C8102E"/><path d="M170 72l30-40 30 40z" fill="#FFE45C"/><path d="M70 108v52M100 108v52M130 108v52M270 108v52M300 108v52M330 108v52" stroke-width="7" stroke="#8D99AE"/></g>'; },
    istana: function () { return R + '#7A1024"/><path d="M0 0h70q-6 110-44 210H0zM400 0h-70q6 110 44 210h26z" fill="#A3162F"/><path d="M0 176h400v34H0z" fill="#E0A100"/>' + [[110, 50], [290, 50], [84, 108], [316, 108]].map(function (z) { return '<path transform="translate(' + z[0] + ' ' + z[1] + ')" d="M0-20l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="#FFE45C" stroke="#111" stroke-width="2.5"/>'; }).join(''); },
    projek: function () { return R + '#FFD98A"/><path d="M0 170h400v40H0z" fill="#8A6A45"/><g stroke="#111" stroke-width="3" stroke-linejoin="round"><path d="M36 170V70h62v100zM300 170V44h68v126z" fill="#8D99AE"/><path d="M50 86h14M74 86h12M50 110h14M74 110h12M50 134h14M74 134h12M316 62h14M342 62h12M316 88h14M342 88h12M316 114h14M342 114h12M316 140h14M342 140h12" stroke-width="8" stroke="#FFE45C"/><path d="M128 170V24M118 34h150M128 24l-20 20M250 34v34" fill="none" stroke="#C8102E" stroke-width="7"/><path d="M238 68h24v18h-24z" fill="#FFE45C"/></g>'; },
    biasa: function () { return R + '#F3D67A"/><rect y="150" width="400" height="60" fill="#9C6B3C"/><rect x="34" y="20" width="332" height="50" fill="#0F6B55" stroke="#111" stroke-width="3"/><path d="M60 39h210M60 53h140" stroke="#fff" stroke-width="7"/>' + ramai(178, 0.8, '#5E3C1C', 9); }
  };
  function latar(g) { return (LATAR[g] || LATAR.biasa)(); }
  function avatar(ed) {                                                              // SVG avatar pemain tanpa bulatan latar
    var A = W.MyPolitikAvatar, k = ed.av.kod; if (!A) { return ''; } if (k === 'veteran' && ed.av.jantina === 'Perempuan') { k = 'veteran_p'; } else if (!A.adaKod(k)) { k = 'pemuda'; }
    return A.svg(k, { parti: ed.parti, rasmi: ed.av.rasmi }).replace(/<circle cx="48" cy="48" r="48" fill="url\(#[^)]+\)"\/>/, '');
  }
  function gambar(x, ed, kecil) {
    var w = !x.pemain && !kecil ? penduduk(112, '#2A7F9E', '#C8102E', '#D9A066') + penduduk(290, '#3C8A56', '', '#B97A4B') + penduduk(200, '#FBF7EC', '', '#E3B382') : '';
    return '<svg class="br-l" viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + latar(x.latar) + w + '</svg>' + (x.pemain && !kecil ? '<div class="br-av" aria-hidden="true">' + avatar(ed) + '</div>' : '');
  }

  /* ---------- kad dan tetingkap ---------- */
  function kad(p) {
    try {
      var e = B.getB(p).edisi[0]; if (!e) { return ''; } var L = bahasa(), x = B.teks(e.u, e, 'suara', L);
      return '<section class="card br-kad" aria-labelledby="br-tajuk"><h2 class="card__title" id="br-tajuk" style="margin:0 0 8px">🗞️ <span>Berita</span> ' + sk(B.masa(e, L)) + (dibaca(p, e) ? '' : ' <span class="br-baru">Baharu</span>') + '</h2><button type="button" class="br-tz" data-br="buka"><span class="br-kc">' + gambar(x, e, true) + '</span><span><b data-i18n-skip data-jenama-skip>' + esc(x.tajuk) + '</b><small>Suara Nusa dan 2 akhbar lain</small></span></button><button type="button" class="btn btn--sm btn--block" data-br="buka">Baca akhbar</button></section>';
    } catch (er) { return ''; }
  }
  function semua(p) { var b = B.getB(p), h = b.edisi.slice(), ada = {}; h.forEach(function (e) { ada[kunci(e)] = 1; }); b.keratan.forEach(function (e) { if (!ada[kunci(e)]) { h.push(e); } }); return h; }
  function akhbar(e, L) {
    var x = B.teks(e.u, e, st.a, L), T = function (y) { return B.teks(y, e, st.a, L); }, en = L === 'EN', nm = B.AKHBAR[st.a].nama;
    return '<article class="br-pp br-pp--' + st.a + '" data-i18n-skip data-jenama-skip lang="' + (en ? 'en' : 'ms') + '" aria-label="' + esc(nm + ', ' + B.masa(e, L)) + '"><div class="br-mh"><b>' + esc(nm) + '</b><div><span>' + esc(B.masa(e, L)) + '</span><span>' + (st.a === 'lensa' ? (en ? 'Online portal' : 'Portal dalam talian') : 'RM 1.50') + '</span></div></div>' +
      '<h3 class="br-hd">' + esc(x.tajuk) + '</h3><div class="br-ft">' + gambar(x, e) + '</div><p class="br-cap">' + esc(x.kapsyen) + '</p><p class="br-ld"><b>' + esc(e.tempat) + '.</b> ' + esc(x.isi) + '</p><p class="br-pt">“' + esc(x.petikan) + '”</p>' +
      '<div class="br-kl">' + e.s.map(function (y) { var q = T(y); return '<div><span>' + esc(q.jenis) + '</span><h4>' + esc(q.tajuk) + '</h4><p>' + esc(q.fakta || q.isi) + '</p></div>'; }).join('') + '</div><div class="br-rk"><h4>' + (en ? 'In brief' : 'Berita ringkas') + '</h4><ul>' + e.r.map(function (y) { var q = T(y); return '<li>' + esc(q.fakta || q.isi) + '</li>'; }).join('') + '</ul></div></article>';
  }
  function isi(p) {
    var L = bahasa(), l = semua(p), b = B.getB(p), i = Math.max(0, l.map(kunci).indexOf(st.id)), e = l[i]; if (!e) { return ''; } st.id = kunci(e);
    var ke = b.edisi.map(kunci).indexOf(st.id), lama = b.edisi[ke + 1];
    return '<p class="note">Kejadian sama, sudut berbeza.</p><div class="br-seg" role="group" aria-label="Pilih akhbar">' + Object.keys(B.AKHBAR).map(function (k) { var a = B.AKHBAR[k]; return '<button type="button" data-br="a:' + k + '" aria-pressed="' + (k === st.a) + '" data-i18n-skip data-jenama-skip><b>' + a.nama + '</b><span>' + a.gaya[L === 'EN' ? 1 : 0] + '</span></button>'; }).join('') + '</div>' + akhbar(e, L) +
      '<div class="br-bt">' + (ke >= 0 && lama ? '<button type="button" class="btn btn--sm btn--ghost" data-br="id:' + kunci(lama) + '">Bulan sebelumnya</button>' : ke !== 0 && b.edisi[0] ? '<button type="button" class="btn btn--sm btn--ghost" data-br="id:' + kunci(b.edisi[0]) + '">Bulan terkini</button>' : '') + '<button type="button" class="btn btn--sm btn--primary" data-br="png">Simpan gambar</button></div>' +
      '<h3 class="br-kt">📚 <span>Keratan akhbar anda</span></h3>' + (b.keratan.length ? '<div class="br-sr">' + b.keratan.map(function (k) { var x = B.teks(k.u, k, 'suara', L); return '<button type="button" data-br="id:' + kunci(k) + '"' + (kunci(k) === st.id ? ' aria-current="true"' : '') + ' data-i18n-skip data-jenama-skip><span>' + esc(B.masa(k, L)) + '</span><b>' + esc(x.tajuk) + '</b><small>' + esc(x.jenis) + '</small></button>'; }).join('') + '</div>' : '<p class="note">Muka depan penting dalam kerjaya anda akan disimpan di sini.</p>') +
      '<p class="note br-nota">Berita rekaan daripada kejadian dalam permainan. Tiada kesan pada undi atau IP.</p>';
  }
  function segar(fokus) { var k = D.querySelector('[data-br-kad]'), p = S.loadPlayer(); if (!k || !p) { return; } k.innerHTML = isi(p); var f = fokus && k.querySelector(fokus); if (f) { f.focus({ preventScroll: true }); } }
  function buka() {
    var p = S.loadPlayer(), U = W.NusaUI, e = p && B.getB(p).edisi[0]; if (!e || !U || !U.modal) { return; } st.id = kunci(e);
    try { W.localStorage.setItem(KUNCI, p.id + '|' + kunci(e)); } catch (x) { /* abai */ }
    Array.prototype.forEach.call(D.querySelectorAll('.br-baru'), function (z) { z.remove(); });
    return U.modal({ tajuk: '🗞️ Akhbar', isi: '<div class="br" data-br-kad>' + isi(p) + '</div>' });
  }

  /* ---------- PNG ---------- */
  function muatImej(svg) { return new Promise(function (ok, gagal) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { gagal(new Error('imej')); }; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }); }
  async function lukisPNG(e, L) {
    var x = B.teks(e.u, e, st.a, L), en = L === 'EN', w = 1080, m = 64, lb = w - 2 * m, PJ = '"Plus Jakarta Sans", sans-serif', AN = 'Anton, Impact, sans-serif', c = D.createElement('canvas'), g;
    try { await Promise.all([D.fonts.load('40px Anton'), D.fonts.load('700 30px "Plus Jakarta Sans"'), D.fonts.load('400 30px "Plus Jakarta Sans"')]); } catch (er) { /* fon lalai */ }
    var imL = await muatImej('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 210" width="952" height="500">' + /<svg[^>]*>([\s\S]*?)<\/svg>/.exec(gambar(x, e))[1] + '</svg>'), av = x.pemain ? avatar(e) : '', imA = av ? await muatImej(av.replace(/width="\d+" height="\d+"/, 'width="520" height="520"')) : null;
    function lukis(sah) {
      var y = 0; function baris(t, f, lebar) { g.font = f; var k = String(t).split(/\s+/), l = [], s = ''; k.forEach(function (z) { var u = s ? s + ' ' + z : z; if (s && g.measureText(u).width > lebar) { l.push(s); s = z; } else { s = u; } }); if (s) { l.push(s); } return l; }
      function tulis(t, f, X, lebar, jarak, w0) { var l = baris(t, f, lebar); if (sah) { g.fillStyle = w0 || '#111'; g.textAlign = 'left'; l.forEach(function (z, i) { g.fillText(z, X, y + jarak * (i + 0.8)); }); } y += l.length * jarak; }
      var lensa = st.a === 'lensa'; if (sah) { g.fillStyle = '#FBF7EC'; g.fillRect(0, 0, w, c.height); if (lensa) { g.fillStyle = '#15151B'; g.fillRect(0, 0, w, 232); } }
      if (sah) { g.font = '124px ' + AN; g.textAlign = lensa ? 'left' : 'center'; g.fillStyle = lensa ? '#FFE45C' : st.a === 'warta' ? '#0B3B8C' : '#111'; g.fillText(B.AKHBAR[st.a].nama.toUpperCase(), lensa ? m : w / 2, 150); g.font = '700 28px ' + PJ; g.fillStyle = lensa ? '#fff' : '#111'; g.textAlign = 'left'; g.fillText(B.masa(e, L), m, 202); g.textAlign = 'right'; g.fillText(lensa ? (en ? 'Online portal' : 'Portal dalam talian') : 'RM 1.50', w - m, 202); if (!lensa) { g.fillRect(m, 218, lb, 4); g.fillRect(m, 227, lb, 4); } }
      y = 262; tulis(x.tajuk.toUpperCase(), '88px ' + AN, m, lb, 104); y += 22;
      if (sah) { g.save(); g.beginPath(); g.rect(m, y, lb, 500); g.clip(); g.drawImage(imL, m, y, lb, 500); if (imA) { g.drawImage(imA, w / 2 - 230, y + 104, 460, 460); } g.restore(); g.strokeStyle = '#111'; g.lineWidth = 6; g.strokeRect(m, y, lb, 500); } y += 516;
      tulis(x.kapsyen, '400 25px ' + PJ, m, lb, 34, '#333'); y += 18; tulis(e.tempat.toUpperCase() + '. ' + x.isi, '500 34px ' + PJ, m, lb, 48); y += 24;
      var y0 = y; tulis('“' + x.petikan + '”', '700 37px ' + PJ, m + 34, lb - 34, 50); if (sah) { g.fillStyle = '#C8102E'; g.fillRect(m, y0, 12, y - y0); } y += 30; if (sah) { g.fillStyle = '#111'; g.fillRect(m, y, lb, 6); } y += 30;
      var atas = y, bawah = y, kl = (lb - 60) / 2; e.s.forEach(function (z, i) { var q = B.teks(z, e, st.a, L), X = m + i * (kl + 60); y = atas; tulis(q.jenis, '800 25px ' + PJ, X, kl, 36, '#A60D25'); tulis(q.tajuk, '43px ' + AN, X, kl, 54); y += 8; tulis(q.fakta || q.isi, '400 28px ' + PJ, X, kl, 40); bawah = Math.max(bawah, y); }); y = bawah;
      if (sah) { g.fillStyle = '#111'; g.fillRect(w / 2 - 1.5, atas, 3, bawah - atas); } y += 44;
      if (sah) { g.fillStyle = '#FFE45C'; g.fillRect(0, y, w, 92); g.fillStyle = '#111'; g.font = '800 31px ' + PJ; g.textAlign = 'center'; g.fillText('Nusa Politik · ' + (en ? 'fictional news from a game' : 'berita rekaan daripada permainan'), w / 2, y + 57); } return y + 92;
    }
    c.width = w; c.height = 10; g = c.getContext('2d'); c.height = lukis(false); g = c.getContext('2d'); lukis(true); return c;
  }
  async function simpanPNG(btn) {
    var p = S.loadPlayer(), e = semua(p).filter(function (z) { return kunci(z) === st.id; })[0]; if (!e || btn.disabled) { return; } btn.disabled = true;
    try {
      var c = await lukisPNG(e, bahasa()), b = await new Promise(function (ok) { c.toBlob(ok, 'image/png'); }); if (!b) { throw new Error('png'); }
      var nama = 'nusa-politik-berita-' + e.t + '-' + e.b + '.png', u = URL.createObjectURL(b), a = D.createElement('a'); a.href = u; a.download = nama; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); toast('Gambar akhbar disimpan.', 'ok');
    } catch (er) { toast('Gambar tidak dapat disimpan pada peranti ini.', 'ralat'); }
    btn.disabled = false;
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-br]') : null; if (!b) { return; } var v = b.getAttribute('data-br'), a = v.indexOf(':') > 0 ? [v.slice(0, v.indexOf(':')), v.slice(v.indexOf(':') + 1)] : [v];
    if (a[0] === 'buka') { buka(); } else if (a[0] === 'a') { st.a = a[1]; segar('[data-br="' + v + '"]'); } else if (a[0] === 'id') { st.id = a[1]; segar('[data-br="a:' + st.a + '"]'); var k = D.querySelector('[data-br-kad]'); if (k) { k.scrollIntoView({ block: 'start' }); } } else if (a[0] === 'png') { simpanPNG(b); }
  });
  D.addEventListener('nusa:bahasa', function () { segar(); });
  W.NusaBeritaUI = { kad: kad, buka: buka, lukisPNG: lukisPNG, segar: segar };
})(window);
