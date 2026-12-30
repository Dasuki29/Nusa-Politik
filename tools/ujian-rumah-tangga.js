#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-rumah-tangga.js   (v16.96–v16.97)
   Ujian pelayar (telefon): agama, isteri, perceraian, umur di iPad.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-rumah-tangga.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian rumah tangga dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|tidak|sudah|dalam|pada|atau|boleh|setiap|bulan|jawatan|perlu|pilih|menunggu|jawapan|sokongan|kerajaan|perubahan|tamat|mesyuarat|tindakan|pilihan|hilang|dipotong|teruskan)\\b';
function data(jn) {
  P.daftar({ umur: 45, jantina: 'L', nama: jn === 'cina' ? 'Tan Wei Ming' : 'Haziq bin Bakri' }); const th = S.loadPlayer().tahun, w = (n, t, h) => ({ nama: n, j: 'P', lahir: th - 38, tahun: t, latar: 'guru', h: h });
  P.tetap({ ap: 12, myr: 900000, reputasi: 70 });
  if (jn === 'cina') { P.tetap({ kaum: 'cina', keluarga: { kaum: 'cina', pasangan: w('Lim Mei Hua', th - 6, 70), anak: [], harmoni: 55 } }); }
  else { P.tetap({ keluarga: { kaum: 'melayu', pasangan: w('Siti binti Hassan', th - 9, 78), pasangan2: w('Aminah binti Yusof', th - 5, 70), pasangan3: w('Zaleha binti Omar', th - 1, 62), anak: [{ id: 'a1', nama: 'Abu bin Haziq', j: 'L', lahir: th - 6, minat: 10 }], harmoni: 70 } }); }
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; if (process.env.GELAP) { o.nusa_mod = 'gelap'; } return o;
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
  const kad = '[data-uj]', kel = async (k) => { await k.st(() => { NusaUI.gotoTab('profil'); NusaUI.subProfil('keluarga', true); }); await k.pg.waitForTimeout(700); await tanda(k); }, tanda = (k) => k.st(() => { const e = document.querySelector('[data-rtg]').closest('.kl-kad'); e.setAttribute('data-uj', '1'); let x = e; while (x) { if (x.tagName === 'DETAILS') { x.open = true; } x = x.parentElement; } }), ya = async (k) => { await k.st(() => { const b = document.querySelectorAll('#modal-kaki button'); b[b.length - 1].click(); }); await k.pg.waitForTimeout(500); await tanda(k); }, klik = async (k, q) => { await k.klik('[data-rtg="' + q + '"]'); };
  const k = await buka('islam'); await kel(k); await klik(k, 'buka:w0'); await tanda(k); await k.L('isteri', kad); await klik(k, 'giliran:adil'); await tanda(k); semak(await k.st(() => MyPolitikKeluarga.isteri(MyPolitikKeluarga.getK(MyPolitikSave.loadPlayer()))[0].h === 81), 'giliran'); await klik(k, 'cerai:0:syariah'); await k.L('modal', '#modal .modal'); await ya(k); semak(await k.st(() => !!MyPolitikSave.loadPlayer().keluarga.cerai), 'cerai difailkan'); await klik(k, 'baik'); await tanda(k); await k.L('cerai', kad);
  await k.st(() => { const S = MyPolitikSave, p = S.loadPlayer(), i = p.tahun * 12 + p.bulan + 3; S.applyEffects({}, { kiraTindakan: false, patch: { tahun: Math.floor((i - 1) / 12), bulan: (i - 1) % 12 + 1, ap: 12 } }); MyPolitikRumahTangga.prosesBulan(); NusaUI.render(); }); await tanda(k); await k.L('rujuk', kad); await klik(k, 'rujuk'); semak(await k.st(() => MyPolitikKeluarga.isteri(MyPolitikKeluarga.getK(MyPolitikSave.loadPlayer())).length) === 3, 'rujuk');
  const c = await buka('cina'); await kel(c); await klik(c, 'buka:w0'); await tanda(c); await c.L('sivil', kad); await klik(c, 'agama:kristian'); await ya(c); semak(await c.st(() => MyPolitikSave.loadPlayer().agama) === 'kristian', 'agama disimpan');
  await c.pg.setViewportSize({ width: 1024, height: 768 }); await c.pg.waitForTimeout(300); semak(await c.st(() => { const e = document.getElementById('hd-umur'), r = e.getBoundingClientRect(); return r.width > 0 && r.top < 768 && /4\d/.test(e.textContent); }), 'umur kelihatan pada iPad'); if (process.env.SKRIN) { await c.pg.screenshot({ path: process.env.SKRIN + 'ipad.png' }); }
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian rumah tangga lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
