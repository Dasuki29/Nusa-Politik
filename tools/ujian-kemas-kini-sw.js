#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-kemas-kini-sw.js   (v17.58)
   Kemas kini versi memuat turun hanya fail yang berubah (sw.js CAP), dan kandungan cache baharu betul.
   ========================================================================== */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http'), { execSync } = require('child_process');
let PW; try { PW = require('playwright'); } catch (e) { PW = require(execSync('npm root -g').toString().trim() + '/playwright'); }
const AKAR = path.join(__dirname, '..'), T = fs.mkdtempSync(path.join(os.tmpdir(), 'nusa-sw-'));
const M = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
let gagal = 0; const semak = (n, ok, x) => { console.log((ok ? '  ✓ ' : '  ✗ ') + n + (ok ? '' : ' ' + (x || ''))); if (!ok) { gagal++; } };
(async () => {
  // salinan ringan: semua fail ASAS
  const sw0 = fs.readFileSync(path.join(AKAR, 'sw.js'), 'utf8'), ASAS = eval(sw0.match(/var ASAS = (\[[\s\S]*?\]);/)[1]);
  ASAS.concat(['sw.js', 'tools/cincang.js']).forEach((u) => { const a = path.join(AKAR, u), b = path.join(T, u); if (!fs.existsSync(a)) { return; } fs.mkdirSync(path.dirname(b), { recursive: true }); fs.copyFileSync(a, b); });
  fs.writeFileSync(path.join(T, 'kosong.html'), '<!doctype html><title>x</title>');
  let kira = {};
  const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]).slice(1), f = path.join(T, u); if (!fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end(); } kira[u] = (kira[u] || 0) + 1; r.writeHead(200, { 'Content-Type': M[path.extname(f)] || 'application/octet-stream', 'Cache-Control': /sw\.js$/.test(u) ? 'no-cache' : 'max-age=600' }); fs.createReadStream(f).pipe(r); });
  await new Promise((r) => srv.listen(0, r));
  const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch({ args: ['--no-sandbox'] }), pg = await (await br.newContext()).newPage();
  const versi = () => pg.evaluate(async () => caches.keys());
  const tunggu = async (v) => { for (let i = 0; i < 300; i++) { const ok = await pg.evaluate(async (v) => { const k = await caches.keys(); return k.length === 1 && k[0] === v && !!(await (await caches.open(v)).match('__cap.json')); }, v); if (ok) { return; } await new Promise((r) => setTimeout(r, 300)); } throw new Error('tamat masa ' + v); };
  const v1 = sw0.match(/VERSI = '([^']+)'/)[1];
  await pg.goto(base + '/kosong.html'); await pg.evaluate(() => navigator.serviceWorker.register('sw.js')); await tunggu(v1);
  const penuh = Object.keys(kira).length; semak('pemasangan pertama memuat semua fail (' + penuh + ')', penuh >= ASAS.length * 0.98);
  // versi baharu: satu skrip berubah
  fs.appendFileSync(path.join(T, 'js/gabung/jawatan.js'), '\n/* ujian-baharu */\n');
  fs.writeFileSync(path.join(T, 'sw.js'), sw0.replace(v1, 'nusa-v99.99')); execSync('node tools/cincang.js', { cwd: T }); kira = {};
  await pg.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); await r.update(); }); await tunggu('nusa-v99.99');
  const u2 = Object.keys(kira).filter((u) => u !== 'sw.js' && u !== 'kosong.html'); semak('kemas kini memuat hanya fail yang berubah', u2.length === 1 && u2[0] === 'js/gabung/jawatan.js', JSON.stringify(u2).slice(0, 200));
  const z = await pg.evaluate(async () => { const c = await caches.open('nusa-v99.99'), k = await c.keys(), t = await (await c.match('js/gabung/jawatan.js')).text(); return { n: k.length, baru: t.includes('ujian-baharu') }; });
  semak('kandungan baharu disimpan walaupun cache HTTP masih menyimpan yang lama', z.baru); semak('cache baharu lengkap (' + z.n + ')', z.n >= ASAS.length * 0.98); semak('cache lama dibuang', (await versi()).length === 1);
  await br.close(); srv.close(); fs.rmSync(T, { recursive: true, force: true });
  console.log(gagal ? 'GAGAL ' + gagal : 'LULUS'); process.exit(gagal ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
