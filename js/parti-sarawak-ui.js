/* ==========================================================================
   Nusa Politik — js/parti-sarawak-ui.js   (v16.71, baris 208)
   Bahagian "PRN Sarawak" dalam kad parti sendiri: tumpuan calon, haluan selepas PRN dan pembentukan kerajaan negeri. Logik: js/parti-sarawak.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPartiSarawak, D = W.document; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function sk(t) { return '<span data-i18n-skip data-jenama-skip>' + t + '</span>'; }
  function o(id, on, ikon, nama, kanan, nota, mati) { return '<button type="button" class="pse-o" data-psw="' + id + '"' + (on === null ? '' : ' aria-pressed="' + !!on + '"') + (mati ? ' disabled' : '') + '><b><i aria-hidden="true" style="font-style:normal">' + ikon + '</i> <span>' + nama + '</span></b>' + (kanan ? '<em>' + kanan + '</em>' : '') + '<small>' + nota + '</small></button>'; }
  function t(s) { return '<span>' + s + '</span>'; }
  function bar(l, n) { var C = M.CONFIG; return '<p class="pse-r"><span>' + l + '</span><b data-i18n-skip>' + n + ' / ' + C.AMBANG + '</b></p><div class="progress progress--sm" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.min(100, Math.round(n / C.AMBANG * 100)) + '"><div class="progress__bar" style="width:' + Math.min(100, n / C.AMBANG * 100) + '%"></div></div>'; }
  function bahagian(p) {
    if (!M.adalah(p)) { return ''; } var k = M.keadaan(p), z = k.keputusan, C = M.CONFIG, h = '<h3>🗳️ ' + t('PRN Sarawak') + '</h3>';
    h += '<p class="pse-r"><span>Kerusi yang anda layak</span><b data-i18n-skip>' + k.layak.jumlah + ' / ' + C.JUMLAH + '</b></p>' + o('tumpu:bandar', k.fokus === 'bandar', '🏙️', 'Kerusi bandar', sk(k.peluang.bandar + '%'), sk(k.layak.bandar) + ' ' + t('kerusi')) + o('tumpu:luar', k.fokus === 'luar', '🌾', 'Kerusi luar bandar', sk(k.peluang.luar + '%'), sk(k.layak.luar) + ' ' + t('kerusi')) + '<p class="note">Pilih tumpuan calon anda. Buka lebih banyak Bahagian untuk menambah kerusi.</p>';
    if (!z) { return h; }
    h += '<h3>🏛️ ' + t('Keputusan PRN') + '</h3><p class="pse-r"><span>Kerusi parti anda</span><b data-i18n-skip>' + z.SENDIRI + ' / ' + C.JUMLAH + '</b></p><p class="note" data-i18n-skip>GPS ' + z.GPS + ' · PH ' + z.PH + ' · PSB ' + z.PSB + ' · Bebas ' + z.lain + '</p>';
    if (k.hal) { return h + '<p class="pse-r"><span>Haluan parti</span><b>' + t({ gps: 'Rakan GPS', rakan: 'Rakan bebas', lawan: 'Ketua pembangkang', kerajaan: 'Mengetuai kerajaan negeri' }[k.hal]) + '</b></p>'; }
    var s = k.semak, G = C.GPS; h += '<h3>🤝 ' + t('Haluan parti') + '</h3>' + o('gps', null, '🟡', 'Mohon sertai GPS', t('Peluang ' + k.gps + '%'), t(s.gps || G.ap + ' AP. Menjadi sebahagian daripada kerajaan negeri'), !!s.gps) + o('rakan', null, '🕊️', 'Rakan bebas', t('IP +' + C.RAKAN.ip), t(s.rakan || 'Sokong kerajaan negeri isu demi isu'), !!s.rakan) + o('lawan', null, '⚔️', 'Ketua pembangkang', t('Imej +' + C.LAWAN.imej), t(s.lawan || 'Pimpin pembangkang di DUN'), !!s.lawan);
    if (k.mungkin) {
      h += '<h3>👑 ' + t('Bentuk kerajaan negeri') + '</h3>' + bar('Kerusi sokongan', k.jumlah) + o('kecil', null, '🤝', 'Runding dengan parti kecil', t('Peluang ' + k.pujuk.kecil + '%'), t(s.kecil || 'Kerusi +' + (z.PH + z.PSB) + ', ' + C.KECIL.ap + ' AP'), !!s.kecil) + o('bebas', null, '🧲', 'Pujuk wakil Bebas', t('Peluang ' + k.pujuk.bebas + '%'), t(s.bebas || 'Kerusi +' + C.BEBAS.n + ', ' + C.BEBAS.ap + ' AP'), !!s.bebas) + o('kerajaan', null, '👑', 'Bentuk kerajaan', '', t(s.kerajaan || (k.kekal ? 'Timbalan Presiden menjadi Premier. Anda kekal dalam Kabinet' : 'Anda menjadi Premier jika anda ADUN')), !!s.kerajaan);
    }
    return h;
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-psw]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-psw').split(':');
    function buat() { var r = a[0] === 'tumpu' ? M.tumpu(a[1]) : M.pilih(a[0]); if (W.MyPolitikUndo && W.MyPolitikUndo.kunci && a[0] !== 'tumpu') { W.MyPolitikUndo.kunci(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); } }
    if (/^(rakan|lawan|kerajaan)$/.test(a[0]) && U().modal) { U().modal({ tajuk: '🤝 Sahkan haluan parti?', isi: '<p>Pilihan ini kekal sehingga PRN Sarawak seterusnya.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Sahkan', nilai: true, kelas: 'btn--gold' }] }).then(function (y) { if (y) { buat(); } }); } else { buat(); }
  });
  W.NusaPartiSarawakUI = { bahagian: bahagian };
})(window);
