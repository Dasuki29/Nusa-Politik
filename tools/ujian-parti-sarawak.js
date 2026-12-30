#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-parti-sarawak.js   (v16.71)
   Ujian pelayar (Playwright): PRN Sarawak: tumpuan, rundingan parti kecil, Premier;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian parti sendiri di Sarawak v16.71 dilangkau.'); process.exit(0); }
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
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(), l = []; for (let i = 192; i <= 222; i++) { l.push('P.' + i); }
    Object.assign(p, { parti: 'PSENDIRI', negeri: 'Sarawak', bahagian: 'Petra Jaya', dun: 'Tupong', kod: { negeri: '13', parlimen: '194', dun: '7' }, tahun: 2031, bulan: 8, ap: 20, myr: 90000, ip: 900, reputasi: 70, etika: null, kabinet: null, jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', sayap: null, pangkat: 12, tahun: 2030 }],
      partiSendiri: { status: 'aktif', nm: 'Parti Suara Bumi', sk: 'SUBU', b: 0, i: 0, w1: 0, w2: 0, a: 4, pl: { t: 1, c: 0, h: 1 }, pj: [], mula: { tahun: 2030, bulan: 1 }, kekuatan: 90, ahli: 9000, bahagian: l.slice(0, 29), pusat: {}, warna: '#C8102E' },
      kerusiNasional: { tahun: 2031, bulan: 6, parti: 9, rakan: 0, bebas: 6, pembangkang: 207, kerajaan: false, dun: { jumlah: 82, kerajaan: 3, bebas: 1, pembangkang: 78, negeri: 'Sarawak' } } });
    const q = MyPolitikPRU.getPRU(p); q.tahunPRU = 2035; q.bulanPRU = 3; q.sejarah = [{ tahun: 2031, bulan: 6, jenis: 'DUN', hasil: 'menang', kerusi: 'Tupong' }]; q.status = { jenis: 'ADUN', kerusi: 'Tupong', kerajaan: false, sejakTahun: 2031, sejakBulan: 6 }; q.sarawakPRN = { tahun: 2031, SENDIRI: 36, GPS: 38, PH: 4, PSB: 3, lain: 1, kerajaanPH: false }; p.pru = q; p.partiSendiri.logo = null; S.savePlayer(p); });
  await pg.goto(pg.url().replace(/index.*$/, 'dashboard.html')); await pg.waitForTimeout(3000); await tutup();
  if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(800); }
  await pg.evaluate(() => { MyPolitikPartiSarawak.prosesBulan(); NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('parti'); }); await pg.waitForTimeout(900); await tutup();
  const kad = async (n) => { await pg.evaluate(() => document.querySelectorAll('details').forEach((d) => { if (d.querySelector('.pse-parti, [data-psw]')) { d.open = true; } })); await bersih('.pse-parti', n); if (process.env.SKRIN) { await pg.locator('.pse-parti').screenshot({ path: process.env.SKRIN + n + '.png' }); } };
  semak(await pg.$('[data-psw="kerajaan"]'), 'kad PRN Sarawak'); await kad('mula'); semak(await pg.evaluate(() => document.querySelector('.pse-parti').scrollWidth <= innerWidth), 'muat skrin');
  const kl = async (a) => { await pg.evaluate((a) => { const b = document.querySelector('[data-psw="' + a + '"]'); if (!b || b.disabled) { throw new Error('butang ' + a); } b.click(); }, a); await pg.waitForTimeout(500); };
  await kl('tumpu:luar'); await pg.evaluate(() => { const f = MyPolitikPartiSarawak.pilih; MyPolitikPartiSarawak.pilih = (h) => f(h, { rng: () => 0 }); }); await kl('kecil'); await kad('kecil'); await kl('kerajaan'); await pg.waitForSelector('#modal.is-open'); await bersih('#modal', 'sahkan'); await pg.click('#modal-kaki .btn--gold'); await pg.waitForTimeout(900); await tutup(); await kad('premier');
  semak(await pg.evaluate(() => MyPolitikKabinet.getKabinet(MyPolitikSave.loadPlayer()).portfolioName === 'Premier Sarawak'), 'Premier');
  await pg.evaluate(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan'); }); await pg.waitForTimeout(900); await tutup(); await sk('kerajaan'); await pg.evaluate(() => { NusaUI.gotoTab('dewan'); }); await pg.waitForTimeout(900); await tutup(); await sk('dewan');
  await pg.evaluate(() => { for (let i = 0; i < 3; i++) { MyPolitikCalendar.majuBulan(); } NusaUI.render(); }); await pg.waitForTimeout(900); await tutup(); semak(await pg.evaluate(() => MyPolitikKabinet.getKabinet(MyPolitikSave.loadPlayer()).roleLevel === 'MENTERI_BESAR'), 'kekal Premier 3 bulan');
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian parti sendiri di Sarawak v16.71.');
})().catch((e) => { console.error(String(e).slice(0, 300)); process.exit(1); });
