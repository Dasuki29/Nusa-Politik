/* ==========================================================================
   Nusa Politik — js/penyakit-ui.js   (v16.85, baris 328 dan 330)
   Kad 🏥 Klinik (Profil › Peribadi) dan jalan pintas pada meter Kesihatan. Atribut: data-pyk.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikPenyakit, S = W.MyPolitikSave; if (!D || !M || !S) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' style="color:var(--danger)"' : '') + '>' + b + '</b></div>'; }
  function no(s) { return '<span data-i18n-skip>' + s + '</span>'; }
  function op(a, ikon, nama, ket, kanan, sebab) { return '<button type="button" class="pdk-o" data-pyk="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + (sebab ? '<span>' + esc(sebab) + '</span>' : ket) + '</small></span><em data-i18n-skip style="white-space:nowrap;font-style:normal;text-align:right;margin-left:auto">' + kanan + '</em></button>'; }
  function sakit(k) {
    var s = k.sakit, h = '<h3 style="margin:12px 0 4px">' + s.ikon + ' <span>' + s.nama + '</span> · <span>Tahap</span> ' + no(s.tahap + ' / 3') + '</h3>' + kv('Had Kesihatan', no(s.T.had), 1);
    if (!s.rawat) { h += kv('Kesihatan setiap bulan', no('−' + s.T.rosak), 1); } if (s.risiko) { h += kv('Risiko meninggal setahun', no(Math.round(s.risiko * 1000) / 10 + '%'), 1); } if (s.T.ap && !s.rawat) { h += kv('AP setiap bulan', no('−' + s.T.ap), 1); }
    if (s.rawat) { h += kv('Rawatan', '<span>' + s.rawat.nama + '</span>') + (s.rawat.pemangku ? kv('Pemangku', '<span data-i18n-skip>' + esc(s.rawat.pemangku) + '</span>') : '') + (s.rawat.baki ? kv('Keputusan dalam', '<span>' + s.rawat.baki + ' bulan</span>') + '<p class="note">Semasa dirawat: AP −3 dan Stres −5 setiap bulan.</p>' : '<p class="note">Penyakit tidak merebak, tetapi tidak sembuh.</p>'); }
    else if (s.naik) { h += kv('Merebak jika tidak dirawat', '<span>' + s.naik + ' bulan lagi</span>', 1); }
    if (!s.rawat || !s.rawat.baki) { h += '<h4 style="margin:10px 0 4px">Pilih rawatan</h4>' + k.rawatan.map(function (r) { return op(r.id, r.ikon, r.nama, r.bulan ? '<span>' + r.bulan + ' bulan</span> · <span>peluang berjaya</span> ' + no(r.jaya + '%') : 'Tidak sembuh, tetapi tidak merebak', M.rm(r.kos), r.sebab); }).join('') + '<p class="note">Kos naik mengikut umur dan tahap penyakit. Ubat dibayar setiap bulan. Jika cuti sakit di luar negara melebihi 6 bulan, pemangku dilantik bagi jawatan kerajaan anda.' + (k.bantuan ? ' <span>Jawatan anda menanggung separuh kos hospital.</span>' : '') + (k.sah ? ' <span>Insurans menanggung 60%.</span>' : k.insurans ? ' <span>Insurans tidak meliputi penyakit ini kerana ia bermula terlalu awal.</span>' : '') + '</p>'; }
    return h;
  }
  function kad(p) {
    try {
      if (!p || p.tamat) { return ''; } var k = M.keadaan(p), h = '<section class="card" id="kad-klinik"><h2 class="card__title" style="margin:0 0 4px">🏥 Klinik</h2>', tg = '<button type="button" class="btn btn--sm btn--ghost" data-pyk="togol" aria-pressed="' + !k.padam + '">' + (k.padam ? '🏥 Sistem penyakit: mati' : '🏥 Sistem penyakit: hidup') + '</button>';
      if (k.padam) { return h + '<p class="note">Watak anda tidak akan jatuh sakit.</p>' + tg + '</section>'; }
      h += '<p class="note">Risiko jatuh sakit bermula pada umur 40 dan naik jika Stres tinggi.</p>' + op('periksa', '🩺', 'Pemeriksaan tahunan', 'Kesan penyakit lebih awal', M.rm(C.PERIKSA), k.semak.periksa) + op('biasa', '💊', 'Rawatan biasa', '<span>Kesihatan</span> ' + no('+' + C.BIASA.sihat), M.rm(C.BIASA.myr), k.semak.biasa) + op('wad', '🏨', 'Rehat di hospital', '<span>Kesihatan</span> ' + no('+' + C.WAD.sihat), M.rm(C.WAD.myr) + '<br>' + C.WAD.ap + ' AP', k.semak.wad);
      if (k.sakit) { h += sakit(k); }
      return h + op('insurans', '🛡️', k.insurans ? 'Hentikan insurans kesihatan' : 'Beli insurans kesihatan', k.insurans ? 'Sedang aktif' : 'Menanggung 60% kos hospital. Beli sebelum sakit.', M.rm(C.INSURANS.myr), k.semak.insurans) + '<p class="note">Insurans dibayar setiap bulan.</p>' + tg + '<p class="note">Angka permainan, bukan nasihat perubatan.</p></section>';
    } catch (e) { return ''; }
  }
  /** v16.87: jalur amaran di atas semua tab selagi penyakit belum dirawat. */
  function jalur(p) {
    var e = D.getElementById('sakit-bar'), a = D.querySelector('.dash-profile'), k = null; try { k = p && !p.tamat ? M.keadaan(p) : null; } catch (x) { k = null; } var on = !!(k && !k.padam && k.sakit && !k.sakit.rawat);
    if (!on) { if (e) { e.remove(); } return; } if (!a) { return; } if (!e) { e = D.createElement('div'); e.id = 'sakit-bar'; e.className = 'banner banner--warn'; e.setAttribute('role', 'alert'); a.insertAdjacentElement('afterend', e); }
    e.innerHTML = '<strong>🏥 <span>Anda sakit dan belum dirawat</span></strong><span>' + k.sakit.nama + '</span> · <span>Tahap</span> ' + no(k.sakit.tahap + ' / 3') + ' <button type="button" class="btn btn--sm" data-pyk="ke">Pilih rawatan</button>';
  }
  /** Butang sambung watak pada rumusan kerjaya. */
  function sambung(p) { return M.bolehPulih(p) ? '<div class="banner banner--warn" id="sakit-pulih"><strong>🏥 <span>Watak ini meninggal tanpa amaran</span></strong><span>Pepijat dalam versi lepas menyembunyikan notis penyakit. Anda boleh menyambung watak ini.</span> <button type="button" class="btn btn--sm btn--gold" data-pyk="pulih">Sambung watak ini</button></div>' : ''; }
  /** Butang kecil pada meter (js/app.js m-cuti). */
  function pintas(p) { var k; try { k = M.keadaan(p); } catch (e) { return ''; } return k.padam ? '' : ' <button type="button" class="btn btn--sm" data-pyk="ke">🏥 <span>' + (k.sakit && !k.sakit.rawat ? 'Klinik: perlu rawatan' : 'Klinik') + '</span></button>'; }
  async function buat(a) {
    if (a === 'ke') { U().gotoTab('profil'); U().subProfil('peribadi', true); W.setTimeout(function () { var x = D.getElementById('kad-klinik'), y = x; while (y) { if (y.tagName === 'DETAILS') { y.open = true; } y = y.parentElement; } if (x) { x.scrollIntoView({ block: 'start' }); } }, 150); return; }
    var p = S.loadPlayer(); if (a === 'togol' && !M.keadaan(p).padam && M.keadaan(p).sakit && U().modal) { if (await U().modal({ tajuk: '🏥 Matikan sistem penyakit?', isi: '<p>Penyakit semasa akan hilang dan insurans dihentikan.</p>', butang: [{ label: 'Batal', nilai: null }, { label: 'Matikan', nilai: 'ya', kelas: 'btn--primary' }] }) !== 'ya') { return; } }
    var r = a === 'togol' ? M.togol() : a === 'pulih' ? M.pulih() : M.klinik(a); if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (r.ok && a === 'pulih') { W.setTimeout(function () { W.location.reload(); }, 600); return; } if (U().render) { U().render(); }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-pyk]') : null; if (b && !b.disabled) { buat(b.getAttribute('data-pyk')); } });
  W.NusaPenyakitUI = { kad: kad, pintas: pintas, jalur: jalur, sambung: sambung };
})(window);
