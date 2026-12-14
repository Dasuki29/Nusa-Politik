#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/jalan-ujian.js   (v14.82)
   Menjalankan semua ujian: tools/ujian.js (unit), tools/semak-terjemahan.js, kemudian tools/ujian-*.js (pelayar) secara selari.
   Ujian yang gagal diulang sekali; lulus pada ulangan = "goyah" (dilaporkan, tidak menggagalkan).
   Guna: node tools/jalan-ujian.js [--selari=3] [--tapis=kata] [--tanpa-ulang]
   Output setiap ujian disimpan dalam /tmp/nusa-ujian/<nama>.txt.
   ========================================================================== */
'use strict';
const { spawn } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=')[1] : d; };
const SELARI = Math.max(1, parseInt(arg('selari', String(Math.min(3, Math.max(1, os.cpus().length + 1)))), 10)), TAPIS = arg('tapis', ''), ULANG = !process.argv.includes('--tanpa-ulang');
const DIR = path.join(__dirname), KELUAR = path.join(os.tmpdir(), 'nusa-ujian');
fs.mkdirSync(KELUAR, { recursive: true });
const BISING = /agent-proxy|accounts\.google|redirector|gvt1|If you need|If a host|Allowed domains|Use the Read|\[2m/;

function jalan(fail) {
  return new Promise((selesai) => {
    const t0 = Date.now(), out = fs.createWriteStream(path.join(KELUAR, path.basename(fail) + '.txt')), c = spawn(process.execPath, [path.join(DIR, fail)], { cwd: path.join(DIR, '..') });
    c.stdout.pipe(out, { end: false }); c.stderr.pipe(out, { end: false });
    c.on('close', (kod) => { out.end(); selesai({ fail: fail, kod: kod, s: Math.round((Date.now() - t0) / 1000) }); });
  });
}
function ringkas(fail) {
  try { return fs.readFileSync(path.join(KELUAR, path.basename(fail) + '.txt'), 'utf8').split('\n').filter((l) => l.trim() && !BISING.test(l)).slice(0, 6).map((l) => '      ' + l.slice(0, 220)).join('\n'); } catch (e) { return ''; }
}
async function kumpulan(senarai, n) {
  const hasil = [], baris = senarai.slice();
  async function pekerja() { while (baris.length) { const f = baris.shift(), r = await jalan(f); hasil.push(r); process.stdout.write(r.kod === 0 ? '.' : 'F'); } }
  await Promise.all(Array.from({ length: n }, pekerja));
  process.stdout.write('\n');
  return hasil;
}
(async () => {
  const t0 = Date.now();
  console.log('▶ Ujian unit + semakan terjemahan');
  const awal = await kumpulan(['ujian.js', 'semak-terjemahan.js'], 2);
  awal.forEach((r) => { if (r.kod !== 0) { console.log('  ✗ ' + r.fail + '\n' + ringkas(r.fail)); } });
  const pelayar = fs.readdirSync(DIR).filter((f) => /^ujian-.*\.js$/.test(f) && f !== 'ujian-bahasa.js' && (!TAPIS || f.indexOf(TAPIS) >= 0)).sort();
  console.log('▶ ' + pelayar.length + ' ujian pelayar (selari ' + SELARI + ')');
  let hasil = await kumpulan(pelayar, SELARI);
  let gagal = hasil.filter((r) => r.kod !== 0).map((r) => r.fail), goyah = [];
  if (gagal.length && ULANG) {
    gagal.forEach((f) => { try { fs.copyFileSync(path.join(KELUAR, f + '.txt'), path.join(KELUAR, f + '.gagal1.txt')); } catch (e) { /* abaikan */ } });   // simpan output kegagalan pertama
    console.log('▶ Ulang ' + gagal.length + ' ujian yang gagal: ' + gagal.join(', '));
    const ul = await kumpulan(gagal, Math.min(SELARI, gagal.length));
    goyah = ul.filter((r) => r.kod === 0).map((r) => r.fail); gagal = ul.filter((r) => r.kod !== 0).map((r) => r.fail);
    goyah.forEach((f) => console.log('  ~ ' + f + ' (kegagalan pertama, /tmp/nusa-ujian/' + f + '.gagal1.txt):\n' + ringkas(f + '.gagal1')));
  }
  const lambat = hasil.slice().sort((a, b) => b.s - a.s).slice(0, 5).map((r) => r.fail.replace(/^ujian-|\.js$/g, '') + ' ' + r.s + 's').join(', ');
  console.log('\n══ Ringkasan (' + Math.round((Date.now() - t0) / 1000) + ' s) ══');
  console.log('Unit & terjemahan: ' + (awal.every((r) => r.kod === 0) ? 'lulus' : 'GAGAL'));
  console.log('Pelayar: ' + (pelayar.length - gagal.length) + '/' + pelayar.length + ' lulus' + (goyah.length ? ' (goyah, lulus pada ulangan: ' + goyah.join(', ') + ')' : ''));
  console.log('Paling lambat: ' + lambat);
  gagal.forEach((f) => console.log('  ✗ ' + f + '\n' + ringkas(f)));
  console.log('Output: ' + KELUAR);
  process.exit(gagal.length || awal.some((r) => r.kod !== 0) ? 1 : 0);
})();
