/* ==========================================================================
   Nusa Politik — js/peringkat-ui.js   (v17.63)
   Kad "Baharu untuk anda", senarai "Dibuka kemudian" dan penapis tab untuk js/peringkat.js. Atribut: data-pkt.
   Ujian automatik melihat semua bahagian kecuali __UJI_SUSUN__ ditetapkan (sama seperti js/susun.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikPeringkat, S = W.MyPolitikSave; if (!D || !M || !S) { return; }
  var no = W.NusaAsas.tetap;
  function U() { return W.NusaUI || {}; }
  function auto() { return !!(W.navigator && W.navigator.webdriver) && !W.__UJI_SUSUN__; }
  function latihan() { var L = W.MyPolitikLatihan; return !!(L && L.aktif && L.aktif()); }
  function k(p) { return auto() || latihan() ? null : M.keadaan(p); }
  function segera(p, g) { try { return W.NusaPapan.tugas(p).some(function (z) { return z.aras === 0 && (g.tab.indexOf(z.tab) >= 0 || (z.tab === 'tindakan' && g.tn.indexOf(z.sub) >= 0) || (z.tab === 'profil' && g.pf.indexOf(z.sub) >= 0)); }); } catch (e) { return false; } }
  /** Adakah tempat ini disembunyikan sekarang? Keputusan segera membuka tempatnya. */
  function terkunci(p, jenis, id) { if (!p || !p.mulaan || auto() || latihan()) { return false; } var g = M.kunci(p, jenis, id); return !!g && !segera(p, g); }
  /** Pemain dibawa terus ke tempat yang terkunci (butang atau pautan): buka kumpulannya. */
  function masuk(jenis, id) { var p = S.intip ? S.intip() : S.loadPlayer(); if (!p || !p.mulaan || auto() || latihan()) { return; } var g = M.kunci(p, jenis, id); if (g && !segera(p, g)) { M.buka(g.id); } }
  function btn(a, l, c) { return '<button type="button" class="btn btn--sm ' + (c || '') + '" data-pkt="' + a + '">' + l + '</button>'; }
  function teks(p, g) {
    if (g.id !== 'pemilihan') { return '<span>' + g.teks + '</span>'; } var m = M.maklumatPemilihan(p), h = m.tahunIni ? '<span>Tahun ini tahun pemilihan.</span> ' : '<span>' + g.teks + '</span> ';
    if (m.tahunIni && m.bulan) { h += '<span>Undian pertama: bulan</span> ' + no(m.bulan) + '. '; } return h + (m.ip ? '<span>IP diperlukan untuk bertanding:</span> ' + no(m.ip) + '.' : '');
  }
  /** Kad di atas tab Tindakan. */
  function kad(p) {
    try {
      if (!p || !p.mulaan || auto() || latihan()) { return ''; }
      if (M.baruSiap(p)) { return '<section class="card pkt" id="kad-peringkat"><h2 class="card__title">🎉 <span>Semua sudah dibuka</span></h2><p>' + ((p.jawatanList || []).length ? '<span>Anda kini memegang jawatan.</span> ' : '') + '<span>Semua bahagian permainan kini tersedia.</span></p>' + btn('siap', 'Tutup') + '</section>'; }
      var x = k(p), g = x && x.baharu; if (!g) { return ''; }
      return '<section class="card pkt" id="kad-peringkat"><p class="pkt-a">✨ <span>Baharu untuk anda</span></p><h2 class="card__title">' + g.ikon + ' <span>' + g.nama + '</span></h2><p>' + teks(p, g) + '</p><div class="pkt-b">' + btn('lihat:' + g.id, 'Lihat', 'btn--gold') + btn('nanti:' + g.id, 'Nanti') + '</div></section>';
    } catch (e) { return ''; }
  }
  /** Senarai perkara yang akan dibuka. */
  function senarai(p) {
    try {
      var x = k(p); if (!x || !x.kunci.length) { return ''; }
      return '<div class="pkt-k" id="pkt-senarai"><ul>' + x.kunci.slice().sort(function (a, b) { return (a.g.id === 'lain') - (b.g.id === 'lain') || a.bulan - b.bulan; }).map(function (z) { return '<li><span aria-hidden="true">🔒</span><span><b>' + z.g.nama + '</b><small>' + (z.g.id === 'lain' ? '<span>Selepas jawatan pertama atau setahun bermain</span>' : '<span>Dibuka pada bulan</span> ' + no(z.bulan)) + '</small></span></li>'; }).join('') + '</ul>' + btn('semua', 'Tunjuk semua sekarang') + '</div>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pkt]') : null; if (!b) { return; } var a = b.getAttribute('data-pkt').split(':'), N = U(), g;
    if (a[0] === 'semua') { M.semua(); } else if (a[0] === 'siap') { M.tutupSiap(); } else { M.lihat(a[1]); }
    if (a[0] === 'lihat') { g = M.KUMPULAN.filter(function (z) { return z.id === a[1]; })[0]; var t = (g.ke || '').split(':'); if (t[1] && N.subProfil) { N.gotoTab(t[0]); N.subProfil(t[1], true); } else { N.gotoTab(t[0]); } W.scrollTo(0, 0); return; }
    if (N.render) { N.render(); }
  });
  var st = D.createElement('style'); st.textContent = '.pkt{background:color-mix(in srgb,#1E8E4E 10%,var(--bg-elev-1))!important}.pkt .card__title{margin:0 0 4px}.pkt p{margin:0 0 10px}.pkt .pkt-a{margin:0 0 2px;font-size:.84rem;font-weight:800}.pkt-b{display:flex;gap:8px;flex-wrap:wrap}' +
    '.pkt-k{margin:12px 0;text-align:center}.pkt-k ul{list-style:none;margin:0 0 10px;padding:2px 13px;border:2px dashed color-mix(in srgb,var(--border) 45%,transparent);border-radius:12px;text-align:left}.pkt-k li{display:flex;gap:11px;align-items:center;min-height:50px;padding:6px 0;border-top:1px solid color-mix(in srgb,var(--border) 20%,transparent)}.pkt-k li:first-child{border-top:0}.pkt-k li b{display:block;font-size:.92rem}.pkt-k li small{display:block;font-size:.8rem;color:var(--text-muted)}';
  D.head.appendChild(st);
  W.NusaPeringkatUI = { kad: kad, senarai: senarai, terkunci: terkunci, masuk: masuk };
})(window);
