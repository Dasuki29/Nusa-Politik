/* ==========================================================================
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
