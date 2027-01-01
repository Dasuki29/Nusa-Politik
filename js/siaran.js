/* ==========================================================================
   Nusa Politik — js/siaran.js   (v17.51)
   Baris 265 dan 358 (mockup v18-siaran-animasi dipersetujui). Paparan 2D sahaja (SVG dan CSS, tiada muat turun); tiada kesan kepada permainan.
     1. live(): wartawan dan pemain bergerak dalam modal Sidang Media (js/media-ui.js), bilangan penonton dan reaksi ikut jawapan.
     2. penamaan(): Hari Penamaan Calon PRU dan PRK: serah borang, berjalan bersama penyokong (js/pru-ui.js). Setiap babak 6 saat, boleh dilangkau.
     3. detik(): menang, kalah tipis (beza 10 mata peratus atau kurang) dan kalah besar bagi PRU, PRK dan pemilihan parti (js/pru-ui.js, js/app.js).
     4. Tetapan Animasi dalam Menu: penuh, penting (detik keputusan sahaja) atau tutup. Tutup turut mematikan babak 3D (kunci nusa-gelaran-3d).
   Peranti yang meminta kurang gerakan: babak tidak dimainkan. Ujian automatik: hanya jika W.__UJI_SIARAN__.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave, A = W.MyPolitikAvatar, KUNCI = 'nusa-animasi', MASA = 6000, TIPIS = 10; if (!D || !S || !A) { return; }
  var el = null, lepas = null, jam = null, penonton = 0, lalu = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function mod() { try { var v = W.localStorage.getItem(KUNCI); return v === 'penting' || v === 'tutup' ? v : 'penuh'; } catch (e) { return 'penuh'; } }
  function setMod(v) { try { if (v === 'penuh') { W.localStorage.removeItem(KUNCI); } else { W.localStorage.setItem(KUNCI, v); } if (v === 'tutup') { W.localStorage.setItem('nusa-gelaran-3d', '0'); } else { W.localStorage.removeItem('nusa-gelaran-3d'); } } catch (e) { /* abai */ } }
  function kurangGerak() { try { return W.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function boleh(penting) { var m = mod(); return !el && m !== 'tutup' && (m === 'penuh' || penting) && !kurangGerak() && !(W.navigator.webdriver && !W.__UJI_SIARAN__); }

  /* ---------- Orang ---------- */
  /** Kandungan avatar tanpa latar: mata boleh berkelip, mulut boleh bergerak. Pulang { isi, baju, kulit }. */
  function orang(kod, parti, cakap) {
    var s = A.svg(kod, parti ? { parti: parti } : {}), i = s.indexOf('<g clip-path'), isi = s.slice(s.indexOf('>', i) + 1, s.lastIndexOf('</g>')), bj = /d="M6 96 C8 76[^"]*" fill="(#[0-9A-Fa-f]{3,6})"/.exec(isi), kl = /<rect x="42" y="56"[^>]*fill="(#[0-9A-Fa-f]{3,6})"/.exec(isi) || /<ellipse cx="48" cy="4[5-8][\d.]*" rx="1[0-5][\d.]*" ry="1[5-8][\d.]*" fill="(#E[0-9A-Fa-f]{5}|#F[0-9A-Fa-f]{5}|#D[0-9A-Fa-f]{5}|#C[0-9A-Fa-f]{5})"/.exec(isi);
    isi = isi.replace(/<ellipse cx="(4[23][\d.]*|5[34][\d.]*)" cy="(4[56][\d.]*)" rx="2"[^>]*\/><circle[^>]*\/>/g, function (m, x, y) { return '<g class="sr-mata" style="transform-origin:' + x + 'px ' + y + 'px">' + m + '</g>'; });
    return { isi: isi + '<ellipse class="sr-mulut' + (cakap ? ' sr-mulut--' + cakap : '') + '" cx="48" cy="57.4" rx="3.9" ry="2.7" fill="#5B1A1A"/>', baju: bj ? bj[1] : '#2F3E5C', kulit: kl ? kl[1] : '#D9A97E' };
  }
  function saya(p, cakap) { var a = A.untuk(p), kod = a.kod === 'veteran' && p.demografik && p.demografik.jantina === 'Perempuan' ? 'veteran_p' : a.kod; return orang(kod, a.parti || p.parti, cakap); }
  function letak(o, x, y, s, kls, gaya, badan) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="' + (kls || '') + '"' + (gaya ? ' style="' + gaya + '"' : '') + '>' + (badan ? '<path d="M6 95h84v90H6z" fill="' + o.baju + '"/>' : '') + o.isi + '</g></g>'; }
  function lengan(d, o, tebal, hx, hy, r) { return '<path d="' + d + '" fill="none" stroke="#111" stroke-opacity=".22" stroke-width="' + (tebal + 4) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + o.baju + '" stroke-width="' + tebal + '" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' + hx + '" cy="' + hy + '" r="' + r + '" fill="' + o.kulit + '"/>'; }
  function bendera(p, x, y, s, lewat) { var P = W.MyPolitikParti, i = P && P.info && !p.mulaBebas ? P.info(p.parti) : null; return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="sr-bendera" style="animation-delay:-' + lewat + 's"><path d="M0 0V110" stroke="#5A4128" stroke-width="4" stroke-linecap="round"/><path d="M2 2h54v36H2z" fill="#fff" stroke="#111" stroke-width="1.5"/>' + (i && i.logo ? '<image href="' + esc(i.logo) + '" x="14" y="5" width="30" height="30" preserveAspectRatio="xMidYMid meet"/>' : '<circle cx="29" cy="20" r="10" fill="#6B7387"/>') + '</g></g>'; }
  function belakang(x, y, s, w, lewat) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="sr-angguk" style="animation-delay:-' + lewat + 's"><path d="M-34 90C-34 52-16 44 0 44S34 52 34 90Z" fill="' + w + '"/><circle cx="0" cy="24" r="19" fill="#1B1A1D"/></g></g>'; }
  function penyokong(p, i) { var k = ['pemuda', 'wanita', 'biasa', 'veteran', 'pemuda', 'wanita'][i % 6], a = A.untuk(Object.assign({}, p, { avatar: k })); return orang(a.kod, a.parti || p.parti); }
  function ramai(p, n, x, jarak, y, s) { var h = ''; for (var i = 0; i < n; i++) { h += letak(penyokong(p, i), x + i * jarak, y + (i % 2) * 10, s, 'sr-angguk', 'animation-delay:-' + (i * 0.23).toFixed(2) + 's', true); } return h; }

  /* ---------- Babak ---------- */
  var KERTAS = '<g class="sr-borang"><rect x="0" y="0" width="52" height="66" rx="3" fill="#fff" stroke="#111" stroke-width="2"/><path d="M9 14h34M9 25h34M9 36h24" stroke="#8A8F9C" stroke-width="3"/><path class="sr-cop" d="M30 50l6 7 12-15" fill="none" stroke="#0E7A3E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>';
  var BABAK = {
    borang: { tajuk: 'Hari Penamaan Calon', nota: 'Anda menyerahkan borang pencalonan.', latar: '#F1E4C6', lukis: function (p) {
      var a = saya(p), b = orang('biasa', 'BEBAS', 'dua');
      return '<rect width="360" height="640" fill="#F1E4C6"/><path d="M0 120h360v10H0z" fill="#D9C59A"/><g fill="#BFE0EE" stroke="#8C7446" stroke-width="5"><rect x="48" y="160" width="74" height="92"/><rect x="238" y="160" width="74" height="92"/></g><circle cx="180" cy="190" r="26" fill="#fff" stroke="#111" stroke-width="4"/><path d="M180 190V174M180 190l11 7" stroke="#111" stroke-width="4" stroke-linecap="round"/>' +
        letak(a, 22, 268, 1.7, 'sr-angguk') + letak(b, 178, 262, 1.7, 'sr-angguk', 'animation-delay:-.6s') + '<path d="M0 424h360v216H0z" fill="#8A5A34"/><path d="M0 424h360v16H0z" fill="#B47B4C"/><path d="M40 480h120v110H40zM200 480h120v110H200z" fill="none" stroke="#6E4526" stroke-width="5"/>' +
        '<g class="sr-hulur">' + lengan('M62 418 Q92 440 128 424', a, 24, 138, 420, 12) + '</g><g class="sr-terima">' + lengan('M300 418 Q270 440 236 424', b, 24, 226, 420, 12) + '</g><g transform="translate(132 366)">' + KERTAS + '</g>';
    } },
    jalan: { tajuk: 'Perarakan penyokong', nota: 'Penyokong mengiringi anda ke pusat penamaan.', latar: '#A9DCF0', lukis: function (p) {
      var a = saya(p, 'terus'), k = '', w = ['#F2B705', '#D8553A', '#3C8D7C', '#F3E6C8']; for (var i = 0; i < 8; i++) { k += '<g transform="translate(' + i * 100 + ' 0)"><path d="M0 190h96v170H0z" fill="' + w[i % 4] + '" stroke="#111" stroke-width="2"/><path d="M-3 180h102v16H-3z" fill="#7A3B2A"/><path d="M14 216h26v40H14zM56 216h26v40H56z" fill="#fff" stroke="#111" stroke-width="2"/><path d="M12 290h72v70H12z" fill="#4B3A2A"/></g>'; }
      return '<rect width="360" height="640" fill="#A9DCF0"/><circle cx="290" cy="110" r="34" fill="#FFE45C"/><g class="sr-kedai">' + k + '</g><path d="M0 360h360v280H0z" fill="#8D939E"/><path class="sr-garis" d="M-80 470H440" stroke="#fff" stroke-width="7" stroke-dasharray="40 40"/>' +
        bendera(p, 44, 200, 1.1, 0.2) + bendera(p, 262, 190, 1.1, 0.7) + ramai(p, 4, 6, 84, 286, 1) + letak(a, 90, 282, 1.9, 'sr-jalan', '', true) + belakang(60, 440, 1.5, '#33405E', 0) + belakang(180, 462, 1.6, '#7B2230', 0.4) + belakang(300, 440, 1.5, '#2C6B58', 0.8) + '<path d="M0 570h360v70H0z" fill="#33405E"/>';
    } },
    menang: { tajuk: 'Anda menang!', nota: 'Penyokong menjulang anda.', latar: '#1D2340', lukis: function (p) {
      var a = saya(p, 'terus'), c = '', w = ['#FFE45C', '#F2555A', '#4CC38A', '#5AB0F2', '#fff']; for (var i = 0; i < 26; i++) { c += '<rect class="sr-hujan" x="' + (i * 53 % 350) + '" y="-20" width="8" height="13" fill="' + w[i % 5] + '" style="animation-delay:-' + (i * 0.37 % 3).toFixed(2) + 's"/>'; }
      var tg = ''; [20, 74, 286, 338].forEach(function (x, j) { tg += '<g class="sr-angguk" style="animation-delay:-' + j * 0.2 + 's"><path d="M' + x + ' 520V' + (430 - j % 2 * 18) + '" stroke="' + ['#33405E', '#7B2230', '#2C6B58', '#B8860B'][j] + '" stroke-width="20" stroke-linecap="round"/><circle cx="' + x + '" cy="' + (418 - j % 2 * 18) + '" r="12" fill="#D9A97E"/></g>'; });
      return '<rect width="360" height="640" fill="#1D2340"/><path d="M40 0L150 420H0V60z" fill="#FFF3B0" opacity=".16"/><path d="M320 0L210 420H360V60z" fill="#FFF3B0" opacity=".16"/>' + bendera(p, 46, 210, 1.2, 0.1) + bendera(p, 254, 200, 1.2, 0.6) +
        '<g class="sr-julang">' + lengan('M122 424 Q48 340 82 238', a, 30, 84, 222, 16) + lengan('M238 424 Q312 340 278 238', a, 30, 276, 222, 16) + letak(a, 78, 236, 2.12, '') + '<path d="M90 430h180v90H90z" fill="' + a.baju + '"/></g>' + tg + ramai(p, 4, -4, 88, 448, 1.08) + belakang(50, 520, 1.5, '#33405E', 0) + belakang(180, 535, 1.6, '#7B2230', 0.4) + belakang(310, 520, 1.5, '#2C6B58', 0.8) + c;
    } },
    tipis: { tajuk: 'Kalah tipis', nota: 'Anda bersalam dengan lawan dan menerima keputusan.', latar: '#DCE6EE', lukis: function (p) {
      var a = saya(p), b = orang(p.demografik && p.demografik.jantina === 'Perempuan' ? 'wanita' : 'biasa', 'BEBAS');
      return '<rect width="360" height="640" fill="#DCE6EE"/><path d="M0 130h360v250H0z" fill="#B9CBD8"/><path d="M0 130q45 40 90 0t90 0 90 0 90 0v-20H0z" fill="#8FA9BC"/><path d="M0 430h360v210H0z" fill="#7C8C99"/>' +
        letak(a, 8, 268, 1.75, 'sr-angguk') + letak(b, 184, 268, 1.75, 'sr-angguk', 'animation-delay:-.5s') + '<path d="M19 434h147v206H19z" fill="' + a.baju + '"/><path d="M194 434h148v206H194z" fill="' + b.baju + '"/>' +
        '<g class="sr-salam">' + lengan('M64 452 Q92 500 158 478', a, 30, 172, 474, 16) + lengan('M296 452 Q268 500 202 478', b, 30, 190, 476, 16) + '</g>';
    } },
    besar: { tajuk: 'Kalah', nota: 'Anda memberi ucapan ringkas dan berterima kasih kepada penyokong.', latar: '#3B4256', lukis: function (p) {
      var a = saya(p, 'terus');
      return '<rect width="360" height="640" fill="#3B4256"/><path d="M180 60L320 470H40z" fill="#fff" opacity=".1"/>' + letak(a, 76, 246, 2.16, 'sr-tunduk') + '<path d="M84 424h192l-14 216H98z" fill="#8A5A34" stroke="#111" stroke-width="3"/><path d="M74 410h212v22H74z" fill="#B47B4C" stroke="#111" stroke-width="3"/><path d="M138 412Q138 400 158 398M222 412Q222 400 202 398" fill="none" stroke="#111" stroke-width="4"/><circle cx="162" cy="398" r="7" fill="#111"/><circle cx="198" cy="398" r="7" fill="#111"/>' +
        belakang(40, 520, 1.5, '#2A3044', 0) + belakang(326, 526, 1.5, '#2A3044', 0.7);
    } }
  };
  function tutup() { clearTimeout(jam); if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka'); var f = lepas; lepas = null; if (f) { f(true); } }
  /** Mainkan senarai babak satu demi satu. tambah = teks kecil (contoh nama kerusi). */
  function main(l, tambah) {
    var p = S.loadPlayer(); if (!p || el) { return Promise.resolve(false); }
    return new Promise(function (ok) {
      var i = -1; lepas = ok; el = D.createElement('div'); el.className = 'sr'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); D.body.appendChild(el); D.body.classList.add('u3-buka');
      function terus() { clearTimeout(jam); i++; if (!el) { return; } if (i >= l.length) { tutup(); return; } var b = BABAK[l[i]]; el.setAttribute('aria-label', b.tajuk); el.style.background = b.latar;
        el.innerHTML = '<div class="sr-pentas" data-babak="' + l[i] + '"><svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + b.lukis(p) + '</svg></div><div class="sr-kad"><h2>' + t(b.tajuk) + '</h2><p>' + t(b.nota) + (tambah ? ' ' + no(tambah) : '') + '</p><i class="sr-masa"><u></u></i><button type="button" class="btn btn--gold" data-sr="langkau">⏭️ ' + t('Langkau') + '</button></div>';
        var k = el.querySelector('[data-sr]'); if (k) { k.focus({ preventScroll: true }); } jam = setTimeout(terus, MASA); }
      terus();
    });
  }
  function penamaan(cara, tempat) { return boleh(false) ? main(cara === 'arak' ? ['borang', 'jalan'] : ['borang'], tempat) : Promise.resolve(false); }
  /** k = { menang, beza (mata peratus), tempat }. */
  function jenis(k) { return k.menang ? 'menang' : Math.abs(Number(k.beza) || 0) <= TIPIS ? 'tipis' : 'besar'; }
  function detik(k) { return boleh(true) ? main([jenis(k)], k.tempat) : Promise.resolve(false); }
  function detikParti(k) { var j = k && Array.isArray(k.jadual) ? k.jadual : [], jum = j.reduce(function (a, z) { return a + (Number(z.undi) || 0); }, 0) || 1, s = j.filter(function (z) { return z.pemain; })[0], o = j.filter(function (z) { return !z.pemain; }).reduce(function (a, z) { return Math.max(a, Number(z.undi) || 0); }, 0); return detik({ menang: !!k.menang, beza: s ? (o - (Number(s.undi) || 0)) / jum * 100 : 100, tempat: k.jawatan }); }

  /* ---------- Siaran langsung ---------- */
  var REAKSI = { berfakta: { ikon: '❤️', f: 1.12, l: ['Jawapan jelas dan ada angka.', 'Inilah pemimpin yang kami mahu.'] }, populis: { ikon: '🔥', f: 1.3, l: ['Padu! Teruskan bersuara.', 'Terlalu lantang, tetapi betul.'] }, serang: { ikon: '😡', f: 1.25, l: ['Jawab soalan, jangan serang orang.', 'Pembangkang pasti membalas.'] }, diam: { ikon: '😐', f: 0.72, l: ['Kenapa mengelak?', 'Saya tutup siaran dahulu.'] } };
  function mula(p) { lalu = null; penonton = Math.round(1200 + Math.min(9000, (Number(p.ip) || 0) * 6) + (Number(p.reputasi) || 50) * 20); }
  function jawab(id) { var r = REAKSI[id]; if (!r) { return; } penonton = Math.max(60, Math.round(penonton * (r.f + (Math.random() - 0.5) * 0.08))); lalu = id; }
  function petak(o, w1, w2, nama, kls, tangan) { return '<figure class="sr-petak ' + kls + '"><svg viewBox="0 0 96 96" aria-hidden="true"><path d="M0 0h96v96H0z" fill="' + w1 + '"/><path d="M0 62h96v34H0z" fill="' + w2 + '"/><g class="sr-angguk-' + kls + '">' + o.isi + '</g>' + tangan + '</svg><figcaption>' + nama + '</figcaption></figure>'; }
  function live(p) {
    if (mod() !== 'penuh') { return ''; } if (!penonton) { mula(p); } var w = orang('wanita', 'BEBAS', 'tanya'), a = saya(p), r = lalu ? REAKSI[lalu] : null, h = '';
    if (r) { for (var i = 0; i < 6; i++) { h += '<i style="left:' + (8 + i * 15) + '%;animation-delay:' + (i * 0.18).toFixed(2) + 's">' + r.ikon + '</i>'; } }
    return '<div class="sr-live"><div class="sr-atas"><b>🔴 ' + t('Siaran langsung') + '</b><span>👁️ ' + no(penonton.toLocaleString('en')) + ' ' + t('menonton') + '</span></div><div class="sr-dua">' +
      petak(w, '#D8E7F3', '#9DB8CC', t('Wartawan'), 'w', '<g class="sr-mik"><path d="M70 96L62 78" stroke="' + w.baju + '" stroke-width="11" stroke-linecap="round"/><path d="M62 82L58 68" stroke="#222" stroke-width="4" stroke-linecap="round"/><circle cx="57.4" cy="66" r="4.4" fill="#C8102E"/><circle cx="62" cy="79" r="5" fill="' + w.kulit + '"/></g>') +
      petak(a, '#F6E7C2', '#D9BE86', t('Anda'), 'a', '<g class="sr-tangan"><path d="M18 98L27 85" stroke="' + a.baju + '" stroke-width="11" stroke-linecap="round"/><circle cx="28" cy="83" r="5" fill="' + a.kulit + '"/></g>') + (r ? '<div class="sr-naik" aria-hidden="true">' + h + '</div>' : '') + '</div>' +
      (r ? '<div class="sr-komen">' + r.l.map(function (z, n) { return '<p>' + r.ikon + ' ' + no(['@rakyat_biasa', '@anak_pekan', '@kopi_pagi', '@suara_jiran'][(penonton + n) % 4]) + ' ' + t(z) + '</p>'; }).join('') + '</div>' : '') + '</div>';
  }
  function tamat() { penonton = 0; lalu = null; }

  /* ---------- Tetapan ---------- */
  function pilihan() { var m = mod(); return '<h3 class="menu-sub">' + t('Animasi') + '</h3><div class="sr-set" role="group" aria-label="Animasi">' + [['penuh', '✅', 'Penuh'], ['penting', '🔸', 'Saat penting sahaja'], ['tutup', '⛔', 'Tutup']].map(function (z) { return '<button type="button" data-sr="mod:' + z[0] + '" aria-pressed="' + (m === z[0]) + '">' + z[1] + ' ' + t(z[2]) + '</button>'; }).join('') + '</div>'; }
  function isiMenu() { var s = D.getElementById('menu-animasi'); if (s) { s.innerHTML = pilihan(); } }
  D.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-sr]') : null; if (!b) { return; } var x = b.getAttribute('data-sr').split(':'); if (x[0] === 'langkau') { tutup(); } else if (x[0] === 'mod') { setMod(x[1]); isiMenu(); } });
  D.addEventListener('keydown', function (ev) { if (el && ev.key === 'Escape') { ev.stopPropagation(); tutup(); } }, true);
  var st = D.createElement('style');
  st.textContent = '.sr{position:fixed;inset:0;z-index:430;display:grid;place-items:center;overflow:hidden}.sr-pentas{position:absolute;inset:0;margin:auto;max-width:calc(100vh*.66);overflow:hidden}.sr-pentas svg{display:block;width:100%;height:100%}' +
    '.sr-kad{position:absolute;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));max-width:440px;margin:auto;background:#fffdf3;color:#111;border:3px solid #111;border-radius:14px;padding:12px 14px;box-shadow:4px 4px 0 #111}.sr-kad h2{margin:0;font-size:1.2rem;color:#111}.sr-kad p{margin:4px 0 8px;font-size:.94rem;color:#111}.sr-kad .btn{width:100%}.sr-masa{display:block;height:6px;border-radius:6px;background:#ddd;overflow:hidden;margin-bottom:10px}.sr-masa u{display:block;height:100%;background:#c8102e;animation:srmasa 6s linear both;transform-origin:left}@keyframes srmasa{from{transform:scaleX(0)}}' +
    '.sr-mata{animation:srkelip 3.4s infinite}@keyframes srkelip{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}.sr-mulut{transform-origin:48px 57.4px;transform:scaleY(0)}.sr-mulut--terus{animation:srcakap .34s infinite alternate}.sr-mulut--dua{animation:srcakap .34s 2s 8 alternate}.sr-mulut--tanya{animation:srcakap .32s 14 alternate}@keyframes srcakap{from{transform:scaleY(.1)}to{transform:scaleY(1)}}' +
    '.sr-angguk{animation:srangguk 1.3s infinite alternate ease-in-out}@keyframes srangguk{from{transform:translateY(0)}to{transform:translateY(-3px)}}.sr-jalan{animation:srjalan .42s infinite alternate ease-in-out}@keyframes srjalan{from{transform:translate(-1px,0) rotate(-1deg)}to{transform:translate(1px,-4px) rotate(1deg)}}.sr-julang{animation:srjulang .6s infinite alternate ease-in-out}@keyframes srjulang{from{transform:translateY(10px)}to{transform:translateY(-14px)}}.sr-tunduk{animation:srtunduk 2.4s infinite alternate ease-in-out}@keyframes srtunduk{to{transform:translateY(3px)}}' +
    '.sr-bendera{transform-origin:0 110px;animation:srbend 1s infinite alternate ease-in-out}@keyframes srbend{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}.sr-kedai{animation:srkedai 6s linear both}@keyframes srkedai{to{transform:translateX(-400px)}}.sr-garis{animation:srgaris .8s linear infinite}@keyframes srgaris{to{transform:translateX(-80px)}}.sr-hujan{animation:srhujan 3s linear infinite}@keyframes srhujan{to{transform:translateY(700px) rotate(540deg)}}' +
    '.sr-hulur{animation:srhulur 6s both}@keyframes srhulur{0%{transform:translateX(-24px)}25%,55%{transform:translateX(0)}80%,100%{transform:translateX(-24px)}}.sr-terima{animation:srterima 6s both}@keyframes srterima{0%,20%{transform:translateX(24px)}40%,55%{transform:translateX(0)}80%,100%{transform:translateX(18px)}}.sr-borang{animation:srborang 6s both}@keyframes srborang{0%{transform:translateX(-24px)}25%,52%{transform:translateX(0)}80%,100%{transform:translateX(52px)}}.sr-cop{stroke-dasharray:40;stroke-dashoffset:40;animation:srcop .4s 4.6s forwards}@keyframes srcop{to{stroke-dashoffset:0}}.sr-salam{animation:srsalam .5s infinite alternate ease-in-out}@keyframes srsalam{from{transform:translateY(-5px)}to{transform:translateY(6px)}}' +
    '.sr-live{border:2px solid #111;border-radius:12px;overflow:hidden;background:#15171d;margin:0 0 10px}.sr-atas{display:flex;justify-content:space-between;gap:8px;padding:7px 11px;color:#fff;font-size:.86rem}.sr-atas *{color:#fff}.sr-dua{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:2px}.sr-petak{margin:0;position:relative}.sr-petak svg{display:block;width:100%;height:auto;max-height:190px}.sr-petak figcaption{position:absolute;left:6px;bottom:6px;background:#111;color:#fff;border-radius:6px;padding:2px 8px;font-size:.78rem;font-weight:700}.sr-petak figcaption *{color:#fff}' +
    '.sr-angguk-a{animation:srangguk 1.1s infinite alternate ease-in-out}.sr-angguk-w{animation:srangguk 1.9s infinite alternate ease-in-out}.sr-mik{transform-origin:70px 96px;animation:srmik 1.6s infinite alternate ease-in-out}@keyframes srmik{from{transform:rotate(-2deg)}to{transform:rotate(4deg)}}.sr-tangan{animation:srtangan 2.2s infinite alternate ease-in-out}@keyframes srtangan{from{transform:translateY(5px)}to{transform:translateY(-3px)}}' +
    '.sr-naik{position:absolute;inset:0;pointer-events:none;overflow:hidden}.sr-naik i{position:absolute;bottom:0;font-style:normal;font-size:1.5rem;opacity:0;animation:srnaik 2s ease-out both}@keyframes srnaik{0%{opacity:0;transform:translateY(20px)}20%{opacity:1}100%{opacity:0;transform:translateY(-150px)}}.sr-komen{background:#fffdf3;padding:6px 11px}.sr-komen p{margin:3px 0;font-size:.86rem;color:#111}.sr-komen p *{color:#111}' +
    '.sr-set{display:grid;gap:8px;margin:8px 0 12px}.sr-set button{min-height:46px;text-align:left;padding:8px 14px;border:2px solid #111;border-radius:11px;background:#fff;color:#111;font:inherit;font-weight:700;cursor:pointer}.sr-set button *{color:#111}.sr-set button[aria-pressed="true"]{background:#fff3b0;box-shadow:3px 3px 0 #111}' +
    '@media (prefers-reduced-motion:reduce){.sr-live *{animation:none!important}.sr-naik{display:none}}';
  D.head.appendChild(st); isiMenu();
  W.NusaSiaran = { mod: mod, setMod: setMod, boleh: boleh, main: main, penamaan: penamaan, detik: detik, detikParti: detikParti, jenis: jenis, live: live, mula: mula, jawab: jawab, tamat: tamat, BABAK: BABAK, REAKSI: REAKSI, orang: orang };
})(window);
