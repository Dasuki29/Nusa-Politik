/* Nusa Politik — js/skandal-ui.js (v17.23): kad skandal di tab Tindakan. Logik: js/skandal.js. Atribut data-skd. */
(function (W) {
  'use strict';
  var M = W.MyPolitikSkandal, S = W.MyPolitikSave, D = W.document; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function t(s) { return '<span>' + s + '</span>'; }
  function sk(s) { return '<span data-i18n-skip>' + s + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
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
