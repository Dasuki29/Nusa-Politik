/* ==========================================================================
   Nusa Politik — js/rumah-tangga-ui.js   (v16.97)
   Bahagian dalam kad Keluarga: agama, giliran isteri, perceraian, rujuk. Atribut: data-rtg.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikRumahTangga, S = W.MyPolitikSave; if (!D || !M || !S) { return; } var buka = '';
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function rm(n) { return no('RM ' + Math.round(n).toLocaleString('en')); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' style="color:var(--danger)"' : '') + '>' + b + '</b></div>'; }
  function op(a, ikon, nama, ket, kanan, sebab, on) { return '<button type="button" class="pdk-o" data-rtg="' + esc(a) + '"' + (on === undefined ? '' : ' aria-expanded="' + on + '"') + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + (sebab ? t(sebab) : ket) + '</small></span><em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right">' + kanan + '</em></button>'; }
  function hati(h) { return h >= 60 ? '💚' : h >= 40 ? '💛' : '❤️‍🩹'; }
  function panel(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG, h = '', ramai = k.isteri.length > 1;
      if (k.isteri.length) {
        if (ramai) { h += '<h3 class="kl-h">🏠 <span>Isteri anda</span> ' + no('(' + k.isteri.length + ' / 4)') + '</h3>'; }
        k.isteri.forEach(function (w) {
          var id = 'w' + w.i, on = buka === id;
          h += ramai ? op('buka:' + id, hati(w.h), no(w.nama), t('Sejak ' + w.tahun) + ' · ' + t(w.anak + ' anak'), no(w.h), '', on) : op('buka:' + id, '💬', t('Urusan rumah tangga'), t('Berdamai atau bercerai'), on ? '▴' : '▾', '', on);
          if (on) { h += '<div style="margin:4px 0 12px 12px">' + (ramai && !(W.MyPolitikKeluarga.isteri(p.keluarga)[w.i] || {}).namaDitukar ? '<button type="button" class="btn btn--sm btn--ghost" data-kl="namaPasangan:' + w.i + '">✏️ <span>Tukar nama</span></button>' : '') + (ramai ? op('giliran:' + w.i, '🎁', t('Luangkan masa bersama dia'), t('Dia +' + C.GILIRAN.satu + ', isteri lain ' + C.GILIRAN.lain), no(C.GILIRAN.ap + ' AP'), k.giliran) : '') + op('damai:' + w.i, '🤝', t('Cuba berdamai'), t('50% berjaya · Keharmonian +' + C.DAMAI.harmoni), no(C.DAMAI.ap + ' AP'), w.semakDamai) +
            w.cara.map(function (c) { var kos = c.kos.iddah + c.kos.mutaah + c.kos.harta + c.kos.peguam; return op('cerai:' + w.i + ':' + c.id, c.C.ikon, t(c.C.nama), t(c.C.tambah ? 'Selesai dalam 8 hingga 12 bulan' : 'Selesai dalam 3 bulan') + ' · ' + rm(kos), no(c.C.ap + ' AP'), c.semak); }).join('') + '</div>'; }
        });
        if (ramai) { h += op('giliran:adil', '📅', t('Giliran adil'), t('Keharmonian setiap isteri +' + C.GILIRAN.adil), no(C.GILIRAN.ap + ' AP'), k.giliran); }
      }
      if (k.cerai) { h += '<h3 class="kl-h">💔 <span>Permohonan cerai</span></h3>' + kv('Dengan', no(k.cerai.nama)) + kv('Selesai dalam', t(k.cerai.baki + ' bulan')) + op('baik', '🕊️', t('Berpisah secara baik'), t('Reputasi hanya −1'), no('1 AP'), k.cerai.semakBaik); }
      if (k.iddah) { h += '<h3 class="kl-h">💞 <span>Rujuk</span></h3>' + op('rujuk', '💞', t('Rujuk semula'), no(k.iddah.nama) + ' · ' + t('Baki ' + k.iddah.baki + ' bulan'), no(C.RUJUK.ap + ' AP'), k.iddah.semak); }
      if (k.semakAnak !== 'x') { h += op('anak', '👧', t('Jadual masa dengan anak'), t('Keharmonian +' + C.ANAK.harmoni), no(C.ANAK.ap + ' AP'), k.semakAnak); }
      h += '<h3 class="kl-h">🕊️ <span>Agama</span></h3>';
      if (k.pilihAgama) { h += '<p class="note">Pilih sekali sahaja. Agama hanya menentukan undang-undang keluarga.</p><div style="display:flex;flex-wrap:wrap;gap:6px">' + Object.keys(M.AGAMA).map(function (a) { return '<button type="button" class="btn btn--sm" data-rtg="agama:' + a + '" aria-pressed="' + (a === k.agama) + '">' + M.AGAMA[a].ikon + ' ' + t(M.AGAMA[a].nama) + '</button>'; }).join('') + '</div>'; }
      else { h += kv('Agama watak', M.AGAMA[k.agama].ikon + ' ' + t(k.agamaNama.nama)); }
      return h;
    } catch (e) { return ''; }
  }
  function tanya(tajuk, isi, ya) { return U().modal ? U().modal({ tajuk: tajuk, isi: isi, butang: [{ label: 'Batal', nilai: false }, { label: ya, nilai: true, kelas: 'btn--gold' }] }) : Promise.resolve(true); }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-rtg]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-rtg').split(':'), r = null;
    if (a[0] === 'buka') { buka = buka === a[1] ? '' : a[1]; } else if (a[0] === 'giliran') { r = M.giliran(a[1]); } else if (a[0] === 'damai') { r = M.damai(a[1]); } else if (a[0] === 'baik') { r = M.baik(); } else if (a[0] === 'rujuk') { r = M.rujuk(); } else if (a[0] === 'anak') { r = M.masaAnak(); }
    else if (a[0] === 'agama') { if (!(await tanya('🕊️ ' + M.AGAMA[a[1]].nama + '?', '<p>Pilihan ini tidak boleh ditukar selepas disahkan.</p>', 'Sahkan'))) { return; } r = M.pilihAgama(a[1]); }
    else if (a[0] === 'cerai') {
      var p = S.loadPlayer(), w = M.keadaan(p).isteri[Number(a[1])], c = w && w.cara.filter(function (z) { return z.id === a[2]; })[0]; if (!c) { return; }
      var isi = '<p>Anggaran bayaran apabila selesai:</p>' + (c.kos.iddah ? kv('Nafkah iddah', rm(c.kos.iddah)) + kv('Mutaah', rm(c.kos.mutaah)) + kv('Harta sepencarian', rm(c.kos.harta)) : kv('Pembahagian harta', rm(c.kos.harta)) + kv('Peguam', rm(c.kos.peguam))) + '<p class="note">Anda boleh berdamai sebelum kes selesai.</p>';
      if (!(await tanya('💔 Bercerai?', isi, 'Teruskan'))) { return; } r = M.mohonCerai(a[1], a[2]); if (r.ok) { buka = ''; }
    }
    if (a[0] !== 'buka' && a[0] !== 'giliran' && r && r.ok && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaRumahTanggaUI = { panel: panel };
})(window);
