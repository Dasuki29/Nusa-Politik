/* ==========================================================================
   Nusa Politik — js/parti-kecil.js   (v16.82, baris 283, 289 dan 294, mockup v16-parti-kecil dipersetujui)
   Parti kecil tanpa gabungan (parti sendiri, BERSAMA, MUDA, PSM, BERJASA) boleh membesar sepanjang beberapa PRU.
     1. Had Gerakan Parti Negeri ikut tahap di negeri itu: 15 / 20 / 25 / 30.
     2. Kubu: menang di negeri itu dalam 2 / 3 / 4 PRU berturut-turut = asas +5 / +10 / +15.
     3. Pelan bertanding (Presiden, 12 bulan sebelum PRU): Fokus 30, Seimbang 80, Semua 222 kerusi; RM 10,000 sekerusi daripada dana parti.
     4. Lima kerusi sasaran. 5. Unjuran kerusi. 6. Selepas 40 kerusi, parti besar melawan balik.
   Kerusi PRU = asas enjin parti (js/parti-sendiri.js dan lain-lain) + Gerakan + kubu + momentum, dihadkan oleh pelan.
   Keadaan: p.pkecil = { parti, neg:{ kod:{ t, s, n } }, dikira, lepas, log:[{ t, b, n }], pelan:{ id, bil, kunci }, sasar:[{ kunci, i, l:[kodParlimen] }], kubu:[{ i, m:{ kod: mata } }] }
   ANDAIAN: semua angka ialah angka permainan, bukan ramalan pilihan raya.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  root.MyPolitikPartiKecil = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function GR() { return modul('MyPolitikGerakan', 'gerakan.js'); }
  function GS() { return modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js'); }
  function PS() { return modul('MyPolitikPartiSendiri', 'parti-sendiri.js'); }
  function KP() { return modul('MyPolitikKewanganParti', 'kewangan-parti.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function data() { var K = modul('MyPolitikKerusiParti', 'kerusi-parti.js'); return K && K.dataSegera ? K.dataSegera() : null; }

  var CONFIG = {
    HAD: [15, 15, 20, 25, 30], MENANG3: 5, KUBU: { mata: 5, maks: 15, mula: 2 }, KERUSI_KUBU: 0.1, GERAKAN: { bawah: 10, kadar: [0, 0, 0.5, 0.75, 1] }, MOMENTUM: 0.2, BALAS: { had: 40, asas: 3, kadar: 0.15 },
    KOS: 10000, BUKA: 12, MIN: 5, SASAR: { bil: 5, undi: 5, kadar: 0.6 },
    PELAN: { fokus: { ikon: '🎯', nama: 'Fokus', bil: 30, undi: 6, ganda: 1.2, siling: 0.75 }, seimbang: { ikon: '⚖️', nama: 'Seimbang', bil: 80, undi: 2, ganda: 1, siling: 0.65 }, semua: { ikon: '🌏', nama: 'Semua', bil: 222, undi: -2, ganda: 1.05, siling: 0.75 } },
    TIADA: { bil: 60, undi: 0, ganda: 1, siling: 0.6 }, DUN: { gerakan: 0.025, kubu: 0.08, maks: 0.68 }
  };
  var NEG = { 1: 'johor', 2: 'kedah', 3: 'kelantan', 4: 'melaka', 5: 'n9', 6: 'pahang', 7: 'pulaupinang', 8: 'perak', 9: 'perlis', 10: 'selangor', 11: 'terengganu', 12: 'sabah', 13: 'sarawak', 14: 'wp', 15: 'wp', 16: 'wp' };
  var BIL = { johor: 26, kedah: 15, kelantan: 14, melaka: 6, n9: 8, pahang: 14, pulaupinang: 13, perak: 24, perlis: 3, selangor: 22, terengganu: 8, sabah: 25, sarawak: 31, wp: 13 };

  /** Parti tanpa gabungan yang menggunakan enjin parti kecil. */
  function kecil(p) {
    if (!p || p.tamat || p.mulaBebas) { return false; } var P = PR(); if (P && P.dipecat && P.dipecat(p)) { return false; } var G = GS(), kP = G && G.kodP ? G.kodP(p) : p.parti, kG = G && G.wakilKod ? G.wakilKod(p) : p.parti;
    return p.parti === 'PSENDIRI' ? kG === 'PSENDIRI' : /^(BERJASA|PSM|BERSAMA|MUDA)$/.test(p.parti) && kP === p.parti;
  }
  function ambil(p) { var x = p && p.pkecil && p.pkecil.parti === p.parti ? salin(p.pkecil) : { parti: p && p.parti }; x.neg = x.neg || {}; x.log = x.log || []; x.sasar = x.sasar || []; x.kubu = x.kubu || []; return x; }
  function negeri(x, kod) { return x.neg[kod] || { t: 1, s: 0, n: 0 }; }
  function tahap(p, kod) { return kecil(p) ? negeri(ambil(p), kod).t : 1; }
  function mataKubu(s) { var K = CONFIG.KUBU; return s < K.mula ? 0 : Math.min(K.maks, (s - K.mula + 1) * K.mata); }
  function kubu(p, kod) { return kecil(p) ? mataKubu(negeri(ambil(p), kod).s) : 0; }
  /** Had Gerakan (js/gerakan.js) bagi negeri itu. */
  function had(p, kod) { return CONFIG.HAD[tahap(p, kod)] || CONFIG.HAD[1]; }

  /* ---------- pelan dan sasaran ---------- */
  function kitar(p) { var pr = PR().getPRU(p), j = (Number(pr.tahunPRU) || 0) * 12 + (Number(pr.bulanPRU) || 1); return { kunci: (pr.tahunPRU || 0) + '-' + (pr.bulanPRU || 1), baki: j - idx(p), aktif: !!pr.aktif, pr: pr }; }
  function presiden(p) { return !!(kecil(p) && PR().adalahPresiden(p)); }
  /** Kerusi yang boleh ditandingi: parti sendiri hanya di Bahagian yang dibuka. */
  function bolehTanding(p) { if (p.parti === 'PSENDIRI') { return Math.max(1, ((p.partiSendiri && p.partiSendiri.bahagian) || []).length); } return 222; }   // v17.21: parti kecil boleh bertanding di mana-mana, termasuk Sabah dan Sarawak
  function pelanKini(p) { var x = ambil(p), k = kitar(p); return x.pelan && (x.pelan.kunci === k.kunci || k.aktif) && CONFIG.PELAN[x.pelan.id] ? x.pelan : null; }
  function bilPelan(p, id) { var d = CONFIG.PELAN[id], K = KP(), dn = K ? K.ambil(p).dana : 0; return Math.min(d.bil, bolehTanding(p), Math.max(0, Math.floor(dn / CONFIG.KOS))); }
  function semakUmum(p) { var k; if (!presiden(p)) { return 'Hanya Presiden parti boleh buat ini.'; } k = kitar(p); if (k.aktif || k.baki < 0) { return 'Pilihan raya sudah bermula.'; } return k.baki > CONFIG.BUKA ? 'Dibuka 12 bulan sebelum PRU.' : ''; }
  function semakPelan(p, id) { var e = semakUmum(p); if (e) { return e; } if (!CONFIG.PELAN[id]) { return 'Pilihan tidak sah.'; } if (pelanKini(p)) { return 'Pelan sudah dipilih untuk PRU ini.'; } return bilPelan(p, id) < CONFIG.MIN ? 'Dana parti tidak mencukupi.' : ''; }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: Object.assign({ pkecil: x }, patch || {}), log: log ? { tindakan: log[0], nama: log[1], peringkat: 'ahli' } : undefined }); }
  function pilihPelan(id) {
    var p = S().loadPlayer(), e = semakPelan(p, id); if (e) { return { ok: false, ralat: e }; } var n = bilPelan(p, id), g = KP().guna(p, n * CONFIG.KOS), x = ambil(p), d = CONFIG.PELAN[id]; if (g.sebab) { return { ok: false, ralat: g.sebab }; }
    x.pelan = { id: id, bil: n, kunci: kitar(p).kunci }; var h = simpan(x, {}, ['pk_pelan', 'Pelan bertanding: ' + d.nama + ', ' + n + ' kerusi'], { kparti: g.kparti }); return h.ok ? { ok: true, mesej: 'Pelan ' + d.nama + ' dipilih: parti bertanding di ' + n + ' kerusi.' } : { ok: false, ralat: h.ralat };
  }
  function sasaran(p) { var k = kitar(p), x = ambil(p), z = x.sasar[x.sasar.length - 1]; return z && (z.kunci === k.kunci || k.aktif) ? z.l.slice() : []; }
  function kodSendiri(p) { var W = modul('MyPolitikWakil', 'wakil.js'), d = data(); return W && d ? W.cariKod(d, p.bahagian) : null; }
  /** Anggaran sokongan (%) di satu kawasan Parlimen; deterministik. */
  function sokongan(p, kod) {
    var d = data(), s = d && d.parlimen[kod]; if (!s) { return 0; } var ng = NEG[s.negeri], M0 = enjin(p), k = M0 && M0.kekuatan ? Number(M0.kekuatan(p)) || 0 : 20, r = S().rngBerbenih(String(p.id) + '|pkecil|' + kod)();
    return Math.round(clamp(12 + k * 0.18 + GR().mataPenuh(p, ng) * 0.5 + kubu(p, ng) * 0.5 + (r - 0.5) * 16 + (kod === kodSendiri(p) ? 6 : 0) + (sasaran(p).indexOf(kod) >= 0 ? CONFIG.SASAR.undi : 0), 5, 62));
  }
  function enjin(p) { var N = { PSENDIRI: ['MyPolitikPartiSendiri', 'parti-sendiri.js'], BERJASA: ['MyPolitikBERJASA', 'berjasa.js'], PSM: ['MyPolitikPSM', 'psm.js'], BERSAMA: ['MyPolitikBersama', 'bersama.js'], MUDA: ['MyPolitikMuda', 'muda.js'] }[p.parti]; return N ? modul(N[0], N[1]) : null; }
  function calon(p) {
    var d = data(); if (!d) { return null; } var ops = {}, l = sasaran(p), buka = p.parti === 'PSENDIRI' ? (p.partiSendiri.bahagian || []) : null; GR().negeriOperasi(p).forEach(function (n) { ops[n.kod] = n.nama; });
    return Object.keys(d.parlimen).filter(function (k) { return ops[NEG[d.parlimen[k].negeri]] && l.indexOf(k) < 0 && (!buka || buka.indexOf(k) >= 0); }).map(function (k) { var s = d.parlimen[k]; return { kod: k, nama: s.nama, negeri: d.negeri[s.negeri] ? d.negeri[s.negeri].nama : '', sokong: sokongan(p, k) }; }).sort(function (a, b) { return b.sokong - a.sokong || (a.kod < b.kod ? -1 : 1); });
  }
  function setSasaran(l) {
    var p = S().loadPlayer(), e = semakUmum(p), d = data(); if (e) { return { ok: false, ralat: e }; } if (!d) { return { ok: false, ralat: 'Senarai kawasan belum dimuatkan.' }; } l = l.filter(function (k, i) { return d.parlimen[k] && l.indexOf(k) === i; }); if (l.length > CONFIG.SASAR.bil) { return { ok: false, ralat: 'Paling banyak ' + CONFIG.SASAR.bil + ' kerusi.' }; }
    var x = ambil(p), k = kitar(p); x.sasar = x.sasar.filter(function (z) { return z.kunci !== k.kunci; }).concat([{ kunci: k.kunci, i: idx(p), l: l }]).slice(-3); var h = simpan(x, {}); return h.ok ? { ok: true, mesej: 'Kerusi sasaran: ' + l.length + ' daripada ' + CONFIG.SASAR.bil + '.' } : { ok: false, ralat: h.ralat };
  }
  function tambahSasaran(kod) { var p = S().loadPlayer(), c = (calon(p) || []).some(function (z) { return z.kod === kod; }); return c ? setSasaran(sasaran(p).concat([kod])) : { ok: false, ralat: 'Pilih kawasan lain.' }; }
  function buangSasaran(kod) { return setSasaran(sasaran(S().loadPlayer()).filter(function (k) { return k !== kod; })); }
  function cadangSasaran() { var p = S().loadPlayer(), l = sasaran(p), c = calon(p) || []; return setSasaran(l.concat(c.slice(0, CONFIG.SASAR.bil - l.length).map(function (z) { return z.kod; }))); }

  /* ---------- kerusi PRU ---------- */
  function pecahan(p) {
    var x = ambil(p), G = GR(), C = CONFIG, b = 0, at = 0, kb = 0, q = pelanKini(p), d = q ? C.PELAN[q.id] : C.TIADA, L = Number(x.lepas) || 0;
    G.negeriOperasi(p).forEach(function (n) { var z = negeri(x, n.kod), m = Math.floor(G.mataPenuh(p, n.kod) / 5); if (z.t < 2) { b += m; } else { at += m * C.GERAKAN.kadar[z.t]; } kb += mataKubu(z.s) / 5 * C.KERUSI_KUBU * (BIL[n.kod] || 10); });
    return { gerakan: Math.round(Math.min(C.GERAKAN.bawah, b) + at), kubu: Math.round(kb), momentum: Math.round(L * C.MOMENTUM), balas: L >= C.BALAS.had ? -Math.round(C.BALAS.asas + (L - C.BALAS.had) * C.BALAS.kadar) : 0, pelan: q, def: d, bil: Math.min(q ? q.bil : d.bil, bolehTanding(p)), sasar: sasaran(p).length };
  }
  function kiraan(p, asas, r) {
    var z = pecahan(p), a1 = asas > 24 ? 24 + (asas - 24) * 0.4 : asas, jum = (a1 + z.gerakan + z.kubu + z.momentum + z.balas) * z.def.ganda * (0.88 + r * 0.24), n = Math.min(Math.max(asas, jum), Math.max(asas, z.bil * z.def.siling)) + z.sasar * CONFIG.SASAR.kadar * (0.5 + r); return { n: clamp(Math.round(n), 0, p.parti === 'PSENDIRI' ? bolehTanding(p) : 150), z: z };
  }
  /** Dipanggil oleh js/pru.js dan js/paparan.js selepas enjin parti memberi kerusi asas. */
  function kerusi(p, kp, rng) { if (!kecil(p)) { return kp; } return { parti: kiraan(p, kp.parti, rng()).n, rakan: kp.rakan }; }
  function unjuran(p) {
    var M0 = enjin(p); if (!kecil(p) || !M0) { return null; } var a = function (v) { return M0.kerusiParlimen(45, function () { return v; }).parti; }, a0 = a(0.15), a1 = a(0.85), lo = kiraan(p, a0, 0.1), hi = kiraan(p, a1, 0.9), x = ambil(p), lemah = GR().senarai(p).negeri.filter(function (n) { return (BIL[n.kod] || 0) >= 6; }).sort(function (m, n) { return m.jumlah - n.jumlah; })[0];
    return { rendah: lo.n, tinggi: Math.max(lo.n, hi.n), asas: Math.round((a0 + a1) / 2), lepas: x.dikira ? x.lepas || 0 : null, pecahan: hi.z, lemah: lemah ? lemah.nama : '' };
  }
  /** Tambahan bahagian kerusi DUN (js/paparan.js). kod = nombor negeri. */
  function kadarDUN(p, kod, asas) { if (!kecil(p)) { return asas; } var n = NEG[parseInt(kod, 10)], D = CONFIG.DUN; if (!n) { return asas; } return clamp(asas + Math.floor(GR().mataPenuh(p, n) / 5) * D.gerakan + kubu(p, n) / 5 * D.kubu, 0, Math.max(asas, D.maks)); }
  /** Undi kerusi pemain sendiri: pelan + kerusi sasaran. */
  function undiPemain(p, a) { if (!kecil(p)) { return 0; } var q = pelanKini(p), n = q ? CONFIG.PELAN[q.id].undi : 0; if (a && a.candidateType === 'PARLIMEN' && !a.calonImport && sasaran(p).indexOf(kodSendiri(p)) >= 0) { n += CONFIG.SASAR.undi; } return n; }
  /** Kecenderungan kawasan dalam peta pemenang (js/wakil.js): sasaran dan kubu semasa PRU itu. */
  function condong(p, kod, s, masa) {
    if (!p || !p.pkecil || p.pkecil.parti !== p.parti) { return 0; } var i = (parseInt(masa.tahun, 10) || 0) * 12 + (parseInt(masa.bulan, 10) || 1), n = 0, x = p.pkecil;
    var a = (x.sasar || []).filter(function (z) { return z.i <= i && i - z.i <= CONFIG.BUKA + 1; }).pop(), k = (x.kubu || []).filter(function (z) { return z.i < i; }).pop(); if (a && a.l.indexOf(kod) >= 0) { n += 60; } if (k) { n += (k.m[NEG[s.negeri]] || 0) * 1.5; } return n;
  }

  /* ---------- bulanan: selepas PRU, kemas kini tahap dan kubu ---------- */
  function kiraNegeri(p) {
    var W = modul('MyPolitikWakil', 'wakil.js'), d = data(), z = W && d ? W.susun(p) : null; if (!z) { return null; } var o = {}; Object.keys(z.milik).forEach(function (k) { if (z.milik[k] === 'PARTI') { var n = NEG[d.parlimen[k].negeri]; o[n] = (o[n] || 0) + 1; } }); return o;
  }
  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!kecil(p) || !p.kerusiNasional || typeof p.kerusiNasional.parti !== 'number') { return { peristiwa: ev }; }
    var kn = p.kerusiNasional, kunci = kn.tahun + '-' + kn.bulan, x = ambil(p); if (x.dikira === kunci) { return { peristiwa: ev }; } var o = kiraNegeri(p); if (!o) { return { peristiwa: ev }; }
    var pertama = !x.dikira, prnSaja = !!kn.tahunPL && kn.tahunPL !== kn.tahun, rumah = GR().kodNegeri((kn.dun && kn.dun.negeri) || p.negeri), naik = [];
    GR().negeriOperasi(p).forEach(function (n) {
      var z = salin(negeri(x, n.kod)), w = o[n.kod] || 0, dn = kn.dun && n.kod === rumah ? kn.dun.kerajaan || 0 : 0, t0 = z.t, j = BIL[n.kod] || 10; if (prnSaja && n.kod !== rumah) { return; }
      if (!prnSaja) { z.s = w > 0 || dn > 0 ? (pertama ? 1 : z.s + 1) : 0; } z.n = w;
      if (w >= 1 || dn >= 1) { z.t = Math.max(z.t, 2); } if (w >= Math.min(CONFIG.MENANG3, Math.ceil(j / 2)) || dn >= CONFIG.MENANG3) { z.t = Math.max(z.t, 3); } if ((dn && dn >= Math.floor(kn.dun.jumlah / 2) + 1) || w > j / 2) { z.t = 4; } if (z.t > t0) { naik.push(n.nama); } x.neg[n.kod] = z;
    });
    if (!prnSaja) { x.lepas = kn.parti; x.log = [{ t: kn.tahun, b: kn.bulan, n: kn.parti }].concat(x.log).slice(0, 8); var m = {}; Object.keys(x.neg).forEach(function (k) { var v = mataKubu(x.neg[k].s); if (v) { m[k] = v; } }); x.kubu = x.kubu.concat([{ i: idx({ tahun: kn.tahun, bulan: kn.bulan }), m: m }]).slice(-3); }
    x.dikira = kunci; simpan(x, {}); if (naik.length && !pertama) { ev.push({ jenis: 'parti_kecil', mesej: '📈 Had Gerakan parti anda naik di ' + naik.slice(0, 3).join(', ') + (naik.length > 3 ? ' dan ' + (naik.length - 3) + ' negeri lagi' : '') + '.' }); } return { peristiwa: ev };
  }
  function ringkasNegeri(p) { var x = ambil(p); return GR().negeriOperasi(p).map(function (n) { var z = negeri(x, n.kod); return { kod: n.kod, nama: n.nama, t: z.t, s: z.s, n: z.n, kubu: mataKubu(z.s), had: CONFIG.HAD[z.t] }; }).sort(function (a, b) { return b.kubu - a.kubu || b.s - a.s || b.n - a.n; }); }

  return { CONFIG: CONFIG, NEG: NEG, kecil: kecil, presiden: presiden, ambil: ambil, tahap: tahap, kubu: kubu, had: had, kitar: kitar, pelanKini: pelanKini, bilPelan: bilPelan, bolehTanding: bolehTanding, semakUmum: semakUmum, semakPelan: semakPelan, pilihPelan: pilihPelan, sasaran: sasaran, sokongan: sokongan, calon: calon, tambahSasaran: tambahSasaran, buangSasaran: buangSasaran, cadangSasaran: cadangSasaran,
    pecahan: pecahan, kerusi: kerusi, unjuran: unjuran, kadarDUN: kadarDUN, undiPemain: undiPemain, condong: condong, prosesBulan: prosesBulan, ringkasNegeri: ringkasNegeri };
});
