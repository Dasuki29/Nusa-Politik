/* ==========================================================================
   Nusa Politik — js/usul-tanding.js   (v17.49)
   Baris 334 (mockup v18-jawatan-dipertanding dipersetujui): mesyuarat sebelum pemilihan parti menentukan jawatan tertinggi yang dipertandingkan.
     Tiga bulan sebelum pengundian Pusat, pimpinan mencadangkan Presiden, Timbalan atau Naib Presiden tidak dipertandingkan. Undian dikira bulan berikutnya (lebih 50%).
     Semua ahli: setuju (Kedekatan Presiden +5), bantah (Akar Umbi +3, Kedekatan −8), lobi (1 AP, undi ±6%, tiga kali).
     Presiden: minta tidak dipertandingkan (2 AP) atau buka pertandingan (menang: Perwakilan +6).
     Usul lulus: penyandang menang tanpa bertanding; AJK +5, Integriti −3.
     DAP, AMANAH dan MUDA (jawatan dipilih oleh jawatankuasa), BERSAMA (undi digital semua ahli) dan parti sendiri tidak terlibat.
   State p.ust = { kunci: 'PARTI-tahun', i, usul: { kod: { sikap, lobi, lulus, n } }, pres: 'lindung'|'buka', siap, ganjar }.
   ANDAIAN: undi dan kesan ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikUsulTanding = api;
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
  function E() { return modul('MyPolitikElection', 'election.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  var CONFIG = { KOD: { presiden: { ikon: '👑', p: 0.65 }, naib_presiden_kanan: { ikon: '🎖️', p: 0.4 }, timbalan_presiden: { ikon: '🥈', p: 0.5 }, naib_presiden: { ikon: '🥉', p: 0.15 } }, TANPA: /^(BERSAMA|PSENDIRI|DAP|AMANAH|MUDA)$/, AWAL: 3, ASAS: 56, RAWAK: 9, LOBI: { ap: 1, undi: 6, maks: 3 }, LINDUNG: 2, SETUJU: 5, BANTAH: { akar: 3, dekat: -8 }, LULUS: { ajk: 5, integriti: -3 }, BUKA: 6 };
  function X(p) { var x = p && p.ust, k = kunci(p); return x && x.kunci === k ? salin(x) : { kunci: k, i: 0, usul: {} }; }
  function kunci(p) { return p.parti + '-' + p.tahun; }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!(kes && kes.ap), patch: Object.assign({ ust: x }, patch || {}), log: log ? { tindakan: 'usul_tanding', nama: log, peringkat: 'pusat' } : undefined }); }
  function pegang(p, kod) { return !!J().pegang(p, kod); }
  /** Jawatan Pusat yang dipertandingkan tahun ini: [{ kod, jawatan, mula }]. */
  function jawatan(p) { if (!p || p.tamat || CONFIG.TANPA.test(p.parti) || !E().adalahTahunPemilihan(p.tahun) || (p.pro && p.pro.aktif && p.mulaBebas)) { return []; } return E().senaraiPertandingan(p).filter(function (e) { return CONFIG.KOD[e.kod] && e.jenis === 'jawatan' && e.tetingkap && e.tetingkap.mula > 1; }).map(function (e) { return { kod: e.kod, jawatan: e.jawatan, mula: e.tetingkap.mula }; }).sort(function (a, b) { var K = Object.keys(CONFIG.KOD); return K.indexOf(a.kod) - K.indexOf(b.kod); }); }
  function bulanBuka(l) { return Math.max(1, l[0].mula - CONFIG.AWAL); }
  function aktif(p) { var x = p && p.ust; return !!(x && x.kunci === kunci(p) && !x.siap && Object.keys(x.usul).length); }
  /** js/election.js: penyandang menang tanpa bertanding. */
  function tetap(p, kod) { var x = p && p.ust; return !!(x && x.siap && x.kunci === kunci(p) && x.usul[kod] && x.usul[kod].lulus); }
  function pemain(p) { return pegang(p, 'presiden'); }
  function peluang(p, x, kod) {
    var u = x.usul[kod], n = kod === 'presiden' && pemain(p) ? 22 + (Number(p.kesetiaan && p.kesetiaan.perwakilan) || 40) * 0.5 + (Number(p.reputasi) || 50) * 0.2 : CONFIG.ASAS, w = Math.min(4, (J().pangkatTertinggi(p) || 0) / 3);
    return Math.round(clamp(n + (u.sikap === 'setuju' ? 1 : u.sikap === 'bantah' ? -1 : 0) * (w + (u.lobi || 0) * CONFIG.LOBI.undi), 5, 95));
  }
  function dekat(p, n) { var N = modul('MyPolitikNegeri', 'negeri.js'); return !pemain(p) && N && N.larasDekat ? N.larasDekat(p, n) : {}; }
  function semak(p, a, kod) {
    if (!aktif(p)) { return 'Tiada usul sekarang.'; } var x = X(p), u = x.usul[kod];
    if (a === 'lindung' || a === 'buka') { return !pemain(p) ? 'Hanya Presiden parti.' : x.pres ? 'Keputusan sudah dibuat.' : a === 'lindung' ? apKurang(p, CONFIG.LINDUNG) : ''; }
    if (!u || (kod === 'presiden' && pemain(p) && a !== 'lobi')) { return 'Pilihan tidak sah.'; } if (a === 'lobi') { return !u.sikap ? 'Nyatakan pendirian dahulu.' : (u.lobi || 0) >= CONFIG.LOBI.maks ? 'Had lobi dicapai.' : apKurang(p, CONFIG.LOBI.ap); } return u.sikap ? 'Pendirian sudah dinyatakan.' : '';
  }
  function buat(a, kod) {
    var p = S().loadPlayer(), e = semak(p, a, kod), C = CONFIG, x, r, u; if (e) { return gagal(e); } x = X(p); u = x.usul[kod];
    if (a === 'buka') { x.pres = 'buka'; delete x.usul.presiden; if (!Object.keys(x.usul).length) { x.siap = true; } r = simpan(x, {}, 'Presiden membuka pertandingan'); return r.ok ? { ok: true, mesej: 'Anda membuka pertandingan Presiden. Menang: Perwakilan +' + C.BUKA + '.' } : gagal(r); }
    if (a === 'lindung') { x.pres = 'lindung'; x.usul.presiden = Object.assign(x.usul.presiden || { lobi: 0 }, { sikap: 'setuju' }); r = simpan(x, { ap: -C.LINDUNG }, 'Presiden meminta jawatan tidak dipertandingkan'); return r.ok ? { ok: true, mesej: 'Usul dihantar kepada perwakilan. Keputusan bulan depan.' } : gagal(r); }
    if (a === 'lobi') { u.lobi = (u.lobi || 0) + 1; r = simpan(x, { ap: -C.LOBI.ap }, 'Melobi perwakilan tentang usul pertandingan'); return r.ok ? { ok: true, mesej: 'Lobi berjaya: undi ke arah pendirian anda +' + C.LOBI.undi + '%.' } : gagal(r); }
    u.sikap = a; r = simpan(x, a === 'bantah' ? { kesetiaan: { akarUmbi: C.BANTAH.akar } } : {}, a === 'bantah' ? 'Membantah usul tidak dipertandingkan' : 'Menyokong usul tidak dipertandingkan', dekat(p, a === 'bantah' ? C.BANTAH.dekat : C.SETUJU));
    return r.ok ? { ok: true, mesej: a === 'bantah' ? 'Anda membantah usul. Akar Umbi +' + C.BANTAH.akar + (pemain(p) ? '.' : ', Kedekatan Presiden −8.') : 'Anda menyokong usul.' + (pemain(p) ? '' : ' Kedekatan Presiden +' + C.SETUJU + '.') } : gagal(r);
  }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], l, x, r, b; if (!p || p.tamat) { return { peristiwa: ev }; } r = (o && o.rng) || S().rngBerbenih([p.id, 'ust', idx(p)].join('|'));
    var xl = p.ust; if (xl && xl.ganjar && xl.kunci !== kunci(p)) { xl = salin(xl); delete xl.ganjar; simpan(xl); }
    if (xl && xl.kunci === kunci(p) && xl.pres === 'buka' && !xl.ganjar) { var kp = p.pemilihan && p.pemilihan.keputusan && p.pemilihan.keputusan.presiden; if (kp && kp.tahun === p.tahun) { xl = salin(xl); xl.ganjar = true; simpan(xl, kp.menang ? { kesetiaan: { perwakilan: CONFIG.BUKA } } : {}); if (kp.menang) { ev.push({ jenis: 'parti', mesej: '🥊 Anda mempertahankan jawatan Presiden dalam pertandingan terbuka. Perwakilan +' + CONFIG.BUKA + '.' }); } p = S().loadPlayer(); } }
    l = jawatan(p); if (!l.length) { return { peristiwa: ev }; } b = parseInt(p.bulan, 10); x = X(p);
    if (!x.i && b === bulanBuka(l) && b < l[0].mula) {
      x.i = idx(p); x.usul = {}; l.forEach(function (z) { if (z.kod === 'presiden' && pemain(p)) { x.usul.presiden = { lobi: 0 }; return; } if (r() < CONFIG.KOD[z.kod].p) { x.usul[z.kod] = { lobi: 0 }; } }); if (!Object.keys(x.usul).length) { x.siap = true; }
      simpan(x); if (!x.siap) { ev.push({ jenis: 'parti', mesej: '🪑 Mesyuarat sebelum pemilihan parti: ada usul supaya jawatan tertentu tidak dipertandingkan. Nyatakan pendirian di tab Pemilihan.' }); } return { peristiwa: ev };
    }
    if (aktif(p) && idx(p) > x.i) {
      var lulus = [], tolak = []; if (x.usul.presiden && pemain(p) && !x.pres) { delete x.usul.presiden; }   // Presiden tidak memohon perlindungan
      l.forEach(function (z) { var u = x.usul[z.kod]; if (!u) { return; } u.n = Math.round(clamp(peluang(p, x, z.kod) + (r() * 2 - 1) * CONFIG.RAWAK, 3, 97)); u.lulus = u.n > 50; (u.lulus ? lulus : tolak).push(z.jawatan + ' (' + u.n + '%)'); }); x.siap = true;
      simpan(x, lulus.length ? { kesetiaan: { ajk: CONFIG.LULUS.ajk } } : {}, 'Keputusan usul pertandingan jawatan'); if (lulus.length) { var IG = modul('MyPolitikIntegriti', 'integriti.js'); if (IG && IG.ubahSkor) { IG.ubahSkor(CONFIG.LULUS.integriti, 'Jawatan parti tidak dipertandingkan'); } ev.push({ jenis: 'parti', mesej: '📣 Tidak dipertandingkan: ' + lulus.join(', ') + '. AJK +' + CONFIG.LULUS.ajk + ', Integriti ' + CONFIG.LULUS.integriti + '.' }); }
      if (tolak.length) { ev.push({ jenis: 'parti', mesej: '🗳️ Usul ditolak, jawatan tetap dipertandingkan: ' + tolak.join(', ') + '.' }); }
      l.forEach(function (z) { if (x.usul[z.kod] && x.usul[z.kod].lulus && pegang(S().loadPlayer(), z.kod)) { E().daftarBertanding(z.kod); } });   // penyandang: dicalonkan semula
    }
    return { peristiwa: ev };
  }
  function keadaan(p) {
    var l = jawatan(p), x = p && p.ust; if (!l.length || !x || x.kunci !== kunci(p) || (!Object.keys(x.usul).length)) { return null; } var y = X(p);
    return { siap: !!x.siap, presiden: pemain(p), pres: x.pres || '', l: l.filter(function (z) { return y.usul[z.kod]; }).map(function (z) { var u = y.usul[z.kod]; return { kod: z.kod, ikon: CONFIG.KOD[z.kod].ikon, jawatan: z.jawatan, sikap: u.sikap || '', lobi: u.lobi || 0, lulus: u.lulus, n: u.n, peluang: peluang(p, y, z.kod), saya: pegang(p, z.kod) }; }) };
  }
  return { CONFIG: CONFIG, jawatan: jawatan, bulanBuka: bulanBuka, aktif: aktif, tetap: tetap, peluang: peluang, semak: semak, buat: buat, prosesBulan: prosesBulan, keadaan: keadaan };
});
