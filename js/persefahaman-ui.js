/* ==========================================================================
   Nusa Politik — js/persefahaman-ui.js   (v17.32, baris 442)
   Kad "Persefahaman parti" (Tindakan › Parti). Atribut: data-psf. Logik: js/persefahaman.js. Gaya .pdk-o dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikPersefahaman, S = W.MyPolitikSave, pilih = '', isi = []; if (!D || !M || !S) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab, on) { return '<button type="button" class="pdk-o" data-psf="' + a + '"' + (sebab ? ' disabled' : '') + (on === undefined ? '' : ' aria-pressed="' + !!on + '"' + (on ? ' style="background:var(--pilih, #FFF1A8);color:var(--pilih-t, #111)"' : '')) + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? (nota ? ' · ' : '') + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function kad(p) {
    try {
      var k = M.keadaan(p), x; if (!k) { return ''; } x = k.x; var h = '<section class="card" id="kad-persefahaman" data-ss-k="' + esc(k.fasa ? x.rakan : 'Belum ada') + '"><h2 class="card__title" style="margin:0 0 4px">🤝 <span>Persefahaman parti</span></h2>';
      if (k.fasa === 'runding') { return h + kv('Berunding dengan', no(x.rakan)) + kv('Jawapan dalam', t(k.baki + ' bulan')) + kv('Peluang', no(M.peluang(p, x.rakan, x.isi) + '%')) + (x.cara === 'senyap' ? '<p class="note">' + t(x.bocor ? 'Rundingan sudah bocor.' : 'Rundingan masih senyap.') + '</p>' : '') + op('tamat', '↩️', t('Hentikan rundingan'), '', '') + '</section>'; }
      if (k.fasa === 'aktif') {
        h += kv('Parti rakan', no(x.rakan + ' · ' + x.gab)) + kv('Tempoh', t(k.bulan + ' bulan')) + bar('Kepercayaan', x.percaya) + '<h3 style="margin:10px 0 4px">📜 <span>Piagam</span></h3>' + x.isi.map(function (i) { return kv(C.ISI[i].ikon + ' ' + t(C.ISI[i].nama), i === 'panas' ? t('+' + k.kerusi + ' kerusi') : i === 'negeri' ? no('+8%') : '✅'); }).join('') + kv('Rundingan kerajaan selepas PRU', no('+' + k.hubLawan + '%'));
        return h + op('temu', '📣', t('Program bersama'), t('Kepercayaan +' + C.TEMU.naik), no(C.TEMU.ap + ' AP'), k.semakTemu) + op('tamat', '💔', t('Tamatkan persefahaman'), t('Reputasi −3'), '') + '<p class="note">' + t(k.rasmi ? 'Mereka bersedia menerima parti anda ke dalam gabungan: peluang permohonan +25% di kad haluan parti.' : 'Selepas 24 bulan dan Kepercayaan 70, peluang menyertai gabungan mereka naik 25%.') + '</p></section>';
      }
      if (!k.rakan.some(function (z) { return z.kod === pilih; })) { pilih = ''; }
      h += '<p class="note">Bekerjasama dengan parti besar gabungan lain. Parti anda kekal dalam gabungannya.</p>' + k.rakan.map(function (z) { return op('rakan:' + z.kod, { UMNO: '🟥', PAS: '🟩', PKR: '🟦', DAP: '⬜' }[z.kod], no(z.kod), t('Hubungan') + ' ' + no(z.hub) + ' · ' + no(z.gab), t('Peluang ' + M.peluang(p, z.kod, isi) + '%'), k.semakSenyap, z.kod === pilih); }).join('');
      if (!pilih || k.semakSenyap) { return h + '</section>'; }
      h += '<h3 style="margin:10px 0 4px">📜 <span>Isi piagam (1 hingga 3)</span></h3>' + Object.keys(C.ISI).map(function (i) { return op('isi:' + i, C.ISI[i].ikon, t(C.ISI[i].nama), t(C.ISI[i].nota), '', isi.length >= 3 && isi.indexOf(i) < 0 ? 'Had tiga perkara.' : '', isi.indexOf(i) >= 0); }).join('');
      var kosong = isi.length ? '' : 'Pilih isi piagam dahulu.';
      return h + '<h3 style="margin:10px 0 4px">🗣️ <span>Mulakan rundingan</span></h3>' + op('mula:terang', '🗣️', t('Terangkan kepada gabungan dahulu'), t('Hubungan gabungan −6'), no((C.MULA.ap + C.TERANG.ap) + ' AP'), kosong || k.semakTerang) + op('mula:senyap', '🤫', t('Rundingan senyap'), t('30% bocor sebulan: Hubungan gabungan −12'), no(C.MULA.ap + ' AP'), kosong) + '<p class="note">Jika diterima, Populariti −2 kerana pengundi atas pagar ragu.</p></section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-psf]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-psf').split(':'), r = null;
    if (x[0] === 'rakan') { pilih = pilih === x[1] ? '' : x[1]; } else if (x[0] === 'isi') { isi = isi.indexOf(x[1]) >= 0 ? isi.filter(function (z) { return z !== x[1]; }) : isi.concat([x[1]]); }
    else if (x[0] === 'mula') { r = M.mula(pilih, isi, x[1]); if (r.ok) { pilih = ''; isi = []; } } else if (x[0] === 'temu') { r = M.temu(); }
    else if (x[0] === 'tamat') { if (U().modal && !(await U().modal({ tajuk: '💔 Tamatkan?', isi: '<p>Boleh dicuba semula selepas 12 bulan.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Tamatkan', nilai: true }] }))) { return; } r = M.tamatkan(); }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaPersefahamanUI = { kad: kad };
})(window);
