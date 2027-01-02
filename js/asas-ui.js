/* ==========================================================================
   Nusa Politik — js/asas-ui.js   (v17.61)
   Fungsi paparan kecil yang dahulu disalin dalam setiap modul UI. Dimuat sebelum semua modul UI lain.
   ========================================================================== */
(function (W) {
  'use strict';
  var PETA = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return PETA[c]; }); }
  W.NusaAsas = {
    /** Teks selamat untuk HTML. */
    esc: esc,
    /** Baris label dan nilai (a dan b ialah HTML). */
    kv: function (a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; },
    /** Nombor / nama khas: tidak diterjemah dan tidak dijenamakan semula. */
    tetap: function (s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  };
})(window);
