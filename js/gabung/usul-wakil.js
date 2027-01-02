/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/usul-wakil.js */
;/* ==========================================================================
   Nusa Politik — js/usul-wakil.js   (v16.78, maklum balas baris 316)
   Usul wakil rakyat: mana-mana Ahli Parlimen atau ADUN (kerajaan, pembangkang atau Bebas) mengemukakan satu usul rakyat setiap sidang.
     - Dewan Rakyat bersidang bulan 3, 7 dan 10; DUN bulan 4, 9 dan 11. Tiga daripada sepuluh usul ditawarkan setiap sidang.
     - Kemukakan sendiri (1 AP) atau cari penyokong daripada parti lain dahulu (2 AP, peluang +15%).
     - Usul yang lulus tidak ditawarkan semula di dewan yang sama selama lima tahun.
   State: p.usulWakil = { sesi:{ RAKYAT|DUN: indeks bulan }, sej:[{ id, dewan, tahun, bulan, lulus }] }
   ANDAIAN: semua usul rekaan; peluang dan kesan ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikUsulWakil = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var CONFIG = {
    SESI: { RAKYAT: [3, 7, 10], DUN: [4, 9, 11] }, TAWAR: 3, ULANG: 60, KERAJAAN: 15, LAWAN: -10, REP: 0.3, MIN: 5, MAKS: 90,
    CARA: { sendiri: { ap: 1, tambah: 0 }, silang: { ap: 2, tambah: 15 } }, LULUS: { ip: 8, reputasi: 2, akar: 3 }, GAGAL: { ip: 2, akar: 1 }
  };
  var USUL = [
    { id: 'sekolah', ikon: '🏫', tajuk: 'Baiki sekolah daif di luar bandar', asas: 55 }, { id: 'banjir', ikon: '🌊', tajuk: 'Dana tetap untuk mangsa banjir', asas: 60 },
    { id: 'nelayan', ikon: '🎣', tajuk: 'Bantuan bahan api untuk nelayan dan petani', asas: 50 }, { id: 'klinik', ikon: '🏥', tajuk: 'Klinik dibuka hingga malam', asas: 45 },
    { id: 'rumah', ikon: '🏠', tajuk: 'Kuota rumah mampu milik untuk keluarga muda', asas: 45 }, { id: 'internet', ikon: '📶', tajuk: 'Internet percuma di perpustakaan desa', asas: 55 },
    { id: 'bas', ikon: '🚌', tajuk: 'Tambang bas percuma untuk pelajar dan warga emas', asas: 40 }, { id: 'sungai', ikon: '🏞️', tajuk: 'Denda lebih berat bagi pencemar sungai', asas: 50 },
    { id: 'taska', ikon: '🧒', tajuk: 'Taska di setiap bangunan kerajaan', asas: 45 }, { id: 'harta', ikon: '📋', tajuk: 'Semua wakil rakyat wajib isytihar harta', asas: 30 }
  ];
  function ambil(p) { var x = p && p.usulWakil && typeof p.usulWakil === 'object' ? salin(p.usulWakil) : {}; x.sesi = x.sesi || {}; x.sej = Array.isArray(x.sej) ? x.sej : []; return x; }
  function layak(p, dewan) { var P = PR(); return !!(p && !p.tamat && P && P.pegang && P.pegang(p, dewan === 'DUN' ? 'ADUN' : 'MP')); }
  function kerajaan(p, dewan) { var P = PR(), k = null; try { k = P.kerajaanSemasa(p, dewan === 'DUN' ? 'ADUN' : 'MP'); } catch (e) { k = null; } if (k === null || k === undefined) { var q = P.getPRU(p), s = [q.status, q.statusKedua].filter(function (z) { return z && z.jenis === (dewan === 'DUN' ? 'ADUN' : 'MP'); })[0]; k = !!(s && s.kerajaan); } return !!k; }
  function seterusnya(p, dewan) { var b = parseInt(p.bulan, 10), l = CONFIG.SESI[dewan]; return l.filter(function (z) { return z > b; })[0] || l[0]; }
  function tawaran(p, dewan) {
    var x = ambil(p), i = idx(p), l = USUL.filter(function (u) { return !x.sej.some(function (s) { return s.id === u.id && s.dewan === dewan && s.lulus && i - (s.tahun * 12 + s.bulan) < CONFIG.ULANG; }); }), r = S().rngBerbenih([p.id, 'usulWakil', dewan, i].join('|'));
    l = l.map(function (u) { return { u: u, k: r() }; }).sort(function (a, b) { return a.k - b.k; }).map(function (z) { return z.u; }); return l.slice(0, CONFIG.TAWAR);
  }
  function peluang(p, dewan, u, cara) { return Math.round(clamp(u.asas + (kerajaan(p, dewan) ? CONFIG.KERAJAAN : CONFIG.LAWAN) + ((Number(p.reputasi) || 50) - 50) * CONFIG.REP + (CONFIG.CARA[cara] || CONFIG.CARA.sendiri).tambah, CONFIG.MIN, CONFIG.MAKS)); }
  /** null = kad tidak dipaparkan. */
  function keadaan(p, dewan) {
    if (!layak(p, dewan)) { return null; } var x = ambil(p), q = PR().getPRU(p), buka = CONFIG.SESI[dewan].indexOf(parseInt(p.bulan, 10)) >= 0, sudah = x.sesi[dewan] === idx(p);
    return { dewan: dewan, buka: buka && !q.aktif, sudah: sudah, seterusnya: seterusnya(p, dewan), ap: Number(p.ap) || 0, sebab: q.aktif ? 'Pilihan raya sedang berjalan.' : !buka ? 'Dewan tidak bersidang bulan ini.' : sudah ? 'Satu usul sahaja setiap sidang.' : '',
      usul: tawaran(p, dewan).map(function (u) { return Object.assign({ peluang: peluang(p, dewan, u, 'sendiri'), silang: peluang(p, dewan, u, 'silang') }, u); }), sej: x.sej.filter(function (s) { return s.dewan === dewan; }).slice().reverse().map(function (s) { var u = USUL.filter(function (z) { return z.id === s.id; })[0]; return Object.assign({ tajuk: u ? u.tajuk : s.id }, s); }) };
  }
  function kemuka(dewan, id, cara, o) {
    var p = S().loadPlayer(), k = keadaan(p, dewan), C = CONFIG.CARA[cara]; if (!k) { return { ok: false, ralat: 'Hanya wakil rakyat boleh mengemukakan usul.' }; } if (k.sebab) { return { ok: false, ralat: k.sebab }; }
    var u = k.usul.filter(function (z) { return z.id === id; })[0]; if (!u || !C) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (k.ap < C.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var ya = ((o && o.rng) || Math.random)() * 100 < peluang(p, dewan, u, cara), x = ambil(p), H = ya ? CONFIG.LULUS : CONFIG.GAGAL; x.sesi[dewan] = idx(p); x.sej = x.sej.concat([{ id: id, dewan: dewan, tahun: Number(p.tahun), bulan: Number(p.bulan), lulus: ya }]).slice(-30);
    var kes = { ap: -C.ap, ip: H.ip, kesetiaan: { akarUmbi: H.akar } }; if (H.reputasi) { kes.reputasi = H.reputasi; }
    var r = S().applyEffects(kes, { kiraTindakan: true, patch: { usulWakil: x }, log: { tindakan: 'usul_wakil', nama: (ya ? 'Usul lulus: ' : 'Usul ditolak: ') + u.tajuk, peringkat: 'ahli' } }); if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat || 'Gagal menyimpan.' }; }
    return { ok: true, lulus: ya, usul: u, mesej: ya ? 'Usul anda lulus.' : 'Usul anda ditolak, tetapi penduduk menghargai usaha anda.' };
  }
  return { CONFIG: CONFIG, USUL: USUL, ambil: ambil, layak: layak, tawaran: tawaran, peluang: peluang, keadaan: keadaan, kemuka: kemuka };
});
/* js/prestasi-calon.js */
;/* ==========================================================================
   Nusa Politik — js/prestasi-calon.js   (v16.79, maklum balas baris 233 dan 311, mockup v16-prestasi-calon dipersetujui)
   Prestasi calon pemilihan parti:
     1. sifat(p, nama): kecekapan, kesetiaan, pengalaman dan perwatakan setiap calon (berbenih ikut nama; tiada simpanan).
     2. kenal(p, h, c): angka tepat atau julat. Calon Cawangan dan penyandang sentiasa dikenali; Bahagian perlu 1 dan Pusat 3 lawatan Turun Padang tahun ini.
     3. Calon pilihan pemain yang menang membentuk "pasukan" sehingga pemilihan berikutnya: Kekuatan parti, Sokongan AJK dan risiko dicabar.
   State: p.pasukanParti = { tahun, parti, ahli:[{ nama, k, s, jawatan }] }
   ANDAIAN: semua angka ialah angka permainan; calon ialah watak rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPrestasiCalon = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var CONFIG = { MIN: 3, TINGGI: 65, RENDAH: 40, KUAT: 1, KUAT_HAD: 75, AJK: 2, CABAR: 0.10, PUSAT_LAWAT: 3, MAKS: 60 };
  var WATAK = { baik: ['Rajin turun padang', 'Pandai mengurus', 'Pandai berucap', 'Dikenali anak muda'], sederhana: ['Mesra dengan ahli', 'Suka bekerja sendiri', 'Berhati-hati'], lemah: ['Jarang hadir mesyuarat', 'Kerap lewat', 'Kurang pengalaman'] };

  function sifat(p, nama) {
    var r = S().rngBerbenih(String(p.id) + '|sifatCalon|' + nama), k = Math.round(30 + r() * 62), s = Math.round(22 + r() * 70), l = k >= 65 ? WATAK.baik : k >= 48 ? WATAK.sederhana : WATAK.lemah;
    return { kecekapan: k, kesetiaan: s, penggal: Math.floor(r() * 4), watak: l[Math.floor(r() * l.length)] };
  }
  function lawatan(p) { var k = p.peta && p.peta.kiraan; if (!k || Number(k.tahun) !== Number(p.tahun)) { return 0; } return Object.keys(k).reduce(function (a, z) { return a + (/^jelajah:/.test(z) ? Number(k[z]) || 0 : 0); }, 0); }
  function aras(peringkat) { return /cawangan/.test(peringkat) ? 0 : /bahagian/.test(peringkat) ? 1 : CONFIG.PUSAT_LAWAT; }
  function dikenali(p, peringkat, c) { return !!(c && c.penyandang) || lawatan(p) >= aras(String(peringkat || '')); }
  function julat(n, r) { var a = clamp(Math.floor((n - 4 - r * 12) / 5) * 5, 0, 80); return [a, a + 20]; }
  /** Maklumat calon untuk paparan: { kenal, kecekapan, kesetiaan, julatK, julatS, penggal, watak, isih }. */
  function info(p, h, c) {
    var x = sifat(p, c.nama), r = S().rngBerbenih(String(p.id) + '|julat|' + c.nama), ada = dikenali(p, h.peringkat, c), jk = julat(x.kecekapan, r()), js = julat(x.kesetiaan, r());
    return Object.assign({ kenal: ada, julatK: jk, julatS: js, isihK: ada ? x.kecekapan : (jk[0] + jk[1]) / 2, isihS: ada ? x.kesetiaan : (js[0] + js[1]) / 2, perlu: Math.max(0, aras(String(h.peringkat || '')) - lawatan(p)) }, x);
  }

  function pasukan(p) {
    var x = p && p.pasukanParti; if (!x || x.parti !== p.parti || !Array.isArray(x.ahli) || !x.ahli.length) { return null; } var P = modul('MyPolitikPRU', 'pru.js'); if (P && P.dipecat && P.dipecat(p)) { return null; }
    var n = x.ahli.length, a = function (z) { return Math.round(x.ahli.reduce(function (t, y) { return t + y[z]; }, 0) / n); }; return { tahun: x.tahun, n: n, cukup: n >= CONFIG.MIN, kecekapan: a('k'), kesetiaan: a('s'), ahli: x.ahli };
  }
  /** Dipanggil oleh election.js selepas kertas undi dikira: hasil = [{ kod, jawatan, pilihan, pemenang }]. */
  function rekodKertas(p, hasil) {
    var x = p.pasukanParti && p.pasukanParti.tahun === p.tahun && p.pasukanParti.parti === p.parti ? salin(p.pasukanParti) : { tahun: p.tahun, parti: p.parti, ahli: [] }, ada = false;
    (hasil || []).forEach(function (h) { if (/^perwakilan/.test(h.kod)) { return; } ada = true; (h.pilihan || []).forEach(function (n) { if (n === p.nama || (h.pemenang || []).indexOf(n) < 0 || x.ahli.some(function (a) { return a.nama === n; })) { return; } var s = sifat(p, n); x.ahli.push({ nama: n, k: s.kecekapan, s: s.kesetiaan, jawatan: h.jawatan }); }); });
    x.ahli = x.ahli.slice(-CONFIG.MAKS); return ada ? x : null;
  }
  function risikoCabar(p) { var t = pasukan(p); return t && t.cukup && t.kesetiaan < CONFIG.RENDAH ? CONFIG.CABAR : 0; }
  function prosesBulan() {
    var p = S().loadPlayer(), t = p && !p.tamat ? pasukan(p) : null; if (!t || !t.cukup) { return { peristiwa: [] }; }
    if (t.kecekapan >= CONFIG.TINGGI) { var K = modul('MyPolitikKewanganParti', 'kewangan-parti.js'); if (K && K.tambahKuat) { K.tambahKuat(CONFIG.KUAT, CONFIG.KUAT_HAD); } }
    if (t.kesetiaan >= CONFIG.TINGGI) { S().applyEffects({ kesetiaan: { ajk: CONFIG.AJK } }, { kiraTindakan: false, log: { tindakan: 'pasukan_parti', nama: 'Pasukan parti yang setia', peringkat: 'bulan' } }); }
    return { peristiwa: [] };
  }
  return { CONFIG: CONFIG, sifat: sifat, info: info, lawatan: lawatan, dikenali: dikenali, pasukan: pasukan, rekodKertas: rekodKertas, risikoCabar: risikoCabar, prosesBulan: prosesBulan };
});
/* js/usul-rapor-ui.js */
;/* ==========================================================================
   Nusa Politik — js/usul-rapor-ui.js   (v16.56)
   Kad "Usul Ahli Parlimen" (tab Dewan) dan "Rapor kerajaan" (dalam Tindakan › Kerajaan). Logik: js/usul-mp.js, js/rapor.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikUsulMP, R = W.MyPolitikRapor, S = W.MyPolitikSave; if (!M || !R || !S) { return; }
  var pilih = { s: 'pm', j: 'tidak' }, BULAN = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
  function U() { return W.NusaUI || {}; }
  var esc = W.NusaAsas.esc;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function nm(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function meter(n, l, v) { return '<div class="pfk-m"><div><span>' + l + '</span><b data-i18n-skip>' + (v || n) + '</b></div><i role="img" aria-label="' + esc(l) + ' ' + n + '"><u style="width:' + Math.max(0, Math.min(100, n)) + '%"></u></i></div>'; }
  function opsi(a, on, ik, tj, sb, kn, mati) { return '<button type="button" class="pfk-o" data-um="' + esc(a) + '"' + (on == null ? '' : ' aria-pressed="' + !!on + '"') + (mati ? ' disabled' : '') + '><i aria-hidden="true">' + ik + '</i><span class="pfk-t"><b>' + tj + '</b>' + (sb ? '<small>' + sb + '</small>' : '') + '</span>' + (kn ? '<em>' + kn + '</em>' : '') + '</button>'; }
  var HASIL = { lulus: '✅ Lulus', gagal: '❌ Gagal', tolak: '⛔ Ditolak Speaker', tarik: '↩️ Ditarik balik' };
  function rekod(k) { return k.sejarah.length ? '<details class="pg-det"><summary>📜 <span>Usul lepas</span></summary><ul class="dw-sej">' + k.sejarah.map(function (x) { return '<li>' + t(BULAN[(x.bulan || 1) - 1]) + ' ' + x.tahun + ': ' + t(x.jenis === 'percaya' ? 'Usul percaya' : 'Usul tidak percaya') + ' · ' + t(x.portfolio) + ' · ' + t(HASIL[x.hasil] || x.hasil) + (x.sokong ? ' (' + x.sokong + ')' : '') + '</li>'; }).join('') + '</ul></details>' : ''; }

  function kad(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG; if (!k) { return ''; }
      var h = '<section class="card pfk um-kad"><h2 class="card__title">📜 <span>Usul Ahli Parlimen</span></h2>';
      if (k.aktif) {
        var a = k.aktif, jm = a.sokong + a.belum + a.bantah, mati = a.habis || k.ap < 1;
        h += '<p class="note"><b>' + t(a.jenis === 'percaya' ? 'Usul percaya' : 'Usul tidak percaya') + '</b> · ' + t(a.portfolio) + ' ' + nm(a.nama) + '</p>' + kv('Masa', a.habis ? t('Masa tamat') : t('Hari ' + a.hari + ' / ' + C.HARI)) +
          '<div class="dw-ubar" role="img" aria-label="' + a.sokong + ' / ' + a.belum + ' / ' + a.bantah + '"><i style="width:' + a.sokong / jm * 100 + '%;background:#2E9E5B"></i><i style="width:' + a.belum / jm * 100 + '%;background:#8a8a8a"></i><i style="width:' + a.bantah / jm * 100 + '%;background:#D7263D"></i><b style="left:' + C.AMBANG / jm * 100 + '%"></b></div>' +
          '<p class="note"><span>Sokong</span> <b>' + a.sokong + '</b> · <span>Belum pasti</span> <b>' + a.belum + '</b> · <span>Bantah</span> <b>' + a.bantah + '</b></p>' + kv('Perlu', t(C.AMBANG + ' kerusi')) + meter(a.peluang, 'Peluang lulus', a.peluang + '%') +
          opsi('pujuk', null, '🤝', 'Pujuk Ahli Parlimen Bebas dan goyah', t('+' + C.PUJUK.undi[0] + ' hingga ' + C.PUJUK.undi[1] + ' undi'), '1 AP', mati || !a.belum) + opsi('media', null, '📰', 'Sidang media', t('Tekanan rakyat menjadikan ' + C.MEDIA.undi[0] + ' hingga ' + C.MEDIA.undi[1] + ' penentang ragu'), '1 AP', mati) +
          opsi('tarik', null, '↩️', 'Tarik balik usul', t('Reputasi −' + Math.abs(C.TARIK)), '') + '<button type="button" class="btn btn--primary btn--block" data-um="undi">🗳️ <span>Undi sekarang</span></button><p class="note">Jika tidak diundi, undian diadakan pada akhir bulan.</p>';
        return h + rekod(k) + '</section>';
      }
      if (!k.sasaran.some(function (x) { return x.id === pilih.s; })) { pilih.s = 'pm'; }
      h += '<p class="note">Uji sokongan Dewan kepada kerajaan atau tegur seorang Menteri.</p>'; if (k.sebab) { return h + '<p class="note">🔒 ' + t(k.sebab) + '</p>' + rekod(k) + '</section>'; }
      h += '<h3>Terhadap siapa?</h3>' + k.sasaran.map(function (x) { return opsi('s:' + x.id, pilih.s === x.id, x.id === 'pm' ? '👑' : '💼', t(x.portfolio), nm(x.nama) + (x.skor != null ? ' · ' + t('Prestasi ' + x.skor) + (x.lemah ? ' · ' + t('paling lemah') : '') : ''), t(x.id === 'pm' ? C.AMBANG + ' undi' : 'Teguran')); }).join('');
      h += '<h3>Jenis usul</h3>' + opsi('j:percaya', pilih.j === 'percaya', '👍', 'Usul percaya', 'Tunjuk sokongan', C.AP.percaya + ' AP') + opsi('j:tidak', pilih.j === 'tidak', '👎', 'Usul tidak percaya', pilih.s === 'pm' ? 'Lulus: kerajaan tumbang. Gagal: Reputasi −4' : 'Lulus: PM perlu bertindak. Gagal: Reputasi −2', C.AP.tidak + ' AP');
      h += kv('Peluang Speaker terima', Math.round(M.peluangSpeaker(pilih.s, pilih.j) * 100) + '%') + kv('Had', t('Sekali setahun')) + (k.dalam && pilih.j === 'tidak' ? '<p class="note">⚠️ <span>Anda dalam kerajaan: jawatan kerajaan anda hilang jika usul diterima.</span></p>' : '');
      var ap = C.AP[pilih.j]; return h + '<button type="button" class="btn btn--primary btn--block" data-um="hantar"' + (k.ap < ap ? ' disabled' : '') + '><span>Hantar usul kepada Speaker</span> · ' + ap + ' AP</button>' + rekod(k) + '</section>';
    } catch (e) { return ''; }
  }

  function isiRapor(x, p) {
    function li(ok, s) { return '<li>' + (ok ? '✅' : x.awal ? '⏳' : '❌') + ' ' + t(s) + '</li>'; }
    var h = '<p class="note">' + t(x.ayat) + '</p>' + kv('Kerajaan', nm(x.gab)) + x.ukur.map(function (u) { return meter(u.nilai, u.ikon + ' ' + t(u.nama)).replace(/aria-label="[^"]*"/, 'aria-label="' + esc(u.nama) + ' ' + u.nilai + '"'); }).join('') + '<h3>Apa yang kerajaan buat</h3><ul class="um-l">' +
      li(x.ruu > 0, x.ruu + ' rang undang-undang diluluskan') + li(x.siap > 0, x.siap + ' projek mega siap') + li(x.janji.tepat > 0, x.janji.tepat + ' daripada ' + x.janji.jumlah + ' janji ditunaikan') + (x.janji.tepat < x.janji.jumlah ? li(false, (x.janji.jumlah - x.janji.tepat) + ' janji belum ditunaikan') : '') + '</ul>' + (p && W.NusaSenaraiJanjiUI && x.janji.tepat < x.janji.jumlah ? W.NusaSenaraiJanjiUI.senarai(W.MyPolitikSenaraiJanji.manifesto(p)) : '');
    if (x.k0 && x.k1) { h += kv('Kedudukan ASEAN', x.k0 + ' → ' + x.k1); } if (x.baik) { h += kv('Menteri terbaik', t(x.baik.pendek) + ' (' + x.baik.skor + ')'); } if (x.lemah) { h += kv('Menteri terlemah', t(x.lemah.pendek) + ' (' + x.lemah.skor + ')'); } return h;
  }
  function kadRapor(p) {
    try {
      var r = R.ringkasan(p); if (!r) { return ''; } var x = r.kini;
      return '<section class="card pfk um-rapor"><h2 class="card__title">📊 <span>Rapor kerajaan</span> <span data-i18n-skip>' + x.dari + (x.hingga ? '–' + x.hingga : '') + '</span> <span class="badge badge--gold">' + t('Gred ' + x.gred) + '</span></h2>' + isiRapor(x, p) + '<p class="note">' + (x.penuh ? 'Rapor penuh sebelum PRU.' : 'Dikemas kini setiap tahun. Rapor penuh keluar sebelum PRU.') + '</p>' +
        (r.sejarah.length ? '<details class="pg-det"><summary>🗂️ <span>Rapor lepas</span></summary><ul class="dw-sej">' + r.sejarah.map(function (y) { return '<li>' + y.dari + '–' + y.hingga + ': ' + nm(y.gab) + ' · ' + t('Gred ' + y.gred) + '</li>'; }).join('') + '</ul></details>' : '') + '</section>';
    } catch (e) { return ''; }
  }

  function beku() { if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } }
  W.document.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-um]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-um'), r = null;
    if (a.slice(0, 2) === 's:') { pilih.s = a.slice(2); } else if (a.slice(0, 2) === 'j:') { pilih.j = a.slice(2); }
    else if (a === 'hantar') { r = M.hantar(pilih.s, pilih.j); if (r.ok) { beku(); await U().modal({ tajuk: r.terima ? '📜 Usul diterima' : '⛔ Usul ditolak', isi: '<p>' + esc(r.mesej).split(/(?<=\.) /).map(function (s) { return '<span>' + s + '</span>'; }).join(' ') + '</p>' }); } }
    else if (a === 'pujuk' || a === 'media') { r = M.tindak(a); if (r.ok) { beku(); U().toast(r.mesej, 'ok'); } }
    else if (a === 'tarik') { r = M.tarik(); if (r.ok) { U().toast(r.mesej, 'ok'); } }
    else if (a === 'undi') {
      r = M.undi(); if (r.ok) { beku(); await U().modal({ tajuk: r.lulus ? '✅ Usul lulus' : '❌ Usul gagal', isi: '<p><b>' + t(r.tajuk) + '</b></p><div class="dw-undi"><div><span>Sokong</span><b>' + r.sokong + '</b></div><div><span>Bantah</span><b>' + r.bantah + '</b></div><div><span>Perlu</span><b>' + M.CONFIG.AMBANG + '</b></div></div>' + (r.akhir ? '<p>' + esc(r.akhir).split(/(?<=\.) /).map(function (s) { return '<span>' + s + '</span>'; }).join(' ') + '</p>' : '') + (r.reputasi ? '<p>' + t('Reputasi ' + (r.reputasi > 0 ? '+' : '−') + Math.abs(r.reputasi)) + '</p>' : '') });
        if (r.peristiwa.length > 1 && W.NusaPRU_UI && W.NusaPRU_UI.selepasBulan) { await W.NusaPRU_UI.selepasBulan(r.peristiwa); } }
    } else { return; }
    if (r && !r.ok) { U().toast(r.ralat, 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaUsulRaporUI = { kad: kad, kadRapor: kadRapor };
})(window);
/* js/pegawai.js */
;/* ==========================================================================
   Nusa Politik — js/pegawai.js   (v16.29, maklum balas baris 112 dan 118)
   A. Jawatan lantikan politik untuk ahli yang belum menjadi wakil rakyat: Pegawai Khas ADUN, Pegawai Khas MB / KM,
      Pegawai Khas Menteri, Setiausaha Politik Menteri. Permohonan sekali sebulan. Tempoh 24 bulan.
      Tamat apabila kerajaan bertukar, anda menang kerusi, menjadi Senator, memegang jawatan kerajaan atau GLC.
      Pengalaman 12 bulan: peluang lobi portfolio +5% (kekal).
   B. Pembantu Peribadi (PA): gaji bulanan, AP +1 (v16.30: termasuk bulan diambil). Syarat dan had sama dengan Pegawai Khas anak (js/keluarga.js): hanya seorang daripada dua.
   State: p.lantikan = { semasa:{kod, mula, tamat, bos}|null, cuba, bulan, akhir, pengalaman, pa:{nama, mula}|null }
   ANDAIAN: semua angka ialah angka permainan. Nama bos ialah watak rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPegawai = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var rngLalai = Math.random; function rng(o) { return (o && o.rng) || rngLalai; }
  var CONFIG = { TEMPOH: 24, PANGKAT_MAKS: 9, PENGALAMAN: 12, LOBI: 0.05, SKANDAL: 0.02, SKANDAL_REP: -2, TAMAT_REP: 1,
    JAWATAN: [
      { kod: 'adun', ikon: '🗂️', nama: 'Pegawai Khas ADUN', pangkat: 0, ip: 10, syaratIp: 20, gaji: 900, ipBulan: 1, asas: 0.75 },
      { kod: 'mb', ikon: '🏞️', nama: 'Pegawai Khas {ketua}', pangkat: 1, ip: 25, syaratIp: 60, gaji: 1400, ipBulan: 2, asas: 0.6, perlu: 'negeri' },
      { kod: 'menteri', ikon: '🏢', nama: 'Pegawai Khas Menteri', pangkat: 1, ip: 30, syaratIp: 80, gaji: 1600, ipBulan: 2, asas: 0.55, perlu: 'pusat' },
      { kod: 'setpol', ikon: '🤝', nama: 'Setiausaha Politik Menteri', pangkat: 3, ip: 50, syaratIp: 140, gaji: 2400, ipBulan: 3, asas: 0.45, perlu: 'pusat' },
      /* v17.50 (baris 336) */
      { kod: 'anakglc', ikon: '🏭', nama: 'Pengerusi anak syarikat GLC', pangkat: 6, ip: 60, syaratIp: 180, gaji: 3500, ipBulan: 3, asas: 0.45, perlu: 'pusat', tempoh: 36, sendiri: true },
      { kod: 'bandar', ikon: '🏙️', nama: '{bandar}', pangkat: 6, ip: 90, syaratIp: 260, gaji: 6000, ipBulan: 4, asas: 0.35, perlu: 'negeri', sendiri: true }],
    /* v16.57 (baris 189): tugas bulanan, pengalaman, laporan dan kesilapan pembantu */
    PA: { gaji: 1500, ap: 1, exp: 4, belanja: 0.05, silap: 0.05, silapRep: -1, tegur: 5,
      TUGAS: [
        { kod: 'kawasan', ikon: '🏘️', nama: 'Urus aduan kawasan', sb: 'Selesaikan satu isu tempatan', kesan: 'Akar umbi +1' }, { kod: 'media', ikon: '📰', nama: 'Pantau media', sb: 'Pulihkan sebahagian kesan berita buruk', kesan: '−25%' },
        { kod: 'belanja', ikon: '🧾', nama: 'Semak perbelanjaan', sb: 'Jimat kos tindakan', kesan: '−5%' }, { kod: 'jadual', ikon: '📅', nama: 'Kurangkan beban kerja', sb: 'Susun semula jadual yang padat', kesan: 'Stres −2' }] } };
  function get(p) { var x = p && p.lantikan && typeof p.lantikan === 'object' ? JSON.parse(JSON.stringify(p.lantikan)) : {}; return { semasa: x.semasa && def(x.semasa.kod) ? x.semasa : null, cuba: Number(x.cuba) || 0, bulan: Number(x.bulan) || 0, akhir: Number(x.akhir) || 0, pengalaman: !!x.pengalaman, pa: x.pa || null, paBulan: Number(x.paBulan) || 0 }; }
  function def(kod) { return CONFIG.JAWATAN.filter(function (d) { return d.kod === kod; })[0] || null; }
  function label(p, d) { if (d.kod === 'bandar') { return /kelantan|perlis/i.test(String(p.negeri || '')) ? 'Yang Dipertua Majlis Perbandaran' : 'Datuk Bandar'; } var K = modul('MyPolitikKabinet', 'kabinet.js'); return d.nama.replace('{ketua}', K && K.labelKetua ? K.labelKetua(p) : 'Menteri Besar'); }
  function pangkat(p) { var J = modul('MyPolitikJawatan', 'jawatan.js'); return J && J.pangkatTertinggi ? Number(J.pangkatTertinggi(p)) || 0 : 0; }
  function kuasa(p) { var M = modul('MyPolitikPemerintah', 'pemerintah.js'), k = M ? M.kini(p) : null; return { pusat: k && k.pusat ? !!k.pusat.kami : !!(k && !k.pusat && /^(UMNO|MCA|MIC|PKR|DAP|AMANAH|PBB|PRS|SUPP|PDP|GAGASAN|PBS|UPKO|PBRS)$/.test(p.parti)), negeri: k && k.negeri ? !!k.negeri.kami : !!(k && k.mb && k.mb.gab === (modul('MyPolitikWakil', 'wakil.js') || { labelGab: function () { return ''; } }).labelGab(p)), rekod: k }; }
  /** Sebab umum tidak layak ('' = layak). */
  function halang(p) {
    var K = modul('MyPolitikKabinet', 'kabinet.js'), P = modul('MyPolitikPRU', 'pru.js'), G = modul('MyPolitikGLC', 'glc.js'), N = modul('MyPolitikSenat', 'senat.js'), E = modul('MyPolitikEtika', 'etika.js');
    if (!p || p.tamat) { return 'Kerjaya sudah tamat.'; }
    if (K && K.getKabinet && K.getKabinet(p).hasGovernmentRole) { return 'Anda sudah memegang jawatan kerajaan.'; }
    if (P && P.semuaStatus && P.semuaStatus(p).length) { return 'Wakil rakyat tidak memegang jawatan ini.'; }
    if (N && N.aktif && N.aktif(p)) { return 'Senator tidak memegang jawatan ini.'; }
    if (G && G.getGLC && G.getGLC(p).jawatan) { return 'Anda sudah memegang jawatan GLC.'; }
    if (pangkat(p) > CONFIG.PANGKAT_MAKS) { return 'Jawatan ini untuk pemimpin di bawah Naib Presiden.'; }
    try { if (E && E.status && /digantung|dipecat/.test(String(E.status(p)))) { return 'Keahlian parti anda tidak aktif.'; } } catch (e) { /* abaikan */ }
    return '';
  }
  function peluang(p, d) { return clamp(d.asas + ((Number(p.ip) || 0) - d.syaratIp) / (d.syaratIp * 10) + ((Number(p.reputasi) || 50) - 50) * 0.004, 0.1, 0.9); }
  /** Senarai jawatan: [{ kod, nama, ikon, gaji, ipBulan, ip, peluang, sebab }]. */
  function senarai(p) {
    var h = halang(p), k = kuasa(p), x = get(p), pk = pangkat(p);
    return CONFIG.JAWATAN.map(function (d) {
      var s = h || (d.perlu === 'pusat' && !k.pusat ? 'Gabungan anda bukan kerajaan persekutuan.' : d.perlu === 'negeri' && !k.negeri ? 'Gabungan anda bukan kerajaan negeri.' : pk < d.pangkat ? (d.pangkat >= 6 ? 'Perlu jawatan Naib Ketua Bahagian atau lebih tinggi.' : d.pangkat >= 3 ? 'Perlu jawatan AJK Bahagian atau lebih tinggi.' : 'Perlu jawatan parti.') : (Number(p.ip) || 0) < d.syaratIp ? 'IP tidak cukup (perlu ' + d.syaratIp + ')' : x.cuba === idx(p) ? 'Satu permohonan sebulan.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : '');
      return { kod: d.kod, nama: label(p, d), ikon: d.ikon, gaji: d.gaji, ipBulan: d.ipBulan, ip: d.ip, peluang: Math.round(peluang(p, d) * 100), sebab: s };
    });
  }
  function simpan(x, kes, o) { return S().applyEffects(kes || {}, Object.assign({ kiraTindakan: false, patch: { lantikan: x } }, o || {})); }
  function bos(p, kod) {
    var k = kuasa(p).rekod, d = modul('MyPolitikData', 'data.js'); if (kod === 'mb' && k && k.mb && !k.mb.anda) { return k.mb.nama; }
    var r = S().rngBerbenih(String(p.id) + '|bos|' + kod + '|' + idx(p)); return (kod === 'adun' ? 'YB ' : "Dato' ") + (d && d.janaNama ? d.janaNama(r, r() < 0.75 ? 'L' : 'P', null, { polos: true, umur: 50, tahun: parseInt(p.tahun, 10) }) : 'Pemimpin NPC');
  }
  function mohon(kod, o) {
    var p = S().loadPlayer(), d = def(kod), x = get(p), s = d && senarai(p).filter(function (z) { return z.kod === kod; })[0]; if (!s) { return { ok: false, ralat: 'Jawatan tidak tersedia.' }; } if (x.semasa) { return { ok: false, ralat: 'Anda sudah memegang jawatan lantikan.' }; } if (s.sebab) { return { ok: false, ralat: s.sebab }; }
    var ya = rng(o)() < peluang(p, d); x.cuba = idx(p); if (ya) { x.semasa = { kod: kod, mula: idx(p), tamat: idx(p) + (d.tempoh || CONFIG.TEMPOH), bos: d.sendiri ? '' : bos(p, kod) }; x.bulan = 0; x.akhir = idx(p); }
    var h = simpan(x, { ap: -1, ip: -(ya ? d.ip : Math.round(d.ip / 2)) }, { kiraTindakan: true, log: { tindakan: 'lantikan_politik', nama: (ya ? 'Dilantik ' : 'Permohonan gagal: ') + s.nama, peringkat: 'ahli' } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    return { ok: true, dilantik: ya, mesej: ya ? 'Anda dilantik sebagai ' + s.nama + '. Gaji bulanan bermula.' : 'Permohonan ' + s.nama + ' tidak berjaya. Cuba lagi bulan depan.' };
  }
  function letak() { var p = S().loadPlayer(), x = get(p); if (!x.semasa) { return { ok: false, ralat: 'Tiada jawatan lantikan.' }; } var n = label(p, def(x.semasa.kod)); x.semasa = null; var h = simpan(x, {}, { log: { tindakan: 'lantikan_letak', nama: 'Meletak jawatan ' + n, peringkat: 'ahli' } }); return h.ok ? { ok: true, mesej: 'Anda meletak jawatan ' + n + '.' } : { ok: false, ralat: h.ralat }; }
  /** Bonus lobi portfolio (js/kabinet.js). */
  function bonusLobi(p) { return p && p.lantikan && p.lantikan.pengalaman ? CONFIG.LOBI : 0; }

  /* ---------- Pembantu Peribadi ---------- */
  function semakPA(p) {
    var L = modul('MyPolitikKeluarga', 'keluarga.js'), k = L ? L.getK(p) : { anak: [] }; if (get(p).pa) { return 'Sudah ada Pembantu Peribadi.'; }
    if (L && L.bolehPegawaiAsas && !L.bolehPegawaiAsas(p)) { return 'Perlu jawatan kerajaan atau Ketua Bahagian ke atas.'; }
    if ((k.anak || []).some(function (a) { return a.pegawai; })) { return 'Anak anda sudah menjadi Pegawai Khas. Pilih seorang sahaja.'; }
    return (Number(p.myr) || 0) < CONFIG.PA.gaji ? 'Dana tidak mencukupi.' : '';
  }
  function ambilPA() {
    var p = S().loadPlayer(), e = semakPA(p); if (e) { return { ok: false, ralat: e }; } var d = modul('MyPolitikData', 'data.js'), x = get(p), n = d && d.janaNama ? d.janaNama(Math.random, Math.random() < 0.5 ? 'L' : 'P', null, { polos: true, umur: 28, tahun: parseInt(p.tahun, 10) }) : 'Pembantu';
    x.pa = { nama: n, mula: idx(p) }; var beri = x.paBulan !== idx(p); x.paBulan = idx(p); var h = simpan(x, beri ? { ap: CONFIG.PA.ap, myr: -CONFIG.PA.gaji } : {}, { log: { tindakan: 'pa_lantik', nama: 'Mengambil Pembantu Peribadi: ' + n, peringkat: 'ahli' } }); return h.ok ? { ok: true, mesej: n + ' kini Pembantu Peribadi anda.' + (beri ? ' AP +' + CONFIG.PA.ap + ' bulan ini dan setiap bulan.' : '') } : { ok: false, ralat: h.ralat };
  }
  /** AP tambahan bulan depan daripada Pembantu Peribadi (pratonton bulan, js/app.js). */
  function apBulan(p) { var x = get(p), L = modul('MyPolitikKeluarga', 'keluarga.js'); return x.pa && (!L || !L.bolehPegawaiAsas || L.bolehPegawaiAsas(p)) ? CONFIG.PA.ap : 0; }
  function tugasPA(x) { var k = x.pa && x.pa.tugas; return CONFIG.PA.TUGAS.filter(function (t) { return t.kod === k; })[0] || CONFIG.PA.TUGAS[0]; }
  function tahapPA(x) { var e = Number(x.pa && x.pa.exp) || 0; return e >= 70 ? 3 : e >= 35 ? 2 : 1; }
  function setTugas(kod) { var x = get(S().loadPlayer()); if (!x.pa || !CONFIG.PA.TUGAS.some(function (t) { return t.kod === kod; })) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } x.pa.tugas = kod; var h = simpan(x); return h.ok ? { ok: true, mesej: 'Tugas pembantu ditukar.' } : { ok: false, ralat: h.ralat }; }
  function tegurPA() { var x = get(S().loadPlayer()); if (!x.pa || !x.pa.silap) { return { ok: false, ralat: 'Tiada kesilapan.' }; } x.pa.silap = null; x.pa.exp = clamp((Number(x.pa.exp) || 0) + CONFIG.PA.tegur, 0, 100); var h = simpan(x); return h.ok ? { ok: true, mesej: 'Pembantu anda belajar daripada kesilapan itu. Pengalaman +' + CONFIG.PA.tegur + '.' } : { ok: false, ralat: h.ralat }; }
  /** Kerja sebulan: ubah x.pa, kes dan patch; pulang baris laporan [teks]. */
  function kerjaPA(p, x, kes, patch, r) {
    var a = x.pa, C = CONFIG.PA, t = tugasPA(x), th = tahapPA(x), l = ['Jadual disusun: AP +' + C.ap + '.'], j = a.jum = a.jum || { bulan: 0, ap: 0, isu: 0, gaji: 0 }; j.bulan += 1; j.ap += C.ap; j.gaji += C.gaji; a.exp = clamp((Number(a.exp) || 0) + C.exp, 0, 100);
    if (t.kod === 'kawasan') {
      var n = th === 3 ? 2 : 1, isu = Array.isArray(p.isu) ? p.isu.slice() : [], ix = -1; isu.forEach(function (z, i) { if (ix < 0 && z && !z.selesai) { ix = i; } });
      if (ix >= 0) { l.push('Isu tempatan selesai: ' + isu[ix].tajuk + '.'); isu[ix] = Object.assign({}, isu[ix], { selesai: true, cara: 'pembantu', selesaiTahun: p.tahun, selesaiBulan: p.bulan }); patch.isu = isu; j.isu += 1; } else { l.push('Aduan penduduk dijawab.'); }
      kes.kesetiaan = { akarUmbi: n }; l.push('Akar umbi +' + n + '.');
    } else if (t.kod === 'media') {
      var m = p.media && typeof p.media === 'object' ? JSON.parse(JSON.stringify(p.media)) : null, kini = m ? Number(m.persepsi) || 0 : 0, naik = typeof a.imej === 'number' ? kini - a.imej : 0, pulih = naik > 0 ? Math.max(1, Math.round(naik * (th === 3 ? 0.35 : 0.25))) : 0;
      if (m && pulih) { m.persepsi = clamp(kini - pulih, 0, 100); patch.media = m; kini = m.persepsi; l.push('Berita buruk dijawab: Imej Awam +' + pulih + '.'); } else { l.push('Media dipantau. Tiada berita buruk baharu.'); } a.imej = kini;
    } else if (t.kod === 'belanja') { l.push('Kos tindakan dijimatkan 5%.'); } else { a.kurang = th === 3 ? 3 : 2; l.push('Beban kerja dikurangkan: Stres −' + a.kurang + '.'); }
    if (t.kod !== 'media') { delete a.imej; }
    if (!a.silap && r() < C.silap * (1 - a.exp / 125)) { a.silap = { idx: idx(p) }; kes.reputasi = (kes.reputasi || 0) + C.silapRep; l.push('Pembantu silap menghantar surat: Reputasi ' + C.silapRep + '.'); }
    a.laporan = { tahun: p.tahun, bulan: p.bulan, l: l }; return l;
  }
  /** Ringkasan untuk kad. */
  function ringkasPA(p) { var x = get(p); return x.pa ? { nama: x.pa.nama, tahap: tahapPA(x), exp: Number(x.pa.exp) || 0, tugas: tugasPA(x).kod, laporan: x.pa.laporan || null, jum: x.pa.jum || { bulan: 0, ap: 0, isu: 0, gaji: 0 }, silap: !!x.pa.silap } : null; }
  function berhentiPA() { var x = get(S().loadPlayer()); if (!x.pa) { return { ok: false, ralat: 'Tiada Pembantu Peribadi.' }; } var n = x.pa.nama; x.pa = null; var h = simpan(x); return h.ok ? { ok: true, mesej: n + ' tamat berkhidmat.' } : { ok: false, ralat: h.ralat }; }

  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.lantikan) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [], r = rng(o); if (!p || p.tamat || !p.lantikan) { return { peristiwa: ev }; } var x = get(p), kes = {}, ubah = false, log, tampal = {};
    if (x.semasa && x.akhir !== idx(p)) {
      ubah = true; x.akhir = idx(p); var d = def(x.semasa.kod), n = label(p, d), h = halang(p), k = kuasa(p), jatuh = (d.perlu === 'pusat' && !k.pusat) || (d.perlu === 'negeri' && !k.negeri);
      if (h || jatuh) { x.semasa = null; ev.push({ jenis: 'lantikan', mesej: '📁 Tugas anda sebagai ' + n + ' tamat. ' + (jatuh && !h ? 'Kerajaan bertukar.' : h) }); }
      else {
        kes.myr = d.gaji; kes.ip = d.ipBulan; x.bulan++; log = { tindakan: 'lantikan_gaji', nama: 'Gaji ' + n, peringkat: 'bulan' };
        if (!x.pengalaman && x.bulan >= CONFIG.PENGALAMAN) { x.pengalaman = true; ev.push({ jenis: 'lantikan', mesej: '🎖️ Pengalaman ' + CONFIG.PENGALAMAN + ' bulan sebagai ' + n + ': peluang lobi portfolio kerajaan +' + Math.round(CONFIG.LOBI * 100) + '%.' }); }
        if (r() < CONFIG.SKANDAL) { kes.reputasi = CONFIG.SKANDAL_REP; ev.push({ jenis: 'lantikan', mesej: d.sendiri ? '📰 Pentadbiran anda dikritik media. Reputasi ' + CONFIG.SKANDAL_REP + '.' : '📰 Bos anda dikritik media dan nama anda turut disebut. Reputasi ' + CONFIG.SKANDAL_REP + '.' }); }
        else if (idx(p) >= x.semasa.tamat) { x.semasa = null; kes.reputasi = CONFIG.TAMAT_REP; ev.push({ jenis: 'lantikan', mesej: '📁 Tempoh anda sebagai ' + n + ' tamat dengan baik. Reputasi +' + CONFIG.TAMAT_REP + '.' }); }
      }
    }
    if (x.pa && x.pa.akhir !== idx(p) && idx(p) > x.pa.mula) {
      ubah = true; x.pa.akhir = idx(p); var L = modul('MyPolitikKeluarga', 'keluarga.js'), nm = x.pa.nama, sebab = L && L.bolehPegawaiAsas && !L.bolehPegawaiAsas(p) ? 'kerana anda tidak lagi memegang jawatan yang layak.' : (Number(p.myr) || 0) + (kes.myr || 0) < CONFIG.PA.gaji ? 'kerana dana tidak cukup untuk gaji.' : '';
      if (sebab) { x.pa = null; ev.push({ jenis: 'lantikan', mesej: '🧑‍💼 ' + nm + ' tamat berkhidmat ' + sebab }); } else { kes.ap = CONFIG.PA.ap; kes.myr = (kes.myr || 0) - CONFIG.PA.gaji; var lp = kerjaPA(p, x, kes, tampal, r); ev.push({ jenis: 'pembantu', mesej: '🧑‍💼 Laporan ' + nm + ': ' + lp.join(' ') }); }
    }
    if (ubah) { var kr = x.pa && x.pa.akhir === idx(p) ? x.pa.kurang : 0; if (x.pa) { delete x.pa.kurang; } tampal.lantikan = x; simpan(x, kes, { pindahan: true, tanpaKesukaran: true, ipPenuh: true, log: log, patch: tampal }); var ST = kr ? modul('MyPolitikStres', 'stress.js') : null; if (ST && ST.laras) { ST.laras({ stress: -kr }); } } return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, get: get, def: def, label: label, senarai: senarai, mohon: mohon, letak: letak, halang: halang, bonusLobi: bonusLobi, semakPA: semakPA, ambilPA: ambilPA, setTugas: setTugas, tegurPA: tegurPA, ringkasPA: ringkasPA, apBulan: apBulan, berhentiPA: berhentiPA, prosesBulan: prosesBulan };
});
/* js/pegawai-ui.js */
;/* ==========================================================================
   Nusa Politik — js/pegawai-ui.js   (v16.29)
   Kad "Jawatan lantikan politik" dan "Pembantu Peribadi" dalam Tindakan › Kerajaan (js/pegawai.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPegawai, S = W.MyPolitikSave, D = W.document; if (!M || !S) { return; }
  var esc = W.NusaAsas.esc;
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  function ix(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function baris(a, b, c, act, teks, sebab) { return '<div class="prkl-act"><div><b>' + a + '</b><small>' + b + '</small>' + (c ? '<small>' + c + '</small>' : '') + '</div><button type="button" class="btn btn--sm' + (sebab ? '' : ' btn--gold') + '" data-lp="' + act + '"' + (sebab ? ' disabled' : '') + '>' + esc(teks) + '</button></div>'; }
  function gaji(d) { return '<span>Gaji ' + rm(d.gaji) + ' sebulan</span> · <span>IP +' + d.ipBulan + ' sebulan</span>'; }
  var buka = false;
  D.addEventListener('toggle', function (ev) { var t = ev.target; if (t && t.parentElement && t.parentElement.classList && t.parentElement.classList.contains('pg-lantik')) { buka = t.open; } }, true);
  /** v16.57 (baris 189): tugas, laporan dan rekod pembantu. */
  function isiPA(p) {
    var r = M.ringkasPA(p), T = M.CONFIG.PA.TUGAS, h = '<div class="pfk-m"><div><span>Pengalaman</span> <b><span>Tahap ' + r.tahap + '</span></b></div><i role="img" aria-label="' + r.exp + '"><u style="width:' + r.exp + '%"></u></i></div>';
    if (r.silap) { h += '<div class="banner banner--warn" style="margin:10px 0 0"><strong>⚠️ <span>Pembantu silap menghantar surat</span></strong><button type="button" class="btn btn--sm btn--gold" data-lp="pa-tegur">🗣️ <span>Tegur dan beri peluang</span></button></div>'; }
    h += '<h3 style="margin:12px 0 0">Tugas bulan ini</h3>' + T.map(function (t) { return '<button type="button" class="pfk-o" data-lp="pa-tugas:' + t.kod + '" aria-pressed="' + (r.tugas === t.kod) + '"><i aria-hidden="true">' + t.ikon + '</i><span class="pfk-t"><b>' + t.nama + '</b><small>' + t.sb + '</small></span><em>' + t.kesan + '</em></button>'; }).join('');
    if (r.laporan) { h += '<h3 style="margin:12px 0 0">📋 <span>Laporan bulan</span> ' + r.laporan.bulan + '/' + r.laporan.tahun + '</h3><ul class="um-l">' + r.laporan.l.map(function (z) { return '<li>✅ <span>' + esc(z) + '</span></li>'; }).join('') + '</ul>'; }
    if (r.jum.bulan) { h += '<div class="kv"><span>AP tambahan setakat ini</span><b>+' + r.jum.ap + '</b></div><div class="kv"><span>Isu kawasan selesai</span><b>' + r.jum.isu + '</b></div><div class="kv"><span>Gaji dibayar</span><b>' + rm(r.jum.gaji) + '</b></div>'; } return h;
  }
  function kad(p) {
    if (!p || p.tamat) { return ''; } var x = M.get(p), h = '';
    if (x.semasa) {
      var d = M.def(x.semasa.kod); h += '<section class="card pg-lantik"><h2 class="card__title" style="margin:0 0 4px">🗂️ Jawatan lantikan politik</h2>' + baris(d.ikon + ' <span>' + esc(M.label(p, d)) + '</span>', gaji(d) + ' · <span>baki ' + Math.max(0, x.semasa.tamat - ix(p)) + ' bulan</span>', x.semasa.bos ? '<span>Bertugas dengan</span> <span data-i18n-skip data-jenama-skip>' + esc(x.semasa.bos) + '</span>' : '', 'letak', 'Letak jawatan', '') +
        '<p class="note">' + (x.pengalaman ? 'Pengalaman anda: peluang lobi portfolio +' + Math.round(M.CONFIG.LOBI * 100) + '%.' : 'Selepas ' + M.CONFIG.PENGALAMAN + ' bulan: peluang lobi portfolio +' + Math.round(M.CONFIG.LOBI * 100) + '%.') + '</p></section>';
    } else if (!M.halang(p)) {
      h += '<section class="card pg-lantik"><details' + (buka ? ' open' : '') + '><summary class="card__title" style="cursor:pointer">🗂️ Jawatan lantikan politik</summary><p class="note"><span>Bekerja dengan pemimpin sebelum anda menjadi wakil rakyat.</span> <span>Satu permohonan sebulan, 1 AP.</span></p>' + M.senarai(p).map(function (d) { return baris(d.ikon + ' <span>' + esc(d.nama) + '</span>', gaji(d), d.sebab ? '<span>' + esc(d.sebab) + '</span>' : '<span>Peluang ' + d.peluang + '%</span> · <span>Kos ' + d.ip + ' IP</span>', 'mohon:' + d.kod, 'Mohon', d.sebab); }).join('') + '</details></section>';
    }
    var e = M.semakPA(p), PA = M.CONFIG.PA;
    if (x.pa || !/Perlu jawatan/.test(e)) {
      h += '<section class="card pg-pa"><h2 class="card__title" style="margin:0 0 4px">🧑‍💼 Pembantu Peribadi</h2>' + baris(x.pa ? '<span data-i18n-skip data-jenama-skip>' + esc(x.pa.nama) + '</span>' : 'Ambil seorang pembantu', '<span>AP +' + PA.ap + ' sebulan</span> · <span>Gaji ' + rm(PA.gaji) + ' sebulan</span>', x.pa ? '' : e ? '<span>' + esc(e) + '</span>' : '', x.pa ? 'pa-henti' : 'pa-ambil', x.pa ? 'Tamatkan' : 'Ambil', x.pa ? '' : e) + (x.pa ? isiPA(p) : '') + '</section>';
    }
    return h;
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-lp]') : null; if (!b || b.disabled || b.tagName !== 'BUTTON') { return; } var a = b.getAttribute('data-lp').split(':'), r, U = W.NusaUI || {};
    if (a[0] === 'mohon') { r = M.mohon(a[1]); } else if (a[0] === 'letak') { if (U.modal && !(await U.modal({ tajuk: 'Letak jawatan?', isi: '<p>Gaji bulanan akan berhenti.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Letak jawatan', nilai: true, kelas: 'btn--gold' }] }))) { return; } r = M.letak(); } else if (a[0] === 'pa-ambil') { r = M.ambilPA(); } else if (a[0] === 'pa-tugas') { r = M.setTugas(a[1]); } else if (a[0] === 'pa-tegur') { r = M.tegurPA(); } else if (a[0] === 'pa-henti') { r = M.berhentiPA(); } else { return; }
    if (U.toast) { U.toast(r.ok ? r.mesej : r.ralat, r.ok && r.dilantik !== false ? 'ok' : 'ralat'); } if (U.render) { U.render(); }
  });
  W.NusaPegawaiUI = { kad: kad };
})(window);
/* js/sampingan.js */
;/* ==========================================================================
   Nusa Politik — js/sampingan.js   (v7.64)
   Aktiviti Sampingan: pemain melabur modal dalam Syarikat Kecil atau NGO Komuniti untuk pendapatan sampingan.
     - Syarikat Kecil : pulangan bulanan lebih tinggi (selepas tempoh matang), tetapi menaikkan Risiko Konflik Kepentingan
                        (lebih tinggi jika memegang jawatan kerajaan) dan boleh rugi pada bulan tertentu.
     - NGO Komuniti   : pulangan kecil, tetapi membina Reputasi Komuniti, Modal Sosial dan sokongan akar umbi.
   Satu pelaburan sebulan (2 AP). Jumlah modal aktif dihadkan (HAD_MODAL). Kos pelaburan ditolak daripada Dana (p.myr).
   State: p.sampingan = { pelaburan:[{ jenis, modal, idx }], pendapatan, konflik, komuniti, terakhir, jumlah, sejarah }
   Disambung ke: Integriti (skor, risiko tadbir urus), Etika (modal sosial), Kabinet (jawatan kerajaan).
   ANDAIAN: semua angka (modal, hasil, tempoh matang, risiko) ialah penyeimbang simulasi, bukan data perniagaan sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSampingan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function KJ() { return modul('MyPolitikKerjaya', 'kerjaya.js'); }      // v8.12: Peniaga / Kontraktor + jawatan kerajaan
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var rngLalai = null;
  function rng(o, p) { return (o && o.rng) || rngLalai || S().rngBerbenih(String(p && p.id) + '|' + (p && p.tahun) + '|' + (p && p.bulan) + '|sampingan'); }

  var CONFIG = {
    AP: 2, HAD_MODAL: 20000, MATANG: 3,                                   // bulan sebelum pulangan bermula
    JENIS: {
      syarikat: { nama: 'Syarikat Kecil (perniagaan)', ikon: '🏪', hasil: 0.035, ketidaktentuan: 0.4, peluangRugi: 0.08, konflik: 1.5, konflikKerajaan: 2.5,
                  huraian: 'Dana masuk setiap bulan selepas modal matang. Risiko Integriti jika memegang jawatan kerajaan.',
                  peringkat: { asas: { nama: 'Modal Asas', modal: 5000 }, sederhana: { nama: 'Modal Sederhana', modal: 15000 } } },
      ngo:      { nama: 'NGO Komuniti', ikon: '🤝', hasil: 0.015, ketidaktentuan: 0, peluangRugi: 0, komuniti: 4, akarUmbi: 1,
                  huraian: 'Kurang untung, tetapi membina Reputasi Komuniti dan Modal Sosial serta sokongan akar umbi.',
                  peringkat: { asas: { nama: 'Asas', modal: 2000 }, besar: { nama: 'Besar', modal: 6000 } } }
    },
    KONFLIK: { awal: 10, susut: 1, ambang: 70, selepasKes: 40, kesanSkor: -4, kesanRisiko: 8, kesanReputasi: -2 },
    KOMUNITI: { awal: 20, susut: 1, tinggi: 60, bonusReputasi: 1 },
    JUAL: { matang: 0.9, awal: 0.8 },
    RUGI: 0.10                                                              // pecahan modal syarikat yang hilang pada bulan rugi
  };

  function dasar0() { return { pelaburan: [], pendapatan: 0, konflik: CONFIG.KONFLIK.awal, komuniti: CONFIG.KOMUNITI.awal, terakhir: -999, jumlah: 0, sejarah: [] }; }
  function getSampingan(p) {
    var b = dasar0(), d = p && p.sampingan && typeof p.sampingan === 'object' ? p.sampingan : {};
    for (var f in b) { if (d[f] === undefined) { d[f] = b[f]; } }
    if (!Array.isArray(d.pelaburan)) { d.pelaburan = []; }
    return d;
  }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rekod(d, p, mesej) { d.sejarah = (d.sejarah || []).concat([{ mesej: mesej, tahun: p.tahun, bulan: p.bulan }]).slice(-10); }
  function simpan(d, kesan, opts) {
    opts = opts || {};
    var patch = { sampingan: d };
    if (opts.patch) { for (var f in opts.patch) { patch[f] = opts.patch[f]; } }
    return S().applyEffects(kesan || {}, { kiraTindakan: false, pindahan: !!opts.pindahan, patch: patch, log: opts.log });
  }
  function pegangKerajaan(p) { var K = KB(); return !!(K && K.getKabinet(p).hasGovernmentRole); }
  function aktif(p) {
    if (!p || p.tamat) { return false; }
    var E = ET(); if (E && E.getEtika(p).status === 'dipecat') { var Bs = modul('MyPolitikBebas', 'bebas.js'); return !!(Bs && Bs.statusBebas && Bs.statusBebas(p).length); }   // v16.56 (baris 182): wakil rakyat Bebas dibenarkan
    return true;
  }
  function modalAktif(d) { return d.pelaburan.reduce(function (s, x) { return s + x.modal; }, 0); }
  function pendapatanBulanan(d, p) {
    var now = idx(p);
    return Math.round(d.pelaburan.reduce(function (s, x) { return s + (now - x.idx >= CONFIG.MATANG ? x.modal * CONFIG.JENIS[x.jenis].hasil : 0); }, 0));
  }

  function boleh(p, jenis, aras) {
    var j = CONFIG.JENIS[jenis], a = j && j.peringkat[aras], d = getSampingan(p);
    if (!j || !a) { return { boleh: false, sebab: 'Aktiviti tidak sah.' }; }
    if (!aktif(p)) { return { boleh: false, sebab: 'Tidak tersedia.' }; }
    if (d.terakhir === idx(p)) { return { boleh: false, sebab: 'Satu aktiviti sebulan sudah digunakan.' }; }
    if (modalAktif(d) + a.modal > CONFIG.HAD_MODAL) { return { boleh: false, sebab: 'Melebihi had modal RM ' + CONFIG.HAD_MODAL.toLocaleString('ms-MY') + '.' }; }
    if ((Number(p.ap) || 0) < CONFIG.AP) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + CONFIG.AP + ').' }; }
    if ((Number(p.myr) || 0) < a.modal) { return { boleh: false, sebab: 'Dana tidak mencukupi (RM ' + a.modal.toLocaleString('ms-MY') + ').' }; }
    return { boleh: true, sebab: '' };
  }
  function laburkan(jenis, aras) {
    var p = S().loadPlayer(), b = boleh(p, jenis, aras);
    if (!b.boleh) { return { ok: false, ralat: b.sebab }; }
    var j = CONFIG.JENIS[jenis], a = j.peringkat[aras], d = getSampingan(p);
    d.pelaburan.push({ jenis: jenis, modal: a.modal, idx: idx(p) }); d.terakhir = idx(p);
    rekod(d, p, j.nama + ': ' + a.nama);
    var res = simpan(d, { myr: -a.modal, ap: -CONFIG.AP }, { log: { tindakan: 'sampingan_labur', nama: 'Aktiviti Sampingan: ' + j.nama + ' (' + a.nama + ')', peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: j.nama + ': modal RM ' + a.modal.toLocaleString('ms-MY') + ' dilaburkan. Pulangan bermula selepas ' + CONFIG.MATANG + ' bulan.' } : { ok: false, ralat: res.ralat };
  }

  /** v17.24 (baris 402): jual atau tutup satu pelaburan. Selepas matang 90% modal dipulangkan, sebelum itu 80%. Tiada syarikat lagi = risiko konflik kembali ke paras asal. */
  function nilaiJual(p, x) { return Math.round(x.modal * (idx(p) - x.idx >= CONFIG.MATANG ? CONFIG.JUAL.matang : CONFIG.JUAL.awal)); }
  function jual(i, jenis) {
    var p = S().loadPlayer(), d = getSampingan(p), x, n = 0, nm = '', ada = 0, ambil = d.pelaburan.filter(function (z, k) { return jenis ? z.jenis === jenis : k === Number(i); }); if (!ambil.length) { return { ok: false, ralat: 'Pelaburan tidak dijumpai.' }; }
    ambil.forEach(function (z) { n += nilaiJual(p, z); nm = CONFIG.JENIS[z.jenis].nama; }); x = ambil[0]; d.pelaburan = d.pelaburan.filter(function (z) { return ambil.indexOf(z) < 0; }); d.pelaburan.forEach(function (z) { ada += z.jenis === 'syarikat' ? 1 : 0; });
    if (x.jenis === 'syarikat' && !ada) { d.konflik = Math.min(d.konflik, CONFIG.KONFLIK.awal); } rekod(d, p, 'Dijual: ' + nm); var r = simpan(d, { myr: n }, { pindahan: true, log: { tindakan: 'sampingan_jual', nama: 'Jual: ' + nm, peringkat: 'ahli' } });
    return r.ok ? { ok: true, jumlah: n, mesej: nm + ' dijual pada harga RM ' + n.toLocaleString('en') + '.' + (x.jenis === 'syarikat' && !ada ? ' Tiada lagi konflik kepentingan daripada syarikat sampingan.' : '') } : { ok: false, ralat: r.ralat };
  }
  function jualSemua(jenis) { return jual(null, jenis); }

  function prosesBulan(o) {
    var ev = [], p = S() && S().loadPlayer();
    if (!p || p.tamat || !aktif(p)) { return { peristiwa: ev }; }
    var d = getSampingan(p), kjKonflik = KJ() && KJ().konflikBulanan ? KJ().konflikBulanan(p) : 0;
    if (!d.pelaburan.length && !kjKonflik && d.konflik <= CONFIG.KONFLIK.awal && d.komuniti <= CONFIG.KOMUNITI.awal) { return { peristiwa: ev }; }
    if (kjKonflik) { d.konflik = clamp(d.konflik + kjKonflik, 0, 100); }                     // v8.12: kontrak perniagaan semasa memegang jawatan kerajaan
    var r = rng(o, p), now = idx(p), kes = { myr: 0 }, patch = null, kerajaan = pegangKerajaan(p), kc = CONFIG.KONFLIK, ngoAda = false, akarUmbi = 0, untung = 0, rugiMsg = '';
    d.pelaburan.forEach(function (x) {
      var j = CONFIG.JENIS[x.jenis], matang = now - x.idx >= CONFIG.MATANG;
      if (x.jenis === 'syarikat') {
        d.konflik = clamp(d.konflik + (x.modal / 5000) * (kerajaan ? j.konflikKerajaan : j.konflik) * 0.5, 0, 100);
        if (matang) {
          if (r() < j.peluangRugi) { var rugi = Math.round(x.modal * CONFIG.RUGI); kes.myr -= rugi; rugiMsg = 'Syarikat sampingan anda rugi RM ' + rugi.toLocaleString('ms-MY') + ' bulan ini.'; }
          else { untung += x.modal * j.hasil * (1 - j.ketidaktentuan / 2 + r() * j.ketidaktentuan); }
        }
      } else if (matang) { untung += x.modal * j.hasil; }
      if (x.jenis === 'ngo') { ngoAda = true; akarUmbi += j.akarUmbi * (x.modal / 2000) * 0.5; d.komuniti = clamp(d.komuniti + j.komuniti * (x.modal / 2000) * 0.5, 0, 100); }
    });
    untung = Math.round(untung); kes.myr += untung; d.pendapatan = untung;
    if (ngoAda) { akarUmbi = clamp(Math.round(akarUmbi), 1, 2); kes.kesetiaan = { akarUmbi: akarUmbi }; var E = ET(); if (E) { var e = E.getEtika(p); e.modal = clamp(e.modal + 1, 0, E.CONFIG.KEMASAN_MODAL_MAKS); patch = { etika: e }; } if (d.komuniti >= CONFIG.KOMUNITI.tinggi) { kes.reputasi = CONFIG.KOMUNITI.bonusReputasi; } }
    d.konflik = clamp(d.konflik - CONFIG.KONFLIK.susut, 0, 100); d.komuniti = clamp(d.komuniti - CONFIG.KOMUNITI.susut, 0, 100);
    if (rugiMsg) { ev.push({ jenis: 'sampingan', mesej: rugiMsg }); }
    var I = IG();
    if (d.konflik >= kc.ambang) {
      d.konflik = kc.selepasKes; rekod(d, p, 'Konflik kepentingan dibangkitkan');
      if (I) { I.ubahSkor(kc.kesanSkor, 'Konflik kepentingan (syarikat sampingan)'); if (kerajaan && I.tambahRisiko) { I.tambahRisiko(kc.kesanRisiko, 'syarikat sampingan berurusan dengan pihak berkaitan'); } }
      kes.reputasi = (kes.reputasi || 0) + kc.kesanReputasi;
      ev.push({ jenis: 'sampingan', mesej: (d.pelaburan.length ? 'Syarikat sampingan anda' : 'Kontrak perniagaan anda') + ' dipersoalkan kerana konflik kepentingan (Integriti Parti ' + kc.kesanSkor + ', Reputasi ' + kc.kesanReputasi + ').' });
    }
    if (untung > 0 && !rugiMsg) { ev.push({ jenis: 'sampingan', mesej: 'Pendapatan sampingan bulan ini: +RM ' + untung.toLocaleString('ms-MY') + '.' }); }
    simpan(d, kes, { patch: patch });
    return { peristiwa: ev };
  }

  function ringkasan(p) {
    var d = getSampingan(p), now = idx(p);
    return { aktif: aktif(p), pendapatan: pendapatanBulanan(d, p), pendapatanTerakhir: d.pendapatan, konflik: Math.round(d.konflik), komuniti: Math.round(d.komuniti), modalAktif: modalAktif(d), hadModal: CONFIG.HAD_MODAL,
      sudahBulanIni: d.terakhir === now, kerajaan: pegangKerajaan(p), pelaburan: d.pelaburan.map(function (x) { return { jenis: x.jenis, modal: x.modal, baki: Math.max(0, CONFIG.MATANG - (now - x.idx)), jual: nilaiJual(p, x) }; }),
      jenis: Object.keys(CONFIG.JENIS).map(function (id) {
        var j = CONFIG.JENIS[id];
        return { id: id, nama: j.nama, ikon: j.ikon, huraian: j.huraian, peringkat: Object.keys(j.peringkat).map(function (a) { var b = boleh(p, id, a); return { aras: a, nama: j.peringkat[a].nama, modal: j.peringkat[a].modal, boleh: b.boleh, sebab: b.sebab }; }) };
      }), sejarah: d.sejarah || [] };
  }

  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || null; }, getSampingan: getSampingan, aktif: aktif, boleh: boleh, laburkan: laburkan, jual: jual, jualSemua: jualSemua, prosesBulan: prosesBulan, ringkasan: ringkasan };
});
/* js/gelaran.js */
;/* ==========================================================================
   Nusa Politik — js/gelaran.js   (v7.64)
   Anugerah & Gelaran Kebesaran (fiksyen permainan; kosmetik dengan kesan kecil, TIDAK boleh dibeli).
     1. Anugerah (3 tahap, atas prestasi): Pingat Khidmat Cemerlang, Darjah Setia Nusa, Darjah Kebesaran Nusa.
     2. Gelaran Kurniaan (awalan nama): "Dato'" dan "Tan Sri", dikurniakan secara fiksyen oleh pihak istana selepas
        tempoh berkhidmat pada tahap yang layak dengan rekod bersih.
          Dato'    : jawatan parti pangkat >= 9 (cth. Ketua Sayap Pusat) ATAU Menteri / Menteri Besar / Timbalan PM / PM; 36 bulan layak.
          Tan Sri  : sudah Dato', jawatan parti pangkat >= 10 (Naib Presiden dan ke atas) ATAU Perdana Menteri / Timbalan PM; 36 bulan layak; Integriti >= 70.
     Digantung = gelaran ditahan (tidak dipaparkan) sehingga status pulih; dipecat = gelaran ditarik balik (kekal).
   v13.13 (mockup "Gelaran & Pendidikan", dipersetujui):
     - Gelaran persekutuan dieja "Datuk" (bukan "Dato'"), seperti dipinta pengguna.
     - Tun: sudah Tan Sri, pernah Perdana Menteri sekurang-kurangnya 36 bulan (jumlah), Integriti >= 75, tiada hukuman disiplin; Reputasi +3.
     - Gelaran negeri (negeri cawangan): tahap 1 ADUN / EXCO 36 bulan, Integriti >= 60; tahap 2 MB / KM 36 bulan, Integriti >= 70.
       Sarawak 4 tahap: Datuk -> Datuk Amar (Timbalan Premier / Premier / Timbalan PM 36 bulan) -> Datuk Patinggi (Premier 24 bulan) -> Pehin Sri (Premier 60 bulan).
       v16.29 (maklum balas baris 121): Dato Sri (PNBS, kod 'ts') antara Datuk dan Datuk Amar: Menteri negeri 24 bulan, Integriti >= 65. Bukan syarat Datuk Amar.
       Setiap gelaran negeri Reputasi +2. Nama gelaran negeri dipermudahkan (andaian).
     - Awalan nama: persekutuan tertinggi -> negeri tertinggi -> "Dr." (PhD, js/pendidikan.js). "Datuk" persekutuan tidak diulang jika ada gelaran negeri;
       Tun memadai; di Sarawak Datuk Patinggi / Pehin Sri didahulukan.
   v13.30 (maklum balas pemain, mockup dipersetujui): gelaran negeri lain (kehormat), Reputasi +1 bagi 3 yang pertama (v17.29: had 3 negeri dibuang, baris 299).
     Khidmat persekutuan: Menteri Penuh / TPM / PM setiap 24 bulan; pimpinan parti pusat: Naib Presiden ke atas 36 bulan; Integriti >= 65.
     Negeri dipilih rawak; negeri yang dijelajah >= 6 kali (Jelajah Bahagian / Majlis Penerangan UMNO) berpeluang 3 kali ganda.
     Nama tahap 1 ikut negeri (dipermudahkan): Dato' / Datuk. Awalan nama tidak berubah. State: luar [{ negeri, nama, sebab, tahun, bulan }], bulanLuarF, bulanLuarP.
   State: p.gelaran = { bulanDato, bulanTan, dato, tansri, tun, bulanPM, negeri:{t1,t2,amar,patinggi,pehin}, bulanN1, bulanN2, bulanAmar, bulanPremier,
                        anugerah:{kod:{tahun,bulan}}, ditarik, sejarah }
   v14.55 (mockup "Gelaran Kebesaran ikut Negeri", dipersetujui): setiap negeri mempunyai tangga gelaran sebenar yang lazim
     dikurniakan (TANGGA: T1 Asas, T2 Khas, T3 Seri, T4 Tertinggi; negeri tanpa sesuatu tahap melangkaunya), dengan singkatan darjah.
     Gelaran disimpan SETIAP NEGERI (d.negeriN[Negeri] = { t1..t4, b1..b4 }) supaya gelaran lama kekal selepas pindah cawangan.
     Kiraan khidmat T1–T4 di negeri cawangan semasa. Wilayah Persekutuan: Ahli Parlimen WP / Menteri / PM-TPM.
     Gelaran Utama pada nama = gelaran negeri tertinggi (T4 > T3 > T2 > T1; sama tahap: negeri cawangan semasa), atau dipilih pemain (d.utama).
     Gelaran pasangan (Datin, Datin Seri, Datin Wira, Puan Sri, Toh Puan...) bagi pemain lelaki.
   v14.83 (pepijat dilaporkan pemain): penarikan balik kerana dipecat kini SETIAP ANUGERAH, bukan bendera kekal. Gelaran yang dimiliki
     semasa dipecat dipindah ke d.dilucut dan pembilang khidmat ditetapkan semula; gelaran yang dikurniakan selepas kembali aktif
     (cth. Datuk negeri lain) dipaparkan seperti biasa. Simpanan lama (ditarik: true) dipindah ikut tarikh dalam sejarah.
   v14.87 (maklum balas pemain baris 70, mockup dipersetujui): darjah kebesaran dikurnia Istana, bukan parti. Digantung / dipecat parti:
     gelaran KEKAL dipapar (kurniaan baharu masih ditangguh). Sabitan mahkamah (js/sprm.js, penjara): Istana menarik balik semua gelaran.
     Simpanan lama: gelaran yang ditarik balik kerana dipecat (v14.83–86) dipulihkan sekali (d.v87).
   ANDAIAN: nama, syarat dan tempoh ialah rekaan permainan; gelaran sebenar dikurniakan oleh Sultan/Yang di-Pertua Negeri, bukan parti atau kerajaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikGelaran = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function HY() { return modul('MyPolitikHayat', 'hayat.js'); }

  var CONFIG = {
    TAHUN_MULA: 2026, BULAN_LAYAK: 48, REPUTASI: 2,   // v14.95: 36 -> 48 bulan (maklum balas baris 78)
    PANGKAT_DATO: 9, PANGKAT_TAN: 10, INTEGRITI_TAN: 70,
    KERAJAAN_DATO: ['MENTERI_PENUH', 'MENTERI_BESAR', 'TIMBALAN_PM', 'PERDANA_MENTERI'],
    KERAJAAN_TAN: ['TIMBALAN_PM', 'PERDANA_MENTERI'],
    TUN: { bulanPM: 36, integriti: 75, reputasi: 3 },
    TAHAP_DATUK: 3,                                                                         // v13.88: syarat Dato' Seri / Datuk Amar / Tan Sri (maklum balas pemain)                                      // v13.13
    NEGERI: { bulan: 48, int1: 65, int2: 70, reputasi: 2, amar: 36, sri: 24, patinggi: 24, pehin: 60, int3: 65, int4: 75, mb4: 60, repT4: 3 },   // v14.55: int3 = T2 Khas, int4 / mb4 = T4 Tertinggi
    LUAR: { fed: 24, parti: 36, integriti: 65, had: 13, hadRep: 3, reputasi: 1, pangkat: 10, jelajah: 6, berat: 3, KERAJAAN: ['MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI'] },   // v13.30
    /* v14.95 (maklum balas baris 78, mockup dipersetujui): kurniaan Datuk ke atas hanya pada bulan istiadat tahunan, berpeluang.
       ANDAIAN: bulan istiadat setiap negeri ialah anggaran permainan (Hari Keputeraan Sultan / TYT; WP: Hari Wilayah; Persekutuan: Hari Keputeraan Agong, Jun). */
    ISTIADAT: { fed: 6, negeri: { Perlis: 5, Kedah: 6, Kelantan: 11, Terengganu: 4, Perak: 11, Pahang: 7, Selangor: 12, 'Negeri Sembilan': 1, Johor: 3, Melaka: 10, 'Pulau Pinang': 7, Sabah: 10, Sarawak: 10, 'Wilayah Persekutuan': 2 },
      asas: 0.35, tambah: 0.10, maks: 0.85, reputasi: 55, repTinggi: 70, intTinggi: 75, istana: 60 },
    ANUGERAH: [
      { kod: 'pingat', ikon: '🥉', nama: 'Pingat Khidmat Cemerlang', tahun: 3, integriti: 60, pangkat: 0, bersih: false, syarat: '3 tahun berkhidmat, Integriti ≥ 60' },
      { kod: 'setia',  ikon: '🥈', nama: 'Darjah Setia Nusa',         tahun: 6, integriti: 70, pangkat: 7, bersih: false, syarat: '6 tahun berkhidmat, jawatan Bahagian ke atas, Integriti ≥ 70' },
      { kod: 'kebesaran', ikon: '🥇', nama: 'Darjah Kebesaran Nusa',  tahun: 10, integriti: 80, pangkat: 8, bersih: true, syarat: '10 tahun berkhidmat, jawatan Pusat, Integriti ≥ 80, tiada hukuman disiplin' }
    ]
  };

  function dasar0() { return { bulanDato: 0, bulanTan: 0, dato: null, tansri: null, tun: null, bulanPM: 0, negeri: {}, bulanN1: 0, bulanN2: 0, bulanAmar: 0, bulanPremier: 0, luar: [], bulanLuarF: 0, bulanLuarP: 0, anugerah: {}, ditarik: false, dilucut: [], sejarah: [] }; }
  function getGelaran(p) {
    var b = dasar0(), d = p && p.gelaran && typeof p.gelaran === 'object' ? p.gelaran : {};
    for (var f in b) { if (d[f] === undefined) { d[f] = b[f]; } }
    if (!d.anugerah || typeof d.anugerah !== 'object') { d.anugerah = {}; }
    if (!d.negeri || typeof d.negeri !== 'object') { d.negeri = {}; }
    migrasiNegeri(p, d);
    if (!Array.isArray(d.dilucut)) { d.dilucut = []; }
    if (d.ditarik === true) { d.ditarik = null; }       // v14.87: simpanan sebelum v14.83: gelaran hanya disembunyikan (tiada yang perlu dilucut)
    if (!d.v87) { pulihDipecat(d); }                    // v14.87: pulih gelaran yang ditarik balik kerana dipecat
    return d;
  }
  /** v14.87: kembalikan gelaran dalam d.dilucut (semuanya akibat dipecat sebelum v14.87). Gelaran yang sudah diperoleh semula tidak digandakan. */
  function pulihDipecat(d) {
    d.v87 = 1; var kekal = [], n = 0;
    (d.dilucut || []).forEach(function (x) {
      if (x.sebab === 'sabitan') { kekal.push(x); return; }
      var t = { tahun: x.tahun || 0, bulan: 1, pulih: true }, ok = false;
      if (x.jenis === 'persekutuan') { var f = { 'Tun': 'tun', 'Tan Sri': 'tansri', 'Datuk': 'dato' }[x.nama]; if (f) { if (!d[f]) { d[f] = t; } ok = true; } }
      else if (x.jenis === 'anugerah') { var a = CONFIG.ANUGERAH.filter(function (z) { return z.nama === x.nama; })[0]; if (a) { if (!d.anugerah[a.kod]) { d.anugerah[a.kod] = t; } ok = true; } }
      else if (x.jenis === 'negeri' && x.kehormat) { var ngL = namaNegeri(x.negeri) || x.negeri; if (!(d.luar || []).some(function (z) { return (namaNegeri(z.negeri) || z.negeri) === ngL; })) { d.luar = (d.luar || []).concat([{ negeri: ngL, nama: x.nama, sebab: 'pulih', tahun: t.tahun, bulan: 1 }]); } ok = true; }
      else if (x.jenis === 'negeri') {
        var ng = namaNegeri(x.negeri) || x.negeri, kod = ['t1', 'ts', 't2', 't3', 't4'].filter(function (k) { var tn = tahapNama(ng, k); return tn && tn.nama === x.nama; })[0];
        if (ng && kod) { d.negeriN = d.negeriN || {}; d.negeriN[ng] = d.negeriN[ng] || {}; if (!d.negeriN[ng][kod]) { d.negeriN[ng][kod] = t; } ok = true; }
      }
      if (ok) { n += 1; } else { kekal.push(x); }
    });
    d.dilucut = kekal; if (n) { d.ditarik = null; d.pulihBaru = n; }
  }
  function idxTB(o) { return o ? (parseInt(o.tahun, 10) || 0) * 12 + (parseInt(o.bulan, 10) || 1) : 0; }
  /** v14.83: lucutkan gelaran / anugerah yang dikurniakan pada atau sebelum indeks bulan `had` (semua jika had = Infinity). */
  function lucut(d, had, tarikh) {
    var out = [], sebelum = function (o) { return o && idxTB(o) <= had; };
    [['tun', 'Tun'], ['tansri', 'Tan Sri'], ['dato', 'Datuk']].forEach(function (x) { if (sebelum(d[x[0]])) { out.push({ nama: x[1], jenis: 'persekutuan', tahun: d[x[0]].tahun }); d[x[0]] = null; } });
    Object.keys(d.negeriN || {}).forEach(function (ng) {
      var rk = d.negeriN[ng];
      ['t4', 't3', 't2', 'ts', 't1'].forEach(function (k) { if (sebelum(rk[k])) { var t = tahapNama(ng, k); out.push({ nama: t ? t.nama : k, jenis: 'negeri', negeri: ng, tahun: rk[k].tahun }); delete rk[k]; rk['b' + k.slice(1)] = 0; } });
    });
    d.luar = (d.luar || []).filter(function (x) { if (sebelum(x)) { out.push({ nama: x.nama, jenis: 'negeri', negeri: namaNegeri(x.negeri) || x.negeri, tahun: x.tahun, kehormat: true }); return false; } return true; });
    Object.keys(d.anugerah || {}).forEach(function (k) { if (sebelum(d.anugerah[k])) { var a = CONFIG.ANUGERAH.filter(function (z) { return z.kod === k; })[0]; out.push({ nama: a ? a.nama : k, jenis: 'anugerah', tahun: d.anugerah[k].tahun }); delete d.anugerah[k]; } });
    if (d.utama && !(d.utama === 'FED' && (d.dato || d.tansri)) && !gelaranNegeriSemua(d).some(function (x) { return x.negeri + '|' + x.kod === d.utama; })) { d.utama = null; }
    out.forEach(function (x) { x.ditarik = tarikh; });
    d.dilucut = (d.dilucut || []).concat(out).slice(-20);
    return out;
  }

  /** v14.55: pindah gelaran negeri lama (d.negeri tanpa nama negeri + pembilang bulanN*) ke d.negeriN[negeri cawangan semasa]. */
  function migrasiNegeri(p, d) {
    if (d.negeriN && typeof d.negeriN === 'object') { return; }
    d.negeriN = {};
    var o = d.negeri || {}, ng = negeriKini(p), sw = ng === 'Sarawak';
    if (!ng) { return; }
    var r = rekNegeri(d, ng), ada = tangga(ng).map(function (x) { return x.kod; });
    if (o.t1) { r.t1 = o.t1; }
    if (sw) { if (o.amar) { r.t2 = o.amar; } if (o.patinggi) { r.t3 = o.patinggi; } if (o.pehin) { r.t4 = o.pehin; } r.b2 = d.bulanAmar || 0; r.b3 = d.bulanPremier || 0; }
    else { if (o.t2 && ada.indexOf('t3') >= 0) { r.t3 = o.t2; } r.b2 = d.bulanN2 || 0; r.b3 = d.bulanN2 || 0; }
    r.b1 = d.bulanN1 || 0;
    if (!Object.keys(r).some(function (k) { return /^t/.test(k) || r[k]; })) { delete d.negeriN[ng]; }
  }
  function simpan(d, kesan, opts) {
    opts = opts || {};
    return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: { gelaran: d }, log: opts.log });
  }
  function rekod(d, p, mesej) { d.sejarah = (d.sejarah || []).concat([{ mesej: mesej, tahun: p.tahun, bulan: p.bulan }]).slice(-10); }
  function pangkatSemasa(p) { var H = HY(), t = H && H.jawatanTertinggiSemasa ? H.jawatanTertinggiSemasa(p) : null; return t ? t.pangkat : 0; }
  function tahapKerajaan(p) { var K = KB(), k = K ? K.getKabinet(p) : null; return k && k.hasGovernmentRole ? k.roleLevel : 'NONE'; }
  function statusEtika(p) { var E = ET(); return E ? E.getEtika(p).status : 'baik'; }
  function skorIntegriti(p) { var I = IG(); return I ? I.getIntegriti(p).skor : 70; }
  function tahunBerkhidmat(p) { var m = p && p.dinasti && Number(p.dinasti.tahunMula) ? Number(p.dinasti.tahunMula) : CONFIG.TAHUN_MULA; return Math.max(0, (parseInt(p.tahun, 10) || m) - m); }   // v14.18: waris dinasti
  /** v13.88: bilangan gelaran tahap Datuk (Datuk persekutuan + gelaran negeri). v17.00 (baris 350): setiap gelaran negeri dikira, termasuk dua gelaran daripada negeri yang sama (Dato' dan Dato' Pahlawan). */
  function kiraDatuk(d) {
    var nN = d.negeriN || {}; return (d.dato ? 1 : 0) + gelaranNegeriSemua(d).reduce(function (a, x) { var r = nN[x.negeri] || {}, n = ['t1', 'ts', 't2', 't3', 't4'].filter(function (k) { return r[k] && tahapNama(x.negeri, k); }).length; return a + Math.max(1, n); }, 0);
  }
  function cukupDatuk(d) { return kiraDatuk(d) >= CONFIG.TAHAP_DATUK; }
  function bersihRekod(p) { var E = ET(); return !E || (E.getEtika(p).salah || 0) === 0; }

  function layakDato(p) { return pangkatSemasa(p) >= CONFIG.PANGKAT_DATO || CONFIG.KERAJAAN_DATO.indexOf(tahapKerajaan(p)) >= 0; }
  function layakTan(p) { return pangkatSemasa(p) >= CONFIG.PANGKAT_TAN || CONFIG.KERAJAAN_TAN.indexOf(tahapKerajaan(p)) >= 0; }

  /* v14.95: istiadat tahunan */
  function bulanIstiadat(ng) { var I = CONFIG.ISTIADAT, k = Object.keys(I.negeri); if (!ng) { return I.fed; } for (var i = 0; i < k.length; i++) { if (k[i].toLowerCase() === String(ng).toLowerCase()) { return I.negeri[k[i]]; } } return /wilayah/i.test(String(ng)) ? I.negeri['Wilayah Persekutuan'] : I.fed; }
  function peluangIstiadat(p) {
    var I = CONFIG.ISTIADAT, n = I.asas, K0 = KB(), kb = K0 ? K0.getKabinet(p) : null, KR = modul('MyPolitikKerabat', 'kerabat.js'), x = KR && KR.getKB ? KR.getKB(p) : null;
    if ((Number(p.reputasi) || 0) >= I.repTinggi) { n += I.tambah; }
    if (skorIntegriti(p) >= I.intTinggi) { n += I.tambah; }
    if (kb && kb.hasGovernmentRole && ['EXCO_NEGERI', 'MENTERI_BESAR', 'MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI'].indexOf(kb.roleLevel) >= 0) { n += I.tambah; }
    if (x && x.istana >= I.istana) { n += I.tambah; }
    var BDi = modul('MyPolitikBadan', 'badan.js'); if (BDi && BDi.bonusIstiadat) { n += BDi.bonusIstiadat(p); }   // v15.04: Majlis Hal Ehwal Kedaulatan Raja-Raja
    return Math.min(I.maks, Math.round(n * 100) / 100);
  }
  /** Layak & bulan istiadat: undi sekali (rng). Pulang true jika dikurnia. Tidak terpilih: d.istiadat[kunci] = tahun (cuba tahun depan). */
  function istiadat(p, d, kunci, ng, r) {
    if (d.tolak || Number(p.bulan) !== bulanIstiadat(ng)) { return false; }   // v16.29: pemain menolak gelaran baharu
    d.istiadat = d.istiadat || {}; if (d.istiadat[kunci] === p.tahun) { return false; }
    d.istiadat[kunci] = p.tahun; d._ubahIst = true; return r() < peluangIstiadat(p);
  }
  /** v14.95: status senarai calon untuk kad Gelaran. */
  function infoIstiadat(p, d, ng, rk) {
    var N = CONFIG.NEGERI, skor = skorIntegriti(p), rep = cukupReputasi(p), luarNg = (d.luar || []).some(function (x) { return namaNegeri(x.negeri) === ng; });
    var KRb = modul('MyPolitikKerabat', 'kerabat.js'), bN = (KRb && KRb.bulanGelaran && ng ? KRb.bulanGelaran(p, ng) : null) || N.bulan;
    var calonN = !!ng && !(rk && rk.t1) && !luarNg && (Number(rk && rk.b1) || 0) >= bN && skor >= N.int1 && rep;
    var calonF = !d.dato && (Number(d.bulanDato) || 0) >= CONFIG.BULAN_LAYAK && rep;
    return { peluang: Math.round(peluangIstiadat(p) * 100), reputasi: CONFIG.ISTIADAT.reputasi, bulanLayak: CONFIG.BULAN_LAYAK,
      negeri: { calon: calonN, bulan: bulanIstiadat(ng), cuba: !!(d.istiadat && d.istiadat[ng + '|t1'] === p.tahun) },
      fed: { calon: calonF, bulan: CONFIG.ISTIADAT.fed, cuba: !!(d.istiadat && d.istiadat.dato === p.tahun) } };
  }
  function cukupReputasi(p) { return (Number(p.reputasi) || 0) >= CONFIG.ISTIADAT.reputasi; }
  function SWp(p) { return !!p && /^(PBB|PRS|SUPP|PDP|PSB)$/.test(p.parti || ''); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function PD() { return modul('MyPolitikPendidikan', 'pendidikan.js'); }

  /* v14.55: tangga gelaran sebenar setiap negeri [kod, nama, singkatan darjah]. Sumber: senarai darjah kebesaran negeri (Wikipedia). */
  var TANGGA = {
    'Johor':               [['t1', "Dato'", 'DPMJ'], ['t3', "Dato'", 'SPMJ']],
    'Kedah':               [['t1', "Dato'", 'DSDK'], ['t2', "Dato' Wira", 'DGMK'], ['t3', "Dato' Seri", 'SSDK'], ['t4', "Dato' Seri Diraja", 'SHMS']],
    'Kelantan':            [['t1', "Dato'", 'DPMK'], ['t3', "Dato'", 'SPMK']],
    'Melaka':              [['t1', 'Datuk', 'DMSM'], ['t2', 'Datuk Wira', 'DCSM'], ['t3', 'Datuk Seri', 'DGSM'], ['t4', 'Datuk Seri Utama', 'DUNM']],
    'Negeri Sembilan':     [['t1', "Dato'", 'DPNS'], ['t3', "Dato' Seri", 'SSNS'], ['t4', "Dato' Seri Utama", 'SUNS']],
    'Pahang':              [['t1', "Dato'", 'DIMP'], ['t2', "Dato' Indera", 'SIMP'], ['t3', "Dato' Sri", 'SSAP'], ['t4', "Dato' Sri Diraja", 'SDSA']],
    'Pulau Pinang':        [['t1', 'Datuk', 'DMPN'], ['t3', 'Datuk Seri', 'DGPN'], ['t4', 'Datuk Seri Utama', 'DUPN']],
    'Perak':               [['t1', "Dato'", 'DPMP'], ['t2', "Dato' Pahlawan", 'DPTS'], ['t3', "Dato' Seri", 'SPMP'], ['t4', "Dato' Seri Diraja", 'SPSN']],
    'Perlis':              [['t1', "Dato'", 'DPMP'], ['t2', "Dato' Wira", 'DWSJ'], ['t3', "Dato' Seri", 'SPMP'], ['t4', "Dato' Seri Diraja", 'SSPJ']],
    'Sabah':               [['t1', 'Datuk', 'PGDK'], ['t3', 'Datuk Seri Panglima', 'SPDK']],
    'Sarawak':             [['t1', 'Datuk', 'PGBK'], ['ts', 'Dato Sri', 'PNBS'], ['t2', 'Datuk Amar', 'DA'], ['t3', 'Datuk Patinggi', 'DP'], ['t4', 'Pehin Sri', 'SBS']],
    'Selangor':            [['t1', "Dato'", 'DPMS'], ['t2', "Dato' Setia", 'SSIS'], ['t3', "Dato' Seri", 'SPMS']],
    'Terengganu':          [['t1', "Dato'", 'DPMT'], ['t3', "Dato' Seri", 'SSMT'], ['t4', "Dato' Seri Utama", 'SUMZ']],
    'Wilayah Persekutuan': [['t1', 'Datuk', 'PMW'], ['t3', 'Datuk Seri', 'SMW'], ['t4', 'Datuk Seri Utama', 'SUMW']]
  };
  var PANGKAT_T = { t1: 1, ts: 1.5, t2: 2, t3: 3, t4: 4 };
  var WP = 'Wilayah Persekutuan';
  function namaNegeri(n) { var l = String(n || '').toLowerCase(), k = Object.keys(TANGGA); for (var i = 0; i < k.length; i++) { if (k[i].toLowerCase() === l) { return k[i]; } } return ''; }
  /** Negeri gelaran pemain (cawangan semasa; parti Sarawak = Sarawak). */
  function negeriKini(p) { return SWp(p) ? 'Sarawak' : namaNegeri(p && p.negeri); }
  function negeriSendiri(p) { return negeriKini(p).toLowerCase(); }
  function tangga(ng) { return (TANGGA[ng] || TANGGA['Selangor']).map(function (x) { return { kod: x[0], nama: x[1], darjah: x[2] }; }); }
  function tahapNama(ng, kod) { var t = tangga(ng).filter(function (x) { return x.kod === kod; })[0]; return t || null; }
  /** v13.13 / v14.55: tangga gelaran negeri cawangan semasa. */
  function tanggaNegeri(p) { return tangga(negeriKini(p) || 'Selangor'); }
  /** v13.30: nama gelaran tahap 1 bagi setiap negeri (gelaran kehormat negeri lain); v14.55: ikut TANGGA. */
  var NEGERI_LUAR = {};
  Object.keys(TANGGA).forEach(function (n) { if (n !== WP) { NEGERI_LUAR[n] = TANGGA[n][0][1]; } });
  function pilihNegeriLuar(p, d, rng) {
    var sendiri = negeriSendiri(p), ada = (d.luar || []).map(function (x) { return x.negeri; });
    var U = modul('MyPolitikUMNO', 'umno.js'), jl = U && U.kiraJelajahNegeri ? U.kiraJelajahNegeri(p) : {};
    var calon = Object.keys(NEGERI_LUAR).filter(function (n) { return n.toLowerCase() !== sendiri && ada.indexOf(n) < 0 && !(d.negeriN && d.negeriN[n] && d.negeriN[n].t1); });
    if (!calon.length) { return null; }
    var berat = calon.map(function (n) { return (jl[n] || 0) >= CONFIG.LUAR.jelajah ? CONFIG.LUAR.berat : 1; }), jum = berat.reduce(function (a, b) { return a + b; }, 0), t = (rng || Math.random)() * jum;
    for (var i = 0; i < calon.length; i++) { t -= berat[i]; if (t < 0) { return calon[i]; } }
    return calon[calon.length - 1];
  }
  /** v14.55: rekod satu negeri ({ t1..t4, b1..b4 }). */
  function rekNegeri(d, ng) { d.negeriN = d.negeriN || {}; var r = d.negeriN[ng] = d.negeriN[ng] || {}; ['b1', 'b2', 'b3', 'b4'].forEach(function (k) { r[k] = Number(r[k]) || 0; }); return r; }
  /** v14.55: semua gelaran negeri dimiliki (tertinggi setiap negeri; gelaran kehormat = T1). [{ negeri, kod, nama, darjah, pangkat, tahun }] */
  function gelaranNegeriSemua(d) {
    var out = {}, nN = d.negeriN || {};
    Object.keys(nN).forEach(function (ng) {
      ['t4', 't3', 't2', 'ts', 't1'].some(function (k) {
        if (!nN[ng][k] || !tahapNama(ng, k)) { return false; }
        var t = tahapNama(ng, k); out[ng] = { negeri: ng, kod: k, nama: t.nama, darjah: t.darjah, pangkat: PANGKAT_T[k], tahun: nN[ng][k].tahun }; return true;
      });
    });
    (d.luar || []).forEach(function (x) { var ng = namaNegeri(x.negeri); if (ng && !out[ng] && TANGGA[ng]) { out[ng] = { negeri: ng, kod: 't1', nama: TANGGA[ng][0][1], darjah: TANGGA[ng][0][2], pangkat: 1, tahun: x.tahun, kehormat: true }; } });
    return Object.keys(out).map(function (k) { return out[k]; });
  }
  /** v14.55: gelaran negeri pada nama: pilihan pemain (d.utama = 'Negeri|kod') jika masih sah, atau tertinggi (sama tahap: negeri semasa). */
  function gelaranUtama(p, d) {
    var semua = gelaranNegeriSemua(d), kini = negeriKini(p);
    if (!semua.length) { return null; }
    if (d.utama) { var pl = semua.filter(function (x) { return x.negeri + '|' + x.kod === d.utama; })[0]; if (pl) { return pl; } }
    semua.sort(function (a, b) { return (b.pangkat - a.pangkat) || ((b.negeri === kini ? 1 : 0) - (a.negeri === kini ? 1 : 0)) || ((a.tahun || 0) - (b.tahun || 0)); });
    return semua[0];
  }
  function negeriTertinggi(p, d) { var u = gelaranUtama(p, d); return u ? u.nama : ''; }
  /** Awalan nama, cth. "Datuk ", "Tan Sri Dato' Seri Dr. ", "Tun Dr. ". Gelaran kosong jika ditahan atau ditarik; "Dr." kekal. */
  /** v16.30: panggilan agama yang boleh dipilih: lulusan Pengajian Islam (Diploma ke atas). Tuan Guru: lelaki, 50 tahun ke atas, Reputasi 70. ANDAIAN: syarat permainan, bukan anugerah rasmi. */
  function senaraiUlama(p) {
    var B = modul('MyPolitikBadan', 'badan.js'), pd = p && p.pendidikan || {}, isl = (pd.bidang === 'islam' && pd.tahap && pd.tahap !== 'spm') || !!(B && B.bidangIslam && B.bidangIslam(p)); if (!isl) { return []; }
    var HYu = modul('MyPolitikHayat', 'hayat.js'), u = (HYu && HYu.umurSemasa && p.tahun ? HYu.umurSemasa(p) : 0) || parseInt(p.demografik && p.demografik.umur != null ? p.demografik.umur : p.umur, 10) || 0, l = !/^p/i.test(String(p.jantina || '')) && !/^p/i.test(String((p.demografik && p.demografik.jantina) || ''));
    return l ? (u >= 50 && (Number(p.reputasi) || 0) >= 70 ? ['Ustaz', 'Tuan Guru'] : ['Ustaz']) : ['Ustazah'];
  }
  function setUlama(v) { var p = S() && S().loadPlayer(), d; if (!p || (v && senaraiUlama(p).indexOf(v) < 0)) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } d = getGelaran(p); d.ulama = v || null; var h = simpan(d, {}); return h.ok ? { ok: true, mesej: 'Gelaran dikemas kini.' } : { ok: false, ralat: h.ralat }; }
  function awalan(p) {
    var d = getGelaran(p), P = PD(), dr = (P && P.awalanProf ? P.awalanProf(p) : []).concat([P && P.dr && P.dr(p) ? 'Dr.' : '']).filter(function (z) { return z && !new RegExp('^' + z.replace('.', '\\.?') + '\\s', 'i').test(String(p.nama || '')); }).join(' '), fed = '', u = null, neg = '', bah;
    fed = d.tun ? 'Tun' : d.tansri ? 'Tan Sri' : d.dato ? 'Datuk' : ''; u = d.utama === 'FED' && fed ? null : gelaranUtama(p, d); neg = u ? u.nama : '';   // v16.05: 'FED' = gelaran persekutuan sahaja; v14.87: kekal walaupun digantung / dipecat parti
    if (fed === 'Tun') { bah = ['Tun', u && u.negeri === 'Sarawak' && u.kod === 't4' ? neg : '', dr]; }   // v16.53: Tun Pehin Sri
    else if (u && u.negeri === 'Sarawak' && (u.kod === 't3' || u.kod === 't4')) { bah = [neg, fed === 'Tan Sri' ? fed : '', dr]; }
    else if (fed === 'Datuk' && u && u.pangkat === 1 && !d.utama) { bah = [fed, dr]; }   // v16.55 (baris 185): Datuk persekutuan mendahului gelaran negeri setara
    else { bah = [fed === 'Datuk' && neg ? '' : fed, neg, dr]; }
    var KR = modul('MyPolitikKerabat', 'kerabat.js'), kt = KR && KR.gelaranPemain ? KR.gelaranPemain(p) : ''; if (kt) { bah.push(kt); }   // v14.93: keturunan selepas gelaran kurniaan
    var ul = d.ulama ? senaraiUlama(p) : []; if (ul.indexOf(d.ulama) >= 0) { bah.push(d.ulama); }   // v16.30 (maklum balas baris 128)
    var IBd = modul('MyPolitikIbadah', 'ibadah.js'), hj = IBd ? IBd.gelaran(p) : ''; if (hj) { bah.push(hj); }   // v17.29 (baris 250)
    var BUg = p.pro ? modul('MyPolitikBeruniform', 'beruniform.js') : null, pkt = BUg ? BUg.gelaran(p) : ''; if (pkt) { bah.unshift(pkt); }   // v17.47 (baris 275)
    bah = bah.filter(Boolean);
    return bah.length ? bah.join(' ') + ' ' : '';
  }
  /** v14.55: gelaran pasangan (isteri) bagi pemain lelaki. '' jika tiada. */
  function gelaranPasangan(p) {
    var d = getGelaran(p);
    if (!p || p.jantina === 'P') { return ''; }   // v14.87
    if (d.tun) { return 'Toh Puan'; }
    if (d.tansri) { return 'Puan Sri'; }
    var u = d.utama === 'FED' && d.dato ? null : gelaranUtama(p, d), n = u ? u.nama : (d.dato ? 'Datuk' : '');
    if (!n) { return ''; }
    if (/Pehin Sri/.test(n)) { return 'Puan Sri'; }
    if (/Seri Utama/.test(n)) { return 'Datin Seri Utama'; }
    if (/Patinggi/.test(n)) { return 'Datin Patinggi'; }
    if (/Amar/.test(n)) { return 'Datin Amar'; }
    if (/Wira/.test(n)) { return 'Datin Wira'; }
    if (/ Sri\b/.test(n)) { return 'Datin Sri'; }
    if (/ Seri\b/.test(n)) { return 'Datin Seri'; }
    return 'Datin';
  }
  /** v14.55: pilih gelaran utama ('' = automatik / tertinggi). */
  function pilihUtama(nilai) {
    var p = S() && S().loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada watak.' }; }
    var d = getGelaran(p);
    if (nilai && !(nilai === 'FED' && (d.dato || d.tansri)) && !gelaranNegeriSemua(d).some(function (x) { return x.negeri + '|' + x.kod === nilai; })) { return { ok: false, ralat: 'Gelaran tidak dimiliki.' }; }
    d.utama = nilai || null;
    var h = simpan(d, {});
    return h.ok ? { ok: true, mesej: 'Gelaran utama dikemas kini: ' + (awalan(S().loadPlayer()) + p.nama) } : { ok: false, ralat: h.ralat };
  }
  /** v16.29 (maklum balas baris 112): tolak semua gelaran baharu (istiadat dilangkau); gelaran sedia ada kekal. */
  function setTolak(v) { var p = S() && S().loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada watak.' }; } var d = getGelaran(p); d.tolak = !!v; var h = simpan(d, {}); return h.ok ? { ok: true, mesej: v ? 'Anda akan menolak gelaran baharu.' : 'Anda menerima gelaran baharu semula.' } : { ok: false, ralat: h.ralat }; }
  /** v16.05 (maklum balas baris 85): syarat yang belum cukup bagi satu gelaran, sama dengan prosesBulan. kod: 'dato' | 'tansri' | 't1'..'t4' (negeri cawangan semasa).
      Pulang { perlu (bulan), bulan, cukupBulan, kurang:[{k,a,b}], istiadat (bulan), cuba } atau null jika tiada. */
  function sekatan(p, d, kod) {
    var N = CONFIG.NEGERI, skor = skorIntegriti(p), ng = negeriKini(p), rk = (d.negeriN || {})[ng] || {}, sw = ng === 'Sarawak', wp = ng === WP, fed = kod === 'dato' || kod === 'tansri', x, KRb = modul('MyPolitikKerabat', 'kerabat.js');
    var bN = (KRb && KRb.bulanGelaran && ng ? KRb.bulanGelaran(p, ng) : null) || N.bulan, luarNg = (d.luar || []).some(function (z) { return namaNegeri(z.negeri) === ng; }), t1 = !!(rk.t1 || luarNg), ada2 = !!tahapNama(ng, 't2');
    if (kod === 'dato') { x = { m: CONFIG.BULAN_LAYAK, rep: 1, dulu: true }; } else if (kod === 'tansri') { x = { m: CONFIG.BULAN_LAYAK, datuk: 1, dulu: !!d.dato }; }
    else if (kod === 't1') { x = { m: bN, int: N.int1, rep: 1, dulu: true }; }
    else if (sw) { x = { ts: { m: N.sri, int: N.int1, dulu: t1 }, t2: { m: N.amar, datuk: 1, dulu: t1 }, t3: { m: N.patinggi, dulu: !!rk.t2 }, t4: { m: N.pehin, dulu: !!rk.t3 } }[kod]; }
    else if (wp) { x = { t3: { m: N.bulan, int: N.int2, dulu: t1 }, t4: { m: N.bulan, int: N.int4, dulu: !!rk.t3 } }[kod]; }
    else { x = { t2: { m: bN, int: N.int3, dulu: t1 }, t3: { m: bN, int: N.int2, datuk: 1, dulu: t1 && (!ada2 || !!rk.t2) }, t4: { m: N.mb4, int: N.int4, bersih: 1, dulu: !!rk.t3 } }[kod]; }
    if (!x) { return null; }
    var bulan = kod === 'dato' ? d.bulanDato : kod === 'tansri' ? d.bulanTan : sw && kod === 't4' ? rk.b3 : rk['b' + kod.slice(1)], kurang = []; bulan = Number(bulan) || 0;
    if (!x.dulu) { kurang.push({ k: 'dahulu' }); }
    if (x.int && skor < x.int) { kurang.push({ k: 'integriti', a: Math.floor(skor), b: x.int }); }
    if (x.rep && !cukupReputasi(p)) { kurang.push({ k: 'reputasi', a: Math.floor(Number(p.reputasi) || 0), b: CONFIG.ISTIADAT.reputasi }); }
    if (x.datuk && !cukupDatuk(d)) { kurang.push({ k: 'datuk', a: kiraDatuk(d), b: CONFIG.TAHAP_DATUK }); }
    if (x.bersih && !bersihRekod(p)) { kurang.push({ k: 'disiplin' }); }
    return { perlu: x.m, bulan: bulan, cukupBulan: bulan >= x.m, kurang: kurang, istiadat: bulanIstiadat(fed ? null : ng), cuba: !!(d.istiadat && d.istiadat[fed ? kod : ng + '|' + kod] === p.tahun) };
  }
  function ringkasan(p) {
    var d = getGelaran(p), tahun = tahunBerkhidmat(p), skor = skorIntegriti(p), pangkat = pangkatSemasa(p);
    var ng = negeriKini(p), rk = (d.negeriN || {})[ng] || {}, luarNg = (d.luar || []).filter(function (x) { return namaNegeri(x.negeri) === ng; })[0], u = gelaranUtama(p, d);
    return { awalan: awalan(p), dato: d.dato, tansri: d.tansri, tun: d.tun, bulanPM: d.bulanPM, sarawak: ng === 'Sarawak', wp: ng === WP, negeriNama: ng || p.negeri || '',
      negeri: tanggaNegeri(p).map(function (x) { return { kod: x.kod, nama: x.nama, darjah: x.darjah, diperoleh: rk[x.kod] || (x.kod === 't1' && luarNg ? { tahun: luarNg.tahun, kehormat: true } : null), bulan: Number(rk['b' + x.kod.slice(1)]) || 0, sekat: sekatan(p, d, x.kod) }; }), sekatDato: sekatan(p, d, 'dato'), sekatTan: sekatan(p, d, 'tansri'),
      semuaNegeri: gelaranNegeriSemua(d), utama: d.utama || '', utamaKini: u, pasangan: gelaranPasangan(p),
      bulanN1: Number(rk.b1) || 0, bulanN2: Number(rk.b3) || 0, bulanAmar: Number(rk.b2) || 0, bulanPremier: Number(rk.b3) || 0,
      ditarik: d.ditarik ? (d.ditarik === true ? {} : d.ditarik) : null, dilucut: (d.dilucut || []).slice(), ditahan: false, statusParti: statusEtika(p), kekalDisiplin: !!(d.dato || d.tansri || d.tun || negeriTertinggi(p, d)) && (statusEtika(p) === 'digantung' || statusEtika(p) === 'dipecat'), bulanDato: d.bulanDato, bulanTan: d.bulanTan, bulanLayak: CONFIG.BULAN_LAYAK,
      anugerah: CONFIG.ANUGERAH.map(function (a) { return { kod: a.kod, ikon: a.ikon, nama: a.nama, syarat: a.syarat, diperoleh: d.anugerah[a.kod] || null }; }),
      sejarah: d.sejarah || [], tahun: tahun, skor: skor, pangkat: pangkat,
      istiadat: infoIstiadat(p, d, ng, rk), luar: (d.luar || []).slice(), bulanLuarF: d.bulanLuarF || 0, bulanLuarP: d.bulanLuarP || 0, tahapDatuk: kiraDatuk(d), tahapDatukPerlu: CONFIG.TAHAP_DATUK };
  }

  /** v16.53 (baris 168): Pehin Sri dikurniakan bersama watikah Yang di-Pertua Negeri Sarawak. Pulang objek gelaran baharu atau null jika sudah ada. */
  function kurniaTYT(p, g) { var d = getGelaran(Object.assign({}, p, { gelaran: g })), rk = rekNegeri(d, 'Sarawak'); if (rk.t4) { return null; } rk.t4 = { tahun: p.tahun, bulan: p.bulan }; rekod(d, p, 'Dikurniakan Pehin Sri bersama watikah Yang di-Pertua Negeri Sarawak'); return d; }
  function prosesBulan(o) {
    var ev = [], p = S() && S().loadPlayer(), rngL = (o && o.rng) || Math.random;
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var d = getGelaran(p), st = statusEtika(p), kes = {}, ubah = false, skor = skorIntegriti(p), namaDulu = awalan(p);
    /** v16.06: data istiadat 3D bagi peristiwa terakhir: gelaran baharu, awalan nama sebelum dan selepas. */
    function istiadat3D(nama, ng, aras, rep) { var kini = awalan(Object.assign({}, p, { gelaran: d })); ev[ev.length - 1].kurnia = { nama: nama, negeri: ng || null, aras: aras, reputasi: rep, dulu: namaDulu, kini: kini }; namaDulu = kini; }
    if (d.pulihBaru) { ev.push({ jenis: 'gelaran_kurniaan', mesej: '🎖️ Gelaran anda dipulihkan (' + d.pulihBaru + '): darjah kebesaran tidak ditarik balik kerana disiplin parti.' }); rekod(d, p, 'Gelaran dipulihkan'); delete d.pulihBaru; ubah = true; }
    var pj = p.sprm && !p.sprm.rayu && p.sprm.penjara, pjI = pj ? Number(pj.mula) || 0 : 0;                  // v14.87: sabitan mahkamah -> Istana menarik balik semua gelaran
    if (d.sabitIdx === undefined) { d.sabitIdx = pjI; ubah = true; }                     // garis dasar: sabitan sebelum v14.87 tidak dikenakan semula
    else if (pjI && pjI > (Number(d.sabitIdx) || 0)) {
      d.sabitIdx = pjI; ubah = true;
      if (d.dato || d.tansri || d.tun || gelaranNegeriSemua(d).length || Object.keys(d.anugerah).length) {
        var tS = { tahun: p.tahun, bulan: p.bulan }, hilang = lucut(d, Infinity, tS); hilang.forEach(function (x) { x.sebab = 'sabitan'; }); d.ditarik = Object.assign({ sebab: 'sabitan' }, tS); d.bulanDato = 0; d.bulanTan = 0; d.bulanLuarF = 0; d.bulanLuarP = 0;
        rekod(d, p, 'Gelaran ditarik balik oleh Istana (sabitan mahkamah)'); ev.push({ jenis: 'gelaran_kurniaan', mesej: '⚖️ Istana menarik balik semua gelaran anda (' + hilang.length + ') susulan sabitan mahkamah.' });
      }
    }
    var dlmPenjara = !!(pj && (Number(p.tahun) * 12 + Number(p.bulan)) < (Number(pj.hingga) || 0));
    if (st === 'dipecat' || dlmPenjara) {                                                   // v14.87: gelaran kekal; kurniaan baharu ditangguh (dipecat / dipenjara)
      if (ubah) { simpan(d, kes); }
      return { peristiwa: ev };
    }
    var sah = st !== 'digantung';
    if (sah) {
      if (layakDato(p)) { d.bulanDato += 1; ubah = true; }
      if (d.dato && layakTan(p) && skor >= CONFIG.INTEGRITI_TAN) { d.bulanTan += 1; ubah = true; }
      if (!d.dato && d.bulanDato >= CONFIG.BULAN_LAYAK && cukupReputasi(p) && istiadat(p, d, 'dato', null, rngL)) {   // v14.95: istiadat Hari Keputeraan Agong
        d.dato = { tahun: p.tahun, bulan: p.bulan }; kes.reputasi = (kes.reputasi || 0) + CONFIG.REPUTASI; rekod(d, p, 'Dikurniakan Datuk');
        ev.push({ jenis: 'gelaran_kurniaan', mesej: 'Anda dikurniakan gelaran Datuk (fiksyen permainan) atas khidmat cemerlang. Reputasi +' + CONFIG.REPUTASI + '.' }); istiadat3D('Datuk', null, 0, CONFIG.REPUTASI);
      }
      if (d.dato && !d.tansri && d.bulanTan >= CONFIG.BULAN_LAYAK && cukupDatuk(d) && istiadat(p, d, 'tansri', null, rngL)) {   // v13.88: >= 3 gelaran tahap Datuk; v14.95: istiadat
        d.tansri = { tahun: p.tahun, bulan: p.bulan }; kes.reputasi = (kes.reputasi || 0) + CONFIG.REPUTASI; rekod(d, p, 'Dikurniakan Tan Sri');
        ev.push({ jenis: 'gelaran_kurniaan', mesej: 'Anda dikurniakan gelaran Tan Sri (fiksyen permainan). Reputasi +' + CONFIG.REPUTASI + '.' }); istiadat3D('Tan Sri', null, 2, CONFIG.REPUTASI);
      }
      var tahun = tahunBerkhidmat(p), pangkat = pangkatSemasa(p), bersih = bersihRekod(p);
      // v13.13: Tun dan gelaran negeri
      var T = CONFIG.TUN, N = CONFIG.NEGERI, K0 = KB(), kb = K0 ? K0.getKabinet(p) : null, tahap = kb && kb.hasGovernmentRole ? kb.roleLevel : 'NONE', R = PRU();
      if (tahap === 'PERDANA_MENTERI') { d.bulanPM += 1; ubah = true; }
      if (!d.tolak && d.tansri && !d.tun && d.bulanPM >= T.bulanPM && skor >= T.integriti && bersih) {
        d.tun = { tahun: p.tahun, bulan: p.bulan }; kes.reputasi = (kes.reputasi || 0) + T.reputasi; rekod(d, p, 'Dikurniakan Tun');
        ev.push({ jenis: 'gelaran_kurniaan', mesej: 'Anda dikurniakan gelaran Tun (fiksyen permainan), gelaran persekutuan tertinggi. Reputasi +' + T.reputasi + '.' }); istiadat3D('Tun', null, 3, T.reputasi);
      }
      /* v14.55: gelaran negeri cawangan semasa (T1–T4), kiraan khidmat disimpan setiap negeri */
      var adun = !!(R && R.pegang && R.pegang(p, 'ADUN')), mp = !!(R && R.pegang && R.pegang(p, 'MP')), mb = tahap === 'MENTERI_BESAR', exco = tahap === 'EXCO_NEGERI' || mb;
      var kanan = mb || (tahap === 'EXCO_NEGERI' && /Kanan|Timbalan Premier/.test(kb.portfolioName || '')), timbN = tahap === 'EXCO_NEGERI' && /^Timbalan Menteri/.test(kb.portfolioName || '');   // v16.29
      var ngK = negeriKini(p), sw = ngK === 'Sarawak', wp = ngK === WP;
      if (ngK) {
        var rk = rekNegeri(d, ngK), ada = {}; tangga(ngK).forEach(function (x) { ada[x.kod] = x; });
        if (wp) {
          if (mp) { rk.b1 += 1; ubah = true; }
          if (['MENTERI_PENUH', 'TIMBALAN_MENTERI', 'TIMBALAN_PM', 'PERDANA_MENTERI'].indexOf(tahap) >= 0) { rk.b3 += 1; ubah = true; }
          if (['TIMBALAN_PM', 'PERDANA_MENTERI'].indexOf(tahap) >= 0) { rk.b4 += 1; }
        } else {
          if (adun || exco || (sw && mp)) { rk.b1 += 1; ubah = true; }   // v16.53 (baris 168): Ahli Parlimen Sarawak juga dikira
          if (sw ? kanan || tahap === 'TIMBALAN_PM' : exco) { rk.b2 += 1; ubah = true; } if (sw && ((exco && !timbN) || ['MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI'].indexOf(tahap) >= 0)) { rk.bs = (Number(rk.bs) || 0) + 1; }
          if (mb) { rk.b3 += 1; rk.b4 += 1; }
        }
        var luarNg = (d.luar || []).some(function (x) { return namaNegeri(x.negeri) === ngK; });
        var lulus = function (kod) { return istiadat(p, d, ngK + '|' + kod, ngK, rngL); };   // v14.95: istiadat negeri
        var kurnia = function (kod, rep) {
          rk[kod] = { tahun: p.tahun, bulan: p.bulan }; rep = rep || N.reputasi; kes.reputasi = (kes.reputasi || 0) + rep;
          var nm = ada[kod].nama + ' (' + ada[kod].darjah + ')'; rekod(d, p, 'Gelaran negeri: ' + nm);
          ev.push({ jenis: 'gelaran_kurniaan', mesej: 'Anda dikurniakan gelaran negeri ' + nm + ' oleh ' + ngK + ' (fiksyen permainan). Reputasi +' + rep + '.' }); istiadat3D(ada[kod].nama, ngK, { t1: 0, ts: 1, t2: 1, t3: 1, t4: 2 }[kod], rep);
        };
        var t1 = rk.t1 || luarNg, KRb = modul('MyPolitikKerabat', 'kerabat.js'), bN = (KRb && KRb.bulanGelaran ? KRb.bulanGelaran(p, ngK) : null) || N.bulan;   // v14.93: kerabat diraja: khidmat 24 / 30 bulan
        if (!t1 && rk.b1 >= bN && skor >= N.int1 && cukupReputasi(p) && lulus('t1')) { kurnia('t1'); t1 = true; }
        if (sw) {
          if (t1 && !rk.ts && !rk.t2 && (rk.bs || 0) >= N.sri && skor >= N.int1 && lulus('ts')) { kurnia('ts'); }
          if (t1 && !rk.t2 && rk.b2 >= N.amar && cukupDatuk(d) && lulus('t2')) { kurnia('t2'); }
          if (rk.t2 && !rk.t3 && rk.b3 >= N.patinggi && lulus('t3')) { kurnia('t3'); }
          if (rk.t3 && !rk.t4 && rk.b3 >= N.pehin && lulus('t4')) { kurnia('t4', N.repT4); }
        } else if (wp) {
          if (t1 && !rk.t3 && rk.b3 >= N.bulan && skor >= N.int2 && lulus('t3')) { kurnia('t3'); }
          if (rk.t3 && !rk.t4 && rk.b4 >= N.bulan && skor >= N.int4 && lulus('t4')) { kurnia('t4', N.repT4); }
        } else {
          if (t1 && ada.t2 && !rk.t2 && rk.b2 >= bN && skor >= N.int3 && lulus('t2')) { kurnia('t2'); }
          var sedia3 = t1 && (!ada.t2 || rk.t2 || rk.t3);
          if (sedia3 && ada.t3 && !rk.t3 && rk.b3 >= bN && skor >= N.int2 && cukupDatuk(d) && lulus('t3')) { kurnia('t3'); }
          if (rk.t3 && ada.t4 && !rk.t4 && rk.b4 >= N.mb4 && skor >= N.int4 && bersih && lulus('t4')) { kurnia('t4', N.repT4); }
        }
      }
      /* v16.55 (baris 185): kerabat diraja: khidmat Ahli Parlimen, Menteri atau pemimpin pusat dikira bagi negeri kerabat, dan gelaran negeri itu didahulukan */
      var KRk = modul('MyPolitikKerabat', 'kerabat.js'), xK = KRk && KRk.getKB ? KRk.getKB(p) : null, ngD = xK && KRk.aktif(p) ? xK.negeri : null, tungguK = false;
      if (ngD && TANGGA[ngD]) {
        var rD = rekNegeri(d, ngD), bD = KRk.bulanGelaran(p, ngD) || N.bulan, siapK = !!rD.t1 || (d.luar || []).some(function (x) { return namaNegeri(x.negeri) === ngD; });
        if (!(ngK === ngD && (adun || exco)) && (adun || exco || mp || CONFIG.LUAR.KERAJAAN.indexOf(tahap) >= 0 || pangkat >= CONFIG.LUAR.pangkat)) { rD.b1 += 1; ubah = true; }
        if (!siapK && rD.b1 >= bD && skor >= N.int1 && cukupReputasi(p) && istiadat(p, d, ngD + '|t1', ngD, rngL)) {
          var tD = TANGGA[ngD][0]; rD.t1 = { tahun: p.tahun, bulan: p.bulan }; siapK = true; kes.reputasi = (kes.reputasi || 0) + N.reputasi; rekod(d, p, 'Gelaran negeri: ' + tD[1] + ' (' + tD[2] + ')');
          ev.push({ jenis: 'gelaran_kurniaan', mesej: 'Anda dikurniakan gelaran negeri ' + tD[1] + ' (' + tD[2] + ') oleh ' + ngD + ' (fiksyen permainan). Reputasi +' + N.reputasi + '.' }); istiadat3D(tD[1], ngD, 0, N.reputasi);
        }
        tungguK = !siapK;
      }
      // v13.30: gelaran negeri lain (kehormat)
      var LU = CONFIG.LUAR; d.luar = Array.isArray(d.luar) ? d.luar : [];
      if (d.luar.length < LU.had && !tungguK) {
        var fedL = LU.KERAJAAN.indexOf(tahap) >= 0, partiL = pangkat >= LU.pangkat;
        if (fedL) { d.bulanLuarF = (d.bulanLuarF || 0) + 1; ubah = true; }
        if (partiL) { d.bulanLuarP = (d.bulanLuarP || 0) + 1; ubah = true; }
        var sebabL = fedL && d.bulanLuarF >= LU.fed ? 'fed' : partiL && d.bulanLuarP >= LU.parti ? 'parti' : '';
        if (sebabL && skor >= LU.integriti && cukupReputasi(p) && istiadat(p, d, 'luar', null, rngL)) {   // v14.95: istiadat (ANDAIAN: bulan istiadat Persekutuan)
          var ngL = pilihNegeriLuar(p, d, rngL);
          if (ngL) {
            if (sebabL === 'fed') { d.bulanLuarF = 0; } else { d.bulanLuarP = 0; }
            d.luar.push({ negeri: ngL, nama: NEGERI_LUAR[ngL], sebab: sebabL, tahun: p.tahun, bulan: p.bulan });
            var rpL = d.luar.length <= LU.hadRep ? LU.reputasi : 0; kes.reputasi = (kes.reputasi || 0) + rpL; rekod(d, p, 'Gelaran negeri ' + ngL + ': ' + NEGERI_LUAR[ngL]);
            ev.push({ jenis: 'gelaran_kurniaan', mesej: 'Anda dikurniakan gelaran ' + NEGERI_LUAR[ngL] + ' oleh negeri ' + ngL + ' atas khidmat ' + (sebabL === 'fed' ? 'di peringkat persekutuan' : 'sebagai pemimpin parti pusat') + ' (fiksyen permainan).' + (rpL ? ' Reputasi +' + rpL + '.' : '') }); istiadat3D(NEGERI_LUAR[ngL], ngL, 0, rpL);
          }
        }
      }
      CONFIG.ANUGERAH.forEach(function (a) {
        if (d.anugerah[a.kod] || tahun < a.tahun || skor < a.integriti || pangkat < a.pangkat || (a.bersih && !bersih)) { return; }
        d.anugerah[a.kod] = { tahun: p.tahun, bulan: p.bulan }; kes.reputasi = (kes.reputasi || 0) + CONFIG.REPUTASI; rekod(d, p, a.nama); ubah = true;
        ev.push({ jenis: 'gelaran_kurniaan', mesej: 'Anugerah diterima: ' + a.ikon + ' ' + a.nama + '. Reputasi +' + CONFIG.REPUTASI + '.' });
      });
    }
    if (d._ubahIst) { delete d._ubahIst; ubah = true; }
    if (ubah || ev.length) { simpan(d, kes, ev.length ? { log: { tindakan: 'gelaran', nama: ev[0].mesej, peringkat: 'ahli' } } : {}); }
    return { peristiwa: ev };
  }

  /* ---------- Gelaran NPC (v8.24) ----------
     Peraturan sama dengan pemain: pangkat 9+ / Menteri = Dato'; pangkat 10+ / TPM / PM = Tan Sri; Bahagian = sebahagian sahaja.
     Perempuan: gelaran sendiri (Dato' / Tan Sri) atau gelaran isteri penerima (Datin, Datin Paduka, Puan Sri). */
  var NPC = { BAHAGIAN: 0.4, ISTERI: 0.35, DATIN_PADUKA: 0.4 };
  /** tahap: 'dato' | 'tan' | 'bahagian' | lain (tiada). jantina: 'L' | 'P'. Sentiasa menggunakan 3 nombor rng supaya urutan stabil. Pulang awalan + ruang atau ''. */
  /* v11.3: gelaran negeri Sarawak untuk NPC parti Sarawak (maklumat pengguna): Datuk -> Datuk Amar -> Datuk Patinggi -> Pehin Sri.
     Pemegang wanita juga bergelar sama (bukan Datin). tahap tambahan: 'amar' | 'patinggi' | 'pehin'. */
  function sarawak() {
    var k = null; try { k = root.MyPolitikParti && root.MyPolitikParti.kini ? root.MyPolitikParti.kini() : null; } catch (e) { k = null; }
    if (!k) { try { var p = S() && S().loadPlayer(); k = p && p.parti; } catch (e2) { k = null; } }
    return /^(PBB|PRS|SUPP|PDP|PSB)$/.test(k || '');
  }
  function awalanNPC(rng, tahap, jantina) {
    var r1 = rng(), r2 = rng(), r3 = rng();
    if (tahap === 'pehin') { return 'Pehin Sri '; }
    if (tahap === 'patinggi') { return 'Datuk Patinggi '; }
    if (tahap === 'amar') { return 'Datuk Amar '; }
    var t = tahap === 'tan' ? 'tan' : tahap === 'dato' ? 'dato' : (tahap === 'bahagian' && r1 < NPC.BAHAGIAN ? 'dato' : null);
    if (!t) { return ''; }
    if (sarawak()) { return t === 'tan' ? 'Datuk Amar ' : 'Datuk '; }
    if (jantina === 'P' && r2 < NPC.ISTERI) { return t === 'tan' ? 'Puan Sri ' : (r3 < NPC.DATIN_PADUKA ? 'Datin Paduka ' : 'Datin '); }
    return t === 'tan' ? 'Tan Sri ' : "Dato' ";
  }

  return { bulanIstiadat: bulanIstiadat, peluangIstiadat: peluangIstiadat, TANGGA: TANGGA, gelaranNegeriSemua: gelaranNegeriSemua, gelaranUtama: function (p) { return gelaranUtama(p, getGelaran(p)); }, gelaranPasangan: gelaranPasangan, pilihUtama: pilihUtama, setTolak: setTolak, senaraiUlama: senaraiUlama, setUlama: setUlama, NEGERI_LUAR: NEGERI_LUAR, pilihNegeriLuar: pilihNegeriLuar, CONFIG: CONFIG, NPC: NPC, awalanNPC: awalanNPC, getGelaran: getGelaran, awalan: awalan, tanggaNegeri: tanggaNegeri, kurniaTYT: kurniaTYT, ringkasan: ringkasan, prosesBulan: prosesBulan };
});
/* js/kerja-tambahan.js */
;/* ==========================================================================
   Nusa Politik — js/kerja-tambahan.js   (v17.45)
   Baris 461 (mockup v17-pendapatan-kursus dipersetujui): kerja sampingan, perniagaan kecil dan sijil pendek.
     Kerja: satu pada satu masa, AP ditolak setiap bulan. Berhenti automatik apabila menjadi Menteri (js/kerjaya.js faktorKerjaya = 0).
     Niaga: modal sekali, untung tidak tetap, boleh dijual 80%. Menteri: serah kepada pasangan (70% untung) atau kekalkan (Risiko SPRM +3 sebulan).
     Sijil pendek: 2 AP, 3 bulan, kesan kekal (js/save.js: IP ceramah +5%, IP media +10%, perbelanjaan −5%; js/pru.js: Ceramah Perdana +5%).
   State p.kjt = { kerja: { id, i }, niaga: [{ id, i, psg }], belajar: { id, i }, sijil: { id: idx }, akhir: { id: rm } }.
   ANDAIAN: semua angka rekaan, bukan data gaji atau perniagaan sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKerjaTambahan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  var CONFIG = {
    KERJA: { penghantar: { ikon: '🛵', nama: 'Penghantar makanan', ap: 1, rm: 600 }, pengacara: { ikon: '🎤', nama: 'Pengacara majlis', ap: 1, rm: 800, ip: 2 }, kandungan: { ikon: '📱', nama: 'Pencipta kandungan', ap: 2, julat: [300, 2500] }, tuisyen: { ikon: '👨‍🏫', nama: 'Guru tuisyen', ap: 1, rm: 900, diploma: true } },
    NIAGA: { homestay: { ikon: '🏠', nama: 'Homestay', modal: 40000, julat: [500, 1200] }, lori: { ikon: '🚚', nama: 'Lori makanan', modal: 25000, julat: [200, 1500] }, kebun: { ikon: '🌴', nama: 'Kebun kecil', modal: 30000, julat: [150, 500], musim: [900, 1700], bulan: [6, 7, 8, 11, 12] } },
    SIJIL: { ucap: { ikon: '🗣️', nama: 'Pengucapan awam', kesan: 'Ceramah +5%' }, wang: { ikon: '📊', nama: 'Pengurusan kewangan', kesan: 'Kos perbelanjaan −5%' }, digital: { ikon: '🤖', nama: 'Media digital', kesan: 'IP media +10%' } },
    SIJIL_AP: 2, SIJIL_BULAN: 3, NIAGA_AP: 1, JUAL: 0.8, PASANGAN: 0.7, SPRM: 3, KESAN: { ucap: 0.05, wang: 0.95, digital: 0.1 }
  };
  function X(p) { var x = p && p.kjt && typeof p.kjt === 'object' ? salin(p.kjt) : {}; x.kerja = x.kerja || null; x.niaga = Array.isArray(x.niaga) ? x.niaga : []; x.belajar = x.belajar || null; x.sijil = x.sijil || {}; x.akhir = x.akhir || {}; return x; }
  function simpan(x, kes, log, pindah) { return S().applyEffects(kes || {}, { kiraTindakan: !!log && !!(kes && kes.ap), pindahan: !!pindah, patch: { kjt: x }, log: log ? { tindakan: 'kerja_tambahan', nama: log, peringkat: 'ahli' } : undefined }); }
  function bolehGuna(p) { return !!p && !p.tamat && !(p.pro && p.pro.aktif && p.mulaBebas); }
  /** Jawatan sepenuh masa (Menteri Besar, Timbalan Menteri ke atas). */
  function penuh(p) { var K = modul('MyPolitikKerjaya', 'kerjaya.js'); return !!(K && K.faktorKerjaya && K.faktorKerjaya(p) === 0); }
  function diploma(p) { var D = modul('MyPolitikPendidikan', 'pendidikan.js'), t = D && D.getPendidikan ? D.getPendidikan(p).tahap : 'spm'; return /^(diploma|ijazah|sarjana|phd)$/.test(t); }
  function pasangan(p) { var k = p.keluarga && p.keluarga.pasangan; return !!(k && k.nama && !k.mati && !k.meninggal); }
  function capaian(p) { var M = p.media || {}, im = 100 - (Number(M.persepsi) || 0), b = Number(M.belia); return clamp((im + (isFinite(b) ? b : 40)) / 2, 0, 100); }
  function gajiKerja(p, id) { var K = CONFIG.KERJA[id]; return K.julat ? Math.round((K.julat[0] + (K.julat[1] - K.julat[0]) * Math.pow(capaian(p) / 100, 2)) / 10) * 10 : K.rm; }

  /* ---------- kerja sampingan ---------- */
  function semakKerja(p, id) { var K = CONFIG.KERJA[id], x = X(p); if (!K || !bolehGuna(p)) { return 'Pilihan tidak sah.'; } if (penuh(p)) { return 'Tidak dibenarkan semasa memegang jawatan kerajaan sepenuh masa.'; } if (x.kerja && x.kerja.id === id) { return 'Anda sedang bekerja di sini.'; } return K.diploma && !diploma(p) ? 'Perlu diploma.' : ''; }
  function mulaKerja(id) { var p = S().loadPlayer(), e = semakKerja(p, id); if (e) { return gagal(e); } var x = X(p), K = CONFIG.KERJA[id]; x.kerja = { id: id, i: idx(p) }; var r = simpan(x, {}, 'Kerja sampingan: ' + K.nama); return r.ok ? { ok: true, mesej: K.nama + ': bermula bulan depan. ' + K.ap + ' AP sebulan.' } : gagal(r); }
  function berhenti() { var p = S().loadPlayer(), x = X(p); if (!x.kerja) { return gagal('Tiada kerja sampingan.'); } var n = CONFIG.KERJA[x.kerja.id].nama; x.kerja = null; var r = simpan(x, {}, 'Berhenti kerja sampingan'); return r.ok ? { ok: true, mesej: 'Anda berhenti sebagai ' + n + '.' } : gagal(r); }

  /* ---------- perniagaan kecil ---------- */
  function milik(x, id) { return x.niaga.filter(function (z) { return z.id === id; })[0] || null; }
  function semakNiaga(p, id) { var N = CONFIG.NIAGA[id], x = X(p); if (!N || !bolehGuna(p)) { return 'Pilihan tidak sah.'; } if (milik(x, id)) { return 'Sudah dimiliki.'; } if (penuh(p)) { return 'Tidak dibenarkan semasa memegang jawatan kerajaan sepenuh masa.'; } return apKurang(p, CONFIG.NIAGA_AP) || ((Number(p.myr) || 0) < S().kosSebenar(p, N.modal) ? 'Dana tidak mencukupi.' : ''); }
  function buka(id) { var p = S().loadPlayer(), e = semakNiaga(p, id); if (e) { return gagal(e); } var x = X(p), N = CONFIG.NIAGA[id]; x.niaga.push({ id: id, i: idx(p), psg: false }); var r = simpan(x, { ap: -CONFIG.NIAGA_AP, myr: -N.modal }, 'Perniagaan dibuka: ' + N.nama); return r.ok ? { ok: true, mesej: N.nama + ' dibuka. Untung pertama bulan depan.' } : gagal(r); }
  function nilaiJual(id) { return Math.round(CONFIG.NIAGA[id].modal * CONFIG.JUAL); }
  function jual(id) { var p = S().loadPlayer(), x = X(p); if (!milik(x, id)) { return gagal('Pilihan tidak sah.'); } x.niaga = x.niaga.filter(function (z) { return z.id !== id; }); delete x.akhir[id]; var n = nilaiJual(id), r = simpan(x, { myr: n }, 'Perniagaan dijual: ' + CONFIG.NIAGA[id].nama, true); return r.ok ? { ok: true, mesej: CONFIG.NIAGA[id].nama + ' dijual pada harga RM ' + n.toLocaleString('en') + '.' } : gagal(r); }
  function serah(id, ya) { var p = S().loadPlayer(), x = X(p), z = milik(x, id); if (!z) { return gagal('Pilihan tidak sah.'); } if (ya && !pasangan(p)) { return gagal('Anda belum berkahwin.'); } z.psg = !!ya; var r = simpan(x, {}, ya ? 'Perniagaan diserahkan kepada pasangan' : 'Perniagaan diurus sendiri'); return r.ok ? { ok: true, mesej: ya ? CONFIG.NIAGA[id].nama + ' kini diurus pasangan anda.' : CONFIG.NIAGA[id].nama + ' kini diurus anda sendiri.' } : gagal(r); }
  function julat(p, z) { var N = CONFIG.NIAGA[z.id], j = N.musim && N.bulan.indexOf(parseInt(p.bulan, 10)) >= 0 ? N.musim : N.julat, f = z.psg ? CONFIG.PASANGAN : 1; return [Math.round(j[0] * f), Math.round(j[1] * f)]; }

  /* ---------- sijil pendek ---------- */
  function ada(p, id) { return !!(p && p.kjt && p.kjt.sijil && p.kjt.sijil[id]); }
  function semakSijil(p, id) { var x = X(p); if (!CONFIG.SIJIL[id] || !bolehGuna(p)) { return 'Pilihan tidak sah.'; } return x.sijil[id] ? 'Sudah dimiliki.' : x.belajar ? 'Satu sijil pada satu masa.' : apKurang(p, CONFIG.SIJIL_AP); }
  function daftar(id) { var p = S().loadPlayer(), e = semakSijil(p, id); if (e) { return gagal(e); } var x = X(p); x.belajar = { id: id, i: idx(p) }; var r = simpan(x, { ap: -CONFIG.SIJIL_AP }, 'Sijil pendek: ' + CONFIG.SIJIL[id].nama); return r.ok ? { ok: true, mesej: 'Anda mendaftar sijil ' + CONFIG.SIJIL[id].nama + '. Siap dalam ' + CONFIG.SIJIL_BULAN + ' bulan.' } : gagal(r); }
  /** js/save.js: tambahan IP bagi tindakan ceramah atau media. */
  function bonusIP(p, log, ip) { if (!p.kjt || !p.kjt.sijil || !log || !(ip > 0)) { return 0; } var t = (log.tindakan || '') + ' ' + (log.nama || ''), f = (ada(p, 'ucap') && /ceramah/i.test(t) ? CONFIG.KESAN.ucap : 0) + (ada(p, 'digital') && /^media|digital/i.test(t) ? CONFIG.KESAN.digital : 0); return f ? Math.max(1, Math.round(ip * f)) : 0; }
  function kadarBelanja(p) { return ada(p, 'wang') ? CONFIG.KESAN.wang : 1; }
  function kadarCeramah(p) { return ada(p, 'ucap') ? 1 + CONFIG.KESAN.ucap : 1; }

  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.kjt) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S().loadPlayer(), ev = [], i, x, kes = { myr: 0 }, r, risiko = 0; if (!p || p.tamat || !p.kjt) { return { peristiwa: ev }; } x = X(p); i = idx(p); r = (o && o.rng) || S().rngBerbenih([p.id, 'kjt', i].join('|'));
    if (x.belajar && i - x.belajar.i >= CONFIG.SIJIL_BULAN) { x.sijil[x.belajar.id] = i; ev.push({ jenis: 'ahli', mesej: '📜 Sijil ' + CONFIG.SIJIL[x.belajar.id].nama + ' diterima: ' + CONFIG.SIJIL[x.belajar.id].kesan + '.' }); x.belajar = null; }
    var pn = penuh(p);
    if (x.kerja && pn) { ev.push({ jenis: 'ahli', mesej: '💼 Kerja sampingan ' + CONFIG.KERJA[x.kerja.id].nama + ' dihentikan kerana jawatan kerajaan anda.' }); x.kerja = null; }
    if (x.kerja && i > x.kerja.i) {
      var K = CONFIG.KERJA[x.kerja.id]; if ((Number(p.ap) || 0) < K.ap) { ev.push({ jenis: 'ahli', mesej: '💼 AP tidak cukup untuk kerja sampingan bulan ini. Tiada bayaran.' }); x.akhir.kerja = 0; }
      else { kes.ap = -K.ap; x.akhir.kerja = gajiKerja(p, x.kerja.id); kes.myr += x.akhir.kerja; if (K.ip) { kes.ip = K.ip; } }
    }
    x.niaga.forEach(function (z) { if (i <= z.i) { return; } var j = julat(p, z), n = Math.round((j[0] + r() * (j[1] - j[0])) / 10) * 10; x.akhir[z.id] = n; kes.myr += n; if (pn && !z.psg) { risiko += CONFIG.SPRM; } });
    simpan(x, kes); if (risiko) { var SP = modul('MyPolitikSPRM', 'sprm.js'); if (SP && SP.tambah) { SP.tambah(risiko, 'lain', 'Perniagaan semasa menjadi Menteri'); } if (i % 3 === 0) { ev.push({ jenis: 'ahli', mesej: '⚠️ Anda masih mengurus perniagaan semasa memegang jawatan kerajaan: Risiko SPRM +' + risiko + ' sebulan. Serahkan kepada pasangan atau jual.' }); } }
    return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!bolehGuna(p)) { return null; } var x = X(p), i = idx(p), pn = penuh(p);
    return { penuh: pn, pasangan: pasangan(p), kini: x.kerja ? x.kerja.id : null, belajar: x.belajar ? { id: x.belajar.id, nama: CONFIG.SIJIL[x.belajar.id].nama, baki: Math.max(1, CONFIG.SIJIL_BULAN - (i - x.belajar.i)) } : null,
      kerja: Object.keys(CONFIG.KERJA).map(function (id) { var K = CONFIG.KERJA[id]; return { id: id, ikon: K.ikon, nama: K.nama, ap: K.ap, ip: K.ip || 0, diploma: !!K.diploma, julat: !!K.julat, rm: gajiKerja(p, id), sebab: semakKerja(p, id), kini: !!(x.kerja && x.kerja.id === id) }; }),
      niaga: Object.keys(CONFIG.NIAGA).map(function (id) { var N = CONFIG.NIAGA[id], z = milik(x, id); return { id: id, ikon: N.ikon, nama: N.nama, modal: S().kosSebenar(p, N.modal), julat: julat(p, z || { id: id }), musim: !!N.musim, milik: !!z, psg: !!(z && z.psg), akhir: x.akhir[id] || 0, jual: nilaiJual(id), sebab: semakNiaga(p, id) }; }),
      sijil: Object.keys(CONFIG.SIJIL).map(function (id) { return { id: id, ikon: CONFIG.SIJIL[id].ikon, nama: CONFIG.SIJIL[id].nama, kesan: CONFIG.SIJIL[id].kesan, ada: !!x.sijil[id], sebab: semakSijil(p, id) }; }) };
  }
  /** js/pendapatan.js: jangkaan bulan depan { kerja: { nama, rm } | null, niaga: rm }. */
  function jangka(p) { if (!p || !p.kjt) { return null; } var x = X(p); return { kerja: x.kerja && !penuh(p) ? { nama: CONFIG.KERJA[x.kerja.id].nama, rm: gajiKerja(p, x.kerja.id) } : null, niaga: x.niaga.reduce(function (a, z) { var j = julat(p, z); return a + (j[0] + j[1]) / 2; }, 0) }; }
  return { CONFIG: CONFIG, semakKerja: semakKerja, mulaKerja: mulaKerja, berhenti: berhenti, semakNiaga: semakNiaga, buka: buka, jual: jual, serah: serah, semakSijil: semakSijil, daftar: daftar, ada: ada, bonusIP: bonusIP, kadarBelanja: kadarBelanja, kadarCeramah: kadarCeramah, prosesBulan: prosesBulan, keadaan: keadaan, jangka: jangka, penuh: penuh };
});
/* js/kerja-tambahan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/kerja-tambahan-ui.js   (v17.45)
   Kad "Kerja sampingan" dan "Sewa dan niaga" (Profil › Harta › Pendapatan) dan kad "Sijil pendek" (Pendidikan). Atribut: data-kjt. Logik: js/kerja-tambahan.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikKerjaTambahan; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-kjt="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function rm(n) { return no('RM ' + Math.round(n).toLocaleString('en')); }
  function rj(a) { return no('RM ' + a[0].toLocaleString('en') + '–' + a[1].toLocaleString('en')); }
  function kad(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG; if (!k) { return ''; } var h = '<section class="card" id="kad-kerja-tambahan"><h2 class="card__title" style="margin:0 0 4px">💼 <span>Kerja sampingan</span></h2><p class="note">' + t('Satu kerja pada satu masa. AP ditolak setiap bulan.') + '</p>';
      if (k.penuh) { h += '<p class="note neg">' + t('Kerja sampingan tidak dibenarkan semasa memegang jawatan kerajaan sepenuh masa.') + '</p>'; }
      h += k.kerja.map(function (z) { var nota = t(z.ap + ' AP sebulan') + (z.ip ? ' · ' + t('IP +' + z.ip) : '') + (z.julat ? ' · ' + t('ikut Imej Awam dan belia') : '') + (z.diploma ? ' · ' + t('perlu diploma') : ''); return z.kini ? op('berhenti', z.ikon, t(z.nama) + ' ✅', nota + ' · ' + t('tekan untuk berhenti'), rm(z.rm), '') : op('kerja:' + z.id, z.ikon, t(z.nama), nota, rm(z.rm), k.penuh ? 'Dikunci' : z.sebab); }).join('');
      h += '<h3 style="margin:14px 0 4px">🏪 <span>Sewa dan niaga</span></h3><p class="note">' + t('Modal sekali. Untung tidak tetap. Jualan balik 80%.') + '</p>' + k.niaga.map(function (z) {
        if (!z.milik) { return op('buka:' + z.id, z.ikon, t(z.nama), t('Modal') + ' ' + rm(z.modal) + (z.musim ? ' · ' + t('ikut musim') : ''), rj(z.julat), k.penuh ? 'Dikunci' : z.sebab); }
        return '<div class="kjt-m"><b>' + z.ikon + ' ' + t(z.nama) + '</b>' + kv(t('Untung bulan lepas'), rm(z.akhir)) + kv(t('Jangkaan sebulan'), rj(z.julat)) + kv(t('Diurus oleh'), t(z.psg ? 'Pasangan (70% untung)' : 'Anda sendiri')) + (k.penuh && !z.psg ? '<p class="note neg">' + t('Konflik kepentingan: Risiko SPRM +' + C.SPRM + ' sebulan.') + '</p>' : '') +
          '<div class="kjt-b">' + (k.pasangan || z.psg ? '<button type="button" class="btn btn--sm" data-kjt="' + (z.psg ? 'ambil:' : 'serah:') + z.id + '">' + t(z.psg ? 'Urus sendiri' : 'Serah kepada pasangan') + '</button>' : '') + '<button type="button" class="btn btn--sm" data-kjt="jual:' + z.id + '"><span>Jual</span> · ' + rm(z.jual) + '</button></div></div>';
      }).join('');
      return h + '</section>';
    } catch (e) { return ''; }
  }
  function kadSijil(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG; if (!k) { return ''; }
      return '<section class="card" id="kad-sijil"><h3 class="card__title" style="margin:0 0 4px">📜 <span>Sijil pendek</span></h3><p class="note">' + t('Siap dalam 3 bulan. Kesannya kekal.') + '</p>' + (k.belajar ? kv(t('Sedang belajar') + ': ' + t(k.belajar.nama), t('baki ' + k.belajar.baki + ' bulan')) : '') + k.sijil.map(function (z) { return z.ada ? '<div class="kjt-m"><b>✅ ' + t(z.nama) + '</b>' + kv(t('Kesan'), t(z.kesan)) + '</div>' : op('sijil:' + z.id, z.ikon, t(z.nama), t(z.kesan), no(C.SIJIL_AP + ' AP'), z.sebab); }).join('') + '</section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-kjt]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-kjt').split(':'), id = x[1];
    lapor(x[0] === 'kerja' ? M.mulaKerja(id) : x[0] === 'berhenti' ? M.berhenti() : x[0] === 'buka' ? M.buka(id) : x[0] === 'jual' ? M.jual(id) : x[0] === 'serah' || x[0] === 'ambil' ? M.serah(id, x[0] === 'serah') : M.daftar(id));
  });
  W.NusaKerjaTambahanUI = { kad: kad, kadSijil: kadSijil };
})(window);
/* js/sampingan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/sampingan-ui.js   (v7.64)
   UI Aktiviti Sampingan (js/sampingan.js) dan Anugerah & Gelaran Kurniaan (js/gelaran.js) di tab Tindakan.
   Bergantung pada W.NusaUI (toast, render, esc) daripada js/app.js. Menggunakan gaya kad sedia ada (tiada CSS baharu).
   ========================================================================== */
