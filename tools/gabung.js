#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/gabung.js   (v17.61)
   Menggabungkan skrip dashboard ke dalam js/gabung/NN.js supaya halaman memuat ~70 fail, bukan 407.
   Sumber SEBENAR kekal fail js/*.js; senarai dan susunannya dalam tools/skrip-dashboard.txt. JANGAN sunting js/gabung/ atau tag antara
   penanda GABUNG dalam dashboard.html dengan tangan. Modul baharu: tambah satu baris dalam tools/skrip-dashboard.txt.
   Fail yang turut dimuat oleh index.html kekal berasingan supaya tidak dimuat turun dua kali.
   Jalankan selepas menyunting js/, sebelum ujian pelayar dan tools/cincang.js. --semak: kod keluar 1 jika tidak terkini.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..'), HAD = 260000, B = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const senarai = B('tools/skrip-dashboard.txt').split('\n').map((x) => x.trim()).filter((x) => x && x[0] !== '#');
const indeks = new Set([...B('index.html').matchAll(/<script[^>]* src="(js\/[^"]+)"/g)].map((m) => m[1]));
const keluar = [], tag = []; let kini = [], saiz = 0;
function tutup() {
  if (!kini.length) { return; }
  if (kini.length === 1) { tag.push(kini[0]); kini = []; saiz = 0; return; }
  const n = 'js/gabung/' + kini[0].replace(/^js\//, '').replace(/\.js$/, '').replace(/\W+/g, '-') + '.js';   // nama ikut fail pertama: tambahan di tengah tidak menukar nama fail lain
  keluar.push([n, '/* Dijana oleh tools/gabung.js: jangan sunting. */\n' + kini.map((f) => '/* ' + f + ' */\n;' + B(f).replace(/^\uFEFF/, '').trim() + '\n').join('')]); tag.push(n); kini = []; saiz = 0;
}
senarai.forEach((f) => {
  if (indeks.has(f) || /^js\/(i18n|pwa)\.js$/.test(f)) { tutup(); tag.push(f); return; }
  const s = fs.statSync(path.join(ROOT, f)).size; if (saiz && saiz + s > HAD) { tutup(); } kini.push(f); saiz += s;
});
tutup();
const d0 = B('dashboard.html'), en = (d0.match(/<script src="js\/i18n\.js"( data-en="[^"]+")/) || [])[1] || '', a = '<!-- GABUNG:mula -->', z = '<!-- GABUNG:tamat -->';
const d1 = d0.slice(0, d0.indexOf(a) + a.length) + '\n' + tag.map((t) => '  <script src="' + t + '"' + (t === 'js/i18n.js' ? en : '') + '></script>').join('\n') + '\n  ' + d0.slice(d0.indexOf(z));
const sw0 = B('sw.js'), i = sw0.indexOf('var ASAS'), j = sw0.indexOf('];', i); let blok = sw0.slice(i, j);
const indeksPenuh = new Set([...indeks, ...(B('index.html').match(/data-en="([^"]+)"/) || ['', ''])[1].split(','), ...tag]);
const hasilTag = new Set(tag); const ada = (blok.match(/'[^'\n]+'/g) || []).map((q) => q.slice(1, -1));
const baki = ada.filter((u) => !/^js\/gabung\//.test(u) && !(senarai.includes(u) && !indeksPenuh.has(u))).concat(tag.filter((t) => !ada.includes(t) && !/^js\/gabung\//.test(t)), tag.filter((t) => /^js\/gabung\//.test(t)));
const unik = [...new Set(baki)]; const sw1 = sw0.slice(0, i) + 'var ASAS = [\n' + unik.map((u) => "  '" + u + "'").join(',\n') + '\n' + sw0.slice(j);
const DG = path.join(ROOT, 'js/gabung'), lama = fs.existsSync(DG) ? fs.readdirSync(DG).map((f) => 'js/gabung/' + f) : [];
const sama = d0 === d1 && sw0 === sw1 && lama.length === keluar.length && keluar.every(([n, t]) => fs.existsSync(path.join(ROOT, n)) && B(n) === t);
if (process.argv.includes('--semak')) { process.exit(sama ? 0 : 1); }
fs.mkdirSync(DG, { recursive: true }); lama.filter((n) => !keluar.some((k) => k[0] === n)).forEach((n) => fs.unlinkSync(path.join(ROOT, n)));
keluar.forEach(([n, t]) => fs.writeFileSync(path.join(ROOT, n), t)); fs.writeFileSync(path.join(ROOT, 'dashboard.html'), d1); fs.writeFileSync(path.join(ROOT, 'sw.js'), sw1);
console.log('Gabung: ' + senarai.length + ' skrip menjadi ' + tag.length + ' fail (' + keluar.length + ' gabungan). Precache ' + unik.length + '.');
