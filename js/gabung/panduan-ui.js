/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/panduan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/panduan-ui.js   (v17.30, baris 227)
   Kad "Panduan 12 bulan pertama" di atas tab Tindakan. Atribut: data-pdn.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikPanduan, S = W.MyPolitikSave; if (!D || !M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function btn(a, l, k) { return '<button type="button" class="btn btn--sm ' + (k || '') + '" data-pdn="' + a + '">' + l + '</button>'; }
  /** Ayat dengan istilah yang boleh ditekan: setiap bahagian diterjemah berasingan. */
  function ayat(t) { var l = M.ISTILAH; return t.split(/(\{\w+\})/).map(function (z) { var m = /^\{(\w+)\}$/.exec(z), i = m && l.filter(function (q) { return q.id === m[1]; })[0]; return i ? '<button type="button" class="pdn-i" data-pdn="istilah:' + i.id + '">' + i.nama + '</button>' : z.trim() ? '<span>' + z.trim() + '</span>' : ''; }).join(' ').replace(/<\/button> <span>\./g, '</button><span>.').replace(/<\/button> <span>,/g, '</button><span>,'); }
  function kad(p) {
    try {
      var k = M.keadaan(p); if (!k) { return ''; } var h = '<section class="card pdn" id="kad-panduan"><p class="pdn-a"><span>🧭 <span>Panduan 12 bulan pertama</span></span><b data-i18n-skip>' + k.n + ' / ' + k.jumlah + '</b></p><i class="pdn-bar" aria-hidden="true"><i style="width:' + Math.round(k.n / k.jumlah * 100) + '%"></i></i>';
      if (k.fasa === 'tamat') { return h + '<h3>🎓 <span>Anda sudah tamat panduan</span></h3><p class="note">Dua belas tugasan selesai. Selamat berjuang.</p>' + btn('tutup', 'Tutup', 'btn--gold') + '</section>'; }
      if (k.fasa === 'tunggu') { return h + '<p class="note" style="margin:6px 0 0">✅ <span>Tugasan bulan ini selesai.</span> <span>Tugasan seterusnya bulan depan:</span> <b>' + k.tugas.nama + '</b></p></section>'; }
      return h + '<h3>' + k.tugas.ikon + ' <span>' + k.tugas.nama + '</span></h3><p class="pdn-t">' + ayat(k.tugas.teks) + '</p><div class="pdn-b">' + (k.siap ? btn('tuntut', 'Selesai: ambil IP +' + M.IP, 'btn--gold') : btn('buka', '⚡ <span>Bawa saya ke sana</span>', 'btn--gold')) + btn('istilah', '💡 <span>Istilah</span>', 'btn--ghost') + btn('langkau', 'Langkau', 'btn--ghost') + btn('tutup', 'Tutup panduan', 'btn--ghost') + '</div></section>';
    } catch (e) { return ''; }
  }
  function pergi(ke) {
    var a = ke.split(':'), N = U(); if (!N.gotoTab) { return; } N.gotoTab(a[0]); if (a[0] === 'profil' && N.subProfil) { N.subProfil(a[1], true); } else if (a[0] === 'tindakan' && N.subTindakan) { N.subTindakan(a[1]); }
    W.setTimeout(function () { var x = D.getElementById('panel-' + a[0]); if (x) { x.scrollIntoView({ block: 'start' }); } }, 120);
  }
  function istilah(id) { var l = M.ISTILAH.slice(); if (id) { l.sort(function (a, b) { return (b.id === id) - (a.id === id); }); } return U().modal({ tajuk: '💡 Istilah permainan', isi: l.map(function (z) { return '<p style="margin:0 0 8px"><b>' + z.nama + '</b><br><span>' + z.maksud + '</span></p>'; }).join(''), butang: [{ label: 'Tutup', nilai: null }] }); }
  async function buat(v) {
    var a = v.split(':'), r; if (a[0] === 'istilah') { istilah(a[1]); return; } if (a[0] === 'semula') { r = M.bukaSemula(); if (r.ok) { pergi('tindakan:utama'); } }
    else if (a[0] === 'buka') { r = M.buka(); if (r.ok) { pergi(r.ke); } } else if (a[0] === 'tuntut') { r = M.tuntut(); } else if (a[0] === 'langkau') { r = M.langkau(); } else { r = M.tutup(); }
    if ((r.mesej || !r.ok) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-pdn]') : null; if (b && !b.disabled) { buat(b.getAttribute('data-pdn')); } });
  var st = D.createElement('style');
  st.textContent = '.pdn{border-color:var(--gold,#f5b400)}.pdn-a{display:flex;justify-content:space-between;margin:0;font-weight:700;font-size:.85rem}.pdn-bar{display:block;height:9px;margin:5px 0 8px;border:2px solid var(--border,#111);border-radius:6px;overflow:hidden;background:var(--bg-elev-2,#e8e4da)}.pdn-bar>i{display:block;height:100%;background:#2e9e5b}.pdn h3{margin:0 0 2px;font-size:1.05rem}.pdn-t{margin:0 0 8px}.pdn-b{display:flex;flex-wrap:wrap;gap:6px}.pdn-i{padding:0;border:0;border-bottom:2px dotted currentColor;background:none;color:inherit;font:inherit;font-weight:700;cursor:pointer}';
  D.head.appendChild(st);
  W.NusaPanduanUI = { kad: kad, buat: buat };
})(window);
/* js/peringkat-ui.js */
;/* ==========================================================================
   Nusa Politik — js/peringkat-ui.js   (v17.63)
   Kad "Baharu untuk anda", senarai "Dibuka kemudian" dan penapis tab untuk js/peringkat.js. Atribut: data-pkt.
   Ujian automatik melihat semua bahagian kecuali __UJI_SUSUN__ ditetapkan (sama seperti js/susun.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikPeringkat, S = W.MyPolitikSave; if (!D || !M || !S) { return; }
  var no = W.NusaAsas.tetap;
  function U() { return W.NusaUI || {}; }
  function auto() { return !!(W.navigator && W.navigator.webdriver) && !W.__UJI_SUSUN__; }
  function latihan() { var L = W.MyPolitikLatihan; return !!(L && L.aktif && L.aktif()); }
  function k(p) { return auto() || latihan() ? null : M.keadaan(p); }
  function segera(p, g) { try { return W.NusaPapan.tugas(p).some(function (z) { return z.aras === 0 && (g.tab.indexOf(z.tab) >= 0 || (z.tab === 'tindakan' && g.tn.indexOf(z.sub) >= 0) || (z.tab === 'profil' && g.pf.indexOf(z.sub) >= 0)); }); } catch (e) { return false; } }
  /** Adakah tempat ini disembunyikan sekarang? Keputusan segera membuka tempatnya. */
  function terkunci(p, jenis, id) { if (!p || !p.mulaan || auto() || latihan()) { return false; } var g = M.kunci(p, jenis, id); return !!g && !segera(p, g); }
  /** Pemain dibawa terus ke tempat yang terkunci (butang atau pautan): buka kumpulannya. */
  function masuk(jenis, id) { var p = S.intip ? S.intip() : S.loadPlayer(); if (!p || !p.mulaan || auto() || latihan()) { return; } var g = M.kunci(p, jenis, id); if (g && !segera(p, g)) { M.buka(g.id); } }
  function btn(a, l, c) { return '<button type="button" class="btn btn--sm ' + (c || '') + '" data-pkt="' + a + '">' + l + '</button>'; }
  function teks(p, g) {
    if (g.id !== 'pemilihan') { return '<span>' + g.teks + '</span>'; } var m = M.maklumatPemilihan(p), h = m.tahunIni ? '<span>Tahun ini tahun pemilihan.</span> ' : '<span>' + g.teks + '</span> ';
    if (m.tahunIni && m.bulan) { h += '<span>Undian pertama: bulan</span> ' + no(m.bulan) + '. '; } return h + (m.ip ? '<span>IP diperlukan untuk bertanding:</span> ' + no(m.ip) + '.' : '');
  }
  /** Kad di atas tab Tindakan. */
  function kad(p) {
    try {
      if (!p || !p.mulaan || auto() || latihan()) { return ''; }
      if (M.baruSiap(p)) { return '<section class="card pkt" id="kad-peringkat"><h2 class="card__title">🎉 <span>Semua sudah dibuka</span></h2><p>' + ((p.jawatanList || []).length ? '<span>Anda kini memegang jawatan.</span> ' : '') + '<span>Semua bahagian permainan kini tersedia.</span></p>' + btn('siap', 'Tutup') + '</section>'; }
      var x = k(p), g = x && x.baharu; if (!g) { return ''; }
      return '<section class="card pkt" id="kad-peringkat"><p class="pkt-a">✨ <span>Baharu untuk anda</span></p><h2 class="card__title">' + g.ikon + ' <span>' + g.nama + '</span></h2><p>' + teks(p, g) + '</p><div class="pkt-b">' + btn('lihat:' + g.id, 'Lihat', 'btn--gold') + btn('nanti:' + g.id, 'Nanti') + '</div></section>';
    } catch (e) { return ''; }
  }
  /** Senarai perkara yang akan dibuka. */
  function senarai(p) {
    try {
      var x = k(p); if (!x || !x.kunci.length) { return ''; }
      return '<div class="pkt-k" id="pkt-senarai"><ul>' + x.kunci.slice().sort(function (a, b) { return (a.g.id === 'lain') - (b.g.id === 'lain') || a.bulan - b.bulan; }).map(function (z) { return '<li><span aria-hidden="true">🔒</span><span><b>' + z.g.nama + '</b><small>' + (z.g.id === 'lain' ? '<span>Selepas jawatan pertama atau setahun bermain</span>' : '<span>Dibuka pada bulan</span> ' + no(z.bulan)) + '</small></span></li>'; }).join('') + '</ul>' + btn('semua', 'Tunjuk semua sekarang') + '</div>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pkt]') : null; if (!b) { return; } var a = b.getAttribute('data-pkt').split(':'), N = U(), g;
    if (a[0] === 'semua') { M.semua(); } else if (a[0] === 'siap') { M.tutupSiap(); } else { M.lihat(a[1]); }
    if (a[0] === 'lihat') { g = M.KUMPULAN.filter(function (z) { return z.id === a[1]; })[0]; var t = (g.ke || '').split(':'); if (t[1] && N.subProfil) { N.gotoTab(t[0]); N.subProfil(t[1], true); } else { N.gotoTab(t[0]); } W.scrollTo(0, 0); return; }
    if (N.render) { N.render(); }
  });
  var st = D.createElement('style'); st.textContent = '.pkt{background:color-mix(in srgb,#1E8E4E 10%,var(--bg-elev-1))!important}.pkt .card__title{margin:0 0 4px}.pkt p{margin:0 0 10px}.pkt .pkt-a{margin:0 0 2px;font-size:.84rem;font-weight:800}.pkt-b{display:flex;gap:8px;flex-wrap:wrap}' +
    '.pkt-k{margin:12px 0;text-align:center}.pkt-k ul{list-style:none;margin:0 0 10px;padding:2px 13px;border:2px dashed color-mix(in srgb,var(--border) 45%,transparent);border-radius:12px;text-align:left}.pkt-k li{display:flex;gap:11px;align-items:center;min-height:50px;padding:6px 0;border-top:1px solid color-mix(in srgb,var(--border) 20%,transparent)}.pkt-k li:first-child{border-top:0}.pkt-k li b{display:block;font-size:.92rem}.pkt-k li small{display:block;font-size:.8rem;color:var(--text-muted)}';
  D.head.appendChild(st);
  W.NusaPeringkatUI = { kad: kad, senarai: senarai, terkunci: terkunci, masuk: masuk };
})(window);
/* js/penyakit-ui.js */
;/* ==========================================================================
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
/* js/nama-pemain.js */
;/* ==========================================================================
   Nusa Politik — js/nama-pemain.js   (v16.84, maklum balas baris 326)
   ✏️ Tukar nama pemain: sekali setiap 12 bulan, percuma. Semua salinan nama yang disimpan (Struktur, kabinet, rekod) turut dikemas kini,
   begitu juga "bin / binti" anak. Adik-beradik dan ibu bapa ikut nama baharu melalui js/keluarga.js.
   State: p.namaTukar = { i: indeks bulan }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikNamaPemain = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function K() { return modul('MyPolitikKeluarga', 'keluarga.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var CONFIG = { JEDA: 12, MAKS: 60 };
  function baki(p) { var x = p && p.namaTukar; return x && x.i ? Math.max(0, CONFIG.JEDA - (idx(p) - x.i)) : 0; }
  function semak(p, nama) {
    if (!p || p.tamat) { return 'Tiada profil pemain.'; } var b = baki(p); if (b) { return 'Nama boleh ditukar semula dalam ' + b + ' bulan.'; } if (nama === undefined) { return ''; }
    var v = K().sahNama(nama, CONFIG.MAKS); return !v.ok ? v.ralat : v.nama === p.nama ? 'Nama baharu sama dengan nama sekarang.' : '';
  }
  /** Ganti setiap rentetan yang sama tepat dengan nama lama. Pulang nilai asal jika tiada perubahan. */
  function ganti(o, a, b) {
    if (o === a) { return b; } if (!o || typeof o !== 'object') { return o; } var u = false, n = Array.isArray(o) ? [] : {};
    Object.keys(o).forEach(function (k) { n[k] = ganti(o[k], a, b); if (n[k] !== o[k]) { u = true; } }); return u ? n : o;
  }
  function tukar(nama) {
    var p = S().loadPlayer(), e = semak(p, nama); if (e) { return { ok: false, ralat: e }; }
    var lama = p.nama, baru = K().sahNama(nama, CONFIG.MAKS).nama, patch = { nama: baru, namaTukar: { i: idx(p) } };
    Object.keys(p).forEach(function (k) { if (k === 'id' || k === 'nama' || k === 'dicipta') { return; } var n = ganti(p[k], lama, baru); if (n !== p[k]) { patch[k] = n; } });
    var dl = K().namaDiri(lama), db = K().namaDiri(baru), kl = patch.keluarga || p.keluarga;
    if (kl && Array.isArray(kl.anak) && dl !== db) {
      kl = JSON.parse(JSON.stringify(kl)); var ubah = false, re = new RegExp('(\\s(?:bin|binti|a/l|a/p)\\s(?:.*\\s)?)' + dl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$', 'i');
      kl.anak.forEach(function (a) { var n = String(a.nama || '').replace(re, function (m, x) { return x + db; }); if (n !== a.nama) { a.nama = n; ubah = true; } }); if (ubah) { patch.keluarga = kl; }
    }
    var r = S().applyEffects({}, { kiraTindakan: false, patch: patch, log: { tindakan: 'nama_tukar', nama: 'Nama ditukar', peringkat: 'ahli' } });
    return r && r.ok ? { ok: true, mesej: '✏️ Nama anda kini ' + baru + '.' } : { ok: false, ralat: r && r.ralat || 'Gagal.' };
  }
  return { CONFIG: CONFIG, baki: baki, semak: semak, tukar: tukar };
});
/* js/sumbangan.js */
;/* ==========================================================================
   Nusa Politik — js/sumbangan.js   (v16.84, maklum balas baris 325)
   🤲 Kutipan dana bersih: empat cara menambah Dana pemain tanpa Risiko SPRM. Semua kutipan berresit dan diisytihar.
   v17.24 (baris 399): kutipan masuk ke TABUNG KUTIPAN (x.tabung), bukan terus ke Dana. Tabung boleh dibelanjakan untuk program kawasan, kempen semasa
     pilihan raya (baki kembali ke tabung) atau diserahkan kepada parti. Masuk poket sendiri = Dana peribadi, Risiko SPRM +35, bukti jenis 'amla' (hukuman Seksyen 4 AMLA).
   Satu kutipan sebulan. Jumlah ikut Reputasi (0.7 hingga 1.3 kali) dan peringkat jawatan (cawangan 1, Bahagian 1.5, pusat 2.2).
   State: p.sumbangan = { i: indeks bulan akhir, a: { id: indeks bulan }, jumlah }
   ANDAIAN: semua angka penyeimbang simulasi. Penalti rasuah tidak diubah.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikSumbangan = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  var JENIS = [
    { id: 'talian', ikon: '📲', nama: 'Tabung dalam talian', ap: 1, jumlah: 1500, jeda: 1, sosial: true, ket: 'Derma kecil orang ramai. Pengikut media sosial menambah kutipan.' },
    { id: 'barang', ikon: '👕', nama: 'Jualan baju dan barangan', ap: 1, jumlah: 3000, jeda: 2, akar: 1, ket: 'Untung bersih jualan kepada penyokong.' },
    { id: 'jamuan', ikon: '🍽️', nama: 'Jamuan dana penyokong', ap: 2, jumlah: 9000, jeda: 4, ip: 5, ket: 'Tiket meja dijual kepada penyokong. Setiap tiket berresit.' },
    { id: 'peniaga', ikon: '🏪', nama: 'Sumbangan peniaga, diisytihar', ap: 1, jumlah: 6000, jeda: 6, integriti: 1, ket: 'Nama penyumbang dan jumlah diumumkan.' }
  ];
  var CONFIG = { SOSIAL: { kadar: 0.04, maks: 10000 }, PROGRAM: { kos: 5000, ap: 1, akar: 3, reputasi: 1 }, POKET: { risiko: 35, integriti: -5, min: 1000 } };
  function cari(id) { return JENIS.filter(function (d) { return d.id === id; })[0] || null; }
  function get(p) { var x = p && p.sumbangan; return { i: x && Number(x.i) || 0, a: Object.assign({}, x && x.a || {}), jumlah: x && Number(x.jumlah) || 0, tabung: Math.max(0, x && Number(x.tabung) || 0), prog: x && Number(x.prog) || 0 }; }
  function aras(p) { var J = modul('MyPolitikJawatan', 'jawatan.js'), m = 0; try { (J.getJawatan(p) || []).forEach(function (z) { m = Math.max(m, Number(z.pangkat) || 0); }); } catch (e) { /* tiada */ } return m >= 10 ? 2.2 : m >= 7 ? 1.5 : 1; }
  function nilai(p, d) {
    var n = d.jumlah * (0.7 + 0.6 * Math.max(0, Math.min(100, Number(p.reputasi) || 0)) / 100) * aras(p), SO = d.sosial ? modul('MyPolitikSosial', 'sosial.js') : null;
    if (SO && SO.getSO) { n += Math.min(CONFIG.SOSIAL.maks, (Number(SO.getSO(p).pengikut) || 0) * CONFIG.SOSIAL.kadar); } return Math.round(n / 100) * 100;
  }
  function semak(p, id) {
    var d = cari(id), x = get(p), b; if (!d) { return 'Pilihan tidak sah.'; } if (!p || p.tamat) { return 'Tiada profil pemain.'; } if (x.i === idx(p)) { return 'Satu kutipan sahaja setiap bulan.'; }
    b = x.a[id] ? d.jeda - (idx(p) - x.a[id]) : 0; return b > 0 ? 'Boleh dibuat semula dalam ' + b + ' bulan.' : (Number(p.ap) || 0) < d.ap ? 'AP tidak mencukupi.' : '';
  }
  function kutip(id) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return { ok: false, ralat: e }; } var d = cari(id), n = nilai(p, d), x = get(p), kes = { ap: -d.ap }; x.tabung += n; x.i = idx(p); x.a[id] = x.i; x.jumlah += n;
    if (d.ip) { kes.ip = d.ip; } if (d.akar) { kes.kesetiaan = { akarUmbi: d.akar }; }
    var r = S().applyEffects(kes, { kiraTindakan: false, pindahan: true, patch: { sumbangan: x }, log: { tindakan: 'sumbangan', nama: d.nama, peringkat: 'ahli' } }); if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat || 'Gagal.' }; }
    if (d.integriti) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { I.ubahSkor(d.integriti, 'Sumbangan diisytihar'); } catch (e2) { /* abai */ } }
    return { ok: true, jumlah: n, mesej: 'Tabung kutipan +' + rm(n) + '. Semua sumbangan berresit.' };
  }
  /* ---------- v17.24: guna tabung ---------- */
  function kempen(p) { var a = p.pru && p.pru.aktif, k = p.prk && p.prk.aktif; return a && a.fasa === 'kempen' && !a.tanpaBertanding ? 'pru' : k && k.fasa === 'kempen' && !k.tanpaBertanding ? 'prk' : ''; }
  function kosProgram(p) { return Math.round(CONFIG.PROGRAM.kos * aras(p) / 100) * 100; }
  function semakGuna(p, id) {
    var x = get(p), KP = modul('MyPolitikKewanganParti', 'kewangan-parti.js'), Sp = modul('MyPolitikSPRM', 'sprm.js'); if (!p || p.tamat) { return 'Tiada profil pemain.'; } if (!x.tabung) { return 'Tabung kosong.'; }
    if (id === 'program') { return x.prog === idx(p) ? 'Sekali sebulan.' : x.tabung < kosProgram(p) ? 'Tabung tidak mencukupi.' : (Number(p.ap) || 0) < CONFIG.PROGRAM.ap ? 'AP tidak mencukupi.' : ''; }
    if (id === 'kempen') { return kempen(p) ? '' : 'Hanya semasa kempen pilihan raya.'; }
    if (id === 'parti') { return !KP || !p.parti || p.parti === 'BEBAS' || p.mulaBebas ? 'Anda tiada parti.' : ''; }
    if (id === 'poket') { return x.tabung < CONFIG.POKET.min ? 'Tabung tidak mencukupi.' : Sp && Sp.dipenjara(p) ? 'Tidak tersedia semasa dipenjara.' : ''; } return 'Pilihan tidak sah.';
  }
  function guna(id) {
    var p = S().loadPlayer(), e = semakGuna(p, id); if (e) { return { ok: false, ralat: e }; } var x = get(p), n = x.tabung, kes = {}, patch = {}, m, nama, P = CONFIG.PROGRAM, Sp = modul('MyPolitikSPRM', 'sprm.js');
    if (id === 'program') { n = kosProgram(p); x.prog = idx(p); kes = { ap: -P.ap, reputasi: P.reputasi, kesetiaan: { akarUmbi: P.akar } }; nama = 'Program kawasan daripada tabung'; m = 'Program kawasan dijalankan. Akar Umbi +' + P.akar + ', Reputasi +' + P.reputasi + '.'; }
    else if (id === 'kempen') { var j = kempen(p), y = JSON.parse(JSON.stringify(p[j])); y.aktif.campaignFunds = (Number(y.aktif.campaignFunds) || 0) + n; y.aktif.tabung = (Number(y.aktif.tabung) || 0) + n; patch[j] = y; nama = 'Tabung untuk kempen'; m = 'Dana kempen +' + rm(n) + '. Baki kembali ke tabung selepas pilihan raya.'; }
    else if (id === 'parti') { var kp = modul('MyPolitikKewanganParti', 'kewangan-parti.js').ambil(p); kp.dana = Math.round(kp.dana + n); if (kp.bulan) { kp.bulan.derma = (Number(kp.bulan.derma) || 0) + n; } patch.kparti = kp; kes = { kesetiaan: { ajk: 2 } }; nama = 'Tabung diserahkan kepada parti'; m = rm(n) + ' diserahkan kepada parti. Sokongan AJK +2.'; }
    else { var s = Sp.getSPRM(p); Sp.ubahRisiko(s, CONFIG.POKET.risiko, 'rasuah'); s.bukti.push({ nilai: n, tahun: p.tahun, bulan: p.bulan, jenis: 'amla', sumber: 'Wang kutipan orang ramai' }); Sp.rekod(s, p, 'Wang kutipan masuk poket sendiri: ' + rm(n)); patch.sprm = s; kes = { myr: n }; nama = 'Wang kutipan masuk poket sendiri'; m = rm(n) + ' masuk ke Dana anda. Risiko SPRM +' + CONFIG.POKET.risiko + ' dan bukti kini wujud.'; }
    x.tabung -= n; patch.sumbangan = x; var r = S().applyEffects(kes, { kiraTindakan: false, pindahan: true, patch: patch, log: { tindakan: 'tabung_' + id, nama: nama, peringkat: 'ahli' } }); if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat || 'Gagal.' }; }
    if (id === 'poket') { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { I.ubahSkor(CONFIG.POKET.integriti, 'Wang kutipan disalah guna'); } catch (e3) { /* abai */ } } return { ok: true, jumlah: n, mesej: m };
  }
  /** Baki kempen selepas pilihan raya: bahagian daripada tabung kembali ke tabung (js/pru.js, js/prk.js). Mengubah kes.myr; pulang patch. */
  function bakiKempen(p, a, kes) { var t = Math.min(Number(a && a.tabung) || 0, Number(kes.myr) || 0), x; if (t <= 0) { return {}; } kes.myr -= t; x = get(p); x.tabung += t; return { sumbangan: x }; }
  /** Hukuman jika wang ini dijumpai: { tahun, denda }. */
  function jangka(p) { var Sp = modul('MyPolitikSPRM', 'sprm.js'), s = Sp.getSPRM(p); s.bukti = s.bukti.concat([{ nilai: get(p).tabung, jenis: 'amla' }]); return Sp.hukuman(s, false); }
  function keadaan(p) { var x = get(p); return { tabung: x.tabung, kosProgram: kosProgram(p), sebab: { program: semakGuna(p, 'program'), kempen: semakGuna(p, 'kempen'), parti: semakGuna(p, 'parti'), poket: semakGuna(p, 'poket') }, jumlah: x.jumlah, senarai: JENIS.map(function (d) { return Object.assign({}, d, { nilai: nilai(p, d), sebab: semak(p, d.id) }); }) }; }
  return { CONFIG: CONFIG, JENIS: JENIS, get: get, nilai: nilai, semak: semak, kutip: kutip, guna: guna, semakGuna: semakGuna, bakiKempen: bakiKempen, jangka: jangka, keadaan: keadaan };
});
/* js/sumbangan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/sumbangan-ui.js   (v16.84, baris 325 dan 326)
   Kad Kutipan dana bersih (Tindakan › Media & Aset) dan kad Nama anda (Profil › Peribadi). Atribut: data-sbg, data-nmp.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave, M = W.MyPolitikSumbangan, N = W.MyPolitikNamaPemain; if (!D || !S || !M || !N) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function rm(n) { return 'RM ' + Number(n).toLocaleString('en'); }
  function kad(p) {
    try {
      if (!p || p.tamat) { return ''; } var k = M.keadaan(p);
      return '<section class="card" id="kad-sumbangan"><h2 class="card__title" style="margin:0 0 4px">🤲 Kutipan dana bersih</h2><p class="note">Satu kutipan sebulan. Wang masuk ke tabung kutipan, bukan Dana anda.</p>' + tabung(k) +
        k.senarai.map(function (d) {
          return '<button type="button" class="pdk-o" data-sbg="' + d.id + '"' + (d.sebab ? ' disabled' : '') + '><i aria-hidden="true">' + d.ikon + '</i><span><b>' + d.nama + '</b><small>' + (d.sebab ? '<span>' + esc(d.sebab) + '</span>' : '<span>' + d.ket + '</span>' + (d.integriti ? ' <span>Integriti</span> +' + d.integriti : '') + (d.akar ? ' <span>Akar Umbi</span> +' + d.akar : '') + (d.ip ? ' <span data-i18n-skip>IP +' + d.ip + '</span>' : '')) + '</small></span><em data-i18n-skip style="white-space:nowrap;font-style:normal;text-align:right;margin-left:auto">+' + rm(d.nilai) + '<br>' + d.ap + ' AP</em></button>';
        }).join('') + '<p class="note">Jumlah naik mengikut Reputasi dan jawatan parti.</p>' + (k.jumlah ? '<div class="kv"><span>Jumlah dikutip setakat ini</span><b data-i18n-skip>' + rm(k.jumlah) + '</b></div>' : '') + '</section>';
    } catch (e) { return ''; }
  }
  /** v17.24 (baris 399): tabung kutipan dan cara menggunakannya. */
  function tabung(k) {
    var o = function (id, ikon, nama, nota, kanan) { var e = k.sebab[id]; return '<button type="button" class="pdk-o" data-tbg="' + id + '"' + (e ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + (e ? '<span>' + esc(e) + '</span>' : nota.map(function (z) { return '<span>' + z + '</span>'; }).join(' · ')) + '</small></span>' + (kanan ? '<em data-i18n-skip style="white-space:nowrap;font-style:normal;margin-left:auto">' + kanan + '</em>' : '') + '</button>'; }, P = M.CONFIG;
    return '<div class="kv"><span>Tabung kutipan</span><b data-i18n-skip>' + rm(k.tabung) + '</b></div>' + (k.tabung ? '<p class="kp2-l">Gunakan tabung</p>' + o('program', '🏘️', 'Program kawasan', ['Akar Umbi +' + P.PROGRAM.akar, 'Reputasi +' + P.PROGRAM.reputasi], '−' + rm(k.kosProgram) + '<br>1 AP') + o('kempen', '🗳️', 'Kempen pilihan raya', ['Semua tabung menjadi dana kempen'], '') + o('parti', '🏛️', 'Serah kepada parti', ['Masuk ke dana parti', 'Sokongan AJK +2'], '') + o('poket', '💰', 'Masuk poket sendiri', ['Risiko SPRM +' + P.POKET.risiko, 'Hukuman AMLA lebih berat'], '+' + rm(k.tabung)) + '<p class="kp2-l">Kutip lagi</p>' : '');
  }
  function kadNama(p) {
    if (!p || p.tamat) { return ''; } var e = N.semak(p);
    return '<section class="card" id="kad-nama"><h2 class="card__title" style="margin:0 0 4px">✏️ Nama anda</h2><div class="kv"><span>Nama sekarang</span><b data-i18n-skip data-jenama-skip>' + esc(p.nama) + '</b></div><p class="note">' + (e ? esc(e) : 'Percuma, sekali setiap 12 bulan. Nama dalam struktur parti dan keluarga turut bertukar.') + '</p><button type="button" class="btn btn--sm" data-nmp="tukar"' + (e ? ' disabled' : '') + '>✏️ Tukar nama</button></section>';
  }
  function lapor(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  D.addEventListener('click', async function (ev) {
    var t = ev.target, b = t && t.closest ? t.closest('[data-sbg]') : null, c = t && t.closest ? t.closest('[data-nmp]') : null, g = t && t.closest ? t.closest('[data-tbg]') : null, KU = W.MyPolitikKeluargaUI;
    if (b && !b.disabled) { lapor(M.kutip(b.getAttribute('data-sbg'))); return; }
    if (g && !g.disabled) {
      var id = g.getAttribute('data-tbg'); if (id === 'poket' && U().modal) { var jg = M.jangka(S.loadPlayer()); if (!(await U().modal({ tajuk: '💰 Masuk poket sendiri?', isi: '<p>' + '<span>Ini wang orang ramai. Jika disabitkan di bawah Seksyen 4 AMLA:</span></p><div class="kv"><span>Penjara</span><b><span>' + jg.tahun + ' tahun</span></b></div><div class="kv"><span>Denda</span><b data-i18n-skip>' + rm(jg.denda) + '</b></div><div class="kv"><span>Risiko SPRM</span><b data-i18n-skip>+' + M.CONFIG.POKET.risiko + '</b></div><p class="note">Bukti kekal sehingga wang dipulangkan di Harta › Integriti.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Ambil wang', nilai: true, kelas: 'btn--danger' }] }))) { return; } } lapor(M.guna(id)); return;
    }
    if (c && !c.disabled && KU && KU.mintaNama) { var n = await KU.mintaNama('✏️ Tukar nama', 'Nama penuh anda', S.loadPlayer().nama, null, N.CONFIG.MAKS); if (n !== null) { lapor(N.tukar(n)); } }
  });
  W.NusaSumbanganUI = { kad: kad, kadNama: kadNama };
})(window);
/* js/kawasan.js */
;/* ==========================================================================
   Nusa Politik — js/kawasan.js   (v8.18)
   Peruntukan Kawasan: dana khas bulanan untuk ADUN, Ahli Parlimen dan Menteri.
     - Berasingan daripada Dana peribadi (p.myr). Hanya boleh dibelanjakan untuk projek kawasan.
     - v17.46 (baris 262): jumlah dinaikkan, keutamaan empat kumpulan (sekali setahun), satu projek bulanan, laporan tahunan (80% ke atas: Integriti +2; bawah 50%: Akar Umbi −3).
     - Kerusi pembangkang menerima 40% sahaja (selaras soalan Dewan tentang peruntukan kawasan pembangkang).
     - Menteri / Timbalan Menteri / TPM / PM: tambahan dana projek kementerian (tidak dipengaruhi faktor pembangkang).
     - Baki yang tidak dibelanjakan hangus setiap Januari.
   v8.20: Keluhan Rakyat (1-2 sebulan, maks 4 tertunggak; ADUN / MP sahaja) dan Aktiviti Rakyat (sebulan sekali, 2 AP).
     Keluhan: selesaikan dengan peruntukan, bawa sebagai usul (papan Isu Tempatan / Usul Lokaliti) atau abaikan.
     Tidak dijawab 3 bulan = diabaikan automatik dengan penalti. Menggantikan 3 projek tetap v8.18.
   State: p.kawasan = { baki, akhir, tahun, sejarah, keluhan:[{id,kod,idx}], aktivitiAkhir, kurang }
   ANDAIAN: semua angka ialah penyeimbang simulasi, bukan peruntukan sebenar.
   API: CONFIG, KELUHAN, AKTIVITI, jumlahBulanan(p), ringkasan(p), selesaikan(id), usul(id), abai(id), aktiviti(id), prosesBulan(o)
   v13.23: Dana peribadi (maklum balas pemain, mockup dipersetujui): keluhan (kos x1.2) dan Isu Tempatan (ikut tahap) boleh diselesaikan
     dengan p.myr tanpa usul mesyuarat. 1 AP, had 2 kali sebulan (gabungan). Pembangkang: akar umbi +1 tambahan.
     State: p.danaPeribadi = { kunci:'tahun-bulan', bil }. API: DANA_CFG, statusDana(p), danaKeluhan(id), danaIsu(kod), kosIsu(x).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKawasan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }

  var CONFIG = {
    ADUN: 8000, MP: 20000, MENTERI: 5000,   // v17.46 (baris 262, mockup v18-peruntukan): ADUN 1,500 -> 8,000; MP 3,000 -> 20,000
    LAPOR: { baik: 0.8, integriti: 2, buruk: 0.5, akar: -3, bulan: 6 }, KUMPULAN: { infra: 'Infrastruktur', kebajikan: 'Kebajikan', didik: 'Pendidikan', sukan: 'Sukan dan belia' }, AGIH: { infra: 40, kebajikan: 30, didik: 20, sukan: 10 }, LANGKAH: 10, ASAS: 0.7,
    PEMBANGKANG: 0.4, AP: 1,
    TAHAP_MENTERI: ['TIMBALAN_MENTERI', 'MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI']
  };
  var KELUHAN = [
    { kod: 'jalan_berlubang', ikon: '🛣️', tajuk: 'Jalan kampung berlubang', penerangan: 'Penduduk mengadu jalan masuk ke kawasan perumahan berlubang dan bahaya waktu malam.', kos: 800, tahap: 2 },
    { kod: 'air_terputus', ikon: '🚰', tajuk: 'Bekalan air kerap terputus', penerangan: 'Beberapa lorong tidak mendapat air selama dua hari berturut-turut.', kos: 1500, tahap: 3 },
    { kod: 'longkang_tersumbat', ikon: '🌊', tajuk: 'Longkang tersumbat', penerangan: 'Hujan lebat menyebabkan air bertakung di hadapan rumah penduduk.', kos: 500, tahap: 2 },
    { kod: 'lampu_jalan', ikon: '💡', tajuk: 'Lampu jalan rosak', penerangan: 'Lampu jalan di taman perumahan tidak menyala dan kes kecurian mula meningkat.', kos: 500, tahap: 1 },
    { kod: 'dewan_usang', ikon: '🏛️', tajuk: 'Dewan serbaguna usang', penerangan: 'Bumbung dewan komuniti bocor dan tidak selamat untuk majlis kenduri.', kos: 1000, tahap: 1 },
    { kod: 'kerja_belia', ikon: '🧑‍💼', tajuk: 'Belia sukar mendapat pekerjaan', penerangan: 'Ramai anak muda menganggur sejak kilang berhampiran mengurangkan pekerja.', kos: 1200, tahap: 3 },
    /* v16.46 (baris 156): kaw = jenis kawasan sahaja; bila = bulan sahaja */
    { kod: 'sampah_lewat', ikon: '🗑️', tajuk: 'Sampah lewat dikutip', penerangan: 'Lori sampah tidak datang tiga hari dan bau mula mengganggu penduduk.', kos: 600, tahap: 2 },
    { kod: 'kucing_anjing', ikon: '🐕', tajuk: 'Anjing liar berkeliaran', penerangan: 'Ibu bapa bimbang tentang keselamatan anak yang berjalan ke sekolah.', kos: 500, tahap: 1 },
    { kod: 'pasar_bocor', ikon: '🏪', tajuk: 'Bumbung pasar bocor', penerangan: 'Peniaga kerugian kerana barang jualan basah setiap kali hujan.', kos: 1100, tahap: 2 },
    { kod: 'klinik_sesak', ikon: '🩺', tajuk: 'Klinik terlalu sesak', penerangan: 'Warga emas menunggu lebih empat jam untuk mendapatkan rawatan.', kos: 1400, tahap: 3 },
    { kod: 'padang_semak', ikon: '⚽', tajuk: 'Padang bola ditumbuhi semak', penerangan: 'Pasukan belia tiada tempat berlatih sejak padang tidak diselenggara.', kos: 700, tahap: 1 },
    { kod: 'oku_laluan', ikon: '♿', tajuk: 'Tiada laluan untuk OKU', penerangan: 'Pengguna kerusi roda sukar masuk ke pejabat awam dan surau.', kos: 900, tahap: 2 },
    { kod: 'sekolah_kantin', ikon: '🏫', tajuk: 'Tandas sekolah rosak', penerangan: 'Persatuan ibu bapa meminta tandas murid dibaiki sebelum cuti penggal.', kos: 1000, tahap: 2 },
    { kod: 'lif_rosak', ikon: '🛗', tajuk: 'Lif pangsapuri rosak', penerangan: 'Penghuni tingkat 15 terpaksa menggunakan tangga selama dua minggu.', kos: 1600, tahap: 3, kaw: 'URBAN' },
    { kod: 'parkir_sesak', ikon: '🅿️', tajuk: 'Parkir bertindih di taman', penerangan: 'Ambulans tidak dapat masuk kerana kereta diletakkan di kedua-dua bahu jalan.', kos: 700, tahap: 2, kaw: 'URBAN' },
    { kod: 'gerai_penjaja', ikon: '🍢', tajuk: 'Penjaja diminta berpindah', penerangan: 'Penjaja kecil meminta tapak baharu sebelum gerai lama dirobohkan.', kos: 1200, tahap: 2, kaw: 'URBAN' },
    { kod: 'gajah_kebun', ikon: '🐘', tajuk: 'Gajah merosakkan kebun', penerangan: 'Pekebun kehilangan hasil dan meminta pagar elektrik dibina.', kos: 1500, tahap: 3, kaw: 'RURAL' },
    { kod: 'talian_internet', ikon: '📶', tajuk: 'Tiada liputan internet', penerangan: 'Murid memanjat bukit untuk menghantar kerja sekolah dalam talian.', kos: 1300, tahap: 3, kaw: 'RURAL' },
    { kod: 'harga_getah', ikon: '🌳', tajuk: 'Pekebun kecil terhimpit', penerangan: 'Harga hasil jatuh dan pekebun meminta bantuan baja.', kos: 1200, tahap: 2, kaw: 'RURAL' },
    { kod: 'jambatan_gantung', ikon: '🌉', tajuk: 'Jambatan gantung uzur', penerangan: 'Papan jambatan reput dan penduduk bimbang menggunakannya waktu malam.', kos: 1500, tahap: 3, kaw: 'RURAL' },
    { kod: 'banjir_kilat', ikon: '🌧️', tajuk: 'Rumah dinaiki air', penerangan: 'Hujan monsun menenggelamkan beberapa lorong dan penduduk memerlukan bantuan segera.', kos: 1600, tahap: 3, bila: [11, 12, 1] },
    { kod: 'jerebu_topeng', ikon: '🌫️', tajuk: 'Udara berjerebu', penerangan: 'Penduduk meminta topeng muka dan penapis udara untuk pusat jagaan.', kos: 800, tahap: 2, bila: [7, 8, 9] },
    { kod: 'denggi', ikon: '🦟', tajuk: 'Kes denggi meningkat', penerangan: 'Penduduk meminta semburan nyamuk dan gotong-royong segera.', kos: 900, tahap: 3 }
  ];
  var KELUHAN_CFG = { SELESAI: { ip: 20, akarUmbi: 3 }, ABAI: { akarUmbi: -2 }, LUPUT: { bulan: 3, akarUmbi: -4, reputasi: -1 }, MAKS: 4, AP: 1 };
  var AKTIVITI = [
    { id: 'gotong', ikon: '🤝', nama: 'Gotong-royong kampung', kos: 400, ip: 10, akarUmbi: 4 },
    { id: 'kesihatan', ikon: '🩺', nama: 'Program kesihatan percuma', kos: 700, ip: 18, akarUmbi: 3, reputasi: 1 },
    { id: 'kenduri', ikon: '🍛', nama: 'Jamuan / kenduri', kos: 600, ip: 12, akarUmbi: 5, penentang: 2 },
    { id: 'tuisyen', ikon: '📚', nama: 'Kelas tuisyen percuma', kos: 500, ip: 10, akarUmbi: 4 },
    { id: 'dialog', ikon: '🗣️', nama: 'Dialog bersama rakyat', kos: 300, ip: 6, akarUmbi: 0, kurang: 1 }
  ];
  /* v17.46: projek bulanan (projek besar: js/projek-kawasan.js), satu sebulan. kump = kumpulan keutamaan; kesan x (0.7 + bahagian kumpulan) */
  var PROJEK = [
    { id: 'jalan', kump: 'infra', ikon: '🛣️', nama: 'Turap jalan kampung', kos: 18000, ip: 25, akar: 4 },
    { id: 'lampu', kump: 'infra', ikon: '💡', nama: '20 lampu jalan', kos: 8000, ip: 12, akar: 2 },
    { id: 'warga', kump: 'kebajikan', ikon: '🧓', nama: 'Pusat aktiviti warga emas', kos: 15000, ip: 20, akar: 3 },
    { id: 'komputer', kump: 'didik', ikon: '💻', nama: 'Bilik komputer sekolah', kos: 12000, ip: 16, akar: 2, belia: 2 },
    { id: 'futsal', kump: 'sukan', ikon: '🏟️', nama: 'Gelanggang futsal', kos: 30000, ip: 30, belia: 5 }
  ];
  var PROJEK_AP = 1;
  var AKTIVITI_AP = 2;
  var DANA_CFG = { GANDA: 1.2, HAD: 2, AP: 1, KELUHAN: { ip: 15, akarUmbi: 3, reputasi: 1 }, ISU: { ip: 10, akarUmbi: 2, reputasi: 1 },
    KOS_ISU: { 1: 600, 2: 1000, 3: 1800 }, PEMBANGKANG: { akarUmbi: 1 } };
  function cariKeluhan(kod) { return KELUHAN.filter(function (x) { return x.kod === kod; })[0] || null; }

  function dasar() { return { baki: 0, akhir: '', tahun: 0, sejarah: [], keluhan: [], aktivitiAkhir: '', kurang: 0 }; }
  function getKawasan(p) {
    var k = p && p.kawasan && typeof p.kawasan === 'object' ? p.kawasan : {}, o = dasar();
    o.baki = Math.max(0, Math.round(Number(k.baki) || 0)); o.akhir = String(k.akhir || ''); o.tahun = Number(k.tahun) || 0;
    o.sejarah = Array.isArray(k.sejarah) ? k.sejarah.slice(-10) : [];
    o.keluhan = Array.isArray(k.keluhan) ? k.keluhan.filter(function (x) { return x && cariKeluhan(x.kod); }).map(function (x) { return { id: String(x.id), kod: x.kod, idx: Number(x.idx) || 0 }; }) : [];
    o.terima = Math.max(0, Number(k.terima) || 0); o.belanja = Math.max(0, Number(k.belanja) || 0); o.bil = Math.max(0, Number(k.bil) || 0); o.projekAkhir = String(k.projekAkhir || ''); o.agihTahun = Number(k.agihTahun) || 0; o.lapor = k.lapor && typeof k.lapor === 'object' ? k.lapor : null;   // v17.46
    o.agih = Object.assign({}, CONFIG.AGIH); if (k.agih && Object.keys(CONFIG.AGIH).reduce(function (a, z) { return a + (Number(k.agih[z]) || 0); }, 0) === 100) { Object.keys(CONFIG.AGIH).forEach(function (z) { o.agih[z] = Number(k.agih[z]) || 0; }); }
    o.aktivitiAkhir = String(k.aktivitiAkhir || ''); o.kurang = Math.max(0, Math.round(Number(k.kurang) || 0));
    return o;
  }

  /** Jumlah bulanan + butiran. Kerusi pembangkang x0.4 (ikut status.kerajaan). */
  function jumlahBulanan(p) {
    var Pr = PR(), butiran = [], jumlah = 0, K = KB(), kb = K && K.getKabinet ? K.getKabinet(p) : null;
    var st = Pr && Pr.semuaStatus ? Pr.semuaStatus(p) : [];
    [['ADUN', 'Peruntukan Kawasan ADUN', CONFIG.ADUN], ['MP', 'Peruntukan Kawasan Ahli Parlimen', CONFIG.MP]].forEach(function (x) {
      var s = st.filter(function (y) { return y.jenis === x[0]; })[0]; if (!s) { return; }
      var f = s.kerajaan === false ? CONFIG.PEMBANGKANG : 1, n = Math.round(x[2] * f);
      butiran.push({ nama: x[1] + (f < 1 ? ' (pembangkang)' : ''), jumlah: n }); jumlah += n;
    });
    if (kb && kb.hasGovernmentRole && CONFIG.TAHAP_MENTERI.indexOf(kb.roleLevel) >= 0) { butiran.push({ nama: 'Dana projek kementerian', jumlah: CONFIG.MENTERI }); jumlah += CONFIG.MENTERI; }
    return { jumlah: jumlah, butiran: butiran };
  }
  function aktif(p) { return jumlahBulanan(p).jumlah > 0; }

  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function adaKerusi(p) { var Pr = PR(); return !!(Pr && Pr.semuaStatus && Pr.semuaStatus(p).length); }
  function kunciBulan(p) { return p.tahun + '-' + p.bulan; }

  function ringkasan(p) {
    var k = getKawasan(p), j = jumlahBulanan(p), ap = Number(p && p.ap) || 0, kini = idx(p), kerusi = adaKerusi(p);
    return { aktif: j.jumlah > 0, kerusi: kerusi, bulanan: j.jumlah, butiran: j.butiran, baki: k.baki,
      keluhan: k.keluhan.map(function (x) {
        var d = cariKeluhan(x.kod), umur = Math.max(0, kini - x.idx), sebabP = k.baki < d.kos ? 'Baki peruntukan tidak mencukupi (perlu ' + rm(d.kos) + ').' : ap < KELUHAN_CFG.AP ? 'AP tidak mencukupi.' : '';
        return { id: x.id, kod: d.kod, ikon: d.ikon, tajuk: d.tajuk, penerangan: d.penerangan, kos: d.kos, umur: umur, baki: Math.max(0, KELUHAN_CFG.LUPUT.bulan - umur), bolehSelesai: !sebabP, sebabSelesai: sebabP, bolehUsul: ap >= KELUHAN_CFG.AP,
          kosDana: kosDana(p, kosKeluhanDana(d)), dana: statusDana(p, kosKeluhanDana(d)) };
      }),
      aktiviti: AKTIVITI.map(function (x) {
        var sebab = k.aktivitiAkhir === kunciBulan(p) ? 'Aktiviti rakyat sudah dibuat bulan ini.' : k.baki < x.kos ? 'Baki peruntukan tidak mencukupi (perlu ' + rm(x.kos) + ').' : ap < AKTIVITI_AP ? 'AP tidak mencukupi.' : '';
        return Object.assign({}, x, { boleh: !sebab, sebab: sebab });
      }), apAktiviti: AKTIVITI_AP, apKeluhan: KELUHAN_CFG.AP,
      agih: Object.keys(CONFIG.KUMPULAN).map(function (z) { return { id: z, nama: CONFIG.KUMPULAN[z], n: k.agih[z] }; }), agihBoleh: k.agihTahun !== parseInt(p.tahun, 10), terima: k.terima, belanja: k.belanja, lapor: k.lapor,
      projek: PROJEK.map(function (x) { var f = kesanProjek(k, x), s = semakProjek(p, k, x); return { id: x.id, ikon: x.ikon, nama: x.nama, kump: CONFIG.KUMPULAN[x.kump], kos: x.kos, ip: f.ip, akar: f.akar, belia: f.belia, boleh: !s, sebab: s }; }), apProjek: PROJEK_AP };
  }

  /* ---------- v17.46 (baris 262): keutamaan, projek besar dan laporan tahunan ---------- */
  function kesanProjek(k, x) { var f = CONFIG.ASAS + k.agih[x.kump] / 100, n = function (v) { return v ? Math.max(1, Math.round(v * f)) : 0; }; return { ip: n(x.ip), akar: n(x.akar), belia: n(x.belia) }; }
  function semakProjek(p, k, x) { return k.projekAkhir === kunciBulan(p) ? 'Satu projek bulanan sahaja sebulan.' : k.baki < x.kos ? 'Baki peruntukan tidak mencukupi (perlu ' + rm(x.kos) + ').' : (Number(p.ap) || 0) < PROJEK_AP ? 'AP tidak mencukupi.' : ''; }
  function projekBesar(id) {
    var c = sedia(), x = PROJEK.filter(function (y) { return y.id === id; })[0]; if (c.ralat) { return { ok: false, ralat: c.ralat }; } if (!x) { return { ok: false, ralat: 'Projek tidak sah.' }; } var e = semakProjek(c.p, c.k, x); if (e) { return { ok: false, ralat: e }; }
    var f = kesanProjek(c.k, x), patch = { kawasan: c.k }, ks = { ap: -PROJEK_AP, ip: f.ip }, M = f.belia ? modul('MyPolitikMedia', 'media.js') : null; c.k.baki -= x.kos; c.k.belanja += x.kos; c.k.projekAkhir = kunciBulan(c.p); catat(c.k, c.p, 'projek', x.id);
    if (f.akar) { ks.kesetiaan = { akarUmbi: f.akar }; } if (M && M.getMedia) { var d = JSON.parse(JSON.stringify(M.getMedia(c.p))); d.belia = Math.max(0, Math.min(100, (Number(d.belia) || 0) + f.belia)); patch.media = d; }
    var r = c.Sv.applyEffects(ks, { kiraTindakan: false, patch: patch, log: { tindakan: 'kawasan_projek', nama: 'Projek kawasan: ' + x.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: x.nama + ' siap: −' + rm(x.kos) + ' peruntukan' + (f.akar ? ', Akar Umbi +' + f.akar : '') + (f.belia ? ', Sokongan Belia +' + f.belia : '') + '.' } : { ok: false, ralat: r.ralat || 'Gagal.' };
  }
  /** Tetapkan keutamaan (jumlah 100, langkah 10). Sekali setahun. */
  function tetapAgih(a) {
    var c = sedia(), t = 0, ok = true; if (c.ralat) { return { ok: false, ralat: c.ralat }; } if (c.k.agihTahun === parseInt(c.p.tahun, 10)) { return { ok: false, ralat: 'Keutamaan tahun ini sudah ditetapkan.' }; }
    Object.keys(CONFIG.AGIH).forEach(function (z) { var v = Number(a && a[z]); if (!(v >= 0) || v % CONFIG.LANGKAH) { ok = false; } t += v; }); if (!ok || t !== 100) { return { ok: false, ralat: 'Jumlah mesti 100%.' }; }
    c.k.agih = {}; Object.keys(CONFIG.AGIH).forEach(function (z) { c.k.agih[z] = Number(a[z]); }); c.k.agihTahun = parseInt(c.p.tahun, 10); var r = c.Sv.applyEffects({}, { kiraTindakan: false, patch: { kawasan: c.k }, log: { tindakan: 'kawasan_agih', nama: 'Keutamaan peruntukan kawasan ditetapkan', peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: 'Keutamaan peruntukan disimpan untuk tahun ini.' } : { ok: false, ralat: r.ralat || 'Gagal.' };
  }
  function sedia() {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p || p.tamat) { return { ralat: 'Tiada profil pemain.' }; }
    if (!aktif(p)) { return { ralat: 'Anda tidak mempunyai peruntukan kawasan.' }; }
    return { Sv: Sv, p: p, k: getKawasan(p) };
  }
  function cariK(k, id) { return k.keluhan.filter(function (x) { return x.id === id; })[0] || null; }
  function buang(k, id) { k.keluhan = k.keluhan.filter(function (x) { return x.id !== id; }); }
  function catat(k, p, jenis, kod) { k.sejarah = k.sejarah.concat([{ jenis: jenis, kod: kod, tahun: p.tahun, bulan: p.bulan }]).slice(-10); }

  /* ---------- v13.23: Dana peribadi ---------- */
  function pembangkang(p) {
    var Pr = PR(), st = Pr && Pr.semuaStatus ? Pr.semuaStatus(p) : [];
    if (st.some(function (x) { return x && x.kerajaan === false; })) { return true; }
    return !!(p && p.kerusiNasional && typeof p.kerusiNasional === 'object' && p.kerusiNasional.kerajaan === false);
  }
  function kosDana(p, n) { var Sv = S(); return Sv && Sv.kosSebenar ? Sv.kosSebenar(p, n) : n; }
  function kosKeluhanDana(d) { return Math.round(d.kos * DANA_CFG.GANDA); }
  function kosIsu(x) { var t = parseInt(x && x.tahap, 10); return DANA_CFG.KOS_ISU[t >= 1 && t <= 3 ? t : 2]; }
  function bilDana(p) { var d = p && p.danaPeribadi; return d && d.kunci === kunciBulan(p) ? Math.max(0, Number(d.bil) || 0) : 0; }
  /** Status asas: { boleh, sebab, baki } (had bulanan dan AP; dana disemak oleh pemanggil). */
  function statusDana(p, kos) {
    var baki = DANA_CFG.HAD - bilDana(p), sebab = '';
    if (baki <= 0) { sebab = 'Had dana peribadi bulan ini sudah dicapai (' + DANA_CFG.HAD + ' kali).'; }
    else if ((Number(p && p.ap) || 0) < DANA_CFG.AP) { sebab = 'AP tidak mencukupi.'; }
    else if (kos != null && (Number(p && p.myr) || 0) < kosDana(p, kos)) { sebab = 'Dana peribadi tidak mencukupi (perlu ' + rm(kosDana(p, kos)) + ').'; }
    return { boleh: !sebab, sebab: sebab, baki: Math.max(0, baki), pembangkang: pembangkang(p) };
  }
  function kesanDana(p, C, kos) {
    var au = C.akarUmbi + (pembangkang(p) ? DANA_CFG.PEMBANGKANG.akarUmbi : 0);
    return { kesan: { ap: -DANA_CFG.AP, myr: -kos, ip: C.ip, reputasi: C.reputasi, kesetiaan: { akarUmbi: au } }, au: au,
      dp: { kunci: kunciBulan(p), bil: bilDana(p) + 1 } };
  }
  function mesejDana(p, tajuk, C, k) { return tajuk + ' diselesaikan dengan dana peribadi (' + rm(kosDana(p, -k.kesan.myr)) + '): +' + C.ip + ' IP, +' + k.au + ' sokongan akar umbi, Reputasi +' + C.reputasi + '.'; }
  /** Selesaikan keluhan (Keluhan Rakyat) dengan dana peribadi. */
  function danaKeluhan(id) {
    var c = sedia(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var x = cariK(c.k, id), d = x && cariKeluhan(x.kod); if (!d) { return { ok: false, ralat: 'Keluhan tidak ditemui.' }; }
    var kos = kosKeluhanDana(d), st = statusDana(c.p, kos); if (!st.boleh) { return { ok: false, ralat: st.sebab }; }
    buang(c.k, id); catat(c.k, c.p, 'dana', d.kod);
    var k = kesanDana(c.p, DANA_CFG.KELUHAN, kos);
    var r = c.Sv.applyEffects(k.kesan, { kiraTindakan: false, patch: { kawasan: c.k, danaPeribadi: k.dp }, log: { tindakan: 'kawasan_dana', nama: 'Keluhan diselesaikan dengan dana peribadi: ' + d.tajuk, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: mesejDana(c.p, d.tajuk, DANA_CFG.KELUHAN, k) } : { ok: false, ralat: r.ralat || 'Gagal.' };
  }
  /** Selesaikan Isu Tempatan (papan p.isu) dengan dana peribadi; semua pemain. */
  function danaIsu(kod) {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p || p.tamat) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var isu = Array.isArray(p.isu) ? p.isu.slice() : [], ix = -1;
    isu.forEach(function (x, n) { if (ix < 0 && x && x.kod === kod && !x.selesai) { ix = n; } });
    if (ix < 0) { return { ok: false, ralat: 'Isu tidak ditemui atau sudah selesai.' }; }
    var x = isu[ix], kos = kosIsu(x), st = statusDana(p, kos); if (!st.boleh) { return { ok: false, ralat: st.sebab }; }
    isu[ix] = Object.assign({}, x, { selesai: true, cara: 'dana_peribadi', selesaiTahun: p.tahun, selesaiBulan: p.bulan });
    var k = kesanDana(p, DANA_CFG.ISU, kos);
    var r = Sv.applyEffects(k.kesan, { kiraTindakan: false, patch: { isu: isu, danaPeribadi: k.dp }, log: { tindakan: 'isu_dana', nama: 'Isu Tempatan diselesaikan dengan dana peribadi: ' + x.tajuk, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: mesejDana(p, x.tajuk, DANA_CFG.ISU, k) } : { ok: false, ralat: r.ralat || 'Gagal.' };
  }

  /** Selesaikan keluhan dengan Peruntukan Kawasan. */
  function selesaikan(id) {
    var c = sedia(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var x = cariK(c.k, id), d = x && cariKeluhan(x.kod); if (!d) { return { ok: false, ralat: 'Keluhan tidak ditemui.' }; }
    if (c.k.baki < d.kos) { return { ok: false, ralat: 'Baki peruntukan tidak mencukupi (perlu ' + rm(d.kos) + ').' }; }
    if ((Number(c.p.ap) || 0) < KELUHAN_CFG.AP) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    c.k.baki -= d.kos; c.k.belanja += d.kos; buang(c.k, id); catat(c.k, c.p, 'selesai', d.kod);
    var r = c.Sv.applyEffects({ ap: -KELUHAN_CFG.AP, ip: KELUHAN_CFG.SELESAI.ip, kesetiaan: { akarUmbi: KELUHAN_CFG.SELESAI.akarUmbi } }, { kiraTindakan: false, patch: { kawasan: c.k }, log: { tindakan: 'kawasan_selesai', nama: 'Keluhan diselesaikan: ' + d.tajuk, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: d.tajuk + ' diselesaikan: -' + rm(d.kos) + ' peruntukan, +' + KELUHAN_CFG.SELESAI.ip + ' IP, +' + KELUHAN_CFG.SELESAI.akarUmbi + ' sokongan akar umbi.' } : { ok: false, ralat: r.ralat || 'Gagal.' };
  }
  /** Bawa sebagai usul: isu dicatat di papan Isu Tempatan (agenda Usul Lokaliti). */
  function usul(id) {
    var c = sedia(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var x = cariK(c.k, id), d = x && cariKeluhan(x.kod); if (!d) { return { ok: false, ralat: 'Keluhan tidak ditemui.' }; }
    if ((Number(c.p.ap) || 0) < KELUHAN_CFG.AP) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var isu = Array.isArray(c.p.isu) ? c.p.isu.slice() : [], ada = isu.some(function (i) { return i && i.kod === d.kod && !i.selesai; });
    if (!ada) { isu.push({ id: d.kod + '-' + c.p.tahun + '-' + c.p.bulan, kod: d.kod, tajuk: d.tajuk, penerangan: d.penerangan, tahap: d.tahap, lokasi: c.p.cawangan, dicatat: new Date().toISOString(), selesai: false, sumber: 'keluhan' }); }
    buang(c.k, id); catat(c.k, c.p, 'usul', d.kod);
    var r = c.Sv.applyEffects({ ap: -KELUHAN_CFG.AP }, { kiraTindakan: false, patch: { kawasan: c.k, isu: isu }, log: { tindakan: 'kawasan_usul', nama: 'Keluhan dibawa sebagai usul: ' + d.tajuk, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: d.tajuk + ' dicatat di papan Isu Tempatan dan akan dibawa sebagai usul di mesyuarat.' } : { ok: false, ralat: r.ralat || 'Gagal.' };
  }
  function abai(id) {
    var c = sedia(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var x = cariK(c.k, id), d = x && cariKeluhan(x.kod); if (!d) { return { ok: false, ralat: 'Keluhan tidak ditemui.' }; }
    buang(c.k, id); catat(c.k, c.p, 'abai', d.kod);
    var r = c.Sv.applyEffects({ kesetiaan: { akarUmbi: KELUHAN_CFG.ABAI.akarUmbi } }, { kiraTindakan: false, patch: { kawasan: c.k }, log: { tindakan: 'kawasan_abai', nama: 'Keluhan diabaikan: ' + d.tajuk, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: d.tajuk + ' diabaikan. Sokongan akar umbi ' + KELUHAN_CFG.ABAI.akarUmbi + '.' } : { ok: false, ralat: r.ralat || 'Gagal.' };
  }
  /** Aktiviti rakyat: sekali sebulan. */
  function aktivitiRakyat(id) {
    var c = sedia(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = AKTIVITI.filter(function (y) { return y.id === id; })[0]; if (!a) { return { ok: false, ralat: 'Aktiviti tidak sah.' }; }
    if (c.k.aktivitiAkhir === kunciBulan(c.p)) { return { ok: false, ralat: 'Aktiviti rakyat sudah dibuat bulan ini.' }; }
    if (c.k.baki < a.kos) { return { ok: false, ralat: 'Baki peruntukan tidak mencukupi (perlu ' + rm(a.kos) + ').' }; }
    if ((Number(c.p.ap) || 0) < AKTIVITI_AP) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    c.k.baki -= a.kos; c.k.belanja += a.kos; c.k.aktivitiAkhir = kunciBulan(c.p); if (a.kurang) { c.k.kurang += a.kurang; } catat(c.k, c.p, 'aktiviti', a.id);
    var ks = { ap: -AKTIVITI_AP, ip: a.ip, kesetiaan: {} }; if (a.akarUmbi) { ks.kesetiaan.akarUmbi = a.akarUmbi; } if (a.penentang) { ks.kesetiaan.penentang = a.penentang; } if (a.reputasi) { ks.reputasi = a.reputasi; }
    var r = c.Sv.applyEffects(ks, { kiraTindakan: false, patch: { kawasan: c.k }, log: { tindakan: 'kawasan_aktiviti', nama: 'Aktiviti rakyat: ' + a.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: a.nama + ': -' + rm(a.kos) + ' peruntukan, +' + a.ip + ' IP' + (a.akarUmbi ? ', +' + a.akarUmbi + ' sokongan akar umbi.' : '.') } : { ok: false, ralat: r.ralat || 'Gagal.' };
  }

  /** Bulanan: tambah peruntukan (hangus Januari), keluhan baharu, keluhan luput. Sekali sebulan. */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var k = getKawasan(p), kunci = kunciBulan(p);
    if (k.akhir === kunci) { return { peristiwa: ev }; }
    var j = jumlahBulanan(p), kes = {}, kini = idx(p);
    if (Number(p.bulan) === 1 && k.tahun !== p.tahun) {   // v17.46: laporan tahunan sebelum baki hangus
      var Lp = CONFIG.LAPOR; if (k.bil >= Lp.bulan && k.terima > 0 && adaKerusi(p)) {
        var kd = Math.min(1, k.belanja / k.terima), pct = Math.round(kd * 100); k.lapor = { tahun: p.tahun - 1, terima: k.terima, belanja: k.belanja, pct: pct };
        if (kd >= Lp.baik) { var IGk = modul('MyPolitikIntegriti', 'integriti.js'); if (IGk && IGk.ubahSkor) { IGk.ubahSkor(Lp.integriti, 'Laporan peruntukan kawasan'); } } else if (kd < Lp.buruk) { kes.kesetiaan = { akarUmbi: Lp.akar }; }
        ev.push({ jenis: 'kawasan_lapor', mesej: '📑 Laporan peruntukan ' + (p.tahun - 1) + ': ' + pct + '% dibelanjakan.' + (kd >= Lp.baik ? ' Integriti +' + Lp.integriti + '.' : kd < Lp.buruk ? ' Penduduk merungut: Akar Umbi ' + Lp.akar + '.' : '') });
      }
      k.baki = 0; k.terima = 0; k.belanja = 0; k.bil = 0;
    }
    k.tahun = p.tahun; k.akhir = kunci; k.baki += j.jumlah; k.terima += j.jumlah; if (j.jumlah) { k.bil++; }
    if (!adaKerusi(p)) { k.keluhan = []; }
    else {
      var luput = k.keluhan.filter(function (x) { return kini - x.idx >= KELUHAN_CFG.LUPUT.bulan; });
      if (luput.length) {
        k.keluhan = k.keluhan.filter(function (x) { return luput.indexOf(x) < 0; });
        kes.kesetiaan = { akarUmbi: KELUHAN_CFG.LUPUT.akarUmbi * luput.length + (kes.kesetiaan ? kes.kesetiaan.akarUmbi : 0) }; kes.reputasi = KELUHAN_CFG.LUPUT.reputasi * luput.length;
        ev.push({ jenis: 'kawasan_luput', mesej: luput.length + ' keluhan rakyat tidak dijawab 3 bulan dan diabaikan. Sokongan akar umbi ' + (KELUHAN_CFG.LUPUT.akarUmbi * luput.length) + ', Reputasi ' + (KELUHAN_CFG.LUPUT.reputasi * luput.length) + '.' });
      }
      var rg = (o && o.rng) || Sv.rngBerbenih(String(p.id) + '|keluhan|' + kunci), n = Math.max(0, (rg() < 0.5 ? 1 : 2) - k.kurang);
      k.kurang = 0; n = Math.min(n, KELUHAN_CFG.MAKS - k.keluhan.length);
      var ada = {}, bln = parseInt(p.bulan, 10), Pk = PR(), kaw = ''; try { kaw = Pk.profilKawasan(p); } catch (e) { kaw = ''; }
      k.sejarah.slice(-4).forEach(function (x) { ada[x.kod] = true; });                          // tidak berulang serta-merta
      k.keluhan.forEach(function (x) { ada[x.kod] = true; });
      for (var i = 0; i < n; i++) {
        var kolam = KELUHAN.filter(function (d) { return !ada[d.kod] && (!d.kaw || d.kaw === kaw) && (!d.bila || d.bila.indexOf(bln) >= 0); }); if (!kolam.length) { break; }
        var d = kolam[Math.floor(rg() * kolam.length)]; ada[d.kod] = true;
        k.keluhan.push({ id: d.kod + '-' + kunci, kod: d.kod, idx: kini });
      }
      if (n > 0) { ev.push({ jenis: 'kawasan_keluhan', mesej: 'Rakyat membawa keluhan baharu. Semak kad Keluhan Rakyat di tab Tindakan.' }); }
    }
    var r = Sv.applyEffects(kes, { kiraTindakan: false, tanpaKesukaran: true, patch: { kawasan: k } });
    if (r.ok && j.jumlah) { ev.push({ jenis: 'kawasan_bulanan', mesej: 'Peruntukan Kawasan bulan ini: +' + rm(j.jumlah) + ' (baki ' + rm(k.baki) + ').' }); }
    return { peristiwa: ev };
  }

  return { CONFIG: CONFIG, KELUHAN: KELUHAN, KELUHAN_CFG: KELUHAN_CFG, AKTIVITI: AKTIVITI, getKawasan: getKawasan, jumlahBulanan: jumlahBulanan, ringkasan: ringkasan, selesaikan: selesaikan, usul: usul, abai: abai, aktiviti: aktivitiRakyat, PROJEK: PROJEK, projekBesar: projekBesar, tetapAgih: tetapAgih, prosesBulan: prosesBulan,
    DANA_CFG: DANA_CFG, statusDana: statusDana, danaKeluhan: danaKeluhan, danaIsu: danaIsu, kosIsu: kosIsu, kosDana: kosDana };
});
/* js/kawasan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/kawasan-ui.js   (v8.18, v8.20, v13.23)
   Kad "Peruntukan Kawasan", "Keluhan Rakyat" dan "Aktiviti Rakyat" di tab Tindakan. Bergantung pada js/kawasan.js dan W.NusaUI (esc).
   ========================================================================== */
(function (W) {
  'use strict';
  var KW = W.MyPolitikKawasan;
  if (!KW) { return; }
  function esc(s) { return W.NusaUI ? W.NusaUI.esc(s) : String(s); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }
  function btn(act, id, label, boleh, sebab, kelas) {
    return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + (boleh ? '' : ' is-off') + '" data-act="' + act + '" data-id="' + esc(id) + '"' + (boleh ? '' : ' disabled title="' + esc(sebab || '') + '"') + '>' + label + '</button> ';
  }

  /* v17.46 (baris 262): keutamaan, laporan tahunan dan projek bulanan */
  var draf = null;
  function agih(r) {
    var b = r.agihBoleh, a = {}, j = 0; r.agih.forEach(function (z) { a[z.id] = b && draf ? draf[z.id] : z.n; j += a[z.id]; });
    return '<details class="kwp-ag"' + (draf ? ' open' : '') + '><summary>🧮 <span>Keutamaan anda</span></summary>' + r.agih.map(function (z) { return '<div class="kwp-b"><span>' + esc(z.nama) + '</span>' + (b ? '<button type="button" class="btn btn--sm" data-kwn="tolak:' + z.id + '" aria-label="Kurangkan"' + (a[z.id] < 10 ? ' disabled' : '') + '>−</button>' : '') + '<b>' + a[z.id] + '%</b>' + (b ? '<button type="button" class="btn btn--sm" data-kwn="tambah:' + z.id + '" aria-label="Tambah"' + (j >= 100 ? ' disabled' : '') + '>+</button>' : '') + '</div>'; }).join('') +
      '<p class="note" style="font-size:.78rem">Keutamaan tinggi: kesan projek dalam kumpulan itu lebih besar. Ditetapkan sekali setahun.</p>' + (b ? '<button type="button" class="btn btn--sm btn--gold" data-kwn="simpan"' + (j === 100 ? '' : ' disabled') + '>' + (j === 100 ? 'Simpan keutamaan' : 'Baki ' + (100 - j) + '%') + '</button>' : '') + '</details>';
  }
  function lapor(r) {
    var pc = r.terima ? Math.min(100, Math.round(r.belanja / r.terima * 100)) : 0, L = KW.CONFIG.LAPOR;
    return '<h3 style="margin:12px 0 2px;font-size:.95rem">📑 <span>Laporan tahun ini</span></h3><div class="kv"><span>Diterima</span><b>' + rm(r.terima) + '</b></div><div class="kv"><span>Dibelanja</span><b>' + rm(r.belanja) + ' · ' + pc + '%</b></div>' + (r.lapor ? '<div class="kv"><span>Tahun lepas</span><b>' + r.lapor.pct + '%</b></div>' : '') +
      '<p class="note" style="font-size:.78rem">' + L.baik * 100 + '% ke atas: Integriti +' + L.integriti + '. Bawah ' + L.buruk * 100 + '%: Akar Umbi ' + L.akar + '.</p>';
  }
  function projek(r) {
    return '<section class="card" id="kad-projek-bulanan"><h2 class="card__title" style="margin:0 0 4px">🔧 <span>Projek bulanan</span></h2><p class="note" style="font-size:.78rem">Satu projek sebulan, ' + r.apProjek + ' AP, guna Peruntukan Kawasan.</p>' + r.projek.map(function (x) {
      return '<div style="margin:8px 0"><b>' + x.ikon + ' <span>' + esc(x.nama) + '</span></b><div class="note" style="font-size:.78rem;margin:2px 0 4px"><span>' + esc(x.kump) + '</span> · +' + NusaIP(x.ip) + ' IP' + (x.akar ? ' · <span>Akar Umbi +' + x.akar + '</span>' : '') + (x.belia ? ' · <span>Sokongan Belia +' + x.belia + '</span>' : '') + (x.boleh ? '' : '<br><span>' + esc(x.sebab) + '</span>') + '</div><button type="button" class="btn btn--sm" data-kwn="projek:' + x.id + '"' + (x.boleh ? '' : ' disabled') + '><span>Bina</span> · ' + rm(x.kos) + '</button></div>';
    }).join('') + '</section>';
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-kwn]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-kwn').split(':'), p = W.MyPolitikSave.loadPlayer(), r;
    if (x[0] === 'tambah' || x[0] === 'tolak') { draf = draf || Object.assign({}, KW.getKawasan(p).agih); draf[x[1]] += x[0] === 'tambah' ? 10 : -10; } else { r = x[0] === 'simpan' ? KW.tetapAgih(draf || KW.getKawasan(p).agih) : KW.projekBesar(x[1]); if (r.ok) { draf = null; } W.NusaUI.toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    W.NusaUI.render();
  });
  function kad(p) {
    try {
      var r = KW.ringkasan(p); if (!r.aktif) { return ''; }
      var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏛️ Peruntukan Kawasan</h2>';
      h += '<div class="kv"><span>Peruntukan sebulan</span><b>' + rm(r.bulanan) + '</b></div><div class="kv"><span>Baki peruntukan</span><b>' + rm(r.baki) + '</b></div>';
      r.butiran.forEach(function (b) { h += '<div class="kv"><span>' + esc(b.nama) + '</span><b>' + esc(rm(b.jumlah)) + '</b></div>'; });
      h += '<p class="note" style="font-size:.78rem">Dana khas, berasingan daripada Dana peribadi dan tidak boleh digunakan untuk kempen atau aset. Baki hangus setiap Januari. Kerusi pembangkang menerima 40%. Simulasi permainan.</p>';
      if (!r.kerusi) { return h + '</section>'; }
      h += agih(r) + lapor(r) + '</section>' + projek(r);
      h += '<section class="card"><h2 class="card__title" style="margin:0 0 4px">📮 Keluhan Rakyat</h2>';
      if (!r.keluhan.length) { h += '<p class="note">Tiada keluhan tertunggak.</p>'; }
      r.keluhan.forEach(function (x) {
        h += '<div style="margin:8px 0"><b>' + x.ikon + ' ' + esc(x.tajuk) + '</b><div class="note" style="font-size:.78rem;margin:2px 0 4px">' + esc(x.penerangan) + '</div>' +
          '<div class="note" style="font-size:.78rem;margin:0 0 4px">Diabaikan automatik dalam ' + x.baki + ' bulan</div>' +
          btn('kawasan-selesai', x.id, 'Selesaikan (' + esc(rm(x.kos)) + ')', x.bolehSelesai, x.sebabSelesai) +
          (x.dana ? btn('kawasan-dana', x.id, '💰 Dana peribadi (' + esc(rm(x.kosDana)) + ')', x.dana.boleh, x.dana.sebab) : '') + btn('kawasan-usul', x.id, 'Bawa sebagai usul', x.bolehUsul, 'AP tidak mencukupi.') + btn('kawasan-abai', x.id, 'Abaikan', true) + '</div>';
      });
      h += '<p class="note" style="font-size:.78rem">Selesaikan: guna peruntukan dan ' + r.apKeluhan + ' AP, +' + NusaIP(20) + ' IP, +3 sokongan akar umbi. Usul: ' + r.apKeluhan + ' AP, dicatat di papan Isu Tempatan untuk mesyuarat. Dana peribadi: kos x1.2, ' + r.apKeluhan + ' AP, +' + NusaIP(15) + ' IP, +3 sokongan akar umbi, Reputasi +1 (pembangkang +1 akar umbi), had 2 kali sebulan. Abaikan: sokongan akar umbi -2. Tidak dijawab 3 bulan: penalti lebih berat.</p>' + (NusaIP(20) < 14 ? '<p class="note" style="font-size:.78rem">Semakin tinggi IP anda, semakin kecil tambahannya. Angka di atas ialah IP sebenar yang anda terima.</p>' : '') + '</section>';
      h += '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🎪 Aktiviti Rakyat</h2><p class="note" style="font-size:.78rem">Sekali sebulan, ' + r.apAktiviti + ' AP, guna Peruntukan Kawasan.</p>';
      r.aktiviti.forEach(function (x) {
        h += '<div style="margin:8px 0"><b>' + x.ikon + ' ' + esc(x.nama) + '</b><div class="note" style="font-size:.78rem;margin:2px 0 4px">Kos ' + esc(rm(x.kos)) + ' peruntukan, +' + NusaIP(x.ip) + ' IP' + (x.akarUmbi ? ', +' + x.akarUmbi + ' sokongan akar umbi' : '') + (x.kurang ? ', kurangkan keluhan baharu bulan depan' : '') + '</div>' + btn('kawasan-aktiviti', x.id, 'Laksana', x.boleh, x.sebab) + '</div>';
      });
      return h + '</section>';
    } catch (e) { return ''; }
  }
  W.NusaKawasan_UI = { kad: kad };
})(window);
/* js/glc.js */
;/* ==========================================================================
   Nusa Politik — js/glc.js   (v8.19)
   Jawatan GLC: lobi jawatan syarikat berkaitan kerajaan (nama REKAAN, bukan syarikat sebenar).
     - Lobi dibuka selepas pilihan raya: parti membentuk kerajaan (semua jawatan) atau pemain kalah (tawaran lebih rendah sahaja).
     - Kos lobi: IP + Dana. Gagal: separuh kos hilang. 2 percubaan sehingga pilihan raya berikutnya.
     - Ganjaran bulanan (Dana + IP). Risiko Konflik Kepentingan +2 dan risiko Audit SPRM +1 sebulan.
     - Tempoh 36 bulan; boleh diperbaharui dalam 6 bulan terakhir (separuh kos Dana).
     - Boleh bersama jawatan parti dan kerusi ADUN/MP; tidak bersama jawatan Menteri/EXCO (jawatan GLC tamat).
     - Risiko Audit tinggi atau Integriti Parti rendah boleh menyebabkan pemecatan dan denda.
   State: p.glc = { lobi:{jenis,baki}|null, jawatan:{id,nama,tahap,mula,tamat,gaji,ip}|null, konflik, audit, akhir, sejarah }
   ANDAIAN: semua angka ialah penyeimbang simulasi. Nama GLC ialah rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikGLC = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = { PERCUBAAN: 2, GAGAL_PULANG: 0.5, TEMPOH: 36, BAHARUI_DALAM: 6, KONFLIK: 2, AUDIT: 1, DENDA: 5000, SKOR_RENDAH: 30, AUDIT_MULA: 30 };
  var TAHAP = {
    pengerusi: { nama: 'Pengerusi', ip: 220, myr: 30000, gaji: 9000, ipBulan: 4, asas: 0.55, kerajaanSahaja: true },
    ahli: { nama: 'Ahli Lembaga', ip: 120, myr: 10000, gaji: 2750, ipBulan: 3, asas: 0.65 },
    pengarah: { nama: 'Pengarah', ip: 80, myr: 6000, gaji: 2000, ipBulan: 2, asas: 0.75 }
  };
  /* v8.29: sektor menggantikan 3 syarikat lama. mod = pelarasan pada ganjaran asas setiap tahap: gaji (darab), ip / reputasi / akarUmbi (tambah sebulan), konflik / audit (tambah risiko sebulan). ANDAIAN: penyeimbang simulasi, nama syarikat rekaan. */
  var SYARIKAT = [
    { id: 'kewangan', ikon: '💵', sektor: 'Pembiayaan / Kewangan', nama: 'Nusa Pembiayaan Berhad', mod: { gaji: 1.4, konflik: 1, audit: 1 } },
    { id: 'pendidikan', ikon: '🎓', sektor: 'Pendidikan', nama: 'Yayasan Pendidikan Nusa', mod: { gaji: 0.8, reputasi: 1 } },
    { id: 'teknologi', ikon: '💻', sektor: 'Teknologi', nama: 'Nusa Digital Sdn Bhd', mod: { gaji: 1.1, ip: 1, audit: 1 } },
    { id: 'sdm', ikon: '👥', sektor: 'Sumber Manusia', nama: 'Lembaga Tenaga Kerja Nusa', mod: { gaji: 0.9, akarUmbi: 1 } },
    { id: 'pertanian', ikon: '🌴', sektor: 'Pertanian / Ladang', nama: 'Perbadanan Ladang Nusa', mod: { gaji: 0.8, akarUmbi: 2, konflik: 1 } },
    { id: 'pengangkutan', ikon: '🚆', sektor: 'Pengangkutan', nama: 'Nusa Pengangkutan Awam', mod: { gaji: 1.2, audit: 1 } },
    /* v16.56 (baris 182): syarikat swasta rekaan, hanya untuk wakil Bebas bersama pembangkang */
    { id: 'runcit', ikon: '🛒', sektor: 'Runcit', nama: 'Rekaan Mart Berhad', swasta: true, mod: { gaji: 1 } },
    { id: 'hartanah', ikon: '🏘️', sektor: 'Hartanah', nama: 'Rekaan Hartanah Berhad', swasta: true, mod: { gaji: 1.2, konflik: 1 } }
  ];
  var ALIAS_SYARIKAT = { spn: 'kewangan', lpm: 'pengangkutan', apn: 'pertanian' };   // ID lama (sebelum v8.29)
  function idBaharu(id) { var s = String(id || ''), i = s.indexOf('_'); return i > 0 && ALIAS_SYARIKAT[s.slice(0, i)] ? ALIAS_SYARIKAT[s.slice(0, i)] + s.slice(i) : s; }
  function sektorDari(id) { var s = String(id || ''), i = s.indexOf('_'); return SYARIKAT.filter(function (x) { return x.id === (i > 0 ? s.slice(0, i) : s); })[0] || null; }
  /** Ganjaran / risiko bulanan sebenar bagi jawatan d (tahap + pelarasan sektor). */
  function ganjaranJawatan(d) {
    var t = TAHAP[d.tahap], m = (sektorDari(d.id) || {}).mod || {};
    return { gaji: Math.round(t.gaji * (m.gaji || 1)), ip: t.ipBulan + (m.ip || 0), reputasi: m.reputasi || 0, akarUmbi: m.akarUmbi || 0, konflik: CONFIG.KONFLIK + (m.konflik || 0), audit: CONFIG.AUDIT + (m.audit || 0) };
  }
  var JAWATAN = [];
  SYARIKAT.forEach(function (s) { Object.keys(TAHAP).forEach(function (t) { JAWATAN.push({ id: s.id + '_' + t, syarikat: s.nama, tahap: t, nama: TAHAP[t].nama + ', ' + s.nama }); }); });
  /* v16.56: skop lantikan wakil Bebas ikut kedudukan di Dewan */
  var SKOP = { semua: { darab: 1, badan: null }, badan: { darab: 0.5, badan: ['pendidikan', 'sdm', 'pertanian'] }, swasta: { darab: 1, badan: ['runcit', 'hartanah'] } };
  function cari(id) { id = idBaharu(id); return JAWATAN.filter(function (x) { return x.id === id; })[0] || null; }

  function dasar() { return { lobi: null, jawatan: null, konflik: 0, audit: 0, akhir: '', sejarah: [] }; }
  function getGLC(p) {
    var g = p && p.glc && typeof p.glc === 'object' ? p.glc : {}, o = dasar();
    o.lobi = g.lobi && typeof g.lobi === 'object' ? { jenis: g.lobi.jenis === 'kalah' || g.lobi.jenis === 'bebas' ? g.lobi.jenis : 'kerajaan', baki: Math.max(0, Number(g.lobi.baki) || 0), skop: SKOP[g.lobi.skop] ? g.lobi.skop : undefined } : null;
    o.jawatan = g.jawatan && typeof g.jawatan === 'object' && cari(g.jawatan.id) ? Object.assign({}, g.jawatan, { id: idBaharu(g.jawatan.id), nama: cari(g.jawatan.id).nama }) : null;   // v8.29: ID / nama lama dipetakan ke sektor
    if (o.jawatan && !o.jawatan.kasar) { o.jawatan.gaji = ganjaranJawatan(cari(o.jawatan.id)).gaji; o.jawatan.kasar = true; }   // v16.46 (baris 157): lantikan lama ikut kadar baharu
    o.konflik = clamp(Math.round(Number(g.konflik) || 0), 0, 100); o.audit = clamp(Math.round(Number(g.audit) || 0), 0, 100);
    o.akhir = String(g.akhir || ''); o.sejarah = Array.isArray(g.sejarah) ? g.sejarah.slice(-10) : [];
    return o;
  }
  function simpan(g, kesan, opts) {
    opts = opts || {};
    return S().applyEffects(kesan || {}, { kiraTindakan: false, pindahan: !!opts.pindahan, tanpaKesukaran: !!opts.tanpaKesukaran, patch: { glc: g }, log: opts.log });
  }
  function kerajaan(p) { var K = KB(); return !!(K && K.getKabinet && K.getKabinet(p).hasGovernmentRole); }
  function rngBulan(p, o, k) { return (o && o.rng) || S().rngBerbenih(String(p.id) + '|glc|' + k + '|' + p.tahun + '|' + p.bulan); }

  /** Dipanggil selepas keputusan pilihan raya: 'kerajaan' | 'kalah' | null (tutup lobi lapuk). */
  /** v16.56 (baris 182): lantikan untuk wakil Bebas. skop: semua | badan | swasta. */
  function bukaBebas(skop) { var p = S().loadPlayer(), g = p ? getGLC(p) : null; if (!g || !SKOP[skop] || g.jawatan) { return { ok: false }; } g.lobi = { jenis: 'bebas', baki: CONFIG.PERCUBAAN, skop: skop }; return { ok: !!simpan(g, {}, { log: { tindakan: 'glc_lobi_buka', nama: 'Lantikan wakil Bebas dibuka', peringkat: 'ahli' } }).ok }; }
  /** Kedudukan bertukar: lantikan Bebas ditamatkan. Pulang objek glc baharu atau null. */
  function tutupBebas(p) { var g = getGLC(p); if (g.jawatan && g.jawatan.bebas) { g.sejarah = g.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, nama: g.jawatan.nama, hasil: 'tamat' }]).slice(-10); g.jawatan = null; g.konflik = 0; g.audit = 0; return g; } if (g.lobi && g.lobi.jenis === 'bebas') { g.lobi = null; return g; } return null; }
  function bukaLobi(jenis) {
    var p = S().loadPlayer(); if (!p) { return { ok: false }; }
    var g = getGLC(p);
    if (!jenis) { if (!g.lobi) { return { ok: true }; } g.lobi = null; }
    else { if (g.jawatan && jenis !== 'kerajaan') { return { ok: true }; } g.lobi = { jenis: jenis, baki: CONFIG.PERCUBAAN }; }
    return { ok: !!simpan(g, {}, { log: jenis ? { tindakan: 'glc_lobi_buka', nama: 'Lobi jawatan GLC dibuka', peringkat: 'ahli' } : undefined }).ok };
  }
  function peluang(p, d) {
    var t = TAHAP[d.tahap], lb = getGLC(p).lobi, dr = lb && lb.jenis === 'bebas' && SKOP[lb.skop] ? SKOP[lb.skop].darab : 1;
    var PDg = modul('MyPolitikPendidikan', 'pendidikan.js'), pf = PDg && PDg.bonusGLC ? PDg.bonusGLC(p, String(d.id).split('_')[0]) : 0;   // v16.84 (baris 328): gelaran profesional
    return dr * clamp(pf + t.asas + ((Number(p.ip) || 0) - t.ip) / (t.ip * 8) + ((Number(p.reputasi) || 50) - 50) * 0.003, 0.1, 0.95);
  }
  function senarai(p) {
    var g = getGLC(p); if (!g.lobi) { return []; }
    var sk = g.lobi.jenis === 'bebas' ? SKOP[g.lobi.skop] || SKOP.semua : SKOP.semua;
    return JAWATAN.filter(function (d) { var sy = sektorDari(d.id) || {}; return (sk.badan ? sk.badan.indexOf(sy.id) >= 0 : !sy.swasta) && !((g.lobi.jenis === 'kalah' || sy.swasta) && TAHAP[d.tahap].kerajaanSahaja); }).map(function (d) {
      var t = TAHAP[d.tahap], kos = S().kosSebenar ? S().kosSebenar(p, t.myr) : t.myr, sebab = [];
      if ((Number(p.ip) || 0) < t.ip) { sebab.push('IP tidak cukup (perlu ' + t.ip + ')'); }
      if ((Number(p.myr) || 0) < kos) { sebab.push('Dana tidak cukup (perlu ' + rm(kos) + ')'); }
      var gj = ganjaranJawatan(d);
      return { id: d.id, nama: d.nama, tahapNama: t.nama, ip: t.ip, myr: kos, gaji: gj.gaji, ipBulan: gj.ip, reputasi: gj.reputasi, akarUmbi: gj.akarUmbi, konflik: gj.konflik, audit: gj.audit, peluang: Math.round(peluang(p, d) * 100), boleh: !sebab.length, sebab: sebab.join('; ') };
    });
  }
  function lobi(id, o) {
    var p = S().loadPlayer(), g = getGLC(p), d = cari(id);
    if (!p || p.tamat) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    if (!g.lobi || g.lobi.baki <= 0) { return { ok: false, ralat: 'Lobi GLC tidak tersedia.' }; }
    if (g.jawatan) { return { ok: false, ralat: 'Anda sudah memegang jawatan GLC.' }; }
    if (kerajaan(p)) { return { ok: false, ralat: 'Jawatan Menteri atau EXCO tidak boleh bersama jawatan GLC.' }; }
    var KMg = modul('MyPolitikKomuniti', 'komuniti.js');   // v8.23: jawatan komuniti bergaji tinggi tidak bersama GLC
    if (KMg && KMg.getKomuniti(p).jawatan.some(function (j) { var d = KMg.JAWATAN.filter(function (x) { return x.id === j.id; })[0]; return d && d.gajiTinggi; })) { return { ok: false, ralat: 'Jawatan komuniti bergaji tinggi tidak boleh bersama jawatan GLC.' }; }
    var s = senarai(p).filter(function (x) { return x.id === id; })[0];
    if (!d || !s) { return { ok: false, ralat: 'Jawatan tidak tersedia.' }; }
    if (!s.boleh) { return { ok: false, ralat: s.sebab }; }
    var t = TAHAP[d.tahap], lulus = rngBulan(p, o, id)() < peluang(p, d), kes;
    g.lobi.baki -= 1;
    if (lulus) {
      kes = { ip: -t.ip, myr: -s.myr };
      g.jawatan = { id: d.id, nama: d.nama, tahap: d.tahap, mula: idx(p), tamat: idx(p) + CONFIG.TEMPOH, gaji: ganjaranJawatan(d).gaji, kasar: true, ip: ganjaranJawatan(d).ip, reputasi: ganjaranJawatan(d).reputasi, akarUmbi: ganjaranJawatan(d).akarUmbi, dk: ganjaranJawatan(d).konflik, da: ganjaranJawatan(d).audit };
      if (g.lobi && g.lobi.jenis === 'bebas') { g.jawatan.bebas = true; }
      g.lobi = null; g.konflik = 0; g.audit = 0;
      g.sejarah = g.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, nama: d.nama, hasil: 'dilantik' }]).slice(-10);
      var r = simpan(g, kes, { pindahan: true, log: { tindakan: 'glc_jaya', nama: 'Dilantik GLC: ' + d.nama, peringkat: 'ahli' } });
      return r.ok ? { ok: true, dilantik: true, mesej: 'Dilantik sebagai ' + d.nama + '. Ganjaran bulanan bermula.' } : { ok: false, ralat: r.ralat };
    }
    var h = CONFIG.GAGAL_PULANG; kes = { ip: -Math.round(t.ip * (1 - h)), myr: -Math.round(s.myr * (1 - h)) };
    var tutup = g.lobi.baki <= 0; if (tutup) { g.lobi = null; }
    var r2 = simpan(g, kes, { pindahan: true, log: { tindakan: 'glc_gagal', nama: 'Lobi GLC gagal: ' + d.nama, peringkat: 'ahli' } });
    if (!r2.ok) { return { ok: false, ralat: r2.ralat }; }
    return { ok: true, dilantik: false, tutup: tutup, mesej: 'Lobi ' + d.nama + ' gagal. Separuh kos hilang.' + (tutup ? ' Peluang lobi GLC habis.' : ' Baki percubaan: ' + g.lobi.baki + '.') };
  }

  function bulanBaki(p, g) { return g.jawatan ? g.jawatan.tamat - idx(p) : 0; }
  function kosBaharui(p, g) { var t = g.jawatan && TAHAP[g.jawatan.tahap]; return t ? Math.round(t.myr * 0.5) : 0; }
  function baharui() {
    var p = S().loadPlayer(), g = getGLC(p); if (!g.jawatan) { return { ok: false, ralat: 'Tiada jawatan GLC.' }; }
    if (bulanBaki(p, g) > CONFIG.BAHARUI_DALAM) { return { ok: false, ralat: 'Pembaharuan hanya dalam ' + CONFIG.BAHARUI_DALAM + ' bulan terakhir tempoh.' }; }
    var kos = S().kosSebenar ? S().kosSebenar(p, kosBaharui(p, g)) : kosBaharui(p, g);
    if ((Number(p.myr) || 0) < kos) { return { ok: false, ralat: 'Dana tidak cukup (perlu ' + rm(kos) + ').' }; }
    g.jawatan.tamat += CONFIG.TEMPOH;
    var r = simpan(g, { myr: -kos }, { pindahan: true, log: { tindakan: 'glc_baharui', nama: 'Pembaharuan GLC: ' + g.jawatan.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: 'Jawatan ' + g.jawatan.nama + ' diperbaharui 3 tahun (kos ' + rm(kos) + ').' } : { ok: false, ralat: r.ralat };
  }

  /** v16.70 (baris 228): letak jawatan GLC bila-bila masa, tanpa penalti. */
  function letak() { var p = S().loadPlayer(), g = getGLC(p); if (!g.jawatan) { return { ok: false, ralat: 'Tiada jawatan GLC.' }; } var nm = g.jawatan.nama, r = tamatkan(g, p, 'letak', {}, 'glc_letak'); return r.ok ? { ok: true, mesej: 'Anda meletak jawatan ' + nm + '.' } : { ok: false, ralat: r.ralat }; }

  function ringkasan(p) {
    var g = getGLC(p), j = g.jawatan;
    return { lobi: g.lobi, jawatan: j, konflik: g.konflik, audit: g.audit, senarai: g.lobi && !j ? senarai(p) : [],
      bulanBaki: bulanBaki(p, g), bolehBaharui: !!j && bulanBaki(p, g) <= CONFIG.BAHARUI_DALAM, kosBaharui: kosBaharui(p, g), sejarah: g.sejarah, terhalang: kerajaan(p) };
  }

  function tamatkan(g, p, sebab, kes, log) {
    var nama = g.jawatan.nama; g.sejarah = g.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, nama: nama, hasil: sebab }]).slice(-10);
    g.jawatan = null; g.konflik = 0; g.audit = 0;
    return simpan(g, kes || {}, { tanpaKesukaran: true, pindahan: true, log: { tindakan: log, nama: 'Jawatan GLC tamat: ' + nama, peringkat: 'ahli' } });
  }

  /** Bulanan: ganjaran, risiko, pemecatan, tamat tempoh. Sekali sebulan. */
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; }
    var g = getGLC(p), kunci = p.tahun + '-' + p.bulan; if (g.akhir === kunci || !g.jawatan) { return { peristiwa: ev }; }
    g.akhir = kunci;
    if (kerajaan(p)) { tamatkan(g, p, 'menteri', {}, 'glc_tamat'); ev.push({ jenis: 'glc_tamat', mesej: 'Jawatan GLC tamat kerana anda dilantik ke jawatan kerajaan.' }); return { peristiwa: ev }; }
    var j = g.jawatan;
    g.konflik = clamp(g.konflik + (j.dk || CONFIG.KONFLIK), 0, 100);
    var SPg = modul('MyPolitikSPRM', 'sprm.js'); if (SPg && SPg.tambah && SPg.risiko(p) < SPg.CONFIG.HAD_GLC) { SPg.tambah((j.da || CONFIG.AUDIT) + 1, 'konflik'); p = S().loadPlayer(); }   // v14.47: Audit GLC digabung ke Risiko SPRM
    var ig = IG(), skor = ig && ig.getIntegriti ? Number(ig.getIntegriti(p).skor) : 50;
    var kes = { myr: gajiSemasa(p).bersih, ip: j.ip, reputasi: j.reputasi || 0 };
    if (j.akarUmbi) { kes.kesetiaan = { akarUmbi: j.akarUmbi }; }
    if (g.konflik >= 60) { kes.reputasi -= 1; }
    var risiko = false;   // v14.47: pemecatan audit GLC kini melalui Audit SPRM (sprm.js)
    var kemungkinan = risiko ? clamp((g.audit - CONFIG.AUDIT_MULA) / 200 + (skor < CONFIG.SKOR_RENDAH ? 0.1 : 0), 0.02, 0.6) : 0;
    if (risiko && rngBulan(p, o, 'pecat')() < kemungkinan) {
      var denda = Math.min(CONFIG.DENDA, Math.max(0, Number(p.myr) || 0));
      tamatkan(g, p, 'dipecat', { myr: -denda, reputasi: -5 }, 'glc_pecat');
      if (ig && ig.ubahSkor) { ig.ubahSkor(-10, 'Dipecat daripada jawatan GLC'); }
      ev.push({ jenis: 'glc_pecat', mesej: 'SPRM menyiasat dan anda dipecat daripada ' + j.nama + '. Denda ' + rm(denda) + ', Reputasi -5, Integriti Parti -10.' });
      return { peristiwa: ev };
    }
    if (idx(p) >= j.tamat) { tamatkan(g, p, 'tamat', kes, 'glc_tamat'); ev.push({ jenis: 'glc_tamat', mesej: 'Tempoh jawatan ' + j.nama + ' tamat.' }); return { peristiwa: ev }; }
    simpan(g, kes, { tanpaKesukaran: true, pindahan: true, ipPenuh: true, log: { tindakan: 'glc_bulanan', nama: 'GLC ' + j.nama + ': +' + rm(kes.myr) + ', +' + j.ip + ' IP', peringkat: 'bulan' } });
    return { peristiwa: ev };
  }

  /** v16.42: gaji baharu tertakluk kepada caruman parti dan cukai. */
  function gajiSemasa(p) {
    var j = getGLC(p).jawatan, G = modul('MyPolitikGaji', 'gaji.js'); if (!j || kerajaan(p)) { return null; }
    var n = Number(j.gaji) || 0; return j.kasar && G ? G.tambahan(p, n) : { kasar: n, caruman: 0, cukai: 0, bersih: n };
  }
  /** v13.28 (maklum balas pemain): jangkaan gaji bulanan (RM) jawatan GLC untuk pratonton tukar bulan. */
  function jangkaanBulanan(p) { var g = getGLC(p); var x = gajiSemasa(p); return x ? x.bersih : 0; }
  return { CONFIG: CONFIG, TAHAP: TAHAP, SYARIKAT: SYARIKAT, JAWATAN: JAWATAN, getGLC: getGLC, jangkaanBulanan: jangkaanBulanan, gajiSemasa: gajiSemasa, bukaBebas: bukaBebas, tutupBebas: tutupBebas, bukaLobi: bukaLobi, senarai: senarai, lobi: lobi, baharui: baharui, letak: letak, ringkasan: ringkasan, prosesBulan: prosesBulan };
});
/* js/glc-ui.js */
;/* ==========================================================================
   Nusa Politik — js/glc-ui.js   (v8.19)
   Kad "Jawatan GLC" di tab Tindakan. Bergantung pada js/glc.js dan W.NusaUI (esc).
   ========================================================================== */
(function (W) {
  'use strict';
  var GL = W.MyPolitikGLC;
  if (!GL) { return; }
  function esc(s) { return W.NusaUI ? W.NusaUI.esc(s) : String(s); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }
  function bar(label, nilai, bahaya) {
    nilai = Math.max(0, Math.min(100, Math.round(nilai)));
    return '<div class="loy__row"><div class="loy__label"><span>' + esc(label) + '</span><b>' + nilai + '%</b></div><div class="progress progress--sm' + (bahaya ? ' progress--danger' : '') + '" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + nilai + '"><div class="progress__bar" style="width:' + nilai + '%"></div></div></div>';
  }
  var pilih = null;
  function sp(t) { return '<span>' + esc(t) + '</span>'; }
  function kad(p) {
    try {
      var r = GL.ringkasan(p), j = r.jawatan; if (p.tamat || (!j && !r.lobi)) { return ''; }
      var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏢 Jawatan GLC</h2><p class="note" style="font-size:.78rem">Nama syarikat ialah rekaan. Simulasi permainan.</p>';
      if (j) {
        h += '<div class="kv"><span>Jawatan</span><b>' + esc(j.nama) + '</b></div><div class="kv"><span>Ganjaran bulanan</span><b>' + esc(rm(j.gaji)) + '</b></div><div class="kv"><span>IP sebulan</span><b>+' + j.ip + '</b></div><div class="kv"><span>Baki tempoh</span><b>' + r.bulanBaki + ' bulan</b></div>';
        h += bar('Risiko Konflik Kepentingan', r.konflik, r.konflik >= 60) + (W.MyPolitikSPRM ? bar('Risiko SPRM', W.MyPolitikSPRM.risiko(p), W.MyPolitikSPRM.risiko(p) >= 60) : '');   // v14.47: meter tunggal
        if (r.bolehBaharui) { h += '<button type="button" class="btn btn--sm" data-act="glc-baharui" style="margin-top:8px">Perbaharui 3 tahun (' + esc(rm(r.kosBaharui)) + ')</button>'; }
        h += '<button type="button" class="btn btn--sm btn--ghost" data-act="glc-letak" style="margin-top:8px">Letak jawatan</button>';
        return h + '<p class="note" style="font-size:.78rem">Boleh bersama jawatan parti dan kerusi ADUN/MP. Tamat jika anda dilantik ke jawatan Menteri atau EXCO. Audit SPRM boleh melepaskan jawatan ini jika Risiko Konflik Kepentingan 60+.</p></section>';
      }
      if (r.terhalang) { return h + '<p class="note">Anda memegang jawatan kerajaan. Jawatan GLC tidak boleh bersama jawatan Menteri atau EXCO.</p></section>'; }
      h += '<p class="note" style="font-size:.8rem"><span>' + (r.lobi.jenis === 'bebas' ? 'Lantikan untuk wakil rakyat Bebas.' : r.lobi.jenis === 'kalah' ? 'Tawaran jawatan GLC untuk calon yang tidak berjaya.' : 'Parti membentuk kerajaan: lobi jawatan GLC dibuka.') + '</span>' + ' <span>Baki percubaan: ' + r.lobi.baki + '.</span> <span>Gagal: separuh kos hilang.</span></p>';
      var PDg = W.MyPolitikPendidikan, pm = PDg && PDg.profMilik ? PDg.profMilik(p) : []; if (pm.length) { h += '<p class="note" style="font-size:.8rem">🎓 <span data-i18n-skip>' + pm.map(function (z) { return z.awal; }).join(' ') + '</span> <span>Gelaran profesional: peluang +10% dalam sektor yang sepadan, +4% dalam sektor lain.</span></p>'; }   // v16.84 (baris 328)
      var sah = GL.SYARIKAT.some(function (s) { return s.id === pilih; });
      if (!sah) { pilih = null; }
      GL.SYARIKAT.forEach(function (s) {
        var ps = r.senarai.filter(function (x) { return x.id.indexOf(s.id + '_') === 0; }); if (!ps.length) { return; }
        var tertinggi = ps.reduce(function (a, x) { return x.ip > a.ip ? x : a; }, ps[0]);
        h += '<div style="margin:8px 0"><b>' + esc(s.ikon) + ' ' + sp(s.sektor) + '</b> <span class="note">' + esc(s.nama) + '</span><div class="note" style="font-size:.78rem;margin:2px 0 4px">' + ps.length + ' jawatan, ' + esc(tertinggi.tahapNama) + ' dari IP ' + tertinggi.ip + '</div>' +
          '<button type="button" class="btn btn--sm' + (pilih === s.id ? ' btn--gold' : '') + '" data-act="glc-syarikat" data-id="' + esc(s.id) + '">' + (pilih === s.id ? 'Dipilih' : 'Pilih sektor') + '</button></div>';
      });
      h += '<p class="note" style="font-size:.78rem">Tempoh 3 tahun. Setiap bulan: Risiko Konflik Kepentingan +2 dan Risiko SPRM +2. Lobi kekal terbuka sehingga pilihan raya berikutnya.</p></section>';
      if (pilih) {
        var sy = GL.SYARIKAT.filter(function (s) { return s.id === pilih; })[0];
        h += '<section class="card"><h2 class="card__title" style="margin:0 0 4px">' + esc(sy.ikon) + ' ' + esc(sy.nama) + '</h2><p class="note" style="font-size:.78rem">' + sp(sy.sektor) + '</p>';
        r.senarai.filter(function (x) { return x.id.indexOf(pilih + '_') === 0; }).forEach(function (x) {
          h += '<div style="margin:8px 0"><b>' + esc(x.tahapNama) + '</b><div class="note" style="font-size:.78rem;margin:2px 0 4px">Kos IP ' + x.ip + ' dan ' + esc(rm(x.myr)) + ', peluang ' + x.peluang + '%, ganjaran ' + esc(rm(x.gaji)) + ' dan +' + x.ipBulan + ' IP sebulan' + (x.reputasi ? ', ' + sp('reputasi +' + x.reputasi) : '') + (x.akarUmbi ? ', ' + sp('akar umbi +' + x.akarUmbi) : '') + '</div>' +
            '<button type="button" class="btn btn--sm' + (x.boleh ? '' : ' is-off') + '" data-act="glc-lobi" data-id="' + esc(x.id) + '"' + (x.boleh ? '' : ' disabled title="' + esc(x.sebab) + '"') + '>Lobi</button></div>';
        });
        h += '<button type="button" class="btn btn--sm" data-act="glc-kembali">Kembali</button></section>';
      }
      return h;
    } catch (e) { return ''; }
  }
  W.NusaGLC_UI = { kad: kad, pilih: function (id) { pilih = id || null; } };
})(window);
/* js/komuniti.js */
;/* ==========================================================================
   Nusa Politik — js/komuniti.js   (v8.23)
   Lobi Jawatan Komuniti: AJK Masjid / PIBG, Persatuan Sukan, Majlis PBT, Persatuan Belia dan Agensi Berpendapatan Tinggi.
   Diasingkan daripada GLC (js/glc.js): had dan kad sendiri. Nama persatuan dan agensi ialah REKAAN generik.
     - Lobi pada bila-bila masa. Syarat: peringkat jawatan parti, umur, kerusi / kerajaan. Kos: IP + Dana.
     - Gagal: separuh kos hilang dan jawatan itu tidak boleh dilobi semula selama 6 bulan.
     - Maksimum 3 jawatan serentak. Tempoh 36 bulan; boleh diperbaharui dalam 6 bulan terakhir (separuh kos Dana).
     - Ganjaran bulanan (akar umbi, reputasi, IP, Dana). Jawatan berisiko menambah Konflik Kepentingan / Audit SPRM.
     - Jawatan bergaji tinggi (Sukan Kebangsaan, PBT, Agensi) tidak boleh bersama jawatan Menteri/EXCO atau jawatan GLC.
     - Jawatan tamat jika syarat umur tidak lagi dipenuhi (contoh: Belia selepas 40 tahun).
   State: p.komuniti = { jawatan:[{id,mula,tamat,konflik,audit}], cuba:{id:idxBulan}, akhir, sejarah }
   ANDAIAN: semua angka ialah penyeimbang simulasi, bukan gambaran organisasi sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKomuniti = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function HY() { return modul('MyPolitikHayat', 'hayat.js'); }
  function CA() { return modul('MyPolitikCalendar', 'calendar.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function GL() { return modul('MyPolitikGLC', 'glc.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = { MAKS: 3, TEMPOH: 36, BAHARUI_DALAM: 6, BAHARUI_KOS: 0.5, GAGAL_PULANG: 0.5, TUNGGU_SEMULA: 6, AUDIT_MULA: 30, SKOR_RENDAH: 30, DENDA: 5000 };
  var PERINGKAT = { cawangan: 1, bahagian: 2, pusat: 3 };
  var PERINGKAT_NAMA = { cawangan: 'Cawangan', bahagian: 'Bahagian', pusat: 'Pusat' };

  var JENIS = [
    { id: 'masjid', ikon: '🕌', nama: 'Masjid & PIBG' },
    { id: 'sukan', ikon: '⚽', nama: 'Persatuan Sukan' },
    { id: 'pbt', ikon: '🏘️', nama: 'Majlis PBT' },
    { id: 'belia', ikon: '🧑‍🤝‍🧑', nama: 'Belia & Mahasiswa' },
    { id: 'agensi', ikon: '💰', nama: 'Agensi Berpendapatan Tinggi' }
  ];
  /* syarat: per = peringkat parti minimum; umurMin/umurMaks; kerusi = ADUN atau MP; mp = MP sahaja; atau = alternatif per/mp (Sukan Kebangsaan);
             kerajaan = pegang kerusi daripada pihak kerajaan; menang = pernah menang DUN/Parlimen; ipMin = IP minimum;
     kos: { ip, myr }; ganjaran bulanan: { akarUmbi, reputasi, ip, myr }; risiko: { konflik, audit }; gajiTinggi = tidak bersama Menteri/EXCO atau GLC. */
  var JAWATAN = [
    { id: 'ajk_masjid', jenis: 'masjid', ikon: '🕌', nama: 'Pengerusi Masjid', syarat: { per: 'cawangan', umurMin: 30 }, ip: 40, myr: 500, asas: 0.75, ganjaran: { akarUmbi: 2, reputasi: 1 }, risiko: { konflik: 0, audit: 0 } },
    { id: 'ajk_pibg', jenis: 'masjid', ikon: '🏫', nama: 'Yang Dipertua PIBG', syarat: { per: 'cawangan', umurMin: 25 }, ip: 30, myr: 300, asas: 0.8, ganjaran: { akarUmbi: 2, ip: 1 }, risiko: { konflik: 0, audit: 0 } },
    { id: 'pbt', ikon: '🏘️', nama: 'Majlis PBT' },
    { id: 'belia', ikon: '🧑‍🤝‍🧑', nama: 'Belia & Mahasiswa' },
    { id: 'agensi', ikon: '💰', nama: 'Agensi Berpendapatan Tinggi' }
  ];
  /* syarat: per = peringkat parti minimum; umurMin/umurMaks; kerusi = ADUN atau MP; mp = MP sahaja; atau = alternatif per/mp (Sukan Kebangsaan);
             kerajaan = pegang kerusi daripada pihak kerajaan; menang = pernah menang DUN/Parlimen; ipMin = IP minimum;
     kos: { ip, myr }; ganjaran bulanan: { akarUmbi, reputasi, ip, myr }; risiko: { konflik, audit }; gajiTinggi = tidak bersama Menteri/EXCO atau GLC. */
  var JAWATAN = [
    { id: 'ajk_masjid', jenis: 'masjid', ikon: '🕌', nama: 'Pengerusi Masjid', syarat: { per: 'cawangan', umurMin: 30 }, ip: 40, myr: 500, asas: 0.75, ganjaran: { akarUmbi: 2, reputasi: 1 }, risiko: { konflik: 0, audit: 0 } },
    { id: 'ajk_pibg', jenis: 'masjid', ikon: '🏫', nama: 'Yang Dipertua PIBG', syarat: { per: 'cawangan', umurMin: 25 }, ip: 30, myr: 300, asas: 0.8, ganjaran: { akarUmbi: 2, ip: 1 }, risiko: { konflik: 0, audit: 0 } },
    { id: 'sukan_negeri', jenis: 'sukan', ikon: '⚽', nama: 'Persatuan Sukan Negeri', syarat: { per: 'bahagian' }, ip: 100, myr: 3000, asas: 0.65, ganjaran: { ip: 3, reputasi: 1, myr: 300 }, risiko: { konflik: 1, audit: 0 } },
    { id: 'sukan_nasional', jenis: 'sukan', ikon: '🏅', nama: 'Persatuan Sukan Kebangsaan', syarat: { per: 'pusat', atauMP: true }, ip: 200, myr: 8000, asas: 0.55, ganjaran: { ip: 5, reputasi: 2, myr: 600 }, risiko: { konflik: 1, audit: 1 }, gajiTinggi: true },
    { id: 'pbt', jenis: 'pbt', ikon: '🏘️', nama: 'Ahli Majlis PBT', syarat: { per: 'bahagian', kerajaan: true }, ip: 120, myr: 2000, asas: 0.6, ganjaran: { akarUmbi: 3, ip: 2, myr: 900 }, risiko: { konflik: 1, audit: 0 }, gajiTinggi: true, tidakJikaPegang: 'pbt_whip' },
    { id: 'pbt_whip', jenis: 'pbt', ikon: '🏘️', nama: 'Ketua Whip PBT', syarat: { per: 'bahagian', kerajaan: true, perluPegang: 'pbt' }, ip: 160, myr: 3000, asas: 0.5, ganjaran: { akarUmbi: 3, ip: 3, myr: 1100 }, risiko: { konflik: 2, audit: 0 }, gajiTinggi: true, ganti: 'pbt' },
    { id: 'belia_kampung', jenis: 'belia', ikon: '🧑‍🤝‍🧑', nama: 'Pengerusi Persatuan Belia', syarat: { per: 'cawangan', umurMin: 18, umurMaks: 40 }, ip: 30, myr: 300, asas: 0.8, ganjaran: { ip: 2, akarUmbi: 2 }, risiko: { konflik: 0, audit: 0 } },
    { id: 'belia_negeri', jenis: 'belia', ikon: '🏛️', nama: 'Pengerusi Majlis Belia Negeri', syarat: { per: 'bahagian', umurMin: 18, umurMaks: 40 }, ip: 80, myr: 1500, asas: 0.7, ganjaran: { ip: 3, akarUmbi: 2, reputasi: 1 }, risiko: { konflik: 0, audit: 0 } },
    { id: 'mahasiswa', jenis: 'belia', ikon: '🎓', nama: 'Pengerusi Persatuan Mahasiswa', syarat: { per: 'cawangan', umurMin: 18, umurMaks: 30 }, ip: 20, myr: 150, asas: 0.85, ganjaran: { ip: 1, akarUmbi: 2 }, risiko: { konflik: 0, audit: 0 } },
    { id: 'agensi_tinggi', jenis: 'agensi', ikon: '💰', nama: 'Lembaga Agensi Pendapatan Tinggi', syarat: { menang: true, ipMin: 400 }, ip: 350, myr: 30000, asas: 0.45, ganjaran: { ip: 6, myr: 6000 }, risiko: { konflik: 3, audit: 3 }, gajiTinggi: true }
  ];
  /* v8.29: Persatuan Sukan ikut jenis sukan (Negeri / Kebangsaan x 5 sukan). Pelarasan pada kos Dana, ganjaran dan risiko asas. ANDAIAN: penyeimbang simulasi. */
  var SUKAN = [
    { id: 'bola', ikon: '⚽', nama: 'Bola Sepak', kos: 1.4, tambah: { reputasi: 1, akarUmbi: 1 }, myrG: 1.3, konflik: 1 },
    { id: 'badminton', ikon: '🏸', nama: 'Badminton', kos: 1.0, tambah: { ip: 1 }, myrG: 1, konflik: 0 },
    { id: 'takraw', ikon: '🥥', nama: 'Sepak Takraw', kos: 0.8, tambah: { akarUmbi: 2 }, myrG: 1, konflik: 0 },
    { id: 'hoki', ikon: '🏑', nama: 'Hoki', kos: 0.7, tambah: { ip: 1 }, myrG: 0.7, konflik: -1 },
    { id: 'rugbi', ikon: '🏉', nama: 'Rugbi', kos: 0.9, tambah: { reputasi: 1, ip: 1 }, myrG: 1, konflik: 0 }
  ];
  var SUKAN_ASAS = [
    { id: 'sukan_negeri', akhir: 'Negeri', syarat: { per: 'bahagian' }, ip: 100, myr: 3000, asas: 0.65, ganjaran: { ip: 3, reputasi: 1, myr: 300 }, risiko: { konflik: 1, audit: 0 } },
    { id: 'sukan_nasional', akhir: 'Kebangsaan', syarat: { per: 'pusat', atauMP: true }, ip: 200, myr: 8000, asas: 0.55, ganjaran: { ip: 5, reputasi: 2, myr: 600 }, risiko: { konflik: 1, audit: 1 }, gajiTinggi: true }
  ];
  SUKAN_ASAS.forEach(function (a) {
    SUKAN.forEach(function (sk) {
      var g = { ip: a.ganjaran.ip || 0, reputasi: a.ganjaran.reputasi || 0, myr: Math.round((a.ganjaran.myr || 0) * sk.myrG) };
      Object.keys(sk.tambah).forEach(function (k) { g[k] = (g[k] || 0) + sk.tambah[k]; });
      var d = { id: a.id + '_' + sk.id, jenis: 'sukan', sukan: sk.id, ikon: sk.ikon, nama: 'Pengerusi Persatuan ' + sk.nama + ' ' + a.akhir, syarat: a.syarat, ip: a.ip, myr: Math.round(a.myr * sk.kos), asas: a.asas,
        ganjaran: g, risiko: { konflik: Math.max(0, a.risiko.konflik + sk.konflik), audit: a.risiko.audit } };
      if (a.gajiTinggi) { d.gajiTinggi = true; }
      JAWATAN.push(d);
    });
  });
  /* ID lama (sebelum v8.29) dipetakan ke sukan neutral (Badminton). */
  var ALIAS = { sukan_negeri: 'sukan_negeri_badminton', sukan_nasional: 'sukan_nasional_badminton' };
  function cari(id) { id = ALIAS[id] || id; return JAWATAN.filter(function (x) { return x.id === id; })[0] || null; }

  function dasar() { return { jawatan: [], cuba: {}, akhir: '', sejarah: [] }; }
  function getKomuniti(p) {
    var k = p && p.komuniti && typeof p.komuniti === 'object' ? p.komuniti : {}, o = dasar();
    o.jawatan = (Array.isArray(k.jawatan) ? k.jawatan : []).filter(function (j) { return j && cari(j.id); }).map(function (j) {
      return { id: cari(j.id).id, mula: Number(j.mula) || 0, tamat: Number(j.tamat) || 0, konflik: clamp(Math.round(Number(j.konflik) || 0), 0, 100), audit: clamp(Math.round(Number(j.audit) || 0), 0, 100) };
    }).slice(0, CONFIG.MAKS);
    if (k.cuba && typeof k.cuba === 'object') { Object.keys(k.cuba).forEach(function (id) { if (cari(id)) { o.cuba[cari(id).id] = Number(k.cuba[id]) || 0; } }); }
    o.akhir = String(k.akhir || ''); o.sejarah = Array.isArray(k.sejarah) ? k.sejarah.slice(-10) : [];
    return o;
  }
  function simpan(k, kesan, opts) {
    opts = opts || {};
    return S().applyEffects(kesan || {}, { kiraTindakan: false, pindahan: opts.pindahan !== false, tanpaKesukaran: !!opts.tanpaKesukaran, patch: { komuniti: k }, log: opts.log });
  }
  function rngBulan(p, o, k) { return (o && o.rng) || S().rngBerbenih(String(p.id) + '|komuniti|' + k + '|' + p.tahun + '|' + p.bulan); }

  /* ---------- Fakta pemain ---------- */
  function umur(p) { var h = HY(); return h && h.umurSemasa ? h.umurSemasa(p) : null; }
  function peringkatTertinggi(p) {
    var C = CA(), l = C && C.peringkatDipegang ? C.peringkatDipegang(p) : [], t = 0;
    l.forEach(function (x) { t = Math.max(t, PERINGKAT[x] || 0); });
    return t;
  }
  function pegangKerusi(p, jenis) { var Pr = PR(); return !!(Pr && Pr.pegang && Pr.pegang(p, jenis)); }
  function kerusiKerajaan(p) { var Pr = PR(); return !!(Pr && Pr.semuaStatus && Pr.semuaStatus(p).some(function (s) { return s && s.kerajaan === true; })); }
  function pernahMenang(p) {
    var Pr = PR(); if (!Pr) { return false; }
    if (pegangKerusi(p, 'ADUN') || pegangKerusi(p, 'MP')) { return true; }
    var pru = Pr.getPRU ? Pr.getPRU(p) : null;
    return !!(pru && (pru.sejarah || []).some(function (x) { return x && x.hasil === 'menang'; }));
  }
  function menteri(p) { var K = KB(); return !!(K && K.getKabinet && K.getKabinet(p).hasGovernmentRole); }
  function pegangGLC(p) { var G = GL(); return !!(G && G.getGLC && G.getGLC(p).jawatan); }

  /** Senarai sebab tidak layak (kosong = layak untuk memohon, tanpa menyemak IP/Dana). */
  function halangan(p, d, k) {
    var s = d.syarat, o = [], u = umur(p), per = peringkatTertinggi(p);
    if (s.per && per < PERINGKAT[s.per] && !(s.atauMP && pegangKerusi(p, 'MP'))) {
      o.push(s.atauMP ? 'Perlu jawatan ' + PERINGKAT_NAMA[s.per] + ' atau kerusi Parlimen parti' : 'Perlu jawatan ' + PERINGKAT_NAMA[s.per] + ' parti');
    }
    if (s.umurMin && (u === null || u < s.umurMin)) { o.push('Perlu umur ' + s.umurMin + '+ (umur anda ' + (u === null ? '?' : u) + ')'); }
    if (s.umurMaks && u !== null && u > s.umurMaks) { o.push('Had umur ' + s.umurMaks + ' tahun (umur anda ' + u + ')'); }
    if (s.kerajaan && !kerusiKerajaan(p)) { o.push('Parti anda perlu dalam kerajaan'); }
    if (s.menang && !pernahMenang(p)) { o.push('Perlu pernah menang kerusi DUN atau Parlimen'); }
    if (s.ipMin && (Number(p.ip) || 0) < s.ipMin) { o.push('Perlu IP ' + s.ipMin + '+'); }
    if (s.perluPegang && !pegang(k, s.perluPegang)) { o.push('Perlu memegang ' + cari(s.perluPegang).nama + ' dahulu'); }
    if (d.tidakJikaPegang && pegang(k, d.tidakJikaPegang)) { o.push('Sudah memegang ' + cari(d.tidakJikaPegang).nama); }
    if (d.gajiTinggi && menteri(p)) { o.push('Tidak boleh bersama jawatan Menteri atau EXCO'); }
    if (d.gajiTinggi && pegangGLC(p)) { o.push('Tidak boleh bersama jawatan GLC'); }
    return o;
  }
  function peluang(p, d) {
    return clamp(d.asas + ((Number(p.ip) || 0) - d.ip) / (d.ip * 8) + ((Number(p.reputasi) || 50) - 50) * 0.003, 0.1, 0.95);
  }
  function pegang(k, id) { id = ALIAS[id] || id; return k.jawatan.filter(function (j) { return j.id === id; })[0] || null; }
  function bolehBerjawatanTinggi(p) { return !menteri(p) && !pegangGLC(p); }

  function senarai(p) {
    var k = getKomuniti(p), kini = idx(p);
    return JAWATAN.map(function (d) {
      var kos = S().kosSebenar ? S().kosSebenar(p, d.myr) : d.myr, sebab = halangan(p, d, k), milik = !!pegang(k, d.id);
      if (milik) { sebab = []; }
      else {
        if (k.jawatan.length >= CONFIG.MAKS && !(d.ganti && pegang(k, d.ganti))) { sebab.push('Sudah memegang ' + CONFIG.MAKS + ' jawatan komuniti'); }
        if ((Number(p.ip) || 0) < d.ip) { sebab.push('IP tidak cukup (perlu ' + d.ip + ')'); }
        if ((Number(p.myr) || 0) < kos) { sebab.push('Dana tidak cukup (perlu ' + rm(kos) + ')'); }
        var tunggu = k.cuba[d.id] ? CONFIG.TUNGGU_SEMULA - (kini - k.cuba[d.id]) : 0;
        if (tunggu > 0) { sebab.push('Lobi gagal baru-baru ini (tunggu ' + tunggu + ' bulan)'); }
      }
      return { id: d.id, jenis: d.jenis, sukan: d.sukan || null, ikon: d.ikon, nama: d.nama, ip: d.ip, myr: kos, ganjaran: d.ganjaran, risiko: d.risiko, gajiTinggi: !!d.gajiTinggi,
        peluang: Math.round(peluang(p, d) * 100), milik: milik, boleh: !milik && !sebab.length, sebab: sebab.join('; '), sebabList: sebab };
    });
  }

  function lobi(id, o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), d = cari(id);
    if (!p || p.tamat) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var k = getKomuniti(p), s = senarai(p).filter(function (x) { return x.id === id; })[0];
    if (!d || !s) { return { ok: false, ralat: 'Jawatan tidak dikenali.' }; }
    if (s.milik) { return { ok: false, ralat: 'Anda sudah memegang jawatan ini.' }; }
    if (!s.boleh) { return { ok: false, ralat: s.sebab }; }
    var lulus = rngBulan(p, o, id)() < peluang(p, d), kini = idx(p), kes, r;
    if (lulus) {
      if (d.ganti) { k.jawatan = k.jawatan.filter(function (x) { return x.id !== d.ganti; }); }
      k.jawatan.push({ id: d.id, mula: kini, tamat: kini + CONFIG.TEMPOH, konflik: 0, audit: 0 }); delete k.cuba[id];
      k.sejarah = k.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, nama: d.nama, hasil: 'dilantik' }]).slice(-10);
      r = simpan(k, { ip: -d.ip, myr: -s.myr }, { log: { tindakan: 'komuniti_jaya', nama: 'Dilantik: ' + d.nama, peringkat: 'ahli' } });
      return r.ok ? { ok: true, dilantik: true, mesej: 'Dilantik sebagai ' + d.nama + '. Ganjaran bulanan bermula.' } : { ok: false, ralat: r.ralat };
    }
    k.cuba[id] = kini; kes = { ip: -Math.round(d.ip * (1 - CONFIG.GAGAL_PULANG)), myr: -Math.round(s.myr * (1 - CONFIG.GAGAL_PULANG)) };
    r = simpan(k, kes, { log: { tindakan: 'komuniti_gagal', nama: 'Lobi gagal: ' + d.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, dilantik: false, mesej: 'Lobi ' + d.nama + ' gagal. Separuh kos hilang. Boleh cuba semula selepas ' + CONFIG.TUNGGU_SEMULA + ' bulan.' } : { ok: false, ralat: r.ralat };
  }

  function bulanBaki(p, j) { return j.tamat - idx(p); }
  function kosBaharui(p, d) { var kos = Math.round(d.myr * CONFIG.BAHARUI_KOS); return S().kosSebenar ? S().kosSebenar(p, kos) : kos; }
  function baharui(id) {
    var p = S().loadPlayer(), k = getKomuniti(p), j = pegang(k, id), d = cari(id);
    if (!j || !d) { return { ok: false, ralat: 'Anda tidak memegang jawatan ini.' }; }
    if (bulanBaki(p, j) > CONFIG.BAHARUI_DALAM) { return { ok: false, ralat: 'Pembaharuan hanya dalam ' + CONFIG.BAHARUI_DALAM + ' bulan terakhir tempoh.' }; }
    var kos = kosBaharui(p, d);
    if ((Number(p.myr) || 0) < kos) { return { ok: false, ralat: 'Dana tidak cukup (perlu ' + rm(kos) + ').' }; }
    j.tamat += CONFIG.TEMPOH;
    var r = simpan(k, { myr: -kos }, { log: { tindakan: 'komuniti_baharui', nama: 'Pembaharuan: ' + d.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: 'Jawatan ' + d.nama + ' diperbaharui 3 tahun (kos ' + rm(kos) + ').' } : { ok: false, ralat: r.ralat };
  }
  function letak(id) {
    var p = S().loadPlayer(), k = getKomuniti(p), j = pegang(k, id), d = cari(id);
    if (!j || !d) { return { ok: false, ralat: 'Anda tidak memegang jawatan ini.' }; }
    return tamat(k, p, j, d, 'letak', {}, 'komuniti_letak').ok ? { ok: true, mesej: 'Anda meletak jawatan ' + d.nama + '.' } : { ok: false, ralat: 'Gagal menyimpan.' };
  }
  function tamat(k, p, j, d, sebab, kes, log) {
    k.jawatan = k.jawatan.filter(function (x) { return x.id !== j.id; });
    k.sejarah = k.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, nama: d.nama, hasil: sebab }]).slice(-10);
    return simpan(k, kes || {}, { tanpaKesukaran: true, log: { tindakan: log, nama: 'Jawatan komuniti tamat: ' + d.nama, peringkat: 'ahli' } });
  }

  function ringkasan(p) {
    var k = getKomuniti(p), kini = idx(p);
    var pegangan = k.jawatan.map(function (j) {
      var d = cari(j.id), baki = bulanBaki(p, j);
      return { id: j.id, nama: d.nama, ikon: d.ikon, ganjaran: d.ganjaran, risiko: d.risiko, konflik: j.konflik, audit: j.audit, bulanBaki: baki,
        bolehBaharui: baki <= CONFIG.BAHARUI_DALAM, kosBaharui: kosBaharui(p, d) };
    });
    return { jawatan: pegangan, penuh: k.jawatan.length >= CONFIG.MAKS, bil: k.jawatan.length, senarai: senarai(p), jenis: JENIS, sejarah: k.sejarah, umur: umur(p) };
  }

  /** Bulanan: ganjaran, risiko, pemecatan, tamat. Sekali sebulan. */
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; }
    var k = getKomuniti(p), kunci = p.tahun + '-' + p.bulan; if (k.akhir === kunci || !k.jawatan.length) { return { peristiwa: ev }; }
    k.akhir = kunci;
    var ig = IG(), skor = ig && ig.getIntegriti ? Number(ig.getIntegriti(p).skor) : 50, u = umur(p), kini = idx(p);
    var jum = { ip: 0, myr: 0, reputasi: 0, akarUmbi: 0 }, denda = 0, repLain = 0, skorIg = 0;
    k.jawatan.slice().forEach(function (j) {
      var d = cari(j.id), s = d.syarat;
      if (d.gajiTinggi && !bolehBerjawatanTinggi(p)) { tamat(k, p, j, d, 'bertembung', {}, 'komuniti_tamat'); ev.push({ jenis: 'komuniti_tamat', mesej: 'Jawatan ' + d.nama + ' tamat kerana anda memegang jawatan Menteri, EXCO atau GLC.' }); return; }
      if (s.umurMaks && u !== null && u > s.umurMaks) { tamat(k, p, j, d, 'umur', {}, 'komuniti_tamat'); ev.push({ jenis: 'komuniti_tamat', mesej: 'Jawatan ' + d.nama + ' tamat kerana anda melebihi had umur ' + s.umurMaks + ' tahun.' }); return; }
      j.konflik = clamp(j.konflik + d.risiko.konflik, 0, 100); j.audit = clamp(j.audit + d.risiko.audit, 0, 100);
      var risiko = j.audit >= CONFIG.AUDIT_MULA || (d.risiko.audit > 0 && skor < CONFIG.SKOR_RENDAH);
      var kemungkinan = risiko ? clamp((j.audit - CONFIG.AUDIT_MULA) / 200 + (skor < CONFIG.SKOR_RENDAH ? 0.1 : 0), 0.02, 0.6) : 0;
      if (risiko && rngBulan(p, o, 'pecat' + j.id)() < kemungkinan) {
        var dn = Math.min(CONFIG.DENDA, Math.max(0, (Number(p.myr) || 0) + jum.myr - denda));
        denda += dn; repLain -= 5; skorIg -= 10; tamat(k, p, j, d, 'dipecat', {}, 'komuniti_pecat');
        ev.push({ jenis: 'komuniti_pecat', mesej: 'SPRM menyiasat dan anda dipecat daripada ' + d.nama + '. Denda ' + rm(dn) + ', Reputasi -5, Integriti Parti -10.' });
        return;
      }
      var g = d.ganjaran; jum.ip += g.ip || 0; jum.myr += g.myr || 0; jum.reputasi += g.reputasi || 0; jum.akarUmbi += g.akarUmbi || 0;
      if (j.konflik >= 60) { repLain -= 1; }
      if (kini >= j.tamat) { tamat(k, p, j, d, 'tamat', {}, 'komuniti_tamat'); ev.push({ jenis: 'komuniti_tamat', mesej: 'Tempoh jawatan ' + d.nama + ' tamat.' }); }
      // v14.5 (maklum balas baris 46): amaran sebelum tamat supaya pemain sempat memperbaharui
      else if (j.tamat - kini === CONFIG.BAHARUI_DALAM || j.tamat - kini === 1) { ev.push({ jenis: 'komuniti_amaran', mesej: 'Jawatan ' + d.nama + ' tamat dalam ' + (j.tamat - kini) + ' bulan. Perbaharui di kad Jawatan Komuniti, tab Tindakan (kos ' + rm(kosBaharui(p, d)) + ').' }); }
    });
    var kes = { ip: jum.ip, myr: jum.myr - denda, reputasi: jum.reputasi + repLain };
    if (jum.akarUmbi) { kes.kesetiaan = { akarUmbi: jum.akarUmbi }; }
    var ada = k.jawatan.length || ev.length;
    simpan(k, kes, { tanpaKesukaran: true, log: ada ? { tindakan: 'komuniti_bulanan', nama: 'Jawatan komuniti: ganjaran bulanan', peringkat: 'bulan' } : undefined });
    if (skorIg && ig && ig.ubahSkor) { ig.ubahSkor(skorIg, 'Dipecat daripada jawatan komuniti'); }
    return { peristiwa: ev };
  }

  /** v13.28 (maklum balas pemain): jangkaan elaun bulanan (RM) jawatan komuniti untuk pratonton tukar bulan. */
  function jangkaanBulanan(p) {
    var k = getKomuniti(p), n = 0;
    (k.jawatan || []).forEach(function (j) { var d = cari(j.id); if (!d || (d.gajiTinggi && !bolehBerjawatanTinggi(p))) { return; } n += Number(d.ganjaran && d.ganjaran.myr) || 0; });
    return n;
  }
  return { CONFIG: CONFIG, JENIS: JENIS, SUKAN: SUKAN, JAWATAN: JAWATAN, getKomuniti: getKomuniti, jangkaanBulanan: jangkaanBulanan, senarai: senarai, lobi: lobi, baharui: baharui, letak: letak, ringkasan: ringkasan, prosesBulan: prosesBulan };
});
/* js/komuniti-ui.js */
;/* ==========================================================================
   Nusa Politik — js/komuniti-ui.js   (v8.23)
   Dua kad "Jawatan Komuniti" di tab Tindakan: kad 1 (jenis + jawatan dipegang), kad 2 (jawatan bagi jenis dipilih).
   Bergantung pada js/komuniti.js dan W.NusaUI (esc).
   ========================================================================== */
