/* ==========================================================================
   Nusa Politik — js/usul-wakil-ui.js   (v16.78, maklum balas baris 316)
   Kad "Usul rakyat" dalam tab Dewan (Dewan Rakyat dan DUN). Logik: js/usul-wakil.js. Gaya butang: js/pentas-dunia-ui.js (.pd3-o).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikUsulWakil, S = W.MyPolitikSave, D = W.document, pilih = { RAKYAT: '', DUN: '' }, cara = 'sendiri'; if (!M || !S) { return; }
  var BULAN = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'], C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  function sk(s) { return '<span data-i18n-skip>' + s + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function op(a, ik, nm, nt, kn, on, mati) { return '<button type="button" class="pd3-o" data-uw="' + a + '" aria-pressed="' + !!on + '"' + (mati ? ' disabled' : '') + (on ? ' style="background:var(--pilih, #FFF1A8);color:var(--pilih-t, #111)"' : '') + '><i aria-hidden="true">' + ik + '</i><span><b>' + nm + '</b><small>' + nt + '</small></span><em>' + kn + '</em></button>'; }
  function kad(p, dewan) {
    try {
      var k = M.keadaan(p, dewan); if (!k) { return ''; } var h = '<section class="card uw-kad" data-uw-dewan="' + dewan + '"><h2 class="card__title" style="margin:0 0 4px">📢 <span>Usul rakyat</span></h2><p class="note">Setiap wakil rakyat boleh mengemukakan satu usul dalam setiap sidang.</p>';
      if (k.sebab) { h += '<p class="note">🔒 <span>' + k.sebab + '</span></p>' + (k.buka ? '' : kv('Sidang seterusnya', BULAN[k.seterusnya - 1])); }
      else {
        if (!k.usul.some(function (u) { return u.id === pilih[dewan]; })) { pilih[dewan] = k.usul[0].id; } var kini = k.usul.filter(function (u) { return u.id === pilih[dewan]; })[0], ap = C.CARA[cara].ap;
        h += k.usul.map(function (u) { return op('u:' + u.id, u.ikon, u.tajuk, '<span>Peluang lulus</span> ' + sk(u.peluang + '%'), '', u.id === pilih[dewan]); }).join('') + '<h4 class="pd-h">Cara</h4>' + op('c:sendiri', '🙋', 'Kemukakan sendiri', '<span>Peluang lulus</span> ' + sk(kini.peluang + '%'), sk('1 AP'), cara === 'sendiri') + op('c:silang', '🤝', 'Cari penyokong parti lain dahulu', '<span>Peluang lulus</span> ' + sk(kini.silang + '%'), sk('2 AP'), cara === 'silang') +
          kv('Jika lulus', 'IP ' + sk('+' + C.LULUS.ip) + ' · <span>Reputasi</span> ' + sk('+' + C.LULUS.reputasi) + ' · <span>Akar Umbi</span> ' + sk('+' + C.LULUS.akar)) + kv('Jika ditolak', 'IP ' + sk('+' + C.GAGAL.ip) + ' · <span>Akar Umbi</span> ' + sk('+' + C.GAGAL.akar)) +
          '<div class="pd3-b"><button type="button" class="btn btn--primary" data-uw="hantar"' + (k.ap < ap ? ' disabled' : '') + '>Kemukakan usul</button></div>' + (k.ap < ap ? '<p class="note">🔒 <span>AP tidak mencukupi.</span></p>' : '');
      }
      if (k.sej.length) { h += '<details class="pg-det"><summary><span>📜 Usul lepas</span></summary>' + k.sej.slice(0, 8).map(function (s) { return kv(s.tajuk, (s.lulus ? '✅ <span>Lulus</span>' : '❌ <span>Ditolak</span>') + ' ' + sk(s.bulan + '/' + s.tahun)); }).join('') + '</details>'; }
      return h + '</section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-uw]') : null, k = b && b.closest('[data-uw-dewan]'); if (!b || b.disabled || !k) { return; } var a = b.getAttribute('data-uw').split(':'), dw = k.getAttribute('data-uw-dewan'), r = null;
    if (a[0] === 'u') { pilih[dw] = a[1]; } else if (a[0] === 'c') { cara = a[1]; } else { r = M.kemuka(dw, pilih[dw], cara); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? (r.lulus ? '✅ ' : '❌ ') + r.mesej : r.ralat, r.ok ? r.lulus ? 'ok' : 'info' : 'ralat'); } }
    if (U().render) { U().render(); }
  });
  W.NusaUsulWakilUI = { kad: kad };
})(window);
