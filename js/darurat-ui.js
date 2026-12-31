/* ==========================================================================
   Nusa Politik — js/darurat-ui.js   (v17.01)
   Kemarahan rakyat dan darurat: bahagian dalam kad Krisis Negara (js/krisis-negara-ui.js). Logik dalam js/darurat.js. Istana: teks sahaja.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikDarurat, D = W.document; if (!M) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function op(a, ikon, nama, ket, kesan, sebab) { return '<button type="button" class="kn-o" data-drt="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b>' + ket.concat(sebab ? [sebab] : []).filter(Boolean).map(function (x) { return '<small>' + esc(x) + '</small>'; }).join('') + '</span>' + (kesan ? '<em>' + esc(kesan) + '</em>' : '') + '</button>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n, c) { return '<div><div class="kn-m"><span>' + l + '</span><span>' + n + '%</span></div><div class="kn-b"><i class="a' + c + '" style="width:' + n + '%"></i></div></div>'; }
  function marah(k) {
    var C = M.CONFIG, h = '<div class="kn-h"><i aria-hidden="true">📢</i><div><b>Bantahan di bandar besar</b><small>Kemarahan rakyat terkumpul. Rusuhan boleh bermula pada 65%.</small></div></div>' + bar('Kemarahan rakyat', k.marah, k.marah >= C.LETUS ? 3 : k.marah >= C.AMARAN ? 2 : 1) + '<div>' + k.sebab.map(function (z) { return kv(z.nama, '+' + z.n); }).join('') + '</div>';
    if (k.sudah) { return h + '<p class="note">✅ Anda sudah bertindak bulan ini.</p>'; }
    return h + '<h4>Sebelum merebak</h4><div>' + op('reda:jumpa', '🎙️', 'Jumpa wakil penunjuk perasaan', ['1 AP'], 'Kemarahan ' + '−15', k.reda.jumpa) + op('reda:bantu', '💵', 'Umum bantuan segera', ['RM 0.4 bilion'], 'Kemarahan ' + '−20', k.reda.bantu) + op('reda:biar', '🙈', 'Biarkan', ['Mungkin reda sendiri'], '') + '</div>';
  }
  function darurat(k) {
    var J = M.CONFIG.JENIS, a = k.aktif, h;
    if (a) {
      h = '<div data-drt-aktif><h4>⏳ <span>' + (a.jenis === 'negara' ? 'Darurat seluruh negara' : 'Darurat negeri terjejas') + '</span></h4>' + kv('Baki', a.baki + ' bulan') + (a.jenis === 'negeri' && k.negeri ? kv('Negeri', '<span>' + esc(k.negeri) + '</span>') : '') + kv('Langkah krisis', '3 setiap mesyuarat') + (a.jenis === 'negara' ? kv('Dewan Rakyat', 'Digantung') + kv('PRU dan PRK', 'Ditangguh') : '') + kv('Populariti', '−' + Math.abs(J[a.jenis].pop) + ' sebulan') + (k.luar ? kv('Kedudukan diplomatik', '−' + Math.abs(J[a.jenis].luar) + ' sebulan') : a.jenis === 'negara' ? kv('Reputasi', '−1 sebulan') : '');
      return h + '<div>' + op('tamat', '🔓', 'Tamatkan awal', ['Percuma'], 'Reputasi +3') + op('lanjut', '🔁', 'Lanjutkan 3 bulan', ['2 AP', 'Peluang ' + a.peluang + '%'], '', a.lanjut) + '</div></div>';
    }
    return '<div data-drt-mohon><h4>🛑 <span>Permohonan darurat</span></h4><p>Pilihan terakhir. Perdana Menteri menasihati, Istana mempertimbangkan.</p>' + bar('Hubungan Istana', k.hub, 0) + '<div>' + op('mohon:negeri', '📜', 'Darurat negeri terjejas', ['3 bulan · 2 AP', 'Peluang ' + k.peluang.negeri + '%'], '', k.mohon.negeri) + op('mohon:negara', '🇲🇾', 'Darurat seluruh negara', ['6 bulan · 4 AP', 'Peluang ' + k.peluang.negara + '%', 'Dewan digantung, PRU dan PRK ditangguh'], '', k.mohon.negara) + '</div></div>';
  }
  /** Bahagian tambahan bagi PM dalam kad krisis. krisis = ada krisis aktif bukan amaran. */
  function bahagian(p) { var k = M.keadaan(p); if (!k) { return ''; } return (k.aktif || k.boleh ? darurat(k) : '') + (k.amaran ? '<div class="kn" data-drt-marah>' + marah(k) + '</div>' : ''); }
  function perlu(p) { var k = M.keadaan(p); return !!k && (k.amaran || !!k.aktif || k.boleh); }
  function bil(p) { var k = M.keadaan(p); return k && k.amaran && !k.sudah ? 1 : 0; }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-drt]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-drt').split(':'), U = W.NusaUI || {}, r;
    if (a[0] === 'mohon' && U.modal) { var ok = await U.modal({ tajuk: 'Mohon darurat?', isi: '<p>Kuasa kerajaan bertambah, tetapi Populariti turun setiap bulan. AP digunakan walaupun permohonan ditolak.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Mohon', nilai: true, kelas: 'btn--primary' }] }); if (!ok) { return; } }
    r = a[0] === 'reda' ? M.reda(a[1]) : a[0] === 'mohon' ? M.mohon(a[1]) : a[0] === 'lanjut' ? M.lanjutkan() : M.tamatkan(); if (U.toast) { U.toast(r.ok ? r.mesej : r.ralat, r.ok && r.jaya !== false ? 'ok' : 'ralat'); } if (U.render) { U.render(); }
  });
  W.NusaDaruratUI = { bahagian: bahagian, perlu: perlu, bil: bil };
})(window);
