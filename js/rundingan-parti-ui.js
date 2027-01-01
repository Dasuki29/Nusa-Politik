/* ==========================================================================
   Nusa Politik — js/rundingan-parti-ui.js   (v17.44)
   Paparan kerusi setiap parti (js/rundingan-parti.js) dalam Keputusan Nasional dan kad Kerusi Parlimen.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikRundinganParti; if (!M) { return; }
  var WARNA = { BN: '#1F3C8F', PH: '#C41230', PN: '#0B6A4F', GPS: '#8A5A00', GRS: '#0B6673', GS: '#5B2A86' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function baris(z) { var kod = /^[A-Z]+$/.test(z.kod); return '<div class="rpt-b' + (z.anda ? ' is-anda' : '') + '"><i style="background:' + (WARNA[z.gab] || '#555B66') + '"></i><span' + (kod || z.anda ? ' data-i18n-skip data-jenama-skip' : '') + '>' + esc(z.kod) + '</span>' + (z.anda ? '<small>anda</small>' : WARNA[z.gab] && z.gab !== z.kod && z.gab !== 'GS' ? '<small data-i18n-skip data-jenama-skip>' + esc(z.gab) + '</small>' : '') + '<b>' + z.n + '</b></div>'; }
  function isi(p, k) {
    var r = M.ringkas(p, k), a = r.l.filter(function (z) { return z.dalam; }), b = r.l.filter(function (z) { return !z.dalam; }), jb = r.jumlah - r.kami; if (!r.l.length || r.jumlah !== 222) { return ''; }
    return '<div class="rpt-k"><h4><span>Gabungan anda</span><b>' + r.kami + '</b></h4>' + a.map(baris).join('') + '</div><div class="rpt-k"><h4><span>Parti lain</span><b>' + jb + '</b></h4>' + b.map(baris).join('') + '</div>';
  }
  function butiran(p, k, buka) { var h = ''; try { h = isi(p, k); } catch (e) { h = ''; } return h ? '<details class="rpt"' + (buka ? ' open' : '') + '><summary>🏛️ <span>Kerusi setiap parti</span></summary>' + h + '<p class="pp-nota">Anggaran permainan.</p></details>' : ''; }
  W.NusaRundinganPartiUI = { butiran: butiran };
})(window);
