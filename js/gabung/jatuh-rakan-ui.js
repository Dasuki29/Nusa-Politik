/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/jatuh-rakan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/jatuh-rakan-ui.js   (v16.68, maklum balas baris 190)
   Kad "Rakan gabungan" (Tindakan › Parti): pilih sasaran dan matlamat, kempen senyap, jawapan apabila terbongkar, usul singkir dan keputusan.
   Logik: js/jatuh-rakan.js. Gaya butang dikongsi dengan js/pentas-dunia-ui.js (.pd3-o, .pd3-m).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikJatuhRakan, S = W.MyPolitikSave, D = W.document, pilih = ''; if (!M || !S) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  var esc = W.NusaAsas.esc;
  function t(s) {   // "Hubungan 63": label dan nombor diasingkan supaya kamus tidak perlu templat umum
    var m = /^(Hubungan|Kekuatan) ([+\-−]?\d+)$/.exec(s); return m ? '<span><span>' + m[1] + '</span> ' + sk(m[2]) + '</span>' : '<span>' + esc(s) + '</span>';
  }
  var sk = W.NusaAsas.tetap;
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
/* js/pikat-parti-ui.js */
;/* ==========================================================================
   Nusa Politik — js/pikat-parti-ui.js   (v17.02, maklum balas baris 347)
   Kad "Pikat parti lain" (Tindakan › Parti): sasaran, tawaran, rundingan senyap, undian gabungan, janji. Logik: js/pikat-parti.js. Gaya .pd3-o / .pd3-m dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPikatParti, S = W.MyPolitikSave, D = W.document, pilih = '', tawar = [], terbuka = false; if (!M || !S) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  var esc = W.NusaAsas.esc;
  var sk = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function nm(k) { return k === 'SOLO' ? t('Bersendirian') : sk(k === 'GERAKAN' ? 'Gerakan' : k); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function meter(l, papar, v) { return '<div class="pd3-m"><span>' + t(l) + '<b data-i18n-skip>' + papar + '</b></span><i><i style="width:' + Math.max(0, Math.min(100, v)) + '%"></i></i></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab, on) { return '<button type="button" class="pd3-o" data-pkt="' + a + '"' + (sebab ? ' disabled' : '') + (on === undefined ? '' : ' aria-pressed="' + !!on + '"' + (on ? ' style="background:var(--pilih, #FFF1A8);color:var(--pilih-t, #111)"' : '')) + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota.concat(sebab ? [t(sebab)] : []).join(' · ') + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function h4(s) { return '<h4 class="pd-h">' + s + '</h4>'; }
  function mood(n) { return t(n < 45 ? 'Kecewa dengan gabungan' : n < 65 ? 'Mula resah' : 'Berpuas hati'); }
  function setia(n) { return '<span>Setia</span> ' + sk(n); }
  var HASIL = { jaya: '🎉 Parti itu menyertai gabungan anda', bocor: '📰 Rundingan bocor', tolak: '❌ Tawaran ditolak', batal: '↩️ Rundingan dihentikan' };

  function janji(k) {
    if (!k.ahli.length) { return ''; } return h4('Parti yang menyertai anda') + k.ahli.map(function (a) {
      return kv('🧲 ' + nm(a.kod), t(a.n + ' kerusi')) + (a.baki !== null && !a.selesai && a.janji.some(function (j) { return !j.siap; }) ? '<p class="note neg">' + t('Tunaikan janji dalam ' + a.baki + ' bulan.') + '</p>' : '') + a.janji.map(function (j) { return j.siap ? kv(j.ikon + ' ' + j.nama, '✅ <span>Ditunaikan</span>') : op('tunai:' + a.kod + ':' + j.id, j.ikon, j.nama, [t({ kuota: 'Akar Umbi −2', menteri: 'Hubungan gabungan −3', dasar: 'Reputasi −1' }[j.id])], '<span data-i18n-skip>1 AP</span>', j.sebab); }).join('');
    }).join('') + '<p class="note">Janji mesti ditunaikan dalam 6 bulan selepas PRU. Jika tidak, mereka keluar.</p>';
  }
  function isi(p, k) {
    var x = k.x, h = '';
    if (x.fasa === 'runding') {
      var T = C.LANGKAH; h = '<h3>🤫 ' + nm(x.sasaran) + '</h3>' + kv('Bulan', sk(k.bulan + ' / ' + C.BULAN)) + meter('Peluang mereka setuju', k.peluang + '%', k.peluang) + meter('Risiko bocor', x.risiko + '%', x.risiko) + h4('Langkah bulan ini') +
        op('langkah:jamu', '🍽️', 'Jamu presiden mereka', [t('Peluang +8%'), t('Risiko +10%')], '<span data-i18n-skip>1 AP</span>', k.langkah.jamu) + op('langkah:masalah', '📰', 'Tunjukkan masalah gabungan mereka', [t('Setia −6'), t('Risiko +15%')], '<span data-i18n-skip>1 AP</span>', k.langkah.masalah) + op('langkah:tengah', '🔒', 'Berunding melalui orang tengah', [t('Risiko −12%'), t('Dana parti')], '<span data-i18n-skip>RM 50,000</span>', k.langkah.tengah);
      return h + '<button type="button" class="btn btn--block" data-pkt="henti">Berhenti</button>';
    }
    if (x.fasa === 'undi' && k.undian) {
      var u = k.undian; h = '<h3>🗳️ <span>Undian gabungan anda</span></h3><p class="note">' + t('Kuota baharu diambil daripada parti lain dalam gabungan.') + '</p>' + kv('Parti anda', t(u.sendiri + ' undi') + ' · ' + t('Setuju')) + u.lain.map(function (z) { return kv(nm(z.kod), t(z.undi + ' undi') + ' · ' + t(z.setuju ? 'Setuju' : 'Bimbang tentang kuota'), !z.setuju); }).join('') + meter('Sokongan', u.sokong + ' / ' + u.jumlah, u.sokong / u.jumlah * 100) + '<p class="note">' + t('Perlu ' + u.perlu + ' daripada ' + u.jumlah + ' undi (dua pertiga).') + '</p>';
      h += u.lain.filter(function (z) { return !z.setuju; }).map(function (z) { return op('pujuk:' + z.kod, '🧮', '<span>Beri kuota parti anda kepada</span> ' + nm(z.kod), [t('Mereka akan bersetuju')], t('Akar Umbi −3')); }).join('');
      return h + '<div class="pd3-b"><button type="button" class="btn btn--sm" data-pkt="henti">Berhenti</button><button type="button" class="btn btn--sm btn--primary" data-pkt="terima"' + (u.lulus ? '' : ' disabled') + '>Terima parti itu</button></div>';
    }
    if (x.fasa === 'tamat') { h = '<h3>' + t(HASIL[x.hasil] || '') + '</h3>' + kv('Sasaran', nm(x.sasaran)) + (x.hasil === 'jaya' ? kv('Kerusi gabungan', sk('+' + x.n)) : ''); }
    if (k.am) { return h + '<p class="note">' + t(k.am) + '</p>' + janji(k); }
    if (!k.sasaran.some(function (z) { return z.kod === pilih; })) { pilih = k.sasaran[0] ? k.sasaran[0].kod : ''; } if (!pilih) { return h + '<p class="note">Tiada parti yang boleh dipikat sekarang.</p>' + janji(k); }
    var z = k.sasaran.filter(function (c) { return c.kod === pilih; })[0], n = M.peluang(z.setia, tawar, 0);
    h += '<p class="note">Pujuk satu parti kecil keluar daripada gabungannya. Kerusi mereka berpindah sebagai satu blok.</p>' + k.sasaran.map(function (c) { return op('pilih:' + c.kod, '🏳️', nm(c.kod), [nm(c.dari), t(c.n + ' kerusi'), c.dari === 'SOLO' ? t('Mencari rakan') : mood(c.setia)], setia(c.setia), '', c.kod === pilih); }).join('') + h4('Tawaran anda');
    h += Object.keys(C.TAWAR).map(function (a) { var q = C.TAWAR[a]; return op('tawar:' + a, q.ikon, q.nama, [a === 'kuota' ? t(M.kuotaN(z) + ' kerusi') : a === 'menteri' ? t('Jika anda memerintah') : a === 'dana' ? t('RM 500,000 daripada dana parti') : t('Dipilih oleh mereka')], sk('+' + q.mata + '%'), '', tawar.indexOf(a) >= 0); }).join('');
    return h + meter('Peluang mereka setuju', tawar.length ? n + '%' : '—', tawar.length ? n : 0) + '<button type="button" class="btn btn--primary btn--block" data-pkt="mula"' + (tawar.length ? '' : ' disabled') + '>' + t('Mula rundingan senyap') + ' <span data-i18n-skip>(' + C.MULA.ap + ' AP)</span></button><p class="note">Jika berita bocor: Reputasi −3 dan tunggu 12 bulan.</p>' + janji(k);
  }
  function kad(p) { try { var k = M.keadaan(p); if (!k || (k.am && !k.x.fasa && !k.ahli.length && !p.kerusiNasional)) { return ''; } return '<details class="card jr-kad pkt-kad"' + (terbuka || k.x.fasa === 'runding' || k.x.fasa === 'undi' ? ' open' : '') + '><summary class="card__title">🧲 <span>Pikat parti lain</span></summary>' + isi(p, k) + '</details>'; } catch (e) { return ''; } }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pkt]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-pkt').split(':'), r = null; terbuka = true;
    if (a[0] === 'pilih') { pilih = a[1]; } else if (a[0] === 'tawar') { var i = tawar.indexOf(a[1]); if (i >= 0) { tawar.splice(i, 1); } else { tawar.push(a[1]); } } else if (a[0] === 'mula') { r = M.mula(pilih, tawar); if (r.ok) { tawar = []; } } else if (a[0] === 'langkah') { r = M.langkah(a[1]); } else if (a[0] === 'henti') { r = M.henti(); } else if (a[0] === 'pujuk') { r = M.pujuk(a[1]); } else if (a[0] === 'tunai') { r = M.tunai(a[1], a[2]); }
    else if (a[0] === 'terima') {
      r = M.terima(); if (r.ok && U().modal) { await U().modal({ tajuk: '🎉 Parti baharu dalam gabungan', isi: '<div class="pkt-j">' + kv('Parti', nm(r.kod)) + kv('Kerusi gabungan', sk('+' + r.n)) + (r.dari === 'SOLO' ? '' : kv('Gabungan lama mereka', sk('−' + r.n)) + kv('Hubungan dengan gabungan lawan', sk('−10'), 1)) + kv('Pengundi asal mereka', t('20% tidak ikut'), 1) + kv('Integriti', sk('−3'), 1) + '</div>', butang: [{ label: 'Teruskan', nilai: true, kelas: 'btn--primary' }] }); r = null; }
    }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  D.addEventListener('toggle', function (ev) { var e = ev.target; if (e && e.classList && e.classList.contains('pkt-kad') && e.isConnected) { terbuka = e.open; } }, true);
  W.NusaPikatPartiUI = { kad: kad };
})(window);
/* js/wakil-negeri-ui.js */
;/* ==========================================================================
   Nusa Politik — js/wakil-negeri-ui.js   (v17.32, baris 436 dan 441)
   Kad "Ketua kerajaan negeri" (Tindakan › Kerajaan), cabaran ketua negeri dan kad nasihat doktor. Atribut: data-wkn.
   Logik: js/wakil-negeri.js, js/hayat.js. Gaya .pdk-o dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikWakilNegeri, H = W.MyPolitikHayat; if (!D || !M || !H) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-wkn="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  var susun = 'cekap', ganti = null;
  function calon(k) {
    if (!k.calon.length || !k.calon[0].dun) { return calon0(k); }
    var l = k.calon.slice().sort(function (a, b) { return b[susun] - a[susun]; }), HAD = 6; function satu(c) {
      var nt = '<span>DUN</span> ' + no(c.dun) + ' · ' + t('Penggal') + ' ' + no(c.penggal) + ' · ' + t('Kesetiaan') + ' ' + no(c.setia), kn = '<small style="font-weight:600">' + t('Kecekapan') + '</small> ' + no(c.cekap); if (!c.portfolio) { return op('lantik:' + c.id, c.ikon, no(c.nama), nt, kn, k.semak); }
      if (ganti !== c.id) { return op((c.pm ? 'buka:' : 'lepas:') + c.id, c.ikon, no(c.nama), nt + '<br>' + t(c.portfolio) + ' · ' + t('Mesti lepaskan jawatan dahulu') + ' ' + no(C.LEPAS + ' AP'), kn, c.semakLepas); }
      return '<div style="border:2px solid var(--border);border-radius:12px;padding:8px 10px;margin-top:8px"><b>💼 ' + no(c.nama) + '</b><p class="note" style="margin:2px 0">' + t('Kerusi Parlimennya kekal. Pilih pengganti untuk portfolio ini:') + ' ' + t(c.portfolio) + '</p>' + c.ganti.map(function (g) { return op('lepas:' + c.id + ':' + g.i, '🪪', no(g.nama), t('Ahli Parlimen tanpa jawatan'), '<small style="font-weight:600">' + t('Kecekapan') + '</small> ' + no(g.cekap), c.semakLepas); }).join('') + op('buka:', '↩️', t('Batal'), t('Pilih calon lain'), '') + '</div>';
    }
    return '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0"><small>' + no(l.length) + ' <span>ADUN parti anda</span></small>' + [['cekap', 'Kecekapan'], ['setia', 'Kesetiaan'], ['penggal', 'Penggal']].map(function (z) { return '<button type="button" class="tn-seg__b' + (susun === z[0] ? ' is-on' : '') + '" aria-pressed="' + (susun === z[0]) + '" data-wkn="susun:' + z[0] + '">' + z[1] + '</button>'; }).join('') + '</div>' + l.slice(0, HAD).map(satu).join('') + (l.length > HAD ? '<details class="pg-det"><summary><span>ADUN lain</span> (' + no(l.length - HAD) + ')</summary>' + l.slice(HAD).map(satu).join('') + '</details>' : '');
  }
  function surat(k, w) { return '<details class="pg-det"><summary>📜 <span>' + (k.tyt ? 'Surat daripada pejabat TYT' : 'Surat daripada istana negeri') + '</span></summary><p class="note"><b>Diperkenan.</b> ' + no(w.nama) + ' ' + t('dilantik mengetuai kerajaan negeri') + ' ' + no(k.negeri) + '.</p></details>'; }
  function calon0(k) { return k.calon.map(function (c) { return op('lantik:' + c.id, c.ikon, no(c.nama), t(c.jawatan) + ' · ' + t('Kesetiaan') + ' ' + no(c.setia) + ' · ' + t('Kecekapan') + ' ' + no(c.cekap), '', k.semak); }).join(''); }
  function tajuk(k) { return '👑 ' + t(k.label) + ' ' + no(k.negeri); }
  function kad(p) {
    try {
      var k = M.keadaan(p), w; if (!k || k.tuntut) { return ''; } w = k.wakil; var h = '<section class="card" id="kad-wakil" data-ss-k="' + esc(w ? w.nama : 'Pilih calon') + '"><h2 class="card__title" style="margin:0 0 4px">' + tajuk(k) + '</h2>';
      if (!w) { return h + '<p class="note">' + t(k.fed ? 'Anda kekal di Putrajaya. Pilih orang anda untuk mengetuai kerajaan negeri.' : 'Pilih orang anda untuk mengetuai kerajaan negeri.') + ' ' + no(C.AP + ' AP') + '</p>' + calon(k) + '<p class="note">Cekap menaikkan undi negeri. Setia rendah: dia mungkin mencabar anda.</p></section>'; }
      return h + kv('Dilantik oleh anda', no(w.nama)) + (w.dun ? kv('Kerusi', '<span>DUN</span> ' + no(w.dun)) : '') + bar('Kesetiaan', w.setia) + bar('Kecekapan', w.cekap) + kv('Undi negeri', no((w.undi > 0 ? '+' : w.undi < 0 ? '−' : '') + Math.abs(w.undi) + '%')) + '<h3 style="margin:10px 0 4px">📞 <span>Arahan</span></h3>' + k.arah.map(function (a) { return op('arah:' + a.id, a.ikon, t(a.nama), t(a.nota), a.ap ? no(a.ap + ' AP') : '', a.sebab); }).join('') + '<p class="note">Satu arahan setiap 3 bulan. Setia bawah 40: dia membina kumpulan sendiri.</p>' + surat(k, w) + '</section>';
    } catch (e) { return ''; }
  }
  function segera(p) {
    try {
      var k = M.keadaan(p); if (!k || !k.tuntut) { return ''; } var w = k.wakil;
      return '<section class="card isu-kad" id="kad-wakil-cabar" data-ss-t="Cabaran ketua kerajaan negeri" data-ss-k="Jawab dalam 2 bulan"><p class="isu-label">⚠️ Cabaran dalam parti</p><h2 class="card__title" style="margin:0 0 4px">' + no(w.nama) + '</h2><p class="note">' + t(k.label) + ' ' + t('mahu mencabar anda sebagai Presiden.') + '</p>' + op('jawab:damai', '🤝', t('Berdamai'), t('Setia +' + C.DAMAI.setia), no(C.DAMAI.ap + ' AP'), k.semakDamai) + op('jawab:lawan', '⚔️', t('Lawan dalam pemilihan parti'), t('Dia menjadi pencabar anda'), '') + '<h3 style="margin:10px 0 4px">🔄 <span>Ganti</span></h3><p class="note">' + no(C.GANTI.ap + ' AP') + ', ' + t('Perwakilan −5') + '</p>' + calon(k) + '</section>';
    } catch (e) { return ''; }
  }
  function kadNasihat(p) {
    try {
      var x = H.nasihat(p); if (!x) { return ''; }
      return '<section class="card isu-kad" id="kad-nasihat"><p class="isu-label">🩺 Nasihat doktor</p><h2 class="card__title" style="margin:0 0 4px">Doktor menasihati anda bersara</h2><p class="note">' + t(x.akhir ? 'Ini nasihat terakhir. Selepas ini, anda mesti bersara jika kesihatan merosot lagi.' : 'Nasihat ini datang paling banyak dua kali. Kali ketiga, anda mesti bersara.') + '</p>' + op('doktor:ikut', '🌴', t('Ikut nasihat'), t('Bersara dan teruskan kehidupan'), '') + op('doktor:kurang', '🪶', t('Kurangkan kerja'), t('AP −2 selama 12 bulan, risiko separuh'), '') + op('doktor:abai', '🔥', t('Abaikan'), t('Risiko kesihatan berganda selama setahun'), '') + '<p class="note">Jika tidak dijawab bulan ini, kerja anda dikurangkan. Angka permainan, bukan nasihat perubatan.</p></section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-wkn]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-wkn').split(':'), r;
    if (x[1] === 'ikut' && U().modal && !(await U().modal({ tajuk: '🌴 Bersara sekarang?', isi: '<p>Kerjaya politik anda akan tamat.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Bersara', nilai: true, kelas: 'btn--gold' }] }))) { return; }
    if (x[0] === 'susun' || x[0] === 'buka') { if (x[0] === 'susun') { susun = x[1]; } else { ganti = x[1] || null; } if (U().render) { U().render(); } return; }
    r = x[0] === 'lepas' ? M.lepas(x[1], x[2]) : x[0] === 'lantik' ? M.lantik(x[1]) : x[0] === 'arah' ? M.arah(x[1]) : x[0] === 'jawab' ? M.jawab(x[1]) : H.jawabNasihat(x[1]);
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaWakilNegeriUI = { kad: kad, segera: segera, kadNasihat: kadNasihat };
})(window);
/* js/dewan-baharu-ui.js */
;/* ==========================================================================
   Nusa Politik — js/dewan-baharu-ui.js   (v17.34, baris 449)
   Kad "Pilih Speaker" dan "Pinda Perlembagaan Persekutuan" (Tindakan › Kerajaan), tugas Dewan Negara. Atribut: data-spk.
   Logik: js/speaker-dewan.js, js/pindaan.js. Gaya .pdk-o dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikSpeakerDewan, P = W.MyPolitikPindaan, S = W.MyPolitikSave, pilih = null; if (!D || !M || !P) { return; } var C = M.CONFIG, Q = P.CONFIG;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-spk="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function papar(l, n, perlu) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + n + ' / ' + perlu + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.min(100, Math.floor(n / perlu * 100)) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.min(100, Math.floor(n / perlu * 100)) + '%"></div></div></div>'; }
  function nota(s) { return '<p class="note">' + t(s) + '</p>'; }
  var SIFAT = { adil: 'Adil. Disukai pembangkang.', mesra: 'Mesra kerajaan. Pembangkang menolak.', neutral: 'Neutral.' };
  var KESAN = { adil: 'Reputasi +2. Usul tidak percaya lebih mudah dibahas.', mesra: 'Undi RUU +5%. Usul tidak percaya lebih sukar. Imej Awam −4.', neutral: 'Tiada kesan khas.' };
  var KESAN_DUN = { adil: 'Reputasi +2.', mesra: 'Imej Awam −4.', neutral: 'Tiada kesan khas.' };
  function kadPilih(p, k) {
    var dr = k.perlu === 'dr', h = '<section class="card" id="kad-speaker" data-ss-k="Pilih calon"><h2 class="card__title" style="margin:0 0 4px">⚖️ <span>' + (dr ? 'Pilih Speaker Dewan Rakyat' : 'Pilih Speaker DUN') + '</span></h2>' + nota(dr ? 'Anda mengusulkan seorang calon. Dewan Rakyat mengundi.' : 'Anda mengusulkan seorang calon. DUN mengundi.') + kv(t('Kerusi kerajaan'), no(k.kerusi + ' / ' + k.jumlah)), c;
    k.calon.forEach(function (z) { h += '<button type="button" class="pdk-o' + (pilih === z.id ? ' is-on' : '') + '" aria-pressed="' + (pilih === z.id) + '" data-spk="pilih:' + z.id + '"><i aria-hidden="true">' + z.ikon + '</i><span><b>' + no(z.nama) + '</b><small>' + t(z.latar) + ' · ' + t(SIFAT[z.id]) + '</small></span><em style="white-space:nowrap;font-style:normal;margin-left:auto;font-weight:700">' + t('Adil') + ' ' + no(z.adil) + '</em></button>'; });
    c = k.calon.filter(function (z) { return z.id === pilih; })[0]; if (!c) { return h + nota('Jika tiada usul dalam 3 bulan, Dewan memilih sendiri.') + '</section>'; }
    h += nota((dr ? KESAN : KESAN_DUN)[c.id]);
    if (!c.restu) { h += '<h3 style="margin:10px 0 4px">🏛️ <span>Presiden parti mahu calon lain</span></h3>' + op('yakin:' + c.id, '🗣️', t('Yakinkan Presiden'), t('Peluang ' + C.YAKIN.peluang + '%'), no(C.YAKIN.ap + ' AP'), c.cuba ? 'Presiden sudah menolak calon ini.' : '') + op('usul:' + c.id, '⚡', t('Teruskan tanpa restu'), t('Perwakilan −3'), ''); }
    else { h += op('usul:' + c.id, '🗳️', t('Usulkan kepada Dewan'), t('Perlu lebih separuh undi. Kalah: Tadbir Urus −5'), ''); }
    return h + '</section>';
  }
  function kadPindaan(p) {
    var k = P.keadaan(p); if (!k) { return ''; } var u = k.usul, h = '<section class="card" id="kad-pindaan" data-ss-k="' + esc(u ? u.U.nama : k.lulus.length ? 'Diluluskan' : 'Pilih usul') + '"><h2 class="card__title" style="margin:0 0 4px">📜 <span>Pinda Perlembagaan Persekutuan</span></h2>';
    if (u) {
      h += '<p class="note"><b>' + u.U.ikon + ' ' + t(u.U.nama) + '</b><br>' + t(u.U.kesan) + '</p>';
      if (u.fasa === 'dr') { h += papar(t('Undi Dewan Rakyat dijangka'), u.undi, Q.DR.perlu) + nota('Perlu dua pertiga semua ahli. Usul luput selepas 6 bulan.') + '<h3 style="margin:10px 0 4px">🤝 <span>Cari undi</span></h3>' + k.cari.map(function (c) { return op('cari:' + c.id, c.ikon, t(c.nama), t(c.nota), no(c.ap + ' AP'), c.sebab); }).join('') + op('undi', '🗳️', t('Undi sekarang'), t('Kalah: Tadbir Urus −8'), '') + op('tarik', '↩️', t('Tarik balik usul'), t('Cuba semula selepas 6 bulan'), ''); }
      else if (u.fasa === 'dn') { h += kv('✅ ' + t('Dewan Rakyat'), no(u.dr[0] + '–' + u.dr[1])) + papar(t('Undi Dewan Negara dijangka'), u.undiDN, Q.DN.perlu) + op('bentangDN', '🗣️', t('Menteri membentang sendiri'), t('Undi +3'), no(Q.DN.bentang.ap + ' AP'), k.semakBentang) + op('undi', '🗳️', t('Terus mengundi'), t('Gagal: cuba semula selepas 12 bulan'), ''); }
      else { h += kv('✅ ' + t('Dewan Rakyat'), no(u.dr[0] + '–' + u.dr[1])) + kv('✅ ' + t('Dewan Negara'), no(u.dn[0] + '–' + u.dn[1])) + '<p class="note">✉️ ' + t(u.U.surat === 'raja' ? 'Surat rasmi sudah dihantar kepada Majlis Raja-Raja.' : 'Surat rasmi sudah dihantar kepada kerajaan Sabah dan Sarawak.') + ' ' + t('Jawapan dalam ' + k.surat + ' bulan.') + '</p>'; }
    } else if (k.pm) { h += nota('Pindaan perlu dua pertiga undi di kedua-dua Dewan.') + kv(t('Undi dijangka sekarang'), no(k.asas + ' / ' + Q.DR.perlu)) + k.senarai.filter(function (z) { return !z.siap; }).map(function (z) { return op('mula:' + z.id, z.ikon, t(z.nama), t(z.nota), no(Q.AWAL + ' AP'), k.semak); }).join(''); }
    if (k.lulus.length) { h += '<h3 style="margin:10px 0 4px">🎉 <span>Pindaan yang diluluskan</span></h3>' + k.lulus.map(function (z) { return kv(z.U.ikon + ' ' + t(z.U.nama), no(z.tahun + ' · ' + z.s + '–' + z.b)); }).join(''); }
    if (k.pm && k.bakiPM !== null) { h += kv(t('Baki penggal anda sebagai PM'), no(Math.floor(k.bakiPM / 12)) + ' ' + t('tahun') + ' ' + no(k.bakiPM % 12) + ' ' + t('bulan')); }
    return h + '</section>';
  }
  function kad(p) {
    try {
      var k = M.keadaan(p), h = '', s = k.ada; if (s) { h += '<section class="card" id="kad-speaker" data-ss-k="' + esc(s.nama) + '"><h2 class="card__title" style="margin:0 0 4px">⚖️ <span>' + (k.dewan === 'dr' ? 'Speaker Dewan Rakyat' : 'Speaker DUN') + '</span></h2>' + kv(no(s.nama), t('Adil') + ' ' + no(s.adil)) + (s.undi ? kv(t('Undian'), no(s.undi[0] + '–' + s.undi[1])) : '') + nota((k.dewan === 'dr' ? KESAN : KESAN_DUN)[s.id]) + nota('Kekal sehingga pilihan raya berikutnya.') + '</section>'; }
      if (k.dn) { h += '<section class="card" id="kad-dewan-negara"><h2 class="card__title" style="margin:0 0 4px">🏛️ <span>Dewan Negara bersidang</span></h2>' + op('dn:jawab', '❓', t('Jawab soalan lisan Senator'), t('Reputasi +1'), no(C.JAWAB.ap + ' AP'), k.dn.jawab) + op('dn:bentang', '📄', t('Bentang RUU sendiri'), t('Risiko RUU ditangguh separuh, 6 bulan'), no(C.BENTANG.ap + ' AP'), k.dn.bentang) + '</section>'; }
      return h + kadPindaan(p);
    } catch (e) { return ''; }
  }
  function segera(p) { try { var k = M.keadaan(p); return k.perlu ? kadPilih(p, k) : ''; } catch (e) { return ''; } }
  /** Dalam kad Tugas bulanan Senator (js/senat-ui.js). */
  function senat(p) {
    try { var k = M.keadaanSenat(p); if (!k) { return ''; } return op('sn:titah', '🎙️', t('Bahas Titah Diraja'), t('Pengaruh Senat +3'), no(C.TITAH.ap + ' AP'), k.titah) + (k.ydp.length ? '<h3 style="margin:10px 0 4px">🗳️ <span>Undi Yang di-Pertua</span></h3>' + k.ydp.map(function (z) { return op('sn:ydp:' + z.id, z.id === 'kerajaan' ? '🏛️' : '🕊️', no(z.nama), t(z.id === 'kerajaan' ? 'Calon kerajaan' : 'Calon bebas') + ' · ' + t(z.id === 'kerajaan' ? 'Hubungan Kerajaan +3' : 'Pengaruh Senat +3, Hubungan Kerajaan −2'), ''); }).join('') : ''); } catch (e) { return ''; }
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-spk]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-spk').split(':'), r, a = x[0];
    if (a === 'pilih') { pilih = pilih === x[1] ? null : x[1]; U().render(); return; }
    if (a === 'undi' && U().modal && !(await U().modal({ tajuk: '🗳️ Undi sekarang?', isi: '<p>' + t('Jika kalah, Tadbir Urus −8 dan usul ditutup 12 bulan.') + '</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Undi', nilai: true, kelas: 'btn--gold' }] }))) { return; }
    r = a === 'yakin' ? M.yakin(x[1]) : a === 'usul' ? M.usul(x[1]) : a === 'dn' ? M.tugasDN(x[1]) : a === 'sn' ? M.tugasSenat(x[1], x[2]) : a === 'mula' ? P.mula(x[1]) : a === 'cari' ? P.cari(x[1]) : a === 'undi' ? P.undi() : a === 'bentangDN' ? P.bentang() : P.tarik();
    if (r.ok && a === 'usul') { pilih = null; } if (U().render) { U().render(); }
    if (r.ok && r.undi && U().modal) { await U().modal({ tajuk: r.lulus ? '✅ Lulus' : '❌ Gagal', isi: '<div class="kv"><span>' + t('Sokong') + '</span><b>' + no(r.undi[0]) + '</b></div><div class="kv"><span>' + t('Bantah') + '</span><b>' + no(r.undi[1]) + '</b></div><p>' + t(r.mesej) + '</p>', butang: [{ label: 'Tutup', nilai: true, kelas: 'btn--gold' }] }); return; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
  });
  W.NusaDewanBaharuUI = { kad: kad, segera: segera, senat: senat };
})(window);
/* js/pengawal-ui.js */
;/* ==========================================================================
   Nusa Politik — js/pengawal-ui.js   (v17.34, baris 444)
   Kad "Pemandu dan pengawal" (Tindakan › Kerajaan) dan kad kejadian. Atribut: data-pgw. Logik: js/pengawal.js. Gaya .pdk-o dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikPengawal, S = W.MyPolitikSave, buka = null; if (!D || !M) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-pgw="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function rm(n) { return no('RM ' + Math.round(n).toLocaleString('en')); }
  function satu(p, k, j) {
    var T = j === 'pemandu' ? C.PEMANDU : C.PENGAWAL, y = k[j], h = '<h3 style="margin:12px 0 4px">' + T.ikon + ' ' + t(T.nama) + '</h3>';
    if (y) { h += kv(no(y.nama), rm(k.gaji[j]) + ' ' + t('sebulan')) + bar('Kesetiaan', y.setia) + bar('Kecekapan', y.cekap) + '<p class="note">' + t(T.nota) + '</p>' + op('kerajaan:' + j, T.kjnIkon, t('Guna lantikan kerajaan'), t(T.kjnNota) + ' · ' + t('Percuma'), ''); }
    else { h += kv(T.kjnIkon + ' ' + t(T.kjn), t('Percuma')) + '<p class="note">' + t(T.kjnNota) + '</p>'; }
    h += op('buka:' + j, '🤝', t('Lantik orang sendiri'), t(T.nota), rm(k.gaji[j])); if (buka === j) { h += M.calon(p, j).map(function (c) { return op('lantik:' + j + ':' + c.id, '👤', no(c.nama), t(c.latar) + ' · ' + t('Kesetiaan') + ' ' + no(c.setia) + ' · ' + t('Kecekapan') + ' ' + no(c.cekap), ''); }).join(''); }
    return h;
  }
  function kad(p) { try { var k = M.keadaan(p); if (!k) { return ''; } return '<section class="card" id="kad-pengawal" data-ss-k="' + esc(k.pemandu || k.pengawal ? 'Orang sendiri' : 'Lantikan kerajaan') + '"><h2 class="card__title" style="margin:0 0 4px">🚘 <span>Pemandu dan pengawal</span></h2>' + satu(p, k, 'pemandu') + satu(p, k, 'pengawal') + '<p class="note">' + t('Gaji orang sendiri dipotong daripada Dana setiap bulan.') + '</p></section>'; } catch (e) { return ''; } }
  function segera(p) {
    try {
      var k = M.keadaan(p); if (!k || !k.isu) { return ''; } var b = k.isu.id === 'bocor';
      return '<section class="card isu-kad" id="kad-pengawal-isu"><p class="isu-label">' + (b ? '🤫 Perbualan bocor' : '📣 Orang ramai menyerbu') + '</p><h2 class="card__title" style="margin:0 0 4px">' + (b ? 'Pemandu anda bercakap dengan orang luar' : 'Ramai mahu bergambar dengan anda') + '</h2>' + (b ? kv(no(k.pemandu.nama), t('Kesetiaan') + ' ' + no(Math.round(k.pemandu.setia))) +
        op('jawab:bual', '💬', t('Berbual dari hati ke hati'), t('Kesetiaan +12'), no('1 AP'), k.bual) + op('jawab:tukar', '🔄', t('Tukar pemandu'), t('Pemandu kementerian mengambil alih'), '') + op('jawab:biar', '🤷', t('Biarkan'), t('30% berita buruk setiap bulan'), '') :
        op('jawab:layan', '🤳', t('Layan semua'), t('Akar Umbi +3, Stress +3'), '') + op('jawab:ikut', '🚘', t('Ikut pengawal ke kereta'), t('Stress −1, Akar Umbi −1'), '') + op('jawab:lambai', '👋', t('Lambai dari jauh'), t('Tiada kesan'), '')) + '</section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pgw]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-pgw').split(':'), r;
    if (x[0] === 'buka') { buka = buka === x[1] ? null : x[1]; U().render(); return; }
    r = x[0] === 'lantik' ? M.lantik(x[1], x[2]) : x[0] === 'kerajaan' ? M.kerajaan(x[1]) : M.jawab(x[1]); if (r.ok) { buka = null; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  var st = D.createElement('style'); st.textContent = '.pdk-o.is-on{background:var(--pilih,#FFF1A8);color:var(--pilih-t,#111)}.pdk-o.is-on small{color:inherit}'; D.head.appendChild(st);
  W.NusaPengawalUI = { kad: kad, segera: segera };
})(window);
/* js/belanja-ui.js */
;/* ==========================================================================
   Nusa Politik — js/belanja-ui.js   (v17.35)
   Kad "Belanja besar" dan "Keselamatan anda" (Profil › Harta), serta tab Aset dalam Kewangan Parti. Atribut: data-blj. Logik: js/belanja.js, js/aset-parti.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var B = W.MyPolitikBelanja, A = W.MyPolitikAsetParti; if (!B || !A) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-blj="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function rm(n) { return no('RM ' + Math.round(n).toLocaleString('en')); }
  function kad(p) {
    try {
      var k = B.keadaan(p), T = B.CONFIG.ANCAM, a; if (!k) { return ''; } a = k.ancam; function s(z) { return op('beli:' + z.id, z.ikon, t(z.nama), t(z.kesan) + (z.sprm ? ' · ' + t('Risiko SPRM +' + z.sprm) : ''), rm(z.rm), z.sebab); }
      return '<section class="card" id="kad-belanja"><h3 class="card__title" style="margin:0 0 4px">💚 <span>Bantu orang ramai</span></h3><p class="note">' + t('Daripada Dana anda. Setiap pilihan sekali setiap 6 bulan.') + '</p>' + k.baik.map(s).join('') + '<h3 style="margin:12px 0 4px">💸 <span>Hidup mewah</span></h3>' + k.mewah.map(s).join('') + kv(t('Belanja mewah setahun'), rm(k.sudah)) + kv(t('Had wajar ikut gaji'), rm(k.patut)) + '<p class="note">' + t('Melebihi had wajar: Risiko SPRM +5.') + '</p></section>' +
        '<section class="card" id="kad-ancaman"><h3 class="card__title" style="margin:0 0 4px">🛡️ <span>Keselamatan anda</span></h3>' + bar('Tahap ancaman', a) + kv(t('Keadaan'), t(a >= T.tinggi ? 'Tinggi' : a >= 35 ? 'Sederhana' : 'Rendah')) + (k.sebab ? kv(t('Sebab utama'), t(k.sebab)) : '') + op('kdn', '📄', t('Mohon pengawal KDN'), t('Percuma, 12 bulan. Ancaman menurun.'), no(B.CONFIG.KDN_AP + ' AP'), k.semakKDN) + op('kamera', '🏠', t('Kamera dan pagar rumah'), t('Ancaman −15, kekal'), rm(k.kamera), k.semakKamera) + (a >= T.tinggi && !k.kdn ? '<p class="note neg">' + t('Ancaman tinggi tanpa pengawal: Stress +3 sebulan.') + '</p>' : '') + '</section>';
    } catch (e) { return ''; }
  }
  /** Kandungan tab Aset (js/kewangan-parti-ui.js). */
  function aset(p) {
    try {
      return '<p class="note">' + t('Dibina dengan Dana parti dalam 8 ansuran bulanan. Tertunggak 3 bulan: bank mengambilnya.') + '</p>' + A.keadaan(p).map(function (z) {
        var q = z.ada; if (!q) { return op('bina:' + z.id, z.ikon, t(z.nama), t(z.nota) + ' · ' + rm(z.ansuran) + ' ' + t('sebulan'), rm(z.rm), z.sebab); }
        var h = '<div style="border:2px solid var(--border);border-radius:12px;padding:10px;margin-top:8px"><b>' + z.ikon + ' ' + t(z.nama) + '</b><p class="note" style="margin:2px 0">' + t(z.nota) + '</p>'; if (!q.siap) { return h + kv(t('Kemajuan'), no(z.kemajuan + ' / ' + A.CONFIG.BULAN)) + (q.lewat ? kv(t('Tertunggak'), no(q.lewat) + ' ' + t('bulan')) : '') + '</div>'; }
        return h + kv(t('Keadaan'), t(z.perluBaik ? 'Perlu dibaik pulih' : 'Baik')) + kv(t('Penyelenggaraan'), rm(z.jaga) + ' ' + t('sebulan')) + (z.sewa ? kv(t('Sewa'), rm(z.sewa) + ' ' + t('sebulan')) : '') + (q.cagar ? kv(t('Baki cagaran'), no(q.cagar.baki) + ' ' + t('bulan')) : '') + (z.perluBaik ? op('baiki:' + z.id, '🔧', t('Baik pulih'), t('Kesan bangunan kembali'), rm(z.kosBaik), z.semakBaik) : '') + op('cagar:' + z.id, '🏦', t('Cagar kepada bank'), t('Dana parti segera, dibayar balik 24 bulan'), rm(z.tunai), z.semakCagar) + '</div>';
      }).join('');
    } catch (e) { return ''; }
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-blj]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-blj').split(':');
    if (x[0] === 'cagar' && U().modal && !(await U().modal({ tajuk: '🏦 Cagar bangunan?', isi: '<p>Jika ansuran tertunggak 3 bulan, bank mengambil bangunan ini.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Cagar', nilai: true, kelas: 'btn--gold' }] }))) { return; }
    lapor(x[0] === 'beli' ? B.beli(x[1]) : x[0] === 'kdn' ? B.mohonKDN() : x[0] === 'kamera' ? B.kamera() : x[0] === 'bina' ? A.bina(x[1]) : x[0] === 'baiki' ? A.baiki(x[1]) : A.cagar(x[1]));
  });
  W.NusaBelanjaUI = { kad: kad, aset: aset };
})(window);
/* js/kbs-ui.js */
;/* ==========================================================================
   Nusa Politik — js/kbs-ui.js   (v17.35)
   Bidaan dan temasya sukan dalam tab Pejabat KBS. Atribut: data-kbs. Logik: js/kbs.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var K = W.MyPolitikKBS; if (!K) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-kbs="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  var SR = { rendah: 'Selamat', tepat: 'Sederhana', tinggi: 'Berani' };
  function kad(p) {
    try {
      var k = K.keadaanTemasya(p), n = k.seterusnya, h = '<div id="kad-temasya"><h3 class="mof-h">🏅 Temasya seterusnya</h3>' + kv(n.ikon + ' ' + t(n.nama), t('Bulan') + ' ' + no(n.bulan + ' / ' + n.tahun));
      if (k.sasar) { h += kv(t('Sasaran emas'), no(k.sasar.n)); } else if (k.semakSasar) { h += '<p class="note">' + t('Sasaran pingat dibuka 12 bulan sebelum temasya.') + '</p>'; } else { h += '<p class="note">' + t('Pilih sasaran emas. Gagal: Reputasi −3.') + '</p>' + k.pilihan.map(function (z) { return op('sasar:' + z.id, '🎯', no(z.n) + ' ' + t('emas'), t(SR[z.id]), t('Reputasi +' + z.rep), ''); }).join(''); }
      h += '<h3 class="mof-h">🏟️ Bida jadi tuan rumah</h3><p class="note">' + t('Sekali setiap 2 tahun. Kalah: hanya 10% kos digunakan.') + ' ' + no('2 AP') + '</p>' + k.bida.map(function (z) { return op('bida:' + z.id, z.ikon, t(z.nama), t('Peluang ' + z.peluang + '%'), no('RM ' + z.kos + ' juta'), z.sebab); }).join('');
      if (k.majlis.length) { h += '<h3 class="mof-h">📅 Malaysia tuan rumah</h3>' + k.majlis.map(function (z) { return kv(z.ikon + ' ' + t(z.nama), no(z.tahun)); }).join(''); }
      if (k.hasil.length) { h += '<h3 class="mof-h">📊 Rekod temasya</h3>' + k.hasil.map(function (z) { return kv(z.ikon + ' ' + t(z.nama) + ' ' + no(z.tahun) + (z.s ? (z.ok ? ' ✅' : ' ❌') : ''), no('🥇' + z.e + ' 🥈' + z.p + ' 🥉' + z.g)); }).join(''); }
      return h + '</div>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-kbs]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-kbs').split(':'); lapor(x[0] === 'bida' ? K.bida(x[1]) : K.sasar(x[1])); });
  W.NusaKBSUI = { kad: kad };
})(window);
/* js/sasaran-menteri-ui.js */
;/* ==========================================================================
   Nusa Politik — js/sasaran-menteri-ui.js   (v17.35)
   Sasaran menteri dalam Pejabat PM › Menteri, dan kad sasaran PM untuk pemain yang menjadi menteri. Atribut: data-ssm. Logik: js/sasaran-menteri.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikSasaranMenteri, buka = null; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-ssm="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function nama(s) { return String(s).replace(/^Menteri /, ''); }
  function bahagian(p) {
    try {
      var k = M.keadaan(p); if (!k || !k.pm || !k.senarai.length) { return ''; } var h = '<div id="kad-sasaran"><h3 class="mof-h">🎯 <span>Sasaran tahun</span> ' + no(k.tahun) + '</h3><p class="note">' + t(k.boleh ? 'Ketik satu menteri dan pilih 1 hingga 3 sasaran. Lebih banyak sasaran, lebih perlahan.' : 'Sasaran sudah dimuktamadkan. Ketik menteri untuk bertindak.') + '</p>';
      k.senarai.forEach(function (m) {
        var y = m.y, n = y ? y.maju : 0; h += '<button type="button" class="pdk-o' + (buka === m.port ? ' is-on' : '') + '" aria-expanded="' + (buka === m.port) + '" data-ssm="buka:' + esc(m.port) + '"><i aria-hidden="true">' + (n >= 100 ? '✅' : m.lewat ? '⚠️' : '🎯') + '</i><span style="flex:1"><b>' + t(nama(m.port)) + '</b><small>' + no(m.nama) + ' · KPI ' + no(m.kpi) + '</small></span><em style="font-style:normal;font-weight:700;margin-left:auto">' + (y ? no(n + '%') : t('Belum dipilih')) + '</em></button>';
        if (buka !== m.port) { return; } h += '<div style="padding:4px 0 8px 12px;border-left:3px solid var(--border)">';
        if (k.boleh) { h += m.t.map(function (z) { return '<button type="button" class="pdk-o' + (z.on ? ' is-on' : '') + '" aria-pressed="' + z.on + '" data-ssm="pilih:' + esc(m.port) + ':' + z.i + '"><i aria-hidden="true">' + (z.on ? '✔' : '＋') + '</i><span><b>' + t(z.nama) + '</b><small>' + t(z.susah) + '</small></span><em style="font-style:normal;font-weight:700;margin-left:auto">' + t('Ganjaran +' + z.ganjar) + '</em></button>'; }).join(''); } else { h += m.t.filter(function (z) { return z.on; }).map(function (z) { return kv(t(z.nama), t(z.susah)); }).join(''); }
        if (y) { h += bar('Kemajuan', n) + m.buat.map(function (b) { return op('buat:' + m.port + ':' + b.id, b.ikon, t(b.nama), t(b.nota), b.ap ? no(b.ap + ' AP') : b.rizab ? no('RM ' + b.rizab + 'b') : '', b.sebab); }).join(''); } h += '</div>';
      });
      if (k.krisis) { h += '<h3 class="mof-h">' + k.krisis.ikon + ' <span>Tugas kecemasan</span>: ' + t(k.krisis.nama) + '</h3><p class="note">' + t('Pilih paling banyak dua menteri. 1 AP setiap seorang.') + '</p>' + k.krisis.l.map(function (z) { return op('tugas:' + z.port, z.padan === 'baik' ? '🟢' : z.padan === 'sesuai' ? '🟡' : '⚪', t(nama(z.port)), t(z.padan === 'baik' ? 'Sangat sesuai' : z.padan === 'sesuai' ? 'Sesuai' : 'Kurang sesuai'), t('Krisis −' + z.n), k.krisis.sudah.indexOf(z.port) >= 0 ? 'Sudah ditugaskan.' : k.krisis.sudah.length >= 2 ? 'Paling banyak dua menteri.' : ''); }).join(''); }
      if (k.lapor) { h += '<details><summary><b>📜 <span>Laporan tahun</span> ' + no(k.lapor.tahun) + '</b></summary>' + k.lapor.l.map(function (z) { return kv((z.ok ? '✅ ' : '❌ ') + t(nama(z.p)), no(z.maju + '%')); }).join('') + kv(t('Populariti'), no((k.lapor.pop >= 0 ? '+' : '−') + Math.abs(k.lapor.pop))) + kv(t('Tadbir Urus'), no((k.lapor.rating >= 0 ? '+' : '−') + Math.abs(k.lapor.rating))) + '</details>'; } return h + '</div>';
    } catch (e) { return ''; }
  }
  function kad(p) {
    try { var k = M.keadaan(p); if (!k || k.pm) { return ''; } return '<section class="card" id="kad-sasaran-saya" data-ss-k="' + k.maju + '%"><h2 class="card__title" style="margin:0 0 4px">🎯 <span>Sasaran daripada PM</span></h2>' + kv(t(k.nama), t(k.susah)) + bar('Kemajuan', k.maju) + op('usaha', '💪', t('Tumpukan kerja pada sasaran'), t('Kemajuan +12'), no(M.CONFIG.SAYA.ap + ' AP'), k.sebab) + '<p class="note">' + t('Dinilai pada bulan 12. Gagal dua tahun berturut-turut: anda berisiko digugurkan.') + '</p></section>'; } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-ssm]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-ssm').split(':'); if (x[0] === 'buka') { buka = buka === x[1] ? null : x[1]; U().render(); return; }
    lapor(x[0] === 'pilih' ? M.pilih(x[1], x[2]) : x[0] === 'buat' ? M.buat(x[1], x[2]) : x[0] === 'tugas' ? M.tugas(x[1]) : M.usaha());
  });
  W.NusaSasaranMenteriUI = { bahagian: bahagian, kad: kad };
})(window);
/* js/presiden-pru-ui.js */
;/* ==========================================================================
   Nusa Politik — js/presiden-pru-ui.js   (v17.38)
   Kad Presiden parti: "Calon pilihan anda" dan "Had penggal ketua parti" (Tindakan › Parti), serta "Jentera pusat" semasa kempen PRU. Atribut: data-ppr.
   Logik: js/calon-pilihan.js, js/had-penggal.js, js/jentera-presiden.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var C = W.MyPolitikCalonPilihan, H = W.MyPolitikHadPenggal, J = W.MyPolitikJenteraPresiden, kw = null, bukaJ = null; if (!C || !H || !J) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-ppr="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function rm(n) { return no('RM ' + Math.round(n).toLocaleString('en')); }
  function pct(n) { return no((n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n) + '%'); }
  function tahap(n) { return n >= 50 ? 'Kubu kuat' : n >= 42 ? 'Sengit' : 'Sukar'; }
  function kotak(h) { return '<div style="border:2px solid var(--border);border-radius:12px;padding:8px 10px;margin-top:8px">' + h + '</div>'; }
  function kadHad(p) {
    try {
      var k = H.keadaan(p); if (!k) { return ''; }
      return '<section class="card" id="kad-had"><h2 class="card__title" style="margin:0 0 4px">📜 <span>Had penggal ketua parti</span></h2>' + (k.buang ? '<p class="note">' + t('Had 3 penggal sudah dibuang. Anda boleh bertanding semula tanpa had.') + '</p>' : kv(t('Penggal anda'), no(k.penggal + ' / 3')) + op('had', '🗳️', t('Usul membuang had 3 penggal'), t('Sokongan dijangka') + ' ' + no(k.sokongan + '%') + ' · ' + t('Perlu') + ' ' + no(H.CONFIG.PERLU + '%'), no(H.CONFIG.AP + ' AP'), k.sebab) + '<p class="note">' + t('Lulus: Integriti −5. Ditolak: Perwakilan −4.') + '</p>') + '</section>';
    } catch (e) { return ''; }
  }
  function orang(y) { return kotak('<b>' + no(y.nama) + '</b><p class="note" style="margin:2px 0">' + t(y.kat) + ' · ' + no(y.kerusi) + '</p>' + bar('Kesetiaan', y.setia) + op('jumpa:' + y.i, '☕', t('Jumpa'), t('Kesetiaan +' + C.CONFIG.JUMPA.setia), no(C.CONFIG.JUMPA.ap + ' AP'), y.sebab)); }
  function kadCalon(p) {
    try {
      var k = C.keadaan(p), h = ''; if (!k || (!k.buka && !k.l.length && !k.orang.length && !k.lapor.length)) { return ''; }
      if (k.lapor.length) { h += '<h3 style="margin:10px 0 4px">📣 <span>Keputusan calon anda</span></h3>' + k.lapor.map(function (z) { return kv((z.ok ? '✅ ' : '❌ ') + no(z.nama), no(z.kerusi + ' · ' + z.n + '%')); }).join(''); }
      if (k.l.length) { h += '<h3 style="margin:10px 0 4px">🪪 <span>Calon yang dihantar</span></h3>' + k.l.map(function (y) { return kotak('<b>' + no(y.o.nama) + '</b><p class="note" style="margin:2px 0">' + no(y.kerusi) + ' · ' + t('Peluang menang') + ' ' + no(y.peluang + '%') + (y.bebas ? ' · ' + t('Ada calon Bebas') : '') + '</p>' + (y.jawab.length ? '<p class="note neg">' + t(y.o.anak ? 'Ketua Bahagian marah: calon ini ahli keluarga anda.' : 'Ketua Bahagian mahukan calon tempatan.') + '</p>' + y.jawab.map(function (b) { return op('jawab:' + y.id + ':' + b.id, b.ikon, t(b.nama), t(b.nota), b.ap ? no(b.ap + ' AP') : b.rm ? rm(b.rm) : '', b.sebab); }).join('') : '')); }).join(''); }
      if (k.kerusi.length) {
        var z = k.kerusi.filter(function (x) { return x.id === kw; })[0]; h += '<h3 style="margin:10px 0 4px">📍 <span>' + (z ? 'Pilih calon' : 'Pilih kerusi') + '</span></h3>';
        if (!z) { h += k.kerusi.map(function (x) { return op('kw:' + x.id, x.kuat >= 50 ? '🟢' : x.kuat >= 42 ? '🟡' : '🔴', no(x.kerusi), t(tahap(x.kuat)) + (x.penyandang ? ' · ' + t('Penyandang mahu kekal') : ''), no(x.kuat + '%'), k.semak); }).join(''); }
        else { h += kv(no(z.kerusi), t(tahap(z.kuat)) + ' ' + no(z.kuat + '%')) + k.calon.map(function (c) { return op('letak:' + z.id + ':' + c.id, c.anak ? '👪' : '🧑‍💼', no(c.nama), t(c.anak ? 'Anak anda' : c.kat) + ' · ' + t('Kecekapan') + ' ' + no(c.cekap) + ' · ' + t('Kesetiaan') + ' ' + no(c.setia), t('Perwakilan ' + (c.anak ? '−4' : '−2')), k.semak); }).join('') + op('kw:', '↩️', t('Kerusi lain'), t('Kembali ke senarai'), ''); }
      }
      if (k.orang.length) { h += '<h3 style="margin:10px 0 4px">🤝 <span>Orang anda</span></h3><p class="note">' + t('Kesetiaan 60 ke atas: Ahli Parlimen ini menyokong anda dalam usul tidak percaya. Bawah 40: menyokong pencabar.') + '</p>' + k.orang.map(orang).join(''); }
      return '<section class="card" id="kad-calon-pilihan"><h2 class="card__title" style="margin:0 0 4px">🪪 <span>Calon pilihan anda</span></h2>' + (k.buka ? '<p class="note">' + t('Letakkan anak atau orang kepercayaan anda. Paling banyak 3 kerusi, 1 AP setiap satu.') + '</p>' : '') + h + '<p class="note">' + t('Kerusi dipilih daripada negeri anda. Semua peratus ialah simulasi.') + '</p></section>';
    } catch (e) { return ''; }
  }
  /** Panel dalam kempen PRU (js/pru-ui.js) dan keputusan selepas PRU. */
  function jentera(p) {
    try {
      var k = J.keadaan(p); if (!k) { return ''; }
      return '<section class="card" id="kad-jentera-pusat"><h2 class="card__title" style="margin:0 0 4px">🚐 <span>Jentera pusat</span></h2>' + kv(t('Pasukan tersedia'), no(k.baki + ' / ' + J.CONFIG.PASUKAN)) + '<p class="note">' + t('Anda Presiden. Bantu kerusi sukar. Setiap pasukan yang keluar menjejaskan kerusi anda sendiri: jentera −6, undi −0.5%.') + '</p>' + k.l.map(function (z) {
        var bk = bukaJ === z.i, h = op('kj:' + z.i, z.kini > 0 ? '🟢' : z.kini > -2 ? '🟡' : '🔴', no(z.kerusi), t('Jurang undi') + ' ' + pct(z.kini) + (z.tambah ? ' · ' + t('bantuan anda') + ' ' + pct(z.tambah) : ''), bk ? '▲' : '▼'); return h + (bk ? kotak(z.buat.map(function (b) { return op('j:' + z.i + ':' + b.id, b.ikon, t(b.nama), t('Undi') + ' ' + pct(b.undi) + (b.id === 'dana' ? ' · ' + t('Daripada Dana parti') : ''), b.sudah ? '✓' : b.ap ? no(b.ap + ' AP') : b.rm ? rm(b.rm) : '', b.sebab); }).join('')) : '');
      }).join('') + '<p class="note">' + t('Setiap kerusi yang berjaya diselamatkan ditambah kepada jumlah kerusi parti.') + '</p></section>';
    } catch (e) { return ''; }
  }
  function kadLapor(p) { try { var l = J.laporan(p); if (!l.length) { return ''; } return '<section class="card" id="kad-jentera-lapor"><h2 class="card__title" style="margin:0 0 4px">🚐 <span>Kerusi yang anda bantu</span></h2>' + l.map(function (z) { return kv((z.ok ? '✅ ' : '❌ ') + no(z.kerusi), pct(z.n)); }).join('') + '</section>'; } catch (e) { return ''; } }
  function kad(p) { return kadCalon(p) + kadLapor(p) + kadHad(p); }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-ppr]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-ppr').split(':'), r;
    if (x[0] === 'kw') { kw = x[1] || null; if (U().render) { U().render(); } return; } if (x[0] === 'kj') { bukaJ = bukaJ === Number(x[1]) ? null : Number(x[1]); if (U().render) { U().render(); } return; }
    r = x[0] === 'had' ? H.usul() : x[0] === 'letak' ? C.letak(x[1], x[2]) : x[0] === 'jawab' ? C.jawab(x[1], x[2]) : x[0] === 'jumpa' ? C.jumpa(Number(x[1])) : J.buat(x[1], x[2]); if (r.ok && x[0] === 'letak') { kw = null; } lapor(r);
  });
  W.NusaPresidenPRUUI = { kad: kad, jentera: jentera };
})(window);
/* js/negeri-lain-ui.js */
;/* ==========================================================================
   Nusa Politik — js/negeri-lain-ui.js   (v17.42)
   Kad "Kerajaan negeri lain" (Tindakan › Kerajaan) dan kad negeri goyah. Atribut: data-nln. Logik: js/negeri-lain.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikNegeriLain; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-nln="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function rm(n) { return no('RM ' + Math.round(n).toLocaleString('en')); }
  function kad(p) {
    try {
      var k = M.keadaan(p); if (!k) { return ''; } var b = k.bonus;
      return '<section class="card" id="kad-negeri-lain" data-ss-k="' + k.kawan + ' / ' + k.jumlah + '"><h2 class="card__title" style="margin:0 0 4px">🗺️ <span>Kerajaan negeri lain</span></h2>' + kv(t('Negeri kawan'), no(k.kawan + ' / ' + k.jumlah)) + (b ? kv(t('Populariti PRU'), no((b > 0 ? '+' : '−') + Math.abs(b))) : '') + k.l.slice().sort(function (x, y) { return (y.goyah - x.goyah) || (y.kawan - x.kawan) || x.m - y.m; }).map(function (z) { return kv((z.goyah ? '🟡 ' : z.kawan ? '🟢 ' : '🔴 ') + no(z.n), no(z.g) + ' · ' + t('majoriti') + ' ' + no(z.m)); }).join('') + '<p class="note">' + t('🟢 kawan, 🔴 lawan, 🟡 goyah. Semua negeri dikira semula selepas setiap PRU. Majoriti 3 ke bawah boleh jatuh bila-bila masa.') + '</p></section>';
    } catch (e) { return ''; }
  }
  function segera(p) {
    try {
      var k = M.keadaan(p), z = k && k.presiden ? k.l.filter(function (y) { return y.goyah; })[0] : null; if (!z) { return ''; }
      return '<section class="card isu-kad" id="kad-negeri-goyah" data-ss-t="Kerajaan negeri goyah" data-ss-k="' + esc(z.n) + '"><p class="isu-label">⚠️ ' + t('Kerajaan negeri goyah') + '</p><h2 class="card__title" style="margin:0 0 4px">' + no(z.n) + '</h2><p class="note">' + t(z.kawan ? 'Sebuah parti rakan mahu keluar. Selamatkan kerajaan negeri ini.' : 'Kerajaan lawan hampir jatuh. Anda boleh mengambil alih.') + '</p>' + bar(z.kawan ? 'Peluang bertahan' : 'Peluang mengambil alih', z.peluang) + z.buat.map(function (b) { return op(z.n + ':' + b.id, b.ikon, t(b.nama), t('Peluang +' + b.n + '%'), b.sudah ? '✓' : b.ap ? no(b.ap + ' AP') : rm(b.rm), b.sebab); }).join('') + '<p class="note">' + t('Keputusan bulan depan.') + '</p></section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-nln]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-nln').split(':'); lapor(M.buat(x[0], x[1])); });
  W.NusaNegeriLainUI = { kad: kad, segera: segera };
})(window);
/* js/persefahaman-ui.js */
;/* ==========================================================================
   Nusa Politik — js/persefahaman-ui.js   (v17.32, baris 442)
   Kad "Persefahaman parti" (Tindakan › Parti). Atribut: data-psf. Logik: js/persefahaman.js. Gaya .pdk-o dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikPersefahaman, S = W.MyPolitikSave, pilih = '', isi = []; if (!D || !M || !S) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  var no = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  var kv = W.NusaAsas.kv;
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
/* js/kosong-kerusi-ui.js */
;/* ==========================================================================
   Nusa Politik — js/kosong-kerusi-ui.js   (v17.06)
   Kad "Kosongkan kerusi lawan" (Tindakan › Parti). Logik: js/kosong-kerusi.js. Gaya .pd3-o / .pd3-m dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikKosongKerusi, S = W.MyPolitikSave, D = W.document, pilih = 'k0', tawar = [], jelas = 'rakyat', terbuka = false; if (!M || !S) { return; } var C = M.CONFIG;
  var MP = M, MD = W.MyPolitikKosongDUN || null, dewan = 'mp';   // v17.17 (baris 381): ADUN
  function guna(d) { dewan = d; M = d === 'dun' && MD ? MD : MP; C = M.CONFIG; }
  function U() { return W.NusaUI || {}; }
  var esc = W.NusaAsas.esc;
  var sk = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function rm(n) { return 'RM ' + n.toLocaleString('en'); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab, on) { return '<button type="button" class="pd3-o" data-kkr="' + a + '"' + (sebab ? ' disabled' : '') + (on === undefined ? '' : ' aria-pressed="' + !!on + '"' + (on ? ' style="background:var(--pilih, #FFF1A8);color:var(--pilih-t, #111)"' : '')) + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota.concat(sebab ? [t(sebab)] : []).join(' · ') + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function h4(s) { return '<h4 class="pd-h">' + s + '</h4>'; }
  var HASIL = { menang: '🎉 Kerusi itu milik parti anda', kalah: '❌ PRK kalah', tolak: '🙅 Tawaran ditolak', batal: '↩️ Rancangan terbatal' };
  function mood(n) { return t(n < 45 ? 'Kecewa' : n < 65 ? 'Mula resah' : 'Berpuas hati'); }
  function isi(k) {
    var x = k.x, h = '';
    if (k.dun) { h = kv('<span>Kerajaan negeri</span> ' + sk(k.dun.negeri), sk((k.dun.kami ? k.dun.anda : k.dun.lawan) + ' / ' + k.dun.jumlah) + ' · <span>majoriti</span> ' + sk(k.dun.ambang)) + (k.dun.kami ? '' : kv('Pihak anda', sk(k.dun.anda))); }
    if (x.fasa === 'kosong') {
      return '<h3>📣 <span>Kerusi kosong:</span> ' + sk(x.sas.kerusi) + '</h3><p class="note">' + t('Pilih penjelasan dan calon sebelum hujung bulan depan.') + '</p>' + h4('Penjelasan anda') + Object.keys(C.JELAS).map(function (a) { var j = C.JELAS[a]; return op('jelas:' + a, j.ikon, j.nama, [t(j.undi ? 'Undi +' + j.undi + '%' : 'Tiada kesan')].concat(j.akarUmbi ? [t('Akar Umbi +3')] : []), '', '', jelas === a); }).join('') +
        h4('Calon anda') + Object.keys(C.CALON).map(function (a) { var c = C.CALON[a]; return op('calon:' + a, c.ikon, c.nama, a === 'bekas' ? [sk(x.sas.nama)] : x.tawar.indexOf('calon') >= 0 ? [t('Mungkir janji: Reputasi −2')] : [], sk(k.asas[a] + '%')); }).join('') + '<p class="note">' + t('Peratus ialah undi permulaan. Kempen anda di tab Pemilihan menambah undi.') + '</p>';
    }
    if (x.fasa === 'prk') { return '<h3>🗳️ <span>PRK sedang berjalan:</span> ' + sk(x.sas.kerusi) + '</h3><p class="note">' + t('Bantu calon anda di tab Pemilihan. Keputusan pada awal bulan depan.') + '</p><button type="button" class="btn btn--primary btn--block" data-kkr="pergi">' + t('Buka tab Pemilihan') + '</button>'; }
    if (x.hasil && x.sas) { h += '<h3>' + t(HASIL[x.hasil]) + '</h3>' + kv('Kerusi', sk(x.sas.kerusi)) + (x.undi && /menang|kalah/.test(x.hasil) ? kv('Undi', sk(x.undi + '%')) : ''); }
    if (k.janji.length) { h += h4('Janji anda') + (k.baki ? '<p class="note neg">' + t('Tunaikan janji dalam ' + k.baki + ' bulan.') + '</p>' : '') + k.janji.map(function (j) { var T = C.TUNAI[j.id], n = C.TAWAR[j.id]; return j.siap ? kv(n.ikon + ' ' + n.nama, '✅ <span>Ditunaikan</span>') : op('tunai:' + j.id, n.ikon, n.nama, T.myr ? [sk(rm(T.myr))] : [], sk(T.ap + ' AP'), j.sebab); }).join(''); }
    if (k.sebab) { return h + '<p class="note">' + t(k.sebab) + '</p>'; } if (!k.senarai.length) { return h + '<p class="note">' + t('Tiada wakil lawan sekarang.') + '</p>'; }
    if (!k.senarai.some(function (z) { return z.id === pilih; })) { pilih = k.senarai[0].id; } var z = k.senarai.filter(function (q) { return q.id === pilih; })[0], n = M.peluang(z.setia, tawar);
    h += '<p class="note">' + t('Wakil rakyat tidak boleh bertukar parti. Pujuk dia melepaskan kerusi, kemudian menang dalam PRK.') + '</p>' + k.senarai.map(function (q) { return op('pilih:' + q.id, '👤', sk(q.nama), [sk(q.kerusi), '<span>majoriti</span> ' + sk(q.maj.toLocaleString('en')), mood(q.setia)].concat(q.setia < 65 ? [t(q.sebab)] : []), '<span>Setia</span> ' + sk(q.setia), '', q.id === pilih); }).join('') + h4('Tawaran anda');
    h += Object.keys(C.TAWAR).map(function (a) { var q = C.TAWAR[a]; return op('tawar:' + a, q.ikon, q.nama, a === 'calon' ? [t('Dia bertanding untuk parti anda')] : a === 'projek' ? [sk(rm(q.myr)), t('Selepas menang')] : a === 'jawatan' ? [t('Jika anda memerintah')] : [sk(rm(q.myr)), t('Risiko SPRM +25'), t('35% terbongkar')], sk('+' + q.mata + '%'), '', tawar.indexOf(a) >= 0); }).join('');
    return h + '<div class="pd3-m"><span>' + t('Peluang dia setuju') + '<b data-i18n-skip>' + (tawar.length ? n + '%' : '—') + '</b></span><i><i style="width:' + (tawar.length ? n : 0) + '%"></i></i></div><button type="button" class="btn btn--primary btn--block" data-kkr="hantar"' + (tawar.length ? '' : ' disabled') + '>' + t('Hantar tawaran') + ' <span data-i18n-skip>(1 AP)</span></button><p class="note">' + t('Sekali setahun. Jika ditolak: Reputasi −1.') + '</p>';
  }
  /** v17.17: keputusan yang menunggu: kerajaan negeri goyah, atau lawan memujuk ADUN anda. */
  function segera(p) {
    try {
      if (!MD || !MD.menunggu(p)) { return ''; } var k = MD.keadaan(p), h = '', G = MD.CONFIG.GOYAH, N = MD.CONFIG.ANCAM; if (!k) { return ''; }
      if (k.goyah && !k.x.goyah.tunggu) {
        h += '<section class="card jr-kad kkd-kad"><h2 class="card__title">⚠️ <span>Kerajaan negeri goyah</span></h2>' + kv('<span>Kerajaan negeri</span> ' + sk(k.dun.negeri), sk(k.dun.lawan + ' / ' + k.dun.jumlah)) + kv('Pihak anda', sk(k.dun.anda) + ' · <span>cukup majoriti</span>') +
          op('goyah:akuan', '📜', 'Kumpul akuan sumpah', [t(k.goyah.peluang + '% berjaya'), t('Bentuk kerajaan negeri baharu'), t('Gagal: Reputasi −4')], sk(G.akuan.ap + ' AP'), k.goyah.sebab.akuan) + op('goyah:bubar', '🗳️', 'Tuntut DUN dibubarkan', [t('PRN diadakan bulan ini')], sk(G.bubar.ap + ' AP'), k.goyah.sebab.bubar) + op('goyah:tunggu', '⏳', 'Tunggu', [t('Tumbang selepas 3 bulan'), t('30% pulih setiap bulan')], '', k.goyah.sebab.tunggu) + '</section>';
      }
      if (k.ancam) { h += '<section class="card jr-kad kkd-kad"><h2 class="card__title">🛡️ <span>Lawan memujuk ADUN anda</span></h2><p class="note">' + sk(k.ancam.nama) + ' · ' + sk(k.ancam.kerusi) + '</p>' + op('ancam:pertahan', '🤝', 'Pertahankan dia', [t(Math.round(N.kekal * 100) + '% kekal')], sk(N.ap + ' AP'), (Number(p.ap) || 0) < N.ap ? 'AP tidak mencukupi.' : '') + op('ancam:biar', '🚪', 'Biarkan dia pergi', [t('PRK diadakan')], '') + '</section>'; }
      return h;
    } catch (e) { return ''; }
  }
  function togol() { return '<div class="tn-seg" role="tablist" style="margin-bottom:8px"><button type="button" role="tab" class="tn-seg__b' + (dewan === 'mp' ? ' is-on' : '') + '" aria-selected="' + (dewan === 'mp') + '" data-kkr="dewan:mp">🏛️ <span>Ahli Parlimen</span></button><button type="button" role="tab" class="tn-seg__b' + (dewan === 'dun' ? ' is-on' : '') + '" aria-selected="' + (dewan === 'dun') + '" data-kkr="dewan:dun">🏢 <span>ADUN negeri anda</span></button></div>'; }
  function kad(p) { try { var kp = MP.keadaan(p), kd = MD ? MD.keadaan(p) : null; if (!kd) { guna('mp'); } else if (!kp) { guna('dun'); } var k = dewan === 'dun' ? kd : kp; if (!k) { return ''; } return '<details class="card jr-kad kkr-kad"' + (terbuka || k.x.fasa ? ' open' : '') + '><summary class="card__title">🪑 <span>Kosongkan kerusi lawan</span></summary>' + (kp && kd ? togol() : '') + isi(k) + '</details>'; } catch (e) { return ''; } }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-kkr]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-kkr').split(':'), r = null; terbuka = true;
    if (a[0] === 'dewan') { guna(a[1]); tawar = []; pilih = 'k0'; }
    else if (a[0] === 'goyah' || a[0] === 'ancam') {
      r = a[0] === 'goyah' ? MD.goyah(a[1]) : MD.ancaman(a[1]); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok && r.jaya !== false ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
      if (r.prn) { U().gotoTab('pemilihan'); } else if (r.lobi && W.NusaPRU_UI) { var K = W.MyPolitikKabinet, mb = K.maklumatMB(S.loadPlayer()); if (mb && mb.boleh && W.NusaPRU_UI.menteriBesar) { await W.NusaPRU_UI.menteriBesar(); } else { W.NusaPRU_UI.lobi(); } } return;
    }
    else if (a[0] === 'pilih') { pilih = a[1]; } else if (a[0] === 'jelas') { jelas = a[1]; } else if (a[0] === 'tawar') { var i = tawar.indexOf(a[1]); if (i >= 0) { tawar.splice(i, 1); } else { tawar.push(a[1]); } } else if (a[0] === 'calon') { r = M.mulaPRK(a[1], jelas); } else if (a[0] === 'tunai') { r = M.tunai(a[1]); } else if (a[0] === 'pergi') { U().gotoTab('pemilihan'); return; }
    else if (a[0] === 'hantar') { if (tawar.indexOf('wang') >= 0 && U().modal && !(await U().modal({ tajuk: '💰 Beri wang?', isi: '<p>' + t('Memberi wang kepada wakil rakyat ialah rasuah. Risiko SPRM +25, dan 35% akan terbongkar.') + '</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--danger' }] }))) { return; } r = M.tawarkan(pilih, tawar); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (r.ok) { tawar = []; } }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok && r.jaya !== false ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  D.addEventListener('toggle', function (ev) { var e = ev.target; if (e && e.classList && e.classList.contains('kkr-kad') && e.isConnected) { terbuka = e.open; if (e.open && W.MyPolitikKerusiParti && W.MyPolitikKerusiParti.muat && !W.MyPolitikKerusiParti.dataSegera()) { W.MyPolitikKerusiParti.muat().then(function () { if (U().render) { U().render(); } }); } } }, true);
  W.NusaKosongKerusiUI = { kad: kad, segera: segera };
})(window);
/* js/ciri-pemimpin-ui.js */
;/* ==========================================================================
   Nusa Politik — js/ciri-pemimpin-ui.js   (v17.07)
   Kad kereta rasmi, dasar ditentang (U-turn) dan payung terjun. Logik: js/ciri-pemimpin.js. Gaya .pd3-o / .pd3-m dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikCiriPemimpin, S = W.MyPolitikSave, D = W.document, buka = {}; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  var esc = W.NusaAsas.esc;
  var sk = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function rm(n) { return 'RM ' + n.toLocaleString('en'); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pd3-o" data-crp="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota.concat(sebab ? [t(sebab)] : []).join(' · ') + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function meter(l, n) { return '<div class="pd3-m"><span>' + t(l) + '<b data-i18n-skip>' + n + '%</b></span><i><i style="width:' + n + '%"></i></i></div>'; }
  function kotak(id, tajuk, isi, on) { return '<details class="card jr-kad crp-kad" data-crp-k="' + id + '"' + (on || buka[id] ? ' open' : '') + '><summary class="card__title">' + tajuk + '</summary>' + isi + '</details>'; }
  function kesanKereta(k) { return k.pop ? 'Populariti ' + (k.pop > 0 ? '+' : '−') + Math.abs(k.pop) : k.belia ? 'Belia +' + k.belia : 'Akar Umbi +' + k.akarUmbi; }
  function kereta(p) {
    if (!M.layakKereta(p)) { return ''; } var x = M.kereta(p), h;
    if (!x) { h = '<p class="note">Pilih sekali untuk penggal ini. Semua jenama ialah rekaan.</p>' + Object.keys(M.KERETA).map(function (a) { var k = M.KERETA[a]; return op('kereta:' + a, k.ikon, k.nama, [t(k.ket), sk(rm(k.kos)) + ' <span>sebulan</span>'], t(kesanKereta(k))); }).join(''); return kotak('kereta', '🚗 <span>Kereta rasmi</span>', h, true); }
    var K = M.KERETA[x.id]; h = kv('Kereta', K.ikon + ' ' + t(K.nama)) + kv('Kos sebulan', sk(rm(K.kos))) + meter('Ketahanan', Math.round(x.tahan));
    if (x.acara) { h = '<div class="banner banner--warn" role="alert"><strong>🔧 <span>Kereta rasmi rosak di lebuh raya</span></strong><span>Orang ramai merakam anda menunggu di tepi jalan.</span></div>' + Object.keys(M.CK.PILIH).filter(function (a) { return a !== 'import' || x.id !== 'mewah'; }).map(function (a) { var c = M.CK.PILIH[a]; return op('rosak:' + a, c.ikon, c.nama, [t(c.kesan)], c.myr ? sk(rm(c.myr)) : '', c.myr && S.cukupDana && !S.cukupDana(p, c.myr) ? 'Dana tidak mencukupi.' : ''); }).join('') + h; }
    return kotak('kereta', '🚗 <span>Kereta rasmi</span>', h, !!x.acara);
  }
  function dasar(p) {
    var u = M.keadaan(p).uturn; if (!u || (!u.dasar && !u.n) || (u.dasar && u.dasar.fasa === 'akan' && !u.n)) { return ''; } var d = u.dasar, h = '', C = M.CU;
    if (d && d.fasa === 'tentang') { h = '<h3>📉 ' + t(d.nama) + '</h3>' + meter('Sokongan rakyat', d.sokong) + kv('Kesan sebulan', t('Populariti −2'), 1) + op('dasar:terus', '💪', 'Teruskan', [t('Tiga bulan lagi, kemudian Integriti +2')]) + op('dasar:pinda', '✏️', 'Pinda sebahagian', [t('Populariti +3'), t('Dikira satu U-turn')], '<span data-i18n-skip>1 AP</span>', (Number(p.ap) || 0) < C.PINDA.ap ? 'AP tidak mencukupi.' : '') + op('dasar:tarik', '↩️', 'Tarik balik sepenuhnya', [t('Populariti +7'), t('Dikira satu U-turn')]); }
    else if (d && d.fasa === 'terus') { h = '<h3>💪 ' + t(d.nama) + '</h3><p class="note">Anda mempertahankan dasar ini. Populariti −2 sebulan sehingga hasilnya kelihatan.</p>'; }
    if (u.n) { h += meter('Imej tidak konsisten', Math.min(100, u.n * 20)) + kv('U-turn penggal ini', sk(u.n)) + '<p class="note">' + t(u.n >= 3 ? 'Kesan dasar baharu −40%. Setiap U-turn lagi: Reputasi −2.' : u.n === 2 ? 'Kesan dasar baharu −20%.' : 'U-turn kedua melemahkan dasar baharu.') + '</p>'; }
    return kotak('dasar', '🔄 <span>Dasar ditentang</span>', h, !!(d && d.fasa === 'tentang'));
  }
  function kadKerajaan(p) { try { return dasar(p) + kereta(p); } catch (e) { return ''; } }
  function perlu(p) { try { var x = M.kereta(p), u = M.keadaan(p).uturn; return !!((x && x.acara) || (u && u.dasar && u.dasar.fasa === 'tentang')); } catch (e) { return false; } }
  function kadParti(p) {
    try {
      var k = M.keadaan(p).payung, x = k.x, h; if (/Hanya Presiden/.test(k.sebab)) { return ''; } if (k.sebab && !x) { return ''; }
      if (!k.sebab) { h = '<h3>' + sk(k.kw) + '</h3><p class="note">Kerusi ini sukar dimenangi. Siapa calon anda?</p>' + Object.keys(M.CALON).map(function (a) { var c = M.CALON[a]; return op('calon:' + a, c.ikon, c.nama, c.ket.split(', ').map(t).concat(c.protes ? [t('Mungkin diprotes')] : []), '<span>Undi</span> ' + sk(c.undi + '%'), (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''); }).join(''); return kotak('payung', '🪂 <span>Calon kerusi sukar</span>', h, false); }
      if (x.fasa === 'selesai') { return kotak('payung', '🪂 <span>Calon kerusi sukar</span>', kv(sk(x.kw), x.menang ? '✅ <span>Menang</span>' : '❌ <span>Kalah</span>', !x.menang) + '<p class="note">' + t(k.sebab) + '</p>', false); }
      h = '<h3>' + sk(x.kw) + '</h3>' + kv('Calon', M.CALON[x.calon].ikon + ' ' + t(M.CALON[x.calon].nama)) + meter('Jentera tempatan', x.jentera) + meter('Peluang menang', k.peluang);
      if (x.fasa === 'reaksi') { h = '<div class="banner banner--warn" role="alert"><strong>😠 <span>Cawangan enggan bekerja</span></strong><span>Mereka mahu calon tempatan.</span></div>' + h + Object.keys(M.REAKSI).map(function (a) { var c = M.REAKSI[a]; return op('protes:' + a, c.ikon, c.nama, c.kesan.split(', ').map(t), c.ap ? sk(c.ap + ' AP') : '', c.ap && (Number(p.ap) || 0) < c.ap ? 'AP tidak mencukupi.' : ''); }).join(''); } else { h += '<p class="note">Keputusan diketahui selepas PRU.</p>'; }
      return kotak('payung', '🪂 <span>Calon kerusi sukar</span>', h, x.fasa === 'reaksi');
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-crp]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-crp').split(':'), F = { kereta: M.pilihKereta, rosak: M.jawabRosak, calon: M.hantarCalon, protes: M.jawabProtes, dasar: M.jawabDasar }[a[0]], r = F(a[1]), k = b.closest('[data-crp-k]'); if (k) { buka[k.getAttribute('data-crp-k')] = true; }
    if (a[0] === 'calon' && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.protes ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); }
  });
  D.addEventListener('toggle', function (ev) { var e = ev.target; if (e && e.getAttribute && e.getAttribute('data-crp-k') && e.isConnected) { buka[e.getAttribute('data-crp-k')] = e.open; } }, true);
  W.NusaCiriPemimpinUI = { kadKerajaan: kadKerajaan, kadParti: kadParti, perlu: perlu };
})(window);
/* js/senarai-janji-ui.js */
;/* Nusa Politik — js/senarai-janji-ui.js (v17.16): kad "Janji belum ditunaikan" (Tindakan › Kerajaan) dan senarai dalam Rapor kerajaan. */
(function (W) {
  'use strict';
  var M = W.MyPolitikSenaraiJanji; if (!M) { return; }
  var esc = W.NusaAsas.esc;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function baris(x) {
    return '<div class="prkl-act"><div><b>' + x.ikon + ' ' + t(x.nama) + '</b><small><span>Kepada</span> ' + t(x.kepada) + (x.maju === null ? '' : ' · ' + t('Kemajuan ' + x.maju + '%')) + (x.baki === null ? '' : ' · ' + t('baki ' + x.baki + ' bulan')) + '</small></div><button type="button" class="btn btn--sm' + (x.baki !== null && x.baki <= 3 ? ' btn--gold' : '') + '" data-act="ke-sub" data-v="' + x.ke + '" data-sj="' + esc(x.id) + '">Tunaikan</button></div>';
  }
  function senarai(l) { return l.map(baris).join(''); }
  function kad(p) {
    try { var l = M.senarai(p); return l.length ? '<section class="card sj-kad"><h2 class="card__title" style="margin:0 0 4px">📌 <span>Janji belum ditunaikan</span> <span class="badge" data-i18n-skip>' + l.length + '</span></h2><p class="note">Yang paling hampir tarikh akhir di atas.</p>' + senarai(l) + '</section>' : ''; } catch (e) { return ''; }
  }
  /** Tekan "Tunaikan": tatal ke kad berkenaan selepas tab dibuka. */
  var KE = { m: '.pru-janji-kad', g: '.mj-janji', p: '.pkt-kad', k: '.kkr-kad', j: '.mpg-kad' };
  W.document.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-sj]') : null; if (!b) { return; } var s = KE[b.getAttribute('data-sj').charAt(0)]; W.setTimeout(function () { var e = s && W.document.querySelector(s); if (e && e.scrollIntoView) { if (e.tagName === 'DETAILS') { e.open = true; } e.scrollIntoView({ block: 'center' }); } }, 350); });
  W.NusaSenaraiJanjiUI = { kad: kad, senarai: senarai };
})(window);
/* js/bersara-ui.js */
;/* Nusa Politik — js/bersara-ui.js (v17.20): kehidupan selepas bersara di skrin Rumusan Kerjaya (#legasi). Logik: js/bersara.js. Dipanggil oleh js/app.js paparLegasi. */
(function (W) {
  'use strict';
  var M = W.MyPolitikBersara, S = W.MyPolitikSave, D = W.document; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  var esc = W.NusaAsas.esc;
  var sk = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab, on) { return '<button type="button" class="pd3-o" data-bsr="' + esc(a) + '"' + (sebab ? ' disabled' : '') + (on === undefined ? '' : ' aria-pressed="' + !!on + '"' + (on ? ' style="background:var(--pilih,#FFF1A8);color:var(--pilih-t,#111)"' : '')) + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota.concat(sebab ? [t(sebab)] : []).join(' · ') + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function meter(l, n) { return '<div class="pd3-m"><span>' + t(l) + '<b data-i18n-skip>' + Math.round(n) + '</b></span><i><i style="width:' + Math.max(0, Math.min(100, n)) + '%"></i></i></div>'; }
  var NOTA = { keluarga: ['Keharmonian +4'], memoir: ['Tiga bahagian', 'Royalti RM 45,000', 'Pengaruh +6'], sihat: ['Kesihatan +5'], ceramah: ['RM 5,000', 'Pengaruh +2'], kenal: ['Kesediaan +6'], dana: ['RM 100,000', 'Waris menerima 100%'] };
  function tajuk(k) { return '<h2 class="legasi__sub">🏡 ' + t(k.b.wafat ? 'Hayat selepas bersara' : 'Kehidupan bersara') + ' · ' + sk(k.tahun) + ' · ' + t('bulan ' + k.bulan) + '</h2>'; }
  function log(k) { return k.b.log.length ? '<ul class="lg-tl">' + k.b.log.map(function (x) { return '<li><b class="lg-tl__y">' + x.tahun + '</b>' + t(x.m) + '</li>'; }).join('') + '</ul>' : ''; }
  function html(p) {
    if (M.boleh(p)) { return '<div class="bsr-kad"><h2 class="legasi__sub">🏡 <span>Hidup tidak tamat di sini</span></h2><p class="note">' + t('Teruskan hidup sebagai negarawan. Bimbing pewaris anda, tulis memoir dan beri nasihat kepada parti.') + '</p>' + op('mula', '🏡', 'Bersara dan hidup terus', [t('Satu giliran ialah tiga bulan'), t('Serah legasi bila-bila masa')], '') + '</div>'; }
    var k = M.keadaan(p); if (!k) { return ''; } if (k.b.wafat) { return '<div class="bsr-kad">' + tajuk(k) + kv('Tempoh bersara', t(k.tahunBersara + ' tahun')) + kv('Meninggal dunia pada usia', t(k.umur + ' tahun')) + log(k) + '</div>'; }
    var h = '<div class="bsr-kad">' + tajuk(k) + kv('Umur', t(k.umur + ' tahun')) + kv('Wang', sk(rm(k.myr))) + meter('Kesihatan', k.kesihatan) + meter('Pengaruh negarawan', k.pengaruh);
    if (k.acara) { h += '<div class="banner banner--gold"><strong>🎖️ ' + t(k.acara.tajuk) + '</strong>' + t(k.acara.isi) + '</div>' + k.acara.p.map(function (z, i) { return op('jawab:' + i, z.ikon, t(z.nama), z.kesan.map(t), ''); }).join(''); }
    else {
      h += '<h3 class="kl-h">' + t('Giliran ini') + ' · ' + t('Tenaga') + ' ' + sk(k.tenaga + ' / ' + M.CONFIG.TENAGA) + '</h3>' + k.tindakan.map(function (a) { return op('buat:' + a.id, a.ikon, a.nama, (a.id === 'memoir' ? [t('Bahagian ' + Math.min(3, k.b.memoir + 1) + ' daripada 3')].concat(NOTA.memoir.slice(1).map(t)) : NOTA[a.id].map(t)), a.tenaga ? t(a.tenaga + ' tenaga') : '', a.sebab); }).join('');
    }
    if (k.pewaris.length) { h += '<h3 class="kl-h">🌱 ' + t('Pewaris anda') + '</h3>' + k.pewaris.slice(0, 6).map(function (a) { return op('waris:' + a.id, a.j === 'L' ? '👨' : '👩', sk(a.nama), [t('umur ' + a.umur), t('Minat ' + Math.round(a.minat))], t('Kesediaan') + ' ' + sk(a.sedia), '', a.id === k.b.pewaris); }).join(''); }
    h += '<button type="button" class="btn btn--gold btn--block" data-bsr="maju"' + (k.acara ? ' disabled' : '') + '>⏩ ' + t('Tiga bulan seterusnya') + '</button><p class="note">' + t('Risiko meninggal dunia setahun: ' + k.risiko + '%.') + ' ' + t('Bonus kepada waris sekarang: Reputasi +' + k.bonus.rep + '.') + '</p>' + log(k);
    return h + '</div>';
  }
  /** Letak di bawah kepala rumusan. Tajuk bahagian waris diubah kepada "Serah legasi" jika pemain masih hidup. */
  function pasang(l, p) {
    try { var x = html(p), k = l.querySelector('.legasi__kepala'); if (!x || !k) { return; } k.insertAdjacentHTML('afterend', x); if (M.aktif(p)) { var w = l.querySelector('.kl-legasi .legasi__sub'); if (w) { w.innerHTML = '🕊️ <span>Serah legasi</span>'; } } } catch (e) { /* abaikan */ }
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-bsr]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-bsr').split(':'), r, l = D.getElementById('legasi'), y = l ? l.scrollTop : 0, wy = W.scrollY;
    r = a[0] === 'mula' ? M.mula() : a[0] === 'buat' ? M.tindak(a[1]) : a[0] === 'jawab' ? M.jawab(Number(a[1])) : a[0] === 'waris' ? M.pilihPewaris(a.slice(1).join(':')) : M.maju();
    if (U().toast && (r.mesej || !r.ok)) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } if (a[0] !== 'mula') { if (l) { l.scrollTop = y; } W.scrollTo(0, wy); } else { if (l) { l.scrollTop = 0; } W.scrollTo(0, 0); }
    if (r.wafat && U().modal) { await U().modal({ tajuk: '🕊️ Al-Fatihah', isi: r.berita.map(function (m) { return '<p>' + t(m) + '</p>'; }).join('') + '<p>' + t('Waris anda boleh menyambung legasi di bawah.') + '</p>' }); }
  });
  W.NusaBersaraUI = { pasang: pasang };
})(window);
/* js/bersih-sprm-ui.js */
;/* Nusa Politik — js/bersih-sprm-ui.js (v17.22): kad "Turunkan risiko dengan cara sah" di Profil › Peribadi › Harta › Integriti. Logik: js/bersih-sprm.js. Atribut data-brs. */
(function (W) {
  'use strict';
  var M = W.MyPolitikBersih, S = W.MyPolitikSave, D = W.document; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function t(s) { return '<span>' + s + '</span>'; }
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  var kv = W.NusaAsas.kv;
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pd3-o" data-brs="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + (sebab ? t(sebab) : nota.map(t).join(' · ')) + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function seksi(tajuk, isi, buka) { return '<details class="pg-det"' + (buka ? ' open' : '') + '><summary>' + t(tajuk) + '</summary>' + isi + '</details>'; }
  function kad(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG; if (!k) { return ''; } var b = k.sebab, sk = function (n) { return '<span data-i18n-skip>' + n + '</span>'; };
      return '<section class="card brs-kad"><h3 class="card__title" style="margin:0 0 4px">🧹 ' + t('Turunkan risiko dengan cara sah') + '</h3>' + kv('Peluang disiasat bulan ini', sk(k.peluang + '%')) + kv('Turun sendiri setiap bulan', sk('−' + k.susut)) +
        kv('Rekod bersih', k.sijil ? t('🏅 Sijil integriti') : t(k.bersih + ' daripada 12 bulan')) +
        seksi('📜 Isytihar semua harta', op('isytihar:umum', '📜', 'Isytihar kepada umum', ['Risiko SPRM −' + k.turunAset, 'Integriti +' + C.ISYTIHAR.umum.integriti, 'Cukai ' + rm(k.cukai)], sk('2 AP'), b.umum) + op('isytihar:sprm', '🔏', 'Isytihar kepada SPRM sahaja', ['Risiko SPRM −' + Math.round(k.turunAset / 2), 'Cukai ' + rm(k.cukai)], sk('1 AP'), b.sprm), !b.umum) +
        seksi('↩️ Serahkan semula wang', op('pulang:semua', '💵', 'Pulangkan semua', ['Bukti dipadam', 'Risiko SPRM −' + k.turunWang, 'Reputasi ' + C.PULANG.reputasi], k.wang ? sk(rm(k.wang)) : '', b.semua) + op('pulang:separuh', '🪙', 'Bayar separuh dahulu', ['Nilai bukti tinggal separuh', 'Risiko SPRM −' + Math.round(k.turunWang / 2)], k.wang ? sk(rm(k.wang / 2)) : '', b.separuh), !!k.wang) +
        seksi('🧑‍⚖️ Lantik penasihat', op('audit', '🧮', 'Juruaudit bebas', ['Punca lain dan jalan pintas menjadi separuh'], sk(rm(C.AUDIT.kos)), b.audit) + op('peguam', '🧑‍⚖️', 'Peguam pematuhan', ['Risiko SPRM −' + C.PEGUAM.susut + ' sebulan selama ' + C.PEGUAM.bulan + ' bulan'], sk(rm(C.PEGUAM.kos)) + ' ' + t('sebulan'), k.peguam ? 'Baki ' + k.peguam + ' bulan' : b.peguam) + op('konflik', '🏢', 'Lepaskan jawatan bertindih', ['Jawatan GLC, syarikat dan pengarah dilepaskan', 'Risiko SPRM −' + k.konflik], '', b.konflik)) +
        seksi('🤝 Hadir ke SPRM secara sukarela', op('sukarela', '🗣️', 'Beri keterangan penuh', ['Kes ditutup ' + Math.round(C.SUKARELA.peluang * 100) + '%', 'Denda ' + rm(k.denda)], sk('3 AP'), b.sukarela) + op('saksi', '🕵️', 'Jadi saksi pendakwa', ['Risiko SPRM ' + C.SAKSI.risiko, 'Sokongan AJK dan Perwakilan ' + C.SAKSI.parti], sk('3 AP'), b.saksi) + '<p class="note">Jika keterangan gagal, siasatan dibuka tetapi hukuman anda separuh.</p>') +
        '<p class="note">' + t('Rekod bersih 12 bulan memberi Reputasi +4, Risiko SPRM turun 2 sebulan dan pencabar kurang menyerang.') + '</p></section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-brs]') : null, a, u = U(); if (!b || b.disabled) { return; } a = b.getAttribute('data-brs');
    if (/^(sukarela|saksi|konflik)$/.test(a) && u.modal && !(await u.modal({ tajuk: '⚖️ Teruskan?', isi: '<p>' + (a === 'sukarela' ? 'Anda akan membuat pengakuan penuh. Jika gagal, siasatan dibuka serta-merta.' : a === 'saksi' ? 'Anda akan memberi keterangan terhadap orang lain. Parti tidak akan melupakannya.' : 'Semua jawatan GLC, syarikat sampingan dan jawatan pengarah anda dilepaskan.') + '</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }))) { return; }
    var r = M.buat(a); if (a === 'sukarela' && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (u.toast) { u.toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (u.render) { u.render(); }
  });
  W.NusaBersihUI = { kad: kad };
})(window);
/* js/skandal-ui.js */
;/* Nusa Politik — js/skandal-ui.js (v17.23): kad skandal di tab Tindakan. Logik: js/skandal.js. Atribut data-skd. */
(function (W) {
  'use strict';
  var M = W.MyPolitikSkandal, S = W.MyPolitikSave, D = W.document; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function t(s) { return '<span>' + s + '</span>'; }
  function sk(s) { return '<span data-i18n-skip>' + s + '</span>'; }
  var kv = W.NusaAsas.kv;
  function meter(l, n) { return '<div class="pd3-m"><span>' + t(l) + '<b data-i18n-skip>' + Math.round(n) + '%</b></span><i><i style="width:' + Math.max(0, Math.min(100, n)) + '%"></i></i></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pd3-o" data-skd="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + (sebab ? t(sebab) : nota.map(t).join(' · ')) + '</small></span>' + (kanan ? '<em>' + sk(kanan) + '</em>' : '') + '</button>'; }
  function kad(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG, h = '', b, x; if (!k) { return ''; } b = k.sebab; x = k.kini;
      if (x) {
        h += '<section class="card skd-kad" data-ss-t="Skandal"><h2 class="card__title" style="margin:0 0 4px">' + x.j.ikon + ' ' + t(x.j.nama) + '</h2><p>' + x.j.isi + '</p>' + meter('Kekuatan bukti', x.bukti) +
          '<div class="pd3-tg" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:8px 0">' + C.TAHAP.map(function (z, i) { return '<div style="padding:8px 4px;text-align:center;border:2px solid var(--text,#111);' + (i === x.t ? 'background:var(--pilih,#FFF1A8);color:var(--pilih-t,#111)' : 'opacity:.6') + '"><div aria-hidden="true">' + z.ikon + '</div><small>' + t(z.nama) + '<br>' + t('Reputasi') + ' ' + sk(i === 2 ? (k.putus ? x.rep || z.rep : k.kesanPenuh) : z.rep) + '</small></div>'; }).join('') + '</div>' +
          kv('Hanya anda yang tahu', t(x.benar ? 'Tuduhan ini benar' : 'Tuduhan ini palsu')) + (x.nafi ? kv('Penafian terdahulu', sk(x.nafi)) : '') + (k.hutang ? kv('Hutang kredibiliti', sk(k.hutang)) : '');
        if (k.putus) { h += '<p><b>' + t('Bukti penuh sudah keluar. Pilih sebelum bulan depan.') + '</b></p>' + op('cuti', '🚪', 'Bercuti daripada jawatan', ['Kesan Reputasi separuh', 'AP −' + C.CUTI.ap + ' sebulan selama ' + C.CUTI.bulan + ' bulan'], '', b.cuti) + op('tahan', '🛡️', 'Bertahan', ['Undi parti: peluang kekal ' + k.tahan + '%', 'Jika kalah, keahlian digantung'], '', b.tahan); }
        else {
          h += op('nafi', '🙅', 'Nafi sekeras-kerasnya', x.benar ? ['Reda sekarang', 'Hutang kredibiliti +' + C.HUTANG.nafi] : ['Peluang selesai ' + Math.round(C.PALSU.nafi * 100) + '%'], '1 AP', b.nafi) + op('dedah', '📜', 'Dedah semuanya', ['Skandal tamat', 'Reputasi ' + C.DEDAH.reputasi], '2 AP', b.dedah) +
            op('alih', '🔀', 'Alih perhatian kepada dasar baharu', ['Bukti naik separuh selama ' + C.ALIH + ' bulan'], '2 AP', b.alih) + op('maaf', '🙇', 'Minta maaf', ['Bukti ' + C.MAAF.bukti, 'Reputasi ' + C.MAAF.reputasi, 'Akar Umbi +' + C.MAAF.akar], '1 AP', b.maaf) +
            '<p class="note">' + t('Bukti naik 10 hingga 20 setiap bulan. Menafikan perkara yang benar menambah kesan apabila bukti penuh keluar.') + '</p>';
        }
        h += '</section>';
      }
      if (!x && (k.pulih || k.cuti || k.hutang)) {
        h += '<section class="card skd-pulih"><h2 class="card__title" style="margin:0 0 4px">🌱 ' + t('Pemulihan nama') + '</h2>' + (k.cuti ? kv('Bercuti daripada jawatan', t(k.cuti + ' bulan lagi')) : '') + (k.hutang ? kv('Hutang kredibiliti', sk(k.hutang)) : '') +
          (k.pulih ? meter('Kepercayaan pulih', k.pulih.n) + op('khidmat', '🤝', 'Khidmat kawasan', ['Pemulihan +' + C.PULIH.khidmat, 'Sekali sebulan'], '1 AP', b.khidmat) + op('temu', '🎙️', 'Temu bual jujur', ['Pemulihan +' + C.PULIH.temu, 'Sekali sahaja'], '1 AP', b.temu) + '<p class="note">' + t('Pulih penuh memberi Reputasi +3. Skandal kedua memadam kemajuan ini.') + '</p>' : '') + '</section>';
      }
      if (k.lawan) {
        h += '<section class="card skd-lawan"><h2 class="card__title" style="margin:0 0 4px">📬 ' + t('Sampul tanpa nama') + '</h2><p>' + t(k.lawan.nama) + '</p>' + (k.lawan.tahap === 'semak' ? kv('Sedang disahkan', t(k.lawan.baki + ' bulan lagi')) : k.lawan.tahap === 'sah' ? op('l-dedah', '📣', 'Dedahkan dokumen yang sah', ['Reputasi +' + C.LAWAN.rep, 'Tiada risiko saman'], '', b['l-dedah'])
          : op('l-sah', '🔎', 'Sahkan dahulu', ['Siap dalam ' + C.LAWAN.sah + ' bulan'], '2 AP', b['l-sah']) + op('l-kini', '📣', 'Dedahkan sekarang', [Math.round(C.LAWAN.fitnah * 100) + '% dokumen itu palsu dan anda disaman'], '', b['l-kini'])) + op('l-buang', '🗑️', 'Buang', ['Integriti +' + C.LAWAN.integriti], '', b['l-buang']) + '</section>';
      }
      return h;
    } catch (e) { return ''; }
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-skd]') : null, a, u = U(); if (!b || b.disabled) { return; } a = b.getAttribute('data-skd');
    if (a === 'tahan' && u.modal && !(await u.modal({ tajuk: '🛡️ Bertahan?', isi: '<p>' + t('Peluang kekal ' + M.peluangTahan(S.loadPlayer()) + '%. Jika kalah, semua jawatan parti anda hilang.') + '</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }))) { return; }
    var r = M.buat(a); if (/^(tahan|nafi|l-kini)$/.test(a) && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (u.toast) { u.toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (u.render) { u.render(); }
  });
  W.NusaSkandalUI = { kad: kad, perlu: function (p) { return M.perlu(p); } };
})(window);
/* js/pencalonan-ui.js */
;/* Nusa Politik — js/pencalonan-ui.js (v17.16): tetingkap peluang kedua, kerusi pilihan parti, malam pengumuman calon dan bantahan akar umbi (js/pencalonan.js). Dipanggil oleh js/pru-ui.js alir(). */
(function (W) {
  'use strict';
  var M = W.MyPolitikPencalonan, S = W.MyPolitikSave; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  var esc = W.NusaAsas.esc;
  function sk(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function rm(n) { return 'RM ' + Number(n).toLocaleString('en'); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function op(id, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pd3-o" data-pilih="' + esc(id) + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function toast(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } }
  function segar() { if (U().render) { U().render(); } }
  function lbl(j) { return j === 'DUN' ? sk('DUN') : '<span>Parlimen</span>'; }
  function ap(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  var LAWAN = { selamat: ['🟢', 'Lawan lemah'], marginal: ['🟡', 'Lawan sederhana'], sukar: ['🔴', 'Lawan kuat'] };
  /** Semua kerusi daripada peta. */
  async function kolam(p) {
    var G = W.MyPolitikGeo; if (!G || !G.muat) { return []; } try { await G.muat(['negeri', 'parlimen', 'dun']); } catch (e) { return []; }
    function n(x) { return String(x || '').toLowerCase().replace(/[^a-z]/g, ''); } var nama = {}, k0 = G.kunciDariCawangan ? G.kunciDariCawangan(p) : {}, sendiri = k0 && k0.negeri != null ? String(k0.negeri) : '';
    G.getFitur('negeri').forEach(function (z) { nama[String(z.id)] = z.nama; if (!sendiri && n(z.nama) === n(p.negeri)) { sendiri = String(z.id); } });
    return [['PARLIMEN', 'parlimen'], ['DUN', 'dun']].reduce(function (o, z) { return o.concat(G.getFitur(z[1]).map(function (f) { return { jenis: z[0], nama: f.nama, kod: f.id, negeri: nama[String(f.negeri)] || '', negeriSama: String(f.negeri) === sendiri, sendiri: false }; })); }, []);
  }
  /** Keputusan jawatankuasa. Pulang { diluluskan } jika kerusi baharu diperoleh, 'BANTU', atau null. */
  async function ditolak(mesej) {
    for (var g = 0; g < 8; g++) {
      var p = S.loadPlayer(); if (!M.boleh(p)) { return null; }
      var v = await U().modal({ tajuk: '📋 Keputusan jawatankuasa', isi: (mesej ? '<p>' + esc(mesej) + '</p>' : '') + '<p class="note">Anda boleh cuba kerusi lain sekali lagi.</p>' + op('LAIN', '📍', 'Mohon kerusi lain', t('Pilih sendiri kawasan'), sk(M.CONFIG.AP + ' AP'), ap(p, M.CONFIG.AP)) + op('SERAH', '🏛️', 'Serah kepada parti', t('Parti menempatkan anda'), t('Percuma')) + op('BANTU', '🤝', 'Bantu calon parti', t('Akar Umbi +3') + ' · ' + t('Reputasi +1'), ''), butang: [{ label: 'Kembali', nilai: false }] });
      if (!v || v === 'BANTU') { return v || null; } var K = await kolam(p), r = v === 'LAIN' ? await pilih(p, K) : await parti(K); if (r === 'kembali') { mesej = ''; continue; } return r;
    }
    return null;
  }
  async function pilih(p, K) {
    var l = M.kosong(p, K); if (!l.length) { toast({ ralat: 'Tiada kerusi untuk pilihan ini.' }); return 'kembali'; }
    var v = await U().modal({ tajuk: '📍 Kerusi yang masih kosong', isi: l.map(function (k, i) { return op(String(i), LAWAN[k.tahap][0], lbl(k.jenis) + ' ' + sk(k.nama), (k.negeriSama ? t('Negeri sama') : t('Negeri lain') + ' · ' + t('Calon import')) + ' · ' + t(LAWAN[k.tahap][1]), sk(k.peluang + '%')); }).join('') + '<p class="note"><span>Peratus ialah peluang dipilih sebagai calon.</span> <span>Satu permohonan tambahan sahaja.</span></p>', butang: [{ label: 'Kembali', nilai: false }] });
    if (!v) { return 'kembali'; } if (l[v].jenis === 'PARLIMEN' && !(await senat())) { return 'kembali'; } return keputusan(M.mohon(l[v]));
  }
  async function senat() { return !(W.MyPolitikSenatUI && !(await W.MyPolitikSenatUI.sahkanBertanding())); }
  async function parti(K) {
    for (var g = 0; g < 4; g++) {
      var r = M.serah(K); if (!r.ok) { toast(r); return 'kembali'; } var p = S.loadPlayer(), k = r.tawar.kerusi, N = M.CONFIG.MINTA;
      var v = await U().modal({ tajuk: '📞 Panggilan ibu pejabat', isi: '<p>' + (k.tahap === 'sukar' ? 'Pimpinan mahu anda bertanding di kerusi sukar ini.' : 'Pimpinan mahu anda bertanding di kerusi ini.') + '</p>' + kv('Kerusi', lbl(r.tawar.jenis) + ' ' + sk(k.nama)) + kv('Negeri', sk(k.negeri)) + kv('Kekuatan parti di situ', sk(r.tawar.kuat + '%'), r.tawar.kuat < 45) +
        op('ya', '✅', 'Terima', t('Sokongan Perwakilan +' + M.CONFIG.TERIMA.perwakilan), '') + op('minta', '🗣️', 'Minta kerusi lebih baik', t(N.peluang * 100 + '% berjaya'), sk(N.ap + ' AP'), r.minta ? 'Sudah diminta.' : ap(p, N.ap)) + op('tidak', '🚫', 'Tolak', t('Sokongan AJK ' + String(M.CONFIG.TOLAK.ajk).replace('-', '−')), ''), butang: [{ label: 'Kembali', nilai: false }] });
      if (!v) { return 'kembali'; } if (v === 'minta') { toast(M.minta(K)); segar(); continue; } if (v === 'tidak') { toast(M.tolak()); segar(); return null; } if (r.tawar.jenis === 'PARLIMEN' && !(await senat())) { return 'kembali'; } return keputusan(M.terima());
    }
    return 'kembali';
  }
  async function keputusan(r) { if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } segar(); if (!r.ok) { toast(r); return 'kembali'; } if (r.diluluskan) { toast(r); } else { await U().modal({ tajuk: '❌ Tidak dipilih', isi: '<p>' + esc(r.mesej) + '</p>' }); } return r; }
  /** Malam pengumuman calon, kemudian bantahan. Pulang false jika pemain menutup tetingkap bantahan. */
  async function umum() {
    var p = S.loadPlayer();
    if (M.perluUmum(p)) {
      var x = M.pengumuman(p, await kolam(p)), Q = M.CONFIG.SUSUN, isi = '<p class="acara__ikon" aria-hidden="true">🎤</p><p class="note">' + (x.presiden ? 'Anda membaca senarai calon di hadapan ahli parti.' : 'Presiden membaca senarai calon di hadapan ahli parti.') + '</p>' + x.senarai.map(function (k) { return kv(lbl(k.jenis) + ' ' + sk(k.kerusi), k.anda ? '⭐ <span>Anda</span>' : sk(k.nama)); }).join('');
      if (x.presiden) { isi += '<h3>Susun calon anda</h3>' + Object.keys(Q).map(function (a) { var q = Q[a], n = [t('Muka baharu ' + q.muka + '%')]; if (q.belia) { n.push(t('Belia +' + q.belia)); } if (q.imej) { n.push(t('Imej Awam −' + Math.abs(q.imej))); } if (q.ajk) { n.push(t('AJK ' + (q.ajk > 0 ? '+' : '−') + Math.abs(q.ajk))); } return op(a, q.ikon, q.nama, n.join(' · '), ''); }).join(''); }
      else { isi += kv('Muka baharu', sk(x.muka + '%')) + kv('Calon wanita', sk(x.wanita + '%')); }
      var v = await U().modal({ tajuk: '🎤 Pengumuman calon parti', isi: isi, butang: x.presiden ? [] : [{ label: '👏 Naik ke pentas (Sokongan +1%)', nilai: 'naik', kelas: 'btn--gold' }] }); M.umum(x.presiden ? (Q[v] ? v : 'imbang') : undefined); segar();
    }
    return bantah();
  }
  async function bantah() {
    var p = S.loadPlayer(); if (!M.adaBantah(p)) { return true; } var C = M.CONFIG.BANTAH, k = W.MyPolitikPRU.getPRU(p).aktif.kerusi.nama;
    var v = await U().modal({ tajuk: '🔥 Akar umbi membantah', isi: '<p><b>' + sk(k) + '</b></p><p class="note">Mereka mahu calon tempatan, bukan anda.</p>' + Object.keys(C.CARA).map(function (a) { var c = C.CARA[a]; return op(a, c.ikon, c.nama, c.reda ? t('Bantahan reda ' + Math.round(c.reda * 100) + '%') : t('Undi −' + Math.abs(C.undi) + '%'), c.ap ? sk(c.ap + ' AP') : c.myr ? sk(rm(c.myr)) : '', M.semakBantah(p, a)); }).join('') + '<p class="note">' + t('Jika bantahan tidak reda: Undi −' + Math.abs(C.undi) + '%.') + '</p>', butang: [] });
    if (!v) { return false; } toast(M.jawabBantah(v)); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } segar(); return true;
  }
  W.NusaPencalonanUI = { ditolak: ditolak, umum: umum, kolam: kolam };
})(window);
/* js/pejabat-menteri-ui.js */
;/* ==========================================================================
   Nusa Politik — js/pejabat-menteri-ui.js   (v17.09)
   Kad "Gaji dan pejabat anda" dalam Tindakan › Kerajaan. Logik: js/pejabat-menteri.js. Gaya .pd3-o / .pd3-m dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPejabatMenteri, S = W.MyPolitikSave, D = W.document, buka = {}; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  var esc = W.NusaAsas.esc;
  var sk = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function rm(n) { return (n < 0 ? '−' : '') + 'RM ' + Math.abs(n).toLocaleString('en'); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab, on) { return '<button type="button" class="pd3-o' + (on ? ' is-on' : '') + '" data-pjm="' + a + '"' + (on ? ' aria-pressed="true" style="background:var(--pilih,#FFF1A8);color:var(--pilih-t,#111)"' : '') + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota.concat(sebab ? [t(sebab)] : []).join(' · ') + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function meter(l, n) { return '<div class="pd3-m"><span>' + t(l) + '<b data-i18n-skip>' + n + '%</b></span><i><i style="width:' + n + '%"></i></i></div>'; }
  function bhg(id, tajuk, isi, on) { return '<details class="pg-det" data-pjm-k="' + id + '"' + (on || buka[id] ? ' open' : '') + '><summary><span>' + tajuk + '</span></summary>' + isi + '</details>'; }
  function mesyuarat(x) { var q = M.ISU[x.isu.k] || M.ISU[0], b = M.BADAN[x.isu.id]; return '<div class="banner banner--warn" role="alert"><strong>📋 ' + t(b.nama) + '</strong>' + t(q.t) + '</div>' + ['a', 'b', 'c'].map(function (k) { return op('mesyuarat:' + k, M.PILIH[k].ikon, t(q[k]), M.PILIH[k].ket.map(t)); }).join(''); }
  function konflik(p, x) { return '<div class="banner banner--warn" role="alert"><strong>⚠️ <span>Konflik kepentingan</span></strong><span>Media bertanya mengapa anda memegang banyak jawatan.</span></div>' + x.badan.map(function (b) { return op('lepas:' + b.id, '🚪', '<span>Lepaskan</span> ' + t(M.BADAN[b.id].nama), [t('Risiko konflik −30')]); }).join('') + op('konflik:isytihar', '📜', t('Isytihar kepentingan'), [t('Integriti +2'), t('Risiko konflik −15')], sk('1 AP'), (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : '') + op('konflik:abai', '🙈', t('Abaikan'), [t('30% disiasat SPRM')]); }
  function kad(p) {
    try {
      var sl = M.slip(p), role = M.peranan(p), wk = M.wakilRakyat(p); if (!sl || (!role && !wk)) { return ''; } var x = M.ambil(p), h = '';
      if (role && x.isu) { h += mesyuarat(x); } if (role && x.amaran) { h += konflik(p, x); }
      h += bhg('slip', '💼 <span>Slip gaji sebulan</span> <b data-i18n-skip>' + rm(sl.bersih) + '</b>', sl.l.map(function (z) { return kv(t(z.nama), sk(rm(z.n)), z.n < 0); }).join('') + kv('<b>Gaji bersih</b>', sk(rm(sl.bersih))));
      if (wk) { var e = M.semakKhidmat(p); h += bhg('khidmat', '🏠 <span>Pusat khidmat rakyat</span> · ' + t(M.KHIDMAT[x.kh].nama), '<p class="note">Sebahagian gaji wakil rakyat membiayai pejabat dan bantuan penduduk.</p>' + Object.keys(M.KHIDMAT).map(function (a) { var k = M.KHIDMAT[a], on = a === x.kh, q = Object.assign({}, p, { pjm: Object.assign({}, p.pjm, { kh: a }) }), z = M.slip(q).bersih - sl.bersih; return op('khidmat:' + a, k.ikon, t(k.nama), [t(k.akar ? 'Akar Umbi ' + (k.akar > 0 ? '+1' : '−1') + ' sebulan' : 'Tiada kesan')], on ? t('Dipilih') : sk((z > 0 ? '+' : '') + rm(z)), on ? '' : e, on); }).join('')); }
      if (role) {
        if (M.bolehBadan(p)) { h += bhg('badan', '🏢 <span>Jawatan pengerusi</span> <b data-i18n-skip>' + x.badan.length + ' / ' + M.CONFIG.MAKS + '</b>', x.badan.map(function (b) { var B = M.BADAN[b.id]; return '<div class="pjm-b"><b>' + B.ikon + ' ' + t(B.nama) + '</b>' + kv('Elaun', sk(rm(B.elaun))) + kv('Kesan', t(B.ket)) + meter('Prestasi badan', b.pres) + '<button type="button" class="btn btn--sm" data-pjm="lepas:' + b.id + '">🚪 <span>Lepaskan jawatan</span></button></div>'; }).join('') +
          (x.badan.length ? meter('Konflik kepentingan', x.konflik) : '') + M.tawaran(p).filter(function (a) { return !x.badan.some(function (b) { return b.id === a; }); }).map(function (a) { var B = M.BADAN[a]; return op('terima:' + a, B.ikon, t(B.nama), [t(B.ket)], sk(rm(B.elaun)), M.semakBadan(p, a)); }).join('') + '<p class="note">Setiap jawatan: Stres +1 sebulan dan konflik kepentingan naik. Semua badan ialah rekaan.</p>'); }
        h += bhg('pegawai', '🧑‍💼 <span>Pegawai anda</span> <b data-i18n-skip>' + Object.keys(x.peg).length + ' / ' + M.had(p) + '</b>', Object.keys(M.PEGAWAI).map(function (a) { var g = M.PEGAWAI[a], d = x.peg[a]; return op((d ? 'tamat:' : 'lantik:') + a, g.ikon, t(g.nama), (d ? [sk(d.nama)] : []).concat([t(g.ket)]), t(d ? 'Tamatkan' : 'Lantik'), d ? '' : M.semakPegawai(p, a), !!d); }).join('') + '<p class="note">Gaji pegawai dibayar kerajaan. Risiko skandal 2% sebulan.</p>');
      }
      return '<section class="card pjm-kad" id="kad-pejabat"><h2 class="card__title" style="margin:0 0 6px">💼 <span>Gaji dan pejabat anda</span></h2>' + h + '</section>';
    } catch (e) { return ''; }
  }
  function perlu(p) { try { var x = M.ambil(p); return !!(M.peranan(p) && (x.isu || x.amaran)); } catch (e) { return false; } }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pjm]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-pjm').split(':'), F = { khidmat: M.setKhidmat, terima: M.terima, lepas: M.lepas, mesyuarat: M.jawabMesyuarat, konflik: M.jawabKonflik, lantik: M.lantik, tamat: M.tamatPegawai }[a[0]]; if (a[0] === 'khidmat' && M.ambil(S.loadPlayer()).kh === a[1]) { return; }
    var r = F(a[1]); if (a[1] === 'abai' && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.kena ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); }
  });
  D.addEventListener('toggle', function (ev) { var e = ev.target; if (e && e.getAttribute && e.getAttribute('data-pjm-k') && e.isConnected) { buka[e.getAttribute('data-pjm-k')] = e.open; } }, true);
  W.NusaPejabatMenteriUI = { kad: kad, perlu: perlu };
})(window);
/* js/dana-negeri-ui.js */
;/* ==========================================================================
   Nusa Politik — js/dana-negeri-ui.js   (v17.11)
   Kad "Dana Negeri" dalam Tindakan › Kerajaan. Logik: js/dana-negeri.js. Gaya .pd3-o / .pd3-m dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikDanaNegeri, S = W.MyPolitikSave, D = W.document, tunggu = false; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  var esc = W.NusaAsas.esc;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function jt(n) { return t('RM ' + n + ' juta'); }
  var kv = W.NusaAsas.kv;
  function op(a, ikon, nama, nota, kanan, sebab, on) { return '<button type="button" class="pd3-o' + (on ? ' is-on' : '') + '" data-dng="' + a + '"' + (on ? ' aria-pressed="true" style="background:var(--pilih,#FFF1A8);color:var(--pilih-t,#111)"' : '') + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota.concat(sebab ? [t(sebab)] : []).join(' · ') + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function kad(p) {
    try {
      var k = M.keadaan(p); if (!k) { return ''; } var C = M.CONFIG.KRISIS, h = '<section class="card dng-kad"><h2 class="card__title" style="margin:0 0 6px">💰 <span>Dana Negeri</span></h2>', pc = Math.min(100, Math.round(k.dana / k.had * 100));
      if (k.krisis) { h += '<div class="banner banner--warn" role="alert"><strong>⚠️ <span>Dana hampir habis</span></strong>' + t('Pilih satu tindakan bulan ini.') + '</div>' + op('jawab:tangguh', '⏸️', t('Tangguh satu projek'), [t('Siap lewat 2 bulan')], '+' + jt(C.tangguh.dana), k.tangguh ? '' : 'Tiada projek dalam pembinaan.') + op('jawab:pusat', '🤝', t('Minta bantuan Persekutuan'), [t('60% berjaya'), '<span data-i18n-skip>2 AP</span>'], '+' + jt(C.pusat.dana), (Number(p.ap) || 0) < C.pusat.ap ? 'AP tidak mencukupi.' : '') + op('jawab:cukai', '🧾', t('Naikkan cukai tanah'), [t('Populariti −4')], '+' + jt(C.cukai.dana)); }
      h += '<div class="pd3-m"><span>' + t('Baki (RM juta)') + '<b data-i18n-skip>' + k.dana + ' / ' + k.had + '</b></span><i><i style="width:' + pc + '%"></i></i></div>';
      if (k.ketua) { h += kv(t('Hasil negeri sebulan'), '+' + jt(k.bulan)); } h += kv(t('Bonus prestasi Januari'), '+' + jt(k.tahun)) + (k.rizab ? kv(t('Simpanan kecemasan'), jt(k.rizab)) : '') + kv(t('Boleh dibelanjakan'), jt(k.boleh));
      if (k.ketua) { h += '<h3>🛟 <span>Simpanan kecemasan</span></h3>' + M.CONFIG.RIZAB.map(function (n) { return op('rizab:' + n, n ? (n > 30 ? '🏦' : '🛟') : '➖', n ? jt(n) : t('Tiada'), [t(n > 30 ? 'Kestabilan +1 sebulan jika baki cukup' : n ? 'Krisis tidak menghentikan projek' : 'Bebas belanja semua')], n === k.rizab ? t('Dipilih') : '', '', n === k.rizab); }).join('') + '<p class="note">Projek dan tindakan Pejabat anda menggunakan tabung ini. Hanya isu dan kejutan boleh menggunakan simpanan kecemasan.</p>'; }
      else { h += '<p class="note">EXCO boleh mencadangkan projek dalam portfolionya. Ketua kerajaan negeri mengurus tabung ini.</p>'; }
      return h + '</section>';
    } catch (e) { return ''; }
  }
  function perlu(p) { try { var k = M.keadaan(p); return !!(k && k.krisis); } catch (e) { return false; } }
  function semak() { if (tunggu) { return; } tunggu = true; W.setTimeout(function () { tunggu = false; try { if (M.selaras() && U().render) { U().render(); } } catch (e) { /* abaikan */ } }, 0); }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-dng]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-dng').split(':'), r = a[0] === 'rizab' ? M.setRizab(a[1]) : M.jawab(a[1]);
    if (a[1] === 'pusat' && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.lulus === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); }
  });
  W.addEventListener('load', semak); if (S.subscribe) { (S.subscribeTenang || S.subscribe)(function () { try { if (M.perlu(S.loadPlayer())) { semak(); } } catch (e) { /* abaikan */ } }); }
  W.NusaDanaNegeriUI = { kad: kad, perlu: perlu };
})(window);
/* js/solo-borneo-ui.js */
;/* ==========================================================================
   Nusa Politik — js/solo-borneo-ui.js   (v17.12)
   Kad "Gabungan parti anda" untuk parti GPS dan GRS (Tindakan › Parti). Logik: js/solo-borneo.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikSoloBorneo, S = W.MyPolitikSave, D = W.document, hujah = 'tempatan', buka = {}; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  var esc = W.NusaAsas.esc;
  var sk = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function op(a, ikon, nama, nota, kanan, sebab, on) { return '<button type="button" class="pd3-o' + (on ? ' is-on' : '') + '" data-sbo="' + a + '"' + (on ? ' aria-pressed="true" style="background:var(--pilih,#FFF1A8);color:var(--pilih-t,#111)"' : '') + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota.concat(sebab ? [t(sebab)] : []).join(' · ') + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function meter(l, n, u) { return '<div class="pd3-m"><span>' + t(l) + '<b data-i18n-skip>' + n + (u || '') + '</b></span><i><i style="width:' + n + '%"></i></i></div>'; }
  function carta(p) { var k = M.kerusiDUN(p), L = M.lawanLabel(p, true), l = M.label(p), a = [[l.nama, k.BN, l.warna], [L.PH.nama, k.PH, L.PH.warna], [L.PN.nama, k.PN, L.PN.warna], ['Bebas dan lain-lain', k.LAIN, '#7A808C']]; return '<div class="sbo-b" aria-hidden="true">' + a.map(function (z) { return z[1] ? '<i style="flex:' + z[1] + ';background:' + z[2] + '"></i>' : ''; }).join('') + '</div>' + a.map(function (z, i) { return kv('<i class="sbo-t" style="background:' + z[2] + '"></i> ' + (i ? t(z[0]) : sk(z[0]) + ' ' + t('(parti anda)')), sk(z[1])); }).join('') + kv(t('Majoriti'), sk(k.ambang + ' / ' + k.jumlah)); }
  function dalam(p, e) {
    var g = M.gabungan(p), k = M.kesan(p), C = M.CONFIG, dua = M.perluDua(p), h = meter('Hubungan dengan gabungan', M.hub(p)), ap = Number(p.ap) || 0; if (!M.pres(p)) { return h + '<p class="note">🔒 <span>Hanya Presiden parti boleh menukar haluan gabungan.</span></p>'; }
    h += op('kekal', '🟰', t('Kekal dalam gabungan'), [t('Hubungan +6, sekali sebulan')], sk('2 AP'), M.ambil(p).kekalI === (p.tahun * 12 + p.bulan) ? 'Sudah dibuat bulan ini.' : ap < C.KEKAL.ap ? 'AP tidak mencukupi.' : '');
    h += '<details class="pg-det" data-sbo-k="keluar"' + (buka.keluar || dua ? ' open' : '') + '><summary><span>🚶 <span>Bersendirian</span></span></summary>' + (e ? '<p class="note">🔒 ' + t(e) + '</p>' : '') + '<h3>⚖️ <span>Selepas keluar</span></h3>' + kv(t('Kuota kerusi gabungan'), t('Hilang'), 1) + (k.perintah ? kv(t('Kerajaan negeri'), t('Anda memerintah sendiri')) : kv(t('Jawatan kerajaan'), t('Dilucut'), 1)) + kv(t('Kerusi DUN parti anda'), sk(k.dun.own)) + kv(t('Kerusi gabungan lama'), sk(k.sebelum + ' → ' + k.dun.lama)) + (k.jatuh ? kv(t('Kerajaan negeri'), t('Jatuh, PRN dalam 2 bulan'), 1) : '') + kv(t('Reputasi'), sk(tanda(C.REP)), 1) + kv(t('Akar Umbi'), sk(tanda(C.AKAR))) + kv(t('Undi anda'), sk(tanda(C.ASAS) + '%'), 1) +
      '<h3>🗳️ ' + t(dua ? 'Undian 2: perhimpunan khas' : 'Yakinkan Majlis Tertinggi') + '</h3>' + Object.keys(C.HUJAH).map(function (a) { var H = C.HUJAH[a]; return op('hujah:' + a, H.ikon, t(H.nama), [t('Sokongan +' + H.n + '%')].concat(H.hub ? [t('Hubungan −15')] : []), '', '', a === hujah); }).join('') + meter('Jangkaan sokongan', M.sokongan(p, hujah, dua), '%') + '<p class="note">' + t(dua ? 'Perlu melebihi 60%.' : k.ketua ? 'Perlu melebihi 50%, kemudian undian kedua 60%.' : 'Perlu melebihi 50%.') + '</p><button type="button" class="btn btn--gold btn--block" data-sbo="undi"' + (e || ap < C.AP ? ' disabled' : '') + '>🗳️ <span>Adakan undian</span> · <span data-i18n-skip>3 AP</span></button></details>'; return h;
  }
  function luar(p, e) {
    var x = M.ambil(p), C = M.CONFIG, h = '', b = M.baki(p), w = M.memerintah(p);
    if (x.pilih && M.pres(p)) { h += '<div class="banner banner--warn" role="alert"><strong>👑 <span>Pilih haluan selepas PRN</span></strong><span>Tiada pilihan bermakna parti anda menjadi pembangkang.</span></div>' + op('haluan:sertai', '🤝', t('Sertai semula gabungan'), [t('Lobi jawatan kabinet negeri')]) + op('haluan:luar', '🪑', t('Sokong dari luar'), [t('Akar Umbi +4'), t('IP +20')]) + op('haluan:lawan', '🪧', t('Jadi pembangkang'), [t('Imej Awam +5')]); }
    h += kv(t('Kedudukan'), t(w ? 'Memerintah negeri' : x.mod === 'luar' ? 'Menyokong dari luar' : 'Pembangkang')) + carta(p) + kv(t('Kerusi Parlimen parti anda'), sk(x.mp || 0)); if (!M.pres(p)) { return h; }
    if (M.musimPRN(p)) { h += '<h3>🎯 <span>Strategi PRN</span></h3>' + (b > C.BUKA && !x.strategi ? '<p class="note">Dibuka 12 bulan sebelum PRN.</p>' : Object.keys(C.STRATEGI).map(function (a) { var z = C.STRATEGI[a], u = M.unjuran(p, a), on = x.strategi === a; return op('strategi:' + a, z.ikon, t(z.nama), [t(u.tanding + ' kerusi'), t('Undi ' + tanda(z.undi) + '%'), t('Jangka menang ' + u.n)], z.myr ? sk('RM ' + z.myr.toLocaleString('en')) : '', on ? '' : M.semakStrategi(p, a), on); }).join('')); }
    if (w) { h += op('bubar', '🗳️', t('Bubar DUN'), [t('PRN dalam 2 bulan')]); } if (!x.pilih) { h += op('pulang', '🤝', t('Kembali ke gabungan lama'), [t('Reputasi −1')], sk('3 AP'), M.semakPulang(p)); } return h;
  }
  function kad(p) { try { if (!M.gabungan(p) || p.mulaBebas || (W.MyPolitikPRU && W.MyPolitikPRU.dipecat && W.MyPolitikPRU.dipecat(p))) { return ''; } var s = M.solo(p), e = M.semakUmum(p); return '<section class="card sbo-kad"><h2 class="card__title" style="margin:0 0 6px">🤝 <span>Gabungan parti anda</span></h2>' + kv(t('Parti'), sk(M.label(p).nama) + ' · ' + (s ? t('Bersendirian') : sk(M.gabungan(p)))) + (s ? luar(p, e) : dalam(p, e)) + '<p class="note">Semua angka dan peristiwa ialah rekaan.</p></section>'; } catch (e2) { return ''; } }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-sbo]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-sbo').split(':'), r; if (a[0] === 'hujah') { hujah = a[1]; buka.keluar = true; if (U().render) { U().render(); } return; }
    if (/^(undi|pulang|bubar)$/.test(a[0]) && U().modal && !(await U().modal({ tajuk: a[0] === 'undi' ? '🗳️ Adakan undian?' : a[0] === 'bubar' ? '🗳️ Bubar DUN?' : '🤝 Kembali ke gabungan?', isi: '<p>' + (a[0] === 'undi' ? 'Jika lulus, parti anda keluar daripada gabungan. Keputusan ini hanya boleh diubah pada penggal lain.' : a[0] === 'bubar' ? 'PRN diadakan dalam 2 bulan. Anda boleh kehilangan kerajaan negeri.' : 'Parti anda kembali di bawah kuota gabungan.') + '</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }))) { return; }
    r = a[0] === 'kekal' ? M.kekal() : a[0] === 'undi' ? M.undi(hujah) : a[0] === 'strategi' ? M.pilihStrategi(a[1]) : a[0] === 'haluan' ? M.pilihHaluan(a[1]) : a[0] === 'pulang' ? M.pulang() : M.bubar(); if (a[0] === 'undi' && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.lulus === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); } if (r.ok && W.NusaPaparan) { W.NusaPaparan.render(S.loadPlayer()); }
  });
  D.addEventListener('toggle', function (ev) { var e = ev.target; if (e && e.getAttribute && e.getAttribute('data-sbo-k') && e.isConnected) { buka[e.getAttribute('data-sbo-k')] = e.open; } }, true);
  W.NusaSoloBorneoUI = { kad: kad };
})(window);
/* js/pembubaran-ui.js */
;/* ==========================================================================
   Nusa Politik — js/pembubaran-ui.js   (v16.75, maklum balas baris 214)
   Kad "Pulangkan mandat": siapa boleh minta, kesediaan parti, pujuk PM, perkenan Istana, pilihan raya serentak, kesan mandat.
   Tindakan › Kerajaan (PM, ketua kerajaan negeri) atau Tindakan › Parti (Presiden, Timbalan Presiden, pembangkang). Logik: js/pembubaran.js.
   Gaya butang dikongsi dengan js/pentas-dunia-ui.js (.pd3-o, .pd3-m).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPembubaran, S = W.MyPolitikSave, D = W.document, hujah = 'popular', tolak = {}, buka = false, simpanan = {}; if (!M || !S) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  var esc = W.NusaAsas.esc;
  var sk = W.NusaAsas.tetap;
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
/* js/usul-wakil-ui.js */
;/* ==========================================================================
   Nusa Politik — js/usul-wakil-ui.js   (v16.78, maklum balas baris 316)
   Kad "Usul rakyat" dalam tab Dewan (Dewan Rakyat dan DUN). Logik: js/usul-wakil.js. Gaya butang: js/pentas-dunia-ui.js (.pd3-o).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikUsulWakil, S = W.MyPolitikSave, D = W.document, pilih = { RAKYAT: '', DUN: '' }, cara = 'sendiri'; if (!M || !S) { return; }
  var BULAN = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'], C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  function sk(s) { return '<span data-i18n-skip>' + s + '</span>'; }
  var kv = W.NusaAsas.kv;
  function op(a, ik, nm, nt, kn, on, mati) { return '<button type="button" class="pd3-o" data-uw="' + a + '" aria-pressed="' + !!on + '"' + (mati ? ' disabled' : '') + (on ? ' style="background:var(--pilih, #FFF1A8);color:var(--pilih-t, #111)"' : '') + '><i aria-hidden="true">' + ik + '</i><span><b>' + nm + '</b><small>' + nt + '</small></span><em>' + kn + '</em></button>'; }
  function kad(p, dewan) {
    try {
      var k = M.keadaan(p, dewan); if (!k) { return ''; } var h = '<section class="card uw-kad" data-uw-dewan="' + dewan + '"><h2 class="card__title" style="margin:0 0 4px">📢 <span>Usul rakyat</span></h2><p class="note">Setiap wakil rakyat boleh mengemukakan satu usul dalam setiap sidang.</p>';
      if (k.sebab) { h += '<p class="note">🔒 <span>' + k.sebab + '</span></p>' + (k.buka ? '' : kv('Sidang seterusnya', BULAN[k.seterusnya - 1])); }
      else {
        if (!k.usul.some(function (u) { return u.id === pilih[dewan]; })) { pilih[dewan] = k.usul[0].id; } var kini = k.usul.filter(function (u) { return u.id === pilih[dewan]; })[0], ap = C.CARA[cara].ap;
        h += k.usul.map(function (u) { return op('u:' + u.id, u.ikon, u.tajuk, '<span>Peluang lulus</span> ' + sk(u.peluang + '%'), '', u.id === pilih[dewan]); }).join('') + '<h4 class="pd-h">Cara</h4>' + op('c:sendiri', '🙋', 'Kemukakan sendiri', '<span>Peluang lulus</span> ' + sk(kini.peluang + '%'), sk('1 AP'), cara === 'sendiri') + op('c:silang', '🤝', 'Cari penyokong parti lain dahulu', '<span>Peluang lulus</span> ' + sk(kini.silang + '%'), sk('2 AP'), cara === 'silang') +
          kv('Jika lulus', 'IP ' + sk('+' + C.LULUS.ip) + ' · <span>Reputasi</span> ' + sk('+' + C.LULUS.reputasi) + ' · <span>Akar Umbi</span> ' + sk('+' + C.LULUS.akar)) + kv('Jika ditolak', 'IP ' + sk('+' + C.GAGAL.ip) + ' · <span>Akar Umbi</span> ' + sk('+' + C.GAGAL.akar)) +
          '<div class="pd3-b"><button type="button" class="btn btn--primary" data-uw="hantar"' + (k.ap < ap ? ' disabled' : '') + '>Kemukakan usul</button></div>' + (k.ap < ap ? '<p class="note">🔒 <span>AP tidak mencukupi.</span></p>' : '');
      }
      if (k.sej.length) { h += '<details class="pg-det"><summary><span>📜 Usul lepas</span></summary>' + k.sej.slice(0, 8).map(function (s) { return kv(s.tajuk, (s.lulus ? '✅ <span>Lulus</span>' : '❌ <span>Ditolak</span>') + ' ' + sk(s.bulan + '/' + s.tahun)); }).join('') + '</details>'; }
      return h + '</section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-uw]') : null, k = b && b.closest('[data-uw-dewan]'); if (!b || b.disabled || !k) { return; } var a = b.getAttribute('data-uw').split(':'), dw = k.getAttribute('data-uw-dewan'), r = null;
    if (a[0] === 'u') { pilih[dw] = a[1]; } else if (a[0] === 'c') { cara = a[1]; } else { r = M.kemuka(dw, pilih[dw], cara); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? (r.lulus ? '✅ ' : '❌ ') + r.mesej : r.ralat, r.ok ? r.lulus ? 'ok' : 'info' : 'ralat'); } }
    if (U().render) { U().render(); }
  });
  W.NusaUsulWakilUI = { kad: kad };
})(window);
/* js/prestasi-calon-ui.js */
;/* ==========================================================================
   Nusa Politik — js/prestasi-calon-ui.js   (v16.79, maklum balas baris 233 dan 311)
   Kecekapan dan Kesetiaan pada kertas undi parti, tetingkap kad calon, dan kad "Pasukan pilihan anda" di tab Pemilihan. Logik: js/prestasi-calon.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPrestasiCalon, S = W.MyPolitikSave; if (!M || !S) { return; }
  var esc = W.NusaAsas.esc;
  var sk = W.NusaAsas.tetap;
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function bar(l, n, papar) { return '<div class="pd3-m"><span><span>' + l + '</span><b data-i18n-skip>' + (papar || n) + '</b></span><i><i style="width:' + n + '%"></i></i></div>'; }
  function j(a) { return a[0] + '–' + a[1]; }
  /** Baris kecil di bawah nama calon dalam kertas undi. */
  function ringkas(p, h, c) { if (c.pemain) { return ''; } var x = M.info(p, h, c); return '<small class="ku-pr"><span>Kecekapan</span> ' + sk(x.kenal ? x.kecekapan : j(x.julatK)) + ' · <span>Kesetiaan</span> ' + sk(x.kenal ? x.kesetiaan : j(x.julatS)) + '</small>'; }
  /** Susunan paparan calon: indeks asal dikekalkan. cara: '' | 'k' | 's' | 'n'. */
  function susun(p, h, cara) {
    var l = h.calon.map(function (c, i) { return { c: c, i: i }; }); if (!cara) { return l; } l.forEach(function (z) { z.x = M.info(p, h, z.c); });
    return l.sort(function (a, b) { return (b.c.pemain ? 1 : 0) - (a.c.pemain ? 1 : 0) || (cara === 'n' ? String(a.c.nama).localeCompare(String(b.c.nama)) : cara === 'k' ? b.x.isihK - a.x.isihK : b.x.isihS - a.x.isihS); });
  }
  /** Tetingkap kad calon; pulang true jika pemain menekan "Pilih calon ini". */
  async function kad(p, h, c, dipilih) {
    var x = M.info(p, h, c), isi = '<div class="ku-kad">' + bar('Kecekapan', Math.round(x.isihK), x.kenal ? '' : j(x.julatK)) + bar('Kesetiaan kepada anda', Math.round(x.isihS), x.kenal ? '' : j(x.julatS)) + kv('Pengalaman', ['Calon baharu', 'Satu penggal', 'Dua penggal', 'Tiga penggal'][x.penggal] || 'Tiga penggal') + (c.penyandang ? kv('Status', 'Penyandang') : '') + (x.kenal ? kv('Dikenali sebagai', x.watak) : '<p class="note">' + (x.perlu > 1 ? '<span>Anda belum mengenali calon ini. Buat ' + x.perlu + ' lawatan Turun Padang di tab Peta untuk melihat angka tepat.</span>' : '<span>Anda belum mengenali calon ini. Turun Padang di tab Peta untuk melihat angka tepat.</span>') + '</p>') + '</div>';
    return !!(await W.NusaUI.modal({ tajuk: '👤 ' + c.nama, isi: isi, butang: [{ label: 'Tutup', nilai: false }, { label: dipilih ? 'Buang pilihan' : 'Pilih calon ini', nilai: true, kelas: 'btn--gold' }] }));
  }
  /** Kad tab Pemilihan. */
  function pasukan(p) {
    try {
      var t = M.pasukan(p), C = M.CONFIG; if (!t) { return ''; }
      return '<details class="card ku-pas"><summary class="card__title">🏁 <span>Pasukan pilihan anda</span> ' + sk(t.tahun) + '</summary><p class="note">Calon yang anda undi dan menang.</p>' + bar('Purata kecekapan', t.kecekapan) + bar('Purata kesetiaan', t.kesetiaan) + kv('Jumlah orang', sk(t.n)) + (t.cukup ? '' : '<p class="note">🔒 <span>Perlu sekurang-kurangnya tiga orang untuk memberi kesan.</span></p>') +
        kv((t.cukup && t.kecekapan >= C.TINGGI ? '✅ ' : '⬜ ') + '<span>Kecekapan 65 ke atas</span>', '<span>Kekuatan parti +1 sebulan</span>') + kv((t.cukup && t.kesetiaan >= C.TINGGI ? '✅ ' : '⬜ ') + '<span>Kesetiaan 65 ke atas</span>', '<span>Sokongan AJK tidak susut</span>') + kv((t.cukup && t.kesetiaan < C.RENDAH ? '⚠️ ' : '⬜ ') + '<span>Kesetiaan bawah 40</span>', '<span>Risiko dicabar naik</span>', t.cukup && t.kesetiaan < C.RENDAH) +
        '<details class="pg-det"><summary><span>Senarai ahli</span></summary>' + t.ahli.map(function (a) { return kv(sk(a.nama) + '<br><small>' + esc(a.jawatan) + '</small>', sk(a.k + ' · ' + a.s)); }).join('') + '</details></details>';
    } catch (e) { return ''; }
  }
  var st = W.document.createElement('style'); st.textContent = '.ku-baris{display:flex;align-items:stretch;gap:6px}.ku-baris .ku-calon{flex:1;min-width:0}.ku-i{width:44px;margin-top:6px;border:2px solid var(--border);border-radius:10px;background:var(--bg-elev-1);color:var(--text);font:inherit;cursor:pointer}.ku-i:hover,.ku-i:focus-visible{border-color:var(--gold)}.ku-pr{display:block}.ku-susun{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.ku-susun .tn-seg__b{min-height:40px;flex:1;font-size:.8rem;padding:6px 8px}.ku-pas>summary{cursor:pointer;margin:0}.ku-pas[open]>summary{margin-bottom:8px}'; W.document.head.appendChild(st);
  W.NusaPrestasiCalonUI = { ringkas: ringkas, susun: susun, kad: kad, pasukan: pasukan };
})(window);
/* js/papan-pemuka-ui.js */
;/* ==========================================================================
   Nusa Politik — js/papan-pemuka-ui.js   (v16.76, maklum balas baris 257, 269, 277, 298; mockup v16-papan-pemuka dipersetujui)
   📊 Papan Pemuka: satu butang untuk semua perkara yang menunggu dan semua bar.
     1. Angka merah pada tab (bar bawah dan tab atas) dan butang 📊 di atas.
     2. Menunggu jawapan: disusun ikut segera; setiap baris membuka kad yang betul. Perkara pilihan (🟢) tidak dikira dalam angka.
     3. Bar anda, parti dan kerajaan (rendah di atas). Bahagian yang tidak berkenaan disembunyikan.
     4. Tekan satu bar: tindakan yang menaikkannya dan sebab perubahan bulan lalu (daripada p.log).
     5. sahkan(): pengesahan bagi pilihan yang sukar dibatalkan (jawatan hilang, dana dipotong lebih 25%, Risiko SPRM +10 atau lebih).
   Paparan sahaja: tiada keadaan permainan disimpan.
   ========================================================================== */
