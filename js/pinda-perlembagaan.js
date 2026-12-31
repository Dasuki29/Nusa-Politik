/* ==========================================================================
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
