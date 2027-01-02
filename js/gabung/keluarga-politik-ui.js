/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/keluarga-politik-ui.js */
;/* ==========================================================================
   Nusa Politik — js/keluarga-politik-ui.js   (v16.59)
   Kad ibu atau bapa ahli politik, baris kerjaya adik-beradik (Profil › Keluarga), modal haluan dan cabaran sesama keluarga.
   Logik: js/keluarga-politik.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikKeluargaPolitik, S = W.MyPolitikSave, sibuk = false; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  var esc = W.NusaAsas.esc;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function nm(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function meter(n, l) { return '<div class="pfk-m"><div><span>' + l + '</span><b data-i18n-skip>' + n + '</b></div><i role="img" aria-label="' + l + ' ' + n + '"><u style="width:' + n + '%"></u></i></div>'; }
  function kerusi(o) { return o.kerusi === 'MP' ? t('Ahli Parlimen') : o.kerusi === 'ADUN' ? '<span data-i18n-skip>ADUN</span>' : ''; }
  function sejarah(o) { return o.sej && o.sej.length ? '<details class="pg-det"><summary>🕰️ <span>Perjalanan politik</span></summary><ul class="um-l">' + o.sej.slice().reverse().map(function (z) { return '<li><b data-i18n-skip>' + z.t + '</b> · ' + t(z.e) + '</li>'; }).join('') + '</ul></details>' : ''; }
  function kadOrtu(p) {
    try {
      var o = M.keadaan(p).ortu; if (!o) { return ''; }
      return '<div class="kl-ev kpl"><b>🏛️ <span>' + (o.kd === 'ayah' ? 'Bapa anda ahli politik' : 'Ibu anda ahli politik') + '</span></b>' + kv('Nama', nm(o.nama)) + kv('Parti', nm(o.partiNama)) + (o.bersara || !o.hidup ? kv('Status', t(o.hidup ? 'Bersara' : 'Kenangan')) : kv('Jawatan parti', t(o.jawatan)) + (o.kerusi ? kv('Kerusi', kerusi(o)) : '') + (o.ker ? kv('Kerajaan', t(o.ker)) : '')) + (o.hidup ? meter(o.pengaruh, 'Pengaruh') + meter(o.hub, 'Hubungan') + '<small>Ziarah rumah menaikkan hubungan.</small>' : '') + sejarah(o) + '</div>';
    } catch (e) { return ''; }
  }
  function baris(o) {
    return '<div class="kpl">' + kv('Parti', nm(o.partiNama)) + kv('Jawatan parti', t(o.bersara ? 'Bersara' : o.jawatan)) + (o.kerusi ? kv('Kerusi', kerusi(o)) : '') + (o.ker ? kv('Kerajaan', t(o.ker)) : '') + (o.gel ? kv('Gelaran', '<span data-i18n-skip>' + o.gel + '</span>') : '') + meter(o.pengaruh, 'Pengaruh') +
      (o.sama ? '' : '<button type="button" class="btn btn--sm" data-kpl="runding:' + esc(o.id) + '"' + (o.semakRunding ? ' disabled title="' + esc(o.semakRunding) + '"' : '') + '>☎️ <span>Minta runding dengan partinya</span> · 1 AP</button>') + sejarah(o) + '</div>';
  }
  async function haluan() {
    var p = S.loadPlayer(), h = M.perluHaluan(p), C = M.CONFIG; if (!h) { return; } var r = M.setHaluan(); if (!r.ok) { return; }
    await U().modal({ tajuk: h.kd === 'ayah' ? '🏛️ Bapa anda ahli politik' : '🏛️ Ibu anda ahli politik', isi: '<p><b>' + nm(h.nama) + '</b> · ' + nm(h.parti) + '</p><p>' + (h.sama ? 'Anda memilih parti yang sama. Kenalan keluarga membantu, tetapi anda akan dibandingkan.' : 'Anda memilih parti lain. Anda bina nama sendiri, tetapi hubungan di rumah terjejas.') + '</p>' + (h.sama ? kv('IP', '+' + C.IKUT.ip) + kv('Sokongan Ketua Cawangan', '+' + C.IKUT.cawangan) + kv('Tuduhan nepotisme', t('Risiko naik')) : kv('Reputasi', '+' + C.LAIN.reputasi) + kv('Hubungan keluarga', '−' + Math.abs(C.LAIN.hub))) });
    if (U().render) { U().render(); }
  }
  async function cabaran() {
    var p = S.loadPlayer(), c = M.cabarBaru(p), C = M.CONFIG.CABAR; if (!c) { return; }
    function o(id, ik, a, b, mati) { return '<li><button type="button" class="acara__opsi" data-pilih="' + id + '"' + (mati ? ' disabled' : '') + '><b>' + ik + ' <span>' + a + '</span></b><small>' + b + '</small></button></li>'; }
    var v = await U().modal({ tajuk: '⚔️ Cabaran keluarga', isi: '<p><b>' + t(c.label) + ' ' + nm(c.nama) + '</b> <span>mahu mencabar anda dalam pemilihan parti.</span></p>' + kv('Peringkat', t(c.lv === 'bahagian' ? 'Bahagian' : 'Cawangan')) + kv('Hubungan', c.hub) + '<ul class="acara__pil">' +
      o('pujuk', '🗣️', 'Pujuk tarik diri', t('Peluang ' + c.pujuk + '%')) + o('tanding', '🗳️', 'Bertanding secara terbuka', t('Hubungan −' + Math.abs(C.tanding))) + o('laluan', '🎁', 'Beri laluan', '<span>Anda tidak bertanding di peringkat ini.</span> ' + t('Hubungan +' + C.laluan)) + o('tawar', '🏅', 'Tawar jawatan lain', t(C.ap + ' AP') + ' · <span>Dia tarik diri</span>', (Number(p.ap) || 0) < C.ap) + '</ul>', butang: [] });
    var r = M.jawabCabar(v || 'tanding'); if (r.ok && v === 'pujuk' && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  }
  async function selepasBulan() { if (sibuk || !U().modal) { return; } sibuk = true; try { await haluan(); await cabaran(); } finally { sibuk = false; } }
  W.document.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-kpl]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-kpl').split(':'), r = M.runding(a[1]); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak && r.ok) { W.MyPolitikUndo.rawak(); } U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.lulus ? 'ok' : 'info') : 'ralat'); U().render(); });
  W.addEventListener('load', function () { try { if (M.sedia() && U().render) { U().render(); } } catch (e) { /* abaikan */ } });
  W.NusaKeluargaPolitikUI = { keadaan: M.keadaan, kadOrtu: kadOrtu, baris: baris, selepasBulan: selepasBulan };
})(window);
/* js/saudara.js */
;/* ==========================================================================
   Nusa Politik — js/saudara.js   (v16.65, maklum balas baris 204 dan 205, mockup dipersetujui)
   Hidup adik-beradik dan ibu bapa:
     - umur 18: sambung ijazah, bekerja atau berpolitik (nasihat pemain); selepas itu sarjana dan PhD.
     - tukar kerjaya (25-50 tahun, paling banyak dua kali); politik bermula sebagai Ahli.
     - tangga sayap Cawangan bagi ahli politik bawah 36 tahun: AJK, Naib Ketua, Ketua (js/keluarga-politik.js memanggil naikSayap).
     - sakit tenat (boleh meninggal pada usia muda), kes mahkamah dan penjara, pengampunan atau penyalahgunaan kuasa.
   Satu keputusan pada satu masa: k.sdEv; jika tidak dijawab, pilihan biasa diambil pada bulan berikutnya.
   State: k.sdEv = { jenis:'umur18'|'tukar'|'sakit'|'duka'|'kes', id, idx, … }, k.arwah = [{ nama, label, lahir, wafat }],
     x = { didik 0-3, belajar:{ t, siap, bantu }, riw:[{ t, e }], tukar, tunggu, sayapA 0-3, kesM:{ sabit, idx, rm }, penjara:{ mula, tamat, ampun, pengaruh } }; bekas ahli politik dalam penjara: kerjaya 'banduan'.
   ANDAIAN: semua peluang dan kos ialah angka permainan; semua nama dan kes rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSaudara = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function K() { return modul('MyPolitikKeluarga', 'keluarga.js'); }
  function KP() { return modul('MyPolitikKeluargaPolitik', 'keluarga-politik.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function th(p) { return parseInt(p.tahun, 10) || 0; }
  function idx(p) { return th(p) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(o) { return (o && o.rng) || Math.random; }
  function pilihR(l, r) { return l[Math.min(l.length - 1, Math.floor(r() * l.length))]; }

  var CONFIG = {
    IJAZAH: { tahun: 3, myr: 6000, hub: 6 }, SARJANA: { tahun: 2, peluang: 0.25 }, PHD: { tahun: 4, peluang: 0.25 }, NASIHAT: 0.5,
    TUKAR: { umur: [25, 50], maks: 2, peluang: 0.04, politik: 0.5, sokong: { ap: 1, hub: 8, nepo: 0.2, rep: -2 }, tunggu: { hub: -6, tahun: 3 } },
    SAYAP: { umur: 36, naik: 0.45 },
    SAKIT: { kadar: [[40, 0.006], [50, 0.016], [60, 0.03], [70, 0.06]], rawat: { myr: 15000, pulih: 0.75, hub: 4 }, teman: { ap: 2, pulih: 0.55, hub: 10 }, kerja: { pulih: 0.45, hub: -12 } },
    DUKA: { stres: 12, bantu: { myr: 5000, harmoni: 4, akar: 2 } },
    KES: { kadar: 0.02, sabit: 0.6, bulan: 3, biar: { integriti: 4, hub: -8 }, peguam: { myr: 20000, sabit: -0.2, hub: 6 }, putus: { rep: 3, hub: -40 }, tekan: { sabit: -0.4, integriti: -8, sprm: 15, bocor: 0.3, rep: -8 } },
    AMPUN: { ap: 2, peluang: 0.6, jeda: 12 }, PENGARUH: { peluang: 0.45, integriti: -15, sprm: 25, bocor: 0.4, rep: -12, pop: -8 }
  };
  var KERJA = { kontraktor: 'Kontraktor', guru: 'Guru', penjawat: 'Penjawat awam', politik: 'Ahli politik' }, BEKERJA = ['kontraktor', 'guru', 'penjawat'], DIDIK = ['', 'Ijazah', 'Sarjana', 'PhD'];
  var SAYAP_A = ['', 'AJK {s} Cawangan', 'Naib Ketua {s} Cawangan', 'Ketua {s} Cawangan'];
  var PILIHAN = { umur18: ['ijazah', 'kerja', 'politik', 'biar'], tukar: ['sokong', 'serah', 'tunggu'], sakit: ['rawat', 'teman', 'kerja'], duka: ['bantu', 'doa'], kes: ['biar', 'peguam', 'putus', 'tekan'] }, LALAI = { umur18: 'biar', tukar: 'serah', sakit: 'kerja', duka: 'doa', kes: 'biar' };

  /* ---------- bantuan ---------- */
  function cari(k, id) { var b = k.ibubapa || {}; return id === 'ayah' || id === 'ibu' ? (b[id] && b[id].hidup ? b[id] : null) : (k.saudara || []).filter(function (x) { return x.id === id; })[0] || null; }
  function ortu(id) { return id === 'ayah' || id === 'ibu'; }
  function label(x, id) { return id === 'ayah' ? 'Bapa' : id === 'ibu' ? 'Ibu' : x.tua ? (x.j === 'L' ? 'Abang' : 'Kakak') : 'Adik'; }
  function diri(x) { return (x.pol && x.pol.gel ? x.pol.gel + ' ' : '') + K().namaDiri(x.nama || ''); }
  function umur(p, x) { return th(p) - (Number(x.lahir) || th(p) - 40); }
  function hub(x, n) { x.hub = clamp((x.hub === undefined ? 60 : Number(x.hub) || 0) + n, 0, 100); }
  function riw(x, t, e) { x.riw = (x.riw || []).concat([{ t: t, e: e }]).slice(-8); }
  function sebut(x, id) { return label(x, id) + ' anda, ' + diri(x); }
  function semua(p, k) { var b = k.ibubapa || {}, o = []; ['ayah', 'ibu'].forEach(function (z) { if (b[z] && b[z].hidup) { o.push({ id: z, x: b[z] }); } }); return o.concat((k.saudara || []).map(function (x) { return { id: x.id, x: x }; })); }
  function ruangPolitik(k, id) { var l = k.saudara || []; return l.filter(function (x) { return x.id !== id && (x.kerjaya === 'politik' || x.hala === 'politik'); }).length < (l.length + (k.arwah || []).filter(function (z) { return z.label !== 'Bapa' && z.label !== 'Ibu'; }).length >= 3 ? 2 : 1); }
  function berkuasa(p) { var c = KB(), kb = c && p ? c.getKabinet(p) : null; return !!(kb && kb.hasGovernmentRole && /^(PERDANA_MENTERI|TIMBALAN_PM|MENTERI_PENUH)$/.test(kb.roleLevel)); }
  function kerajaan(p) { var c = KB(), kb = c && p ? c.getKabinet(p) : null; return !!(kb && kb.hasGovernmentRole); }
  function kesan2(l) {
    if (l.stres) { var T = modul('MyPolitikStres', 'stress.js'); if (T && T.laras) { T.laras({ stress: l.stres }); } }
    if (l.integriti) { var I = modul('MyPolitikIntegriti', 'integriti.js'); if (I && I.ubahSkor) { I.ubahSkor(l.integriti, l.sebab || 'Keluarga'); } }
    if (l.sprm) { var X = modul('MyPolitikSPRM', 'sprm.js'); if (X && X.tambah) { X.tambah(l.sprm, 'konflik', l.sebab || 'Keluarga'); } if (l.siasat && X && X.bukaSiasat) { X.bukaSiasat(l.sebab || 'Keluarga'); } }
    if (l.pop) { var c = KB(); if (c && c.laras) { c.laras({ pop: l.pop }); } }
  }
  function simpan(p, k, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: false, patch: Object.assign({ keluarga: k }, patch || {}), log: log ? { tindakan: 'saudara_hidup', nama: log, peringkat: 'ahli' } : undefined }); }

  /* ---------- kerjaya ---------- */
  function buangPolitik(x) { delete x.pol; delete x.aras; delete x.parti; delete x.pengkritik; delete x.sayapA; }
  function setKerja(p, k, x, kj, parti) {
    if (x.kerjaya === 'politik') { buangPolitik(x); } x.kerjaya = kj; delete x.hala; delete x.belajar; riw(x, th(p), KERJA[kj]);
    if (kj === 'politik') { x.aras = 0; x.sayapA = 0; x.parti = parti || p.parti; x.pol = KP().kira({ parti: x.parti, aras: 0, kerusi: null, ker: null, gel: '', sej: [{ t: th(p), e: 'Ahli' }] }); }
  }
  function mulaBelajar(p, x, t, bantu) { x.hala = x.hala || (x.kerjaya === 'siswa' ? 'penjawat' : x.kerjaya); if (x.hala === 'politik') { x.hala = 'penjawat'; } buangPolitik(x); x.kerjaya = 'siswa'; var C = [null, CONFIG.IJAZAH, CONFIG.SARJANA, CONFIG.PHD][t]; x.belajar = { t: t, siap: th(p) + C.tahun, bantu: !!bantu }; riw(x, th(p), 'Mula belajar: ' + DIDIK[t]); }
  function partiLain(p, k, r) { var l = KP().senaraiParti(p, k); return pilihR(l, r); }
  function sayapNama(p, x) {
    if (!x.sayapA) { return ''; } var Y = modul('MyPolitikSayap', 'sayap.js'), nm = 'Sayap'; if (x.parti === p.parti && Y && Y.cadangan) { var c = Y.cadangan(x.j || 'L', umur(p, x), p.parti); nm = c === 'puteri' ? 'Puteri' : c === 'wanita' || x.j === 'P' ? 'Wanita' : 'Pemuda'; } return SAYAP_A[x.sayapA].replace('{s}', nm);
  }
  /** Dipanggil oleh keluarga-politik.js tahunan(): bawah 36 tahun naik melalui sayap dahulu. Pulang true jika laluan sayap digunakan. */
  function naikSayap(p, x, r, berita) {
    if (!x || umur(p, x) >= CONFIG.SAYAP.umur || (x.pol && x.pol.aras > 0) || (x.sayapA || 0) >= 3) { return false; }
    if (r() < CONFIG.SAYAP.naik) { x.sayapA = (x.sayapA || 0) + 1; var n = sayapNama(p, x); berita('kini ' + n + '.', n); } return true;
  }

  /* ---------- keputusan ---------- */
  function buka(k, p, ev) { k.sdEv = Object.assign({ idx: idx(p) }, ev); }
  /** Keputusan semasa untuk paparan, atau null. */
  function semasa(p) {
    var k = p && p.keluarga, e = k && k.sdEv; if (!e || p.tamat) { return null; } var x = e.jenis === 'duka' ? e : cari(k, e.id); if (!x) { return null; } var C = CONFIG, ap = Number(p.ap) || 0, Sv = S(), dana = function (n) { return Sv.cukupDana(p, n) ? '' : 'Dana tidak mencukupi.'; };
    var sebab = { umur18: { ijazah: dana(C.IJAZAH.myr), politik: ruangPolitik(k, e.id) ? '' : 'Sudah cukup ahli politik dalam keluarga.' }, tukar: { sokong: ap < C.TUKAR.sokong.ap ? 'AP tidak mencukupi.' : '' }, sakit: { rawat: dana(C.SAKIT.rawat.myr), teman: ap < C.SAKIT.teman.ap ? 'AP tidak mencukupi.' : '' }, duka: { bantu: dana(C.DUKA.bantu.myr) }, kes: { peguam: dana(C.KES.peguam.myr), tekan: berkuasa(p) ? '' : 'Hanya Perdana Menteri atau Menteri.' } }[e.jenis];
    return Object.assign({}, e, { nama: e.jenis === 'duka' ? e.nama : diri(x), label: e.jenis === 'duka' ? e.label : label(x, e.id), umur: e.jenis === 'duka' ? e.umur : umur(p, x), kerja: x.kerjaya, pilihan: PILIHAN[e.jenis].filter(function (z) { return !(e.jenis === 'duka' && z === 'bantu' && !e.anak); }), sebab: sebab });
  }
  function wafat(p, k, id, x, lain) {
    var o = { nama: x.nama, label: label(x, id), lahir: x.lahir, wafat: th(p) }; k.arwah = (k.arwah || []).concat([o]).slice(-12); lain.stres = CONFIG.DUKA.stres;
    if (ortu(id)) { x.hidup = false; x.wafat = th(p); } else { k.saudara = k.saudara.filter(function (z) { return z.id !== id; }); }
    buka(k, p, { jenis: 'duka', id: id, nama: K().namaDiri(x.nama || ''), label: o.label, umur: umur(p, x), anak: !ortu(id) && umur(p, x) >= 27 });
  }
  function jawab(v, o) {
    var p = S().loadPlayer(), e = semasa(p), r = rng(o); if (!e || e.pilihan.indexOf(v) < 0) { return { ok: false, ralat: 'Tiada keputusan menunggu.' }; } if (e.sebab[v]) { return { ok: false, ralat: e.sebab[v] }; }
    var k = K().getK(p), x = cari(k, e.id), C = CONFIG, kes = {}, lain = {}, patch = {}, m = '', nada = 'ok', nm = e.nama; k.sdEv = null; if (!x && e.jenis !== 'duka') { simpan(p, k); return { ok: false, ralat: 'Tiada keputusan menunggu.' }; }
    if (e.jenis === 'umur18') {
      var ikut = v !== 'biar' && r() < C.NASIHAT + (Number(x.hub) || 0) / 200, h = ikut ? v : pilihR(['ijazah', 'kerja', 'kerja'].concat(ruangPolitik(k, e.id) ? ['politik'] : []), r); if (v !== 'biar') { hub(x, 2); }
      if (h === 'ijazah') { mulaBelajar(p, x, 1, v === 'ijazah'); if (v === 'ijazah') { kes.myr = -C.IJAZAH.myr; hub(x, C.IJAZAH.hub); } m = nm + ' menyambung pelajaran ke peringkat ijazah.'; } else if (h === 'politik') { setKerja(p, k, x, 'politik', v === 'politik' ? p.parti : partiLain(p, k, r)); m = nm + ' menyertai parti sebagai ahli biasa.'; } else { setKerja(p, k, x, BEKERJA.indexOf(x.kerjaya) >= 0 ? x.kerjaya : pilihR(BEKERJA, r)); m = nm + ' mula bekerja.'; }
      if (v !== 'biar' && !ikut && h !== v) { m = 'Dia memilih jalan lain. ' + m; nada = 'info'; }
    } else if (e.jenis === 'tukar') {
      if (v === 'sokong') { var T = C.TUKAR.sokong; kes.ap = -T.ap; hub(x, T.hub); setKerja(p, k, x, 'politik', p.parti); x.tukar = (x.tukar || 0) + 1; m = nm + ' menyertai parti anda sebagai ahli biasa.'; if (r() < T.nepo) { kes.reputasi = T.rep; m += ' Tuduhan nepotisme: Reputasi ' + T.rep + '.'; } }
      else if (v === 'serah') { setKerja(p, k, x, 'politik', partiLain(p, k, r)); x.tukar = (x.tukar || 0) + 1; m = nm + ' masuk politik mengikut pilihan sendiri.'; } else { hub(x, C.TUKAR.tunggu.hub); x.tunggu = th(p) + C.TUKAR.tunggu.tahun; m = nm + ' kekal dengan kerja sekarang. Hubungan ' + C.TUKAR.tunggu.hub + '.'; nada = 'info'; }
    } else if (e.jenis === 'sakit') {
      var A = C.SAKIT[v]; if (A.ap) { kes.ap = -A.ap; } if (A.myr) { kes.myr = -A.myr; } hub(x, A.hub); if (r() < A.pulih) { m = nm + ' pulih sepenuhnya.'; } else { wafat(p, k, e.id, x, lain); patch.berkabung = idx(p); m = nm + ' meninggal dunia. Takziah kepada anda sekeluarga.'; nada = 'info'; }
    } else if (e.jenis === 'duka') {
      if (v === 'bantu') { var D = C.DUKA.bantu; kes.myr = -D.myr; kes.kesetiaan = { akarUmbi: D.akar }; k.harmoni = clamp((Number(k.harmoni) || 0) + D.harmoni, 0, 100); m = 'Anda membantu anak-anak ' + nm + '. Keharmonian +' + D.harmoni + ', Akar Umbi +' + D.akar + '.'; } else { m = 'Majlis doa diadakan bersama keluarga.'; }
    } else {
      var Q = C.KES[v], sb = C.KES.sabit + (Q.sabit || 0); if (Q.myr) { kes.myr = -Q.myr; } if (Q.hub) { hub(x, Q.hub); } if (v === 'biar') { lain.integriti = Q.integriti; } if (v === 'putus') { kes.reputasi = Q.rep; }
      m = { biar: 'Anda membiarkan mahkamah membuat keputusan.', peguam: 'Peguam terbaik dilantik.', putus: 'Anda memutuskan hubungan secara terbuka.', tekan: 'Anda menekan pegawai siasatan secara senyap.' }[v]; lain.sebab = 'Kes mahkamah keluarga';
      if (v === 'tekan') { lain.integriti = Q.integriti; lain.sprm = Q.sprm; if (r() < Q.bocor) { kes.reputasi = Q.rep; m += ' Perkara ini bocor kepada media: Reputasi ' + Q.rep + '.'; nada = 'ralat'; } } x.kesM = { sabit: sb, idx: idx(p) + C.KES.bulan, rm: e.rm };
    }
    var s = simpan(p, k, kes, { umur18: 'Nasihat kepada ', tukar: 'Kerjaya ', sakit: 'Penjagaan ', duka: 'Takziah: ', kes: 'Kes mahkamah ' }[e.jenis] + nm, patch); if (!s.ok) { return { ok: false, ralat: s.ralat }; } kesan2(lain); return { ok: true, mesej: m, nada: nada, wafat: !!patch.berkabung };
  }

  /* ---------- penjara ---------- */
  function hukum(p, x, id, r) { var t = 2 + Math.floor(r() * 5); x.penjara = { mula: idx(p), tamat: idx(p) + t * 12, tahun: t }; riw(x, th(p), 'Dipenjarakan'); if (ortu(id)) { if (x.pol) { x.pol.kerusi = null; x.pol.ker = null; x.pol.bersara = th(p); KP().kira(x.pol); } } else { buangPolitik(x); x.kerjaya = 'banduan'; x.hala = 'kontraktor'; delete x.jarak; } return t; }
  function bebas(p, x, id) { delete x.penjara; riw(x, th(p), 'Dibebaskan'); if (!ortu(id)) { x.kerjaya = x.hala || 'kontraktor'; delete x.hala; } }
  /** kod: ampun | pengaruh. '' jika boleh. */
  function semakPenjara(p, id, kod) {
    var k = p && p.keluarga, x = k && cari(k, id), j = x && x.penjara; if (!j) { return 'Dia tidak dipenjara.'; } var i = idx(p);
    if (kod === 'pengaruh') { return !berkuasa(p) ? 'Hanya Perdana Menteri atau Menteri.' : j.pengaruh ? 'Sudah dicuba.' : ''; }
    return i - j.mula < (j.tamat - j.mula) / 2 ? 'Dibuka selepas separuh hukuman.' : j.ampun && i - j.ampun < CONFIG.AMPUN.jeda ? 'Boleh dimohon sekali setahun.' : (Number(p.ap) || 0) < CONFIG.AMPUN.ap ? 'AP tidak mencukupi.' : '';
  }
  function penjara(id, kod, o) {
    var p = S().loadPlayer(), s = semakPenjara(p, id, kod), r = rng(o); if (s) { return { ok: false, ralat: s }; } var k = K().getK(p), x = cari(k, id), nm = diri(x), kes = {}, lain = {}, m, ya, bocor = false;
    if (kod === 'ampun') { kes.ap = -CONFIG.AMPUN.ap; ya = r() < CONFIG.AMPUN.peluang; x.penjara.ampun = idx(p); m = ya ? 'Permohonan pengampunan diterima. ' + nm + ' dibebaskan.' : 'Permohonan pengampunan ditolak. Cuba lagi tahun depan.'; }
    else { var G = CONFIG.PENGARUH; ya = r() < G.peluang; bocor = r() < G.bocor; x.penjara.pengaruh = true; lain = { integriti: G.integriti, sprm: G.sprm, sebab: 'Guna kuasa untuk membebaskan keluarga' }; m = (ya ? nm + ' dibebaskan serta-merta.' : 'Usaha anda gagal. ' + nm + ' kekal dalam penjara.') + ' Integriti ' + G.integriti + '.'; if (bocor) { kes.reputasi = G.rep; lain.pop = G.pop; lain.siasat = true; m += ' Perkara ini bocor kepada media: Reputasi ' + G.rep + '.'; } }
    if (ya) { hub(x, 15); bebas(p, x, id); } var h = simpan(p, k, kes, (kod === 'ampun' ? 'Mohon pengampunan: ' : 'Guna pengaruh: ') + nm); if (!h.ok) { return { ok: false, ralat: h.ralat }; } kesan2(lain); return { ok: true, lulus: ya, bocor: bocor, mesej: m };
  }

  /* ---------- bulanan ---------- */
  function kadarSakit(u) { var l = CONFIG.SAKIT.kadar; for (var i = 0; i < l.length; i++) { if (u < l[i][0]) { return l[i][1]; } } return 0; }
  function calonKes(p, z) { var x = z.x; return !x.kesM && !x.penjara && ((x.pol && !x.pol.bersara && (x.pol.aras >= 2 || x.pol.kerusi)) || (x.kerjaya === 'kontraktor' && kerajaan(p) && !x.jarak)); }
  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.keluarga) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [], r = rng(o); if (!p || p.tamat || !p.keluarga) { return { peristiwa: ev }; } if (p.keluarga.sdIdx === idx(p)) { return { peristiwa: ev }; }
    if (p.keluarga.sdEv && p.keluarga.sdEv.idx < idx(p)) { var c = semasa(p); if (c) { var j = jawab(LALAI[c.jenis], o); if (j.ok) { ev.push({ jenis: 'keluarga', mesej: '👪 ' + j.mesej }); } } p = Sv.loadPlayer(); }
    var k = K().getK(p), C = CONFIG, t = th(p), kes = {}, jan = parseInt(p.bulan, 10) === 1; k.sdIdx = idx(p); if (k.sdEv && !semasa(p)) { k.sdEv = null; } function berita(z, m) { ev.push({ jenis: 'keluarga', mesej: '👪 ' + sebut(z.x, z.id) + ', ' + m }); }
    semua(p, k).forEach(function (z) {
      var x = z.x, u = umur(p, x);
      if (x.penjara && idx(p) >= x.penjara.tamat) { bebas(p, x, z.id); berita(z, 'tamat hukuman dan dibebaskan.'); }
      if (x.kesM && idx(p) >= x.kesM.idx) { var sb = r() < x.kesM.sabit; delete x.kesM; if (sb) { var n = hukum(p, x, z.id, r); kes.reputasi = (kes.reputasi || 0) - 2; berita(z, 'disabitkan kesalahan rasuah dan dipenjara ' + n + ' tahun. Reputasi anda -2.'); } else { hub(x, 5); berita(z, 'dibebaskan oleh mahkamah.'); } }
      if (jan && x.belajar) {
        if (x.belajar.bantu && t < x.belajar.siap) { if ((Number(p.myr) || 0) + (kes.myr || 0) >= C.IJAZAH.myr) { kes.myr = (kes.myr || 0) - C.IJAZAH.myr; } else { x.belajar.bantu = false; hub(x, -5); berita(z, 'kecewa kerana bantuan pengajian terhenti.'); } }
        if (t >= x.belajar.siap) { var d = x.belajar.t; x.didik = d; riw(x, t, 'Tamat ' + DIDIK[d]); berita(z, 'tamat pengajian ' + DIDIK[d] + '.'); var N = d === 1 ? C.SARJANA : d === 2 ? C.PHD : null; if (N && r() < N.peluang) { mulaBelajar(p, x, d + 1, false); } else { setKerja(p, k, x, x.hala && BEKERJA.indexOf(x.hala) >= 0 ? (d >= 2 ? pilihR(['guru', 'penjawat'], r) : x.hala) : pilihR(BEKERJA, r)); } }
      }
    });
    if (jan && !k.sdEv) { (k.saudara || []).some(function (x) { if (umur(p, x) === 18 && !x.j18) { x.j18 = t; buka(k, p, { jenis: 'umur18', id: x.id }); return true; } return false; }); }
    if (jan) { (k.saudara || []).forEach(function (x) {
      var T = C.TUKAR, u = umur(p, x); if (x.penjara || x.kesM || u < T.umur[0] || u > T.umur[1] || (x.tukar || 0) >= T.maks || (x.tunggu || 0) > t || !(BEKERJA.indexOf(x.kerjaya) >= 0 || (x.kerjaya === 'politik' && x.pol && x.pol.aras <= 1)) || r() >= T.peluang) { return; }
      if (x.kerjaya !== 'politik' && ruangPolitik(k, x.id) && r() < T.politik) { if (!k.sdEv) { buka(k, p, { jenis: 'tukar', id: x.id }); } return; }
      var ke = pilihR(BEKERJA.filter(function (z) { return z !== x.kerjaya; }), r); setKerja(p, k, x, ke); x.tukar = (x.tukar || 0) + 1; berita({ x: x, id: x.id }, 'bertukar kerjaya: kini ' + KERJA[ke] + '.');
    }); }
    if (!k.sdEv) { semua(p, k).some(function (z) { var u = umur(p, z.x); if (u >= 18 && r() < kadarSakit(u) / 12) { buka(k, p, { jenis: 'sakit', id: z.id }); return true; } return false; }); }
    if (!k.sdEv) { semua(p, k).some(function (z) { if (calonKes(p, z) && r() < C.KES.kadar / 12) { buka(k, p, { jenis: 'kes', id: z.id, rm: (6 + Math.floor(r() * 30)) * 10000 }); return true; } return false; }); }
    var h = simpan(p, k, kes); return { peristiwa: h.ok ? ev : [] };
  }
  /** Data tambahan kad adik-beradik / ibu bapa. */
  function butiran(p, id) {
    var k = p && p.keluarga, x = k && cari(k, id); if (!x) { return null; } var j = x.penjara; return { didik: DIDIK[x.didik || 0], belajar: x.belajar ? { nama: DIDIK[x.belajar.t], siap: x.belajar.siap } : null, sayap: x.kerjaya === 'politik' && x.pol && !x.pol.aras ? sayapNama(p, x) : '', riw: x.riw || [], kes: x.kesM ? x.kesM.idx - idx(p) : 0,
      penjara: j ? { tahun: j.tahun, jalan: idx(p) - j.mula, baki: j.tamat - idx(p), ampun: semakPenjara(p, id, 'ampun'), pengaruh: semakPenjara(p, id, 'pengaruh') } : null };
  }
  return { CONFIG: CONFIG, KERJA: KERJA, DIDIK: DIDIK, semasa: semasa, jawab: jawab, penjara: penjara, semakPenjara: semakPenjara, naikSayap: naikSayap, sayapNama: sayapNama, prosesBulan: prosesBulan, butiran: butiran, berkuasa: berkuasa, buka: buka, setKerja: setKerja };
});
/* js/saudara-ui.js */
;/* ==========================================================================
   Nusa Politik — js/saudara-ui.js   (v16.65, maklum balas baris 205)
   Tetingkap keputusan keluarga (umur 18, tukar kerjaya, sakit, takziah, kes mahkamah) dan butiran kad adik-beradik (Profil › Keluarga).
   Logik: js/saudara.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikSaudara, S = W.MyPolitikSave, sibuk = false; if (!M || !S) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  var esc = W.NusaAsas.esc;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function nm(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function rm(n) { return S.kosSebenar(S.loadPlayer(), n).toLocaleString('en'); }
  function ps(n) { return Math.round(n * 100) + '%'; }
  function tanda(n) { return (n > 0 ? '+' : '−') + Math.abs(n); }
  function gab(l) { return l.map(t).join(' · '); }
  var KERJA = { kontraktor: 'Kontraktor', guru: 'Guru', penjawat: 'Penjawat awam', politik: 'Ahli politik' };
  function opsi() {
    return {
      umur18: { ijazah: ['🎓', 'Sambung ijazah', [C.IJAZAH.tahun + ' tahun', 'RM ' + rm(C.IJAZAH.myr) + ' setahun', 'Hubungan ' + tanda(C.IJAZAH.hub)]], kerja: ['🛠️', 'Terus bekerja', ['Guru, kontraktor atau penjawat awam']], politik: ['🗳️', 'Sertai parti anda', ['Bermula sebagai ahli biasa']], biar: ['🤷', 'Biar dia pilih sendiri', ['Tiada kos']] },
      tukar: { sokong: ['👍', 'Sokong dan bawa masuk parti', [C.TUKAR.sokong.ap + ' AP', 'Hubungan ' + tanda(C.TUKAR.sokong.hub), 'Risiko nepotisme ' + ps(C.TUKAR.sokong.nepo)]], serah: ['🤷', 'Serah kepada dia', ['Dia pilih parti sendiri']], tunggu: ['✋', 'Minta dia tunggu', ['Hubungan ' + tanda(C.TUKAR.tunggu.hub)]] },
      sakit: { rawat: ['💊', 'Biayai rawatan pakar', ['RM ' + rm(C.SAKIT.rawat.myr), 'Peluang pulih ' + ps(C.SAKIT.rawat.pulih)]], teman: ['🙏', 'Temani di hospital', [C.SAKIT.teman.ap + ' AP', 'Peluang pulih ' + ps(C.SAKIT.teman.pulih), 'Hubungan ' + tanda(C.SAKIT.teman.hub)]], kerja: ['💼', 'Teruskan kerja', ['Peluang pulih ' + ps(C.SAKIT.kerja.pulih), 'Hubungan ' + tanda(C.SAKIT.kerja.hub)]] },
      duka: { bantu: ['🤲', 'Bantu anak-anaknya', ['RM ' + rm(C.DUKA.bantu.myr), 'Keharmonian ' + tanda(C.DUKA.bantu.harmoni), 'Akar Umbi ' + tanda(C.DUKA.bantu.akar)]], doa: ['🕊️', 'Adakan majlis doa', ['Tiada kos']] },
      kes: { biar: ['⚖️', 'Biar mahkamah putuskan', ['Integriti ' + tanda(C.KES.biar.integriti), 'Hubungan ' + tanda(C.KES.biar.hub)]], peguam: ['👨‍⚖️', 'Bayar peguam terbaik', ['RM ' + rm(C.KES.peguam.myr), 'Peluang disabitkan ' + ps(C.KES.sabit + C.KES.peguam.sabit)]], putus: ['📣', 'Putuskan hubungan', ['Reputasi ' + tanda(C.KES.putus.rep), 'Hubungan ' + tanda(C.KES.putus.hub)]], tekan: ['🤫', 'Tekan pegawai siasatan', ['Salah guna kuasa', 'Integriti ' + tanda(C.KES.tekan.integriti), 'Risiko SPRM ' + tanda(C.KES.tekan.sprm), ps(C.KES.tekan.bocor) + ' bocor']] }
    };
  }
  var TAJUK = { umur18: '🎒 Sudah 18 tahun', tukar: '🔀 Mahu masuk politik', sakit: '🏥 Sakit tenat', duka: '🕊️ Takziah', kes: '⚖️ Kes mahkamah' };
  function isi(e) {
    var h = '<p><b>' + t(e.label) + ' ' + nm(e.nama) + '</b> · ' + t(e.umur + ' tahun') + '</p>';
    if (e.jenis === 'umur18') { h += '<p>Apa nasihat anda? Dia mungkin memilih jalan lain. Hubungan yang baik membuat dia lebih mendengar.</p>'; }
    if (e.jenis === 'tukar') { h += '<p>Dia mahu meninggalkan kerja sekarang dan berkhidmat dalam politik.</p>' + kv('Kerja sekarang', t(KERJA[e.kerja] || '')); }
    if (e.jenis === 'sakit') { h += '<p>Dia dimasukkan ke hospital. Doktor meminta keluarga membuat keputusan.</p>'; }
    if (e.jenis === 'duka') { h += '<p>Dia telah meninggal dunia. Semoga keluarga anda tabah.</p>' + kv('Stres', '+' + C.DUKA.stres) + kv('Cuti berkabung', t('Kos AP separuh bulan ini')); }
    if (e.jenis === 'kes') { h += '<p>Dia didakwa menerima rasuah. Keputusan mahkamah dijangka dalam 3 bulan.</p>' + kv('Jumlah', '<span data-i18n-skip>RM ' + Number(e.rm || 0).toLocaleString('en') + '</span>') + kv('Peluang disabitkan', '<span data-i18n-skip>' + ps(C.KES.sabit) + '</span>'); }
    return h + '<ul class="acara__pil">' + e.pilihan.map(function (v) { var o = opsi()[e.jenis][v], s = e.sebab[v]; return '<li><button type="button" class="acara__opsi" data-pilih="' + v + '"' + (s ? ' disabled' : '') + '><b>' + o[0] + ' <span>' + o[1] + '</span></b><small>' + gab(o[2]) + (s ? ' · ' + t(s) : '') + '</small></button></li>'; }).join('') + '</ul>';
  }
  var api = { selepasBulan: async function () {
    if (sibuk || !U().modal || (W.navigator.webdriver && !W.__UJI_SAUDARA__)) { return; } sibuk = true;
    try { for (var i = 0; i < 3; i++) { var e = M.semasa(S.loadPlayer()); if (!e) { break; } var v = await U().modal({ tajuk: TAJUK[e.jenis], isi: isi(e), butang: [] }); if (!v) { break; } var r = M.jawab(v); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? r.nada : 'ralat'); } if (U().render) { U().render(); } } } finally { sibuk = false; }
  },
  /** Baris tambahan kad adik-beradik atau ibu bapa. */
  butiran: function (p, id) {
    try {
      var b = M.butiran(p, id), h = ''; if (!b) { return ''; } if (b.belajar) { h += kv('Pengajian', t(b.belajar.nama) + ' · ' + t('tamat ' + b.belajar.siap)); } else if (b.didik) { h += kv('Pendidikan', t(b.didik)); } if (b.sayap) { h += kv('Jawatan sayap', t(b.sayap)); } if (b.kes) { h += kv('Kes mahkamah', t('keputusan dalam ' + b.kes + ' bulan')); }
      if (b.penjara) {
        var j = b.penjara, G = C.PENGARUH; h += kv('🔒 <span>Hukuman penjara</span>', t(j.tahun + ' tahun')) + kv('Baki hukuman', t(j.baki + ' bulan')) + '<div class="kl-calon"><button type="button" class="btn btn--sm" data-sdr="ampun:' + id + '"' + (j.ampun ? ' disabled title="' + esc(j.ampun) + '"' : '') + '>📜 <span>Mohon pengampunan</span> · <span data-i18n-skip>' + C.AMPUN.ap + ' AP</span></button><button type="button" class="btn btn--sm" data-sdr="pengaruh:' + id + '"' + (j.pengaruh ? ' disabled title="' + esc(j.pengaruh) + '"' : '') + '>🤫 <span>Guna pengaruh</span></button></div>' +
          '<small>' + gab(['Pengampunan: dibuka selepas separuh hukuman', 'peluang ' + ps(C.AMPUN.peluang)]) + '<br>' + gab(['Guna pengaruh: hanya PM atau Menteri', 'peluang ' + ps(G.peluang), 'Integriti ' + tanda(G.integriti), 'Risiko SPRM ' + tanda(G.sprm), ps(G.bocor) + ' bocor']) + '</small>';
      }
      if (b.riw.length) { h += '<details class="pg-det"><summary>📋 <span>Riwayat hidup</span></summary><ul class="um-l">' + b.riw.slice().reverse().map(function (z) { return '<li><b data-i18n-skip>' + z.t + '</b> · ' + t(z.e) + '</li>'; }).join('') + '</ul></details>'; } return h;
    } catch (e) { return ''; }
  },
  arwah: function (p) { var l = (p && p.keluarga && p.keluarga.arwah || []).filter(function (z) { return z.label !== 'Bapa' && z.label !== 'Ibu'; }); return l.length ? '<details class="pg-det"><summary>🕊️ <span>Dalam kenangan</span></summary>' + l.map(function (z) { return kv(t(z.label) + ' ' + nm(z.nama), '<span data-i18n-skip>' + z.lahir + '–' + z.wafat + '</span>'); }).join('') + '</details>' : ''; } };
  W.document.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-sdr]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-sdr').split(':');
    if (a[0] === 'pengaruh') { var ya = await U().modal({ tajuk: '🤫 Guna pengaruh?', isi: '<p>Anda menyalahgunakan kuasa untuk membebaskan ahli keluarga. Jika bocor, SPRM membuka siasatan terhadap anda.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--danger' }] }); if (!ya) { return; } }
    var r = M.penjara(a[1], a[0]); if (r.ok && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.bocor ? 'ralat' : r.lulus ? 'ok' : 'info') : 'ralat'); U().render();
  });
  W.NusaSaudaraUI = api;
})(window);
/* js/rumah-tangga-ui.js */
;/* ==========================================================================
   Nusa Politik — js/rumah-tangga-ui.js   (v16.97)
   Bahagian dalam kad Keluarga: agama, giliran isteri, perceraian, rujuk. Atribut: data-rtg.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikRumahTangga, S = W.MyPolitikSave; if (!D || !M || !S) { return; } var buka = '';
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var no = W.NusaAsas.tetap;
  function rm(n) { return no('RM ' + Math.round(n).toLocaleString('en')); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' style="color:var(--danger)"' : '') + '>' + b + '</b></div>'; }
  function op(a, ikon, nama, ket, kanan, sebab, on) { return '<button type="button" class="pdk-o" data-rtg="' + esc(a) + '"' + (on === undefined ? '' : ' aria-expanded="' + on + '"') + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + (sebab ? t(sebab) : ket) + '</small></span><em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right">' + kanan + '</em></button>'; }
  function hati(h) { return h >= 60 ? '💚' : h >= 40 ? '💛' : '❤️‍🩹'; }
  function panel(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG, h = '', ramai = k.isteri.length > 1;
      if (k.isteri.length) {
        if (ramai) { h += '<h3 class="kl-h">🏠 <span>Isteri anda</span> ' + no('(' + k.isteri.length + ' / 4)') + '</h3>'; }
        k.isteri.forEach(function (w) {
          var id = 'w' + w.i, on = buka === id;
          h += ramai ? op('buka:' + id, hati(w.h), no(w.nama), t('Sejak ' + w.tahun) + ' · ' + t(w.anak + ' anak'), no(w.h), '', on) : op('buka:' + id, '💬', t('Urusan rumah tangga'), t('Berdamai atau bercerai'), on ? '▴' : '▾', '', on);
          if (on) { h += '<div style="margin:4px 0 12px 12px">' + (ramai && !(W.MyPolitikKeluarga.isteri(p.keluarga)[w.i] || {}).namaDitukar ? '<button type="button" class="btn btn--sm btn--ghost" data-kl="namaPasangan:' + w.i + '">✏️ <span>Tukar nama</span></button>' : '') + (ramai ? op('giliran:' + w.i, '🎁', t('Luangkan masa bersama dia'), t('Dia +' + C.GILIRAN.satu + ', isteri lain ' + C.GILIRAN.lain), no(C.GILIRAN.ap + ' AP'), k.giliran) : '') + op('damai:' + w.i, '🤝', t('Cuba berdamai'), t('50% berjaya · Keharmonian +' + C.DAMAI.harmoni), no(C.DAMAI.ap + ' AP'), w.semakDamai) +
            w.cara.map(function (c) { var kos = c.kos.iddah + c.kos.mutaah + c.kos.harta + c.kos.peguam; return op('cerai:' + w.i + ':' + c.id, c.C.ikon, t(c.C.nama), t(c.C.tambah ? 'Selesai dalam 8 hingga 12 bulan' : 'Selesai dalam 3 bulan') + ' · ' + rm(kos), no(c.C.ap + ' AP'), c.semak); }).join('') + '</div>'; }
        });
        if (ramai) { h += op('giliran:adil', '📅', t('Giliran adil'), t('Keharmonian setiap isteri +' + C.GILIRAN.adil), no(C.GILIRAN.ap + ' AP'), k.giliran); }
      }
      if (k.cerai) { h += '<h3 class="kl-h">💔 <span>Permohonan cerai</span></h3>' + kv('Dengan', no(k.cerai.nama)) + kv('Selesai dalam', t(k.cerai.baki + ' bulan')) + op('baik', '🕊️', t('Berpisah secara baik'), t('Reputasi hanya −1'), no('1 AP'), k.cerai.semakBaik); }
      if (k.iddah) { h += '<h3 class="kl-h">💞 <span>Rujuk</span></h3>' + op('rujuk', '💞', t('Rujuk semula'), no(k.iddah.nama) + ' · ' + t('Baki ' + k.iddah.baki + ' bulan'), no(C.RUJUK.ap + ' AP'), k.iddah.semak); }
      if (k.semakAnak !== 'x') { h += op('anak', '👧', t('Jadual masa dengan anak'), t('Keharmonian +' + C.ANAK.harmoni), no(C.ANAK.ap + ' AP'), k.semakAnak); }
      h += '<h3 class="kl-h">🕊️ <span>Agama</span></h3>';
      if (k.pilihAgama) { h += '<p class="note">Pilih sekali sahaja. Agama hanya menentukan undang-undang keluarga.</p><div style="display:flex;flex-wrap:wrap;gap:6px">' + Object.keys(M.AGAMA).map(function (a) { return '<button type="button" class="btn btn--sm" data-rtg="agama:' + a + '" aria-pressed="' + (a === k.agama) + '">' + M.AGAMA[a].ikon + ' ' + t(M.AGAMA[a].nama) + '</button>'; }).join('') + '</div>'; }
      else { h += kv('Agama watak', M.AGAMA[k.agama].ikon + ' ' + t(k.agamaNama.nama)); }
      return h;
    } catch (e) { return ''; }
  }
  function tanya(tajuk, isi, ya) { return U().modal ? U().modal({ tajuk: tajuk, isi: isi, butang: [{ label: 'Batal', nilai: false }, { label: ya, nilai: true, kelas: 'btn--gold' }] }) : Promise.resolve(true); }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-rtg]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-rtg').split(':'), r = null;
    if (a[0] === 'buka') { buka = buka === a[1] ? '' : a[1]; } else if (a[0] === 'giliran') { r = M.giliran(a[1]); } else if (a[0] === 'damai') { r = M.damai(a[1]); } else if (a[0] === 'baik') { r = M.baik(); } else if (a[0] === 'rujuk') { r = M.rujuk(); } else if (a[0] === 'anak') { r = M.masaAnak(); }
    else if (a[0] === 'agama') { if (!(await tanya('🕊️ ' + M.AGAMA[a[1]].nama + '?', '<p>Pilihan ini tidak boleh ditukar selepas disahkan.</p>', 'Sahkan'))) { return; } r = M.pilihAgama(a[1]); }
    else if (a[0] === 'cerai') {
      var p = S.loadPlayer(), w = M.keadaan(p).isteri[Number(a[1])], c = w && w.cara.filter(function (z) { return z.id === a[2]; })[0]; if (!c) { return; }
      var isi = '<p>Anggaran bayaran apabila selesai:</p>' + (c.kos.iddah ? kv('Nafkah iddah', rm(c.kos.iddah)) + kv('Mutaah', rm(c.kos.mutaah)) + kv('Harta sepencarian', rm(c.kos.harta)) : kv('Pembahagian harta', rm(c.kos.harta)) + kv('Peguam', rm(c.kos.peguam))) + '<p class="note">Anda boleh berdamai sebelum kes selesai.</p>';
      if (!(await tanya('💔 Bercerai?', isi, 'Teruskan'))) { return; } r = M.mohonCerai(a[1], a[2]); if (r.ok) { buka = ''; }
    }
    if (a[0] !== 'buka' && a[0] !== 'giliran' && r && r.ok && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaRumahTanggaUI = { panel: panel };
})(window);
/* js/keluarga-ui.js */
;/* ==========================================================================
   Nusa Politik — js/keluarga-ui.js   (v14.18, Dinasti Politik)
   Kad 👪 Keluarga dan 🌳 Pokok Dinasti (tab Profil), serta bahagian 🏛️ Teruskan Dinasti pada skrin Legasi.
   v14.64: subtab sendiri; ringkasan Keharmonian / belanja / waris; pasangan berlatar; Masa bersama anak; peristiwa; rumah tangga; Pegawai Khas.
   v14.77: menantu & cucu, serah kerusi, kempen digital, pasangan bersayap & Yayasan, ibu bapa & adik-beradik, harta & amanah, wawancara.
   ========================================================================== */
