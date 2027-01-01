/* ==========================================================================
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
