#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/cincang.js   (v17.58)
   Menulis CAP (cincangan kandungan setiap fail dalam ASAS) ke dalam sw.js supaya pemain memuat turun hanya fail yang berubah.
   Jalankan selepas semua perubahan lain, sebelum komit. --semak: kod keluar 1 jika CAP tidak terkini (digunakan oleh tools/ujian.js).
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto'), ROOT = path.join(__dirname, '..'), F = path.join(ROOT, 'sw.js');
function kira(s) { const a = s.slice(s.indexOf('var ASAS'), s.indexOf('];', s.indexOf('var ASAS'))), o = {}; (a.match(/'[^'\n]+'/g) || []).forEach((q) => { const u = q.slice(1, -1), f = path.join(ROOT, u); if (fs.existsSync(f) && fs.statSync(f).isFile()) { o[u] = crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 8); } }); return o; }
function baris(s) { return 'CAP = ' + JSON.stringify(kira(s)) + ';/*CAP*/'; }
const s = fs.readFileSync(F, 'utf8'), b = s.replace(/CAP = \{[^}]*\};\/\*CAP\*\//, () => baris(s));
if (process.argv.includes('--semak')) { process.exit(s === b ? 0 : 1); }
fs.writeFileSync(F, b); console.log('CAP: ' + Object.keys(kira(s)).length + ' fail.');
