/* ==========================================================================
   Nusa Politik — js/titik-balik-ui.js   (v17.52)
   Kad "Main semula" dalam Rumusan Kerjaya selepas watak meninggal dunia. Atribut: data-ttk. Logik: js/titik-balik.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikTitikBalik, S = W.MyPolitikSave; if (!D || !M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function t(s) { return '<span>' + s + '</span>'; }
  function undur(b) { var y = Math.floor(b / 12), m = b % 12; return (y ? t('Undur ' + y + ' tahun') : '') + (m ? (y ? ' ' : '') + t((y ? '' : 'Undur ') + m + ' bulan') : ''); }
  function kad(p) { return !M.boleh(p) ? '' : '<div class="ttk-kad"><h2 class="legasi__sub">🔁 ' + t('Main semula') + '</h2><p class="note">' + t('Kembali ke satu titik sebelum watak meninggal dunia. Ia disimpan dalam slot baharu, dan watak ini tidak berubah.') + '</p>' + M.senarai(p).map(function (z) { return '<button type="button" class="pdk-o" data-ttk="' + z.i + '"><i aria-hidden="true">🔁</i><span><b data-i18n-skip>' + z.bulan + '/' + z.tahun + '</b><small>' + undur(z.undur) + '</small></span></button>'; }).join('') + '<p class="note">' + t('Atau sambung sebagai waris di bawah.') + '</p></div>'; }
  function pasang(l, p) { try { var h = kad(p), k = l.querySelector('.legasi__kepala'); if (h && k) { k.insertAdjacentHTML('afterend', h); } } catch (e) { /* abaikan */ } }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-ttk]') : null; if (!b) { return; }
    if (U().modal && !(await U().modal({ tajuk: '🔁 Main semula?', isi: '<p>' + t('Watak baharu dalam slot kosong akan membawa lencana Main semula.') + '</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Main semula', nilai: true, kelas: 'btn--gold' }] }))) { return; }
    var r = M.mula(b.getAttribute('data-ttk')), a = r.ok ? W.MyPolitikSlot.aktifkan(r.slot) : r; if (!a.ok) { if (U().toast) { U().toast(a.ralat, 'ralat'); } return; } W.location.reload();
  });
  W.NusaTitikBalikUI = { pasang: pasang, kad: kad };
})(window);
