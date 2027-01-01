/* ==========================================================================
   Nusa Politik — js/awan-ui.js   (v16.98)
   Log masuk Google dan status simpanan awan. Dimuatkan pada index.html dan dashboard.html; tersembunyi jika js/awan-config.js kosong.
   Teks dwibahasa terus dalam fail ini (data-i18n-skip). Atribut: data-awan-buka (butang), data-aw (dalam tetingkap).
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.NusaAwan, UJI = W.__UJI_AWAN__; if (!M || !(W.NUSA_FIREBASE || UJI)) { return; }
  var DASH = !!D.getElementById('kandungan'), ov = null, mesej = '', kerja = false, sisa = [], versi = null, tanyaPadam = false, muatkan = null, tukar = null, paksa = 0;
  function en() { var I = W.MyPolitikI18n; return !!(I && I.getLanguage && I.getLanguage() === 'EN'); }
  function T(a, b) { return en() ? b : a; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function dalamApp() { return /Instagram|FBAN|FBAV|FB_IAB|Threads|Barcelona|TikTok|Snapchat|MicroMessenger|; wv\)/i.test(W.navigator.userAgent || ''); }
  function mel(e) { var a = String(e || '').split('@'); return a.length < 2 ? '' : a[0].slice(0, 3) + '•••@' + a[1]; }
  function masa(t) { if (!t) { return ''; } var m = Math.round((Date.now() - t) / 60000); return m < 1 ? T('sebentar tadi', 'just now') : m < 60 ? T(m + ' minit lalu', m + ' min ago') : m < 1440 ? T(Math.round(m / 60) + ' jam lalu', Math.round(m / 60) + ' h ago') : T(Math.round(m / 1440) + ' hari lalu', Math.round(m / 1440) + ' days ago'); }
  function bila(m) { return m ? esc(m.jawatan) + ' · ' + m.tahun + ', ' + T('bulan ', 'month ') + m.bulan : ''; }
  var css = '.aw{position:fixed;inset:0;z-index:2100;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(0,0,0,.6)}.aw[hidden]{display:none}.aw__k{width:100%;max-width:460px;max-height:90vh;overflow:auto;background:var(--bg-elev-1,#fff);color:var(--text,#111);border:2px solid var(--border,#111);border-radius:16px;padding:18px}' +
    '.aw h2{margin:0;font-size:1.2rem}.aw h3{margin:16px 0 6px;font-size:.98rem}.aw p{margin:8px 0;line-height:1.5}.aw small{display:block;color:var(--text-muted,#555);line-height:1.4}.aw__h{display:flex;justify-content:space-between;align-items:center;gap:8px}.aw__x{min-width:44px;min-height:44px;border:0;background:none;color:inherit;font-size:1.5rem;cursor:pointer}' +
    '.aw__b{display:block;width:100%;min-height:46px;margin:8px 0 0;padding:10px 14px;border:2px solid var(--border,#111);border-radius:12px;background:var(--bg-elev-2,#fff);color:inherit;font:700 .95rem inherit;font-family:inherit;cursor:pointer;text-align:center}.aw__b--u{background:var(--gold,#F2B705);color:#111}.aw__b--p{color:var(--danger,#C8102E)}.aw__b:disabled{opacity:.55;cursor:default}.aw__b:focus-visible,.aw__x:focus-visible{outline:3px solid #2a4fc0;outline-offset:2px}' +
    '.aw__r{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:9px 0;border-bottom:1px dashed var(--border,#999)}.aw__r>div{min-width:0}.aw__r b{overflow-wrap:anywhere}.aw__r .aw__b{width:auto;margin:0;flex:none;min-height:40px;padding:6px 12px;font-size:.85rem}.aw__s{flex:none;font-size:.85rem;font-weight:700}.aw__m{padding:10px 12px;border:2px solid var(--border,#111);border-radius:10px;font-weight:600}.aw a{color:inherit}';
  function pastikan() {
    if (ov) { return; } var st = D.createElement('style'); st.textContent = css; D.head.appendChild(st);
    ov = D.createElement('div'); ov.className = 'aw'; ov.id = 'aw'; ov.hidden = true; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'aw-t'); ov.setAttribute('data-i18n-skip', ''); ov.setAttribute('data-jenama-skip', ''); D.body.appendChild(ov);
    ov.addEventListener('click', klik); D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ov.hidden) { tutup(); } });
  }
  var STATUS = {
    ok: ['✅ Disimpan ke awan', '✅ Saved to the cloud'], jalan: ['🔄 Sedang menyimpan', '🔄 Saving'], sedia: ['🔄 Sedang menyambung', '🔄 Connecting'], luar: ['📴 Luar talian. Dihantar apabila ada internet', '📴 Offline. It will be sent when you are back online'], had: ['⏳ Pelayan sibuk hari ini. Cuba lagi esok', '⏳ The server is busy today. Try again tomorrow'],
    izin: ['⚠️ Akses ditolak. Log masuk semula', '⚠️ Access refused. Sign in again'], konflik: ['⚠️ Dua versi ditemui. Pilih satu', '⚠️ Two versions found. Choose one'], penuh: ['⚠️ Awan sudah ada lima watak', '⚠️ The cloud already holds five characters'], lepas: ['➖ Watak ini tidak disegerakkan', '➖ This character is not synced'], lain: ['➖ Watak ini milik akaun lain', '➖ This character belongs to another account'],
    besar: ['⚠️ Simpanan terlalu besar', '⚠️ The save is too large'], rosak: ['⚠️ Data awan rosak. Simpanan peranti tidak diubah', '⚠️ Cloud data is damaged. The save on this device is unchanged'], storan: ['⚠️ Storan peranti penuh', '⚠️ Device storage is full'], keluar: ['', ''], mati: ['', '']
  };
  /** v17.15: masa kuota percuma dibuka semula, ikut jam pemain. */
  function jam(t) { var d = new Date(t), h = d.getHours(), m = ('0' + d.getMinutes()).slice(-2); return T((h % 12 || 12) + '.' + m + ' ' + (h < 12 ? 'pagi' : h < 14 ? 'tengah hari' : h < 19 ? 'petang' : 'malam'), (h % 12 || 12) + ':' + m + (h < 12 ? ' am' : ' pm')); }
  function st(k) { if (k === 'had') { var j = jam(Math.ceil(M.setSemula() / 300000) * 300000); return T('⏳ Kuota awan hari ini penuh. Dibuka semula sekitar ' + j + '. Watak pada peranti ini selamat', '⏳ Today\'s cloud limit is reached. It reopens around ' + j + '. Characters on this device are safe'); } return T.apply(null, STATUS[k] || STATUS.luar); }
  function btn(a, teks, kelas, id) { return '<button type="button" class="aw__b ' + (kelas || '') + '" data-aw="' + a + '"' + (id !== undefined ? ' data-id="' + id + '"' : '') + (kerja ? ' disabled' : '') + '>' + teks + '</button>'; }
  function lukis() {
    if (!ov || ov.hidden) { return; } var k = M.keadaan(), u = k.pengguna, h = '<div class="aw__k"><div class="aw__h"><h2 id="aw-t">☁️ ' + T('Simpanan Google', 'Google saves') + '</h2><button type="button" class="aw__x" data-aw="tutup" aria-label="' + T('Tutup', 'Close') + '">×</button></div>';
    if (mesej) { h += '<p class="aw__m" role="status">' + esc(mesej) + '</p>'; }
    if (!u) {
      h += '<p>' + T('Tukar telefon atau main di laptop tanpa kehilangan watak. Log masuk ialah pilihan.', 'Change phones or play on a laptop without losing your characters. Signing in is optional.') + '</p>';
      if (dalamApp()) { h += '<p class="aw__m">' + T('Google tidak membenarkan log masuk dalam pelayar aplikasi ini. Buka laman ini di Chrome atau Safari dahulu. Watak dalam pelayar ini tidak ikut sekali, jadi salin kod simpanan anda sebelum keluar.', 'Google does not allow sign-in inside this app\'s browser. Open this page in Chrome or Safari first. Characters in this browser do not follow, so copy your save code before you leave.') + '</p>' + btn('pautan', T('Salin pautan game', 'Copy the game link'), 'aw__b--u'); }
      else { h += btn('masuk', kerja ? T('Sebentar', 'One moment') : T('Teruskan dengan Google', 'Continue with Google'), 'aw__b--u'); }
      h += btn('tutup', T('Main tanpa akaun', 'Play without an account')) + '<h3>' + T('Apa yang disimpan', 'What is stored') + '</h3><small>' + T('Watak dan kemajuan game, serta nama dan alamat e-mel Google anda untuk log masuk. Isi e-mel, kenalan, gambar dan Drive tidak diakses.', 'Your characters and game progress, plus your Google name and email address for sign-in. Your emails, contacts, photos and Drive are not accessed.') + '</small>';
    } else {
      h += '<div class="aw__r"><div><b>' + esc(mel(u.email)) + '</b><small>' + esc(st(k.status)) + (k.status === 'ok' && k.masa ? ' · ' + masa(k.masa) : '') + '</small></div></div>';
      k.konflik.forEach(function (c) { h += '<h3>⚠️ ' + T('Dua versi watak ini', 'Two versions of this character') + '</h3><div class="aw__r"><div><b>📱 ' + esc(c.peranti && c.peranti.nama) + '</b><small>' + T('Pada peranti ini', 'On this device') + '<br>' + bila(c.peranti) + '</small></div>' + btn('guna-peranti', T('Guna', 'Use'), '', c.n) + '</div><div class="aw__r"><div><b>☁️ ' + esc(c.awan && c.awan.nama) + '</b><small>' + T('Dalam akaun', 'In your account') + (c.masa ? ' · ' + masa(c.masa) : '') + '<br>' + bila(c.awan) + '</small></div>' + btn('guna-awan', T('Guna', 'Use'), '', c.n) + '</div><small>' + T('Versi yang tidak dipilih masih boleh dipulihkan.', 'The version you do not choose can still be restored.') + '</small>'; });
      h += '<h3>' + T('Watak anda', 'Your characters') + '</h3>'; var ada = k.slot.filter(function (s) { return s.m; }); if (!ada.length) { h += '<small>' + T('Belum ada watak.', 'No characters yet.') + '</small>'; }
      ada.forEach(function (s) { h += '<div class="aw__r"><div><b>' + esc(s.m.nama) + '</b><small>' + bila(s.m) + '</small></div>' + (s.st === 'lepas' || s.st === 'lain' ? btn('paut', T('Simpan ke awan', 'Save to cloud'), '', s.n) : s.st === 'ok' ? btn('versi', T('Versi lama', 'Older versions'), '', s.n) : '<span class="aw__s">' + (s.st === 'konflik' ? '⚠️' : '⏳') + '</span>') + '</div>'; if (versi && versi.n === s.n) { h += versi.l.length ? versi.l.map(function (v) { return '<div class="aw__r"><div>⏪ <b>' + esc(v.m.nama) + '</b><small>' + bila(v.m) + (v.masa ? ' · ' + masa(v.masa) : '') + '</small></div>' + btn('pulih', T('Pulihkan', 'Restore'), '', s.n + ':' + v.v) + '</div>'; }).join('') : '<small>' + T('Belum ada versi lama. Satu versi disimpan setiap hari anda bermain.', 'No older versions yet. One is kept for each day you play.') + '</small>'; } });
      if (sisa.length) {   // v17.10 (baris 377): peranti penuh
        h += '<h3>☁️ ' + T('Watak lain dalam akaun', 'Other characters in your account') + '</h3><small>' + T('Peranti ini sudah ada lima watak. Pilih watak untuk dibuka di sini.', 'This device already holds five characters. Pick one to open here.') + '</small>';
        sisa.forEach(function (x) {
          h += '<div class="aw__r"><div><b>' + esc(x.m && x.m.nama) + '</b><small>' + bila(x.m) + '</small></div>' + btn('tukar', T('Main di sini', 'Play here'), 'aw__b--u', x.dok) + '</div>'; if (tukar !== x.dok) { return; }
          h += '<p class="aw__m">' + T('Letak dalam slot mana?', 'Which slot should it take?') + '</p>' + k.slot.map(function (s) { var selamat = !s.m || s.st === 'ok'; return '<div class="aw__r"><div><b>' + (s.m ? esc(s.m.nama) : T('Slot kosong', 'Empty slot')) + '</b><small>' + (s.m ? bila(s.m) + '<br>' + (selamat ? T('✅ Ada salinan dalam awan', '✅ A copy is in the cloud') : T('⚠️ Hanya pada peranti ini', '⚠️ Only on this device')) : '') + '</small></div>' + btn('ganti', T('Ganti', 'Replace'), selamat ? '' : 'aw__b--p', s.n) + '</div>' +
            (paksa === s.n ? '<p class="aw__m">' + T('Watak ini tiada salinan dalam awan. Ia akan dipadam. Muat turun failnya dahulu jika anda mahu menyimpannya.', 'This character has no cloud copy. It will be deleted. Download its file first if you want to keep it.') + '</p>' + btn('fail', T('Muat turun fail watak', 'Download the character file'), '', s.n) + btn('ganti-ya', T('Ya, ganti watak ini', 'Yes, replace this character'), 'aw__b--p', s.n) : ''); }).join('');
        });
      }
      h += btn('segerak', T('Segerak sekarang', 'Sync now'), 'aw__b--u') + btn('keluar', T('Log keluar', 'Sign out')) + '<small>' + T('Watak kekal pada peranti ini selepas log keluar.', 'Characters stay on this device after you sign out.') + '</small>';
      h += tanyaPadam ? '<p class="aw__m">' + T('Padam akaun dan semua simpanan awan? Tindakan ini kekal. Watak pada peranti ini tidak dipadam.', 'Delete your account and every cloud save? This is permanent. Characters on this device are not deleted.') + '</p>' + btn('padam-ya', T('Ya, padam semuanya', 'Yes, delete everything'), 'aw__b--p') + btn('padam-tidak', T('Batal', 'Cancel')) : btn('padam', T('Padam data awan', 'Delete cloud data'), 'aw__b--p');
    }
    h += '<p><a href="privasi.html" target="_blank" rel="noopener">' + T('Notis privasi', 'Privacy notice') + '</a></p></div>'; var t = ov.firstChild ? ov.firstChild.scrollTop : 0; ov.innerHTML = h; ov.firstChild.scrollTop = t;
  }
  function buka() { pastikan(); mesej = ''; versi = null; tanyaPadam = false; tukar = null; paksa = 0; ov.hidden = false; D.body.classList.add('modal-open'); lukis(); var b = ov.querySelector('button'); if (b) { b.focus(); } sediakan().then(function () { if (!M.keadaan().pengguna || M.keadaan().konflik.length || kerja) { return null; } return M.segerakSemua(true, sisa.length ? 1 : 120000).then(function (r) { if (!kerja) { var m0 = mesej; selepasSemua(r); mesej = mesej || m0; lukis(); } }); }).catch(function () { mesej = T('Tidak dapat menghubungi Google. Semak internet anda.', 'Cannot reach Google. Check your internet.'); lukis(); }); }
  function tutup() { if (ov) { ov.hidden = true; if (!D.querySelector('.modal-overlay.is-open')) { D.body.classList.remove('modal-open'); } } }
  /** Muat penyesuai Firebase sekali sahaja (kira-kira 70 KB). */
  function sediakan() {
    if (muatkan) { return muatkan; } muatkan = (UJI ? Promise.resolve(UJI) : new Promise(function (ok, tidak) { if (W.NusaFirebase) { ok(W.NusaFirebase(W.NUSA_FIREBASE)); return; } var s = D.createElement('script'); s.src = 'js/firebase-nusa.js'; s.onload = function () { try { ok(W.NusaFirebase(W.NUSA_FIREBASE)); } catch (e) { tidak(e); } }; s.onerror = tidak; D.head.appendChild(s); })).then(function (a) { return M.sambung(a); });
    muatkan.catch(function () { muatkan = null; }); return muatkan;
  }
  function selepasSemua(r) { sisa = r.sisa === null ? sisa : r.sisa || []; if (r.ok) { mesej = r.baharu && r.baharu.length ? T(r.baharu.length + ' watak dibawa ke peranti ini.', r.baharu.length + ' character(s) brought to this device.') : ''; } muatSemula(r.baharu && r.baharu.length || r.slot && Object.keys(r.slot).some(function (n) { return r.slot[n] === 'ambil'; })); }
  /** Data slot aktif diganti: halaman permainan mesti dimuat semula supaya tidak menulis data lama. */
  function muatSemula(ya) { if (!ya) { return; } if (DASH) { W.location.reload(); } else { try { W.dispatchEvent(new Event('nusa:awan')); } catch (e) { /* abaikan */ } } }
  function muatTurun(n) { var m = (M.keadaan().slot[n - 1] || {}).m || {}, u = W.URL.createObjectURL(new Blob([M.fail(n)], { type: 'application/json' })), l = D.createElement('a'); l.href = u; l.download = 'nusa-politik-' + String(m.nama || 'watak').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.json'; D.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { W.URL.revokeObjectURL(u); }, 5000); }
  async function klik(ev) {
    if (ev.target === ov) { tutup(); return; } var b = ev.target.closest ? ev.target.closest('[data-aw]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-aw'), id = b.getAttribute('data-id'), r;
    if (a === 'tutup') { tutup(); return; } if (a === 'padam') { tanyaPadam = true; lukis(); return; } if (a === 'padam-tidak') { tanyaPadam = false; lukis(); return; }
    if (a === 'tukar') { tukar = tukar === id ? null : id; paksa = 0; lukis(); return; } if (a === 'fail') { muatTurun(Number(id)); return; }
    if (a === 'pautan') { try { await W.navigator.clipboard.writeText(W.location.origin + W.location.pathname.replace(/[^/]*$/, '')); mesej = T('Pautan disalin. Tampal di Chrome atau Safari.', 'Link copied. Paste it in Chrome or Safari.'); } catch (e) { mesej = W.location.origin + W.location.pathname.replace(/[^/]*$/, ''); } lukis(); return; }
    kerja = true; mesej = ''; lukis();
    try {
      if (a === 'masuk') { if (!M.keadaan().sedia) { await sediakan(); } await M.masuk(); selepasSemua(await M.segerakSemua()); }
      else if (a === 'segerak') { selepasSemua(await M.segerakSemua()); }
      else if (a === 'keluar') { await M.keluar(); sisa = []; mesej = T('Anda sudah log keluar.', 'You are signed out.'); }
      else if (a === 'guna-peranti' || a === 'guna-awan') { r = await M.selesaiKonflik(Number(id), a === 'guna-awan' ? 'awan' : 'peranti'); if (r.ok) { mesej = T('Selesai. Versi satu lagi disimpan.', 'Done. The other version is kept.'); muatSemula(r.muat); } }
      else if (a === 'versi') { versi = versi && versi.n === Number(id) ? null : { n: Number(id), l: await M.versiLama(Number(id)) }; }
      else if (a === 'pulih') { var x = id.split(':'); r = await M.pulihVersi(Number(x[0]), Number(x[1])); versi = null; if (r.ok) { mesej = T('Versi lama dipulihkan.', 'Older version restored.'); muatSemula(true); } }
      else if (a === 'ganti' || a === 'ganti-ya') {
        r = await M.gantiSlot(Number(id), tukar, a === 'ganti-ya'); if (r.ok) { tukar = null; paksa = 0; selepasSemua(await M.segerakSemua()); mesej = T('Watak sudah dibuka pada peranti ini. Pilih slotnya di Menu.', 'The character is now on this device. Pick its slot in the Menu.'); if (r.aktif || !DASH) { muatSemula(true); } }
        else if (r.ralat === 'belum') { paksa = Number(id); } else { mesej = r.ralat === 'konflik' ? T('Pilih satu versi watak itu dahulu.', 'Choose one version of that character first.') : T('Tidak berjaya. Cuba lagi.', 'That did not work. Try again.'); }
      }
      else if (a === 'paut') { r = await M.pautSemula(Number(id)); }
      else if (a === 'padam-ya') { tanyaPadam = false; await M.padamSemua(); mesej = T('Data awan anda sudah dipadam.', 'Your cloud data has been deleted.'); }
    } catch (e) { var c = String(e && e.code || ''); mesej = /popup-closed|cancelled/.test(c) ? T('Log masuk dibatalkan.', 'Sign-in was cancelled.') : /popup-blocked/.test(c) ? T('Pelayar menyekat tetingkap Google. Benarkan popup, kemudian cuba lagi.', 'The browser blocked the Google window. Allow pop-ups, then try again.') : /unauthorized-domain/.test(c) ? T('Laman ini belum dibenarkan dalam Firebase.', 'This site is not yet authorised in Firebase.') : T('Tidak berjaya. Semak internet dan cuba lagi.', 'That did not work. Check your internet and try again.'); }
    kerja = false; lukis();
  }
  function kemasButang() { var k = M.keadaan(); D.querySelectorAll('[data-awan-buka]').forEach(function (b) { b.hidden = false; var s = b.querySelector('[data-awan-teks]'), t = b.querySelector('[data-awan-tajuk]'); if (t) { t.setAttribute('data-i18n-skip', ''); t.textContent = T('Simpanan Google', 'Google saves'); } if (s) { s.setAttribute('data-i18n-skip', ''); s.textContent = k.pengguna ? st(k.status) : T('Log masuk supaya watak tidak hilang', 'Sign in so your characters are not lost'); } }); }
  M.dengar(function () { kemasButang(); lukis(); });
  D.addEventListener('click', function (e) { var b = e.target.closest ? e.target.closest('[data-awan-buka]') : null; if (b) { e.preventDefault(); var x = D.getElementById('menu-tutup'); if (x && b.closest('.modal-overlay')) { x.click(); } buka(); } });
  var sorok = 0;
  D.addEventListener('visibilitychange', function () {
    if (D.visibilityState === 'hidden') { sorok = Date.now(); M.segera(); return; } var lama = sorok ? Date.now() - sorok : 0; sorok = 0; if (!DASH || !M.kembali) { return; }
    M.kembali(lama).then(function (r) { if (r && r.hasil === 'ambil') { W.location.reload(); } else if (r && r.hasil === 'konflik') { buka(); } });   // v17.39 (baris 471)
  }); W.addEventListener('online', function () { M.sentuh(); });
  if (W.MyPolitikSave && W.MyPolitikSave.subscribe) { W.MyPolitikSave.subscribe(function () { M.sentuh(); }); }
  function mula() {
    kemasButang(); D.addEventListener('nusa:bahasa', function () { kemasButang(); lukis(); }); if (!M.pernahMasuk()) { return; }
    sediakan().then(function (u) { if (!u) { return null; } return DASH ? M.segerakMula().then(function (r) { if (r.hasil === 'ambil') { W.location.reload(); } else if (r.hasil === 'konflik') { buka(); } }) : M.segerakSemua(true).then(function (r) { sisa = r.sisa || []; if (r.baharu && r.baharu.length || r.slot && Object.keys(r.slot).some(function (n) { return r.slot[n] === 'ambil'; })) { muatSemula(true); } if (r.slot && Object.keys(r.slot).some(function (n) { return r.slot[n] === 'konflik'; })) { buka(); } }); }).catch(function () { /* luar talian: main seperti biasa */ });
  }
  W.NusaAwanUI = { buka: buka, tutup: tutup, dalamApp: dalamApp };
  if (D.readyState === 'loading') { D.addEventListener('DOMContentLoaded', mula); } else { mula(); }
})(window);
