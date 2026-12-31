/* ==========================================================================
   Nusa Politik — js/kosong-kerusi-ui.js   (v17.06)
   Kad "Kosongkan kerusi lawan" (Tindakan › Parti). Logik: js/kosong-kerusi.js. Gaya .pd3-o / .pd3-m dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikKosongKerusi, S = W.MyPolitikSave, D = W.document, pilih = 'k0', tawar = [], jelas = 'rakyat', terbuka = false; if (!M || !S) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function rm(n) { return 'RM ' + n.toLocaleString('en'); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab, on) { return '<button type="button" class="pd3-o" data-kkr="' + a + '"' + (sebab ? ' disabled' : '') + (on === undefined ? '' : ' aria-pressed="' + !!on + '"' + (on ? ' style="background:var(--pilih, #FFF1A8);color:var(--pilih-t, #111)"' : '')) + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota.concat(sebab ? [t(sebab)] : []).join(' · ') + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function h4(s) { return '<h4 class="pd-h">' + s + '</h4>'; }
  var HASIL = { menang: '🎉 Kerusi itu milik parti anda', kalah: '❌ PRK kalah', tolak: '🙅 Tawaran ditolak', batal: '↩️ Rancangan terbatal' };
  function mood(n) { return t(n < 45 ? 'Kecewa' : n < 65 ? 'Mula resah' : 'Berpuas hati'); }
  function isi(k) {
    var x = k.x, h = '';
    if (x.fasa === 'kosong') {
      return '<h3>📣 <span>Kerusi kosong:</span> ' + sk(x.sas.kerusi) + '</h3><p class="note">' + t('Pilih penjelasan dan calon sebelum hujung bulan depan.') + '</p>' + h4('Penjelasan anda') + Object.keys(C.JELAS).map(function (a) { var j = C.JELAS[a]; return op('jelas:' + a, j.ikon, j.nama, [t(j.undi ? 'Undi +' + j.undi + '%' : 'Tiada kesan')].concat(j.akarUmbi ? [t('Akar Umbi +3')] : []), '', '', jelas === a); }).join('') +
        h4('Calon anda') + Object.keys(C.CALON).map(function (a) { var c = C.CALON[a]; return op('calon:' + a, c.ikon, c.nama, a === 'bekas' ? [sk(x.sas.nama)] : x.tawar.indexOf('calon') >= 0 ? [t('Mungkir janji: Reputasi −2')] : [], sk(k.asas[a] + '%')); }).join('') + '<p class="note">' + t('Peratus ialah undi permulaan. Kempen anda di tab Pemilihan menambah undi.') + '</p>';
    }
    if (x.fasa === 'prk') { return '<h3>🗳️ <span>PRK sedang berjalan:</span> ' + sk(x.sas.kerusi) + '</h3><p class="note">' + t('Bantu calon anda di tab Pemilihan. Keputusan pada awal bulan depan.') + '</p><button type="button" class="btn btn--primary btn--block" data-kkr="pergi">' + t('Buka tab Pemilihan') + '</button>'; }
    if (x.hasil && x.sas) { h = '<h3>' + t(HASIL[x.hasil]) + '</h3>' + kv('Kerusi', sk(x.sas.kerusi)) + (x.undi && /menang|kalah/.test(x.hasil) ? kv('Undi', sk(x.undi + '%')) : ''); }
    if (k.janji.length) { h += h4('Janji anda') + (k.baki ? '<p class="note neg">' + t('Tunaikan janji dalam ' + k.baki + ' bulan.') + '</p>' : '') + k.janji.map(function (j) { var T = C.TUNAI[j.id], n = C.TAWAR[j.id]; return j.siap ? kv(n.ikon + ' ' + n.nama, '✅ <span>Ditunaikan</span>') : op('tunai:' + j.id, n.ikon, n.nama, T.myr ? [sk(rm(T.myr))] : [], sk(T.ap + ' AP'), j.sebab); }).join(''); }
    if (k.sebab) { return h + '<p class="note">' + t(k.sebab) + '</p>'; } if (!k.senarai.length) { return h + '<p class="note">' + t('Tiada wakil lawan sekarang.') + '</p>'; }
    if (!k.senarai.some(function (z) { return z.id === pilih; })) { pilih = k.senarai[0].id; } var z = k.senarai.filter(function (q) { return q.id === pilih; })[0], n = M.peluang(z.setia, tawar);
    h += '<p class="note">' + t('Wakil rakyat tidak boleh bertukar parti. Pujuk dia melepaskan kerusi, kemudian menang dalam PRK.') + '</p>' + k.senarai.map(function (q) { return op('pilih:' + q.id, '👤', sk(q.nama), [sk(q.kerusi), '<span>majoriti</span> ' + sk(q.maj.toLocaleString('en')), mood(q.setia)].concat(q.setia < 65 ? [t(q.sebab)] : []), '<span>Setia</span> ' + sk(q.setia), '', q.id === pilih); }).join('') + h4('Tawaran anda');
    h += Object.keys(C.TAWAR).map(function (a) { var q = C.TAWAR[a]; return op('tawar:' + a, q.ikon, q.nama, a === 'calon' ? [t('Dia bertanding untuk parti anda')] : a === 'projek' ? [sk(rm(q.myr)), t('Selepas menang')] : a === 'jawatan' ? [t('Jika anda memerintah')] : [sk(rm(q.myr)), t('Risiko SPRM +25'), t('35% terbongkar')], sk('+' + q.mata + '%'), '', tawar.indexOf(a) >= 0); }).join('');
    return h + '<div class="pd3-m"><span>' + t('Peluang dia setuju') + '<b data-i18n-skip>' + (tawar.length ? n + '%' : '—') + '</b></span><i><i style="width:' + (tawar.length ? n : 0) + '%"></i></i></div><button type="button" class="btn btn--primary btn--block" data-kkr="hantar"' + (tawar.length ? '' : ' disabled') + '>' + t('Hantar tawaran') + ' <span data-i18n-skip>(1 AP)</span></button><p class="note">' + t('Sekali setahun. Jika ditolak: Reputasi −1.') + '</p>';
  }
  function kad(p) { try { var k = M.keadaan(p); if (!k) { return ''; } return '<details class="card jr-kad kkr-kad"' + (terbuka || k.x.fasa ? ' open' : '') + '><summary class="card__title">🪑 <span>Kosongkan kerusi lawan</span></summary>' + isi(k) + '</details>'; } catch (e) { return ''; } }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-kkr]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-kkr').split(':'), r = null; terbuka = true;
    if (a[0] === 'pilih') { pilih = a[1]; } else if (a[0] === 'jelas') { jelas = a[1]; } else if (a[0] === 'tawar') { var i = tawar.indexOf(a[1]); if (i >= 0) { tawar.splice(i, 1); } else { tawar.push(a[1]); } } else if (a[0] === 'calon') { r = M.mulaPRK(a[1], jelas); } else if (a[0] === 'tunai') { r = M.tunai(a[1]); } else if (a[0] === 'pergi') { U().gotoTab('pemilihan'); return; }
    else if (a[0] === 'hantar') { if (tawar.indexOf('wang') >= 0 && U().modal && !(await U().modal({ tajuk: '💰 Beri wang?', isi: '<p>' + t('Memberi wang kepada wakil rakyat ialah rasuah. Risiko SPRM +25, dan 35% akan terbongkar.') + '</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--danger' }] }))) { return; } r = M.tawarkan(pilih, tawar); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (r.ok) { tawar = []; } }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok && r.jaya !== false ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  D.addEventListener('toggle', function (ev) { var e = ev.target; if (e && e.classList && e.classList.contains('kkr-kad') && e.isConnected) { terbuka = e.open; if (e.open && W.MyPolitikKerusiParti && W.MyPolitikKerusiParti.muat && !W.MyPolitikKerusiParti.dataSegera()) { W.MyPolitikKerusiParti.muat().then(function () { if (U().render) { U().render(); } }); } } }, true);
  W.NusaKosongKerusiUI = { kad: kad };
})(window);
