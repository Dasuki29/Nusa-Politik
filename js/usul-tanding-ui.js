/* ==========================================================================
   Nusa Politik — js/usul-tanding-ui.js   (v17.49)
   Kad "Mesyuarat sebelum pemilihan" (tab Pemilihan). Atribut: data-ust. Logik: js/usul-tanding.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikUsulTanding; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-ust="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function kad(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG; if (!k) { return ''; } var h = '<section class="card" id="kad-usul-tanding"><h2 class="card__title" style="margin:0 0 4px">🪑 <span>Mesyuarat sebelum pemilihan</span></h2>';
      if (k.siap) { return h + k.l.map(function (z) { return kv(z.ikon + ' ' + t(z.jawatan), t(z.lulus ? 'Tidak dipertandingkan' : 'Dipertandingkan') + ' · ' + no(z.n + '%')); }).join('') + '<p class="note">' + t('Penyandang kekal jika jawatannya tidak dipertandingkan.') + '</p></section>'; }
      h += '<p class="note">' + t('Pimpinan mencadangkan jawatan ini tidak dipertandingkan. Undian dikira bulan depan dan perlu lebih separuh.') + '</p>';
      return h + k.l.map(function (z) {
        var s = '<div class="kjt-m"><b>' + z.ikon + ' ' + t(z.jawatan) + '</b>' + bar('Jangkaan setuju', z.peluang);
        if (z.kod === 'presiden' && k.presiden) {
          if (!k.pres) { return s + '<p class="note">' + t('Usul ini melindungi anda, tetapi ada harganya.') + '</p>' + op('lindung:presiden', '🛡️', t('Minta tidak dipertandingkan'), t('Jika lulus: selamat, Integriti −3'), no(C.LINDUNG + ' AP'), M.semak(p, 'lindung', z.kod)) + op('buka:presiden', '🥊', t('Buka pertandingan'), t('Menang: Perwakilan +6'), '', M.semak(p, 'buka', z.kod)) + '</div>'; }
        } else if (!z.sikap) { return s + op('setuju:' + z.kod, '✅', t('Setuju'), k.presiden ? '' : t('Kedekatan Presiden +5'), '', M.semak(p, 'setuju', z.kod)) + op('bantah:' + z.kod, '❌', t('Bantah'), t('Akar Umbi +3') + (k.presiden ? '' : ' · ' + t('Kedekatan Presiden −8')), '', M.semak(p, 'bantah', z.kod)) + '</div>'; }
        return s + kv(t('Pendirian anda'), t(z.sikap === 'bantah' ? 'Bantah' : 'Setuju')) + op('lobi:' + z.kod, '🤝', t('Lobi perwakilan'), t('Undi ke arah anda +6%') + ' · ' + no(z.lobi + ' / ' + C.LOBI.maks), no(C.LOBI.ap + ' AP'), M.semak(p, 'lobi', z.kod)) + '</div>';
      }).join('') + '</section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-ust]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-ust').split(':'); lapor(M.buat(x[0], x[1])); });
  W.NusaUsulTandingUI = { kad: kad };
})(window);
