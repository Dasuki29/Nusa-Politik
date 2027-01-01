/* ==========================================================================
   Nusa Politik — js/pengawal-ui.js   (v17.34, baris 444)
   Kad "Pemandu dan pengawal" (Tindakan › Kerajaan) dan kad kejadian. Atribut: data-pgw. Logik: js/pengawal.js. Gaya .pdk-o dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikPengawal, S = W.MyPolitikSave, buka = null; if (!D || !M) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-pgw="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function rm(n) { return no('RM ' + Math.round(n).toLocaleString('en')); }
  function satu(p, k, j) {
    var T = j === 'pemandu' ? C.PEMANDU : C.PENGAWAL, y = k[j], h = '<h3 style="margin:12px 0 4px">' + T.ikon + ' ' + t(T.nama) + '</h3>';
    if (y) { h += kv(no(y.nama), rm(k.gaji[j]) + ' ' + t('sebulan')) + bar('Kesetiaan', y.setia) + bar('Kecekapan', y.cekap) + '<p class="note">' + t(T.nota) + '</p>' + op('kerajaan:' + j, T.kjnIkon, t('Guna lantikan kerajaan'), t(T.kjnNota) + ' · ' + t('Percuma'), ''); }
    else { h += kv(T.kjnIkon + ' ' + t(T.kjn), t('Percuma')) + '<p class="note">' + t(T.kjnNota) + '</p>'; }
    h += op('buka:' + j, '🤝', t('Lantik orang sendiri'), t(T.nota), rm(k.gaji[j])); if (buka === j) { h += M.calon(p, j).map(function (c) { return op('lantik:' + j + ':' + c.id, '👤', no(c.nama), t(c.latar) + ' · ' + t('Kesetiaan') + ' ' + no(c.setia) + ' · ' + t('Kecekapan') + ' ' + no(c.cekap), ''); }).join(''); }
    return h;
  }
  function kad(p) { try { var k = M.keadaan(p); if (!k) { return ''; } return '<section class="card" id="kad-pengawal" data-ss-k="' + esc(k.pemandu || k.pengawal ? 'Orang sendiri' : 'Lantikan kerajaan') + '"><h2 class="card__title" style="margin:0 0 4px">🚘 <span>Pemandu dan pengawal</span></h2>' + satu(p, k, 'pemandu') + satu(p, k, 'pengawal') + '<p class="note">' + t('Gaji orang sendiri dipotong daripada Dana setiap bulan.') + '</p></section>'; } catch (e) { return ''; } }
  function segera(p) {
    try {
      var k = M.keadaan(p); if (!k || !k.isu) { return ''; } var b = k.isu.id === 'bocor';
      return '<section class="card isu-kad" id="kad-pengawal-isu"><p class="isu-label">' + (b ? '🤫 Perbualan bocor' : '📣 Orang ramai menyerbu') + '</p><h2 class="card__title" style="margin:0 0 4px">' + (b ? 'Pemandu anda bercakap dengan orang luar' : 'Ramai mahu bergambar dengan anda') + '</h2>' + (b ? kv(no(k.pemandu.nama), t('Kesetiaan') + ' ' + no(Math.round(k.pemandu.setia))) +
        op('jawab:bual', '💬', t('Berbual dari hati ke hati'), t('Kesetiaan +12'), no('1 AP'), k.bual) + op('jawab:tukar', '🔄', t('Tukar pemandu'), t('Pemandu kementerian mengambil alih'), '') + op('jawab:biar', '🤷', t('Biarkan'), t('30% berita buruk setiap bulan'), '') :
        op('jawab:layan', '🤳', t('Layan semua'), t('Akar Umbi +3, Stress +3'), '') + op('jawab:ikut', '🚘', t('Ikut pengawal ke kereta'), t('Stress −1, Akar Umbi −1'), '') + op('jawab:lambai', '👋', t('Lambai dari jauh'), t('Tiada kesan'), '')) + '</section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pgw]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-pgw').split(':'), r;
    if (x[0] === 'buka') { buka = buka === x[1] ? null : x[1]; U().render(); return; }
    r = x[0] === 'lantik' ? M.lantik(x[1], x[2]) : x[0] === 'kerajaan' ? M.kerajaan(x[1]) : M.jawab(x[1]); if (r.ok) { buka = null; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  var st = D.createElement('style'); st.textContent = '.pdk-o.is-on{background:var(--pilih,#FFF1A8);color:var(--pilih-t,#111)}.pdk-o.is-on small{color:inherit}'; D.head.appendChild(st);
  W.NusaPengawalUI = { kad: kad, segera: segera };
})(window);
