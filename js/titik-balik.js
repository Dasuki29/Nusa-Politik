/* ==========================================================================
   Nusa Politik — js/titik-balik.js   (v17.52)
   Baris 354 (mockup v18-simpanan dipersetujui): "Main semula" selepas watak meninggal dunia.
     Titik balik disimpan secara automatik setiap 60 bulan permainan (dipanggil sebelum bulan dimajukan, js/app.js); dua titik terakhir bagi setiap watak.
     Main semula memuatkan titik itu ke slot kosong sebagai watak berasingan dengan lencana "Main semula"; watak asal tidak diubah.
   Simpanan: localStorage 'nusa_titik' = { kunciWatak: [{ i, k }] } (k = kod NUSA2 mampat). Titik dibuang dahulu jika storan hampir penuh.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikTitikBalik = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function SL() { return modul('MyPolitikSlot', 'slot.js'); }
  var KUNCI = 'nusa_titik', JARAK = 60, MAKS = 2, HAD = 3600000;
  function ls() { try { return root.localStorage || null; } catch (e) { return null; } }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function baca() { try { var r = JSON.parse(ls().getItem(KUNCI) || '{}'); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } }
  function saiz() { var s = ls(), n = 0; for (var i = 0; i < s.length; i++) { var k = s.key(i); n += k.length + (s.getItem(k) || '').length; } return n; }
  /** Kunci semua watak yang masih ada dalam slot. */
  function hidup() { var L = SL(), o = {}; for (var n = 1; n <= L.MAKS; n++) { try { var p = JSON.parse(ls().getItem(n === L.aktif() ? 'myPolitik_player' : L.kunci(n, 'player')) || 'null'); if (p) { o[L.kunciWatak(p)] = 1; } } catch (e) { /* abai */ } } return o; }
  /** Simpan titik jika sudah 60 bulan sejak titik terakhir. Pulang true jika disimpan. */
  function semak() {
    try {
      var p = S().loadPlayer(), L = SL(), k = p && L.kunciWatak(p), r, l, ada, o; if (!p || p.tamat || !k || p.latihan) { return false; } r = baca(); l = Array.isArray(r[k]) ? r[k] : [];
      if (l.length && idx(p) - l[l.length - 1].i < JARAK && idx(p) >= l[l.length - 1].i) { return false; }
      o = L.eksport(); if (!o) { return false; } l = l.filter(function (z) { return z.i < idx(p); }).concat([{ i: idx(p), k: L.kod(o) }]).slice(-MAKS); ada = hidup(); Object.keys(r).forEach(function (x) { if (!ada[x]) { delete r[x]; } }); r[k] = l;
      var lama = (ls().getItem(KUNCI) || '').length, t = JSON.stringify(r); if (saiz() - lama + t.length > HAD) { r[k] = l.slice(-1); t = JSON.stringify(r); if (saiz() - lama + t.length > HAD) { return false; } } ls().setItem(KUNCI, t); return true;
    } catch (e) { return false; }
  }
  /** Titik bagi watak p, terbaharu dahulu: [{ i, tahun, bulan, undur (bulan) }]. */
  function senarai(p) { var l = p ? baca()[SL().kunciWatak(p)] : null, ini = p ? idx(p) : 0; return (Array.isArray(l) ? l : []).filter(function (z) { return z.i < ini; }).map(function (z) { return { i: z.i, tahun: Math.floor((z.i - 1) / 12), bulan: (z.i - 1) % 12 + 1, undur: ini - z.i }; }).reverse(); }
  function boleh(p) { return !!(p && p.tamat && p.tamat.sebab === 'meninggal' && senarai(p).length); }
  /** Muatkan titik i ke slot kosong. Pulang { ok, slot } atau { ok:false, ralat }. */
  function mula(i) {
    var p = S().loadPlayer(), L = SL(), z, u, q, r; if (!boleh(p)) { return { ok: false, ralat: 'Tiada titik balik.' }; } z = (baca()[L.kunciWatak(p)] || []).filter(function (y) { return y.i === Number(i); })[0]; if (!z) { return { ok: false, ralat: 'Tiada titik balik.' }; }
    u = L.urai(z.k); if (!u.ok) { return u; } q = u.data.player; q.semula = (Number(p.semula) || 0) + 1; q.dicipta = new Date().toISOString(); r = L.pasangPantas(u.data); return r.ok ? { ok: true, slot: r.slot } : { ok: false, ralat: r.penuh ? 'Semua slot penuh. Padam satu watak dahulu.' : r.ralat };
  }
  return { JARAK: JARAK, MAKS: MAKS, KUNCI: KUNCI, semak: semak, senarai: senarai, boleh: boleh, mula: mula };
});
