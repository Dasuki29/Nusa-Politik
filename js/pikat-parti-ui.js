/* ==========================================================================
   Nusa Politik — js/pikat-parti-ui.js   (v17.02, maklum balas baris 347)
   Kad "Pikat parti lain" (Tindakan › Parti): sasaran, tawaran, rundingan senyap, undian gabungan, janji. Logik: js/pikat-parti.js. Gaya .pd3-o / .pd3-m dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPikatParti, S = W.MyPolitikSave, D = W.document, pilih = '', tawar = [], terbuka = false; if (!M || !S) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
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
