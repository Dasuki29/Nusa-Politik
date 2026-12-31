/* Nusa Politik — js/bersih-sprm-ui.js (v17.22): kad "Turunkan risiko dengan cara sah" di Profil › Peribadi › Harta › Integriti. Logik: js/bersih-sprm.js. Atribut data-brs. */
(function (W) {
  'use strict';
  var M = W.MyPolitikBersih, S = W.MyPolitikSave, D = W.document; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function t(s) { return '<span>' + s + '</span>'; }
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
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
