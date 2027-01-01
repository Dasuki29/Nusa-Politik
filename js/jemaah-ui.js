/* ==========================================================================
   Nusa Politik — js/jemaah-ui.js   (v12.1; v13.46: pilih TPM, 29 portfolio, calon daripada struktur parti)
   Kad "Bentuk Jemaah Menteri" (Perdana Menteri) dan "Jemaah Menteri" (semua pemain dalam kerajaan) di tab Tindakan,
   di bawah kad Kabinet. Logik dalam js/jemaah.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var J = W.MyPolitikJemaah, S = W.MyPolitikSave;
  if (!J || !S) { return; }
  var pilih = null, kunciPilih = null;                    // pilihan sementara (sebelum diumumkan), kekal walaupun panel dilukis semula

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tag(jenis, pencabar) {
    return '<span class="jm-tag jm-tag--' + jenis + '">' + esc(J.JENIS_LABEL[jenis] || jenis) + '</span>' + (pencabar ? '<span class="jm-tag jm-tag--pencabar">Pencabar</span>' : '');
  }
  function meter(label, nilai, peratus, nota) {
    var w = Math.max(0, Math.min(100, peratus)), warna = w >= 60 ? 'var(--success)' : w >= 40 ? 'var(--warning)' : 'var(--danger)';
    return '<div class="jm-meter"><div class="jm-meter__t"><span>' + esc(label) + '</span><b>' + esc(nilai) + '</b></div><div class="jm-meter__b"><i style="width:' + w + '%;background:' + warna + '"></i></div><small>' + esc(nota) + '</small></div>';
  }
  function htmlMeter(p) {
    var n = J.nilai(p, pilih), C = J.CONFIG;
    var h = meter('Kecekapan', n.kecekapan + '/100', n.kecekapan, 'Penarafan Tadbir Urus awal ' + n.tadbir) +
      meter('Kesetiaan kepada anda', n.kesetiaan + '/100', n.kesetiaan, 'Tekanan Politik setiap bulan ' + (n.tekananBulanan > 0 ? '+' : '') + n.tekananBulanan) +
      meter('Kuota rakan gabungan', n.rakan + '/' + n.kuotaRakan, n.rakan / n.kuotaRakan * 100, n.rakan >= n.kuotaRakan ? 'Kuota dipenuhi' : 'Kurang ' + (n.kuotaRakan - n.rakan) + ': Hubungan Gabungan -' + (n.kuotaRakan - n.rakan) * C.PENALTI_RAKAN) +
      meter('Wakil Sabah dan Sarawak', n.borneo + '/' + C.KUOTA_BORNEO, n.borneo / C.KUOTA_BORNEO * 100, n.borneo >= C.KUOTA_BORNEO ? 'Wakil Borneo mencukupi' : 'Hubungan Gabungan -' + C.PENALTI_BORNEO);
    if (n.janjiTPM) { h += '<p class="note">' + (n.mungkir ? '⚠️ ' : '🤝 ') + '<span>' + esc('Perjanjian gabungan: jawatan Timbalan PM dijanjikan kepada ' + n.janjiTPM + '.') + '</span>' + (n.mungkir ? ' <span>' + esc('Mungkir janji: Hubungan Gabungan -' + C.MUNGKIR_TPM + '.') + '</span>' : '') + '</p>'; }   // v16.26
    return h;
  }
  /** v13.46: semakan struktur parti (di bawah senarai portfolio). */
  function htmlSemak(p) {
    var n = J.nilai(p, pilih), C = J.CONFIG, h = '<h3 style="margin:4px 0">③ Semakan</h3>', baris = [];
    baris.push(['Timbalan Presiden diberi jawatan', !n.tpm ? '–' : n.tpTPM ? 'TPM ✔' : 'Dilangkau ✖', n.tpTPM]);
    baris.push(['Naib Presiden dalam Kabinet', n.npDalam + ' / ' + n.npJumlah + (n.npDalam >= n.npJumlah ? ' ✔' : ''), n.npDalam >= n.npJumlah]);
    baris.push(['Portfolio lain dipilih', n.bilLain + ' / ' + (J.senaraiPortfolio().length - C.UTAMA.length) + ' (selebihnya automatik)', true]);
    h += '<ul class="jm-semak">' + baris.map(function (b) { return '<li><span>' + esc(b[0]) + '</span><b class="' + (b[2] ? 'jm-ok' : 'jm-amaran') + '">' + esc(b[1]) + '</b></li>'; }).join('') + '</ul>';
    if (n.tertinggal.length) { h += '<p class="note jm-amaran">Pemimpin parti tiada jawatan: ' + esc(n.tertinggal.join(', ')) + ' (Kesetiaan -' + C.PEMIMPIN_TERTINGGAL + ' setiap seorang).</p>'; }
    if (n.pencabarTiada.length) { h += '<p class="note">Pencabar belum dilantik: ' + esc(n.pencabarTiada.join(', ')) + '. Melantik pencabar melemahkan mereka (-15%).</p>'; }
    if (n.duplikat.length) { h += '<p class="note jm-amaran">⚠️ Seorang hanya boleh memegang satu jawatan: ' + esc(n.duplikat.join(', ')) + '.</p>'; }
    return h;
  }
  function lbl() { return (W.MyPolitikI18n && W.MyPolitikI18n.getLanguage() === 'EN' ? ['Skill ', 'Loyalty '] : ['Cekap ', 'Setia ']); }
  function labelCalon(c) { var z = lbl(); return (c.jenis === 'anda' ? c.jawatan + ': ' : /^ketua_/.test(c.kat) ? 'Ketua: ' : '') + c.nama + ' · ' + z[0] + c.kecekapan + ' · ' + z[1] + c.kesetiaan + (c.pencabar ? ' · Pencabar' : ''); }
  /** v17.34 (baris 451): jawatan yang sudah diberi kepada calon ini ('' = belum). Nama yang sudah dipilih dikunci dalam senarai lain. */
  function sudahPilih(id, nm) { if (!pilih || !id || id === 'saya') { return ''; } if (pilih.tpm === id || pilih.tpm2 === id) { return 'TPM'; } var m = pilih.m || {}, k; for (k in m) { if (m[k] === id && k !== nm) { return k.replace(/^Menteri /, ''); } } return ''; }
  function tandaPilih() { Array.prototype.forEach.call(W.document.querySelectorAll('.jm-kad select[data-jm-port] option'), function (o) { if (!o.value || o.value === 'saya') { return; } var sl = o.closest('select'), z = sudahPilih(o.value, sl.getAttribute('data-jm-port')), a = o.getAttribute('data-asal') || o.textContent; o.setAttribute('data-asal', a); o.disabled = !!z && sl.value !== o.value; o.textContent = z ? '✓ ' + a + ' (' + z + ')' : a; }); }
  function pn(k) { return k === 'GERAKAN' ? 'Gerakan' : k === 'RAKAN' ? 'Rakan' : k; }
  function sk(x) { return '<span data-i18n-skip data-jenama-skip>' + esc(x) + '</span>'; }
  function pilihan(k, nilaiKini, auto, nm) {
    var agama = J.portfolioAgama(nm);   // v16.25
    var kt = function (j) { return (k.tpm || []).filter(function (c) { return c.jenis === j; }); }, kump = [[J.JENIS_LABEL.anda, k.parti]];   // v17.00 (baris 369): ketua parti rakan yang tidak menjadi TPM boleh dilantik menteri
    ['rakan', 'borneo'].forEach(function (j) { var l = kt(j).concat(k[j]), ps = l.map(function (c) { return c.parti; }).filter(function (z, i, a) { return z && a.indexOf(z) === i; }); if (!ps.length) { kump.push([J.JENIS_LABEL[j], l]); } ps.forEach(function (z) { kump.push([pn(z), l.filter(function (c) { return c.parti === z; })]); }); });   // v17.04: ikut parti
    kump.push(['🎓 Teknokrat', k.teknokrat || []]);
    return '<option value="">' + (auto ? 'Automatik' : '— Pilih —') + '</option>' + (nm === 'Menteri Kewangan' ? '<option value="saya"' + (nilaiKini === 'saya' ? ' selected' : '') + '>👑 Saya sendiri (merangkap PM)</option>' : '') + kump.map(function (g) {
      return '<optgroup label="' + esc(g[0]) + '">' + g[1].filter(function (c) { return !agama || J.orangIslam(c.nama); }).map(function (c) { var z = sudahPilih(c.id, nm); return '<option value="' + esc(c.id) + '" data-asal="' + esc(labelCalon(c)) + '"' + (nilaiKini === c.id ? ' selected' : z ? ' disabled' : '') + '>' + esc((z ? '✓ ' : '') + labelCalon(c) + (z ? ' (' + z + ')' : '')) + '</option>'; }).join('') + '</optgroup>';
    }).join('');
  }
  /* v17.04: permintaan rakan, TPM kedua dan portfolio TPM, Menteri Kanan, runding */
  var MAHU = { tpm: 'Timbalan PM', kanan: 'Menteri Kanan', menteri: 'Satu jawatan menteri' };
  function mahuTeks(m) { return MAHU[m] || String(m).replace(/^Menteri /, ''); }
  function htmlRakan(p) {
    var n = J.nilai(p, pilih); if (!n.pihak || !n.pihak.length) { return ''; }
    return '<h3 style="margin:4px 0">🤝 <span>Permintaan rakan</span></h3>' + n.pihak.map(function (x) {
      var pr = Math.max(0, Math.min(100, x.puas)), w = pr >= 60 ? 'var(--success)' : pr >= 40 ? 'var(--warning)' : 'var(--danger)';
      return '<div class="jm-rk"><div class="jm-meter__t"><span>' + sk(pn(x.kod)) + ' · <span>' + x.n + ' kerusi</span></span><b data-i18n-skip>' + x.puas + '</b></div><div class="jm-meter__b"><i style="width:' + pr + '%;background:' + w + '"></i></div><small><span>Mahu:</span> ' + x.mahu.map(function (m) { return '<span' + (x.dapat.indexOf(m) >= 0 ? ' class="jm-ok"' : '') + '>' + (x.dapat.indexOf(m) >= 0 ? '✅ ' : '') + '<span>' + esc(mahuTeks(m)) + '</span></span>'; }).join(x.mahu.length > 1 && x.jenis === 'borneo' ? ' <span>atau</span> ' : ' · ') + ' · <span>Jawatan</span> <span data-i18n-skip>' + x.jawatan + ' / ' + x.patut + '</span></small></div>';
    }).join('') + '<p class="note">Kepuasan ini menjadi kepuasan blok di Pejabat PM. Bawah 25: mereka menarik sokongan.</p>';
  }
  function htmlRunding(p) {
    var n = J.nilai(p, pilih), C = J.CONFIG, l = (n.pihak || []).filter(function (x) { return x.puas < 60 || x.timbalan; }).slice(0, 4), bil = (n.pihak || []).filter(function (x) { return x.timbalan; }).length, h = ''; if (!l.length && !n.tertinggal.length) { return ''; }
    h = '<h3 style="margin:8px 0 4px">💬 <span>Runding sebelum umum</span></h3>'; l.forEach(function (x) { h += '<button type="button" class="jm-rb' + (x.timbalan ? ' is-on' : '') + '" data-jm-tim="' + x.kod + '" aria-pressed="' + !!x.timbalan + '"' + (!x.timbalan && bil >= C.TIMBALAN.maks ? ' disabled' : '') + '><b>' + sk(pn(x.kod)) + ': <span>satu lagi timbalan menteri</span></b><small>Kepuasan mereka +6 · Kesetiaan parti −1</small></button>'; });
    if (n.tertinggal.length) { h += '<button type="button" class="jm-rb' + (pilih.pujuk ? ' is-on' : '') + '" data-jm-pujuk aria-pressed="' + !!pilih.pujuk + '"' + (!pilih.pujuk && (Number(p.ap) || 0) < C.PUJUK.ap ? ' disabled' : '') + '><b>Pujuk pemimpin parti yang tiada jawatan</b><small><span data-i18n-skip>1 AP</span> · <span>Kekecewaan mereka separuh</span></small></button>'; } return h;
  }
  function pilihPort(nilaiKini, lain, attr) { return '<select ' + attr + '><option value="">Tanpa portfolio</option>' + J.senaraiPortfolio().filter(function (nm) { return nm !== lain; }).map(function (nm) { return '<option value="' + esc(nm) + '"' + (nilaiKini === nm ? ' selected' : '') + '>' + esc(nm) + '</option>'; }).join('') + '</select>'; }
  function htmlTPM2(k, p) {
    return '<label class="jm-port"><span>Portfolio TPM</span>' + pilihPort(pilih.tpmP, pilih.tpm2P, 'data-jm-tpmp') + '</label><label class="jm-port"><span>TPM kedua</span><select data-jm-tpm2><option value="">Tiada</option>' + J.calonTPM(p, k).filter(function (c) { return c.id !== pilih.tpm; }).map(function (c) { return '<option value="' + esc(c.id) + '"' + (pilih.tpm2 === c.id ? ' selected' : '') + '>' + esc((c.parti ? pn(c.parti) + ': ' : c.jawatan + ': ') + c.nama) + '</option>'; }).join('') + '</select></label>' +
      (pilih.tpm2 ? '<label class="jm-port"><span>Portfolio TPM kedua</span>' + pilihPort(pilih.tpm2P, pilih.tpmP, 'data-jm-tpm2p') + '</label>' : '') + '<p class="note">TPM kedua memuaskan satu lagi rakan, tetapi Kesetiaan −3.</p>';
  }
  function baris(k, nm, auto) {
    var tp = pilih.tpmP === nm || pilih.tpm2P === nm, v = pilih.m[nm], on = (pilih.kanan || []).indexOf(nm) >= 0;
    return '<div class="jm-port"><span>' + esc(nm) + (v && v !== 'saya' && !tp ? '<button type="button" class="jm-kn' + (on ? ' is-on' : '') + '" data-jm-kanan="' + esc(nm) + '" aria-pressed="' + on + '"' + (!on && (pilih.kanan || []).length >= J.CONFIG.KANAN.maks ? ' disabled' : '') + '>⭐ <span>Menteri Kanan</span></button>' : '') + '</span>' + (tp ? '<b>Dipegang TPM</b>' : '<select data-jm-port="' + esc(nm) + '" aria-label="' + esc(nm) + '">' + pilihan(k, v, auto, nm) + '</select>') + '</div>';
  }
  function notaTPM(c, n) {
    var C = J.CONFIG;
    if (c.kat === 'tp') { return 'Tradisi: Timbalan Presiden menjadi TPM. Kesetiaan +' + C.TPM_TRADISI + '.'; }
    if (c.kat === 'ketua_rakan') { return 'Hubungan Gabungan +' + C.TPM_HUB_RAKAN + '. Timbalan Presiden dilangkau: Kesetiaan -' + C.TPM_LANGKAU + ', kuasa pencabar +10%.'; }
    if (c.kat === 'ketua_borneo') { return 'Dikira wakil Borneo; Hubungan Gabungan +' + C.TPM_HUB_BORNEO + '. Timbalan Presiden dilangkau: Kesetiaan -' + C.TPM_LANGKAU + ', kuasa pencabar +10%.'; }
    return 'Timbalan Presiden dilangkau: Kesetiaan -' + C.TPM_LANGKAU + ', kuasa pencabar +10%.';
  }
  function kadBentuk(p) {
    var k = J.kolam(p), C = J.CONFIG, kunci = (p.jemaah && p.jemaah.kunci) + '|' + p.id + '|' + ((p.jemaah && p.jemaah.tahunRombak) || 0);
    if (!pilih || kunciPilih !== kunci || Array.isArray(pilih)) { pilih = { tpm: null, m: {}, kanan: [], timbalan: {} }; kunciPilih = kunci; }
    var lain = J.senaraiPortfolio().filter(function (nm) { return C.UTAMA.indexOf(nm) < 0; });
    var bukaL = !!(W.document.querySelector('.jm-lain') || {}).open;
    var h = '<section class="card jm-kad" aria-labelledby="jm-tajuk"><h2 class="card__title" id="jm-tajuk" style="margin:0 0 4px">🏛️ ' + (p.jemaah && p.jemaah.rombak ? 'Rombakan Kabinet' : 'Bentuk Jemaah Menteri') + '</h2>' +
      '<p class="note">Pilih Timbalan Perdana Menteri dan menteri bagi ' + C.UTAMA.length + ' portfolio utama. ' + lain.length + ' portfolio lain pilihan (dibiar = automatik). Calon parti anda ialah pemimpin dalam struktur parti; seorang satu jawatan. Nama ialah watak rekaan.</p><div class="jm-grid"><div><div data-jm-rakan>' + htmlRakan(p) + '</div>';
    h += '<fieldset class="jm-slot"><legend>① Timbalan Perdana Menteri</legend>' + J.calonTPM(p, k).map(function (c) {
      return '<label class="jm-calon"><input type="radio" name="jm-tpm" value="' + esc(c.id) + '" data-jm-tpm' + (pilih.tpm === c.id ? ' checked' : '') + '>' +
        '<span><b>' + esc(c.nama) + '</b> ' + tag(c.jenis) + '<small>' + esc(c.jawatan) + ' · Kecekapan ' + c.kecekapan + ' · Kesetiaan ' + c.kesetiaan + '</small><small>' + esc(notaTPM(c)) + '</small></span></label>';
    }).join('') + htmlTPM2(k, p) + '</fieldset>';
    h += '<fieldset class="jm-slot"><legend>② Portfolio utama (' + C.UTAMA.length + ' · wajib)</legend>' + C.UTAMA.map(function (nm) {
      return baris(k, nm, false);
    }).join('') + '</fieldset>';
    h += '<details class="jm-slot jm-lain"' + (bukaL ? ' open' : '') + '><summary>Portfolio lain (' + lain.length + ' · pilihan)</summary>' + lain.map(function (nm) {
      return baris(k, nm, true);
    }).join('') + '</details>';
    h += '<p class="note">⭐ <span>Menteri Kanan: maksimum 4. Memuaskan rakan tanpa menambah TPM.</span></p><div data-jm-semak>' + htmlSemak(p) + '</div><div data-jm-runding>' + htmlRunding(p) + '</div></div><div class="jm-imbangan" data-jm-meter>' + htmlMeter(p) + '</div></div>' +
      '<button type="button" class="btn btn--primary btn--block" data-jm="umum">📜 Umumkan Jemaah Menteri</button></section>';
    return h;
  }
  function kadSenarai(p) {
    var l = J.senarai(p); if (!l) { return ''; }
    var h = '<section class="card jm-kad"><h2 class="card__title" style="margin:0 0 4px">🏛️ Jemaah Menteri</h2><p class="note">Anggota kabinet persekutuan penggal ini. Jawatan anda diserlahkan. Nama ialah watak rekaan.</p>' + (W.MyPolitikPemerintah && W.MyPolitikPemerintah.sementara(p) ? '<p class="note"><b>⏳ <span>Kerajaan sementara</span></b> · <span>Kabinet lama menjalankan tugas harian sehingga kerajaan baharu dibentuk.</span></p>' : '');   // v16.54 (baris 181)
    if (J.adalahPM(p)) {
      var b = J.bolehRombak(p);
      h += '<button type="button" class="btn btn--sm" data-jm="rombak"' + (b.boleh ? '' : ' disabled') + '>🔄 Rombak kabinet (' + J.CONFIG.ROMBAK_AP + ' AP)</button>' + (b.boleh ? '' : ' <small class="note">' + esc(b.sebab) + '</small>');
    }
    h += (W.NusaWakilUI ? W.NusaWakilUI.kabinet(p) : '') + '</section>';   // v16.09: senarai, peta kerusi, 222 kerusi (js/wakil-ui.js)
    return h;
  }
  function kad(p) {
    try {
      if (!p) { return ''; }
      if (J.perluBentuk(p)) { return kadBentuk(p); }
      return kadSenarai(p);
    } catch (e) { return ''; }
  }

  function UI() { return W.NusaUI || {}; }
  W.document.addEventListener('change', function (ev) {
    var t = ev.target; if (!t || !t.hasAttribute || !pilih || Array.isArray(pilih)) { return; }
    var penuh = true;
    if (t.hasAttribute('data-jm-tpm2')) { pilih.tpm2 = t.value || null; if (!t.value) { pilih.tpm2P = null; } }
    else if (t.hasAttribute('data-jm-tpmp')) { pilih.tpmP = t.value || null; }
    else if (t.hasAttribute('data-jm-tpm2p')) { pilih.tpm2P = t.value || null; }
    else if (t.hasAttribute('data-jm-tpm')) { pilih.tpm = t.value; if (pilih.tpm2 === t.value) { pilih.tpm2 = null; pilih.tpm2P = null; } }
    else if (t.hasAttribute('data-jm-port')) { var nm = t.getAttribute('data-jm-port'); penuh = false; if (t.value) { pilih.m[nm] = t.value; } else { delete pilih.m[nm]; } if (!t.value || t.value === 'saya') { pilih.kanan = (pilih.kanan || []).filter(function (z) { return z !== nm; }); } }
    else { return; } segar(penuh, t);
  });
  /** v17.04: lukis semula kad (penuh) atau bahagian yang berubah sahaja. */
  function segar(penuh, t) {
    var p = S.loadPlayer(), D = W.document, box = D.querySelector('[data-jm-meter]'), kd = box && box.closest('.jm-kad'); if (!kd) { return; }
    if (penuh) { var sf = t && ['data-jm-tpm2p', 'data-jm-tpmp', 'data-jm-tpm2', 'data-jm-tpm', 'data-jm-kanan', 'data-jm-tim', 'data-jm-pujuk'].filter(function (x) { return t.hasAttribute(x); })[0], v = sf ? t.getAttribute(sf) : ''; kd.outerHTML = kadBentuk(p); var f = sf && D.querySelector('.jm-kad [' + sf + (v ? '="' + v + '"' : '') + ']' + (sf === 'data-jm-tpm' ? ':checked' : '')); if (f) { f.focus({ preventScroll: true }); } return; }
    tandaPilih(); box.innerHTML = htmlMeter(p); D.querySelector('[data-jm-semak]').innerHTML = htmlSemak(p); D.querySelector('[data-jm-rakan]').innerHTML = htmlRakan(p); D.querySelector('[data-jm-runding]').innerHTML = htmlRunding(p);
    if (t) { var nm = t.getAttribute('data-jm-port'), x = D.createElement('div'); x.innerHTML = baris(J.kolam(p), nm, true); t.closest('.jm-port').firstElementChild.innerHTML = x.querySelector('.jm-port').firstElementChild.innerHTML; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-jm-kanan],[data-jm-tim],[data-jm-pujuk]') : null; if (!b || b.disabled || !pilih || Array.isArray(pilih)) { return; } ev.preventDefault();
    if (b.hasAttribute('data-jm-kanan')) { var nm = b.getAttribute('data-jm-kanan'), i = (pilih.kanan = pilih.kanan || []).indexOf(nm); if (i >= 0) { pilih.kanan.splice(i, 1); } else { pilih.kanan.push(nm); } }
    else if (b.hasAttribute('data-jm-tim')) { var z = b.getAttribute('data-jm-tim'); pilih.timbalan = pilih.timbalan || {}; pilih.timbalan[z] = !pilih.timbalan[z]; } else { pilih.pujuk = !pilih.pujuk; } segar(true, b);
  });
  var st = W.document.createElement('style'); st.textContent = '.jm-rk{padding:6px 0;border-bottom:1.5px dashed var(--border)}.jm-rk small{font-size:.78rem;color:var(--text-muted)}.jm-kn{display:block;margin-top:4px;border:2px solid var(--border);border-radius:999px;background:var(--bg-elev-1);color:var(--text);font:inherit;font-size:.72rem;font-weight:700;padding:3px 9px;min-height:30px;cursor:pointer}.jm-kn.is-on,.jm-rb.is-on{background:var(--pilih,#FFF1A8);color:var(--pilih-t,#111)}.jm-kn:disabled,.jm-rb:disabled{opacity:.5}.jm-rb{display:block;width:100%;text-align:left;border:2px solid var(--border);border-radius:11px;background:var(--bg-elev-1);color:var(--text);font:inherit;padding:8px 11px;margin:0 0 7px;cursor:pointer}.jm-rb b{display:block;font-size:.88rem}.jm-rb small{font-size:.78rem}'; W.document.head.appendChild(st);
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-jm]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-jm'), r = a === 'umum' ? J.umumkan(pilih || {}) : a === 'rombak' ? J.rombak() : null;
    if (!r) { return; }
    if (r.ok && a === 'umum') { pilih = null; }
    if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (UI().render) { UI().render(); }
  });

  W.MyPolitikJemaahUI = { kad: kad, tag: tag };
})(window);
