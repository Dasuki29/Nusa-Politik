/* ==========================================================================
   Nusa Politik — js/kerja-tambahan-ui.js   (v17.45)
   Kad "Kerja sampingan" dan "Sewa dan niaga" (Profil › Harta › Pendapatan) dan kad "Sijil pendek" (Pendidikan). Atribut: data-kjt. Logik: js/kerja-tambahan.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikKerjaTambahan; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-kjt="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function rm(n) { return no('RM ' + Math.round(n).toLocaleString('en')); }
  function rj(a) { return no('RM ' + a[0].toLocaleString('en') + '–' + a[1].toLocaleString('en')); }
  function kad(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG; if (!k) { return ''; } var h = '<section class="card" id="kad-kerja-tambahan"><h2 class="card__title" style="margin:0 0 4px">💼 <span>Kerja sampingan</span></h2><p class="note">' + t('Satu kerja pada satu masa. AP ditolak setiap bulan.') + '</p>';
      if (k.penuh) { h += '<p class="note neg">' + t('Kerja sampingan tidak dibenarkan semasa memegang jawatan kerajaan sepenuh masa.') + '</p>'; }
      h += k.kerja.map(function (z) { var nota = t(z.ap + ' AP sebulan') + (z.ip ? ' · ' + t('IP +' + z.ip) : '') + (z.julat ? ' · ' + t('ikut Imej Awam dan belia') : '') + (z.diploma ? ' · ' + t('perlu diploma') : ''); return z.kini ? op('berhenti', z.ikon, t(z.nama) + ' ✅', nota + ' · ' + t('tekan untuk berhenti'), rm(z.rm), '') : op('kerja:' + z.id, z.ikon, t(z.nama), nota, rm(z.rm), k.penuh ? 'Dikunci' : z.sebab); }).join('');
      h += '<h3 style="margin:14px 0 4px">🏪 <span>Sewa dan niaga</span></h3><p class="note">' + t('Modal sekali. Untung tidak tetap. Jualan balik 80%.') + '</p>' + k.niaga.map(function (z) {
        if (!z.milik) { return op('buka:' + z.id, z.ikon, t(z.nama), t('Modal') + ' ' + rm(z.modal) + (z.musim ? ' · ' + t('ikut musim') : ''), rj(z.julat), k.penuh ? 'Dikunci' : z.sebab); }
        return '<div class="kjt-m"><b>' + z.ikon + ' ' + t(z.nama) + '</b>' + kv(t('Untung bulan lepas'), rm(z.akhir)) + kv(t('Jangkaan sebulan'), rj(z.julat)) + kv(t('Diurus oleh'), t(z.psg ? 'Pasangan (70% untung)' : 'Anda sendiri')) + (k.penuh && !z.psg ? '<p class="note neg">' + t('Konflik kepentingan: Risiko SPRM +' + C.SPRM + ' sebulan.') + '</p>' : '') +
          '<div class="kjt-b">' + (k.pasangan || z.psg ? '<button type="button" class="btn btn--sm" data-kjt="' + (z.psg ? 'ambil:' : 'serah:') + z.id + '">' + t(z.psg ? 'Urus sendiri' : 'Serah kepada pasangan') + '</button>' : '') + '<button type="button" class="btn btn--sm" data-kjt="jual:' + z.id + '"><span>Jual</span> · ' + rm(z.jual) + '</button></div></div>';
      }).join('');
      return h + '</section>';
    } catch (e) { return ''; }
  }
  function kadSijil(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG; if (!k) { return ''; }
      return '<section class="card" id="kad-sijil"><h3 class="card__title" style="margin:0 0 4px">📜 <span>Sijil pendek</span></h3><p class="note">' + t('Siap dalam 3 bulan. Kesannya kekal.') + '</p>' + (k.belajar ? kv(t('Sedang belajar') + ': ' + t(k.belajar.nama), t('baki ' + k.belajar.baki + ' bulan')) : '') + k.sijil.map(function (z) { return z.ada ? '<div class="kjt-m"><b>✅ ' + t(z.nama) + '</b>' + kv(t('Kesan'), t(z.kesan)) + '</div>' : op('sijil:' + z.id, z.ikon, t(z.nama), t(z.kesan), no(C.SIJIL_AP + ' AP'), z.sebab); }).join('') + '</section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-kjt]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-kjt').split(':'), id = x[1];
    lapor(x[0] === 'kerja' ? M.mulaKerja(id) : x[0] === 'berhenti' ? M.berhenti() : x[0] === 'buka' ? M.buka(id) : x[0] === 'jual' ? M.jual(id) : x[0] === 'serah' || x[0] === 'ambil' ? M.serah(id, x[0] === 'serah') : M.daftar(id));
  });
  W.NusaKerjaTambahanUI = { kad: kad, kadSijil: kadSijil };
})(window);
