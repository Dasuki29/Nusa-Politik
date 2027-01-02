/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/pejabat-khidmat-ui.js */
;/* ==========================================================================
   Nusa Politik — js/pejabat-khidmat-ui.js   (v16.41)
   Kad Pejabat Khidmat (Tindakan › Kawasan) dan tawaran Penentu kerajaan. Logik: js/pejabat-khidmat.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var K = W.MyPolitikKhidmat, S = W.MyPolitikSave, sibuk = false; if (!K || !S) { return; }
  var esc = W.NusaAsas.esc;
  function U() { return W.NusaUI || {}; }
  function bar(l, n, t) { return '<div><div class="kn-m"><span>' + l + '</span><span>' + (t || n + '%') + '</span></div><div class="kn-b"><i style="width:' + Math.min(100, n) + '%"></i></div></div>'; }
  function kad(p) {
    try {
      var k = K.keadaan(p); if (!k) { return ''; }
      return '<section class="card pk-kad" data-jenama-skip data-ss-k="Bina nama di kawasan anda"><h2 class="card__title" style="margin:0 0 6px">🏠 Pejabat Khidmat</h2><div class="kn"><div><div class="kv"><span>Kawasan</span><b data-i18n-skip>' + esc(k.kawasan) + '</b></div><div class="kv"><span>Pilihan raya seterusnya</span><b>' + k.pru.bulan + '/' + k.pru.tahun + '</b></div></div>' +
        bar('Dikenali penduduk', k.kenal) + bar('Kepercayaan', k.percaya) + bar('Sukarelawan', k.sukarela, String(k.sukarela)) + '<div>' + k.tindakan.map(function (t) {
          return '<button type="button" class="kn-o" data-pk="' + t.id + '"' + (t.sebab ? ' disabled' : '') + '><i aria-hidden="true">' + t.ikon + '</i><span><b>' + t.nama + '</b><small>' + t.ap + ' AP' + (t.myr ? ' · RM ' + t.myr.toLocaleString('en') : '') + '</small>' + (t.sebab ? '<small>' + esc(t.sebab) + '</small>' : '') + '</span><em>' + t.kesan + '</em></button>'; }).join('') + '</div>' +
        '<div><div class="kv"><span>Jentera kempen</span><b>' + k.jentera + ' / 100</b></div><div class="kv"><span>Undi penyokong yang kekal dengan anda</span><b>' + k.undi + '%</b></div></div><p class="note">Setiap tindakan sekali sebulan. Dikenali dan Sukarelawan susut 1 sebulan.</p></div></section>';
    } catch (e) { return ''; }
  }
  async function penentu() {
    var p = S.loadPlayer(); if (sibuk || !p || !U().modal || !K.perluPenentu(p)) { return; } sibuk = true;
    try {
      var t = K.tergantung(p), C = K.CONFIG.PENENTU, o = function (id, a, b) { return '<li><button type="button" class="acara__opsi" data-pilih="' + id + '"><b>' + a + '</b><small>' + b + '</small></button></li>'; };
      var v = await U().modal({ tajuk: '⚖️ Dewan tergantung', isi: '<p>Kedua-dua pihak perlukan kerusi anda. Apa yang kawasan anda mahu?</p><div class="kv"><span>Gabungan terbesar</span><b>' + t.terbesar + ' / ' + t.ambang + '</b></div><ul class="acara__pil">' + o('peruntukan', '🏗️ Peruntukan kawasan', '<span>RM 5 juta</span> · <span>Kepercayaan +' + C.peruntukan.percaya + '</span>') +
        o('jawatan', '🎖️ Jawatan kerajaan', '<span>' + (t.dun ? 'EXCO Negeri' : 'Timbalan Menteri') + '</span> · <span>Kepercayaan ' + C.jawatan.percaya + '</span>') + o('tolak', '📣 Tolak kedua-duanya', '<span>Kekal pembangkang bebas</span> · <span>Imej Awam +' + C.tolak.imej + '</span>') + '</ul>', butang: [] });
      if (v === 'peruntukan' || v === 'jawatan' || v === 'tolak') { lapor(K.pilihPenentu(v)); }
    } finally { sibuk = false; }
  }
  function lapor(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  W.document.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-pk]') : null; if (b && !b.disabled) { lapor(K.buat(b.getAttribute('data-pk'))); } });
  W.MyPolitikKhidmatUI = { kad: kad, penentu: penentu };
})(window);
/* js/projek-kawasan.js */
;/* ==========================================================================
   Nusa Politik — js/projek-kawasan.js   (v16.42, maklum balas baris 149)
   Projek besar kawasan: ADUN / Ahli Parlimen membina kemudahan dengan baki Peruntukan Kawasan.
     - Satu projek pada satu masa. Mula dengan sekurang-kurangnya 25% kos; selebihnya disalurkan beransur-ansur.
       Wang yang sudah disalurkan tidak hangus pada Januari.
     - Pembinaan maju sebulan demi sebulan, tetapi tidak melebihi bahagian kos yang sudah dibayar. 10% peluang lewat sebulan.
     - Lawat tapak (1 AP, sekali sebulan): +5 IP, +1 Akar Umbi dan tiada kelewatan bulan itu.
     - Siap: IP, Akar Umbi, Reputasi dan +1% sokongan setiap projek di kerusi itu dalam pilihan raya (maksimum +4%).
     - Setiap projek sekali bagi setiap kerusi. Kerusi terlepas: projek diserahkan kepada wakil baharu.
   State: p.projekKawasan = { aktif: { id, jenis, kerusi, bayar, siap, mula, lawat } | null, siap: [{ id, jenis, kerusi, tahun, bulan }], akhir }
   ANDAIAN: semua angka ialah penyeimbang permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikProjekKawasan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function KW() { return modul('MyPolitikKawasan', 'kawasan.js'); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = { MULA: 0.25, AP: 2, LAWAT: { ap: 1, ip: 5, akarUmbi: 1 }, LEWAT: 0.1, UNDI: 1, UNDI_MAKS: 4 };
  var PROJEK = [
    { id: 'taman', ikon: '🛝', nama: 'Taman rekreasi dan gelanggang', kos: 36000, bulan: 3, ip: 30, akarUmbi: 5, reputasi: 1 },
    { id: 'dewan', ikon: '🏛️', nama: 'Dewan serbaguna baharu', kos: 56000, bulan: 4, ip: 45, akarUmbi: 7, reputasi: 1 },
    { id: 'jalan', ikon: '🛣️', nama: 'Naik taraf jalan utama', kos: 72000, bulan: 5, ip: 55, akarUmbi: 8, reputasi: 2 },
    { id: 'pasar', ikon: '🏪', nama: 'Pasar dan medan niaga', kos: 88000, bulan: 5, ip: 65, akarUmbi: 9, reputasi: 2 },
    { id: 'klinik', ikon: '🏥', nama: 'Klinik komuniti', kos: 112000, bulan: 6, ip: 80, akarUmbi: 10, reputasi: 3 },
    { id: 'banjir', ikon: '🌊', nama: 'Sistem tebatan banjir', kos: 160000, bulan: 8, ip: 110, akarUmbi: 14, reputasi: 4 }
  ];
  function cari(id) { return PROJEK.filter(function (x) { return x.id === id; })[0] || null; }
  function kerusi(p) { var P = PR(); return P && P.semuaStatus ? P.semuaStatus(p).filter(function (s) { return s.jenis === 'MP' || s.jenis === 'ADUN'; }).map(function (s) { return { jenis: s.jenis, nama: String(s.kerusi || (s.jenis === 'MP' ? p.bahagian : p.dun) || '') }; }) : []; }
  function getPK(p) {
    var x = p && p.projekKawasan && typeof p.projekKawasan === 'object' ? JSON.parse(JSON.stringify(p.projekKawasan)) : {};
    if (x.aktif && !x.aktif.v46) { x.aktif.bayar = (Number(x.aktif.bayar) || 0) * 4; x.aktif.v46 = 1; }   // v17.46: kos projek x4 seiring peruntukan baharu; projek berjalan kekal peratusnya
    return { aktif: x.aktif && cari(x.aktif.id) ? x.aktif : null, siap: Array.isArray(x.siap) ? x.siap : [], akhir: String(x.akhir || '') };
  }
  function sudah(x, id, k) { return x.siap.some(function (s) { return s.id === id && s.jenis === k.jenis && s.kerusi === k.nama; }); }
  /** Tambahan sokongan (%) di kerusi itu dalam pilihan raya. jenis: 'PARLIMEN' | 'DUN' atau 'MP' | 'ADUN'. */
  function bonusUndi(p, jenis, nama) {
    var j = jenis === 'PARLIMEN' ? 'MP' : jenis === 'DUN' ? 'ADUN' : jenis;
    return Math.min(CONFIG.UNDI_MAKS, CONFIG.UNDI * getPK(p).siap.filter(function (s) { return s.jenis === j && s.kerusi === nama; }).length);
  }

  function ringkasan(p) {
    var ks = kerusi(p), x = getPK(p), baki = KW() ? KW().getKawasan(p).baki : 0, ap = Number(p && p.ap) || 0, a = x.aktif, d = a && cari(a.id);
    return { ada: ks.length > 0, baki: baki, kerusi: ks.map(function (k) { return { jenis: k.jenis, nama: k.nama, undi: bonusUndi(p, k.jenis, k.nama) }; }), siap: x.siap,
      aktif: a ? { def: d, jenis: a.jenis, kerusi: a.kerusi, bayar: a.bayar, siap: a.siap, perlu: d.kos - a.bayar, bolehSalur: Math.min(baki, d.kos - a.bayar), tersekat: a.siap >= hadBayar(d, a), bolehLawat: a.lawat !== idx(p) && ap >= CONFIG.LAWAT.ap, sudahLawat: a.lawat === idx(p) } : null,
      pilihan: function (k) { return PROJEK.map(function (d) { var m = Math.ceil(d.kos * CONFIG.MULA), siap = sudah(x, d.id, k);
        return Object.assign({ mula: m, siap: siap, sebab: siap ? 'Sudah siap di kerusi ini.' : baki < m ? 'Baki peruntukan tidak mencukupi (perlu ' + rm(m) + ').' : ap < CONFIG.AP ? 'AP tidak mencukupi.' : '' }, d); }); } };
  }
  /** Bulan pembinaan yang dibenarkan oleh bayaran semasa. */
  function hadBayar(d, a) { return Math.floor(d.bulan * a.bayar / d.kos + 1e-9); }

  function mulaKan() {
    var p = S() && S().loadPlayer(); if (!p || p.tamat) { return { ralat: 'Tiada profil pemain.' }; }
    return { p: p, x: getPK(p), k: KW().getKawasan(p) };
  }
  function simpan(c, kesan, log) { return S().applyEffects(kesan, { kiraTindakan: false, patch: { projekKawasan: c.x, kawasan: c.k }, log: log }); }
  function mula(id, jenis) {
    var c = mulaKan(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var ks = kerusi(c.p), k = ks.filter(function (y) { return y.jenis === jenis; })[0] || ks[0], d = cari(id);
    if (!k || !d) { return { ok: false, ralat: 'Projek tidak sah.' }; }
    if (c.x.aktif) { return { ok: false, ralat: 'Satu projek sedang berjalan.' }; }
    var o = ringkasan(c.p).pilihan(k).filter(function (y) { return y.id === id; })[0]; if (o.sebab) { return { ok: false, ralat: o.sebab }; }
    var n = Math.min(c.k.baki, d.kos); c.k.baki -= n; c.k.belanja = (Number(c.k.belanja) || 0) + n;
    c.x.aktif = { v46: 1, id: id, jenis: k.jenis, kerusi: k.nama, bayar: n, siap: 0, mula: idx(c.p), lawat: 0 };
    var r = simpan(c, { ap: -CONFIG.AP }, { tindakan: 'kawasan_projek', nama: 'Projek kawasan dimulakan: ' + d.nama, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: d.nama + ' dimulakan di ' + k.nama + '. ' + rm(n) + ' disalurkan daripada peruntukan.' } : r;
  }
  function salur() {
    var c = mulaKan(); if (c.ralat) { return { ok: false, ralat: c.ralat }; } var a = c.x.aktif; if (!a) { return { ok: false, ralat: 'Tiada projek.' }; }
    var d = cari(a.id), n = Math.min(c.k.baki, d.kos - a.bayar); if (n <= 0) { return { ok: false, ralat: a.bayar >= d.kos ? 'Projek sudah dibayar penuh.' : 'Tiada baki peruntukan.' }; }
    c.k.baki -= n; c.k.belanja = (Number(c.k.belanja) || 0) + n; a.bayar += n; var r = simpan(c, {}, { tindakan: 'kawasan_projek', nama: 'Peruntukan disalurkan ke projek: ' + d.nama, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: rm(n) + ' disalurkan ke projek ' + d.nama + '.' } : r;
  }
  function lawat() {
    var c = mulaKan(); if (c.ralat) { return { ok: false, ralat: c.ralat }; } var a = c.x.aktif, L = CONFIG.LAWAT; if (!a) { return { ok: false, ralat: 'Tiada projek.' }; }
    if (a.lawat === idx(c.p)) { return { ok: false, ralat: 'Tapak projek sudah dilawati bulan ini.' }; }
    if ((Number(c.p.ap) || 0) < L.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    a.lawat = idx(c.p); var r = simpan(c, { ap: -L.ap, ip: L.ip, kesetiaan: { akarUmbi: L.akarUmbi } }, { tindakan: 'kawasan_projek', nama: 'Lawatan tapak: ' + cari(a.id).nama, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Anda melawat tapak projek. Tiada kelewatan bulan ini.' } : r;
  }
  /** Bulanan (selepas kawasan.js): maju, lewat, siap atau diserahkan. */
  function prosesBulan(o) {
    var c = mulaKan(), ev = []; if (c.ralat || !c.x.aktif) { return { peristiwa: ev }; }
    var a = c.x.aktif, d = cari(a.id), p = c.p, kunci = p.tahun + '-' + p.bulan, kes = {}; if (c.x.akhir === kunci) { return { peristiwa: ev }; }
    c.x.akhir = kunci;
    if (!kerusi(p).some(function (k) { return k.jenis === a.jenis && k.nama === a.kerusi; })) {
      c.x.aktif = null; ev.push({ jenis: 'kawasan_projek', mesej: '🏗️ Projek ' + d.nama + ' di ' + a.kerusi + ' diserahkan kepada wakil rakyat baharu.' });
    } else if (a.siap >= hadBayar(d, a)) {
      ev.push({ jenis: 'kawasan_projek', mesej: '🏗️ Projek ' + d.nama + ' tersekat: baki kos ' + rm(d.kos - a.bayar) + ' belum disalurkan.' });
    } else {
      var r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|projek|' + kunci), dilawat = a.lawat >= idx(p) - 1;
      if (!dilawat && r() < CONFIG.LEWAT) { ev.push({ jenis: 'kawasan_projek', mesej: '🏗️ Projek ' + d.nama + ' lewat sebulan kerana masalah kontraktor.' }); }
      else {
        a.siap += 1;
        if (a.siap >= d.bulan) {
          c.x.siap.push({ id: d.id, jenis: a.jenis, kerusi: a.kerusi, tahun: p.tahun, bulan: p.bulan }); c.x.aktif = null;
          kes = { ip: d.ip, reputasi: d.reputasi, kesetiaan: { akarUmbi: d.akarUmbi } };
          ev.push({ jenis: 'kawasan_projek', mesej: '🎉 ' + d.nama + ' di ' + a.kerusi + ' siap dan dibuka kepada orang ramai. Reputasi +' + d.reputasi + ', sokongan akar umbi +' + d.akarUmbi + '.' });
        }
      }
    }
    simpan(c, kes, kes.ip ? { tindakan: 'kawasan_projek_siap', nama: 'Projek kawasan siap: ' + d.nama, peringkat: 'bulan' } : undefined);
    return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, PROJEK: PROJEK, getPK: getPK, ringkasan: ringkasan, bonusUndi: bonusUndi, mula: mula, salur: salur, lawat: lawat, prosesBulan: prosesBulan };
});
/* js/projek-kawasan-ui.js */
;/* ==========================================================================
   Nusa Politik — js/projek-kawasan-ui.js   (v16.42)
   Kad "Projek Kawasan" di Tindakan › Kawasan. Tindakan data-act="kawasan-projek:*" (js/app.js). Bergantung pada js/projek-kawasan.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var PK = W.MyPolitikProjekKawasan; if (!PK) { return; }
  var pilih = null;
  function esc(s) { return W.NusaUI ? W.NusaUI.esc(s) : String(s); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }
  function ip(n) { return W.NusaIP ? W.NusaIP(n) : n; }
  function btn(act, id, label, boleh, sebab, kelas) { return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + (boleh ? '' : ' is-off') + '" data-act="' + act + '" data-id="' + esc(id) + '"' + (boleh ? '' : ' disabled title="' + esc(sebab || '') + '"') + '>' + label + '</button> '; }
  function bar(nama, a, b, teks) { var w = Math.round(100 * a / b); return '<div class="kv"><span>' + nama + '</span><b>' + teks + '</b></div><div class="pk-bar" role="img" aria-label="' + w + '%"><i style="width:' + w + '%"></i></div>'; }
  function kad(p) {
    try {
      var r = PK.ringkasan(p); if (!r.ada) { return ''; }
      var h = '<section class="card pk-kad"><h2 class="card__title" style="margin:0 0 4px">🏗️ Projek Kawasan</h2>', a = r.aktif, C = PK.CONFIG;
      if (a) {
        h += '<b>' + a.def.ikon + ' <span>' + esc(a.def.nama) + '</span></b><p class="note" data-i18n-skip>' + esc(a.kerusi) + '</p>' + bar('Dibayar', a.bayar, a.def.kos, rm(a.bayar) + ' / ' + rm(a.def.kos)) + bar('Pembinaan', a.siap, a.def.bulan, a.siap + ' / ' + a.def.bulan + ' <span>bulan</span>');
        if (a.tersekat && a.perlu > 0) { h += '<p class="note">⚠️ <span>Pembinaan menunggu bayaran seterusnya.</span></p>'; }
        h += '<div class="pk-btn">' + (a.perlu > 0 ? btn('kawasan-projek:salur', '', a.bolehSalur > 0 ? '<span>Salurkan</span> ' + rm(a.bolehSalur) : 'Tiada baki peruntukan', a.bolehSalur > 0, '', 'btn--gold') : '') + btn('kawasan-projek:lawat', '', a.sudahLawat ? 'Tapak sudah dilawati' : '👷 Lawat tapak (' + C.LAWAT.ap + ' AP)', a.bolehLawat, 'AP tidak mencukupi.') + '</div>';
        h += '<p class="note" style="font-size:.78rem">Wang yang sudah disalurkan tidak hangus pada Januari. Lawatan tapak mengelakkan kelewatan.</p>';
      } else {
        var k = r.kerusi.filter(function (x) { return x.jenis === pilih; })[0] || r.kerusi[0];
        if (r.kerusi.length > 1) { h += '<div class="pk-btn" role="group" aria-label="Kerusi">' + r.kerusi.map(function (x) { return btn('kawasan-projek:kerusi', x.jenis, x.jenis === 'MP' ? 'Parlimen' : 'DUN', true, '', x === k ? 'btn--gold' : ''); }).join('') + '</div>'; }
        h += '<div class="kv"><span>Kerusi</span><b data-i18n-skip>' + esc(k.nama) + '</b></div><div class="kv"><span>Tambahan sokongan semasa pilihan raya</span><b>+' + k.undi + '%</b></div>';
        r.pilihan(k).forEach(function (d) {
          h += '<div class="pk-baris"><b>' + d.ikon + ' <span>' + esc(d.nama) + '</span></b><p class="note"><span>' + rm(d.kos) + '</span> · <span>' + d.bulan + ' bulan</span> · <span>+' + ip(d.ip) + ' IP</span> · <span>Akar Umbi +' + d.akarUmbi + '</span> · <span>Reputasi +' + d.reputasi + '</span></p>' +
            (d.siap ? '<span class="badge">✅ Siap</span>' : btn('kawasan-projek:mula', d.id + '|' + k.jenis, 'Mula (' + C.AP + ' AP)', !d.sebab, d.sebab) + (d.sebab ? '<small class="note">' + esc(d.sebab) + '</small>' : '')) + '</div>';
        });
        h += '<p class="note" style="font-size:.78rem">Mula dengan sekurang-kurangnya 25% kos. Setiap projek siap menambah 1% sokongan di kerusi itu, maksimum 4%.</p>';
      }
      if (r.siap.length) { h += '<details><summary><b>Projek siap</b> (' + r.siap.length + ')</summary>' + r.siap.slice().reverse().map(function (s) { var d = PK.PROJEK.filter(function (x) { return x.id === s.id; })[0]; return d ? '<div class="kv"><span>' + d.ikon + ' <span>' + esc(d.nama) + '</span></span><b data-i18n-skip>' + esc(s.kerusi) + ' · ' + s.bulan + '/' + s.tahun + '</b></div>' : ''; }).join('') + '</details>'; }
      return h + '</section>';
    } catch (e) { return ''; }
  }
  function tindak(act, id) {
    var x = act.split(':')[1]; if (x === 'kerusi') { pilih = id; return { ok: true }; }
    return x === 'mula' ? PK.mula(id.split('|')[0], id.split('|')[1]) : x === 'salur' ? PK.salur() : PK.lawat();
  }
  W.NusaProjekKawasan_UI = { kad: kad, tindak: tindak };
})(window);
/* js/kewangan-parti.js */
;/* ==========================================================================
   Nusa Politik — js/kewangan-parti.js   (v16.37, maklum balas baris 125, mockup v16-kewangan-parti dipersetujui)
   Dana parti, berasingan daripada wang pemain. Presiden mengurus; Naib Presiden ke atas melihat sahaja. Termasuk parti sendiri (PSENDIRI).
     Yuran (seumur hidup / tahunan / percuma, tukar sekali setahun), derma (sekali sebulan), barangan (satu tempahan sebulan), program (satu sebulan),
     dana calon PRU (sekali setiap PRU), audit Disember jika ada derma tanpa resit, Bendahari (Kecekapan, Integriti).
   State p.kparti = { parti, dana, yuran, yuranTahun, ahli (indeks 100), kekuatan, stok, dermaIdx, syarikatIdx, barangIdx, programIdx, besarTahun, calonPRU, gelap, bulan:{…}, belanja, belanjaTahun, audit, bend }
   Kekuatan parti (0-100, mula 50): asas Populariti parti ±4 (js/populariti.js). PSENDIRI menggunakan Kekuatan sendiri (js/parti-sendiri.js).
   ANDAIAN: semua jumlah ialah nilai permainan; parti sederhana 0.5x dan parti kecil 0.15x jumlah parti besar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKewanganParti = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function PS() { return modul('MyPolitikPartiSendiri', 'parti-sendiri.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function b1(n) { return Math.round(n * 10) / 10; }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }

  var CONFIG = {
    SKALA: { besar: 1, sederhana: 0.5, kecil: 0.15 }, BESAR: ['UMNO', 'PAS', 'PKR', 'DAP'], SEDERHANA: ['PBB', 'BERSATU', 'MCA', 'MIC', 'AMANAH', 'WARISAN', 'GAGASAN', 'SUPP', 'PRS'],
    MULA: 3000000, OPERASI: 280000, RIZAB: 6, LIHAT: 10,
    YURAN: { hidup: { ikon: '🎟️', nama: 'Seumur hidup', ket: 'Sekali bayar · ahli bertambah cepat', harga: 10, kutip: 220000, ahli: 0.5 },
      tahunan: { ikon: '📅', nama: 'Tahunan', ket: 'Pendapatan tetap · sebahagian ahli keluar', harga: 12, kutip: 320000, ahli: -0.2 }, percuma: { ikon: '🆓', nama: 'Percuma', ket: 'Ahli paling ramai', harga: 0, kutip: 0, ahli: 1 } },
    DERMA: { ramai: { ikon: '👥', nama: 'Kutipan orang ramai', ap: 2, jumlah: 80000 }, talian: { ikon: '📲', nama: 'Tabung dalam talian', ap: 1, jumlah: 50000 }, jamuan: { ikon: '🍽️', nama: 'Jamuan dana parti', ap: 2, jumlah: 200000, jeda: 6 }, syarikat: { ikon: '🏢', nama: 'Derma syarikat, diisytihar', ap: 1, jumlah: 250000, integriti: 1, jeda: 3 }, gelap: { ikon: '💼', nama: 'Derma tanpa resit', ap: 1, jumlah: 900000, sprm: 15 } },
    BARANG: { baju: { ikon: '👕', nama: 'Baju parti', kos: 40000, untung: 60000 }, topi: { ikon: '🧢', nama: 'Topi', kos: 15000, untung: 18000 }, bendera: { ikon: '🏳️', nama: 'Bendera dan poster', kos: 20000, untung: 5000, kekuatan: 1 } },
    PERMINTAAN: { asas: 50, pru: 24, sidang: 14, rujuk: 74, rawak: 12 },
    PROGRAM: { besar: { ikon: '🏟️', nama: 'Perhimpunan agung besar', kos: 1200000, perwakilan: 8, tahunan: true }, kebajikan: { ikon: '🤝', nama: 'Kebajikan masyarakat', kos: 200000, pop: 2 },
      latihan: { ikon: '🎓', nama: 'Latihan ahli muda', kos: 120000, kekuatan: 2 }, cawangan: { ikon: '🏠', nama: 'Bantuan cawangan', kos: 150000, akar: 4 }, semua: { ikon: '🏘️', nama: 'Sumbangan kepada semua cawangan', kos: 900000, akar: 6, kekuatan: 3, had: 3 } }, PROGRAM_AP: 1,
    CALON: { kos: 600000, pop: 3, bulan: 12 }, BAJET: 1.6, BAJET_DANA: 0.6, LEBIH: -3, JIMAT: 1,
    AUDIT: { dedah: { integriti: 4, perwakilan: -3 }, sembunyi: { peluang: 0.4, sprm: 35, reputasi: -6 }, salah: { ajk: -8, peluang: 0.25, reputasi: -4 } }, TIRIS: { had: 70, bahagi: 800, kadar: 0.05 }, KOSONG: -2
  };

  function presiden(p) { var P = PR(); return !!(p && P && P.adalahPresiden && P.adalahPresiden(p)); }
  function pangkat(p) { var J = modul('MyPolitikJawatan', 'jawatan.js'); return J && J.pangkatTertinggi ? Number(J.pangkatTertinggi(p, 'utama')) || 0 : 0; }
  function sah(p) { return !!(p && p.parti && !p.tamat && p.parti !== 'BEBAS'); }
  function skala(p) { var C = CONFIG; return C.BESAR.indexOf(p.parti) >= 0 ? C.SKALA.besar : C.SEDERHANA.indexOf(p.parti) >= 0 ? C.SKALA.sederhana : C.SKALA.kecil; }
  function j(p, n) { return Math.round(n * skala(p) / 100) * 100; }
  function rng(o, p, n) { return (o && o.rng) || S().rngBerbenih(String(p.id) + '|kparti|' + n + '|' + idx(p)); }
  function bendahari(p, garam) {
    var r = S().rngBerbenih(String(p.id) + '|bendahari|' + p.parti + '|' + garam), nm = '', O = modul('MyPolitikOrganisasi', 'organisasi.js'), d = modul('MyPolitikData', 'data.js');
    if (!garam) { try { (function cari(z) { if (nm || !z || typeof z !== 'object') { return; } if (/^Bendahari( Agung)?$/.test(String(z.jawatan || '')) && z.nama && !z.pemain) { nm = z.nama; return; } Object.keys(z).forEach(function (k) { cari(z[k]); }); })(O.getStruktur(p).induk.pusat); } catch (e) { /* tiada */ } }
    if (!nm) { nm = d.janaNama(r, r() < 0.6 ? 'L' : 'P', null, { etnik: { DAP: 'cina', MCA: 'cina', SUPP: 'cina', LDP: 'cina', MIC: 'india', PPP: 'india', PRS: 'dayak', PDP: 'dayak', PBS: 'kdm', UPKO: 'kdm', PBRS: 'kdm' }[p.parti] || 'melayu', polos: true, umur: 50, tahun: parseInt(p.tahun, 10) }); }
    return { nama: nm, cekap: 45 + Math.floor(r() * 41), integriti: 45 + Math.floor(r() * 41), garam: garam };
  }
  /** Salinan keadaan (tulen). Parti baharu = akaun baharu. */
  function ambil(p) {
    var x = p && p.kparti && p.kparti.parti === p.parti ? salin(p.kparti) : null;
    if (!x) { x = { parti: p.parti, dana: j(p, CONFIG.MULA), yuran: 'tahunan', yuranTahun: 0, ahli: 100, kekuatan: 50, stok: null, dermaIdx: 0, syarikatIdx: 0, barangIdx: 0, programIdx: 0, besarTahun: 0, calonPRU: 0, gelap: 0, bulan: kosong(), lepas: null, belanja: 0, belanjaTahun: parseInt(p.tahun, 10), audit: null }; }
    x.bend = x.bend || bendahari(p, 0); return x;
  }
  function kosong() { return { derma: 0, barang: 0, program: 0 }; }
  function kekuatan(p, x) { var Q = PS(); return p.parti === 'PSENDIRI' && Q && Q.adalah && Q.adalah(p) ? Q.kekuatan(p) : b1((x || ambil(p)).kekuatan); }
  /** Ubah Kekuatan parti; pulangkan patch tambahan bagi parti sendiri. */
  function ubahKekuatan(p, x, n) {
    var Q = PS(); if (p.parti === 'PSENDIRI' && Q && Q.adalah && Q.adalah(p)) { var y = salin(p.partiSendiri), h = Math.max(Number(y.kekuatan) || 0, Q.had(p)); y.kekuatan = b1(clamp((Number(y.kekuatan) || 0) + n, 0, h)); return { partiSendiri: y }; }
    x.kekuatan = b1(clamp(x.kekuatan + n, 0, 100)); return {};
  }
  /** v16.79: pasukan parti yang cekap menaikkan Kekuatan sehingga had tertentu. */
  function tambahKuat(n, had) { var p = S().loadPlayer(); if (!sah(p)) { return false; } var x = ambil(p); if (kekuatan(p, x) >= had) { return false; } var pt = ubahKekuatan(p, x, n), r = simpan(x, {}, '', pt); return !!(r && r.ok); }
  function simpan(x, kesan, log, patch) { return S().applyEffects(kesan || {}, { kiraTindakan: !!log, patch: Object.assign({ kparti: x }, patch || {}), log: log ? { tindakan: 'kparti', nama: log, peringkat: 'pusat' } : undefined }); }
  function jawab(r, m, lain) { return r && r.ok ? Object.assign({ ok: true, mesej: m }, lain || {}) : { ok: false, ralat: r && r.ralat || 'Tindakan gagal.' }; }
  function belanja(x, n) { x.dana -= n; x.belanja += n; }
  function sekat(p) { return !sah(p) ? 'Tiada parti.' : !presiden(p) ? 'Hanya Presiden parti.' : ''; }
  function jadualPRU(p) { var P = PR(), r = P ? P.getPRU(p) : null; return r ? { idx: r.tahunPRU * 12 + r.bulanPRU, aktif: r.aktif, jenis: r.jenisPBB } : null; }

  function operasi(p, x) { return Math.round(j(p, CONFIG.OPERASI) * (0.7 + 0.3 * x.ahli / 100) / 100) * 100; }
  function kutipYuran(p, x, id) { return Math.round(j(p, CONFIG.YURAN[id || x.yuran].kutip) * x.ahli / 100 * (0.8 + x.bend.cekap / 360) / 100) * 100; }
  /** v17.13 (baris 385): caruman gaji pemain (js/gaji.js) benar-benar masuk ke dana parti. */
  function caruman(p) { var G = modul('MyPolitikGaji', 'gaji.js'); if (!G || !G.berparti(p)) { return 0; } var sn = p.senat && p.senat.aktif, n = 0; try { n = G.wakil(p).caruman + (sn && sn.sumber !== 'sbn' && !sn.jawatan ? G.senator(p).caruman : 0); } catch (e) { n = 0; } return Math.round(n) || 0; }
  /** v17.19 (baris 395): 15% gaji wakil rakyat parti yang lain. Bilangan ikut kerusi semasa. */
  function carumanLain(p) {
    var G = modul('MyPolitikGaji', 'gaji.js'), k = p.kerusiNasional, C = G && G.CONFIG, o = { mp: 0, adun: 0, n: 0 }; if (!C || !k || typeof k.parti !== 'number' || !G.berparti(p)) { return o; }
    var st = PR() && PR().semuaStatus ? PR().semuaStatus(p) : [], s = function (j) { return st.some(function (z) { return z && z.jenis === j && !z.bebas; }) ? 1 : 0; }; o.mp = Math.max(0, Math.round(k.parti) - s('MP'));
    if (k.dun && typeof k.dun.kerajaan === 'number') { var KB = modul('MyPolitikKabinet', 'kabinet.js'), m = null; try { m = KB.maklumatMB(p); if (!m.jumlah) { m = null; } } catch (e) { m = null; } o.adun = Math.max(0, (m && isFinite(m.parti) ? m.parti : k.dun.kerajaan) - s('ADUN')); }
    o.n = Math.round((o.mp * C.MP + o.adun * G.kadarADUN(p)) * C.PARTI / 100) * 100; return o;
  }
  /** v17.29 (baris 415): bajet mengikut dana parti pada awal tahun (60%), sekurang-kurangnya paras operasi. */
  function bajet(p, x) { var a = x && isFinite(Number(x.danaAwal)) && x.danaAwal !== null && x.danaAwal !== undefined ? Number(x.danaAwal) : x ? (Number(x.dana) || 0) + (Number(x.belanja) || 0) : 0; return Math.round(Math.max(j(p, CONFIG.OPERASI * 12 * CONFIG.BAJET), a * CONFIG.BAJET_DANA, x && x.had && Number(x.had.n) || 0) / 1000) * 1000; }   // v17.41 (baris 464): x.had = bajet yang diluluskan Majlis Tertinggi
  function permintaan(p) {
    var M = CONFIG.PERMINTAAN, q = jadualPRU(p), n = M.asas, bl = parseInt(p.bulan, 10), pp = p.popParti && Number(p.popParti.nilai); if (q && (q.aktif || q.idx - idx(p) <= 6)) { n += M.pru; }
    var T = modul('MyPolitikMeeting', 'meeting.js'), tk = null; try { tk = T.getKeadaanMesyuarat(p).peringkat.filter(function (z) { return z.kod === 'pau'; })[0].tetingkap; } catch (e) { /* tiada */ }
    if (tk && bl >= tk.mula - 1 && bl <= tk.tamat) { n += M.sidang; } if (pp) { n += (pp - 45) / 2; } return Math.round(clamp(n, 15, 98));
  }

  function tukarYuran(id) {
    var p = S().loadPlayer(), e = sekat(p); if (e) { return { ok: false, ralat: e }; } var x = ambil(p), Y = CONFIG.YURAN[id]; if (!Y || x.yuran === id) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (x.yuranTahun === parseInt(p.tahun, 10)) { return { ok: false, ralat: 'Yuran sudah ditukar tahun ini.' }; } x.yuran = id; x.yuranTahun = parseInt(p.tahun, 10); return jawab(simpan(x, {}, 'Yuran parti ditukar'), 'Kadar yuran baharu berkuat kuasa bulan ini.');
  }
  function semakDerma(p, x, id) { var D = CONFIG.DERMA[id]; return sekat(p) || (!D ? 'Pilihan tidak sah.' : x.dermaIdx === idx(p) ? 'Derma sudah diterima bulan ini.' : D.jeda && x[id + 'Idx'] && idx(p) - x[id + 'Idx'] < D.jeda ? (id === 'syarikat' ? 'Syarikat boleh menderma sekali setiap 3 bulan.' : 'Jamuan boleh diadakan sekali setiap 6 bulan.') : (Number(p.ap) || 0) < D.ap ? 'AP tidak mencukupi.' : ''); }
  function derma(id) {
    var p = S().loadPlayer(), x = ambil(p), e = semakDerma(p, x, id); if (e) { return { ok: false, ralat: e }; } var D = CONFIG.DERMA[id], n = j(p, D.jumlah); if (id === 'ramai') { n = Math.round(n * (0.8 + x.bend.cekap / 360) / 100) * 100; }
    x.dana += n; x.bulan.derma += n; x.dermaIdx = idx(p); if (D.jeda) { x[id + 'Idx'] = idx(p); } if (D.sprm) { x.gelap += n; }
    var r = simpan(x, { ap: -D.ap }, D.nama); if (!r.ok) { return jawab(r); } if (D.sprm) { var SP = modul('MyPolitikSPRM', 'sprm.js'); if (SP) { SP.tambah(D.sprm, 'rasuah', 'Derma parti tanpa resit'); } } if (D.integriti) { integriti(D.integriti, 'Derma syarikat diisytihar'); }
    return { ok: true, mesej: 'Dana parti +' + rm(n) + '.' };
  }
  function integriti(n, sebab) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { I.ubahSkor(n, sebab); } catch (e) { /* abai */ } }
  function semakBarang(p, x, id) { var B = CONFIG.BARANG[id]; return sekat(p) || (!B ? 'Pilihan tidak sah.' : x.stok || x.barangIdx === idx(p) ? 'Satu tempahan sahaja setiap bulan.' : x.dana < j(p, B.kos) ? 'Dana parti tidak mencukupi.' : ''); }
  function tempah(id) {
    var p = S().loadPlayer(), x = ambil(p), e = semakBarang(p, x, id); if (e) { return { ok: false, ralat: e }; } var B = CONFIG.BARANG[id], k = j(p, B.kos), patch = B.kekuatan ? ubahKekuatan(p, x, B.kekuatan) : {};
    belanja(x, k); x.bulan.barang -= k; x.barangIdx = idx(p); x.stok = { id: id, minta: permintaan(p) }; return jawab(simpan(x, {}, 'Tempah barangan parti', patch), 'Stok ditempah. Hasil jualan masuk bulan depan.');
  }
  function semakProgram(p, x, id) { var G = CONFIG.PROGRAM[id]; return sekat(p) || (!G ? 'Pilihan tidak sah.' : x.programIdx === idx(p) ? 'Satu program sahaja setiap bulan.' : G.tahunan && x.besarTahun === parseInt(p.tahun, 10) ? 'Sudah diadakan tahun ini.' : G.had && x.semuaTahun === parseInt(p.tahun, 10) && (x.semuaBil || 0) >= G.had ? 'Had tiga kali setahun dicapai.' : x.dana < j(p, G.kos) ? 'Dana parti tidak mencukupi.' : (Number(p.ap) || 0) < CONFIG.PROGRAM_AP ? 'AP tidak mencukupi.' : ''); }
  function program(id) {
    var p = S().loadPlayer(), x = ambil(p), e = semakProgram(p, x, id); if (e) { return { ok: false, ralat: e }; } var G = CONFIG.PROGRAM[id], kes = { ap: -CONFIG.PROGRAM_AP, kesetiaan: {} }, patch = {}, n = j(p, G.kos);
    belanja(x, n); x.bulan.program -= n; x.programIdx = idx(p); if (G.tahunan) { x.besarTahun = parseInt(p.tahun, 10); } if (G.had) { x.semuaBil = x.semuaTahun === parseInt(p.tahun, 10) ? (x.semuaBil || 0) + 1 : 1; x.semuaTahun = parseInt(p.tahun, 10); } if (G.perwakilan) { kes.kesetiaan.perwakilan = G.perwakilan; } if (G.akar) { kes.kesetiaan.akarUmbi = G.akar; } if (G.kekuatan) { patch = ubahKekuatan(p, x, G.kekuatan); }
    if (G.pop) { patch.popParti = pop(p, G.pop); } return jawab(simpan(x, kes, G.nama, patch), kesanTeks(G) + '.');
  }
  function pop(p, n) { var PP = modul('MyPolitikPopulariti', 'populariti.js'), y = PP.getPP(p); y.nilai = b1(clamp(y.nilai + n, PP.CONFIG.MIN, PP.CONFIG.MAKS)); return y; }
  function kesanTeks(G) { return G.perwakilan ? 'Perwakilan +' + G.perwakilan : G.akar ? 'Akar Umbi +' + G.akar + (G.kekuatan ? ', Kekuatan +' + G.kekuatan : '') : G.pop ? 'Populariti +' + G.pop : 'Kekuatan +' + G.kekuatan; }
  /** Dana calon: sekali setiap PRU, 12 bulan sebelum mengundi atau semasa kempen. */
  function semakCalon(p, x) { var q = jadualPRU(p); return sekat(p) || (!q ? 'Tiada jadual pilihan raya.' : x.calonPRU === q.idx ? 'Dana calon sudah disalurkan.' : !q.aktif && q.idx - idx(p) > CONFIG.CALON.bulan ? 'Dibuka 12 bulan sebelum pilihan raya.' : x.dana < j(p, CONFIG.CALON.kos) ? 'Dana parti tidak mencukupi.' : ''); }
  function calon() {
    var p = S().loadPlayer(), x = ambil(p), e = semakCalon(p, x); if (e) { return { ok: false, ralat: e }; } var q = jadualPRU(p), n = j(p, CONFIG.CALON.kos), patch = {}; belanja(x, n); x.bulan.program -= n; x.calonPRU = q.idx;
    if (q.aktif) { var pr = salin(PR().getPRU(p)); pr.aktif.partiPopulariti = clamp((Number(pr.aktif.partiPopulariti) || 0) + CONFIG.CALON.pop, 0, 100); patch.pru = pr; } return jawab(simpan(x, {}, 'Dana calon pilihan raya', patch), 'Semua calon parti menerima dana. Populariti PRU +' + CONFIG.CALON.pop + '.');
  }
  /** Tambahan Populariti parti ketika PRU diisytiharkan (js/populariti.js untukPRU) dan asas bulanan. */
  function bonusPRU(p) { var x = p && p.kparti; if (!x || x.parti !== p.parti || !x.calonPRU) { return 0; } var q = jadualPRU(p); return q && q.idx === x.calonPRU ? CONFIG.CALON.pop : 0; }
  /** v17.35 (baris 240): bangunan parti menambah undi PRU. */
  function bonusAset(p) { var A = modul('MyPolitikAsetParti', 'aset-parti.js'); return A && p ? A.bonusPRU(p) : 0; }
  function ofsetPop(p) { var x = p && p.kparti; return x && x.parti === p.parti && p.parti !== 'PSENDIRI' ? b1((x.kekuatan - 50) * 0.08) : 0; }

  /* ---------- Audit Disember ---------- */
  function audit(cara, o) {
    var p = S().loadPlayer(), e = sekat(p); if (e) { return { ok: false, ralat: e }; } var x = ambil(p), A = CONFIG.AUDIT[cara]; if (!x.audit) { return { ok: false, ralat: 'Tiada audit menunggu.' }; } if (!A) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var n = x.audit.jumlah, kes = {}, m, kena = A.peluang ? rng(o, p, 'audit')() < A.peluang : false; x.audit = null; x.gelap = 0;
    if (cara === 'dedah') { var pl = Math.min(n, Math.max(0, x.dana)); x.dana -= pl; kes.kesetiaan = { perwakilan: A.perwakilan }; m = rm(pl) + ' dipulangkan. Integriti +' + A.integriti + ', Perwakilan ' + A.perwakilan + '.'; }
    else if (cara === 'sembunyi') { if (kena) { kes.reputasi = A.reputasi; m = 'Penyata palsu terbongkar. Reputasi ' + A.reputasi + ', Risiko SPRM +' + A.sprm + '.'; } else { m = 'Perwakilan menerima penyata tanpa soalan lanjut.'; } }
    else { var nm = x.bend.nama; x.bend = bendahari(p, (x.bend.garam || 0) + 1); kes.kesetiaan = { ajk: A.ajk }; if (kena) { kes.reputasi = A.reputasi; } m = 'Bendahari ' + nm + ' diganti. Kesetiaan AJK ' + A.ajk + (kena ? ', Reputasi ' + A.reputasi + ' kerana beliau membuka cerita' : '') + '.'; }
    var r = simpan(x, kes, 'Audit parti'); if (!r.ok) { return jawab(r); } if (cara === 'dedah') { integriti(A.integriti, 'Mendedahkan derma tanpa resit'); } if (cara === 'sembunyi' && kena) { var SP = modul('MyPolitikSPRM', 'sprm.js'); if (SP) { SP.tambah(A.sprm, 'rasuah', 'Penyata parti palsu'); } }
    return { ok: true, terbongkar: kena, mesej: m };
  }

  /* ---------- v17.32 (baris 435): Presiden memilih Bendahari ---------- */
  var BEND = { ap: 2, ajk: -2, jeda: 12, akar: 3, CALON: { cekap: { ikon: '📊', cekap: [74, 86], integriti: [50, 64] }, jujur: { ikon: '🛡️', cekap: [48, 60], integriti: [78, 90] }, rakyat: { ikon: '🤝', cekap: [46, 56], integriti: [44, 56], akar: 1 } } };
  function calonBend(p) {
    var x = ambil(p), g0 = (Number(x.bend.garam) || 0) + 1; return Object.keys(BEND.CALON).map(function (id, i) { var B = BEND.CALON[id], b = bendahari(p, g0 * 10 + i + 100), r = S().rngBerbenih(String(p.id) + '|bendCalon|' + g0 + '|' + id); function antara(a) { return a[0] + Math.floor(r() * (a[1] - a[0] + 1)); } return { id: id, ikon: B.ikon, nama: b.nama, cekap: antara(B.cekap), integriti: antara(B.integriti), akar: B.akar ? BEND.akar : 0, garam: g0 }; });
  }
  function semakBend(p) { var e = sekat(p), x; if (e) { return e; } x = ambil(p); return x.audit ? 'Jawab audit parti dahulu.' : x.bendIdx && idx(p) - x.bendIdx < BEND.jeda ? 'Boleh ditukar semula dalam ' + (BEND.jeda - idx(p) + x.bendIdx) + ' bulan.' : (Number(p.ap) || 0) < BEND.ap ? 'AP tidak mencukupi.' : ''; }
  function pilihBend(id) {
    var p = S().loadPlayer(), e = semakBend(p); if (e) { return { ok: false, ralat: e }; } var c = calonBend(p).filter(function (z) { return z.id === id; })[0]; if (!c) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } var x = ambil(p), kes = { ap: -BEND.ap, kesetiaan: { ajk: BEND.ajk } }; if (c.akar) { kes.kesetiaan.akarUmbi = c.akar; }
    x.bend = { nama: c.nama, cekap: c.cekap, integriti: c.integriti, garam: c.garam, pilih: true }; x.bendIdx = idx(p); return jawab(simpan(x, kes, 'Bendahari baharu: ' + c.nama), c.nama + ' kini Bendahari parti. Kesetiaan AJK ' + BEND.ajk + (c.akar ? ', Akar Umbi +' + c.akar : '') + '.');
  }

  /* ---------- Bulanan ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!sah(p)) { return { peristiwa: ev }; } var pr = presiden(p); if (!pr && !p.kparti && pangkat(p) < CONFIG.LIHAT) { return { peristiwa: ev }; }
    var x = ambil(p), r = rng(o, p, 'bulan'), Y = CONFIG.YURAN[x.yuran], op = operasi(p, x), yu = kutipYuran(p, x), kes = {}, patch = {}, th = parseInt(p.tahun, 10), stok = 0;
    if (x.audit && pr && idx(p) > x.audit.idx) { var au = audit('sembunyi', o); ev.push({ jenis: 'kparti', mesej: '🧾 Audit parti tidak dijawab. ' + au.mesej }); p = Sv.loadPlayer(); x = ambil(p); }
    if (x.stok) { var B = CONFIG.BARANG[x.stok.id], M = CONFIG.PERMINTAAN, nis = clamp((x.stok.minta + (r() * 2 - 1) * M.rawak) / M.rujuk, 0, 1.3); stok = Math.round(j(p, B.kos + B.untung) * nis / 100) * 100; x.stok = null; ev.push({ jenis: 'kparti', mesej: B.ikon + ' Jualan barangan parti: ' + rm(stok) + (stok < j(p, B.kos) ? ' (rugi).' : '.') }); }
    if (x.belanjaTahun !== th) { x.belanjaTahun = th; x.belanja = 0; x.danaAwal = Math.max(0, Number(x.dana) || 0); }
    if (!pr) { yu = Math.max(yu, op); x.gelap = 0; x.audit = null; }                                   // Presiden NPC mengurus dengan seimbang
    x.lepas = { yuran: yu, derma: x.bulan.derma, barang: x.bulan.barang, operasi: -op, program: x.bulan.program, caruman: caruman(p), carumanLain: carumanLain(p).n }; x.lepas.bersih = x.lepas.caruman + x.lepas.carumanLain + x.lepas.yuran + x.lepas.derma + x.lepas.barang + x.lepas.operasi + x.lepas.program; x.bulan = kosong(); x.bulan.barang = stok;   // v16.64 (baris 206): hasil jualan direkod pada bulan ia diterima
    x.dana += yu + stok + x.lepas.caruman + x.lepas.carumanLain; var T = CONFIG.TIRIS; if (pr && x.bend.integriti < T.had && r() < (T.had - x.bend.integriti) / T.bahagi && x.dana > 0) { var hl = Math.round(x.dana * T.kadar / 100) * 100; x.dana -= hl; ev.push({ jenis: 'kparti', mesej: '🕳️ Ketirisan dalam dana parti: ' + rm(hl) + ' hilang.' }); }
    x.ahli = b1(clamp(x.ahli + Y.ahli, 40, 200));
    if (x.dana < op) { patch = ubahKekuatan(p, x, CONFIG.KOSONG); belanja(x, Math.max(0, x.dana)); if (pr) { ev.push({ jenis: 'kparti', mesej: '⚠️ Dana parti habis. Operasi dipotong, Kekuatan parti ' + CONFIG.KOSONG + '.' }); } }
    else { belanja(x, op); if (p.parti !== 'PSENDIRI') { if (x.dana >= op * CONFIG.RIZAB && x.kekuatan < 70) { ubahKekuatan(p, x, 0.4); } else if (x.kekuatan > 70) { ubahKekuatan(p, x, -0.2); } } }
    if (pr && parseInt(p.bulan, 10) === 12) {
      var lb = x.belanja > bajet(p, x); kes.kesetiaan = { perwakilan: lb ? CONFIG.LEBIH : CONFIG.JIMAT }; if (x.gelap > 0) { x.audit = { jumlah: x.gelap, idx: idx(p) }; }
      ev.push({ jenis: 'kparti_audit', mesej: '🧾 Audit tahunan parti. ' + (x.audit ? 'Ada wang tanpa resit. Perwakilan mahu jawapan.' : 'Penyata parti bersih.') + ' ' + (lb ? 'Belanja melebihi bajet: Perwakilan ' + CONFIG.LEBIH + '.' : 'Belanja dalam bajet: Perwakilan +' + CONFIG.JIMAT + '.') });
    }
    simpan(x, kes, null, patch); return { peristiwa: ev };
  }

  /** v16.40 (baris 142): belanja luar kad ini (Gerakan Parti Negeri) menggunakan dana parti. Pulang { sebab } atau { kparti }. */
  function guna(p, n) {
    var e = sekat(p); if (e) { return { sebab: e }; } var x = ambil(p); if (x.dana < n) { return { sebab: 'Dana parti tidak mencukupi.' }; } belanja(x, n); x.bulan.program -= n; return { sebab: '', kparti: x };
  }
  function keadaan(p) {
    if (!sah(p)) { return null; } var pr = presiden(p); if (!pr && pangkat(p) < CONFIG.LIHAT) { return null; } var x = ambil(p), op = operasi(p, x), yu = kutipYuran(p, x), bj = bajet(p, x), sm = {}; if (!pr) { yu = Math.max(yu, op); }
    function peta(def, fn) { return Object.keys(def).map(function (id) { return Object.assign({ id: id, ikon: def[id].ikon, nama: def[id].nama }, fn(id, def[id])); }); }
    return { urus: pr, dana: x.dana, yuran: yu, derma: x.bulan.derma, barang: x.bulan.barang, operasi: -op, program: x.bulan.program, caruman: caruman(p), carumanLain: carumanLain(p), bersih: caruman(p) + carumanLain(p).n + yu + x.bulan.derma + x.bulan.barang - op + x.bulan.program, lepas: x.lepas, ahli: x.ahli, kekuatan: kekuatan(p, x), arah: x.dana < op ? CONFIG.KOSONG : p.parti !== 'PSENDIRI' && x.dana >= op * CONFIG.RIZAB && x.kekuatan < 70 ? 0.4 : 0,
      yuranId: x.yuran, yuranKunci: x.yuranTahun === parseInt(p.tahun, 10), pilihYuran: peta(CONFIG.YURAN, function (id, d) { return { ket: d.ket, harga: d.harga, kutip: kutipYuran(p, x, id) }; }),
      pilihDerma: peta(CONFIG.DERMA, function (id, d) { return { ap: d.ap, jumlah: j(p, d.jumlah), sebab: semakDerma(p, x, id) }; }), permintaan: permintaan(p), stok: x.stok, pilihBarang: peta(CONFIG.BARANG, function (id, d) { return { kos: j(p, d.kos), untung: j(p, d.untung), kekuatan: d.kekuatan || 0, sebab: semakBarang(p, x, id) }; }),
      pilihProgram: peta(CONFIG.PROGRAM, function (id, d) { return { kos: j(p, d.kos), kesan: kesanTeks(d), tahunan: !!d.tahunan, had: d.had || 0, sebab: semakProgram(p, x, id) }; }), calon: { kos: j(p, CONFIG.CALON.kos), sebab: semakCalon(p, x) }, bajet: bj, belanja: x.belanjaTahun === parseInt(p.tahun, 10) ? x.belanja : 0, audit: pr ? x.audit : null, bend: x.bend, calonBend: pr ? calonBend(p) : [], semakBend: pr ? semakBend(p) : '' };
  }
  return { bajet: bajet, caruman: caruman, carumanLain: carumanLain, ambil: ambil, tambahKuat: tambahKuat, CONFIG: CONFIG, keadaan: keadaan, tukarYuran: tukarYuran, derma: derma, tempah: tempah, program: program, calon: calon, audit: audit, calonBend: calonBend, pilihBend: pilihBend, BEND: BEND, guna: guna, prosesBulan: prosesBulan, bonusPRU: function (p) { return bonusPRU(p) + bonusAset(p); }, ofsetPop: ofsetPop, skala: skala, rm: rm };
});
/* js/kewangan-parti-ui.js */
;/* ==========================================================================
   Nusa Politik — js/kewangan-parti-ui.js   (v16.37)
   Kad Kewangan Parti (Tindakan › Parti): Penyata, Sumber, Barangan, Belanja, Bendahari. Audit Disember dalam "Perlu perhatian". Logik: js/kewangan-parti.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var K = W.MyPolitikKewanganParti, D = W.document, tab = 'penyata'; if (!K) { return; }
  var esc = W.NusaAsas.esc;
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
/* js/tukar-kerajaan.js */
;/* ==========================================================================
   Nusa Politik — js/tukar-kerajaan.js   (v16.38, maklum balas baris 130, mockup v16-tukar-kerajaan dipersetujui)
   Tukar kerajaan di tengah penggal. Presiden parti dalam kerajaan (PM daripada gabungan lain) menarik sokongan, mencari 112 dan menghadap Istana.
     Syarat: Presiden + Ahli Parlimen, parti terbesar dalam gabungan sendiri, penggal 12 bulan, tiada pilihan raya dalam 6 bulan, sekali setiap penggal.
     Rundingan senyap: tiga pusingan, 2 AP, satu blok setiap pusingan (Kesediaan js/rundingan.js). Risiko bocor 15% / 35% / 55%. Bocor = dipecat daripada Kabinet.
     Istana: peluang ikut lebihan majoriti. Berjaya = PM (Kestabilan 45, Populariti −6, Akar Umbi −5, janji 3 bulan, "pintu belakang" 12 bulan).
     Gagal = Reputasi −12, Perwakilan −10, jawatan hilang, Hubungan −25; kemudian PM kekal 60% / Parlimen dibubarkan 25% / berdamai 15%.
   State p.tukar = { penggal, fasa:'runding'|'tamat', pusingan, setuju:[kod], tolak:{kod:n}, log, hasil }, p.pintuBelakang = { hingga, terang }
   ANDAIAN: semua peluang ialah anggaran permainan. Parti Sarawak, dan parti yang belum memilih rakan kerajaan, tidak boleh memulakan langkah ini.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikTukarKerajaan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function RG() { return modul('MyPolitikRundingan', 'rundingan.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var rngLalai = Math.random; function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = { MAJORITI: 112, JUMLAH: 222, PENGGAL: 12, SEBELUM: 6, PUSINGAN: 3, AP: 2, BOCOR: [0.15, 0.35, 0.55], ULANG: -10,
    MAHU: { PH: 'mahu Timbalan PM', PN: 'mahu Timbalan PM', BN: 'mahu Timbalan PM', GPS: 'mahu tuntutan Sarawak', GRS: 'mahu tuntutan Sabah', BEBAS: 'mahu peruntukan kawasan' },
    ISTANA: { asas: 0.22, lebihan: 0.1, min: 0.1, maks: 0.92 }, JANJI: 3, PINTU: 12, PINTU_POP: -0.3, TERANG: { ap: 2, pop: 3 },
    JAYA: { stabil: 45, pop: -6, akar: -5 }, GAGAL: { reputasi: -12, perwakilan: -10, hubungan: -25, pmKekal: 0.6, bubar: 0.85 }, KANTOI: { reputasi: -6, hubungan: -25 } };

  function mp(p) { var P = PR(); return (P.semuaStatus ? P.semuaStatus(p) : []).filter(function (x) { return x && x.jenis === 'MP'; })[0] || null; }
  function adalahPM(p) { var k = KB().getKabinet(p); return !!(k.hasGovernmentRole && k.roleLevel === 'PERDANA_MENTERI'); }
  function kunci(p) { var k = p.kerusiNasional || {}; return k.tahun + '-' + k.bulan; }
  /** Gabungan sendiri (js/gabungan-sendiri.js): kerusi PH, BN, PN dan lain-lain direkod terus dalam kn.gs. */
  function petaGS(p, k) {
    var z = k.gs, dalam = k.gabungan, ambil = dalam.reduce(function (a, g) { return a + (g === 'BEBAS' ? 0 : Number(z[g]) || 0); }, 0), bb = dalam.indexOf('BEBAS') >= 0 ? Number(z.LAIN) || 0 : 0, rakan = Math.max(0, k.rakan - ambil - bb), hub = Number(PR().getPRU(p).hubunganGabungan) || 50;
    var semua = [['PH', 45], ['BN', 60], ['PN', 45], ['BEBAS', 60]].map(function (x) { var n = x[0] === 'BEBAS' ? k.bebas + bb : Number(z[x[0]]) || 0; return { kod: x[0], slot: x[0] === 'BEBAS' ? 'BEBAS' : x[0] === 'PN' ? 'PN' : 'PH', nama: x[0] === 'BEBAS' ? 'GPS, GRS dan bebas' : RG().CONFIG.NAMA[x[0]], n: n, kesediaan: clamp(Math.round(x[1] + ((Number(p.reputasi) || 50) - 50) * 0.2 + (hub - 50) * 0.2), 5, 90), sebab: '' }; }).filter(function (x) { return x.n > 0; });
    var pm = semua.filter(function (x) { return dalam.indexOf(x.kod) >= 0 && x.kod !== 'BEBAS'; }).sort(function (a, b) { return b.n - a.n; })[0]; if (!pm) { return null; }
    return { gs: true, ka: { parti: k.parti, rakan: rakan, bebas: k.bebas + bb }, sendiri: k.parti + rakan, pm: pm, kini: k.parti + k.rakan, calon: semua.filter(function (x) { return x.kod !== pm.kod; }).map(function (x) { return Object.assign(x, { dalam: dalam.indexOf(x.kod) >= 0, mahu: CONFIG.MAHU[x.kod] }); }) };
  }
  /** Kerusi sebelum gabungan semasa dibentuk (parti + gabungan sendiri) dan calon rakan. null jika tidak berkenaan. */
  function peta(p) {
    var k = p && p.kerusiNasional, R = RG(), g = R && R.gabPemain(p); if (k && k.kerajaan && k.gs && p.parti === 'PSENDIRI' && Array.isArray(k.gabungan) && k.gabungan.length) { return petaGS(p, k); } if (!g || (k && k.pecah) || !k || !k.kerajaan || !Array.isArray(k.gabungan) || !k.gabungan.length) { return null; }
    var n = PR().getPRU(p).nasional, u = k.ubah || {}, bb = n && n.tahun === k.tahun && n.bulan === k.bulan ? Number(n.ambilBebas) || 0 : 0, rakan = clamp(k.rakan + (Number(u.PH) || 0) + (Number(u.PN) || 0) - bb, 0, k.rakan), bebas = k.bebas + bb;
    var ka = { tahun: k.tahun, bulan: k.bulan, parti: k.parti, rakan: rakan, bebas: bebas, pembangkang: CONFIG.JUMLAH - k.parti - rakan - bebas, kerajaan: false, dun: k.dun }, semua = R.calonDari(p, ka, PR().getPRU(p).hubunganGabungan);
    var dalam = semua.filter(function (x) { return k.gabungan.indexOf(x.kod) >= 0 && x.kod !== 'BEBAS'; }).sort(function (a, b) { return b.n - a.n; }), pm = dalam[0]; if (!pm) { return null; }
    return { ka: ka, sendiri: k.parti + rakan, pm: pm, kini: k.parti + k.rakan, calon: semua.filter(function (x) { return x.kod !== pm.kod; }).map(function (x) { return Object.assign({}, x, { dalam: k.gabungan.indexOf(x.kod) >= 0, mahu: CONFIG.MAHU[x.kod] }); }) };
  }
  function rekod(p) { var t = p && p.tukar; return t && t.penggal === kunci(p) ? salin(t) : null; }
  function syarat(p) {
    var P = PR(), pr = P.getPRU(p), k = p.kerusiNasional || {}, m = mp(p), t = rekod(p);
    var z = peta(p); return [{ ok: P.adalahPresiden(p) && !!m && m.kerajaan !== false, teks: 'Presiden parti dan Ahli Parlimen kerajaan' }, { ok: !!z && (!!z.gs || k.parti * 2 >= z.sendiri), teks: 'Parti terbesar dalam gabungan sendiri' },
      { ok: idx(p) - (k.tahun * 12 + k.bulan) >= CONFIG.PENGGAL, teks: 'Penggal sudah 12 bulan' }, { ok: !t, teks: 'Belum digunakan penggal ini' }, { ok: !pr.aktif && pr.tahunPRU * 12 + pr.bulanPRU - idx(p) > CONFIG.SEBELUM, teks: 'Tiada pilihan raya dalam 6 bulan' }];
  }
  function simpan(t, kesan, nama, patch) { return S().applyEffects(kesan || {}, { kiraTindakan: !!nama, patch: Object.assign({ tukar: t }, patch || {}), log: nama ? { tindakan: 'tukar_kerajaan', nama: nama, peringkat: 'pusat' } : undefined }); }
  function mula() {
    var p = S().loadPlayer(); if (!p || adalahPM(p) || !peta(p) || syarat(p).some(function (x) { return !x.ok; })) { return { ok: false, ralat: 'Syarat belum dipenuhi.' }; }
    var r = simpan({ penggal: kunci(p), fasa: 'runding', pusingan: 0, setuju: [], tolak: {}, log: [], idx: idx(p) }, {}, 'Memulakan rundingan senyap'); return r.ok ? { ok: true, mesej: 'Rundingan senyap bermula.' } : { ok: false, ralat: r.ralat };
  }
  function sedia(x, t) { return clamp(x.kesediaan + (t.tolak[x.kod] || 0) * CONFIG.ULANG, 0, 95); }
  function jumlah(z, t) { return z.sendiri + z.calon.reduce(function (a, x) { return a + (t.setuju.indexOf(x.kod) >= 0 ? x.n : 0); }, 0); }
  function peluangIstana(j) { var I = CONFIG.ISTANA; return j < CONFIG.MAJORITI ? 0 : clamp(I.asas + I.lebihan * (j - CONFIG.MAJORITI), I.min, I.maks); }
  function aktif(p) { var t = rekod(p); return t && t.fasa === 'runding' ? t : null; }

  function dekati(kod, o) {
    var p = S().loadPlayer(), t = aktif(p), z = t && peta(p), r = rng(o); if (!z) { return { ok: false, ralat: 'Tiada rundingan.' }; } var x = z.calon.filter(function (c) { return c.kod === kod; })[0];
    if (!x || t.setuju.indexOf(kod) >= 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (t.pusingan >= CONFIG.PUSINGAN) { return { ok: false, ralat: 'Tiga pusingan sudah digunakan.' }; } if ((Number(p.ap) || 0) < CONFIG.AP) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var ya = r() * 100 < sedia(x, t), kantoi = r() < CONFIG.BOCOR[t.pusingan]; t.pusingan++; if (ya) { t.setuju.push(kod); } else { t.tolak[kod] = (t.tolak[kod] || 0) + 1; }
    if (kantoi) { return bocor(p, t); }
    var h = simpan(t, { ap: -CONFIG.AP }, 'Rundingan senyap'); return h.ok ? { ok: true, setuju: ya, mesej: x.nama + (ya ? ' bersetuju menyokong anda.' : ' menolak tawaran anda.') } : { ok: false, ralat: h.ralat };
  }
  function bocor(p, t) {
    var C = CONFIG.KANTOI, pr = salin(PR().getPRU(p)); t.fasa = 'tamat'; t.hasil = 'bocor'; pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + C.hubungan, 0, 100);
    var h = simpan(t, { ap: -CONFIG.AP, reputasi: C.reputasi }, 'Rundingan bocor kepada PM', { pru: pr }); if (!h.ok) { return { ok: false, ralat: h.ralat }; } KB().lucutJawatan('Rundingan anda bocor.');
    return { ok: true, bocor: true, mesej: 'Rundingan bocor! PM memecat anda daripada Kabinet. Reputasi ' + C.reputasi + ', Hubungan gabungan ' + C.hubungan + '.' };
  }
  function batal() { var p = S().loadPlayer(), t = aktif(p); if (!t) { return { ok: false, ralat: 'Tiada rundingan.' }; } t.fasa = 'tamat'; t.hasil = 'batal'; var h = simpan(t, {}, 'Rundingan senyap dibatalkan'); return h.ok ? { ok: true, mesej: 'Rundingan dibatalkan. Tiada siapa tahu.' } : { ok: false, ralat: h.ralat }; }

  /** Kad kerusi dan rekod PRU baharu bagi susunan rakan yang diberi. */
  function susun(p, z, kods) {
    var u = { PH: 0, PN: 0 }, bb = 0, tambah = 0; z.calon.forEach(function (x) { if (kods.indexOf(x.kod) < 0) { return; } tambah += x.n; if (x.slot === 'BEBAS') { bb += x.n; } else { u[x.slot] -= x.n; } });
    var k = salin(p.kerusiNasional), pr = salin(PR().getPRU(p)), ada = kods.length > 0; k.rakan = z.ka.rakan + tambah; k.bebas = z.ka.bebas - bb; k.pembangkang = CONFIG.JUMLAH - k.parti - k.rakan - k.bebas; k.kerajaan = k.parti + k.rakan >= CONFIG.MAJORITI; if (z.gs) { u = { PH: 0, PN: 0 }; k.pecah = { PH: 0, PN: 0 }; [z.pm].concat(z.calon).forEach(function (x) { if (x.slot !== 'BEBAS' && kods.indexOf(x.kod) < 0) { k.pecah[x.slot] += x.n; } }); }
    delete k.bil; k.ubah = u; k.pecahTetap = false; k.npcGabungan = false; if (ada) { k.gabungan = kods.slice(); } else { delete k.gabungan; }
    var lama = pr.nasional && pr.nasional.tahun === k.tahun && pr.nasional.bulan === k.bulan ? pr.nasional : { tahun: k.tahun, bulan: k.bulan, jumlah: CONFIG.JUMLAH, majoriti: CONFIG.MAJORITI, hubungan: Number(pr.hubunganGabungan) || 50 };
    var n = Object.assign({}, lama, { parti: k.parti, rakan: k.rakan, pembangkang: CONFIG.JUMLAH - k.parti - k.rakan, status: k.kerajaan ? 'GABUNGAN' : 'PEMBANGKANG', bolehPM: k.kerajaan, peluangPM: k.kerajaan ? 100 : 0, rakanPM: false, selesai: true, hasil: k.kerajaan ? 'PM' : 'PEMBANGKANG', ubah: u, ambilBebas: bb }); if (ada) { n.gabungan = kods.slice(); } else { delete n.gabungan; } delete n.perjanjian; delete n.meja; delete n.bil;
    if (k.kerajaan) { var tp = z.calon.filter(function (x) { return kods.indexOf(x.kod) >= 0 && /^(PH|PN|BN)$/.test(x.kod); }).sort(function (a, b) { return b.n - a.n; })[0]; n.perjanjian = { tpm: tp ? tp.kod : null, menteri: 3, janji: kods.slice() }; }
    pr.nasional = n; [pr.status, pr.statusKedua].forEach(function (s) { if (s && s.jenis === 'MP') { s.kerajaan = k.kerajaan; } }); return { kn: k, pru: pr };
  }
  function menghadap(o) {
    var p = S().loadPlayer(), t = aktif(p), z = t && peta(p), r = rng(o); if (!z) { return { ok: false, ralat: 'Tiada rundingan.' }; } var j = jumlah(z, t); if (j < CONFIG.MAJORITI) { return { ok: false, ralat: 'Belum mencukupi 112 akuan.' }; }
    var jaya = r() < peluangIstana(j), tarik = 2 + Math.floor(r() * 3), sah = jaya ? Math.max(CONFIG.MAJORITI, j - tarik) : CONFIG.MAJORITI - 1 - Math.floor(r() * 4), h; t.fasa = 'tamat'; t.sah = sah;
    if (jaya) {
      var J = CONFIG.JAYA, s = susun(p, z, t.setuju), PP = modul('MyPolitikPopulariti', 'populariti.js'), pp = PP ? PP.getPP(p) : null, i = idx(p); t.hasil = 'jaya'; s.pru.hubunganGabungan = 50; if (pp) { pp.nilai = clamp(pp.nilai + J.pop, PP.CONFIG.MIN, PP.CONFIG.MAKS); }
      var patch = { kerusiNasional: s.kn, pru: s.pru, jemaah: null, pm: null, pintuBelakang: { hingga: i + CONFIG.PINTU, terang: false, penggal: t.penggal }, janjiGabungan: (Array.isArray(p.janjiGabungan) ? p.janjiGabungan : []).filter(function (x) { return x.negeri; }).concat(t.setuju.map(function (k) { return { kod: k, tahun: s.kn.tahun, bulan: s.kn.bulan, mula: i, tamat: i + CONFIG.JANJI, maju: 0 }; })) };
      if (pp) { patch.popParti = pp; } h = simpan(t, { kesetiaan: { akarUmbi: J.akar } }, 'Kerajaan bertukar: ' + sah + ' akuan sah', patch); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
      KB().lantikKanan('PERDANA_MENTERI'); var M = modul('MyPolitikPM', 'pm.js'); if (M) { var m = M.getPM(S().loadPlayer()); m.cabinetStability = J.stabil; S().applyEffects({}, { kiraTindakan: false, patch: { pm: m } }); }
      return { ok: true, jaya: true, sah: sah, gabungan: t.setuju.slice(), mesej: 'Istana mengesahkan ' + sah + ' akuan. Anda dilantik sebagai Perdana Menteri.' };
    }
    var G = CONFIG.GAGAL, q = r(), akibat = q < G.pmKekal ? 'kekal' : q < G.bubar ? 'bubar' : 'damai', s2 = akibat === 'kekal' ? susun(p, z, []) : { kn: salin(p.kerusiNasional), pru: salin(PR().getPRU(p)) }; t.hasil = akibat; s2.pru.hubunganGabungan = clamp((Number(s2.pru.hubunganGabungan) || 50) + G.hubungan, 0, 100);
    h = simpan(t, { reputasi: G.reputasi, kesetiaan: { perwakilan: G.perwakilan } }, 'Gagal menukar kerajaan: ' + sah + ' akuan sah', { kerusiNasional: s2.kn, pru: s2.pru }); if (!h.ok) { return { ok: false, ralat: h.ralat }; } KB().lucutJawatan('Percubaan menukar kerajaan gagal.');
    var ev = []; if (akibat === 'bubar') { var b = PR().isytihar('krisis', o); ev = b && b.peristiwa || []; } return { ok: true, jaya: false, sah: sah, akibat: akibat, peristiwa: ev, mesej: 'Majoriti tidak cukup.' };
  }

  function pintu(p) { var x = p && p.pintuBelakang; return x && x.hingga > idx(p) && adalahPM(p) ? x : null; }
  function terang() {
    var p = S().loadPlayer(), x = pintu(p), T = CONFIG.TERANG; if (!x || x.terang) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if ((Number(p.ap) || 0) < T.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; } var y = salin(x), PP = modul('MyPolitikPopulariti', 'populariti.js'), pp = PP.getPP(p); y.terang = true; pp.nilai = clamp(pp.nilai + T.pop, PP.CONFIG.MIN, PP.CONFIG.MAKS);
    var h = S().applyEffects({ ap: -T.ap }, { patch: { pintuBelakang: y, popParti: pp }, log: { tindakan: 'tukar_kerajaan', nama: 'Menerangkan pertukaran kerajaan', peringkat: 'pusat' } }); return h.ok ? { ok: true, mesej: 'Rakyat mendengar penjelasan anda. Populariti +' + T.pop + '.' } : { ok: false, ralat: h.ralat };
  }
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; } var t = aktif(p), x = pintu(p);
    if (t && (!peta(p) || adalahPM(p) || PR().getPRU(p).aktif)) { t.fasa = 'tamat'; t.hasil = 'luput'; simpan(t, {}); }
    else if (t && idx(p) > t.idx && rng(o)() < 0.1) { var b = bocor(Object.assign({}, p, { ap: 99 }), t); if (b.ok) { ev.push({ jenis: 'tukar_kerajaan', mesej: '🤫 ' + b.mesej }); } }
    if (x) { var PP = modul('MyPolitikPopulariti', 'populariti.js'), pp = PP.getPP(p); pp.nilai = Math.round(clamp(pp.nilai + CONFIG.PINTU_POP, PP.CONFIG.MIN, PP.CONFIG.MAKS) * 10) / 10; Sv.applyEffects({}, { kiraTindakan: false, patch: { popParti: pp } }); }
    return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!p || p.tamat) { return null; } var x = pintu(p); if (x) { return { pintu: x, baki: x.hingga - idx(p) }; } if (adalahPM(p) || !PR().adalahPresiden(p) || !mp(p)) { return null; } var z = peta(p); if (!z) { return null; }
    var t = rekod(p), sy = syarat(p), a = aktif(p), j = a ? jumlah(z, a) : z.sendiri;
    return { sendiri: z.sendiri, pm: z.pm, kini: z.kini, keluar: z.kini - z.sendiri, syarat: sy, boleh: sy.every(function (y) { return y.ok; }), aktif: a, rekod: t, jumlah: j, peluang: peluangIstana(j), bocor: a && a.pusingan < CONFIG.PUSINGAN ? CONFIG.BOCOR[a.pusingan] : null, calon: z.calon.map(function (c) { return Object.assign({}, c, { kesediaan: a ? sedia(c, a) : c.kesediaan, setuju: !!a && a.setuju.indexOf(c.kod) >= 0 }); }) };
  }
  return { CONFIG: CONFIG, keadaan: keadaan, peta: peta, syarat: syarat, mula: mula, dekati: dekati, batal: batal, menghadap: menghadap, terang: terang, prosesBulan: prosesBulan, setRng: function (f) { rngLalai = f || Math.random; } };
});
/* js/jatuh-rakan.js */
;/* ==========================================================================
   Nusa Politik — js/jatuh-rakan.js   (v16.68, maklum balas baris 190, mockup v16-jatuhkan-rakan dipersetujui)
   Jatuhkan parti rakan dalam gabungan sendiri (BN, PH, PN).
     1. Pilih satu sasaran dan satu matlamat setiap penggal: lemah (Bahagian ke atas), rampas kerusi (Majlis Tertinggi), singkir (Presiden).
     2. Kempen senyap: tiga langkah, satu sebulan. Setiap langkah boleh terbongkar; jika terbongkar, pemain mesti menjawab.
     3. Singkir: undian Majlis Tertinggi gabungan (dua pertiga), dengan janji kepada rakan lain; rakan ganti dan wakil Bebas boleh dipujuk dahulu.
     4. Kerusi rakan yang disingkir dikira bebas sehingga PRU berikutnya. Jika majoriti hilang: pembangkang atau Parlimen dibubarkan.
   Kesan PRU berikutnya: faktorNasional() dan bonusKempen() (js/pru.js). Semua kesan tamat apabila kerusi nasional baharu direkod.
   State p.jr = { kunci, sasaran, matlamat, fasa:'kempen'|'bongkar'|'undi'|'tamat', n, langkah:[], risiko, akhir:idx, kuat:{kod:n}, undi, janji:[kod], ganti, hasil, balas, turun }
   Parti sendiri, parti yang bertukar gabungan dan parti Sabah / Sarawak mempunyai sistem gabungan sendiri dan tidak terlibat.
   ANDAIAN: kekuatan, pecahan kerusi rakan, undi dan peluang ialah angka permainan, bukan penilaian parti sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikJatuhRakan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function KP() { return modul('MyPolitikKerusiParti', 'kerusi-parti.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function TK() { return modul('MyPolitikTukarKerajaan', 'tukar-kerajaan.js'); }
  function RG() { return modul('MyPolitikRundingan', 'rundingan.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(o) { return (o && o.rng) || Math.random; }

  var CONFIG = {
    BAHAGIAN: { BN: { UMNO: 26, MCA: 3, MIC: 1.5, PPP: 0.5 }, PH: { PKR: 31, DAP: 38, AMANAH: 8 }, PN: { PAS: 43, BERSATU: 25, GERAKAN: 1 } }, KOMPONEN: 0.6,
    UTAMA: { BN: 'UMNO', PH: 'PKR', PN: 'PAS' },
    MATLAMAT: { lemah: { pangkat: 4 }, rampas: { pangkat: 8 }, singkir: { pangkat: 12 } }, LANGKAH: 3, SEBELUM: 3,
    TINDAK: { serang: { ap: 1, kuat: -6, risiko: 0.10 }, pikat: { ap: 2, kuat: -10, risiko: 0.20 }, masuk: { ap: 2, kuat: -8, risiko: 0.15, undi: 2 } },
    BONGKAR: { hub: -15, rep: -4, maaf: { hub: 7, rep: -3 }, nafi: { percaya: 0.55, hub: -10, rep: -3 }, teruskan: { akar: 4, hub: -25 } },
    LEMAH: { hub: -4 }, RAMPAS: { hub: -10, kerusi: 0.06 },
    UNDI: { utama: 8, kecil: 5, rakan: 4, asas: 0.35, janji: 0.35, ambang: 2 / 3 }, JANJI: { ap: 1, maks: 2 },
    GANTI: { ap: 2 }, BEBAS: { ap: 2, peluang: 0.6, maks: 4 },
    JAYA: { hub: -12, pop: -5, campuran: -4, balas: 0.4, tigaPenjuru: -3, hilang: 0.7 }, GAGAL: { hub: -15, rep: -3 }, BUBAR: 0.5
  };

  function hub(p) { return clamp(Number(PR().getPRU(p).hubunganGabungan) || 50, 0, 100); }
  function gab(p) { var K = KP(); if (!p || p.tamat || p.parti === 'PSENDIRI' || !K) { return null; } var T = modul('MyPolitikTukarGabungan', 'tukar-gabungan.js'), g = K.gabunganParti(p.parti); return g && !(T && T.kini(p)) ? g : null; }
  function kunci(p) { var k = p.kerusiNasional; return k ? k.tahun + '-' + k.bulan : ''; }
  function rekod(p) { var x = p && p.jr; return x && kunci(p) && x.kunci === kunci(p) ? salin(x) : null; }
  function pangkat(p) { var J = modul('MyPolitikJawatan', 'jawatan.js'); return PR().adalahPresiden(p) ? 12 : J ? Number(J.pangkatTertinggi(p)) || 0 : 0; }
  /** Rakan luar (Rundingan Pasca PRU) tidak dikira sebagai parti komponen. */
  function rakanDalam(p) { var k = p.kerusiNasional, z = null; if (Array.isArray(k.gabungan) && k.gabungan.length) { try { z = TK().peta(p); } catch (e) { z = null; } } return Math.max(0, z ? z.ka.rakan : k.rakan); }
  /** Parti komponen lain: [{ kod, n (kerusi anggaran), kuat, hub }]. */
  function rakan(p) {
    var g = gab(p), k = p && p.kerusiNasional; if (!g || !k) { return []; } var B = CONFIG.BAHAGIAN[g], l = Object.keys(B).filter(function (z) { return z !== p.parti; }), x = rekod(p), t = l.reduce(function (a, z) { return a + B[z]; }, 0), ada = Math.round((x && x.hasil === 'singkir' ? rakanDalam(p) + (x.nKeluar || 0) : rakanDalam(p)) * CONFIG.KOMPONEN), r = S().rngBerbenih(String(p.id) + '|jr|' + kunci(p)), h0 = hub(p);
    return l.map(function (z) { var asas = Math.round(30 + 35 * Math.sqrt(B[z] / 43) + r() * 12), hb = clamp(Math.round(h0 + (r() - 0.5) * 24), 0, 100); return { kod: z, n: Math.round(ada * B[z] / t), kuat0: asas, kuat: clamp(asas + (x && x.kuat && x.kuat[z] || 0), 5, 100), hub: hb, keluar: !!(x && x.hasil === 'singkir' && x.sasaran === z) }; });
  }
  function satu(p, kod) { return rakan(p).filter(function (z) { return z.kod === kod; })[0] || null; }
  function sebabMula(p, m) {
    var M = CONFIG.MATLAMAT[m]; if (!gab(p)) { return 'Hanya untuk parti dalam BN, PH atau PN.'; } if (!p.kerusiNasional) { return 'Dibuka selepas pilihan raya umum pertama.'; } if (rekod(p)) { return 'Satu sasaran sahaja setiap penggal.'; }
    var pr = PR().getPRU(p); if (pr.aktif || pr.tahunPRU * 12 + pr.bulanPRU - idx(p) <= CONFIG.SEBELUM) { return 'Terlalu dekat dengan pilihan raya.'; } if (!M) { return ''; }
    return pangkat(p) >= M.pangkat ? '' : m === 'lemah' ? 'Perlu jawatan Bahagian ke atas.' : m === 'rampas' ? 'Perlu jawatan Majlis Tertinggi.' : 'Hanya Presiden parti.';
  }
  function simpan(x, kes, nama, patch, main) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ jr: x }, patch || {}), log: nama ? { tindakan: 'jatuh_rakan', nama: nama, peringkat: 'pusat' } : undefined }); }
  function pruHub(p, n) { var pr = salin(PR().getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + n, 0, 100); return pr; }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : r.ralat }; }

  function mula(kod, m) {
    var p = S().loadPlayer(), e = CONFIG.MATLAMAT[m] ? sebabMula(p, m) : 'Pilihan tidak sah.'; if (e) { return gagal(e); } if (!satu(p, kod)) { return gagal('Pilihan tidak sah.'); }
    var h = simpan({ kunci: kunci(p), sasaran: kod, matlamat: m, fasa: 'kempen', n: 0, langkah: [], risiko: 0, akhir: 0, kuat: {}, undi: 0, janji: [] }, {}, 'Kempen senyap bermula'); return h.ok ? { ok: true, mesej: 'Kempen senyap bermula. Tiga langkah, satu sebulan.' } : gagal(h);
  }
  function semakLangkah(p, a) { var x = rekod(p), C = CONFIG.TINDAK[a]; if (!x || x.fasa !== 'kempen' || !C) { return 'Tiada kempen.'; } if (x.akhir === idx(p)) { return 'Satu langkah sahaja setiap bulan.'; } return (Number(p.ap) || 0) < C.ap ? 'AP tidak mencukupi.' : ''; }
  function langkah(a, o) {
    var p = S().loadPlayer(), e = semakLangkah(p, a), r = rng(o); if (e) { return gagal(e); } var x = rekod(p), C = CONFIG.TINDAK[a], B = CONFIG.BONGKAR, kantoi = r() < C.risiko; x.n++; x.langkah.push(a); x.akhir = idx(p); x.risiko = Math.round((1 - (1 - x.risiko) * (1 - C.risiko)) * 100) / 100; x.kuat[x.sasaran] = (x.kuat[x.sasaran] || 0) + C.kuat; x.undi += C.undi || 0;
    if (kantoi) { x.fasa = 'bongkar'; var h = simpan(x, { ap: -C.ap, reputasi: B.rep }, 'Kempen senyap terbongkar', { pru: pruHub(p, B.hub) }, true); return h.ok ? { ok: true, bongkar: true, mesej: 'Kempen anda terbongkar! Hubungan gabungan ' + B.hub + ', Reputasi ' + B.rep + '.' } : gagal(h); }
    h = simpan(x, { ap: -C.ap }, 'Kempen senyap: langkah ' + x.n, {}, true); if (!h.ok) { return gagal(h); } return x.n >= CONFIG.LANGKAH ? selesai(o, 'Kekuatan mereka ' + C.kuat + '.') : { ok: true, mesej: 'Langkah ' + x.n + ' berjaya. Kekuatan mereka ' + C.kuat + '.' };
  }
  function jawab(v, o) {
    var p = S().loadPlayer(), x = rekod(p), B = CONFIG.BONGKAR, r = rng(o); if (!x || x.fasa !== 'bongkar' || ['maaf', 'nafi', 'teruskan'].indexOf(v) < 0) { return gagal('Pilihan tidak sah.'); } var kes = {}, hb = 0, m, terus = true;
    if (v === 'maaf') { hb = B.maaf.hub; kes.reputasi = B.maaf.rep; terus = false; m = 'Anda meminta maaf dan menghentikan kempen. Hubungan gabungan +' + hb + ', Reputasi ' + B.maaf.rep + '.'; }
    else if (v === 'nafi') { if (r() < B.nafi.percaya) { m = 'Orang ramai mempercayai penafian anda. Kempen diteruskan.'; } else { hb = B.nafi.hub; kes.reputasi = B.nafi.rep; terus = false; m = 'Tiada siapa percaya. Kempen dihentikan. Hubungan gabungan ' + hb + ', Reputasi ' + B.nafi.rep + '.'; } }
    else { hb = B.teruskan.hub; kes.kesetiaan = { akarUmbi: B.teruskan.akar }; m = 'Anda mengaku dan meneruskan kempen. Akar Umbi +' + B.teruskan.akar + ', Hubungan gabungan ' + hb + '.'; }
    x.fasa = terus ? 'kempen' : 'tamat'; if (!terus) { x.hasil = 'bongkar'; } var h = simpan(x, kes, 'Menjawab kempen yang terbongkar', { pru: pruHub(p, hb) }); if (!h.ok) { return gagal(h); } if (terus && x.n >= CONFIG.LANGKAH) { return selesai(o, m); } return { ok: true, terus: terus, mesej: m };
  }
  function henti() { var p = S().loadPlayer(), x = rekod(p); if (!x || x.fasa === 'tamat' || x.fasa === 'bongkar') { return gagal('Tiada kempen.'); } x.fasa = 'tamat'; x.hasil = x.n ? 'lemah' : 'batal'; var h = simpan(x, {}, 'Kempen senyap dihentikan'); return h.ok ? { ok: true, mesej: 'Kempen dihentikan. Tiada siapa tahu.' } : gagal(h); }
  function peluangRampas(p) { var x = rekod(p), z = x && satu(p, x.sasaran); return z ? clamp(Math.round((0.95 - z.kuat / 100) * 100) / 100, 0.2, 0.85) : 0; }
  function selesai(o, awal) {
    var p = S().loadPlayer(), x = rekod(p), r = rng(o), hb, m, h, ya = true; if (x.matlamat === 'singkir') { x.fasa = 'undi'; h = simpan(x, {}, null); return h.ok ? { ok: true, mesej: awal + ' Usul singkir boleh dibentang.' } : gagal(h); }
    x.fasa = 'tamat'; if (x.matlamat === 'lemah') { hb = CONFIG.LEMAH.hub; x.hasil = 'lemah'; m = 'Kempen selesai. Mereka akan hilang kerusi pada PRU akan datang.'; } else { ya = r() < peluangRampas(p); hb = CONFIG.RAMPAS.hub; x.hasil = ya ? 'rampas' : 'gagal'; m = ya ? 'Kuota kerusi mereka berpindah kepada parti anda.' : 'Gabungan menolak tuntutan kerusi anda.'; }
    h = simpan(x, {}, 'Kempen terhadap parti rakan: ' + x.hasil, { pru: pruHub(p, hb) }); return h.ok ? { ok: true, tamat: true, jaya: ya, mesej: awal + ' ' + m + ' Hubungan gabungan ' + hb + '.' } : gagal(h);
  }

  /* ---------- undian singkir ---------- */
  function undian(p) {
    var x = rekod(p); if (!x || x.fasa !== 'undi') { return null; } var U = CONFIG.UNDI, besar = CONFIG.UTAMA[gab(p)], l = rakan(p), t = l.filter(function (z) { return z.kod === x.sasaran; })[0], sendiri = p.parti === besar ? U.utama : U.kecil;
    var lain = l.filter(function (z) { return z.kod !== x.sasaran; }).map(function (z) { var j = x.janji.indexOf(z.kod) >= 0; return { kod: z.kod, undi: U.rakan, janji: j, peluang: clamp(Math.round((U.asas + (z.hub - 50) / 100 + (50 - t.kuat) / 100 + (j ? U.janji : 0)) * 100) / 100, 0.05, 0.95) }; }), jum = sendiri + U.rakan + lain.length * U.rakan, perlu = Math.ceil(jum * U.ambang - 1e-9);
    return { sendiri: sendiri, lain: lain, jumlah: jum, perlu: perlu, dijangka: Math.round(sendiri + lain.reduce(function (a, z) { return a + z.undi * z.peluang; }, 0)) };
  }
  /** Kerusi kerajaan sekarang dan selepas sasaran keluar. */
  function kira(p) { var x = rekod(p), k = p.kerusiNasional, z = x && satu(p, x.sasaran); if (!z) { return null; } var j = k.parti + k.rakan, n = Math.min(z.n, k.rakan); return { kerajaan: !!k.kerajaan, kini: j, n: n, selepas: j - n, majoriti: 112, hilang: !!k.kerajaan && j - n < 112 }; }
  function janji(kod) {
    var p = S().loadPlayer(), x = rekod(p), u = undian(p); if (!u || !u.lain.some(function (z) { return z.kod === kod && !z.janji; })) { return gagal('Pilihan tidak sah.'); } if ((Number(p.ap) || 0) < CONFIG.JANJI.ap) { return gagal('AP tidak mencukupi.'); }
    x.janji.push(kod); var h = simpan(x, { ap: -CONFIG.JANJI.ap }, 'Janji kerusi kepada rakan gabungan', {}, true); return h.ok ? { ok: true, mesej: 'Mereka gembira dengan janji 2 kerusi. Sokongan mereka naik.' } : gagal(h);
  }
  function calonGanti(p) {
    var k = p.kerusiNasional, z = null, l = []; try { z = Array.isArray(k.gabungan) && k.gabungan.length ? TK().peta(p) : null; l = z ? z.calon.filter(function (c) { return !c.dalam; }) : RG().calonDari(p, { tahun: k.tahun, bulan: k.bulan, parti: k.parti, rakan: k.rakan, bebas: k.bebas, pembangkang: k.pembangkang, kerajaan: false, dun: k.dun }, hub(p)); } catch (e) { l = []; }
    return l.filter(function (c) { return c.slot !== 'BEBAS' && c.n > 0; }).sort(function (a, b) { return b.kesediaan - a.kesediaan; })[0] || null;
  }
  function tambahRakan(p, slot, n, kod) { var k = salin(p.kerusiNasional); k.ubah = Object.assign({ PH: 0, PN: 0 }, k.ubah || {}); k.rakan += n; if (slot === 'BEBAS') { k.bebas -= n; } else { k.ubah[slot] = (k.ubah[slot] || 0) - n; } k.pembangkang = 222 - k.parti - k.rakan - k.bebas; if (kod) { k.gabungan = (k.gabungan || []).concat([kod]); k.pecahTetap = false; } return k; }
  /** cara: ganti (gabungan luar) | bebas. Sekali setiap satu. */
  function selamat(cara, o) {
    var p = S().loadPlayer(), x = rekod(p), r = rng(o), C = cara === 'ganti' ? CONFIG.GANTI : CONFIG.BEBAS; if (!x || x.fasa !== 'undi' || ['ganti', 'bebas'].indexOf(cara) < 0) { return gagal('Pilihan tidak sah.'); } x.cuba = x.cuba || {}; if (x.cuba[cara]) { return gagal('Sudah dicuba.'); } if ((Number(p.ap) || 0) < C.ap) { return gagal('AP tidak mencukupi.'); } if (!p.kerusiNasional.kerajaan) { return gagal('Hanya untuk parti kerajaan.'); }
    var c = cara === 'ganti' ? calonGanti(p) : null, n = cara === 'ganti' ? (c ? c.n : 0) : Math.min(Number(p.kerusiNasional.bebas) || 0, 1 + Math.floor(r() * C.maks)); if (!n) { return gagal('Tiada calon rakan.'); } x.cuba[cara] = true; var ya = r() < (cara === 'ganti' ? c.kesediaan / 100 : C.peluang);
    var h = simpan(x, { ap: -C.ap }, 'Mencari rakan ganti', ya ? { kerusiNasional: tambahRakan(p, cara === 'ganti' ? c.slot : 'BEBAS', n, c ? c.kod : null) } : {}, true); return h.ok ? { ok: true, jaya: ya, mesej: ya ? 'Sokongan tambahan: +' + n + ' kerusi.' : 'Mereka menolak tawaran anda.' } : gagal(h);
  }
  function bentang(o) {
    var p = S().loadPlayer(), x = rekod(p), u = undian(p), r = rng(o); if (!u) { return gagal('Tiada usul.'); } var dapat = u.sendiri; u.lain.forEach(function (z) { if (r() < z.peluang) { dapat += z.undi; } }); x.fasa = 'tamat'; x.kira = { dapat: dapat, jumlah: u.jumlah, perlu: u.perlu };
    var J = CONFIG.JAYA, G = CONFIG.GAGAL, h; if (dapat < u.perlu) { x.hasil = 'gagal'; h = simpan(x, { reputasi: G.rep }, 'Usul singkir gagal', { pru: pruHub(p, G.hub) }); return h.ok ? { ok: true, lulus: false, kira: x.kira, mesej: 'Usul gagal. Hubungan gabungan ' + G.hub + ', Reputasi ' + G.rep + '.' } : gagal(h); }
    var q = kira(p), k = salin(p.kerusiNasional), pr = pruHub(p, J.hub), adaMP = false; k.rakan -= q.n; k.bebas += q.n; k.pembangkang = 222 - k.parti - k.rakan - k.bebas; x.hasil = 'singkir'; x.nKeluar = q.n; x.bahagian = q.n / Math.max(1, k.rakan + q.n); x.balas = r() < J.balas ? 'lawan' : 'tanding'; var jatuh = q.hilang;
    if (jatuh) { k.kerajaan = false; if (pr.nasional) { pr.nasional = Object.assign({}, pr.nasional, { rakan: k.rakan, pembangkang: 222 - k.parti - k.rakan, status: 'PEMBANGKANG', bolehPM: false, peluangPM: 0, selesai: true, hasil: 'PEMBANGKANG' }); } [pr.status, pr.statusKedua].forEach(function (s) { if (s && s.jenis === 'MP') { s.kerajaan = false; adaMP = true; } }); }
    h = simpan(x, {}, 'Parti rakan disingkirkan daripada gabungan', { kerusiNasional: k, pru: pr }); if (!h.ok) { return gagal(h); } if (KB().laras) { KB().laras({ pop: J.pop }); } var bubar = false, ev = [];
    if (jatuh) { KB().lucutJawatan('Kerajaan hilang majoriti.'); if (r() < CONFIG.BUBAR) { bubar = true; var b = PR().isytihar('krisis', o); ev = b && b.peristiwa || []; } }
    return { ok: true, lulus: true, jatuh: jatuh, bubar: bubar, balas: x.balas, kira: x.kira, n: q.n, peristiwa: ev, mesej: 'Usul lulus. Parti itu keluar daripada gabungan.' };
  }

  /* ---------- kesan PRU berikutnya ---------- */
  /** { parti, rakan } selepas kesan kempen (dipanggil janaNasional sebelum kerusi baharu direkod). */
  function faktorNasional(p, parti, rk) {
    var x = p && rekod(p); if (!x || x.fasa !== 'tamat' || !gab(p) || !(rk > 0)) { return { parti: parti, rakan: rk }; } var z = satu(p, x.sasaran), bh = z ? CONFIG.KOMPONEN * z.n / Math.max(1, rakan(p).reduce(function (a, c) { return a + c.n; }, 0)) : 0, turun = Math.max(0, -(x.kuat[x.sasaran] || 0)) / 100, n = 0;
    if (x.hasil === 'singkir') { var jj = Math.min(parti, (x.janji || []).length); return { parti: parti - jj, rakan: Math.max(0, rk - Math.round(rk * bh * CONFIG.JAYA.hilang)) + jj }; } if (x.hasil === 'rampas') { n = Math.min(rk, Math.max(1, Math.round(parti * CONFIG.RAMPAS.kerusi))); return { parti: parti + n, rakan: rk - n }; }
    n = Math.min(rk, Math.round(rk * bh * turun)); return { parti: parti, rakan: rk - n };
  }
  /** Sokongan kempen pemain pada PRU berikutnya. */
  function bonusKempen(p, profil) { var x = p && rekod(p), n = 0; if (!x || !gab(p)) { return 0; } n += Math.min(4, x.undi || 0); if (x.hasil === 'singkir') { if (x.balas === 'tanding') { n += CONFIG.JAYA.tigaPenjuru; } if (profil === 'MIXED' || profil === 'URBAN') { n += CONFIG.JAYA.campuran; } } return n; }
  function keadaan(p) {
    var g = gab(p); if (!g) { return null; } var x = rekod(p), l = rakan(p);
    return { gab: g, rakan: l, x: x, sasaran: x ? l.filter(function (z) { return z.kod === x.sasaran; })[0] || null : null, mula: { lemah: sebabMula(p, 'lemah'), rampas: sebabMula(p, 'rampas'), singkir: sebabMula(p, 'singkir'), am: sebabMula(p) }, langkah: Object.keys(CONFIG.TINDAK).reduce(function (o, a) { o[a] = semakLangkah(p, a); return o; }, {}), undian: undian(p), kira: x && x.fasa === 'undi' ? kira(p) : null, rampas: x && x.matlamat === 'rampas' ? peluangRampas(p) : 0 };
  }
  function menunggu(p) { var x = rekod(p); return x && gab(p) && x.fasa === 'bongkar' ? 1 : 0; }
  return { CONFIG: CONFIG, keadaan: keadaan, rakan: rakan, mula: mula, langkah: langkah, jawab: jawab, henti: henti, undian: undian, kira: kira, janji: janji, selamat: selamat, bentang: bentang, faktorNasional: faktorNasional, bonusKempen: bonusKempen, menunggu: menunggu };
});
/* js/pikat-parti.js */
;/* ==========================================================================
   Nusa Politik — js/pikat-parti.js   (v17.02, maklum balas baris 347, mockup v16-pikat-parti dipersetujui)
   Presiden parti ketua gabungan (UMNO, PAS, PKR) memikat satu parti komponen gabungan lain setiap penggal.
     1. Sasaran: Setia parti itu kepada gabungannya. Tawaran: kuota kerusi, jawatan menteri, dana parti, satu dasar mereka.
     2. Rundingan senyap dua bulan; satu langkah sebulan; berita boleh bocor.
     3. Gabungan sendiri mengundi: perlu dua pertiga. Rakan yang bimbang boleh dipujuk dengan kuota parti anda.
     4. Kerusi parti itu berpindah sebagai satu blok. Pada PRU berikutnya 80% kerusi mereka mengikut.
     5. Janji mesti ditunaikan dalam 6 bulan selepas PRU; jika tidak mereka keluar dan lawan boleh memikat rakan anda.
   State p.pikat = { kunci, sasaran, dari, slot, n, setia, fasa:'runding'|'undi'|'tamat', tawar:[], bonus, risiko, mula, langkahI, pujuk:[], hasil, tunggu,
                     ahli:[{ kod, dari, slot, n, i, janji:{kod:0|1}, nilai: idx|0 }], lawan:{ kod: mata }, mungkir: idx }
   ANDAIAN: Setia, kerusi, peluang dan undi ialah angka permainan, bukan penilaian parti sebenar. Semua tokoh NPC rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPikatParti = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function JR() { return modul('MyPolitikJatuhRakan', 'jatuh-rakan.js'); }
  function RG() { return modul('MyPolitikRundingan', 'rundingan.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    TAWAR: { kuota: { ikon: '💺', nama: 'Kuota kerusi PRU', mata: 20 }, menteri: { ikon: '🏛️', nama: 'Satu jawatan menteri', mata: 18 }, dana: { ikon: '💰', nama: 'Dana parti', mata: 10, myr: 500000 }, dasar: { ikon: '📜', nama: 'Terima satu dasar mereka', mata: 12 } },
    MULA: { ap: 2, risiko: 30 }, BULAN: 2, LANGKAH: { jamu: { ap: 1, mata: 8, risiko: 10 }, masalah: { ap: 1, mata: 6, setia: -6, risiko: 15 }, tengah: { myr: 50000, risiko: -12 } },
    UNDI: { sendiri: 9, lain: [4, 3, 2], ambang: 2 / 3, bimbang: 60, bimbangTanpa: 40 }, PUJUK: { akarUmbi: -3 },
    JAYA: { lawan: -10, integriti: -3, ikut: 0.8 }, GAGAL: { reputasi: -3, tunggu: 12, rapat: 10 }, SEBELUM: 4,
    TUNAI: { kuota: { ap: 1, akarUmbi: -2 }, menteri: { ap: 1, hub: -3 }, dasar: { ap: 1, reputasi: -1 } }, JANJI: 6, KELUAR: { reputasi: -3 }, BALAS: { bulan: 24, peluang: 0.05, hub: 60 },
    SOLO: { MUDA: 1 }, TAMBAH: { PN: { PEJUANG: 1.2 } }
  };
  function g(p) { var J = JR(), z = J && RG() ? RG().gabPemain(p) : null; return z && J.CONFIG.UTAMA[z] === p.parti && !(p.tg && p.tg.kini) && !/^PSENDIRI$/.test(p.parti) ? z : null; }
  function kunci(p) { var k = p.kerusiNasional; return k ? k.tahun + '-' + k.bulan : ''; }
  function ambil(p) { var x = p && p.pikat && typeof p.pikat === 'object' ? salin(p.pikat) : {}; x.ahli = Array.isArray(x.ahli) ? x.ahli : []; x.lawan = x.lawan || {}; if (x.kunci && x.kunci !== kunci(p) && x.fasa !== 'runding' && x.fasa !== 'undi') { x = { ahli: x.ahli, lawan: x.lawan, mungkir: x.mungkir, tunggu: x.tunggu }; } return x; }
  function simpan(x, kes, nama, patch, main) { return S().applyEffects(kes || {}, { kiraTindakan: !!main, patch: Object.assign({ pikat: x }, patch || {}), log: nama ? { tindakan: 'pikat_parti', nama: nama, peringkat: 'pusat' } : undefined }); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function hub(p) { return clamp(Number(PR().getPRU(p).hubunganGabungan) || 50, 0, 100); }
  /** Dana parti (js/kewangan-parti.js): { sebab, kparti }. */
  function dana(p, n) { var K = modul('MyPolitikKewanganParti', 'kewangan-parti.js'); return K && K.guna ? K.guna(p, n) : { sebab: 'Dana parti tidak mencukupi.' }; }

  /** Kerusi gabungan luar: [{ kod, slot, n }]. Gabungan yang sudah menjadi rakan kerajaan tidak disenaraikan. */
  function luar(p) {
    var k = p.kerusiNasional, l = []; if (!k) { return l; } try { l = RG().calonDari(p, { tahun: k.tahun, bulan: k.bulan, parti: k.parti, rakan: k.rakan, bebas: k.bebas, pembangkang: k.pembangkang, kerajaan: false, dun: k.dun }, 50); } catch (e) { l = []; }
    return l.filter(function (c) { return (k.gabungan || []).indexOf(c.kod) < 0 && c.n > 0; });
  }
  function sasaran(p) {
    if (!g(p) || !p.kerusiNasional) { return []; } var x = ambil(p), B = JR().CONFIG.BAHAGIAN, K = JR().CONFIG.KOMPONEN, U = JR().CONFIG.UTAMA, out = [], r = S().rngBerbenih(String(p.id) + '|pikat|' + kunci(p));
    luar(p).forEach(function (c) {
      if (c.kod === 'BEBAS') { Object.keys(CONFIG.SOLO).forEach(function (z) { var s = 40 + Math.round(r() * 20); if (c.n >= CONFIG.SOLO[z]) { out.push({ kod: z, dari: 'SOLO', slot: 'BEBAS', n: CONFIG.SOLO[z], setia: s }); } }); return; } if (!B[c.kod]) { return; }
      var bh = Object.assign({}, B[c.kod], CONFIG.TAMBAH[c.kod] || {}), t = Object.keys(bh).reduce(function (a, z) { return a + bh[z]; }, 0);
      Object.keys(bh).filter(function (z) { return z !== U[c.kod]; }).forEach(function (z) { var s = Math.round(32 + 30 * Math.sqrt(bh[z] / 38) + r() * 22), n = Math.max(1, Math.round(c.n * K * bh[z] / t)); if (n <= c.n) { out.push({ kod: z, dari: c.kod, slot: c.slot, n: n, setia: clamp(s, 25, 92) }); } });
    });
    return out.filter(function (z) { return !x.ahli.some(function (a) { return a.kod === z.kod; }); }).sort(function (a, b) { return a.setia - b.setia; });
  }
  function semakAm(p) {
    if (!g(p)) { return 'Hanya untuk parti ketua gabungan.'; } if (!PR().adalahPresiden(p)) { return 'Hanya Presiden parti boleh buat ini.'; } if (!p.kerusiNasional) { return 'Dibuka selepas pilihan raya umum pertama.'; } var x = ambil(p), q = PR().getPRU(p);
    if (q.aktif || (q.nasional && !q.nasional.selesai)) { return 'Pilihan raya sedang berjalan.'; } if (x.fasa && !(x.fasa === 'tamat' && x.hasil !== 'jaya')) { return 'Satu sasaran sahaja setiap penggal.'; } if (x.tunggu && idx(p) < x.tunggu) { return 'Boleh cuba lagi dalam ' + (x.tunggu - idx(p)) + ' bulan.'; } return q.tahunPRU * 12 + q.bulanPRU - idx(p) <= CONFIG.SEBELUM ? 'Terlalu dekat dengan pilihan raya.' : '';
  }
  function peluang(setia, tawar, bonus) { return clamp(Math.round((74 - setia) / 2 + (tawar || []).reduce(function (a, t) { return a + CONFIG.TAWAR[t].mata; }, 0) + (bonus || 0)), 5, 90); }
  function kuotaN(z) { return Math.max(2, z.n + 1); }
  function mula(kod, tawar) {
    var p = S().loadPlayer(), e = semakAm(p); if (e) { return gagal(e); } var z = sasaran(p).filter(function (c) { return c.kod === kod; })[0], t = (tawar || []).filter(function (c, i, a) { return CONFIG.TAWAR[c] && a.indexOf(c) === i; }); if (!z) { return gagal('Pilihan tidak sah.'); } if (!t.length) { return gagal('Pilih sekurang-kurangnya satu tawaran.'); }
    if ((Number(p.ap) || 0) < CONFIG.MULA.ap) { return gagal('AP tidak mencukupi.'); } var dn = t.indexOf('dana') >= 0 ? dana(p, CONFIG.TAWAR.dana.myr).sebab : ''; if (dn) { return gagal(dn); }
    var x = ambil(p); Object.assign(x, { kunci: kunci(p), sasaran: z.kod, dari: z.dari, slot: z.slot, n: z.n, setia: z.setia, fasa: 'runding', tawar: t, bonus: 0, risiko: CONFIG.MULA.risiko, mula: idx(p), langkahI: 0, pujuk: [], hasil: '' }); delete x.tunggu;
    var h = simpan(x, { ap: -CONFIG.MULA.ap }, 'Rundingan senyap dengan parti lain bermula', {}, true); return h.ok ? { ok: true, mesej: 'Rundingan senyap bermula. Jawapan dalam 2 bulan.' } : gagal(h);
  }
  function semakLangkah(p, a) { var x = ambil(p), C = CONFIG.LANGKAH[a]; if (x.fasa !== 'runding' || !C) { return 'Tiada rundingan.'; } if (x.langkahI === idx(p)) { return 'Satu langkah sahaja setiap bulan.'; } if (C.ap && (Number(p.ap) || 0) < C.ap) { return 'AP tidak mencukupi.'; } return C.myr ? dana(p, C.myr).sebab : ''; }
  function langkah(a) {
    var p = S().loadPlayer(), e = semakLangkah(p, a); if (e) { return gagal(e); } var x = ambil(p), C = CONFIG.LANGKAH[a]; x.langkahI = idx(p); x.risiko = clamp(x.risiko + C.risiko, 0, 95); if (a === 'jamu') { x.bonus += C.mata; } if (C.setia) { x.setia = Math.max(0, x.setia + C.setia); }
    var h = simpan(x, C.ap ? { ap: -C.ap } : {}, 'Rundingan senyap: langkah baharu', C.myr ? { kparti: dana(p, C.myr).kparti } : {}, !!C.ap); return h.ok ? { ok: true, mesej: 'Peluang ' + peluang(x.setia, x.tawar, x.bonus) + '%. Risiko bocor ' + x.risiko + '%.' } : gagal(h);
  }
  function henti() { var p = S().loadPlayer(), x = ambil(p); if (x.fasa !== 'runding' && x.fasa !== 'undi') { return gagal('Tiada rundingan.'); } x.fasa = 'tamat'; x.hasil = 'batal'; x.tunggu = idx(p) + CONFIG.GAGAL.tunggu; var h = simpan(x, {}, 'Rundingan senyap dihentikan'); return h.ok ? { ok: true, mesej: 'Rundingan dihentikan.' } : gagal(h); }

  /* ---------- undian gabungan sendiri ---------- */
  function undian(p) {
    var x = ambil(p); if (x.fasa !== 'undi') { return null; } var U = CONFIG.UNDI, G0 = g(p), B = JR().CONFIG.BAHAGIAN[G0], h = hub(p), had = x.tawar.indexOf('kuota') >= 0 ? U.bimbang : U.bimbangTanpa, r = S().rngBerbenih(String(p.id) + '|pikatU|' + x.kunci), l = Object.keys(B).filter(function (z) { return z !== p.parti; }).sort(function (a, b) { return B[b] - B[a]; });
    var lain = l.map(function (z, i) { var hb = Math.round(h + (r() - 0.5) * 30), pj = x.pujuk.indexOf(z) >= 0; return { kod: z, undi: U.lain[Math.min(i, U.lain.length - 1)], setuju: pj || hb >= had, pujuk: pj }; }), j = U.sendiri + lain.reduce(function (a, z) { return a + z.undi; }, 0), s = U.sendiri + lain.reduce(function (a, z) { return a + (z.setuju ? z.undi : 0); }, 0), perlu = Math.ceil(j * U.ambang - 1e-9);
    return { sendiri: U.sendiri, lain: lain, jumlah: j, sokong: s, perlu: perlu, lulus: s >= perlu };
  }
  function pujuk(kod) { var p = S().loadPlayer(), u = undian(p); if (!u || !u.lain.some(function (z) { return z.kod === kod && !z.setuju; })) { return gagal('Pilihan tidak sah.'); } var x = ambil(p); x.pujuk.push(kod); var h = simpan(x, { kesetiaan: { akarUmbi: CONFIG.PUJUK.akarUmbi } }, 'Kuota parti sendiri diberi kepada rakan'); return h.ok ? { ok: true, mesej: 'Rakan itu kini bersetuju. Akar Umbi ' + CONFIG.PUJUK.akarUmbi + '.' } : gagal(h); }
  function pindahKerusi(p, slot, n, masuk) {
    var k = salin(p.kerusiNasional), a = masuk ? 1 : -1; n = masuk ? n : Math.min(n, k.rakan); k.rakan += a * n; if (slot === 'BEBAS' || !masuk) { k.bebas -= a * n; } else { k.ubah = Object.assign({ PH: 0, PN: 0 }, k.ubah || {}); k.ubah[slot] = (k.ubah[slot] || 0) - n; } if (k.bebas < 0) { k.rakan += k.bebas; k.bebas = 0; } k.pembangkang = 222 - k.parti - k.rakan - k.bebas; return k;
  }
  function terima() {
    var p = S().loadPlayer(), u = undian(p); if (!u) { return gagal('Tiada undian.'); } if (!u.lulus) { return gagal('Sokongan belum cukup dua pertiga.'); } var x = ambil(p), J = CONFIG.JAYA, kn = pindahKerusi(p, x.slot, x.n, true), jj = {}; var dn = x.tawar.indexOf('dana') >= 0 ? dana(p, CONFIG.TAWAR.dana.myr) : null; if (dn && dn.sebab) { return gagal(dn.sebab); }
    x.tawar.forEach(function (t) { if (t !== 'dana') { jj[t] = 0; } }); x.ahli = x.ahli.concat([{ kod: x.sasaran, dari: x.dari, slot: x.slot, n: x.n, i: idx(p), janji: jj, nilai: 0 }]); if (x.dari !== 'SOLO') { x.lawan[x.dari] = (x.lawan[x.dari] || 0) + J.lawan; } x.fasa = 'tamat'; x.hasil = 'jaya';
    var h = simpan(x, {}, x.sasaran + ' menyertai gabungan', Object.assign({ kerusiNasional: kn }, dn ? { kparti: dn.kparti } : {})); if (!h.ok) { return gagal(h); } var I = modul('MyPolitikIntegriti', 'integriti.js'); if (I && I.ubahSkor) { I.ubahSkor(J.integriti, 'Tuduhan membeli parti'); }
    return { ok: true, jaya: true, kod: x.sasaran, n: x.n, dari: x.dari, mesej: x.sasaran + ' menyertai gabungan anda dengan ' + x.n + ' kerusi.' };
  }

  /* ---------- janji ---------- */
  function semakTunai(p, kod, t) {
    var a = ambil(p).ahli.filter(function (z) { return z.kod === kod; })[0], T = CONFIG.TUNAI[t]; if (!a || !T || a.janji[t] !== 0) { return 'Pilihan tidak sah.'; } if (!PR().adalahPresiden(p)) { return 'Hanya Presiden parti boleh buat ini.'; } if (t === 'menteri' && !(p.kerusiNasional && p.kerusiNasional.kerajaan)) { return 'Hanya apabila gabungan anda memerintah.'; }
    return (Number(p.ap) || 0) < T.ap ? 'AP tidak mencukupi.' : '';
  }
  function tunai(kod, t) {
    var p = S().loadPlayer(), e = semakTunai(p, kod, t); if (e) { return gagal(e); } var x = ambil(p), T = CONFIG.TUNAI[t], kes = { ap: -T.ap }, patch = {}; x.ahli.forEach(function (z) { if (z.kod === kod) { z.janji[t] = 1; } }); if (T.akarUmbi) { kes.kesetiaan = { akarUmbi: T.akarUmbi }; } if (T.reputasi) { kes.reputasi = T.reputasi; } if (T.hub) { var pr = salin(PR().getPRU(p)); pr.hubunganGabungan = clamp(hub(p) + T.hub, 0, 100); patch.pru = pr; }
    var h = simpan(x, kes, 'Janji kepada ' + kod + ' ditunaikan', patch, true); return h.ok ? { ok: true, mesej: 'Janji ditunaikan: ' + CONFIG.TAWAR[t].nama + '.' } : gagal(h);
  }
  function belum(p, a) { var kj = p.kerusiNasional && p.kerusiNasional.kerajaan; return Object.keys(a.janji || {}).filter(function (t) { return a.janji[t] === 0 && (t !== 'menteri' || kj); }); }

  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.pikat) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat || !p.pikat) { return { peristiwa: ev }; } var x = ambil(p), i = idx(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|pikatB|' + i), q = PR().getPRU(p), kes = {}, patch = {}, G0 = g(p), ubah = false;
    function kata(m, u) { ev.push({ jenis: u ? 'pikat_parti' : 'tg', mesej: m }); }
    function tamat(h) { x.fasa = 'tamat'; x.hasil = h; x.tunggu = i + CONFIG.GAGAL.tunggu; kes.reputasi = (kes.reputasi || 0) + CONFIG.GAGAL.reputasi; ubah = true; }
    if (q.aktif || (q.nasional && !q.nasional.selesai)) { return { peristiwa: ev }; }
    if ((x.fasa === 'runding' || x.fasa === 'undi') && (!G0 || !PR().adalahPresiden(p) || x.kunci !== kunci(p))) { x.fasa = 'tamat'; x.hasil = 'batal'; ubah = true; }
    else if (x.fasa === 'runding') {
      if (r() * 100 < x.risiko / 2) { tamat('bocor'); kata('📰 Rundingan dengan ' + x.sasaran + ' bocor. Gabungan mereka kini lebih rapat. Reputasi ' + CONFIG.GAGAL.reputasi + '.', true); }
      else if (i - x.mula >= CONFIG.BULAN) { ubah = true; if (r() * 100 < peluang(x.setia, x.tawar, x.bonus)) { x.fasa = 'undi'; kata('🤝 ' + x.sasaran + ' bersedia menyertai gabungan anda. Rakan gabungan perlu mengundi.', true); } else { tamat('tolak'); kata('❌ ' + x.sasaran + ' menolak tawaran anda. Reputasi ' + CONFIG.GAGAL.reputasi + '.', true); } }
    }
    if (x.ahli.length && p.kerusiNasional) {
      x.ahli = x.ahli.filter(function (a) {
        var kn = p.kerusiNasional, ik = kn.tahun * 12 + kn.bulan; if (!a.nilai && ik > a.i) { a.nilai = ik + CONFIG.JANJI; ubah = true; } if (!a.nilai || a.selesai) { return true; } var b = belum(p, a); if (!b.length) { if (i >= a.nilai) { a.selesai = true; ubah = true; } return true; }
        if (a.nilai - i === 3) { kata('⏳ ' + a.kod + ' menunggu janji anda ditunaikan. Baki 3 bulan.', true); } if (i < a.nilai) { return true; }
        ubah = true; patch.kerusiNasional = pindahKerusi(Object.assign({}, p, patch), 'BEBAS', a.n, false); kes.reputasi = (kes.reputasi || 0) + CONFIG.KELUAR.reputasi; x.mungkir = i; kata('🚪 ' + a.kod + ' keluar daripada gabungan kerana janji tidak ditunaikan. Kerusi −' + a.n + ', Reputasi ' + CONFIG.KELUAR.reputasi + '.', true); return false;
      });
    }
    if (p.kerusiNasional && x.mungkir) {
      if (!x.balasI && i > x.mungkir && i - x.mungkir <= CONFIG.BALAS.bulan && G0 && hub(p) < CONFIG.BALAS.hub && r() < CONFIG.BALAS.peluang) {   // lawan memikat rakan anda (sekali)
        var kc = JR().rakan(p).filter(function (z) { return z.n > 0 && !z.keluar; }).sort(function (a, b) { return a.n - b.n; })[0]; if (kc) { x.balasI = i; ubah = true; patch.kerusiNasional = pindahKerusi(Object.assign({}, p, patch), 'BEBAS', Math.min(3, kc.n), false); kata('🧲 Gabungan lawan memikat beberapa wakil ' + kc.kod + '. Kerusi gabungan anda −' + Math.min(3, kc.n) + '.', true); }
      }
    }
    if (ubah) { simpan(x, kes, null, patch); } return { peristiwa: ev };
  }
  /** PRU berikutnya: 80% kerusi parti yang dipikat mengikut mereka (js/pru.js janaNasional). */
  function faktorNasional(p, parti, rakan) { var l = p && p.pikat && Array.isArray(p.pikat.ahli) && g(p) ? p.pikat.ahli : [], n = Math.round(l.reduce(function (a, z) { return a + z.n * CONFIG.JAYA.ikut; }, 0)); return { parti: parti, rakan: Math.min(222 - parti, rakan + n) }; }
  /** Kesan terhadap kesediaan gabungan lain dalam rundingan (js/rundingan.js). */
  function hubLawan(p, kod) { return p && p.pikat && p.pikat.lawan ? clamp(Number(p.pikat.lawan[kod]) || 0, -30, 0) : 0; }
  function keadaan(p) {
    if (!g(p)) { return null; } var x = ambil(p), am = semakAm(p), i = idx(p);
    return { x: x, am: am, sasaran: am ? [] : sasaran(p), bulan: x.fasa === 'runding' ? Math.min(CONFIG.BULAN, i - x.mula + 1) : 0, peluang: x.fasa === 'runding' ? peluang(x.setia, x.tawar, x.bonus) : 0, langkah: Object.keys(CONFIG.LANGKAH).reduce(function (o, a) { o[a] = semakLangkah(p, a); return o; }, {}), undian: undian(p),
      ahli: x.ahli.map(function (a) { return { kod: a.kod, n: a.n, dari: a.dari, selesai: !!a.selesai, baki: a.nilai ? Math.max(0, a.nilai - i) : null, janji: Object.keys(a.janji || {}).map(function (t) { return { id: t, nama: CONFIG.TAWAR[t].nama, ikon: CONFIG.TAWAR[t].ikon, siap: a.janji[t] === 1, sebab: a.janji[t] === 1 ? '' : semakTunai(p, a.kod, t) }; }) }; }) };
  }
  function menunggu(p) { var x = p && p.pikat; return x && x.fasa === 'undi' && x.kunci === kunci(p) ? 1 : 0; }
  return { CONFIG: CONFIG, keadaan: keadaan, sasaran: sasaran, peluang: peluang, kuotaN: kuotaN, mula: mula, langkah: langkah, henti: henti, undian: undian, pujuk: pujuk, terima: terima, tunai: tunai, prosesBulan: prosesBulan, faktorNasional: faktorNasional, hubLawan: hubLawan, menunggu: menunggu };
});
/* js/wakil-negeri.js */
;/* ==========================================================================
   Nusa Politik — js/wakil-negeri.js   (v17.32, baris 441, mockup v17-wakil-premier dipersetujui)
   Presiden parti yang bukan ketua kerajaan negeri memilih orangnya sebagai Menteri Besar, Ketua Menteri atau Premier.
     1. Calon ialah ADUN parti dalam negeri (js/wakil.js wakilDUN), 2 AP. Jika data DUN belum dimuat: tiga calon rekaan. v17.38 (baris 456)
        ADUN yang juga Menteri perlu melepaskan jawatan dahulu (1 AP); PM memilih pengganti daripada tiga Ahli Parlimen (js/rapor.js ganti).
     2. Satu arahan setiap 3 bulan: projek, dana, kuasa penuh.
     3. Prestasi: Cekap 70 ke atas menaikkan Undi negeri, bawah 50 menurunkannya (had −6 hingga +8). Undi negeri menambah undi kerusi pemain dan peluang kerajaan negeri (js/gerakan.js bonusNegeriPemain).
     4. Setia bawah 40: membina kumpulan (Perwakilan −1 setiap 3 bulan). Bawah 30: mencabar anda (berdamai, ganti, atau lawan dalam pemilihan parti).
   State p.wakilMB = { negeri, parti, kod, nama, j, setia, cekap, sejak, arah: idx, undi, tuntut: idx|0, gen }.
   ANDAIAN: hanya parti yang lazim mengetuai kerajaan negeri; semua nama dan angka rekaan. Nama dipaparkan melalui js/pemerintah.js.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikWakilNegeri = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PM() { return modul('MyPolitikPemerintah', 'pemerintah.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  var CONFIG = {
    PARTI: /^(UMNO|PAS|PKR|BERSATU|AMANAH|PSENDIRI|PBB|WARISAN)$/, AP: 2, GANTI: { ap: 2, perwakilan: -5 }, LEPAS: 1, DAMAI: { ap: 3, setia: 15 }, LAWAN: 65, JEDA: 3, KUMPUL: 40, CABAR: 30, TUNGGU: 2, UNDI: [-6, 8],
    CEKAP: { baik: 70, lemah: 50 }, SUSUT: { setia: 0.2, cekap: 0.8, popular: 1 },
    CALON: { setia: { ikon: '🤝', jawatan: 'Timbalan Presiden', setia: [76, 88], cekap: [42, 58] }, cekap: { ikon: '📊', jawatan: 'Naib Presiden', setia: [50, 62], cekap: [74, 86] }, popular: { ikon: '🔥', jawatan: 'Ketua Penerangan', setia: [42, 52], cekap: [66, 78], undi: 2 } },
    ARAH: { projek: { ikon: '🏗️', nama: 'Utamakan projek kawasan saya', nota: 'Undi negeri +2, Setia −4', ap: 1, undi: 2, setia: -4 }, dana: { ikon: '💰', nama: 'Kongsi jentera negeri untuk PRU', nota: 'Populariti parti +2, Setia −6', ap: 1, pop: 2, setia: -6 }, kuasa: { ikon: '🫱', nama: 'Beri dia kuasa penuh', nota: 'Setia +8', ap: 0, setia: 8 } }
  };
  function negeri(p) { return String((p && p.negeri) || ''); }
  function presiden(p) { var P = modul('MyPolitikPRU', 'pru.js'); return !!(P && P.adalahPresiden && P.adalahPresiden(p)); }
  function label(p) { var K = KB(); return K && K.labelKetua ? K.labelKetua(p) : 'Menteri Besar'; }
  function anakMB(p) { return !!(p.keluarga && Array.isArray(p.keluarga.anak) && p.keluarga.anak.some(function (z) { return z.lantik && z.lantik.kod === 'mb' && !z.meninggal; })); }
  /** Kerajaan negeri diketuai parti pemain, dan ketuanya bukan pemain, anak pemain atau rakan gabungan. */
  function layak(p) {
    if (!p || p.tamat || !CONFIG.PARTI.test(p.parti) || !presiden(p) || !PM()) { return false; } var k = KB().getKabinet(p); if (k.hasGovernmentRole && k.roleLevel === 'MENTERI_BESAR') { return false; }
    if (PM().sementara(p) || anakMB(p) || (p.parti === 'PBB') !== /sarawak/i.test(negeri(p)) && p.parti !== 'PSENDIRI') { return false; } if (p.parti === 'WARISAN' && !/sabah/i.test(negeri(p))) { return false; }
    if (p.parti !== 'WARISAN' && p.parti !== 'PSENDIRI' && /sabah/i.test(negeri(p))) { return false; }
    var q = PM().kuasa(p, true); return !!(q && q.kami && !q.mbRakan) && !/wilayah|kuala lumpur|putrajaya|labuan/i.test(negeri(p));
  }
  function getW(p) { var w = p && p.wakilMB; return w && w.nama && w.negeri === negeri(p) && w.parti === p.parti ? salin(w) : null; }
  /** Nama untuk js/pemerintah.js. Tidak memanggil layak() supaya tiada gelung. */
  function nama(p) { var w = getW(p); return w ? w.nama : null; }
  function undi(p, kod) { var w = getW(p), A = modul('MyPolitikGerakan', 'gerakan.js'); if (!w || !w.undi) { return 0; } return !kod || (A && A.kodNegeri && A.kodNegeri(p.negeri) === kod) ? Number(w.undi) || 0 : 0; }
  function R0(p, k) { return S().rngBerbenih([p.id, 'wakilMB', k].join('|')); }
  /** v17.38: ADUN parti pemain dalam negeri. null jika data DUN tiada. */
  function adun(p) {
    var A = modul('MyPolitikWakil', 'wakil.js'), d = null, w = getW(p), x = p.wakilLepas; try { d = A && A.wakilDUN ? A.wakilDUN(p) : null; } catch (e) { d = null; } if (!d || String(d.negeri).toLowerCase() !== negeri(p).toLowerCase()) { return null; }
    var l = d.kerusi.filter(function (z) { return z.blok === 'PARTI' && !z.anda && !z.keluarga && (!w || z.nama && z.mp !== w.nama); }).map(function (z) {
      var r = R0(p, z.id + z.mp), c = 42 + Math.floor(r() * 44), s = 38 + Math.floor(r() * 46), g = 1 + Math.floor(r() * 4); return { id: z.id, ikon: s >= 70 ? '🤝' : c >= 72 ? '📊' : '🏛️', nama: z.mp, dun: z.nama, penggal: g, setia: s, cekap: Math.min(90, c + g), kod: s >= 70 ? 'setia' : 'cekap', gen: w ? (Number(w.gen) || 0) + 1 : Number(p.wakilGen) || 0, j: / binti | a\/p /.test(z.mp) ? 'P' : 'L' };
    }); if (l.length < 3) { return null; }
    var m = menteri(p), lp = x && x.negeri === negeri(p) && x.parti === p.parti ? x : null, i = Math.floor(R0(p, 'dwi')() * l.length);
    if (lp) { i = Math.max(0, l.map(function (z) { return z.id; }).indexOf(lp.dun)); } if ((m || lp) && (!w || w.nama !== (lp || m).nama)) { var q = l[i], rm = R0(p, 'dwi' + (lp || m).nama); l[i] = Object.assign({}, q, { ikon: '💼', nama: (lp || m).nama, j: / binti /.test((lp || m).nama) ? 'P' : 'L', cekap: 74 + Math.floor(rm() * 12), setia: 50 + Math.floor(rm() * 20), penggal: 3, kod: 'cekap', portfolio: lp ? '' : m.portfolio }); }
    return l.sort(function (a, b) { return b.cekap - a.cekap || (a.nama < b.nama ? -1 : 1); });
  }
  /** Seorang Menteri persekutuan daripada parti pemain yang juga ADUN negeri ini. */
  function menteri(p) {
    var J = modul('MyPolitikJemaah', 'jemaah.js'), l = null; try { l = J && p.jemaah && p.jemaah.umum !== false ? J.senarai(p) : null; } catch (e) { l = null; } if (!l) { return null; }
    l = l.filter(function (z) { return z.jenis === 'anda' && !z.anda && z.menteri && z.menteri !== p.nama && !/Perdana Menteri/.test(z.portfolio); }); if (!l.length) { return null; } var z = l[Math.floor(R0(p, 'mt' + ((p.kerusiNasional || {}).tahun || ''))() * l.length)];
    return { portfolio: z.portfolio, nama: String(z.menteri).replace(/^((Tan Sri|Dato' Seri|Datuk Seri|Dato'|Datuk|Datin|Dr\.|Ir\.)\s+)+/, '') };
  }
  function adalahPM(p) { var k = KB().getKabinet(p); return !!(k.hasGovernmentRole && k.roleLevel === 'PERDANA_MENTERI'); }
  /** Tiga Ahli Parlimen tanpa jawatan untuk mengisi kekosongan. */
  function pengganti(p, portfolio) { var d = modul('MyPolitikData', 'data.js'), r = R0(p, 'isi' + portfolio + ((p.kerusiNasional || {}).tahun || '')); return [0, 1, 2].map(function (i) { return { i: i, nama: "Dato' " + d.janaNama(r, r() < 0.7 ? 'L' : 'P', null, { etnik: 'melayu', polos: true, umur: 42 + Math.floor(r() * 16), tahun: parseInt(p.tahun, 10) }), cekap: 48 + Math.floor(r() * 36) }; }); }
  function semakLepas(p, id) { var c = calon(p).filter(function (z) { return z.id === id; })[0]; return !layak(p) || !c || !c.portfolio ? 'Pilihan tidak sah.' : semakLantik(p) || apKurang(p, CONFIG.LEPAS); }
  /** Calon melepaskan jawatan Menteri. i = pengganti (PM sahaja memilih; selain itu PM NPC memilih). */
  function lepas(id, i) {
    var p = S().loadPlayer(), e = semakLepas(p, id); if (e) { return gagal(e); } var c = calon(p).filter(function (z) { return z.id === id; })[0], l = pengganti(p, c.portfolio), g = adalahPM(p) ? l[Number(i)] : l[0], RP = modul('MyPolitikRapor', 'rapor.js'); if (!g) { return gagal('Pilih pengganti dahulu.'); }
    var x = RP.getR(p), n = x.ganti[c.portfolio] ? x.ganti[c.portfolio].n : 0; x.ganti[c.portfolio] = { n: n + 1, nama: g.nama, cekap: g.cekap }; var r = simpan(p.wakilMB || null, { ap: -CONFIG.LEPAS }, 'Jawatan Menteri dilepaskan: ' + c.nama, { rapor: x, wakilLepas: { negeri: negeri(p), parti: p.parti, nama: c.nama, dun: c.id } });
    return r.ok ? { ok: true, mesej: g.nama + ' mengambil alih portfolio itu.' } : gagal(r);
  }
  function calon(p) {
    var l0 = adun(p); if (l0) { return l0; }
    var w = getW(p), gen = w ? (Number(w.gen) || 0) + 1 : Number(p.wakilGen) || 0, d = modul('MyPolitikData', 'data.js'), guna = {}; if (w) { guna[w.nama] = 1; } guna[p.nama] = 1;
    return Object.keys(CONFIG.CALON).map(function (id) {
      var C = CONFIG.CALON[id], r = S().rngBerbenih([p.id, 'wakilMB', negeri(p), p.parti, gen, id].join('|')), j = r() < 0.75 ? 'L' : 'P', n = '', i = 0; function antara(a) { return a[0] + Math.floor(r() * (a[1] - a[0] + 1)); }
      do { n = d.janaNama(r, j, null, { etnik: 'melayu', polos: true, umur: 48 + Math.floor(r() * 12), tahun: parseInt(p.tahun, 10) }); i++; } while (guna[n] && i < 12); guna[n] = 1;
      return { id: id, ikon: C.ikon, jawatan: C.jawatan, nama: n, j: j, setia: antara(C.setia), cekap: antara(C.cekap), gen: gen };
    });
  }
  function simpan(w, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: Object.assign({ wakilMB: w }, patch || {}), log: log ? { tindakan: 'wakil_mb', nama: log, peringkat: 'pusat' } : undefined }); }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function semakLantik(p) { var w = getW(p); return !layak(p) ? 'Dibuka apabila parti anda mengetuai kerajaan negeri.' : w && !w.tuntut ? 'Calon sudah dilantik.' : apKurang(p, w ? CONFIG.GANTI.ap : CONFIG.AP); }
  function lantik(id) {
    var p = S().loadPlayer(), e = semakLantik(p); if (e) { return gagal(e); } var c = calon(p).filter(function (z) { return z.id === id; })[0], lama = getW(p); if (!c) { return gagal('Pilihan tidak sah.'); } if (c.portfolio) { return gagal('Dia mesti melepaskan jawatan Menteri dahulu.'); }
    var w = { negeri: negeri(p), parti: p.parti, kod: c.kod || c.id, dunId: c.dun ? c.id : null, dun: c.dun || '', nama: c.nama, j: c.j, setia: c.setia, cekap: c.cekap, sejak: idx(p), arah: 0, undi: (CONFIG.CALON[id] || {}).undi || 0, tuntut: 0, gen: c.gen }, kes = { ap: -(lama ? CONFIG.GANTI.ap : CONFIG.AP) }; if (lama) { kes.kesetiaan = { perwakilan: CONFIG.GANTI.perwakilan }; }
    var r = simpan(w, kes, 'Lantik ' + label(p) + ': ' + c.nama, { wakilLepas: null }); if (!r.ok) { return gagal(r); } if (PM().prosesBulan) { PM().prosesBulan(); }
    return { ok: true, mesej: (lama ? 'Ketua kerajaan negeri diganti (Perwakilan −5): ' : 'Ketua kerajaan negeri dilantik: ') + c.nama };
  }
  function semakArah(p, id) { var w = getW(p), A = CONFIG.ARAH[id]; return !A || !w || !layak(p) ? 'Pilihan tidak sah.' : w.tuntut ? 'Selesaikan cabaran dahulu.' : w.arah && idx(p) - w.arah < CONFIG.JEDA ? 'Arahan seterusnya dalam ' + (CONFIG.JEDA - idx(p) + w.arah) + ' bulan.' : apKurang(p, A.ap); }
  function arah(id) {
    var p = S().loadPlayer(), e = semakArah(p, id); if (e) { return gagal(e); } var w = getW(p), A = CONFIG.ARAH[id], patch = {}; w.arah = idx(p); w.setia = clamp(w.setia + A.setia, 0, 100); if (A.undi) { w.undi = clamp(w.undi + A.undi, CONFIG.UNDI[0], CONFIG.UNDI[1]); }
    if (A.pop) { var PP = modul('MyPolitikPopulariti', 'populariti.js'), y = PP.getPP(p); y.nilai = clamp(Math.round((y.nilai + A.pop) * 10) / 10, PP.CONFIG.MIN, PP.CONFIG.MAKS); patch.popParti = y; }
    var r = simpan(w, { ap: -A.ap }, A.nama, patch); return r.ok ? { ok: true, mesej: A.nota + '.' } : gagal(r);
  }
  function semakCabar(p, id) { var w = getW(p); return !w || !w.tuntut ? 'Tiada cabaran.' : id === 'damai' ? apKurang(p, CONFIG.DAMAI.ap) : id === 'ganti' ? semakLantik(p) : ''; }
  /** Berdamai atau lawan. 'ganti' melalui lantik(). */
  function jawab(id) {
    var p = S().loadPlayer(), e = semakCabar(p, id); if (e) { return gagal(e); } var w = getW(p), patch = {}, kes = {}, m; w.tuntut = 0;
    if (id === 'damai') { kes.ap = -CONFIG.DAMAI.ap; w.setia = clamp(w.setia + CONFIG.DAMAI.setia, 0, 100); m = 'Anda berdamai dengan ' + w.nama + '. Setia +' + CONFIG.DAMAI.setia + '.'; }
    else if (id === 'lawan') { patch.rival = rival(p, w); w.setia = Math.max(w.setia, CONFIG.CABAR + 5); m = w.nama + ' akan mencabar anda sebagai Presiden dalam pemilihan parti.'; } else { return gagal('Pilihan tidak sah.'); }
    var r = simpan(w, kes, id === 'damai' ? 'Berdamai dengan ' + label(p) : 'Menerima cabaran ' + label(p), patch); return r.ok ? { ok: true, mesej: m } : gagal(r);
  }
  function rival(p, w) { var x = salin(p.rival || { siri: 1, tahunReset: p.tahun, senaraiPencabar: {}, amaran: [] }), l = x.senaraiPencabar = x.senaraiPencabar || {}, z = l.pusat || { tren: 0, serang: null, gaya: 'populis' }; z.nama = w.nama; z.kuasa = Math.max(Number(z.kuasa) || 0, CONFIG.LAWAN); l.pusat = z; if (x.rehat) { delete x.rehat.pusat; } return x; }
  function prosesBulan() { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.wakilMB) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S().loadPlayer(), ev = [], w; if (!p || p.tamat || !p.wakilMB) { return { peristiwa: ev }; } w = getW(p); if (PM() && PM().sementara(p)) { return { peristiwa: ev }; }
    if (!w || !layak(p)) { S().applyEffects({}, { kiraTindakan: false, patch: { wakilMB: null, wakilGen: (Number(p.wakilMB.gen) || 0) + 1 } }); if (w) { ev.push({ jenis: 'kabinet', mesej: 'Ketua kerajaan negeri pilihan anda hilang jawatan: ' + w.nama }); } return { peristiwa: ev }; }
    var i = idx(p), C = CONFIG, kes = {}, patch = {}, lama = w.setia; w.setia = Math.round(clamp(w.setia - (C.SUSUT[w.kod] || 0.5), 0, 100) * 10) / 10;
    if ((i - w.sejak) % 3 === 0) { var d = w.cekap >= C.CEKAP.baik ? 1 : w.cekap < C.CEKAP.lemah ? -1 : 0; if (d) { w.undi = clamp(w.undi + d, C.UNDI[0], C.UNDI[1]); } if (w.setia < C.KUMPUL) { kes.kesetiaan = { perwakilan: -1 }; } }
    if (lama >= C.KUMPUL && w.setia < C.KUMPUL) { ev.push({ jenis: 'kabinet', mesej: '⚠️ ' + w.nama + ' mula membina kumpulan sendiri dalam parti.' }); }
    if (w.tuntut && i - w.tuntut >= C.TUNGGU) { patch.rival = rival(p, w); w.tuntut = 0; w.setia = C.CABAR + 5; ev.push({ jenis: 'kabinet', mesej: w.nama + ' mengisytiharkan pencalonan sebagai Presiden parti.' }); }
    else if (!w.tuntut && w.setia < C.CABAR) { w.tuntut = i; ev.push({ jenis: 'kabinet', mesej: '⚠️ Ketua kerajaan negeri mencabar anda. Jawab di Tindakan: ' + w.nama }); }
    S().applyEffects(kes, { kiraTindakan: false, patch: Object.assign({ wakilMB: w }, patch) }); return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!layak(p)) { return null; } var w = getW(p), k = KB().getKabinet(p), fed = !!(k.hasGovernmentRole && /^(TIMBALAN_MENTERI|MENTERI_PENUH|TIMBALAN_PM|PERDANA_MENTERI)$/.test(k.roleLevel));
    return { label: label(p), negeri: negeri(p), wakil: w, fed: fed, semak: semakLantik(p), calon: !w || w.tuntut ? calon(p).map(function (c) { return c.portfolio ? Object.assign({ semakLepas: semakLepas(p, c.id), pm: adalahPM(p), ganti: adalahPM(p) ? pengganti(p, c.portfolio) : [] }, c) : c; }) : [], tyt: /^(pulau pinang|melaka|sabah|sarawak)$/i.test(negeri(p)), arah: w && !w.tuntut ? Object.keys(CONFIG.ARAH).map(function (id) { return Object.assign({ id: id, sebab: semakArah(p, id) }, CONFIG.ARAH[id]); }) : [], tuntut: !!(w && w.tuntut), semakDamai: w && w.tuntut ? semakCabar(p, 'damai') : '' };
  }
  return { CONFIG: CONFIG, layak: layak, getW: getW, nama: nama, undi: undi, calon: calon, lepas: lepas, lantik: lantik, arah: arah, jawab: jawab, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/speaker-dewan.js */
;/* ==========================================================================
   Nusa Politik — js/speaker-dewan.js   (v17.34, baris 449, mockup v17-pemilihan-speaker dipersetujui)
   PM mengusulkan Speaker Dewan Rakyat; MB, KM atau Premier mengusulkan Speaker DUN. Dewan mengundi (majoriti mudah).
     1. Tiga calon: adil (bekas hakim), mesra (bekas wakil parti), neutral (ahli akademik). Sekali setiap penggal Dewan.
     2. PM yang bukan Presiden parti: Presiden mungkin mahu calon lain (yakinkan, tukar, atau terus tanpa restu).
     3. Kesan: adil = Reputasi +2, usul tidak percaya lebih mudah; mesra = undi RUU +5%, usul tidak percaya lebih sukar, Imej Awam -4.
     4. Dewan Negara: Menteri bukan Senator menjawab soalan dan membentang RUU (bulan 4, 8, 11); Senator membahas Titah dan memilih Yang di-Pertua.
   State p.spk = { dr|dun: { kunci, nama, j, id, tahun, undi:[s,b,x] }, tunggu: { dr|dun: { kunci, i, restu } }, jawab: idx, bentang: idx, titah: tahun, ydp: kunci }.
   ANDAIAN: semua nama dan angka rekaan. Jika pemain sendiri Speaker (js/dewan-rakyat.js), kad ini tidak muncul.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSpeakerDewan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function aras(p) { var k = KB().getKabinet(p); return k.hasGovernmentRole ? k.roleLevel : ''; }
  function PM() { return modul('MyPolitikPemerintah', 'pemerintah.js'); }
  function DR() { return modul('MyPolitikDewanRakyat', 'dewan-rakyat.js'); }
  var CONFIG = {
    CALON: { adil: { ikon: '⚖️', latar: 'Bekas hakim', adil: [78, 90], lawan: 0.45, j: 'P' }, mesra: { ikon: '🤝', latar: 'Bekas wakil rakyat parti anda', adil: [40, 54], lawan: 0.02, j: 'L' }, neutral: { ikon: '🎓', latar: 'Ahli akademik', adil: [68, 77], lawan: 0.2, j: 'P' } },
    YAKIN: { ap: 1, peluang: 62 }, TANPA: -3, AUTO: 3, KALAH: { tadbir: -5 }, RUU: 0.05, TP: { adil: 1.15, neutral: 1, mesra: 0.6 },
    SIDANG: [4, 8, 11], JAWAB: { ap: 1, reputasi: 1 }, BENTANG: { ap: 2, bulan: 6, faktor: 0.5 }, TITAH: { ap: 1, bulan: 4, pengaruh: 3 }, YDP: { kerajaan: { hubungan: 3 }, bebas: { pengaruh: 3, hubungan: -2 } }
  };
  function X(p) { return p && p.spk && typeof p.spk === 'object' ? salin(p.spk) : {}; }
  function kunci(p, d) { var kn = p.kerusiNasional || {}, n = d === 'dr' && DR() ? DR().penggal(p) : 0; return d === 'dr' ? 'dr' + (n || kn.tahunPL || kn.tahun || 0) : 'dun' + String((kn.dun && kn.dun.negeri) || p.negeri || '') + (kn.tahun || 0) + '-' + (kn.bulan || 0); }
  /** Dewan yang perlu Speaker sekarang: 'dr' | 'dun' | ''. */
  function dewan(p) {
    if (!p || p.tamat || !p.kerusiNasional || !PM() || PM().sementara(p)) { return ''; } var a = aras(p), d = a === 'PERDANA_MENTERI' ? 'dr' : a === 'MENTERI_BESAR' ? 'dun' : ''; if (!d) { return ''; }
    if (d === 'dr' && DR() && DR().speaker(p)) { return ''; } var q = PM().kuasa(p, d === 'dun'); if (!q || !q.kami) { return ''; } return d;
  }
  function perlu(p) { var d = dewan(p), x = X(p); return d && !(x[d] && x[d].kunci === kunci(p, d)) ? d : ''; }
  function semasa(p, d) { var x = p && p.spk; return x && x[d] && x[d].kunci === kunci(p, d) ? x[d] : null; }
  function calon(p, d) {
    var data = modul('MyPolitikData', 'data.js'), ada = {}; return Object.keys(CONFIG.CALON).map(function (id, i) {
      var C = CONFIG.CALON[id], r = S().rngBerbenih([p.id, 'speaker', kunci(p, d), id].join('|')), n, z = 0; do { n = data.janaNama(r, C.j, null, { etnik: id === 'neutral' ? (r() < 0.5 ? 'cina' : 'india') : 'melayu', polos: true, umur: 58 }); z++; } while (ada[n] && z < 9); ada[n] = 1;
      return { id: id, ikon: C.ikon, nama: n, j: C.j, latar: C.latar, adil: C.adil[0] + Math.floor(r() * (C.adil[1] - C.adil[0] + 1)) };
    });
  }
  function presiden(p) { var P = modul('MyPolitikPRU', 'pru.js'); return !!(P && P.adalahPresiden && P.adalahPresiden(p)); }
  /** Calon pilihan Presiden parti (hanya jika pemain bukan Presiden). */
  function pilihanPresiden(p, d) { return presiden(p) ? '' : S().rngBerbenih([p.id, 'restu', kunci(p, d)].join('|'))() < 0.6 ? 'mesra' : 'neutral'; }
  function restu(p, d, id) { var t = (X(p).tunggu || {})[d], k = pilihanPresiden(p, d); return !k || k === id || !!(t && t.kunci === kunci(p, d) && t.restu === id); }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: Object.assign({ spk: x }, patch || {}), log: log ? { tindakan: 'speaker', nama: log, peringkat: 'parlimen' } : undefined }); }
  function tadbir(p, n) { var k = salin(KB().getKabinet(p)); k.governanceRating = clamp((Number(k.governanceRating) || 0) + n, 0, 100); return k; }
  function yakin(id, o) {
    var p = S().loadPlayer(), d = perlu(p), C = CONFIG.YAKIN; if (!d || !CONFIG.CALON[id]) { return gagal('Pilihan tidak sah.'); } if (restu(p, d, id)) { return gagal('Presiden sudah bersetuju.'); } var x = X(p), t = (x.tunggu = x.tunggu || {})[d] || {}; if (t.kunci !== kunci(p, d)) { t = { kunci: kunci(p, d), i: idx(p) }; } if (t.cuba === id) { return gagal('Presiden sudah menolak calon ini.'); }
    var e = apKurang(p, C.ap); if (e) { return gagal(e); } var ok = ((o && o.rng) || Math.random)() * 100 < C.peluang; t.cuba = id; if (ok) { t.restu = id; } x.tunggu[d] = t; var r = simpan(x, { ap: -C.ap }, 'Merujuk Presiden tentang Speaker');
    return r.ok ? { ok: true, setuju: ok, mesej: ok ? 'Presiden parti bersetuju dengan calon anda.' : 'Presiden parti tetap mahu calon lain.' } : gagal(r);
  }
  function usul(id, o) {
    var p = S().loadPlayer(), d = perlu(p); if (!d) { return gagal('Speaker sudah dipilih untuk penggal ini.'); } var c = calon(p, d).filter(function (z) { return z.id === id; })[0]; if (!c) { return gagal('Pilihan tidak sah.'); }
    var q = PM().kuasa(p, d === 'dun'), r = (o && o.rng) || Math.random, lawan = q.jumlah - q.kerusi, absen = Math.floor(r() * Math.max(1, q.jumlah * 0.04)), s = Math.round(q.kerusi * (0.96 + r() * 0.04)) + Math.round(lawan * CONFIG.CALON[id].lawan * (0.7 + r() * 0.6)), x = X(p), kes = {}, patch = {}, tanpa = !restu(p, d, id);
    s = Math.min(s, q.jumlah - absen); var b = q.jumlah - absen - s, lulus = s > b; if (tanpa) { kes.kesetiaan = { perwakilan: CONFIG.TANPA }; }
    if (!lulus) { patch.kabinet = tadbir(p, CONFIG.KALAH.tadbir); var w = simpan(x, kes, 'Calon Speaker ditolak Dewan', patch); return w.ok ? { ok: true, lulus: false, undi: [s, b, absen], mesej: 'Dewan menolak calon anda (' + s + ' lawan ' + b + '). Tadbir Urus ' + CONFIG.KALAH.tadbir + '. Cuba calon lain.' } : gagal(w); }
    x[d] = { kunci: kunci(p, d), nama: c.nama, j: c.j, id: id, adil: c.adil, tahun: p.tahun, undi: [s, b, absen] }; if (x.tunggu) { delete x.tunggu[d]; }
    var MJs = d === 'dr' ? modul('MyPolitikMeja', 'meja.js') : null, pjS = MJs ? MJs.perjanjian(p) : null, mgk = !!(pjS && pjS.speaker && id === 'mesra'); if (mgk) { var prS = salin(p.pru); prS.hubunganGabungan = clamp((Number(prS.hubunganGabungan) || 50) - 10, 0, 100); patch.pru = prS; }   // v17.44: jawatan dijanjikan kepada rakan
    if (id === 'adil') { kes.reputasi = 2; } if (id === 'mesra' && p.media && typeof p.media === 'object') { var md = salin(p.media); md.persepsi = clamp((Number(md.persepsi) || 0) + 4, 0, 100); patch.media = md; }
    var h = simpan(x, kes, 'Speaker ' + (d === 'dr' ? 'Dewan Rakyat' : 'DUN') + ' dipilih: ' + c.nama, patch); return h.ok ? { ok: true, lulus: true, undi: [s, b, absen], nama: c.nama, mesej: 'Dewan memilih ' + c.nama + ' sebagai Speaker (' + s + ' lawan ' + b + ').' + (mgk ? ' ' + pjS.speaker + ' kecewa kerana jawatan ini dijanjikan kepadanya: Hubungan gabungan −10.' : '') } : gagal(h);
  }
  /** js/dewan.js: undi RUU +5% dengan Speaker mesra; ambang usul tidak percaya. */
  function larasRUU(p) { var s = semasa(p, 'dr'); return s && s.id === 'mesra' ? CONFIG.RUU : 0; }
  function faktorTP(p) { var s = semasa(p, 'dr'); return s ? CONFIG.TP[s.id] || 1 : 1; }
  /* ---------- Dewan Negara ---------- */
  function sidang(p) { return CONFIG.SIDANG.indexOf(parseInt(p.bulan, 10)) >= 0; }
  function menteri(p) { return /^(TIMBALAN_MENTERI|MENTERI_PENUH|TIMBALAN_PM|PERDANA_MENTERI)$/.test(aras(p)); }
  function SN() { return modul('MyPolitikSenat', 'senat.js'); }
  function semakDN(p, id) {
    var x = X(p); if (!menteri(p) || (SN() && SN().aktif(p))) { return 'Tidak berkenaan.'; } if (!sidang(p)) { return 'Dewan Negara bersidang pada bulan 4, 8 dan 11.'; } if (x[id] === idx(p)) { return 'Sudah dibuat bulan ini.'; } return apKurang(p, id === 'jawab' ? CONFIG.JAWAB.ap : CONFIG.BENTANG.ap);
  }
  function tugasDN(id) {
    var p = S().loadPlayer(), e = id === 'jawab' || id === 'bentang' ? semakDN(p, id) : 'Pilihan tidak sah.'; if (e) { return gagal(e); } var x = X(p); x[id] = idx(p); var r = simpan(x, id === 'jawab' ? { ap: -CONFIG.JAWAB.ap, reputasi: CONFIG.JAWAB.reputasi } : { ap: -CONFIG.BENTANG.ap }, id === 'jawab' ? 'Menjawab soalan di Dewan Negara' : 'Membentang RUU di Dewan Negara');
    return r.ok ? { ok: true, mesej: id === 'jawab' ? 'Anda menjawab soalan lisan Senator. Reputasi +1.' : 'Anda membentang RUU di Dewan Negara. Risiko RUU ditangguh separuh selama 6 bulan.' } : gagal(r);
  }
  function faktorTangguh(p) { var b = p && p.spk && p.spk.bentang; return b && idx(p) - b <= CONFIG.BENTANG.bulan ? CONFIG.BENTANG.faktor : 1; }
  function senator(p) { var N = SN(); return !!(N && N.aktif(p) && p.senat && p.senat.aktif); }
  function kunciYDP(p) { return 'y' + Math.floor((parseInt(p.tahun, 10) || 0) / 3); }
  function keadaanSenat(p) {
    if (!senator(p)) { return null; } var x = X(p), a = p.senat.aktif, b = parseInt(p.bulan, 10), data = modul('MyPolitikData', 'data.js'), r = S().rngBerbenih([p.id, 'ydpCalon', kunciYDP(p)].join('|'));
    return { titah: a.jawatan === 'ydp' ? 'Yang di-Pertua tidak berbahas.' : b !== CONFIG.TITAH.bulan ? 'Dibahas pada bulan 4.' : x.titah === p.tahun ? 'Sudah dibahas tahun ini.' : apKurang(p, CONFIG.TITAH.ap),
      ydp: !a.jawatan && sidang(p) && x.ydp !== kunciYDP(p) ? [{ id: 'kerajaan', nama: data.janaNama(r, 'L', null, { etnik: 'melayu', polos: true, umur: 60 }) }, { id: 'bebas', nama: data.janaNama(r, 'P', null, { etnik: 'melayu', polos: true, umur: 60 }) }] : [] };
  }
  function tugasSenat(id, c) {
    var p = S().loadPlayer(), k = keadaanSenat(p); if (!k) { return gagal('Hanya Senator.'); } var x = X(p), sn = salin(p.senat), a = sn.aktif, kes = {}, m; function l(o) { Object.keys(o).forEach(function (z) { a[z] = clamp((Number(a[z]) || 0) + o[z], 0, 100); }); }
    if (id === 'titah') { if (k.titah) { return gagal(k.titah); } x.titah = p.tahun; l({ pengaruh: CONFIG.TITAH.pengaruh }); kes.ap = -CONFIG.TITAH.ap; m = 'Anda membahaskan Titah Diraja di Dewan Negara. Pengaruh Senat +3.'; }
    else if (id === 'ydp' && k.ydp.length && CONFIG.YDP[c]) { x.ydp = kunciYDP(p); l(CONFIG.YDP[c]); m = c === 'kerajaan' ? 'Anda mengundi calon kerajaan. Hubungan Kerajaan +3.' : 'Anda mengundi calon bebas. Pengaruh Senat +3, Hubungan Kerajaan −2.'; } else { return gagal('Pilihan tidak sah.'); }
    var r = simpan(x, kes, id === 'titah' ? 'Bahas Titah Diraja di Dewan Negara' : 'Undi Yang di-Pertua Dewan Negara', { senat: sn }); return r.ok ? { ok: true, mesej: m } : gagal(r);
  }
  /** Tidak diusulkan dalam 3 bulan: Dewan memilih calon neutral sendiri. */
  function prosesBulan() {
    var p = S().loadPlayer(), ev = [], d = perlu(p); if (!d) { return { peristiwa: ev }; } var x = X(p), t = (x.tunggu = x.tunggu || {})[d], i = idx(p); if (!t || t.kunci !== kunci(p, d)) { x.tunggu[d] = { kunci: kunci(p, d), i: i }; simpan(x); return { peristiwa: ev }; }
    if (i - t.i >= CONFIG.AUTO) { var c = calon(p, d)[2]; x[d] = { kunci: kunci(p, d), nama: c.nama, j: c.j, id: c.id, adil: c.adil, tahun: p.tahun }; delete x.tunggu[d]; simpan(x); ev.push({ jenis: 'dewan', mesej: 'Tiada usul daripada anda. Dewan memilih Speaker sendiri: ' + c.nama + '.' }); } return { peristiwa: ev };
  }
  function keadaan(p) {
    var d = perlu(p), ada = dewan(p), q; if (d) { q = PM().kuasa(p, d === 'dun'); } var k = d ? pilihanPresiden(p, d) : '', t = d ? (X(p).tunggu || {})[d] || {} : {};
    return { perlu: d, ada: ada ? semasa(p, ada) : null, dewan: ada, calon: d ? calon(p, d).map(function (c) { return Object.assign({ restu: restu(p, d, c.id), cuba: t.cuba === c.id }, c); }) : [], presiden: k, kerusi: q ? q.kerusi : 0, jumlah: q ? q.jumlah : 0, dn: menteri(p) && !(SN() && SN().aktif(p)) && sidang(p) ? { jawab: semakDN(p, 'jawab'), bentang: semakDN(p, 'bentang') } : null };
  }
  return { CONFIG: CONFIG, perlu: perlu, semasa: semasa, calon: calon, restu: restu, yakin: yakin, usul: usul, larasRUU: larasRUU, faktorTP: faktorTP, tugasDN: tugasDN, faktorTangguh: faktorTangguh, keadaanSenat: keadaanSenat, tugasSenat: tugasSenat, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/pindaan.js */
;/* ==========================================================================
   Nusa Politik — js/pindaan.js   (v17.34, baris 449, mockup v17-pindaan-perlembagaan dipersetujui)
   PM meminda Perlembagaan Persekutuan (Perkara 159): dua pertiga semua ahli di Dewan Rakyat (148/222) dan Dewan Negara (47/70).
     1. Empat usul. Ubah sempadan negeri: perlu persetujuan Majlis Raja-Raja (surat bertulis sahaja; tiada watak, tiada pilihan memujuk).
        Kuasa Sabah dan Sarawak: perlu persetujuan kedua-dua negeri.
     2. Dewan Rakyat: tiga cara mencari undi, sekali setiap satu. Gagal: Tadbir Urus −8, cuba semula selepas 12 bulan.
     3. Lulus: Reputasi +5, dicatat, dan kesannya kekal. Had penggal PM: 120 bulan dikira dari tarikh pindaan.
   State p.pnd = { usul:{ id, fasa:'dr'|'dn'|'tunggu', undi, guna:{}, mula, dr:[s,b], dn:[s,b], i }, lulus:[{id,tahun,s,b}], tunggu: idx, bulanPM }.
   ANDAIAN: semua usul rekaan permainan; kiraan undi ialah simulasi.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPindaan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function aras(p) { var k = KB().getKabinet(p); return k.hasGovernmentRole ? k.roleLevel : ''; }
  function PM() { return modul('MyPolitikPemerintah', 'pemerintah.js'); }
  var CONFIG = {
    DR: { jumlah: 222, perlu: 148 }, DN: { jumlah: 70, perlu: 47, lawan: 0.25, bentang: { ap: 1, undi: 3 } }, TAMAT: 6, JEDA: 12, LULUS_JEDA: 24, GAGAL: -8, REPUTASI: 5, SURAT: 2, RAJA: 0.72, NEGERI: 0.6, HAD: 120, AWAL: 2,
    CARI: { runding: { ikon: '🤝', nama: 'Runding dengan pembangkang', nota: 'Undi +9 jika diterima', ap: 2, undi: 9, peluang: 0.65 }, terima: { ikon: '✏️', nama: 'Terima pindaan mereka', nota: 'Undi +12, Perwakilan −3', ap: 1, undi: 12, perwakilan: -3 }, kempen: { ikon: '📣', nama: 'Kempen kepada rakyat', nota: 'Undi +4', ap: 2, undi: 4 } },
    USUL: {
      penggal: { ikon: '⏳', nama: 'Had penggal Perdana Menteri', nota: 'Paling lama 10 tahun', kesan: 'PM berhenti selepas 10 tahun. Had ini terpakai kepada anda, dikira dari tarikh pindaan.' },
      pendakwa: { ikon: '🧑‍⚖️', nama: 'Asingkan kuasa pendakwaan', nota: 'Integriti +8', kesan: 'Integriti +8.', integriti: 8 },
      sempadan: { ikon: '🗺️', nama: 'Ubah sempadan negeri', nota: 'Perlu Majlis Raja-Raja', kesan: 'Tadbir Urus +5, Akar Umbi +3.', surat: 'raja', tadbir: 5, akar: 3 },
      borneo: { ikon: '🌏', nama: 'Kuasa Sabah dan Sarawak', nota: 'Perlu persetujuan dua negeri', kesan: 'Hubungan gabungan +10.', surat: 'negeri', hub: 10 }
    }
  };
  function X(p) { var x = p && p.pnd && typeof p.pnd === 'object' ? salin(p.pnd) : {}; x.lulus = Array.isArray(x.lulus) ? x.lulus : []; return x; }
  function pm(p) { return !!p && !p.tamat && aras(p) === 'PERDANA_MENTERI'; }
  function sudah(x, id) { return x.lulus.some(function (z) { return z.id === id; }); }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: Object.assign({ pnd: x }, patch || {}), log: log ? { tindakan: 'pindaan', nama: log, peringkat: 'parlimen' } : undefined }); }
  function tadbir(p, n) { var k = salin(KB().getKabinet(p)); k.governanceRating = clamp((Number(k.governanceRating) || 0) + n, 0, 100); return k; }
  function asas(p) { var q = PM() ? PM().kuasa(p, false) : null, M = modul('MyPolitikPM', 'pm.js'), g = q && q.kami ? q.kerusi : 0, mj = g && M && M.majoriti && p.pm ? Number(M.majoriti(p)) : NaN; if (isFinite(mj) && mj > 0) { g = Math.min(g, mj); } return Math.round(clamp(g * 0.97 + (CONFIG.DR.jumlah - g) * clamp(0.12 + ((Number(p.reputasi) || 50) - 50) / 400, 0, 0.25), 0, 218)); }
  function semakMula(p, id) {
    var x = X(p); if (!pm(p)) { return 'Hanya Perdana Menteri.'; } if (PM().sementara(p)) { return 'Ditutup semasa kerajaan sementara.'; } if (x.usul) { return 'Satu usul pada satu masa.'; } if (id && sudah(x, id)) { return 'Sudah diluluskan.'; } if (x.tunggu > idx(p)) { return 'Usul seterusnya dalam ' + (x.tunggu - idx(p)) + ' bulan.'; } return apKurang(p, CONFIG.AWAL);
  }
  function mula(id) { var p = S().loadPlayer(), U = CONFIG.USUL[id], e = U ? semakMula(p, id) : 'Pilihan tidak sah.'; if (e) { return gagal(e); } var x = X(p); x.usul = { id: id, fasa: 'dr', undi: asas(p), guna: {}, mula: idx(p) }; var r = simpan(x, { ap: -CONFIG.AWAL }, 'Usul pindaan: ' + U.nama); return r.ok ? { ok: true, mesej: 'Usul pindaan dibentang. Perlu ' + CONFIG.DR.perlu + ' undi.' } : gagal(r); }
  function semakCari(p, id) { var x = X(p), C = CONFIG.CARI[id]; return !C || !pm(p) || !x.usul || x.usul.fasa !== 'dr' ? 'Pilihan tidak sah.' : x.usul.guna[id] ? 'Sudah dibuat.' : apKurang(p, C.ap); }
  function cari(id, o) { var p = S().loadPlayer(), e = semakCari(p, id); if (e) { return gagal(e); } var x = X(p), C = CONFIG.CARI[id], ok = !C.peluang || ((o && o.rng) || Math.random)() < C.peluang; x.usul.guna[id] = 1; if (ok) { x.usul.undi = Math.min(218, x.usul.undi + C.undi); } var kes = { ap: -C.ap }; if (C.perwakilan) { kes.kesetiaan = { perwakilan: C.perwakilan }; } var r = simpan(x, kes, C.nama); return r.ok ? { ok: true, mesej: ok ? 'Undi dijangka +' + C.undi + '.' : 'Pembangkang menolak rundingan.' } : gagal(r); }
  function gagalUsul(p, x, m, s, b) { var U = CONFIG.USUL[x.usul.id]; x.usul = null; x.tunggu = idx(p) + CONFIG.JEDA; var r = simpan(x, {}, 'Pindaan gagal: ' + U.nama, { kabinet: tadbir(p, CONFIG.GAGAL) }); return r.ok ? { ok: true, lulus: false, undi: [s, b], mesej: m + ' Tadbir Urus ' + CONFIG.GAGAL + '.' } : gagal(r); }
  function undi(o) {
    var p = S().loadPlayer(), x = X(p), u = x.usul, r = (o && o.rng) || Math.random; if (!pm(p) || !u || (u.fasa !== 'dr' && u.fasa !== 'dn')) { return gagal('Tiada undian sekarang.'); } var D = u.fasa === 'dr' ? CONFIG.DR : CONFIG.DN, s = clamp((u.fasa === 'dr' ? u.undi : u.undiDN) + Math.round((r() - 0.5) * (u.fasa === 'dr' ? 8 : 4)), 0, D.jumlah), b = D.jumlah - s;
    if (s < D.perlu) { return gagalUsul(p, x, (u.fasa === 'dr' ? 'Dewan Rakyat' : 'Dewan Negara') + ' menolak usul: ' + s + ' daripada ' + D.perlu + ' yang diperlukan.', s, b); }
    if (u.fasa === 'dr') { u.dr = [s, b]; u.fasa = 'dn'; var N = modul('MyPolitikSenat', 'senat.js'), k = N ? N.komposisi(p) : { kerajaan: 41, lain: 29 }; u.undiDN = Math.round(k.kerajaan + k.lain * CONFIG.DN.lawan); var h = simpan(x, {}, 'Dewan Rakyat meluluskan pindaan'); return h.ok ? { ok: true, lulus: true, undi: [s, b], mesej: 'Dewan Rakyat meluluskan usul: ' + s + ' lawan ' + b + '. Kini ke Dewan Negara.' } : gagal(h); }
    u.dn = [s, b]; if (CONFIG.USUL[u.id].surat) { u.fasa = 'tunggu'; u.i = idx(p); var w = simpan(x, {}, 'Dewan Negara meluluskan pindaan'); return w.ok ? { ok: true, lulus: true, undi: [s, b], mesej: CONFIG.USUL[u.id].surat === 'raja' ? 'Dewan Negara meluluskan usul. Surat dihantar kepada Majlis Raja-Raja.' : 'Dewan Negara meluluskan usul. Surat dihantar kepada kerajaan Sabah dan Sarawak.' } : gagal(w); }
    var q = sah(p, x); return q.ok ? { ok: true, lulus: true, siap: true, undi: [s, b], mesej: q.mesej } : gagal(q);
  }
  function semakBentang(p) { var u = X(p).usul; return !pm(p) || !u || u.fasa !== 'dn' ? 'Pilihan tidak sah.' : u.bentang ? 'Sudah dibuat.' : apKurang(p, CONFIG.DN.bentang.ap); }
  function bentang() { var p = S().loadPlayer(), e = semakBentang(p); if (e) { return gagal(e); } var x = X(p); x.usul.bentang = 1; x.usul.undiDN = Math.min(70, x.usul.undiDN + CONFIG.DN.bentang.undi); var r = simpan(x, { ap: -CONFIG.DN.bentang.ap }, 'Membentang pindaan di Dewan Negara'); return r.ok ? { ok: true, mesej: 'Undi dijangka +' + CONFIG.DN.bentang.undi + '.' } : gagal(r); }
  function sah(p, x) {
    var u = x.usul, U = CONFIG.USUL[u.id], kes = { reputasi: CONFIG.REPUTASI }, patch = {}; x.lulus.push({ id: u.id, tahun: p.tahun, s: u.dr[0], b: u.dr[1] }); x.usul = null; x.tunggu = idx(p) + CONFIG.LULUS_JEDA; if (u.id === 'penggal') { x.bulanPM = 0; }
    if (U.akar) { kes.kesetiaan = { akarUmbi: U.akar }; } if (U.tadbir) { patch.kabinet = tadbir(p, U.tadbir); } if (U.integriti) { var I = modul('MyPolitikIntegriti', 'integriti.js'), ig = I.getIntegriti(p); ig.skor = clamp(ig.skor + U.integriti, 0, 100); patch.integriti = ig; }
    if (U.hub) { var pr = salin(modul('MyPolitikPRU', 'pru.js').getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + U.hub, 0, 100); patch.pru = pr; }
    var r = simpan(x, kes, 'Perlembagaan dipinda: ' + U.nama, patch); return r.ok ? { ok: true, mesej: '🎉 Perlembagaan dipinda: ' + U.nama + '. Reputasi +' + CONFIG.REPUTASI + '.' } : r;
  }
  function tarik() { var p = S().loadPlayer(), x = X(p); if (!pm(p) || !x.usul || x.usul.fasa === 'tunggu') { return gagal('Pilihan tidak sah.'); } x.usul = null; x.tunggu = idx(p) + 6; var r = simpan(x, {}, 'Usul pindaan ditarik balik'); return r.ok ? { ok: true, mesej: 'Usul ditarik balik. Boleh dicuba semula dalam 6 bulan.' } : gagal(r); }
  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.pnd) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S().loadPlayer(), ev = [], x, u; if (!p || p.tamat || !p.pnd) { return { peristiwa: ev }; } x = X(p); u = x.usul; var r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|pindaan|' + idx(p));
    if (u && !pm(p)) { x.usul = null; x.tunggu = idx(p) + CONFIG.JEDA; simpan(x); ev.push({ jenis: 'dewan', mesej: 'Usul pindaan perlembagaan terbatal kerana anda bukan lagi Perdana Menteri.' }); return { peristiwa: ev }; }
    if (u && u.fasa === 'tunggu' && idx(p) - u.i >= CONFIG.SURAT) {
      var raja = CONFIG.USUL[u.id].surat === 'raja', hub = Number(p.pru && p.pru.hubunganGabungan) || 50, pel = raja ? CONFIG.RAJA + Math.min(0.15, (u.dr[0] - CONFIG.DR.perlu) / 150) : CONFIG.NEGERI + (hub - 50) / 150;
      if (r() < pel) { var q = sah(p, x); ev.push({ jenis: 'dewan', mesej: (raja ? 'Majlis Raja-Raja memberi persetujuan bertulis. ' : 'Sabah dan Sarawak memberi persetujuan. ') + (q.mesej || '') }); }
      else { x.usul = null; x.tunggu = idx(p) + CONFIG.JEDA; simpan(x); ev.push({ jenis: 'dewan', mesej: raja ? 'Majlis Raja-Raja tidak memberi persetujuan. Usul terbatal.' : 'Sabah dan Sarawak tidak bersetuju. Usul terbatal.' }); }
    } else if (u && u.fasa !== 'tunggu' && idx(p) - u.mula >= CONFIG.TAMAT) { x.usul = null; x.tunggu = idx(p) + CONFIG.JEDA; simpan(x); ev.push({ jenis: 'dewan', mesej: 'Usul pindaan perlembagaan luput kerana tidak diundi dalam 6 bulan.' }); }
    p = S().loadPlayer(); x = X(p); if (pm(p) && sudah(x, 'penggal') && !PM().sementara(p)) {
      x.bulanPM = (Number(x.bulanPM) || 0) + 1; simpan(x); var bk = CONFIG.HAD - x.bulanPM; if (bk === 12) { ev.push({ jenis: 'dewan', mesej: '⏳ Had 10 tahun: penggal anda sebagai Perdana Menteri tamat dalam 12 bulan.' }); }
      if (bk <= 0) { var z = KB().lucutJawatan('Anda meletak jawatan kerana had 10 tahun Perdana Menteri.'); if (z) { ev.push(z); } }
    }
    return { peristiwa: ev };
  }
  function keadaan(p) {
    var x = X(p); if (!pm(p) && !x.lulus.length) { return null; } var u = x.usul;
    return { pm: pm(p), usul: u ? Object.assign({ U: CONFIG.USUL[u.id] }, u) : null, semak: pm(p) ? semakMula(p) : '', senarai: Object.keys(CONFIG.USUL).map(function (id) { return Object.assign({ id: id, siap: sudah(x, id) }, CONFIG.USUL[id]); }), asas: pm(p) ? asas(p) : 0, cari: u && u.fasa === 'dr' ? Object.keys(CONFIG.CARI).map(function (id) { return Object.assign({ id: id, sebab: semakCari(p, id) }, CONFIG.CARI[id]); }) : [], semakBentang: semakBentang(p), lulus: x.lulus.map(function (z) { return Object.assign({ U: CONFIG.USUL[z.id] }, z); }), bakiPM: sudah(x, 'penggal') ? Math.max(0, CONFIG.HAD - (Number(x.bulanPM) || 0)) : null, surat: u && u.fasa === 'tunggu' ? Math.max(1, CONFIG.SURAT - idx(p) + u.i) : 0 };
  }
  return { CONFIG: CONFIG, asas: asas, mula: mula, cari: cari, undi: undi, bentang: bentang, tarik: tarik, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/pengawal.js */
;/* ==========================================================================
   Nusa Politik — js/pengawal.js   (v17.34, baris 444, mockup v17-pengawal-pemandu dipersetujui)
   Pemandu dan pengawal bagi PM, TPM, Menteri dan Timbalan Menteri.
     1. Lantikan kerajaan (percuma) diberi terus apabila memegang jawatan: pemandu Stres −1 sebulan; polis pengiring mengurangkan gangguan 50%.
     2. Lantikan politik (gaji daripada Dana): pemandu Akar Umbi +1 setiap 3 bulan; pengawal Perwakilan +1 setiap 6 bulan, gangguan −25%.
     3. Kejadian: orang ramai menyerbu; perbualan bocor jika Kesetiaan pemandu politik bawah 45.
   State p.pgw = { pemandu|pengawal: null | { nama, j, setia, cekap, mula }, gen, isu: { id, i }, diam }. null = lantikan kerajaan.
   ANDAIAN: semua nama dan angka rekaan. Tiada keganasan dalam kejadian.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPengawal = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function aras(p) { var k = KB().getKabinet(p); return k.hasGovernmentRole ? k.roleLevel : ''; }
  var CONFIG = {
    PEMANDU: { ikon: '🚘', nama: 'Pemandu', gaji: 1800, tiap: 3, nota: 'Akar Umbi +1 setiap 3 bulan', kjn: 'Pemandu kementerian', kjnNota: 'Stress −1 sebulan', kjnIkon: '🏢' },
    PENGAWAL: { ikon: '🛡️', nama: 'Pengawal', gaji: 2500, tiap: 6, nota: 'Perwakilan +1 setiap 6 bulan, gangguan −25%', kjn: 'Polis pengiring', kjnNota: 'Gangguan −50%', kjnIkon: '👮' },
    LATAR: [{ id: 'kawasan', teks: 'Orang kawasan anda', setia: [80, 92], cekap: [46, 60] }, { id: 'mahir', teks: 'Berpengalaman 20 tahun', setia: [56, 68], cekap: [76, 88] }, { id: 'aktivis', teks: 'Aktivis parti', setia: [66, 78], cekap: [62, 74] }],
    SUSUT: 0.8, BOCOR: 45, KEJADIAN: 1 / 6, BERITA: 0.3, ISU: { serbu: { layan: { akar: 3, stress: 3 }, ikut: { akar: -1, stress: -1 }, lambai: {} }, bocor: { bual: { ap: 1, setia: 12 }, tukar: {}, biar: {} } }
  };
  function aktif(p) { return !!p && !p.tamat && /^(TIMBALAN_MENTERI|MENTERI_PENUH|TIMBALAN_PM|PERDANA_MENTERI)$/.test(aras(p)); }
  function X(p) { return p && p.pgw && typeof p.pgw === 'object' ? salin(p.pgw) : {}; }
  function T(t) { return t === 'pemandu' ? CONFIG.PEMANDU : t === 'pengawal' ? CONFIG.PENGAWAL : null; }
  function calon(p, t) {
    var x = X(p), g = Number(x.gen) || 0, d = modul('MyPolitikData', 'data.js'), ada = {}, et = ['melayu', 'india', 'cina']; if (/^Sarawak$/i.test(p.negeri || '')) { et[1] = 'dayak'; } if (/^Sabah$/i.test(p.negeri || '')) { et[1] = 'kdm'; }
    return CONFIG.LATAR.map(function (L, i) { var r = S().rngBerbenih([p.id, 'pgw', t, g, L.id].join('|')), n, z = 0, j = r() < 0.75 ? 'L' : 'P'; function a(v) { return v[0] + Math.floor(r() * (v[1] - v[0] + 1)); } do { n = d.janaNama(r, j, null, { etnik: et[i], polos: true, umur: 40 }); z++; } while (ada[n] && z < 9); ada[n] = 1; return { id: L.id, nama: n, j: j, latar: L.teks, setia: a(L.setia), cekap: a(L.cekap) }; });
  }
  function gaji(p, n) { return S().kosSebenar ? S().kosSebenar(p, n) : n; }
  function simpan(x, kes, log) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: { pgw: x }, log: log ? { tindakan: 'pengawal', nama: log, peringkat: 'ahli' } : undefined }); }
  function lantik(t, id) { var p = S().loadPlayer(), C = T(t); if (!C || !aktif(p)) { return gagal('Pilihan tidak sah.'); } var c = calon(p, t).filter(function (z) { return z.id === id; })[0]; if (!c) { return gagal('Pilihan tidak sah.'); } if ((Number(p.myr) || 0) < gaji(p, C.gaji)) { return gagal('Dana tidak mencukupi untuk gaji bulan pertama.'); } var x = X(p); x[t] = { nama: c.nama, j: c.j, setia: c.setia, cekap: c.cekap, mula: idx(p) }; x.gen = (Number(x.gen) || 0) + 1; if (x.isu && x.isu.id === 'bocor' && t === 'pemandu') { x.isu = null; x.diam = 0; } var r = simpan(x, {}, C.nama + ' lantikan politik: ' + c.nama); return r.ok ? { ok: true, mesej: c.nama + ' mula bekerja dengan anda. Gaji dipotong setiap bulan.' } : gagal(r); }
  function kerajaan(t) { var p = S().loadPlayer(), C = T(t), x = X(p); if (!C || !aktif(p) || !x[t]) { return gagal('Pilihan tidak sah.'); } x[t] = null; if (x.isu && x.isu.id === 'bocor' && t === 'pemandu') { x.isu = null; x.diam = 0; } var r = simpan(x, {}, 'Kembali kepada ' + C.kjn); return r.ok ? { ok: true, mesej: 'Anda kini menggunakan lantikan kerajaan. Tiada gaji dipotong.' } : gagal(r); }
  function jawab(id) {
    var p = S().loadPlayer(), x = X(p), I = x.isu && CONFIG.ISU[x.isu.id], e = I && I[id]; if (!e) { return gagal('Pilihan tidak sah.'); } var kes = {}, m; if (e.ap) { var s = apKurang(p, e.ap); if (s) { return gagal(s); } kes.ap = -e.ap; } if (e.akar) { kes.kesetiaan = { akarUmbi: e.akar }; }
    if (x.isu.id === 'bocor') { if (id === 'bual') { x.pemandu.setia = clamp(x.pemandu.setia + e.setia, 0, 100); x.diam = 0; m = 'Anda berbual dari hati ke hati. Kesetiaan +12.'; } else if (id === 'tukar') { x.pemandu = null; x.diam = 0; m = 'Pemandu diganti dengan pemandu kementerian. Anda boleh melantik orang baharu.'; } else { x.diam = 1; m = 'Anda membiarkannya. Ada risiko berita buruk setiap bulan.'; } }
    else { m = id === 'layan' ? 'Semua orang dapat bergambar. Akar Umbi +3, Stress +3.' : id === 'ikut' ? 'Anda masuk ke kereta. Stress −1, Akar Umbi −1.' : 'Anda melambai dari jauh. Tiada kesan.'; }
    x.isu = null; var r = simpan(x, kes, m); if (!r.ok) { return gagal(r); } var ST = modul('MyPolitikStres', 'stress.js'); if (e.stress && ST && ST.laras) { ST.laras({ stress: e.stress }); } return { ok: true, mesej: m };
  }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], i, x; if (!p || p.tamat) { return { peristiwa: ev }; } if (!aktif(p)) { if (p.pgw) { simpan(null); } return { peristiwa: ev }; } x = X(p); i = idx(p); var r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|pgwB|' + i), kes = { myr: 0, kesetiaan: {} }, ST = modul('MyPolitikStres', 'stress.js');
    ['pemandu', 'pengawal'].forEach(function (t) {
      var y = x[t], C = T(t); if (!y) { return; } var g = gaji(p, C.gaji); if ((Number(p.myr) || 0) + kes.myr < g) { x[t] = null; ev.push({ jenis: 'kabinet', mesej: y.nama + ' berhenti kerana gaji tidak dibayar. Lantikan kerajaan mengambil alih.' }); return; }
      kes.myr -= C.gaji; y.setia = Math.round(clamp(y.setia - CONFIG.SUSUT, 0, 100) * 10) / 10; if (i > y.mula && (i - y.mula) % C.tiap === 0) { var k = t === 'pemandu' ? 'akarUmbi' : 'perwakilan'; kes.kesetiaan[k] = (kes.kesetiaan[k] || 0) + 1; }
    });
    if (x.isu && i - x.isu.i >= 1) { if (x.isu.id === 'bocor') { x.diam = 1; } x.isu = null; } if (x.diam && (!x.pemandu || x.pemandu.setia >= CONFIG.BOCOR)) { x.diam = 0; }
    if (x.diam && r() < CONFIG.BERITA) { kes.reputasi = -2; x.diam = 0; ev.push({ jenis: 'berita', mesej: '📰 Perbualan anda di dalam kereta tersebar. Reputasi −2.' }); }
    if (!x.isu && !x.diam) { if (x.pemandu && x.pemandu.setia < CONFIG.BOCOR) { x.isu = { id: 'bocor', i: i }; ev.push({ jenis: 'kabinet', mesej: '🤫 Ada perbualan anda yang bocor. Jawab di Tindakan.' }); } else if (r() < CONFIG.KEJADIAN * (x.pengawal ? 0.75 : 0.5)) { x.isu = { id: 'serbu', i: i }; ev.push({ jenis: 'kabinet', mesej: '📣 Orang ramai menyerbu untuk bergambar dengan anda. Jawab di Tindakan.' }); } }
    simpan(x, kes); if (!x.pemandu && ST && ST.laras) { ST.laras({ stress: -1 }); } return { peristiwa: ev };
  }
  function keadaan(p) { if (!aktif(p)) { return null; } var x = X(p); return { isu: x.isu || null, pemandu: x.pemandu || null, pengawal: x.pengawal || null, bual: apKurang(p, CONFIG.ISU.bocor.bual.ap), gaji: { pemandu: gaji(p, CONFIG.PEMANDU.gaji), pengawal: gaji(p, CONFIG.PENGAWAL.gaji) } }; }
  return { CONFIG: CONFIG, aktif: aktif, calon: calon, lantik: lantik, kerajaan: kerajaan, jawab: jawab, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/belanja.js */
;/* ==========================================================================
   Nusa Politik — js/belanja.js   (v17.35)
   Baris 238 (mockup v17-belanja-besar dipersetujui): belanja besar daripada Dana peribadi dan tahap ancaman keselamatan.
     Belanja baik dan belanja mewah: setiap pilihan sekali setiap 6 bulan. Mewah melebihi pendapatan rasmi setahun = Risiko SPRM naik.
     Ancaman 0-100 bergerak ke sasaran (jawatan, krisis, persepsi, populariti). 60 ke atas tanpa pengawal: Stress +3 sebulan.
     Pengawal KDN: mohon 1 AP, diluluskan bulan depan, 12 bulan. Kamera dan pagar: kekal.
   State p.blj = { guna:{id:idx}, mewah:[[idx,rm]], ancam, kdn:{ mohon, tamat }, kamera }.
   ANDAIAN: semua angka rekaan. Tiada serangan atau keganasan digambarkan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikBelanja = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function aras(p) { var k = KB().getKabinet(p); return k.hasGovernmentRole ? k.roleLevel : ''; }
  var CONFIG = {
    JEDA: 6,
    BAIK: { biasiswa: { ikon: '🎓', nama: 'Tabung biasiswa kawasan', rm: 80000, akar: 4, reputasi: 2 }, dialisis: { ikon: '🏥', nama: 'Mesin dialisis klinik', rm: 150000, reputasi: 4 }, rumah: { ikon: '🛖', nama: 'Baiki 10 rumah usang', rm: 120000, akar: 6 }, pasukan: { ikon: '⚽', nama: 'Taja pasukan kampung', rm: 30000, akar: 2 } },
    MEWAH: { kapal: { ikon: '🛥️', nama: 'Percutian kapal persiaran', rm: 60000, stress: -15, imej: 3 }, majlis: { ikon: '🎉', nama: 'Majlis hari jadi besar', rm: 90000, perwakilan: 3, imej: 4 }, jam: { ikon: '⌚', nama: 'Koleksi jam mewah', rm: 200000, stress: -5, imej: 2, sprm: 4 } },
    SPRM: 5, PATUT: 60000, ANCAM: { tinggi: 60, langkah: 5, stress: 3, kdn: 30, kamera: 15, bulan: 12 }, KDN_AP: 1, KAMERA: 40000
  };
  function X(p) { var x = p && p.blj && typeof p.blj === 'object' ? salin(p.blj) : {}; x.guna = x.guna || {}; x.mewah = Array.isArray(x.mewah) ? x.mewah : []; x.ancam = typeof x.ancam === 'number' ? x.ancam : 15; return x; }
  function kos(p, n) { return S().kosSebenar ? S().kosSebenar(p, n) : n; }
  function cari(id) { return CONFIG.BAIK[id] ? [CONFIG.BAIK[id], 'baik'] : CONFIG.MEWAH[id] ? [CONFIG.MEWAH[id], 'mewah'] : null; }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: Object.assign({ blj: x }, patch || {}), log: log ? { tindakan: 'belanja', nama: log, peringkat: 'ahli' } : undefined }); }
  function semak(p, id) { var c = cari(id), x = X(p), b; if (!c || !p || p.tamat) { return 'Pilihan tidak sah.'; } b = x.guna[id] ? CONFIG.JEDA - (idx(p) - x.guna[id]) : 0; return b > 0 ? 'Boleh dibuat semula dalam ' + b + ' bulan.' : (Number(p.myr) || 0) < kos(p, c[0].rm) ? 'Dana tidak mencukupi.' : ''; }
  /** Pendapatan rasmi setahun (gaji kerajaan dan wakil rakyat): had wajar untuk belanja mewah. */
  function patut(p) { var k = KB().getKabinet(p), t = k.hasGovernmentRole ? (KB().TAHAP || {})[k.roleLevel] : null, n = t && t.elaun ? Number(t.elaun.myr) || 0 : 0; return Math.max(CONFIG.PATUT, n * 12 * 1.5); }
  function mewahSetahun(p) { var i = idx(p); return X(p).mewah.reduce(function (a, z) { return a + (i - z[0] < 12 ? z[1] : 0); }, 0); }
  function teks(C) { var l = []; function t(n, v) { if (v) { l.push(n + ' ' + (v > 0 ? '+' : '−') + Math.abs(v)); } } t('Akar Umbi', C.akar); t('Reputasi', C.reputasi); t('Perwakilan', C.perwakilan); t('Stress', C.stress); t('Imej Awam', C.imej ? -C.imej : 0); return l.join(', '); }
  function beli(id) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return gagal(e); } var c = cari(id), C = c[0], x = X(p), kes = { myr: -C.rm, kesetiaan: {} }, patch = {}, m = teks(C) + '.', r, lebih = false;
    x.guna[id] = idx(p); if (C.akar) { kes.kesetiaan.akarUmbi = C.akar; } if (C.perwakilan) { kes.kesetiaan.perwakilan = C.perwakilan; } if (C.reputasi) { kes.reputasi = C.reputasi; }
    if (c[1] === 'mewah') { x.mewah = x.mewah.filter(function (z) { return idx(p) - z[0] < 12; }).concat([[idx(p), kos(p, C.rm)]]); lebih = x.mewah.reduce(function (a, z) { return a + z[1]; }, 0) > patut(p); }
    if (C.imej) { var M = modul('MyPolitikMedia', 'media.js'), d = salin(M.getMedia(p)); d.persepsi = clamp((Number(d.persepsi) || 0) + C.imej, 0, 100); patch.media = d; }
    r = simpan(x, kes, C.nama, patch); if (!r.ok) { return gagal(r); } var ST = modul('MyPolitikStres', 'stress.js'), SP = modul('MyPolitikSPRM', 'sprm.js'); if (C.stress) { ST.laras({ stress: C.stress }); }
    if (c[1] === 'mewah' && (lebih || C.sprm)) { var n = (lebih ? CONFIG.SPRM : 0) + (C.sprm || 0); SP.tambah(n, 'lain', 'Belanja mewah'); m += ' Risiko SPRM +' + n + '.'; } return { ok: true, mesej: m };
  }
  function sasaranAncam(p) {
    var a = aras(p), x = X(p), i = idx(p), t = a === 'PERDANA_MENTERI' ? 45 : a === 'TIMBALAN_PM' ? 35 : a ? 28 : 10, M = p.media || {}, kn = p.krisisNegara, seb = a ? 'Jawatan kerajaan' : '';
    if (kn && kn.aktif && a) { t += 18; seb = 'Krisis negara'; } if ((Number(M.persepsi) || 0) > 55) { t += 15; seb = 'Persepsi negatif tinggi'; } if (a && (Number(KB().getKabinet(p).popularitiNasional) < 35 || (p.uturn && p.uturn.dasar && /^(tentang|terus)$/.test(p.uturn.dasar.fasa)))) { t += 15; seb = 'Dasar ditentang'; }
    if (x.kdn && x.kdn.tamat > i) { t -= CONFIG.ANCAM.kdn; } if (x.kamera) { t -= CONFIG.ANCAM.kamera; } return { nilai: clamp(t, 0, 95), sebab: seb };
  }
  function semakKDN(p) { var x = X(p), i = idx(p); return x.kdn && x.kdn.mohon ? 'Permohonan sedang dinilai.' : x.kdn && x.kdn.tamat > i ? 'Pengawal KDN bertugas ' + (x.kdn.tamat - i) + ' bulan lagi.' : x.ancam < 40 ? 'Hanya jika Tahap ancaman 40 ke atas.' : apKurang(p, CONFIG.KDN_AP); }
  function mohonKDN() { var p = S().loadPlayer(), e = semakKDN(p); if (e) { return gagal(e); } var x = X(p); x.kdn = { mohon: idx(p) }; var r = simpan(x, { ap: -CONFIG.KDN_AP }, 'Memohon pengawal daripada KDN'); return r.ok ? { ok: true, mesej: 'Permohonan dihantar kepada KDN. Keputusan bulan depan.' } : gagal(r); }
  function semakKamera(p) { return X(p).kamera ? 'Sudah dipasang.' : (Number(p.myr) || 0) < kos(p, CONFIG.KAMERA) ? 'Dana tidak mencukupi.' : ''; }
  function kamera() { var p = S().loadPlayer(), e = semakKamera(p); if (e) { return gagal(e); } var x = X(p); x.kamera = idx(p); var r = simpan(x, { myr: -CONFIG.KAMERA }, 'Kamera dan pagar rumah'); return r.ok ? { ok: true, mesej: 'Kamera dan pagar dipasang. Tahap ancaman akan menurun.' } : gagal(r); }
  function prosesBulan() {
    var p = S().loadPlayer(), ev = [], x, t, i, A = CONFIG.ANCAM; if (!p || p.tamat || (!p.blj && !aras(p))) { return { peristiwa: ev }; } x = X(p); i = idx(p); var lama = x.ancam;
    if (x.kdn && x.kdn.mohon && i > x.kdn.mohon) { x.kdn = { tamat: i + A.bulan }; ev.push({ jenis: 'kabinet', mesej: '🛡️ KDN meluluskan pengawal untuk anda selama 12 bulan.' }); } else if (x.kdn && x.kdn.tamat && x.kdn.tamat <= i) { x.kdn = null; ev.push({ jenis: 'kabinet', mesej: '🛡️ Tempoh pengawal KDN tamat. Mohon semula jika perlu.' }); }
    var q = S().loadPlayer(); q.blj = x; t = sasaranAncam(q).nilai; x.ancam = Math.round(x.ancam + clamp(t - x.ancam, -A.langkah, A.langkah)); simpan(x); if (x.ancam >= A.tinggi && lama < A.tinggi) { ev.push({ jenis: 'kabinet', mesej: '⚠️ Tahap ancaman anda kini tinggi. Lihat Profil › Peribadi.' }); }
    if (x.ancam >= A.tinggi && !(x.kdn && x.kdn.tamat)) { modul('MyPolitikStres', 'stress.js').laras({ stress: A.stress }); } return { peristiwa: ev };
  }
  function keadaan(p) { if (!p || p.tamat) { return null; } var x = X(p); function peta(D) { return Object.keys(D).map(function (id) { return { id: id, ikon: D[id].ikon, nama: D[id].nama, kesan: teks(D[id]), rm: kos(p, D[id].rm), sebab: semak(p, id), sprm: D[id].sprm || 0 }; }); } return { baik: peta(CONFIG.BAIK), mewah: peta(CONFIG.MEWAH), ancam: x.ancam, sebab: sasaranAncam(p).sebab, kdn: x.kdn || null, semakKDN: semakKDN(p), semakKamera: semakKamera(p), kamera: kos(p, CONFIG.KAMERA), patut: patut(p), sudah: mewahSetahun(p) }; }
  return { CONFIG: CONFIG, semak: semak, beli: beli, sasaranAncam: sasaranAncam, mohonKDN: mohonKDN, kamera: kamera, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/aset-parti.js */
;/* ==========================================================================
   Nusa Politik — js/aset-parti.js   (v17.35)
   Baris 240 (mockup v17-belanja-besar dipersetujui): bangunan parti, dibina Presiden dengan Dana parti.
     Ansuran 8 bulan. Tertunggak 3 bulan berturut-turut = bank mengambil bangunan (atau projek terbatal).
     Siap: kesan kekal, penyelenggaraan dan sewa bulanan. Keadaan turun; baik pulih selepas 10 tahun. Cagaran: tunai segera, dibayar balik 24 bulan.
   State p.kparti.aset = [{ id, i, siap, bayar, lewat, cagar }] : ikut akaun parti, kekal apabila Presiden bertukar.
   ANDAIAN: semua angka rekaan; saiz kos ikut skala parti (js/kewangan-parti.js).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikAsetParti = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function KP() { return modul('MyPolitikKewanganParti', 'kewangan-parti.js'); }
  var CONFIG = {
    ASET: { negeri: { ikon: '🏠', nama: 'Pejabat negeri', rm: 300000, kuat: 2, pru: 1, nota: 'Kekuatan +2, undi PRU +1' }, ibu: { ikon: '🏢', nama: 'Ibu pejabat baharu', rm: 2000000, kuat: 4, sewa: 0.006, nota: 'Kekuatan +4, ada sewa bulanan' }, akademi: { ikon: '🎓', nama: 'Akademi latihan', rm: 900000, pru: 2, nota: 'Calon lebih cekap: undi PRU +2' }, cetak: { ikon: '🖨️', nama: 'Kilang cetak', rm: 600000, kempen: 0.1, nota: 'Kos kempen anda −10%' } },
    BULAN: 8, JAGA: 0.004, LEWAT: 3, UMUR: 120, BAIK: 0.075, CAGAR: { tunai: 0.4, bulan: 24, bayar: 1.15 }, LUCUT: -4
  };
  function skala(p, n) { var K = KP(), k = K.CONFIG, f = k.BESAR.indexOf(p.parti) >= 0 ? k.SKALA.besar : k.SEDERHANA.indexOf(p.parti) >= 0 ? k.SKALA.sederhana : k.SKALA.kecil; return Math.round(n * f / 100) * 100; }
  function senarai(p) { var x = p && p.kparti; return x && x.parti === p.parti && Array.isArray(x.aset) ? x.aset : []; }
  function cari(p, id) { return senarai(p).filter(function (z) { return z.id === id; })[0] || null; }
  function presiden(p) { var P = modul('MyPolitikPRU', 'pru.js'); return !!(P && P.adalahPresiden(p)); }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: Object.assign({ kparti: x }, patch || {}), log: log ? { tindakan: 'aset_parti', nama: log, peringkat: 'pusat' } : undefined }); }
  function ansuran(p, id) { return Math.ceil(skala(p, CONFIG.ASET[id].rm) / CONFIG.BULAN / 100) * 100; }
  function semakBina(p, id) { if (!CONFIG.ASET[id]) { return 'Pilihan tidak sah.'; } if (!presiden(p)) { return 'Hanya Presiden parti.'; } if (cari(p, id)) { return 'Sudah ada.'; } if (senarai(p).some(function (z) { return !z.siap; })) { return 'Satu projek pada satu masa.'; } return KP().ambil(p).dana < ansuran(p, id) * 2 ? 'Dana parti tidak mencukupi.' : ''; }
  function bina(id) { var p = S().loadPlayer(), e = semakBina(p, id); if (e) { return gagal(e); } var x = KP().ambil(p), n = ansuran(p, id); x.aset = senarai(p).concat([{ id: id, i: idx(p), siap: 0, bayar: 1, lewat: 0 }]); x.dana -= n; x.belanja += n; x.bulan.program -= n; var r = simpan(x, {}, 'Mula membina ' + CONFIG.ASET[id].nama); return r.ok ? { ok: true, mesej: 'Pembinaan bermula. Ansuran ' + KP().rm(n) + ' sebulan.' } : gagal(r); }
  function kosBaik(p, id) { return skala(p, CONFIG.ASET[id].rm * CONFIG.BAIK); }
  function perluBaik(p, z) { return !!z.siap && idx(p) - (z.baik || z.siap) >= CONFIG.UMUR; }
  function semakBaik(p, id) { var z = cari(p, id); return !z || !z.siap ? 'Pilihan tidak sah.' : !presiden(p) ? 'Hanya Presiden parti.' : !perluBaik(p, z) ? 'Keadaan masih baik.' : KP().ambil(p).dana < kosBaik(p, id) ? 'Dana parti tidak mencukupi.' : ''; }
  function ubah(p, id, f) { var x = KP().ambil(p); x.aset = senarai(p).map(function (z) { if (z.id === id) { z = salin(z); f(z, x); } return z; }); return x; }
  function baiki(id) { var p = S().loadPlayer(), e = semakBaik(p, id); if (e) { return gagal(e); } var n = kosBaik(p, id), x = ubah(p, id, function (z, y) { z.baik = idx(p); y.dana -= n; y.belanja += n; y.bulan.program -= n; }), r = simpan(x, {}, 'Baik pulih ' + CONFIG.ASET[id].nama); return r.ok ? { ok: true, mesej: 'Bangunan dibaik pulih.' } : gagal(r); }
  function semakCagar(p, id) { var z = cari(p, id); return !z || !z.siap ? 'Pilihan tidak sah.' : !presiden(p) ? 'Hanya Presiden parti.' : z.cagar ? 'Masih dicagar.' : ''; }
  function tunaiCagar(p, id) { return skala(p, CONFIG.ASET[id].rm * CONFIG.CAGAR.tunai); }
  function cagar(id) { var p = S().loadPlayer(), e = semakCagar(p, id); if (e) { return gagal(e); } var n = tunaiCagar(p, id), x = ubah(p, id, function (z, y) { z.cagar = { baki: CONFIG.CAGAR.bulan, n: Math.ceil(n * CONFIG.CAGAR.bayar / CONFIG.CAGAR.bulan / 100) * 100 }; z.lewat = 0; y.dana += n; }), r = simpan(x, {}, 'Mencagar ' + CONFIG.ASET[id].nama); return r.ok ? { ok: true, mesej: 'Dana parti +' + KP().rm(n) + '. Bayaran balik selama 24 bulan.' } : gagal(r); }
  function aktif(p, id) { var z = cari(p, id); return !!(z && z.siap && !perluBaik(p, z)); }
  function bonusPRU(p) { return Object.keys(CONFIG.ASET).reduce(function (a, id) { return a + (aktif(p, id) ? CONFIG.ASET[id].pru || 0 : 0); }, 0); }
  function faktorKempen(p) { return aktif(p, 'cetak') ? 1 - CONFIG.ASET.cetak.kempen : 1; }
  function tambahKuat(p, x, n) { if (p.parti === 'PSENDIRI' && p.partiSendiri) { var y = salin(p.partiSendiri); y.kekuatan = clamp((Number(y.kekuatan) || 0) + n, 0, 100); return { partiSendiri: y }; } x.kekuatan = clamp(x.kekuatan + n, 0, 100); return {}; }
  function prosesBulan() {
    var p = S().loadPlayer(), ev = [], l, x, patch = {}, pr; if (!p || p.tamat || !senarai(p).length) { return { peristiwa: ev }; } x = KP().ambil(p); pr = presiden(p); l = []; function E(m) { ev.push({ jenis: 'kparti', mesej: m }); } function kuat(n) { var q = Object.assign({}, p, patch); Object.assign(patch, tambahKuat(q, x, n)); }
    senarai(p).forEach(function (z0) {
      var z = salin(z0), C = CONFIG.ASET[z.id], perlu, n; if (!C) { return; } if (!z.siap || z.cagar) {
        n = z.siap ? z.cagar.n : ansuran(p, z.id); if (x.dana >= n || !pr) { if (pr) { x.dana -= n; x.belanja += n; } z.lewat = 0; if (z.siap) { z.cagar.baki--; if (z.cagar.baki <= 0) { z.cagar = null; E('🏦 Cagaran ' + C.nama + ' selesai dibayar.'); } } else { z.bayar++; if (z.bayar >= CONFIG.BULAN) { z.siap = idx(p); if (C.kuat) { kuat(C.kuat); } E('🏢 ' + C.nama + ' siap dibina.'); } } }
        else { z.lewat++; if (z.lewat >= CONFIG.LEWAT) { if (z.siap && C.kuat) { kuat(-C.kuat); } kuat(CONFIG.LUCUT); E('🏦 Ansuran tertunggak 3 bulan. Bank mengambil ' + C.nama + '. Kekuatan parti ' + CONFIG.LUCUT + '.'); return; } E('⚠️ Ansuran ' + C.nama + ' tertunggak ' + z.lewat + ' bulan.'); }
      } else if (z.siap && pr) { perlu = skala(p, C.rm * CONFIG.JAGA); x.dana += skala(p, C.rm * (C.sewa || 0)) - Math.min(perlu, Math.max(0, x.dana)); if (idx(p) - (z.baik || z.siap) === CONFIG.UMUR) { E('🔧 ' + C.nama + ' perlu dibaik pulih. Kesannya berhenti sehingga dibaiki.'); } } l.push(z);
    }); x.aset = l; simpan(x, {}, null, patch); return { peristiwa: ev };
  }
  function keadaan(p) { return Object.keys(CONFIG.ASET).map(function (id) { var C = CONFIG.ASET[id], z = cari(p, id); return { id: id, ikon: C.ikon, nama: C.nama, nota: C.nota, rm: skala(p, C.rm), ansuran: ansuran(p, id), sebab: semakBina(p, id), ada: z, kemajuan: z && !z.siap ? z.bayar : 0, jaga: skala(p, C.rm * CONFIG.JAGA), sewa: skala(p, C.rm * (C.sewa || 0)), perluBaik: !!(z && perluBaik(p, z)), kosBaik: kosBaik(p, id), semakBaik: semakBaik(p, id), tunai: tunaiCagar(p, id), semakCagar: semakCagar(p, id) }; }); }
  return { CONFIG: CONFIG, senarai: senarai, bina: bina, baiki: baiki, cagar: cagar, bonusPRU: bonusPRU, faktorKempen: faktorKempen, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/sasaran-menteri.js */
;/* ==========================================================================
   Nusa Politik — js/sasaran-menteri.js   (v17.35)
   Baris 249 (mockup v17-sasaran-menteri dipersetujui): sasaran tahunan menteri.
     PM: Januari memberi 1 hingga 3 sasaran kepada 8 menteri utama (KPI: js/pejabat-pm.js); dibiarkan hingga Mac = sasaran mudah.
     Kemajuan bulanan ikut KPI; lebih banyak sasaran = lebih perlahan. Tindakan: peruntukan, amaran, siasat, kecilkan.
     Krisis negara: tugaskan paling banyak dua menteri, sekali bagi setiap krisis. Disember: laporan.
     Menteri: PM memberi satu sasaran; gagal dua tahun berturut-turut = Risiko rombakan naik.
   State p.ssm = { tahun, m:{ port:{ t:[0..2], maju, buat:{}, kecil } }, tugas:{ k, p:[] }, lapor:{…}, saya:{ tahun, i, maju, buat, gagal } }.
   ANDAIAN: semua sasaran dan angka rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSasaranMenteri = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function aras(p) { var k = KB().getKabinet(p); return k.hasGovernmentRole ? k.roleLevel : ''; }
  function PP() { return modul('MyPolitikPejabatPM', 'pejabat-pm.js'); }
  function KN() { return modul('MyPolitikKrisisNegara', 'krisis-negara.js'); }
  var CONFIG = {
    SUSAH: [{ nama: 'Mudah', beban: 0.7, ganjar: 2 }, { nama: 'Sederhana', beban: 1, ganjar: 4 }, { nama: 'Sukar', beban: 1.5, ganjar: 7 }], ASAS: 9.5, AUTO: 3,
    BUAT: { dana: { ikon: '💰', nama: 'Tambah peruntukan', nota: 'Kemajuan +15', maju: 15, rizab: 0.2 }, amaran: { ikon: '⚠️', nama: 'Beri amaran', nota: 'Kemajuan +8, Setia −6', maju: 8, ap: 1, setia: -6 }, siasat: { ikon: '🔎', nama: 'Siasat prestasi', nota: 'Tahu sebab lewat, Kemajuan +5', maju: 5, ap: 1 }, kecil: { ikon: '✏️', nama: 'Kecilkan sasaran', nota: 'Kemajuan +25, ganjaran separuh', maju: 25 } },
    SAYA: { ap: 2, maju: 12, ip: 20, rating: 5, gagal: -4, rombak: 25 }, KRISIS: { baik: 9, sesuai: 5, kurang: 2, maks: 2 },
    T: {
      'Menteri Kewangan': ['Kemas kini sistem cukai', 'Kurangkan hutang negara', 'Seimbangkan belanjawan'], 'Menteri Dalam Negeri': ['Percepat urusan pasport', 'Kurangkan jenayah jalanan', 'Tumpaskan sindiket penipuan'], 'Menteri Pertahanan': ['Baiki rumah anggota tentera', 'Kawal sempadan laut', 'Ganti kapal lama'], 'Menteri Pendidikan': ['Cat semula 200 sekolah', 'Baiki 300 sekolah usang', 'Naikkan kadar celik membaca'],
      'Menteri Kesihatan': ['Pendekkan masa menunggu', 'Siapkan 5 klinik desa', 'Lantik 2,000 jururawat'], 'Menteri Luar Negeri': ['Buka dua pejabat konsul', 'Tambah perjanjian dagang', 'Anjurkan sidang damai'], 'Menteri Ekonomi': ['Latih semula 10,000 pekerja', 'Tarik pelabur baharu', 'Naikkan gaji pekerja'], 'Menteri Kerja Raya': ['Turap jalan berlubang', 'Siapkan jambatan tertangguh', 'Siapkan lebuh raya baharu']
    },
    PADAN: { bencana: ['Menteri Kerja Raya', 'Menteri Kesihatan', 'Menteri Pertahanan'], ekonomi: ['Menteri Ekonomi', 'Menteri Kewangan', 'Menteri Luar Negeri'], kesihatan: ['Menteri Kesihatan', 'Menteri Dalam Negeri', 'Menteri Kewangan'], keselamatan: ['Menteri Dalam Negeri', 'Menteri Pertahanan', 'Menteri Kesihatan'], teknologi: ['Menteri Kerja Raya', 'Menteri Dalam Negeri', 'Menteri Pertahanan'], luar: ['Menteri Luar Negeri', 'Menteri Ekonomi', 'Menteri Kewangan'] },
    AM: ['Siapkan aduan tertunggak', 'Lancarkan satu program rakyat', 'Ubah cara kementerian bekerja']
  };
  function X(p) { var x = p && p.ssm && typeof p.ssm === 'object' ? salin(p.ssm) : {}; x.m = x.m || {}; return x; }
  function pm(p) { return !!p && !p.tamat && aras(p) === 'PERDANA_MENTERI'; }
  function menteri(p) { return !!p && !p.tamat && /^(MENTERI_PENUH|TIMBALAN_PM)$/.test(aras(p)); }
  function senarai(p) { return pm(p) ? PP().senaraiMenteri(p).filter(function (m) { return CONFIG.T[m.portfolio]; }) : []; }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: Object.assign({ ssm: x }, patch || {}), log: log ? { tindakan: 'sasaran', nama: log, peringkat: 'ahli' } : undefined }); }
  function tahunIni(p) { var x = X(p); if (x.tahun !== parseInt(p.tahun, 10)) { x.tahun = parseInt(p.tahun, 10); x.mula = idx(p); x.m = {}; } return x; }
  function kadar(m, t) { var b = t.reduce(function (a, i) { return a + CONFIG.SUSAH[i].beban; }, 0); return CONFIG.ASAS * (m.kpi / 55) / Math.max(0.8, b * 0.8); }
  /** Pilih atau buang satu sasaran (Januari hingga Mac, atau 3 bulan pertama sebagai PM). */
  function bolehPilih(p) { var x = tahunIni(p); return pm(p) && idx(p) - (x.mula || idx(p)) < CONFIG.AUTO && parseInt(p.bulan, 10) <= 9; }
  function pilih(port, i) {
    var p = S().loadPlayer(), x, y; i = Number(i); if (!bolehPilih(p) || !senarai(p).some(function (m) { return m.portfolio === port; }) || !CONFIG.SUSAH[i]) { return gagal('Pilihan tidak sah.'); } x = tahunIni(p); y = x.m[port] || { t: [], maju: 0, buat: {} }; var ada = y.t.indexOf(i) >= 0; if (ada && y.t.length === 1) { return gagal('Setiap menteri perlu sekurang-kurangnya satu sasaran.'); }
    y.t = ada ? y.t.filter(function (z) { return z !== i; }) : y.t.concat([i]).sort(); x.m[port] = y; var r = simpan(x); return r.ok ? { ok: true, senyap: true, mesej: '' } : gagal(r);
  }
  function semakBuat(p, port, id) { var x = X(p), y = x.m[port], B = CONFIG.BUAT[id]; if (!pm(p) || !y || !B || x.tahun !== parseInt(p.tahun, 10)) { return 'Pilihan tidak sah.'; } if (y.maju >= 100) { return 'Sudah tercapai.'; } if (y.buat[id] === (id === 'kecil' ? 1 : idx(p))) { return id === 'kecil' ? 'Sudah dikecilkan.' : 'Sudah dibuat bulan ini.'; } if (B.rizab) { var rz = modul('MyPolitikMOF', 'mof.js').rizab(p).kini; if (Number(rz) < B.rizab) { return 'Rizab negara tidak mencukupi.'; } } return apKurang(p, B.ap || 0); }
  function buat(port, id) {
    var p = S().loadPlayer(), e = semakBuat(p, port, id); if (e) { return gagal(e); } var x = X(p), y = x.m[port], B = CONFIG.BUAT[id], patch = {}, kes = B.ap ? { ap: -B.ap } : {}, m = B.nota + '.'; y.maju = clamp(y.maju + B.maju, 0, 100); y.buat[id] = id === 'kecil' ? 1 : idx(p); if (id === 'kecil') { y.kecil = 1; }
    if (B.rizab) { var mf = salin(p.mof || modul('MyPolitikMOF', 'mof.js').getMOF({})); mf.nationalTreasury = Math.round(((Number(mf.nationalTreasury) || 0) - B.rizab) * 10) / 10; patch.mof = mf; } if (B.setia) { var q = PP().getPPM(p), ms = senarai(p).filter(function (z) { return z.portfolio === port; })[0]; q.menteri.setia[port] = clamp((ms ? ms.setia : 60) + B.setia, 0, 100); patch.ppm = q; }
    if (id === 'siasat') { var z = senarai(p).filter(function (q1) { return q1.portfolio === port; })[0]; m = (z && z.kpi < 50 ? 'Sebab lewat: menteri kurang cekap.' : y.t.length > 2 ? 'Sebab lewat: terlalu banyak sasaran.' : 'Sebab lewat: kekurangan kakitangan.') + ' Kemajuan +5.'; } var r = simpan(x, kes, B.nama + ': ' + port, patch); return r.ok ? { ok: true, mesej: m } : gagal(r);
  }
  /* ---------- Krisis ---------- */
  function krisis(p) { var s = p && p.krisisNegara, a = s && s.aktif; return pm(p) && a && a.fasa !== 'amaran' ? { a: a, k: KN().cari(a.id), kunci: a.id + a.mula } : null; }
  function padan(k, port) { var l = CONFIG.PADAN[k.kat] || [], i = l.indexOf(port); return i === 0 ? 'baik' : i > 0 ? 'sesuai' : 'kurang'; }
  function tugas(port) {
    var p = S().loadPlayer(), q = krisis(p), x = X(p); if (!q || !senarai(p).some(function (m) { return m.portfolio === port; })) { return gagal('Tiada krisis untuk diuruskan.'); } if (!x.tugas || x.tugas.k !== q.kunci) { x.tugas = { k: q.kunci, p: [] }; } if (x.tugas.p.indexOf(port) >= 0) { return gagal('Menteri ini sudah ditugaskan.'); } if (x.tugas.p.length >= CONFIG.KRISIS.maks) { return gagal('Paling banyak dua menteri.'); } var e = apKurang(p, 1); if (e) { return gagal(e); }
    x.tugas.p.push(port); var kn = salin(p.krisisNegara), n = CONFIG.KRISIS[padan(q.k, port)]; kn.aktif.potong = (kn.aktif.potong || 0) + n; var r = simpan(x, { ap: -1 }, 'Tugas kecemasan: ' + port, { krisisNegara: kn }); return r.ok ? { ok: true, mesej: port + ' ditugaskan. Tahap krisis bulan depan −' + n + '.' } : gagal(r);
  }
  /* ---------- Anda sebagai menteri ---------- */
  function sayaT(p, i) { var k = KB().getKabinet(p), l = CONFIG.T[k.portfolioName] || CONFIG.AM; return l[i]; }
  function semakSaya(p) { var s = X(p).saya; return !menteri(p) || !s ? 'Pilihan tidak sah.' : s.maju >= 100 ? 'Sudah tercapai.' : s.buat === idx(p) ? 'Sudah dibuat bulan ini.' : apKurang(p, CONFIG.SAYA.ap); }
  function usaha() { var p = S().loadPlayer(), e = semakSaya(p); if (e) { return gagal(e); } var x = X(p); x.saya.maju = clamp(x.saya.maju + CONFIG.SAYA.maju, 0, 100); x.saya.buat = idx(p); var r = simpan(x, { ap: -CONFIG.SAYA.ap }, 'Menumpukan sasaran PM'); return r.ok ? { ok: true, mesej: 'Kemajuan +' + CONFIG.SAYA.maju + '.' } : gagal(r); }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], x, b, r; if (!p || p.tamat) { return { peristiwa: ev }; } b = parseInt(p.bulan, 10); r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|ssm|' + idx(p)); function E(m) { ev.push({ jenis: 'kabinet', mesej: m }); }
    if (pm(p)) {
      var L = senarai(p); if (!L.length) { return { peristiwa: ev }; } x = tahunIni(p); var tg = krisis(p) && x.tugas && x.tugas.k === krisis(p).kunci ? x.tugas.p : [], d = { pop: 0, rating: 0, rombak: 0 };
      if (b === 1) { E('🎯 Tahun baharu: beri sasaran kepada menteri di Pejabat PM › Menteri.'); } L.forEach(function (m) { var y = x.m[m.portfolio]; if (!y && idx(p) - x.mula >= CONFIG.AUTO - 1) { y = x.m[m.portfolio] = { t: [0], maju: 0, buat: {} }; } if (y && tg.indexOf(m.portfolio) < 0) { y.maju = Math.round(clamp(y.maju + kadar(m, y.t) * (0.85 + r() * 0.3), 0, 100)); } });
      if (b === 12 && idx(p) - x.mula >= 5) { var j = [], patch = {}, q = PP().getPPM(p); L.forEach(function (m) { var y = x.m[m.portfolio]; if (!y) { return; } var ok = y.maju >= 100, g = y.t.reduce(function (a, i) { return a + CONFIG.SUSAH[i].ganjar; }, 0) / (y.kecil ? 2 : 1); j.push({ p: m.portfolio, n: m.nama, ok: ok, maju: y.maju }); if (ok) { d.pop += g; q.menteri.kpi[m.portfolio] = clamp(m.kpi + 4, 0, 100); } else { d.rating--; q.menteri.kpi[m.portfolio] = clamp(m.kpi - 4, 0, 100); } }); patch.ppm = q; d.pop = Math.min(8, Math.round(d.pop / 5)); d.rating = Math.max(-5, d.rating) + 2; x.lapor = { tahun: x.tahun, l: j, pop: d.pop, rating: d.rating }; simpan(x, {}, null, patch); KB().laras(d); E('📜 Laporan sasaran menteri: ' + j.filter(function (z) { return z.ok; }).length + ' daripada ' + j.length + ' tercapai.'); }
      else { simpan(x); } return { peristiwa: ev };
    }
    if (!menteri(p)) { if (p.ssm) { simpan(null); } return { peristiwa: ev }; } x = X(p); var s = x.saya, C = CONFIG.SAYA, kes = {}, lr = null, kb = KB().getKabinet(p), th = parseInt(p.tahun, 10);
    if (!s || (s.tahun !== th)) { if (b <= 6) { x.saya = { tahun: th, i: r() < 0.5 ? 1 : r() < 0.6 ? 0 : 2, maju: 0, gagal: s ? s.gagal || 0 : 0 }; simpan(x); E('🎯 PM memberi anda sasaran tahun ini: ' + sayaT(p, x.saya.i) + '.'); } return { peristiwa: ev }; }
    s.maju = Math.round(clamp(s.maju + CONFIG.ASAS * 0.75 * ((Number(kb.governanceRating) || 50) / 55) / Math.max(0.8, CONFIG.SUSAH[s.i].beban), 0, 100));
    if (b === 12 && !s.siap) { s.siap = 1; if (s.maju >= 100) { s.gagal = 0; kes.ip = C.ip; lr = { rating: C.rating, rombak: -5 }; E('🎯 Sasaran PM tercapai. KPI +' + C.rating + '.'); } else { s.gagal = (s.gagal || 0) + 1; lr = { rating: C.gagal, rombak: s.gagal >= 2 ? C.rombak : 5 }; E('🎯 Sasaran PM gagal. KPI ' + C.gagal + '.' + (s.gagal >= 2 ? ' Gagal dua tahun: Risiko rombakan +' + C.rombak + '.' : '')); } }
    simpan(x, kes); if (lr) { KB().laras(lr); } return { peristiwa: ev };
  }
  function keadaan(p) {
    if (pm(p)) { var x = tahunIni(p), q = krisis(p), tg = q && x.tugas && x.tugas.k === q.kunci ? x.tugas.p : []; return { pm: true, tahun: x.tahun, boleh: bolehPilih(p), lapor: x.lapor || null, senarai: senarai(p).map(function (m) { var y = x.m[m.portfolio] || null; return { port: m.portfolio, nama: m.nama, kpi: m.kpi, y: y, t: CONFIG.T[m.portfolio].map(function (n, i) { return { i: i, nama: n, susah: CONFIG.SUSAH[i].nama, ganjar: CONFIG.SUSAH[i].ganjar, on: !!(y && y.t.indexOf(i) >= 0) }; }), lewat: !!(y && y.maju < 100 && y.maju < (idx(p) - x.mula) * 8 - 8), buat: Object.keys(CONFIG.BUAT).map(function (id) { return Object.assign({ id: id, sebab: semakBuat(p, m.portfolio, id) }, CONFIG.BUAT[id]); }) }; }), krisis: q ? { nama: q.k.nama, ikon: q.k.ikon, sudah: tg, l: senarai(p).map(function (m) { return { port: m.portfolio, padan: padan(q.k, m.portfolio), n: CONFIG.KRISIS[padan(q.k, m.portfolio)] }; }).sort(function (a, c) { return c.n - a.n; }).slice(0, 5) } : null }; }
    var s = menteri(p) ? X(p).saya : null; return s ? { pm: false, nama: sayaT(p, s.i), susah: CONFIG.SUSAH[s.i].nama, maju: s.maju, gagal: s.gagal || 0, sebab: semakSaya(p) } : null;
  }
  return { CONFIG: CONFIG, pilih: pilih, buat: buat, tugas: tugas, usaha: usaha, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/had-penggal.js */
;/* ==========================================================================
   Nusa Politik — js/had-penggal.js   (v17.37)
   Maklum balas baris 460: DAP, AMANAH, BERSATU dan PKR: ketua parti mengusulkan supaya had 3 penggal dibuang.
     2 AP; sokongan = Perwakilan (55%) + Reputasi (30%) + rawak; perlu 67%. Jeda 24 bulan. Lulus: Integriti -5. Ditolak: Perwakilan -4.
     Juga: pemimpin Pusat NPC bersara selepas 14 hingga 20 tahun, supaya nama yang sama tidak kekal berpuluh tahun (semua parti).
   State p.hadP = { parti, buang:true, i }, p.npc.lamaP = { kunci:{ n, t } }.
   ANDAIAN: semua angka rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikHadPenggal = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function presiden(p) { return !!(p && !p.tamat && PR().adalahPresiden(p)); }
  var CONFIG = { PARTI: { DAP: ['MyPolitikDAP', 'dap.js', 'penggalSA'], AMANAH: ['MyPolitikAmanah', 'amanah.js', 'penggalPresiden'], BERSATU: ['MyPolitikBersatu', 'bersatu.js', 'penggalPresiden'], PKR: ['MyPolitikPKR', 'pkr.js', 'penggalPresiden'] }, AP: 2, PERLU: 67, JEDA: 24, GAGAL: -4, INTEGRITI: -5, TAHUN: [14, 20], SLOT: [['ketua'], ['timbalan'], ['naib'], ['naibpresiden', 0], ['naibpresiden', 1], ['naibpresiden', 2]] };
  function X(p) { var x = p && p.hadP; return x && x.parti === p.parti ? salin(x) : { parti: p.parti }; }
  /** true jika had sudah dibuang: js/dap.js, js/amanah.js, js/bersatu.js tidak lagi menyekat. */
  function tiada(p) { return !!(p && p.hadP && p.hadP.buang && p.hadP.parti === p.parti); }
  function penggal(p) { var c = CONFIG.PARTI[p.parti], m = c ? modul(c[0], c[1]) : null; return m && m[c[2]] ? m[c[2]](p) : 0; }
  function sokongan(p) { return Math.round(clamp(8 + (Number(p.kesetiaan && p.kesetiaan.perwakilan) || 50) * 0.55 + (Number(p.reputasi) || 50) * 0.3, 10, 92)); }
  function semak(p) { var x = X(p); return !p || !CONFIG.PARTI[p.parti] || !presiden(p) ? 'Hanya ketua parti.' : x.buang ? 'Had sudah dibuang.' : x.i && idx(p) - x.i < CONFIG.JEDA ? 'Usul baharu dalam ' + (CONFIG.JEDA - idx(p) + x.i) + ' bulan.' : apKurang(p, CONFIG.AP); }
  function usul(o) {
    var p = S().loadPlayer(), e = semak(p); if (e) { return gagal(e); } var n = Math.round(clamp(sokongan(p) + (((o && o.rng) || Math.random)() - 0.5) * 12, 0, 100)), ok = n >= CONFIG.PERLU, x = X(p), kes = { ap: -CONFIG.AP }; x.i = idx(p); if (ok) { x.buang = true; } else { kes.kesetiaan = { perwakilan: CONFIG.GAGAL }; }
    var r = S().applyEffects(kes, { kiraTindakan: true, patch: { hadP: x }, log: { tindakan: 'had_penggal', nama: 'Usul membuang had 3 penggal', peringkat: 'pusat' } }); if (!r.ok) { return gagal(r); } if (ok) { modul('MyPolitikIntegriti', 'integriti.js').ubahSkor(CONFIG.INTEGRITI, 'had penggal ketua parti dibuang'); }
    return { ok: true, lulus: ok, mesej: ok ? 'Usul diluluskan dengan ' + n + '%. Had 3 penggal dibuang. Integriti −5.' : 'Usul ditolak: ' + n + '% setuju, perlu ' + CONFIG.PERLU + '%. Perwakilan −4.' };
  }
  function keadaan(p) { return p && CONFIG.PARTI[p.parti] && presiden(p) ? { buang: tiada(p), penggal: penggal(p), sokongan: sokongan(p), sebab: semak(p) } : null; }
  /** Setiap Januari: pemimpin Pusat NPC yang terlalu lama bersara. */
  function prosesBulan() {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat || parseInt(p.bulan, 10) !== 1) { return { peristiwa: ev }; } var O = modul('MyPolitikOrganisasi', 'organisasi.js'), b; try { b = O.getStruktur(p).induk.pusat; } catch (e) { return { peristiwa: ev }; } if (!b || !O.namaSlot || !O.kunciNPC) { return { peristiwa: ev }; }
    var n = salin(p.npc || {}), th = parseInt(p.tahun, 10), ubah = false; n.nama = n.nama || {}; n.lamaP = n.lamaP && n.lamaP.parti === p.parti ? n.lamaP : { parti: p.parti };
    CONFIG.SLOT.forEach(function (s, i) {
      var z = i > 2 ? (b.tambahan || [])[s[1]] : b[s[0]], k = O.kunciNPC('pusat', null, s[0], s[1]); if (!z || !z.nama || z.pemain || z.hub || z.kunci && z.kunci !== k) { return; } var y = n.lamaP[k], r = S().rngBerbenih([p.id, 'bersaraP', k, th].join('|'));
      if (!y || y.n !== z.nama) { n.lamaP[k] = { n: z.nama, t: y ? th : th - Math.floor(r() * 8) }; ubah = true; return; } var had = CONFIG.TAHUN[0] + Math.floor(S().rngBerbenih(k + y.n)() * (CONFIG.TAHUN[1] - CONFIG.TAHUN[0] + 1)); if (th - y.t < had) { return; }
      var baru, c = 0; do { baru = O.namaSlot(p, 'pusat', null, s[0] === 'naibpresiden' ? 'naib' : s[0], r); c++; } while (baru === z.nama && c < 5); n.nama[k] = baru; n.lamaP[k] = { n: baru, t: th }; ubah = true; ev.push({ jenis: 'parti', mesej: z.nama + ' bersara selepas ' + (th - y.t) + ' tahun. ' + baru + ' mengambil alih.' });
    });
    if (ubah) { S().applyEffects({}, { kiraTindakan: false, patch: { npc: n } }); } return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, tiada: tiada, semak: semak, usul: usul, sokongan: sokongan, keadaan: keadaan, prosesBulan: prosesBulan };
});
/* js/honorarium.js */
;/* ==========================================================================
   Nusa Politik — js/honorarium.js   (v17.41)
   Baris 464 (mockup v17-honorarium dipersetujui): honorarium pemegang jawatan Pusat dan had bajet tahunan parti.
     Presiden memilih kadar (sekali setahun) dan mengusulkan kenaikan bajet +20%, +40% atau +60% (sekali setahun, 1 AP). Dana bawah 3 bulan kos: honorarium ditangguh.
     Presiden NPC membayar saguhati (parti besar dan sederhana). Pemain berjawatan Pusat menerima bayaran itu sebagai pendapatan sendiri.
   State p.kparti.hono = { kadar, tahun, tangguh }, p.kparti.had = { n, pct, usul: tahun }.
   ANDAIAN: semua angka rekaan, bukan kadar parti sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikHonorarium = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function aras(p) { var k = KB().getKabinet(p); return k.hasGovernmentRole ? k.roleLevel : ''; }
  var CONFIG = { KADAR: { tiada: { ikon: '🚫', nama: 'Tiada', n: [0, 0, 0], ajk: 0 }, saguhati: { ikon: '🪙', nama: 'Saguhati', n: [1000, 600, 200], ajk: 2 }, sederhana: { ikon: '💵', nama: 'Sederhana', n: [2500, 1500, 500], ajk: 4 }, tinggi: { ikon: '💎', nama: 'Tinggi', n: [5000, 3000, 1000], ajk: 6, akar: -2 } }, BIL: [1, 6, 33], SKALA_MIN: 0.3, RIZAB: 3, TANGGUH: -3, HAD: { 20: 38, 40: 21, 60: 3 }, AP: 1, GAGAL: -2 };
  function KP() { return modul('MyPolitikKewanganParti', 'kewangan-parti.js'); }
  function presiden(p) { var P = modul('MyPolitikPRU', 'pru.js'); return !!(p && P.adalahPresiden(p)); }
  function sah(p) { return !!(p && p.parti && !p.tamat && p.parti !== 'BEBAS' && !p.mulaBebas); }
  function bundar(n) { return Math.round(n / 50) * 50; }
  function f(p) { return Math.max(CONFIG.SKALA_MIN, KP().skala(p)); }
  /** Aras jawatan Pusat pemain: 0 Presiden, 1 pimpinan tertinggi atau ketua sayap, 2 ahli Pusat, -1 tiada. */
  function aras(p) { var l = (p.jawatanList || []).filter(function (j) { return j && j.peringkat === 'pusat'; }); if (presiden(p)) { return 0; } return !l.length ? -1 : l.some(function (j) { return /^(timbalan_presiden|naib_presiden)/.test(j.kod) || /^sayap_pusat_/.test(j.kod); }) ? 1 : 2; }
  function kadar(p, x) { if (!presiden(p)) { return KP().skala(p) >= 0.5 ? 'saguhati' : 'tiada'; } x = x || KP().ambil(p); return x.hono && CONFIG.KADAR[x.hono.kadar] ? x.hono.kadar : 'tiada'; }
  function kos(p, id) { var K = CONFIG.KADAR[id], s = f(p); return CONFIG.BIL.reduce(function (a, n, i) { return a + n * bundar(K.n[i] * s); }, 0); }
  function bayar(p, id) { var a = aras(p); return a < 0 ? 0 : bundar(CONFIG.KADAR[id].n[a] * f(p)); }
  /** Jumlah yang pemain terima bulan ini (js/pendapatan.js). */
  function terima(p) { if (!sah(p) || aras(p) < 0) { return 0; } var x = presiden(p) ? KP().ambil(p) : null; return x && x.hono && x.hono.tangguh ? 0 : bayar(p, kadar(p, x)); }
  function semakKadar(p, id) { var x; if (!sah(p) || !presiden(p)) { return 'Hanya Presiden parti.'; } x = KP().ambil(p); return !CONFIG.KADAR[id] || kadar(p, x) === id ? 'Pilihan tidak sah.' : x.hono && x.hono.tahun === parseInt(p.tahun, 10) ? 'Kadar sudah ditukar tahun ini.' : x.dana < kos(p, id) * CONFIG.RIZAB ? 'Dana parti tidak mencukupi.' : ''; }
  function pilih(id) {
    var p = S().loadPlayer(), e = semakKadar(p, id); if (e) { return gagal(e); } var x = KP().ambil(p), l = CONFIG.KADAR[kadar(p, x)], K = CONFIG.KADAR[id], n = K.ajk - l.ajk, kes = { kesetiaan: { ajk: n } }; if (K.akar) { kes.kesetiaan.akarUmbi = K.akar; } x.hono = { kadar: id, tahun: parseInt(p.tahun, 10) };
    var r = S().applyEffects(kes, { kiraTindakan: true, patch: { kparti: x }, log: { tindakan: 'kparti', nama: 'Honorarium parti: ' + K.nama, peringkat: 'pusat' } }); return r.ok ? { ok: true, mesej: 'Kadar honorarium ditukar. Sokongan AJK ' + (n < 0 ? '−' : '+') + Math.abs(n) + '.' } : gagal(r);
  }
  /* had bajet */
  /** Bajet asas (tanpa usul terdahulu) dinaikkan pct peratus. */
  function bajet(p, pct) { var x = KP().ambil(p); x.had = null; return Math.round(KP().bajet(p, x) * (1 + pct / 100) / 1000) * 1000; }
  function peluang(p, pct) { var k = p.kesetiaan || {}; return Math.round(clamp((Number(k.ajk) || 0) * 0.5 + (Number(k.perwakilan) || 0) * 0.3 + CONFIG.HAD[pct], 5, 95)); }
  function semakHad(p, pct) { var x; if (!sah(p) || !presiden(p)) { return 'Hanya Presiden parti.'; } if (!CONFIG.HAD[pct] && CONFIG.HAD[pct] !== 0) { return 'Pilihan tidak sah.'; } x = KP().ambil(p); return x.had && x.had.usul === parseInt(p.tahun, 10) ? 'Usul bajet sekali setahun.' : apKurang(p, CONFIG.AP); }
  function usul(pct, o) {
    pct = Number(pct); var p = S().loadPlayer(), e = semakHad(p, pct); if (e) { return gagal(e); } var x = KP().ambil(p), ok = ((o && o.rng) || Math.random)() * 100 < peluang(p, pct), n = bajet(p, pct), kes = { ap: -CONFIG.AP }, h = x.had || {}; h.usul = parseInt(p.tahun, 10); if (ok) { h.n = n; h.pct = pct; } else { kes.kesetiaan = { ajk: CONFIG.GAGAL }; } x.had = h;
    var r = S().applyEffects(kes, { kiraTindakan: true, patch: { kparti: x }, log: { tindakan: 'kparti', nama: 'Usul bajet parti', peringkat: 'pusat' } }); return r.ok ? { ok: true, lulus: ok, mesej: ok ? 'Usul bajet diluluskan: ' + KP().rm(n) + ' setahun.' : 'Usul bajet ditolak. Sokongan AJK −2.' } : gagal(r);
  }
  function prosesBulan() {
    var p = S().loadPlayer(), ev = [], n, x, id; if (!sah(p)) { return { peristiwa: ev }; }
    if (presiden(p)) {
      x = KP().ambil(p); id = kadar(p, x); if (id === 'tiada') { return { peristiwa: ev }; } var k = kos(p, id), kes = {}, lama = !!x.hono.tangguh; x.hono.tangguh = x.dana < k * CONFIG.RIZAB; if (x.hono.tangguh) { if (!lama) { kes.kesetiaan = { ajk: CONFIG.TANGGUH }; ev.push({ jenis: 'kparti', mesej: '⚠️ Honorarium parti ditangguh kerana dana rendah. Sokongan AJK −3.' }); } else { return { peristiwa: ev }; } } else { x.dana -= k; x.belanja += k; kes.myr = bayar(p, id); }
      S().applyEffects(kes, { kiraTindakan: false, tanpaKesukaran: true, pindahan: true, patch: { kparti: x } });
    } else { n = terima(p); if (n) { S().applyEffects({ myr: n }, { kiraTindakan: false, tanpaKesukaran: true, pindahan: true }); } } return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!sah(p) || !presiden(p)) { return null; } var x = KP().ambil(p), kd = kadar(p, x), s = f(p);
    return { kadar: kd, tangguh: !!(x.hono && x.hono.tangguh), kos: kos(p, kd), terima: terima(p), pilih: Object.keys(CONFIG.KADAR).map(function (id) { var K = CONFIG.KADAR[id]; return { id: id, ikon: K.ikon, nama: K.nama, akar: K.akar || 0, pres: bundar(K.n[0] * s), mt: bundar(K.n[2] * s), kos: kos(p, id), on: id === kd, sebab: id === kd ? '' : semakKadar(p, id) }; }),
      had: Object.keys(CONFIG.HAD).map(function (q) { return { pct: Number(q), n: bajet(p, q), peluang: peluang(p, q), sebab: semakHad(p, Number(q)) }; }), hadKini: x.had && x.had.n || 0 };
  }
  return { CONFIG: CONFIG, aras: aras, kadar: kadar, kos: kos, terima: terima, pilih: pilih, usul: usul, peluang: peluang, bajet: bajet, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/negeri-lain.js */
;/* ==========================================================================
   Nusa Politik — js/negeri-lain.js   (v17.42)
   Baris 459 (mockup v17-negeri-lain dipersetujui): kerajaan 11 negeri Semenanjung selain negeri pemain boleh bertukar.
     Punca: pilihan raya umum (semua negeri dikira semula), rakan keluar gabungan (majoriti 3 ke bawah, 2% sebulan) dan pilihan raya kecil (majoriti ±1).
     Negeri goyah: sebulan untuk bertindak. Presiden memujuk rakan (2 AP, +25%) atau membantu parti negeri (Dana parti, +15%).
     Kesan: Populariti parti ±2 apabila bertukar; PRU ±0.3 setiap negeri berbanding keadaan asal; Dana parti +RM 2,000 setiap negeri kawan.
     js/pejabat-pm.js kerajaanNegeri() membaca modul ini. Negeri pemain kekal ikut kad Kerusi DUN; Sabah dan Sarawak tidak berubah.
   State p.nlain = { n:{ nama:{ g, m, goyah, bantu:{pujuk,dana} } }, pru:kunci }.
   ANDAIAN: semua angka rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikNegeriLain = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function presiden(p) { return !!(p && !p.tamat && !p.mulaBebas && PR().adalahPresiden(p)); }
  var CONFIG = { NEGERI: ['Perlis', 'Kedah', 'Pulau Pinang', 'Perak', 'Selangor', 'Negeri Sembilan', 'Melaka', 'Johor', 'Pahang', 'Terengganu', 'Kelantan'], ASAL: { Perlis: ['PN', 13], Kedah: ['PN', 14], 'Pulau Pinang': ['PH', 12], Perak: ['BN', 3], Selangor: ['PH', 6], 'Negeri Sembilan': ['PH', 7], Melaka: ['BN', 6], Johor: ['BN', 11], Pahang: ['BN', 4], Terengganu: ['PN', 15], Kelantan: ['PN', 16] }, LAWAN: { Perlis: 'BN', Kedah: 'BN', Terengganu: 'BN', Kelantan: 'BN' },
    GOYAH: { had: 3, peluang: 0.02 }, PRK: 0.015, KEKAL: 45, RAMPAS: 30, BUAT: { pujuk: { ikon: '🗣️', nama: 'Pujuk rakan gabungan', ap: 2, n: 25 }, dana: { ikon: '💰', nama: 'Bantu parti negeri', rm: 50000, n: 15 } }, POP: 2, PRU: 0.3, DANA: 2000 };
  function sama(a, b) { return String(a || '').toLowerCase() === String(b || '').toLowerCase(); }
  function kunciPRU(p) { var k = p.kerusiNasional; return k && k.tahun ? k.tahun + '-' + k.bulan : 'mula'; }
  function X(p) { var x = p && p.nlain && p.nlain.n ? salin(p.nlain) : { n: {}, pru: p ? kunciPRU(p) : 'mula' }; CONFIG.NEGERI.forEach(function (n) { if (!x.n[n]) { x.n[n] = { g: CONFIG.ASAL[n][0], m: CONFIG.ASAL[n][1] }; } }); return x; }
  function milik(p, n) { var y = p && p.nlain && p.nlain.n && p.nlain.n[n], A = CONFIG.ASAL[n]; return y ? y.g : A ? A[0] : null; }
  function blokPN(p) { var G = modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js'); return /^(PAS|BERSATU|GERAKAN)$/.test(String(G ? G.wakilKod(p) : p.parti)); }
  function label(p) { var W = modul('MyPolitikWakil', 'wakil.js'), l = ''; try { l = W.labelGab(p); } catch (e) { l = ''; } return l || p.parti; }
  /** true jika negeri n diperintah gabungan yang bekerjasama dengan pemain (peraturan sama seperti js/pejabat-pm.js). null = bukan negeri modul ini. */
  function kawan(p, n) { var g = milik(p, n); return g ? (g === 'PN') === blokPN(p) : null; }
  function bil(p) { return CONFIG.NEGERI.filter(function (n) { return !sama(n, p.negeri) && kawan(p, n); }).length; }
  function asalBil(p) { var pn = blokPN(p); return CONFIG.NEGERI.filter(function (n) { return !sama(n, p.negeri) && (CONFIG.ASAL[n][0] === 'PN') === pn; }).length; }
  /** js/populariti.js untukPRU: ±0.3 setiap negeri berbanding keadaan asal. */
  function bonusPRU(p) { return p && p.nlain ? Math.round((bil(p) - asalBil(p)) * CONFIG.PRU * 10) / 10 : 0; }
  function tukar(p, x, n, menang) { var y = x.n[n]; y.g = menang ? (blokPN(p) ? 'PN' : milik({ nlain: null }, n) !== 'PN' ? CONFIG.ASAL[n][0] : /^(Perpaduan|GRS|GPS|BEBAS)$/i.test(label(p)) ? CONFIG.LAWAN[n] || 'BN' : label(p)) : blokPN(p) ? (CONFIG.ASAL[n][0] !== 'PN' ? CONFIG.ASAL[n][0] : 'BN') : 'PN'; }
  function popParti(p, n) { var PP = modul('MyPolitikPopulariti', 'populariti.js'), y = PP.getPP(p); y.nilai = clamp(Math.round((y.nilai + n) * 10) / 10, PP.CONFIG.MIN, PP.CONFIG.MAKS); return y; }
  function kuat(p, n) { var G = modul('MyPolitikGerakan', 'gerakan.js'), k = null, o = 0; try { k = G.kodNegeri(n); o = k ? G.mataPenuh(p, k) : 0; } catch (e) { o = 0; } var DN = modul('MyPolitikDunNegeri', 'dun-negeri.js'); return o + (DN ? DN.jentera(p, n) : 0); }   // v17.54: jentera yang dihantar Presiden
  function peluang(p, n, y) { var b = y.bantu || {}; return clamp(Math.round((kawan(p, n) ? CONFIG.KEKAL : CONFIG.RAMPAS) + (b.pujuk ? CONFIG.BUAT.pujuk.n : 0) + (b.dana ? CONFIG.BUAT.dana.n : 0) + kuat(p, n) * 0.6), 5, 95); }
  function semak(p, n, id) { var B = CONFIG.BUAT[id], y = X(p).n[n], K; if (!B || !y || !y.goyah || sama(n, p.negeri)) { return 'Pilihan tidak sah.'; } if (!presiden(p)) { return 'Hanya Presiden parti.'; } if (y.bantu && y.bantu[id]) { return 'Sudah dibuat.'; } K = modul('MyPolitikKewanganParti', 'kewangan-parti.js'); if (B.rm && K.ambil(p).dana < kos(p)) { return 'Dana parti tidak mencukupi.'; } return apKurang(p, B.ap || 0); }
  function kos(p) { return Math.round(CONFIG.BUAT.dana.rm * modul('MyPolitikKewanganParti', 'kewangan-parti.js').skala(p) / 1000) * 1000; }
  function buat(n, id) {
    var p = S().loadPlayer(), e = semak(p, n, id); if (e) { return gagal(e); } var x = X(p), y = x.n[n], B = CONFIG.BUAT[id], patch = { nlain: x }; y.bantu = y.bantu || {}; y.bantu[id] = 1; if (B.rm) { var k = modul('MyPolitikKewanganParti', 'kewangan-parti.js').ambil(p), r0 = kos(p); k.dana -= r0; k.belanja += r0; k.bulan.program -= r0; patch.kparti = k; }
    var r = S().applyEffects(B.ap ? { ap: -B.ap } : {}, { kiraTindakan: true, patch: patch, log: { tindakan: 'negeri_lain', nama: B.nama + ': ' + n, peringkat: 'pusat' } }); return r.ok ? { ok: true, mesej: 'Peluang +' + B.n + '%.' } : gagal(r);
  }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; } var x = X(p), i = idx(p), r = (o && o.rng) || S().rngBerbenih([p.id, 'nlain', i].join('|')), d = 0, kp = kunciPRU(p), l = CONFIG.NEGERI.filter(function (n) { return !sama(n, p.negeri); }), pp = p.popParti && Number(p.popParti.nilai) || 45, t = [];
    function jatuh(n, ke) { tukar(p, x, n, ke); d += ke ? CONFIG.POP : -CONFIG.POP; t.push(n); x.n[n].m = 1 + Math.floor(r() * 5); x.n[n].goyah = 0; x.n[n].bantu = null; }
    if (x.pru !== kp) {
      if (x.pru !== 'mula' || p.nlain) { l.forEach(function (n) { var y = x.n[n], kn = kawan({ parti: p.parti, tg: p.tg, partiSendiri: p.partiSendiri, nlain: x }, n), s = (kn ? 1 : -1) * (10 + y.m) + (pp - 45) * 0.6 + kuat(p, n) * 0.8 + (r() * 2 - 1) * 24, ke = s > 0; y.goyah = 0; y.bantu = null; if (ke !== kn) { jatuh(n, ke); } else { y.m = clamp(Math.round(Math.abs(s) / 2.2), 1, 18); } }); d = clamp(d, -3, 3); }
      x.pru = kp; if (t.length) { ev.push({ jenis: 'kabinet', mesej: '🗳️ Kerajaan negeri bertukar selepas pilihan raya: ' + t.join(', ') + '.' }); }
    } else {
      l.forEach(function (n) {
        var y = x.n[n], kn = kawan({ parti: p.parti, tg: p.tg, partiSendiri: p.partiSendiri, nlain: x }, n); if (!y.goyah || i <= y.goyah) { return; } var q = peluang(Object.assign({}, p, { nlain: x }), n, y), ok = r() * 100 < q;
        if (kn && !ok) { jatuh(n, false); ev.push({ jenis: 'kabinet', mesej: '📉 Kerajaan negeri ' + n + ' jatuh. Populariti parti −2.' }); } else if (!kn && ok) { jatuh(n, true); ev.push({ jenis: 'kabinet', mesej: '📈 Gabungan anda mengambil alih kerajaan negeri ' + n + '. Populariti parti +2.' }); } else { y.goyah = 0; y.bantu = null; y.m += 1; ev.push({ jenis: 'kabinet', mesej: 'Kerajaan negeri ' + n + ' bertahan.' }); }
      });
      if (r() < CONFIG.PRK * l.length / 4) { var a = l[Math.floor(r() * l.length)]; x.n[a].m = clamp(x.n[a].m + (r() < 0.5 ? -1 : 1), 1, 18); }
      if (!l.some(function (n) { return x.n[n].goyah; })) { var g = l.filter(function (n) { return x.n[n].m <= CONFIG.GOYAH.had; }); for (var z = 0; z < g.length; z++) { if (r() < CONFIG.GOYAH.peluang) { x.n[g[z]].goyah = i; x.n[g[z]].bantu = null; ev.push({ jenis: 'kabinet', mesej: '⚠️ Kerajaan negeri ' + g[z] + ' goyah: sebuah parti rakan mahu keluar.' }); break; } } }
    }
    var patch = { nlain: x }; if (d) { patch.popParti = popParti(p, d); } if (p.kparti && p.kparti.parti === p.parti && presiden(p)) { var k = salin(p.kparti); k.dana += bil(Object.assign({}, p, { nlain: x })) * CONFIG.DANA; patch.kparti = k; } S().applyEffects({}, { kiraTindakan: false, patch: patch }); return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!p || p.tamat) { return null; } var x = X(p), pr = presiden(p); return { presiden: pr, kawan: bil(p), jumlah: CONFIG.NEGERI.filter(function (n) { return !sama(n, p.negeri); }).length, bonus: bonusPRU(p), l: CONFIG.NEGERI.filter(function (n) { return !sama(n, p.negeri); }).map(function (n) { var y = x.n[n]; return { n: n, g: y.g, m: y.m, kawan: kawan(p, n), goyah: !!y.goyah, peluang: y.goyah ? peluang(p, n, y) : 0, buat: y.goyah && pr ? Object.keys(CONFIG.BUAT).map(function (id) { return Object.assign({}, CONFIG.BUAT[id], { id: id, rm: id === 'dana' ? kos(p) : 0, sudah: !!(y.bantu && y.bantu[id]), sebab: semak(p, n, id) }); }) : [] }; }) };
  }
  return { CONFIG: CONFIG, milik: milik, kawan: kawan, bil: bil, bonusPRU: bonusPRU, buat: buat, semak: semak, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/calon-pilihan.js */
;/* ==========================================================================
   Nusa Politik — js/calon-pilihan.js   (v17.37)
   Baris 454 (mockup v17-calon-pilihan-presiden dipersetujui): Presiden meletakkan anak atau orang kepercayaan sebagai calon DUN atau Parlimen.
     Dibuka 12 bulan sebelum PRU, paling banyak 3 kerusi. Bantahan Bahagian: jumpa, beri jawatan lain, atau teruskan (30% calon Bebas).
     Keputusan dikira sebulan selepas PRU. Pemenang masuk senarai "Orang anda": Setia susut perlahan; 60 ke atas membantu dalam usul tidak percaya; bawah 40 Perwakilan -1 setiap 3 bulan.
   State p.cpl = { l:[{ id, jenis, kerusi, kuat, o:{ nama, j, kat, anak, cekap, setia }, bantah:'buka'|'', bebas, i }], orang:[{ nama, kat, setia, jenis, kerusi, jumpa }], lapor:[…] }.
   ANDAIAN: semua watak dan angka rekaan; peratus undi ialah simulasi.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikCalonPilihan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function presiden(p) { return !!(p && !p.tamat && PR().adalahPresiden(p)); }
  var CONFIG = { BUKA: 12, MAKS: 3, AP: 1, UMUR: 18, BANTAH: { jumpa: { ikon: '🗣️', nama: 'Jumpa Ketua Bahagian', nota: 'Bantahan reda', ap: 2 }, beri: { ikon: '🎁', nama: 'Beri jawatan lain', nota: 'Perwakilan +2', rm: 50000, perwakilan: 2 }, terus: { ikon: '⚡', nama: 'Teruskan', nota: 'Risiko calon Bebas 30%' } }, BEBAS: 0.3, KELUARGA: -4, ORANG: -2, KALAH: -5, MENANG: 1, SUSUT: 0.4, JUMPA: { ap: 1, setia: 8 }, PASTI: 60, GOYAH: 40, HAD: 10 };
  function X(p) { var x = p && p.cpl && typeof p.cpl === 'object' ? salin(p.cpl) : {}; x.l = x.l || []; x.orang = x.orang || []; return x; }
  function kunci(p) { var q = PR().getPRU(p); return q.tahunPRU + '-' + q.bulanPRU; }
  function baki(p) { var q = PR().getPRU(p); return q.tahunPRU * 12 + q.bulanPRU - idx(p); }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: Object.assign({ cpl: x }, patch || {}), log: log ? { tindakan: 'calon_pilihan', nama: log, peringkat: 'pusat' } : undefined }); }
  function semak(p) { var x = X(p), b; if (!presiden(p) || p.mulaBebas) { return 'Hanya Presiden parti.'; } if (PR().getPRU(p).aktif) { return 'Pilihan raya sedang berjalan.'; } b = baki(p); return b > CONFIG.BUKA ? 'Dibuka 12 bulan sebelum PRU.' : b < 1 ? 'Terlalu dekat dengan pilihan raya.' : x.l.length >= CONFIG.MAKS ? 'Paling banyak 3 kerusi.' : apKurang(p, CONFIG.AP); }
  var NG = { '1': 'Johor', '2': 'Kedah', '3': 'Kelantan', '4': 'Melaka', '5': 'Negeri Sembilan', '6': 'Pahang', '7': 'Pulau Pinang', '8': 'Perak', '9': 'Perlis', '10': 'Selangor', '11': 'Terengganu', '12': 'Sabah', '13': 'Sarawak' };
  /** Enam kerusi di negeri pemain: 3 Parlimen, 3 DUN. */
  function kerusi(p) {
    var U = root.MyPolitikPKRData || modul('MyPolitikPKRData', 'pkr-data.js'), r = S().rngBerbenih([p.id, 'cpl', kunci(p)].join('|')), ng = Object.keys(NG).filter(function (k) { return NG[k].toLowerCase() === String(p.negeri || '').toLowerCase(); })[0], x = X(p), o = [], asas = 44 + ((Number(p.reputasi) || 50) - 50) * 0.12;
    [['MP', 'parlimen', 'Parlimen '], ['ADUN', 'dun', 'DUN ']].forEach(function (T) {
      var D = (U && U[T[1]]) || {}, l = Object.keys(D).filter(function (k) { return D[k].n !== p.bahagian && D[k].n !== p.dun && (!ng || (T[0] === 'ADUN' ? k.split('_')[0] : String(D[k].ng)) === ng); }); if (T[0] === 'ADUN' && !ng) { return; } if (!l.length) { l = Object.keys(D); }
      for (var i = 0; i < 3 && l.length; i++) { var k = l.splice(Math.floor(r() * l.length), 1)[0], kuat = Math.round(clamp(asas + [12, 3, -6][i] + (r() - 0.5) * 5, 20, 75)); o.push({ id: T[0] + k, jenis: T[0], kerusi: T[2] + D[k].n, kuat: kuat, penyandang: r() < 0.35 }); }
    }); return o.filter(function (z) { return !x.l.some(function (y) { return y.id === z.id; }); });
  }
  function calon(p) {
    var x = X(p), d = modul('MyPolitikData', 'data.js'), K = modul('MyPolitikKeluarga', 'keluarga.js'), guna = {}, o = [], r = S().rngBerbenih([p.id, 'cplO', kunci(p)].join('|')), th = parseInt(p.tahun, 10), et = ({ DAP: 'cina', MCA: 'cina', MIC: 'india', SUPP: 'cina' })[p.parti] || 'melayu'; x.l.forEach(function (y) { guna[y.o.nama] = 1; }); x.orang.forEach(function (y) { guna[y.nama] = 1; });
    ((p.keluarga && K.getK(p).anak) || []).forEach(function (a) { var u = th - a.lahir; if (!a.meninggal && u >= CONFIG.UMUR && !a.wakil && !a.lantik && !guna[a.nama]) { o.push({ id: 'k' + a.id, nama: a.nama, j: a.j === 'P' ? 'P' : 'L', kat: 'anak', anak: a.id, umur: u, cekap: Math.round(clamp(35 + (a.didik || 0) * 0.25 + (a.aras || 0) * 6 + (a.minat || 0) * 0.15, 30, 88)), setia: 95 }); } });
    [['su', 'Setiausaha politik anda', [68, 80], [76, 88]], ['pemuda', 'Ketua Pemuda negeri', [62, 76], [52, 66]], ['wanita', 'Ketua Wanita Bahagian', [60, 74], [60, 74]]].forEach(function (T) { var j = T[0] === 'wanita' ? 'P' : T[0] === 'pemuda' ? 'L' : r() < 0.6 ? 'L' : 'P', a = function (v) { return v[0] + Math.floor(r() * (v[1] - v[0] + 1)); }, n = d.janaNama(r, j, null, { etnik: et, polos: true, umur: 36 }); if (!guna[n]) { o.push({ id: T[0], nama: n, j: j, kat: T[1], cekap: a(T[2]), setia: a(T[3]) }); } else { a(T[2]); a(T[3]); } });
    return o;
  }
  function letak(kid, oid) {
    var p = S().loadPlayer(), e = semak(p); if (e) { return gagal(e); } var k = kerusi(p).filter(function (z) { return z.id === kid; })[0], c = calon(p).filter(function (z) { return z.id === oid; })[0], x = X(p); if (!k || !c) { return gagal('Pilihan tidak sah.'); } var pw = (c.anak ? CONFIG.KELUARGA : CONFIG.ORANG) - (k.penyandang ? 1 : 0);
    x.l.push({ id: k.id, jenis: k.jenis, kerusi: k.kerusi, kuat: k.kuat, o: { nama: c.nama, j: c.j, kat: c.anak ? 'Anak anda' : c.kat, anak: c.anak || null, cekap: c.cekap, setia: c.setia }, bantah: 'buka', i: idx(p) }); var r = simpan(x, { ap: -CONFIG.AP, kesetiaan: { perwakilan: pw } }, 'Calon pilihan Presiden: ' + c.nama + ', ' + k.kerusi); return r.ok ? { ok: true, mesej: 'Nama dihantar. Perwakilan ' + pw + '. Bahagian membantah.' } : gagal(r);
  }
  function semakJawab(p, kid, id) { var y = X(p).l.filter(function (z) { return z.id === kid; })[0], B = CONFIG.BANTAH[id]; return !y || !B || y.bantah !== 'buka' ? 'Pilihan tidak sah.' : B.rm && (Number(p.myr) || 0) < (S().kosSebenar ? S().kosSebenar(p, B.rm) : B.rm) ? 'Dana tidak mencukupi.' : apKurang(p, B.ap || 0); }
  function jawab(kid, id, o) { var p = S().loadPlayer(), e = semakJawab(p, kid, id); if (e) { return gagal(e); } var x = X(p), y = x.l.filter(function (z) { return z.id === kid; })[0], B = CONFIG.BANTAH[id], kes = {}; y.bantah = ''; if (B.ap) { kes.ap = -B.ap; } if (B.rm) { kes.myr = -B.rm; } if (B.perwakilan) { kes.kesetiaan = { perwakilan: B.perwakilan }; } if (id === 'terus' && ((o && o.rng) || Math.random)() < CONFIG.BEBAS) { y.bebas = true; } var r = simpan(x, kes, 'Bantahan calon: ' + B.nama); return r.ok ? { ok: true, mesej: id === 'terus' ? (y.bebas ? 'Seorang pemimpin Bahagian keluar dan bertanding sebagai calon Bebas.' : 'Bahagian menerima keputusan anda.') : 'Bantahan reda.' } : gagal(r); }
  function undi(y) { return y.kuat + (y.o.cekap - 65) * 0.15 - (y.bebas ? 7 : 0) - (y.bantah === 'buka' ? 3 : 0); }
  function peluang(y) { return Math.round(clamp(50 + (undi(y) - 47) * 7, 4, 96)); }
  function semakJumpa(p, i) { var x = X(p), y = x.orang[i]; return !y ? 'Pilihan tidak sah.' : y.jumpa === idx(p) ? 'Sudah dibuat bulan ini.' : apKurang(p, CONFIG.JUMPA.ap); }
  function jumpa(i) { var p = S().loadPlayer(), e = semakJumpa(p, i); if (e) { return gagal(e); } var x = X(p), y = x.orang[i]; y.jumpa = idx(p); y.setia = clamp(y.setia + CONFIG.JUMPA.setia, 0, 100); var r = simpan(x, { ap: -CONFIG.JUMPA.ap }, 'Berjumpa ' + y.nama); return r.ok ? { ok: true, mesej: 'Setia +' + CONFIG.JUMPA.setia + '.' } : gagal(r); }
  /** js/dewan.js: bilangan ahli Parlimen yang pasti menyokong anda. */
  function pasti(p) { return p && p.cpl ? X(p).orang.filter(function (y) { return y.jenis === 'MP' && y.setia >= CONFIG.PASTI; }).length : 0; }
  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.cpl) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S().loadPlayer(), ev = [], x, kn, r, kes = {}, patch = {}, pw = 0; if (!p || p.tamat || !p.cpl) { return { peristiwa: ev }; } x = X(p); kn = p.kerusiNasional; r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|cplB|' + idx(p));
    if (x.parti && x.parti !== p.parti) { simpan(null); return { peristiwa: ev }; } x.parti = p.parti;
    if (x.l.length && kn && !PR().getPRU(p).aktif && kn.tahun * 12 + kn.bulan > x.l[0].i) {
      x.lapor = []; x.l.forEach(function (y) {
        var n = Math.round((undi(y) + (r() - 0.5) * 7) * 10) / 10, lw = Math.round((94 - n) * (0.86 + r() * 0.1) * 10) / 10, ok = n > lw; x.lapor.push({ nama: y.o.nama, kerusi: y.kerusi, n: n, lw: lw, ok: ok }); ev.push({ jenis: 'parti', mesej: (ok ? '🎉 ' : '❌ ') + y.o.nama + (ok ? ' menang di ' : ' kalah di ') + y.kerusi + ': ' + n + '%.' }); if (!ok) { if (y.kuat >= 50) { pw += CONFIG.KALAH; } return; } pw += CONFIG.MENANG;
        x.orang.push({ nama: y.o.nama, kat: y.o.kat, setia: y.o.setia, jenis: y.jenis, kerusi: y.kerusi }); if (y.o.anak && y.jenis === 'ADUN') { var k = patch.keluarga || salin(modul('MyPolitikKeluarga', 'keluarga.js').getK(p)); k.anak.forEach(function (a) { if (a.id === y.o.anak) { a.wakil = { jenis: 'ADUN', kerusi: y.kerusi.replace(/^DUN /, ''), tahun: p.tahun }; } }); patch.keluarga = k; }
      }); x.l = []; x.orang = x.orang.slice(-CONFIG.HAD);
    }
    x.orang.forEach(function (y) { var l = y.setia; y.setia = Math.round(clamp(y.setia - (y.kat === 'Anak anda' ? CONFIG.SUSUT / 4 : CONFIG.SUSUT), 0, 100) * 10) / 10; if (l >= CONFIG.GOYAH && y.setia < CONFIG.GOYAH) { ev.push({ jenis: 'parti', mesej: '⚠️ ' + y.nama + ' mula menyokong pencabar anda.' }); } if (y.setia < CONFIG.GOYAH && idx(p) % 3 === 0) { pw--; } });
    if (pw) { kes.kesetiaan = { perwakilan: Math.max(-10, pw) }; } simpan(x, kes, null, patch); return { peristiwa: ev };
  }
  function keadaan(p) { var x = X(p); if (!presiden(p) || p.mulaBebas) { return null; } var s = semak(p), b = baki(p), buka = b <= CONFIG.BUKA && b >= 1 && !PR().getPRU(p).aktif; return { semak: s, buka: buka, kerusi: buka && x.l.length < CONFIG.MAKS ? kerusi(p) : [], calon: buka && x.l.length < CONFIG.MAKS ? calon(p) : [], l: x.l.map(function (y) { return Object.assign({ peluang: peluang(y), jawab: y.bantah === 'buka' ? Object.keys(CONFIG.BANTAH).map(function (id) { return Object.assign({ id: id, sebab: semakJawab(p, y.id, id) }, CONFIG.BANTAH[id]); }) : [] }, y); }), orang: x.orang.map(function (y, i) { return Object.assign({ i: i, sebab: semakJumpa(p, i) }, y); }), lapor: x.lapor || [], pasti: pasti(p) }; }
  return { CONFIG: CONFIG, kerusi: kerusi, calon: calon, letak: letak, jawab: jawab, jumpa: jumpa, pasti: pasti, peluang: peluang, semak: semak, prosesBulan: prosesBulan, keadaan: keadaan };
});
/* js/jentera-presiden.js */
;/* ==========================================================================
   Nusa Politik — js/jentera-presiden.js   (v17.37)
   Baris 457 (mockup v17-kuasa-presiden-pru dipersetujui): semasa kempen, Presiden menggerakkan jentera pusat ke enam kerusi sukar.
     Tiga pasukan: satu kerusi setiap satu (+2%). Ceramah Presiden 2 AP (+3%). Dana tambahan daripada Dana parti (+1%).
     Harga: setiap pasukan keluar = jentera kempen anda -6 dan sokongan pengundi anda -0.5.
     Keputusan setiap kerusi berbenih; kerusi yang diselamatkan ditambah kepada keputusan nasional (js/pru.js janaNasional).
   State p.jpr = { kunci, l:{ i:{ ketuk, ceramah, dana } }, kira:bool, lapor:[{ kerusi, n, ok }] }.
   ANDAIAN: kerusi dipilih rawak daripada data permainan; semua peratus rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikJenteraPresiden = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function presiden(p) { return !!(p && !p.tamat && PR().adalahPresiden(p)); }
  var CONFIG = { BIL: 6, PASUKAN: 3, JURANG: [-2, -3, -4, -5, -7, -9], BUAT: { ketuk: { ikon: '🏠', nama: 'Hantar pasukan ketuk pintu', undi: 2 }, ceramah: { ikon: '🎤', nama: 'Anda datang berceramah', undi: 3, ap: 2 }, dana: { ikon: '💰', nama: 'Dana tambahan untuk calon', undi: 1, rm: 100000 } }, KOS: { jentera: 6, undi: 0.5 }, PERWAKILAN: 2, MAKS_PW: 4 };
  function KP() { return modul('MyPolitikKewanganParti', 'kewangan-parti.js'); }
  function kempen(p) { var a = PR().getPRU(p).aktif; return a && a.fasa === 'kempen' && !a.bebas ? a : null; }
  function aktif(p) { return presiden(p) && !!kempen(p); }
  function kunci(p) { var q = PR().getPRU(p); return 'k' + (q.aktif && q.aktif.mulaTahun ? q.aktif.mulaTahun : p.tahun); }
  function X(p) { var x = p && p.jpr && typeof p.jpr === 'object' ? salin(p.jpr) : {}; if (kempen(p) && x.kunci !== kunci(p)) { x = { kunci: kunci(p), l: {} }; } x.l = x.l || {}; return x; }
  function kerusi(p, x) {
    var U = root.MyPolitikPKRData || modul('MyPolitikPKRData', 'pkr-data.js'), D = (U && U.parlimen) || {}, kk = (x || X(p)).kunci, r = S().rngBerbenih([p.id, 'jpr', kk].join('|')), NGp = { '12': 'Sabah', '13': 'Sarawak', '15': 'Labuan' }, l = Object.keys(D).filter(function (k) { return D[k].n !== p.bahagian && PR().bolehTanding(p.parti, NGp[D[k].ng] || 'Semenanjung'); }), o = [];
    for (var i = 0; i < CONFIG.BIL; i++) { var k = l.length ? l.splice(Math.floor(r() * l.length), 1)[0] : null; o.push({ i: i, kerusi: k ? D[k].n : 'P.' + (100 + i), jurang: Math.round((CONFIG.JURANG[i] + (r() - 0.5)) * 10) / 10 }); } return o;
  }
  function tambah(y) { return Object.keys(CONFIG.BUAT).reduce(function (a, k) { return a + (y && y[k] ? CONFIG.BUAT[k].undi : 0); }, 0); }
  function guna(x) { return Object.keys(x.l).filter(function (i) { return x.l[i].ketuk; }).length; }
  function rmDana(p) { var K = KP(), C = K.CONFIG, f = C.BESAR.indexOf(p.parti) >= 0 ? C.SKALA.besar : C.SEDERHANA.indexOf(p.parti) >= 0 ? C.SKALA.sederhana : C.SKALA.kecil; return Math.round(CONFIG.BUAT.dana.rm * f / 1000) * 1000; }
  function semak(p, i, id) { var x = X(p), B = CONFIG.BUAT[id], y = x.l[i] || {}; if (!aktif(p)) { return 'Hanya Presiden semasa kempen.'; } if (!B || !(i >= 0 && i < CONFIG.BIL)) { return 'Pilihan tidak sah.'; } if (y[id]) { return 'Sudah dibuat.'; } if (id === 'ketuk' && guna(x) >= CONFIG.PASUKAN) { return 'Semua pasukan sudah dihantar.'; } if (id === 'dana' && KP().ambil(p).dana < rmDana(p)) { return 'Dana parti tidak mencukupi.'; } return apKurang(p, B.ap || 0); }
  function buat(i, id) {
    i = Number(i); var p = S().loadPlayer(), e = semak(p, i, id); if (e) { return gagal(e); } var x = X(p), B = CONFIG.BUAT[id], patch = {}, kes = B.ap ? { ap: -B.ap } : {}, m = 'Undi dijangka +' + B.undi + '%.'; x.l[i] = x.l[i] || {}; x.l[i][id] = 1;
    if (id === 'ketuk') { var pr = salin(PR().getPRU(p)), a = pr.aktif; a.jentera = clamp((Number(a.jentera) || 0) - CONFIG.KOS.jentera, 0, 100); a.voterSupport = clamp((Number(a.voterSupport) || 0) - CONFIG.KOS.undi, 0, 100); patch.pru = pr; m += ' Jentera anda −' + CONFIG.KOS.jentera + '.'; } if (id === 'dana') { var k = KP().ambil(p), n = rmDana(p); k.dana -= n; k.belanja += n; k.bulan.program -= n; patch.kparti = k; }
    patch.jpr = x; var r = S().applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'jentera_presiden', nama: B.nama + ': ' + kerusi(p, x)[i].kerusi, peringkat: 'pusat' } }); return r.ok ? { ok: true, mesej: m } : gagal(r);
  }
  function hasil(p, x) { return kerusi(p, x).filter(function (z) { return x.l[z.i] && tambah(x.l[z.i]) > 0; }).map(function (z) { var n = Math.round((z.jurang + tambah(x.l[z.i]) + (S().rngBerbenih([p.id, 'jprH', x.kunci, z.i].join('|'))() - 0.5) * 3) * 10) / 10; return { kerusi: z.kerusi, n: n, ok: n > 0 }; }); }
  /** js/pru.js janaNasional: kerusi tambahan daripada jentera Presiden (kempen semasa sahaja). */
  function bonus(p) { var x = p && p.jpr ? X(p) : null; return x && !x.siap && Object.keys(x.l).length ? hasil(p, x).filter(function (z) { return z.ok; }).length : 0; }
  function prosesBulan() { var p = S().loadPlayer(), ev = [], x = p && p.jpr; if (!p || p.tamat || !x || x.siap || PR().getPRU(p).aktif) { return { peristiwa: ev }; } x = salin(x); var h = hasil(p, x), n = h.filter(function (z) { return z.ok; }).length; x.siap = 1; x.lapor = h; S().applyEffects(n ? { kesetiaan: { perwakilan: Math.min(CONFIG.MAKS_PW, n * CONFIG.PERWAKILAN) } } : {}, { kiraTindakan: false, patch: { jpr: x } }); if (h.length) { ev.push({ jenis: 'parti', mesej: '🚐 Jentera anda menyelamatkan ' + n + ' daripada ' + h.length + ' kerusi sukar.' }); } return { peristiwa: ev }; }
  function keadaan(p) { if (!aktif(p)) { return null; } var x = X(p); return { baki: CONFIG.PASUKAN - guna(x), l: kerusi(p, x).map(function (z) { var y = x.l[z.i] || {}; return Object.assign({ tambah: tambah(y), kini: Math.round((z.jurang + tambah(y)) * 10) / 10, buat: Object.keys(CONFIG.BUAT).map(function (id) { return Object.assign({}, CONFIG.BUAT[id], { id: id, rm: id === 'dana' ? rmDana(p) : 0, sudah: !!y[id], sebab: semak(p, z.i, id) }); }) }, z); }) }; }
  function laporan(p) { var x = p && p.jpr; return presiden(p) && x && x.siap && x.lapor && x.lapor.length ? x.lapor : []; }
  return { CONFIG: CONFIG, aktif: aktif, kerusi: kerusi, semak: semak, buat: buat, bonus: bonus, prosesBulan: prosesBulan, keadaan: keadaan, laporan: laporan };
});
/* js/persefahaman.js */
;/* ==========================================================================
   Nusa Politik — js/persefahaman.js   (v17.32, baris 442, mockup v17-persefahaman-parti dipersetujui)
   Persefahaman antara dua parti besar (UMNO, PAS, PKR, DAP) yang berada dalam gabungan berlainan. Hanya Presiden.
     1. Pilih parti rakan dan isi piagam (1 hingga 3 perkara). 3 AP; terangkan kepada gabungan sendiri +2 AP, atau berunding secara senyap (30% bocor sebulan).
     2. Jawapan selepas 2 bulan.
     3. Aktif: Kepercayaan bergerak setiap bulan. PRU: kerusi parti anda bertambah (js/pru.js janaNasional); rundingan kerajaan dengan gabungan rakan +25 (js/rundingan.js); kerajaan negeri +8%.
     4. Selepas 24 bulan dan Kepercayaan 70: permohonan menyertai gabungan rakan +25% (js/tukar-gabungan.js; dua undian parti kekal).
   State p.psf = { parti, fasa:'runding'|'aktif', rakan, gab, isi:[], cara:'terang'|'senyap', bocor, mula, percaya, temu: idx, tunggu: idx }.
   ANDAIAN: hubungan, peluang dan undi ialah angka permainan, bukan penilaian parti sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPersefahaman = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function TG() { return modul('MyPolitikTukarGabungan', 'tukar-gabungan.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  var CONFIG = {
    PARTI: ['UMNO', 'PAS', 'PKR', 'DAP'], ASAL: { UMNO: 'BN', PAS: 'PN', PKR: 'PH', DAP: 'PH' }, HUB: { 'PAS|UMNO': 54, 'PKR|UMNO': 46, 'DAP|UMNO': 30, 'PAS|PKR': 27, 'DAP|PAS': 9 },
    MULA: { ap: 3, perwakilan: 55, kekuatan: 50 }, TERANG: { ap: 2, hub: -6 }, SENYAP: { hub: -9, bocorHub: -12, bocor: 0.3 }, RUNDING: 2, TUTUP: 6, TUNGGU: 12, TAMBAH: -8, POP: -2,
    ISI: { panas: { ikon: '🗳️', nama: 'Tidak bertembung di kerusi panas', nota: 'Kerusi PRU bertambah, Akar Umbi −3', akar: -3 }, negeri: { ikon: '🏢', nama: 'Kerajaan negeri bersama', nota: 'Peluang kerajaan negeri +8%' }, program: { ikon: '📣', nama: 'Program rakyat bersama', nota: 'Akar Umbi +4', akar: 4 }, pm: { ikon: '👑', nama: 'Calon PM bersama', nota: 'Rundingan kerajaan +10 lagi, peluang −20%', peluang: -20 } },
    AWAL: 55, SUSUT: 0.6, TEMU: { ap: 1, naik: 4 }, PUTUS: 20, TAMAT: { reputasi: -3 }, RASMI: { bulan: 24, percaya: 70, mohon: 25 }, KERUSI: { asas: 3, bahagi: 14 }, RAKAN: 25, PM: 10, NEGERI: 0.08
  };
  function presiden(p) { var P = PR(); return !!(P && P.adalahPresiden && P.adalahPresiden(p)); }
  function gab(p) { var T = TG(); return T ? T.semasa(p) : CONFIG.ASAL[p.parti]; }
  function berkenaan(p) { return !!(p && !p.tamat && CONFIG.PARTI.indexOf(p.parti) >= 0); }
  function getX(p) { var x = p && p.psf; return x && x.parti === p.parti ? salin(x) : {}; }
  function aktif(p) { var x = p && p.psf; return x && x.parti === p.parti && x.fasa === 'aktif' ? x : null; }
  function kunci(a, b) { return [a, b].sort().join('|'); }
  function rakan(p) { if (!berkenaan(p)) { return []; } var g = gab(p); return CONFIG.PARTI.filter(function (z) { return z !== p.parti && CONFIG.ASAL[z] !== g && CONFIG.HUB[kunci(p.parti, z)]; }).map(function (z) { return { kod: z, gab: CONFIG.ASAL[z], hub: CONFIG.HUB[kunci(p.parti, z)] }; }); }
  function peluang(p, kod, isi) {
    var h = CONFIG.HUB[kunci(p.parti, kod)]; if (!h) { return 0; } isi = isi || []; var n = h + 6 + ((Number(p.reputasi) || 50) - 50) / 4 + Math.max(0, isi.length - 1) * CONFIG.TAMBAH + isi.reduce(function (a, k) { return a + ((CONFIG.ISI[k] || {}).peluang || 0); }, 0);
    return Math.round(clamp(n, 3, 88));
  }
  function kekuatan(p) { var K = modul('MyPolitikKewanganParti', 'kewangan-parti.js'), k = K ? K.keadaan(p) : null; return k ? k.kekuatan : 50; }
  function bakiPRU(p) { var r = PR().getPRU(p); return r.aktif ? 0 : r.tahunPRU * 12 + r.bulanPRU - idx(p); }
  function semakMula(p, cara) {
    var x = getX(p), C = CONFIG; if (!berkenaan(p)) { return 'Tidak berkenaan.'; } if (!presiden(p)) { return 'Hanya Presiden parti.'; } if (x.fasa) { return 'Sudah ada persefahaman.'; } if (x.tunggu > idx(p)) { return 'Boleh dicuba semula dalam ' + (x.tunggu - idx(p)) + ' bulan.'; }
    if (bakiPRU(p) < C.TUTUP) { return 'Ditutup 6 bulan sebelum PRU.'; } if (kekuatan(p) < C.MULA.kekuatan) { return 'Perlu Kekuatan parti ' + C.MULA.kekuatan + '.'; } if ((Number(p.kesetiaan && p.kesetiaan.perwakilan) || 0) < C.MULA.perwakilan) { return 'Perlu Perwakilan ' + C.MULA.perwakilan + '.'; }
    return (Number(p.ap) || 0) < C.MULA.ap + (cara === 'terang' ? C.TERANG.ap : 0) ? 'AP tidak mencukupi.' : '';
  }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: Object.assign({ psf: x }, patch || {}), log: log ? { tindakan: 'persefahaman', nama: log, peringkat: 'pusat' } : undefined }); }
  function hub(p, n) { var pr = salin(PR().getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + n, 0, 100); return pr; }
  function mula(kod, isi, cara) {
    var p = S().loadPlayer(), e = semakMula(p, cara), C = CONFIG; if (e) { return gagal(e); } isi = (isi || []).filter(function (k, i, a) { return C.ISI[k] && a.indexOf(k) === i; }); var z = rakan(p).filter(function (y) { return y.kod === kod; })[0];
    if (!z) { return gagal('Pilih satu parti dahulu.'); } if (!isi.length || isi.length > 3) { return gagal('Pilih satu hingga tiga perkara.'); } if (cara !== 'terang' && cara !== 'senyap') { return gagal('Pilihan tidak sah.'); }
    var x = { parti: p.parti, fasa: 'runding', rakan: kod, gab: z.gab, isi: isi, cara: cara, bocor: false, mula: idx(p) }, r = simpan(x, { ap: -(C.MULA.ap + (cara === 'terang' ? C.TERANG.ap : 0)) }, 'Rundingan persefahaman dengan ' + kod, cara === 'terang' ? { pru: hub(p, C.TERANG.hub) } : {});
    return r.ok ? { ok: true, mesej: 'Rundingan dengan ' + kod + ' bermula. Jawapan dalam ' + C.RUNDING + ' bulan.' } : gagal(r);
  }
  function semakTemu(p) { var x = aktif(p); return !x ? 'Tiada persefahaman.' : !presiden(p) ? 'Hanya Presiden parti.' : x.temu === idx(p) ? 'Sudah dibuat bulan ini.' : (Number(p.ap) || 0) < CONFIG.TEMU.ap ? 'AP tidak mencukupi.' : ''; }
  function temu() { var p = S().loadPlayer(), e = semakTemu(p); if (e) { return gagal(e); } var x = getX(p); x.temu = idx(p); x.percaya = clamp(x.percaya + CONFIG.TEMU.naik, 0, 100); var r = simpan(x, { ap: -CONFIG.TEMU.ap }, 'Program bersama ' + x.rakan); return r.ok ? { ok: true, mesej: 'Kepercayaan +' + CONFIG.TEMU.naik + '.' } : gagal(r); }
  function tamatkan() {
    var p = S().loadPlayer(), x = getX(p); if (!x.fasa) { return gagal('Tiada persefahaman.'); } if (!presiden(p)) { return gagal('Hanya Presiden parti.'); } var a = x.fasa === 'aktif', r = simpan({ parti: p.parti, tunggu: idx(p) + CONFIG.TUNGGU }, a ? { reputasi: CONFIG.TAMAT.reputasi } : {}, 'Menamatkan persefahaman dengan ' + x.rakan);
    return r.ok ? { ok: true, mesej: a ? 'Persefahaman ditamatkan. Reputasi ' + CONFIG.TAMAT.reputasi + '.' : 'Rundingan dihentikan.' } : gagal(r);
  }
  function ada(p, k) { var x = aktif(p); return !!x && x.isi.indexOf(k) >= 0; }
  /** PRU: kerusi tambahan parti pemain. */
  function kerusi(p) { return ada(p, 'panas') ? Math.round(CONFIG.KERUSI.asas + aktif(p).percaya / CONFIG.KERUSI.bahagi) : 0; }
  /** Rundingan kerajaan: kesediaan gabungan rakan. */
  function hubLawan(p, kod) { var x = aktif(p); return x && x.gab === kod ? CONFIG.RAKAN + (ada(p, 'pm') ? CONFIG.PM : 0) : 0; }
  function bonusNegeri(p) { return ada(p, 'negeri') ? CONFIG.NEGERI : 0; }
  function rasmi(p) { var x = aktif(p); return !!x && idx(p) - x.sah >= CONFIG.RASMI.bulan && x.percaya >= CONFIG.RASMI.percaya; }
  function bonusMohon(p, g) { return rasmi(p) && aktif(p).gab === g ? CONFIG.RASMI.mohon : 0; }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], C = CONFIG; if (!p || p.tamat || !p.psf || !p.psf.fasa) { return { peristiwa: ev }; } var x = getX(p), i = idx(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|psf|' + i), kes = {}, patch = {};
    function habis(m) { simpan({ parti: p.parti, tunggu: i + C.TUNGGU }, kes, null, patch); ev.push({ jenis: 'gabungan', mesej: m }); return { peristiwa: ev }; }
    if (!x.fasa || !presiden(p) || rakan(p).every(function (z) { return z.kod !== x.rakan; })) { return habis('Persefahaman dengan ' + p.psf.rakan + ' berakhir kerana kedudukan parti sudah berubah.'); }
    if (x.fasa === 'runding') {
      if (x.cara === 'senyap' && !x.bocor && r() < C.SENYAP.bocor) { x.bocor = true; patch.pru = hub(p, C.SENYAP.bocorHub); ev.push({ jenis: 'gabungan', mesej: '📰 Rundingan dengan ' + x.rakan + ' bocor. Hubungan gabungan ' + C.SENYAP.bocorHub + '.' }); }
      if (i - x.mula >= C.RUNDING) {
        if (r() * 100 >= peluang(p, x.rakan, x.isi)) { return habis(x.rakan + ' menolak persefahaman. Boleh dicuba semula dalam ' + C.TUNGGU + ' bulan.'); }
        x.fasa = 'aktif'; x.sah = i; x.percaya = C.AWAL; var ak = x.isi.reduce(function (a, k) { return a + (C.ISI[k].akar || 0); }, 0); if (ak) { kes.kesetiaan = { akarUmbi: ak }; }
        if (x.cara === 'senyap' && !x.bocor) { patch.pru = hub(p, C.SENYAP.hub); } var PP = modul('MyPolitikPopulariti', 'populariti.js'), y = PP.getPP(p); y.nilai = clamp(Math.round((y.nilai + C.POP) * 10) / 10, PP.CONFIG.MIN, PP.CONFIG.MAKS); patch.popParti = y;
        ev.push({ jenis: 'gabungan', mesej: '🤝 ' + x.rakan + ' menerima persefahaman dengan parti anda. Populariti ' + C.POP + ' kerana pengundi atas pagar ragu.' });
      }
    } else {
      x.percaya = Math.round(clamp(x.percaya - C.SUSUT, 0, 100) * 10) / 10; if (x.percaya < C.PUTUS) { return habis('💔 ' + x.rakan + ' menamatkan persefahaman kerana hilang kepercayaan.'); }
      if (rasmi(p) && !x.beritahu) { x.beritahu = true; ev.push({ jenis: 'gabungan', mesej: '🏛️ ' + x.rakan + ' bersedia membawa parti anda ke dalam ' + x.gab + '. Buka kad haluan parti di Tindakan › Parti.' }); }
    }
    simpan(x, kes, null, patch); return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!berkenaan(p) || !presiden(p) || !rakan(p).length) { return null; } var x = getX(p);
    return { fasa: x.fasa || '', x: x, rakan: rakan(p), isi: CONFIG.ISI, semakTerang: semakMula(p, 'terang'), semakSenyap: semakMula(p, 'senyap'), semakTemu: semakTemu(p), baki: x.fasa === 'runding' ? Math.max(1, CONFIG.RUNDING - idx(p) + x.mula) : 0, bulan: x.sah ? idx(p) - x.sah : 0, kerusi: kerusi(p), rasmi: rasmi(p), hubLawan: x.gab ? hubLawan(p, x.gab) : 0 };
  }
  return { CONFIG: CONFIG, rakan: rakan, peluang: peluang, semakMula: semakMula, mula: mula, temu: temu, tamatkan: tamatkan, aktif: aktif, kerusi: kerusi, hubLawan: hubLawan, bonusNegeri: bonusNegeri, bonusMohon: bonusMohon, prosesBulan: prosesBulan, keadaan: keadaan };
});