(function (W) {
  'use strict';
  var S = W.MyPolitikSave, D = W.document; if (!S) { return; }
  var HAD = { dana: 0.25, sprm: 10, glc: 6 }, senaraiAkhir = [], pemasa = null;
  function U() { return W.NusaUI || {}; }
  var esc = W.NusaAsas.esc;
  var sk = W.NusaAsas.tetap;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function tanda(n) { return (n > 0 ? '+' : '−') + Math.abs(n); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function cuba(f, l) { try { var v = f(); return v === undefined ? l : v; } catch (e) { return l; } }
  function bebas(p) { var P = W.MyPolitikPRU; return !!(P && P.dipecat && P.dipecat(p)); }

  /* ---------- Perkara menunggu: [{ aras:0|1|2, tajuk, nota, tab, sub, sel, segera }] (0 = segera, 2 = pilihan) ---------- */
  function tugas(p) {
    var o = [], x, i = idx(p), T = function (aras, tajuk, nota, tab, sub, sel, l) { o.push(Object.assign({ aras: aras, tajuk: tajuk, nota: nota, tab: tab, sub: sub, sel: sel }, l || {})); }; if (!p || p.tamat) { return o; }
    if (p.pru && p.pru.aktif) { T(0, 'Pilihan raya sedang berjalan', 'Kempen menunggu anda', 'pilihanraya'); }
    x = cuba(function () { return W.MyPolitikEvents.getTertunggak(); }, null); if (x) { T(0, x.tajuk, 'Perlu keputusan', 'tindakan', 'menu', '', { klik: '[data-act="acara-buka"]' }); }
    x = cuba(function () { return W.MyPolitikSPRM.keadaan(p); }, null);
    if (x) {
      if (x.surat) { T(0, 'Jawab surat SPRM', 'Tamat bulan ini', 'profil', 'peribadi', '.kw-seg', { klik: '[data-kw="tab"][data-id="sprm"]' }); } if (x.audit) { T(0, 'Audit SPRM', 'Tamat bulan ini', 'profil', 'peribadi', '.kw-seg', { klik: '[data-kw="tab"][data-id="sprm"]' }); }
      if (x.kes && x.kes.tahap === 'dakwa') { T(0, 'Pendakwaan SPRM', 'Pilih pembelaan anda', 'profil', 'peribadi', '.kw-seg', { klik: '[data-kw="tab"][data-id="sprm"]' }); }
    }
    x = cuba(function () { return W.MyPolitikPendidikan.ringkasan(p); }, null);
    if (x && x.siasat) { T(0, 'Siasatan ijazah', x.siasat.hingga - i > 0 ? 'Baki ' + (x.siasat.hingga - i) + ' bulan' : 'Tamat bulan ini', 'profil', 'peribadi', '.pdk-kad'); } if (x && x.peristiwa) { T(1, 'Peristiwa pengajian', 'Perlu keputusan', 'profil', 'peribadi', '.pdk-kad'); }
    if (cuba(function () { return W.MyPolitikHarta.menunggu(p); }, null)) { T(0, 'Isytihar harta', 'Perlu keputusan', 'profil', 'peribadi', '[data-lipat="pf-harta"], #pf-harta, .kw-seg'); }
    if (cuba(function () { return p.tyt.tawaran; }, null)) { T(1, 'Tawaran Yang di-Pertua Negeri', 'Perlu keputusan', 'profil', 'kerjaya'); }
    [['MyPolitikDewan', 'Dewan Rakyat'], ['MyPolitikDUN', 'Dewan Undangan Negeri']].forEach(function (z) {
      cuba(function () { var M = W[z[0]]; if (!M.aktif(p)) { return; } if (M.tpSemasa(p)) { T(0, z[1], 'Usul undi percaya menunggu anda', 'dewan'); } else if (M.undiSemasa(p)) { T(1, z[1], 'Rang undang-undang sedang dibahas', 'dewan'); } else if (M.soalanSemasa(p)) { T(1, z[1], 'Soalan menunggu jawapan anda', 'dewan'); } });
    });
    ['RAKYAT', 'DUN'].forEach(function (z) { var u = cuba(function () { return W.MyPolitikUsulWakil.keadaan(p, z); }, null); if (u && !u.sebab) { T(2, 'Usul rakyat', z === 'DUN' ? 'Dewan Undangan Negeri' : 'Dewan Rakyat', 'dewan', '', '.uw-kad'); } });   // v16.78
    cuba(function () {   // semua kad "Perlu perhatian" pada tab Tindakan
      var h = W.NusaPRU_UI.bahagianTindakan(p).segera, e = D.createElement('template'); e.innerHTML = h || ''; Array.prototype.filter.call(e.content.children, function (k) { return k.tagName === 'SECTION' && k.classList.contains('card'); }).forEach(function (k, n) {
        var a = k.querySelector('h2, h3') || k.querySelector('.isu-label'); if (!a) { return; } var nm = (k.getAttribute('data-ss-t') || a.textContent).trim().replace(/^(?:\p{Extended_Pictographic}|\p{Regional_Indicator}|[\uFE0F\u200D])+\s*/u, ''); T(/tawaran|lobi|kuota|barisan|jemaah/i.test(nm) ? 1 : 0, nm, k.getAttribute('data-ss-k') || 'Perlu keputusan', 'tindakan', 'menu', '', { segera: n });
      });
    });
    x = cuba(function () { return W.MyPolitikGLC.getGLC(p).jawatan; }, null); if (x && x.tamat && x.tamat - i <= HAD.glc) { T(1, 'Perbaharui jawatan GLC', x.tamat - i > 0 ? 'Baki ' + (x.tamat - i) + ' bulan' : 'Tamat bulan ini', 'tindakan', 'media', '', { teks: /GLC/ }); }
    if (!bebas(p) && !(p.tyt && p.tyt.aktif) && !(p.duta && p.duta.aktif)) {   // v17.29 (baris 243, 419)
      cuba(function () { W.MyPolitikMeeting.getKeadaanMesyuarat(p).peringkat.forEach(function (m) { if (m.status !== 'boleh_mula' && m.status !== 'sedang') { return; } T(1, m.nama, m.status === 'sedang' ? 'Sedang berlangsung' : m.tetingkap && m.tetingkap.tamat === parseInt(p.bulan, 10) ? 'Tamat bulan ini' : 'Sudah dibuka', 'mesyuarat'); }); });
      cuba(function () { var aj = W.MyPolitikMesyuarat2.ringkasan(p).ajk; if (aj && aj.status === 'terbuka') { T(1, aj.nama, 'Belum hadir bulan ini', 'mesyuarat', '', '.m2-kad'); } });   // v16.92 (baris 342): mesyuarat bulanan
      if (cuba(function () { return W.MyPolitikDAP.perluSasaran(p); }, false) || cuba(function () { return W.MyPolitikAmanah.perluSasaran(p); }, false)) { T(0, 'Pilih jawatan sasaran', 'Mesyuarat parti', 'pemilihan'); }
      cuba(function () { var b = W.MyPolitikElection.getStatusModul(p).pertandingan.filter(function (z) { return z.jenis === 'jawatan' && z.terbuka && !z.selesai && !z.didaftar && z.tetingkap && z.tetingkap.status === 'dibuka'; }); if (W.MyPolitikElection.adalahTahunPemilihan(p.tahun) && b.length) { T(2, 'Bertanding jawatan parti', 'Pencalonan dibuka', 'pemilihan'); } });
      cuba(function () { var m = W.MyPolitikMisi.getMisi(p); if (m && m.boleh) { T(2, m.nama, 'Misi bulan ini', 'tindakan', 'parti'); } });
    }
    return o.map(function (z, n) { z.n = n; return z; }).sort(function (a, b) { return a.aras - b.aras || a.n - b.n; });
  }

  /* ---------- Bar ---------- */
  function bar(p) {
    var ks = p.kesetiaan || {}, b = bebas(p), A = [], P = [], K = [], x, B = function (l, id, nm, v, songsang) { if (v === null || v === undefined || isNaN(v)) { return; } l.push({ id: id, nama: nm, v: Math.round(v), songsang: !!songsang }); };
    if (!b) { B(A, 'ajk', 'Sokongan AJK', ks.ajk); B(A, 'perwakilan', 'Sokongan Perwakilan', ks.perwakilan); } B(A, 'akarUmbi', 'Akar Umbi', ks.akarUmbi); x = cuba(function () { return W.MyPolitikMedia.ringkasan(p); }, null); if (x && x.aktif) { B(A, 'imej', 'Imej Awam', x.imej); } B(A, 'reputasi', 'Reputasi', p.reputasi);
    A.sort(function (a, z) { return a.v - z.v; }); x = cuba(function () { return W.MyPolitikStres.ringkasan(p); }, null) || cuba(function () { return W.MyPolitikStress.ringkasan(p); }, null); if (x) { B(A, 'stres', 'Stres', x.stress, true); } x = cuba(function () { return W.MyPolitikSPRM.keadaan(p).risiko; }, null); B(A, 'sprm', 'Risiko SPRM', x, true);
    if (!b) { x = cuba(function () { return W.MyPolitikKewanganParti.keadaan(p); }, null); if (x) { B(P, 'kekuatan', 'Kekuatan parti', x.kekuatan); } x = cuba(function () { return W.MyPolitikPopulariti.ringkasan(p).nilai; }, null); B(P, 'populariti', 'Populariti parti', x); if (p.gabungan && p.pru) { B(P, 'gabungan', 'Hubungan gabungan', Number(p.pru.hubunganGabungan) || 50); } P.sort(function (a, z) { return a.v - z.v; }); }
    x = cuba(function () { return W.MyPolitikKabinet.ringkasan(p); }, null); if (x && x.hasGovernmentRole) { B(K, 'prestasi', 'Prestasi jawatan', x.governanceRating); B(K, 'tekanan', 'Tekanan Politik', x.tekananPolitik, true); }
    return { anda: A, parti: P, kerajaan: K };
  }
  /** Tindakan yang memperbaik satu bar: [{ ikon, nama, kesan, ap, tab, sub, sel, sebab }]. */
  function cara(p, id) {
    var o = [], C = function (ikon, nama, kesan, ap, tab, sub, sel, sebab) { o.push({ ikon: ikon, nama: nama, kesan: kesan, ap: ap || 0, tab: tab, sub: sub, sel: sel || '', sebab: sebab || '' }); };
    var M = W.MyPolitikIncumbent && p.jawatanList && p.jawatanList.length ? W.MyPolitikIncumbent : W.MyPolitikOrdinaryMember, l = cuba(function () { return M.senaraiTindakan(p); }, null) || cuba(function () { return W.MyPolitikIncumbent.senaraiTindakan(p); }, []) || [];
    l.forEach(function (z) { var k = z.kesan || {}, n = id === 'reputasi' ? k.reputasi : id === 'stres' ? -((z.stres && z.stres.stress) || 0) : (k.kesetiaan || {})[id]; if (n > 0) { C('⚡', z.nama, id === 'stres' ? -n : n, z.kos && z.kos.ap, 'tindakan', 'utama', '[data-act="tindakan"][data-id="' + z.id + '"]', z.boleh ? '' : z.sebab); } });
    if (!bebas(p)) {
      cuba(function () { var m = W.MyPolitikMisi.getMisi(p), k = m && m.kesan || {}, n = id === 'reputasi' ? k.reputasi : id === 'stres' ? -((m.stres && m.stres.stress) || 0) : (k.kesetiaan || {})[id]; if (n > 0) { C(m.ikon || '🎯', m.nama, id === 'stres' ? -n : n, Math.abs(k.ap || 0), 'tindakan', 'parti', '', m.boleh ? '' : m.sebab); } });
      if (/^(ajk|perwakilan|akarUmbi)$/.test(id)) { C('🔨', 'Bawa dan bahaskan usul', 0, 0, 'mesyuarat'); }
    }
    if (id === 'reputasi') { C('📡', 'Kenyataan media', 0, 0, 'tindakan', 'media'); C('🏛️', 'Selesaikan keluhan kawasan', 0, 0, 'tindakan', 'kawasan'); }
    if (id === 'imej') { C('📡', 'Media dan imej', 0, 0, 'tindakan', 'media'); } if (id === 'sprm') { C('⚖️', 'Beri kerjasama kepada SPRM', 0, 0, 'profil', 'peribadi', '.kw-seg'); C('⏳', 'Risiko turun sendiri setiap bulan', 0, 0, ''); }
    if (id === 'populariti') { cuba(function () { W.MyPolitikPopulariti.ringkasan(p).tindakan.forEach(function (z) { C(z.ikon, z.nama, z.n, z.ap, 'profil', 'parti', '', z.sebab); }); }); }
    if (id === 'kekuatan') { C('🎓', 'Latihan ahli muda', 2, 1, 'tindakan', 'parti', '.kp-kad', cuba(function () { return W.MyPolitikKewanganParti.keadaan(p).urus; }, false) ? '' : 'Diurus oleh Presiden parti.'); }
    if (id === 'gabungan') { C('🤝', 'Pakatan dan rundingan', 0, 0, 'pemilihan'); } if (id === 'prestasi' || id === 'tekanan') { C('💼', 'Tugas dan KPI jawatan', 0, 0, 'tindakan', 'kerajaan'); }
    return o.sort(function (a, b) { return (a.sebab ? 1 : 0) - (b.sebab ? 1 : 0) || Math.abs(b.kesan) - Math.abs(a.kesan); }).slice(0, 6);
  }
  /** Perubahan bulan lalu bagi sokongan dan Reputasi: { jumlah, sebab }. */
  function ubah(p, id) {
    if (!/^(ajk|perwakilan|akarUmbi|reputasi)$/.test(id)) { return null; } var i = idx(p), j = 0, besar = null;
    (p.log || []).forEach(function (e) { var k = e.tahun * 12 + Number(e.bulan), u = e.perubahan || {}, n = Number(id === 'reputasi' ? u.reputasi : (u.kesetiaan || {})[id]) || 0; if (!n || !(k === i - 1 && e.tindakan !== 'bulan_baharu' || k === i && e.tindakan === 'bulan_baharu')) { return; } j += n; if (!besar || Math.abs(n) > Math.abs(besar.n)) { besar = { n: n, sebab: e.tindakan === 'bulan_baharu' ? 'Susut bulanan' : e.nama || '' }; } });
    return { jumlah: j, sebab: besar ? besar.sebab : '' };
  }

  /* ---------- Paparan ---------- */
  var IK = ['🔴', '🟠', '🟢'];
  function barisBar(b) { var buruk = b.songsang ? b.v >= 60 : b.v < 40; return '<button type="button" class="pg3-b' + (buruk ? ' is-w' : '') + '" data-papan="bar:' + b.id + '"><span>' + t(b.nama) + '<b data-i18n-skip>' + b.v + '</b></span><i><i style="width:' + Math.max(0, Math.min(100, b.v)) + '%"></i></i></button>'; }
  /** v16.77 (baris 223): semua janji pemain: manifesto dan gabungan. */
  function janji(p) {
    var j = cuba(function () { return W.MyPolitikPRU.janjiStatus(p); }, null), g = cuba(function () { return W.MyPolitikMeja.janji(p); }, []) || [], h = '', wk = p.pru && (p.pru.status || p.pru.statusKedua);
    if (j && !j.dinilai) { h += '<div class="kv"><span>Janji manifesto dinilai dalam</span><b>' + t(j.baki + ' bulan') + '</b></div>' + j.senarai.map(function (x) { return '<button type="button" class="pg3-b' + (x.kemajuan < 60 ? '' : ' is-ok') + '" data-papan="janji:kawasan"><span>' + t(x.nama) + '<b data-i18n-skip>' + Math.round(x.kemajuan) + '%</b></span><i><i style="width:' + Math.min(100, x.kemajuan) + '%"></i></i></button>'; }).join(''); }
    if (g.length) { h += '<div class="kv"><span>Janji gabungan</span><b data-i18n-skip>' + g.length + '</b></div>' + g.map(function (x) { return '<button type="button" class="pg3-b" data-papan="janji:kerajaan"><span>' + t(x.nama) + '<b data-i18n-skip>' + x.maju + ' / ' + x.langkah + '</b></span><i><i style="width:' + Math.round(x.maju / x.langkah * 100) + '%"></i></i></button>'; }).join(''); }
    return h || wk ? '<h3>📜 <span>Janji anda</span></h3>' + (h || '<p class="note">Tiada janji aktif.</p>') : '';
  }
  function utama(p) {
    senaraiAkhir = tugas(p); var B = bar(p), h = '<div class="pg3" data-papan-isi><h3>📌 <span>Menunggu jawapan</span></h3>';
    h += senaraiAkhir.length ? senaraiAkhir.map(function (z, n) { return '<button type="button" class="pg3-t" data-papan="buka:' + n + '"><i aria-hidden="true">' + IK[z.aras] + '</i><span><b>' + t(z.tajuk) + '</b><small>' + t(z.nota) + (z.aras === 2 ? ' · <span>Tidak wajib</span>' : '') + '</small></span><em>Buka</em></button>'; }).join('') : '<p class="note">✅ <span>Tiada perkara menunggu.</span></p>';
    h += '<h3>👤 <span>Anda</span></h3>' + B.anda.map(barisBar).join(''); if (B.parti.length) { h += '<h3>🚩 <span>Parti</span></h3>' + B.parti.map(barisBar).join(''); } if (B.kerajaan.length) { h += '<h3>🏛️ <span>Kerajaan</span></h3>' + B.kerajaan.map(barisBar).join(''); }
    h += janji(p); return h + '<p class="note">Tekan satu bar untuk melihat cara memperbaikinya.</p></div>';
  }
  var caraAkhir = [];
  function butiran(p, id) {
    var B = bar(p), b = B.anda.concat(B.parti, B.kerajaan).filter(function (z) { return z.id === id; })[0], u = ubah(p, id); if (!b) { return utama(p); } caraAkhir = cara(p, id);
    return '<div class="pg3" data-papan-isi><button type="button" class="btn btn--sm" data-papan="balik">‹ <span>Kembali</span></button><h3>' + (b.songsang ? '📉 ' : '📈 ') + t(b.nama) + ' · ' + sk(b.v) + '</h3><p class="note">' + (b.songsang ? 'Lebih rendah lebih baik.' : 'Lebih tinggi lebih baik.') + '</p>' + (caraAkhir.length ? caraAkhir.map(function (z, n) { return '<button type="button" class="pg3-t" data-papan="cara:' + n + '"' + (z.tab ? '' : ' disabled') + '><i aria-hidden="true">' + z.ikon + '</i><span><b>' + t(z.nama) + '</b><small>' + (z.kesan ? sk(tanda(z.kesan)) : '') + (z.sebab ? (z.kesan ? ' · ' : '') + '🔒 ' + t(z.sebab) : '') + '</small></span><em>' + (z.ap ? sk(z.ap + ' AP') : z.tab ? 'Buka' : '') + '</em></button>'; }).join('') : '<p class="note">Tiada tindakan khusus sekarang.</p>') +
      (u ? '<div class="kv"><span>Perubahan bulan lalu</span><b>' + (u.jumlah ? sk(tanda(u.jumlah)) + (u.sebab ? ' · ' + t(u.sebab) : '') : 'Tiada') + '</b></div>' : '') + '</div>';
  }
  function tulis(h) { var e = $('modal-isi'); if (e && e.querySelector('[data-papan-isi]')) { e.innerHTML = h; e.scrollTop = 0; } }
  function $(id) { return D.getElementById(id); }
  function buka() { var p = S.loadPlayer(); if (!p || !U().modal || $('modal').classList.contains('is-open')) { return; } U().modal({ tajuk: '📊 Papan Pemuka', isi: utama(p), butang: [{ label: 'Tutup', nilai: true, kelas: 'btn--gold' }] }); }
  function pergi(z) {
    var x = $('modal-tutup'); if (x && $('modal').classList.contains('is-open')) { x.click(); } var sb = z.sub === 'menu' && !(W.NusaSusun && W.NusaSusun.menu()) ? '' : z.sub;
    U().gotoTab(z.tab); if (sb && z.tab === 'tindakan') { U().subTindakan(sb, true); } else if (sb && z.tab === 'profil') { U().subProfil(sb, true); }
    W.setTimeout(function () {
      if (z.klik) { var q = D.querySelector(z.klik); if (q) { q.click(); } } var pn = $('panel-' + z.tab), e = null; if (z.segera !== undefined) { e = D.querySelectorAll('.tn-segera section.card')[z.segera]; } else if (z.sel) { e = D.querySelector(z.sel); } else if (z.teks && pn) { e = Array.prototype.filter.call(pn.querySelectorAll('section.card'), function (k) { return z.teks.test(k.textContent); })[0]; }
      if (e && W.NusaSusun) { W.NusaSusun.buka(e); } e = e || pn; if (e) { e.scrollIntoView({ block: 'start' }); W.scrollBy(0, z.segera !== undefined || z.sel || z.teks ? -170 : -120); if (e !== pn) { e.classList.add('pg3-kilat'); W.setTimeout(function () { e.classList.remove('pg3-kilat'); }, 1600); } }
    }, 60);
  }

  /* ---------- Angka pada tab ---------- */
  function lencana() {
    var p = S.loadPlayer(); if (!p) { return; } var n = {}, j = 0; tugas(p).forEach(function (z) { if (z.aras < 2) { n[z.tab] = (n[z.tab] || 0) + 1; j++; } });
    Array.prototype.forEach.call(D.querySelectorAll('#bottom-nav [data-tab], .tab[data-tab]'), function (b) { var k = n[b.getAttribute('data-tab')] || 0, e = b.querySelector('.nav-n'); if (!k) { if (e) { e.remove(); } return; } if (!e) { e = D.createElement('i'); e.className = 'nav-n'; e.setAttribute('data-i18n-skip', ''); b.appendChild(e); } e.textContent = k > 9 ? '9+' : k; });
    var bt = $('btn-papan'), em = bt && bt.querySelector('em'); if (em) { em.textContent = j > 9 ? '9+' : j; em.hidden = !j; }
  }
  /** Dipanggil selepas setiap render (js/app.js); ditangguh supaya skrin tidak lambat. */
  function selepasRender() { if (pemasa) { W.clearTimeout(pemasa); } pemasa = W.setTimeout(function () { pemasa = null; if (S.snapshot) { S.snapshot(true); } try { cuba(lencana); } finally { if (S.snapshot) { S.snapshot(false); } } }, 180); }

  /* ---------- Pengesahan pilihan besar ---------- */
  /** o = { jawatan:'nama' | true, myr: kos RM, sprm: n, tajuk }. Pulang true jika tiada sebab untuk bertanya atau pemain bersetuju. */
  async function sahkan(o) {
    var p = S.loadPlayer(), l = [], d = Number(p && p.myr) || 0; o = o || {}; if (!p || !U().modal) { return true; }
    if (o.jawatan) { l.push('<div class="kv"><span>Jawatan hilang</span><b class="neg">' + (o.jawatan === true ? 'Ya' : t(o.jawatan)) + '</b></div>'); }
    if (o.myr > 0 && d > 0 && o.myr / d > HAD.dana) { l.push('<div class="kv"><span>Dana dipotong</span><b class="neg">' + sk('RM ' + Number(o.myr).toLocaleString('en') + ' (' + Math.round(o.myr / d * 100) + '%)') + '</b></div>'); }
    if (o.sprm >= HAD.sprm) { l.push('<div class="kv"><span>Risiko SPRM</span><b class="neg">' + sk('+' + o.sprm) + '</b></div>'); } if (!l.length) { return true; }
    return !!(await U().modal({ tajuk: '⚠️ Anda pasti?', isi: (o.tajuk ? '<p>' + t(o.tajuk) + '</p>' : '') + l.join('') + '<div class="kv"><span>Boleh dibatalkan</span><b class="neg">Tidak</b></div>', butang: [{ label: 'Ya, teruskan', nilai: true, kelas: 'btn--ghost' }, { label: 'Kembali', nilai: false, kelas: 'btn--gold' }] }));
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('#btn-papan, [data-papan]') : null; if (!b || b.disabled) { return; } if (b.id === 'btn-papan') { buka(); return; } var a = b.getAttribute('data-papan').split(':'), p = S.loadPlayer();
    if (a[0] === 'bar') { tulis(butiran(p, a[1])); } else if (a[0] === 'balik') { tulis(utama(p)); } else if (a[0] === 'buka') { pergi(senaraiAkhir[Number(a[1])]); } else if (a[0] === 'janji') { pergi({ tab: 'tindakan', sub: a[1], teks: /Janji|Pledge|promise/i }); } else if (a[0] === 'cara') { pergi(caraAkhir[Number(a[1])]); }
  });
  var st = D.createElement('style'); st.textContent = '.nav-n{position:absolute;top:2px;right:calc(50% - 24px);min-width:18px;height:18px;padding:0 4px;border-radius:99px;background:#C8102E;color:#fff;border:1.5px solid #fff;font:800 .68rem/15px inherit;font-family:inherit;font-style:normal;text-align:center;box-sizing:border-box;z-index:1}#bottom-nav button{position:relative}.tab{position:relative}.tab .nav-n{top:-6px;right:-4px}.tab:has(.nav-n) .dot{display:none}' +
    '#btn-papan{position:relative}#btn-papan em{position:absolute;top:-6px;right:-6px;min-width:18px;height:18px;padding:0 4px;border-radius:99px;background:#C8102E;color:#fff;border:1.5px solid #fff;font:800 .68rem/15px inherit;font-family:inherit;font-style:normal;text-align:center;box-sizing:border-box}#btn-papan em[hidden]{display:none}' +
    '.pg3 h3{margin:14px 0 4px;font-size:1.02rem}.pg3 h3:first-child{margin-top:0}.pg3-t{display:flex;width:100%;align-items:center;gap:10px;margin-top:7px;min-height:48px;padding:6px 11px;text-align:left;background:var(--bg-elev-1,#fff);color:var(--text,#111);border:2px solid var(--border,#111);border-radius:11px;font:inherit;cursor:pointer}.pg3-t:disabled{cursor:default}.pg3-t>i{font-style:normal;font-size:1.1rem}.pg3-t>span{flex:1;min-width:0;line-height:1.3}.pg3-t b{display:block;font-size:.92rem}.pg3-t small{font-size:.8rem}.pg3-t em{font-style:normal;font-weight:800;font-size:.85rem;white-space:nowrap}.pg3-t:hover:not(:disabled),.pg3-t:focus-visible{background:var(--pilih, #FFF1A8);color:var(--pilih-t, #111)}' +
    '.pg3-b{display:block;width:100%;min-height:44px;padding:5px 2px;background:none;border:0;color:inherit;font:inherit;text-align:left;cursor:pointer}.pg3-b>span{display:flex;justify-content:space-between;font-size:.9rem;font-weight:600}.pg3-b>i{display:block;height:11px;margin-top:3px;border:1.5px solid var(--border,#111);border-radius:6px;background:var(--bg-elev-3,#e4e2da);overflow:hidden}.pg3-b>i>i{display:block;height:100%;background:#F2B705}.pg3-b.is-w>i>i{background:#C8102E}.pg3-b.is-ok>i>i{background:#159A50}.pg3-b:focus-visible,.pg3-b:hover{background:rgba(245,180,0,.18);border-radius:8px}.pg3-kilat{outline:4px solid #F2B705;outline-offset:2px}'; D.head.appendChild(st);
  W.NusaPapan = { tugas: tugas, bar: bar, cara: cara, ubah: ubah, buka: buka, pergi: pergi, sahkan: sahkan, selepasRender: selepasRender, HAD: HAD };
})(window);
/* js/bulan-ini-ui.js */
;/* ==========================================================================
   Nusa Politik — js/bulan-ini-ui.js   (v17.65, mockup v17-bulan-ini dipersetujui)
   Kad "Bulan ini" di atas tab Tindakan: paling banyak tiga perkara, setiap satu dengan sebab dan butang terus. Atribut: data-bni.
   Sumber: NusaPapan.tugas() (perkara menunggu) dahulu, kemudian cadangan ikut keadaan pemain (IP untuk bertanding, Stres, sokongan paling lemah).
   Disembunyikan semasa Panduan 12 bulan pertama, tutorial atau latihan. Ujian automatik: hanya dengan __UJI_SUSUN__.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S || !W.NusaPapan) { return; }
  var no = W.NusaAsas.tetap, esc = W.NusaAsas.esc, MAKS = 3, akhir = [], STRES = 60, LEMAH = 50;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function cuba(f, l) { try { var v = f(); return v === undefined ? l : v; } catch (e) { return l; } }
  function boleh(p) {
    if (!p || p.tamat || (W.navigator && W.navigator.webdriver && !W.__UJI_SUSUN__)) { return false; } if (cuba(function () { return W.MyPolitikPanduan.keadaan(p); }, null)) { return false; }
    if (cuba(function () { return W.MyPolitikLatihan.aktif(); }, false)) { return false; } return !(W.MyPolitikProfesional && W.MyPolitikProfesional.aktif(p));
  }
  function modulT(p) { return p.jawatanList && p.jawatanList.length ? W.MyPolitikIncumbent : W.MyPolitikOrdinaryMember; }
  function ke(id) { return { tab: 'tindakan', sub: 'utama', sel: '[data-act="tindakan"][data-id="' + id + '"]' }; }
  /** Cadangan apabila perkara menunggu kurang daripada tiga. */
  function cadangan(p) {
    var o = [], l = (cuba(function () { return modulT(p).senaraiTindakan(p); }, []) || []).filter(function (z) { return z.boleh; }), guna = {}, x;
    if (!l.length) { return o; } var tambah = function (ikon, z, sebab) { if (guna[z.id]) { return; } guna[z.id] = 1; o.push(Object.assign({ ikon: ikon, nama: z.nama, sebab: sebab }, ke(z.id))); };
    x = Number(p.stress) || 0; if (x >= STRES) { var r = l.filter(function (z) { return z.stres && z.stres.stress < 0; }).sort(function (a, b) { return a.stres.stress - b.stres.stress; })[0]; if (r) { tambah('🧘', r, '<span>Stres</span> ' + no(x) + ': <span>kesihatan mula merosot</span>'); } }
    x = !(p.jawatanList || []).length ? cuba(function () { return W.MyPolitikOrdinaryMember.getKelayakanBertanding(p); }, null) : null;
    if (x && x.ipMin > x.ip) { var q = l.filter(function (z) { return z.kesan && z.kesan.ip > 0; }).sort(function (a, b) { return b.kesan.ip / ((b.kos && b.kos.ap) || 1) - a.kesan.ip / ((a.kos && a.kos.ap) || 1); })[0]; if (q) { tambah('🗳️', q, '<span>IP diperlukan lagi untuk bertanding:</span> ' + no(x.ipMin - x.ip)); } }
    cuba(function () { W.NusaPapan.bar(p).anda.filter(function (b) { return !b.songsang && b.v < LEMAH; }).sort(function (a, b) { return a.v - b.v; }).forEach(function (b) { if (o.length >= MAKS) { return; } var c = l.filter(function (z) { var k = z.kesan || {}; return !guna[z.id] && (b.id === 'reputasi' ? k.reputasi : (k.kesetiaan || {})[b.id]) > 0; })[0]; if (c) { tambah('📈', c, t(b.nama) + ' ' + no(b.v) + ': <span>perlu dinaikkan</span>'); } }); });
    return o;
  }
  var IK = ['🔴', '🟠', '🟢'];
  function senarai(p) {
    var s = cuba(function () { return W.NusaPapan.tugas(p); }, []) || [], a = s.filter(function (z) { return z.segera === undefined; }), had = MAKS - (s.length - a.length), l; if (had <= 0) { return null; }   // "Perlu perhatian" sudah menunjukkan tiga perkara
    l = a.slice(0, had).map(function (z) { return Object.assign({}, z, { ikon: IK[z.aras], nama: z.tajuk, sebab: t(z.nota), kuat: z.aras === 0 }); });
    if (l.length < had) { l = l.concat(cadangan(p).slice(0, had - l.length)); } return { l: l, lagi: Math.max(0, a.length - had) };
  }
  function kad(p) {
    try {
      var x = boleh(p) ? senarai(p) : null, h = '<section class="card bni" id="kad-bulan-ini"><h2 class="card__title">📌 <span>Bulan ini</span></h2>'; if (!x) { akhir = []; return ''; } akhir = x.l;
      if (!x.l.length) { return h + '<p class="note">✅ <span>Tiada yang mendesak. Anda boleh teruskan ke bulan seterusnya.</span></p></section>'; }
      return h + x.l.map(function (z, n) { return '<button type="button" class="bni-b" data-bni="' + n + '"><span class="ss-i" aria-hidden="true">' + z.ikon + '</span><span class="ss-t"><b>' + t(z.nama) + '</b><small>' + z.sebab + '</small></span><span class="ss-k' + (z.kuat ? ' is-kuat' : '') + '">Pergi</span></button>'; }).join('') +
        (x.lagi ? '<button type="button" class="bni-l" data-bni="papan">' + no(x.lagi) + ' <span>lagi dalam Papan Pemuka</span> ›</button>' : '') + '</section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-bni]') : null, v; if (!b) { return; } v = b.getAttribute('data-bni'); if (v === 'papan') { W.NusaPapan.buka(); } else if (akhir[v]) { W.NusaPapan.pergi(akhir[v]); } });
  var st = D.createElement('style'); st.textContent = '.bni .card__title{margin:0 0 4px}.bni-b{display:flex;align-items:center;gap:11px;width:100%;min-height:54px;padding:7px 0;border:0;border-top:1px solid color-mix(in srgb,var(--border) 22%,transparent);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}.bni-b .ss-i{font-size:1.2rem;width:1.5rem;text-align:center}.bni-b .ss-k.is-kuat{background:var(--text);color:var(--bg-elev-1)}' +
    '.bni-l{width:100%;min-height:42px;padding:4px 0;border:0;border-top:1px solid color-mix(in srgb,var(--border) 22%,transparent);background:none;color:var(--text-muted);font:inherit;font-size:.86rem;text-align:left;cursor:pointer}.bni-b:focus-visible,.bni-l:focus-visible{outline:3px solid #2a4fc0;outline-offset:2px}';
  D.head.appendChild(st); W.NusaBulanIniUI = { terpapar: function () { return !!D.getElementById('kad-bulan-ini'); }, kad: kad, boleh: boleh, senarai: senarai };
})(window);
/* js/legasi-pm-ui.js */
;/* ==========================================================================
   Nusa Politik — js/legasi-pm-ui.js   (v16.44)
   Sub-tab Pejabat PM: 🌏 Dunia (diplomasi, sidang, pelabur) · 🏗️ Projek negara · 🏅 Legasi (kedudukan, rekod penggal).
   MB: rekod penggal dalam kad Prestasi Negeri. Rumusan Kerjaya: senarai rekod. Logik: js/legasi-pm.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikLegasiPM, D = W.document; if (!M) { return; } var syarat = {};
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function t(s) { return '<span>' + s + '</span>'; }
  function sk(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function btn(a, teks, boleh, sebab, kelas) { return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + '" data-lgp="' + a + '"' + (boleh ? '' : ' disabled' + (sebab ? ' title="' + esc(sebab) + '"' : '')) + '>' + teks + '</button>'; }
  function meter(ikon, nama, v) { return '<div class="lgp-m"><span>' + ikon + ' <span>' + nama + '</span></span><b data-i18n-skip>' + v + '</b><div class="pk-bar" role="img" aria-label="' + esc(nama) + ' ' + v + '"><i style="width:' + v + '%"></i></div></div>'; }
  function baris(ikon, tajuk, isi, butang, sebab) { return '<div class="lgp-b"><div><b>' + ikon + ' <span>' + tajuk + '</span></b><p class="note">' + isi.map(t).join(' · ') + '</p>' + (sebab ? '<small class="note">' + esc(sebab) + '</small>' : '') + '</div>' + butang + '</div>'; }
  function ukur(f) { return Object.keys(M.UKURAN).filter(function (k) { return f[k]; }).map(function (k) { return M.UKURAN[k].nama + ' ' + tanda(f[k]); }); }

  function dunia(p) {
    var r = M.ringkasan(p), C = M.CONFIG, h = '<h3 class="mof-h">🌏 <span>Hubungan antarabangsa</span></h3>' + r.blok.map(function (b) { return meter(b.ikon, b.nama, b.nilai) + '<div class="lgp-kn">' + btn('lawat:' + b.kod, '✈️ Lawatan rasmi', r.lawatBoleh, 'Satu lawatan rasmi sebulan.') + '</div>'; }).join('') +
      '<p class="note">' + t('Lawatan rasmi: ' + C.LAWAT.ap + ' AP') + ' · ' + t('Hubungan +' + C.LAWAT.hub) + ' · ' + t('sekali sebulan') + '</p>';
    h += '<h3 class="mof-h">🤝 <span>Sidang Kemuncak ASEAN</span></h3>';
    if (r.sebabSidang) { h += '<p class="note">' + esc(r.sebabSidang) + '</p>'; }
    else { h += '<p class="note">' + t('Pilih satu agenda untuk dibawa Malaysia') + ' · ' + t(C.SIDANG.ap + ' AP') + '</p>' + r.agenda.map(function (a) { return baris(a.ikon, a.nama, ['Peluang ' + a.peluang + '%', 'Hubungan ASEAN ' + tanda(a.hub)].concat(a.dagang ? ['Dagangan ' + tanda(a.dagang)] : [], ukur(a.uk)), btn('sidang:' + a.id, 'Bentangkan', r.ap >= C.SIDANG.ap, 'AP tidak mencukupi.', 'btn--gold')); }).join(''); }
    if (W.NusaPentasDunia) { h += W.NusaPentasDunia.kad(p); }   // v16.63
    h += '<h3 class="mof-h">🎙️ <span>Pentas dunia</span></h3>' + baris('🎙️', 'Ucapan di PBB', [C.PBB.ap + ' AP', 'Kedudukan diplomatik +' + C.PBB.kedudukan, 'Reputasi +1'], btn('pbb', 'Berucap', !r.sebabPBB && r.ap >= C.PBB.ap), r.sebabPBB) +
      baris('🕌', 'Sidang OIC', [C.OIC.ap + ' AP', 'Dunia Islam +' + C.OIC.oic, 'Populariti +' + C.OIC.pop], btn('oic', 'Hadir', !r.sebabOIC && r.ap >= C.OIC.ap), r.sebabOIC);
    h += '<h3 class="mof-h">💼 <span>Pelaburan asing</span></h3><div class="kv"><span>Jumlah pelaburan dibawa masuk</span><b>RM ' + r.fdi + ' bilion</b></div>';
    if (!r.tawaran.length) { h += '<p class="note">Tiada tawaran sekarang. Pelabur datang apabila hubungan, dagangan dan kestabilan kerajaan baik.</p>'; }
    else { h += '<p class="note">' + t('Tawaran luput dalam ' + r.tawarBaki + ' bulan') + ' · ' + t('satu rundingan sebulan') + ' · ' + t(C.PELABUR.ap + ' AP') + '</p>' + r.tawaran.map(function (z) {
      var s = syarat[z.id] || 'biasa'; return '<div class="lgp-k"><b>' + z.ikon + ' <span>' + esc(z.nama) + '</span></b><p class="note">' + t('RM ' + z.rm + ' bilion') + ' · ' + t(z.kerja.toLocaleString('en') + ' kerja') + ' · ' + sk(z.negeri) + (z.alam ? ' · ' + t('Alam sekitar ' + tanda(z.alam)) : '') + '</p><div class="lgp-s" role="group" aria-label="Syarat">' + Object.keys(M.SYARAT).map(function (k) { var y = M.SYARAT[k]; return '<button type="button" class="btn btn--sm' + (k === s ? ' btn--gold' : '') + '" aria-pressed="' + (k === s) + '" data-lgp="syarat:' + z.id + ':' + k + '">' + y.ikon + ' <span>' + y.nama + '</span></button>'; }).join('') + '</div>' +
        '<p class="note">' + t('Peluang ' + z.pel[s] + '%') + ' · ' + t('Populariti ' + (tanda(M.SYARAT[s].pop) || '0')) + (M.SYARAT[s].hasil ? ' · ' + t('Hasil negara berkurang') : '') + '</p>' + btn('runding:' + z.id + ':' + s, 'Runding dengan pelabur', r.rundingBoleh, 'Satu rundingan pelabur sebulan.', 'btn--primary') + '</div>'; }).join(''); }
    return h;
  }
  function projek(p) {
    var r = M.ringkasan(p), C = M.CONFIG, h = '<div class="kv"><span>Dana pembangunan persekutuan</span><b>RM ' + r.dana + ' bilion</b></div><p class="note">Bertambah RM ' + C.DANA.setahun + ' bilion setiap Januari. Kos dibayar sebulan demi sebulan; dua projek serentak.</p>';
    if (r.projek.length) { h += '<h3 class="mof-h">Sedang berjalan (' + r.projek.length + ')</h3>' + r.projek.map(function (j) { return '<div class="lgp-k"><b>' + j.def.ikon + ' <span>' + esc(j.def.nama) + '</span></b>' + meter('', M.CARA[j.cara].nama, j.maju) + (j.henti ? '<p class="note">⚠️ <span>Tergendala: dana habis.</span></p>' : '') + '<div class="lgp-s">' + btn('tapak:' + j.def.id, '👷 Lawat tapak (' + C.TAPAK.ap + ' AP)', !j.tapak, j.tapak) + (j.cara === 'buka' ? btn('percepat:' + j.def.id, '⏩ Percepatkan (1 AP)', r.ap >= 1, 'AP tidak mencukupi.') : '') + '</div><p class="note">' + (j.tapak ? esc(j.tapak) : 'Lawatan memendekkan masa kira-kira enam minggu. Kos RM ' + j.kosTapak + ' bilion.') + '</p>' + '</div>'; }).join(''); }
    return h + '<h3 class="mof-h">Projek negara</h3>' + r.pilihan.map(function (z) {
      return '<div class="lgp-k"><b>' + z.ikon + ' <span>' + esc(z.nama) + '</span></b><p class="note">' + ['RM ' + z.kos + ' bilion', z.bulan + ' bulan'].concat(ukur(z.kesan)).map(t).join(' · ') + '</p>' + (z.siap ? '<span class="badge">✅ Siap</span>' : z.sebab ? '<small class="note">' + esc(z.sebab) + '</small>' : '<div class="lgp-s">' + btn('projek:' + z.id + ':buka', 'Tender terbuka', true, '', 'btn--gold') + btn('projek:' + z.id + ':laju', 'Terbuka, cepat', true) + btn('projek:' + z.id + ':segera', 'Jalan pantas', true) + '</div>') + '</div>'; }).join('') +
      '<p class="note">' + t('Lancar: ' + C.PROJEK_AP + ' AP dan 10% kos.') + ' ' + t('Terbuka, cepat: siap 25% lebih cepat, kos 25% lebih tinggi, tiada risiko SPRM.') + ' ' + t('Jalan pantas: siap 30% lebih cepat, Integriti −4, Risiko SPRM +10.') + '</p>';
  }
  function jadual(r) {
    return '<table class="pn-jd lgp-jd"><tbody>' + r.jadual.map(function (z, i) { return '<tr class="' + (z.anda ? 'is-anda' : '') + '"><td>' + (i + 1) + '</td><td data-i18n-skip>' + esc(z.nama) + '</td><td>' + Math.round(z.nilai) + '</td></tr>'; }).join('') + '</tbody></table>';
  }
  function jwt(p, o) { return o.jwt === 'PM' ? 'Perdana Menteri' : M.ketuaNegeri(p); }
  function rekod(p, o, siap) {
    var kv = function (a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }, mb = o.jwt === 'MB';
    return '<div class="lgp-r"><div class="lgp-gr"><span>Gred</span><b data-i18n-skip>' + o.gred + '</b><small data-i18n-skip>' + o.skor + '/100</small></div><div class="lgp-ri"><h4><span>' + jwt(p, o) + '</span>' + (mb && o.negeri ? ' ' + sk(o.negeri) : '') + '</h4><p class="note">' + t('Penggal ' + o.bil) + ' · ' + sk(o.tahunMula + '–' + (siap ? o.tahun : '…')) + '</p>' + (siap ? '<p>' + esc(o.ayat) + '</p>' : '') + '</div></div>' +
      kv(mb ? 'Kedudukan negeri' : 'Kedudukan di ASEAN', sk(o.k0 + ' → ' + o.k1)) + kv(mb ? 'Indeks negeri' : 'Markah negara', sk(Math.round(o.indeks0) + ' → ' + Math.round(o.indeks1))) + (o.d0 != null ? kv('Kedudukan diplomatik', sk(o.d0 + ' → ' + o.d1)) : '') + kv('Projek mega siap', sk(o.siap)) + (mb ? '' : kv('Pelaburan asing', 'RM ' + o.fdi + ' bilion') + kv('Perjanjian dimeterai', sk(o.janjian))) + (o.janji ? kv('Janji manifesto ditepati', sk(o.janji.tepat + ' / ' + o.janji.jumlah)) : '') + kv('Populariti', sk(o.pop + '%')) + kv('Integriti', sk(o.integriti));
  }
  function senarai(p, L) { return L.length ? '<h3 class="mof-h">📜 <span>Rekod penggal</span></h3>' + L.slice().reverse().map(function (o) { return '<details class="lgp-d"><summary><b data-i18n-skip>' + o.gred + '</b> <span>' + jwt(p, o) + '</span> ' + sk(o.tahunMula + '–' + o.tahun) + '</summary>' + rekod(p, o, true) + '</details>'; }).join('') : ''; }
  function legasi(p) {
    var r = M.ringkasan(p), o = r.semasa, b = M.bonusKempen(p);
    return '<h3 class="mof-h">🏅 <span>Malaysia di ASEAN</span></h3><p class="note">' + t('Nombor ' + r.kedudukan + ' daripada ' + r.jadual.length) + (r.kd.lalu ? ' · ' + t('tahun lalu nombor ' + r.kd.lalu) : '') + '</p>' + jadual(r) + '<p class="note">⚠️ Semua angka ialah simulasi permainan, bukan penilaian sebenar.</p><h3 class="mof-h">Lima ukuran</h3>' + r.ukuran.map(function (u) { return meter(u.ikon, u.nama, u.nilai); }).join('') +
      '<p class="note">Naikkan melalui projek negara, perjanjian, pelaburan, KPI menteri dan integriti.</p>' + (o ? '<h3 class="mof-h">📜 <span>Penggal semasa</span></h3>' + rekod(p, o, false) + '<p class="note">' + (o.bulan < 12 ? 'Kesan pada kempen bermula selepas 12 bulan berkhidmat.' : 'Sokongan kempen anda sekarang: ' + (tanda(b) || '0') + '%') + '</p>' : '') + senarai(p, r.rekod);
  }
  /** MB: bahagian Rekod dalam kad Prestasi Negeri. */
  function mb(p) {
    if (!p.lpm) { return '<p class="note">Rekod penggal bermula bulan depan.</p>'; } var o = M.semasa(p), L = (p.lpm.rekod || []).filter(function (z) { return z.jwt === 'MB'; });
    return (o ? '<h3 class="pn-h">Penggal semasa</h3>' + rekod(p, o, false) + '<p class="note">' + (o.bulan < 12 ? 'Kesan pada kempen bermula selepas 12 bulan berkhidmat.' : 'Sokongan kempen anda sekarang: ' + (tanda(M.bonusKempen(p)) || '0') + '%') + '</p>' : '') + senarai(p, L);
  }
  /** Rumusan Kerjaya. */
  function rumusan(p) { var L = p && p.lpm && p.lpm.rekod || [], o = null; try { o = M.semasa(p); } catch (e) { o = null; } if (o && o.bulan >= 6) { o.ayat = M.ayat(o); L = L.concat([o]); } return L.length ? '<h2 class="legasi__sub">📜 Rekod penggal</h2>' + senarai(p, L).replace(/^<h3.*?<\/h3>/, '') : ''; }

  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-lgp]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-lgp').split(':'), r = null, M3 = W.NusaMini3D;
    if (a[0] === 'sidang' && M3 && M3.guna()) {   // v16.48: meja bulat 3D; langkau = kiraan biasa
      var pS = W.MyPolitikSave.loadPlayer(), ag = M.ringkasan(pS).agenda.filter(function (z) { return z.id === a[1]; })[0]; if (!ag) { return; } var v = await M3.sidang(ag); if (v === undefined) { return; }
      r = v === null ? M.sidang(a[1]) : M.sidang(a[1], { aras: v }); if (W.MyPolitikUndo) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); } return;
    }
    if (a[0] === 'pbb' && W.NusaPentasDunia) { await W.NusaPentasDunia.ucapan(); return; }   // v16.63: ucapan 3D, tiga pusingan
    if (a[0] === 'projek' && a[2] === 'segera' && W.NusaPapan && !(await W.NusaPapan.sahkan({ sprm: 10, tajuk: 'Jalan pantas' }))) { return; }   // v16.76
    if (a[0] === 'syarat') { syarat[a[1]] = a[2]; } else { r = a[0] === 'lawat' ? M.lawat(a[1]) : a[0] === 'sidang' ? M.sidang(a[1]) : a[0] === 'pbb' ? M.ucapPBB() : a[0] === 'oic' ? M.sidangOIC() : a[0] === 'runding' ? M.rundingPelabur(a[1], a[2]) : a[0] === 'tapak' ? M.lawatTapak(a[1]) : a[0] === 'percepat' ? M.percepat(a[1]) : a[0] === 'projek' ? M.mulaProjek(a[1], a[2]) : null; }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); }
    var B3 = W.NusaBabak3D; if (B3 && r && r.ok && a[0] === 'oic') { await B3.main('oic'); } else if (B3 && r && r.ok && a[0] === 'lawat') { await B3.main('lawatan'); } else if (B3 && r && r.ok && a[0] === 'runding' && r.jaya && r.fdi) { await B3.main('pelabur', B3.kv('Nilai', B3.no('RM ' + r.fdi.rm + 'b')) + B3.kv('Pekerjaan', B3.no(r.fdi.kerja.toLocaleString('en'))), [null, r.fdi.nama]); }   // v17.36
    if (a[0] === 'projek' && r && r.ok && W.NusaPentasDunia) { await W.NusaPentasDunia.majlis('pecah', a[1]); }   // v16.63
  });
  function selamat(f) { return function (p) { try { return f(p); } catch (e) { return ''; } }; }
  W.NusaLegasiPM_UI = { dunia: selamat(dunia), projek: selamat(projek), legasi: selamat(legasi), mb: selamat(mb), rumusan: selamat(rumusan) };
})(window);
/* js/pejabat-pm-ui.js */
;/* ==========================================================================
   Nusa Politik — js/pejabat-pm-ui.js   (v14.36)
   Sub-tab Pejabat PM: 📊 Ringkasan · 👑 Istana · 🗺️ Negeri · 👥 Menteri · 💰 Bajet · ⚡ Kuasa.
   Ringkasan dan Kuasa ialah kandungan js/pm-ui.js sedia ada (dipecah dua oleh pm-ui.js kad()).
   ========================================================================== */
