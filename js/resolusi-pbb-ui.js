/* ==========================================================================
   Nusa Politik — js/resolusi-pbb-ui.js   (v17.30, baris 229)
   Bahagian "Malaysia di PBB" dalam kad dunia (Pejabat PM, Wisma Putra); undian 3D guna pentas js/pentas-dunia-ui.js. Atribut: data-rpb.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikResolusiPBB, S = W.MyPolitikSave; if (!D || !M || !S) { return; } var C = M.CONFIG;
  var N = { asean: 'ASEAN', oic: 'Negara OIC', barat: 'Rakan Barat', timur: 'Rakan Asia Timur', pop: 'Populariti', kedudukan: 'Kedudukan diplomatik', dagang: 'Dagangan' };
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function kes(x) { return Object.keys(x || {}).filter(function (k) { return x[k] && N[k]; }).map(function (k) { return '<span>' + N[k] + '</span> <b data-i18n-skip' + (x[k] < 0 ? ' class="neg"' : '') + '>' + (x[k] > 0 ? '+' : '−') + Math.abs(x[k]) + '</b>'; }).join(' · '); }
  function kos(B) { return [B.ap ? no(B.ap + ' AP') : '', B.dana ? '<span>RM ' + B.dana + ' juta</span>' : ''].filter(Boolean).join(' · '); }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pd3-o" data-rpb="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + (sebab ? '<span>' + esc(sebab) + '</span>' : nota) + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function meter(n, v) { return '<div class="pd3-m"><span><span>' + n + '</span><b data-i18n-skip>' + v + '%</b></span><i><i style="width:' + v + '%"></i></i></div>'; }
  function bagi(l, j) { return l.map(function (b) { return op(j + ':' + b.id, b.ikon, b.nama, no('+' + b.naik + '%') + (b.hutang ? ' · <span>mesti menyokong mereka nanti</span>' : '') + (b.id === 'lembut' ? ' · <span>kesan resolusi separuh</span>' : ''), kos(b), b.sebab); }).join(''); }
  function kad(p) {
    try {
      var k = M.keadaan(p), h; if (!k) { return ''; } h = '<h3 class="mof-h">🌐 <span>Malaysia di PBB</span></h3>' + kv('Kedudukan diplomatik', no(k.taraf + ' / 100')) + kv('Dana Wisma Putra', '<span>RM ' + k.dana + ' juta</span>') + (k.hutang ? kv('Janji undi belum dibalas', no(k.hutang)) : '');
      if (k.krisis) { h += '<div class="um-l pd-l" id="pbb-krisis"><b>🚨 <span>' + esc(k.krisis.nama) + '</span></b><small style="display:block"><span>Jawab dalam ' + k.krisis.baki + ' bulan</span></small></div>' + k.krisis.jawab.map(function (j) { return op('krisis:' + j.id, j.ikon, j.nama, kes(j.kesan), kos(j), j.sebab); }).join(''); }
      if (k.usul) { h += '<h4 class="pd-h">⚖️ <span>Majlis Keselamatan</span></h4><div class="um-l pd-l"><b>' + k.usul.ikon + ' <span>' + esc(k.usul.nama) + '</span></b><small style="display:block"><span>Undi dalam ' + k.usul.baki + ' bulan</span> · <span>Lulus jika 9 daripada 15 undi dan tiada veto</span></small></div>' + (k.usul.veto ? kv(no(k.usul.veto), '⛔ <span>mengugut veto</span>') : '') + (k.usul.hutang ? '<p class="note">🤝 <span>Negara yang menyokong anda meminta undi balas. Jika tidak disokong: Kedudukan −4.</span></p>' : '') + op('majlis:sokong', '✅', 'Sokong', kes(k.usul.sokong)) + op('majlis:kecuali', '⚪', 'Berkecuali', kes({ kedudukan: -1 })) + op('majlis:bantah', '❌', 'Bantah', kes(k.usul.bantah)); }
      h += '<h4 class="pd-h">✍️ <span>Resolusi Malaysia</span></h4>';
      if (k.res) { h += '<p style="margin:2px 0"><b>' + k.res.def.ikon + ' <span>' + k.res.def.nama + '</span></b></p>' + meter('Anggaran sokongan', k.res.sok) + kv('Undian dalam', '<span>' + k.res.baki + ' bulan</span>') + '<p class="note">Kira-kira 67% diperlukan untuk lulus.</p>' + bagi(k.res.buat, 'res'); }
      else if (k.semakRes === 'Sekali setahun.') { h += '<p class="note">Resolusi tahun ini sudah dikemukakan.</p>'; } else { h += '<p class="note"><span>Malaysia menulis usul sendiri, sekali setahun.</span> <span>Jika lulus: Kedudukan +' + C.RES.lulus.kedudukan + ', IP +' + C.RES.lulus.ip + '.</span></p>' + M.RESOLUSI.map(function (z) { return op('kemuka:' + z.id, z.ikon, z.nama, kes(z.kesan), kos(C.RES), k.semakRes); }).join(''); }
      h += '<h4 class="pd-h">🪑 <span>Kerusi Majlis Keselamatan</span></h4>';
      if (!k.kerusi) { h += '<p class="note">Kerusi tidak tetap selama 2 tahun. Kempen 12 bulan, perlu 129 daripada 193 undi.</p>' + op('tanding', '🪑', 'Bertanding kerusi', '<span>Kedudukan diplomatik 60 ke atas</span>', kos(C.KERUSI), k.semakKerusi); }
      else if (k.kerusi.fasa === 'kempen') { h += meter('Anggaran sokongan', k.kerusi.sok) + kv('Anggaran undi', no(k.kerusi.undi + ' / ' + C.KERUSI.perlu)) + kv('Pesaing', no(k.kerusi.lawan)) + kv('Undian dalam', '<span>' + k.kerusi.baki + ' bulan</span>') + bagi(k.kerusi.buat, 'kerusi'); }
      else { h += kv('✅ <span>Malaysia ialah anggota</span>', '<span>Baki ' + k.kerusi.baki + ' bulan</span>') + (k.usul ? '' : '<p class="note">Tiada usul untuk diundi sekarang.</p>'); }
      if (k.rekod.length) { h += '<details class="pg-det"><summary>📜 <span>Rekod Malaysia di PBB</span></summary>' + k.rekod.slice().reverse().map(function (z) { return kv(no(z.t) + ' · <span>' + esc(z.n) + '</span>', (z.ok ? '✅' : '❌') + (/^\d/.test(z.v) ? ' ' + no(z.v) : '')); }).join('') + '</details>'; }
      return h;
    } catch (e) { return ''; }
  }
  /** Selepas bulan baharu: undian resolusi dalam pentas PBB 3D. */
  async function selepasBulan() {
    var P = W.NusaPentasDunia, h = P && P.pentas && P.guna() ? M.ambilHasil() : null; if (!h) { return; }
    await P.pentas({ tajuk: 'Undian di PBB', kepala: '🗳️ <span>Undian di PBB</span>', data: { jenis: 'undi', kira: h.kira }, kad: function () { return '<h3>' + (h.lulus ? '✅ <span>Usul diluluskan</span>' : '❌ <span>Usul gagal</span>') + '</h3><p class="note">' + h.ikon + ' <span>' + esc(h.nama) + '</span></p><div class="pd3-3"><div><small>Undi setuju</small><b data-i18n-skip>' + h.kira.s + '</b></div><div><small>Undi bantah</small><b data-i18n-skip>' + h.kira.b + '</b></div><div><small>Berkecuali</small><b data-i18n-skip>' + h.kira.k + '</b></div></div><h4>Kesan pada Malaysia</h4><p class="pd3-k">' + kes(h.kesan) + '</p><button type="button" class="btn btn--primary btn--block" data-pd3="tutup">Teruskan</button>'; }, tindak: function () { /* tiada */ } });
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-rpb]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-rpb').split(':'), r;
    r = a[0] === 'kemuka' ? M.kemuka(a[1]) : a[0] === 'tanding' ? M.tanding() : a[0] === 'majlis' ? M.undiMajlis(a[1]) : a[0] === 'krisis' ? M.jawabKrisis(a[1]) : M.buat(a[0], a[1]); if (a[0] === 'majlis' && r.ok && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaResolusiPBB = { kad: kad, selepasBulan: selepasBulan };
})(window);
