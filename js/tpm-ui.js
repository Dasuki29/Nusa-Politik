/* ==========================================================================
   Nusa Politik — js/tpm-ui.js   (v14.37)
   Tab "🤝 Pejabat TPM" (js/pru-ui.js, kad kerajaan): sub-tab Ringkasan (meter, portfolio rangkap, acara) dan Tugas (Jawatankuasa Kabinet, tugas bulanan).
   ========================================================================== */
(function (W) {
  'use strict';
  var T = W.MyPolitikTPM; if (!T) { return; }
  var tab = 'ringkasan';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function UI() { return W.NusaUI || {}; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function bh(s) { return String(s).split(' · ').map(function (x) { return '<span>' + x + '</span>'; }).join(' · '); }
  function btn(a, id, teks, boleh, tajuk) { return '<button type="button" class="btn btn--sm" data-tpm="' + a + '"' + (id != null ? ' data-id="' + esc(id) + '"' : '') + (boleh === false ? ' disabled' + (tajuk ? ' title="' + esc(tajuk) + '"' : '') : '') + '>' + teks + '</button>'; }
  function baris(tajuk, isi, butang) { return '<div class="kdn-ag"><div><b>' + tajuk + '</b><p>' + bh(isi) + '</p></div>' + butang + '</div>'; }
  function meter(label, v, nota) { return '<div class="kdn-m' + (v < 30 ? ' bahaya' : '') + '"><span>' + label + '</span><b>' + v + '</b><s><i style="width:' + v + '%"></i></s>' + (nota ? '<span>' + nota + '</span>' : '') + '</div>'; }
  function kesan(x) { var L = { percaya: 'Kepercayaan PM', pengaruh: 'Pengaruh pewaris', pop: 'Populariti', rating: 'Tadbir Urus', hubungan: 'Hubungan Gabungan', perwakilan: 'Sokongan Perwakilan' }, o = [];
    Object.keys(x || {}).forEach(function (k) { if (L[k] && x[k]) { o.push(L[k] + ' ' + tanda(x[k])); } }); if (x && x.myr) { o.push('RM ' + Math.abs(x.myr).toLocaleString('en')); } return o.join(' · '); }

  function ringkasan(k) {
    var C = T.CONFIG, h = '<div class="mof-stat">' + meter('Kepercayaan PM', k.percaya, k.percaya < C.GUGUR ? 'Risiko digugurkan dalam rombakan' : '') + meter('Pengaruh pewaris', k.pengaruh, k.pengaruh >= C.PEWARIS ? 'Sokongan Perwakilan +1 sebulan' : '') + '</div>';
    if (k.pemangku) {
      var a = k.pemangku; h += '<div class="banner banner--warn"><strong>👑 <span>Pemangku Perdana Menteri</span> · <span>' + esc(a.nama) + '</span></strong>PM di luar negara. Buat keputusan bulan ini.</div>' + a.pilihan.map(function (c) {
        return baris('✅ ' + esc(c.label), c.peluang !== undefined ? Math.round(c.peluang * 100) + '% berjaya: ' + kesan(c.jaya) + ' · gagal: ' + kesan(c.gagal) : kesan(c.kesan), btn('pemangku', c.id, 'Pilih'));
      }).join('');
    }
    if (k.dilema) {
      h += '<div class="banner banner--warn"><strong>🔥 Puak anda desak cabar PM</strong>Pilih pendirian anda.</div>' + C.DILEMA.map(function (c) { return baris(esc(c.label), kesan(c.kesan), btn('dilema', c.id, 'Pilih')); }).join('') +
        '<p class="note">"Sertai desakan" tidak mencetuskan undi tidak percaya secara automatik.</p>';
    }
    h += '<h3 class="mof-h">💼 Portfolio rangkap</h3>';
    var kini = k.rangkap ? '<p class="note">' + (k.rangkap.nama ? '<b>' + esc(k.rangkap.nama) + '</b>' + (k.rangkapPejabat ? ' · 🗂️ <span>' + esc(k.rangkapPejabat) + '</span>' : ' · <span>elaun sahaja, tiada tab pejabat</span>') + ' · ' + bh('elaun tambahan RM ' + C.RANGKAP.elaun.toLocaleString('en') + ' · Stress +' + C.RANGKAP.stress + ' sebulan') : '<span>Tanpa portfolio: had tugas TPM ' + C.HAD_TANPA + ' sebulan.</span>') + '</p>' : '';
    if (k.rangkap && k.rangkapSebab) { return h + kini + '<p class="note">' + esc(k.rangkapSebab) + '</p>'; }
    h += kini;
    h += '<p class="note">Pilih satu portfolio untuk dirangkap (elaun tambahan RM ' + C.RANGKAP.elaun.toLocaleString('en') + ', Stress +' + C.RANGKAP.stress + ' sebulan), atau kekal tanpa portfolio (had tugas TPM ' + C.HAD_TANPA + ' sebulan). Menteri Kewangan perlu Kepercayaan PM 65: Pengaruh pewaris +5, Kepercayaan PM −1 sebulan.</p>' +
      '<div class="ppm-isi"><select data-tpm-sel class="tpm-sel"><option value="tiada">⭕ Tanpa portfolio</option>' + k.senaraiRangkap.map(function (d) { return '<option value="' + esc(d.id) + '"' + (d.kunci ? ' disabled' : '') + '>' + esc(d.nama) + ' · ' + esc(d.kunci ? '🔒 ' + d.kunci : d.pejabat || 'elaun sahaja, tiada tab pejabat') + '</option>'; }).join('') + '</select> ' + btn('rangkap', null, 'Sahkan') + '</div>';
    return h;
  }
  function tugas(k) {
    var C = T.CONFIG, h = '<p class="note"><span>Tugas bulan ini</span> <b>' + k.bil + ' / ' + k.had + '</b> · <span>Setiap tugas sekali sebulan.</span></p>';
    h += '<h3 class="mof-h">🏛️ Jawatankuasa Kabinet</h3>';
    if (k.jk) { h += '<p class="note">' + k.jk.ikon + ' <b>' + esc(k.jk.nama) + '</b> · <span>tahun ini</span></p>'; }
    else { h += '<p class="note">Pilih satu jawatankuasa untuk dipengerusikan tahun ini.</p><div class="md-sel">' + C.JK.map(function (j) { return btn('jk', j.id, j.ikon + ' ' + esc(j.nama)); }).join('') + '</div>'; }
    h += '<h3 class="mof-h">📋 Tugas TPM</h3>' + k.tugas.map(function (t) {
      var D = C.TUGAS[t.id], x = { ip: D.ip, rating: D.rating, hubungan: D.hubungan, percaya: D.percaya, pengaruh: D.pengaruh, reputasi: D.reputasi, akar: D.akar };
      var l = [t.ap + ' AP'].concat(t.myr ? ['RM ' + t.myr.toLocaleString('en')] : []).concat(Object.keys(x).filter(function (z) { return x[z]; }).map(function (z) { return { ip: 'IP', rating: 'Tadbir Urus', hubungan: 'Hubungan Gabungan', percaya: 'Kepercayaan PM', pengaruh: 'Pengaruh pewaris', reputasi: 'Reputasi', akar: 'Sokongan Akar Umbi' }[z] + ' ' + tanda(x[z]); }));
      return baris(t.ikon + ' ' + esc(t.nama), l.join(' · '), btn('tugas', t.id, 'Laksana', t.boleh, t.sebab));
    }).join('');
    return h + '<p class="note">Kepercayaan PM bawah ' + C.GUGUR + ': risiko digugurkan dalam rombakan. Pengaruh pewaris tinggi membina kekuatan untuk bertanding jawatan tertinggi parti.</p>';
  }
  function kad(p) {
    try {
      var k = T.keadaan(p); if (!k.aktif) { return ''; }
      var bil = { ringkasan: (k.pemangku ? 1 : 0) + (k.dilema ? 1 : 0) + (k.rangkap ? 0 : 1) }, LBL = { ringkasan: '📊 Ringkasan', tugas: '📋 Tugas' };
      return '<div class="tn-seg" role="tablist" aria-label="Pejabat TPM">' + Object.keys(LBL).map(function (id) {
        return '<button type="button" role="tab" class="tn-seg__b' + (id === tab ? ' is-on' : '') + '" aria-selected="' + (id === tab) + '" data-tpm="tab" data-id="' + id + '">' + LBL[id] + (bil[id] ? '<i>' + bil[id] + '</i>' : '') + '</button>';
      }).join('') + '</div><div class="tpm-isi">' + (tab === 'tugas' ? tugas(k) : ringkasan(k)) + '</div>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-tpm]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-tpm'), id = b.getAttribute('data-id'), r = null;
    if (a === 'tab') { tab = id; }
    else if (a === 'rangkap') { var s = W.document.querySelector('[data-tpm-sel]'); r = T.pilihRangkap(s ? s.value : 'tiada'); }
    else if (a === 'jk') { r = T.pilihJK(id); } else if (a === 'tugas') { r = T.tugas(id); }
    else if (a === 'pemangku') { r = T.jawabPemangku(id); } else if (a === 'dilema') { r = T.jawabDilema(id); }
    if (r && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (UI().render) { UI().render(); }
  });
  W.MyPolitikTPMUI = { kad: kad, tab: function (t) { if (t) { tab = t; } return tab; } };
})(window);
