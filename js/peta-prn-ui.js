/* ==========================================================================
   Nusa Politik — js/peta-prn-ui.js   (v17.48)
   Kad "Peta PRN" (Tindakan › Kawasan) dan kad "Pembangkang di DUN" (tab DUN). Atribut: data-ppn. Logik: js/peta-prn.js; sempadan: js/geo.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikPetaPRN; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-ppn="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  var KELAS = { kuat: ['#1B8A4B', 'Kubu kuat', '🟢'], sengit: ['#F2B705', 'Sengit', '🟡'], sukar: ['#C4161C', 'Sukar', '🔴'] }, buka = false, pilih = null, muat = false, geo = null;
  function pc(n) { return no((n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n) + '%'); }
  function sedia() { var G = W.MyPolitikGeo; if (geo || muat || !G) { return; } muat = true; G.muat(['dun']).then(function () { geo = G.getFitur ? G.getFitur('dun') : null; if (!geo) { geo = []; } muat = false; if (U().render) { U().render(); } }).catch(function () { muat = false; geo = []; if (U().render) { U().render(); } }); }
  function peta(k) {
    if (!geo) { return '<p class="note">' + t('Memuatkan peta…') + '</p>'; } var ada = {}, b = [1e9, 1e9, -1e9, -1e9], f; k.l.forEach(function (z) { ada[z.id] = z; }); f = geo.filter(function (x) { return ada[x.id]; }); if (!f.length) { return ''; }
    f.forEach(function (x) { b = [Math.min(b[0], x.bbox[0]), Math.min(b[1], x.bbox[1]), Math.max(b[2], x.bbox[2]), Math.max(b[3], x.bbox[3])]; }); var w = b[2] - b[0], h = b[3] - b[1], g = Math.max(w, h) / 260;
    f.sort(function (x, y) { return (x.id === pilih ? 1 : 0) - (y.id === pilih ? 1 : 0); });
    return '<svg class="ppn-svg" viewBox="' + [b[0] - g * 3, b[1] - g * 3, w + g * 6, h + g * 6].join(' ') + '" role="group" aria-label="Peta DUN">' + f.map(function (x) { var z = ada[x.id]; return '<path d="' + x.d + '" fill="' + KELAS[z.kelas][0] + '" stroke="' + (x.id === pilih ? '#111' : '#fff') + '" stroke-width="' + (x.id === pilih ? g * 2.6 : g * 0.7) + '" data-ppn="pilih:' + x.id + '"><title>' + esc(z.nama) + '</title></path>'; }).join('') + '</svg>';
  }
  function kad(p) {
    try {
      if (!M.terlibat(p)) { return ''; } var h = '<section class="card" id="kad-peta-prn"><h2 class="card__title" style="margin:0 0 4px">🗺️ <span>Peta PRN</span></h2>';
      if (!buka) { return h + '<p class="note">' + t('Bina undi di setiap DUN sebelum pilihan raya negeri akan datang.') + '</p><button type="button" class="btn btn--gold btn--block" data-ppn="buka">' + t('Buka peta') + '</button></section>'; }
      var k = M.keadaan(p), C = M.CONFIG; if (!k) { return h + '<p class="note">' + t('Memuatkan peta…') + '</p></section>'; } sedia(); var z = k.l.filter(function (x) { return x.id === pilih; })[0] || null;
      h += '<p class="note">' + no(k.l.length + ' DUN ' + k.negeri) + '</p><div class="ppn-k">' + ['kuat', 'sengit', 'sukar'].map(function (c) { return '<div><i style="background:' + KELAS[c][0] + '"></i>' + t(KELAS[c][1]) + '<b>' + k.kira[c] + '</b></div>'; }).join('') + '</div>' + peta(k);
      h += '<label class="ppn-l"><span>Pilih DUN</span><select data-ppn-pilih>' + '<option value="">–</option>' + k.l.map(function (x) { return '<option value="' + x.id + '"' + (x.id === pilih ? ' selected' : '') + '>' + KELAS[x.kelas][2] + ' ' + esc(x.kod + ' ' + x.nama) + '</option>'; }).join('') + '</select></label>';
      if (z) {
        h += '<div class="ppn-d"><b>📍 ' + no(z.kod + ' ' + z.nama) + '</b>' + kv(t('Jurang undi'), pc(z.kini)) + (z.undi ? kv(t('Undi yang dibina'), pc(z.undi)) : '') + kv(t('Keadaan'), t(KELAS[z.kelas][1])) + Object.keys(C.TINDAK).map(function (a) { var T = C.TINDAK[a]; return op('buat:' + z.id + ':' + a, T.ikon, t(T.nama), t('Undi +' + T.undi + '%'), no(T.ap + ' AP'), M.semak(p, z.id, a)); }).join('') + '</div>';
      } else { h += '<p class="note">' + t('Ketik satu DUN untuk bertindak.') + '</p>'; }
      return h + kv(t('Jangkaan kerusi tambahan'), no('+' + k.bonus)) + '<p class="note">' + t('Undi yang dibina susut 0.5% sebulan. Kerja paling berkesan dalam setahun sebelum pilihan raya.') + '</p><button type="button" class="btn btn--sm btn--ghost" data-ppn="tutup">' + t('Tutup peta') + '</button></section>';
    } catch (e) { return ''; }
  }
  /** Tab DUN: tindakan ADUN pembangkang. */
  function kadLawan(p) {
    try {
      var g = M.pembangkang(p); if (!g) { return ''; } var k = M.keadaan(p), pg = k ? k.pg : M.CONFIG.MULA, L = M.CONFIG.LAWAN;
      return '<section class="card" id="kad-lawan-dun"><h2 class="card__title" style="margin:0 0 4px">✊ <span>Pembangkang di DUN</span></h2>' + bar('Pengaruh negeri', pg) + kv(t('Kesan di DUN sengit'), pc(Math.round(pg) / 10)) + Object.keys(L).map(function (a) { var T = L[a]; return op('lawan:' + a, T.ikon, t(T.nama), t('Pengaruh +' + T.pg) + (T.akar ? ' · ' + t('Akar Umbi +3, Atas Pagar −2') : ''), no(T.ap + ' AP'), M.semakLawan(p, a)); }).join('') + '<p class="note">' + t('Setiap tindakan sekali dalam setiap sidang. Pengaruh susut 1 sebulan jika tiada tindakan.') + '</p></section>';
    } catch (e) { return ''; }
  }
  function R() { if (U().render) { U().render(); } }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-ppn]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-ppn').split(':');
    if (x[0] === 'buka') { buka = true; sedia(); R(); } else if (x[0] === 'tutup') { buka = false; R(); } else if (x[0] === 'pilih') { pilih = x[1]; R(); } else if (x[0] === 'buat') { lapor(M.buat(x[1], x[2])); } else { lapor(M.lawan(x[1])); }
  });
  D.addEventListener('change', function (ev) { var b = ev.target; if (b && b.hasAttribute && b.hasAttribute('data-ppn-pilih')) { pilih = b.value || null; R(); } });
  W.NusaPetaPRNUI = { kad: kad, kadLawan: kadLawan };
})(window);
