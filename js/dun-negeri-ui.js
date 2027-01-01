/* ==========================================================================
   Nusa Politik — js/dun-negeri-ui.js   (v17.54)
   Kad "Kerusi DUN setiap negeri" (Tindakan › Parti, Presiden sahaja). Atribut: data-dnl. Logik: js/dun-negeri.js; sempadan: js/geo.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikDunNegeri; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-dnl="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  var KELAS = { kuat: ['#1B8A4B', 'Kubu kuat', '🟢'], sengit: ['#F2B705', 'Sengit', '🟡'], sukar: ['#C4161C', 'Sukar', '🔴'] }, buka = false, neg = null, pilih = null, geo = null, muat = false;
  function pc(n) { return no((n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n) + '%'); }
  function R() { if (U().render) { U().render(); } }
  function sedia() { var G = W.MyPolitikGeo, K = W.MyPolitikKerusiParti; if (!K.dataSegera()) { K.muat().then(R); } if (geo || muat || !G) { return; } muat = true; G.muat(['dun']).then(function () { geo = (G.getFitur ? G.getFitur('dun') : null) || []; muat = false; R(); }).catch(function () { geo = []; muat = false; }); }
  function peta(l) {
    if (!geo) { return '<p class="note">' + t('Memuatkan peta…') + '</p>'; } var ada = {}, b = [1e9, 1e9, -1e9, -1e9], f; l.forEach(function (z) { ada[z.id] = z; }); f = geo.filter(function (x) { return ada[x.id]; }); if (!f.length) { return ''; }
    f.forEach(function (x) { b = [Math.min(b[0], x.bbox[0]), Math.min(b[1], x.bbox[1]), Math.max(b[2], x.bbox[2]), Math.max(b[3], x.bbox[3])]; }); var w = b[2] - b[0], h = b[3] - b[1], g = Math.max(w, h) / 260;
    f.sort(function (x, y) { return (x.id === pilih ? 1 : 0) - (y.id === pilih ? 1 : 0); });
    return '<svg class="ppn-svg" viewBox="' + [b[0] - g * 3, b[1] - g * 3, w + g * 6, h + g * 6].join(' ') + '" role="group" aria-label="Peta DUN">' + f.map(function (x) { var z = ada[x.id]; return '<path d="' + x.d + '" fill="' + KELAS[z.kelas][0] + '" stroke="' + (x.id === pilih ? '#111' : '#fff') + '" stroke-width="' + (x.id === pilih ? g * 2.6 : g * 0.7) + '" data-dnl="kerusi:' + x.id + '"><title>' + esc(z.nama) + '</title></path>'; }).join('') + '</svg>';
  }
  function satu(p, z, k) {
    var l = M.kerusi(p, z.n), C = M.CONFIG, B = C.BAHAGI, q = l.filter(function (x) { return x.id === pilih; })[0], h = '<button type="button" class="btn btn--sm btn--ghost" data-dnl="balik">← ' + t('Semua negeri') + '</button><h3 style="margin:10px 0 4px">' + (z.goyah ? '🟡' : z.kawan ? '🟢' : '🔴') + ' ' + no(z.n) + '</h3>';
    h += kv(t('Kerajaan'), no(z.g) + ' · ' + t('majoriti') + ' ' + no(z.m)) + kv(t('Kerusi parti anda'), no(z.r.anda + ' / ' + z.r.jumlah)) + '<div class="ppn-k">' + ['kuat', 'sengit', 'sukar'].map(function (c) { return '<div><i style="background:' + KELAS[c][0] + '"></i>' + t(KELAS[c][1]) + '<b>' + z.r[c] + '</b></div>'; }).join('') + '</div>' + peta(l);
    h += '<label class="ppn-l"><span>Pilih DUN</span><select data-dnl-pilih><option value="">–</option>' + l.map(function (x) { return '<option value="' + x.id + '"' + (x.id === pilih ? ' selected' : '') + '>' + KELAS[x.kelas][2] + ' ' + esc(x.kod + ' ' + x.nama) + '</option>'; }).join('') + '</select></label>';
    if (q) { h += '<div class="ppn-d"><b>📍 ' + no(q.kod + ' ' + q.nama) + '</b>' + kv(t('Penyandang'), t(q.anda ? 'Parti anda' : q.kawan ? 'Parti rakan' : 'Parti lawan')) + kv(t('Jurang undi'), pc(q.jurang)) + kv(t('Keadaan'), t(KELAS[q.kelas][1])) + (k.gab && q.parti ? kv(t('Ditandingi oleh'), no(q.parti)) : '') + '</div>'; }
    h += '<div class="kjt-m"><b>🤝 ' + t('Bantuan Presiden') + '</b>' + bar('Jentera negeri', z.jentera * 4) + Object.keys(C.BUAT).map(function (a) { var T = C.BUAT[a]; return op('buat:' + z.n + ':' + a, T.ikon, t(T.nama), t(a === 'ketua' ? 'Jentera +6 selepas 3 bulan' : 'Jentera +' + T.n), no(T.ap ? T.ap + ' AP' : 'RM ' + M.kos(p).toLocaleString('en')), M.semak(p, z.n, a)); }).join('') + '<p class="note">' + t('Jentera menambah peluang menang di negeri ini. Paling banyak tiga negeri sebulan.') + '</p></div>';
    if (k.gab) { h += '<div class="kjt-m"><b>⚖️ ' + t('Bahagi kerusi DUN') + '</b>' + Object.keys(z.r.tanding).sort(function (a, b) { return z.r.tanding[b] - z.r.tanding[a]; }).map(function (x) { return kv(no(x), no(z.r.tanding[x])); }).join('') + op('bahagi:' + z.n + ':minta', '➕', t('Minta 2 kerusi lagi'), t('Hubungan −4'), no(B.ap + ' AP'), M.semakBahagi(p, z.n, 'minta')) + op('bahagi:' + z.n + ':beri', '🎁', t('Beri 2 kerusi'), t('Hubungan +5'), '', M.semakBahagi(p, z.n, 'beri')) + op('bahagi:' + z.n + ':setuju', '✅', t('Setuju dengan pembahagian'), t('Perwakilan berubah ikut kerusi'), '', M.semakBahagi(p, z.n, 'setuju')) + '</div>'; }
    return h;
  }
  function kad(p) {
    try {
      if (!M.presiden(p)) { return ''; } var h = '<section class="card" id="kad-dun-negeri"><h2 class="card__title" style="margin:0 0 4px">🗺️ <span>Kerusi DUN setiap negeri</span></h2>', k, z;
      if (!buka) { return h + '<p class="note">' + t('Lihat kerusi DUN negeri lain, hantar bantuan dan bahagikan kerusi dengan rakan.') + '</p><button type="button" class="btn btn--gold btn--block" data-dnl="buka">' + t('Lihat semua negeri') + '</button></section>'; }
      sedia(); k = M.keadaan(p); if (!k || k.muat) { return h + '<p class="note">' + t('Memuatkan peta…') + '</p></section>'; } z = k.l.filter(function (x) { return x.n === neg; })[0]; if (z) { return h + satu(p, z, k) + '</section>'; }
      return h + k.l.map(function (x) { return op('negeri:' + x.n, x.goyah ? '🟡' : x.kawan ? '🟢' : '🔴', no(x.n), no(x.r.jumlah) + ' ' + t('kerusi') + ' · ' + t('parti anda') + ' ' + no(x.r.anda) + (x.rundingan ? ' · ⚖️ ' + t(x.rundingan) : ''), t(x.goyah ? 'Goyah' : x.kawan ? 'Kawan' : 'Lawan')); }).join('') + '<p class="note">' + t('Sabah dan Sarawak mempunyai cara sendiri. Negeri anda ada dalam Peta PRN.') + (k.gab ? ' ' + t(k.buka ? 'Rundingan kerusi dibuka.' : 'Rundingan kerusi dibuka 12 bulan sebelum PRU.') : '') + '</p><button type="button" class="btn btn--sm btn--ghost" data-dnl="tutup">' + t('Tutup') + '</button></section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-dnl]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-dnl').split(':');
    if (x[0] === 'buka') { buka = true; sedia(); R(); } else if (x[0] === 'tutup') { buka = false; R(); } else if (x[0] === 'balik') { neg = null; pilih = null; R(); } else if (x[0] === 'negeri') { neg = x[1]; pilih = null; R(); } else if (x[0] === 'kerusi') { pilih = x[1]; R(); } else if (x[0] === 'buat') { lapor(M.buat(x[1], x[2])); } else if (x[0] === 'bahagi') { lapor(M.bahagi(x[1], x[2])); }
  });
  D.addEventListener('change', function (ev) { var b = ev.target; if (b && b.hasAttribute && b.hasAttribute('data-dnl-pilih')) { pilih = b.value || null; R(); } });
  W.NusaDunNegeriUI = { kad: kad };
})(window);
