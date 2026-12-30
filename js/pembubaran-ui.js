/* ==========================================================================
   Nusa Politik — js/pembubaran-ui.js   (v16.75, maklum balas baris 214)
   Kad "Pulangkan mandat": siapa boleh minta, kesediaan parti, pujuk PM, perkenan Istana, pilihan raya serentak, kesan mandat.
   Tindakan › Kerajaan (PM, ketua kerajaan negeri) atau Tindakan › Parti (Presiden, Timbalan Presiden, pembangkang). Logik: js/pembubaran.js.
   Gaya butang dikongsi dengan js/pentas-dunia-ui.js (.pd3-o, .pd3-m).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPembubaran, S = W.MyPolitikSave, D = W.document, hujah = 'popular', tolak = {}, buka = false, simpanan = {}; if (!M || !S) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function tanda(n) { return (n > 0 ? '+' : '−') + Math.abs(n); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function meter(l, n) { return '<div class="pd3-m"><span>' + t(l) + '<b data-i18n-skip>' + n + '%</b></span><i><i style="width:' + Math.max(0, Math.min(100, n)) + '%"></i></i></div>'; }
  function h4(s) { return '<h4 class="pd-h">' + s + '</h4>'; }
  function op(a, ikon, nama, nota, kanan, mati, on) { return '<button type="button" class="pd3-o" data-pbr="' + a + '"' + (mati ? ' disabled' : '') + (on === undefined ? '' : ' aria-pressed="' + !!on + '"' + (on ? ' style="background:var(--pilih, #FFF1A8);color:var(--pilih-t, #111)"' : '')) + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function baris(ikon, nama, nota, kanan, on) { return '<div class="pd3-o pbr-b' + (on ? ' is-on' : '') + '"><i aria-hidden="true">' + ikon + '</i><span><b>' + t(nama) + '</b><small>' + t(nota) + '</small></span><em>' + t(kanan) + '</em></div>'; }
  function sedia(p) { var q = p.id + '|' + p.tahun + '|' + p.bulan + '|' + (p.kerusiNasional ? p.kerusiNasional.parti : ''); if (simpanan.q !== q) { simpanan = { q: q, v: M.sedia(p) }; } return simpanan.v; }

  function istana(k) {
    return '<div class="pbr-is"><i aria-hidden="true">👑</i><div><small>ISTANA</small><b>Permohonan pembubaran dipertimbangkan</b><p>Keputusan pada bulan hadapan.</p></div></div>' + kv('Peluang diperkenan', sk(k.istana + '%')) + kv('Mandat sudah berjalan', t(k.mandat + ' bulan')) +
      '<p class="note">Peluang rendah jika penggal masih baharu, negara dalam krisis atau kerajaan hilang majoriti.</p>' + (/^(pm|mb)$/.test(k.mohon.cara) ? h4('Jika tidak diperkenankan') + kv('Reputasi', sk(tanda(C.ISTANA.reputasi)), 1) + kv('Penggal', 'Diteruskan') : '');
  }
  function tarikh(p, k) {
    var h = '<div class="banner"><strong>👑 Istana memperkenan pembubaran</strong><span>Umumkan tarikh pilihan raya dalam bulan ini.</span></div>'; if (k.mohon.jenis === 'pru') {
      var l = M.negeri(p), T = { setuju: 'Sekutu · Setuju', tolak: 'Pembangkang · Menolak', asing: 'PRN berasingan' }; h += h4('🗺️ Pilihan raya serentak?') + l.filter(function (z) { return z.jawapan === 'setuju'; }).map(function (z) { return op('negeri:' + z.negeri, tolak[z.negeri] ? '⬜' : '✅', sk(z.negeri), t(T.setuju), '', false, !tolak[z.negeri]); }).join('') +
        '<div class="pbr-l">' + l.filter(function (z) { return z.jawapan !== 'setuju'; }).map(function (z) { return kv((z.jawapan === 'tolak' ? '❌ ' : '➖ ') + sk(z.negeri), t(T[z.jawapan])); }).join('') + '</div>' + kv('Penjimatan kos kempen', sk(l.some(function (z) { return z.jawapan === 'setuju' && !tolak[z.negeri]; }) ? '−' + C.SERENTAK.diskaun * 100 + '%' : '0%'));
    }
    return h + '<div class="pd3-b"><button type="button" class="btn btn--primary" data-pbr="umum">Umum tarikh</button></div>';
  }
  function isi(p, k) {
    if (k.mohon) { return istana(k); } var l = k.laluan, s = sedia(p), h = '', H = C.HASIL, ada = function (z) { return l.indexOf(z) >= 0; };
    if (k.akhir) { h += kv(k.akhir.jenis === 'prn' ? 'Pilihan raya negeri yang lalu' : 'Pembubaran yang lalu', t({ besar: 'Mandat diperkukuh', kecil: 'Mandat mengecil', kalah: 'Kalah' }[k.akhir.hasil])); }
    h += '<p class="note">Pilihan raya boleh diadakan sebelum penggal tamat. Tidak dalam 12 bulan pertama, dan sekali setahun sahaja.</p>' + baris('👑', 'Perdana Menteri', 'Nasihat pembubaran Parlimen', 'Terus', ada('pm')) + baris('🏞️', 'Menteri Besar atau Premier', 'Nasihat pembubaran DUN', 'Terus', ada('mb')) + baris('🚩', 'Presiden atau Timbalan Presiden', 'Minta PM membubarkan Parlimen', 'Mohon', ada('mohon')) + baris('🪧', 'Ketua pembangkang', 'Desak pembubaran', 'Kempen', ada('desak'));
    h += h4('📊 Kesediaan parti') + meter(ada('desak') ? 'Populariti parti' : 'Populariti kerajaan', s.popular) + meter('Dana pilihan raya', s.dana) + meter('Jentera kawasan', s.jentera) + (s.kerusi !== null ? kv(ada('desak') ? 'Kerusi blok anda sekarang' : 'Kerusi sekarang', sk(s.kerusi)) : '') + (s.dari !== null ? kv('Anggaran jika PRU hari ini', sk(s.dari + ' – ' + s.hingga)) : '') + '<p class="note">Anggaran, bukan jaminan.</p>';
    ['pm', 'mb'].forEach(function (z) { if (!ada(z)) { return; } var e = k.sebab[z]; h += h4(z === 'pm' ? '🗳️ Bubar Parlimen' : '🗳️ Bubar DUN') + kv('Peluang diperkenan Istana', sk(k.istana + '%')) + (e ? '<p class="note">🔒 ' + t(e) + '</p>' : '') + '<div class="pd3-b"><button type="button" class="btn btn--primary" data-pbr="nasihat"' + (e ? ' disabled' : '') + '>Hantar nasihat kepada Istana</button></div>'; });
    if (ada('mohon')) {
      var em = k.sebab.mohon, ap = (Number(p.ap) || 0) < C.AP ? 'AP tidak mencukupi.' : ''; h += h4('🤝 Pujuk Perdana Menteri') + kv('Hubungan dengan PM', sk(k.hub + ' / 100')) + k.hujah.map(function (z) { return op('hujah:' + z.id, z.ikon, t(z.nama), '<span>Peluang berjaya</span> ' + sk(z.peluang + '%'), sk(C.AP + ' AP'), !!em, z.id === hujah); }).join('') + (em || ap ? '<p class="note">🔒 ' + t(em || ap) + '</p>' : '') +
        '<div class="pd3-b"><button type="button" class="btn btn--primary" data-pbr="mohon"' + (em || ap ? ' disabled' : '') + '>Hantar permohonan</button></div><p class="note"><span>Jika ditolak: Hubungan dengan PM −10.</span></p>';
    }
    if (ada('desak')) { var ed = k.sebab.desak || ((Number(p.ap) || 0) < C.AP ? 'AP tidak mencukupi.' : ''); h += h4('🪧 Desak pembubaran') + op('desak', '📣', 'Lancarkan kempen', '<span>Peluang kerajaan tunduk</span> ' + sk(k.desak + '%') + ' · <span>Reputasi</span> ' + sk(tanda(C.DESAK.reputasi)), sk(C.AP + ' AP'), !!ed) + (ed ? '<p class="note">🔒 ' + t(ed) + '</p>' : ''); }
    return h + '<details class="pg-det"><summary><span>🏁 Selepas pilihan raya</span></summary>' + kv('🎉 <span>Menang lebih besar</span>', '<span>Reputasi</span> ' + sk(tanda(H.besar.reputasi)) + ' · <span>Hubungan gabungan</span> ' + sk(tanda(H.besar.gabungan))) + kv('😐 <span>Menang lebih kecil</span>', '<span>Tekanan Politik</span> ' + sk(tanda(H.kecil.tekanan)), 1) + kv('📉 <span>Kalah</span>', '<span>Reputasi</span> ' + sk(tanda(H.kalah.reputasi)), 1) + '<p class="note">Jika anda yang memujuk PM, anda berkongsi pujian atau kesalahan.</p></details>';
  }
  /** tempat: 'kerajaan' (PM, ketua kerajaan negeri) | 'parti' (selainnya). */
  function kad(p, tempat) {
    try { var k = M.keadaan(p); if (!k || (p.pru && p.pru.aktif) || k.mohon && k.mohon.fasa === 'tarikh' || (/^(pm|mb)$/.test(k.laluan[0]) ? 'kerajaan' : 'parti') !== tempat) { return ''; } return '<details class="card pbr-kad" data-ss-t="Pulangkan mandat"' + (buka || k.mohon ? ' open' : '') + '><summary class="card__title">🗳️ <span>Pulangkan mandat</span></summary>' + isi(p, k) + '</details>'; } catch (e) { return ''; }
  }
  /** Kad segera: Istana sudah memperkenan, tarikh belum diumumkan. */
  function segera(p) { try { var k = M.keadaan(p); return k && k.mohon && k.mohon.fasa === 'tarikh' && !(p.pru && p.pru.aktif) ? '<section class="card pbr-seg" data-ss-t="Umum tarikh pilihan raya">' + tarikh(p, k) + '</section>' : ''; } catch (e) { return ''; } }
  function lihat() { buka = true; if (U().gotoTab) { U().gotoTab('tindakan'); } if (U().subTindakan) { U().subTindakan(/^(pm|mb)$/.test(M.laluan(S.loadPlayer())[0]) ? 'kerajaan' : 'parti', true); } var e = D.querySelector('.pbr-kad'); if (e) { e.open = true; e.scrollIntoView({ block: 'start' }); } }
  D.addEventListener('toggle', function (ev) { if (ev.target && ev.target.classList && ev.target.classList.contains('pbr-kad')) { buka = ev.target.open; } }, true);
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pbr]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-pbr').split(':'), r = null, tanya = null;
    if (a[0] === 'lihat') { lihat(); return; } if (a[0] === 'hujah') { hujah = a[1]; } else if (a[0] === 'negeri') { tolak[a[1]] = !tolak[a[1]]; }
    else {
      if (a[0] === 'nasihat') { tanya = ['Hantar nasihat pembubaran?', 'Jika diperkenan, pilihan raya bermula dan jawatan kerajaan anda tamat sehingga menang semula.', 'Hantar']; } else if (a[0] === 'umum') { tanya = ['Umum tarikh pilihan raya?', 'Pilihan raya bermula serta-merta.', 'Umum tarikh']; }
      if (tanya && U().modal && !(await U().modal({ tajuk: tanya[0], isi: '<p>' + tanya[1] + '</p>', butang: [{ label: 'Batal', nilai: false }, { label: tanya[2], nilai: true, kelas: 'btn--primary' }] }))) { return; }
      r = a[0] === 'nasihat' ? M.nasihat() : a[0] === 'mohon' ? M.mohon(hujah) : a[0] === 'desak' ? M.desak() : M.umum(M.negeri(S.loadPlayer()).map(function (z) { return z.negeri; }).filter(function (n) { return !tolak[n]; }));
      if (W.MyPolitikUndo && W.MyPolitikUndo.rawak && /^(mohon|desak)$/.test(a[0])) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? r.jaya === false ? 'info' : 'ok' : 'ralat'); }
    }
    if (U().render) { U().render(); } if (a[0] === 'umum' && r && r.ok) { tolak = {}; buka = false; if (W.NusaPRU_UI && W.NusaPRU_UI.alir) { await W.NusaPRU_UI.alir(); } }
  });
  var st = D.createElement('style'); st.textContent = '.pbr-kad>summary{cursor:pointer;margin:0}.pbr-kad[open]>summary{margin-bottom:8px}.pbr-b{cursor:default}.pbr-b.pbr-b:hover{background:var(--bg-elev-1,#fff);color:inherit}.pbr-b.pbr-b:hover small{color:inherit}.pbr-b.is-on.is-on,.pbr-b.is-on.is-on:hover{background:var(--pilih, #FFF1A8);color:var(--pilih-t, #111);box-shadow:3px 3px 0 #111}.pbr-b.is-on.is-on small{color:#333}.pbr-is{display:flex;gap:12px;align-items:center;background:#15151b;color:#fff;border-radius:12px;padding:12px 14px;border-bottom:6px solid #c8102e;margin-bottom:8px}.pbr-is>i{width:52px;height:52px;flex:none;border-radius:50%;background:#c8102e;border:3px solid #ffe45c;display:grid;place-items:center;font-size:26px;font-style:normal}.pbr-is small{color:#ffe45c;font-weight:700}.pbr-is b{display:block}.pbr-is p{margin:2px 0 0;font-size:.85rem;color:#fff}.pbr-l{margin-top:8px}'; D.head.appendChild(st);
  W.NusaPembubaranUI = { kad: kad, segera: segera, lihat: lihat };
})(window);
