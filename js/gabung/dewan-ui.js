/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/dewan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/dewan-ui.js   (v7.55, v13.25)
   UI tab Dewan Rakyat (js/dewan.js): kerusi mengikut gabungan, bentang RUU/Bajet, lobi MP, undian,
   Usul Undi Tidak Percaya (3 hari) dan Soal Jawab Lisan.
   v13.25: carta hemisikal (satu titik = satu kerusi) menggantikan bar kerusi di tab Dewan; kerusi pemain ditonjolkan;
     animasi isian sekali bagi setiap keputusan PRU (boleh dilangkau). Paparan sahaja, angka tidak berubah.
   Bergantung pada W.NusaUI (modal, toast, render, esc, fmt) daripada js/app.js.
   ========================================================================== */
(function (W) {
  'use strict';
  /** v10.0: parti Sarawak (PBB mod penuh; PRS dan lain-lain mod ringan) guna enjin Sarawak yang sama. */
  var D0 = W.MyPolitikDewan, N = W.MyPolitikDUN, S = W.MyPolitikSave, D = D0;
  if (!D0 || !S) { return; }
  /** Pilih enjin: Dewan Rakyat (MP/Menteri) atau DUN (ADUN/EXCO); API kedua-duanya sama. */
  var pilihan = 'RAKYAT';      // dewan yang dipapar apabila pemain memegang dua kerusi (Parlimen + DUN)
  function kedua(p) { return !!(N && D0.aktif(p) && N.aktif(p)); }
  /** Jika dua dewan aktif, papar dewan yang ada soalan/usul menunggu. */
  function utamakan(p, fn) { if (kedua(p)) { var m = [D0, N].filter(function (x) { return x.aktif(p) && x[fn](p); })[0]; if (m) { pilihan = m === N ? 'DUN' : 'RAKYAT'; } } }
  function pilih(p) { D = D0.aktif(p) && !(kedua(p) && pilihan === 'DUN') ? D0 : (N && N.aktif(p) ? N : D0); return D; }
  var BULAN = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
  var WARNA = { BN: '#2D50B8', PH: '#D7263D', PN: '#0B2A5B', LAIN: '#7A808C' };

  function U() { return W.NusaUI; }
  function esc(s) { return U() ? U().esc(s) : String(s); }
  function toast(t, j) { if (U()) { U().toast(t, j); } }
  function segarkan() { if (U()) { U().render(); } }
  function modal(o) { return U().modal(o); }
  function tanda(n) { return (n > 0 ? '+' : '') + n; }

  var CSS = '' +
    '.dw-bar{display:flex;height:30px;border:2px solid var(--garis,var(--border));border-radius:6px;overflow:hidden;margin:8px 0;position:relative}' +
    '.dw-bar div{display:grid;place-items:center;color:#fff;font-size:.72rem;font-weight:800;min-width:0;white-space:nowrap;overflow:hidden}' +
    '.dw-garis{position:absolute;top:-3px;bottom:-3px;width:3px;background:#FFC107;box-shadow:0 0 0 1px #111}' +
    '.dw-undi{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0;text-align:center}' +
    '.dw-undi div{border:2px solid var(--garis,var(--border));border-radius:6px;padding:6px;background:var(--bg-elev-2)}.dw-undi b{display:block;font-size:1.25rem}' +
    '.dw-tp{border:3px solid var(--red);background:var(--bg-elev-1)}.dw-list{display:grid;gap:8px;margin:8px 0;padding:0;list-style:none}' +
    '.dw-list button{width:100%;text-align:left}.dw-sej{margin:6px 0 0;padding:0;list-style:none;font-size:.8rem}.dw-sej li{border-left:4px solid var(--garis,var(--border));padding-left:8px;margin:4px 0;color:var(--text-muted)}' +
    '.dw-tukar{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px}.dw-lulus{color:#14994F;font-weight:800}.dw-gagal{color:#D3162F;font-weight:800}' +
    '.dw-hemi{margin:6px 0 2px;color:var(--text,#222)}.dw-hemi svg{display:block;width:100%;max-width:560px;height:auto;margin:0 auto}' +
    '.dw-hemi circle[data-hemi-anda]{cursor:pointer}.dw-hemi-leg{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 12px;font-size:.78rem;margin:4px 0}' +
    '.dw-hemi-leg i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:4px;vertical-align:-1px}.dw-hemi-sub{text-align:center;font-size:.85rem;margin:0}' +
    '.dw-hemi--anim circle{opacity:0;animation:dwpop .25s ease-out forwards}.dw-hemi--anim .dw-hemi-siap{opacity:0;animation:dwpop .3s ease-out 2.1s forwards}' +
    '@keyframes dwpop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:scale(1)}}.dw-hemi circle{transform-box:fill-box;transform-origin:center}' +
    '.dw-hemi--siap circle,.dw-hemi--siap .dw-hemi-siap{animation:none!important;opacity:1!important}' +
    '.dw-hemi-pru{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 6px}.dw-chg{display:inline-block;border:2px solid var(--garis,var(--border));border-radius:6px;padding:0 6px;font-weight:800;font-size:.75rem;background:#b9f6ca;color:#111}.dw-chg.is-turun{background:#fdecea}' +
    '.dw-kelip{animation:dwkelip .5s ease-in-out 3}@keyframes dwkelip{50%{opacity:.15}}.dw-ubah{margin:6px 0 0;font-size:.85rem}.dw-ubah summary{cursor:pointer;font-weight:700}' +
    '@media (prefers-reduced-motion:reduce){.dw-kelip{animation:none}.dw-hemi--anim circle,.dw-hemi--anim .dw-hemi-siap{animation:none;opacity:1}}';
  (function () { var s = W.document.createElement('style'); s.textContent = CSS; W.document.head.appendChild(s); })();

  function bar(label, nilai, bahaya) {
    nilai = Math.max(0, Math.min(100, Math.round(nilai)));
    return '<div class="loy__row"><div class="loy__label"><span>' + esc(label) + '</span><b>' + nilai + '%</b></div>' +
      '<div class="progress progress--sm' + (bahaya ? ' progress--danger' : '') + '" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + nilai + '"><div class="progress__bar" style="width:' + nilai + '%"></div></div></div>';
  }
  function btn(act, id, teks, kecil, boleh, kelas) {
    var ok = boleh === true;      // string = sebab tidak boleh
    return '<li><button type="button" class="btn ' + (kelas || 'btn--ghost') + '" data-dewan="' + act + '" data-id="' + esc(id) + '"' + (ok ? '' : ' disabled') + '><b>' + esc(teks) + '</b><br><small>' + esc(kecil) + (ok ? '' : ' — ' + esc(boleh)) + '</small></button></li>';
  }


  /* ---------- v13.25: carta hemisikal ---------- */
  var WARNA_H = { PARTI: '#1F3C8F', RAKAN: '#5B7FE0', BN: '#2D50B8', LAIN: '#9AA0AA', PH: '#D7263D', PN: '#0F7B5F', LAWAN: '#B5838D' };
  /* v13.31: pemain PAS: parti = hijau PAS, rakan PN = biru tua, slot lawan 'PN' dalaman = Barisan Nasional (biru). */
  var WARNA_PAS = { PARTI: '#0A7A3B', RAKAN: '#0B2A5B', BN: '#0A7A3B', LAIN: '#9AA0AA', PH: '#D7263D', PN: '#2D50B8', LAWAN: '#B5838D' };
  /* v13.34: pemain PKR: parti = merah PH, rakan (GPS, GRS) = ungu, slot lawan 'PH' dalaman = Barisan Nasional (biru). */
  var WARNA_PKR = { PARTI: '#E10600', RAKAN: '#7A4FD0', BN: '#E10600', LAIN: '#9AA0AA', PH: '#2D50B8', PN: '#0F7B5F', LAWAN: '#B5838D' };
  function pemainParti(p, k) { try { var q = p || (S && S.loadPlayer ? S.loadPlayer() : null); return !!q && (W.MyPolitikGabunganSendiri ? W.MyPolitikGabunganSendiri.kodP(q) : q.parti) === k; } catch (e) { return false; } }
  function pemainPAS(p) { return pemainParti(p, 'PAS') || pemainParti(p, 'BERSATU') || pemainParti(p, 'PEJUANG'); }   // v13.89: pemain PN
  function pemainPH(p) { return pemainParti(p, 'PKR') || pemainParti(p, 'DAP') || pemainParti(p, 'AMANAH'); }   // v13.37: DAP juga
  function jauh(a, b) { var n = 0; [1, 3, 5].forEach(function (i) { n += Math.abs(parseInt(a.substr(i, 2), 16) - parseInt(b.substr(i, 2), 16)); }); return n; }
  function warnaH(kod, p, dun) {
    var A = W.NusaPaparan, w = warnaA(kod, p); if (!A || !A.slotDUN || !p) { return w; } if (dun && /^P[HN]$/.test(kod)) { return A.slotDUN(p, kod).warna; }
    if (p.parti === 'PSENDIRI' && /^(BN|PARTI)$/.test(kod)) { var u = (A.labelBN(p, dun) || {}).warna; if (/^#[0-9a-f]{6}$/i.test(u || '') && ['PH', 'PN', 'LAIN'].every(function (k) { return jauh(u, warnaH(k, p, dun)) > 110; })) { return u; } }   // v17.03: warna parti sendiri, kecuali terlalu dekat dengan warna lawan
    return w;
  }
  function warnaA(kod, p) { return (pemainPAS(p) ? WARNA_PAS : pemainPH(p) ? WARNA_PKR : WARNA_H)[kod]; }
  function lawanN(kod, p, dun) { return dun && p && W.NusaPaparan && W.NusaPaparan.slotDUN ? W.NusaPaparan.slotDUN(p, kod).nama : kod === 'PH' ? lawanPH(p) : lawanPN(p); }   // v17.03 (baris 372)
  function lawanPN(p) { return pemainPAS(p) ? 'BN' : 'PN'; }
  function lawanPH(p) { return pemainPH(p) ? 'BN' : 'PH'; }
  var GEOM = {};
  function hash(t) { var h = 0; t = String(t || ''); for (var i = 0; i < t.length; i++) { h = (h * 31 + t.charCodeAt(i)) >>> 0; } return h; }
  /** Kedudukan titik (disusun ikut sudut, kiri ke kanan) bagi n kerusi. */
  function geom(n) {
    if (GEOM[n]) { return GEOM[n]; }
    var rows = Math.max(3, Math.round(Math.sqrt(n / 1.6))), R = 1, r0 = 0.42, radii = [], pos = [], i, j;
    for (i = 0; i < rows; i++) { radii.push(r0 + (R - r0) * (i / (rows - 1))); }
    var tot = radii.reduce(function (a, b) { return a + b; }, 0), baki = n;
    var bil = radii.map(function (r, x) { var m = x === rows - 1 ? baki : Math.round(n * r / tot); baki -= m; return m; });
    radii.forEach(function (r, x) { var m = bil[x]; for (j = 0; j < m; j++) { var a = Math.PI * (m === 1 ? 0.5 : j / (m - 1)); pos.push({ x: -Math.cos(a) * r, y: Math.sin(a) * r, a: a, r: r }); } });
    pos.sort(function (p1, p2) { return (p1.a - p2.a) || (p2.r - p1.r); });
    GEOM[n] = { pos: pos, dot: (R - r0) / (rows - 1) * 0.42 };
    return GEOM[n];
  }
  /** Kerusi pemain dalam dewan ini: { nama, majoriti } atau null. */
  function kerusiAnda(p, dun) {
    var Pr = W.MyPolitikPRU, pr = Pr && Pr.getPRU ? Pr.getPRU(p) : null; if (!pr) { return null; }
    var st = [pr.status, pr.statusKedua].filter(function (x) { return x && x.jenis === (dun ? 'ADUN' : 'MP'); })[0]; if (!st) { return null; }
    var sj = (pr.sejarah || []).filter(function (x) { return x && x.kerusi === st.kerusi && x.hasil === 'menang'; }).pop();
    return { nama: st.kerusi || '', majoriti: sj && sj.majoriti != null ? sj.majoriti : null };
  }
  /** v16.27 (maklum balas baris 119): kedudukan kerusi ikut jawatan. 3 = ketua kerajaan / Ketua Pembangkang, 2 = Menteri / EXCO, 1 = Timbalan Menteri / pemimpin tertinggi parti, 0 = penyokong. */
  function tahapKerusi(p, dun) {
    var K = W.MyPolitikKabinet, kb = K ? K.getKabinet(p) : {}, lv = kb.hasGovernmentRole ? kb.roleLevel : '', J = W.MyPolitikJawatan, pk = J && J.pangkatTertinggi ? Number(J.pangkatTertinggi(p, 'utama')) || 0 : 0;
    if (lv === (dun ? 'MENTERI_BESAR' : 'PERDANA_MENTERI') || (!dun && (lv === 'TIMBALAN_PM' || (p.pembangkang && p.pembangkang.kp)))) { return 3; }
    if (lv === (dun ? 'EXCO_NEGERI' : 'MENTERI_PENUH')) { return 2; } return (!dun && lv === 'TIMBALAN_MENTERI') || pk >= 10 ? 1 : 0;
  }
  /** Indeks kerusi dalam blok [mula, mula+bil): barisan hadapan (r kecil) untuk jawatan tinggi. */
  function tempatDuduk(pos, mula, bil, tahap, kunci) {
    var l = []; for (var i = mula; i < mula + bil && i < pos.length; i++) { l.push(i); } if (!l.length) { return -1; }
    l.sort(function (a, b) { return pos[a].r - pos[b].r || Math.abs((pos[a].a || pos[a].t) - Math.PI / 2) - Math.abs((pos[b].a || pos[b].t) - Math.PI / 2); });
    var n = l.length, a = tahap === 3 ? 0 : tahap === 2 ? Math.min(1, n - 1) : tahap === 1 ? Math.floor(n * 0.25) : Math.floor(n * 0.45), z = tahap === 3 ? 1 : tahap === 2 ? Math.max(a + 1, Math.ceil(n * 0.25)) : tahap === 1 ? Math.max(a + 1, Math.ceil(n * 0.45)) : n;
    return l[Math.min(n - 1, a + hash(kunci) % Math.max(1, z - a))];
  }
  function blokHemi(k, L, p, dun) {
    var gab = (L && L.gab) || 'BN', b = [];
    if (!dun && typeof k.rakan === 'number' && k.rakan > 0 && k.BN - k.rakan > 0) {
      b.push({ kod: 'PARTI', nama: (p.parti || gab), n: k.BN - k.rakan, anda: true }, { kod: 'RAKAN', nama: 'Rakan gabungan', n: k.rakan });
    } else { b.push({ kod: 'BN', nama: gab, n: k.BN, anda: true }); }
    b.push({ kod: 'LAIN', nama: 'Bebas/lain', n: k.LAIN }, { kod: 'PH', nama: lawanN('PH', p, dun), n: k.PH }, { kod: 'PN', nama: lawanN('PN', p, dun), n: k.PN });
    b = b.filter(function (x) { return x.n > 0; });
    var gv = dun ? W.NusaPaparan.pemerintahDUN(k) : null; if (gv) { b.reverse(); return b.filter(function (x) { return x.kod === gv; }).concat(b.filter(function (x) { return x.kod !== gv; })); }   // v17.03: kerajaan negeri di kiri
    return k.kerajaanBN === false ? b.reverse() : b;                       // pihak kerajaan di kiri
  }
  /** v13.26: lukis titik hemisikal. b = [{ warna, nama, n, anda?, kelip? }]; opt = { anim, sasar, namaAnda, label, kelip:[indeks] }. */
  function lukis(b, jumlah, ambang, opt) {
    opt = opt || {};
    var G = geom(jumlah), s = 92, cx = 100, cy = 100, lambat = (opt.ms || 2000) / jumlah, svg = '', i = 0, kelip = opt.kelip || [];
    b.forEach(function (x) {
      for (var j = 0; j < x.n && i < G.pos.length; j++, i++) {
        var q = G.pos[i], me = i === opt.sasar, rr = G.dot * s * (me ? 1.3 : 1), kl = kelip.indexOf(i) >= 0;
        svg += '<circle' + (kl ? ' class="dw-kelip"' : '') + ' cx="' + (cx + q.x * s).toFixed(2) + '" cy="' + (cy - q.y * s).toFixed(2) + '" r="' + rr.toFixed(2) + '" fill="' + x.warna + '"' +
          (me ? ' stroke="#FFC107" stroke-width="1.8" data-hemi-anda="1"' : '') + (opt.anim ? ' style="animation-delay:' + Math.round(i * lambat) + 'ms"' : '') + '><title>' + esc(me ? opt.namaAnda + ' · ' + x.nama : x.nama) + '</title></circle>';
      }
    });
    var ag = Math.PI * (ambang - 0.5) / jumlah, r1 = 0.34, r2 = 1.07;
    svg += '<line class="dw-hemi-siap" x1="' + (cx - Math.cos(ag) * r1 * s).toFixed(2) + '" y1="' + (cy - Math.sin(ag) * r1 * s).toFixed(2) + '" x2="' + (cx - Math.cos(ag) * r2 * s).toFixed(2) + '" y2="' + (cy - Math.sin(ag) * r2 * s).toFixed(2) + '" stroke="currentColor" stroke-width="1" stroke-dasharray="3 2"/>';
    svg += '<text class="dw-hemi-siap" x="100" y="96" text-anchor="middle" font-weight="800" font-size="18" fill="currentColor">' + (opt.label != null ? opt.label : jumlah) + '</text>';
    return '<svg viewBox="0 0 200 104" aria-hidden="true">' + svg + '</svg>';
  }
  function legenda(b, nombor) { return '<div class="dw-hemi-leg">' + b.map(function (x) { return '<span><i style="background:' + x.warna + '"></i>' + esc(x.nama) + (nombor ? ' <b>' + x.n + '</b>' : '') + '</span>'; }).join('') + '</div>'; }
  /** v13.26: carta undian (RUU / Bajet: Sokong, Atas pagar, Bantah; Undi Tidak Percaya: Setia, Goyah, Pembangkang). */
  function hemiUndi(seg, ambang, opt) {
    var jumlah = seg.reduce(function (a, x) { return a + x.n; }, 0); if (!jumlah) { return ''; }
    var b = seg.filter(function (x) { return x.n > 0; });
    return '<div class="dw-hemi' + (opt && opt.anim ? ' dw-hemi--anim' : '') + '" role="img">' + lukis(b, jumlah, ambang, { label: b[0] ? b[0].n : 0, anim: opt && opt.anim, ms: 1500 }) + legenda(b, true) + '</div>';
  }
  var WARNA_U = { SOKONG: '#2E9E5B', ATAS: '#E8A33D', BANTAH: '#D7263D' };
  var lihat = null;      // v13.26: PRU lepas yang dipapar ('tahun-bulan') atau null (semasa)
  function KS() { return W.MyPolitikKerusiSemasa; }
  function namaBlok(kod, p, L, dun) { var gab = (L && L.gab) || 'BN'; return kod === 'PARTI' ? (dun ? gab : (p.parti || gab)) : kod === 'RAKAN' ? 'Rakan gabungan' : kod === 'LAIN' ? 'Bebas/lain' : kod === 'LAWAN' ? 'Pembangkang' : /^P[HN]$/.test(kod) ? lawanN(kod, p, dun) : kod; }
  function tanda1(n) { return (n > 0 ? '+' : n < 0 ? '−' : '±') + Math.abs(n); }
  /** v15.18: wakil Bebas: kerusi pemain dipapar dalam blok Bebas/lain (bukan blok bekas parti). Pulang { k, sikap } atau null. */
  function bebasDewan(p, dun) {
    var Bb = W.MyPolitikBebas, sb = Bb && Bb.statusBebas ? Bb.statusBebas(p).filter(function (x) { return x.jenis === (dun ? 'ADUN' : 'MP'); })[0] : null;
    return sb ? { sikap: sb.sikap || null } : null;
  }
  function kBebas(k) { if (!k || !(k.BN > 0)) { return k; } var c = Object.assign({}, k); c.BN = k.BN - 1; c.LAIN = (k.LAIN || 0) + 1; if (typeof k.rakan === 'number' && c.BN - c.rakan < 0) { c.rakan = c.BN; } return c; }
  /** v16.00: carta 2D atau pentas 3D (js/dewan-3d.js) daripada data blok yang sama. */
  var data3D = null;
  function tiga() { return W.NusaDewan3D && W.NusaDewan3D.aktif() ? W.NusaDewan3D : null; }
  function togol3D() { return W.NusaDewan3D ? W.NusaDewan3D.togol() : ''; }
  function carta(b, jumlah, ambang, opt, d) {
    var x = { jumlah: jumlah, blok: b.map(function (z) { return { nama: z.nama, warna: z.warna, n: z.n }; }), kj: d.kj, anda: d.anda || null, ketua: d.ketua || '', ringkas: !!d.ringkas }; if (!d.lepas) { data3D = x; }
    return tiga() ? tiga().tempat(x) : lukis(b, jumlah, ambang, opt);
  }
  function hemisikal(k, L, p, dun) {
    var bbs = lihat ? null : bebasDewan(p, dun), k0 = k; if (bbs) { k = kBebas(k); }
    var jumlah = k.jumlah, b = blokHemi(k, L, p, dun), anda = kerusiAnda(p, dun), sasar = -1, h = '', M = KS();
    var senarai = M && M.sejarah ? M.sejarah(p).filter(function (e) { return dun ? !!e.dun : true; }) : [];
    var e = lihat ? senarai.filter(function (x) { return x.tahun + '-' + x.bulan === lihat; })[0] : null; if (!e) { lihat = null; }
    var butang = senarai.length ? '<div class="dw-hemi-pru">' + senarai.map(function (x) { var id = x.tahun + '-' + x.bulan; return '<button type="button" class="btn btn--sm ' + (lihat === id ? 'btn--primary' : 'btn--ghost') + '" data-dewan="hemi-sejarah" data-id="' + id + '">PRU ' + x.tahun + '</button>'; }).join('') +
      '<button type="button" class="btn btn--sm ' + (lihat ? 'btn--ghost' : 'btn--primary') + '" data-dewan="hemi-sejarah" data-id="">Semasa</button></div>' : '';
    if (e) {                                                                     // paparan sejarah PRU
      var d = dun ? e.dun : e, kods = d.LAWAN != null ? ['PARTI', 'RAKAN', 'LAWAN'] : ['PARTI', 'RAKAN', 'LAIN', 'PH', 'PN'];
      var bs = kods.map(function (kd) { return { warna: warnaH(kd === 'LAWAN' ? 'LAWAN' : (dun && kd === 'PARTI' ? 'BN' : kd), p, dun), nama: namaBlok(kd, p, L, dun), n: Number(d[kd]) || 0, kod: kd }; }).filter(function (x) { return x.n > 0; });
      var kjE = (d.PARTI + (d.RAKAN || 0)) >= d.ambang; if (!kjE) { bs.reverse(); }
      var gvE = dun && !kjE ? W.NusaPaparan.pemerintahDUN({ kerajaanBN: false, PH: Number(d.PH) || 0, PN: Number(d.PN) || 0, ambang: d.ambang }) : null; if (gvE) { bs = bs.filter(function (x) { return x.kod === gvE; }).concat(bs.filter(function (x) { return x.kod !== gvE; })); }
      var gK = kjE ? d.PARTI + (d.RAKAN || 0) : gvE ? Number(d[gvE]) : d.jumlah - d.PARTI - (d.RAKAN || 0), ix = senarai.indexOf(e), sbl = ix > 0 ? (dun ? senarai[ix - 1].dun : senarai[ix - 1]) : null;
      h += '<div class="dw-hemi" role="img" aria-label="PRU ' + e.tahun + '">' + togol3D() + butang + carta(bs, d.jumlah, d.ambang, null, { kj: gK, lepas: true }) +
        '<p class="dw-hemi-sub"><b>PRU ' + e.tahun + ' · Kerajaan ' + gK + ' · Pembangkang ' + (d.jumlah - gK) + '</b></p>' + legenda(bs, true) +
        (sbl ? '<p class="note dw-hemi-sub" style="font-size:.8rem">' + (!dun && (d.RAKAN || sbl.RAKAN) ? 'Berbanding PRU ' + senarai[ix - 1].tahun + ': ' + esc(namaBlok('PARTI', p, L, dun)) + ' ' + tanda1(d.PARTI - sbl.PARTI) + ', rakan gabungan ' + tanda1((d.RAKAN || 0) - (sbl.RAKAN || 0)) + '.' : 'Berbanding PRU ' + senarai[ix - 1].tahun + ': ' + esc(namaBlok('PARTI', p, L, dun)) + ' ' + tanda1(d.PARTI - sbl.PARTI) + '.') + '</p>' : '') +
        (d.LAWAN != null ? '<p class="note dw-hemi-sub" style="font-size:.76rem">PRU ini disimpan sebelum v13.26: pembangkang dipapar sebagai satu blok.</p>' : '') + '</div>';
      return h;
    }
    var kunci = 'nusa-hemi-' + (dun ? 'dun' : 'rakyat') + '-' + k.tahun + '-' + k.bulan, anim = false;
    try { anim = !W.localStorage.getItem(kunci); if (anim) { W.localStorage.setItem(kunci, '1'); } } catch (eA) { anim = false; }
    if (tiga()) { anim = false; }
    if (anda) { var bA = 0; b.forEach(function (x) { if (bbs ? x.kod === 'LAIN' : x.anda) { sasar = tempatDuduk(geom(jumlah).pos, bA, x.n, tahapKerusi(p, dun), anda.nama); } bA += x.n; }); }
    /* perubahan semasa penggal: lencana, titik berkelip (sekali bagi setiap perubahan), senarai */
    var ubah = M && M.terkini ? M.terkini(p, 3).filter(function (x) { return !!x.dun === !!dun; }) : [], kelip = [], beza = {};
    (p.kerusiNasional && Array.isArray(p.kerusiNasional.perubahan) ? p.kerusiNasional.perubahan : []).filter(function (x) { return !!x.dun === !!dun; }).forEach(function (x) { beza[x.ke] = (beza[x.ke] || 0) + 1; beza[x.dari] = (beza[x.dari] || 0) - 1; });
    var mula = {}, c0 = 0; b.forEach(function (x) { mula[x.kod] = c0; c0 += x.n; });
    ubah.forEach(function (x, n) {
      var kc = 'nusa-hemi-ubah-' + x.tahun + '-' + x.bulan + '-' + x.kerusi + '-' + n, baru = false;
      try { baru = !W.localStorage.getItem(kc); if (baru) { W.localStorage.setItem(kc, '1'); } } catch (eK) { baru = false; }
      var kd = dun && x.ke === 'PARTI' ? 'BN' : x.ke, bx = b.filter(function (y) { return y.kod === kd; })[0];
      if (baru && bx) { kelip.push(mula[kd] + Math.max(0, bx.n - 1 - n)); }
    });
    var lencana = Object.keys(beza).filter(function (kd) { return beza[kd]; }).map(function (kd) { return '<span class="dw-chg' + (beza[kd] < 0 ? ' is-turun' : '') + '">' + esc(namaBlok(kd, p, L, dun)) + ' <b>' + tanda1(beza[kd]) + '</b></span>'; }).join(' ');
    var bw = b.map(function (x) { return { warna: warnaH(x.kod, p, dun), nama: x.nama, n: x.n }; });
    var gvK = dun && !bbs ? W.NusaPaparan.pemerintahDUN(k0) : null, kj = gvK ? k0[gvK] : k0.kerajaanBN === false ? jumlah - k0.BN : k0.BN;
    if (bbs) { kj = (k0.kerajaanBN === false ? jumlah - k0.BN : k0.BN - 1) + (bbs.sikap === 'kerajaan' ? 1 : 0); }   // v15.18
    h += '<div class="dw-hemi' + (anim ? ' dw-hemi--anim' : '') + '" role="img" aria-label="' + esc((L && L.dewan) || 'Dewan Rakyat') + '">' + togol3D() + butang + (lencana ? '<p class="dw-hemi-sub"><small>Sejak PRU:</small> ' + lencana + '</p>' : '') +
      carta(bw, jumlah, k.ambang, { anim: anim, sasar: sasar, namaAnda: anda ? anda.nama : '', kelip: kelip }, { kj: bbs && bbs.sikap === 'kerajaan' ? kj - 1 : kj, anda: anda && sasar >= 0 ? { i: sasar, nama: anda.nama, tahap: tahapKerusi(p, dun), kj: bbs ? bbs.sikap === 'kerajaan' : sasar < kj } : null }) +
      '<p class="dw-hemi-sub"><b>Kerajaan ' + kj + ' · Pembangkang ' + (jumlah - kj) + '</b></p>' + legenda(bw) +
      '<p class="note dw-hemi-sub" style="font-size:.76rem">' + (tiga() ? 'Majoriti mudah: ' + k.ambang + ' kerusi.' : 'Garis putus = majoriti mudah (' + k.ambang + ').' + (anda ? ' Titik bertepi kuning = kerusi anda; barisan hadapan untuk pemimpin.' : '')) + '</p>' +
      (anda ? '<p class="note dw-hemi-sub" style="font-size:.8rem">⭐ Kerusi anda: <b>' + esc(anda.nama) + '</b>' + (anda.majoriti != null ? ' · majoriti ' + Number(anda.majoriti).toLocaleString('en') : '') + '</p>' : '') +
      (anim ? '<p class="dw-hemi-sub"><button type="button" class="btn btn--sm btn--ghost" data-dewan="hemi-langkau">⏭️ Langkau animasi</button></p>' : '') + '</div>';
    var log = (p.kerusiNasional && Array.isArray(p.kerusiNasional.perubahan) ? p.kerusiNasional.perubahan : []).filter(function (x) { return !!x.dun === !!dun; });
    if (log.length) {
      h += '<details class="dw-ubah"><summary>🔄 Perubahan kerusi semasa penggal (' + log.length + ')</summary><ul class="dw-sej">' + log.slice().reverse().map(function (x) {
        return '<li>' + esc(BULAN[(x.bulan || 1) - 1] + ' ' + x.tahun) + ': PRK ' + esc(x.kerusi) + ' · ' + esc(namaBlok(x.ke, p, L, dun)) + ' merampas kerusi daripada ' + esc(namaBlok(x.dari, p, L, dun)) + '</li>';
      }).join('') + '</ul></details>';
    }
    return h;
  }
  function labelGab(p) { return W.MyPolitikWakil.labelGab(p); }   // v16.09: js/wakil.js
  /** v16.02: blok kerusi Parlimen PRU semasa (sama dengan carta), tanpa menyimpan: Presiden belum selesai berunding. */
  function blokNasional(p) {
    var A = W.NusaPaparan, r = { tahun: p.tahun, bulan: p.bulan }, kn = p.kerusiNasional; if (!A || !A.kerusiGabungan) { return null; }
    if (!kn || kn.tahun !== p.tahun || kn.bulan !== p.bulan) { kn = A.anggarKerusi(p, r); }
    var k = A.kerusiGabungan(Object.assign({}, p, { kerusiNasional: kn })); if (!k) { return null; }
    var bb = bebasDewan(p, false), k1 = bb ? kBebas(k) : k, gab = labelGab(p);
    return { jumlah: k.jumlah, gab: gab, kerajaan: k.kerajaanBN !== false && !(bb && bb.sikap !== 'kerajaan'), kj: k.kerajaanBN === false ? k.jumlah - k1.BN : k1.BN, blok: blokHemi(k1, { gab: gab }, p, false).map(function (x) { return { kod: x.kod, nama: x.nama, n: x.n, anda: !!x.anda, warna: warnaH(x.kod, p) }; }) };
  }
  /* ---------- Panel ---------- */
  var tanpaTukar = false;                                                           // v16.24: Senator: butang tukar dewan dilukis oleh js/senat-ui.js
  function panel(p) {
    try {
      var r = pilih(p).ringkasan(p), L = r.label || { dewan: 'Dewan Rakyat', usul: 'RUU', ketua: 'kerajaan', gab: labelGab(p) };
      var sw = kedua(p) && !tanpaTukar ? '<div class="dw-tukar" role="group" aria-label="Pilih dewan"><button type="button" class="btn btn--sm ' + (D === D0 ? 'btn--primary' : 'btn--ghost') + '" data-dewan="tukar" data-id="RAKYAT">🏛️ Dewan Rakyat</button> <button type="button" class="btn btn--sm ' + (D === N ? 'btn--primary' : 'btn--ghost') + '" data-dewan="tukar" data-id="DUN">🏢 DUN' + (p.negeri ? ' ' + esc(p.negeri) : '') + '</button></div>' : '';
      if (!r.aktif) { return '<div class="banner"><strong>Dewan Rakyat</strong>Tab ini terbuka apabila anda menjadi Ahli Parlimen, Menteri, ADUN atau EXCO Negeri.</div>'; }
      var k = r.kerusi, h = sw;
      if (!k) { return h + '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏛️ ' + esc(L.dewan) + (L.negeri ? ' · ' + esc(L.negeri) : '') + '</h2><p class="note">Belum ada keputusan PRU untuk dipaparkan.</p></section>' + (W.NusaUsulWakilUI ? W.NusaUsulWakilUI.kad(p, D === D0 ? 'RAKYAT' : 'DUN') : ''); }
      var h0 = h;                                                                  // v14.62: perkara mendesak dahulu (sebelum Perbahasan)
      if (r.tp) { h += kadTP(r.tp, L); }
      if (r.soalan) { h += '<section class="card dw-desak"><h2 class="card__title" style="margin:0 0 4px">🎤 Waktu Pertanyaan Menteri</h2><p class="note"><b>' + esc(r.soalan.yb) + '</b>: ' + esc(r.soalan.soal) + '</p><button type="button" class="btn btn--primary btn--block" data-dewan="soalan">Jawab Soalan</button></section>'; }
      if (r.undi) { h += kadUndi(r.undi); }
      var desak = h.slice(h0.length); h = h0;
      var bukaCarta = !(r.tp || r.soalan || r.undi);
      h += '<details class="lipat dw-carta" data-lipat="dw-carta"' + (bukaCarta ? ' open' : '') + '><summary><span class="lipat__t">🏛️ ' + esc(L.dewan) + (L.negeri ? ' · ' + esc(L.negeri) : '') + '</span>' + (r.kerajaan && r.kestabilan != null ? '<span class="badge badge--gold lipat__l">' + r.kestabilan + '%</span>' : '') + '</summary><section class="card">';
      h += '<p class="note">' + esc(r.peranan === 'MP' ? 'Ahli Parlimen' : r.peranan === 'ADUN' ? 'ADUN' : r.peranan === 'EXCO' ? (L.gab === 'GPS' ? 'Menteri Negeri' : 'EXCO Negeri') : 'Menteri') + (r.portfolio ? ' · ' + esc(r.portfolio) : '') + ' · ' + (bebasDewan(p, D !== D0) ? 'Bebas' + (bebasDewan(p, D !== D0).sikap === 'kerajaan' ? ' · mesra kerajaan' : bebasDewan(p, D !== D0).sikap === 'pembangkang' ? ' · pembangkang' : '') : r.kerajaan ? (L.gab && L.gab !== 'BN' ? '<b>Kerajaan: ' + esc(L.gab) + '</b>' : '<b>Kerajaan: BN</b>') : (D === D0 && W.MyPolitikPM && W.MyPolitikPM.isPrimeMinister(p) ? '<span>Kerajaan minoriti</span>' : L.gab && L.gab !== 'BN' ? (p.parti === 'PSENDIRI' ? '<span>Pembangkang</span>' : '<span>Bukan kerajaan ' + esc(L.gab) + '</span>') : 'Bukan kerajaan BN')) + ' · majoriti ' + r.ambang + '/' + k.jumlah + '</p>';
      h += hemisikal(k, L, p, D !== D0);                                       // v13.25: ganti bar kerusi
      if (bebasDewan(p, D !== D0)) { k = kBebas(k); }                       // v15.18
      h += '<p class="note">' + (k.kerajaanBN === false ? esc(L.gab || 'BN') + ' (pembangkang)' : 'Kerajaan (' + esc(L.gab || 'BN') + ')') + ' <b>' + k.BN + '</b> · ' + esc(lawanN('PH', p, D !== D0)) + ' <b>' + k.PH + '</b> · ' + esc(lawanN('PN', p, D !== D0)) + ' <b>' + k.PN + '</b> · Bebas/lain <b>' + k.LAIN + '</b></p>';
      if (r.kerajaan && r.partiTunggal) { h += '<p class="note">🛡️ Kerajaan parti tunggal: disiplin whip parti. Usul undi tidak percaya hanya jika Tadbir Urus bawah 30% atau majoriti hilang.</p>' + (r.rating !== null ? bar('Penarafan Tadbir Urus', r.rating, r.rating < 30) : ''); }   // v14.88
      else if (r.kerajaan) { h += bar('Kestabilan gabungan', r.kestabilan, r.kestabilan < 30) + (r.rating !== null ? bar('Penarafan Tadbir Urus', r.rating, r.rating < 30) : ''); }
      h += '<p class="note" style="font-size:.78rem">Simulasi: angka kerusi dianggar daripada keputusan PRU dalam permainan.</p></section></details>';
      if (W.NusaUsulWakilUI) { h += W.NusaUsulWakilUI.kad(p, D === D0 ? 'RAKYAT' : 'DUN'); }   // v16.78 (baris 316)
      if (D === D0 && W.NusaUsulRaporUI) { h += W.NusaUsulRaporUI.kad(p); }   // v16.56 (baris 183)
      if (D === D0 && W.MyPolitikPembangkangUI) { h += W.MyPolitikPembangkangUI.kad(p); }   // v13.50: Ketua Pembangkang / MP pembangkang

      var sg = D === N && N.sidangADUN ? N.sidangADUN(p) : null; if (sg) {   // v16.55 (baris 195)
        h += '<section class="card" data-dun-sidang><h2 class="card__title" style="margin:0 0 4px">🎤 <span>Sidang DUN</span></h2>' + (sg.buka ?
          '<p class="note"><span>DUN sedang bersidang.</span> <b>' + esc(sg.tajuk) + '</b></p><ul class="dw-list">' +
          btn('hujah', 'soal', '🙋 Soalan lisan kepada EXCO', '1 AP · 60%: Reputasi +1, Akar umbi +1', sg.soal ? 'Sudah dilakukan dalam sidang ini.' : sg.ap < 1 ? 'AP tidak mencukupi.' : true) +
          btn('hujah', 'sokong', '👍 Sokong usul kerajaan negeri', '1 AP · Reputasi +1', sg.bahas ? 'Sudah dilakukan dalam sidang ini.' : sg.ap < 1 ? 'AP tidak mencukupi.' : true) +
          btn('hujah', 'bangkang', '👎 Bangkang usul kerajaan negeri', '1 AP · Akar umbi +2', sg.bahas ? 'Sudah dilakukan dalam sidang ini.' : sg.ap < 1 ? 'AP tidak mencukupi.' : true) + '</ul>' :
          '<p class="note"><span>DUN tidak bersidang bulan ini.</span> <span>Sidang seterusnya:</span> <b>' + BULAN[sg.seterusnya - 1] + '</b></p>') + '</section>';
      }
      if (D === N && W.NusaPetaPRNUI) { h += W.NusaPetaPRNUI.kadLawan(p); }   // v17.48 (baris 274)
      var uk = D === N && N.usulKeadaan ? N.usulKeadaan(p) : null; if (uk) {   // v16.53 (baris 167)
        h += '<section class="card"><h2 class="card__title" style="margin:0 0 4px">⚠️ <span>Usul tidak percaya</span></h2><p class="note"><span>Jatuhkan kerajaan negeri di Dewan. Jika usul lulus, PRN diadakan di negeri ini sahaja dan Parlimen kekal.</span></p>' +
          '<div class="kv"><span>Undi pihak anda</span><b>' + uk.kami + '</b></div><div class="kv"><span>Undi diperlukan</span><b>' + uk.perlu + '</b></div><div class="kv"><span>Peluang lulus</span><b>' + uk.peluang + '%</b></div><p class="note"><span>' + uk.kos.ap + ' AP</span> · <span>IP −' + uk.kos.ip + '</span> · <span>RM ' + uk.kos.myr.toLocaleString('en') + '</span> · <span>Gagal: Reputasi ' + uk.kos.gagal + '</span></p>' + (uk.sebab ? '<p class="note">🔒 <span>' + esc(uk.sebab) + '</span></p>' : '') +
          '<button type="button" class="btn btn--primary btn--block" data-dewan="usul"' + (uk.sebab ? ' disabled' : '') + '>⚠️ Kemukakan usul</button></section>';
      }
      if (!r.undi && r.bolehBentang && r.kerajaan && !r.tp) { h += kadBentang(r.bentang, L); }   // v14.62: MP biasa tidak lagi melihat nota "hanya Menteri" 
      if (r.sejarah.length) {
        h += '<section class="card"><h2 class="card__title" style="margin:0 0 4px">📜 Rekod Dewan</h2><ul class="dw-sej">' + r.sejarah.slice().reverse().map(function (x) {
          return '<li>' + esc(BULAN[(x.bulan || 1) - 1] + ' ' + x.tahun) + ': ' + esc(x.tajuk || 'Usul Undi Tidak Percaya') + ' — <span class="' + (x.lulus ? 'dw-lulus' : 'dw-gagal') + '">' + (x.jenis === 'tp' ? (x.lulus ? 'selamat' : 'tumbang') : (x.lulus ? 'lulus' : 'gagal')) + '</span> (' + x.sokong + ')</li>';
        }).join('') + '</ul></section>';
      }
      if (D === D0 && W.MyPolitikDewanRakyatUI) { return W.MyPolitikDewanRakyatUI.bungkus(p, sw, h.slice(sw.length), desak); }
      h = sw + desak + h.slice(sw.length);   // v14.35: sub-tab Sidang / Jawatankuasa / Speaker
      return h;
    } catch (e) { return ''; }
  }
  function kadBentang(b, L) {
    var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">📑 Bentang ' + esc(L.usul) + ' &amp; Bajet</h2>';
    h += '<ul class="dw-list">';
    if (b.bajet) { h += btn('bentang', 'bajet', '💰 ' + b.bajet.tajuk, 'Dibentang sekali setahun (bulan ' + D.CONFIG.BULAN_BAJET + '). Gagal = Tadbir Urus ' + D.CONFIG.GAGAL_BAJET.rating + '%, kestabilan ' + D.CONFIG.GAGAL_BAJET.kestabilan + '%.', true, 'btn--gold'); }
    b.ruu.forEach(function (x) { h += btn('bentang', x.id, x.tajuk, x.kategoriNama + ' · ' + x.huraian, true); });
    h += '</ul>';
    if (!b.ruu.length) { h += '<p class="note">' + esc(b.sebabRUU) + '</p>'; }
    return h + '</section>';
  }
  function kadUndi(s) {
    var u = s.undi, h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🗳️ Undian: ' + esc(u.tajuk) + '</h2>';
    var jm = u.sokong + u.atas + u.bantah || 1;                                 // v14.62: satu bar ringkas menggantikan kotak + carta kedua
    h += '<div class="dw-ubar" role="img" aria-label="Sokong ' + u.sokong + ', atas pagar ' + u.atas + ', bantah ' + u.bantah + '"><i style="width:' + (u.sokong / jm * 100) + '%;background:' + WARNA_U.SOKONG + '"></i><i style="width:' + (u.atas / jm * 100) + '%;background:' + WARNA_U.ATAS + '"></i><i style="width:' + (u.bantah / jm * 100) + '%;background:' + WARNA_U.BANTAH + '"></i><b style="left:' + (s.ambang / jm * 100) + '%"></b></div>' +
      '<p class="note" style="margin:4px 0 0"><span>Sokong</span> <b>' + u.sokong + '</b> · <span>Atas pagar</span> <b>' + u.atas + '</b> · <span>Bantah</span> <b>' + u.bantah + '</b></p>';
    h += '<p class="note">Perlu <b>' + s.ambang + '</b> sokong · anggaran peluang lulus: <b>' + esc(s.kebarangkalian) + '</b> · lobi berbaki: ' + s.baki + '</p><ul class="dw-list">';
    s.tindakan.forEach(function (t) { h += btn('lobi', t.id, t.nama, t.huraian, t.boleh ? true : t.sebab); });
    h += '</ul><button type="button" class="btn btn--primary btn--block" data-dewan="undi">🗳️ Mula Undian Sekarang</button> <button type="button" class="btn btn--ghost btn--block" data-dewan="tarik">Tarik Balik Usul</button></section>';
    return h;
  }
  function kadTP(s, L) {
    var t = s.tp, h = '<section class="card dw-tp"><h2 class="card__title" style="margin:0 0 4px">⚠️ Undi Tidak Percaya (' + esc(L.ketua) + ') · Hari ' + Math.min(t.hari, s.hariMaks) + '/' + s.hariMaks + '</h2>';
    h += '<div class="dw-undi"><div>Setia<b>' + t.setia + '</b></div><div>Goyah<b>' + t.goyah + '</b></div><div>Pembangkang<b>' + t.tentang + '</b></div></div>';
    h += hemiUndi([{ warna: WARNA_U.SOKONG, nama: 'Setia', n: t.setia }, { warna: WARNA_U.ATAS, nama: 'Goyah', n: t.goyah }, { warna: WARNA_U.BANTAH, nama: 'Pembangkang', n: t.tentang }], s.ambang);   // v13.26
    h += '<p class="note">Perlu <b>' + s.ambang + '</b> undi untuk kekal. Setiap wakil rakyat goyah boleh dipujuk; sebahagian kecil akan menyokong anda pada hari undian. Hubungan gabungan: ' + s.hubungan + '%.</p><ul class="dw-list">';
    s.tindakan.forEach(function (a) { h += btn('tp', a.id, a.nama, a.huraian, a.boleh ? true : a.sebab, a.id === 'bubar' ? 'btn--ghost' : 'btn--primary'); });
    h += '</ul>' + (t.log.length ? '<ul class="dw-sej">' + t.log.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') + '</section>';
    return h;
  }

  /* ---------- Tindakan ---------- */
  function tanya(tajuk, isi, ya) { return modal({ tajuk: tajuk, isi: isi, butang: [{ label: 'Batal', nilai: false }, { label: ya, nilai: true, kelas: 'btn--primary' }] }); }
  async function bentang(id) {
    var r = D.mulaBentang(id);
    if (!r.ok) { toast(r.ralat, 'ralat'); return; }
    toast(r.mesej); segarkan(); if (W.NusaBabak3D && D.gayaBentang) { await W.NusaBabak3D.main('bentang', '<p><b>' + esc(r.undi.tajuk) + '</b></p>', [r.undi.jenis === 'bajet' ? 'BAJET NEGARA' : 'RANG UNDANG-UNDANG']); segarkan(); }   // v17.36
  }
  function lobi(id) { var r = D.lobi(id); toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); segarkan(); }
  async function mulaUndi() {
    var ok = await tanya('Mula undian?', '<p>Undian akan dikira sekarang. Pastikan lobi sudah mencukupi.</p>', 'Undi');
    if (!ok) { return; }
    if (lihat) { lihat = null; panel(S.loadPlayer()); }
    var d3 = data3D, tj = ((D.ringkasan(S.loadPlayer()).undi || {}).undi || {}).tajuk, r = D.undi();
    if (!r.ok) { toast(r.ralat, 'ralat'); return; }
    var amb = D.ringkasan(S.loadPlayer()).ambang;
    var main3 = tiga() ? await tiga().undian({ tajuk: tj, sokong: r.sokong, bantah: r.bantah, ambang: amb }, d3) : false;   // v16.00: keputusan sudah dikira; 3D hanya memainkannya semula
    await modal({ tajuk: r.lulus ? '✅ Lulus' : '❌ Gagal', isi: hemiUndi([{ warna: WARNA_U.SOKONG, nama: 'Sokong', n: r.sokong }, { warna: WARNA_U.BANTAH, nama: 'Bantah', n: r.bantah }], amb, { anim: !main3 }) +   // v13.26
      '<div class="dw-undi"><div>Sokong<b>' + r.sokong + '</b></div><div>Bantah<b>' + r.bantah + '</b></div><div>Perlu<b>' + amb + '</b></div></div><p>' + esc(r.mesej) + '</p>' });
    segarkan();
  }
  async function tarik() {
    var ok = await tanya('Tarik balik usul?', '<p>Usul ditarik tanpa undian. Satu cubaan sesi ini dikira digunakan.</p>', 'Tarik balik');
    if (!ok) { return; }
    var r = D.tarikBalik(); toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); segarkan();
  }
  async function usul() {
    if (!(await tanya('Kemukakan usul tidak percaya?', '<p>Usul hanya boleh dikemukakan sekali setahun.</p>', 'Kemukakan'))) { return; } var r = N.kemukaUsul(); if (!r.ok) { toast(r.ralat, 'ralat'); return; }
    if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } await modal({ tajuk: r.lulus ? '🚨 Kerajaan negeri tumbang' : '❌ Usul gagal', isi: '<p>' + esc(r.mesej) + '</p>' }); if (r.lulus && W.NusaPRU_UI && W.NusaPRU_UI.selepasBulan) { await W.NusaPRU_UI.selepasBulan(r.peristiwa); } segarkan();
  }
  async function tindakTP(id) {
    if (id === 'bubar') { var ok = await tanya(D === N ? 'Bubar DUN?' : 'Bubar Parlimen?', D === N ? '<p>Anda menasihatkan pembubaran DUN. PRN diadakan di negeri ini sahaja.</p>' : '<p>Anda menasihatkan pembubaran Parlimen. Pilihan Raya Mengejut akan diisytiharkan.</p>', 'Bubar'); if (!ok) { return; } }
    var r = D.tindakTP(id);
    if (!r.ok) { toast(r.ralat, 'ralat'); return; }
    if (r.tamat) {
      await modal({ tajuk: r.selamat === false || r.snap ? '🚨 Kerajaan Tumbang' : '✅ Kerajaan Selamat', isi: '<p>' + esc(r.mesej) + '</p>' });
      if (W.NusaPRU_UI && W.NusaPRU_UI.selepasBulan && r.peristiwa) { await W.NusaPRU_UI.selepasBulan(r.peristiwa); }
    } else { toast(r.mesej); }
    segarkan();
  }
  async function soalan() {
    utamakan(S.loadPlayer(), 'soalanSemasa'); pilih(S.loadPlayer());
    var s = D.soalanSemasa(S.loadPlayer());
    if (!s) { return; }
    function ringkas(j) {
      if (j.rawak) { return 'Berjaya ' + Math.round(j.rawak.p * 100) + '%: Stress ' + tanda(j.rawak.jaya.stress) + ', Tadbir Urus ' + tanda(j.rawak.jaya.rating) + '% · Gagal: Stress ' + tanda(j.rawak.gagal.stress) + ', Tadbir Urus ' + tanda(j.rawak.gagal.rating) + '%'; }
      var x = j.kesan, t = []; if (x.stress) { t.push('Stress ' + tanda(x.stress)); } if (x.ip) { t.push('IP ' + tanda(x.ip)); } if (x.rating) { t.push('Tadbir Urus ' + tanda(x.rating) + '%'); } if (x.rep) { t.push('Reputasi ' + tanda(x.rep)); } if (x.kestabilan) { t.push('Kestabilan ' + tanda(x.kestabilan) + '%'); }
      return t.join(' · ');
    }
    var id = await modal({
      tajuk: '🎤 Waktu Pertanyaan Menteri',
      isi: '<p><b>' + esc(s.yb) + '</b>: ' + esc(s.soal) + '</p><ul class="acara__pil">' + s.jawapan.map(function (j) { return '<li><button type="button" class="acara__opsi" data-pilih="' + esc(j.id) + '"><b>' + j.ikon + ' ' + esc(j.nama) + '</b><small>' + esc(j.teks) + '<br>' + esc(ringkas(j)) + '</small></button></li>'; }).join('') + '</ul>',
      butang: []
    });
    if (!id) { toast('Soalan masih menunggu jawapan anda.'); return; }
    var r = D.jawabSoalan(id);
    toast(r.ok ? r.mesej : r.ralat, r.ok && r.rating >= 0 ? 'ok' : 'ralat'); segarkan();
  }

  /* ---------- Selepas bulan berganti ---------- */
  async function selepasBulan(peristiwa) {
    var s = peristiwa || []; utamakan(S.loadPlayer(), s.some(function (e) { return e.jenis === 'dewan_tp'; }) ? 'tpSemasa' : 'soalanSemasa'); pilih(S.loadPlayer());
    if (s.some(function (e) { return e.jenis === 'dewan_tp'; })) { await modal({ tajuk: '⚠️ Usul Undi Tidak Percaya', isi: '<p>' + esc(((s.filter(function (e) { return e.jenis === 'dewan_tp'; })[0] || {}).mesej) || 'Pembangkang mengemukakan usul undi tidak percaya.') + ' Buka tab <b>' + (N && N.aktif(S.loadPlayer()) ? 'DUN' : 'Dewan Rakyat') + '</b>.</p>' }); if (U() && U().gotoTab) { U().gotoTab('dewan'); } return true; }
    if (s.some(function (e) { return e.jenis === 'dewan_soalan'; })) { await soalan(); return true; }
    return false;
  }

  W.document.addEventListener('click', function (ev) {
    var c = ev.target.closest ? ev.target.closest('circle[data-hemi-anda]') : null;              // v13.25: ketik kerusi sendiri
    if (c) { var tt = c.querySelector('title'); toast('⭐ ' + (tt ? tt.textContent : ''), 'ok'); return; }
    var t = ev.target.closest ? ev.target.closest('[data-dewan]') : null;
    if (!t || t.disabled) { return; }
    if (t.getAttribute('data-dewan') === 'hemi-sejarah') { lihat = t.getAttribute('data-id') || null; segarkan(); return; }
    if (t.getAttribute('data-dewan') === 'hemi-langkau') { var hm = t.closest('.dw-hemi'); if (hm) { hm.classList.add('dw-hemi--siap'); } t.remove(); return; }
    var a = t.getAttribute('data-dewan'), id = t.getAttribute('data-id'); pilih(S.loadPlayer());
    if (a === 'hujah') { var rh = N.berhujah(id); if (rh.ok && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } toast(rh.ok ? rh.mesej : rh.ralat, rh.ok ? 'ok' : 'ralat'); segarkan(); return; }
    if (a === 'bentang') { bentang(id); } else if (a === 'lobi') { lobi(id); } else if (a === 'undi') { mulaUndi(); } else if (a === 'tarik') { tarik(); } else if (a === 'usul') { usul(); }
    else if (a === 'tukar') { pilihan = id === 'DUN' ? 'DUN' : 'RAKYAT'; segarkan(); } else if (a === 'tp') { tindakTP(id); } else if (a === 'soalan') { soalan(); }
  });

  /** v16.24: carta Dewan Negara (70 kerusi): d = { jumlah, kerajaan, ambang, dalam (pemain dalam blok kerajaan), kunci }. */
  function cartaSenat(d) {
    var lain = d.jumlah - d.kerajaan, b = [{ warna: '#1F4E9E', nama: 'Kerajaan', n: d.kerajaan }, { warna: '#9AA0AB', nama: 'Lain-lain', n: lain }].filter(function (x) { return x.n > 0; });
    var i = d.dalam && d.kerajaan > 0 || !lain ? hash(d.kunci) % Math.max(1, d.kerajaan) : d.kerajaan + hash(d.kunci) % lain;
    return '<div class="dw-hemi" role="img" aria-label="Dewan Negara">' + togol3D() + carta(b, d.jumlah, d.ambang, { sasar: i, namaAnda: 'Kerusi anda' }, { kj: d.kerajaan, lepas: true, ringkas: true, ketua: 'Yang di-Pertua', anda: { i: i, nama: 'Dewan Negara', kj: i < d.kerajaan } }) +
      '<p class="dw-hemi-sub"><b>Kerajaan ' + d.kerajaan + ' · Lain-lain ' + lain + '</b></p>' + legenda(b, false) + '<p class="note dw-hemi-sub"><span>Majoriti ' + d.ambang + '.</span> <span>⭐ Titik bertepi kuning ialah kerusi anda.</span></p></div>';
  }
  /** v16.24: dewan yang tersedia selain Senat: [{ id, mendesak }]; panel tanpa butang tukar sendiri. */
  function senaraiDewan(p) { return [['RAKYAT', D0], ['DUN', N]].filter(function (x) { return x[1] && x[1].aktif(p); }).map(function (x) { var m = false; try { m = !!(x[1].tpSemasa(p) || x[1].soalanSemasa(p)); } catch (e) { m = false; } return { id: x[0], mendesak: m }; }); }
  function panelTerus(p, id) { pilihan = id === 'DUN' ? 'DUN' : 'RAKYAT'; tanpaTukar = true; try { return panel(p); } finally { tanpaTukar = false; } }
  function guna(p) { return pilih(p); }
  W.NusaDewan_UI = { tempatDuduk: tempatDuduk, tahapKerusi: tahapKerusi, cartaSenat: cartaSenat, senaraiDewan: senaraiDewan, panelTerus: panelTerus, warna: warnaH, blokNasional: blokNasional, guna: guna, panel: panel, selepasBulan: selepasBulan, soalan: soalan };
})(window);
/* js/undi-3d.js */
;/* ==========================================================================
   Nusa Politik — js/undi-3d.js   (v16.02)
   Malam Pengiraan Undi 3D (pilihan): peta 222 kerusi Parlimen selepas hari mengundi PRU, sebelum modal keputusan biasa.
   Paparan sahaja: keputusan sudah dikira oleh js/pru.js. Undi dan majoriti kerusi pemain serta jumlah kerusi setiap blok
   ikut permainan (sama dengan carta Dewan); pemenang kawasan LAIN ialah anggaran yang dipadankan dengan jumlah itu
   (permainan tidak menyimpan pemenang setiap kawasan). Tidak untuk PRN Sabah / Sarawak.
   Enjin: js/dewan-3d-enjin.js (sumber tools/dewan3d/undi.mjs), dimuat hanya apabila ditonton.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, KUNCI = 'nusa-undi-3d', S = W.MyPolitikSave;
  var geo = null, en = null, el = null, uji = false;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return Math.round(n).toLocaleString('en'); }
  function toast(m, j) { if (U().toast) { U().toast(m, j); } }
  function sama(a, b) { return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase(); }
  function pilihan() { try { return W.localStorage.getItem(KUNCI); } catch (e) { return null; } }
  function simpan(v) { try { if (v == null) { W.localStorage.removeItem(KUNCI); } else { W.localStorage.setItem(KUNCI, v); } } catch (e) { /* abai */ } }
  var gl = null;
  function adaGL() { if (gl === null) { try { var c = D.createElement('canvas'), x = c.getContext('webgl2'); gl = !!x; var l = x && x.getExtension('WEBGL_lose_context'); if (l) { l.loseContext(); } } catch (e) { gl = false; } } return gl; }
  function benih(t) { var s = 2166136261; t = String(t); for (var i = 0; i < t.length; i++) { s ^= t.charCodeAt(i); s = Math.imul(s, 16777619); } return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }

  /* ---------- keputusan permainan ---------- */
  function aktif(p) { var P = W.MyPolitikPRU, a = P && p ? P.getPRU(p).aktif : null; return a && a.fasa === 'keputusan' && a.keputusan ? a : null; }
  /** Boleh ditonton? (PRU Parlimen dengan anggaran kerusi nasional; bukan PRN) */
  function layak(p) {
    var a = aktif(p), P = W.MyPolitikPRU; if (!a || !adaGL() || !W.NusaDewan_UI || !W.NusaDewan_UI.blokNasional || !W.MyPolitikWakil) { return false; }
    if (P.musim && P.musim(p) === 'PRN') { return false; }
    var b = W.NusaDewan_UI.blokNasional(p); return !!(b && b.jumlah === 222 && b.blok.reduce(function (x, y) { return x + y.n; }, 0) === 222);
  }
  /** Kerusi pemain untuk perlumbaan undi: kerusi Parlimen diutamakan (kempen serentak), jika tidak DUN. */
  function kerusiSaya(p, a) {
    var k = a.keputusan, c = [{ jenis: a.candidateType, k: k, nama: a.kerusi ? a.kerusi.nama : '', negeri: a.kerusi && a.kerusi.negeri }];
    if (k.kedua) { c.push({ jenis: k.kedua.jenis, k: k.kedua, nama: k.kedua.kerusi, negeri: null }); }
    return c.filter(function (x) { return x.jenis === 'PARLIMEN'; })[0] || c[0];
  }
  function cariKawasan(d, s, p) {                                                       // indeks kawasan Parlimen kerusi pemain
    var id = null;
    if (s.jenis === 'PARLIMEN') { Object.keys(d.parlimen).some(function (x) { if (sama(d.parlimen[x].nama, s.nama)) { id = x; return true; } return false; }); }
    else {
      var ng = s.negeri || p.negeri, cal = Object.keys(d.dun).map(function (x) { return d.dun[x]; }).filter(function (x) { return sama(x.nama, s.nama); });
      var tepat = cal.filter(function (x) { return d.negeri[x.negeri] && sama(d.negeri[x.negeri].nama, ng); })[0] || cal[0]; id = tepat ? tepat.parlimen : null;
      if (!id) { Object.keys(d.parlimen).some(function (x) { if (sama(d.parlimen[x].nama, p.bahagian)) { id = x; return true; } return false; }); }
    }
    return id;
  }
  /** Pemenang anggaran 222 kawasan: js/wakil.js (v16.09, sumber sama dengan senarai Ahli Parlimen). */
  function padan(fitur, d, B, p, tetap) { return W.MyPolitikWakil.padan(fitur.map(function (f) { return f.id; }), d, B, p, tetap); }

  /* ---------- paparan ---------- */
  function sk(t) { return '<span data-i18n-skip data-jenama-skip>' + esc(t) + '</span>'; }
  function tutup() { if (en) { en.mati(); en = null; } if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka'); }
  function muatGeo() {
    if (geo) { return Promise.resolve(geo); }
    var J = function (u) { return W.fetch(u).then(function (r) { if (!r.ok) { throw new Error(u); } return r.json(); }); };
    return Promise.all([J('data/parlimen.json'), J('data/demografi.json')]).then(function (x) { geo = { fitur: x[0].fitur, d: x[1] }; return geo; });
  }
  function rangka(B) {
    el = D.createElement('div'); el.className = 'u3'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Malam Pengiraan Undi');
    el.innerHTML = '<header><h2>Malam Pengiraan Undi</h2><button type="button" data-u3="tutup" aria-label="Tutup">✕</button></header>' +
      '<div class="u3-pentas"><canvas role="img"></canvas><span class="u3-anda" hidden>ANDA</span><div class="u3-lihat"><button type="button" data-u3v="semua">Malaysia</button><button type="button" data-u3v="sem">Semenanjung</button><button type="button" data-u3v="bor">Borneo</button><button type="button" data-u3v="anda">Kerusi anda</button></div>' +
      '<div class="u3-info" role="status" hidden></div><div class="u3-duel" hidden><div class="u3-dh" role="status"></div><div class="u3-dn"><span><span>Anda</span> <b data-i18n-skip>0</b></span><span><b data-i18n-skip>0</b> <span class="u3-dl" data-i18n-skip data-jenama-skip></span></span></div><div class="u3-dbar"><i></i></div><div class="u3-dp"></div></div></div>' +
      '<footer><div><div class="u3-isy"><b data-i18n-skip>0 / 222</b> <span>kerusi diumumkan</span></div><div class="u3-bar">' + B.blok.map(function (b) { return '<div class="u3-r"><span>' + esc(b.nama) + '</span><div><i style="background:' + esc(b.w3) + '"></i></div><b data-i18n-skip>0</b></div>'; }).join('') + '</div><p>Garis kuning: 112 kerusi, majoriti mudah. Pemenang kawasan lain ialah anggaran.</p></div>' +
      '<div><div class="u3-tik"><span>Kotak undi pertama sedang dikira…</span></div><div class="u3-b"><span class="u3-laju"><button type="button" data-u3l="1" aria-pressed="true">1×</button><button type="button" data-u3l="3" aria-pressed="false">3×</button></span><button type="button" class="u3-u" data-u3="langkau">Langkau ke keputusan</button></div></div></footer>';
    el.querySelector('canvas').setAttribute('aria-label', 'Peta 3D 222 kawasan Parlimen: seret untuk memusing, cubit untuk zum, ketik kawasan untuk keputusan.');
    D.body.appendChild(el); D.body.classList.add('u3-buka');
  }
  var TERANG = { '#1F3C8F': '#4C74F2', '#5B7FE0': '#9DB6FF', '#2D50B8': '#4C74F2', '#0F7B5F': '#17A074', '#0A7A3B': '#17A84F', '#0B2A5B': '#6C8FD6', '#7A4FD0': '#A27BF5' };   // versi terang untuk latar malam
  function tonton() {
    var p = S.loadPlayer(), a = aktif(p); if (!a || !layak(p) || el || !W.NusaDewan3D) { return Promise.resolve(false); }
    return Promise.all([W.NusaDewan3D.muat(), muatGeo()]).then(function (x) {
      return new Promise(function (selesai) {
        var E = x[0], F = geo.fitur, B = W.NusaDewan_UI.blokNasional(p), me = kerusiSaya(p, a), id = cariKawasan(geo.d, me, p), iA = F.map(function (f) { return f.id; }).indexOf(id), k = me.k, dun = me.jenis === 'DUN';
        B.blok.forEach(function (b) { b.w3 = TERANG[b.warna] || b.warna; });
        var own = 0; B.blok.forEach(function (b, n) { if (a.bebas ? b.kod === 'LAIN' : b.anda) { own = n; } });
        var lw = (k.pecah || []).filter(function (z) { return z.ke !== 'anda'; }).sort(function (u, v) { return v.nilai - u.nilai; })[0] || { nama: 'Lawan' }, bl = -1;
        var KPx = W.MyPolitikKerusiParti, gl0 = String(lw.nama).split(' ')[0].toUpperCase(), gL = /^(PH|PN|BN)$/.test(gl0) ? gl0 : KPx && KPx.gabunganParti ? KPx.gabunganParti(gl0) : null;   // parti lawan (cth. PAS) -> gabungannya (PN)
        B.blok.forEach(function (b, n) { if (n !== own && (b.nama === lw.nama || (gL && b.nama === gL))) { bl = n; } });
        if (bl < 0 && gL && gL === B.gab) { B.blok.forEach(function (b, n) { if (n !== own && b.kod === 'RAKAN') { bl = n; } }); }
        if (bl < 0) { B.blok.forEach(function (b, n) { if (n !== own && b.kod !== 'RAKAN' && b.kod !== 'LAIN' && (bl < 0 || b.n > B.blok[bl].n)) { bl = n; } }); }
        var P = padan(F, geo.d, B, p, iA >= 0 && !dun ? { i: iA, blok: k.menang ? own : bl } : null), kira = B.blok.map(function () { return 0; }), isy = 0, r = benih((p.id || '') + '|turut|' + p.tahun), siapSudah = false;
        var turut = F.map(function (f, i) { return i; }).filter(function (i) { return i !== iA; }).map(function (i) { return [i, r() + (/^(12|13|15)$/.test(F[i].negeri) ? 0.25 : 0)]; }).sort(function (u, v) { return u[1] - v[1]; }).map(function (u) { return u[0]; }); if (iA >= 0) { turut.splice(172, 0, iA); }
        rangka(B);
        var q = function (s) { return el.querySelector(s); }, br = el.querySelectorAll('.u3-r'), tik = q('.u3-tik'), info = q('.u3-info'), du = q('.u3-duel'), dn = du.querySelectorAll('.u3-dn b'), kerja = false, akhir = -1, buka = {};
        function habis(v) { if (!el) { return; } D.removeEventListener('keydown', kunci, true); tutup(); selesai(v); }
        function segar() { if (kerja) { return; } kerja = true; W.requestAnimationFrame(function () { kerja = false; if (!el || !en) { return; }
          kira.forEach(function (n, i) { br[i].querySelector('i').style.width = Math.min(100, n / 150 * 100) + '%'; br[i].querySelector('b').textContent = n; br[i].classList.toggle('is-maj', n >= 112); }); q('.u3-isy b').textContent = isy + ' / 222';
          if (akhir >= 0 && !siapSudah) { tik.innerHTML = '<i style="background:' + esc(B.blok[P.blok[akhir]].w3) + '"></i><span><b data-i18n-skip>' + esc(F[akhir].nama) + '</b> · ' + sk(geo.d.negeri[F[akhir].negeri].nama) + ': ' + '<span>' + esc(B.blok[P.blok[akhir]].nama) + '</span> <span>menang</span></span>'; } }); }
        function siap() {
          siapSudah = true; segar(); var gab = 0; kira.forEach(function (n, i) { if (i !== bl && (B.blok[i].kod === 'PARTI' || B.blok[i].kod === 'RAKAN' || B.blok[i].kod === 'BN')) { gab += n; } });
          var t = B.kerajaan ? '<b>Kerajaan ' + B.kj + ' · Pembangkang ' + (222 - B.kj) + '</b>. <span>Pihak anda membentuk kerajaan.</span>' : gab >= 112 ? '<b>Pihak anda memperoleh majoriti.</b>' : '<b>Pihak anda memperoleh ' + gab + ' kerusi.</b> <span>Majoriti mudah memerlukan 112.</span>';
          tik.innerHTML = '<span>' + t + ' <span>' + (k.menang ? 'Anda menang di' : 'Anda tewas di') + '</span> ' + sk(me.nama) + '.</span>';
          q('.u3-laju').hidden = true; var b = q('.u3-u'); b.textContent = 'Lihat keputusan penuh'; b.setAttribute('data-u3', 'siap'); b.focus();
        }
        /* perlumbaan undi kerusi pemain: ikut kiraan saluran permainan (kerusi utama) dan undi akhir sebenar */
        var jum = Number(k.jumlahUndi) || 0, akh = Number(k.tertinggiLain) || 0, titik = [[0, k.anda, akh]];
        (k.kiraan || []).filter(function (z) { return !z.awal; }).forEach(function (z) { titik.push([z.saluran / z.jumlah, z.anda, z.lawan]); });
        if (titik.length === 1) { var g0 = (r() - 0.5) * 9; titik.push([0.1, k.anda + g0, akh - g0 * 0.8], [0.5, k.anda - g0 * 0.45, akh + g0 * 0.4], [1, k.anda, akh]); } else { titik[0] = [0, titik[1][1], titik[1][2]]; }
        function pada(e) { for (var i = 1; i < titik.length; i++) { if (e <= titik[i][0]) { var u = titik[i - 1], v = titik[i], f = (e - u[0]) / Math.max(1e-6, v[0] - u[0]); return [u[1] + (v[1] - u[1]) * f, u[2] + (v[2] - u[2]) * f]; } } return [k.anda, akh]; }
        function undiPada(e) { if (e >= 1) { var A = Math.round(k.anda / 100 * jum); return [A, A + (k.menang ? -1 : 1) * k.majoriti]; } var y = pada(e); return [y[0] / 100 * jum * e, y[1] / 100 * jum * e]; }
        var wA = B.blok[own].w3, wL = bl >= 0 ? B.blok[bl].w3 : '#8b8b9c', semulaK = k.kiraSemula && k.kiraSemula.dipohon;
        var duel = iA < 0 || k.tanpaBertanding || !jum ? null : { ms: semulaK ? 8200 : 6500, warna: function (e) { var y = pada(e); return y[0] >= y[1] ? wA : wL; } };
        function kiraD(e) {
          var ek = semulaK ? Math.min(1, e / 0.8) : e, y = undiPada(semulaK && e < 1 ? Math.min(0.999, ek) : e), bz = Math.max(-1, Math.min(1, (y[0] - y[1]) / Math.max(1, jum * 0.12)));
          dn[0].textContent = fmt(Math.max(0, y[0])); dn[1].textContent = fmt(Math.max(0, y[1])); q('.u3-dbar i').style.width = 50 + bz * 45 + '%';
          var t = semulaK && ek >= 1 && e < 1 ? 'Majoriti tipis: kiraan semula sedang dijalankan…' : Math.round(ek * 100) + '% dikira', z = q('.u3-dp'); if (z.textContent !== t) { z.textContent = t; }
        }
        try {
          en = E.buatUndi({ kanvas: q('canvas'), bekas: q('.u3-pentas'), label: q('.u3-anda'), kawasan: F,
            pandang: function (v) { if (el) { Array.prototype.forEach.call(el.querySelectorAll('[data-u3v]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-u3v') === v)); }); } },
            ketik: function (i) { if (i < 0) { info.hidden = true; return; } info.hidden = false; var b = buka[i] ? B.blok[P.blok[i]] : null; info.innerHTML = '<i style="background:' + (b ? esc(b.w3) : '#4a4a5c') + '"></i><span><b data-i18n-skip>' + esc(F[i].id + ' ' + F[i].nama) + '</b> · ' + sk(geo.d.negeri[F[i].negeri].nama) + '<br>' + (b ? '<span>' + esc(b.nama) + '</span> <span>menang</span>' + (i === iA && !dun ? ' · <span>majoriti ' + fmt(k.majoriti) + '</span>' : ' <span>(anggaran)</span>') : '<span>Belum diumumkan</span>') + '</span>'; },
            perlahan: function () { if (!api.uji) { simpan('0'); toast('Paparan 3D terlalu perlahan pada peranti ini. Keputusan biasa dipaparkan.', 'ralat'); habis(false); } },
            hilang: function () { simpan('0'); toast('Paparan 3D terhenti. Keputusan biasa dipaparkan.', 'ralat'); habis(false); } });
        } catch (e) { simpan('0'); toast('Peranti ini tidak menyokong paparan 3D.', 'ralat'); habis(false); return; }
        if (iA < 0) { q('[data-u3v="anda"]').hidden = true; }
        function kunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); if (siapSudah) { habis(true); } else { en.langkau(); du.hidden = true; } } }
        D.addEventListener('keydown', kunci, true);
        el.addEventListener('click', function (ev) {
          var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) { return; } var v = b.getAttribute('data-u3v'), l = b.getAttribute('data-u3l'), t = b.getAttribute('data-u3');
          if (v) { en.ke(v); } else if (l) { en.laju(Number(l)); Array.prototype.forEach.call(el.querySelectorAll('[data-u3l]'), function (z) { z.setAttribute('aria-pressed', String(z === b)); }); }
          else if (t === 'langkau') { du.hidden = true; en.langkau(); } else if (t === 'tutup' || t === 'siap') { habis(true); }
        });
        en.mula({ warna: P.blok.map(function (n) { return B.blok[n].w3; }), tinggi: P.tinggi, turut: turut, anda: iA >= 0 ? iA : null, duel: duel,
          isytihar: function (i) { kira[P.blok[i]]++; isy++; akhir = i; buka[i] = true; segar(); },
          duelMula: function () { info.hidden = true; du.hidden = false; du.className = 'u3-duel'; q('.u3-dbar').style.background = wL; q('.u3-dbar i').style.background = wA; q('.u3-dl').textContent = lw.nama; q('.u3-dh').innerHTML = '<span>' + (dun ? 'Kerusi DUN anda sedang dikira' : 'Kerusi anda sedang dikira') + '</span>: <b data-i18n-skip>' + esc(me.nama) + '</b>'; },
          duelKira: kiraD,
          duelTamat: function () { du.classList.add(k.menang ? 'is-menang' : 'is-kalah'); q('.u3-dh').innerHTML = '<b><span>' + (k.menang ? 'Anda menang' : 'Anda tewas di') + '</span> ' + sk(me.nama) + '!</b> <span>' + (k.menang ? 'Majoriti ' + fmt(k.majoriti) + ' undi' : 'Kalah ' + fmt(k.majoriti) + ' undi') + '</span>'; W.setTimeout(function () { if (el) { du.hidden = true; } }, 2700); },
          siap: siap });
        api.semasa = { blok: B, padan: P, kira: kira, i: iA, saya: me, enjin: en }; q('.u3-u').focus();
      });
    }).catch(function () { tutup(); toast('Paparan 3D tidak dapat dimuat. Keputusan biasa dipaparkan.', 'ralat'); return false; });
  }
  /** Dipanggil selepas keputusan dikira, sebelum modal keputusan. Langkau sekali = PRU akan datang terus ke keputusan biasa. */
  async function tanya() {
    var p = S.loadPlayer(); if (pilihan() === '0' || !U().modal || !layak(p)) { return; }
    var j = await U().modal({ tajuk: '🌙 Malam Pengiraan Undi', isi: '<p>Pengundian telah tamat. Tonton 222 kerusi Parlimen diumumkan satu demi satu di atas peta 3D, termasuk kiraan langsung kerusi anda?</p><p class="note">Kira-kira 40 saat; boleh dipercepat atau dilangkau. Keputusan tidak berubah.</p>',
      butang: [{ label: '📺 Tonton (3D)', nilai: 'tonton', kelas: 'btn--gold' }, { label: 'Terus ke keputusan', nilai: 'terus' }] });
    if (j === 'tonton') { await tonton(); } else if (j === 'terus') { simpan('0'); }
  }
  async function semula() { simpan(null); return tonton(); }
  var st = D.createElement('style');
  st.textContent = 'body.u3-buka{overflow:hidden}.u3{position:fixed;inset:0;z-index:400;display:flex;flex-direction:column;background:#15151B;color:#fff}.u3 [hidden]{display:none!important}' +
    '.u3 header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 14px;padding-top:calc(8px + env(safe-area-inset-top));background:#1F1F27;border-bottom:3px solid #FFE45C}.u3 h2{margin:0;font-size:1.05rem;color:#fff;font-weight:800;text-transform:none}' +
    '.u3 button{font:inherit;font-weight:700;color:#fff;background:#1F1F27;border:2px solid #FFE45C;border-radius:11px;min-height:44px;padding:6px 14px;cursor:pointer}.u3 button[aria-pressed=true]{background:#FFE45C;color:#111}.u3 button:focus-visible{outline:3px solid #fff;outline-offset:2px}.u3 .u3-u{background:#C8102E;border-color:#fff;flex:1}' +
    '.u3-pentas{position:relative;flex:1;min-height:0;overflow:hidden}.u3-pentas canvas{display:block;width:100%;height:100%;touch-action:none}.u3-anda{position:absolute;left:0;top:0;background:#FFE45C;color:#111;font-weight:800;font-size:.76rem;padding:1px 8px;border-radius:6px;pointer-events:none}' +
    '.u3-lihat{position:absolute;left:12px;right:12px;top:10px;display:flex;flex-wrap:wrap;gap:6px}.u3 .u3-lihat button{font-size:.78rem;padding:4px 9px;min-height:40px}' +
    '.u3-info,.u3-duel{position:absolute;left:12px;right:12px;bottom:12px;max-width:460px;margin:0 auto;background:#1F1F27;border:2px solid #FFE45C;border-radius:12px;padding:10px 12px;font-size:.88rem;pointer-events:none}.u3-info{display:flex;gap:10px;align-items:center}.u3-info i,.u3-tik i{width:16px;height:16px;border-radius:50%;border:1.5px solid #fff;flex:none}' +
    '.u3-dn{display:flex;justify-content:space-between;align-items:baseline;margin:6px 0 4px}.u3-dn b{font-size:1.5rem;font-variant-numeric:tabular-nums}.u3-dbar{position:relative;height:16px;border:2px solid #fff;border-radius:8px;overflow:hidden}.u3-dbar i{display:block;height:100%;width:50%}.u3-dbar:after{content:"";position:absolute;left:50%;top:0;bottom:0;border-left:2px dashed #fff}.u3-dp{font-size:.8rem;color:#d3d3de;margin-top:4px}.u3-duel.is-menang{background:#0f5a3f}.u3-duel.is-kalah{background:#4a2028}' +
    '.u3 footer{background:#1F1F27;border-top:3px solid #FFE45C;padding:9px 14px;padding-bottom:calc(11px + env(safe-area-inset-bottom))}.u3 footer p{font-size:.74rem;color:#c9c9d6;margin:2px 0 6px}.u3-isy{font-size:.82rem;color:#d3d3de;margin-bottom:3px}' +
    '.u3-r{display:grid;grid-template-columns:128px 1fr 32px;gap:8px;align-items:center;font-size:.82rem;height:21px}.u3-r>div{position:relative;height:12px;background:#30303D;border-radius:4px}.u3-r>div:after{content:"";position:absolute;left:74.67%;top:-3px;bottom:-3px;border-left:2px dashed #FFE45C}.u3-r i{display:block;height:100%;width:0;max-width:100%;border-radius:4px}.u3-r>b{text-align:right;font-weight:800;font-variant-numeric:tabular-nums}.u3-r.is-maj>b{color:#FFE45C}.u3-r>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.u3-tik{display:flex;gap:9px;align-items:center;min-height:2.8em;font-size:.88rem;line-height:1.35}.u3-b,.u3-laju{display:flex;gap:8px}.u3-b{margin-top:6px}@media(min-width:800px){.u3 footer{display:grid;grid-template-columns:1fr 1fr;gap:0 32px;align-items:center}}';
  D.head.appendChild(st);
  var api = { padan: padan, cariKawasan: cariKawasan, muatGeo: muatGeo, layak: layak, tanya: tanya, tonton: tonton, semula: semula, uji: uji, semasa: null };
  W.NusaUndi3D = api;
})(window);
/* js/pejabat-3d.js */
;/* ==========================================================================
   Nusa Politik — js/pejabat-3d.js   (v16.03)
   "Pejabat Anda" 3D (pilihan, dibuka dari Profil › Ringkasan): bilik gerakan cawangan → Bahagian → wakil rakyat → Menteri → PM.
   Paparan sahaja; tiada kesan pada angka permainan. Isi bilik ikut simpanan: jawatan, Stress, pencapaian, keluarga, warna parti.
   Ketik barang = maklumat dan pintasan ke bahagian berkaitan. Enjin: js/dewan-3d-enjin.js (sumber tools/dewan3d/pejabat.mjs).
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave, KUNCI = 'nusa-pejabat';
  var en = null, el = null;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(m, j) { if (U().toast) { U().toast(m, j); } }
  function cuba(f, l) { try { var x = f(); return x === undefined || x === null ? l : x; } catch (e) { return l; } }
  function num(x, l) { return isFinite(Number(x)) ? Number(x) : l; }

  var BILIK = [
    { nama: 'Bilik gerakan Cawangan', ket: 'Meja lipat, kipas dan kerusi plastik pinjam.', ikon: '🪑' },
    { nama: 'Pejabat Bahagian', ket: 'Ada penghawa dingin, kabinet fail dan seorang kerani.', ikon: '🗄️' },
    { nama: 'Pejabat Wakil Rakyat', ket: 'Pusat khidmat rakyat: tetamu datang setiap hari.', ikon: '🏢' },
    { nama: 'Pejabat Menteri', ket: 'Tingkat 20, meja mesyuarat dan pegawai khas.', ikon: '🏙️' },
    { nama: 'Pejabat Perdana Menteri', ket: 'Bilik yang dahulu hanya anda lihat di televisyen.', ikon: '👑' }
  ];
  /* warna parti sahaja (tiada logo): u = utama, c = kedua */
  var WARNA = { UMNO: ['#C8102E', '#FFFFFF'], PAS: ['#0A7A3B', '#FFFFFF'], PKR: ['#3FB2EA', '#D7262E'], DAP: ['#D71920', '#FFFFFF'], AMANAH: ['#F27A1A', '#FFFFFF'], BERSATU: ['#D7262E', '#1B1B20'], MCA: ['#12306E', '#E8C234'], MIC: ['#1E7A43', '#E8C234'], PPP: ['#D7262E', '#2A1414'],
    PBB: ['#2F6E3E', '#E8C234'], SUPP: ['#D7262E', '#F2D234'], WARISAN: ['#5EC2E6', '#16306B'], GAGASAN: ['#5EC2E6', '#D7262E'], PBS: ['#3FA0DE', '#E2C28A'], UPKO: ['#12306E', '#C0272D'], LDP: ['#E8731C', '#FFFFFF'], PBRS: ['#1F3FB5', '#F2D234'], PEJUANG: ['#005A78', '#FFFFFF'], MUDA: ['#1B1B1B', '#FFCF00'], BERSAMA: ['#1D3A8F', '#F5C518'], PSM: ['#C8102E', '#FFFFFF'], BERJASA: ['#7A2A5E', '#FFFFFF'], PSENDIRI: ['#555B66', '#FFFFFF'] };

  /* ---------- baca simpanan ---------- */
  /** Tahap pejabat (0-4) dan jawatan untuk papan nama, ikut jawatan tertinggi SEKARANG. */
  function tahap(p) {
    var kb = cuba(function () { return W.MyPolitikKabinet.getKabinet(p); }, {}), rl = kb.hasGovernmentRole ? kb.roleLevel : 'NONE';
    if (rl === 'PERDANA_MENTERI') { return { t: 4, jawatan: 'Perdana Menteri' }; }
    if (rl && rl !== 'NONE') { return { t: 3, jawatan: rl === 'TIMBALAN_PM' ? 'Timbalan Perdana Menteri' : kb.portfolioName || 'Menteri' }; }
    var st = cuba(function () { return W.MyPolitikPRU.semuaStatus(p); }, []); if (st.length) { return { t: 2, jawatan: st.some(function (x) { return x.jenis === 'MP'; }) ? 'Ahli Parlimen' : 'ADUN' }; }
    if (cuba(function () { return W.MyPolitikSenat.aktif(p); }, false)) { return { t: 2, jawatan: 'Senator' }; }
    var jw = Array.isArray(p.jawatanList) ? p.jawatanList : [], pecat = cuba(function () { return W.MyPolitikPRU.dipecat(p); }, false), atas = jw.slice().sort(function (a, b) { return num(b.pangkat, 0) - num(a.pangkat, 0); })[0];
    if (pecat || !atas) { return { t: 0, jawatan: pecat ? 'Ahli Politik Bebas' : p.jawatan || 'Ahli Biasa' }; }
    return { t: num(atas.pangkat, 0) >= 8 ? 2 : atas.peringkat === 'cawangan' ? 0 : 1, jawatan: atas.jawatan || p.jawatan };
  }
  function stres(p) { return num(cuba(function () { return W.MyPolitikStres.ringkasan(p).stress; }, p.stress), 0); }
  function pencapaian() { return cuba(function () { return Object.keys(W.MyPolitikPencapaian.muat().dibuka).length; }, 0); }
  function keluarga(p) { return cuba(function () { return W.MyPolitikKeluarga.keadaan(p); }, null); }
  /** v16.57 (baris 197): gambar bendera parti sendiri untuk tekstur 3D. */
  function muatBendera(x) { var M = W.MyPolitikPartiSendiri, u = M && M.benderaPemain && x.m.bendera ? M.benderaPemain(x.p) : null; return new Promise(function (r) { if (!u) { r(); return; } var i = new W.Image(); i.onload = function () { x.m.bendera.img = i; r(); }; i.onerror = function () { r(); }; i.src = u; }); }
  function data(p) {
    var th = tahap(p), sv = stres(p), kl = keluarga(p), kes = p.kesetiaan || {}, w = WARNA[p.parti] || ['#C8102E', '#FFFFFF'], pecat = cuba(function () { return W.MyPolitikPRU.dipecat(p); }, false);
    var jan = /^p/i.test(String((p.demografik && p.demografik.jantina) || 'L')), av = p.avatar || (p.demografik && p.demografik.kategoriKod) || '', umur = num(cuba(function () { return W.MyPolitikHayat.umurSemasa(p); }, 40), 40);
    var tudung = jan && av !== 'wanita2' && !/^(DAP|MCA|MIC|PPP|SUPP|LDP|PSM|UPKO|PBRS|PBS)$/.test(p.parti || '');
    var ah = [], C = ['#C8102E', '#F2B705', '#2A4FC0', '#137A55', '#7B4FD0'];
    ah.push({ dewasa: true, warna: '#FFFFFF' }); if (kl && kl.pasangan) { ah.push({ dewasa: true, warna: C[0] }); } (kl ? kl.anak : []).slice(0, 3).forEach(function (a, i) { ah.push({ dewasa: num(a.umur, 0) >= 15, warna: C[(i + 1) % 5] }); });
    var kr = th.t === 4 ? cuba(function () { var k = W.MyPolitikDewan.kerusi(p); return k ? (k.kerajaanBN === false ? k.jumlah - k.BN : k.BN) : null; }, null) : null;
    return { p: p, th: th, stres: sv, kl: kl, pc: pencapaian(), kes: kes, kerusi: kr, pecat: pecat,
      m: { tahap: th.t, stres: sv >= 60 ? 2 : sv >= 35 ? 1 : 0, piala: pencapaian(), keluarga: ah, papan: { nilai: [num(kes.akarUmbi, 0), num(kes.ketuaCawangan, 0), num(kes.ajk, 0), num(kes.perwakilan, 0), num(p.reputasi, 0)] },
        saya: { baju: p.parti === 'PKR' || p.parti === 'UMNO' || pecat ? '#FFFFFF' : w[0], lencana: pecat ? '#9AA0AA' : p.parti === 'PKR' || p.parti === 'UMNO' ? w[0] : w[1], kulit: 0, tudung: tudung ? (p.parti === 'PKR' ? '#F8FAFC' : w[0]) : null, rambut: umur >= 60 ? '#D5D7DD' : '#1B1713', panjang: jan && !tudung },
        bendera: pecat ? null : { u: w[0], c: w[1] }, bunting: pecat ? ['#9AA0AA', '#5B606B'] : w } };
  }

  /* ---------- barang: maklumat & pintasan ---------- */
  function info(n, x) {
    var p = x.p, t = x.th.t, kl = x.kl, k = x.kes, pct = function (v) { return Math.round(num(v, 0)) + '%'; }, dw = D.getElementById('tab-dewan'), adaDewan = dw && !dw.hidden;
    var I = {
      'Tingkap': ['Pemandangan', ['Rumah kampung dan pokok kelapa.', 'Deretan rumah kedai di pekan.', 'Bandar di kawasan anda.', 'Bangunan tinggi dari tingkat 20.', 'Pusat pentadbiran di tepi tasik.'][t], 'Buka Peta', 'peta'],
      'Meja': ['Meja anda', x.m.stres === 2 ? 'Kertas berselerak dan kopi bertimbun. Rehat atau ambil percutian.' : x.m.stres === 1 ? 'Kerja mula bertimbun.' : 'Kemas dan teratur.', 'Buka Tindakan', 'tindakan', 'Stress ' + Math.round(x.stres) + ' / 100'],
      'Anda': [null, null, 'Buka Profil', 'profil:ringkasan'],
      'Papan': [x.kerusi != null ? 'Kerusi kerajaan' : 'Papan sokongan', null, adaDewan && t >= 2 ? 'Buka Dewan' : 'Buka Pemilihan', adaDewan && t >= 2 ? 'dewan' : 'pemilihan'],
      'Keluarga': ['Gambar keluarga', kl && kl.pasangan ? (kl.anak.length ? 'Anda, pasangan dan anak-anak.' : 'Anda dan pasangan.') : 'Masih bujang; bingkai ini menunggu.', 'Buka Keluarga', 'profil:keluarga'],
      'Piala': ['Rak pencapaian', x.pc ? 'Setiap piala ialah satu pencapaian yang dibuka.' : 'Masih kosong. Pencapaian pertama akan diletakkan di sini.', 'Buka Pencapaian', 'profil:pencapaian', x.pc + ' pencapaian'],
      'Kipas': ['Kipas berdiri', 'Satu-satunya penyejuk di sini.'], 'Penghawa dingin': ['Penghawa dingin', 'Akhirnya.'], 'Pokok': ['Pokok hiasan', 'Kerani anda menyiramnya setiap pagi.'], 'Meja kopi': ['Meja kopi', 'Teh tarik, kurang manis.'],
      'Lampu gantung': ['Lampu gantung', 'Selalu menyala sehingga lewat malam.'], 'Bunting': ['Bunting', 'Lebihan pilihan raya yang lepas.'], 'Bendera negara': ['Jalur Gemilang', 'Berdiri di sebelah meja anda.'],
      'Risalah': ['Kotak risalah', 'Risalah kempen yang belum diedarkan.', 'Buka Tindakan', 'tindakan'],
      'Kerusi plastik': ['Kerusi plastik', 'Dipinjam dari dewan orang ramai. Simpan satu sebagai kenangan.'],
      'Kerusi plastik lama': ['Kerusi plastik dari bilik gerakan pertama', 'Anda bawa ia ke setiap pejabat. Tiada siapa berani membuangnya.', 'Buka Kerjaya', 'profil:kerjaya'],
      'Kabinet fail': ['Kabinet fail', 'Rekod jawatan dan surat pelantikan anda.', 'Buka Jawatan', 'profil:jawatan'],
      'Kerusi tetamu': ['Kerusi tetamu', 'Untuk ahli, penduduk dan tetamu.', 'Buka Mesyuarat', 'mesyuarat'],
      'Bendera parti': ['Bendera parti', 'Bertukar warna jika anda menyertai parti lain.', 'Buka Parti', 'profil:parti'],
      'Sofa': ['Ruang tetamu', 'Tempat perbincangan tidak rasmi dan lobi.', 'Buka Pemilihan', 'pemilihan'],
      'Meja mesyuarat': ['Meja mesyuarat', t === 4 ? 'Jemaah Menteri bersidang di sini.' : 'Mesyuarat kementerian dan jabatan.', 'Buka Kerajaan', 'tindakan:kerajaan'],
      'Kakitangan': ['Kakitangan', x.m.stres === 2 ? '"Banyak aduan masuk pagi ini. Berehatlah sekejap."' : '"Jadual hari ini terkawal."', 'Buka Tindakan', 'tindakan']
    }, v = I[n]; if (!v) { return null; }
    var h = '';
    if (n === 'Anda') { h = '<b data-i18n-skip>' + esc(p.nama) + '</b><span>' + esc(x.th.jawatan) + '</span>'; }
    else if (n === 'Papan') { h = '<b>' + v[0] + (x.kerusi != null ? ': ' + x.kerusi : '') + '</b><span class="pj-kv"><span>Akar umbi</span> <b>' + pct(k.akarUmbi) + '</b> · <span>Ketua Cawangan</span> <b>' + pct(k.ketuaCawangan) + '</b> · <span>AJK</span> <b>' + pct(k.ajk) + '</b> · <span>Perwakilan</span> <b>' + pct(k.perwakilan) + '</b> · <span>Reputasi</span> <b>' + pct(p.reputasi) + '</b></span>'; }
    else { h = '<b>' + esc(v[0]) + '</b><span>' + (v[4] ? '<b>' + esc(v[4]) + '</b> · ' : '') + '<span>' + esc(v[1]) + '</span></span>'; }
    return { h: h, butang: v[2] || null, ke: v[3] || null };
  }
  function pergi(ke) { var a = ke.split(':'); tutup(); if (a[0] === 'profil') { U().gotoTab('profil'); if (U().subProfil) { U().subProfil(a[1]); } } else { if (a[1] && U().subTindakan) { U().subTindakan(a[1]); } U().gotoTab(a[0]); } W.scrollTo(0, 0); }

  /* ---------- pejabat terakhir dilihat (untuk babak pindah pejabat) ---------- */
  function kunci(p) { return KUNCI + '-' + (p.id || 'x'); }
  function dilihat(p) { try { var v = W.localStorage.getItem(kunci(p)); return v === null ? null : Number(v); } catch (e) { return null; } }
  function tanda(p, t) { try { W.localStorage.setItem(kunci(p), String(t)); } catch (e) { /* abai */ } }

  function tutup() { if (en) { en.mati(); en = null; } if (el) { D.removeEventListener('keydown', kekunci, true); el.remove(); el = null; } D.body.classList.remove('u3-buka'); }
  function kekunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); tutup(); } }
  function judul(x) { var b = BILIK[x.th.t]; el.querySelector('.pj-jaw').textContent = x.th.jawatan; el.querySelector('h3').textContent = b.nama; el.querySelector('.pj-ket').textContent = b.ket; el.querySelector('.pj-papan').textContent = x.kerusi != null ? 'Kerusi kerajaan: ' + x.kerusi : 'Sokongan semasa'; }
  /** Teks dalam 3D (papan nama, papan tulis) dibaca semula daripada DOM supaya ikut istilah parti dan bahasa. */
  function teks(x) { return new Promise(function (ya) { judul(x); W.setTimeout(function () { if (!el) { ya(false); return; } x.m.plat = el.querySelector('.pj-jaw').textContent; x.m.papan.tajuk = el.querySelector('.pj-papan').textContent; ya(true); }, 140); }); }
  function buka() {
    var p = S.loadPlayer(); if (!p || el || !W.NusaDewan3D) { return Promise.resolve(false); }
    var x = data(p), lama = dilihat(p), pindah = lama !== null && lama !== x.th.t && lama >= 0 && lama <= 4;
    el = D.createElement('div'); el.className = 'pj'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Pejabat Anda');
    el.innerHTML = '<header><h2>Pejabat Anda</h2><button type="button" class="btn btn--ghost btn--sm" data-pj="tutup" aria-label="Tutup">✕</button></header><div class="pj-pentas"><canvas role="img"></canvas><p class="pj-muat">Memuatkan paparan 3D…</p><div class="pj-info" role="status" hidden></div><div class="pj-pindah" hidden></div></div>' +
      '<footer><div class="pj-jaw"></div><h3></h3><p class="pj-ket"></p><p class="note">Seret untuk memusing. Ketik barang untuk maklumat.</p><span class="pj-papan" aria-hidden="true"></span></footer>';
    el.querySelector('canvas').setAttribute('aria-label', 'Pejabat 3D: seret untuk memusing, cubit untuk zum, ketik barang untuk maklumat.');
    D.body.appendChild(el); D.body.classList.add('u3-buka'); D.addEventListener('keydown', kekunci, true); el.querySelector('[data-pj="tutup"]').focus();
    var jamP = 0;
    el.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-pj]') : null; if (!b) { return; } var a = b.getAttribute('data-pj'); if (a === 'tutup') { W.clearTimeout(jamP); tutup(); } else if (a === 'ke') { pergi(b.getAttribute('data-v')); } else if (a === 'langkau') { masuk(true); } });
    var masukSudah = false;
    function masuk(terus) {
      if (masukSudah || !el || !en) { return; } masukSudah = true; W.clearTimeout(jamP); var b = el.querySelector('.pj-pindah'); tanda(p, x.th.t);
      teks(x).then(function (ok) { return muatBendera(x).then(function () { return ok; }); }).then(function (ok) { if (!ok || !en) { return; } en.pasang(x.m, terus); b.hidden = true; if (pindah) { toast((x.th.t > lama ? '🎉 Pejabat baharu: ' : '📦 Berpindah ke: ') + BILIK[x.th.t].nama, 'ok'); } });
    }
    return W.NusaDewan3D.muat().then(function (E) {
      if (!el) { return false; } var i = el.querySelector('.pj-info');
      en = E.buatPejabat({ kanvas: el.querySelector('canvas'), bekas: el.querySelector('.pj-pentas'),
        ketik: function (n) { var v = n && masukSudah ? info(n, x) : null; i.hidden = !v; if (v) { i.innerHTML = '<div>' + v.h + '</div>' + (v.ke ? '<button type="button" class="btn btn--primary btn--sm" data-pj="ke" data-v="' + esc(v.ke) + '">' + esc(v.butang) + '</button>' : ''); } },
        perlahan: function () { if (!api.uji) { toast('Paparan 3D terlalu perlahan pada peranti ini.', 'ralat'); tutup(); } }, hilang: function () { toast('Paparan 3D terhenti.', 'ralat'); tutup(); } });
      el.querySelector('.pj-muat').remove(); api.semasa = { x: x, enjin: en };
      if (!pindah) { masuk(false); return true; }
      /* pindah pejabat: papar bilik lama seketika, kemudian perabot baharu muncul */
      var y = { p: p, th: { t: lama, jawatan: x.th.jawatan }, kerusi: null, m: Object.assign({}, x.m, { tahap: lama, papan: { nilai: x.m.papan.nilai } }) };
      return teks(y).then(function (ok) { if (!ok || !en) { return false; } en.pasang(y.m, true); var b = el.querySelector('.pj-pindah'); b.innerHTML = '<span>' + (x.th.t > lama ? 'Kotak sudah dikemas. Anda berpindah ke pejabat baharu…' : 'Jawatan sudah berubah. Anda mengosongkan pejabat ini…') + '</span><button type="button" class="btn btn--sm btn--gold" data-pj="langkau">⏭️ Langkau</button>'; b.hidden = false; jamP = W.setTimeout(function () { masuk(false); }, 2600); return true; });
    }).catch(function () { tutup(); toast('Paparan 3D tidak dapat dimuat. Semak sambungan internet.', 'ralat'); return false; });
  }
  /** Kad kecil di Profil › Ringkasan. */
  function kad(p) {
    if (!p || p.tamat || !W.NusaDewan3D) { return ''; } var t = cuba(function () { return tahap(p).t; }, null); if (t === null) { return ''; }
    var l = dilihat(p), baru = l !== null && l !== t;
    return '<button type="button" class="pj-kad" data-pj-buka><span class="pj-kad__i" aria-hidden="true">' + BILIK[t].ikon + '</span><span><b>Pejabat Anda</b><small>' + BILIK[t].nama + '</small></span>' + (baru ? '<span class="badge badge--gold">Berpindah</span>' : '') + '<span class="pj-kad__b">Masuk (3D)</span></button>';
  }
  D.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-pj-buka]') : null; if (b) { buka(); } });
  var st = D.createElement('style');
  st.textContent = 'body.u3-buka{overflow:hidden}.pj{position:fixed;inset:0;z-index:190;display:flex;flex-direction:column;background:#FFE45C;color:var(--text,#111)}.pj [hidden]{display:none!important}.pj header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 14px;padding-top:calc(8px + env(safe-area-inset-top));background:var(--bg-elev-1,#fff);border-bottom:4px solid #111}.pj h2{margin:0;font-size:1.05rem;font-weight:800}' +
    '.pj-pentas{position:relative;flex:1;min-height:0;overflow:hidden}.pj-pentas canvas{display:block;width:100%;height:100%;touch-action:none}.pj-muat{position:absolute;inset:0;display:grid;place-items:center;margin:0;color:#111}' +
    '.pj-info,.pj-pindah{position:absolute;left:12px;right:12px;bottom:12px;max-width:480px;margin:0 auto;background:var(--bg-elev-1,#fff);border:3px solid #111;border-radius:12px;padding:10px 13px;font-size:.88rem;display:flex;gap:10px;align-items:center;justify-content:space-between}.pj-info>div{display:grid;gap:2px}.pj-info>div>b{font-size:.98rem}.pj-info button,.pj-pindah button{flex:none}' +
    '.pj footer{background:var(--bg-elev-1,#fff);border-top:4px solid #111;padding:11px 14px;padding-bottom:calc(13px + env(safe-area-inset-bottom))}.pj-jaw{font-size:.84rem;font-weight:700;color:var(--red,#8a1022)}.pj h3{margin:0;font-size:1.2rem;font-weight:800;line-height:1.2}.pj-ket{margin:2px 0 4px;font-size:.9rem}.pj footer .note{margin:0;font-size:.78rem}.pj-papan{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}' +
    '.pj-kad{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 12px;padding:11px 14px;text-align:left;font:inherit;color:var(--text,#111);background:var(--bg-elev-1,#fff);border:3px solid var(--border,#111);border-radius:14px;box-shadow:4px 4px 0 var(--border,#111);cursor:pointer;min-height:60px}.pj-kad:active{transform:translate(2px,2px);box-shadow:2px 2px 0 var(--border,#111)}.pj-kad:focus-visible{outline:3px solid #2a4fc0;outline-offset:2px}.pj-kad__i{font-size:1.7rem}.pj-kad b,.pj-kad small{display:block}.pj-kad small{font-size:.84rem}.pj-kad__b{margin-left:auto;font-weight:800;font-size:.84rem;white-space:nowrap}';
  D.head.appendChild(st);
  var api = { WARNA: WARNA, kad: kad, buka: buka, tutup: tutup, tahap: tahap, data: data, muatBendera: muatBendera, uji: false, semasa: null };
  W.NusaPejabat3D = api;
})(window);
/* js/ceramah-3d.js */
;/* ==========================================================================
   Nusa Politik — js/ceramah-3d.js   (v16.04)
   Ceramah Perdana 3D (pilihan) dalam kempen PRU: hadirin tiba, tiga pilihan ucapan (isu, sampukan, penutup), kemudian keputusan.
   Sambutan (0-100) hanya menentukan KEDUDUKAN dalam julat sedia ada Ceramah Perdana (js/pru.js TINDAKAN.ceramah.gain); kos, pengganda
   kawasan, jentera dan ulangan tidak berubah. Langkau = rawak seperti biasa. Tutup sebelum naik ke pentas = tiada kos; selepas itu ceramah
   dikira ikut sambutan semasa. Isu dan kesesuaian kawasan daripada PRU.JANJI. Enjin: tools/dewan3d/ceramah.mjs.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, KUNCI = 'nusa-ceramah-3d', S = W.MyPolitikSave, KAW = { RURAL: 0, MIXED: 1, URBAN: 2 }, TANPA_TUDUNG = /^(DAP|MCA|MIC|PPP|SUPP|LDP|PSM|UPKO|PBRS|PBS)$/;
  var el = null, en = null, jam = [], gl = null;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return Math.round(n).toLocaleString('en'); }
  function toast(m, j) { if (U().toast) { U().toast(m, j); } }
  function had(n) { return Math.max(0, Math.min(100, n)); }
  function mati() { try { return W.localStorage.getItem(KUNCI) === '0'; } catch (e) { return false; } }
  function simpan(v) { try { if (v) { W.localStorage.removeItem(KUNCI); } else { W.localStorage.setItem(KUNCI, '0'); } } catch (e) { /* abai */ } }
  function adaGL() { if (gl === null) { try { var x = D.createElement('canvas').getContext('webgl2'); gl = !!x; var l = x && x.getExtension('WEBGL_lose_context'); if (l) { l.loseContext(); } } catch (e) { gl = false; } } return gl; }
  function kempen() { var P = W.MyPolitikPRU, p = S.loadPlayer(), a = P && p ? P.getPRU(p).aktif : null; return a && a.fasa === 'kempen' ? a : null; }
  function guna() { return !mati() && !!W.NusaDewan3D && !el && !!kempen() && adaGL(); }
  function benih(t) { var s = 2166136261; t = String(t); for (var i = 0; i < t.length; i++) { s ^= t.charCodeAt(i); s = Math.imul(s, 16777619); } return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }

  /* ---------- isi ucapan (rekaan permainan) ---------- */
  var UCAP = { jalan_air: 'Jalan di sini kita turap semula. Paip mesti berair setiap hari!', kerja_belia: 'Anak muda kita mesti ada kerja, bukan sekadar sijil!', klinik_warga: 'Mak ayah kita tidak patut menunggu sampai petang di klinik!',
    harga_barang: 'Gaji belum habis bulan, harga sudah naik dua kali. Cukup!', perumahan: 'Anak muda mesti mampu beli rumah di kawasan sendiri!', pertanian: 'Petani beri kita makan. Harga hasil mereka mesti adil!' };
  function nilaiIsu(s) { return s >= 3 ? 30 : s >= 2 ? 20 : s >= 1.5 ? 14 : s >= 1 ? 6 : -8; }
  /* p = peluang berjaya bagi pilihan berisiko: nilai v jika berjaya, g jika gagal */
  var SAMPUK = [
    { siapa: 'Seorang lelaki di belakang menjerit.', kata: 'Semua calon janji benda yang sama!', nilai: [16, [0.5, 26, -16], -4] },
    { siapa: 'Sekumpulan penyokong lawan cuba mengganggu.', kata: 'Baliklah! Sini bukan tempat awak!', nilai: [8, [0.75, 24, -12], 2] },
    { siapa: 'Seorang mak cik di barisan depan mengangkat tangan.', kata: 'Bantuan saya sudah tiga bulan tidak masuk.', nilai: [22, [0.15, 10, -18], -10] },
    { siapa: 'Seseorang menjerit nama artis, ramai ketawa.', kata: 'Bila nak ada konsert?', nilai: [6, [0.7, 22, -8], 8] }
  ];
  var JAWAB = [{ ikon: '🤝', nama: 'Jawab dengan tenang', ucap: 'Terima kasih kerana berani bertanya. Saya jawab satu persatu.' }, { ikon: '😏', nama: 'Balas dengan gurauan (berisiko)', ucap: 'Suara sebaik ini patut naik ke pentas, bukan duduk di belakang!' }, { ikon: '🎤', nama: 'Teruskan ucapan', ucap: 'Baik, kita sambung…' }];
  var TUTUP = [{ ikon: '🗳️', nama: 'Ajak keluar mengundi', nilai: [14, 14, 14], ucap: 'Pagi mengundi nanti, bawa satu keluarga, satu kereta!' }, { ikon: '🔥', nama: 'Serang pihak lawan', nilai: [10, 4, -8], ucap: 'Mereka datang lima tahun sekali. Kita ada di sini setiap minggu!' }, { ikon: '🙏', nama: 'Ucap terima kasih', nilai: [6, 6, 6], ucap: 'Terima kasih kerana datang. Hati-hati memandu pulang.' }];
  function kocok(L, r) { return L.map(function (x) { return [r(), x]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; }); }
  /** Tiga pusingan bagi ceramah hari ini. Benih ikut hari kempen: memuat semula halaman tidak mengubah nasib. */
  function susun(p, a) {
    var kw = KAW[a.constituencyType] === undefined ? 1 : KAW[a.constituencyType], r = benih([p.id, p.tahun, p.bulan, a.hari, 'ceramah'].join('|')), J = kocok(W.MyPolitikPRU.JANJI, r), s = function (j) { return Number(j.sesuai[a.constituencyType]) || 0; };
    var kuat = J.filter(function (j) { return s(j) >= 3; })[0] || J[0], isu = [kuat].concat(J.filter(function (j) { return j !== kuat; }).slice(0, 2)), q = SAMPUK[Math.floor(r() * SAMPUK.length)], nasib = r();
    return { kw: kw, pus: [
      { tajuk: 'Isu utama malam ini', ket: ['Penduduk kampung sekitar sudah duduk. Apa yang mereka mahu dengar?', 'Penduduk taman dan kampung berhampiran sudah duduk. Apa yang mereka mahu dengar?', 'Penduduk flat dan taman perumahan sudah duduk. Apa yang mereka mahu dengar?'][kw],
        pil: kocok(isu, r).map(function (j) { return { ikon: j.ikon, nama: j.nama, v: nilaiIsu(s(j)), ucap: UCAP[j.id] || j.nama }; }) },
      { tajuk: 'Ada yang menyampuk', ket: q.siapa, kata: q.kata, pil: JAWAB.map(function (j, i) { var n = q.nilai[i]; return { ikon: j.ikon, nama: j.nama, v: typeof n === 'number' ? n : nasib < n[0] ? n[1] : n[2], ucap: j.ucap }; }) },
      { tajuk: 'Kata penutup', ket: 'Masa tinggal seminit. Bagaimana anda mahu tamatkan?', pil: TUTUP.map(function (t) { return { ikon: t.ikon, nama: t.nama, v: t.nilai[kw], ucap: t.ucap }; }) }] };
  }

  /* ---------- paparan ---------- */
  function tutup() { jam.forEach(W.clearTimeout); jam = []; if (en) { en.mati(); en = null; } if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka', 'd3-sidang'); }
  function rangka(p, a) {
    el = D.createElement('div'); el.className = 'c3'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Ceramah Perdana');
    el.innerHTML = '<header><h2>Ceramah Perdana</h2><button type="button" class="btn btn--ghost btn--sm" data-c3="tutup" aria-label="Tutup">✕</button></header><div class="c3-pentas"><canvas role="img" aria-label="Ceramah 3D: seret untuk memusing, cubit untuk zum."></canvas><p class="c3-muat">Memuatkan paparan 3D…</p>' +
      '<div class="c3-hud"><div><span>Hadirin</span><b class="c3-hd" data-i18n-skip>0</b></div><div class="c3-mk"><div><span>Sambutan</span><b class="c3-md" data-i18n-skip></b><b class="c3-mv" data-i18n-skip>40</b></div><div class="c3-mm" role="meter" aria-label="Sambutan" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40"><i></i></div></div></div>' +
      '<div class="c3-buih" role="status" hidden></div><div class="c3-sudut"><button type="button" class="btn btn--sm" data-c3k="0">Padang</button><button type="button" class="btn btn--sm" data-c3k="1">Pentas</button><button type="button" class="btn btn--sm" data-c3k="2">Dari pentas</button></div></div>' +
      '<footer><div class="c3-kotak"></div><span class="c3-teks" aria-hidden="true"><i>Ceramah Perdana</i><i>Bersama Rakyat</i></span></footer>';
    D.body.appendChild(el); D.body.classList.add('u3-buka', 'd3-sidang');
  }
  /** laksana(sambutan|null) menjalankan tindakan kempen sebenar. Pulangan: hasil tindakan, atau null jika dibatalkan sebelum naik ke pentas. */
  function main(laksana) {
    var p = S.loadPlayer(), a = kempen(); if (!p || !a || el) { return Promise.resolve(laksana(null)); }
    var X = susun(p, a), st = W.MyPolitikPRU.keadaanKempen(p).biasa.filter(function (t) { return t.id === 'ceramah'; })[0]; if (!st || !st.boleh) { return Promise.resolve(laksana(null)); }
    var kw = X.kw, isi = Math.max(0.5, Math.min(1, 0.5 + (Number(a.voterSupport) || 0) / 110)), maks = [1240, 1860, 2430][kw], sam = 40, mula = false, hasil = null, no = 0, kini = null;
    rangka(p, a); var q = function (s) { return el.querySelector(s); }; q('[data-c3="tutup"]').focus();
    return new Promise(function (selesai) {
      function nanti(f, ms) { var n = no; jam.push(W.setTimeout(function () { if (el && n === no) { f(); } }, ms)); }
      function habis(v) { D.removeEventListener('keydown', kunci, true); tutup(); selesai(v); }
      /** keluar pada bila-bila masa: belum naik = batal; sudah naik = dikira ikut sambutan semasa. */
      function keluar() { habis(hasil || (mula ? laksana(sam) : null)); }
      function gagal(m) { if (!el) { return; } var r = hasil || laksana(mula ? sam : null); habis(r); toast(m, 'ralat'); }
      function kunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); keluar(); } }
      function meter(d) { q('.c3-mm i').style.width = sam + '%'; q('.c3-mv').textContent = sam; q('.c3-mm').setAttribute('aria-valuenow', sam); var m = q('.c3-md'); m.textContent = d ? (d > 0 ? '+' : '−') + Math.abs(d) : ''; m.className = 'c3-md' + (d < 0 ? ' is-turun' : ''); }
      function buih(t, lawan) { var b = q('.c3-buih'); b.hidden = !t; b.className = 'c3-buih' + (lawan ? ' is-lawan' : ''); b.textContent = t || ''; }
      function kad(k, t, h) { q('.c3-kotak').innerHTML = '<div class="c3-kj">' + k + '</div><h3>' + t + '</h3>' + h; }
      function fokus() { var b = q('.c3-kotak .btn'); if (b) { b.focus({ preventScroll: true }); } }
      function ucapan(i) { return '<span>Ucapan</span> <span data-i18n-skip>' + (i + 1) + ' / 3</span>'; }
      function pembukaan() {
        en.suasana({ hadir: isi, kini: 0, sorak: 0.08, cakap: 0 }); en.kamera(0, true); meter(0);
        kad('<span>Hari ' + (a.hari + 1) + ' / 14</span> · <span>' + ['Luar Bandar', 'Campuran', 'Bandar'][kw] + '</span>', 'Hadirin sedang tiba', '<p class="c3-ket">Hadirin lebih ramai jika sokongan anda tinggi.</p><p class="c3-kos"><span>Dana −RM ' + fmt(st.dana) + '</span> · <span>Jentera −' + Math.abs(st.jentera) + '%</span> · <span>Stress +' + st.stress + '</span></p><div class="c3-b"><button type="button" class="btn btn--primary" data-c3="naik">Naik ke pentas</button><button type="button" class="btn btn--ghost" data-c3="langkau">⏭️ Langkau</button></div>'); fokus();
      }
      function pusingan(i) {
        no++; mula = true; kini = i; var r = X.pus[i]; en.suasana({ hadir: isi, kini: Math.max(en.keadaan().hadir, isi - 0.2), sorak: r.kata ? 0 : 0.08, cakap: 0 }); en.kamera(r.kata ? 2 : 1); buih(r.kata || '', !!r.kata); meter(0);
        kad(ucapan(i), r.tajuk, '<p class="c3-ket">' + r.ket + '</p><div class="c3-pil">' + r.pil.map(function (x, n) { return '<button type="button" class="btn" data-c3p="' + n + '"><i aria-hidden="true">' + x.ikon + '</i><span>' + esc(x.nama) + '</span></button>'; }).join('') + '</div>'); var t = q('.c3-kotak h3'); t.tabIndex = -1; t.focus({ preventScroll: true });
      }
      function pilih(n) {
        if (kini === null) { return; } no++; var i = kini, x = X.pus[i].pil[n], v = x.v, lama = sam; kini = null; sam = had(sam + v); en.kamera(1); en.suasana({ sorak: 0.1, cakap: 1 }); buih(x.ucap); kad(ucapan(i), esc(x.nama), '<p class="c3-ket">Anda sedang berucap…</p>');
        nanti(function () {
          if (v <= -6) { isi = Math.max(0.35, isi - 0.16); } buih(''); en.kamera(2); en.suasana({ cakap: 0.5, sorak: v >= 24 ? 1 : v >= 12 ? 0.6 : v >= 1 ? 0.28 : 0, hadir: isi }); meter(sam - lama);
          kad(ucapan(i), v >= 24 ? 'Seluruh padang bersorak!' : v >= 12 ? 'Hadirin bertepuk tangan.' : v >= 1 ? 'Sebahagian hadirin mengangguk.' : v > -6 ? 'Hadirin senyap.' : 'Ramai berpaling, ada yang mula balik.', '<p class="c3-ket"><span>Sambutan</span> <b data-i18n-skip>' + lama + ' → ' + sam + '</b></p><div class="c3-b"><button type="button" class="btn btn--primary" data-c3="' + (i < 2 ? 'r' + (i + 1) : 'tamat') + '">' + (i < 2 ? 'Teruskan' : 'Tamatkan ceramah') + '</button></div>'); fokus();
        }, api.uji ? 600 : 2300);
      }
      function tamat(langkau) {
        if (hasil) { return; } no++; kini = null; hasil = laksana(langkau ? null : sam); if (!hasil || !hasil.ok) { habis(hasil); return; }
        var A = S.loadPlayer(), k = W.MyPolitikPRU.getPRU(A).aktif, s = langkau ? 55 : sam; buih(''); if (langkau) { q('.c3-mk').hidden = true; } en.kamera(0); en.suasana({ hadir: isi, kini: isi, cakap: s >= 50 ? 1 : 0, sorak: s >= 75 ? 1 : s >= 50 ? 0.55 : 0.12, konfeti: s >= 75 }); meter(0);
        kad('Ceramah tamat', langkau ? 'Keputusan ceramah' : s >= 75 ? 'Malam yang gemilang!' : s >= 50 ? 'Sambutan baik' : 'Sambutan hambar', '<div class="c3-hs"><div><span>Sokongan</span><b data-i18n-skip>+' + hasil.gain + '%</b></div><div><span>Dana</span><b data-i18n-skip>−RM ' + fmt(st.dana) + '</b></div><div><span>Jentera</span><b data-i18n-skip>−' + Math.abs(st.jentera) + '%</b></div><div><span>Stress</span><b data-i18n-skip>+' + st.stress + '</b></div></div><p class="c3-ket"><span>Sokongan pengundi kini</span> <b data-i18n-skip>' + (k ? k.voterSupport : '') + '%</b></p><div class="c3-b"><button type="button" class="btn btn--primary" data-c3="siap">Kembali ke kempen</button></div>'); fokus();
      }
      D.addEventListener('keydown', kunci, true);
      el.addEventListener('click', function (ev) {
        var b = ev.target.closest ? ev.target.closest('[data-c3],[data-c3p],[data-c3k]') : null; if (!b) { return; } var c = b.getAttribute('data-c3'), n = b.getAttribute('data-c3p'), k = b.getAttribute('data-c3k');
        if (n !== null) { pilih(Number(n)); return; } if (k !== null) { if (en) { en.kamera(Number(k)); } return; }
        if (c === 'tutup' || c === 'siap') { keluar(); } else if (c === 'naik') { pusingan(0); } else if (c === 'langkau') { tamat(true); } else if (c === 'tamat') { tamat(false); } else if (c.charAt(0) === 'r') { pusingan(Number(c.charAt(1))); }
      });
      var bendera = null; W.NusaDewan3D.muat().then(function (E) {
        var bx = { p: S.loadPlayer(), m: { bendera: {} } }, PB = W.NusaPejabat3D; return (!a.bebas && PB && PB.muatBendera ? PB.muatBendera(bx) : Promise.resolve()).then(function () { bendera = bx.m.bendera.img || null; return new Promise(function (ya) { W.setTimeout(function () { ya(E); }, 140); }); });            // beri masa teks pentas diterjemah dalam DOM
      }).then(function (E) {
        if (!el) { return; } var T = el.querySelectorAll('.c3-teks i'), PJ = W.NusaPejabat3D, w = a.bebas ? ['#3A4A63', '#FFFFFF'] : PJ.WARNA[p.parti] || ['#C8102E', '#FFFFFF'], me = PJ.data(p).m.saya, melayu = !TANPA_TUDUNG.test(p.parti || ''), jan = /^p/i.test(String((p.demografik && p.demografik.jantina) || 'L'));
        en = E.buatCeramah({ kanvas: q('canvas'), bekas: q('.c3-pentas'), hadir: function (f) { if (el) { q('.c3-hd').textContent = fmt(Math.round(maks * f / 10) * 10); } },
          pandang: function (i) { if (el) { Array.prototype.forEach.call(el.querySelectorAll('[data-c3k]'), function (b) { b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-c3k')) === i)); }); } },
          perlahan: function () { if (!api.uji) { simpan(false); gagal('Paparan 3D terlalu perlahan pada peranti ini. Ceramah 3D dimatikan.'); } }, hilang: function () { gagal('Paparan 3D terhenti.'); } });
        en.pasang({ bendera: bendera, kaw: kw, warna: { u: w[0], c: w[1] }, tajuk: T[0].textContent, sub: T[1].textContent, tempat: a.kerusi ? a.kerusi.nama : p.negeri || '', tudung: melayu ? [0.42, 0.36, 0.26][kw] : 0.12, saya: Object.assign({}, me, { songkok: !jan && !a.bebas && /^(UMNO|PAS|BERSATU|AMANAH)$/.test(p.parti) }) });
        q('.c3-muat').remove(); api.semasa = { X: X, enjin: en, sam: function () { return sam; } }; pembukaan();
      }).catch(function () { gagal('Paparan 3D tidak dapat dimuat. Semak sambungan internet.'); });
    });
  }
  /** Togol kecil di bawah tindakan kempen. */
  function togol() { var h = !mati(); return adaGL() ? '<div class="c3-togol"><button type="button" class="btn btn--sm btn--ghost" data-c3-togol aria-pressed="' + h + '">' + (h ? '🎤 Ceramah 3D: hidup' : '🎤 Ceramah 3D: mati') + '</button></div>' : ''; }
  D.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-c3-togol]') : null; if (b) { simpan(mati()); if (U().render) { U().render(); } } });
  var st = D.createElement('style');
  st.textContent = 'body.u3-buka{overflow:hidden}.c3{position:fixed;inset:0;z-index:190;display:flex;flex-direction:column;background:#1b2050;color:var(--text,#111)}.c3 [hidden]{display:none!important}.c3 header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 14px;padding-top:calc(8px + env(safe-area-inset-top));background:var(--bg-elev-1,#fff);border-bottom:4px solid #111}.c3 h2{margin:0;font-size:1.05rem;font-weight:800}' +
    '.c3-pentas{position:relative;flex:1;min-height:0;overflow:hidden}.c3-pentas canvas{display:block;width:100%;height:100%;touch-action:none}.c3-muat{position:absolute;inset:0;display:grid;place-items:center;margin:0;color:#fff}' +
    '.c3-hud{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:8px;pointer-events:none;color:#111}.c3-hud>div{background:#fff;border:3px solid #111;border-radius:11px;padding:4px 10px;font-size:.76rem;font-weight:700;line-height:1.25}.c3-hd{display:block;font-size:1.05rem;font-variant-numeric:tabular-nums}.c3-mk{flex:1;max-width:340px}.c3-mk>div:first-child{display:flex;align-items:baseline;gap:6px}.c3-mv{font-size:1.05rem}.c3-md{margin-right:auto;color:#0c6b48;font-size:.95rem}.c3-md.is-turun{color:#b00020}.c3-mm{height:12px;border:2px solid #111;border-radius:7px;background:#e9e3cd;overflow:hidden;margin-top:3px}.c3-mm i{display:block;height:100%;width:40%;background:#137a55;transition:width .7s}' +
    '.c3-buih{position:absolute;left:50%;top:78px;transform:translateX(-50%);width:max-content;max-width:min(88%,420px);background:#fff;color:#111;border:3px solid #111;border-radius:18px;padding:9px 15px;font-weight:700;font-size:.95rem;line-height:1.35;text-align:center;pointer-events:none}.c3-buih::after{content:"";position:absolute;left:50%;bottom:-13px;width:18px;height:18px;margin-left:-9px;background:#fff;border:solid #111;border-width:0 3px 3px 0;transform:rotate(45deg)}.c3-buih.is-lawan{background:#111;color:#FFE45C;border-color:#FFE45C}.c3-buih.is-lawan::after{background:#111;border-color:#FFE45C}' +
    '.c3-sudut{position:absolute;right:10px;bottom:10px;display:flex;gap:6px}.c3-sudut .btn{background:#fff;color:#111;border:2px solid #111;box-shadow:none}.c3-sudut .btn[aria-pressed=true]{background:#111;color:#FFE45C}' +
    '.c3 footer{background:var(--bg-elev-1,#fff);border-top:4px solid #111;padding:11px 14px;padding-bottom:calc(13px + env(safe-area-inset-bottom))}.c3-kotak{min-height:236px;max-width:900px;margin:0 auto}.c3-kj{font-size:.82rem;font-weight:700;color:var(--red,#8a1022)}.c3 h3:focus{outline:none}.c3 h3{margin:0;font-size:1.2rem;font-weight:800;line-height:1.2}.c3-ket,.c3-kos{margin:3px 0 10px;font-size:.9rem;line-height:1.4}.c3-kos{font-weight:700}.c3-b{display:flex;flex-wrap:wrap;gap:9px}.c3-b .btn--primary{flex:1 1 200px}' +
    '.c3-pil{display:grid;gap:8px}.c3-pil .btn{display:flex;justify-content:flex-start;align-items:center;gap:10px;text-align:left;white-space:normal;min-height:46px}.c3-pil i{font-style:normal;font-size:1.25rem}.c3-hs{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0 8px}.c3-hs>div{border:2px solid var(--border,#111);border-radius:9px;padding:4px 10px;font-size:.78rem}.c3-hs b{display:block;font-size:1.05rem}.c3-hs>div:first-child{background:#FFE45C;color:#111}.c3-teks{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.c3-togol{margin-top:8px}' +
    '@media(min-width:800px){.c3-kotak{min-height:150px}.c3-pil{grid-template-columns:repeat(3,1fr)}.c3-hs{grid-template-columns:repeat(4,1fr)}}';
  D.head.appendChild(st);
  var api = { guna: guna, main: main, susun: susun, togol: togol, uji: false, semasa: null };
  W.NusaCeramah3D = api;
})(window);
/* js/gelaran-3d.js */
;/* ==========================================================================
   Nusa Politik — js/gelaran-3d.js   (v16.06)
   Istiadat pengurniaan gelaran 3D (maklum balas baris 98): dimainkan apabila js/gelaran.js mengurniakan gelaran (Datuk, Dato', Tan Sri, Tun,
   gelaran negeri). Paparan sahaja; gelaran sudah disimpan. Pingat (Pingat Khidmat dan seumpamanya) kekal notis biasa.
   Gagal dimuat, tiada WebGL atau dimatikan: main() memulangkan false dan notis biasa dipaparkan. Enjin: tools/dewan3d/gelaran.mjs.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, KUNCI = 'nusa-gelaran-3d', S = W.MyPolitikSave, el = null, en = null, gl = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mati() { try { return W.localStorage.getItem(KUNCI) === '0'; } catch (e) { return false; } }
  function simpan(v) { try { if (v) { W.localStorage.removeItem(KUNCI); } else { W.localStorage.setItem(KUNCI, '0'); } } catch (e) { /* abai */ } }
  function adaGL() { if (gl === null) { try { var x = D.createElement('canvas').getContext('webgl2'); gl = !!x; var l = x && x.getExtension('WEBGL_lose_context'); if (l) { l.loseContext(); } } catch (e) { gl = false; } } return gl; }
  function tutup() { if (en) { en.mati(); en = null; } if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka'); }
  /** k = { nama, negeri|null, aras 0-3, reputasi, dulu, kini (awalan nama) }. Pulangan: Promise<true jika dipaparkan>. */
  function main(k) {
    var p = S.loadPlayer(); if (!p || el || mati() || !W.NusaDewan3D || !W.NusaPejabat3D || !adaGL()) { return Promise.resolve(false); }
    var tukar = k.kini !== k.dulu, kes = String(k.kini || '').trim();
    el = D.createElement('div'); el.className = 'g3'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Istiadat Pengurniaan');
    el.innerHTML = '<div class="g3-pentas"><canvas role="img" aria-label="Istiadat pengurniaan gelaran 3D"></canvas><p class="g3-muat">Memuatkan paparan 3D…</p><div class="g3-tajuk"><span>Istiadat Pengurniaan</span> · <span>' + (k.negeri ? esc(k.negeri) : 'Persekutuan') + '</span></div><button type="button" class="btn btn--sm btn--gold g3-langkau" data-g3="langkau">⏭️ Langkau</button>' +
      '<div class="g3-kad g3-a' + k.aras + '" role="status" hidden><small>' + (k.negeri ? '<span>Dikurniakan oleh negeri</span> <span data-i18n-skip>' + esc(k.negeri) + '</span>' : 'Dikurniakan di peringkat Persekutuan') + '</small>' + (tukar ? '<div class="g3-dulu" data-i18n-skip data-jenama-skip>' + esc((k.dulu || '') + p.nama) + '</div>' : '') +
      '<div><span class="g3-gel" data-i18n-skip>' + esc(k.nama) + '</span></div><b class="g3-nama" data-i18n-skip data-jenama-skip>' + esc((kes ? kes + ' ' : '') + p.nama) + '</b>' + (k.reputasi ? '<div class="g3-rep"><span>Reputasi +' + k.reputasi + '</span></div>' : '<div style="height:10px"></div>') + (tukar ? '' : '<p class="g3-nota">Nama pada profil tidak berubah. Pilih Gelaran Utama di tab Tindakan.</p>') + '<button type="button" class="btn btn--primary btn--block" data-g3="terus">Teruskan</button></div></div>';
    if (k.grad) {                                                          // v16.53 (baris 165): majlis konvokesyen
      el.setAttribute('aria-label', 'Majlis Konvokesyen'); el.querySelector('canvas').setAttribute('aria-label', 'Majlis konvokesyen 3D'); el.querySelector('.g3-tajuk').innerHTML = '🎓 <span>Majlis Konvokesyen</span>'; var gd = k.grad;
      el.querySelector('.g3-kad').innerHTML = '<small data-i18n-skip>' + esc(gd.uni) + '</small><div><span class="g3-gel" style="font-size:1.25rem">' + esc(GRED[gd.tahap][1]) + '</span></div><b class="g3-nama" data-i18n-skip data-jenama-skip>' + esc(k.kini + p.nama) + '</b><p class="g3-nota" style="margin:4px 0 0"><span>' + esc(gd.kursus) + '</span></p><div class="g3-rep">' + (gd.pngk ? '<span data-i18n-skip>' + (gd.en ? 'CGPA ' : 'PNGK ') + gd.pngk.toFixed(2) + '</span> ' : '') + (gd.reputasi ? '<span>Reputasi +' + gd.reputasi + '</span>' : '') + '</div><button type="button" class="btn btn--primary btn--block" data-g3="terus">Teruskan</button>';
    }
    D.body.appendChild(el); D.body.classList.add('u3-buka'); var q = function (s) { return el.querySelector(s); }; q('.g3-langkau').focus();
    return new Promise(function (selesai) {
      var tamat = false; function habis(v) { if (tamat) { return; } tamat = true; D.removeEventListener('keydown', kunci, true); tutup(); selesai(v); }
      function kadKeluar() { if (!el) { return; } q('.g3-kad').hidden = false; q('.g3-langkau').hidden = true; q('[data-g3="terus"]').focus({ preventScroll: true }); }
      function kunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); if (!q('.g3-kad').hidden) { habis(true); } else if (en) { en.langkau(); } else { habis(false); } } }
      D.addEventListener('keydown', kunci, true);
      el.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-g3]') : null; if (!b) { return; } if (b.getAttribute('data-g3') === 'terus') { habis(true); } else if (en) { en.langkau(); } else { habis(false); } });
      W.NusaDewan3D.muat().then(function (E) {
        if (!el) { return; } var me = W.NusaPejabat3D.data(p).m.saya, jan = /^p/i.test(String((p.demografik && p.demografik.jantina) || p.jantina || 'L'));
        en = E.buatGelaran({ kanvas: q('canvas'), bekas: q('.g3-pentas'), tepuk: function () { try { W.MyPolitikSFX.sorak(); } catch (e) { /* tiada bunyi */ } }, kad: kadKeluar,
          perlahan: function () { if (!api.uji) { simpan(false); en.langkau(); } }, hilang: function () { habis(!q('.g3-kad').hidden); } });
        en.pasang({ graduan: !!k.grad, tahap: Math.max(0, Math.min(3, k.aras)), saya: { jan: jan, tudung: me.tudung, rambut: me.rambut, panjang: me.panjang, kulit: me.kulit, songkok: !k.grad && !jan && !/^(DAP|MCA|MIC|PPP|SUPP|LDP|PSM|UPKO|PBRS|PBS)$/.test(p.parti || '') } });
        q('.g3-muat').remove(); api.semasa = en;
      }).catch(function () { habis(false); });
    });
  }
  var GRED = { diploma: [0, 'Diploma'], ijazah: [1, 'Ijazah Sarjana Muda'], sarjana: [2, 'Ijazah Sarjana'], phd: [3, 'Doktor Falsafah'] };
  /** g = { tahap:'diploma'|'ijazah'|'sarjana'|'phd', kursus, uni, pngk|null, reputasi }. Pulangan seperti main(). */
  function konvo(g) { if (!GRED[g.tahap]) { return Promise.resolve(false); } var G = W.MyPolitikGelaran, p = S.loadPlayer(), aw = G && G.awalan ? G.awalan(p) : '', I = W.MyPolitikI18n; g.en = !!(I && I.getLanguage && I.getLanguage() === 'EN'); return main({ grad: g, aras: GRED[g.tahap][0], negeri: null, nama: '', dulu: aw, kini: aw, reputasi: 0 }); }
  function togol() { var h = !mati(); return adaGL() ? '<p style="margin:4px 0 6px"><button type="button" class="btn btn--sm btn--ghost" data-g3-togol aria-pressed="' + h + '">' + (h ? '🎖️ Animasi istiadat: hidup' : '🎖️ Animasi istiadat: mati') + '</button></p>' : ''; }
  D.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-g3-togol]') : null; if (b) { simpan(mati()); if (W.NusaUI && W.NusaUI.render) { W.NusaUI.render(); } } });
  var st = D.createElement('style');
  st.textContent = '.g3{position:fixed;inset:0;z-index:410;background:#7a1326;color:#111}.g3 [hidden]{display:none!important}.g3-pentas{position:absolute;inset:0;overflow:hidden}.g3-pentas canvas{display:block;width:100%;height:100%}.g3-muat{position:absolute;inset:0;display:grid;place-items:center;margin:0;color:#fff}' +
    '.g3-tajuk{position:absolute;left:12px;top:calc(12px + env(safe-area-inset-top));background:#fff;border:3px solid #111;border-radius:11px;padding:5px 11px;font-weight:800;font-size:.86rem}.g3-langkau{position:absolute;right:12px;bottom:calc(14px + env(safe-area-inset-bottom))}' +
    '.g3-kad{position:absolute;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));max-width:460px;margin:0 auto;background:#fff;border:4px solid #111;border-radius:18px;padding:14px 16px;text-align:center;box-shadow:6px 6px 0 #111;animation:g3naik .45s cubic-bezier(.2,1.5,.4,1)}.g3-a1,.g3-a2{background:#FFF4B8}.g3-a3{background:#FFE45C}' +
    '.g3-kad small{display:block;font-size:.84rem}.g3-dulu{font-size:.92rem;text-decoration:line-through;color:#4c4c4c;overflow-wrap:anywhere}.g3-gel{display:inline-block;margin:6px 0 3px;padding:2px 16px;background:#D0021B;color:#fff;border:3px solid #111;border-radius:10px;font-weight:800;font-size:1.8rem;line-height:1.25;transform:rotate(-2deg);animation:g3cop .5s .25s both}.g3-nama{display:block;font-size:1.25rem;font-weight:800;line-height:1.25;overflow-wrap:anywhere}' +
    '.g3-rep span{display:inline-block;margin:7px 0 10px;border:2px solid #111;border-radius:999px;padding:1px 11px;font-weight:700;font-size:.82rem;background:#d8f5e3;color:#111}.g3-nota{margin:0 0 10px;font-size:.84rem;color:#111}' +
    '@keyframes g3naik{from{transform:translateY(60px) scale(.9);opacity:0}}@keyframes g3cop{0%{transform:scale(2.4) rotate(-8deg);opacity:0}60%{transform:scale(.94) rotate(-2deg);opacity:1}100%{transform:rotate(-2deg)}}@media(prefers-reduced-motion:reduce){.g3-kad,.g3-gel{animation:none}}';
  D.head.appendChild(st);
  var api = { main: main, konvo: konvo, togol: togol, uji: false, semasa: null };
  W.NusaGelaran3D = api;
})(window);
/* js/kahwin-3d.js */
;/* ==========================================================================
   Nusa Politik — js/kahwin-3d.js   (v16.58)
   Majlis persandingan 3D selepas pemain berkahwin (maklum balas baris 193, mockup dipersetujui). Paparan sahaja; perkahwinan sudah disimpan.
   Pakaian dan hiasan ikut kaum watak (gambaran umum). Boleh dipusing selepas bersanding, dilangkau, dan disimpan sebagai gambar.
   Gagal dimuat atau tiada WebGL: main() memulangkan false. Enjin: tools/dewan3d/kahwin.mjs. Gaya: js/gelaran-3d.js (.g3).
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave, el = null, en = null;
  var TEMA = { melayu: 'melayu', cina: 'cina', india: 'india', dayak: 'dayak', iban: 'dayak', kdm: 'kdm', kadazan: 'kdm' }, SKALA = { akad: 0, kampung: 1, besar: 2 };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mati() { try { return W.localStorage.getItem('nusa-gelaran-3d') === '0'; } catch (e) { return false; } }
  function adaGL() { try { var x = D.createElement('canvas').getContext('webgl2'), l = x && x.getExtension('WEBGL_lose_context'); if (l) { l.loseContext(); } return !!x; } catch (e) { return false; } }
  function tutup() { if (en) { en.mati(); en = null; } api.semasa = null; if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka'); }
  function data(p, k) {
    var K = W.MyPolitikKeluarga, kk = K.getK(p), kaum = kk.kaum || K.kaumKeluarga(p), tema = TEMA[kaum] || 'lain', jan = K.jantinaPemain ? K.jantinaPemain(p) === 'P' : k.pasangan.j === 'L', me = W.NusaPejabat3D.data(p).m.saya;
    var saya = { kulit: me.kulit || 0, rambut: me.rambut, tudung: tema === 'melayu' }, dia = { kulit: 2, rambut: '#1B1713', tudung: tema === 'melayu' };
    return { tema: tema, skala: SKALA[k.skala] || 0, L: Object.assign({}, jan ? dia : saya, { tudung: false }), P: jan ? saya : dia };
  }
  /** k = { pasangan:{nama,j}, skala:'akad'|'kampung'|'besar' }. Pulangan: Promise<true jika dipaparkan>. */
  function main(k) {
    var p = S.loadPlayer(); if (!p || el || mati() || !W.NusaDewan3D || !W.NusaPejabat3D || !adaGL()) { return Promise.resolve(false); }
    var m = data(p, k), MJ = W.MyPolitikKeluarga.CONFIG.MAJLIS[k.skala] || {};
    el = D.createElement('div'); el.className = 'g3 kw3'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Majlis perkahwinan');
    el.innerHTML = '<div class="g3-pentas"><canvas role="img" aria-label="Majlis persandingan 3D"></canvas><p class="g3-muat">Memuatkan paparan 3D…</p><div class="g3-tajuk">💍 <span>Majlis perkahwinan</span></div><button type="button" class="btn btn--sm btn--gold g3-langkau" data-kw="langkau">⏭️ Langkau</button>' +
      '<div class="g3-kad" role="status" hidden><small>' + (MJ.ikon || '') + ' <span>' + esc(MJ.nama || '') + '</span></small><div><span class="g3-gel" style="font-size:1.2rem">Selamat Pengantin Baru</span></div><b class="g3-nama" data-i18n-skip data-jenama-skip>' + esc(p.nama) + ' &amp; ' + esc(k.pasangan.nama) + '</b><p class="g3-nota" style="margin:4px 0 10px">Seret untuk memusing pandangan.</p><div class="kw3-b"><button type="button" class="btn btn--sm" data-kw="gambar">📷 <span>Simpan gambar</span></button><button type="button" class="btn btn--primary btn--sm" data-kw="terus">Teruskan</button></div></div></div>';
    D.body.appendChild(el); D.body.classList.add('u3-buka'); var q = function (s) { return el.querySelector(s); }; q('.g3-langkau').focus();
    return new Promise(function (selesai) {
      var tamat = false; function habis(v) { if (tamat) { return; } tamat = true; D.removeEventListener('keydown', kunci, true); tutup(); selesai(v); }
      function kunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); if (en && q('.g3-kad').hidden) { en.langkau(); } else { habis(true); } } }
      D.addEventListener('keydown', kunci, true);
      el.addEventListener('click', function (ev) {
        var b = ev.target.closest ? ev.target.closest('[data-kw]') : null, a = b && b.getAttribute('data-kw'); if (!a) { return; }
        if (a === 'terus') { habis(true); } else if (a === 'langkau') { if (en) { en.langkau(); } else { habis(false); } }
        else if (a === 'gambar' && en) { var u = D.createElement('a'); u.href = en.gambar(); u.download = 'majlis-perkahwinan.jpg'; D.body.appendChild(u); u.click(); u.remove(); }
      });
      W.NusaDewan3D.muat().then(function (E) {
        if (!el) { return; }
        en = E.buatKahwin({ kanvas: q('canvas'), bekas: q('.g3-pentas'), sorak: function () { try { W.MyPolitikSFX.sorak(); } catch (e) { /* tiada bunyi */ } }, kad: function () { if (el) { q('.g3-kad').hidden = false; q('.g3-langkau').hidden = true; q('[data-kw="terus"]').focus({ preventScroll: true }); } },
          perlahan: function () { if (!api.uji) { en.langkau(); } }, hilang: function () { habis(true); } });
        en.pasang(m); q('.g3-muat').remove(); api.semasa = en;
      }).catch(function () { habis(false); });
    });
  }
  var st = D.createElement('style'); st.textContent = '.kw3{background:#7a1631}.kw3 canvas{touch-action:none}.kw3-b{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}'; D.head.appendChild(st);
  var api = { main: main, data: data, uji: false, semasa: null };
  W.NusaKahwin3D = api;
})(window);
/* js/sumpah-3d.js */
;/* ==========================================================================
   Nusa Politik — js/sumpah-3d.js   (v16.27)
   Istiadat angkat sumpah 3D selepas kerajaan dibentuk (PRU / PRN). Sekali setiap pilihan raya, untuk jawatan pemain sendiri:
     ketua  : PM, Menteri Besar, Ketua Menteri, Premier
     ramai  : Timbalan PM, Menteri, Timbalan Menteri, EXCO (bersama beberapa anggota lain)
     saksi  : wakil rakyat kerajaan tanpa jawatan: duduk menyaksikan ketua kerajaan mengangkat sumpah
   Paparan sahaja. Gagal dimuat, tiada WebGL atau animasi istiadat dimatikan (js/gelaran-3d.js): tiada apa-apa dipaparkan.
   Singgahsana kosong; panji ialah jalur warna rekaan. Enjin: tools/dewan3d/sumpah.mjs. State: p.pru.sumpah = 'tahun-bulan'.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave, el = null, en = null, BERAJA = /^(Johor|Kedah|Kelantan|Negeri Sembilan|Pahang|Perak|Perlis|Selangor|Terengganu)$/i;
  var WARNA = { Persekutuan: ['#F2C230', '#8f1d2c', [['#C8102E', '#ffffff', '#C8102E', '#ffffff'], ['#1f3a93', '#F2C230']]], Johor: ['#F2C230', '#1f3a93', [['#1f3a93', '#ffffff', '#C8102E']]], Kedah: ['#F2C230', '#a31621', [['#C8102E', '#F2C230', '#137a55']]], Kelantan: ['#F2C230', '#a31621', [['#C8102E', '#ffffff']]],
    Melaka: ['#dfe7f5', '#a31621', [['#1f3a93', '#F2C230'], ['#C8102E', '#ffffff']]], 'Negeri Sembilan': ['#F2C230', '#2b2b2b', [['#F2C230', '#C8102E', '#111111']]], Pahang: ['#F2C230', '#2b2b2b', [['#ffffff', '#111111']]], 'Pulau Pinang': ['#dfe7f5', '#2f6fae', [['#7fb2e5', '#ffffff', '#F2C230']]], Perak: ['#F2C230', '#3a3a3a', [['#ffffff', '#F2C230', '#111111']]],
    Perlis: ['#F2C230', '#1f3a93', [['#F2C230', '#1f3a93']]], Selangor: ['#F2C230', '#a31621', [['#C8102E', '#F2C230']]], Terengganu: ['#F2C230', '#2b2b2b', [['#ffffff', '#111111', '#ffffff']]], Sabah: ['#dfe7f5', '#1f3a93', [['#7fb2e5', '#ffffff', '#C8102E']]], Sarawak: ['#F2C230', '#7a1326', [['#F2C230', '#111111', '#C8102E']]] };
  var GAB = { BN: '#1F3C8F', PH: '#C41230', PN: '#0B6A4F', GPS: '#8A5A00', GRS: '#0B6673', BEBAS: '#555B66' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mati() { try { return W.localStorage.getItem('nusa-gelaran-3d') === '0'; } catch (e) { return false; } }
  var gl = null; function adaGL() { if (gl === null) { try { var x = D.createElement('canvas').getContext('webgl2'); gl = !!x; var l = x && x.getExtension('WEBGL_lose_context'); if (l) { l.loseContext(); } } catch (e) { gl = false; } } return gl; }
  function namaNegeri(n) { var k = Object.keys(WARNA); for (var i = 1; i < k.length; i++) { if (k[i].toLowerCase() === String(n || '').toLowerCase()) { return k[i]; } } return null; }
  function gelar(p) { var G = W.MyPolitikGelaran; return (G && G.awalan ? G.awalan(p) : '') + p.nama; }

  /** Data istiadat bagi pilihan raya terkini, atau null. */
  function kira(p) {
    var P = W.MyPolitikPRU, KB = W.MyPolitikKabinet; if (!p || p.tamat || !P || !KB) { return null; }
    var pru = P.getPRU(p), kn = p.kerusiNasional, akhir = pru.riwayat && pru.riwayat[pru.riwayat.length - 1], kini = p.tahun + '-' + p.bulan; if (pru.aktif || P.nasionalTertunggak(p) || !akhir || akhir.tahun + '-' + akhir.bulan !== kini || pru.sumpah === kini) { return null; }
    var k = KB.getKabinet(p), lv = k.hasGovernmentRole ? k.roleLevel : '', st = P.semuaStatus ? P.semuaStatus(p) : [], mp = st.some(function (x) { return x.jenis === 'MP' && x.kerajaan; }), adun = st.some(function (x) { return x.jenis === 'ADUN' && x.kerajaan && !x.lain; });
    if (!lv && (k.lobi || k.mbTertunda)) { return null; }   // lobi belum selesai: tunggu
    var baru = lv && (Number(k.bulanBerjawatan) || 0) <= 0; if (lv && !baru) { return null; }
    var ng = namaNegeri(p.negeri), negeri = lv ? /^(EXCO_NEGERI|MENTERI_BESAR)$/.test(lv) : !mp && adun; if (!lv && !mp && !adun) { return null; } if (negeri && !ng) { return null; }
    var cara = /^(PERDANA_MENTERI|MENTERI_BESAR)$/.test(lv) ? 'ketua' : lv ? 'ramai' : 'saksi', label = negeri ? (KB.maklumatMB ? KB.maklumatMB(p).label : 'Menteri Besar') : 'Perdana Menteri', J = W.MyPolitikJemaah, pm = !negeri && J && J.senarai ? (J.senarai(p) || [])[0] : null;
    if (!negeri && !(kn && kn.kerajaan) && cara !== 'ketua') { return null; }
    return { kunci: kini, cara: cara, negeri: negeri ? ng : null, label: label, jawatan: lv ? (cara === 'ketua' ? label + (negeri ? ' ' + ng : ' Malaysia') : k.portfolioName) : '', ketua: pm && pm.menteri ? pm.menteri : negeri && W.MyPolitikPemerintah ? W.MyPolitikPemerintah.kini(p).mb.nama : '', gabungan: !negeri && kn && kn.gabungan ? kn.gabungan : [] };
  }
  function tutup() { if (en) { en.mati(); en = null; } if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka'); }
  var SARI = [['Perarakan masuk', ''], ['Angkat sumpah', '“Saya bersumpah menunaikan kewajipan dengan jujur dan sepenuh kebolehan.”'], ['Tandatangan watikah', ''], ['Istiadat selesai', '']];
  /** Main istiadat. Pulangan: Promise<true jika dipaparkan>. */
  function main(x) {
    var p = S.loadPlayer(); if (!p || el || mati() || !W.NusaDewan3D || !W.NusaPejabat3D || !adaGL()) { return Promise.resolve(false); }
    var w = WARNA[x.negeri || 'Persekutuan'], beraja = !x.negeri || BERAJA.test(x.negeri), saksi = x.cara === 'saksi', tajuk = saksi ? 'Kerajaan dibentuk' : 'Tahniah!';
    el = D.createElement('div'); el.className = 'g3 s3'; el.style.background = w[1]; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Istiadat Angkat Sumpah');
    el.innerHTML = '<div class="g3-pentas"><canvas role="img" aria-label="Istiadat angkat sumpah 3D"></canvas><p class="g3-muat">Memuatkan paparan 3D…</p><div class="g3-tajuk"><span>Istiadat Angkat Sumpah</span> · <span>' + (x.negeri ? esc(x.negeri) : 'Persekutuan') + '</span></div><div class="s3-sari" aria-live="polite" hidden></div><button type="button" class="btn btn--sm btn--gold g3-langkau" data-s3="langkau">⏭️ Langkau</button>' +
      '<div class="g3-kad g3-a1" role="status" hidden><small>' + tajuk + '</small><div><span class="g3-gel s3-jwt">' + esc(saksi ? x.label : x.jawatan) + '</span></div><b class="g3-nama" data-i18n-skip data-jenama-skip>' + esc(saksi ? x.ketua || '' : gelar(p)) + '</b><p class="g3-nota">' + (saksi ? 'Anda menyaksikan istiadat bersama wakil rakyat kerajaan.' : beraja ? 'Watikah pelantikan diterima di hadapan singgahsana.' : 'Watikah pelantikan diterima di hadapan Tuan Yang Terutama.') + '</p><button type="button" class="btn btn--primary btn--block" data-s3="terus">Teruskan</button></div></div>';
    D.body.appendChild(el); D.body.classList.add('u3-buka'); var q = function (s) { return el.querySelector(s); }; q('.g3-langkau').focus();
    return new Promise(function (selesai) {
      var tamat = false; function habis(v) { if (tamat) { return; } tamat = true; D.removeEventListener('keydown', kunci, true); tutup(); selesai(v); }
      function kadKeluar() { if (!el) { return; } q('.g3-kad').hidden = false; q('.g3-langkau').hidden = true; q('.s3-sari').hidden = true; q('[data-s3="terus"]').focus({ preventScroll: true }); }
      function kunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); if (!q('.g3-kad').hidden) { habis(true); } else if (en) { en.langkau(); } else { habis(false); } } }
      D.addEventListener('keydown', kunci, true);
      el.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-s3]') : null; if (!b) { return; } if (b.getAttribute('data-s3') === 'terus') { habis(true); } else if (en) { en.langkau(); } else { habis(false); } });
      W.NusaDewan3D.muat().then(function (E) {
        if (!el) { return; } var me = W.NusaPejabat3D.data(p).m.saya, jan = /^p/i.test(String((p.demografik && p.demografik.jantina) || p.jantina || 'L')), bukan = /^(DAP|MCA|MIC|PPP|SUPP|LDP|PSM|UPKO|PBRS|PBS)$/.test(p.parti || ''), kj = / binti | a\/p /i.test(x.ketua);
        en = E.buatSumpah({ kanvas: q('canvas'), bekas: q('.g3-pentas'), tepuk: function () { try { W.MyPolitikSFX.sorak(); } catch (e) { /* tiada bunyi */ } }, kad: kadKeluar,
          babak: function (n) { var s = el && q('.s3-sari'); if (!s) { return; } s.hidden = false; s.innerHTML = '<b>' + SARI[n][0] + '</b>' + (SARI[n][1] ? '<span>' + SARI[n][1] + '</span>' : ''); },
          perlahan: function () { if (!api.uji) { en.langkau(); } }, hilang: function () { habis(!q('.g3-kad').hidden); } });
        en.pasang({ cara: x.cara, w1: w[0], w2: w[1], panji: w[2], takhta: beraja, rakan: [GAB[W.MyPolitikWakil ? W.MyPolitikWakil.labelGab(p) : 'BN'] || '#1F3C8F'].concat(x.gabungan.map(function (g) { return GAB[g] || '#555B66'; })),
          saya: { jan: jan, tudung: me.tudung, rambut: me.rambut, panjang: me.panjang, kulit: me.kulit, songkok: !jan && !bukan }, ketua: { jan: kj, tudung: kj ? '#F2C230' : null, songkok: !kj && !/ a\/l /i.test(x.ketua), kulit: 1 } });
        q('.g3-muat').remove(); api.semasa = en;
      }).catch(function () { habis(false); });
    });
  }
  /** Dipanggil selepas keputusan, rundingan dan lobi selesai (js/pru-ui.js). */
  async function semak() {
    var p = S.loadPlayer(), x = kira(p); if (!x || el) { return false; } if (W.navigator.webdriver && !W.__UJI_SUMPAH__) { return false; }
    var pru = JSON.parse(JSON.stringify(W.MyPolitikPRU.getPRU(p))); pru.sumpah = x.kunci; S.applyEffects({}, { kiraTindakan: false, patch: { pru: pru } }); return main(x);
  }
  var st = D.createElement('style');
  st.textContent = '.s3-sari{position:absolute;left:12px;right:12px;bottom:calc(70px + env(safe-area-inset-bottom));max-width:460px;margin:0 auto;background:rgba(17,17,17,.88);color:#fff;border-radius:12px;padding:9px 13px;text-align:center;font-size:.9rem}.s3-sari b{display:block;color:#FFE45C;font-size:.82rem}.s3-sari span{display:block;margin-top:2px}.g3 .s3-jwt{font-size:1.25rem}';
  D.head.appendChild(st);
  var api = { main: main, semak: semak, kira: kira, uji: false, semasa: null }; W.NusaSumpah3D = api;
})(window);
/* js/mini-game.js */
;/* ==========================================================================
   Nusa Politik — js/mini-game.js   (v16.31, mockup v16-3d-pemilihan-mesyuarat dipersetujui)
   Peraturan enam mini game (paparan: js/mini-3d.js; pentas 3D: tools/dewan3d/mini.mjs). Tiada DOM di sini.
     Pemilihan: 🎤 pidato  Mata kempen 6 hingga 16 (sekali setiap musim; js/election.js KEMPEN 'pidato_calon')
                🤝 baris   Sokongan perwakilan +0 hingga +5 (tiga kali setiap musim; 'santuni_perwakilan')
                🗳️ kira    animasi keputusan sahaja, tiada kesan
     Mesyuarat: 🏠 cawangan pengerusi mesyuarat Cawangan / Sayap: Akar Umbi -2 hingga +4, Reputasi -1 hingga +1 (sekali setiap mesyuarat)
                ⚔️ debat   perbahasan usul Bahagian: pengaruh -10 hingga +15 (js/mesyuarat2.js bahasMini)
                🏟️ pau     undi usul PAU: enam blok, tiga pujukan; keputusan blok menentukan sokongan (js/meeting.js opts.sokonganTetap)
   Langkau memberi nilai purata. Nasib berbenih ikut pemain, tarikh dan usul: memuat semula halaman tidak mengubahnya.
   ANDAIAN: semua angka ialah angka permainan; nama ahli dan ucapan ialah rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikMini = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function benih(p, k) { return S().rngBerbenih([p.id, p.tahun, p.bulan, k].join('|')); }
  function kocok(l, r) { return l.map(function (x) { return [r(), x]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; }); }
  var CONFIG = { PIDATO: { min: 6, maks: 16, purata: 11, lebar: 22, susut: 5, tepi: 9 }, BARIS: { bil: 5, masa: 7, purata: 3 },
    CAWANGAN: { giliran: 4, suhu: 40, had: 90, suara: 36, akar: 12, purata: 30 }, DEBAT: { pusingan: 3, menang: 30, kalah: -20, seri: 5, tepat: 0.7, bahagi: 6, min: -10, maks: 15, purata: 3 },
    PAU: { blok: ['Utara', 'Pantai Timur', 'Tengah', 'Selatan', 'Borneo', 'Belia'], pujuk: 3, sokong: 58, atasPagar: 42, bantah: 0.6 } };

  /* ---------- 🎤 pidato ---------- */
  var AYAT = ['“Kawasan ini rumah kita bersama!”', '“Saya datang untuk bekerja, bukan bergaya.”', '“Bangkit, kita menang bersama!”'];
  function zon(r, i) { var C = CONFIG.PIDATO, l = C.lebar - i * C.susut; return { kiri: 15 + r() * (70 - l), lebar: l, tepi: C.tepi }; }
  function nilaiSebut(x, z) { return x >= z.kiri && x <= z.kiri + z.lebar ? 3 : x >= z.kiri - z.tepi && x <= z.kiri + z.lebar + z.tepi ? 2 : 1; }
  /** skor 3 hingga 9 -> mata kempen 6 hingga 16; null (langkau) -> 11. */
  function mataPidato(skor) { var C = CONFIG.PIDATO; return skor == null ? C.purata : clamp(Math.round(C.min + (skor - 3) / 6 * (C.maks - C.min)), C.min, C.maks); }

  /* ---------- 🤝 baris ---------- */
  var JAWAB = [['💰', 'Dana cawangan'], ['🎓', 'Program belia'], ['🚶', 'Turun padang']];
  var SOAL = [['Dana cawangan kami lambat sampai.', 0], ['Siapa bayar sewa bilik gerakan?', 0], ['Kos program kami semakin naik.', 0], ['Anak muda tidak minat masuk parti.', 1], ['Program belia sudah lama tiada.', 1], ['Ahli muda kami tiada latihan.', 1],
    ['Kami jarang nampak pemimpin turun.', 2], ['Kampung kami jauh, tiada siapa datang.', 2], ['Pemimpin hanya datang waktu pemilihan.', 2]];
  function soalan(p, kali) { return kocok(SOAL, benih(p, 'santuni' + (kali || 0))).slice(0, CONFIG.BARIS.bil).map(function (x) { return { teks: x[0], betul: x[1] }; }); }

  /* ---------- 🏠 cawangan ---------- */
  var ORANG = [['😡', 'Pak Mail', 'Tidak puas hati tentang dana', 18, 14], ['🙂', 'Kak Som', 'Cadang gotong-royong', -6, 6], ['🧑', 'Danish', 'Ahli baharu, soalan pertama', 2, 10], ['😤', 'Haji Leman', 'Kritik AJK lama', 14, 12], ['😄', 'Cikgu Ros', 'Puji kerja cawangan', -10, 3], ['🙋', 'Abang Din', 'Minta lampu jalan', 4, 9],
    ['😠', 'Makcik Yah', 'Bantuan belum sampai', 12, 11], ['😌', 'Tok Wan', 'Minta semua bertenang', -14, 4]];
  function giliran(p, lvl) { var r = benih(p, 'pengerusi' + lvl), o = []; for (var i = 0; i < CONFIG.CAWANGAN.giliran; i++) { var l = kocok(ORANG, r), a = l.filter(function (x) { return x[3] > 8; })[0], b = l.filter(function (x) { return x[3] < 0; })[0], c = l.filter(function (x) { return x !== a && x !== b; })[0]; o.push(kocok([a, b, c], r).map(function (x) { return { ikon: x[0], nama: x[1], isu: x[2], suhu: x[3], suara: x[4] }; })); } return o; }
  function hasilPengerusi(suara, suhu) { var C = CONFIG.CAWANGAN; return suhu >= C.had ? { gagal: true, akar: -2, rep: -1 } : { gagal: false, akar: clamp(Math.round(suara / C.akar), 0, 4), rep: suara >= C.suara ? 1 : 0 }; }
  /** Sebab tidak boleh, '' = boleh, null = tidak dipaparkan. */
  function semakPengerusi(p, lvl) {
    var M = modul('MyPolitikMeeting', 'meeting.js'), m = p && p.mesyuarat && p.mesyuarat[lvl]; if (!M || !/^(cawangan|sayap_cawangan|sayap_bahagian)$/.test(lvl) || !m || m.status !== 'sedang' || !M.pengerusi(p, lvl)) { return null; } return m.pengerusikan ? 'Sudah dipengerusikan.' : '';
  }
  function pengerusikan(lvl, suara, suhu) {
    var p = S().loadPlayer(), e = semakPengerusi(p, lvl); if (e !== '') { return { ok: false, ralat: e || 'Anda bukan pengerusi mesyuarat ini.' }; }
    var h = suara == null ? hasilPengerusi(CONFIG.CAWANGAN.purata, 50) : hasilPengerusi(Number(suara) || 0, Number(suhu) || 0), ms = JSON.parse(JSON.stringify(p.mesyuarat)); ms[lvl].pengerusikan = true;
    var r = S().applyEffects({ reputasi: h.rep, kesetiaan: { akarUmbi: h.akar } }, { kiraTindakan: false, patch: { mesyuarat: ms }, log: { tindakan: 'mini_pengerusi', nama: 'Mempengerusikan mesyuarat', peringkat: 'cawangan' } });
    return r.ok ? Object.assign({ ok: true, mesej: (h.gagal ? 'Mesyuarat ditangguhkan.' : 'Mesyuarat berjalan lancar.') + ' Akar Umbi ' + (h.akar >= 0 ? '+' : '') + h.akar + ', Reputasi ' + (h.rep >= 0 ? '+' : '') + h.rep + '.' }, h) : r;
  }

  /* ---------- ⚔️ debat: 0 fakta, 1 emosi, 2 serangan; fakta > emosi > serangan > fakta ---------- */
  var GAYA = [['📊', 'Fakta'], ['❤️', 'Emosi'], ['🔥', 'Serangan']], UCAP = [['“Lihat angka tahun lepas dahulu.”', '“Laporan kami tidak berkata begitu.”'], ['“Ingatlah nasib orang kampung kita!”', '“Fikirkan anak cucu kita.”'], ['“Awak cuma pandai bercakap!”', '“Usul ini memalukan parti!”']];
  /** Tiga pusingan: { jangka (petunjuk, 70% tepat), lawan (gaya sebenar), ucap }. */
  function lawanDebat(p, usulId) { var r = benih(p, 'debat' + usulId), o = []; for (var i = 0; i < CONFIG.DEBAT.pusingan; i++) { var l = Math.floor(r() * 3), t = r() < CONFIG.DEBAT.tepat; o.push({ lawan: l, jangka: t ? l : (l + 1 + Math.floor(r() * 2)) % 3, ucap: UCAP[l][r() < 0.5 ? 0 : 1] }); } return o; }
  function banding(saya, lawan) { return (saya + 1) % 3 === lawan ? 1 : saya === lawan ? 0 : -1; }
  function mataDebat(m) { var C = CONFIG.DEBAT; return m > 0 ? C.menang : m < 0 ? C.kalah : C.seri; }
  /** skor terkumpul -> pengaruh -10 hingga +15; null (langkau) -> +3. */
  function bonusDebat(skor) { var C = CONFIG.DEBAT; return skor == null ? C.purata : clamp(Math.round(skor / C.bahagi), C.min, C.maks); }

  /* ---------- 🏟️ pau ---------- */
  /** asas = sokongan jangkaan usul (0-100). Pulangan: blok [{ nama, st: 0 atas pagar | 1 sokong | 2 bantah, peluang }]. */
  function blokPAU(p, usulId, asas) {
    var r = benih(p, 'pau' + usulId), C = CONFIG.PAU; return C.blok.map(function (n) { var s = clamp(asas + (r() * 50 - 25), 0, 100), st = s >= C.sokong ? 1 : s >= C.atasPagar ? 0 : 2; return { nama: n, st: st, peluang: clamp(s / 100 + 0.1, 0.15, 0.85) * (st === 2 ? C.bantah : 1), nasib: r() }; });
  }
  function pujuk(b) { var ya = b.nasib < b.peluang; return ya; }
  /** Bilangan blok menyokong -> peratus sokongan akhir (4 blok ke atas lulus). */
  function sokonganBlok(n, r) { return clamp(Math.round(50 + (n - 3) * 9 - 4 + ((r || Math.random)() * 6 - 3)), 5, 95); }

  /* ---------- 🗳️ kira ---------- */
  /** Tiga calon teratas bagi keputusan pertandingan jawatan: { jawatan, calon:[{nama, undi, pemain}], juara, menang }. */
  function dataKira(k) {
    if (!k || !Array.isArray(k.jadual) || !k.jadual.length || /^perwakilan/.test(k.kod || '')) { return null; } var j = k.jadual.slice(0, 3), saya = k.jadual.filter(function (x) { return x.pemain; })[0]; if (!saya) { return null; } if (j.indexOf(saya) < 0) { j[j.length - 1] = saya; } if (j.length < 2) { return null; }
    /* pemain sentiasa di tengah */ var lain = j.filter(function (x) { return x !== saya; }), s = [lain[0], saya].concat(lain[1] ? [lain[1]] : []);
    var maks = 0, juara = 0; s.forEach(function (x, i) { if (Number(x.undi) > maks) { maks = Number(x.undi); juara = i; } });
    return { jawatan: k.jawatan, calon: s.map(function (x) { return { nama: x.nama, undi: Number(x.undi) || 0, pemain: !!x.pemain }; }), tinggi: [0, 1, 2].map(function (i) { return s[i] && maks ? Math.max(0.12, Number(s[i].undi) / maks) : 0.05; }), juara: k.menang ? 1 : juara, menang: !!k.menang, undi: saya.undi, kedudukan: k.kedudukan };
  }
  /** Keputusan baharu paling kanan selepas mesyuarat ditutup (kunci lama = tarikh). */
  function keputusanBaharu(p, lama) {
    var ks = p && p.pemilihan && p.pemilihan.keputusan || {}, J = modul('MyPolitikJawatan', 'jawatan.js'); function pk(k) { var d = J && J.cariDef ? J.cariDef(k.kod) : null; return d ? Number(d.pangkat) || 0 : 0; }
    return Object.keys(ks).map(function (k) { return ks[k]; }).filter(function (k) { return k && lama.indexOf(k.kod + k.tarikh) < 0 && /^(bahagian|pusat|sayap_bahagian|sayap_pau)$/.test(k.peringkat) && dataKira(k); }).sort(function (a, b) { return pk(b) - pk(a); })[0] || null;
  }
  function kunciKeputusan(p) { var ks = p && p.pemilihan && p.pemilihan.keputusan || {}; return Object.keys(ks).map(function (k) { return ks[k].kod + ks[k].tarikh; }); }
  /* ---------- 📺 debat calon di TV (v16.48) ----------
     Tiga topik. Balasan sesuai +9, kurang sesuai +1 (serang -6); masa ucapan +4 / 0 / -4. Undian bermula 50, julat 15-85.
     Undian -> nilai 0-1 -> sokongan antara `gagal` dan `jaya` pendekatan yang paling banyak digunakan (js/pru.js debat). */
  var TV = { pusingan: 3, betul: 9, salah: 1, serang: -6, masa: [-4, 0, 4], min: 15, maks: 85, langkau: null };
  var TV_JENIS = { fakta: ['📊', 'Fakta', 'Angka dan bukti'], rakyat: ['🧑‍🌾', 'Suara rakyat', 'Kisah yang menyentuh hati'], serang: ['⚔️', 'Serang', 'Tekan kelemahan lawan'] };
  var TV_TOPIK = [
    { t: 'Kos sara hidup', l: 'Saya akan turunkan semua harga dalam masa sebulan!', p: 'Lawan berjanji besar tetapi tiada angka.', k: 'fakta', j: { fakta: 'Peruntukan hanya cukup untuk tiga barang asas. Ini senarainya.', rakyat: 'Saya jumpa seorang ibu di pasar. Dia hanya mahu harga ayam stabil.', serang: 'Kenapa baru sekarang awak teringat tentang harga barang?' } },
    { t: 'Jalan dan pengangkutan', l: 'Mengikut Jadual 4, purata masa perjalanan ialah 47.3 minit.', p: 'Penonton mula menguap mendengar angka lawan.', k: 'rakyat', j: { fakta: 'Jadual 5 pula menunjukkan bas hanya datang 14 kali sehari.', rakyat: 'Anak kita bangun pukul lima pagi untuk ke sekolah. Itu yang mesti diubah.', serang: 'Awak baca jadual, tetapi pernahkah awak naik bas itu?' } },
    { t: 'Integriti', l: 'Kita semua manusia. Usahlah dibangkitkan hal lama.', p: 'Lawan mengelak soalan pengacara.', k: 'serang', j: { fakta: 'Saya sudah isytihar harta. Dokumennya boleh dibaca semua orang.', rakyat: 'Rakyat mahu wakil yang boleh dipercayai, siang dan malam.', serang: 'Soalannya mudah: ke mana perginya peruntukan tahun lalu?' } },
    { t: 'Pekerjaan belia', l: 'Belia sekarang memilih kerja. Itu sahaja masalahnya.', p: 'Penonton muda di belakang menggeleng.', k: 'rakyat', j: { fakta: 'Satu daripada empat graduan di sini bekerja di luar bidangnya.', rakyat: 'Saya kenal graduan yang menghantar makanan siang malam. Dia bukan memilih kerja.', serang: 'Awak menyalahkan belia kerana awak tiada rancangan.' } },
    { t: 'Banjir', l: 'Projek tebatan banjir sudah siap sembilan puluh peratus.', p: 'Angka lawan bercanggah dengan laporan rasmi.', k: 'fakta', kaw: 'RURAL', j: { fakta: 'Laporan jabatan menyebut empat puluh dua peratus. Saya bawa salinannya.', rakyat: 'Tanyalah penduduk kampung yang mengangkat perabot setiap Disember.', serang: 'Awak pandai mengira, tetapi rumah orang masih tenggelam.' } },
    { t: 'Hasil pertanian', l: 'Soalan itu patut ditanya kepada kementerian, bukan saya.', p: 'Lawan cuba melepaskan tanggungjawab.', k: 'serang', kaw: 'RURAL', j: { fakta: 'Harga baja naik tiga puluh peratus dalam dua tahun.', rakyat: 'Pekebun kecil bangun subuh tetapi pulang dengan hutang.', serang: 'Jika semua salah orang lain, untuk apa awak bertanding?' } },
    { t: 'Perumahan', l: 'Kita akan bina sejuta rumah murah di kawasan ini!', p: 'Janji itu tidak masuk akal bagi kawasan sekecil ini.', k: 'fakta', kaw: 'URBAN', j: { fakta: 'Tanah yang ada hanya cukup untuk empat ribu unit. Mari kita jujur.', rakyat: 'Ramai keluarga muda masih menyewa bilik kecil.', serang: 'Sejuta rumah? Awak mahu bina di atas laut?' } },
    { t: 'Trafik dan parkir', l: 'Kajian impak trafik fasa dua sedang dimuktamadkan.', p: 'Ayat lawan terlalu teknikal dan penonton keliru.', k: 'rakyat', kaw: 'URBAN', j: { fakta: 'Terdapat dua kereta bagi setiap petak parkir.', rakyat: 'Kita terperangkap dua jam sehari, jauh daripada anak-anak.', serang: 'Fasa satu pun belum nampak hasilnya.' } }
  ];
  function topikTV(p, kaw, kunci) { var r = benih(p, 'tv' + (kunci || '')), l = kocok(TV_TOPIK.filter(function (x) { return !x.kaw || x.kaw === kaw; }), r), o = []; ['fakta', 'rakyat', 'serang'].forEach(function (k) { var z = l.filter(function (x) { return x.k === k; })[0]; o.push(z); }); return kocok(o, r); }
  function masaTV(x) { return x >= 66 && x <= 79 ? 2 : x >= 55 && x <= 88 ? 1 : 0; }
  function mataTV(topik, k, x) { return (topik.k === k ? TV.betul : k === 'serang' ? TV.serang : TV.salah) + TV.masa[masaTV(x)]; }
  function undiTV(u, d) { return clamp(u + d, TV.min, TV.maks); }
  /** undian penonton (15-85) -> nilai 0-1 */
  function nilaiTV(u) { return clamp((u - 30) / 50, 0, 1); }

  /* ---------- 🌏 Sidang Kemuncak ASEAN (v16.48) ----------
     10 negara lain; pendirian awal ikut peluang agenda (js/legasi-pm.js peluangAgenda). Lima langkah. 10 = penuh, 8-9 = separuh kesan, bawah 8 = gagal.
     Pendirian dijana rawak; tidak menggambarkan dasar negara sebenar. */
  var NEGARA_ASEAN = [['Malaysia', '#1f3a93'], ['Brunei', '#F2C230'], ['Indonesia', '#d7263d'], ['Kemboja', '#1f3a93'], ['Laos', '#d7263d'], ['Myanmar', '#F2C230'], ['Filipina', '#1f3a93'], ['Singapura', '#d7263d'], ['Thailand', '#1f3a93'], ['Timor-Leste', '#d7263d'], ['Vietnam', '#d7263d']];
  var ASEAN = { langkah: 5, rehat: 2, penuh: 10, separuh: 8, BIMBANG: [{ k: 'dana', t: ['Kosnya terlalu tinggi untuk kami.', 'Siapa yang akan membayar semua ini?'] }, { k: 'masa', t: ['Kami tidak sempat bersedia tahun ini.', 'Parlimen kami perlu meluluskannya dahulu.'] }, { k: 'daulat', t: ['Ini urusan dalam negara kami.', 'Kami tidak mahu diperiksa oleh pihak luar.'] }],
    TAWAR: { dana: ['💰', 'Tabung bantuan bersama'], masa: ['🕒', 'Beri tempoh peralihan'], daulat: ['🛡️', 'Klausa tidak campur tangan'] } };
  function sidangMula(p, agenda, peluang) {
    var r = benih(p, 'asean' + agenda), s = clamp(Math.round(2 + peluang * 5), 2, 7), b = peluang < 0.35 ? 3 : peluang < 0.65 ? 2 : 1, st = []; for (var i = 0; i < 10; i++) { st.push(i < s ? 'setuju' : i < s + b ? 'bantah' : 'ragu'); } st = kocok(st, r);
    return { langkah: ASEAN.langkah, rehat: false, longgar: false, g: NEGARA_ASEAN.map(function (n, i) { return { n: n[0], w: n[1], s: i ? st[i - 1] : 'anda', b: Math.floor(r() * 3), j: Math.floor(r() * 2) }; }) };
  }
  function sidangKira(m) { return m.g.filter(function (x, i) { return i && x.s === 'setuju'; }).length; }
  function sidangTawar(m, i, k) { if (m.langkah < 1 || !m.g[i] || !i || m.g[i].s === 'setuju') { return null; } m.langkah--; var ok = ASEAN.BIMBANG[m.g[i].b].k === k; if (ok) { m.g[i].s = 'setuju'; } return ok; }
  function sidangRehat(m) { if (m.rehat || m.langkah < 1) { return null; } m.rehat = true; m.langkah--; var o = []; m.g.forEach(function (x, i) { if (i && x.s === 'ragu' && o.length < ASEAN.rehat) { x.s = 'setuju'; o.push(i); } }); return o; }
  function sidangLonggar(m) { if (m.longgar || m.langkah < 1) { return null; } m.longgar = true; m.langkah--; var o = []; m.g.forEach(function (x, i) { if (i && x.s === 'ragu') { x.s = 'setuju'; o.push(i); } }); return o; }
  /** 2 = penuh, 1 = separuh kesan, 0 = gagal */
  function sidangAras(m) { var n = sidangKira(m); return n >= ASEAN.penuh ? (m.longgar ? 1 : 2) : n >= ASEAN.separuh ? 1 : 0; }

  return { TV: TV, TV_JENIS: TV_JENIS, TV_TOPIK: TV_TOPIK, topikTV: topikTV, masaTV: masaTV, mataTV: mataTV, undiTV: undiTV, nilaiTV: nilaiTV, ASEAN: ASEAN, sidangMula: sidangMula, sidangKira: sidangKira, sidangTawar: sidangTawar, sidangRehat: sidangRehat, sidangLonggar: sidangLonggar, sidangAras: sidangAras,
    CONFIG: CONFIG, AYAT: AYAT, JAWAB: JAWAB, SOAL: SOAL, ORANG: ORANG, GAYA: GAYA, UCAP: UCAP, zon: zon, nilaiSebut: nilaiSebut, mataPidato: mataPidato, soalan: soalan, giliran: giliran, hasilPengerusi: hasilPengerusi, semakPengerusi: semakPengerusi, pengerusikan: pengerusikan,
    lawanDebat: lawanDebat, banding: banding, mataDebat: mataDebat, bonusDebat: bonusDebat, blokPAU: blokPAU, pujuk: pujuk, sokonganBlok: sokonganBlok, dataKira: dataKira, keputusanBaharu: keputusanBaharu, kunciKeputusan: kunciKeputusan };
});
/* js/mini-3d.js */
;/* ==========================================================================
   Nusa Politik — js/mini-3d.js   (v16.31; v16.48: + Debat calon di TV dan Sidang Kemuncak ASEAN, pentas tools/dewan3d/pentas.mjs)
   Paparan enam mini game tab Pemilihan dan Mesyuarat. Peraturan: js/mini-game.js. Pentas: tools/dewan3d/mini.mjs (dimuat apabila perlu).
   Tanpa WebGL, atau jika enjin gagal dimuat: mini game masih boleh dimainkan dengan latar biasa.
   Setiap fungsi memulangkan Promise: hasil, null (dilangkau: nilai purata) atau undefined (dibatalkan sebelum bermula).
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave, G = W.MyPolitikMini, el = null, en = null, jam = [], bil = 0; if (!S || !G) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function nm(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function q(s) { return el ? el.querySelector(s) : null; }
  function bunyi() { try { W.MyPolitikSFX.sorak(); } catch (e) { /* tiada bunyi */ } }
  function nanti(f, ms) { var n = bil; jam.push(W.setTimeout(function () { if (el && n === bil) { f(); } }, api.uji ? Math.min(ms, 250) : ms)); }
  function henti() { bil++; jam.forEach(function (t) { W.clearTimeout(t); W.clearInterval(t); }); jam = []; }
  function tutup() { henti(); if (en) { en.mati(); en = null; } if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka'); }
  var kosong = { sorak: 0, nilai: 0 }; function st() { return en ? en.st : kosong; } function sorak(n) { if (en) { en.sorak(n); } if (n > 0.8) { bunyi(); } }
  function guna() { return !el && (!W.navigator.webdriver || !!W.__UJI_MINI__); }
  /* ---------- rangka ---------- */
  function atas(l) { if (!el) { return; } q('.mg-atas').innerHTML = l.map(function (x) { return '<div><span>' + x[0] + '</span><b>' + x[1] + '</b>' + (x[2] != null ? '<i class="mg-bar ' + (x[3] || '') + '"><i style="width:' + Math.max(0, Math.min(100, x[2])) + '%"></i></i>' : '') + '</div>'; }).join(''); }
  function bawah(h) { if (el) { q('.mg-bawah').innerHTML = h; } }
  function buih(t, kanan) { if (!el) { return; } var b = q('.mg-buih'); b.hidden = !t; b.className = 'mg-buih' + (kanan ? ' is-kanan' : ''); b.textContent = t || ''; }
  function btn(a, t, k, s, d) { return '<button type="button" class="btn ' + (k || 'btn--ghost') + '" data-mg="' + a + '"' + (d ? ' disabled' : '') + '><span>' + t + '</span>' + (s ? '<small>' + s + '</small>' : '') + '</button>'; }
  function kv(l) { return l.map(function (x) { return '<div class="mg-kv"><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join(''); }
  function per(a, b) { return '<span data-i18n-skip>' + a + ' / ' + b + '</span>'; }
  function buka(jenis, tajuk, mula, tindak, batal) {
    var p = S.loadPlayer(); if (!p || !guna()) { return Promise.resolve(null); }
    el = D.createElement('div'); el.className = 'mg mg-' + jenis; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', tajuk);
    el.innerHTML = '<div class="mg-pentas"><canvas role="img" aria-label="Pentas 3D"></canvas></div><div class="mg-atas"></div><button type="button" class="btn btn--ghost btn--sm mg-x" data-mg="tutup" aria-label="Tutup">✕</button><div class="mg-buih" role="status" hidden></div><div class="mg-bawah" aria-live="polite"></div>';
    D.body.appendChild(el); D.body.classList.add('u3-buka');
    return new Promise(function (selesai) {
      var tamat = false; function habis(v) { if (tamat) { return; } tamat = true; D.removeEventListener('keydown', kunci, true); tutup(); selesai(v); }
      function kunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); habis(batal()); } }
      D.addEventListener('keydown', kunci, true);
      el.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-mg]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-mg'); if (a === 'tutup') { habis(batal()); } else { tindak(a, habis); } });
      mula(habis); var f = q('.mg-bawah .btn'); if (f) { f.focus({ preventScroll: true }); }
      if (W.NusaDewan3D && W.NusaPejabat3D) {
        W.NusaDewan3D.muat().then(function (E) {
          if (!el || tamat || !E.buatMini) { return; } var pentas = jenis === 'tv' || jenis === 'asean', I8 = W.MyPolitikI18n, eng = I8 && I8.getLanguage && I8.getLanguage() === 'EN'; var me = W.NusaPejabat3D.data(p).m.saya, jan = /^p/i.test(String((p.demografik && p.demografik.jantina) || p.jantina || 'L')), w = W.NusaPejabat3D.WARNA && W.NusaPejabat3D.WARNA[p.parti], bukan = /^(DAP|MCA|MIC|PPP|SUPP|LDP|PSM|UPKO|PBRS|PBS|PRS|PDP)$/.test(p.parti || ''), I = W.MyPolitikParti;
          var o = { sorak: kosong.sorak, giliran: kosong.giliran || 0 };
          en = (pentas ? E.buatPentas : E.buatMini)({ ketik: function (i) { if (api.ketik) { api.ketik(i); } }, teks: eng ? { debat: 'CANDIDATE DEBATE', anda: 'YOU', lawan: 'RIVAL', sidang: 'ASEAN SUMMIT' } : null, kanvas: q('canvas'), bekas: q('.mg-pentas'), saya: { jan: jan, tudung: me.tudung, rambut: me.rambut, panjang: me.panjang, kulit: me.kulit, songkok: !jan && !bukan }, warna: p.partiSendiri && p.partiSendiri.warna || (w && w[0]) || '#C8102E', logo: I ? I.info(p.parti || 'UMNO').nama : p.parti,
            perlahan: function () { if (!api.uji && en) { en.mati(); en = null; } }, hilang: function () { if (en) { en.mati(); en = null; } } });
          if (pentas) { en.pasang(jenis === 'asean' ? 'sidang' : 'debat', api.data); } else { en.pasang(jenis); } if (api.pasang) { api.pasang(en); } Object.assign(en.st, o); api.semasa = en;
        }).catch(function () { /* latar biasa */ });
      }
    });
  }
  function mulaKad(ket, bBuka, langkau) { return '<h3>' + bBuka[0] + '</h3><p>' + ket + '</p><div class="mg-g2">' + btn('mula', bBuka[1], 'btn--gold') + (langkau ? btn('langkau', '⏭️ Langkau', 'btn--ghost', langkau) : '') + '</div>'; }
  function tamatKad(t, l) { buih(''); bawah('<h3>' + t + '</h3>' + kv(l) + btn('siap', 'Teruskan', 'btn--gold')); var b = q('.mg-bawah .btn'); if (b) { b.focus({ preventScroll: true }); } }

  /* ---------- 🎤 ---------- */
  function pidato() {
    var g = { r: 0, s: 0, main: false, rng: S.rngBerbenih(S.loadPlayer().id + '|pidato|' + S.loadPlayer().tahun) };
    function tatas() { atas([['Ayat', per(Math.min(3, g.r + 1), 3)], ['Sorakan', Math.round(g.s / 9 * 100) + '%', g.s / 9 * 100]]); }
    function pus() {
      g.z = G.zon(g.rng, g.r); tatas(); var z = g.z; bawah('<h3>' + G.AYAT[g.r] + '</h3><p>Sebut ketika penanda berada di kawasan hijau.</p><div class="mg-jr" aria-hidden="true"><u style="left:' + (z.kiri - z.tepi) + '%;width:' + (z.lebar + z.tepi * 2) + '%"></u><s style="left:' + z.kiri + '%;width:' + z.lebar + '%"></s><i></i></div>' + btn('sebut', '📣 Sebut', 'btn--gold'));
      g.hidup = true; var t0 = W.performance.now(), n = ++bil; (function gerak() { if (!g.hidup || !el || n !== bil) { return; } var u = ((W.performance.now() - t0) / (1500 - g.r * 280)) % 2; g.x = u < 1 ? u * 100 : 200 - u * 100; var i = q('.mg-jr i'); if (i) { i.style.left = g.x + '%'; } W.requestAnimationFrame(gerak); })();
    }
    return buka('pidato', 'Pidato Calon', function () { tatas(); bawah(mulaKad('Tiga ayat. Lebih tepat, lebih kuat sorakan dewan.', ['🎤 Pidato Calon', '🎤 Naik ke pentas'], 'Mata kempen +' + G.mataPidato(null))); }, function (a, habis) {
      if (a === 'mula') { g.main = true; pus(); } else if (a === 'langkau') { habis(null); } else if (a === 'siap') { habis(g.s); }
      else if (a === 'sebut' && g.hidup) {
        g.hidup = false; var n = G.nilaiSebut(api.uji && api.x != null ? g.z.kiri + 1 : g.x, g.z); g.s += n; sorak(n / 3); tatas(); bawah('<h3>' + ['', '😶 Dewan senyap', '👏 Tepukan sopan', '🔥 Dewan bergema!'][n] + '</h3><p>Sorakan +' + Math.round(n / 9 * 100) + '%</p>'); g.r++;
        nanti(function () { if (g.r < 3) { pus(); } else { tamatKad(g.s >= 8 ? '🔥 Pidato hebat' : g.s >= 5 ? '👏 Pidato baik' : '😶 Pidato hambar', [['Sorakan', Math.round(g.s / 9 * 100) + '%'], ['Mata kempen', '+' + G.mataPidato(g.s)]]); } }, 1500);
      }
    }, function () { return g.main ? Math.max(3, g.s) : undefined; });
  }
  /* ---------- 🤝 ---------- */
  function baris(kali) {
    var L = G.soalan(S.loadPlayer(), kali), g = { i: 0, b: 0, main: false }, had = G.CONFIG.BARIS.masa;
    function pus() {
      if (en) { en.A.idx = g.i; en.A.geser = g.i ? 0 : 1; en.minta(); } buih('“' + L[g.i].teks + '”'); var t0 = W.performance.now(); g.buka = true;
      function pap() { var m = Math.max(0, had - (W.performance.now() - t0) / 1000); atas([['Perwakilan', per(g.i + 1, L.length)], ['Masa', Math.ceil(m) + ' <span>saat</span>', m / had * 100, m < 2.5 ? 'is-merah' : 'is-kuning'], ['Disantuni', g.b]]); return m; } pap();
      bawah('<h3>Apa jawapan anda?</h3><div class="mg-g3">' + G.JAWAB.map(function (x, i) { return btn('j:' + i, x[0] + ' <span>' + x[1] + '</span>'); }).join('') + '</div>');
      var n = bil, iv = W.setInterval(function () { if (n !== bil || !el || !g.buka) { W.clearInterval(iv); return; } if (pap() <= 0) { W.clearInterval(iv); jawab(-1); } }, 250); jam.push(iv);
    }
    function jawab(i) {
      if (!g.buka) { return; } g.buka = false; var ok = i === L[g.i].betul; if (ok) { g.b++; sorak(0.45); } buih(ok ? '“Terima kasih. Itu yang kami mahu dengar.”' : i < 0 ? '“Tak apalah, mungkin lain kali.”' : '“Bukan itu yang saya tanya.”');
      bawah('<h3>' + (ok ? '✅ Tepat' : '❌ Kurang sesuai') + '</h3><p>' + (ok ? 'Sokongan perwakilan +1.' : 'Tiada tambahan sokongan.') + '</p>'); g.i++;
      nanti(function () { if (g.i < L.length) { pus(); } else { tamatKad(g.b >= 4 ? '🤝 Perwakilan berpuas hati' : '🙂 Sesi selesai', [['Disantuni', per(g.b, L.length)], ['Sokongan perwakilan', '+' + g.b]]); } }, 1500);
    }
    return buka('baris', 'Santuni Perwakilan', function () { atas([['Perwakilan', per(1, L.length)]]); bawah(mulaKad('Setiap perwakilan ada satu isu. Pilih jawapan yang sesuai sebelum masa tamat.', ['🤝 Santuni Perwakilan', '🤝 Mula bersalam'], 'Sokongan perwakilan +' + G.CONFIG.BARIS.purata)); }, function (a, habis) {
      if (a === 'mula') { g.main = true; pus(); } else if (a === 'langkau') { habis(null); } else if (a === 'siap') { habis(g.b); } else if (/^j:/.test(a)) { jawab(Number(a.slice(2))); }
    }, function () { return g.main ? g.b : undefined; });
  }
  /* ---------- 🗳️ ---------- */
  function kira(k) {
    var d = G.dataKira(k), mati = false; try { mati = W.localStorage.getItem('nusa-gelaran-3d') === '0'; } catch (e) { /* abai */ } if (!d || mati) { return Promise.resolve(false); }
    function undi(f) { return '<h3>' + (f < 1 ? 'Mengira undi…' : d.menang ? '🎉 Anda menang!' : '😔 Anda kalah') + '</h3>' + d.calon.map(function (c) { return '<div class="mg-kv' + (c.pemain ? ' is-anda' : '') + '"><span>' + (c.pemain ? '<span>Anda</span>' : nm(c.nama)) + '</span><b data-i18n-skip>' + Math.round(c.undi * f).toLocaleString('en') + '</b></div>'; }).join(''); }
    function akhir() { henti(); st().nilai = 1; if (en) { en.minta(); } if (d.menang) { sorak(1); } bawah(undi(1) + btn('siap', 'Teruskan', 'btn--gold')); var b = q('.mg-bawah .btn'); if (b) { b.focus({ preventScroll: true }); } }
    api.pasang = function (e) { e.st.tinggi = d.tinggi; e.st.juara = d.juara; e.minta(); };
    return buka('kira', 'Malam Kira Undi', function () { kosong.nilai = 0; atas([['Jawatan', esc(d.jawatan)]]); bawah('<h3>Peti undi sudah sampai</h3><div class="mg-g2">' + btn('mula', '🗳️ Mula mengira', 'btn--gold') + btn('siap', '⏭️ Langkau') + '</div>'); }, function (a, habis) {
      if (a === 'siap') { habis(true); } else if (a === 'langsung') { akhir(); }
      else if (a === 'mula') { var t0 = W.performance.now(), n = ++bil, masa = api.uji ? 400 : 6500; bawah('<div class="mg-ku">' + undi(0) + '</div>' + btn('langsung', '⏭️ Terus ke keputusan')); (function gerak() { if (!el || n !== bil) { return; } var f = Math.min(1, (W.performance.now() - t0) / masa), e = f * f * (3 - 2 * f); st().nilai = f; if (f < 1) { q('.mg-ku').innerHTML = undi(e * 0.999); W.requestAnimationFrame(gerak); } else { akhir(); } })(); }
    }, function () { return true; }).then(function (v) { api.pasang = null; return v; });
  }
  /* ---------- 🏠 ---------- */
  function pengerusi(lvl) {
    var L = G.giliran(S.loadPlayer(), lvl), C = G.CONFIG.CAWANGAN, g = { r: 0, h: C.suhu, s: 0, main: false }, KR = [[1, 5, 12], [3, 7, 10], [0, 6, 13], [4, 8, 11]];
    function tatas() { atas([['Giliran', per(Math.min(C.giliran, g.r + 1), C.giliran)], ['Suasana', '<span>' + (g.h > 75 ? 'Panas' : g.h > 50 ? 'Hangat' : 'Tenang') + '</span>', g.h, g.h > 75 ? 'is-merah' : g.h > 50 ? 'is-kuning' : ''], ['Suara ahli', g.s]]); st().panas = Math.max(0, (g.h - 50) / 50); }
    function pus() { if (en) { en.A.angkat = KR[g.r % 4]; } tatas(); bawah('<h3>Siapa boleh bercakap?</h3><div class="mg-g1">' + L[g.r].map(function (x, i) { return btn('o:' + i, x.ikon + ' <span>' + x.nama + '</span>', '', x.isu); }).join('') + '</div>'); }
    return buka('cawangan', 'Pengerusi Mesyuarat', function () { tatas(); bawah(mulaKad('Pilih siapa bercakap. Dengar kritikan, tetapi jangan biarkan suasana terlalu panas.', ['🏠 Pengerusi Mesyuarat', '🔨 Buka sesi'], 'Hasil purata')); }, function (a, habis) {
      if (a === 'mula') { g.main = true; pus(); } else if (a === 'langkau') { habis(null); } else if (a === 'siap') { habis([g.s, g.h]); }
      else if (/^o:/.test(a)) {
        var x = L[g.r][Number(a.slice(2))]; g.h = Math.max(0, Math.min(100, g.h + x.suhu)); g.s += x.suara; g.r++; tatas(); bawah('<h3><span>' + x.nama + '</span> <span>bercakap</span></h3><p>' + (x.suhu > 8 ? 'Suasana makin panas, tetapi ahli rasa didengari.' : x.suhu < 0 ? 'Suasana kembali tenang.' : 'Ahli mengangguk setuju.') + '</p>');
        nanti(function () { if (g.h < C.had && g.r < C.giliran) { pus(); return; } var h = G.hasilPengerusi(g.s, g.h); tamatKad(h.gagal ? '💥 Mesyuarat ditangguhkan' : g.s >= C.suara ? '✅ Ahli rasa didengari' : '🙂 Mesyuarat selesai', [['Suara ahli', g.s], ['Akar Umbi', (h.akar >= 0 ? '+' : '') + h.akar], ['Reputasi', (h.rep >= 0 ? '+' : '') + h.rep]]); }, 1700);
      }
    }, function () { return g.main ? [g.s, g.h] : undefined; });
  }
  /* ---------- ⚔️ ---------- */
  function debat(usulId) {
    var L = G.lawanDebat(S.loadPlayer(), usulId), g = { r: 0, n: 0, main: false }; function gy(i) { return G.GAYA[i][0] + ' <span>' + G.GAYA[i][1] + '</span>'; }
    function tatas() { atas([['Pusingan', per(Math.min(3, g.r + 1), 3)], ['Sokongan dewan', Math.round(50 + g.n / 2) + '%', 50 + g.n / 2, g.n < 0 ? 'is-merah' : '']]); st().nilai = g.n; }
    function pus() { var x = L[g.r]; st().giliran = 2; buih(''); tatas(); bawah('<h3><span>Lawan nampaknya akan guna</span> ' + gy(x.jangka) + '</h3><p>Pilih balasan anda. Lawan boleh berubah fikiran.</p><div class="mg-g3">' + G.GAYA.map(function (y, i) { return btn('g:' + i, gy(i)); }).join('') + '</div>'); if (en) { en.minta(); } }
    return buka('debat', 'Perbahasan Usul', function () { tatas(); bawah(mulaKad('Fakta menewaskan Emosi. Emosi menewaskan Serangan. Serangan menewaskan Fakta.', ['⚔️ Perbahasan Usul', '⚔️ Mula berbahas'], 'Pengaruh +' + G.bonusDebat(null))); }, function (a, habis) {
      if (a === 'mula') { g.main = true; pus(); } else if (a === 'langkau') { habis(null); } else if (a === 'siap') { habis(g.n); }
      else if (/^g:/.test(a)) {
        var i = Number(a.slice(2)), x = L[g.r], m = G.banding(i, x.lawan); g.n += G.mataDebat(m); g.r++; st().giliran = 1; sorak(m > 0 ? 0.9 : m < 0 ? 0.5 : 0.2); buih(x.ucap, true); tatas();
        bawah('<h3>' + (m > 0 ? '✅ Hujah anda menang' : m < 0 ? '❌ Lawan lebih meyakinkan' : '➖ Seimbang') + '</h3><p>' + gy(i) + ' <span>lawan</span> ' + gy(x.lawan) + '</p>');
        nanti(function () { st().giliran = 0; if (g.r < 3) { pus(); } else { var b = G.bonusDebat(g.n); tamatKad(g.n > 20 ? '🏆 Dewan menyokong anda' : g.n >= 0 ? '🙂 Dewan berbelah bahagi' : '😓 Dewan menolak', [['Sokongan dewan', Math.round(50 + g.n / 2) + '%'], ['Pengaruh', (b >= 0 ? '+' : '') + b]]); } }, 1900);
      }
    }, function () { return g.main ? g.n : undefined; });
  }
  /* ---------- 🏟️ ---------- */
  function pau(usulId, asas) {
    var B = G.blokPAU(S.loadPlayer(), usulId, asas), g = { r: G.CONFIG.PAU.pujuk, main: false }; function ya() { return B.filter(function (b) { return b.st === 1; }).length; }
    function pap() { if (en) { B.forEach(function (b, i) { en.A.blok[i].st = b.st; }); en.minta(); } }
    function lukis() {
      pap(); atas([['Pujukan', '<span>' + g.r + ' tinggal</span>'], ['Blok menyokong', per(ya(), 6), ya() / 6 * 100, ya() > 3 ? '' : 'is-kuning']]);
      bawah('<h3>' + (g.r ? 'Pilih blok untuk dipujuk' : 'Masa untuk mengundi') + '</h3><p>' + (g.r ? 'Peratus ialah peluang blok itu bertukar.' : 'Usul lulus jika lebih tiga blok menyokong.') + '</p><div class="mg-g3">' + B.map(function (b, i) { return btn('b:' + i, (b.st === 1 ? '🟢' : b.st === 2 ? '🔴' : '⚪') + ' <span>' + b.nama + '</span>', '', b.st === 1 ? 'menyokong' : b.cuba ? 'menolak' : Math.round(b.peluang * 100) + '%', b.st === 1 || b.cuba || !g.r); }).join('') + '</div>' + btn('undi', '✋ Angkat tangan', 'btn--gold'));
    }
    api.pasang = function () { pap(); };
    return buka('pau', 'Undi Usul', function () { lukis(); }, function (a, habis) {
      if (a === 'siap') { habis(ya()); }
      else if (a === 'undi') { g.main = true; st().undi = 1; var n = ya(); sorak(n > 3 ? 1 : 0.2); bawah('<h3>Mengira tangan…</h3>'); nanti(function () { tamatKad(n > 3 ? '✅ Usul lulus' : '❌ Usul ditolak', [['Blok menyokong', per(n, 6)]]); }, 2200); }
      else if (/^b:/.test(a) && g.r) { var b = B[Number(a.slice(2))]; if (b.st === 1 || b.cuba) { return; } g.main = true; g.r--; b.cuba = true; if (G.pujuk(b)) { b.st = 1; sorak(0.5); } lukis(); }
    }, function () { return g.main ? ya() : undefined; }).then(function (v) { api.pasang = null; return v; });
  }
  /* ---------- 📺 debat calon di TV (v16.48) ---------- */
  function kamera(L, k) { var b = q('.mg-kam'); if (!b) { b = D.createElement('div'); b.className = 'mg-kam'; b.setAttribute('role', 'group'); b.setAttribute('aria-label', 'Sudut pandangan'); el.appendChild(b); } b.innerHTML = L.map(function (x) { return '<button type="button" class="btn btn--sm" data-mg="kam:' + x[0] + '" aria-pressed="' + (x[0] === k) + '">' + x[1] + '</button>'; }).join(''); }
  function pandang(k, i) { if (!el) { return; } if (en && en.pandang) { en.pandang(k, i); } Array.prototype.forEach.call(el.querySelectorAll('.mg-kam button'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mg') === 'kam:' + k)); }); }
  function debatTV(kaw, kunci) {
    var L = G.topikTV(S.loadPlayer(), kaw, kunci), J = G.TV_JENIS, g = { r: 0, u: 50, pil: [], main: false }, iv = 0;
    function tatas() { var u = Math.round(g.u); atas([['Pusingan', per(Math.min(3, g.r + 1), 3)], ['Undian penonton', '<span>Anda</span> <span data-i18n-skip>' + u + '%</span>', u, 'is-dua']]); }
    function pus() { var t = L[g.r]; tatas(); if (en) { en.cakap(1); } pandang('lawan'); buih('“' + t.l + '”'); bawah('<h3>' + t.t + '</h3><p>👀 <span>' + t.p + '</span></p><div class="mg-g1">' + ['fakta', 'rakyat', 'serang'].map(function (k) { return btn('j:' + k, J[k][0] + ' <span>' + J[k][1] + '</span>', '', J[k][2]); }).join('') + '</div>'); }
    function ucap(k) {
      g.k = k; g.x = 0; g.hidup = true; if (en) { en.cakap(0); } pandang('anda'); buih('“' + L[g.r].j[k] + '”'); bawah('<h3>Tamatkan ucapan tepat pada masanya</h3><div class="mg-jr" aria-hidden="true"><u style="left:55%;width:33%"></u><s style="left:66%;width:13%"></s><i></i></div>' + btn('henti', '🔔 Tamat!', 'btn--gold'));
      var t0 = W.performance.now(), n = ++bil; (function gerak() { if (!g.hidup || !el || n !== bil) { return; } g.x = Math.min(100, (W.performance.now() - t0) / 42); var i = q('.mg-jr i'); if (i) { i.style.left = g.x + '%'; } if (g.x >= 100) { henti3(); return; } W.requestAnimationFrame(gerak); })();
    }
    function henti3() {
      if (!g.hidup) { return; } g.hidup = false; var t = L[g.r], x = api.uji && api.x != null ? 72 : g.x, m = G.mataTV(t, g.k, x), a = g.u, b = G.undiTV(a, m), ok = t.k === g.k, w = G.masaTV(x); g.u = b; g.pil.push(g.k); g.r++;
      if (en) { for (var i = 1; i <= 8; i++) { en.undi(a + (b - a) * i / 8 + (i % 2 ? 0.8 : -0.8)); } en.cakap(-1); if (m > 4) { en.sorak(); } } if (m > 4) { bunyi(); } buih(''); pandang(m > 4 ? 'penonton' : 'lebar'); tatas();
      bawah('<h3>' + (m > 4 ? '👏 Penonton bertepuk tangan!' : m >= 0 ? '😐 Sambutan biasa' : '😬 Penonton tidak berpuas hati') + '</h3>' + kv([['Balasan', ok ? 'Tepat' : 'Kurang sesuai'], ['Masa', w === 2 ? 'Tepat' : w === 1 ? 'Cukup masa' : x < 55 ? 'Terlalu cepat' : 'Terpotong loceng']]) + btn(g.r < 3 ? 'lagi' : 'tutupTV', g.r < 3 ? 'Topik seterusnya' : 'Lihat keputusan', 'btn--gold'));
    }
    function hasil() { var c = {}, k = 'fakta', mk = 0; g.pil.forEach(function (x) { c[x] = (c[x] || 0) + 1; if (c[x] >= mk) { mk = c[x]; k = x; } }); return g.pil.length ? { k: k, nilai: G.nilaiTV(g.u) } : undefined; }
    return buka('tv', 'Debat calon di TV', function () { kamera([['lebar', 'Studio'], ['anda', 'Anda'], ['lawan', 'Lawan'], ['penonton', 'Penonton']], 'lebar'); tatas(); bawah('<h3>🎙️ Debat Calon: siaran langsung</h3><p>Tiga topik. Dengar hujah lawan, pilih balasan yang sesuai, kemudian tamatkan ucapan sebelum loceng.</p>' + btn('mula', 'Mula debat', 'btn--gold')); }, function (a, habis) {
      if (a === 'mula' || a === 'lagi') { g.main = true; pus(); } else if (/^kam:/.test(a)) { pandang(a.slice(4)); } else if (/^j:/.test(a)) { ucap(a.slice(2)); } else if (a === 'henti') { henti3(); }
      else if (a === 'tutupTV') { pandang('lebar'); if (en && g.u > 55) { en.sorak(); } tamatKad(g.u >= 62 ? '🏆 Anda menguasai pentas!' : g.u >= 50 ? '🤝 Debat yang seimbang' : '📉 Lawan lebih menonjol', [['Undian penonton', Math.round(g.u) + '%']]); } else if (a === 'siap') { habis(hasil()); }
    }, function () { return hasil(); });
  }
  /* ---------- 🌏 Sidang Kemuncak ASEAN (v16.48) ---------- */
  function sidang(ag) {
    var m = G.sidangMula(S.loadPlayer(), ag.id, ag.peluang / 100), A = G.ASEAN, main = false, pil = 0, LB = { setuju: '🟢 <span>Setuju</span>', ragu: '🟡 <span>Ragu-ragu</span>', bantah: '🔴 <span>Membantah</span>' };
    function tatas() { var n = G.sidangKira(m); atas([['Langkah', '<span>' + m.langkah + ' tinggal</span>'], ['Negara bersetuju', per(n, 10), n * 10]]); }
    function papan(msj) {
      tatas(); buih(''); pandang('lebar'); if (main && (!m.langkah || G.sidangKira(m) === 10)) { akhir(); return; } main = true;
      bawah('<h3>' + ag.ikon + ' <span>' + ag.nama + '</span></h3><p>' + (msj || 'Pilih negara yang belum bersetuju dan dengar kebimbangannya.') + '</p><div class="mg-cip">' + m.g.map(function (x, i) { return i && x.s !== 'setuju' ? btn('n:' + i, (x.s === 'ragu' ? '🟡' : '🔴') + ' <span>' + x.n + '</span>') : ''; }).join('') + '</div><div class="mg-g2">' + btn('rehat', '☕ Rehat minum teh', '', 'Pujuk 2 negara ragu-ragu', m.rehat) + btn('longgar', '✂️ Longgarkan teks', '', 'Semua yang ragu setuju, kesan separuh', m.longgar) + '</div>');
    }
    function negara(i) { var x = m.g[i]; if (!x || !main || !i || x.s === 'setuju' || !m.langkah || q('[data-mg="siap"]')) { return; } pil = i; pandang('negara', i); buih('“' + A.BIMBANG[x.b].t[x.j] + '”'); bawah('<h3><span>' + x.n + '</span> <small>' + LB[x.s] + '</small></h3><p>Apa tawaran anda?</p><div class="mg-g1">' + Object.keys(A.TAWAR).map(function (k) { return btn('tw:' + k, A.TAWAR[k][0] + ' <span>' + A.TAWAR[k][1] + '</span>'); }).join('') + '</div>' + btn('balik', '↩️ Pilih negara lain')); }
    function akhir() { var r = G.sidangAras(m), n = G.sidangKira(m); if (r) { bunyi(); } pandang('kerusi'); tamatKad(n === 10 ? (m.longgar ? '✍️ Dimeterai dengan teks longgar' : '🏆 Deklarasi bersama dimeterai!') : r ? '✍️ Dimeterai dengan pengecualian' : '📄 Kenyataan Pengerusi sahaja', [['Negara bersetuju', per(n, 10)], ['Kesan perjanjian', r === 2 ? 'Penuh' : r ? 'Separuh' : 'Tiada']]); }
    api.data = { negara: m.g }; api.ketik = negara; api.pasang = function (e) { m.g.forEach(function (x, i) { if (i) { e.status(i, x.s); } }); };
    return buka('asean', 'Sidang Kemuncak ASEAN', function () { kamera([['lebar', 'Seluruh dewan'], ['kerusi', 'Kerusi anda'], ['negara', 'Negara']], 'lebar'); tatas(); bawah('<h3>🌏 Sidang Kemuncak ASEAN</h3><p><span>Anda membawa agenda:</span> ' + ag.ikon + ' <span>' + ag.nama + '</span>. <span>Semua negara perlu bersetuju.</span></p><div class="mg-g2">' + btn('mula', 'Buka sidang', 'btn--gold') + btn('langkau', '⏭️ Langkau', 'btn--ghost', 'Peluang ' + ag.peluang + '%') + '</div>'); }, function (a, habis) {
      if (a === 'mula' || a === 'balik') { papan(); } else if (a === 'langkau') { habis(null); } else if (a === 'siap') { habis(G.sidangAras(m)); } else if (a === 'kam:negara') { if (pil) { pandang('negara', pil); } } else if (/^kam:/.test(a)) { pandang(a.slice(4)); } else if (/^n:/.test(a)) { negara(Number(a.slice(2))); }
      else if (/^tw:/.test(a)) { var x = m.g[pil], ok = G.sidangTawar(m, pil, a.slice(3)); if (ok === null) { return; } if (en) { en.status(pil, x.s); } sorak(ok ? 0.5 : 0); papan(ok ? '✅ <span>' + x.n + '</span> <span>kini bersetuju.</span>' : '❌ <span>' + x.n + '</span> <span>belum yakin. Tawaran itu tidak menjawab kebimbangannya.</span>'); }
      else if (a === 'rehat' || a === 'longgar') { var l = a === 'rehat' ? G.sidangRehat(m) : G.sidangLonggar(m); if (!l) { return; } if (en) { l.forEach(function (i) { en.status(i, 'setuju'); }); } papan(a === 'rehat' ? '☕ <span>' + l.length + ' negara bersetuju semasa berbual santai.</span>' : '✂️ <span>Teks dilonggarkan. Kesan perjanjian kini separuh.</span>'); }
    }, function () { return main && m.langkah < A.langkah ? G.sidangAras(m) : undefined; }).then(function (v) { api.pasang = api.data = api.ketik = null; return v; });
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-mini]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-mini').split(':'), U = W.NusaUI || {}; if (a[0] !== 'pengerusi') { return; }
    var v = await pengerusi(a[1]); if (v === undefined) { return; } var r = v ? G.pengerusikan(a[1], v[0], v[1]) : G.pengerusikan(a[1], null); if (W.MyPolitikUndo) { W.MyPolitikUndo.rawak(); }
    if (U.toast) { U.toast(r.ok ? r.mesej : r.ralat, r.ok && !r.gagal ? 'ok' : 'ralat'); } if (U.render) { U.render(); }
  });
  /** Butang pengerusi dalam mesyuarat yang sedang berjalan (js/app.js panelMesyuarat). */
  function kadPengerusi(p, lvl) { return G.semakPengerusi(p, lvl) === '' ? '<div class="banner banner--gold" style="margin-top:10px"><strong>🏠 Anda Pengerusi</strong><span>Dengar suara ahli sebelum usul dibahas.</span> <button type="button" class="btn btn--sm btn--gold" data-mini="pengerusi:' + lvl + '">Buka sesi</button></div>' : ''; }
  var css = D.createElement('style');
  css.textContent = '.mg{position:fixed;inset:0;z-index:410;background:#2a2440;color:#111;overflow:hidden}.mg-pentas,.mg-pentas canvas{position:absolute;inset:0;width:100%;height:100%;display:block}.mg-atas{position:absolute;left:12px;right:64px;top:calc(12px + env(safe-area-inset-top));display:flex;gap:7px;max-width:520px;margin:0 auto}.mg-atas>div{flex:1;min-width:0;background:rgba(17,17,17,.9);color:#fff;border-radius:10px;padding:6px 10px;font-size:.8rem;font-weight:700}.mg-atas b{display:block;font-size:.95rem;color:#FFE45C;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mg-bar{display:block;height:8px;border-radius:5px;background:#555;overflow:hidden;margin-top:4px}.mg-bar i{display:block;height:100%;background:#22b463;transition:width .3s}.mg-bar.is-kuning i{background:#F2B705}.mg-bar.is-merah i{background:#e0364c}' +
    '.mg-x{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top));min-width:44px;min-height:44px;background:#fff;color:#111}.mg-bawah{position:absolute;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));max-width:520px;margin:0 auto;background:#fff;color:#111;border:3px solid #111;border-radius:14px;box-shadow:4px 4px 0 #111;padding:12px 13px}.mg-bawah h3{margin:0 0 4px;font-size:1.08rem;line-height:1.3;color:#111}.mg-bawah p{margin:0 0 10px;font-size:.92rem;color:#333}.mg-bawah .btn{width:100%;min-height:46px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:7px 8px;line-height:1.25;white-space:normal;text-align:center;font-size:.92rem;color:#111}.mg-bawah .btn small{font-weight:500;font-size:.78rem}.mg-g2{display:grid;grid-template-columns:1fr 1fr;gap:9px}.mg-g3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:9px}.mg-g1{display:grid;gap:7px}.mg-g1 .btn{align-items:flex-start!important;text-align:left}' +
    '.mg-kam{position:absolute;left:12px;right:12px;top:calc(76px + env(safe-area-inset-top));max-width:520px;margin:0 auto;display:flex;gap:5px}.mg-kam .btn{flex:1;min-width:0;min-height:36px;padding:4px 6px;font-size:.8rem;background:#fff;color:#111;border:2px solid #111;box-shadow:none}.mg-kam .btn[aria-pressed=true]{background:#111;color:#FFE45C}.mg-tv .mg-buih,.mg-asean .mg-buih{top:calc(126px + env(safe-area-inset-top))}.mg-bar.is-dua{background:#0b6a4f}.mg-bar.is-dua i{background:#d7263d}.mg-cip{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 9px}.mg-bawah .mg-cip .btn{width:auto;min-height:40px;padding:5px 10px}@media(min-width:900px){.mg-tv .mg-bawah,.mg-asean .mg-bawah{left:auto;right:24px;width:430px}}' +
    '.mg-kv{display:flex;justify-content:space-between;gap:10px;border-bottom:1.5px dashed #bbb;padding:6px 0;font-size:.95rem}.mg-kv.is-anda{background:#fff3b0}.mg-kv+.btn{margin-top:10px}.mg-buih{position:absolute;left:50%;top:21%;transform:translateX(-50%);width:max-content;max-width:76%;background:#fff;color:#111;border:3px solid #111;border-radius:14px;padding:8px 13px;font-weight:700;font-size:.95rem;text-align:center}.mg-buih:after{content:"";position:absolute;left:50%;bottom:-11px;width:16px;height:16px;background:#fff;border:solid #111;border-width:0 3px 3px 0;transform:translateX(-50%) rotate(45deg)}.mg-buih.is-kanan{left:auto;right:12px;top:26%;transform:none;max-width:54%}.mg-buih[hidden]{display:none}.mg-jr{position:relative;height:34px;border:2.5px solid #111;border-radius:9px;background:#f3c6cb;overflow:hidden;margin:0 0 10px}.mg-jr u,.mg-jr s{position:absolute;top:0;bottom:0;background:#ffe08a}.mg-jr s{background:#22b463}.mg-jr i{position:absolute;top:-2px;bottom:-2px;width:6px;margin-left:-3px;background:#111}';
  /* v16.91 (Threads): mod gelap menjadikan butang hitam bertulisan hitam; panel babak ini sentiasa cerah */
  css.textContent += 'html[data-tema][data-skema] .mg .btn--ghost,html[data-tema][data-skema] .mg .btn:not([class*="btn--p"]):not(.btn--gold){background:#fff;color:#111;border-color:#111;--garis:#111}html[data-tema][data-skema] .mg .mg-kam .btn[aria-pressed=true]{background:#111;color:#FFE45C}html[data-tema][data-skema] .mg .btn small{color:#333}';
  D.head.appendChild(css);
  var api = { guna: guna, kadPengerusi: kadPengerusi, pidato: pidato, baris: baris, kira: kira, pengerusi: pengerusi, debat: debat, pau: pau, debatTV: debatTV, sidang: sidang, uji: false, x: null, semasa: null, pasang: null }; W.NusaMini3D = api;
})(window);
/* js/dewan-rakyat.js */
;/* ==========================================================================
   Nusa Politik — js/dewan-rakyat.js   (v14.35, maklum balas baris 60 dan 62, mockup dipersetujui)
   Dewan Rakyat Fasa 1 (ikut model Dewan Negara js/senat.js):
     1. Perbahasan: setiap bulan sidang (3, 7, 10) satu RUU dibahas (RUU yang dibentang anda, Bajet pada bulan 10, atau RUU berbenih);
        satu ucapan bagi setiap RUU: Sokong dengan fakta / Cadang pindaan / Bangkang keras. Bulan 3: Ucapan Terima Kasih atas Titah Diraja.
     2. Jawatankuasa Pilihan Khas (5, termasuk PAC): Ahli Parlimen bukan menteri menyertai satu JPK setiap penggal Parlimen; tugas bulanan;
        Pengerusi melalui lobi (PAC: pembangkang; JPK lain: kerajaan).
     3. Speaker / Timbalan Speaker: lobi PM dalam 3 bulan pertama penggal Parlimen (parti dalam kerajaan, IP 2,000+, Integriti 60+, bukan menteri);
        meter Kewibawaan Dewan, keputusan berkecuali bulan sidang, satu tugas sebulan, elaun; Kewibawaan < 30 = usul pecat; penggal tamat apabila Parlimen dibubar.
   State: p.dr = { bahas:{kunci:true}, titah:tahun, jpk:{id, penggal, tugasBulan, pengerusi, lobiPenggal}, speaker:{jawatan, penggal, kewibawaan, tugasBulan, isu, mula}, lobiSpeaker:penggal, sejarah:[] }
   ANDAIAN: semua nilai ialah anggaran permainan, bukan data Parlimen sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikDewanRakyat = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function DW() { return modul('MyPolitikDewan', 'dewan.js'); }
  function INT() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = {
    SESI: [3, 7, 10],
    BAHAS: {
      sokong: { ikon: '👍', nama: 'Sokong dengan fakta', ap: 1, ip: 6 },
      pindaan: { ikon: '✏️', nama: 'Cadang pindaan', ap: 2, ip: 8, peluang: 0.4, reputasi: 3 },
      bangkang: { ikon: '🔥', nama: 'Bangkang keras', ap: 1, akar: 3, whip: 5 }
    },
    TITAH: { ip: 5 },
    SOALAN: {                                                                       // v14.62: Soalan Lisan Ahli Parlimen (bukan menteri), sekali setiap bulan sidang
      kawasan: { ikon: '🏘️', nama: 'Isu kawasan', huraian: 'jalan, banjir, klinik di kerusi anda', ap: 1, akar: 3 },
      nasional: { ikon: '🇲🇾', nama: 'Isu nasional', huraian: 'kos sara hidup, pendidikan', ap: 1, ip: 6, imej: 2 },
      pedas: { ikon: '🔥', nama: 'Soalan pedas kepada Menteri', ap: 1, pembangkang: { ip: 10, imej: 3 }, kerajaan: { ip: 4, whip: 3 } }
    },
    JPK: [
      { id: 'pac', ikon: '💼', nama: 'Kira-Kira Wang Negara (PAC)', pengerusi: 'pembangkang' },
      { id: 'pertahanan', ikon: '🛡️', nama: 'Pertahanan dan Hal Ehwal Dalam Negeri', pengerusi: 'kerajaan' },
      { id: 'ekonomi', ikon: '📈', nama: 'Ekonomi dan Kewangan', pengerusi: 'kerajaan' },
      { id: 'kesihatan', ikon: '🏥', nama: 'Kesihatan dan Kebajikan', pengerusi: 'kerajaan' },
      { id: 'hak', ikon: '⚖️', nama: 'Hak Asasi dan Pilihan Raya', pengerusi: 'kerajaan' }
    ],
    TUGAS_JPK: { ap: 2, ip: 6, reputasi: 1, pacPeluang: 0.5, pacAkar: 4, pacHubungan: 3, pacIntegriti: 2 },
    LOBI_JPK: { ap: 3, asas: 0.15, ipFaktor: 0.00008, maks: 0.6, ip: 10, elaun: 1000 },
    SPEAKER: { speaker: { nama: 'Speaker Dewan Rakyat', ap: 3, myr: 5000, peluang: 0.15, elaun: 6000 }, timbalan: { nama: 'Timbalan Speaker Dewan Rakyat', ap: 2, myr: 3000, peluang: 0.35, elaun: 4000 } },
    SYARAT_SPEAKER: { ip: 2000, integriti: 60, bulanBuka: 3 },
    KEWIBAWAAN_AWAL: 60, KEWIBAWAAN_PECAT: 30,
    TUGAS_SPEAKER: {
      pengerusi: { ikon: '🔔', nama: 'Pengerusikan sidang', ap: 2, ip: 10, kewibawaan: 3 },
      lawatan: { ikon: '✈️', nama: 'Lawatan parlimen luar negara', ap: 3, myr: 3000, reputasi: 2 },
      pemilih: { ikon: '📋', nama: 'Mesyuarat Jawatankuasa Pemilih', ap: 1, ip: 5 }
    },
    ISU_SPEAKER: [
      { id: 'tergempar', ikon: '🔔', nama: 'Usul tergempar pembangkang', pilihan: [{ id: 'benar', label: 'Benarkan usul dibahas', kewibawaan: 4, kestabilan: -3 }, { id: 'tolak', label: 'Tolak usul', kewibawaan: -3 }] },
      { id: 'biadab', ikon: '🚫', nama: 'Ahli Parlimen biadab dalam Dewan', pilihan: [{ id: 'gantung', label: 'Gantung 6 bulan', kewibawaan: 5 }, { id: 'amaran', label: 'Beri amaran', kewibawaan: -2 }] },
      { id: 'seri', ikon: '⚖️', nama: 'Undi seri RUU', pilihan: [{ id: 'quo', label: 'Undi pemutus: kekalkan status quo', kewibawaan: 2 }, { id: 'kerajaan', label: 'Undi pemutus: ikut kerajaan', kewibawaan: -6, kestabilan: 2 }] }
    ]
  };
  var TAHAP_MENTERI = ['TIMBALAN_MENTERI', 'MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI'];

  function getDR(p) { var d = p && p.dr && typeof p.dr === 'object' ? salin(p.dr) : {}; d.bahas = d.bahas || {}; d.sejarah = d.sejarah || []; return d; }
  function adaMP(p) { var P = PRU(); return !!(P && P.pegang && P.pegang(p, 'MP')); }
  function penggal(p) { var P = PRU(), r = P && P.getPRU ? P.getPRU(p) : null; return r && r.mulaIdx ? r.mulaIdx : 0; }
  function menteri(p) { var K = KB(), k = K && K.getKabinet ? K.getKabinet(p) : {}; return !!(k.hasGovernmentRole && TAHAP_MENTERI.indexOf(k.roleLevel) >= 0); }
  function kerajaan(p) { var Bb = modul('MyPolitikBebas', 'bebas.js'), sb = Bb && Bb.statusBebas ? Bb.statusBebas(p).filter(function (s) { return s.jenis === 'MP'; })[0] : null; if (sb) { return sb.sikap === 'kerajaan'; }   // v15.17
    var P = PRU(), v = P && P.kerajaanSemasa ? P.kerajaanSemasa(p, 'MP') : null; if (v === null && p.kerusiNasional && typeof p.kerusiNasional.kerajaan === 'boolean') { v = p.kerusiNasional.kerajaan; } return v !== false; }
  function integriti(p) { var I = INT(); return I && I.getIntegriti ? I.getIntegriti(p).skor : 50; }
  function speaker(p) { var d = getDR(p), s = d.speaker; return s && s.penggal === penggal(p) ? s : null; }
  function aktif(p) { return !!p && !p.tamat && (adaMP(p) || !!speaker(p)); }
  function sesi(p) { return CONFIG.SESI.indexOf(parseInt(p.bulan, 10)) >= 0; }
  function simpan(d, kesan, log, patchLain) { var pt = Object.assign({ dr: d }, patchLain || {}); return S().applyEffects(kesan || {}, { kiraTindakan: !!log, patch: pt, log: log }); }
  /** Mesej memapar IP sebenar diterima (selepas redaman IP / kelebihan sayap). */
  function ipBetul(m, r) { var n = r && r.perubahan ? r.perubahan.ip : 0; return n > 0 ? String(m).replace(/IP \+\d+/, 'IP +' + n) : m; }
  function rekod(d, p, teks) { d.sejarah = d.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, teks: teks }]).slice(-12); }

  /* ---------- 1. Perbahasan ---------- */
  /** Topik perbahasan bulan sidang: [{ kunci, tajuk, jenis:'titah'|'ruu', sudah }]. */
  function topik(p) {
    if (!p || !sesi(p) || !adaMP(p) || speaker(p)) { return []; }
    var d = getDR(p), out = [], D = DW(), b = parseInt(p.bulan, 10), dw = p.dewan || {};
    if (b === 3) { out.push({ kunci: 'titah|' + p.tahun, tajuk: 'Usul Ucapan Terima Kasih atas Titah Diraja', jenis: 'titah', sudah: d.titah === p.tahun }); }
    var t = null;
    if (dw.undi && dw.undi.tajuk) { t = dw.undi.tajuk; }
    else if (b === 10) { t = 'Bajet Negara ' + (Number(p.tahun) + 1); }
    else if (D && D.RUU && D.RUU.length) { var L = D.RUU, i = Math.abs((Number(p.tahun) * 7 + b * 3 + String(p.nama || '').length)) % L.length; t = L[i].tajuk; }
    if (t) { var k = 'ruu|' + p.tahun + '|' + b; out.push({ kunci: k, tajuk: t, jenis: 'ruu', sudah: !!d.bahas[k] }); }
    if (!menteri(p)) { var ks = 'soalan|' + p.tahun + '|' + b; out.push({ kunci: ks, tajuk: 'Soalan Lisan kepada Menteri', jenis: 'soalan', sudah: !!d.bahas[ks] }); }   // v14.62
    return out;
  }
  /** v14.62: pilihan Soalan Lisan (kesan ikut kerajaan / pembangkang). */
  function pilihanSoalan(p) {
    var gov = kerajaan(p), ap = Number(p.ap) || 0;
    return Object.keys(CONFIG.SOALAN).map(function (id) {
      var x = CONFIG.SOALAN[id], sebab = ap < x.ap ? 'AP tidak mencukupi (perlu ' + x.ap + ').' : '', z = id === 'pedas' ? (gov ? x.kerajaan : x.pembangkang) : x;
      var kesan = [z.akar ? 'Sokongan Akar Umbi +' + z.akar : '', z.ip ? 'IP +' + z.ip : '', z.imej ? 'Imej Awam +' + z.imej : '', z.whip ? 'Pematuhan Whip −' + z.whip : ''].filter(Boolean).join(' · ');
      return { id: id, ikon: x.ikon, nama: x.nama, huraian: x.huraian || '', ap: x.ap, kesan: kesan, boleh: !sebab, sebab: sebab };
    });
  }
  function soal(kunci, pilihan) {
    var p = S().loadPlayer(), t = topik(p).filter(function (x) { return x.kunci === kunci && x.jenis === 'soalan'; })[0];
    if (!t) { return { ok: false, ralat: 'Tiada sesi soalan lisan sekarang.' }; }
    if (t.sudah) { return { ok: false, ralat: 'Anda sudah mengemukakan soalan lisan dalam sidang ini.' }; }
    var x = CONFIG.SOALAN[pilihan]; if (!x) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if ((Number(p.ap) || 0) < x.ap) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + x.ap + ').' }; }
    var gov = kerajaan(p), z = pilihan === 'pedas' ? (gov ? x.kerajaan : x.pembangkang) : x, kesan = { ap: -x.ap }, patch = {}, bh = [];
    if (z.akar) { kesan.kesetiaan = { akarUmbi: z.akar }; bh.push('Sokongan Akar Umbi +' + z.akar); }
    if (z.ip) { kesan.ip = z.ip; bh.push('IP +' + z.ip); }
    if (z.imej && p.media && typeof p.media === 'object') { var md = salin(p.media); md.persepsi = clamp((Number(md.persepsi) || 0) - z.imej, 0, 100); patch.media = md; bh.push('Imej Awam +' + z.imej); }
    if (z.whip && INT()) { var ig = INT().getIntegriti(p); ig.whip = clamp((Number(ig.whip) || 0) - z.whip, 0, 100); patch.integriti = ig; bh.push('Pematuhan Whip −' + z.whip); var tg = gabLawan(p); if (tg) { patch.pru = tg.pru; bh.push(tg.nota); } }
    var d = getDR(p); d.bahas[kunci] = pilihan; rekod(d, p, 'Soalan lisan: ' + x.nama);
    var r = simpan(d, kesan, { tindakan: 'dr_soalan', nama: 'Soalan lisan: ' + x.nama, peringkat: 'parlimen' }, patch);
    return r.ok ? { ok: true, mesej: ipBetul('Soalan lisan (' + x.nama + '): ' + bh.join(', ') + '.', r) } : r;
  }
  function gabLawan(p) { var G = modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js'); return G ? G.tentang(p) : null; }   // v16.13: parti sendiri dalam gabungan kerajaan
  function pilihanBahas(p) {
    var gov = kerajaan(p), ap = Number(p.ap) || 0;
    return Object.keys(CONFIG.BAHAS).map(function (id) {
      var x = CONFIG.BAHAS[id], sebab = ap < x.ap ? 'AP tidak mencukupi (perlu ' + x.ap + ').' : '';
      var kesan = id === 'sokong' ? 'IP +' + x.ip : id === 'pindaan' ? 'IP +' + x.ip + ' · ' + Math.round(x.peluang * 100) + '%: Reputasi +' + x.reputasi : 'Sokongan Akar Umbi +' + x.akar + (gov ? ' · Pematuhan Whip −' + x.whip : '');
      return { id: id, ikon: x.ikon, nama: x.nama, ap: x.ap, kesan: kesan, boleh: !sebab, sebab: sebab };
    });
  }
  function bahas(kunci, pilihan, o) {
    var p = S().loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var t = topik(p).filter(function (x) { return x.kunci === kunci; })[0];
    if (!t) { return { ok: false, ralat: 'Tiada perbahasan ini dalam sidang sekarang.' }; }
    if (t.sudah) { return { ok: false, ralat: 'Anda sudah berucap untuk perbahasan ini.' }; }
    var d = getDR(p);
    if (t.jenis === 'titah') {
      d.titah = p.tahun; rekod(d, p, 'Berucap: Titah Diraja');
      var r0 = simpan(d, { ip: CONFIG.TITAH.ip }, { tindakan: 'dr_titah', nama: 'Ucapan Terima Kasih atas Titah Diraja', peringkat: 'parlimen' });
      return r0.ok ? { ok: true, mesej: ipBetul('Ucapan Terima Kasih atas Titah Diraja: IP +' + CONFIG.TITAH.ip + '.', r0) } : r0;
    }
    var x = CONFIG.BAHAS[pilihan]; if (!x) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if ((Number(p.ap) || 0) < x.ap) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + x.ap + ').' }; }
    var kesan = { ap: -x.ap }, mesej = '', patch = {};
    if (pilihan === 'sokong') { kesan.ip = x.ip; mesej = 'Ucapan menyokong ' + t.tajuk + ': IP +' + x.ip + '.'; }
    else if (pilihan === 'pindaan') { kesan.ip = x.ip; var lulus = rng(o)() < x.peluang; if (lulus) { kesan.reputasi = x.reputasi; } mesej = 'Pindaan dicadangkan untuk ' + t.tajuk + ': IP +' + x.ip + (lulus ? '. Pindaan diterima: Reputasi +' + x.reputasi + '.' : '. Pindaan tidak diterima.'); }
    else {
      kesan.kesetiaan = { akarUmbi: x.akar }; mesej = 'Ucapan membangkang ' + t.tajuk + ': Sokongan Akar Umbi +' + x.akar + '.';
      var Bb2 = modul('MyPolitikBebas', 'bebas.js'), bebasMesra = Bb2 && Bb2.sikap && Bb2.sikap(p) === 'kerajaan';
      if (kerajaan(p) && INT() && !bebasMesra) { var ig = INT().getIntegriti(p); ig.whip = clamp((Number(ig.whip) || 0) - x.whip, 0, 100); patch.integriti = ig; mesej += ' Anda ahli kerajaan: Pematuhan Whip −' + x.whip + '.'; var tg = gabLawan(p); if (tg) { patch.pru = tg.pru; mesej += ' ' + tg.nota + '.'; } }
      if (bebasMesra) { var lg = Bb2.langgar(p); if (lg) { mesej += ' ' + lg; } p = S().loadPlayer(); d.bahas = Object.assign({}, getDR(p).bahas, d.bahas); }   // v15.17
    }
    d.bahas[kunci] = pilihan; rekod(d, p, 'Bahas ' + t.tajuk + ': ' + x.nama);
    var r = simpan(d, kesan, { tindakan: 'dr_bahas', nama: 'Perbahasan: ' + t.tajuk, peringkat: 'parlimen' }, patch);
    return r.ok ? { ok: true, mesej: ipBetul(mesej, r) } : r;
  }

  /* ---------- 2. Jawatankuasa Pilihan Khas ---------- */
  function cariJPK(id) { return CONFIG.JPK.filter(function (x) { return x.id === id; })[0] || null; }
  function jpkSemasa(p) { var d = getDR(p); return d.jpk && d.jpk.penggal === penggal(p) ? d.jpk : null; }
  function bolehJPK(p) {
    if (!adaMP(p)) { return { boleh: false, sebab: 'Hanya Ahli Parlimen.' }; }
    if (speaker(p)) { return { boleh: false, sebab: 'Speaker tidak menyertai Jawatankuasa Pilihan Khas.' }; }
    if (menteri(p)) { return { boleh: false, sebab: 'Menteri dan Timbalan Menteri tidak menyertai Jawatankuasa Pilihan Khas.' }; }
    return { boleh: true, sebab: '' };
  }
  function sertaiJPK(id) {
    var p = S().loadPlayer(), b = bolehJPK(p), j = cariJPK(id); if (!b.boleh) { return { ok: false, ralat: b.sebab }; }
    if (!j) { return { ok: false, ralat: 'Jawatankuasa tidak sah.' }; }
    if (jpkSemasa(p)) { return { ok: false, ralat: 'Anda sudah menyertai satu jawatankuasa penggal ini.' }; }
    var d = getDR(p); d.jpk = { id: id, penggal: penggal(p), tugasBulan: 0, pengerusi: false, lobiPenggal: 0 }; rekod(d, p, 'Sertai JPK ' + j.nama);
    var r = simpan(d, {}, { tindakan: 'dr_jpk', nama: 'Sertai Jawatankuasa Pilihan Khas ' + j.nama, peringkat: 'parlimen' });
    return r.ok ? { ok: true, mesej: ipBetul('Anda kini ahli Jawatankuasa Pilihan Khas ' + j.nama + '.', r) } : r;
  }
  function tugasJPK(o) {
    var p = S().loadPlayer(), js = jpkSemasa(p), T = CONFIG.TUGAS_JPK;
    if (!js || !bolehJPK(p).boleh) { return { ok: false, ralat: 'Sertai satu jawatankuasa dahulu.' }; }
    if (js.tugasBulan === idx(p)) { return { ok: false, ralat: 'Tugas jawatankuasa sekali sebulan.' }; }
    if ((Number(p.ap) || 0) < T.ap) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + T.ap + ').' }; }
    var d = getDR(p), j = cariJPK(js.id), kesan = { ap: -T.ap }, patch = {}, mesej;
    d.jpk.tugasBulan = idx(p);
    if (js.id === 'pac') {
      if (rng(o)() < T.pacPeluang) {
        kesan.kesetiaan = { akarUmbi: T.pacAkar }; mesej = 'Siasatan PAC mendedahkan salah guna dana: Sokongan Akar Umbi +' + T.pacAkar + '.';
        if (kerajaan(p) && PRU() && PRU().getPRU) { var pr = salin(PRU().getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) - T.pacHubungan, 0, 100); patch.pru = pr; mesej += ' Rakan kerajaan tidak senang: Hubungan Gabungan −' + T.pacHubungan + '.'; }
      } else if (INT()) { var ig = INT().getIntegriti(p); ig.skor = clamp(ig.skor + T.pacIntegriti, 0, 100); patch.integriti = ig; mesej = 'Audit PAC selesai tanpa penemuan besar: Integriti Parti +' + T.pacIntegriti + '.'; }
      else { mesej = 'Audit PAC selesai.'; }
    } else { kesan.ip = T.ip * (js.pengerusi ? 2 : 1); kesan.reputasi = T.reputasi; mesej = 'Laporan Jawatankuasa ' + j.nama + ' dibentang: IP +' + kesan.ip + ', Reputasi +' + T.reputasi + '.'; }
    rekod(d, p, 'Tugas JPK ' + j.nama);
    var r = simpan(d, kesan, { tindakan: 'dr_jpk_tugas', nama: 'Tugas Jawatankuasa ' + j.nama, peringkat: 'parlimen' }, patch);
    return r.ok ? { ok: true, mesej: ipBetul(mesej, r) } : r;
  }
  function peluangPengerusi(p) { var L = CONFIG.LOBI_JPK; return clamp(L.asas + (Number(p.ip) || 0) * L.ipFaktor, 0, L.maks); }
  function bolehPengerusi(p) {
    var js = jpkSemasa(p); if (!js) { return { boleh: false, sebab: 'Sertai satu jawatankuasa dahulu.' }; }
    if (js.pengerusi) { return { boleh: false, sebab: 'Anda sudah Pengerusi.' }; }
    var j = cariJPK(js.id), gov = kerajaan(p);
    if (j.pengerusi === 'pembangkang' && gov) { return { boleh: false, sebab: 'Pengerusi PAC ialah Ahli Parlimen pembangkang.' }; }
    if (j.pengerusi === 'kerajaan' && !gov) { return { boleh: false, sebab: 'Pengerusi jawatankuasa ini daripada blok kerajaan.' }; }
    if (js.lobiPenggal) { return { boleh: false, sebab: 'Satu percubaan lobi Pengerusi setiap penggal.' }; }
    if ((Number(p.ap) || 0) < CONFIG.LOBI_JPK.ap) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + CONFIG.LOBI_JPK.ap + ').' }; }
    return { boleh: true, sebab: '' };
  }
  function lobiPengerusi(o) {
    var p = S().loadPlayer(), b = bolehPengerusi(p); if (!b.boleh) { return { ok: false, ralat: b.sebab }; }
    var d = getDR(p), j = cariJPK(d.jpk.id), ok = rng(o)() < peluangPengerusi(p), kesan = { ap: -CONFIG.LOBI_JPK.ap };
    d.jpk.lobiPenggal = 1; if (ok) { d.jpk.pengerusi = true; kesan.ip = CONFIG.LOBI_JPK.ip; }
    rekod(d, p, (ok ? 'Dilantik ' : 'Gagal dilantik ') + 'Pengerusi JPK ' + j.nama);
    var r = simpan(d, kesan, { tindakan: 'dr_jpk_lobi', nama: 'Lobi Pengerusi Jawatankuasa ' + j.nama, peringkat: 'parlimen' });
    return r.ok ? { ok: true, berjaya: ok, mesej: ipBetul(ok ? 'Anda dilantik Pengerusi Jawatankuasa ' + j.nama + ': IP +' + CONFIG.LOBI_JPK.ip + ', elaun RM ' + CONFIG.LOBI_JPK.elaun + ' sebulan.' : 'Lobi tidak berjaya; jawatan Pengerusi diberi kepada Ahli Parlimen lain.', r) } : r;
  }

  /* ---------- 3. Speaker ---------- */
  function syaratSpeaker(p) {
    var C = CONFIG.SYARAT_SPEAKER, pg = penggal(p), buka = pg && idx(p) - pg < C.bulanBuka;
    return [
      { ok: kerajaan(p), teks: 'Parti dalam kerajaan persekutuan' },
      { ok: (Number(p.ip) || 0) >= C.ip && integriti(p) >= C.integriti, teks: 'IP ' + C.ip.toLocaleString('en') + '+ dan Integriti ' + C.integriti + '+' },
      { ok: !menteri(p), teks: 'Bukan menteri / Timbalan Menteri' },
      { ok: !!buka, teks: 'Sidang pertama penggal (dalam ' + C.bulanBuka + ' bulan selepas PRU)' }
    ];
  }
  function bolehSpeaker(p, jawatan) {
    var X = CONFIG.SPEAKER[jawatan]; if (!X) { return { boleh: false, sebab: 'Jawatan tidak sah.' }; }
    if (speaker(p)) { return { boleh: false, sebab: 'Anda sudah memegang jawatan Speaker.' }; }
    if (jawatan === 'timbalan' && !adaMP(p)) { return { boleh: false, sebab: 'Timbalan Speaker mesti Ahli Parlimen.' }; }
    var gagal = syaratSpeaker(p).filter(function (x) { return !x.ok; })[0]; if (gagal) { return { boleh: false, sebab: 'Syarat belum dipenuhi: ' + gagal.teks + '.' }; }
    if (getDR(p).lobiSpeaker === penggal(p)) { return { boleh: false, sebab: 'Satu percubaan lobi Speaker setiap penggal.' }; }
    if ((Number(p.ap) || 0) < X.ap) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + X.ap + ').' }; }
    if ((Number(p.myr) || 0) < X.myr) { return { boleh: false, sebab: 'Dana tidak mencukupi (perlu RM ' + X.myr.toLocaleString('en') + ').' }; }
    return { boleh: true, sebab: '' };
  }
  function lobiSpeaker(jawatan, o) {
    var p = S().loadPlayer(), b = bolehSpeaker(p, jawatan); if (!b.boleh) { return { ok: false, ralat: b.sebab }; }
    var X = CONFIG.SPEAKER[jawatan], d = getDR(p), ok = rng(o)() < X.peluang;
    d.lobiSpeaker = penggal(p);
    if (ok) { d.speaker = { jawatan: jawatan, penggal: penggal(p), kewibawaan: CONFIG.KEWIBAWAAN_AWAL, tugasBulan: 0, isu: null, mula: idx(p) }; d.jpk = null; }
    rekod(d, p, (ok ? 'Dipilih ' : 'Tidak dipilih ') + X.nama);
    var r = simpan(d, { ap: -X.ap, myr: -X.myr, reputasi: ok ? 5 : 0 }, { tindakan: 'dr_speaker', nama: 'Lobi ' + X.nama, peringkat: 'parlimen' });
    return r.ok ? { ok: true, berjaya: ok, mesej: ipBetul(ok ? 'Dewan Rakyat memilih anda sebagai ' + X.nama + '. Anda kini berkecuali dalam Dewan.' : 'Perdana Menteri mencalonkan Ahli Parlimen lain sebagai ' + X.nama + '.', r) } : r;
  }
  function tugasSpeaker(id) {
    var p = S().loadPlayer(), s = speaker(p), T = CONFIG.TUGAS_SPEAKER[id]; if (!s) { return { ok: false, ralat: 'Hanya Speaker / Timbalan Speaker.' }; }
    if (!T) { return { ok: false, ralat: 'Tugas tidak sah.' }; }
    if (s.tugasBulan === idx(p)) { return { ok: false, ralat: 'Satu tugas Speaker sebulan.' }; }
    if ((Number(p.ap) || 0) < T.ap) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + T.ap + ').' }; }
    if (T.myr && (Number(p.myr) || 0) < T.myr) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
    var d = getDR(p); d.speaker.tugasBulan = idx(p); if (T.kewibawaan) { d.speaker.kewibawaan = clamp(d.speaker.kewibawaan + T.kewibawaan, 0, 100); }
    rekod(d, p, T.nama);
    var r = simpan(d, { ap: -T.ap, myr: -(T.myr || 0), ip: T.ip || 0, reputasi: T.reputasi || 0 }, { tindakan: 'dr_speaker_tugas', nama: T.nama, peringkat: 'parlimen' });
    return r.ok ? { ok: true, mesej: ipBetul(T.nama + ': ' + [T.ip ? 'IP +' + T.ip : '', T.reputasi ? 'Reputasi +' + T.reputasi : '', T.kewibawaan ? 'Kewibawaan +' + T.kewibawaan : ''].filter(Boolean).join(', ') + '.', r) } : r;
  }
  function putusIsu(pilihan) {
    var p = S().loadPlayer(), s = speaker(p); if (!s || !s.isu) { return { ok: false, ralat: 'Tiada keputusan menunggu.' }; }
    var I = CONFIG.ISU_SPEAKER.filter(function (x) { return x.id === s.isu; })[0], c = I && I.pilihan.filter(function (x) { return x.id === pilihan; })[0];
    if (!c) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var d = getDR(p), patch = {}; d.speaker.kewibawaan = clamp(d.speaker.kewibawaan + c.kewibawaan, 0, 100); d.speaker.isu = null; rekod(d, p, I.nama + ': ' + c.label);
    if (c.kestabilan && p.dewan) { var dw = salin(p.dewan); dw.laras = (Number(dw.laras) || 0) + c.kestabilan; patch.dewan = dw; }
    var r = simpan(d, {}, { tindakan: 'dr_speaker_isu', nama: I.nama, peringkat: 'parlimen' }, patch);
    return r.ok ? { ok: true, mesej: ipBetul(c.label + ': Kewibawaan Dewan ' + (c.kewibawaan > 0 ? '+' : '') + c.kewibawaan + '.', r) } : r;
  }
  function namaJawatan(p) { var s = speaker(p); return s ? CONFIG.SPEAKER[s.jawatan].nama : ''; }

  /** Setiap bulan (calendar.js): elaun Speaker / Pengerusi JPK, isu sidang, usul pecat, tamat penggal. */
  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.dr) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !p.dr) { return { peristiwa: ev }; }
    var d = getDR(p), kesan = {}, ubah = false, pg = penggal(p);
    if (d.speaker && d.speaker.penggal !== pg) { ev.push({ jenis: 'dewan_rakyat', mesej: 'Parlimen dibubar: penggal anda sebagai ' + CONFIG.SPEAKER[d.speaker.jawatan].nama + ' tamat.' }); d.speaker = null; ubah = true; }
    if (d.jpk && d.jpk.penggal !== pg) { d.jpk = null; ubah = true; }
    var s = d.speaker;
    if (s) {
      kesan.myr = CONFIG.SPEAKER[s.jawatan].elaun; ubah = true;
      if (s.kewibawaan < CONFIG.KEWIBAWAAN_PECAT) { ev.push({ jenis: 'dewan_rakyat', mesej: 'Usul memecat ' + CONFIG.SPEAKER[s.jawatan].nama + ' diluluskan kerana Kewibawaan Dewan rendah. Anda kembali sebagai Ahli Parlimen biasa.' }); d.speaker = null; kesan.reputasi = -5; delete kesan.myr; }
      else if (sesi(p) && !s.isu) { var L = CONFIG.ISU_SPEAKER; s.isu = L[Math.floor(rng(o)() * L.length)].id; ev.push({ jenis: 'dewan_rakyat', mesej: 'Sidang Dewan: keputusan Speaker diperlukan (tab Dewan › Speaker).' }); }
      else if (!sesi(p) && s.isu) { s.kewibawaan = clamp(s.kewibawaan - 3, 0, 100); s.isu = null; }
    }
    if (d.jpk && d.jpk.pengerusi && adaMP(p)) { kesan.myr = (kesan.myr || 0) + CONFIG.LOBI_JPK.elaun; ubah = true; }
    if (ubah) { Sv.applyEffects(kesan, { kiraTindakan: false, patch: { dr: d } }); }
    return { peristiwa: ev };
  }
  function keadaan(p) {
    var s = speaker(p), js = jpkSemasa(p);
    return { aktif: aktif(p), mp: adaMP(p), kerajaan: kerajaan(p), menteri: menteri(p), speaker: s, namaSpeaker: namaJawatan(p), topik: topik(p), pilihanBahas: pilihanBahas(p), pilihanSoalan: pilihanSoalan(p),
      jpk: js, jpkInfo: js ? cariJPK(js.id) : null, bolehJPK: bolehJPK(p), bolehPengerusi: bolehPengerusi(p), peluangPengerusi: Math.round(peluangPengerusi(p) * 100),
      syaratSpeaker: syaratSpeaker(p), bolehSpeaker: { speaker: bolehSpeaker(p, 'speaker'), timbalan: bolehSpeaker(p, 'timbalan') },
      isu: s && s.isu ? CONFIG.ISU_SPEAKER.filter(function (x) { return x.id === s.isu; })[0] : null, sejarah: getDR(p).sejarah };
  }

  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, aktif: aktif, speaker: speaker, namaJawatan: namaJawatan, topik: topik, bahas: bahas, soal: soal, pilihanSoalan: pilihanSoalan,
    sertaiJPK: sertaiJPK, tugasJPK: tugasJPK, lobiPengerusi: lobiPengerusi, syaratSpeaker: syaratSpeaker, bolehSpeaker: bolehSpeaker, lobiSpeaker: lobiSpeaker,
    tugasSpeaker: tugasSpeaker, putusIsu: putusIsu, prosesBulan: prosesBulan, keadaan: keadaan, penggal: penggal };
});
/* js/dewan-rakyat-ui.js */
;/* ==========================================================================
   Nusa Politik — js/dewan-rakyat-ui.js   (v14.35)
   Sub-tab Dewan Rakyat dalam tab Dewan: 🗳️ Sidang (kandungan sedia ada + Perbahasan) · 📑 Jawatankuasa · ⚖️ Speaker.
   Dipanggil oleh dewan-ui.js panel() apabila dewan dipilih ialah Dewan Rakyat.
   ========================================================================== */
