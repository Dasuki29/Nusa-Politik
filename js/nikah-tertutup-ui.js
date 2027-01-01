/* ==========================================================================
   Nusa Politik — js/nikah-tertutup-ui.js   (v17.55)
   Kad "Nikah tertutup" (Profil › Keluarga). Atribut: data-nkt. Logik: js/nikah-tertutup.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikNikahTertutup; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-nkt="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function kad(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG, h; if (!k) { return ''; } h = '<section class="card" id="kad-nikah-tertutup"><h2 class="card__title" style="margin:0 0 4px">' + (k.isu ? '📰 <span>Media bertanya</span>' : '🤫 <span>Belum diketahui umum</span>') + '</h2>';
      if (k.isu) { return h + '<p class="note">' + t('Wartawan bertanya sama ada anda sudah berkahwin.') + '</p>' + Object.keys(C.JAWAB).map(function (a) { var J = C.JAWAB[a]; return op('jawab:' + a, J.ikon, t(J.nama), t(J.integriti ? 'Reputasi −5, Integriti −3' : 'Reputasi −' + Math.abs(J.rep)), '', M.semak(p, 'jawab', a)); }).join('') + '</section>'; }
      return h + '<p class="note">' + t('Anda sudah berkahwin dengan') + ' ' + no(k.nama) + '. ' + t('Perkahwinan ini sah dan didaftarkan.') + '</p>' + kv(t('Stres'), t('−2 sebulan')) + kv(t('Peluang diketahui media'), t('4% sebulan')) + Object.keys(C.UMUM).map(function (a) { var V = C.UMUM[a]; return op('umum:' + a, V.ikon, t(V.nama), t(V.rep ? 'Reputasi +' + V.rep : 'Akar Umbi +' + V.akar), no(V.ap ? V.ap + ' AP' : 'RM ' + M.kos(p, V.rm).toLocaleString('en')), M.semak(p, 'umum', a)); }).join('') + '</section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-nkt]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-nkt').split(':'); lapor(x[0] === 'umum' ? M.umum(x[1]) : M.jawab(x[1])); });
  W.NusaNikahTertutupUI = { kad: kad };
})(window);
