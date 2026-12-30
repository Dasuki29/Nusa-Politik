/* ==========================================================================
   Nusa Politik — js/parti-tamat-ui.js   (v16.81, mockup v16-parti-sendiri-2 dipersetujui)
   Bahagian "Masa depan parti" dalam kad parti sendiri: tukar logo, serah kepada Timbalan, bubarkan. Logik: js/parti-tamat.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var T = W.MyPolitikPartiTamat, M = W.MyPolitikPartiSendiri, S = W.MyPolitikSave, D = W.document, d = null, alasan = 'gabung', muat = false; if (!T || !M || !S) { return; } var C = T.CONFIG;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(t) { return '<span data-i18n-skip data-jenama-skip>' + esc(t) + '</span>'; }
  function U() { return W.NusaUI || {}; }
  function pil(a, on, t, kn, nota, mati) { return '<button type="button" class="pse-o" data-ptm="' + a + '"' + (on == null ? '' : ' aria-pressed="' + !!on + '"') + (mati ? ' disabled' : '') + '><b>' + t + '</b>' + (kn ? '<em>' + kn + '</em>' : '') + (nota ? '<small>' + nota + '</small>' : '') + '</button>'; }
  function br(a, b, neg) { return '<p class="pse-r"><span>' + a + '</span><b' + (neg ? ' class="ptm-n"' : '') + '>' + b + '</b></p>'; }
  function tn(n) { return n > 0 ? '+' + n : n < 0 ? '−' + Math.abs(n) : '0'; }
  function rm(n) { return 'RM ' + n.toLocaleString('en'); }
  function bahagian(p) {
    if (!T.presiden(p)) { return ''; } var eL = T.semakLogo(p), eS = T.semakSerah(p), eB = T.semakBubar(p);
    return '<h3>Masa depan parti</h3><div data-ptm-bhg>' + pil('logo', null, '🎨 <span>Tukar logo</span>', C.LOGO.ap + ' AP', eL ? esc(eL) : 'Sekali setiap 2 tahun', !!eL) + pil('serah', null, '🚪 <span>Serah parti dan keluar</span>', C.SERAH.ap + ' AP', eS ? esc(eS) : 'Timbalan menjadi Presiden', !!eS) + pil('bubar', null, '🗑️ <span>Bubarkan parti</span>', C.BUBAR.ap + ' AP', eB ? esc(eB) : 'Perlu undian mesyuarat khas', !!eB) + '</div>';
  }
  /* ---------- logo ---------- */
  function edLogo() {
    var x = S.loadPlayer().partiSendiri, dk = T.bakiPRU(S.loadPlayer()) < C.LOGO.dekat;
    var h = '<div class="ptm-lg"><img class="pse-logo" src="' + esc(x.logo || M.logoURI(x)) + '" alt="Logo sekarang" data-netral><b aria-hidden="true">→</b><img class="pse-logo" src="' + esc(T.gambarLogo(x, d)) + '" alt="Logo baharu" data-netral></div><div class="pse-2">' + pil('muat:0', !muat, 'Reka') + pil('muat:1', muat, 'Muat naik') + '</div>';
    function grid(k, l, f) { return '<div class="pse-g">' + l.map(function (s, i) { return '<button type="button" data-ptm="s:' + k + ':' + i + '" aria-pressed="' + (d[k] === i) + '" aria-label="' + f(s, i)[0] + '"><svg viewBox="0 0 100 100" fill="#111" aria-hidden="true">' + f(s, i)[1] + '</svg></button>'; }).join('') + '</div>'; }
    function warna(k, l) { return '<div class="pse-w">' + l.map(function (w, i) { return '<button type="button" data-ptm="s:' + k + ':' + i + '" aria-pressed="' + (d[k] === i) + '" aria-label="' + w[1] + '" style="background:' + w[0] + '"></button>'; }).join('') + '</div>'; }
    if (muat) { h += '<p class="note"><span>PNG atau JPG.</span> <span>Gambar dikecilkan dan disimpan dalam peranti anda sahaja.</span></p><label class="btn btn--gold btn--block pse-fail">🖼️ <span>Pilih gambar</span><input type="file" accept="image/png,image/jpeg" data-ptm-gambar></label>' + (d.g ? '<button type="button" class="btn btn--ghost btn--block" data-ptm="buang">Buang gambar</button>' : ''); }
    else { h += '<h3>Simbol</h3>' + grid('i', M.SIMBOL, function (s) { return [s[0], s[1].replace(/@/g, '#111')]; }) + '<h3>Bentuk</h3>' + grid('b', M.BENTUK, function (s, i) { return [['Bulat', 'Segi empat', 'Perisai', 'Heksagon'][i], s]; }); }
    return h + '<h3>Warna parti</h3>' + warna('w1', M.WARNA) + (muat ? '' : '<div style="height:8px"></div>' + warna('w2', M.WARNA_S)) + br('Kos', C.LOGO.ap + ' AP · ' + rm(C.LOGO.myr)) + (dk ? br('PRU kurang 12 bulan lagi', 'Kekuatan ' + tn(C.LOGO.kekuatan), true) : '');
  }
  function segar(f) { var k = D.querySelector('[data-ptm-ed]'); if (!k) { return; } k.innerHTML = edLogo(); var b = f && k.querySelector('[data-ptm="' + f + '"]'); if (b) { b.focus({ preventScroll: true }); } }
  async function bukaLogo() {
    var x = S.loadPlayer().partiSendiri; d = T.bersih(x, {}); muat = false; if (/^data:image\/(jpeg|png)/.test(x.logo || '')) { d.g = x.logo; muat = true; }
    var y = await U().modal({ tajuk: '🎨 Logo baharu', isi: '<div class="pse" data-ptm-ed>' + edLogo() + '</div>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Guna logo ini', nilai: true, kelas: 'btn--gold' }] }); if (y) { lapor(T.tukarLogo(d)); }
  }
  function bacaGambar(f) {
    if (!f || !/^image\/(png|jpeg)$/.test(f.type)) { U().toast('Pilih fail PNG atau JPG.', 'ralat'); return; } var u = W.URL.createObjectURL(f), im = new W.Image();
    im.onload = function () { W.URL.revokeObjectURL(u); if (!d) { return; } var c = D.createElement('canvas'), g = c.getContext('2d'), n = 200, q = 0.88, s, k = Math.min(n / im.width, n / im.height); c.width = c.height = n; g.fillStyle = '#fff'; g.fillRect(0, 0, n, n); g.drawImage(im, (n - im.width * k) / 2, (n - im.height * k) / 2, im.width * k, im.height * k); do { s = c.toDataURL('image/jpeg', q); q -= 0.12; } while (!M.sahGambar(s) && q > 0.2); if (!M.sahGambar(s)) { U().toast('Gambar ini tidak dapat digunakan.', 'ralat'); return; } d.g = s; segar(); };
    im.onerror = function () { W.URL.revokeObjectURL(u); U().toast('Gambar ini tidak dapat dibaca.', 'ralat'); }; im.src = u;
  }
  /* ---------- bubar dan serah ---------- */
  function isiBubar() {
    var p = S.loadPlayer(), k = T.kesan(p), n = T.sokongan(p, alasan), B = C.BUBAR, A = C.ALASAN;
    return (k.kerusi.length ? br('Kerusi anda', 'Kekal, sebagai Bebas') : '') + (k.wakil ? br('Wakil rakyat parti', '<span data-i18n-skip>' + k.bebas + '</span> <span>Bebas</span>, <span data-i18n-skip>' + k.pindah + '</span> <span>ke parti lain</span>') : '') + br('Dana parti', 'Didermakan') + (k.kerajaan ? br('Jawatan kerajaan', 'Hilang', true) : '') + br('Reputasi', tn(B.reputasi + A[alasan].rep), true) + br('Akar Umbi', tn(B.akar), true) +
      (k.kerusi.length ? '<p class="note">Perkara 49A tidak mengosongkan kerusi apabila parti dibubarkan.</p>' : '') + '<h3>Alasan anda</h3>' + Object.keys(A).map(function (id) { return pil('a:' + id, alasan === id, A[id].ikon + ' <span>' + A[id].nama + '</span>', '', A[id].ket); }).join('') +
      '<p class="pse-r"><span>Sokongan dijangka</span><b data-i18n-skip>' + n + '%</b></p><div class="pse-m"><i style="width:' + n + '%;background:' + (n >= B.perlu ? '#0F6B3E' : '#C8102E') + '"></i></div><p class="note"><span>Perlu ' + B.perlu + '%.</span> <span>Jika kalah: Kekuatan ' + tn(B.gagal) + ', cuba semula selepas ' + B.jeda + ' bulan.</span></p>';
  }
  async function bukaBubar() {
    var y = await U().modal({ tajuk: '🗑️ Bubarkan parti?', isi: '<div class="pse" data-ptm-bubar>' + isiBubar() + '</div>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Panggil mesyuarat khas', nilai: true, kelas: 'btn--danger' }] }); if (!y) { return; }
    var r = T.bubar(alasan); if (!r.ok || !r.lulus) { lapor(r, r.ok ? 'ralat' : ''); return; } kunci(); await haluan(r.mesej, true);
  }
  async function bukaSerah() {
    var p = S.loadPlayer(), t = T.timbalan(p), k = T.kesan(p);
    var y = await U().modal({ tajuk: '🚪 Serah kepada Timbalan?', isi: '<div class="pse"><p class="pse-o ptm-t"><b>👤 ' + sk(t.nama) + '</b><small><span>Timbalan Presiden</span> · <span>Kesetiaan</span> <span data-i18n-skip>' + t.setia + '</span></small></p>' + (k.kerusi.length ? br('Kerusi anda', 'Dikosongkan, PRK diadakan', true) : '') + (k.kerajaan ? br('Jawatan kerajaan', 'Hilang', true) : '') + br('Parti lama', 'Kekal bertanding') + br('Hubungan', t.setia >= C.SERAH.setia ? 'Mesra' : 'Menjadi lawan', t.setia < C.SERAH.setia) + br('Akar Umbi', tn(C.SERAH.akar), true) + '<p class="note">Perkara 49A: wakil rakyat yang keluar parti sendiri kehilangan kerusi.</p></div>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Serah dan keluar', nilai: true, kelas: 'btn--danger' }] }); if (!y) { return; }
    var r = T.serah(); if (!r.ok) { lapor(r); return; } kunci(); await haluan(r.mesej, false);
  }
  function kunci() { if (W.MyPolitikUndo && W.MyPolitikUndo.kunci) { W.MyPolitikUndo.kunci(); } }
  async function haluan(mesej, bubar) {
    var v = await U().modal({ tajuk: '🧭 Haluan seterusnya', isi: '<div class="pse"><p>' + esc(mesej) + '</p>' + br('Kekal sebagai Bebas', 'Pejabat Khidmat') + br('Sertai parti lain', bubar ? 'IP +' + C.SERTAI.ip + ' dalam ' + C.SERTAI.bulan + ' bulan' : 'Bila-bila masa') + br('Tubuh parti baharu', 'Selepas ' + C.BAHARU + ' bulan') + '</div>', butang: [{ label: 'Sertai parti lain', nilai: 'profil:kerjaya' }, { label: 'Kekal Bebas', nilai: 'tindakan:kawasan', kelas: 'btn--gold' }] });
    try { W.sessionStorage.setItem('nusa-ptm', v || 'tindakan:kawasan'); } catch (e) { /* abai */ } W.location.reload();
  }
  function lapor(r, j) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, j || (r.ok ? 'ok' : 'ralat')); } if (U().render) { U().render(); } }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-ptm]') : null; if (!b || b.disabled) { return; } var v = b.getAttribute('data-ptm'), a = v.split(':');
    if (a[0] === 'logo') { bukaLogo(); } else if (a[0] === 'bubar') { bukaBubar(); } else if (a[0] === 'serah') { bukaSerah(); }
    else if (a[0] === 's' && d) { d[a[1]] = Number(a[2]); if (a[1] !== 'w1') { delete d.g; } segar(v); } else if (a[0] === 'muat' && d) { muat = a[1] === '1'; if (!muat) { delete d.g; } segar(v); } else if (a[0] === 'buang' && d) { delete d.g; segar(); }
    else if (a[0] === 'a') { alasan = a[1]; var k = D.querySelector('[data-ptm-bubar]'); if (k) { k.innerHTML = isiBubar(); var f = k.querySelector('[data-ptm="' + v + '"]'); if (f) { f.focus({ preventScroll: true }); } } }
  });
  D.addEventListener('change', function (ev) { var t = ev.target; if (t && t.hasAttribute && t.hasAttribute('data-ptm-gambar')) { bacaGambar(t.files && t.files[0]); } });
  W.addEventListener('load', function () { var v = null; try { v = W.sessionStorage.getItem('nusa-ptm'); W.sessionStorage.removeItem('nusa-ptm'); } catch (e) { /* abai */ } if (!v) { return; } setTimeout(function () { var a = v.split(':'); if (U().gotoTab) { U().gotoTab(a[0]); } var f = a[0] === 'profil' ? U().subProfil : U().subTindakan; if (f) { f(a[1], true); } }, 600); });
  W.NusaPartiTamatUI = { bahagian: bahagian };
})(window);
