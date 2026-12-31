/* ==========================================================================
   Nusa Politik — js/panduan-ui.js   (v17.30, baris 227)
   Kad "Panduan 12 bulan pertama" di atas tab Tindakan. Atribut: data-pdn.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikPanduan, S = W.MyPolitikSave; if (!D || !M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function no(s) { return '<span data-i18n-skip>' + s + '</span>'; }
  function btn(a, l, k) { return '<button type="button" class="btn btn--sm ' + (k || '') + '" data-pdn="' + a + '">' + l + '</button>'; }
  /** Ayat dengan istilah yang boleh ditekan: setiap bahagian diterjemah berasingan. */
  function ayat(t) { var l = M.ISTILAH; return t.split(/(\{\w+\})/).map(function (z) { var m = /^\{(\w+)\}$/.exec(z), i = m && l.filter(function (q) { return q.id === m[1]; })[0]; return i ? '<button type="button" class="pdn-i" data-pdn="istilah:' + i.id + '">' + i.nama + '</button>' : z.trim() ? '<span>' + z.trim() + '</span>' : ''; }).join(' ').replace(/<\/button> <span>\./g, '</button><span>.').replace(/<\/button> <span>,/g, '</button><span>,'); }
  function kad(p) {
    try {
      var k = M.keadaan(p); if (!k) { return ''; } var h = '<section class="card pdn" id="kad-panduan"><p class="pdn-a"><span>🧭 <span>Panduan 12 bulan pertama</span></span><b data-i18n-skip>' + k.n + ' / ' + k.jumlah + '</b></p><i class="pdn-bar" aria-hidden="true"><i style="width:' + Math.round(k.n / k.jumlah * 100) + '%"></i></i>';
      if (k.fasa === 'tamat') { return h + '<h3>🎓 <span>Anda sudah tamat panduan</span></h3><p class="note">Dua belas tugasan selesai. Selamat berjuang.</p>' + btn('tutup', 'Tutup', 'btn--gold') + '</section>'; }
      if (k.fasa === 'tunggu') { return h + '<p class="note" style="margin:6px 0 0">✅ <span>Tugasan bulan ini selesai.</span> <span>Tugasan seterusnya bulan depan:</span> <b>' + k.tugas.nama + '</b></p></section>'; }
      return h + '<h3>' + k.tugas.ikon + ' <span>' + k.tugas.nama + '</span></h3><p class="pdn-t">' + ayat(k.tugas.teks) + '</p><div class="pdn-b">' + (k.siap ? btn('tuntut', 'Selesai: ambil IP +' + M.IP, 'btn--gold') : btn('buka', '⚡ <span>Bawa saya ke sana</span>', 'btn--gold')) + btn('istilah', '💡 <span>Istilah</span>', 'btn--ghost') + btn('langkau', 'Langkau', 'btn--ghost') + btn('tutup', 'Tutup panduan', 'btn--ghost') + '</div></section>';
    } catch (e) { return ''; }
  }
  function pergi(ke) {
    var a = ke.split(':'), N = U(); if (!N.gotoTab) { return; } N.gotoTab(a[0]); if (a[0] === 'profil' && N.subProfil) { N.subProfil(a[1], true); } else if (a[0] === 'tindakan' && N.subTindakan) { N.subTindakan(a[1]); }
    W.setTimeout(function () { var x = D.getElementById('panel-' + a[0]); if (x) { x.scrollIntoView({ block: 'start' }); } }, 120);
  }
  function istilah(id) { var l = M.ISTILAH.slice(); if (id) { l.sort(function (a, b) { return (b.id === id) - (a.id === id); }); } return U().modal({ tajuk: '💡 Istilah permainan', isi: l.map(function (z) { return '<p style="margin:0 0 8px"><b>' + z.nama + '</b><br><span>' + z.maksud + '</span></p>'; }).join(''), butang: [{ label: 'Tutup', nilai: null }] }); }
  async function buat(v) {
    var a = v.split(':'), r; if (a[0] === 'istilah') { istilah(a[1]); return; } if (a[0] === 'semula') { r = M.bukaSemula(); if (r.ok) { pergi('tindakan:utama'); } }
    else if (a[0] === 'buka') { r = M.buka(); if (r.ok) { pergi(r.ke); } } else if (a[0] === 'tuntut') { r = M.tuntut(); } else if (a[0] === 'langkau') { r = M.langkau(); } else { r = M.tutup(); }
    if ((r.mesej || !r.ok) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-pdn]') : null; if (b && !b.disabled) { buat(b.getAttribute('data-pdn')); } });
  var st = D.createElement('style');
  st.textContent = '.pdn{border-color:var(--gold,#f5b400)}.pdn-a{display:flex;justify-content:space-between;margin:0;font-weight:700;font-size:.85rem}.pdn-bar{display:block;height:9px;margin:5px 0 8px;border:2px solid var(--border,#111);border-radius:6px;overflow:hidden;background:var(--bg-elev-2,#e8e4da)}.pdn-bar>i{display:block;height:100%;background:#2e9e5b}.pdn h3{margin:0 0 2px;font-size:1.05rem}.pdn-t{margin:0 0 8px}.pdn-b{display:flex;flex-wrap:wrap;gap:6px}.pdn-i{padding:0;border:0;border-bottom:2px dotted currentColor;background:none;color:inherit;font:inherit;font-weight:700;cursor:pointer}';
  D.head.appendChild(st);
  W.NusaPanduanUI = { kad: kad, buat: buat };
})(window);
