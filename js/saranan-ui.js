/* ==========================================================================
   Nusa Politik — js/saranan-ui.js   (v17.57)
   Kad "Saranan Presiden" (tab Pemilihan) dan "Lantikan GLC" (Tindakan › Kerajaan). Atribut: data-srn. Logik: js/saranan.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikSaranan; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-srn="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  var pilih = null, buka = null;
  function kadSaran(p) {
    try {
      var k = M.keadaan(p), s = k && k.saran, h; if (!s || (!s.buka && !s.l.length && !s.lapor.length)) { return ''; } h = '<section class="card" id="kad-saranan"><h2 class="card__title" style="margin:0 0 4px">👑 <span>Saranan Presiden</span></h2>';
      if (s.l.length) { h += s.l.map(function (y) { return kv((y.anak ? '👪 ' : '🤝 ') + no(y.nama), t(y.jaw)); }).join('') + '<p class="note">' + t('Keputusan sebulan selepas pengundian Pusat.') + '</p>'; }
      if (s.buka) {
        h += '<p class="note">' + t('Sokong paling banyak tiga nama. Undi calon +6%.') + '</p>'; var c = s.calon.filter(function (x) { return x.id === pilih; })[0];
        h += c ? '<div class="kjt-m"><b>' + no(c.nama) + '</b>' + s.jawatan.filter(function (z) { return M.padan(c, z.kod); }).map(function (z) { return op('saran:' + c.id + ':' + z.kod, '🗳️', t(z.jawatan), t('Jangkaan undi') + ' ' + no(M.undi(c, z.kod) + '%'), no(M.CONFIG.AP + ' AP'), M.semak(p, c.id, z.kod)); }).join('') + '<button type="button" class="btn btn--sm btn--ghost" data-srn="pilih:">' + t('Kembali') + '</button></div>'
          : s.calon.map(function (x) { return op('pilih:' + x.id, x.anak ? '👪' : '🤝', no(x.nama), t(x.anak ? 'Ahli keluarga: Perwakilan −4' : 'Orang kepercayaan: Perwakilan −1') + ' · ' + t('Cekap') + ' ' + no(x.cekap), ''); }).join('');
      }
      if (!s.l.length && s.lapor.length) { h += '<h3 style="margin:10px 0 4px">' + t('Keputusan terakhir') + '</h3>' + s.lapor.map(function (y) { return kv((y.ok ? '🎉 ' : '❌ ') + no(y.nama), no(y.n + '%')); }).join(''); } return h + '</section>';
    } catch (e) { return ''; }
  }
  function kadGLC(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG; if (!k || !k.glc) { return ''; }
      return '<section class="card" id="kad-lembaga-glc"><h2 class="card__title" style="margin:0 0 4px">🏢 <span>Syarikat kementerian</span></h2><p class="note">' + t('Lantik ahli lembaga. Semua syarikat ialah rekaan.') + '</p>' + k.glc.map(function (z) {
        var h = op('buka:' + z.id, z.ikon, no(z.nama), t(z.kosong ? z.kosong + ' kerusi kosong' : 'Penuh') + ' · ' + t('Prestasi') + ' ' + no(z.pres), z.n.map(function (q) { return q ? C.KAT[q].ikon : '⚪'; }).join('')); if (buka !== z.id) { return h; }
        return h + '<div class="kjt-m">' + (z.kosong ? Object.keys(C.KAT).map(function (q) { var K = C.KAT[q]; return op('lantik:' + z.id + ':' + q, K.ikon, t(K.nama), t({ pro: 'Prestasi +6', parti: 'Akar Umbi +3, Risiko SPRM +3', rakan: 'Hubungan +4, Risiko SPRM +2', keluarga: 'Keharmonian +5, Risiko SPRM +12' }[q]), no(C.AP + ' AP'), M.semakLantik(p, z.id, q)); }).join('') : '') + op('ganti:' + z.id, '🔁', t('Ganti ahli lembaga'), t('Hanya jika prestasi bawah 45'), no(C.GANTI + ' AP'), M.semakGanti(p, z.id)) + '</div>';
      }).join('') + '<p class="note">' + t('Laporan setiap 6 bulan: prestasi purata 60 ke atas KPI +2, bawah 45 KPI −2.') + '</p></section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-srn]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-srn').split(':'); if (x[0] === 'pilih') { pilih = x[1] || null; U().render(); } else if (x[0] === 'buka') { buka = buka === x[1] ? null : x[1]; U().render(); } else if (x[0] === 'saran') { pilih = null; lapor(M.saran(x[1], x[2])); } else if (x[0] === 'lantik') { lapor(M.lantik(x[1], x[2])); } else { lapor(M.ganti(x[1])); } });
  W.NusaSarananUI = { kadSaran: kadSaran, kadGLC: kadGLC };
})(window);