(function (W) {
  'use strict';
  var PP = W.MyPolitikPejabatPM; if (!PP) { return; }
  var tab = 'ringkasan', pilih = null;     // pilih = { mod: 'arahan'|'ganti', port }
  var esc = W.NusaAsas.esc;
  function UI() { return W.NusaUI || {}; }
  function pt(k) { return k === 'RAKAN' ? '<span>Rakan</span>' : k ? nm(k === 'GERAKAN' ? 'Gerakan' : k) : ''; }   // v17.16 (baris 390)
  function nm(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function btn(a, id, teks, boleh, tajuk) { return '<button type="button" class="btn btn--sm" data-ppm="' + a + '"' + (id != null ? ' data-id="' + esc(id) + '"' : '') + (boleh === false ? ' disabled' + (tajuk ? ' title="' + esc(tajuk) + '"' : '') : '') + '>' + teks + '</button>'; }
  function bh(s) { return String(s).split(' · ').map(function (x) { return '<span>' + x + '</span>'; }).join(' · '); }   // setiap kesan nod teks sendiri (terjemahan EN)
  function baris(tajuk, isi, butang) { return '<div class="kdn-ag"><div><b>' + tajuk + '</b><p>' + bh(isi) + '</p></div>' + butang + '</div>'; }
  function meter(label, v, nota) { return '<div class="kdn-m' + (v < 30 ? ' bahaya' : '') + '"><span>' + label + '</span><b>' + v + '</b><s><i style="width:' + v + '%"></i></s>' + (nota ? '<span>' + nota + '</span>' : '') + '</div>'; }
  function mini(v) { return '<span class="ppm-mini"><i class="' + (v < 30 ? 'r' : v < 50 ? 'y' : '') + '" style="width:' + v + '%"></i></span> ' + v; }

  function istana(k) {
    var s = k.istana, I = PP.CONFIG.ISTANA, h = '<div class="mof-stat">' + meter('Hubungan Istana', s.hub, s.perkenan ? 'Darurat diperkenan' : 'Darurat mungkin ditolak') + '</div>';
    if (s.titah) { h += '<div class="banner banner--warn"><strong>📜 Titah: "' + esc(s.titah.teks) + '"</strong>Jawab dalam 2 bulan atau Hubungan Istana ' + I.titahAbai + '.</div>' +
      baris('✅ Junjung titah', I.junjungAp + ' AP · Hubungan Istana +' + I.junjungHub, btn('titah', 'junjung', 'Pilih')) + baris('✋ Ambil maklum', 'Hubungan Istana ' + I.maklumHub, btn('titah', 'maklum', 'Pilih')); }
    if (s.lantik) { var LP = PP.CONFIG.LANTIK_PILIH; h += '<div class="banner"><strong>🧾 Nasihat pelantikan: ' + esc(s.lantik.nama) + '</strong>Persembahkan nama calon kepada Yang di-Pertuan Agong.</div>' +
      baris('🎓 Calon berwibawa', 'Hubungan Istana +' + LP.wibawa.hub + ' · Integriti Parti +' + LP.wibawa.integriti, btn('lantik', 'wibawa', 'Pilih')) + baris('🤝 Calon setia', 'Kestabilan kabinet +' + LP.setia.stabil + ' · Hubungan Istana ' + LP.setia.hub, btn('lantik', 'setia', 'Pilih')); }
    h += '<h3 class="mof-h">👑 Tugas Istana</h3>' + baris('🤝 Menghadap mingguan', I.hadap.ap + ' AP · Hubungan Istana +' + I.hadap.hub + ' · sekali sebulan', btn('hadap', null, 'Menghadap', s.hadapBoleh)) +
      baris('🎖️ Majlis istiadat', 'RM ' + I.istiadat.myr.toLocaleString('en') + ' · Reputasi +' + I.istiadat.reputasi + ' · Hubungan Istana +' + I.istiadat.hub + ' · sekali sebulan', btn('istiadat', null, 'Anjur', s.istiadatBoleh));
    return h + '<p class="note">Hubungan Istana ' + I.perkenan + ' ke atas: darurat diperkenan. Bawah ' + I.rendah + ': Istana boleh menegur kerajaan secara terbuka. Hubungan menurun jika tidak menghadap selama 3 bulan.</p>';
  }
  function negeri(k) {
    var n = k.negeri, J = PP.CONFIG.JAWAB_NEGERI, C = PP.CONFIG, h = '';
    if (n.tuntutan) { var t = n.tuntutan; h += '<div class="banner banner--warn"><strong>📜 <span>Tuntutan negeri</span> ' + nm(t.negeri) + ' · <span>' + esc(t.teks) + '</span></strong>Jawab dalam 2 bulan atau Hubungan ' + C.TUNTUTAN_ABAI + '.</div>' +
      baris('✅ Tunai sebahagian', 'Rizab MOF −RM ' + J.tunai.rizab.toFixed(1) + ' bilion · ' + selepas(k, J.tunai.rizab) + ' · Hubungan negeri +' + J.tunai.hub + ' · <span>Sabah / Sarawak: blok Sabah & Sarawak +' + J.tunai.borneo + '</span>', btn('negeri', 'tunai', 'Pilih')) +
      baris('🤝 Jawatankuasa khas', J.runding.ap + ' AP · ' + Math.round(J.runding.peluang * 100) + '% berjaya: Hubungan +' + J.runding.jaya + ' · gagal: Hubungan ' + J.runding.gagal, btn('negeri', 'runding', 'Pilih')) +
      baris('✋ Tangguh', 'Hubungan negeri ' + J.tangguh.hub, btn('negeri', 'tangguh', 'Pilih')); }
    h += '<table class="mof-bj ppm-jadual"><thead><tr><th>Negeri</th><th>Kerajaan negeri</th><th>Hubungan</th><th></th></tr></thead><tbody>' + n.senarai.map(function (x) {
      return '<tr><td>' + nm(x.nama) + '</td><td><span class="md-tag' + (x.kerajaan === 'sekutu' ? '' : ' x') + '">' + (x.kerajaan === 'sekutu' ? 'Sekutu' : 'Pembangkang') + '</span></td><td>' + mini(x.hub) + '</td><td>' + btn('peruntukan', x.nama, '💸', n.peruntukanBoleh, 'Peruntukan khas sekali setiap 3 bulan') + '</td></tr>';
    }).join('') + '</tbody></table>';
    h += '<h3 class="mof-h">🏛️ Hubungan Persekutuan-Negeri</h3>' + baris('💸 Peruntukan khas negeri', 'Butang 💸 dalam jadual · Rizab MOF −RM ' + C.PERUNTUKAN.rizab.toFixed(1) + ' bilion · ' + selepas(k, C.PERUNTUKAN.rizab) + ' · Hubungan negeri +' + C.PERUNTUKAN.hub + ' · sekali setiap ' + C.PERUNTUKAN.selang + ' bulan', '') +
      baris('🏛️ Mesyuarat Majlis Kewangan Negara', C.MKN.ap + ' AP · Hubungan semua negeri +' + C.MKN.hub + ' · sekali setahun', btn('mkn', null, 'Adakan', n.mknBoleh));
    return h + '<p class="note">Negeri pembangkang dengan Hubungan bawah 30 menjejaskan Populariti. Kerajaan negeri ialah anggaran awal permainan; negeri kerusi DUN anda ikut keputusan PRN.</p>';
  }
  function menteri(k) {
    var m = k.menteri, M = PP.CONFIG.MENTERI, F = PP.CONFIG.FOKUS, h = '';
    if (!m.senarai.length) { return '<p class="note">Bentuk Jemaah Menteri dahulu.</p>'; }
    h += '<table class="mof-bj ppm-jadual"><thead><tr><th>Portfolio</th><th>Menteri</th><th>KPI</th><th></th></tr></thead><tbody>' + m.senarai.map(function (x) {
      return '<tr><td>' + esc(x.portfolio.replace(/^Menteri /, '')) + (x.arahan ? ' 🎯' : '') + '</td><td>' + nm(x.nama) + (x.setia < M.setiaRendah ? ' 😠' : '') + (x.parti ? '<br><small>' + pt(x.parti) + '</small>' : '') + '</td><td>' + mini(x.kpi) + (x.kpi < M.rendah ? ' ⚠️' : '') + '</td><td class="ppm-ak">' +
        btn('mod', 'arahan|' + x.portfolio, '🎯', m.arahanBoleh, 'Arahan khas sekali sebulan') + btn('tegur', x.portfolio, '🗣️') + btn('mod', 'ganti|' + x.portfolio, '🔁', !m.gantiSebab, m.gantiSebab) + '</td></tr>';
    }).join('') + '</tbody></table>';
    if (pilih && m.senarai.some(function (x) { return x.portfolio === pilih.port; })) {
      if (pilih.mod === 'arahan') { h += '<div class="banner"><strong>🎯 Arahan khas: ' + esc(pilih.port) + '</strong>Pilih fokus (' + M.arahanAp + ' AP, KPI +' + M.arahanKpi + ' selama ' + M.arahanBulan + ' bulan).</div><div class="md-sel">' + Object.keys(F).map(function (f) {
        var e = F[f].kesan; return btn('arahan', f, esc(F[f].nama) + ' (' + (e.pop ? 'Populariti +' + e.pop : e.rating ? 'Tadbir Urus +' + e.rating : 'Krisis ' + tanda(e.krisis)) + ')'); }).join('') + '</div>'; }
      else { h += '<div class="banner"><strong>🔁 Ganti ' + esc(pilih.port) + '</strong>' + M.gantiAp + ' AP · Kestabilan kabinet ' + M.gantiStabil + '. Pilih pengganti:</div>' + PP.calonGanti(W.MyPolitikSave.loadPlayer(), pilih.port).map(function (c) {
        return baris(nm(c.nama) + ' <span class="badge">' + pt(c.parti) + '</span>', '<span>Kecekapan</span> ' + c.kecekapan, btn('ganti', c.id, 'Lantik')); }).join(''); }
    }
    if (W.NusaSasaranMenteriUI) { h += W.NusaSasaranMenteriUI.bahagian(W.MyPolitikSave.loadPlayer()); }   // v17.35
    h += '<h3 class="mof-h">🪑 Jemaah Menteri</h3>' + baris('🪑 Mesyuarat Jemaah Menteri', M.mesyAp + ' AP · Kestabilan kabinet +' + M.mesyStabil + ' · sekali sebulan', btn('mesy', null, 'Pengerusi', m.mesyBoleh));
    return h + '<p class="note">🎯 = arahan khas · 🗣️ = teguran (KPI +' + M.teguranKpi + ', Kesetiaan menteri ' + M.teguranSetia + ') · 🔁 = ganti menteri · 😠 = kurang setia (Kestabilan kabinet ' + M.setiaStabil + ' sebulan). KPI purata menentukan Tadbir Urus; KPI bawah ' + M.rendah + ' selama ' + M.rendahBulan + ' bulan menjadi isu media. Nama menteri ialah watak rekaan.</p>';
  }
  function bajet(k) {
    var b = k.bajet, B = PP.CONFIG.BAJET, h = '';
    if (b.mof) { return '<p class="note">Anda juga Menteri Kewangan: Bajet diurus di tab Kementerian Kewangan.</p>'; }
    if (b.lulus) { return '<div class="banner"><strong>✅ Bajet tahun ini sudah diluluskan</strong>Bentang Bajet di tab Dewan pada bulan 10.</div>'; }
    if (!b.buka) { return '<p class="note">Draf Bajet daripada Menteri Kewangan tiba pada bulan 9. Luluskan pada bulan 9 atau 10, kemudian bentang di Dewan Rakyat pada bulan 10.</p>'; }
    h += '<p class="note">Draf daripada Menteri Kewangan. Pilih tema dan laras kementerian, kemudian luluskan.</p><div class="sn-opt">' + Object.keys(B.tema).map(function (id) {
      var t = B.tema[id], l = []; if (t.pop) { l.push('Populariti ' + tanda(t.pop)); } if (t.rating) { l.push('Tadbir Urus ' + tanda(t.rating)); } if (t.krisis) { l.push('Krisis ' + tanda(t.krisis)); } if (t.rakan) { l.push('Kepuasan rakan ' + tanda(t.rakan)); }
      l.push('Rizab ' + (t.rizab > 0 ? '−' : '+') + 'RM ' + Math.abs(t.rizab) + ' bilion'); if (t.dewan) { l.push('sokongan undian Bajet +' + Math.round(t.dewan * 100)); }
      return '<button type="button" class="sn-o' + (b.tema === id ? ' is-on' : '') + '" data-ppm="tema" data-id="' + id + '"><b>' + t.ikon + ' <span>' + esc(t.nama) + '</span>' + (b.tema === id ? ' ✓' : '') + '</b>' + bh(l.join(' · ')) + '</button>';
    }).join('') + '</div><table class="mof-bj ppm-jadual"><tbody>' + B.kementerian.map(function (x) {
      var v = b.laras[x.kod] || 0; return '<tr><td>' + x.ikon + ' ' + esc(x.nama) + '</td><td>RM ' + (Math.round(x.bajet * (1 + v / 100) * 10) / 10).toFixed(1) + ' bilion</td><td><b>' + (v > 0 ? '+' : '') + v + '%</b></td><td class="ppm-ak">' + btn('laras', x.kod + '|-1', '−', v > -B.had) + btn('laras', x.kod + '|1', '+', v < B.had) + '</td></tr>';
    }).join('') + '</tbody></table>';
    var n = b.nilai; h += '<p class="note"><b>Kesan:</b> ' + bh('Populariti ' + tanda(n.pop) + ' · Tadbir Urus ' + tanda(n.rating) + ' · Rizab ' + (n.rizab > 0 ? '−' : '+') + 'RM ' + Math.abs(n.rizab).toFixed(1) + ' bilion · ' + selepas(k, n.rizab)) + '</p>' +
      '<button type="button" class="btn btn--primary btn--block" data-ppm="lulus">✅ Luluskan draf Bajet (' + B.ap + ' AP)</button>';
    return h + '<p class="note">Kementerian rakyat (Pendidikan, Kesihatan, Luar Bandar) melaras Populariti; kementerian lain melaras Tadbir Urus.</p>';
  }
  /** v17.19 (baris 393): baki rizab di atas setiap keputusan yang menggunakannya. */
  function bilion(n) { return 'RM ' + (Math.round(n * 10) / 10).toFixed(1) + ' bilion'; }
  function rizab(k) { var z = k.rizab; return z ? '<div class="kv ppm-rizab"><span>🏦 <span>Rizab kerajaan</span></span><b' + (z.krisis ? ' class="neg"' : '') + '>' + (z.krisis ? '⚠️ ' : '') + '<span>' + bilion(z.kini) + '</span> · <span>' + (z.arah < 0 ? '−' : '+') + Math.abs(z.arah).toFixed(1) + ' sebulan</span></b></div>' : ''; }
  function selepas(k, n) { return k.rizab ? '<span>baki ' + bilion(k.rizab.kini - n) + '</span>' : ''; }
  /** Dipanggil oleh pm-ui.js kad(): ringkas = meter, blok, tuntutan; kuasa = kuasa eksekutif, krisis. */
  function bungkus(p, ringkas, kuasa) {
    try {
      var k = PP.keadaan(p); if (!k.aktif) { return ringkas + kuasa; }
      var bil = { istana: (k.istana.titah ? 1 : 0) + (k.istana.lantik ? 1 : 0), negeri: k.negeri.tuntutan ? 1 : 0, bajet: k.bajet.buka && !k.bajet.lulus && !k.bajet.mof ? 1 : 0, krisis: W.NusaKrisisNegaraUI ? W.NusaKrisisNegaraUI.bil(p) : 0, goyah: W.NusaMPGoyahUI ? W.NusaMPGoyahUI.bil(p) : 0, dunia: W.MyPolitikLegasiPM ? W.MyPolitikLegasiPM.menunggu(p) : 0 };   // v16.44
      var LBL = { ringkasan: '📊 Ringkasan', istana: '👑 Istana', negeri: '🗺️ Negeri', menteri: '👥 Menteri', goyah: '⚠️ MP goyah', bajet: '💰 Bajet', dunia: '🌏 Dunia', projek: '🏗️ Projek', legasi: '🏅 Legasi', krisis: '🚨 Krisis', kuasa: '⚡ Kuasa' };
      var h = '<div class="tn-seg ppm-seg" role="tablist" aria-label="Pejabat PM">' + Object.keys(LBL).map(function (id) {
        return '<button type="button" role="tab" class="tn-seg__b' + (id === tab ? ' is-on' : '') + '" aria-selected="' + (id === tab) + '" data-ppm="tab" data-id="' + id + '">' + LBL[id] + (bil[id] ? '<i>' + bil[id] + '</i>' : '') + '</button>';
      }).join('') + '</div><div class="ppm-isi">' + (/^(ringkasan|negeri|bajet|kuasa|projek)$/.test(tab) ? rizab(k) : '');
      h += tab === 'istana' ? istana(k) : tab === 'negeri' ? negeri(k) : tab === 'menteri' ? menteri(k) : tab === 'goyah' && W.NusaMPGoyahUI ? W.NusaMPGoyahUI.panel(p) : tab === 'bajet' ? bajet(k) : /^(dunia|projek|legasi)$/.test(tab) && W.NusaLegasiPM_UI ? W.NusaLegasiPM_UI[tab](p) : tab === 'krisis' && W.NusaKrisisNegaraUI ? W.NusaKrisisNegaraUI.pejabat(p) : tab === 'kuasa' ? kuasa : ringkas;
      return h + '</div>';
    } catch (e) { return ringkas + kuasa; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-ppm]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-ppm'), id = b.getAttribute('data-id'), r = null;
    if (a === 'tab') { tab = id; pilih = null; }
    else if (a === 'mod') { var x = id.split('|'); pilih = pilih && pilih.mod === x[0] && pilih.port === x[1] ? null : { mod: x[0], port: x[1] }; }
    else if (a === 'titah') { r = PP.jawabTitah(id); } else if (a === 'lantik') { r = PP.nasihatLantik(id); } else if (a === 'hadap') { r = PP.menghadap(); } else if (a === 'istiadat') { r = PP.istiadat(); }
    else if (a === 'negeri') { r = PP.jawabNegeri(id); } else if (a === 'peruntukan') { r = PP.peruntukan(id); } else if (a === 'mkn') { r = PP.mkn(); }
    else if (a === 'arahan') { r = pilih ? PP.arahan(pilih.port, id) : null; pilih = null; } else if (a === 'tegur') { r = PP.teguran(id); }
    else if (a === 'ganti') { r = pilih ? PP.ganti(pilih.port, id) : null; pilih = null; } else if (a === 'mesy') { r = PP.mesyJemaah(); }
    else if (a === 'tema') { r = PP.pilihTema(id); } else if (a === 'laras') { var y = id.split('|'); r = PP.larasBajet(y[0], Number(y[1])); } else if (a === 'lulus') { r = PP.luluskanBajet(); }
    if (r && !r.senyap && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (UI().render) { UI().render(); }
    if (W.NusaBabak3D && r && r.ok && (a === 'hadap' || a === 'mesy')) { W.NusaBabak3D.setahun(a === 'hadap' ? 'istana' : 'jemaah'); }   // v17.36
  });
  W.MyPolitikPejabatPMUI = { bungkus: bungkus, tab: function (t) { if (t) { tab = t; } return tab; } };
})(window);
/* js/tpm.js */
;/* ==========================================================================
   Nusa Politik — js/tpm.js   (v14.37, maklum balas baris 60, mockup dipersetujui)
   Pejabat Timbalan Perdana Menteri (Fasa 3):
     - Portfolio rangkap: TPM memilih satu portfolio Menteri Penuh (kecuali Kewangan) atau kekal tanpa portfolio. k.rangkap = { id, nama } | { id: 'tiada' }.
       Portfolio berpejabat (KDN, MINDEF, KKDW, KLN, KPM, KKM, Ekonomi, KPKT) membuka tab pejabat kementerian itu (kabinet.pegangPortfolio).
       Rangkap: elaun tambahan RM 2,000 dan Stress +2 sebulan. Tanpa portfolio: had tugas TPM +1 sebulan. Tukar sekali setahun.
     - Meter Kepercayaan PM dan Pengaruh pewaris; Jawatankuasa Kabinet (pilih satu setahun); tugas bulanan; acara Pemangku PM; dilema kesetiaan.
   State p.tpm = { kunci, percaya, pengaruh, jk:{id,tahun}, tugas:{id: idx}, bilTugas:{idx, n}, pemangku:{id,bulan}|null, dilema:{bulan}|null }
   ANDAIAN: semua nilai ialah anggaran permainan. Pemain TPM tiada state Pejabat PM, jadi kesan acara dipetakan kepada Tadbir Urus / Populariti / Hubungan Gabungan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikTPM = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = {
    PERCAYA_AWAL: 60, PENGARUH_AWAL: 35, PERCAYA_SASARAN: 55, PENGARUH_LUNTUR: 1, GUGUR: 30, GUGUR_PELUANG: 0.25, PEWARIS: 60,
    RANGKAP: { elaun: 2000, stress: 2 }, MOF: { percaya: 65, pengaruh: 5, susut: -1 },   // v17.32 (baris 437)
    HAD_TUGAS: 2, HAD_TANPA: 3,
    PEJABAT: [[/^Menteri Kewangan$/, 'Pejabat MOF'], [/^Menteri Dalam Negeri$/, 'Pejabat KDN'], [/^Menteri Pertahanan$/, 'Pejabat MINDEF'], [/^Menteri Kemajuan Desa dan Wilayah$/, 'Pejabat KKDW'], [/^Menteri Luar Negeri$/, 'Wisma Putra'],
      [/^Menteri Pendidikan$/, 'Pejabat KPM'], [/^Menteri Kesihatan$/, 'Pejabat KKM'], [/^Menteri Ekonomi$/, 'Pejabat Ekonomi'], [/^Menteri Perumahan dan Kerajaan Tempatan$/, 'Pejabat KPKT'], [/^Menteri Belia dan Sukan$/, 'Pejabat KBS']],
    JK: [{ id: 'kos', ikon: '🛒', nama: 'Jawatankuasa Kabinet Kos Sara Hidup', kesan: { pop: 1 } }, { id: 'bencana', ikon: '🌊', nama: 'Jawatankuasa Kabinet Pengurusan Bencana', kesan: { rating: 1 } },
      { id: 'miskin', ikon: '🏘️', nama: 'Jawatankuasa Kabinet Pembasmian Kemiskinan', kesan: { akar: 2 } }],
    TUGAS: {
      jk: { ikon: '🏛️', nama: 'Pengerusikan Jawatankuasa Kabinet', ap: 2, ip: 15, rating: 2 },
      selaras: { ikon: '🤝', nama: 'Selaras rakan gabungan', ap: 2, hubungan: 3, percaya: 2 },
      wakil: { ikon: '✈️', nama: 'Wakil PM ke luar negara / negeri', ap: 3, myr: 3000, reputasi: 2, pengaruh: 3 },
      jelajah: { ikon: '🎤', nama: 'Jelajah akar umbi parti', ap: 2, pengaruh: 5, percaya: -3, akar: 2 }
    },
    PEMANGKU_PELUANG: 0.1, DILEMA_PELUANG: 0.08, DILEMA_MIN: 40, ABAI_PEMANGKU: -5,
    PEMANGKU: [
      { id: 'banjir', ikon: '🌊', nama: 'Banjir besar di pantai timur', pilihan: [
        { id: 'isytihar', label: 'Isytihar bencana dan gerakkan jentera', kesan: { rating: 3, myr: -2000, percaya: 4 } },
        { id: 'tunggu', label: 'Tunggu PM pulang', kesan: { pop: -3 } }] },
      { id: 'rakan', ikon: '🗳️', nama: 'Rakan gabungan mengugut tarik sokongan', pilihan: [
        { id: 'runding', label: 'Runding sendiri', peluang: 0.55, jaya: { hubungan: 6, pengaruh: 2 }, gagal: { hubungan: -5 } },
        { id: 'rujuk', label: 'Rujuk kepada PM', kesan: { percaya: 2 } }] },
      { id: 'mogok', ikon: '📢', nama: 'Himpunan besar membantah kenaikan harga', pilihan: [
        { id: 'temui', label: 'Temui wakil penunjuk perasaan', kesan: { pop: 2, percaya: -2, pengaruh: 2 } },
        { id: 'tegas', label: 'Arahkan polis kawal ketat', kesan: { pop: -2, percaya: 2 } }] }
    ],
    DILEMA: [{ id: 'setia', label: 'Setia kepada PM', kesan: { percaya: 8, pengaruh: -5 } }, { id: 'diam', label: 'Diam', kesan: { pengaruh: 4, percaya: -6 } },
      { id: 'sertai', label: 'Sertai desakan', kesan: { percaya: -25, pengaruh: 10, perwakilan: 5 } }]
  };

  function kab(p) { var K = KB(); return K ? K.getKabinet(p) : (p.kabinet || {}); }
  function adalahTPM(p) { var k = p ? kab(p) : null; return !!(k && k.hasGovernmentRole && k.roleLevel === 'TIMBALAN_PM'); }
  function kunci(p) { var sj = (kab(p).sejarah || []).filter(function (x) { return x && x.hasil === 'dilantik'; }), x = sj[sj.length - 1]; return x ? x.tahun + '-' + x.bulan : ''; }
  function getTPM(p) {
    var t = p && p.tpm && typeof p.tpm === 'object' ? salin(p.tpm) : {}, kc = kunci(p);
    if (t.kunci !== kc) { t = { kunci: kc, percaya: CONFIG.PERCAYA_AWAL, pengaruh: CONFIG.PENGARUH_AWAL, jk: null, tugas: {}, bilTugas: { idx: 0, n: 0 }, pemangku: null, dilema: null, rangkapTahun: 0 }; }
    t.tugas = t.tugas || {}; t.bilTugas = t.bilTugas || { idx: 0, n: 0 };
    return t;
  }
  function simpan(t, kesan, log, patch) { return S().applyEffects(kesan || {}, { kiraTindakan: !!log, patch: Object.assign({ tpm: t }, patch || {}), log: log }); }
  function ap(p, n) { return (Number(p.ap) || 0) >= n ? '' : 'AP tidak mencukupi (perlu ' + n + ').'; }
  function lapor(p) { return adalahTPM(p) ? '' : 'Hanya Timbalan Perdana Menteri.'; }
  function kesanKB(d) { var K = KB(); if (K && K.laras && (d.pop || d.rating)) { K.laras({ pop: d.pop || 0, rating: d.rating || 0 }); } }
  function hubungan(p, patch, n) { var P = PRU(); if (!P || !P.getPRU || !n) { return; } var pr = salin(P.getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + n, 0, 100); patch.pru = pr; }
  /** Guna kesan meter (percaya, pengaruh) dan kesan pemain; pulang { kesan, patch, kb }. */
  function guna(p, t, x) {
    var kesan = {}, patch = {}, kb = { pop: x.pop || 0, rating: x.rating || 0 };
    if (x.percaya) { t.percaya = clamp(t.percaya + x.percaya, 0, 100); }
    if (x.pengaruh) { t.pengaruh = clamp(t.pengaruh + x.pengaruh, 0, 100); }
    if (x.myr) { kesan.myr = x.myr; } if (x.reputasi) { kesan.reputasi = x.reputasi; } if (x.ip) { kesan.ip = x.ip; }
    if (x.akar || x.perwakilan) { kesan.kesetiaan = {}; if (x.akar) { kesan.kesetiaan.akarUmbi = x.akar; } if (x.perwakilan) { kesan.kesetiaan.perwakilan = x.perwakilan; } }
    hubungan(p, patch, x.hubungan || 0);
    return { kesan: kesan, patch: patch, kb: kb };
  }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  var LABEL = { percaya: 'Kepercayaan PM', pengaruh: 'Pengaruh pewaris', pop: 'Populariti', rating: 'Tadbir Urus', reputasi: 'Reputasi', hubungan: 'Hubungan Gabungan', akar: 'Sokongan Akar Umbi', perwakilan: 'Sokongan Perwakilan', ip: 'IP' };
  function teksKesan(x) { return Object.keys(x).filter(function (k) { return LABEL[k] && x[k]; }).map(function (k) { return LABEL[k] + ' ' + tanda(x[k]); }).concat(x.myr ? ['RM ' + Math.abs(x.myr).toLocaleString('en') + (x.myr < 0 ? ' dibelanjakan' : '')] : []).join(', '); }

  /* ---------- Portfolio rangkap ---------- */
  function pejabatUntuk(nama) { var x = CONFIG.PEJABAT.filter(function (z) { return z[0].test(nama); })[0]; return x ? x[1] : ''; }
  function senaraiRangkap(p) {
    var K = KB(), L = K && K.PORTFOLIO ? (K.PORTFOLIO.PARLIMEN || []) : [];
    return L.filter(function (d) { return d.tahap === 'MENTERI_PENUH'; }).map(function (d) { return { id: d.id, nama: d.nama, pejabat: pejabatUntuk(d.nama), kunci: /^Menteri Kewangan$/.test(d.nama) && getTPM(p).percaya < CONFIG.MOF.percaya ? 'perlu Kepercayaan PM ' + CONFIG.MOF.percaya : '' }; })
      .sort(function (a, b) { return (b.pejabat ? 1 : 0) - (a.pejabat ? 1 : 0) || a.nama.localeCompare(b.nama); });
  }
  function bolehRangkap(p) {
    if (!adalahTPM(p)) { return 'Hanya Timbalan Perdana Menteri.'; }
    var k = kab(p), t = getTPM(p);
    if (k.rangkap && t.rangkapTahun === p.tahun) { return 'Portfolio rangkap boleh ditukar sekali setahun.'; }
    return '';
  }
  function pilihRangkap(id) {
    var p = S().loadPlayer(), e = bolehRangkap(p); if (e) { return { ok: false, ralat: e }; }
    var k = salin(kab(p)), t = getTPM(p), d = id === 'tiada' ? { id: 'tiada', nama: '' } : senaraiRangkap(p).filter(function (x) { return x.id === id; })[0];
    if (!d) { return { ok: false, ralat: 'Portfolio tidak sah.' }; } if (d.kunci) { return { ok: false, ralat: 'Menteri Kewangan: ' + d.kunci + '.' }; } if (/^Menteri Kewangan$/.test(d.nama)) { t.pengaruh = clamp(t.pengaruh + CONFIG.MOF.pengaruh, 0, 100); }
    k.rangkap = { id: d.id, nama: d.nama }; t.rangkapTahun = p.tahun;
    var r = simpan(t, {}, { tindakan: 'tpm_rangkap', nama: d.nama ? 'TPM merangkap ' + d.nama : 'TPM tanpa portfolio', peringkat: 'ahli' }, { kabinet: k });
    return r.ok ? { ok: true, mesej: d.nama ? 'Anda kini Timbalan Perdana Menteri merangkap ' + d.nama + '.' + (d.pejabat ? ' Tab ' + d.pejabat + ' dibuka.' : '') : 'Anda kekal Timbalan Perdana Menteri tanpa portfolio: had tugas TPM +1 sebulan.' } : r;
  }
  function rangkap(p) { var k = kab(p); return k.rangkap || null; }

  /* ---------- Tugas ---------- */
  function hadTugas(p) { var r = rangkap(p); return r && r.id === 'tiada' ? CONFIG.HAD_TANPA : CONFIG.HAD_TUGAS; }
  function bilTugas(p, t) { return t.bilTugas.idx === idx(p) ? t.bilTugas.n : 0; }
  function sebabTugas(p, t, id) {
    var T = CONFIG.TUGAS[id]; if (!T) { return 'Tugas tidak sah.'; }
    if (id === 'jk' && !(t.jk && t.jk.tahun === p.tahun)) { return 'Pilih Jawatankuasa Kabinet tahun ini dahulu.'; }
    if (t.tugas[id] === idx(p)) { return 'Tugas ini sekali sebulan.'; }
    if (bilTugas(p, t) >= hadTugas(p)) { return 'Had ' + hadTugas(p) + ' tugas TPM sebulan.'; }
    if (T.myr && (Number(p.myr) || 0) < T.myr) { return 'Dana tidak mencukupi.'; }
    return ap(p, T.ap);
  }
  function pilihJK(id) {
    var p = S().loadPlayer(), e = lapor(p), t = getTPM(p), j = CONFIG.JK.filter(function (x) { return x.id === id; })[0]; if (e) { return { ok: false, ralat: e }; }
    if (!j) { return { ok: false, ralat: 'Jawatankuasa tidak sah.' }; } if (t.jk && t.jk.tahun === p.tahun) { return { ok: false, ralat: 'Jawatankuasa Kabinet dipilih sekali setahun.' }; }
    t.jk = { id: id, tahun: p.tahun }; var r = simpan(t, {}, { tindakan: 'tpm_jk', nama: j.nama, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Anda mempengerusikan ' + j.nama + ' tahun ini.' } : r;
  }
  function tugas(id) {
    var p = S().loadPlayer(), e = lapor(p), t = getTPM(p); if (e) { return { ok: false, ralat: e }; }
    var sb = sebabTugas(p, t, id); if (sb) { return { ok: false, ralat: sb }; }
    var T = CONFIG.TUGAS[id], x = { ip: T.ip, rating: T.rating, hubungan: T.hubungan, percaya: T.percaya, reputasi: T.reputasi, pengaruh: T.pengaruh, akar: T.akar, myr: T.myr ? -T.myr : 0 };
    if (id === 'jk') { var j = CONFIG.JK.filter(function (z) { return z.id === t.jk.id; })[0]; Object.keys(j.kesan).forEach(function (k) { x[k] = (x[k] || 0) + j.kesan[k]; }); }
    t.tugas[id] = idx(p); t.bilTugas = { idx: idx(p), n: bilTugas(p, t) + 1 };
    var g = guna(p, t, x); g.kesan.ap = -T.ap;
    var r = simpan(t, g.kesan, { tindakan: 'tpm_tugas', nama: T.nama, peringkat: 'ahli' }, g.patch); if (r.ok) { kesanKB(g.kb); }
    var n = r.ok && r.perubahan ? r.perubahan.ip : 0; if (n > 0) { x.ip = n; }
    return r.ok ? { ok: true, mesej: T.nama + ': ' + teksKesan(x) + '.' } : r;
  }

  /* ---------- Acara ---------- */
  function jawabPemangku(pil, o) {
    var p = S().loadPlayer(), e = lapor(p), t = getTPM(p); if (e) { return { ok: false, ralat: e }; }
    var a = t.pemangku && CONFIG.PEMANGKU.filter(function (z) { return z.id === t.pemangku.id; })[0], c = a && a.pilihan.filter(function (z) { return z.id === pil; })[0];
    if (!c) { return { ok: false, ralat: 'Tiada keputusan menunggu.' }; }
    var x = c.kesan, jaya = true; if (c.peluang !== undefined) { jaya = rng(o)() < c.peluang; x = jaya ? c.jaya : c.gagal; }
    if (x.myr && (Number(p.myr) || 0) < -x.myr) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
    t.pemangku = null; var g = guna(p, t, x), r = simpan(t, g.kesan, { tindakan: 'tpm_pemangku', nama: 'Pemangku PM: ' + a.nama, peringkat: 'ahli' }, g.patch); if (r.ok) { kesanKB(g.kb); }
    return r.ok ? { ok: true, mesej: c.label + (c.peluang !== undefined ? (jaya ? ' berjaya' : ' gagal') : '') + ': ' + teksKesan(x) + '.' } : r;
  }
  function jawabDilema(pil) {
    var p = S().loadPlayer(), e = lapor(p), t = getTPM(p); if (e) { return { ok: false, ralat: e }; }
    var c = t.dilema && CONFIG.DILEMA.filter(function (z) { return z.id === pil; })[0]; if (!c) { return { ok: false, ralat: 'Tiada keputusan menunggu.' }; }
    t.dilema = null; var g = guna(p, t, c.kesan), r = simpan(t, g.kesan, { tindakan: 'tpm_dilema', nama: 'Dilema kesetiaan: ' + c.label, peringkat: 'ahli' }, g.patch);
    return r.ok ? { ok: true, mesej: c.label + ': ' + teksKesan(c.kesan) + '.' + (pil === 'sertai' ? ' Hubungan dengan PM kini dingin; puak anda bersedia mencabar dalam pemilihan parti.' : '') } : r;
  }

  /* ---------- Bulanan (calendar.js) ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !adalahTPM(p)) { return { peristiwa: ev }; }
    var t = getTPM(p), r = rng(o), C = CONFIG, kesan = {}, patch = {}, ini = idx(p), rk = rangkap(p);
    if (rk && rk.nama) { kesan.myr = C.RANGKAP.elaun; patch.stress = clamp((Number(p.stress) || 0) + C.RANGKAP.stress, 0, 100); }
    t.percaya = clamp(t.percaya + (t.percaya < C.PERCAYA_SASARAN ? 1 : t.percaya > C.PERCAYA_SASARAN + 10 ? -1 : 0), 0, 100);
    if (rk && rk.nama === 'Menteri Kewangan') { t.percaya = clamp(t.percaya + C.MOF.susut, 0, 100); }
    if (t.pengaruh > C.PENGARUH_AWAL - 5) { t.pengaruh = clamp(t.pengaruh - C.PENGARUH_LUNTUR, 0, 100); }
    if (t.pengaruh >= C.PEWARIS) { kesan.kesetiaan = { perwakilan: 1 }; }
    if (t.pemangku && ini - t.pemangku.bulan >= 1) { t.percaya = clamp(t.percaya + C.ABAI_PEMANGKU, 0, 100); t.pemangku = null; ev.push({ jenis: 'kabinet', mesej: 'PM pulang dan mendapati keputusan tertangguh: Kepercayaan PM ' + C.ABAI_PEMANGKU + '.' }); }
    else if (!t.pemangku && r() < C.PEMANGKU_PELUANG) { var a = C.PEMANGKU[Math.floor(r() * C.PEMANGKU.length)]; t.pemangku = { id: a.id, bulan: ini }; ev.push({ jenis: 'kabinet', mesej: 'PM ke luar negara: anda Pemangku Perdana Menteri. ' + a.nama + ' (Pejabat TPM).' }); }
    if (t.dilema && ini - t.dilema.bulan >= 2) { t.dilema = null; t.pengaruh = clamp(t.pengaruh + 4, 0, 100); t.percaya = clamp(t.percaya - 6, 0, 100); }
    else if (!t.dilema && t.pengaruh >= C.DILEMA_MIN && r() < C.DILEMA_PELUANG) { t.dilema = { bulan: ini }; ev.push({ jenis: 'kabinet', mesej: 'Puak anda mendesak anda mencabar Perdana Menteri. Pilih pendirian di Pejabat TPM.' }); }
    var gugur = t.percaya < C.GUGUR && r() < C.GUGUR_PELUANG;
    if (gugur) {
      var k = salin(kab(p)), jadi = rk && rk.nama && pejabatUntuk(rk.nama) !== '' ? rk.nama : (rk && rk.nama ? rk.nama : '');
      if (jadi) { k.roleLevel = 'MENTERI_PENUH'; k.portfolioName = jadi; k.portfolioId = rk.id; } else { k.hasGovernmentRole = false; k.roleLevel = 'NONE'; k.portfolioName = ''; k.portfolioId = ''; }
      k.rangkap = null; k.sejarah = (k.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, nama: 'Timbalan Perdana Menteri', hasil: 'digugurkan' }]).slice(-10); patch.kabinet = k;
      ev.push({ jenis: 'kabinet', mesej: 'Rombakan kabinet: PM menggugurkan anda sebagai Timbalan Perdana Menteri' + (jadi ? '. Anda kekal ' + jadi + '.' : '.') });
    }
    Sv.applyEffects(kesan, { kiraTindakan: false, patch: Object.assign({ tpm: t }, patch) });
    return { peristiwa: ev };
  }

  function keadaan(p) {
    var t = getTPM(p), rk = rangkap(p), jk = t.jk && t.jk.tahun === p.tahun ? CONFIG.JK.filter(function (x) { return x.id === t.jk.id; })[0] : null;
    return { aktif: adalahTPM(p), percaya: t.percaya, pengaruh: t.pengaruh, rangkap: rk, rangkapPejabat: rk && rk.nama ? pejabatUntuk(rk.nama) : '', rangkapSebab: bolehRangkap(p), senaraiRangkap: senaraiRangkap(p),
      jk: jk, bil: bilTugas(p, t), had: hadTugas(p),
      tugas: Object.keys(CONFIG.TUGAS).map(function (id) { var T = CONFIG.TUGAS[id], sb = sebabTugas(p, t, id); return { id: id, ikon: T.ikon, nama: T.nama, ap: T.ap, myr: T.myr || 0, boleh: !sb, sebab: sb }; }),
      pemangku: t.pemangku ? CONFIG.PEMANGKU.filter(function (z) { return z.id === t.pemangku.id; })[0] : null, dilema: !!t.dilema };
  }

  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, adalahTPM: adalahTPM, getTPM: getTPM, keadaan: keadaan, senaraiRangkap: senaraiRangkap, pilihRangkap: pilihRangkap,
    pilihJK: pilihJK, tugas: tugas, jawabPemangku: jawabPemangku, jawabDilema: jawabDilema, prosesBulan: prosesBulan, teksKesan: teksKesan };
});
/* js/tpm-ui.js */
;/* ==========================================================================
   Nusa Politik — js/tpm-ui.js   (v14.37)
   Tab "🤝 Pejabat TPM" (js/pru-ui.js, kad kerajaan): sub-tab Ringkasan (meter, portfolio rangkap, acara) dan Tugas (Jawatankuasa Kabinet, tugas bulanan).
   ========================================================================== */
(function (W) {
  'use strict';
  var T = W.MyPolitikTPM; if (!T) { return; }
  var tab = 'ringkasan';
  var esc = W.NusaAsas.esc;
  function UI() { return W.NusaUI || {}; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function bh(s) { return String(s).split(' · ').map(function (x) { return '<span>' + x + '</span>'; }).join(' · '); }
  function btn(a, id, teks, boleh, tajuk) { return '<button type="button" class="btn btn--sm" data-tpm="' + a + '"' + (id != null ? ' data-id="' + esc(id) + '"' : '') + (boleh === false ? ' disabled' + (tajuk ? ' title="' + esc(tajuk) + '"' : '') : '') + '>' + teks + '</button>'; }
  function baris(tajuk, isi, butang) { return '<div class="kdn-ag"><div><b>' + tajuk + '</b><p>' + bh(isi) + '</p></div>' + butang + '</div>'; }
  function meter(label, v, nota) { return '<div class="kdn-m' + (v < 30 ? ' bahaya' : '') + '"><span>' + label + '</span><b>' + v + '</b><s><i style="width:' + v + '%"></i></s>' + (nota ? '<span>' + nota + '</span>' : '') + '</div>'; }
  function kesan(x) { var L = { percaya: 'Kepercayaan PM', pengaruh: 'Pengaruh pewaris', pop: 'Populariti', rating: 'Tadbir Urus', hubungan: 'Hubungan Gabungan', perwakilan: 'Sokongan Perwakilan' }, o = [];
    Object.keys(x || {}).forEach(function (k) { if (L[k] && x[k]) { o.push(L[k] + ' ' + tanda(x[k])); } }); if (x && x.myr) { o.push('RM ' + Math.abs(x.myr).toLocaleString('en')); } return o.join(' · '); }

  function ringkasan(k) {
    var C = T.CONFIG, h = '<div class="mof-stat">' + meter('Kepercayaan PM', k.percaya, k.percaya < C.GUGUR ? 'Risiko digugurkan dalam rombakan' : '') + meter('Pengaruh pewaris', k.pengaruh, k.pengaruh >= C.PEWARIS ? 'Sokongan Perwakilan +1 sebulan' : '') + '</div>';
    if (k.pemangku) {
      var a = k.pemangku; h += '<div class="banner banner--warn"><strong>👑 <span>Pemangku Perdana Menteri</span> · <span>' + esc(a.nama) + '</span></strong>PM di luar negara. Buat keputusan bulan ini.</div>' + a.pilihan.map(function (c) {
        return baris('✅ ' + esc(c.label), c.peluang !== undefined ? Math.round(c.peluang * 100) + '% berjaya: ' + kesan(c.jaya) + ' · gagal: ' + kesan(c.gagal) : kesan(c.kesan), btn('pemangku', c.id, 'Pilih'));
      }).join('');
    }
    if (k.dilema) {
      h += '<div class="banner banner--warn"><strong>🔥 Puak anda desak cabar PM</strong>Pilih pendirian anda.</div>' + C.DILEMA.map(function (c) { return baris(esc(c.label), kesan(c.kesan), btn('dilema', c.id, 'Pilih')); }).join('') +
        '<p class="note">"Sertai desakan" tidak mencetuskan undi tidak percaya secara automatik.</p>';
    }
    h += '<h3 class="mof-h">💼 Portfolio rangkap</h3>';
    var kini = k.rangkap ? '<p class="note">' + (k.rangkap.nama ? '<b>' + esc(k.rangkap.nama) + '</b>' + (k.rangkapPejabat ? ' · 🗂️ <span>' + esc(k.rangkapPejabat) + '</span>' : ' · <span>elaun sahaja, tiada tab pejabat</span>') + ' · ' + bh('elaun tambahan RM ' + C.RANGKAP.elaun.toLocaleString('en') + ' · Stress +' + C.RANGKAP.stress + ' sebulan') : '<span>Tanpa portfolio: had tugas TPM ' + C.HAD_TANPA + ' sebulan.</span>') + '</p>' : '';
    if (k.rangkap && k.rangkapSebab) { return h + kini + '<p class="note">' + esc(k.rangkapSebab) + '</p>'; }
    h += kini;
    h += '<p class="note">Pilih satu portfolio untuk dirangkap (elaun tambahan RM ' + C.RANGKAP.elaun.toLocaleString('en') + ', Stress +' + C.RANGKAP.stress + ' sebulan), atau kekal tanpa portfolio (had tugas TPM ' + C.HAD_TANPA + ' sebulan). Menteri Kewangan perlu Kepercayaan PM 65: Pengaruh pewaris +5, Kepercayaan PM −1 sebulan.</p>' +
      '<div class="ppm-isi"><select data-tpm-sel class="tpm-sel"><option value="tiada">⭕ Tanpa portfolio</option>' + k.senaraiRangkap.map(function (d) { return '<option value="' + esc(d.id) + '"' + (d.kunci ? ' disabled' : '') + '>' + esc(d.nama) + ' · ' + esc(d.kunci ? '🔒 ' + d.kunci : d.pejabat || 'elaun sahaja, tiada tab pejabat') + '</option>'; }).join('') + '</select> ' + btn('rangkap', null, 'Sahkan') + '</div>';
    return h;
  }
  function tugas(k) {
    var C = T.CONFIG, h = '<p class="note"><span>Tugas bulan ini</span> <b>' + k.bil + ' / ' + k.had + '</b> · <span>Setiap tugas sekali sebulan.</span></p>';
    h += '<h3 class="mof-h">🏛️ Jawatankuasa Kabinet</h3>';
    if (k.jk) { h += '<p class="note">' + k.jk.ikon + ' <b>' + esc(k.jk.nama) + '</b> · <span>tahun ini</span></p>'; }
    else { h += '<p class="note">Pilih satu jawatankuasa untuk dipengerusikan tahun ini.</p><div class="md-sel">' + C.JK.map(function (j) { return btn('jk', j.id, j.ikon + ' ' + esc(j.nama)); }).join('') + '</div>'; }
    h += '<h3 class="mof-h">📋 Tugas TPM</h3>' + k.tugas.map(function (t) {
      var D = C.TUGAS[t.id], x = { ip: D.ip, rating: D.rating, hubungan: D.hubungan, percaya: D.percaya, pengaruh: D.pengaruh, reputasi: D.reputasi, akar: D.akar };
      var l = [t.ap + ' AP'].concat(t.myr ? ['RM ' + t.myr.toLocaleString('en')] : []).concat(Object.keys(x).filter(function (z) { return x[z]; }).map(function (z) { return { ip: 'IP', rating: 'Tadbir Urus', hubungan: 'Hubungan Gabungan', percaya: 'Kepercayaan PM', pengaruh: 'Pengaruh pewaris', reputasi: 'Reputasi', akar: 'Sokongan Akar Umbi' }[z] + ' ' + tanda(x[z]); }));
      return baris(t.ikon + ' ' + esc(t.nama), l.join(' · '), btn('tugas', t.id, 'Laksana', t.boleh, t.sebab));
    }).join('');
    return h + '<p class="note">Kepercayaan PM bawah ' + C.GUGUR + ': risiko digugurkan dalam rombakan. Pengaruh pewaris tinggi membina kekuatan untuk bertanding jawatan tertinggi parti.</p>';
  }
  function kad(p) {
    try {
      var k = T.keadaan(p); if (!k.aktif) { return ''; }
      var bil = { ringkasan: (k.pemangku ? 1 : 0) + (k.dilema ? 1 : 0) + (k.rangkap ? 0 : 1) }, LBL = { ringkasan: '📊 Ringkasan', tugas: '📋 Tugas' };
      return '<div class="tn-seg" role="tablist" aria-label="Pejabat TPM">' + Object.keys(LBL).map(function (id) {
        return '<button type="button" role="tab" class="tn-seg__b' + (id === tab ? ' is-on' : '') + '" aria-selected="' + (id === tab) + '" data-tpm="tab" data-id="' + id + '">' + LBL[id] + (bil[id] ? '<i>' + bil[id] + '</i>' : '') + '</button>';
      }).join('') + '</div><div class="tpm-isi">' + (tab === 'tugas' ? tugas(k) : ringkasan(k)) + '</div>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-tpm]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-tpm'), id = b.getAttribute('data-id'), r = null;
    if (a === 'tab') { tab = id; }
    else if (a === 'rangkap') { var s = W.document.querySelector('[data-tpm-sel]'); r = T.pilihRangkap(s ? s.value : 'tiada'); }
    else if (a === 'jk') { r = T.pilihJK(id); } else if (a === 'tugas') { r = T.tugas(id); }
    else if (a === 'pemangku') { r = T.jawabPemangku(id); } else if (a === 'dilema') { r = T.jawabDilema(id); }
    if (r && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (UI().render) { UI().render(); }
  });
  W.MyPolitikTPMUI = { kad: kad, tab: function (t) { if (t) { tab = t; } return tab; } };
})(window);
/* js/pembangkang.js */
;/* ==========================================================================
   Nusa Politik — js/pembangkang.js   (v13.50)
   Ketua Pembangkang dan MP pembangkang (maklum balas Threads no. 1, mockup dipersetujui).
     - Ketua Pembangkang: Presiden parti, Ahli Parlimen, parti di pihak pembangkang dan blok pembangkang terbesar
       (blok anda >= blok pembangkang lain; ANDAIAN: kerajaan = blok PH/PN yang lebih besar + kerusi lain jika cukup majoriti,
       jika tidak PH + PN bergabung dan tiada blok pembangkang lain).
       Elaun RM 6,000 + 20 IP sebulan (setaraf Menteri Penuh).
     - Naratif Pembangkang (0-100, mula 50): naik melalui tindakan Dewan, susut 1 sebulan ke arah 50.
       PRU seterusnya: +1 kerusi Parlimen parti bagi setiap 5 mata melebihi 50 (js/pru.js janaNasional).
     - Tindakan semua MP pembangkang: Soalan Lisan (1 AP, sekali sebulan), Bahas RUU Kerajaan (bulan sidang Dewan, sekali setiap sesi).
       Ketua Pembangkang sahaja: Bajet Alternatif (bulan Bajet, sekali setahun), Usul Undi Tidak Percaya (sekali setahun),
       Kabinet Bayangan (8 portfolio, calon daripada struktur parti melalui js/jemaah.js kolam(); sekali setiap penggal).
     - Kecekapan Kabinet Bayangan: pengganda kesan Naratif 1 + (Kecekapan - 50) / 100 (1.0 hingga 1.3).
   ANDAIAN: semua angka ialah angka permainan (mockup Threads no. 1). Parti Sarawak (GPS) tidak terlibat.
   State: p.pembangkang = { naratif, kp, penggal, soalanIdx, ruuSesi, bajetTahun, tpTahun, tp, bayangan }.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPembangkang = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function DW() { return modul('MyPolitikDewan', 'dewan.js'); }
  function JM() { return modul('MyPolitikJemaah', 'jemaah.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function SW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }
  function antara(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }

  var CONFIG = {
    ELAUN: { myr: 6000, ip: 20 },
    NARATIF: { asas: 50, susut: 1, kerusiSetiap: 5, tpSetiap: 10 },
    SOALAN: { ap: 1, peluang: 0.45, naratif: 3, naratifGagal: 1, ip: 15 },
    RUU: { sokong: { reputasi: 1, naratif: -2 }, bantah: { naratif: 4 }, pinda: { ap: 2, peluang: 0.4, naratif: 6, ip: 40, naratifGagal: 1 } },
    BAJET: { ap: 2, naratif: 8, reputasi: 2 },
    TP: { ap: 3, myr: 20000, pujukAP: 1, pujukMyr: 5000, pujukMaks: 3, pujuk: [2, 5], ambang: 112, gagal: { reputasi: -4, naratif: -10 }, berjaya: { reputasi: 3, naratif: 10 } },
    BAYANGAN: { ajk: 2, min: 1, maks: 1.3 }
  };

  function dasar() { return { naratif: CONFIG.NARATIF.asas, kp: false, penggal: '', soalanIdx: 0, ruuSesi: 0, bajetTahun: 0, tpTahun: 0, tp: null, bayangan: null }; }
  function getPB(p) { var x = p && p.pembangkang && typeof p.pembangkang === 'object' ? salin(p.pembangkang) : dasar(); var d = dasar(); Object.keys(d).forEach(function (k) { if (x[k] === undefined) { x[k] = d[k]; } }); return x; }
  function simpan(pb, kesan, log) { return S().applyEffects(kesan || {}, { kiraTindakan: !!log, patch: { pembangkang: pb }, log: log || undefined }); }
  function presiden(p) {
    var l = Array.isArray(p && p.jawatanList) ? p.jawatanList : [];
    return /^Presiden$/i.test(String((p && p.jawatan) || '')) || l.some(function (j) { return j && (j.kod === 'presiden' || /^Presiden$/i.test(String(j.jawatan || ''))); });
  }
  function penggalKunci(p) { var k = p && p.kerusiNasional; return k ? k.tahun + '-' + k.bulan : ''; }

  /** Status pembangkang pemain: { mp, kp, kami, lain, kerajaan, majoriti }. */
  function status(p) {
    var o = { mp: false, kp: false, kami: 0, lain: 0, kerajaan: 0, majoriti: 0, presiden: presiden(p) };
    if (!p || p.tamat || SW(p.parti)) { return o; }
    var kbP = modul('MyPolitikKabinet', 'kabinet.js'), kP = kbP && kbP.getKabinet ? kbP.getKabinet(p) : null; if (kP && kP.hasGovernmentRole && /^(TIMBALAN_MENTERI|MENTERI_PENUH|TIMBALAN_PM|PERDANA_MENTERI)$/.test(kP.roleLevel)) { return o; }   // v17.10 (baris 381): ahli kabinet persekutuan bukan pembangkang
    var P = PRU(), D = DW(); if (!P || !D || !P.pegang || !P.pegang(p, 'MP')) { return o; }
    var k = D.kerusi(p); if (!k) { return o; }
    var Bb = modul('MyPolitikBebas', 'bebas.js'), sb = Bb && Bb.statusBebas ? Bb.statusBebas(p).filter(function (x) { return x.jenis === 'MP'; })[0] : null;
    if (sb) {                                                                // v15.18: wakil Bebas: bukan blok parti; mesra kerajaan = tiada kad pembangkang
      if (sb.sikap === 'kerajaan') { return o; }
      var kj = k.kerajaanBN === false ? k.jumlah - k.BN : k.BN - 1;
      o.mp = true; o.bebas = true; o.presiden = false; o.kami = k.jumlah - kj; o.kerajaan = kj; o.majoriti = kj - (k.jumlah - kj); return o;
    }
    if (k.kerajaanBN !== false) { return o; }
    // kerajaan = blok PH/PN terbesar (+ kerusi lain) jika cukup majoriti; jika tidak, PH + PN bergabung (tiada blok pembangkang lain)
    var besar = Math.max(k.PH, k.PN), kecil = Math.min(k.PH, k.PN), sendiri = besar + (k.LAIN || 0) >= k.ambang;
    o.mp = true; o.kami = k.BN; o.lain = sendiri ? kecil : 0; o.kerajaan = k.jumlah - o.kami - o.lain; o.majoriti = o.kerajaan - (k.jumlah - o.kerajaan);
    o.kp = o.presiden && o.kami >= o.lain;
    return o;
  }
  function pengganda(pb) { var b = pb && pb.bayangan; return b && b.umum ? b.pengganda : 1; }
  function naikNaratif(pb, n) { pb.naratif = clamp(Math.round((pb.naratif + (n > 0 ? n * pengganda(pb) : n)) * 10) / 10, 0, 100); return pb.naratif; }
  function sesiRUU(p) { var D = DW(); if (!D) { return null; } var b = parseInt(p.bulan, 10); if (D.CONFIG.SESI.indexOf(b) < 0) { return null; } var kunci = (parseInt(p.tahun, 10) || 0) * 100 + b, R = D.RUU; return { kunci: kunci, ruu: R[(kunci * 7) % R.length] }; }
  function bonusKerusi(p) { var pb = p && p.pembangkang; if (!pb || typeof pb.naratif !== 'number') { return 0; } return pb.naratif > CONFIG.NARATIF.asas ? Math.floor((pb.naratif - CONFIG.NARATIF.asas) / CONFIG.NARATIF.kerusiSetiap) : 0; }

  /** Keadaan untuk UI. */
  function keadaan(p) {
    var st = status(p); if (!st.mp) { return null; }
    var pb = getPB(p), ap = Number(p.ap) || 0, S0 = S(), cukup = function (n) { return !S0.cukupDana || S0.cukupDana(p, n); };
    var sr = sesiRUU(p), D = DW(), bulanBajet = D ? D.CONFIG.BULAN_BAJET : 10;
    function t(boleh, sebab) { return { boleh: !sebab && boleh, sebab: sebab || '' }; }
    return {
      status: st, naratif: pb.naratif, bonusKerusi: bonusKerusi({ pembangkang: pb }), pengganda: pengganda(pb), elaun: st.kp ? CONFIG.ELAUN : null,
      soalan: t(true, pb.soalanIdx === idx(p) ? 'Soalan Lisan sudah dikemukakan bulan ini.' : ap < CONFIG.SOALAN.ap ? 'AP tidak mencukupi.' : ''),
      ruu: sr ? Object.assign({ tajuk: sr.ruu.tajuk, huraian: sr.ruu.huraian }, t(true, pb.ruuSesi === sr.kunci ? 'Anda sudah membahas RUU sesi ini.' : '')) : { boleh: false, sebab: 'RUU kerajaan dibentang pada bulan sidang Dewan (' + (D ? D.CONFIG.SESI.join(', ') : '3, 7, 10') + ').' },
      pindaBoleh: ap >= CONFIG.RUU.pinda.ap,
      bajet: st.kp ? t(true, parseInt(p.bulan, 10) !== bulanBajet ? 'Bajet Alternatif hanya pada bulan ' + bulanBajet + '.' : pb.bajetTahun === p.tahun ? 'Bajet Alternatif tahun ini sudah dibentang.' : ap < CONFIG.BAJET.ap ? 'AP tidak mencukupi.' : '') : null,
      tp: st.kp ? (pb.tp ? { aktif: pb.tp, pujuk: t(true, pb.tp.pujuk >= CONFIG.TP.pujukMaks ? 'Had pujukan dicapai.' : ap < CONFIG.TP.pujukAP ? 'AP tidak mencukupi.' : !cukup(CONFIG.TP.pujukMyr) ? 'Dana tidak mencukupi.' : '') }
        : t(true, PRU() && PRU().bulanMandat(p) < 12 ? 'Tunggu 12 bulan selepas pilihan raya.' : pb.tpTahun === p.tahun ? 'Usul Undi Tidak Percaya hanya sekali setahun.' : ap < CONFIG.TP.ap ? 'AP tidak mencukupi.' : !cukup(CONFIG.TP.myr) ? 'Dana tidak mencukupi.' : '')) : null,
      bayangan: st.kp ? pb.bayangan : null
    };
  }

  function semak(p, kp) { var st = status(p); if (!st.mp) { return { ralat: 'Hanya Ahli Parlimen pembangkang.' }; } if (kp && !st.kp) { return { ralat: 'Hanya Ketua Pembangkang.' }; } return { st: st }; }
  function soalanLisan(o) {
    var p = S().loadPlayer(), c = semak(p, false); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var k = keadaan(p); if (!k.soalan.boleh) { return { ok: false, ralat: k.soalan.sebab }; }
    var pb = getPB(p), r = rng(o), jaya = r() < clamp(CONFIG.SOALAN.peluang + ((Number(p.reputasi) || 50) - 50) / 100 + (pengganda(pb) - 1), 0.1, 0.9);
    pb.soalanIdx = idx(p); naikNaratif(pb, jaya ? CONFIG.SOALAN.naratif : CONFIG.SOALAN.naratifGagal);
    var h = simpan(pb, jaya ? { ap: -CONFIG.SOALAN.ap, ip: CONFIG.SOALAN.ip } : { ap: -CONFIG.SOALAN.ap }, { tindakan: 'pembangkang_soalan', nama: 'Soalan Lisan kepada Menteri', peringkat: 'ahli' });
    if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    return { ok: true, jaya: jaya, mesej: jaya ? 'Soalan Lisan anda menekan Menteri dan menjadi tajuk berita. Naratif Pembangkang ' + pb.naratif + '.' : 'Menteri menjawab dengan baik; soalan anda kurang mendapat perhatian. Naratif Pembangkang ' + pb.naratif + '.' };
  }
  /** pilihan: sokong | bantah | pinda */
  function bahasRUU(pilihan, o) {
    var p = S().loadPlayer(), c = semak(p, false); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var k = keadaan(p); if (!k.ruu.boleh) { return { ok: false, ralat: k.ruu.sebab }; }
    var pb = getPB(p), sr = sesiRUU(p), kes = {}, m = '', C = CONFIG.RUU;
    if (pilihan === 'sokong') { naikNaratif(pb, C.sokong.naratif); kes.reputasi = C.sokong.reputasi; m = 'Anda menyokong ' + sr.ruu.tajuk + ' demi kepentingan rakyat. Reputasi +1.'; }
    else if (pilihan === 'bantah') { naikNaratif(pb, C.bantah.naratif); m = 'Anda membantah ' + sr.ruu.tajuk + ' dengan keras.'; }
    else if (pilihan === 'pinda') {
      if (!k.pindaBoleh) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
      kes.ap = -C.pinda.ap;
      if (rng(o)() < C.pinda.peluang) { naikNaratif(pb, C.pinda.naratif); kes.ip = C.pinda.ip; m = 'Pindaan anda kepada ' + sr.ruu.tajuk + ' diterima kerajaan.'; }
      else { naikNaratif(pb, C.pinda.naratifGagal); m = 'Pindaan anda kepada ' + sr.ruu.tajuk + ' ditolak.'; }
    } else { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    pb.ruuSesi = sr.kunci;
    var h = simpan(pb, kes, { tindakan: 'pembangkang_ruu', nama: 'Bahas ' + sr.ruu.tajuk + ' (' + pilihan + ')', peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: m + ' Naratif Pembangkang ' + pb.naratif + '.' } : { ok: false, ralat: h.ralat };
  }
  function bajetAlternatif() {
    var p = S().loadPlayer(), c = semak(p, true); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var k = keadaan(p); if (!k.bajet.boleh) { return { ok: false, ralat: k.bajet.sebab }; }
    var pb = getPB(p); pb.bajetTahun = p.tahun; naikNaratif(pb, CONFIG.BAJET.naratif);
    var h = simpan(pb, { ap: -CONFIG.BAJET.ap, reputasi: CONFIG.BAJET.reputasi }, { tindakan: 'pembangkang_bajet', nama: 'Bajet Alternatif ' + (p.tahun + 1), peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: 'Bajet Alternatif dibentang dan mendapat liputan meluas. Naratif Pembangkang ' + pb.naratif + '.' } : { ok: false, ralat: h.ralat };
  }
  function mulaTP() {
    var p = S().loadPlayer(), c = semak(p, true); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var k = keadaan(p); if (k.tp.aktif) { return { ok: false, ralat: 'Usul sedang berjalan.' }; } if (!k.tp.boleh) { return { ok: false, ralat: k.tp.sebab }; }
    var pb = getPB(p), st = c.st, bonus = pb.naratif > CONFIG.NARATIF.asas ? Math.floor((pb.naratif - CONFIG.NARATIF.asas) / CONFIG.NARATIF.tpSetiap) : 0;
    pb.tpTahun = p.tahun; pb.tp = { sokong: st.kami + st.lain + bonus, asas: st.kami + st.lain, bonus: bonus, perlu: CONFIG.TP.ambang, pujuk: 0, idx: idx(p) };
    var h = simpan(pb, { ap: -CONFIG.TP.ap, myr: -CONFIG.TP.myr }, { tindakan: 'pembangkang_tp', nama: 'Usul Undi Tidak Percaya dikemukakan', peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: 'Usul Undi Tidak Percaya dikemukakan: ' + pb.tp.sokong + ' undi sokong, perlu ' + pb.tp.perlu + '. Pujuk MP kerajaan yang goyah sebelum undian.' } : { ok: false, ralat: h.ralat };
  }
  function pujukTP(o) {
    var p = S().loadPlayer(), c = semak(p, true); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var k = keadaan(p); if (!k.tp.aktif) { return { ok: false, ralat: 'Tiada usul.' }; } if (!k.tp.pujuk.boleh) { return { ok: false, ralat: k.tp.pujuk.sebab }; }
    var pb = getPB(p), n = Math.round(antara(rng(o), CONFIG.TP.pujuk[0], CONFIG.TP.pujuk[1]) * pengganda(pb)); pb.tp.sokong += n; pb.tp.pujuk += 1;
    var h = simpan(pb, { ap: -CONFIG.TP.pujukAP, myr: -CONFIG.TP.pujukMyr }, { tindakan: 'pembangkang_tp_pujuk', nama: 'Pujuk MP kerajaan (+' + n + ')', peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: n + ' MP kerajaan bersetuju menyokong usul. Sokongan kini ' + pb.tp.sokong + ' / ' + pb.tp.perlu + '.' } : { ok: false, ralat: h.ralat };
  }
  function undiTP(o) {
    var p = S().loadPlayer(), pb = getPB(p); if (!pb.tp) { return { ok: false, ralat: 'Tiada usul.' }; }
    var tp = pb.tp, jaya = tp.sokong >= tp.perlu, C = CONFIG.TP, ev = [];
    pb.tp = null; naikNaratif(pb, jaya ? C.berjaya.naratif : C.gagal.naratif);
    var h = simpan(pb, { reputasi: jaya ? C.berjaya.reputasi : C.gagal.reputasi }, { tindakan: 'pembangkang_tp_undi', nama: 'Undi Tidak Percaya: ' + (jaya ? 'kerajaan tumbang' : 'gagal') + ' (' + tp.sokong + ')', peringkat: 'ahli' });
    if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var m = jaya ? 'Usul Undi Tidak Percaya LULUS dengan ' + tp.sokong + ' undi (perlu ' + tp.perlu + '). Kerajaan tumbang; Parlimen dibubarkan dan Pilihan Raya Mengejut diisytiharkan.'
      : 'Usul Undi Tidak Percaya GAGAL: hanya ' + tp.sokong + ' undi (perlu ' + tp.perlu + '). Reputasi ' + C.gagal.reputasi + ', Naratif Pembangkang ' + C.gagal.naratif + '.';
    ev.push({ jenis: 'pembangkang', mesej: m });
    if (jaya) { var P = PRU(); var snap = P && P.isytihar ? P.isytihar('krisis', o) : null; if (snap && snap.peristiwa) { ev = ev.concat(snap.peristiwa); } }
    return { ok: true, jaya: jaya, mesej: m, peristiwa: ev };
  }
  /** Kabinet Bayangan: m = { portfolio: id calon parti } bagi 8 portfolio utama Jemaah Menteri. */
  function calonBayangan(p) { var J = JM(); return J && J.kolam ? J.kolam(p).parti : []; }
  function nilaiBayangan(p, m) {
    var J = JM(), port = J ? J.CONFIG.UTAMA : [], kol = calonBayangan(p), ids = [], dup = [], dip = [];
    port.forEach(function (nm) { var id = m && m[nm]; if (!id) { return; } if (ids.indexOf(id) >= 0) { dup.push(id); return; } ids.push(id); var c = kol.filter(function (x) { return x.id === id; })[0]; if (c) { dip.push(c); } });
    var kec = dip.length ? Math.round(dip.reduce(function (a, c) { return a + c.kecekapan; }, 0) / dip.length) : 0;
    return { lengkap: dip.length === port.length && !dup.length, bil: dip.length, jumlah: port.length, kecekapan: kec, pengganda: Math.round(clamp(1 + (kec - 50) / 100, CONFIG.BAYANGAN.min, CONFIG.BAYANGAN.maks) * 100) / 100,
      duplikat: dup.map(function (id) { var c = kol.filter(function (x) { return x.id === id; })[0]; return c ? c.nama : id; }) };
  }
  function umumBayangan(m) {
    var p = S().loadPlayer(), c = semak(p, true); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var pb = getPB(p); if (pb.bayangan && pb.bayangan.umum) { return { ok: false, ralat: 'Kabinet Bayangan penggal ini sudah diumumkan.' }; }
    var n = nilaiBayangan(p, m); if (n.duplikat.length) { return { ok: false, ralat: 'Seorang hanya boleh memegang satu jawatan: ' + n.duplikat.join(', ') + '.' }; }
    if (!n.lengkap) { return { ok: false, ralat: 'Pilih Menteri Bayangan bagi semua ' + n.jumlah + ' portfolio.' }; }
    var kol = calonBayangan(p), senarai = Object.keys(m).map(function (nm) { var x = kol.filter(function (y) { return y.id === m[nm]; })[0]; return { portfolio: nm, nama: x ? x.nama : '', jawatan: x ? x.jawatan : '' }; });
    pb.bayangan = { umum: true, kecekapan: n.kecekapan, pengganda: n.pengganda, senarai: senarai };
    var h = simpan(pb, { kesetiaan: { ajk: CONFIG.BAYANGAN.ajk } }, { tindakan: 'pembangkang_bayangan', nama: 'Kabinet Bayangan diumumkan', peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: 'Kabinet Bayangan diumumkan. Kecekapan ' + n.kecekapan + ': kesan Naratif ×' + n.pengganda + '.' } : { ok: false, ralat: h.ralat };
  }

  /** Setiap bulan (calendar.js): status Ketua Pembangkang, elaun, susutan Naratif, undian usul tertangguh. */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var pb = getPB(p), st = status(p), ubah = false, kes = {};
    if (pb.tp) { var u = undiTP(o); ev = ev.concat(u.peristiwa || []); p = Sv.loadPlayer(); pb = getPB(p); st = status(p); }
    var pg = penggalKunci(p);
    if (pg && pb.penggal !== pg) { if (pb.penggal) { pb.naratif = CONFIG.NARATIF.asas; pb.bayangan = null; } pb.penggal = pg; ubah = true; }
    if (st.kp !== !!pb.kp) {
      ev.push({ jenis: 'pembangkang', mesej: st.kp ? 'Anda kini Ketua Pembangkang Dewan Rakyat. Elaun RM 6,000 + 20 IP sebulan; tindakan pembangkang dibuka di tab Dewan.' : 'Anda bukan lagi Ketua Pembangkang.' });
      pb.kp = st.kp; ubah = true;
    }
    if (st.kp) { kes = { myr: CONFIG.ELAUN.myr, ip: CONFIG.ELAUN.ip }; ubah = true; }
    if (st.mp && pb.naratif !== CONFIG.NARATIF.asas) { pb.naratif = pb.naratif > CONFIG.NARATIF.asas ? Math.max(CONFIG.NARATIF.asas, pb.naratif - CONFIG.NARATIF.susut) : Math.min(CONFIG.NARATIF.asas, pb.naratif + CONFIG.NARATIF.susut); ubah = true; }
    if (ubah) { Sv.applyEffects(kes, { kiraTindakan: false, pindahan: true, ipPenuh: true, patch: { pembangkang: pb }, log: st.kp ? { tindakan: 'elaun_pembangkang', nama: 'Elaun Ketua Pembangkang: +RM ' + CONFIG.ELAUN.myr, peringkat: 'bulan' } : undefined }); }
    return { peristiwa: ev };
  }

  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, getPB: getPB, status: status, keadaan: keadaan, bonusKerusi: bonusKerusi,
    soalanLisan: soalanLisan, bahasRUU: bahasRUU, bajetAlternatif: bajetAlternatif, mulaTP: mulaTP, pujukTP: pujukTP, undiTP: undiTP,
    calonBayangan: calonBayangan, nilaiBayangan: nilaiBayangan, umumBayangan: umumBayangan, prosesBulan: prosesBulan };
});
