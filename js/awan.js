/* ==========================================================================
   Nusa Politik — js/awan.js   (v16.98, mockup v16-log-masuk-google dipersetujui)
   ☁️ Simpanan awan pilihan (log masuk Google, Firestore). Simpanan pada peranti kekal sebagai simpanan utama; awan ialah salinan yang disegerakkan.
     Awan: pemain/{uid}/simpanan/slot1..slot5 = { d: data dimampat, m: ringkasan, w: kunci watak, n: semakan, p: id peranti, t: masa pelayan }
           slotX_v1..v3 = tiga versi lama (paling banyak satu sehari, dan setiap kali satu versi diganti selepas konflik).
     Setiap slot peranti dipaut kepada satu dokumen awan; tanpa pautan, watak dipadankan melalui kunci watak.
     Penanda kemajuan (tanda) = watak + bulan permainan + masa tindakan terakhir, supaya migrasi versi tidak dianggap sebagai perubahan.
     Kedua-dua pihak berubah = KONFLIK: pemain memilih; versi yang tidak dipilih disimpan sebagai versi lama.
     Awan yang dipadam pada peranti lain tidak pernah memadam simpanan pada peranti ini.
   Setempat: nusa_awan = { uid, peranti, slot: { 1: { dok, n, tanda, uid, masa, hariV, v, lepas } } }
   Tiada simpanan permainan dibaca tanpa log masuk. Penyesuai (js/firebase-nusa.js) dimuatkan hanya apabila diperlukan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.NusaAwan = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';
  var KUNCI = 'nusa_awan', DOK = ['slot1', 'slot2', 'slot3', 'slot4', 'slot5'], JEDA = 2700000, SEMBUNYI = 1200000, CEPAT = 120000, CEPAT_MAKS = 12, KEMBALI = 300000, SEMAK = 600000, PENUH = 21600000, HAD = 690000, VERSI_MAKS = 3;
  var A = null, pengguna = null, dengar = [], status = 'mati', masaAkhir = 0, konflik = {}, sibuk = null, pendam = null;
  function SL() { return root.MyPolitikSlot; }
  function ls() { try { return root.localStorage; } catch (e) { return null; } }
  function baca() { var o = null; try { o = JSON.parse(ls().getItem(KUNCI) || 'null'); } catch (e) { o = null; } o = o && typeof o === 'object' ? o : {}; o.slot = o.slot && typeof o.slot === 'object' ? o.slot : {}; if (!o.peranti) { o.peranti = 'p' + Math.random().toString(36).slice(2, 10); } return o; }
  function tulis(o) { try { ls().setItem(KUNCI, JSON.stringify(o)); } catch (e) { /* storan penuh: pautan dibina semula melalui kunci watak */ } }
  function ubahSlot(n, x) { var o = baca(); if (x === null) { delete o.slot[n]; } else { o.slot[n] = Object.assign({}, o.slot[n] || {}, x); } tulis(o); }
  /* v17.15: jimat kuota percuma Firestore. Kuota ditetapkan semula pada tengah malam waktu Pasifik (4 petang atau 3 petang di Malaysia). */
  function setSemula() { try { var h = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (z) { h[z.type] = Number(z.value); }); return Date.now() + (1440 - (h.hour * 60 + h.minute)) * 60000; } catch (e) { return Date.now() + 3600000; } }
  function gagalAwan(e) { var k = kodRalat(e); if (k === 'had') { var o = baca(); o.had = Math.min(setSemula(), Date.now() + 1800000); tulis(o); } siar(k); return { ok: false, ralat: k }; }
  /** Kuota habis: cubaan automatik berhenti sehingga 30 minit. Butang "Segerak sekarang" tetap mencuba. */
  function tahan() { return (Number(baca().had) || 0) > Date.now(); }
  function lepasHad() { var o = baca(); if (o.had) { delete o.had; tulis(o); } }
  function akhir(n) { var L = baca().slot[n]; return Math.max(masaAkhir, L && Number(L.masa) || 0); }
  function siar(s) { if (s) { status = s; } dengar.forEach(function (f) { try { f(status); } catch (e) { /* abaikan */ } }); }
  /* ---------- Bungkus ---------- */
  function kunciStor(n, j) { n = Number(n); return n === SL().aktif() ? 'myPolitik_' + j : SL().kunci(n, j); }
  function pemain(n) { try { var p = JSON.parse(ls().getItem(kunciStor(n, 'player')) || 'null'); return p && p.nama ? p : null; } catch (e) { return null; } }
  function tanda(p) { var g = p.log && p.log[0]; return SL().kunciWatak(p) + '|' + ((parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1)) + '|' + (g && g.masa || '') + (p.tamat ? '|t' : ''); }
  function kemas(n, p) {
    var o = { format: 'nusa-politik-save', v: 1, masa: new Date().toISOString(), player: p }, P = root.MyPolitikPencapaian;
    ['events', 'tutorial'].forEach(function (j) { try { o[j] = JSON.parse(ls().getItem(kunciStor(n, j)) || 'null'); } catch (e) { o[j] = null; } });
    try { var t = P && P.eksportWatak ? P.eksportWatak(p) : null; if (t) { o.pencapaian = t; } } catch (e) { /* tiada */ } return o;
  }
  function b64(u) { var s = '', i; for (i = 0; i < u.length; i += 8192) { s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); } return root.btoa(s); }
  async function mampat(teks) { var u = new TextEncoder().encode(teks); if (typeof CompressionStream !== 'function') { return 'P:' + b64(u); } return 'G:' + b64(new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer())); }
  async function buka(d) { var s = root.atob(String(d).slice(2)), u = new Uint8Array(s.length), i; for (i = 0; i < s.length; i++) { u[i] = s.charCodeAt(i); } if (d.charAt(0) === 'G') { u = new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); } return new TextDecoder().decode(u); }
  function ringkas(p) { return { nama: String(p.nama).slice(0, 60), jawatan: String(p.jawatan || 'Ahli Biasa').slice(0, 80), tahun: Number(p.tahun) || 2026, bulan: Number(p.bulan) || 1, tanda: tanda(p) }; }
  /* ---------- v17.25: tulis tanpa muat turun ----------
     Transaksi SDK memuat turun seluruh simpanan sebelum setiap penulisan (1 bacaan + data keluar). Di sini penulisan membawa syarat "dokumen belum berubah sejak masa u",
     jadi pelayan sendiri menolak jika peranti lain sudah menulis. Kali pertama: baca medan n sahaja. Sebarang jawapan luar jangka = kembali kepada transaksi biasa. */
  function nilai(v) { if (v === null || v === undefined) { return { nullValue: null }; } if (typeof v === 'number') { return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }; } if (typeof v === 'boolean') { return { booleanValue: v }; } if (typeof v === 'object') { var f = {}; Object.keys(v).forEach(function (k) { f[k] = nilai(v[k]); }); return { mapValue: { fields: f } }; } return { stringValue: String(v) }; }
  async function tulisAwan(n, dok, x, jangka) {
    var C = root.NUSA_FIREBASE, L = baca().slot[n] || {}, u = L.u && L.uN === jangka && L.uD === dok ? L.u : '', had = false;
    if (jangka !== null && A.token && C && C.projectId && typeof root.fetch === 'function') {
      try {
        var akar = 'projects/' + C.projectId + '/databases/(default)/documents', nama = akar + '/pemain/' + pengguna.uid + '/simpanan/' + dok, url = 'https://firestore.googleapis.com/v1/', kep = { Authorization: 'Bearer ' + await A.token() };
        if (!u && jangka > 0) { var g = await root.fetch(url + nama + '?mask.fieldPaths=n', { headers: kep }); if (g.status === 429) { had = true; } else if (g.ok) { var q = await g.json(); if (Number(q.fields && q.fields.n && q.fields.n.integerValue) === jangka) { u = q.updateTime || ''; } } }
        if (!had && (u || jangka === 0)) {
          var f = {}; Object.keys(x).forEach(function (k) { f[k] = nilai(x[k]); });
          var r = await root.fetch(url + akar + ':commit', { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, kep), body: JSON.stringify({ writes: [{ update: { name: nama, fields: f }, updateTransforms: [{ fieldPath: 't', setToServerValue: 'REQUEST_TIME' }], currentDocument: u ? { updateTime: u } : { exists: false } }] }) });
          if (r.status === 429) { had = true; } else if (r.ok) { var j = await r.json(), w = j.writeResults && j.writeResults[0]; return { ok: true, u: w && w.updateTime || '' }; }
        }
      } catch (e) { /* rangkaian atau pelayar: guna transaksi biasa */ }
      if (had) { throw Object.assign(new Error('had'), { code: 'resource-exhausted' }); }
    }
    return A.tulis(dok, x, jangka);
  }
  /* ---------- Hantar dan ambil ---------- */
  async function simpanVersi(n, dok, c) { if (!c || !c.d) { return; } var x = baca().slot[n] || {}, v = ((Number(x.v) || 0) % VERSI_MAKS) + 1; await A.tulis(dok + '_v' + v, { d: c.d, m: c.m, w: c.w, n: c.n, p: c.p }, null); ubahSlot(n, { v: v, hariV: hari() }); }
  function hari() { return new Date().toISOString().slice(0, 10); }
  async function hantar(n, p, dok, jangka, lama) {
    var d = await mampat(JSON.stringify(kemas(n, p))); if (d.length > HAD) { throw Object.assign(new Error('terlalu besar'), { code: 'besar' }); } var L = baca().slot[n] || {};
    if (lama && lama.d && (lama.w !== SL().kunciWatak(p) || L.hariV !== hari())) { await simpanVersi(n, dok, lama); }
    var r = await tulisAwan(n, dok, { d: d, m: ringkas(p), w: SL().kunciWatak(p), n: jangka + 1, p: baca().peranti }, jangka); if (!r.ok) { return r; } ubahSlot(n, { u: r.u || '', uN: jangka + 1, uD: dok, dok: dok, n: jangka + 1, tanda: tanda(p), uid: pengguna.uid, masa: Date.now(), lepas: false }); return r;
  }
  async function ambil(n, dok, c) {
    var r = SL().urai(await buka(c.d)); if (!r.ok) { throw Object.assign(new Error(r.ralat), { code: 'rosak' }); } var h = SL().pasang(n, r.data); try { ls().removeItem('myPolitik_import_sandar'); } catch (e) { /* abaikan */ } if (!h.ok) { throw Object.assign(new Error(h.ralat), { code: 'storan' }); }
    var p = pemain(n); ubahSlot(n, { dok: dok, n: Number(c.n) || 0, tanda: p ? tanda(p) : '', uid: pengguna.uid, masa: Date.now(), lepas: false }); return true;
  }
  /** Segerak satu slot. Pulang: 'sama' | 'hantar' | 'ambil' | 'konflik' | 'lepas' | 'penuh'. */
  async function satu(n, awan) {
    var p = pemain(n), L = baca().slot[n], dok, c; if (!p) { return 'kosong'; } if (L && L.uid && L.uid !== pengguna.uid) { return 'lain'; } if (L && L.lepas) { return 'lepas'; }
    if (!L || !L.dok) {
      if (!awan) { awan = await semua(); } var w = SL().kunciWatak(p), guna = dipaut(); dok = DOK.filter(function (k) { return awan[k] && awan[k].w === w && guna.indexOf(k) < 0; })[0];
      if (dok) { c = awan[dok]; if (!c.d) { ubahSlot(n, { dok: dok, uid: pengguna.uid, lepas: true, n: Number(c.n) || 0 }); return 'lepas'; } if (c.m && c.m.tanda === tanda(p)) { ubahSlot(n, { dok: dok, n: Number(c.n) || 0, tanda: tanda(p), uid: pengguna.uid, masa: Date.now() }); return 'sama'; } konflik[n] = { dok: dok, c: c }; return 'konflik'; }
      dok = DOK.filter(function (k) { return (!awan[k] || !awan[k].d) && guna.indexOf(k) < 0; })[0]; if (!dok) { return 'penuh'; } var h = await hantar(n, p, dok, awan[dok] ? Number(awan[dok].n) || 0 : 0, null); return h.ok ? 'hantar' : 'konflik';
    }
    dok = L.dok;
    if (!awan && L.hariV === hari() && tanda(p) !== L.tanda && String(L.tanda).indexOf(SL().kunciWatak(p) + '|') === 0) { var t0 = await hantar(n, p, dok, L.n, null); if (t0.ok) { delete konflik[n]; return 'hantar'; } }   // v17.15: transaksi sudah menyemak n; salinan awan tidak perlu dimuat turun dahulu
    c = awan ? awan[dok] : await A.baca(dok); if (awan && c === undefined) { c = null; }
    if (!c || !c.d) { ubahSlot(n, { lepas: true }); return 'lepas'; }
    var ubahS = tanda(p) !== L.tanda, ubahA = (Number(c.n) || 0) !== L.n; if (!ubahS && !ubahA) { ubahSlot(n, { masa: Date.now() }); return 'sama'; } if (ubahA && c.m && c.m.tanda === tanda(p)) { ubahSlot(n, { n: Number(c.n) || 0, tanda: tanda(p) }); return 'sama'; }
    if (ubahA) { var p1 = pemain(n); if (p1 && tanda(p1) !== L.tanda) { ubahS = true; } }   // pemain bertindak semasa bacaan awan berjalan
    if (ubahS && ubahA) { konflik[n] = { dok: dok, c: c }; return 'konflik'; } if (ubahA) { await ambil(n, dok, c); return 'ambil'; }
    var r = await hantar(n, p, dok, L.n, c); if (!r.ok) { var c9 = await A.baca(dok), p9 = pemain(n); if (c9 && c9.m && p9 && c9.m.tanda === tanda(p9)) { ubahSlot(n, { n: Number(c9.n) || 0, tanda: tanda(p9), masa: Date.now() }); return 'sama'; } konflik[n] = { dok: dok, c: c9 }; return 'konflik'; } delete konflik[n]; return 'hantar';
  }
  function dipaut() { var s = baca().slot; return Object.keys(s).filter(function (n) { return pengguna && s[n].uid === pengguna.uid && s[n].dok && pemain(Number(n)); }).map(function (n) { return s[n].dok; }); }
  /** v17.25: semua watak pada peranti sudah berpaut: baca dokumen itu sahaja; watak baharu dari peranti lain dicari setiap 6 jam (atau apabila pemain menekan segerak). */
  function semuaBerpaut() { var s = baca().slot, ada = 0; for (var n = 1; n <= 5; n++) { if (!pemain(n)) { continue; } ada++; if (!s[n] || !s[n].dok || s[n].uid !== pengguna.uid) { return false; } } return ada > 0; }
  async function semua(sen) { var r = {}, D9 = sen || DOK, l = await Promise.all(D9.map(function (k) { return A.baca(k); })); D9.forEach(function (k, i) { if (l[i]) { r[k] = l[i]; } }); return r; }
  function kodRalat(e) { var c = String(e && e.code || ''); return c === 'besar' || c === 'rosak' || c === 'storan' ? c : /permission/.test(c) ? 'izin' : /resource-exhausted/.test(c) ? 'had' : 'luar'; }
  /** Satu segerak pada satu masa. fn dijalankan selepas yang sedang berjalan selesai. */
  function kunciJalan(fn) { var x = (sibuk || Promise.resolve()).then(fn, fn); sibuk = x.catch(function () { /* abaikan */ }); return x; }
  /** Semua slot + watak awan yang belum ada pada peranti (skrin mula, selepas log masuk). */
  function segerakSemua(auto, jeda) {
    return kunciJalan(async function () {
      if (!A || !pengguna) { return { ok: false }; } if (auto && tahan()) { siar('had'); return { ok: false, ralat: 'had' }; }
      if (auto && Date.now() - (Number(baca().semua) || 0) < (jeda || SEMAK) && !Object.keys(konflik).length) { siar('ok'); masaAkhir = akhir(SL().aktif()); if (adaUbah()) { sentuh(); } return { ok: true, slot: {}, baharu: [], sisa: null }; }
      siar('jalan');
      try {
        var L0 = baca().slot; for (var q0 = 1; q0 <= 5; q0++) { if (L0[q0] && L0[q0].dok && L0[q0].uid === pengguna.uid && ls().getItem(kunciStor(q0, 'player')) === null) { if (!L0[q0].lepas) { await tandaPadam(L0[q0]); } ubahSlot(q0, null); } }   // butang Reset: slot berpaut tetapi kosong = dipadam oleh pemain
        var sbh = auto && Date.now() - (Number(baca().penuh) || 0) < PENUH && semuaBerpaut(), awan = sbh ? await semua(dipaut()) : await semua(), h = {}, n, baharu = [], sisa = []; for (n = 1; n <= 5; n++) { h[n] = await satu(n, awan); if (h[n] === 'hantar') { awan = Object.assign({}, awan); awan[baca().slot[n].dok] = { d: 'x', w: SL().kunciWatak(pemain(n)), n: baca().slot[n].n }; } }
        var guna = dipaut().concat(Object.keys(konflik).map(function (k) { return konflik[k].dok; })), w = [1, 2, 3, 4, 5].map(function (k) { var p = pemain(k); return p ? SL().kunciWatak(p) : ''; });
        for (var i = 0; i < DOK.length; i++) { var k = DOK[i], c = awan[k]; if (!c || !c.d || c.d === 'x' || guna.indexOf(k) >= 0 || w.indexOf(c.w) >= 0) { continue; } var s = [1, 2, 3, 4, 5].filter(function (q) { return !pemain(q); }); if (s.length) { var t = s.indexOf(SL().aktif()) >= 0 ? SL().aktif() : s[0]; await ambil(t, k, c); baharu.push(t); } else { sisa.push({ dok: k, m: c.m }); } }
        masaAkhir = Date.now(); lepasHad(); var oS = baca(); oS.semua = masaAkhir; if (!sbh) { oS.penuh = masaAkhir; } tulis(oS); siar(Object.keys(konflik).length ? 'konflik' : 'ok'); return { ok: true, slot: h, baharu: baharu, sisa: sisa };
      } catch (e) { return gagalAwan(e); }
    });
  }
  /** v17.10 (baris 377): peranti penuh: buka watak awan `dok` dalam slot n. Watak lama dihantar ke awan dahulu; jika tidak boleh, perlu paksa. */
  function gantiSlot(n, dok, paksa) {
    return kunciJalan(async function () {
      if (!A || !pengguna || DOK.indexOf(dok) < 0) { return { ok: false }; } siar('jalan');
      try {
        var c = await A.baca(dok); if (!c || !c.d) { siar('ok'); return { ok: false, ralat: 'tiada' }; } var p = pemain(n), h = p ? await satu(n, null) : 'kosong';
        if (h === 'konflik') { siar('konflik'); return { ok: false, ralat: 'konflik' }; } if (p && h !== 'sama' && h !== 'hantar' && h !== 'ambil' && !paksa) { siar(h); return { ok: false, ralat: 'belum' }; }
        ubahSlot(n, null); await ambil(n, dok, c); masaAkhir = Date.now(); siar('ok'); return { ok: true, aktif: Number(n) === SL().aktif() };
      } catch (e) { return gagalAwan(e); }
    });
  }
  function fail(n) { var p = pemain(n); return p ? JSON.stringify(kemas(n, p)) : ''; }
  /** Slot aktif sahaja (semasa bermain): 1 bacaan, 1 penulisan. auto = tanpa klik pemain. */
  function segerakAktif(auto) {
    return kunciJalan(async function () {
      if (!A || !pengguna) { return { ok: false }; } var n = SL().aktif(); if (konflik[n]) { return { ok: true, hasil: 'konflik' }; } if (auto && tahan()) { siar('had'); return { ok: false, ralat: 'had' }; } siar('jalan');
      try { var h = await satu(n, null); masaAkhir = Date.now(); lepasHad(); siar(h === 'konflik' ? 'konflik' : h === 'penuh' || h === 'lepas' || h === 'lain' ? h : 'ok'); return { ok: true, hasil: h }; } catch (e) { masaAkhir = Date.now(); return gagalAwan(e); }
    });
  }
  function adaUbah() { var n = SL().aktif(), p = pemain(n), L = baca().slot[n]; return !!(p && (!L || (L.uid === (pengguna && pengguna.uid) && !L.lepas && L.tanda !== tanda(p)))); }
  /** v17.15: permainan dibuka. Langkau jika slot ini baru sahaja disemak. */
  function segerakMula() {
    var n = SL().aktif(), L = baca().slot[n]; if (A && pengguna && L && L.dok && L.uid === pengguna.uid && !L.lepas && !konflik[n] && Date.now() - (Number(L.masa) || 0) < SEMAK) { masaAkhir = akhir(n); siar('ok'); if (adaUbah()) { sentuh(); } return Promise.resolve({ ok: true, hasil: 'sama' }); }
    return segerakAktif(true);
  }
  /** Dipanggil selepas setiap simpanan; menghantar paling kerap setiap JEDA. */
  function sentuh() { if (!A || !pengguna || pendam) { return; } pendam = root.setTimeout(function () { pendam = null; if (adaUbah()) { segerakAktif(true); } }, Math.max(4000, JEDA - (Date.now() - masaAkhir))); }
  /** v17.39 (baris 471): 12 penghantaran atau semakan pantas sehari bagi setiap peranti (jimat kuota); selepas itu jeda 20 minit. */
  function cepat(guna) { var o = baca(), h = hari(), c = o.cepat && o.cepat.h === h ? o.cepat.n : 0; if (c >= CEPAT_MAKS) { return false; } if (guna) { o.cepat = { h: h, n: c + 1 }; tulis(o); } return true; }
  /** Permainan dibuka semula pada skrin (peranti lain mungkin sudah bermain). Pulang seperti segerakAktif, atau null jika tidak perlu. */
  function kembali(lama) { var n = SL().aktif(), L = baca().slot[n]; if (!A || !pengguna || !L || !L.dok || L.lepas || konflik[n] || tahan() || lama < KEMBALI || Date.now() - masaAkhir < (cepat() ? CEPAT : SEMBUNYI)) { return Promise.resolve(null); } cepat(true); return segerakAktif(true); }
  function segera() { if (A && pengguna && adaUbah() && !tahan() && Date.now() - masaAkhir > (cepat() ? CEPAT : SEMBUNYI)) { cepat(true); if (pendam) { root.clearTimeout(pendam); pendam = null; } segerakAktif(true); } }
  /** Pilihan pemain: 'peranti' atau 'awan'. Versi yang tidak dipilih disimpan dahulu. */
  function selesaiKonflik(n, pilih) {
    return kunciJalan(async function () {
      var k = konflik[n]; if (!k) { return { ok: false }; } siar('jalan');
      try {
        var c = await A.baca(k.dok), p = pemain(n); if (pilih === 'awan' && c && c.d) { if (p) { await simpanVersi(n, k.dok, { d: await mampat(JSON.stringify(kemas(n, p))), m: ringkas(p), w: SL().kunciWatak(p), n: 0, p: baca().peranti }); } await ambil(n, k.dok, c); }
        else { if (c && c.d) { await simpanVersi(n, k.dok, c); } var r = await hantar(n, p, k.dok, c ? Number(c.n) || 0 : 0, null); if (!r.ok) { siar('konflik'); return { ok: false }; } }
        delete konflik[n]; masaAkhir = Date.now(); siar(Object.keys(konflik).length ? 'konflik' : 'ok'); return { ok: true, muat: pilih === 'awan' };
      } catch (e) { return gagalAwan(e); }
    });
  }
  async function versiLama(n) { var L = baca().slot[n]; if (!A || !pengguna || !L || !L.dok || L.uid !== pengguna.uid) { return []; } var l = await Promise.all([1, 2, 3].map(function (v) { return A.baca(L.dok + '_v' + v); })); return l.map(function (c, i) { return c && c.d ? { v: i + 1, m: c.m, masa: c.t && c.t.seconds ? c.t.seconds * 1000 : 0 } : null; }).filter(Boolean).sort(function (a, b) { return b.masa - a.masa; }); }
  /** Pulihkan versi lama; versi semasa disimpan sebagai versi lama terlebih dahulu. */
  function pulihVersi(n, v) {
    return kunciJalan(async function () {
      try { var L = baca().slot[n], c = await A.baca(L.dok + '_v' + v), p = pemain(n), kini = await A.baca(L.dok); if (!c || !c.d) { return { ok: false }; } var g = { d: await mampat(JSON.stringify(kemas(n, p))), m: ringkas(p), w: SL().kunciWatak(p), n: 0, p: baca().peranti }; if ((((Number(L.v) || 0) % VERSI_MAKS) + 1) === v) { ubahSlot(n, { v: v }); } await simpanVersi(n, L.dok, g); await ambil(n, L.dok, Object.assign({}, c, { n: kini ? Number(kini.n) || 0 : 0 })); var p2 = pemain(n); await hantar(n, p2, L.dok, kini ? Number(kini.n) || 0 : 0, null); siar('ok'); return { ok: true }; }
      catch (e) { return gagalAwan(e); }
    });
  }
  /** Slot dipadam oleh pemain: awan ditanda dipadam; kandungannya kekal sebagai versi lama. */
  async function tandaPadam(L) { var c = await A.baca(L.dok); if (c && c.d) { await A.tulis(L.dok + '_v1', { d: c.d, m: c.m, w: c.w, n: c.n, p: c.p }, null); await A.tulis(L.dok, { d: '', m: c.m, w: c.w, n: (Number(c.n) || 0) + 1, p: baca().peranti }, null); } }
  function selepasPadam(n) { var L = baca().slot[n]; ubahSlot(n, null); delete konflik[n]; if (!A || !pengguna || !L || !L.dok || L.uid !== pengguna.uid) { return Promise.resolve(); } return kunciJalan(async function () { try { await tandaPadam(L); } catch (e) { siar(kodRalat(e)); } }); }
  /** Muat naik semula slot yang dilepaskan atau milik akaun lain. */
  function pautSemula(n) { ubahSlot(n, null); var p = pemain(n); if (!p) { return Promise.resolve({ ok: false }); } return kunciJalan(async function () { try { var a = await semua(), w = SL().kunciWatak(p), g = dipaut(), d = DOK.filter(function (k) { return a[k] && a[k].w === w && g.indexOf(k) < 0; })[0] || DOK.filter(function (k) { return (!a[k] || !a[k].d) && g.indexOf(k) < 0; })[0]; if (!d) { siar('penuh'); return { ok: false, ralat: 'penuh' }; } if (a[d] && a[d].d) { konflik[n] = { dok: d, c: a[d] }; siar('konflik'); return { ok: true }; } var r = await hantar(n, p, d, a[d] ? Number(a[d].n) || 0 : 0, null); siar('ok'); return r; } catch (e) { return gagalAwan(e); } }); }
  /* ---------- Akaun ---------- */
  function sambung(penyesuai) { A = penyesuai; return new Promise(function (ok) { var kali = 0; A.siapa(function (u) { pengguna = u; var o = baca(); if (u) { o.uid = u.uid; } tulis(o); siar(u ? (status === 'mati' ? 'sedia' : status) : 'keluar'); if (!kali++) { ok(u); } }); }); }
  async function masuk() { var u = await A.masuk(); pengguna = u; var o = baca(); o.uid = u.uid; tulis(o); return u; }
  async function keluar() { if (A && pengguna && adaUbah() && !tahan()) { segerakAktif(true); } try { await sibuk; } catch (e) { /* abaikan */ } konflik = {}; await A.keluar(); pengguna = null; var o = baca(); o.uid = null; tulis(o); siar('keluar'); }
  async function padamSemua() { var l = []; DOK.forEach(function (k) { l.push(k, k + '_v1', k + '_v2', k + '_v3'); }); return kunciJalan(async function () { for (var i = 0; i < l.length; i++) { await A.padam(l[i]); } var o = baca(); Object.keys(o.slot).forEach(function (n) { if (o.slot[n].uid === pengguna.uid) { delete o.slot[n]; } }); o.uid = null; tulis(o); konflik = {}; await A.padamAkaun(); pengguna = null; siar('keluar'); return { ok: true }; }); }
  /** Slot aktif disalin ke awan dalam 14 hari lepas: peringatan sandaran lama tidak diperlukan. */
  function terlindung() { var o = baca(), L = o.slot[SL().aktif()]; return !!(o.uid && L && L.dok && L.uid === o.uid && !L.lepas && Date.now() - (Number(L.masa) || 0) < 14 * 86400000); }
  function pernahMasuk() { return !!baca().uid; }
  function keadaan() { return { status: status, pengguna: pengguna, sedia: !!A, masa: masaAkhir, konflik: Object.keys(konflik).map(function (n) { return { n: Number(n), awan: konflik[n].c && konflik[n].c.m, masa: konflik[n].c && konflik[n].c.t && konflik[n].c.t.seconds ? konflik[n].c.t.seconds * 1000 : 0, peranti: pemain(n) ? ringkas(pemain(n)) : null }; }), slot: [1, 2, 3, 4, 5].map(function (n) { var p = pemain(n), L = baca().slot[n]; return { n: n, m: p ? ringkas(p) : null, st: !p ? 'kosong' : konflik[n] ? 'konflik' : !L ? 'belum' : pengguna && L.uid !== pengguna.uid ? 'lain' : L.lepas ? 'lepas' : L.tanda === tanda(p) ? 'ok' : 'belum' }; }) }; }
  return { sambung: sambung, masuk: masuk, keluar: keluar, padamSemua: padamSemua, segerakSemua: segerakSemua, segerakAktif: segerakAktif, segerakMula: segerakMula, setSemula: setSemula, gantiSlot: gantiSlot, fail: fail, sentuh: sentuh, segera: segera, kembali: kembali, selesaiKonflik: selesaiKonflik, versiLama: versiLama, pulihVersi: pulihVersi, selepasPadam: selepasPadam, pautSemula: pautSemula, pernahMasuk: pernahMasuk, terlindung: terlindung, keadaan: keadaan, dengar: function (f) { dengar.push(f); }, tanda: tanda, KUNCI: KUNCI };
});
