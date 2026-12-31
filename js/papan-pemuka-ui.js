/* ==========================================================================
   Nusa Politik — js/papan-pemuka-ui.js   (v16.76, maklum balas baris 257, 269, 277, 298; mockup v16-papan-pemuka dipersetujui)
   📊 Papan Pemuka: satu butang untuk semua perkara yang menunggu dan semua bar.
     1. Angka merah pada tab (bar bawah dan tab atas) dan butang 📊 di atas.
     2. Menunggu jawapan: disusun ikut segera; setiap baris membuka kad yang betul. Perkara pilihan (🟢) tidak dikira dalam angka.
     3. Bar anda, parti dan kerajaan (rendah di atas). Bahagian yang tidak berkenaan disembunyikan.
     4. Tekan satu bar: tindakan yang menaikkannya dan sebab perubahan bulan lalu (daripada p.log).
     5. sahkan(): pengesahan bagi pilihan yang sukar dibatalkan (jawatan hilang, dana dipotong lebih 25%, Risiko SPRM +10 atau lebih).
   Paparan sahaja: tiada keadaan permainan disimpan.
   ========================================================================== */
(function (W) {
  'use strict';
  var S = W.MyPolitikSave, D = W.document; if (!S) { return; }
  var HAD = { dana: 0.25, sprm: 10, glc: 6 }, senaraiAkhir = [], pemasa = null;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function tanda(n) { return (n > 0 ? '+' : '−') + Math.abs(n); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function cuba(f, l) { try { var v = f(); return v === undefined ? l : v; } catch (e) { return l; } }
  function bebas(p) { var P = W.MyPolitikPRU; return !!(P && P.dipecat && P.dipecat(p)); }

  /* ---------- Perkara menunggu: [{ aras:0|1|2, tajuk, nota, tab, sub, sel, segera }] (0 = segera, 2 = pilihan) ---------- */
  function tugas(p) {
    var o = [], x, i = idx(p), T = function (aras, tajuk, nota, tab, sub, sel, l) { o.push(Object.assign({ aras: aras, tajuk: tajuk, nota: nota, tab: tab, sub: sub, sel: sel }, l || {})); }; if (!p || p.tamat) { return o; }
    if (p.pru && p.pru.aktif) { T(0, 'Pilihan raya sedang berjalan', 'Kempen menunggu anda', 'pilihanraya'); }
    x = cuba(function () { return W.MyPolitikEvents.getTertunggak(); }, null); if (x) { T(0, x.tajuk, 'Perlu keputusan', 'tindakan', 'menu', '', { klik: '[data-act="acara-buka"]' }); }
    x = cuba(function () { return W.MyPolitikSPRM.keadaan(p); }, null);
    if (x) {
      if (x.surat) { T(0, 'Jawab surat SPRM', 'Tamat bulan ini', 'profil', 'peribadi', '.kw-seg', { klik: '[data-kw="tab"][data-id="sprm"]' }); } if (x.audit) { T(0, 'Audit SPRM', 'Tamat bulan ini', 'profil', 'peribadi', '.kw-seg', { klik: '[data-kw="tab"][data-id="sprm"]' }); }
      if (x.kes && x.kes.tahap === 'dakwa') { T(0, 'Pendakwaan SPRM', 'Pilih pembelaan anda', 'profil', 'peribadi', '.kw-seg', { klik: '[data-kw="tab"][data-id="sprm"]' }); }
    }
    x = cuba(function () { return W.MyPolitikPendidikan.ringkasan(p); }, null);
    if (x && x.siasat) { T(0, 'Siasatan ijazah', x.siasat.hingga - i > 0 ? 'Baki ' + (x.siasat.hingga - i) + ' bulan' : 'Tamat bulan ini', 'profil', 'peribadi', '.pdk-kad'); } if (x && x.peristiwa) { T(1, 'Peristiwa pengajian', 'Perlu keputusan', 'profil', 'peribadi', '.pdk-kad'); }
    if (cuba(function () { return W.MyPolitikHarta.menunggu(p); }, null)) { T(0, 'Isytihar harta', 'Perlu keputusan', 'profil', 'peribadi', '[data-lipat="pf-harta"], #pf-harta, .kw-seg'); }
    if (cuba(function () { return p.tyt.tawaran; }, null)) { T(1, 'Tawaran Yang di-Pertua Negeri', 'Perlu keputusan', 'profil', 'kerjaya'); }
    [['MyPolitikDewan', 'Dewan Rakyat'], ['MyPolitikDUN', 'Dewan Undangan Negeri']].forEach(function (z) {
      cuba(function () { var M = W[z[0]]; if (!M.aktif(p)) { return; } if (M.tpSemasa(p)) { T(0, z[1], 'Usul undi percaya menunggu anda', 'dewan'); } else if (M.undiSemasa(p)) { T(1, z[1], 'Rang undang-undang sedang dibahas', 'dewan'); } else if (M.soalanSemasa(p)) { T(1, z[1], 'Soalan menunggu jawapan anda', 'dewan'); } });
    });
    ['RAKYAT', 'DUN'].forEach(function (z) { var u = cuba(function () { return W.MyPolitikUsulWakil.keadaan(p, z); }, null); if (u && !u.sebab) { T(2, 'Usul rakyat', z === 'DUN' ? 'Dewan Undangan Negeri' : 'Dewan Rakyat', 'dewan', '', '.uw-kad'); } });   // v16.78
    cuba(function () {   // semua kad "Perlu perhatian" pada tab Tindakan
      var h = W.NusaPRU_UI.bahagianTindakan(p).segera, e = D.createElement('template'); e.innerHTML = h || ''; Array.prototype.filter.call(e.content.children, function (k) { return k.tagName === 'SECTION' && k.classList.contains('card'); }).forEach(function (k, n) {
        var a = k.querySelector('h2, h3') || k.querySelector('.isu-label'); if (!a) { return; } var nm = (k.getAttribute('data-ss-t') || a.textContent).trim().replace(/^(?:\p{Extended_Pictographic}|\p{Regional_Indicator}|[\uFE0F\u200D])+\s*/u, ''); T(/tawaran|lobi|kuota|barisan|jemaah/i.test(nm) ? 1 : 0, nm, k.getAttribute('data-ss-k') || 'Perlu keputusan', 'tindakan', 'menu', '', { segera: n });
      });
    });
    x = cuba(function () { return W.MyPolitikGLC.getGLC(p).jawatan; }, null); if (x && x.tamat && x.tamat - i <= HAD.glc) { T(1, 'Perbaharui jawatan GLC', x.tamat - i > 0 ? 'Baki ' + (x.tamat - i) + ' bulan' : 'Tamat bulan ini', 'tindakan', 'media', '', { teks: /GLC/ }); }
    if (!bebas(p) && !(p.tyt && p.tyt.aktif) && !(p.duta && p.duta.aktif)) {   // v17.29 (baris 243, 419)
      cuba(function () { W.MyPolitikMeeting.getKeadaanMesyuarat(p).peringkat.forEach(function (m) { if (m.status !== 'boleh_mula' && m.status !== 'sedang') { return; } T(1, m.nama, m.status === 'sedang' ? 'Sedang berlangsung' : m.tetingkap && m.tetingkap.tamat === parseInt(p.bulan, 10) ? 'Tamat bulan ini' : 'Sudah dibuka', 'mesyuarat'); }); });
      cuba(function () { var aj = W.MyPolitikMesyuarat2.ringkasan(p).ajk; if (aj && aj.status === 'terbuka') { T(1, aj.nama, 'Belum hadir bulan ini', 'mesyuarat', '', '.m2-kad'); } });   // v16.92 (baris 342): mesyuarat bulanan
      if (cuba(function () { return W.MyPolitikDAP.perluSasaran(p); }, false) || cuba(function () { return W.MyPolitikAmanah.perluSasaran(p); }, false)) { T(0, 'Pilih jawatan sasaran', 'Mesyuarat parti', 'pemilihan'); }
      cuba(function () { var b = W.MyPolitikElection.getStatusModul(p).pertandingan.filter(function (z) { return z.jenis === 'jawatan' && z.terbuka && !z.selesai && !z.didaftar && z.tetingkap && z.tetingkap.status === 'dibuka'; }); if (W.MyPolitikElection.adalahTahunPemilihan(p.tahun) && b.length) { T(2, 'Bertanding jawatan parti', 'Pencalonan dibuka', 'pemilihan'); } });
      cuba(function () { var m = W.MyPolitikMisi.getMisi(p); if (m && m.boleh) { T(2, m.nama, 'Misi bulan ini', 'tindakan', 'parti'); } });
    }
    return o.map(function (z, n) { z.n = n; return z; }).sort(function (a, b) { return a.aras - b.aras || a.n - b.n; });
  }

  /* ---------- Bar ---------- */
  function bar(p) {
    var ks = p.kesetiaan || {}, b = bebas(p), A = [], P = [], K = [], x, B = function (l, id, nm, v, songsang) { if (v === null || v === undefined || isNaN(v)) { return; } l.push({ id: id, nama: nm, v: Math.round(v), songsang: !!songsang }); };
    if (!b) { B(A, 'ajk', 'Sokongan AJK', ks.ajk); B(A, 'perwakilan', 'Sokongan Perwakilan', ks.perwakilan); } B(A, 'akarUmbi', 'Akar Umbi', ks.akarUmbi); x = cuba(function () { return W.MyPolitikMedia.ringkasan(p); }, null); if (x && x.aktif) { B(A, 'imej', 'Imej Awam', x.imej); } B(A, 'reputasi', 'Reputasi', p.reputasi);
    A.sort(function (a, z) { return a.v - z.v; }); x = cuba(function () { return W.MyPolitikStres.ringkasan(p); }, null) || cuba(function () { return W.MyPolitikStress.ringkasan(p); }, null); if (x) { B(A, 'stres', 'Stres', x.stress, true); } x = cuba(function () { return W.MyPolitikSPRM.keadaan(p).risiko; }, null); B(A, 'sprm', 'Risiko SPRM', x, true);
    if (!b) { x = cuba(function () { return W.MyPolitikKewanganParti.keadaan(p); }, null); if (x) { B(P, 'kekuatan', 'Kekuatan parti', x.kekuatan); } x = cuba(function () { return W.MyPolitikPopulariti.ringkasan(p).nilai; }, null); B(P, 'populariti', 'Populariti parti', x); if (p.gabungan && p.pru) { B(P, 'gabungan', 'Hubungan gabungan', Number(p.pru.hubunganGabungan) || 50); } P.sort(function (a, z) { return a.v - z.v; }); }
    x = cuba(function () { return W.MyPolitikKabinet.ringkasan(p); }, null); if (x && x.hasGovernmentRole) { B(K, 'prestasi', 'Prestasi jawatan', x.governanceRating); B(K, 'tekanan', 'Tekanan Politik', x.tekananPolitik, true); }
    return { anda: A, parti: P, kerajaan: K };
  }
  /** Tindakan yang memperbaik satu bar: [{ ikon, nama, kesan, ap, tab, sub, sel, sebab }]. */
  function cara(p, id) {
    var o = [], C = function (ikon, nama, kesan, ap, tab, sub, sel, sebab) { o.push({ ikon: ikon, nama: nama, kesan: kesan, ap: ap || 0, tab: tab, sub: sub, sel: sel || '', sebab: sebab || '' }); };
    var M = W.MyPolitikIncumbent && p.jawatanList && p.jawatanList.length ? W.MyPolitikIncumbent : W.MyPolitikOrdinaryMember, l = cuba(function () { return M.senaraiTindakan(p); }, null) || cuba(function () { return W.MyPolitikIncumbent.senaraiTindakan(p); }, []) || [];
    l.forEach(function (z) { var k = z.kesan || {}, n = id === 'reputasi' ? k.reputasi : id === 'stres' ? -((z.stres && z.stres.stress) || 0) : (k.kesetiaan || {})[id]; if (n > 0) { C('⚡', z.nama, id === 'stres' ? -n : n, z.kos && z.kos.ap, 'tindakan', 'utama', '[data-act="tindakan"][data-id="' + z.id + '"]', z.boleh ? '' : z.sebab); } });
    if (!bebas(p)) {
      cuba(function () { var m = W.MyPolitikMisi.getMisi(p), k = m && m.kesan || {}, n = id === 'reputasi' ? k.reputasi : id === 'stres' ? -((m.stres && m.stres.stress) || 0) : (k.kesetiaan || {})[id]; if (n > 0) { C(m.ikon || '🎯', m.nama, id === 'stres' ? -n : n, Math.abs(k.ap || 0), 'tindakan', 'parti', '', m.boleh ? '' : m.sebab); } });
      if (/^(ajk|perwakilan|akarUmbi)$/.test(id)) { C('🔨', 'Bawa dan bahaskan usul', 0, 0, 'mesyuarat'); }
    }
    if (id === 'reputasi') { C('📡', 'Kenyataan media', 0, 0, 'tindakan', 'media'); C('🏛️', 'Selesaikan keluhan kawasan', 0, 0, 'tindakan', 'kawasan'); }
    if (id === 'imej') { C('📡', 'Media dan imej', 0, 0, 'tindakan', 'media'); } if (id === 'sprm') { C('⚖️', 'Beri kerjasama kepada SPRM', 0, 0, 'profil', 'peribadi', '.kw-seg'); C('⏳', 'Risiko turun sendiri setiap bulan', 0, 0, ''); }
    if (id === 'populariti') { cuba(function () { W.MyPolitikPopulariti.ringkasan(p).tindakan.forEach(function (z) { C(z.ikon, z.nama, z.n, z.ap, 'profil', 'parti', '', z.sebab); }); }); }
    if (id === 'kekuatan') { C('🎓', 'Latihan ahli muda', 2, 1, 'tindakan', 'parti', '.kp-kad', cuba(function () { return W.MyPolitikKewanganParti.keadaan(p).urus; }, false) ? '' : 'Diurus oleh Presiden parti.'); }
    if (id === 'gabungan') { C('🤝', 'Pakatan dan rundingan', 0, 0, 'pemilihan'); } if (id === 'prestasi' || id === 'tekanan') { C('💼', 'Tugas dan KPI jawatan', 0, 0, 'tindakan', 'kerajaan'); }
    return o.sort(function (a, b) { return (a.sebab ? 1 : 0) - (b.sebab ? 1 : 0) || Math.abs(b.kesan) - Math.abs(a.kesan); }).slice(0, 6);
  }
  /** Perubahan bulan lalu bagi sokongan dan Reputasi: { jumlah, sebab }. */
  function ubah(p, id) {
    if (!/^(ajk|perwakilan|akarUmbi|reputasi)$/.test(id)) { return null; } var i = idx(p), j = 0, besar = null;
    (p.log || []).forEach(function (e) { var k = e.tahun * 12 + Number(e.bulan), u = e.perubahan || {}, n = Number(id === 'reputasi' ? u.reputasi : (u.kesetiaan || {})[id]) || 0; if (!n || !(k === i - 1 && e.tindakan !== 'bulan_baharu' || k === i && e.tindakan === 'bulan_baharu')) { return; } j += n; if (!besar || Math.abs(n) > Math.abs(besar.n)) { besar = { n: n, sebab: e.tindakan === 'bulan_baharu' ? 'Susut bulanan' : e.nama || '' }; } });
    return { jumlah: j, sebab: besar ? besar.sebab : '' };
  }

  /* ---------- Paparan ---------- */
  var IK = ['🔴', '🟠', '🟢'];
  function barisBar(b) { var buruk = b.songsang ? b.v >= 60 : b.v < 40; return '<button type="button" class="pg3-b' + (buruk ? ' is-w' : '') + '" data-papan="bar:' + b.id + '"><span>' + t(b.nama) + '<b data-i18n-skip>' + b.v + '</b></span><i><i style="width:' + Math.max(0, Math.min(100, b.v)) + '%"></i></i></button>'; }
  /** v16.77 (baris 223): semua janji pemain: manifesto dan gabungan. */
  function janji(p) {
    var j = cuba(function () { return W.MyPolitikPRU.janjiStatus(p); }, null), g = cuba(function () { return W.MyPolitikMeja.janji(p); }, []) || [], h = '', wk = p.pru && (p.pru.status || p.pru.statusKedua);
    if (j && !j.dinilai) { h += '<div class="kv"><span>Janji manifesto dinilai dalam</span><b>' + t(j.baki + ' bulan') + '</b></div>' + j.senarai.map(function (x) { return '<button type="button" class="pg3-b' + (x.kemajuan < 60 ? '' : ' is-ok') + '" data-papan="janji:kawasan"><span>' + t(x.nama) + '<b data-i18n-skip>' + Math.round(x.kemajuan) + '%</b></span><i><i style="width:' + Math.min(100, x.kemajuan) + '%"></i></i></button>'; }).join(''); }
    if (g.length) { h += '<div class="kv"><span>Janji gabungan</span><b data-i18n-skip>' + g.length + '</b></div>' + g.map(function (x) { return '<button type="button" class="pg3-b" data-papan="janji:kerajaan"><span>' + t(x.nama) + '<b data-i18n-skip>' + x.maju + ' / ' + x.langkah + '</b></span><i><i style="width:' + Math.round(x.maju / x.langkah * 100) + '%"></i></i></button>'; }).join(''); }
    return h || wk ? '<h3>📜 <span>Janji anda</span></h3>' + (h || '<p class="note">Tiada janji aktif.</p>') : '';
  }
  function utama(p) {
    senaraiAkhir = tugas(p); var B = bar(p), h = '<div class="pg3" data-papan-isi><h3>📌 <span>Menunggu jawapan</span></h3>';
    h += senaraiAkhir.length ? senaraiAkhir.map(function (z, n) { return '<button type="button" class="pg3-t" data-papan="buka:' + n + '"><i aria-hidden="true">' + IK[z.aras] + '</i><span><b>' + t(z.tajuk) + '</b><small>' + t(z.nota) + (z.aras === 2 ? ' · <span>Tidak wajib</span>' : '') + '</small></span><em>Buka</em></button>'; }).join('') : '<p class="note">✅ <span>Tiada perkara menunggu.</span></p>';
    h += '<h3>👤 <span>Anda</span></h3>' + B.anda.map(barisBar).join(''); if (B.parti.length) { h += '<h3>🚩 <span>Parti</span></h3>' + B.parti.map(barisBar).join(''); } if (B.kerajaan.length) { h += '<h3>🏛️ <span>Kerajaan</span></h3>' + B.kerajaan.map(barisBar).join(''); }
    h += janji(p); return h + '<p class="note">Tekan satu bar untuk melihat cara memperbaikinya.</p></div>';
  }
  var caraAkhir = [];
  function butiran(p, id) {
    var B = bar(p), b = B.anda.concat(B.parti, B.kerajaan).filter(function (z) { return z.id === id; })[0], u = ubah(p, id); if (!b) { return utama(p); } caraAkhir = cara(p, id);
    return '<div class="pg3" data-papan-isi><button type="button" class="btn btn--sm" data-papan="balik">‹ <span>Kembali</span></button><h3>' + (b.songsang ? '📉 ' : '📈 ') + t(b.nama) + ' · ' + sk(b.v) + '</h3><p class="note">' + (b.songsang ? 'Lebih rendah lebih baik.' : 'Lebih tinggi lebih baik.') + '</p>' + (caraAkhir.length ? caraAkhir.map(function (z, n) { return '<button type="button" class="pg3-t" data-papan="cara:' + n + '"' + (z.tab ? '' : ' disabled') + '><i aria-hidden="true">' + z.ikon + '</i><span><b>' + t(z.nama) + '</b><small>' + (z.kesan ? sk(tanda(z.kesan)) : '') + (z.sebab ? (z.kesan ? ' · ' : '') + '🔒 ' + t(z.sebab) : '') + '</small></span><em>' + (z.ap ? sk(z.ap + ' AP') : z.tab ? 'Buka' : '') + '</em></button>'; }).join('') : '<p class="note">Tiada tindakan khusus sekarang.</p>') +
      (u ? '<div class="kv"><span>Perubahan bulan lalu</span><b>' + (u.jumlah ? sk(tanda(u.jumlah)) + (u.sebab ? ' · ' + t(u.sebab) : '') : 'Tiada') + '</b></div>' : '') + '</div>';
  }
  function tulis(h) { var e = $('modal-isi'); if (e && e.querySelector('[data-papan-isi]')) { e.innerHTML = h; e.scrollTop = 0; } }
  function $(id) { return D.getElementById(id); }
  function buka() { var p = S.loadPlayer(); if (!p || !U().modal || $('modal').classList.contains('is-open')) { return; } U().modal({ tajuk: '📊 Papan Pemuka', isi: utama(p), butang: [{ label: 'Tutup', nilai: true, kelas: 'btn--gold' }] }); }
  function pergi(z) {
    var x = $('modal-tutup'); if (x && $('modal').classList.contains('is-open')) { x.click(); } var sb = z.sub === 'menu' && !(W.NusaSusun && W.NusaSusun.menu()) ? '' : z.sub;
    U().gotoTab(z.tab); if (sb && z.tab === 'tindakan') { U().subTindakan(sb, true); } else if (sb && z.tab === 'profil') { U().subProfil(sb, true); }
    W.setTimeout(function () {
      if (z.klik) { var q = D.querySelector(z.klik); if (q) { q.click(); } } var pn = $('panel-' + z.tab), e = null; if (z.segera !== undefined) { e = D.querySelectorAll('.tn-segera section.card')[z.segera]; } else if (z.sel) { e = D.querySelector(z.sel); } else if (z.teks && pn) { e = Array.prototype.filter.call(pn.querySelectorAll('section.card'), function (k) { return z.teks.test(k.textContent); })[0]; }
      if (e && W.NusaSusun) { W.NusaSusun.buka(e); } e = e || pn; if (e) { e.scrollIntoView({ block: 'start' }); W.scrollBy(0, z.segera !== undefined || z.sel || z.teks ? -170 : -120); if (e !== pn) { e.classList.add('pg3-kilat'); W.setTimeout(function () { e.classList.remove('pg3-kilat'); }, 1600); } }
    }, 60);
  }

  /* ---------- Angka pada tab ---------- */
  function lencana() {
    var p = S.loadPlayer(); if (!p) { return; } var n = {}, j = 0; tugas(p).forEach(function (z) { if (z.aras < 2) { n[z.tab] = (n[z.tab] || 0) + 1; j++; } });
    Array.prototype.forEach.call(D.querySelectorAll('#bottom-nav [data-tab], .tab[data-tab]'), function (b) { var k = n[b.getAttribute('data-tab')] || 0, e = b.querySelector('.nav-n'); if (!k) { if (e) { e.remove(); } return; } if (!e) { e = D.createElement('i'); e.className = 'nav-n'; e.setAttribute('data-i18n-skip', ''); b.appendChild(e); } e.textContent = k > 9 ? '9+' : k; });
    var bt = $('btn-papan'), em = bt && bt.querySelector('em'); if (em) { em.textContent = j > 9 ? '9+' : j; em.hidden = !j; }
  }
  /** Dipanggil selepas setiap render (js/app.js); ditangguh supaya skrin tidak lambat. */
  function selepasRender() { if (pemasa) { W.clearTimeout(pemasa); } pemasa = W.setTimeout(function () { pemasa = null; if (S.snapshot) { S.snapshot(true); } try { cuba(lencana); } finally { if (S.snapshot) { S.snapshot(false); } } }, 180); }

  /* ---------- Pengesahan pilihan besar ---------- */
  /** o = { jawatan:'nama' | true, myr: kos RM, sprm: n, tajuk }. Pulang true jika tiada sebab untuk bertanya atau pemain bersetuju. */
  async function sahkan(o) {
    var p = S.loadPlayer(), l = [], d = Number(p && p.myr) || 0; o = o || {}; if (!p || !U().modal) { return true; }
    if (o.jawatan) { l.push('<div class="kv"><span>Jawatan hilang</span><b class="neg">' + (o.jawatan === true ? 'Ya' : t(o.jawatan)) + '</b></div>'); }
    if (o.myr > 0 && d > 0 && o.myr / d > HAD.dana) { l.push('<div class="kv"><span>Dana dipotong</span><b class="neg">' + sk('RM ' + Number(o.myr).toLocaleString('en') + ' (' + Math.round(o.myr / d * 100) + '%)') + '</b></div>'); }
    if (o.sprm >= HAD.sprm) { l.push('<div class="kv"><span>Risiko SPRM</span><b class="neg">' + sk('+' + o.sprm) + '</b></div>'); } if (!l.length) { return true; }
    return !!(await U().modal({ tajuk: '⚠️ Anda pasti?', isi: (o.tajuk ? '<p>' + t(o.tajuk) + '</p>' : '') + l.join('') + '<div class="kv"><span>Boleh dibatalkan</span><b class="neg">Tidak</b></div>', butang: [{ label: 'Ya, teruskan', nilai: true, kelas: 'btn--ghost' }, { label: 'Kembali', nilai: false, kelas: 'btn--gold' }] }));
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('#btn-papan, [data-papan]') : null; if (!b || b.disabled) { return; } if (b.id === 'btn-papan') { buka(); return; } var a = b.getAttribute('data-papan').split(':'), p = S.loadPlayer();
    if (a[0] === 'bar') { tulis(butiran(p, a[1])); } else if (a[0] === 'balik') { tulis(utama(p)); } else if (a[0] === 'buka') { pergi(senaraiAkhir[Number(a[1])]); } else if (a[0] === 'janji') { pergi({ tab: 'tindakan', sub: a[1], teks: /Janji|Pledge|promise/i }); } else if (a[0] === 'cara') { pergi(caraAkhir[Number(a[1])]); }
  });
  var st = D.createElement('style'); st.textContent = '.nav-n{position:absolute;top:2px;right:calc(50% - 24px);min-width:18px;height:18px;padding:0 4px;border-radius:99px;background:#C8102E;color:#fff;border:1.5px solid #fff;font:800 .68rem/15px inherit;font-family:inherit;font-style:normal;text-align:center;box-sizing:border-box;z-index:1}#bottom-nav button{position:relative}.tab{position:relative}.tab .nav-n{top:-6px;right:-4px}.tab:has(.nav-n) .dot{display:none}' +
    '#btn-papan{position:relative}#btn-papan em{position:absolute;top:-6px;right:-6px;min-width:18px;height:18px;padding:0 4px;border-radius:99px;background:#C8102E;color:#fff;border:1.5px solid #fff;font:800 .68rem/15px inherit;font-family:inherit;font-style:normal;text-align:center;box-sizing:border-box}#btn-papan em[hidden]{display:none}' +
    '.pg3 h3{margin:14px 0 4px;font-size:1.02rem}.pg3 h3:first-child{margin-top:0}.pg3-t{display:flex;width:100%;align-items:center;gap:10px;margin-top:7px;min-height:48px;padding:6px 11px;text-align:left;background:var(--bg-elev-1,#fff);color:var(--text,#111);border:2px solid var(--border,#111);border-radius:11px;font:inherit;cursor:pointer}.pg3-t:disabled{cursor:default}.pg3-t>i{font-style:normal;font-size:1.1rem}.pg3-t>span{flex:1;min-width:0;line-height:1.3}.pg3-t b{display:block;font-size:.92rem}.pg3-t small{font-size:.8rem}.pg3-t em{font-style:normal;font-weight:800;font-size:.85rem;white-space:nowrap}.pg3-t:hover:not(:disabled),.pg3-t:focus-visible{background:var(--pilih, #FFF1A8);color:var(--pilih-t, #111)}' +
    '.pg3-b{display:block;width:100%;min-height:44px;padding:5px 2px;background:none;border:0;color:inherit;font:inherit;text-align:left;cursor:pointer}.pg3-b>span{display:flex;justify-content:space-between;font-size:.9rem;font-weight:600}.pg3-b>i{display:block;height:11px;margin-top:3px;border:1.5px solid var(--border,#111);border-radius:6px;background:var(--bg-elev-3,#e4e2da);overflow:hidden}.pg3-b>i>i{display:block;height:100%;background:#F2B705}.pg3-b.is-w>i>i{background:#C8102E}.pg3-b.is-ok>i>i{background:#159A50}.pg3-b:focus-visible,.pg3-b:hover{background:rgba(245,180,0,.18);border-radius:8px}.pg3-kilat{outline:4px solid #F2B705;outline-offset:2px}'; D.head.appendChild(st);
  W.NusaPapan = { tugas: tugas, bar: bar, cara: cara, ubah: ubah, buka: buka, pergi: pergi, sahkan: sahkan, selepasRender: selepasRender, HAD: HAD };
})(window);
