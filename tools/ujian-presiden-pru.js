#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-presiden-pru.js   (v17.38, baris 454, 456, 457, 460)
   Ujian pelayar (Playwright): ketua kerajaan negeri pilihan Presiden, persefahaman parti, Bendahari, nasihat doktor, TPM Kewangan, aset, amaran Parlimen. EN=1: tiada BM bocor. GELAP=1, SKRIN=awalan gambar.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Wakil Negeri dilangkau.'); process.exit(0); }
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
  await pg.click('[data-menu="slot"]'); await pg.waitForTimeout(400); await pg.click('#slp-imp summary'); await pg.fill('#slp-teks', kod); await pg.waitForTimeout(200); await pg.click('#slp-btn-import'); await pg.waitForTimeout(1500); await pg.waitForFunction(() => window.NusaUI && document.querySelector('#kandungan:not([hidden])'), null, { timeout: 90000 }); await pg.waitForTimeout(1500);
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  if (process.env.EN) { await pg.evaluate(() => { (window.MyPolitikI18n || window.NusaI18n).setLanguage('EN'); }); await pg.waitForTimeout(600); }
  if (process.env.GELAP) { await pg.evaluate(() => document.documentElement.setAttribute('data-skema', 'gelap')); }
  const set = async (o) => { await pg.evaluate((x) => { MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: x }); NusaUI.render(); }, o); await pg.waitForTimeout(350); };
  const ke = async (t, s) => { await pg.evaluate(([a, b]) => { NusaUI.gotoTab(a); const x = document.querySelector('[data-act="tn-sub"][data-v="' + b + '"]'); if (a === 'tindakan' && x) { x.click(); } else if (a === 'profil' && NusaUI.subProfil) { NusaUI.subProfil(b, true); } document.querySelectorAll('.panel details, [id^="panel-"] details').forEach((d) => { d.open = true; }); }, [t, s]); await pg.waitForTimeout(450); };
  const cek = async (sel, nama) => { await pg.evaluate((s) => { if (s !== '#modal') { const n = document.querySelector('#modal.is-open .modal__close, #modal.is-open [aria-label="Tutup"], #modal.is-open [aria-label="Close"]'); if (n) { n.click(); } } document.querySelectorAll('.toast').forEach((t) => t.remove()); }, sel); await pg.waitForTimeout(200); const r = await pg.evaluate(([s, re, en]) => { const e = document.querySelector(s); if (!e) { return 'tiada ' + s; } const o = []; if (document.documentElement.scrollWidth > 421) { o.push('melimpah ' + document.documentElement.scrollWidth); } if (en) { const R = new RegExp(re, 'i'), w = document.createTreeWalker(e, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && R.test(t) && !n.parentElement.closest('[data-i18n-skip],script,style,option')) { o.push(t.slice(0, 140)); } } } return o.join(' ## '); }, [sel, BM.source, !!process.env.EN]); semak(!r, nama + ': ' + r); if (process.env.SKRIN) { const e = await pg.$(sel); if (e) { await e.scrollIntoViewIfNeeded().catch(() => {}); await pg.waitForTimeout(150); await pg.screenshot({ path: process.env.SKRIN + nama + '.png' }); } } };
  const J = [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2030 }], klik = async (sel) => { const b = await pg.$(sel); semak(!!b, 'butang ' + sel); if (b) { await pg.evaluate((x) => document.querySelector(x).click(), sel); await pg.waitForTimeout(350); } };
  const asas = { parti: 'UMNO', negeri: 'Johor', tahun: 2032, bulan: 3, ap: 30, myr: 900000, jawatan: 'Presiden', jawatanList: J, kesetiaan: { akarUmbi: 50, ajk: 60, perwakilan: 70, ketuaCawangan: 50 }, kabinet: { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri', sejarah: [{ hasil: 'dilantik', tahun: 2031, bulan: 3, nama: 'Perdana Menteri' }] }, kerusiNasional: { tahun: 2031, bulan: 3, parti: 80, rakan: 60, bebas: 5, pembangkang: 77, kerajaan: true, dun: { jumlah: 56, kerajaan: 40, bebas: 1, pembangkang: 15, negeri: 'Johor' } } };
  
  asas.jemaah = { kunci: '2031', umum: true, tahunRombak: 0, kesetiaan: 60, kecekapan: 65, senarai: null };
  const pru = async (f) => { const q = await pg.evaluate((x) => Object.assign({}, MyPolitikPRU.getPRU(MyPolitikSave.loadPlayer()), x), f); await set({ pru: q }); };
  /* 454 */
  await set(asas); await pru({ tahunPRU: 2032, bulanPRU: 10, aktif: null }); await ke('tindakan', 'parti'); await cek('#kad-calon-pilihan', 'cp1'); await klik('[data-ppr^="kw:MP"]'); await cek('#kad-calon-pilihan', 'cp2'); await klik('[data-ppr^="letak:"][data-ppr$=":su"]'); await cek('#kad-calon-pilihan', 'cp3'); await klik('[data-ppr$=":jumpa"]'); semak(!(await pg.$('[data-ppr^="jawab:"]')), 'bantahan dijawab');
  await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { bulan: 11, kerusiNasional: Object.assign({}, p.kerusiNasional, { tahun: 2032, bulan: 10 }) } }); MyPolitikCalonPilihan.prosesBulan({ rng: () => 0.9 }); NusaUI.render(); }); await pg.waitForTimeout(300); await cek('#kad-calon-pilihan', 'cp4');
  /* 456 */
  await set(Object.assign({}, asas, { cpl: null })); await ke('tindakan', 'kerajaan'); await cek('#kad-wakil', 'kn1'); await klik('[data-wkn="susun:setia"]'); semak(await pg.evaluate(() => document.querySelector('[data-wkn="susun:setia"]').getAttribute('aria-pressed') === 'true'), 'susun'); await klik('[data-wkn^="buka:"]'); await cek('#kad-wakil', 'kn2'); await klik('[data-wkn^="lepas:"]'); semak(!(await pg.$('[data-wkn^="lepas:"]')), 'portfolio dilepaskan'); await klik('[data-wkn^="lantik:"]'); await ke('tindakan', 'kerajaan'); await cek('#kad-wakil', 'kn3');
  /* 457 */
  await pru({ tahunPRU: 2032, bulanPRU: 5 }); await pg.evaluate(() => { const r = MyPolitikPRU.isytihar ? MyPolitikPRU.isytihar() : null; window._r = r; }); 
  await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(), q = JSON.parse(JSON.stringify(MyPolitikPRU.getPRU(p))); q.aktif = q.aktif || { mulaTahun: 2032, candidateType: 'Parlimen', kerusi: { nama: 'Pagoh', kod: 'P.143' }, jentera: 50, voterSupport: 50, minggu: 1, log: [] }; q.aktif.fasa = 'kempen'; MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { pru: q } }); const d = document.createElement('div'); d.id = 'uji-j'; window._j = () => { d.innerHTML = NusaPresidenPRUUI.jentera(MyPolitikSave.loadPlayer()); }; document.querySelector('#kandungan').prepend(d); window._j(); }); await pg.waitForTimeout(300);
  await cek('#kad-jentera-pusat', 'jp1'); await klik('[data-ppr="kj:0"]'); await pg.evaluate(() => window._j()); await klik('[data-ppr="j:0:ketuk"]'); await pg.evaluate(() => window._j()); await pg.waitForTimeout(200); await cek('#kad-jentera-pusat', 'jp2'); semak(await pg.evaluate(() => MyPolitikJenteraPresiden.keadaan(MyPolitikSave.loadPlayer()).baki === 2), 'pasukan dihantar'); await pg.evaluate(() => document.querySelector('#uji-j').remove());
  /* 460 */
  await set({ parti: 'DAP', pru: null, negeri: 'Perak', cpl: null, wakilMB: null, jpr: { siap: 1, lapor: [{ kerusi: 'Contoh', n: 1.2, ok: true }] } }); await pru({ tahunPRU: 2036, bulanPRU: 5, aktif: null }); await ke('tindakan', 'parti'); await cek('#kad-had', 'had1'); await cek('#kad-jentera-lapor', 'jl'); await klik('[data-ppr="had"]'); semak(!(await pg.$('[data-ppr="had"]:not([disabled])')), 'usul sekali');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 4).join(' | '));
  await br.close(); srv.close(); console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Presiden PRU lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
