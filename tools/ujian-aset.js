#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-aset.js   (v17.05)
   Ujian pelayar (telefon): aset baharu: kategori, beli, peristiwa, gaya hidup dan pemegang amanah.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-aset.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian aset dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 50 }); P.tetap({ tahun: 2030, bulan: 5, ap: 10, myr: 300000, reputasi: 60 }); g.MyPolitikKabinet.lantikKanan('MENTERI_PENUH', 'Menteri Kesihatan'); const k = g.MyPolitikKabinet.getKabinet(S.loadPlayer()); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Kesihatan' });
  P.tetap({ kabinet: k, harta: { aset: { banglo: true, kopi: true, kereta: true, jet: true, jam: true }, nilai: { banglo: 1.06, jam: 1.1 }, terakhir: 2030 * 12 + 4, kerajaanDilihat: true, acara: { id: 'sesak', aset: 'kopi', i: 2030 * 12 + 5 } } });
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; if (process.env.GELAP) { o.nusa_mod = 'gelap'; } return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    sel = sel || '.pkt-kad'; const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|krisis|langkah|darurat|kemarahan|sebulan|penuh|katil|separa|mesyuarat|digantung|ditangguh|percuma|bertindak|tahap|bilion|dana|negeri|pilih|belanja|populariti|'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  const st = (f, a) => pg.evaluate(f, a), H = '#pf-harta, details[data-lipat="pf-harta"]', K = async (q) => { await st((x) => { const b = document.querySelector(x); if (!b || b.disabled) { throw new Error('tiada ' + x); } b.click(); }, q); await pg.waitForTimeout(400); }, buka = () => st(() => { const d = document.querySelector('details[data-lipat="pf-harta"]'); if (d) { d.open = true; d.id = 'uj'; } });
  await st(() => { NusaUI.gotoTab('profil'); NusaUI.subProfil('peribadi', true); }); await pg.waitForTimeout(800); await buka(); await K('[data-kw="tab"][data-id="aset"]').catch(() => {}); await buka(); await L('hartanah', '#uj');
  await K('[data-act="harta-acara"][data-id="cawangan"]'); semak(await st(() => !!MyPolitikSave.loadPlayer().harta.cawangan.kopi), 'cawangan'); await buka();
  for (const k of ['perniagaan', 'kenderaan', 'koleksi', 'media']) { await K('[data-act="harta-kat"][data-id="' + k + '"]'); await buka(); await L(k, '#uj'); if (k === 'koleksi') { await K('[data-act="harta-beli"][data-id="emas"]'); await buka(); semak(await st(() => !!MyPolitikSave.loadPlayer().harta.aset.emas), 'beli emas'); } }
  await K('[data-act="harta-amanah"][data-id="ya"]'); semak(await st(() => MyPolitikSave.loadPlayer().harta.amanah === true), 'amanah');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian aset lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
