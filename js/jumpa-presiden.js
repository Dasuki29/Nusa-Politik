/* ==========================================================================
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
