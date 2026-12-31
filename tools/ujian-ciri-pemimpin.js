#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-ciri-pemimpin.js   (v17.07)
   Ujian pelayar (telefon): kereta rasmi, dasar ditentang (U-turn) dan calon kerusi sukar.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-ciri-pemimpin.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian ciri pemimpin dilangkau.'); process.exit(0); }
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
    sel = sel || '.crp-kad'; const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|krisis|langkah|darurat|kemarahan|sebulan|penuh|katil|separa|mesyuarat|digantung|ditangguh|percuma|bertindak|tahap|bilion|dana|negeri|pilih|belanja|populariti|'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  const st = (f, a) => pg.evaluate(f, a), K = async (q) => { await pg.click('.crp-kad ' + q); await pg.waitForTimeout(400); }, baca = (f) => st((x) => { let q = MyPolitikSave.loadPlayer(); x.split('.').forEach((z) => { q = q && q[z]; }); return q; }, f), pergi = (k) => st((x) => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan(x, true); }, k).then(() => pg.waitForTimeout(600));
  await st(() => { Math.random = () => 0; MyPolitikKabinet.lantikKanan('PERDANA_MENTERI'); }); await pergi('kerajaan'); await L('kereta', '[data-crp-k=kereta]'); await K('[data-crp="kereta:tempatan"]'); semak(await baca('kereta.id') === 'tempatan', 'kereta dipilih');
  await st(() => { const q = MyPolitikSave.loadPlayer(); q.kereta.acara = q.tahun * 12 + q.bulan; MyPolitikSave.savePlayer(q); MyPolitikCiriPemimpin.dasarBaharu({ id: 'gaji', nama: 'Gaji minimum baharu' }, { rng: () => 0 }); const z = MyPolitikSave.loadPlayer(); z.uturn.dasar.fasa = 'tentang'; z.uturn.n = 2; MyPolitikSave.savePlayer(z); }); await pergi('kerajaan'); await L('rosak', '[data-crp-k=kereta]'); await L('dasar', '[data-crp-k=dasar]');
  await K('[data-crp="rosak:bas"]'); semak(await baca('kereta.acara') === 0, 'rosak dijawab'); await K('[data-crp="dasar:tarik"]'); semak(await baca('uturn.n') === 3, 'U-turn dikira'); await L('uturn', '[data-crp-k=dasar]');
  await st(() => { const q = MyPolitikSave.loadPlayer(), r = MyPolitikPRU.getPRU(q); r.tahunPRU = q.tahun + 1; r.bulanPRU = q.bulan > 1 ? q.bulan - 1 : 1; r.aktif = false; q.pru = r; q.jawatan = 'Presiden'; q.jawatanList = [{ jawatan: 'Presiden', kod: 'presiden', peringkat: 'pusat', pangkat: 12 }]; q.ap = 30; MyPolitikSave.savePlayer(q); }); await pergi('parti'); await st(() => { document.querySelector('[data-crp-k=payung]').open = true; }); await L('calon', '[data-crp-k=payung]');
  await K('[data-crp="calon:tokoh"]'); semak(await baca('payung.fasa') === 'reaksi', 'protes'); await L('protes', '[data-crp-k=payung]'); await K('[data-crp="protes:jumpa"]'); semak(await baca('payung.fasa') === 'tunggu', 'protes dijawab'); await L('tunggu', '[data-crp-k=payung]');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian ciri pemimpin lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
