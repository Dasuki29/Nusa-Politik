/* ==========================================================================
   Nusa Politik — js/pejabat-menteri-ui.js   (v17.09)
   Kad "Gaji dan pejabat anda" dalam Tindakan › Kerajaan. Logik: js/pejabat-menteri.js. Gaya .pd3-o / .pd3-m dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPejabatMenteri, S = W.MyPolitikSave, D = W.document, buka = {}; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function rm(n) { return (n < 0 ? '−' : '') + 'RM ' + Math.abs(n).toLocaleString('en'); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab, on) { return '<button type="button" class="pd3-o' + (on ? ' is-on' : '') + '" data-pjm="' + a + '"' + (on ? ' aria-pressed="true" style="background:var(--pilih,#FFF1A8);color:var(--pilih-t,#111)"' : '') + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota.concat(sebab ? [t(sebab)] : []).join(' · ') + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function meter(l, n) { return '<div class="pd3-m"><span>' + t(l) + '<b data-i18n-skip>' + n + '%</b></span><i><i style="width:' + n + '%"></i></i></div>'; }
  function bhg(id, tajuk, isi, on) { return '<details class="pg-det" data-pjm-k="' + id + '"' + (on || buka[id] ? ' open' : '') + '><summary><span>' + tajuk + '</span></summary>' + isi + '</details>'; }
  function mesyuarat(x) { var q = M.ISU[x.isu.k] || M.ISU[0], b = M.BADAN[x.isu.id]; return '<div class="banner banner--warn" role="alert"><strong>📋 ' + t(b.nama) + '</strong>' + t(q.t) + '</div>' + ['a', 'b', 'c'].map(function (k) { return op('mesyuarat:' + k, M.PILIH[k].ikon, t(q[k]), M.PILIH[k].ket.map(t)); }).join(''); }
  function konflik(p, x) { return '<div class="banner banner--warn" role="alert"><strong>⚠️ <span>Konflik kepentingan</span></strong><span>Media bertanya mengapa anda memegang banyak jawatan.</span></div>' + x.badan.map(function (b) { return op('lepas:' + b.id, '🚪', '<span>Lepaskan</span> ' + t(M.BADAN[b.id].nama), [t('Risiko konflik −30')]); }).join('') + op('konflik:isytihar', '📜', t('Isytihar kepentingan'), [t('Integriti +2'), t('Risiko konflik −15')], sk('1 AP'), (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : '') + op('konflik:abai', '🙈', t('Abaikan'), [t('30% disiasat SPRM')]); }
  function kad(p) {
    try {
      var sl = M.slip(p), role = M.peranan(p), wk = M.wakilRakyat(p); if (!sl || (!role && !wk)) { return ''; } var x = M.ambil(p), h = '';
      if (role && x.isu) { h += mesyuarat(x); } if (role && x.amaran) { h += konflik(p, x); }
      h += bhg('slip', '💼 <span>Slip gaji sebulan</span> <b data-i18n-skip>' + rm(sl.bersih) + '</b>', sl.l.map(function (z) { return kv(t(z.nama), sk(rm(z.n)), z.n < 0); }).join('') + kv('<b>Gaji bersih</b>', sk(rm(sl.bersih))));
      if (wk) { var e = M.semakKhidmat(p); h += bhg('khidmat', '🏠 <span>Pusat khidmat rakyat</span> · ' + t(M.KHIDMAT[x.kh].nama), '<p class="note">Sebahagian gaji wakil rakyat membiayai pejabat dan bantuan penduduk.</p>' + Object.keys(M.KHIDMAT).map(function (a) { var k = M.KHIDMAT[a], on = a === x.kh, q = Object.assign({}, p, { pjm: Object.assign({}, p.pjm, { kh: a }) }), z = M.slip(q).bersih - sl.bersih; return op('khidmat:' + a, k.ikon, t(k.nama), [t(k.akar ? 'Akar Umbi ' + (k.akar > 0 ? '+1' : '−1') + ' sebulan' : 'Tiada kesan')], on ? t('Dipilih') : sk((z > 0 ? '+' : '') + rm(z)), on ? '' : e, on); }).join('')); }
      if (role) {
        if (M.bolehBadan(p)) { h += bhg('badan', '🏢 <span>Jawatan pengerusi</span> <b data-i18n-skip>' + x.badan.length + ' / ' + M.CONFIG.MAKS + '</b>', x.badan.map(function (b) { var B = M.BADAN[b.id]; return '<div class="pjm-b"><b>' + B.ikon + ' ' + t(B.nama) + '</b>' + kv('Elaun', sk(rm(B.elaun))) + kv('Kesan', t(B.ket)) + meter('Prestasi badan', b.pres) + '<button type="button" class="btn btn--sm" data-pjm="lepas:' + b.id + '">🚪 <span>Lepaskan jawatan</span></button></div>'; }).join('') +
          (x.badan.length ? meter('Konflik kepentingan', x.konflik) : '') + M.tawaran(p).filter(function (a) { return !x.badan.some(function (b) { return b.id === a; }); }).map(function (a) { var B = M.BADAN[a]; return op('terima:' + a, B.ikon, t(B.nama), [t(B.ket)], sk(rm(B.elaun)), M.semakBadan(p, a)); }).join('') + '<p class="note">Setiap jawatan: Stres +1 sebulan dan konflik kepentingan naik. Semua badan ialah rekaan.</p>'); }
        h += bhg('pegawai', '🧑‍💼 <span>Pegawai anda</span> <b data-i18n-skip>' + Object.keys(x.peg).length + ' / ' + M.had(p) + '</b>', Object.keys(M.PEGAWAI).map(function (a) { var g = M.PEGAWAI[a], d = x.peg[a]; return op((d ? 'tamat:' : 'lantik:') + a, g.ikon, t(g.nama), (d ? [sk(d.nama)] : []).concat([t(g.ket)]), t(d ? 'Tamatkan' : 'Lantik'), d ? '' : M.semakPegawai(p, a), !!d); }).join('') + '<p class="note">Gaji pegawai dibayar kerajaan. Risiko skandal 2% sebulan.</p>');
      }
      return '<section class="card pjm-kad" id="kad-pejabat"><h2 class="card__title" style="margin:0 0 6px">💼 <span>Gaji dan pejabat anda</span></h2>' + h + '</section>';
    } catch (e) { return ''; }
  }
  function perlu(p) { try { var x = M.ambil(p); return !!(M.peranan(p) && (x.isu || x.amaran)); } catch (e) { return false; } }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pjm]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-pjm').split(':'), F = { khidmat: M.setKhidmat, terima: M.terima, lepas: M.lepas, mesyuarat: M.jawabMesyuarat, konflik: M.jawabKonflik, lantik: M.lantik, tamat: M.tamatPegawai }[a[0]]; if (a[0] === 'khidmat' && M.ambil(S.loadPlayer()).kh === a[1]) { return; }
    var r = F(a[1]); if (a[1] === 'abai' && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.kena ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); }
  });
  D.addEventListener('toggle', function (ev) { var e = ev.target; if (e && e.getAttribute && e.getAttribute('data-pjm-k') && e.isConnected) { buka[e.getAttribute('data-pjm-k')] = e.open; } }, true);
  W.NusaPejabatMenteriUI = { kad: kad, perlu: perlu };
})(window);
