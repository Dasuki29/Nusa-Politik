/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/audio.js */
;/* ==========================================================================
   Nusa Politik — js/audio.js
   Pemutar muzik latar belakang (pada semua halaman).

   v17.26: mars yang dijana pelayar dibuang. Setiap parti mendengar lagu partinya (jika ada) bergilir dengan empat lagu umum
     dalam assets/audio/. v17.27: pemilik projek mengesahkan lagu parti bebas royalti.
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
     Lagu parti bergilir dengan empat lagu umum (tiga latar dan Jom Mengundi). Parti BN berkongsi lagu BN; UMNO dan PAS ada lebih daripada satu lagu.
     Entri `tunggu` belum disiarkan (fail belum ada) dan dilangkau. */
  var A_ = 'assets/audio/', LATAR = [{ f: 'latar-1.mp3' }, { f: 'jom-mengundi.mp3' }, { f: 'latar-2.mp3' }, { f: 'latar-3.mp3' }], BN = { f: 'lagu-bn.mp3', tunggu: true };   // lagu BN: fail belum diterima
  var LAGU_PARTI = {
    UMNO: [{ f: 'lagu-umno.mp3' }, BN], MCA: [BN], MIC: [BN], PBRS: [BN], PPP: [BN],
    PAS: [{ f: 'lagu-pas-1.mp3' }, { f: 'lagu-pas-2.mp3' }], PKR: [{ f: 'lagu-pkr.mp3' }], DAP: [{ f: 'lagu-dap.mp3' }], BERSATU: [{ f: 'lagu-bersatu.mp3' }], BERSAMA: [{ f: 'lagu-bersama.mp3' }]
  };
  function partiPemain() { try { var Sv = root.MyPolitikSave, p = Sv && Sv.loadPlayer ? Sv.loadPlayer() : null; return p ? (p.parti || 'UMNO') : ''; } catch (e) { return ''; } }
  /** Giliran bagi satu parti: lagu parti, latar, lagu parti, latar, latar. Tanpa lagu parti: lagu umum sahaja. */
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
/* js/sfx.js */
;/* ==========================================================================
   Nusa Politik — js/sfx.js   (v8.7)
   Pengurus kesan bunyi (SoundManager) — semua bunyi dijana oleh Web Audio (tiada fail audio, tiada hak cipta).

   Bunyi:
     ketuk()   ketukan tukul Pengerusi (keputusan mesyuarat / undi Dewan & DUN dimuktamadkan)
     sorak()   sorakan perwakilan (menang pemilihan jawatan atau PRU)
     flash()   rana kamera + denyar (sidang media)

   Tetapan: { on, vol } disimpan di peranti (localStorage 'myPolitik_sfx'), sama seperti tetapan
   muzik latar (js/audio.js): ia pilihan peranti, bukan sebahagian simpanan watak. Kawalan
   (🔔/🔕 dan kelantangan) ditambah dalam bar muzik sedia ada (#mpa-bar) dan kelihatan
   apabila bar dibuka (butang ⋯).

   Pencetus automatik: setiap kali profil disimpan (MyPolitikSave.subscribe), log terkini dibaca:
     usul_*, tutup_mesyuarat, dewan_undi, dun_undi, dewan_tp, dun_tp  -> ketuk
     pemilihan_* (Menang ...), pru_keputusan / prk_keputusan (MENANG ...) -> sorak
   Sidang media memanggil flash() terus daripada js/media-ui.js.

   API (window.MyPolitikSFX, juga window.SoundManager):
     ketuk() / sorak() / flash()   pulang true jika bunyi dimainkan
     main(nama)                    nama: 'ketuk' | 'sorak' | 'flash'
     setOn(b) / setVolume(0..1) / isOn() / getVolume()
     bagiPencetus(profil, meta)    -> nama bunyi atau null (tulen, untuk ujian)
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSFX = api;
  root.SoundManager = api;
  if (root.document && root.MyPolitikSave && root.MyPolitikSave.subscribe) {
    var mula = function () { api.init(); };
    if (root.document.readyState === 'loading') { root.document.addEventListener('DOMContentLoaded', mula); } else { mula(); }
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  var KUNCI = 'myPolitik_sfx';
  var st = { on: true, vol: 0.6, ctx: null, master: null, akhir: {}, sudahInit: false, ui: null };

  function baca() {
    try {
      var o = JSON.parse(root.localStorage.getItem(KUNCI) || 'null');
      if (o) { st.on = o.on !== false; st.vol = typeof o.vol === 'number' ? Math.min(1, Math.max(0, o.vol)) : st.vol; }
    } catch (e) { /* guna lalai */ }
  }
  function simpan() { try { root.localStorage.setItem(KUNCI, JSON.stringify({ on: st.on, vol: st.vol })); } catch (e) { /* abaikan */ } }

  function konteks() {
    if (st.ctx) { return st.ctx; }
    var AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) { return null; }
    try {
      st.ctx = new AC();
      st.master = st.ctx.createGain();
      st.master.gain.value = st.vol;
      st.master.connect(st.ctx.destination);
    } catch (e) { st.ctx = null; st.master = null; }
    return st.ctx;
  }

  /* Hingar putih pendek (dikongsi supaya tidak dijana semula setiap kali). */
  function hingar(c, saat) {
    var n = Math.max(1, Math.floor(c.sampleRate * saat)), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < n; i++) { d[i] = Math.random() * 2 - 1; }
    return buf;
  }
  /** Letupan hingar bertapis: t = masa mula, dur = tempoh, puncak = gain, jenis/frek = penapis. */
  function letupan(c, t, dur, puncak, jenis, frek, q) {
    var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = hingar(c, dur + 0.05); f.type = jenis; f.frequency.value = frek; f.Q.value = q || 1;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(puncak, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(st.master); s.start(t); s.stop(t + dur + 0.05);
  }
  function nada(c, t, dur, f0, f1, puncak, jenis) {
    var o = c.createOscillator(), g = c.createGain();
    o.type = jenis || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(puncak, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(st.master); o.start(t); o.stop(t + dur + 0.02);
  }

  var BUNYI = {
    /* Tukul kayu: dua ketukan; setiap satu ialah retakan hingar + dentum rendah. */
    ketuk: function (c, t) {
      [0, 0.17].forEach(function (d) {
        letupan(c, t + d, 0.05, 0.9, 'bandpass', 1900, 1.2);
        nada(c, t + d, 0.14, 210, 70, 0.9, 'sine');
      });
    },
    /* Sorakan: hingar bertapis yang membengkak, ditambah tepukan rawak. */
    sorak: function (c, t) {
      var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = hingar(c, 1.7); f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = 0.7;
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.5, t + 0.3); g.gain.setValueAtTime(0.5, t + 0.9); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
      s.connect(f); f.connect(g); g.connect(st.master); s.start(t); s.stop(t + 1.7);
      for (var i = 0; i < 14; i++) { letupan(c, t + 0.1 + Math.random() * 1.2, 0.04, 0.35, 'highpass', 1200 + Math.random() * 1500, 0.8); }
    },
    /* Rana kamera (dua klik) dan denyar (nada tinggi menurun). */
    flash: function (c, t) {
      letupan(c, t, 0.025, 0.8, 'highpass', 3500, 0.7);
      letupan(c, t + 0.05, 0.03, 0.6, 'highpass', 2500, 0.7);
      nada(c, t + 0.005, 0.25, 5200, 1800, 0.15, 'triangle');
    }
  };

  function main(nama) {
    if (!st.on || st.vol <= 0 || !BUNYI[nama]) { return false; }
    var sekarang = Date.now();
    if (st.akhir[nama] && sekarang - st.akhir[nama] < 350) { return false; }            // elak bunyi bertindih berganda
    var c = konteks();
    if (!c) { return false; }
    try {
      if (c.state === 'suspended' && c.resume) { c.resume(); }
      st.master.gain.value = st.vol;
      BUNYI[nama](c, c.currentTime + 0.01);
      st.akhir[nama] = sekarang;
      return true;
    } catch (e) { return false; }
  }

  /** Bunyi untuk satu simpanan profil (tulen). */
  function bagiPencetus(p, meta) {
    var t = meta && meta.tindakan ? String(meta.tindakan) : '';
    var l0 = p && Array.isArray(p.log) ? p.log[0] : null, nama = l0 && l0.tindakan === t ? String(l0.nama || '') : '';
    if (/^(usul_|tutup_mesyuarat$|dewan_undi$|dun_undi$|dewan_tp$|dun_tp$)/.test(t)) { return 'ketuk'; }
    if (/^pemilihan_/.test(t) && /^Menang/.test(nama)) { return 'sorak'; }
    if (/^(pru|prk)_keputusan$/.test(t) && /^MENANG/i.test(nama)) { return 'sorak'; }
    return null;
  }

  function setOn(b) { st.on = !!b; simpan(); papar(); }
  function setVolume(v) {
    st.vol = Math.min(1, Math.max(0, Number(v) || 0));
    if (st.master) { st.master.gain.value = st.vol; }
    simpan();
  }

  /* ---------- Kawalan dalam bar muzik sedia ada ---------- */
  var CSS = '.mpa-sfx,.mpa-sfxvol{display:none}.mpa-bar.is-open .mpa-sfx{display:grid}.mpa-bar.is-open .mpa-sfxvol{display:block}' +
    '.mpa-sfx{width:32px;height:32px;border-radius:50%;border:1px solid var(--border,#2E333F);background:transparent;color:var(--text,#F4F5F7);cursor:pointer;font-size:.95rem;place-items:center}' +
    '.mpa-sfx[aria-pressed="false"]{opacity:.6}.mpa-sfxvol{width:70px;accent-color:#F2B705}' +
    '.mpa-sfx:focus-visible,.mpa-sfxvol:focus-visible{outline:2px solid #F2B705;outline-offset:2px}';
  function papar() {
    if (!st.ui) { return; }
    st.ui.btn.setAttribute('aria-pressed', String(st.on));
    st.ui.btn.textContent = st.on ? '🔔' : '🔕';
    var lbl = st.on ? 'Matikan kesan bunyi' : 'Hidupkan kesan bunyi';
    st.ui.btn.setAttribute('aria-label', lbl); st.ui.btn.title = lbl;
  }
  function binaUI() {
    var d = root.document, bar = d && d.getElementById('mpa-bar');
    if (!bar || st.ui || d.getElementById('mpa-sfx')) { return !!st.ui; }
    var sty = d.createElement('style'); sty.textContent = CSS; d.head.appendChild(sty);
    var btn = d.createElement('button'); btn.type = 'button'; btn.id = 'mpa-sfx'; btn.className = 'mpa-sfx';
    var vol = d.createElement('input'); vol.type = 'range'; vol.min = '0'; vol.max = '100'; vol.className = 'mpa-sfxvol'; vol.value = String(Math.round(st.vol * 100));
    vol.setAttribute('aria-label', 'Kelantangan kesan bunyi');
    btn.addEventListener('click', function () { setOn(!st.on); if (st.on) { main('ketuk'); } });
    vol.addEventListener('input', function () { setVolume(vol.value / 100); });
    vol.addEventListener('change', function () { main('ketuk'); });                          // pratonton apabila dilepaskan
    bar.insertBefore(vol, bar.firstChild); bar.insertBefore(btn, vol);
    st.ui = { btn: btn, vol: vol };
    papar();
    return true;
  }

  function init() {
    if (st.sudahInit) { return; }
    st.sudahInit = true;
    baca();
    var cuba = 0;
    (function tunggu() { if (!binaUI() && cuba++ < 20) { root.setTimeout(tunggu, 250); } })();    // bar muzik dibina oleh audio.js
    var S = root.MyPolitikSave;
    if (S && S.subscribe) {
      S.subscribe(function (profil, meta) { var b = bagiPencetus(profil, meta); if (b) { main(b); } });
    }
  }

  return {
    KUNCI: KUNCI, init: init, main: main, bagiPencetus: bagiPencetus,
    ketuk: function () { return main('ketuk'); }, sorak: function () { return main('sorak'); }, flash: function () { return main('flash'); },
    setOn: setOn, setVolume: setVolume, isOn: function () { return st.on; }, getVolume: function () { return st.vol; },
    _muat: baca
  };
});
/* js/ordinaryMember.js */
;/* ==========================================================================
   Nusa Politik — js/ordinaryMember.js
   Modul Ahli Biasa Cawangan (jawatan pemain = 'Ahli Biasa').

   1. Tindakan Akar Umbi
        Ziarah Kasih          +10 IP, -1 AP
        Hadir Gotong-Royong   +15 Sokongan Ketua Cawangan, -1 AP
        Sembang Warung        isu tempatan + 5 Sokongan Akar Umbi, -1 AP
        Kerja Sampingan       +MYR 500, -2 AP
   2. Kelayakan Bertanding
        Bahagian dan Pusat sentiasa terkunci.
        AJK Cawangan dan Ketua Sayap Cawangan dibuka apabila IP >= 50.

   Setiap tindakan terus mengemas kini profil dalam localStorage melalui
   MyPolitikSave.applyEffects() dan menyiarkan acara 'myPolitik:player-updated'.
   Perlu dimuatkan selepas js/save.js.

   Cara guna dalam dashboard.html:
     var senarai = MyPolitikOrdinaryMember.senaraiTindakan();      // untuk melukis butang
     var hasil   = MyPolitikOrdinaryMember.jalankanTindakan('ziarah_kasih');
     var layak   = MyPolitikOrdinaryMember.getKelayakanBertanding(); // untuk mengunci butang
   ========================================================================== */
