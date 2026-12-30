#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-usul-wakil.js   (v16.78, baris 242 dan 316)
   Ujian pelayar (telefon): kad Usul rakyat (Ahli Parlimen dan ADUN) dan ansuran dana rizab.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-usul-wakil.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Usul Wakil dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|tidak|sudah|dalam|pada|atau|boleh|setiap|bulan|jawatan|perlu|pilih|menunggu|jawapan|sokongan|kerajaan|perubahan|tamat|mesyuarat|tindakan|pilihan|hilang|dipotong|teruskan)\\b';
function data(j) {
  P.daftar({ umur: 45, jantina: 'L' }); const KB = g.MyPolitikKabinet, mb = j === 'mb';
  P.tetap({ tahun: 2030, bulan: j === 'MP' ? 7 : 9, ap: 12, ip: 300, myr: 1500000, reputasi: 60, kerusiNasional: { tahun: 2027, bulan: 2, jumlah: 222, majoriti: 112, parti: 70, rakan: 56, pembangkang: 96, kerajaan: true }, pru: Object.assign({}, g.MyPolitikPRU.getPRU(S.loadPlayer()), { aktif: null, tahunPRU: 2032, mulaIdx: 2027 * 12 + 2, krisisSudah: true, status: { jenis: mb ? 'ADUN' : j, kerusi: 'Uji', kerajaan: true, sejakTahun: 2027, sejakBulan: 2 } }) });
  if (mb) { P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'MENTERI_BESAR' }) }); const r = g.MyPolitikRizab.ambil('terus'); if (!r.ok) { throw new Error(r.ralat); } P.tetap({ myr: 1500000 }); }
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
  for (const jn of ['MP', 'ADUN']) {
    const k = await buka(jn); await k.st(() => NusaUI.gotoTab('dewan')); await k.pg.waitForTimeout(500); await k.L('usul-' + jn, '.uw-kad'); semak(await k.st(() => document.querySelectorAll('.uw-kad [data-uw^="u:"]').length) === 3, '3 usul'); await k.klik('.uw-kad [data-uw^="u:"]:nth-of-type(2)'); await k.klik('[data-uw="c:silang"]'); await k.st(() => { Math.random = () => 0; }); await k.klik('[data-uw="hantar"]');
    semak(await k.st(() => { const x = MyPolitikUsulWakil.ambil(MyPolitikSave.loadPlayer()); return x.sej.length === 1 && x.sej[0].lulus; }), 'usul lulus ' + jn); await k.L('selepas-' + jn, '.uw-kad'); await k.pg.close();
  }
  const m = await buka('mb'); await m.st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan', true); }); await m.pg.waitForTimeout(500); await m.L('rizab', '.rz-kad'); const b0 = await m.st(() => MyPolitikRizab.buktiRizab(MyPolitikSave.loadPlayer())); await m.klik('[data-rizab="pulang:0.5"]'); semak(await m.st(() => MyPolitikRizab.buktiRizab(MyPolitikSave.loadPlayer())) === b0 / 2, 'ansuran 50%'); await m.pg.close();
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Usul Wakil lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
