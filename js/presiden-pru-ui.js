/* ==========================================================================
   Nusa Politik — js/presiden-pru-ui.js   (v17.38)
   Kad Presiden parti: "Calon pilihan anda" dan "Had penggal ketua parti" (Tindakan › Parti), serta "Jentera pusat" semasa kempen PRU. Atribut: data-ppr.
   Logik: js/calon-pilihan.js, js/had-penggal.js, js/jentera-presiden.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var C = W.MyPolitikCalonPilihan, H = W.MyPolitikHadPenggal, J = W.MyPolitikJenteraPresiden, kw = null, bukaJ = null; if (!C || !H || !J) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-ppr="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function rm(n) { return no('RM ' + Math.round(n).toLocaleString('en')); }
  function pct(n) { return no((n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n) + '%'); }
  function tahap(n) { return n >= 50 ? 'Kubu kuat' : n >= 42 ? 'Sengit' : 'Sukar'; }
  function kotak(h) { return '<div style="border:2px solid var(--border);border-radius:12px;padding:8px 10px;margin-top:8px">' + h + '</div>'; }
  function kadHad(p) {
    try {
      var k = H.keadaan(p); if (!k) { return ''; }
      return '<section class="card" id="kad-had"><h2 class="card__title" style="margin:0 0 4px">📜 <span>Had penggal ketua parti</span></h2>' + (k.buang ? '<p class="note">' + t('Had 3 penggal sudah dibuang. Anda boleh bertanding semula tanpa had.') + '</p>' : kv(t('Penggal anda'), no(k.penggal + ' / 3')) + op('had', '🗳️', t('Usul membuang had 3 penggal'), t('Sokongan dijangka') + ' ' + no(k.sokongan + '%') + ' · ' + t('Perlu') + ' ' + no(H.CONFIG.PERLU + '%'), no(H.CONFIG.AP + ' AP'), k.sebab) + '<p class="note">' + t('Lulus: Integriti −5. Ditolak: Perwakilan −4.') + '</p>') + '</section>';
    } catch (e) { return ''; }
  }
  function orang(y) { return kotak('<b>' + no(y.nama) + '</b><p class="note" style="margin:2px 0">' + t(y.kat) + ' · ' + no(y.kerusi) + '</p>' + bar('Kesetiaan', y.setia) + op('jumpa:' + y.i, '☕', t('Jumpa'), t('Kesetiaan +' + C.CONFIG.JUMPA.setia), no(C.CONFIG.JUMPA.ap + ' AP'), y.sebab)); }
  function kadCalon(p) {
    try {
      var k = C.keadaan(p), h = ''; if (!k || (!k.buka && !k.l.length && !k.orang.length && !k.lapor.length)) { return ''; }
      if (k.lapor.length) { h += '<h3 style="margin:10px 0 4px">📣 <span>Keputusan calon anda</span></h3>' + k.lapor.map(function (z) { return kv((z.ok ? '✅ ' : '❌ ') + no(z.nama), no(z.kerusi + ' · ' + z.n + '%')); }).join(''); }
      if (k.l.length) { h += '<h3 style="margin:10px 0 4px">🪪 <span>Calon yang dihantar</span></h3>' + k.l.map(function (y) { return kotak('<b>' + no(y.o.nama) + '</b><p class="note" style="margin:2px 0">' + no(y.kerusi) + ' · ' + t('Peluang menang') + ' ' + no(y.peluang + '%') + (y.bebas ? ' · ' + t('Ada calon Bebas') : '') + '</p>' + (y.jawab.length ? '<p class="note neg">' + t(y.o.anak ? 'Ketua Bahagian marah: calon ini ahli keluarga anda.' : 'Ketua Bahagian mahukan calon tempatan.') + '</p>' + y.jawab.map(function (b) { return op('jawab:' + y.id + ':' + b.id, b.ikon, t(b.nama), t(b.nota), b.ap ? no(b.ap + ' AP') : b.rm ? rm(b.rm) : '', b.sebab); }).join('') : '')); }).join(''); }
      if (k.kerusi.length) {
        var z = k.kerusi.filter(function (x) { return x.id === kw; })[0]; h += '<h3 style="margin:10px 0 4px">📍 <span>' + (z ? 'Pilih calon' : 'Pilih kerusi') + '</span></h3>';
        if (!z) { h += k.kerusi.map(function (x) { return op('kw:' + x.id, x.kuat >= 50 ? '🟢' : x.kuat >= 42 ? '🟡' : '🔴', no(x.kerusi), t(tahap(x.kuat)) + (x.penyandang ? ' · ' + t('Penyandang mahu kekal') : ''), no(x.kuat + '%'), k.semak); }).join(''); }
        else { h += kv(no(z.kerusi), t(tahap(z.kuat)) + ' ' + no(z.kuat + '%')) + k.calon.map(function (c) { return op('letak:' + z.id + ':' + c.id, c.anak ? '👪' : '🧑‍💼', no(c.nama), t(c.anak ? 'Anak anda' : c.kat) + ' · ' + t('Kecekapan') + ' ' + no(c.cekap) + ' · ' + t('Kesetiaan') + ' ' + no(c.setia), t('Perwakilan ' + (c.anak ? '−4' : '−2')), k.semak); }).join('') + op('kw:', '↩️', t('Kerusi lain'), t('Kembali ke senarai'), ''); }
      }
      if (k.orang.length) { h += '<h3 style="margin:10px 0 4px">🤝 <span>Orang anda</span></h3><p class="note">' + t('Kesetiaan 60 ke atas: Ahli Parlimen ini menyokong anda dalam usul tidak percaya. Bawah 40: menyokong pencabar.') + '</p>' + k.orang.map(orang).join(''); }
      return '<section class="card" id="kad-calon-pilihan"><h2 class="card__title" style="margin:0 0 4px">🪪 <span>Calon pilihan anda</span></h2>' + (k.buka ? '<p class="note">' + t('Letakkan anak atau orang kepercayaan anda. Paling banyak 3 kerusi, 1 AP setiap satu.') + '</p>' : '') + h + '<p class="note">' + t('Kerusi dipilih daripada negeri anda. Semua peratus ialah simulasi.') + '</p></section>';
    } catch (e) { return ''; }
  }
  /** Panel dalam kempen PRU (js/pru-ui.js) dan keputusan selepas PRU. */
  function jentera(p) {
    try {
      var k = J.keadaan(p); if (!k) { return ''; }
      return '<section class="card" id="kad-jentera-pusat"><h2 class="card__title" style="margin:0 0 4px">🚐 <span>Jentera pusat</span></h2>' + kv(t('Pasukan tersedia'), no(k.baki + ' / ' + J.CONFIG.PASUKAN)) + '<p class="note">' + t('Anda Presiden. Bantu kerusi sukar. Setiap pasukan yang keluar menjejaskan kerusi anda sendiri: jentera −6, undi −0.5%.') + '</p>' + k.l.map(function (z) {
        var bk = bukaJ === z.i, h = op('kj:' + z.i, z.kini > 0 ? '🟢' : z.kini > -2 ? '🟡' : '🔴', no(z.kerusi), t('Jurang undi') + ' ' + pct(z.kini) + (z.tambah ? ' · ' + t('bantuan anda') + ' ' + pct(z.tambah) : ''), bk ? '▲' : '▼'); return h + (bk ? kotak(z.buat.map(function (b) { return op('j:' + z.i + ':' + b.id, b.ikon, t(b.nama), t('Undi') + ' ' + pct(b.undi) + (b.id === 'dana' ? ' · ' + t('Daripada Dana parti') : ''), b.sudah ? '✓' : b.ap ? no(b.ap + ' AP') : b.rm ? rm(b.rm) : '', b.sebab); }).join('')) : '');
      }).join('') + '<p class="note">' + t('Setiap kerusi yang berjaya diselamatkan ditambah kepada jumlah kerusi parti.') + '</p></section>';
    } catch (e) { return ''; }
  }
  function kadLapor(p) { try { var l = J.laporan(p); if (!l.length) { return ''; } return '<section class="card" id="kad-jentera-lapor"><h2 class="card__title" style="margin:0 0 4px">🚐 <span>Kerusi yang anda bantu</span></h2>' + l.map(function (z) { return kv((z.ok ? '✅ ' : '❌ ') + no(z.kerusi), pct(z.n)); }).join('') + '</section>'; } catch (e) { return ''; } }
  function kad(p) { return kadCalon(p) + kadLapor(p) + kadHad(p); }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-ppr]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-ppr').split(':'), r;
    if (x[0] === 'kw') { kw = x[1] || null; if (U().render) { U().render(); } return; } if (x[0] === 'kj') { bukaJ = bukaJ === Number(x[1]) ? null : Number(x[1]); if (U().render) { U().render(); } return; }
    r = x[0] === 'had' ? H.usul() : x[0] === 'letak' ? C.letak(x[1], x[2]) : x[0] === 'jawab' ? C.jawab(x[1], x[2]) : x[0] === 'jumpa' ? C.jumpa(Number(x[1])) : J.buat(x[1], x[2]); if (r.ok && x[0] === 'letak') { kw = null; } lapor(r);
  });
  W.NusaPresidenPRUUI = { kad: kad, jentera: jentera };
})(window);
