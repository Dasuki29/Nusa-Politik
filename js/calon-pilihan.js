/* ==========================================================================
   Nusa Politik — js/calon-pilihan.js   (v17.37)
   Baris 454 (mockup v17-calon-pilihan-presiden dipersetujui): Presiden meletakkan anak atau orang kepercayaan sebagai calon DUN atau Parlimen.
     Dibuka 12 bulan sebelum PRU, paling banyak 3 kerusi. Bantahan Bahagian: jumpa, beri jawatan lain, atau teruskan (30% calon Bebas).
     Keputusan dikira sebulan selepas PRU. Pemenang masuk senarai "Orang anda": Setia susut perlahan; 60 ke atas membantu dalam usul tidak percaya; bawah 40 Perwakilan -1 setiap 3 bulan.
   State p.cpl = { l:[{ id, jenis, kerusi, kuat, o:{ nama, j, kat, anak, cekap, setia }, bantah:'buka'|'', bebas, i }], orang:[{ nama, kat, setia, jenis, kerusi, jumpa }], lapor:[…] }.
   ANDAIAN: semua watak dan angka rekaan; peratus undi ialah simulasi.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikCalonPilihan = api;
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
  var CONFIG = { BUKA: 12, MAKS: 3, AP: 1, UMUR: 18, BANTAH: { jumpa: { ikon: '🗣️', nama: 'Jumpa Ketua Bahagian', nota: 'Bantahan reda', ap: 2 }, beri: { ikon: '🎁', nama: 'Beri jawatan lain', nota: 'Perwakilan +2', rm: 50000, perwakilan: 2 }, terus: { ikon: '⚡', nama: 'Teruskan', nota: 'Risiko calon Bebas 30%' } }, BEBAS: 0.3, KELUARGA: -4, ORANG: -2, KALAH: -5, MENANG: 1, SUSUT: 0.4, JUMPA: { ap: 1, setia: 8 }, PASTI: 60, GOYAH: 40, HAD: 10 };
  function X(p) { var x = p && p.cpl && typeof p.cpl === 'object' ? salin(p.cpl) : {}; x.l = x.l || []; x.orang = x.orang || []; return x; }
  function kunci(p) { var q = PR().getPRU(p); return q.tahunPRU + '-' + q.bulanPRU; }
  function baki(p) { var q = PR().getPRU(p); return q.tahunPRU * 12 + q.bulanPRU - idx(p); }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: Object.assign({ cpl: x }, patch || {}), log: log ? { tindakan: 'calon_pilihan', nama: log, peringkat: 'pusat' } : undefined }); }
  function semak(p) { var x = X(p), b; if (!presiden(p) || p.mulaBebas) { return 'Hanya Presiden parti.'; } if (PR().getPRU(p).aktif) { return 'Pilihan raya sedang berjalan.'; } b = baki(p); return b > CONFIG.BUKA ? 'Dibuka 12 bulan sebelum PRU.' : b < 1 ? 'Terlalu dekat dengan pilihan raya.' : x.l.length >= CONFIG.MAKS ? 'Paling banyak 3 kerusi.' : apKurang(p, CONFIG.AP); }
  var NG = { '1': 'Johor', '2': 'Kedah', '3': 'Kelantan', '4': 'Melaka', '5': 'Negeri Sembilan', '6': 'Pahang', '7': 'Pulau Pinang', '8': 'Perak', '9': 'Perlis', '10': 'Selangor', '11': 'Terengganu', '12': 'Sabah', '13': 'Sarawak' };
  /** Enam kerusi di negeri pemain: 3 Parlimen, 3 DUN. */
  function kerusi(p) {
    var U = root.MyPolitikPKRData || modul('MyPolitikPKRData', 'pkr-data.js'), r = S().rngBerbenih([p.id, 'cpl', kunci(p)].join('|')), ng = Object.keys(NG).filter(function (k) { return NG[k].toLowerCase() === String(p.negeri || '').toLowerCase(); })[0], x = X(p), o = [], asas = 44 + ((Number(p.reputasi) || 50) - 50) * 0.12;
    [['MP', 'parlimen', 'Parlimen '], ['ADUN', 'dun', 'DUN ']].forEach(function (T) {
      var D = (U && U[T[1]]) || {}, l = Object.keys(D).filter(function (k) { return D[k].n !== p.bahagian && D[k].n !== p.dun && (!ng || (T[0] === 'ADUN' ? k.split('_')[0] : String(D[k].ng)) === ng); }); if (T[0] === 'ADUN' && !ng) { return; } if (!l.length) { l = Object.keys(D); }
      for (var i = 0; i < 3 && l.length; i++) { var k = l.splice(Math.floor(r() * l.length), 1)[0], kuat = Math.round(clamp(asas + [12, 3, -6][i] + (r() - 0.5) * 5, 20, 75)); o.push({ id: T[0] + k, jenis: T[0], kerusi: T[2] + D[k].n, kuat: kuat, penyandang: r() < 0.35 }); }
    }); return o.filter(function (z) { return !x.l.some(function (y) { return y.id === z.id; }); });
  }
  function calon(p) {
    var x = X(p), d = modul('MyPolitikData', 'data.js'), K = modul('MyPolitikKeluarga', 'keluarga.js'), guna = {}, o = [], r = S().rngBerbenih([p.id, 'cplO', kunci(p)].join('|')), th = parseInt(p.tahun, 10), et = ({ DAP: 'cina', MCA: 'cina', MIC: 'india', SUPP: 'cina' })[p.parti] || 'melayu'; x.l.forEach(function (y) { guna[y.o.nama] = 1; }); x.orang.forEach(function (y) { guna[y.nama] = 1; });
    ((p.keluarga && K.getK(p).anak) || []).forEach(function (a) { var u = th - a.lahir; if (!a.meninggal && u >= CONFIG.UMUR && !a.wakil && !a.lantik && !guna[a.nama]) { o.push({ id: 'k' + a.id, nama: a.nama, j: a.j === 'P' ? 'P' : 'L', kat: 'anak', anak: a.id, umur: u, cekap: Math.round(clamp(35 + (a.didik || 0) * 0.25 + (a.aras || 0) * 6 + (a.minat || 0) * 0.15, 30, 88)), setia: 95 }); } });
    [['su', 'Setiausaha politik anda', [68, 80], [76, 88]], ['pemuda', 'Ketua Pemuda negeri', [62, 76], [52, 66]], ['wanita', 'Ketua Wanita Bahagian', [60, 74], [60, 74]]].forEach(function (T) { var j = T[0] === 'wanita' ? 'P' : T[0] === 'pemuda' ? 'L' : r() < 0.6 ? 'L' : 'P', a = function (v) { return v[0] + Math.floor(r() * (v[1] - v[0] + 1)); }, n = d.janaNama(r, j, null, { etnik: et, polos: true, umur: 36 }); if (!guna[n]) { o.push({ id: T[0], nama: n, j: j, kat: T[1], cekap: a(T[2]), setia: a(T[3]) }); } else { a(T[2]); a(T[3]); } });
    return o;
  }
  function letak(kid, oid) {
    var p = S().loadPlayer(), e = semak(p); if (e) { return gagal(e); } var k = kerusi(p).filter(function (z) { return z.id === kid; })[0], c = calon(p).filter(function (z) { return z.id === oid; })[0], x = X(p); if (!k || !c) { return gagal('Pilihan tidak sah.'); } var pw = (c.anak ? CONFIG.KELUARGA : CONFIG.ORANG) - (k.penyandang ? 1 : 0);
    x.l.push({ id: k.id, jenis: k.jenis, kerusi: k.kerusi, kuat: k.kuat, o: { nama: c.nama, j: c.j, kat: c.anak ? 'Anak anda' : c.kat, anak: c.anak || null, cekap: c.cekap, setia: c.setia }, bantah: 'buka', i: idx(p) }); var r = simpan(x, { ap: -CONFIG.AP, kesetiaan: { perwakilan: pw } }, 'Calon pilihan Presiden: ' + c.nama + ', ' + k.kerusi); return r.ok ? { ok: true, mesej: 'Nama dihantar. Perwakilan ' + pw + '. Bahagian membantah.' } : gagal(r);
  }
  function semakJawab(p, kid, id) { var y = X(p).l.filter(function (z) { return z.id === kid; })[0], B = CONFIG.BANTAH[id]; return !y || !B || y.bantah !== 'buka' ? 'Pilihan tidak sah.' : B.rm && (Number(p.myr) || 0) < (S().kosSebenar ? S().kosSebenar(p, B.rm) : B.rm) ? 'Dana tidak mencukupi.' : apKurang(p, B.ap || 0); }
  function jawab(kid, id, o) { var p = S().loadPlayer(), e = semakJawab(p, kid, id); if (e) { return gagal(e); } var x = X(p), y = x.l.filter(function (z) { return z.id === kid; })[0], B = CONFIG.BANTAH[id], kes = {}; y.bantah = ''; if (B.ap) { kes.ap = -B.ap; } if (B.rm) { kes.myr = -B.rm; } if (B.perwakilan) { kes.kesetiaan = { perwakilan: B.perwakilan }; } if (id === 'terus' && ((o && o.rng) || Math.random)() < CONFIG.BEBAS) { y.bebas = true; } var r = simpan(x, kes, 'Bantahan calon: ' + B.nama); return r.ok ? { ok: true, mesej: id === 'terus' ? (y.bebas ? 'Seorang pemimpin Bahagian keluar dan bertanding sebagai calon Bebas.' : 'Bahagian menerima keputusan anda.') : 'Bantahan reda.' } : gagal(r); }
  function undi(y) { return y.kuat + (y.o.cekap - 65) * 0.15 - (y.bebas ? 7 : 0) - (y.bantah === 'buka' ? 3 : 0); }
  function peluang(y) { return Math.round(clamp(50 + (undi(y) - 47) * 7, 4, 96)); }
  function semakJumpa(p, i) { var x = X(p), y = x.orang[i]; return !y ? 'Pilihan tidak sah.' : y.jumpa === idx(p) ? 'Sudah dibuat bulan ini.' : apKurang(p, CONFIG.JUMPA.ap); }
  function jumpa(i) { var p = S().loadPlayer(), e = semakJumpa(p, i); if (e) { return gagal(e); } var x = X(p), y = x.orang[i]; y.jumpa = idx(p); y.setia = clamp(y.setia + CONFIG.JUMPA.setia, 0, 100); var r = simpan(x, { ap: -CONFIG.JUMPA.ap }, 'Berjumpa ' + y.nama); return r.ok ? { ok: true, mesej: 'Setia +' + CONFIG.JUMPA.setia + '.' } : gagal(r); }
  /** js/dewan.js: bilangan ahli Parlimen yang pasti menyokong anda. */
  function pasti(p) { return p && p.cpl ? X(p).orang.filter(function (y) { return y.jenis === 'MP' && y.setia >= CONFIG.PASTI; }).length : 0; }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], x, kn, r, kes = {}, patch = {}, pw = 0; if (!p || p.tamat || !p.cpl) { return { peristiwa: ev }; } x = X(p); kn = p.kerusiNasional; r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|cplB|' + idx(p));
    if (x.parti && x.parti !== p.parti) { simpan(null); return { peristiwa: ev }; } x.parti = p.parti;
    if (x.l.length && kn && !PR().getPRU(p).aktif && kn.tahun * 12 + kn.bulan > x.l[0].i) {
      x.lapor = []; x.l.forEach(function (y) {
        var n = Math.round((undi(y) + (r() - 0.5) * 7) * 10) / 10, lw = Math.round((94 - n) * (0.86 + r() * 0.1) * 10) / 10, ok = n > lw; x.lapor.push({ nama: y.o.nama, kerusi: y.kerusi, n: n, lw: lw, ok: ok }); ev.push({ jenis: 'parti', mesej: (ok ? '🎉 ' : '❌ ') + y.o.nama + (ok ? ' menang di ' : ' kalah di ') + y.kerusi + ': ' + n + '%.' }); if (!ok) { if (y.kuat >= 50) { pw += CONFIG.KALAH; } return; } pw += CONFIG.MENANG;
        x.orang.push({ nama: y.o.nama, kat: y.o.kat, setia: y.o.setia, jenis: y.jenis, kerusi: y.kerusi }); if (y.o.anak && y.jenis === 'ADUN') { var k = patch.keluarga || salin(modul('MyPolitikKeluarga', 'keluarga.js').getK(p)); k.anak.forEach(function (a) { if (a.id === y.o.anak) { a.wakil = { jenis: 'ADUN', kerusi: y.kerusi.replace(/^DUN /, ''), tahun: p.tahun }; } }); patch.keluarga = k; }
      }); x.l = []; x.orang = x.orang.slice(-CONFIG.HAD);
    }
    x.orang.forEach(function (y) { var l = y.setia; y.setia = Math.round(clamp(y.setia - (y.kat === 'Anak anda' ? CONFIG.SUSUT / 4 : CONFIG.SUSUT), 0, 100) * 10) / 10; if (l >= CONFIG.GOYAH && y.setia < CONFIG.GOYAH) { ev.push({ jenis: 'parti', mesej: '⚠️ ' + y.nama + ' mula menyokong pencabar anda.' }); } if (y.setia < CONFIG.GOYAH && idx(p) % 3 === 0) { pw--; } });
    if (pw) { kes.kesetiaan = { perwakilan: Math.max(-10, pw) }; } simpan(x, kes, null, patch); return { peristiwa: ev };
  }
  function keadaan(p) { var x = X(p); if (!presiden(p) || p.mulaBebas) { return null; } var s = semak(p), b = baki(p), buka = b <= CONFIG.BUKA && b >= 1 && !PR().getPRU(p).aktif; return { semak: s, buka: buka, kerusi: buka && x.l.length < CONFIG.MAKS ? kerusi(p) : [], calon: buka && x.l.length < CONFIG.MAKS ? calon(p) : [], l: x.l.map(function (y) { return Object.assign({ peluang: peluang(y), jawab: y.bantah === 'buka' ? Object.keys(CONFIG.BANTAH).map(function (id) { return Object.assign({ id: id, sebab: semakJawab(p, y.id, id) }, CONFIG.BANTAH[id]); }) : [] }, y); }), orang: x.orang.map(function (y, i) { return Object.assign({ i: i, sebab: semakJumpa(p, i) }, y); }), lapor: x.lapor || [], pasti: pasti(p) }; }
  return { CONFIG: CONFIG, kerusi: kerusi, calon: calon, letak: letak, jawab: jawab, jumpa: jumpa, pasti: pasti, peluang: peluang, semak: semak, prosesBulan: prosesBulan, keadaan: keadaan };
});
