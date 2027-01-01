/* ==========================================================================
   Nusa Politik — js/susun.js   (v16.35, maklum balas baris 124, mockup v16-susun-atur dipersetujui)
   Susun atur lebih kemas (gaya dalam css/susun.css):
     - tab Tindakan: keputusan menunggu menjadi baris "Perlu perhatian"; kad dalam sub-tab menjadi baris yang boleh dibuka;
       pada telefon, tab bermula dengan menu kumpulan.
     - komputer: butang Butiran pada lajur watak, kad "Akan datang" di sisi.
   Ujian automatik (navigator.webdriver) melihat semua kad terbuka dan sub-tab Utama, kecuali __UJI_SUSUN__ ditetapkan.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, mq = W.matchMedia ? W.matchMedia('(max-width: 600px)') : null;
  var EMOJI = /^\s*((?:\p{Extended_Pictographic}|\p{Regional_Indicator})[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D\p{Regional_Indicator}]*)\s*/u;
  function $(id) { return D.getElementById(id); }
  function auto() { return !!(W.navigator && W.navigator.webdriver) && !W.__UJI_SUSUN__; }
  function telefon() { return !!(mq && mq.matches); }
  function panduan() { var L = W.MyPolitikLatihan; return !!((L && L.aktif && L.aktif()) || D.querySelector('.tut-kad')); }
  /** Telefon: tab Tindakan bermula dengan menu kumpulan (bukan semasa tutorial atau latihan). */
  function menu() { return telefon() && !auto() && !panduan(); }
  function ingat() { try { return JSON.parse(W.sessionStorage.getItem('nusa_susun') || '{}'); } catch (e) { return {}; } }
  function simpan(k, v) { try { var o = ingat(); o[k] = v ? 1 : 0; W.sessionStorage.setItem('nusa_susun', JSON.stringify(o)); } catch (e) { /* abai */ } }
  function kunci(t) { return String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40); }

  /** Bungkus satu kad (section.card) menjadi baris <details>. */
  function baris(kad, ruang, buka) {
    var nT = kad.getAttribute('data-ss-t'), nK = kad.getAttribute('data-ss-k'), h = kad.querySelector('h2, h3'), label = kad.querySelector('.isu-label'), asal = h || label; if (!asal) { return null; }
    var bm = asal.textContent.trim(), m = EMOJI.exec(bm), ikon = m ? m[1] : (label && EMOJI.exec(label.textContent) || [])[1] || '📌', id = ruang + ':' + kunci(bm.replace(EMOJI, '')), st = ingat();
    var d = D.createElement('details'); d.className = 'ss-b'; d.setAttribute('data-ss', id); d.open = auto() || (Object.prototype.hasOwnProperty.call(st, id) ? !!st[id] : !!buka);
    var s = D.createElement('summary'), i = D.createElement('span'), t = D.createElement('span'), b = D.createElement('b'), k = D.createElement('span');
    i.className = 'ss-i'; i.setAttribute('aria-hidden', 'true'); i.textContent = ikon; t.className = 'ss-t'; b.innerHTML = asal.innerHTML; if (m) { var n1 = b; while (n1 && n1.nodeType !== 3) { n1 = n1.firstChild; } if (n1) { n1.nodeValue = n1.nodeValue.replace(EMOJI, ''); } }   // v17.59: termasuk emoji di dalam <span>
    if (nT) { b.textContent = nT.replace(EMOJI, ''); }   // v17.58: ikon tidak lagi berganda
    t.appendChild(b); if (nK) { var sk = D.createElement('small'); sk.textContent = nK; t.appendChild(sk); } else if (h && label) { var sm = D.createElement('small'); sm.innerHTML = label.innerHTML; if (sm.firstChild && sm.firstChild.nodeType === 3) { sm.firstChild.nodeValue = sm.firstChild.nodeValue.replace(EMOJI, ''); } t.appendChild(sm); }
    k.className = 'ss-k'; k.textContent = 'Buka'; s.appendChild(i); s.appendChild(t); s.appendChild(k);
    if (kad.hasAttribute('data-jenama-skip')) { d.setAttribute('data-jenama-skip', ''); }
    kad.parentNode.insertBefore(d, kad); d.appendChild(s); d.appendChild(kad); return d;
  }
  /* ---------- v17.60 (mockup v17-kad-disatukan dipersetujui): kad Parti dan Kerajaan disatukan mengikut kerja ----------
     Hanya susun atur: setiap kad asal dan butangnya kekal, dipindahkan ke dalam baris kumpulan. Kad yang tiada dalam senarai kekal berasingan di atas. */
  var KUMP = {
    parti: [
      { id: 'gabungan', i: '🤝', t: 'Gabungan dan rakan', r: [/^gabungan-parti-anda/, /^pikat-parti-lain/, /^persefahaman-parti/, /^rakan-di-dun/, /^jatuhkan-rakan-gabungan/] },
      { id: 'calon', i: '🪪', t: 'Calon dan kerusi', r: [/^calon-pilihan-anda/, /^pelan-pru-parti/, /^calon-kerusi-sukar/, /^kosongkan-kerusi-lawan/, /^kerusi-dun-setiap-negeri/] },
      { id: 'organisasi', i: '🏛️', t: 'Organisasi parti', r: [/^kewangan-parti/, /^badan-/, /^veteran-/, /^gerakan-parti-negeri/, /^had-penggal-ketua-parti/] }
    ],
    kerajaan: [
      { id: 'kerja', i: '🏛️', t: 'Kerja jawatan anda', r: [/^(perdana-menteri|menteri-besar|ketua-menteri|premier)$/, /^(pejabat-pemimpin|tugas-bulan-ini)/, /^jemaah-menteri/, /^prestasi-negeri-/, /^pulangkan-mandat/, /^kuota-senator/, /^(jawatan-lantikan-politik|lantikan-glc)/] },
      { id: 'negeri', i: '🗺️', t: 'Negeri', r: [/^kerajaan-negeri-lain/, /^(menteri-besar|ketua-menteri|premier)-/, /^peta-prn/] },
      { id: 'pejabat', i: '🧑\u200d💼', t: 'Pejabat dan kemudahan anda', r: [/^gaji-dan-pejabat/, /^pembantu-peribadi/, /^pemandu-dan-pengawal/, /^kereta-rasmi/] },
      { id: 'keadaan', i: '📊', t: 'Keadaan kerajaan', r: [/^siapa-memerintah/, /^rapor-kerajaan/, /^dana-(negeri|rizab)/, /^gps-di-parlimen/] }
    ]
  };
  var KET = [[/^gabungan-parti-anda/, 'Kedudukan dan kuota kerusi'], [/^pikat-parti-lain/, 'Ajak parti masuk gabungan'], [/^persefahaman-parti/, 'Janji tidak bertembung'], [/^rakan-di-dun/, 'Sokongan di negeri anda'], [/^jatuhkan-rakan-gabungan/, 'Tekan atau singkirkan rakan'],
    [/^calon-pilihan-anda/, 'Sokong calon sebelum pilihan raya'], [/^calon-kerusi-sukar/, 'Hantar calon ke kerusi yang sukar dimenangi'], [/^kosongkan-kerusi-lawan/, 'Cetuskan pilihan raya kecil'], [/^kerusi-dun-setiap-negeri/, 'Sasaran kerusi DUN'],
    [/^kewangan-parti/, 'Dana, resit dan audit'], [/^gerakan-parti-negeri/, 'Jentera parti di negeri'], [/^had-penggal/, 'Tempoh memimpin parti'], [/^pulangkan-mandat/, 'Bubar dan adakan pilihan raya'], [/^kuota-senator/, 'Cadangkan Senator'],
    [/^gaji-dan-pejabat/, 'Gaji dan peruntukan pejabat'], [/^pembantu-peribadi/, 'Pegawai yang membantu anda'], [/^pemandu-dan-pengawal/, 'Keselamatan dan perjalanan'], [/^kereta-rasmi/, 'Pilih kereta'], [/^siapa-memerintah/, 'Kerajaan pusat dan negeri'], [/^rapor-kerajaan/, 'Gred penggal kerajaan'], [/^dana-rizab/, 'Simpanan negara'], [/^peta-prn/, 'Undi di setiap DUN']];
  function idKad(d) { var k = d.getAttribute('data-ss'); if (k) { return k.split(':')[1]; } var s = d.querySelector('summary .lipat__t') || d.querySelector('summary'); return s ? kunci((d.getAttribute('data-ss-t') || s.textContent).trim().replace(EMOJI, '')) : ''; }
  /** Ringkasan baris dalam kumpulan: ikon, nama, satu ayat penerangan. Kad <details> asal (jr-kad, pbr-kad, lipat) turut diseragamkan. */
  function seragam(d, id) {
    var s = d.querySelector('summary'), t = s && s.querySelector('.ss-t');
    if (s && !t) {
      var asal = s.querySelector('.lipat__t') || s, m = EMOJI.exec(asal.textContent.trim()), i = D.createElement('span'), b = D.createElement('b'), n = asal; t = D.createElement('span');
      while (n && n.nodeType !== 3) { n = n.firstChild; } if (n && m) { n.nodeValue = n.nodeValue.replace(EMOJI, ''); }
      i.className = 'ss-i'; i.setAttribute('aria-hidden', 'true'); i.textContent = m ? m[1] : '📌'; t.className = 'ss-t'; while (asal.firstChild) { b.appendChild(asal.firstChild); } t.appendChild(b); s.textContent = ''; s.appendChild(i); s.appendChild(t); s.className = '';
    }
    var sv = t && t.querySelector('b > svg:first-child'), ik = s && s.querySelector('.ss-i'); if (sv && ik) { ik.textContent = ''; ik.appendChild(sv); }   // ikon SVG (Veteran)
    d.classList.add('ss-sub'); var ket = KET.filter(function (x) { return x[0].test(id); })[0]; if (t && ket && !t.querySelector('small')) { var k = D.createElement('small'); k.textContent = ket[1]; t.appendChild(k); }
  }
  function kumpul(pn, sub, el) {
    var K = KUMP[sub]; if (!K) { return; }
    if (sub === 'kerajaan') { var pr = el.querySelector('.tn-pane[data-sub="kawasan"] > [data-ss="kawasan:peta-prn"]'); if (pr) { pn.appendChild(pr); } }
    var ada = Array.prototype.filter.call(pn.children, function (x) { return x.tagName === 'DETAILS'; }).map(function (x) { return { e: x, id: idKad(x) }; }), nota = Array.prototype.filter.call(pn.children, function (x) { return x.tagName === 'P'; }), st = ingat();
    K.forEach(function (g) {
      var l = []; g.r.forEach(function (r) { ada.forEach(function (x) { if (!x.g && r.test(x.id)) { x.g = 1; l.push(x); } }); }); if (!l.length) { return; } if (l.length === 1) { pn.appendChild(l[0].e); return; }
      var id = sub + ':k-' + g.id, d = D.createElement('details'), s = D.createElement('summary'), dl = D.createElement('div'), pm = g.id === 'kerja' && l.some(function (x) { return x.id === 'perdana-menteri'; });
      d.className = 'ss-b ss-kump'; d.setAttribute('data-ss', id); d.open = st[id] !== undefined ? !!st[id] : l.some(function (x) { return !x.e.hasAttribute('data-ss') && !x.e.classList.contains('lipat') && x.id !== 'kereta-rasmi' && x.e.open; });
      s.innerHTML = '<span class="ss-i" aria-hidden="true">' + g.i + '</span><span class="ss-t"><b>' + (pm ? 'Kerja Perdana Menteri' : g.t) + '</b><small><span data-i18n-skip>' + l.length + '</span> <span>perkara</span></small></span><span class="ss-k">Buka</span>'; dl.className = 'ss-in';
      l.forEach(function (x) { seragam(x.e, x.id); dl.appendChild(x.e); }); d.appendChild(s); d.appendChild(dl); pn.appendChild(d);
    });
    nota.forEach(function (x) { pn.appendChild(x); });
  }
  function anakKad(el) { return Array.prototype.filter.call(el.children, function (x) { return x.tagName === 'SECTION' && x.classList.contains('card'); }); }
  function kemas(el, tab, p) {
    datang(p); if (tab !== 'tindakan') { return; }
    var sg = el.querySelector('.tn-segera');
    if (sg) {
      var l = anakKad(sg), n = 0; l.forEach(function (k) { if (baris(k, 'segera', n === 0 && !telefon())) { n++; } });
      if (n) { var h = D.createElement('h2'); h.className = 'ss-h'; h.innerHTML = '<span>Perlu perhatian</span> <span class="ss-n" data-i18n-skip>' + n + '</span>'; sg.insertBefore(h, sg.firstChild); var bl = el.querySelector('.tn-balik'); if (bl) { bl.insertAdjacentHTML('beforeend', '<span class="ss-n" data-i18n-skip>' + n + '</span>'); } }
    }
    Array.prototype.forEach.call(el.querySelectorAll('.tn-pane'), function (pn) {
      if (pn.getAttribute('data-sub') === 'utama') { return; }
      var k = anakKad(pn); if (k.length < 2 && !(KUMP[pn.getAttribute('data-sub')] && k.length)) { return; } pn.classList.add('ss-grid'); k.forEach(function (x) { baris(x, pn.getAttribute('data-sub'), false); });
    });
    if (!auto()) { Object.keys(KUMP).forEach(function (s) { var pn = el.querySelector('.tn-pane[data-sub="' + s + '"]'); if (pn) { kumpul(pn, s, el); } }); }
  }

  /* ---------- Akan datang (komputer) ---------- */
  function datang(p) {
    var e = $('ss-datang'); if (!e || !p) { return; }
    try {
      var P = W.MyPolitikPRU, E = W.MyPolitikElection, pr = P && P.getPRU ? P.getPRU(p) : null, BL = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'], t = parseInt(p.tahun, 10), b = parseInt(p.bulan, 10), o = [], y;
      var bebasK = (P && P.dipecat && P.dipecat(p)) || !!(p.tyt && p.tyt.aktif) || !!(p.duta && p.duta.aktif); if (!bebasK && E && E.adalahTahunPemilihan) { for (y = t; y < t + 6; y++) { if (E.adalahTahunPemilihan(y)) { o.push({ i: y === t ? t * 12 + b : y * 12 + 1, a: y === t ? 'Tahun ini' : 'Januari', y: y === t ? '' : y, t: 'Pemilihan parti' }); break; } } }
      if (pr && !pr.aktif && pr.tahunPRU) { o.push({ i: pr.tahunPRU * 12 + (Number(pr.bulanPRU) || 1), a: BL[(Number(pr.bulanPRU) || 1) - 1], y: pr.tahunPRU, t: pr.jenisPBB === 'PRN' ? 'Pilihan raya negeri' : 'Pilihan raya umum' }); }
      var MT = W.MyPolitikMeeting, ms = !bebasK && MT && MT.getKeadaanMesyuarat ? MT.getKeadaanMesyuarat(p).peringkat.filter(function (x) { return !x.sayap && x.tetingkap && x.tetingkap.mula && x.tetingkap.tamat >= b && x.status !== 'selesai'; }).sort(function (x, z) { return x.tetingkap.mula - z.tetingkap.mula; })[0] : null;   // takwim dan istilah ikut parti
      if (ms) { o.push({ i: t * 12 + Math.max(b, ms.tetingkap.mula), a: BL[Math.max(b, ms.tetingkap.mula) - 1], y: t, t: ms.nama }); }
      o.sort(function (x, z) { return x.i - z.i; });
      e.innerHTML = '<h2 class="stats-panel__title">Akan datang</h2><ul class="ss-d">' + o.map(function (x) { return '<li><b>' + x.t + '</b><small>' + x.a + (x.y ? ' ' + x.y : '') + '</small></li>'; }).join('') + '</ul>'; e.hidden = !o.length;
    } catch (x) { e.hidden = true; }
  }

  D.addEventListener('toggle', function (ev) { var d = ev.target; if (d && d.classList && d.classList.contains('ss-b') && d.hasAttribute('data-ss') && !auto()) { simpan(d.getAttribute('data-ss'), d.open); } }, true);
  D.addEventListener('click', function (ev) {
    var t = ev.target; if (!t || !t.closest) { return; }
    if (t.closest('#tf-tog') && !telefon()) { var k = D.querySelector('.dash-profile'), o = k.classList.toggle('is-buka'); $('tf-tog').setAttribute('aria-expanded', String(o)); return; }
    var n = t.closest('#bottom-nav [data-tab="tindakan"]'), pn = $('panel-tindakan');     // ketik Tindakan sekali lagi = kembali ke menu
    if (n && pn && !pn.hidden && menu() && W.NusaUI) { W.NusaUI.subTindakan('menu'); W.scrollTo(0, 0); }
    if (t.closest('.tn-seg.is-menu [data-act="tn-sub"], .tn-balik')) { W.setTimeout(function () { W.scrollTo(0, 0); }, 0); }
  });
  /* ---------- v16.53 (baris 174): komputer lebih ringkas: panel sisi dilipat, Bersara dan Reset dalam Menu ---------- */
  function sisi() {
    var a = D.querySelector('.dashboard-layout__side'), l = a ? Array.prototype.filter.call(a.children, function (x) { return x.id !== 'ss-datang'; }) : []; if (!l.length || a.querySelector('.ss-lain')) { return; }
    var d = D.createElement('details'), m = W.matchMedia('(min-width: 900px)'), b = false; d.className = 'ss-lain'; d.innerHTML = '<summary>📊 <span>Sokongan, isu dan log</span></summary>'; l.forEach(function (x) { d.appendChild(x); }); a.appendChild(d);
    try { b = W.localStorage.getItem('nusa_sisi') === '1'; } catch (e) { /* abai */ } function set() { d.open = !m.matches || b; } set(); if (m.addEventListener) { m.addEventListener('change', set); }
    d.querySelector('summary').addEventListener('click', function () { b = !d.open; try { W.localStorage.setItem('nusa_sisi', b ? '1' : '0'); } catch (e) { /* abai */ } });
  }
  if (!auto()) { D.documentElement.classList.add('ss'); if (D.readyState === 'loading') { D.addEventListener('DOMContentLoaded', sisi); } else { sisi(); } }
  W.NusaSusun = { kemas: kemas, menu: menu, buka: function (el) { var x = el; while (x && x.parentElement) { if (x.tagName === 'DETAILS') { x.open = true; } x = x.parentElement; } } };
})(window);
