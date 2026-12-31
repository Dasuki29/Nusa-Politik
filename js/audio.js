/* ==========================================================================
   Nusa Politik — js/audio.js
   Pemutar muzik latar belakang (pada semua halaman).

   v17.26: mars yang dijana pelayar dibuang. Setiap parti mendengar lagu partinya (jika ada) bergilir dengan tiga lagu latar umum
     dalam assets/audio/. Lagu rasmi parti ialah hak cipta pemiliknya: siarkan hanya dengan kebenaran (lihat `tunggu` dalam LAGU_PARTI).
     window.MYPOLITIK_CONFIG.musicUrl mengatasi senarai ini.

   Pelayar menghalang main automatik. Muzik bermula apabila pemain menekan butang,
   dan pilihan (hidup/mati, kelantangan) diingat dalam localStorage.

   API: MyPolitikAudio.init() (automatik), .play(), .pause(), .toggle(), .seterusnya(), .setVolume(0..1), .isPlaying()
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikAudio = api;
  if (root.document) {
    var mula = function () { api.init(); };
    if (root.document.readyState === 'loading') { root.document.addEventListener('DOMContentLoaded', mula); } else { mula(); }
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  var KUNCI = 'myPolitik_muzik';
  var st = { on: false, vol: 0.5, el: null, ui: null, i: 0, senarai: [], gagal: 0, sudahInit: false };

  function baca() { try { var o = JSON.parse(root.localStorage.getItem(KUNCI) || 'null'); if (o) { st.on = !!o.on; st.vol = typeof o.vol === 'number' ? Math.min(1, Math.max(0, o.vol)) : st.vol; st.i = Math.max(0, parseInt(o.i, 10) || 0); } } catch (e) { /* abaikan */ } }
  function simpan() { try { root.localStorage.setItem(KUNCI, JSON.stringify({ on: st.on, vol: st.vol, i: st.i })); } catch (e) { /* abaikan */ } }

  /* ---------- v17.26: senarai lagu ----------
     Lagu parti bergilir dengan tiga lagu latar umum. Parti BN berkongsi lagu BN; UMNO dan PAS ada lebih daripada satu lagu.
     Entri `tunggu` belum disiarkan (fail dan kebenaran pemilik belum disahkan) dan dilangkau. */
  var A_ = 'assets/audio/', LATAR = [{ f: 'latar-1.mp3' }, { f: 'latar-2.mp3' }, { f: 'latar-3.mp3' }], BN = { f: 'lagu-bn.mp3', tunggu: true };
  var LAGU_PARTI = {
    UMNO: [{ f: 'lagu-umno.mp3' }, BN], MCA: [BN], MIC: [BN], PBRS: [BN], PPP: [BN],
    PAS: [{ f: 'lagu-pas-1.mp3', tunggu: true }, { f: 'lagu-pas-2.mp3', tunggu: true }], PKR: [{ f: 'lagu-pkr.mp3', tunggu: true }], DAP: [{ f: 'lagu-dap.mp3', tunggu: true }],
    BERSATU: [{ f: 'lagu-bersatu.mp3', tunggu: true }], BERSAMA: [{ f: 'lagu-bersama.mp3', tunggu: true }]
  };
  function partiPemain() { try { var Sv = root.MyPolitikSave, p = Sv && Sv.loadPlayer ? Sv.loadPlayer() : null; return p ? (p.parti || 'UMNO') : ''; } catch (e) { return ''; } }
  /** Giliran bagi satu parti: lagu parti, latar, lagu parti, latar, latar. Tanpa lagu parti: tiga lagu latar sahaja. */
  function senarai(parti) {
    var c = root.MYPOLITIK_CONFIG || {}; if (c.musicUrl) { return [c.musicUrl]; }
    var own = (LAGU_PARTI[parti] || []).filter(function (z) { return !z.tunggu; }), out = [], n = Math.max(own.length, LATAR.length); for (var i = 0; i < n; i++) { if (own[i]) { out.push(A_ + own[i].f); } if (LATAR[i]) { out.push(A_ + LATAR[i].f); } } return out;
  }

  /* ---------- Main / jeda ---------- */
  function muat(i) { st.senarai = senarai(partiPemain()); st.i = ((i % st.senarai.length) + st.senarai.length) % st.senarai.length; st.el.src = st.senarai[st.i]; st.el.volume = st.vol; simpan(); }
  function bina_el() {
    st.el = new root.Audio(); st.el.preload = 'auto'; st.gagal = 0;
    st.el.addEventListener('ended', function () { seterusnya(); }); st.el.addEventListener('playing', function () { st.gagal = 0; });
    st.el.addEventListener('error', function () { st.gagal++; if (!st.on || st.gagal >= st.senarai.length) { pause(); } else { seterusnya(); } });
  }
  /** Lagu seterusnya dalam giliran (automatik apabila lagu tamat; juga selepas pemain bertukar parti). */
  function seterusnya() { if (!st.el) { return; } muat(st.i + 1); var j = st.el.play(); if (j && j.catch) { j.catch(function () { /* 'error' mengendalikan fail rosak */ }); } }
  async function play() {
    if (!st.el) { bina_el(); muat(st.i); } else if (senarai(partiPemain()).join() !== st.senarai.join()) { muat(0); }
    st.on = true; papar(); try { st.el.volume = st.vol; await st.el.play(); simpan(); return true; } catch (e) { if (e && e.name === 'NotAllowedError') { st.on = false; papar(); return false; } return st.on; }
  }
  function pause() { if (st.el) { try { st.el.pause(); } catch (e) { /* abaikan */ } } st.on = false; simpan(); papar(); }
  function isPlaying() { return !!st.on; }
  function toggle() { return st.on ? (pause(), false) : play(); }
  function setVolume(v) { st.vol = Math.min(1, Math.max(0, Number(v) || 0)); if (st.el) { st.el.volume = st.vol; } simpan(); }

  /* ---------- UI ---------- */
  var CSS = '.mpa-bar{position:fixed;right:12px;bottom:calc(var(--bottom-nav-h,0px) + 12px + env(safe-area-inset-bottom,0px));z-index:90;display:flex;align-items:center;gap:6px;padding:6px;background:rgba(22,24,30,.92);border:1px solid var(--border,#2E333F);border-radius:999px;box-shadow:0 8px 24px rgba(0,0,0,.45);backdrop-filter:blur(10px);font-family:var(--font-body,system-ui)}' +
    '.mpa-btn{width:44px;height:44px;border-radius:50%;border:0;cursor:pointer;font-size:1.2rem;line-height:1;color:#fff;background:linear-gradient(135deg,#C8102E,#9B0C23);display:grid;place-items:center}' +
    '.mpa-btn[aria-pressed="true"]{background:linear-gradient(135deg,#FFD84D,#C99700);color:#2B2100;animation:mpa-p 2s ease-in-out infinite}' +
    '.mpa-btn:focus-visible,.mpa-vol:focus-visible{outline:2px solid #F2B705;outline-offset:2px}' +
    '.mpa-vol{width:84px;accent-color:#F2B705;display:none}.mpa-bar.is-open .mpa-vol{display:block}' +
    '.mpa-vbtn{width:32px;height:32px;border-radius:50%;border:1px solid var(--border,#2E333F);background:transparent;color:var(--text-muted,#A3A9B8);cursor:pointer;font-size:.9rem}' +
    '@keyframes mpa-p{0%,100%{box-shadow:0 0 0 0 rgba(242,183,5,.5)}50%{box-shadow:0 0 0 8px rgba(242,183,5,0)}}' +
    '@media (prefers-reduced-motion:reduce){.mpa-btn[aria-pressed="true"]{animation:none}}';

  function papar() {
    if (!st.ui) { return; }
    var b = st.ui.btn;
    b.setAttribute('aria-pressed', String(!!st.on));
    b.textContent = st.on ? '🔊' : '🔇';
    b.setAttribute('aria-label', st.on ? 'Jeda muzik latar' : 'Mainkan muzik latar');
    b.title = b.getAttribute('aria-label');
  }

  function bina() {
    var d = root.document;
    if (!d || d.getElementById('mpa-bar')) { return; }
    var sty = d.createElement('style'); sty.textContent = CSS; d.head.appendChild(sty);
    var bar = d.createElement('div'); bar.className = 'mpa-bar'; bar.id = 'mpa-bar'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Muzik latar');
    var btn = d.createElement('button'); btn.type = 'button'; btn.className = 'mpa-btn';
    var vb = d.createElement('button'); vb.type = 'button'; vb.className = 'mpa-vbtn'; vb.textContent = '⋯'; vb.setAttribute('aria-label', 'Laras kelantangan'); vb.setAttribute('aria-expanded', 'false');
    var vol = d.createElement('input'); vol.type = 'range'; vol.min = '0'; vol.max = '100'; vol.className = 'mpa-vol'; vol.value = String(Math.round(st.vol * 100)); vol.setAttribute('aria-label', 'Kelantangan muzik');
    btn.addEventListener('click', function () { toggle(); });
    vb.addEventListener('click', function () { var o = bar.classList.toggle('is-open'); vb.setAttribute('aria-expanded', String(o)); });
    vol.addEventListener('input', function () { setVolume(vol.value / 100); });
    bar.appendChild(vol); bar.appendChild(vb); bar.appendChild(btn); d.body.appendChild(bar);
    st.ui = { btn: btn, vol: vol };
    papar();
  }

  function init() {
    if (st.sudahInit) { return; }
    st.sudahInit = true;
    baca(); bina();
    if (st.on) {                                   // pemain mahu muzik: mula pada gerak isyarat pertama
      st.on = false; papar();
      var mulaAuto = function () {
        root.document.removeEventListener('pointerdown', mulaAuto); root.document.removeEventListener('keydown', mulaAuto);
        play();
      };
      root.document.addEventListener('pointerdown', mulaAuto, { once: true });
      root.document.addEventListener('keydown', mulaAuto, { once: true });
    }
  }

  return { init: init, play: play, pause: pause, toggle: toggle, setVolume: setVolume, isPlaying: isPlaying, seterusnya: seterusnya, senarai: senarai, LAGU_PARTI: LAGU_PARTI };
});
