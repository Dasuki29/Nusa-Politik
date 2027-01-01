/* ==========================================================================
   Nusa Politik — js/aset-parti.js   (v17.35)
   Baris 240 (mockup v17-belanja-besar dipersetujui): bangunan parti, dibina Presiden dengan Dana parti.
     Ansuran 8 bulan. Tertunggak 3 bulan berturut-turut = bank mengambil bangunan (atau projek terbatal).
     Siap: kesan kekal, penyelenggaraan dan sewa bulanan. Keadaan turun; baik pulih selepas 10 tahun. Cagaran: tunai segera, dibayar balik 24 bulan.
   State p.kparti.aset = [{ id, i, siap, bayar, lewat, cagar }] : ikut akaun parti, kekal apabila Presiden bertukar.
   ANDAIAN: semua angka rekaan; saiz kos ikut skala parti (js/kewangan-parti.js).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikAsetParti = api;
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
  function KP() { return modul('MyPolitikKewanganParti', 'kewangan-parti.js'); }
  var CONFIG = {
    ASET: { negeri: { ikon: '🏠', nama: 'Pejabat negeri', rm: 300000, kuat: 2, pru: 1, nota: 'Kekuatan +2, undi PRU +1' }, ibu: { ikon: '🏢', nama: 'Ibu pejabat baharu', rm: 2000000, kuat: 4, sewa: 0.006, nota: 'Kekuatan +4, ada sewa bulanan' }, akademi: { ikon: '🎓', nama: 'Akademi latihan', rm: 900000, pru: 2, nota: 'Calon lebih cekap: undi PRU +2' }, cetak: { ikon: '🖨️', nama: 'Kilang cetak', rm: 600000, kempen: 0.1, nota: 'Kos kempen anda −10%' } },
    BULAN: 8, JAGA: 0.004, LEWAT: 3, UMUR: 120, BAIK: 0.075, CAGAR: { tunai: 0.4, bulan: 24, bayar: 1.15 }, LUCUT: -4
  };
  function skala(p, n) { var K = KP(), k = K.CONFIG, f = k.BESAR.indexOf(p.parti) >= 0 ? k.SKALA.besar : k.SEDERHANA.indexOf(p.parti) >= 0 ? k.SKALA.sederhana : k.SKALA.kecil; return Math.round(n * f / 100) * 100; }
  function senarai(p) { var x = p && p.kparti; return x && x.parti === p.parti && Array.isArray(x.aset) ? x.aset : []; }
  function cari(p, id) { return senarai(p).filter(function (z) { return z.id === id; })[0] || null; }
  function presiden(p) { var P = modul('MyPolitikPRU', 'pru.js'); return !!(P && P.adalahPresiden(p)); }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: Object.assign({ kparti: x }, patch || {}), log: log ? { tindakan: 'aset_parti', nama: log, peringkat: 'pusat' } : undefined }); }
  function ansuran(p, id) { return Math.ceil(skala(p, CONFIG.ASET[id].rm) / CONFIG.BULAN / 100) * 100; }
  function semakBina(p, id) { if (!CONFIG.ASET[id]) { return 'Pilihan tidak sah.'; } if (!presiden(p)) { return 'Hanya Presiden parti.'; } if (cari(p, id)) { return 'Sudah ada.'; } if (senarai(p).some(function (z) { return !z.siap; })) { return 'Satu projek pada satu masa.'; } return KP().ambil(p).dana < ansuran(p, id) * 2 ? 'Dana parti tidak mencukupi.' : ''; }
  function bina(id) { var p = S().loadPlayer(), e = semakBina(p, id); if (e) { return gagal(e); } var x = KP().ambil(p), n = ansuran(p, id); x.aset = senarai(p).concat([{ id: id, i: idx(p), siap: 0, bayar: 1, lewat: 0 }]); x.dana -= n; x.belanja += n; x.bulan.program -= n; var r = simpan(x, {}, 'Mula membina ' + CONFIG.ASET[id].nama); return r.ok ? { ok: true, mesej: 'Pembinaan bermula. Ansuran ' + KP().rm(n) + ' sebulan.' } : gagal(r); }
  function kosBaik(p, id) { return skala(p, CONFIG.ASET[id].rm * CONFIG.BAIK); }
  function perluBaik(p, z) { return !!z.siap && idx(p) - (z.baik || z.siap) >= CONFIG.UMUR; }
  function semakBaik(p, id) { var z = cari(p, id); return !z || !z.siap ? 'Pilihan tidak sah.' : !presiden(p) ? 'Hanya Presiden parti.' : !perluBaik(p, z) ? 'Keadaan masih baik.' : KP().ambil(p).dana < kosBaik(p, id) ? 'Dana parti tidak mencukupi.' : ''; }
  function ubah(p, id, f) { var x = KP().ambil(p); x.aset = senarai(p).map(function (z) { if (z.id === id) { z = salin(z); f(z, x); } return z; }); return x; }
  function baiki(id) { var p = S().loadPlayer(), e = semakBaik(p, id); if (e) { return gagal(e); } var n = kosBaik(p, id), x = ubah(p, id, function (z, y) { z.baik = idx(p); y.dana -= n; y.belanja += n; y.bulan.program -= n; }), r = simpan(x, {}, 'Baik pulih ' + CONFIG.ASET[id].nama); return r.ok ? { ok: true, mesej: 'Bangunan dibaik pulih.' } : gagal(r); }
  function semakCagar(p, id) { var z = cari(p, id); return !z || !z.siap ? 'Pilihan tidak sah.' : !presiden(p) ? 'Hanya Presiden parti.' : z.cagar ? 'Masih dicagar.' : ''; }
  function tunaiCagar(p, id) { return skala(p, CONFIG.ASET[id].rm * CONFIG.CAGAR.tunai); }
  function cagar(id) { var p = S().loadPlayer(), e = semakCagar(p, id); if (e) { return gagal(e); } var n = tunaiCagar(p, id), x = ubah(p, id, function (z, y) { z.cagar = { baki: CONFIG.CAGAR.bulan, n: Math.ceil(n * CONFIG.CAGAR.bayar / CONFIG.CAGAR.bulan / 100) * 100 }; z.lewat = 0; y.dana += n; }), r = simpan(x, {}, 'Mencagar ' + CONFIG.ASET[id].nama); return r.ok ? { ok: true, mesej: 'Dana parti +' + KP().rm(n) + '. Bayaran balik selama 24 bulan.' } : gagal(r); }
  function aktif(p, id) { var z = cari(p, id); return !!(z && z.siap && !perluBaik(p, z)); }
  function bonusPRU(p) { return Object.keys(CONFIG.ASET).reduce(function (a, id) { return a + (aktif(p, id) ? CONFIG.ASET[id].pru || 0 : 0); }, 0); }
  function faktorKempen(p) { return aktif(p, 'cetak') ? 1 - CONFIG.ASET.cetak.kempen : 1; }
  function tambahKuat(p, x, n) { if (p.parti === 'PSENDIRI' && p.partiSendiri) { var y = salin(p.partiSendiri); y.kekuatan = clamp((Number(y.kekuatan) || 0) + n, 0, 100); return { partiSendiri: y }; } x.kekuatan = clamp(x.kekuatan + n, 0, 100); return {}; }
  function prosesBulan() {
    var p = S().loadPlayer(), ev = [], l, x, patch = {}, pr; if (!p || p.tamat || !senarai(p).length) { return { peristiwa: ev }; } x = KP().ambil(p); pr = presiden(p); l = []; function E(m) { ev.push({ jenis: 'kparti', mesej: m }); } function kuat(n) { var q = Object.assign({}, p, patch); Object.assign(patch, tambahKuat(q, x, n)); }
    senarai(p).forEach(function (z0) {
      var z = salin(z0), C = CONFIG.ASET[z.id], perlu, n; if (!C) { return; } if (!z.siap || z.cagar) {
        n = z.siap ? z.cagar.n : ansuran(p, z.id); if (x.dana >= n || !pr) { if (pr) { x.dana -= n; x.belanja += n; } z.lewat = 0; if (z.siap) { z.cagar.baki--; if (z.cagar.baki <= 0) { z.cagar = null; E('🏦 Cagaran ' + C.nama + ' selesai dibayar.'); } } else { z.bayar++; if (z.bayar >= CONFIG.BULAN) { z.siap = idx(p); if (C.kuat) { kuat(C.kuat); } E('🏢 ' + C.nama + ' siap dibina.'); } } }
        else { z.lewat++; if (z.lewat >= CONFIG.LEWAT) { if (z.siap && C.kuat) { kuat(-C.kuat); } kuat(CONFIG.LUCUT); E('🏦 Ansuran tertunggak 3 bulan. Bank mengambil ' + C.nama + '. Kekuatan parti ' + CONFIG.LUCUT + '.'); return; } E('⚠️ Ansuran ' + C.nama + ' tertunggak ' + z.lewat + ' bulan.'); }
      } else if (z.siap && pr) { perlu = skala(p, C.rm * CONFIG.JAGA); x.dana += skala(p, C.rm * (C.sewa || 0)) - Math.min(perlu, Math.max(0, x.dana)); if (idx(p) - (z.baik || z.siap) === CONFIG.UMUR) { E('🔧 ' + C.nama + ' perlu dibaik pulih. Kesannya berhenti sehingga dibaiki.'); } } l.push(z);
    }); x.aset = l; simpan(x, {}, null, patch); return { peristiwa: ev };
  }
  function keadaan(p) { return Object.keys(CONFIG.ASET).map(function (id) { var C = CONFIG.ASET[id], z = cari(p, id); return { id: id, ikon: C.ikon, nama: C.nama, nota: C.nota, rm: skala(p, C.rm), ansuran: ansuran(p, id), sebab: semakBina(p, id), ada: z, kemajuan: z && !z.siap ? z.bayar : 0, jaga: skala(p, C.rm * CONFIG.JAGA), sewa: skala(p, C.rm * (C.sewa || 0)), perluBaik: !!(z && perluBaik(p, z)), kosBaik: kosBaik(p, id), semakBaik: semakBaik(p, id), tunai: tunaiCagar(p, id), semakCagar: semakCagar(p, id) }; }); }
  return { CONFIG: CONFIG, senarai: senarai, bina: bina, baiki: baiki, cagar: cagar, bonusPRU: bonusPRU, faktorKempen: faktorKempen, prosesBulan: prosesBulan, keadaan: keadaan };
});
