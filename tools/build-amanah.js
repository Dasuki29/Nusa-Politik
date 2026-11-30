#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/build-amanah.js   (v13.56)
   Jana data Amanah daripada data peta sedia ada (data/demografi.json + data/dm-*.json + data/dun.json):
     data/amanah-malaysia.csv : Kawasan = kawasan Parlimen, DUN, Cawangan = Daerah Mengundi (nama sebenar DM)
     js/amanah-data.js        : jadual Kawasan (peratus Bumiputera, kedudukan kuota, anggaran ahli, Wakil Konvensyen, negeri) untuk js/amanah.js
   Fakta: ~200,000 ahli, 185 Kawasan berdaftar (Konvensyen Nasional 2025). Perlembagaan Amanah 2022 Fasal 12.1(d): Ketua Kawasan + 4 perwakilan
   setiap Kawasan ke Konvensyen Nasional; Fasal 14.1(d)(ii): 10 perwakilan setiap Kawasan ke Konvensyen Negeri.
   ANDAIAN (mockup Amanah, dipersetujui): Kawasan operasi = kawasan Parlimen Bumiputera 30% ke atas di Semenanjung, Sabah dan Labuan (181);
   kedudukan kuota Amanah dalam PH ikut kawasan campuran dahulu (Bumiputera paling hampir 62%); ahli setiap Cawangan = pemilih DM x peratus
   Bumiputera, diskala supaya jumlah ~200,000, minimum 5.
   Guna: node tools/build-amanah.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), rd = (f) => JSON.parse(fs.readFileSync(path.join(R, f), 'utf8'));
