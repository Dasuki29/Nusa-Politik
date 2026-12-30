#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-prestasi-exco.js   (v16.79, baris 233 dan 311)
   Ujian pelayar (telefon): prestasi EXCO (sasaran, teguran, ganti) dan pasukan pilihan pemain.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-prestasi-exco.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Prestasi EXCO dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|tidak|sudah|dalam|pada|atau|boleh|setiap|bulan|jawatan|perlu|pilih|menunggu|jawapan|sokongan|kerajaan|perubahan|tamat|mesyuarat|tindakan|pilihan|hilang|dipotong|teruskan)\\b';
function data() {
  P.daftar({ umur: 50, jantina: 'L' }); const KB = g.MyPolitikKabinet;
  P.tetap({ tahun: 2030, bulan: 5, ap: 15, ip: 300, myr: 50000, reputasi: 60, kerusiNasional: { tahun: 2027, bulan: 2, jumlah: 222, majoriti: 112, parti: 70, rakan: 56, pembangkang: 96, kerajaan: true }, pru: Object.assign({}, g.MyPolitikPRU.getPRU(S.loadPlayer()), { aktif: null, tahunPRU: 2032, mulaIdx: 2027 * 12 + 2, krisisSudah: true, status: { jenis: 'ADUN', kerusi: 'Uji', kerajaan: true, sejakTahun: 2027, sejakBulan: 2 } }),
    kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'MENTERI_BESAR', sejarah: [{ hasil: 'dilantik', tahun: 2030, bulan: 3 }] }), pasukanParti: { tahun: 2029, parti: S.loadPlayer().parti, ahli: [{ nama: 'Hamdan bin Yusof', k: 78, s: 70, jawatan: 'AJK Bahagian' }, { nama: 'Salmah binti Idris', k: 61, s: 82, jawatan: 'AJK Bahagian' }, { nama: 'Rosnah binti Ali', k: 70, s: 71, jawatan: 'AJK Bahagian' }] } });
  const r = g.MyPolitikExco.umumkan(null, { rng: () => 0.9 }); if (!r.ok) { throw new Error(r.ralat); }
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const buka = async () => {
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 70)); } } return o; }, [BM, sel]); semak(!b.length, 'BM bocor (' + n + '): ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  return { pg: pg, L: L, st: (f, a) => pg.evaluate(f, a), klik: async (q) => { await pg.evaluate((x) => { const b = document.querySelector(x); if (!b || b.disabled) { throw new Error('tiada/dikunci ' + x); } b.click(); }, q); await pg.waitForTimeout(350); }, X: () => pg.evaluate(() => MyPolitikPembubaran.ambil(MyPolitikSave.loadPlayer())) }; };
  const k = await buka(); await k.st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan', true); }); await k.pg.waitForTimeout(500); await k.L('exco', '.ex-pres'); await k.klik('.ex-pres [data-ex^="lihat:"]'); await k.L('satu', '.ex-pres');
  const p0 = await k.st(() => Math.min(...MyPolitikExco.prestasi(MyPolitikSave.loadPlayer()).senarai.map((x) => x.pres))); await k.klik('[data-ex="tegur"]'); semak(await k.st(() => /\d/.test(document.querySelector('.ex-pres h3').textContent)), 'kekal pada EXCO'); await k.klik('[data-ex="sasar"]'); semak(await k.st(() => MyPolitikSave.loadPlayer().exco.senarai.some((x) => x.sasar && x.tegur)), 'sasaran dan teguran');
  await k.klik('[data-ex="tukar"]'); await k.L('ganti', '.ex-pres'); const n0 = await k.st(() => document.querySelector('[data-ex="ganti:0"] b').textContent); await k.klik('[data-ex="ganti:0"]'); semak(await k.st((n) => MyPolitikSave.loadPlayer().exco.senarai.some((x) => x.nama === n.trim()), n0), 'diganti: ' + n0); await k.klik('[data-ex="senarai"]'); semak(await k.pg.$('[data-ex^="lihat:"]'), 'kembali');
  await k.st(() => NusaUI.gotoTab('pemilihan')); await k.pg.waitForTimeout(400); await k.st(() => { document.querySelector('.ku-pas').open = true; }); await k.L('pasukan', '.ku-pas'); await k.pg.close();
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Prestasi EXCO lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
