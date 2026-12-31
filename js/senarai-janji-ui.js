/* Nusa Politik — js/senarai-janji-ui.js (v17.16): kad "Janji belum ditunaikan" (Tindakan › Kerajaan) dan senarai dalam Rapor kerajaan. */
(function (W) {
  'use strict';
  var M = W.MyPolitikSenaraiJanji; if (!M) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function baris(x) {
    return '<div class="prkl-act"><div><b>' + x.ikon + ' ' + t(x.nama) + '</b><small><span>Kepada</span> ' + t(x.kepada) + (x.maju === null ? '' : ' · ' + t('Kemajuan ' + x.maju + '%')) + (x.baki === null ? '' : ' · ' + t('baki ' + x.baki + ' bulan')) + '</small></div><button type="button" class="btn btn--sm' + (x.baki !== null && x.baki <= 3 ? ' btn--gold' : '') + '" data-act="ke-sub" data-v="' + x.ke + '" data-sj="' + esc(x.id) + '">Tunaikan</button></div>';
  }
  function senarai(l) { return l.map(baris).join(''); }
  function kad(p) {
    try { var l = M.senarai(p); return l.length ? '<section class="card sj-kad"><h2 class="card__title" style="margin:0 0 4px">📌 <span>Janji belum ditunaikan</span> <span class="badge" data-i18n-skip>' + l.length + '</span></h2><p class="note">Yang paling hampir tarikh akhir di atas.</p>' + senarai(l) + '</section>' : ''; } catch (e) { return ''; }
  }
  /** Tekan "Tunaikan": tatal ke kad berkenaan selepas tab dibuka. */
  var KE = { m: '.pru-janji-kad', g: '.mj-janji', p: '.pkt-kad', k: '.kkr-kad', j: '.mpg-kad' };
  W.document.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-sj]') : null; if (!b) { return; } var s = KE[b.getAttribute('data-sj').charAt(0)]; W.setTimeout(function () { var e = s && W.document.querySelector(s); if (e && e.scrollIntoView) { if (e.tagName === 'DETAILS') { e.open = true; } e.scrollIntoView({ block: 'center' }); } }, 350); });
  W.NusaSenaraiJanjiUI = { kad: kad, senarai: senarai };
})(window);
