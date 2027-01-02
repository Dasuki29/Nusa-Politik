/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/lompat-ui.js */
;/* ==========================================================================
   Nusa Politik — js/lompat-ui.js   (v13.90)
   Kad "🔀 Lompat Parti" dalam tab Profil (sebelah Pindah Cawangan). Logik dalam js/lompat.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var LP = W.MyPolitikLompat, S = W.MyPolitikSave;
  if (!LP || !S) { return; }
  var pilih = null;
  var esc = W.NusaAsas.esc;
  function UI() { return W.NusaUI || {}; }
  var KUMP = [['BN', 'Barisan Nasional', 'assets/images/logo-bn.png'], ['PN', 'Perikatan Nasional', 'assets/images/logo-pn.svg'], ['PH', 'Pakatan Harapan', 'assets/images/logo-ph.jpg'],
    ['GRS', 'Gabungan Rakyat Sabah', 'assets/images/logo-grs.png'], ['GPS', 'Gabungan Parti Sarawak', 'assets/images/logo-gps.png'], ['LAIN', 'Lain-lain', '']];
  function logo(kod) { var P = W.MyPolitikParti, i = P && P.info ? P.info(kod) : null; return (i && i.logo) || 'assets/images/logo-placeholder.svg'; }
  function htmlKesan(k, ke, ringkas) {
    var C = LP.CONFIG, h = '';
    if (k.kerusi.length) { h += '<div class="lp-amaran">⚠️ Perkara 49A: anda ' + k.kerusi.map(function (x) { return (x.jenis === 'MP' ? 'Ahli Parlimen ' : 'ADUN ') + esc(x.nama); }).join(' dan ') + (k.dipecat ? '. Anda menang kerusi itu sebagai calon Bebas: menyertai parti = kerusi dikosongkan dan PRK diadakan bulan depan. Anda boleh bertanding PRK atas tiket ' : '. Keluar parti = kerusi dikosongkan dan PRK diadakan bulan depan. Anda boleh bertanding PRK atas tiket ') + esc(ke) + '.</div>'; }   // v15.15: wakil Bebas (dipecat) yang menyertai parti
    if (k.dipecat) { h += '<p class="note">' + (k.kerusi.length ? 'Anda Ahli Politik Bebas (dipecat): tiada penalti Reputasi.' : 'Anda Ahli Politik Bebas (dipecat): kerusi kekal dan tiada penalti Reputasi.') + '</p>'; }   // v15.15: dahulu "kerusi kekal" walaupun kerusi Bebas dikosongkan
    var baris = [['Jawatan parti', k.jawatan.length ? k.jawatan.join(', ') + ': hilang' : 'Tiada', !!k.jawatan.length], ['Jawatan kerajaan', k.kerajaan ? k.kerajaan + ': hilang' : 'Tiada', !!k.kerajaan],
      ['Keahlian parti baharu', 'Ahli Biasa · pilih cawangan baharu', false], ['Keluarga dalam parti', 'Ikut berpindah · jawatan sayap lama tamat', false], ['Tempoh keahlian', 'Bermula semula', false], ['IP', '→ ' + k.ip + ' (−50%)', true],
      ['Sokongan akar umbi', 'Mula ' + k.akarUmbi + '%', false], ['Reputasi', k.reputasi ? k.reputasi + ' · label "Katak Politik" ' + C.KATAK_BULAN + ' bulan' : 'Tiada perubahan', !!k.reputasi],
      ['Dana, harta, gelaran, pendidikan, trofi', 'Kekal', false], ['Bank dan saham', 'Kekal', false], ['Keluarga dan riwayat kerjaya', 'Kekal', false],
      ['Imej Awam', k.imej ? String(k.imej) : 'Tiada perubahan', !!k.imej], ['Rekod SPRM', k.sprm ? 'Kekal (tidak dipadam)' : 'Kekal', !!k.sprm]];   // v14.54
    var jadual = baris.map(function (b) { return '<div class="lp-k"><span>' + esc(b[0]) + '</span><b class="' + (b[2] ? 'jm-amaran' : '') + '">' + esc(b[1]) + '</b></div>'; }).join('');
    if (ringkas) {                                                                                       // v13.90: ringkasan + jadual dilipat
      var r = ['IP −50%'].concat(k.reputasi ? ['Reputasi ' + k.reputasi, '🐸 Katak Politik ' + C.KATAK_BULAN + ' bulan'] : []);
      return h + '<p class="lp-ring"><b class="jm-amaran">' + r.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join(' · ') + '</b> · <span>Dana, harta dan gelaran kekal.</span></p><details class="lp-kunci"><summary><span>Lihat kesan penuh</span> (' + baris.length + ')</summary>' + jadual + '</details>';
    }
    return h + baris.map(function (b) { return '<div class="lp-k"><span>' + esc(b[0]) + '</span><b class="' + (b[2] ? 'jm-amaran' : '') + '">' + esc(b[1]) + '</b></div>'; }).join('');
  }
  function kad(p) {
    try {
      if (!p || p.tamat) { return ''; }
      var k = LP.keadaan(p), h = '<section class="card lp-kad"><h2 class="card__title" style="margin:0 0 4px">🔀 Lompat Parti</h2>';
      if (k.katak) { h += '<p class="note">🐸 Label "Katak Politik" aktif.</p>'; }
      if (k.lompat.sejarah.length) { h += '<p class="note" data-jenama-skip>Rekod: ' + esc(k.lompat.sejarah.map(function (x) { return x.dari + ' → ' + x.ke + ' (' + x.tahun + ')'; }).join(' · ')) + '</p>'; }
      if (p.lompatTertunda) { return h + '<p class="note"><span>Pendaftaran parti baharu belum selesai.</span></p><a class="btn btn--primary btn--block" href="index.html#daftar">Sambung pendaftaran</a><button type="button" class="btn btn--ghost btn--block" data-lp="batal" style="margin-top:8px">Batal tukar parti</button></section>'; }   // v16.70 (baris 264, 300)
      if (!k.boleh) { return h + '<p class="note">🔒 ' + esc(k.sebab) + '</p></section>'; }
      h += '<p class="note" style="margin:0 0 4px">Keluar parti dan sertai parti lain di negeri anda. Watak dan harta kekal; kerjaya parti bermula semula. Sekali setiap ' + LP.CONFIG.JEDA_TAHUN + ' tahun.</p>';
      // v13.90: grid cip ikut gabungan; parti yang tidak bergerak di negeri anda dilipat
      var ada = k.pilihan.filter(function (c) { return c.aktif; }), luar = k.pilihan.filter(function (c) { return !c.aktif; });
      KUMP.forEach(function (g) {
        var cs = ada.filter(function (c) { return c.gab === g[0]; }); if (!cs.length) { return; }
        var mesra = cs.some(function (c) { return c.mesra; });
        h += '<div class="lp-g">' + (g[2] ? '<img src="' + g[2] + '" alt="" data-netral>' : '') + esc(g[1]) + (mesra ? ' <span class="lp-g__m">· 🤝 sambutan lebih mesra</span>' : '') + '</div><div class="lp-grid">' +
          cs.map(function (c) {
            return '<label class="lp-chip' + (pilih === c.kod ? ' lp-chip--on' : '') + (c.boleh ? '' : ' lp-chip--x') + '"' + (c.boleh ? '' : ' title="' + esc(c.sebab) + '"') + '><input type="radio" name="lp-parti" value="' + c.kod + '" data-lp-pilih' + (pilih === c.kod ? ' checked' : '') + (c.boleh ? '' : ' disabled') + '>' +
              '<img src="' + esc(logo(c.kod)) + '" alt="" data-netral><span data-jenama-skip>' + esc(c.nama) + '</span>'   /* v14.5: nama parti asal, bukan ditukar ikut parti pemain (maklum balas baris 43) */ + (pilih === c.kod ? '<i class="lp-chip__m">✔</i>' : c.mesra ? '<i class="lp-chip__m">🤝</i>' : '') + '</label>';
          }).join('') + '</div>';
      });
      var tolak = ada.filter(function (c) { return !c.boleh; })[0]; if (tolak) { h += '<p class="note jm-amaran" style="margin:6px 0 0">' + esc(tolak.sebab) + '</p>'; }
      if (luar.length) {
        var sab = luar.filter(function (c) { return /Sabah/.test(c.sebab); }).map(function (c) { return c.nama; }), sar = luar.filter(function (c) { return /Sarawak/.test(c.sebab); }).map(function (c) { return c.nama; });
        var lain = luar.filter(function (c) { return !/Sabah|Sarawak/.test(c.sebab); }).map(function (c) { return c.nama; });
        h += '<details class="lp-kunci"><summary>🔒 ' + luar.length + ' <span>parti tidak bergerak di negeri anda</span></summary><p class="note" style="margin:4px 0 0">' +
          [sab.length ? 'Sabah: ' + sab.join(', ') : '', sar.length ? 'Sarawak: ' + sar.join(', ') : '', lain.length ? lain.join(', ') : ''].filter(Boolean).map(esc).join(' · ') + '</p></details>';
      }
      if (pilih) { var c0 = k.pilihan.filter(function (c) { return c.kod === pilih; })[0]; h += '<h3 style="margin:10px 0 4px">Kesan</h3>' + htmlKesan(k.kesan, c0 ? c0.nama : pilih, true); }
      h += '<button type="button" class="btn btn--danger btn--block" data-lp="sah"' + (pilih ? '' : ' disabled') + ' style="margin-top:8px">🔀 Sahkan Lompat Parti</button>';
      return h + '</section>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('change', function (ev) {
    var t = ev.target; if (!t || !t.hasAttribute || !t.hasAttribute('data-lp-pilih')) { return; }
    pilih = t.value; if (UI().render) { UI().render(); }
  });
  W.document.addEventListener('click', function (ev) {
    var bt = ev.target && ev.target.closest ? ev.target.closest('[data-lp="batal"]') : null; if (bt) { LP.batal(); if (UI().render) { UI().render(); } if (UI().toast) { UI().toast('Tukar parti dibatalkan. Anda boleh memilih parti lain.'); } return; }
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-lp="sah"]') : null; if (!b || b.disabled || !pilih) { return; }
    var p = S.loadPlayer(), c = LP.pilihan(p).filter(function (x) { return x.kod === pilih; })[0]; if (!c) { return; }
    var jalan = function () { var r = LP.mula(pilih); if (!r.ok) { if (UI().toast) { UI().toast(r.ralat, 'ralat'); } return; } W.location.assign(r.url); };
    if (UI().modal) {
      UI().modal({ tajuk: '🔀 Lompat ke ' + c.nama + '?', isi: '<p>Anda akan memilih cawangan baharu dalam ' + esc(c.nama) + '. Tindakan ini tidak boleh dibatalkan selepas pendaftaran disahkan.</p>' + htmlKesan(LP.kesan(p), c.nama),
        butang: [{ label: 'Batal', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--danger' }] }).then(function (v) { if (v) { jalan(); } });
    } else { jalan(); }
  });
  W.MyPolitikLompatUI = { kad: kad };
})(window);
/* js/gabungan-sendiri-ui.js */
;/* ==========================================================================
   Nusa Politik — js/gabungan-sendiri-ui.js   (v16.13, mockup v16-gabungan dipersetujui)
   Parti sendiri menyertai BN, PH atau PN: pilihan dalam kad parti, tetingkap permohonan dan kad ahli gabungan.
   Logik: js/gabungan-sendiri.js. Dipanggil oleh js/parti-sendiri-ui.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, G = W.MyPolitikGabunganSendiri, M = W.MyPolitikPartiSendiri, S = W.MyPolitikSave; if (!G || !M || !S) { return; }
  var C = G.CONFIG, KOD = ['BN', 'PH', 'PN'], pg = 'PH', pq = null;
  var esc = W.NusaAsas.esc;
  var sk = W.NusaAsas.tetap;
  function fmt(n) { return Math.round(Number(n) || 0).toLocaleString('en'); }
  function U() { return W.NusaUI || {}; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function idx(p) { return p.tahun * 12 + p.bulan; }
  function lapor(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function meter(n, w) { return '<div class="pse-m"><i style="width:' + Math.max(0, Math.min(100, n)) + '%;background:' + w + '"></i></div>'; }
  function baris(a, b, k) { return '<div class="gs-r"><span>' + a + '</span><b' + (k == null ? '' : ' class="' + (k ? 'gs-n' : 'gs-t') + '"') + '>' + b + '</b></div>'; }
  function opsi(a, on, t, kn, nota, mati) { return '<button type="button" class="pse-o" data-gs="' + a + '"' + (on == null ? '' : ' aria-pressed="' + !!on + '"') + (mati ? ' disabled' : '') + '><b>' + t + '</b>' + (kn ? '<em>' + kn + '</em>' : '') + (nota ? '<small>' + nota + '</small>' : '') + '</button>'; }

  /** Pilihan dalam Hala tuju PRU (parti belum dalam gabungan). */
  function pilihan(p) {
    var x = p.partiSendiri, e;
    if (x.gsp) { return ''; }
    if (x.gp) { return '<div class="pse-am"><b><span>🤝 Permohonan sedang dinilai</span></b><p><span>' + C.GAB[x.gp.kod].nama + '</span> · <span>keputusan dalam ' + Math.max(1, x.gp.i + C.BULAN - idx(p)) + ' bulan</span></p></div>'; }
    e = M.kekuatan(p) < C.MIN ? '' : x.gabTunggu && idx(p) < x.gabTunggu ? G.semakMohon(p, null) : '';
    var kunci = M.kekuatan(p) < C.MIN; return opsi('buka', null, (kunci ? '🔒 ' : '') + 'Sertai gabungan', 'Kekuatan ' + C.MIN, e || 'Masuk BN, PH atau PN. Dapat kuota kerusi dan peluang jadi menteri', kunci || !!e);
  }

  /* ---------- tetingkap permohonan ---------- */
  function isi() {
    var p = S.loadPlayer(), n = G.nilai(p, pg, pq), e = G.semakMohon(p, pg), kj = {}; KOD.forEach(function (g) { kj[g] = G.kerajaan(p, g); });
    return KOD.map(function (g) { return opsi('g:' + g, pg === g, g, G.nilai(p, g, null).peluang + '%', '<span>' + C.GAB[g].nama + '</span> · <span>' + (kj[g] ? 'Kerajaan' : 'Pembangkang') + '</span>'); }).join('') +
      '<h3><span>Penilaian</span> <span data-i18n-skip>' + pg + '</span></h3>' + baris('Peluang asas', n.asas + '%') + n.butir.map(function (b) { return baris(b[0], tanda(b[1]) + '%', b[1] > 0); }).join('') +
      '<div class="pse-am"><b><span>📩 Syarat</span> <span data-i18n-skip>' + pg + '</span></b><p>Kuota kerusi untuk parti anda dalam PRU:</p><div class="pse-2">' + opsi('q:terima', pq === 'terima', 'Terima', '', '<span>' + G.kuotaTawaran(p, pg, 'terima') + ' kerusi</span><br><span>Peluang ' + tanda(C.TERIMA) + '%</span>') + opsi('q:minta', pq === 'minta', 'Minta lebih', '', '<span>' + G.kuotaTawaran(p, pg, 'minta') + ' kerusi</span><br><span>Peluang ' + tanda(C.MINTA) + '%</span>') + '</div></div>' +
      '<p class="pse-r"><span>Peluang diterima</span><b data-i18n-skip>' + n.peluang + '%</b></p>' + meter(n.peluang, '#1E8E4E') + '<p class="note">Keputusan dalam ' + C.BULAN + ' bulan. Jika ditolak: Kekuatan ' + tanda(C.GAGAL.kekuatan) + ', cuba lagi selepas ' + C.GAGAL.tunggu + ' bulan.</p>' + (e ? '<p class="note">🔒 <span>' + esc(e) + '</span></p>' : '') +
      '<button type="button" class="btn btn--primary btn--block" data-gs="mohon"' + (e || !pq ? ' disabled' : '') + '>' + (pq ? 'Mohon sertai ' + pg + ' (' + C.AP + ' AP, RM ' + fmt(C.MYR) + ')' : 'Pilih jawapan kuota dahulu') + '</button>';
  }
  function segar(f) { var k = D.querySelector('[data-gs-kad]'); if (!k) { return; } k.innerHTML = isi(); var b = k.querySelector('[data-gs="' + f + '"]'); if (b) { b.focus({ preventScroll: true }); } }
  function buka() { pq = null; if (U().modal) { return U().modal({ tajuk: '🤝 Sertai Gabungan', isi: '<div class="pse gs" data-gs-kad>' + isi() + '</div>' }); } }
  function tutup() { var x = D.getElementById('modal-tutup'); if (x && D.querySelector('#modal.is-open')) { x.click(); } }

  /* ---------- kad ahli gabungan ---------- */
  function kad(p) {
    if (G.gs(p)) { return kadGS(p); } var g = G.gab(p); if (!g) { return ''; } var x = p.partiSendiri, z = C.GAB[g], h = Math.round(G.hubungan(p)), q = G.kuota(p), kj = G.kerajaan(p, g), e1 = G.semakMT(p), e2 = G.semakTuntut(p), e3 = G.semakKeluar(p), sm = p.rundingMini && p.rundingMini.aktif && p.rundingMini.aktif.sumber === 'ps', ct = G.calonTuntut(p), t0 = x.gab.i;
    return '<section class="card pse gs gs-ahli"><div class="pse-hp" style="background:' + z.warna + '"><img class="pse-logo" src="' + esc(x.logo) + '" alt="" data-netral><div><h2><span data-i18n-skip data-jenama-skip>' + esc(x.sk) + '</span> <span>dalam</span> <span data-i18n-skip data-jenama-skip>' + g + '</span></h2><p><span>Parti komponen sejak</span> <span data-i18n-skip>' + (((t0 - 1) % 12) + 1) + '/' + Math.floor((t0 - 1) / 12) + '</span></p><p>' + (kj ? 'Kerajaan' : 'Pembangkang') + '</p></div></div>' +
      '<p class="pse-r"><span><span>Hubungan dengan</span> <span data-i18n-skip data-jenama-skip>' + g + '</span></span><b data-i18n-skip>' + h + ' / 100</b></p>' + meter(h, z.warna) + '<p class="note">Turun 1 sebulan. Di bawah ' + C.SINGKIR.ambang + ', gabungan boleh menyingkirkan parti anda.</p>' +
      '<h3>Kuota ' + q.had + ' kerusi</h3><div class="gs-c">' + q.kerusi.map(function (k) { return '<span data-i18n-skip data-jenama-skip>' + (k.anda ? '⭐ ' : '') + esc(k.nama) + '</span>'; }).join('') + (q.kosong ? '<span class="gs-k">' + q.kosong + ' belum diisi</span>' : '') + '</div><p class="note">⭐ kerusi anda.' + (q.kosong ? ' <span>Buka Bahagian baharu untuk mengisi kuota.</span>' : ' <span>Kerusi lain dalam Bahagian anda ditanding rakan gabungan.</span>') + '</p>' +
      '<h3>Apa yang berubah</h3>' + baris('Undi anda dalam PRU', tanda(C.UNDI), true) + baris('Jawatan menteri jika gabungan menang', 'Dibuka', true) + baris('Menentang kerajaan gabungan di Dewan', 'Hubungan −' + C.TENTANG, false) +
      '<h3>Tindakan</h3>' + opsi('mt', null, 'Majlis Tertinggi gabungan', C.MT.ap + ' AP', e1 ? esc(e1) : 'Hubungan +' + C.MT.hubungan + ', sekali sebulan', !!e1) +
      opsi('tuntut', null, sm ? 'Sambung rundingan kerusi' : 'Tuntut kerusi tambahan', sm ? '' : C.TUNTUT.ap + ' AP', e2 ? esc(e2) : sm ? 'Rundingan belum selesai.' : '<span>Mini game Rundingan Kerusi untuk</span> ' + sk(ct ? ct.nama : '') + '. <span>Berjaya: kuota +1</span>', !!e2) +
      opsi('keluar', null, 'Keluar gabungan', '', e3 ? esc(e3) : 'Reputasi ' + tanda(C.KELUAR.reputasi) + ', Kekuatan ' + tanda(C.KELUAR.kekuatan) + '. Tidak boleh sertai gabungan sama selama ' + C.KELUAR.larang + ' bulan', !!e3) + '</section>';
  }
  /* ---------- gabungan sendiri (v16.14) ---------- */
  var B = C.GS, d = null;
  var KELOPAK = [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="50" cy="31" rx="10" ry="16" transform="rotate(' + a + ' 50 50)"/>'; }).join('');
  function logoGS(w) { return '<svg class="pse-logo" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4l42 14v32c0 24-18 38-42 46C26 88 8 74 8 50V18z" fill="' + w + '" stroke="#111" stroke-width="4"/><g transform="translate(9 9) scale(.82)" fill="#fff">' + KELOPAK + '</g></svg>'; }
  function pilihanGS(p) {
    var x = p.partiSendiri; if (x.gsp) { return '<div class="pse-am"><b><span>🏛️ Mendaftarkan</span> ' + sk(x.gsp.nm) + '</b><p>Siap dalam ' + Math.max(1, x.gsp.i + B.BULAN - idx(p)) + ' bulan</p></div>'; }
    var k = M.kekuatan(p) < B.MIN; return opsi('gsbuka', null, (k ? '🔒 ' : '') + 'Tubuh gabungan sendiri', 'Kekuatan ' + B.MIN, 'Jadi Pengerusi gabungan bersama 2 atau 3 parti kecil', k || !!x.gp);
  }
  function rakanBtn(i, on, mati) { var r = C.RAKAN[i]; return opsi('gsr:' + i, on, sk(r.sk), '<span>± ' + r.n + ' kerusi</span>', sk(r.nama) + ' · <span>' + r.kaw + '</span><br><span>' + r.mahu[0][0] + '</span>', mati); }
  function isiGS() {
    var p = S.loadPlayer(), l = G.syaratGS(p), n = d.rakan.length, e = G.semakNamaGS(p, d.nm, d.sk), s = G.semakGS(p);
    return l.map(function (z) { return baris(z.nama, sk(z.nilai), z.ok); }).join('') + '<div class="pse-id" style="margin-top:12px"><div data-gs-logo>' + logoGS(C.WARNA[d.w]) + '</div><div data-i18n-skip data-jenama-skip><b data-gs-sk>' + esc(d.sk || '–') + '</b><p data-gs-nm>' + esc(d.nm || 'Gabungan …') + '</p></div></div>' +
      '<label class="pse-t">Nama gabungan<input type="text" maxlength="40" autocomplete="off" data-gs-in="nm" value="' + esc(d.nm) + '" placeholder="Gabungan Mekar Rakyat"></label><label class="pse-t">Singkatan<input type="text" maxlength="8" autocomplete="off" autocapitalize="characters" data-gs-in="sk" value="' + esc(d.sk) + '" placeholder="MEKAR"></label><p class="pse-er" data-gs-er role="alert">' + (d.nm && d.sk ? esc(e) : '') + '</p>' +
      '<h3>Warna gabungan</h3><div class="pse-w">' + C.WARNA.map(function (w, i) { return '<button type="button" data-gs="gsw:' + i + '" aria-pressed="' + (d.w === i) + '" aria-label="' + ['Merah', 'Biru tua', 'Hijau', 'Ungu', 'Jingga gelap', 'Firuz'][i] + '" style="background:' + w + '"></button>'; }).join('') + '</div>' +
      '<h3>Pilih 2 atau 3 parti rakan</h3><p class="note">Lebih banyak rakan bermakna lebih banyak kerusi, tetapi lebih banyak tuntutan.</p>' + C.RAKAN.map(function (r, i) { var on = d.rakan.indexOf(i) >= 0; return rakanBtn(i, on, !on && n >= B.RAKAN[1]); }).join('') +
      '<p class="note">ROS mengambil ' + B.BULAN + ' bulan. Anda menjadi Pengerusi gabungan.</p>' + (s ? '<p class="note">🔒 <span>' + esc(s) + '</span></p>' : '') + '<button type="button" class="btn btn--primary btn--block" data-gs="gsdaftar"' + (s || e || n < B.RAKAN[0] ? ' disabled' : '') + '>Daftar gabungan (' + B.AP + ' AP, RM ' + fmt(B.MYR) + ')</button>';
  }
  function segarGS(f) { var k = D.querySelector('[data-gs2-kad]'); if (!k) { return; } k.innerHTML = isiGS(); var b = f && k.querySelector('[data-gs="' + f + '"]'); if (b) { b.focus({ preventScroll: true }); } }
  function bukaGS() { if (!d) { d = { nm: '', sk: '', w: 3, rakan: [] }; } if (U().modal) { return U().modal({ tajuk: '🏛️ Tubuh Gabungan Sendiri', isi: '<div class="pse gs" data-gs2-kad>' + isiGS() + '</div>' }); } }
  function kosTeks(t) { return t.jenis === 'myr' ? 'RM ' + fmt(t.kos) : t.jenis === 'ip' ? t.kos + ' IP' : 'Kekuatan −' + t.kos; }
  var und = null;
  /** v17.35 (baris 452): syarat undangan. */
  function syarat(p, i) {
    var n = G.nilaiUndang(p, i, und), J = B.JEMPUT, ku = n.kerusi; function kb(a, tx, mati) { return '<button type="button" class="btn btn--sm" data-gs="uk:' + a + '"' + (mati ? ' disabled' : '') + ' aria-label="' + (a > 0 ? 'Tambah satu kerusi' : 'Kurang satu kerusi') + '">' + tx + '</button>'; }
    return '<div class="pse-am" data-gs-undang><b>📋 <span>Syarat</span> ' + sk(C.RAKAN[i].sk) + '</b><p class="pse-r"><span>Kerusi ditawarkan (mereka mahu ' + n.minta + ')</span><span>' + kb(-1, '−', ku <= 1) + ' <b data-i18n-skip>' + ku + '</b> ' + kb(1, '+', ku >= n.minta) + '</span></p>' + opsi('uj', !!und.janji, '📜 <span>' + esc(n.janji) + '</span>', und.janji ? '✔' : '', 'Terima janji ini: peluang +' + B.UNDANG.janji + '%') + opsi('uw', !!und.jawatan, '👤 <span>Jawatan Naib Pengerusi</span>', und.jawatan ? '✔' : '', 'Peluang +' + B.UNDANG.jawatan + '%, Perwakilan −1') +
      '<p class="pse-r"><span>Peluang setuju</span><b data-i18n-skip>' + n.peluang + '%</b></p>' + meter(n.peluang, '#0F6B3E') + '<p class="note"><span>Ketua Bahagian yang marah: ' + n.marah + '.</span> <span>Perwakilan</span> <b data-i18n-skip>' + (und.pujuk ? Math.ceil(n.perwakilan / 2) : n.perwakilan) + '</b></p>' + opsi('up', !!und.pujuk, '🎁 <span>Pujuk ahli parti anda</span>', '1 AP', 'Kesan kepada Perwakilan separuh') + opsi('uh', null, '✉️ <span>Hantar tawaran</span>', (J.ap + (und.pujuk ? 1 : 0)) + ' AP', 'RM ' + fmt(J.myr) + ' jika diterima') + '</div>';
  }
  function kadGS(p) {
    var g = G.gs(p), w = G.warnaGS(g), h = Math.round(G.hubungan(p)), t = G.tuntutan(p), e1 = G.semakMTgs(p), e3 = G.semakBubar(p), k = p.kerusiNasional && p.kerusiNasional.gs ? p.kerusiNasional : null, kj = !!(k && k.kerajaan), jem = G.bolehJemput(p);
    var o = '<section class="card pse gs gs-ketua"><div class="pse-hp" style="background:' + w + '">' + logoGS(w) + '<div><h2 data-i18n-skip data-jenama-skip>' + esc(g.sk) + '</h2><p data-i18n-skip data-jenama-skip>' + esc(g.nm) + '</p>' + (G.pres(p) ? '<p><span>Pengerusi</span>: ' + sk(p.nama) + '</p>' : '<p>Diuruskan Presiden parti</p>') + '</div></div>' +
      '<p class="pse-r"><span>Perpaduan gabungan</span><b data-i18n-skip>' + h + ' / 100</b></p>' + meter(h, w) + '<p class="note">Turun 1 sebulan. Di bawah ' + B.AMBANG + ', satu parti rakan boleh keluar.</p>';
    if (t) { var a = G.semakJawab(p, 'terima'), b = G.semakJawab(p, 'tawar'); o += '<div class="pse-am"><b>📩 ' + sk(t.sk) + ' <span>menuntut</span></b><p><span>' + esc(t.teks) + '</span>. <span>Baki ' + t.baki + ' bulan untuk menjawab.</span></p>' + opsi('gsj:terima', null, 'Terima', kosTeks(t), a ? esc(a) : 'Perpaduan +' + B.TERIMA, !!a) + opsi('gsj:tawar', null, 'Tawar', B.TAWAR.ap + ' AP', b ? esc(b) : Math.round(B.TAWAR.peluang * 100) + '%: Perpaduan +' + B.TAWAR.jaya + '. Gagal: ' + tanda(B.TAWAR.gagal), !!b) + opsi('gsj:tolak', null, 'Tolak', '', 'Perpaduan ' + tanda(B.TOLAK)) + '</div>'; }
    o += '<h3>Parti dalam gabungan</h3>' + baris(sk(p.partiSendiri.sk) + ' · <span>parti anda</span>', k ? k.parti + ' kerusi' : '–') + g.rakan.map(function (i) { var r = k ? (k.gs.r || []).filter(function (z) { return z.i === i; })[0] : null; return baris(sk(C.RAKAN[i].sk) + ' · <span>' + C.RAKAN[i].kaw + '</span>', k ? (r ? r.n : 0) + ' kerusi' : '± ' + C.RAKAN[i].n + ' kerusi'); }).join('') +
      '<p class="note">' + (k ? (kj ? '<span>Gabungan anda dalam kerajaan persekutuan.</span>' : '<span>Gabungan anda pembangkang.</span>') : '<span>Undi anda dalam PRU +' + G.undiGS(p) + '. Jika Parlimen tergantung, anda memilih siapa membentuk kerajaan.</span>') + '</p>' +
      '<h3>Tindakan</h3>' + opsi('gsmt', null, 'Majlis Tertinggi gabungan', C.MT.ap + ' AP', e1 ? esc(e1) : 'Perpaduan +' + C.MT.hubungan + ', sekali sebulan', !!e1) +
      (jem.length ? '<h3>🤝 Ajak parti kecil</h3><p class="note">Paling banyak ' + B.MAKS + ' rakan. Setiap rakan tambahan: undi PRU +' + B.UNDI_RAKAN + '.</p>' : '') + jem.map(function (i) { var e = G.semakJemput(p, i); return opsi('undang:' + i, und && und.i === i, '<span>Ajak</span> ' + sk(C.RAKAN[i].sk), '<span>Serasi</span> ' + G.nilaiUndang(p, i, {}).serasi, e ? esc(e) : '<span>' + C.RAKAN[i].kaw + '</span>', !!e) + (und && und.i === i && !e ? syarat(p, i) : ''); }).join('') +
      opsi('gsbubar', null, 'Bubarkan gabungan', '', e3 ? esc(e3) : 'Reputasi ' + tanda(B.BUBAR.reputasi) + ', Kekuatan ' + tanda(B.BUBAR.kekuatan), !!e3);
    return o + '</section>';
  }
  /** Penentu kerajaan (dipanggil oleh js/pru-ui.js nasional): pilih rakan apabila Parlimen tergantung. */
  async function penentu() {
    var p = S.loadPlayer(), t = G.penentu(p); if (!t || !U().modal) { return null; }
    var g = G.gs(p), z = t.blok, L = [['PH', z.PH, '#C8102E'], ['BN', z.BN, '#0B3B8C'], ['PN', z.PN, '#0B6470'], ['Lain', z.LAIN, '#6b6b76'], [g.sk, t.s, G.warnaGS(g)]];
    function pil(id, tj, kn, nota, ok) { return '<li><button type="button" class="acara__opsi' + (ok ? '' : ' is-off') + '" data-pilih="' + id + '"' + (ok ? '' : ' disabled') + '><b>' + tj + ' <span class="rd-nilai">' + kn + '</span></b><small>' + nota + '</small></button></li>'; }
    var isi = '<div class="gs"><p>Tiada blok mencapai ' + t.majoriti + ' kerusi. Anda penentu kerajaan.</p><div class="gs-b" role="img" aria-label="' + esc(L.map(function (x) { return x[0] + ' ' + x[1]; }).join(', ')) + '">' + L.map(function (x) { return x[1] ? '<i style="flex:' + x[1] + ';background:' + x[2] + '" data-i18n-skip>' + x[1] + '</i>' : ''; }).join('') + '</div><div class="gs-l">' + L.map(function (x) { return '<span><u style="background:' + x[2] + '"></u>' + (x[0] === 'Lain' ? '<span>Lain-lain</span>' : sk(x[0])) + ' ' + x[1] + '</span>'; }).join('') + '</div><ul class="acara__pil">' +
      t.opsi.map(function (o) { return pil(o.id, '<span>Bersama</span> ' + sk(o.kods.join(' + ')), o.jumlah + ' kerusi', o.boleh ? '<span>' + o.menteri + ' menteri, ' + o.timbalan + ' timbalan untuk gabungan anda.</span>' + (o.terbesar ? ' <span>Anda blok terbesar: boleh menjadi Perdana Menteri.</span>' : '') : 'Belum cukup ' + t.majoriti + ' kerusi.', o.boleh); }).join('') + pil('bangkang', 'Kekal pembangkang', '', 'Reputasi +' + B.BANGKANG.reputasi + ', Kekuatan +' + B.BANGKANG.kekuatan, true) + '</ul></div>';
    var v = await U().modal({ tajuk: '🗳️ Parlimen Tergantung', isi: isi, butang: [] }), r = G.pilihKerajaan(v || 'bangkang'); if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } return r;
  }
  D.addEventListener('input', function (ev) {
    var t = ev.target; if (!t || !t.hasAttribute || !t.hasAttribute('data-gs-in') || !d) { return; } var k = t.closest('[data-gs2-kad]'), p = S.loadPlayer();
    if (t.getAttribute('data-gs-in') === 'sk') { var s = t.value.toUpperCase().replace(/[^A-Z]/g, ''); if (s !== t.value) { t.value = s; } d.sk = s; } else { d.nm = t.value; }
    var e = G.semakNamaGS(p, d.nm, d.sk); k.querySelector('[data-gs-sk]').textContent = d.sk || '–'; k.querySelector('[data-gs-nm]').textContent = d.nm || 'Gabungan …'; k.querySelector('[data-gs-er]').textContent = d.nm && d.sk ? e : ''; k.querySelector('[data-gs="gsdaftar"]').disabled = !!(e || G.semakGS(p) || d.rakan.length < B.RAKAN[0]);
  });
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-gs]') : null; if (!b || b.disabled) { return; } var v = b.getAttribute('data-gs'), a = v.split(':');
    if (a[0] === 'buka') { buka(); } else if (a[0] === 'g') { pg = a[1]; pq = null; segar(v); } else if (a[0] === 'q') { pq = a[1]; segar(v); }
    else if (a[0] === 'mohon') { var r = G.mohon(pg, pq); if (r.ok) { tutup(); } lapor(r); } else if (a[0] === 'mt') { lapor(G.mesyuarat()); }
    else if (a[0] === 'tuntut') { if (W.NusaRundingUI) { W.NusaRundingUI.main('ps', 'PARLIMEN'); } }
    else if (a[0] === 'gsbuka') { bukaGS(); } else if (a[0] === 'gsw') { d.w = Number(a[1]); segarGS(v); } else if (a[0] === 'gsr') { var i = Number(a[1]), n = d.rakan.indexOf(i); if (n >= 0) { d.rakan.splice(n, 1); } else { d.rakan.push(i); } segarGS(v); }
    else if (a[0] === 'gsdaftar') { var q = G.daftarGS(d); if (q.ok) { d = null; tutup(); } lapor(q); } else if (a[0] === 'gsmt') { lapor(G.mesyuaratGS()); } else if (a[0] === 'gsj') { lapor(G.jawabTuntutan(a[1])); } else if (a[0] === 'undang') { und = und && und.i === Number(a[1]) ? null : { i: Number(a[1]), kerusi: 2 }; U().render(); } else if (a[0] === 'uk') { und.kerusi += Number(a[1]); U().render(); } else if (a[0] === 'uj' || a[0] === 'uw' || a[0] === 'up') { var kz = { uj: 'janji', uw: 'jawatan', up: 'pujuk' }[a[0]]; und[kz] = !und[kz]; U().render(); } else if (a[0] === 'uh') { var ru = G.undang(und.i, und); if (ru.ok) { und = null; } lapor(ru); }
    else if (a[0] === 'gsbubar' && U().modal) { U().modal({ tajuk: 'Bubarkan gabungan?', isi: '<p>Semua parti rakan pergi. Jika gabungan dalam kerajaan, anda hilang jawatan kerajaan. Kerusi wakil rakyat anda kekal.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Bubarkan', nilai: true, kelas: 'btn--danger' }] }).then(function (y) { if (y) { lapor(G.bubar()); } }); }
    else if (a[0] === 'keluar' && U().modal) { U().modal({ tajuk: 'Keluar gabungan?', isi: '<p>Anda hilang kuota kerusi dan semua jawatan kerajaan. Kerusi wakil rakyat anda kekal.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Keluar gabungan', nilai: true, kelas: 'btn--danger' }] }).then(function (y) { if (y) { lapor(G.keluar()); } }); }
  });
  W.NusaGabunganSendiriUI = { gab: G.gab, gs: G.gs, pilihan: pilihan, pilihanGS: pilihanGS, penentu: penentu, kad: kad, buka: buka };
})(window);
/* js/tukar-gabungan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/tukar-gabungan-ui.js   (v16.47, mockup v16-tukar-gabungan dipersetujui)
   Kad "Gabungan parti anda" dalam Tindakan › Parti dan tetingkap: haluan → undian Majlis Tertinggi → tawaran → permohonan.
   Logik: js/tukar-gabungan.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, T = W.MyPolitikTukarGabungan, S = W.MyPolitikSave; if (!T || !S) { return; } var C = T.CONFIG, hl = 'GAB', hj = 'kerusi', pg = null, pq = 'terima';
  var esc = W.NusaAsas.esc;
  var sk = W.NusaAsas.tetap;
  function gb(k) { return '<span data-jenama-skip>' + esc(C.NAMA[k]) + '</span>'; }
  function U() { return W.NusaUI || {}; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function idx(p) { return p.tahun * 12 + p.bulan; }
  function lapor(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.lulus === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); } }
  function meter(n, w) { return '<div class="pse-m" role="img" aria-label="' + n + '%"><i style="width:' + Math.max(0, Math.min(100, n)) + '%;background:' + w + '"></i></div>'; }
  function baris(a, b, k) { return '<div class="gs-r"><span>' + a + '</span><b' + (k == null ? '' : ' class="' + (k ? 'gs-n' : 'gs-t') + '"') + '>' + b + '</b></div>'; }
  function opsi(a, on, t, kn, nota, mati) { return '<button type="button" class="pse-o" data-tkg="' + a + '"' + (on == null ? '' : ' aria-pressed="' + !!on + '"') + (mati ? ' disabled' : '') + '><b>' + t + '</b>' + (kn ? '<em>' + kn + '</em>' : '') + (nota ? '<small>' + nota + '</small>' : '') + '</button>'; }

  /* ---------- v16.83: rakan di DUN, sikap terhadap kerajaan, gabungan baharu ---------- */
  var sikap = 'sokong', bh = { nm: '', sk: '', rakan: [] }, GG = W.MyPolitikGabunganSendiri;
  function kadDun(p) {
    var M = W.MyPolitikMeja, k = M && M.kadDun ? M.kadDun(p) : null, P = W.MyPolitikPRU; if (!k || !P.adalahPresiden(p)) { return ''; } var kj = k.kerusi >= k.maj;
    return '<section class="card pse gs" data-tkg-dun><h2 class="card__title" style="margin:0 0 4px">🗺️ Rakan di DUN</h2><p class="note">Kerajaan negeri diuruskan berasingan daripada gabungan di Parlimen.</p>' + baris('<span data-i18n-skip>' + esc(k.negeri) + '</span>', '<span data-i18n-skip>' + k.kerusi + ' / ' + k.jumlah + '</span>') + baris('Majoriti', String(k.maj)) + baris('Kedudukan', kj ? 'Kerajaan negeri' : 'Pembangkang', kj) +
      (k.rakan.length ? k.rakan.map(function (r) { return baris(r.kod === 'BEBAS' ? 'Rakan: Bebas' : '<span>Rakan:</span> <span data-i18n-skip data-jenama-skip>' + esc(r.kod) + '</span>', r.n ? '<span>' + r.n + ' kerusi</span>' : 'Aktif'); }).join('') : '') +
      (k.boleh ? '<button type="button" class="btn btn--primary btn--block" style="margin-top:10px" data-mj-buka="negeri">🤝 <span>Runding rakan DUN</span></button>' : k.sebab ? '<p class="note">🔒 <span>' + esc(k.sebab) + '</span></p>' : '') + (k.bolehTamat ? '<button type="button" class="btn btn--ghost btn--block" style="margin-top:8px" data-tkg="tamatdun">Tamatkan kerjasama</button>' : '') + '</section>';
  }
  function isiKerajaan(p) {
    var k = T.kesanKerajaan(p); if (!k) { return ''; } if (!k.kerajaan) { return '<p class="note">Parti anda bukan sebahagian daripada kerajaan persekutuan sekarang.</p>'; }
    return '<h3>🏛️ Kerajaan selepas keluar</h3>' + baris('Kerajaan sekarang', '<span>' + k.sebelum + ' kerusi</span>') + baris('Kerusi parti anda', '−' + k.anda, false) + baris('Baki', '<span>' + k.baki + ' kerusi</span>', !k.tumbang) + (hl === 'GAB' ? '' : opsi('sk:sokong', sikap === 'sokong', '🤝 <span>Sokong dari luar</span>', '', 'Kerajaan kekal, tiada jawatan') + opsi('sk:bangkang', sikap === 'bangkang', '⚔️ <span>Jadi pembangkang</span>', '', k.tumbang ? 'Kerajaan mungkin tumbang dan PRU mengejut' : 'Kerajaan masih cukup kerusi'));
  }
  function isiBaharu() {
    return '<h3>Nama gabungan</h3><label class="pse-t">Nama penuh<input type="text" maxlength="40" autocomplete="off" data-tkg-in="nm" value="' + esc(bh.nm) + '" placeholder="Gabungan Rakyat Baharu"></label><label class="pse-t">Singkatan<input type="text" maxlength="8" autocomplete="off" autocapitalize="characters" data-tkg-in="sk" value="' + esc(bh.sk) + '" placeholder="GRB"></label><h3>Pilih 2 atau 3 rakan</h3>' + GG.CONFIG.RAKAN.map(function (r, i) { return r.sebenar ? '' : opsi('rk:' + i, bh.rakan.indexOf(i) >= 0, sk(r.nama), '', '<span>' + r.kaw + '</span>', bh.rakan.length >= 3 && bh.rakan.indexOf(i) < 0); }).join('') + '<p class="note">Parti rakan ialah rekaan. Kos RM ' + C.TERAS.baharu.myr.toLocaleString('en') + '.</p>';
  }
  function isiKhas(p) {
    var u = T.undiMenunggu(p), n = T.sokonganKhas(p, hj), e = T.semakKhas(p); hl = u.haluan; if (!e && hl === 'BAHARU') { e = T.semakBaharu(p, bh); }
    return '<p><span>Majlis Tertinggi sudah bersetuju</span> (<span data-i18n-skip>' + u.n + '%</span>). <span>Kini yakinkan perwakilan.</span></p>' + hujah(p) + (hl === 'BAHARU' ? isiBaharu() : '') + isiKerajaan(p) + '<p class="pse-r"><span>Anggaran sokongan</span><b data-i18n-skip>' + n + '%</b></p>' + meter(n, n >= C.TERAS.khas ? '#1E8E4E' : '#C8102E') + '<p class="note"><span>Perlu ' + C.TERAS.khas + '%.</span> <span>Jika ditolak: Sokongan Perwakilan ' + tanda(C.TERAS.gagal.perwakilan) + ', tunggu ' + C.UNDI.tunggu + ' bulan.</span></p>' + (e ? '<p class="note" data-tkg-e>🔒 <span>' + esc(e) + '</span></p>' : '') + '<button type="button" class="btn btn--primary btn--block" data-tkg="khas"' + (e ? ' disabled' : '') + '>Adakan perhimpunan khas (' + C.TERAS.ap + ' AP)</button>';
  }
  function kad(p) {
    if (p.mulaBebas || (W.MyPolitikPRU && W.MyPolitikPRU.dipecat && W.MyPolitikPRU.dipecat(p))) { return ''; }   // v16.83: Ahli Politik Bebas
    if (!T.layak(p)) { return kadDun(p); } var tr = T.teras(p), um = T.undiMenunggu(p), t = T.getT(p), k = T.labelKini(p), h = T.hubungan(p), dg = T.dalamGab(p), e0 = T.semakKekal(p), e = T.semakUmum(p), sah = T.undiSah(p), kn = p.kerusiNasional;
    var pr = !/^Hanya Presiden/.test(e), w = C.WARNA[k];
    return '<section class="card pse gs" data-tkg-kad-utama><div class="pse-hp" style="background:' + w + '"><div><h2><span>🤝 Gabungan parti anda</span></h2><p>' + sk(p.parti) + ' · ' + (T.baharu(p) ? sk(T.baharu(p).nm) : gb(k)) + '</p></div></div>' +
      (dg ? '<p class="pse-r"><span>Hubungan dengan gabungan</span><b data-i18n-skip>' + h + ' / 100</b></p>' + meter(h, w) : '') +
      (t.kini && t.kini.kod !== 'SOLO' ? baris('Kuota kerusi Parlimen', String(t.kini.kuota)) : '') + (kn && typeof kn.parti === 'number' ? baris('Kerusi Parlimen parti anda', String(kn.parti)) : '') + (t.kini ? baris('Undi anda dalam PRU', tanda(T.ofset(p)) || '0', T.ofset(p) >= 0) : '') +
      (t.mohon ? '<div class="pse-am"><b><span>📨 Permohonan sedang dinilai</span></b><p>' + gb(t.mohon.kod) + ' · <span>' + t.mohon.n + ' kerusi</span> · <span>keputusan dalam ' + Math.max(1, t.mohon.i + C.MOHON.bulan - idx(p)) + ' bulan</span></p></div>' + (pr ? opsi('batal', null, 'Tarik balik permohonan', '', 'Boleh cuba semula selepas ' + C.MOHON.tunggu + ' bulan') : '') : '') +
      (!pr ? '<p class="note">🔒 <span>Hanya Presiden parti boleh menukar haluan gabungan.</span></p>' : (dg || !t.mohon ? '<h3>Haluan parti</h3>' : '') + (dg ? opsi('kekal', null, '🟰 Kekal', C.KEKAL.ap + ' AP', e0 ? esc(e0) : 'Hubungan +' + C.KEKAL.hub + ', sekali sebulan', !!e0) : '') +
        (t.mohon ? '' : um ? opsi('buka:' + um.haluan, null, '🗳️ <span>Undian 2: perhimpunan khas</span>', C.TERAS.ap + ' AP', 'Majlis Tertinggi sudah bersetuju') : (dg ? opsi('buka:SOLO', null, '🚶 Bersendirian', 'Undi ' + tanda(T.undiSolo(p)), e ? esc(e) : 'Tiada kuota, bebas pilih kerusi', !!e) : '') + opsi('buka:GAB', null, dg ? '🔀 Sertai gabungan lain' : '🔀 Sertai gabungan', sah ? 'Dipersetujui' : '', e ? esc(e) : sah ? 'Majlis Tertinggi bersetuju. Pilih gabungan.' : 'BN, PH atau PN. Perlu undian Majlis Tertinggi', !!e) + (tr && !T.baharu(p) ? opsi('buka:BAHARU', null, '🏗️ <span>Tubuh gabungan baharu</span>', '', e ? esc(e) : 'Bersama 2 atau 3 parti', !!e) : ''))) +
      '<details class="tkg-pr"><summary>Peraturan</summary>' + baris('Kekerapan', tr ? 'Sekali setiap 5 tahun' : 'Sekali setiap penggal') + baris('Ditutup', tr ? '12 bulan sebelum PRU' : '6 bulan sebelum PRU') + (tr ? baris('Undian', 'Majlis Tertinggi, kemudian perhimpunan khas') : '') + baris('Kembali ke gabungan lama', 'Selepas ' + C.LARANG + ' bulan') + baris('Jawatan Kabinet', 'Dilucutkan', false) + baris('Reputasi', tanda(tr ? C.TERAS.reputasi : C.REPUTASI), false) + '<p class="note">Kerusi di Dewan tidak berubah, tetapi seorang wakil rakyat mungkin keluar dan menjadi Bebas.</p></details></section>' + kadDun(p);
  }
  function isiUndi(p) {
    var n = T.sokongan(p, hl, hj), e = T.semakUndi(p, hl);
    return '<p>' + (hl === 'SOLO' ? 'Yakinkan ahli majlis supaya parti bergerak sendiri.' : hl === 'BAHARU' ? 'Yakinkan ahli majlis supaya parti menubuhkan gabungan baharu.' : 'Yakinkan ahli majlis supaya parti menyertai gabungan lain.') + '</p>' + hujah(p) +
      '<p class="pse-r"><span>Anggaran sokongan</span><b data-i18n-skip>' + n + '%</b></p>' + meter(n, n > 50 ? '#1E8E4E' : '#C8102E') + '<p class="note"><span>Perlu lebih 50%.</span> <span>Keputusan sebenar boleh berbeza ±' + C.UNDI.rawak + '%.</span> <span>Jika ditolak, tunggu ' + C.UNDI.tunggu + ' bulan.</span></p>' + (T.teras(p) ? '<p class="note">Selepas ini, perhimpunan khas perlu mengundi 60%.</p>' : '') + (e ? '<p class="note">🔒 <span>' + esc(e) + '</span></p>' : '') +
      '<button type="button" class="btn btn--primary btn--block" data-tkg="undi"' + (e ? ' disabled' : '') + '>Adakan undian (' + C.UNDI.ap + ' AP)</button>';
  }
  function hujah(p) {
    return Object.keys(C.HUJAH).map(function (k) { var h = C.HUJAH[k]; return opsi('hj:' + k, hj === k, h.ikon + ' <span>' + h.nama + '</span>', 'Sokong +' + h.sokong, '<span>' + h.ket + '</span>' + (h.hub && T.dalamGab(p) ? ' · <span>Hubungan −' + -h.hub + '</span>' : '')); }).join('');
  }
  function isiTawaran(p) {
    var l = T.tawaran(p, pq); if (!l.some(function (z) { return z.kod === pg; })) { pg = l.slice().sort(function (a, b) { return b.peluang - a.peluang; })[0].kod; } var z = l.filter(function (q) { return q.kod === pg; })[0], e = T.semakMohon(p, pg);
    return l.map(function (q) { return opsi('g:' + q.kod, pg === q.kod, gb(q.kod), 'Peluang ' + q.peluang + '%', '<span>' + q.kuota + ' kerusi Parlimen</span>' + (q.kunci ? ' · <span>🔒 ' + q.kunci + ' bulan</span>' : '')); }).join('') +
      '<h3>Terma permohonan</h3>' + baris('Dasar yang serupa', z.serasi + ' daripada 5', z.serasi >= 3) + baris('Tarikh berkuat kuasa', C.MOHON.bulan + ' bulan lagi') + '<div class="pse-2">' + opsi('q:terima', pq === 'terima', 'Terima kuota', '', '<span>' + T.kuota(p, 'terima') + ' kerusi</span>') + opsi('q:minta', pq === 'minta', 'Minta 2 kerusi lagi', '', '<span>' + T.kuota(p, 'minta') + ' kerusi</span><br><span>Peluang −' + -C.MOHON.mintaPeluang + '%</span>') + '</div>' +
      '<p class="pse-r"><span>Peluang diterima</span><b data-i18n-skip>' + z.peluang + '%</b></p>' + meter(z.peluang, '#1E8E4E') + (e ? '<p class="note">🔒 <span>' + esc(e) + '</span></p>' : '') + '<button type="button" class="btn btn--primary btn--block" data-tkg="mohon"' + (e ? ' disabled' : '') + '>Hantar permohonan (' + C.MOHON.ap + ' AP)</button>';
  }
  function isi() { var p = S.loadPlayer(); if (T.undiMenunggu(p)) { return isiKhas(p); } return hl === 'GAB' && T.undiSah(p) ? isiTawaran(p) : isiUndi(p); }
  function segar(f) { var k = D.querySelector('[data-tkg-kad]'); if (!k) { return; } k.innerHTML = isi(); var b = f && k.querySelector('[data-tkg="' + f + '"]'); if (b) { b.focus({ preventScroll: true }); } }
  function buka(h) { hl = h; if (U().modal) { U().modal({ tajuk: h === 'GAB' && T.undiSah(S.loadPlayer()) ? '📨 Tawaran gabungan' : T.undiMenunggu(S.loadPlayer()) ? '🗳️ Perhimpunan khas' : '🏛️ Undian Majlis Tertinggi', isi: '<div class="pse gs" data-tkg-kad>' + isi() + '</div>' }); } }
  function tutup() { var x = D.getElementById('modal-tutup'); if (x && D.querySelector('#modal.is-open')) { x.click(); } }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-tkg]') : null; if (!b || b.disabled) { return; } var k = b.getAttribute('data-tkg'), a = k.split(':'), r;
    if (a[0] === 'hj') { hj = a[1]; segar(k); } else if (a[0] === 'g') { pg = a[1]; segar(k); } else if (a[0] === 'q') { pq = a[1]; segar(k); } else if (a[0] === 'buka') { buka(a[1]); }
    else if (a[0] === 'kekal') { lapor(T.kekal()); } else if (a[0] === 'batal') { lapor(T.batal()); }
    else if (a[0] === 'undi') { r = T.undi(hl, hj); tutup(); lapor(r); if (r.ok && r.lulus && (hl === 'GAB' || r.khas)) { W.setTimeout(function () { buka(hl); }, 350); } }
    else if (a[0] === 'khas') { r = T.undiKhas(hj, { sikap: sikap, baharu: bh }); tutup(); lapor(r); if (r.ok && r.lulus && hl === 'GAB') { W.setTimeout(function () { buka('GAB'); }, 350); } }
    else if (a[0] === 'sk') { sikap = a[1]; segar(k); } else if (a[0] === 'rk') { var ri = Number(a[1]), rp = bh.rakan.indexOf(ri); if (rp >= 0) { bh.rakan.splice(rp, 1); } else { bh.rakan.push(ri); } segar(k); }
    else if (a[0] === 'tamatdun') { U().modal({ tajuk: 'Tamatkan kerjasama?', isi: '<p>Kerusi rakan kembali kepada parti mereka. Reputasi −3. Kerajaan negeri boleh jatuh.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Tamatkan', nilai: true, kelas: 'btn--danger' }] }).then(function (y) { if (y) { lapor(W.MyPolitikMeja.tamatNegeri()); } }); }
    else if (a[0] === 'mohon') { r = T.mohon(pg, pq); tutup(); lapor(r); }
  });
  D.addEventListener('input', function (ev) { var t = ev.target; if (!t || !t.hasAttribute || !t.hasAttribute('data-tkg-in')) { return; } var n = t.getAttribute('data-tkg-in'); bh[n] = n === 'sk' ? t.value.toUpperCase() : t.value; var e = T.semakBaharu(S.loadPlayer(), bh), b = D.querySelector('[data-tkg="khas"]'), x = D.querySelector('[data-tkg-e] span'); if (b) { b.disabled = !!e; } if (x) { x.textContent = e || 'Sedia.'; } });
  var st = D.createElement('style'); st.textContent = '[data-tkg-kad-utama] .pse-hp{display:block}.tkg-pr{margin-top:10px}.tkg-pr summary{cursor:pointer;font-weight:800}'; D.head.appendChild(st);
  W.MyPolitikTukarGabunganUI = { kad: kad };
})(window);
/* js/parti-sarawak-ui.js */
;/* ==========================================================================
   Nusa Politik — js/parti-sarawak-ui.js   (v16.71, baris 208)
   Bahagian "PRN Sarawak" dalam kad parti sendiri: tumpuan calon, haluan selepas PRN dan pembentukan kerajaan negeri. Logik: js/parti-sarawak.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPartiSarawak, D = W.document; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function sk(t) { return '<span data-i18n-skip data-jenama-skip>' + t + '</span>'; }
  function o(id, on, ikon, nama, kanan, nota, mati) { return '<button type="button" class="pse-o" data-psw="' + id + '"' + (on === null ? '' : ' aria-pressed="' + !!on + '"') + (mati ? ' disabled' : '') + '><b><i aria-hidden="true" style="font-style:normal">' + ikon + '</i> <span>' + nama + '</span></b>' + (kanan ? '<em>' + kanan + '</em>' : '') + '<small>' + nota + '</small></button>'; }
  function t(s) { return '<span>' + s + '</span>'; }
  function bar(l, n) { var C = M.CONFIG; return '<p class="pse-r"><span>' + l + '</span><b data-i18n-skip>' + n + ' / ' + C.AMBANG + '</b></p><div class="progress progress--sm" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.min(100, Math.round(n / C.AMBANG * 100)) + '"><div class="progress__bar" style="width:' + Math.min(100, n / C.AMBANG * 100) + '%"></div></div>'; }
  function bahagian(p) {
    if (!M.adalah(p)) { return ''; } var k = M.keadaan(p), z = k.keputusan, C = M.CONFIG, h = '<h3>🗳️ ' + t('PRN Sarawak') + '</h3>';
    h += '<p class="pse-r"><span>Kerusi yang anda layak</span><b data-i18n-skip>' + k.layak.jumlah + ' / ' + C.JUMLAH + '</b></p>' + o('tumpu:bandar', k.fokus === 'bandar', '🏙️', 'Kerusi bandar', sk(k.peluang.bandar + '%'), sk(k.layak.bandar) + ' ' + t('kerusi')) + o('tumpu:luar', k.fokus === 'luar', '🌾', 'Kerusi luar bandar', sk(k.peluang.luar + '%'), sk(k.layak.luar) + ' ' + t('kerusi')) + '<p class="note">Pilih tumpuan calon anda. Buka lebih banyak Bahagian untuk menambah kerusi.</p>';
    if (!z) { return h; }
    h += '<h3>🏛️ ' + t('Keputusan PRN') + '</h3><p class="pse-r"><span>Kerusi parti anda</span><b data-i18n-skip>' + z.SENDIRI + ' / ' + C.JUMLAH + '</b></p><p class="note" data-i18n-skip>GPS ' + z.GPS + ' · PH ' + z.PH + ' · PSB ' + z.PSB + ' · Bebas ' + z.lain + '</p>';
    if (k.hal) { return h + '<p class="pse-r"><span>Haluan parti</span><b>' + t({ gps: 'Rakan GPS', rakan: 'Rakan bebas', lawan: 'Ketua pembangkang', kerajaan: 'Mengetuai kerajaan negeri' }[k.hal]) + '</b></p>'; }
    var s = k.semak, G = C.GPS; h += '<h3>🤝 ' + t('Haluan parti') + '</h3>' + o('gps', null, '🟡', 'Mohon sertai GPS', t('Peluang ' + k.gps + '%'), t(s.gps || G.ap + ' AP. Menjadi sebahagian daripada kerajaan negeri'), !!s.gps) + o('rakan', null, '🕊️', 'Rakan bebas', t('IP +' + C.RAKAN.ip), t(s.rakan || 'Sokong kerajaan negeri isu demi isu'), !!s.rakan) + o('lawan', null, '⚔️', 'Ketua pembangkang', t('Imej +' + C.LAWAN.imej), t(s.lawan || 'Pimpin pembangkang di DUN'), !!s.lawan);
    if (k.mungkin) {
      h += '<h3>👑 ' + t('Bentuk kerajaan negeri') + '</h3>' + bar('Kerusi sokongan', k.jumlah) + o('kecil', null, '🤝', 'Runding dengan parti kecil', t('Peluang ' + k.pujuk.kecil + '%'), t(s.kecil || 'Kerusi +' + (z.PH + z.PSB) + ', ' + C.KECIL.ap + ' AP'), !!s.kecil) + o('bebas', null, '🧲', 'Pujuk wakil Bebas', t('Peluang ' + k.pujuk.bebas + '%'), t(s.bebas || 'Kerusi +' + C.BEBAS.n + ', ' + C.BEBAS.ap + ' AP'), !!s.bebas) + o('kerajaan', null, '👑', 'Bentuk kerajaan', '', t(s.kerajaan || (k.kekal ? 'Timbalan Presiden menjadi Premier. Anda kekal dalam Kabinet' : 'Anda menjadi Premier jika anda ADUN')), !!s.kerajaan);
    }
    return h;
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-psw]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-psw').split(':');
    function buat() { var r = a[0] === 'tumpu' ? M.tumpu(a[1]) : M.pilih(a[0]); if (W.MyPolitikUndo && W.MyPolitikUndo.kunci && a[0] !== 'tumpu') { W.MyPolitikUndo.kunci(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); } }
    if (/^(rakan|lawan|kerajaan)$/.test(a[0]) && U().modal) { U().modal({ tajuk: '🤝 Sahkan haluan parti?', isi: '<p>Pilihan ini kekal sehingga PRN Sarawak seterusnya.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Sahkan', nilai: true, kelas: 'btn--gold' }] }).then(function (y) { if (y) { buat(); } }); } else { buat(); }
  });
  W.NusaPartiSarawakUI = { bahagian: bahagian };
})(window);
/* js/parti-sendiri-ui.js */
;/* ==========================================================================
   Nusa Politik — js/parti-sendiri-ui.js   (v16.11)
   Tubuh parti sendiri (mockup v16-parti-sendiri dipersetujui): kad mula (Profil › Kerjaya), borang tiga langkah dalam tetingkap,
   kad ROS (atas tab Tindakan) dan kad parti (Tindakan › Parti, Profil › Parti). Logik: js/parti-sendiri.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikPartiSendiri, S = W.MyPolitikSave; if (!M || !S) { return; }
  var SWK = W.MyPolitikPartiSarawak, C = M.CONFIG, d = null, langkah = 0, pilihB = '';
  var esc = W.NusaAsas.esc;
  var sk = W.NusaAsas.tetap;
  function fmt(n) { return Math.round(Number(n) || 0).toLocaleString('en'); }
  function U() { return W.NusaUI || {}; }
  function toast(m, j) { if (U().toast) { U().toast(m, j); } }
  function logo(x) { return '<img class="pse-logo" src="' + esc(x.logo || M.logoURI(x)) + '" alt="" data-netral>'; }
  function btn(a, t, kelas, mati) { return '<button type="button" class="btn ' + (kelas || 'btn--sm') + '" data-pse="' + a + '"' + (mati ? ' disabled' : '') + '>' + t + '</button>'; }
  function meter(n, w) { return '<div class="pse-m"><i style="width:' + Math.max(0, Math.min(100, n)) + '%;background:' + w + '"></i></div>'; }
  function pil(a, on, t, kn, nota, mati) { return '<button type="button" class="pse-o" data-pse="' + a + '"' + (on == null ? '' : ' aria-pressed="' + !!on + '"') + (mati ? ' disabled' : '') + '><b>' + t + '</b>' + (kn ? '<em>' + kn + '</em>' : '') + (nota ? '<small>' + nota + '</small>' : '') + '</button>'; }

  /* ---------- kad mula ---------- */
  function kadTubuh(p) {
    try {
      if (!p || p.tamat || M.adalah(p) || (p.partiSendiri && p.partiSendiri.status !== 'bekas')) { return ''; } var s = M.sekatan(p), l = M.syarat(p), ok = l.filter(function (x) { return x.ok; }).length;
      return '<section class="card pse-mula"><h2 class="card__title" style="margin:0 0 4px">🏛️ Tubuh Parti Sendiri</h2><p class="note">Reka nama dan logo, daftar dengan ROS, dan pimpin parti anda sendiri sebagai Presiden.</p>' + (s ? '<p class="note">🔒 ' + esc(s) + '</p>' : '<p class="note"><span>Syarat dipenuhi</span>: <b>' + ok + '/' + l.length + '</b></p>' + btn('borang', 'Lihat syarat dan mula', 'btn--gold btn--block')) + '</section>';
    } catch (e) { return ''; }
  }

  /* ---------- borang ---------- */
  function jalur() { return '<div class="pse-lg">' + ['Syarat', 'Identiti', 'Bendera', 'Penaja'].map(function (t, i) { return '<span class="' + (i < langkah ? 'is-s' : i === langkah ? 'is-a' : '') + '"' + (i === langkah ? ' aria-current="step"' : '') + '>' + t + '</span>'; }).join('') + '</div>'; }
  function l0(p) {
    var l = M.syarat(p), k = M.kesan(p), boleh = M.bolehMohon(p).boleh;
    return '<ul class="pse-sy">' + l.map(function (x) { return '<li><span aria-hidden="true">' + (x.ok ? '✅' : '❌') + '</span><span>' + esc(x.nama) + '</span><b>' + (x.nilai ? sk(x.nilai) : x.ok ? 'Ya' : 'Tidak') + '</b></li>'; }).join('') + '</ul>' +
      '<div class="pse-am"><b>Jika anda teruskan</b>' + (k.dipecat ? '<p>Anda sudah Ahli Politik Bebas, jadi tiada jawatan parti yang hilang.</p>' : '<p>Anda keluar daripada parti sekarang. Semua jawatan parti dan kerajaan dilepaskan.</p>') +
      (k.parti.length ? '<p><span>Kerusi dikosongkan (Perkara 49A) dan PRK diadakan</span>: <b>' + k.parti.map(function (s) { return sk(s.kerusi); }).join(', ') + '</b></p>' : '') + (k.bebas.length ? '<p><span>Kerusi Bebas anda dikosongkan apabila parti dilancarkan</span>: <b>' + k.bebas.map(function (s) { return sk(s.kerusi); }).join(', ') + '</b></p>' : '') +
      '<p><span>IP selepas permohonan</span>: <b>' + sk(fmt(k.ip)) + '</b></p></div><p class="note">Keluarga, harta, pendidikan, gelaran, keratan akhbar dan baki Dana kekal.</p>' + btn('langkah:1', 'Reka identiti parti', 'btn--primary btn--block', !boleh);
  }
  function l1() {
    var e = M.semakNama(d.nm, d.sk);
    return '<div class="pse-id"><div data-pse-logo>' + logo(Object.assign({}, d, { logo: null })) + '</div><div data-i18n-skip data-jenama-skip><b data-pse-sk>' + esc(d.sk || '–') + '</b><p data-pse-nm>' + esc(d.nm || 'Parti …') + '</p></div></div>' +
      '<label class="pse-t">Nama parti<input type="text" maxlength="40" autocomplete="off" data-pse-in="nm" value="' + esc(d.nm) + '" placeholder="Parti Suara Desa"></label><label class="pse-t">Singkatan<input type="text" maxlength="8" autocomplete="off" autocapitalize="characters" data-pse-in="sk" value="' + esc(d.sk) + '" placeholder="DESA"></label><p class="pse-er" role="status" data-pse-er>' + (d.nm || d.sk ? esc(e) : '') + '</p>' +
      '<h3>Simbol</h3><div class="pse-g">' + M.SIMBOL.map(function (s, i) { return '<button type="button" data-pse="s:i:' + i + '" aria-pressed="' + (d.i === i) + '" aria-label="' + s[0] + '"><svg viewBox="0 0 100 100" fill="#111" aria-hidden="true">' + s[1].replace(/@/g, '#111') + '</svg></button>'; }).join('') + '</div>' +
      '<h3>Bentuk</h3><div class="pse-g">' + M.BENTUK.map(function (s, i) { return '<button type="button" data-pse="s:b:' + i + '" aria-pressed="' + (d.b === i) + '" aria-label="' + ['Bulat', 'Segi empat', 'Perisai', 'Heksagon'][i] + '"><svg viewBox="0 0 100 100" fill="#111" aria-hidden="true">' + s + '</svg></button>'; }).join('') + '</div>' +
      '<h3>Warna parti</h3><div class="pse-w">' + M.WARNA.map(function (w, i) { return '<button type="button" data-pse="s:w1:' + i + '" aria-pressed="' + (d.w1 === i) + '" aria-label="' + w[1] + '" style="background:' + w[0] + '"></button>'; }).join('') + '</div><h3>Warna simbol</h3><div class="pse-w">' + M.WARNA_S.map(function (w, i) { return '<button type="button" data-pse="s:w2:' + i + '" aria-pressed="' + (d.w2 === i) + '" aria-label="' + w[1] + '" style="background:' + w[0] + '"></button>'; }).join('') + '</div>' +
      '<h3>Dasar utama</h3>' + M.DASAR.map(function (x, i) { return x.sarawak && !M.sarawak(S.loadPlayer()) ? '' : pil('s:a:' + i, d.a === i, x.nama, x.kesan, x.nota); }).join('') +
      M.FASAL.map(function (f) { return '<h3>' + f.nama + '</h3><div class="pse-2">' + f.pilihan.map(function (o, i) { return pil('f:' + f.k + ':' + i, d.pl[f.k] === i, o[0], '', o[1]); }).join('') + '</div>'; }).join('') +
      '<div class="pse-bw">' + btn('langkah:0', 'Kembali', 'btn--ghost') + btn('langkah:2', 'Reka bendera', 'btn--primary') + '</div>';
  }
  /* v16.57 (baris 197): editor bendera (borang dan tukar bendera) */
  var suntingan = null;   // { x: identiti parti, bd: bendera }
  function bendera(x, bd) { return '<img class="pse-bd" src="' + esc(M.benderaURI(x, bd)) + '" alt="Bendera parti" data-netral>'; }
  function edBendera(s) {
    var b = M.bersihBd(s.x, s.bd), h = '<div data-pse-bd>' + bendera(s.x, b) + '</div><div class="pse-2">' + pil('bdm:0', !s.muat, 'Reka') + pil('bdm:1', !!s.muat, 'Muat naik') + '</div>';
    if (s.muat) { return h + '<p class="note"><span>PNG atau JPG.</span> <span>Gambar dikecilkan dan disimpan dalam peranti anda sahaja.</span></p><label class="btn btn--gold btn--block pse-fail">🖼️ <span>Pilih gambar</span><input type="file" accept="image/png,image/jpeg" data-pse-gambar></label>' + (b.g ? btn('bdb', 'Buang gambar', 'btn--ghost btn--block') : ''); }
    function w(k, l) { return '<div class="pse-w">' + l.map(function (z, i) { return '<button type="button" data-pse="bd:' + k + ':' + i + '" aria-pressed="' + (b[k] === i) + '" aria-label="' + z[1] + '" style="background:' + z[0] + '"></button>'; }).join('') + '</div>'; }
    return h + (b.g ? '<p class="note">Reka bentuk ini menggantikan gambar anda.</p>' : '') + '<h3>Corak</h3><div class="pse-g">' + M.CORAK.map(function (n, i) { return '<button type="button" data-pse="bd:k:' + i + '" aria-pressed="' + (b.k === i) + '" aria-label="' + n + '"><img src="' + esc(M.benderaURI(s.x, { k: i, a: b.a, b: b.b, l: 2 })) + '" alt="" data-netral style="width:54px"></button>'; }).join('') + '</div><h3>Warna</h3>' + w('a', M.WARNA) + '<div style="height:8px"></div>' + w('b', M.WARNA_B) + '<h3>Logo pada bendera</h3><div class="pse-3">' + M.LETAK.map(function (n, i) { return pil('bd:l:' + i, b.l === i, n); }).join('') + '</div>';
  }
  function lB() { d.bd = d.bd || M.bersihBd(d, null); suntingan = suntingan && suntingan.bd === d.bd ? suntingan : { x: d, bd: d.bd, borang: true }; suntingan.x = d; return edBendera(suntingan) + '<div class="pse-bw">' + btn('langkah:1', 'Kembali', 'btn--ghost') + btn('langkah:3', 'Cari penaja', 'btn--primary') + '</div>'; }
  function segarBd(fokus) { if (suntingan && suntingan.borang) { segar(fokus); return; } var k = D.querySelector('[data-pse-edbd]'); if (k && suntingan) { k.innerHTML = edBendera(suntingan); var f = fokus && k.querySelector('[data-pse="' + fokus + '"]'); if (f) { f.focus({ preventScroll: true }); } } }
  async function tukarBd() {
    var x = S.loadPlayer().partiSendiri; suntingan = { x: x, bd: M.bersihBd(x, x.bd) }; suntingan.muat = !!suntingan.bd.g;
    var y = await U().modal({ tajuk: '🚩 Bendera parti', isi: '<div class="pse" data-pse-edbd>' + edBendera(suntingan) + '</div>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Guna bendera ini', nilai: true, kelas: 'btn--gold' }] }); if (y && suntingan) { lapor(M.tukarBendera(suntingan.bd)); } suntingan = null;
  }
  /** Kecilkan gambar kepada 240 x 160 (potong tengah) supaya simpanan kekal kecil. */
  function bacaGambar(f) {
    if (!f || !/^image\/(png|jpeg)$/.test(f.type)) { toast('Pilih fail PNG atau JPG.', 'ralat'); return; } var u = W.URL.createObjectURL(f), im = new W.Image();
    im.onload = function () { W.URL.revokeObjectURL(u); if (!suntingan) { return; } var c = D.createElement('canvas'), g = c.getContext('2d'), q = 0.85, s; c.width = 240; c.height = 160; var k = Math.max(240 / im.width, 160 / im.height), w = im.width * k, h = im.height * k; g.fillStyle = '#fff'; g.fillRect(0, 0, 240, 160); g.drawImage(im, (240 - w) / 2, (160 - h) / 2, w, h); do { s = c.toDataURL('image/jpeg', q); q -= 0.15; } while (!M.sahGambar(s) && q > 0.2); if (!M.sahGambar(s)) { toast('Gambar ini tidak dapat digunakan.', 'ralat'); return; } suntingan.bd.g = s; segarBd(); };
    im.onerror = function () { W.URL.revokeObjectURL(u); toast('Gambar ini tidak dapat dibaca.', 'ralat'); }; im.src = u;
  }
  function l2(p) {
    var cal = M.calonPenaja(p), penuh = d.pj.length >= C.PENAJA, kwOk = M.cukupKawasan(p, d.pj), pel = M.peluang({ pl: d.pl, pj: d.pj.map(function (i) { return { i: i }; }) });
    return '<p class="note">Pilih 4 orang. Mereka menjadi pimpinan pertama parti (40 IP setiap seorang).</p>' + cal.map(function (c) {
      var n = d.pj.indexOf(c.i); return '<button type="button" class="pse-o" data-pse="pj:' + c.i + '" aria-pressed="' + (n >= 0) + '"' + (n < 0 && penuh ? ' disabled' : '') + '><b><span aria-hidden="true">' + c.ikon + '</span> ' + sk(c.nama) + '</b><em>' + c.kesan + '</em><small><span>' + c.kerja + '</span>' + (c.kawasan ? ' · <span data-i18n-skip>' + c.kawasan + '</span>' : '') + (n >= 0 ? ' · <span>' + M.JAWATAN[n] + '</span>' : '') + '</small></button>';
    }).join('') + (cal[0].kawasan ? '<p class="note">' + (penuh && !kwOk ? '⚠️ ' : '') + '<span>Penaja mesti dari sekurang-kurangnya 2 kawasan.</span></p>' : '') + '<p class="pse-r"><span>Peluang diluluskan ROS</span><b data-i18n-skip>' + pel + '%</b></p>' + '<div class="pse-bw">' + btn('langkah:2', 'Kembali', 'btn--ghost') + btn('mohon', penuh ? 'Keluar parti dan mohon (RM ' + fmt(C.YURAN) + ')' : 'Pilih ' + (C.PENAJA - d.pj.length) + ' lagi', 'btn--danger', !penuh || !kwOk) + '</div>';
  }
  function isi() { var p = S.loadPlayer(); return jalur() + (langkah === 0 ? l0(p) : langkah === 1 ? l1() : langkah === 2 ? lB() : l2(p)); }
  function segar(fokus) { var k = D.querySelector('[data-pse-kad]'); if (!k) { return; } k.innerHTML = isi(); var f = fokus && k.querySelector('[data-pse="' + fokus + '"]'); if (f) { f.focus({ preventScroll: true }); } }
  function buka() { if (!U().modal) { return; } if (!d) { d = { nm: '', sk: '', b: 0, i: 0, w1: 0, w2: 0, a: 0, pl: { t: 1, c: 0, h: 0 }, pj: [] }; } langkah = 0; return U().modal({ tajuk: '🏛️ Tubuh Parti Sendiri', isi: '<div class="pse" data-pse-kad>' + isi() + '</div>', butang: [{ label: 'Tutup', nilai: null, kelas: 'btn--ghost' }] }); }
  function tutupModal() { var x = D.getElementById('modal-tutup'); if (x && D.querySelector('#modal.is-open')) { x.click(); } }

  /* ---------- kad ROS ---------- */
  function banner(p, prk) {
    var x = p.partiSendiri;
    return '<strong>🏛️ <span>Anda sedang menubuhkan</span> ' + sk(x.nm) + '</strong><span>Sementara menunggu ROS, anda Ahli Politik Bebas.</span>' + (prk && !prk.bebas ? ' <span>PRK ' + esc(prk.nama) + ' <span>akan diadakan.</span></span>' : '') + '<span class="ban-btns">' + (prk && !prk.bebas ? '<button type="button" class="btn btn--gold btn--sm" data-act="prk-bebas">🗳️ <span>Bertanding PRK sebagai Bebas</span></button><button type="button" class="btn btn--sm" data-act="prk-tidak">Tidak bertanding</button>' : '') + '<button type="button" class="btn btn--sm" data-act="ke-tab" data-v="tindakan">Lihat permohonan ROS</button></span>';
  }
  function kadROS(p) {
    try {
      if (!M.menunggu(p)) { return ''; } var x = p.partiSendiri, R = C.ROS, pel = M.peluang(x), h = '<section class="card pse pse-ros"><div class="pse-id pse-id--k">' + logo(x) + '<div><h2 class="card__title" style="margin:0" data-i18n-skip data-jenama-skip>' + esc(x.nm) + '</h2><p class="note">' + (x.status === 'proses' ? 'Permohonan ROS · bulan ' + x.bulan + ' daripada ' + R.bulan : x.status === 'lulus' ? 'Diluluskan ROS' : 'Ditolak ROS') + '</p></div></div>';
      if (x.status === 'proses') {
        var T = [['Semakan nama dan logo', 1], ['Semakan perlembagaan', 3], ['Tapisan keselamatan penaja', 5], ['Keputusan ROS', 6]], kini = T.map(function (t) { return x.bulan < t[1]; }).indexOf(true);
        h += '<ol class="pse-tl">' + T.map(function (t, i) { return '<li class="' + (i < kini ? 'is-s' : i === kini ? 'is-a' : '') + '"><i aria-hidden="true">' + (i < kini ? '✓' : i + 1) + '</i><span>' + t[0] + '</span></li>'; }).join('') + '</ol><p class="pse-r"><span>Peluang diluluskan</span><b data-i18n-skip>' + pel + '%</b></p>' + meter(pel, '#1E8E4E');
        if (M.soalanAktif(p)) { h += '<div class="pse-am"><b>📩 ROS bertanya</b><p>Fasal kewangan parti tidak jelas. Apa tindakan anda?</p><div class="pse-2">' + pil('q:pinda', null, 'Pinda fasal', '', R.pinda.ap + ' AP, RM ' + fmt(R.pinda.myr) + '. Peluang +' + R.pinda.peluang + '%') + pil('q:kekal', null, 'Kekalkan', '', 'Tiada kos. Peluang −' + Math.abs(R.kekal) + '%') + '</div></div>'; }
        h += '<p class="note">Teruskan bulan untuk menunggu keputusan.</p>' + btn('batal', 'Batal permohonan', 'btn--sm btn--ghost');
      } else if (x.status === 'lulus') { h += '<p>Parti anda kini berdaftar. Lancarkan parti untuk menjadi Presiden pengasas.</p>' + btn('lancar', '🎉 Lancarkan parti', 'btn--gold btn--block'); }
      else {
        var ms = M.semakMohonSemula(p); h += '<p>ROS berkata perlembagaan parti belum lengkap. Nama dan logo anda tidak hilang.</p><div class="pse-2">' + pil('rayu', null, 'Rayu', '', x.rayu ? 'Rayuan sudah ditolak' : R.rayu.ap + ' AP. Peluang ' + M.peluangRayu(x) + '%', x.rayu) + pil('semula', null, 'Pinda dan mohon semula', '', ms || 'RM ' + fmt(C.YURAN) + '. Peluang +' + R.mohonSemula + '%', !!ms) + '</div>' + btn('batal', 'Batal permohonan', 'btn--sm btn--ghost');
      }
      return h + '</section>';
    } catch (e) { return ''; }
  }

  /* ---------- kad parti ---------- */
  function kad(p) {
    try {
      if (!M.adalah(p) || !p.partiSendiri) { return ''; }
      var x = p.partiSendiri, k = Math.round(x.kekuatan), t = M.tahap(k), had = M.had(p), w = x.warna, bb = M.belumBuka(p), sr = M.semakTindakan(p, 'rekrut'), sb = M.semakTindakan(p, 'buka', pilihB), kb = SWK ? SWK.kosBuka(pilihB) : C.BUKA, sc = M.semakTindakan(p, 'ceramah'), sp = M.semakPakatan(p), pk = M.pakatanSah(p), P0 = C.PAKATAN;
      var h = '<section class="card pse pse-parti"><div class="pse-hp" style="background:' + esc(w) + '">' + logo(x) + '<div><h2 data-i18n-skip data-jenama-skip>' + esc(x.sk) + '</h2><p data-i18n-skip data-jenama-skip>' + esc(x.nm) + '</p><p>' + M.DASAR[x.a].nama + '</p></div></div>' + (W.MyPolitikPratetap && W.MyPolitikPratetap.ciri(p) ? '<p class="pse-r"><span>' + W.MyPolitikPratetap.ciri(p).ikon + ' <span>' + W.MyPolitikPratetap.ciri(p).nama + '</span></span><b>' + W.MyPolitikPratetap.ciri(p).kesan + '</b></p>' : '') +
        '<p class="pse-r"><span><span>Kekuatan parti</span> · <b>' + t.nama + '</b></span><b data-i18n-skip>' + k + ' / 100</b></p>' + meter(k, w) + '<p class="note">' + (t.seterusnya ? '<span>' + t.seterusnya[0] + ' pada ' + t.seterusnya[1] + '.</span> ' : '') + '<span>Had sekarang ' + had + ': buka lebih banyak Bahagian untuk menaikkannya.</span></p>' + (x.kLog && x.kLog.length ? '<details class="pse-klog"><summary><b>Kenapa Kekuatan berubah</b></summary>' + x.kLog.map(function (z) { return '<p class="pse-r"><span><span data-i18n-skip>' + z.b + '/' + z.t + '</span> · <span>' + esc(z.s) + '</span></span><b data-i18n-skip>' + (z.n > 0 ? '+' : '−') + Math.abs(z.n) + '</b></p>'; }).join('') + '</details>' : '') +
        '<div class="pse-st"><div><b data-i18n-skip>' + fmt(x.ahli) + '</b>ahli</div><div><b data-i18n-skip>' + x.bahagian.length + '</b>Bahagian</div><div><b data-i18n-skip>' + M.undiParti(p) + '%</b>undi parti</div></div><h3>Bina parti</h3>' +
        pil('rekrut', null, 'Rekrut ahli', C.REKRUT.ap + ' AP', sr || 'Ahli +' + fmt(C.REKRUT.ahli) + ', Kekuatan +' + M.naikRekrut(k), !!sr) + pil('ceramah', null, 'Ceramah perdana', C.CERAMAH.ap + ' AP', sc || 'Kekuatan +' + C.CERAMAH.kekuatan + ', sekali setahun', !!sc);
      h += '<div class="pse-bk"><label for="pse-bhg"><b>Buka Bahagian baharu</b><small>' + (sb && sb !== 'Dana tidak mencukupi.' ? esc(sb) : kb.ap + ' AP, RM ' + fmt(kb.myr) + '. Kekuatan +' + M.naikBuka(k)) + '</small><small>Bulan ini: ' + M.bilBuka(p) + ' / ' + C.HAD_BUKA + '</small></label>' + (bb ? '<div><select id="pse-bhg" data-pse-bhg' + (M.semakTindakan(p, 'buka') ? ' disabled' : '') + '><option value="">Pilih kawasan</option>' + bb.map(function (g) { return '<optgroup label="' + esc(g.negeri) + '">' + g.senarai.map(function (z) { return '<option value="' + z.kod + '"' + (pilihB === z.kod ? ' selected' : '') + ' data-i18n-skip>' + esc(z.kod + ' ' + z.nama) + '</option>'; }).join('') + '</optgroup>'; }).join('') + '</select>' + btn('buka', 'Buka', 'btn--sm btn--primary', !!sb || !pilihB) + '</div>' : '<p class="note">Memuat senarai kawasan…</p>') + '</div>'; if (W.NusaPartiSarawakUI) { h += W.NusaPartiSarawakUI.bahagian(p, pil); }
      h += '<p class="pse-r"><span>Tempoh jawatan Presiden</span><b>' + M.kitaran(p) + ' tahun</b></p>'; if (W.NusaJumpaUI) { h += W.NusaJumpaUI.pinda(p); }   // v17.30 (baris 220): semua pindaan melalui undian perwakilan
      var GU = W.NusaGabunganSendiriUI, ahliG = GU && (GU.gab(p) || GU.gs(p)); if (ahliG) { return h + (W.NusaPartiTamatUI ? W.NusaPartiTamatUI.bahagian(p) : '') + '<p class="note">Kekuatan susut 1 sebulan jika tiada rekrut, ceramah atau Bahagian baharu.</p></section>' + GU.kad(p); }   // v16.13
      h += '<h3>Bendera</h3>' + bendera(x) + pil('bdt', null, 'Tukar bendera', '1 AP', M.semakBendera(p) || 'Sekali setahun', !!M.semakBendera(p));   // v16.57
      h += '<h3>Hala tuju PRU</h3>' + pil('solo', !(pk && pk.jaya), 'Bertanding sendiri', '', 'Anda boleh bertanding di mana-mana Bahagian yang sudah dibuka.') ;
      if (pk) { h += pil('pk', pk.jaya, 'Pakatan kerusi', sk(pk.gab), pk.jaya ? 'Berjaya: tiada pertembungan di ' + pk.kerusi + ' kerusi' : 'Rundingan gagal. Parti bertanding sendiri.', true); }
      else { h += '<div class="pse-bk"><b>Pakatan kerusi</b><small>' + (sp ? esc(sp) : P0.ap + ' AP. Peluang ' + M.peluangPakatan(p) + '%, hingga ' + M.kerusiPakatan(p) + ' kerusi tanpa pertembungan') + '</small><div class="pse-3">' + P0.gab.map(function (g) { return '<button type="button" class="btn btn--sm" data-pse="pakat:' + g + '"' + (sp ? ' disabled' : '') + ' data-i18n-skip data-jenama-skip>' + g + '</button>'; }).join('') + '</div></div>'; }
      h += (GU ? GU.pilihan(p, pil) : '') + (GU ? GU.pilihanGS(p) : '');
      return h + (W.NusaPartiTamatUI ? W.NusaPartiTamatUI.bahagian(p) : '') + '<p class="note">Kekuatan susut 1 sebulan jika tiada rekrut, ceramah atau Bahagian baharu.</p></section>';
    } catch (e) { return ''; }
  }

  function lapor(r) { toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); if (U().render) { U().render(); } }
  function sah(tajuk, teks, ya, kelas) { return U().modal ? U().modal({ tajuk: tajuk, isi: '<p>' + teks + '</p>', butang: [{ label: 'Kembali', nilai: false }, { label: ya, nilai: true, kelas: kelas || 'btn--danger' }] }) : Promise.resolve(true); }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pse]') : null; if (!b || b.disabled) { return; } var v = b.getAttribute('data-pse'), a = v.split(':');
    if (a[0] === 'borang') { buka(); }
    else if (a[0] === 'langkah' && langkah === 1 && a[1] === '2' && M.semakNama(d.nm, d.sk)) {   // v16.70 (baris 307): terangkan sebab, bukan butang mati
      var ke = D.querySelector('[data-pse-er]'), sb = M.semakNama(d.nm, d.sk); if (ke) { ke.textContent = sb; ke.scrollIntoView({ block: 'center' }); } var ki = D.querySelector('[data-pse-in="' + (/ingkatan/.test(sb) ? 'sk' : 'nm') + '"]'); if (ki) { ki.focus({ preventScroll: true }); } if (U().toast) { U().toast(sb, 'ralat'); }
    }
    else if (a[0] === 'langkah') { langkah = Number(a[1]); segar(); var k = D.querySelector('[data-pse-kad]'); if (k) { k.scrollIntoView({ block: 'start' }); var f = k.querySelector('input,button:not([disabled])'); if (f) { f.focus({ preventScroll: true }); } } }
    else if (a[0] === 'bd' && suntingan) { suntingan.bd[a[1]] = Number(a[2]); delete suntingan.bd.g; segarBd(v); } else if (a[0] === 'bdm' && suntingan) { suntingan.muat = a[1] === '1'; segarBd(v); } else if (a[0] === 'bdb' && suntingan) { delete suntingan.bd.g; segarBd(); } else if (a[0] === 'bdt') { tukarBd(); }
    else if (a[0] === 's') { d[a[1]] = Number(a[2]); segar(v); } else if (a[0] === 'f') { d.pl[a[1]] = Number(a[2]); segar(v); }
    else if (a[0] === 'pj') { var i = Number(a[1]), n = d.pj.indexOf(i); if (n >= 0) { d.pj.splice(n, 1); } else { d.pj.push(i); } segar(v); }
    else if (a[0] === 'mohon') { var r = M.mohon(d); if (r.ok) { tutupModal(); d = null; } lapor(r); }
    else if (a[0] === 'q') { lapor(M.jawab(a[1])); } else if (a[0] === 'rayu') { lapor(M.rayu()); } else if (a[0] === 'semula') { lapor(M.mohonSemula()); }
    else if (a[0] === 'batal') { sah('Batal permohonan?', 'Yuran tidak dipulangkan. Anda kekal Ahli Politik Bebas dan boleh menyertai parti lain.', 'Batal permohonan').then(function (y) { if (y) { lapor(M.batal()); } }); }
    else if (a[0] === 'lancar') { var l = M.lancar(); if (l.ok) { try { W.sessionStorage.setItem('nusa-ps-lancar', '1'); } catch (e) { /* abai */ } W.location.reload(); } else { lapor(l); } }
    else if (a[0] === 'tempoh') { lapor(M.pindaTempoh()); } else if (a[0] === 'rekrut') { lapor(M.rekrut()); } else if (a[0] === 'ceramah') { lapor(M.ceramah()); } else if (a[0] === 'buka') { var q = M.buka(pilihB); if (q.ok) { pilihB = ''; } lapor(q); } else if (a[0] === 'pakat') { lapor(M.runding(a[1])); }
  });
  D.addEventListener('input', function (ev) {
    var t = ev.target; if (!t || !t.hasAttribute || !t.hasAttribute('data-pse-in') || !d) { return; } var n = t.getAttribute('data-pse-in'), k = t.closest('[data-pse-kad]');
    if (n === 'sk') { var s = t.value.toUpperCase().replace(/[^A-Z]/g, ''); if (s !== t.value) { t.value = s; } d.sk = s; } else { d.nm = t.value; }
    var e = M.semakNama(d.nm, d.sk); k.querySelector('[data-pse-sk]').textContent = d.sk || '–'; k.querySelector('[data-pse-nm]').textContent = d.nm || 'Parti …'; k.querySelector('[data-pse-er]').textContent = d.nm && d.sk ? e : '';
  });
  D.addEventListener('change', function (ev) { var t = ev.target; if (t && t.hasAttribute && t.hasAttribute('data-pse-gambar')) { bacaGambar(t.files && t.files[0]); return; } if (!t || !t.hasAttribute || !t.hasAttribute('data-pse-bhg')) { return; } pilihB = t.value; if (SWK && SWK.CONFIG.PEDALAMAN.indexOf(pilihB) >= 0 && U().render) { U().render(); return; } Array.prototype.forEach.call(D.querySelectorAll('[data-pse="buka"]'), function (b) { b.disabled = !pilihB; }); });
  var K = W.MyPolitikKerusiParti; if (K && K.muat) { var p0 = S.loadPlayer(); if (p0 && p0.partiSendiri && !K.dataSegera()) { K.muat().then(function () { if (U().render) { U().render(); } }); } }
  W.addEventListener('load', function () {                                            // selepas pelancaran: halaman dimuat semula dengan jenama parti baharu
    var ada = null; try { ada = W.sessionStorage.getItem('nusa-ps-lancar'); W.sessionStorage.removeItem('nusa-ps-lancar'); } catch (e) { /* abai */ } var p = S.loadPlayer(); if (!ada || !M.adalah(p)) { return; }
    setTimeout(function () { if (U().modal) { U().modal({ tajuk: '🎉 Parti dilancarkan', isi: '<div class="pse pse-lc">' + logo(p.partiSendiri) + bendera(p.partiSendiri) + '<h3 data-i18n-skip data-jenama-skip>' + esc(p.partiSendiri.nm) + '</h3><p>Anda Presiden pengasas. Bina parti di Tindakan › Parti: rekrut ahli dan buka Bahagian sebelum PRU.</p></div>' }); } }, 900);
  });
  W.MyPolitikPartiSendiriUI = { kadTubuh: kadTubuh, kadROS: kadROS, kad: kad, banner: banner, buka: buka };
})(window);
/* js/parti-tamat-ui.js */
;/* ==========================================================================
   Nusa Politik — js/parti-tamat-ui.js   (v16.81, mockup v16-parti-sendiri-2 dipersetujui)
   Bahagian "Masa depan parti" dalam kad parti sendiri: tukar logo, serah kepada Timbalan, bubarkan. Logik: js/parti-tamat.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var T = W.MyPolitikPartiTamat, M = W.MyPolitikPartiSendiri, S = W.MyPolitikSave, D = W.document, d = null, alasan = 'gabung', muat = false; if (!T || !M || !S) { return; } var C = T.CONFIG;
  var esc = W.NusaAsas.esc;
  var sk = W.NusaAsas.tetap;
  function U() { return W.NusaUI || {}; }
  function pil(a, on, t, kn, nota, mati) { return '<button type="button" class="pse-o" data-ptm="' + a + '"' + (on == null ? '' : ' aria-pressed="' + !!on + '"') + (mati ? ' disabled' : '') + '><b>' + t + '</b>' + (kn ? '<em>' + kn + '</em>' : '') + (nota ? '<small>' + nota + '</small>' : '') + '</button>'; }
  function br(a, b, neg) { return '<p class="pse-r"><span>' + a + '</span><b' + (neg ? ' class="ptm-n"' : '') + '>' + b + '</b></p>'; }
  function tn(n) { return n > 0 ? '+' + n : n < 0 ? '−' + Math.abs(n) : '0'; }
  function rm(n) { return 'RM ' + n.toLocaleString('en'); }
  function bahagian(p) {
    if (!T.presiden(p)) { return ''; } var eL = T.semakLogo(p), eS = T.semakSerah(p), eB = T.semakBubar(p);
    return '<h3>Masa depan parti</h3><div data-ptm-bhg>' + pil('logo', null, '🎨 <span>Tukar logo</span>', C.LOGO.ap + ' AP', eL ? esc(eL) : 'Sekali setiap 2 tahun', !!eL) + pil('serah', null, '🚪 <span>Serah parti dan keluar</span>', C.SERAH.ap + ' AP', eS ? esc(eS) : 'Timbalan menjadi Presiden', !!eS) + pil('bubar', null, '🗑️ <span>Bubarkan parti</span>', C.BUBAR.ap + ' AP', eB ? esc(eB) : 'Perlu undian mesyuarat khas', !!eB) + '</div>';
  }
  /* ---------- logo ---------- */
  function edLogo() {
    var x = S.loadPlayer().partiSendiri, dk = T.bakiPRU(S.loadPlayer()) < C.LOGO.dekat;
    var h = '<div class="ptm-lg"><img class="pse-logo" src="' + esc(x.logo || M.logoURI(x)) + '" alt="Logo sekarang" data-netral><b aria-hidden="true">→</b><img class="pse-logo" src="' + esc(T.gambarLogo(x, d)) + '" alt="Logo baharu" data-netral></div><div class="pse-2">' + pil('muat:0', !muat, 'Reka') + pil('muat:1', muat, 'Muat naik') + '</div>';
    function grid(k, l, f) { return '<div class="pse-g">' + l.map(function (s, i) { return '<button type="button" data-ptm="s:' + k + ':' + i + '" aria-pressed="' + (d[k] === i) + '" aria-label="' + f(s, i)[0] + '"><svg viewBox="0 0 100 100" fill="#111" aria-hidden="true">' + f(s, i)[1] + '</svg></button>'; }).join('') + '</div>'; }
    function warna(k, l) { return '<div class="pse-w">' + l.map(function (w, i) { return '<button type="button" data-ptm="s:' + k + ':' + i + '" aria-pressed="' + (d[k] === i) + '" aria-label="' + w[1] + '" style="background:' + w[0] + '"></button>'; }).join('') + '</div>'; }
    if (muat) { h += '<p class="note"><span>PNG atau JPG.</span> <span>Gambar dikecilkan dan disimpan dalam peranti anda sahaja.</span></p><label class="btn btn--gold btn--block pse-fail">🖼️ <span>Pilih gambar</span><input type="file" accept="image/png,image/jpeg" data-ptm-gambar></label>' + (d.g ? '<button type="button" class="btn btn--ghost btn--block" data-ptm="buang">Buang gambar</button>' : ''); }
    else { h += '<h3>Simbol</h3>' + grid('i', M.SIMBOL, function (s) { return [s[0], s[1].replace(/@/g, '#111')]; }) + '<h3>Bentuk</h3>' + grid('b', M.BENTUK, function (s, i) { return [['Bulat', 'Segi empat', 'Perisai', 'Heksagon'][i], s]; }); }
    return h + '<h3>Warna parti</h3>' + warna('w1', M.WARNA) + (muat ? '' : '<div style="height:8px"></div>' + warna('w2', M.WARNA_S)) + br('Kos', C.LOGO.ap + ' AP · ' + rm(C.LOGO.myr)) + (dk ? br('PRU kurang 12 bulan lagi', 'Kekuatan ' + tn(C.LOGO.kekuatan), true) : '');
  }
  function segar(f) { var k = D.querySelector('[data-ptm-ed]'); if (!k) { return; } k.innerHTML = edLogo(); var b = f && k.querySelector('[data-ptm="' + f + '"]'); if (b) { b.focus({ preventScroll: true }); } }
  async function bukaLogo() {
    var x = S.loadPlayer().partiSendiri; d = T.bersih(x, {}); muat = false; if (/^data:image\/(jpeg|png)/.test(x.logo || '')) { d.g = x.logo; muat = true; }
    var y = await U().modal({ tajuk: '🎨 Logo baharu', isi: '<div class="pse" data-ptm-ed>' + edLogo() + '</div>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Guna logo ini', nilai: true, kelas: 'btn--gold' }] }); if (y) { lapor(T.tukarLogo(d)); }
  }
  function bacaGambar(f) {
    if (!f || !/^image\/(png|jpeg)$/.test(f.type)) { U().toast('Pilih fail PNG atau JPG.', 'ralat'); return; } var u = W.URL.createObjectURL(f), im = new W.Image();
    im.onload = function () { W.URL.revokeObjectURL(u); if (!d) { return; } var c = D.createElement('canvas'), g = c.getContext('2d'), n = 200, q = 0.88, s, k = Math.min(n / im.width, n / im.height); c.width = c.height = n; g.fillStyle = '#fff'; g.fillRect(0, 0, n, n); g.drawImage(im, (n - im.width * k) / 2, (n - im.height * k) / 2, im.width * k, im.height * k); do { s = c.toDataURL('image/jpeg', q); q -= 0.12; } while (!M.sahGambar(s) && q > 0.2); if (!M.sahGambar(s)) { U().toast('Gambar ini tidak dapat digunakan.', 'ralat'); return; } d.g = s; segar(); };
    im.onerror = function () { W.URL.revokeObjectURL(u); U().toast('Gambar ini tidak dapat dibaca.', 'ralat'); }; im.src = u;
  }
  /* ---------- bubar dan serah ---------- */
  function isiBubar() {
    var p = S.loadPlayer(), k = T.kesan(p), n = T.sokongan(p, alasan), B = C.BUBAR, A = C.ALASAN;
    return (k.kerusi.length ? br('Kerusi anda', 'Kekal, sebagai Bebas') : '') + (k.wakil ? br('Wakil rakyat parti', '<span data-i18n-skip>' + k.bebas + '</span> <span>Bebas</span>, <span data-i18n-skip>' + k.pindah + '</span> <span>ke parti lain</span>') : '') + br('Dana parti', 'Didermakan') + (k.kerajaan ? br('Jawatan kerajaan', 'Hilang', true) : '') + br('Reputasi', tn(B.reputasi + A[alasan].rep), true) + br('Akar Umbi', tn(B.akar), true) +
      (k.kerusi.length ? '<p class="note">Perkara 49A tidak mengosongkan kerusi apabila parti dibubarkan.</p>' : '') + '<h3>Alasan anda</h3>' + Object.keys(A).map(function (id) { return pil('a:' + id, alasan === id, A[id].ikon + ' <span>' + A[id].nama + '</span>', '', A[id].ket); }).join('') +
      '<p class="pse-r"><span>Sokongan dijangka</span><b data-i18n-skip>' + n + '%</b></p><div class="pse-m"><i style="width:' + n + '%;background:' + (n >= B.perlu ? '#0F6B3E' : '#C8102E') + '"></i></div><p class="note"><span>Perlu ' + B.perlu + '%.</span> <span>Jika kalah: Kekuatan ' + tn(B.gagal) + ', cuba semula selepas ' + B.jeda + ' bulan.</span></p>';
  }
  async function bukaBubar() {
    var y = await U().modal({ tajuk: '🗑️ Bubarkan parti?', isi: '<div class="pse" data-ptm-bubar>' + isiBubar() + '</div>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Panggil mesyuarat khas', nilai: true, kelas: 'btn--danger' }] }); if (!y) { return; }
    var r = T.bubar(alasan); if (!r.ok || !r.lulus) { lapor(r, r.ok ? 'ralat' : ''); return; } kunci(); await haluan(r.mesej, true);
  }
  async function bukaSerah() {
    var p = S.loadPlayer(), t = T.timbalan(p), k = T.kesan(p);
    var y = await U().modal({ tajuk: '🚪 Serah kepada Timbalan?', isi: '<div class="pse"><p class="pse-o ptm-t"><b>👤 ' + sk(t.nama) + '</b><small><span>Timbalan Presiden</span> · <span>Kesetiaan</span> <span data-i18n-skip>' + t.setia + '</span></small></p>' + (k.kerusi.length ? br('Kerusi anda', 'Dikosongkan, PRK diadakan', true) : '') + (k.kerajaan ? br('Jawatan kerajaan', 'Hilang', true) : '') + br('Parti lama', 'Kekal bertanding') + br('Hubungan', t.setia >= C.SERAH.setia ? 'Mesra' : 'Menjadi lawan', t.setia < C.SERAH.setia) + br('Akar Umbi', tn(C.SERAH.akar), true) + '<p class="note">Perkara 49A: wakil rakyat yang keluar parti sendiri kehilangan kerusi.</p></div>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Serah dan keluar', nilai: true, kelas: 'btn--danger' }] }); if (!y) { return; }
    var r = T.serah(); if (!r.ok) { lapor(r); return; } kunci(); await haluan(r.mesej, false);
  }
  function kunci() { if (W.MyPolitikUndo && W.MyPolitikUndo.kunci) { W.MyPolitikUndo.kunci(); } }
  async function haluan(mesej, bubar) {
    var v = await U().modal({ tajuk: '🧭 Haluan seterusnya', isi: '<div class="pse"><p>' + esc(mesej) + '</p>' + br('Kekal sebagai Bebas', 'Pejabat Khidmat') + br('Sertai parti lain', bubar ? 'IP +' + C.SERTAI.ip + ' dalam ' + C.SERTAI.bulan + ' bulan' : 'Bila-bila masa') + br('Tubuh parti baharu', 'Selepas ' + C.BAHARU + ' bulan') + '</div>', butang: [{ label: 'Sertai parti lain', nilai: 'profil:kerjaya' }, { label: 'Kekal Bebas', nilai: 'tindakan:kawasan', kelas: 'btn--gold' }] });
    try { W.sessionStorage.setItem('nusa-ptm', v || 'tindakan:kawasan'); } catch (e) { /* abai */ } W.location.reload();
  }
  function lapor(r, j) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, j || (r.ok ? 'ok' : 'ralat')); } if (U().render) { U().render(); } }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-ptm]') : null; if (!b || b.disabled) { return; } var v = b.getAttribute('data-ptm'), a = v.split(':');
    if (a[0] === 'logo') { bukaLogo(); } else if (a[0] === 'bubar') { bukaBubar(); } else if (a[0] === 'serah') { bukaSerah(); }
    else if (a[0] === 's' && d) { d[a[1]] = Number(a[2]); if (a[1] !== 'w1') { delete d.g; } segar(v); } else if (a[0] === 'muat' && d) { muat = a[1] === '1'; if (!muat) { delete d.g; } segar(v); } else if (a[0] === 'buang' && d) { delete d.g; segar(); }
    else if (a[0] === 'a') { alasan = a[1]; var k = D.querySelector('[data-ptm-bubar]'); if (k) { k.innerHTML = isiBubar(); var f = k.querySelector('[data-ptm="' + v + '"]'); if (f) { f.focus({ preventScroll: true }); } } }
  });
  D.addEventListener('change', function (ev) { var t = ev.target; if (t && t.hasAttribute && t.hasAttribute('data-ptm-gambar')) { bacaGambar(t.files && t.files[0]); } });
  W.addEventListener('load', function () { var v = null; try { v = W.sessionStorage.getItem('nusa-ptm'); W.sessionStorage.removeItem('nusa-ptm'); } catch (e) { /* abai */ } if (!v) { return; } setTimeout(function () { var a = v.split(':'); if (U().gotoTab) { U().gotoTab(a[0]); } var f = a[0] === 'profil' ? U().subProfil : U().subTindakan; if (f) { f(a[1], true); } }, 600); });
  W.NusaPartiTamatUI = { bahagian: bahagian };
})(window);
/* js/parti-kecil-ui.js */
;/* ==========================================================================
   Nusa Politik — js/parti-kecil-ui.js   (v16.82, mockup v16-parti-kecil dipersetujui)
   Kad "Pelan PRU parti" dalam Tindakan › Parti: unjuran, pelan bertanding, kerusi sasaran, tahap dan kubu setiap negeri. Logik: js/parti-kecil.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var K = W.MyPolitikPartiKecil, S = W.MyPolitikSave, D = W.document, pilih = '', minta = false; if (!K || !S) { return; } var C = K.CONFIG;
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  function tn(n) { return n > 0 ? '+' + n : n < 0 ? '−' + Math.abs(n) : '0'; }
  function br(a, b, neg) { return '<p class="pse-r"><span>' + a + '</span><b' + (neg ? ' class="ptm-n"' : '') + '>' + b + '</b></p>'; }
  function kad(p) {
    try {
      if (!K.presiden(p)) { return ''; } var u = K.unjuran(p), z = u.pecahan, k = K.kitar(p), q = K.pelanKini(p), eU = K.semakUmum(p), KP = W.MyPolitikKewanganParti, dn = KP ? KP.ambil(p).dana : 0, ng = K.ringkasNegeri(p), l = K.sasaran(p), KS = W.MyPolitikKerusiParti, d = KS && KS.dataSegera ? KS.dataSegera() : null;
      if (!d && !minta && KS && KS.muat) { minta = true; KS.muat().then(function () { if (U().render) { U().render(); } }); }
      var h = '<section class="card pse pkc" data-pkc-kad><h2 class="card__title" style="margin:0 0 4px">🔭 Pelan PRU parti</h2>' +
        '<p class="pse-r"><span>Unjuran kerusi Parlimen</span><b><span data-i18n-skip>' + (u.rendah === u.tinggi ? u.rendah : u.rendah + ' – ' + u.tinggi) + '</span></b></p><div class="pse-m"><i style="width:' + Math.min(100, u.tinggi / 112 * 100) + '%;background:#0F6B3E"></i></div><p class="note">112 kerusi diperlukan untuk membentuk kerajaan sendiri.</p>' +
        '<details><summary><b>Dari mana angka ini</b></summary>' + br('Kekuatan parti', tn(u.asas)) + br('Gerakan Parti Negeri', tn(z.gerakan)) + br('Kubu', tn(z.kubu)) + br('Hasil PRU lepas', tn(z.momentum)) + (z.balas ? br('Parti besar melawan balik', tn(z.balas), true) : '') + (z.sasar ? br('Kerusi sasaran', tn(Math.round(z.sasar * C.SASAR.kadar))) : '') + (u.lemah ? br('Negeri paling lemah', '<span data-i18n-skip>' + esc(u.lemah) + '</span>', true) : '') + '</details>';
      h += '<h3>🎯 Pelan bertanding</h3>' + (q ? '<p class="note"><span>Pelan sudah dipilih untuk PRU ini.</span></p>' : '<p class="note"><span>Dibayar daripada dana parti</span>: <b data-i18n-skip>' + rm(dn) + '</b>' + (eU ? '. <span>🔒 ' + esc(eU) + '</span>' : '') + '</p>') + Object.keys(C.PELAN).map(function (id) {
        var x = C.PELAN[id], on = !!q && q.id === id, n = on ? q.bil : K.bilPelan(p, id), e = q ? '' : K.semakPelan(p, id); return '<button type="button" class="pse-o" data-pkc="pelan:' + id + '" aria-pressed="' + on + '"' + (q || e ? ' disabled' : '') + '><b>' + x.ikon + ' <span>' + x.nama + '</span></b><em data-i18n-skip>' + rm(n * C.KOS) + '</em><small><span>' + n + ' kerusi</span> · <span>undi ' + tn(x.undi) + ' setiap kerusi</span></small></button>';
      }).join('') + (p.parti === 'PSENDIRI' ? '<p class="note">Parti sendiri hanya boleh bertanding di Bahagian yang sudah dibuka.</p>' : '');
      h += '<h3>📍 <span>Kerusi sasaran</span> <span data-i18n-skip>' + l.length + ' / ' + C.SASAR.bil + '</span></h3><p class="note">Jentera terbaik dihantar ke kerusi ini: undi +' + C.SASAR.undi + '.</p>';
      if (d) {
        h += l.map(function (c) { return '<div class="pkc-s"><div><b data-i18n-skip>' + esc(c + ' ' + d.parlimen[c].nama) + '</b><small>Sokongan ' + K.sokongan(p, c) + '%</small></div>' + (eU ? '' : '<button type="button" class="btn btn--sm" data-pkc="buang:' + c + '">Buang</button>') + '</div>'; }).join('');
        if (!eU && l.length < C.SASAR.bil) {
          var g = {}, cl = K.calon(p) || []; if (pilih && !cl.some(function (z) { return z.kod === pilih; })) { pilih = ''; } cl.forEach(function (c) { (g[c.negeri] = g[c.negeri] || []).push(c); });
          h += '<div class="pkc-p"><select data-pkc-pilih aria-label="Kerusi sasaran"><option value="">Pilih kawasan</option>' + Object.keys(g).sort(function (a, b) { return (b === p.negeri) - (a === p.negeri) || (a < b ? -1 : 1); }).map(function (n) { return '<optgroup label="' + esc(n) + '">' + g[n].map(function (c) { return '<option value="' + c.kod + '"' + (c.kod === pilih ? ' selected' : '') + ' data-i18n-skip>' + esc(c.kod + ' ' + c.nama) + ' · ' + c.sokong + '%</option>'; }).join('') + '</optgroup>'; }).join('') + '</select><button type="button" class="btn btn--sm btn--primary" data-pkc="tambah"' + (pilih ? '' : ' disabled') + '>Tambah</button></div><button type="button" class="btn btn--sm btn--block" style="margin-top:8px" data-pkc="cadang">✨ <span>Isi dengan kerusi paling kuat</span></button>';
        }
      } else { h += '<p class="note">Memuat senarai kawasan…</p>'; }
      h += '<h3>🏰 Kubu dan had Gerakan</h3>' + ng.slice(0, 4).map(function (n) { return barisN(n); }).join('') + (ng.length > 4 ? '<details><summary><b>Negeri lain</b></summary>' + ng.slice(4).map(barisN).join('') + '</details>' : '') + '<details><summary><b>Peraturan</b></summary>' +
        br('Menang 1 kerusi di negeri itu', 'Had +20') + br('Menang 5 kerusi', 'Had +25') + br('Memerintah negeri itu', 'Had +30') + br('Menang 2 PRU berturut-turut', 'Kubu +5') + br('Kubu paling tinggi', '+' + C.KUBU.maks) + '<p class="note">Selepas ' + C.BALAS.had + ' kerusi, BN, PH dan PN menumpukan jentera di kubu anda.</p></details>';
      return h + '</section>';
    } catch (e) { return ''; }
  }
  function barisN(n) { return '<p class="pse-r"><span><span data-i18n-skip>' + esc(n.nama) + '</span>' + (n.n ? ' · <span>' + n.n + ' kerusi</span>' : '') + '</span><b>' + (n.kubu ? '<span>Kubu</span> <span data-i18n-skip>+' + n.kubu + '</span> · ' : '') + '<span>Had</span> <span data-i18n-skip>+' + n.had + '</span></b></p>'; }
  function lapor(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pkc]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-pkc').split(':');
    if (a[0] === 'pelan') { var p = S.loadPlayer(), n = K.bilPelan(p, a[1]), x = C.PELAN[a[1]]; if (U().modal && !(await U().modal({ tajuk: x.ikon + ' ' + x.nama, isi: '<p>' + 'Parti bertanding di ' + n + ' kerusi.' + '</p><p><span>Dana parti</span>: <b data-i18n-skip>−' + rm(n * C.KOS) + '</b></p><p class="note">Pelan tidak boleh ditukar sehingga PRU selesai.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Pilih pelan ini', nilai: true, kelas: 'btn--gold' }] }))) { return; } lapor(K.pilihPelan(a[1])); }
    else if (a[0] === 'tambah') { var r = K.tambahSasaran(pilih); pilih = ''; lapor(r); } else if (a[0] === 'buang') { lapor(K.buangSasaran(a[1])); } else if (a[0] === 'cadang') { lapor(K.cadangSasaran()); }
  });
  D.addEventListener('change', function (ev) { var t = ev.target; if (t && t.hasAttribute && t.hasAttribute('data-pkc-pilih')) { pilih = t.value; var b = D.querySelector('[data-pkc="tambah"]'); if (b) { b.disabled = !pilih; } } });
  W.NusaPartiKecilUI = { kad: kad };
})(window);
/* js/reputasi-ui.js */
;/* v16.12 Kotak Reputasi (kad atas) dan butirannya. Paparan sahaja: nilai ialah p.reputasi, tiada formula permainan berubah.
   KADAR mesti sama dengan pru.js (peluangKerusi 0.004, mulaBebas 0.4) dan kabinet.js (peluang 0.003): disemak dalam tools/ujian.js.
   API: tahap(n), kesan(p), sejarah(p), segar(p), buka(). */
