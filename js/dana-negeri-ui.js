/* ==========================================================================
   Nusa Politik — js/dana-negeri-ui.js   (v17.11)
   Kad "Dana Negeri" dalam Tindakan › Kerajaan. Logik: js/dana-negeri.js. Gaya .pd3-o / .pd3-m dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikDanaNegeri, S = W.MyPolitikSave, D = W.document, tunggu = false; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function jt(n) { return t('RM ' + n + ' juta'); }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab, on) { return '<button type="button" class="pd3-o' + (on ? ' is-on' : '') + '" data-dng="' + a + '"' + (on ? ' aria-pressed="true" style="background:var(--pilih,#FFF1A8);color:var(--pilih-t,#111)"' : '') + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota.concat(sebab ? [t(sebab)] : []).join(' · ') + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function kad(p) {
    try {
      var k = M.keadaan(p); if (!k) { return ''; } var C = M.CONFIG.KRISIS, h = '<section class="card dng-kad"><h2 class="card__title" style="margin:0 0 6px">💰 <span>Dana Negeri</span></h2>', pc = Math.min(100, Math.round(k.dana / k.had * 100));
      if (k.krisis) { h += '<div class="banner banner--warn" role="alert"><strong>⚠️ <span>Dana hampir habis</span></strong>' + t('Pilih satu tindakan bulan ini.') + '</div>' + op('jawab:tangguh', '⏸️', t('Tangguh satu projek'), [t('Siap lewat 2 bulan')], '+' + jt(C.tangguh.dana), k.tangguh ? '' : 'Tiada projek dalam pembinaan.') + op('jawab:pusat', '🤝', t('Minta bantuan Persekutuan'), [t('60% berjaya'), '<span data-i18n-skip>2 AP</span>'], '+' + jt(C.pusat.dana), (Number(p.ap) || 0) < C.pusat.ap ? 'AP tidak mencukupi.' : '') + op('jawab:cukai', '🧾', t('Naikkan cukai tanah'), [t('Populariti −4')], '+' + jt(C.cukai.dana)); }
      h += '<div class="pd3-m"><span>' + t('Baki (RM juta)') + '<b data-i18n-skip>' + k.dana + ' / ' + k.had + '</b></span><i><i style="width:' + pc + '%"></i></i></div>';
      if (k.ketua) { h += kv(t('Hasil negeri sebulan'), '+' + jt(k.bulan)); } h += kv(t('Bonus prestasi Januari'), '+' + jt(k.tahun)) + (k.rizab ? kv(t('Simpanan kecemasan'), jt(k.rizab)) : '') + kv(t('Boleh dibelanjakan'), jt(k.boleh));
      if (k.ketua) { h += '<h3>🛟 <span>Simpanan kecemasan</span></h3>' + M.CONFIG.RIZAB.map(function (n) { return op('rizab:' + n, n ? (n > 30 ? '🏦' : '🛟') : '➖', n ? jt(n) : t('Tiada'), [t(n > 30 ? 'Kestabilan +1 sebulan jika baki cukup' : n ? 'Krisis tidak menghentikan projek' : 'Bebas belanja semua')], n === k.rizab ? t('Dipilih') : '', '', n === k.rizab); }).join('') + '<p class="note">Projek dan tindakan Pejabat anda menggunakan tabung ini. Hanya isu dan kejutan boleh menggunakan simpanan kecemasan.</p>'; }
      else { h += '<p class="note">EXCO boleh mencadangkan projek dalam portfolionya. Ketua kerajaan negeri mengurus tabung ini.</p>'; }
      return h + '</section>';
    } catch (e) { return ''; }
  }
  function perlu(p) { try { var k = M.keadaan(p); return !!(k && k.krisis); } catch (e) { return false; } }
  function semak() { if (tunggu) { return; } tunggu = true; W.setTimeout(function () { tunggu = false; try { if (M.selaras() && U().render) { U().render(); } } catch (e) { /* abaikan */ } }, 0); }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-dng]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-dng').split(':'), r = a[0] === 'rizab' ? M.setRizab(a[1]) : M.jawab(a[1]);
    if (a[1] === 'pusat' && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.lulus === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); }
  });
  W.addEventListener('load', semak); if (S.subscribe) { (S.subscribeTenang || S.subscribe)(function () { try { if (M.perlu(S.loadPlayer())) { semak(); } } catch (e) { /* abaikan */ } }); }
  W.NusaDanaNegeriUI = { kad: kad, perlu: perlu };
})(window);
