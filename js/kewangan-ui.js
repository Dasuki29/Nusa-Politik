/* ==========================================================================
   Nusa Politik — js/kewangan-ui.js   (v14.39)
   Sub-tab tab 💰 Harta: 🏠 Aset (js/harta-ui.js) · 🏦 Bank · 📈 Saham · 💼 Pendapatan. Dipanggil oleh harta-ui.js panel().
   ========================================================================== */
(function (W) {
  'use strict';
  var KW = W.MyPolitikKewangan; if (!KW) { return; }
  var tab = 'aset';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function UI() { return W.NusaUI || {}; }
  function pc(x) { return String(Math.round(x * 1000) / 10); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function kv(l, n, cls) { return '<div class="kv"><span>' + l + '</span><b' + (cls ? ' class="' + cls + '"' : '') + '>' + n + '</b></div>'; }
  function bh(s) { return String(s).split(' · ').map(function (x) { return '<span>' + x + '</span>'; }).join(' · '); }
  function btn(a, id, teks, boleh, cls) { return '<button type="button" class="ht-btn' + (cls ? ' ' + cls : '') + '" data-kw="' + a + '"' + (id != null ? ' data-id="' + esc(id) + '"' : '') + (boleh === false ? ' disabled' : '') + '>' + teks + '</button>'; }
  function borang(nama, butang) { return '<div class="kw-borang"><input type="number" min="0" step="100" inputmode="numeric" class="kw-n" aria-label="' + nama + '" placeholder="RM">' + butang + '</div>'; }
  function baris(tajuk, isi, butang) { return '<div class="ht-aset"><div><b>' + tajuk + '</b><small>' + bh(isi) + '</small></div>' + (butang || '') + '</div>'; }

  function bank(k) {
    var B = KW.CONFIG.BANK, b = k.bank, h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏦 Bank Nusa</h2><p class="note">Bank rekaan. Wang di bank dikira dalam kekayaan bersih (cukai dan pengisytiharan harta).</p>' +
      kv('Tunai', rm(k.tunai)) + kv('Akaun simpanan (' + pc(B.simpanan ) + '% setahun)', rm(b.simpanan)) +
      kv('Simpanan tetap (' + pc(B.tetap ) + '% setahun)', b.tetap ? rm(b.tetap.jumlah) : '—') + kv('Pinjaman (' + pc(B.pinjaman ) + '% setahun)', b.pinjaman ? '−' + rm(b.pinjaman.baki) : '—', b.pinjaman ? 'kw-dn' : '');
    h += '<h3 class="mof-h">💵 Akaun simpanan</h3><p class="note">Faedah dikreditkan setiap bulan.</p>' + borang('Jumlah simpanan', btn('simpan', null, 'Simpan') + btn('keluar', null, 'Keluar', true, 'ht-btn--jual'));
    h += '<h3 class="mof-h">🔒 Simpanan tetap</h3>' + (b.tetap ? '<p class="note"><span>Matang dalam</span> <b>' + Math.max(0, b.tetap.matang - (k.idx || 0)) + '</b> <span>bulan</span></p>' + btn('keluar-tetap', null, 'Keluar awal (tiada faedah)', true, 'ht-btn--jual')
      : '<p class="note">' + bh(B.tetapBulan + ' bulan · minimum ' + rm(B.minTetap) + ' · keluar awal = tiada faedah') + '</p>' + borang('Jumlah simpanan tetap', btn('tetap', null, 'Buka')));
    h += '<h3 class="mof-h">📄 Pinjaman peribadi</h3><p class="note">' + bh('Had ' + rm(k.had) + ' · ' + B.tempoh + ' ansuran bulanan automatik · gagal bayar ' + B.tunggak + ' bulan: Reputasi ' + B.reputasi + ', aset dilelong') + '</p>';
    if (b.pinjaman) { h += kv('Ansuran sebulan', rm(b.pinjaman.ansuran)) + (b.pinjaman.tunggak ? kv('Tertunggak', b.pinjaman.tunggak + ' / ' + B.tunggak, 'kw-dn') : '') + btn('lunas', null, 'Lunaskan (' + rm(b.pinjaman.baki) + ')', k.tunai >= b.pinjaman.baki); }
    h += borang('Jumlah pinjaman', btn('pinjam', null, 'Pinjam'));
    return h + '</section>';
  }
  function saham(k) {
    var L = KW.CONFIG.SAHAM, h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">📈 Bursa Nusa</h2><p class="note">' + bh('6 kaunter rekaan · lot ' + L.lot + ' unit · yuran broker ' + (L.yuran * 100).toFixed(1) + '% · dividen setiap Disember') + '</p>';
    if (k.tip) { h += '<div class="ht-tunggu"><b>🤫 <span>Maklumat dalaman</span></b><p style="margin:4px 0 0">' + bh('Dasar kerajaan akan menguntungkan ' + k.tip.nama + ' bulan depan. · Membeli kaunter ini bulan ini: risiko tadbir urus +' + L.risikoDalam) + '</p></div>'; }
    h += '<table class="ht-jadual kw-saham"><tr><th>Kaunter</th><th class="r">Harga</th><th class="r">Bulan ini</th><th class="r">Pegangan</th><th></th></tr>' + k.kaunter.map(function (x) {
      return '<tr' + (x.tip ? ' class="kw-tip"' : '') + '><td>' + x.ikon + ' <span data-i18n-skip>' + esc(x.nama) + '</span><small>' + esc(x.sektor) + '</small></td><td class="r">' + x.harga.toFixed(2) + '</td><td class="r ' + (x.ubah >= 0 ? 'kw-up' : 'kw-dn') + '">' + (x.ubah > 0 ? '+' : '') + x.ubah.toFixed(1) + '%</td>' +
        '<td class="r">' + (x.unit ? x.unit.toLocaleString('en') + '<small class="' + (x.untung >= 0 ? 'kw-up' : 'kw-dn') + '">' + (x.untung >= 0 ? '+' : '−') + rm(Math.abs(x.untung)) + '</small>' : '—') + '</td>' +
        '<td class="r kw-ak">' + btn('beli', x.id, '+1 lot', k.tunai >= x.harga * L.lot * (1 + L.yuran)) + (x.unit ? btn('jual', x.id, 'Jual', true, 'ht-btn--jual') : '') + '</td></tr>';
    }).join('') + '</table>';
    return h + kv('Nilai portfolio saham', rm(k.nilaiSaham)) + '<p class="note">Harga bergerak setiap bulan ikut sektor dan turun naik pasaran. "Jual" menjual semua unit kaunter itu.</p></section>';
  }
  function pendapatan(k) {
    var P = KW.CONFIG.PENDAPATAN, pd = k.pendapatan, h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">💼 Pendapatan tambahan</h2>' +
      kv('Sewa hartanah sebulan', rm(k.sewa)) + kv('Pendapatan tambahan sebulan', rm(k.bulanan));
    h += baris('🎤 Ceramah berbayar', P.ceramah.ap + ' AP · ' + rm(k.bayaranCeramah) + ' (ikut IP) · sekali sebulan', btn('ceramah', null, 'Ceramah', k.ceramahBoleh));
    h += baris('📚 Tulis buku / memoir', pd.bukuSiap ? (pd.buku ? 'Royalti ' + rm(P.buku.royalti) + ' sebulan · baki ' + pd.buku.baki + ' bulan' : 'Buku sudah diterbitkan') : P.buku.ap + ' AP · sekali · royalti ' + rm(P.buku.royalti) + ' sebulan selama ' + P.buku.bulan + ' bulan · Reputasi +' + P.buku.reputasi, pd.bukuSiap ? '' : btn('buku', null, 'Terbitkan'));
    h += baris('🏢 Pengarah syarikat', rm(P.pengarah.gaji) + ' sebulan · dilarang untuk Menteri / Timbalan / EXCO (Kod Etika)' + (k.kerajaan ? ' · anda pemegang jawatan kerajaan: risiko tadbir urus +' + P.pengarah.risiko + ' sebulan' : ''), btn('togol', 'pengarah', pd.pengarah ? 'Berhenti' : 'Terima', true, pd.pengarah ? 'ht-btn--jual' : ''));
    h += baris('🤝 Perunding swasta', 'Bukan pemegang jawatan kerajaan · ' + rm(P.perunding.gaji) + ' sebulan · Sokongan Akar Umbi ' + P.perunding.akar + ' sebulan', btn('togol', 'perunding', pd.perunding ? 'Berhenti' : 'Terima', pd.perunding || !k.kerajaan, pd.perunding ? 'ht-btn--jual' : ''));
    return h + '<p class="note">Elaun jawatan dan elaun komuniti dibayar seperti biasa (tidak dipapar di sini).</p></section>';
  }
  /** Dipanggil oleh harta-ui.js panel(): aset = kandungan tab Harta sedia ada. */
  function bungkus(p, aset) {
    try {
      var k = KW.keadaan(p); k.idx = (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1);
      var LBL = { aset: '🏠 Aset', bank: '🏦 Bank', saham: '📈 Saham', pendapatan: '💼 Pendapatan' }, bil = { saham: k.tip ? 1 : 0 };
      var h = '<div class="tn-seg kw-seg" role="tablist" aria-label="Harta">' + Object.keys(LBL).map(function (id) {
        return '<button type="button" role="tab" class="tn-seg__b' + (id === tab ? ' is-on' : '') + '" aria-selected="' + (id === tab) + '" data-kw="tab" data-id="' + id + '">' + LBL[id] + (bil[id] ? '<i>' + bil[id] + '</i>' : '') + '</button>';
      }).join('') + '</div><div class="kw-isi">';
      return h + (tab === 'bank' ? bank(k) : tab === 'saham' ? saham(k) : tab === 'pendapatan' ? pendapatan(k) : aset) + '</div>';
    } catch (e) { return aset; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-kw]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-kw'), id = b.getAttribute('data-id'), r = null, f = b.closest('.kw-borang'), n = f ? Number(f.querySelector('.kw-n').value) : 0;
    if (a === 'tab') { tab = id; }
    else if (a === 'simpan') { r = KW.simpanWang(n); } else if (a === 'keluar') { r = KW.keluarWang(n); } else if (a === 'tetap') { r = KW.bukaTetap(n); } else if (a === 'keluar-tetap') { r = KW.keluarTetap(); }
    else if (a === 'pinjam') { r = KW.pinjam(n); } else if (a === 'lunas') { r = KW.bayarPinjaman(); }
    else if (a === 'beli') { r = KW.beliSaham(id, 1); } else if (a === 'jual') { r = KW.jualSaham(id, 'semua'); }
    else if (a === 'ceramah') { r = KW.ceramah(); } else if (a === 'buku') { r = KW.tulisBuku(); } else if (a === 'togol') { r = KW.togol(id); }
    if (r && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (UI().render) { UI().render(); }
  });
  W.NusaKewangan_UI = { bungkus: bungkus, tab: function (t) { if (t) { tab = t; } return tab; } };
})(typeof window !== 'undefined' ? window : globalThis);
