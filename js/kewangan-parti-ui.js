/* ==========================================================================
   Nusa Politik — js/kewangan-parti-ui.js   (v16.37)
   Kad Kewangan Parti (Tindakan › Parti): Penyata, Sumber, Barangan, Belanja, Bendahari. Audit Disember dalam "Perlu perhatian". Logik: js/kewangan-parti.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var K = W.MyPolitikKewanganParti, D = W.document, tab = 'penyata'; if (!K) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function tanda(n) { return (n < 0 ? '−' : '+') + K.rm(Math.abs(n)); }
  function kv(a, b, w) { return '<div class="kv"><span>' + a + '</span><b' + (w ? ' class="' + w + '"' : '') + '>' + b + '</b></div>'; }
  function wang(a, n) { return kv(a, n ? tanda(n) : 'RM 0', n < 0 ? 'neg' : n > 0 ? 'pos' : ''); }
  function op(a, ikon, nama, ket, kesan, mati, on) { return '<button type="button" class="kn-o' + (on ? ' on' : '') + '" data-kwp="' + a + '"' + (mati ? ' disabled' : '') + (on !== undefined ? ' aria-pressed="' + !!on + '"' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + esc(nama) + '</b>' + ket.filter(Boolean).map(function (x) { return '<small>' + (Array.isArray(x) ? '<span>' + esc(x[0]) + '</span> ' + esc(x[1]) : esc(x)) + '</small>'; }).join('') + '</span>' + (kesan ? '<em' + (/-\d|^Risiko$/.test(kesan) ? ' style="color:#c4161c"' : '') + '>' + (Array.isArray(kesan) ? '<span>' + esc(kesan[0]) + '</span> ' + esc(kesan[1]) : esc(kesan)) + '</em>' : '') + '</button>'; }
  function bar(l, n, t) { return '<div><div class="kn-m"><span>' + l + '</span><span>' + (t || n) + '</span></div><div class="kn-b"><i style="width:' + Math.min(100, Math.max(0, n)) + '%"></i></div></div>'; }
  function penyata(k) {
    return '<div class="kn-m"><span>🏦 Dana parti</span><span>' + K.rm(k.dana) + '</span></div><div>' + wang('Yuran ahli', k.yuran) + (k.caruman ? wang('Caruman gaji anda', k.caruman) : '') + (k.carumanLain.n ? wang('<span>Caruman wakil rakyat lain</span> <small>(<span data-i18n-skip>' + k.carumanLain.mp + ' MP' + (k.carumanLain.adun ? ', ' + k.carumanLain.adun + ' ADUN' : '') + '</span>)</small>', k.carumanLain.n) : '') + wang('Derma', k.derma) + wang('Barangan', k.barang) + wang('Operasi parti', k.operasi) + wang('Program', k.program) + wang('<b>Bersih bulan ini</b>', k.bersih) + '</div>' +
      bar('Kekuatan parti', k.kekuatan, k.kekuatan + ' / 100') + '<p class="note">' + (k.arah < 0 ? 'Dana hampir habis. Operasi akan dipotong dan Kekuatan parti turun.' : 'Kekuatan parti menaikkan Populariti parti. Jika dana habis, operasi dipotong dan Kekuatan parti turun.') + '</p>' + (k.lepas ? '<details class="pg-det"><summary><span>Bersih bulan lepas</span> <b data-i18n-skip>' + tanda(k.lepas.bersih) + '</b></summary>' + wang('Yuran ahli', k.lepas.yuran) + (k.lepas.caruman ? wang('Caruman gaji anda', k.lepas.caruman) : '') + (k.lepas.carumanLain ? wang('Caruman wakil rakyat lain', k.lepas.carumanLain) : '') + wang('Derma', k.lepas.derma) + wang('Barangan', k.lepas.barang) + wang('Operasi parti', k.lepas.operasi) + wang('Program', k.lepas.program) + '</details>' : '');
  }
  function sumber(k) {
    return '<h4>💳 Yuran keahlian</h4><div>' + k.pilihYuran.map(function (y) { return op('yuran:' + y.id, y.ikon, y.nama, [y.ket, 'Kutipan sebulan: ' + K.rm(y.kutip)], 'RM ' + y.harga, k.yuranKunci && y.id !== k.yuranId, y.id === k.yuranId); }).join('') + '</div><p class="note">Boleh ditukar sekali setahun.</p>' +
      '<h4>🤲 Derma</h4><div>' + k.pilihDerma.map(function (d) { return op('derma:' + d.id, d.ikon, d.nama, [d.ap + ' AP', d.id === 'syarikat' ? 'Integriti +1' : d.id === 'gelap' ? 'Risiko SPRM +15' : 'Telus', d.sebab], K.rm(d.jumlah), !!d.sebab); }).join('') + '</div>';
  }
  function barangan(k) {
    return bar('Permintaan', k.permintaan, k.permintaan + '%') + '<p class="note">Permintaan naik ketika musim pilihan raya dan perhimpunan agung. Stok yang tidak laku menjadi kerugian.</p>' + (k.stok ? '<p class="note">📦 Stok sedang dijual. Hasil masuk bulan depan.</p>' : '') + '<div>' +
      k.pilihBarang.map(function (b) { return op('barang:' + b.id, b.ikon, b.nama, [['Kos', K.rm(b.kos)], b.kekuatan ? 'Kekuatan +' + b.kekuatan : '', b.sebab], ['Untung', K.rm(b.untung)], !!b.sebab); }).join('') + '</div><p class="note">Untung dijangka pada permintaan 74%.</p>';
  }
  function belanja(k) {
    var g = k.bajet ? Math.round(k.belanja / k.bajet * 100) : 0;
    return '<h4>📣 Program parti</h4><p class="note">1 AP. Satu program sebulan.</p><div>' + k.pilihProgram.map(function (q) { return op('program:' + q.id, q.ikon, q.nama, [K.rm(q.kos), q.tahunan ? 'Setahun sekali' : q.had ? 'Tiga kali setahun' : '', q.sebab], q.kesan, !!q.sebab); }).join('') + op('calon', '🗳️', 'Dana calon pilihan raya', [K.rm(k.calon.kos), k.calon.sebab], 'Populariti PRU +3', !!k.calon.sebab) + '</div>' +
      '<h4>🗓️ Bajet tahunan</h4><div>' + kv('Dirancang', K.rm(k.bajet)) + kv('Sudah dibelanja', K.rm(k.belanja)) + '</div>' + bar('Digunakan', g, g + '%') + '<p class="note">Bajet mengikut 60% dana parti pada awal tahun.</p><p class="note">Disember: dalam bajet Perwakilan +1, melebihi bajet Perwakilan −3.</p>';
  }
  function hono(p) {
    var H = W.MyPolitikHonorarium, h = H && H.keadaan(p); if (!h) { return ''; }
    return '<p class="note">' + 'Parti membayar pemegang jawatan Pusat setiap bulan. Ditukar sekali setahun.' + '</p><div>' + h.pilih.map(function (c) { return op('hono:' + c.id, c.ikon, c.nama, [c.pres ? ['Presiden', K.rm(c.pres)] : 'Tiada bayaran', c.mt ? ['Ahli Pusat', K.rm(c.mt)] : '', c.akar ? 'Akar Umbi −2' : '', c.sebab], c.kos ? K.rm(c.kos) : '', !!c.sebab, c.on); }).join('') + '</div>' + kv('Kos sebulan', K.rm(h.kos)) + kv('Anda terima', K.rm(h.terima)) + (h.tangguh ? '<p class="note neg">Dana rendah. Honorarium ditangguh.</p>' : '<p class="note">Kadar lebih tinggi menaikkan Sokongan AJK. Dana bawah 3 bulan kos: bayaran ditangguh.</p>') +
      '<h4>🗳️ Usul bajet tahunan</h4><p class="note">Supaya parti boleh berbelanja lebih tanpa penalti Disember. 1 AP, sekali setahun.</p><div>' + h.had.map(function (c) { return op('had:' + c.pct, c.peluang >= 65 ? '🟢' : c.peluang >= 50 ? '🟡' : '🔴', 'Naikkan ' + c.pct + '%', [['Sokongan dijangka', c.peluang + '%'], c.sebab], K.rm(c.n), !!c.sebab); }).join('') + '</div>' + (h.hadKini ? kv('Bajet diluluskan', K.rm(h.hadKini)) : '');
  }
  function bend(k) { return '<div class="kn-h"><i aria-hidden="true">🧮</i><div><b data-i18n-skip data-jenama-skip>' + esc(k.bend.nama) + '</b><small>Bendahari parti</small></div></div>' + bar('Kecekapan', k.bend.cekap) + bar('Integriti', k.bend.integriti) + '<p class="note">Bendahari cekap menambah kutipan. Integriti rendah menambah risiko ketirisan.</p>' + (k.urus ? '<h4>🧮 Pilih Bendahari baharu</h4>' + (k.semakBend ? '<p class="note">' + esc(k.semakBend) + '</p>' : '') + '<div>' + k.calonBend.map(function (c) { return '<button type="button" class="kn-o" data-kwp="bend:' + c.id + '"' + (k.semakBend ? ' disabled' : '') + '><i aria-hidden="true">' + c.ikon + '</i><span><b data-i18n-skip data-jenama-skip>' + esc(c.nama) + '</b><small><span>Kecekapan</span> <span data-i18n-skip>' + c.cekap + '</span> · <span>Integriti</span> <span data-i18n-skip>' + c.integriti + '</span>' + (c.akar ? ' · <span>Akar Umbi +' + c.akar + '</span>' : '') + '</small></span></button>'; }).join('') + '</div><p class="note">2 AP, Kesetiaan AJK −2. Sekali setiap 12 bulan.</p>' : ''); }
  function kad(p) {
    try {
      var k = K.keadaan(p); if (!k) { return ''; } var T = k.urus ? { penyata: '📒 Penyata', sumber: '💳 Sumber', barang: '👕 Barangan', belanja: '📣 Belanja', hono: '💵 Honorarium', aset: '🏢 Aset', bend: '🧮 Bendahari' } : { penyata: '📒 Penyata', aset: '🏢 Aset', bend: '🧮 Bendahari' }, t = T[tab] ? tab : 'penyata';
      return '<section class="card kp-kad" data-ss-k="' + esc(K.rm(k.dana)) + '"><h2 class="card__title" style="margin:0 0 4px">🏦 Kewangan Parti</h2><p class="note" style="margin:0 0 8px">' + (k.urus ? 'Dana parti berasingan daripada wang anda.' : 'Presiden parti mengurus dana ini. Anda boleh melihat sahaja.') + '</p><div class="tn-seg" role="tablist" style="flex-wrap:wrap">' + Object.keys(T).map(function (i) { return '<button type="button" role="tab" class="tn-seg__b' + (i === t ? ' is-on' : '') + '" aria-selected="' + (i === t) + '" data-kwp="tab:' + i + '">' + T[i] + '</button>'; }).join('') + '</div><div class="kn" style="margin-top:10px">' +
        (t === 'sumber' ? sumber(k) : t === 'barang' ? barangan(k) : t === 'belanja' ? belanja(k) : t === 'hono' ? hono(p) : t === 'aset' && W.NusaBelanjaUI ? W.NusaBelanjaUI.aset(p) : t === 'bend' ? bend(k) : penyata(k)) + '</div></section>';
    } catch (e) { return ''; }
  }
  function segera(p) {
    try {
      var k = K.keadaan(p), A = K.CONFIG.AUDIT; if (!k || !k.audit) { return ''; }
      return '<section class="card isu-kad kp-audit" data-ss-t="Audit tahunan parti" data-ss-k="Ada wang tanpa resit"><p class="isu-label">🧾 Audit tahunan parti</p><div class="kn"><h2 class="card__title" style="margin:0">Ada wang tanpa resit</h2><p><b>' + K.rm(k.audit.jumlah) + '</b> <span>tidak dapat dijelaskan. Perwakilan mahu jawapan.</span></p><div>' +
        op('audit:dedah', '📖', 'Dedahkan semuanya', ['Pulangkan wang', 'Integriti +' + A.dedah.integriti], 'Perwakilan ' + A.dedah.perwakilan) + op('audit:sembunyi', '🤫', 'Sembunyikan', ['40% terbongkar: siasatan SPRM'], 'Risiko') + op('audit:salah', '👤', 'Salahkan Bendahari', ['Kesetiaan AJK ' + A.salah.ajk, '25% beliau membuka cerita'], 'Risiko') + '</div><p class="note">Jawab bulan ini. Jika tidak, penyata dianggap disembunyikan.</p></div></section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-kwp]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-kwp').split(':'), r = null;
    if (x[0] === 'tab') { tab = x[1]; } else if (x[0] === 'yuran') { if (b.getAttribute('aria-pressed') === 'true') { return; } r = K.tukarYuran(x[1]); } else if (x[0] === 'derma') { if (W.NusaPapan && !(await W.NusaPapan.sahkan({ sprm: K.CONFIG.DERMA[x[1]] && K.CONFIG.DERMA[x[1]].sprm, tajuk: 'Derma tanpa resit' }))) { return; } r = K.derma(x[1]); } else if (x[0] === 'barang') { r = K.tempah(x[1]); } else if (x[0] === 'program') { r = K.program(x[1]); } else if (x[0] === 'calon') { r = K.calon(); } else if (x[0] === 'bend') { r = K.pilihBend(x[1]); } else if (x[0] === 'hono') { if (b.getAttribute('aria-pressed') === 'true') { return; } r = W.MyPolitikHonorarium.pilih(x[1]); } else if (x[0] === 'had') { r = W.MyPolitikHonorarium.usul(x[1]); } else if (x[0] === 'audit') { r = K.audit(x[1]); }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaKewanganPartiUI = { kad: kad, segera: segera };
})(window);
