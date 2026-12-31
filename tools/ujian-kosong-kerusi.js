#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-kosong-kerusi.js   (v17.06)
   Ujian pelayar (telefon): kosongkan kerusi: calon, tawaran, PRK, keputusan dan janji.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-kosong-kerusi.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian kosongkan kerusi dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 50, sayap: 'utama', tahunAhli: 20 }); const pr = g.MyPolitikPRU.getPRU(S.loadPlayer()); pr.tahunPRU = 2032; pr.bulanPRU = 3; pr.hubunganGabungan = 10; pr.riwayat = [{ tahun: 2028, bulan: 3, jenis: 'PRU' }];
  P.tetap({ parti: 'UMNO', tahun: 2029, bulan: 3, ap: 30, ip: 900, myr: 60000, reputasi: 60, jawatan: 'Presiden', jawatanList: [{ jawatan: 'Presiden', kod: 'presiden', peringkat: 'pusat' }], pru: pr, kerusiNasional: { tahun: 2028, bulan: 3, parti: 70, rakan: 45, pembangkang: 103, bebas: 4, kerajaan: true } });
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; if (process.env.GELAP) { o.nusa_mod = 'gelap'; } return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    sel = sel || '.kkr-kad'; const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|krisis|langkah|darurat|kemarahan|sebulan|penuh|katil|separa|mesyuarat|digantung|ditangguh|percuma|bertindak|tahap|bilion|dana|negeri|pilih|belanja|populariti|'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  const st = (f, a) => pg.evaluate(f, a), K = async (q) => { await pg.click('.kkr-kad ' + q); await pg.waitForTimeout(350); }, baca = (f) => st((x) => { let q = MyPolitikSave.loadPlayer(); x.split('.').forEach((z) => { q = q && q[z]; }); return q; }, f);
  await st(() => { Math.random = () => 0; NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('parti', true); }); await pg.waitForTimeout(500); await st(() => { document.querySelector('.kkr-kad').open = true; }); await pg.waitForTimeout(1200); await L('senarai'); await K('[data-kkr="tawar:calon"]'); await K('[data-kkr="tawar:projek"]'); await L('tawar'); await K('[data-kkr="hantar"]'); semak(await baca('kk.fasa') === 'kosong', 'kerusi kosong'); await L('kosong');
  await K('[data-kkr="jelas:tindas"]'); await K('[data-kkr="calon:bekas"]'); semak(await baca('kk.fasa') === 'prk' && !!(await baca('prkLuar.aktif')), 'PRK dibuka'); await L('prk'); await K('[data-kkr="pergi"]'); await pg.waitForTimeout(500); semak(await pg.$('.prkl'), 'kad PRK di tab Pemilihan'); await L('pemilihan', '.prkl');
  await st(() => { const q = MyPolitikSave.loadPlayer(); q.kk.fasa = ''; q.kk.hasil = 'menang'; q.kk.undi = 53.4; q.kk.had = q.tahun * 12 + q.bulan + 6; q.prkLuar.aktif = null; q.ap = 30; MyPolitikSave.savePlayer(q); NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('parti', true); }); await pg.waitForTimeout(500); await L('menang'); await K('[data-kkr="tunai:projek"]'); semak(await baca('kk.janji.projek') === 1, 'janji ditunaikan');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian kosongkan kerusi lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
