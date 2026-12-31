/* ==========================================================================
   Nusa Politik — js/ciri-pemimpin-ui.js   (v17.07)
   Kad kereta rasmi, dasar ditentang (U-turn) dan payung terjun. Logik: js/ciri-pemimpin.js. Gaya .pd3-o / .pd3-m dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikCiriPemimpin, S = W.MyPolitikSave, D = W.document, buka = {}; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function rm(n) { return 'RM ' + n.toLocaleString('en'); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pd3-o" data-crp="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota.concat(sebab ? [t(sebab)] : []).join(' · ') + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function meter(l, n) { return '<div class="pd3-m"><span>' + t(l) + '<b data-i18n-skip>' + n + '%</b></span><i><i style="width:' + n + '%"></i></i></div>'; }
  function kotak(id, tajuk, isi, on) { return '<details class="card jr-kad crp-kad" data-crp-k="' + id + '"' + (on || buka[id] ? ' open' : '') + '><summary class="card__title">' + tajuk + '</summary>' + isi + '</details>'; }
  function kesanKereta(k) { return k.pop ? 'Populariti ' + (k.pop > 0 ? '+' : '−') + Math.abs(k.pop) : k.belia ? 'Belia +' + k.belia : 'Akar Umbi +' + k.akarUmbi; }
  function kereta(p) {
    if (!M.layakKereta(p)) { return ''; } var x = M.kereta(p), h;
    if (!x) { h = '<p class="note">Pilih sekali untuk penggal ini. Semua jenama ialah rekaan.</p>' + Object.keys(M.KERETA).map(function (a) { var k = M.KERETA[a]; return op('kereta:' + a, k.ikon, k.nama, [t(k.ket), sk(rm(k.kos)) + ' <span>sebulan</span>'], t(kesanKereta(k))); }).join(''); return kotak('kereta', '🚗 <span>Kereta rasmi</span>', h, true); }
    var K = M.KERETA[x.id]; h = kv('Kereta', K.ikon + ' ' + t(K.nama)) + kv('Kos sebulan', sk(rm(K.kos))) + meter('Ketahanan', Math.round(x.tahan));
    if (x.acara) { h = '<div class="banner banner--warn" role="alert"><strong>🔧 <span>Kereta rasmi rosak di lebuh raya</span></strong><span>Orang ramai merakam anda menunggu di tepi jalan.</span></div>' + Object.keys(M.CK.PILIH).filter(function (a) { return a !== 'import' || x.id !== 'mewah'; }).map(function (a) { var c = M.CK.PILIH[a]; return op('rosak:' + a, c.ikon, c.nama, [t(c.kesan)], c.myr ? sk(rm(c.myr)) : '', c.myr && S.cukupDana && !S.cukupDana(p, c.myr) ? 'Dana tidak mencukupi.' : ''); }).join('') + h; }
    return kotak('kereta', '🚗 <span>Kereta rasmi</span>', h, !!x.acara);
  }
  function dasar(p) {
    var u = M.keadaan(p).uturn; if (!u || (!u.dasar && !u.n) || (u.dasar && u.dasar.fasa === 'akan' && !u.n)) { return ''; } var d = u.dasar, h = '', C = M.CU;
    if (d && d.fasa === 'tentang') { h = '<h3>📉 ' + t(d.nama) + '</h3>' + meter('Sokongan rakyat', d.sokong) + kv('Kesan sebulan', t('Populariti −2'), 1) + op('dasar:terus', '💪', 'Teruskan', [t('Tiga bulan lagi, kemudian Integriti +2')]) + op('dasar:pinda', '✏️', 'Pinda sebahagian', [t('Populariti +3'), t('Dikira satu U-turn')], '<span data-i18n-skip>1 AP</span>', (Number(p.ap) || 0) < C.PINDA.ap ? 'AP tidak mencukupi.' : '') + op('dasar:tarik', '↩️', 'Tarik balik sepenuhnya', [t('Populariti +7'), t('Dikira satu U-turn')]); }
    else if (d && d.fasa === 'terus') { h = '<h3>💪 ' + t(d.nama) + '</h3><p class="note">Anda mempertahankan dasar ini. Populariti −2 sebulan sehingga hasilnya kelihatan.</p>'; }
    if (u.n) { h += meter('Imej tidak konsisten', Math.min(100, u.n * 20)) + kv('U-turn penggal ini', sk(u.n)) + '<p class="note">' + t(u.n >= 3 ? 'Kesan dasar baharu −40%. Setiap U-turn lagi: Reputasi −2.' : u.n === 2 ? 'Kesan dasar baharu −20%.' : 'U-turn kedua melemahkan dasar baharu.') + '</p>'; }
    return kotak('dasar', '🔄 <span>Dasar ditentang</span>', h, !!(d && d.fasa === 'tentang'));
  }
  function kadKerajaan(p) { try { return dasar(p) + kereta(p); } catch (e) { return ''; } }
  function perlu(p) { try { var x = M.kereta(p), u = M.keadaan(p).uturn; return !!((x && x.acara) || (u && u.dasar && u.dasar.fasa === 'tentang')); } catch (e) { return false; } }
  function kadParti(p) {
    try {
      var k = M.keadaan(p).payung, x = k.x, h; if (/Hanya Presiden/.test(k.sebab)) { return ''; } if (k.sebab && !x) { return ''; }
      if (!k.sebab) { h = '<h3>' + sk(k.kw) + '</h3><p class="note">Kerusi ini sukar dimenangi. Siapa calon anda?</p>' + Object.keys(M.CALON).map(function (a) { var c = M.CALON[a]; return op('calon:' + a, c.ikon, c.nama, c.ket.split(', ').map(t).concat(c.protes ? [t('Mungkin diprotes')] : []), '<span>Undi</span> ' + sk(c.undi + '%'), (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''); }).join(''); return kotak('payung', '🪂 <span>Calon kerusi sukar</span>', h, false); }
      if (x.fasa === 'selesai') { return kotak('payung', '🪂 <span>Calon kerusi sukar</span>', kv(sk(x.kw), x.menang ? '✅ <span>Menang</span>' : '❌ <span>Kalah</span>', !x.menang) + '<p class="note">' + t(k.sebab) + '</p>', false); }
      h = '<h3>' + sk(x.kw) + '</h3>' + kv('Calon', M.CALON[x.calon].ikon + ' ' + t(M.CALON[x.calon].nama)) + meter('Jentera tempatan', x.jentera) + meter('Peluang menang', k.peluang);
      if (x.fasa === 'reaksi') { h = '<div class="banner banner--warn" role="alert"><strong>😠 <span>Cawangan enggan bekerja</span></strong><span>Mereka mahu calon tempatan.</span></div>' + h + Object.keys(M.REAKSI).map(function (a) { var c = M.REAKSI[a]; return op('protes:' + a, c.ikon, c.nama, c.kesan.split(', ').map(t), c.ap ? sk(c.ap + ' AP') : '', c.ap && (Number(p.ap) || 0) < c.ap ? 'AP tidak mencukupi.' : ''); }).join(''); } else { h += '<p class="note">Keputusan diketahui selepas PRU.</p>'; }
      return kotak('payung', '🪂 <span>Calon kerusi sukar</span>', h, x.fasa === 'reaksi');
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-crp]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-crp').split(':'), F = { kereta: M.pilihKereta, rosak: M.jawabRosak, calon: M.hantarCalon, protes: M.jawabProtes, dasar: M.jawabDasar }[a[0]], r = F(a[1]), k = b.closest('[data-crp-k]'); if (k) { buka[k.getAttribute('data-crp-k')] = true; }
    if (a[0] === 'calon' && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.protes ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); }
  });
  D.addEventListener('toggle', function (ev) { var e = ev.target; if (e && e.getAttribute && e.getAttribute('data-crp-k') && e.isConnected) { buka[e.getAttribute('data-crp-k')] = e.open; } }, true);
  W.NusaCiriPemimpinUI = { kadKerajaan: kadKerajaan, kadParti: kadParti, perlu: perlu };
})(window);
