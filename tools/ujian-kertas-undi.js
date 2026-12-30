#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-kertas-undi.js   (v16.74, baris 231)
   Ujian pelayar (telefon): kertas undi parti berbilang kerusi pantas, tanpa melukis semula seluruh halaman.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-kertas-undi.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Kertas Undi dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
function data() {
  P.daftar({ umur: 40, jantina: 'L' }); const K = g.MyPolitikCalendar; P.tetap({ tahun: 2026, bulan: 1, ap: 30, ip: 300 });
  P.tetap({ bulan: K.getTetingkap('cawangan', 1).mula }); const r = g.MyPolitikMeeting.mulaMesyuarat('cawangan'); if (!r.ok) { throw new Error(r.ralat); }
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const st = (f, a) => pg.evaluate(f, a), klik = async (q) => { await st((x) => { const b = document.querySelector(x); if (!b) { throw new Error('tiada ' + x); } b.click(); }, q); };
  await st(() => NusaUI.gotoTab('mesyuarat')); await pg.waitForTimeout(500); await klik('[data-act="ku-buka"]'); await pg.waitForTimeout(200);
  const n = await st(() => MyPolitikElection.kertasUndi('cawangan').map((h) => ({ k: h.kerusi, c: h.calon.length }))); const idx = n.findIndex((h) => h.k > 2); semak(idx >= 0, 'jawatan berbilang kerusi');
  await st(() => { document.querySelector('.ku').parentElement.__asal = true; const r = NusaUI.render; window.__r = 0; });
  for (let i = 0; i < idx; i++) { await klik('[data-act="ku-nav"][data-v="1"]'); }
  const T0 = await st((had) => { const t = performance.now(); for (let j = 0; j < had; j++) { document.querySelector('[data-act="ku-pilih"][data-v="' + j + '"]').click(); } return performance.now() - t; }, Math.min(n[idx].k, n[idx].c));
  const pilih = await st(() => document.querySelectorAll('.ku-calon.is-on').length); semak(pilih === Math.min(n[idx].k, n[idx].c), 'dipilih: ' + pilih);
  semak(await st(() => document.querySelector('.ku').parentElement.__asal === true), 'hanya kertas undi dilukis semula'); semak(T0 / pilih < 60, 'lambat: ' + Math.round(T0 / pilih) + ' ms setiap pilihan'); console.log('  masa setiap pilihan: ' + Math.round(T0 / pilih) + ' ms');
  if (n[idx].c > n[idx].k) { await klik('[data-act="ku-pilih"][data-v="' + n[idx].k + '"]'); semak(await st(() => document.querySelectorAll('.ku-calon.is-on').length) === n[idx].k, 'had'); }
  /* v16.79: prestasi calon, susunan, kad calon */
  semak(await st(() => document.querySelectorAll('.ku .ku-pr').length === document.querySelectorAll('.ku .ku-calon:not(.is-anda)').length), 'kecekapan dan kesetiaan setiap calon');
  const pil0 = await st(() => [...document.querySelectorAll('.ku-calon.is-on')].map((e) => e.getAttribute('data-v')).sort().join()); await klik('[data-act="ku-susun"][data-v="k"]'); semak(await st(() => { const n = [...document.querySelectorAll('.ku-calon:not(.is-anda) .ku-pr')].map((e) => Number((/\d+/.exec(e.textContent) || [0])[0])); return n.every((x, i) => !i || n[i - 1] >= x - 10); }), 'susun ikut kecekapan'); semak(await st(() => [...document.querySelectorAll('.ku-calon.is-on')].map((e) => e.getAttribute('data-v')).sort().join()) === pil0, 'pilihan kekal selepas disusun');
  await klik('[data-act="ku-info"]'); await pg.waitForSelector('#modal.is-open .ku-kad'); if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + 'ku-kad.png' }); }
  if (EN) { const b = await st(() => (document.querySelector('.ku').innerText + ' ' + document.querySelector('#modal').innerText).match(/\b(Kecekapan|Kesetiaan|Pengalaman|penggal|Dikenali|Tutup|Pilih|Susun|Asal)\b/g)); semak(!b, 'BM bocor: ' + b); }
  const sb = await st(() => document.querySelectorAll('.ku-calon.is-on').length); await pg.click('#modal.is-open .btn--gold'); await pg.waitForTimeout(300); semak(await st(() => document.querySelectorAll('.ku-calon.is-on').length) !== sb || n[idx].c > n[idx].k, 'pilih daripada kad');
  semak(await st(() => { const x = document.querySelector('.ku'); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }), 'susun atur');
  if (process.env.SKRIN) { await (await pg.$('.ku')).screenshot({ path: process.env.SKRIN + 'ku.png' }); }
  for (let i = idx; i < n.length; i++) { await klik('[data-act="ku-nav"][data-v="1"]'); } await klik('[data-act="ku-hantar"]'); await pg.waitForTimeout(400); semak(await st(() => !!MyPolitikElection.kertasDihantar('cawangan')), 'dihantar');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Kertas Undi lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