(function (W) {
  'use strict';
  var SM = W.MyPolitikSampingan, GL = W.MyPolitikGelaran, S = W.MyPolitikSave;
  if (!S || (!SM && !GL)) { return; }

  function U() { return W.NusaUI; }
  function esc(s) { return U() ? U().esc(s) : String(s); }
  function toast(t, j) { if (U()) { U().toast(t, j); } }
  function segarkan() { if (U()) { U().render(); } }
  function rm(n) { return 'RM ' + Number(n).toLocaleString('ms-MY'); }
  function bar(label, nilai, bahaya, teks) {
    nilai = Math.max(0, Math.min(100, Math.round(nilai)));
    return '<div class="loy__row"><div class="loy__label"><span>' + esc(label) + '</span><b>' + esc(teks || (nilai + '%')) + '</b></div>' +
      '<div class="progress progress--sm' + (bahaya ? ' progress--danger' : '') + '" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + nilai + '"><div class="progress__bar" style="width:' + nilai + '%"></div></div></div>';
  }

  function kadSampingan(p) {
    var r = SM.ringkasan(p); if (!r.aktif) { return ''; }
    var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏢 Aktiviti Sampingan</h2>';
    h += bar('Pendapatan sampingan / bulan', Math.min(100, r.pendapatan / 20), false, rm(r.pendapatan)) + bar('Risiko Konflik Kepentingan', r.konflik, r.konflik >= 60) + bar('Reputasi Komuniti (NGO)', r.komuniti, false);
    h += '<details class="note" style="margin-top:8px"><summary>Pilih satu aktiviti (sekali sebulan, ' + SM.CONFIG.AP + ' AP)</summary><div style="margin-top:6px">';
    r.jenis.forEach(function (j) {
      h += '<div style="margin:8px 0"><b>' + esc(j.ikon) + ' ' + esc(j.nama) + '</b><div class="note" style="font-size:.78rem;margin:2px 0 4px">' + esc(j.huraian) + '</div><div style="display:flex;gap:6px;flex-wrap:wrap">';
      j.peringkat.forEach(function (a) {
        h += '<button type="button" class="btn btn--sm' + (a.boleh ? '' : ' is-off') + '" data-sampingan="labur" data-jenis="' + esc(j.id) + '" data-aras="' + esc(a.aras) + '"' + (a.boleh ? '' : ' disabled title="' + esc(a.sebab) + '"') + '>' + esc(a.nama) + ' · ' + esc(rm(a.modal)) + '</button>';
      });
      h += '</div></div>';
    });
    h += '</div></details>';
    if (r.pelaburan.length) {
      h += '<p class="note" style="font-size:.78rem;margin:4px 0 0">Modal aktif ' + esc(rm(r.modalAktif)) + ' / ' + esc(rm(r.hadModal)) + ' · ' + r.pelaburan.map(function (x) { return (x.jenis === 'ngo' ? 'NGO ' : 'Syarikat ') + rm(x.modal) + (x.baki ? ' (' + x.baki + ' bulan lagi)' : ' (aktif)'); }).join(', ') + '</p>' +
        r.pelaburan.map(function (x, i) { return '<div class="sm-jual" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px"><div><b>' + (x.jenis === 'ngo' ? '🤝' : '🏪') + ' <span>' + esc(SM.CONFIG.JENIS[x.jenis].nama) + '</span></b><br><small>' + (x.jenis === 'ngo' ? '<span>Reputasi Komuniti berhenti naik</span>' : '<span>Menamatkan konflik kepentingan</span>') + '</small></div><button type="button" class="btn btn--sm" data-sampingan="jual" data-i="' + i + '"><span>Jual</span> <span data-i18n-skip>' + esc(rm(x.jual)) + '</span></button></div>'; }).join('');   // v17.24 (baris 402)
    }
    return h + '<p class="note" style="font-size:.78rem">Pulangan bermula selepas ' + SM.CONFIG.MATANG + ' bulan. Had modal ' + esc(rm(r.hadModal)) + '. Konflik kepentingan lebih berisiko jika memegang jawatan kerajaan. Simulasi permainan.</p></section>';
  }
  function kadGelaran(p) {
    var r = GL.ringkasan(p); if (p.tamat) { return ''; }
    var h = '<section class="card" id="kad-gelaran"><h2 class="card__title" style="margin:0 0 4px">🏅 Anugerah &amp; Gelaran Kebesaran</h2><p class="note" style="font-size:.8rem">Gelaran fiksyen permainan, diberi atas prestasi (tidak boleh dibeli).</p><ul style="list-style:none;padding:0;margin:6px 0">';
    r.anugerah.forEach(function (a) {
      h += '<li' + (a.diperoleh ? '' : ' style="opacity:.55"') + '>' + esc(a.ikon) + ' <b>' + esc(a.nama) + '</b> · ' + (a.diperoleh ? 'diperoleh' : 'perlu: ' + esc(a.syarat)) + '</li>';
    });
    h += '</ul><h3 style="margin:10px 0 4px;font-size:.9rem">🎖️ Gelaran Kurniaan</h3>';
    var IS = r.istiadat;                                                                                   // v14.95: istiadat tahunan (maklum balas baris 78)
    if (IS) {
      var calonL = function (lbl, x) { return x.calon ? '<p class="note gl-calon" style="margin:2px 0">📋 <span>Dalam senarai calon ' + lbl + '</span> · <span>istiadat seterusnya: bulan ' + x.bulan + '</span> · <span>peluang ' + IS.peluang + '%</span>' + (x.cuba ? ' · <span>tidak terpilih tahun ini</span>' : '') + '</p>' : ''; };
      h += '<p class="note gl-ist" style="font-size:.78rem;margin:2px 0 4px">🗓️ <span>Kurniaan hanya pada bulan istiadat tahunan, tidak automatik.</span> <span>Peluang anda: ' + IS.peluang + '% (Reputasi ≥ ' + IS.reputasi + ' diperlukan).</span></p>' +
        calonL('Datuk (Persekutuan)', IS.fed) + calonL('gelaran negeri tahap 1', IS.negeri);
    }
    h += W.NusaGelaran3D ? W.NusaGelaran3D.togol() : '';                                                   // v16.06
    var TD = r.tahapDatuk, TP = r.tahapDatukPerlu, cukup = TD >= TP;                                       // v13.88: kiraan gelaran tahap Datuk
    h += '<p class="note" style="margin:2px 0"><b>Gelaran tahap Datuk: ' + Math.min(TD, 5) + ' / ' + TP + '</b> · <span>' + (cukup ? '✓ syarat Tan Sri dan gelaran negeri tahap 2 dipenuhi' : 'perlu ' + TP + ' untuk Tan Sri dan gelaran negeri tahap 2') + '</span></p>' +
      '<div style="height:8px;background:var(--bg-elev-1);border-radius:9px;overflow:hidden;margin:2px 0 6px"><i style="display:block;height:100%;width:' + Math.round(Math.min(1, TD / TP) * 100) + '%;background:var(--ok, #1f7a4d)"></i></div>' +
      '<p class="note" style="font-size:.76rem;margin:0 0 4px">Datuk (persekutuan), gelaran tahap 1 negeri sendiri dan gelaran negeri lain (maks. 5).</p><ul style="list-style:none;padding:0;margin:6px 0">';
    /* v16.05: tempoh cukup tetapi belum dikurnia: nyatakan syarat yang kurang, atau bulan istiadat seterusnya */
    function sebab(k, x) {
      if (k || !x || !x.cukupBulan) { return ''; } var T = { integriti: 'Integriti ', reputasi: 'Reputasi ', datuk: 'gelaran tahap Datuk ' };
      return '<li class="gl-sebab"><b>' + (x.kurang.length ? '⚠️ Tempoh cukup. Belum lulus:' : '⏳ Semua syarat cukup:') + '</b> ' + (x.kurang.length ? x.kurang.map(function (z) { return '<span>' + (T[z.k] ? T[z.k] + z.a + ' / ' + z.b : z.k === 'dahulu' ? 'gelaran tahap sebelumnya' : 'rekod disiplin bersih') + '</span>'; }).join(' · ')
        : '<span>istiadat bulan ' + x.istiadat + '</span> · <span>peluang ' + (IS ? IS.peluang : 0) + '%</span>' + (x.cuba ? ' · <span>tidak terpilih tahun ini</span>' : '')) + '</li>';
    }
    function kurangD() { return cukup ? '' : ' · gelaran tahap Datuk ' + TD + ' / ' + TP; }
    h += '<li' + (r.dato ? '' : ' style="opacity:.55"') + '>' + (r.dato ? '✅' : '🔒') + ' <b>Datuk</b> · Ketua Sayap Pusat / Menteri, selepas ' + Math.round(r.bulanLayak / 12) + ' tahun berkhidmat' + (r.dato ? ' · <i>dikurniakan</i>' : (r.bulanDato ? ' · ' + Math.min(r.bulanDato, r.bulanLayak) + '/' + r.bulanLayak + ' bulan' : '')) + '</li>' + sebab(r.dato, r.sekatDato);
    h += '<li' + (r.tansri ? '' : ' style="opacity:.55"') + '>' + (r.tansri ? '✅' : '🔒') + ' <b>Tan Sri</b> · Naib Presiden / Presiden / Timbalan PM / PM, Integriti ≥ 70, ' + TP + ' gelaran tahap Datuk' + (r.tansri ? ' · <i>dikurniakan</i>' : (r.bulanTan ? ' · ' + Math.min(r.bulanTan, r.bulanLayak) + '/' + r.bulanLayak + ' bulan' : '') + kurangD()) + '</li>' + sebab(r.tansri, r.sekatTan);
    var T = GL.CONFIG.TUN, N = GL.CONFIG.NEGERI;                                                         // v13.13: Tun dan gelaran negeri
    h += '<li' + (r.tun ? '' : ' style="opacity:.55"') + '>' + (r.tun ? '✅' : '🔒') + ' <b>Tun</b> · bekas / penyandang Perdana Menteri ' + T.bulanPM + ' bulan, Integriti ≥ ' + T.integriti + ', tiada hukuman disiplin · atau dilantik Yang di-Pertua Negeri' + (r.tun ? ' · <i>dikurniakan</i>' : (r.bulanPM ? ' · PM ' + Math.min(r.bulanPM, T.bulanPM) + '/' + T.bulanPM + ' bulan' : '')) + '</li></ul>';
    var syarat = r.sarawak ? { t1: 'ADUN / Menteri Negeri ' + N.bulan + ' bulan, Integriti ≥ ' + N.int1, ts: 'Menteri Sarawak ' + N.sri + ' bulan, Integriti ≥ ' + N.int1, t2: 'Timbalan Premier / Premier / Timbalan PM ' + N.amar + ' bulan, ' + TP + ' gelaran tahap Datuk', t3: 'Premier ' + N.patinggi + ' bulan', t4: 'Premier ' + N.pehin + ' bulan (jumlah)' }
      : r.wp ? { t1: 'Ahli Parlimen kerusi Wilayah Persekutuan ' + N.bulan + ' bulan, Integriti ≥ ' + N.int1, t3: 'Menteri / Timbalan Menteri ' + N.bulan + ' bulan, Integriti ≥ ' + N.int2, t4: 'Perdana Menteri / Timbalan PM ' + N.bulan + ' bulan, Integriti ≥ ' + N.int4 }
      : { t1: 'ADUN / EXCO ' + N.bulan + ' bulan, Integriti ≥ ' + N.int1, t2: 'EXCO / MB ' + N.bulan + ' bulan, Integriti ≥ ' + N.int3, t3: 'MB / Ketua Menteri ' + N.bulan + ' bulan, Integriti ≥ ' + N.int2 + ', ' + TP + ' gelaran tahap Datuk', t4: 'MB / Ketua Menteri ' + N.mb4 + ' bulan, Integriti ≥ ' + N.int4 + ', tiada hukuman disiplin' };
    var had = r.sarawak ? { t1: N.bulan, ts: N.sri, t2: N.amar, t3: N.patinggi, t4: N.pehin } : { t1: N.bulan, t2: N.bulan, t3: N.bulan, t4: r.wp ? N.bulan : N.mb4 };
    h += '<h3 style="margin:10px 0 4px;font-size:.9rem">🏵️ Gelaran Negeri ' + esc(r.negeriNama) + '</h3><ul style="list-style:none;padding:0;margin:6px 0">';   // v14.55: tangga gelaran sebenar negeri
    r.negeri.forEach(function (x) {
      h += '<li' + (x.diperoleh ? '' : ' style="opacity:.55"') + '>' + (x.diperoleh ? '✅' : '🔒') + ' <b data-i18n-skip>' + esc(x.nama) + '</b> <small data-i18n-skip>' + esc(x.darjah) + '</small> · ' + esc(syarat[x.kod] || '') +
        (x.diperoleh ? ' · <i>' + (x.diperoleh.kehormat ? 'kehormat' : 'dikurniakan') + '</i>' : (x.bulan ? ' · ' + Math.min(x.bulan, x.sekat ? x.sekat.perlu : had[x.kod]) + '/' + (x.sekat ? x.sekat.perlu : had[x.kod]) + ' bulan' : '')) + '</li>' + sebab(x.diperoleh, x.sekat);
    });
    h += '</ul>';
    var sU = GL && GL.senaraiUlama ? GL.senaraiUlama(p) : [], uK = p.gelaran && p.gelaran.ulama || ''; if (sU.length) { h += '<p class="kp2-l">Panggilan agama</p><div class="kp2-kad"><div class="pc-cip" role="group">' + [''].concat(sU).map(function (u) { return '<button type="button" class="pc-c' + (uK === u ? ' is-on' : '') + '" aria-pressed="' + (uK === u) + '" data-gelaran-ulama="' + u + '">' + (u || 'Tiada') + '</button>'; }).join('') + '</div></div>'; }   // v16.30
    var BUs = W.MyPolitikBeruniform; if (BUs && BUs.bekas(p)) { var sr = !!p.pro.pangkat.sorok; h += '<div class="prkl-act"><div><b>🎖️ <span>Pangkat bersara</span></b><small>' + (sr ? 'Disembunyikan daripada nama.' : 'Dipaparkan di hadapan nama.') + '</small></div><button type="button" class="btn btn--sm" data-pangkat-sorok="' + (sr ? 0 : 1) + '">' + (sr ? 'Paparkan' : 'Sembunyikan') + '</button></div>'; }   // v17.47
    var tl = !!(p.gelaran && p.gelaran.tolak); h += '<div class="prkl-act"><div><b>' + (tl ? '🚫 Menolak gelaran baharu' : '🎖️ Menerima gelaran baharu') + '</b><small>Gelaran sedia ada tidak berubah.</small></div><button type="button" class="btn btn--sm" data-gelaran-tolak="' + (tl ? 0 : 1) + '">' + (tl ? 'Terima semula' : 'Tolak gelaran') + '</button></div>';   // v16.29
    if (r.semuaNegeri.length) {                                                                          // v14.55: semua gelaran negeri + Gelaran Utama
      h += '<h3 style="margin:10px 0 4px;font-size:.9rem">🗺️ Gelaran Saya</h3><ul style="list-style:none;padding:0;margin:6px 0">';
      r.semuaNegeri.forEach(function (x) { h += '<li>✅ <b data-i18n-skip>' + esc(x.nama) + '</b> <small data-i18n-skip>' + esc(x.darjah) + '</small> · ' + esc(x.negeri) + (x.kehormat ? ' · <i>kehormat</i>' : '') + '</li>'; });
      h += '</ul><p class="note" style="margin:6px 0 2px"><b>Gelaran Utama pada nama</b></p><div class="pc-cip" role="group">';
      var pilih = [{ v: '', l: 'Automatik (tertinggi)' }].concat(r.semuaNegeri.map(function (x) { return { v: x.negeri + '|' + x.kod, l: x.nama, n: x.negeri }; })), fedN = r.tun ? '' : r.tansri ? 'Tan Sri' : r.dato ? 'Datuk' : ''; if (fedN) { pilih.splice(1, 0, { v: 'FED', l: fedN, n: 'Persekutuan sahaja' }); }   // v16.05 (baris 97)
      pilih.forEach(function (c) { var on = (r.utama || '') === c.v; h += '<button type="button" class="pc-c' + (on ? ' is-on' : '') + '" data-gelaran-utama="' + esc(c.v) + '" aria-pressed="' + on + '">' + (c.n ? '<span data-i18n-skip>' + esc(c.l) + '</span> · ' + esc(c.n) : esc(c.l)) + '</button>'; });
      h += '</div>';
      if (r.tansri && !r.tun) { h += '<p class="note" style="font-size:.78rem;margin:4px 0">Tan Sri dan gelaran negeri dipapar bersama kerana kedua-duanya dikurnia berasingan. Pilih "Persekutuan sahaja" jika mahu satu gelaran.</p>'; }   // v16.05 (baris 89)
      if (r.pasangan && p.keluarga && p.keluarga.pasangan && p.keluarga.pasangan.j === 'P') { h += '<p class="note" style="font-size:.78rem;margin:4px 0">Gelaran pasangan: <b data-i18n-skip>' + esc(r.pasangan) + '</b></p>'; }
    }
    var LU = GL.CONFIG.LUAR;                                                                              // v13.30: gelaran negeri lain
    h += '<h3 style="margin:10px 0 4px;font-size:.9rem">🌏 Gelaran Negeri Lain (' + r.luar.length + ' / ' + LU.had + ')</h3><ul style="list-style:none;padding:0;margin:6px 0">';
    r.luar.forEach(function (x) { h += '<li>✅ <b>' + esc(x.nama) + '</b> · ' + esc(x.negeri) + ' · ' + x.tahun + '</li>'; });
    h += '</ul>' + (r.luar.length < LU.had ? '<p class="note" style="font-size:.78rem">Menteri Penuh / Timbalan PM / PM: ' + Math.min(r.bulanLuarF, LU.fed) + ' / ' + LU.fed + ' bulan. Naib Presiden ke atas: ' + Math.min(r.bulanLuarP, LU.parti) + ' / ' + LU.parti + ' bulan. Integriti ≥ ' + LU.integriti + '. Negeri yang kerap dijelajah lebih berpeluang.</p>' : '');
    if (r.kekalDisiplin) { h += '<div class="banner banner--warn"><strong>⚠️ Status: ' + (r.statusParti === 'dipecat' ? 'Dipecat parti' : 'Digantung parti') + '</strong><span>Gelaran kekal: dikurnia Istana, bukan parti. Kurniaan baharu ditangguh sehingga kembali aktif.</span></div>'; }   // v14.87
    if (r.dilucut && r.dilucut.length) {   // v14.83: senarai gelaran yang dilucutkan (gelaran baharu tidak terjejas)
      h += '<div class="banner banner--warn"><strong>Gelaran ditarik balik oleh Istana (sabitan mahkamah)</strong><ul style="margin:4px 0 0;padding-left:18px">' + r.dilucut.map(function (x) {
        return '<li><span data-i18n-skip>' + esc(x.nama) + '</span>' + (x.negeri ? ' · ' + esc(x.negeri) : '') + (x.ditarik && x.ditarik.tahun ? ' · ' + x.ditarik.tahun : '') + '</li>'; }).join('') + '</ul></div>';
    }
    return h + '<p class="note" style="font-size:.78rem">Dikurniakan secara fiksyen oleh pihak istana. Kekal walaupun digantung atau dipecat parti; ditarik balik oleh Istana jika disabitkan mahkamah. Kesan: Reputasi +2 setiap anugerah, awalan nama pada profil dan Rumusan Kerjaya.' + (r.awalan ? ' Nama pada profil: <b>' + esc(r.awalan + p.nama) + '</b>' : '') + '</p></section>';
  }
  function kad(p) {
    try { return (SM ? kadSampingan(p) : '') + (GL ? kadGelaran(p) : ''); } catch (e) { return ''; }
  }

  W.document.addEventListener('click', function (ev) {                                          // v16.05 (baris 94): dari Profil terus ke kad Gelaran
    if (!(ev.target.closest && ev.target.closest('[data-gl-ke]'))) { return; }
    W.setTimeout(function () { var k = W.document.getElementById('kad-gelaran'), x = k; while (x && x.parentElement) { if (x.tagName === 'DETAILS') { x.open = true; } x = x.parentElement; } if (k) { k.scrollIntoView({ block: 'start' }); } }, 120);
  });
  (function () { var g = W.document.createElement('style'); g.textContent = '.gl-sebab{margin:2px 0 6px 26px;padding:5px 9px;font-size:.84rem;border-left:4px solid var(--warning,#d98b06);background:var(--bg-elev-1,#fffdf0)}#kad-gelaran{scroll-margin-top:84px}'; W.document.head.appendChild(g); })();
  W.document.addEventListener('click', function (ev) {                                          // v16.29: tolak gelaran baharu
    var gu = ev.target.closest ? ev.target.closest('[data-gelaran-ulama]') : null; if (gu && GL && GL.setUlama) { var ru = GL.setUlama(gu.getAttribute('data-gelaran-ulama')); toast(ru.ok ? ru.mesej : ru.ralat, ru.ok ? 'ok' : 'ralat'); if (ru.ok) { segarkan(); } return; }   // v16.30
    var ps = ev.target.closest ? ev.target.closest('[data-pangkat-sorok]') : null; if (ps) { var rs = W.MyPolitikBeruniform.setSorok(ps.getAttribute('data-pangkat-sorok') === '1'); toast(rs.ok ? rs.mesej : rs.ralat, rs.ok ? 'ok' : 'ralat'); segarkan(); return; }
    var gt = ev.target.closest ? ev.target.closest('[data-gelaran-tolak]') : null; if (!gt || !GL || !GL.setTolak) { return; } var r = GL.setTolak(gt.getAttribute('data-gelaran-tolak') === '1'); toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); if (r.ok) { segarkan(); }
  });
  W.document.addEventListener('click', function (ev) {                                          // v14.55: pilih Gelaran Utama
    var gu = ev.target.closest ? ev.target.closest('[data-gelaran-utama]') : null;
    if (!gu || !GL || !GL.pilihUtama) { return; }
    var r = GL.pilihUtama(gu.getAttribute('data-gelaran-utama')); toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); if (r.ok) { segarkan(); }
  });
  W.document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-sampingan]') : null;
    if (!t || t.disabled || !SM) { return; }
    var r = t.getAttribute('data-sampingan') === 'jual' ? SM.jual(t.getAttribute('data-i')) : SM.laburkan(t.getAttribute('data-jenis'), t.getAttribute('data-aras'));
    toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); if (r.ok) { segarkan(); }
  });

  W.NusaSampingan_UI = { kad: kad };
})(window);
/* js/mp-goyah.js */
;/* ==========================================================================
   Nusa Politik — js/mp-goyah.js   (v16.93, maklum balas baris 338, mockup dipersetujui)
   ⚠️ MP goyah: setiap MP goyah (js/pm.js m.goyah) kini bernama, ada sebab dan risiko lompat. Perdana Menteri boleh berbincang.
     - Perbincangan sekali sebulan bagi setiap MP. Tawaran yang sepadan dengan sebab memberi kesan lebih besar. 80% berjaya.
     - Risiko 25% ke bawah: MP kembali menyokong (Kestabilan Kabinet +3).
     - Janji jawatan mesti ditunaikan (rombakan) dalam 8 bulan; jika tidak, tiga MP lain goyah.
     - MP yang lompat: tukar parti = kerusi dikosongkan (Perkara 49A), PRK dibuka; atau kekal dalam parti tetapi tidak menyokong ("ingkar").
     - ✍️ Akuan setia: sekali sepenggal, dalam 6 bulan pertama. Peluang lompat −40%, Kestabilan naik, Populariti −2, segelintir enggan.
   State p.mpGoyah = { l:[{ id, nama, kw, sebab, r, i, cakap, ingkar }], n, janji:{ i, tr }|null, akuan:{ k, cara, enggan, jumlah }|null, akhir }
   ANDAIAN: semua angka penyeimbang simulasi; nama dan sebab rekaan. Akuan tidak mengikat di sisi undang-undang dalam permainan ini.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikMPGoyah = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PM() { return modul('MyPolitikPM', 'pm.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var SEBAB = {
    jawatan: { nama: 'Tiada jawatan kerajaan', kata: 'Saya sudah lama berkhidmat. Nama saya tidak pernah disebut.', padan: ['glc', 'janji'] },
    dana: { nama: 'Kawasan tidak dapat peruntukan', kata: 'Jalan di kawasan saya masih rosak. Apa saya mahu jawab kepada pengundi?', padan: ['dana'] },
    dasar: { nama: 'Tidak setuju dasar kerajaan', kata: 'Saya tidak pernah ditanya sebelum dasar itu diumumkan.', padan: ['dengar'] },
    parti: { nama: 'Didekati parti lawan', kata: 'Mereka menawarkan masa depan yang lebih cerah.', padan: ['undang', 'dengar'] }
  };
  var CARA = {
    glc: { ikon: '🏢', nama: 'Tawar jawatan GLC', ap: 1, r: 20, padan: 50, integriti: -2 },
    dana: { ikon: '🏗️', nama: 'Tambah peruntukan kawasan', ap: 0, myr: 50000, r: 15, padan: 50 },
    janji: { ikon: '🤝', nama: 'Janji jawatan selepas rombakan', ap: 1, r: 15, padan: 45 },
    dengar: { ikon: '👂', nama: 'Dengar dan jelaskan dasar', ap: 1, r: 12, padan: 40 },
    undang: { ikon: '⚖️', nama: 'Ingatkan kesan Perkara 49A', ap: 1, r: 5, padan: 45 }
  };
  var CONFIG = { MULA: [40, 80], SELAMAT: 25, JAYA: 0.8, GAGAL: 10, BOCOR: 0.2, STABIL: 3, NAIK: 4, LOMPAT: 1 / 3, TUKAR: 0.5, BAHARU: 0.08, PULIH: 0.35, JANJI: 8,
    AKUAN: { semua: { ap: 3, stabil: 5, enggan: 0.12 }, rakan: { ap: 2, stabil: 2, enggan: 0.08 } }, AKUAN_BULAN: 6, AKUAN_FAKTOR: 0.6, AKUAN_POP: -2 };
  function pm(p) { return !!(PM() && PM().isPrimeMinister(p)); }
  function get(p) { var x = p && p.mpGoyah && typeof p.mpGoyah === 'object' ? salin(p.mpGoyah) : {}; x.l = Array.isArray(x.l) ? x.l : []; x.n = Number(x.n) || 0; return x; }
  function kunci(p) { var k = p.kerusiNasional; return k ? String(k.tahun || '') + '-' + (k.bulan || '') : ''; }
  function akuan(p, x) { x = x || get(p); return x.akuan && x.akuan.k === kunci(p) ? x.akuan : null; }
  function baharu(p, x) {
    x.n += 1; var r = S().rngBerbenih(p.id + '|goyah|' + x.n), D = modul('MyPolitikData', 'data.js'), L = modul('MyPolitikPRKLuar', 'prk-luar.js'), ks = Object.keys(SEBAB), et = r(), kaum = et < 0.6 ? 'melayu' : et < 0.8 ? 'cina' : et < 0.88 ? 'india' : 'dayak', j = r() < 0.8 ? 'L' : 'P', kw = { nama: '' };
    try { kw = L.namaKerusi(p, false, r, r() < 0.6 ? 'PARTI' : 'RAKAN'); } catch (e) { /* tiada */ }
    return { id: 'g' + x.n, nama: D.janaNama(r, j, null, { etnik: kaum, polos: true, umur: 40 + Math.floor(r() * 22), tahun: parseInt(p.tahun, 10) }), kw: kw.nama, sebab: ks[Math.floor(r() * ks.length)], r: Math.round(CONFIG.MULA[0] + r() * (CONFIG.MULA[1] - CONFIG.MULA[0])), i: idx(p), cakap: 0, ingkar: false };
  }
  /** Samakan senarai bernama dengan kiraan m.goyah. */
  function selaras(p, x, n) {
    while (x.l.length < n && x.l.length < 40) { x.l.push(baharu(p, x)); }
    while (x.l.length > n) { var a = x.l.filter(function (z) { return !z.ingkar; }).sort(function (u, v) { return u.r - v.r; })[0] || x.l[0]; x.l = x.l.filter(function (z) { return z !== a; }); } return x;
  }
  function simpan(p, x, m, kes, log, patch) { m.goyah = x.l.length; var r = S().applyEffects(kes || {}, { kiraTindakan: false, patch: Object.assign({ mpGoyah: x, pm: m }, patch || {}), log: log ? { tindakan: 'mp_goyah', nama: log, peringkat: 'ahli' } : undefined }); return r && r.ok ? { ok: true } : { ok: false, ralat: r && r.ralat || 'Gagal.' }; }
  function ambilM(p) { return salin(PM().getPM(p)); }
  function kini(p) { return selaras(p, get(p), Number(PM().getPM(p).goyah) || 0); }
  function semak(p, id, cara) {
    var C = CARA[cara], z = kini(p).l.filter(function (q) { return q.id === id; })[0]; if (!pm(p)) { return 'Hanya Perdana Menteri.'; } if (!C || !z) { return 'Pilihan tidak sah.'; } if (z.ingkar) { return 'MP ini sudah menarik sokongan.'; }
    return z.cakap === idx(p) ? 'Sudah berbincang bulan ini.' : cara === 'janji' && get(p).janji ? 'Janji terdahulu belum ditunaikan.' : (Number(p.ap) || 0) < C.ap ? 'AP tidak mencukupi.' : C.myr && (Number(p.myr) || 0) < C.myr ? 'Dana tidak mencukupi.' : '';
  }
  function bincang(id, cara, o) {
    var p = S().loadPlayer(), e = semak(p, id, cara); if (e) { return { ok: false, ralat: e }; } var x = kini(p), z = x.l.filter(function (q) { return q.id === id; })[0], C = CARA[cara], m = ambilM(p), r = (o && o.rng) || S().rngBerbenih(p.id + '|' + idx(p) + '|bincang|' + id), jaya = r() < CONFIG.JAYA, kes = { ap: -C.ap }, bocor = false, j = SEBAB[z.sebab], lama = z.r; z.cakap = idx(p);
    if (C.myr) { kes.myr = -C.myr; } if (jaya) { z.r = Math.max(5, z.r - (j.padan.indexOf(cara) >= 0 ? C.padan : C.r)); if (cara === 'janji') { x.janji = { i: idx(p), tr: p.jemaah && p.jemaah.tahunRombak || 0 }; } } else { z.r = Math.min(95, z.r + CONFIG.GAGAL); bocor = r() < CONFIG.BOCOR; }
    var balik = z.r <= CONFIG.SELAMAT; if (balik) { x.l = x.l.filter(function (q) { return q !== z; }); m.cabinetStability = clamp((Number(m.cabinetStability) || 0) + CONFIG.STABIL, 0, 100); }
    var h = simpan(p, x, m, kes, 'Berbincang dengan MP goyah: ' + z.nama); if (!h.ok) { return h; } if (jaya && C.integriti) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { I.ubahSkor(C.integriti, 'Jawatan GLC untuk MP goyah'); } catch (e2) { /* abai */ } } if (bocor) { var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.laras) { K.laras({ pop: -1 }); } }
    return { ok: true, jaya: jaya, balik: balik, dari: lama, ke: z.r, mesej: balik ? z.nama + ' kembali menyokong kerajaan. Kestabilan Kabinet +' + CONFIG.STABIL + '.' : jaya ? 'Risiko lompat ' + z.nama + ' turun kepada ' + z.r + '%.' : z.nama + ' tidak yakin. Risiko lompat naik kepada ' + z.r + '%.' + (bocor ? ' Perbincangan bocor kepada media: Populariti −1.' : '') };
  }
  /* ---------- ✍️ Akuan setia ---------- */
  function semakAkuan(p, cara) {
    var A = CONFIG.AKUAN[cara], k = p.kerusiNasional; if (!pm(p) || !k) { return 'Hanya Perdana Menteri.'; } if (akuan(p)) { return 'Akuan sudah dibuat penggal ini.'; } if (idx(p) - ((parseInt(k.tahun, 10) || 0) * 12 + (parseInt(k.bulan, 10) || 1)) > CONFIG.AKUAN_BULAN) { return 'Hanya dalam 6 bulan pertama penggal.'; }
    return !A ? 'Pilihan tidak sah.' : (Number(p.ap) || 0) < A.ap ? 'AP tidak mencukupi.' : '';
  }
  function mintaAkuan(cara) {
    var p = S().loadPlayer(), e = semakAkuan(p, cara); if (e) { return { ok: false, ralat: e }; } var A = CONFIG.AKUAN[cara], kb = PM().kerusiBlok(p) || { kerajaan: 112, sendiri: 80 }, jum = cara === 'semua' ? kb.kerajaan : Math.max(1, kb.kerajaan - kb.sendiri), eg = Math.round(jum * A.enggan * (1.4 - clamp(Number(p.reputasi) || 50, 0, 100) / 125)), x = kini(p), m = ambilM(p);
    x.akuan = { k: kunci(p), cara: cara, enggan: eg, jumlah: jum }; m.cabinetStability = clamp((Number(m.cabinetStability) || 0) + A.stabil, 0, 100); if (eg >= 6) { x.l.push(baharu(p, x)); }
    var h = simpan(p, x, m, { ap: -A.ap }, 'Akuan setia kepada Perdana Menteri'); if (!h.ok) { return h; } var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.laras) { K.laras({ pop: CONFIG.AKUAN_POP }); }
    return { ok: true, mesej: (jum - eg) + ' daripada ' + jum + ' MP menandatangani akuan. Kestabilan Kabinet +' + A.stabil + ', Populariti ' + CONFIG.AKUAN_POP + '.' };
  }
  /* ---------- Bulanan (selepas pm.js) ---------- */
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat || !pm(p) || !p.kerusiNasional) { return { peristiwa: ev }; } var i = idx(p), x = get(p); if (x.akhir === i) { return { peristiwa: ev }; } x.akhir = i;
    var m = ambilM(p), r = (o && o.rng) || S().rngBerbenih(p.id + '|' + i + '|goyah'), ak = akuan(p, x), kata = function (t) { ev.push({ jenis: 'mp_goyah', mesej: t }); }, ingkar = x.l.filter(function (z) { return z.ingkar; }).length;
    selaras(p, x, Math.max(Number(m.goyah) || 0, ingkar)); if (r() < CONFIG.BAHARU * (ak ? CONFIG.AKUAN_FAKTOR : 1) * (m.cabinetStability < 50 ? 1.6 : 1)) { var b = baharu(p, x); x.l.push(b); kata('⚠️ ' + b.nama + ' (' + b.kw + ') mula goyah. Berbincang di Pejabat PM › MP goyah.'); }
    if (x.janji) { if ((p.jemaah && p.jemaah.tahunRombak || 0) !== x.janji.tr) { x.janji = null; } else if (i - x.janji.i >= CONFIG.JANJI) { x.janji = null; for (var q = 0; q < 3; q++) { x.l.push(baharu(p, x)); } kata('Janji jawatan tidak ditunaikan. Tiga lagi MP kini goyah.'); } }
    var pergi = null; x.l.forEach(function (z) { if (z.ingkar) { return; } if (z.i < i && !pergi && r() < z.r / 100 * CONFIG.LOMPAT * (ak ? CONFIG.AKUAN_FAKTOR : 1)) { pergi = z; } else if (z.cakap !== i - 1) { z.r = Math.min(95, z.r + CONFIG.NAIK); } });
    var tukar = false; if (pergi) { tukar = r() < (pergi.sebab === 'parti' ? 0.9 : CONFIG.TUKAR); if (tukar) { x.l = x.l.filter(function (z) { return z !== pergi; }); } else { pergi.ingkar = true; pergi.r = 100; kata('🔀 ' + pergi.nama + ' (' + pergi.kw + ') kekal dalam parti tetapi tidak lagi menyokong kerajaan. Majoriti berkurang satu.'); } }
    simpan(p, x, m); if (tukar) { kosong(p, pergi, r, kata); } return { peristiwa: ev };
  }
  /** Tukar parti: Perkara 49A. PRK dibuka jika tiada PRK lain; jika ada, kerusi berpindah kepada blok lawan. */
  function kosong(p0, z, r, kata) {
    var L = modul('MyPolitikPRKLuar', 'prk-luar.js'), K = modul('MyPolitikKerusiSemasa', 'kerusi-semasa.js'), p = S().loadPlayer(), dibuka = false;
    try { if (L && !L.getPL(p).aktif && !(p.pru && p.pru.aktif)) { var b = K && K.blok ? K.blok(p, false) : null; L.buka(p, b || { RAKAN: 0 }, false, 'PARTI', r); var q = S().loadPlayer(), pl = salin(L.getPL(q)); if (pl.aktif && z.kw) { pl.aktif.kerusi = z.kw; pl.aktif.id = idx(q) + '-' + z.kw; S().applyEffects({}, { kiraTindakan: false, patch: { prkLuar: pl } }); } dibuka = !!pl.aktif; } else if (K && K.geser) { K.geser({ dun: false, dari: 'PARTI', ke: 'PN', kerusi: z.kw, sebab: 'lompat' }); } } catch (e) { dibuka = false; }
    kata('🚪 ' + z.nama + ' (' + z.kw + ') menyertai parti lawan. Kerusinya dikosongkan (Perkara 49A).' + (dibuka ? ' PRK diadakan bulan ini.' : ''));
  }
  function keadaan(p) {
    if (!pm(p)) { return null; } var x = kini(p), kb = PM().kerusiBlok(p), ak = akuan(p, x), n = PM().majoriti(p);
    return { senarai: x.l.map(function (z) { return Object.assign({}, z, { sebabNama: SEBAB[z.sebab].nama, kata: SEBAB[z.sebab].kata, pilihan: z.ingkar ? [] : Object.keys(CARA).map(function (c) { var C = CARA[c]; return { id: c, ikon: C.ikon, nama: C.nama, ap: C.ap, myr: C.myr || 0, kesan: SEBAB[z.sebab].padan.indexOf(c) >= 0 ? C.padan : C.r, padan: SEBAB[z.sebab].padan.indexOf(c) >= 0, sebab: semak(p, z.id, c) }; }) }); }).sort(function (a, b) { return b.r - a.r; }),
      kerajaan: kb ? kb.kerajaan : null, sokong: n, akuan: ak, bolehAkuan: semakAkuan(p, 'rakan') !== 'Hanya dalam 6 bulan pertama penggal.' && !ak, semakAkuan: { semua: semakAkuan(p, 'semua'), rakan: semakAkuan(p, 'rakan') }, janji: x.janji ? CONFIG.JANJI - (idx(p) - x.janji.i) : null };
  }
  /** js/disiplin-ahli.js: buang MP ingkar yang dikenakan tindakan. */
  function buang(id) { var p = S().loadPlayer(), x = kini(p), m = ambilM(p), z = x.l.filter(function (q) { return q.id === id; })[0]; if (!z) { return null; } x.l = x.l.filter(function (q) { return q !== z; }); simpan(p, x, m); return z; }
  return { CONFIG: CONFIG, SEBAB: SEBAB, CARA: CARA, get: get, kini: kini, semak: semak, bincang: bincang, akuan: akuan, semakAkuan: semakAkuan, mintaAkuan: mintaAkuan, prosesBulan: prosesBulan, keadaan: keadaan, buang: buang };
});
/* js/mp-goyah-ui.js */
;/* ==========================================================================
   Nusa Politik — js/mp-goyah-ui.js   (v16.93, baris 338)
   Sub-tab Pejabat PM › ⚠️ MP goyah: senarai, perbincangan dan akuan setia. Atribut: data-mpg.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikMPGoyah, S = W.MyPolitikSave; if (!D || !M || !S) { return; } var buka = '';
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var no = W.NusaAsas.tetap;
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' style="color:var(--danger)"' : '') + '>' + b + '</b></div>'; }
  function op(a, ikon, nama, ket, kanan, sebab, on) { return '<button type="button" class="pdk-o" data-mpg="' + a + '"' + (on === undefined ? '' : ' aria-expanded="' + on + '"') + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + (sebab ? t(sebab) : ket) + '</small></span><em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right">' + kanan + '</em></button>'; }
  function panel(p) {
    try {
      var k = M.keadaan(p); if (!k) { return ''; } var C = M.CONFIG, h = '<h3 class="mof-h">⚠️ <span>MP goyah</span></h3>';
      h += kv('Kerusi kerajaan', no(k.kerajaan === null ? '–' : k.kerajaan)) + kv('Masih menyokong anda', no((k.sokong === null ? '–' : k.sokong) + ' / 222'), k.sokong !== null && k.sokong < 112);
      if (!k.senarai.length) { h += '<p class="note">Tiada MP goyah sekarang. Kestabilan Kabinet yang tinggi mengekalkannya begitu.</p>'; }
      k.senarai.forEach(function (z) {
        var on = buka === z.id; h += op('buka:' + z.id, z.ingkar ? '🔀' : '👤', no(z.nama), no(z.kw) + ' · ' + t(z.ingkar ? 'Tidak lagi menyokong' : z.sebabNama), z.ingkar ? '<span>Ingkar</span>' : no(z.r + '%'), '', on);
        if (on) { h += '<div style="margin:4px 0 12px 12px"><p class="note">' + (z.ingkar ? t('MP ini kekal dalam parti. Presiden parti boleh membawanya ke badan disiplin.') : '“' + t(z.kata) + '”') + '</p>' + z.pilihan.map(function (c) { return op('cakap:' + z.id + ':' + c.id, c.ikon, c.nama, (c.padan ? '<b style="color:var(--success)">Sesuai</b> · ' : '') + '<span>Risiko</span> ' + no('−' + c.kesan + '%'), no(c.myr ? 'RM ' + c.myr.toLocaleString('en') : c.ap + ' AP'), c.sebab); }).join('') + '</div>'; }
      });
      if (k.senarai.length) { h += '<p class="note">Peratus ialah risiko lompat dalam tiga bulan. Perbincangan gagal satu daripada lima kali.</p>'; } if (k.janji !== null) { h += '<p class="note">🤝 ' + t('Janji jawatan perlu ditunaikan melalui rombakan dalam ' + k.janji + ' bulan.') + '</p>'; }
      h += '<h3 class="mof-h">✍️ <span>Akuan setia</span></h3>'; if (k.akuan) { h += kv('Sudah tandatangan', no((k.akuan.jumlah - k.akuan.enggan) + ' / ' + k.akuan.jumlah)) + kv('Enggan tandatangan', no(k.akuan.enggan), k.akuan.enggan > 0) + '<p class="note">Peluang MP lompat berkurang 40% sepanjang penggal ini.</p>'; }
      else if (k.bolehAkuan) { h += '<p class="note">Akuan mengurangkan risiko lompat, tetapi media akan bertanya kenapa anda memerlukannya.</p>' + [['semua', '📜', 'Minta semua MP tandatangan'], ['rakan', '🤝', 'Minta parti rakan sahaja']].map(function (z) { var A = C.AKUAN[z[0]]; return op('akuan:' + z[0], z[1], z[2], '<span>Kestabilan Kabinet</span> ' + no('+' + A.stabil) + ' · <span>Populariti</span> ' + no('−2'), no(A.ap + ' AP'), k.semakAkuan[z[0]]); }).join(''); }
      else { h += '<p class="note">Akuan setia hanya boleh diminta dalam enam bulan pertama penggal.</p>'; }
      return h;
    } catch (e) { return ''; }
  }
  function bil(p) { try { return M.keadaan(p).senarai.filter(function (z) { return !z.ingkar && z.cakap !== (parseInt(p.tahun, 10) * 12 + parseInt(p.bulan, 10)); }).length; } catch (e) { return 0; } }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-mpg]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-mpg').split(':'), r = null;
    if (a[0] === 'buka') { buka = buka === a[1] ? '' : a[1]; } else if (a[0] === 'cakap') { r = M.bincang(a[1], a[2]); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } } else if (a[0] === 'akuan') { r = M.mintaAkuan(a[1]); }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaMPGoyahUI = { panel: panel, bil: bil };
})(window);
/* js/disiplin-ahli.js */
;/* ==========================================================================
   Nusa Politik — js/disiplin-ahli.js   (v16.95, komen Threads, mockup v16-pecat-ahli dipersetujui dengan pindaan)
   ⚖️ Presiden membawa ahli kepada badan disiplin parti. Yang memutuskan ialah badan itu, bukan Presiden atau Majlis Tertinggi.
     - Sasaran: pencabar (js/rival.js), MP ingkar (js/mp-goyah.js) dan dua pemimpin pusat rekaan.
     - 📩 surat tunjuk sebab (1 AP, kuasa pencabar −8) · ⏸️ gantung (3 AP, perlu 50%) · 🚪 pecat (4 AP, perlu 60%).
     - Pujuk ahli badan: +6 setiap kali (1 AP, maks 3). Keputusan pada bulan berikutnya.
     - Had: satu kes setiap 6 bulan, ditutup dalam musim pemilihan parti; kes ketiga dalam 36 bulan = Sokongan Perwakilan −10.
   Nama badan mengikut parti: js/parti.js (UMNO, PKR, BERSATU: Lembaga Disiplin; PAS, DAP: Jawatankuasa Tatatertib; AMANAH: Lembaga Tatatertib;
     MCA: Jawatankuasa Disiplin Pusat; MIC, SUPP dan parti Sabah / Sarawak: Jawatankuasa Disiplin). Parti kecil: istilah umum.
   State p.disiplinAhli = { kes:{ jenis, s, nama, id, lv, pujuk, i, rekod }|null, akhir, log:[idx], surat:idx, siap:[nama], balas:{ i, nama, lv }|null }
   ANDAIAN: peratus, had dan kesan ialah penyeimbang simulasi. Semua nama rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikDisiplinAhli = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function MG() { return modul('MyPolitikMPGoyah', 'mp-goyah.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  /* Nama badan ditulis "Lembaga Disiplin"; js/parti.js menukarnya kepada istilah setiap parti semasa dipaparkan. */
  var NAMA = 'Lembaga Disiplin';
  var BADAN = {
    UMNO: { nota: 'Pemecatan disahkan oleh Majlis Kerja Tertinggi (Fasal 20.10).' },
    MCA: { nota: 'Syor hukuman dibawa kepada Majlis Presiden (Perkara 123).' },
    MIC: { nota: 'Presiden boleh menggantung ahli sehingga 12 bulan tanpa undian (Perkara 61).', terus: true },
    PAS: { nota: 'Rayuan dibuat kepada Majlis Syura Ulamak (Fasal 77).' },
    PKR: { nota: 'Syor hukuman dibawa kepada Majlis Pimpinan Pusat.' },
    BERSATU: { nota: 'Rayuan dibuat kepada Lembaga Rayuan dalam 14 hari.' },
    SUPP: { nota: 'Syor hukuman dibawa kepada Jawatankuasa Kerja Pusat.' }, PDP: { nota: 'Syor hukuman dibawa kepada Majlis Tertinggi.' }, PHRS: { nota: 'Syor hukuman dibawa kepada Majlis Tertinggi.' }
  };
  var JENIS = { surat: { ikon: '📩', nama: 'Surat tunjuk sebab', ap: 1, kuasa: -8 }, gantung: { ikon: '⏸️', nama: 'Gantung keahlian', ap: 3, perlu: 50, bulan: 36 }, pecat: { ikon: '🚪', nama: 'Pecat daripada parti', ap: 4, perlu: 60 } };
  var CONFIG = { ASAS: 50, REKOD: 8, TANPA: -15, SETIA: 10, BEBAS: -5, PUJUK: 6, PUJUK_MAKS: 3, HINGAR: 8, JEDA: 6, PENGGAL: 36, KUKU: -10, KALAH: { perwakilan: -8, kuasa: 12 }, MENANG: { ajk: -4, akarUmbi: -3, reputasi: -2 }, REHAT: [6, 12], RAYU: 0.4, MUSIM: 7 };
  function badan(p) { var b = BADAN[p && p.parti] || {}; return { nama: NAMA, nota: b.nota || '', terus: !!b.terus }; }
  function presiden(p) { var P = modul('MyPolitikPRU', 'pru.js'); return !!(p && p.parti && P && P.adalahPresiden && P.adalahPresiden(p)); }
  function get(p) { var x = p && p.disiplinAhli && typeof p.disiplinAhli === 'object' ? salin(p.disiplinAhli) : {}; x.kes = x.kes || null; x.log = Array.isArray(x.log) ? x.log : []; x.siap = Array.isArray(x.siap) ? x.siap : []; x.balas = x.balas || null; return x; }
  function musim(p) { var E = modul('MyPolitikElection', 'election.js'); try { return !!(E && E.adalahTahunPemilihan(p.tahun) && (parseInt(p.bulan, 10) || 1) >= CONFIG.MUSIM); } catch (e) { return false; } }
  /** Dua pemimpin pusat rekaan setiap tahun (deterministik). */
  function pemimpin(p) {
    var D = modul('MyPolitikData', 'data.js'), o = []; for (var i = 0; i < 2; i++) { var r = S().rngBerbenih(p.id + '|disiplin|' + p.parti + '|' + p.tahun + '|' + i), n = D.janaNama(r, r() < 0.75 ? 'L' : 'P', i ? 'bahagian' : 'dato', {}); o.push({ s: 'pemimpin', id: 'l' + i, nama: n, ket: i ? 'Pemimpin kawasan' : 'Pemimpin pusat', setia: Math.round((i ? 35 : 12) + r() * 45) }); } return o;
  }
  function sasaran(p) {
    var x = get(p), o = [], r = p.rival && p.rival.senaraiPencabar || {}, M = MG(), P = modul('MyPolitikPM', 'pm.js');
    Object.keys(r).forEach(function (lv) { var z = r[lv]; if (z) { o.push({ s: 'pencabar', id: lv, nama: z.nama, ket: 'Pencabar anda', kuasa: Math.round(z.kuasa), rekod: !!z.serang || z.gaya === 'pemfitnah' || z.kuasa >= 55 }); } });
    if (M && P && P.isPrimeMinister(p)) { M.get(p).l.forEach(function (z) { if (z.ingkar) { o.push({ s: 'mp', id: z.id, nama: z.nama, ket: 'MP yang menarik sokongan', kw: z.kw, rekod: true }); } }); }
    pemimpin(p).forEach(function (z) { z.rekod = z.setia < 40; o.push(z); }); return o.filter(function (z) { return x.siap.indexOf(z.nama) < 0; });
  }
  function cari(p, s, id) { return sasaran(p).filter(function (z) { return z.s === s && z.id === id; })[0] || null; }
  /** Sokongan dijangka dalam badan disiplin (%). */
  function sokongan(p, z, pujuk) {
    var k = p.kesetiaan || {}, b = p.badan && p.badan.presiden && p.badan.presiden.disiplin, C = CONFIG;
    return Math.round(clamp(C.ASAS + ((Number(k.perwakilan) || 0) - 50) * 0.2 + ((Number(k.ajk) || 0) - 50) * 0.2 + (z.rekod ? C.REKOD : C.TANPA) + (b === 'setia' ? C.SETIA : b === 'cekap' ? C.BEBAS : 0) - (z.kuasa ? Math.max(0, z.kuasa - 40) * 0.15 : 0) + (pujuk || 0) * C.PUJUK, 5, 95));
  }
  function semak(p, jenis, s, id) {
    var x = get(p), J = JENIS[jenis], E = modul('MyPolitikEtika', 'etika.js'); if (!presiden(p)) { return 'Hanya Presiden parti.'; } if (!J || !cari(p, s, id)) { return 'Pilihan tidak sah.'; }
    try { if (E && E.getEtika(p).status !== 'baik') { return 'Keahlian anda sendiri sedang digantung.'; } } catch (e) { /* abai */ }
    if (musim(p)) { return 'Ditutup dalam musim pemilihan parti.'; } if ((Number(p.ap) || 0) < J.ap) { return 'AP tidak mencukupi.'; }
    if (jenis === 'surat') { return x.surat === idx(p) ? 'Satu surat sebulan.' : ''; } if (x.kes) { return 'Satu kes sedang berjalan.'; } return x.akhir && idx(p) - x.akhir < CONFIG.JEDA ? 'Kes seterusnya dalam ' + (CONFIG.JEDA - (idx(p) - x.akhir)) + ' bulan.' : '';
  }
  function simpan(x, kes, log, patch, tanpa) { var r = S().applyEffects(kes || {}, { kiraTindakan: false, tanpaKesukaran: true, patch: Object.assign({ disiplinAhli: x }, patch || {}), log: log && !tanpa ? { tindakan: 'disiplin_ahli', nama: log, peringkat: 'pusat' } : undefined }); return r && r.ok ? { ok: true } : { ok: false, ralat: r && r.ralat || 'Gagal.' }; }
  function ubahKuasa(p, lv, n) { var r = salin(p.rival); if (r.senaraiPencabar && r.senaraiPencabar[lv]) { r.senaraiPencabar[lv].kuasa = clamp(Math.round((r.senaraiPencabar[lv].kuasa + n) * 10) / 10, 10, 95); } return r; }
  function mula(jenis, s, id) {
    var p = S().loadPlayer(), e = semak(p, jenis, s, id); if (e) { return { ok: false, ralat: e }; } var x = get(p), z = cari(p, s, id), J = JENIS[jenis], b = badan(p), patch = {}, h;
    if (jenis === 'surat') { x.surat = idx(p); if (s === 'pencabar') { patch.rival = ubahKuasa(p, id, J.kuasa); } h = simpan(x, { ap: -J.ap, kesetiaan: s === 'pencabar' ? {} : { ajk: z.rekod ? 1 : -2 } }, 'Surat tunjuk sebab: ' + z.nama, patch); return h.ok ? { ok: true, mesej: 'Surat tunjuk sebab dihantar kepada ' + z.nama + '.' + (s === 'pencabar' ? ' Kuasa pencabar −8.' : z.rekod ? ' Sokongan AJK +1.' : ' Dia tidak bersalah: Sokongan AJK −2.') } : h; }
    x.kes = { jenis: jenis, s: s, id: id, nama: z.nama, pujuk: 0, i: idx(p), rekod: !!z.rekod, kuasa: z.kuasa || 0, setia: z.setia === undefined ? null : z.setia }; h = simpan(x, { ap: -J.ap }, J.nama + ': ' + z.nama); if (!h.ok) { return h; }
    if (b.terus && jenis === 'gantung') { var q = selesai(true, null); return { ok: true, mesej: q.mesej }; }
    return { ok: true, mesej: 'Kes ' + z.nama + ' dibawa kepada ' + b.nama + '. Keputusan bulan depan.' };
  }
  function semakPujuk(p) { var x = get(p); return !x.kes ? 'Tiada kes.' : x.kes.pujuk >= CONFIG.PUJUK_MAKS ? 'Had pujukan dicapai.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
  function pujuk() { var p = S().loadPlayer(), e = semakPujuk(p); if (e) { return { ok: false, ralat: e }; } var x = get(p); x.kes.pujuk += 1; var h = simpan(x, { ap: -1 }, 'Memujuk ahli badan disiplin'); return h.ok ? { ok: true, mesej: 'Sokongan dijangka +' + CONFIG.PUJUK + '%.' } : h; }
  function selesai(lulus, undi, rr) {
    var p = S().loadPlayer(), x = get(p), k = x.kes, b = badan(p), i = idx(p), C = CONFIG, kes = { kesetiaan: {} }, patch = {}, t = '', r = rr || S().rngBerbenih(p.id + '|' + i + '|disiplinAhli'), pecat = k.jenis === 'pecat'; x.kes = null; x.akhir = k.i;
    if (!lulus) { kes.kesetiaan.perwakilan = C.KALAH.perwakilan; if (k.s === 'pencabar') { patch.rival = ubahKuasa(p, k.id, C.KALAH.kuasa); } simpan(x, kes, 'Kes disiplin gagal: ' + k.nama, patch); return { ok: true, mesej: '❌ ' + b.nama + ' menolak kes ' + k.nama + ' (' + undi + '% menyokong). Sokongan Perwakilan −8' + (k.s === 'pencabar' ? ', kuasa pencabar +12' : '') + '.' }; }
    kes.kesetiaan = { ajk: C.MENANG.ajk, akarUmbi: C.MENANG.akarUmbi, perwakilan: 0 }; kes.reputasi = C.MENANG.reputasi; x.siap = x.siap.concat([k.nama]).slice(-30); x.log = x.log.filter(function (n) { return i - n < C.PENGGAL; }).concat([i]);
    t = '✅ ' + (k.nama + (pecat ? ' dipecat daripada parti' : b.terus ? ' digantung 12 bulan' : ' digantung tiga tahun')) + (undi === null ? ' atas kuasa Presiden' : ' oleh ' + b.nama + ' (' + undi + '% menyokong)') + '. Sokongan AJK −4, Akar Umbi −3, Reputasi −2.';
    if (k.s === 'pencabar') { var rv = salin(p.rival); delete rv.senaraiPencabar[k.id]; rv.siri = (Number(rv.siri) || 1) + 1; rv.rehat = rv.rehat || {}; rv.rehat[k.id] = i + C.REHAT[0] + Math.floor(r() * (C.REHAT[1] - C.REHAT[0] + 1)); patch.rival = rv; t += ' Tiada pencabar buat sementara.'; }
    if (k.s === 'pemimpin') { kes.kesetiaan.perwakilan = k.rekod ? 2 : -4; t += k.rekod ? ' Perwakilan melihat anda tegas: +2.' : ' Dia masih setia. Sokongan Perwakilan −4.'; }
    if (x.log.length >= 3) { kes.kesetiaan.perwakilan += C.KUKU; t += ' Kes ketiga dalam satu penggal: ahli menggelar anda "Presiden kuku besi". Sokongan Perwakilan −10.'; }
    if (pecat && k.s !== 'mp') { x.balas = { i: i + 1, nama: k.nama, s: k.s, id: k.id }; }
    simpan(x, kes, JENIS[k.jenis].nama + ' diluluskan: ' + k.nama, patch);
    if (k.s === 'mp') { MG().buang(k.id); if (pecat) { var K = modul('MyPolitikKerusiSemasa', 'kerusi-semasa.js'); try { K.geser({ dun: false, dari: 'PARTI', ke: 'LAIN', sebab: 'pecat' }); } catch (e) { /* abai */ } t += ' Kerusinya kekal sebagai Bebas (Perkara 49A).'; } else { t += ' Dia kini diam dan tidak lagi mengundi menentang anda.'; } }
    return { ok: true, mesej: t };
  }
  /** 🔥 Tindak balas orang yang dipecat. */
  function balasan(x, r) {
    var p = S().loadPlayer(), b = x.balas, n = r(), kes = {}, patch = {}, t; x.balas = null;
    if (n < 0.3) { var P = modul('MyPolitikPopulariti', 'populariti.js'); if (P && P.getPP) { var q = P.getPP(p); q.nilai = Math.round(clamp(q.nilai - 5, P.CONFIG.MIN || 5, 95)); patch.popParti = q; } t = '🏴 ' + b.nama + ' menubuhkan parti serpihan. Populariti Parti −5.'; }
    else if (n < 0.7) { kes.kesetiaan = { akarUmbi: -4 }; t = '🔀 ' + b.nama + ' menyertai parti lawan dan bergerak di kawasan anda. Sokongan Akar Umbi −4.'; }
    else if (r() < CONFIG.RAYU) { kes.kesetiaan = { ajk: 2 }; x.siap = x.siap.filter(function (z) { return z !== b.nama; }); if (b.s === 'pencabar' && p.rival && p.rival.rehat) { var rv = salin(p.rival); delete rv.rehat[b.id]; rv.senaraiPencabar[b.id] = { nama: b.nama, kuasa: 45, tren: 0, serang: null, gaya: 'populis' }; patch.rival = rv; } t = '📤 Rayuan ' + b.nama + ' diterima. Dia kembali ke dalam parti. Sokongan AJK +2.'; }
    else { t = '📤 Rayuan ' + b.nama + ' ditolak. Pemecatannya kekal.'; }
    simpan(x, kes, 'Tindak balas pemecatan', patch); return t;
  }
  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.disiplinAhli) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat || !p.disiplinAhli) { return { peristiwa: ev }; } var x = get(p), i = idx(p), r = (o && o.rng) || S().rngBerbenih(p.id + '|' + i + '|badanDisiplin');
    if (!presiden(p)) { if (x.kes || x.balas) { x.kes = null; x.balas = null; simpan(x, {}); } return { peristiwa: ev }; }
    if (x.balas && i >= x.balas.i) { ev.push({ jenis: 'disiplin_ahli', mesej: balasan(x, r) }); p = S().loadPlayer(); x = get(p); }
    if (x.kes && i > x.kes.i) { var k = x.kes, u = Math.round(clamp(sokongan(p, k, k.pujuk) + (r() * 2 - 1) * CONFIG.HINGAR, 0, 100)); ev.push({ jenis: 'disiplin_ahli', mesej: selesai(u >= JENIS[k.jenis].perlu, u, r).mesej }); }
    return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!presiden(p)) { return null; } var x = get(p), b = badan(p);
    return { badan: b.nama, nota: b.nota, terus: !!b.terus, kes: x.kes ? Object.assign({}, x.kes, { sokong: sokongan(p, x.kes, x.kes.pujuk), perlu: JENIS[x.kes.jenis].perlu, semakPujuk: semakPujuk(p) }) : null, musim: musim(p), bil: x.log.filter(function (n) { return idx(p) - n < CONFIG.PENGGAL; }).length,
      sasaran: sasaran(p).map(function (z) { return Object.assign({}, z, { sokong: sokongan(p, z, 0), pilihan: Object.keys(JENIS).map(function (j) { return { id: j, ikon: JENIS[j].ikon, nama: JENIS[j].nama, ap: JENIS[j].ap, perlu: JENIS[j].perlu || 0, sebab: semak(p, j, z.s, z.id) }; }) }); }) };
  }
  return { CONFIG: CONFIG, BADAN: BADAN, JENIS: JENIS, badan: badan, get: get, sasaran: sasaran, sokongan: sokongan, semak: semak, mula: mula, semakPujuk: semakPujuk, pujuk: pujuk, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/disiplin-ahli-ui.js */
;/* ==========================================================================
   Nusa Politik — js/disiplin-ahli-ui.js   (v16.95)
   Kad ⚖️ Tindakan disiplin dalam tab Pemilihan (Presiden parti sahaja). Atribut: data-dsp.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikDisiplinAhli, S = W.MyPolitikSave; if (!D || !M || !S) { return; } var buka = '';
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var no = W.NusaAsas.tetap;
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' style="color:var(--danger)"' : '') + '>' + b + '</b></div>'; }
  function op(a, ikon, nama, ket, kanan, sebab, on) { return '<button type="button" class="pdk-o" data-dsp="' + esc(a) + '"' + (on === undefined ? '' : ' aria-expanded="' + on + '"') + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + (sebab ? t(sebab) : ket) + '</small></span><em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right">' + kanan + '</em></button>'; }
  function kad(p) {
    try {
      var k = M.keadaan(p); if (!k) { return ''; }
      var h = '<section class="card" id="kad-disiplin-ahli"><h2 class="stats-panel__title">⚖️ Tindakan disiplin</h2>' + kv('Diputuskan oleh', t(k.badan)) + kv('Kes dalam 36 bulan', no(k.bil + ' / 2'), k.bil >= 2) + (k.nota ? '<p class="note">' + t(k.nota) + '</p>' : '');
      if (k.kes) {
        h += '<h3 class="mof-h">🗳️ ' + no(k.kes.nama) + '</h3>' + kv('Hukuman dipohon', t(M.JENIS[k.kes.jenis].nama)) + kv('Sokongan dijangka', no(k.kes.sokong + '%'), k.kes.sokong < k.kes.perlu) + kv('Sokongan diperlukan', no(k.kes.perlu + '%')) + op('pujuk', '🤝', t('Pujuk ahli badan disiplin'), '<span>Sokongan</span> ' + no('+' + M.CONFIG.PUJUK + '%'), no('1 AP'), k.kes.semakPujuk) + '<p class="note">Keputusan diumumkan bulan depan. Jika kalah, Sokongan Perwakilan −8.</p>';
        return h + '</section>';
      }
      k.sasaran.forEach(function (z) {
        var id = z.s + ':' + z.id, on = buka === id, kanan = z.kuasa !== undefined ? '<small><span>Kuasa</span></small> ' + no(z.kuasa) : z.setia !== undefined ? '<small><span>Setia</span></small> ' + no(z.setia) : no(z.kw || '');
        h += op('buka:' + id, z.s === 'pencabar' ? '😠' : z.s === 'mp' ? '🔀' : z.rekod ? '😐' : '🙂', no(z.nama), t(z.ket), kanan, '', on);
        if (on) { h += '<div style="margin:4px 0 12px 12px">' + kv('Alasan', t(z.rekod ? 'Ada rekod melanggar disiplin' : 'Tiada alasan kukuh'), !z.rekod) + kv('Sokongan dijangka', no(z.sokong + '%')) + z.pilihan.map(function (c) { return op('mula:' + c.id + ':' + id, c.ikon, t(c.nama), c.perlu ? (k.terus && c.id === 'gantung' ? '<span>Terus atas kuasa Presiden</span>' : '<span>Perlu</span> ' + no(c.perlu + '%')) : t(z.s === 'pencabar' ? 'Kuasa pencabar −8' : 'Amaran bertulis'), no(c.ap + ' AP'), c.sebab); }).join('') + '</div>'; }
      });
      return h + '<p class="note">Presiden tidak boleh memecat ahli sendirian. Kes ketiga dalam satu penggal mengurangkan Sokongan Perwakilan sebanyak 10.</p></section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-dsp]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-dsp').split(':'), r = null;
    if (a[0] === 'buka') { var id = a[1] + ':' + a[2]; buka = buka === id ? '' : id; } else if (a[0] === 'pujuk') { r = M.pujuk(); }
    else if (a[0] === 'mula') {
      if (a[1] !== 'surat' && U().modal && !(await U().modal({ tajuk: '⚖️ Bawa kes ini?', isi: '<p>Keputusan dibuat oleh badan disiplin parti, bukan anda. Jika kalah, Sokongan Perwakilan −8.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }))) { return; }
      r = M.mula(a[1], a[2], a[3]); if (r.ok) { buka = ''; if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } }
    }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaDisiplinAhliUI = { kad: kad };
})(window);
/* js/diplomatik.js */
;/* ==========================================================================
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
/* js/diplomatik-ui.js */
;/* ==========================================================================
   Nusa Politik — js/diplomatik-ui.js   (v16.88, baris 331)
   Kad 🌐 Malaysia di mata dunia di bawah peta (tab Peta). Atribut: data-dpl.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikDiplomatik, S = W.MyPolitikSave; if (!D || !M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip>' + s + '</span>'; }
  function tg(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' style="color:var(--danger)"' : '') + '>' + b + '</b></div>'; }
  function meter(l, n, teks, ikon) { return '<div class="loy__row"><div class="loy__label"><span>' + (ikon ? ikon + ' ' : '') + '<span>' + esc(l) + '</span></span><b>' + teks + '</b></div><div class="progress progress--sm' + (n < 30 ? ' progress--danger' : '') + '" role="progressbar" aria-label="' + esc(l) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + n + '"><div class="progress__bar" style="width:' + n + '%"></div></div></div>'; }
  function kad(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG; if (!k) { return ''; }
      var h = '<section class="card" id="kad-dunia" style="margin-top:12px"><h2 class="card__title" style="margin:0 0 6px">🌐 Malaysia di mata dunia</h2>' + meter('Kedudukan diplomatik', k.n, no(k.n) + ' · <span>' + k.tahap + '</span>');
      if (k.beza !== null) { h += kv('Berbanding tahun lalu', no(tg(k.beza)), k.beza < 0); } if (k.asean) { h += kv('Tempat di ASEAN', no(k.asean + ' / ' + k.jumlah)); }
      h += '<h3 style="margin:12px 0 4px;font-size:1rem">🤝 Hubungan luar</h3>' + k.blok.map(function (b) { return meter(b.nama, b.n, no(b.n) + (b.beku ? ' · <span>Dibekukan</span>' : ''), b.ikon); }).join('') + kv('Hubungan paling lemah', '<span>' + esc(k.lemah.nama) + '</span>');
      if (k.pembangkang) { h += '<button type="button" class="pdk-o" data-dpl="soal"' + (k.soal ? ' disabled' : '') + '><i aria-hidden="true">🎤</i><span><b>Soal di Dewan</b><small>' + (k.soal ? '<span>' + esc(k.soal) + '</span>' : '<span>Peluang berjaya</span> ' + no(k.peluang + '%')) + '</small></span><em data-i18n-skip style="white-space:nowrap;font-style:normal;margin-left:auto">' + C.SOAL.ap + ' AP</em></button>'; }
      if (k.log.length) { h += '<details class="pg-det"><summary>📜 <span>Perubahan terkini</span></summary>' + k.log.slice(0, 8).map(function (z) { return '<div class="kv"><span><span>' + esc(z.t) + '</span> ' + no(((z.i - 1) % 12 + 1) + '/' + Math.floor((z.i - 1) / 12)) + '</span><b' + (z.n < 0 || (!z.n && z.h < 0) ? ' style="color:var(--danger)"' : '') + '>' + (z.n ? no(tg(z.n)) : '<span>Hubungan</span> ' + no(tg(z.h))) + '</b></div>'; }).join('') + '</details>'; }
      return h + '<details class="pg-det"><summary>ℹ️ <span>Kesan kedudukan</span></summary><p class="note">70 ke atas: populariti parti pemerintah naik setiap tiga bulan, dan pelabur asing lebih mudah dipujuk.</p><p class="note">Bawah 30: prestasi Menteri Luar turun dan pelabur asing lebih sukar dipujuk.</p><p class="note">Hubungan bawah 25 dibekukan, dan dagangan merosot setiap bulan.</p><p class="note">Kedudukan ini dikira dalam rapor kerajaan.</p></details></section>';
    } catch (e) { return ''; }
  }
  function pasang(p) { var h = D.getElementById('panel-peta'), e = D.getElementById('dunia-host'); if (!h) { return; } if (!e) { e = D.createElement('div'); e.id = 'dunia-host'; h.appendChild(e); } var x = kad(p || S.loadPlayer()); if (e._h !== x) { var b = [].map.call(e.querySelectorAll('details'), function (d) { return d.open; }); e._h = x; e.innerHTML = x; [].forEach.call(e.querySelectorAll('details'), function (d, i) { if (b[i]) { d.open = true; } }); } }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-dpl]') : null; if (!b || b.disabled) { return; } var r = M.soal(); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya ? 'ok' : 'info') : 'ralat'); } if (U().render) { U().render(); } });
  W.NusaDiplomatikUI = { kad: kad, pasang: pasang };
})(window);
/* js/penyakit.js */
;/* ==========================================================================
   Nusa Politik — js/penyakit.js   (v16.85, maklum balas baris 328 dan 330, mockup dipersetujui)
   🏥 Klinik, penyakit dan rawatan.
     - Klinik: pemeriksaan tahunan, rawatan biasa (Kesihatan +10), rehat di hospital (Kesihatan +25).
     - Empat penyakit, satu pada satu masa, tiga tahap. Tahap 1 naik ke 2 selepas 12 bulan, 2 ke 3 selepas 18 bulan jika tidak dirawat.
       v16.87: kiraan bermula hanya selepas pemain dimaklumkan; kali pertama kritikal = amaran, bukan kematian.
     - Rawatan: hospital swasta, hospital kerajaan (5% kos), ubat dan rehat (tidak merebak). Kos naik ikut umur dan tahap.
     - Ahli Parlimen dan Menteri bayar separuh; insurans menanggung 60% penyakit yang bermula sekurang-kurangnya 3 bulan selepas dibeli.
     - Risiko meninggal (hayat.js, setiap Januari): Tahap 2 8%, Tahap 3 25%; separuh semasa dirawat.
     - Boleh dimatikan pada kad Klinik (p.sakit.padam).
   State p.sakit = { padam, kini:{ id, tahap, mula, naik, kesan, rawat:{ cara, siap } | null }, insurans, periksa, biasa, wad, jeda, akhir }
   ANDAIAN: semua angka ialah angka permainan, bukan data atau nasihat perubatan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikPenyakit = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  function umur(p) { var H = modul('MyPolitikHayat', 'hayat.js'); return H && H.umurSemasa ? H.umurSemasa(p) || 0 : 0; }
  var JENIS = {
    kencing: { ikon: '🩸', nama: 'Kencing manis', umur: 40 }, jantung: { ikon: '🫀', nama: 'Penyakit jantung', umur: 45 },
    paru: { ikon: '🫁', nama: 'Penyakit paru-paru', umur: 50 }, ahmar: { ikon: '🧠', nama: 'Angin ahmar', umur: 55 }
  };
  var CONFIG = {
    KADAR: [[70, 0.2], [60, 0.14], [50, 0.07], [40, 0.025]], STRES: 1.6, LEMAH: 1.5, GEJALA: 4, JEDA: 24, TANGGUH: 12, KRITIKAL: 25,
    TAHAP: { 1: { had: 70, rosak: 2, naik: 12, mati: 0, ap: 0 }, 2: { had: 55, rosak: 3, naik: 18, mati: 0.08, ap: 0 }, 3: { had: 40, rosak: 4, naik: 0, mati: 0.25, ap: 4 } },
    PERIKSA: 300, BIASA: { myr: 800, sihat: 10 }, WAD: { myr: 6000, ap: 4, sihat: 25, jeda: 6 },
    KOS: 20000, SIHAT: 20, INSURANS: { myr: 250, tanggung: 0.6, tunggu: 3 },
    RAWAT: { swasta: { ikon: '🏥', nama: 'Hospital swasta', bulan: 1, jaya: [85, 70, 50], kos: 1 }, kerajaan: { ikon: '🏛️', nama: 'Hospital kerajaan', bulan: 3, jaya: [70, 55, 35], kos: 0.05 }, luar: { ikon: '✈️', nama: 'Rawatan di luar negara', bulan: [2, 4, 7], jaya: [95, 85, 70], kos: 3 }, ubat: { ikon: '🌿', nama: 'Ubat dan rehat', bulanan: 600 } },
    DIRAWAT: { ap: 3, stres: -5 }
  };
  function get(p) { var x = p && p.sakit && typeof p.sakit === 'object' ? JSON.parse(JSON.stringify(p.sakit)) : {}; if (x.kini && !JENIS[x.kini.id]) { x.kini = null; } return x; }
  function kini(p) { var x = p && p.sakit; return x && !x.padam && x.kini && JENIS[x.kini.id] ? x.kini : null; }
  /** js/stress.js: had Kesihatan akibat penyakit, dan kemerosotan bulanan. */
  function had(p) { var k = kini(p); return k ? CONFIG.TAHAP[k.tahap].had : 100; }
  function rosak(p) { var k = kini(p); return k && !k.rawat ? CONFIG.TAHAP[k.tahap].rosak : 0; }
  /** js/hayat.js: risiko meninggal setahun (0-1). */
  function risiko(p) { var k = kini(p); return k && k.kesan && k.sedar && idx(p) - k.sedar >= CONFIG.TANGGUH ? CONFIG.TAHAP[k.tahap].mati * (k.rawat ? 0.5 : 1) : 0; }
  /** v16.87: pemain dimaklumkan; tempoh merebak dan risiko dikira dari sekarang. */
  function tandaSedar(k, i) { if (k.sedar) { return; } k.kesan = true; k.sedar = i; if (CONFIG.TAHAP[k.tahap].naik) { k.naik = i + CONFIG.TAHAP[k.tahap].naik; } }
  /** js/hayat.js: kali pertama kritikal menjadi amaran. Pulang mesej, atau '' jika amaran sudah diberi. */
  function kritikal() {
    var p = S().loadPlayer(), x = get(p), k = x.kini; if (!k || k.amaran) { return ''; } k.amaran = idx(p); var sht = Number(p.kesihatan === undefined ? 100 : p.kesihatan), r = simpan(x, {}, 'Dimasukkan ke unit rawatan rapi', { kesihatan: Math.max(5, sht - CONFIG.KRITIKAL) });
    return r.ok ? 'Anda dimasukkan ke unit rawatan rapi kerana ' + JENIS[k.id].nama + '. Dapatkan rawatan segera di Klinik. Jika berlaku lagi, anda boleh meninggal dunia.' : '';
  }
  /** v16.87: watak yang meninggal akibat penyakit tanpa amaran (pepijat v16.85 dan v16.86) boleh disambung sekali. */
  function bolehPulih(p) { var t = p && p.tamat, k = p && p.sakit && p.sakit.kini; return !!(t && t.penyakit && !(k && k.amaran)); }
  function pulih() {
    var p = S().loadPlayer(); if (!bolehPulih(p)) { return { ok: false, ralat: 'Tidak tersedia.' }; } var x = get(p); x.kini = null; x.jeda = idx(p) + CONFIG.JEDA; x.akhir = idx(p); return Object.assign(simpan(x, {}, 'Watak disambung semula', { tamat: null, kesihatan: 80 }), { mesej: 'Watak anda disambung semula dan sudah sembuh.' });
  }
  function namaKini(p) { var k = kini(p); return k ? JENIS[k.id].nama : ''; }
  function bantuan(p) { var P = modul('MyPolitikPRU', 'pru.js'), K = modul('MyPolitikKabinet', 'kabinet.js'), k = K && K.getKabinet ? K.getKabinet(p) : null; return !!((P && P.pegang && P.pegang(p, 'MP')) || (k && k.hasGovernmentRole && /MENTERI/.test(k.roleLevel))); }
  function insuransSah(p) { var x = get(p); return !!(x.insurans && x.kini && x.insurans <= x.kini.mula - CONFIG.INSURANS.tunggu); }
  function kosPenuh(u, tahap) { return Math.round(CONFIG.KOS * Math.min(3.5, 1 + Math.max(0, u - 40) * 0.05) * Math.pow(2, tahap - 1) / 100) * 100; }
  function kos(p, cara) { var k = kini(p), R = CONFIG.RAWAT[cara]; if (!k || !R || R.bulanan) { return R && R.bulanan || 0; } return Math.round(kosPenuh(umur(p), k.tahap) * R.kos * (bantuan(p) ? 0.5 : 1) * (insuransSah(p) ? 1 - CONFIG.INSURANS.tanggung : 1) / 10) * 10; }
  function simpan(x, kes, log, patch) { var r = S().applyEffects(kes || {}, { kiraTindakan: false, tanpaKesukaran: true, pindahan: true, patch: Object.assign({ sakit: x }, patch || {}), log: log ? { tindakan: 'klinik', nama: log, peringkat: 'ahli' } : undefined }); return r && r.ok ? { ok: true } : { ok: false, ralat: r && r.ralat || 'Gagal.' }; }
  function sihatkan(n) { var T = modul('MyPolitikStres', 'stress.js'); if (T && T.laras) { T.laras({ kesihatan: n }); } }
  /** v17.29 (baris 426): tempoh rawatan ikut tahap; cuti sakit melebihi 6 bulan memerlukan pemangku bagi pemegang jawatan kerajaan. */
  function tempoh(a, tahap) { var b = CONFIG.RAWAT[a] && CONFIG.RAWAT[a].bulan; return Array.isArray(b) ? b[tahap - 1] : b || 0; }
  function jawatanRasmi(p) { if (p.tyt && p.tyt.aktif) { return 'Yang di-Pertua Negeri'; } var K = modul('MyPolitikKabinet', 'kabinet.js'), k = K && K.getKabinet ? K.getKabinet(p) : null; return k && k.hasGovernmentRole ? k.portfolioName || 'Menteri' : ''; }
  function pemangku(p) { var D = modul('MyPolitikData', 'data.js'), r = S().rngBerbenih(String(p.id) + '|pemangku|' + idx(p)); return D && D.janaNama ? D.janaNama(r, r() < 0.8 ? 'L' : 'P', 'dato', {}) : 'Timbalan anda'; }
  function semak(p, a) {
    if (!p || p.tamat) { return 'Tiada profil pemain.'; } var x = get(p), i = idx(p), k = kini(p), T = CONFIG, dana = Number(p.myr) || 0, ap = Number(p.ap) || 0; if (x.padam) { return 'Sistem penyakit dimatikan.'; }
    if (a === 'periksa') { return x.periksa === parseInt(p.tahun, 10) ? 'Pemeriksaan sudah dibuat tahun ini.' : dana < T.PERIKSA ? 'Dana tidak mencukupi.' : ''; }
    if (a === 'biasa') { return x.biasa === i ? 'Rawatan biasa sekali sebulan.' : dana < T.BIASA.myr ? 'Dana tidak mencukupi.' : ''; }
    if (a === 'wad') { return x.wad && i - x.wad < T.WAD.jeda ? 'Boleh dibuat semula dalam ' + (T.WAD.jeda - i + x.wad) + ' bulan.' : ap < T.WAD.ap ? 'AP tidak mencukupi.' : dana < T.WAD.myr ? 'Dana tidak mencukupi.' : ''; }
    if (a === 'insurans') { return x.insurans ? '' : dana < T.INSURANS.myr ? 'Dana tidak mencukupi.' : ''; }
    if (T.RAWAT[a]) { return !k || !k.kesan ? 'Tiada penyakit untuk dirawat.' : k.rawat && (k.rawat.cara !== 'ubat' || a === 'ubat') ? 'Rawatan sedang berjalan.' : dana < kos(p, a) ? 'Dana tidak mencukupi.' : ''; }
    return 'Pilihan tidak sah.';
  }
  function klinik(a) {
    var p = S().loadPlayer(), e = semak(p, a), x, r; if (e) { return { ok: false, ralat: e }; } x = get(p);
    if (a === 'periksa') {
      x.periksa = parseInt(p.tahun, 10); var ada = !!x.kini; if (ada) { tandaSedar(x.kini, idx(p)); } r = simpan(x, { myr: -CONFIG.PERIKSA }, 'Pemeriksaan kesihatan'); if (!r.ok) { return r; }
      return { ok: true, sakit: ada, mesej: ada ? 'Doktor mengesan ' + JENIS[x.kini.id].nama + ' Tahap ' + x.kini.tahap + '. Pilih rawatan.' : 'Keputusan baik. Tiada penyakit dikesan.' };
    }
    if (a === 'biasa') { x.biasa = idx(p); r = simpan(x, { myr: -CONFIG.BIASA.myr }, 'Rawatan biasa di klinik'); if (r.ok) { sihatkan(CONFIG.BIASA.sihat); } return r.ok ? { ok: true, mesej: 'Rawatan selesai. Kesihatan bertambah.' } : r; }
    if (a === 'wad') { x.wad = idx(p); r = simpan(x, { ap: -CONFIG.WAD.ap, myr: -CONFIG.WAD.myr }, 'Rehat di hospital'); if (r.ok) { sihatkan(CONFIG.WAD.sihat); } return r.ok ? { ok: true, mesej: 'Anda berehat di hospital. Kesihatan bertambah.' } : r; }
    if (a === 'insurans') { var beli = !x.insurans; x.insurans = beli ? idx(p) : 0; r = simpan(x, beli ? { myr: -CONFIG.INSURANS.myr } : {}, beli ? 'Insurans kesihatan dibeli' : 'Insurans kesihatan dihentikan'); return r.ok ? { ok: true, mesej: beli ? 'Insurans kesihatan bermula.' : 'Insurans kesihatan dihentikan.' } : r; }
    var R = CONFIG.RAWAT[a], n = kos(p, a), bl = tempoh(a, x.kini.tahap), jr = a === 'luar' ? jawatanRasmi(p) : ''; x.kini.rawat = { cara: a, siap: bl ? idx(p) + bl : 0 }; if (jr && bl > 6) { x.kini.rawat.pemangku = pemangku(p); x.kini.rawat.jawatan = jr; } r = simpan(x, { myr: -n }, 'Rawatan: ' + R.nama); return r.ok ? { ok: true, mesej: 'Rawatan bermula. ' + (x.kini.rawat.pemangku ? x.kini.rawat.pemangku + ' memangku jawatan ' + jr + ' sepanjang cuti sakit anda. ' : jr ? 'Cuti sakit anda diluluskan. ' : '') + (bl ? 'Keputusan dalam ' + bl + ' bulan.' : 'Penyakit tidak akan merebak.') } : r;
  }
  function togol() { var p = S().loadPlayer(), x = get(p), r; x.padam = !x.padam; if (x.padam) { x.kini = null; x.insurans = 0; } r = simpan(x, {}); return r.ok ? { ok: true, mesej: x.padam ? 'Sistem penyakit dimatikan.' : 'Sistem penyakit dihidupkan.' } : r; }
  function peluangSebulan(p) {
    var u = umur(p), K = CONFIG.KADAR, q = 0; for (var i = 0; i < K.length; i++) { if (u >= K[i][0]) { q = K[i][1]; break; } }
    if ((Number(p.stress) || 0) > 60) { q *= CONFIG.STRES; } if (Number(p.kesihatan === undefined ? 100 : p.kesihatan) < 50) { q *= CONFIG.LEMAH; } return q / 12;
  }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; } var x = get(p), i = idx(p), k, T, patch = {}, kes = {}, dana = Number(p.myr) || 0; if (x.padam || x.akhir === i) { return { peristiwa: ev }; } x.akhir = i;
    var r = (o && o.rng) || S().rngBerbenih(p.id + '|' + i + '|penyakit'), kata = function (m) { ev.push({ jenis: 'sakit', mesej: m }); };
    if (x.insurans) { if (dana >= CONFIG.INSURANS.myr) { dana -= CONFIG.INSURANS.myr; kes.myr = -CONFIG.INSURANS.myr; } else { x.insurans = 0; kata('Insurans kesihatan anda tamat kerana Dana tidak mencukupi.'); } }
    k = x.kini;
    if (!k) {
      if (!(x.jeda && i < x.jeda) && r() < peluangSebulan(p)) { var u = umur(p), l = Object.keys(JENIS).filter(function (z) { return u >= JENIS[z].umur; }); if (l.length) { x.kini = { id: l[Math.min(l.length - 1, Math.floor(r() * l.length))], tahap: 1, mula: i, naik: i + CONFIG.TAHAP[1].naik, kesan: false, rawat: null }; } }
    } else {
      T = CONFIG.TAHAP[k.tahap]; var nm = JENIS[k.id].nama, sht = Number(p.kesihatan === undefined ? 100 : p.kesihatan), apB = Number(p.ap) || 0;
      if (k.rawat && k.rawat.cara === 'ubat') { if (dana >= CONFIG.RAWAT.ubat.bulanan) { kes.myr = (kes.myr || 0) - CONFIG.RAWAT.ubat.bulanan; k.naik += 1; } else { k.rawat = null; kata('Ubat anda dihentikan kerana Dana tidak mencukupi.'); } }
      else if (k.rawat && i >= k.rawat.siap) {
        if (k.rawat.pemangku) { kata('Anda kembali bertugas. Pemangkuan ' + k.rawat.pemangku + ' tamat.'); }
        var jaya = r() * 100 < CONFIG.RAWAT[k.rawat.cara].jaya[k.tahap - 1];
        if (jaya) { x.kini = null; x.jeda = i + CONFIG.JEDA; patch.kesihatan = Math.min(100, sht + CONFIG.SIHAT); kata('Rawatan berjaya. Anda sembuh daripada ' + nm + '.'); } else { k.rawat = null; k.naik = Math.max(k.naik, i + 3); kata('Rawatan ' + nm + ' belum berjaya. Anda boleh mencuba lagi.'); }
      } else if (k.rawat) { patch.ap = Math.max(0, apB - CONFIG.DIRAWAT.ap); patch.stress = Math.max(0, (Number(p.stress) || 0) + CONFIG.DIRAWAT.stres); k.naik += 1; }
      if (x.kini && k.kesan && !k.sedar) { tandaSedar(k, i); kata('Anda sakit: ' + nm + ' Tahap ' + k.tahap + '. Pilih rawatan di Profil › Peribadi.'); }   // simpanan v16.85
      if (x.kini && !k.rawat) {
        patch.kesihatan = Math.max(1, sht - T.rosak); if (T.ap) { patch.ap = Math.max(0, apB - T.ap); }
        if (!k.kesan && i - k.mula >= CONFIG.GEJALA) { tandaSedar(k, i); kata('Anda jatuh sakit. Doktor mengesahkan ' + nm + ' Tahap ' + k.tahap + '. Pilih rawatan di Profil › Peribadi.'); }
        if (T.naik && k.sedar && i >= k.naik) { k.tahap += 1; k.naik = i + CONFIG.TAHAP[k.tahap].naik; k.kesan = true; kata(nm + ' anda merebak ke Tahap ' + k.tahap + '. Risiko meninggal ' + Math.round(CONFIG.TAHAP[k.tahap].mati * 100) + '% setahun jika tidak dirawat.'); }
      }
    }
    simpan(x, kes, '', patch); return { peristiwa: ev };
  }
  function keadaan(p) {
    var x = get(p), k = kini(p), u = umur(p), nampak = k && k.kesan ? k : null;
    return { padam: !!x.padam, insurans: !!x.insurans, sah: insuransSah(p), bantuan: bantuan(p), umur: u, sakit: nampak ? { id: k.id, ikon: JENIS[k.id].ikon, nama: JENIS[k.id].nama, tahap: k.tahap, naik: CONFIG.TAHAP[k.tahap].naik && k.sedar && !k.rawat ? Math.max(1, k.naik - idx(p)) : 0, rawat: k.rawat ? { pemangku: k.rawat.pemangku || '', nama: CONFIG.RAWAT[k.rawat.cara].nama, baki: k.rawat.siap ? Math.max(1, k.rawat.siap - idx(p)) : 0 } : null, T: CONFIG.TAHAP[k.tahap], risiko: risiko(p) } : null,
      semak: { periksa: semak(p, 'periksa'), biasa: semak(p, 'biasa'), wad: semak(p, 'wad'), insurans: semak(p, 'insurans') },
      rawatan: nampak ? Object.keys(CONFIG.RAWAT).map(function (a) { var R = CONFIG.RAWAT[a]; return { id: a, ikon: R.ikon, nama: R.nama, bulan: tempoh(a, k.tahap), jaya: R.jaya ? R.jaya[k.tahap - 1] : 0, kos: kos(p, a), sebab: semak(p, a) }; }) : [] };
  }
  return { kritikal: kritikal, bolehPulih: bolehPulih, pulih: pulih, CONFIG: CONFIG, JENIS: JENIS, get: get, kini: kini, had: had, rosak: rosak, risiko: risiko, namaKini: namaKini, kosPenuh: kosPenuh, kos: kos, semak: semak, klinik: klinik, togol: togol, peluangSebulan: peluangSebulan, prosesBulan: prosesBulan, keadaan: keadaan, rm: rm };
});
/* js/ibadah.js */
;/* ==========================================================================
   Nusa Politik — js/ibadah.js   (v17.29, maklum balas baris 250 dan 426)
   🕋 Umrah dan Haji untuk watak beragama Islam.
     - Umrah: sekali setahun, Stres turun, tiada gelaran.
     - Haji: daftar, tunggu giliran 24 bulan, kemudian tunaikan sekali. Gelaran Haji atau Hajah di hadapan nama (boleh disembunyikan).
   State p.ibadah = { umrah: tahun, kali, haji: { daftar: idx, tahun: tahun|null, sorok } }
   ANDAIAN: kos, giliran dan kesan ialah angka permainan. Giliran sebenar jauh lebih lama.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikIbadah = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var CONFIG = { UMRAH: { ap: 2, myr: 10000, stres: -20, sihat: 3 }, DAFTAR: { myr: 1300, giliran: 24 }, HAJI: { ap: 4, myr: 35000, stres: -30, sihat: 5, reputasi: 1 } };
  function islam(p) { var K = modul('MyPolitikKeluarga', 'keluarga.js'); return !!(p && K && K.agama && K.agama(p) === 'islam'); }
  function get(p) { var x = p && p.ibadah && typeof p.ibadah === 'object' ? JSON.parse(JSON.stringify(p.ibadah)) : {}; x.haji = x.haji || {}; return x; }
  function kos(p, a) { var n = a === 'umrah' ? CONFIG.UMRAH.myr : a === 'daftar' ? CONFIG.DAFTAR.myr : CONFIG.HAJI.myr, Sv = S(); return Sv && Sv.kosSebenar ? Sv.kosSebenar(p, n) : n; }
  function perempuan(p) { var K = modul('MyPolitikKeluarga', 'keluarga.js'); return !!(K && K.jantinaPemain ? K.jantinaPemain(p) === 'P' : p.jantina === 'P' || (p.demografik && p.demografik.jantina === 'P')); }
  function semak(p, a) {
    if (!p || p.tamat) { return 'Tiada profil pemain.'; } if (!islam(p)) { return 'Untuk watak beragama Islam sahaja.'; } var T = ST(), x = get(p), h = x.haji, i = idx(p); if (T && T.dipenjara && T.dipenjara(p)) { return 'Tidak tersedia semasa dipenjara.'; }
    if (a === 'umrah' && x.umrah === parseInt(p.tahun, 10)) { return 'Umrah sekali setahun.'; }
    if (a === 'daftar' && h.daftar) { return 'Anda sudah mendaftar.'; }
    if (a === 'haji') { if (h.tahun) { return 'Anda sudah menunaikan haji.'; } if (!h.daftar) { return 'Daftar haji dahulu.'; } if (i < h.daftar + CONFIG.DAFTAR.giliran) { return 'Giliran anda dalam ' + (h.daftar + CONFIG.DAFTAR.giliran - i) + ' bulan.'; } }
    if (['umrah', 'daftar', 'haji'].indexOf(a) < 0) { return 'Pilihan tidak sah.'; }
    var ap = a === 'umrah' ? CONFIG.UMRAH.ap : a === 'haji' ? CONFIG.HAJI.ap : 0; if ((Number(p.ap) || 0) < ap) { return 'AP tidak mencukupi.'; }
    return (Number(p.myr) || 0) < kos(p, a) ? 'Dana tidak mencukupi.' : '';
  }
  function buat(a) {
    var p = S().loadPlayer(), e = semak(p, a); if (e) { return { ok: false, ralat: e }; }
    var x = get(p), C = a === 'umrah' ? CONFIG.UMRAH : a === 'haji' ? CONFIG.HAJI : CONFIG.DAFTAR, kes = { myr: -kos(p, a) }, T = ST();
    if (C.ap) { kes.ap = -C.ap; } if (C.reputasi) { kes.reputasi = C.reputasi; }
    if (a === 'umrah') { x.umrah = parseInt(p.tahun, 10); x.kali = (Number(x.kali) || 0) + 1; } else if (a === 'daftar') { x.haji = { daftar: idx(p) }; } else { x.haji.tahun = parseInt(p.tahun, 10); }
    var h = S().applyEffects(kes, { kiraTindakan: !!C.ap, tanpaKesukaran: true, pindahan: true, patch: { ibadah: x }, log: { tindakan: 'ibadah_' + a, nama: { umrah: 'Menunaikan umrah', daftar: 'Mendaftar haji', haji: 'Menunaikan haji' }[a], peringkat: 'ahli' } }); if (!h || !h.ok) { return { ok: false, ralat: h && h.ralat || 'Gagal.' }; }
    if (C.stres && T && T.laras) { T.laras({ stress: C.stres, kesihatan: C.sihat }); }
    return { ok: true, mesej: a === 'umrah' ? 'Anda selesai menunaikan umrah. Stres ' + C.stres + '.' : a === 'daftar' ? 'Pendaftaran haji diterima. Giliran anda dalam ' + C.giliran + ' bulan.' : 'Haji selesai. Gelaran ' + (perempuan(p) ? 'Hajah' : 'Haji') + ' kini berada di hadapan nama anda.' };
  }
  /** js/gelaran.js: 'Haji' / 'Hajah' atau ''. */
  function gelaran(p) { var h = p && p.ibadah && p.ibadah.haji; return h && h.tahun && !h.sorok && !/^(Haji|Hajah|Hj\.?|Hjh\.?)\s/i.test(String(p.nama || '')) ? (perempuan(p) ? 'Hajah' : 'Haji') : ''; }
  function togol() { var p = S().loadPlayer(), x = get(p); if (!x.haji.tahun) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } x.haji.sorok = !x.haji.sorok; var h = S().applyEffects({}, { kiraTindakan: false, patch: { ibadah: x } }); return h.ok ? { ok: true, mesej: 'Gelaran dikemas kini.' } : { ok: false, ralat: h.ralat }; }
  function prosesBulan() { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.ibadah) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S() && S().loadPlayer(); if (!p || p.tamat || !p.ibadah) { return { peristiwa: [] }; } var h = get(p).haji; return { peristiwa: h.daftar && !h.tahun && idx(p) === h.daftar + CONFIG.DAFTAR.giliran ? [{ jenis: 'ibadah', mesej: '🕋 Giliran haji anda sudah tiba. Buka Profil › Keluarga › Percutian untuk menunaikannya.' }] : [] }; }
  function keadaan(p) { var x = get(p); return { islam: islam(p), umrah: semak(p, 'umrah'), daftar: semak(p, 'daftar'), haji: semak(p, 'haji'), sudahDaftar: !!x.haji.daftar, sudahHaji: x.haji.tahun || 0, sorok: !!x.haji.sorok, gelaran: perempuan(p) ? 'Hajah' : 'Haji', kos: { umrah: kos(p, 'umrah'), daftar: kos(p, 'daftar'), haji: kos(p, 'haji') } }; }
  return { CONFIG: CONFIG, get: get, islam: islam, semak: semak, buat: buat, gelaran: gelaran, togol: togol, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/pinda-perlembagaan.js */
;/* ==========================================================================
   Nusa Politik — js/pinda-perlembagaan.js   (v17.30, maklum balas baris 220, mockup v17-perlembagaan-presiden dipersetujui)
   📜 Presiden parti sendiri mengusulkan pindaan perlembagaan parti.
     usul (2 AP) -> 3 bulan memujuk perwakilan -> undian (perlu 67%) -> pengesahan ROS (2 bulan) -> berkuat kuasa.
     Pindaan: buang had 3 penggal (Integriti -5), kembalikan had 3 penggal (Integriti +5), tempoh jawatan 5 atau 3 tahun.
     Ditolak: Perwakilan -4 dan pencabar lebih berani (+10%) selama 12 bulan. Jeda 24 bulan antara usul.
   State p.partiSendiri.usul = { id, mula, sok, buat:{ kod: idx }, janji, fasa:'kumpul'|'ros', siap } | null; .usulAkhir idx; .usulCabar idx; .usulJanji idx (tarikh akhir janji jawatan)
   ANDAIAN: semua angka ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikPindaPerlembagaan = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PS() { return modul('MyPolitikPartiSendiri', 'parti-sendiri.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var CONFIG = { AP: 2, JEDA: 24, KUMPUL: 3, PERLU: 67, ROS: 2, HINGAR: 5, GAGAL: { perwakilan: -4, cabar: 0.1, bulan: 12 }, JANJI: { bulan: 12, ap: 2, gagal: -6 },
    BUAT: { jelajah: { ikon: '🗣️', nama: 'Jelajah Bahagian', ap: 2, naik: 4 }, janji: { ikon: '🤝', nama: 'Janji jawatan kepada Naib', ap: 1, naik: 7 }, umum: { ikon: '📰', nama: 'Terangkan kepada umum', ap: 1, naik: 2, reputasi: 1 } },
    USUL: { buang: { ikon: '♾️', nama: 'Buang had 3 penggal', nota: 'Presiden boleh bertanding tanpa had', integriti: -5, sok: -8 }, had: { ikon: '🔁', nama: 'Tetapkan had 3 penggal', nota: 'Presiden bertukar selepas 3 penggal', integriti: 5, sok: 8 }, lima: { ikon: '🗓️', nama: 'Tempoh jawatan 5 tahun', nota: 'Pemilihan parti setiap 5 tahun', integriti: 0, sok: 0 }, tiga: { ikon: '🗓️', nama: 'Tempoh jawatan 3 tahun', nota: 'Pemilihan parti setiap 3 tahun', integriti: 0, sok: 4 } } };
  function X(p) { return (p && p.partiSendiri) || {}; }
  function presiden(p) { var P = modul('MyPolitikPRU', 'pru.js'); return !!(p && !p.tamat && p.parti === 'PSENDIRI' && P && P.adalahPresiden(p)); }
  function terpakai(p, id) { var l = X(p).pl || {}; return id === 'buang' ? l.h === 0 : id === 'had' ? l.h !== 0 : id === 'lima' ? !l.t : id === 'tiga' ? !!l.t : false; }
  function semak(p, id) {
    var x = X(p); if (!presiden(p)) { return 'Hanya Presiden boleh mencadangkan pindaan.'; } if (!CONFIG.USUL[id] || !terpakai(p, id)) { return 'Pilihan tidak sah.'; } if (x.usul) { return 'Satu usul pada satu masa.'; }
    if (x.usulAkhir && idx(p) - x.usulAkhir < CONFIG.JEDA) { return 'Usul baharu dalam ' + (CONFIG.JEDA - idx(p) + x.usulAkhir) + ' bulan.'; } return (Number(p.ap) || 0) < CONFIG.AP ? 'AP tidak mencukupi.' : '';
  }
  function simpan(x, kes, log, main) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, pindahan: true, patch: { partiSendiri: x }, log: log ? { tindakan: 'ps_pinda', nama: log, peringkat: 'ahli' } : undefined }); }
  function jawab(h, m) { return h && h.ok ? { ok: true, mesej: m } : { ok: false, ralat: (h && h.ralat) || 'Gagal.' }; }
  function usul(id) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return { ok: false, ralat: e }; } var x = salin(X(p)), U = CONFIG.USUL[id], w = p.kesetiaan && isFinite(Number(p.kesetiaan.perwakilan)) ? Number(p.kesetiaan.perwakilan) : 50;
    x.usul = { id: id, mula: idx(p), sok: clamp(Math.round(38 + w * 0.3 + U.sok), 20, 75), buat: {}, fasa: 'kumpul' }; return jawab(simpan(x, { ap: -CONFIG.AP }, 'Usul pindaan perlembagaan: ' + U.nama, true), 'Usul dibentang. Pujuk perwakilan dalam ' + CONFIG.KUMPUL + ' bulan.');
  }
  function semakBuat(p, k) { var u = X(p).usul, B = CONFIG.BUAT[k]; if (!presiden(p) || !u || u.fasa !== 'kumpul' || !B) { return 'Pilihan tidak sah.'; } if (k === 'janji' && u.janji) { return 'Janji sudah dibuat.'; } if (u.buat[k] === idx(p)) { return 'Sudah dibuat bulan ini.'; } return (Number(p.ap) || 0) < B.ap ? 'AP tidak mencukupi.' : ''; }
  function buat(k) {
    var p = S().loadPlayer(), e = semakBuat(p, k), B = CONFIG.BUAT[k]; if (e) { return { ok: false, ralat: e }; } var x = salin(X(p)), u = x.usul; u.buat[k] = idx(p); u.sok = clamp(u.sok + B.naik, 0, 100); if (k === 'janji') { u.janji = true; }
    return jawab(simpan(x, { ap: -B.ap, reputasi: B.reputasi || 0 }, 'Pindaan perlembagaan: ' + B.nama, true), 'Sokongan perwakilan kini ' + u.sok + '%.');
  }
  function semakTunai(p) { return !presiden(p) || !X(p).usulJanji ? 'Pilihan tidak sah.' : (Number(p.ap) || 0) < CONFIG.JANJI.ap ? 'AP tidak mencukupi.' : ''; }
  function tunaiJanji() { var p = S().loadPlayer(), e = semakTunai(p); if (e) { return { ok: false, ralat: e }; } var x = salin(X(p)); delete x.usulJanji; return jawab(simpan(x, { ap: -CONFIG.JANJI.ap }, 'Janji jawatan kepada Naib ditunaikan', true), 'Janji jawatan ditunaikan.'); }
  function kuatkuasa(p, x, id) {
    var patch = {}, th = parseInt(p.tahun, 10); x.pl = x.pl || {};
    if (id === 'buang') { x.pl.h = 1; patch.penggalPresiden = 0; } else if (id === 'had') { x.pl.h = 0; patch.penggalPresiden = 1; }
    else { var l = PS().tahunLepas(p, th); x.asasK = l || PS().mulaT(p); x.pl.t = id === 'lima' ? 1 : 0; var k = id === 'lima' ? 5 : 3; while (x.asasK + k <= th) { x.asasK += 1; } }
    return patch;
  }
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [], x0 = X(p); if (!p || p.tamat || p.parti !== 'PSENDIRI' || (!x0.usul && !x0.usulJanji)) { return { peristiwa: ev }; }
    var x = salin(x0), u = x.usul, i = idx(p), kes = {}, patch = {}, kata = function (m) { ev.push({ jenis: 'ps_pinda', mesej: m }); }, integ = 0;
    if (x.usulJanji && i >= x.usulJanji) { delete x.usulJanji; kes.kesetiaan = { ajk: CONFIG.JANJI.gagal }; kata('💔 Janji jawatan kepada Naib tidak ditunaikan. Sokongan AJK ' + CONFIG.JANJI.gagal + '.'); }
    if (u && !presiden(p)) { x.usul = null; x.usulAkhir = i; kata('📜 Usul pindaan gugur kerana anda bukan lagi Presiden.'); }
    else if (u && u.fasa === 'kumpul' && i >= u.mula + CONFIG.KUMPUL) {
      var r = (o && o.rng) || Sv.rngBerbenih(p.id + '|pinda|' + i), n = clamp(Math.round(u.sok + (r() * 2 - 1) * CONFIG.HINGAR), 0, 100), nm = CONFIG.USUL[u.id].nama; x.usulAkhir = i;
      if (n >= CONFIG.PERLU) { u.fasa = 'ros'; u.undi = n; u.siap = i + CONFIG.ROS; if (u.janji) { x.usulJanji = i + CONFIG.JANJI.bulan; } kata('🗳️ Perhimpunan meluluskan usul "' + nm + '" dengan ' + n + '%. ROS mengesahkannya dalam ' + CONFIG.ROS + ' bulan.'); }
      else { x.usul = null; x.usulCabar = i + CONFIG.GAGAL.bulan; kes.kesetiaan = Object.assign(kes.kesetiaan || {}, { perwakilan: CONFIG.GAGAL.perwakilan }); kata('❌ Usul "' + nm + '" ditolak: ' + n + '% setuju, perlu ' + CONFIG.PERLU + '%. Perwakilan ' + CONFIG.GAGAL.perwakilan + '.'); }
    } else if (u && u.fasa === 'ros' && i >= u.siap) { var U = CONFIG.USUL[u.id]; patch = kuatkuasa(p, x, u.id); integ = U.integriti; x.usul = null; kata('📜 ROS mengesahkan pindaan: ' + U.nama + '.' + (integ ? ' Integriti ' + (integ > 0 ? '+' : '') + integ + '.' : '')); }
    if (!ev.length) { return { peristiwa: ev }; }
    Sv.applyEffects(kes, { kiraTindakan: false, pindahan: true, patch: Object.assign({ partiSendiri: x }, patch), log: { tindakan: 'ps_pinda', nama: ev[ev.length - 1].mesej.replace(/^\S+\s/, ''), peringkat: 'ahli' } });
    if (integ) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { I.ubahSkor(integ, 'Pindaan perlembagaan parti'); } catch (e) { /* abai */ } } return { peristiwa: ev };
  }
  /** js/incumbent.js: tambahan peluang dicabar selepas usul ditolak. */
  function risikoCabar(p) { var x = X(p); return p && p.parti === 'PSENDIRI' && x.usulCabar && idx(p) < x.usulCabar ? CONFIG.GAGAL.cabar : 0; }
  function keadaan(p) {
    if (!presiden(p)) { return null; } var x = X(p), u = x.usul;
    return { usul: u ? Object.assign({}, u, { U: CONFIG.USUL[u.id], baki: u.fasa === 'ros' ? Math.max(0, u.siap - idx(p)) : Math.max(0, u.mula + CONFIG.KUMPUL - idx(p)), semak: Object.keys(CONFIG.BUAT).reduce(function (o, k) { o[k] = semakBuat(p, k); return o; }, {}) }) : null, pilihan: Object.keys(CONFIG.USUL).filter(function (k) { return terpakai(p, k); }).map(function (k) { return Object.assign({ id: k, sebab: semak(p, k) }, CONFIG.USUL[k]); }), janji: x.usulJanji ? Math.max(1, x.usulJanji - idx(p)) : 0, semakJanji: semakTunai(p), had: x.pl && x.pl.h === 0 };
  }
  return { CONFIG: CONFIG, semak: semak, usul: usul, buat: buat, semakBuat: semakBuat, tunaiJanji: tunaiJanji, prosesBulan: prosesBulan, risikoCabar: risikoCabar, keadaan: keadaan };
});
/* js/jumpa-presiden.js */
;/* ==========================================================================
   Nusa Politik — js/jumpa-presiden.js   (v17.30, maklum balas baris 224, mockup v17-perlembagaan-presiden dipersetujui)
   🚪 Ahli yang digantung boleh meminta jumpa Presiden parti (2 AP, sekali setiap 3 bulan).
     maaf   : gantung -4 bulan, Reputasi -1
     bela   : gantung ditamatkan, Reputasi +1
     tengah : gantung -3 bulan, Perwakilan -3 (terhutang budi)
     Gantung kerana rasuah atau pecah amanah tidak boleh dipendekkan. Jawatan yang dilucutkan tidak dipulangkan.
   State p.jumpa = { hub, i }. ANDAIAN: semua angka ialah angka permainan. Presiden parti ialah watak rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikJumpaPresiden = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var CONFIG = { AP: 2, JEDA: 3, HUB: 40, NAIK: 5, TURUN: -5,
    CARA: { maaf: { ikon: '🙇', nama: 'Minta maaf', nota: 'Gantung −4 bulan, Reputasi −1', bulan: 4, reputasi: -1 }, bela: { ikon: '📂', nama: 'Bela diri dengan bukti', nota: 'Gantung ditamatkan, Reputasi +1', bulan: 99, reputasi: 1 }, tengah: { ikon: '🤝', nama: 'Melalui orang tengah', nota: 'Gantung −3 bulan, Perwakilan −3', bulan: 3, perwakilan: -3 } } };
  function hub(p) { var j = p.jumpa && Number(p.jumpa.hub), b = p.negeriBP && Number(p.negeriBP.dekat); return clamp(isFinite(j) && p.jumpa ? j : isFinite(b) && p.negeriBP ? Math.max(20, b) : CONFIG.HUB, 0, 100); }
  function integriti(p) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { return Number(I.getIntegriti(p).skor) || 50; } catch (e) { return 50; } }
  function hukuman(p) { var E = ET(), e = E && p ? E.getEtika(p) : null; return e && e.status === 'digantung' && e.hukuman && e.hukuman.tamatTahun ? e.hukuman : null; }
  function baki(p, h) { return Math.max(0, h.tamatTahun * 12 + (Number(h.tamatBulan) || 1) - idx(p)); }
  function berat(h) { return /rasuah|pecah amanah|sprm|mahkamah/i.test(String(h.perkara || '')); }
  function peluang(p, c) { var h = hub(p), g = integriti(p) - 50, n = c === 'maaf' ? 0.45 + h * 0.004 + g * 0.002 : c === 'bela' ? 0.2 + h * 0.002 + g * 0.004 : 0.38 + h * 0.003 + g * 0.001; return Math.round(clamp(n, 0.1, 0.9) * 100); }
  function semak(p, c) {
    var h = hukuman(p); if (!p || p.tamat || !h) { return 'Tidak tersedia.'; } if (berat(h)) { return 'Gantung kerana rasuah tidak boleh dipendekkan.'; } if (c && !CONFIG.CARA[c]) { return 'Pilihan tidak sah.'; } var i = p.jumpa && Number(p.jumpa.i);
    if (i && idx(p) - i < CONFIG.JEDA) { return 'Boleh jumpa lagi dalam ' + (CONFIG.JEDA - idx(p) + i) + ' bulan.'; } return (Number(p.ap) || 0) < CONFIG.AP ? 'AP tidak mencukupi.' : '';
  }
  function jumpa(c, o) {
    var p = S().loadPlayer(), e = semak(p, c), C = CONFIG.CARA[c]; if (e || !C) { return { ok: false, ralat: e || 'Pilihan tidak sah.' }; } var r = (o && o.rng) || S().rngBerbenih(p.id + '|jumpa|' + idx(p) + c), jaya = r() * 100 < peluang(p, c), E = ET(), et = JSON.parse(JSON.stringify(E.getEtika(p))), h = et.hukuman, b0 = baki(p, h), kes = { ap: -CONFIG.AP }, b1 = b0;
    if (jaya) { b1 = Math.max(0, b0 - C.bulan); if (b1 <= 0) { et.status = 'baik'; et.hukuman = null; } else { var t = idx(p) + b1; h.tamatBulan = ((t - 1) % 12) + 1; h.tamatTahun = Math.floor((t - 1) / 12); } if (C.reputasi) { kes.reputasi = C.reputasi; } if (C.perwakilan) { kes.kesetiaan = { perwakilan: C.perwakilan }; } }
    var hb = clamp(hub(p) + (jaya ? CONFIG.NAIK : CONFIG.TURUN), 0, 100), q = S().applyEffects(kes, { kiraTindakan: true, patch: { etika: et, jumpa: { hub: hb, i: idx(p) } }, log: { tindakan: 'jumpa_presiden', nama: 'Jumpa Presiden: ' + C.nama + (jaya ? ' (berjaya)' : ' (gagal)'), peringkat: 'disiplin' } }); if (!q.ok) { return { ok: false, ralat: q.ralat }; }
    return { ok: true, jaya: jaya, dari: b0, ke: b1, hub: hb, mesej: jaya ? (b1 ? 'Presiden bersetuju. Baki gantung ' + b0 + ' → ' + b1 + ' bulan.' : 'Presiden menamatkan penggantungan anda. Hak keahlian dipulihkan.') : 'Presiden menolak. Tempoh gantung kekal. Cuba semula selepas ' + CONFIG.JEDA + ' bulan.' };
  }
  function keadaan(p) { var h = hukuman(p); if (!h || p.tamat) { return null; } var G = modul('MyPolitikPemerintah', 'pemerintah.js'), k = null; try { k = G.presidenKini(p); } catch (e) { k = null; } return { baki: baki(p, h), perkara: h.perkara || '', hub: hub(p), berat: berat(h), sebab: semak(p), presiden: k && !k.anda ? k.nama : '', cara: Object.keys(CONFIG.CARA).map(function (c) { return Object.assign({ id: c, peluang: peluang(p, c), sebab: semak(p, c) }, CONFIG.CARA[c]); }) }; }
  return { CONFIG: CONFIG, hub: hub, peluang: peluang, semak: semak, jumpa: jumpa, keadaan: keadaan };
});
/* js/jumpa-ui.js */
;/* ==========================================================================
   Nusa Politik — js/jumpa-ui.js   (v17.30, baris 220 dan 224)
   Kad "Jumpa Presiden" (ahli digantung) dan "Pinda perlembagaan parti" (Presiden parti sendiri). Atribut: data-jmp.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, J = W.MyPolitikJumpaPresiden, P = W.MyPolitikPindaPerlembagaan, S = W.MyPolitikSave; if (!D || !J || !P || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  var kv = W.NusaAsas.kv;
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-jmp="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + (sebab ? '<span>' + esc(sebab) + '</span>' : nota) + '</small></span><em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em></button>'; }
  function ikutTanda(n) { return n ? '<span>Integriti ' + (n > 0 ? '+' : '−') + Math.abs(n) + '</span>' : ''; }
  function kadJumpa(p) {
    try {
      var k = J.keadaan(p); if (!k) { return ''; } var h = '<section class="card" id="kad-jumpa"><h2 class="card__title" style="margin:0 0 4px">🚪 <span>Jumpa Presiden parti</span></h2>' + kv('Baki tempoh gantung', '<span>' + k.baki + ' bulan</span>') + (k.presiden ? kv('Presiden', no(k.presiden)) : '') + kv('Hubungan dengan Presiden', no(k.hub + ' / 100'));
      if (k.berat) { return h + '<p class="note">🔒 <span>Gantung kerana rasuah tidak boleh dipendekkan.</span></p></section>'; }
      return h + '<p class="note"><span>Sekali setiap ' + J.CONFIG.JEDA + ' bulan, ' + J.CONFIG.AP + ' AP.</span> <span>Jawatan yang sudah dilucutkan tidak dipulangkan.</span></p>' + k.cara.map(function (c) { return op('jumpa:' + c.id, c.ikon, c.nama, '<span>' + c.nota + '</span>', no(c.peluang + '%'), c.sebab); }).join('') + '</section>';
    } catch (e) { return ''; }
  }
  /** Bahagian dalam kad parti sendiri. */
  function pinda(p) {
    try {
      var k = P.keadaan(p), C = P.CONFIG; if (!k) { return ''; } var h = '<h3>📜 <span>Pinda perlembagaan parti</span></h3>' + kv('Had penggal Presiden', k.had ? '<span>3 penggal</span>' : '<span>Tiada had</span>');
      if (k.janji) { h += op('janji', '🤝', 'Tunaikan janji jawatan kepada Naib', '<span>Baki ' + k.janji + ' bulan</span>', no(C.JANJI.ap + ' AP'), k.semakJanji); }
      if (!k.usul) { return h + '<p class="note">Usul perlu sokongan 67% perwakilan, kemudian pengesahan ROS.</p>' + k.pilihan.map(function (u) { return op('usul:' + u.id, u.ikon, u.nama, '<span>' + u.nota + '</span>' + (u.integriti ? ' · ' + ikutTanda(u.integriti) : ''), no(C.AP + ' AP'), u.sebab); }).join(''); }
      var u = k.usul; h += kv('Usul', u.U.ikon + ' <span>' + u.U.nama + '</span>');
      if (u.fasa === 'ros') { return h + kv('Undian perhimpunan', no(u.undi + '%')) + kv('Pengesahan ROS', '<span>' + u.baki + ' bulan lagi</span>'); }
      return h + '<div class="loy__row"><div class="loy__label"><span>Perwakilan menyokong</span><b data-i18n-skip>' + u.sok + '% / ' + C.PERLU + '%</b></div><div class="progress progress--sm" role="progressbar" aria-label="Perwakilan menyokong" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + u.sok + '"><div class="progress__bar" style="width:' + u.sok + '%"></div></div></div>' + kv('Undian dalam', '<span>' + u.baki + ' bulan</span>') +
        Object.keys(C.BUAT).map(function (z) { var B = C.BUAT[z]; return op('buat:' + z, B.ikon, B.nama, no('+' + B.naik + '%') + (B.reputasi ? ' · <span>Reputasi +' + B.reputasi + '</span>' : '') + (z === 'janji' ? ' · <span>mesti ditunaikan dalam 12 bulan</span>' : ''), no(B.ap + ' AP'), u.semak[z]); }).join('') + '<p class="note">Jika ditolak: Perwakilan −4 dan anda lebih mudah dicabar selama 12 bulan.</p>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-jmp]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-jmp').split(':'), r;
    if (a[0] === 'usul' && U().modal && !(await U().modal({ tajuk: '📜 ' + P.CONFIG.USUL[a[1]].nama + '?', isi: '<p>Usul yang sudah dibentang tidak boleh ditarik balik.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Bentang usul', nilai: true, kelas: 'btn--gold' }] }))) { return; }
    r = a[0] === 'jumpa' ? J.jumpa(a[1]) : a[0] === 'usul' ? P.usul(a[1]) : a[0] === 'buat' ? P.buat(a[1]) : a[0] === 'janji' ? P.tunaiJanji() : null; if (!r) { return; }
    if (a[0] === 'jumpa' && r.ok) { if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().render) { U().render(); } if (U().modal) { await U().modal({ tajuk: r.jaya ? '✅ Presiden bersetuju' : '❌ Presiden menolak', isi: '<p>' + esc(r.mesej) + '</p>' + kv('Hubungan dengan Presiden', no(r.hub + ' / 100')), butang: [{ label: 'Tutup', nilai: null }] }); } return; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaJumpaUI = { kad: kadJumpa, pinda: pinda };
})(window);
