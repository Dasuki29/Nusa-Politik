#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-dun-negeri.js   (v17.54, baris 472, 474)
   Ujian pelayar: kerusi DUN setiap negeri untuk Presiden: senarai, satu negeri, bantuan, pembahagian. EN=1, GELAP=1, SKRIN=awalan.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Belanja Sasaran dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|kerusi|tiada|perlu|pilih|dana|giliran|gelaran|rawatan|jawatan|naik)\b/i;
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox'] } : {}), pg = await (await br.newContext({ viewport: { width: 420, height: 900 } })).newPage();
  const ralat = []; pg.on('pageerror', (e) => ralat.push(e.message));
  await pg.route('**/*', (rt) => { if (rt.request().url().startsWith(base)) { rt.continue(); } else { rt.abort(); } });
  await pg.goto(base + '/index.html'); await pg.waitForTimeout(1000);
  const P = require('./persekitaran'), g = P.muat(); P.daftar({ nama: 'Uji Baharu', umur: 45 }); P.tetap({ nama: 'Ahmad bin Ali', parti: 'UMNO', negeri: 'Johor' });
  const kod = g.MyPolitikSlot.kod(g.MyPolitikSlot.eksport());
  await pg.click('[data-menu="slot"]'); await pg.waitForTimeout(400); await pg.click('#slp-imp summary'); await pg.fill('#slp-teks', kod); await pg.waitForTimeout(200); await pg.click('#slp-btn-import'); await pg.waitForTimeout(3000);
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  if (process.env.EN) { await pg.evaluate(() => { (window.MyPolitikI18n || window.NusaI18n).setLanguage('EN'); }); await pg.waitForTimeout(600); }
  if (process.env.GELAP) { await pg.evaluate(() => document.documentElement.setAttribute('data-skema', 'gelap')); }
  const set = async (o) => { await pg.waitForFunction(() => window.NusaUI && NusaUI.render, null, { timeout: 60000 }); await pg.evaluate((x) => { MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: x }); NusaUI.render(); }, o); await pg.waitForTimeout(350); };
  const ke = async (t, s) => { await pg.evaluate(([a, b]) => { NusaUI.gotoTab(a); const x = document.querySelector('[data-act="tn-sub"][data-v="' + b + '"]'); if (a === 'tindakan' && x) { x.click(); } else if (a === 'profil' && NusaUI.subProfil) { NusaUI.subProfil(b, true); } document.querySelectorAll('.panel details, [id^="panel-"] details').forEach((d) => { d.open = true; }); }, [t, s]); await pg.waitForTimeout(450); };
  const cek = async (sel, nama) => { await pg.evaluate((s) => { if (s !== '#modal') { const n = document.querySelector('#modal.is-open .modal__close, #modal.is-open [aria-label="Tutup"], #modal.is-open [aria-label="Close"]'); if (n) { n.click(); } } document.querySelectorAll('.toast').forEach((t) => t.remove()); }, sel); await pg.waitForTimeout(200); const r = await pg.evaluate(([s, re, en]) => { const e = document.querySelector(s); if (!e) { return 'tiada ' + s; } const o = []; if (document.documentElement.scrollWidth > 421) { o.push('melimpah ' + document.documentElement.scrollWidth); } if (en) { const R = new RegExp(re, 'i'), w = document.createTreeWalker(e, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && R.test(t) && !n.parentElement.closest('[data-i18n-skip],script,style,option')) { o.push(t.slice(0, 140)); } } } return o.join(' ## '); }, [sel, BM.source, !!process.env.EN]); semak(!r, nama + ': ' + r); if (process.env.SKRIN) { const e = await pg.$(sel); if (e) { await pg.evaluate((q) => document.querySelector(q).scrollIntoView({ block: 'start', behavior: 'instant' }), sel); await pg.evaluate(() => window.scrollBy(0, -140)); await pg.waitForTimeout(150); await pg.screenshot({ path: process.env.SKRIN + nama + '.png' }); } } };
  await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' });
  const J = [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2030 }], klik = async (sel) => { const b = await pg.$(sel); semak(!!b, 'butang ' + sel); if (b) { await pg.evaluate((x) => document.querySelector(x).click(), sel); await pg.waitForTimeout(350); } };
  await set({ parti: 'UMNO', tahun: 2031, bulan: 4, ap: 20, jawatan: 'Presiden', jawatanList: J }); await pg.evaluate(() => { const S = MyPolitikSave, pr = MyPolitikPRU.getPRU(S.loadPlayer()); pr.tahunPRU = 2031; pr.bulanPRU = 10; S.applyEffects({}, { kiraTindakan: false, patch: { pru: pr } }); NusaUI.render(); });
  await ke('tindakan', 'parti'); semak(!!(await pg.$('#kad-dun-negeri')), 'kad'); await klik('[data-dnl="buka"]'); await pg.waitForFunction(() => document.querySelectorAll('[data-dnl^="negeri:"]').length >= 10, null, { timeout: 20000 }).catch(() => gagal.push('senarai negeri')); await cek('#kad-dun-negeri', 'senarai');
  await klik('[data-dnl="negeri:Perak"]'); await pg.waitForFunction(() => document.querySelectorAll('#kad-dun-negeri svg path').length === 59, null, { timeout: 20000 }).catch(() => gagal.push('peta 59 DUN')); await pg.evaluate(() => { const s = document.querySelector('[data-dnl-pilih]'); s.value = s.options[5].value; s.dispatchEvent(new Event('change', { bubbles: true })); }); await pg.waitForTimeout(300); await cek('#kad-dun-negeri', 'perak');
  await klik('[data-dnl="buat:Perak:lawat"]'); await klik('[data-dnl="bahagi:Perak:minta"]'); semak(await pg.evaluate(() => { const d = MyPolitikSave.loadPlayer().dnl; return d.j.Perak === 4 && d.bg.n.Perak.d === 2; }), 'bantuan dan pembahagian'); await pg.evaluate(() => document.querySelector('[data-dnl="buat:Perak:lawat"]').scrollIntoView({ block: 'start' })); await pg.waitForTimeout(200); if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + 'bantu.png' }); } await cek('#kad-dun-negeri', 'akhir');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 4).join(' | ')); await br.close(); srv.close(); console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian dun-negeri lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message.slice(0, 400)); process.exit(1); });
