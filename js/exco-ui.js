/* ==========================================================================
   Nusa Politik — js/exco-ui.js   (v14.34)
   Kad 🏛️ Bentuk Barisan EXCO (MB / KM / Premier) dan 📋 Barisan EXCO (EXCO / ADUN kerajaan) dalam tab Tindakan › Kerajaan.
   ========================================================================== */
(function (W) {
  'use strict';
  var EX = W.MyPolitikExco; if (!EX) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function UI() { return W.NusaUI || {}; }
  function S() { return W.MyPolitikSave; }
  function nm(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }
  function gelaran(p) { var K = W.MyPolitikKabinet; return K && K.SW && K.SW(p.parti) ? 'Premier' : ['melaka', 'pulau pinang', 'sabah'].indexOf(String(p.negeri || '').toLowerCase()) >= 0 ? 'Ketua Menteri' : 'Menteri Besar'; }

  function meter(n) {
    function m(label, isi, ok) { return '<div class="ex-m"><span>' + label + '</span><b class="' + (ok === true ? 'ex-ok' : ok === false ? 'ex-no' : '') + '">' + isi + '</b></div>'; }
    return '<div class="ex-meter">' + m('Kecekapan purata', n.kecekapan + ' → <span>Tadbir Urus</span> ' + n.tadbir) +
      m('Kesetiaan purata', n.kesetiaan + ' → <span>Kestabilan</span> ' + (n.stabilBulanan > 0 ? '+' : '') + n.stabilBulanan + '/<span>bulan</span>') +
      (n.adaRakan ? m('Rakan gabungan', n.rakan + ' / ' + (n.kuotaRakan || EX.CONFIG.KUOTA_RAKAN) + (n.penaltiRakan ? ' (−' + n.penaltiRakan + ')' : ' ✓'), !n.penaltiRakan) : '') +
      m('EXCO wanita', n.wanita + ' / ' + EX.CONFIG.KUOTA_WANITA + (n.penaltiWanita ? ' (−' + n.penaltiWanita + ')' : ' ✓'), !n.penaltiWanita) + '</div>' +
      (n.pencabar ? '<p class="note">⚠️ <span>Pencabar dalam parti dilantik: kuasa pencabar -15%.</span></p>' : '') +
      (n.kananTertinggal ? '<p class="note">⚠️ <span>Ketua Bahagian kanan tidak dilantik: Sokongan Perwakilan</span> −' + (n.kananTertinggal * EX.CONFIG.KANAN_PENALTI) + '.</p>' : '') +
      (n.risikoIstana ? '<p class="note">👑 <span>Calon Integriti rendah mungkin tidak diperkenan Istana:</span> ' + n.risikoIstana + '.</p>' : '');
  }
  function kadBentuk(p) {
    var n = EX.nilai(p, null), g = gelaran(p);
    var h = '<section class="card ex-kad" data-ex-kad><h2 class="card__title" style="margin:0 0 4px">🏛️ <span>Bentuk Barisan EXCO</span> ' + nm(p.negeri || '') + ' <span class="chip-kira">' + n.slot.length + '</span></h2>' +
      '<p class="note">Setiap EXCO mesti ADUN kerajaan negeri. Calon terbaik sudah dipilih untuk setiap portfolio. Tukar mana-mana yang anda mahu, kemudian sahkan sekali.</p><table class="ng-jadual ex-jadual"><tbody>';
    n.slot.forEach(function (s) {
      h += '<tr><th>' + esc(s.ikon) + ' <span>' + esc(s.portfolio) + '</span></th><td><select data-exs="' + esc(s.id) + '">' + s.calon.map(function (c, i) {
        var t = c.nama + ' · ' + c.dun + ' · ' + c.parti + (c.jenis === 'rakan' ? ' 🤝' : '') + ' · ' + (W.MyPolitikI18n && W.MyPolitikI18n.getLanguage() === 'EN' ? ['Skill ', 'Loyalty '] : ['Cekap ', 'Setia '])[0] + c.kecekapan + ' · ' + (W.MyPolitikI18n && W.MyPolitikI18n.getLanguage() === 'EN' ? ['Skill ', 'Loyalty '] : ['Cekap ', 'Setia '])[1] + c.kesetiaan + (c.wanita ? ' ♀' : '') + (c.pencabar ? ' ⚠️' : '') + (c.kanan ? ' 🎖️' : '') + (i === 0 ? ' ★' : '');
        return '<option value="' + esc(c.id) + '"' + (n.pilih[s.id] === c.id ? ' selected' : '') + ' data-i18n-skip>' + esc(t) + '</option>';
      }).join('') + '</select></td></tr>';
    });
    h += '</tbody></table><p class="note"><span>Petunjuk:</span> K = <span>Kecekapan</span>, S = <span>Kesetiaan</span>, ♀ = <span>wanita</span>, ⚠️ = <span>pencabar dalam parti</span>, 🎖️ = <span>Ketua Bahagian kanan</span>, 🤝 = <span>rakan gabungan</span>.</p><div data-ex-meter>' + meter(n) + '</div>' +
      '<button type="button" class="btn btn--primary" data-ex="umum" style="margin-top:.5rem">✅ ' + (n.beraja ? '<span>Hantar senarai untuk perkenan Sultan</span>' : '<span>Lantik Barisan EXCO</span>') + '</button>' +
      '<p class="note">Jika tidak disahkan bulan ini, calon terbaik dilantik secara automatik bulan depan. Rombakan EXCO: sekali setahun, 3 AP.</p></section>';
    return h;
  }
  function kadSenarai(p, tajuk) {
    var L = EX.senarai(p); if (!L.length) { return ''; }
    var h = '<section class="card ex-kad"><h2 class="card__title" style="margin:0 0 4px">📋 <span>Barisan EXCO</span> ' + nm(p.negeri || '') + '</h2>' + (tajuk ? '<p class="note">' + tajuk + '</p>' : '') + '<table class="ng-jadual ex-jadual"><tbody>';
    if (EX.adalahKetua(p)) { h += '<tr><th>🏞️ <span>Ketua kerajaan negeri</span></th><td><b>' + nm(p.nama) + '</b> <span class="badge">Anda</span></td></tr>'; }
    L.forEach(function (x) { h += '<tr><th>' + esc(x.ikon || '') + ' <span>' + esc(x.portfolio) + '</span></th><td>' + (x.anda ? '<b>' + nm(x.nama) + '</b> <span class="badge">Anda</span>' : nm(x.nama) + ' <small>(' + esc(x.parti) + ')</small>') + '</td></tr>'; });
    h += '</tbody></table>';
    if (EX.adalahKetua(p)) { var b = EX.bolehRombak(p); h += '<button type="button" class="btn btn--sm" data-ex="rombak"' + (b.boleh ? '' : ' disabled') + ' style="margin-top:.5rem">🔁 <span>Rombak EXCO (3 AP)</span></button>' + (b.boleh ? '' : '<p class="note">' + esc(b.sebab) + '</p>'); }
    return h + '</section>';
  }
  /** v16.79 (baris 233): prestasi setiap EXCO, sasaran, teguran dan pertukaran. */
  var pilih = '', tukar = false;
  function tn(n) { return (n > 0 ? '+' : '−') + Math.abs(n); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function op(a, ik, nmr, nt, kn, sebab) { return '<button type="button" class="pd3-o" data-ex="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ik + '</i><span><b>' + nmr + '</b><small>' + nt + (sebab ? ' · 🔒 <span>' + esc(sebab) + '</span>' : '') + '</small></span><em>' + kn + '</em></button>'; }
  function kadPrestasi(p) {
    var r = EX.prestasi(p); if (!r) { return ''; } var C = EX.CONFIG.PRES, x = r.senarai.filter(function (z) { return z.id === pilih; })[0], h = '<section class="card ex-kad ex-pres"><h2 class="card__title" style="margin:0 0 4px">📊 <span>Barisan EXCO</span> ' + nm(p.negeri || '') + '</h2>';
    if (x) {
      h += '<button type="button" class="btn btn--sm" data-ex="senarai">‹ <span>Kembali</span></button><h3>' + esc(x.ikon || '') + ' <span>' + esc(x.portfolio) + '</span> · ' + nm(x.pres) + '</h3>' + kv('EXCO', nm(x.nama) + ' <small>(' + nm(x.parti) + ')</small>') + kv('Kecekapan', nm(x.kecekapan)) + kv('Kesetiaan', nm(x.kesetiaan)) + (x.sasarBaki ? kv('Baki sasaran', '<span>' + x.sasarBaki + ' bulan</span>') : '');
      if (tukar) { h += '<h4 class="pd-h">Calon pengganti</h4>' + EX.pengganti(p, x.id).map(function (c) { return op('ganti:' + c.no, '👤', nm(c.nama), nm(c.parti) + ' · <span>Kecekapan</span> ' + nm(c.kecekapan) + ' · <span>Kesetiaan</span> ' + nm(c.kesetiaan), 'Lantik', x.sebab.ganti); }).join('') + '<p class="note">' + (x.jenis === 'rakan' ? '<span>Menggugurkan EXCO parti rakan: Hubungan gabungan −4.</span>' : '<span>Menggugurkan EXCO parti sendiri: Sokongan Perwakilan −2.</span>') + '</p><button type="button" class="btn btn--sm" data-ex="batal">Batal</button>'; }
      else { h += op('sasar', '🎯', 'Beri sasaran 6 bulan', '<span>Prestasi +2 sebulan</span>', nm(C.sasar.ap + ' AP'), x.sebab.sasar) + op('tegur', '⚠️', 'Beri teguran', '<span>Prestasi +8 sekarang</span> · <span>Kesetiaan −6</span>', nm(C.tegur.ap + ' AP'), x.sebab.tegur) + op('tukar', '🔄', 'Ganti EXCO', '<span>Pilih ADUN lain</span>', nm(C.ganti.ap + ' AP'), x.sebab.ganti); }
      return h + '</section>';
    }
    h += '<p class="note">Yang lemah berada di atas. Tekan satu EXCO untuk bertindak.</p>' + r.senarai.map(function (z) { return '<button type="button" class="pd3-o" data-ex="lihat:' + esc(z.id) + '"><i aria-hidden="true">' + (z.pres < C.LEMAH ? '🔴' : z.pres < C.TINGGI ? '🟠' : '🟢') + '</i><span><b><span>' + esc(z.portfolio) + '</span></b><small>' + nm(z.nama) + (z.arah ? ' · ' + nm(tn(z.arah)) : '') + (z.sasarBaki ? ' · 🎯' : '') + '</small></span><em>' + nm(z.pres) + '</em></button>'; }).join('') + kv('Purata barisan', nm(r.purata));
    var ra = p.exco.rapor; if (ra) { h += '<details class="pg-det"><summary><span>🏞️ Rapor tahunan</span> ' + nm(ra.tahun) + '</summary>' + kv('EXCO terbaik', '<span>' + esc(ra.baik.portfolio) + '</span> · ' + nm(ra.baik.pres)) + kv('EXCO paling lemah', '<span>' + esc(ra.lemah.portfolio) + '</span> · ' + nm(ra.lemah.pres), 1) + kv('Purata', nm(ra.purata)) + '</details>'; }
    h += '<p class="note">Setiap Disember: purata 65 ke atas menaikkan Populariti, bawah 45 menaikkan Tekanan Politik.</p>'; var b = EX.bolehRombak(p); return h + '<button type="button" class="btn btn--sm" data-ex="rombak"' + (b.boleh ? '' : ' disabled') + ' style="margin-top:.5rem">🔁 <span>Rombak EXCO (3 AP)</span></button>' + (b.boleh ? '' : '<p class="note">' + esc(b.sebab) + '</p>') + '</section>';
  }
  /** Kad untuk tab Tindakan › Kerajaan. */
  function kad(p) {
    try {
      if (!p || p.tamat) { return ''; }
      if (EX.perluBentuk(p)) { return kadBentuk(p); }
      if (EX.adalahKetua(p)) { return kadPrestasi(p) || kadSenarai(p, ''); }
      if (EX.adalahExco(p)) { return kadSenarai(p, 'Dilantik oleh ' + gelaran(p) + '.'); }
      return '';
    } catch (e) { return ''; }
  }
  function pilihanKad(el) { var o = {}; Array.prototype.forEach.call(el.querySelectorAll('select[data-exs]'), function (x) { o[x.getAttribute('data-exs')] = x.value; }); return o; }
  W.document.addEventListener('change', function (ev) {
    var s = ev.target && ev.target.closest ? ev.target.closest('select[data-exs]') : null; if (!s) { return; }
    var kd = s.closest('[data-ex-kad]'), mt = kd && kd.querySelector('[data-ex-meter]'); if (!mt) { return; }
    mt.innerHTML = meter(EX.nilai(S().loadPlayer(), pilihanKad(kd)));
  });
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-ex]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-ex'), r = null;
    if (a === 'umum') { var kd = b.closest('[data-ex-kad]'); r = EX.umumkan(kd ? pilihanKad(kd) : null); }
    else if (a === 'rombak') { r = EX.rombak(); }
    else if (a.indexOf('lihat:') === 0) { pilih = a.slice(6); tukar = false; } else if (a === 'senarai') { pilih = ''; tukar = false; } else if (a === 'tukar') { tukar = true; } else if (a === 'batal') { tukar = false; }   // v16.79
    else if (a === 'sasar') { r = EX.sasaran(pilih); } else if (a === 'tegur') { r = EX.tegur(pilih); } else if (a.indexOf('ganti:') === 0) { r = EX.ganti(pilih, a.slice(6)); if (r.ok) { tukar = false; } }
    if (!r && UI().render) { UI().render(); }
    if (r) { if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (UI().render) { UI().render(); } }
  });
  W.MyPolitikExcoUI = { kad: kad, kadSenarai: kadSenarai };
})(window);
