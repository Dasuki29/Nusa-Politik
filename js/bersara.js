/* ==========================================================================
   Nusa Politik — js/bersara.js   (v17.20, maklum balas baris 383 dan 389, mockup v17-bersara dipersetujui)
   Kehidupan selepas bersara. Kerjaya politik sudah tamat (p.tamat), tetapi pemain terus hidup sebagai negarawan sehingga dia menyerahkan legasi atau meninggal dunia.
     - Satu giliran = 3 bulan. 3 tenaga setiap giliran. Tiada kempen, tiada Stres. Enjin politik lain tidak berjalan kerana p.tamat kekal.
     - Tindakan: keluarga, memoir (tiga bahagian), kesihatan, ceramah, kenalkan pewaris, dana pewaris.
     - Suara negarawan: parti kadangkala meminta nasihat. Pengaruh turun 1 setiap giliran.
     - Setiap Januari: risiko meninggal dunia ikut umur dan Kesihatan (js/hayat.js). Selepas itu, waris boleh menyambung seperti biasa (js/keluarga.js teruskan).
     - PRU berjalan di latar: jadual digerakkan lima tahun supaya waris bermula dalam penggal yang betul.
   State p.bersara = { mula, giliran, tenaga, buat:[], pengaruh, memoir:0-3, pewaris, acara, log:[], wafat:{tahun,umur}|null }
   ANDAIAN: semua angka ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikBersara = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function H() { return modul('MyPolitikHayat', 'hayat.js'); }
  function K() { return modul('MyPolitikKeluarga', 'keluarga.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(o) { return (o && o.rng) || Math.random; }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  var CONFIG = {
    UMUR: 55, BULAN: 3, TENAGA: 3, PAKSA: ['bersara_kesihatan', 'kesihatan_merosot'], SEBAB: ['bersara_sukarela', 'bersara_kesihatan', 'kesihatan_merosot', 'duta', 'senator', 'tyt'],
    TINDAKAN: { keluarga: { ikon: '👨‍👩‍👧', nama: 'Masa bersama keluarga', tenaga: 1, harmoni: 4 }, memoir: { ikon: '✍️', nama: 'Tulis memoir', tenaga: 2, maks: 3, royalti: 45000, pengaruh: 6 }, sihat: { ikon: '🩺', nama: 'Jaga kesihatan', tenaga: 1, kesihatan: 5 }, ceramah: { ikon: '🎙️', nama: 'Ceramah dan ulasan media', tenaga: 1, myr: 5000, pengaruh: 2 },
      kenal: { ikon: '🎓', nama: 'Kenalkan pewaris kepada akar umbi', tenaga: 1, minat: 8, didik: 10 }, dana: { ikon: '🏦', nama: 'Sediakan dana kempen pewaris', tenaga: 0, myr: 100000 } },
    ACARA_PELUANG: 0.4, SUSUT: 1, MATI: 0.7, TUA: 80, WARIS: { rep: 8, memoir: 2, akar: -3 }
  };
  /* Nasihat yang diminta: pilihan a, b, c dengan kesan { pengaruh, reputasi, kesihatan, pop, hub } */
  var ACARA = [
    { id: 'pecah', tajuk: 'Presiden meminta nasihat', isi: 'Parti anda berpecah dua sebelum pilihan raya.', p: [['🤝', 'Damaikan kedua-dua pihak', { pop: 3, pengaruh: -10 }], ['📣', 'Tegur secara terbuka', { reputasi: 3, hub: -8 }], ['🤐', 'Berdiam diri', { kesihatan: 2 }]] },
    { id: 'calon', tajuk: 'Rebutan calon', isi: 'Dua anak didik anda mahu kerusi lama anda.', p: [['🧑', 'Sokong yang muda', { pop: 1, pengaruh: -5 }], ['🧓', 'Sokong yang berpengalaman', { pengaruh: 2, reputasi: -1 }], ['🗳️', 'Biar akar umbi memilih', { reputasi: 2 }]] },
    { id: 'media', tajuk: 'Wartawan di pintu rumah', isi: 'Mereka mahu ulasan anda tentang skandal kerajaan.', p: [['🎤', 'Jawab dengan jujur', { reputasi: 3, hub: -5 }], ['📜', 'Beri kenyataan ringkas', { pengaruh: 2 }], ['🚪', 'Tutup pintu', { kesihatan: 1, pengaruh: -2 }]] },
    { id: 'anugerah', tajuk: 'Universiti mahu memberi penghormatan', isi: 'Anda dijemput menerima anugerah tokoh.', p: [['🎓', 'Terima dan berucap', { reputasi: 2, pengaruh: 4 }], ['🎁', 'Dermakan wang anugerah', { reputasi: 4 }], ['🙏', 'Tolak dengan sopan', { kesihatan: 2 }]] },
    { id: 'rakan', tajuk: 'Bekas musuh politik datang bertamu', isi: 'Dia mahu berdamai selepas bertahun-tahun.', p: [['☕', 'Minum bersama', { reputasi: 2, kesihatan: 2 }], ['📰', 'Bergambar untuk media', { pengaruh: 4 }], ['🙅', 'Tidak mahu berjumpa', { reputasi: -2 }]] },
    { id: 'banjir', tajuk: 'Banjir di kawasan lama anda', isi: 'Penduduk masih menghubungi anda dahulu.', p: [['🛶', 'Turun membantu', { reputasi: 4, kesihatan: -4 }], ['📞', 'Hubungi menteri', { pengaruh: -4, reputasi: 2 }], ['💸', 'Hantar bantuan RM 5,000', { myr: -5000, reputasi: 2 }]] }
  ];
  function ambil(p) { return p && p.bersara && typeof p.bersara === 'object' ? salin(p.bersara) : null; }
  function aktif(p) { return !!(p && p.tamat && p.bersara && !p.bersara.wafat); }
  function sihat(p) { return clamp(Number(p.kesihatan === undefined ? 100 : p.kesihatan), 0, 100); }
  function umur(p) { return H().umurSemasa(p) || 0; }
  function boleh(p) { return !!(p && p.tamat && !p.bersara && CONFIG.SEBAB.indexOf(p.tamat.sebab) >= 0 && (umur(p) >= CONFIG.UMUR || CONFIG.PAKSA.indexOf(p.tamat.sebab) >= 0)); }
  function pewaris(p) { var k = K().getK(p); return k.anak.filter(function (a) { return !a.meninggal; }).map(function (a) { return { id: a.id, nama: a.nama, j: a.j, umur: K().umurAnak(p, a), minat: a.minat, sedia: K().kesediaan(p, a), jawatan: a.lantik ? a.lantik.nama : '' }; }).sort(function (a, b) { return b.sedia - a.sedia; }); }
  function simpan(b, kes, patch, nama) { return S().applyEffects(kes || {}, { kiraTindakan: false, tanpaKesukaran: true, patch: Object.assign({ bersara: b }, patch || {}), log: nama ? { tindakan: 'bersara', nama: nama, peringkat: 'ahli' } : undefined }); }
  function mula() {
    var p = S().loadPlayer(); if (!boleh(p)) { return gagal('Pilihan tidak sah.'); } var t = p.tamat, pr = t.pilihanRaya || {}, kj = (pr.jawatanKerajaan || []).concat(pr.kabinetSemasa ? [pr.kabinetSemasa] : []), pg = 15 + Math.min(36, (Number(t.pangkatTertinggi) || 0) * 3) + (kj.indexOf('Perdana Menteri') >= 0 ? 30 : kj.length ? 15 : 0) + ((Number(p.reputasi) || 50) - 50) / 5;
    var pru = salin(PR().getPRU(p)); pru.status = null; pru.statusKedua = null; pru.aktif = null; var w = pewaris(p)[0];   // kerusi dilepaskan semasa bersara
    var b = { mula: idx(p), giliran: 1, tenaga: CONFIG.TENAGA, buat: [], pengaruh: Math.round(clamp(pg, 10, 90)), memoir: 0, pewaris: w ? w.id : null, acara: null, log: [], wafat: null }, h = simpan(b, {}, { pru: pru, kabinet: null, stress: 0 }, 'Kehidupan selepas bersara bermula'); return h.ok ? { ok: true, mesej: 'Selamat bersara. Setiap giliran ialah tiga bulan.' } : gagal(h);
  }
  function semak(p, id) {
    var b = ambil(p), T = CONFIG.TINDAKAN[id]; if (!aktif(p) || !T) { return 'Pilihan tidak sah.'; } if (b.buat.indexOf(id) >= 0) { return 'Sudah dibuat giliran ini.'; } if (b.tenaga < T.tenaga) { return 'Tenaga tidak mencukupi.'; }
    if (id === 'memoir' && b.memoir >= T.maks) { return 'Memoir sudah diterbitkan.'; } if ((id === 'kenal' || id === 'dana') && !pewaris(p).some(function (z) { return z.id === b.pewaris; })) { return 'Tiada anak untuk dibimbing.'; }
    if (id === 'keluarga' && !(K().getK(p).pasangan || K().getK(p).anak.length)) { return 'Tiada ahli keluarga.'; } return id === 'dana' && (Number(p.myr) || 0) < T.myr ? 'Dana tidak mencukupi.' : '';
  }
  function tindak(id) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return gagal(e); } var b = ambil(p), T = CONFIG.TINDAKAN[id], kes = {}, patch = {}, k, ms; b.tenaga -= T.tenaga; b.buat.push(id);
    if (id === 'keluarga') { k = K().getK(p); K().tambahH(k, T.harmoni); patch.keluarga = k; ms = 'Keharmonian +' + T.harmoni + '.'; }
    else if (id === 'memoir') { b.memoir++; ms = b.memoir < T.maks ? 'Memoir: bahagian ' + b.memoir + ' daripada ' + T.maks + ' siap.' : 'Memoir diterbitkan. Royalti RM ' + T.royalti.toLocaleString('en') + ', Pengaruh +' + T.pengaruh + '.'; if (b.memoir === T.maks) { kes.myr = T.royalti; b.pengaruh = clamp(b.pengaruh + T.pengaruh, 0, 100); } }
    else if (id === 'sihat') { patch.kesihatan = clamp(sihat(p) + T.kesihatan, 0, 100); ms = 'Kesihatan +' + T.kesihatan + '.'; }
    else if (id === 'ceramah') { kes.myr = T.myr; b.pengaruh = clamp(b.pengaruh + T.pengaruh, 0, 100); ms = 'Bayaran RM ' + T.myr.toLocaleString('en') + ', Pengaruh +' + T.pengaruh + '.'; }
    else if (id === 'kenal') { k = K().getK(p); k.anak.forEach(function (a) { if (a.id === b.pewaris) { a.minat = clamp((Number(a.minat) || 0) + T.minat, 0, 100); a.didik = clamp((Number(a.didik) || 0) + T.didik, 0, 100); } }); patch.keluarga = k; ms = 'Kesediaan pewaris naik.'; }
    else { k = K().getK(p); k.amanah = (Number(k.amanah) || 0) + T.myr; patch.keluarga = k; kes.myr = -T.myr; ms = 'RM ' + T.myr.toLocaleString('en') + ' disimpan untuk pewaris. Dia menerima semuanya.'; }
    var h = simpan(b, kes, patch, T.nama); return h.ok ? { ok: true, mesej: ms } : gagal(h);
  }
  function pilihPewaris(id) { var p = S().loadPlayer(), b = ambil(p); if (!aktif(p) || !pewaris(p).some(function (z) { return z.id === id; })) { return gagal('Pilihan tidak sah.'); } b.pewaris = id; var h = simpan(b); return h.ok ? { ok: true } : gagal(h); }
  function acara(p) { var b = p && p.bersara; return aktif(p) && b.acara ? ACARA.filter(function (z) { return z.id === b.acara; })[0] || null : null; }
  function jawab(i) {
    var p = S().loadPlayer(), a = acara(p), q = a && a.p[i]; if (!q) { return gagal('Pilihan tidak sah.'); } var b = ambil(p), e = q[2], kes = {}, patch = {}; b.acara = null; if (e.pengaruh) { b.pengaruh = clamp(b.pengaruh + e.pengaruh, 0, 100); } if (e.reputasi) { kes.reputasi = e.reputasi; } if (e.myr) { if ((Number(p.myr) || 0) < -e.myr) { return gagal('Dana tidak mencukupi.'); } kes.myr = e.myr; } if (e.kesihatan) { patch.kesihatan = clamp(sihat(p) + e.kesihatan, 0, 100); }
    if (e.pop) { var PP = modul('MyPolitikPopulariti', 'populariti.js'), y = PP ? PP.getPP(p) : null; if (y) { y.nilai = clamp(Math.round((y.nilai + e.pop) * 10) / 10, PP.CONFIG.MIN, PP.CONFIG.MAKS); patch.popParti = y; } } if (e.hub) { var pru = salin(PR().getPRU(p)); pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) + e.hub, 0, 100); patch.pru = pru; }
    var h = simpan(b, kes, patch, 'Suara negarawan: ' + a.tajuk); return h.ok ? { ok: true, mesej: kesanTeks(e).join(', ') + '.' } : gagal(h);
  }
  function kesanTeks(e) { var L = { pop: 'Populariti parti', pengaruh: 'Pengaruh', reputasi: 'Reputasi', kesihatan: 'Kesihatan', hub: 'Hubungan parti' }; return Object.keys(e).filter(function (k) { return L[k]; }).map(function (k) { return L[k] + ' ' + (e[k] > 0 ? '+' : '−') + Math.abs(e[k]); }); }
  /** Risiko meninggal dunia setahun (0-1). */
  function risiko(p) { var u = umur(p), PY = modul('MyPolitikPenyakit', 'penyakit.js'), s = sihat(p); return clamp(H().risikoTahunan(u) * CONFIG.MATI + (s < 50 ? (50 - s) / 50 * 0.1 : 0) + (PY ? PY.risiko(p) : 0), 0, 0.95); }
  /** Giliran seterusnya: tiga bulan. */
  function maju(o) {
    var p = S().loadPlayer(); if (!aktif(p)) { return gagal('Pilihan tidak sah.'); } var b = ambil(p), r = rng(o), t0 = parseInt(p.tahun, 10), i = idx(p) + CONFIG.BULAN, th = Math.floor((i - 1) / 12), bl = i - th * 12, patch = { tahun: th, bulan: bl }, kes = {}, berita = [], s = sihat(p), PN = modul('MyPolitikPencen', 'pencen.js'), pc = 0; if (b.acara) { return gagal('Jawab permintaan nasihat dahulu.'); }
    try { pc = PN.ringkasan(p).dibayar * CONFIG.BULAN; } catch (e) { pc = 0; } if (pc) { kes.myr = pc; } b.giliran++; b.buat = []; b.tenaga = s < 40 ? CONFIG.TENAGA - 1 : CONFIG.TENAGA; b.pengaruh = clamp(b.pengaruh - CONFIG.SUSUT, 0, 100); s = clamp(s - (umur(p) >= CONFIG.TUA ? 2 : 1), 0, 100); patch.kesihatan = s;
    var pru = salin(PR().getPRU(p)); if (i >= pru.tahunPRU * 12 + pru.bulanPRU) { while (i >= pru.tahunPRU * 12 + pru.bulanPRU) { pru.tahunPRU += 5; } pru.mulaIdx = i; pru.krisisSudah = false; patch.pru = pru; berita.push('🗳️ Pilihan raya umum berlalu tanpa anda. Parti anda mengekalkan kedudukannya.'); }
    var q = Object.assign({}, p, patch);
    if (th > t0) { var u = umur(q); if (u >= H().CONFIG.UMUR_MAKS || r() < risiko(q)) { b.wafat = { tahun: th, umur: u }; berita.push('🕊️ Anda meninggal dunia pada usia ' + u + ' tahun, dikelilingi keluarga.'); } }
    if (!b.wafat && r() < CONFIG.ACARA_PELUANG) { b.acara = ACARA[Math.floor(r() * ACARA.length)].id; }
    b.log = berita.map(function (m) { return { tahun: th, bulan: bl, m: m }; }).concat(b.log || []).slice(0, 8); var h = simpan(b, kes, patch, b.wafat ? 'Meninggal dunia selepas bersara' : ''); return h.ok ? { ok: true, wafat: !!b.wafat, berita: berita, pencen: pc } : gagal(h);
  }
  /** js/keluarga.js teruskan: bonus kepada waris daripada tempoh bersara. */
  function bonusWaris(p) { var b = ambil(p); return b ? { rep: Math.min(CONFIG.WARIS.rep, Math.round(b.pengaruh / 10)) + (b.memoir >= CONFIG.TINDAKAN.memoir.maks ? CONFIG.WARIS.memoir : 0), akar: CONFIG.WARIS.akar, hidup: !b.wafat } : null; }
  function keadaan(p) {
    if (!p || !p.bersara) { return null; } var b = ambil(p), a = acara(p);
    return { b: b, aktif: aktif(p), umur: b.wafat ? b.wafat.umur : umur(p), kesihatan: sihat(p), pengaruh: b.pengaruh, tenaga: b.tenaga, tahun: p.tahun, bulan: p.bulan, myr: Number(p.myr) || 0, risiko: Math.round(risiko(p) * 1000) / 10, tahunBersara: Math.floor((idx(p) - b.mula) / 12), pewaris: pewaris(p), acara: a ? { tajuk: a.tajuk, isi: a.isi, p: a.p.map(function (z) { return { ikon: z[0], nama: z[1], kesan: kesanTeks(z[2]) }; }) } : null,
      tindakan: Object.keys(CONFIG.TINDAKAN).map(function (id) { return Object.assign({ id: id, sebab: semak(p, id) }, CONFIG.TINDAKAN[id]); }), bonus: bonusWaris(p) };
  }
  return { CONFIG: CONFIG, ACARA: ACARA, boleh: boleh, aktif: aktif, mula: mula, tindak: tindak, semak: semak, pilihPewaris: pilihPewaris, acara: acara, jawab: jawab, maju: maju, risiko: risiko, bonusWaris: bonusWaris, keadaan: keadaan };
});