(function (root, factory) {
  var S = root.MyPolitikSave || (typeof module === 'object' && typeof require === 'function' ? require('./save.js') : null);
  if (!S) { throw new Error('ordinaryMember.js memerlukan js/save.js dimuatkan dahulu.'); }
  var api = factory(S);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikOrdinaryMember = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (S) {
  'use strict';

  var CONFIG = {
    JAWATAN: 'Ahli Biasa',
    IP_MIN_AJK_SAYAP: 50          // ambang IP untuk bertanding AJK / Sayap Cawangan
  };

  /* ------------------------------------------------------------------------
     1. TINDAKAN AKAR UMBI
     kesan: nilai perubahan (negatif = kos). Dihantar terus kepada applyEffects().
     ------------------------------------------------------------------------ */
  var TINDAKAN = [
    {
      id: 'ziarah_kasih', nama: 'Ziarah Kasih',
      penerangan: 'Menziarahi ahli yang uzur dan keluarga yang ditimpa musibah.',
      kesan: { ip: 10, ap: -1 },
      etika: { modal: 4 }
    },
    {
      id: 'gotong_royong', nama: 'Hadir Gotong-Royong',
      penerangan: 'Turun bersama ahli membersihkan kawasan dan membantu kerja cawangan.',
      kesan: { ap: -1, kesetiaan: { ketuaCawangan: 15 } },
      etika: { modal: 3 }
    },
    {
      id: 'sembang_warung', nama: 'Sembang Warung',
      penerangan: 'Berbual dengan orang kampung di warung untuk mendengar isu setempat.',
      kesan: { ap: -1, kesetiaan: { akarUmbi: 5 } },
      denganIsu: true
    },
    {
      id: 'khidmat_komuniti', nama: 'Khidmat Masyarakat',
      penerangan: 'Klinik bergerak, kelas tuisyen percuma atau bantuan banjir. Membina Modal Sosial jangka panjang.',
      kesan: { ap: -2, myr: -150, ip: 8, reputasi: 1, kesetiaan: { akarUmbi: 6 } },
      etika: { modal: 6 }
    },
    {
      id: 'kerja_sampingan', nama: 'Kerja Sampingan / Perniagaan',
      penerangan: 'Menambah pendapatan melalui kerja sampingan atau perniagaan kecil.',
      kesan: { myr: 300, ap: -2 }
    },
    {
      id: 'rehat_keluarga', nama: 'Rehat & Masa Keluarga',
      penerangan: 'Berehat daripada politik untuk memulihkan tenaga. Stress -15, Kesihatan +4. Jika berkeluarga: Keharmonian +4.',
      kesan: { ap: -2 },
      stres: { stress: -15, kesihatan: 4 }
    }
  ];

  // Isu tempatan yang boleh diperoleh melalui Sembang Warung.
  var ISU_TEMPATAN = [
    { kod: 'jalan_berlubang',  tajuk: 'Jalan kampung berlubang',        penerangan: 'Penduduk mengadu jalan masuk ke kawasan perumahan berlubang dan bahaya waktu malam.', tahap: 2 },
    { kod: 'air_terputus',     tajuk: 'Bekalan air kerap terputus',     penerangan: 'Beberapa lorong tidak mendapat air selama dua hari berturut-turut.', tahap: 3 },
    { kod: 'longkang_tersumbat', tajuk: 'Longkang tersumbat',           penerangan: 'Hujan lebat menyebabkan air bertakung di hadapan rumah penduduk.', tahap: 2 },
    { kod: 'kerja_belia',      tajuk: 'Belia sukar mendapat pekerjaan', penerangan: 'Ramai anak muda menganggur sejak kilang berhampiran mengurangkan pekerja.', tahap: 3 },
    { kod: 'bantuan_lewat',    tajuk: 'Bantuan kebajikan lewat sampai', penerangan: 'Warga emas mengadu bantuan bulanan lewat beberapa minggu.', tahap: 2 },
    { kod: 'lampu_jalan',      tajuk: 'Lampu jalan rosak',              penerangan: 'Lampu jalan di taman perumahan tidak menyala dan kes kecurian mula meningkat.', tahap: 1 },
    { kod: 'harga_barang',     tajuk: 'Harga barang runcit naik',       penerangan: 'Peniaga kecil dan suri rumah merungut kos sara hidup yang semakin tinggi.', tahap: 2 },
    { kod: 'dewan_usang',      tajuk: 'Dewan serbaguna usang',          penerangan: 'Bumbung dewan komuniti bocor dan tidak selamat untuk majlis kenduri.', tahap: 1 }
  ];

  /* ------------------------------------------------------------------------
     2. PEMBANTU
     ------------------------------------------------------------------------ */
  function etikaModul() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikEtika) { return g.MyPolitikEtika; } try { return typeof require === 'function' ? require('./etika.js') : null; } catch (e) { return null; } }
  function adalahAhliBiasa(p) { return !!p && p.jawatan === CONFIG.JAWATAN; }

  function cariTindakan(id) {
    for (var i = 0; i < TINDAKAN.length; i++) { if (TINDAKAN[i].id === id) { return TINDAKAN[i]; } }
    return null;
  }

  /** v16.74 (baris 268): bagi ahli Bebas, gotong-royong bersama penduduk (Akar Umbi), bukan ahli cawangan. */
  function untuk(d, p) {
    var g = typeof globalThis !== 'undefined' ? globalThis : null, P = g && g.MyPolitikPRU; if (!P || !P.dipecat || !p || !P.dipecat(p) || !(d.kesan.kesetiaan && d.kesan.kesetiaan.ketuaCawangan)) { return d; }
    var o = Object.assign({}, d, { penerangan: 'Turun bersama penduduk membersihkan kawasan.', kesan: Object.assign({}, d.kesan, { kesetiaan: { akarUmbi: 4 } }) }); return o;
  }

  function salin(o) { return JSON.parse(JSON.stringify(o)); }

  /** Semak sama ada tindakan boleh dibuat sekarang. Pulang { boleh, sebab }. */
  function semakBoleh(def, p) {
    if (!p) { return { boleh: false, sebab: 'Tiada profil pemain.' }; }
    if (!adalahAhliBiasa(p)) { return { boleh: false, sebab: 'Tindakan ini untuk Ahli Biasa sahaja.' }; }
    var Et = etikaModul();
    if (Et) { var hak = Et.semakHak(p, 'tindakan'); if (!hak.boleh) { return { boleh: false, sebab: hak.sebab }; } }
    if (def.id === 'rehat_keluarga') { var STg = typeof globalThis !== 'undefined' ? globalThis.MyPolitikStres : null, rh = STg && STg.semakRehat ? STg.semakRehat(p) : { boleh: true }; if (!rh.boleh) { return { boleh: false, sebab: rh.sebab }; } }   // v14.49: sekali sebulan
    if (p.ap + (def.kesan.ap || 0) < 0) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + Math.abs(def.kesan.ap) + ').' }; }
    if (def.kesan.myr < 0 && !S.cukupDana(p, -def.kesan.myr)) { return { boleh: false, sebab: S.ralatDana(p, -def.kesan.myr) }; }   // v8.0: kos selepas pengali kesukaran
    return { boleh: true, sebab: '' };
  }

  function pilihIsu(p, rng) {
    var aktif = {};
    p.isu.forEach(function (i) { if (!i.selesai) { aktif[i.kod] = true; } });
    var baru = ISU_TEMPATAN.filter(function (i) { return !aktif[i.kod]; });
    var kolam = baru.length ? baru : ISU_TEMPATAN;
    var t = kolam[Math.floor(rng() * kolam.length)];
    return {
      id: t.kod + '-' + Date.now().toString(36),
      kod: t.kod, tajuk: t.tajuk, penerangan: t.penerangan, tahap: t.tahap,
      lokasi: p.cawangan, dicatat: new Date().toISOString(), selesai: false
    };
  }

  /* ------------------------------------------------------------------------
     3. API TINDAKAN
     ------------------------------------------------------------------------ */

  /** Senarai tindakan beserta keadaan semasa (untuk melukis butang dashboard). */
  function senaraiTindakan(profil) {
    var p = profil || S.loadPlayer();
    return TINDAKAN.map(function (d) { d = untuk(d, p);
      var s = semakBoleh(d, p), kp = S.kesanPapar(p, d.kesan);                 // v8.0: kos dipaparkan ikut tahap kesukaran
      return {
        id: d.id, nama: d.nama, penerangan: d.penerangan,
        kos: { ap: Math.abs(Math.min(0, d.kesan.ap || 0)), myr: Math.abs(Math.min(0, kp.myr || 0)) },
        kesan: salin(d.kesan),
        stres: d.stres ? salin(d.stres) : null,
        ringkas: S.ringkasPerubahan({ ip: kp.ip || 0, myr: kp.myr || 0, ap: kp.ap || 0, reputasi: kp.reputasi || 0, kesetiaan: kp.kesetiaan || {} })
          + (d.etika && d.etika.modal ? ', +' + d.etika.modal + ' Modal Sosial' : '')
          + (d.denganIsu ? ', isu tempatan' : ''),
        boleh: s.boleh, sebab: s.sebab
      };
    });
  }

  /**
   * Jalankan satu tindakan dan simpan hasilnya terus ke localStorage.
   * opts: { rng } untuk ujian.
   * Pulangan: { ok, mesej, perubahan, profil, isu?, peristiwa:[] } atau { ok:false, kod, ralat }
   */
  function jalankanTindakan(id, opts) {
    opts = opts || {};
    var def = cariTindakan(id);
    if (!def) { return { ok: false, kod: 'tidak_dikenali', ralat: 'Tindakan tidak dikenali: ' + id }; }
    var p = S.loadPlayer(); def = untuk(def, p);
    var s = semakBoleh(def, p);
    if (!s.boleh) { return { ok: false, kod: 'tidak_boleh', ralat: s.sebab }; }

    var layakSebelum = getKelayakanBertanding(p).ipCukup;
    var K = typeof globalThis !== 'undefined' ? globalThis.MyPolitikCalendar : null;
    var kesan = K ? K.skalaKesan(p, def.kesan) : salin(def.kesan), isu = null;      // bonus bulan 1-3 (akar umbi)
    if (def.denganIsu) { isu = pilihIsu(p, opts.rng || Math.random); kesan.isu = isu; }

    var Et = etikaModul(), opsEfek = { log: { tindakan: def.id, nama: def.nama, peringkat: 'ahli', isu: isu ? isu.tajuk : undefined } };
    if (Et && def.etika) { opsEfek.patch = { etika: Et.selepasTindakanBersih(p, def.etika) }; }
    var r = S.applyEffects(kesan, opsEfek);
    if (!r.ok) { return r; }
    if (def.stres) { var STr = typeof globalThis !== 'undefined' ? globalThis.MyPolitikStres : null; if (STr) { STr.laras(def.stres); r.perubahan.stres = def.stres; if (def.id === 'rehat_keluarga' && STr.tandaRehat) { STr.tandaRehat(); } } }   // v5.6: Rehat

    var peristiwa = [];
    var layakSelepas = getKelayakanBertanding(r.profil).ipCukup;
    if (!layakSebelum && layakSelepas) {
      peristiwa.push({
        jenis: 'kelayakan_dibuka',
        mesej: 'Pengaruh anda mencapai ' + CONFIG.IP_MIN_AJK_SAYAP + ' IP. Anda kini layak bertanding AJK atau Sayap Cawangan.'
      });
    }

    var mesej = def.nama + ': ' + S.ringkasPerubahan(r.perubahan) + '.' + (def.stres ? ' Stress ' + def.stres.stress + ', Kesihatan +' + def.stres.kesihatan + '.' : '');
    if (isu) { mesej += ' Isu tempatan dicatat: ' + isu.tajuk + '.'; }
    return { ok: true, mesej: mesej, perubahan: r.perubahan, profil: r.profil, isu: isu, peristiwa: peristiwa };
  }

  /* ------------------------------------------------------------------------
     4. SISTEM KELAYAKAN BERTANDING
     ------------------------------------------------------------------------ */
  var SAYAP_JAWATAN = {
    pemuda: 'Ketua Pemuda Cawangan',
    puteri: 'Ketua Puteri Cawangan',
    wanita: 'Ketua Wanita Cawangan'
  };

  /**
   * Keadaan setiap pintu bertanding untuk Ahli Biasa.
   * Pulangan: { ip, ipMin, ajkSayapTerbuka, bilTerbuka, senarai:[{kod, jawatan, peringkat, terbuka, sebab, ipPerlu, ipSemasa}] }
   * Gunakan senarai[i].terbuka untuk mengunci (disabled) butang bertanding.
   */
  function getKelayakanBertanding(profil) {
    var p = profil || S.loadPlayer();
    var ip = p ? p.ip : 0, min = CONFIG.IP_MIN_AJK_SAYAP;
    var ahli = adalahAhliBiasa(p);
    var cukupIP = ip >= min;
    var kekurangan = 'Perlukan ' + min + ' IP (anda ada ' + ip + ').';
    var kodSayap = p && p.demografik ? p.demografik.kategoriKod : null;
    if (kodSayap === 'puteri' && p && p.parti && p.parti !== 'UMNO' && p.parti !== 'MIC' && p.parti !== 'PPP' && p.parti !== 'GAGASAN' && p.parti !== 'WARISAN' && p.parti !== 'AMANAH' && p.parti !== 'BERSATU' && p.parti !== 'PEJUANG') { kodSayap = 'wanita'; }      // v10.6: parti selain UMNO tiada Puteri
    var jawatanSayap = SAYAP_JAWATAN[kodSayap] || null;

    function masuk(kod, jawatan, peringkat, terbuka, sebab, ipPerlu) {
      return { kod: kod, jawatan: jawatan, peringkat: peringkat, terbuka: terbuka, sebab: terbuka ? '' : sebab, ipPerlu: ipPerlu, ipSemasa: ip };
    }

    var senarai = [
      masuk('ajk_cawangan', 'AJK Cawangan', 'cawangan', ahli && cukupIP, ahli ? kekurangan : 'Hanya untuk Ahli Biasa.', min),
      jawatanSayap
        ? masuk('sayap_cawangan', jawatanSayap, 'cawangan', ahli && cukupIP, ahli ? kekurangan : 'Hanya untuk Ahli Biasa.', min)
        : masuk('sayap_cawangan', 'Ketua Sayap Cawangan', 'cawangan', false, 'Kategori Biasa dan Veteran tidak mempunyai sayap.', min),
      masuk('bahagian', 'Jawatan Bahagian', 'bahagian', false, 'Terkunci untuk Ahli Biasa.', null),
      masuk('pusat', 'Jawatan Pusat (MKT)', 'pusat', false, 'Terkunci untuk Ahli Biasa.', null)
    ];

    // ipCukup: syarat IP dipenuhi, tanpa mengira tahun. Digunakan untuk peristiwa "kelayakan dibuka".
    var ipCukup = senarai[0].terbuka || senarai[1].terbuka;

    // Jika enjin pemilihan dimuatkan, pertandingan jawatan hanya dibuka pada tahun pemilihan.
    var E = typeof globalThis !== 'undefined' ? globalThis.MyPolitikElection : null;
    if (E && p && !E.adalahTahunPemilihan(p.tahun)) {
      var sebabTahun = 'Pertandingan jawatan ditutup pada tahun pentadbiran. Pemilihan seterusnya ' + E.tahunPemilihanSeterusnya(p.tahun) + '.';
      senarai.forEach(function (x) { if (x.terbuka) { x.terbuka = false; x.sebab = sebabTahun; } });
    }

    return {
      ip: ip, ipMin: min,
      ipCukup: ipCukup,
      ajkSayapTerbuka: senarai[0].terbuka || senarai[1].terbuka,
      bilTerbuka: senarai.filter(function (x) { return x.terbuka; }).length,
      senarai: senarai
    };
  }

  /** Pulang entri kelayakan bagi satu kod, atau null. */
  function bolehBertanding(kod, profil) {
    var k = getKelayakanBertanding(profil);
    for (var i = 0; i < k.senarai.length; i++) { if (k.senarai[i].kod === kod) { return k.senarai[i]; } }
    return null;
  }

  /**
   * Daftar sebagai calon. Pengesahan dibuat semula di sini, bukan hanya pada butang UI.
   * Hanya merekodkan pendaftaran dalam profil.calon. Keputusan pemilihan belum dikendalikan.
   */
  function mohonBertanding(kod) {
    var p = S.loadPlayer();
    if (!p) { return { ok: false, kod: 'tiada_profil', ralat: 'Tiada profil pemain.' }; }
    var e = bolehBertanding(kod, p);
    if (!e) { return { ok: false, kod: 'tidak_dikenali', ralat: 'Jawatan tidak dikenali: ' + kod }; }
    if (!e.terbuka) { return { ok: false, kod: 'terkunci', ralat: e.sebab }; }
    if (p.calon && p.calon.kod === kod) { return { ok: false, kod: 'sudah_daftar', ralat: 'Anda sudah mendaftar bertanding ' + e.jawatan + '.' }; }

    var calon = { kod: e.kod, jawatan: e.jawatan, peringkat: e.peringkat, tahun: p.tahun, didaftarPada: new Date().toISOString() };
    var r = S.applyEffects({}, {
      kiraTindakan: false, patch: { calon: calon },
      log: { tindakan: 'mohon_bertanding', nama: 'Daftar bertanding ' + e.jawatan, peringkat: 'ahli' }
    });
    if (!r.ok) { return r; }
    return { ok: true, mesej: 'Anda didaftarkan sebagai calon ' + e.jawatan + '.', calon: calon, profil: r.profil };
  }

  function batalBertanding() {
    var p = S.loadPlayer();
    if (!p || !p.calon) { return { ok: false, ralat: 'Tiada pendaftaran untuk dibatalkan.' }; }
    var jawatan = p.calon.jawatan;
    var r = S.applyEffects({}, {
      kiraTindakan: false, patch: { calon: null },
      log: { tindakan: 'batal_bertanding', nama: 'Batal bertanding ' + jawatan, peringkat: 'ahli' }
    });
    return r.ok ? { ok: true, mesej: 'Pendaftaran bertanding ' + jawatan + ' dibatalkan.', profil: r.profil } : r;
  }

  return {
    CONFIG: CONFIG,
    TINDAKAN: TINDAKAN,
    ISU_TEMPATAN: ISU_TEMPATAN,
    adalahAhliBiasa: adalahAhliBiasa,
    senaraiTindakan: senaraiTindakan,
    jalankanTindakan: jalankanTindakan,
    getKelayakanBertanding: getKelayakanBertanding,
    bolehBertanding: bolehBertanding,
    mohonBertanding: mohonBertanding,
    batalBertanding: batalBertanding
  };
});
/* js/incumbent.js */
;/* ==========================================================================
   Nusa Politik — js/incumbent.js
   Modul Pemegang Jawatan (jawatan pemain bukan 'Ahli Biasa').

   1. Tindakan Pentadbiran dan Kepimpinan
        Anjur Mesyuarat AJK        +10 Sokongan AJK, -MYR 300, -1 AP
        Agih Peruntukan Kebajikan  +15 Sokongan Akar Umbi, -MYR 1,000, -1 AP
        Lobi Perwakilan            +8 Sokongan Perwakilan PAU, -MYR 500, -1 AP
        Terbit Kenyataan Media     +15 IP, -10 Sokongan Atas Pagar, -1 AP
   2. Sistem Amaran Sokongan
        Jika Sokongan Akar Umbi < 40%, amaran dicetuskan dan satu kejadian rawak
        boleh berlaku: penentang mencabar jawatan pemain.

   Setiap tindakan terus mengemas kini profil dalam localStorage melalui
   MyPolitikSave.applyEffects() dan menyiarkan acara 'myPolitik:player-updated'.
   Perlu dimuatkan selepas js/save.js.

   Cara guna dalam dashboard.html:
     var senarai = MyPolitikIncumbent.senaraiTindakan();
     var hasil   = MyPolitikIncumbent.jalankanTindakan('anjur_mesyuarat_ajk');
     // hasil.amaran dan hasil.peristiwa memaklumkan UI jika kejadian rawak berlaku
     MyPolitikIncumbent.semakAmaranKesetiaan();   // panggil semasa dashboard dimuat / tamat giliran
   ========================================================================== */
