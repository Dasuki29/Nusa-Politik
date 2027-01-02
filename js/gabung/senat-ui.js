/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/senat-ui.js */
;/* ==========================================================================
   Nusa Politik — js/senat-ui.js   (v14.21, Dewan Negara; v16.24: sub-tab)
   Kad 🏛️ Senator Dewan Negara (tab Profil › Jawatan) dan panel mod Dewan Negara (tab Dewan).
   ========================================================================== */
(function (W) {
  'use strict';
  var SN = W.MyPolitikSenat, S = W.MyPolitikSave;
  if (!SN) { return; }
  var C = SN.CONFIG;
  var esc = W.NusaAsas.esc;
  function UI() { return W.NusaUI || {}; }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function btn(id, teks, boleh, kelas) { return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + '" data-sn="' + esc(id) + '"' + (boleh === false ? ' disabled' : '') + '>' + esc(teks) + '</button>'; }
  function act(tajuk, info, b) { return '<div class="prkl-act"><div><b>' + tajuk + '</b><small>' + esc(info) + '</small></div>' + b + '</div>'; }
  function meter(label, n, unit) { return '<div class="jm-meter__t"><span>' + esc(label) + '</span><b>' + n + (unit || '/100') + '</b></div><div class="prkl-bar tyt-bar"><i style="width:' + n + '%"></i></div>'; }
  function lapor(r) { if (r && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.berjaya === false ? 'ralat' : 'ok') : 'ralat'); } if (UI().render) { UI().render(); } }

  /** Kad 🏛️ Senator Dewan Negara (sebelum dilantik). */
  function kad(p) {
    try {
      if (!p || p.tamat) { return ''; }
      var k = SN.keadaan(p);
      if (k.aktif) { return '<section class="card sn-kad"><h2 class="card__title" style="margin:0 0 4px">🏛️ Senator Dewan Negara</h2><p class="note">' + esc(k.label) + ' · Penggal ' + k.a.penggal + ' · bulan ' + k.bulanKe + ' daripada ' + C.PENGGAL + '. Tugas Senator di tab Dewan.</p></section>'; }
      var l = SN.laluan(p);
      var mpX = l.syarat.filter(function (x) { return /Ahli Parlimen/.test(x.teks); })[0];   // v14.33 (maklum balas baris 58): Ahli Parlimen tidak boleh menjadi Senator: kad ringkas, tiada butang
      if (mpX && !mpX.ok) { return '<section class="card sn-kad"><h2 class="card__title" style="margin:0 0 4px">🏛️ Senator Dewan Negara</h2><p class="note">Anda Ahli Parlimen, jadi tidak boleh menjadi Senator pada masa yang sama (Perkara 49). Laluan Senator dibuka semula jika anda tidak lagi memegang kerusi Parlimen.</p></section>'; }
      var h = '<section class="card sn-kad"><h2 class="card__title" style="margin:0 0 4px">🏛️ Senator Dewan Negara</h2>' +
        '<p class="note">' + C.KERUSI + ' kerusi: ' + C.DUN + ' dipilih DUN (2 setiap negeri), ' + C.LANTIK + ' dilantik Agong atas nasihat PM. Penggal 3 tahun, maksimum 2 penggal.</p>' +
        '<div class="sn-kotak sn-kotak--k"><b>🎯 Laluan ke Kabinet tanpa kerusi Parlimen</b><ol class="sn-ol"><li>Jadi Senator</li><li>Bina Pengaruh Senat dan Hubungan Kerajaan</li><li>Dipilih dalam rombakan Julai, atau lobi sekali setahun</li></ol></div>' +
        '<ul class="tyt-sy">' + l.syarat.map(function (x) { return '<li class="' + (x.ok ? 'jm-ok' : 'jm-amaran') + '">' + (x.ok ? '✔ ' : '✖ ') + esc(x.teks) + '</li>'; }).join('') + '</ul>';
      h += act('🇲🇾 Lantikan atas nasihat PM', 'Parti dalam kerajaan persekutuan · kekosongan Januari dan Julai · peluang ' + l.pm.peluang + '%' + (l.pm.boleh ? '' : ' · ' + l.pm.sebab),
        btn('mohon:pm', 'Lobi Presiden (' + C.LOBI_PM.ap + ' AP, ' + rm(C.LOBI_PM.myr) + ')', l.pm.boleh, 'btn--gold'));
      h += act('🏞️ Dipilih DUN ' + esc(p.negeri || ''), 'Parti membentuk kerajaan negeri · kekosongan disemak setiap Januari · peluang ' + l.dun.peluang + '%' + (l.dun.boleh ? '' : ' · ' + l.dun.sebab),
        btn('mohon:dun', 'Mohon pencalonan (' + C.LOBI_DUN.ap + ' AP, ' + rm(C.LOBI_DUN.myr) + ')', l.dun.boleh));
      h += kadSyarat(p);
      if (k.sejarah && k.sejarah.length) { h += '<p class="note">Rekod: ' + k.sejarah.map(function (x) { return x.dari + '–' + x.hingga + ' (' + x.penggal + ' penggal)'; }).join('; ') + '</p>'; }
      return h + '</section>';
    } catch (e) { return ''; }
  }

  function sy(x) { return '<li class="' + (x.ok ? 'is-ok' : 'is-no') + '"><i aria-hidden="true">' + (x.ok ? '✓' : '✕') + '</i><span>' + esc(x.teks) + '</span>' + (x.nilai ? '<b>' + esc(x.nilai) + '</b>' : '') + '</li>'; }
  function senaraiSy(l) { return '<ul class="sn-sy">' + l.map(sy).join('') + '</ul>'; }
  function kotak(tajuk, kanan, isi, kelas) { return '<div class="sn-kotak' + (kelas ? ' ' + kelas : '') + '"><div class="sn-kotak__t"><b>' + tajuk + '</b>' + kanan + '</div>' + isi + '</div>'; }
  function pc(n) { return '<span class="sn-pc">' + n + '%</span>'; }
  function tandaP(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n) + '%'; }
  function kadD(tajuk, isi, kelas) { return '<section class="card sn-kd' + (kelas ? ' ' + kelas : '') + '"><h2 class="card__title" style="margin:0 0 4px">' + tajuk + '</h2>' + isi + '</section>'; }

  /* ---------- v16.24: tab Dewan Negara bersub-tab (mockup v16-senator-menteri dipersetujui) ---------- */
  var tab = null, dewan = 'NEGARA';
  function kadRUU(k) {
    var a = k.a, h = '';
    if (!a.ruu.length) { h += '<p class="note">Tiada RUU menunggu. Dewan Negara bersidang pada bulan ' + C.SIDANG.join(', ') + ' (Bajet pada bulan ' + C.BAJET + ').</p>'; }
    a.ruu.forEach(function (r) {
      var U = C.UNDI;
      h += '<div class="sn-ruu"><b>' + esc(r.tajuk) + '</b><small>' + (r.wang ? 'RUU Wang · tolak hanya menangguh 1 bulan' : 'Lulus Dewan Rakyat ' + r.undi + '–' + (222 - r.undi) + ' · tolak menangguh 1 tahun') + '</small><div class="sn-opt">' +
        '<button type="button" class="sn-o" data-sn="undi:' + esc(r.id) + ':sokong"><b>✅ Sokong</b>Hubungan Kerajaan +' + (r.wang ? U.sokongWang.hubungan : U.sokong.hubungan) + '</button>' +
        (r.wang ? '' : '<button type="button" class="sn-o" data-sn="undi:' + esc(r.id) + ':pinda"><b>✏️ Cadang pindaan</b>Pengaruh +' + U.pinda.pengaruh + ' · IP +' + NusaIP(U.pinda.ip) + ' · Hubungan ' + U.pinda.hubungan + '</button>') +
        '<button type="button" class="sn-o is-r" data-sn="undi:' + esc(r.id) + ':tolak"><b>❌ Tolak</b>Hubungan ' + (r.wang ? U.tolakWang.hubungan : U.tolak.hubungan) + ' · Reputasi ' + (r.popular ? '−2' : '+1') + '</button></div></div>';
    });
    if (a.ruu.length) { h += '<small class="note">RUU yang tidak diundi sebelum bulan depan: Kehadiran ' + C.PONTENG + ' setiap satu.</small>'; }
    return kadD('📜 RUU dari Dewan Rakyat', h, 'sn-kad-ruu');
  }
  function kadCarta(p, k) {
    var a = k.a, kr = k.kerajaan, ydp = k.jawatan === 'ydp', elaun = ydp ? C.YDP.elaun : k.jawatan === 'tydp' ? C.TYDP.elaun : C.ELAUN, DU = W.NusaDewan_UI;
    var h = '<div class="tyt-ban sn-ban' + (ydp ? ' sn-ban--ydp' : '') + '"><b>' + (W.NusaIkon ? W.NusaIkon.svg('dewan') : '') + '<span>' + (ydp ? 'Yang di-Pertua Dewan Negara' : k.jawatan === 'tydp' ? 'Timbalan Yang di-Pertua · Senator' : (k.menteri ? esc(k.menteri.portfolio) + ' · Senator' : 'Senator · Dewan Negara')) + '</span></b><small>' + esc(k.label) + ' · Penggal ' + a.penggal + ' · bulan ' + k.bulanKe + ' daripada ' + C.PENGGAL + (a.sumber === 'sbn' && !k.jawatan ? '' : ' · Elaun ' + rm(elaun)) + '</small></div>';
    h += DU && DU.cartaSenat ? DU.cartaSenat({ jumlah: C.KERUSI, kerajaan: kr, ambang: C.MAJORITI, dalam: SN.kerajaanPusat(p), kunci: p.id }) : '<p class="note">Komposisi Dewan Negara: ' + kr + ' kerajaan · ' + (C.KERUSI - kr) + ' lain-lain</p>';
    h += meter('Pengaruh Senat', a.pengaruh) + meter('Hubungan Kerajaan', a.hubungan) + meter('Kehadiran', a.kehadiran, '%');
    if (k.menteri) { h += '<div class="sn-amaran"><span>⚠️ Jawatan Menteri anda bergantung pada kerusi Senat.</span> <span>Jika penggal Senator tamat tanpa dilantik semula, atau anda meletak jawatan Senator, jawatan Menteri juga tamat.</span></div>'; }
    return '<section class="card sn-kd">' + h + '</section>';
  }
  function kadTugas(k) {
    var T = C.TUGAS, MT = C.MENTERI, h = '';
    if (k.jawatan === 'ydp') { return kadD('🗣️ Tugas bulanan', '<p class="note">Sebagai pengerusi, anda tidak mengundi RUU dan tidak berbahas.</p><p class="note">Tugas anda ada dalam sub-tab ⚖️ Yang di-Pertua.</p>'); }
    h += act('Bahas RUU', T.bahas.ap + ' AP · IP +' + NusaIP(T.bahas.ip) + ', Pengaruh Senat +' + T.bahas.pengaruh + ' · sekali sebulan', btn('tugas:bahas', 'Bahas', k.boleh.bahas));
    if (k.menteri) {
      h += act('Jawab soalan Senator', MT.jawab.ap + ' AP · KPI Portfolio +' + MT.jawab.kpi + ', Pengaruh Senat +' + MT.jawab.pengaruh + ' · sekali sebulan', btn('mtugas:jawab', 'Jawab', k.menteri.jawab));
      h += act('Bentang RUU kementerian di Dewan Negara', MT.bentang.ap + ' AP · KPI Portfolio +' + MT.bentang.kpi + (k.komposisi.ada ? '' : ' (' + Math.round(C.TANGGUH_RUU * 100) + '% ditangguh: kerajaan tanpa majoriti Senat)') + ' · sekali sebulan', btn('mtugas:bentang', 'Bentang', k.menteri.bentang));
    } else {
      h += act('Soalan kepada Menteri', T.soalan.ap + ' AP · Reputasi +' + T.soalan.reputasi + ', Hubungan Kerajaan ' + T.soalan.hubungan + ' · sekali sebulan', btn('tugas:soalan', 'Tanya', k.boleh.soalan));
    }
    h += act('Jawatankuasa Pilihan Khas', T.jk.ap + ' AP · Pengaruh Senat +' + T.jk.pengaruh + ', Kehadiran +' + T.jk.kehadiran + ' · sekali sebulan', btn('tugas:jk', 'Hadir', k.boleh.jk));
    h += W.NusaDewanBaharuUI ? W.NusaDewanBaharuUI.senat(S.loadPlayer()) : '';   // v17.34
    h += '<small class="note"><span>Kehadiran susut ' + C.SUSUT_HADIR + ' sebulan jika tiada tugas dibuat bulan sebelumnya.</span> <span>Untuk bertanding PRU, anda perlu meletak jawatan Senator sebelum penamaan calon (Perkara 49).</span></small>';
    return kadD('🗣️ Tugas bulanan', h);
  }
  function kadYDP(k) {
    var a = k.a, ydp = k.jawatan === 'ydp', TY = C.TUGAS_YDP, h = '';
    if (ydp && k.usul) { var UP = C.USUL_PILIH; h += kadD('⚖️ Usul tergempar', '<p class="note">Seorang Senator memohon usul tergempar dibahaskan. Keputusan anda sebagai pengerusi:</p><div class="sn-opt"><button type="button" class="sn-o" data-sn="usul:benar"><b>Benarkan</b>Hubungan Kerajaan ' + UP.benar.hubungan + ' · Kewibawaan +' + UP.benar.kewibawaan + '</button><button type="button" class="sn-o is-r" data-sn="usul:tolak"><b>Tolak</b>Hubungan Kerajaan +' + UP.tolak.hubungan + ' · Kewibawaan ' + UP.tolak.kewibawaan + '</button></div>'); }
    if (ydp) {
      return h + kadD('⚖️ Tugas Yang di-Pertua', meter('Kewibawaan Kerusi (berkecuali)', k.kewibawaan) + '<p class="note" style="margin:8px 0 2px">Sebagai pengerusi, anda tidak mengundi RUU dan tidak berbahas.</p>' +
        act('Pengerusikan sidang', TY.pengerusi.ap + ' AP · IP +' + NusaIP(TY.pengerusi.ip) + ', Kewibawaan +' + TY.pengerusi.kewibawaan + ' · sekali sebulan', btn('ydp:pengerusi', 'Pengerusikan', k.ydp.pengerusi)) +
        act('Lawatan diplomatik parlimen', TY.lawatan.ap + ' AP, ' + rm(TY.lawatan.myr) + ' · Reputasi +' + TY.lawatan.reputasi + ' · sekali setahun', btn('ydp:lawatan', 'Lawat', k.ydp.lawatan)));
    }
    if (k.jawatan === 'tydp') { h += kadD('⚖️ Timbalan Yang di-Pertua', act('Pengerusikan sidang (ganti)', TY.ganti.ap + ' AP · IP +' + NusaIP(TY.ganti.ip) + ' · sekali sebulan', btn('ydp:ganti', 'Pengerusikan', k.ydp.ganti))); }
    if (k.pemilihan) {
      var Y = k.pemilihan.ydp, Td = k.pemilihan.tydp;
      h += kadD('🗳️ Pemilihan Yang di-Pertua Dewan Negara', '<p class="note">Dewan Negara memilih Yang di-Pertua dan Timbalan daripada kalangan Senator (Perkara 56). Calon kerajaan biasanya menang.</p>' +
        act('Calonkan diri: Yang di-Pertua', C.YDP.ap + ' AP · Pengaruh Senat ' + C.YDP.pengaruh + '+' + (Y.boleh ? ' · peluang ' + Y.peluang + '%' : ' · ' + Y.sebab), btn('calon:ydp', 'Calonkan', Y.boleh, 'btn--gold')) +
        act('Calonkan diri: Timbalan Yang di-Pertua', C.TYDP.ap + ' AP · Pengaruh Senat ' + C.TYDP.pengaruh + '+' + (Td.boleh ? ' · peluang ' + Td.peluang + '%' : ' · ' + Td.sebab), btn('calon:tydp', 'Calonkan', Td.boleh)), 'sn-pilih');
    } else {
      h += kadD('⚖️ Yang di-Pertua Dewan Negara', '<p class="note">Dewan Negara memilih Yang di-Pertua dan Timbalan daripada kalangan Senator (Perkara 56). Calon kerajaan biasanya menang.</p><p class="note">Tiada pemilihan sekarang. Pemilihan dibuka selepas PRU, atau apabila jawatan kosong pada bulan Januari.</p>' +
        senaraiSy([{ ok: SN.kerajaanPusat(S.loadPlayer()), teks: 'Parti dalam kerajaan persekutuan' }, { ok: a.pengaruh >= C.TYDP.pengaruh, teks: 'Timbalan: Pengaruh Senat ' + C.TYDP.pengaruh + '+', nilai: String(a.pengaruh) }, { ok: a.pengaruh >= C.YDP.pengaruh, teks: 'Yang di-Pertua: Pengaruh Senat ' + C.YDP.pengaruh + '+', nilai: String(a.pengaruh) }]));
    }
    return h;
  }
  function kadKabinet(p, k) {
    var R = k.rombak, L = k.lobi, U = C.UNDI, T = C.TUGAS, tw = kadTawaran(p); if (tw) { return tw; }
    if (k.menteri) { return kadD('🎯 Jawatan Kabinet', '<p class="note"><b>' + esc(k.menteri.portfolio) + '</b> · Senator</p>' + meter('KPI Portfolio', k.menteri.kpi) + '<div class="sn-amaran"><span>⚠️ Jawatan Menteri anda bergantung pada kerusi Senat.</span> <span>Jika penggal Senator tamat tanpa dilantik semula, atau anda meletak jawatan Senator, jawatan Menteri juga tamat.</span></div>'); }
    var h = '<p class="note">Senator boleh dilantik menteri tanpa kerusi Parlimen.</p>';
    if (k.jawatan === 'ydp') { return kadD('🎯 Laluan ke Kabinet', h + '<p class="note">' + esc(R.sebab) + '</p>'); }
    h += kotak('Rombakan Kabinet', pc(R.peluang), '<p class="note">PM menilai Senator setiap Julai. Percuma jika dipilih.</p>' + senaraiSy(R.syarat) + (R.sebab ? '<p class="note">' + esc(R.sebab) + '</p>' : ''));
    h += kotak('Lobi sendiri', btn('lobi', 'Buka Lobi', L.boleh, 'btn--gold'), '<p class="note">Sekali setahun. Anda pilih portfolio dan bayar IP serta Dana.</p>' + (L.boleh ? '' : '<p class="note"><b>' + esc(L.sebab) + '</b></p>') + '<p class="note sn-garis"><span>Kesan prestasi Senat kepada peluang lobi:</span> <b>' + tandaP(k.kesanLobi) + '</b> <span>(paling tinggi +10%)</span></p>');
    return kadD('🎯 Laluan ke Kabinet', h) + kadD('Cara menaikkan peluang', '<ul class="sn-sy">' + [['Sokong RUU kerajaan', 'Hubungan +' + U.sokong.hubungan], ['Bahas RUU', 'Pengaruh +' + T.bahas.pengaruh], ['Cadang pindaan', 'Pengaruh +' + U.pinda.pengaruh], ['Hadir Jawatankuasa', 'Pengaruh +' + T.jk.pengaruh]].map(function (x) { return '<li><span>' + x[0] + '</span><b>' + x[1] + '</b></li>'; }).join('') + '</ul>');
  }
  /** Panel mod Dewan Negara (tab Dewan). */
  function panel(p) {
    try {
      var k = SN.keadaan(p); if (!k.aktif) { return ''; }
      var DU = W.NusaDewan_UI, lain = DU && DU.senaraiDewan ? DU.senaraiDewan(p) : [], a = k.a, ydp = k.jawatan === 'ydp', tw = SN.keadaanPM(p).tawaran, h = '';
      if (!lain.some(function (x) { return x.id === dewan; })) { dewan = 'NEGARA'; }
      var perlu = (ydp ? 0 : a.ruu.length) + (k.usul ? 1 : 0) + (a.lanjut ? 1 : 0) + (tw ? 1 : 0);
      if (lain.length) {
        h += '<div class="dw-tukar" role="group" aria-label="Pilih dewan">' + [{ id: 'NEGARA', mendesak: !!perlu }].concat(lain).map(function (x) {
          return '<button type="button" class="btn btn--sm ' + (dewan === x.id ? 'btn--primary' : 'btn--ghost') + '" data-sn="dewan:' + x.id + '" aria-pressed="' + (dewan === x.id) + '">' + (x.id === 'NEGARA' ? '🏛️ Dewan Negara' : x.id === 'RAKYAT' ? '🏛️ Dewan Rakyat' : '🏢 DUN' + (p.negeri ? ' ' + esc(p.negeri) : '')) + (x.mendesak && dewan !== x.id ? ' ❗' : '') + '</button>';
        }).join('') + '</div>';
        if (dewan !== 'NEGARA') { return h + DU.panelTerus(p, dewan); }
      }
      if (a.lanjut) { h += '<section class="card sn-lanjut"><div class="tyt-ev sl-ev"><b>📜 Tawaran penggal kedua</b><small>Terima untuk berkhidmat tiga tahun lagi (penggal terakhir), atau tamatkan.</small><div class="pbg-3" style="justify-content:flex-start;margin-top:6px">' + btn('lanjut:ya', 'Terima penggal kedua', true, 'btn--primary') + btn('lanjut:tidak', 'Tamatkan', true) + '</div></div></section>'; }
      var t = tab || (ydp ? 'ydp' : 'sidang'), LBL = { sidang: '🗳️ Sidang', tugas: '🗣️ Tugas', kabinet: '🎯 Kabinet', ydp: '⚖️ Yang di-Pertua' }, bil = { sidang: ydp ? '' : a.ruu.length || '', tugas: '', ydp: k.usul || (k.pemilihan && (k.pemilihan.ydp.boleh || k.pemilihan.tydp.boleh)) ? '!' : '', kabinet: tw ? '!' : k.rombak.peluang ? k.rombak.peluang + '%' : '' };
      h += '<div class="tn-seg sn-seg" role="tablist" aria-label="Dewan Negara">' + Object.keys(LBL).map(function (id) { return '<button type="button" role="tab" class="tn-seg__b' + (id === t ? ' is-on' : '') + '" aria-selected="' + (id === t) + '" data-sn="tab:' + id + '">' + LBL[id] + (bil[id] ? '<i>' + bil[id] + '</i>' : '') + '</button>'; }).join('') + '</div>';
      h += t === 'tugas' ? kadTugas(k) : t === 'ydp' ? kadYDP(k) : t === 'kabinet' ? kadKabinet(p, k) : (ydp ? kadCarta(p, k) : a.ruu.length ? kadRUU(k) + kadCarta(p, k) : kadCarta(p, k) + kadRUU(k));
      return '<div class="sn-panel">' + h + (W.MyPolitikSelepasUI ? W.MyPolitikSelepasUI.kadLetak(p, 'senat') : '') + '</div>';
    } catch (e) { return ''; }
  }

  /** v14.22, v16.24: surat tawaran jawatan Kabinet (selepas PRU atau rombakan Julai): tab Tindakan dan Dewan › Kabinet. */
  var pilihPf = null, IKON_PF = { 0: '💰', 1: '🚆', 2: '🌾', 3: '🏘️', 4: '🌐', 5: '🏗️', 6: '🛂', 7: '🛡️', 8: '🔬', 9: '👪', 10: '🎓', 11: '🎭', 12: '📡', 13: '🏫', 14: '🤝', 15: '🏭', 16: '🛒', 17: '💻', 18: '🏥', 19: '🧺', 20: '🌴', 21: '🌳', 22: '👷', 23: '📈', 24: '⚽', 25: '⚖️', 26: '🏙️', 27: '🗺️', 28: '🕌', 29: '🛤️' };
  function kadTawaran(p) {
    try {
      var t = SN.keadaanPM(p).tawaran, KB = W.MyPolitikKabinet; if (!t) { return ''; }
      var rombak = t.jenis === 'rombak', tm = t.tahap === 'MENTERI_PENUH' ? 'Menteri' : 'Timbalan Menteri', pr = t.pengirim === 'presiden', a = p.senat && p.senat.aktif, L = C.TAWARAN.lama;
      if (rombak && !SN.aktif(p)) { return ''; }
      if (t.pilihan.indexOf(pilihPf) < 0) { pilihPf = t.pilihan[0]; }
      var tajuk = rombak ? 'Rombakan Kabinet' : t.punca === 'lama' ? 'Pengalaman anda diperlukan' : 'Kami masih perlukan anda';
      var surat = rombak ? 'Prestasi YB di Dewan Negara saya perhatikan. Saya mahu YB menyertai Kabinet.' : (t.tanding ? 'Anda tewas di kawasan, tetapi ' : 'Anda tidak bertanding kali ini, tetapi ') + (t.punca === 'lama' ? t.tahun + ' tahun pengalaman anda terlalu berharga untuk dibiarkan.' : 'kerajaan masih memerlukan pemimpin seperti anda.') + (pr ? ' Saya sudah cadangkan nama anda kepada Perdana Menteri.' : '');
      var h = '<section class="card sn-tawaran"><div class="sn-surat"><small>' + (pr ? 'PRESIDEN PARTI' : 'PERDANA MENTERI') + ' · ' + (rombak ? 'ROMBAKAN JULAI' : 'SELEPAS PRU') + '</small><h2>' + tajuk + '</h2><p>“' + esc(surat) + '”</p></div>';
      if (!rombak && t.punca) {
        h += '<div class="sn-kotak sn-kotak--k"><b>Kenapa anda dipilih</b>' + senaraiSy(t.punca === 'lama' ? [{ ok: true, teks: 'Ahli parti ' + L.tahun + ' tahun ke atas', nilai: t.tahun + ' tahun' }, { ok: true, teks: 'Reputasi ' + L.reputasi + ' ke atas', nilai: String(t.reputasi) }, { ok: true, teks: 'Rekod perkhidmatan', nilai: t.rekod }] : [{ ok: true, teks: 'Jawatan tinggi dalam parti', nilai: t.jawatan }]) + '</div>';
      }
      h += '<h3 class="sn-h3">Pilih satu portfolio</h3><div role="radiogroup" aria-label="Portfolio">' + t.pilihan.map(function (id) {
        var d = KB.cariPortfolio(id), el = { myr: KB.gajiJawatan(p, t.tahap).kasar, ip: KB.TAHAP[t.tahap].elaun.ip }, on = id === pilihPf;
        return '<button type="button" role="radio" aria-checked="' + on + '" class="sn-pf' + (on ? ' is-on' : '') + '" data-sn="tawaran:pilih:' + esc(id) + '"><span aria-hidden="true">' + (IKON_PF[String(id).split('_')[1]] || '🏛️') + '</span><span class="sn-pf__n"><b>' + esc(d ? d.nama : id) + '</b><small>Elaun ' + rm(el.myr) + ' dan ' + el.ip + ' IP sebulan</small></span><em aria-hidden="true">' + (on ? '●' : '○') + '</em></button>';
      }).join('') + '</div>';
      h += '<div class="sn-amaran"><span>⚠️ Jawatan ini bergantung pada kerusi Senat.</span> ' + (rombak && a ? '<span>Penggal anda tamat ' + Math.max(0, a.tamat - (p.tahun * 12 + p.bulan)) + ' bulan lagi.</span>' + (a.penggal === 1 ? ' <span>Capai Hubungan Kerajaan ' + C.LANJUT + '+ untuk ditawarkan penggal kedua.</span>' : '') : '<span>Penggal Senator 3 tahun, maksimum 2 penggal.</span>') + '</div>';
      return h + '<div class="sn-jawab">' + btn('tawaran:ya', rombak ? 'Terima lantikan' : 'Terima: jadi Senator dan ' + tm, true, 'btn--gold') + btn('tawaran:tidak', rombak ? 'Tolak (Hubungan ' + String(C.ROMBAK.tolak).replace('-', '−') + ')' : 'Tolak (Reputasi +1)', true) + '</div><p class="note">Tawaran luput selepas 2 bulan.</p></section>';
    } catch (e) { return ''; }
  }
  /** Profil: syarat dan peluang tawaran selepas PRU. */
  function kadSyarat(p) {
    var x = SN.semakTawaran(p);
    return '<details class="sn-lipat"' + (x.peluang ? ' open' : '') + '><summary><b>📜 Tawaran selepas PRU</b>' + (x.peluang ? pc(x.peluang) : '<span class="note">Belum layak</span>') + '</summary><p class="note">Jika anda kalah atau tidak bertanding, parti boleh menawarkan kerusi Senator dan jawatan dalam Kabinet.</p><h3 class="sn-h3">Syarat asas</h3>' + senaraiSy(x.asas) + '<h3 class="sn-h3">Dan salah satu daripada ini</h3>' +
      kotak('Jawatan tinggi', x.jawatan.ok ? pc(x.jawatan.peluang) : '<span class="note">Belum</span>', '<p class="note">' + (x.jawatan.ok ? esc(x.jawatan.nama) : 'Naib Presiden ke atas, atau Ketua Sayap peringkat Pusat') + '</p>', x.jawatan.ok ? 'is-ok' : '') +
      kotak('Pengalaman lama', x.lama.ok ? pc(x.lama.peluang) : '<span class="note">Belum</span>', '<p class="note">Untuk ahli lama yang pernah memimpin</p>' + senaraiSy(x.lama.syarat), x.lama.ok ? 'is-ok' : '') +
      '<p class="note"><span>Peluang ini dikira sekali selepas setiap PRU.</span> <span>Timbalan Presiden ke atas ditawarkan jawatan Menteri; yang lain Timbalan Menteri.</span></p></details>';
  }
  var pilihKuota = null;
  /** v14.22: kuota Senator lantikan (PM pemain, tab Tindakan › Kerajaan). */
  function kadKuota(p) {
    try {
      var x = SN.keadaanPM(p), q = x.kuota, kp = x.komposisi; if (!x.pm) { return ''; }
      var h = '<section class="card sn-kuota"><h2 class="card__title" style="margin:0 0 4px">🏛️ Kuota Senator Lantikan</h2>';
      h += '<p class="note" style="margin:0 0 2px">Komposisi Dewan Negara: ' + kp.kerajaan + ' kerajaan · ' + kp.lain + ' lain-lain (majoriti ' + kp.majoriti + ').' + (kp.ada ? '' : ' Tanpa majoriti, RUU kerajaan berpeluang ' + Math.round(C.TANGGUH_RUU * 100) + '% ditangguh.') + '</p><div class="sn-kerusi"><i style="width:' + Math.round(kp.kerajaan / C.KERUSI * 100) + '%"></i></div>';
      if (!q) { return h + '<p class="note">Tiada kekosongan sekarang. Kekosongan Senator lantikan dibuka setiap Januari dan Julai.</p></section>'; }
      if (!pilihKuota || pilihKuota.i !== q.i) { pilihKuota = { i: q.i, parti: q.n, rakan: 0, ngo: 0 }; }
      var K = C.KUOTA, jum = pilihKuota.parti + pilihKuota.rakan + pilihKuota.ngo;
      h += '<p class="note">' + q.n + ' kekosongan Senator lantikan. Agihkan sebelum bulan depan.</p>';
      [['parti', 'Parti anda', 'Setiap kerusi: Sokongan perwakilan +' + K.parti], ['rakan', 'Rakan gabungan', 'Setiap kerusi: Hubungan gabungan +' + K.rakan], ['ngo', 'Tokoh masyarakat / NGO', 'Setiap kerusi: Reputasi +' + K.ngo]].forEach(function (r) {
        h += '<div class="sn-q"><div><b>' + r[1] + '</b><small>' + r[2] + '</small></div><div class="sn-st">' + btn('kuota:-:' + r[0], '−', pilihKuota[r[0]] > 0) + '<span>' + pilihKuota[r[0]] + '</span>' + btn('kuota:+:' + r[0], '+', jum < q.n) + '</div></div>';
      });
      return h + '<div style="text-align:right;margin-top:6px">' + btn('kuota:sahkan', 'Sahkan lantikan (' + jum + '/' + q.n + ')', jum === q.n, 'btn--gold') + '</div></section>';
    } catch (e) { return ''; }
  }

  /** Pengesahan sebelum bertanding kerusi Parlimen (dipanggil oleh js/pru-ui.js). Pulang true untuk teruskan. */
  async function sahkanBertanding() {
    var p = S.loadPlayer(); if (!(p && p.senat && p.senat.aktif && p.senat.aktif.sumber !== 'sbn')) { return true; }
    var M = UI().modal; if (!M) { return true; }
    var v = await M({ tajuk: '⚠️ Anda Senator', isi: '<p>Seseorang tidak boleh menjadi ahli kedua-dua Dewan Parlimen (Perkara 49). Untuk bertanding kerusi Parlimen, anda perlu <b>meletak jawatan Senator sebelum penamaan calon</b>. Jika kalah, kerusi Senat tidak dikembalikan.</p>',
      butang: [{ label: 'Kekal Senator', nilai: false }, { label: 'Letak jawatan Senator dan bertanding', nilai: true, kelas: 'btn--gold' }] });
    if (!v) { return false; }
    var r = SN.letakUntukBertanding(); if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    return !!r.ok;
  }

  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-sn]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-sn'), x = a.split(':');
    if (x[0] === 'mohon') { lapor(SN.mohon(x[1])); return; }
    if (x[0] === 'undi') { lapor(SN.undi(x[1], x[2])); return; }
    if (x[0] === 'tugas') { lapor(SN.tugas(x[1])); return; }
    if (x[0] === 'lanjut') { lapor(SN.terimaLanjut(x[1] === 'ya')); return; }
    if (x[0] === 'tab') { tab = x[1]; if (UI().render) { UI().render(); } var on = W.document.querySelector('.sn-seg .is-on'); if (on) { on.parentNode.scrollLeft = on.offsetLeft - on.parentNode.offsetLeft - 60; } return; }
    if (x[0] === 'dewan') { dewan = x[1]; if (UI().render) { UI().render(); } return; }
    if (x[0] === 'tawaran' && x[1] === 'pilih') { pilihPf = x[2]; if (UI().render) { UI().render(); } return; }
    if (x[0] === 'tawaran') { lapor(SN.jawabTawaran(x[1] === 'ya', { portfolio: pilihPf })); return; }
    if (x[0] === 'lobi') { lapor(SN.bukaLobi()); return; }
    if (x[0] === 'calon') { lapor(SN.calonkan(x[1])); return; }
    if (x[0] === 'ydp') { lapor(SN.tugasYDP(x[1])); return; }
    if (x[0] === 'usul') { lapor(SN.putusUsul(x[1])); return; }
    if (x[0] === 'mtugas') { lapor(SN.tugasMenteri(x[1])); return; }
    if (x[0] === 'kuota' && pilihKuota) {
      if (x[1] === 'sahkan') { var r = SN.agihKuota(pilihKuota.parti, pilihKuota.rakan, pilihKuota.ngo); if (r.ok) { pilihKuota = null; } lapor(r); return; }
      pilihKuota[x[2]] = Math.max(0, pilihKuota[x[2]] + (x[1] === '+' ? 1 : -1)); if (UI().render) { UI().render(); }
    }
  });
  W.MyPolitikSenatUI = { tab: function (t) { if (t !== undefined) { tab = t; } return tab; }, kad: kad, panel: panel, sahkanBertanding: sahkanBertanding, kadTawaran: kadTawaran, kadKuota: kadKuota };
})(window);
/* js/keluarga.js */
;/* ==========================================================================
   Nusa Politik — js/keluarga.js   (v14.18, Dinasti Politik, mockup dipersetujui)
   Keluarga dan Dinasti Politik.
     - Berkahwin (umur 21 hingga 60, 2 AP, RM 30,000, Reputasi +2). Pasangan ialah NPC.
     - Anak: peluang 35% setahun (ibu berumur 45 ke bawah), maksimum 5 anak.
     - Bimbing anak (1 AP, sekali sebulan bagi setiap anak, umur 10+): Minat Politik +5.
     - Daftar sayap (umur 18+, Minat 30+): anak naik jawatan sayap sendiri pada tahun pemilihan parti sahaja (sekali sepenggal; v14.45,
       dahulu setiap Januari)
       (AJK Cawangan, Naib Ketua Cawangan, Ketua Cawangan, AJK Bahagian).
     - Risiko nepotisme: anak naik jawatan ketika anda memegang jawatan Pusat = 30% Reputasi -3.
     - Waris: apabila kerjaya tamat, anak 21+ boleh meneruskan permainan (atau 2 calon dijana jika tiada).
       Warisan separa: parti dan bahagian sama, Reputasi 30 + 25%, dana 25%, jawatan sayap anak sendiri,
       label Anak Tokoh 5 tahun (kekuatan pemilihan cawangan dan bahagian +5; 10% setahun tuduhan nepotisme).
     - Pokok Dinasti: rekod setiap generasi dan Skor Dinasti.
   v14.64 (mockup dipersetujui, "tak puas hati dengan subtab family"): subtab sendiri 👪 Keluarga;
     pasangan berlatar (suri rumah / ahli perniagaan / aktivis NGO / profesional, pilih 1 daripada 2 calon), makan malam & kempen pasangan;
     Keharmonian 0-100 (berkait Stres, skandal, cerai); Masa bersama anak (1 AP sebulan untuk semua anak, pilih fokus) menggantikan Bimbing;
     anak bersifat, Pendidikan, laluan & kerjaya pada umur 23, Kesediaan waris; 8 peristiwa keluarga; belanja rumah tangga ikut gaya hidup;
     anak sebagai Pegawai Khas & sokong kempen anak (risiko nepotisme).
   v14.77 (mockup dipersetujui, "Expand family"): A tangga anak hingga Ketua Sayap Bahagian, serah kerusi DUN kepada anak (PRU), anak berpaling tadah;
     B menantu (besan politik / peniaga / profesional) dan cucu (generasi ketiga); C pasangan sertai sayap, Yayasan kebajikan (PM / TPM / MB);
     D ibu bapa (menua, wafat) dan adik-beradik (kontraktor, guru, penjawat awam, ahli politik); E rumah, isytihar harta, amanah keluarga (100% kepada waris);
     F 7 peristiwa baharu; G wawancara keluarga, kempen digital anak influencer, risiko bercuti ketika banjir.
   ANDAIAN: semua angka ialah angka permainan.
   State: p.keluarga = { kaum, pasangan:{nama,j,lahir,tahun}|null, anak:[{id,nama,j,lahir,minat,sayap,sayapTahun,aras,bimbing}], tahunProses }
          p.dinasti  = { nama, generasi:[{gen,nama,j,dari,hingga,jawatan,kerajaan,menang,sebab,umur,skor}], tahunMula, umurMula, anakTokohHingga }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKeluarga = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function Dt() { return modul('MyPolitikData', 'data.js'); }
  function SY() { return modul('MyPolitikSayap', 'sayap.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function HY() { return modul('MyPolitikHayat', 'hayat.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return o === undefined || o === null ? o : JSON.parse(JSON.stringify(o)); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }
  /** Penjana rawak berbenih (calon waris dijana secara deterministik). */
  function benih(s) { var h = 2166136261, gm = S() && S().garam ? S().garam() : ''; s = String(s) + (gm ? '~' + gm : ''); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }

  var CONFIG = {
    /* v16.58 (baris 193): skala majlis dan notis kelahiran */
    MAJLIS: { tertutup: { nama: 'Nikah tertutup', ikon: '🤫', myr: 5000, senyap: true }, akad: { nama: 'Akad nikah sahaja', ikon: '📜', myr: 30000 }, kampung: { nama: 'Kenduri kampung', ikon: '🎪', myr: 45000, akar: 3 }, besar: { nama: 'Majlis besar', ikon: '🏨', myr: 90000, reputasi: 2, kritik: 0.25, imej: 3 } },
    LAHIR: { ap: 2, cuti: 6, kerja: -3 },
    KAHWIN: { umurMin: 21, umurMaks: 60, ap: 2, myr: 30000, reputasi: 2 },
    /* v16.46 (baris 157): poligami dengan kebenaran Mahkamah Syariah; v16.97 (baris 344): sehingga empat isteri; setiap permohonan lebih mahal dan lebih sukar */
    POLIGAMI: { umurMaks: 65, ap: 3, myr: 60000, harmoniMin: 60, asas: 0.35, tolakKos: 0.2, tunggu: 12, tahap: [null, { myr: 60000, asas: 0.35, reputasi: -4 }, { myr: 90000, asas: 0.3, reputasi: -6 }, { myr: 120000, asas: 0.25, reputasi: -8 }], lulus: { harmoni: -25, reputasi: -4, imej: 8, akar: -2 }, tolak: { harmoni: -12, reputasi: -2, imej: 4 } },
    ANAK: { peluang: 0.35, cuba: 0.7, maks: 5, ibuMaks: 45 },
    BIMBING: { ap: 1, minat: 5, umurMin: 10 },
    DAFTAR: { umur: 18, minat: 30 },
    NAIK: { asas: 0.25, nepotisme: 0.30, pangkatTinggi: 8, reputasi: -3 },
    WARIS: { umur: 21, reputasiAsas: 30, reputasiKadar: 0.25, danaKadar: 0.25, ipAras: 15, tokohTahun: 5, tokohBonus: 5, tokohNepotisme: 0.10, asetKadar: 0.5, ipKadar: 0.1, ipMaks: 100, skandal: { rep: -10, tahun: 5 } },   // v16.67 (baris 192)
    TAHUN_MULA: 2026,
    /* v14.64 */
    HARMONI: { awal: 70, apHabis: -2, stres: 60, stresTurun: -1, tinggi: 70, pulih: 1, rendah: 30, stresNaik: 3, skandal: 0.10, skandalRep: -4, cerai: 15, ceraiBulan: 3, ceraiRep: -6, ceraiDana: 0.2, selepasCerai: 40, cuti: 15 },
    LATAR: {
      suri: { ikon: '🏠', nama: 'Suri rumah', harmoni: 1, belanja: 0.9 },
      peniaga: { ikon: '💼', nama: 'Ahli perniagaan', myr: 800, sprm: 1 },
      aktivis: { ikon: '🤝', nama: 'Aktivis NGO', akarUmbi: 1, kempen: 5 },
      profesional: { ikon: '🩺', nama: 'Profesional', rep6: 1, stres: -1 }
    },
    MAKAN: { ap: 1, myr: 300, harmoni: 6 },
    KEMPEN_PASANGAN: { mata: 3, vs: 2, harmoni: -5 },
    MASA: { ap: 1, harmoni: 3, minat: 4, didik: 5, umurMin: 6 },
    BELANJA: { asas: 600, pasangan: 200, anak: 250, umurAnak: 23, gaya: { sederhana: 1, selesa: 1.5, mewah: 2.5 }, harmoniGaya: { sederhana: 0, selesa: 1, mewah: 2 }, mewahRep: -1, mewahSprm: 1 },
    PERISTIWA: { setiap: 6, peluang: 0.5, luput: 2, abai: -5 },
    PEGAWAI: { umur: 21, pangkat: 7, gaji: 1500, ap: 1, minat: 2, nepotisme: 0.05, rep: -3 },
    SOKONG: { ap: 2, myr: 3000, peluang: 0.15 },
    SIFAT: ['rajin', 'memberontak', 'influencer', 'peramah'],
    KERJAYA_UMUR: 23, UNI: { umur: 18, didik: 50 },
    /* v14.77 */
    SERAH: { arasMin: 4, umur: 21, pilih: 0.45, rep: -2, akarRisiko: 0.25, akar: -3,
      /* v15.12 (mockup v15.12-serah): semua anak 21+; risiko dinasti ikut asas parti */
      tahap: { A: { rep: -2, akarRisiko: 0.25, akar: -3, pilih: 0 }, B: { rep: -3, akarRisiko: 0.45, akar: -4, pilih: -0.10 }, C: { rep: -4, akarRisiko: 0.65, akar: -5, pilih: -0.20, imejRisiko: 0.3, imej: 2 } } },
    TADAH: { minat: 40, ajk: -3 },
    MENANTU: { umur: 24, ap: 1, myr: 10000, besan: { ajk: 5, bonus: 3, jatuh: 0.04, rep: -3 }, peniaga: { myr: 1250, sprm: 2 }, profesional: { harmoni: 8 } },
    CUCU: { peluang: 0.3, maks: 4, umurMaks: 45 },
    PASANGAN_SAYAP: { minat: 40 },
    YAYASAN: { myr: 50000, akar: 2, risiko: 0.05, integriti: 50, sprm: 8, tahap: ['MENTERI_BESAR', 'TIMBALAN_PM', 'PERDANA_MENTERI'] },
    IBUBAPA: { bezaMin: 24, bezaMaks: 34, mati: 70, kadar: 0.012, ap: -2, akar: 2, maks: 88 },
    SAUDARA: { min: 1, maks: 4, kerjaya: ['kontraktor', 'guru', 'penjawat', 'politik'], guruMaks: 2 },
    RUMAH: { teres: { myr: 300000, belanja: 0.85, harmoni: 0 }, banglo: { myr: 800000, belanja: 0.8, harmoni: 1 } },
    ISYTIHAR: { integriti: 3, tahun: 5 },
    AMANAH: [10000, 50000], AMANAH_MIN: 100, AMANAH_KELUAR: { penalti: 0.2 },   // v14.81: keluarkan amanah sekali setahun, penalti 20%
    WAWANCARA: { ap: 1, bulan: 6, tinggi: 70, rendah: 40, repT: 2, repS: 1, repR: -2, gosip: 0.5 },
    DIGITAL: { umur: 18, vs: 2, tular: 0.2, rep: -2 },
    BANJIR: { peluang: 0.1, rep: -3, akar: -3 },
    MODAL: { myr: 30000, pulang: 0.5, dividen: 6000 }
  };
  /* v14.64: peristiwa keluarga (2 pilihan). syarat: semak(p, k) -> anak sasaran / true / null. */
  var PERISTIWA = [
    { kod: 'sakit', tajuk: '🤒 {anak} demam panas ketika anda sibuk berpolitik', syarat: function (p, k) { return anakUmur(p, k, 0, 11); },
      a: { label: 'Pulang ke rumah', kesan: { ap: -2, harmoni: 8 } }, b: { label: 'Teruskan kerja politik', kesan: { harmoni: -8, stres: 3 } } },
    { kod: 'kahwinAnak', tajuk: '💒 Majlis perkahwinan {anak}', syarat: function (p, k) { return anakUmur(p, k, 24, 99, function (a) { return !a.kahwin; }); },
      a: { label: 'Besar-besaran (jemput semua pemimpin)', kesan: { myr: -25000, reputasi: 2, akarUmbi: 3, sprm: 3, kahwin: true } }, b: { label: 'Sederhana', kesan: { myr: -6000, harmoni: 5, kahwin: true } } },
    { kod: 'tular', tajuk: '📱 {anak} tular di media sosial', syarat: function (p, k) { return anakUmur(p, k, 14, 99, function (a) { return a.sifat === 'influencer' || a.sifat === 'memberontak'; }); },
      a: { label: 'Pertahankan anak', kesan: { harmoni: 5, reputasi: -3 } }, b: { label: 'Minta maaf secara terbuka', kesan: { reputasi: 1, harmoni: -6 } } },
    { kod: 'saham', tajuk: '📈 Pasangan ditawarkan saham syarikat kontraktor kerajaan', syarat: function (p, k) { return !!k.pasangan; },
      a: { label: 'Terima saham', kesan: { myr: 20000, sprm: 12 } }, b: { label: 'Tolak (elak konflik kepentingan)', kesan: { reputasi: 1 } } },
    { kod: 'ibuBapa', tajuk: '🧓 {ortu} uzur dan perlu rawatan', syarat: function (p, k) { var b = k.ibubapa || {}, z = ['ayah', 'ibu'].filter(function (q) { return b[q] && b[q].hidup && (parseInt(p.tahun, 10) || 0) - b[q].lahir >= 70; })[0]; return z ? { ortu: z } : null; },   // v15.11
      a: { label: 'Tanggung kos rawatan (RM 5,000)', kesan: { myr: -5000, harmoni: 4, rawat: true } }, b: { label: 'Biarkan adik-beradik uruskan', kesan: { harmoni: -5, abai: true } } },
    { kod: 'rumahTerbuka', tajuk: '🎉 Rumah terbuka {perayaan}', syarat: function () { return true; },
      a: { label: 'Besar-besaran untuk orang ramai', kesan: { myr: -8000, akarUmbi: 4, ip: 5 } }, b: { label: 'Keluarga sahaja', kesan: { harmoni: 5 } } },
    { kod: 'biasiswa', tajuk: '🎓 {anak} ditawarkan biasiswa ke luar negara', syarat: function (p, k) { return anakUmur(p, k, 17, 19, function (a) { return (a.didik || 0) >= 60 && !a.biasiswa; }); },
      a: { label: 'Lepaskan ke luar negara', kesan: { didik: 15, minat: -10, biasiswa: true } }, b: { label: 'Belajar dalam negara', kesan: { didik: 5, minat: 5, biasiswa: true } } },
    { kod: 'ulangTahun', tajuk: '💐 Ulang tahun perkahwinan', syarat: function (p, k) { return !!k.pasangan; },
      a: { label: 'Raikan bersama', kesan: { myr: -3000, harmoni: 10 } }, b: { label: 'Tangguh kerana sibuk', kesan: { harmoni: -10 } } },
    /* v14.77 */
    { kod: 'tahan', tajuk: '👮 {anak} ditahan polis kerana memandu laju', syarat: function (p, k) { return anakUmur(p, k, 16, 30); },
      a: { label: 'Biar undang-undang berjalan', kesan: { reputasi: 2, harmoni: -6 } }, b: { label: 'Guna pengaruh untuk melepaskannya', kesan: { harmoni: 4, reputasi: -1, sprm: 8 } } },
    { kod: 'kaumLain', tajuk: '🌏 {anak} mahu berkahwin dengan pasangan berlainan kaum', syarat: function (p, k) { return anakUmur(p, k, 24, 99, function (a) { return !a.kahwin; }); },
      a: { label: 'Restui perkahwinan', kesan: { harmoni: 6, reputasi: 1, kahwin: true, kaumLain: true } }, b: { label: 'Bantah', kesan: { harmoni: -10, minat: -5 } } },
    { kod: 'cucu', tajuk: '🍼 Cucu pertama anda lahir', syarat: function (p, k) { return !!k.cucuBaru; },
      a: { label: 'Majlis kesyukuran besar', kesan: { myr: -5000, akarUmbi: 2, cucu: true } }, b: { label: 'Keluarga sahaja', kesan: { harmoni: 4, cucu: true } } },
    { kod: 'sakitPasangan', tajuk: '🏥 Pasangan anda dimasukkan ke hospital', syarat: function (p, k) { return !!k.pasangan; },
      a: { label: 'Temani di hospital', kesan: { ap: -2, harmoni: 8 } }, b: { label: 'Upah jururawat, teruskan kerja', kesan: { myr: -4000, harmoni: -6 } } },
    { kod: 'modal', tajuk: '💸 {anak} meminta modal perniagaan', syarat: function (p, k) { return anakUmur(p, k, 23, 99, function (a) { return a.kerjaya === 'peniaga' && !a.modal; }); },
      a: { label: 'Beri RM 30,000', kesan: { myr: -30000, harmoni: 5, modal: true } }, b: { label: 'Tolak', kesan: { harmoni: -5 } } },
    { kod: 'projek', tajuk: '🏗️ {saudara} (kontraktor) meminta projek kerajaan', syarat: function (p, k) { var x = (k.saudara || []).filter(function (z) { return z.kerjaya === 'kontraktor' && !z.jarak && !z.pengkritik; })[0]; return x && (kerajaan(p) || pangkatPemain(p) >= 7) ? { sid: x.id } : null; },   // v15.11: isytihar jarak
      a: { label: 'Beri projek', kesan: { myr: 10000, sprm: 10, hubS: 8 } }, b: { label: 'Tolak (elak konflik kepentingan)', kesan: { harmoni: -3, hubS: -8 } } },
    /* v15.11 */
    { kod: 'pinjam', tajuk: '💸 {saudara} meminta pinjaman RM 5,000', syarat: function (p, k) { var c = (k.saudara || []).filter(function (z) { return !z.tua && !z.pengkritik; }); return c.length ? { sid: c[Math.floor(benih('pinjam|' + idx(p))() * c.length)].id } : null; },
      a: { label: 'Beri pinjaman', kesan: { myr: -5000, hubS: 10 } }, b: { label: 'Tolak', kesan: { hubS: -12, harmoni: -2 } } },
    { kod: 'siasat', tajuk: '🗞️ {saudara} (penjawat awam) disiasat atas salah guna kuasa', syarat: function (p, k) { var x = (k.saudara || []).filter(function (z) { return z.kerjaya === 'penjawat' && !z.pengkritik; })[0]; return x ? { sid: x.id } : null; },
      a: { label: 'Jauhkan diri', kesan: { reputasi: 1, hubS: -15 } }, b: { label: 'Pertahankan', kesan: { reputasi: -2, hubS: 10, sprm: 3 } } },
    { kod: 'tadah', tajuk: '⚠️ {anak} mahu menyertai parti lawan', syarat: function (p, k) { return anakUmur(p, k, 18, 99, function (a) { return a.sifat === 'memberontak' && a.sayap && a.minat >= CONFIG.TADAH.minat && !a.wakil; }); },
      a: { label: 'Pujuk supaya kekal', kesan: { ap: -2, harmoni: -5 } }, b: { label: 'Restui keputusannya', kesan: { harmoni: 5, reputasi: 1, ajk: -3, tadah: true } } }
  ];
  var PERAYAAN = { melayu: 'Hari Raya', cina: 'Tahun Baru Cina', india: 'Deepavali', dayak: 'Gawai', kdm: 'Kaamatan' };
  var ARAS = [null, 'sayap_ajk_cawangan_', 'sayap_naib_cawangan_', 'sayap_cawangan_', 'sayap_ajk_bahagian_', 'sayap_bahagian_'];   // v14.77: + Ketua Sayap Bahagian
  var INDUK = [null, 'ajk_cawangan', 'ketua_cawangan', 'ajk_bahagian'];   // v15.14: jawatan anak / pasangan dalam Dewan Induk

  function umurPemain(p) { var H = HY(); return H && H.umurSemasa ? H.umurSemasa(p) : 30; }
  function jantinaPemain(p) { var j = String((p && p.demografik && p.demografik.jantina) || 'L'); return /^p/i.test(j) ? 'P' : 'L'; }
  /* ---------- v16.97: agama dan senarai isteri (pasangan, pasangan2, pasangan3, pasangan4) ---------- */
  var SLOT_I = ['pasangan', 'pasangan2', 'pasangan3', 'pasangan4'], AGAMA_KAUM = { melayu: 'islam', cina: 'buddha', india: 'hindu', dayak: 'kristian', kdm: 'kristian' };
  function agama(p) { var kk = (p.keluarga && p.keluarga.kaum) || kaumKeluarga(p); return kk === 'melayu' && !bukanMelayu(p) ? 'islam' : p.agama || AGAMA_KAUM[kk] || 'lain'; }
  /** v17.00 (baris 365): agama selain Islam dipilih semasa mendaftar dan nama tanpa bin / binti: bukan keluarga Melayu walaupun partinya majoriti Melayu. */
  function bukanMelayu(p) { return !!(p && p.agama && p.agama !== 'islam' && p.kaum !== 'melayu' && !/\b(bin|binti|bt|bte)\b/i.test(String(p.nama || ''))); }
  function isteri(k) { return SLOT_I.map(function (s) { return k[s]; }).filter(Boolean); }
  function puratakan(l) { return Math.round(l.reduce(function (a, x) { return a + x.h; }, 0) / l.length); }
  function purata(k) { var l = isteri(k); if (l.length > 1) { k.harmoni = puratakan(l); } return k; }
  function susunIsteri(k, l) { SLOT_I.forEach(function (s, i) { k[s] = l[i] || null; }); }
  function anakIsteri(k, w) { return k.anak.filter(function (a) { return !a.meninggal && (a.ibu ? a.ibu === w.nama : w === k.pasangan); }); }
  function buangIsteri(k, w) { if (w === k.pasangan) { k.anak.forEach(function (a) { a.ibu = a.ibu || w.nama; }); } susunIsteri(k, isteri(k).filter(function (x) { return x !== w; })); }
  function tambahIsteri(k, w) { var l = isteri(k); if (l.length >= 4) { return false; } susunIsteri(k, l.concat([w])); return true; }
  function getK(p) {
    var k = p && p.keluarga && typeof p.keluarga === 'object' ? salin(p.keluarga) : {}; k.pasangan = k.pasangan || null; k.anak = Array.isArray(k.anak) ? k.anak : [];
    /* v14.64: medan baharu (simpanan lama dilengkapkan secara berbenih) */
    if (k.kaum === 'melayu' && bukanMelayu(p)) { k.kaum = kaumKeluarga(p); }   // v17.00
    k.harmoni = isFinite(Number(k.harmoni)) && k.harmoni !== null && k.harmoni !== undefined ? clamp(Math.round(Number(k.harmoni)), 0, 100) : CONFIG.HARMONI.awal;
    k.gaya = CONFIG.BELANJA.gaya[k.gaya] ? k.gaya : 'sederhana';
    var lIs = isteri(k); if (lIs.length > 1) { lIs.forEach(function (x) { x.h = isFinite(Number(x.h)) && x.h !== null && x.h !== undefined ? clamp(Number(x.h), 0, 100) : k.harmoni; }); var bzH = k.harmoni - puratakan(lIs); if (bzH) { lIs.forEach(function (x) { x.h = clamp(x.h + bzH, 0, 100); }); } }   // v16.97
    if (k.pasangan && !CONFIG.LATAR[k.pasangan.latar]) { var rl = benih('latar|' + k.pasangan.nama), L = Object.keys(CONFIG.LATAR); k.pasangan.latar = L[Math.floor(rl() * L.length)]; }
    k.anak.forEach(function (a) {
      var ra = benih('anak|' + a.id + '|' + a.nama);
      if (CONFIG.SIFAT.indexOf(a.sifat) < 0) { a.sifat = CONFIG.SIFAT[Math.floor(ra() * CONFIG.SIFAT.length)]; }
      if (!isFinite(Number(a.didik)) || a.didik === null || a.didik === undefined) { a.didik = clamp(Math.round(20 + Math.max(0, (parseInt(p && p.tahun, 10) || 0) - a.lahir) * 2.5 + ra() * 20), 0, 90); }
      a.laluan = a.laluan && typeof a.laluan === 'object' ? a.laluan : { perniagaan: 0, masyarakat: 0 };
      a.cucu = Array.isArray(a.cucu) ? a.cucu : [];
    });
    selarasBapaKeturunan(k.pasangan); k.anak.forEach(function (a) { selarasBapaKeturunan(a.menantu); });   // v15.07: "Sharifah X binti Jamal" -> "binti Syed Jamal"
    try { selarasGelaranAnak(p, k); } catch (eS) { if (typeof console !== "undefined" && globalThis.__DBG) { console.log(eS); } }   // v15.07
    betulTunku(k.anak); betulTunku(k.saudara); betulTunku(k.arwah); if (k.ibubapa) { betulTunku([k.ibubapa.ayah, k.ibubapa.ibu]); }
    if (p) { selarasAnakDayak(p, k); selarasCucu(p, k); lengkapBesar(p, k); selarasWarisLama(p, k); lengkapSaudara(p, k); kerjayaIbuBapa(p, k); }   // v14.77: ibu bapa dan adik-beradik (berbenih); v15.11: nama, hubungan
    k.amanah = Number(k.amanah) || 0;
    return k;
  }
  function getDn(p) { var d = p && p.dinasti && typeof p.dinasti === 'object' ? salin(p.dinasti) : {}; d.generasi = Array.isArray(d.generasi) ? d.generasi : []; return d; }
  function umurAnak(p, a) { return (parseInt(p.tahun, 10) || 0) - a.lahir; }

  /* ---------- Nama keluarga ---------- */
  function kaumKeluarga(p) {
    var n = String(p.nama || ''); if (/^(melayu|cina|india|dayak|kdm)$/.test(p.kaum || '')) { return p.kaum; }   // v16.78 (baris 314): dipilih semasa mendaftar
    if (/\b(bin|binti|bt|bte)\b/i.test(n)) { return 'melayu'; }
    if (/\ba\/[lp]\b/i.test(n)) { return 'india'; }
    if (/\sanak\s/i.test(n)) { return 'dayak'; }   // v17.00 (baris 353)
    var bm = bukanMelayu(p), ng = String(p.negeri || ''); if (bm) { if (p.agama === 'hindu') { return 'india'; } if (/^sabah$/i.test(ng)) { return p.agama === 'buddha' ? 'cina' : 'kdm'; } if (/^sarawak$/i.test(ng)) { return p.agama === 'buddha' ? 'cina' : 'dayak'; } }   // v17.00 (baris 365)
    var D = Dt(), w = D && D.KAUM_PARTI ? D.KAUM_PARTI[p.parti] : null, m = null, t = -1;
    if (w) { Object.keys(w).forEach(function (k) { if (w[k] > t && !(bm && k === 'melayu')) { t = w[k]; m = k; } }); }
    return m || (bm ? 'cina' : 'melayu');
  }
  function bersih(n) { return String(n || '').replace(/^(?:(?:Tun|Tan Sri|Puan Sri|Toh Puan|Pehin Sri|(?:Datuk|Dato'?|Datin) (?:Seri Utama|Seri Diraja|Sri Diraja|Seri Panglima|Seri|Sri|Wira|Pahlawan|Indera|Setia|Patinggi|Amar|Paduka)|Datuk|Dato'|Datin Paduka|Datin)(?:\s+|$)|(?:(?:Dr|Ir|Ts|Ar|Sr|Gs|TPr)\.\s*)+)/i, '').trim(); }
  /** v17.37 (baris 468): nama yang rosak kerana "Tun" dibuang daripada "Tunku" ("Tunku ku ku Aleesya"). */
  function betulTunku(l) { (l || []).forEach(function (x) { if (x && typeof x.nama === 'string' && /(^|\s)(Tun)?ku\s+ku\s/.test(x.nama)) { x.nama = x.nama.replace(/(^|\s)(?:Tun)?ku(?:\s+ku)+(?=\s)/g, '$1Tunku'); } }); }
  function namaDiri(n) { return bersih(n).split(/\s+(bin|binti|bt|bte|a\/l|a\/p|anak)\s+/i)[0]; }   // v17.00 (baris 353, 360): "anak" (Dayak)
  /** v17.00 (baris 360): anak keluarga Dayak menggunakan nama bapa sebenar, bukan nama rawak. Hanya anak yang lahir dalam perkahwinan semasa. */
  function selarasAnakDayak(p, k) {
    if ((k.kaum || kaumKeluarga(p)) !== 'dayak' || !k.pasangan) { return; } var b = namaBapa(p, k), mula = Number(k.pasangan.tahun) || 0;
    k.anak.forEach(function (a) { var m = /^(.+?)\s+anak\s+(.+)$/i.exec(String(a.nama || '')); if (m && !a.angkat && (jantinaPemain(p) === 'L' || Number(a.lahir) >= mula) && m[2] !== b) { a.nama = m[1] + ' anak ' + b; } });
  }
  function namaBapa(p, k) { return jantinaPemain(p) === 'L' ? namaDiri(p.nama) : (k.pasangan ? namaDiri(k.pasangan.nama) : namaDiri(p.nama)); }
  function janaNama(r, j, kaum, umur) { var D = Dt(); try { return D && D.janaNama ? D.janaNama(r, j, null, { etnik: kaum, polos: true, umur: isFinite(Number(umur)) && umur !== null && umur !== undefined ? Number(umur) : undefined }) : (j === 'L' ? 'Ahmad' : 'Aminah'); } catch (e) { return j === 'L' ? 'Ahmad' : 'Aminah'; } }
  /** Nama anak mengikut adat penamaan keluarga (bin/binti, a/l, nama keluarga Cina). */
  /* v14.93: gelaran keturunan (js/kerabat.js): anak (Tengku / Megat / Puteri ...) dan bapa ("bin Tengku Hamzah") */
  function KRm() { return modul('MyPolitikKerabat', 'kerabat.js'); }
  function bapaPenuh(p, k) { var b = namaBapa(p, k), KR = KRm(), g = KR ? KR.gelaranBapa(p, k) : ''; return g && b.indexOf(g + ' ') !== 0 ? g + ' ' + b : b; }
  /** v15.07: nama keturunan dijana generator lama tanpa gelaran bapa ("Sharifah Najwa binti Jamal"): tambah gelaran bapa (Sharifah→Syed, Puteri→Megat, Dayang→Abang, lain sama). Nama ditukar pemain tidak diubah. */
  var BAPA_KETURUNAN = { Sharifah: 'Syed', Syed: 'Syed', Puteri: 'Megat', Megat: 'Megat', Dayang: 'Abang', Abang: 'Abang', Tengku: 'Tengku', Tunku: 'Tunku', Raja: 'Raja', Engku: 'Engku', Wan: 'Wan', Nik: 'Nik', Pengiran: 'Pengiran' };
  function selarasBapaKeturunan(o) {
    if (!o || o.namaDitukar || o.ditukar || typeof o.nama !== 'string') { return; }
    var m = /^(\S+)\s+(.+?)\s+(bin|binti)\s+(.+)$/.exec(o.nama), g = m && BAPA_KETURUNAN[m[1]]; if (!g) { return; }
    if (m[1] === 'Puteri' && !/^(Megat)\s/.test(m[4])) { return; }   // "Puteri" juga nama biasa: hanya jika bapa Megat
    if (new RegExp('^(Tun |Tan Sri |Datuk |Dato\' |Dr\\. |Haji )*' + g + '\\s').test(m[4])) { return; }
    o.nama = m[1] + ' ' + m[2] + ' ' + m[3] + ' ' + g + ' ' + m[4];
  }
  /** v15.07: anak sedia ada mewarisi awalan keturunan bapa (cth. "Tengku") jika belum ada — sekali, hanya anak pemain (bahagian bapa sepadan). */
  function selarasGelaranAnak(p, k) {
    if (!p || !k.anak.length || (k.kaum || kaumKeluarga(p)) !== 'melayu' || !KRm()) { return; }
    var bapa = bapaPenuh(p, k);
    k.anak.forEach(function (a) {
      var b = String(a.nama || '').split(/\s+(bin|binti)\s+/); if (b.length < 3) { return; }
      if (b[2] !== bapa) {   // v16.25 (maklum balas baris 117): nama bapa membawa gelaran keturunan yang bukan miliknya (atau tertinggal): samakan semua anak
        if (KRm().buangGelaran(b[2]) !== KRm().buangGelaran(bapa)) { return; }
        a.nama = awalAnak(p, k, a.j === 'P' ? 'P' : 'L', b[0]) + ' ' + b[1] + ' ' + bapa; return;
      }
      var baru = awalAnak(p, k, a.j === 'P' ? 'P' : 'L', b[0]); if (baru !== b[0] && KRm().buangGelaran(baru) === KRm().buangGelaran(b[0])) { a.nama = baru + ' ' + b[1] + ' ' + b[2]; }
    });
  }
  function awalAnak(p, k, j, n) { var KR = KRm(); if (!KR) { return n; } var g = KR.gelaranAnak(p, k, j), b = KR.buangGelaran(n); return g ? g + ' ' + b : b; }
  /** v16.25: penerangan apabila pasangan (ibu) kerabat tetapi pemain (bapa) bukan. '' = tidak perlu. */
  function notaGelaran(p) {
    var KR = KRm(), k = getK(p), pas = k.pasangan; if (!KR || !pas || !pas.kerabat || jantinaPemain(p) !== 'L' || KR.gelaranBapa(p, k)) { return ''; }
    return KR.CONFIG.MEGAT.indexOf(KR.namaNegeri(pas.kerabat)) >= 0 ? 'Gelaran keturunan ikut bapa. Ibu kerabat ' + pas.kerabat + ': anak bergelar Megat atau Puteri.' : 'Gelaran keturunan ikut bapa. Anak tidak mewarisi gelaran ' + KR.gelaranNegeri(pas.kerabat, 'P') + ' daripada ibu.';
  }
  function namaAnak(r, j, p, k) {
    var kaum = k.kaum || kaumKeluarga(p), n = janaNama(r, j, kaum, 0), bapa = bapaPenuh(p, k);
    if (kaum === 'melayu') { return awalAnak(p, k, j, n.split(/\s+(bin|binti)\s+/)[0]) + (j === 'L' ? ' bin ' : ' binti ') + bapa; }
    if (kaum === 'india') { return n.split(/\s+a\/[lp]\s+/)[0] + (j === 'L' ? ' a/l ' : ' a/p ') + bapa.split(/\s+/)[0]; }
    if (kaum === 'cina') { var b = n.split(/\s+/), kel = bapa.split(/\s+/); var ix = b.length > 3 ? 1 : 0; b[ix] = kel[kel.length > 3 ? 1 : 0]; return b.join(' '); }
    if (kaum === 'dayak') { return namaDiri(n) + ' anak ' + bapa; }   // v17.00
    return n;
  }
  /** v17.66 (baris 501, 535): nama cucu ikut bapa sebenar: anak lelaki pemain, atau menantu lelaki. n = nama yang dijana (nama diri sahaja digunakan). */
  function namaIkutBapa(n, j, bapa, kaum0) {
    var bd = namaDiri(bapa), m = bersih(bapa).split(SEP), s = (m[1] || '').toLowerCase(), kaum = /^a\/[lp]$/.test(s) ? 'india' : s === 'anak' ? 'dayak' : /^(bin|binti|bt|bte)$/.test(s) ? 'melayu' : kaum0, KR = KRm(), d = namaDiri(n), b, kel;
    if (kaum === 'cina') { b = d.split(/\s+/); kel = bd.split(/\s+/); b[b.length > 3 ? 1 : 0] = kel[kel.length > 3 ? 1 : 0]; return b.join(' '); }
    if (kaum === 'india') { return d + (j === 'L' ? ' a/l ' : ' a/p ') + bd.split(/\s+/)[0]; } if (kaum === 'dayak') { return d + ' anak ' + bd; } if (kaum !== 'melayu') { return n; }
    var g = KR && KR.gelaranDariNama ? KR.gelaranDariNama(bd, j) : '', d1 = KR ? KR.buangGelaran(d) : d; return (g ? g + ' ' : '') + d1 + (j === 'L' ? ' bin ' : ' binti ') + bd;
  }
  function bapaCucu(a) { return a.j === 'P' ? (a.menantu && a.menantu.nama) || '' : a.nama; }
  function selarasCucu(p, k) {
    var kaum = k.kaum || kaumKeluarga(p);
    k.anak.forEach(function (a) {
      a.cucu.forEach(function (c) { var b = bapaCucu(a); if (c && c.nama && !c.bp && b) { if (!c.ditukar && !c.namaDitukar) { c.nama = namaIkutBapa(c.nama, c.j, b, kaum); } c.bp = 1; } });
      if (/^w\d/.test(String(a.id)) && !a.bp && (jantinaPemain(p) === 'L' || k.pasangan)) { if (!a.ditukar && !a.namaDitukar) { a.nama = namaIkutBapa(a.nama, a.j, jantinaPemain(p) === 'L' ? p.nama : k.pasangan.nama, kaum); } a.bp = 1; }
    });
  }
  function namaDinasti(p) {
    var n = namaDiri(p.nama).split(/\s+/), kaum = kaumKeluarga(p);
    return 'Dinasti ' + (kaum === 'cina' ? n[n.length > 3 ? 1 : 0] : n[n.length - 1]);
  }

  /* ---------- Tindakan ---------- */
  function semakKahwin(p) {
    var k = getK(p), u = umurPemain(p), C = CONFIG.KAHWIN, kos = S().kosSebenar ? S().kosSebenar(p, CONFIG.MAJLIS.tertutup.myr) : CONFIG.MAJLIS.tertutup.myr;   // v17.55: majlis paling murah; setiap majlis menyemak kosnya sendiri
    if (p.tamat) { return { boleh: false, sebab: 'Kerjaya sudah tamat.' }; }
    if (k.pasangan) { return { boleh: false, sebab: 'Anda sudah berkahwin.' }; }
    if (k.kahwinLagi && idx(p) < k.kahwinLagi) { return { boleh: false, sebab: 'Berkahwin semula dalam ' + (k.kahwinLagi - idx(p)) + ' bulan.' }; }   // v16.97
    if (u < C.umurMin || u > C.umurMaks) { return { boleh: false, sebab: 'Umur mesti ' + C.umurMin + ' hingga ' + C.umurMaks + ' tahun.' }; }
    if ((Number(p.ap) || 0) < C.ap) { return { boleh: false, sebab: 'AP tidak mencukupi.' }; }
    if ((Number(p.myr) || 0) < kos) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, kos: kos };
  }
  /** v14.64: dua calon pasangan (berbenih ikut bulan semasa) dengan latar berbeza. */
  /* v16.57 (baris 188): pemain memilih kumpulan umur calon ('' = tiga jarak umur seperti biasa) */
  var KUMP_UMUR = ['20', '30', '40', '50'], BEZA_UMUR = { had: 20, imej: 2 };
  function kumpUmur(p) { var g = p && p.keluarga && p.keluarga.calonUmur; return KUMP_UMUR.indexOf(g) >= 0 ? g : ''; }
  function setCalonUmur(g) { var Sv = S(), p = Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; } var k = getK(p); k.calonUmur = KUMP_UMUR.indexOf(g) >= 0 ? g : ''; var h = Sv.applyEffects({}, { kiraTindakan: false, patch: { keluarga: k } }); return h.ok ? { ok: true } : h; }
  /* v17.29 (baris 407): calon pasangan dari Barat. */
  var BARAT = { L: ['James', 'Oliver', 'Thomas', 'William', 'Lucas', 'Henry', 'Edward', 'Nathan', 'Samuel', 'Adam', 'George', 'Matthew'], P: ['Emma', 'Sophie', 'Charlotte', 'Olivia', 'Hannah', 'Amelia', 'Lucy', 'Emily', 'Laura', 'Claire', 'Isabel', 'Anna'], K: ['Wilson', 'Baker', 'Harris', 'Bennett', 'Clarke', 'Foster', 'Murphy', 'Schmidt', 'Laurent', 'Hughes', 'Palmer', 'Turner'] };
  function calonAsal(p) { return p && p.keluarga && p.keluarga.calonAsal === 'barat' ? 'barat' : ''; }
  function setCalonAsal(v) { var Sv = S(), p = Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; } var k = getK(p); k.calonAsal = v === 'barat' ? 'barat' : ''; var h = Sv.applyEffects({}, { kiraTindakan: false, patch: { keluarga: k } }); return h.ok ? { ok: true } : h; }
  function namaBarat(r, j) { var l = BARAT[j === 'P' ? 'P' : 'L']; return l[Math.floor(r() * l.length)] + ' ' + BARAT.K[Math.floor(r() * BARAT.K.length)]; }
  function kunciCalon(p) { var g = kumpUmur(p), b = calonAsal(p); return p.tahun + '-' + p.bulan + (g ? '-' + g : '') + (b ? '-' + b : ''); }
  function imejBeza(p, c) { return Math.abs(umurPemain(p) - c.umur) > BEZA_UMUR.had ? BEZA_UMUR.imej : 0; }
  function calonPasangan(p) {
    var gU = kumpUmur(p), brt = calonAsal(p) === 'barat', r = benih('calon|' + p.id + '|' + p.nama + '|' + p.tahun + '|' + p.bulan + (gU ? '|' + gU : '') + (brt ? '|barat' : '')), jp = jantinaPemain(p), js = jp === 'L' ? 'P' : 'L', u = umurPemain(p), kaum = (getK(p).kaum) || kaumKeluarga(p);
    var L = Object.keys(CONFIG.LATAR), a0 = Math.floor(r() * L.length), a1 = (a0 + 1 + Math.floor(r() * (L.length - 1))) % L.length, sisa = L.map(function (z, i) { return i; }).filter(function (i) { return i !== a0 && i !== a1; }), a2 = sisa.length ? sisa[Math.floor(r() * sisa.length)] : a0;
    var kc = getK(p).calonNama, kunciC = kunciCalon(p), ov = kc && kc.kunci === kunciC ? kc.n || {} : {};   // v14.89: nama calon ditetapkan pemain
    /* v16.46 (baris 157): tiga pilihan: lebih muda, sebaya, lebih tua (minimum 21 tahun) */
    var um = [Math.max(CONFIG.KAHWIN.umurMin, u - 4 - Math.floor(r() * 9)), Math.max(CONFIG.KAHWIN.umurMin, u - 1 + Math.floor(r() * 3)), Math.max(CONFIG.KAHWIN.umurMin, u + 3 + Math.floor(r() * 7))];
    if (gU) { var g0 = Number(gU); um = [0, 3, 6].map(function (d) { return Math.max(CONFIG.KAHWIN.umurMin, g0 + d + Math.floor(r() * 4)); }); }
    var cl = [a0, a1, a2].map(function (i, n) { var nm0 = brt ? namaBarat(r, js) : janaNama(r, js, kaum, um[n]); return { asal: brt ? 'barat' : '', nama: ov[n] || nm0, j: js, umur: um[n], latar: L[i], ditukar: !!ov[n], jarak: um[n] < u - 1 ? 'muda' : um[n] > u + 1 ? 'tua' : 'sebaya' }; });
    var KR = KRm(); if (KR && KR.calonKerabat && !brt) { var r2 = benih('kerabat|' + p.id + '|' + p.tahun + '|' + p.bulan); cl = KR.calonKerabat(p, cl, r2); cl.forEach(function (c, n) { if (c.kerabat && ov[n]) { c.nama = KR.gelaranNegeri(c.kerabat, c.j) + ' ' + KR.buangGelaran(ov[n]); } }); }   // v14.93: calon kerabat diraja
    return cl;
  }
  /* ---------- v14.89 (maklum balas pemain, baris 80): pemain menetapkan nama pasangan & anak ---------- */
  var NAMA = { min: 2, maks: 40, maksPertama: 25, umurAnak: 12 };
  function sahNama(n, maks) {
    var x = String(n || '').replace(/\s+/g, ' ').trim();
    if (x.length < NAMA.min || x.length > (maks || NAMA.maks)) { return { ok: false, ralat: 'Nama mesti ' + NAMA.min + '–' + (maks || NAMA.maks) + ' aksara.' }; }
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ'@.\/\- ]+$/.test(x)) { return { ok: false, ralat: 'Nama hanya boleh mengandungi huruf.' }; }
    return { ok: true, nama: x };
  }
  /** Nama penuh anak daripada nama pertama pilihan pemain, ikut adat penamaan keluarga (bin/binti, a/l a/p, nama keluarga Cina). */
  function namaAnakDari(pertama, j, p, k, lama) {
    var kaum = k.kaum || kaumKeluarga(p), bapa = kaum === 'melayu' ? bapaPenuh(p, k) : namaBapa(p, k);
    if (kaum === 'melayu') { return awalAnak(p, k, j, pertama) + (j === 'L' ? ' bin ' : ' binti ') + bapa; }
    if (kaum === 'india') { return pertama + (j === 'L' ? ' a/l ' : ' a/p ') + bapa.split(/\s+/)[0]; }
    if (kaum === 'cina') { var kel = bapa.split(/\s+/); return kel[kel.length > 3 ? 1 : 0] + ' ' + pertama; }
    if (kaum === 'dayak') { return namaDiri(pertama) + ' anak ' + bapa; }   // v17.00
    var m = /\s+(bin|binti|a\/l|a\/p|anak)\s+.*/i.exec(String(lama || '')); return pertama + (m ? m[0] : '');
  }
  function namaPertamaAnak(p, k, a) { var kaum = k.kaum || kaumKeluarga(p), n = namaDiri(a.nama); if (kaum === 'cina') { var b = n.split(/\s+/); return b.slice(1).join(' ') || n; } return n; }
  function namaRawak(j, anak) {
    var p = S().loadPlayer(), k = getK(p), r = Math.random, kaum = k.kaum || kaumKeluarga(p);
    if (!anak) { return janaNama(r, j, kaum); }
    var n = namaDiri(janaNama(r, j, kaum, 0)); if (kaum === 'cina') { var b = n.split(/\s+/); return b.slice(1).join(' ') || n; } return n;
  }
  function namaCalon(i, nama) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var k = getK(p); if (k.pasangan) { return { ok: false, ralat: 'Anda sudah berkahwin.' }; }
    var v = sahNama(nama); if (!v.ok) { return v; }
    var kunci = kunciCalon(p); if (!k.calonNama || k.calonNama.kunci !== kunci) { k.calonNama = { kunci: kunci, n: {} }; }
    k.calonNama.n[i === 1 || i === 2 ? i : 0] = v.nama;
    var h = Sv.applyEffects({}, { kiraTindakan: false, patch: { keluarga: k } });
    return h.ok ? { ok: true, mesej: '✏️ Nama calon: ' + v.nama + '.' } : h;
  }
  /** v17.29 (baris 407): i = 0 hingga 3 (isteri pertama hingga keempat). */
  function tukarNamaPasangan(nama, i) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var k = getK(p); if (!k.pasangan) { return { ok: false, ralat: 'Anda belum berkahwin.' }; }
    var w = isteri(k)[Number(i) || 0]; if (!w) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (w.namaDitukar) { return { ok: false, ralat: 'Nama pasangan sudah ditukar sekali.' }; }
    var v = sahNama(nama); if (!v.ok) { return v; }
    var lama = w.nama, KRn = KRm(); if (isteri(k).some(function (z) { return z !== w && z.nama === v.nama; })) { return { ok: false, ralat: 'Nama itu sudah digunakan.' }; } if (w.kerabat && KRn) { v.nama = KRn.gelaranNegeri(w.kerabat, w.j) + ' ' + KRn.buangGelaran(v.nama); }   // v14.93: gelaran keturunan pasangan kekal
    k.anak.forEach(function (a) { if (a.ibu === lama) { a.ibu = v.nama; } }); w.nama = v.nama; w.namaDitukar = true; if (k.cerai && k.cerai.nama === lama) { k.cerai.nama = v.nama; }
    var h = Sv.applyEffects({}, { kiraTindakan: false, patch: { keluarga: k } });
    return h.ok ? { ok: true, mesej: '✏️ Nama pasangan: ' + v.nama + '.', lama: lama } : h;
  }
  function semakNamaAnak(p, k, a) { if (!a || a.meninggal) { return 'Anak tidak ditemui.'; } var u = (Number(p.tahun) || 0) - (Number(a.lahir) || 0); return u >= NAMA.umurAnak ? 'Nama hanya boleh ditukar sebelum umur ' + NAMA.umurAnak + ' tahun.' : ''; }
  function namakanAnak(id, pertama) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var k = getK(p), a = (k.anak || []).filter(function (z) { return z.id === id; })[0], e = semakNamaAnak(p, k, a); if (e) { return { ok: false, ralat: e }; }
    var v = sahNama(pertama, NAMA.maksPertama); if (!v.ok) { return v; }
    a.nama = namaAnakDari(v.nama, a.j, p, k, a.nama);
    var h = Sv.applyEffects({}, { kiraTindakan: false, patch: { keluarga: k } });
    return h.ok ? { ok: true, mesej: '✏️ Nama anak: ' + a.nama + '.', nama: a.nama } : h;
  }
  /** v16.58 (baris 193): anak yang baru lahir dan belum dijawab. */
  function lahirBaru(p) { var k = p && p.keluarga; return k && k.notisLahir && !p.tamat ? (k.anak || []).filter(function (a) { return a.id === k.notisLahir && !a.meninggal; })[0] || null : null; }
  function jawabLahir(cuti) {
    var Sv = S(), p = Sv.loadPlayer(), a = lahirBaru(p), L = CONFIG.LAHIR; if (!a) { return { ok: false, ralat: 'Tiada notis kelahiran.' }; } if (cuti === true && (Number(p.ap) || 0) < L.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var k = getK(p), n = cuti === true ? L.cuti : cuti === false ? L.kerja : 0; k.notisLahir = null; if (n) { tambahH(k, n); }
    var h = Sv.applyEffects(cuti === true ? { ap: -L.ap } : {}, { kiraTindakan: cuti === true, patch: { keluarga: k }, log: { tindakan: 'anak_lahir', nama: 'Kelahiran ' + namaDiri(a.nama), peringkat: 'ahli' } }); return h.ok ? { ok: true, mesej: n ? 'Keharmonian ' + (n > 0 ? '+' : '−') + Math.abs(n) + '.' : '' } : { ok: false, ralat: h.ralat };
  }
  function kahwin(o) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var s = semakKahwin(p); if (!s.boleh) { return { ok: false, ralat: s.sebab }; }
    var MJ = CONFIG.MAJLIS[o && o.skala] || CONFIG.MAJLIS.akad, kosM = S().kosSebenar ? S().kosSebenar(p, MJ.myr) : MJ.myr, kritik = !!MJ.kritik && ((o && o.rng) || Math.random)() < MJ.kritik; if ((Number(p.myr) || 0) < kosM) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
    var k = getK(p), c = calonPasangan(p)[o && (o.pilih === 1 || o.pilih === 2) ? o.pilih : 0];
    k.kaum = k.kaum || kaumKeluarga(p);
    k.pasangan = { nama: c.nama, j: c.j, lahir: p.tahun - c.umur, tahun: p.tahun, latar: c.latar }; if (c.asal) { k.pasangan.asal = c.asal; } k.harmoni = CONFIG.HARMONI.awal;
    if (c.kerabat) { k.pasangan.kerabat = c.kerabat; }   // v14.93
    k.tahunProses = p.tahun;
    var KR = KRm(), xk = !MJ.senyap && KR && KR.selepasKahwin ? KR.selepasKahwin(p, c) : null, bzU = MJ.senyap ? 0 : imejBeza(p, c), rK = MJ.senyap ? 0 : CONFIG.KAHWIN.reputasi, pk = Object.assign({ keluarga: k }, xk ? xk.patch : {}, bzU || kritik ? kesanImej(p, bzU + (kritik ? MJ.imej : 0)) : {});
    var h = Sv.applyEffects({ ap: -CONFIG.KAHWIN.ap, myr: -MJ.myr, kesetiaan: MJ.akar ? { akarUmbi: MJ.akar } : {}, reputasi: (MJ.reputasi || 0) + rK + (xk ? xk.kesan.reputasi : 0) }, { kiraTindakan: true, patch: pk, log: { tindakan: 'kahwin', nama: 'Berkahwin dengan ' + k.pasangan.nama, peringkat: 'ahli' } });
    if (h.ok && MJ.senyap) { modul('MyPolitikNikahTertutup', 'nikah-tertutup.js').mula(); return { ok: true, pasangan: k.pasangan, kritik: false, mesej: 'Tahniah! Anda bernikah dengan ' + k.pasangan.nama + ' secara tertutup.' }; }   // v17.55 (baris 473)
    return h.ok ? { ok: true, pasangan: k.pasangan, kritik: kritik, mesej: 'Tahniah! Anda berkahwin dengan ' + k.pasangan.nama + '. Reputasi +' + (CONFIG.KAHWIN.reputasi + (MJ.reputasi || 0)) + '.' + (MJ.akar ? ' Akar umbi +' + MJ.akar + '.' : '') + (kritik ? ' Media mengkritik majlis yang mewah: Imej Awam −' + MJ.imej + '.' : '') + (bzU ? ' Beza umur: Imej Awam −' + bzU + '.' : '') } : { ok: false, ralat: h.ralat };
  }
  /* ---------- v16.46: poligami (lelaki Islam sahaja; perlu kebenaran Mahkamah Syariah) ---------- */
  function bolehPoligami(p) { var k = getK(p); return jantinaPemain(p) === 'L' && agama(p) === 'islam' && !!k.pasangan; }
  function tahapP(k) { return CONFIG.POLIGAMI.tahap[Math.min(3, Math.max(1, isteri(k).length))]; }
  function peluangPoligami(p, k) { var C = CONFIG.POLIGAMI; return clamp(tahapP(k).asas + (k.harmoni - C.harmoniMin) * 0.01 + Math.min(0.2, (Number(p.myr) || 0) / 1500000), 0.1, 0.85); }
  function semakPoligami(p, k) {
    var C = CONFIG.POLIGAMI; k = k || getK(p); if (p.tamat) { return 'Kerjaya sudah tamat.'; } if (!bolehPoligami(p)) { return 'Tidak berkenaan.'; } if (isteri(k).length >= 4) { return 'Anda sudah mempunyai empat isteri.'; } if (k.cerai) { return 'Selesaikan permohonan cerai dahulu.'; }
    if (umurPemain(p) > C.umurMaks) { return 'Umur maksimum ' + C.umurMaks + ' tahun.'; } if (k.poliTunggu && idx(p) < k.poliTunggu) { return 'Permohonan baharu dalam ' + (k.poliTunggu - idx(p)) + ' bulan.'; }
    if (k.harmoni < C.harmoniMin || (k.pasangan2 && isteri(k).some(function (x) { return x.h < C.harmoniMin; }))) { return 'Keharmonian mesti ' + C.harmoniMin + ' ke atas.'; } if ((Number(p.ap) || 0) < C.ap) { return 'AP tidak mencukupi.'; }
    return (Number(p.myr) || 0) < (S().kosSebenar ? S().kosSebenar(p, tahapP(k).myr) : tahapP(k).myr) ? 'Dana tidak mencukupi.' : '';
  }
  function kesanImej(p, n) { var M = p.media && typeof p.media === 'object' ? salin(p.media) : null; if (!M) { return {}; } M.persepsi = clamp((Number(M.persepsi) || 0) + n, 0, 100); return { media: M }; }
  function mohonPoligami(pilih, o) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; } var k = getK(p), C = CONFIG.POLIGAMI, s = semakPoligami(p, k), c = calonPasangan(p)[pilih === 1 || pilih === 2 ? pilih : 0]; if (s) { return { ok: false, ralat: s }; }
    var lulus = ((o && o.rng) || Math.random)() < peluangPoligami(p, k), TP = tahapP(k), E = lulus ? Object.assign({}, C.lulus, { reputasi: TP.reputasi }) : C.tolak, kes = { ap: -C.ap, myr: -Math.round(TP.myr * (lulus ? 1 : C.tolakKos)), reputasi: E.reputasi };
    tambahH(k, E.harmoni); if (E.akar) { kes.kesetiaan = { akarUmbi: E.akar }; }
    if (lulus) { if (!k.pasangan2) { k.pasangan.h = k.harmoni; } tambahIsteri(k, Object.assign({ nama: c.nama, j: c.j, lahir: p.tahun - c.umur, tahun: p.tahun, latar: c.latar, h: k.harmoni }, c.asal ? { asal: c.asal } : {})); } else { k.poliTunggu = idx(p) + C.tunggu; }
    var h = Sv.applyEffects(kes, { kiraTindakan: true, patch: Object.assign({ keluarga: k }, kesanImej(p, E.imej + (lulus ? imejBeza(p, c) : 0))), log: { tindakan: 'poligami', nama: lulus ? 'Berkahwin lagi dengan ' + c.nama : 'Permohonan poligami ditolak', peringkat: 'ahli' } });
    return h.ok ? { ok: true, lulus: lulus, mesej: lulus ? 'Mahkamah Syariah meluluskan permohonan. Anda berkahwin dengan ' + c.nama + '. Keharmonian ' + E.harmoni + ', Reputasi ' + E.reputasi + '.' : 'Mahkamah Syariah menolak permohonan anda. Keharmonian ' + E.harmoni + ', Reputasi ' + E.reputasi + '.' } : { ok: false, ralat: h.ralat };
  }
  function cariAnak(k, id) { return k.anak.filter(function (a) { return a.id === id; })[0] || null; }
  function bimbing(id) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p || p.tamat) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var k = getK(p), a = cariAnak(k, id); if (!a) { return { ok: false, ralat: 'Anak tidak dijumpai.' }; }
    if (umurAnak(p, a) < CONFIG.BIMBING.umurMin) { return { ok: false, ralat: 'Anak masih terlalu kecil.' }; }
    if (a.bimbing === idx(p)) { return { ok: false, ralat: 'Sudah dibimbing bulan ini.' }; }
    if (a.minat >= 100) { return { ok: false, ralat: 'Minat politik sudah penuh.' }; }
    if ((Number(p.ap) || 0) < CONFIG.BIMBING.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    a.bimbing = idx(p); a.minat = clamp(a.minat + CONFIG.BIMBING.minat, 0, 100);
    var h = Sv.applyEffects({ ap: -CONFIG.BIMBING.ap }, { kiraTindakan: true, patch: { keluarga: k }, log: { tindakan: 'bimbing_anak', nama: 'Membimbing ' + a.nama, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Anda membawa ' + a.nama + ' ke program parti. Minat politik +' + CONFIG.BIMBING.minat + '.' } : { ok: false, ralat: h.ralat };
  }
  function sayapAnak(p, a, umur) { var Y = SY(); return Y && Y.cadangan ? Y.cadangan(a.j, umur, p.parti) : 'utama'; }
  function daftar(id) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p || p.tamat) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var k = getK(p), a = cariAnak(k, id); if (!a) { return { ok: false, ralat: 'Anak tidak dijumpai.' }; }
    if (a.sayap) { return { ok: false, ralat: 'Sudah menjadi ahli parti.' }; }
    if (umurAnak(p, a) < CONFIG.DAFTAR.umur) { return { ok: false, ralat: 'Umur minimum ' + CONFIG.DAFTAR.umur + ' tahun.' }; }
    if (a.minat < CONFIG.DAFTAR.minat) { return { ok: false, ralat: 'Minat politik perlu ' + CONFIG.DAFTAR.minat + ' ke atas. Bimbing anak dahulu.' }; }
    a.sayap = sayapAnak(p, a, umurAnak(p, a)); a.sayapTahun = p.tahun; a.aras = 0;
    var nm = labelSayap(a.sayap, p.parti);
    var h = Sv.applyEffects({}, { kiraTindakan: true, patch: { keluarga: k }, log: { tindakan: 'daftar_anak', nama: a.nama + ' menyertai ' + nm, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: a.nama + ' kini ahli ' + nm + '.' } : { ok: false, ralat: h.ralat };
  }
  function labelSayap(s, parti) { var Y = SY(), i = Y && Y.INFO ? Y.INFO[s] : null; return s === 'utama' || !i ? (parti || 'parti') : i.nama + ' ' + (parti || ''); }
  /** v14.86: jawatan sayap anak (untuk Struktur, js/organisasi.js): [{ kod, nama }]. */
  function kodAras(a) { return !a || !a.sayap || !a.aras ? null : a.sayap === 'utama' ? INDUK[Math.min(a.aras, INDUK.length - 1)] : ARAS[a.aras] + a.sayap; }   // v15.14
  function jawatanAnak(p) { var k = p && p.keluarga ? getK(p) : null; return k ? (k.anak || []).filter(function (a) { return !a.meninggal && kodAras(a); }).map(function (a) { return { kod: kodAras(a), nama: a.nama }; }) : []; }
  /** v16.35 (maklum balas baris 131): semua ahli keluarga yang memegang jawatan dalam parti pemain: [{ kod, nama, hub }]. */
  function jawatanKeluarga(p) {
    var k = p && p.keluarga ? getK(p) : null; if (!k) { return []; } var o = jawatanAnak(p).map(function (x) { x.hub = 'anak'; return x; }), s = k.pasangan;
    if (s && !s.meninggal && s.sayap && kodAras(s)) { o.push({ kod: kodAras(s), nama: s.nama, hub: s.j === 'L' ? 'suami' : 'isteri' }); }
    (k.saudara || []).forEach(function (x) { var kd = [null, 'ajk_cawangan', 'ketua_cawangan', 'ajk_bahagian'][Math.min(3, x.aras || 0)]; if (!x.meninggal && x.kerjaya === 'politik' && kd && (!x.parti || x.parti === p.parti)) { o.push({ kod: kd, nama: x.nama, hub: x.tua ? (x.j === 'L' ? 'abang' : 'kakak') : 'adik' }); } });
    return o;
  }
  /** v15.14: Puteri -> Wanita, Pemuda -> Induk, Putera -> Pemuda (ikut kelayakan sayap.js) pada tahun had umur; jawatan dipetakan, bekas jawatan disimpan. */
  function transisiSayap(p, k, ev) {
    var Y = SY(); if (!Y || !Y.kelayakan || !Y.cadangan) { return; }
    (k.anak || []).concat(k.pasangan && k.pasangan.sayap ? [k.pasangan] : []).forEach(function (a) {
      if (!a.sayap || a.sayap === 'utama' || a.meninggal) { return; }
      var u = umurAnak(p, a); if (!terlaluTua(Y, a, u, p.parti)) { return; }
      var ke = Y.cadangan(a.j, u, p.parti), dari = a.sayap, lama = jawatanAras(a), arasL = a.aras || 0;
      if (lama) { a.bekas = lama.jawatan; } a.bekasAras = Math.max(a.bekasAras || 0, arasL);
      a.aras = ke === 'utama' ? (arasL >= 5 ? 3 : arasL >= 4 ? 2 : arasL >= 2 ? 1 : 0) : Math.max(0, arasL - 1);
      a.sayap = ke; a.sayapTahun = p.tahun; a.sokong = false;
      var baru = jawatanAras(a), m = '🔄 ' + namaDiri(a.nama) + ' beralih dari ' + labelSayap(dari, p.parti) + ' ke ' + (ke === 'utama' ? 'Dewan Induk' : labelSayap(ke, p.parti)) + ' (had umur sayap).' + (baru ? ' Jawatan kini: ' + baru.jawatan + '.' : '');
      k.berita = [m].concat(k.berita || []).slice(0, 3); ev.push({ jenis: 'keluarga', mesej: m });
    });
  }
  /** v15.14: melepasi had umur ATAS sayap (bukan terlalu muda, cth. ahli Wanita 31 tahun dalam simpanan lama). */
  function terlaluTua(Y, a, u, parti) {
    var k0 = Y.kelayakan(a.j, u, parti); if (!k0[a.sayap] || k0[a.sayap].boleh) { return false; }
    for (var d = 1; d <= 30; d++) { var k1 = Y.kelayakan(a.j, u - d, parti); if (k1[a.sayap] && k1[a.sayap].boleh) { return true; } } return false;
  }
  /** v15.14: tahun lagi sebelum melepasi had umur sayap (1–2), atau 0. */
  function bakiTransisi(p, a) {
    var Y = SY(); if (!Y || !Y.kelayakan || !a || !a.sayap || a.sayap === 'utama') { return 0; }
    var u = umurAnak(p, a); if (terlaluTua(Y, a, u, p.parti)) { return 0; } for (var d = 1; d <= 2; d++) { if (terlaluTua(Y, a, u + d, p.parti)) { return d; } } return 0;
  }
  function jawatanAras(a) { var J0 = J(), kod = kodAras(a), d = kod && J0 && J0.cariDef ? J0.cariDef(kod) : null; return d; }

  /** v16.29 (maklum balas baris 112): perancangan anak. k.rancang: '' (semula jadi 35%) | 'cuba' (70%) | 'tangguh' (0%). */
  /** v16.96 (Threads jackfadhil): tiada kelahiran semasa dipenjara, kecuali kandungan sebelum masuk penjara (9 bulan). */
  function terpisah(p) { var X = SPRM(), j = p.sprm && p.sprm.penjara; return !!(j && X && X.dipenjara && X.dipenjara(p) && idx(p) - (Number(j.mula) || 0) > 9); }
  function peluangAnak(k) { return k.rancang === 'tangguh' ? 0 : k.rancang === 'cuba' ? CONFIG.ANAK.cuba : CONFIG.ANAK.peluang; }
  /* ---------- Bulanan (calendar.js): proses tahunan pada Januari ---------- */
  /** v14.45: anak hanya boleh naik jawatan pada tahun pemilihan parti (ikut kitaran parti pemain, cth. 3 tahun). */
  function E() { return modul('MyPolitikElection', 'election.js'); }
  function tahunPemilihan(p) { var e = E(); try { if (e && e.adalahTahunPemilihan) { return !!e.adalahTahunPemilihan(p.tahun); } } catch (x) { /* tiada */ } return ((parseInt(p.tahun, 10) || 0) - CONFIG.TAHUN_MULA) % 3 === 0; }
  function pemilihanSeterusnya(p) { var e = E(), t = parseInt(p.tahun, 10) || CONFIG.TAHUN_MULA; try { if (e && e.tahunPemilihanSeterusnya) { var n = e.tahunPemilihanSeterusnya(parseInt(p.bulan, 10) > 1 ? t + 1 : t); return typeof n === 'object' ? (n.tahun || n) : n; } } catch (x) { /* tiada */ } return t; }
  function pangkatPemain(p) { var J0 = J(); return J0 && J0.pangkatTertinggi ? (Number(J0.pangkatTertinggi(p)) || 0) : 0; }
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [], r = rng(o);
    if (!p || p.tamat || (!p.keluarga && !p.dinasti)) { return { peristiwa: ev }; }
    var k = getK(p), dn = getDn(p), kesan = {}, ubah = false;
    if (p.keluarga && selarasWakilAnak(p, k, ev)) { ubah = true; }
    if (p.keluarga && bulananSaudara(p, k, kesan, ev, r)) { ubah = true; }   // v15.11   // v14.86 (maklum balas pemain, baris 74)
    if (p.keluarga && berkeluarga(k) && k.bulanProses !== idx(p)) { k.bulanProses = idx(p); bulanan(p, k, kesan, ev, r, o || {}); ubah = true; }   // v14.64: Keharmonian, belanja, latar, peristiwa, Pegawai Khas
    if (p.keluarga && k.tahunProses !== p.tahun && parseInt(p.bulan, 10) === 1) {
      k.tahunProses = p.tahun; ubah = true;
      var ibuL = jantinaPemain(p) === 'P' ? [] : isteri(k).filter(function (x) { return p.tahun - x.lahir <= CONFIG.ANAK.ibuMaks; }), ibu = k.pasangan ? (jantinaPemain(p) === 'P' ? umurPemain(p) : ibuL.length ? 0 : 99) : 99;
      if (k.pasangan && !terpisah(p) && k.anak.length < CONFIG.ANAK.maks + 2 * Math.max(0, isteri(k).length - 1) && ibu <= CONFIG.ANAK.ibuMaks && r() < peluangAnak(k)) {
        var j = r() < 0.5 ? 'L' : 'P', a = { id: 'a' + p.tahun + k.anak.length, nama: namaAnak(r, j, p, k), j: j, lahir: p.tahun, minat: 10 + Math.floor(r() * 21), sayap: null, aras: 0, bimbing: 0, sifat: CONFIG.SIFAT[Math.floor(r() * CONFIG.SIFAT.length)], didik: 10, laluan: { perniagaan: 0, masyarakat: 0 } };
        if (ibuL.length) { a.ibu = ibuL[Math.floor(r() * ibuL.length)].nama; }   // v16.97
        k.anak.push(a); k.notisLahir = a.id; ev.push({ jenis: 'keluarga', mesej: '👶 Tahniah! Anak ' + (j === 'L' ? 'lelaki' : 'perempuan') + ' anda, ' + a.nama + ', dilahirkan. Tukar nama di Profil › Keluarga (✏️ Nama).' });   // v14.89
      }
      transisiSayap(p, k, ev);   // v15.14: anak / pasangan beralih sayap apabila melepasi had umur
      var tinggi = pangkatPemain(p) >= CONFIG.NAIK.pangkatTinggi, pemilihan = tahunPemilihan(p);
      k.anak.concat(k.pasangan && k.pasangan.sayap ? [k.pasangan] : []).forEach(function (a) {   // v14.77: pasangan bersayap turut naik jawatan
        if (!a.sayap) { return; }
        a.minat = clamp(a.minat + (pangkatPemain(p) >= 5 ? 2 : 1), 0, 100);
        if (!pemilihan || a.aras >= (a.sayap === 'utama' ? INDUK.length - 1 : ARAS.length - 1) || p.tahun <= a.sayapTahun) { return; }   // v14.45: sekali sepenggal; v15.14: Induk naik hingga AJK Bahagian
        var pel = CONFIG.NAIK.asas + a.minat / 200 + ((Number(p.reputasi) || 50) - 50) / 200 + (a.sokong ? CONFIG.SOKONG.peluang : 0), dsk = !!a.sokong; a.sokong = false;   // v14.64: sokong kempen anak
        if (r() < pel) {
          a.aras += 1; var d = jawatanAras(a);
          ev.push({ jenis: 'keluarga', mesej: a.nama + ' dipilih sebagai ' + (d ? d.jawatan : 'pemimpin sayap') + '.' });
          if ((tinggi || dsk) && r() < CONFIG.NAIK.nepotisme * (tinggi && dsk ? 2 : 1)) { kesan.reputasi = (kesan.reputasi || 0) + CONFIG.NAIK.reputasi; ev.push({ jenis: 'keluarga', mesej: '⚠️ Tuduhan nepotisme: pengkritik mendakwa ' + a.nama + ' naik kerana pengaruh anda. Reputasi ' + CONFIG.NAIK.reputasi + '.' }); }
        }
      });
      tahunanAnak(p, k, kesan, ev);   // v14.64: Pendidikan, universiti, kerjaya umur 23
      tahunan77(p, k, kesan, ev, r);   // v14.77: cucu, ibu bapa, besan, yayasan, menantu peniaga, modal anak
    }
    if (p.dinasti && dn.skandalHingga && p.tahun >= dn.skandalHingga) { delete dn.skandalHingga; ubah = true; kesan.reputasi = (kesan.reputasi || 0) - CONFIG.WARIS.skandal.rep; ev.push({ jenis: 'keluarga', mesej: '🕊️ Rakyat sudah melupakan skandal lama keluarga anda. Reputasi +' + (-CONFIG.WARIS.skandal.rep) + '.' }); }   // v16.67
    if (p.dinasti && dn.anakTokohHingga && p.tahun <= dn.anakTokohHingga && parseInt(p.bulan, 10) === 1 && dn.tahunNepotisme !== p.tahun) {
      dn.tahunNepotisme = p.tahun; ubah = true;
      if (r() < CONFIG.WARIS.tokohNepotisme) { kesan.reputasi = (kesan.reputasi || 0) + CONFIG.NAIK.reputasi; ev.push({ jenis: 'keluarga', mesej: '⚠️ Tuduhan nepotisme: lawan politik mempersoalkan status anda sebagai anak tokoh. Reputasi ' + CONFIG.NAIK.reputasi + '.' }); }
    }
    if (ubah) {
      var patch = {}, lain = { stres: kesan.stres || 0, sprm: kesan.sprm || 0, sprmSebab: kesan.sprmSebab }; delete kesan.stres; delete kesan.sprm; delete kesan.sprmSebab;
      if (p.keluarga) { patch.keluarga = k; } if (p.dinasti) { patch.dinasti = dn; }
      if (kesan.myr < 0) { kesan.myr = -Math.min(-kesan.myr, Math.max(0, (Number(p.myr) || 0) + (kesan.myr > 0 ? kesan.myr : 0))); }   // belanja tidak menjadikan dana negatif
      Sv.applyEffects(kesan, { kiraTindakan: false, pindahan: true, patch: patch, log: kesan.myr ? { tindakan: 'keluarga_bulan', nama: 'Rumah tangga', peringkat: 'bulan' } : undefined });
      kesanLain(lain);
    }
    return { peristiwa: ev };
  }

  /* ---------- v14.64: Keharmonian, pasangan, anak, peristiwa, rumah tangga ---------- */
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function STR() { return modul('MyPolitikStres', 'stress.js'); }
  function SPRM() { return modul('MyPolitikSPRM', 'sprm.js'); }
  function berkeluarga(k) { return !!(k.pasangan || k.anak.length); }
  function kerajaan(p) { try { var K = KB(), x = K && K.getKabinet ? K.getKabinet(p) : null; return !!(x && x.hasGovernmentRole); } catch (e) { return false; } }
  function anakUmur(p, k, a0, a1, f) { var c = k.anak.filter(function (a) { var u = umurAnak(p, a); return u >= a0 && u <= a1 && (!f || f(a)); }); return c.length ? c[0] : null; }
  /** Kesan sampingan (stres, SPRM) di luar applyEffects. */
  function kesanLain(l) {
    if (l.stres) { var T = STR(); if (T && T.laras) { T.laras({ stress: l.stres }); } }
    if (l.sprm) { var X = SPRM(); if (X && X.tambah) { X.tambah(l.sprm, 'konflik', l.sprmSebab || 'Keluarga'); } }
  }
  /** Belanja rumah tangga sebulan (positif = kos). */
  function belanja(p, k) {
    k = k || getK(p); if (!berkeluarga(k)) { return { jumlah: 0, butiran: [] }; }
    var B = CONFIG.BELANJA, bawah = k.anak.filter(function (a) { return umurAnak(p, a) < B.umurAnak; }).length, g = B.gaya[k.gaya];
    var asas = B.asas + (k.pasangan ? B.pasangan : 0) + Math.max(0, isteri(k).length - 1) * B.pasangan * 3 + bawah * B.anak, faktor = g * (k.pasangan && k.pasangan.latar === 'suri' ? CONFIG.LATAR.suri.belanja : 1) * (k.rumah && CONFIG.RUMAH[k.rumah.jenis] ? CONFIG.RUMAH[k.rumah.jenis].belanja : 1);   // v14.77: rumah sendiri
    var pegawai = k.anak.filter(function (a) { return a.pegawai; }).length * CONFIG.PEGAWAI.gaji;
    return { jumlah: Math.round(asas * faktor) + pegawai, rumah: Math.round(asas * faktor), pegawai: pegawai, bawah: bawah, gaya: k.gaya, faktor: faktor,
      butiran: [{ nama: 'Asas isi rumah', jumlah: B.asas }].concat(k.pasangan ? [{ nama: 'Pasangan', jumlah: B.pasangan }] : []).concat(k.pasangan2 ? [{ nama: 'Rumah tangga tambahan', jumlah: B.pasangan * 3 * (isteri(k).length - 1), bil: isteri(k).length - 1 }] : []).concat(bawah ? [{ nama: 'Anak bawah ' + B.umurAnak, jumlah: bawah * B.anak, bil: bawah }] : []) };
  }
  /** Pendapatan pasangan (latar Ahli perniagaan). */
  function pendapatanPasangan(p, k) { k = k || getK(p); return isteri(k).reduce(function (a, x) { var L = CONFIG.LATAR[x.latar]; return a + (L && L.myr ? L.myr : 0); }, 0); }
  function tambahH(k, n) { var l = isteri(k); if (l.length > 1 && isFinite(l[1].h)) { l.forEach(function (x) { x.h = clamp((isFinite(x.h) ? x.h : k.harmoni) + n, 0, 100); }); purata(k); } else { k.harmoni = clamp(k.harmoni + n, 0, 100); } }
  function bulanan(p, k, kesan, ev, r, o) {
    var H = CONFIG.HARMONI, B = CONFIG.BELANJA, bln = parseInt(p.bulan, 10) || 1, st = Number(p.stress) || 0, L = k.pasangan && CONFIG.LATAR[k.pasangan.latar];
    kesan.myr = (kesan.myr || 0) - belanja(p, k).jumlah + pendapatanPasangan(p, k) + pendapatanMenantu(k);   // v14.77: menantu peniaga
    if (k.rumah && CONFIG.RUMAH[k.rumah.jenis] && CONFIG.RUMAH[k.rumah.jenis].harmoni) { tambahH(k, CONFIG.RUMAH[k.rumah.jenis].harmoni); }
    // Keharmonian
    if (k.pasangan2 && (bln % 2 === 0 || isteri(k).length > 2)) { tambahH(k, isteri(k).length > 3 ? -2 : -1); }                       // v16.46: dua rumah tangga perlu lebih masa
    if (o.apAkhir === 0) { tambahH(k, H.apHabis); }
    if (st >= H.stres) { tambahH(k, H.stresTurun); }
    tambahH(k, B.harmoniGaya[k.gaya] + (L && L.harmoni ? L.harmoni : 0));
    if (k.harmoni >= H.tinggi) { kesan.stres = (kesan.stres || 0) - H.pulih; }
    if (k.harmoni < H.rendah) {
      kesan.stres = (kesan.stres || 0) + H.stresNaik;
      if (r() < H.skandal) { kesan.reputasi = (kesan.reputasi || 0) + H.skandalRep; ev.push({ jenis: 'keluarga', mesej: '💔 Skandal rumah tangga anda menjadi bualan media. Reputasi ' + H.skandalRep + '.' }); }
    }
    var wR = k.pasangan2 ? isteri(k).slice().sort(function (a, b) { return a.h - b.h; })[0] : k.pasangan, hR = k.pasangan2 ? wR.h : k.harmoni;   // v16.97: isteri yang paling tidak bahagia
    k.rendahBulan = hR < H.cerai ? (k.rendahBulan || 0) + 1 : 0;
    if (k.pasangan && k.rendahBulan >= H.ceraiBulan) {
      var nm = wR.nama; k.bekas = (k.bekas || []).concat([{ nama: nm, tahun: p.tahun }]); buangIsteri(k, wR); if (k.cerai && k.cerai.nama === nm) { k.cerai = null; } k.ceraiI = idx(p); k.rendahBulan = 0; if (k.pasangan2) { purata(k); } else { k.harmoni = k.pasangan && isFinite(k.pasangan.h) ? k.pasangan.h : H.selepasCerai; }
      kesan.reputasi = (kesan.reputasi || 0) + H.ceraiRep; kesan.myr -= Math.round(Math.max(0, Number(p.myr) || 0) * H.ceraiDana);
      ev.push({ jenis: 'keluarga', mesej: '💔 ' + nm + ' memfailkan perceraian. Reputasi ' + H.ceraiRep + ', Dana −' + Math.round(H.ceraiDana * 100) + '%.' });
    }
    // latar pasangan
    var kj = kerajaan(p);
    if (L && L.sprm && kj) { kesan.sprm = (kesan.sprm || 0) + L.sprm; kesan.sprmSebab = 'Perniagaan pasangan'; }
    if (L && L.akarUmbi) { kesan.kesetiaan = Object.assign({}, kesan.kesetiaan || {}); kesan.kesetiaan.akarUmbi = (kesan.kesetiaan.akarUmbi || 0) + L.akarUmbi; }
    if (L && L.rep6 && (bln === 1 || bln === 7)) { kesan.reputasi = (kesan.reputasi || 0) + L.rep6; }
    if (L && L.stres) { kesan.stres = (kesan.stres || 0) + L.stres; }
    // gaya hidup mewah
    if (k.gaya === 'mewah') { if (bln % 3 === 0) { kesan.reputasi = (kesan.reputasi || 0) + B.mewahRep; } if (kj) { kesan.sprm = (kesan.sprm || 0) + B.mewahSprm; kesan.sprmSebab = 'Gaya hidup mewah'; } }
    // Pegawai Khas
    k.anak.forEach(function (a) {
      if (!a.pegawai) { return; }
      if (!bolehPegawaiAsas(p)) { a.pegawai = false; ev.push({ jenis: 'keluarga', mesej: a.nama + ' tamat berkhidmat sebagai Pegawai Khas kerana anda tidak lagi memegang jawatan yang layak.' }); return; }
      kesan.ap = (kesan.ap || 0) + CONFIG.PEGAWAI.ap; a.minat = clamp(a.minat + CONFIG.PEGAWAI.minat, 0, 100);
      if (r() < CONFIG.PEGAWAI.nepotisme) { kesan.reputasi = (kesan.reputasi || 0) + CONFIG.PEGAWAI.rep; ev.push({ jenis: 'keluarga', mesej: '⚠️ Tuduhan nepotisme: ' + a.nama + ' dilantik sebagai Pegawai Khas anda. Reputasi ' + CONFIG.PEGAWAI.rep + '.' }); }
    });
    // peristiwa
    var P = CONFIG.PERISTIWA, now = idx(p);
    if (k.peristiwa && now - k.peristiwa.mula >= P.luput) { tambahH(k, P.abai); ev.push({ jenis: 'keluarga', mesej: 'Peristiwa keluarga tidak dijawab. Keharmonian ' + P.abai + '.' }); k.peristiwa = null; }
    if (!k.peristiwa && now - (k.peristiwaAkhir || 0) >= P.setiap && r() < P.peluang) {
      var calon = PERISTIWA.map(function (e) { return { e: e, s: e.syarat(p, k) }; }).filter(function (x) { return !!x.s; });
      if (calon.length) {
        var c = calon[Math.floor(r() * calon.length)]; k.peristiwa = { kod: c.e.kod, mula: now, anak: c.s && c.s.id ? c.s.id : null, sid: c.s && c.s.sid ? c.s.sid : null, ortu: c.s && c.s.ortu ? c.s.ortu : null }; k.peristiwaAkhir = now;
        ev.push({ jenis: 'keluarga', mesej: '📌 Peristiwa keluarga: ' + tajukPeristiwa(p, k) + '. Jawab di tab Profil › Keluarga.' });
      }
    }
  }
  function tahunanAnak(p, k, kesan, ev) {
    k.anak.forEach(function (a) {
      var u = umurAnak(p, a);
      if (u >= 6 && u < CONFIG.KERJAYA_UMUR) { a.didik = clamp((a.didik || 0) + 3 + (a.sifat === 'rajin' ? 3 : 0), 0, 100); }
      if (a.sifat === 'peramah' && u >= 10) { a.minat = clamp(a.minat + 1, 0, 100); }
      if (u === CONFIG.UNI.umur && !a.tahap) { a.tahap = a.didik >= CONFIG.UNI.didik ? 'universiti' : 'kerja'; ev.push({ jenis: 'keluarga', mesej: a.tahap === 'universiti' ? '🎓 ' + a.nama + ' melanjutkan pelajaran ke universiti.' : a.nama + ' mula bekerja selepas tamat sekolah.' }); }
      if (u >= CONFIG.KERJAYA_UMUR && !a.kerjaya) {
        var L = a.laluan || {}, kj = a.sayap || a.minat >= 60 ? 'politik' : (L.perniagaan > L.masyarakat ? 'peniaga' : L.masyarakat > L.perniagaan ? 'aktivis' : (a.tahap === 'universiti' ? 'profesional' : 'peniaga'));
        if (kj === 'peniaga' && !L.perniagaan && a.tahap === 'universiti' && a.didik >= 70) { kj = 'profesional'; }
        a.kerjaya = kj;
        if (kj === 'profesional') { kesan.reputasi = (kesan.reputasi || 0) + 1; }
        if (kj === 'aktivis') { kesan.kesetiaan = Object.assign({}, kesan.kesetiaan || {}); kesan.kesetiaan.akarUmbi = (kesan.kesetiaan.akarUmbi || 0) + 3; }
        if (kj === 'peniaga') { kesan.myr = (kesan.myr || 0) + 5000; }
        ev.push({ jenis: 'keluarga', mesej: a.nama + ' memilih kerjaya ' + NAMA_KERJAYA[kj] + '.' });
      }
    });
  }
  var NAMA_KERJAYA = { politik: 'politik', profesional: 'profesional', peniaga: 'peniaga', aktivis: 'aktivis' };
  function tajukPeristiwa(p, k) {
    var e = k.peristiwa && PERISTIWA.filter(function (x) { return x.kod === k.peristiwa.kod; })[0]; if (!e) { return ''; }
    var a = k.peristiwa.anak ? cariAnak(k, k.peristiwa.anak) : null;
    var sd = (k.peristiwa.sid ? cariSaudara(k, k.peristiwa.sid) : null) || (k.saudara || []).filter(function (x) { return x.kerjaya === 'kontraktor'; })[0];
    var ob = k.peristiwa.ortu && k.ibubapa ? k.ibubapa[k.peristiwa.ortu] : null, ortu = k.peristiwa.ortu ? (k.peristiwa.ortu === 'ayah' ? 'Ayah' : 'Ibu') + (ob && ob.nama ? ' anda, ' + namaDiri(ob.nama) + ',' : ' anda') : 'Ibu bapa anda';
    return e.tajuk.replace('{ortu}', ortu).replace('{saudara}', sd ? namaDiri(sd.nama) : '').replace('{anak}', a ? namaDiri(a.nama) : '').replace('{perayaan}', PERAYAAN[k.kaum || kaumKeluarga(p)] || 'Hari Raya');
  }

  /* Tindakan v14.64 */
  function mula() { var Sv = S(), p = Sv && Sv.loadPlayer(); return p && !p.tamat ? { Sv: Sv, p: p, k: getK(p) } : null; }
  function simpanK(x, kesan, log) { var h = x.Sv.applyEffects(kesan || {}, { kiraTindakan: !!log, patch: { keluarga: x.k }, log: log }); return h; }
  function semakMakan(p, k) {
    if (!k.pasangan) { return 'Belum berkahwin.'; }
    if (k.makanBulan === idx(p)) { return 'Sudah dilaksanakan bulan ini.'; }
    if ((Number(p.ap) || 0) < CONFIG.MAKAN.ap) { return 'AP tidak mencukupi.'; }
    if (!S().cukupDana(p, CONFIG.MAKAN.myr)) { return 'Dana tidak mencukupi.'; }
    return null;
  }
  function makanMalam() {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var e = semakMakan(x.p, x.k); if (e) { return { ok: false, ralat: e }; }
    x.k.makanBulan = idx(x.p); tambahH(x.k, CONFIG.MAKAN.harmoni);
    var h = simpanK(x, { ap: -CONFIG.MAKAN.ap, myr: -CONFIG.MAKAN.myr }, { tindakan: 'makan_malam', nama: 'Makan malam bersama pasangan', peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: 'Makan malam bersama ' + x.k.pasangan.nama + '. Keharmonian +' + CONFIG.MAKAN.harmoni + '.' } : { ok: false, ralat: h.ralat };
  }
  /** Musim kempen semasa: { jenis: 'pemilihan'|'pru', kunci } atau null. */
  function musimKempen(p) {
    var a = p.pru && p.pru.aktif; if (a && a.fasa === 'kempen') { return { jenis: 'pru', kunci: 'pru' + (a.mula || a.id || p.tahun) }; }
    var e = E(); try { if (e && e.adalahTahunPemilihan && e.adalahTahunPemilihan(p.tahun)) { return { jenis: 'pemilihan', kunci: 'pil' + p.tahun }; } } catch (x) { /* tiada */ }
    return null;
  }
  function semakKempenPasangan(p, k) {
    if (!k.pasangan) { return 'Belum berkahwin.'; }
    var m = musimKempen(p); if (!m) { return 'Hanya semasa musim pemilihan parti atau kempen PRU.'; }
    if (k.kempenPasangan === m.kunci) { return 'Pasangan sudah berkempen musim ini.'; }
    return null;
  }
  function kempenPasangan() {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var e = semakKempenPasangan(x.p, x.k); if (e) { return { ok: false, ralat: e }; }
    var m = musimKempen(x.p), C = CONFIG.KEMPEN_PASANGAN, akt = x.k.pasangan.latar === 'aktivis', patch = { keluarga: x.k }, nilai;
    x.k.kempenPasangan = m.kunci; tambahH(x.k, C.harmoni);
    if (m.jenis === 'pru') { var pru = salin(x.p.pru); nilai = C.vs + (akt ? 1 : 0); pru.aktif.voterSupport = clamp((Number(pru.aktif.voterSupport) || 0) + nilai, 0, 100); patch.pru = pru; }
    else { var st = E().getKeadaanPemilihan(x.p); nilai = akt ? CONFIG.LATAR.aktivis.kempen : C.mata; st.kempen.mata = clamp(st.kempen.mata + nilai, 0, 100); patch.pemilihan = st; }
    var h = x.Sv.applyEffects({}, { kiraTindakan: true, patch: patch, log: { tindakan: 'kempen_pasangan', nama: 'Pasangan turun berkempen', peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: x.k.pasangan.nama + ' turun berkempen: ' + (m.jenis === 'pru' ? 'sokongan pengundi +' + nilai + '%' : '+' + nilai + ' mata kempen') + '. Keharmonian ' + C.harmoni + '.' } : { ok: false, ralat: h.ralat };
  }
  function semakMasa(p, k) {
    if (!k.anak.some(function (a) { return umurAnak(p, a) >= CONFIG.MASA.umurMin; })) { return 'Tiada anak berumur ' + CONFIG.MASA.umurMin + ' tahun ke atas.'; }
    if (k.masaBulan === idx(p)) { return 'Sudah dilaksanakan bulan ini.'; }
    if ((Number(p.ap) || 0) < CONFIG.MASA.ap) { return 'AP tidak mencukupi.'; }
    return null;
  }
  var FOKUS = ['politik', 'pelajaran', 'perniagaan', 'masyarakat'];
  /** v16.21: adakah fokus ini memberi kesan kepada anak itu sekarang? */
  function terkesan(p, a, fokus) {
    var u = umurAnak(p, a); if (u < CONFIG.MASA.umurMin) { return false; }
    return fokus === 'politik' ? u >= CONFIG.BIMBING.umurMin : fokus === 'pelajaran' ? u < CONFIG.KERJAYA_UMUR : u >= 12 && !a.kerjaya;
  }
  function bilTerkesan(p, fokus) { return getK(p).anak.filter(function (a) { return terkesan(p, a, fokus); }).length; }
  function masaAnak(fokus) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    if (FOKUS.indexOf(fokus) < 0) { return { ok: false, ralat: 'Fokus tidak sah.' }; }
    var e = semakMasa(x.p, x.k); if (e) { return { ok: false, ralat: e }; }
    var M = CONFIG.MASA, n = 0; x.k.masaBulan = idx(x.p); x.k.masaFokus = fokus; tambahH(x.k, M.harmoni);
    x.k.anak.forEach(function (a) {
      if (!terkesan(x.p, a, fokus)) { return; } n++;
      if (fokus === 'politik') { a.minat = clamp(a.minat + M.minat, 0, 100); }
      else if (fokus === 'pelajaran') { a.didik = clamp((a.didik || 0) + M.didik, 0, 100); }
      else { a.laluan[fokus] += 1; }
    });
    var h = simpanK(x, { ap: -M.ap }, { tindakan: 'masa_anak', nama: 'Masa bersama anak', peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: 'Masa bersama anak (' + LABEL_FOKUS[fokus] + '): ' + n + ' anak terkesan. Keharmonian +' + M.harmoni + '.' } : { ok: false, ralat: h.ralat };
  }
  var LABEL_FOKUS = { politik: 'Politik', pelajaran: 'Pelajaran', perniagaan: 'Perniagaan', masyarakat: 'Masyarakat' };
  function setGaya(g) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    if (!CONFIG.BELANJA.gaya[g]) { return { ok: false, ralat: 'Gaya hidup tidak sah.' }; }
    x.k.gaya = g; var h = simpanK(x, {}); return h.ok ? { ok: true, mesej: 'Gaya hidup kini ' + LABEL_GAYA[g] + '.' } : { ok: false, ralat: h.ralat };
  }
  var LABEL_GAYA = { sederhana: 'Sederhana', selesa: 'Selesa', mewah: 'Mewah' };
  function bolehPegawaiAsas(p) { return kerajaan(p) || pangkatPemain(p) >= CONFIG.PEGAWAI.pangkat; }
  function semakPegawai(p, k, a) {
    if (!a) { return 'Anak tidak dijumpai.'; }
    if (a.pegawai) { return 'Sudah menjadi Pegawai Khas.'; }
    if (umurAnak(p, a) < CONFIG.PEGAWAI.umur) { return 'Umur minimum ' + CONFIG.PEGAWAI.umur + ' tahun.'; }
    if (!bolehPegawaiAsas(p)) { return 'Perlu jawatan kerajaan atau Ketua Bahagian ke atas.'; }
    if (p.lantikan && p.lantikan.pa) { return 'Anda sudah ada Pembantu Peribadi. Pilih seorang sahaja.'; }   // v16.29
    if (k.anak.some(function (x) { return x.pegawai; })) { return 'Hanya seorang anak boleh menjadi Pegawai Khas.'; }
    return null;
  }
  function lantikPegawai(id) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var a = cariAnak(x.k, id), e = semakPegawai(x.p, x.k, a); if (e) { return { ok: false, ralat: e }; }
    a.pegawai = true; var h = simpanK(x, {}, { tindakan: 'pegawai_khas', nama: 'Melantik ' + a.nama + ' sebagai Pegawai Khas', peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: a.nama + ' dilantik sebagai Pegawai Khas: AP +' + CONFIG.PEGAWAI.ap + ' sebulan, gaji RM ' + CONFIG.PEGAWAI.gaji.toLocaleString('en') + ' sebulan.' } : { ok: false, ralat: h.ralat };
  }
  function berhentiPegawai(id) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var a = cariAnak(x.k, id); if (!a || !a.pegawai) { return { ok: false, ralat: 'Bukan Pegawai Khas.' }; }
    a.pegawai = false; var h = simpanK(x, {}); return h.ok ? { ok: true, mesej: a.nama + ' tamat berkhidmat sebagai Pegawai Khas.' } : { ok: false, ralat: h.ralat };
  }
  function semakSokong(p, k, a) {
    if (!a || !a.sayap || a.sayap === 'utama') { return 'Anak perlu ahli sayap parti.'; }
    if (a.aras >= ARAS.length - 1) { return 'Sudah di jawatan sayap tertinggi.'; }
    if (a.sokong) { return 'Sokongan sudah diberi untuk pemilihan seterusnya.'; }
    if ((Number(p.ap) || 0) < CONFIG.SOKONG.ap) { return 'AP tidak mencukupi.'; }
    if (!S().cukupDana(p, CONFIG.SOKONG.myr)) { return 'Dana tidak mencukupi.'; }
    return null;
  }
  function sokongAnak(id) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var a = cariAnak(x.k, id), e = semakSokong(x.p, x.k, a); if (e) { return { ok: false, ralat: e }; }
    a.sokong = true; var h = simpanK(x, { ap: -CONFIG.SOKONG.ap, myr: -CONFIG.SOKONG.myr }, { tindakan: 'sokong_anak', nama: 'Menyokong kempen ' + a.nama, peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: 'Anda akan berkempen untuk ' + a.nama + ' pada pemilihan seterusnya: peluang naik +' + Math.round(CONFIG.SOKONG.peluang * 100) + '%, risiko nepotisme lebih tinggi.' } : { ok: false, ralat: h.ralat };
  }
  function semakPeristiwa(p, k, pil) {
    var e = k.peristiwa && PERISTIWA.filter(function (z) { return z.kod === k.peristiwa.kod; })[0]; if (!e) { return 'Tiada peristiwa.'; }
    var c = e[pil]; if (!c) { return 'Pilihan tidak sah.'; }
    if (c.kesan.ap && (Number(p.ap) || 0) < -c.kesan.ap) { return 'AP tidak mencukupi.'; }
    if (c.kesan.myr < 0 && !S().cukupDana(p, -c.kesan.myr)) { return 'Dana tidak mencukupi.'; }
    return null;
  }
  /** v16.76: kesan pilihan peristiwa semasa (untuk pengesahan Risiko SPRM). */
  function kesanPeristiwa(p, pil) { var k = getK(p), e = k && k.peristiwa ? PERISTIWA.filter(function (z) { return z.kod === k.peristiwa.kod; })[0] : null; return e && e[pil] ? e[pil].kesan || {} : {}; }
  function jawabPeristiwa(pil) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var er = semakPeristiwa(x.p, x.k, pil); if (er) { return { ok: false, ralat: er }; }
    var e = PERISTIWA.filter(function (z) { return z.kod === x.k.peristiwa.kod; })[0], c = e[pil].kesan, a = x.k.peristiwa.anak ? cariAnak(x.k, x.k.peristiwa.anak) : null;
    var kesan = {}; if (c.ap) { kesan.ap = c.ap; } if (c.myr) { kesan.myr = c.myr; } if (c.reputasi) { kesan.reputasi = c.reputasi; } if (c.ip) { kesan.ip = c.ip; } if (c.akarUmbi) { kesan.kesetiaan = { akarUmbi: c.akarUmbi }; } if (c.ajk) { kesan.kesetiaan = Object.assign(kesan.kesetiaan || {}, { ajk: c.ajk }); }
    if (c.harmoni) { tambahH(x.k, c.harmoni); }
    if (a) { if (c.minat) { a.minat = clamp(a.minat + c.minat, 0, 100); } if (c.didik) { a.didik = clamp((a.didik || 0) + c.didik, 0, 100); } if (c.kahwin) { a.kahwin = true; if (!a.menantu) { a.menantu = janaMenantu(x.p, x.k, a, c.kaumLain ? 'kaumLain' : 'profesional'); } } if (c.biasiswa) { a.biasiswa = true; }
      if (c.modal) { a.modal = x.p.tahun; } if (c.tadah) { a.tadah = { tahun: x.p.tahun, dari: x.p.parti }; a.sayap = null; a.aras = 0; a.calonPRU = null; a.sokong = false; a.pegawai = false; } }
    if (c.cucu) { x.k.cucuBaru = false; }
    var sdP = x.k.peristiwa.sid ? cariSaudara(x.k, x.k.peristiwa.sid) : null, patchM = {}; if (sdP && c.hubS) { hubS(sdP, c.hubS); }   // v15.11
    if (c.rawat && x.k.peristiwa.ortu && x.k.ibubapa && x.k.ibubapa[x.k.peristiwa.ortu]) { x.k.ibubapa[x.k.peristiwa.ortu].rawat = x.p.tahun; }
    if (c.abai && rngLalai() < 0.3) { ubahMediaK(x.p, patchM, 0, 2); }
    var tj = tajukPeristiwa(x.p, x.k); x.k.peristiwa = null;
    var h = x.Sv.applyEffects(kesan, { kiraTindakan: true, pindahan: c.myr > 0, patch: Object.assign({ keluarga: x.k }, patchM), log: { tindakan: 'peristiwa_keluarga', nama: 'Peristiwa keluarga: ' + e[pil].label, peringkat: 'ahli' } });
    if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    kesanLain({ stres: c.stres || 0, sprm: c.sprm || 0, sprmSebab: tj });
    return { ok: true, mesej: 'Keputusan keluarga: ' + e[pil].label + '.' };
  }
  /** Percutian keluarga (stress.js) menambah Keharmonian. */
  function tambahHarmoni(n) { var x = mula(); if (!x || !berkeluarga(x.k)) { return; } tambahH(x.k, n); simpanK(x, {}); }
  /** Kesediaan waris 0-100. */
  function kesediaan(p, a) { var d = jawatanAras(a); return clamp(Math.round(0.5 * a.minat + 0.2 * (a.didik || 0) + (a.aras || 0) * 8 + (a.kerjaya === 'politik' ? 10 : 0) + (umurAnak(p, a) >= CONFIG.WARIS.umur ? 5 : 0) + (a.wakil ? 15 : 0) + (a.lantik ? 10 : 0) + (a.tadah ? -20 : 0) + (d ? 0 : 0)), 0, 100); }   // v14.77: wakil rakyat / berpaling tadah
  function warisTerkuat(p, k) { k = k || getK(p); var b = null; k.anak.forEach(function (a) { var s0 = kesediaan(p, a); if (!b || s0 > b.skor) { b = { id: a.id, nama: a.nama, skor: s0 }; } }); return b; }

  /* ---------- Anak Tokoh ---------- */
  function anakTokoh(p) { var d = p && p.dinasti; return !!(d && d.anakTokohHingga && (parseInt(p.tahun, 10) || 0) <= d.anakTokohHingga); }
  /** Bonus kekuatan calon dalam pemilihan parti peringkat cawangan dan bahagian (election.js). */
  function bonusPemilihan(p, peringkat) { return (anakTokoh(p) && (peringkat === 'cawangan' || peringkat === 'bahagian') ? CONFIG.WARIS.tokohBonus : 0) + (adaBesan(p) ? CONFIG.MENANTU.besan.bonus : 0) + bonusSaudara(p, peringkat); }   // v14.77: besan politik; v15.11: adik-beradik ahli politik

  /* ---------- Waris ---------- */
  function calonWaris(p) {
    if (!p || !p.tamat) { return []; }
    var k = getK(p); try { transisiSayap(p, k, []); } catch (eT) { /* abai */ }   // v15.20: simpanan lama: jawatan sayap ikut had umur (bukan Ketua Puteri pada umur 72)
    var out = k.anak.filter(function (a) { return umurAnak(p, a) >= CONFIG.WARIS.umur; }).map(function (a) {
      return { id: a.id, nama: a.nama, j: a.j, umur: umurAnak(p, a), minat: a.minat, sayap: a.sayap, aras: a.aras || 0, sayapTahun: a.sayapTahun, jawatan: (jawatanAras(a) || {}).jawatan || null, hubungan: 'anak', kesediaan: kesediaan(p, a), wakil: a.wakil && a.wakil.jenis === 'ADUN' ? a.wakil.kerusi : null, lantik: a.lantik ? { kod: a.lantik.kod, nama: a.lantik.nama } : null };   // v16.39 (baris 136)
    });
    if (out.length) { return out; }
    k.anak.forEach(function (a) { (a.cucu || []).forEach(function (c0, ci) { var u = umurAnak(p, c0); if (u >= CONFIG.WARIS.umur) { out.push({ id: a.id + 'c' + ci, nama: c0.nama, j: c0.j, umur: u, minat: 30, sayap: null, aras: 0, jawatan: null, hubungan: 'cucu', kesediaan: 20 }); } }); });   // v14.77: generasi ketiga
    if (out.length) { return out; }
    var r = benih(p.id + '|' + p.nama + '|' + p.tamat.tahun), kk = { kaum: k.kaum || kaumKeluarga(p), pasangan: k.pasangan }, sendiri = k.anak.length > 0 || !!k.pasangan;
    return [0, 1].map(function (i) {
      var j = i === 0 ? 'L' : 'P', saudara = sendiri ? true : r() < 0.5;
      return { id: 'jana' + i, nama: saudara ? janaNama(r, j, kk.kaum) : namaAnak(r, j, p, kk), j: j, umur: 25 + Math.floor(r() * 11), minat: 40, sayap: null, aras: 0, jawatan: null, hubungan: saudara ? 'anak saudara' : 'anak', jana: true };
    });
  }
  function skorGenerasi(t) {
    var pr = t.pilihanRaya || {}, kj = (pr.jawatanKerajaan || []).length + (pr.kabinetSemasa ? 1 : 0);
    var pm = (pr.jawatanKerajaan || []).indexOf('Perdana Menteri') >= 0 || pr.kabinetSemasa === 'Perdana Menteri';
    return Math.round((Number(t.pangkatTertinggi) || 0) * 50 + (Number(pr.menang) || 0) * 40 + kj * 60 + (t.gelarList || []).length * 25 + (pm ? 300 : 0));
  }
  function rekodGenerasi(p, dn) {
    var t = p.tamat || {}, pr = t.pilihanRaya || {}, G = modul('MyPolitikGelaran', 'gelaran.js'), aw = '';
    try { aw = G && G.awalan ? G.awalan(p) : ''; } catch (e) { aw = ''; }
    return { gen: dn.generasi.length + 1, nama: aw + p.nama, j: jantinaPemain(p), dari: dn.tahunMula || CONFIG.TAHUN_MULA, hingga: t.tahun || p.tahun,
      jawatan: t.jawatanTertinggi || 'Ahli Biasa', kerajaan: (pr.jawatanKerajaan || []).slice(-2).join(', ') || pr.kabinetSemasa || '', menang: Number(pr.menang) || 0, akhir: /^Yang di-Pertua/.test(String(t.jawatanAkhir || '')) ? t.jawatanAkhir : undefined,
      sebab: t.tajuk || '', umur: t.umur || null, skor: skorGenerasi(t), parti: p.parti };
  }
  function skorDinasti(dn) { return dn.generasi.reduce(function (s, g) { return s + (Number(g.skor) || 0); }, 0); }

  /** v16.39 (baris 136): dunia politik kekal (kerusi, jadual PRU, pemerintah, populariti parti) dan waris membawa jawatan ADUN / MB / Menteri / Pengerusi sendiri. */
  function warisiDunia(p, h, c, k) {
    ['kerusiNasional', 'pemerintah', 'popParti', 'kparti', 'gerakan'].forEach(function (f) { if (p[f] !== undefined) { h[f] = salin(p[f]); } });
    var bp = p.negeriBP && p.negeriBP.pengerusi; if (bp && !bp.pemain) { h.negeriBP = salin(p.negeriBP); if (c.lantik && c.lantik.kod === 'pengerusi') { h.negeriBP.pengerusi = { id: 'pemain', nama: c.nama, bahagian: h.bahagian || '', pemain: true }; h.negeriBP.ajk = (h.negeriBP.ajk || []).filter(function (x) { return x.id !== 'pemain'; }); } }
    var R = modul('MyPolitikPRU', 'pru.js'), pr = R && p.pru ? R.getPRU(salin(p)) : null; if (!pr) { return; }
    var n = { status: null, statusKedua: null, aktif: null, sejarah: [] }; ['tahunPRU', 'bulanPRU', 'mulaIdx', 'krisisSudah', 'hubunganGabungan', 'jadualPBB', 'jenisPBB', 'riwayat', 'nasional', 'sejarahNasional'].forEach(function (f) { if (pr[f] !== undefined) { n[f] = salin(pr[f]); } });
    if (c.wakil) {
      var M = modul('MyPolitikPemerintah', 'pemerintah.js'), q = M ? M.kini(p) : null, kg = !!(q && q.k && q.k.negeri ? q.k.negeri.kami : q && q.negeri && q.negeri.kami), a = (k.anak || []).filter(function (z) { return z.id === c.id; })[0] || {};
      n.status = { jenis: 'ADUN', kerusi: c.wakil, sejakTahun: (a.wakil && a.wakil.tahun) || h.tahun, sejakBulan: 1, kerajaan: kg };
    }
    h.pru = n;
    if (c.lantik && c.lantik.kod === 'menteri') { var SN = modul('MyPolitikSenat', 'senat.js'); if (SN) { var sn = SN.getSN(h); sn.aktif = SN.baharu(h, 'pm'); h.senat = sn; } }   // Menteri bukan Ahli Parlimen: Senator
  }
  /** v16.67 (baris 192): pusaka = wang (tunai, bank dan saham 25%), aset (jual semua 50% atau simpan satu), IP 10% (maks 100), rumah, yayasan, kesan skandal. */
  function pusaka(p) {
    var W0 = CONFIG.WARIS, H = modul('MyPolitikHarta', 'harta.js'), KW = modul('MyPolitikKewangan', 'kewangan.js'), X = SPRM(), k = getK(p), a = [], bank = 0, sab = false;
    try { var h = H.getHarta(p); a = H.ASET.filter(function (z) { return h.aset[z.id]; }).map(function (z) { return { id: z.id, ikon: z.ikon, nama: z.nama, harga: z.harga }; }); } catch (e) { a = []; }
    try { bank = Math.max(0, Number(KW.nilaiBersih(p)) || 0); } catch (e) { bank = 0; }
    try { sab = !!(X && X.pernahSabit && X.pernahSabit(p)); } catch (e) { sab = false; }
    var nilai = a.reduce(function (t, z) { return t + z.harga; }, 0);
    return { dana: 1000 + Math.round(W0.danaKadar * (Math.max(0, Number(p.myr) || 0) + bank)) + (Number(k.amanah) || 0), aset: a, tunaiAset: Math.round(nilai * W0.asetKadar), ip: Math.min(W0.ipMaks, Math.round((Number(p.ip) || 0) * W0.ipKadar)), rumah: k.rumah || null, yayasan: k.yayasan || null, skandal: sab ? W0.skandal.rep : 0 };
  }
  /** v16.85 (baris 328): kerusi pemain yang tamat dikosongkan; waris bertanding dalam PRK selepas 2 bulan. Pulang { jenis, nama, sebab, restu } atau null. */
  var PRKW = { bulan: 2, simpati: 6, sebelumPRU: 6 };
  function prkWaris(p, c) {
    var R = modul('MyPolitikPRU', 'pru.js'), pr = R && p && p.tamat ? R.getPRU(salin(p)) : null; if (!pr || pr.aktif) { return null; }
    var s = [pr.status, pr.statusKedua].filter(function (z) { return z && (z.jenis === 'MP' || z.jenis === 'ADUN') && !z.bebas && !(z.jenis === 'ADUN' && c.wakil); }).sort(function (a) { return a.jenis === 'MP' ? -1 : 1; })[0]; if (!s || (R.dipecat && R.dipecat(p))) { return null; }
    var t = p.tamat, i = (parseInt(t.tahun || p.tahun, 10) || 0) * 12 + (parseInt(t.bulan || p.bulan, 10) || 1); if (pr.tahunPRU * 12 + pr.bulanPRU - i < PRKW.sebelumPRU) { return null; }
    var ks = c.kesediaan == null ? 20 : c.kesediaan;
    return { jenis: s.jenis === 'MP' ? 'PARLIMEN' : 'DUN', nama: s.kerusi || (s.jenis === 'MP' ? p.bahagian : p.dun), sebab: t.sebab === 'meninggal' ? 'kematian' : 'peletakan', restu: clamp(Math.round(30 + 0.4 * ks + 0.2 * (Number(p.reputasi) || 0) + (c.sayap || c.aras ? 5 : -5)), 20, 95), simpati: t.sebab === 'meninggal' ? PRKW.simpati : 0, i: i + PRKW.bulan };
  }
  /** Teruskan permainan sebagai waris (indeks dalam calonWaris). Pulang { ok, profil, mesej }. */
  function teruskan(i, simpanAset) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p || !p.tamat) { return { ok: false, ralat: 'Kerjaya belum tamat.' }; }
    var c = calonWaris(p)[i]; if (!c) { return { ok: false, ralat: 'Waris tidak sah.' }; }
    var D = Dt(), Y = SY(), W0 = CONFIG.WARIS, dn = getDn(p), k = getK(p);
    dn.nama = dn.nama || namaDinasti(p);
    dn.generasi = dn.generasi.concat([rekodGenerasi(p, dn)]);
    var dem = D && D.tentukanDemografi ? D.tentukanDemografi(c.j, c.umur, p.parti) : null;
    if (!dem) { return { ok: false, ralat: 'Data demografi waris tidak sah.' }; }
    var kel = Y && Y.kelayakan ? Y.kelayakan(c.j, c.umur, p.parti) : {}, sy = c.sayap && kel[c.sayap] && kel[c.sayap].boleh ? c.sayap : (Y && Y.cadangan ? Y.cadangan(c.j, c.umur, p.parti) : 'utama');
    var cw = Object.assign({}, p.cawanganInfo || {}, { idSheet: p.id, id: p.id, negeri: p.negeri, bahagianNama: p.bahagian, dunNama: p.dun, nama: p.cawangan });
    if (p.cawanganInfo && p.cawanganInfo.kumpulan) { cw.kumpulan = p.cawanganInfo.kumpulan; }
    var st = p.settings || {};
    var h = Sv.buildPlayerProfile({ nama: c.nama, demografik: dem, cawangan: cw, parti: p.parti, blokPBB: p.blokPBB, komunitiPBS: p.komunitiPBS, dunInfo: p.dunInfo,
      sayap: sy, avatar: dem.kod, currentLang: st.currentLang, difficultyLevel: st.difficultyLevel, careerBackground: p.careerBackground, pendidikan: 'ijazah', tahunAhli: 0 });
    var BSR = p.bersara ? modul('MyPolitikBersara', 'bersara.js') : null, bw = BSR ? BSR.bonusWaris(p) : null;   // v17.20: masa berjalan semasa bersara
    var tahun = parseInt(bw ? p.tahun : p.tamat.tahun || p.tahun, 10), bulan = parseInt(bw ? p.bulan : p.tamat.bulan || p.bulan, 10) || 1;
    h.tahun = tahun; h.bulan = bulan;
    h.demografik.umur = c.umur - Math.max(0, tahun - CONFIG.TAHUN_MULA);      // umur pendaftaran maya: umurSemasa() = umur sebenar waris
    h.reputasi = clamp(Math.round(W0.reputasiAsas + W0.reputasiKadar * (Number(p.reputasi) || 0)), 0, 100);
    if (bw) { h.reputasi = clamp(h.reputasi + bw.rep, 0, 100); if (h.kesetiaan) { h.kesetiaan.akarUmbi = clamp((Number(h.kesetiaan.akarUmbi) || 0) + bw.akar, 0, 100); } }   // v17.20
    var PNw = modul('MyPolitikPencen', 'pencen.js'); if (PNw) { h.pencen = PNw.warisi(p); }   // v16.51: pencen terbitan
    var LG = modul('MyPolitikLegasiPM', 'legasi-pm.js'); if (LG) { h.reputasi = clamp(h.reputasi + LG.bonusWaris(p), 0, 100); var lw = LG.warisi(p); if (lw) { h.lpm = lw; } }   // v16.44
    var ps = pusaka(p), sa = ps.aset.filter(function (z) { return z.id === simpanAset; })[0]; h.myr = ps.dana + (sa ? 0 : ps.tunaiAset);   // v14.77: amanah keluarga 100%; v16.67: aset
    if (sa) { h.harta = { aset: {} }; h.harta.aset[sa.id] = true; }
    if (ps.skandal) { h.reputasi = clamp(h.reputasi + ps.skandal, 0, 100); dn.skandalHingga = tahun + W0.skandal.tahun; } else { delete dn.skandalHingga; }
    var kekal = c.sayap && c.sayap === h.sayap && c.aras > 0, d = kekal ? jawatanAras(c) : null;
    h.ip = 10 + (d ? c.aras * W0.ipAras : 0) + ps.ip;
    h.keahlian = { sejakTahun: c.sayap ? (c.sayapTahun || tahun) : tahun, sejakBulan: 1 };
    if (d) { h.jawatanList = [{ kod: d.kod, jawatan: d.jawatan, peringkat: d.peringkat, kumpulan: d.kumpulan, sayap: d.sayap, pangkat: d.pangkat, tahun: tahun }]; h.jawatan = d.jawatan; }
    dn.tahunMula = tahun; dn.umurMula = c.umur; dn.anakTokohHingga = tahun + W0.tokohTahun - 1; dn.tahunNepotisme = tahun;
    h.dinasti = dn; if (p.partiSendiri) { h.partiSendiri = p.partiSendiri; } if (p.tg && p.tg.parti === h.parti) { h.tg = p.tg; }   // v16.11: waris mewarisi parti sendiri
    h.keluarga = { kaum: k.kaum || kaumKeluarga(p), pasangan: null, anak: [], tahunProses: tahun,
      adik: k.anak.filter(function (a) { return a.id !== c.id; }).map(function (a) { return a.nama; }) };
    if (p.agama) { h.agama = p.agama; }   // v16.97
    if (p.garam) { h.garam = p.garam; }   // v17.29
    rumahTanggaWaris(k, c, h.keluarga, h);
    if (k.rumah) { h.keluarga.rumah = salin(k.rumah); } if (k.yayasan) { h.keluarga.yayasan = salin(k.yayasan); }   // v16.67
    var pw = prkWaris(p, c); if (pw) { h.prkWaris = pw; } if (p.sakit && p.sakit.padam) { h.sakit = { padam: true }; }   // v16.85
    warisiDunia(p, h, c, k);
    keluargaWaris(p, k, c, h.keluarga, tahun);                                // v15.20: ibu bapa = generasi lalu, adik-beradik = anak lain
    h.dicipta = new Date().toISOString();
    var r = Sv.savePlayer(h);
    if (!r || !r.ok) { return { ok: false, ralat: (r && r.ralat) || 'Gagal menyimpan waris.' }; }
    if (c.lantik && (c.lantik.kod === 'mb' || c.lantik.kod === 'menteri') && KB() && KB().warisJawatan) { KB().warisJawatan(c.lantik.kod, c.lantik.nama); h = Sv.loadPlayer(); }   // v16.39
    return { ok: true, profil: h, mesej: c.nama + ' meneruskan perjuangan ' + dn.nama + ' (Generasi ' + (dn.generasi.length + 1) + ').' };
  }

  /** v17.29 (baris 237): waris yang sudah berkahwin membawa pasangan dan anaknya (menantu dan cucu generasi lalu), dan bermula dengan AP penuh sebulan. */
  function rumahTanggaWaris(k, c, kw, h) {
    var a = (k.anak || []).filter(function (z) { return z.id === c.id; })[0], m = a && a.menantu, L = Object.keys(CONFIG.LATAR), r = benih('warisKeluarga|' + c.id + '|' + c.nama), t = h.tahun;
    if (m && m.nama && !m.meninggal) {
      kw.pasangan = { nama: m.nama, j: m.j || (c.j === 'L' ? 'P' : 'L'), lahir: Number(m.lahir) || (Number(a.lahir) || t - c.umur) + Math.floor(r() * 5) - 2, tahun: Number(m.tahun) || t, latar: CONFIG.LATAR[m.latar] ? m.latar : L[Math.floor(r() * L.length)] }; kw.harmoni = CONFIG.HARMONI.awal;
      kw.anak = (a.cucu || []).filter(function (x) { return x && x.nama && !x.meninggal; }).map(function (x, i) { return { id: 'w' + (x.lahir || t) + i, bp: x.bp ? 1 : undefined, nama: x.nama, j: x.j === 'P' ? 'P' : 'L', lahir: Number(x.lahir) || t, minat: 10 + Math.floor(r() * 21), sayap: null, aras: 0, bimbing: 0, sifat: CONFIG.SIFAT[Math.floor(r() * CONFIG.SIFAT.length)], laluan: { perniagaan: 0, masyarakat: 0 } }; });
    }
    var Cl = modul('MyPolitikCalendar', 'calendar.js'); try { if (Cl && Cl.apTetapan) { var at = Cl.apTetapan(h); h.ap = Math.max(Number(h.ap) || 0, Math.min(at.maks, at.bulanan)); } } catch (e) { /* kekal lalai */ }
  }
  /** v17.66 (baris 519): pekerjaan ibu atau bapa waris = jawatan sebenar generasi lalu, bukan "Pesara guru" rawak. */
  function kerjayaIbuBapa(p, k) {
    var g = p.dinasti && Array.isArray(p.dinasti.generasi) ? p.dinasti.generasi[p.dinasti.generasi.length - 1] : null, o = g && k.ibubapa && k.ibubapa[g.j === 'P' ? 'ibu' : 'ayah']; if (!o || !o.tetap) { return; }
    var jw = g.akhir || (/Yang di-Pertua/.test(String(g.sebab || '')) ? 'Yang di-Pertua Negeri' : '') || String(g.kerajaan || '').split(', ').pop() || (g.jawatan && g.jawatan !== 'Ahli Biasa' ? g.jawatan : ''); o.kerjaya = jw || 'Ahli politik'; o.bekas = true;
  }
  function bersihPenuh(n) { var x = String(n || ''), y; do { y = x; x = bersih(x).replace(/^(Haji|Hajah)\s+/, ''); } while (x !== y); return x; }
  /** v15.20: simpanan waris lama: ibu/bapa = generasi lalu (bukan nama rawak); tahun wafat diisi. */
  function selarasWarisLama(p, k) {
    var b = k.ibubapa, dn = p && p.dinasti, g = dn && Array.isArray(dn.generasi) ? dn.generasi[dn.generasi.length - 1] : null, I = CONFIG.IBUBAPA;
    if (b && g && g.nama && !k.warisSelaras) {
      var kod = g.j === 'P' ? 'ibu' : 'ayah', o = b[kod] || (b[kod] = {}), hingga = parseInt(g.hingga, 10) || parseInt(p.tahun, 10) || 0;
      if (!o.tetap) { o.nama = bersihPenuh(g.nama); o.hidup = false; o.wafat = hingga; if (g.umur) { o.lahir = hingga - g.umur; } o.tetap = true; }
      k.warisSelaras = true;
    }
    if (b) { ['ayah', 'ibu'].forEach(function (kd) { var o = b[kd]; if (o && !o.hidup && !o.wafat && isFinite(Number(o.lahir))) { o.wafat = Math.min(parseInt(p.tahun, 10) || 0, Number(o.lahir) + I.maks); } }); }
  }
  /** v15.20: waris mewarisi keluarga sebenar: ayah/ibu = pemain lalu + pasangannya; adik-beradik = anak lain (umur, jantina, kerjaya kekal). */
  function keluargaWaris(p, k, c, kw, tahun) {
    var I = CONFIG.IBUBAPA, jP = jantinaPemain(p), bh0 = p.bersara, umurM = bh0 ? (bh0.wafat ? bh0.wafat.umur : umurPemain(p)) : parseInt((p.tamat && p.tamat.umur), 10) || umurPemain(p), lahirM = tahun - umurM - (bh0 && bh0.wafat ? tahun - bh0.wafat.tahun : 0);
    var KRw = KRm(), glW = KRw ? KRw.gelaranPemain(p) : '', nmW = bersihPenuh(p.nama), diri = { nama: glW && !KRw.gelaranDariNama(nmW, jP) ? glW + ' ' + nmW : nmW, lahir: lahirM, hidup: false, wafat: bh0 && bh0.wafat ? bh0.wafat.tahun : tahun, tetap: true }; if (bh0 && !bh0.wafat) { diri.hidup = true; delete diri.wafat; }   // v17.20: ibu atau bapa masih hidup dan boleh dilawati
    var ps = k.pasangan && k.pasangan.nama ? { nama: k.pasangan.nama, lahir: Number(k.pasangan.lahir) || lahirM + 3, tetap: true } : null;
    if (ps) { ps.hidup = tahun - ps.lahir <= I.maks; if (!ps.hidup) { ps.wafat = Math.min(tahun, ps.lahir + I.maks); } }
    var lain = ps || { lahir: lahirM + (jP === 'L' ? 4 : -3), hidup: false };
    if (!lain.hidup && !lain.wafat) { lain.wafat = Math.min(tahun, lain.lahir + I.maks); }
    kw.ibubapa = jP === 'L' ? { ayah: diri, ibu: lain } : { ayah: lain, ibu: diri };
    var anakW = (k.anak || []).filter(function (a) { return a.id === c.id; })[0], lahirW = anakW && isFinite(Number(anakW.lahir)) ? Number(anakW.lahir) : tahun - c.umur;
    kw.saudara = (k.anak || []).filter(function (a) { return a.id !== c.id && a.nama; }).map(function (a, i) {
      var lh = isFinite(Number(a.lahir)) ? Number(a.lahir) : lahirW + 2, pol = a.kerjaya === 'politik' || !!a.sayap || !!a.wakil;
      var x = { id: 's' + i, nama: a.nama, j: a.j === 'P' ? 'P' : 'L', lahir: lh, tua: lh < lahirW, kerjaya: pol ? 'politik' : a.kerjaya === 'peniaga' ? 'kontraktor' : 'penjawat', hub: 60 };
      if (pol) { x.aras = Math.min(3, Math.max(0, Math.ceil((Number(a.aras) || 0) / 2))); x.parti = p.parti || null; }
      return x;
    });
  }

  /* ---------- v14.77: keluarga besar, menantu & cucu, serah kerusi, pasangan, harta, media ---------- */
  var KAUM_LAIN = { melayu: 'cina', cina: 'melayu', india: 'melayu', dayak: 'cina', kdm: 'melayu' };
  var JAWATAN_BESAN = ['Naib Presiden', 'Ketua Wanita', 'Bendahari Agung', 'Ketua Bahagian'];
  var LABEL_MENANTU = { besan: '🤝 Anak tokoh parti', peniaga: '💼 Anak ahli perniagaan', profesional: '🩺 Profesional', kaumLain: '🌏 Pilihan anak (berlainan kaum)' };
  /** Lengkapkan ibu bapa dan adik-beradik secara berbenih (simpanan lama dan pemain baharu). */
  function lengkapBesar(p, k) {
    var I = CONFIG.IBUBAPA, lahirP = (parseInt(p.tahun, 10) || CONFIG.TAHUN_MULA) - umurPemain(p), r;
    if (!k.ibubapa || typeof k.ibubapa !== 'object') {
      r = benih('ibubapa|' + p.id + '|' + p.nama);
      var ay = lahirP - (I.bezaMin + 2 + Math.floor(r() * (I.bezaMaks - I.bezaMin))), ib = lahirP - (I.bezaMin + Math.floor(r() * (I.bezaMaks - I.bezaMin - 2)));
      k.ibubapa = { ayah: { lahir: ay, hidup: (parseInt(p.tahun, 10) || 0) - ay <= I.maks }, ibu: { lahir: ib, hidup: (parseInt(p.tahun, 10) || 0) - ib <= I.maks } };
    }
    if (!Array.isArray(k.saudara)) {
      r = benih('saudara|' + p.id + '|' + p.nama); var kaum = k.kaum || kaumKeluarga(p), Sd = CONFIG.SAUDARA, KJ = Sd.kerjaya;
      var nama = Array.isArray(k.adik) && k.adik.length ? k.adik.slice(0, Sd.maks) : null, n = nama ? nama.length : Sd.min + Math.floor(r() * (Sd.maks - Sd.min + 1));
      k.saudara = []; for (var i = 0; i < n; i++) { var j = r() < 0.5 ? 'L' : 'P'; k.saudara.push({ nama: nama ? nama[i] : janaNama(r, j, kaum), j: j, kerjaya: KJ[Math.floor(r() * KJ.length)], tua: r() < 0.5 }); }
    }
  }
  function pendapatanMenantu(k) { return k.anak.filter(function (a) { return a.menantu && a.menantu.jenis === 'peniaga'; }).length * CONFIG.MENANTU.peniaga.myr; }
  function adaBesan(p) { var k = p && p.keluarga; return !!(k && Array.isArray(k.anak) && k.anak.some(function (a) { return a.menantu && a.menantu.jenis === 'besan' && !a.menantu.jatuh; })); }
  function janaMenantu(p, k, a, jenis, r) {
    r = r || benih('menantu|' + a.id + '|' + jenis + '|' + p.tahun); var kaum = jenis === 'kaumLain' ? (KAUM_LAIN[k.kaum || kaumKeluarga(p)] || 'cina') : (k.kaum || kaumKeluarga(p)), j = a.j === 'L' ? 'P' : 'L';
    var m = { nama: janaNama(r, j, kaum), j: j, jenis: jenis, tahun: p.tahun };
    if (jenis === 'besan') { m.besan = "Dato' " + janaNama(r, 'L', kaum); m.jawatanBesan = JAWATAN_BESAN[Math.floor(r() * JAWATAN_BESAN.length)]; }
    return m;
  }
  /** Tiga calon menantu (berbenih ikut tahun). */
  function calonMenantu(p, k, a) { return ['besan', 'peniaga', 'profesional'].map(function (jn) { return janaMenantu(p, k, a, jn, benih('calonMenantu|' + a.id + '|' + jn + '|' + p.tahun)); }); }
  function semakJodoh(p, k, a) {
    var M = CONFIG.MENANTU; if (!a) { return 'Anak tidak dijumpai.'; }
    if (a.kahwin) { return 'Sudah berkahwin.'; }
    if (umurAnak(p, a) < M.umur) { return 'Umur minimum ' + M.umur + ' tahun.'; }
    if ((Number(p.ap) || 0) < M.ap) { return 'AP tidak mencukupi.'; }
    if (!S().cukupDana(p, M.myr)) { return 'Dana tidak mencukupi.'; }
    return null;
  }
  function jodohkan(id, jenis) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var a = cariAnak(x.k, id), e = semakJodoh(x.p, x.k, a); if (e) { return { ok: false, ralat: e }; }
    var c = calonMenantu(x.p, x.k, a).filter(function (m) { return m.jenis === jenis; })[0]; if (!c) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var M = CONFIG.MENANTU, kesan = { ap: -M.ap, myr: -M.myr }, ms = '';
    a.kahwin = true; a.menantu = c;
    if (jenis === 'besan') { kesan.kesetiaan = { ajk: M.besan.ajk }; ms = ' Kesetiaan AJK +' + M.besan.ajk + ', kekuatan pemilihan +' + M.besan.bonus + '.'; }
    if (jenis === 'peniaga') { ms = ' Dana keluarga +RM ' + M.peniaga.myr.toLocaleString('en') + ' sebulan.'; }
    if (jenis === 'profesional') { tambahH(x.k, M.profesional.harmoni); ms = ' Keharmonian +' + M.profesional.harmoni + '.'; }
    var h = simpanK(x, kesan, { tindakan: 'kahwin_anak', nama: 'Perkahwinan ' + a.nama, peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: '💒 ' + namaDiri(a.nama) + ' berkahwin dengan ' + c.nama + '.' + ms } : { ok: false, ralat: h.ralat };
  }
  /** Proses tahunan (Januari). */
  function tahunan77(p, k, kesan, ev, r) {
    var C = CONFIG, ks = function () { kesan.kesetiaan = Object.assign({}, kesan.kesetiaan || {}); return kesan.kesetiaan; };
    // cucu
    k.anak.forEach(function (a) {
      var u = umurAnak(p, a);
      if (a.kahwin && u <= C.CUCU.umurMaks && a.cucu.length < C.CUCU.maks && r() < C.CUCU.peluang) {
        var j = r() < 0.5 ? 'L' : 'P', baru = !k.anak.some(function (z) { return z.cucu && z.cucu.length; });
        var bpC = bapaCucu(a), nmC = janaNama(r, j, k.kaum || kaumKeluarga(p), 0); a.cucu.push(bpC ? { nama: namaIkutBapa(nmC, j, bpC, k.kaum || kaumKeluarga(p)), j: j, lahir: p.tahun, bp: 1 } : { nama: nmC, j: j, lahir: p.tahun });
        if (baru) { k.cucuBaru = true; }
        ev.push({ jenis: 'keluarga', mesej: '🍼 ' + namaDiri(a.nama) + ' dikurniakan anak ' + (j === 'L' ? 'lelaki' : 'perempuan') + '. Anda menjadi ' + (baru ? 'datuk / nenek buat kali pertama' : 'datuk / nenek sekali lagi') + '.' });
      }
      if (a.menantu && a.menantu.jenis === 'besan' && !a.menantu.jatuh && r() < C.MENANTU.besan.jatuh) {
        a.menantu.jatuh = p.tahun; kesan.reputasi = (kesan.reputasi || 0) + C.MENANTU.besan.rep;
        ev.push({ jenis: 'keluarga', mesej: '📰 Besan anda, ' + a.menantu.besan + ', terpalit skandal. Anda turut dikaitkan: Reputasi ' + C.MENANTU.besan.rep + '.' });
      }
      if (a.menantu && a.menantu.jenis === 'peniaga' && kerajaan(p)) { kesan.sprm = (kesan.sprm || 0) + C.MENANTU.peniaga.sprm; kesan.sprmSebab = 'Perniagaan keluarga menantu'; }
      if (a.modal && a.modal < p.tahun && r() < C.MODAL.pulang) { kesan.myr = (kesan.myr || 0) + C.MODAL.dividen; ev.push({ jenis: 'keluarga', mesej: '💼 Perniagaan ' + namaDiri(a.nama) + ' maju: dividen RM ' + C.MODAL.dividen.toLocaleString('en') + ' kepada anda.' }); }
    });
    // ibu bapa
    var I = C.IBUBAPA, b = k.ibubapa || {};
    [['ayah', 'Ayah'], ['ibu', 'Ibu']].forEach(function (x) {
      var o = b[x[0]]; if (!o || !o.hidup) { return; }
      var u = p.tahun - o.lahir;
      if (u >= I.mati && r() < (u - (I.mati - 5)) * I.kadar * (o.rawat >= p.tahun - 1 ? 0.5 : 1)) {   // v15.11: rawatan ditanggung
        o.hidup = false; o.wafat = p.tahun; kesan.ap = (kesan.ap || 0) + I.ap; ks().akarUmbi = (kesan.kesetiaan.akarUmbi || 0) + I.akar; tambahH(k, 3);
        ev.push({ jenis: 'keluarga', mesej: '🕊️ ' + x[1] + ' anda meninggal dunia pada usia ' + u + ' tahun. Orang ramai datang menziarahi: Akar Umbi +' + I.akar + ', AP ' + I.ap + ' (cuti).' });
        if ((k.saudara || []).some(function (z) { return !z.pengkritik && z.hub < SD.pusaka.hub; }) && !k.pusaka) {   // v15.11: pertikaian harta pusaka
          k.pusaka = p.tahun; kesan.reputasi = (kesan.reputasi || 0) + SD.pusaka.rep; tambahH(k, SD.pusaka.harmoni); k.saudara.forEach(function (z) { hubS(z, SD.pusaka.hubSemua); });
          ev.push({ jenis: 'keluarga', mesej: '⚖️ Adik-beradik bertelagah tentang harta pusaka ' + x[1].toLowerCase() + '. Reputasi ' + SD.pusaka.rep + ', Keharmonian ' + SD.pusaka.harmoni + ', hubungan adik-beradik ' + SD.pusaka.hubSemua + '.' });
        }
      }
    });
    // yayasan
    if (k.yayasan) {
      ks().akarUmbi = (kesan.kesetiaan.akarUmbi || 0) + C.YAYASAN.akar;
      var IG = modul('MyPolitikIntegriti', 'integriti.js'), sk = 100; try { sk = IG && IG.getIntegriti ? IG.getIntegriti(p).skor : 100; } catch (e) { sk = 100; }
      if (sk < C.YAYASAN.integriti && r() < C.YAYASAN.risiko) { kesan.sprm = (kesan.sprm || 0) + C.YAYASAN.sprm; kesan.sprmSebab = 'Dana yayasan pasangan'; ev.push({ jenis: 'keluarga', mesej: '⚠️ Isu "dana yayasan": penggunaan dana Yayasan pasangan anda dipersoalkan. Risiko SPRM +' + C.YAYASAN.sprm + '.' }); }
    }
  }
  /* ---------- v15.11 (mockup v15.11-saudara): ibu bapa bernama, hubungan & tindakan adik-beradik ---------- */
  var SD = {
    dewasa: 18, jumpa: { ap: 1, hub: 8, harmoni: 1 }, turun: { bulan: 6, n: 2 },
    maklumat: { ap: 1, ip: 8, integriti: -3, bocor: 0.1, imej: 3, hub: -10 }, kempen: { ap: 2, vs: 2, mata: 2 },
    sokong: { ap: 1, peluang: 0.6, nepotisme: 0.2, rep: -2, arasMaks: 3 }, tuisyen: { ap: 1, myr: 1000, akar: 2, belia: 1 }, jarak: { integriti: 4, hub: -15 },
    terbuka: { ap: 2, myr: 3000, hub: 10, akar: 2, harmoni: 3 }, kritik: { hub: 25, peluang: 0.05, rep: -2 }, pusaka: { hub: 40, rep: -1, harmoni: -6, hubSemua: -5 },
    ziarah: { ap: 1, harmoni: 2, stres: -3 }, restu: { ap: 1, vs: 1, akar: 1 }, rawat: { umur: 70 }
  };
  /** v16.61: jawatan parti tertinggi ikut umur: Ahli 18, AJK Cawangan 20, Ketua Cawangan 25, AJK Bahagian 30, Ketua Bahagian 35 ... */
  var UMUR_ARAS = [18, 20, 25, 30, 35, 40, 45, 50];
  function arasUmur(u) { var n = 0; UMUR_ARAS.forEach(function (m, i) { if (u >= m) { n = i; } }); return n; }
  var ARAS_SD = ['Ahli', 'AJK Cawangan', 'Ketua Cawangan', 'AJK Bahagian'];
  var KJ_AYAH = ['Pesara guru', 'Pesara kerajaan', 'Petani', 'Peniaga kecil', 'Nelayan', 'Pesara tentera'], KJ_IBU = ['Suri rumah', 'Pesara guru', 'Peniaga kecil', 'Jururawat bersara'];
  var SEP = /\s+(bin|binti|bt|bte|a\/l|a\/p|anak)\s+/i;
  /** Nama penuh ayah: nama diri ayah diambil daripada nama pemain ("bin X"), nama datuk dijana (generasi klasik). */
  function namaAyah(p, k) {
    var kaum = k.kaum || kaumKeluarga(p), n = bersih(p.nama), m = n.split(SEP), r = benih('datuk|' + p.id), D = Dt(), KR = KRm();
    if (m.length >= 3) {
      var s0 = m[1].toLowerCase(), sep = /^a\/[lp]$/.test(s0) ? ' a/l ' : s0 === 'anak' ? ' anak ' : ' bin ', x = m.slice(2).join(' ').trim();
      kaum = sep === ' a/l ' ? 'india' : sep === ' anak ' ? 'dayak' : (kaum === 'india' || kaum === 'dayak' || kaum === 'cina' ? 'melayu' : kaum);
      var g = KR && KR.gelaranDariNama ? KR.gelaranDariNama(x, 'L') : '', gen = bersih(janaNama(r, 'L', kaum, 85)).split(SEP), dt = String(gen.length >= 3 ? gen.slice(2).join(' ') : gen[0]).replace(/^(Haji\s+)?(Wan|Nik|Syed|Megat|Raja|Ku|Pengiran|Tengku|Tunku|Engku|Abang|Che)\s+/, '').replace(/^Haji\s+/, '');
      return x + sep + (g ? g + ' ' : '') + dt;
    }
    if (kaum === 'cina') { var w = n.split(/\s+/), kel = w.length >= 3 && /^[A-Z][a-z]+$/.test(w[w.length - 3]) ? w[w.length - 3] : w[0], a0 = janaNama(r, 'L', 'cina', 60).split(/\s+/); return kel + ' ' + a0.slice(-2).join(' '); }
    return janaNama(r, 'L', kaum, 60);
  }
  function lengkapSaudara(p, k) {
    var b = k.ibubapa, r = benih('ibubapa2|' + p.id), kaum = k.kaum || kaumKeluarga(p), kini = parseInt(p.tahun, 10) || 0, sepN = (bersih(p.nama).split(SEP)[1] || '').toLowerCase();
    if (/^a\/[lp]$/.test(sepN)) { kaum = 'india'; } else if (sepN === 'anak') { kaum = 'dayak'; }
    if (b) {
      if (b.ayah) { if (!b.ayah.tetap || !b.ayah.nama) { b.ayah.nama = namaAyah(p, k); } if (!b.ayah.kerjaya) { b.ayah.kerjaya = KJ_AYAH[Math.floor(r() * KJ_AYAH.length)]; } }
      if (b.ibu) { if (!b.ibu.nama) { b.ibu.nama = janaNama(r, 'P', kaum, kini - b.ibu.lahir); var dI = String(b.ibu.nama).split(SEP)[2], dA = b.ayah && b.ayah.nama ? String(b.ayah.nama).split(SEP)[2] : ''; for (var q = 0; q < 4 && dI && dA && dI.replace(/^Haji /, '') === dA.replace(/^\S+ (?=\S)/, '').replace(/^Haji /, ''); q++) { b.ibu.nama = janaNama(r, 'P', kaum, kini - b.ibu.lahir); dI = String(b.ibu.nama).split(SEP)[2]; } } if (!b.ibu.kerjaya) { b.ibu.kerjaya = KJ_IBU[Math.floor(r() * KJ_IBU.length)]; } }
    }
    var lahirP = kini - umurPemain(p), n0 = bersih(p.nama), mm = n0.split(SEP), KR = KRm();
    // v16.80 (baris 272): nama pemain tanpa "bin": guna nama bapa yang tercatat supaya semua adik-beradik sebapa
    if (mm.length < 3 && kaum !== 'cina' && b && b.ayah && b.ayah.nama) { var ma = bersih(b.ayah.nama).split(SEP); if (ma.length >= 3) { mm = [n0, ma[1], ma[0].replace(/^Haji\s+/, '')]; } else if (ma[0] && { melayu: 1, india: 1, dayak: 1 }[kaum]) { mm = [n0, kaum === 'india' ? 'a/l' : kaum === 'dayak' ? 'anak' : 'bin', ma[0].replace(/^Haji\s+/, '')]; } }   // v17.13 (baris 382): nama bapa ditaip tanpa "bin"
    (k.saudara || []).forEach(function (x, i) {
      // nama adik-beradik berkongsi bapa dengan pemain ("<nama> bin/binti <bapa pemain>"; Cina: nama keluarga sama)
      if (mm.length >= 3) {
        var s1 = mm[1].toLowerCase(), sp = /^a\/[lp]$/.test(s1) ? (x.j === 'P' ? ' a/p ' : ' a/l ') : s1 === 'anak' ? ' anak ' : (x.j === 'P' ? ' binti ' : ' bin '), bp = mm.slice(2).join(' ').trim();
        var g = KR && KR.gelaranDariNama ? KR.gelaranDariNama(bp, x.j) : '', dr = namaDiri(x.nama).replace(/^(Wan|Nik|Syed|Sharifah|Megat|Puteri|Raja|Ku|Pengiran|Dayang|Tengku|Tunku|Engku|Abang)\s+/, '');
        var guna = [namaDiri(p.nama), b && b.ibu ? namaDiri(b.ibu.nama || '') : ''].concat(k.saudara.slice(0, i).map(function (z) { return namaDiri(z.nama).replace(/^(Wan|Nik|Syed|Sharifah|Megat|Puteri|Raja|Ku|Pengiran|Dayang|Tengku|Tunku|Engku|Abang)\s+/, ''); }));
        for (var ul = 0; ul < 6 && (guna.indexOf(dr) >= 0 || guna.indexOf((g ? g + ' ' : '') + dr) >= 0); ul++) { dr = namaDiri(janaNama(benih('sdNama|' + p.id + '|' + i + '|' + ul), x.j, kaum, kini - (x.lahir || kini - 40))); }
        var baru = (g ? g + ' ' : '') + dr + sp + bp; if (x.nama !== baru) { x.nama = baru; }
      } else if ((k.kaum || kaumKeluarga(p)) === 'cina') { var wp = n0.split(/\s+/), kp = wp.length >= 3 ? wp[wp.length - 3] : wp[0], ws = String(x.nama).split(/\s+/); if (ws.length >= 3 && ws[ws.length - 3] !== kp) { ws[ws.length - 3] = kp; x.nama = ws.join(' '); } }
      var rs = benih('saudara2|' + p.id + '|' + i);
      if (!x.id) { x.id = 's' + i; }
      if (!isFinite(Number(x.lahir)) || x.lahir === null) { var bz = 2 + Math.floor(rs() * 9); x.lahir = x.tua ? lahirP - bz : lahirP + bz; }
      if (!isFinite(Number(x.hub)) || x.hub === null) { x.hub = 40 + Math.floor(rs() * 31); }
      var uS = kini - x.lahir;                                              // v16.61 (baris 204): bawah 18 tahun masih belajar
      if (uS < SD.dewasa && !x.meninggal) { if (x.kerjaya !== 'pelajar') { x.hala = x.kerjaya; x.kerjaya = 'pelajar'; delete x.pol; delete x.aras; delete x.parti; delete x.pengkritik; } }
      else if (x.kerjaya === 'pelajar') { x.kerjaya = x.hala || 'penjawat'; delete x.hala; if (x.kerjaya === 'politik') { x.aras = 0; x.parti = p.parti || null; } }
      if (x.kerjaya === 'politik' && !x.aras && x.aras !== 0) { x.aras = Math.floor(rs() * 3); x.parti = x.parti || p.parti || null; }
      if (x.kerjaya === 'politik' && !x.meninggal && x.aras > arasUmur(uS)) { x.aras = arasUmur(uS); if (x.pol && x.pol.aras > x.aras && x.pol.aras <= 3) { x.pol.aras = x.aras; } }
      if (!x.jumpa) { x.jumpa = idx(p); }
    });
    // v16.61 (baris 204): paling ramai satu ahli politik (dua jika tiga adik-beradik atau lebih); keluarga dinasti dan yang sudah berjawatan tinggi tidak diubah
    var ls = k.saudara || [], hadP = ls.length + (k.arwah || []).filter(function (z) { return z.label !== 'Bapa' && z.label !== 'Ibu'; }).length >= 3 ? 2 : 1, plk = ls.filter(function (x) { return (x.kerjaya === 'politik' || x.hala === 'politik') && !x.meninggal; });
    if (!(p.dinasti && Array.isArray(p.dinasti.generasi) && p.dinasti.generasi.length) && plk.length > hadP) {
      plk.slice().sort(function (a, b) { return (Number(b.aras) || 0) - (Number(a.aras) || 0); }).slice(hadP).forEach(function (x) {
        if ((x.aras || 0) > 2 || (x.pol && x.pol.kerusi)) { return; } var br = ['kontraktor', 'guru', 'penjawat'][Math.floor(benih('halaBaru|' + p.id + '|' + x.id)() * 3)];
        if (x.kerjaya === 'pelajar') { x.hala = br; } else { x.kerjaya = br; delete x.pol; delete x.aras; delete x.parti; delete x.pengkritik; }
      });
    }
  }
  function labelSaudara(x) { return x.tua ? (x.j === 'L' ? 'Abang' : 'Kakak') : 'Adik'; }
  function cariSaudara(k, id) { return (k.saudara || []).filter(function (x) { return x.id === id; })[0] || null; }
  function hubS(x, n) { x.hub = clamp((Number(x.hub) || 0) + n, 0, 100); }
  function ortuHidup(k) { var b = k.ibubapa || {}; return ['ayah', 'ibu'].filter(function (z) { return b[z] && b[z].hidup; }); }
  /** Sebab tidak boleh ('' jika boleh). kod: jumpa | maklumat | kempen | sokong | tuisyen | jarak */
  function semakSaudara(p, k, x, kod) {
    if (!x) { return 'Adik-beradik tidak ditemui.'; }
    var C = SD[kod], kini = idx(p); if (!C) { return 'Pilihan tidak sah.'; }
    var syarat = { maklumat: 'penjawat', kempen: 'politik', sokong: 'politik', tuisyen: 'guru', jarak: 'kontraktor' }[kod];
    if (syarat && x.kerjaya !== syarat) { return 'Tidak sesuai dengan kerjaya.'; }
    if (x.pengkritik && kod !== 'jumpa') { return 'Dia kini pengkritik anda.'; }
    if ((kod === 'kempen' || kod === 'sokong') && x.pol && x.parti && x.parti !== p.parti) { return 'Parti sama sahaja.'; }   // v16.59
    if (kod === 'jumpa' && x.jumpaBulan === kini) { return 'Sudah berjumpa bulan ini.'; }
    if ((kod === 'maklumat' || kod === 'sokong') && x.aksiBulan === kini) { return 'Sudah dilaksanakan bulan ini.'; }
    if (kod === 'tuisyen' && x.tuisyen === p.tahun) { return 'Sekali setahun sahaja.'; }
    if (kod === 'jarak' && x.jarak) { return 'Jarak sudah diisytiharkan.'; }
    if (kod === 'sokong' && (x.aras || 0) >= SD.sokong.arasMaks) { return 'Sudah di jawatan tertinggi yang boleh disokong.'; }
    if (kod === 'sokong' && (x.aras || 0) >= arasUmur((parseInt(p.tahun, 10) || 0) - x.lahir)) { return 'Dia masih terlalu muda untuk jawatan lebih tinggi.'; }   // v16.61
    if (kod === 'sokong' && x.sokongTahun === p.tahun) { return 'Sekali setahun sahaja.'; }
    if (kod === 'kempen') { var m = musimKempen(p); if (!m) { return 'Hanya semasa musim pemilihan parti atau kempen PRU.'; } if (x.kempen === m.kunci) { return 'Sudah berkempen bersama musim ini.'; } }
    if (C.ap && (Number(p.ap) || 0) < C.ap) { return 'AP tidak mencukupi.'; }
    if (C.myr && !S().cukupDana(p, C.myr)) { return 'Dana tidak mencukupi.'; }
    return '';
  }
  function IGm() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function ubahIntegriti(n, sebab) { var I = IGm(); try { if (I && I.ubahSkor) { I.ubahSkor(n, sebab); } } catch (e) { /* abai */ } }
  function ubahMediaK(p, patch, belia, persepsi) { var M = modul('MyPolitikMedia', 'media.js'), d = salin(M && M.getMedia ? M.getMedia(p) : (p.media || {})) || {}; if (belia) { d.belia = clamp((Number(d.belia) || 0) + belia, 0, 100); } if (persepsi) { d.persepsi = clamp((Number(d.persepsi) || 0) + persepsi, 0, 100); } patch.media = d; }
  function aksiSaudara(id, kod) {
    var x0 = mula(); if (!x0) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var p = x0.p, k = x0.k, x = cariSaudara(k, id), e = semakSaudara(p, k, x, kod); if (e) { return { ok: false, ralat: e }; }
    var C = SD[kod], kes = {}, patch = {}, nm = namaDiri(x.nama), ms = '', lain = {};
    if (C.ap) { kes.ap = -C.ap; } if (C.myr) { kes.myr = -C.myr; }
    if (kod === 'jumpa') { x.jumpaBulan = idx(p); x.jumpa = idx(p); hubS(x, C.hub); tambahH(k, C.harmoni); ms = '☕ Anda berjumpa ' + labelSaudara(x).toLowerCase() + ' anda, ' + nm + '. Hubungan +' + C.hub + ', Keharmonian +' + C.harmoni + '.'; }
    else if (kod === 'maklumat') {
      x.aksiBulan = idx(p); kes.ip = C.ip; ubahIntegriti(C.integriti, 'Maklumat dalaman daripada ' + nm);
      if (rngLalai() < C.bocor) { ubahMediaK(S().loadPlayer(), patch, 0, C.imej); hubS(x, C.hub); ms = '📂 Maklumat dalaman bocor ke media! IP +' + C.ip + ', Integriti ' + C.integriti + ', Imej Awam −' + C.imej + ', hubungan dengan ' + nm + ' ' + C.hub + '.'; }
      else { ms = '📂 ' + nm + ' berkongsi maklumat dalaman jabatan. IP +' + C.ip + ', Integriti ' + C.integriti + '.'; }
    } else if (kod === 'kempen') {
      var m = musimKempen(p); x.kempen = m.kunci; hubS(x, 3);
      if (m.jenis === 'pru') { var pru = salin(p.pru); pru.aktif.voterSupport = clamp((Number(pru.aktif.voterSupport) || 0) + C.vs, 0, 100); patch.pru = pru; ms = '🤝 Anda dan ' + nm + ' berkempen bersama. Sokongan pengundi +' + C.vs + '%.'; }
      else { var st = E().getKeadaanPemilihan(p); st.kempen.mata = clamp(st.kempen.mata + C.mata, 0, 100); patch.pemilihan = st; ms = '🤝 Anda dan ' + nm + ' berkempen bersama: +' + C.mata + ' mata kempen.'; }
    } else if (kod === 'sokong') {
      x.aksiBulan = idx(p); x.sokongTahun = p.tahun; hubS(x, 6);
      if (rngLalai() < C.peluang) { x.aras = (x.aras || 0) + 1; ms = '📣 Dengan sokongan anda, ' + nm + ' kini ' + ARAS_SD[x.aras] + '.'; } else { ms = '📣 Anda menyokong ' + nm + ', tetapi dia belum terpilih kali ini.'; }
      if (rngLalai() < C.nepotisme) { kes.reputasi = C.rep; ms += ' Tuduhan nepotisme: Reputasi ' + C.rep + '.'; }
    } else if (kod === 'tuisyen') {
      x.tuisyen = p.tahun; hubS(x, 4); kes.kesetiaan = { akarUmbi: C.akar }; ubahMediaK(p, patch, C.belia, 0);
      ms = '📚 Program tuisyen kampung bersama ' + nm + '. Akar Umbi +' + C.akar + ', Sokongan Belia +' + C.belia + '.';
    } else if (kod === 'jarak') { x.jarak = true; hubS(x, C.hub); ubahIntegriti(C.integriti, 'Isytihar jarak daripada perniagaan ' + nm); ms = '🚫 Anda mengisytiharkan ' + nm + ' tidak akan menerima projek kerajaan. Integriti +' + C.integriti + ', hubungan ' + C.hub + '.'; }
    patch.keluarga = k;
    var h = x0.Sv.applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'saudara_' + kod, nama: ({ jumpa: 'Jumpa adik-beradik', maklumat: 'Maklumat dalaman', kempen: 'Kempen bersama adik-beradik', sokong: 'Sokong pencalonan adik-beradik', tuisyen: 'Program tuisyen kampung', jarak: 'Isytihar jarak' })[kod], peringkat: 'ahli' } });
    kesanLain(lain);
    return h.ok ? { ok: true, mesej: ms } : { ok: false, ralat: h.ralat };
  }
  function semakOrtu(p, k, kod) {
    var C = SD[kod]; if (!ortuHidup(k).length) { return 'Ibu bapa anda sudah meninggal dunia.'; }
    if (kod === 'ziarah' && k.ziarahBulan === idx(p)) { return 'Sudah menziarahi bulan ini.'; }
    if (kod === 'restu') { var m = musimKempen(p); if (!m || m.jenis !== 'pru') { return 'Hanya semasa kempen PRU.'; } if (k.restu === m.kunci) { return 'Sudah meminta restu bagi PRU ini.'; } }
    if (kod === 'terbuka' && k.terbuka === p.tahun) { return 'Sekali setahun sahaja.'; }
    if (C.ap && (Number(p.ap) || 0) < C.ap) { return 'AP tidak mencukupi.'; }
    if (C.myr && !S().cukupDana(p, C.myr)) { return 'Dana tidak mencukupi.'; }
    return '';
  }
  function semakTerbuka(p, k) { if (!(k.saudara || []).length && !ortuHidup(k).length) { return 'Tiada keluarga besar.'; } if (k.terbuka === p.tahun) { return 'Sekali setahun sahaja.'; } if ((Number(p.ap) || 0) < SD.terbuka.ap) { return 'AP tidak mencukupi.'; } if (!S().cukupDana(p, SD.terbuka.myr)) { return 'Dana tidak mencukupi.'; } return ''; }
  /** kod: ziarah | restu | terbuka */
  function aksiOrtu(kod) {
    var x0 = mula(); if (!x0) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var p = x0.p, k = x0.k, e = kod === 'terbuka' ? semakTerbuka(p, k) : semakOrtu(p, k, kod); if (e) { return { ok: false, ralat: e }; }
    var C = SD[kod], kes = { ap: -C.ap }, patch = {}, ms = '', lain = {};
    if (kod === 'ziarah') { ['ayah', 'ibu'].forEach(function (z) { var oz = k.ibubapa && k.ibubapa[z]; if (oz && oz.pol && oz.hidup) { oz.hub = clamp((Number(oz.hub) || 60) + 8, 0, 100); } }); k.ziarahBulan = idx(p); tambahH(k, C.harmoni); lain.stres = C.stres; ms = '🏡 Anda menziarahi ibu bapa. Keharmonian +' + C.harmoni + ', Stres ' + C.stres + '.'; }
    else if (kod === 'restu') { var m = musimKempen(p), pru = salin(p.pru); k.restu = m.kunci; pru.aktif.voterSupport = clamp((Number(pru.aktif.voterSupport) || 0) + C.vs, 0, 100); patch.pru = pru; kes.kesetiaan = { akarUmbi: C.akar }; ms = '🤲 Ibu bapa merestui pencalonan anda. Sokongan pengundi +' + C.vs + '%, Akar Umbi +' + C.akar + '.'; }
    else { kes.myr = -C.myr; k.terbuka = p.tahun; (k.saudara || []).forEach(function (x) { if (!x.pengkritik) { hubS(x, C.hub); x.jumpa = idx(p); } }); tambahH(k, C.harmoni); kes.kesetiaan = { akarUmbi: C.akar }; ms = '🎉 Rumah terbuka ' + (PERAYAAN[k.kaum || kaumKeluarga(p)] || 'Hari Raya') + ' keluarga besar. Hubungan adik-beradik +' + C.hub + ', Akar Umbi +' + C.akar + ', Keharmonian +' + C.harmoni + '.'; }
    patch.keluarga = k;
    var h = x0.Sv.applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'keluarga_' + kod, nama: ({ ziarah: 'Ziarah ibu bapa', restu: 'Restu ibu bapa', terbuka: 'Rumah terbuka keluarga besar' })[kod], peringkat: 'ahli' } });
    kesanLain(lain);
    return h.ok ? { ok: true, mesej: ms } : { ok: false, ralat: h.ralat };
  }
  /** Bulanan: hubungan menurun jika lama tidak berjumpa; adik-beradik ahli politik yang renggang boleh menjadi pengkritik. */
  function bulananSaudara(p, k, kesan, ev, r) {
    if (!(k.saudara || []).length || k.saudaraBulan === idx(p)) { return false; }
    k.saudaraBulan = idx(p);
    k.saudara.forEach(function (x) {
      if (idx(p) - (x.jumpa || idx(p)) >= SD.turun.bulan) { hubS(x, -SD.turun.n); }
      if (x.kerjaya === 'politik' && !x.pengkritik && x.hub < SD.kritik.hub && r() < SD.kritik.peluang) {
        x.pengkritik = p.tahun; kesan.reputasi = (kesan.reputasi || 0) + SD.kritik.rep;
        ev.push({ jenis: 'keluarga', mesej: '🗞️ ' + labelSaudara(x) + ' anda, ' + namaDiri(x.nama) + ', mengkritik anda secara terbuka dan menyertai kem lawan. Reputasi ' + SD.kritik.rep + '.' });
      }
    });
    return true;
  }
  /** Bonus pemilihan parti: adik-beradik ahli politik (AJK Bahagian ke atas, hubungan >= 50) di cawangan / bahagian. */
  function bonusSaudara(p, peringkat) {
    if (!p || !p.keluarga || (peringkat !== 'cawangan' && peringkat !== 'bahagian')) { return 0; }
    var k = getK(p); return Math.min(1, (k.saudara || []).filter(function (x) { return x.kerjaya === 'politik' && !x.pengkritik && (x.aras || 0) >= 2 && x.hub >= 50 && (!x.parti || x.parti === p.parti); }).length);
  }
  /* A: serah kerusi DUN kepada anak */
  function samaKerusi(a, b) { return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase(); }
  /** v14.86: kerusi DUN yang dipegang anak (untuk prk.js: kekosongan "penyandang meninggal / letak jawatan" bukan kerusi anak). */
  function kerusiAnak(p) { var k = p && p.keluarga ? getK(p) : null; return k ? (k.anak || []).filter(function (a) { return a.wakil && !a.meninggal; }).map(function (a) { return a.wakil.kerusi; }) : []; }
  /** v14.86 (pepijat pemain): pemain kini memegang kerusi DUN yang sama dengan anak (cth. menang PRK) — penggal anak tamat. */
  function selarasWakilAnak(p, k, ev) {
    var PRm = modul('MyPolitikPRU', 'pru.js'), pr = PRm && PRm.getPRU ? PRm.getPRU(p) : null, ubah = false; if (!pr) { return false; }
    var kerusiP = [pr.status, pr.statusKedua].filter(function (x) { return x && x.jenis === 'ADUN'; }).map(function (x) { return x.kerusi; });
    var stP = [pr.status, pr.statusKedua];
    (k.anak || []).forEach(function (a) {
      if (!a.wakil || !kerusiP.some(function (kr) { return samaKerusi(kr, a.wakil.kerusi); })) { return; }
      // v15.12: anak memenangi kerusi itu pada PRU yang sama / selepas anda (serah kerusi): anak kekal, status ADUN anda dilepaskan
      var st = stP.filter(function (z) { return z && z.jenis === 'ADUN' && samaKerusi(z.kerusi, a.wakil.kerusi); })[0];
      if (st && Number(st.sejakTahun) > 0 && (Number(a.wakil.tahun) || 0) >= Number(st.sejakTahun)) {
        var pr2 = salin(pr); if (pr2.status && pr2.status.jenis === 'ADUN' && samaKerusi(pr2.status.kerusi, a.wakil.kerusi)) { pr2.status = pr2.statusKedua || null; pr2.statusKedua = null; } else { pr2.statusKedua = null; }
        S().applyEffects({}, { kiraTindakan: false, patch: { pru: pr2 } }); pr.status = pr2.status; pr.statusKedua = pr2.statusKedua;
        var m2 = '🔁 Anda menyerahkan kerusi DUN ' + a.wakil.kerusi + ' kepada ' + namaDiri(a.nama) + ' dan melepaskan jawatan ADUN.'; ubah = true; k.berita = [m2].concat(k.berita || []).slice(0, 3); ev.push({ jenis: 'keluarga', mesej: m2 }); return;
      }
      var m = '🔁 Penggal ' + namaDiri(a.nama) + ' sebagai ADUN ' + a.wakil.kerusi + ' tamat: anda kini wakil rakyat kerusi itu.';
      a.wakil = null; ubah = true; k.berita = [m].concat(k.berita || []).slice(0, 3); ev.push({ jenis: 'keluarga', mesej: m });
    });
    // v15.12: pencalonan anak lain bagi DUN yang sudah dipegang adik-beradik dibatalkan
    (k.anak || []).forEach(function (a) {
      if (!a.calonPRU) { return; } var h = (k.anak || []).filter(function (z) { return z !== a && z.wakil && samaKerusi(z.wakil.kerusi, a.calonPRU.kerusi); })[0]; if (!h) { return; }
      var m3 = '🔁 Pencalonan ' + namaDiri(a.nama) + ' bagi DUN ' + a.calonPRU.kerusi + ' dibatalkan: kerusi itu dipegang ' + namaDiri(h.nama) + '.'; a.calonPRU = null; ubah = true; k.berita = [m3].concat(k.berita || []).slice(0, 3); ev.push({ jenis: 'keluarga', mesej: m3 });
    });
    return ubah;
  }
  function statusWakil(p) { return p && p.pru && p.pru.status ? p.pru.status : null; }
  function semakSerah(p, k, a) {
    var C = CONFIG.SERAH; if (!a) { return 'Anak tidak dijumpai.'; }
    if (!statusWakil(p)) { return 'Hanya Ahli Parlimen / ADUN boleh mencadangkan pengganti.'; }
    if (a.wakil) { return 'Anak sudah menjadi wakil rakyat.'; }
    if (a.calonPRU) { return 'Sudah dicadangkan untuk PRU akan datang.'; }
    if (k.anak.some(function (z) { return z.calonPRU; })) { return 'Hanya seorang anak boleh dicadangkan.'; }
    var pemegang = k.anak.filter(function (z) { return z.wakil && samaKerusi(z.wakil.kerusi, p.dun || ''); })[0];   // v15.12
    if (pemegang) { return 'DUN ' + pemegang.wakil.kerusi + ' sudah dipegang ' + namaDiri(pemegang.nama) + '.'; }
    if (umurAnak(p, a) < C.umur) { return 'Umur minimum ' + C.umur + ' tahun.'; }
    if (p.pru && p.pru.aktif && p.pru.aktif.fasa === 'kempen') { return 'Pencalonan sudah ditutup.'; }
    return null;
  }
  /** v15.12: A = AJK Sayap Bahagian ke atas, B = ahli sayap / AJK Cawangan, C = ahli biasa / bukan ahli. */
  function tahapSerah(a) { return a && a.sayap && ((a.sayap !== 'utama' && (a.aras || 0) >= CONFIG.SERAH.arasMin) || (a.sayap === 'utama' && (a.aras || 0) >= 3) || (a.bekasAras || 0) >= CONFIG.SERAH.arasMin) ? 'A' : a && a.sayap ? 'B' : 'C'; }   // v15.14: Induk AJK Bahagian / bekas jawatan sayap
  function serahKerusi(id, o) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var a = cariAnak(x.k, id), e = semakSerah(x.p, x.k, a); if (e) { return { ok: false, ralat: e }; }
    var tp = tahapSerah(a), C = CONFIG.SERAH.tahap[tp], rr = rng(o), kesan = { reputasi: C.rep }, ms = 'Reputasi ' + C.rep + '.', patchM = null;
    a.calonPRU = { kerusi: x.p.dun || 'DUN', tahun: x.p.tahun, tahap: tp };
    if (tp === 'C' && !a.sayap) { a.ahliBiasa = true; }
    if (rr() < C.akarRisiko) { kesan.kesetiaan = { akarUmbi: C.akar }; ms += ' Akar umbi tidak senang: Akar Umbi ' + C.akar + '.'; }
    if (C.imejRisiko && rr() < C.imejRisiko) { patchM = {}; ubahMediaK(x.p, patchM, 0, C.imej); ms += ' Liputan "anak emas": Imej Awam −' + C.imej + '.'; }
    if (patchM) { x.Sv.applyEffects({}, { kiraTindakan: false, patch: patchM }); }
    var h = simpanK(x, kesan, { tindakan: 'serah_kerusi', nama: 'Mencadangkan ' + a.nama + ' sebagai calon DUN', peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: '🔁 ' + namaDiri(a.nama) + ' dicadangkan sebagai calon DUN ' + a.calonPRU.kerusi + ' pada PRU akan datang. Kritikan "politik dinasti": ' + ms } : { ok: false, ralat: h.ralat };
  }
  /** Dipanggil pru.js selepas keputusan PRU: jawatankuasa memilih calon, kemudian keputusan kerusi anak. */
  function keputusanPRUAnak(o) {
    var x = mula(); if (!x) { return []; }
    var r = rng(o), C = CONFIG.SERAH, out = [], kesan = {};
    x.k.anak.forEach(function (a) {
      if (!a.calonPRU) { return; }
      var kr = a.calonPRU.kerusi, sd = kesediaan(x.p, a), tpP = a.calonPRU.tahap || 'A'; a.calonPRU = null;   // v15.12: peluang dipilih ikut tahap asas parti
      if (r() >= C.pilih + sd / 200 + ((C.tahap[tpP] || {}).pilih || 0)) { out.push('🔁 Jawatankuasa pemilihan calon memilih calon lain untuk DUN ' + kr + ', bukan ' + namaDiri(a.nama) + '.'); return; }
      var pel = clamp(0.5 + ((Number(x.p.reputasi) || 50) - 50) / 200 + (sd - 50) / 200, 0.15, 0.85);
      var prA = x.p.pru || {}, stA = [prA.status, prA.statusKedua].filter(function (z) { return z && z.jenis === 'ADUN' && samaKerusi(z.kerusi, kr); })[0];
      if (stA) {   // v15.12: anda memenangi DUN ini: anak menggantikan anda sebagai calon parti, kemenangan diwarisi; status ADUN anda dilepaskan
        var pr3 = salin(prA); if (pr3.status === stA || (pr3.status && pr3.status.jenis === 'ADUN' && samaKerusi(pr3.status.kerusi, kr))) { pr3.status = pr3.statusKedua || null; pr3.statusKedua = null; } else { pr3.statusKedua = null; }
        x.Sv.applyEffects({}, { kiraTindakan: false, patch: { pru: pr3 } }); x.p = x.Sv.loadPlayer();
        a.wakil = { jenis: 'ADUN', kerusi: kr, tahun: x.p.tahun }; a.minat = clamp(a.minat + 10, 0, 100);
        out.push('🎉 ' + namaDiri(a.nama) + ' menggantikan anda sebagai calon DUN ' + kr + ' dan menang. Anda melepaskan jawatan ADUN kerusi itu.'); return;
      }
      if (r() < pel) { a.wakil = { jenis: 'ADUN', kerusi: kr, tahun: x.p.tahun }; a.minat = clamp(a.minat + 10, 0, 100); out.push('🎉 ' + namaDiri(a.nama) + ' menang kerusi DUN ' + kr + ' dan menjadi ADUN. Dinasti anda bertambah kuat.'); }
      else { out.push('💔 ' + namaDiri(a.nama) + ' kalah di DUN ' + kr + '.'); }
    });
    if (!out.length) { return out; }
    x.k.berita = out.concat(x.k.berita || []).slice(0, 3);
    simpanK(x, kesan, { tindakan: 'pru_anak', nama: out[0], peringkat: 'ahli' });
    return out;
  }
  /* C: pasangan sertai sayap, Yayasan */
  function semakPasanganSayap(p, k) {
    if (!k.pasangan) { return 'Belum berkahwin.'; }
    if (k.pasangan.sayap) { return 'Pasangan sudah ahli parti.'; }
    if ((Number(p.ap) || 0) < 1) { return 'AP tidak mencukupi.'; }
    return null;
  }
  function pasanganSertai() {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var e = semakPasanganSayap(x.p, x.k); if (e) { return { ok: false, ralat: e }; }
    var ps = x.k.pasangan, u = x.p.tahun - ps.lahir; ps.sayap = sayapAnak(x.p, ps, u); ps.sayapTahun = x.p.tahun; ps.aras = 0; ps.minat = Math.max(Number(ps.minat) || 0, CONFIG.PASANGAN_SAYAP.minat);
    var nmS = labelSayap(ps.sayap, x.p.parti), h = simpanK(x, { ap: -1 }, { tindakan: 'pasangan_sayap', nama: ps.nama + ' menyertai ' + nmS, peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: ps.nama + ' kini ahli ' + nmS + ' dan boleh naik jawatan pada tahun pemilihan parti.' } : { ok: false, ralat: h.ralat };
  }
  function semakYayasan(p, k) {
    var Y = CONFIG.YAYASAN; if (!k.pasangan) { return 'Belum berkahwin.'; }
    if (k.yayasan) { return 'Yayasan sudah ditubuhkan.'; }
    var x = null; try { var K0 = KB(); x = K0 && K0.getKabinet ? K0.getKabinet(p) : null; } catch (e) { x = null; }
    if (!x || !x.hasGovernmentRole || Y.tahap.indexOf(x.roleLevel) < 0) { return 'Hanya Perdana Menteri, Timbalan Perdana Menteri atau Menteri Besar.'; }
    if (!S().cukupDana(p, Y.myr)) { return 'Dana tidak mencukupi.'; }
    return null;
  }
  function tubuhYayasan() {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var e = semakYayasan(x.p, x.k); if (e) { return { ok: false, ralat: e }; }
    x.k.yayasan = { tahun: x.p.tahun, nama: 'Yayasan Kebajikan ' + namaDiri(x.k.pasangan.nama) };
    var h = simpanK(x, { myr: -CONFIG.YAYASAN.myr }, { tindakan: 'yayasan', nama: x.k.yayasan.nama, peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: x.k.yayasan.nama + ' ditubuhkan: Akar Umbi +' + CONFIG.YAYASAN.akar + ' setahun.' } : { ok: false, ralat: h.ralat };
  }
  /* E: rumah, isytihar harta, amanah */
  function semakRumah(p, k, jenis) {
    var R0 = CONFIG.RUMAH[jenis]; if (!R0) { return 'Jenis rumah tidak sah.'; }
    if (k.rumah && (k.rumah.jenis === jenis || k.rumah.jenis === 'banglo')) { return 'Sudah memiliki rumah ini.'; }
    if (!S().cukupDana(p, R0.myr)) { return 'Dana tidak mencukupi.'; }
    return null;
  }
  function beliRumah(jenis) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var e = semakRumah(x.p, x.k, jenis); if (e) { return { ok: false, ralat: e }; }
    x.k.rumah = { jenis: jenis, tahun: x.p.tahun }; var R0 = CONFIG.RUMAH[jenis];
    var h = simpanK(x, { myr: -R0.myr }, { tindakan: 'beli_rumah', nama: 'Membeli ' + LABEL_RUMAH[jenis], peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: 'Anda membeli ' + LABEL_RUMAH[jenis] + '. Belanja rumah tangga −' + Math.round((1 - R0.belanja) * 100) + '%' + (R0.harmoni ? ', Keharmonian +' + R0.harmoni + ' sebulan' : '') + '.' } : { ok: false, ralat: h.ralat };
  }
  var LABEL_RUMAH = { teres: 'rumah teres', banglo: 'banglo' };
  function semakIsytihar(p, k) {
    if (k.isytihar && (parseInt(p.tahun, 10) || 0) - k.isytihar < CONFIG.ISYTIHAR.tahun) { return 'Sekali setiap ' + CONFIG.ISYTIHAR.tahun + ' tahun (seterusnya ' + (k.isytihar + CONFIG.ISYTIHAR.tahun) + ').'; }
    return null;
  }
  function isytiharHarta() {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var e = semakIsytihar(x.p, x.k); if (e) { return { ok: false, ralat: e }; }
    x.k.isytihar = parseInt(x.p.tahun, 10) || 0;
    var h = simpanK(x, {}, { tindakan: 'isytihar_harta', nama: 'Isytihar harta keluarga', peringkat: 'ahli' }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var IG = modul('MyPolitikIntegriti', 'integriti.js'); try { if (IG && IG.ubahSkor) { IG.ubahSkor(CONFIG.ISYTIHAR.integriti, 'isytihar harta keluarga'); } } catch (er) { /* abaikan */ }
    return { ok: true, mesej: 'Anda mengisytiharkan harta keluarga secara terbuka. Integriti +' + CONFIG.ISYTIHAR.integriti + '.' };
  }
  /** v17.08 (baris 374): jumlah bebas, RM 100 ke atas (atau semua baki semasa mengeluarkan). */
  function amanahSah(n, baki) { return isFinite(n) && Math.floor(n) === n && n > 0 && (n >= CONFIG.AMANAH_MIN || n === baki); }
  function semakKeluarAmanah(p, k, n) {
    if (!amanahSah(n, Number(k.amanah) || 0)) { return 'Isi jumlah RM 100 ke atas.'; }
    if ((Number(k.amanah) || 0) < n) { return 'Amanah tidak mencukupi.'; }
    if (k.amanahKeluar === (parseInt(p.tahun, 10) || 0)) { return 'Sekali setahun.'; }
    return null;
  }
  /** v14.81: keluarkan amanah (penalti 20%, sekali setahun). */
  function keluarAmanah(n) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    n = Number(n); var e = semakKeluarAmanah(x.p, x.k, n); if (e) { return { ok: false, ralat: e }; }
    var terima = Math.round(n * (1 - CONFIG.AMANAH_KELUAR.penalti));
    x.k.amanah = (Number(x.k.amanah) || 0) - n; x.k.amanahKeluar = parseInt(x.p.tahun, 10) || 0;
    var h = simpanK(x, { myr: terima }, { tindakan: 'keluar_amanah', nama: 'Keluarkan amanah keluarga', peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: '🔓 RM ' + n.toLocaleString('en') + ' dikeluarkan daripada amanah keluarga; anda menerima RM ' + terima.toLocaleString('en') + ' selepas penalti ' + Math.round(CONFIG.AMANAH_KELUAR.penalti * 100) + '%.' } : { ok: false, ralat: h.ralat };
  }
  function simpanAmanah(n) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    n = Number(n); if (!amanahSah(n)) { return { ok: false, ralat: 'Isi jumlah RM 100 ke atas.' }; }
    if (!S().cukupDana(x.p, n)) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
    x.k.amanah = (Number(x.k.amanah) || 0) + n;
    var h = simpanK(x, { myr: -n }, { tindakan: 'amanah', nama: 'Amanah keluarga', peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: 'RM ' + n.toLocaleString('en') + ' disimpan dalam amanah keluarga (jumlah RM ' + x.k.amanah.toLocaleString('en') + '). Waris menerima 100%.' } : { ok: false, ralat: h.ralat };
  }
  /* G: wawancara, kempen digital, risiko bercuti */
  function semakWawancara(p, k) {
    var W0 = CONFIG.WAWANCARA; if (!berkeluarga(k)) { return 'Belum berkeluarga.'; }
    if (k.wawancara && idx(p) - k.wawancara < W0.bulan) { return 'Sekali setiap ' + W0.bulan + ' bulan.'; }
    if ((Number(p.ap) || 0) < W0.ap) { return 'AP tidak mencukupi.'; }
    return null;
  }
  function wawancara(o) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var e = semakWawancara(x.p, x.k); if (e) { return { ok: false, ralat: e }; }
    var W0 = CONFIG.WAWANCARA, hm = x.k.harmoni, rep, ms;
    if (hm >= W0.tinggi) { rep = W0.repT; ms = 'Keluarga anda tampil mesra di kaca TV. Reputasi +' + rep + '.'; }
    else if (hm < W0.rendah) { rep = rng(o)() < W0.gosip ? W0.repR : 0; ms = rep ? 'Ketegangan keluarga ketara semasa wawancara dan menjadi gosip. Reputasi ' + rep + '.' : 'Wawancara berjalan hambar.'; }
    else { rep = W0.repS; ms = 'Wawancara keluarga diterima baik. Reputasi +' + rep + '.'; }
    x.k.wawancara = idx(x.p);
    var h = simpanK(x, rep ? { ap: -W0.ap, reputasi: rep } : { ap: -W0.ap }, { tindakan: 'wawancara_keluarga', nama: 'Wawancara keluarga', peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: '📺 ' + ms } : { ok: false, ralat: h.ralat };
  }
  function semakDigital(p, k, a) {
    if (!a) { return 'Anak tidak dijumpai.'; }
    if (a.sifat !== 'influencer') { return 'Hanya anak influencer.'; }
    if (umurAnak(p, a) < CONFIG.DIGITAL.umur) { return 'Umur minimum ' + CONFIG.DIGITAL.umur + ' tahun.'; }
    var m = musimKempen(p); if (!m || m.jenis !== 'pru') { return 'Hanya semasa kempen PRU.'; }
    if (k.digital === m.kunci) { return 'Sudah dilaksanakan dalam kempen ini.'; }
    return null;
  }
  function kempenDigital(id, o) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var a = cariAnak(x.k, id), e = semakDigital(x.p, x.k, a); if (e) { return { ok: false, ralat: e }; }
    var D = CONFIG.DIGITAL, pru = salin(x.p.pru), kesan = {}, ms = '';
    x.k.digital = musimKempen(x.p).kunci; pru.aktif.voterSupport = clamp((Number(pru.aktif.voterSupport) || 0) + D.vs, 0, 100);
    if (rng(o)() < D.tular) { kesan.reputasi = D.rep; ms = ' Satu hantaran tular kerana salah faham: Reputasi ' + D.rep + '.'; }
    var h = x.Sv.applyEffects(kesan, { kiraTindakan: true, patch: { keluarga: x.k, pru: pru }, log: { tindakan: 'kempen_digital_anak', nama: 'Kempen digital ' + a.nama, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: '📱 ' + namaDiri(a.nama) + ' berkempen di media sosial: sokongan pengundi +' + D.vs + '%.' + ms } : { ok: false, ralat: h.ralat };
  }
  /** Dipanggil stress.js selepas percutian: wakil rakyat berisiko dikritik bercuti ketika banjir. Pulang mesej atau ''. */
  function risikoCuti(o) {
    var x = mula(); if (!x || !statusWakil(x.p)) { return ''; }
    var B = CONFIG.BANJIR; if (rng(o)() >= B.peluang) { return ''; }
    simpanK(x, { reputasi: B.rep, kesetiaan: { akarUmbi: B.akar } }, { tindakan: 'cuti_banjir', nama: 'Bercuti ketika banjir', peringkat: 'ahli' });
    return '🌊 Tular: anda bercuti ketika banjir melanda kawasan anda. Reputasi ' + B.rep + ', Akar Umbi ' + B.akar + '.';
  }
  /** Bonus sokongan awal kempen PRU (pru.js): adik-beradik guru sebagai jentera kempen. */
  function bonusKempen(p, a) {
    if (!p || !a || !p.keluarga) { return 0; }
    var k = getK(p), n = Math.min(CONFIG.SAUDARA.guruMaks, (k.saudara || []).filter(function (x) { return x.kerjaya === 'guru'; }).length);
    if (n) { a.voterSupport = clamp(Number(a.voterSupport) + n, 10, 70); a.bonusKeluarga = n; }
    return n;
  }
  function ringkas77(p, k) {
    var kini = parseInt(p.tahun, 10) || 0, b = k.ibubapa || {};
    return {
      ibubapa: [['ayah', 'Ayah'], ['ibu', 'Ibu']].map(function (x) { var o = b[x[0]] || {}; return { kod: x[0], label: o.tetap && umurPemain(p) - kini + Number(o.lahir) > -15 ? x[1] + ' tiri' : x[1], umur: kini - o.lahir, hidup: !!o.hidup, wafat: o.wafat || null, gelar: (k.kaum || kaumKeluarga(p)) === 'melayu' && !/ a\/[lp] | anak /i.test(' ' + (o.nama || '') + ' ') ? 'Allahyarham' : 'mendiang', nama: KRm() && o.nama ? KRm().lengkap(o.nama, x[0] === 'ibu' ? 'P' : 'L') : o.nama || '', kerjaya: o.kerjaya || '', bekas: !!o.bekas }; }),
      saudara: (k.saudara || []).map(function (x) { return { id: x.id, nama: x.nama, j: x.j, kerjaya: x.kerjaya, tua: x.tua, label: labelSaudara(x), umur: kini - x.lahir, hub: x.hub, aras: x.kerjaya === 'politik' ? ARAS_SD[x.aras || 0] : '', pengkritik: !!x.pengkritik, jarak: !!x.jarak,
        semak: ['jumpa', 'maklumat', 'kempen', 'sokong', 'tuisyen', 'jarak'].reduce(function (o, kd) { o[kd] = semakSaudara(p, k, x, kd); return o; }, {}) }; }),
      semakZiarah: semakOrtu(p, k, 'ziarah'), semakRestu: semakOrtu(p, k, 'restu'), semakTerbuka: semakTerbuka(p, k), perayaan: PERAYAAN[k.kaum || kaumKeluarga(p)] || 'Hari Raya', SD: SD,
      rumah: k.rumah || null, amanah: Number(k.amanah) || 0, semakKeluar: semakKeluarAmanah(p, k, Number(k.amanah) || 0), isytihar: k.isytihar || null, yayasan: k.yayasan || null, berita: k.berita || [],
      semakRumah: { teres: semakRumah(p, k, 'teres'), banglo: semakRumah(p, k, 'banglo') }, semakIsytihar: semakIsytihar(p, k), semakWawancara: semakWawancara(p, k),
      semakPasanganSayap: semakPasanganSayap(p, k), semakYayasan: semakYayasan(p, k), wakil: !!statusWakil(p)
    };
  }
  function keadaan(p) {
    var k = getK(p), dn = getDn(p), kini = idx(p);
    return { kahwin: semakKahwin(p), pasangan: k.pasangan, umurPasangan: k.pasangan ? p.tahun - k.pasangan.lahir : null,
      anak: k.anak.map(function (a) {
        var u = umurAnak(p, a), d = jawatanAras(a);
        return { id: a.id, nama: a.nama, j: a.j, umur: u, minat: a.minat, sayap: a.sayap, label: a.sayap ? (a.sayap === 'utama' ? 'Dewan Induk ' + (p.parti || '') : labelSayap(a.sayap, p.parti)) : null, bekas: a.bekas || null, bakiTransisi: bakiTransisi(p, a), keSayap: bakiTransisi(p, a) && SY() && SY().cadangan ? SY().cadangan(a.j, u + bakiTransisi(p, a), p.parti) : null, jawatan: d ? d.jawatan : (a.sayap ? 'Ahli' : null),
          bimbing: !p.tamat && u >= CONFIG.BIMBING.umurMin && a.bimbing !== kini && a.minat < 100 && (Number(p.ap) || 0) >= CONFIG.BIMBING.ap,
          daftar: !p.tamat && !a.sayap && u >= CONFIG.DAFTAR.umur && a.minat >= CONFIG.DAFTAR.minat, bolehDaftarUmur: u >= CONFIG.DAFTAR.umur,
          sifat: a.sifat, didik: a.didik, laluan: a.laluan, tahap: a.tahap || (u < 7 ? 'kecil' : u < 18 ? 'sekolah' : null), kerjaya: a.kerjaya || null, pegawai: !!a.pegawai, sokong: !!a.sokong, kesediaan: kesediaan(p, a),
          semakPegawai: semakPegawai(p, k, a), semakSokong: a.sayap && a.sayap !== 'utama' ? semakSokong(p, k, a) : null,
          /* v14.77 */ menantu: a.menantu || null, cucu: (a.cucu || []).map(function (c) { return { nama: c.nama, j: c.j, umur: umurAnak(p, c) }; }), kahwin: !!a.kahwin, wakil: a.wakil || null, calonPRU: a.calonPRU || null, tadah: a.tadah || null, aras: a.aras || 0,
          semakJodoh: semakJodoh(p, k, a), calonMenantu: !a.kahwin && umurAnak(p, a) >= CONFIG.MENANTU.umur ? calonMenantu(p, k, a) : [], semakSerah: semakSerah(p, k, a), tahapSerah: tahapSerah(a), semakDigital: a.sifat === 'influencer' ? semakDigital(p, k, a) : null };
      }), adik: k.adik || [], dinasti: dn, skor: skorDinasti(dn), anakTokoh: anakTokoh(p),
      /* v14.64 */
      berkeluarga: berkeluarga(k), harmoni: k.harmoni, gaya: k.gaya, belanja: belanja(p, k), pendapatanPasangan: pendapatanPasangan(p, k), latar: k.pasangan ? CONFIG.LATAR[k.pasangan.latar] : null, latarKod: k.pasangan ? k.pasangan.latar : null,
      calon: k.pasangan ? [] : calonPasangan(p), pasangan2: k.pasangan2 || null, poligami: bolehPoligami(p) && isteri(k).length < 4 ? { bil: isteri(k).length, tahap: tahapP(k), sebab: semakPoligami(p, k), peluang: Math.round(peluangPoligami(p, k) * 100), calon: calonPasangan(p) } : null, makan: semakMakan(p, k), kempenPasangan: semakKempenPasangan(p, k), masa: semakMasa(p, k), masaFokus: k.masaFokus || 'politik',
      peristiwa: k.peristiwa ? (function () { var e = PERISTIWA.filter(function (z) { return z.kod === k.peristiwa.kod; })[0]; return e ? { kod: e.kod, tajuk: tajukPeristiwa(p, k), a: e.a, b: e.b, baki: Math.max(1, CONFIG.PERISTIWA.luput - (kini - k.peristiwa.mula)), semakA: semakPeristiwa(p, k, 'a'), semakB: semakPeristiwa(p, k, 'b') } : null; })() : null,
      waris: warisTerkuat(p, k), bekas: k.bekas || [], kerajaan: kerajaan(p), v77: ringkas77(p, k) };
  }

  return { agama: agama, kaumPemain: function (p) { return (p.keluarga && p.keluarga.kaum) || kaumKeluarga(p); }, isteri: isteri, purata: purata, anakIsteri: anakIsteri, buangIsteri: buangIsteri, tambahIsteri: tambahIsteri, tambahH: tambahH, terpisah: terpisah, kesanPeristiwa: kesanPeristiwa, pusaka: pusaka, arasUmur: arasUmur, peluangAnak: peluangAnak, bolehPegawaiAsas: bolehPegawaiAsas, namaDiri: namaDiri, umurAnak: umurAnak, umurPemain: umurPemain, janaNama: janaNama, kaumKeluarga: kaumKeluarga, notaGelaran: notaGelaran, NAMA: NAMA, sahNama: sahNama, namaRawak: namaRawak, namaCalon: namaCalon, tukarNamaPasangan: tukarNamaPasangan, namakanAnak: namakanAnak, namaPertamaAnak: namaPertamaAnak, semakNamaAnak: semakNamaAnak, jawatanAnak: jawatanAnak, jawatanKeluarga: jawatanKeluarga, kerusiAnak: kerusiAnak, pemilihanSeterusnya: pemilihanSeterusnya, tahunPemilihan: tahunPemilihan, CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, getK: getK, getDn: getDn, semakKahwin: semakKahwin, kahwin: kahwin, bimbing: bimbing, daftar: daftar,
    prosesBulan: prosesBulan, anakTokoh: anakTokoh, bonusPemilihan: bonusPemilihan, calonWaris: calonWaris, prkWaris: prkWaris, teruskan: teruskan, keadaan: keadaan, skorDinasti: skorDinasti,
    skorGenerasi: skorGenerasi, namaDinasti: namaDinasti, labelSayap: labelSayap, kaumKeluarga: kaumKeluarga, jantinaPemain: jantinaPemain,
    /* v14.64 */ PERISTIWA: PERISTIWA, lahirBaru: lahirBaru, jawabLahir: jawabLahir, calonPasangan: calonPasangan, KUMP_UMUR: KUMP_UMUR, kumpUmur: kumpUmur, setCalonUmur: setCalonUmur, calonAsal: calonAsal, setCalonAsal: setCalonAsal, imejBeza: imejBeza, bolehPoligami: bolehPoligami, semakPoligami: semakPoligami, mohonPoligami: mohonPoligami, makanMalam: makanMalam, kempenPasangan: kempenPasangan, masaAnak: masaAnak, bilTerkesan: bilTerkesan, setGaya: setGaya, lantikPegawai: lantikPegawai,
    berhentiPegawai: berhentiPegawai, sokongAnak: sokongAnak, jawabPeristiwa: jawabPeristiwa, tambahHarmoni: tambahHarmoni, belanja: belanja, pendapatanPasangan: pendapatanPasangan, kesediaan: kesediaan, warisTerkuat: warisTerkuat, musimKempen: musimKempen,
    /* v14.77 */ LABEL_MENANTU: LABEL_MENANTU, calonMenantu: calonMenantu, jodohkan: jodohkan, serahKerusi: serahKerusi, keputusanPRUAnak: keputusanPRUAnak, jawatanAhli: function (a) { var d0 = jawatanAras(a); return d0 ? d0.jawatan : null; }, bakiTransisi: bakiTransisi, transisiSayap: transisiSayap, pasanganSertai: pasanganSertai,
    tubuhYayasan: tubuhYayasan, beliRumah: beliRumah, isytiharHarta: isytiharHarta, simpanAmanah: simpanAmanah, keluarAmanah: keluarAmanah, wawancara: wawancara, kempenDigital: kempenDigital, risikoCuti: risikoCuti,
    bonusKempen: bonusKempen, adaBesan: adaBesan, aksiSaudara: aksiSaudara, aksiOrtu: aksiOrtu, bonusSaudara: bonusSaudara, namaAyah: namaAyah, pendapatanMenantu: pendapatanMenantu };
});
/* js/rumah-tangga.js */
;/* ==========================================================================
   Nusa Politik — js/rumah-tangga.js   (v16.97, maklum balas baris 263 dan 344, mockup v16-keluarga-agama dipersetujui)
   🕊️ Agama, giliran isteri, perceraian, rujuk dan jadual masa dengan anak. Poligami sendiri dalam js/keluarga.js (kini sehingga empat isteri).
     - Agama: Islam, Buddha, Kristian, Hindu, Sikh, lain-lain. Watak Melayu = Islam (Perkara 160). Tiada kesan pada undi, AP atau jawatan,
       kecuali portfolio Hal Ehwal Agama Islam (Islam sahaja) dan undang-undang keluarga.
     - Cerai (Islam): 3 bulan; nafkah iddah, mutaah, harta sepencarian; rujuk dalam 3 bulan selepas selesai.
     - Cerai (bukan Islam): 2 tahun berkahwin; petisyen bersama 3 bulan, atau bertikai 8-12 bulan.
   State p.agama; dalam p.keluarga: cerai { nama, jenis, siap, baik }|null, iddah { w, hingga }|null, kahwinLagi idx, giliran idx, damai idx, ceraiI idx, masaAnakI idx
   ANDAIAN: semua angka penyeimbang simulasi, bukan nasihat undang-undang. Semua nama rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikRumahTangga = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function K() { return modul('MyPolitikKeluarga', 'keluarga.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var AGAMA = { islam: { ikon: '🕌', nama: 'Islam' }, buddha: { ikon: '🪷', nama: 'Buddha' }, kristian: { ikon: '⛪', nama: 'Kristian' }, hindu: { ikon: '🛕', nama: 'Hindu' }, sikh: { ikon: '🙏', nama: 'Sikh' }, lain: { ikon: '🌿', nama: 'Lain-lain' } };
  var CONFIG = { GILIRAN: { ap: 1, adil: 3, satu: 8, lain: -3 }, DAMAI: { ap: 1, peluang: 0.5, harmoni: 15, jeda: 3 }, BAIK: { ap: 1 },
    CERAI: { syariah: { ikon: '📄', nama: 'Teruskan perceraian', ap: 2, bulan: 3, rep: -3 }, setuju: { ikon: '✍️', nama: 'Kedua-dua bersetuju', ap: 2, bulan: 3, rep: -2, bahagi: 0.5 }, tikai: { ikon: '⚖️', nama: 'Bertikai di mahkamah', ap: 4, bulan: 8, tambah: 4, rep: -5, bahagi: 1 } },
    TAHUN_MIN: 2, IDDAH: { bulan: 3, nafkah: 3000, mutaah: 20000, setahun: 2000 }, HARTA: { islam: 1 / 3, sivil: 0.5, setahun: 0.05 }, PEGUAM: 15000, STRES: 10, HARMONI: -10, KAHWIN_LAGI: 6, RUJUK: { ap: 1, harmoni: 50 }, ANAK: { ap: 1, harmoni: 5, tempoh: 24 } };
  function agama(p) { return K().agama(p); }
  function pilihAgama(a) {
    var p = S().loadPlayer(); if (!p || !AGAMA[a]) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } var e = semakAgama(p); if (e) { return { ok: false, ralat: e }; }
    var h = S().applyEffects({}, { kiraTindakan: false, patch: { agama: a } }); return h.ok ? { ok: true, mesej: 'Agama watak: ' + AGAMA[a].nama + '.' } : h;
  }
  function semakAgama(p) { return p.agama ? 'Agama sudah dipilih.' : K().agama(p) === 'islam' && (K().getK(p).kaum || K().kaumKeluarga(p)) === 'melayu' ? 'Watak Melayu ditetapkan sebagai Islam (Perkara 160).' : ''; }
  function simpan(k, kes, log) { var r = S().applyEffects(kes || {}, { kiraTindakan: !!(kes && kes.ap), patch: { keluarga: k }, log: { tindakan: 'rumah_tangga', nama: log, peringkat: 'ahli' } }); return r && r.ok ? { ok: true } : { ok: false, ralat: r && r.ralat || 'Gagal.' }; }
  function cari(k, i) { return K().isteri(k)[Number(i) || 0] || null; }
  /* ---------- 📅 Giliran ---------- */
  function semakGiliran(p) { var k = K().getK(p); return K().isteri(k).length < 2 ? 'Untuk lebih daripada seorang isteri.' : k.giliran === idx(p) ? 'Sekali sebulan.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
  function giliran(i) {
    var p = S().loadPlayer(), e = semakGiliran(p); if (e) { return { ok: false, ralat: e }; } var k = K().getK(p), G = CONFIG.GILIRAN, l = K().isteri(k), adil = i === undefined || i === null || i === 'adil';
    l.forEach(function (x, n) { x.h = clamp(x.h + (adil ? G.adil : n === Number(i) ? G.satu : G.lain), 0, 100); }); K().purata(k); k.giliran = idx(p);
    var h = simpan(k, { ap: -G.ap }, 'Giliran rumah tangga'); return h.ok ? { ok: true, mesej: adil ? 'Giliran adil: Keharmonian setiap isteri +' + G.adil + '.' : 'Masa bersama ' + l[Number(i)].nama + ': Keharmonian +' + G.satu + '. Isteri lain ' + G.lain + '.' } : h;
  }
  /* ---------- 💔 Perceraian ---------- */
  function caraCerai(p) { return agama(p) === 'islam' ? ['syariah'] : ['setuju', 'tikai']; }
  function semakCerai(p, i, jenis) {
    var k = K().getK(p), w = cari(k, i), C = CONFIG.CERAI[jenis]; if (!w) { return 'Anda belum berkahwin.'; } if (!C || caraCerai(p).indexOf(jenis) < 0) { return 'Pilihan tidak sah.'; } if (k.cerai) { return 'Satu permohonan sedang berjalan.'; }
    if (jenis !== 'syariah' && (parseInt(p.tahun, 10) || 0) - w.tahun < CONFIG.TAHUN_MIN) { return 'Perlu berkahwin 2 tahun ke atas.'; } return (Number(p.ap) || 0) < C.ap ? 'AP tidak mencukupi.' : '';
  }
  function anggaran(p, w, jenis) {
    var d = Math.max(0, Number(p.myr) || 0), th = Math.max(0, (parseInt(p.tahun, 10) || 0) - w.tahun), H = CONFIG.HARTA, I = CONFIG.IDDAH;
    if (jenis === 'syariah') { return { iddah: I.nafkah, mutaah: I.mutaah + I.setahun * th, harta: Math.round(d * Math.min(H.islam, H.setahun * th)), peguam: 0 }; } return { iddah: 0, mutaah: 0, harta: Math.round(d * Math.min(H.sivil, H.setahun * th) * CONFIG.CERAI[jenis].bahagi), peguam: CONFIG.PEGUAM };
  }
  function mohonCerai(i, jenis, o) {
    var p = S().loadPlayer(), e = semakCerai(p, i, jenis); if (e) { return { ok: false, ralat: e }; } var k = K().getK(p), w = cari(k, i), C = CONFIG.CERAI[jenis], r = (o && o.rng) || Math.random; k.cerai = { nama: w.nama, jenis: jenis, siap: idx(p) + C.bulan + (C.tambah ? Math.floor(r() * (C.tambah + 1)) : 0), baik: false };
    var h = simpan(k, { ap: -C.ap }, 'Memohon cerai'); return h.ok ? { ok: true, mesej: 'Permohonan cerai difailkan di ' + (jenis === 'syariah' ? 'Mahkamah Syariah' : 'Mahkamah Tinggi') + '.' } : h;
  }
  function semakDamai(p, i) { var k = K().getK(p); return !cari(k, i) ? 'Anda belum berkahwin.' : k.damai && idx(p) - k.damai < CONFIG.DAMAI.jeda ? 'Cuba lagi dalam ' + (CONFIG.DAMAI.jeda - (idx(p) - k.damai)) + ' bulan.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
  function damai(i, o) {
    var p = S().loadPlayer(), e = semakDamai(p, i); if (e) { return { ok: false, ralat: e }; } var k = K().getK(p), w = cari(k, i), D = CONFIG.DAMAI, jaya = ((o && o.rng) || Math.random)() < D.peluang; k.damai = idx(p);
    if (jaya) { if (K().isteri(k).length > 1) { w.h = clamp(w.h + D.harmoni, 0, 100); K().purata(k); } else { k.harmoni = clamp(k.harmoni + D.harmoni, 0, 100); } if (k.cerai && k.cerai.nama === w.nama) { k.cerai = null; } }
    var h = simpan(k, { ap: -D.ap }, 'Sesi berdamai'); return h.ok ? { ok: true, jaya: jaya, mesej: jaya ? 'Anda dan ' + w.nama + ' berdamai. Keharmonian +' + D.harmoni + '.' : 'Sesi berdamai tidak berjaya.' } : h;
  }
  function semakBaik(p) { var c = K().getK(p).cerai; return !c ? 'Tiada permohonan.' : c.baik ? 'Sudah dipersetujui.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
  function baik() { var p = S().loadPlayer(), e = semakBaik(p); if (e) { return { ok: false, ralat: e }; } var k = K().getK(p); k.cerai.baik = true; var h = simpan(k, { ap: -1 }, 'Berpisah secara baik'); return h.ok ? { ok: true, mesej: 'Anda berdua bersetuju untuk berpisah secara baik. Media tidak akan memperbesarkannya.' } : h; }
  function selesaiCerai(p, k) {
    var c = k.cerai, l = K().isteri(k), w = l.filter(function (x) { return x.nama === c.nama; })[0]; k.cerai = null; if (!w) { return ''; } var a = anggaran(p, w, c.jenis), jum = Math.min(Math.max(0, Number(p.myr) || 0), a.iddah + a.mutaah + a.harta + a.peguam), rep = c.baik ? -1 : CONFIG.CERAI[c.jenis].rep, i = idx(p);
    K().buangIsteri(k, w); k.bekas = (k.bekas || []).concat([{ nama: w.nama, tahun: p.tahun }]); k.ceraiI = i; k.kahwinLagi = i + CONFIG.KAHWIN_LAGI; if (c.jenis === 'syariah') { k.iddah = { w: w, hingga: i + CONFIG.IDDAH.bulan }; } K().isteri(k).forEach(function (x) { x.h = clamp(x.h + CONFIG.HARMONI, 0, 100); }); if (K().isteri(k).length) { K().purata(k); } else { k.harmoni = clamp(k.harmoni + CONFIG.HARMONI, 0, 100); }
    simpan(k, { myr: -jum, reputasi: rep }, 'Perceraian dengan ' + w.nama); var T = modul('MyPolitikStres', 'stress.js'); if (T && T.laras) { T.laras({ stress: CONFIG.STRES }); }
    return '💔 Perceraian anda dengan ' + w.nama + ' selesai. Bayaran RM ' + jum.toLocaleString('en') + ', Reputasi ' + rep + ', Stres +' + CONFIG.STRES + '.' + (c.jenis === 'syariah' ? ' Rujuk masih boleh dalam tiga bulan.' : '');
  }
  function semakRujuk(p) { var k = K().getK(p); return !k.iddah || idx(p) >= k.iddah.hingga ? 'Tempoh rujuk sudah tamat.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
  function rujuk() {
    var p = S().loadPlayer(), e = semakRujuk(p); if (e) { return { ok: false, ralat: e }; } var k = K().getK(p), w = k.iddah.w, R = CONFIG.RUJUK, ada = K().isteri(k).length; k.iddah = null; k.kahwinLagi = 0; w.h = R.harmoni; if (!K().tambahIsteri(k, w)) { return { ok: false, ralat: 'Had empat isteri dicapai.' }; } if (!ada) { k.harmoni = R.harmoni; } else { K().purata(k); }
    k.bekas = (k.bekas || []).filter(function (x) { return x.nama !== w.nama; }); var h = simpan(k, { ap: -R.ap }, 'Rujuk dengan ' + w.nama); return h.ok ? { ok: true, mesej: 'Anda dan ' + w.nama + ' rujuk semula.' } : h;
  }
  /* ---------- 👧 Jadual masa dengan anak selepas bercerai ---------- */
  function semakAnak(p) { var k = K().getK(p), A = CONFIG.ANAK; if (!k.ceraiI || idx(p) - k.ceraiI > A.tempoh || !k.anak.some(function (a) { return !a.meninggal && K().umurAnak(p, a) < 18; })) { return 'x'; } return k.masaAnakI === idx(p) ? 'Sekali sebulan.' : (Number(p.ap) || 0) < A.ap ? 'AP tidak mencukupi.' : ''; }
  function masaAnak() { var p = S().loadPlayer(), e = semakAnak(p); if (e) { return { ok: false, ralat: e === 'x' ? 'Tidak tersedia.' : e }; } var k = K().getK(p); K().tambahH(k, CONFIG.ANAK.harmoni); k.masaAnakI = idx(p); var h = simpan(k, { ap: -CONFIG.ANAK.ap }, 'Masa dengan anak'); return h.ok ? { ok: true, mesej: 'Anak-anak gembira bertemu anda. Keharmonian +' + CONFIG.ANAK.harmoni + '.' } : h; }
  function prosesBulan() {
    var p = S() && S().loadPlayer(), ev = [], k0 = p && p.keluarga; if (!p || p.tamat || !k0 || !(k0.cerai || k0.iddah)) { return { peristiwa: ev }; } var k = K().getK(p), i = idx(p);
    if (k.iddah && i >= k.iddah.hingga) { k.iddah = null; simpan(k, {}, 'Tempoh rujuk tamat'); p = S().loadPlayer(); k = K().getK(p); }
    if (k.cerai && i >= k.cerai.siap) { var m = selesaiCerai(p, k); if (m) { ev.push({ jenis: 'cerai', mesej: m }); } else { simpan(k, {}, 'Permohonan cerai gugur'); } } return { peristiwa: ev };
  }
  function keadaan(p) {
    var k = K().getK(p), i = idx(p), l = K().isteri(k), ag = agama(p);
    return { agama: ag, agamaNama: AGAMA[ag], pilihAgama: !semakAgama(p), isteri: l.map(function (w, n) { return { i: n, nama: w.nama, tahun: w.tahun, h: l.length > 1 ? w.h : k.harmoni, anak: K().anakIsteri(k, w).length, semakDamai: semakDamai(p, n), cara: caraCerai(p).map(function (c) { return { id: c, C: CONFIG.CERAI[c], semak: semakCerai(p, n, c), kos: anggaran(p, w, c) }; }) }; }), giliran: semakGiliran(p),
      cerai: k.cerai ? { nama: k.cerai.nama, baki: Math.max(1, k.cerai.siap - i), semakBaik: semakBaik(p) } : null, iddah: k.iddah && i < k.iddah.hingga ? { nama: k.iddah.w.nama, baki: k.iddah.hingga - i, semak: semakRujuk(p) } : null, semakAnak: semakAnak(p) };
  }
  return { AGAMA: AGAMA, CONFIG: CONFIG, agama: agama, pilihAgama: pilihAgama, semakAgama: semakAgama, semakGiliran: semakGiliran, giliran: giliran, semakCerai: semakCerai, anggaran: anggaran, mohonCerai: mohonCerai, semakDamai: semakDamai, damai: damai, baik: baik, semakRujuk: semakRujuk, rujuk: rujuk, masaAnak: masaAnak, prosesBulan: prosesBulan, keadaan: keadaan };
});