(function (W) {
  'use strict';
  var KM = W.MyPolitikKomuniti;
  if (!KM) { return; }
  function esc(s) { return W.NusaUI ? W.NusaUI.esc(s) : String(s); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }
  var pilih = null, pilihSukan = 'badminton';
  function sp(t) { return '<span>' + esc(t) + '</span>'; }
  /* Setiap bahagian dalam <span> sendiri supaya padanan terjemahan EN berfungsi. */
  function ganjaranH(g) {
    var o = [];
    if (g.akarUmbi) { o.push(sp('akar umbi +' + g.akarUmbi)); }
    if (g.reputasi) { o.push(sp('reputasi +' + g.reputasi)); }
    if (g.ip) { o.push(sp('IP +' + NusaIP(g.ip))); }
    if (g.myr) { o.push(sp(rm(g.myr))); }
    return o.join(', ');
  }
  function kad(p) {
    try {
      if (p.tamat) { return ''; }
      var r = KM.ringkasan(p);
      var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🧭 Jawatan Komuniti</h2><p class="note" style="font-size:.78rem">Nama persatuan dan agensi ialah rekaan. Simulasi permainan.</p>' +
        '<div class="kv"><span>Jawatan dipegang</span><b>' + r.bil + ' / ' + KM.CONFIG.MAKS + '</b></div>';
      r.jawatan.forEach(function (j) {
        h += '<div style="margin:8px 0"><b>' + esc(j.ikon) + ' ' + esc(j.nama) + '</b><div class="note" style="font-size:.78rem;margin:2px 0 4px">' + ganjaranH(j.ganjaran) + ' ' + sp('sebulan') + ', ' + sp('baki ' + j.bulanBaki + ' bulan') +
          (j.risiko.audit ? ', ' + sp('Konflik ' + j.konflik + '%, Audit ' + j.audit + '%') : '') + '</div>' +
          (j.bolehBaharui ? '<button type="button" class="btn btn--sm" data-act="kom-baharui" data-id="' + esc(j.id) + '">Perbaharui 3 tahun (' + esc(rm(j.kosBaharui)) + ')</button> ' : '') +
          '<button type="button" class="btn btn--sm" data-act="kom-letak" data-id="' + esc(j.id) + '">Letak jawatan</button></div>';
      });
      h += '<p class="note" style="font-size:.8rem;margin-top:8px">Pilih jenis jawatan untuk dilobi. Kos: IP dan Dana. Gagal: separuh kos hilang. Tempoh 3 tahun.</p>';
      KM.JENIS.forEach(function (jn) {
        var ps = r.senarai.filter(function (x) { return x.jenis === jn.id; }), bil = ps.filter(function (x) { return x.boleh; }).length;
        h += '<div style="margin:6px 0"><b>' + esc(jn.ikon) + ' ' + esc(jn.nama) + '</b><div class="note" style="font-size:.78rem;margin:2px 0 4px">' + sp(ps.length + ' jawatan, ' + bil + ' layak sekarang') + '</div>' +
          '<button type="button" class="btn btn--sm' + (pilih === jn.id ? ' btn--gold' : '') + '" data-act="kom-jenis" data-id="' + esc(jn.id) + '">' + (pilih === jn.id ? 'Dipilih' : 'Pilih jenis') + '</button></div>';
      });
      h += '</section>';
      if (pilih) {
        var jn2 = KM.JENIS.filter(function (x) { return x.id === pilih; })[0];
        if (!jn2) { pilih = null; return h; }
        h += '<section class="card"><h2 class="card__title" style="margin:0 0 4px">' + esc(jn2.ikon) + ' ' + esc(jn2.nama) + '</h2>';
        if (pilih === 'sukan') {                                   // v8.29: pilih sukan dahulu
          if (!KM.SUKAN.some(function (sk) { return sk.id === pilihSukan; })) { pilihSukan = KM.SUKAN[0].id; }
          h += '<div class="note" style="font-size:.78rem;margin:2px 0 4px">' + sp('Pilih sukan:') + '</div><div class="btn-group" style="flex-wrap:wrap;margin-bottom:6px">' +
            KM.SUKAN.map(function (sk) { return '<button type="button" class="btn btn--sm' + (pilihSukan === sk.id ? ' btn--gold' : '') + '" data-act="kom-sukan" data-id="' + esc(sk.id) + '">' + esc(sk.ikon) + ' ' + sp(sk.nama) + '</button>'; }).join('') + '</div>';
        }
        r.senarai.filter(function (x) { return x.jenis === pilih && (pilih !== 'sukan' || x.sukan === pilihSukan); }).forEach(function (x) {
          h += '<div style="margin:8px 0"><b>' + esc(x.ikon) + ' ' + esc(x.nama) + '</b><div class="note" style="font-size:.78rem;margin:2px 0 4px">' + sp('Kos IP ' + x.ip + ' dan ' + rm(x.myr) + ', peluang ' + x.peluang + '%, ganjaran') + ' ' + ganjaranH(x.ganjaran) + ' ' + sp('sebulan') +
            (x.risiko.audit ? ', ' + sp('risiko Konflik dan Audit SPRM') : '') + '</div>' +
            (x.milik ? '<div class="note">Dipegang.</div>' :
              '<button type="button" class="btn btn--sm' + (x.boleh ? '' : ' is-off') + '" data-act="kom-lobi" data-id="' + esc(x.id) + '"' + (x.boleh ? '' : ' disabled') + '>Lobi</button>' +
              (x.boleh ? '' : x.sebabList.map(function (b) { return '<div class="note" style="font-size:.78rem">' + esc(b) + '</div>'; }).join(''))) + '</div>';
        });
        h += '<button type="button" class="btn btn--sm" data-act="kom-kembali">Kembali</button></section>';
      }
      return h;
    } catch (e) { return ''; }
  }
  W.NusaKomuniti_UI = { kad: kad, pilih: function (id) { pilih = id || null; }, sukan: function (id) { pilihSukan = id || 'badminton'; } };
})(window);
/* js/pindah.js */
;/* ==========================================================================
   Nusa Politik — js/pindah.js   (v8.28)
   Pindah Cawangan: menukar keahlian ke cawangan lain (negeri / Parlimen / DUN / cawangan baharu).
   Beza daripada "Bertanding Kerusi Lain" (v8.17): itu kekal ahli cawangan asal dan menjadi calon luar;
   ini menukar keahlian sebenar, tanpa penalti calon luar, tetapi dengan kos terus dan jawatan setempat hilang.

   Syarat: ahli >= 12 bulan di cawangan semasa; bukan Menteri / EXCO / ADUN / MP; tiada hukuman disiplin;
           tiada pilihan raya berjalan; belum pindah dalam 36 bulan lepas; bukan ke Sarawak (UMNO).
   v9.5: PBB boleh pindah antara Bahagian (DUN) dan Daerah Mengundi di Sarawak sahaja (peraturan lain sama). dunInfo dikemas kini ikut DUN baharu.
   Kos:    RM 2,000, 3 AP, IP -30%.
   Kesan:  jawatan Cawangan & Bahagian (termasuk sayap) hilang; jawatan Pusat kekal. Sokongan mula semula
           (akar umbi 25, AJK 25, ketua cawangan 25, perwakilan 0). Tidak boleh bertanding jawatan parti
           Cawangan / Bahagian selama 12 bulan di kawasan baharu. Tempoh keahlian parti TIDAK mula semula.
           Organisasi NPC, isu tempatan, pencabar dan aduan kawasan dijana semula (benih = id cawangan baharu).
   State:  p.pindah = { terakhir:{tahun,bulan}|null, sejakCawangan:{tahun,bulan}|null, menunggu:{tahun,bulan}|null, bil, sejarah:[...] }
   ANDAIAN: semua angka ialah penyeimbang simulasi; tahap kerusi ialah anggaran deterministik, bukan data sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPindah = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  /** v10.0: parti Sarawak (PBB mod penuh; PRS dan lain-lain mod ringan) guna enjin Sarawak yang sama. */
  function SW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function KJ() { return modul('MyPolitikKerjaya', 'kerjaya.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }

  var CONFIG = {
    BULAN_MIN: 12,                 // tempoh minimum di cawangan semasa
    JARAK: 36,                     // sekali setiap penggal (36 bulan)
    MENUNGGU: 12,                  // tempoh menunggu sebelum boleh bertanding jawatan Cawangan / Bahagian di kawasan baharu
    KOS_MYR: 2000, KOS_AP: 3, IP_POTONG: 0.3,
    SOKONGAN: { akarUmbi: 25, ajk: 25, ketuaCawangan: 25, perwakilan: 0 },
    NEGERI_TERLARANG: ['sarawak'], SARAWAK: /^(PAS|PKR|DAP|AMANAH|PSENDIRI)$/  // v17.21: parti yang mempunyai cawangan di Sarawak
  };

  function mutlak(t, b) { return (Number(t) || 0) * 12 + (Number(b) || 1); }
  function nm(x) { return String(x || '').toLowerCase().replace(/[^a-z]/g, ''); }

  function getPindah(p) {
    var x = p && p.pindah && typeof p.pindah === 'object' ? p.pindah : {};
    return {
      terakhir: x.terakhir || null, sejakCawangan: x.sejakCawangan || null, menunggu: x.menunggu || null,
      bil: Number(x.bil) || 0, sejarah: Array.isArray(x.sejarah) ? x.sejarah : []
    };
  }

  /** Bulan di cawangan semasa (dikira daripada pindahan terakhir, jika tiada daripada tarikh menjadi ahli). */
  function bulanDiCawangan(p) {
    var g = getPindah(p), mula = g.sejakCawangan || (p && p.keahlian ? { tahun: p.keahlian.sejakTahun, bulan: p.keahlian.sejakBulan } : null);
    if (!mula) { return 9999; }
    return Math.max(0, mutlak(p.tahun, p.bulan) - mutlak(mula.tahun, mula.bulan));
  }

  /** Bulan menunggu yang tinggal sebelum boleh bertanding jawatan Cawangan / Bahagian (0 = tiada sekatan). */
  function bakiMenunggu(p) {
    var g = getPindah(p); if (!g.menunggu) { return 0; }
    return Math.max(0, mutlak(g.menunggu.tahun, g.menunggu.bulan) - mutlak(p.tahun, p.bulan));
  }

  function pilihanRayaBerjalan(p) {
    var Pr = PR(); if (!Pr || !Pr.getPRU) { return false; }
    try { var pru = Pr.getPRU(p); return !!(pru && pru.aktif); } catch (e) { return false; }
  }
  function pegangKerusi(p) {
    var Pr = PR(); if (!Pr || !Pr.pegang) { return false; }
    try { return !!(Pr.pegang(p, 'ADUN') || Pr.pegang(p, 'MP')); } catch (e) { return false; }
  }
  function faktor(p) { var K = KJ(); try { return K && K.faktorKerjaya ? K.faktorKerjaya(p) : 1; } catch (e) { return 1; } }

  /**
   * Semak syarat. Pulang { boleh, syarat:[{id,teks,lulus,nota}], sebab:[...] }.
   */
  function semak(p) {
    var syarat = [], Et = ET(), g = getPindah(p);
    var bulan = bulanDiCawangan(p);
    syarat.push({ id: 'tempoh', teks: 'Ahli sekurang-kurangnya ' + CONFIG.BULAN_MIN + ' bulan di cawangan semasa', lulus: bulan >= CONFIG.BULAN_MIN, nota: bulan >= 9999 ? '' : Math.floor(bulan / 12) + ' tahun ' + (bulan % 12) + ' bulan' });
    var f = faktor(p), kerusi = pegangKerusi(p);
    syarat.push({ id: 'jawatan', teks: p && SW(p.parti) ? 'Bukan Menteri / Menteri Negeri dan tiada kerusi ADUN / MP' : 'Bukan Menteri / EXCO dan tiada kerusi ADUN / MP', lulus: f >= 1 && !kerusi, nota: '' });
    var e = Et && Et.getEtika ? Et.getEtika(p) : null;
    var hukum = !!(e && (e.status === 'digantung' || e.status === 'dilarang' || e.status === 'dipecat' || e.hukuman));
    syarat.push({ id: 'disiplin', teks: 'Tiada hukuman disiplin', lulus: !hukum, nota: '' });
    syarat.push({ id: 'pilihan', teks: 'Tiada pilihan raya sedang berjalan', lulus: !pilihanRayaBerjalan(p), nota: '' });
    if (p && p.parti === 'MIC') { var MIp = (typeof globalThis !== 'undefined' && globalThis.MyPolitikMIC) || null; if (!MIp) { try { MIp = require('./mic.js'); } catch (eM) { MIp = null; } } if (MIp) { syarat.push({ id: 'tahun_pemilihan', teks: 'Bukan Tahun Pemilihan MIC (Perkara 10.5)', lulus: !MIp.adalahTahunPemilihan(p, p.tahun), nota: '' }); } }      // v13.3
    var jarak = g.terakhir ? mutlak(p.tahun, p.bulan) - mutlak(g.terakhir.tahun, g.terakhir.bulan) : 9999;
    syarat.push({ id: 'had', teks: 'Sekali setiap penggal (3 tahun)', lulus: jarak >= CONFIG.JARAK, nota: g.terakhir ? (jarak >= CONFIG.JARAK ? '' : 'Boleh lagi dalam ' + (CONFIG.JARAK - jarak) + ' bulan') : '' });
    var kos = { myr: CONFIG.KOS_MYR, ap: CONFIG.KOS_AP };
    syarat.push({ id: 'kos', teks: 'Dana RM ' + kos.myr.toLocaleString('ms-MY') + ' dan ' + kos.ap + ' AP', lulus: Number(p.myr) >= kos.myr && Number(p.ap) >= kos.ap, nota: '' });
    var sebab = syarat.filter(function (x) { return !x.lulus; }).map(function (x) { return x.teks; });
    return { boleh: sebab.length === 0, syarat: syarat, sebab: sebab };
  }

  /** UMNO: Sarawak terlarang. PBB (v9.5): hanya Sarawak dibenarkan. */
  function negeriTerlarang(nama, parti) { var sarawak = CONFIG.NEGERI_TERLARANG.indexOf(nm(nama)) >= 0; return SW(parti) ? !sarawak : sarawak && !CONFIG.SARAWAK.test(parti || ''); }

  function ringkasJawatan(p) {
    var J = modul('MyPolitikJawatan', 'jawatan.js'), senarai = J && J.getJawatan ? J.getJawatan(p) : (Array.isArray(p.jawatanList) ? p.jawatanList : []);
    var hilang = [], kekal = [];
    senarai.forEach(function (j) { if (j.peringkat === 'cawangan' || j.peringkat === 'bahagian') { hilang.push(j); } else { kekal.push(j); } });
    return { hilang: hilang, kekal: kekal };
  }

  /** v9.5: PBB: tahap kerusi DUN ikut komposisi etnik (js/sarawak.js); null jika bukan PBB. */
  function tahapPBB(p) { var W9 = p && SW(p.parti) ? modul('MyPolitikSarawak', 'sarawak.js') : null, m = W9 && W9.maklumat ? W9.maklumat(p) : null; return m ? m.tahapNama : null; }
  function tahapAnggaran(bahagianNama) {
    var Pr = PR(); if (!Pr || !Pr.tahapKerusi) { return null; }
    var t = Pr.tahapKerusi({ kod: '', nama: String(bahagianNama || '') });
    return t === 'selamat' ? 'Selamat' : t === 'marginal' ? 'Marginal' : 'Sukar';
  }

  /** Perbandingan sebelum / selepas untuk paparan semakan. c = objek cawangan data.js. */
  function pratonton(p, c, extra) {
    var S_ = S(), ik = S_.identitiKawasan(c), j = ringkasJawatan(p), k = p.kesetiaan || {};
    var ip1 = Math.max(0, Math.round((Number(p.ip) || 0) * (1 - CONFIG.IP_POTONG)));
    return {
      sebelum: { cawangan: p.cawangan, bahagian: p.bahagian, dun: p.dun, negeri: p.negeri, tahap: tahapPBB(p) || tahapAnggaran(p.bahagian), jawatan: j.hilang.map(function (x) { return x.jawatan; }), akarUmbi: Math.round(k.akarUmbi || 0), ajk: Math.round(k.ajk || 0), ip: Math.round(p.ip), myr: Math.round(p.myr), ap: p.ap },
      selepas: { cawangan: ik.cawangan, bahagian: ik.bahagian, dun: ik.dun, negeri: ik.negeri, tahap: (extra && extra.dunInfo && tahapPBB({ parti: 'PBB', dunInfo: extra.dunInfo })) || tahapAnggaran(ik.bahagian), jawatan: [], akarUmbi: CONFIG.SOKONGAN.akarUmbi, ajk: CONFIG.SOKONGAN.ajk, ip: ip1, myr: Math.round(p.myr) - CONFIG.KOS_MYR, ap: p.ap - CONFIG.KOS_AP },
      jawatanKekal: j.kekal.map(function (x) { return x.jawatan; }),
      menunggu: CONFIG.MENUNGGU, sama: ik.id === p.id, terlarang: negeriTerlarang(ik.negeri, p.parti)
    };
  }

  /**
   * Laksanakan pindahan. c = objek cawangan data.js. Pulang { ok, mesej, ralat }.
   * Menulis satu kali melalui applyEffects (kos + patch identiti + reset setempat).
   */
  function pindah(c, extra) {
    var Sv = S(), p = Sv && Sv.loadPlayer();
    if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var sm = semak(p);
    if (!sm.boleh) { return { ok: false, ralat: 'Syarat belum dipenuhi: ' + sm.sebab.join('; ') + '.' }; }
    var ik = Sv.identitiKawasan(c);
    if (ik.id === p.id) { return { ok: false, ralat: 'Anda sudah menjadi ahli cawangan ini.' }; }
    if (negeriTerlarang(ik.negeri, p.parti)) { return { ok: false, ralat: SW(p.parti) ? 'PBB tiada cawangan di luar Sarawak.' : 'Parti anda tiada cawangan di Sarawak.' }; }
    var j = ringkasJawatan(p), g = getPindah(p), tahun = p.tahun, bulan = p.bulan;
    var menunggu = mutlak(tahun, bulan) + CONFIG.MENUNGGU, mt = Math.floor((menunggu - 1) / 12), mb = ((menunggu - 1) % 12) + 1;
    var dari = { cawangan: p.cawangan, bahagian: p.bahagian, negeri: p.negeri };
    var sejarah = g.sejarah.concat([{ tahun: tahun, bulan: bulan, dari: dari.cawangan + ', ' + dari.bahagian, ke: ik.cawangan + ', ' + ik.bahagian }]).slice(-5);
    var perwakilan = Object.assign({}, p.perwakilan || {}, { cawangan: 0, bahagian: 0, sayapCawangan: 0 });
    var kes = Object.assign({}, p.kesetiaan || {}, CONFIG.SOKONGAN);
    var patch = {
      negeri: ik.negeri, bahagian: ik.bahagian, dun: ik.dun, cawangan: ik.cawangan, id: ik.id, kod: ik.kod, cawanganInfo: ik.cawanganInfo,
      dunInfo: SW(p.parti) && extra && extra.dunInfo ? extra.dunInfo : p.dunInfo,
      jawatanList: j.kekal, jawatan: j.kekal.length ? j.kekal.slice().sort(function (a, b) { return (b.pangkat || 0) - (a.pangkat || 0); })[0].jawatan : 'Ahli Biasa',
      perwakilan: perwakilan, kesetiaan: kes,
      ip: Math.max(0, Math.round((Number(p.ip) || 0) * (1 - CONFIG.IP_POTONG))),
      isu: [], kawasan: null, cabaran: null, amaranAktif: false,
      rival: Object.assign({}, p.rival || {}, { senaraiPencabar: {}, amaran: [] }),
      pindah: { terakhir: { tahun: tahun, bulan: bulan }, sejakCawangan: { tahun: tahun, bulan: bulan }, menunggu: { tahun: mt, bulan: mb }, bil: g.bil + 1, sejarah: sejarah }
    };
    var r = Sv.applyEffects({ myr: -CONFIG.KOS_MYR, ap: -CONFIG.KOS_AP }, {
      kiraTindakan: false, pindahan: true, patch: patch,
      log: { tindakan: 'pindah_cawangan', nama: 'Pindah Cawangan: ' + dari.cawangan + ' → ' + ik.cawangan, peringkat: 'keahlian' }
    });
    if (!r || !r.ok) { return { ok: false, ralat: (r && r.ralat) || 'Pindahan gagal disimpan.' }; }
    return { ok: true, mesej: 'Anda kini ahli ' + ik.cawangan + ', ' + ik.bahagian + '.', hilang: j.hilang.length, profil: r.profil };
  }

  /** Sekatan bertanding jawatan parti Cawangan / Bahagian semasa tempoh menunggu. Pulang { terbuka:false, sebab } atau null. */
  function sekatBertanding(p, peringkat) {
    if (peringkat !== 'cawangan' && peringkat !== 'bahagian') { return null; }
    var b = bakiMenunggu(p);
    return b > 0 ? { terbuka: false, sebab: 'Anda baru berpindah cawangan. Tunggu ' + b + ' bulan lagi sebelum boleh bertanding jawatan parti Cawangan atau Bahagian.' } : null;
  }

  function ringkasan(p) {
    var g = getPindah(p);
    return { semak: semak(p), bulanDiCawangan: bulanDiCawangan(p), bakiMenunggu: bakiMenunggu(p), bil: g.bil, sejarah: g.sejarah, terakhir: g.terakhir };
  }

  return {
    CONFIG: CONFIG, getPindah: getPindah, semak: semak, pratonton: pratonton, pindah: pindah, bulanDiCawangan: bulanDiCawangan,
    bakiMenunggu: bakiMenunggu, sekatBertanding: sekatBertanding, ringkasan: ringkasan, negeriTerlarang: negeriTerlarang
  };
});
/* js/pindah-ui.js */
;/* ==========================================================================
   Nusa Politik — js/pindah-ui.js   (v8.28)
   Kad "Pindah Cawangan" (tab Pemilihan, bawah Tataetika & Tempoh Keahlian) dan dua langkah modal:
   1) pilih kawasan baharu (negeri -> Parlimen -> DUN -> cawangan, sama seperti pendaftaran), 2) semak sebelum / selepas dan sahkan.
   Bergantung pada js/pindah.js, js/data.js dan W.NusaUI.
   ========================================================================== */
