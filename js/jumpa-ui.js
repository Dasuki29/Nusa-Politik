/* ==========================================================================
   Nusa Politik — js/jumpa-ui.js   (v17.30, baris 220 dan 224)
   Kad "Jumpa Presiden" (ahli digantung) dan "Pinda perlembagaan parti" (Presiden parti sendiri). Atribut: data-jmp.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, J = W.MyPolitikJumpaPresiden, P = W.MyPolitikPindaPerlembagaan, S = W.MyPolitikSave; if (!D || !J || !P || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-jmp="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + (sebab ? '<span>' + esc(sebab) + '</span>' : nota) + '</small></span><em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em></button>'; }
  function ikutTanda(n) { return n ? '<span>Integriti ' + (n > 0 ? '+' : '−') + Math.abs(n) + '</span>' : ''; }
  function kadJumpa(p) {
    try {
      var k = J.keadaan(p); if (!k) { return ''; } var h = '<section class="card" id="kad-jumpa"><h2 class="card__title" style="margin:0 0 4px">🚪 <span>Jumpa Presiden parti</span></h2>' + kv('Baki tempoh gantung', '<span>' + k.baki + ' bulan</span>') + (k.presiden ? kv('Presiden', no(k.presiden)) : '') + kv('Hubungan dengan Presiden', no(k.hub + ' / 100'));
      if (k.berat) { return h + '<p class="note">🔒 <span>Gantung kerana rasuah tidak boleh dipendekkan.</span></p></section>'; }
      return h + '<p class="note"><span>Sekali setiap ' + J.CONFIG.JEDA + ' bulan, ' + J.CONFIG.AP + ' AP.</span> <span>Jawatan yang sudah dilucutkan tidak dipulangkan.</span></p>' + k.cara.map(function (c) { return op('jumpa:' + c.id, c.ikon, c.nama, '<span>' + c.nota + '</span>', no(c.peluang + '%'), c.sebab); }).join('') + '</section>';
    } catch (e) { return ''; }
  }
  /** Bahagian dalam kad parti sendiri. */
  function pinda(p) {
    try {
      var k = P.keadaan(p), C = P.CONFIG; if (!k) { return ''; } var h = '<h3>📜 <span>Pinda perlembagaan parti</span></h3>' + kv('Had penggal Presiden', k.had ? '<span>3 penggal</span>' : '<span>Tiada had</span>');
      if (k.janji) { h += op('janji', '🤝', 'Tunaikan janji jawatan kepada Naib', '<span>Baki ' + k.janji + ' bulan</span>', no(C.JANJI.ap + ' AP'), k.semakJanji); }
      if (!k.usul) { return h + '<p class="note">Usul perlu sokongan 67% perwakilan, kemudian pengesahan ROS.</p>' + k.pilihan.map(function (u) { return op('usul:' + u.id, u.ikon, u.nama, '<span>' + u.nota + '</span>' + (u.integriti ? ' · ' + ikutTanda(u.integriti) : ''), no(C.AP + ' AP'), u.sebab); }).join(''); }
      var u = k.usul; h += kv('Usul', u.U.ikon + ' <span>' + u.U.nama + '</span>');
      if (u.fasa === 'ros') { return h + kv('Undian perhimpunan', no(u.undi + '%')) + kv('Pengesahan ROS', '<span>' + u.baki + ' bulan lagi</span>'); }
      return h + '<div class="loy__row"><div class="loy__label"><span>Perwakilan menyokong</span><b data-i18n-skip>' + u.sok + '% / ' + C.PERLU + '%</b></div><div class="progress progress--sm" role="progressbar" aria-label="Perwakilan menyokong" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + u.sok + '"><div class="progress__bar" style="width:' + u.sok + '%"></div></div></div>' + kv('Undian dalam', '<span>' + u.baki + ' bulan</span>') +
        Object.keys(C.BUAT).map(function (z) { var B = C.BUAT[z]; return op('buat:' + z, B.ikon, B.nama, no('+' + B.naik + '%') + (B.reputasi ? ' · <span>Reputasi +' + B.reputasi + '</span>' : '') + (z === 'janji' ? ' · <span>mesti ditunaikan dalam 12 bulan</span>' : ''), no(B.ap + ' AP'), u.semak[z]); }).join('') + '<p class="note">Jika ditolak: Perwakilan −4 dan anda lebih mudah dicabar selama 12 bulan.</p>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-jmp]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-jmp').split(':'), r;
    if (a[0] === 'usul' && U().modal && !(await U().modal({ tajuk: '📜 ' + P.CONFIG.USUL[a[1]].nama + '?', isi: '<p>Usul yang sudah dibentang tidak boleh ditarik balik.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Bentang usul', nilai: true, kelas: 'btn--gold' }] }))) { return; }
    r = a[0] === 'jumpa' ? J.jumpa(a[1]) : a[0] === 'usul' ? P.usul(a[1]) : a[0] === 'buat' ? P.buat(a[1]) : a[0] === 'janji' ? P.tunaiJanji() : null; if (!r) { return; }
    if (a[0] === 'jumpa' && r.ok) { if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().render) { U().render(); } if (U().modal) { await U().modal({ tajuk: r.jaya ? '✅ Presiden bersetuju' : '❌ Presiden menolak', isi: '<p>' + esc(r.mesej) + '</p>' + kv('Hubungan dengan Presiden', no(r.hub + ' / 100')), butang: [{ label: 'Tutup', nilai: null }] }); } return; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaJumpaUI = { kad: kadJumpa, pinda: pinda };
})(window);
