/* ==========================================================================
   Nusa Politik — js/bulan-ini-ui.js   (v17.65, mockup v17-bulan-ini dipersetujui)
   Kad "Bulan ini" di atas tab Tindakan: paling banyak tiga perkara, setiap satu dengan sebab dan butang terus. Atribut: data-bni.
   Sumber: NusaPapan.tugas() (perkara menunggu) dahulu, kemudian cadangan ikut keadaan pemain (IP untuk bertanding, Stres, sokongan paling lemah).
   Disembunyikan semasa Panduan 12 bulan pertama, tutorial atau latihan. Ujian automatik: hanya dengan __UJI_SUSUN__.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S || !W.NusaPapan) { return; }
  var no = W.NusaAsas.tetap, esc = W.NusaAsas.esc, MAKS = 3, akhir = [], STRES = 60, LEMAH = 50;
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function cuba(f, l) { try { var v = f(); return v === undefined ? l : v; } catch (e) { return l; } }
  function boleh(p) {
    if (!p || p.tamat || (W.navigator && W.navigator.webdriver && !W.__UJI_SUSUN__)) { return false; } if (cuba(function () { return W.MyPolitikPanduan.keadaan(p); }, null)) { return false; }
    if (cuba(function () { return W.MyPolitikLatihan.aktif(); }, false)) { return false; } return !(W.MyPolitikProfesional && W.MyPolitikProfesional.aktif(p));
  }
  function modulT(p) { return p.jawatanList && p.jawatanList.length ? W.MyPolitikIncumbent : W.MyPolitikOrdinaryMember; }
  function ke(id) { return { tab: 'tindakan', sub: 'utama', sel: '[data-act="tindakan"][data-id="' + id + '"]' }; }
  /** Cadangan apabila perkara menunggu kurang daripada tiga. */
  function cadangan(p) {
    var o = [], l = (cuba(function () { return modulT(p).senaraiTindakan(p); }, []) || []).filter(function (z) { return z.boleh; }), guna = {}, x;
    if (!l.length) { return o; } var tambah = function (ikon, z, sebab) { if (guna[z.id]) { return; } guna[z.id] = 1; o.push(Object.assign({ ikon: ikon, nama: z.nama, sebab: sebab }, ke(z.id))); };
    x = Number(p.stress) || 0; if (x >= STRES) { var r = l.filter(function (z) { return z.stres && z.stres.stress < 0; }).sort(function (a, b) { return a.stres.stress - b.stres.stress; })[0]; if (r) { tambah('🧘', r, '<span>Stres</span> ' + no(x) + ': <span>kesihatan mula merosot</span>'); } }
    x = !(p.jawatanList || []).length ? cuba(function () { return W.MyPolitikOrdinaryMember.getKelayakanBertanding(p); }, null) : null;
    if (x && x.ipMin > x.ip) { var q = l.filter(function (z) { return z.kesan && z.kesan.ip > 0; }).sort(function (a, b) { return b.kesan.ip / ((b.kos && b.kos.ap) || 1) - a.kesan.ip / ((a.kos && a.kos.ap) || 1); })[0]; if (q) { tambah('🗳️', q, '<span>IP diperlukan lagi untuk bertanding:</span> ' + no(x.ipMin - x.ip)); } }
    cuba(function () { W.NusaPapan.bar(p).anda.filter(function (b) { return !b.songsang && b.v < LEMAH; }).sort(function (a, b) { return a.v - b.v; }).forEach(function (b) { if (o.length >= MAKS) { return; } var c = l.filter(function (z) { var k = z.kesan || {}; return !guna[z.id] && (b.id === 'reputasi' ? k.reputasi : (k.kesetiaan || {})[b.id]) > 0; })[0]; if (c) { tambah('📈', c, t(b.nama) + ' ' + no(b.v) + ': <span>perlu dinaikkan</span>'); } }); });
    return o;
  }
  var IK = ['🔴', '🟠', '🟢'];
  function senarai(p) {
    var s = cuba(function () { return W.NusaPapan.tugas(p); }, []) || [], a = s.filter(function (z) { return z.segera === undefined; }), had = MAKS - (s.length - a.length), l; if (had <= 0) { return null; }   // "Perlu perhatian" sudah menunjukkan tiga perkara
    l = a.slice(0, had).map(function (z) { return Object.assign({}, z, { ikon: IK[z.aras], nama: z.tajuk, sebab: t(z.nota), kuat: z.aras === 0 }); });
    if (l.length < had) { l = l.concat(cadangan(p).slice(0, had - l.length)); } return { l: l, lagi: Math.max(0, a.length - had) };
  }
  function kad(p) {
    try {
      var x = boleh(p) ? senarai(p) : null, h = '<section class="card bni" id="kad-bulan-ini"><h2 class="card__title">📌 <span>Bulan ini</span></h2>'; if (!x) { akhir = []; return ''; } akhir = x.l;
      if (!x.l.length) { return h + '<p class="note">✅ <span>Tiada yang mendesak. Anda boleh teruskan ke bulan seterusnya.</span></p></section>'; }
      return h + x.l.map(function (z, n) { return '<button type="button" class="bni-b" data-bni="' + n + '"><span class="ss-i" aria-hidden="true">' + z.ikon + '</span><span class="ss-t"><b>' + t(z.nama) + '</b><small>' + z.sebab + '</small></span><span class="ss-k' + (z.kuat ? ' is-kuat' : '') + '">Pergi</span></button>'; }).join('') +
        (x.lagi ? '<button type="button" class="bni-l" data-bni="papan">' + no(x.lagi) + ' <span>lagi dalam Papan Pemuka</span> ›</button>' : '') + '</section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-bni]') : null, v; if (!b) { return; } v = b.getAttribute('data-bni'); if (v === 'papan') { W.NusaPapan.buka(); } else if (akhir[v]) { W.NusaPapan.pergi(akhir[v]); } });
  var st = D.createElement('style'); st.textContent = '.bni .card__title{margin:0 0 4px}.bni-b{display:flex;align-items:center;gap:11px;width:100%;min-height:54px;padding:7px 0;border:0;border-top:1px solid color-mix(in srgb,var(--border) 22%,transparent);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}.bni-b .ss-i{font-size:1.2rem;width:1.5rem;text-align:center}.bni-b .ss-k.is-kuat{background:var(--text);color:var(--bg-elev-1)}' +
    '.bni-l{width:100%;min-height:42px;padding:4px 0;border:0;border-top:1px solid color-mix(in srgb,var(--border) 22%,transparent);background:none;color:var(--text-muted);font:inherit;font-size:.86rem;text-align:left;cursor:pointer}.bni-b:focus-visible,.bni-l:focus-visible{outline:3px solid #2a4fc0;outline-offset:2px}';
  D.head.appendChild(st); W.NusaBulanIniUI = { terpapar: function () { return !!D.getElementById('kad-bulan-ini'); }, kad: kad, boleh: boleh, senarai: senarai };
})(window);
