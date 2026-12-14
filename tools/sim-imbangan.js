#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/sim-imbangan.js   (analisis imbangan PRU selepas v14.76–v14.79)
   Memainkan banyak kempen PRU (DUN) secara automatik dengan benih yang sama untuk beberapa MOD:
     ASAS   : tanpa bonus Pendidikan / Keluarga dan tanpa tindakan v14.78 (hampir seperti sebelum v14.76)
     PDK    : + bonus kempen Pendidikan (bidang / alumni / bahasa)
     KLG    : + bonus kempen Keluarga (adik-beradik guru)
     V78    : + tindakan v14.78 (perarakan, tokoh, debat, balik mengundi, lawatan kem, gerak keluar mengundi)
     PENUH  : semua di atas
   Melaporkan kadar menang, purata undi dan purata sokongan pengundi akhir ikut Reputasi dan kekuatan kerusi.
   Guna: node tools/sim-imbangan.js [percubaan=200] [benihMula=1]
   ========================================================================== */
'use strict';
const P = require('./persekitaran');
const g = P.muat();
const N = parseInt(process.argv[2] || '200', 10), SEED0 = parseInt(process.argv[3] || '1', 10);
const S = g.MyPolitikSave, PRU = g.MyPolitikPRU, PDK = g.MyPolitikPendidikan, KL = g.MyPolitikKeluarga, J = g.MyPolitikJawatan;
const asalPDK = PDK.bonusKempen, asalKL = KL.bonusKempen;
/* CADANGAN=1: kurangkan angka v14.78; CADANGAN=2: + tokoh & debat menggunakan satu hari kempen (bot berehat sehari). */
const CAD = parseInt(process.env.CADANGAN || '0', 10), V = PRU.CONFIG.V78;
if (process.env.KHAS) { const k = process.env.KHAS.split(','); V.KHAS = { bebas: +k[0], kadar: +k[1] }; }
if (CAD >= 1) {
  V.TOKOH.presiden.vs = 3; V.TOKOH.sayap.vs = 2; V.DEBAT.pilihan.fakta.jaya = 3; V.DEBAT.pilihan.serang.jaya = 5; V.DEBAT.pilihan.rakyat.jaya = 2;
  V.PENAMAAN.arak.jentera = 3; V.AWAL.kem.bonus = 3; V.MENGUNDI.gerak.s1 = 0.75; V.BALIK.vs = { RURAL: 1, MIXED: 0.5, URBAN: 0.5 };
}
const AJK = Object.assign({}, J.cariDef('ajk_cawangan'), { kod: 'ajk_cawangan', tahun: 2026 });

