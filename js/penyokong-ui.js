/* ==========================================================================
   Nusa Politik — js/penyokong-ui.js   (v17.53)
   Lencana sokongan pada senarai lantikan (js/negeri.js, js/npc-ui.js), butang tapis, dan kad "Orang yang anda lantik" (tab Pemilihan). Atribut: data-pys. Logik: js/penyokong.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikPenyokong; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-pys="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function kad(p) {
    try {
      var k = M.keadaan(p); if (!k) { return ''; } var h = '<section class="card" id="kad-penyokong"><h2 class="card__title" style="margin:0 0 4px">🤝 <span>Orang yang anda lantik</span></h2>' + ['kami', 'tengah', 'lawan'].map(function (x) { return kv(M.KEM[x].ikon + ' ' + t(M.KEM[x].nama), no(k.kira[x])); }).join('');
      if (k.isu) { h += '<div class="kjt-m"><b>⚠️ ' + no(k.isu.nama) + ' ' + t('membantah anda') + '</b><p class="note">' + t('Cekap') + ' ' + no(k.isu.cekap) + ' · ' + t('Setia') + ' ' + no(k.isu.setia) + '</p>' + op('buat:jumpa', '🗣️', t('Jumpa dan pujuk'), t('Setia +10'), no(M.CONFIG.JUMPA.ap + ' AP'), M.semak(p, 'jumpa')) + op('buat:amaran', '📋', t('Beri amaran'), t('Setia −5, bantahan berhenti'), '', M.semak(p, 'amaran')) + op('buat:gugur', '🚪', t('Gugurkan'), t('Perwakilan −2, diganti penyokong anda'), '', M.semak(p, 'gugur')) + '</div>'; }
      return h + '</section>';
    } catch (e) { return ''; }
  }
  /** Pilih calon pada setiap senarai dalam kad yang sama. */
  function tapis(b, cara) {
    var k = b.closest('.ng-senarai'), guna = {}; if (!k) { return; }
    k.querySelectorAll('select[data-ngp]').forEach(function (s, n) {
      if (s.value === '__langkau') { return; } var l = [].slice.call(s.options).filter(function (o) { return o.hasAttribute('data-s') && !guna[s.options.length + o.value]; }), mode = cara === 'imbang' ? (n % 2 ? 'cekap' : 'kami') : cara;
      l.sort(function (a, c) { var f = mode === 'kami' ? 'data-s' : 'data-c'; return Number(c.getAttribute(f)) - Number(a.getAttribute(f)); }); if (l[0]) { s.value = l[0].value; if (/^ajk/.test(s.getAttribute('data-ngp'))) { guna[s.options.length + l[0].value] = 1; } s.dispatchEvent(new Event('change', { bubbles: true })); }
    });
    k.querySelectorAll('[data-pys]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-pys]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-pys').split(':'); if (x[0] === 'tapis') { tapis(b, x[1]); } else { lapor(M.buat(x[1])); } });
  W.NusaPenyokongUI = { kad: kad };
})(window);
