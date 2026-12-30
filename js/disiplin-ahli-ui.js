/* ==========================================================================
   Nusa Politik — js/disiplin-ahli-ui.js   (v16.95)
   Kad ⚖️ Tindakan disiplin dalam tab Pemilihan (Presiden parti sahaja). Atribut: data-dsp.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikDisiplinAhli, S = W.MyPolitikSave; if (!D || !M || !S) { return; } var buka = '';
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' style="color:var(--danger)"' : '') + '>' + b + '</b></div>'; }
  function op(a, ikon, nama, ket, kanan, sebab, on) { return '<button type="button" class="pdk-o" data-dsp="' + esc(a) + '"' + (on === undefined ? '' : ' aria-expanded="' + on + '"') + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + (sebab ? t(sebab) : ket) + '</small></span><em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right">' + kanan + '</em></button>'; }
  function kad(p) {
    try {
      var k = M.keadaan(p); if (!k) { return ''; }
      var h = '<section class="card" id="kad-disiplin-ahli"><h2 class="stats-panel__title">⚖️ Tindakan disiplin</h2>' + kv('Diputuskan oleh', t(k.badan)) + kv('Kes dalam 36 bulan', no(k.bil + ' / 2'), k.bil >= 2) + (k.nota ? '<p class="note">' + t(k.nota) + '</p>' : '');
      if (k.kes) {
        h += '<h3 class="mof-h">🗳️ ' + no(k.kes.nama) + '</h3>' + kv('Hukuman dipohon', t(M.JENIS[k.kes.jenis].nama)) + kv('Sokongan dijangka', no(k.kes.sokong + '%'), k.kes.sokong < k.kes.perlu) + kv('Sokongan diperlukan', no(k.kes.perlu + '%')) + op('pujuk', '🤝', t('Pujuk ahli badan disiplin'), '<span>Sokongan</span> ' + no('+' + M.CONFIG.PUJUK + '%'), no('1 AP'), k.kes.semakPujuk) + '<p class="note">Keputusan diumumkan bulan depan. Jika kalah, Sokongan Perwakilan −8.</p>';
        return h + '</section>';
      }
      k.sasaran.forEach(function (z) {
        var id = z.s + ':' + z.id, on = buka === id, kanan = z.kuasa !== undefined ? '<small><span>Kuasa</span></small> ' + no(z.kuasa) : z.setia !== undefined ? '<small><span>Setia</span></small> ' + no(z.setia) : no(z.kw || '');
        h += op('buka:' + id, z.s === 'pencabar' ? '😠' : z.s === 'mp' ? '🔀' : z.rekod ? '😐' : '🙂', no(z.nama), t(z.ket), kanan, '', on);
        if (on) { h += '<div style="margin:4px 0 12px 12px">' + kv('Alasan', t(z.rekod ? 'Ada rekod melanggar disiplin' : 'Tiada alasan kukuh'), !z.rekod) + kv('Sokongan dijangka', no(z.sokong + '%')) + z.pilihan.map(function (c) { return op('mula:' + c.id + ':' + id, c.ikon, t(c.nama), c.perlu ? (k.terus && c.id === 'gantung' ? '<span>Terus atas kuasa Presiden</span>' : '<span>Perlu</span> ' + no(c.perlu + '%')) : t(z.s === 'pencabar' ? 'Kuasa pencabar −8' : 'Amaran bertulis'), no(c.ap + ' AP'), c.sebab); }).join('') + '</div>'; }
      });
      return h + '<p class="note">Presiden tidak boleh memecat ahli sendirian. Kes ketiga dalam satu penggal mengurangkan Sokongan Perwakilan sebanyak 10.</p></section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-dsp]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-dsp').split(':'), r = null;
    if (a[0] === 'buka') { var id = a[1] + ':' + a[2]; buka = buka === id ? '' : id; } else if (a[0] === 'pujuk') { r = M.pujuk(); }
    else if (a[0] === 'mula') {
      if (a[1] !== 'surat' && U().modal && !(await U().modal({ tajuk: '⚖️ Bawa kes ini?', isi: '<p>Keputusan dibuat oleh badan disiplin parti, bukan anda. Jika kalah, Sokongan Perwakilan −8.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }))) { return; }
      r = M.mula(a[1], a[2], a[3]); if (r.ok) { buka = ''; if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } }
    }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaDisiplinAhliUI = { kad: kad };
})(window);