const demo = rd('data/demografi.json'), dun = rd('data/dun.json');
const D = require(path.join(R, 'js', 'data.js'));
const JUMLAH = 200000, MIN = 5, HAD = 30, SARAWAK = '13';
const skor = (b) => Math.abs(b - 62);
const pl = Object.values(demo.parlimen).filter((x) => String(x.negeri) !== SARAWAK && x.bumi >= HAD).sort((a, b) => skor(a.bumi) - skor(b.bumi) || a.kod.localeCompare(b.kod));
const kawasan = { parlimen: {}, dun: {} };
pl.forEach((x, i) => { kawasan.parlimen[x.kod] = { n: x.nama, m: x.bumi, r: i + 1, ng: String(x.negeri), neg: x.kod === 'P.166' ? 'WP Labuan' : D.negeriDariKod(parseInt(x.kod.replace('P.', ''), 10)), a: 0, w: 5, c: 0 }; });
const namaDun = {}; dun.fitur.forEach((f) => { namaDun[f.id] = f.nama; });
const duns = Object.values(demo.dun).filter((d) => kawasan.parlimen[d.parlimen]).sort((a, b) => skor(a.bumi) - skor(b.bumi) || a.kod.localeCompare(b.kod));
duns.forEach((d, i) => { kawasan.dun[d.kod] = { n: d.nama, m: d.bumi, r: i + 1, p: d.parlimen }; });
const dmCache = {};
function dmNegeri(ng) { if (!dmCache[ng]) { dmCache[ng] = rd('data/dm-' + ng + '.json'); } return dmCache[ng]; }
const senarai = []; let jumW = 0;
pl.slice().sort((a, b) => a.kod.localeCompare(b.kod)).forEach((x) => {
  const j = dmNegeri(String(x.negeri)), dmd = j.demografi || {}, kumpulan = {};
  j.fitur.filter((f) => f.parlimen === x.kod).forEach((f) => { const k = f.dun || '_'; (kumpulan[k] = kumpulan[k] || []).push(f); });
  Object.keys(kumpulan).sort().forEach((kd) => { kumpulan[kd].sort((a, b) => a.id.localeCompare(b.id)).forEach((f, i) => { const w = ((dmd[f.id] && dmd[f.id].pemilih) || 2000) * x.bumi / 100; jumW += w; senarai.push({ x, kd, f, i, w }); }); });
});
let skala = JUMLAH / jumW;
for (let n = 0; n < 40; n++) { const t = senarai.reduce((a, s) => a + Math.max(MIN, Math.round(s.w * skala)), 0); if (t <= JUMLAH) { break; } skala *= 1 - (t - JUMLAH) / t; }
const baris = ['ID,Nama Negeri,Nama Parlimen,Nama DUN,Nama Lokaliti,Jumlah Ahli,Lelaki,Perempuan,Bawah 40,Atas 40'], q = (s) => '"' + String(s || '').replace(/"/g, '""') + '"';
let jum = 0;
senarai.forEach((s) => {
  const no = parseInt(s.x.kod.replace('P.', ''), 10), noD = s.kd === '_' ? 0 : parseInt(s.kd.split('_N.')[1], 10);
  const ahli = Math.max(MIN, Math.round(s.w * skala)), lk = Math.round(ahli * 0.55), b40 = Math.round(ahli * 0.4), k = kawasan.parlimen[s.x.kod];
  k.a += ahli; k.c++; jum += ahli;
  baris.push([String(no).padStart(3, '0') + '/' + String(noD).padStart(3, '0') + '/' + String(s.i + 1).padStart(3, '0'), k.neg, q(s.x.nama), q(s.kd === '_' ? '' : (namaDun[s.kd] || '')), q(s.f.nama), ahli, lk, ahli - lk, b40, ahli - b40].join(','));
});
/* v14.38 (maklum balas baris 55, mockup dipersetujui): 4 Kawasan AMANAH Sarawak (kerusi Melayu-Melanau dalam pembahagian kerusi PH Sarawak, js/ph-sarawak.js).
   Ditambah selepas Kawasan lain supaya data sedia ada tidak berubah; ahli = pemilih DM x peratus Bumiputera x skala yang sama x 0.3 (AMANAH kecil di Sarawak). */
const SW_AMANAH = ['P.193', 'P.194', 'P.200', 'P.206'];
SW_AMANAH.forEach((kod, i) => {
  const x = demo.parlimen[kod]; if (!x) { return; }
  kawasan.parlimen[kod] = { n: x.nama, m: x.bumi, r: pl.length + i + 1, ng: SARAWAK, neg: 'Sarawak', a: 0, w: 5, c: 0 };
  Object.values(demo.dun).filter((d) => d.parlimen === kod).sort((a, b) => a.kod.localeCompare(b.kod)).forEach((d) => { kawasan.dun[d.kod] = { n: d.nama, m: d.bumi, r: duns.length + Object.keys(kawasan.dun).length + 1, p: kod }; });
  const j = dmNegeri(SARAWAK), dmd = j.demografi || {}, kumpulan = {};
  j.fitur.filter((f) => f.parlimen === kod).forEach((f) => { const k = f.dun || '_'; (kumpulan[k] = kumpulan[k] || []).push(f); });
  Object.keys(kumpulan).sort().forEach((kd) => { kumpulan[kd].sort((a, b) => a.id.localeCompare(b.id)).forEach((f, n) => {
    const no = parseInt(kod.replace('P.', ''), 10), noD = kd === '_' ? 0 : parseInt(kd.split('_N.')[1], 10), k = kawasan.parlimen[kod];
    const ahli = Math.max(MIN, Math.round(((dmd[f.id] && dmd[f.id].pemilih) || 2000) * x.bumi / 100 * skala * 0.3)), lk = Math.round(ahli * 0.55), b40 = Math.round(ahli * 0.4);
    k.a += ahli; k.c++; jum += ahli;
    baris.push([String(no).padStart(3, '0') + '/' + String(noD).padStart(3, '0') + '/' + String(n + 1).padStart(3, '0'), 'Sarawak', q(x.nama), q(kd === '_' ? '' : (namaDun[kd] || '')), q(f.nama), ahli, lk, ahli - lk, b40, ahli - b40].join(','));
  }); });
});
fs.writeFileSync(path.join(R, 'data', 'amanah-malaysia.csv'), baris.join('\n') + '\n');
fs.writeFileSync(path.join(R, 'js', 'amanah-data.js'), '/* Dijana oleh tools/build-amanah.js. Jangan sunting dengan tangan. Kawasan Amanah (andaian permainan): kawasan Parlimen Bumiputera 30% ke atas (bukan Sarawak) + 4 Kawasan Sarawak (v14.38); m = peratus Bumiputera, r = kedudukan kuota Amanah dalam PH, a = anggaran ahli, w = Wakil Konvensyen Nasional (Fasal 12.1(d)), c = Cawangan, neg = negeri. */\n' +
  '(function (r) { var d = ' + JSON.stringify(kawasan) + '; if (typeof module === \'object\' && module.exports) { module.exports = d; } r.MyPolitikAmanahData = d; })(typeof globalThis !== \'undefined\' ? globalThis : this);\n');
console.log('Kawasan', Object.keys(kawasan.parlimen).length, '· DUN', duns.length, '· Cawangan (DM)', senarai.length, '· ahli', jum);
