#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/semak-terjemahan.js   (v14.82)
   Semakan statik kamus terjemahan BM → EN (js/translations*.js). Gagal jika ada isu BAHARU berbanding senarai asas
   tools/terjemahan-asas.json:
     1. Templat lemah: bermula dengan {pemegang tempat} dan bahagian tetap kurang daripada 4 huruf, cth. "{x}: {n}", "{a} · {b}", "{n} AP".
        Templat begini memintas teks yang sepatutnya dipecah ikut segmen (" · ", ": ", ", ") dan menyebabkan BM bocor (v14.79).
     2. Pemegang tempat tidak sepadan: {x} dalam BM tiada dalam EN, atau sebaliknya.
     3. Kunci BM pendua dengan terjemahan EN berbeza (hanya yang pertama digunakan).
   Guna: node tools/semak-terjemahan.js            → semak (kod keluar 1 jika ada isu baharu)
         node tools/semak-terjemahan.js --kemaskini → tulis semula senarai asas (hanya selepas semakan manual)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const AKAR = path.join(__dirname, '..'), ASAS = path.join(__dirname, 'terjemahan-asas.json');
const FAIL = ['translations-ui', 'translations-data', 'translations-parti', 'translations-acara', 'translations-perlembagaan', 'translations-pindah', 'translations-baharu'];
const HURUF_MIN = 4;

function kumpul() {
  const baris = [], ctx = { console: console };
  ctx.window = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(AKAR, 'js/translations.js'), 'utf8'), ctx, { filename: 'translations.js' });
  const T = ctx.MyPolitikTranslations; if (!T || !T.tambah) { throw new Error('MyPolitikTranslations tidak dimuat'); }
  const asal = T.tambah; T.tambah = function (b, i) { (b || []).forEach((r, n) => baris.push({ bm: r[0], en: r[1], fail: ctx.__fail, n: n })); return asal.call(T, b, i); };
  FAIL.forEach((f) => { ctx.__fail = f; vm.runInContext(fs.readFileSync(path.join(AKAR, 'js/' + f + '.js'), 'utf8'), ctx, { filename: f + '.js' }); });
  return baris;
}
function pemegang(s) { return (String(s).match(/\{\w+\}/g) || []).sort(); }
function huruf(s) { return (String(s).replace(/\{\w+\}/g, '').match(/[A-Za-zÀ-ÿ]/g) || []).length; }
function semak() {
  const baris = kumpul(), isu = { lemah: [], pemegang: [], konflik: [] }, lihat = {};
  baris.forEach((r) => {
    if (typeof r.bm !== 'string' || typeof r.en !== 'string') { return; }
    if (/\{\w+\}/.test(r.bm)) {
      if (r.bm.charAt(0) === '{' && huruf(r.bm) < HURUF_MIN) { isu.lemah.push(r.bm); }   // bermula dengan pemegang tempat: padan teks apa sahaja
      const a = pemegang(r.bm), b = pemegang(r.en);
      if (a.join() !== Array.from(new Set(b)).sort().join() && Array.from(new Set(a)).join() !== Array.from(new Set(b)).sort().join()) { isu.pemegang.push(r.bm + ' → ' + r.en); }
    }
    if (lihat[r.bm] !== undefined && lihat[r.bm] !== r.en) { isu.konflik.push(r.bm); } else if (lihat[r.bm] === undefined) { lihat[r.bm] = r.en; }
  });
  Object.keys(isu).forEach((k) => { isu[k] = Array.from(new Set(isu[k])).sort(); });
  return { bilBaris: baris.length, isu: isu };
}
function banding(h, asas) {
  const baharu = {};
  Object.keys(h.isu).forEach((k) => { const a = new Set((asas && asas[k]) || []); baharu[k] = h.isu[k].filter((x) => !a.has(x)); });
  return baharu;
}
module.exports = { semak: semak, banding: banding, ASAS: ASAS };

if (require.main === module) {
  const h = semak();
  if (process.argv.includes('--kemaskini')) { fs.writeFileSync(ASAS, JSON.stringify(h.isu, null, 1) + '\n'); console.log('Senarai asas dikemas kini: ' + Object.keys(h.isu).map((k) => k + ' ' + h.isu[k].length).join(', ')); process.exit(0); }
  const asas = fs.existsSync(ASAS) ? JSON.parse(fs.readFileSync(ASAS, 'utf8')) : {}, b = banding(h, asas), bil = Object.keys(b).reduce((s, k) => s + b[k].length, 0);
  console.log(h.bilBaris + ' baris kamus. Isu sedia ada (asas): ' + Object.keys(h.isu).map((k) => k + ' ' + h.isu[k].length).join(', ') + '.');
  if (bil) {
    console.log('ISU BAHARU:');
    if (b.lemah.length) { console.log(' Templat lemah (< ' + HURUF_MIN + ' huruf tetap; guna ayat penuh):'); b.lemah.forEach((x) => console.log('   ' + x)); }
    if (b.pemegang.length) { console.log(' Pemegang tempat tidak sepadan:'); b.pemegang.forEach((x) => console.log('   ' + x)); }
    if (b.konflik.length) { console.log(' Kunci BM pendua dengan EN berbeza:'); b.konflik.forEach((x) => console.log('   ' + x)); }
    process.exit(1);
  }
  console.log('Tiada isu baharu.');
}
