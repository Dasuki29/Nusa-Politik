/* ==========================================================================
   Nusa Politik — js/parti-tamat.js   (v16.81, baris 278 dan 297, mockup v16-parti-sendiri-2 dipersetujui)
   Parti sendiri (js/parti-sendiri.js): tukar logo, serah kepada Timbalan dan keluar, atau bubarkan.
     - Logo: 2 AP, RM 20,000, sekali setiap 24 bulan; Kekuatan −2 jika PRU kurang 12 bulan lagi.
     - Bubar: 4 AP, undian mesyuarat khas (dua pertiga). Kerusi kekal sebagai Bebas (Perkara 49A tidak terpakai apabila parti dibubarkan).
     - Serah: 3 AP. Kerusi dikosongkan (Perkara 49A) dan PRK diadakan; parti lama terus bertanding.
     - Selepas itu: Ahli Politik Bebas (p.mulaBebas); sertai parti lain dalam 12 bulan selepas bubar: IP penuh +40; parti baharu selepas 24 bulan.
   Keadaan: p.partiSendiri.status = 'bekas', .tamat = { i, cara:'bubar'|'serah', waris, setia, kekuatan }.
   ANDAIAN: semua angka ialah angka permainan. Timbalan ialah watak rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  root.MyPolitikPartiTamat = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function M() { return modul('MyPolitikPartiSendiri', 'parti-sendiri.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    LOGO: { ap: 2, myr: 20000, jeda: 24, dekat: 12, kekuatan: -2 },
    BUBAR: { ap: 4, asas: 62, perlu: 67, rawak: 6, jeda: 12, gagal: -4, reputasi: -6, akar: -10, tinggal: 4 / 7 },
    SERAH: { ap: 3, akar: -10, setia: 60 }, SERTAI: { bulan: 12, ip: 40, akar: 10 }, BAHARU: 24, WARIS: { mesra: 2, lawan: -3 },
    ALASAN: { gabung: { ikon: '🤝', nama: 'Bersatu dengan parti lain', ket: 'Sokongan +8', sokong: 8, rep: 0 }, selesai: { ikon: '🕊️', nama: 'Tugas parti sudah selesai', ket: 'Reputasi +2', sokong: 0, rep: 2 }, dana: { ikon: '💸', nama: 'Dana tidak mencukupi', ket: 'Sokongan +4, Reputasi −2', sokong: 4, rep: -2 } }
  };
  function X(p) { return (p && p.partiSendiri) || {}; }
  function presiden(p) { return !!(p && M().adalah(p) && PR().adalahPresiden(p)); }
  function kab(p) { var K = modul('MyPolitikKabinet', 'kabinet.js'); return K ? K.getKabinet(p) : {}; }
  function sekat(p) {
    if (!p || p.tamat) { return 'Tiada profil aktif.'; } if (!presiden(p)) { return 'Hanya Presiden parti boleh buat ini.'; } var pr = PR().getPRU(p), K = modul('MyPolitikPRK', 'prk.js'), pk = K && K.getPRK ? K.getPRK(p) : null;
    if (pr.aktif || (pk && pk.aktif)) { return 'Tunggu pilihan raya selesai dahulu.'; } return pr.nasional && !pr.nasional.selesai ? 'Selesaikan rundingan kerajaan dahulu.' : '';
  }
  function kurangAP(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }

  /* ---------- logo ---------- */
  function bakiPRU(p) { var pr = PR().getPRU(p); return pr.tahunPRU ? (Number(pr.tahunPRU) || 0) * 12 + (Number(pr.bulanPRU) || 1) - idx(p) : 99; }
  function semakLogo(p) {
    var e = sekat(p), x = X(p), C = CONFIG.LOGO; if (e) { return e; } if (x.logoI && idx(p) - x.logoI < C.jeda) { return 'Boleh ditukar dalam ' + (C.jeda - idx(p) + x.logoI) + ' bulan.'; }
    return kurangAP(p, C.ap) || ((Number(p.myr) || 0) < C.myr ? 'Dana tidak mencukupi.' : '');
  }
  function bersih(x, d) { var B = M(); function j(v, n, l) { v = parseInt(v, 10); return v >= 0 && v < n ? v : l; } var o = { b: j(d.b, B.BENTUK.length, x.b || 0), i: j(d.i, B.SIMBOL.length, x.i || 0), w1: j(d.w1, B.WARNA.length, x.w1 || 0), w2: j(d.w2, B.WARNA_S.length, x.w2 || 0) }; if (B.sahGambar(d.g)) { o.g = d.g; } return o; }
  function gambarLogo(x, d) { var o = bersih(x, d); return o.g || M().logoURI(o); }
  function tukarLogo(d) {
    var p = S().loadPlayer(), e = semakLogo(p), C = CONFIG.LOGO; if (e) { return { ok: false, ralat: e }; } var x = salin(X(p)), o = bersih(x, d || {}), dekat = bakiPRU(p) < C.dekat; if (gambarLogo(x, o) === x.logo) { return { ok: false, ralat: 'Logo ini sama dengan logo sekarang.' }; }
    x.b = o.b; x.i = o.i; x.w1 = o.w1; x.w2 = o.w2; x.logo = gambarLogo(x, o); x.warna = M().WARNA[x.w1][0]; x.logoI = idx(p); if (dekat) { x.kekuatan = clamp((Number(x.kekuatan) || 0) + C.kekuatan, 0, 100); M().catatKuat(x, 'Logo baharu sebelum PRU'); }
    var h = S().applyEffects({ ap: -C.ap, myr: -C.myr }, { kiraTindakan: true, patch: { partiSendiri: x }, log: { tindakan: 'ps_logo', nama: 'Logo parti ditukar', peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Logo parti ditukar.' + (dekat ? ' Kekuatan ' + C.kekuatan + ' kerana PRU sudah dekat.' : '') } : { ok: false, ralat: h.ralat };
  }

  /* ---------- kesan dan undian ---------- */
  function timbalan(p) { var x = X(p), z = (x.pj || [])[0], n = p.npc && p.npc.nama && p.npc.nama['pusat|induk|naib'], r = S().rngBerbenih(String(p.id) + '|timbalanPS|' + (n || (z && z.nama) || '')); return { nama: n || (z && z.nama) || 'Timbalan Presiden', setia: clamp(Math.round(42 + r() * 28 + (((p.kesetiaan && Number(p.kesetiaan.perwakilan)) || 50) - 50) * 0.3), 20, 95) }; }
  function wakil(p) { var k = p.kerusiNasional; return k && typeof k.parti === 'number' ? k.parti : 0; }
  function kesan(p) { var n = wakil(p), st = PR().semuaStatus(p).filter(function (s) { return s.jenis === 'MP' || s.jenis === 'ADUN'; }), k = kab(p), sendiri = st.some(function (s) { return s.jenis === 'MP'; }) ? 1 : 0, lain = Math.max(0, n - sendiri), b = Math.round(lain * CONFIG.BUBAR.tinggal); return { kerusi: st.map(function (s) { return s.kerusi || ''; }), wakil: lain, bebas: b, pindah: lain - b, kerajaan: k.hasGovernmentRole ? (k.portfolioName || 'Kerajaan') : '' }; }
  function sokongan(p, id) { var B = CONFIG.BUBAR, A = CONFIG.ALASAN[id] || { sokong: 0 }; return Math.round(clamp(B.asas + A.sokong + (50 - M().kekuatan(p)) * 0.2 + ((Number(p.reputasi) || 50) - 50) / 5 + (((p.kesetiaan && Number(p.kesetiaan.perwakilan)) || 50) - 50) / 5, 20, 95)); }
  function semakPM(p) { return kab(p).roleLevel === 'PERDANA_MENTERI' ? 'Letak jawatan Perdana Menteri dahulu.' : ''; }
  function semakBubar(p) { var e = sekat(p) || semakPM(p), x = X(p), B = CONFIG.BUBAR; if (e) { return e; } if (x.bubarI && idx(p) - x.bubarI < B.jeda) { return 'Boleh dicuba semula dalam ' + (B.jeda - idx(p) + x.bubarI) + ' bulan.'; } return kurangAP(p, B.ap); }
  function semakSerah(p) { return sekat(p) || semakPM(p) || kurangAP(p, CONFIG.SERAH.ap); }

  /** Bina semula profil sebagai Ahli Politik Bebas. o = { cara, ap, reputasi, akar, log, serah } */
  function jadiBebas(p, o) {
    var Sv = S(), x = salin(X(p)), ci = p.cawanganInfo || {}, cw = Object.assign({}, ci, { idSheet: p.id, id: p.id, negeri: p.negeri, bahagianNama: p.bahagian, dunNama: p.dun, nama: p.cawangan }), dm = p.demografik || {}, se = p.settings || {}, tb = timbalan(p);
    var asal = x.dari && x.dari !== M().KOD ? x.dari : 'UMNO', LP = modul('MyPolitikLompat', 'lompat.js'); if (!LP.aktifDi(asal, p.negeri)) { asal = /sarawak/i.test(p.negeri) ? 'PBB' : 'UMNO'; }
    var baru = Sv.buildPlayerProfile({ nama: p.nama, demografik: { jantina: dm.jantina, umur: dm.umur, label: dm.kategori, kod: dm.kategoriKod }, cawangan: cw, parti: asal, sayap: 'utama', avatar: p.avatar, currentLang: se.currentLang, difficultyLevel: se.difficultyLevel, careerBackground: p.careerBackground, tahunAhli: 0 });
    var lama = salin(p), l0 = LP.getL(p); lama.etika = Object.assign({}, lama.etika, { status: 'dipecat' }); var n = LP.gabung(lama, baru);
    n.lompat = l0; delete n.lompatKerusi; delete n.kerusiNasional; n.kod = p.kod || n.kod; n.ip = Number(p.ip) || 0; n.ap = Math.max(0, (Number(p.ap) || 0) - o.ap); n.reputasi = clamp((Number(p.reputasi) || 50) + o.reputasi, 0, 100);
    n.kesetiaan = Object.assign({}, n.kesetiaan, { akarUmbi: clamp((Number(p.kesetiaan && p.kesetiaan.akarUmbi) || 50) + o.akar, 0, 100) });
    modul('MyPolitikKhidmat', 'pejabat-khidmat.js').mulakan(n); n.khidmat.kenal = clamp(Math.round(n.kesetiaan.akarUmbi * 0.5), 10, 50); n.khidmat.percaya = clamp(Math.round(n.reputasi * 0.5), 10, 50);
    if (n.pru) {
      ['status', 'statusKedua'].forEach(function (k) {
        var s = n.pru[k]; if (!s || (s.jenis !== 'MP' && s.jenis !== 'ADUN')) { return; }
        if (o.serah) { n.lompat.prk.push({ jenis: s.jenis === 'ADUN' ? 'DUN' : 'PARLIMEN', nama: s.kerusi || '', i: idx(p) + 1, terhenti: true }); n.pru[k] = null; } else { s.bebas = true; s.bubar = true; s.kerajaan = false; }
      });
      if (!n.pru.status && n.pru.statusKedua) { n.pru.status = n.pru.statusKedua; n.pru.statusKedua = null; } n.pru.nasional = null;
    }
    x.status = 'bekas'; x.tamat = { i: idx(p), tahun: p.tahun, cara: o.serah ? 'serah' : 'bubar', waris: o.serah ? tb.nama : '', setia: o.serah ? tb.setia : 0, kekuatan: Math.round(Number(x.kekuatan) || 0), wakil: wakil(p) }; n.partiSendiri = x;
    n.log = [{ masa: new Date().toISOString(), tahun: p.tahun, bulan: p.bulan, tindakan: 'ps_tamat', nama: o.log, peringkat: 'ahli' }].concat((p.log || []).slice(0, 49));
    var r = Sv.savePlayer(n); return r && r.ok !== false ? { ok: true } : { ok: false, ralat: (r && r.ralat) || 'Gagal menyimpan.' };
  }
  function bubar(alasan, o) {
    var p = S().loadPlayer(), e = semakBubar(p), A = CONFIG.ALASAN[alasan], B = CONFIG.BUBAR; if (e) { return { ok: false, ralat: e }; } if (!A) { return { ok: false, ralat: 'Pilih satu alasan.' }; }
    var r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|bubarPS|' + idx(p)), n = Math.round(clamp(sokongan(p, alasan) + (r() * 2 - 1) * B.rawak, 5, 98)), x = salin(X(p)), h;
    if (n < B.perlu) {
      x.bubarI = idx(p); x.kekuatan = clamp((Number(x.kekuatan) || 0) + B.gagal, 0, 100); M().catatKuat(x, 'Usul pembubaran ditolak'); h = S().applyEffects({ ap: -B.ap }, { kiraTindakan: true, patch: { partiSendiri: x }, log: { tindakan: 'ps_bubar_gagal', nama: 'Usul membubarkan parti ditolak', peringkat: 'ahli' } });
      return h.ok ? { ok: true, lulus: false, undi: n, mesej: 'Perwakilan menolak pembubaran: ' + n + '% menyokong, perlu ' + B.perlu + '%. Kekuatan ' + B.gagal + '.' } : { ok: false, ralat: h.ralat };
    }
    h = jadiBebas(p, { ap: B.ap, reputasi: B.reputasi + A.rep, akar: B.akar, log: 'Membubarkan ' + x.nm + ' (' + x.sk + ')' }); return h.ok ? { ok: true, lulus: true, undi: n, mesej: x.nm + ' dibubarkan dengan ' + n + '% undi. Anda kini Ahli Politik Bebas.' } : h;
  }
  function serah() {
    var p = S().loadPlayer(), e = semakSerah(p); if (e) { return { ok: false, ralat: e }; } var x = X(p), t = timbalan(p), h = jadiBebas(p, { serah: true, ap: CONFIG.SERAH.ap, reputasi: 0, akar: CONFIG.SERAH.akar, log: 'Menyerahkan ' + x.nm + ' (' + x.sk + ') kepada ' + t.nama });
    return h.ok ? { ok: true, mesej: t.nama + ' kini Presiden ' + x.nm + '. Anda Ahli Politik Bebas.' } : h;
  }

  /* ---------- selepas tamat ---------- */
  function tamat(p) { var x = X(p); return x.status === 'bekas' && x.tamat ? x.tamat : null; }
  /** Bulan sebelum boleh menubuhkan parti baharu (0 = boleh). */
  function bakiBaharu(p) { var t = tamat(p); return t ? Math.max(0, t.i + CONFIG.BAHARU - idx(p)) : 0; }
  /** Bonus apabila menyertai parti lain dalam 12 bulan selepas parti dibubarkan (js/lompat.js gabung). */
  function bekal(p) { var t = tamat(p); return t && t.cara === 'bubar' && p.mulaBebas && idx(p) - t.i <= CONFIG.SERTAI.bulan ? CONFIG.SERTAI : null; }
  /** Undi kempen Bebas: parti lama yang diserah masih mesra atau menjadi lawan. */
  function undiWaris(p) { var t = tamat(p); return t && t.cara === 'serah' && p.mulaBebas ? (t.setia >= CONFIG.SERAH.setia ? CONFIG.WARIS.mesra : CONFIG.WARIS.lawan) : 0; }
  return { CONFIG: CONFIG, presiden: presiden, semakLogo: semakLogo, bakiPRU: bakiPRU, bersih: bersih, gambarLogo: gambarLogo, tukarLogo: tukarLogo, timbalan: timbalan, kesan: kesan, sokongan: sokongan, semakBubar: semakBubar, semakSerah: semakSerah, bubar: bubar, serah: serah, tamat: tamat, bakiBaharu: bakiBaharu, bekal: bekal, undiWaris: undiWaris };
});
