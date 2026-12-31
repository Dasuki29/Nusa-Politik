/* ==========================================================================
   Nusa Politik — js/resolusi-pbb.js   (v17.30, maklum balas baris 229, mockup v17-resolusi-pbb dipersetujui)
   🌐 Malaysia di PBB, untuk Perdana Menteri dan Menteri Luar Negeri.
     1. Resolusi sendiri: sekali setahun (3 AP), 3 bulan mencari penaja, kemudian undian 193 negara (perlu dua kali ganda undi bantah).
     2. Kerusi tidak tetap Majlis Keselamatan: kedudukan diplomatik 60 ke atas, kempen 12 bulan, perlu 129 undi, 2 tahun.
     3. Sebagai anggota: usul Majlis (15 undi, perlu 9, lima kuasa besar rekaan boleh veto) dan hutang undi.
     4. Krisis dengan negara rekaan: nota bantahan, sekatan dagangan, putus hubungan atau pasukan pengaman. Tiada isytihar perang.
   State p.pbb = { tahun, res, kerusi, usul, krisis, hutang, jeda, hasil, rekod:[], idx }
   ANDAIAN: semua negara lain, angka undi dan kesan ialah rekaan permainan. Kos RM juta daripada dana Wisma Putra (p.kln.dana).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikResolusiPBB = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KL() { return modul('MyPolitikKLN', 'kln.js'); }
  function PD() { return modul('MyPolitikPentasDunia', 'pentas-dunia.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function lpop(n) { var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.laras && n) { K.laras({ pop: n }); } }
  var CONFIG = {
    RES: { ap: 3, bulan: 3, hingar: 6, lulus: { kedudukan: 8, ip: 25 }, gagal: { kedudukan: -3 }, BUAT: { asean: { ikon: '📞', nama: 'Hubungi blok ASEAN', ap: 1, naik: 6 }, lawat: { ikon: '🛫', nama: 'Lawatan rasmi mencari penaja', ap: 2, dana: 40, naik: 9 }, lembut: { ikon: '✂️', nama: 'Lembutkan ayat usul', ap: 1, naik: 8, sekali: true } } },
    KERUSI: { ap: 3, syarat: 60, bulan: 12, perlu: 129, penggal: 24, jeda: 24, hingar: 6, menang: { kedudukan: 6, ip: 40 }, kalah: { kedudukan: -2 }, BUAT: { lobi: { ikon: '☎️', nama: 'Lobi wakil tetap', ap: 1, naik: 2 }, tukar: { ikon: '🤝', nama: 'Tukar undi dengan negara lain', ap: 1, naik: 4, hutang: 1 }, bantu: { ikon: '📦', nama: 'Tawar bantuan pembangunan', dana: 60, naik: 6 } } },
    USUL: { peluang: 0.35, tempoh: 2, veto: 0.35, perlu: 9, abai: { kedudukan: -2 }, hutang: { kedudukan: -4 } },
    KRISIS: { peluang: 0.03, tempoh: 3, jeda: 18, abai: { pop: -3, kedudukan: -1 } }
  };
  var RESOLUSI = [
    { id: 'damai', ikon: '🕊️', nama: 'Gencatan senjata dan bantuan makanan', kesan: { oic: 5, timur: -4 } }, { id: 'iklim', ikon: '🌿', nama: 'Dana iklim negara membangun', kesan: { asean: 4, barat: -2 } },
    { id: 'makanan', ikon: '🍚', nama: 'Rizab makanan dunia', kesan: { asean: 3, oic: 2 } }, { id: 'laut', ikon: '🌊', nama: 'Hak nelayan di laut lepas', kesan: { asean: 2, timur: -3 } }
  ];
  var MAJLIS = [
    { id: 'sekat', ikon: '🚫', nama: 'Sekatan terhadap {n}', sokong: { barat: 5, timur: -5 }, bantah: { timur: 4, barat: -5 } }, { id: 'pengaman', ikon: '🪖', nama: 'Hantar pasukan pengaman ke {n}', sokong: { oic: 4, timur: -2 }, bantah: { timur: 3, oic: -5 } },
    { id: 'bantuan', ikon: '📦', nama: 'Laluan bantuan makanan ke {n}', sokong: { oic: 4, asean: 2 }, bantah: { oic: -6, pop: -2 } }, { id: 'siasat', ikon: '🔎', nama: 'Siasatan bebas di {n}', sokong: { barat: 4, asean: -2 }, bantah: { asean: 2, barat: -4 } }
  ];
  var KRISIS = [{ id: 'laut', ikon: '🌊', nama: 'Kapal {n} memasuki perairan Malaysia' }, { id: 'nelayan', ikon: '🎣', nama: 'Nelayan Malaysia ditahan oleh {n}' }, { id: 'duta', ikon: '🏢', nama: 'Kedutaan Malaysia di {n} diceroboh' }];
  var JAWAB = { nota: { ikon: '📜', nama: 'Hantar nota bantahan', ap: 1, kesan: { kedudukan: 1 } }, sekatan: { ikon: '🚫', nama: 'Sekatan dagangan', kesan: { pop: 3, dagang: -4 } }, putus: { ikon: '🔌', nama: 'Putus hubungan diplomatik', kesan: { pop: 4, kedudukan: -5 } }, pengaman: { ikon: '🪖', nama: 'Minta pasukan pengaman PBB', dana: 80, kesan: { kedudukan: 4 } } };
  var NEGARA = ['Velmora', 'Astovia', 'Karsenia', 'Tirvana', 'Oskaria', 'Lumeros', 'Belmarta', 'Zentara'], KUASA = ['Nordia', 'Halvania', 'Cordelis', 'Ostermark', 'Valdris'], PESAING = ['Lumeros', 'Oskaria', 'Belmarta'];
  function get(p) { var x = p && p.pbb && typeof p.pbb === 'object' ? salin(p.pbb) : {}; x.rekod = Array.isArray(x.rekod) ? x.rekod : []; x.hutang = Number(x.hutang) || 0; return x; }
  function peranan(p) { var D = PD(); return D ? D.peranan(p) : ''; }
  function kln(p) { return salin(KL().getKLN(p)); }
  function taraf(p) { return Number(KL().getKLN(p).diplomaticStanding) || 0; }
  function rng(o, p, g) { return (o && o.rng) || S().rngBerbenih(String(p.id) + '|pbbres|' + idx(p) + '|' + g); }
  function kosB(B) { return { ap: B.ap || 0, dana: B.dana || 0 }; }
  function cukup(p, B) { return (Number(p.ap) || 0) < (B.ap || 0) ? 'AP tidak mencukupi.' : B.dana && (Number(KL().getKLN(p).dana) || 0) < B.dana ? 'Dana Wisma Putra tidak mencukupi.' : ''; }
  function simpan(p, x, kes, o) {
    o = o || {}; var m = null, patch = { pbb: x }, kesan = o.kesan || {}; if (o.dana || o.kesan) { m = kln(p); if (o.dana) { m.dana = Math.max(0, (Number(m.dana) || 0) - o.dana); } PD().laras(m, kesan); patch.kln = m; }
    var h = S().applyEffects(kes || {}, { kiraTindakan: !!o.main, patch: patch, log: o.log ? { tindakan: 'pbb_resolusi', nama: o.log, peringkat: 'ahli' } : undefined }); if (h.ok && kesan.pop) { lpop(kesan.pop); } return h;
  }
  function jawab(h, m) { return h.ok ? { ok: true, mesej: m } : { ok: false, ralat: h.ralat }; }
  var BUKAN = 'Hanya Perdana Menteri atau Menteri Luar Negeri.';

  /* ---------- 1. resolusi ---------- */
  function semakRes(p) { var x = get(p); if (!peranan(p)) { return BUKAN; } if (x.res) { return 'Satu resolusi pada satu masa.'; } if (x.tahun === parseInt(p.tahun, 10)) { return 'Sekali setahun.'; } return cukup(p, CONFIG.RES); }
  function kemuka(id) {
    var p = S().loadPlayer(), e = semakRes(p), d = RESOLUSI.filter(function (z) { return z.id === id; })[0]; if (e || !d) { return { ok: false, ralat: e || 'Pilihan tidak sah.' }; } var x = get(p); x.tahun = parseInt(p.tahun, 10);
    x.res = { id: id, mula: idx(p), sok: clamp(Math.round(34 + taraf(p) * 0.25), 30, 60), buat: {} }; return jawab(simpan(p, x, { ap: -CONFIG.RES.ap }, { main: true, log: 'Resolusi PBB: ' + d.nama }), 'Resolusi dikemukakan. Cari penaja dalam ' + CONFIG.RES.bulan + ' bulan.');
  }
  function semakBuat(p, jenis, k) {
    var x = get(p), z = jenis === 'res' ? x.res : x.kerusi && x.kerusi.fasa === 'kempen' ? x.kerusi : null, B = CONFIG[jenis === 'res' ? 'RES' : 'KERUSI'].BUAT[k]; if (!peranan(p)) { return BUKAN; } if (!z || !B) { return 'Pilihan tidak sah.'; }
    if (B.sekali && z.buat[k]) { return 'Sudah dibuat.'; } if (z.buat[k] === idx(p)) { return 'Sudah dibuat bulan ini.'; } return cukup(p, B);
  }
  function buat(jenis, k) {
    var p = S().loadPlayer(), e = semakBuat(p, jenis, k); if (e) { return { ok: false, ralat: e }; } var x = get(p), z = jenis === 'res' ? x.res : x.kerusi, B = CONFIG[jenis === 'res' ? 'RES' : 'KERUSI'].BUAT[k]; z.buat[k] = idx(p); z.sok = clamp(z.sok + B.naik, 0, 95); if (B.hutang) { x.hutang += B.hutang; }
    return jawab(simpan(p, x, { ap: -(B.ap || 0) }, { main: true, dana: B.dana, log: 'PBB: ' + B.nama }), 'Sokongan kini ' + z.sok + '%.');
  }
  /** Undian 193 negara daripada sokongan (%). */
  function kiraUndi(n, r) { var s = Math.round(193 * (0.2 + n * 0.0055)), k = Math.round(193 * (0.1 + r() * 0.07)); s = Math.min(s, 185); k = Math.min(k, 193 - s); return { s: s, b: 193 - s - k, k: k }; }
  /* ---------- 2. kerusi ---------- */
  function semakKerusi(p) { var x = get(p); if (!peranan(p)) { return BUKAN; } if (x.kerusi) { return 'Sedang berjalan.'; } if (x.jeda && idx(p) < x.jeda) { return 'Boleh bertanding lagi dalam ' + (x.jeda - idx(p)) + ' bulan.'; } if (taraf(p) < CONFIG.KERUSI.syarat) { return 'Perlu kedudukan diplomatik ' + CONFIG.KERUSI.syarat + ' ke atas.'; } return cukup(p, CONFIG.KERUSI); }
  function tanding() {
    var p = S().loadPlayer(), e = semakKerusi(p); if (e) { return { ok: false, ralat: e }; } var x = get(p), r = rng(null, p, 'pesaing'); x.kerusi = { fasa: 'kempen', mula: idx(p), sok: clamp(Math.round(20 + taraf(p) * 0.4), 30, 58), buat: {}, lawan: PESAING[Math.floor(r() * PESAING.length)] };
    return jawab(simpan(p, x, { ap: -CONFIG.KERUSI.ap }, { main: true, log: 'Malaysia bertanding kerusi Majlis Keselamatan' }), 'Kempen kerusi Majlis Keselamatan bermula: ' + CONFIG.KERUSI.bulan + ' bulan.');
  }
  function defM(u) { return MAJLIS.filter(function (z) { return z.id === u.id; })[0] || MAJLIS[0]; }
  function namaN(d, n) { return d.nama.replace('{n}', n); }
  function undiMajlis(v, o) {
    var p = S().loadPlayer(), x = get(p), u = x.usul; if (!peranan(p)) { return { ok: false, ralat: BUKAN }; } if (!u || ['sokong', 'kecuali', 'bantah'].indexOf(v) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var h = putus(p, x, v, rng(o, p, 'majlis')); return h.ok ? h : { ok: false, ralat: h.ralat };
  }
  function putus(p, x, v, r) {
    var u = x.usul, d = defM(u), n = 7 + Math.floor(r() * 5) + (v === 'sokong' ? 1 : v === 'bantah' ? -1 : 0), veto = !!u.veto && r() < 0.6, lulus = n >= CONFIG.USUL.perlu && !veto, k = v === 'kecuali' ? { kedudukan: -1 } : v === 'abai' ? Object.assign({}, CONFIG.USUL.abai) : Object.assign({}, d[v]), mungkir = false;
    if (u.hutang) { x.hutang = Math.max(0, x.hutang - 1); if (v !== 'sokong') { mungkir = true; k.kedudukan = (k.kedudukan || 0) + CONFIG.USUL.hutang.kedudukan; } } if ((v === 'sokong' && lulus) || (v === 'bantah' && !lulus)) { k.kedudukan = (k.kedudukan || 0) + 1; }
    x.usul = null; x.rekod = x.rekod.concat([{ t: p.tahun, j: 'majlis', n: namaN(d, u.negara), v: v, ok: lulus }]).slice(-10); var h = simpan(p, x, v === 'abai' ? {} : { ip: 5 }, { kesan: k, log: 'Majlis Keselamatan: ' + namaN(d, u.negara) });
    return h.ok ? { ok: true, lulus: lulus, veto: veto, undi: n, kesan: k, mungkir: mungkir, mesej: (veto ? 'Usul gagal: ' + u.veto + ' menggunakan veto.' : lulus ? 'Usul diluluskan dengan ' + n + ' daripada 15 undi.' : 'Usul gagal: ' + n + ' daripada 15 undi.') + (mungkir ? ' Anda memungkiri janji undi.' : '') } : h;
  }
  /* ---------- 4. krisis ---------- */
  function defK(k) { return KRISIS.filter(function (z) { return z.id === k.id; })[0] || KRISIS[0]; }
  function semakKrisis(p, j) { var x = get(p), J = JAWAB[j]; return !peranan(p) ? BUKAN : !x.krisis || !J ? 'Pilihan tidak sah.' : cukup(p, J); }
  function jawabKrisis(j) {
    var p = S().loadPlayer(), e = semakKrisis(p, j), J = JAWAB[j]; if (e) { return { ok: false, ralat: e }; } var x = get(p), d = defK(x.krisis), n = namaN(d, x.krisis.negara); x.krisis = null; x.krisisAkhir = idx(p); x.rekod = x.rekod.concat([{ t: p.tahun, j: 'krisis', n: n, v: j, ok: true }]).slice(-10);
    return jawab(simpan(p, x, { ap: -(J.ap || 0) }, { main: true, dana: J.dana, kesan: J.kesan, log: J.nama + ': ' + n }), 'Krisis ditangani: ' + J.nama + '.');
  }
  /* ---------- bulanan ---------- */
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = [], j; if (!p || p.tamat) { return { peristiwa: ev }; } j = peranan(p); if (!p.pbb && !j) { return { peristiwa: ev }; } var x = get(p), i = idx(p), r = rng(o, p, 'bulan'), C = CONFIG, kesan = {}, kes = {}, ubah = false, kata = function (m, t) { ev.push({ jenis: t || 'pbb_resolusi', mesej: m }); }; if (x.idx === i) { return { peristiwa: ev }; } x.idx = i;
    function tambah(k) { Object.keys(k).forEach(function (z) { if (z === 'ip') { kes.ip = (kes.ip || 0) + k.ip; } else { kesan[z] = (kesan[z] || 0) + k[z]; } }); ubah = true; }
    if (x.res && !j) { x.res = null; ubah = true; }
    if (x.res && i >= x.res.mula + C.RES.bulan) {
      var q = x.res, d = RESOLUSI.filter(function (z) { return z.id === q.id; })[0], u = kiraUndi(clamp(q.sok + (r() * 2 - 1) * C.RES.hingar, 0, 100), r), ok = u.s >= 2 * u.b, kd = Object.assign({}, d.kesan); if (q.buat.lembut) { Object.keys(kd).forEach(function (z) { kd[z] = Math.round(kd[z] / 2); }); } if (ok) { tambah(kd); } tambah(ok ? C.RES.lulus : C.RES.gagal);
      x.res = null; x.hasil = { kira: u, lulus: ok, nama: d.nama, ikon: d.ikon, kesan: Object.assign({}, ok ? kd : {}, { kedudukan: (ok ? C.RES.lulus : C.RES.gagal).kedudukan }) }; x.rekod = x.rekod.concat([{ t: p.tahun, j: 'res', n: d.nama, v: u.s + ' / ' + u.b, ok: ok }]).slice(-10); kata((ok ? '🌐 Resolusi Malaysia diluluskan: ' : '🌐 Resolusi Malaysia gagal: ') + d.nama + '. ' + u.s + ' setuju, ' + u.b + ' bantah.', 'pbb_hasil');
    }
    if (x.kerusi && x.kerusi.fasa === 'kempen' && i >= x.kerusi.mula + C.KERUSI.bulan) {
      var n = clamp(Math.round(193 * clamp(x.kerusi.sok + (r() * 2 - 1) * C.KERUSI.hingar, 0, 98) / 100), 0, 190), lw = x.kerusi.lawan, mn = n >= C.KERUSI.perlu; x.rekod = x.rekod.concat([{ t: p.tahun, j: 'kerusi', n: 'Kerusi Majlis Keselamatan', v: n + ' / 193', ok: mn }]).slice(-10);
      if (mn) { x.kerusi = { fasa: 'anggota', mula: i, hingga: i + C.KERUSI.penggal }; tambah(C.KERUSI.menang); kata('🪑 Malaysia memenangi kerusi Majlis Keselamatan dengan ' + n + ' undi. Tempoh: 2 tahun.', 'pbb_hasil'); } else { x.kerusi = null; x.jeda = i + C.KERUSI.jeda; tambah(C.KERUSI.kalah); kata('🪑 Malaysia tewas kepada ' + lw + ' dengan ' + n + ' undi. Perlu ' + C.KERUSI.perlu + '.', 'pbb_hasil'); }
    } else if (x.kerusi && x.kerusi.fasa === 'anggota' && i >= x.kerusi.hingga) { x.kerusi = null; x.usul = null; x.hutang = 0; x.jeda = i + C.KERUSI.jeda; kata('🪑 Tempoh Malaysia dalam Majlis Keselamatan tamat.'); }
    if (x.krisis && i >= x.krisis.mula + C.KRISIS.tempoh) { x.krisis = null; x.krisisAkhir = i; if (j) { tambah(C.KRISIS.abai); kata('🚨 Krisis tidak dijawab. Populariti ' + C.KRISIS.abai.pop + '.'); } }
    else if (!x.krisis && j && i - (x.krisisAkhir || 0) >= C.KRISIS.jeda && r() < C.KRISIS.peluang) { x.krisis = { id: KRISIS[Math.floor(r() * KRISIS.length)].id, negara: NEGARA[Math.floor(r() * NEGARA.length)], mula: i }; kata('🚨 ' + namaN(defK(x.krisis), x.krisis.negara) + '. Jawab dalam ' + C.KRISIS.tempoh + ' bulan di kad PBB.', 'pbb_usul'); }
    var baru = null; if (x.kerusi && x.kerusi.fasa === 'anggota' && !x.usul && j && r() < C.USUL.peluang) { baru = { id: MAJLIS[Math.floor(r() * MAJLIS.length)].id, negara: NEGARA[Math.floor(r() * NEGARA.length)], mula: i, veto: r() < C.USUL.veto ? KUASA[Math.floor(r() * KUASA.length)] : '', hutang: x.hutang > 0 && r() < 0.5 }; }
    var lama = x.usul && i >= x.usul.mula + C.USUL.tempoh; if (baru) { x.usul = baru; kata('⚖️ Usul baharu di Majlis Keselamatan: ' + namaN(defM(baru), baru.negara) + '. Undi dalam ' + C.USUL.tempoh + ' bulan.'); }
    simpan(p, x, kes, ubah ? { kesan: kesan } : {}); if (lama) { p = S().loadPlayer(); if (j) { var z = putus(p, get(p), 'abai', r); if (z.ok) { kata('⚖️ Malaysia tidak mengundi di Majlis Keselamatan. ' + z.mesej); } } else { x = get(p); x.usul = null; simpan(p, x); } }
    return { peristiwa: ev };
  }
  function ambilHasil() { var p = S().loadPlayer(), x = get(p), h = x.hasil; if (!h) { return null; } delete x.hasil; simpan(p, x); return h; }
  function keadaan(p) {
    var j = peranan(p); if (!j) { return null; } var x = get(p), i = idx(p), C = CONFIG, peta = function (jn, B) { return Object.keys(B).map(function (k) { return Object.assign({ id: k, sebab: semakBuat(p, jn, k), sudah: false }, B[k]); }); };
    return { taraf: taraf(p), dana: Number(KL().getKLN(p).dana) || 0, hutang: x.hutang, rekod: x.rekod, semakRes: semakRes(p), semakKerusi: semakKerusi(p), res: x.res ? { def: RESOLUSI.filter(function (z) { return z.id === x.res.id; })[0], sok: x.res.sok, baki: Math.max(0, x.res.mula + C.RES.bulan - i), buat: peta('res', C.RES.BUAT) } : null,
      kerusi: x.kerusi ? x.kerusi.fasa === 'kempen' ? { fasa: 'kempen', sok: x.kerusi.sok, undi: Math.round(193 * x.kerusi.sok / 100), lawan: x.kerusi.lawan, baki: Math.max(0, x.kerusi.mula + C.KERUSI.bulan - i), buat: peta('kerusi', C.KERUSI.BUAT) } : { fasa: 'anggota', baki: Math.max(0, x.kerusi.hingga - i) } : null,
      usul: x.usul ? { ikon: defM(x.usul).ikon, nama: namaN(defM(x.usul), x.usul.negara), veto: x.usul.veto, hutang: x.usul.hutang, baki: Math.max(0, x.usul.mula + C.USUL.tempoh - i), sokong: defM(x.usul).sokong, bantah: defM(x.usul).bantah } : null, krisis: x.krisis ? { ikon: defK(x.krisis).ikon, nama: namaN(defK(x.krisis), x.krisis.negara), baki: Math.max(0, x.krisis.mula + C.KRISIS.tempoh - i), jawab: Object.keys(JAWAB).map(function (k) { return Object.assign({ id: k, sebab: semakKrisis(p, k) }, JAWAB[k]); }) } : null };
  }
  function menunggu(p) { var x = p && p.pbb; return x && peranan(p) ? (x.usul ? 1 : 0) + (x.krisis ? 1 : 0) : 0; }
  return { CONFIG: CONFIG, RESOLUSI: RESOLUSI, JAWAB: JAWAB, KUASA: KUASA, get: get, semakRes: semakRes, kemuka: kemuka, semakBuat: semakBuat, buat: buat, kiraUndi: kiraUndi, semakKerusi: semakKerusi, tanding: tanding, undiMajlis: undiMajlis, jawabKrisis: jawabKrisis, prosesBulan: prosesBulan, ambilHasil: ambilHasil, keadaan: keadaan, menunggu: menunggu };
});
