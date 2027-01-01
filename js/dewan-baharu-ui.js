/* ==========================================================================
   Nusa Politik — js/dewan-baharu-ui.js   (v17.34, baris 449)
   Kad "Pilih Speaker" dan "Pinda Perlembagaan Persekutuan" (Tindakan › Kerajaan), tugas Dewan Negara. Atribut: data-spk.
   Logik: js/speaker-dewan.js, js/pindaan.js. Gaya .pdk-o dikongsi.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikSpeakerDewan, P = W.MyPolitikPindaan, S = W.MyPolitikSave, pilih = null; if (!D || !M || !P) { return; } var C = M.CONFIG, Q = P.CONFIG;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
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