(function (root, factory) {
  var S = root.MyPolitikSave || (typeof module === 'object' && typeof require === 'function' ? require('./save.js') : null);
  if (!S) { throw new Error('incumbent.js memerlukan js/save.js dimuatkan dahulu.'); }
  var api = factory(S);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikIncumbent = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (S) {
  'use strict';

  var CONFIG = {
    JAWATAN_BIASA: 'Ahli Biasa',
    AMBANG_AMARAN: 40,             // Sokongan Akar Umbi di bawah nilai ini mencetuskan amaran
    AMBANG_KRITIKAL: 25,           // di bawah nilai ini amaran menjadi kritikal
    AMBANG_PULIH: 55,              // v8.0: pencabar berundur jika Sokongan Akar Umbi pulih ke nilai ini
    KEBARANGKALIAN_ASAS: 0.25,     // peluang kejadian rawak pada 39%
    KEBARANGKALIAN_MAKS: 0.75,     // peluang pada 0%
    COOLDOWN_TINDAKAN: 3,          // bilangan tindakan minimum antara dua cabaran
    /* v8.9: meter Sokongan Atas Pagar (kesetiaan.penentang) */
    ATAS_PAGAR_LALAI: 30,          // nilai asas; meter reput ke arah nilai ini
    ATAS_PAGAR_MUSUH: 20,          // di bawah nilai ini = Memusuhi
    ATAS_PAGAR_SOKONG: 50,         // pada atau di atas nilai ini = Condong sokong
    ATAS_PAGAR_LARAS: 0.10,        // +/- pada peluang dicabar (mata peratus / 100)
    ATAS_PAGAR_REPUT: 2            // mata sebulan ke arah nilai asas
  };

  /* ------------------------------------------------------------------------
     1. TINDAKAN PENTADBIRAN DAN KEPIMPINAN
     ------------------------------------------------------------------------ */
  var TINDAKAN = [
    {
      id: 'anjur_mesyuarat_ajk', nama: 'Anjur Mesyuarat AJK',
      penerangan: 'Memanggil mesyuarat jawatankuasa untuk menyelaraskan kerja dan mengeratkan hubungan.',
      kesan: { myr: -300, ap: -1, kesetiaan: { ajk: 10 } },
      etika: { modal: 2 }
    },
    {
      id: 'agih_peruntukan', nama: 'Agih Peruntukan Kebajikan',
      penerangan: 'Mengagihkan bantuan kepada keluarga yang memerlukan di kawasan anda.',
      kesan: { myr: -1000, ap: -1, kesetiaan: { akarUmbi: 15 } },
      etika: { modal: 4 }
    },
    {
      id: 'lobi_perwakilan', nama: 'Lobi Perwakilan',
      penerangan: 'Bertemu perwakilan Perhimpunan Agung UMNO untuk meraih sokongan.',
      kesan: { myr: -500, ap: -1, kesetiaan: { perwakilan: 8 } }
    },
    {
      id: 'kenyataan_media', nama: 'Terbit Kenyataan Media',
      penerangan: 'Menerbitkan kenyataan untuk menaikkan nama, dengan risiko menjauhkan penentang.',
      kesan: { ip: 15, ap: -1, kesetiaan: { penentang: -10 } }
    },
    {
      id: 'kopi_o', nama: 'Kopi O dengan Golongan Atas Pagar',
      penerangan: 'Bertemu empat mata dengan mereka yang belum memihak, di kedai kopi, tanpa agenda rasmi.',
      kesan: { myr: -300, ap: -1, kesetiaan: { penentang: 8 } }
    },
    {
      id: 'aduan_terbuka', nama: 'Dengar Aduan Terbuka',
      penerangan: 'Membuka sesi dialog untuk mendengar rungutan ahli dan penduduk secara terus. Meletihkan tetapi membina kepercayaan.',
      kesan: { ap: -1, kesetiaan: { penentang: 6, akarUmbi: 2 } },
      stres: { stress: 2, kesihatan: 0 }
    },
    {
      id: 'rehat_keluarga', nama: 'Rehat & Masa Keluarga',
      penerangan: 'Berehat daripada politik untuk memulihkan tenaga. Stress -15, Kesihatan +4. Jika berkeluarga: Keharmonian +4.',
      kesan: { ap: -2 },
      stres: { stress: -15, kesihatan: 4 }
    }
  ];

  /* ------------------------------------------------------------------------
     2. PEMBANTU
     ------------------------------------------------------------------------ */
  function salin(o) { return JSON.parse(JSON.stringify(o)); }

  function adalahPemegangJawatan(p) {
    return !!p && typeof p.jawatan === 'string' && p.jawatan !== '' && p.jawatan !== CONFIG.JAWATAN_BIASA;
  }

  /** Peringkat jawatan: 'cawangan' | 'bahagian' | 'pusat', daripada nama jawatan. */
  function peringkatJawatan(jawatan) {
    var j = String(jawatan || '');
    if (/Bahagian/i.test(j)) { return 'bahagian'; }
    if (/Cawangan/i.test(j)) { return 'cawangan'; }
    return 'pusat';
  }

  function cariTindakan(id) {
    for (var i = 0; i < TINDAKAN.length; i++) { if (TINDAKAN[i].id === id) { return TINDAKAN[i]; } }
    return null;
  }

  function semakBoleh(def, p) {
    if (!p) { return { boleh: false, sebab: 'Tiada profil pemain.' }; }
    var EtG = typeof globalThis !== 'undefined' ? globalThis.MyPolitikEtika : null;      // v4.6: digantung/dipecat tidak boleh guna AP untuk tugas jawatan
    if (EtG) { var hakG = EtG.semakHak(p, 'tugas_jawatan'); if (!hakG.boleh) { return { boleh: false, sebab: hakG.sebab }; } }
    if (!adalahPemegangJawatan(p)) { return { boleh: false, sebab: 'Tindakan ini untuk pemegang jawatan. Anda masih Ahli Biasa.' }; }
    if (def.id === 'rehat_keluarga') { var STg = typeof globalThis !== 'undefined' ? globalThis.MyPolitikStres : null, rh = STg && STg.semakRehat ? STg.semakRehat(p) : { boleh: true }; if (!rh.boleh) { return { boleh: false, sebab: rh.sebab }; } }   // v14.49: sekali sebulan
    if (p.ap + (def.kesan.ap || 0) < 0) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + Math.abs(def.kesan.ap) + ').' }; }
    if (def.kesan.myr < 0 && !S.cukupDana(p, -def.kesan.myr)) { return { boleh: false, sebab: S.ralatDana(p, -def.kesan.myr) }; }   // v8.0: kos selepas pengali kesukaran
    return { boleh: true, sebab: '' };
  }

  /* ------------------------------------------------------------------------
     3. API TINDAKAN
     ------------------------------------------------------------------------ */

  /** Senarai tindakan beserta keadaan semasa (untuk melukis butang dashboard). */
  function senaraiTindakan(profil) {
    var p = profil || S.loadPlayer();
    return TINDAKAN.map(function (d) {
      var s = semakBoleh(d, p), kp = S.kesanPapar(p, d.kesan);                 // v8.0: kos dipaparkan ikut tahap kesukaran
      return {
        id: d.id, nama: d.nama, penerangan: d.penerangan,
        kos: { ap: Math.abs(Math.min(0, d.kesan.ap || 0)), myr: Math.abs(Math.min(0, kp.myr || 0)) },
        kesan: salin(d.kesan),
        stres: d.stres ? salin(d.stres) : null,
        ringkas: S.ringkasPerubahan({ ip: kp.ip || 0, myr: kp.myr || 0, ap: kp.ap || 0, kesetiaan: kp.kesetiaan || {} }),
        boleh: s.boleh, sebab: s.sebab
      };
    });
  }

  /**
   * Jalankan satu tindakan dan simpan hasilnya terus ke localStorage.
   * Selepas itu semakan amaran sokongan dijalankan secara automatik.
   * opts: { rng } untuk ujian.
   * Pulangan: { ok, mesej, perubahan, profil, amaran, peristiwa:[] } atau { ok:false, kod, ralat }
   */
  function jalankanTindakan(id, opts) {
    opts = opts || {};
    var def = cariTindakan(id);
    if (!def) { return { ok: false, kod: 'tidak_dikenali', ralat: 'Tindakan tidak dikenali: ' + id }; }
    var p = S.loadPlayer();
    var s = semakBoleh(def, p);
    if (!s.boleh) { return { ok: false, kod: 'tidak_boleh', ralat: s.sebab }; }

    var K = typeof globalThis !== 'undefined' ? globalThis.MyPolitikCalendar : null;
    var Et = typeof globalThis !== 'undefined' ? globalThis.MyPolitikEtika : null;
    var r = S.applyEffects(K ? K.skalaKesan(p, def.kesan) : salin(def.kesan), {      // bonus bulan 1-3 (akar umbi)
      log: { tindakan: def.id, nama: def.nama, peringkat: peringkatJawatan(p.jawatan) },
      patch: Et && def.etika ? { etika: Et.selepasTindakanBersih(p, def.etika) } : undefined
    });
    if (!r.ok) { return r; }
    if (def.stres) { var STr = typeof globalThis !== 'undefined' ? globalThis.MyPolitikStres : null; if (STr) { STr.laras(def.stres); r.perubahan.stres = def.stres; if (def.id === 'rehat_keluarga' && STr.tandaRehat) { STr.tandaRehat(); } } }   // v5.6: Rehat

    var amaran = semakAmaranKesetiaan({ rng: opts.rng });
    var peristiwa = [];
    if (amaran.cabaranTamat) { peristiwa.push(amaran.cabaranTamat); }
    if (amaran.cabaranBaru) { peristiwa.push({ jenis: 'cabaran_jawatan', cabaran: amaran.cabaranBaru, mesej: amaran.cabaranBaru.mesej }); }

    return {
      ok: true,
      mesej: def.nama + ': ' + S.ringkasPerubahan(r.perubahan) + '.' + (def.stres ? ' Stress ' + (def.stres.stress > 0 ? '+' : '') + def.stres.stress + (def.stres.kesihatan ? ', Kesihatan +' + def.stres.kesihatan : '') + '.' : ''),
      perubahan: r.perubahan,
      profil: S.loadPlayer() || r.profil,
      amaran: amaran,
      peristiwa: peristiwa
    };
  }

  /* ------------------------------------------------------------------------
     4. SISTEM AMARAN KESETIAAN
     ------------------------------------------------------------------------ */
  var PENENTANG_GELARAN = ['Haji', 'Dato\'', 'Tuan Haji', 'Encik', 'Puan Hajjah'];
  var PENENTANG_NAMA = ['Rahman', 'Salleh', 'Kamarul', 'Zainuddin', 'Mansor', 'Rohaizad', 'Jalil', 'Normala', 'Samsiah', 'Hashim'];
  var PENENTANG_BIN = ['Daud', 'Ahmad', 'Yaakob', 'Ghani', 'Osman', 'Bakar', 'Karim', 'Mat Zin'];
  var PENENTANG_PERANAN = [
    'bekas pemimpin cawangan yang tidak berpuas hati',
    'ahli veteran yang berpengaruh',
    'ketua kumpulan Atas Pagar',
    'AJK yang kehilangan kepercayaan kepada anda'
  ];

  function pilih(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }

  /** v13.20: penentang diambil daripada Struktur (Timbalan / Naib bagi jawatan tertinggi pemain). */
  function penentangStruktur(p) {
    var OG = (typeof globalThis !== 'undefined' && globalThis.MyPolitikOrganisasi) || null; if (!OG || !OG.slotDariKod || !p) { return null; }
    var l = (Array.isArray(p.jawatanList) ? p.jawatanList : []).slice().sort(function (a, b) { return (b.pangkat || 0) - (a.pangkat || 0); });
    for (var i = 0; i < l.length; i++) {
      var s = OG.slotDariKod(l[i].kod); if (!s || s.slot === 'ajk') { continue; }
      var b = OG.blok(p, s.peringkat, s.sayap), c = [b.timbalan, b.naib].filter(function (x) { return x && !x.pemain; })[0];
      if (c) { return c.nama; }
    }
    return null;
  }
  function janaPenentang(rng, p) {
    var nmS = penentangStruktur(p); if (nmS) { return { nama: nmS, peranan: pilih(rng, PENENTANG_PERANAN) }; }
    var DTn = (typeof globalThis !== 'undefined' && globalThis.MyPolitikData);
    if (DTn && DTn.janaNama) { return { nama: DTn.janaNama(rng, rng() < 0.75 ? 'L' : 'P', 'bahagian'), peranan: pilih(rng, PENENTANG_PERANAN) }; }   // v13.20; v15.05: semua parti (dahulu 'Puan Hajjah … bin …')
    var nama = pilih(rng, PENENTANG_GELARAN) + ' ' + pilih(rng, PENENTANG_NAMA) + ' bin ' + pilih(rng, PENENTANG_BIN);
    return { nama: nama, peranan: pilih(rng, PENENTANG_PERANAN) };
  }

  /** Peluang kejadian rawak: naik linear daripada KEBARANGKALIAN_ASAS (pada ambang) kepada MAKS (pada 0%). */
  function kebarangkalianCabaran(akarUmbi, atasPagar) {
    var a = CONFIG.AMBANG_AMARAN;
    var nisbah = Math.max(0, Math.min(1, (a - akarUmbi) / a));
    var asas = CONFIG.KEBARANGKALIAN_ASAS + nisbah * (CONFIG.KEBARANGKALIAN_MAKS - CONFIG.KEBARANGKALIAN_ASAS);
    var z = atasPagar === undefined || atasPagar === null ? null : zonAtasPagar(atasPagar);
    var laras = z === 'musuh' ? CONFIG.ATAS_PAGAR_LARAS : z === 'sokong' ? -CONFIG.ATAS_PAGAR_LARAS : 0;      // v8.9
    return Math.max(0.05, Math.min(0.85, asas + laras));
  }

  /** v8.9: zon meter Sokongan Atas Pagar: 'musuh' (<20) | 'goyah' | 'sokong' (>=50). */
  function zonAtasPagar(n) {
    n = Number(n) || 0;
    return n < CONFIG.ATAS_PAGAR_MUSUH ? 'musuh' : n >= CONFIG.ATAS_PAGAR_SOKONG ? 'sokong' : 'goyah';
  }

  /** v8.9: setiap bulan meter Atas Pagar reput ke arah nilai asas (sekali sebulan). Pulang { peristiwa: [] }. */
  function prosesBulan() {
    var p = S.loadPlayer(); if (!p || p.tamat || !p.kesetiaan) { return { peristiwa: [] }; }
    var kunci = p.tahun + '-' + p.bulan;
    if (p.atasPagarAkhir === kunci) { return { peristiwa: [] }; }
    var n = Number(p.kesetiaan.penentang), a = CONFIG.ATAS_PAGAR_LALAI, d = CONFIG.ATAS_PAGAR_REPUT;
    if (!isFinite(n)) { n = a; }
    var langkah = n > a ? -Math.min(d, n - a) : n < a ? Math.min(d, a - n) : 0;
    S.applyEffects(langkah ? { kesetiaan: { penentang: langkah } } : {}, { kiraTindakan: false, patch: { atasPagarAkhir: kunci } });
    return { peristiwa: [] };
  }

  function cabaranAktif(p) { return p && p.cabaran && p.cabaran.status === 'aktif' ? p.cabaran : null; }

  /**
   * Semak Sokongan Akar Umbi pemegang jawatan.
   * opts: { profil, rng, paksa:true }  (paksa mencetuskan cabaran, untuk ujian dan UI)
   * Pulangan:
   *   { ok, amaran:false, akarUmbi }                       jika sokongan sihat
   *   { ok, amaran:true, tahap:'amaran'|'kritikal', akarUmbi, ambang, mesej, kebarangkalian,
   *     cabaranBaru:{...}|null, cabaranAktif:{...}|null }  jika di bawah 40%
   *   cabaranTamat:{ jenis, mesej }|null  (v8.0) jika cabaran aktif tamat kerana jawatan tiada lagi atau sokongan pulih
   * Amaran berstatus dan cabaran baharu disimpan dalam localStorage.
   */
  function semakAmaranKesetiaan(opts) {
    opts = opts || {};
    var p = opts.profil || S.loadPlayer();
    if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    if (!adalahPemegangJawatan(p)) { return { ok: true, amaran: false, sebab: 'bukan_pemegang_jawatan' }; }
    var tamatC = opts.profil ? null : semakTamatCabaran(p);                  // v8.0: cabaran boleh tamat sebelum semakan baharu
    if (tamatC) { p = S.loadPlayer() || p; }

    var k = p.kesetiaan.akarUmbi, ambang = CONFIG.AMBANG_AMARAN;
    if (k >= ambang) {
      if (p.amaranAktif) { S.updatePlayer({ amaranAktif: false }); }
      return { ok: true, amaran: false, akarUmbi: k, ambang: ambang, cabaranTamat: tamatC };
    }

    var tahap = k < CONFIG.AMBANG_KRITIKAL ? 'kritikal' : 'amaran';
    var PPi = typeof globalThis !== 'undefined' ? globalThis.MyPolitikPindaPerlembagaan : null, PCi = typeof globalThis !== 'undefined' ? globalThis.MyPolitikPrestasiCalon : null, kemungkinan = Math.min(0.85, kebarangkalianCabaran(k, p.kesetiaan.penentang) + (PCi ? PCi.risikoCabar(p) : 0) + (PPi ? PPi.risikoCabar(p) : 0));   // v16.79: pasukan parti tidak setia
    var aktif = cabaranAktif(p);
    var sejuk = (p.bilTindakan - (typeof p.cabaranTerakhirTindakan === 'number' ? p.cabaranTerakhirTindakan : -1e9)) < CONFIG.COOLDOWN_TINDAKAN;
    var rng = opts.rng || Math.random;
    var hasil = {
      ok: true, amaran: true, tahap: tahap, akarUmbi: k, ambang: ambang, kebarangkalian: kemungkinan,
      mesej: 'Sokongan Akar Umbi tinggal ' + k + '% (di bawah ' + ambang + '%). Penentang mula bergerak dan jawatan ' + p.jawatan + ' anda berisiko dicabar.',
      cabaranBaru: null, cabaranAktif: aktif, cabaranTamat: tamatC
    };

    if (!aktif && (opts.paksa || (!sejuk && rng() < kemungkinan))) {
      var lawan = janaPenentang(rng, p);
      var cabaran = {
        id: 'cabaran-' + Date.now().toString(36),
        jenis: 'cabaran_jawatan',
        tajuk: 'Jawatan anda dicabar',
        penentang: lawan,
        jawatanDicabar: p.jawatan, kod: kodJawatan(p, p.jawatan),
        peringkat: peringkatJawatan(p.jawatan),
        akarUmbi: k, tahap: tahap,
        mesej: lawan.nama + ', ' + lawan.peranan + ', mengumpul sokongan untuk mencabar jawatan ' + p.jawatan + ' anda.',
        tahun: p.tahun, tarikh: new Date().toISOString(), status: 'aktif'
      };
      var r = S.applyEffects({}, {
        kiraTindakan: false,
        patch: { cabaran: cabaran, amaranAktif: true, cabaranTerakhirTindakan: p.bilTindakan },
        log: { tindakan: 'cabaran_jawatan', nama: 'Jawatan dicabar oleh ' + lawan.nama, peringkat: peringkatJawatan(p.jawatan) }
      });
      if (r.ok) { hasil.cabaranBaru = cabaran; hasil.cabaranAktif = cabaran; }
    } else if (!p.amaranAktif) {
      S.updatePlayer({ amaranAktif: true });
    }
    return hasil;
  }

  function getCabaranAktif() { return cabaranAktif(S.loadPlayer()); }

  /** v8.0: kod katalog bagi nama jawatan yang dipegang (untuk memadankan cabaran dengan pertandingan). */
  function kodJawatan(p, nama) {
    var Jw = typeof globalThis !== 'undefined' ? globalThis.MyPolitikJawatan : null;
    var j = Jw && Jw.getJawatan ? Jw.getJawatan(p).filter(function (x) { return x.jawatan === nama; })[0] : null;
    return j && j.kod && j.kod !== 'lama' ? j.kod : null;
  }

  /**
   * v8.0: tamatkan cabaran aktif jika jawatan yang dicabar tidak lagi dipegang, atau Sokongan Akar Umbi
   * sudah pulih ke CONFIG.AMBANG_PULIH. Pulang { jenis:'cabaran_selesai', mesej } atau null.
   * (Cabaran yang dipertahankan dalam pemilihan diselesaikan oleh election.js.)
   */
  function semakTamatCabaran(p) {
    var c = cabaranAktif(p);
    if (!c) { return null; }
    var Jw = typeof globalThis !== 'undefined' ? globalThis.MyPolitikJawatan : null;
    var masih = !Jw || !Jw.getJawatan || Jw.getJawatan(p).some(function (j) { return c.kod ? j.kod === c.kod : j.jawatan === c.jawatanDicabar; });
    var k = Number(p.kesetiaan && p.kesetiaan.akarUmbi) || 0, nama = c.penentang && c.penentang.nama ? c.penentang.nama : 'Penentang', mesej = null;
    if (!masih) { mesej = 'Cabaran ' + nama + ' terhadap jawatan ' + c.jawatanDicabar + ' tamat kerana anda tidak lagi memegang jawatan itu.'; }
    else if (k >= CONFIG.AMBANG_PULIH) { mesej = nama + ' menarik diri daripada mencabar jawatan ' + c.jawatanDicabar + ' kerana Sokongan Akar Umbi anda pulih (' + k + '%).'; }
    if (!mesej) { return null; }
    var r = selesaikanCabaran('tamat');
    return r && r.ok ? { jenis: 'cabaran_selesai', mesej: mesej } : null;
  }

  /**
   * Tutup cabaran aktif. keputusan: 'ditangkis' | 'diterima' | 'tamat'.
   * Logik pemilihan yang menentukan keputusan belum dibina; fungsi ini hanya merekodkannya.
   */
  function selesaikanCabaran(keputusan) {
    var p = S.loadPlayer(), c = cabaranAktif(p);
    if (!c) { return { ok: false, ralat: 'Tiada cabaran aktif.' }; }
    if (['ditangkis', 'diterima', 'tamat'].indexOf(keputusan) < 0) { return { ok: false, ralat: 'Keputusan tidak sah: ' + keputusan }; }
    var tutup = {};
    for (var k in c) { tutup[k] = c[k]; }
    tutup.status = keputusan; tutup.tamat = new Date().toISOString();
    var r = S.applyEffects({}, {
      kiraTindakan: false, patch: { cabaran: tutup },
      log: { tindakan: 'cabaran_selesai', nama: 'Cabaran ' + c.penentang.nama + ': ' + keputusan, peringkat: peringkatJawatan(p.jawatan) }
    });
    return r.ok ? { ok: true, cabaran: tutup, profil: r.profil } : r;
  }

  return {
    CONFIG: CONFIG,
    TINDAKAN: TINDAKAN,
    adalahPemegangJawatan: adalahPemegangJawatan,
    peringkatJawatan: peringkatJawatan,
    senaraiTindakan: senaraiTindakan,
    jalankanTindakan: jalankanTindakan,
    kebarangkalianCabaran: kebarangkalianCabaran,
    zonAtasPagar: zonAtasPagar,
    prosesBulan: prosesBulan,
    semakAmaranKesetiaan: semakAmaranKesetiaan,
    semakTamatCabaran: semakTamatCabaran,
    getCabaranAktif: getCabaranAktif,
    selesaikanCabaran: selesaikanCabaran
  };
});