(function (W) {
  'use strict';
  var DR = W.MyPolitikDewanRakyat; if (!DR) { return; }
  var tab = 'sidang';
  var esc = W.NusaAsas.esc;
  function UI() { return W.NusaUI || {}; }
  function fmt(n) { return Number(n || 0).toLocaleString('en'); }
  function bh(s) { return String(s).split(' · ').map(function (x) { return '<span>' + x + '</span>'; }).join(' · '); }   // v14.36: setiap kesan nod teks sendiri
  function nota(t) { return '<p class="note">' + t + '</p>'; }

  function kadBahas(k) {
    if (k.speaker) { return '<section class="card dr-kad"><h2 class="card__title" style="margin:0 0 4px">🎙️ <span>Perbahasan</span></h2>' + nota('Sebagai ' + esc(k.namaSpeaker) + ', anda mempengerusikan perbahasan dan tidak berucap. Keputusan Speaker di sub-tab ⚖️ Speaker.') + '</section>'; }
    var h = '<section class="card dr-kad" data-dr-bahas><h2 class="card__title" style="margin:0 0 4px">🎙️ <span>Perbahasan</span></h2>';
    if (!k.topik.length) { return h + nota('Dewan Rakyat bersidang pada bulan Mac, Julai dan Oktober. Anda boleh berucap sekali bagi setiap RUU semasa sidang.') + '</section>'; }
    k.topik.forEach(function (t) {
      h += '<div class="sn-ruu"><b>' + (t.jenis === 'titah' ? '👑 ' : t.jenis === 'soalan' ? '❓ ' : '📜 ') + esc(t.tajuk) + '</b>';
      if (t.sudah) { h += '<small>' + (t.jenis === 'soalan' ? '✓ Soalan lisan sudah dikemukakan.' : '✓ Anda sudah berucap.') + '</small></div>'; return; }
      if (t.jenis === 'soalan') { h += '<small>Satu soalan lisan bagi setiap sidang.</small><div class="sn-opt">' + k.pilihanSoalan.map(function (o) {   // v14.62
          return '<button type="button" class="sn-o' + (o.id === 'pedas' ? ' is-r' : '') + '" data-dr="soal:' + esc(t.kunci) + ':' + o.id + '"' + (o.boleh ? '' : ' disabled title="' + esc(o.sebab) + '"') + '><b>' + o.ikon + ' ' + esc(o.nama) + ' · ' + o.ap + ' AP</b>' + (o.huraian ? '<span>' + esc(o.huraian) + '</span> · ' : '') + bh(esc(o.kesan)) + '</button>';
        }).join('') + '</div></div>'; return; }
      if (t.jenis === 'titah') { h += '<small>Ucapan perbahasan titah Yang di-Pertuan Agong pada pembukaan penggal. Percuma.</small><div class="sn-opt"><button type="button" class="sn-o" data-dr="bahas:' + esc(t.kunci) + ':titah"><b>🎤 Berucap</b>IP +' + NusaIP(DR.CONFIG.TITAH.ip) + '</button></div></div>'; return; }
      h += '<small>Pilih pendekatan ucapan anda (sekali bagi RUU ini).</small><div class="sn-opt">' + k.pilihanBahas.map(function (o) {
        return '<button type="button" class="sn-o' + (o.id === 'bangkang' ? ' is-r' : '') + '" data-dr="bahas:' + esc(t.kunci) + ':' + o.id + '"' + (o.boleh ? '' : ' disabled title="' + esc(o.sebab) + '"') + '><b>' + o.ikon + ' ' + esc(o.nama) + ' · ' + o.ap + ' AP</b>' + bh(esc(o.kesan)) + '</button>';
      }).join('') + '</div></div>';
    });
    return h + '</section>';
  }
  function kadJPK(k) {
    var h = '<section class="card dr-kad"><h2 class="card__title" style="margin:0 0 4px">📑 <span>Jawatankuasa Pilihan Khas</span></h2>';
    if (!k.bolehJPK.boleh) { return h + nota(esc(k.bolehJPK.sebab)) + '</section>'; }
    if (!k.jpk) {
      h += nota('Ahli Parlimen (kerajaan atau pembangkang) yang bukan menteri. Sertai satu jawatankuasa bagi penggal Parlimen ini.') + '<div class="sn-opt">';
      DR.CONFIG.JPK.forEach(function (j) { h += '<button type="button" class="sn-o" data-dr="jpk:' + j.id + '"><b>' + j.ikon + ' ' + esc(j.nama) + '</b>Pengerusi: ' + (j.pengerusi === 'pembangkang' ? 'pembangkang' : 'kerajaan') + '</button>'; });
      return h + '</div></section>';
    }
    var j = k.jpkInfo, T = DR.CONFIG.TUGAS_JPK, L = DR.CONFIG.LOBI_JPK;
    h += '<p class="note">' + j.ikon + ' <b>' + esc(j.nama) + '</b> · ' + (k.jpk.pengerusi ? '<span class="badge">Pengerusi</span> · elaun RM ' + fmt(L.elaun) + ' sebulan' : 'Ahli') + '</p>';
    h += '<div class="sn-opt"><button type="button" class="sn-o" data-dr="jpk-tugas"><b>' + (j.id === 'pac' ? '🔍 Siasat laporan Ketua Audit Negara' : '📝 Sediakan laporan jawatankuasa') + ' · ' + T.ap + ' AP</b>' +
      (j.id === 'pac' ? Math.round(T.pacPeluang * 100) + '%: dedah salah guna (Akar Umbi +' + T.pacAkar + (k.kerajaan ? ', Hubungan Gabungan −' + T.pacHubungan : '') + '); jika tidak: Integriti +' + T.pacIntegriti : 'IP +' + NusaIP((T.ip * (k.jpk.pengerusi ? 2 : 1))) + ' · Reputasi +' + T.reputasi) + ' · sekali sebulan</button>';
    if (!k.jpk.pengerusi) { h += '<button type="button" class="sn-o" data-dr="jpk-lobi"' + (k.bolehPengerusi.boleh ? '' : ' disabled') + '><b>🤝 Lobi jawatan Pengerusi · ' + L.ap + ' AP</b>Peluang ' + k.peluangPengerusi + '% · sekali sepenggal</button>'; }
    h += '</div>';
    if (!k.jpk.pengerusi && !k.bolehPengerusi.boleh) { h += nota(esc(k.bolehPengerusi.sebab)); }
    return h + '</section>';
  }
  function kadSpeaker(k) {
    var C = DR.CONFIG, h = '<section class="card dr-kad"><h2 class="card__title" style="margin:0 0 4px">⚖️ <span>Speaker Dewan Rakyat</span></h2>';
    if (k.speaker) {
      var s = k.speaker, kw = s.kewibawaan;
      h += '<p class="note"><span class="badge">' + esc(k.namaSpeaker) + '</span> · elaun RM ' + fmt(C.SPEAKER[s.jawatan].elaun) + ' sebulan</p>' +
        '<div class="ex-meter"><div class="ex-m"><span>Kewibawaan Dewan</span><b class="' + (kw < 40 ? 'ex-no' : 'ex-ok') + '">' + kw + ' / 100</b></div><div class="ex-m"><span>Usul pecat jika</span><b>&lt; ' + C.KEWIBAWAAN_PECAT + '</b></div></div>';
      if (k.isu) { h += '<div class="sn-ruu"><b>' + k.isu.ikon + ' ' + esc(k.isu.nama) + '</b><small>Keputusan anda sebagai Speaker (sebelum sidang tamat):</small><div class="sn-opt">' + k.isu.pilihan.map(function (c) { return '<button type="button" class="sn-o' + (c.kewibawaan < 0 ? ' is-r' : '') + '" data-dr="isu:' + c.id + '"><b>' + esc(c.label) + '</b>Kewibawaan ' + (c.kewibawaan > 0 ? '+' : '') + c.kewibawaan + '</button>'; }).join('') + '</div></div>'; }
      h += '<div class="sn-opt" style="margin-top:8px">' + Object.keys(C.TUGAS_SPEAKER).map(function (id) {
        var T = C.TUGAS_SPEAKER[id]; return '<button type="button" class="sn-o" data-dr="sp-tugas:' + id + '"><b>' + T.ikon + ' ' + esc(T.nama) + ' · ' + T.ap + ' AP' + (T.myr ? ' · RM ' + fmt(T.myr) : '') + '</b>' + bh([T.ip ? 'IP +' + T.ip : '', T.reputasi ? 'Reputasi +' + T.reputasi : '', T.kewibawaan ? 'Kewibawaan +' + T.kewibawaan : ''].filter(Boolean).join(' · ')) + '</button>';
      }).join('') + '</div>' + nota('Satu tugas sebulan. Speaker berkecuali: tidak berucap dalam perbahasan dan tidak menyertai jawatankuasa. Penggal tamat apabila Parlimen dibubar.');
      return h + '</section>';
    }
    h += nota('Speaker dan Timbalan Speaker dipilih oleh Dewan atas cadangan Perdana Menteri pada sidang pertama penggal.') + '<ul class="dr-syarat">' + k.syaratSpeaker.map(function (x) { return '<li class="' + (x.ok ? 'ex-ok' : 'ex-no') + '">' + (x.ok ? '✓ ' : '✗ ') + esc(x.teks) + '</li>'; }).join('') + '</ul><div class="sn-opt">';
    ['speaker', 'timbalan'].forEach(function (j) { var X = C.SPEAKER[j], b = k.bolehSpeaker[j]; h += '<button type="button" class="sn-o" data-dr="sp-lobi:' + j + '"' + (b.boleh ? '' : ' disabled') + '><b>🤝 Lobi ' + esc(X.nama) + '</b>' + X.ap + ' AP · RM ' + fmt(X.myr) + ' · peluang ' + Math.round(X.peluang * 100) + '% · elaun RM ' + fmt(X.elaun) + '</button>'; });
    h += '</div>';
    var sb = k.bolehSpeaker.speaker; if (!sb.boleh) { h += nota(esc(sb.sebab)); }
    return h + '</section>';
  }
  /** Balut kandungan Dewan Rakyat (dewan-ui.js) dengan sub-tab. sw = butang tukar dewan; isi = kandungan sedia ada. */
  function bungkus(p, sw, isi, desak) {
    desak = desak || '';                                                          // v14.62: perkara mendesak (undian, soalan Menteri, TP) di atas
    try {
      var k = DR.keadaan(p); if (!k.mp && !k.speaker) { return sw + desak + isi; }
      var LBL = { sidang: '🗳️ Sidang', jpk: '📑 Jawatankuasa', speaker: '⚖️ Speaker' }, bil = { sidang: k.topik.filter(function (t) { return !t.sudah; }).length, speaker: k.isu ? 1 : 0 };
      var h = sw + '<div class="tn-seg" role="tablist" aria-label="Dewan Rakyat">' + Object.keys(LBL).map(function (id) {
        return '<button type="button" role="tab" class="tn-seg__b' + (id === tab ? ' is-on' : '') + '" aria-selected="' + (id === tab) + '" data-dr="tab:' + id + '">' + LBL[id] + (bil[id] ? '<i>' + bil[id] + '</i>' : '') + '</button>';
      }).join('') + '</div>';
      if (tab === 'jpk') { return h + kadJPK(k); }
      if (tab === 'speaker') { return h + kadSpeaker(k); }
      return h + desak + kadBahas(k) + isi;
    } catch (e) { return sw + desak + isi; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-dr]') : null; if (!b || b.disabled) { return; }
    var x = b.getAttribute('data-dr').split(':'), r = null;
    if (x[0] === 'tab') { tab = x[1]; }
    else if (x[0] === 'bahas') { r = DR.bahas(x.slice(1, -1).join(':'), x[x.length - 1]); }
    else if (x[0] === 'soal') { r = DR.soal(x.slice(1, -1).join(':'), x[x.length - 1]); }   // v14.62
    else if (x[0] === 'jpk') { r = DR.sertaiJPK(x[1]); }
    else if (x[0] === 'jpk-tugas') { r = DR.tugasJPK(); }
    else if (x[0] === 'jpk-lobi') { r = DR.lobiPengerusi(); }
    else if (x[0] === 'sp-lobi') { r = DR.lobiSpeaker(x[1]); }
    else if (x[0] === 'sp-tugas') { r = DR.tugasSpeaker(x[1]); }
    else if (x[0] === 'isu') { r = DR.putusIsu(x[1]); }
    if (r && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (UI().render) { UI().render(); }
    if (W.NusaBabak3D && x[0] === 'sp-lobi' && x[1] === 'speaker' && r && r.ok && r.berjaya) { W.NusaBabak3D.main('speaker'); }   // v17.36
  });
  W.MyPolitikDewanRakyatUI = { bungkus: bungkus, tab: function (t) { if (t) { tab = t; } return tab; } };
})(window);
/* js/pejabat-pm.js */
;/* ==========================================================================
   Nusa Politik — js/pejabat-pm.js   (v14.36, maklum balas baris 62, mockup dipersetujui)
   Pejabat Perdana Menteri Fasa 2: empat bidang tugas Ketua Kerajaan, sebagai sub-tab Pejabat PM (js/pejabat-pm-ui.js):
     👑 Istana   — Hubungan dengan Yang di-Pertuan Agong: titah rawak, menghadap, nasihat pelantikan, istiadat; perkenan darurat (js/pm.js).
     🗺️ Negeri   — hubungan Persekutuan dengan 13 negeri (sekutu / pembangkang), tuntutan negeri, peruntukan khas, Majlis Kewangan Negara.
     👥 Menteri  — KPI bulanan menteri portfolio utama, arahan khas, teguran, ganti seorang menteri, Mesyuarat Jemaah Menteri.
     💰 Bajet    — bulan 9-10: tema Bajet dan pelarasan 6 kementerian; sokongan undian Bajet di Dewan Rakyat (js/dewan.js).
   State p.ppm = { istana:{hub, titah, lantik, hadap, istiadat}, negeri:{hub:{}, tuntutan, peruntukan, mkn},
                   menteri:{kpi:{}, setia:{}, rendah:{}, arahan, mesy, ganti:{}}, bajet:{tahun, tema, laras:{}, lulus} }
   ANDAIAN: semua nilai ialah anggaran permainan. Kerajaan negeri awal: Perlis, Kedah, Kelantan, Terengganu = PN; negeri lain = Perpaduan/BN/GPS/GRS.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPejabatPM = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PM() { return modul('MyPolitikPM', 'pm.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function JM() { return modul('MyPolitikJemaah', 'jemaah.js'); }
  function INT() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function DT() { return modul('MyPolitikData', 'data.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function hash(t) { var h = 0; t = String(t || ''); for (var i = 0; i < t.length; i++) { h = (h * 31 + t.charCodeAt(i)) >>> 0; } return h; }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = {
    ISTANA: { awal: 65, perkenan: 60, rendah: 30, tegurPeluang: 0.3, tegurPop: -3, titahPeluang: 0.2, titahAbai: -4, lantikPeluang: 0.1,
      hadap: { ap: 1, hub: 4 }, istiadat: { myr: 5000, reputasi: 2, hub: 2 }, junjungAp: 1, junjungHub: 5, maklumHub: -8, susut: 1 },
    TITAH: [
      { id: 'kos', teks: 'Kerajaan perlu utamakan kos sara hidup rakyat', kesan: { krisis: -3 } },
      { id: 'perpaduan', teks: 'Jaga perpaduan dan keharmonian kaum', kesan: { pop: 2 } },
      { id: 'rasuah', teks: 'Perangi rasuah tanpa kompromi', kesan: { integriti: 3 } },
      { id: 'bencana', teks: 'Segerakan bantuan kepada mangsa bencana', kesan: { pop: 1, krisis: -2 } }
    ],
    LANTIK: [{ id: 'kpn', nama: 'Ketua Polis Negara' }, { id: 'khn', nama: 'Ketua Hakim Negara' }, { id: 'ksn', nama: 'Ketua Setiausaha Negara' }, { id: 'gbn', nama: 'Gabenor Bank Negara' }],
    LANTIK_PILIH: { wibawa: { hub: 3, integriti: 2 }, setia: { stabil: 3, hub: -4 } },
    NEGERI: ['Perlis', 'Kedah', 'Pulau Pinang', 'Perak', 'Selangor', 'Negeri Sembilan', 'Melaka', 'Johor', 'Pahang', 'Terengganu', 'Kelantan', 'Sabah', 'Sarawak'],
    NEGERI_PN: ['Perlis', 'Kedah', 'Terengganu', 'Kelantan'],
    HUB_NEGERI: { sekutu: 65, pembangkang: 40, borneo: 55, sasaranSekutu: 60, susutPembangkang: 1, rendah: 30, rendahPop: -1 },
    TUNTUTAN_PELUANG: 0.15, TUNTUTAN_ABAI: -6,
    TUNTUTAN: {
      Sabah: 'hak 40% hasil negeri (MA63)', Sarawak: 'autonomi dan hak MA63', Kelantan: 'royalti minyak', Terengganu: 'royalti minyak', lain: 'peruntukan tebatan banjir dan bekalan air'
    },
    JAWAB_NEGERI: { tunai: { rizab: 0.8, hub: 12, borneo: 8 }, runding: { ap: 2, peluang: 0.55, jaya: 6, gagal: -4 }, tangguh: { hub: -10 } },
    PERUNTUKAN: { rizab: 0.3, hub: 10, selang: 3 }, MKN: { ap: 2, hub: 3 },
    MENTERI: { min: 45, maks: 85, alir: 0.3, bising: 4, arahanAp: 1, arahanKpi: 10, arahanBulan: 3, teguranKpi: 6, teguranSetia: -8, setiaAwal: 60, setiaRendah: 30, setiaStabil: -2,
      gantiAp: 2, gantiStabil: -3, mesyAp: 1, mesyStabil: 2, rendah: 30, rendahBulan: 3, rendahPop: -2 },
    FOKUS: { kos: { nama: 'Kos sara hidup', kesan: { pop: 2 } }, pelaburan: { nama: 'Pelaburan', kesan: { rating: 2 } }, keselamatan: { nama: 'Keselamatan', kesan: { krisis: -4 } } },
    BAJET: { bulan: [9, 10], ap: 2, langkah: 5, had: 5,
      tema: { rakyat: { ikon: '🧺', nama: 'Bajet Rakyat', pop: 5, rizab: 3, dewan: 0.06 }, pembangunan: { ikon: '🏗️', nama: 'Bajet Pembangunan', rating: 4, krisis: -4, rizab: 2, dewan: 0.03 }, berhemat: { ikon: '🪙', nama: 'Bajet Berhemat', rizab: -2, pop: -3, rakan: -4, dewan: 0 } },
      kementerian: [{ kod: 'pendidikan', ikon: '📚', nama: 'Pendidikan', bajet: 64.0, rakyat: true }, { kod: 'kesihatan', ikon: '🏥', nama: 'Kesihatan', bajet: 45.0, rakyat: true }, { kod: 'pertahanan', ikon: '🛡️', nama: 'Pertahanan', bajet: 21.0 },
        { kod: 'dalamnegeri', ikon: '🚓', nama: 'Dalam Negeri', bajet: 20.0 }, { kod: 'kerjaraya', ikon: '🏗️', nama: 'Kerja Raya', bajet: 14.5 }, { kod: 'luarbandar', ikon: '🌾', nama: 'Luar Bandar', bajet: 11.0, rakyat: true }] }
  };

  function adalahPM(p) { var P = PM(); return !!(p && P && P.isPrimeMinister(p)); }
  function blokPN(p) { var G = modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js'); return /^(PAS|BERSATU|GERAKAN)$/.test(String(p && (G ? G.wakilKod(p) : p.parti) || '')); }
  function kerajaanNegeri(p, n) {
    var P = PRU(), v = null;
    if (P && P.kerajaanSemasa && P.negeriADUN && String(P.negeriADUN(p)).toLowerCase() === n.toLowerCase() && P.pegang(p, 'ADUN')) { v = P.kerajaanSemasa(p, 'ADUN'); }
    var kn = p && p.kerusiNasional, dn = kn && kn.dun; if (v === null && dn && String(dn.negeri || p.negeri || '').toLowerCase() === n.toLowerCase() && !/^(Sabah|Sarawak)$/.test(n)) { v = dn.kerajaan >= Math.floor(dn.jumlah / 2) + 1; }   // v16.70 (baris 253): ikut kad Kerusi DUN
    if (v === true) { return 'sekutu'; } if (v === false) { return 'pembangkang'; }
    var NLn = modul('MyPolitikNegeriLain', 'negeri-lain.js'), kw = NLn && p ? NLn.kawan(p, n) : null; if (kw !== null) { return kw ? 'sekutu' : 'pembangkang'; }   // v17.42 (baris 459)
    var pn = CONFIG.NEGERI_PN.indexOf(n) >= 0; return pn === blokPN(p) ? 'sekutu' : 'pembangkang';
  }
  function getPPM(p) {
    var x = p && p.ppm && typeof p.ppm === 'object' ? salin(p.ppm) : {}, I = CONFIG.ISTANA, H = CONFIG.HUB_NEGERI;
    x.istana = x.istana || { hub: I.awal, titah: null, lantik: null, hadap: 0, istiadat: 0, hadapTerakhir: idx(p) };
    x.negeri = x.negeri || { hub: {}, tuntutan: null, peruntukan: -99, mkn: 0 };
    CONFIG.NEGERI.forEach(function (n) { if (x.negeri.hub[n] === undefined) { x.negeri.hub[n] = /^(Sabah|Sarawak)$/.test(n) ? H.borneo : kerajaanNegeri(p, n) === 'sekutu' ? H.sekutu : H.pembangkang; } });
    x.menteri = x.menteri || { kpi: {}, setia: {}, rendah: {}, arahan: null, mesy: 0, arahanBulan: 0, ganti: {} };
    x.bajet = x.bajet || { tahun: 0, tema: 'rakyat', laras: {}, lulus: 0 };
    return x;
  }
  function simpan(x, kesan, log, patch) { var pt = Object.assign({ ppm: x }, patch || {}); return S().applyEffects(kesan || {}, { kiraTindakan: !!log, patch: pt, log: log }); }
  function ap(p, n) { return (Number(p.ap) || 0) >= n ? '' : 'AP tidak mencukupi (perlu ' + n + ').'; }
  function rizab(p, patch, bilion) { if (!p.mof && adalahPM(p)) { p.mof = modul('MyPolitikMOF', 'mof.js').getMOF({}); } if (p.mof && typeof p.mof === 'object') { var mf = salin(p.mof); mf.nationalTreasury = Math.round(((Number(mf.nationalTreasury) || 0) - bilion) * 10) / 10; patch.mof = mf; return true; } return false; }
  /** Kesan pada Pejabat PM (pm.js): stabil, krisis, rakan, borneo. */
  function kesanPM(p, patch, d) {
    var P = PM(); if (!P || !(d.stabil || d.krisis || d.rakan || d.borneo)) { return; }
    var m = salin(P.getPM(p));
    if (d.stabil) { m.cabinetStability = clamp(m.cabinetStability + d.stabil, 0, 100); }
    if (d.krisis) { m.nationalCrisisLevel = clamp(m.nationalCrisisLevel + d.krisis, 0, 100); }
    if (d.rakan && m.blok.rakan) { m.blok.rakan.kepuasan = clamp(m.blok.rakan.kepuasan + d.rakan, 0, 100); }
    if (d.borneo && m.blok.borneo) { m.blok.borneo.kepuasan = clamp(m.blok.borneo.kepuasan + d.borneo, 0, 100); }
    patch.pm = m;
  }
  function kesanIntegriti(p, patch, n) { var I = INT(); if (I && n) { var ig = I.getIntegriti(p); ig.skor = clamp(ig.skor + n, 0, 100); patch.integriti = ig; } }
  function kesanKB(d) { var K = KB(); if (K && K.laras && (d.pop || d.rating)) { K.laras({ pop: d.pop || 0, rating: d.rating || 0 }); } }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }

  /* ---------- 👑 Istana ---------- */
  /** Dipanggil oleh pm.js isytiharDarurat: perkenan YDPA (Hubungan >= 60 = sentiasa; jika tidak, peluang = Hubungan%). */
  function perkenanDarurat(p, o) { if (!p || !p.ppm) { return true; } var h = getPPM(p).istana.hub; return h >= CONFIG.ISTANA.perkenan || rng(o)() < h / 100; }
  function jawabTitah(cara) {
    var p = S().loadPlayer(), x = getPPM(p), I = CONFIG.ISTANA; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    var t = x.istana.titah && CONFIG.TITAH.filter(function (z) { return z.id === x.istana.titah.id; })[0]; if (!t) { return { ok: false, ralat: 'Tiada titah menunggu.' }; }
    var patch = {}, kesan = {}, mesej;
    if (cara === 'junjung') {
      var e = ap(p, I.junjungAp); if (e) { return { ok: false, ralat: e }; }
      kesan.ap = -I.junjungAp; x.istana.hub = clamp(x.istana.hub + I.junjungHub, 0, 100);
      kesanPM(p, patch, { krisis: t.kesan.krisis || 0 }); kesanIntegriti(p, patch, t.kesan.integriti || 0);
      mesej = 'Titah dijunjung: Hubungan Istana +' + I.junjungHub + '.';
    } else { x.istana.hub = clamp(x.istana.hub + I.maklumHub, 0, 100); mesej = 'Titah diambil maklum: Hubungan Istana ' + I.maklumHub + '.'; }
    x.istana.titah = null;
    var r = simpan(x, kesan, { tindakan: 'ppm_titah', nama: 'Titah: ' + t.teks, peringkat: 'ahli' }, patch);
    if (r.ok && cara === 'junjung') { kesanKB({ pop: t.kesan.pop || 0 }); }
    return r.ok ? { ok: true, mesej: mesej } : r;
  }
  function menghadap() {
    var p = S().loadPlayer(), x = getPPM(p), H = CONFIG.ISTANA.hadap; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    if (x.istana.hadap === idx(p)) { return { ok: false, ralat: 'Menghadap sekali sebulan.' }; }
    var e = ap(p, H.ap); if (e) { return { ok: false, ralat: e }; }
    x.istana.hadap = idx(p); x.istana.hadapTerakhir = idx(p); x.istana.hub = clamp(x.istana.hub + H.hub, 0, 100);
    var r = simpan(x, { ap: -H.ap }, { tindakan: 'ppm_hadap', nama: 'Menghadap Yang di-Pertuan Agong', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Menghadap mingguan: Hubungan Istana +' + H.hub + '.' } : r;
  }
  function istiadat() {
    var p = S().loadPlayer(), x = getPPM(p), T = CONFIG.ISTANA.istiadat; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    if (x.istana.istiadat === idx(p)) { return { ok: false, ralat: 'Majlis istiadat sekali sebulan.' }; }
    if ((Number(p.myr) || 0) < T.myr) { return { ok: false, ralat: 'Dana tidak mencukupi (perlu RM ' + T.myr.toLocaleString('en') + ').' }; }
    x.istana.istiadat = idx(p); x.istana.hub = clamp(x.istana.hub + T.hub, 0, 100);
    var r = simpan(x, { myr: -T.myr, reputasi: T.reputasi }, { tindakan: 'ppm_istiadat', nama: 'Majlis istiadat', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Majlis istiadat: Reputasi +' + T.reputasi + ', Hubungan Istana +' + T.hub + '.' } : r;
  }
  function nasihatLantik(cara) {
    var p = S().loadPlayer(), x = getPPM(p), L = CONFIG.LANTIK_PILIH[cara]; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    var j = x.istana.lantik && CONFIG.LANTIK.filter(function (z) { return z.id === x.istana.lantik.id; })[0]; if (!j || !L) { return { ok: false, ralat: 'Tiada pelantikan menunggu.' }; }
    var patch = {}; x.istana.hub = clamp(x.istana.hub + L.hub, 0, 100); x.istana.lantik = null;
    kesanIntegriti(p, patch, L.integriti || 0); kesanPM(p, patch, { stabil: L.stabil || 0 });
    var r = simpan(x, {}, { tindakan: 'ppm_lantik', nama: 'Nasihat pelantikan ' + j.nama, peringkat: 'ahli' }, patch);
    return r.ok ? { ok: true, mesej: j.nama + ' dilantik: ' + (cara === 'wibawa' ? 'Hubungan Istana +' + L.hub + ', Integriti Parti +' + L.integriti + '.' : 'Kestabilan kabinet +' + L.stabil + ', Hubungan Istana ' + L.hub + '.') } : r;
  }

  /* ---------- 🗺️ Negeri ---------- */
  function jawabNegeri(cara, o) {
    var p = S().loadPlayer(), x = getPPM(p), J = CONFIG.JAWAB_NEGERI, t = x.negeri.tuntutan; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    if (!t) { return { ok: false, ralat: 'Tiada tuntutan negeri.' }; }
    var n = t.negeri, patch = {}, kesan = {}, mesej, h = x.negeri.hub;
    if (cara === 'tunai') { var adaR = rizab(p, patch, J.tunai.rizab); h[n] = clamp(h[n] + J.tunai.hub, 0, 100); var bo = /^(Sabah|Sarawak)$/.test(n); if (bo) { kesanPM(p, patch, { borneo: J.tunai.borneo }); }
      mesej = 'Tuntutan ' + n + ' ditunaikan sebahagian: Hubungan ' + n + ' +' + J.tunai.hub + (bo ? ', blok Sabah & Sarawak +' + J.tunai.borneo : '') + (adaR ? ', Rizab MOF −RM ' + J.tunai.rizab.toFixed(1) + ' bilion' : '') + '.'; }
    else if (cara === 'runding') { var e = ap(p, J.runding.ap); if (e) { return { ok: false, ralat: e }; } kesan.ap = -J.runding.ap; var ok = rng(o)() < J.runding.peluang; h[n] = clamp(h[n] + (ok ? J.runding.jaya : J.runding.gagal), 0, 100);
      mesej = ok ? 'Jawatankuasa khas mencapai kompromi: Hubungan ' + n + ' +' + J.runding.jaya + '.' : 'Rundingan buntu: Hubungan ' + n + ' ' + J.runding.gagal + '.'; }
    else if (cara === 'tangguh') { h[n] = clamp(h[n] + J.tangguh.hub, 0, 100); mesej = 'Tuntutan ditangguhkan: Hubungan ' + n + ' ' + J.tangguh.hub + '.'; }
    else { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    x.negeri.tuntutan = null;
    var r = simpan(x, kesan, { tindakan: 'ppm_negeri', nama: 'Tuntutan ' + n, peringkat: 'ahli' }, patch);
    return r.ok ? { ok: true, mesej: mesej } : r;
  }
  function bolehPeruntukan(p, x) { return idx(p) - (x.negeri.peruntukan || -99) >= CONFIG.PERUNTUKAN.selang; }
  function peruntukan(n) {
    var p = S().loadPlayer(), x = getPPM(p), C = CONFIG.PERUNTUKAN, patch = {}; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    if (CONFIG.NEGERI.indexOf(n) < 0) { return { ok: false, ralat: 'Negeri tidak sah.' }; }
    if (!bolehPeruntukan(p, x)) { return { ok: false, ralat: 'Peruntukan khas sekali setiap ' + C.selang + ' bulan.' }; }
    x.negeri.peruntukan = idx(p); x.negeri.hub[n] = clamp(x.negeri.hub[n] + C.hub, 0, 100); var adaR = rizab(p, patch, C.rizab);
    var r = simpan(x, {}, { tindakan: 'ppm_peruntukan', nama: 'Peruntukan khas ' + n, peringkat: 'ahli' }, patch);
    return r.ok ? { ok: true, mesej: 'Peruntukan khas ' + n + ': Hubungan +' + C.hub + (adaR ? ', Rizab MOF −RM ' + C.rizab.toFixed(1) + ' bilion' : '') + '.' } : r;
  }
  function mkn() {
    var p = S().loadPlayer(), x = getPPM(p), C = CONFIG.MKN; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    if (x.negeri.mkn === p.tahun) { return { ok: false, ralat: 'Majlis Kewangan Negara sekali setahun.' }; }
    var e = ap(p, C.ap); if (e) { return { ok: false, ralat: e }; }
    x.negeri.mkn = p.tahun; CONFIG.NEGERI.forEach(function (n) { x.negeri.hub[n] = clamp(x.negeri.hub[n] + C.hub, 0, 100); });
    var r = simpan(x, { ap: -C.ap }, { tindakan: 'ppm_mkn', nama: 'Mesyuarat Majlis Kewangan Negara', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Mesyuarat Majlis Kewangan Negara: hubungan semua negeri +' + C.hub + '.' } : r;
  }

  /* ---------- 👥 Menteri ---------- */
  function senaraiMenteri(p) {
    var J = JM(), L = J && J.senarai ? J.senarai(p) : null, U = J && J.CONFIG ? J.CONFIG.UTAMA : []; if (!L) { return []; }
    var x = getPPM(p), M = CONFIG.MENTERI;
    return L.filter(function (r) { return U.indexOf(r.portfolio) >= 0 && !r.anda && r.menteri; }).map(function (r) {
      var gn = x.menteri.ganti[r.portfolio], nama = gn ? gn.nama : r.menteri, asas = gn ? gn.kecekapan : M.min + hash(nama) % (M.maks - M.min + 1);
      var kpi = x.menteri.kpi[r.portfolio]; if (kpi === undefined) { kpi = asas; }
      var setia = x.menteri.setia[r.portfolio]; if (setia === undefined) { setia = M.setiaAwal; }
      return { portfolio: r.portfolio, nama: nama, jenis: gn ? gn.jenis : r.jenis, parti: (gn ? gn.parti : r.parti) || ((gn ? gn.jenis : r.jenis) === 'anda' ? p.parti : ''), asas: asas, kpi: Math.round(kpi), setia: setia, rendah: x.menteri.rendah[r.portfolio] || 0, arahan: x.menteri.arahan && x.menteri.arahan.portfolio === r.portfolio && x.menteri.arahan.hingga > idx(p) ? x.menteri.arahan : null };
    });
  }
  function cariMenteri(p, port) { return senaraiMenteri(p).filter(function (m) { return m.portfolio === port; })[0] || null; }
  function arahan(port, fokus) {
    var p = S().loadPlayer(), x = getPPM(p), M = CONFIG.MENTERI, F = CONFIG.FOKUS[fokus], m = cariMenteri(p, port), patch = {};
    if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; } if (!m || !F) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (x.menteri.arahanBulan === idx(p)) { return { ok: false, ralat: 'Arahan khas sekali sebulan.' }; }
    var e = ap(p, M.arahanAp); if (e) { return { ok: false, ralat: e }; }
    x.menteri.arahanBulan = idx(p); x.menteri.arahan = { portfolio: port, fokus: fokus, hingga: idx(p) + M.arahanBulan };
    x.menteri.kpi[port] = clamp(m.kpi + M.arahanKpi, 0, 100); kesanPM(p, patch, { krisis: F.kesan.krisis || 0 });
    var r = simpan(x, { ap: -M.arahanAp }, { tindakan: 'ppm_arahan', nama: 'Arahan khas: ' + port, peringkat: 'ahli' }, patch);
    if (r.ok) { kesanKB({ pop: F.kesan.pop || 0, rating: F.kesan.rating || 0 }); }
    return r.ok ? { ok: true, mesej: 'Arahan khas kepada ' + port + ' (fokus ' + F.nama + '): KPI +' + M.arahanKpi + '.' } : r;
  }
  function teguran(port) {
    var p = S().loadPlayer(), x = getPPM(p), M = CONFIG.MENTERI, m = cariMenteri(p, port);
    if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; } if (!m) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if ((x.menteri.tegur || {})[port] === idx(p)) { return { ok: false, ralat: 'Menteri ini sudah ditegur bulan ini.' }; }
    x.menteri.tegur = x.menteri.tegur || {}; x.menteri.tegur[port] = idx(p);
    x.menteri.kpi[port] = clamp(m.kpi + M.teguranKpi, 0, 100); x.menteri.setia[port] = clamp(m.setia + M.teguranSetia, 0, 100);
    var r = simpan(x, {}, { tindakan: 'ppm_tegur', nama: 'Teguran: ' + port, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: m.nama + ' ditegur: KPI +' + M.teguranKpi + ', Kesetiaan menteri ' + M.teguranSetia + '.' } : r;
  }
  function calonGanti(p, port) {
    var RK = modul('MyPolitikJemaahRakan', 'jemaah-rakan.js'), lr = []; try { lr = RK ? RK.rakan(p) : []; } catch (eR) { lr = []; }
    var x = getPPM(p), D = DT(), n = (x.menteri.gantiBil || 0), r = S().rngBerbenih(String(p.id || p.nama || 'nusa') + '|ppm|' + port + '|' + n), out = [], M = CONFIG.MENTERI;
    for (var i = 0; i < 3; i++) {
      var jenis = r() < 0.6 ? 'anda' : r() < 0.6 ? 'rakan' : 'borneo', nm = D && D.janaNama ? D.janaNama(r, r() < 0.75 ? 'L' : 'P', 'dato', {}).replace(/^Datin( Paduka)? /, "Dato' ") : 'Calon ' + (i + 1);
      var pt = jenis === 'anda' ? p.parti : RK && RK.partiNama ? RK.partiNama(lr, jenis, nm, i + n) : ''; if (!pt) { jenis = 'anda'; pt = p.parti; }   // v17.16 (baris 390)
      out.push({ id: 'c' + i, nama: nm, jenis: jenis, parti: pt, kecekapan: Math.round(M.min + r() * (M.maks + 5 - M.min)) });
    }
    return out;
  }
  function bolehGanti(p) { var J = p && p.jemaah; return J && J.umum ? '' : 'Bentuk Jemaah Menteri dahulu.'; }
  function ganti(port, id) {
    var p = S().loadPlayer(), x = getPPM(p), M = CONFIG.MENTERI, m = cariMenteri(p, port), patch = {};
    if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; } if (!m) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var sb = bolehGanti(p) || ap(p, M.gantiAp); if (sb) { return { ok: false, ralat: sb }; }
    var c = calonGanti(p, port).filter(function (z) { return z.id === id; })[0]; if (!c) { return { ok: false, ralat: 'Calon tidak sah.' }; }
    x.menteri.ganti[port] = { nama: c.nama, jenis: c.jenis, parti: c.parti, kecekapan: c.kecekapan }; x.menteri.gantiBil = (x.menteri.gantiBil || 0) + 1;
    x.menteri.kpi[port] = c.kecekapan; x.menteri.setia[port] = M.setiaAwal; x.menteri.rendah[port] = 0;
    var j = salin(p.jemaah); (j.senarai || []).forEach(function (r) { if (r.portfolio === port) { r.menteri = c.nama; r.jenis = c.jenis; r.parti = c.parti; } }); patch.jemaah = j;
    kesanPM(p, patch, { stabil: M.gantiStabil });
    var r = simpan(x, { ap: -M.gantiAp }, { tindakan: 'ppm_ganti', nama: port + ': ' + c.nama + ' menggantikan ' + m.nama, peringkat: 'ahli' }, patch);
    return r.ok ? { ok: true, mesej: c.nama + ' dilantik ' + port + ' menggantikan ' + m.nama + '. Kestabilan kabinet ' + M.gantiStabil + '.' } : r;
  }
  function mesyJemaah() {
    var p = S().loadPlayer(), x = getPPM(p), M = CONFIG.MENTERI, patch = {}; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    if (x.menteri.mesy === idx(p)) { return { ok: false, ralat: 'Mesyuarat Jemaah Menteri sekali sebulan.' }; }
    var e = ap(p, M.mesyAp); if (e) { return { ok: false, ralat: e }; }
    x.menteri.mesy = idx(p); kesanPM(p, patch, { stabil: M.mesyStabil });
    var r = simpan(x, { ap: -M.mesyAp }, { tindakan: 'ppm_mesy', nama: 'Mesyuarat Jemaah Menteri', peringkat: 'ahli' }, patch);
    return r.ok ? { ok: true, mesej: 'Mesyuarat Jemaah Menteri: Kestabilan kabinet +' + M.mesyStabil + '.' } : r;
  }

  /* ---------- 💰 Bajet ---------- */
  function mofPemain(p) { var MF = modul('MyPolitikMOF', 'mof.js'); return !!(MF && MF.aktif && MF.aktif(p)); }
  function bajetBuka(p) { var x = getPPM(p); return CONFIG.BAJET.bulan.indexOf(parseInt(p.bulan, 10)) >= 0 && x.bajet.lulus !== p.tahun; }
  function draf(p) { var x = getPPM(p); if (x.bajet.tahun !== p.tahun) { x.bajet = { tahun: p.tahun, tema: 'rakyat', laras: {}, lulus: x.bajet.lulus || 0 }; } return x; }
  function pilihTema(t) {
    var p = S().loadPlayer(); if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; } if (!bajetBuka(p)) { return { ok: false, ralat: 'Bajet dibuka bulan 9 dan 10, sekali setahun.' }; }
    if (!CONFIG.BAJET.tema[t]) { return { ok: false, ralat: 'Tema tidak sah.' }; }
    var x = draf(p); x.bajet.tema = t; var r = simpan(x, {}); return r.ok ? { ok: true, senyap: true } : r;
  }
  function larasBajet(kod, arah) {
    var p = S().loadPlayer(), B = CONFIG.BAJET; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; } if (!bajetBuka(p)) { return { ok: false, ralat: 'Bajet dibuka bulan 9 dan 10, sekali setahun.' }; }
    if (!B.kementerian.some(function (k) { return k.kod === kod; })) { return { ok: false, ralat: 'Kementerian tidak sah.' }; }
    var x = draf(p), v = (x.bajet.laras[kod] || 0) + (arah > 0 ? B.langkah : -B.langkah); if (Math.abs(v) > B.had) { return { ok: false, ralat: 'Pelarasan maksimum ±' + B.had + '%.' }; }
    x.bajet.laras[kod] = v; var r = simpan(x, {}); return r.ok ? { ok: true, senyap: true } : r;
  }
  function nilaiBajet(p) {
    var x = draf(p), B = CONFIG.BAJET, t = B.tema[x.bajet.tema], d = { pop: t.pop || 0, rating: t.rating || 0, krisis: t.krisis || 0, rakan: t.rakan || 0, rizab: t.rizab || 0, dewan: t.dewan || 0 };
    B.kementerian.forEach(function (k) { var v = x.bajet.laras[k.kod] || 0; if (!v) { return; } var s = v > 0 ? 1 : -1; if (k.rakyat) { d.pop += s; } else { d.rating += s; } d.rizab += Math.round(k.bajet * v / 100 * 10) / 10; });
    d.rizab = Math.round(d.rizab * 10) / 10; return d;
  }
  function luluskanBajet() {
    var p = S().loadPlayer(), B = CONFIG.BAJET, patch = {}; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    if (mofPemain(p)) { return { ok: false, ralat: 'Bajet diurus di Kementerian Kewangan.' }; }
    if (!bajetBuka(p)) { return { ok: false, ralat: 'Bajet dibuka bulan 9 dan 10, sekali setahun.' }; }
    var e = ap(p, B.ap); if (e) { return { ok: false, ralat: e }; }
    var x = draf(p), d = nilaiBajet(p), t = B.tema[x.bajet.tema]; x.bajet.lulus = p.tahun;
    if (d.rizab) { rizab(p, patch, d.rizab); }
    if (p.mof && typeof p.mof === 'object') { var mf = patch.mof || salin(p.mof); mf.ministryBudgets = mf.ministryBudgets || {}; B.kementerian.forEach(function (k) { var v = x.bajet.laras[k.kod] || 0; var asal = Number(mf.ministryBudgets[k.kod]) || k.bajet; mf.ministryBudgets[k.kod] = Math.round(asal * (1 + v / 100) * 10) / 10; }); patch.mof = mf; }
    kesanPM(p, patch, { krisis: d.krisis, rakan: d.rakan });
    var r = simpan(x, { ap: -B.ap }, { tindakan: 'ppm_bajet', nama: t.nama + ' ' + (Number(p.tahun) + 1) + ' diluluskan Jemaah Menteri', peringkat: 'ahli' }, patch);
    if (r.ok) { kesanKB({ pop: d.pop, rating: d.rating }); }
    return r.ok ? { ok: true, mesej: t.nama + ' diluluskan Jemaah Menteri dan sedia dibentang di Dewan Rakyat (bulan 10). ' + ['Populariti ' + tanda(d.pop), 'Tadbir Urus ' + tanda(d.rating)].filter(function (z) { return !/ 0$/.test(z); }).join(', ') + '.' } : r;
  }
  /** Dipanggil oleh dewan.js mulaBentang (Bajet): tambahan sokongan asas jika PM meluluskan Bajet tahun ini. */
  function larasDewan(p) { if (!p || !p.ppm || !p.ppm.bajet || p.ppm.bajet.lulus !== p.tahun) { return 0; } var t = CONFIG.BAJET.tema[p.ppm.bajet.tema]; return t ? t.dewan : 0; }

  /* ---------- Bulanan (calendar.js) ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !adalahPM(p)) { return { peristiwa: ev }; }
    if (!p.mof) { Sv.applyEffects({}, { kiraTindakan: false, patch: { mof: modul('MyPolitikMOF', 'mof.js').getMOF({}) } }); p = Sv.loadPlayer(); }   // v17.19 (baris 393): rizab negara wujud untuk setiap PM
    var x = getPPM(p), r = rng(o), I = CONFIG.ISTANA, H = CONFIG.HUB_NEGERI, M = CONFIG.MENTERI, patch = {}, d = { pop: 0, rating: 0 }, ini = idx(p), stabil = 0;
    /* Istana */
    if (ini - (x.istana.hadapTerakhir || ini) >= 3) { x.istana.hub = clamp(x.istana.hub - I.susut, 0, 100); }
    if (x.istana.titah) { if (ini - x.istana.titah.bulan >= 2) { x.istana.hub = clamp(x.istana.hub + I.titahAbai, 0, 100); x.istana.titah = null; ev.push({ jenis: 'kabinet', mesej: 'Titah Yang di-Pertuan Agong tidak dijawab: Hubungan Istana ' + I.titahAbai + '.' }); } }
    else if (r() < I.titahPeluang) { var tt = CONFIG.TITAH[Math.floor(r() * CONFIG.TITAH.length)]; x.istana.titah = { id: tt.id, bulan: ini }; ev.push({ jenis: 'kabinet', mesej: 'Titah Yang di-Pertuan Agong: "' + tt.teks + '". Jawab di Pejabat PM › Istana.' }); }
    if (!x.istana.lantik && r() < I.lantikPeluang) { var lj = CONFIG.LANTIK[Math.floor(r() * CONFIG.LANTIK.length)]; x.istana.lantik = { id: lj.id, bulan: ini }; ev.push({ jenis: 'kabinet', mesej: 'Jawatan ' + lj.nama + ' kosong: persembahkan nasihat pelantikan kepada Istana.' }); }
    if (x.istana.hub < I.rendah && r() < I.tegurPeluang) { d.pop += I.tegurPop; ev.push({ jenis: 'kabinet', mesej: 'Istana menegur kerajaan secara terbuka: Populariti ' + I.tegurPop + '.' }); }
    /* Negeri */
    CONFIG.NEGERI.forEach(function (n) {
      var v = x.negeri.hub[n], sek = kerajaanNegeri(p, n) === 'sekutu';
      if (sek && v < H.sasaranSekutu) { v += 1; } else if (!sek) { v -= H.susutPembangkang; }
      x.negeri.hub[n] = clamp(v, 0, 100);
      if (!sek && x.negeri.hub[n] < H.rendah) { d.pop += H.rendahPop / 4; }
    });
    d.pop = Math.round(d.pop);
    var tn = x.negeri.tuntutan;
    if (tn) { if (ini - tn.bulan >= 2) { x.negeri.hub[tn.negeri] = clamp(x.negeri.hub[tn.negeri] + CONFIG.TUNTUTAN_ABAI, 0, 100); x.negeri.tuntutan = null; ev.push({ jenis: 'kabinet', mesej: 'Tuntutan ' + tn.negeri + ' tidak dijawab: Hubungan ' + CONFIG.TUNTUTAN_ABAI + '.' }); } }
    else if (r() < CONFIG.TUNTUTAN_PELUANG) {
      var calon = CONFIG.NEGERI.slice().sort(function (a, b) { return x.negeri.hub[a] - x.negeri.hub[b]; }).slice(0, 4), nn = calon[Math.floor(r() * calon.length)];
      x.negeri.tuntutan = { negeri: nn, bulan: ini }; ev.push({ jenis: 'kabinet', mesej: 'Tuntutan negeri: ' + nn + ' menuntut ' + (CONFIG.TUNTUTAN[nn] || CONFIG.TUNTUTAN.lain) + '. Jawab di Pejabat PM › Negeri.' });
    }
    /* Menteri */
    var L = senaraiMenteri(p), jum = 0;
    L.forEach(function (m) {
      var sas = m.asas + (m.arahan ? M.arahanKpi : 0), k = m.kpi + (sas - m.kpi) * M.alir + (r() * 2 - 1) * M.bising;
      k = clamp(Math.round(k), 0, 100); x.menteri.kpi[m.portfolio] = k; jum += k;
      if (k < M.rendah) { x.menteri.rendah[m.portfolio] = (x.menteri.rendah[m.portfolio] || 0) + 1; if (x.menteri.rendah[m.portfolio] === M.rendahBulan) { d.pop += M.rendahPop; ev.push({ jenis: 'kabinet', mesej: 'Media mendedahkan prestasi lemah ' + m.portfolio + ' (' + m.nama + '): Populariti ' + M.rendahPop + '.' }); } }
      else { x.menteri.rendah[m.portfolio] = 0; }
      if (m.setia < M.setiaRendah) { stabil += M.setiaStabil; }
    });
    if (x.menteri.arahan && x.menteri.arahan.hingga <= ini) { x.menteri.arahan = null; }
    if (L.length) { d.rating += Math.round((jum / L.length - 55) / 10); }
    if (stabil) { kesanPM(p, patch, { stabil: stabil }); }
    Sv.applyEffects({}, { kiraTindakan: false, patch: Object.assign({ ppm: x }, patch) });
    kesanKB(d);
    return { peristiwa: ev };
  }

  function keadaan(p) {
    var x = getPPM(p), I = CONFIG.ISTANA, ini = idx(p), dr = x.bajet.tahun === p.tahun ? x.bajet : { tema: 'rakyat', laras: {} };
    return {
      aktif: adalahPM(p), rizab: modul('MyPolitikMOF', 'mof.js').rizab(p),
      istana: { hub: x.istana.hub, perkenan: x.istana.hub >= I.perkenan, titah: x.istana.titah ? CONFIG.TITAH.filter(function (t) { return t.id === x.istana.titah.id; })[0] : null,
        lantik: x.istana.lantik ? CONFIG.LANTIK.filter(function (t) { return t.id === x.istana.lantik.id; })[0] : null, hadapBoleh: x.istana.hadap !== ini, istiadatBoleh: x.istana.istiadat !== ini },
      negeri: { senarai: CONFIG.NEGERI.map(function (n) { return { nama: n, kerajaan: kerajaanNegeri(p, n), hub: x.negeri.hub[n] }; }),
        tuntutan: x.negeri.tuntutan ? { negeri: x.negeri.tuntutan.negeri, teks: CONFIG.TUNTUTAN[x.negeri.tuntutan.negeri] || CONFIG.TUNTUTAN.lain } : null,
        peruntukanBoleh: bolehPeruntukan(p, x), mknBoleh: x.negeri.mkn !== p.tahun },
      menteri: { senarai: senaraiMenteri(p), arahanBoleh: x.menteri.arahanBulan !== ini, mesyBoleh: x.menteri.mesy !== ini, gantiSebab: bolehGanti(p) },
      bajet: { buka: bajetBuka(p), mof: mofPemain(p), lulus: x.bajet.lulus === p.tahun, tema: dr.tema, laras: dr.laras, nilai: nilaiBajet(p) }
    };
  }

  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, getPPM: getPPM, keadaan: keadaan, perkenanDarurat: perkenanDarurat, kerajaanNegeri: kerajaanNegeri,
    jawabTitah: jawabTitah, menghadap: menghadap, istiadat: istiadat, nasihatLantik: nasihatLantik,
    jawabNegeri: jawabNegeri, peruntukan: peruntukan, mkn: mkn,
    senaraiMenteri: senaraiMenteri, arahan: arahan, teguran: teguran, calonGanti: calonGanti, ganti: ganti, mesyJemaah: mesyJemaah,
    pilihTema: pilihTema, larasBajet: larasBajet, luluskanBajet: luluskanBajet, larasDewan: larasDewan, prosesBulan: prosesBulan };
});
