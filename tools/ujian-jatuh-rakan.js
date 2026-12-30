#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-jatuh-rakan.js   (v16.68)
   Ujian pelayar (Playwright): jatuhkan parti rakan (baris 190): sasaran, kempen, terbongkar, usul singkir, keputusan;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian jatuhkan rakan v16.68 dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = []; const semak = (ok, msg) => { if (!ok) { gagal.push(msg); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|perwakilan|tiada|perlu|pilih|jelajah|dana|lantikan|kedekatan|keahlian|sumbangan)\b/i;
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox'] } : {});
  const pg = await (await br.newContext({ viewport: { width: 420, height: 900 } })).newPage();
  const ralat = []; pg.on('pageerror', (e) => ralat.push(e.message));
  await pg.route('**/*', (rt) => { if (rt.request().url().startsWith(base)) { rt.continue(); } else { rt.abort(); } });
  await pg.goto(base + '/index.html'); await pg.waitForTimeout(1200);
  await pg.click('[data-gab=PH]'); await pg.waitForTimeout(300); await pg.click('[data-parti=PKR]'); await pg.waitForTimeout(3500);
   await pg.selectOption('#s-negeri', { label: 'Selangor' }); await pg.waitForTimeout(600);
  await pg.selectOption('#s-bahagian', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-dun', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-cawangan', { index: 1 }); await pg.waitForTimeout(300);
  await pg.fill('#f-nama', 'Ahmad Uji'); await pg.fill('#f-umur', '30'); await pg.check('input[name=jantina][value=L]').catch(() => pg.check('input[name=jantina] >> nth=0'));
  await pg.waitForTimeout(300); await pg.click('#btn-submit'); await pg.waitForTimeout(3500);
  semak(/dashboard\.html/.test(pg.url()), 'beralih ke dashboard');
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  const BOCOR = async (sel) => pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t)) { out.push(t); } } }); return out; }, [BM.source, sel]);
  const bocor = async () => pg.evaluate((src) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll('#modal, #panel-pilihanraya').forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && n.parentElement && n.parentElement.offsetParent !== null) { out.push(t); } } }); return out; }, BM.source);
  const bocorK = async (sel) => pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !(n.parentElement && n.parentElement.closest('[data-i18n-skip]'))) { out.push(t.slice(0, 120)); } } }); return out; }, [BM.source, sel]);
  const SKIP = '.toast-stack,.toast,[class*=toast]{display:none!important}';
  await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' });
  const EN = process.env.EN === '1', sk = async (n, sel) => { if (process.env.SKRIN) { await pg.addStyleTag({ content: SKIP }); await (sel ? pg.locator(sel).first() : pg).screenshot({ path: process.env.SKRIN + n + '.png' }); } };
  const tutup = async () => { for (let i = 0; i < 6 && await pg.$('#modal.is-open'); i++) { await pg.keyboard.press('Escape'); await pg.waitForTimeout(350); } };
  const tab = async (t, sub, act) => { await pg.evaluate((x) => { const b = document.querySelector('#tab-' + x); if (b) { b.click(); } }, t); await pg.waitForTimeout(350); if (sub) { await pg.evaluate(([a, s]) => { const b = document.querySelector('[data-act="' + a + '"][data-v="' + s + '"]'); if (b) { b.click(); } }, [act, sub]); await pg.waitForTimeout(350); } };
  const bersih = async (sel, n) => { if (EN) { await pg.waitForTimeout(350); const b = await bocorK(sel); semak(!b.length, 'BM bocor ' + n + ': ' + [...new Set(b)].join(' ; ')); } };
  const set = async (l, mu) => { await pg.evaluate(([l, m]) => { const S = MyPolitikSave, p = S.loadPlayer(); S.applyEffects({}, { kiraTindakan: false, patch: Object.assign({ ap: 12, ip: 700, myr: 50000, muda: Object.assign(MyPolitikMuda.keadaan(p), m || {}) }, l || {}) }); NusaUI.render(); }, [l, mu]); await pg.waitForTimeout(350); };
  const jaw = async (k) => { await pg.evaluate((k) => { const S = MyPolitikSave, J = MyPolitikJawatan; S.applyEffects({}, { kiraTindakan: false, patch: J.terapkan(S.loadPlayer(), J.cariDef(k), true) }); NusaUI.render(); }, k); await pg.waitForTimeout(300); };
  if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(900); }
  if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(900); }
  await pg.waitForTimeout(3000); await tutup();
  const ubah = (f, v) => pg.evaluate(([src, v]) => { const S = MyPolitikSave, p = S.loadPlayer(); (new Function('p', 'v', src))(p, v); S.savePlayer(p); NusaUI.render(); document.querySelectorAll('.jr-kad').forEach((d) => { d.open = true; }); }, [f, v]);
  await ubah("Object.assign(p,{tahun:2030,bulan:1,ap:20,reputasi:50,jawatan:'Presiden',jawatanList:[{kod:'presiden',jawatan:'Presiden',peringkat:'pusat',kumpulan:'utama',sayap:null,pangkat:12,tahun:2030}],kerusiNasional:{tahun:2028,bulan:5,parti:78,rakan:50,bebas:4,pembangkang:90,kerajaan:true,ubah:{PH:0,PN:0}}}); const q=MyPolitikPRU.getPRU(p); q.tahunPRU=2033; q.bulanPRU=5; q.hubunganGabungan=60; p.pru=q;");
  await pg.evaluate(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('parti'); }); await pg.waitForTimeout(700); await tutup(); const buka = () => pg.evaluate(() => document.querySelectorAll('.jr-kad').forEach((d) => { d.open = true; })); const sj = async (n) => { await buka(); await bersih('.jr-kad', n); if (process.env.SKRIN) { await pg.locator('.jr-kad').screenshot({ path: process.env.SKRIN + n + '.png' }); } };
  const kl = async (a, r) => { await pg.evaluate(([a, r]) => { if (r !== undefined) { Math.random = () => r; } const b = document.querySelector('[data-jr="' + a + '"]'); if (!b || b.disabled) { throw new Error('butang ' + a); } b.click(); }, [a, r]); await pg.waitForTimeout(500); }; const x = () => pg.evaluate(() => MyPolitikSave.loadPlayer().jr);
  await sj('sasaran'); await kl('pilih:DAP'); await kl('mula:singkir'); semak((await x()).fasa === 'kempen', 'kempen bermula'); await sj('kempen'); await kl('langkah:pikat', 0); await sj('bongkar'); await kl('jawab:teruskan', 0.5); await ubah('p.bulan=2'); await kl('langkah:pikat', 0.99); await ubah('p.bulan=3'); await kl('langkah:pikat', 0.99); semak((await x()).fasa === 'undi', 'fasa undi'); await kl('janji:AMANAH'); await sj('undi');
  semak(await pg.evaluate(() => document.querySelector('.jr-kad').scrollWidth <= innerWidth), 'muat skrin'); await kl('bentang', 0.05); await pg.waitForSelector('#modal.is-open'); await bersih('#modal', 'sahkan'); await pg.click('#modal-kaki .btn--primary'); await pg.waitForTimeout(700); await bersih('#modal', 'keputusan'); await sk('keputusan'); await pg.click('#modal-kaki .btn--primary').catch(() => {}); await pg.waitForTimeout(700); await tutup();
  semak((await x()).hasil === 'singkir' && await pg.evaluate(() => MyPolitikSave.loadPlayer().kerusiNasional.kerajaan === false), 'disingkir, kerajaan tumbang'); await pg.evaluate(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('parti'); }); await pg.waitForTimeout(400); await sj('tamat');
  if (EN) { const o = await pg.evaluate((src) => ['Langkah 1 berjaya. Kekuatan mereka -10.', 'Kekuatan mereka -10. Usul singkir boleh dibentang.', 'Kekuatan mereka -8. Kuota kerusi mereka berpindah kepada parti anda. Hubungan gabungan -10.', 'Anda meminta maaf dan menghentikan kempen. Hubungan gabungan +7, Reputasi -3.', 'Tiada siapa percaya. Kempen dihentikan. Hubungan gabungan -10, Reputasi -3.', 'Anda mengaku dan meneruskan kempen. Akar Umbi +4, Hubungan gabungan -25.', 'Usul gagal. Hubungan gabungan -15, Reputasi -3.', 'Sokongan tambahan: +3 kerusi.', 'Kempen anda terbongkar! Hubungan gabungan -15, Reputasi -4.'].map((m) => MyPolitikI18n.terjemah(m) || m).filter((m) => new RegExp(src, 'i').test(m) || /Hubungan|Kempen|Reputasi|kerusi/.test(m)), BM.source); semak(!o.length, 'mesej BM: ' + o.join(' | ')); }
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian jatuhkan rakan v16.68.');
})().catch((e) => { console.error(String(e).slice(0, 300)); process.exit(1); });
