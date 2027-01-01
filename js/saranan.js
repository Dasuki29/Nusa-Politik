/* ==========================================================================
   Nusa Politik — js/saranan.js   (v17.57)
   Baris 474 (mockup v18-saranan-glc dipersetujui).
     A. Saranan Presiden: dalam tahun pemilihan, sebelum pengundian Pusat, Presiden menyokong paling banyak tiga nama (anak atau orang kepercayaan, js/calon-pilihan.js) untuk jawatan Pusat.
        Undi calon +6%. Orang kepercayaan: Perwakilan −1; ahli keluarga: −4. Keputusan sebulan selepas pengundian. Menang: nama masuk Struktur (p.npc.nama), Sokongan AJK +3. Kalah: Perwakilan −3.
     B. Lantikan GLC: Menteri melantik ahli lembaga tiga syarikat rekaan di bawah kementeriannya. Laporan setiap 6 bulan.
   State p.srn = { kunci, buka, l:[{ nama, j, anak, cekap, kod, jaw }], lapor:[{ nama, jaw, ok, n }] }, p.lgl = { port, s:{ id:{ n:[kat|null x3], pres } }, mula, akhir, sprm }.
   ANDAIAN: semua nama syarikat, undi dan kesan ialah rekaan permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSaranan = api;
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
  function E() { return modul('MyPolitikElection', 'election.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function CP() { return modul('MyPolitikCalonPilihan', 'calon-pilihan.js'); }
  function KG() { return modul('MyPolitikKeluarga', 'keluarga.js'); }
  var CONFIG = { MAKS: 3, UNDI: 6, AP: 1, PW: { orang: -1, anak: -4 }, MENANG: 3, KALAH: -3, RAWAK: 14, TANPA: /^(BERSAMA|PSENDIRI|DAP|AMANAH|MUDA|PBB)$/, KOD: { naib_presiden: { asas: 40 }, ahli_mkt: { asas: 52 }, sayap_pusat_pemuda: { asas: 42, j: 'L', umur: 40 }, sayap_pusat_puteri: { asas: 44, j: 'P', umur: 35 }, sayap_pusat_wanita: { asas: 42, j: 'P' } },
    KAT: { pro: { ikon: '🎓', nama: 'Profesional', pres: 6 }, parti: { ikon: '🟢', nama: 'Ahli parti', pres: 0, akar: 3, sprm: 3 }, rakan: { ikon: '🤝', nama: 'Ahli parti rakan', pres: 1, hub: 4, sprm: 2 }, keluarga: { ikon: '👪', nama: 'Ahli keluarga', pres: -6, harmoni: 5, sprm: 12 } }, LAPOR: 6, BAIK: 60, LEMAH: 45, GANTI: 1 };
  var SYARIKAT = [[/pengangkutan/i, ['✈️', 'Penerbangan Nusa'], ['🚆', 'Rel Nusa'], ['⚓', 'Pelabuhan Nusa']], [/kewangan|ekonomi/i, ['🏦', 'Bank Nusa Raya'], ['💹', 'Dana Simpanan Nusa'], ['🏢', 'Hartanah Nusa']], [/kerja raya|infrastruktur/i, ['🛣️', 'Lebuhraya Nusa'], ['🏗️', 'Binaan Nusa'], ['🌉', 'Jambatan Nusa']], [/kesihatan/i, ['🏥', 'Hospital Nusa'], ['💊', 'Farmasi Nusa'], ['❤️', 'Pusat Jantung Nusa']], [/digital|komunikasi/i, ['📡', 'Telekom Nusa'], ['📮', 'Pos Nusa'], ['💾', 'Rangkaian Nusa']], [/pertahanan/i, ['🚢', 'Limbungan Nusa'], ['🛩️', 'Aero Nusa'], ['📦', 'Logistik Nusa']], [/pertanian|makanan|komoditi|luar bandar/i, ['🍚', 'Beras Nusa'], ['🌾', 'Bank Tani Nusa'], ['🌴', 'Ladang Nusa']], [/tenaga|air|sumber/i, ['⚡', 'Elektrik Nusa'], ['💧', 'Air Nusa'], ['🔥', 'Gas Nusa']], [/./, ['🏢', 'Perbadanan Nusa'], ['🏨', 'Hotel Nusa'], ['🛒', 'Niaga Nusa']]];
  function simpan(patch, kes, log) { return S().applyEffects(kes || {}, { kiraTindakan: !!(kes && kes.ap), patch: patch, log: log ? { tindakan: 'saranan', nama: log, peringkat: 'pusat' } : undefined }); }
  /* ---------- A. Saranan Presiden ---------- */
  function X(p) { var x = p && p.srn && typeof p.srn === 'object' ? salin(p.srn) : {}; x.l = x.l || []; return x; }
  function presiden(p) { return !!(p && !p.tamat && !p.mulaBebas && !CONFIG.TANPA.test(p.parti) && J().pegang(p, 'presiden')); }
  function kunci(p) { return p.parti + '-' + p.tahun; }
  /** Jawatan Pusat yang boleh disaran tahun ini: [{ kod, jawatan, mula }]. */
  function jawatan(p) { if (!E().adalahTahunPemilihan(p.tahun)) { return []; } return E().senaraiPertandingan(p).filter(function (e) { return CONFIG.KOD[e.kod] && e.tetingkap && e.tetingkap.mula > 1; }).map(function (e) { return { kod: e.kod, jawatan: e.jawatan, mula: e.tetingkap.mula }; }); }
  function buka(p) { if (!presiden(p)) { return null; } var l = jawatan(p).filter(function (z) { return parseInt(p.bulan, 10) < z.mula; }); return l.length ? l : null; }
  function calon(p) { var x = X(p), g = x.kunci === kunci(p) ? x.l : []; return CP().calon(p).filter(function (c) { return !g.some(function (y) { return y.nama === c.nama; }); }); }
  function padan(c, kod) { var K = CONFIG.KOD[kod]; return !!K && (!K.j || K.j === c.j) && (!K.umur || !c.umur || c.umur <= K.umur); }
  function undi(c, kod) { return Math.round(clamp(CONFIG.KOD[kod].asas + (c.cekap - 65) * 0.35 + CONFIG.UNDI, 10, 80)); }
  function semak(p, id, kod) { var b = buka(p), x = X(p), g = x.kunci === kunci(p) ? x.l : [], c; if (!b) { return 'Dibuka sebelum pengundian Pusat dalam tahun pemilihan.'; } if (g.length >= CONFIG.MAKS) { return 'Paling banyak tiga nama.'; } c = calon(p).filter(function (z) { return z.id === id; })[0]; if (!c || !b.some(function (z) { return z.kod === kod; }) || !padan(c, kod)) { return 'Pilihan tidak sah.'; } return g.some(function (y) { return y.kod === kod; }) ? 'Satu nama bagi setiap jawatan.' : apKurang(p, CONFIG.AP); }
  function saran(id, kod) {
    var p = S().loadPlayer(), e = semak(p, id, kod), x, c, z, pw, r; if (e) { return gagal(e); } c = calon(p).filter(function (y) { return y.id === id; })[0]; z = jawatan(p).filter(function (y) { return y.kod === kod; })[0]; x = X(p); if (x.kunci !== kunci(p)) { x = { kunci: kunci(p), l: [] }; }
    x.buka = z.mula; x.l.push({ nama: c.nama, j: c.j, anak: c.anak || null, cekap: c.cekap, kod: kod, jaw: z.jawatan }); pw = c.anak ? CONFIG.PW.anak : CONFIG.PW.orang; r = simpan({ srn: x }, { ap: -CONFIG.AP, kesetiaan: { perwakilan: pw } }, 'Presiden menyokong ' + c.nama); return r.ok ? { ok: true, mesej: 'Saranan diumumkan. Undi +' + CONFIG.UNDI + '%, Perwakilan −' + Math.abs(pw) + '.' } : gagal(r);
  }
  function masukStruktur(p, npc, y) { var O = modul('MyPolitikOrganisasi', 'organisasi.js'), s = O.slotDariKod(y.kod), b, k = ''; if (!s) { return; } b = O.blok(Object.assign({}, p, { npc: npc }), s.peringkat, s.sayap); if (s.slot === 'naibpresiden') { var l = b.tambahan.filter(function (z) { return /naibpresiden/.test(z.kunci || '') && !z.pemain; }); k = l.length ? l[l.length - 1].kunci : ''; } else if (s.slot === 'ajk') { var a = b.ajk.filter(function (z) { return !z.pemain && !z.hub; }); k = a.length ? a[a.length - 1].kunci : ''; } else if (b[s.slot] && !b[s.slot].pemain) { k = b[s.slot].kunci; } if (k) { npc.nama[k] = y.nama; } }
  /* ---------- B. Lantikan GLC ---------- */
  function menteri(p) { return !!p && !p.tamat && aras(p) === 'MENTERI_PENUH'; }
  function port(p) { return String(KB().getKabinet(p).portfolioName || '-'); }
  function daftar(p) { var q = port(p), t = SYARIKAT.filter(function (z) { return z[0].test(q); })[0]; return t.slice(1).map(function (z, i) { return { id: 's' + i, ikon: z[0], nama: z[1] }; }); }
  function G(p) { var x = p && p.lgl && typeof p.lgl === 'object' ? salin(p.lgl) : null, r; if (x && x.port === port(p)) { return x; } r = S().rngBerbenih([p.id, 'lgl', port(p), p.tahun].join('|')); x = { port: port(p), s: {}, mula: idx(p), akhir: idx(p) }; daftar(p).forEach(function (z) { x.s[z.id] = { pres: Math.round(48 + r() * 14), n: [0, 1, 2].map(function () { return r() < 0.5 ? null : r() < 0.5 ? 'pro' : 'parti'; }) }; }); return x; }
  function adaKeluarga(p) { return ((p.keluarga && KG().getK(p).anak) || []).some(function (a) { return !a.meninggal && parseInt(p.tahun, 10) - a.lahir >= 21; }); }
  function semakLantik(p, id, kat) { if (!menteri(p)) { return 'Hanya Menteri.'; } var s = G(p).s[id]; if (!s || !CONFIG.KAT[kat]) { return 'Pilihan tidak sah.'; } if (kat === 'keluarga' && !adaKeluarga(p)) { return 'Perlu anak berumur 21 tahun ke atas.'; } return s.n.indexOf(null) < 0 ? 'Tiada kerusi kosong.' : apKurang(p, CONFIG.AP); }
  function lantik(id, kat) {
    var p = S().loadPlayer(), e = semakLantik(p, id, kat), x, s, K = CONFIG.KAT[kat], kes = { ap: -CONFIG.AP }, patch = {}, r, pr, t = []; if (e) { return gagal(e); } x = G(p); s = x.s[id]; s.n[s.n.indexOf(null)] = kat; s.pres = clamp(s.pres + K.pres, 0, 100); patch.lgl = x;
    if (K.akar) { kes.kesetiaan = { akarUmbi: K.akar }; t.push('Akar Umbi +' + K.akar); } if (K.hub) { pr = salin(modul('MyPolitikPRU', 'pru.js').getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + K.hub, 0, 100); patch.pru = pr; t.push('Hubungan +' + K.hub); } if (kat === 'pro') { t.push('Prestasi +' + K.pres); } if (K.harmoni) { t.push('Keharmonian +' + K.harmoni); } if (K.sprm) { t.push('Risiko SPRM +' + K.sprm); }
    r = simpan(patch, kes, 'Melantik ahli lembaga: ' + daftar(p).filter(function (z) { return z.id === id; })[0].nama); if (!r.ok) { return gagal(r); } if (K.harmoni && KG().tambahHarmoni) { KG().tambahHarmoni(K.harmoni); } if (K.sprm) { modul('MyPolitikSPRM', 'sprm.js').tambah(K.sprm, 'konflik', 'Lantikan ahli lembaga GLC'); } return { ok: true, mesej: 'Ahli lembaga dilantik. ' + t.join(', ') + '.' };
  }
  function semakGanti(p, id) { if (!menteri(p)) { return 'Hanya Menteri.'; } var s = G(p).s[id]; return !s ? 'Pilihan tidak sah.' : s.pres >= CONFIG.LEMAH ? 'Prestasi masih baik.' : !s.n.some(function (k) { return k && k !== 'pro'; }) ? 'Tiada yang perlu diganti.' : apKurang(p, CONFIG.GANTI); }
  function ganti(id) { var p = S().loadPlayer(), e = semakGanti(p, id), x, s, i, r; if (e) { return gagal(e); } x = G(p); s = x.s[id]; i = s.n.map(function (k) { return !!k && k !== 'pro'; }).lastIndexOf(true); s.n[i] = null; s.pres = clamp(s.pres + 5, 0, 100); r = simpan({ lgl: x }, { ap: -CONFIG.GANTI }, 'Mengganti ahli lembaga GLC'); return r.ok ? { ok: true, mesej: 'Satu kerusi dikosongkan. Prestasi +5.' } : gagal(r); }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], x, r, kes = { kesetiaan: {} }, patch = {}, npc, g, pu; if (!p || p.tamat) { return { peristiwa: ev }; } r = (o && o.rng) || S().rngBerbenih([p.id, 'srn', idx(p)].join('|'));
    if (p.srn) { x = X(p); if (x.l.length && (parseInt(p.tahun, 10) > parseInt(String(x.kunci).split('-').pop(), 10) || parseInt(p.bulan, 10) > x.buka)) {
      npc = salin(p.npc || {}); npc.nama = npc.nama || {}; x.lapor = x.l.map(function (y) { var n = Math.round(clamp(undi(y, y.kod) + (r() * 2 - 1) * CONFIG.RAWAK, 3, 92)), ok = n > 50 && presiden(p) && x.kunci.split('-')[0] === p.parti; if (ok) { masukStruktur(p, npc, y); } kes.kesetiaan[ok ? 'ajk' : 'perwakilan'] = (kes.kesetiaan[ok ? 'ajk' : 'perwakilan'] || 0) + (ok ? CONFIG.MENANG : CONFIG.KALAH); ev.push({ jenis: 'parti', mesej: (ok ? '🎉 ' : '❌ ') + y.nama + (ok ? ' menang jawatan ' : ' kalah bagi jawatan ') + y.jaw + ' (' + n + '%). ' + (ok ? 'Sokongan AJK +3.' : 'Perwakilan −3.') }); return { nama: y.nama, jaw: y.jaw, ok: ok, n: n }; }); x.l = []; patch.srn = x; patch.npc = npc; } }
    if (p.lgl) { if (!menteri(p)) { patch.lgl = null; } else { g = G(p); if (g.akhir !== idx(p)) { g.akhir = idx(p); Object.keys(g.s).forEach(function (k) { var s = g.s[k], t = s.n.reduce(function (a, z) { return a + (z === 'pro' ? 2 : z === 'keluarga' ? -2 : z ? -0.3 : -0.5); }, 0) * 0.5; s.pres = Math.round(clamp(s.pres + t + (r() * 2 - 1) * 2, 5, 98)); });
      if (idx(p) - g.mula > 0 && (idx(p) - g.mula) % CONFIG.LAPOR === 0) { pu = Math.round(Object.keys(g.s).reduce(function (a, k) { return a + g.s[k].pres; }, 0) / 3); if (pu >= CONFIG.BAIK) { ev.push({ jenis: 'kabinet', mesej: '📊 Syarikat di bawah kementerian anda berprestasi baik (' + pu + '). KPI +2.' }); } else if (pu < CONFIG.LEMAH) { ev.push({ jenis: 'kabinet', mesej: '📊 Syarikat di bawah kementerian anda lemah (' + pu + '). KPI −2.' }); } else { pu = 0; } } patch.lgl = g; } } }
    if (Object.keys(patch).length) { simpan(patch, kes); } if (pu) { KB().laras({ rating: pu >= CONFIG.BAIK ? 2 : -2 }); } return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!p || p.tamat) { return null; } var x = X(p), b = buka(p), o = {}, g; if (presiden(p) && (b || x.l.length || x.lapor)) { o.saran = { buka: !!b, jawatan: b || [], l: x.l, lapor: x.lapor || [], calon: b && x.l.length < CONFIG.MAKS ? calon(p) : [] }; }
    if (menteri(p)) { g = G(p); o.glc = daftar(p).map(function (z) { return Object.assign(z, g.s[z.id], { kosong: g.s[z.id].n.filter(function (k) { return !k; }).length }); }); } return o.saran || o.glc ? o : null;
  }
  return { CONFIG: CONFIG, SYARIKAT: SYARIKAT, buka: buka, calon: calon, padan: padan, undi: undi, semak: semak, saran: saran, semakLantik: semakLantik, lantik: lantik, semakGanti: semakGanti, ganti: ganti, prosesBulan: prosesBulan, keadaan: keadaan };
});