(function (W) {
  'use strict';
  var K = W.MyPolitikKeluarga, S = W.MyPolitikSave;
  if (!K) { return; }
  var esc = W.NusaAsas.esc;
  function UI() { return W.NusaUI || {}; }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function btn(id, teks, boleh, kelas) { return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + '" data-kl="' + esc(id) + '"' + (boleh === false ? ' disabled' : '') + '>' + esc(teks) + '</button>'; }
  function lapor(r) { if (r && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (UI().render) { UI().render(); } }
  function bar(n) { return '<div class="prkl-bar tyt-bar" style="height:10px;max-width:260px"><i style="width:' + n + '%"></i></div>'; }
  function nm(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }   // nama tidak diterjemah
  function lat() { return !!(W.MyPolitikLatihan && W.MyPolitikLatihan.aktif && W.MyPolitikLatihan.aktif()); }
  var C = K.CONFIG;

  /* v14.64: ikon & label */
  var SIFAT = { rajin: '📚 Rajin', memberontak: '🔥 Memberontak', influencer: '📱 Influencer', peramah: '🤝 Peramah' };
  var TAHAP = { kecil: '🍼 Kecil', sekolah: '🏫 Sekolah', universiti: '🎓 Universiti', kerja: '🧰 Bekerja' };
  var KERJAYA = { politik: '🗳️ Politik', profesional: '🩺 Profesional', peniaga: '💼 Peniaga', aktivis: '🤝 Aktivis' };
  var FOKUS = [['politik', '🗳️ Politik', 'Minat politik +' + C.MASA.minat + ' (umur ' + C.BIMBING.umurMin + '+)', 'Minat ' + C.DAFTAR.minat + ' membuka pendaftaran sayap parti. Minat 60 pada umur ' + C.KERJAYA_UMUR + ': anak memilih kerjaya politik.'], ['pelajaran', '📚 Pelajaran', 'Pendidikan +' + C.MASA.didik, 'Pendidikan ' + C.UNI.didik + ' pada umur ' + C.UNI.umur + ': anak masuk universiti dan boleh jadi profesional (Reputasi +1).'], ['perniagaan', '💼 Perniagaan', 'Laluan Peniaga +1', 'Umur 12 hingga 22. Pada umur 23 anak boleh jadi peniaga: Dana +RM 5,000.'], ['masyarakat', '🤝 Masyarakat', 'Laluan Aktivis +1', 'Umur 12 hingga 22. Pada umur 23 anak boleh jadi aktivis: Sokongan Akar Umbi +3.']];
  var GAYA = [['sederhana', 'Sederhana'], ['selesa', 'Selesa'], ['mewah', 'Mewah']];
  var KJ_SAUDARA = { pelajar: '🎒 Masih belajar', siswa: '🎓 Mahasiswa', banduan: '🔒 Dalam penjara', kontraktor: '🏗️ Kontraktor', guru: '🍎 Guru', penjawat: '🏢 Penjawat awam', politik: '🗳️ Ahli politik' };
  function tag(t) { return '<span class="kl-tag">' + esc(t) + '</span>'; }
  function tanda(n) { return (n > 0 ? '+' : '−') + Math.abs(n); }
  function rmT(n) { return Math.abs(Math.round(n)).toLocaleString('en'); }
  /** Senarai kesan sebagai teks berasingan (setiap bahagian satu nod untuk terjemahan). */
  function kesanTeks(k) {
    var x = [];
    if (k.ap) { x.push('<span>' + Math.abs(k.ap) + ' AP</span>'); }
    if (k.myr) { x.push(k.myr < 0 ? '<span>RM ' + rmT(k.myr) + '</span>' : '<span class="kl-u">Dana +RM ' + rmT(k.myr) + '</span>'); }
    if (k.harmoni) { x.push('<span class="' + (k.harmoni > 0 ? 'kl-u' : 'kl-r') + '">Keharmonian ' + tanda(k.harmoni) + '</span>'); }
    if (k.reputasi) { x.push('<span class="' + (k.reputasi > 0 ? 'kl-u' : 'kl-r') + '">Reputasi ' + tanda(k.reputasi) + '</span>'); }
    if (k.akarUmbi) { x.push('<span class="kl-u">Akar Umbi ' + tanda(k.akarUmbi) + '</span>'); }
    if (k.ip) { x.push('<span class="kl-u">IP ' + tanda(k.ip) + '</span>'); }
    if (k.stres) { x.push('<span class="' + (k.stres < 0 ? 'kl-u' : 'kl-r') + '">Stres ' + tanda(k.stres) + '</span>'); }
    if (k.sprm) { x.push('<span class="kl-r">Risiko SPRM ' + tanda(k.sprm) + '</span>'); }
    if (k.minat) { x.push('<span class="' + (k.minat > 0 ? 'kl-u' : 'kl-r') + '">Minat politik ' + tanda(k.minat) + '</span>'); }
    if (k.didik) { x.push('<span class="kl-u">Pendidikan ' + tanda(k.didik) + '</span>'); }
    return x.join(' · ');
  }
  function latarTeks(kod) {
    var L = C.LATAR[kod]; if (!L) { return ''; }
    if (kod === 'peniaga') { return '<span class="kl-u">Dana +RM ' + rmT(L.myr) + ' sebulan</span> · <span class="kl-r">Risiko SPRM +' + L.sprm + ' sebulan semasa berjawatan kerajaan</span>'; }
    if (kod === 'aktivis') { return '<span class="kl-u">Akar Umbi +' + L.akarUmbi + ' sebulan</span> · <span class="kl-u">Kempen pasangan +' + L.kempen + '</span>'; }
    if (kod === 'suri') { return '<span class="kl-u">Keharmonian +' + L.harmoni + ' sebulan</span> · <span class="kl-u">Belanja rumah tangga −10%</span>'; }
    return '<span class="kl-u">Reputasi +' + L.rep6 + ' setiap 6 bulan</span> · <span class="kl-u">Stres pulih +' + (-L.stres) + ' sebulan</span>';
  }
  function baris(kiri, kanan) { return '<div class="prkl-act kl-baris"><div class="kl-baris__kiri">' + kiri + '</div>' + (kanan ? '<div class="pbg-3" style="margin:0">' + kanan + '</div>' : '') + '</div>'; }
  function btnS(id, teks, sebab, kelas) { return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + '" data-kl="' + esc(id) + '"' + (sebab ? ' disabled title="' + esc(sebab) + '"' : '') + '>' + esc(teks) + '</button>'; }

  /** Kad 👪 Keluarga (v14.64: subtab sendiri). */
  function kad(p) {
    try {
      if (!p || p.tamat || lat()) { return ''; }
      var k = K.keadaan(p), H = C.HARMONI, h = '<section class="card kl-kad"><h2 class="card__title" style="margin:0 0 4px">👪 Keluarga</h2>';
      if (k.dinasti && k.anakTokoh) { h += '<p class="note">⭐ Anak Tokoh hingga ' + k.dinasti.anakTokohHingga + ': kekuatan pemilihan cawangan dan bahagian +' + C.WARIS.tokohBonus + ', risiko tuduhan nepotisme.</p>'; }
      if (k.berkeluarga) {
        var hk = k.harmoni >= H.tinggi ? 'is-g' : k.harmoni < H.rendah ? 'is-r' : '';
        h += '<div class="kl-ring"><div><span>Keharmonian</span><b>' + k.harmoni + '</b><div class="prkl-bar tyt-bar kl-hbar ' + hk + '"><i style="width:' + k.harmoni + '%"></i></div></div>' +
          '<div><span>Belanja rumah tangga</span><b>RM ' + rmT(k.belanja.jumlah) + '</b><small>' + esc('sebulan · ' + ({ sederhana: 'Sederhana', selesa: 'Selesa', mewah: 'Mewah' })[k.gaya]) + '</small></div>' +
          '<div><span>Waris terkuat</span><b>' + (k.waris ? nm(K.getK(p).anak.filter(function (a) { return a.id === k.waris.id; })[0].nama.split(/\s+(bin|binti|a\/l|a\/p|anak)\s+/)[0]) : '—') + '</b><small>' + (k.waris ? 'Kesediaan ' + k.waris.skor : '') + '</small></div></div>';
        h += '<p class="note">' + (k.harmoni >= H.tinggi ? 'Keluarga harmoni: Stres pulih +' + H.pulih + ' sebulan.' : k.harmoni < H.rendah ? '⚠️ Keharmonian rendah: Stres +' + H.stresNaik + ' sebulan dan risiko skandal rumah tangga.' : 'Keharmonian turun jika AP habis pada akhir bulan atau Stres tinggi.') + '</p>';
      }
      var v = k.v77 || {};
      if (v.berita && v.berita.length) { h += v.berita.map(function (m) { return '<p class="note">' + esc(m) + '</p>'; }).join(''); }
      if (k.peristiwa) {
        var pe = k.peristiwa;
        h += '<div class="kl-ev"><b>📌 <span>' + esc(pe.tajuk) + '</span></b> <span class="kl-tag">' + esc('luput ' + pe.baki + ' bulan') + '</span>' +
          baris('<b>' + esc(pe.a.label) + '</b><small>' + kesanTeks(pe.a.kesan) + '</small>', btnS('peristiwa:a', 'Pilih', pe.semakA)) +
          baris('<b>' + esc(pe.b.label) + '</b><small>' + kesanTeks(pe.b.kesan) + '</small>', btnS('peristiwa:b', 'Pilih', pe.semakB)) + '</div>';
      }
      h += '<h3 class="kl-h">💍 Pasangan</h3>';
      if (k.pasangan) {
        var gp = k.pasangan.j === 'P' && W.MyPolitikGelaran && W.MyPolitikGelaran.gelaranPasangan ? (W.MyPolitikGelaran.gelaranPasangan(p) + ' ').replace(/^ $/, '') : '';
        h += baris('<b>' + nm(gp + k.pasangan.nama) + '</b> ' + (k.latar ? tag(k.latar.ikon + ' ' + k.latar.nama) : '') + '<small>' + esc(k.umurPasangan + ' tahun · berkahwin ' + k.pasangan.tahun) + '</small><small>' + latarTeks(k.latarKod) + '</small>', K.getK(p).pasangan && !K.getK(p).pasangan.namaDitukar ? btnS('namaPasangan', '✏️ Nama') : '');   // v14.89
        if (k.poligami) {
          var PG = C.POLIGAMI, g0 = k.poligami; h += '<details class="kl-poli"><summary><b>⚖️ Poligami (kebenaran Mahkamah Syariah)</b></summary><p class="note"><span>' + PG.ap + ' AP</span> · <span>' + rm(g0.tahap.myr) + '</span> · <span>Keharmonian ' + PG.harmoniMin + ' ke atas</span> · <span>Peluang diluluskan ' + g0.peluang + '%</span></p><p class="note"><span>Lulus: Keharmonian ' + PG.lulus.harmoni + ', Reputasi ' + g0.tahap.reputasi + ', Imej Awam −' + PG.lulus.imej + '.</span> <span>Ditolak: Keharmonian ' + PG.tolak.harmoni + ', Reputasi ' + PG.tolak.reputasi + ', Imej Awam −' + PG.tolak.imej + '.</span></p>' + (g0.sebab ? '<p class="note">🔒 <span>' + esc(g0.sebab) + '</span></p>' : '') + umurH(p) + '<div class="kl-calon">' +
            g0.calon.map(function (c, i) { var L = C.LATAR[c.latar]; return '<div><b>' + nm(c.nama) + '</b><br>' + tag(L.ikon + ' ' + L.nama) + '<small>' + esc(c.umur + ' tahun') + '</small>' + bezaH(p, c) + btnS('poligami:' + i, 'Mohon', g0.sebab || null) + '</div>'; }).join('') + '</div></details>';
        }
        h += baris('<b>🍽️ Makan malam berdua</b><small>' + kesanTeks({ ap: -C.MAKAN.ap, myr: -C.MAKAN.myr, harmoni: C.MAKAN.harmoni }) + ' · <span>sekali sebulan</span></small>', btnS('makan', 'Laksana', k.makan));
        var psg = K.getK(p).pasangan || {};
        var psgB = psg.sayap ? K.bakiTransisi(p, psg) : 0, psgKe = psgB && W.MyPolitikSayap && W.MyPolitikSayap.cadangan ? W.MyPolitikSayap.cadangan(psg.j, (p.tahun - psg.lahir) + psgB, p.parti) : null;   // v15.14
        h += baris('<b>🎽 Pasangan dalam parti</b><small>' + (psg.sayap ? '<span>' + esc(psg.sayap === 'utama' ? 'Dewan Induk ' + (p.parti || '') : K.labelSayap(psg.sayap, p.parti)) + '</span> · <span>' + esc(K.jawatanAhli(psg) || 'Ahli') + '</span>' + (psg.bekas ? ' · <span>' + esc('bekas ' + psg.bekas) + '</span>' : '') + (psgB ? ' · <span>' + esc('🔄 beralih ke ' + (psgKe === 'utama' ? 'Dewan Induk' : K.labelSayap(psgKe, p.parti)) + ' dalam ' + psgB + ' tahun') + '</span>' : '') : '<span>Pasangan boleh menyertai sayap parti (1 AP) dan naik jawatan sendiri pada tahun pemilihan.</span>') + '</small>', psg.sayap ? '' : btnS('psayap', 'Sertai sayap', v.semakPasanganSayap));
        if (v.yayasan) { h += baris('<b>🏛️ ' + nm(v.yayasan.nama) + '</b><small><span class="kl-u">Akar Umbi +' + C.YAYASAN.akar + ' setahun</span> · <span class="kl-r">Risiko isu dana yayasan jika Integriti di bawah ' + C.YAYASAN.integriti + '</span></small>', ''); }
        else if (k.kerajaan) { h += baris('<b>🏛️ Yayasan kebajikan pasangan</b><small>' + kesanTeks({ myr: -C.YAYASAN.myr }) + ' · <span class="kl-u">Akar Umbi +' + C.YAYASAN.akar + ' setahun</span> · <span>PM / TPM / MB sahaja</span></small>', btnS('yayasan', 'Tubuhkan', v.semakYayasan)); }
        h += baris('<b>📣 Ajak pasangan berkempen</b><small><span>musim pemilihan parti / kempen PRU</span> · <span class="kl-u">Kekuatan kempen +' + (k.latarKod === 'aktivis' ? C.LATAR.aktivis.kempen : C.KEMPEN_PASANGAN.mata) + '</span> · ' + kesanTeks({ harmoni: C.KEMPEN_PASANGAN.harmoni }) + '</small>', btnS('kempen', 'Laksana', k.kempenPasangan));
      } else {
        var s0 = k.kahwin;
        h += '<p class="note">Berkahwin: umur ' + C.KAHWIN.umurMin + ' hingga ' + C.KAHWIN.umurMaks + ', ' + C.KAHWIN.ap + ' AP, bermula ' + rm(C.MAJLIS.tertutup.myr) + '. Pilih seorang daripada tiga calon.</p>' + umurH(p) + '<div class="kl-calon">';
        k.calon.forEach(function (c, i) { var L = C.LATAR[c.latar]; h += '<div><b>' + nm(c.nama) + '</b><br>' + tag(L.ikon + ' ' + L.nama) + '<small><span>' + esc(c.umur + ' tahun') + '</span> · <span>' + ({ muda: 'Lebih muda', tua: 'Lebih tua', sebaya: 'Sebaya' })[c.jarak] + '</span></small>' + bezaH(p, c) + '<small>' + latarTeks(c.latar) + '</small>' + btnS('kahwin:' + i, '💍 Kahwin', s0.boleh ? null : s0.sebab, 'btn--gold') + ' ' + btnS('namaCalon:' + i, '✏️ Nama') + '</div>'; });   // v14.89
        h += '</div>';
        if (k.bekas.length) { h += '<p class="note"><span>Bekas pasangan:</span> ' + nm(k.bekas.map(function (b) { return b.nama; }).join(', ')) + '</p>'; }
      }
      if (W.NusaRumahTanggaUI) { h += W.NusaRumahTanggaUI.panel(p); }   // v16.97
      h += '<h3 class="kl-h">🧒 <span>Anak</span> (' + k.anak.length + ')</h3>';
      if (k.pasangan && K.notaGelaran) { var ngl = K.notaGelaran(p); if (ngl) { h += '<p class="note">' + esc(ngl) + '</p>'; } }   // v16.25
      if (k.anak.length) {
        k.anak.forEach(function (a) {
          var tg = tag(String(a.umur)) + (SIFAT[a.sifat] ? tag(SIFAT[a.sifat]) : '') + (a.kerjaya ? tag(KERJAYA[a.kerjaya]) : a.tahap && TAHAP[a.tahap] ? tag(TAHAP[a.tahap]) : '') + (a.pegawai ? tag('🎖️ Pegawai Khas') : '') + (a.wakil ? tag('🏛️ ADUN ' + a.wakil.kerusi) : '') + (a.calonPRU ? tag('🔁 Calon DUN ' + a.calonPRU.kerusi) : '') + (a.tadah ? tag('⚠️ Parti lawan') : '');
          var info = (a.sayap ? '<span>' + esc(a.jawatan) + '</span> · <span>' + esc(a.label) + '</span> · ' + (a.bekas ? '<span>' + esc('bekas ' + a.bekas) + '</span> · ' : '') + (a.bakiTransisi ? '<span>' + esc('🔄 beralih ke ' + (a.keSayap === 'utama' ? 'Dewan Induk' : K.labelSayap(a.keSayap, p.parti)) + ' dalam ' + a.bakiTransisi + ' tahun') + '</span> · ' : '') : (a.umur >= C.DAFTAR.umur ? '<span>belum masuk parti</span> · ' : '')) + '<span>Minat politik ' + a.minat + '</span> · <span>Pendidikan ' + (a.didik || 0) + '</span> · <span>Laluan Peniaga ' + ((a.laluan || {}).perniagaan || 0) + '</span> · <span>Laluan Aktivis ' + ((a.laluan || {}).masyarakat || 0) + '</span> · <span>Kesediaan waris ' + a.kesediaan + '</span>';
          var b = (!a.sayap && a.bolehDaftarUmur ? btn('daftar:' + a.id, 'Daftar parti', a.daftar, 'btn--gold') : '') +
            (a.umur >= C.PEGAWAI.umur ? (a.pegawai ? ' ' + btnS('berhenti:' + a.id, 'Tamatkan Pegawai Khas') : ' ' + btnS('pegawai:' + a.id, 'Lantik Pegawai Khas', a.semakPegawai)) : '') +
            (a.sayap && a.sayap !== 'utama' && a.aras < 5 ? ' ' + (a.sokong ? tag('✓ Disokong') : btnS('sokong:' + a.id, 'Sokong kempen', a.semakSokong)) : '') +
            (a.umur >= C.SERAH.umur && !a.wakil && !a.calonPRU && v.wakil ? ' ' + btnS('serah:' + a.id, '🔁 Serah kerusi', a.semakSerah) + (a.tahapSerah !== 'A' ? ' <small class="neg">' + esc(a.tahapSerah === 'C' ? '⚠️ Tiada asas parti: Reputasi ' + C.SERAH.tahap.C.rep + ', peluang dipilih ' + Math.round(C.SERAH.tahap.C.pilih * 100) + '%' : '⚠️ Asas parti rendah: Reputasi ' + C.SERAH.tahap.B.rep + ', peluang dipilih ' + Math.round(C.SERAH.tahap.B.pilih * 100) + '%') + '</small>' : '') : '') +   // v15.12
            (!a.kahwin && a.umur >= C.MENANTU.umur ? ' ' + btnS('jodoh:' + a.id, '💒 Jodohkan', a.semakJodoh) : '') +
            (a.sifat === 'influencer' && a.umur >= C.DIGITAL.umur && !a.semakDigital ? ' ' + btnS('digital:' + a.id, '📱 Kempen digital', null) : '') +
            (a.umur < K.NAMA.umurAnak ? ' ' + btnS('namaAnak:' + a.id, '✏️ Nama') : '');   // v14.89
          var mn = a.menantu ? '<small>💍 <span>Menantu:</span> ' + nm(a.menantu.nama) + ' · <span>' + esc(K.LABEL_MENANTU[a.menantu.jenis] || '') + '</span>' + (a.menantu.besan ? ' · <span>Besan:</span> ' + nm(a.menantu.besan) + ' (' + esc(a.menantu.jawatanBesan) + ')' + (a.menantu.jatuh ? ' · <span class="kl-r">terpalit skandal</span>' : '') : '') + '</small>' : '';
          var cc = a.cucu && a.cucu.length ? '<small>👶 <span>Cucu:</span> ' + a.cucu.map(function (c) { return nm(c.nama.split(/\s+(bin|binti|a\/l|a\/p|anak)\s+/)[0]) + ' (' + c.umur + ')'; }).join(', ') + '</small>' : '';
          h += baris('<b>' + (a.j === 'L' ? '👦 ' : '👧 ') + nm(a.nama) + '</b> ' + tg + '<small>' + info + '</small>' + mn + cc + bar(a.minat), b);
        });
        h += '<div class="kl-ev"><b>👨‍👩‍👧 Masa bersama anak</b> <small>' + kesanTeks({ ap: -C.MASA.ap, harmoni: C.MASA.harmoni }) + ' · <span>sekali sebulan untuk semua anak</span></small><div class="kl-calon kl-fokus">' +
          FOKUS.map(function (f) { return '<button type="button" class="btn btn--sm' + (f[0] === k.masaFokus ? ' btn--gold' : '') + '" data-kl="masa:' + f[0] + '"' + (k.masa ? ' disabled title="' + esc(k.masa) + '"' : '') + '><b>' + esc(f[1]) + '</b><small>' + esc(f[2]) + '</small><small>' + esc(f[3]) + '</small><small><b>Anak terkesan sekarang: ' + K.bilTerkesan(p, f[0]) + '</b></small></button>'; }).join('') + '</div>' +
          '<p class="note" style="margin:6px 0 0">Semua pilihan menaikkan Keharmonian keluarga. Minat politik dan Pendidikan juga menaikkan Kesediaan waris untuk Teruskan Dinasti.</p></div>';
        h += '<small class="note">🎓 Pegawai Khas (anak ' + C.PEGAWAI.umur + '+, jawatan kerajaan atau Ketua Bahagian ke atas): AP +' + C.PEGAWAI.ap + ' sebulan, gaji RM ' + rmT(C.PEGAWAI.gaji) + ', risiko nepotisme ' + Math.round(C.PEGAWAI.nepotisme * 100) + '% sebulan. 🎽 Sokong kempen anak (' + C.SOKONG.ap + ' AP, RM ' + rmT(C.SOKONG.myr) + '): peluang naik jawatan sayap +' + Math.round(C.SOKONG.peluang * 100) + '% pada pemilihan seterusnya (' + K.pemilihanSeterusnya(p) + '), risiko nepotisme lebih tinggi.</small>';
        h += '<small class="note">🔁 Serah kerusi (anda Ahli Parlimen / ADUN; anak 21+): anak dicadangkan sebagai calon DUN pada PRU akan datang. Kritikan "politik dinasti": AJK Sayap Bahagian ke atas Reputasi ' + tanda(C.SERAH.tahap.A.rep) + ', ahli sayap ' + tanda(C.SERAH.tahap.B.rep) + ', ahli biasa ' + tanda(C.SERAH.tahap.C.rep) + ' (peluang dipilih ' + Math.round(C.SERAH.tahap.C.pilih * 100) + '%). 💒 Jodohkan (anak ' + C.MENANTU.umur + '+): ' + C.MENANTU.ap + ' AP, RM ' + rmT(C.MENANTU.myr) + '.</small>';
      } else if (k.pasangan) { h += '<p class="note">Belum ada anak. Peluang dapat anak setiap Januari.</p>'; }
      h += '<h3 class="kl-h">🧓 Ibu bapa &amp; adik-beradik</h3>';
      /* v15.11: ibu bapa bernama + tindakan; adik-beradik: hubungan, umur, tindakan ikut kerjaya */
      var SDc = v.SD || {};
      (v.ibubapa || []).forEach(function (o) { h += '<div class="kv"><span>' + (o.kod === 'ayah' ? '👴 ' : '👵 ') + '<span>' + esc(o.label) + '</span>' + (o.nama ? ' · <b>' + (o.hidup ? '' : '<span>' + esc(o.gelar || 'Allahyarham') + (o.j === 'P' || o.kod === 'ibu' ? (o.gelar === 'mendiang' ? '' : 'ah') : '') + '</span> ') + nm(o.nama) + '</b>' : '') + '</span><b>' + (o.hidup ? '<span>' + esc(o.umur + ' tahun') + '</span>' + (o.kerjaya ? ' · ' + (o.bekas ? '<span>Bekas</span> ' : '') + '<span>' + esc(o.kerjaya) + '</span>' : '') : '<span>' + esc(o.wafat ? 'wafat ' + o.wafat : 'telah wafat') + '</span>') + '</b></div>'; });
      if ((v.ibubapa || []).some(function (o) { return o.hidup; })) {
        h += '<div class="kl-ev"><div class="kl-calon">' + btnS('ortu:ziarah', '🏡 Ziarah ibu bapa · ' + SDc.ziarah.ap + ' AP', v.semakZiarah) + btnS('ortu:restu', '🤲 Minta restu sebelum PRU · ' + SDc.restu.ap + ' AP', v.semakRestu) + '</div>' +
          '<small><span>Ziarah (sekali sebulan): Keharmonian +' + SDc.ziarah.harmoni + ', Stres ' + SDc.ziarah.stres + '</span> · <span>Restu (musim kempen PRU): sokongan pengundi +' + SDc.restu.vs + '%, Akar Umbi +' + SDc.restu.akar + '</span></small></div>';
      }
      var KPU = W.NusaKeluargaPolitikUI, polK = KPU ? KPU.keadaan(p) : null; if (KPU) { h += KPU.kadOrtu(p); } if (W.NusaSaudaraUI) { ['ayah', 'ibu'].forEach(function (z) { var bt = W.NusaSaudaraUI.butiran(p, z); if (bt) { h += '<div class="kl-ev"><b>' + (z === 'ayah' ? 'Ayah' : 'Ibu') + '</b>' + bt + '</div>'; } }); }   // v16.59 (baris 193)
      var AKSI_SD = { penjawat: [['maklumat', '📂 Minta maklumat dalaman']], politik: [['kempen', '🤝 Kempen bersama'], ['sokong', '📣 Sokong pencalonan dia']], guru: [['tuisyen', '📚 Program tuisyen kampung']], kontraktor: [['jarak', '🚫 Isytihar jarak']] };
      var KET_SD = { penjawat: 'Maklumat dalaman: IP +' + NusaIP(SDc.maklumat.ip) + ', Integriti ' + SDc.maklumat.integriti + ', ' + Math.round(SDc.maklumat.bocor * 100) + '% bocor (Imej Awam −' + SDc.maklumat.imej + ', hubungan ' + SDc.maklumat.hub + ').',
        politik: 'Kempen bersama: sokongan kempen +' + SDc.kempen.vs + '. Sokong pencalonan: ' + Math.round(SDc.sokong.peluang * 100) + '% naik jawatan, risiko nepotisme. Hubungan di bawah ' + SDc.kritik.hub + ': boleh menjadi pengkritik.',
        guru: 'Tuisyen (sekali setahun): Akar Umbi +' + SDc.tuisyen.akar + ', Sokongan Belia +' + SDc.tuisyen.belia + '. Guru: sokongan awal kempen PRU +1 (maksimum ' + C.SAUDARA.guruMaks + ').',
        kontraktor: 'Isytihar jarak: Integriti +' + SDc.jarak.integriti + ', tiada lagi permintaan projek kerajaan, hubungan ' + SDc.jarak.hub + '.' };
      (v.saudara || []).forEach(function (x) {
        var kap = x.kerjaya === 'politik' && x.aras && !(polK && polK.saudara[x.id]) ? ' (' + x.aras + ')' : '', ak = (AKSI_SD[x.kerjaya] || []).filter(function (a) { return !(a[0] === 'jarak' && x.jarak); });
        h += '<div class="kl-ev kl-sd"><b><span>' + esc(x.label) + '</span> · ' + nm(x.nama) + '</b> <small><span>' + esc(x.umur + ' tahun') + '</span> · <span>' + esc(KJ_SAUDARA[x.kerjaya] || '') + '</span>' + (kap ? ' <span>' + esc(kap) + '</span>' : '') +
          (x.pengkritik ? ' · <span class="neg">pengkritik anda</span>' : x.jarak ? ' · <span>jarak diisytiharkan</span>' : '') + ' · <span>' + esc('hubungan ' + x.hub) + '</span></small>' + bar(x.hub) + (polK && polK.saudara[x.id] ? KPU.baris(polK.saudara[x.id]) : '') + (W.NusaSaudaraUI ? W.NusaSaudaraUI.butiran(p, x.id) : '') +
          '<div class="kl-calon">' + btnS('sd:' + x.id + ':jumpa', '☕ Jumpa · ' + SDc.jumpa.ap + ' AP', x.semak.jumpa) + ak.map(function (a) { var C0 = SDc[a[0]] || {}; return btnS('sd:' + x.id + ':' + a[0], a[1] + (C0.ap ? ' · ' + C0.ap + ' AP' : '') + (C0.myr ? ' · RM ' + rmT(C0.myr) : ''), x.semak[a[0]]); }).join('') + '</div>' +
          (KET_SD[x.kerjaya] ? '<small>' + esc(KET_SD[x.kerjaya]) + '</small>' : '') + '</div>';
      });
      if (W.NusaSaudaraUI) { h += W.NusaSaudaraUI.arwah(p); }
      if ((v.saudara || []).length) {
        h += '<div class="kl-ev"><b>🎉 <span>Rumah terbuka ' + esc(v.perayaan || 'Hari Raya') + '</span></b> <small><span>' + SDc.terbuka.ap + ' AP · RM ' + rmT(SDc.terbuka.myr) + ' · sekali setahun</span></small><div class="kl-calon">' + btnS('ortu:terbuka', '🎉 Adakan rumah terbuka', v.semakTerbuka) + '</div>' +
          '<small><span>Semua hubungan adik-beradik +' + SDc.terbuka.hub + '</span> · <span>Akar Umbi +' + SDc.terbuka.akar + '</span> · <span>Keharmonian +' + SDc.terbuka.harmoni + '</span></small></div>';
        h += '<p class="note">☕ Jumpa (sekali sebulan setiap seorang): hubungan +' + SDc.jumpa.hub + ', Keharmonian +' + SDc.jumpa.harmoni + '. Hubungan −' + SDc.turun.n + ' sebulan jika tidak berjumpa ' + SDc.turun.bulan + ' bulan. Pertikaian harta pusaka jika hubungan di bawah ' + SDc.pusaka.hub + ' apabila ibu bapa meninggal.</p>';
      }
      h += '<h3 class="kl-h">🏦 Harta &amp; amanah</h3>';
      h += baris('<b>🏠 ' + esc(v.rumah ? (v.rumah.jenis === 'banglo' ? 'Banglo' : 'Rumah teres') + ' (' + v.rumah.tahun + ')' : 'Belum memiliki rumah') + '</b><small><span>Teres RM ' + rmT(C.RUMAH.teres.myr) + ': belanja −' + Math.round((1 - C.RUMAH.teres.belanja) * 100) + '%</span> · <span>Banglo RM ' + rmT(C.RUMAH.banglo.myr) + ': belanja −' + Math.round((1 - C.RUMAH.banglo.belanja) * 100) + '%, Keharmonian +' + C.RUMAH.banglo.harmoni + ' sebulan</span></small>',
        (v.rumah ? '' : btnS('rumah:teres', 'Teres', v.semakRumah && v.semakRumah.teres) + ' ') + btnS('rumah:banglo', 'Banglo', v.semakRumah && v.semakRumah.banglo));
      h += baris('<b>📋 Isytihar harta keluarga</b><small><span class="kl-u">Integriti +' + C.ISYTIHAR.integriti + '</span> · <span>sekali setiap ' + C.ISYTIHAR.tahun + ' tahun</span></small>', btnS('isytihar', 'Isytihar', v.semakIsytihar));
      h += baris('<b>🔐 Amanah keluarga: RM ' + rmT(v.amanah) + '</b><small><span>Waris menerima 100% amanah (dana peribadi hanya ' + Math.round(C.WARIS.danaKadar * 100) + '%). Boleh dikeluarkan sekali setahun dengan penalti ' + Math.round(C.AMANAH_KELUAR.penalti * 100) + '%.</span></small>', C.AMANAH.map(function (n) { return btnS('amanah:' + n, '+RM ' + rmT(n), null); }).join(' '));
      h += '<div class="kl-am"><label for="kl-am">Jumlah lain (RM)</label><input id="kl-am" type="number" inputmode="numeric" min="' + C.AMANAH_MIN + '" step="1" placeholder="25000" data-kl-am>' + btnS('amanah:isi', 'Simpan', null) + (v.amanah ? btnS('keluar:isi', '🔓 Keluarkan', v.semakKeluar) + btnS('keluar:' + v.amanah, 'Keluarkan semua', v.semakKeluar) : '') + (v.semakKeluar && v.amanah ? '<small class="note">' + esc('Pengeluaran: ' + v.semakKeluar) + '</small>' : '') + '</div>';   // v17.08 (baris 374)
      if (k.berkeluarga) {
        var be = k.belanja, B = C.BELANJA;
        h += '<h3 class="kl-h">🏠 Rumah tangga</h3>' + be.butiran.map(function (x) { return '<div class="kv"><span>' + esc(x.nama) + (x.bil ? ' (' + x.bil + ')' : '') + '</span><b>RM ' + rmT(x.jumlah) + '</b></div>'; }).join('') +
          (be.pegawai ? '<div class="kv"><span>Gaji Pegawai Khas</span><b>RM ' + rmT(be.pegawai) + '</b></div>' : '') +
          '<div class="kv"><span>Jumlah sebulan</span><b>RM ' + rmT(be.jumlah) + '</b></div><div class="kl-calon kl-gaya">' +
          GAYA.map(function (g) { var ef = g[0] === 'sederhana' ? '<span>tiada kesan tambahan</span>' : '<span class="kl-u">Keharmonian +' + B.harmoniGaya[g[0]] + ' sebulan</span>' + (g[0] === 'mewah' ? ' · <span class="kl-r">Reputasi −1 setiap 3 bulan</span> · <span class="kl-r">Risiko SPRM +1 sebulan semasa berjawatan kerajaan</span>' : '');
            return '<button type="button" class="btn btn--sm' + (g[0] === k.gaya ? ' btn--gold' : '') + '" data-kl="gaya:' + g[0] + '"><b>' + esc(g[1] + ' × ' + B.gaya[g[0]]) + '</b><small>' + ef + '</small></button>'; }).join('') + '</div>' +
          '<p class="note">Belanja dipotong setiap bulan dan dipaparkan dalam Penyata Pendapatan.</p>';
      }
      var ST = W.MyPolitikStres, cu = ST && ST.semakCuti ? ST.semakCuti(p) : null;
      if (cu) { h += baris('<b>🏝️ Percutian keluarga</b><small>' + kesanTeks({ ap: -ST.CONFIG.PERCUTIAN.ap, myr: -cu.kos, stres: ST.CONFIG.PERCUTIAN.stress, harmoni: k.berkeluarga ? H.cuti : 0 }) + ' · <span>sekali setahun</span></small>', '<button type="button" class="btn btn--sm" data-act="percutian"' + (cu.boleh ? '' : ' disabled title="' + esc(cu.sebab) + '"') + '>Laksana</button>'); }
      if (k.berkeluarga) { var W0 = C.WAWANCARA; h += baris('<b>📺 Wawancara keluarga</b><small>' + kesanTeks({ ap: -W0.ap }) + ' · <span>Keharmonian ' + W0.tinggi + '+: Reputasi +' + W0.repT + '</span> · <span class="kl-r">bawah ' + W0.rendah + ': risiko gosip</span> · <span>sekali setiap ' + W0.bulan + ' bulan</span></small>', btnS('wawancara', 'Laksana', v.semakWawancara)); }
      var IB = W.MyPolitikIbadah, ib = IB ? IB.keadaan(p) : null;   // v17.29 (baris 250, 426)
      if (ib && ib.islam) {
        var IU = IB.CONFIG.UMRAH, IH = IB.CONFIG.HAJI;
        h += baris('<b>🕋 Umrah</b><small>' + kesanTeks({ ap: -IU.ap, myr: -ib.kos.umrah, stres: IU.stres }) + ' · <span>sekali setahun</span></small>', btnS('ibadah:umrah', 'Laksana', ib.umrah || null));
        h += ib.sudahHaji ? baris('<b>🕋 Haji</b><small><span>Ditunaikan pada ' + ib.sudahHaji + '</span></small>', btnS('ibadah:togol', ib.sorok ? 'Papar gelaran' : 'Sembunyi gelaran')) :
          baris('<b>🕋 Haji</b><small>' + (ib.sudahDaftar ? kesanTeks({ ap: -IH.ap, myr: -ib.kos.haji, stres: IH.stres }) + ' · <span>Gelaran ' + ib.gelaran + '</span>' : kesanTeks({ myr: -ib.kos.daftar }) + ' · <span>Giliran ' + IB.CONFIG.DAFTAR.giliran + ' bulan selepas mendaftar</span>') + '</small>', ib.sudahDaftar ? btnS('ibadah:haji', 'Tunaikan', ib.haji || null) : btnS('ibadah:daftar', 'Daftar', ib.daftar || null));
      }
      if (cu && v.wakil) { h += '<p class="note">⚠️ Wakil rakyat yang bercuti berisiko ' + Math.round(C.BANJIR.peluang * 100) + '% dikritik kerana bercuti ketika banjir (Reputasi ' + C.BANJIR.rep + ').</p>'; }
      return h + '</section>';
    } catch (e) { return ''; }
  }

  /** Kad 🌳 Pokok Dinasti (hanya selepas generasi kedua bermula). */
  function pokok(p) {
    try {
      var dn = p && p.dinasti; if (!dn || !dn.generasi || !dn.generasi.length) { return ''; }
      var k = K.keadaan(p), n = dn.generasi.length + 1;
      var h = '<section class="card kl-pokok"><h2 class="card__title" style="margin:0 0 4px">🌳 Pokok Dinasti</h2><p class="note">' + esc(dn.nama) + ' · ' + esc(p.parti || '') + ' · ' + n + ' generasi · Skor Dinasti ' + k.skor + '</p><div class="kl-tree">';
      dn.generasi.forEach(function (g) {
        h += '<div class="kl-gen"><b><span>Generasi ' + g.gen + ':</span> ' + nm(g.nama) + '</b><small>' + g.dari + '–' + g.hingga + ' · Jawatan tertinggi: ' + esc(g.jawatan) + (g.kerajaan ? ', ' + esc(g.kerajaan) : '') + ' · ' + g.menang + ' kali menang pilihan raya · ' + esc(g.sebab) + ' · Skor ' + g.skor + '</small></div>';
      });
      h += '<div class="kl-gen is-on"><b><span>Generasi ' + n + ':</span> ' + nm(p.nama) + '</b> <span class="badge-office">Anda</span><small>' + (dn.tahunMula || p.tahun) + ' · ' + esc(p.jawatan || 'Ahli Biasa') + (k.anakTokoh ? ' · ⭐ Anak Tokoh' : '') + '</small></div>';
      return h + '</div></section>';
    } catch (e) { return ''; }
  }

  var pilihan = 0, simpanAset = '';
  /** Bahagian 🏛️ Teruskan Dinasti pada skrin Legasi. */
  function legasi(p) {
    try {
      if (!p || !p.tamat || lat()) { return ''; }
      var c = K.calonWaris(p); if (!c.length) { return ''; }
      if (pilihan >= c.length) { pilihan = 0; }
      var h = '<h2 class="legasi__sub">🏛️ Teruskan Dinasti</h2><p class="note">Pilih waris untuk meneruskan perjuangan keluarga.' + (c[0].jana ? ' Tiada anak berumur ' + C.WARIS.umur + ' tahun ke atas dalam rekod: dua calon waris dijana.' : '') + '</p><div class="kl-waris">';
      c.forEach(function (w, i) {
        var info = (w.kesediaan != null ? 'Kesediaan ' + w.kesediaan + ' · ' : '') + 'Minat ' + w.minat + ' · ' + (w.jawatan ? (w.sayap && w.sayap !== 'utama' ? 'jawatan sayap dikekalkan (' : 'jawatan dikekalkan (') + esc(w.jawatan) + ')' : w.sayap ? 'bermula sebagai ahli' : 'belum masuk parti: bermula sebagai ahli biasa') + ' · ⭐ Anak Tokoh';
        var kk = (w.wakil ? '<span class="badge">🏛️ ADUN ' + esc(w.wakil) + '</span> ' : '') + (w.lantik ? '<span class="badge">' + esc(w.lantik.nama) + '</span>' : '');   // v16.39 (baris 136)
        h += '<label class="sl-pil' + (i === pilihan ? ' is-on' : '') + '" data-kl="waris:' + i + '" style="display:block;cursor:pointer"><b>' + (w.j === 'L' ? '👦 ' : '👧 ') + nm(w.nama) + '</b> <span class="badge">umur ' + w.umur + '</span>' + (w.hubungan !== 'anak' ? ' <span class="badge">Anak saudara</span>' : '') + (kk ? '<div style="margin:4px 0"><small>Jawatan dikekalkan</small> ' + kk + '</div>' : '') + '<small>' + info + '</small></label>';
      });
      var W0 = C.WARIS, rep = Math.round(W0.reputasiAsas + W0.reputasiKadar * (Number(p.reputasi) || 0)), ps = K.pusaka(p), dana = ps.dana; rep = Math.max(0, rep + ps.skandal); if (!ps.aset.some(function (z) { return z.id === simpanAset; })) { simpanAset = ''; }
      h += '</div><div class="legasi__jadual"><div class="kv"><span>Parti dan bahagian</span><b>' + esc(p.parti || '') + ' · ' + esc(p.bahagian || '') + '</b></div><div class="kv"><span>Reputasi</span><b>' + rep + '% (' + W0.reputasiAsas + ' + ' + Math.round(W0.reputasiKadar * 100) + '%)</b></div>' + (ps.skandal ? '<div class="kv"><span>Skandal rasuah keluarga</span><b class="neg">Reputasi ' + ps.skandal + ' selama ' + W0.skandal.tahun + ' tahun</b></div>' : '') + (ps.ip ? '<div class="kv"><span>Kenalan keluarga</span><b>+' + ps.ip + ' IP</b></div>' : '') + (ps.rumah ? '<div class="kv"><span>Rumah keluarga</span><b>Diwarisi</b></div>' : '') + (ps.yayasan ? '<div class="kv"><span>Yayasan keluarga</span><b>Diwarisi</b></div>' : '') + '<div class="kv"><span>Dana peribadi (pusaka ' + Math.round(W0.danaKadar * 100) + '%)</span><b>' + rm(dana) + '</b></div><div class="kv"><span>Jawatan</span><b>Jawatan yang waris pegang sendiri</b></div><div class="kv"><span>⭐ Anak Tokoh (' + W0.tokohTahun + ' tahun)</span><b>Pemilihan cawangan dan bahagian +' + W0.tokohBonus + '; risiko tuduhan nepotisme</b></div></div>';
      var pw = K.prkWaris(p, c[pilihan]); if (pw) { h += '<h3 class="kl-h">🕊️ <span>Kerusi kosong: PRK dalam 2 bulan</span></h3><p class="note">Waris perlu memenangi PRK untuk mendapat kerusi ini. Jika kalah, waris bermula tanpa kerusi.</p><div class="legasi__jadual kl-prkw"><div class="kv"><span>Kerusi</span><b data-i18n-skip>' + esc(pw.nama) + '</b></div><div class="kv"><span>Restu parti kepada keluarga</span><b data-i18n-skip>' + pw.restu + '%</b></div>' + (pw.simpati ? '<div class="kv"><span>Simpati pengundi</span><b data-i18n-skip>+' + pw.simpati + '</b></div>' : '') + '</div>'; }   // v16.85
      if (ps.aset.length) { h += '<h3 class="kl-h">🏠 <span>Aset keluarga</span></h3>' + [{ id: '', ikon: '💰', nama: 'Jual semua', nota: 'Terima ' + rm(ps.tunaiAset) }].concat(ps.aset.map(function (z) { return { id: z.id, ikon: z.ikon, nama: z.nama, nota: 'Simpan aset ini sahaja' }; })).map(function (z) { return '<button type="button" class="sl-pil' + (z.id === simpanAset ? ' is-on' : '') + '" data-kl="pusaka:' + z.id + '" aria-pressed="' + (z.id === simpanAset) + '" style="display:block;width:100%;text-align:left;cursor:pointer;font:inherit;color:inherit"><b>' + z.ikon + ' <span>' + esc(z.nama) + '</span></b><br><small>' + esc(z.nota) + '</small></button>'; }).join(''); }
      h += '<div class="legasi__butang">' + '<button type="button" class="btn btn--sm btn--gold" data-kl="teruskan"><span>🏛️ Teruskan sebagai</span> ' + nm(c[pilihan].nama) + '</button>' + '</div>';
      return '<div class="kl-legasi">' + h + '</div>';
    } catch (e) { return ''; }
  }
  function pasangLegasi(l, p) {
    var html = legasi(p); if (!html || !l) { return; }
    var lama = l.querySelector('.kl-legasi'); if (lama) { lama.outerHTML = html; return; }
    var b = l.querySelector('.legasi__butang'); if (b) { b.insertAdjacentHTML('beforebegin', html); } else { l.insertAdjacentHTML('beforeend', html); }
  }

  /** v14.89 (baris 80): modal input nama (Simpan / 🎲 Rawak). Pulang nama atau null. */
  async function mintaNama(tajuk, label, awal, rawak, had) {
    var md = UI().modal; if (!md) { return null; }
    var nilai = awal || '';
    for (var i = 0; i < 12; i++) {
      var isi = '<label class="kl-nama"><span>' + esc(label) + '</span><input type="text" id="kl-nama-input" maxlength="' + (had || 40) + '" autocomplete="off" data-i18n-skip value="' + esc(nilai) + '"></label>' +
        '<ul class="acara__pil"><li><button type="button" class="acara__opsi" data-pilih="simpan"><b>💾 Simpan</b></button></li>' + (rawak ? '<li><button type="button" class="acara__opsi" data-pilih="rawak"><b>🎲 Rawak</b></button></li>' : '') + '</ul>';
      var pend = function (ev) { if (ev.target && ev.target.id === 'kl-nama-input') { nilai = ev.target.value; } };
      W.document.addEventListener('input', pend);
      var v = await md({ tajuk: tajuk, isi: isi, butang: [] });
      W.document.removeEventListener('input', pend);
      if (v === 'rawak') { nilai = rawak(); continue; }
      return v === 'simpan' ? nilai : null;
    }
    return null;
  }
  /** v16.57 (baris 188): kumpulan umur calon. */
  function umurH(p) { var g = K.kumpUmur(p); return '<p class="note" style="margin:8px 0 4px"><b>Umur calon</b></p><div class="kl-umur" role="group">' + [['', 'Semua']].concat(K.KUMP_UMUR.map(function (z) { return [z, z + '-an']; })).map(function (z) { return '<button type="button" class="btn btn--sm ' + (g === z[0] ? 'btn--primary' : 'btn--ghost') + '" data-kl="umur:' + z[0] + '" aria-pressed="' + (g === z[0]) + '">' + z[1] + '</button>'; }).join('') + '</div><p class="note" style="margin:8px 0 4px"><b>Asal calon</b></p><div class="kl-umur" role="group">' + [['', 'Tempatan'], ['barat', 'Barat']].map(function (z) { var on = K.calonAsal(p) === z[0]; return '<button type="button" class="btn btn--sm ' + (on ? 'btn--primary' : 'btn--ghost') + '" data-kl="asal:' + z[0] + '" aria-pressed="' + on + '">' + z[1] + '</button>'; }).join('') + '</div>' + (K.calonAsal(p) === 'barat' && K.agama(p) === 'islam' ? '<p class="note">Pasangan memeluk Islam sebelum akad nikah.</p>' : ''); }
  function bezaH(p, c) { var n = K.imejBeza(p, c); return n ? '<small class="neg">Beza umur lebih 20 tahun: Imej Awam −' + n + '</small>' : ''; }
  /** v16.58 (baris 193): pilih skala majlis, kemudian persandingan 3D. */
  async function majlisUI(i) {
    var p = S.loadPlayer(), c = K.calonPasangan(p)[i], M = C.MAJLIS, md = UI().modal, sk = 'akad'; if (!c) { return; }
    if (md) {
      sk = await md({ tajuk: '💍 Majlis perkahwinan', isi: '<p><span>Bakal pasangan</span>: <b data-i18n-skip>' + esc(c.nama) + '</b></p><ul class="acara__pil">' + Object.keys(M).map(function (z) {
        var m = M[z], kos = S.kosSebenar(p, m.myr), kr = (Number(p.myr) || 0) < kos; return '<li><button type="button" class="acara__opsi" data-pilih="' + z + '"' + (kr ? ' disabled' : '') + '><b>' + m.ikon + ' <span>' + m.nama + '</span></b><small><span>' + rm(kos) + '</span>' + (m.senyap ? ' · <span>Keluarga terdekat sahaja, tiada hebahan</span>' : '') + (m.akar ? ' · <span>Akar umbi +' + m.akar + '</span>' : '') + (m.reputasi ? ' · <span>Reputasi +' + m.reputasi + '</span> · <span>Risiko dikritik ' + Math.round(m.kritik * 100) + '%</span>' : '') + (kr ? ' · <span>Dana tidak mencukupi.</span>' : '') + '</small></button></li>'; }).join('') + '</ul>', butang: [{ label: 'Kembali', nilai: null }] });
      if (!M[sk]) { return; }
    }
    var r = K.kahwin({ pilih: i, skala: sk }); if (r.ok && sk !== 'tertutup' && W.NusaKahwin3D) { if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } await W.NusaKahwin3D.main({ pasangan: r.pasangan, skala: sk }); } lapor(r);
  }
  /** v16.58 (baris 193): notis kelahiran: nama, kemudian cuti atau terus bekerja. */
  async function kelahiran() {
    var p = S.loadPlayer(), a = K.lahirBaru(p), md = UI().modal, L = C.LAHIR; if (!a || !md) { return; }
    var k = K.getK(p), awal = K.namaPertamaAnak(p, k, a), nilai = awal, cad = [awal]; for (var i = 0; i < 12 && cad.length < 4; i++) { var z = K.namaRawak(a.j, true); if (cad.indexOf(z) < 0) { cad.push(z); } }
    for (var u = 0; u < 20; u++) {
      var tukar = function (ev) { if (ev.target && ev.target.id === 'kl-lahir') { nilai = ev.target.value; } }, cip = function (ev) { var b = ev.target.closest ? ev.target.closest('[data-kl-cad]') : null, x = W.document.getElementById('kl-lahir'); if (b && x) { nilai = b.getAttribute('data-kl-cad'); x.value = nilai; } };
      W.document.addEventListener('input', tukar); W.document.addEventListener('click', cip);
      var v = await md({ tajuk: a.j === 'L' ? '👶 Anak lelaki anda lahir' : '👶 Anak perempuan anda lahir', isi: '<p>Tahniah! Ibu dan bayi sihat.</p><label class="kl-nama"><span>Nama pertama anak</span><input type="text" id="kl-lahir" maxlength="25" autocomplete="off" data-i18n-skip value="' + esc(nilai) + '"></label><div class="kl-umur" data-i18n-skip>' + cad.map(function (n) { return '<button type="button" class="btn btn--sm btn--ghost" data-kl-cad="' + esc(n) + '">' + esc(n) + '</button>'; }).join('') + '</div><p class="note" style="margin-top:12px"><b>Cuti bersama bayi?</b></p><ul class="acara__pil"><li><button type="button" class="acara__opsi" data-pilih="cuti"' + ((Number(p.ap) || 0) < L.ap ? ' disabled' : '') + '><b>🏠 <span>Cuti beberapa hari</span></b><small><span>' + L.ap + ' AP</span> · <span>Keharmonian +' + L.cuti + '</span></small></button></li><li><button type="button" class="acara__opsi" data-pilih="kerja"><b>💼 <span>Terus bekerja</span></b><small><span>Keharmonian −' + Math.abs(L.kerja) + '</span></small></button></li></ul><p class="note">Nama masih boleh ditukar sebelum umur 12 tahun.</p>', butang: [] });
      W.document.removeEventListener('input', tukar); W.document.removeEventListener('click', cip);
      if (nilai.trim() && nilai.trim() !== awal) { var n = K.namakanAnak(a.id, nilai); if (!n.ok) { UI().toast(n.ralat, 'ralat'); if (v) { continue; } } else { awal = nilai.trim(); } }
      var r = K.jawabLahir(v === 'cuti' ? true : v === 'kerja' ? false : null); if (r.ok && r.mesej) { UI().toast(r.mesej, 'ok'); } if (UI().render) { UI().render(); } return;
    }
  }
  async function namaUI(a) {
    var p = S.loadPlayer(), k = K.getK(p), n, r;
    if (a.indexOf('namaPasangan:') === 0) { var iW = Number(a.slice(13)), wI = K.isteri(k)[iW]; if (!wI) { return; } n = await mintaNama('✏️ Nama isteri', 'Nama penuh pasangan (sekali sahaja)', wI.nama, function () { return K.namaRawak(wI.j, false); }); if (n !== null) { lapor(K.tukarNamaPasangan(n, iW)); } return; }   // v17.29 (baris 407)
    if (a === 'namaPasangan') { n = await mintaNama('✏️ Nama pasangan', 'Nama penuh pasangan (sekali sahaja)', k.pasangan.nama, function () { return K.namaRawak(k.pasangan.j, false); }); if (n !== null) { lapor(K.tukarNamaPasangan(n)); } return; }
    if (a.indexOf('namaCalon:') === 0) { var i = Number(a.slice(10)), c = K.calonPasangan(p)[i]; n = await mintaNama('✏️ Nama calon pasangan', 'Nama penuh pasangan', c.nama, function () { return K.namaRawak(c.j, false); }); if (n !== null) { lapor(K.namaCalon(i, n)); } return; }
    if (a.indexOf('namaAnak:') === 0) { var id = a.slice(9), an = k.anak.filter(function (z) { return z.id === id; })[0]; if (!an) { return; }
      n = await mintaNama('✏️ Nama anak', 'Nama pertama (bin/binti atau nama keluarga ditambah automatik)', K.namaPertamaAnak(p, k, an), function () { return K.namaRawak(an.j, true); }); if (n !== null) { lapor(K.namakanAnak(id, n)); } }
  }
  /** v14.77: modal pilih calon menantu. */
  function jodoh(id) {
    var p = S.loadPlayer(), k = K.getK(p), an = k.anak.filter(function (z) { return z.id === id; })[0]; if (!an) { return; }
    var cl = K.calonMenantu(p, k, an), M = C.MENANTU;
    var ef = { besan: 'Kesetiaan AJK +' + M.besan.ajk + ' · Kekuatan pemilihan +' + M.besan.bonus + ' · Risiko besan terpalit skandal', peniaga: 'Dana keluarga +RM ' + rmT(M.peniaga.myr) + ' sebulan · Risiko SPRM semasa berjawatan kerajaan', profesional: 'Keharmonian +' + M.profesional.harmoni };
    if (!UI().modal) { lapor(K.jodohkan(id, 'profesional')); return; }
    var isi = '<p class="note">Majlis perkahwinan: ' + M.ap + ' AP, RM ' + rmT(M.myr) + '.</p><ul class="acara__pil">' + cl.map(function (m) {
      return '<li><button type="button" class="acara__opsi" data-pilih="' + m.jenis + '"><b>' + esc(K.LABEL_MENANTU[m.jenis]) + ': <span data-i18n-skip>' + esc(m.nama) + '</span></b><small>' + (m.besan ? '<span>Anak kepada</span> <span data-i18n-skip>' + esc(m.besan) + '</span> (' + esc(m.jawatanBesan) + ') · ' : '') + '<span>' + esc(ef[m.jenis]) + '</span></small></button></li>'; }).join('') + '</ul>';
    UI().modal({ tajuk: '💒 Calon menantu', isi: isi, butang: [{ label: 'Tutup', nilai: false }] }).then(function (v) { if (v) { lapor(K.jodohkan(id, v)); } });
  }
  W.document.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-kl]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-kl');
    if (a.indexOf('namaPasangan') === 0 || a.indexOf('namaCalon:') === 0 || a.indexOf('namaAnak:') === 0) { namaUI(a); return; }   // v14.89
    if (a.indexOf('ibadah:') === 0) { var ibA = a.slice(7); lapor(ibA === 'togol' ? W.MyPolitikIbadah.togol() : W.MyPolitikIbadah.buat(ibA)); return; }
    if (a.indexOf('asal:') === 0) { K.setCalonAsal(a.slice(5)); if (UI().render) { UI().render(); } return; }   // v17.29
    if (a.indexOf('umur:') === 0) { K.setCalonUmur(a.slice(5)); if (UI().render) { UI().render(); } return; }   // v16.57
    if (a.indexOf('kahwin') === 0) { majlisUI(Number(a.split(':')[1]) || 0); return; }
    if (a.indexOf('poligami:') === 0) { var sah = UI().modal ? await UI().modal({ tajuk: 'Mohon kebenaran berpoligami?', isi: '<p>Permohonan dinilai oleh Mahkamah Syariah. Keharmonian dan Reputasi terjejas walaupun ditolak.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Mohon', nilai: true, kelas: 'btn--gold' }] }) : true; if (sah) { lapor(K.mohonPoligami(Number(a.split(':')[1]) || 0)); } return; }
    if (a === 'makan') { lapor(K.makanMalam()); return; }
    if (a === 'kempen') { lapor(K.kempenPasangan()); return; }
    if (a.indexOf('masa:') === 0) { lapor(K.masaAnak(a.slice(5))); return; }
    if (a.indexOf('gaya:') === 0) { lapor(K.setGaya(a.slice(5))); return; }
    if (a.indexOf('pegawai:') === 0) { lapor(K.lantikPegawai(a.slice(8))); return; }
    if (a.indexOf('berhenti:') === 0) { lapor(K.berhentiPegawai(a.slice(9))); return; }
    if (a.indexOf('sokong:') === 0) { lapor(K.sokongAnak(a.slice(7))); return; }
    if (a.indexOf('peristiwa:') === 0) { var kP = K.kesanPeristiwa(W.MyPolitikSave.loadPlayer(), a.slice(10)); if (W.NusaPapan && !(await W.NusaPapan.sahkan({ sprm: kP.sprm, myr: kP.myr < 0 ? -kP.myr : 0 }))) { return; } lapor(K.jawabPeristiwa(a.slice(10))); return; }
    if (a.indexOf('bimbing:') === 0) { lapor(K.bimbing(a.slice(8))); return; }
    if (a.indexOf('daftar:') === 0) { lapor(K.daftar(a.slice(7))); return; }
    if (a === 'psayap') { lapor(K.pasanganSertai()); return; }
    if (a === 'yayasan') { lapor(K.tubuhYayasan()); return; }
    if (a.indexOf('serah:') === 0) { lapor(K.serahKerusi(a.slice(6))); return; }
    if (a.indexOf('sd:') === 0) { var q = a.split(':'); lapor(K.aksiSaudara(q[1], q[2])); return; }   // v15.11
    if (a.indexOf('ortu:') === 0) { lapor(K.aksiOrtu(a.slice(5))); return; }
    if (a.indexOf('digital:') === 0) { lapor(K.kempenDigital(a.slice(8))); return; }
    if (a.indexOf('rumah:') === 0) { lapor(K.beliRumah(a.slice(6))); return; }
    if (a === 'isytihar') { lapor(K.isytiharHarta()); return; }
    if (a === 'amanah:isi' || a === 'keluar:isi') { var inA = W.document.querySelector('[data-kl-am]'); a = a.slice(0, 7) + (inA && inA.value ? inA.value : 'x'); }   // v17.08
    if (a.indexOf('amanah:') === 0) { lapor(K.simpanAmanah(a.slice(7))); return; }
    if (a.indexOf('keluar:') === 0) { lapor(K.keluarAmanah(a.slice(7))); return; }
    if (a === 'wawancara') { lapor(K.wawancara()); return; }
    if (a.indexOf('jodoh:') === 0) { jodoh(a.slice(6)); return; }
    if (a.indexOf('waris:') === 0) { pilihan = parseInt(a.slice(6), 10) || 0; pasangLegasi(W.document.getElementById('legasi'), S.loadPlayer()); return; }
    if (a.indexOf('pusaka:') === 0) { simpanAset = a.slice(7); pasangLegasi(W.document.getElementById('legasi'), S.loadPlayer()); return; }   // v16.67
    if (a === 'teruskan') {
      var r = K.teruskan(pilihan, simpanAset);
      if (!r.ok) { if (UI().toast) { UI().toast(r.ralat, 'ralat'); } return; }
      try { if (W.MyPolitikEvents && W.MyPolitikEvents.reset) { W.MyPolitikEvents.reset(); } W.sessionStorage.setItem('nusa_dinasti_mesej', r.mesej); } catch (e) { /* abaikan */ }
      W.location.reload();
    }
  });
  /** Mesej selepas muat semula (waris baharu). */
  try { var m = W.sessionStorage.getItem('nusa_dinasti_mesej'); if (m) { W.sessionStorage.removeItem('nusa_dinasti_mesej'); W.setTimeout(function () { if (UI().toast) { UI().toast(m, 'ok'); } }, 600); } } catch (e) { /* abaikan */ }

  W.MyPolitikKeluargaUI = { selepasBulan: kelahiran, kad: kad, pokok: pokok, legasi: legasi, pasangLegasi: pasangLegasi, mintaNama: mintaNama };
})(window);
/* js/keluarga-pilihan.js */
;/* ==========================================================================
   Nusa Politik — js/keluarga-pilihan.js   (v16.29, maklum balas baris 96 dan 112)
   A. Pilihan keluarga: nama bapa, ibu dan adik-beradik (setiap seorang sekali), bilangan adik-beradik (sekali, 0 hingga 6),
      perancangan anak (semula jadi 35%, cuba 70%, tangguh 0% setahun; js/keluarga.js peluangAnak).
   B. Presiden parti mencadangkan anak sebagai MB / KM, Menteri atau Pengerusi Badan Perhubungan Negeri:
      ahli parti, umur 25 ke atas, Kesediaan 50 ke atas; MB: anak mesti ADUN dan gabungan memerintah negeri; Menteri: gabungan memerintah persekutuan.
      2 AP, 40 IP, sekali setahun, seorang anak pada satu masa. Berjaya: Reputasi -4, IP +2 sebulan. Tamat apabila kerajaan bertukar atau selepas pilihan raya.
   State: p.keluarga.rancang, .namaDiset{ayah,ibu,s0..}, .bilDiset, .anak[].lantik {kod, nama, portfolio?, kunci, tahun}, .cadangAnak (tahun)
   ANDAIAN: semua angka ialah angka permainan. Politik dinasti dipaparkan sebagai risiko reputasi.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKeluargaPilihan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function K() { return modul('MyPolitikKeluarga', 'keluarga.js'); }
  function PG() { return modul('MyPolitikPemerintah', 'pemerintah.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var rngLalai = Math.random; function rng(o) { return (o && o.rng) || rngLalai; }
  var CONFIG = { SAUDARA_MAKS: 6, CADANG: { ap: 2, ip: 40, umur: 25, sedia: 50, rep: -4, akar: -3, akarRisiko: 0.4, asas: 0.4, ipBulan: 2, had: 36 }, RANCANG: ['', 'cuba', 'tangguh'] };
  function simpan(k, kes, o) { return S().applyEffects(kes || {}, Object.assign({ kiraTindakan: false, patch: { keluarga: k } }, o || {})); }

  /* ---------- A. nama dan perancangan ---------- */
  var SEP = /\s+(bin|binti|bt|bte|a\/l|a\/p|anak)\s+/i;
  function dinasti(p) { return !!(p.dinasti && Array.isArray(p.dinasti.generasi) && p.dinasti.generasi.length); }   // waris: keluarga sebenar generasi lalu
  /** Orang yang boleh dinamakan: [{ id, jenis, nama, label, sebab }]. */
  function orang(p) {
    var k = K().getK(p), d = k.namaDiset || {}, b = k.ibubapa || {}, o = [];
    ['ayah', 'ibu'].forEach(function (z) { if (b[z]) { o.push({ id: z, nama: b[z].nama || '', label: z === 'ayah' ? 'Bapa' : 'Ibu', sebab: d[z] || b[z].tetap ? 'Sudah ditetapkan.' : '' }); } });
    (k.saudara || []).forEach(function (x) { o.push({ id: x.id, nama: x.nama, label: x.tua ? (x.j === 'L' ? 'Abang' : 'Kakak') : 'Adik', sebab: d[x.id] || dinasti(p) ? 'Sudah ditetapkan.' : '' }); }); return o;
  }
  function namakan(id, nama) {
    var p = S().loadPlayer(), L = K(), k = L.getK(p), v = L.sahNama(nama); if (!v.ok) { return v; } var x = orang(p).filter(function (z) { return z.id === id; })[0]; if (!x) { return { ok: false, ralat: 'Ahli keluarga tidak ditemui.' }; } if (x.sebab) { return { ok: false, ralat: x.sebab }; }
    if (id === 'ayah') {
      var m = String(p.nama || '').split(SEP), wajib = m.length >= 3 ? m.slice(2).join(' ').trim() : ''; if (wajib && v.nama.toLowerCase() !== wajib.toLowerCase() && v.nama.toLowerCase().indexOf(wajib.toLowerCase() + ' ') !== 0) { return { ok: false, ralat: 'Nama bapa mesti bermula dengan "' + wajib + '", seperti dalam nama anda.' }; }
      k.ibubapa.ayah.nama = v.nama; k.ibubapa.ayah.tetap = true;
    } else if (id === 'ibu') { k.ibubapa.ibu.nama = v.nama; } else { (k.saudara || []).filter(function (z) { return z.id === id; })[0].nama = v.nama; }
    k.namaDiset = Object.assign({}, k.namaDiset || {}); k.namaDiset[id] = 1; var h = simpan(k); if (!h.ok) { return h; }
    return { ok: true, mesej: '✏️ ' + x.label + ': ' + orang(S().loadPlayer()).filter(function (z) { return z.id === id; })[0].nama + '.' };
  }
  /** v16.80 (baris 254): betulkan hubungan dan jantina adik-beradik. hub: 'abang' | 'kakak' | 'adikL' | 'adikP'. */
  var HUB = { abang: ['L', true], kakak: ['P', true], adikL: ['L', false], adikP: ['P', false] };
  function hubungan(x) { return x.tua ? (x.j === 'P' ? 'kakak' : 'abang') : x.j === 'P' ? 'adikP' : 'adikL'; }
  function semakHubungan(p, x) { return !x ? 'Adik-beradik tidak ditemui.' : dinasti(p) ? 'Sudah ditetapkan.' : x.meninggal ? 'Sudah meninggal dunia.' : x.pol && x.pol.kerusi ? 'Dia wakil rakyat. Hubungan tidak boleh diubah.' : ''; }
  function setHubungan(id, h) {
    var p = S().loadPlayer(), L = K(), k = L.getK(p), x = (k.saudara || []).filter(function (z) { return z.id === id; })[0], e = semakHubungan(p, x), d = HUB[h]; if (e || !d) { return { ok: false, ralat: e || 'Pilihan tidak sah.' }; } if (hubungan(x) === h) { return { ok: true, mesej: 'Tiada perubahan.' }; }
    if (x.j !== d[0]) { x.j = d[0]; if (!(k.namaDiset || {})[id]) { x.nama = L.janaNama(S().rngBerbenih(String(p.id) + '|hubSd|' + id + '|' + h), x.j, k.kaum || L.kaumKeluarga(p)); } }
    if (x.tua !== d[1]) { var lp = (parseInt(p.tahun, 10) || 0) - L.umurPemain(p), bz = Math.max(1, Math.abs(lp - x.lahir)); x.tua = d[1]; x.lahir = x.tua ? lp - bz : lp + bz; }
    var r = simpan(k); if (!r.ok) { return r; } var o = orang(S().loadPlayer()).filter(function (z) { return z.id === id; })[0]; return { ok: true, mesej: '✏️ ' + o.label + ': ' + o.nama + '.' };
  }
  function semakBil(p) { return dinasti(p) || K().getK(p).bilDiset ? 'Bilangan sudah ditetapkan.' : ''; }
  function setBilangan(n) {
    var p = S().loadPlayer(), L = K(), k = L.getK(p), e = semakBil(p); n = Number(n); if (e) { return { ok: false, ralat: e }; } if (!(n >= 0 && n <= CONFIG.SAUDARA_MAKS) || n % 1) { return { ok: false, ralat: 'Bilangan tidak sah.' }; }
    var l = (k.saudara || []).slice(0, n), r = S().rngBerbenih(String(p.id) + '|bilSaudara'), KJ = L.CONFIG.SAUDARA.kerjaya, kaum = k.kaum || L.kaumKeluarga(p);
    while (l.length < n) { var j = r() < 0.5 ? 'L' : 'P'; l.push({ nama: L.janaNama(r, j, kaum), j: j, kerjaya: KJ[Math.floor(r() * KJ.length)], tua: r() < 0.5 }); }
    k.saudara = l; k.bilDiset = true; var h = simpan(k); return h.ok ? { ok: true, mesej: 'Bilangan adik-beradik: ' + n + '.' } : h;
  }
  function setRancang(v) {
    var p = S().loadPlayer(), k = K().getK(p); if (CONFIG.RANCANG.indexOf(v) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } k.rancang = v; var h = simpan(k); return h.ok ? { ok: true, mesej: 'Perancangan anak dikemas kini.' } : h;
  }

  /** v16.30 (maklum balas baris 126): ahli keluarga yang memegang jawatan dalam parti pemain: [{ hubungan, nama, jawatan }]. */
  function dalamParti(p) {
    var L = K(), k = p && p.keluarga ? L.getK(p) : null, o = []; if (!k) { return o; } function tambah(h, x, j) { if (x && x.nama && j && !x.meninggal) { o.push({ hubungan: h, nama: x.nama, jawatan: j }); } }
    if (k.pasangan && k.pasangan.sayap) { tambah(k.pasangan.j === 'L' ? 'Suami' : 'Isteri', k.pasangan, L.jawatanAhli(k.pasangan) || 'Ahli'); }
    (k.anak || []).forEach(function (a) { if (a.sayap && !a.tadah) { tambah(a.j === 'L' ? 'Anak lelaki' : 'Anak perempuan', a, a.lantik ? a.lantik.nama : L.jawatanAhli(a) || 'Ahli'); } });
    var ARAS = ['Ahli', 'AJK Cawangan', 'Ketua Cawangan', 'AJK Bahagian']; (k.saudara || []).forEach(function (x) { if (x.kerjaya === 'politik' && (!x.parti || x.parti === p.parti)) { tambah(x.tua ? (x.j === 'L' ? 'Abang' : 'Kakak') : 'Adik', x, ARAS[Math.min(3, x.aras || 0)]); } });
    return o;
  }

  /* ---------- B. cadangan Presiden ---------- */
  function presiden(p) { var P = modul('MyPolitikPRU', 'pru.js'); return !!(P && P.adalahPresiden && P.adalahPresiden(p)); }
  function kunciPR(p) { var kn = p.kerusiNasional; return kn ? kn.tahun + '-' + kn.bulan : 'mula'; }
  function kuasa(p) { var M = PG(), k = M ? M.kini(p) : null; return { pusat: !!(k && k.pusat && k.pusat.kami), negeri: !!(k && k.negeri && k.negeri.kami && !k.negeri.mbRakan) }; }
  function pemegang(p) { return (K().getK(p).anak || []).filter(function (a) { return a.lantik; })[0] || null; }
  function portfolioAnak(p) {
    var J = modul('MyPolitikJemaah', 'jemaah.js'), l = J && J.senarai ? (J.senarai(p) || []) : [], g = K().getK(p).anak.length, c = l.filter(function (r) { return !r.anda && r.menteri && r.menteri !== p.nama && !/Perdana Menteri|Agama|Kewangan/.test(r.portfolio); }); if (!c.length) { return ''; }
    return c[Math.floor(S().rngBerbenih(String(p.id) + '|anakMenteri|' + kunciPR(p) + '|' + g)() * c.length)].portfolio;
  }
  /** Jawatan yang boleh dicadangkan untuk anak a: [{ kod, nama, sebab, peluang }]. */
  function jawatanUntuk(p, a) {
    var L = K(), C = CONFIG.CADANG, q = kuasa(p), kb = KB() ? KB().getKabinet(p) : {}, sd = L.kesediaan(p, a), bp = p.negeriBP && p.negeriBP.pengerusi, lk = KB() && KB().labelKetua ? KB().labelKetua(p) : 'Menteri Besar', lain = pemegang(p);
    var umum = !presiden(p) ? 'Hanya Presiden parti.' : lain ? (lain === a || lain.id === a.id ? 'Sudah memegang jawatan.' : 'Seorang anak pada satu masa.') : L.getK(p).cadangAnak === p.tahun ? 'Sekali setahun.' : L.umurAnak(p, a) < C.umur ? 'Umur minimum ' + C.umur + ' tahun.' : !a.sayap || a.tadah ? 'Anak mesti ahli parti anda.' : sd < C.sedia ? 'Kesediaan ' + sd + ' daripada ' + C.sedia + '.' : (Number(p.ap) || 0) < C.ap ? 'AP tidak mencukupi.' : (Number(p.ip) || 0) < C.ip ? 'IP tidak mencukupi.' : '';
    var pel = Math.round(clamp(C.asas + (sd - 50) / 100 + ((Number(p.reputasi) || 50) - 50) / 200, 0.1, 0.85) * 100), aktif = p.pru && p.pru.aktif;
    return [
      { kod: 'mb', nama: lk, ikon: '🏞️', peluang: Math.max(10, pel - 10), sebab: umum || (aktif ? 'Tunggu selepas pilihan raya.' : !q.negeri ? 'Gabungan anda tidak memegang jawatan ini.' : kb.hasGovernmentRole && kb.roleLevel === 'MENTERI_BESAR' ? 'Anda memegang jawatan ini.' : !a.wakil ? 'Anak mesti ADUN.' : '') },
      { kod: 'menteri', nama: 'Menteri', ikon: '🏛️', peluang: pel, sebab: umum || (aktif ? 'Tunggu selepas pilihan raya.' : !q.pusat ? 'Gabungan anda bukan kerajaan persekutuan.' : !portfolioAnak(p) ? 'Tiada portfolio kosong.' : '') },
      { kod: 'pengerusi', nama: 'Pengerusi Badan Perhubungan Negeri', ikon: '🗺️', peluang: Math.min(90, pel + 10), sebab: umum || (!bp ? 'Tidak terpakai untuk parti anda.' : bp.pemain ? 'Anda memegang jawatan ini.' : '') }].filter(function (z) { var N = modul('MyPolitikNegeri', 'negeri.js'); return z.kod !== 'pengerusi' || !(N && (N.serantau(p) || p.parti === 'BERSAMA')); });   // v17.21: parti negeri tiada peringkat negeri
  }
  function cadang(id, kod, o) {
    var p = S().loadPlayer(), L = K(), k = L.getK(p), a = k.anak.filter(function (z) { return z.id === id; })[0]; if (!a) { return { ok: false, ralat: 'Anak tidak dijumpai.' }; } var j = jawatanUntuk(p, a).filter(function (z) { return z.kod === kod; })[0]; if (!j) { return { ok: false, ralat: 'Jawatan tidak sah.' }; } if (j.sebab) { return { ok: false, ralat: j.sebab }; }
    var C = CONFIG.CADANG, r = rng(o), ya = r() * 100 < j.peluang, kes = { ap: -C.ap, ip: -C.ip }, patch = {}, nm = L.namaDiri(a.nama), jn = j.nama, ms; k.cadangAnak = p.tahun;
    if (ya) {
      a.lantik = { kod: kod, tahun: p.tahun, kunci: kunciPR(p) }; if (kod === 'menteri') { a.lantik.portfolio = portfolioAnak(p); jn = a.lantik.portfolio; } a.lantik.nama = jn;
      if (kod === 'pengerusi') { var bp = JSON.parse(JSON.stringify(p.negeriBP)); bp.pengerusi = { id: 'anak', nama: a.nama, bahagian: p.bahagian || '', pemain: false }; patch.negeriBP = bp; }
      kes.reputasi = C.rep; ms = '👪 ' + nm + ' dilantik sebagai ' + jn + '. Kritikan politik dinasti: Reputasi ' + C.rep + '.'; if (r() < C.akarRisiko) { kes.kesetiaan = { akarUmbi: C.akar }; ms += ' Akar Umbi ' + C.akar + '.'; }
      k.berita = [ms].concat(k.berita || []).slice(0, 3);
    } else { ms = 'Cadangan ' + nm + ' sebagai ' + jn + ' ditolak. Cuba lagi tahun depan.'; }
    patch.keluarga = k; var h = S().applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'cadang_anak', nama: (ya ? 'Anak dilantik: ' : 'Cadangan anak ditolak: ') + jn, peringkat: 'ahli' } }); return h.ok ? { ok: true, lulus: ya, mesej: ms } : { ok: false, ralat: h.ralat };
  }
  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !p.keluarga || !Array.isArray(p.keluarga.anak) || !p.keluarga.anak.some(function (a) { return a.lantik; })) { return { peristiwa: ev }; }
    var L = K(), k = L.getK(p), a = k.anak.filter(function (z) { return z.lantik; })[0], l = a.lantik, q = kuasa(p), kb = KB() ? KB().getKabinet(p) : {}, bp = p.negeriBP && p.negeriBP.pengerusi, C = CONFIG.CADANG;
    var habis = a.tadah ? 'Anak anda meninggalkan parti.' : l.kod === 'pengerusi' ? (!bp || bp.id !== 'anak' ? 'Pengerusi baharu dilantik.' : '') : l.kunci !== kunciPR(p) ? 'Penggal kerajaan tamat.' : l.kod === 'mb' ? (!q.negeri ? 'Kerajaan negeri bertukar.' : kb.hasGovernmentRole && kb.roleLevel === 'MENTERI_BESAR' ? 'Anda mengambil alih jawatan itu.' : '') : !q.pusat ? 'Kerajaan persekutuan bertukar.' : '';
    if (habis) { delete a.lantik; ev.push({ jenis: 'keluarga', mesej: '👪 ' + L.namaDiri(a.nama) + ' tidak lagi memegang jawatan ' + l.nama + '. ' + habis }); simpan(k); } else { a.minat = clamp((Number(a.minat) || 0) + 1, 0, 100); simpan(k, { ip: C.ipBulan }); }
    return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, orang: orang, hubungan: hubungan, semakHubungan: semakHubungan, setHubungan: setHubungan, dalamParti: dalamParti, namakan: namakan, semakBil: semakBil, setBilangan: setBilangan, setRancang: setRancang, presiden: presiden, jawatanUntuk: jawatanUntuk, cadang: cadang, pemegang: pemegang, prosesBulan: prosesBulan };
});
/* js/keluarga-pilihan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/keluarga-pilihan-ui.js   (v16.29)
   Kad "Pilihan keluarga" dan "Cadangkan anak" dalam Profil › Keluarga (js/keluarga-pilihan.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikKeluargaPilihan, K = W.MyPolitikKeluarga, S = W.MyPolitikSave, D = W.document, buka = {}; if (!M || !K || !S) { return; }
  var esc = W.NusaAsas.esc;
  function nm(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function det(id, tajuk, isi) { return '<details class="kp2" data-kp2="' + id + '"' + (buka[id] ? ' open' : '') + '><summary>' + tajuk + '</summary>' + isi + '</details>'; }
  var RC = [['', '🍃 Semula jadi', 35], ['cuba', '👶 Mahu anak', 70], ['tangguh', '⏸️ Tangguh', 0]];
  var HB = [['abang', 'Abang'], ['kakak', 'Kakak'], ['adikL', 'Adik lelaki'], ['adikP', 'Adik perempuan']];
  function cipHub(p, k, id) { var x = (k.saudara || []).filter(function (z) { return z.id === id; })[0]; if (!x || M.semakHubungan(p, x)) { return ''; } var h = M.hubungan(x); return '<div class="pc-cip" role="group">' + HB.map(function (b) { var on = b[0] === h; return '<button type="button" class="pc-c' + (on ? ' is-on' : '') + '" aria-pressed="' + on + '" data-kp="hub:' + id + ':' + b[0] + '">' + b[1] + '</button>'; }).join('') + '</div>'; }   // v16.80 (baris 254)
  function kad(p) {
    if (!p || p.tamat) { return ''; } var k = K.getK(p), h = '<section class="card kp2-kad"><h2 class="card__title" style="margin:0 0 4px">✏️ Pilihan keluarga</h2>', C = M.CONFIG.CADANG;
    if (k.pasangan) { h += '<p class="kp2-l">Perancangan anak</p><div class="pc-cip" role="group">' + RC.map(function (r) { var on = (k.rancang || '') === r[0]; return '<button type="button" class="pc-c' + (on ? ' is-on' : '') + '" aria-pressed="' + on + '" data-kp="rancang:' + r[0] + '"><span>' + r[1] + '</span> · ' + r[2] + '%</button>'; }).join('') + '</div><p class="note">Peluang mendapat anak setiap Januari.</p>'; }
    h += det('nama', 'Nama bapa, ibu dan adik-beradik', '<p class="note">Setiap nama boleh ditetapkan sekali. Bin atau Binti mengikut pilihan Abang, Kakak atau Adik.</p>' + M.orang(p).map(function (o) { return '<div class="prkl-act"><div><b><span>' + o.label + '</span> · ' + nm(o.nama) + '</b></div>' + (o.sebab ? '<small>✓</small>' : '<button type="button" class="btn btn--sm" data-kp="nama:' + o.id + '">✏️ Nama</button>') + '</div>' + cipHub(p, k, o.id); }).join('') +
      (M.semakBil(p) ? '' : '<p class="kp2-l"><span>Bilangan adik-beradik</span> <small>(sekali sahaja)</small></p><div class="pc-cip" role="group">' + [0, 1, 2, 3, 4, 5, 6].map(function (n) { var on = (k.saudara || []).length === n; return '<button type="button" class="pc-c' + (on ? ' is-on' : '') + '" aria-pressed="' + on + '" data-kp="bil:' + n + '">' + n + '</button>'; }).join('') + '</div>'));
    if (M.presiden(p) && k.anak.some(function (a) { return K.umurAnak(p, a) >= 18; })) {
      h += det('cadang', '👪 Cadangkan anak untuk jawatan', '<p class="note"><span>Sebagai Presiden, anda boleh mencadangkan seorang anak setahun.</span> <span>' + C.ap + ' AP, ' + C.ip + ' IP. Jika berjaya: Reputasi ' + C.rep + '.</span></p>' + k.anak.filter(function (a) { return K.umurAnak(p, a) >= 18; }).map(function (a) {
        return '<p class="kp2-l">' + nm(K.namaDiri(a.nama)) + ' · <span>Kesediaan ' + K.kesediaan(p, a) + '</span>' + (a.lantik ? ' · <span>' + esc(a.lantik.nama) + '</span>' : '') + '</p>' + (a.lantik ? '' : M.jawatanUntuk(p, a).map(function (j) { return '<div class="prkl-act"><div><b>' + j.ikon + ' <span>' + esc(j.nama) + '</span></b><small>' + esc(j.sebab || 'Peluang ' + j.peluang + '%') + '</small></div><button type="button" class="btn btn--sm' + (j.sebab ? '' : ' btn--gold') + '" data-kp="cadang:' + a.id + ':' + j.kod + '"' + (j.sebab ? ' disabled' : '') + '>Cadangkan</button></div>'; }).join('')); }).join(''));
    }
    return h + '</section>';
  }
  D.addEventListener('toggle', function (ev) { var d = ev.target; if (d && d.hasAttribute && d.hasAttribute('data-kp2')) { buka[d.getAttribute('data-kp2')] = d.open; } }, true);
  D.addEventListener('click', async function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-kp]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-kp').split(':'), r = null, U = W.NusaUI || {}, p = S.loadPlayer();
    if (a[0] === 'rancang') { r = M.setRancang(a[1]); }
    else if (a[0] === 'bil') { if (U.modal && !(await U.modal({ tajuk: 'Tetapkan bilangan adik-beradik?', isi: '<p>Pilihan ini hanya boleh dibuat sekali.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Tetapkan', nilai: true, kelas: 'btn--gold' }] }))) { return; } r = M.setBilangan(Number(a[1])); }
    else if (a[0] === 'hub') { r = M.setHubungan(a[1], a[2]); }
    else if (a[0] === 'cadang') { r = M.cadang(a[1], a[2]); }
    else if (a[0] === 'nama') {
      var o = M.orang(p).filter(function (x) { return x.id === a[1]; })[0], v = o && W.MyPolitikKeluargaUI.mintaNama ? await W.MyPolitikKeluargaUI.mintaNama('✏️ Nama ' + o.label.toLowerCase(), a[1] === 'ayah' || a[1] === 'ibu' ? 'Nama penuh (sekali sahaja)' : 'Nama pertama (sekali sahaja)', a[1] === 'ayah' || a[1] === 'ibu' ? o.nama : K.namaDiri(o.nama), null) : null; if (v === null) { return; } r = M.namakan(a[1], v);
    }
    if (r && U.toast) { U.toast(r.ok ? r.mesej : r.ralat, r.ok && r.lulus !== false ? 'ok' : 'ralat'); } if (U.render) { U.render(); }
  });
  W.NusaKeluargaPilihanUI = { kad: kad };
})(window);
/* js/sokong.js */
;/* ==========================================================================
   Nusa Politik — js/sokong.js   (v14.8, maklum balas baris 50, mockup dipersetujui)
   Sokong Calon Pertandingan Lain: semasa tahun pemilihan, pemain melihat calon jawatan yang tidak
   dipertandingkannya (Presiden, Timbalan Presiden, Ketua Sayap Pusat, Ketua Bahagian, Ketua Cawangan)
   dan boleh menyokong seorang calon bagi setiap jawatan.
     - Kos 2 AP setiap sokongan; had 3 sokongan setahun; Pesaing utama tidak boleh disokong.
     - Sokongan menambah kekuatan calon +3 hingga +8 (ikut pangkat jawatan tertinggi pemain).
     - Keputusan apabila musim peringkat itu tamat (atau Disember): calon disokong menang = IP +20,
       Reputasi +2, Hubungan +15 (sekutu: +1 kekuatan pemain dalam pemilihan sendiri, maks +3);
       kalah = Hubungan dengan pemenang −10. Pemenang mengisi jawatan dalam Struktur parti.
   ANDAIAN: semua angka ialah angka permainan. Calon diambil daripada Struktur parti (NPC sedia ada).
   State: p.sokong = { tahun, pilih:{kod:nama}, bil, keputusan:{kod:{pemenang,disokong,menang}}, hubungan:{nama:n} }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSokong = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function E() { return modul('MyPolitikElection', 'election.js'); }
  function OG() { return modul('MyPolitikOrganisasi', 'organisasi.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function K() { return modul('MyPolitikCalendar', 'calendar.js'); }
  function D() { return modul('MyPolitikData', 'data.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return o === undefined || o === null ? o : JSON.parse(JSON.stringify(o)); }
  var CONFIG = { AP: 2, HAD: 3, BONUS: { min: 3, maks: 8 }, MENANG: { ip: 20, reputasi: 2, hubungan: 15 }, KALAH: { hubungan: -10 }, SEKUTU: { ambang: 60, maks: 3 },
    KOD: ['presiden', 'timbalan_presiden', 'ketua_bahagian', 'ketua_cawangan'] };

  function benih(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; }; }
  function getSk(p) { var s = p && p.sokong && typeof p.sokong === 'object' ? salin(p.sokong) : {}; s.hubungan = s.hubungan || {};
    if (s.tahun !== (p && p.tahun)) { s.tahun = p ? p.tahun : null; s.pilih = {}; s.bil = 0; s.keputusan = {}; } s.pilih = s.pilih || {}; s.keputusan = s.keputusan || {}; s.bil = Number(s.bil) || 0; return s; }
  function hubungan(s, nama) { var h = s.hubungan[nama]; return isFinite(Number(h)) ? Number(h) : 50; }
  function namaPesaing(p) { var r = p.rival && p.rival.senaraiPencabar ? p.rival.senaraiPencabar : {}; return Object.keys(r).map(function (k) { return r[k] && r[k].nama; }).filter(Boolean); }
  function bonus(p) { var J0 = J(), pg = J0 && J0.pangkatTertinggi ? Number(J0.pangkatTertinggi(p)) || 0 : 0; return clamp(CONFIG.BONUS.min + Math.round(pg / 2.4), CONFIG.BONUS.min, CONFIG.BONUS.maks); }
  function tahunPemilihan(p) { var e = E(); try { return !!(e && e.getFokusTahun && e.getFokusTahun(p.tahun).fasa === 'pemilihan'); } catch (x) { return false; } }
  function luar(p) { var SL = modul('MyPolitikSelepas', 'selepas.js'); return !!(SL && SL.luarPolitik && SL.luarPolitik(p)); }
  function kodSasar(p) { var sy = p.sayap && p.sayap !== 'utama' ? ['sayap_pusat_' + p.sayap] : []; return CONFIG.KOD.concat(sy); }
  function tetingkap(p, peringkat) { var k = K(); if (!k || !k.getTetingkap) { return null; } var lv = peringkat === 'pusat' ? 'pau' : peringkat; try { return k.getTetingkap(lv, p.bulan); } catch (x) { return null; } }

  /** Senarai pertandingan lain (deterministik bagi tahun dan pemain). */
  function senarai(p) {
    if (!p || p.tamat || !tahunPemilihan(p) || luar(p)) { return []; }
    var e0 = E(), og = OG(), s = getSk(p), pes = namaPesaing(p), b = bonus(p), out = [];
    var semua = e0 && e0.senaraiPertandingan ? e0.senaraiPertandingan(p) : [];
    var CS = {}, pny = [], pakai = []; kodSasar(p).forEach(function (kod) { CS[kod] = og && og.calonStruktur ? og.calonStruktur(p, kod) : null; if (CS[kod] && CS[kod].penyandang) { pny.push(CS[kod].penyandang); } });
    kodSasar(p).forEach(function (kod) {
      var e = semua.filter(function (x) { return x.kod === kod && x.jenis === 'jawatan'; })[0]; if (!e || e.didaftar) { return; }
      var cs = CS[kod], rg = benih(String(p.id || p.nama) + '|sokong|' + p.tahun + '|' + kod), nama = [];
      if (cs && cs.penyandang) { nama.push({ nama: cs.penyandang, penyandang: true }); }
      ((cs && cs.lain) || []).forEach(function (n) { if (nama.length < 3 && n !== p.nama && pny.indexOf(n) < 0 && pakai.indexOf(n) < 0 && !nama.some(function (x) { return x.nama === n; })) { nama.push({ nama: n }); } });
      var Dd = D(); while (nama.length < 2) { var nn = Dd && Dd.janaNama ? Dd.janaNama(rg, rg() < 0.3 ? 'P' : 'L', '') : 'Calon ' + (nama.length + 1); if (!nama.some(function (x) { return x.nama === nn; })) { nama.push({ nama: nn }); } }
      nama.forEach(function (c) { if (!c.penyandang) { pakai.push(c.nama); } });   // pencabar tidak berulang antara jawatan
      var calon = nama.slice(0, 3).map(function (c) {
        var k = Math.round(30 + rg() * 40) + (c.penyandang ? 8 : 0), h = hubungan(s, c.nama);
        return { nama: c.nama, penyandang: !!c.penyandang, pesaing: pes.indexOf(c.nama) >= 0, hubungan: h, sekutu: h >= CONFIG.SEKUTU.ambang, kekuatan: k + (s.pilih[kod] === c.nama ? b : 0), disokong: s.pilih[kod] === c.nama };
      });
      var jum = calon.reduce(function (t, c) { return t + c.kekuatan; }, 0) || 1;
      calon.forEach(function (c) { c.peluang = Math.round(c.kekuatan / jum * 100); });
      var w = tetingkap(p, e.peringkat), kp = s.keputusan[kod] || null;
      out.push({ kod: kod, jawatan: e.jawatan, peringkat: e.peringkat, calon: calon, pilih: s.pilih[kod] || null, keputusan: kp, tamat: !!(w && w.status === 'tamat'), tetingkap: w });
    });
    return out;
  }
  function ringkas(p) { var s = getSk(p); return { bil: s.bil, had: CONFIG.HAD, ap: CONFIG.AP, bonus: bonus(p), sekutu: Object.keys(s.hubungan).filter(function (n) { return s.hubungan[n] >= CONFIG.SEKUTU.ambang; }).length }; }

  function sokong(kod, nama) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p || p.tamat) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var pt = senarai(p).filter(function (x) { return x.kod === kod; })[0]; if (!pt) { return { ok: false, ralat: 'Pertandingan tidak ditemui.' }; }
    var c = pt.calon.filter(function (x) { return x.nama === nama; })[0]; if (!c) { return { ok: false, ralat: 'Calon tidak ditemui.' }; }
    var s = getSk(p);
    if (pt.keputusan || pt.tamat) { return { ok: false, ralat: 'Pertandingan ini sudah selesai.' }; }
    if (s.pilih[kod]) { return { ok: false, ralat: 'Anda sudah menyokong calon bagi jawatan ini.' }; }
    if (c.pesaing) { return { ok: false, ralat: 'Anda tidak boleh menyokong Pesaing utama anda.' }; }
    if (s.bil >= CONFIG.HAD) { return { ok: false, ralat: 'Had ' + CONFIG.HAD + ' sokongan setahun dicapai.' }; }
    if ((Number(p.ap) || 0) < CONFIG.AP) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    s.pilih[kod] = nama; s.bil += 1;
    var h = Sv.applyEffects({ ap: -CONFIG.AP }, { kiraTindakan: true, patch: { sokong: s }, log: { tindakan: 'sokong_calon', nama: 'Menyokong ' + nama + ' (' + pt.jawatan + ')', peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Anda menyokong ' + nama + ' bagi jawatan ' + pt.jawatan + '. Kekuatan calon +' + bonus(p) + '.' } : { ok: false, ralat: h.ralat };
  }
  /** Bulanan (calendar.js): putuskan pertandingan yang disokong apabila musimnya tamat (atau Disember). */
  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !p.sokong || p.sokong.tahun !== p.tahun) { return { peristiwa: ev }; }
    var s = getSk(p), kes = { ip: 0, reputasi: 0 }, ubah = false, npc = null, og = OG(), Dis = Number(p.bulan) === 12;
    senarai(p).forEach(function (pt) {
      if (!pt.pilih || pt.keputusan || !(pt.tamat || Dis)) { return; }
      var rg = benih(String(p.id || p.nama) + '|keputusan|' + p.tahun + '|' + pt.kod), jum = pt.calon.reduce(function (t, c) { return t + c.kekuatan; }, 0), x = rg() * jum, men = pt.calon[0];
      for (var i = 0; i < pt.calon.length; i++) { x -= pt.calon[i].kekuatan; if (x <= 0) { men = pt.calon[i]; break; } }
      var menang = men.nama === pt.pilih; s.keputusan[pt.kod] = { pemenang: men.nama, disokong: pt.pilih, menang: menang }; ubah = true;
      if (menang) {
        kes.ip += CONFIG.MENANG.ip; kes.reputasi += CONFIG.MENANG.reputasi; s.hubungan[men.nama] = clamp(hubungan(s, men.nama) + CONFIG.MENANG.hubungan, 0, 100);
        ev.push({ jenis: 'sokong', mesej: pt.jawatan + ': ' + men.nama + ' MENANG (calon anda). IP +' + CONFIG.MENANG.ip + ', Reputasi +' + CONFIG.MENANG.reputasi + '. ' + men.nama + ' kini sekutu anda.' });
      } else {
        s.hubungan[men.nama] = clamp(hubungan(s, men.nama) + CONFIG.KALAH.hubungan, 0, 100);
        ev.push({ jenis: 'sokong', mesej: pt.jawatan + ': ' + men.nama + ' menang. Anda menyokong ' + pt.pilih + ': Hubungan dengan ' + pt.jawatan + ' ' + CONFIG.KALAH.hubungan + '.' });
      }
      if (og && og.kemasKeputusan) { var pp = npc ? Object.assign({}, p, { npc: npc }) : p; npc = og.kemasKeputusan(pp, pt.kod, pt.calon.map(function (c) { return { nama: c.nama, menang: c.nama === men.nama }; })) || npc; }
    });
    if (ubah) { var patch = { sokong: s }; if (npc) { patch.npc = npc; } Sv.applyEffects(kes, { kiraTindakan: false, patch: patch }); }
    return { peristiwa: ev };
  }
  /** Bonus kekuatan pemain dalam pemilihan sendiri daripada sekutu (dipanggil oleh election.js). */
  function bonusSekutu(p) { var h = p && p.sokong && p.sokong.hubungan ? p.sokong.hubungan : {}; return Math.min(CONFIG.SEKUTU.maks, Object.keys(h).filter(function (n) { return h[n] >= CONFIG.SEKUTU.ambang; }).length); }

  return { CONFIG: CONFIG, getSk: getSk, senarai: senarai, ringkas: ringkas, sokong: sokong, prosesBulan: prosesBulan, bonusSekutu: bonusSekutu };
});
/* js/sokong-ui.js */
;/* ==========================================================================
   Nusa Politik — js/sokong-ui.js   (v14.8, maklum balas baris 50)
   Kad "🗳️ Pertandingan Lain" (tab Pemilihan). Logik dalam js/sokong.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var SK = W.MyPolitikSokong, S = W.MyPolitikSave;
  if (!SK || !S) { return; }
  var esc = W.NusaAsas.esc;
  function UI() { return W.NusaUI || {}; }
  function kad(p) {
    try {
      var s = SK.senarai(p); if (!s.length) { return ''; }
      var r = SK.ringkas(p), penuh = r.bil >= r.had, apK = (Number(p.ap) || 0) < r.ap;
      var h = '<section class="card sk-kad"><h2 class="card__title" style="margin:0 0 4px">🗳️ Pertandingan Lain</h2>' +
        '<p class="note">Lihat calon jawatan yang anda tidak bertanding. Sokong seorang calon setiap jawatan (' + r.ap + ' AP, kekuatan calon +' + r.bonus + '). Sokongan tahun ini: ' + r.bil + '/' + r.had + '.</p>';
      s.forEach(function (pt) {
        h += '<div class="sk-pt' + (pt.pilih ? ' is-on' : '') + '"><h3><span>' + esc(pt.jawatan) + '</span><small>' + pt.calon.length + ' calon</small></h3>';
        pt.calon.forEach(function (c) {
          var ket = [c.penyandang ? 'Penyandang' : 'Pencabar']; if (c.pesaing) { ket.push('Pesaing utama anda'); } if (c.hubungan !== 50) { ket.push('Hubungan ' + c.hubungan + '/100'); }
          var boleh = !pt.pilih && !pt.keputusan && !pt.tamat && !c.pesaing && !penuh && !apK;
          h += '<div class="sk-cl"><div class="sk-n"><b>' + esc(c.nama) + (c.disokong ? ' <span class="sk-tag">Disokong</span>' : '') + '</b><small>' + esc(ket.join(' · ')) + '</small></div>' +
            '<div class="prkl-bar sk-bar" title="' + c.peluang + '%"><i style="width:' + c.peluang + '%"></i></div>' +
            (c.disokong ? '<button type="button" class="btn btn--sm" disabled>✔ Disokong</button>' : '<button type="button" class="btn btn--sm" data-sk="' + esc(pt.kod) + '" data-sk-nama="' + esc(c.nama) + '"' + (boleh ? '' : ' disabled') + '>Sokong</button>') + '</div>';
        });
        if (pt.keputusan) { h += '<small class="note">Keputusan: ' + esc(pt.keputusan.pemenang) + ' menang' + (pt.keputusan.menang ? ' (calon anda).' : '.') + '</small>'; }
        h += '</div>';
      });
      return h + '<small class="note">Bar ialah anggaran peluang (tinjauan dalaman), bukan keputusan pasti. Keputusan diumumkan apabila musim peringkat itu tamat.</small></section>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-sk]') : null; if (!b || b.disabled) { return; }
    var r = SK.sokong(b.getAttribute('data-sk'), b.getAttribute('data-sk-nama'));
    if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (UI().render) { UI().render(); }
  });
  W.MyPolitikSokongUI = { kad: kad };
})(window);
/* js/gerakan.js */
;/* ==========================================================================
   Nusa Politik — js/gerakan.js   (v14.10, maklum balas baris 49, mockup dipersetujui)
   Gerakan Parti Negeri: naikkan Kekuatan Parti di negeri yang lemah.
     - Akses: jawatan Pusat (Presiden dsb.) = semua negeri operasi parti; Ketua Bahagian = negeri sendiri sahaja.
     - Program: Jelajah Negeri (3 AP, RM 10,000, +3, bulanan), Buka Cawangan Baharu (RM 20,000, +2 tidak susut,
       Ahli +150, sekali setahun setiap negeri), Program Komuniti & Media Tempatan (2 AP, RM 5,000, +2, bulanan).
     - Negeri Lemah (< 40) naik x1.5. Had Gerakan +15 setiap negeri. Bonus biasa susut 1 setiap 3 bulan.
     - Kesan: peta (Kekuatan Parti dan Sokongan), PRU (+1 kerusi Parlimen setiap 5 mata di negeri Lemah/Swing, maks +10),
       PRN / kerajaan negeri dan undi kerusi pemain dalam negeri itu (+1 setiap 5 mata).
   ANDAIAN: semua angka ialah angka permainan.
   State: p.gerakan = { n: { kod: { b, t, ahli, jl, pk, cw } }, susut: idx }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikGerakan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function MP() { return modul('MyPolitikMap', 'map.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return o === undefined || o === null ? o : JSON.parse(JSON.stringify(o)); }

  var CONFIG = {
    HAD: 15, LEMAH: 40, KUBU: 60, GANDA_LEMAH: 1.5, SUSUT_BULAN: 3, PER_KERUSI: 5, MAKS_KERUSI: 10, AKAR: { mula: 10, had: 20, kerusi: 6 },   // v17.29 (baris 405, 433): Asas naik kekal
    PROGRAM: {
      jelajah: { nama: '🚌 Jelajah Negeri', ap: 3, myr: 10000, mata: 3, kekerapan: 'bulanan' },
      cawangan: { nama: '🏠 Buka Cawangan Baharu', ap: 0, myr: 20000, mata: 2, tetap: true, ahli: 150, kekerapan: 'tahunan' },
      komuniti: { nama: '🤝 Program Komuniti & Media Tempatan', ap: 2, myr: 5000, mata: 2, kekerapan: 'bulanan' }
    }
  };
  var SABAH = /^(PBRS|PBS|UPKO|LDP|PHRS|PCS|GAGASAN)$/, SARAWAK = /^(PBB|PRS|SUPP|PDP|PSB)$/;

  function getG(p) { var g = p && p.gerakan && typeof p.gerakan === 'object' ? salin(p.gerakan) : {}; g.n = g.n || {}; return g; }
  function rekod(g, kod) { var x = g.n[kod] || {}; x.b = Number(x.b) || 0; x.t = Number(x.t) || 0; x.ahli = Number(x.ahli) || 0; g.n[kod] = x; return x; }
  /** Jumlah mata Gerakan bagi negeri (kod peta). */
  function mata(p, kod) { var x = p && p.gerakan && p.gerakan.n && p.gerakan.n[kod]; return x ? clamp((Number(x.b) || 0) + (Number(x.t) || 0), 0, had(p, kod)) : 0; }
  /** v17.29: Asas yang bertambah kekal kerana Gerakan dikekalkan tinggi (+1 setiap 3 bulan, maksimum +20). */
  function akar(p, kod) { var x = p && p.gerakan && p.gerakan.n && p.gerakan.n[kod]; return x ? clamp(Number(x.a) || 0, 0, CONFIG.AKAR.had) : 0; }
  /** Gerakan + Asas tambahan: digunakan oleh undi, kerusi dan peta. */
  function mataPenuh(p, kod) { return mata(p, kod) + akar(p, kod); }
  /** v16.82: parti kecil: had Gerakan dan asas kubu ikut kejayaan di negeri itu (js/parti-kecil.js). */
  function PKc() { return modul('MyPolitikPartiKecil', 'parti-kecil.js'); }
  function had(p, kod) { var M = PKc(); return M && p ? M.had(p, kod) : CONFIG.HAD; }
  function ahliTambah(p, kod) { var x = p && p.gerakan && p.gerakan.n && p.gerakan.n[kod]; return x ? Number(x.ahli) || 0 : 0; }
  function kodNegeri(nama) { var m = MP(); var d = m && m.padanNegeri ? m.padanNegeri(nama) : null; return d ? d.kod : null; }
  function negeriOperasi(p) {
    var m = MP(), semua = m && m.NEGERI14 ? m.NEGERI14 : [];
    if (SARAWAK.test(p.parti || '')) { return semua.filter(function (n) { return n.kod === 'sarawak'; }); }
    if (SABAH.test(p.parti || '')) { return semua.filter(function (n) { return n.kod === 'sabah'; }); }
    if (/^(UMNO|MCA|MIC|PPP)$/.test(p.parti || 'UMNO')) { return semua.filter(function (n) { return n.kod !== 'sarawak'; }); }   // v17.21: BN tidak bertanding di Sarawak; parti lain di semua negeri
    return semua;
  }
  function asas(p, kod) { return asasMula(p, kod) + akar(p, kod); }
  function asasMula(p, kod) { var m = MP(), M = PKc(); return (m && m.asasNegeri ? Math.round(m.asasNegeri(p.parti || null, kod, 'peta|' + p.id)) : 50) + (M ? M.kubu(p, kod) : 0); }
  function status(n) { return n < CONFIG.LEMAH ? 'Lemah' : n < CONFIG.KUBU ? 'Swing' : 'Kubu'; }
  /** Akses: 'semua' (jawatan Pusat), 'negeri' (Ketua Bahagian: negeri sendiri), atau null. */
  function akses(p) {
    var j = J(), list = j && j.getJawatan ? j.getJawatan(p) : (p.jawatanList || []);
    if (list.some(function (x) { return x && (x.peringkat === 'pusat' || x.peringkat === 'pau' || (Number(x.pangkat) || 0) >= 8); })) { return 'semua'; }
    if (list.some(function (x) { return x && x.peringkat === 'bahagian' && (Number(x.pangkat) || 0) >= 7; })) { return 'negeri'; }
    return null;
  }
  function luar(p) { var SL = modul('MyPolitikSelepas', 'selepas.js'); return !!(SL && SL.luarPolitik && SL.luarPolitik(p)); }

  /** Senarai negeri untuk kad: { kod, nama, asas, gerakan, jumlah, status, boleh } */
  function senarai(p) {
    if (!p || p.tamat) { return { akses: null, negeri: [] }; }
    var ak = luar(p) ? null : akses(p), rumah = kodNegeri(p.negeri);
    return { akses: ak, rumah: rumah, negeri: negeriOperasi(p).map(function (n) {
      var a = asas(p, n.kod), g = mata(p, n.kod), xk = (p.gerakan && p.gerakan.n && p.gerakan.n[n.kod]) || {}, kk = Math.min(g, Number(xk.t) || 0), j = clamp(a + g, 0, 100);
      return { kod: n.kod, nama: n.nama, asas: a, akar: akar(p, n.kod), gerakan: g, kekal: kk, sementara: g - kk, had: had(p, n.kod), jumlah: j, status: status(j), lemah: a < CONFIG.LEMAH, boleh: ak === 'semua' || (ak === 'negeri' && n.kod === rumah) };
    }) };
  }
  /** v16.21: kenaikan sebenar satu program di negeri itu (negeri lemah x1.5, had Gerakan). */
  function naik(n, jenis) { var d = CONFIG.PROGRAM[jenis], x = Math.round(d.mata * (n.lemah ? CONFIG.GANDA_LEMAH : 1)); var h = n.had || CONFIG.HAD; return n.gerakan >= h ? x : Math.min(x, h - n.gerakan); }
  function KPt() { return modul('MyPolitikKewanganParti', 'kewangan-parti.js'); }   // v16.40
  /** dariParti: Presiden membayar dengan dana parti (js/kewangan-parti.js). */
  function semakProgram(p, kod, jenis, dariParti) {
    var d = CONFIG.PROGRAM[jenis]; if (!d) { return { boleh: false, sebab: 'Program tidak sah.' }; }
    var sn = senarai(p), n = sn.negeri.filter(function (x) { return x.kod === kod; })[0];
    if (!sn.akses) { return { boleh: false, sebab: 'Perlu jawatan Ketua Bahagian atau jawatan Pusat.' }; }
    if (!n || !n.boleh) { return { boleh: false, sebab: 'Ketua Bahagian hanya boleh menggerakkan negeri sendiri.' }; }
    var x = (p.gerakan && p.gerakan.n && p.gerakan.n[kod]) || {}, kini = idx(p);
    if (jenis === 'jelajah' && x.jl === kini) { return { boleh: false, sebab: 'Sudah dibuat bulan ini.' }; }
    if (jenis === 'komuniti' && x.pk === kini) { return { boleh: false, sebab: 'Sudah dibuat bulan ini.' }; }
    if (jenis === 'cawangan' && x.cw === p.tahun) { return { boleh: false, sebab: 'Sekali setahun bagi setiap negeri.' }; }
    if (n.gerakan >= (n.had || CONFIG.HAD)) { return { boleh: false, sebab: 'Had Gerakan +' + (n.had || CONFIG.HAD) + ' dicapai.' }; }
    if ((Number(p.ap) || 0) < d.ap) { return { boleh: false, sebab: 'AP tidak mencukupi.' }; }
    var kos = S().kosSebenar ? S().kosSebenar(p, d.myr) : d.myr;
    if (dariParti) { var gp = KPt() ? KPt().guna(p, d.myr) : { sebab: 'Hanya Presiden parti.' }; return gp.sebab ? { boleh: false, sebab: gp.sebab } : { boleh: true, kos: 0, n: n, kparti: gp.kparti }; }
    if ((Number(p.myr) || 0) < kos) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, kos: kos, n: n };
  }
  function jalankan(kod, jenis, dariParti) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p || p.tamat) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var s = semakProgram(p, kod, jenis, dariParti); if (!s.boleh) { return { ok: false, ralat: s.sebab }; }
    var d = CONFIG.PROGRAM[jenis], g = getG(p), x = rekod(g, kod), kini = idx(p);
    var tambah = naik(s.n, jenis);
    if (d.tetap) { x.t += tambah; } else { x.b += tambah; }
    if (d.ahli) { x.ahli += d.ahli; }
    if (jenis === 'jelajah') { x.jl = kini; } else if (jenis === 'komuniti') { x.pk = kini; } else { x.cw = p.tahun; }
    if (g.susut == null) { g.susut = kini; }
    var h = Sv.applyEffects({ ap: -d.ap, myr: -s.kos }, { kiraTindakan: true, patch: s.kparti ? { gerakan: g, kparti: s.kparti } : { gerakan: g }, log: { tindakan: 'gerakan_' + jenis, nama: d.nama.replace(/^\S+ /, '') + ': ' + s.n.nama + ' (Kekuatan +' + tambah + ')', peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: d.nama.replace(/^\S+ /, '') + ' di ' + s.n.nama + ': Kekuatan Parti +' + tambah + (d.ahli ? ', Ahli +' + d.ahli : '') + '.' } : { ok: false, ralat: h.ralat };
  }
  /** Bulanan (calendar.js): bonus biasa susut 1 setiap 3 bulan. */
  function prosesBulan() { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.gerakan) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p || p.tamat || !p.gerakan) { return { peristiwa: [] }; }
    var g = getG(p), kini = idx(p); if (g.susut == null) { g.susut = kini; }
    if (kini - g.susut < CONFIG.SUSUT_BULAN) { return { peristiwa: [] }; }
    var ubah = false, ev = []; Object.keys(g.n).forEach(function (k) { var x = rekod(g, k); if (mata(p, k) >= CONFIG.AKAR.mula && (Number(x.a) || 0) < CONFIG.AKAR.had) { x.a = (Number(x.a) || 0) + 1; ubah = true; if (x.a % 5 === 0) { var nm = negeriOperasi(p).filter(function (z) { return z.kod === k; })[0]; ev.push({ jenis: 'gerakan', mesej: '🌱 Akar parti di ' + (nm ? nm.nama : k) + ' semakin kukuh: Asas +' + x.a + ' berbanding asal.' }); } } if (x.b > 0) { x.b -= 1; ubah = true; } }); g.susut = kini;
    Sv.applyEffects({}, { kiraTindakan: false, patch: { gerakan: g } });
    return { peristiwa: ev };
  }
  /** Bonus kerusi Parlimen parti dalam PRU: +1 setiap 5 mata di negeri Lemah/Swing, maks +10. */
  function bonusKerusi(p) {
    if (!p || !p.gerakan || (PKc() && PKc().kecil(p))) { return 0; }   // v16.82: parti kecil dikira dalam js/parti-kecil.js
    var t = 0, a = 0; negeriOperasi(p).forEach(function (n) { if (asasMula(p, n.kod) < CONFIG.KUBU) { t += Math.floor(mata(p, n.kod) / CONFIG.PER_KERUSI); a += Math.floor(akar(p, n.kod) / CONFIG.PER_KERUSI); } });
    return Math.min(CONFIG.MAKS_KERUSI, t) + Math.min(CONFIG.AKAR.kerusi, a);
  }
  /** Bonus negeri pemain (undi kerusi sendiri +1% dan peluang kerajaan negeri +1% setiap 5 mata). */
  function bonusNegeriPemain(p) { var k = p ? kodNegeri(p.negeri) : null; var WNg = p && p.wakilMB ? modul('MyPolitikWakilNegeri', 'wakil-negeri.js') : null; return k ? Math.floor(mataPenuh(p, k) / CONFIG.PER_KERUSI) + (WNg ? WNg.undi(p) : 0) : 0; }   // v17.32: prestasi ketua kerajaan negeri pilihan Presiden

  return { negeriOperasi: negeriOperasi, had: had, CONFIG: CONFIG, getG: getG, mata: mata, akar: akar, mataPenuh: mataPenuh, ahliTambah: ahliTambah, akses: akses, senarai: senarai, naik: naik, semakProgram: semakProgram, jalankan: jalankan,
    prosesBulan: prosesBulan, bonusKerusi: bonusKerusi, bonusNegeriPemain: bonusNegeriPemain, status: status, kodNegeri: kodNegeri };
});
/* js/gerakan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/gerakan-ui.js   (v14.10, maklum balas baris 49)
   Kad "📣 Gerakan Parti Negeri" (tab Tindakan). Logik dalam js/gerakan.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var G = W.MyPolitikGerakan, S = W.MyPolitikSave;
  if (!G || !S) { return; }
  var pilih = null;
  var esc = W.NusaAsas.esc;
  function UI() { return W.NusaUI || {}; }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  var KLAS = { Lemah: 'gk-lemah', Swing: 'gk-swing', Kubu: 'gk-kubu' };
  function kad(p) {
    try {
      var sn = G.senarai(p); if (!sn.negeri.length) { return ''; }
      var C = G.CONFIG, h = '<section class="card gk-kad"><h2 class="card__title" style="margin:0 0 4px">📣 Gerakan Parti Negeri</h2>';
      if (!sn.akses) { return h + '<p class="note">Naikkan Kekuatan Parti di negeri yang lemah. Perlu jawatan Ketua Bahagian (negeri sendiri) atau jawatan Pusat (semua negeri).</p></section>'; }
      h += '<p class="note">' + (sn.akses === 'semua' ? 'Jawatan Pusat: semua negeri.' : 'Ketua Bahagian: negeri sendiri sahaja.') + ' Klik negeri untuk program. Asas + Gerakan = Jumlah Kekuatan Parti.</p>';
      var sel = sn.negeri.filter(function (n) { return n.kod === pilih; })[0] || sn.negeri.filter(function (n) { return n.kod === sn.rumah; })[0] || sn.negeri[0];
      h += '<table class="gk-jad"><thead><tr><th>Negeri</th><th>Asas</th><th>Gerakan</th><th>Jumlah</th><th>Status</th></tr></thead><tbody>' + sn.negeri.map(function (n) {
        return '<tr data-gk-negeri="' + esc(n.kod) + '" class="' + (n === sel ? 'is-on' : '') + (n.boleh ? '' : ' is-kunci') + '"><td>' + esc(n.nama) + (n.kod === sn.rumah ? ' ★' : '') + '</td><td>' + n.asas + (n.akar ? ' <small class="gk-plus" data-i18n-skip>+' + n.akar + '</small>' : '') + '</td><td' + (n.gerakan ? ' class="gk-plus"' : '') + '>' + (n.gerakan ? '+' + n.gerakan : '0') + '</td><td><b>' + n.jumlah + '</b></td><td><span class="gk-st ' + KLAS[n.status] + '">' + n.status + '</span></td></tr>';
      }).join('') + '</tbody></table>';
      h += '<div class="gk-pilih"><h3>' + esc(sel.nama) + '</h3><div class="jm-meter__t"><span>Kekuatan Parti</span><b>' + sel.asas + ' + ' + sel.gerakan + ' = ' + sel.jumlah + ' / 100</b></div>' +
        '<div class="prkl-bar gk-bar"><i style="width:' + sel.asas + '%"></i><u style="left:' + sel.asas + '%;width:' + sel.gerakan + '%"></u></div>' +
        '<p class="note" style="margin:4px 0">🌱 <span>Kekalkan Gerakan +' + C.AKAR.mula + ' ke atas: Asas naik +1 setiap ' + C.SUSUT_BULAN + ' bulan dan tidak susut (maks +' + C.AKAR.had + ').</span> <b data-i18n-skip>+' + sel.akar + ' / ' + C.AKAR.had + '</b></p>' +
        (sel.gerakan ? '<div class="note" style="margin:4px 0 0"><span>Gerakan kekal +' + sel.kekal + '</span> · <span>Gerakan sementara +' + sel.sementara + '</span></div>' : '') +
        '<small class="note">Had Gerakan +' + sel.had + (sel.had !== C.HAD || (W.MyPolitikPartiKecil && W.MyPolitikPartiKecil.kecil(p)) ? ' di negeri ini.' : ' setiap negeri.') + ' Susut 1 setiap ' + C.SUSUT_BULAN + ' bulan. Negeri lemah naik lebih cepat (×' + C.GANDA_LEMAH + ').</small>';
      var KP = W.MyPolitikKewanganParti, kp = KP ? KP.keadaan(p) : null; kp = kp && kp.urus ? kp : null;   // v16.40 (baris 142)
      if (kp) { h += '<div class="kv"><span>🏦 Dana parti</span><b>' + rm(kp.dana) + '</b></div>'; }
      Object.keys(C.PROGRAM).forEach(function (k) {
        var d = C.PROGRAM[k], s = G.semakProgram(p, sel.kod, k);
        var info = (d.ap ? d.ap + ' AP, ' : '') + rm(d.myr) + ' · Kekuatan +' + G.naik(sel, k) + (d.tetap ? ' (tidak susut)' : '') + (d.ahli ? ' · Ahli +' + d.ahli : '') + ' · ' + (d.kekerapan === 'bulanan' ? 'bulanan' : 'sekali setahun');
        h += '<div class="prkl-act"><div><b>' + esc(d.nama) + '</b><small>' + esc(info) + '</small>' + (s.boleh ? '' : '<small class="gk-sebab">' + esc(s.sebab) + '</small>') + '</div><button type="button" class="btn btn--sm' + (k === 'jelajah' ? ' btn--primary' : '') + '" data-gk="' + k + '" data-gk-kod="' + esc(sel.kod) + '"' + (s.boleh ? '' : ' disabled') + '>' + (k === 'jelajah' ? 'Jelajah' : k === 'cawangan' ? 'Buka' : 'Anjurkan') + '</button></div>';
        if (kp) { var sP = G.semakProgram(p, sel.kod, k, true); h += '<button type="button" class="btn btn--sm btn--block" style="margin:0 0 8px" data-gk="' + k + '" data-gk-parti data-gk-kod="' + esc(sel.kod) + '"' + (sP.boleh ? '' : ' disabled') + '>🏦 Guna dana parti</button>'; }
      });
      h += '<small class="note">Kesan: Kekuatan Parti di peta; PRU +1 kerusi Parlimen setiap ' + C.PER_KERUSI + ' mata di negeri Lemah/Swing (maks +' + C.MAKS_KERUSI + '); negeri anda: undi kerusi dan peluang kerajaan negeri +1% setiap ' + C.PER_KERUSI + ' mata.</small></div>';
      return h + '</section>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('click', function (ev) {
    var r = ev.target && ev.target.closest ? ev.target.closest('[data-gk-negeri]') : null;
    if (r) { pilih = r.getAttribute('data-gk-negeri'); if (UI().render) { UI().render(); } return; }
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-gk]') : null; if (!b || b.disabled) { return; }
    var h = G.jalankan(b.getAttribute('data-gk-kod'), b.getAttribute('data-gk'), b.hasAttribute('data-gk-parti'));
    if (UI().toast) { UI().toast(h.ok ? h.mesej : h.ralat, h.ok ? 'ok' : 'ralat'); }
    if (UI().render) { UI().render(); }
  });
  W.NusaGerakan_UI = { kad: kad };
})(window);
/* js/dewan.js */
;/* ==========================================================================
   Nusa Politik — js/dewan.js   (v7.55)
   Enjin Sistem Dewan Rakyat & Usul Parlimen:
     1. Kerusi Dewan Rakyat (222; majoriti 112) mengikut gabungan; kestabilan gabungan kerajaan;
     2. Bentang RUU (12 RUU dalam 6 kategori) dan Bajet Negara; lobi MP; undian;
     3. Usul Undi Tidak Percaya (3 hari; gagal = kerajaan tumbang, PRU mengejut);
     4. Soal Jawab Lisan bulanan (diplomatik / defensif / agresif).
   State: p.dewan = { undi, tp, soalan, laras, sesi, bajetTahun, tpTerakhir, sejarah }
   Andaian (laras dalam CONFIG): semua angka ialah anggaran permainan; bukan data Parlimen sebenar.
   Versi DUN (Dewan Undangan Negeri) menyusul.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikDewan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function cukup(p, n) { var s = S(); return s && s.cukupDana ? s.cukupDana(p, n) : (Number(p.myr) || 0) >= n; }   // v8.0: kos ikut tahap kesukaran
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function PAP() { return root.NusaPaparan || null; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }
  function antara(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }

  var CONFIG = {
    JUMLAH: 222, AMBANG: 112,
    SESI: [3, 7, 10], BULAN_BAJET: 10,                       // bulan sidang Dewan; Bajet dibentang bulan 10
    LOBI_MAKS: 4, AP_LOBI: 1,                                // v14.62: had lobi 6 -> 4
    WHIP: { asas: 0.9, kontroversi: 0.6, stabil: 500, min: 0.75, maks: 0.97 }, ATAS_JULAT: [0.25, 0.65],   // v14.62: MP kerajaan ikut Whip; atas pagar sokong 25-65%
    DEFENSIF: { min: 0.3, maks: 0.85, jaya: 8 },
    ATAS_SOKONG: 0.30,                                        // anggaran bahagian MP atas pagar yang mengundi sokong
    LULUS: { ip: 200, rating: 15, kestabilan: 5 },
    GAGAL: { rating: -20, kestabilan: -15, tekanan: 8 },
    GAGAL_BAJET: { rating: -30, kestabilan: -25, tekanan: 15 },
    TP: { TUNGGAL: { asas: 0.05, min: 0.05, maks: 0.12 }, AMBANG: 30, HARI: 3, MANDAT: 12, JEDA_BULAN: 12, GOYAH_ASAS: 0.42, BAHAGIAN_GOYAH: 0.25, SELAMAT: { rating: 10, kestabilan: 25, tekanan: -10 } },
    SOALAN_PELUANG: 0.6, SOALAN_DIAM: { rating: -4, tekanan: 5 },
    KESTABILAN_SUSUT: 3
  };

  /* ---------- Data: kategori & RUU ---------- */
  var KATEGORI = {
    ekonomi:    { nama: 'Ekonomi & Kewangan', kata: /Kewangan|Ekonomi|Pelaburan|Perdagangan|Usahawan|Perladangan|Komoditi|Pertanian|Sumber Manusia|Kos Sara/i },
    pendidikan: { nama: 'Pendidikan & Belia', kata: /Pendidikan|Belia|Digital|Sains|Komunikasi|Teknologi/i },
    kesihatan:  { nama: 'Kesihatan & Kebajikan', kata: /Kesihatan|Wanita|Keluarga|Perpaduan|Agama|Masyarakat|Kebajikan/i },
    alam:       { nama: 'Alam Sekitar & Tenaga', kata: /Sumber Asli|Alam|Tenaga|Kelestarian/i },
    infra:      { nama: 'Infrastruktur & Pengangkutan', kata: /Pengangkutan|Kerja Raya|Tempatan|Luar Bandar|Pelancongan|Wilayah|Sabah/i },
    integriti:  { nama: 'Integriti & Tadbir Urus', kata: /Undang|Reformasi|Dalam Negeri|Luar Negeri|Pertahanan|JPM|Integriti/i }
  };
  var ORDER_KATEGORI = ['ekonomi', 'pendidikan', 'kesihatan', 'alam', 'infra', 'integriti'];

  /* asas = bahagian MP kerajaan yang sokong sejak awal; silang = bahagian MP pembangkang yang berminat (atas pagar); ekstra = ganjaran kecil jika lulus */
  var RUU = [
    { id: 'ruu_cukai',        kategori: 'ekonomi',    tajuk: 'RUU Cukai Barang dan Perkhidmatan (Pindaan)', huraian: 'Pindaan kadar dan pengecualian cukai.', asas: 0.72, silang: 0.02, ekstra: { akarUmbi: -2 } },
    { id: 'ruu_dana',         kategori: 'ekonomi',    tajuk: 'RUU Dana Pelaburan Strategik', huraian: 'Dana pelaburan kerajaan untuk sektor strategik.', asas: 0.78, silang: 0.05, ekstra: {} },
    { id: 'ruu_digital',      kategori: 'pendidikan', tajuk: 'RUU Pendidikan Digital', huraian: 'Kurikulum dan infrastruktur digital sekolah.', asas: 0.82, silang: 0.06, ekstra: {} },
    { id: 'ruu_pinjaman',     kategori: 'pendidikan', tajuk: 'RUU Skim Pinjaman Belia', huraian: 'Pinjaman pendidikan dan usahawan belia.', asas: 0.85, silang: 0.10, ekstra: { akarUmbi: 2 } },
    { id: 'ruu_wargaemas',    kategori: 'kesihatan',  tajuk: 'RUU Skim Perlindungan Kesihatan Warga Emas', huraian: 'Perlindungan kesihatan untuk warga emas.', asas: 0.88, silang: 0.15, ekstra: { akarUmbi: 3 } },
    { id: 'ruu_tembakau',     kategori: 'kesihatan',  tajuk: 'RUU Kawalan Tembakau', huraian: 'Had penjualan dan pengiklanan.', asas: 0.80, silang: 0.08, ekstra: { reputasi: 1 } },
    { id: 'ruu_awam',         kategori: 'infra',      tajuk: 'RUU Pengangkutan Awam Bersepadu', huraian: 'Penyelarasan pengangkutan awam seluruh negara.', asas: 0.86, silang: 0.10, ekstra: {} },
    { id: 'ruu_jalan',        kategori: 'infra',      tajuk: 'RUU Projek Jalan Luar Bandar', huraian: 'Peruntukan khas jalan luar bandar.', asas: 0.90, silang: 0.12, ekstra: { akarUmbi: 2 } },
    { id: 'ruu_tenaga',       kategori: 'alam',       tajuk: 'RUU Tenaga Boleh Baharu', huraian: 'Insentif tenaga solar dan hidro.', asas: 0.82, silang: 0.07, ekstra: {} },
    { id: 'ruu_sisa',         kategori: 'alam',       tajuk: 'RUU Pengurusan Sisa Pepejal', huraian: 'Pengasingan dan pelupusan sisa.', asas: 0.84, silang: 0.08, ekstra: {} },
    { id: 'ruu_politik',      kategori: 'integriti',  tajuk: 'RUU Pembiayaan Politik', huraian: 'Kawalan sumbangan dan perbelanjaan parti.', asas: 0.62, silang: 0.12, ekstra: { reputasi: 3 } },
    { id: 'ruu_sprm',         kategori: 'integriti',  tajuk: 'RUU Pindaan Akta SPRM', huraian: 'Memperkukuh kuasa dan kebebasan SPRM.', asas: 0.66, silang: 0.15, ekstra: { reputasi: 3 } },
    /* v16.78 (baris 316): sepuluh RUU baharu; DUN menggunakannya sebagai Enakmen */
    { id: 'ruu_gaji', kategori: 'ekonomi', tajuk: 'RUU Gaji Minimum (Pindaan)', huraian: 'Gaji minimum disemak setiap dua tahun.', asas: 0.70, silang: 0.12, ekstra: { akarUmbi: 3 } },
    { id: 'ruu_pks', kategori: 'ekonomi', tajuk: 'RUU Bantuan Peniaga Kecil', huraian: 'Geran dan pinjaman mudah untuk peniaga kecil.', asas: 0.88, silang: 0.14, ekstra: { akarUmbi: 2 } },
    { id: 'ruu_makan', kategori: 'pendidikan', tajuk: 'RUU Makanan Percuma di Sekolah', huraian: 'Sarapan percuma untuk murid sekolah rendah.', asas: 0.84, silang: 0.16, ekstra: { akarUmbi: 3 } },
    { id: 'ruu_tvet', kategori: 'pendidikan', tajuk: 'RUU Latihan Kemahiran Kebangsaan', huraian: 'Menyatukan semua institut kemahiran.', asas: 0.83, silang: 0.09, ekstra: {} },
    { id: 'ruu_mental', kategori: 'kesihatan', tajuk: 'RUU Kesihatan Mental', huraian: 'Kaunseling di setiap klinik kerajaan.', asas: 0.86, silang: 0.14, ekstra: { reputasi: 1 } },
    { id: 'ruu_oku', kategori: 'kesihatan', tajuk: 'RUU Hak Orang Kurang Upaya', huraian: 'Kemudahan awam mesti mesra OKU.', asas: 0.90, silang: 0.18, ekstra: { reputasi: 1 } },
    { id: 'ruu_air', kategori: 'infra', tajuk: 'RUU Bekalan Air Bersih', huraian: 'Menggantikan paip lama di semua negeri.', asas: 0.87, silang: 0.12, ekstra: { akarUmbi: 2 } },
    { id: 'ruu_hutan', kategori: 'alam', tajuk: 'RUU Perlindungan Hutan Simpan', huraian: 'Hutan simpan tidak boleh ditukar guna tanpa kelulusan Dewan.', asas: 0.70, silang: 0.15, ekstra: { reputasi: 2 } },
    { id: 'ruu_maklumat', kategori: 'integriti', tajuk: 'RUU Kebebasan Maklumat', huraian: 'Rakyat boleh meminta dokumen kerajaan.', asas: 0.58, silang: 0.18, ekstra: { reputasi: 3 } },
    { id: 'ruu_perolehan', kategori: 'integriti', tajuk: 'RUU Tender Terbuka Kerajaan', huraian: 'Projek besar mesti melalui tender terbuka.', asas: 0.64, silang: 0.16, ekstra: { reputasi: 3 } }
  ];
  function bajet(tahun) { return { id: 'bajet', kategori: 'bajet', tajuk: 'Bajet Negara ' + (Number(tahun) + 1), huraian: 'Peruntukan tahunan negara.', asas: 0.80, silang: 0.04, ekstra: {}, jenis: 'bajet' }; }
  function cariRUU(id, tahun) { if (id === 'bajet') { return bajet(tahun); } for (var i = 0; i < RUU.length; i++) { if (RUU[i].id === id) { return RUU[i]; } } return null; }

  /* ---------- Data: tindakan lobi ---------- */
  var LOBI = {
    atas_pagar:  { id: 'atas_pagar',  nama: 'Lobi MP atas pagar', huraian: 'RM 6,000 · +2 hingga +5 undi · tiada risiko', myr: 6000, ip: 0 },   // v14.62
    cdf:         { id: 'cdf',         nama: 'Tawar projek CDF kepada MP yang goyah', huraian: '-40 IP · +5 undi · 20% dilihat berpolitik (Reputasi -2)', myr: 0, ip: 40 },
    pembangkang: { id: 'pembangkang', nama: 'Rundingan dengan pembangkang (PH/PN)', huraian: 'RM 10,000 · +3 hingga +6 undi · peluang 35%', myr: 10000, ip: 0 }
  };
  var TP_TINDAK = {
    pujuk: { id: 'pujuk', nama: 'Pujuk MP gabungan yang goyah', huraian: 'RM 12,000 · +4 hingga +9 undi', myr: 12000, ip: 0 },
    janji: { id: 'janji', nama: 'Janji jawatan / portfolio', huraian: '-60 IP · +8 undi · risiko rombakan +10', myr: 0, ip: 60 },
    rayu:  { id: 'rayu',  nama: 'Rayuan kepada Presiden parti & rakan gabungan', huraian: '+3 hingga +8 undi mengikut hubungan gabungan', myr: 0, ip: 0 },
    tunggu: { id: 'tunggu', nama: 'Tunggu (tiada tindakan hari ini)', huraian: 'Hari berlalu', myr: 0, ip: 0 },
    bubar: { id: 'bubar', nama: 'Nasihatkan pembubaran Parlimen', huraian: 'Elak undian: Pilihan Raya Mengejut', myr: 0, ip: 0 }
  };

  /* ---------- Data: Soal Jawab Lisan ---------- */
  var SOALAN = [
    { id: 'q_kewangan', kategori: 'ekonomi', isu: 'kos sara hidup', soal: 'Yang Berhormat Menteri, mengapa harga barang terus naik sedangkan kerajaan berjanji mengawalnya? Adakah kementerian hilang kawalan?' },
    { id: 'q_pelaburan', kategori: 'ekonomi', isu: 'pelaburan asing', soal: 'Pelaburan asing dikatakan jatuh tahun ini. Apakah bukti dasar kementerian berjaya menarik pelabur?' },
    { id: 'q_pendidikan', kategori: 'pendidikan', isu: 'pendidikan luar bandar', soal: 'Mengapa peruntukan pendidikan luar bandar dipotong sedangkan prestasi sekolah di sana merosot? Adakah kementerian mengutamakan projek bandar?' },
    { id: 'q_belia', kategori: 'pendidikan', isu: 'pengangguran belia', soal: 'Ramai graduan masih menganggur. Apakah rancangan konkrit kementerian dan bila ia akan berhasil?' },
    { id: 'q_kesihatan', kategori: 'kesihatan', isu: 'waktu menunggu hospital', soal: 'Pesakit menunggu berjam-jam di hospital kerajaan. Adakah Menteri bersedia mengaku sistem gagal?' },
    { id: 'q_kebajikan', kategori: 'kesihatan', isu: 'bantuan kebajikan lewat', soal: 'Warga emas mengadu bantuan bulanan lewat berminggu-minggu. Siapa yang patut bertanggungjawab?' },
    { id: 'q_alam', kategori: 'alam', isu: 'pencemaran sungai', soal: 'Pencemaran sungai semakin teruk. Mengapa penguatkuasaan lemah terhadap kilang yang mencemar?' },
    { id: 'q_infra', kategori: 'infra', isu: 'projek tertangguh', soal: 'Beberapa projek jalan dan pengangkutan awam tertangguh bertahun-tahun. Apa alasan dan bila siap?' },
    { id: 'q_integriti', kategori: 'integriti', isu: 'integriti dan salah laku', soal: 'Terdapat dakwaan salah laku dalam agensi di bawah kementerian Yang Berhormat. Adakah Menteri akan meminta siasatan bebas?' },
    { id: 'q_projek', kategori: null, isu: 'pemberian projek', soal: 'Adakah benar projek diberi kepada syarikat berkaitan pemimpin kerajaan tanpa tender terbuka?' },
    { id: 'q_belanjawan', kategori: null, isu: 'perbelanjaan kementerian', soal: 'Mengapa perbelanjaan kementerian melebihi bajet sebanyak sepuluh peratus tahun lalu?' },
    { id: 'q_peruntukan', kategori: null, isu: 'peruntukan kawasan pembangkang', soal: 'Mengapa kawasan pembangkang menerima peruntukan jauh lebih sedikit daripada kawasan kerajaan?' },
    { id: 'q_kepimpinan', kategori: null, isu: 'kestabilan kerajaan', soal: 'Gabungan kerajaan dilihat retak. Adakah Menteri yakin kerajaan masih mempunyai majoriti?' },
    { id: 'q_rakyat', kategori: null, isu: 'bebanan rakyat', soal: 'Rakyat tertekan dengan kos hidup, sedangkan menteri menikmati elaun lumayan. Bagaimana Menteri mewajarkannya?' }
  ];
  var JAWAPAN = {
    diplomatik: { nama: 'Diplomatik', ikon: '🕊️', teks: 'Akui kebimbangan mengenai {isu} dan umum kajian semula.', kesan: { stress: 3, ip: 10, rating: 4 } },
    defensif:   { nama: 'Defensif',   ikon: '🛡️', teks: 'Pertahankan keputusan dengan angka dan rekod kementerian.', rawak: { p: 0.5, jaya: { stress: 6, rating: 2 }, gagal: { stress: 6, rating: -8 } } },
    agresif:    { nama: 'Agresif',    ikon: '🔥', teks: 'Serang balik rekod pembangkang semasa memerintah.', kesan: { stress: 9, ip: 30, rep: -3, kestabilan: -3 } }
  };
  function WK() { return modul('MyPolitikWakil', 'wakil.js'); }

  /* ---------- Keadaan ---------- */
  function dasar() { return { undi: null, tp: null, soalan: null, laras: 0, sesi: 0, bajetTahun: 0, tpTerakhir: -999, sejarah: [] }; }
  function getDewan(p) {
    var b = dasar(), d = p && p.dewan && typeof p.dewan === 'object' ? p.dewan : {};
    for (var f in b) { if (d[f] === undefined) { d[f] = b[f]; } }
    return d;
  }
  function simpan(d, kesan, opts) {
    opts = opts || {};
    var patch = { dewan: d };
    if (opts.patch) { for (var f in opts.patch) { patch[f] = opts.patch[f]; } }
    return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: patch, log: opts.log });
  }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function sejarahTambah(d, rekod) { d.sejarah = (d.sejarah || []).concat([rekod]).slice(-12); }

  /* ---------- Status pemain ---------- */
  var TAHAP_PARLIMEN = ['TIMBALAN_MENTERI', 'MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI'];
  var TAHAP_BENTANG = ['MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI'];
  function statusMP(p) { var P = PRU(); return !!(P && p && P.pegang && P.pegang(p, 'MP')); }
  function peranKabinet(p) { var K = KB(); return K ? K.getKabinet(p) : { hasGovernmentRole: false, roleLevel: 'NONE' }; }
  function menteriParlimen(p) { var k = peranKabinet(p); return !!(k.hasGovernmentRole && TAHAP_PARLIMEN.indexOf(k.roleLevel) >= 0); }
  /** Tab Dewan Rakyat dibuka untuk Ahli Parlimen atau Menteri/Timbalan Menteri persekutuan. */
  function aktif(p) { return !!p && !p.tamat && (statusMP(p) || menteriParlimen(p)); }
  function bolehBentang(p) { var k = peranKabinet(p); return !!(k.hasGovernmentRole && TAHAP_BENTANG.indexOf(k.roleLevel) >= 0); }

  /** Kerusi mengikut gabungan; null jika belum ada keputusan PRU. */
  function kerusi(p) {
    var A = PAP(); if (!A || !A.kerusiGabungan) { return fallbackKerusi(p); }
    var k = A.kerusiGabungan(p);
    if (!k && A.kemaskiniKerusi) { try { A.kemaskiniKerusi(p); p = S().loadPlayer(); k = A.kerusiGabungan(p); } catch (e) { /* abaikan */ } }
    return k || fallbackKerusi(p);
  }
  function fallbackKerusi(p) {
    var k = p && p.kerusiNasional; if (!k || typeof k.parti !== 'number') { return null; }
    var ph = Math.round(k.pembangkang * 0.6);
    return { jumlah: CONFIG.JUMLAH, ambang: CONFIG.AMBANG, BN: k.parti + k.rakan, rakan: k.rakan, PH: ph, PN: k.pembangkang - ph, LAIN: k.bebas, kerajaanBN: (k.parti + k.rakan) >= CONFIG.AMBANG, tahun: k.tahun, bulan: k.bulan };
  }
  /** v14.88 (maklum balas baris 70): kerajaan parti tunggal = parti pemain sendiri memegang majoriti (tanpa bergantung rakan gabungan). */
  function partiTunggal(p) { var k = kerusi(p); return !!(k && k.kerajaanBN && ((Number(k.BN) || 0) - (Number(k.rakan) || 0)) >= CONFIG.AMBANG); }
  function adaKerajaan(p) { var k = kerusi(p); return !!(k && k.kerajaanBN && (statusMP(p) || menteriParlimen(p))); }

  /** Kestabilan gabungan kerajaan (0-100): jurang majoriti, hubungan rakan gabungan, populariti, ditambah laras acara. */
  function kestabilan(p) {
    var k = kerusi(p), d = getDewan(p), P = PRU(), hub = 50, pop = 50, K = KB();
    if (P) { var pr = P.getPRU(p); hub = Number(pr.hubunganGabungan) || 50; }
    if (K) { var kb = K.getKabinet(p); if (kb.hasGovernmentRole) { pop = Number(kb.popularitiNasional) || 50; } }
    var margin = k ? (k.BN - CONFIG.AMBANG) : 0;
    return Math.round(clamp(50 + margin * 0.30 + (hub - 50) * 0.30 + (pop - 50) * 0.20 + (Number(d.laras) || 0), 0, 100));
  }
  function rating(p) { var k = peranKabinet(p); return k.hasGovernmentRole ? Number(k.governanceRating) : null; }

  /* ---------- Kategori & RUU boleh dibentang ---------- */
  function kategoriPemain(p) {
    var k = peranKabinet(p);
    if (k.roleLevel === 'PERDANA_MENTERI' || k.roleLevel === 'TIMBALAN_PM') { return ORDER_KATEGORI.slice(); }
    var KBx = KB(), dP = k.roleLevel === 'EXCO_NEGERI' && k.portfolioId && KBx && KBx.cariPortfolio ? KBx.cariPortfolio(k.portfolioId) : null;   // v13.69: kategori portfolio EXCO ditetapkan terus
    if (dP && dP.kategori && KATEGORI[dP.kategori]) { return [dP.kategori]; }
    var nama = String(k.portfolioName || '');
    for (var i = 0; i < ORDER_KATEGORI.length; i++) { if (KATEGORI[ORDER_KATEGORI[i]].kata.test(nama)) { return [ORDER_KATEGORI[i]]; } }
    return ORDER_KATEGORI.slice();                                // portfolio tidak dikenali: semua kategori
  }
  function sesiKunci(p) { return CONFIG.SESI.indexOf(parseInt(p.bulan, 10)) >= 0 ? (parseInt(p.tahun, 10) || 0) * 100 + parseInt(p.bulan, 10) : 0; }
  /** Senarai yang boleh dibentang sekarang + sebab jika tidak boleh. */
  function senaraiBentang(p) {
    var d = getDewan(p), sebab = '', k = kerusi(p);
    if (!aktif(p)) { sebab = 'Anda bukan Ahli Parlimen atau Menteri.'; }
    else if (!k) { sebab = 'Belum ada keputusan PRU.'; }
    else if (!bolehBentang(p)) { sebab = 'Hanya Menteri Penuh, Timbalan Perdana Menteri atau Perdana Menteri boleh membentang RUU.'; }
    else if (!k.kerajaanBN) { sebab = 'Parti anda bukan kerajaan.'; }
    else if (d.undi) { sebab = 'Satu undian sedang berjalan.'; }
    else if (d.tp) { sebab = 'Usul Undi Tidak Percaya sedang berlangsung.'; }
    var kunci = sesiKunci(p), adaSesi = !!kunci, sudah = adaSesi && d.sesi === kunci;
    var kat = kategoriPemain(p), senarai = RUU.filter(function (r) { return kat.indexOf(r.kategori) >= 0; }).map(function (r) { return { id: r.id, tajuk: r.tajuk, kategori: r.kategori, kategoriNama: KATEGORI[r.kategori].nama, huraian: r.huraian, asas: r.asas }; });
    var bajetBoleh = parseInt(p.bulan, 10) === CONFIG.BULAN_BAJET && d.bajetTahun !== p.tahun;
    return { sebab: sebab, ruu: sebab ? [] : (adaSesi && !sudah ? senarai : []), bajet: !sebab && bajetBoleh ? bajet(p.tahun) : null,
      sesiSekarang: adaSesi, sesiSudah: sudah, sebabRUU: sebab || (!adaSesi ? 'RUU dibentang semasa sidang Dewan (bulan ' + CONFIG.SESI.join(', ') + ').' : (sudah ? 'RUU sesi ini sudah dibentang.' : '')) };
  }

  /* ---------- Undian RUU / Bajet ---------- */
  /** v14.62: bahagian MP kerajaan yang mengundi ikut Whip (0.75-0.97) ikut tahap kontroversi RUU (asas) dan kestabilan gabungan. */
  function whip(asas, stab) { var W = CONFIG.WHIP; return clamp(W.asas + (asas - 0.8) * W.kontroversi + ((stab == null ? 50 : stab) - 50) / W.stabil, W.min, W.maks); }
  function bahagiUndi(k, asas, silang, stab) {
    var G = k.BN, opp = k.PH + k.PN, sokong = Math.round(G * whip(asas, stab)), atas = (G - sokong) + Math.round(k.LAIN * 0.7) + Math.round(opp * silang);   // v14.62: selebihnya MP kerajaan = atas pagar
    atas = Math.min(atas, k.jumlah - sokong);
    return { sokong: sokong, atas: atas, bantah: k.jumlah - sokong - atas };
  }
  function anggaranKebarangkalian(u) {
    var jangka = u.sokong + u.atas * (CONFIG.ATAS_JULAT[0] + CONFIG.ATAS_JULAT[1]) / 2;   // v14.62
    return jangka >= CONFIG.AMBANG + 10 ? 'tinggi' : jangka >= CONFIG.AMBANG ? 'sederhana' : jangka >= CONFIG.AMBANG - 8 ? 'tipis' : 'rendah';
  }
  function mulaBentang(id, o) {
    var p = S().loadPlayer(), sb = senaraiBentang(p), r = null;
    if (sb.sebab) { return { ok: false, ralat: sb.sebab }; }
    if (id === 'bajet') { if (!sb.bajet) { return { ok: false, ralat: 'Bajet hanya dibentang bulan ' + CONFIG.BULAN_BAJET + ', sekali setahun.' }; } r = sb.bajet; }
    else { if (!sb.ruu.length) { return { ok: false, ralat: sb.sebabRUU || 'Tiada RUU boleh dibentang.' }; } r = cariRUU(id, p.tahun); if (!r || !sb.ruu.some(function (x) { return x.id === id; })) { return { ok: false, ralat: 'RUU tidak sah untuk portfolio anda.' }; } }
    if (r.jenis === 'bajet') { var MF = modul('MyPolitikMOF', 'mof.js'), lm = MF && MF.larasDewan ? MF.larasDewan(p) : 0; var PPMd = modul('MyPolitikPejabatPM', 'pejabat-pm.js'); lm += PPMd && PPMd.larasDewan ? PPMd.larasDewan(p) : 0; if (lm) { r = Object.assign({}, r, { asas: r.asas + lm }); } }   // v13.70: Bajet Tahunan MOF; v14.36: Bajet diluluskan PM
    var k = kerusi(p), b = bahagiUndi(k, r.asas, r.silang, kestabilan(p)), d = getDewan(p), SPd = modul('MyPolitikSpeakerDewan', 'speaker-dewan.js'), lr = SPd ? Math.min(b.atas, Math.round(k.jumlah * SPd.larasRUU(p))) : 0; b.sokong += lr; b.atas -= lr;   // v17.34: Speaker mesra kerajaan
    d.undi = { id: r.id, jenis: r.jenis === 'bajet' ? 'bajet' : 'ruu', tajuk: r.tajuk, kategori: r.kategori, sokong: b.sokong, atas: b.atas, bantah: b.bantah, lobi: 0, tahun: p.tahun, bulan: p.bulan };
    if (d.undi.jenis === 'bajet') { d.bajetTahun = p.tahun; } else { d.sesi = sesiKunci(p); }
    var res = simpan(d, {}, { log: { tindakan: 'dewan_bentang', nama: 'Membentang ' + r.tajuk, peringkat: 'ahli' } });
    return res.ok ? { ok: true, undi: d.undi, mesej: r.tajuk + ' dibentang di Dewan Rakyat.' } : { ok: false, ralat: res.ralat };
  }
  function undiSemasa(p) {
    var d = getDewan(p), u = d.undi; if (!u) { return null; }
    var cat = LOBI;
    return { undi: u, ambang: CONFIG.AMBANG, kebarangkalian: anggaranKebarangkalian(u), baki: Math.max(0, CONFIG.LOBI_MAKS - u.lobi), tindakan: Object.keys(cat).map(function (k) {
      var t = cat[k], sebab = '';
      if (u.lobi >= CONFIG.LOBI_MAKS) { sebab = 'Had lobi dicapai.'; }
      else if ((Number(p.ap) || 0) < CONFIG.AP_LOBI) { sebab = 'AP tidak mencukupi.'; }
      else if (t.myr && !cukup(p, t.myr)) { sebab = 'Dana tidak mencukupi.'; }
      else if (t.ip && (Number(p.ip) || 0) < t.ip) { sebab = 'IP tidak mencukupi.'; }
      return { id: t.id, nama: t.nama, huraian: t.huraian, boleh: !sebab, sebab: sebab };
    }) };
  }
  function pindah(u, dari, ke, n) { n = Math.max(0, Math.min(n, u[dari])); u[dari] -= n; u[ke] += n; return n; }
  function lobi(tindakId, o) {
    var p = S().loadPlayer(), d = getDewan(p), u = d.undi, t = LOBI[tindakId], r = rng(o);
    if (!u) { return { ok: false, ralat: 'Tiada undian sedang berjalan.' }; }
    if (!t) { return { ok: false, ralat: 'Tindakan lobi tidak sah.' }; }
    var sem = undiSemasa(p).tindakan.filter(function (x) { return x.id === tindakId; })[0];
    if (!sem.boleh) { return { ok: false, ralat: sem.sebab }; }
    var n = 0, mesej = '', kesan = { ap: -CONFIG.AP_LOBI }, rep = 0;
    if (t.myr) { kesan.myr = -t.myr; }
    if (t.ip) { kesan.ip = -t.ip; }
    if (tindakId === 'atas_pagar') { n = pindah(u, 'atas', 'sokong', antara(r, 2, 5)); mesej = 'Lobi MP atas pagar: +' + n + ' undi sokong.'; }
    else if (tindakId === 'cdf') {
      n = pindah(u, 'atas', 'sokong', 5); if (n < 5) { n += pindah(u, 'bantah', 'sokong', 5 - n); }
      mesej = 'Projek CDF ditawarkan: +' + n + ' undi sokong.';
      if (r() < 0.2) { kesan.reputasi = -2; mesej += ' Anda dilihat berpolitik (Reputasi -2).'; }
    } else {
      if (r() < 0.35) { n = pindah(u, 'bantah', 'sokong', antara(r, 3, 6)); mesej = 'Pembangkang bersetuju memberi sokongan: +' + n + ' undi.'; }
      else { mesej = 'Rundingan dengan pembangkang tidak membuahkan hasil.'; }
    }
    u.lobi += 1; rep = kesan.reputasi || 0;
    var res = simpan(d, kesan, { log: { tindakan: 'dewan_lobi', nama: t.nama + ' (' + u.tajuk + ')', peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: mesej, undi: u, tambah: n, reputasi: rep } : { ok: false, ralat: res.ralat };
  }
  function terapRating(d, kes, p) {
    var K = KB(); if (K && K.laras && (kes.rating || kes.tekanan || kes.pop || kes.rombak)) { K.laras({ rating: kes.rating || 0, tekanan: kes.tekanan || 0, pop: kes.pop || 0, rombak: kes.rombak || 0 }); }
  }
  /** v17.36 (baris 246): gaya pembentangan 3D: dua ahli atas pagar menyokong. Sekali bagi setiap undian. */
  function gayaBentang() { var p = S().loadPlayer(), d = getDewan(p), n; if (!d.undi || d.undi.gaya) { return { ok: false, ralat: 'Tiada undian.' }; } d.undi.gaya = 1; n = Math.min(2, d.undi.atas); d.undi.atas -= n; d.undi.sokong += n; return simpan(d, {}); }
  function undi(o) {
    var p = S().loadPlayer(), d = getDewan(p), u = d.undi, r = rng(o);
    if (!u) { return { ok: false, ralat: 'Tiada undian sedang berjalan.' }; }
    var q = CONFIG.ATAS_JULAT[0] + r() * (CONFIG.ATAS_JULAT[1] - CONFIG.ATAS_JULAT[0]), sokong = u.sokong + Math.round(u.atas * q), bantah = CONFIG.JUMLAH - sokong, lulus = sokong >= CONFIG.AMBANG;
    var bajetJenis = u.jenis === 'bajet', kes = {}, kesanP = {}, mesej;
    if (lulus) {
      var e = (cariRUU(u.id, u.tahun) || {}).ekstra || {};
      kesanP = { ip: CONFIG.LULUS.ip }; if (e.reputasi) { kesanP.reputasi = e.reputasi; } if (e.akarUmbi) { kesanP.kesetiaan = { akarUmbi: e.akarUmbi }; }
      d.laras = clamp((Number(d.laras) || 0) + CONFIG.LULUS.kestabilan, -60, 60);
      mesej = u.tajuk + ' LULUS (' + sokong + ' sokong, ' + bantah + ' bantah). IP +' + CONFIG.LULUS.ip + ', Tadbir Urus +' + CONFIG.LULUS.rating + '%.';
      kes = { rating: CONFIG.LULUS.rating };
      var SNd = root.MyPolitikSenat; if (SNd && SNd.tangguhRUU && SNd.tangguhRUU(p, r)) { kes.rating = Math.round(CONFIG.LULUS.rating / 2); mesej += ' Dewan Negara (kerajaan tanpa majoriti Senat) menangguhkan ' + (bajetJenis ? 'Bajet ini 1 bulan' : 'RUU ini 1 tahun') + ' (Perkara 68): Tadbir Urus hanya +' + kes.rating + '%.'; }   // v14.22
    } else {
      var g = bajetJenis ? CONFIG.GAGAL_BAJET : CONFIG.GAGAL;
      d.laras = clamp((Number(d.laras) || 0) + g.kestabilan, -60, 60);
      mesej = u.tajuk + ' GAGAL (' + sokong + ' sokong, perlu ' + CONFIG.AMBANG + '). Tadbir Urus ' + g.rating + '%, kestabilan gabungan ' + g.kestabilan + '%.';
      kes = { rating: g.rating, tekanan: g.tekanan };
    }
    sejarahTambah(d, { jenis: bajetJenis ? 'bajet' : 'ruu', tajuk: u.tajuk, lulus: lulus, sokong: sokong, tahun: p.tahun, bulan: p.bulan });
    d.undi = null;
    var res = simpan(d, kesanP, { log: { tindakan: 'dewan_undi', nama: (lulus ? 'Lulus: ' : 'Gagal: ') + u.tajuk, peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    terapRating(d, kes, p);
    return { ok: true, lulus: lulus, sokong: sokong, bantah: bantah, mesej: mesej, kestabilan: kestabilan(S().loadPlayer()) };
  }
  function tarikBalik() {
    var p = S().loadPlayer(), d = getDewan(p);
    if (!d.undi) { return { ok: false, ralat: 'Tiada undian sedang berjalan.' }; }
    var t = d.undi.tajuk; d.undi = null;
    var res = simpan(d, {}, { log: { tindakan: 'dewan_tarik', nama: 'Menarik balik ' + t, peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: t + ' ditarik balik.' } : { ok: false, ralat: res.ralat };
  }

  /* ---------- Usul Undi Tidak Percaya ---------- */
  function bolehPicuTP(p) {
    var d = getDewan(p), P = PRU(), pr = P ? P.getPRU(p) : null;
    if (!aktif(p) || !adaKerajaan(p) || d.tp) { return false; }
    if ((pr && pr.aktif) || (p.prk && p.prk.aktif)) { return false; }
    if (P && P.bulanMandat && P.bulanMandat(p) < CONFIG.TP.MANDAT) { return false; }     // v17.00: tiada usul dalam 12 bulan pertama selepas PRU
    var PMm = modul('MyPolitikPM', 'pm.js');                                           // v13.75: Pejabat PM
    if (PMm && PMm.daruratAktif && PMm.daruratAktif(p)) { return false; }               // darurat menyekat usul
    if (PMm && PMm.majoritiKurang && PMm.majoritiKurang(p) && idx(p) - d.tpTerakhir >= PMm.CONFIG.TP_JEDA_MAJORITI) { return true; }   // majoriti < 112
    if (idx(p) - d.tpTerakhir < CONFIG.TP.JEDA_BULAN) { return false; }
    var rt = rating(p), SPt = modul('MyPolitikSpeakerDewan', 'speaker-dewan.js'), am = CONFIG.TP.AMBANG * (SPt ? SPt.faktorTP(p) : 1);   // v17.34: Speaker menentukan kemudahan usul dibahas
    if (partiTunggal(p)) { return rt !== null && rt < am; }               // v14.88: tiada rakan gabungan: hanya Tadbir Urus teruk
    return kestabilan(p) < am || (rt !== null && rt < am);
  }
  /** v14.5 (maklum balas baris 52): sebab usul dikemukakan, supaya pemain faham walaupun kestabilan tinggi. */
  function sebabTP(p) {
    var PMm = modul('MyPolitikPM', 'pm.js'), rt = rating(p), ks = kestabilan(p);
    if (PMm && PMm.majoritiKurang && PMm.majoritiKurang(p)) { return 'Sebab: kerajaan hilang majoriti (bawah ' + CONFIG.AMBANG + ' kerusi) selepas blok menarik sokongan.'; }
    if (partiTunggal(p) && rt !== null && rt < CONFIG.TP.AMBANG) { return 'Sebab: Tadbir Urus ' + Math.round(rt) + '% (bawah ' + CONFIG.TP.AMBANG + '%). Kerajaan parti tunggal: disiplin whip parti mengehadkan Ahli Parlimen yang goyah.'; }
    if (ks < CONFIG.TP.AMBANG) { return 'Sebab: kestabilan gabungan ' + Math.round(ks) + '% (bawah ' + CONFIG.TP.AMBANG + '%).'; }
    if (rt !== null && rt < CONFIG.TP.AMBANG) { return 'Sebab: Tadbir Urus ' + Math.round(rt) + '% (bawah ' + CONFIG.TP.AMBANG + '%), walaupun kestabilan gabungan ' + Math.round(ks) + '%.'; }
    return '';
  }
  function mulaTP(p) {
    var d = getDewan(p), k = kerusi(p), s = Math.min(kestabilan(p), (rating(p) !== null ? rating(p) : 100), 100);
    var tg = partiTunggal(p), frac = tg ? clamp(CONFIG.TP.TUNGGAL.asas + (CONFIG.TP.AMBANG - (rating(p) !== null ? rating(p) : 100)) / 250, CONFIG.TP.TUNGGAL.min, CONFIG.TP.TUNGGAL.maks)   // v14.88: whip parti
      : clamp(CONFIG.TP.GOYAH_ASAS + (CONFIG.TP.AMBANG - s) / 100, kestabilan(p) >= 70 ? 0.15 : 0.35, 0.65), goyah = Math.round(k.BN * frac);   // v14.5 (baris 52): gabungan stabil (>= 70%) kurang MP goyah
    d.tp = { hari: 1, setia: k.BN - goyah, goyah: goyah, tentang: k.jumlah - k.BN, mulaTahun: p.tahun, mulaBulan: p.bulan, log: [] };
    var PMm = modul('MyPolitikPM', 'pm.js'), mj = PMm && PMm.isPrimeMinister && PMm.isPrimeMinister(p) && p.pm ? PMm.majoriti(p) : null;   // v13.75: blok yang menarik sokongan dan MP goyah mengundi menentang
    if (mj !== null && mj < k.BN) { var hilang = k.BN - mj; d.tp.setia = Math.max(0, d.tp.setia - hilang); d.tp.tentang += hilang; }
    var CPt = p.cpl ? modul('MyPolitikCalonPilihan', 'calon-pilihan.js') : null, cpN = CPt ? Math.min(CPt.pasti(p), d.tp.goyah) : 0; if (cpN) { d.tp.goyah -= cpN; d.tp.setia += cpN; }   // v17.38 (baris 454)
    d.undi = null;                                                     // undian RUU dibatalkan
    return d;
  }
  function tpSemasa(p) {
    var d = getDewan(p), t = d.tp; if (!t) { return null; }
    var hub = Number((PRU() ? PRU().getPRU(p).hubunganGabungan : 50)) || 50;
    return { tp: t, ambang: CONFIG.AMBANG, hariMaks: CONFIG.TP.HARI, kestabilan: kestabilan(p), rating: rating(p), hubungan: hub, tindakan: ['pujuk', 'janji', 'rayu', 'tunggu', 'bubar'].map(function (id) {
      var a = TP_TINDAK[id], sebab = '';
      if (id !== 'tunggu' && id !== 'bubar' && (Number(p.ap) || 0) < CONFIG.AP_LOBI) { sebab = 'AP tidak mencukupi.'; }
      else if (a.myr && !cukup(p, a.myr)) { sebab = 'Dana tidak mencukupi.'; }
      else if (a.ip && (Number(p.ip) || 0) < a.ip) { sebab = 'IP tidak mencukupi.'; }
      return { id: id, nama: a.nama, huraian: a.huraian, boleh: !sebab, sebab: sebab };
    }) };
  }
  function selesaikanTP(o, auto) {
    var p = S().loadPlayer(), d = getDewan(p), t = d.tp, r = rng(o);
    if (!t) { return { ok: false, ralat: 'Tiada usul undi tidak percaya.' }; }
    var sokong = t.setia + Math.round(t.goyah * CONFIG.TP.BAHAGIAN_GOYAH), selamat = sokong >= CONFIG.AMBANG, kkesan = {}, ev = [], mesej, snap = null;
    sejarahTambah(d, { jenis: 'tp', lulus: selamat, sokong: sokong, tahun: p.tahun, bulan: p.bulan });
    d.tp = null; d.tpTerakhir = idx(p);
    if (selamat) {
      d.laras = clamp((Number(d.laras) || 0) + CONFIG.TP.SELAMAT.kestabilan, -60, 60);
      mesej = 'Kerajaan SELAMAT daripada Usul Undi Tidak Percaya dengan ' + sokong + ' undi (perlu ' + CONFIG.AMBANG + '). Tadbir Urus +' + CONFIG.TP.SELAMAT.rating + '%.';
      kkesan = { rating: CONFIG.TP.SELAMAT.rating, tekanan: CONFIG.TP.SELAMAT.tekanan };
      simpan(d, {}, { log: { tindakan: 'dewan_tp', nama: 'Selamat daripada undi tidak percaya (' + sokong + ')', peringkat: 'ahli' } });
      terapRating(d, kkesan, p);
      ev.push({ jenis: 'dewan', mesej: mesej });
      return { ok: true, selamat: true, sokong: sokong, mesej: mesej, peristiwa: ev };
    }
    d.laras = 0;
    simpan(d, { reputasi: -3 }, { log: { tindakan: 'dewan_tp', nama: 'Kerajaan tumbang: undi tidak percaya (' + sokong + ')', peringkat: 'ahli' } });
    var P = PRU(); snap = P && P.isytihar ? P.isytihar('krisis', o) : null;
    mesej = 'Kerajaan TUMBANG: hanya ' + sokong + ' undi sokong (perlu ' + CONFIG.AMBANG + '). Parlimen dibubarkan; Pilihan Raya Mengejut diisytiharkan.';
    ev.push({ jenis: 'dewan', mesej: mesej });
    if (snap && snap.peristiwa) { ev = ev.concat(snap.peristiwa); }
    return { ok: true, selamat: false, sokong: sokong, mesej: mesej, peristiwa: ev, snap: !!snap };
  }
  function tindakTP(id, o) {
    var p = S().loadPlayer(), d = getDewan(p), t = d.tp, r = rng(o), a = TP_TINDAK[id];
    if (!t) { return { ok: false, ralat: 'Tiada usul undi tidak percaya.' }; }
    if (!a) { return { ok: false, ralat: 'Tindakan tidak sah.' }; }
    var sem = tpSemasa(p).tindakan.filter(function (x) { return x.id === id; })[0];
    if (!sem.boleh) { return { ok: false, ralat: sem.sebab }; }
    if (id === 'bubar') {
      d.tp = null; d.tpTerakhir = idx(p); d.laras = 0; simpan(d, {}, { log: { tindakan: 'dewan_bubar', nama: 'Menasihatkan pembubaran Parlimen', peringkat: 'ahli' } });
      var P = PRU(), snap = P && P.isytihar ? P.isytihar('krisis', o) : null;
      return { ok: true, tamat: true, snap: true, mesej: 'Parlimen dibubarkan atas nasihat anda. Pilihan Raya Mengejut diisytiharkan.', peristiwa: snap && snap.peristiwa ? snap.peristiwa : [] };
    }
    var kesan = {}, n = 0, mesej = '', kk = null;
    if (id !== 'tunggu') { kesan.ap = -CONFIG.AP_LOBI; }
    if (a.myr) { kesan.myr = -a.myr; }
    if (a.ip) { kesan.ip = -a.ip; }
    if (id === 'pujuk') { n = pindah(t, 'goyah', 'setia', antara(r, 4, 9)); mesej = 'MP gabungan dipujuk: +' + n + ' undi setia.'; }
    else if (id === 'janji') { n = pindah(t, 'goyah', 'setia', 8); mesej = 'Jawatan dijanjikan: +' + n + ' undi setia. Risiko rombakan meningkat.'; kk = { rombak: 10, tekanan: 4 }; }
    else if (id === 'rayu') { var hub = Number(PRU() ? PRU().getPRU(p).hubunganGabungan : 50) || 50; n = pindah(t, 'goyah', 'setia', clamp(Math.round(3 + hub / 20), 3, 8)); mesej = 'Rayuan kepada rakan gabungan: +' + n + ' undi setia.'; }
    else { mesej = 'Hari ' + t.hari + ' berlalu tanpa tindakan.'; }
    t.log.push('Hari ' + t.hari + ': ' + mesej); t.hari += 1;
    var tamat = t.hari > CONFIG.TP.HARI;
    var res = simpan(d, kesan, { log: { tindakan: 'dewan_tp_tindak', nama: a.nama, peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    if (kk) { terapRating(d, kk, p); }
    if (tamat) { var z = selesaikanTP(o); z.tamat = true; z.mesejHari = mesej; return z; }
    return { ok: true, mesej: mesej, tp: t, tamat: false };
  }

  /* ---------- Soal Jawab Lisan ---------- */
  function janaSoalan(p, o) {
    var r = rng(o), kat = kategoriPemain(p), pool = SOALAN.filter(function (q) { return q.kategori === null || kat.indexOf(q.kategori) >= 0; });
    var q = pool[Math.floor(r() * pool.length)], W0 = WK(), yb = W0 ? W0.ybLawan(p, false, r) : 'YB Pembangkang';
    return { id: q.id, soal: q.soal, isu: q.isu, yb: yb, bulan: p.bulan, tahun: p.tahun };
  }
  /** v14.62: Defensif berjaya ikut KPI Portfolio (30-85%); berjaya = Tadbir Urus +8. */
  function defensif(p) { var C = CONFIG.DEFENSIF, x = JAWAPAN.defensif.rawak, rt = rating(p); return { p: clamp((rt == null ? 50 : rt) / 100, C.min, C.maks), jaya: Object.assign({}, x.jaya, { rating: C.jaya }), gagal: x.gagal }; }
  function soalanSemasa(p) {
    var d = getDewan(p), q = d.soalan; if (!q) { return null; }
    return { id: q.id, soal: q.soal, isu: q.isu, yb: WK() ? WK().betulYB(p, false, q.yb) : q.yb, jawapan: Object.keys(JAWAPAN).map(function (k) {
      var j = JAWAPAN[k];
      return { id: k, nama: j.nama, ikon: j.ikon, teks: j.teks.replace('{isu}', q.isu), kesan: j.kesan || null, rawak: k === 'defensif' ? defensif(p) : (j.rawak || null) };   // v14.62
    }) };
  }
  function jawabSoalan(jawapanId, o) {
    var p = S().loadPlayer(), d = getDewan(p), q = d.soalan, r = rng(o), j = JAWAPAN[jawapanId];
    if (!q) { return { ok: false, ralat: 'Tiada soalan menunggu.' }; }
    if (!j) { return { ok: false, ralat: 'Jawapan tidak sah.' }; }
    var x, jaya = null, mesej = j.nama + '.';
    if (jawapanId === 'defensif') { j = Object.assign({}, j, { rawak: defensif(p) }); }   // v14.62: peluang ikut KPI Portfolio
    var PDb = root.MyPolitikPendidikan, bdb = PDb && PDb.bonusDebat ? PDb.bonusDebat(p) : 0;   // v14.76: Undang-undang +5%, Bahasa Inggeris +2% setiap tahap
    if (j.rawak) { jaya = r() < Math.min(0.95, j.rawak.p + bdb); x = jaya ? j.rawak.jaya : j.rawak.gagal; mesej += jaya ? ' Jawapan meyakinkan.' : ' Dibidas balas oleh pembangkang.'; } else { x = j.kesan; }
    var kesan = {}; if (x.ip) { kesan.ip = x.ip; } if (x.rep) { kesan.reputasi = x.rep; }
    if (x.kestabilan) { d.laras = clamp((Number(d.laras) || 0) + x.kestabilan, -60, 60); }
    d.soalan = null;
    var res = simpan(d, kesan, { log: { tindakan: 'dewan_soalan', nama: 'Soal jawab lisan: ' + q.isu + ' (' + j.nama + ')', peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    terapRating(d, { rating: x.rating || 0, tekanan: x.tekanan || 0 }, p);
    if (x.stress) { var st = ST(); if (st && st.laras) { st.laras({ stress: x.stress }); } }
    return { ok: true, mesej: mesej, stress: x.stress || 0, ip: x.ip || 0, rating: x.rating || 0, reputasi: x.rep || 0, jaya: jaya };
  }

  /* ---------- Denyut bulanan (Calendar.majuBulan) ---------- */
  function prosesBulan(o) {
    var ev = [], p = S() && S().loadPlayer();
    if (!p || p.tamat || !aktif(p)) { return { peristiwa: ev }; }
    var d = getDewan(p), r = rng(o), ubah = false;
    if (d.laras) { d.laras = d.laras > 0 ? Math.max(0, d.laras - CONFIG.KESTABILAN_SUSUT) : Math.min(0, d.laras + CONFIG.KESTABILAN_SUSUT); ubah = true; }
    if (d.undi && !bolehBentang(p)) { d.undi = null; ubah = true; }
    if (ubah) { simpan(d, {}); p = S().loadPlayer(); d = getDewan(p); }
    if (d.tp) {                                                          // usul belum selesai ketika bulan berganti: dikira tanpa tindakan lanjut
      var z = selesaikanTP(o, true); ev = ev.concat(z.peristiwa || []); p = S().loadPlayer(); d = getDewan(p);
      if (!z.selamat) { return { peristiwa: ev }; }
    }
    if (CONFIG.SESI.indexOf(parseInt(p.bulan, 10)) >= 0) { ev.push({ jenis: 'dewan_sesi', mesej: 'Sidang Dewan Rakyat dibuka' + (parseInt(p.bulan, 10) === CONFIG.BULAN_BAJET ? ' (Bajet Negara dibentangkan bulan ini).' : '.') }); }
    if (bolehPicuTP(p)) {
      d = mulaTP(p); simpan(d, {}, { log: { tindakan: 'dewan_tp_mula', nama: 'Usul Undi Tidak Percaya dikemukakan', peringkat: 'ahli' } });
      ev.push({ jenis: 'dewan_tp', mesej: 'Pembangkang mengemukakan Usul Undi Tidak Percaya! Anda ada ' + CONFIG.TP.HARI + ' hari untuk mengumpul ' + CONFIG.AMBANG + ' kerusi.' + (sebabTP(p) ? ' ' + sebabTP(p) : '') });
      return { peristiwa: ev };
    }
    if (menteriParlimen(p) && adaKerajaan(p)) {
      if (d.soalan) {                                                    // soalan bulan lepas tidak dijawab
        simpan(d, {}, {}); terapRating(d, { rating: CONFIG.SOALAN_DIAM.rating, tekanan: CONFIG.SOALAN_DIAM.tekanan }, p);
        ev.push({ jenis: 'dewan', mesej: 'Soalan lisan pembangkang tidak dijawab: dianggap mengelak (Tadbir Urus ' + CONFIG.SOALAN_DIAM.rating + '%).' });
        d.soalan = null;
      }
      if (r() < CONFIG.SOALAN_PELUANG) {
        d.soalan = janaSoalan(p, o); simpan(d, {});
        ev.push({ jenis: 'dewan_soalan', mesej: 'Waktu Pertanyaan Menteri: ' + d.soalan.yb + ' mengemukakan soalan kepada anda.' });
      } else { simpan(d, {}); }
    }
    return { peristiwa: ev };
  }

  /* ---------- Ringkasan untuk UI ---------- */
  function ringkasan(p) {
    var d = getDewan(p), k = kerusi(p), sb = senaraiBentang(p);
    return { partiTunggal: partiTunggal(p), aktif: aktif(p), kerusi: k, ambang: CONFIG.AMBANG, kerajaan: adaKerajaan(p), kestabilan: aktif(p) ? kestabilan(p) : null, rating: rating(p),
      menteri: menteriParlimen(p), bolehBentang: bolehBentang(p), bentang: sb, undi: undiSemasa(p), tp: tpSemasa(p), soalan: soalanSemasa(p), sejarah: d.sejarah || [],
      peranan: statusMP(p) ? 'MP' : 'MENTERI', portfolio: peranKabinet(p).portfolioName || '' };
  }

  return {
    CONFIG: CONFIG, KATEGORI: KATEGORI, RUU: RUU, LOBI: LOBI, TP_TINDAK: TP_TINDAK, SOALAN: SOALAN, JAWAPAN: JAWAPAN,
    setRng: function (f) { rngLalai = f || Math.random; },
    getDewan: getDewan, partiTunggal: partiTunggal, aktif: aktif, kerusi: kerusi, kestabilan: kestabilan, kategoriPemain: kategoriPemain, senaraiBentang: senaraiBentang,
    whip: whip, bahagiUndi: bahagiUndi, defensif: defensif, gayaBentang: gayaBentang, mulaBentang: mulaBentang, undiSemasa: undiSemasa, lobi: lobi, undi: undi, tarikBalik: tarikBalik,
    tpSemasa: tpSemasa, tindakTP: tindakTP, selesaikanTP: selesaikanTP, bolehPicuTP: bolehPicuTP,
    soalanSemasa: soalanSemasa, jawabSoalan: jawabSoalan, prosesBulan: prosesBulan, ringkasan: ringkasan
  };
});
/* js/dun.js */
;/* ==========================================================================
   Nusa Politik — js/dun.js   (v7.56)
   Sidang Dewan Undangan Negeri (DUN) untuk ADUN / EXCO Negeri. API sama dengan js/dewan.js supaya UI dikongsi.
     - Kerusi DUN negeri anda (majoriti = separuh + 1; cth 29/56);
     - Bentang Enakmen (12, 6 kategori) dan Bajet Negeri oleh EXCO; lobi ADUN; undian;
     - Usul Undi Tidak Percaya terhadap Menteri Besar (3 hari; gagal = DUN dibubar, PRN mengejut);
     - Soal Jawab Lisan bulanan kepada EXCO.
   State: p.dunSidang. Semua angka ialah anggaran permainan, bukan data DUN sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikDUN = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  /** v10.0: parti Sarawak (PBB mod penuh; PRS dan lain-lain mod ringan) guna enjin Sarawak yang sama. */
  function SW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function cukup(p, n) { var s = S(); return s && s.cukupDana ? s.cukupDana(p, n) : (Number(p.myr) || 0) >= n; }   // v8.0: kos ikut tahap kesukaran
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function DW() { return modul('MyPolitikDewan', 'dewan.js'); }
  function PAP() { return root.NusaPaparan || null; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }
  function antara(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }

  var CONFIG = {
    SESI: [4, 9], BULAN_BAJET: 11, LOBI_MAKS: 6, AP_LOBI: 1, ATAS_SOKONG: 0.30,
    LULUS: { ip: 120, rating: 12, kestabilan: 5 },
    GAGAL: { rating: -15, kestabilan: -12, tekanan: 6 },
    GAGAL_BAJET: { rating: -25, kestabilan: -20, tekanan: 12 },
    TP: { AMBANG: 30, HARI: 3, MANDAT: 12, JEDA_BULAN: 12, GOYAH_ASAS: 0.42, BAHAGIAN_GOYAH: 0.25, SELAMAT: { rating: 10, kestabilan: 25, tekanan: -10 } },
    SOALAN_PELUANG: 0.6, SOALAN_DIAM: { rating: -4, tekanan: 5 }, KESTABILAN_SUSUT: 3
  };

  var LOBI = {
    atas_pagar:  { id: 'atas_pagar',  nama: 'Lobi ADUN atas pagar', huraian: 'RM 3,000 · tambah undi · tiada risiko', myr: 3000, ip: 0 },
    cdf:         { id: 'cdf',         nama: 'Tawar projek DUN kepada ADUN yang goyah', huraian: '-25 IP · tambah undi · 20% dilihat berpolitik (Reputasi -2)', myr: 0, ip: 25 },
    pembangkang: { id: 'pembangkang', nama: 'Rundingan dengan pembangkang negeri', huraian: 'RM 5,000 · peluang 35%', myr: 5000, ip: 0 }
  };
  var TP_TINDAK = {
    pujuk: { id: 'pujuk', nama: 'Pujuk ADUN gabungan yang goyah', huraian: 'RM 6,000 · tambah undi setia', myr: 6000, ip: 0 },
    janji: { id: 'janji', nama: 'Janji jawatan EXCO / GLC', huraian: '-40 IP · undi setia · risiko rombakan +10', myr: 0, ip: 40 },
    rayu:  { id: 'rayu',  nama: 'Rayuan kepada pimpinan parti & rakan gabungan', huraian: 'Mengikut hubungan gabungan', myr: 0, ip: 0 },
    tunggu: { id: 'tunggu', nama: 'Tunggu (tiada tindakan hari ini)', huraian: 'Hari berlalu', myr: 0, ip: 0 },
    bubar: { id: 'bubar', nama: 'Menasihatkan pembubaran DUN', huraian: 'Elak undian: PRN Mengejut', myr: 0, ip: 0 }
  };
  var JAWAPAN = (DW() && DW().JAWAPAN) || {};

  function enakmenSenarai() {
    var d = DW(); if (!d) { return []; }
    return d.RUU.map(function (r) { return { id: 'en_' + r.id.replace(/^ruu_/, ''), kategori: r.kategori, tajuk: r.tajuk.replace(/^RUU/, 'Enakmen'), huraian: r.huraian, asas: r.asas, silang: r.silang, ekstra: r.ekstra }; });
  }
  function bajet(tahun) { return { id: 'bajet', kategori: 'bajet', tajuk: 'Bajet Negeri ' + (Number(tahun) + 1), huraian: 'Peruntukan tahunan negeri.', asas: 0.82, silang: 0.04, ekstra: {}, jenis: 'bajet' }; }
  function cariEnakmen(id, tahun) { if (id === 'bajet') { return bajet(tahun); } var l = enakmenSenari(); for (var i = 0; i < l.length; i++) { if (l[i].id === id) { return l[i]; } } return null; }
  function enakmenSenari() { return enakmenSenarai(); }

  function dasar() { return { undi: null, tp: null, soalan: null, laras: 0, sesi: 0, bajetTahun: 0, tpTerakhir: -999, sejarah: [] }; }
  function getSidang(p) {
    var b = dasar(), d = p && p.dunSidang && typeof p.dunSidang === 'object' ? p.dunSidang : {};
    for (var f in b) { if (d[f] === undefined) { d[f] = b[f]; } }
    return d;
  }
  function simpan(d, kesan, opts) {
    opts = opts || {};
    return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: { dunSidang: d }, log: opts.log });
  }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function sejarahTambah(d, x) { d.sejarah = (d.sejarah || []).concat([x]).slice(-12); }
  function terapRating(kes) { var K = KB(); if (K && K.laras && (kes.rating || kes.tekanan || kes.rombak)) { K.laras({ rating: kes.rating || 0, tekanan: kes.tekanan || 0, pop: 0, rombak: kes.rombak || 0 }); } }

  /* ---------- Status ---------- */
  function peranKabinet(p) { var K = KB(); return K ? K.getKabinet(p) : { hasGovernmentRole: false, roleLevel: 'NONE' }; }
  function statusADUN(p) { var P = PRU(); return !!(P && p && P.pegang && P.pegang(p, 'ADUN')); }
  function exco(p) { var k = peranKabinet(p); return !!(k.hasGovernmentRole && (k.roleLevel === 'EXCO_NEGERI' || k.roleLevel === 'MENTERI_BESAR')); }
  /** Dewan DUN: ADUN atau EXCO Negeri. Jika turut Ahli Parlimen/Menteri, UI memberi butang tukar antara dua dewan. */
  function aktif(p) { return !!p && !p.tamat && (statusADUN(p) || exco(p)); }
  function bolehBentang(p) { return exco(p); }
  function kerusi(p) {
    if (p && SW(p.parti)) {                                                // v9.1: Dewan Undangan Negeri Sarawak (GPS)
      var SWd = root.MyPolitikSarawak || (typeof require === 'function' ? require('./sarawak.js') : null), Pd = PRU(), pr = Pd && Pd.getPRU ? Pd.getPRU(p) : null;
      var st = pr ? [pr.status, pr.statusKedua].filter(function (x) { return x && x.jenis === 'ADUN'; })[0] : null;
      return SWd && SWd.kerusiDewan ? SWd.kerusiDewan(p, st ? st.kerajaan : true) : null;
    }
    var A = PAP(); if (!A || !A.kerusiGabungan) { return null; }
    var k = A.kerusiGabungan(p); if (!k && A.kemaskiniKerusi) { try { A.kemaskiniKerusi(p); k = A.kerusiGabungan(S().loadPlayer()); } catch (e) { /* abaikan */ } }
    var d = k && k.dun; if (!d) { return null; }
    return { jumlah: d.jumlah, ambang: d.ambang, BN: d.BN, PH: d.PH, PN: d.PN, LAIN: d.LAIN, kerajaanBN: d.kerajaanBN, tahun: k.tahun, bulan: k.bulan };
  }
  function adaKerajaan(p) { var k = kerusi(p); return !!(k && k.kerajaanBN && aktif(p)); }
  function kestabilan(p) {
    var k = kerusi(p), d = getSidang(p), P = PRU(), K = KB(), hub = 50, pop = 50;
    if (P) { hub = Number(P.getPRU(p).hubunganGabungan) || 50; }
    if (K) { var kb = K.getKabinet(p); if (kb.hasGovernmentRole) { pop = Number(kb.popularitiNasional) || 50; } }
    var margin = k ? (k.BN - k.ambang) : 0, skala = k ? 222 / k.jumlah : 1;
    return Math.round(clamp(50 + margin * 0.30 * Math.min(skala, 4) + (hub - 50) * 0.30 + (pop - 50) * 0.20 + (Number(d.laras) || 0), 0, 100));
  }
  function rating(p) { var k = peranKabinet(p); return k.hasGovernmentRole ? Number(k.governanceRating) : null; }

  function sesiKunci(p) { return CONFIG.SESI.indexOf(parseInt(p.bulan, 10)) >= 0 ? (parseInt(p.tahun, 10) || 0) * 100 + parseInt(p.bulan, 10) : 0; }
  function senaraiBentang(p) {
    var d = getSidang(p), sebab = '', k = kerusi(p);
    if (!aktif(p)) { sebab = SW(p.parti) ? 'Anda bukan ADUN atau Menteri Negeri.' : 'Anda bukan ADUN atau EXCO Negeri.'; }
    else if (!k) { sebab = 'Belum ada keputusan PRN.'; }
    else if (!bolehBentang(p)) { sebab = SW(p.parti) ? 'Hanya Menteri Negeri boleh membentang Enakmen dan Bajet Negeri.' : 'Hanya EXCO Negeri boleh membentang Enakmen dan Bajet Negeri.'; }
    else if (!k.kerajaanBN) { sebab = 'Parti anda bukan kerajaan negeri.'; }
    else if (d.undi) { sebab = 'Satu undian sedang berjalan.'; }
    else if (d.tp) { sebab = 'Usul Undi Tidak Percaya sedang berlangsung.'; }
    var kunci = sesiKunci(p), adaSesi = !!kunci, sudah = adaSesi && d.sesi === kunci, kat = DW() ? DW().kategoriPemain(p) : [];
    var senarai = enakmenSenarai().filter(function (r) { return kat.indexOf(r.kategori) >= 0; }).map(function (r) { return { id: r.id, tajuk: r.tajuk, kategori: r.kategori, kategoriNama: DW().KATEGORI[r.kategori].nama, huraian: r.huraian, asas: r.asas }; });
    var bajetBoleh = parseInt(p.bulan, 10) === CONFIG.BULAN_BAJET && d.bajetTahun !== p.tahun;
    return { sebab: sebab, ruu: sebab ? [] : (adaSesi && !sudah ? senarai : []), bajet: !sebab && bajetBoleh ? bajet(p.tahun) : null, sesiSekarang: adaSesi, sesiSudah: sudah,
      sebabRUU: sebab || (!adaSesi ? 'Enakmen dibentang semasa sidang DUN (bulan ' + CONFIG.SESI.join(', ') + ').' : (sudah ? 'Enakmen sesi ini sudah dibentang.' : '')) };
  }

  /* ---------- Undian ---------- */
  function bahagiUndi(k, asas, silang) {
    var G = k.BN, opp = k.PH + k.PN, sokong = Math.round(G * asas), atas = Math.round((G - sokong) * 0.6) + Math.round(k.LAIN * 0.7) + Math.round(opp * silang);
    atas = Math.min(atas, k.jumlah - sokong);
    return { sokong: sokong, atas: atas, bantah: k.jumlah - sokong - atas };
  }
      // lobi lebih kecil kerana DUN kecil
  function tambahLobi(r, k, a, b) { return Math.max(1, Math.round(antara(r, a, b) * k.jumlah / 222 * 2)); }
  function mulaBentang(id) {
    var p = S().loadPlayer(), sb = senaraiBentang(p), r = null;
    if (sb.sebab) { return { ok: false, ralat: sb.sebab }; }
    if (id === 'bajet') { if (!sb.bajet) { return { ok: false, ralat: 'Bajet hanya dibentang bulan ' + CONFIG.BULAN_BAJET + ', sekali setahun.' }; } r = sb.bajet; }
    else { if (!sb.ruu.length) { return { ok: false, ralat: sb.sebabRUU || 'Tiada enakmen boleh dibentang.' }; } if (!sb.ruu.some(function (x) { return x.id === id; })) { return { ok: false, ralat: 'Enakmen tidak sah untuk portfolio anda.' }; } r = cariEnakmen(id, p.tahun); }
    var k = kerusi(p), b = bahagiUndi(k, r.asas, r.silang), d = getSidang(p);
    d.undi = { id: r.id, jenis: r.jenis === 'bajet' ? 'bajet' : 'ruu', tajuk: r.tajuk, kategori: r.kategori, sokong: b.sokong, atas: b.atas, bantah: b.bantah, lobi: 0, tahun: p.tahun, bulan: p.bulan };
    if (d.undi.jenis === 'bajet') { d.bajetTahun = p.tahun; } else { d.sesi = sesiKunci(p); }
    var res = simpan(d, {}, { log: { tindakan: 'dun_bentang', nama: 'Membentang ' + r.tajuk, peringkat: 'ahli' } });
    return res.ok ? { ok: true, undi: d.undi, mesej: r.tajuk + ' dibentang di DUN.' } : { ok: false, ralat: res.ralat };
  }
  function kebarangkalian(u, ambang) { var j = u.sokong + u.atas * CONFIG.ATAS_SOKONG; return j >= ambang + 4 ? 'tinggi' : j >= ambang ? 'sederhana' : j >= ambang - 3 ? 'tipis' : 'rendah'; }
  function undiSemasa(p) {
    var d = getSidang(p), u = d.undi; if (!u) { return null; }
    var k = kerusi(p);
    return { undi: u, ambang: k.ambang, kebarangkalian: kebarangkalian(u, k.ambang), baki: Math.max(0, CONFIG.LOBI_MAKS - u.lobi), tindakan: Object.keys(LOBI).map(function (id) {
      var t = LOBI[id], sebab = '';
      if (u.lobi >= CONFIG.LOBI_MAKS) { sebab = 'Had lobi dicapai.'; } else if ((Number(p.ap) || 0) < CONFIG.AP_LOBI) { sebab = 'AP tidak mencukupi.'; }
      else if (t.myr && !cukup(p, t.myr)) { sebab = 'Dana tidak mencukupi.'; } else if (t.ip && (Number(p.ip) || 0) < t.ip) { sebab = 'IP tidak mencukupi.'; }
      return { id: t.id, nama: t.nama, huraian: t.huraian, boleh: !sebab, sebab: sebab };
    }) };
  }
  function pindah(u, dari, ke, n) { n = Math.max(0, Math.min(n, u[dari])); u[dari] -= n; u[ke] += n; return n; }
  function lobi(id, o) {
    var p = S().loadPlayer(), d = getSidang(p), u = d.undi, t = LOBI[id], r = rng(o);
    if (!u) { return { ok: false, ralat: 'Tiada undian sedang berjalan.' }; }
    if (!t) { return { ok: false, ralat: 'Tindakan lobi tidak sah.' }; }
    var sem = undiSemasa(p).tindakan.filter(function (x) { return x.id === id; })[0];
    if (!sem.boleh) { return { ok: false, ralat: sem.sebab }; }
    var k = kerusi(p), n = 0, mesej = '', kesan = { ap: -CONFIG.AP_LOBI };
    if (t.myr) { kesan.myr = -t.myr; } if (t.ip) { kesan.ip = -t.ip; }
    if (id === 'atas_pagar') { n = pindah(u, 'atas', 'sokong', tambahLobi(r, k, 6, 10)); mesej = 'Lobi ADUN atas pagar: +' + n + ' undi sokong.'; }
    else if (id === 'cdf') { var w = tambahLobi(r, k, 5, 5); n = pindah(u, 'atas', 'sokong', w); if (n < w) { n += pindah(u, 'bantah', 'sokong', w - n); } mesej = 'Projek DUN ditawarkan: +' + n + ' undi sokong.'; if (r() < 0.2) { kesan.reputasi = -2; mesej += ' Anda dilihat berpolitik (Reputasi -2).'; } }
    else if (r() < 0.35) { n = pindah(u, 'bantah', 'sokong', tambahLobi(r, k, 3, 6)); mesej = 'Pembangkang bersetuju memberi sokongan: +' + n + ' undi.'; } else { mesej = 'Rundingan dengan pembangkang tidak membuahkan hasil.'; }
    u.lobi += 1;
    var res = simpan(d, kesan, { log: { tindakan: 'dun_lobi', nama: t.nama + ' (' + u.tajuk + ')', peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: mesej, undi: u, tambah: n } : { ok: false, ralat: res.ralat };
  }
  function undi(o) {
    var p = S().loadPlayer(), d = getSidang(p), u = d.undi, r = rng(o), k = kerusi(p);
    if (!u) { return { ok: false, ralat: 'Tiada undian sedang berjalan.' }; }
    var q = clamp(CONFIG.ATAS_SOKONG + (r() - 0.5) * 0.2, 0.2, 0.4), sokong = u.sokong + Math.round(u.atas * q), bantah = k.jumlah - sokong, lulus = sokong >= k.ambang, bj = u.jenis === 'bajet', kes, kesanP = {}, mesej;
    if (lulus) {
      var e = (cariEnakmen(u.id, u.tahun) || {}).ekstra || {};
      kesanP = { ip: CONFIG.LULUS.ip }; if (e.reputasi) { kesanP.reputasi = e.reputasi; } if (e.akarUmbi) { kesanP.kesetiaan = { akarUmbi: e.akarUmbi }; }
      d.laras = clamp((Number(d.laras) || 0) + CONFIG.LULUS.kestabilan, -60, 60);
      mesej = u.tajuk + ' LULUS (' + sokong + ' sokong, ' + bantah + ' bantah). IP +' + CONFIG.LULUS.ip + ', Tadbir Urus +' + CONFIG.LULUS.rating + '%.'; kes = { rating: CONFIG.LULUS.rating };
    } else {
      var g = bj ? CONFIG.GAGAL_BAJET : CONFIG.GAGAL; d.laras = clamp((Number(d.laras) || 0) + g.kestabilan, -60, 60);
      mesej = u.tajuk + ' GAGAL (' + sokong + ' sokong, perlu ' + k.ambang + '). Tadbir Urus ' + g.rating + '%, kestabilan gabungan ' + g.kestabilan + '%.'; kes = { rating: g.rating, tekanan: g.tekanan };
    }
    sejarahTambah(d, { jenis: bj ? 'bajet' : 'ruu', tajuk: u.tajuk, lulus: lulus, sokong: sokong, tahun: p.tahun, bulan: p.bulan });
    d.undi = null;
    var res = simpan(d, kesanP, { log: { tindakan: 'dun_undi', nama: (lulus ? 'Lulus: ' : 'Gagal: ') + u.tajuk, peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    terapRating(kes);
    return { ok: true, lulus: lulus, sokong: sokong, bantah: bantah, mesej: mesej, kestabilan: kestabilan(S().loadPlayer()) };
  }
  function tarikBalik() {
    var p = S().loadPlayer(), d = getSidang(p); if (!d.undi) { return { ok: false, ralat: 'Tiada undian sedang berjalan.' }; }
    var t = d.undi.tajuk; d.undi = null;
    var res = simpan(d, {}, { log: { tindakan: 'dun_tarik', nama: 'Menarik balik ' + t, peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: t + ' ditarik balik.' } : { ok: false, ralat: res.ralat };
  }

  /* ---------- Undi Tidak Percaya terhadap Menteri Besar ---------- */
  function bolehPicuTP(p) {
    var d = getSidang(p), P = PRU(), pr = P ? P.getPRU(p) : null;
    if (!aktif(p) || !adaKerajaan(p) || d.tp) { return false; }
    if ((pr && pr.aktif) || (p.prk && p.prk.aktif)) { return false; }
    if (idx(p) - d.tpTerakhir < CONFIG.TP.JEDA_BULAN || (P && P.bulanMandat && P.bulanMandat(p, 'prn') < CONFIG.TP.MANDAT)) { return false; }   // v17.00
    var rt = rating(p);
    return kestabilan(p) < CONFIG.TP.AMBANG || (rt !== null && rt < CONFIG.TP.AMBANG);
  }
  function mulaTP(p) {
    var d = getSidang(p), k = kerusi(p), s = Math.min(kestabilan(p), rating(p) !== null ? rating(p) : 100, 100);
    var frac = clamp(CONFIG.TP.GOYAH_ASAS + (CONFIG.TP.AMBANG - s) / 100, 0.35, 0.65), goyah = Math.round(k.BN * frac);
    d.tp = { hari: 1, setia: k.BN - goyah, goyah: goyah, tentang: k.jumlah - k.BN, mulaTahun: p.tahun, mulaBulan: p.bulan, log: [] };
    d.undi = null; return d;
  }
  function tpSemasa(p) {
    var d = getSidang(p), t = d.tp; if (!t) { return null; }
    var k = kerusi(p), hub = Number(PRU() ? PRU().getPRU(p).hubunganGabungan : 50) || 50;
    return { tp: t, ambang: k.ambang, hariMaks: CONFIG.TP.HARI, kestabilan: kestabilan(p), rating: rating(p), hubungan: hub, tindakan: ['pujuk', 'janji', 'rayu', 'tunggu', 'bubar'].map(function (id) {
      var a = TP_TINDAK[id], sebab = '';
      if (id !== 'tunggu' && id !== 'bubar' && (Number(p.ap) || 0) < CONFIG.AP_LOBI) { sebab = 'AP tidak mencukupi.'; }
      else if (a.myr && !cukup(p, a.myr)) { sebab = 'Dana tidak mencukupi.'; } else if (a.ip && (Number(p.ip) || 0) < a.ip) { sebab = 'IP tidak mencukupi.'; }
      return { id: id, nama: a.nama, huraian: a.huraian, boleh: !sebab, sebab: sebab };
    }) };
  }
  function bubarDUN(o) { var P = PRU(); return P && P.isytihar ? P.isytihar('prn', o) : null; }
  /* v16.53 (baris 167): ADUN pembangkang mengemukakan usul tidak percaya terhadap Menteri Besar; lulus = PRN di negeri ini sahaja */
  var USUL = { ap: 3, ip: 60, myr: 15000, jeda: 12, asas: 0.45, margin: 0.05, gagal: -4, lulus: 3 };
  function usulKeadaan(p) {
    var d = getSidang(p), k = kerusi(p), P = PRU(), pr = P ? P.getPRU(p) : null; if (!statusADUN(p) || !k || k.kerajaanBN) { return null; } var perlu = k.ambang, lawan = k.jumlah - k.BN, kami = k.BN, st = pr && [pr.status, pr.statusKedua].filter(function (z) { return z && z.jenis === 'ADUN'; })[0]; if (st && (st.lain && !st.negeriSama)) { return null; }
    var kurang = Math.max(1, perlu - kami - Math.round((k.LAIN || 0) * 0.7)), pel = clamp(USUL.asas - kurang / k.jumlah * 1.6 + ((Number(p.reputasi) || 50) - 50) * 0.004 + Math.min(0.1, (Number(p.ip) || 0) / 10000), 0.05, 0.6);
    var sebab = (pr && pr.aktif) || (p.prk && p.prk.aktif) ? 'Pilihan raya sedang berjalan.' : d.usulIdx && idx(p) - d.usulIdx < USUL.jeda ? 'Usul hanya sekali setahun.' : (Number(p.ap) || 0) < USUL.ap ? 'AP tidak mencukupi.' : (Number(p.ip) || 0) < USUL.ip ? 'IP tidak mencukupi.' : !cukup(p, USUL.myr) ? 'Dana tidak mencukupi.' : '';
    return { kami: kami, lawan: lawan, perlu: perlu, kurang: kurang, peluang: Math.round(pel * 100), sebab: sebab, kos: USUL, negeri: String(p.negeri || '') };
  }
  function kemukaUsul(o) {
    var p = S().loadPlayer(), u = usulKeadaan(p), r = rng(o); if (!u) { return { ok: false, ralat: 'Hanya ADUN pembangkang.' }; } if (u.sebab) { return { ok: false, ralat: u.sebab }; }
    var d = getSidang(p), ya = r() * 100 < u.peluang, sokong = ya ? u.perlu + Math.floor(r() * 2) : Math.max(u.kami, u.perlu - 1 - Math.floor(r() * 3)); d.usulIdx = idx(p); if (ya) { d.laras = 0; } sejarahTambah(d, { jenis: 'tp', lulus: !ya, sokong: sokong, tahun: p.tahun, bulan: p.bulan });
    var res = simpan(d, { ap: -USUL.ap, ip: -USUL.ip, myr: -USUL.myr, reputasi: ya ? USUL.lulus : USUL.gagal }, { log: { tindakan: 'dun_usul', nama: 'Usul tidak percaya di DUN: ' + (ya ? 'lulus' : 'gagal') + ' (' + sokong + ')', peringkat: 'ahli' } }); if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    if (!ya) { return { ok: true, lulus: false, mesej: 'Usul GAGAL: ' + sokong + ' undi sokong, perlu ' + u.perlu + '. Reputasi ' + USUL.gagal + '.' }; }
    var snap = bubarDUN(o); return { ok: true, lulus: true, snap: true, mesej: 'Usul LULUS dengan ' + sokong + ' undi. Kerajaan negeri tumbang dan PRN diadakan di negeri ini sahaja.', peristiwa: snap && snap.peristiwa ? snap.peristiwa : [] };
  }
  function selesaikanTP(o) {
    var p = S().loadPlayer(), d = getSidang(p), t = d.tp, k = kerusi(p);
    if (!t) { return { ok: false, ralat: 'Tiada usul undi tidak percaya.' }; }
    var sokong = t.setia + Math.round(t.goyah * CONFIG.TP.BAHAGIAN_GOYAH), selamat = sokong >= k.ambang, mesej, ev = [];
    sejarahTambah(d, { jenis: 'tp', lulus: selamat, sokong: sokong, tahun: p.tahun, bulan: p.bulan });
    d.tp = null; d.tpTerakhir = idx(p);
    if (selamat) {
      d.laras = clamp((Number(d.laras) || 0) + CONFIG.TP.SELAMAT.kestabilan, -60, 60);
      mesej = 'Menteri Besar SELAMAT daripada Usul Undi Tidak Percaya dengan ' + sokong + ' undi (perlu ' + k.ambang + '). Tadbir Urus +' + CONFIG.TP.SELAMAT.rating + '%.';
      simpan(d, {}, { log: { tindakan: 'dun_tp', nama: 'Selamat daripada undi tidak percaya (' + sokong + ')', peringkat: 'ahli' } });
      terapRating({ rating: CONFIG.TP.SELAMAT.rating, tekanan: CONFIG.TP.SELAMAT.tekanan });
      return { ok: true, selamat: true, sokong: sokong, mesej: mesej, peristiwa: [{ jenis: 'dewan', mesej: mesej }] };
    }
    d.laras = 0;
    simpan(d, { reputasi: -3 }, { log: { tindakan: 'dun_tp', nama: 'Kerajaan negeri tumbang: undi tidak percaya (' + sokong + ')', peringkat: 'ahli' } });
    var snap = bubarDUN(o);
    mesej = 'Kerajaan negeri TUMBANG: hanya ' + sokong + ' undi sokong (perlu ' + k.ambang + '). DUN dibubarkan; Pilihan Raya Negeri Mengejut diisytiharkan.';
    ev.push({ jenis: 'dewan', mesej: mesej }); if (snap && snap.peristiwa) { ev = ev.concat(snap.peristiwa); }
    return { ok: true, selamat: false, sokong: sokong, mesej: mesej, peristiwa: ev, snap: !!snap };
  }
  function tindakTP(id, o) {
    var p = S().loadPlayer(), d = getSidang(p), t = d.tp, r = rng(o), a = TP_TINDAK[id], k = kerusi(p);
    if (!t) { return { ok: false, ralat: 'Tiada usul undi tidak percaya.' }; }
    if (!a) { return { ok: false, ralat: 'Tindakan tidak sah.' }; }
    var sem = tpSemasa(p).tindakan.filter(function (x) { return x.id === id; })[0];
    if (!sem.boleh) { return { ok: false, ralat: sem.sebab }; }
    if (id === 'bubar') {
      d.tp = null; d.tpTerakhir = idx(p); d.laras = 0; simpan(d, {}, { log: { tindakan: 'dun_bubar', nama: 'Menasihatkan pembubaran DUN', peringkat: 'ahli' } });
      var snap = bubarDUN(o); return { ok: true, tamat: true, snap: true, mesej: 'DUN dibubarkan atas nasihat anda. PRN Mengejut diisytiharkan.', peristiwa: snap && snap.peristiwa ? snap.peristiwa : [] };
    }
    var kesan = {}, n = 0, mesej = '', kk = null, w = Math.max(1, Math.round(k.jumlah / 222 * 2 * 100) / 100);
    if (id !== 'tunggu') { kesan.ap = -CONFIG.AP_LOBI; } if (a.myr) { kesan.myr = -a.myr; } if (a.ip) { kesan.ip = -a.ip; }
    if (id === 'pujuk') { n = pindah(t, 'goyah', 'setia', Math.max(1, Math.round(antara(r, 4, 9) * k.jumlah / 222 * 2))); mesej = 'ADUN gabungan dipujuk: +' + n + ' undi setia.'; }
    else if (id === 'janji') { n = pindah(t, 'goyah', 'setia', Math.max(1, Math.round(8 * k.jumlah / 222 * 2))); mesej = 'Jawatan dijanjikan: +' + n + ' undi setia. Risiko rombakan meningkat.'; kk = { rombak: 10, tekanan: 4 }; }
    else if (id === 'rayu') { var hub = Number(PRU() ? PRU().getPRU(p).hubunganGabungan : 50) || 50; n = pindah(t, 'goyah', 'setia', Math.max(1, Math.round(clamp(3 + hub / 20, 3, 8) * k.jumlah / 222 * 2))); mesej = 'Rayuan kepada rakan gabungan: +' + n + ' undi setia.'; }
    else { mesej = 'Hari ' + t.hari + ' berlalu tanpa tindakan.'; }
    t.log.push('Hari ' + t.hari + ': ' + mesej); t.hari += 1;
    var tamat = t.hari > CONFIG.TP.HARI, res = simpan(d, kesan, { log: { tindakan: 'dun_tp_tindak', nama: a.nama, peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    if (kk) { terapRating(kk); }
    if (tamat) { var z = selesaikanTP(o); z.tamat = true; return z; }
    return { ok: true, mesej: mesej, tp: t, tamat: false };
  }

  /* ---------- Soal Jawab Lisan (kepada EXCO) ---------- */
  function janaSoalan(p, o) {
    var dw = DW(), r = rng(o), kat = dw.kategoriPemain(p), pool = dw.SOALAN.filter(function (q) { return q.kategori === null || kat.indexOf(q.kategori) >= 0; });
    var q = pool[Math.floor(r() * pool.length)], W0 = modul('MyPolitikWakil', 'wakil.js'), yb = W0 ? W0.ybLawan(p, true, r) : 'YB Pembangkang';
    return { id: q.id, soal: q.soal, isu: q.isu, yb: yb, bulan: p.bulan, tahun: p.tahun };
  }
  function soalanSemasa(p) {
    var q = getSidang(p).soalan; if (!q) { return null; }
    var W1 = modul('MyPolitikWakil', 'wakil.js'); return { id: q.id, soal: q.soal, isu: q.isu, yb: W1 ? W1.betulYB(p, true, q.yb) : q.yb, jawapan: Object.keys(JAWAPAN).map(function (k) { var j = JAWAPAN[k]; return { id: k, nama: j.nama, ikon: j.ikon, teks: j.teks.replace('{isu}', q.isu), kesan: j.kesan || null, rawak: j.rawak || null }; }) };
  }
  function jawabSoalan(jid, o) {
    var p = S().loadPlayer(), d = getSidang(p), q = d.soalan, r = rng(o), j = JAWAPAN[jid];
    if (!q) { return { ok: false, ralat: 'Tiada soalan menunggu.' }; } if (!j) { return { ok: false, ralat: 'Jawapan tidak sah.' }; }
    var x, jaya = null, mesej = j.nama + '.';
    if (j.rawak) { jaya = r() < j.rawak.p; x = jaya ? j.rawak.jaya : j.rawak.gagal; mesej += jaya ? ' Jawapan meyakinkan.' : ' Dibidas balas oleh pembangkang.'; } else { x = j.kesan; }
    var kesan = {}; if (x.ip) { kesan.ip = x.ip; } if (x.rep) { kesan.reputasi = x.rep; }
    if (x.kestabilan) { d.laras = clamp((Number(d.laras) || 0) + x.kestabilan, -60, 60); }
    d.soalan = null;
    var res = simpan(d, kesan, { log: { tindakan: 'dun_soalan', nama: 'Soal jawab lisan DUN: ' + q.isu + ' (' + j.nama + ')', peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    terapRating({ rating: x.rating || 0, tekanan: x.tekanan || 0 });
    if (x.stress) { var st = ST(); if (st && st.laras) { st.laras({ stress: x.stress }); } }
    return { ok: true, mesej: mesej, stress: x.stress || 0, ip: x.ip || 0, rating: x.rating || 0, reputasi: x.rep || 0, jaya: jaya };
  }

  /* ---------- Denyut bulanan ---------- */
  /* v16.55 (baris 195): sidang DUN bagi ADUN yang bukan EXCO (termasuk pembangkang): soalan lisan dan perbahasan, sekali setiap sidang */
  var HUJAH = {
    soal: { ap: 1, nama: 'Soalan lisan kepada EXCO', peluang: 0.6 },
    sokong: { ap: 1, nama: 'Sokong usul kerajaan negeri', kesan: { reputasi: 1 } },
    bangkang: { ap: 1, nama: 'Bangkang usul kerajaan negeri', kesan: { kesetiaan: { akarUmbi: 2 } } }
  };
  function sidangADUN(p) {
    if (!p || !statusADUN(p) || exco(p) || !kerusi(p)) { return null; }
    var b = parseInt(p.bulan, 10), bln = CONFIG.SESI.concat([CONFIG.BULAN_BAJET]), buka = bln.indexOf(b) >= 0, kunci = p.tahun + '-' + b, d = getSidang(p), h = d.hujah && d.hujah.kunci === kunci ? d.hujah : { kunci: kunci };
    var l = enakmenSenarai(), t = !buka ? '' : b === CONFIG.BULAN_BAJET ? bajet(p.tahun).tajuk : l.length ? l[Math.floor(S().rngBerbenih([p.id, 'sidangDUN', kunci].join('|'))() * l.length)].tajuk : '';
    return { buka: buka, tajuk: t, seterusnya: bln.filter(function (x) { return x > b; })[0] || bln[0], soal: !!h.soal, bahas: h.bahas || '', ap: Number(p.ap) || 0, hujah: h };
  }
  function berhujah(kod, o) {
    var p = S().loadPlayer(), x = sidangADUN(p), c = HUJAH[kod]; if (!x || !c) { return { ok: false, ralat: 'Tindakan tidak sah.' }; }
    if (!x.buka) { return { ok: false, ralat: 'DUN tidak bersidang bulan ini.' }; } if (kod === 'soal' ? x.soal : x.bahas) { return { ok: false, ralat: 'Sudah dilakukan dalam sidang ini.' }; } if (x.ap < c.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var d = getSidang(p), jaya = kod !== 'soal' || rng(o)() < c.peluang, k = Object.assign({ ap: -c.ap }, kod === 'soal' ? (jaya ? { reputasi: 1, kesetiaan: { akarUmbi: 1 } } : {}) : c.kesan);
    d.hujah = x.hujah; if (kod === 'soal') { d.hujah.soal = true; } else { d.hujah.bahas = kod; }
    var h = S().applyEffects(k, { kiraTindakan: true, patch: { dunSidang: d }, log: { tindakan: 'dun_' + kod, nama: c.nama, peringkat: 'ahli' } }); if (!h || !h.ok) { return { ok: false, ralat: (h && h.ralat) || 'Gagal.' }; }
    return { ok: true, jaya: jaya, mesej: kod === 'soal' ? (jaya ? 'Soalan anda mendapat liputan media. Reputasi +1, Akar umbi +1.' : 'EXCO menjawab dengan baik. Tiada kesan.') : kod === 'sokong' ? 'Anda menyokong usul kerajaan negeri. Reputasi +1.' : 'Anda membangkang usul kerajaan negeri. Akar umbi +2.' };
  }

  function prosesBulan(o) {
    var ev = [], p = S() && S().loadPlayer();
    if (!p || p.tamat || !aktif(p)) { return { peristiwa: ev }; }
    var d = getSidang(p), r = rng(o), ubah = false;
    if (d.laras) { d.laras = d.laras > 0 ? Math.max(0, d.laras - CONFIG.KESTABILAN_SUSUT) : Math.min(0, d.laras + CONFIG.KESTABILAN_SUSUT); ubah = true; }
    if (d.undi && !bolehBentang(p)) { d.undi = null; ubah = true; }
    if (ubah) { simpan(d, {}); p = S().loadPlayer(); d = getSidang(p); }
    if (d.tp) { var z = selesaikanTP(o); ev = ev.concat(z.peristiwa || []); p = S().loadPlayer(); d = getSidang(p); if (!z.selamat) { return { peristiwa: ev }; } }
    if (CONFIG.SESI.indexOf(parseInt(p.bulan, 10)) >= 0) { ev.push({ jenis: 'dewan_sesi', mesej: 'Sidang DUN dibuka' + (parseInt(p.bulan, 10) === CONFIG.BULAN_BAJET ? ' (Bajet Negeri dibentangkan bulan ini).' : '.') }); }
    if (bolehPicuTP(p)) {
      var k = kerusi(p); d = mulaTP(p); simpan(d, {}, { log: { tindakan: 'dun_tp_mula', nama: 'Usul Undi Tidak Percaya terhadap Menteri Besar', peringkat: 'ahli' } });
      ev.push({ jenis: 'dewan_tp', mesej: 'Pembangkang mengemukakan Usul Undi Tidak Percaya terhadap Menteri Besar! Anda ada ' + CONFIG.TP.HARI + ' hari untuk mengumpul ' + k.ambang + ' kerusi.' });
      return { peristiwa: ev };
    }
    if (exco(p) && adaKerajaan(p)) {
      if (d.soalan) { simpan(d, {}); terapRating({ rating: CONFIG.SOALAN_DIAM.rating, tekanan: CONFIG.SOALAN_DIAM.tekanan }); ev.push({ jenis: 'dewan', mesej: 'Soalan lisan pembangkang tidak dijawab: dianggap mengelak (Tadbir Urus ' + CONFIG.SOALAN_DIAM.rating + '%).' }); d.soalan = null; }
      if (r() < CONFIG.SOALAN_PELUANG) { d.soalan = janaSoalan(p, o); simpan(d, {}); ev.push({ jenis: 'dewan_soalan', mesej: 'Waktu Pertanyaan: ' + d.soalan.yb + ' mengemukakan soalan kepada anda di DUN.' }); } else { simpan(d, {}); }
    }
    return { peristiwa: ev };
  }

  function ringkasan(p) {
    var d = getSidang(p), k = kerusi(p), sb = senaraiBentang(p);
    var GSm = modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js'), GSg = GSm ? GSm.gab(p) : null, TGm = modul('MyPolitikTukarGabungan', 'tukar-gabungan.js'), TGg = TGm ? TGm.kini(p) : null; if (TGg) { GSg = TGg === 'SOLO' ? p.parti : TGg; }   // v16.13
    return { aktif: aktif(p), dun: true, peranan2: statusADUN(p) ? 'ADUN' : 'EXCO', kerusi: k, ambang: k ? k.ambang : 0, kerajaan: adaKerajaan(p), kestabilan: aktif(p) ? kestabilan(p) : null, rating: rating(p),
      menteri: exco(p), bolehBentang: bolehBentang(p), bentang: sb, undi: undiSemasa(p), tp: tpSemasa(p), soalan: soalanSemasa(p), sejarah: d.sejarah || [],
      peranan: statusADUN(p) ? 'ADUN' : 'EXCO', portfolio: exco(p) ? (peranKabinet(p).portfolioName || '') : '',
      label: { dewan: 'Dewan Undangan Negeri', usul: 'Enakmen', ketua: SW(p.parti) ? 'Premier' : 'Menteri Besar', gab: GSg ? GSg : SW(p.parti) ? 'GPS' : p.parti === 'PAS' || p.parti === 'BERSATU' || p.parti === 'PEJUANG' ? 'PN' : p.parti === 'PKR' || p.parti === 'DAP' || p.parti === 'AMANAH' ? 'PH' : p.parti === 'BERJASA' ? 'BERJASA' : p.parti === 'PSM' ? 'PSM' : p.parti === 'BERSAMA' ? 'BERSAMA' : p.parti === 'MUDA' ? 'MUDA' : p.parti === 'PSENDIRI' ? 'PSENDIRI' : p.parti === 'WARISAN' ? 'Warisan' : /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS)$/.test(p.parti) ? 'GRS' : 'BN', tab: 'DUN', negeri: (PRU() && PRU().negeriADUN ? PRU().negeriADUN(p) : p.negeri) || '' } };
  }

  return {
    CONFIG: CONFIG, LOBI: LOBI, TP_TINDAK: TP_TINDAK, ENAKMEN: enakmenSenarai,
    setRng: function (f) { rngLalai = f || Math.random; },
    sidangADUN: sidangADUN, berhujah: berhujah, usulKeadaan: usulKeadaan, kemukaUsul: kemukaUsul, getDewan: getSidang, aktif: aktif, kerusi: kerusi, kestabilan: kestabilan, senaraiBentang: senaraiBentang,
    mulaBentang: mulaBentang, undiSemasa: undiSemasa, lobi: lobi, undi: undi, tarikBalik: tarikBalik,
    tpSemasa: tpSemasa, tindakTP: tindakTP, selesaikanTP: selesaikanTP, bolehPicuTP: bolehPicuTP,
    soalanSemasa: soalanSemasa, jawabSoalan: jawabSoalan, prosesBulan: prosesBulan, ringkasan: ringkasan
  };
});
/* js/dewan-3d.js */
;/* ==========================================================================
   Nusa Politik — js/dewan-3d.js   (v16.00)
   Paparan 3D pilihan bagi carta Dewan (tab Dewan) dan belah bahagi RUU / Bajet. 2D (js/dewan-ui.js) kekal sebagai lalai.
   Enjin (js/dewan-3d-enjin.js, three.js; sumber tools/dewan3d/enjin.mjs) hanya dimuat apabila pemain memilih 3D.
   Paparan sahaja: angka dan keputusan datang daripada dewan-ui.js / dewan.js. Gagal / terlalu perlahan: kembali ke 2D.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, KUNCI = 'nusa-dewan-3d', FAIL = 'js/dewan-3d-enjin.js?v=7f251762';
  var janji = null, en = null, el = null, data = null, dipasang = false, sidang = false;   // sidang: pentas sedang digunakan oleh modal belah bahagi
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(m, j) { if (U().toast) { U().toast(m, j); } }
  function aktif() { try { return W.localStorage.getItem(KUNCI) === '1'; } catch (e) { return false; } }
  function simpan(v) { try { if (v) { W.localStorage.setItem(KUNCI, '1'); } else { W.localStorage.removeItem(KUNCI); } } catch (e) { /* abai */ } }
  function muat() {
    if (W.NusaDewan3DEnjin) { return Promise.resolve(W.NusaDewan3DEnjin); }
    if (!janji) {
      janji = new Promise(function (ya, tak) { var s = D.createElement('script'); s.src = FAIL; s.onload = function () { if (W.NusaDewan3DEnjin) { ya(W.NusaDewan3DEnjin); } else { tak(new Error('enjin')); } }; s.onerror = function () { s.remove(); tak(new Error('muat')); }; D.head.appendChild(s); });
      janji.catch(function () { janji = null; });
    }
    return janji;
  }
  function tutup() { if (en) { en.mati(); en = null; } if (el) { el.remove(); el = null; } }
  function undur(m) { simpan(false); tutup(); toast(m, 'ralat'); if (U().render) { U().render(); } }

  function binaEl(E) {
    el = D.createElement('div'); el.className = 'd3';
    el.innerHTML = '<div class="d3-pentas"><canvas role="img"></canvas><span class="d3-anda" hidden>ANDA</span></div>' +
      '<div class="d3-lihat" role="group" aria-label="Sudut pandangan"><button type="button" class="btn btn--sm btn--primary" data-d3v="dewan">Seluruh dewan</button><button type="button" class="btn btn--sm btn--ghost" data-d3v="anda">Kerusi anda</button><button type="button" class="btn btn--sm btn--ghost" data-d3v="speaker">Speaker</button></div><p class="note d3-info" role="status"></p>';
    var k = el.querySelector('canvas'); k.setAttribute('aria-label', 'Dewan 3D: seret untuk memusing, cubit untuk zum, ketik kerusi untuk maklumat.');
    en = E.buat({ kanvas: k, bekas: el.querySelector('.d3-pentas'), label: el.querySelector('.d3-anda'), ketik: info,
      perlahan: function () { if (!api.uji) { undur('Paparan 3D terlalu perlahan pada peranti ini. Kembali ke 2D.'); } },
      hilang: function () { undur('Paparan 3D terhenti. Kembali ke 2D.'); } });
  }
  function info(a) {
    var p = el && el.querySelector('.d3-info'); if (!p) { return; }
    p.innerHTML = a ? '<i style="background:' + esc(a.warnaB) + '"></i>' + (a.me ? '⭐ <span>Kerusi anda</span>: <b data-i18n-skip>' + esc(a.nama) + '</b> · ' : '') + '<b>' + esc(a.blok) + '</b>' + (data && data.ringkas ? '' : ' · <span>' + (a.kj ? 'Kerajaan' : 'Pembangkang') + '</span>') : '<span>Seret untuk memusing. Ketik kerusi untuk melihat partinya.</span>';
  }
  function pandang(v) { if (!en) { return; } en.ke(v); tandaV(v); }
  function tandaV(v) { Array.prototype.forEach.call(el.querySelectorAll('[data-d3v]'), function (b) { var on = b.getAttribute('data-d3v') === v; b.classList.toggle('btn--primary', on); b.classList.toggle('btn--ghost', !on); b.setAttribute('aria-pressed', String(on)); }); }
  /** v16.27: kerusi pemain ikut jawatan dalam susunan 3D sendiri (barisan hadapan untuk pemimpin). */
  function duduk(E, d) {
    var T = W.NusaDewan_UI && W.NusaDewan_UI.tempatDuduk; if (!d.anda || d.anda.tahap === undefined || !E.susun || !T) { return d; } var m = 0, b = null; d.blok.forEach(function (x) { if (d.anda.i >= m && d.anda.i < m + x.n) { b = [m, x.n]; } m += x.n; });
    return b ? Object.assign({}, d, { anda: Object.assign({}, d.anda, { i: T(E.susun(d.jumlah).pos, b[0], b[1], d.anda.tahap, d.anda.nama) }) }) : d;
  }
  /** Letak pentas (satu sahaja, dikongsi) ke dalam bekas dan papar data. */
  function pasang(bekas, d) {
    return muat().then(function (E) {
      if (!bekas.isConnected) { return false; }
      if (!el) { binaEl(E); }
      bekas.innerHTML = ''; bekas.appendChild(el);
      en.latar(getComputedStyle(D.documentElement).getPropertyValue('--bg').trim() || '#FFE45C');
      el.querySelector('[data-d3v="anda"]').hidden = !d.anda; el.querySelector('[data-d3v="speaker"]').textContent = d.ketua || 'Speaker'; info(null); en.batalUndi(); en.data(duduk(E, d)); en.saiz(); return true;
    });
  }
  function gagal() { undur('Paparan 3D tidak dapat dimuat. Semak sambungan internet; carta 2D digunakan.'); }
  function segera() {
    dipasang = false; if (sidang || !aktif() || !data) { return; }
    var b = D.querySelector('#panel-dewan [data-d3]'); if (!b || (el && b.contains(el))) { return; }
    pasang(b, data).catch(gagal);
  }
  /** HTML bekas untuk carta; pentas dipasang selepas DOM dikemas kini. */
  function tempat(d) { data = d; if (!dipasang) { dipasang = true; W.setTimeout(segera, 0); } return '<div class="d3-bekas" data-d3><p class="note">Memuatkan paparan 3D…</p></div>'; }
  function togol() { var on = aktif(); return '<div class="d3-togol" role="group" aria-label="Paparan carta"><button type="button" class="btn btn--sm ' + (on ? 'btn--ghost' : 'btn--primary') + '" data-d3t="2" aria-pressed="' + !on + '">2D</button><button type="button" class="btn btn--sm ' + (on ? 'btn--primary' : 'btn--ghost') + '" data-d3t="3" aria-pressed="' + on + '">3D</button></div>'; }

  /** Mainkan belah bahagi yang SUDAH dikira. r = { tajuk, sokong, bantah, ambang }. Pulang true jika dipaparkan. */
  function undian(r, d) {
    if (!aktif() || !d || !U().modal) { return Promise.resolve(false); }
    sidang = true; D.body.classList.add('d3-sidang');                       // notis "Lulus / Gagal" disorok supaya keputusan tidak terdedah awal
    return muat().then(function () {
      var jum = r.sokong + r.bantah;
      var m = U().modal({ tajuk: '🗳️ Belah bahagi', isi: '<p class="note"><b>' + esc(r.tajuk || '') + '</b></p><div class="d3-bekas" id="d3-undi"></div><div class="d3-kira"><span><span>Sokong</span> <b id="d3-ya">0</b></span><span><b id="d3-tak">0</b> <span>Bantah</span></span></div>' +
        '<div class="d3-bar" aria-hidden="true"><i id="d3-bya"></i><i id="d3-btak"></i><b style="left:' + (r.ambang / jum * 100) + '%"></b></div><p class="note"><span>Penyokong berdiri; pembantah pudar.</span> <span>Perlu ' + r.ambang + ' sokong.</span></p>', butang: [{ label: '⏭️ Langkau', nilai: true, kelas: 'btn--primary' }] });
      var ya = D.getElementById('d3-ya'), tak = D.getElementById('d3-tak'), by = D.getElementById('d3-bya'), bt = D.getElementById('d3-btak');
      pasang(D.getElementById('d3-undi'), d).then(function (ok) {
        if (!ok) { return; } tandaV('dewan'); el.classList.add('d3--undi');
        en.undi({ sokong: r.sokong }, function (a, b) { ya.textContent = a; tak.textContent = b; by.style.width = a / jum * 100 + '%'; bt.style.width = b / jum * 100 + '%'; },
          function () { var k = D.querySelector('#modal-kaki button'); if (k && ya.isConnected) { k.textContent = 'Lihat keputusan'; } });
      }).catch(function () { simpan(false); tutup(); var b = D.querySelector('#modal-kaki button'); if (b) { b.click(); } });
      return m.then(function () { sidang = false; D.body.classList.remove('d3-sidang'); if (en) { en.batalUndi(); } if (el) { el.classList.remove('d3--undi'); el.remove(); } return true; });
    }).catch(function () { sidang = false; D.body.classList.remove('d3-sidang'); simpan(false); return false; });
  }

  D.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-d3v],[data-d3t]') : null; if (!t) { return; }
    if (t.hasAttribute('data-d3v')) { pandang(t.getAttribute('data-d3v')); return; }
    var on = t.getAttribute('data-d3t') === '3'; if (on === aktif()) { return; }
    simpan(on); if (!on) { tutup(); } if (U().render) { U().render(); }
  });
  var st = D.createElement('style');
  st.textContent = '.d3-sidang #toasts{visibility:hidden}.d3-togol,.d3-lihat{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0}.d3-bekas{min-height:min(88vw,430px)}.d3-bekas>.note{text-align:center;padding-top:30%}' +
    '.d3-pentas{position:relative;height:min(78vw,380px);border:3px solid var(--border,#111);border-radius:12px;overflow:hidden;background:var(--bg)}.d3-pentas canvas{display:block;width:100%;height:100%;cursor:grab}.d3-pentas canvas:active{cursor:grabbing}' +
    '.d3-anda{position:absolute;left:0;top:0;background:#111;color:#FFE45C;font-weight:800;font-size:.74rem;padding:1px 8px;border-radius:6px;pointer-events:none}.d3-anda[hidden]{display:none}' +
    '.d3-info{text-align:center;min-height:1.5em}.d3-info i{display:inline-block;width:11px;height:11px;border-radius:50%;border:1.5px solid #111;margin-right:5px;vertical-align:-1px}' +
    '#d3-undi{min-height:0}.d3--undi .d3-lihat,.d3--undi .d3-info{display:none}.d3-kira{display:flex;justify-content:space-between;margin-top:8px;font-weight:700}.d3-kira b{font-size:1.4rem;font-variant-numeric:tabular-nums}' +
    '.d3-bar{position:relative;height:16px;border:2px solid var(--border,#111);border-radius:8px;overflow:hidden;background:var(--bg-elev-1,#fff)}.d3-bar i{position:absolute;top:0;bottom:0;width:0}#d3-bya{left:0;background:#2E9E5B}#d3-btak{right:0;background:#D7263D}.d3-bar b{position:absolute;top:0;bottom:0;border-left:2px dashed #111}';
  D.head.appendChild(st);
  var api = { muat: muat, aktif: aktif, tempat: tempat, togol: togol, undian: undian, enjin: function () { return en; }, uji: false };
  W.NusaDewan3D = api;
})(window);
