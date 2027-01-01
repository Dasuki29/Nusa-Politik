/* ==========================================================================
   Nusa Politik — js/kbs-ui.js   (v17.35)
   Bidaan dan temasya sukan dalam tab Pejabat KBS. Atribut: data-kbs. Logik: js/kbs.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var K = W.MyPolitikKBS; if (!K) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-kbs="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  var SR = { rendah: 'Selamat', tepat: 'Sederhana', tinggi: 'Berani' };
  function kad(p) {
    try {
      var k = K.keadaanTemasya(p), n = k.seterusnya, h = '<div id="kad-temasya"><h3 class="mof-h">🏅 Temasya seterusnya</h3>' + kv(n.ikon + ' ' + t(n.nama), t('Bulan') + ' ' + no(n.bulan + ' / ' + n.tahun));
      if (k.sasar) { h += kv(t('Sasaran emas'), no(k.sasar.n)); } else if (k.semakSasar) { h += '<p class="note">' + t('Sasaran pingat dibuka 12 bulan sebelum temasya.') + '</p>'; } else { h += '<p class="note">' + t('Pilih sasaran emas. Gagal: Reputasi −3.') + '</p>' + k.pilihan.map(function (z) { return op('sasar:' + z.id, '🎯', no(z.n) + ' ' + t('emas'), t(SR[z.id]), t('Reputasi +' + z.rep), ''); }).join(''); }
      h += '<h3 class="mof-h">🏟️ Bida jadi tuan rumah</h3><p class="note">' + t('Sekali setiap 2 tahun. Kalah: hanya 10% kos digunakan.') + ' ' + no('2 AP') + '</p>' + k.bida.map(function (z) { return op('bida:' + z.id, z.ikon, t(z.nama), t('Peluang ' + z.peluang + '%'), no('RM ' + z.kos + ' juta'), z.sebab); }).join('');
      if (k.majlis.length) { h += '<h3 class="mof-h">📅 Malaysia tuan rumah</h3>' + k.majlis.map(function (z) { return kv(z.ikon + ' ' + t(z.nama), no(z.tahun)); }).join(''); }
      if (k.hasil.length) { h += '<h3 class="mof-h">📊 Rekod temasya</h3>' + k.hasil.map(function (z) { return kv(z.ikon + ' ' + t(z.nama) + ' ' + no(z.tahun) + (z.s ? (z.ok ? ' ✅' : ' ❌') : ''), no('🥇' + z.e + ' 🥈' + z.p + ' 🥉' + z.g)); }).join(''); }
      return h + '</div>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-kbs]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-kbs').split(':'); lapor(x[0] === 'bida' ? K.bida(x[1]) : K.sasar(x[1])); });
  W.NusaKBSUI = { kad: kad };
})(window);
