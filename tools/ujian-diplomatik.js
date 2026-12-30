#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-diplomatik.js   (v16.88, baris 331)
   Ujian pelayar (telefon): kad dunia, soal di Dewan, rapor lima ukuran.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-diplomatik.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Diplomatik dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|tidak|sudah|dalam|pada|atau|boleh|setiap|bulan|jawatan|perlu|pilih|menunggu|jawapan|sokongan|kerajaan|perubahan|tamat|mesyuarat|tindakan|pilihan|hilang|dipotong|teruskan)\\b';
function data() {
  P.daftar({ umur: 45, jantina: 'L', nama: 'Ahmad bin Uji' }); const R = g.MyPolitikPRU, D = g.MyPolitikDiplomatik;
  P.tetap({ tahun: 2031, bulan: 9, ap: 12, ip: 500, reputasi: 70, pru: Object.assign({}, R.getPRU(S.loadPlayer()), { aktif: null, status: { jenis: 'MP', kerusi: 'Uji', kerajaan: false, sejakTahun: 2027, sejakBulan: 2 }, tahunPRU: 2032, bulanPRU: 9 }), kerusiNasional: { tahun: 2027, bulan: 2, parti: 20, rakan: 0, pembangkang: 200, bebas: 2, kerajaan: false } });
  D.prosesBulan({ rng: () => 0.1 }); const m = S.loadPlayer().kln; m.diplomaticStanding = 33; m.hubungan.barat = 22; P.tetap({ kln: m }); g.MyPolitikRapor.prosesBulan({ rng: () => 0.5 });
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const buka = async (jn) => {
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data(jn)); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 70)); } } return o; }, [BM, sel]); semak(!b.length, 'BM bocor (' + n + '): ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  return { pg: pg, L: L, st: (f, a) => pg.evaluate(f, a), klik: async (q) => { await pg.evaluate((x) => { const b = document.querySelector(x); if (!b || b.disabled) { throw new Error('tiada/dikunci ' + x); } b.click(); }, q); await pg.waitForTimeout(350); }, X: () => pg.evaluate(() => MyPolitikPembubaran.ambil(MyPolitikSave.loadPlayer())) }; };
  const parti = async (k) => { await k.st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('parti', true); }); await k.pg.waitForTimeout(900); }, butang = async (k) => { await k.st(() => { const b = document.querySelectorAll('#modal-kaki button'); b[b.length - 1].click(); }); await k.pg.waitForTimeout(600); };
  const k = await buka(); await k.st(() => NusaUI.gotoTab('peta')); await k.pg.waitForTimeout(700); await k.st(() => document.querySelectorAll('#kad-dunia details').forEach((x) => { x.open = true; })); await k.L('dunia', '#kad-dunia');
  await k.klik('[data-dpl="soal"]'); semak(await k.st(() => { const p = MyPolitikSave.loadPlayer(); return p.dunia.soal > 0 && p.ap === 10; }), 'soal'); await k.L('selepas', '#kad-dunia'); semak(await k.st(() => document.querySelectorAll('#kad-dunia').length) === 1, 'satu kad');
  await k.st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan', true); }); await k.pg.waitForTimeout(700); await k.st(() => { let e = document.querySelector('.um-rapor'); while (e) { if (e.tagName === 'DETAILS') { e.open = true; } e = e.parentElement; } }); await k.L('rapor', '.um-rapor'); semak(/Diplomati/.test(await k.st(() => document.querySelector('.um-rapor').innerText)), 'ukuran kelima');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Diplomatik lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