(function (W) {
  'use strict';
  /** v10.0: parti Sarawak (PBB mod penuh; PRS dan lain-lain mod ringan) guna enjin Sarawak yang sama. */
  function SW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }
  var PD = W.MyPolitikPindah, D = W.MyPolitikData, S = W.MyPolitikSave;
  if (!PD) { return; }
  function U() { return W.NusaUI; }
  function esc(s) { return U() ? U().esc(s) : String(s); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }
  function sp(t) { return '<span>' + esc(t) + '</span>'; }
  function toast(t, j) { if (U()) { U().toast(t, j); } }

  function kad(p) {
    try {
      if (p.tamat || p.mulaBebas) { return ''; }
      var r = PD.ringkasan(p), C = PD.CONFIG;
      var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏠 Pindah Cawangan</h2>' +
        '<p class="note" style="font-size:.78rem">' + sp('Tukar keahlian ke cawangan lain. Jawatan Cawangan dan Bahagian hilang, sokongan bermula semula. Simulasi sahaja.') + '</p>';
      r.semak.syarat.forEach(function (x) {
        h += '<div class="kv"><span>' + (x.lulus ? '✅ ' : '⛔ ') + sp(x.teks) + '</span><b>' + (x.nota ? sp(x.nota) : '') + '</b></div>';
      });
      if (r.bakiMenunggu) { h += '<div class="kv"><span>' + sp('Tempoh menunggu bertanding jawatan Cawangan / Bahagian') + '</span><b>' + r.bakiMenunggu + ' ' + sp('bulan') + '</b></div>'; }
      h += '<p class="note" style="font-size:.8rem;margin-top:8px">' + sp('Kos: ' + rm(C.KOS_MYR) + ', ' + C.KOS_AP + ' AP dan IP -' + Math.round(C.IP_POTONG * 100) + '%. ' + (SW(p.parti) ? 'Hanya antara Bahagian dan Cawangan di Sarawak.' : PD.negeriTerlarang('Sarawak', p.parti) ? 'Tidak boleh pindah ke Sarawak.' : 'Boleh pindah ke semua negeri yang ada cawangan parti anda.')) + '</p>' +
        '<button type="button" class="btn btn--sm' + (r.semak.boleh ? ' btn--gold' : ' is-off') + '" data-act="pindah-mula"' + (r.semak.boleh ? '' : ' disabled') + '>Pindah Cawangan…</button>';
      if (r.sejarah.length) {
        h += '<details class="note" style="margin-top:8px"><summary>' + sp('Sejarah pindahan') + '</summary><ul style="margin:6px 0 0;padding-left:18px">' +
          r.sejarah.slice().reverse().map(function (x) { return '<li>' + esc(x.bulan + '/' + x.tahun + ': ' + x.dari + ' → ' + x.ke) + '</li>'; }).join('') + '</ul></details>';
      }
      return h + '</section>';
    } catch (e) { return ''; }
  }

  /* ----- data kawasan (dimuat ikut negeri, seperti pendaftaran) ----- */
  var cacheTab = {}, senarai = null, senaraiParti = null;
  async function senaraiNegeri() {
    var CFG = W.MYPOLITIK_CONFIG || {};
    var pM = S.loadPlayer(); if (pM && senaraiParti !== pM.parti) { senarai = null; senaraiParti = pM.parti; }   // v17.21: muat semula selepas lompat parti
    if (!senarai && pM && (pM.parti === 'MCA' || pM.parti === 'MIC' || pM.parti === 'PPP' || pM.parti === 'PBRS' || pM.parti === 'PAS' || pM.parti === 'PKR' || pM.parti === 'DAP' || pM.parti === 'AMANAH' || pM.parti === 'BERSATU' || pM.parti === 'BERJASA' || pM.parti === 'PSM' || /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(pM.parti))) {                                   // v13.1: MCA: kawasan operasi MCA sahaja; v13.3: MIC
      var rM = await fetch(W.MyPolitikParti.info(pM.parti).data, { cache: 'no-cache' }); if (!rM.ok) { throw new Error('HTTP ' + rM.status); }
      var hM = D.rowsToHierarchy(D.teksKeBaris(await rM.text())); senarai = { tab: null, data: hM, nama: hM.negeri.map(function (n) { return n.nama; }) };
    }
    if (!senarai) {
      var sen = null; try { sen = D.loadSenaraiTab ? await D.loadSenaraiTab({ appsScriptUrl: CFG.appsScriptUrl }) : null; } catch (e) { sen = null; }
      if (sen && sen.tab && sen.tab.length) { senarai = { tab: sen.tab, nama: sen.tab.map(function (t) { return D.namaNegeriTab(t); }) }; }
      else {
        var h = await D.loadPartyData({ url: CFG.sheetCsvUrl || D.CONFIG.SHEET_CSV_URL, appsScriptUrl: CFG.appsScriptUrl });
        senarai = { tab: null, data: h, nama: h.negeri.map(function (n) { return n.nama; }) };
      }
    }
    return senarai;
  }
  async function bahagianNegeri(nama) {
    var CFG = W.MYPOLITIK_CONFIG || {}, s = await senaraiNegeri();
    if (!s.tab) { var n = s.data.negeri.filter(function (x) { return x.nama === nama; })[0]; return n ? n.bahagian : []; }
    var tab = s.tab.filter(function (t) { return D.namaNegeriTab(t) === nama; })[0];
    if (!tab) { return []; }
    if (!cacheTab[nama]) { cacheTab[nama] = await D.loadPartyData({ appsScriptUrl: CFG.appsScriptUrl, tab: tab }); }
    return cacheTab[nama].bahagian || [];
  }

  /** v9.5: PBB: pilih Bahagian (DUN) dan Cawangan (Daerah Mengundi) di Sarawak. Pulang { c, dunInfo } atau null. */
  async function pilihKawasanPBB(p) {
    toast('Memuatkan senarai kawasan…', 'ok');
    var PT = W.MyPolitikParti, h, dunData = null;
    try {
      var res = await fetch(PT.info(p.parti).data, { cache: 'no-cache' }); if (!res.ok) { throw new Error('HTTP ' + res.status); }
      h = D.rowsToHierarchy(D.teksKeBaris(await res.text()));
      h.bahagian.forEach(function (b) { b.cawangan.forEach(function (c) { if (c.kumpulan) { c.kumpulan.wanita += c.kumpulan.puteri; c.kumpulan.puteri = 0; c.kumpulan.langsung = false; } }); });
      try { var rd = await fetch('data/pbb-dun.json', { cache: 'no-cache' }); dunData = rd.ok ? await rd.json() : null; } catch (e2) { dunData = null; }
    } catch (e) { toast('Senarai kawasan tidak dapat dimuatkan. Semak sambungan internet.', 'ralat'); return null; }
    function opsi(arr, fn, tajuk) { return '<option value="">' + esc(tajuk) + '</option>' + arr.map(function (x, i) { return '<option value="' + i + '">' + esc(fn(x)) + '</option>'; }).join(''); }
    var isi = '<p>' + sp('Pilih kawasan baharu. Kos dan kesan ditunjukkan pada langkah seterusnya.') + '</p>' +
      '<label class="note" for="pd-bhg">Bahagian (DUN)</label><select id="pd-bhg" style="width:100%;margin:4px 0 8px">' + opsi(h.bahagian, function (b) { return b.nama + ' (N.' + parseInt(b.kod, 10) + ')'; }, 'Pilih bahagian') + '</select>' +
      '<label class="note" for="pd-caw">Cawangan (Daerah Mengundi)</label><select id="pd-caw" style="width:100%;margin:4px 0 8px" disabled><option value="">Pilih bahagian dahulu</option></select>';
    var pr = U().modal({ tajuk: '🏠 Pindah Cawangan', isi: isi, butang: [{ label: 'Batal', nilai: false }, { label: 'Seterusnya', nilai: true, kelas: 'btn--gold', nonaktif: true }] });
    var el = W.document.getElementById('modal-isi'), kaki = W.document.getElementById('modal-kaki'), seterus = kaki && kaki.querySelector('button:last-child');
    var terpilih = null, bhg = null, cws = [];
    if (el) {
      var sB = el.querySelector('#pd-bhg'), sC = el.querySelector('#pd-caw');
      sB.addEventListener('change', function () {
        terpilih = null; if (seterus) { seterus.disabled = true; }
        bhg = sB.value === '' ? null : h.bahagian[+sB.value];
        if (!bhg) { sC.innerHTML = '<option value="">Pilih bahagian dahulu</option>'; sC.disabled = true; return; }
        cws = (bhg.dun && bhg.dun[0] ? bhg.dun[0].cawangan : []) || [];
        sC.innerHTML = opsi(cws, function (c) { return c.nama + ' (' + c.kod + ')'; }, 'Pilih cawangan'); sC.disabled = false;
      });
      sC.addEventListener('change', function () {
        terpilih = sC.value === '' ? null : cws[+sC.value];
        if (terpilih && S.identitiKawasan(terpilih).id === p.id) { toast('Anda sudah menjadi ahli cawangan ini.', 'ralat'); terpilih = null; }
        if (seterus) { seterus.disabled = !terpilih; }
      });
    }
    var ya = await pr;
    if (!(ya && terpilih && bhg)) { return null; }
    return { c: terpilih, dunInfo: dunData ? dunData[parseInt(bhg.kod, 10)] || null : null };
  }

  async function pilihKawasan(p) {
    toast('Memuatkan senarai kawasan…', 'ok');
    var s;
    try { s = await senaraiNegeri(); } catch (e) { toast('Senarai kawasan tidak dapat dimuatkan. Semak sambungan internet.', 'ralat'); return null; }
    var negeri = s.nama.filter(function (n) { return !PD.negeriTerlarang(n, p.parti); });
    function opsi(arr, fn, tajuk) { return '<option value="">' + esc(tajuk) + '</option>' + arr.map(function (x, i) { return '<option value="' + i + '">' + esc(fn(x)) + '</option>'; }).join(''); }
    var isi = '<p>' + sp('Pilih kawasan baharu. Kos dan kesan ditunjukkan pada langkah seterusnya.') + '</p>' +
      '<label class="note" for="pd-negeri">Negeri</label><select id="pd-negeri" style="width:100%;margin:4px 0 8px">' + opsi(negeri, function (x) { return x; }, 'Pilih negeri') + '</select>' +
      '<label class="note" for="pd-bhg">Bahagian (Parlimen)</label><select id="pd-bhg" style="width:100%;margin:4px 0 8px" disabled><option value="">Pilih negeri dahulu</option></select>' +
      '<label class="note" for="pd-dun">DUN</label><select id="pd-dun" style="width:100%;margin:4px 0 8px" disabled><option value="">Pilih bahagian dahulu</option></select>' +
      '<label class="note" for="pd-caw">Cawangan</label><select id="pd-caw" style="width:100%;margin:4px 0 8px" disabled><option value="">Pilih DUN dahulu</option></select>';
    var pr = U().modal({ tajuk: '🏠 Pindah Cawangan', isi: isi, butang: [{ label: 'Batal', nilai: false }, { label: 'Seterusnya', nilai: true, kelas: 'btn--gold', nonaktif: true }] });
    var el = W.document.getElementById('modal-isi'), kaki = W.document.getElementById('modal-kaki'), seterus = kaki && kaki.querySelector('button:last-child');
    var terpilih = null, bhgs = [], duns = [], cws = [];
    if (el) {
      var sN = el.querySelector('#pd-negeri'), sB = el.querySelector('#pd-bhg'), sD = el.querySelector('#pd-dun'), sC = el.querySelector('#pd-caw');
      function set(sel, arr, fn, tajuk, hidup) { sel.innerHTML = opsi(arr, fn, tajuk); sel.disabled = !hidup; }
      function reset(sel, t) { sel.innerHTML = '<option value="">' + esc(t) + '</option>'; sel.disabled = true; }
      sN.addEventListener('change', async function () {
        terpilih = null; if (seterus) { seterus.disabled = true; }
        reset(sD, 'Pilih bahagian dahulu'); reset(sC, 'Pilih DUN dahulu');
        if (sN.value === '') { reset(sB, 'Pilih negeri dahulu'); return; }
        reset(sB, 'Memuatkan…');
        try { bhgs = await bahagianNegeri(negeri[+sN.value]); } catch (e) { reset(sB, 'Data gagal dimuatkan'); return; }
        set(sB, bhgs, function (b) { return b.nama + ' (P.' + b.kod + ')'; }, 'Pilih bahagian', true);
      });
      sB.addEventListener('change', function () {
        terpilih = null; if (seterus) { seterus.disabled = true; } reset(sC, 'Pilih DUN dahulu');
        var b = sB.value === '' ? null : bhgs[+sB.value];
        if (!b) { reset(sD, 'Pilih bahagian dahulu'); return; }
        duns = b.dun || [];
        if (b.tiadaDUN && duns[0]) { reset(sD, 'Tiada DUN'); cws = duns[0].cawangan; set(sC, cws, function (c) { return c.nama + ' (' + c.kod + ')'; }, 'Pilih cawangan', true); }
        else { set(sD, duns, function (d) { return d.nama + ' (N.' + d.kod + ')'; }, 'Pilih DUN', true); }
      });
      sD.addEventListener('change', function () {
        terpilih = null; if (seterus) { seterus.disabled = true; }
        var d = sD.value === '' ? null : duns[+sD.value];
        if (!d) { reset(sC, 'Pilih DUN dahulu'); return; }
        cws = d.cawangan; set(sC, cws, function (c) { return c.nama + ' (' + c.kod + ')'; }, 'Pilih cawangan', true);
      });
      sC.addEventListener('change', function () {
        terpilih = sC.value === '' ? null : cws[+sC.value];
        if (terpilih && S.identitiKawasan(terpilih).id === p.id) { toast('Anda sudah menjadi ahli cawangan ini.', 'ralat'); terpilih = null; }
        if (seterus) { seterus.disabled = !terpilih; }
      });
    }
    var ya = await pr;
    return ya && terpilih ? terpilih : null;
  }

  function baris(label, a, b) { return '<tr><th scope="row">' + esc(label) + '</th><td>' + a + '</td><td>' + b + '</td></tr>'; }

  async function mula() {
    var p = S.loadPlayer(); if (!p) { return; }
    var sm = PD.semak(p);
    if (!sm.boleh) { toast('Belum memenuhi syarat: ' + sm.sebab[0], 'ralat'); return; }
    var c, extra = null;
    if (SW(p.parti)) { var pk = await pilihKawasanPBB(p); if (!pk) { return; } c = pk.c; extra = { dunInfo: pk.dunInfo }; }
    else { c = await pilihKawasan(p); }
    if (!c) { return; }
    var pt = PD.pratonton(p, c, extra), a = pt.sebelum, b = pt.selepas;
    function teksJ(arr) { return arr.length ? arr.map(esc).join(', ') : sp('Tiada'); }
    var isi = '<p>' + sp('Semak perubahan sebelum mengesahkan. Pindahan ini tidak boleh dibatalkan.') + '</p>' +
      '<table class="tbl" style="width:100%;font-size:.82rem"><thead><tr><th></th><th>' + sp('Sebelum') + '</th><th>' + sp('Selepas') + '</th></tr></thead><tbody>' +
      baris('Cawangan', esc(a.cawangan), esc(b.cawangan)) + baris('Bahagian', esc(a.bahagian), esc(b.bahagian)) +
      baris(SW(p.parti) ? 'Tahap kerusi DUN' : 'Tahap kerusi Parlimen (anggaran)', esc(a.tahap || '-'), esc(b.tahap || '-')) +
      baris('Jawatan Cawangan / Bahagian', teksJ(a.jawatan), teksJ([])) +
      baris('Sokongan akar umbi', a.akarUmbi, b.akarUmbi) + baris('Sokongan AJK', a.ajk, b.ajk) +
      baris('IP', a.ip, b.ip) + baris('Dana', esc(rm(a.myr)), esc(rm(b.myr))) + baris('AP', a.ap, b.ap) + '</tbody></table>' +
      '<p class="note" style="font-size:.8rem">' + sp('Jawatan Pusat kekal. Tempoh keahlian parti tidak mula semula. Anda tidak boleh bertanding jawatan parti Cawangan / Bahagian selama ' + pt.menunggu + ' bulan, tetapi boleh dicalonkan PRU / PRN seperti biasa.') + '</p>';
    var ok = await U().modal({ tajuk: '🏠 Sahkan Pindah Cawangan', isi: isi, butang: [{ label: 'Batal', nilai: false }, { label: 'Sahkan Pindah', nilai: true, kelas: 'btn--gold' }] });
    if (!ok) { return; }
    if (W.MyPolitikUndo && W.MyPolitikUndo.kunci) { W.MyPolitikUndo.kunci(); }
    var r = PD.pindah(c, extra);
    toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat');
    if (U()) { U().render(); }
  }

  W.NusaPindah_UI = { kad: kad, mula: mula };
})(window);
