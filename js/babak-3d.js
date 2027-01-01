/* ==========================================================================
   Nusa Politik — js/babak-3d.js   (v17.36, baris 246 dan 251, mockup v17-3d-menteri dan v17-3d-politik dipersetujui)
   Sebelas babak 3D pendek dalam rangka js/pentas-dunia-ui.js (kad pilihan, langkau, simpan gambar, tanpa WebGL = kad sahaja).
     Dipanggil selepas tindakan: bentang (js/dewan-ui.js), oic, lawatan, pelabur (js/legasi-pm-ui.js), jemaah, istana (js/pejabat-pm-ui.js; setahun sekali),
     speaker (js/dewan-rakyat-ui.js), parti (js/app.js, sebelum pengiraan undi).
     Selepas bulan baharu: berita (krisis negara bermula), ucapan (PM, krisis tamat), penjara.
   Pilihan dalam tiga babak memberi kesan kecil; babak lain paparan sahaja. Dimatikan bersama istiadat (kunci nusa-gelaran-3d).
   State p.b3 = { penjara, berita, ucapan, jemaah, istana } : kunci terakhir yang sudah dimainkan. Enjin: tools/dewan3d/babak.mjs.
   ========================================================================== */
(function (W) {
  'use strict';
  var S = W.MyPolitikSave, P = W.NusaPentasDunia; if (!S || !P) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function idx(p) { return p.tahun * 12 + p.bulan; }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function op(a, ikon, nama, nota) { return '<button type="button" class="pd3-o" data-pd3="pilih:' + a + '"><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b>' + (nota ? '<small>' + nota + '</small>' : '') + '</span></button>'; }
  var B = {
    bentang: { ikon: '📜', tajuk: 'Membentang di Dewan Rakyat', pilih: [['angka', '📊', 'Mula dengan angka', 'Dua ahli atas pagar menyokong'], ['rakyat', '❤️', 'Mula dengan cerita rakyat', 'Reputasi +1']] },
    oic: { ikon: '🕊️', tajuk: 'Sidang Kemuncak OIC', pilih: [['damai', '🕊️', 'Seru perdamaian', 'Reputasi +3'], ['dagang', '💼', 'Tawar kerjasama dagang', 'Ekonomi +2']] },
    lawatan: { ikon: '✈️', tajuk: 'Lawatan rasmi', nota: 'Anda disambut dengan kawalan kehormatan.' },
    penjara: { ikon: '🔒', tajuk: 'Hukuman penjara bermula', nota: 'Rayuan, pengampunan dan memoir ada di Profil › Peribadi.' },
    parti: { ikon: '🗳️', tajuk: 'Anda mengundi dalam pemilihan parti', nota: 'Undi anda rahsia. Kini petugas mengira undi.' },
    berita: { ikon: '📺', tajuk: 'Berita terkini' },
    ucapan: { ikon: '🎙️', tajuk: 'Ucapan Perdana Menteri', nota: 'Krisis sudah berakhir. Apa pesan anda kepada rakyat?', pilih: [['terima', '🙏', 'Terima kasih kepada petugas', 'Reputasi +2'], ['pulih', '📈', 'Umumkan pelan pemulihan', 'Ekonomi +1']] },
    pelabur: { ikon: '🤝', tajuk: 'Perjanjian pelaburan dimeterai', nota: 'Kedua-dua pihak bersetuju dengan syarat rundingan.' },
    jemaah: { ikon: '🪑', tajuk: 'Mesyuarat Jemaah Menteri', nota: 'Anda mengingatkan semua menteri tentang sasaran KPI.' },
    speaker: { ikon: '⚖️', tajuk: 'Anda kini mempengerusikan Dewan', nota: 'Jubah dan kerusi dalam gambar ini rekaan.' },
    istana: { ikon: '✉️', tajuk: 'Di istana', nota: 'Pegawai istana menyambut anda dan menyerahkan surat.' }
  };
  function ekonomi(n) { var p = S.loadPlayer(), x = p.lpm ? JSON.parse(JSON.stringify(p.lpm)) : {}; x.tambah = x.tambah || {}; x.tambah.ekonomi = Math.min(25, Math.round(((Number(x.tambah.ekonomi) || 0) + n) * 10) / 10); if (x.v && typeof x.v.ekonomi === 'number') { x.v.ekonomi = Math.min(100, x.v.ekonomi + n); } return S.applyEffects({}, { kiraTindakan: false, patch: { lpm: x } }); }
  function kesan(id, c) {
    var D = W.MyPolitikDewan; if (id === 'bentang' && c === 'angka') { return D && D.gayaBentang ? D.gayaBentang() : null; }
    if (c === 'dagang') { return ekonomi(2); } if (c === 'pulih') { return ekonomi(1); } var n = { rakyat: 1, damai: 3, terima: 2 }[c]; return n ? S.applyEffects({ reputasi: n }, { kiraTindakan: false }) : null;
  }
  /** Mainkan satu babak. isi = HTML tambahan dalam kad. Pulangan: Promise. */
  function T(s) { var I = W.MyPolitikI18n; try { return I && I.getLanguage() === 'EN' ? I.terjemah(s) || s : s; } catch (e) { return s; } }
  var TULIS = { bentang: ['RANG UNDANG-UNDANG'], oic: ['SIDANG KEMUNCAK OIC', 'Delegasi negara anggota'], parti: ['PEMILIHAN PARTI', 'Undi anda rahsia', 'UNDI'], berita: ['BERITA TERKINI', 'KRISIS NEGARA'], pelabur: ['PERJANJIAN PELABURAN', ''], jemaah: ['SASARAN KPI'] };
  function main(id, isi, tulis) {
    var b = B[id]; if (!b || !P.guna()) { return Promise.resolve(); }
    return P.pentas({ hias: !b.pilih, tajuk: b.tajuk, kepala: b.ikon + ' <span>' + b.tajuk + '</span>', data: { jenis: id, babak: id, teks: (TULIS[id] || []).map(function (s, i) { var z = tulis && tulis[i] || s; return z ? T(z) : ''; }) },
      kad: function () { return '<h3>' + b.ikon + ' <span>' + b.tajuk + '</span></h3>' + (isi || '') + (b.nota ? '<p class="note">' + b.nota + '</p>' : '') + (b.pilih ? b.pilih.map(function (c) { return op(c[0], c[1], c[2], c[3]); }).join('') : '<button type="button" class="btn btn--primary btn--block" data-pd3="tutup">Teruskan</button>') + '<div class="pd3-b"><button type="button" class="btn btn--sm" data-pd3="gambar">📷 <span>Simpan gambar</span></button></div>'; },
      tindak: function (a, papar, habis) { var c = a.split(':')[1]; kesan(id, c); habis(c); } }).catch(function () { /* paparan sahaja */ }).then(function (v) { if (W.NusaUI && W.NusaUI.render) { W.NusaUI.render(); } return v; });
  }
  function tanda(id, kunci) { var p = S.loadPlayer(), x = Object.assign({}, p.b3 || {}); if (x[id] === kunci) { return false; } x[id] = kunci; S.applyEffects({}, { kiraTindakan: false, patch: { b3: x } }); return true; }
  /** Babak tindakan bulanan (jemaah, istana): sekali setahun. */
  function setahun(id, isi) { if (!P.guna() || !tanda(id, S.loadPlayer().tahun)) { return Promise.resolve(); } return main(id, isi); }
  /** Selepas bulan baharu: paling banyak satu babak. */
  async function selepasBulan() {
    if (!P.guna()) { return; } var p = S.loadPlayer(); if (!p || p.tamat) { return; } var KN = W.MyPolitikKrisisNegara, kn = p.krisisNegara, a = kn && kn.aktif, pj = p.sprm && p.sprm.penjara;
    if (pj && pj.mula <= idx(p) && tanda('penjara', pj.mula)) { await main('penjara', kv('Hukuman', '<span>' + esc(pj.tahun) + ' tahun</span>')); return; }
    if (KN && a && a.fasa !== 'amaran' && a.mula === idx(p)) { var k = KN.cari(a.id); if (k && KN.peranan(p, k) && tanda('berita', a.id + a.mula)) { await main('berita', '<p><b>' + k.ikon + ' <span>' + esc(k.nama) + '</span></b>' + (a.negeri ? ' · ' + no(a.negeri) : '') + '</p>', [null, k.nama]); return; } }
    if (KN && kn && kn.pulih && KN.keadaan(p).pm && kn.akhir === idx(p) && tanda('ucapan', kn.akhir)) { var z = KN.cari(kn.pulih.id); await main('ucapan', kv('Krisis', (z ? z.ikon + ' <span>' + esc(z.nama) + '</span>' : '')) + kv('Gred pengurusan', no(kn.pulih.gred))); }
  }
  W.NusaBabak3D = { BABAK: B, main: main, setahun: setahun, selepasBulan: selepasBulan, kv: kv, no: no };
})(window);
