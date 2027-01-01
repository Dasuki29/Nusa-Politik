#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-prk81.js   (v14.81)
   Ujian pelayar (Playwright): PRK dengan ciri v14.78: Hari Penamaan, tindakan khas, hari mengundi, keputusan (kiraan langsung), penyata; EN tanpa BM bocor.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian PRK v14.81 dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = []; const semak = (ok, msg) => { if (!ok) { gagal.push(msg); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|perwakilan|kerusi|tiada|perlu|pilih|jelajah|dana|lantikan|kedekatan|keahlian|sumbangan)\b/i;
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox'] } : {});
  const pg = await (await br.newContext({ viewport: { width: 420, height: 900 } })).newPage();
  const ralat = []; pg.on('pageerror', (e) => ralat.push(e.message));
  await pg.route('**/*', (rt) => { if (rt.request().url().startsWith(base)) { rt.continue(); } else { rt.abort(); } });
  await pg.goto(base + '/index.html'); await pg.waitForTimeout(1200);
  await pg.click('text=Permainan baharu'); await pg.waitForTimeout(1000);
  await pg.selectOption('#s-parti', 'UMNO').catch(() => {}); await pg.waitForTimeout(3000);
  await pg.selectOption('#s-negeri', { index: 1 }); await pg.waitForTimeout(600);
  await pg.selectOption('#s-bahagian', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-dun', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-cawangan', { index: 1 }); await pg.waitForTimeout(300);
  await pg.fill('#f-nama', 'Ahmad Uji'); await pg.fill('#f-umur', '45'); await pg.check('input[name=jantina][value=L]').catch(() => pg.check('input[name=jantina] >> nth=0'));
  await pg.waitForTimeout(300); await pg.click('#btn-submit'); await pg.waitForTimeout(3500);
  semak(/dashboard\.html/.test(pg.url()), 'beralih ke dashboard');
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  const BOCOR = async (sel) => pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t)) { out.push(t); } } }); return out; }, [BM.source, sel]);
  const bocor = async () => pg.evaluate((src) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll('#modal, #panel-pilihanraya').forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && n.parentElement && n.parentElement.offsetParent !== null) { out.push(t); } } }); return out; }, BM.source);
  const bocorK = async (sel) => pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !(n.parentElement && n.parentElement.closest('[data-i18n-skip]'))) { out.push(t.slice(0, 120)); } } }); return out; }, [BM.source, sel]);
  const SKIP = '.toast-stack,.toast,[class*=toast]{display:none!important}';
  await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' });
  const ok0 = await pg.evaluate(() => {
    const S = MyPolitikSave, PK = MyPolitikPRK, KC = { kod: 'ajk_cawangan', jawatan: 'AJK Cawangan', peringkat: 'cawangan', kumpulan: 'utama', sayap: null, pangkat: 2, tahun: 2026 };
    S.applyEffects({}, { kiraTindakan: false, patch: { ip: 400, reputasi: 60, myr: 60000, ap: 10, jawatan: 'AJK Cawangan', jawatanList: [KC] } });
    if (!PK.triggerByElection({ paksa: true, jenis: 'DUN', rng: () => 0.3 }).ok) { return 'trigger'; }
    const m = PK.mohonCalon({ rng: () => 0.01 }); if (!m.diluluskan) { return 'mohon'; }
    const r = PK.byElectionCampaign(20000); if (!r.ok) { return r.ralat; }
    NusaUI.render(); return 'ok';
  });
  semak(ok0 === 'ok', 'sedia PRK: ' + ok0);
  await pg.evaluate(() => { const t = document.querySelector('[data-tab="pilihanraya"]'); if (t) { t.click(); } }); await pg.waitForTimeout(700);
  let kad = await pg.evaluate(() => { const s = [...document.querySelectorAll('.pru-kempen')].find((x) => /Kempen Kilat PRK/.test(x.textContent)); return s ? s.textContent : ''; });
  semak(/Hari Penamaan Calon/.test(kad) && /Tindakan khas kempen/.test(kad) && /Perbelanjaan kempen/.test(kad), 'panel v14.81 dalam kad PRK (' + kad.slice(0, 200) + ')');
  if (process.env.SKRIN) { await pg.addStyleTag({ content: SKIP }); const el = await pg.evaluateHandle(() => [...document.querySelectorAll('.pru-kempen')].find((x) => /Kempen Kilat PRK/.test(x.textContent))); await el.asElement().screenshot({ path: process.env.SKRIN }).catch(() => {}); }
  await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(800);
  let b = await bocorK('.pru-kempen .v78'); semak(b.length === 0, 'EN: BM bocor (panel PRK):\n    ' + b.slice(0, 20).join('\n    '));
  await pg.evaluate(() => { window.__sr = []; ['penamaan', 'detik'].forEach((n) => { NusaSiaran[n] = (...a) => { window.__sr.push([n, a]); return Promise.resolve(false); }; }); }); await pg.click('[data-pru="prk78"][data-act="penamaan:sederhana"]'); await pg.waitForTimeout(500);
  semak(await pg.evaluate(() => MyPolitikPRK.getPRK(MyPolitikSave.loadPlayer()).aktif.penamaan === 'sederhana'), 'penamaan PRK');
  await pg.evaluate(() => { const S = MyPolitikSave, PK = MyPolitikPRK, prk = PK.getPRK(S.loadPlayer()); prk.aktif.hari = 7; prk.aktif.hariBaki = 0; S.applyEffects({}, { kiraTindakan: false, patch: { prk } }); NusaUI.render(); });
  await pg.waitForTimeout(500);
  await pg.click('[data-pru="prk-selesai"]'); await pg.waitForTimeout(600);
  b = await bocorK('#modal'); semak(b.length === 0, 'EN: BM bocor (hari mengundi PRK):\n    ' + b.slice(0, 20).join('\n    '));
  await pg.click('#modal [data-pilih="biasa"]'); await pg.waitForTimeout(900);
  semak(!!(await pg.$('#modal .v78-tick')), 'kiraan langsung dalam keputusan PRK');
  semak(await pg.evaluate(() => window.__sr.length === 2 && window.__sr[0][0] === 'penamaan' && !!window.__sr[0][1][1] && window.__sr[1][0] === 'detik' && typeof window.__sr[1][1][0].beza === 'number' && !!window.__sr[1][1][0].tempat), 'v17.51: babak penamaan dan detik dipanggil: ' + await pg.evaluate(() => JSON.stringify(window.__sr)));
  b = await bocorK('#modal'); semak(b.length === 0, 'EN: BM bocor (keputusan PRK):\n    ' + b.slice(0, 20).join('\n    '));
  await pg.evaluate(() => MyPolitikI18n.setLanguage('MS')); await pg.waitForTimeout(400);
  await pg.click('#modal-kaki button >> nth=0'); await pg.waitForTimeout(600);
  semak(await pg.evaluate(() => !!MyPolitikPRU.ringkasan(MyPolitikSave.loadPlayer()).penyata), 'penyata selepas PRK');
  semak(ralat.length === 0, 'ralat JS: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Ujian PRK v14.81 lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
