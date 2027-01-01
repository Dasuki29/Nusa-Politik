/* ==========================================================================
   Nusa Politik — js/negeri-lain-ui.js   (v17.42)
   Kad "Kerajaan negeri lain" (Tindakan › Kerajaan) dan kad negeri goyah. Atribut: data-nln. Logik: js/negeri-lain.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikNegeriLain; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-nln="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function rm(n) { return no('RM ' + Math.round(n).toLocaleString('en')); }
  function kad(p) {
    try {
      var k = M.keadaan(p); if (!k) { return ''; } var b = k.bonus;
      return '<section class="card" id="kad-negeri-lain" data-ss-k="' + k.kawan + ' / ' + k.jumlah + '"><h2 class="card__title" style="margin:0 0 4px">🗺️ <span>Kerajaan negeri lain</span></h2>' + kv(t('Negeri kawan'), no(k.kawan + ' / ' + k.jumlah)) + (b ? kv(t('Populariti PRU'), no((b > 0 ? '+' : '−') + Math.abs(b))) : '') + k.l.slice().sort(function (x, y) { return (y.goyah - x.goyah) || (y.kawan - x.kawan) || x.m - y.m; }).map(function (z) { return kv((z.goyah ? '🟡 ' : z.kawan ? '🟢 ' : '🔴 ') + no(z.n), no(z.g) + ' · ' + t('majoriti') + ' ' + no(z.m)); }).join('') + '<p class="note">' + t('🟢 kawan, 🔴 lawan, 🟡 goyah. Semua negeri dikira semula selepas setiap PRU. Majoriti 3 ke bawah boleh jatuh bila-bila masa.') + '</p></section>';
    } catch (e) { return ''; }
  }
  function segera(p) {
    try {
      var k = M.keadaan(p), z = k && k.presiden ? k.l.filter(function (y) { return y.goyah; })[0] : null; if (!z) { return ''; }
      return '<section class="card isu-kad" id="kad-negeri-goyah" data-ss-t="Kerajaan negeri goyah" data-ss-k="' + esc(z.n) + '"><p class="isu-label">⚠️ ' + t('Kerajaan negeri goyah') + '</p><h2 class="card__title" style="margin:0 0 4px">' + no(z.n) + '</h2><p class="note">' + t(z.kawan ? 'Sebuah parti rakan mahu keluar. Selamatkan kerajaan negeri ini.' : 'Kerajaan lawan hampir jatuh. Anda boleh mengambil alih.') + '</p>' + bar(z.kawan ? 'Peluang bertahan' : 'Peluang mengambil alih', z.peluang) + z.buat.map(function (b) { return op(z.n + ':' + b.id, b.ikon, t(b.nama), t('Peluang +' + b.n + '%'), b.sudah ? '✓' : b.ap ? no(b.ap + ' AP') : rm(b.rm), b.sebab); }).join('') + '<p class="note">' + t('Keputusan bulan depan.') + '</p></section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-nln]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-nln').split(':'); lapor(M.buat(x[0], x[1])); });
  W.NusaNegeriLainUI = { kad: kad, segera: segera };
})(window);
