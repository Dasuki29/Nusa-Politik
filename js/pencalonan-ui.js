/* Nusa Politik — js/pencalonan-ui.js (v17.16): tetingkap peluang kedua, kerusi pilihan parti, malam pengumuman calon dan bantahan akar umbi (js/pencalonan.js). Dipanggil oleh js/pru-ui.js alir(). */
(function (W) {
  'use strict';
  var M = W.MyPolitikPencalonan, S = W.MyPolitikSave; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function rm(n) { return 'RM ' + Number(n).toLocaleString('en'); }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function op(id, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pd3-o" data-pilih="' + esc(id) + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function toast(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } }
  function segar() { if (U().render) { U().render(); } }
  function lbl(j) { return j === 'DUN' ? sk('DUN') : '<span>Parlimen</span>'; }
  function ap(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  var LAWAN = { selamat: ['🟢', 'Lawan lemah'], marginal: ['🟡', 'Lawan sederhana'], sukar: ['🔴', 'Lawan kuat'] };
  /** Semua kerusi daripada peta. */
  async function kolam(p) {
    var G = W.MyPolitikGeo; if (!G || !G.muat) { return []; } try { await G.muat(['negeri', 'parlimen', 'dun']); } catch (e) { return []; }
    function n(x) { return String(x || '').toLowerCase().replace(/[^a-z]/g, ''); } var nama = {}, k0 = G.kunciDariCawangan ? G.kunciDariCawangan(p) : {}, sendiri = k0 && k0.negeri != null ? String(k0.negeri) : '';
    G.getFitur('negeri').forEach(function (z) { nama[String(z.id)] = z.nama; if (!sendiri && n(z.nama) === n(p.negeri)) { sendiri = String(z.id); } });
    return [['PARLIMEN', 'parlimen'], ['DUN', 'dun']].reduce(function (o, z) { return o.concat(G.getFitur(z[1]).map(function (f) { return { jenis: z[0], nama: f.nama, kod: f.id, negeri: nama[String(f.negeri)] || '', negeriSama: String(f.negeri) === sendiri, sendiri: false }; })); }, []);
  }
  /** Keputusan jawatankuasa. Pulang { diluluskan } jika kerusi baharu diperoleh, 'BANTU', atau null. */
  async function ditolak(mesej) {
    for (var g = 0; g < 8; g++) {
      var p = S.loadPlayer(); if (!M.boleh(p)) { return null; }
      var v = await U().modal({ tajuk: '📋 Keputusan jawatankuasa', isi: (mesej ? '<p>' + esc(mesej) + '</p>' : '') + '<p class="note">Anda boleh cuba kerusi lain sekali lagi.</p>' + op('LAIN', '📍', 'Mohon kerusi lain', t('Pilih sendiri kawasan'), sk(M.CONFIG.AP + ' AP'), ap(p, M.CONFIG.AP)) + op('SERAH', '🏛️', 'Serah kepada parti', t('Parti menempatkan anda'), t('Percuma')) + op('BANTU', '🤝', 'Bantu calon parti', t('Akar Umbi +3') + ' · ' + t('Reputasi +1'), ''), butang: [{ label: 'Kembali', nilai: false }] });
      if (!v || v === 'BANTU') { return v || null; } var K = await kolam(p), r = v === 'LAIN' ? await pilih(p, K) : await parti(K); if (r === 'kembali') { mesej = ''; continue; } return r;
    }
    return null;
  }
  async function pilih(p, K) {
    var l = M.kosong(p, K); if (!l.length) { toast({ ralat: 'Tiada kerusi untuk pilihan ini.' }); return 'kembali'; }
    var v = await U().modal({ tajuk: '📍 Kerusi yang masih kosong', isi: l.map(function (k, i) { return op(String(i), LAWAN[k.tahap][0], lbl(k.jenis) + ' ' + sk(k.nama), (k.negeriSama ? t('Negeri sama') : t('Negeri lain') + ' · ' + t('Calon import')) + ' · ' + t(LAWAN[k.tahap][1]), sk(k.peluang + '%')); }).join('') + '<p class="note"><span>Peratus ialah peluang dipilih sebagai calon.</span> <span>Satu permohonan tambahan sahaja.</span></p>', butang: [{ label: 'Kembali', nilai: false }] });
    if (!v) { return 'kembali'; } if (l[v].jenis === 'PARLIMEN' && !(await senat())) { return 'kembali'; } return keputusan(M.mohon(l[v]));
  }
  async function senat() { return !(W.MyPolitikSenatUI && !(await W.MyPolitikSenatUI.sahkanBertanding())); }
  async function parti(K) {
    for (var g = 0; g < 4; g++) {
      var r = M.serah(K); if (!r.ok) { toast(r); return 'kembali'; } var p = S.loadPlayer(), k = r.tawar.kerusi, N = M.CONFIG.MINTA;
      var v = await U().modal({ tajuk: '📞 Panggilan ibu pejabat', isi: '<p>' + (k.tahap === 'sukar' ? 'Pimpinan mahu anda bertanding di kerusi sukar ini.' : 'Pimpinan mahu anda bertanding di kerusi ini.') + '</p>' + kv('Kerusi', lbl(r.tawar.jenis) + ' ' + sk(k.nama)) + kv('Negeri', sk(k.negeri)) + kv('Kekuatan parti di situ', sk(r.tawar.kuat + '%'), r.tawar.kuat < 45) +
        op('ya', '✅', 'Terima', t('Sokongan Perwakilan +' + M.CONFIG.TERIMA.perwakilan), '') + op('minta', '🗣️', 'Minta kerusi lebih baik', t(N.peluang * 100 + '% berjaya'), sk(N.ap + ' AP'), r.minta ? 'Sudah diminta.' : ap(p, N.ap)) + op('tidak', '🚫', 'Tolak', t('Sokongan AJK ' + String(M.CONFIG.TOLAK.ajk).replace('-', '−')), ''), butang: [{ label: 'Kembali', nilai: false }] });
      if (!v) { return 'kembali'; } if (v === 'minta') { toast(M.minta(K)); segar(); continue; } if (v === 'tidak') { toast(M.tolak()); segar(); return null; } if (r.tawar.jenis === 'PARLIMEN' && !(await senat())) { return 'kembali'; } return keputusan(M.terima());
    }
    return 'kembali';
  }
  async function keputusan(r) { if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } segar(); if (!r.ok) { toast(r); return 'kembali'; } if (r.diluluskan) { toast(r); } else { await U().modal({ tajuk: '❌ Tidak dipilih', isi: '<p>' + esc(r.mesej) + '</p>' }); } return r; }
  /** Malam pengumuman calon, kemudian bantahan. Pulang false jika pemain menutup tetingkap bantahan. */
  async function umum() {
    var p = S.loadPlayer();
    if (M.perluUmum(p)) {
      var x = M.pengumuman(p, await kolam(p)), Q = M.CONFIG.SUSUN, isi = '<p class="acara__ikon" aria-hidden="true">🎤</p><p class="note">' + (x.presiden ? 'Anda membaca senarai calon di hadapan ahli parti.' : 'Presiden membaca senarai calon di hadapan ahli parti.') + '</p>' + x.senarai.map(function (k) { return kv(lbl(k.jenis) + ' ' + sk(k.kerusi), k.anda ? '⭐ <span>Anda</span>' : sk(k.nama)); }).join('');
      if (x.presiden) { isi += '<h3>Susun calon anda</h3>' + Object.keys(Q).map(function (a) { var q = Q[a], n = [t('Muka baharu ' + q.muka + '%')]; if (q.belia) { n.push(t('Belia +' + q.belia)); } if (q.imej) { n.push(t('Imej Awam −' + Math.abs(q.imej))); } if (q.ajk) { n.push(t('AJK ' + (q.ajk > 0 ? '+' : '−') + Math.abs(q.ajk))); } return op(a, q.ikon, q.nama, n.join(' · '), ''); }).join(''); }
      else { isi += kv('Muka baharu', sk(x.muka + '%')) + kv('Calon wanita', sk(x.wanita + '%')); }
      var v = await U().modal({ tajuk: '🎤 Pengumuman calon parti', isi: isi, butang: x.presiden ? [] : [{ label: '👏 Naik ke pentas (Sokongan +1%)', nilai: 'naik', kelas: 'btn--gold' }] }); M.umum(x.presiden ? (Q[v] ? v : 'imbang') : undefined); segar();
    }
    return bantah();
  }
  async function bantah() {
    var p = S.loadPlayer(); if (!M.adaBantah(p)) { return true; } var C = M.CONFIG.BANTAH, k = W.MyPolitikPRU.getPRU(p).aktif.kerusi.nama;
    var v = await U().modal({ tajuk: '🔥 Akar umbi membantah', isi: '<p><b>' + sk(k) + '</b></p><p class="note">Mereka mahu calon tempatan, bukan anda.</p>' + Object.keys(C.CARA).map(function (a) { var c = C.CARA[a]; return op(a, c.ikon, c.nama, c.reda ? t('Bantahan reda ' + Math.round(c.reda * 100) + '%') : t('Undi −' + Math.abs(C.undi) + '%'), c.ap ? sk(c.ap + ' AP') : c.myr ? sk(rm(c.myr)) : '', M.semakBantah(p, a)); }).join('') + '<p class="note">' + t('Jika bantahan tidak reda: Undi −' + Math.abs(C.undi) + '%.') + '</p>', butang: [] });
    if (!v) { return false; } toast(M.jawabBantah(v)); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } segar(); return true;
  }
  W.NusaPencalonanUI = { ditolak: ditolak, umum: umum, kolam: kolam };
})(window);
