/* ==========================================================================
   Nusa Politik — js/mp-goyah-ui.js   (v16.93, baris 338)
   Sub-tab Pejabat PM › ⚠️ MP goyah: senarai, perbincangan dan akuan setia. Atribut: data-mpg.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikMPGoyah, S = W.MyPolitikSave; if (!D || !M || !S) { return; } var buka = '';
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' style="color:var(--danger)"' : '') + '>' + b + '</b></div>'; }
  function op(a, ikon, nama, ket, kanan, sebab, on) { return '<button type="button" class="pdk-o" data-mpg="' + a + '"' + (on === undefined ? '' : ' aria-expanded="' + on + '"') + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + (sebab ? t(sebab) : ket) + '</small></span><em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right">' + kanan + '</em></button>'; }
  function panel(p) {
    try {
      var k = M.keadaan(p); if (!k) { return ''; } var C = M.CONFIG, h = '<h3 class="mof-h">⚠️ <span>MP goyah</span></h3>';
      h += kv('Kerusi kerajaan', no(k.kerajaan === null ? '–' : k.kerajaan)) + kv('Masih menyokong anda', no((k.sokong === null ? '–' : k.sokong) + ' / 222'), k.sokong !== null && k.sokong < 112);
      if (!k.senarai.length) { h += '<p class="note">Tiada MP goyah sekarang. Kestabilan Kabinet yang tinggi mengekalkannya begitu.</p>'; }
      k.senarai.forEach(function (z) {
        var on = buka === z.id; h += op('buka:' + z.id, z.ingkar ? '🔀' : '👤', no(z.nama), no(z.kw) + ' · ' + t(z.ingkar ? 'Tidak lagi menyokong' : z.sebabNama), z.ingkar ? '<span>Ingkar</span>' : no(z.r + '%'), '', on);
        if (on) { h += '<div style="margin:4px 0 12px 12px"><p class="note">' + (z.ingkar ? t('MP ini kekal dalam parti. Presiden parti boleh membawanya ke badan disiplin.') : '“' + t(z.kata) + '”') + '</p>' + z.pilihan.map(function (c) { return op('cakap:' + z.id + ':' + c.id, c.ikon, c.nama, (c.padan ? '<b style="color:var(--success)">Sesuai</b> · ' : '') + '<span>Risiko</span> ' + no('−' + c.kesan + '%'), no(c.myr ? 'RM ' + c.myr.toLocaleString('en') : c.ap + ' AP'), c.sebab); }).join('') + '</div>'; }
      });
      if (k.senarai.length) { h += '<p class="note">Peratus ialah risiko lompat dalam tiga bulan. Perbincangan gagal satu daripada lima kali.</p>'; } if (k.janji !== null) { h += '<p class="note">🤝 ' + t('Janji jawatan perlu ditunaikan melalui rombakan dalam ' + k.janji + ' bulan.') + '</p>'; }
      h += '<h3 class="mof-h">✍️ <span>Akuan setia</span></h3>'; if (k.akuan) { h += kv('Sudah tandatangan', no((k.akuan.jumlah - k.akuan.enggan) + ' / ' + k.akuan.jumlah)) + kv('Enggan tandatangan', no(k.akuan.enggan), k.akuan.enggan > 0) + '<p class="note">Peluang MP lompat berkurang 40% sepanjang penggal ini.</p>'; }
      else if (k.bolehAkuan) { h += '<p class="note">Akuan mengurangkan risiko lompat, tetapi media akan bertanya kenapa anda memerlukannya.</p>' + [['semua', '📜', 'Minta semua MP tandatangan'], ['rakan', '🤝', 'Minta parti rakan sahaja']].map(function (z) { var A = C.AKUAN[z[0]]; return op('akuan:' + z[0], z[1], z[2], '<span>Kestabilan Kabinet</span> ' + no('+' + A.stabil) + ' · <span>Populariti</span> ' + no('−2'), no(A.ap + ' AP'), k.semakAkuan[z[0]]); }).join(''); }
      else { h += '<p class="note">Akuan setia hanya boleh diminta dalam enam bulan pertama penggal.</p>'; }
      return h;
    } catch (e) { return ''; }
  }
  function bil(p) { try { return M.keadaan(p).senarai.filter(function (z) { return !z.ingkar && z.cakap !== (parseInt(p.tahun, 10) * 12 + parseInt(p.bulan, 10)); }).length; } catch (e) { return 0; } }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-mpg]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-mpg').split(':'), r = null;
    if (a[0] === 'buka') { buka = buka === a[1] ? '' : a[1]; } else if (a[0] === 'cakap') { r = M.bincang(a[1], a[2]); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } } else if (a[0] === 'akuan') { r = M.mintaAkuan(a[1]); }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaMPGoyahUI = { panel: panel, bil: bil };
})(window);
