/* ==========================================================================
   Nusa Politik — js/rumah-tangga.js   (v16.97, maklum balas baris 263 dan 344, mockup v16-keluarga-agama dipersetujui)
   🕊️ Agama, giliran isteri, perceraian, rujuk dan jadual masa dengan anak. Poligami sendiri dalam js/keluarga.js (kini sehingga empat isteri).
     - Agama: Islam, Buddha, Kristian, Hindu, Sikh, lain-lain. Watak Melayu = Islam (Perkara 160). Tiada kesan pada undi, AP atau jawatan,
       kecuali portfolio Hal Ehwal Agama Islam (Islam sahaja) dan undang-undang keluarga.
     - Cerai (Islam): 3 bulan; nafkah iddah, mutaah, harta sepencarian; rujuk dalam 3 bulan selepas selesai.
     - Cerai (bukan Islam): 2 tahun berkahwin; petisyen bersama 3 bulan, atau bertikai 8-12 bulan.
   State p.agama; dalam p.keluarga: cerai { nama, jenis, siap, baik }|null, iddah { w, hingga }|null, kahwinLagi idx, giliran idx, damai idx, ceraiI idx, masaAnakI idx
   ANDAIAN: semua angka penyeimbang simulasi, bukan nasihat undang-undang. Semua nama rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikRumahTangga = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function K() { return modul('MyPolitikKeluarga', 'keluarga.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var AGAMA = { islam: { ikon: '🕌', nama: 'Islam' }, buddha: { ikon: '🪷', nama: 'Buddha' }, kristian: { ikon: '⛪', nama: 'Kristian' }, hindu: { ikon: '🛕', nama: 'Hindu' }, sikh: { ikon: '🙏', nama: 'Sikh' }, lain: { ikon: '🌿', nama: 'Lain-lain' } };
  var CONFIG = { GILIRAN: { ap: 1, adil: 3, satu: 8, lain: -3 }, DAMAI: { ap: 1, peluang: 0.5, harmoni: 15, jeda: 3 }, BAIK: { ap: 1 },
    CERAI: { syariah: { ikon: '📄', nama: 'Teruskan perceraian', ap: 2, bulan: 3, rep: -3 }, setuju: { ikon: '✍️', nama: 'Kedua-dua bersetuju', ap: 2, bulan: 3, rep: -2, bahagi: 0.5 }, tikai: { ikon: '⚖️', nama: 'Bertikai di mahkamah', ap: 4, bulan: 8, tambah: 4, rep: -5, bahagi: 1 } },
    TAHUN_MIN: 2, IDDAH: { bulan: 3, nafkah: 3000, mutaah: 20000, setahun: 2000 }, HARTA: { islam: 1 / 3, sivil: 0.5, setahun: 0.05 }, PEGUAM: 15000, STRES: 10, HARMONI: -10, KAHWIN_LAGI: 6, RUJUK: { ap: 1, harmoni: 50 }, ANAK: { ap: 1, harmoni: 5, tempoh: 24 } };
  function agama(p) { return K().agama(p); }
  function pilihAgama(a) {
    var p = S().loadPlayer(); if (!p || !AGAMA[a]) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } var e = semakAgama(p); if (e) { return { ok: false, ralat: e }; }
    var h = S().applyEffects({}, { kiraTindakan: false, patch: { agama: a } }); return h.ok ? { ok: true, mesej: 'Agama watak: ' + AGAMA[a].nama + '.' } : h;
  }
  function semakAgama(p) { return p.agama ? 'Agama sudah dipilih.' : K().agama(p) === 'islam' && (K().getK(p).kaum || K().kaumKeluarga(p)) === 'melayu' ? 'Watak Melayu ditetapkan sebagai Islam (Perkara 160).' : ''; }
  function simpan(k, kes, log) { var r = S().applyEffects(kes || {}, { kiraTindakan: !!(kes && kes.ap), patch: { keluarga: k }, log: { tindakan: 'rumah_tangga', nama: log, peringkat: 'ahli' } }); return r && r.ok ? { ok: true } : { ok: false, ralat: r && r.ralat || 'Gagal.' }; }
  function cari(k, i) { return K().isteri(k)[Number(i) || 0] || null; }
  /* ---------- 📅 Giliran ---------- */
  function semakGiliran(p) { var k = K().getK(p); return K().isteri(k).length < 2 ? 'Untuk lebih daripada seorang isteri.' : k.giliran === idx(p) ? 'Sekali sebulan.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
  function giliran(i) {
    var p = S().loadPlayer(), e = semakGiliran(p); if (e) { return { ok: false, ralat: e }; } var k = K().getK(p), G = CONFIG.GILIRAN, l = K().isteri(k), adil = i === undefined || i === null || i === 'adil';
    l.forEach(function (x, n) { x.h = clamp(x.h + (adil ? G.adil : n === Number(i) ? G.satu : G.lain), 0, 100); }); K().purata(k); k.giliran = idx(p);
    var h = simpan(k, { ap: -G.ap }, 'Giliran rumah tangga'); return h.ok ? { ok: true, mesej: adil ? 'Giliran adil: Keharmonian setiap isteri +' + G.adil + '.' : 'Masa bersama ' + l[Number(i)].nama + ': Keharmonian +' + G.satu + '. Isteri lain ' + G.lain + '.' } : h;
  }
  /* ---------- 💔 Perceraian ---------- */
  function caraCerai(p) { return agama(p) === 'islam' ? ['syariah'] : ['setuju', 'tikai']; }
  function semakCerai(p, i, jenis) {
    var k = K().getK(p), w = cari(k, i), C = CONFIG.CERAI[jenis]; if (!w) { return 'Anda belum berkahwin.'; } if (!C || caraCerai(p).indexOf(jenis) < 0) { return 'Pilihan tidak sah.'; } if (k.cerai) { return 'Satu permohonan sedang berjalan.'; }
    if (jenis !== 'syariah' && (parseInt(p.tahun, 10) || 0) - w.tahun < CONFIG.TAHUN_MIN) { return 'Perlu berkahwin 2 tahun ke atas.'; } return (Number(p.ap) || 0) < C.ap ? 'AP tidak mencukupi.' : '';
  }
  function anggaran(p, w, jenis) {
    var d = Math.max(0, Number(p.myr) || 0), th = Math.max(0, (parseInt(p.tahun, 10) || 0) - w.tahun), H = CONFIG.HARTA, I = CONFIG.IDDAH;
    if (jenis === 'syariah') { return { iddah: I.nafkah, mutaah: I.mutaah + I.setahun * th, harta: Math.round(d * Math.min(H.islam, H.setahun * th)), peguam: 0 }; } return { iddah: 0, mutaah: 0, harta: Math.round(d * Math.min(H.sivil, H.setahun * th) * CONFIG.CERAI[jenis].bahagi), peguam: CONFIG.PEGUAM };
  }
  function mohonCerai(i, jenis, o) {
    var p = S().loadPlayer(), e = semakCerai(p, i, jenis); if (e) { return { ok: false, ralat: e }; } var k = K().getK(p), w = cari(k, i), C = CONFIG.CERAI[jenis], r = (o && o.rng) || Math.random; k.cerai = { nama: w.nama, jenis: jenis, siap: idx(p) + C.bulan + (C.tambah ? Math.floor(r() * (C.tambah + 1)) : 0), baik: false };
    var h = simpan(k, { ap: -C.ap }, 'Memohon cerai'); return h.ok ? { ok: true, mesej: 'Permohonan cerai difailkan di ' + (jenis === 'syariah' ? 'Mahkamah Syariah' : 'Mahkamah Tinggi') + '.' } : h;
  }
  function semakDamai(p, i) { var k = K().getK(p); return !cari(k, i) ? 'Anda belum berkahwin.' : k.damai && idx(p) - k.damai < CONFIG.DAMAI.jeda ? 'Cuba lagi dalam ' + (CONFIG.DAMAI.jeda - (idx(p) - k.damai)) + ' bulan.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
  function damai(i, o) {
    var p = S().loadPlayer(), e = semakDamai(p, i); if (e) { return { ok: false, ralat: e }; } var k = K().getK(p), w = cari(k, i), D = CONFIG.DAMAI, jaya = ((o && o.rng) || Math.random)() < D.peluang; k.damai = idx(p);
    if (jaya) { if (K().isteri(k).length > 1) { w.h = clamp(w.h + D.harmoni, 0, 100); K().purata(k); } else { k.harmoni = clamp(k.harmoni + D.harmoni, 0, 100); } if (k.cerai && k.cerai.nama === w.nama) { k.cerai = null; } }
    var h = simpan(k, { ap: -D.ap }, 'Sesi berdamai'); return h.ok ? { ok: true, jaya: jaya, mesej: jaya ? 'Anda dan ' + w.nama + ' berdamai. Keharmonian +' + D.harmoni + '.' : 'Sesi berdamai tidak berjaya.' } : h;
  }
  function semakBaik(p) { var c = K().getK(p).cerai; return !c ? 'Tiada permohonan.' : c.baik ? 'Sudah dipersetujui.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
  function baik() { var p = S().loadPlayer(), e = semakBaik(p); if (e) { return { ok: false, ralat: e }; } var k = K().getK(p); k.cerai.baik = true; var h = simpan(k, { ap: -1 }, 'Berpisah secara baik'); return h.ok ? { ok: true, mesej: 'Anda berdua bersetuju untuk berpisah secara baik. Media tidak akan memperbesarkannya.' } : h; }
  function selesaiCerai(p, k) {
    var c = k.cerai, l = K().isteri(k), w = l.filter(function (x) { return x.nama === c.nama; })[0]; k.cerai = null; if (!w) { return ''; } var a = anggaran(p, w, c.jenis), jum = Math.min(Math.max(0, Number(p.myr) || 0), a.iddah + a.mutaah + a.harta + a.peguam), rep = c.baik ? -1 : CONFIG.CERAI[c.jenis].rep, i = idx(p);
    K().buangIsteri(k, w); k.bekas = (k.bekas || []).concat([{ nama: w.nama, tahun: p.tahun }]); k.ceraiI = i; k.kahwinLagi = i + CONFIG.KAHWIN_LAGI; if (c.jenis === 'syariah') { k.iddah = { w: w, hingga: i + CONFIG.IDDAH.bulan }; } K().isteri(k).forEach(function (x) { x.h = clamp(x.h + CONFIG.HARMONI, 0, 100); }); if (K().isteri(k).length) { K().purata(k); } else { k.harmoni = clamp(k.harmoni + CONFIG.HARMONI, 0, 100); }
    simpan(k, { myr: -jum, reputasi: rep }, 'Perceraian dengan ' + w.nama); var T = modul('MyPolitikStres', 'stress.js'); if (T && T.laras) { T.laras({ stress: CONFIG.STRES }); }
    return '💔 Perceraian anda dengan ' + w.nama + ' selesai. Bayaran RM ' + jum.toLocaleString('en') + ', Reputasi ' + rep + ', Stres +' + CONFIG.STRES + '.' + (c.jenis === 'syariah' ? ' Rujuk masih boleh dalam tiga bulan.' : '');
  }
  function semakRujuk(p) { var k = K().getK(p); return !k.iddah || idx(p) >= k.iddah.hingga ? 'Tempoh rujuk sudah tamat.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
  function rujuk() {
    var p = S().loadPlayer(), e = semakRujuk(p); if (e) { return { ok: false, ralat: e }; } var k = K().getK(p), w = k.iddah.w, R = CONFIG.RUJUK, ada = K().isteri(k).length; k.iddah = null; k.kahwinLagi = 0; w.h = R.harmoni; if (!K().tambahIsteri(k, w)) { return { ok: false, ralat: 'Had empat isteri dicapai.' }; } if (!ada) { k.harmoni = R.harmoni; } else { K().purata(k); }
    k.bekas = (k.bekas || []).filter(function (x) { return x.nama !== w.nama; }); var h = simpan(k, { ap: -R.ap }, 'Rujuk dengan ' + w.nama); return h.ok ? { ok: true, mesej: 'Anda dan ' + w.nama + ' rujuk semula.' } : h;
  }
  /* ---------- 👧 Jadual masa dengan anak selepas bercerai ---------- */
  function semakAnak(p) { var k = K().getK(p), A = CONFIG.ANAK; if (!k.ceraiI || idx(p) - k.ceraiI > A.tempoh || !k.anak.some(function (a) { return !a.meninggal && K().umurAnak(p, a) < 18; })) { return 'x'; } return k.masaAnakI === idx(p) ? 'Sekali sebulan.' : (Number(p.ap) || 0) < A.ap ? 'AP tidak mencukupi.' : ''; }
  function masaAnak() { var p = S().loadPlayer(), e = semakAnak(p); if (e) { return { ok: false, ralat: e === 'x' ? 'Tidak tersedia.' : e }; } var k = K().getK(p); K().tambahH(k, CONFIG.ANAK.harmoni); k.masaAnakI = idx(p); var h = simpan(k, { ap: -CONFIG.ANAK.ap }, 'Masa dengan anak'); return h.ok ? { ok: true, mesej: 'Anak-anak gembira bertemu anda. Keharmonian +' + CONFIG.ANAK.harmoni + '.' } : h; }
  function prosesBulan() {
    var p = S() && S().loadPlayer(), ev = [], k0 = p && p.keluarga; if (!p || p.tamat || !k0 || !(k0.cerai || k0.iddah)) { return { peristiwa: ev }; } var k = K().getK(p), i = idx(p);
    if (k.iddah && i >= k.iddah.hingga) { k.iddah = null; simpan(k, {}, 'Tempoh rujuk tamat'); p = S().loadPlayer(); k = K().getK(p); }
    if (k.cerai && i >= k.cerai.siap) { var m = selesaiCerai(p, k); if (m) { ev.push({ jenis: 'cerai', mesej: m }); } else { simpan(k, {}, 'Permohonan cerai gugur'); } } return { peristiwa: ev };
  }
  function keadaan(p) {
    var k = K().getK(p), i = idx(p), l = K().isteri(k), ag = agama(p);
    return { agama: ag, agamaNama: AGAMA[ag], pilihAgama: !semakAgama(p), isteri: l.map(function (w, n) { return { i: n, nama: w.nama, tahun: w.tahun, h: l.length > 1 ? w.h : k.harmoni, anak: K().anakIsteri(k, w).length, semakDamai: semakDamai(p, n), cara: caraCerai(p).map(function (c) { return { id: c, C: CONFIG.CERAI[c], semak: semakCerai(p, n, c), kos: anggaran(p, w, c) }; }) }; }), giliran: semakGiliran(p),
      cerai: k.cerai ? { nama: k.cerai.nama, baki: Math.max(1, k.cerai.siap - i), semakBaik: semakBaik(p) } : null, iddah: k.iddah && i < k.iddah.hingga ? { nama: k.iddah.w.nama, baki: k.iddah.hingga - i, semak: semakRujuk(p) } : null, semakAnak: semakAnak(p) };
  }
  return { AGAMA: AGAMA, CONFIG: CONFIG, agama: agama, pilihAgama: pilihAgama, semakAgama: semakAgama, semakGiliran: semakGiliran, giliran: giliran, semakCerai: semakCerai, anggaran: anggaran, mohonCerai: mohonCerai, semakDamai: semakDamai, damai: damai, baik: baik, semakRujuk: semakRujuk, rujuk: rujuk, masaAnak: masaAnak, prosesBulan: prosesBulan, keadaan: keadaan };
});
