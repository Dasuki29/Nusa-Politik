/* ==========================================================================
   Nusa Politik — js/had-penggal.js   (v17.37)
   Maklum balas baris 460: DAP, AMANAH, BERSATU dan PKR: ketua parti mengusulkan supaya had 3 penggal dibuang.
     2 AP; sokongan = Perwakilan (55%) + Reputasi (30%) + rawak; perlu 67%. Jeda 24 bulan. Lulus: Integriti -5. Ditolak: Perwakilan -4.
     Juga: pemimpin Pusat NPC bersara selepas 14 hingga 20 tahun, supaya nama yang sama tidak kekal berpuluh tahun (semua parti).
   State p.hadP = { parti, buang:true, i }, p.npc.lamaP = { kunci:{ n, t } }.
   ANDAIAN: semua angka rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikHadPenggal = api;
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
  var CONFIG = { PARTI: { DAP: ['MyPolitikDAP', 'dap.js', 'penggalSA'], AMANAH: ['MyPolitikAmanah', 'amanah.js', 'penggalPresiden'], BERSATU: ['MyPolitikBersatu', 'bersatu.js', 'penggalPresiden'], PKR: ['MyPolitikPKR', 'pkr.js', 'penggalPresiden'] }, AP: 2, PERLU: 67, JEDA: 24, GAGAL: -4, INTEGRITI: -5, TAHUN: [14, 20], SLOT: [['ketua'], ['timbalan'], ['naib'], ['naibpresiden', 0], ['naibpresiden', 1], ['naibpresiden', 2]] };
  function X(p) { var x = p && p.hadP; return x && x.parti === p.parti ? salin(x) : { parti: p.parti }; }
  /** true jika had sudah dibuang: js/dap.js, js/amanah.js, js/bersatu.js tidak lagi menyekat. */
  function tiada(p) { return !!(p && p.hadP && p.hadP.buang && p.hadP.parti === p.parti); }
  function penggal(p) { var c = CONFIG.PARTI[p.parti], m = c ? modul(c[0], c[1]) : null; return m && m[c[2]] ? m[c[2]](p) : 0; }
  function sokongan(p) { return Math.round(clamp(8 + (Number(p.kesetiaan && p.kesetiaan.perwakilan) || 50) * 0.55 + (Number(p.reputasi) || 50) * 0.3, 10, 92)); }
  function semak(p) { var x = X(p); return !p || !CONFIG.PARTI[p.parti] || !presiden(p) ? 'Hanya ketua parti.' : x.buang ? 'Had sudah dibuang.' : x.i && idx(p) - x.i < CONFIG.JEDA ? 'Usul baharu dalam ' + (CONFIG.JEDA - idx(p) + x.i) + ' bulan.' : apKurang(p, CONFIG.AP); }
  function usul(o) {
    var p = S().loadPlayer(), e = semak(p); if (e) { return gagal(e); } var n = Math.round(clamp(sokongan(p) + (((o && o.rng) || Math.random)() - 0.5) * 12, 0, 100)), ok = n >= CONFIG.PERLU, x = X(p), kes = { ap: -CONFIG.AP }; x.i = idx(p); if (ok) { x.buang = true; } else { kes.kesetiaan = { perwakilan: CONFIG.GAGAL }; }
    var r = S().applyEffects(kes, { kiraTindakan: true, patch: { hadP: x }, log: { tindakan: 'had_penggal', nama: 'Usul membuang had 3 penggal', peringkat: 'pusat' } }); if (!r.ok) { return gagal(r); } if (ok) { modul('MyPolitikIntegriti', 'integriti.js').ubahSkor(CONFIG.INTEGRITI, 'had penggal ketua parti dibuang'); }
    return { ok: true, lulus: ok, mesej: ok ? 'Usul diluluskan dengan ' + n + '%. Had 3 penggal dibuang. Integriti −5.' : 'Usul ditolak: ' + n + '% setuju, perlu ' + CONFIG.PERLU + '%. Perwakilan −4.' };
  }
  function keadaan(p) { return p && CONFIG.PARTI[p.parti] && presiden(p) ? { buang: tiada(p), penggal: penggal(p), sokongan: sokongan(p), sebab: semak(p) } : null; }
  /** Setiap Januari: pemimpin Pusat NPC yang terlalu lama bersara. */
  function prosesBulan() {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat || parseInt(p.bulan, 10) !== 1) { return { peristiwa: ev }; } var O = modul('MyPolitikOrganisasi', 'organisasi.js'), b; try { b = O.getStruktur(p).induk.pusat; } catch (e) { return { peristiwa: ev }; } if (!b || !O.namaSlot || !O.kunciNPC) { return { peristiwa: ev }; }
    var n = salin(p.npc || {}), th = parseInt(p.tahun, 10), ubah = false; n.nama = n.nama || {}; n.lamaP = n.lamaP && n.lamaP.parti === p.parti ? n.lamaP : { parti: p.parti };
    CONFIG.SLOT.forEach(function (s, i) {
      var z = i > 2 ? (b.tambahan || [])[s[1]] : b[s[0]], k = O.kunciNPC('pusat', null, s[0], s[1]); if (!z || !z.nama || z.pemain || z.hub || z.kunci && z.kunci !== k) { return; } var y = n.lamaP[k], r = S().rngBerbenih([p.id, 'bersaraP', k, th].join('|'));
      if (!y || y.n !== z.nama) { n.lamaP[k] = { n: z.nama, t: y ? th : th - Math.floor(r() * 8) }; ubah = true; return; } var had = CONFIG.TAHUN[0] + Math.floor(S().rngBerbenih(k + y.n)() * (CONFIG.TAHUN[1] - CONFIG.TAHUN[0] + 1)); if (th - y.t < had) { return; }
      var baru, c = 0; do { baru = O.namaSlot(p, 'pusat', null, s[0] === 'naibpresiden' ? 'naib' : s[0], r); c++; } while (baru === z.nama && c < 5); n.nama[k] = baru; n.lamaP[k] = { n: baru, t: th }; ubah = true; ev.push({ jenis: 'parti', mesej: z.nama + ' bersara selepas ' + (th - y.t) + ' tahun. ' + baru + ' mengambil alih.' });
    });
    if (ubah) { S().applyEffects({}, { kiraTindakan: false, patch: { npc: n } }); } return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, tiada: tiada, semak: semak, usul: usul, sokongan: sokongan, keadaan: keadaan, prosesBulan: prosesBulan };
});
