/* ==========================================================================
   Nusa Politik — js/jentera-presiden.js   (v17.37)
   Baris 457 (mockup v17-kuasa-presiden-pru dipersetujui): semasa kempen, Presiden menggerakkan jentera pusat ke enam kerusi sukar.
     Tiga pasukan: satu kerusi setiap satu (+2%). Ceramah Presiden 2 AP (+3%). Dana tambahan daripada Dana parti (+1%).
     Harga: setiap pasukan keluar = jentera kempen anda -6 dan sokongan pengundi anda -0.5.
     Keputusan setiap kerusi berbenih; kerusi yang diselamatkan ditambah kepada keputusan nasional (js/pru.js janaNasional).
   State p.jpr = { kunci, l:{ i:{ ketuk, ceramah, dana } }, kira:bool, lapor:[{ kerusi, n, ok }] }.
   ANDAIAN: kerusi dipilih rawak daripada data permainan; semua peratus rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikJenteraPresiden = api;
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
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function presiden(p) { return !!(p && !p.tamat && PR().adalahPresiden(p)); }
  var CONFIG = { BIL: 6, PASUKAN: 3, JURANG: [-2, -3, -4, -5, -7, -9], BUAT: { ketuk: { ikon: '🏠', nama: 'Hantar pasukan ketuk pintu', undi: 2 }, ceramah: { ikon: '🎤', nama: 'Anda datang berceramah', undi: 3, ap: 2 }, dana: { ikon: '💰', nama: 'Dana tambahan untuk calon', undi: 1, rm: 100000 } }, KOS: { jentera: 6, undi: 0.5 }, PERWAKILAN: 2, MAKS_PW: 4 };
  function KP() { return modul('MyPolitikKewanganParti', 'kewangan-parti.js'); }
  function kempen(p) { var a = PR().getPRU(p).aktif; return a && a.fasa === 'kempen' && !a.bebas ? a : null; }
  function aktif(p) { return presiden(p) && !!kempen(p); }
  function kunci(p) { var q = PR().getPRU(p); return 'k' + (q.aktif && q.aktif.mulaTahun ? q.aktif.mulaTahun : p.tahun); }
  function X(p) { var x = p && p.jpr && typeof p.jpr === 'object' ? salin(p.jpr) : {}; if (kempen(p) && x.kunci !== kunci(p)) { x = { kunci: kunci(p), l: {} }; } x.l = x.l || {}; return x; }
  function kerusi(p, x) {
    var U = root.MyPolitikPKRData || modul('MyPolitikPKRData', 'pkr-data.js'), D = (U && U.parlimen) || {}, kk = (x || X(p)).kunci, r = S().rngBerbenih([p.id, 'jpr', kk].join('|')), NGp = { '12': 'Sabah', '13': 'Sarawak', '15': 'Labuan' }, l = Object.keys(D).filter(function (k) { return D[k].n !== p.bahagian && PR().bolehTanding(p.parti, NGp[D[k].ng] || 'Semenanjung'); }), o = [];
    for (var i = 0; i < CONFIG.BIL; i++) { var k = l.length ? l.splice(Math.floor(r() * l.length), 1)[0] : null; o.push({ i: i, kerusi: k ? D[k].n : 'P.' + (100 + i), jurang: Math.round((CONFIG.JURANG[i] + (r() - 0.5)) * 10) / 10 }); } return o;
  }
  function tambah(y) { return Object.keys(CONFIG.BUAT).reduce(function (a, k) { return a + (y && y[k] ? CONFIG.BUAT[k].undi : 0); }, 0); }
  function guna(x) { return Object.keys(x.l).filter(function (i) { return x.l[i].ketuk; }).length; }
  function rmDana(p) { var K = KP(), C = K.CONFIG, f = C.BESAR.indexOf(p.parti) >= 0 ? C.SKALA.besar : C.SEDERHANA.indexOf(p.parti) >= 0 ? C.SKALA.sederhana : C.SKALA.kecil; return Math.round(CONFIG.BUAT.dana.rm * f / 1000) * 1000; }
  function semak(p, i, id) { var x = X(p), B = CONFIG.BUAT[id], y = x.l[i] || {}; if (!aktif(p)) { return 'Hanya Presiden semasa kempen.'; } if (!B || !(i >= 0 && i < CONFIG.BIL)) { return 'Pilihan tidak sah.'; } if (y[id]) { return 'Sudah dibuat.'; } if (id === 'ketuk' && guna(x) >= CONFIG.PASUKAN) { return 'Semua pasukan sudah dihantar.'; } if (id === 'dana' && KP().ambil(p).dana < rmDana(p)) { return 'Dana parti tidak mencukupi.'; } return apKurang(p, B.ap || 0); }
  function buat(i, id) {
    i = Number(i); var p = S().loadPlayer(), e = semak(p, i, id); if (e) { return gagal(e); } var x = X(p), B = CONFIG.BUAT[id], patch = {}, kes = B.ap ? { ap: -B.ap } : {}, m = 'Undi dijangka +' + B.undi + '%.'; x.l[i] = x.l[i] || {}; x.l[i][id] = 1;
    if (id === 'ketuk') { var pr = salin(PR().getPRU(p)), a = pr.aktif; a.jentera = clamp((Number(a.jentera) || 0) - CONFIG.KOS.jentera, 0, 100); a.voterSupport = clamp((Number(a.voterSupport) || 0) - CONFIG.KOS.undi, 0, 100); patch.pru = pr; m += ' Jentera anda −' + CONFIG.KOS.jentera + '.'; } if (id === 'dana') { var k = KP().ambil(p), n = rmDana(p); k.dana -= n; k.belanja += n; k.bulan.program -= n; patch.kparti = k; }
    patch.jpr = x; var r = S().applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'jentera_presiden', nama: B.nama + ': ' + kerusi(p, x)[i].kerusi, peringkat: 'pusat' } }); return r.ok ? { ok: true, mesej: m } : gagal(r);
  }
  function hasil(p, x) { return kerusi(p, x).filter(function (z) { return x.l[z.i] && tambah(x.l[z.i]) > 0; }).map(function (z) { var n = Math.round((z.jurang + tambah(x.l[z.i]) + (S().rngBerbenih([p.id, 'jprH', x.kunci, z.i].join('|'))() - 0.5) * 3) * 10) / 10; return { kerusi: z.kerusi, n: n, ok: n > 0 }; }); }
  /** js/pru.js janaNasional: kerusi tambahan daripada jentera Presiden (kempen semasa sahaja). */
  function bonus(p) { var x = p && p.jpr ? X(p) : null; return x && !x.siap && Object.keys(x.l).length ? hasil(p, x).filter(function (z) { return z.ok; }).length : 0; }
  function prosesBulan() { var p = S().loadPlayer(), ev = [], x = p && p.jpr; if (!p || p.tamat || !x || x.siap || PR().getPRU(p).aktif) { return { peristiwa: ev }; } x = salin(x); var h = hasil(p, x), n = h.filter(function (z) { return z.ok; }).length; x.siap = 1; x.lapor = h; S().applyEffects(n ? { kesetiaan: { perwakilan: Math.min(CONFIG.MAKS_PW, n * CONFIG.PERWAKILAN) } } : {}, { kiraTindakan: false, patch: { jpr: x } }); if (h.length) { ev.push({ jenis: 'parti', mesej: '🚐 Jentera anda menyelamatkan ' + n + ' daripada ' + h.length + ' kerusi sukar.' }); } return { peristiwa: ev }; }
  function keadaan(p) { if (!aktif(p)) { return null; } var x = X(p); return { baki: CONFIG.PASUKAN - guna(x), l: kerusi(p, x).map(function (z) { var y = x.l[z.i] || {}; return Object.assign({ tambah: tambah(y), kini: Math.round((z.jurang + tambah(y)) * 10) / 10, buat: Object.keys(CONFIG.BUAT).map(function (id) { return Object.assign({}, CONFIG.BUAT[id], { id: id, rm: id === 'dana' ? rmDana(p) : 0, sudah: !!y[id], sebab: semak(p, z.i, id) }); }) }, z); }) }; }
  function laporan(p) { var x = p && p.jpr; return presiden(p) && x && x.siap && x.lapor && x.lapor.length ? x.lapor : []; }
  return { CONFIG: CONFIG, aktif: aktif, kerusi: kerusi, semak: semak, buat: buat, bonus: bonus, prosesBulan: prosesBulan, keadaan: keadaan, laporan: laporan };
});
