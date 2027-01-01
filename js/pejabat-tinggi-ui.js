/* ==========================================================================
   Nusa Politik — js/pejabat-tinggi-ui.js   (v17.50)
   Kad "Pejabat pemimpin" (PM, TPM, MB, KM, Premier) dan "Tugas bulan ini" (EXCO, Menteri) dalam Tindakan › Kerajaan. Atribut: data-ptg. Logik: js/pejabat-tinggi.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikPejabatTinggi; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-ptg="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function blok(h) { return '<div class="kjt-m">' + h + '</div>'; }
  function kad(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG, h = '', W1 = { pk: ['🧑‍💼', 'Pegawai khas'], kw: ['🧮', 'Pegawai kewangan'] }; if (!k) { return ''; }
      if (k.pemimpin && k.nas) {
        h += '<section class="card" id="kad-pejabat-pemimpin"><h2 class="card__title" style="margin:0 0 4px">🏛️ <span>Pejabat pemimpin</span></h2>';
        h += blok('<b>' + k.nas.projek.ikon + ' ' + t('Nasihat projek') + ': ' + t(k.nas.projek.nama) + '</b>' + k.nas.l.map(function (z) { return '<div class="kv"><span>' + W1[z.w][0] + ' ' + t(W1[z.w][1]) + ' ' + no(z.nama) + '<br><small>' + t(z.sebab) + '</small></span><b>' + t(z.ya ? 'Teruskan' : 'Tangguh') + '</b></div>'; }).join('') + '<p class="note">' + t('Setiap nasihat tepat kira-kira 75%.') + '</p>' +
          (k.nas.buat ? kv(t('Keputusan anda'), t(k.nas.buat === 'ya' ? 'Teruskan' : 'Tangguh')) : op('nas:ya', '👍', t('Teruskan projek'), t('Hasil diketahui bulan depan'), no(C.NAS.ap + ' AP'), M.semakNas(p, 'ya')) + op('nas:tidak', '✋', t('Tangguh projek'), t('Hasil diketahui bulan depan'), '', M.semakNas(p, 'tidak'))));
        h += blok('<b>🎖️ ' + t('Jadual bulan ini') + '</b><p class="note">' + t('ADC anda') + ': ' + no(k.namaAdc) + '. ' + t('Hadir acara yang disokong ADC: risiko −40%.') + '</p>' + k.adc.map(function (z) {
          var s = '<div style="margin-top:10px"><b>' + z.A.ikon + ' ' + t(z.A.nama) + '</b>' + kv(t(z.A.nota), t('Risiko') + ' ' + no(z.risiko + '%')) + kv(t('Nasihat ADC'), t(z.ya ? 'Hadir' : 'Jangan'));
          return s + (z.buat ? kv(t('Keputusan anda'), t(z.buat === 'hadir' ? (z.jadi ? 'Hadir, ada kejadian' : 'Hadir, selamat') : 'Tidak hadir')) : op('adc:' + z.i + ':hadir', '✅', t('Hadir'), t('Populariti +' + z.A.pop + ', Akar Umbi +1'), no(C.ADC.ap + ' AP'), M.semakAdc(p, z.i, 'hadir')) + op('adc:' + z.i + ':tidak', '🚫', t('Tidak hadir'), t(z.ya ? 'Akar Umbi −1' : 'Tiada kesan'), '', M.semakAdc(p, z.i, 'tidak'))) + '</div>';
        }).join('')) + '</section>';
      }
      if (k.bertugas || k.pentas) {
        h += '<section class="card" id="kad-tugas-menteri"><h2 class="card__title" style="margin:0 0 4px">📋 <span>Tugas pejabat</span></h2>';
        if (k.bertugas) { h += (k.portfolio ? '<p class="note">' + t(k.portfolio) + '</p>' : '') + kv(t('Baki tugas bulan ini'), no(k.baki)) + k.tugas.map(function (z) { return op('tugas:' + z.id, z.siap ? '✅' : z.ikon, t(z.nama), t(z.nota), no(C.TUGAS.ap + ' AP'), z.sebab); }).join(''); }
        if (k.pentas) { h += blok('<b>🌐 ' + t('Pentas antarabangsa') + '</b>' + op('ucap', '🎤', t(k.tempat), t('IP +' + C.UCAP.ip + ', Reputasi +' + C.UCAP.rep), no(C.UCAP.ap + ' AP'), k.sebabUcap) + kv(t('Ucapan setakat ini'), no(k.ucap + ' / ' + C.UCAP.gelar))); } h += '</section>';
      }
      return h;
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-ptg]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-ptg').split(':'); lapor(x[0] === 'nas' ? M.putus(x[1]) : x[0] === 'adc' ? M.acara(x[1], x[2]) : x[0] === 'tugas' ? M.tugas(x[1]) : M.ucap()); });
  W.NusaPejabatTinggiUI = { kad: kad };
})(window);
