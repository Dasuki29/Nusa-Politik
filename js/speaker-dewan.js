/* ==========================================================================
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
