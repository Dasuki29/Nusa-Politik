/* ==========================================================================
   Nusa Politik — js/diplomatik-ui.js   (v16.88, baris 331)
   Kad 🌐 Malaysia di mata dunia di bawah peta (tab Peta). Atribut: data-dpl.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikDiplomatik, S = W.MyPolitikSave; if (!D || !M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip>' + s + '</span>'; }
  function tg(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' style="color:var(--danger)"' : '') + '>' + b + '</b></div>'; }
  function meter(l, n, teks, ikon) { return '<div class="loy__row"><div class="loy__label"><span>' + (ikon ? ikon + ' ' : '') + '<span>' + esc(l) + '</span></span><b>' + teks + '</b></div><div class="progress progress--sm' + (n < 30 ? ' progress--danger' : '') + '" role="progressbar" aria-label="' + esc(l) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + n + '"><div class="progress__bar" style="width:' + n + '%"></div></div></div>'; }
  function kad(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG; if (!k) { return ''; }
      var h = '<section class="card" id="kad-dunia" style="margin-top:12px"><h2 class="card__title" style="margin:0 0 6px">🌐 Malaysia di mata dunia</h2>' + meter('Kedudukan diplomatik', k.n, no(k.n) + ' · <span>' + k.tahap + '</span>');
      if (k.beza !== null) { h += kv('Berbanding tahun lalu', no(tg(k.beza)), k.beza < 0); } if (k.asean) { h += kv('Tempat di ASEAN', no(k.asean + ' / ' + k.jumlah)); }
      h += '<h3 style="margin:12px 0 4px;font-size:1rem">🤝 Hubungan luar</h3>' + k.blok.map(function (b) { return meter(b.nama, b.n, no(b.n) + (b.beku ? ' · <span>Dibekukan</span>' : ''), b.ikon); }).join('') + kv('Hubungan paling lemah', '<span>' + esc(k.lemah.nama) + '</span>');
      if (k.pembangkang) { h += '<button type="button" class="pdk-o" data-dpl="soal"' + (k.soal ? ' disabled' : '') + '><i aria-hidden="true">🎤</i><span><b>Soal di Dewan</b><small>' + (k.soal ? '<span>' + esc(k.soal) + '</span>' : '<span>Peluang berjaya</span> ' + no(k.peluang + '%')) + '</small></span><em data-i18n-skip style="white-space:nowrap;font-style:normal;margin-left:auto">' + C.SOAL.ap + ' AP</em></button>'; }
      if (k.log.length) { h += '<details class="pg-det"><summary>📜 <span>Perubahan terkini</span></summary>' + k.log.slice(0, 8).map(function (z) { return '<div class="kv"><span><span>' + esc(z.t) + '</span> ' + no(((z.i - 1) % 12 + 1) + '/' + Math.floor((z.i - 1) / 12)) + '</span><b' + (z.n < 0 || (!z.n && z.h < 0) ? ' style="color:var(--danger)"' : '') + '>' + (z.n ? no(tg(z.n)) : '<span>Hubungan</span> ' + no(tg(z.h))) + '</b></div>'; }).join('') + '</details>'; }
      return h + '<details class="pg-det"><summary>ℹ️ <span>Kesan kedudukan</span></summary><p class="note">70 ke atas: populariti parti pemerintah naik setiap tiga bulan, dan pelabur asing lebih mudah dipujuk.</p><p class="note">Bawah 30: prestasi Menteri Luar turun dan pelabur asing lebih sukar dipujuk.</p><p class="note">Hubungan bawah 25 dibekukan, dan dagangan merosot setiap bulan.</p><p class="note">Kedudukan ini dikira dalam rapor kerajaan.</p></details></section>';
    } catch (e) { return ''; }
  }
  function pasang(p) { var h = D.getElementById('panel-peta'), e = D.getElementById('dunia-host'); if (!h) { return; } if (!e) { e = D.createElement('div'); e.id = 'dunia-host'; h.appendChild(e); } var x = kad(p || S.loadPlayer()); if (e._h !== x) { var b = [].map.call(e.querySelectorAll('details'), function (d) { return d.open; }); e._h = x; e.innerHTML = x; [].forEach.call(e.querySelectorAll('details'), function (d, i) { if (b[i]) { d.open = true; } }); } }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-dpl]') : null; if (!b || b.disabled) { return; } var r = M.soal(); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya ? 'ok' : 'info') : 'ralat'); } if (U().render) { U().render(); } });
  W.NusaDiplomatikUI = { kad: kad, pasang: pasang };
})(window);
