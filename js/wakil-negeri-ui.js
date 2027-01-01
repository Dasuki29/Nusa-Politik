/* ==========================================================================
   Nusa Politik — js/wakil-negeri-ui.js   (v17.32, baris 436 dan 441)
   Kad "Ketua kerajaan negeri" (Tindakan › Kerajaan), cabaran ketua negeri dan kad nasihat doktor. Atribut: data-wkn.
   Logik: js/wakil-negeri.js, js/hayat.js. Gaya .pdk-o dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikWakilNegeri, H = W.MyPolitikHayat; if (!D || !M || !H) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-wkn="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function calon(k) { return k.calon.map(function (c) { return op('lantik:' + c.id, c.ikon, no(c.nama), t(c.jawatan) + ' · ' + t('Kesetiaan') + ' ' + no(c.setia) + ' · ' + t('Kecekapan') + ' ' + no(c.cekap), '', k.semak); }).join(''); }
  function tajuk(k) { return '👑 ' + t(k.label) + ' ' + no(k.negeri); }
  function kad(p) {
    try {
      var k = M.keadaan(p), w; if (!k || k.tuntut) { return ''; } w = k.wakil; var h = '<section class="card" id="kad-wakil" data-ss-k="' + esc(w ? w.nama : 'Pilih calon') + '"><h2 class="card__title" style="margin:0 0 4px">' + tajuk(k) + '</h2>';
      if (!w) { return h + '<p class="note">' + t(k.fed ? 'Anda kekal di Putrajaya. Pilih orang anda untuk mengetuai kerajaan negeri.' : 'Pilih orang anda untuk mengetuai kerajaan negeri.') + ' ' + no(C.AP + ' AP') + '</p>' + calon(k) + '<p class="note">Cekap menaikkan undi negeri. Setia rendah: dia mungkin mencabar anda.</p></section>'; }
      return h + kv('Dilantik oleh anda', no(w.nama)) + bar('Kesetiaan', w.setia) + bar('Kecekapan', w.cekap) + kv('Undi negeri', no((w.undi > 0 ? '+' : w.undi < 0 ? '−' : '') + Math.abs(w.undi) + '%')) + '<h3 style="margin:10px 0 4px">📞 <span>Arahan</span></h3>' + k.arah.map(function (a) { return op('arah:' + a.id, a.ikon, t(a.nama), t(a.nota), a.ap ? no(a.ap + ' AP') : '', a.sebab); }).join('') + '<p class="note">Satu arahan setiap 3 bulan. Setia bawah 40: dia membina kumpulan sendiri.</p></section>';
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
    r = x[0] === 'lantik' ? M.lantik(x[1]) : x[0] === 'arah' ? M.arah(x[1]) : x[0] === 'jawab' ? M.jawab(x[1]) : H.jawabNasihat(x[1]);
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaWakilNegeriUI = { kad: kad, segera: segera, kadNasihat: kadNasihat };
})(window);
