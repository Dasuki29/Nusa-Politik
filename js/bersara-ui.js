/* Nusa Politik — js/bersara-ui.js (v17.20): kehidupan selepas bersara di skrin Rumusan Kerjaya (#legasi). Logik: js/bersara.js. Dipanggil oleh js/app.js paparLegasi. */
(function (W) {
  'use strict';
  var M = W.MyPolitikBersara, S = W.MyPolitikSave, D = W.document; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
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
