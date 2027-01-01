/* ==========================================================================
   Nusa Politik — js/disiplin-ahli.js   (v16.95, komen Threads, mockup v16-pecat-ahli dipersetujui dengan pindaan)
   ⚖️ Presiden membawa ahli kepada badan disiplin parti. Yang memutuskan ialah badan itu, bukan Presiden atau Majlis Tertinggi.
     - Sasaran: pencabar (js/rival.js), MP ingkar (js/mp-goyah.js) dan dua pemimpin pusat rekaan.
     - 📩 surat tunjuk sebab (1 AP, kuasa pencabar −8) · ⏸️ gantung (3 AP, perlu 50%) · 🚪 pecat (4 AP, perlu 60%).
     - Pujuk ahli badan: +6 setiap kali (1 AP, maks 3). Keputusan pada bulan berikutnya.
     - Had: satu kes setiap 6 bulan, ditutup dalam musim pemilihan parti; kes ketiga dalam 36 bulan = Sokongan Perwakilan −10.
   Nama badan mengikut parti: js/parti.js (UMNO, PKR, BERSATU: Lembaga Disiplin; PAS, DAP: Jawatankuasa Tatatertib; AMANAH: Lembaga Tatatertib;
     MCA: Jawatankuasa Disiplin Pusat; MIC, SUPP dan parti Sabah / Sarawak: Jawatankuasa Disiplin). Parti kecil: istilah umum.
   State p.disiplinAhli = { kes:{ jenis, s, nama, id, lv, pujuk, i, rekod }|null, akhir, log:[idx], surat:idx, siap:[nama], balas:{ i, nama, lv }|null }
   ANDAIAN: peratus, had dan kesan ialah penyeimbang simulasi. Semua nama rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikDisiplinAhli = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function MG() { return modul('MyPolitikMPGoyah', 'mp-goyah.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  /* Nama badan ditulis "Lembaga Disiplin"; js/parti.js menukarnya kepada istilah setiap parti semasa dipaparkan. */
  var NAMA = 'Lembaga Disiplin';
  var BADAN = {
    UMNO: { nota: 'Pemecatan disahkan oleh Majlis Kerja Tertinggi (Fasal 20.10).' },
    MCA: { nota: 'Syor hukuman dibawa kepada Majlis Presiden (Perkara 123).' },
    MIC: { nota: 'Presiden boleh menggantung ahli sehingga 12 bulan tanpa undian (Perkara 61).', terus: true },
    PAS: { nota: 'Rayuan dibuat kepada Majlis Syura Ulamak (Fasal 77).' },
    PKR: { nota: 'Syor hukuman dibawa kepada Majlis Pimpinan Pusat.' },
    BERSATU: { nota: 'Rayuan dibuat kepada Lembaga Rayuan dalam 14 hari.' },
    SUPP: { nota: 'Syor hukuman dibawa kepada Jawatankuasa Kerja Pusat.' }, PDP: { nota: 'Syor hukuman dibawa kepada Majlis Tertinggi.' }, PHRS: { nota: 'Syor hukuman dibawa kepada Majlis Tertinggi.' }
  };
  var JENIS = { surat: { ikon: '📩', nama: 'Surat tunjuk sebab', ap: 1, kuasa: -8 }, gantung: { ikon: '⏸️', nama: 'Gantung keahlian', ap: 3, perlu: 50, bulan: 36 }, pecat: { ikon: '🚪', nama: 'Pecat daripada parti', ap: 4, perlu: 60 } };
  var CONFIG = { ASAS: 50, REKOD: 8, TANPA: -15, SETIA: 10, BEBAS: -5, PUJUK: 6, PUJUK_MAKS: 3, HINGAR: 8, JEDA: 6, PENGGAL: 36, KUKU: -10, KALAH: { perwakilan: -8, kuasa: 12 }, MENANG: { ajk: -4, akarUmbi: -3, reputasi: -2 }, REHAT: [6, 12], RAYU: 0.4, MUSIM: 7 };
  function badan(p) { var b = BADAN[p && p.parti] || {}; return { nama: NAMA, nota: b.nota || '', terus: !!b.terus }; }
  function presiden(p) { var P = modul('MyPolitikPRU', 'pru.js'); return !!(p && p.parti && P && P.adalahPresiden && P.adalahPresiden(p)); }
  function get(p) { var x = p && p.disiplinAhli && typeof p.disiplinAhli === 'object' ? salin(p.disiplinAhli) : {}; x.kes = x.kes || null; x.log = Array.isArray(x.log) ? x.log : []; x.siap = Array.isArray(x.siap) ? x.siap : []; x.balas = x.balas || null; return x; }
  function musim(p) { var E = modul('MyPolitikElection', 'election.js'); try { return !!(E && E.adalahTahunPemilihan(p.tahun) && (parseInt(p.bulan, 10) || 1) >= CONFIG.MUSIM); } catch (e) { return false; } }
  /** Dua pemimpin pusat rekaan setiap tahun (deterministik). */
  function pemimpin(p) {
    var D = modul('MyPolitikData', 'data.js'), o = []; for (var i = 0; i < 2; i++) { var r = S().rngBerbenih(p.id + '|disiplin|' + p.parti + '|' + p.tahun + '|' + i), n = D.janaNama(r, r() < 0.75 ? 'L' : 'P', i ? 'bahagian' : 'dato', {}); o.push({ s: 'pemimpin', id: 'l' + i, nama: n, ket: i ? 'Pemimpin kawasan' : 'Pemimpin pusat', setia: Math.round((i ? 35 : 12) + r() * 45) }); } return o;
  }
  function sasaran(p) {
    var x = get(p), o = [], r = p.rival && p.rival.senaraiPencabar || {}, M = MG(), P = modul('MyPolitikPM', 'pm.js');
    Object.keys(r).forEach(function (lv) { var z = r[lv]; if (z) { o.push({ s: 'pencabar', id: lv, nama: z.nama, ket: 'Pencabar anda', kuasa: Math.round(z.kuasa), rekod: !!z.serang || z.gaya === 'pemfitnah' || z.kuasa >= 55 }); } });
    if (M && P && P.isPrimeMinister(p)) { M.get(p).l.forEach(function (z) { if (z.ingkar) { o.push({ s: 'mp', id: z.id, nama: z.nama, ket: 'MP yang menarik sokongan', kw: z.kw, rekod: true }); } }); }
    pemimpin(p).forEach(function (z) { z.rekod = z.setia < 40; o.push(z); }); return o.filter(function (z) { return x.siap.indexOf(z.nama) < 0; });
  }
  function cari(p, s, id) { return sasaran(p).filter(function (z) { return z.s === s && z.id === id; })[0] || null; }
  /** Sokongan dijangka dalam badan disiplin (%). */
  function sokongan(p, z, pujuk) {
    var k = p.kesetiaan || {}, b = p.badan && p.badan.presiden && p.badan.presiden.disiplin, C = CONFIG;
    return Math.round(clamp(C.ASAS + ((Number(k.perwakilan) || 0) - 50) * 0.2 + ((Number(k.ajk) || 0) - 50) * 0.2 + (z.rekod ? C.REKOD : C.TANPA) + (b === 'setia' ? C.SETIA : b === 'cekap' ? C.BEBAS : 0) - (z.kuasa ? Math.max(0, z.kuasa - 40) * 0.15 : 0) + (pujuk || 0) * C.PUJUK, 5, 95));
  }
  function semak(p, jenis, s, id) {
    var x = get(p), J = JENIS[jenis], E = modul('MyPolitikEtika', 'etika.js'); if (!presiden(p)) { return 'Hanya Presiden parti.'; } if (!J || !cari(p, s, id)) { return 'Pilihan tidak sah.'; }
    try { if (E && E.getEtika(p).status !== 'baik') { return 'Keahlian anda sendiri sedang digantung.'; } } catch (e) { /* abai */ }
    if (musim(p)) { return 'Ditutup dalam musim pemilihan parti.'; } if ((Number(p.ap) || 0) < J.ap) { return 'AP tidak mencukupi.'; }
    if (jenis === 'surat') { return x.surat === idx(p) ? 'Satu surat sebulan.' : ''; } if (x.kes) { return 'Satu kes sedang berjalan.'; } return x.akhir && idx(p) - x.akhir < CONFIG.JEDA ? 'Kes seterusnya dalam ' + (CONFIG.JEDA - (idx(p) - x.akhir)) + ' bulan.' : '';
  }
  function simpan(x, kes, log, patch, tanpa) { var r = S().applyEffects(kes || {}, { kiraTindakan: false, tanpaKesukaran: true, patch: Object.assign({ disiplinAhli: x }, patch || {}), log: log && !tanpa ? { tindakan: 'disiplin_ahli', nama: log, peringkat: 'pusat' } : undefined }); return r && r.ok ? { ok: true } : { ok: false, ralat: r && r.ralat || 'Gagal.' }; }
  function ubahKuasa(p, lv, n) { var r = salin(p.rival); if (r.senaraiPencabar && r.senaraiPencabar[lv]) { r.senaraiPencabar[lv].kuasa = clamp(Math.round((r.senaraiPencabar[lv].kuasa + n) * 10) / 10, 10, 95); } return r; }
  function mula(jenis, s, id) {
    var p = S().loadPlayer(), e = semak(p, jenis, s, id); if (e) { return { ok: false, ralat: e }; } var x = get(p), z = cari(p, s, id), J = JENIS[jenis], b = badan(p), patch = {}, h;
    if (jenis === 'surat') { x.surat = idx(p); if (s === 'pencabar') { patch.rival = ubahKuasa(p, id, J.kuasa); } h = simpan(x, { ap: -J.ap, kesetiaan: s === 'pencabar' ? {} : { ajk: z.rekod ? 1 : -2 } }, 'Surat tunjuk sebab: ' + z.nama, patch); return h.ok ? { ok: true, mesej: 'Surat tunjuk sebab dihantar kepada ' + z.nama + '.' + (s === 'pencabar' ? ' Kuasa pencabar −8.' : z.rekod ? ' Sokongan AJK +1.' : ' Dia tidak bersalah: Sokongan AJK −2.') } : h; }
    x.kes = { jenis: jenis, s: s, id: id, nama: z.nama, pujuk: 0, i: idx(p), rekod: !!z.rekod, kuasa: z.kuasa || 0, setia: z.setia === undefined ? null : z.setia }; h = simpan(x, { ap: -J.ap }, J.nama + ': ' + z.nama); if (!h.ok) { return h; }
    if (b.terus && jenis === 'gantung') { var q = selesai(true, null); return { ok: true, mesej: q.mesej }; }
    return { ok: true, mesej: 'Kes ' + z.nama + ' dibawa kepada ' + b.nama + '. Keputusan bulan depan.' };
  }
  function semakPujuk(p) { var x = get(p); return !x.kes ? 'Tiada kes.' : x.kes.pujuk >= CONFIG.PUJUK_MAKS ? 'Had pujukan dicapai.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
  function pujuk() { var p = S().loadPlayer(), e = semakPujuk(p); if (e) { return { ok: false, ralat: e }; } var x = get(p); x.kes.pujuk += 1; var h = simpan(x, { ap: -1 }, 'Memujuk ahli badan disiplin'); return h.ok ? { ok: true, mesej: 'Sokongan dijangka +' + CONFIG.PUJUK + '%.' } : h; }
  function selesai(lulus, undi, rr) {
    var p = S().loadPlayer(), x = get(p), k = x.kes, b = badan(p), i = idx(p), C = CONFIG, kes = { kesetiaan: {} }, patch = {}, t = '', r = rr || S().rngBerbenih(p.id + '|' + i + '|disiplinAhli'), pecat = k.jenis === 'pecat'; x.kes = null; x.akhir = k.i;
    if (!lulus) { kes.kesetiaan.perwakilan = C.KALAH.perwakilan; if (k.s === 'pencabar') { patch.rival = ubahKuasa(p, k.id, C.KALAH.kuasa); } simpan(x, kes, 'Kes disiplin gagal: ' + k.nama, patch); return { ok: true, mesej: '❌ ' + b.nama + ' menolak kes ' + k.nama + ' (' + undi + '% menyokong). Sokongan Perwakilan −8' + (k.s === 'pencabar' ? ', kuasa pencabar +12' : '') + '.' }; }
    kes.kesetiaan = { ajk: C.MENANG.ajk, akarUmbi: C.MENANG.akarUmbi, perwakilan: 0 }; kes.reputasi = C.MENANG.reputasi; x.siap = x.siap.concat([k.nama]).slice(-30); x.log = x.log.filter(function (n) { return i - n < C.PENGGAL; }).concat([i]);
    t = '✅ ' + (k.nama + (pecat ? ' dipecat daripada parti' : b.terus ? ' digantung 12 bulan' : ' digantung tiga tahun')) + (undi === null ? ' atas kuasa Presiden' : ' oleh ' + b.nama + ' (' + undi + '% menyokong)') + '. Sokongan AJK −4, Akar Umbi −3, Reputasi −2.';
    if (k.s === 'pencabar') { var rv = salin(p.rival); delete rv.senaraiPencabar[k.id]; rv.siri = (Number(rv.siri) || 1) + 1; rv.rehat = rv.rehat || {}; rv.rehat[k.id] = i + C.REHAT[0] + Math.floor(r() * (C.REHAT[1] - C.REHAT[0] + 1)); patch.rival = rv; t += ' Tiada pencabar buat sementara.'; }
    if (k.s === 'pemimpin') { kes.kesetiaan.perwakilan = k.rekod ? 2 : -4; t += k.rekod ? ' Perwakilan melihat anda tegas: +2.' : ' Dia masih setia. Sokongan Perwakilan −4.'; }
    if (x.log.length >= 3) { kes.kesetiaan.perwakilan += C.KUKU; t += ' Kes ketiga dalam satu penggal: ahli menggelar anda "Presiden kuku besi". Sokongan Perwakilan −10.'; }
    if (pecat && k.s !== 'mp') { x.balas = { i: i + 1, nama: k.nama, s: k.s, id: k.id }; }
    simpan(x, kes, JENIS[k.jenis].nama + ' diluluskan: ' + k.nama, patch);
    if (k.s === 'mp') { MG().buang(k.id); if (pecat) { var K = modul('MyPolitikKerusiSemasa', 'kerusi-semasa.js'); try { K.geser({ dun: false, dari: 'PARTI', ke: 'LAIN', sebab: 'pecat' }); } catch (e) { /* abai */ } t += ' Kerusinya kekal sebagai Bebas (Perkara 49A).'; } else { t += ' Dia kini diam dan tidak lagi mengundi menentang anda.'; } }
    return { ok: true, mesej: t };
  }
  /** 🔥 Tindak balas orang yang dipecat. */
  function balasan(x, r) {
    var p = S().loadPlayer(), b = x.balas, n = r(), kes = {}, patch = {}, t; x.balas = null;
    if (n < 0.3) { var P = modul('MyPolitikPopulariti', 'populariti.js'); if (P && P.getPP) { var q = P.getPP(p); q.nilai = Math.round(clamp(q.nilai - 5, P.CONFIG.MIN || 5, 95)); patch.popParti = q; } t = '🏴 ' + b.nama + ' menubuhkan parti serpihan. Populariti Parti −5.'; }
    else if (n < 0.7) { kes.kesetiaan = { akarUmbi: -4 }; t = '🔀 ' + b.nama + ' menyertai parti lawan dan bergerak di kawasan anda. Sokongan Akar Umbi −4.'; }
    else if (r() < CONFIG.RAYU) { kes.kesetiaan = { ajk: 2 }; x.siap = x.siap.filter(function (z) { return z !== b.nama; }); if (b.s === 'pencabar' && p.rival && p.rival.rehat) { var rv = salin(p.rival); delete rv.rehat[b.id]; rv.senaraiPencabar[b.id] = { nama: b.nama, kuasa: 45, tren: 0, serang: null, gaya: 'populis' }; patch.rival = rv; } t = '📤 Rayuan ' + b.nama + ' diterima. Dia kembali ke dalam parti. Sokongan AJK +2.'; }
    else { t = '📤 Rayuan ' + b.nama + ' ditolak. Pemecatannya kekal.'; }
    simpan(x, kes, 'Tindak balas pemecatan', patch); return t;
  }
  function prosesBulan(o) { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.disiplinAhli) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat || !p.disiplinAhli) { return { peristiwa: ev }; } var x = get(p), i = idx(p), r = (o && o.rng) || S().rngBerbenih(p.id + '|' + i + '|badanDisiplin');
    if (!presiden(p)) { if (x.kes || x.balas) { x.kes = null; x.balas = null; simpan(x, {}); } return { peristiwa: ev }; }
    if (x.balas && i >= x.balas.i) { ev.push({ jenis: 'disiplin_ahli', mesej: balasan(x, r) }); p = S().loadPlayer(); x = get(p); }
    if (x.kes && i > x.kes.i) { var k = x.kes, u = Math.round(clamp(sokongan(p, k, k.pujuk) + (r() * 2 - 1) * CONFIG.HINGAR, 0, 100)); ev.push({ jenis: 'disiplin_ahli', mesej: selesai(u >= JENIS[k.jenis].perlu, u, r).mesej }); }
    return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!presiden(p)) { return null; } var x = get(p), b = badan(p);
    return { badan: b.nama, nota: b.nota, terus: !!b.terus, kes: x.kes ? Object.assign({}, x.kes, { sokong: sokongan(p, x.kes, x.kes.pujuk), perlu: JENIS[x.kes.jenis].perlu, semakPujuk: semakPujuk(p) }) : null, musim: musim(p), bil: x.log.filter(function (n) { return idx(p) - n < CONFIG.PENGGAL; }).length,
      sasaran: sasaran(p).map(function (z) { return Object.assign({}, z, { sokong: sokongan(p, z, 0), pilihan: Object.keys(JENIS).map(function (j) { return { id: j, ikon: JENIS[j].ikon, nama: JENIS[j].nama, ap: JENIS[j].ap, perlu: JENIS[j].perlu || 0, sebab: semak(p, j, z.s, z.id) }; }) }); }) };
  }
  return { CONFIG: CONFIG, BADAN: BADAN, JENIS: JENIS, badan: badan, get: get, sasaran: sasaran, sokongan: sokongan, semak: semak, mula: mula, semakPujuk: semakPujuk, pujuk: pujuk, prosesBulan: prosesBulan, keadaan: keadaan };
});
