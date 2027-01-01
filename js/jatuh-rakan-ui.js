/* ==========================================================================
   Nusa Politik — js/jatuh-rakan-ui.js   (v16.68, maklum balas baris 190)
   Kad "Rakan gabungan" (Tindakan › Parti): pilih sasaran dan matlamat, kempen senyap, jawapan apabila terbongkar, usul singkir dan keputusan.
   Logik: js/jatuh-rakan.js. Gaya butang dikongsi dengan js/pentas-dunia-ui.js (.pd3-o, .pd3-m).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikJatuhRakan, S = W.MyPolitikSave, D = W.document, pilih = ''; if (!M || !S) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function t(s) {   // "Hubungan 63": label dan nombor diasingkan supaya kamus tidak perlu templat umum
    var m = /^(Hubungan|Kekuatan) ([+\-−]?\d+)$/.exec(s); return m ? '<span><span>' + m[1] + '</span> ' + sk(m[2]) + '</span>' : '<span>' + esc(s) + '</span>';
  }
  function sk(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function nm(k) { return sk(k === 'GERAKAN' ? 'Gerakan' : k); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function tanda(n) { return (n > 0 ? '+' : '−') + Math.abs(n); }
  function pc(n) { return Math.round(n * 100) + '%'; }
  function meter(l, papar, v) { return '<div class="pd3-m"><span>' + t(l) + '<b data-i18n-skip>' + papar + '</b></span><i><i style="width:' + Math.max(0, Math.min(100, v)) + '%"></i></i></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab, on) { return '<button type="button" class="pd3-o" data-jr="' + a + '"' + (sebab ? ' disabled' : '') + (on === undefined ? '' : ' aria-pressed="' + !!on + '"' + (on ? ' style="background:var(--pilih, #FFF1A8);color:var(--pilih-t, #111)"' : '')) + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota.concat(sebab && sebab.trim() ? [sebab] : []).map(t).join(' · ') + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function ap(n) { return '<span data-i18n-skip>' + n + ' AP</span>'; }
  function h4(s) { return '<h4 class="pd-h">' + s + '</h4>'; }
  var HASIL = { lemah: '📉 Kempen selesai', rampas: '💺 Kuota kerusi dirampas', singkir: '🚪 Disingkirkan daripada gabungan', gagal: '❌ Usaha gagal', bongkar: '📰 Kempen terbongkar', batal: '↩️ Kempen dibatalkan' };

  function isi(p, k) {
    var x = k.x, z = k.sasaran, h = '';
    if (!x) {
      if (k.mula.am) { return '<p class="note">' + t(k.mula.am) + '</p>'; } if (!k.rakan.some(function (r) { return r.kod === pilih; })) { pilih = k.rakan[0] ? k.rakan[0].kod : ''; }
      h = '<p class="note">Lemahkan, rampas kerusi atau singkirkan parti rakan. Kerajaan anda sendiri boleh tumbang.</p>' + k.rakan.map(function (r) { return op('pilih:' + r.kod, '🏳️', nm(r.kod), [r.n + ' kerusi', 'Kekuatan ' + r.kuat], t('Hubungan ' + r.hub), '', r.kod === pilih); }).join('') + h4('Apa anda mahu?');
      return h + op('mula:lemah', '📉', 'Lemahkan', ['Mereka hilang kerusi pada PRU akan datang'], '', k.mula.lemah) + op('mula:rampas', '💺', 'Rampas kerusi', ['Kuota mereka berpindah kepada parti anda'], '', k.mula.rampas) + op('mula:singkir', '🚪', 'Singkirkan', ['Mereka keluar daripada gabungan'], '', k.mula.singkir) + '<p class="note">Satu sasaran sahaja setiap penggal.</p>';
    }
    if (x.fasa === 'kempen') {
      h = '<div class="pd3-h"><h3>🤫 ' + nm(z.kod) + '</h3>' + t('Langkah ' + x.n + ' / ' + C.LANGKAH) + '</div>' + meter('Kekuatan mereka', z.kuat0 + ' → ' + z.kuat, z.kuat) + meter('Risiko terkumpul', pc(x.risiko), x.risiko * 100) + (x.matlamat === 'rampas' ? kv('Peluang rampas kerusi', '<span data-i18n-skip>' + pc(k.rampas) + '</span>') : '') + h4('Langkah bulan ini'); var T = C.TINDAK;
      h += [['serang', '📰', 'Serang prestasi mereka'], ['pikat', '🤝', 'Pikat ketua bahagian mereka'], ['masuk', '🗺️', 'Masuk kawasan mereka']].map(function (a) { var q = T[a[0]]; return op('langkah:' + a[0], a[1], a[2], ['Kekuatan ' + tanda(q.kuat), 'Risiko terbongkar ' + pc(q.risiko)].concat(q.undi ? ['Undi anda +' + q.undi] : []), ap(q.ap), k.langkah[a[0]]); }).join(''); return h + '<button type="button" class="btn btn--block" data-jr="henti">Berhenti</button>';
    }
    if (x.fasa === 'bongkar') {
      var B = C.BONGKAR; return '<div class="banner banner--warn"><strong>📰 Anda dituduh menikam rakan sendiri</strong><span>Kempen anda terhadap parti rakan tersebar dalam berita.</span></div>' + op('jawab:maaf', '🙇', 'Minta maaf secara terbuka', ['Hubungan +' + B.maaf.hub, 'Reputasi ' + tanda(B.maaf.rep), 'Kempen tamat']) + op('jawab:nafi', '🤐', 'Nafikan', [pc(B.nafi.percaya) + ' orang percaya', 'Jika gagal: kempen tamat']) + op('jawab:teruskan', '😤', 'Mengaku dan teruskan', ['Akar Umbi +' + B.teruskan.akar, 'Hubungan ' + tanda(B.teruskan.hub)]);
    }
    if (x.fasa === 'undi') {
      var u = k.undian, q = k.kira, c = x.cuba || {}; h = '<h3>🗳️ <span>Singkirkan</span> ' + nm(z.kod) + '?</h3>' + kv('Wakil parti anda', t(u.sendiri + ' undi')) + u.lain.map(function (r) { return kv(nm(r.kod), t(r.undi + ' undi') + ' · ' + t('Peluang ' + pc(r.peluang))); }).join('') + meter('Sokongan dijangka', u.dijangka + ' / ' + u.perlu, u.dijangka / u.perlu * 100) + '<p class="note">' + t('Perlu ' + u.perlu + ' daripada ' + u.jumlah + ' undi (dua pertiga).') + '</p>';
      if (u.lain.length) { h += h4('Pujuk rakan lain') + u.lain.map(function (r) { return op('janji:' + r.kod, '💺', '<span>Janji 2 kerusi kepada</span> ' + nm(r.kod), r.janji ? ['Sudah dijanjikan'] : ['Sokongan +' + pc(C.UNDI.janji)], ap(C.JANJI.ap), r.janji ? ' ' : (Number(p.ap) || 0) < C.JANJI.ap ? 'AP tidak mencukupi.' : ''); }).join(''); }
      h += h4('⚠️ Jika mereka keluar') + kv('Kerusi gabungan sekarang', sk(q.kini)) + kv('Selepas mereka keluar', sk(q.selepas), q.hilang) + kv('Majoriti', sk(112)) + (q.hilang ? '<p class="note neg"><b>Kerajaan anda hilang majoriti.</b></p>' : '');
      if (q.kerajaan) { h += op('selamat:ganti', '🤝', 'Cari rakan ganti dahulu', ['Pujuk gabungan lain menyertai kerajaan'], ap(C.GANTI.ap), c.ganti ? 'Sudah dicuba.' : '') + op('selamat:bebas', '🧲', 'Pujuk wakil Bebas', ['Sehingga 4 kerusi', 'Peluang ' + pc(C.BEBAS.peluang)], ap(C.BEBAS.ap), c.bebas ? 'Sudah dicuba.' : ''); }
      return h + '<div class="pd3-b"><button type="button" class="btn btn--sm" data-jr="henti">Berhenti</button><button type="button" class="btn btn--sm btn--primary" data-jr="bentang">Bentang usul</button></div>';
    }
    h = '<h3>' + t(HASIL[x.hasil] || '') + '</h3>' + kv('Sasaran', nm(x.sasaran)); if (x.kira) { h += kv('Undian', t(x.kira.dapat + ' daripada ' + x.kira.jumlah + ' undi')); } if (x.nKeluar) { h += kv('Kerusi mereka', t(x.nKeluar + ' kerusi kini bebas')) + kv('Balasan mereka', t(x.balas === 'lawan' ? 'Bekerjasama dengan lawan anda' : 'Bertanding di kerusi anda')); }
    return h + '<p class="note">Kesannya kekal sehingga PRU akan datang.</p>';
  }
  function kad(p) { try { var k = M.keadaan(p); if (!k || !k.rakan.length && k.mula.am === '') { return ''; } return '<details class="card jr-kad"' + (k.x && k.x.fasa !== 'tamat' ? ' open' : '') + '><summary class="card__title">🎯 <span>Jatuhkan rakan gabungan</span></summary>' + isi(p, k) + '</details>'; } catch (e) { return ''; } }
  function toast(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, !r.ok ? 'ralat' : r.bongkar || r.jatuh ? 'ralat' : r.jaya === false || r.lulus === false || r.terus === false ? 'info' : 'ok'); } }
  function rawak() { if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-jr]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-jr').split(':'), r;
    if (a[0] === 'pilih') { pilih = a[1]; } else if (a[0] === 'mula') { r = M.mula(pilih, a[1]); } else if (a[0] === 'langkah') { r = M.langkah(a[1]); rawak(); } else if (a[0] === 'jawab') { r = M.jawab(a[1]); rawak(); } else if (a[0] === 'henti') { r = M.henti(); } else if (a[0] === 'janji') { r = M.janji(a[1]); } else if (a[0] === 'selamat') { r = M.selamat(a[1]); rawak(); }
    else if (a[0] === 'bentang') {
      var q = M.keadaan(S.loadPlayer()).kira, ya = await U().modal({ tajuk: '🚪 Bentang usul singkir?', isi: '<p>' + t(q.hilang ? 'Jika usul lulus, kerajaan anda hilang majoriti dan jawatan anda dilucutkan.' : 'Keputusan ini tidak boleh ditarik balik.') + '</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Bentang usul', nilai: true, kelas: 'btn--primary' }] }); if (!ya) { return; }
      r = M.bentang(); rawak(); if (r.ok) { var J = C.JAYA; await U().modal({ tajuk: r.lulus ? '🚪 Usul lulus' : '❌ Usul gagal', isi: kv('Undian', t(r.kira.dapat + ' daripada ' + r.kira.jumlah + ' undi')) + (r.lulus ? kv('Kerusi mereka', t(r.n + ' kerusi kini bebas')) + kv('Hubungan gabungan', sk(tanda(J.hub)), 1) + kv('Populariti', sk(tanda(J.pop)), 1) + (r.jatuh ? '<div class="banner banner--warn"><strong>Kerajaan anda tumbang</strong><span>' + (r.bubar ? 'Parlimen dibubarkan. Pilihan raya mengejut.' : 'Parti anda kini pembangkang.') + '</span></div>' : '') : kv('Hubungan gabungan', sk(tanda(C.GAGAL.hub)), 1) + kv('Reputasi', sk(tanda(C.GAGAL.rep)), 1)), butang: [{ label: 'Teruskan', nilai: true, kelas: 'btn--primary' }] }); if (r.peristiwa && r.peristiwa.length && U().lapor) { U().lapor(r.peristiwa); } r = null; }
    }
    if (r) { toast(r); } if (U().render) { U().render(); }
  });
  var st = D.createElement('style'); st.textContent = '.jr-kad>summary{cursor:pointer;margin:0}.jr-kad[open]>summary{margin-bottom:8px}.jr-kad h3{margin:4px 0;font-size:1.02rem}'; D.head.appendChild(st);
  W.NusaJatuhRakanUI = { kad: kad };
})(window);