(function (root) {
  'use strict';
  var KADAR = { calon: 0.4, bebas: 0.4, kabinet: 0.3 }, TAHAP = [[80, 'Cemerlang'], [60, 'Baik'], [45, 'Biasa'], [30, 'Lemah'], [0, 'Buruk']];
  function modul(n, f) { if (root[n]) { return root[n]; } try { return typeof require === 'function' ? require('./' + f) : null; } catch (e) { return null; } }
  function nilai(p) { var n = Number(p && p.reputasi); return isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : 50; }
  function tahap(n) { for (var i = 0; i < TAHAP.length; i++) { if (n >= TAHAP[i][0]) { return TAHAP[i][1]; } } return 'Buruk'; }
  function tanda(n) { n = Math.round(n * 10) / 10; return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  /** [{ nama, nilai, baik: true|false|null }] ikut status pemain sekarang */
  function kesan(p) {
    var d = nilai(p) - 50, o = [], w = d > 0 ? true : d < 0 ? false : null, bebas = !!(p.etika && p.etika.status === 'dipecat'), takParti = !!((p.tyt && p.tyt.aktif) || (p.duta && p.duta.aktif));
    var PS = modul('MyPolitikPartiSendiri', 'parti-sendiri.js');
    if (!takParti) {
      if (bebas) { o.push({ nama: 'Populariti anda dalam PRU sebagai Bebas', nilai: tanda(d * KADAR.bebas) + '%', baik: w }); }
      else {
        if (!(PS && PS.adalah(p))) { o.push({ nama: 'Peluang dicalonkan dalam PRU', nilai: tanda(d * KADAR.calon) + '%', baik: w }); }
        o.push({ nama: 'Peluang lobi jawatan kabinet', nilai: tanda(d * KADAR.kabinet) + '%', baik: w });
      }
      if (PS && (!p.partiSendiri || p.partiSendiri.status === 'bekas')) { var m = PS.CONFIG.SYARAT.reputasi, ok = nilai(p) >= m; o.push({ nama: 'Tubuh parti sendiri (perlu ' + m + ')', nilai: ok ? 'Cukup' : 'Belum cukup', baik: ok }); }
    }
    return o;
  }
  function sejarah(p) { return ((p && p.log) || []).filter(function (e) { return e && e.perubahan && Number(e.perubahan.reputasi); }).slice(0, 5); }
  root.MyPolitikReputasi = { KADAR: KADAR, tahap: tahap, kesan: kesan, sejarah: sejarah, nilai: nilai, segar: segar, buka: buka };
  if (typeof module !== 'undefined' && module.exports) { module.exports = root.MyPolitikReputasi; }

  var BLN = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'], D = root.document;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function segar(p) { var b = D && D.getElementById('r-rep'); if (!b) { return; } b.textContent = nilai(p); D.getElementById('r-rep-t').textContent = tahap(nilai(p)); }
  function baris(a, b, k) { return '<div class="rp-r"><span>' + a + '</span><b' + (k == null ? '' : ' class="' + (k ? 'rp-n' : 'rp-t') + '"') + '>' + esc(b) + '</b></div>'; }
  function buka() {
    var S = root.MyPolitikSave, U = root.NusaUI, p = S && S.loadPlayer(); if (!p || !U || !U.modal) { return; }
    var n = nilai(p), k = kesan(p), s = sejarah(p);
    var h = '<div class="rp"><div class="rp-v"><b data-i18n-skip>' + n + '</b><span>' + tahap(n) + '</span></div><div class="rp-b" role="progressbar" aria-label="Reputasi" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + n + '"><i style="width:' + n + '%"></i></div>' +
      '<p class="note">50 ialah paras biasa. Lebih tinggi membantu anda, lebih rendah merugikan.</p>';
    if (k.length) { h += '<h3>Kesan sekarang</h3>' + k.map(function (x) { return baris('<span>' + esc(x.nama) + '</span>', x.nilai, x.baik); }).join(''); }
    h += '<h3>Cara menaikkan</h3>' + baris('Selesaikan isu atau keluhan kawasan dengan dana peribadi', '+1') + baris('Terbitkan buku (sekali sahaja)', '+3') + baris('Pilihan jujur dalam acara', '+1 hingga +3');
    h += '<h3>Perubahan terakhir</h3>' + (s.length ? s.map(function (e) { var r = Number(e.perubahan.reputasi); return baris('<small><span>' + BLN[(e.bulan || 1) - 1] + '</span> <span data-i18n-skip>' + esc(e.tahun) + '</span></small><span>' + esc(e.nama || 'Tindakan') + '</span>', tanda(r), r > 0); }).join('') : '<p class="note">Belum ada perubahan.</p>');
    return U.modal({ tajuk: 'Reputasi', isi: h + '</div>' });
  }
  if (D && D.addEventListener) { D.addEventListener('click', function (ev) { if (ev.target && ev.target.closest && ev.target.closest('[data-rep-buka]')) { buka(); } }); }
})(typeof window !== 'undefined' ? window : globalThis);
/* js/tyt.js */
;/* ==========================================================================
   Nusa Politik — js/tyt.js   (v13.52)
   Yang di-Pertua Negeri (TYT) bagi Sarawak, Sabah, Melaka dan Pulau Pinang (maklum balas Threads no. 5, mockup dipersetujui).
     - Syarat tawaran: pernah Premier / Ketua Menteri negeri itu (dikesan setiap bulan atau daripada sejarah kabinet), umur >= 55,
       status disiplin baik, tidak memegang jawatan Ketua Menteri sekarang, dan jawatan TYT negeri itu kosong.
     - Kekosongan: penggal TYT 4 tahun; tahun kekosongan pertama berbeza bagi setiap negeri (ANDAIAN), bulan 1.
       Peluang tawaran 40% hingga 80% (Reputasi, gelaran, Sokongan akar umbi). Tolak / tiada tawaran: tunggu kekosongan seterusnya.
     - Terima: semua jawatan parti dan kerajaan dilepaskan; kerusi dikosongkan (PRK calon parti melalui js/letak.js);
       keahlian parti digantung (tidak boleh bertanding / lompat); gelaran Tun; tab 🏰 Istana dibuka.
     - Istana: elaun RM 12,000 sebulan (v14.42); Kewibawaan Istana (mula 60, susut 1 sebulan) dan Hubungan dengan Ketua Kerajaan Negeri (mula 60).
       Menghadap (bulanan), Kurnia darjah (sekali setahun, pilih 3 daripada 6 calon), Majlis rasmi (2 AP, bulanan),
       Mesyuarat Majlis Raja-Raja (sekali setahun), Perkenan pembubaran DUN (acara rawak 4% sebulan).
     - Tamat penggal (48 bulan): Kewibawaan >= 60 dan penggal 1 = penggal kedua ditawarkan; selain itu kerjaya tamat (legasi 'tyt').
   ANDAIAN: semua angka ialah angka permainan.
   State: p.tyt = { bekas:{ negeri:{dari,hingga} }, tolak:{ negeri: tahun }, tawaran, aktif, sejarah }.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikTYT = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function HY() { return modul('MyPolitikHayat', 'hayat.js'); }
  function D() { return modul('MyPolitikData', 'data.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  /** v14.17: gelaran kehormat ikut jantina pemain (Tuan / Puan Yang Terutama). */
  function kehormat(p) { var j = String((p && ((p.demografik && p.demografik.jantina) || p.jantina)) || ''); return /^p/i.test(j) ? 'Puan Yang Terutama' : 'Tuan Yang Terutama'; }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return o === undefined || o === null ? o : JSON.parse(JSON.stringify(o)); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }
  function umur(p) { var u = parseInt(p && p.demografik && p.demografik.umur, 10); return isFinite(u) ? u + Math.max(0, (parseInt(p.tahun, 10) || 2026) - 2026) : 0; }

  var NEGERI = { 'sarawak': { nama: 'Sarawak', ketua: 'Premier', mula: 2027 }, 'sabah': { nama: 'Sabah', ketua: 'Ketua Menteri', mula: 2028 }, 'melaka': { nama: 'Melaka', ketua: 'Ketua Menteri', mula: 2029 }, 'pulau pinang': { nama: 'Pulau Pinang', ketua: 'Ketua Menteri', mula: 2030 } };
  var CONFIG = {
    UMUR: 55, PENGGAL: 48, PELUANG: { min: 0.4, maks: 0.8 }, ELAUN: 12000,
    MULA: { kewibawaan: 60, hubungan: 60 }, SUSUT: 1, LANJUT: 60, GAGAL: 30,
    MENGHADAP: { sokong: { hubungan: 3 }, tegur: { kewibawaan: 3, hubungan: -2 }, dengar: {} },
    KURNIA: { seimbang: 5, politik: -5, calon: 6, pilih: 3, isu: -2, bersih: 2 },
    MAJLIS: { ap: 2, kewibawaan: 2, reputasi: 1 }, RAJA: { kewibawaan: 3 },
    BUBAR: { peluang: 0.04, perkenan: { hubungan: 5 }, tangguhStabil: { kewibawaan: 8, hubungan: -15 }, tangguhKrisis: { kewibawaan: -10 }, stabil: 0.75 }
  };
  var JASA = { politik: ['Membuka klinik desa di tiga daerah', 'Menyelesaikan masalah air di kawasannya', 'Menubuhkan tabung biasiswa anak nelayan', 'Lama berkhidmat dan jarang tidak hadir ke dewan'],
    usahawan: ['Memberi kerja kepada 800 anak tempatan', 'Membina kilang makanan di luar bandar', 'Menaja latihan kemahiran belia', 'Membantu peniaga kecil selepas banjir'],
    awam: ['Mengetuai operasi menyelamat semasa banjir', 'Mengurangkan masa menunggu di hospital daerah', 'Mengajar di sekolah pedalaman lebih 20 tahun', 'Memperkemas urusan tanah negeri'],
    ngo: ['Menjalankan dapur makanan untuk keluarga miskin', 'Memulihara hutan paya bakau', 'Membantu warga emas yang tinggal bersendirian', 'Mengajar celik komputer di kampung'] };
  var ISU = ['Pernah didenda kerana akaun lewat', 'Ada aduan penduduk yang belum selesai', 'Baru menukar parti tahun lalu', 'Kerap memohon darjah untuk diri sendiri'];
  var KATEGORI = [{ kod: 'politik', nama: 'Ahli politik' }, { kod: 'usahawan', nama: 'Usahawan' }, { kod: 'awam', nama: 'Penjawat awam' }, { kod: 'ngo', nama: 'Pemimpin NGO' }];

  function kunciNegeri(n) { var k = String(n || '').toLowerCase().trim(); return NEGERI[k] ? k : null; }
  function getT(p) { var t = p && p.tyt && typeof p.tyt === 'object' ? salin(p.tyt) : {}; t.bekas = t.bekas || {}; t.tolak = t.tolak || {}; t.sejarah = Array.isArray(t.sejarah) ? t.sejarah : []; t.tawaran = t.tawaran || null; t.aktif = t.aktif || null; return t; }
  function aktif(p) { return !!(p && p.tyt && p.tyt.aktif && !p.tamat); }
  function simpan(t, kesan, opts) { opts = opts || {}; var patch = Object.assign({ tyt: t }, opts.patch || {}); return S().applyEffects(kesan || {}, { kiraTindakan: !!opts.log, pindahan: !!opts.pindahan, patch: patch, log: opts.log }); }
  /** Tahun kekosongan TYT seterusnya (>= tahun) bagi negeri. */
  function kosongSeterusnya(k, tahun) { var m = NEGERI[k].mula; if (tahun <= m) { return m; } return m + Math.ceil((tahun - m) / 4) * 4; }
  /** Jawatan Ketua Kerajaan Negeri semasa / pernah (negeri yang layak). */
  function ketuaSemasa(p) { var K = KB(), k = K && K.getKabinet ? K.getKabinet(p) : null; if (!k || !k.hasGovernmentRole || k.roleLevel !== 'MENTERI_BESAR') { return null; } var m = /^(Premier|Ketua Menteri) (.+)$/.exec(k.portfolioName || ''); return m && kunciNegeri(m[2]) ? kunciNegeri(m[2]) : null; }
  function bekasDariSejarah(p) {
    var K = KB(), k = K && K.getKabinet ? K.getKabinet(p) : null, o = {};
    ((k && k.sejarah) || []).forEach(function (r) { var m = /^(Premier|Ketua Menteri) (.+)$/.exec(r.nama || ''); var n = m && kunciNegeri(m[2]); if (n && r.hasil === 'dilantik' && !o[n]) { o[n] = { dari: r.tahun, hingga: r.tahun }; } });
    return o;
  }
  function bekas(p) { var t = getT(p), o = Object.assign(bekasDariSejarah(p), t.bekas), s = ketuaSemasa(p); if (s) { delete o[s]; } return o; }
  /** Syarat tawaran bagi negeri k. */
  function syarat(p, k) {
    var vet = !!(p.selepas && p.selepas.jalur === 'tyt' && p.selepas.negeri === k);   // v14.6: laluan tokoh (js/selepas.js)
    var b = bekas(p)[k], u = umur(p), bersih = !(p.etika && p.etika.status && p.etika.status !== 'baik'), t = getT(p);
    var kosong = kosongSeterusnya(k, parseInt(p.tahun, 10) || 2026);
    var item = [
      vet && !b ? { ok: true, teks: 'Tokoh nasional (laluan selepas politik)' } : { ok: !!b, teks: 'Pernah ' + NEGERI[k].ketua + ' ' + NEGERI[k].nama + (b ? ' (' + b.dari + (b.hingga && b.hingga !== b.dari ? '–' + b.hingga : '') + ')' : '') },
      { ok: u >= CONFIG.UMUR, teks: 'Umur sekurang-kurangnya ' + CONFIG.UMUR + ' (anda ' + u + ')' },
      { ok: bersih, teks: 'Status disiplin baik' },
      { ok: !ketuaSemasa(p), teks: 'Bukan ' + NEGERI[k].ketua + ' sekarang' }
    ];
    return { negeri: k, nama: NEGERI[k].nama, ketua: NEGERI[k].ketua, item: item, layak: item.every(function (x) { return x.ok; }), kosong: kosong, ditolak: t.tolak[k] === kosong };
  }
  function peluang(p) {
    var g = p.gelaran || {}, gel = g.tun ? 0.1 : g.tansri ? 0.07 : g.dato ? 0.04 : 0;
    var au = p.kesetiaan && isFinite(Number(p.kesetiaan.akarUmbi)) ? Number(p.kesetiaan.akarUmbi) : 50;
    return clamp(CONFIG.PELUANG.min + ((Number(p.reputasi) || 50) - 50) / 125 + gel + (au - 50) / 500, CONFIG.PELUANG.min, CONFIG.PELUANG.maks);
  }
  function namaNPC(r, jantina) { var Dd = D(); try { return Dd && Dd.janaNama ? Dd.janaNama(r, jantina || 'L', 'dato') : 'Dato\' Ahmad'; } catch (e) { return 'Dato\' Ahmad'; } }

  /** Terima tawaran: lepaskan jawatan dan kerusi, mula penggal TYT. */
  function terima() {
    var Sv = S(), p = Sv.loadPlayer(), t = getT(p), w = t.tawaran; if (!w) { return { ok: false, ralat: 'Tiada tawaran.' }; }
    var K = KB(); if (K && K.getKabinet && K.getKabinet(p).hasGovernmentRole && K.lucutJawatan) { K.lucutJawatan('Dilantik Yang di-Pertua Negeri.'); p = Sv.loadPlayer(); t = getT(p); }
    var patch = {}, R = PRU(), pr = R && R.getPRU ? salin(R.getPRU(p)) : null, kos = [];
    if (pr) { [pr.status, pr.statusKedua].forEach(function (s) { if (s && (s.jenis === 'MP' || s.jenis === 'ADUN')) { kos.push({ jenis: s.jenis === 'ADUN' ? 'DUN' : 'PARLIMEN', nama: s.kerusi || '', i: idx(p) + 1 }); } }); pr.status = null; pr.statusKedua = null; patch.pru = pr; }
    if (kos.length) { var l = p.letak && typeof p.letak === 'object' ? salin(p.letak) : { kabinetSehingga: 0, prk: [], sejarah: [] }; l.prk = (l.prk || []).concat(kos); patch.letak = l; }
    patch.jawatanList = []; patch.jawatan = 'Ahli Biasa';
    var GLt = root.MyPolitikGelaran, duluT = GLt && GLt.awalan ? GLt.awalan(p) : '', g = salin(p.gelaran) || {}, tunBaru = !g.tun;   // v14.46: Tun dikurnia bersama watikah pelantikan (jika belum bergelar Tun)
    if (tunBaru) { g.tun = { tahun: p.tahun, bulan: p.bulan, sebab: 'tyt' }; g.bulanTun = idx(p); g.sejarah = (g.sejarah || []).concat([{ mesej: 'Dikurniakan Tun bersama watikah pelantikan Yang di-Pertua Negeri', tahun: p.tahun, bulan: p.bulan }]).slice(-10); }
    if (w.negeri === 'sarawak' && GLt && GLt.kurniaTYT) { g = GLt.kurniaTYT(p, g) || g; }   // v16.53 (baris 168)
    patch.gelaran = g;
    var r = rng();
    t.aktif = { negeri: w.negeri, penggal: 1, mula: idx(p), tamat: idx(p) + CONFIG.PENGGAL, tahunMula: p.tahun, kewibawaan: CONFIG.MULA.kewibawaan, hubungan: CONFIG.MULA.hubungan,
      ketua: namaNPC(r, 'L'), hadap: 0, majlis: 0, rajaTahun: 0, kurniaTahun: 0, calon: null, bubar: null, lanjut: false };
    calonKurnia(p, t.aktif, r);
    t.tawaran = null;
    var kb = K && K.getKabinet ? salin(K.getKabinet(Sv.loadPlayer())) : null;
    if (kb) { kb.sejarah = (kb.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, nama: 'Yang di-Pertua Negeri ' + NEGERI[w.negeri].nama, hasil: 'dilantik' }]).slice(-10); patch.kabinet = kb; }
    var h = simpan(t, {}, { patch: patch, log: { tindakan: 'tyt_lantik', nama: 'Dilantik Yang di-Pertua Negeri ' + NEGERI[w.negeri].nama, peringkat: 'ahli' } });
    return h.ok ? { ok: true, kurnia: tunBaru ? { nama: 'Tun', negeri: null, aras: 3, reputasi: 0, dulu: duluT, kini: GLt && GLt.awalan ? GLt.awalan(Sv.loadPlayer()) : 'Tun ' } : null, mesej: 'Anda mengangkat sumpah sebagai ' + kehormat(p) + ' Yang di-Pertua Negeri ' + NEGERI[w.negeri].nama + (tunBaru ? '. Anda dikurniakan gelaran Tun bersama watikah pelantikan' : '') + '. Semua jawatan parti dan kerusi dilepaskan' + (kos.length ? '; PRK diadakan bulan depan' : '') + '. Tab Istana dibuka.' } : { ok: false, ralat: h.ralat };
  }
  function tolak() {
    var Sv = S(), p = Sv.loadPlayer(), t = getT(p), w = t.tawaran; if (!w) { return { ok: false, ralat: 'Tiada tawaran.' }; }
    t.tolak[w.negeri] = w.tahun; t.tawaran = null;
    var h = simpan(t, {}, { log: { tindakan: 'tyt_tolak', nama: 'Menolak tawaran TYT ' + NEGERI[w.negeri].nama, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Anda menolak tawaran dengan hormat. Tawaran mungkin datang semula pada kekosongan seterusnya.' } : { ok: false, ralat: h.ralat };
  }

  function laras(a, d) { if (d.kewibawaan) { a.kewibawaan = clamp(a.kewibawaan + d.kewibawaan, 0, 100); } if (d.hubungan) { a.hubungan = clamp(a.hubungan + d.hubungan, 0, 100); } }
  function tanda(n) { return (n > 0 ? '+' : '') + n; }
  function ringkasD(d) { var x = []; if (d.kewibawaan) { x.push('Kewibawaan ' + tanda(d.kewibawaan)); } if (d.hubungan) { x.push('Hubungan ' + tanda(d.hubungan)); } return x.join(', '); }
  function mesti() { var p = S().loadPlayer(); if (!aktif(p)) { return { ralat: 'Hanya Yang di-Pertua Negeri.' }; } return { p: p, t: getT(p) }; }
  /** Menghadap bulanan: nada = sokong | tegur | dengar */
  function menghadap(nada) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.t.aktif; if (a.hadap === idx(c.p)) { return { ok: false, ralat: 'Ketua kerajaan negeri sudah menghadap bulan ini.' }; }
    var d = CONFIG.MENGHADAP[nada]; if (!d) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    a.hadap = idx(c.p); laras(a, d);
    var h = simpan(c.t, {}, { log: { tindakan: 'tyt_hadap', nama: 'Menghadap: ' + nada, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: (nada === 'sokong' ? 'Anda menyokong dasar kerajaan negeri.' : nada === 'tegur' ? 'Anda memberi teguran secara tertutup.' : 'Anda mendengar taklimat kerajaan negeri.') + (ringkasD(d) ? ' ' + ringkasD(d) + '.' : '') } : { ok: false, ralat: h.ralat };
  }
  function majlis() {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.t.aktif; if (a.majlis === idx(c.p)) { return { ok: false, ralat: 'Anda sudah menghadiri majlis rasmi bulan ini.' }; }
    if ((Number(c.p.ap) || 0) < CONFIG.MAJLIS.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    a.majlis = idx(c.p); laras(a, { kewibawaan: CONFIG.MAJLIS.kewibawaan });
    var h = simpan(c.t, { ap: -CONFIG.MAJLIS.ap, reputasi: CONFIG.MAJLIS.reputasi }, { log: { tindakan: 'tyt_majlis', nama: 'Majlis rasmi dan lawatan rakyat', peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Anda merasmikan majlis dan bertemu rakyat. Kewibawaan +' + CONFIG.MAJLIS.kewibawaan + ', Reputasi +' + CONFIG.MAJLIS.reputasi + '.' } : { ok: false, ralat: h.ralat };
  }
  function majlisRaja() {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.t.aktif; if (a.rajaTahun === c.p.tahun) { return { ok: false, ralat: 'Mesyuarat Majlis Raja-Raja tahun ini sudah dihadiri.' }; }
    a.rajaTahun = c.p.tahun; laras(a, { kewibawaan: CONFIG.RAJA.kewibawaan });
    var h = simpan(c.t, {}, { log: { tindakan: 'tyt_raja', nama: 'Mesyuarat Majlis Raja-Raja', peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Anda menghadiri Mesyuarat Majlis Raja-Raja. Kewibawaan +' + CONFIG.RAJA.kewibawaan + '.' } : { ok: false, ralat: h.ralat };
  }
  /** Senarai calon kurnia tahun ini (6 calon: sekurang-kurangnya 2 ahli politik dan 2 bukan ahli politik dari kategori berbeza,
      supaya senarai seimbang sentiasa boleh dipilih; v13.71 pembetulan: dahulu calon bukan politik boleh tinggal seorang sahaja). */
  function calonKurnia(p, a, r) {
    if (a.calon && a.calon.tahun === p.tahun) { return a.calon.senarai; }
    var bukan = KATEGORI.slice(1), b1 = Math.floor(r() * bukan.length), b2 = (b1 + 1 + Math.floor(r() * (bukan.length - 1))) % bukan.length;
    var s = []; for (var i = 0; i < CONFIG.KURNIA.calon; i++) { var kt = i < 2 ? KATEGORI[0] : i === 2 ? bukan[b1] : i === 3 ? bukan[b2] : KATEGORI[Math.floor(r() * KATEGORI.length)]; s.push({ id: 'c' + i, nama: namaNPC(r, r() < 0.3 ? 'P' : 'L').replace(/^Dato'? ?|^Datuk ?/, ''), kategori: kt.kod, label: kt.nama }); }
    a.calon = { tahun: p.tahun, senarai: s }; return s;
  }
  /** v17.24 (baris 400): umur, tempoh khidmat, jasa dan rekod calon. Tetap bagi calon itu (termasuk senarai dalam simpanan lama). */
  function butir(p, c) {
    var r = S().rngBerbenih(String(p.id) + '|darjah|' + (c.tahun || p.tahun) + '|' + c.id + '|' + c.nama), J = JASA[c.kategori] || JASA.ngo, u = 45 + Math.floor(r() * 28), isu = r() < 0.35;
    return { umur: u, khidmat: Math.min(u - 24, 12 + Math.floor(r() * 24)), jasa: J[Math.floor(r() * J.length)], isu: isu, rekod: isu ? ISU[Math.floor(r() * ISU.length)] : 'Rekod bersih' };
  }
  function kurnia(ids) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.t.aktif; if (a.kurniaTahun === c.p.tahun) { return { ok: false, ralat: 'Senarai kurnia tahun ini sudah diperkenan.' }; }
    if (!a.calon || a.calon.tahun !== c.p.tahun) { return { ok: false, ralat: 'Senarai calon belum disediakan (bulan depan).' }; }
    var s = a.calon.senarai; ids = (ids || []).filter(function (x, i, arr) { return arr.indexOf(x) === i; });
    if (ids.length !== CONFIG.KURNIA.pilih) { return { ok: false, ralat: 'Pilih ' + CONFIG.KURNIA.pilih + ' penerima.' }; }
    var dip = s.filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (dip.length !== CONFIG.KURNIA.pilih) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var pol = dip.filter(function (x) { return x.kategori === 'politik'; }).length, jenis = {}; dip.forEach(function (x) { jenis[x.kategori] = 1; });
    var d = pol >= 2 ? CONFIG.KURNIA.politik : Object.keys(jenis).length >= 3 ? CONFIG.KURNIA.seimbang : 0, asal = d, isu = dip.filter(function (x) { return butir(c.p, x).isu; }).length; d += isu ? isu * CONFIG.KURNIA.isu : CONFIG.KURNIA.bersih;   // v17.24: rekod penerima
    a.kurniaTahun = c.p.tahun; laras(a, { kewibawaan: d });
    var h = simpan(c.t, {}, { log: { tindakan: 'tyt_kurnia', nama: 'Kurnia darjah: ' + dip.map(function (x) { return x.nama; }).join(', '), peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Darjah kebesaran dikurniakan kepada ' + dip.map(function (x) { return x.nama; }).join(', ') + '. ' + (asal > 0 ? 'Senarai seimbang. ' : asal < 0 ? 'Terlalu ramai ahli politik. ' : '') + (isu ? 'Rakyat mempersoalkan ' + isu + ' penerima. ' : 'Semua penerima berekod bersih. ') + 'Kewibawaan ' + (d > 0 ? '+' : '') + d + '.' } : { ok: false, ralat: h.ralat };
  }
  /** Perkenan pembubaran DUN: keputusan = perkenan | tangguh */
  function bubar(keputusan) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.t.aktif, b = a.bubar; if (!b) { return { ok: false, ralat: 'Tiada permohonan pembubaran.' }; }
    var d = keputusan === 'perkenan' ? CONFIG.BUBAR.perkenan : b.stabil ? CONFIG.BUBAR.tangguhStabil : CONFIG.BUBAR.tangguhKrisis;
    if (keputusan !== 'perkenan' && keputusan !== 'tangguh') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    laras(a, d); a.bubar = null; if (keputusan === 'perkenan') {
      a.ketua = b.ketuaBaru || a.ketua; var mb = rekodMB(c.p, a);
      if (mb && b.ketuaBaru) { var pm = salin(PMt().kira(c.p).rekod); pm.sejarah.push({ jwt: 'mb', nama: mb.nama, gab: mb.gab, dari: mb.sejak, hingga: c.p.tahun, anda: false, negeri: mb.negeri || '' }); pm.mb = Object.assign({}, mb, { nama: a.ketua, sejak: c.p.tahun, penggal: 1 }); S().applyEffects({}, { kiraTindakan: false, patch: { pemerintah: pm } }); }
    }
    var h = simpan(c.t, {}, { log: { tindakan: 'tyt_bubar', nama: 'Pembubaran DUN: ' + keputusan, peringkat: 'ahli' } });
    var m = keputusan === 'perkenan' ? 'Anda memperkenan pembubaran DUN. PRN diadakan dan kerajaan negeri baharu dibentuk.' : b.stabil ? 'Anda menangguhkan perkenan; kerajaan negeri kekal.' : 'Anda menangguhkan perkenan ketika kerajaan hilang majoriti: krisis perlembagaan negeri.';
    return h.ok ? { ok: true, mesej: m + ' ' + ringkasD(d) + '.' } : { ok: false, ralat: h.ralat };
  }
  function terimaLanjut(ya) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.t.aktif; if (!a.lanjut) { return { ok: false, ralat: 'Tiada tawaran penggal kedua.' }; }
    if (!ya) { return tamatPenggal(c.p, c.t, 'Anda memilih bersara selepas penggal pertama.'); }
    a.penggal = 2; a.mula = idx(c.p); a.tamat = idx(c.p) + CONFIG.PENGGAL; a.lanjut = false;
    var h = simpan(c.t, {}, { log: { tindakan: 'tyt_lanjut', nama: 'Penggal kedua Yang di-Pertua Negeri', peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Penggal anda dilanjutkan empat tahun lagi.' } : { ok: false, ralat: h.ralat };
  }
  function tamatPenggal(p, t, sebab) {
    var a = t.aktif; t.sejarah = t.sejarah.concat([{ negeri: a.negeri, dari: a.tahunMula, hingga: p.tahun, penggal: a.penggal, kewibawaan: a.kewibawaan }]); t.tamatSebab = sebab;
    simpan(t, {}, { log: { tindakan: 'tyt_tamat', nama: 'Tamat perkhidmatan Yang di-Pertua Negeri ' + NEGERI[a.negeri].nama, peringkat: 'ahli' } });
    var H = HY(), r = H && H.tamatkan ? H.tamatkan('tyt') : { ok: false };
    return { ok: true, tamat: true, mesej: sebab + ' Perkhidmatan anda sebagai Yang di-Pertua Negeri ' + NEGERI[a.negeri].nama + ' (' + a.tahunMula + '–' + p.tahun + ') tamat dengan penuh kehormatan.', hayat: r };
  }

  /* ---------- v16.53 (baris 168): urusan Istana bulanan: pentadbiran negeri, Majlis Raja-Raja dan rakyat ---------- */
  var URUSAN = [
    { id: 'warta', jenis: 'negeri', ikon: '📜', tajuk: 'Perkenan rang undang-undang negeri', isi: 'Enakmen yang diluluskan DUN dibawa kepada anda untuk diperkenan dan diwartakan.', pilih: [['Perkenan selepas meneliti nasihat undang-undang', { kewibawaan: 3 }], ['Perkenan serta-merta', { hubungan: 3 }], ['Minta penjelasan tambahan', { kewibawaan: 2, hubungan: -2 }]] },
    { id: 'exco', jenis: 'negeri', ikon: '✍️', tajuk: 'Angkat sumpah anggota kerajaan negeri', isi: 'Seorang anggota Majlis Mesyuarat Kerajaan Negeri baharu perlu mengangkat sumpah di hadapan anda.', pilih: [['Sempurnakan istiadat penuh', { kewibawaan: 3 }], ['Istiadat ringkas', { hubungan: 2 }]] },
    { id: 'sidang', jenis: 'negeri', ikon: '🏛️', tajuk: 'Ucapan perasmian sidang DUN', isi: 'Anda dijadualkan merasmikan penggal persidangan DUN.', pilih: [['Tekankan perpaduan dan integriti', { kewibawaan: 3 }], ['Tekankan pencapaian kerajaan negeri', { hubungan: 4, kewibawaan: -1 }]] },
    { id: 'pampasan', jenis: 'negeri', ikon: '⚖️', tajuk: 'Lembaga Pengampunan Negeri', isi: 'Anda mempengerusikan mesyuarat Lembaga Pengampunan. Seorang banduan tua memohon keringanan hukuman.', pilih: [['Ikut nasihat Lembaga', { kewibawaan: 3 }], ['Tangguh untuk laporan perubatan', { kewibawaan: 1, reputasi: 1 }]] },
    { id: 'taklimat', jenis: 'negeri', ikon: '📊', tajuk: 'Taklimat belanjawan negeri', isi: 'Setiausaha Kerajaan Negeri membentangkan kedudukan kewangan negeri kepada anda.', pilih: [['Tanya tentang projek yang lewat', { kewibawaan: 3, hubungan: -1 }], ['Dengar dan ucap terima kasih', { hubungan: 2 }]] },
    { id: 'raja_agama', jenis: 'raja', ikon: '👑', tajuk: 'Kertas perbincangan Majlis Raja-Raja', isi: 'Pejabat Penyimpan Mohor Besar menghantar kertas tentang hal ehwal negeri untuk pandangan anda.', pilih: [['Sediakan pandangan bertulis (1 AP)', { kewibawaan: 5 }, 1], ['Setuju dengan pandangan umum', { kewibawaan: 1 }]] },
    { id: 'raja_tanah', jenis: 'raja', ikon: '🗺️', tajuk: 'Perundingan sempadan negeri', isi: 'Isu sempadan negeri akan dibincangkan sebelum mesyuarat Majlis Raja-Raja. Kerajaan negeri meminta sokongan anda.', pilih: [['Pertahankan kepentingan negeri', { hubungan: 4 }], ['Syorkan ukur bersama', { kewibawaan: 3 }]] },
    { id: 'raja_tamu', jenis: 'raja', ikon: '🤝', tajuk: 'Keberangkatan tetamu diraja', isi: 'Seorang Raja Melayu akan melawat negeri. Istana menyediakan sambutan rasmi.', pilih: [['Sambutan penuh adat', { kewibawaan: 3 }], ['Sambutan sederhana bersama rakyat', { kewibawaan: 1, reputasi: 1 }]] },
    { id: 'banjir', jenis: 'rakyat', ikon: '🌊', tajuk: 'Lawatan ke pusat pemindahan banjir', isi: 'Ratusan keluarga berpindah akibat banjir. Mereka berharap anda datang melawat.', pilih: [['Turun melawat dan menyantuni mangsa (1 AP)', { kewibawaan: 3, reputasi: 2 }, 1], ['Hantar sumbangan Yayasan Istana', { reputasi: 1 }]] },
    { id: 'pedalaman', jenis: 'rakyat', ikon: '🛶', tajuk: 'Lawatan ke kampung pedalaman', isi: 'Penduduk kampung pedalaman menjemput anda merasmikan klinik dan mendengar masalah jalan mereka.', pilih: [['Bermalam bersama penduduk (1 AP)', { kewibawaan: 2, reputasi: 2 }, 1], ['Sampaikan aduan kepada kerajaan negeri', { kewibawaan: 2, hubungan: -1 }]] },
    { id: 'universiti', jenis: 'rakyat', ikon: '🎓', tajuk: 'Majlis konvokesyen universiti negeri', isi: 'Sebagai Canselor, anda diundang menyampaikan ijazah kepada graduan.', pilih: [['Sampaikan ijazah dan amanat (1 AP)', { kewibawaan: 3, reputasi: 1 }, 1], ['Wakilkan kepada Pro-Canselor', { kewibawaan: -1 }]] },
    { id: 'rumah', jenis: 'rakyat', ikon: '🏠', tajuk: 'Rumah terbuka Istana', isi: 'Musim perayaan tiba. Rakyat menunggu jemputan rumah terbuka Istana.', pilih: [['Buka kepada semua rakyat (1 AP)', { reputasi: 2, kewibawaan: 2 }, 1], ['Jemput wakil komuniti sahaja', { kewibawaan: 1 }]] },
    { id: 'aduan', jenis: 'rakyat', ikon: '✉️', tajuk: 'Surat rayuan rakyat', isi: 'Seorang balu menulis kepada Istana tentang tanah pusaka yang belum selesai.', pilih: [['Panjangkan kepada Pejabat Tanah', { kewibawaan: 2, reputasi: 1 }], ['Jawab secara peribadi', { reputasi: 1 }]] },
    { id: 'pasukan', jenis: 'negeri', ikon: '🎖️', tajuk: 'Perbarisan pasukan keselamatan', isi: 'Anda dijemput menerima tabik hormat perbarisan sempena hari negeri.', pilih: [['Hadir beruniform penuh', { kewibawaan: 3 }], ['Hadir dan beramah mesra selepas perbarisan', { kewibawaan: 1, reputasi: 1 }]] }
  ];
  var JENIS_U = { negeri: 'Pentadbiran negeri', raja: 'Majlis Raja-Raja', rakyat: 'Bersama rakyat' };
  function cariU(id) { return URUSAN.filter(function (x) { return x.id === id; })[0] || null; }
  function jadualUrusan(a, p, r) { var b = URUSAN.filter(function (x) { return (a.urusanLalu || []).indexOf(x.id) < 0; }), x = b[Math.floor(r() * b.length)]; a.urusan = { id: x.id, idx: idx(p) }; a.urusanLalu = (a.urusanLalu || []).concat([x.id]).slice(-8); return x; }
  function urusanSemasa(p) { var a = getT(p).aktif, u = a && a.urusan ? cariU(a.urusan.id) : null; return u ? { id: u.id, ikon: u.ikon, tajuk: u.tajuk, isi: u.isi, jenis: JENIS_U[u.jenis], pilih: u.pilih.map(function (z) { return { nama: z[0], kesan: z[1], ap: z[2] || 0, boleh: (Number(p.ap) || 0) >= (z[2] || 0) }; }) } : null; }
  function jawabUrusan(i) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; } var u = urusanSemasa(c.p), z = u && u.pilih[i]; if (!z) { return { ok: false, ralat: 'Tiada urusan menunggu.' }; } if (!z.boleh) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var a = c.t.aktif, k = {}; a.urusan = null; a.urusanSelesai = (a.urusanSelesai || 0) + 1; laras(a, z.kesan); if (z.kesan.reputasi) { k.reputasi = z.kesan.reputasi; } if (z.ap) { k.ap = -z.ap; }
    var h = simpan(c.t, k, { log: { tindakan: 'tyt_urusan', nama: u.tajuk, peringkat: 'ahli' } }), t = ringkasD(z.kesan); if (z.kesan.reputasi) { t += (t ? ', ' : '') + 'Reputasi ' + tanda(z.kesan.reputasi); } return h.ok ? { ok: true, mesej: 'Urusan Istana selesai. ' + t + '.' } : { ok: false, ralat: h.ralat };
  }

  /** v16.55 (baris 191): nama ketua kerajaan negeri sama dengan kad "Siapa memerintah" jika negeri TYT ialah negeri pemain. */
  function PMt() { return modul('MyPolitikPemerintah', 'pemerintah.js'); }
  function rekodMB(p, a) { var M = PMt(), m = null; if (!a || kunciNegeri(p.negeri) !== a.negeri || !M) { return null; } try { m = M.kira(p).rekod.mb; } catch (e) { m = null; } return m && !m.anda && m.nama ? m : null; }
  function namaKetua(p) { var a = getT(p).aktif, m = rekodMB(p, a); return m ? m.nama : a ? a.ketua : ''; }

  /** Bulanan (calendar.js). */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [], r = rng(o);
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var t = getT(p), ubah = false, s = ketuaSemasa(p);
    if (s) { var bk = t.bekas[s] || { dari: p.tahun }; bk.hingga = p.tahun; t.bekas[s] = bk; ubah = true; }   // rekod jawatan Ketua Kerajaan Negeri
    if (t.aktif) {
      var a = t.aktif;
      if (idx(p) >= a.tamat) {
        if (a.penggal === 1 && a.kewibawaan >= CONFIG.LANJUT && !a.lanjut) { a.lanjut = true; a.tamat = idx(p) + 1; Sv.applyEffects({}, { kiraTindakan: false, patch: { tyt: t } }); ev.push({ jenis: 'tyt', mesej: 'Penggal pertama anda tamat. Atas nasihat Perdana Menteri, Yang di-Pertuan Agong menawarkan penggal kedua: terima atau bersara di tab Istana bulan ini.' }); return { peristiwa: ev }; }
        var x = tamatPenggal(p, t, a.lanjut ? 'Anda tidak menjawab tawaran penggal kedua.' : a.kewibawaan < CONFIG.GAGAL ? 'Penggal anda tidak dilanjutkan kerana Kewibawaan Istana rendah.' : 'Penggal anda tamat.');
        ev.push({ jenis: 'tyt', mesej: x.mesej }); return { peristiwa: ev };
      }
      laras(a, { kewibawaan: -CONFIG.SUSUT }); calonKurnia(p, a, r);
      if (a.urusan) { laras(a, { kewibawaan: -1 }); ev.push({ jenis: 'tyt', mesej: 'Urusan Istana bulan lepas tidak dijawab. Kewibawaan -1.' }); } var ub = jadualUrusan(a, p, (o && o.rng) || S().rngBerbenih([p.id, 'urusan', idx(p)].join('|'))); ev.push({ jenis: 'tyt', mesej: ub.ikon + ' Urusan Istana: ' + ub.tajuk + '. Jawab di tab Istana.' });
      if (a.negeri === 'sarawak') { var GLs = modul('MyPolitikGelaran', 'gelaran.js'), gS = GLs && GLs.kurniaTYT ? GLs.kurniaTYT(p, salin(p.gelaran) || {}) : null; if (gS) { Sv.applyEffects({}, { kiraTindakan: false, patch: { gelaran: gS } }); ev.push({ jenis: 'tyt', mesej: '🎖️ Anda dikurniakan gelaran Pehin Sri sebagai Yang di-Pertua Negeri Sarawak.' }); } }
      if (!a.bubar && r() < CONFIG.BUBAR.peluang) { a.bubar = { stabil: r() < CONFIG.BUBAR.stabil, ketuaBaru: namaNPC(r, 'L') }; ev.push({ jenis: 'tyt', mesej: 'Ketua kerajaan negeri memohon perkenan untuk membubarkan DUN ' + NEGERI[a.negeri].nama + '. Buat keputusan di tab Istana.' }); }
      Sv.applyEffects({ myr: CONFIG.ELAUN }, { kiraTindakan: false, pindahan: true, patch: { tyt: t }, log: { tindakan: 'elaun_tyt', nama: 'Elaun Yang di-Pertua Negeri: +RM ' + CONFIG.ELAUN, peringkat: 'bulan' } });
      return { peristiwa: ev };
    }
    // tawaran pada bulan 1 tahun kekosongan
    if (!t.tawaran && parseInt(p.bulan, 10) === 1) {
      Object.keys(NEGERI).forEach(function (k) {
        if (t.tawaran) { return; }
        var sy = syarat(p, k); if (!sy.layak || sy.kosong !== parseInt(p.tahun, 10) || sy.ditolak) { return; }
        if (r() < peluang(p)) { t.tawaran = { negeri: k, tahun: p.tahun }; ubah = true; ev.push({ jenis: 'tyt', mesej: 'Tawaran Istana: atas nasihat Perdana Menteri, Yang di-Pertuan Agong berkenan melantik anda sebagai Yang di-Pertua Negeri ' + NEGERI[k].nama + '. Terima atau tolak di tab Profil.' }); }
        else { t.tolak[k] = sy.kosong; ubah = true; ev.push({ jenis: 'tyt', mesej: 'Jawatan Yang di-Pertua Negeri ' + NEGERI[k].nama + ' diisi oleh tokoh lain. Kekosongan seterusnya: ' + (sy.kosong + 4) + '.' }); }
      });
    }
    if (ubah) { Sv.applyEffects({}, { kiraTindakan: false, patch: { tyt: t } }); }
    return { peristiwa: ev };
  }
  /** Ringkasan untuk UI. */
  function keadaan(p) {
    var t = getT(p), a = t.aktif;
    if (a) { return { aktif: true, a: a, negeri: NEGERI[a.negeri], calon: a.kurniaTahun === p.tahun ? null : (a.calon && a.calon.tahun === p.tahun ? a.calon.senarai : null), boleh: { hadap: a.hadap !== idx(p), majlis: a.majlis !== idx(p) && (Number(p.ap) || 0) >= CONFIG.MAJLIS.ap, raja: a.rajaTahun !== p.tahun, kurnia: a.kurniaTahun !== p.tahun } }; }
    var b = bekas(p); return { aktif: false, tawaran: t.tawaran ? { negeri: NEGERI[t.tawaran.negeri], kod: t.tawaran.negeri, peluang: peluang(p) } : null, laluan: Object.keys(b).map(function (k) { return syarat(p, k); }), peluang: peluang(p), sejarah: t.sejarah };
  }

  return { namaKetua: namaKetua, kehormat: kehormat, CONFIG: CONFIG, NEGERI: NEGERI, setRng: function (f) { rngLalai = f || Math.random; }, getT: getT, aktif: aktif, syarat: syarat, peluang: peluang, bekas: bekas, kosongSeterusnya: kosongSeterusnya,
    terima: terima, tolak: tolak, menghadap: menghadap, majlis: majlis, majlisRaja: majlisRaja, kurnia: kurnia, calonKurnia: calonKurnia, butir: butir, bubar: bubar, terimaLanjut: terimaLanjut, URUSAN: URUSAN, urusanSemasa: urusanSemasa, jawabUrusan: jawabUrusan, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/tyt-ui.js */
;/* ==========================================================================
   Nusa Politik — js/tyt-ui.js   (v13.52)
   Kad "👑 Laluan Yang di-Pertua Negeri" (tab Profil) dan tab 🏰 Istana. Logik dalam js/tyt.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var T = W.MyPolitikTYT, S = W.MyPolitikSave;
  if (!T || !S) { return; }
  var pilihK = [];
  var esc = W.NusaAsas.esc;
  function UI() { return W.NusaUI || {}; }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function btn(id, teks, boleh, kelas) { return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + '" data-tyt="' + id + '"' + (boleh === false ? ' disabled' : '') + '>' + esc(teks) + '</button>'; }
  function act(tajuk, info, b) { return '<div class="prkl-act"><div><b>' + tajuk + '</b><small>' + esc(info) + '</small></div>' + b + '</div>'; }
  function meter(label, n) { return '<div class="jm-meter__t"><span>' + esc(label) + '</span><b>' + n + '/100</b></div><div class="prkl-bar tyt-bar"><i style="width:' + n + '%"></i></div>'; }

  /** Kad tab Profil: tawaran atau syarat laluan TYT (hanya bekas Premier / Ketua Menteri). */
  function kad(p) {
    try {
      var k = T.keadaan(p); if (k.aktif) { return ''; }
      if (!k.tawaran && !k.laluan.length) { return ''; }
      var h = '<section class="card tyt-kad"><h2 class="card__title" style="margin:0 0 4px">👑 Laluan Yang di-Pertua Negeri</h2>';
      if (k.tawaran) {
        h += '<div class="tyt-ev"><b>📜 Tawaran Istana Negara</b><small>Atas nasihat Perdana Menteri dan selepas berunding dengan ketua kerajaan negeri, Yang di-Pertuan Agong berkenan melantik anda sebagai Yang di-Pertua Negeri ' + esc(k.tawaran.negeri.nama) + '.</small>' +
          '<small>Terima: semua jawatan parti dan kerusi dilepaskan (PRK calon parti), keahlian parti digantung, gelaran Tun. Kerjaya tamat selepas penggal terakhir.</small>' +
          '<div class="pbg-3" style="justify-content:flex-start;margin-top:6px">' + btn('terima', '👑 Terima', true, 'btn--primary') + btn('tolak', 'Tolak', true) + '</div></div>';
      }
      k.laluan.forEach(function (s) {
        h += '<h3 style="margin:8px 0 4px">' + esc(s.nama) + '</h3><ul class="tyt-sy">' + s.item.map(function (x) { return '<li class="' + (x.ok ? 'jm-ok' : 'jm-amaran') + '">' + (x.ok ? '✔ ' : '✖ ') + esc(x.teks) + '</li>'; }).join('') + '</ul>' +
          '<small class="note">Kekosongan seterusnya: Januari ' + s.kosong + (s.ditolak ? ' (sudah ditolak / diisi; tunggu ' + (s.kosong + 4) + ')' : '') + ' · peluang tawaran ± ' + Math.round(k.peluang * 100) + '%</small>';
      });
      return h + '</section>';
    } catch (e) { return ''; }
  }
  /** Tab Istana. */
  function panel(p) {
    try {
      var k = T.keadaan(p); if (!k.aktif) { return '<div class="banner"><strong>Istana</strong>Tab ini terbuka apabila anda menjadi Yang di-Pertua Negeri.</div>'; }
      var a = k.a, n = k.negeri, C = T.CONFIG, h = '<section class="card tyt-istana">';
      h += '<div class="tyt-ban"><b>' + (window.NusaIkon ? window.NusaIkon.svg('istana') : '') + '<span>' + esc(T.kehormat ? T.kehormat(p) : 'Tuan Yang Terutama') + ' Yang di-Pertua Negeri ' + esc(n.nama) + '</span></b><small>Penggal ' + a.penggal + ' · ' + a.tahunMula + '– · ' + esc(n.ketua) + ': ' + esc(T.namaKetua(p)) + ' (NPC)</small></div>';
      h += '<div class="jm-meter__t"><span>Elaun bulanan</span><b>' + rm(C.ELAUN) + '</b></div>' + meter('Kewibawaan Istana', a.kewibawaan) + meter('Hubungan dengan ' + n.ketua, a.hubungan);
      h += '<small class="note">Kewibawaan susut 1 sebulan. Tamat penggal: Kewibawaan ' + C.LANJUT + ' ke atas = penggal kedua ditawarkan (sekali sahaja).</small>';
      if (a.lanjut) { h += '<div class="tyt-ev"><b>📜 Tawaran penggal kedua</b><small>Terima untuk berkhidmat empat tahun lagi, atau bersara sekarang.</small><div class="pbg-3" style="justify-content:flex-start;margin-top:6px">' + btn('lanjut:ya', 'Terima penggal kedua', true, 'btn--primary') + btn('lanjut:tidak', 'Bersara', true) + '</div></div>'; }
      if (a.bubar) { h += '<div class="tyt-ev"><b>⚖️ ' + esc(n.ketua) + ' memohon pembubaran DUN</b><small>' + (a.bubar.stabil ? 'Kerajaan negeri masih mempunyai majoriti.' : 'Kerajaan negeri dilaporkan hilang majoriti.') + ' Perkenan: PRN diadakan, Hubungan +5. Tangguh: ' + (a.bubar.stabil ? 'Kewibawaan +8, Hubungan −15.' : 'krisis, Kewibawaan −10.') + '</small><div class="pbg-3" style="justify-content:flex-start;margin-top:6px">' + btn('bubar:perkenan', '✅ Perkenan', true) + btn('bubar:tangguh', '✋ Tangguh perkenan', true) + '</div></div>'; }
      var ur = T.urusanSemasa(p); if (ur) {   // v16.53 (baris 168)
        h += '<div class="tyt-ev"><small><b>' + ur.jenis + '</b></small><b>' + ur.ikon + ' <span>' + ur.tajuk + '</span></b><small>' + ur.isi + '</small><div style="display:grid;gap:6px;margin-top:8px">' + ur.pilih.map(function (z, i) { var q = z.kesan, t = []; if (q.kewibawaan) { t.push('<span>Kewibawaan ' + (q.kewibawaan > 0 ? '+' : '') + q.kewibawaan + '</span>'); } if (q.hubungan) { t.push('<span>Hubungan ' + (q.hubungan > 0 ? '+' : '') + q.hubungan + '</span>'); } if (q.reputasi) { t.push('<span>Reputasi +' + q.reputasi + '</span>'); } return '<button type="button" class="btn btn--sm btn--ghost" style="text-align:left;height:auto;white-space:normal;display:block" data-tyt="urusan:' + i + '"' + (z.boleh ? '' : ' disabled') + '><span>' + z.nama + '</span><small style="display:block;font-weight:500">' + t.join(' · ') + '</small></button>'; }).join('') + '</div></div>';
      }
      h += '<h3 style="margin:10px 0 4px">📋 Tugas Istana</h3>';
      h += act('🤝 ' + esc(n.ketua) + ' menghadap', 'Bulanan · Sokong dasar: Hubungan +3 · Beri teguran: Kewibawaan +3, Hubungan −2 · Dengar sahaja',
        '<span class="pbg-3">' + btn('hadap:sokong', 'Sokong', k.boleh.hadap) + btn('hadap:tegur', 'Tegur', k.boleh.hadap) + btn('hadap:dengar', 'Dengar', k.boleh.hadap) + '</span>');
      h += act('🎉 Majlis rasmi & lawatan rakyat', C.MAJLIS.ap + ' AP · bulanan · Kewibawaan +' + C.MAJLIS.kewibawaan + ', Reputasi +' + C.MAJLIS.reputasi, btn('majlis', 'Hadir', k.boleh.majlis));
      h += act('👑 Mesyuarat Majlis Raja-Raja', 'Sekali setahun · Kewibawaan +' + C.RAJA.kewibawaan + ' (TYT tidak mengundi pelantikan Agong)', btn('raja', 'Hadir', k.boleh.raja));
      h += '<h3 style="margin:10px 0 4px">🎖️ Kurnia Darjah & Gelaran</h3>';
      if (!k.boleh.kurnia) { h += '<p class="note">Senarai kurnia tahun ini sudah diperkenan.</p>'; }
      else if (!k.calon) { h += '<p class="note">Senarai calon disediakan bulan depan.</p>'; }
      else {
        h += '<p class="note">Pilih ' + C.KURNIA.pilih + ' penerima. Senarai seimbang (3 bidang berbeza): Kewibawaan +' + C.KURNIA.seimbang + '. Dua ahli politik atau lebih: Kewibawaan ' + C.KURNIA.politik + '.</p><p class="note">Setiap penerima yang dipersoalkan: Kewibawaan ' + C.KURNIA.isu + '. Semua bersih: Kewibawaan +' + C.KURNIA.bersih + '.</p>';
        h += k.calon.map(function (c) { var bt = T.butir(p, c); return '<label class="lp-opt"><input type="checkbox" data-tyt-calon value="' + c.id + '"' + (pilihK.indexOf(c.id) >= 0 ? ' checked' : '') + '><span><b>' + esc(c.nama) + '</b><small><span>' + esc(c.label) + '</span> · <span>' + bt.umur + ' tahun</span> · <span>' + bt.khidmat + ' tahun berkhidmat</span></small><small style="display:block">🏅 <span>' + esc(bt.jasa) + '</span></small><small style="display:block">' + (bt.isu ? '⚠️' : '✅') + ' <span>' + esc(bt.rekod) + '</span></small></span></label>'; }).join('');
        h += btn('kurnia', '🎖️ Perkenan senarai (' + pilihK.length + '/' + C.KURNIA.pilih + ')', pilihK.length === C.KURNIA.pilih, 'btn--primary');
      }
      return h + '</section>' + (W.MyPolitikSelepasUI ? W.MyPolitikSelepasUI.kadLetak(p, 'tyt') : '');
    } catch (e) { return ''; }
  }
  W.document.addEventListener('change', function (ev) {
    var t = ev.target; if (!t || !t.hasAttribute || !t.hasAttribute('data-tyt-calon')) { return; }
    var v = t.value; if (t.checked) { if (pilihK.indexOf(v) < 0) { pilihK.push(v); } } else { pilihK = pilihK.filter(function (x) { return x !== v; }); }
    if (UI().render) { UI().render(); }
  });
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-tyt]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-tyt'), r = null;
    if (a === 'terima') { r = T.terima(); if (r.ok && r.kurnia && window.NusaGelaran3D) { window.NusaGelaran3D.main(r.kurnia); } if (r.ok && UI().gotoTab) { setTimeout(function () { UI().gotoTab('istana'); }, 50); } }
    else if (a === 'tolak') { r = T.tolak(); }
    else if (a.indexOf('hadap:') === 0) { r = T.menghadap(a.slice(6)); }
    else if (a.indexOf('urusan:') === 0) { r = T.jawabUrusan(Number(a.slice(7))); }
    else if (a === 'majlis') { r = T.majlis(); }
    else if (a === 'raja') { r = T.majlisRaja(); }
    else if (a === 'kurnia') { r = T.kurnia(pilihK); if (r.ok) { pilihK = []; } }
    else if (a.indexOf('bubar:') === 0) { r = T.bubar(a.slice(6)); }
    else if (a.indexOf('lanjut:') === 0) { r = T.terimaLanjut(a.slice(7) === 'ya'); }
    if (!r) { return; }
    if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (UI().render) { UI().render(); }
  });
  W.MyPolitikTYTUI = { kad: kad, panel: panel };
})(window);
/* js/duta.js */
;/* ==========================================================================
   Nusa Politik — js/duta.js   (v14.6, maklum balas baris 47, mockup dipersetujui)
   Duta Malaysia ke luar negara: lantikan politik selepas bersara (pilihan dalam js/selepas.js).
     - Syarat: umur >= 45, pernah Ahli Parlimen / anggota Kabinet atau jawatan Pusat parti, Integriti >= 50.
     - Wisma Putra menawarkan 3 daripada 8 pos (pos besar perlu Reputasi lebih tinggi).
     - Penggal 36 bulan; elaun RM 9,000 sebulan (v14.42); keahlian parti digantung.
     - Meter: Hubungan Dua Hala, Kepercayaan Wisma Putra, Kebajikan Rakyat Malaysia (susut 1 sebulan).
     - Tindakan bulanan: Kunjungan hormat, Misi perdagangan, Bantuan konsular, Majlis Hari Kebangsaan (Ogos).
     - Acara: krisis konsular (rundingan senyap / kenyataan media), lawatan rasmi Perdana Menteri.
     - Tamat penggal: Hubungan dan Kepercayaan >= 60 = penggal kedua ditawarkan (sekali); selain itu tamat
       (pilih TYT jika layak, atau bersara: legasi 'duta').
   ANDAIAN: semua angka ialah angka permainan.
   State: p.duta = { aktif:{pos,penggal,mula,tamat,tahunMula,hubungan,kepercayaan,kebajikan,kunjungan,dagang,konsular,hariTahun,krisis,lawatan,lanjut}, sejarah:[] }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikDuta = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function HY() { return modul('MyPolitikHayat', 'hayat.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return o === undefined || o === null ? o : JSON.parse(JSON.stringify(o)); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var POS = [
    { kod: 'jakarta', bandar: 'Jakarta', negara: 'Indonesia', bendera: '🇮🇩', isu: 'Pekerja migran, sempadan', tahap: 'Sukar', rep: 0, krisis: 0.12 },
    { kod: 'singapura', bandar: 'Singapura', negara: 'Singapura', bendera: '🇸🇬', isu: 'Air, pekerja ulang-alik', tahap: 'Sederhana', rep: 0, krisis: 0.08, komanwel: true },
    { kod: 'riyadh', bandar: 'Riyadh', negara: 'Arab Saudi', bendera: '🇸🇦', isu: 'Haji dan umrah, pelaburan', tahap: 'Sederhana', rep: 0, krisis: 0.08 },
    { kod: 'tokyo', bandar: 'Tokyo', negara: 'Jepun', bendera: '🇯🇵', isu: 'Pelaburan, Dasar Pandang ke Timur', tahap: 'Mudah', rep: 0, krisis: 0.04 },
    { kod: 'canberra', bandar: 'Canberra', negara: 'Australia', bendera: '🇦🇺', isu: 'Pelajar, pendidikan', tahap: 'Mudah', rep: 40, krisis: 0.05, komanwel: true },
    { kod: 'beijing', bandar: 'Beijing', negara: 'China', bendera: '🇨🇳', isu: 'Perdagangan, Laut China Selatan', tahap: 'Sukar', rep: 55, krisis: 0.07 },
    { kod: 'london', bandar: 'London', negara: 'United Kingdom', bendera: '🇬🇧', isu: 'Pelajar, Komanwel', tahap: 'Sederhana', rep: 60, krisis: 0.06, komanwel: true },
    { kod: 'washington', bandar: 'Washington', negara: 'Amerika Syarikat', bendera: '🇺🇸', isu: 'Tarif, keselamatan serantau', tahap: 'Sukar', rep: 70, krisis: 0.06 }
  ];
  var TAHAP = { Mudah: 55, Sederhana: 50, Sukar: 45 };
  var CONFIG = {
    UMUR: 45, INTEGRITI: 50, TAWAR: 3, PENGGAL: 36, ELAUN: 9000, SUSUT: 1, LANJUT: 60,
    KUNJUNGAN: { ap: 2, hubungan: 4 }, DAGANG: { ap: 3, myr: 5000, hubungan: 2, kepercayaan: 4 }, KONSULAR: { ap: 2, kebajikan: 5 },
    HARI: { bulan: 8, ap: 2, semua: 3 },
    KRISIS: { senyap: { hubungan: 4, kebajikan: -3 }, media: { kebajikan: 6, hubungan: -6 }, abai: { kebajikan: -8, kepercayaan: -4 } },
    LAWATAN: { peluang: 0.05, kepercayaan: 5, hubungan: 3 }
  };
  /** v14.17: gelaran kehormat ikut jantina pemain (Tuan / Puan Yang Terutama). */
  function kehormat(p) { var j = String((p && ((p.demografik && p.demografik.jantina) || p.jantina)) || ''); return /^p/i.test(j) ? 'Puan Yang Terutama' : 'Tuan Yang Terutama'; }
  /** v14.17: negara Komanwel menggunakan gelaran Pesuruhjaya Tinggi (Suruhanjaya Tinggi), bukan Duta (Kedutaan). */
  function posDari(x) { return typeof x === 'string' ? cari(x) : (x && x.kod ? x : (x && x.duta && x.duta.aktif ? cari(x.duta.aktif.pos) : null)); }
  function gelaran(x) { var q = posDari(x); return q && q.komanwel ? 'Pesuruhjaya Tinggi Malaysia' : 'Duta Malaysia'; }
  function pejabat(x) { var q = posDari(x); return q && q.komanwel ? 'Suruhanjaya Tinggi' : 'Kedutaan'; }
  function cari(kod) { return POS.filter(function (x) { return x.kod === kod; })[0] || null; }
  function getD(p) { var d = p && p.duta && typeof p.duta === 'object' ? salin(p.duta) : {}; d.aktif = d.aktif || null; d.sejarah = Array.isArray(d.sejarah) ? d.sejarah : []; return d; }
  function aktif(p) { return !!(p && p.duta && p.duta.aktif && !p.tamat); }
  function simpan(d, kesan, opts) { opts = opts || {}; return S().applyEffects(kesan || {}, { kiraTindakan: !!opts.log, pindahan: !!opts.pindahan, patch: Object.assign({ duta: d }, opts.patch || {}), log: opts.log }); }

  /** Pos yang ditawarkan (3 daripada pos yang layak mengikut Reputasi); deterministik bagi bulan semasa. */
  function tawaran(p) {
    var rep = Number(p.reputasi) || 50, ok = POS.filter(function (x) { return rep >= x.rep; });
    var benih = idx(p) * 31 + (String(p.nama || '').length * 7), s = ok.slice();
    s.sort(function (a, b) { return ((a.kod.charCodeAt(0) * 13 + benih) % 17) - ((b.kod.charCodeAt(0) * 13 + benih) % 17) || (a.kod < b.kod ? -1 : 1); });
    return s.slice(0, CONFIG.TAWAR);
  }
  /** Mula perkhidmatan (dipanggil oleh js/selepas.js selepas semua jawatan dilepaskan). */
  function mula(kod) {
    var Sv = S(), p = Sv.loadPlayer(), d = getD(p), pos = cari(kod);
    if (!pos) { return { ok: false, ralat: 'Pos tidak sah.' }; }
    if (!tawaran(p).some(function (x) { return x.kod === kod; })) { return { ok: false, ralat: 'Pos ini tidak ditawarkan.' }; }
    var m = TAHAP[pos.tahap] || 50;
    d.aktif = { pos: kod, penggal: 1, mula: idx(p), tamat: idx(p) + CONFIG.PENGGAL, tahunMula: p.tahun, hubungan: m, kepercayaan: 50, kebajikan: m,
      kunjungan: 0, dagang: 0, konsular: 0, hariTahun: 0, krisis: null, lawatan: null, lanjut: false };
    var h = simpan(d, {}, { log: { tindakan: 'duta_lantik', nama: 'Dilantik ' + gelaran(pos) + ' ke ' + pos.negara, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Anda menyerahkan Surat Tauliah di ' + pos.bandar + ' sebagai ' + gelaran(pos) + ' ke ' + pos.negara + '. Gelaran: ' + kehormat(p) + '. Tab ' + pejabat(pos) + ' dibuka.' } : { ok: false, ralat: h.ralat };
  }

  function laras(a, x) { ['hubungan', 'kepercayaan', 'kebajikan'].forEach(function (k) { if (x[k]) { a[k] = clamp(a[k] + x[k], 0, 100); } }); }
  function tanda(n) { return (n > 0 ? '+' : '') + n; }
  var LABEL = { hubungan: 'Hubungan', kepercayaan: 'Kepercayaan', kebajikan: 'Kebajikan' };
  function ringkas(x) { return ['hubungan', 'kepercayaan', 'kebajikan'].filter(function (k) { return x[k]; }).map(function (k) { return LABEL[k] + ' ' + tanda(x[k]); }).join(', '); }
  function mesti() { var p = S().loadPlayer(); if (!aktif(p)) { return { ralat: 'Hanya Duta Malaysia atau Pesuruhjaya Tinggi Malaysia.' }; } return { p: p, d: getD(p) }; }
  function bolehAP(p, n) { return (Number(p.ap) || 0) >= n; }

  function tindak(jenis) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.d.aktif, p = c.p, kini = idx(p), x, kes = {}, mesej, pos = cari(a.pos);
    if (jenis === 'kunjungan') {
      if (a.kunjungan === kini) { return { ok: false, ralat: 'Kunjungan hormat bulan ini sudah dibuat.' }; }
      if (!bolehAP(p, CONFIG.KUNJUNGAN.ap)) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
      a.kunjungan = kini; x = { hubungan: CONFIG.KUNJUNGAN.hubungan }; kes.ap = -CONFIG.KUNJUNGAN.ap; mesej = 'Anda membuat kunjungan hormat kepada pemimpin ' + pos.negara + '.';
    } else if (jenis === 'dagang') {
      if (a.dagang === kini) { return { ok: false, ralat: 'Misi perdagangan bulan ini sudah dibuat.' }; }
      if (!bolehAP(p, CONFIG.DAGANG.ap)) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
      if ((Number(p.myr) || 0) < CONFIG.DAGANG.myr) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
      a.dagang = kini; x = { hubungan: CONFIG.DAGANG.hubungan, kepercayaan: CONFIG.DAGANG.kepercayaan }; kes.ap = -CONFIG.DAGANG.ap; kes.myr = -CONFIG.DAGANG.myr; mesej = 'Misi perdagangan ke ' + pos.negara + ' membawa minat pelaburan baharu.';
    } else if (jenis === 'konsular') {
      if (a.konsular === kini) { return { ok: false, ralat: 'Bantuan konsular bulan ini sudah dibuat.' }; }
      if (!bolehAP(p, CONFIG.KONSULAR.ap)) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
      a.konsular = kini; x = { kebajikan: CONFIG.KONSULAR.kebajikan }; kes.ap = -CONFIG.KONSULAR.ap; mesej = 'Anda membantu rakyat Malaysia di ' + pos.negara + ' (dokumen, tahanan, pelajar).';
    } else if (jenis === 'hari') {
      if (parseInt(p.bulan, 10) !== CONFIG.HARI.bulan) { return { ok: false, ralat: 'Majlis Hari Kebangsaan hanya pada bulan Ogos.' }; }
      if (a.hariTahun === p.tahun) { return { ok: false, ralat: 'Majlis Hari Kebangsaan tahun ini sudah diadakan.' }; }
      if (!bolehAP(p, CONFIG.HARI.ap)) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
      a.hariTahun = p.tahun; x = { hubungan: CONFIG.HARI.semua, kepercayaan: CONFIG.HARI.semua, kebajikan: CONFIG.HARI.semua }; kes.ap = -CONFIG.HARI.ap; mesej = 'Majlis sambutan Hari Kebangsaan di ' + pejabat(pos).toLowerCase() + ' meriah.';
    } else { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    laras(a, x);
    var h = simpan(c.d, kes, { log: { tindakan: 'duta_' + jenis, nama: mesej, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: mesej + ' ' + ringkas(x) + '.' } : { ok: false, ralat: h.ralat };
  }
  /** Krisis konsular: pilihan = senyap | media */
  function krisis(pilihan) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.d.aktif; if (!a.krisis) { return { ok: false, ralat: 'Tiada krisis konsular.' }; }
    var x = CONFIG.KRISIS[pilihan]; if (!x || pilihan === 'abai') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    laras(a, x); a.krisis = null;
    var h = simpan(c.d, {}, { log: { tindakan: 'duta_krisis', nama: 'Krisis konsular: ' + pilihan, peringkat: 'ahli' } });
    var m = pilihan === 'senyap' ? 'Rundingan senyap dengan pihak berkuasa tempatan berjalan lancar.' : 'Kenyataan media anda mendapat sokongan rakyat di tanah air.';
    return h.ok ? { ok: true, mesej: m + ' ' + ringkas(x) + '.' } : { ok: false, ralat: h.ralat };
  }
  function terimaLanjut(ya) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.d.aktif; if (!a.lanjut) { return { ok: false, ralat: 'Tiada tawaran penggal kedua.' }; }
    if (!ya) { return tamatPenggal(c.p, c.d, 'Anda memilih untuk tidak menyambung perkhidmatan.'); }
    a.penggal = 2; a.mula = idx(c.p); a.tamat = idx(c.p) + CONFIG.PENGGAL; a.lanjut = false; a.tahunPenggal2 = c.p.tahun;
    var h = simpan(c.d, {}, { log: { tindakan: 'duta_lanjut', nama: 'Penggal kedua ' + gelaran(a.pos), peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Wisma Putra melanjutkan perkhidmatan anda tiga tahun lagi.' } : { ok: false, ralat: h.ralat };
  }
  /** Tamat perkhidmatan: jika layak TYT, pemain memilih (js/selepas.js); jika tidak, kerjaya tamat (legasi 'duta'). */
  function tamatPenggal(p, d, sebab) {
    var a = d.aktif, pos = cari(a.pos);
    d.sejarah = d.sejarah.concat([{ pos: a.pos, dari: a.tahunMula, hingga: p.tahun, penggal: a.penggal, hubungan: a.hubungan }]); d.aktif = null;
    var SL = modul('MyPolitikSelepas', 'selepas.js'), teks = sebab + ' Perkhidmatan anda sebagai ' + gelaran(pos) + ' ke ' + pos.negara + ' (' + a.tahunMula + '–' + p.tahun + ') tamat.';
    var bolehTYT = SL && SL.pilihan ? SL.pilihan(Object.assign({}, p, { duta: d })).tyt.boleh : false;
    var patch = { selepas: Object.assign({}, p.selepas || {}, { jalur: null, limbo: bolehTYT, dutaSelesai: true }) };
    simpan(d, {}, { patch: patch, log: { tindakan: 'duta_tamat', nama: 'Tamat perkhidmatan ' + gelaran(pos) + ' ke ' + pos.negara, peringkat: 'ahli' } });
    if (bolehTYT) { return { ok: true, mesej: teks + ' Anda layak ditimbang sebagai Yang di-Pertua Negeri: pilih di kad Selepas Politik (tab Profil).' }; }
    var H = HY(), r = H && H.tamatkan ? H.tamatkan('duta') : { ok: false };
    return { ok: true, tamat: true, mesej: teks, hayat: r };
  }

  /** Bulanan (calendar.js). */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [], r = rng(o);
    if (!aktif(p)) { return { peristiwa: ev }; }
    var d = getD(p), a = d.aktif, pos = cari(a.pos);
    if (idx(p) >= a.tamat) {
      if (a.penggal === 1 && a.hubungan >= CONFIG.LANJUT && a.kepercayaan >= CONFIG.LANJUT && !a.lanjut) {
        a.lanjut = true; a.tamat = idx(p) + 1; simpan(d, {});
        ev.push({ jenis: 'duta', mesej: 'Penggal pertama anda tamat. Wisma Putra menawarkan penggal kedua di ' + pos.bandar + ': jawab di tab ' + pejabat(pos) + '.' }); return { peristiwa: ev };
      }
      var x = tamatPenggal(p, d, a.lanjut ? 'Anda tidak menjawab tawaran penggal kedua.' : 'Penggal anda tamat.');
      ev.push({ jenis: 'duta', mesej: x.mesej }); return { peristiwa: ev };
    }
    if (a.krisis) { laras(a, CONFIG.KRISIS.abai); a.krisis = null; ev.push({ jenis: 'duta', mesej: 'Krisis konsular dibiarkan tanpa tindakan. ' + ringkas(CONFIG.KRISIS.abai) + '.' }); }
    laras(a, { hubungan: -CONFIG.SUSUT, kepercayaan: -CONFIG.SUSUT, kebajikan: -CONFIG.SUSUT });
    if (r() < pos.krisis) {
      var n = 3 + Math.floor(r() * 18); a.krisis = { bil: n, tahun: p.tahun, bulan: p.bulan };
      ev.push({ jenis: 'duta', mesej: 'Krisis konsular: ' + n + ' rakyat Malaysia ditahan di ' + pos.negara + '. Pilih tindakan di tab ' + pejabat(pos) + '.' });
    } else if (r() < CONFIG.LAWATAN.peluang) {
      laras(a, { kepercayaan: CONFIG.LAWATAN.kepercayaan, hubungan: CONFIG.LAWATAN.hubungan });
      ev.push({ jenis: 'duta', mesej: 'Lawatan rasmi Perdana Menteri ke ' + pos.negara + ' berjalan lancar. Kepercayaan +' + CONFIG.LAWATAN.kepercayaan + ', Hubungan +' + CONFIG.LAWATAN.hubungan + '.' });
    }
    Sv.applyEffects({ myr: CONFIG.ELAUN }, { kiraTindakan: false, pindahan: true, patch: { duta: d }, log: { tindakan: 'elaun_duta', nama: 'Elaun ' + gelaran(pos) + ': +RM ' + CONFIG.ELAUN, peringkat: 'bulan' } });
    return { peristiwa: ev };
  }
  function keadaan(p) {
    var d = getD(p), a = d.aktif; if (!a) { return { aktif: false, sejarah: d.sejarah }; }
    var kini = idx(p);
    return { aktif: true, a: a, pos: cari(a.pos), kehormat: kehormat(p), bulanKe: a.lanjut ? CONFIG.PENGGAL : clamp(kini - (a.tamat - CONFIG.PENGGAL) + 1, 1, CONFIG.PENGGAL), gelaran: gelaran(a.pos), pejabat: pejabat(a.pos), boleh: {
      kunjungan: a.kunjungan !== kini && bolehAP(p, CONFIG.KUNJUNGAN.ap), dagang: a.dagang !== kini && bolehAP(p, CONFIG.DAGANG.ap) && (Number(p.myr) || 0) >= CONFIG.DAGANG.myr,
      konsular: a.konsular !== kini && bolehAP(p, CONFIG.KONSULAR.ap), hari: parseInt(p.bulan, 10) === CONFIG.HARI.bulan && a.hariTahun !== p.tahun && bolehAP(p, CONFIG.HARI.ap) } };
  }

  return { CONFIG: CONFIG, POS: POS, setRng: function (f) { rngLalai = f || Math.random; }, getD: getD, aktif: aktif, cari: cari, gelaran: gelaran, pejabat: pejabat, kehormat: kehormat, tawaran: tawaran, mula: mula,
    tindak: tindak, krisis: krisis, terimaLanjut: terimaLanjut, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/selepas.js */
;/* ==========================================================================
   Nusa Politik — js/selepas.js   (v14.6, maklum balas baris 47, mockup dipersetujui)
   Pilihan Selepas Politik (butang Bersara): Bersara sepenuhnya, Yang di-Pertua Negeri, atau Duta Malaysia.
     - TYT (laluan tokoh): umur >= 55, tokoh nasional (pernah Menteri / Presiden / Timbalan Presiden parti) atau
       bekas Ketua Kerajaan Negeri, disiplin baik; kekosongan TYT terdekat mesti dalam 12 bulan.
       Semua jawatan dilepaskan, pemain menunggu (boleh langkau bulan) hingga Januari tahun kekosongan; tawaran
       mengikut peluang js/tyt.js. Tiada tawaran / ditolak = pilih semula Duta atau bersara.
     - Duta (js/duta.js): umur >= 45, pernah Ahli Parlimen / anggota Kabinet atau jawatan Pusat parti, Integriti >= 50.
     - Selepas Duta, laluan TYT masih dibuka jika layak.
   State: p.selepas = { jalur:'tyt'|null, negeri, kosong, limbo, dutaSelesai }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSelepas = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function T() { return modul('MyPolitikTYT', 'tyt.js'); }
  function DT() { return modul('MyPolitikDuta', 'duta.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function HY() { return modul('MyPolitikHayat', 'hayat.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return o === undefined || o === null ? o : JSON.parse(JSON.stringify(o)); }
  function umur(p) { var u = parseInt(p && p.demografik && p.demografik.umur, 10); return isFinite(u) ? u + Math.max(0, (parseInt(p.tahun, 10) || 2026) - 2026) : 0; }
  var CONFIG = { HAD_TUNGGU: 12 };
  var RE_KABINET = /^(Perdana Menteri|Timbalan Perdana Menteri|Menteri|Menteri Besar|Ketua Menteri|Premier)\b/;

  function getSL(p) { var s = p && p.selepas && typeof p.selepas === 'object' ? salin(p.selepas) : {}; return s; }
  function kabinet(p) { var K = KB(); try { return K && K.getKabinet ? K.getKabinet(p) : null; } catch (e) { return null; } }
  /** Tokoh nasional: pernah Menteri / Ketua Kerajaan Negeri, atau Presiden / Timbalan Presiden parti. */
  function tokohNasional(p) {
    var jt = p.jawatanTertinggi || {}, k = kabinet(p);
    if ((Number(jt.pangkat) || 0) >= 11) { return true; }
    if ((p.jawatanList || []).some(function (j) { return (Number(j.pangkat) || 0) >= 11; })) { return true; }
    if (k && k.hasGovernmentRole && RE_KABINET.test(k.portfolioName || '') ) { return true; }
    return !!(k && (k.sejarah || []).some(function (r) { return r.hasil === 'dilantik' && RE_KABINET.test(r.nama || ''); }));
  }
  function pernahMP(p) {
    var pr = PRU() && PRU().getPRU ? PRU().getPRU(p) : (p.pru || {}), k = kabinet(p);
    if (p.selepas && p.selepas.pernahMP) { return true; }
    if ([pr.status, pr.statusKedua].some(function (s) { return s && s.jenis === 'MP'; })) { return true; }
    if ((pr.sejarah || []).some(function (r) { return r && r.jenis === 'MP' && r.hasil === 'menang'; })) { return true; }
    return !!(k && (k.hasGovernmentRole || (k.sejarah || []).length));
  }
  function integriti(p) { var ig = IG(); try { return ig && ig.getIntegriti ? Number(ig.getIntegriti(p).skor) : 50; } catch (e) { return 50; } }
  function bersih(p) { return !(p.etika && p.etika.status && p.etika.status !== 'baik'); }

  /** Kekosongan TYT terdekat (selepas bulan ini) yang belum ditolak. */
  function kosongTerdekat(p) {
    var TY = T(); if (!TY) { return null; }
    var t = TY.getT(p), kini = idx(p), best = null;
    Object.keys(TY.NEGERI).forEach(function (k) {
      var y = TY.kosongSeterusnya(k, parseInt(p.tahun, 10) || 2026);
      while (y * 12 + 1 <= kini || t.tolak[k] === y) { y += 4; }
      var b = y * 12 + 1 - kini;
      if (!best || b < best.bulan) { best = { negeri: k, nama: TY.NEGERI[k].nama, kosong: y, bulan: b }; }
    });
    return best;
  }
  function pilihan(p) {
    var TY = T(), D = DT(), u = umur(p), tk = tokohNasional(p), bk = TY ? Object.keys(TY.bekas(p)).length > 0 : false, kos = kosongTerdekat(p), sl = getSL(p);
    var sedangTYT = !!(p.tyt && p.tyt.aktif), sedangDuta = !!(D && D.aktif(p));
    var iT = [
      { ok: u >= (TY ? TY.CONFIG.UMUR : 55), teks: 'Umur ' + (TY ? TY.CONFIG.UMUR : 55) + ' tahun ke atas (anda ' + u + ')' },
      { ok: tk || bk, teks: 'Tokoh nasional (bekas Menteri / Presiden / Timbalan Presiden) atau bekas Ketua Menteri' },
      { ok: bersih(p), teks: 'Status disiplin baik' },
      { ok: !!kos && kos.bulan <= CONFIG.HAD_TUNGGU, teks: kos ? 'Kekosongan terdekat: ' + kos.nama + ', Januari ' + kos.kosong + ' (' + kos.bulan + ' bulan lagi; had ' + CONFIG.HAD_TUNGGU + ' bulan)' : 'Tiada kekosongan' }
    ];
    var iD = [
      { ok: u >= (D ? D.CONFIG.UMUR : 45), teks: 'Umur ' + (D ? D.CONFIG.UMUR : 45) + ' tahun ke atas (anda ' + u + ')' },
      { ok: pernahMP(p) || (p.jawatanTertinggi && p.jawatanTertinggi.peringkat === 'pusat'), teks: 'Pernah Ahli Parlimen / anggota Kabinet atau jawatan Pusat parti' },
      { ok: integriti(p) >= (D ? D.CONFIG.INTEGRITI : 50), teks: 'Integriti ' + (D ? D.CONFIG.INTEGRITI : 50) + ' ke atas (anda ' + Math.round(integriti(p)) + ')' },
      { ok: !sl.dutaSelesai, teks: 'Belum pernah berkhidmat sebagai Duta' }
    ];
    var SNx = modul('MyPolitikSenat', 'senat.js'), sedangSenat = !!(SNx && SNx.aktif(p)), CS = SNx ? SNx.CONFIG : { SELEPAS: { umur: 45, peluang: 0.7 }, INTEGRITI: 50, MAKS_PENGGAL: 2 };   // v14.23: Senator (khidmat negarawan)
    var iS = [
      { ok: !!(tk || pernahMP(p) || (p.jawatanTertinggi && p.jawatanTertinggi.peringkat === 'pusat') || (p.jawatanList || []).some(function (j) { return j && j.peringkat === 'pusat'; })), teks: 'Tokoh nasional / bekas Menteri, Ahli Parlimen atau jawatan Pusat' },
      { ok: !!(SNx && SNx.kerajaanPusat(p)), teks: 'Parti dalam kerajaan persekutuan' },
      { ok: integriti(p) >= CS.INTEGRITI && u >= CS.SELEPAS.umur && !!(SNx && SNx.penggalDigunakan(p) < CS.MAKS_PENGGAL), teks: 'Integriti ' + CS.INTEGRITI + '+, umur ' + CS.SELEPAS.umur + '+, belum ' + CS.MAKS_PENGGAL + ' penggal Senator' },
      { ok: sl.senatTahun !== p.tahun, teks: 'Belum ditolak PM tahun ini' }
    ];
    var tawar = !!(p.tyt && p.tyt.tawaran);   // v16.68 (baris 216): semasa menunggu TYT, Duta dan Senator masih boleh dipilih selagi tiada tawaran Istana
    if (sl.jalur === 'tyt' && T() && T().NEGERI[sl.negeri]) { iT.push({ ok: false, teks: 'Anda sudah menunggu kekosongan ' + T().NEGERI[sl.negeri].nama + ', Januari ' + sl.kosong }); }
    var bolehT = !sedangTYT && sl.jalur !== 'tyt' && iT.every(function (x) { return x.ok; });
    return { tyt: { item: iT, boleh: bolehT, kosong: kos, peluang: TY ? TY.peluang(p) : 0 }, duta: { item: iD, boleh: !sedangDuta && !sedangTYT && !tawar && iD.every(function (x) { return x.ok; }), pos: D ? D.tawaran(p) : [] }, senat: { item: iS, boleh: !!SNx && !sedangSenat && !sedangTYT && !sedangDuta && !tawar && iS.every(function (x) { return x.ok; }), peluang: CS.SELEPAS.peluang }, limbo: !!sl.limbo };
  }
  /** Lepaskan semua jawatan parti dan kerajaan serta kerusi (PRK calon parti melalui js/letak.js). */
  function lepasSemua(sebab) {
    var H = HY(); if (H && H.kemaskiniJawatanTertinggi) { H.kemaskiniJawatanTertinggi(); }   // simpan jawatan tertinggi sebelum dilepaskan
    var Sv = S(), p = Sv.loadPlayer(), K = KB(), mp = pernahMP(p);
    if (K && K.getKabinet && K.getKabinet(p).hasGovernmentRole && K.lucutJawatan) { K.lucutJawatan(sebab); p = Sv.loadPlayer(); }
    var patch = { jawatanList: [], jawatan: 'Ahli Biasa' }, R = PRU(), pr = R && R.getPRU ? salin(R.getPRU(p)) : null, kos = [];
    if (pr) { [pr.status, pr.statusKedua].forEach(function (s) { if (s && (s.jenis === 'MP' || s.jenis === 'ADUN')) { kos.push({ jenis: s.jenis === 'ADUN' ? 'DUN' : 'PARLIMEN', nama: s.kerusi || '', i: idx(p) + 1 }); } }); pr.status = null; pr.statusKedua = null; patch.pru = pr; }
    if (kos.length) { var l = p.letak && typeof p.letak === 'object' ? salin(p.letak) : { kabinetSehingga: 0, prk: [], sejarah: [] }; l.prk = (l.prk || []).concat(kos); patch.letak = l; }
    return { patch: patch, prk: kos.length > 0, mp: mp };
  }
  function simpan(sl, patch, log) { return S().applyEffects({}, { kiraTindakan: !!log, patch: Object.assign({ selepas: sl }, patch || {}), log: log }); }

  function pilihTYT() {
    var p = S().loadPlayer(); if (!p || p.tamat) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var pl = pilihan(p); if (!pl.tyt.boleh) { return { ok: false, ralat: 'Anda belum layak untuk laluan Yang di-Pertua Negeri.' }; }
    var k = pl.tyt.kosong, l = lepasSemua('Bersara untuk ditimbang sebagai Yang di-Pertua Negeri.'), sl = getSL(S().loadPlayer());
    sl.pernahMP = sl.pernahMP || l.mp; sl.jalur = 'tyt'; sl.negeri = k.negeri; sl.kosong = k.kosong; sl.limbo = false;
    var h = simpan(sl, l.patch, { tindakan: 'selepas_tyt', nama: 'Bersara: menunggu kekosongan TYT ' + k.nama, peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: 'Anda bersara daripada politik dan menunggu kekosongan Yang di-Pertua Negeri ' + k.nama + ' (Januari ' + k.kosong + '). Semua jawatan dilepaskan' + (l.prk ? '; PRK diadakan bulan depan' : '') + '.' } : { ok: false, ralat: h.ralat };
  }
  function pilihDuta(kod) {
    var p = S().loadPlayer(); if (!p || p.tamat) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var pl = pilihan(p); if (!pl.duta.boleh) { return { ok: false, ralat: 'Anda belum layak dilantik Duta.' }; }
    if (!pl.duta.pos.some(function (x) { return x.kod === kod; })) { return { ok: false, ralat: 'Pos ini tidak ditawarkan.' }; }
    var l = lepasSemua('Dilantik Duta Malaysia.'), sl = getSL(S().loadPlayer()); sl.jalur = null; sl.limbo = false; sl.pernahMP = sl.pernahMP || l.mp;
    var h = simpan(sl, l.patch); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var r = DT().mula(kod); if (r.ok && l.prk) { r.mesej += ' PRK diadakan bulan depan.'; }
    return r;
  }
  /** v14.23: Senator (khidmat negarawan): peluang tawaran PM; berjaya = lepaskan semua jawatan dan kerusi, keahlian kekal. */
  function pilihSenat(o) {
    var p = S().loadPlayer(); if (!p || p.tamat) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var pl = pilihan(p), SNx = modul('MyPolitikSenat', 'senat.js'); if (!pl.senat.boleh || !SNx) { return { ok: false, ralat: 'Anda belum layak untuk laluan Senator.' }; }
    var r = (o && o.rng) || Math.random;
    if (r() >= pl.senat.peluang) { var sl0 = getSL(p); sl0.senatTahun = p.tahun; simpan(sl0, {}, { tindakan: 'selepas_senat_tolak', nama: 'Tiada tawaran Senator tahun ini', peringkat: 'ahli' }); return { ok: true, berjaya: false, mesej: 'Perdana Menteri tidak mencadangkan nama anda sebagai Senator tahun ini. Anda kekal dalam politik; cuba laluan lain atau tahun hadapan.' }; }
    var l = lepasSemua('Dilantik Senator (khidmat negarawan).'), sl = getSL(S().loadPlayer()); sl.jalur = null; sl.limbo = false; sl.pernahMP = sl.pernahMP || l.mp;
    var h = simpan(sl, l.patch); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var m = SNx.mulaSelepas(); if (m.ok && l.prk) { m.mesej += ' PRK diadakan bulan depan.'; }
    return m;
  }
  function bersara() { var H = HY(); return H && H.bersaraAwal ? H.bersaraAwal() : { ok: false, ralat: 'Modul hayat tiada.' }; }
  /** Pemain di luar politik (menunggu TYT, limbo, Duta atau TYT aktif): tidak boleh bertanding dalam pemilihan parti. */
  function luarPolitik(p) { var sl = (p && p.selepas) || {}; return !!(p && (sl.jalur === 'tyt' || sl.limbo || (p.duta && p.duta.aktif) || (p.tyt && p.tyt.aktif) || (p.senat && p.senat.aktif && p.senat.aktif.sumber === 'selepas'))); }   // v14.23: Senator negarawan

  /** Bulanan (calendar.js), selepas js/tyt.js: tamatkan penantian bila TYT dilantik atau tawaran tiada / ditolak. */
  /* ---------- v16.40 (baris 139): letak jawatan / tarik balik laluan selepas politik; pemain kembali sebagai ahli biasa ---------- */
  var LETAK = { duta: -3, tyt: -5, senat: -2, tunggu: 0 };
  function bolehLetak(p) {
    if (!p || p.tamat) { return ''; } var sl = getSL(p); if (p.tyt && p.tyt.aktif) { return 'tyt'; } if (p.duta && p.duta.aktif) { return 'duta'; } if (sl.jalur === 'tyt' || sl.limbo) { return 'tunggu'; }
    return p.senat && p.senat.aktif && p.senat.aktif.sumber !== 'sbn' ? 'senat' : '';
  }
  function letak() {
    var Sv = S(), p = Sv.loadPlayer(), j = bolehLetak(p), sl = getSL(p), patch = {}, nama; if (!j) { return { ok: false, ralat: 'Tiada jawatan untuk dilepaskan.' }; }
    if (p.pru && p.pru.aktif) { return { ok: false, ralat: 'Pilihan raya sedang berjalan.' }; }
    if (j === 'duta') { var d = DT().getD(p), a = d.aktif; nama = DT().gelaran(a.pos); d.sejarah = d.sejarah.concat([{ pos: a.pos, dari: a.tahunMula, hingga: p.tahun, penggal: a.penggal, hubungan: a.hubungan, letak: true }]); d.aktif = null; patch.duta = d; sl.dutaSelesai = true; }
    else if (j === 'tyt') { var t = T().getT(p), b = t.aktif; nama = 'Yang di-Pertua Negeri'; t.sejarah = t.sejarah.concat([{ negeri: b.negeri, dari: b.tahunMula, hingga: p.tahun, penggal: b.penggal, kewibawaan: b.kewibawaan, letak: true }]); t.aktif = null; t.tawaran = null; t.tolak[b.negeri] = T().kosongSeterusnya(b.negeri, parseInt(p.tahun, 10)); patch.tyt = t; }
    else if (j === 'senat') { var SN = modul('MyPolitikSenat', 'senat.js'); nama = 'Senator'; patch.senat = SN.tamatkan(p, SN.getSN(p), 'letak'); }
    else { nama = ''; if (p.tyt && p.tyt.tawaran) { var t2 = T().getT(p); t2.tolak[t2.tawaran.negeri] = t2.tawaran.tahun; t2.tawaran = null; patch.tyt = t2; } }
    sl.jalur = null; sl.limbo = false; patch.selepas = sl; var K = KB(), kb = j === 'senat' && K ? K.getKabinet(p) : null, menteri = !!(kb && kb.hasGovernmentRole && kb.senatorMenteri);
    var h = Sv.applyEffects(LETAK[j] ? { reputasi: LETAK[j] } : {}, { kiraTindakan: true, patch: patch, log: { tindakan: 'selepas_letak', nama: nama ? 'Letak jawatan: ' + nama : 'Kembali ke politik', peringkat: 'ahli' } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    if (menteri) { K.lucutJawatan('Anda meletak jawatan Senator.'); }
    return { ok: true, jenis: j, mesej: j === 'tunggu' ? 'Anda kembali ke politik sebagai ahli biasa.' : 'Anda meletak jawatan ' + nama + '. Reputasi ' + LETAK[j] + '.' };
  }
  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var sl = getSL(p); if (sl.jalur !== 'tyt') { return { peristiwa: ev }; }
    var t = T() ? T().getT(p) : {};
    if (t.aktif) { sl.jalur = null; simpan(sl); return { peristiwa: ev }; }
    if (t.tawaran) { return { peristiwa: ev }; }
    if ((t.tolak && t.tolak[sl.negeri] === sl.kosong) || idx(p) >= (Number(sl.kosong) || 0) * 12 + 1) {   // v16.68: tidak layak pada Januari itu = tiada tawaran; dahulu penantian tersangkut
      sl.jalur = null; sl.limbo = true; simpan(sl);
      ev.push({ jenis: 'selepas', mesej: 'Laluan Yang di-Pertua Negeri tidak berjaya. Pilih Duta Malaysia (jika layak) atau bersara sepenuhnya di kad Selepas Politik (tab Profil).' });
    }
    return { peristiwa: ev };
  }
  /** Bulan sasaran langkau (Januari tahun kekosongan) semasa menunggu TYT. */
  function sasaranLangkau(p) { var sl = getSL(p); return sl.jalur === 'tyt' && sl.kosong ? sl.kosong * 12 + 1 : null; }

  return { bolehLetak: bolehLetak, letak: letak, LETAK: LETAK, CONFIG: CONFIG, getSL: getSL, tokohNasional: tokohNasional, pilihan: pilihan, kosongTerdekat: kosongTerdekat, pilihTYT: pilihTYT, pilihDuta: pilihDuta, pilihSenat: pilihSenat, bersara: bersara,
    luarPolitik: luarPolitik, prosesBulan: prosesBulan, sasaranLangkau: sasaranLangkau, idx: idx };
});
/* js/selepas-ui.js */
;/* ==========================================================================
   Nusa Politik — js/selepas-ui.js   (v14.6, maklum balas baris 47, mockup dipersetujui)
   Modal "Bersara daripada Politik?" (3 laluan), kad 🌅 Selepas Politik (tab Profil) dan tab 🌏 Kedutaan.
   Logik dalam js/selepas.js dan js/duta.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var SL = W.MyPolitikSelepas, D = W.MyPolitikDuta, S = W.MyPolitikSave;
  if (!SL || !D || !S) { return; }
  var esc = W.NusaAsas.esc;
  function UI() { return W.NusaUI || {}; }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function btn(id, teks, boleh, kelas) { return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + '" data-sl="' + id + '"' + (boleh === false ? ' disabled' : '') + '>' + esc(teks) + '</button>'; }
  function act(tajuk, info, b) { return '<div class="prkl-act"><div><b>' + tajuk + '</b><small>' + esc(info) + '</small></div>' + b + '</div>'; }
  function meter(label, n) { return '<div class="jm-meter__t"><span>' + esc(label) + '</span><b>' + n + '/100</b></div><div class="prkl-bar tyt-bar"><i style="width:' + n + '%"></i></div>'; }
  function senarai(item) { return '<ul class="tyt-sy">' + item.map(function (x) { return '<li class="' + (x.ok ? 'jm-ok' : 'jm-amaran') + '">' + (x.ok ? '✔ ' : '✖ ') + esc(x.teks) + '</li>'; }).join('') + '</ul>'; }
  function lapor(r) { if (r && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (UI().render) { UI().render(); } }

  /** Isi modal / kad: tiga laluan dengan syarat. */
  function isiPilihan(p, pl, tanpaPenuh) {
    var h = '';
    if (!tanpaPenuh) { h += '<div class="sl-pil"><b>🏠 Bersara sepenuhnya</b><small>Rumusan kerjaya dan gelaran. Dari umur 55, anda boleh hidup terus sebagai negarawan.</small></div>'; }
    h += '<div class="sl-pil' + (pl.tyt.boleh ? ' is-on' : '') + '"><b>🏰 Yang di-Pertua Negeri</b>' +
      (pl.tyt.kosong ? '<small>Kekosongan terdekat: ' + esc(pl.tyt.kosong.nama) + ', Januari ' + pl.tyt.kosong.kosong + ' · peluang tawaran ± ' + Math.round(pl.tyt.peluang * 100) + '%</small>' : '') +
      senarai(pl.tyt.item) + '<small>Sementara menunggu: semua jawatan dilepaskan dan anda boleh melangkau bulan hingga Januari. Jika tiada tawaran, pilih semula Duta / Pesuruhjaya Tinggi atau bersara.</small></div>';
    h += '<div class="sl-pil' + (pl.duta.boleh ? ' is-on' : '') + '"><b>🌏 Duta / Pesuruhjaya Tinggi Malaysia ke luar negara</b><small>Lantikan politik oleh Perdana Menteri (penggal 3 tahun, elaun ' + rm(D.CONFIG.ELAUN) + ' sebulan). Keahlian parti digantung.</small>' + senarai(pl.duta.item) + '</div>';
    if (pl.senat) { h += '<div class="sl-pil' + (pl.senat.boleh ? ' is-on' : '') + '"><b>🏛️ Senator (khidmat negarawan)</b><small>Lantikan atas nasihat PM sebagai tokoh berpengalaman (peluang ' + Math.round(pl.senat.peluang * 100) + '%). Semua jawatan parti dan kerusi dilepaskan; keahlian parti kekal. Penggal 3 tahun (maksimum 2). Tamat: pilih TYT jika layak, atau bersara.</small>' + senarai(pl.senat.item) + '</div>'; }   // v14.23
    return h;
  }
  /** Modal pilih pos Duta. */
  async function pilihPos(pl) {
    var M = UI().modal; if (!M) { return null; }
    var isi = '<p class="note">Wisma Putra menawarkan ' + pl.duta.pos.length + ' pos (bergantung pada Reputasi).</p>' + pl.duta.pos.map(function (x) {
      return '<div class="sl-pil"><b>' + x.bendera + ' ' + esc(x.bandar) + ' (' + esc(x.negara) + ')</b><small>' + esc(D.gelaran ? D.gelaran(x) : 'Duta Malaysia') + ' · ' + esc(x.isu) + ' · ' + esc(x.tahap) + '</small></div>'; }).join('') + '<small class="note">Negara Komanwel (Singapura, United Kingdom, Australia): gelaran Pesuruhjaya Tinggi dan pejabat Suruhanjaya Tinggi.</small>';
    return M({ tajuk: '🌏 Pilih Pos Perwakilan', isi: isi, butang: [{ label: 'Batal', nilai: null }].concat(pl.duta.pos.map(function (x) { return { label: x.bendera + ' ' + x.bandar, nilai: x.kod, kelas: 'btn--gold' }; })) });
  }
  /** Aliran butang Bersara (dipanggil oleh js/app.js). */
  async function bersara() {
    var M = UI().modal, p = S.loadPlayer(); if (!M || !p || p.tamat) { return; }
    var pl = SL.pilihan(p), umur = W.MyPolitikHayat ? W.MyPolitikHayat.umurSemasa(p) : '';
    var butang = [{ label: 'Batal', nilai: null }, { label: '🏠 Bersara sepenuhnya', nilai: 'penuh' }];
    if (pl.tyt.boleh) { butang.push({ label: '🏰 Yang di-Pertua Negeri', nilai: 'tyt', kelas: 'btn--gold' }); }
    if (pl.duta.boleh) { butang.push({ label: '🌏 Duta Malaysia', nilai: 'duta', kelas: 'btn--gold' }); }
    if (pl.senat && pl.senat.boleh) { butang.push({ label: '🏛️ Senator', nilai: 'senat', kelas: 'btn--gold' }); }   // v14.23
    var pilih = await M({ tajuk: 'Bersara daripada Politik?', isi: '<p>Usia ' + esc(umur) + ' tahun. Pilih laluan selepas politik:</p>' + isiPilihan(p, pl), butang: butang });
    await jalan(pilih, pl);
  }
  async function jalan(pilih, pl) {
    var M = UI().modal;
    if (pilih === 'penuh') {
      var ya = await M({ tajuk: 'Bersara Sepenuhnya?', isi: W.MyPolitikBersara && W.MyPolitikHayat.umurSemasa(S.loadPlayer()) >= W.MyPolitikBersara.CONFIG.UMUR ? '<p>Semua jawatan dan kerusi dilepaskan. Selepas itu anda boleh hidup terus sebagai negarawan, menyerahkan legasi kepada waris, atau tamat di situ.</p>' : '<p>Permainan ini tidak boleh diteruskan selepas bersara. Anda boleh memulakan kerjaya baharu dari umur 18.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Ya, Bersara', nilai: true, kelas: 'btn--gold' }] });
      if (ya) { var r = SL.bersara(); if (!r.ok) { lapor(r); } else if (UI().render) { UI().render(); } }
    } else if (pilih === 'senat') { var hs = SL.pilihSenat(); lapor(hs); if (hs.ok && hs.berjaya !== false && UI().gotoTab) { setTimeout(function () { UI().gotoTab('dewan'); }, 50); }   // v14.23
    } else if (pilih === 'tyt') { lapor(SL.pilihTYT()); if (UI().gotoTab) { UI().gotoTab('profil'); } }
    else if (pilih === 'duta') {
      var kod = await pilihPos(pl); if (!kod) { return; }
      var h = SL.pilihDuta(kod); lapor(h); if (h.ok && UI().gotoTab) { setTimeout(function () { UI().gotoTab('kedutaan'); }, 50); }
    }
  }
  /** Langkau bulan semasa menunggu kekosongan TYT (tanpa modal bulanan). */
  async function langkau() {
    var K = W.MyPolitikCalendar, n = 0, p = S.loadPlayer(), sas = SL.sasaranLangkau(p); if (!K || !K.majuBulan || !sas) { return; }
    while (n < 24) {
      p = S.loadPlayer(); if (!p || p.tamat || SL.idx(p) >= sas || (p.tyt && (p.tyt.tawaran || p.tyt.aktif)) || !SL.sasaranLangkau(p)) { break; }
      var r = K.majuBulan(); n++; if (!r.ok) { lapor({ ok: false, ralat: r.ralat }); return; }
      if (r.profil && r.profil.tamat) { break; } var skt = (r.peristiwa || []).filter(function (z) { return z && (z.jenis === 'sakit' || z.jenis === 'hayat_amaran'); }); if (skt.length) { if (UI().render) { UI().render(); } await UI().modal({ tajuk: '🏥 Klinik', isi: skt.map(function (z) { return '<p>' + z.mesej + '</p>'; }).join('') }); break; }   // v16.87
    }
    p = S.loadPlayer();
    var msg = p && p.tyt && p.tyt.tawaran ? 'Tawaran Istana diterima: lihat kad Laluan Yang di-Pertua Negeri.' : p && p.selepas && p.selepas.limbo ? 'Laluan Yang di-Pertua Negeri tidak berjaya. Pilih Duta Malaysia (jika layak) atau bersara sepenuhnya di kad Selepas Politik (tab Profil).' : 'Masa berlalu ' + n + ' bulan.';
    lapor({ ok: true, mesej: msg });
  }

  /** v16.40 (baris 139): kad letak jawatan (tab Istana, Kedutaan, Dewan Negara dan Profil). */
  var NAMA_LETAK = { duta: 'Letak jawatan Duta', tyt: 'Letak jawatan Yang di-Pertua Negeri', senat: 'Letak jawatan Senator', tunggu: 'Kembali ke politik' };
  function kadLetak(p, jenis) {
    try { var j = SL.bolehLetak(p); if (!j || (jenis && jenis !== j)) { return ''; }
      return '<section class="card sl-letak"><h2 class="card__title" style="margin:0 0 4px">🚪 <span>' + NAMA_LETAK[j] + '</span></h2><p class="note">' + (j === 'senat' ? 'Kerusi Senat tamat. Jika anda Senator Menteri, jawatan itu turut tamat.' : 'Anda kembali ke politik sebagai ahli biasa dan boleh bertanding semula.') + '</p>' + (SL.LETAK[j] ? '<div class="kv"><span>Reputasi</span><b class="neg">−' + Math.abs(SL.LETAK[j]) + '</b></div>' : '') + btn('letak', j === 'tunggu' ? 'Kembali ke politik' : 'Letak jawatan', true) + '</section>';
    } catch (e) { return ''; }
  }
  async function letakJawatan() {
    var j = SL.bolehLetak(S.loadPlayer()); if (!j) { return; } var ya = await UI().modal({ tajuk: NAMA_LETAK[j] + '?', isi: '<p>' + (j === 'senat' ? 'Kerusi Senat anda tamat serta-merta.' : 'Anda kembali ke politik sebagai ahli biasa. Jawatan lama tidak dikembalikan.') + '</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Ya, teruskan', nilai: true, kelas: 'btn--danger' }] }); if (!ya) { return; }
    var r = SL.letak(); lapor(r); if (r.ok && UI().gotoTab) { UI().gotoTab('profil'); }
  }
  /** Kad tab Profil: menunggu TYT atau limbo (pilih semula). */
  function kad(p) {
    try {
      var sl = SL.getSL(p); if (p.tamat || (sl.jalur !== 'tyt' && !sl.limbo)) { return ''; }
      var h = '<section class="card sl-kad"><h2 class="card__title" style="margin:0 0 4px">🌅 Selepas Politik</h2>';
      if (sl.jalur === 'tyt') {
        var TY = W.MyPolitikTYT, nm = TY && TY.NEGERI[sl.negeri] ? TY.NEGERI[sl.negeri].nama : sl.negeri;
        h += '<p class="note">Anda sudah bersara daripada politik dan menunggu kekosongan Yang di-Pertua Negeri ' + esc(nm) + ' (Januari ' + sl.kosong + ').</p>';
        h += p.tyt && p.tyt.tawaran ? '<p class="note">Tawaran Istana sudah diterima: jawab di kad Laluan Yang di-Pertua Negeri.</p>' : btn('langkau', '⏩ Langkau ke Januari ' + sl.kosong, true, 'btn--primary');
      } else {
        var pl = SL.pilihan(p);
        h += '<p class="note">Pilih laluan seterusnya.</p>' + isiPilihan(p, pl, true) + '<div class="pbg-3" style="justify-content:flex-start;margin-top:6px">' +
          (pl.tyt.boleh ? btn('pilih:tyt', '🏰 Yang di-Pertua Negeri', true, 'btn--primary') : '') + (pl.duta.boleh ? btn('pilih:duta', '🌏 Duta Malaysia', true, 'btn--primary') : '') + (pl.senat && pl.senat.boleh ? btn('pilih:senat', '🏛️ Senator', true, 'btn--primary') : '') + btn('pilih:penuh', '🏠 Bersara sepenuhnya', true) + '</div>';
      }
      return h + '</section>';
    } catch (e) { return ''; }
  }
  /** Tab 🌏 Kedutaan. */
  function panel(p) {
    try {
      var k = D.keadaan(p); if (!k.aktif) { return '<div class="banner"><strong>Kedutaan</strong>Tab ini terbuka apabila anda menjadi Duta Malaysia atau Pesuruhjaya Tinggi Malaysia.</div>'; }
      var a = k.a, pos = k.pos, C = D.CONFIG, h = '<section class="card sl-kedutaan">';
      h += '<div class="tyt-ban sl-ban"><b>' + pos.bendera + ' ' + esc(k.kehormat || 'Tuan Yang Terutama') + ' ' + esc(k.gelaran || 'Duta Malaysia') + ' ke ' + esc(pos.negara) + '</b><small>' + esc(pos.bandar) + ' · Penggal ' + a.penggal + ' · ' + a.tahunMula + '– · bulan ' + k.bulanKe + ' daripada ' + C.PENGGAL + '</small></div>';
      h += '<div class="jm-meter__t"><span>Elaun bulanan</span><b>' + rm(C.ELAUN) + '</b></div>' + meter('Hubungan Dua Hala', a.hubungan) + meter('Kepercayaan Wisma Putra', a.kepercayaan) + meter('Kebajikan Rakyat Malaysia', a.kebajikan);
      h += '<small class="note">Setiap meter susut 1 sebulan. Tamat penggal: Hubungan dan Kepercayaan ' + C.LANJUT + ' ke atas = penggal kedua ditawarkan (sekali sahaja).</small>';
      if (a.lanjut) { h += '<div class="tyt-ev sl-ev"><b>📜 Tawaran penggal kedua</b><small>Terima untuk berkhidmat tiga tahun lagi, atau tamatkan perkhidmatan.</small><div class="pbg-3" style="justify-content:flex-start;margin-top:6px">' + btn('lanjut:ya', 'Terima penggal kedua', true, 'btn--primary') + btn('lanjut:tidak', 'Tamatkan', true) + '</div></div>'; }
      if (a.krisis) { h += '<div class="tyt-ev sl-ev"><b>⚠️ Krisis konsular</b><small>' + a.krisis.bil + ' rakyat Malaysia ditahan di ' + esc(pos.negara) + '. Rundingan senyap: Hubungan +4, Kebajikan −3. Kenyataan media: Kebajikan +6, Hubungan −6. Dibiarkan hingga bulan depan: Kebajikan −8, Kepercayaan −4.</small><div class="pbg-3" style="justify-content:flex-start;margin-top:6px">' + btn('krisis:senyap', 'Rundingan senyap', true, 'btn--primary') + btn('krisis:media', 'Kenyataan media', true) + '</div></div>'; }
      h += '<h3 style="margin:10px 0 4px">📋 Tugas ' + esc(k.pejabat || 'Kedutaan') + '</h3><p class="note">Isu utama: ' + esc(pos.isu) + '.</p>';
      h += act('🤝 Kunjungan hormat', C.KUNJUNGAN.ap + ' AP · bulanan · Hubungan +' + C.KUNJUNGAN.hubungan, btn('t:kunjungan', 'Kunjungi', k.boleh.kunjungan));
      h += act('📈 Misi perdagangan', C.DAGANG.ap + ' AP, ' + rm(C.DAGANG.myr) + ' · bulanan · Hubungan +' + C.DAGANG.hubungan + ', Kepercayaan +' + C.DAGANG.kepercayaan, btn('t:dagang', 'Anjurkan', k.boleh.dagang));
      h += act('🛂 Bantuan konsular', C.KONSULAR.ap + ' AP · bulanan · Kebajikan +' + C.KONSULAR.kebajikan, btn('t:konsular', 'Bantu', k.boleh.konsular));
      h += act('🎉 Majlis Hari Kebangsaan', C.HARI.ap + ' AP · Ogos sahaja · semua meter +' + C.HARI.semua, btn('t:hari', 'Adakan', k.boleh.hari));
      return h + '</section>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-sl]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-sl');
    if (a === 'langkau') { langkau(); return; }
    if (a === 'letak') { letakJawatan(); return; }
    if (a.indexOf('pilih:') === 0) { jalan(a.slice(6), SL.pilihan(S.loadPlayer())); return; }
    if (a.indexOf('t:') === 0) { lapor(D.tindak(a.slice(2))); return; }
    if (a.indexOf('krisis:') === 0) { lapor(D.krisis(a.slice(7))); return; }
    if (a.indexOf('lanjut:') === 0) { lapor(D.terimaLanjut(a.slice(7) === 'ya')); }
  });
  W.MyPolitikSelepasUI = { bersara: bersara, kad: function (p) { return kad(p) + (SL.bolehLetak(p) ? kadLetak(p) : ''); }, panel: function (p) { return panel(p) + kadLetak(p, 'duta'); }, kadLetak: kadLetak, langkau: langkau };
})(window);
/* js/senat.js */
;/* ==========================================================================
   Nusa Politik — js/senat.js   (v14.21; v16.24: laluan ke Kabinet)
   Senator Dewan Negara untuk semua parti.
     - Perlembagaan: 70 kerusi (26 dipilih DUN, 44 dilantik Agong atas nasihat PM), penggal 3 tahun, maksimum 2 penggal
       (Perkara 45), umur minimum 30 (Perkara 47), tidak boleh ahli kedua-dua Dewan (Perkara 49), RUU ditolak hanya
       ditangguh: RUU Wang 1 bulan, RUU lain 1 tahun (Perkara 68). Pembubaran Parlimen tidak menamatkan penggal Senator.
     - Amalan: Senator yang mahu bertanding PRU meletak jawatan Senator dahulu (sebelum penamaan calon).
     - Syarat: umur 30+, bukan Ahli Parlimen, Ketua Bahagian / jawatan Pusat / Ketua Sayap, Integriti 50+, belum 2 penggal.
     - Laluan PM: parti dalam kerajaan persekutuan; kekosongan Januari dan Julai; lobi Presiden 3 AP, RM 5,000.
     - Laluan DUN: parti membentuk kerajaan negeri; kekosongan Januari (sebahagian tahun); mohon 2 AP, RM 3,000.
     - Tugas: semak RUU dari Dewan Rakyat (bulan 4, 8, 11; Bajet bulan 11 = RUU Wang), Bahas, Soalan, Jawatankuasa.
     - Meter: Pengaruh Senat, Hubungan Kerajaan, Kehadiran. Elaun RM 2,500 sebulan. Penggal kedua jika Hubungan 60+.
     - Senator MIC Sabah (js/sabah-bn.js) diserap: mod Dewan Negara tanpa elaun berganda.
   ANDAIAN: semua angka ialah angka permainan.
   State: p.senat = { aktif:{sumber,negeri,penggal,mula,tamat,tahunMula,pengaruh,hubungan,kehadiran,bahas,soalan,jk,ruu:[],lanjut}|null, sejarah:[], lobi, dun }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSenat = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return o === undefined || o === null ? o : JSON.parse(JSON.stringify(o)); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }
  function benih(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 1000) / 1000; }

  var CONFIG = {
    KERUSI: 70, DUN: 26, LANTIK: 44, KERAJAAN: 41, UMUR: 30, INTEGRITI: 50, PANGKAT: 7, PENGGAL: 36, MAKS_PENGGAL: 2, ELAUN: 11000, LANJUT: 60,
    LOBI_PM: { ap: 3, myr: 5000, bulan: [1, 7] }, LOBI_DUN: { ap: 2, myr: 3000, bulan: 1, kekosongan: 0.35, bonus: 0.10 },
    SIDANG: [4, 8, 11], BAJET: 11,
    UNDI: { sokong: { hubungan: 3 }, sokongWang: { hubungan: 2 }, pinda: { pengaruh: 4, ip: 5, hubungan: -2, kembali: 0.4 }, tolak: { hubungan: -8, pengaruh: 2 }, tolakWang: { hubungan: -10, pengaruh: 1 }, tangguh: { pengaruh: 70, peluang: 0.3 } },
    TUGAS: { bahas: { ap: 2, ip: 8, pengaruh: 3 }, soalan: { ap: 1, reputasi: 1, hubungan: -1 }, jk: { ap: 1, pengaruh: 2, kehadiran: 5 } },
    PONTENG: -10, SUSUT_HADIR: -2, MULA: { pengaruh: 40, hubungan: 60, kehadiran: 90 },
    /* v14.22 Fasa 2 */
    MAJORITI: 36, KEKOSONGAN: 4, BULAN_KOSONG: [1, 7], TANGGUH_RUU: 0.30,
    /* v16.24: tawaran selepas PRU (jawatan tinggi / pengalaman lama), rombakan Julai, lobi tahunan ikut prestasi Senat */
    TAWARAN: { pangkat: 10, peluang: { 10: 0.5, 11: 0.8, 12: 1 }, sayap: 0.5, pilihan: 3, lama: { tahun: 15, reputasi: 55, asas: 0.25, setahun: 0.01, maks: 0.40 } },
    ROMBAK: { bulan: 7, khidmat: 6, hubungan: 70, pengaruh: 55, asas: 0.08, setHub: 0.005, setPeng: 0.003, kanan: 0.08, maks: 0.30, tolak: -5 },
    LOBI_SENAT: { had: 0.10, pengaruh: 40, hubungan: 60, set: 0.002 }, KUOTA: { parti: 2, rakan: 3, ngo: 1 },
    MENTERI: { jawab: { ap: 1, kpi: 3, pengaruh: 2 }, bentang: { ap: 2, kpi: 4, kpiTangguh: -2, pengaruh: 2 } },
    /* v14.23 Fasa 3: Yang di-Pertua (Perkara 56), Selepas Politik */
    YDP: { pengaruh: 70, ap: 3, asas: 0.15, elaun: 5000 }, TYDP: { pengaruh: 60, ap: 2, asas: 0.35, elaun: 3500 }, KOSONG_YDP: 0.10, USUL: 0.25,
    TUGAS_YDP: { pengerusi: { ap: 2, ip: 10, kewibawaan: 3 }, lawatan: { ap: 3, myr: 3000, reputasi: 2 }, ganti: { ap: 1, ip: 5 } },
    USUL_PILIH: { benar: { hubungan: -4, kewibawaan: 4 }, tolak: { hubungan: 3, kewibawaan: -3 }, abai: { kewibawaan: -3 } }, SELEPAS: { peluang: 0.7, umur: 45 }
  };

  function getSN(p) { var s = p && p.senat && typeof p.senat === 'object' ? salin(p.senat) : {}; s.aktif = s.aktif || null; s.sejarah = Array.isArray(s.sejarah) ? s.sejarah : []; if (!isFinite(Number(s.kerajaan))) { s.kerajaan = CONFIG.KERAJAAN; } return s; }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : (p.kabinet || {}); }
  /** v14.22: komposisi Dewan Negara (kerusi kerajaan daripada 70). */
  function komposisi(p) { var k = getSN(p).kerajaan; return { kerajaan: k, lain: CONFIG.KERUSI - k, majoriti: CONFIG.MAJORITI, ada: k >= CONFIG.MAJORITI }; }
  function tambahKerajaan(p, n) { var s = getSN(p); s.kerajaan = clamp(s.kerajaan + (Number(n) || 0), 0, CONFIG.KERUSI); return s; }
  /** RUU kerajaan yang lulus di Dewan Rakyat ditangguh Dewan Negara jika kerajaan tiada majoriti Senat (js/dewan.js). */
  function tangguhRUU(p, r) { return !komposisi(p).ada && (r || Math.random)() < CONFIG.TANGGUH_RUU * (modul('MyPolitikSpeakerDewan', 'speaker-dewan.js') ? modul('MyPolitikSpeakerDewan', 'speaker-dewan.js').faktorTangguh(p) : 1); }   // v17.34: Menteri membentang sendiri
  function menteriSenat(p) { var k = kab(p); return !!(k && k.hasGovernmentRole && k.senatorMenteri && aktif(p)); }
  /** Senator-Menteri: jawatan kerajaan tamat bersama kerusi Senat. Pulang peristiwa atau null. */
  function lucutMenteri(p, sebab) { var k = kab(p), K = KB(); if (k && k.hasGovernmentRole && k.senatorMenteri && !adaMP(p) && K && K.lucutJawatan) { return K.lucutJawatan(sebab); } return null; }
  function sbnAktif(p) { var B = modul('MyPolitikSabahBN', 'sabah-bn.js'); return !!(B && B.senatorAktif && B.adalah && B.adalah(p) && B.senatorAktif(p)); }
  function aktif(p) { if (!p || p.tamat) { return false; } var a = p.senat && p.senat.aktif; return a ? (a.sumber === 'sbn' ? sbnAktif(p) : true) : sbnAktif(p); }
  function umur(p) { var H = modul('MyPolitikHayat', 'hayat.js'); return H && H.umurSemasa ? H.umurSemasa(p) : 0; }
  function adaMP(p) { var P = PR(); return !!(P && P.semuaStatus && P.semuaStatus(p).some(function (s) { return s.jenis === 'MP'; })); }
  function pangkat(p) { var j = J(); return j && j.pangkatTertinggi ? Number(j.pangkatTertinggi(p)) || 0 : 0; }
  function ketuaSayap(p) { var j = J(); return !!(j && j.getJawatan && j.getJawatan(p).some(function (x) { return /^sayap_(bahagian|pusat)_/.test(x.kod || ''); })); }
  function integriti(p) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { return I && I.getIntegriti ? Number(I.getIntegriti(p).skor) : 70; } catch (e) { return 70; } }
  function luar(p) { var SL = modul('MyPolitikSelepas', 'selepas.js'); return !!(SL && SL.luarPolitik && SL.luarPolitik(p)); }
  /** Parti dalam kerajaan persekutuan (null = tidak dapat ditentukan, dianggap ya bagi Sarawak / GPS). */
  function kerajaanPusat(p) {
    var P = PR(); if (!P) { return false; }
    var st = P.semuaStatus ? P.semuaStatus(p).filter(function (s) { return s.jenis === 'MP'; })[0] : null; if (st && st.kerajaan !== undefined) { return !!st.kerajaan; }
    var k = P.kerajaanSemasa ? P.kerajaanSemasa(p, 'MP') : null; return k === null ? true : !!k;
  }
  function kerajaanNegeri(p) {
    var P = PR(); if (!P) { return false; }
    var st = P.semuaStatus ? P.semuaStatus(p).filter(function (s) { return s.jenis === 'ADUN'; })[0] : null; if (st && st.kerajaan !== undefined) { return !!st.kerajaan; }
    var k = P.kerajaanSemasa ? P.kerajaanSemasa(p, 'ADUN') : null; return !!k;
  }
  function penggalDigunakan(s) { return s.sejarah.reduce(function (n, x) { return n + (Number(x.penggal) || 1); }, 0); }

  /** Senarai syarat asas: [{ok, teks}] */
  function syarat(p) {
    var s = getSN(p), pk = pangkat(p);
    return [
      { ok: umur(p) >= CONFIG.UMUR, teks: 'Umur ' + CONFIG.UMUR + ' tahun ke atas' },
      { ok: !adaMP(p), teks: 'Bukan Ahli Parlimen (Perkara 49)' },
      { ok: pk >= CONFIG.PANGKAT || ketuaSayap(p), teks: 'Ketua Bahagian atau jawatan Pusat / Ketua Sayap' },
      { ok: integriti(p) >= CONFIG.INTEGRITI, teks: 'Integriti ' + CONFIG.INTEGRITI + '+' },
      { ok: penggalDigunakan(s) < CONFIG.MAKS_PENGGAL, teks: 'Belum ' + CONFIG.MAKS_PENGGAL + ' penggal (Perkara 45)' }
    ];
  }
  function peluang(p, bonus) {
    var pk = pangkat(p), rep = Number(p.reputasi) || 50;
    return clamp(0.15 + Math.max(0, pk - CONFIG.PANGKAT) * 0.07 + (rep - 50) / 150 + (integriti(p) - 50) / 300 + (bonus || 0), 0.05, 0.75);
  }
  function kosongDUN(p) { return parseInt(p.bulan, 10) === CONFIG.LOBI_DUN.bulan && benih(p.tahun + '|' + (p.negeri || '')) < CONFIG.LOBI_DUN.kekosongan; }
  function bulanSeterusnya(p, senarai) { var b = parseInt(p.bulan, 10) || 1, t = parseInt(p.tahun, 10) || 0; for (var i = 1; i <= 12; i++) { var x = ((b - 1 + i) % 12) + 1, ty = t + Math.floor((b - 1 + i) / 12); if (senarai.indexOf(x) >= 0) { return { bulan: x, tahun: ty }; } } return null; }
  var NAMA_BULAN = ['', 'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];

  /** Keadaan laluan lantikan: { syarat, asas, pm:{boleh,sebab,peluang}, dun:{boleh,sebab,peluang} } */
  function laluan(p) {
    var s = getSN(p), sy = syarat(p), asas = sy.every(function (x) { return x.ok; }) && !aktif(p) && !luar(p) && !p.tamat, kini = idx(p), out = { syarat: sy, asas: asas, aktif: aktif(p) };
    function semak(jenis) {
      var C = jenis === 'pm' ? CONFIG.LOBI_PM : CONFIG.LOBI_DUN, kos = S().kosSebenar ? S().kosSebenar(p, C.myr) : C.myr;
      if (!asas) { return { boleh: false, sebab: aktif(p) ? 'Anda sudah Senator.' : luar(p) ? 'Anda di luar politik kepartian.' : 'Syarat asas belum dipenuhi.' }; }
      if (jenis === 'pm' && !kerajaanPusat(p)) { return { boleh: false, sebab: 'Parti anda tidak berada dalam kerajaan persekutuan.' }; }
      if (jenis === 'dun' && !kerajaanNegeri(p)) { return { boleh: false, sebab: 'Parti anda tidak membentuk kerajaan negeri ' + (p.negeri || '') + '.' }; }
      if (jenis === 'pm' && C.bulan.indexOf(parseInt(p.bulan, 10)) < 0) { var n = bulanSeterusnya(p, C.bulan); return { boleh: false, sebab: 'Kekosongan seterusnya: ' + n.bulan + '/' + n.tahun + '.' }; }
      if (jenis === 'dun' && !kosongDUN(p)) { return { boleh: false, sebab: 'Tiada kekosongan Senator negeri ' + (p.negeri || '') + ' sekarang (semakan setiap Januari).' }; }
      if ((jenis === 'pm' ? s.lobi : s.dun) === kini) { return { boleh: false, sebab: 'Sudah dicuba bulan ini.' }; }
      if ((Number(p.ap) || 0) < C.ap) { return { boleh: false, sebab: 'AP tidak mencukupi.' }; }
      if ((Number(p.myr) || 0) < kos) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
      return { boleh: true, kos: kos, peluang: Math.round(peluang(p, jenis === 'dun' ? C.bonus : 0) * 100) };
    }
    out.pm = semak('pm'); out.dun = semak('dun');
    if (!out.pm.peluang) { out.pm.peluang = Math.round(peluang(p) * 100); }
    if (!out.dun.peluang) { out.dun.peluang = Math.round(peluang(p, CONFIG.LOBI_DUN.bonus) * 100); }
    return out;
  }
  function baharu(p, sumber) {
    var M = CONFIG.MULA;
    return { sumber: sumber, negeri: sumber === 'dun' ? (p.negeri || '') : '', penggal: 1, mula: idx(p), tamat: idx(p) + CONFIG.PENGGAL, tahunMula: p.tahun,
      pengaruh: M.pengaruh, hubungan: M.hubungan, kehadiran: M.kehadiran, bahas: 0, soalan: 0, jk: 0, ruu: [], lanjut: false };
  }
  function label(a) { return a.sumber === 'dun' ? 'Dipilih DUN ' + a.negeri : a.sumber === 'sbn' ? 'Mewakili MIC Sabah' : a.sumber === 'selepas' ? 'Khidmat negarawan (lantikan PM)' : 'Dilantik atas nasihat PM'; }
  /** Lobi lantikan: jenis = 'pm' | 'dun'. */
  function mohon(jenis, o) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var l = laluan(p), x = l[jenis]; if (!x) { return { ok: false, ralat: 'Laluan tidak sah.' }; }
    if (!x.boleh) { return { ok: false, ralat: x.sebab }; }
    var C = jenis === 'pm' ? CONFIG.LOBI_PM : CONFIG.LOBI_DUN, s = getSN(p), berjaya = rng(o)() * 100 < x.peluang;
    if (jenis === 'pm') { s.lobi = idx(p); } else { s.dun = idx(p); }
    if (berjaya) { s.aktif = baharu(p, jenis); }
    var nama = berjaya ? 'Dilantik Senator Dewan Negara' : 'Lobi Senator tidak berjaya';
    var h = Sv.applyEffects({ ap: -C.ap, myr: -x.kos }, { kiraTindakan: true, patch: { senat: s }, log: { tindakan: berjaya ? 'senat_lantik' : 'senat_lobi', nama: nama, peringkat: 'ahli' } });
    if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    return { ok: true, berjaya: berjaya, mesej: berjaya ? 'Anda mengangkat sumpah sebagai Senator Dewan Negara (' + label(s.aktif) + '). Penggal 3 tahun, elaun RM ' + CONFIG.ELAUN.toLocaleString('en') + ' sebulan. Tab Dewan dibuka.'
      : (jenis === 'pm' ? 'Presiden parti tidak mencadangkan nama anda kali ini.' : 'DUN memilih calon lain sebagai Senator negeri.') + ' Cuba lagi pada kekosongan seterusnya.' };
  }

  function laras(a, x) { ['pengaruh', 'hubungan', 'kehadiran', 'kewibawaan'].forEach(function (k) { if (x[k]) { a[k] = clamp((Number(a[k]) || 0) + x[k], 0, 100); } }); }
  function tanda(n) { return (n > 0 ? '+' : '') + n; }
  var LBL = { pengaruh: 'Pengaruh Senat', hubungan: 'Hubungan Kerajaan', kehadiran: 'Kehadiran', kewibawaan: 'Kewibawaan Kerusi', ip: 'IP', reputasi: 'Reputasi' };
  function ringkas(x) { return Object.keys(LBL).filter(function (k) { return x[k]; }).map(function (k) { return LBL[k] + ' ' + tanda(x[k]); }).join(', '); }
  /** Rekod aktif (Senator MIC Sabah dicipta secara malas). */
  function aktifRekod(p, s) {
    if (s.aktif) { return s.aktif; }
    if (sbnAktif(p)) { var B = modul('MyPolitikSabahBN', 'sabah-bn.js'), sn = B.ringkasan ? B.ringkasan(p).senator : null; s.aktif = baharu(p, 'sbn'); if (sn && sn.sehingga) { s.aktif.mula = sn.mula || idx(p); s.aktif.tamat = sn.sehingga; } return s.aktif; }
    return null;
  }
  function mesti() { var p = S().loadPlayer(); if (!aktif(p)) { return { ralat: 'Hanya Senator.' }; } var s = getSN(p); aktifRekod(p, s); return { p: p, s: s, a: s.aktif }; }

  /** Undi RUU: pilihan = sokong | pinda | tolak */
  function undi(id, pilihan, o) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.a, r = a.ruu.filter(function (x) { return x.id === id; })[0]; if (a.jawatan === 'ydp') { return { ok: false, ralat: 'Yang di-Pertua mempengerusikan sidang dan tidak mengundi.' }; } if (!r) { return { ok: false, ralat: 'RUU tidak dijumpai.' }; }
    if (r.wang && pilihan === 'pinda') { return { ok: false, ralat: 'RUU Wang tidak boleh dipinda oleh Dewan Negara.' }; }
    var U = CONFIG.UNDI, x = pilihan === 'sokong' ? (r.wang ? U.sokongWang : U.sokong) : pilihan === 'pinda' ? U.pinda : pilihan === 'tolak' ? (r.wang ? U.tolakWang : U.tolak) : null;
    if (!x) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    x = Object.assign({}, x); var kes = {}, tambahan = '';
    if (x.ip) { kes.ip = x.ip; }
    if (pilihan === 'tolak') { var pop = !!(r.popular); kes.reputasi = pop ? -2 : 1; x.reputasi = kes.reputasi; if (a.pengaruh >= U.tangguh.pengaruh && rng(o)() < U.tangguh.peluang) { tambahan = ' Dewan Negara menolak RUU ini: ia ditangguh ' + (r.wang ? '1 bulan' : '1 tahun') + ' (Perkara 68).'; } else { tambahan = ' Majoriti Senator tetap meluluskan RUU ini.'; } }
    if (pilihan === 'pinda') { tambahan = rng(o)() < U.pinda.kembali ? ' Pindaan diterima: RUU dikembalikan ke Dewan Rakyat.' : ' Pindaan ditolak; RUU diluluskan tanpa pindaan.'; }
    laras(a, x); a.ruu = a.ruu.filter(function (y) { return y.id !== id; });
    var nm = pilihan === 'sokong' ? 'menyokong' : pilihan === 'pinda' ? 'mencadangkan pindaan kepada' : 'menolak';
    var h = S().applyEffects(kes, { kiraTindakan: true, patch: { senat: c.s }, log: { tindakan: 'senat_undi', nama: 'Dewan Negara: ' + nm + ' ' + r.tajuk, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Anda ' + nm + ' ' + r.tajuk + '.' + tambahan + ' ' + ringkas(x) + '.' } : { ok: false, ralat: h.ralat };
  }
  /** Tugas bulanan: bahas | soalan | jk */
  function tugas(jenis) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var T = CONFIG.TUGAS[jenis], a = c.a, p = c.p, kini = idx(p); if (!T) { return { ok: false, ralat: 'Tugas tidak sah.' }; } if (a.jawatan === 'ydp') { return { ok: false, ralat: 'Yang di-Pertua tidak berbahas; gunakan tugas pengerusi.' }; }
    if (a[jenis] === kini) { return { ok: false, ralat: 'Sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < T.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    a[jenis] = kini; var x = {}, kes = { ap: -T.ap };
    ['pengaruh', 'hubungan', 'kehadiran'].forEach(function (k) { if (T[k]) { x[k] = T[k]; } }); laras(a, x);
    if (T.ip) { kes.ip = T.ip; x.ip = T.ip; } if (T.reputasi) { kes.reputasi = T.reputasi; x.reputasi = T.reputasi; }
    var NM = { bahas: 'Anda membahaskan RUU di Dewan Negara.', soalan: 'Anda mengemukakan soalan kepada Menteri. Liputan media meningkat.', jk: 'Anda menghadiri mesyuarat Jawatankuasa Pilihan Khas.' };
    var h = S().applyEffects(kes, { kiraTindakan: true, patch: { senat: c.s }, log: { tindakan: 'senat_' + jenis, nama: NM[jenis], peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: NM[jenis] + ' ' + ringkas(x) + '.' } : { ok: false, ralat: h.ralat };
  }
  /** Tamat perkhidmatan: sebab = 'penggal' | 'bertanding' | 'tolak' | 'mp' */
  function tamatkan(p, s, sebab) {
    var a = s.aktif; if (!a) { return null; }
    s.sejarah = s.sejarah.concat([{ sumber: a.sumber, negeri: a.negeri, dari: a.tahunMula, hingga: p.tahun, penggal: a.penggal, sebab: sebab }]); s.aktif = null; if (s.tawaran && s.tawaran.jenis === 'rombak') { s.tawaran = null; }
    return s;
  }
  /** Letak jawatan Senator untuk bertanding PRU (dipanggil oleh js/pru.js / pru-ui.js). */
  function letakUntukBertanding() {
    var Sv = S(), p = Sv.loadPlayer(); if (!p || !(p.senat && p.senat.aktif)) { return { ok: false, ralat: 'Anda bukan Senator.' }; }
    var s = tamatkan(p, getSN(p), 'bertanding');
    var h = Sv.applyEffects({}, { kiraTindakan: false, patch: { senat: s }, log: { tindakan: 'senat_letak', nama: 'Letak jawatan Senator untuk bertanding PRU', peringkat: 'ahli' } });
    lucutMenteri(Sv.loadPlayer(), 'Anda meletak jawatan Senator.');   // v14.22
    return h.ok ? { ok: true, mesej: 'Anda meletak jawatan Senator untuk bertanding dalam pilihan raya (Perkara 49).' } : { ok: false, ralat: h.ralat };
  }
  function terimaLanjut(ya) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.a; if (!a.lanjut) { return { ok: false, ralat: 'Tiada tawaran penggal kedua.' }; }
    if (!ya) { tamatkan(c.p, c.s, 'tolak'); var h0 = S().applyEffects({}, { kiraTindakan: false, patch: { senat: c.s }, log: { tindakan: 'senat_tamat', nama: 'Tamat penggal Senator', peringkat: 'ahli' } }); lucutMenteri(S().loadPlayer(), 'Penggal Senator anda tamat.'); if (a.sumber === 'selepas') { var ax = akhirSelepas(); if (ax) { return ax; } } return h0.ok ? { ok: true, mesej: 'Penggal anda sebagai Senator tamat.' } : { ok: false, ralat: h0.ralat }; }
    a.penggal = 2; a.mula = idx(c.p); a.tamat = idx(c.p) + CONFIG.PENGGAL; a.lanjut = false;
    var h = S().applyEffects({}, { kiraTindakan: false, patch: { senat: c.s }, log: { tindakan: 'senat_lanjut', nama: 'Penggal kedua Senator', peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Anda dilantik semula sebagai Senator bagi penggal kedua (penggal terakhir).' } : { ok: false, ralat: h.ralat };
  }
  function ruuBaharu(p, r, a) {
    var D = modul('MyPolitikDewan', 'dewan.js'), sen = D && D.RUU ? D.RUU : [], out = [], b = parseInt(p.bulan, 10);
    if (b === CONFIG.BAJET) { out.push({ id: 'bajet' + p.tahun, tajuk: 'Bajet ' + (p.tahun + 1), wang: true, bulan: idx(p), undi: 0 }); }
    var calon = sen.filter(function (x) { return !a.ruu.some(function (y) { return y.id === x.id + p.tahun; }); });
    var n = b === CONFIG.BAJET ? 1 : 2;
    for (var i = 0; i < n && calon.length; i++) {
      var k = Math.floor(r() * calon.length), x = calon.splice(k, 1)[0], ya = 112 + Math.floor(x.asas * 60) - 30 + Math.floor(r() * 20);
      out.push({ id: x.id + p.tahun, tajuk: x.tajuk, kategori: x.kategori, wang: false, popular: !!(x.ekstra && (x.ekstra.reputasi || x.ekstra.akarUmbi)), bulan: idx(p), undi: clamp(ya, 112, 190) });
    }
    return out;
  }
  /** Bulanan (calendar.js). */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [], r = rng(o);
    if (p && !p.tamat && p.senat && p.senat.aktif && p.senat.aktif.sumber === 'sbn' && !sbnAktif(p)) { Sv.applyEffects({}, { kiraTindakan: false, patch: { senat: tamatkan(p, getSN(p), 'penggal') } }); var lcB = lucutMenteri(Sv.loadPlayer(), 'Penggal Senator anda tamat.'); if (lcB) { ev.push(lcB); } return { peristiwa: ev }; }   // penggal MIC Sabah tamat (mesej oleh sabah-bn.js)
    if (p && !p.tamat) { ev = ev.concat(prosesGlobal(p, r)); p = Sv.loadPlayer(); }   // v14.22: komposisi, kuota PM, tawaran Senator-Menteri
    if (!p || p.tamat || !aktif(p)) { return { peristiwa: ev }; }
    var s = getSN(p), a = aktifRekod(p, s), kini = idx(p), kes = {};
    if (adaMP(p) && a.sumber !== 'sbn') { tamatkan(p, s, 'mp'); var kbM = kab(p), pM = { senat: s }; if (kbM && kbM.senatorMenteri) { kbM = salin(kbM); kbM.senatorMenteri = false; pM.kabinet = kbM; } Sv.applyEffects({}, { kiraTindakan: false, patch: pM }); ev.push({ jenis: 'senat', mesej: 'Anda kini Ahli Parlimen. Kerusi Senator anda dikosongkan (Perkara 49).' }); return { peristiwa: ev }; }
    if (kini >= a.tamat) {
      if (a.sumber !== 'sbn' && a.penggal === 1 && !a.lanjut && a.hubungan >= CONFIG.LANJUT && penggalDigunakan(s) + 1 < CONFIG.MAKS_PENGGAL) { a.lanjut = true; a.tamat = kini + 1; Sv.applyEffects({}, { kiraTindakan: false, patch: { senat: s } }); ev.push({ jenis: 'senat', mesej: 'Penggal pertama anda sebagai Senator tamat. Anda ditawarkan penggal kedua: jawab di tab Dewan.' }); return { peristiwa: ev }; }
      tamatkan(p, s, 'penggal'); Sv.applyEffects({}, { kiraTindakan: false, patch: { senat: s }, log: { tindakan: 'senat_tamat', nama: 'Tamat penggal Senator', peringkat: 'ahli' } }); var lcM = lucutMenteri(Sv.loadPlayer(), 'Penggal Senator anda tamat.'); if (lcM) { ev.push(lcM); } if (a.sumber === 'selepas') { var axP = akhirSelepas(); if (axP) { ev.push({ jenis: 'senat', mesej: axP.mesej }); return { peristiwa: ev }; } } ev.push({ jenis: 'senat', mesej: a.lanjut ? 'Anda tidak menjawab tawaran penggal kedua. Penggal Senator anda tamat.' : 'Penggal anda sebagai Senator tamat.' }); return { peristiwa: ev };
    }
    ev = ev.concat(prosesYDP(p, s, a, r));   // v14.23: pemilihan Yang di-Pertua, usul tergempar
    if (a.jawatan === 'ydp') { a.ruu = []; }   // Yang di-Pertua tidak mengundi
    var ponteng = a.ruu.filter(function (x) { return x.bulan < kini; });
    if (ponteng.length) { laras(a, { kehadiran: CONFIG.PONTENG * ponteng.length }); a.ruu = a.ruu.filter(function (x) { return x.bulan >= kini; }); ev.push({ jenis: 'senat', mesej: 'Anda tidak mengundi ' + ponteng.length + ' RUU di Dewan Negara. Kehadiran ' + (CONFIG.PONTENG * ponteng.length) + '.' }); }
    var aktifBulanLalu = a.bahas === kini - 1 || a.soalan === kini - 1 || a.jk === kini - 1 || a.y_pengerusi === kini - 1;
    if (!aktifBulanLalu) { laras(a, { kehadiran: CONFIG.SUSUT_HADIR }); }
    if (CONFIG.SIDANG.indexOf(parseInt(p.bulan, 10)) >= 0 && a.jawatan !== 'ydp') {
      var baru = ruuBaharu(p, r, a); a.ruu = a.ruu.concat(baru);
      if (baru.length) { ev.push({ jenis: 'senat', mesej: '📜 Sidang Dewan Negara: ' + baru.length + ' RUU dari Dewan Rakyat menunggu undian anda (tab Dewan).' }); }
    }
    var rb = parseInt(p.bulan, 10) === CONFIG.ROMBAK.bulan && !s.tawaran && a.rombak !== p.tahun ? semakRombak(p) : null;   // v16.24: rombakan Kabinet setiap Julai
    if (rb && rb.boleh) {
      a.rombak = p.tahun;
      if (r() * 100 < rb.peluang) { var tp = tahapTawaran(p); s.tawaran = { jenis: 'rombak', tahap: tp, i: kini, pengirim: 'pm', pilihan: pilihPortfolio(p, tp, r) }; ev.push({ jenis: 'senat', mesej: '📜 Rombakan Kabinet: Perdana Menteri menawarkan jawatan ' + (tp === 'MENTERI_PENUH' ? 'Menteri' : 'Timbalan Menteri') + ' kepada anda sebagai Senator. Jawab di tab Dewan atau Tindakan.' }); }
      else { ev.push({ jenis: 'senat', mesej: 'Rombakan Kabinet: nama anda ditimbang (peluang ' + rb.peluang + '%), tetapi tidak dipilih kali ini.' }); }
    }
    var el = a.jawatan === 'ydp' ? CONFIG.YDP.elaun : a.jawatan === 'tydp' ? CONFIG.TYDP.elaun : CONFIG.ELAUN;
    var GJs = modul('MyPolitikGaji', 'gaji.js'); if (!a.jawatan && GJs) { el = GJs.senator(p).bersih; }   // v16.42: gaji sebenar, bersih selepas potongan
    if (a.sumber !== 'sbn' || a.jawatan) { kes.myr = el; }
    Sv.applyEffects(kes, { kiraTindakan: false, pindahan: true, patch: { senat: s }, log: kes.myr ? { tindakan: 'elaun_senator', nama: 'Elaun Senator: +RM ' + el, peringkat: 'bulan' } : undefined });
    return { peristiwa: ev };
  }
  /* ---------- v14.22 Fasa 2 ---------- */
  function adalahPM(p) { return kab(p).roleLevel === 'PERDANA_MENTERI'; }
  /* ---------- v16.24: laluan Senator ke Kabinet ---------- */
  function pangkatUtama(p) { var j = J(); return j && j.pangkatTertinggi ? Number(j.pangkatTertinggi(p, 'utama')) || 0 : 0; }
  function ketuaSayapPusat(p) { var j = J(); return j && j.getJawatan ? j.getJawatan(p).filter(function (x) { return /^sayap_pusat_/.test(x.kod || ''); })[0] || null : null; }
  function jawatanKanan(p) { return pangkatUtama(p) >= CONFIG.TAWARAN.pangkat || !!ketuaSayapPusat(p); }
  function namaJawatanKanan(p) { var j = J(), t = j && j.getJawatan ? j.getJawatan(p).filter(function (x) { return (Number(x.pangkat) || 0) >= CONFIG.TAWARAN.pangkat && x.kumpulan !== 'sayap'; }).sort(function (a, b) { return b.pangkat - a.pangkat; })[0] : null, sy = ketuaSayapPusat(p); return t ? t.jawatan : sy ? sy.jawatan : ''; }
  /** Tahap tawaran (rombakan dan selepas PRU): Timbalan Presiden ke atas = Menteri; yang lain = Timbalan Menteri. */
  function tahapTawaran(p) { return pangkatUtama(p) >= 11 ? 'MENTERI_PENUH' : 'TIMBALAN_MENTERI'; }
  function tahunAhli(p) { var k = p && p.keahlian, t = k && parseInt(k.sejakTahun, 10); return t ? Math.max(0, Math.floor((idx(p) - (t * 12 + (parseInt(k.sejakBulan, 10) || 1))) / 12)) : 0; }
  /** Rekod memimpin: pernah wakil rakyat, atau Ketua Bahagian ke atas. Pulang label atau ''. */
  function rekodPimpin(p) {
    var P = PR(), pr = P && P.getPRU ? P.getPRU(p) : {}, st = P && P.semuaStatus ? P.semuaStatus(p) : [], sj = pr.sejarah || [];
    if (st.some(function (x) { return x.jenis === 'ADUN'; })) { return 'ADUN'; }
    if (sj.some(function (x) { return x && /^(MP|PARLIMEN)$/.test(x.jenis) && x.hasil === 'menang'; })) { return 'Bekas Ahli Parlimen'; }
    if (sj.some(function (x) { return x && /^(ADUN|DUN)$/.test(x.jenis) && x.hasil === 'menang'; })) { return 'Bekas ADUN'; }
    if (pangkatUtama(p) >= CONFIG.PANGKAT) { return 'Ketua Bahagian ke atas'; }
    return (Number(p.jawatanTertinggi && p.jawatanTertinggi.pangkat) || 0) >= CONFIG.PANGKAT ? 'Bekas Ketua Bahagian ke atas' : '';
  }
  /** Tawaran selepas PRU: syarat asas + (jawatan tinggi ATAU pengalaman lama). peluang dalam %. */
  function semakTawaran(p) {
    var T = CONFIG.TAWARAN, L = T.lama, s = getSN(p), th = tahunAhli(p), rep = Math.round(Number(p.reputasi) || 0), rk = rekodPimpin(p), pk = pangkatUtama(p), ig = Math.round(integriti(p));
    var asas = [{ ok: kerajaanPusat(p), teks: 'Parti dalam kerajaan persekutuan' }, { ok: !adaMP(p), teks: 'Bukan Ahli Parlimen' }, { ok: umur(p) >= CONFIG.UMUR, teks: 'Umur ' + CONFIG.UMUR + ' tahun ke atas' }, { ok: ig >= CONFIG.INTEGRITI, teks: 'Integriti ' + CONFIG.INTEGRITI + ' ke atas', nilai: String(ig) }];
    if (penggalDigunakan(s) >= CONFIG.MAKS_PENGGAL) { asas.push({ ok: false, teks: 'Belum ' + CONFIG.MAKS_PENGGAL + ' penggal Senator' }); }
    if (kab(p).hasGovernmentRole) { asas.push({ ok: false, teks: 'Tidak memegang jawatan kerajaan' }); }
    var syaratLama = [{ ok: th >= L.tahun, teks: 'Tahun dalam parti', nilai: th + ' / ' + L.tahun }, { ok: rep >= L.reputasi, teks: 'Reputasi', nilai: rep + ' / ' + L.reputasi }, { ok: !!rk, teks: 'Pernah jadi wakil rakyat atau Ketua Bahagian', nilai: '' }];
    var okJ = jawatanKanan(p), okL = syaratLama.every(function (x) { return x.ok; });
    var pj = !okJ ? 0 : pk >= T.pangkat ? T.peluang[Math.min(12, Math.floor(pk))] : T.sayap, pl = okL ? Math.min(L.maks, L.asas + (th - L.tahun) * L.setahun) : 0;
    var okA = asas.every(function (x) { return x.ok; }) && !aktif(p) && !luar(p) && !p.tamat;
    return { asas: asas, okAsas: okA, jawatan: { ok: okJ, nama: namaJawatanKanan(p), peluang: Math.round(pj * 100) }, lama: { ok: okL, syarat: syaratLama, tahun: th, reputasi: rep, rekod: rk, peluang: Math.round(pl * 100) },
      punca: pj >= pl && okJ ? 'jawatan' : okL ? 'lama' : null, peluang: okA ? Math.round(Math.max(pj, pl) * 100) : 0, tahap: tahapTawaran(p) };
  }
  /** Rombakan Kabinet setiap Julai bagi Senator. */
  function semakRombak(p) {
    var R = CONFIG.ROMBAK, a = getSN(p).aktif || {}, k = kab(p), kini = idx(p), kh = a.mula ? Math.max(0, kini - a.mula + (a.penggal === 2 ? CONFIG.PENGGAL : 0)) : 0, hb = Number(a.hubungan) || 0, pg = Number(a.pengaruh) || 0;
    var sy = [{ ok: kerajaanPusat(p), teks: 'Parti dalam kerajaan persekutuan', nilai: '' }, { ok: kh >= R.khidmat, teks: 'Berkhidmat ' + R.khidmat + ' bulan', nilai: kh + ' bulan' }, { ok: hb >= R.hubungan, teks: 'Hubungan Kerajaan ' + R.hubungan + '+', nilai: String(hb) }, { ok: pg >= R.pengaruh, teks: 'Pengaruh Senat ' + R.pengaruh + '+', nilai: String(pg) }];
    var sebab = !aktif(p) ? 'Hanya Senator.' : a.jawatan === 'ydp' ? 'Yang di-Pertua berkecuali dan tidak memegang jawatan kerajaan.' : k.hasGovernmentRole ? 'Anda sudah memegang jawatan kerajaan.' : luar(p) ? 'Anda di luar politik kepartian.' : '';
    var LT = modul('MyPolitikLetak', 'letak.js'); if (!sebab && LT && LT.bertenang && LT.bertenang(p)) { sebab = 'Tempoh bertenang selepas letak jawatan belum tamat.'; }
    var ok = !sebab && sy.every(function (x) { return x.ok; });
    var pel = clamp(R.asas + (hb - R.hubungan) * R.setHub + (pg - R.pengaruh) * R.setPeng + (jawatanKanan(p) ? R.kanan : 0), 0, R.maks);
    return { boleh: ok, sebab: sebab, syarat: sy, peluang: ok ? Math.round(pel * 100) : 0 };
  }
  /** Kesan prestasi Senat ke atas peluang lobi portfolio (-0.10 hingga +0.10). Dipanggil oleh js/kabinet.js. */
  function kesanLobi(p) { var L = CONFIG.LOBI_SENAT, a = getSN(p).aktif || {}, M = CONFIG.MULA, pg = a.pengaruh === undefined ? M.pengaruh : Number(a.pengaruh), hb = a.hubungan === undefined ? M.hubungan : Number(a.hubungan); return clamp(-L.had + (pg - L.pengaruh) * L.set + (hb - L.hubungan) * L.set, -L.had, L.had); }
  function pilihPortfolio(p, tahap, r) { var K = KB(), pool = K && K.kolamSenator ? K.kolamSenator(p, tahap) : [], out = []; while (pool.length && out.length < CONFIG.TAWARAN.pilihan) { out.push(pool.splice(Math.floor(r() * pool.length), 1)[0].id); } return out; }
  /** Tawaran simpanan lama (sebelum v16.24) tiada senarai portfolio: lengkapkan secara tetap. */
  function lengkap(p, t) { if (!t || (t.pilihan && t.pilihan.length)) { return t; } t = salin(t); var n = 0; t.pilihan = pilihPortfolio(p, t.tahap, function () { return benih(p.id + '|tawaran|' + t.i + '|' + n++); }); t.jenis = t.jenis || 'pru'; t.pengirim = t.pengirim || 'pm'; return t; }
  function pengirim(p) { var K = KB(); return pangkatUtama(p) >= 12 || (p.parti !== 'PBB' && K && K.pmPartiSendiri && K.pmPartiSendiri(p)) ? 'pm' : 'presiden'; }
  function kunciPRU(p) { var k = p.kerusiNasional; return k && k.tahun ? String(k.tahun) + '|' + (k.parti || 0) + '|' + (k.kerajaan ? 1 : 0) : null; }
  /** Bahagian global (bukan hanya Senator): pertukaran kerajaan, kekosongan Jan/Jul (kuota PM), tawaran Senator-Menteri selepas PRU. */
  function prosesGlobal(p, r) {
    var Sv = S(), s = getSN(p), ev = [], ubah = false, kini = idx(p), kp = kerajaanPusat(p), b = parseInt(p.bulan, 10);
    if (s.kerajaanLalu !== undefined && s.kerajaanLalu !== kp) { s.kerajaan = CONFIG.KERUSI - s.kerajaan; ev.push({ jenis: 'senat', mesej: 'Pertukaran kerajaan: Senator lama kekal hingga tamat penggal. Kerajaan ' + (kp ? 'baharu (parti anda)' : 'baharu') + ' menguasai ' + (kp ? s.kerajaan : CONFIG.KERUSI - s.kerajaan) + ' daripada ' + CONFIG.KERUSI + ' kerusi Dewan Negara.' }); }
    if (s.kerajaanLalu !== kp) { s.kerajaanLalu = kp; ubah = true; }
    var kes = {};
    if (s.kuota && s.kuota.i < kini) {   // kuota tidak diagihkan: semua kepada parti sendiri tanpa bonus
      s.kerajaan = clamp(s.kerajaan + s.kuota.n, 0, CONFIG.KERUSI); ev.push({ jenis: 'senat', mesej: 'Kuota Senator tidak diagihkan: ' + s.kuota.n + ' kerusi diisi calon parti anda (tanpa bonus).' }); s.kuota = null; ubah = true;
    }
    if (CONFIG.BULAN_KOSONG.indexOf(b) >= 0 && s.kosong !== kini) {
      s.kosong = kini; ubah = true;
      if (kp && adalahPM(p)) { s.kuota = { i: kini, n: CONFIG.KEKOSONGAN }; ev.push({ jenis: 'senat', mesej: '🏛️ ' + CONFIG.KEKOSONGAN + ' kekosongan Senator lantikan. Agihkan kuota di tab Tindakan › Kerajaan sebelum bulan depan.' }); }
      else if (s.kerajaan < CONFIG.KERAJAAN) { s.kerajaan = Math.min(CONFIG.KERAJAAN, s.kerajaan + CONFIG.KEKOSONGAN); }   // kerajaan NPC mengisi kekosongan
    }
    var kunci = kunciPRU(p), PRm = PR(), pa = PRm && PRm.getPRU ? PRm.getPRU(p).aktif : null;
    if (kunci && kunci !== s.tawaranKunci && !pa && Math.abs((parseInt(p.kerusiNasional.tahun, 10) || 0) - (parseInt(p.tahun, 10) || 0)) <= 0) {   // PRU tahun ini sahaja
      s.tawaranKunci = kunci; ubah = true;
      var sm = semakTawaran(p), thn = parseInt(p.kerusiNasional.tahun, 10) || 0;
      if (sm.okAsas && sm.punca && s.tawaranPRU !== thn) {                        // sekali selepas setiap PRU
        s.tawaranPRU = thn;
        if (r() * 100 < sm.peluang) {
          var pru0 = PRm && PRm.getPRU ? PRm.getPRU(p) : {};
          s.tawaran = { jenis: 'pru', tahap: sm.tahap, i: kini, punca: sm.punca, pengirim: pengirim(p), tanding: (pru0.sejarah || []).some(function (x) { return x && /^(MP|PARLIMEN)$/.test(x.jenis) && parseInt(x.tahun, 10) === thn; }),
            jawatan: sm.jawatan.nama, tahun: sm.lama.tahun, reputasi: sm.lama.reputasi, rekod: sm.lama.rekod, pilihan: pilihPortfolio(p, sm.tahap, r) };
          ev.push({ jenis: 'senat', mesej: '📜 ' + (s.tawaran.pengirim === 'presiden' ? 'Presiden parti mencadangkan anda untuk lantikan' : 'Perdana Menteri menawarkan lantikan') + ' Senator dan jawatan ' + (sm.tahap === 'MENTERI_PENUH' ? 'Menteri' : 'Timbalan Menteri') + '. Jawab di tab Tindakan.' });
        }
      }
    }
    if (s.tawaran && s.tawaran.i <= kini - 2) { s.tawaran = null; ubah = true; ev.push({ jenis: 'senat', mesej: 'Tawaran jawatan Kabinet luput kerana tidak dijawab.' }); }
    if (ubah) { Sv.applyEffects(kes, { kiraTindakan: false, patch: { senat: s } }); }
    return ev;
  }
  /** Jawab tawaran (selepas PRU atau rombakan Julai). o.portfolio = id pilihan (lalai: yang pertama). */
  function jawabTawaran(ya, o) {
    var Sv = S(), p = Sv.loadPlayer(), s = getSN(p); if (!s.tawaran) { return { ok: false, ralat: 'Tiada tawaran.' }; }
    var t = lengkap(p, s.tawaran), rombak = t.jenis === 'rombak', jn = t.tahap === 'MENTERI_PENUH' ? 'Menteri' : 'Timbalan Menteri';
    if (!ya) {
      s.tawaran = null; var R = CONFIG.ROMBAK.tolak; if (rombak && s.aktif) { laras(s.aktif, { hubungan: R }); }
      var h0 = Sv.applyEffects(rombak ? {} : { reputasi: 1 }, { kiraTindakan: false, patch: { senat: s }, log: { tindakan: 'senat_tawaran_tolak', nama: 'Tolak tawaran jawatan ' + jn, peringkat: 'ahli' } });
      return h0.ok ? { ok: true, mesej: rombak ? 'Anda menolak tawaran rombakan Kabinet. Hubungan Kerajaan ' + R + '.' : 'Anda menolak tawaran itu. Reputasi +1 (tidak dilihat mengejar jawatan).' } : { ok: false, ralat: h0.ralat };
    }
    var id = o && o.portfolio ? o.portfolio : t.pilihan[0]; if (t.pilihan.indexOf(id) < 0) { return { ok: false, ralat: 'Portfolio tidak tersedia.' }; }
    var sekat = kab(p).hasGovernmentRole ? 'Anda sudah memegang jawatan kerajaan.' : adaMP(p) ? 'Anda kini Ahli Parlimen; tawaran Senator tidak lagi terpakai.' : rombak && !aktif(p) ? 'Anda bukan lagi Senator.' : '';
    if (sekat) { return { ok: false, ralat: sekat }; }
    s.tawaran = null; if (!rombak && !aktif(p)) { s.aktif = baharu(p, 'pm'); }
    var h = Sv.applyEffects({}, { kiraTindakan: true, patch: { senat: s }, log: { tindakan: rombak ? 'senat_rombak' : 'senat_lantik', nama: rombak ? 'Terima tawaran rombakan Kabinet' : 'Dilantik Senator (Senator-Menteri)', peringkat: 'ahli' } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var K = KB(), l = K && K.lantikSenator ? K.lantikSenator(t.tahap, { portfolio: id }) : { ok: false, ralat: 'Modul kabinet tiada.' };
    return l.ok ? { ok: true, mesej: rombak ? 'Anda dilantik ' + l.portfolio + ' dalam rombakan Kabinet.' : 'Anda mengangkat sumpah sebagai Senator dan dilantik ' + l.portfolio + '.' } : { ok: false, ralat: l.ralat };
  }
  /** Senator biasa membuka Lobi Portfolio (v16.24: sekali setahun). */
  function semakLobi(p) {
    if (!aktif(p)) { return { boleh: false, sebab: 'Hanya Senator.' }; }
    var a = getSN(p).aktif || {}, k = kab(p);
    if (a.jawatan === 'ydp') { return { boleh: false, sebab: 'Yang di-Pertua berkecuali dan tidak memegang jawatan kerajaan.' }; }   // v14.23
    if (k.hasGovernmentRole) { return { boleh: false, sebab: 'Anda sudah memegang jawatan kerajaan.' }; }
    if (k.lobi) { return { boleh: false, sebab: 'Lobi sudah dibuka: pilih portfolio di tab Tindakan.' }; }
    if (!kerajaanPusat(p)) { return { boleh: false, sebab: 'Parti anda tidak berada dalam kerajaan persekutuan.' }; }
    if (a.lobiTahun === p.tahun) { return { boleh: false, sebab: 'Lobi sudah digunakan tahun ini. Dibuka semula Januari.' }; }
    return { boleh: true };
  }
  function bukaLobi() {
    var Sv = S(), p = Sv.loadPlayer(), x = semakLobi(p); if (!x.boleh) { return { ok: false, ralat: x.sebab }; }
    var K = KB(), r = K && K.bukaLobi ? K.bukaLobi('SENAT') : { ok: false }; if (!r.ok) { return { ok: false, ralat: r.ralat || 'Lobi tidak dapat dibuka.' }; }
    p = Sv.loadPlayer(); var s = getSN(p); aktifRekod(p, s); s.aktif.lobiTahun = p.tahun; Sv.applyEffects({}, { kiraTindakan: false, patch: { senat: s } });
    return { ok: true, mesej: 'Lobi Portfolio Kerajaan dibuka (satu percubaan). Pilih portfolio di tab Tindakan.' };
  }
  /** Tugas Senator-Menteri: jawab | bentang */
  function tugasMenteri(jenis, o) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    if (!menteriSenat(c.p)) { return { ok: false, ralat: 'Hanya Menteri yang juga Senator.' }; }
    var T = CONFIG.MENTERI[jenis], a = c.a, p = c.p, kini = idx(p); if (!T) { return { ok: false, ralat: 'Tugas tidak sah.' }; }
    var kunciT = 'm_' + jenis; if (a[kunciT] === kini) { return { ok: false, ralat: 'Sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < T.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    a[kunciT] = kini; laras(a, { pengaruh: T.pengaruh });
    var k = salin(kab(p)), dk = T.kpi, mesej;
    if (jenis === 'bentang' && tangguhRUU(p, rng(o))) { dk = T.kpiTangguh; mesej = 'Dewan Negara (kerajaan tanpa majoriti) menangguhkan RUU kementerian anda.'; }
    else { mesej = jenis === 'jawab' ? 'Anda menjawab soalan Senator tentang kementerian anda.' : 'RUU kementerian anda diluluskan Dewan Negara.'; }
    k.governanceRating = clamp((Number(k.governanceRating) || 50) + dk, 0, 100);
    var h = S().applyEffects({ ap: -T.ap }, { kiraTindakan: true, patch: { senat: c.s, kabinet: k }, log: { tindakan: 'senat_menteri_' + jenis, nama: mesej, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: mesej + ' KPI Portfolio ' + tanda(dk) + ', Pengaruh Senat +' + T.pengaruh + '.' } : { ok: false, ralat: h.ralat };
  }
  /** PM: agih kuota Senator lantikan. */
  function agihKuota(parti, rakan, ngo) {
    var Sv = S(), p = Sv.loadPlayer(), s = getSN(p), q = s.kuota; if (!q) { return { ok: false, ralat: 'Tiada kekosongan Senator.' }; }
    parti = Math.max(0, parseInt(parti, 10) || 0); rakan = Math.max(0, parseInt(rakan, 10) || 0); ngo = Math.max(0, parseInt(ngo, 10) || 0);
    if (parti + rakan + ngo !== q.n) { return { ok: false, ralat: 'Agihkan tepat ' + q.n + ' kerusi.' }; }
    var K = CONFIG.KUOTA, kes = {}, patch = {};
    if (parti) { kes.kesetiaan = { perwakilan: K.parti * parti }; }
    if (ngo) { kes.reputasi = K.ngo * ngo; }
    if (rakan) { var PRm = PR(); if (PRm && PRm.getPRU) { var pr = salin(PRm.getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + K.rakan * rakan, 0, 100); patch.pru = pr; } }
    s.kerajaan = clamp(s.kerajaan + q.n, 0, CONFIG.KERUSI); s.kuota = null; patch.senat = s;
    var h = Sv.applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'senat_kuota', nama: 'Kuota Senator: parti ' + parti + ', rakan ' + rakan + ', NGO ' + ngo, peringkat: 'ahli' } });
    var b = []; if (parti) { b.push('Sokongan perwakilan +' + K.parti * parti); } if (rakan) { b.push('Hubungan gabungan +' + K.rakan * rakan); } if (ngo) { b.push('Reputasi +' + K.ngo * ngo); }
    return h.ok ? { ok: true, mesej: q.n + ' Senator baharu dilantik. ' + b.join(', ') + '.' } : { ok: false, ralat: h.ralat };
  }
  /* ---------- v14.23 Fasa 3 ---------- */
  function namaJawatan(j) { return j === 'ydp' ? 'Yang di-Pertua Dewan Negara' : j === 'tydp' ? 'Timbalan Yang di-Pertua Dewan Negara' : ''; }
  /** Pemilihan Yang di-Pertua: selepas PRU (Parlimen baharu) atau kekosongan rawak setiap Januari; usul tergempar bagi Yang di-Pertua. */
  function prosesYDP(p, s, a, r) {
    var ev = [], kini = idx(p), kunci = kunciPRU(p), b = parseInt(p.bulan, 10);
    if (a.sumber === 'sbn') { return ev; }
    if (kunci && s.ydpKunci !== kunci) {
      var adaLama = s.ydpKunci !== undefined; s.ydpKunci = kunci;
      if (adaLama) { if (a.jawatan) { ev.push({ jenis: 'senat', mesej: 'Parlimen baharu: jawatan ' + namaJawatan(a.jawatan) + ' anda tamat dan Dewan Negara memilih semula.' }); a.jawatan = null; } a.pemilihan = { i: kini }; ev.push({ jenis: 'senat', mesej: '🗳️ Pemilihan Yang di-Pertua dan Timbalan Yang di-Pertua Dewan Negara dibuka (tab Dewan).' }); }
    } else if (b === 1 && !a.jawatan && !a.pemilihan && r() < CONFIG.KOSONG_YDP) { a.pemilihan = { i: kini }; ev.push({ jenis: 'senat', mesej: '🗳️ Jawatan Yang di-Pertua Dewan Negara kosong. Pemilihan dibuka (tab Dewan).' }); }
    if (a.pemilihan && a.pemilihan.i < kini - 1) { a.pemilihan = null; }
    if (a.jawatan === 'ydp') {
      if (a.usul && a.usul.i < kini) { laras(a, CONFIG.USUL_PILIH.abai); a.usul = null; ev.push({ jenis: 'senat', mesej: 'Usul tergempar tidak diputuskan. Kewibawaan Kerusi ' + CONFIG.USUL_PILIH.abai.kewibawaan + '.' }); }
      if (CONFIG.SIDANG.indexOf(b) >= 0 && r() < CONFIG.USUL) { a.usul = { i: kini }; ev.push({ jenis: 'senat', mesej: '⚖️ Usul tergempar dikemukakan di Dewan Negara: putuskan di tab Dewan.' }); }
    }
    return ev;
  }
  function semakCalon(p, jenis) {
    if (!aktif(p)) { return { boleh: false, sebab: 'Hanya Senator.' }; }
    var a = getSN(p).aktif || {}, C = jenis === 'ydp' ? CONFIG.YDP : CONFIG.TYDP;
    if (a.sumber === 'sbn') { return { boleh: false, sebab: 'Tidak tersedia bagi Senator MIC Sabah.' }; }
    if (!a.pemilihan) { return { boleh: false, sebab: 'Tiada pemilihan sekarang (selepas PRU atau apabila jawatan kosong).' }; }
    if (a.jawatan === 'ydp' || a.jawatan === jenis) { return { boleh: false, sebab: 'Anda sudah memegang jawatan ini.' }; }
    if (a.pemilihan[jenis]) { return { boleh: false, sebab: 'Sudah bertanding dalam pemilihan ini.' }; }
    if (!kerajaanPusat(p)) { return { boleh: false, sebab: 'Calon kerajaan biasanya menang: parti anda tidak berada dalam kerajaan.' }; }
    if ((Number(a.pengaruh) || 0) < C.pengaruh) { return { boleh: false, sebab: 'Pengaruh Senat ' + C.pengaruh + '+ (anda ' + a.pengaruh + ').' }; }
    if ((Number(p.ap) || 0) < C.ap) { return { boleh: false, sebab: 'AP tidak mencukupi.' }; }
    var pel = clamp(C.asas + ((Number(a.pengaruh) || 0) - C.pengaruh) / 100 + ((Number(a.hubungan) || 50) - 50) / 200 + (komposisi(p).ada ? 0.1 : -0.1), 0.05, 0.9);
    return { boleh: true, peluang: Math.round(pel * 100) };
  }
  function calonkan(jenis, o) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var x = semakCalon(c.p, jenis); if (!x.boleh) { return { ok: false, ralat: x.sebab }; }
    var a = c.a, C = jenis === 'ydp' ? CONFIG.YDP : CONFIG.TYDP, menang = rng(o)() * 100 < x.peluang; a.pemilihan[jenis] = true;
    if (menang) { a.jawatan = jenis; a.kewibawaan = a.kewibawaan || 60; if (jenis === 'ydp') { c.s.ydpPernah = true; a.pemilihan = null; if (c.s.tawaran && c.s.tawaran.jenis === 'rombak') { c.s.tawaran = null; } } }
    var nm = namaJawatan(jenis), h = S().applyEffects({ ap: -C.ap }, { kiraTindakan: true, patch: { senat: c.s }, log: { tindakan: 'senat_' + jenis, nama: (menang ? 'Dipilih ' : 'Kalah pemilihan ') + nm, peringkat: 'ahli' } });
    if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    return { ok: true, berjaya: menang, mesej: menang ? 'Dewan Negara memilih anda sebagai ' + nm + '. Elaun RM ' + C.elaun.toLocaleString('en') + ' sebulan.' + (jenis === 'ydp' ? ' Anda kini mempengerusikan sidang dan tidak mengundi RUU.' : '') : 'Dewan Negara memilih calon lain sebagai ' + nm + '.' };
  }
  function tugasYDP(jenis) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.a, p = c.p, kini = idx(p), T = CONFIG.TUGAS_YDP[jenis]; if (!T) { return { ok: false, ralat: 'Tugas tidak sah.' }; }
    if (jenis === 'ganti' ? a.jawatan !== 'tydp' : a.jawatan !== 'ydp') { return { ok: false, ralat: 'Hanya ' + (jenis === 'ganti' ? 'Timbalan Yang di-Pertua.' : 'Yang di-Pertua.') }; }
    var k = 'y_' + jenis; if (jenis === 'lawatan' ? a[k] === p.tahun : a[k] === kini) { return { ok: false, ralat: jenis === 'lawatan' ? 'Sudah dibuat tahun ini.' : 'Sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < T.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var kos = T.myr ? (S().kosSebenar ? S().kosSebenar(p, T.myr) : T.myr) : 0; if (kos && (Number(p.myr) || 0) < kos) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
    a[k] = jenis === 'lawatan' ? p.tahun : kini; var x = {}, kes = { ap: -T.ap }; if (kos) { kes.myr = -kos; }
    if (T.kewibawaan) { x.kewibawaan = T.kewibawaan; laras(a, x); } if (T.ip) { kes.ip = T.ip; x.ip = T.ip; } if (T.reputasi) { kes.reputasi = T.reputasi; x.reputasi = T.reputasi; }
    var NM = { pengerusi: 'Anda mempengerusikan sidang Dewan Negara.', lawatan: 'Anda mengetuai lawatan diplomatik parlimen.', ganti: 'Anda mempengerusikan sidang bagi pihak Yang di-Pertua.' };
    var h = S().applyEffects(kes, { kiraTindakan: true, patch: { senat: c.s }, log: { tindakan: 'senat_y_' + jenis, nama: NM[jenis], peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: NM[jenis] + ' ' + ringkas(x) + '.' } : { ok: false, ralat: h.ralat };
  }
  /** Usul tergempar: pilihan = benar | tolak */
  function putusUsul(pilihan) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.a, x = CONFIG.USUL_PILIH[pilihan]; if (!a.usul) { return { ok: false, ralat: 'Tiada usul tergempar.' }; } if (!x || pilihan === 'abai') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    laras(a, x); a.usul = null;
    var m = pilihan === 'benar' ? 'Anda membenarkan usul tergempar dibahaskan.' : 'Anda menolak usul tergempar.';
    var h = S().applyEffects({}, { kiraTindakan: true, patch: { senat: c.s }, log: { tindakan: 'senat_usul', nama: m, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: m + ' ' + ringkas(x) + '.' } : { ok: false, ralat: h.ralat };
  }
  /** Selepas Politik: lantikan Senator negarawan (dipanggil oleh js/selepas.js selepas jawatan dilepaskan). */
  function mulaSelepas() {
    var Sv = S(), p = Sv.loadPlayer(), s = getSN(p); s.aktif = baharu(p, 'selepas');
    var h = Sv.applyEffects({}, { kiraTindakan: true, patch: { senat: s }, log: { tindakan: 'senat_lantik', nama: 'Dilantik Senator (khidmat negarawan)', peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Anda mengangkat sumpah sebagai Senator Dewan Negara (khidmat negarawan). Semua jawatan parti dan kerusi dilepaskan; keahlian parti kekal. Tab Dewan dibuka.' } : { ok: false, ralat: h.ralat };
  }
  /** Tamat Senator negarawan: pilih TYT jika layak (limbo), atau bersara sepenuhnya (legasi 'senator'). */
  function akhirSelepas() {
    var Sv = S(), p = Sv.loadPlayer(), SL = modul('MyPolitikSelepas', 'selepas.js');
    var bolehTYT = SL && SL.pilihan ? SL.pilihan(p).tyt.boleh : false;
    if (bolehTYT) { Sv.applyEffects({}, { kiraTindakan: false, patch: { selepas: Object.assign({}, p.selepas || {}, { jalur: null, limbo: true, senatSelesai: true }) } }); return { ok: true, mesej: 'Penggal Senator anda tamat. Anda layak ditimbang sebagai Yang di-Pertua Negeri: pilih di kad Selepas Politik (tab Profil).' }; }
    var H = modul('MyPolitikHayat', 'hayat.js'), r = H && H.tamatkan ? H.tamatkan('senator') : null;
    return r ? { ok: true, tamat: true, mesej: 'Penggal Senator anda tamat. Anda bersara sepenuhnya daripada kehidupan awam.' } : null;
  }
  function keadaanPM(p) { var s = getSN(p); return { kuota: s.kuota || null, tawaran: lengkap(p, s.tawaran) || null, komposisi: komposisi(p), pm: adalahPM(p) }; }
  function keadaan(p) {
    var s = getSN(p); if (!aktif(p)) { return { aktif: false, sejarah: s.sejarah }; }
    var a = aktifRekod(p, s), kini = idx(p);
    var kb = kab(p), mn = menteriSenat(p), kp = komposisi(p);
    return { aktif: true, a: a, label: label(a), bulanKe: a.lanjut ? CONFIG.PENGGAL : clamp(kini - (a.tamat - CONFIG.PENGGAL) + 1, 1, CONFIG.PENGGAL), kerajaan: kp.kerajaan, komposisi: kp,
      jawatan: a.jawatan || null, namaJawatan: namaJawatan(a.jawatan), kewibawaan: a.kewibawaan || 0, usul: a.usul || null, pemilihan: a.pemilihan ? { ydp: semakCalon(p, 'ydp'), tydp: semakCalon(p, 'tydp') } : null,
      ydp: { pengerusi: a.y_pengerusi !== kini && (Number(p.ap) || 0) >= CONFIG.TUGAS_YDP.pengerusi.ap, lawatan: a.y_lawatan !== p.tahun && (Number(p.ap) || 0) >= CONFIG.TUGAS_YDP.lawatan.ap, ganti: a.y_ganti !== kini && (Number(p.ap) || 0) >= CONFIG.TUGAS_YDP.ganti.ap },
      menteri: mn ? { portfolio: kb.portfolioName, kpi: Number(kb.governanceRating) || 0, jawab: a.m_jawab !== kini && (Number(p.ap) || 0) >= CONFIG.MENTERI.jawab.ap, bentang: a.m_bentang !== kini && (Number(p.ap) || 0) >= CONFIG.MENTERI.bentang.ap } : null, lobi: semakLobi(p), kesanLobi: Math.round(kesanLobi(p) * 100), rombak: semakRombak(p),
      boleh: { bahas: a.bahas !== kini && (Number(p.ap) || 0) >= CONFIG.TUGAS.bahas.ap, soalan: a.soalan !== kini && (Number(p.ap) || 0) >= CONFIG.TUGAS.soalan.ap, jk: a.jk !== kini && (Number(p.ap) || 0) >= CONFIG.TUGAS.jk.ap }, sejarah: s.sejarah };
  }

  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, getSN: getSN, baharu: baharu, tamatkan: tamatkan, aktif: aktif, syarat: syarat, laluan: laluan, mohon: mohon, undi: undi, tugas: tugas,
    letakUntukBertanding: letakUntukBertanding, terimaLanjut: terimaLanjut, prosesBulan: prosesBulan, keadaan: keadaan, label: label,
    komposisi: komposisi, tambahKerajaan: tambahKerajaan, tangguhRUU: tangguhRUU, menteriSenat: menteriSenat, jawabTawaran: jawabTawaran, semakLobi: semakLobi, bukaLobi: bukaLobi, tugasMenteri: tugasMenteri, semakTawaran: semakTawaran, semakRombak: semakRombak, kesanLobi: kesanLobi, agihKuota: agihKuota, keadaanPM: keadaanPM,
    calonkan: calonkan, semakCalon: semakCalon, tugasYDP: tugasYDP, putusUsul: putusUsul, mulaSelepas: mulaSelepas, namaJawatan: namaJawatan, kerajaanPusat: kerajaanPusat, penggalDigunakan: function (p) { return penggalDigunakan(getSN(p)); } };
});
