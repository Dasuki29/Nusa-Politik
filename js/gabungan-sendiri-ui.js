/* ==========================================================================
   Nusa Politik — js/gabungan-sendiri-ui.js   (v16.13, mockup v16-gabungan dipersetujui)
   Parti sendiri menyertai BN, PH atau PN: pilihan dalam kad parti, tetingkap permohonan dan kad ahli gabungan.
   Logik: js/gabungan-sendiri.js. Dipanggil oleh js/parti-sendiri-ui.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, G = W.MyPolitikGabunganSendiri, M = W.MyPolitikPartiSendiri, S = W.MyPolitikSave; if (!G || !M || !S) { return; }
  var C = G.CONFIG, KOD = ['BN', 'PH', 'PN'], pg = 'PH', pq = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(t) { return '<span data-i18n-skip data-jenama-skip>' + esc(t) + '</span>'; }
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
    var g = G.gab(p); if (!g) { return ''; } var x = p.partiSendiri, z = C.GAB[g], h = Math.round(G.hubungan(p)), q = G.kuota(p), kj = G.kerajaan(p, g), e1 = G.semakMT(p), e2 = G.semakTuntut(p), e3 = G.semakKeluar(p), sm = p.rundingMini && p.rundingMini.aktif && p.rundingMini.aktif.sumber === 'ps', ct = G.calonTuntut(p), t0 = x.gab.i;
    return '<section class="card pse gs gs-ahli"><div class="pse-hp" style="background:' + z.warna + '"><img class="pse-logo" src="' + esc(x.logo) + '" alt="" data-netral><div><h2><span data-i18n-skip data-jenama-skip>' + esc(x.sk) + '</span> <span>dalam</span> <span data-i18n-skip data-jenama-skip>' + g + '</span></h2><p><span>Parti komponen sejak</span> <span data-i18n-skip>' + (((t0 - 1) % 12) + 1) + '/' + Math.floor((t0 - 1) / 12) + '</span></p><p>' + (kj ? 'Kerajaan' : 'Pembangkang') + '</p></div></div>' +
      '<p class="pse-r"><span><span>Hubungan dengan</span> <span data-i18n-skip data-jenama-skip>' + g + '</span></span><b data-i18n-skip>' + h + ' / 100</b></p>' + meter(h, z.warna) + '<p class="note">Turun 1 sebulan. Di bawah ' + C.SINGKIR.ambang + ', gabungan boleh menyingkirkan parti anda.</p>' +
      '<h3>Kuota ' + q.had + ' kerusi</h3><div class="gs-c">' + q.kerusi.map(function (k) { return '<span data-i18n-skip data-jenama-skip>' + (k.anda ? '⭐ ' : '') + esc(k.nama) + '</span>'; }).join('') + (q.kosong ? '<span class="gs-k">' + q.kosong + ' belum diisi</span>' : '') + '</div><p class="note">⭐ kerusi anda.' + (q.kosong ? ' <span>Buka Bahagian baharu untuk mengisi kuota.</span>' : ' <span>Kerusi lain dalam Bahagian anda ditanding rakan gabungan.</span>') + '</p>' +
      '<h3>Apa yang berubah</h3>' + baris('Undi anda dalam PRU', tanda(C.UNDI), true) + baris('Jawatan menteri jika gabungan menang', 'Dibuka', true) + baris('Menentang kerajaan gabungan di Dewan', 'Hubungan −' + C.TENTANG, false) +
      '<h3>Tindakan</h3>' + opsi('mt', null, 'Majlis Tertinggi gabungan', C.MT.ap + ' AP', e1 ? esc(e1) : 'Hubungan +' + C.MT.hubungan + ', sekali sebulan', !!e1) +
      opsi('tuntut', null, sm ? 'Sambung rundingan kerusi' : 'Tuntut kerusi tambahan', sm ? '' : C.TUNTUT.ap + ' AP', e2 ? esc(e2) : sm ? 'Rundingan belum selesai.' : '<span>Mini game Rundingan Kerusi untuk</span> ' + sk(ct ? ct.nama : '') + '. <span>Berjaya: kuota +1</span>', !!e2) +
      opsi('keluar', null, 'Keluar gabungan', '', e3 ? esc(e3) : 'Reputasi ' + tanda(C.KELUAR.reputasi) + ', Kekuatan ' + tanda(C.KELUAR.kekuatan) + '. Tidak boleh sertai gabungan sama selama ' + C.KELUAR.larang + ' bulan', !!e3) + '</section>';
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-gs]') : null; if (!b || b.disabled) { return; } var v = b.getAttribute('data-gs'), a = v.split(':');
    if (a[0] === 'buka') { buka(); } else if (a[0] === 'g') { pg = a[1]; pq = null; segar(v); } else if (a[0] === 'q') { pq = a[1]; segar(v); }
    else if (a[0] === 'mohon') { var r = G.mohon(pg, pq); if (r.ok) { tutup(); } lapor(r); } else if (a[0] === 'mt') { lapor(G.mesyuarat()); }
    else if (a[0] === 'tuntut') { if (W.NusaRundingUI) { W.NusaRundingUI.main('ps', 'PARLIMEN'); } }
    else if (a[0] === 'keluar' && U().modal) { U().modal({ tajuk: 'Keluar gabungan?', isi: '<p>Anda hilang kuota kerusi dan semua jawatan kerajaan. Kerusi wakil rakyat anda kekal.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Keluar gabungan', nilai: true, kelas: 'btn--danger' }] }).then(function (y) { if (y) { lapor(G.keluar()); } }); }
  });
  W.NusaGabunganSendiriUI = { gab: G.gab, pilihan: pilihan, kad: kad, buka: buka };
})(window);