function satu(mod, seed, rep, profil) {
  P.kosongkan(); P.benih(seed);
  PDK.bonusKempen = (mod.pdk ? asalPDK : function () { return 0; });
  KL.bonusKempen = (mod.klg ? asalKL : function () { return 0; });
  P.daftar({ kesukaran: 'NORMAL' });
  const patch = { ip: 400, reputasi: rep, jawatan: 'AJK Cawangan', jawatanList: [AJK], myr: 60000, ap: 20, kesetiaan: { ajk: 60, akarUmbi: 55, perwakilan: 55, ketuaCawangan: 55 } };
  if (profil === 'berpendidikan') { patch.pendidikan = { tahap: 'sarjana', ijazah: [{ tahap: 'diploma', bidang: 'politik', inst: 'ukm' }, { tahap: 'ijazah', bidang: 'politik', inst: 'um' }, { tahap: 'sarjana', bidang: 'undang', inst: 'oxbridge' }], bahasa: { inggeris: 3, mandarin: 1, tamil: 0 } }; }
  if (profil === 'asas') { patch.pendidikan = { tahap: 'spm' }; }
  P.tetap(patch);
  if (mod.klg) { const p = S.loadPlayer(), k = KL.getK(p); k.saudara = [{ nama: 'A', j: 'P', kerjaya: 'guru' }, { nama: 'B', j: 'L', kerjaya: 'guru' }]; P.tetap({ keluarga: k }); }
  PRU.isytihar('tamat_penggal');
  let r = PRU.pilihKerusi('DUN');
  if (!r.ok) { return null; }
  if (PRU.getPRU(S.loadPlayer()).aktif.fasa === 'runding') { PRU.runding('abai'); }
  r = PRU.mulaKempen(PRU.JANJI.slice(0, 3).map((x) => x.id), 30000);
  if (!r.ok) { return null; }
  const a0 = PRU.getPRU(S.loadPlayer()).aktif, ofset = a0.ofsetKerusi || 0;
  const v = mod.v78 === 1 ? { arak: 1, tokoh: 1, balik: 1, kem: 1, debat: 1, gerak: 1 } : (mod.v78 || {});
  if (v.arak) { PRU.penamaan('arak'); }
  const KITAR = ['ceramah', 'ziarah', 'digital'];
  for (let h = 0; h < 20; h++) {
    let ck = PRU.keadaanKempen(S.loadPlayer()); if (!ck || ck.hariBaki <= 0) { break; }
    if (ck.kejutan) { PRU.jawabKejutan(ck.kejutan.pilihan[0].id); ck = PRU.keadaanKempen(S.loadPlayer()); if (ck.hariBaki <= 0) { break; } }
    { const a = PRU.getPRU(S.loadPlayer()).aktif;
      if (a.hari === 1) { if (v.tokoh) { PRU.jemputTokoh('presiden'); if (CAD >= 2) { PRU.tindakanKempen('rehat'); } } if (v.balik) { PRU.balikMengundi(); } if (v.kem) { PRU.lawatKem(); } }
      if (a.hari === 5 && v.debat) { PRU.debat('fakta'); if (CAD >= 2) { PRU.tindakanKempen('rehat'); } } }
    let t = KITAR[h % 3]; const tk = PRU.tindakanKempen(t); if (!tk.ok) { PRU.tindakanKempen('rehat'); }
  }
  let ck = PRU.keadaanKempen(S.loadPlayer()); if (ck && ck.kejutan) { PRU.jawabKejutan(ck.kejutan.pilihan[0].id); }
  if (v.gerak) { PRU.arahanMengundi('gerak'); } else if (v.paca) { PRU.arahanMengundi('paca'); }
  const a1 = PRU.getPRU(S.loadPlayer()).aktif, vs = a1.voterSupport;
  r = PRU.selesaikan();
  if (!r.ok) { return null; }
  return { menang: !!r.keputusan.menang, undi: r.keputusan.anda, vs: vs, ofset: ofset };
}
const MOD = process.env.PECAH ? { ASAS: {}, ARAK: { v78: { arak: 1 } }, TOKOH: { v78: { tokoh: 1 } }, DEBAT: { v78: { debat: 1 } }, BALIK_KEM: { v78: { balik: 1, kem: 1 } }, GERAK: { v78: { gerak: 1 } }, PACA: { v78: { paca: 1 } }, V78: { v78: 1 } }
  : { ASAS: {}, PDK: { pdk: 1 }, KLG: { klg: 1 }, V78: { v78: 1 }, PENUH: { pdk: 1, klg: 1, v78: 1 } };
const PROFIL = process.env.PECAH ? ['asas'] : ['asas', 'berpendidikan'];
const REP = [40, 60, 80];
function kump(o) { return o <= -6 ? 'Lemah' : o >= 6 ? 'Kubu' : 'Marginal'; }
const hasil = {};
const t0 = Date.now();
for (const profil of PROFIL) {
  for (const rep of REP) {
    for (const m of Object.keys(MOD)) {
      if (profil === 'asas' && (m === 'PDK')) { continue; }
      const key = profil + '|' + rep + '|' + m; hasil[key] = { n: 0, w: 0, u: 0, vs: 0, k: {} };
      for (let i = 0; i < N; i++) {
        const x = satu(MOD[m], SEED0 + i, rep, profil); if (!x) { continue; }
        const h = hasil[key]; h.n++; h.w += x.menang ? 1 : 0; h.u += x.undi; h.vs += x.vs;
        const kk = kump(x.ofset); h.k[kk] = h.k[kk] || { n: 0, w: 0 }; h.k[kk].n++; h.k[kk].w += x.menang ? 1 : 0;
      }
    }
  }
}
PDK.bonusKempen = asalPDK; KL.bonusKempen = asalKL;
const out = [];
Object.keys(hasil).forEach((key) => {
  const h = hasil[key], [profil, rep, m] = key.split('|');
  const kz = ['Lemah', 'Marginal', 'Kubu'].map((z) => (h.k[z] ? Math.round(h.k[z].w / h.k[z].n * 100) + '% (' + h.k[z].n + ')' : '-'));
  out.push({ profil, rep: +rep, mod: m, n: h.n, menang: Math.round(h.w / h.n * 1000) / 10, undi: Math.round(h.u / h.n * 10) / 10, sokongan: Math.round(h.vs / h.n * 10) / 10, lemah: kz[0], marginal: kz[1], kubu: kz[2] });
});
console.table(out);
require('fs').writeFileSync(process.env.KELUAR || '/tmp/sim-imbangan.json', JSON.stringify(out, null, 1));
console.log('Masa: ' + Math.round((Date.now() - t0) / 1000) + ' s');
