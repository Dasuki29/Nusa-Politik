#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-pejabat-menteri.js   (v17.09)
   Ujian pelayar (telefon): slip gaji, pusat khidmat, jawatan pengerusi, mesyuarat, konflik dan pegawai.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-pejabat-menteri.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian pejabat menteri dilangkau.'); process.exit(0); }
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
    sel = sel || '.pjm-kad'; const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|krisis|langkah|darurat|kemarahan|sebulan|penuh|katil|separa|mesyuarat|digantung|ditangguh|percuma|bertindak|tahap|bilion|dana|negeri|pilih|belanja|populariti|'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  const st = (f, a) => pg.evaluate(f, a), K = async (q) => { await st(() => document.querySelectorAll('.pjm-kad details').forEach((d) => { d.open = true; })); await pg.click('.pjm-kad ' + q); await pg.waitForTimeout(400); }, x = () => st(() => MyPolitikPejabatMenteri.ambil(MyPolitikSave.loadPlayer())), pergi = () => st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan', true); document.querySelectorAll('.pjm-kad details').forEach((d) => { d.open = true; }); }).then(() => pg.waitForTimeout(600));
  await st(() => { Math.random = () => 0; MyPolitikKabinet.lantikKanan('TIMBALAN_PM'); const q = MyPolitikSave.loadPlayer(), r = MyPolitikPRU.getPRU(q); r.status = { jenis: 'MP', kerusi: q.bahagian, sejakTahun: 2028, sejakBulan: 3, kerajaan: true }; q.pru = r; MyPolitikSave.savePlayer(q); NusaUI.render(); }); await pergi(); await L('mula');
  await K('[data-pjm="khidmat:jimat"]'); semak((await x()).kh === 'jimat', 'pusat khidmat'); const tw = await st(() => MyPolitikPejabatMenteri.tawaran(MyPolitikSave.loadPlayer())); await K('[data-pjm="terima:' + tw[0] + '"]'); await K('[data-pjm="terima:' + tw[1] + '"]'); semak((await x()).badan.length === 2, 'dua jawatan'); await K('[data-pjm="lantik:setpol"]'); await K('[data-pjm="lantik:khas"]'); semak(Object.keys((await x()).peg).length === 2, 'pegawai'); await L('penuh');
  await st(() => { const q = MyPolitikSave.loadPlayer(); q.pjm.isu = { id: q.pjm.badan[0].id, k: 1, i: q.tahun * 12 + q.bulan }; q.pjm.amaran = true; q.pjm.konflik = 62; MyPolitikSave.savePlayer(q); NusaUI.render(); }); await pergi(); await L('isu'); await K('[data-pjm="mesyuarat:b"]'); semak(!(await x()).isu, 'mesyuarat dijawab'); await K('[data-pjm="konflik:isytihar"]'); semak((await x()).konflik === 47, 'isytihar');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian pejabat menteri lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
