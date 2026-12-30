#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-pembubaran.js   (v16.75, baris 214)
   Ujian pelayar (telefon): kad Pulangkan mandat bagi Timbalan Presiden, PM dan pembangkang; umum tarikh serentak.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-pembubaran.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Pembubaran dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|tidak|sudah|dalam|pada|atau|boleh|setiap|bulan|tahun|kerajaan|jawatan|peluang|perlu|pilih|kerusi|pembubaran|permohonan|penggal|hingga|menang|mandat|desak|mohon)\\b';
function data(cara, fasa) {
  P.daftar({ umur: 55, jantina: 'L' }); const x = g.MyPolitikPRU.getPRU(S.loadPlayer()), KB = g.MyPolitikKabinet, pm = cara === 'pm';
  P.tetap({ tahun: 2029, bulan: 6, ap: 12, ip: 900, myr: 90000, reputasi: 60, jawatan: pm ? 'Presiden' : 'Timbalan Presiden', jawatanList: [{ kod: pm || cara === 'desak' ? 'presiden' : 'timbalan_presiden', jawatan: pm || cara === 'desak' ? 'Presiden' : 'Timbalan Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: pm ? 12 : 11, tahun: 2028 }],
    kerusiNasional: { tahun: 2027, bulan: 2, jumlah: 222, majoriti: 112, parti: 70, rakan: 56, pembangkang: 96, kerajaan: cara !== 'desak' }, pru: Object.assign({}, x, { aktif: null, tahunPRU: 2032, bulanPRU: 2, mulaIdx: 2027 * 12 + 2, krisisSudah: true, riwayat: [{ tahun: 2027, bulan: 2, jenis: 'PRU' }], status: { jenis: 'MP', kerusi: 'Uji', sejakTahun: 2027, sejakBulan: 2, kerajaan: cara !== 'desak' } }) });
  if (pm) { P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', popularitiNasional: 62 }) }); }
  if (fasa) { P.tetap({ pembubaran: { cuba: 2029 * 12 + 5, hub: 50, mohon: { jenis: 'pru', cara: cara, idx: 2029 * 12 + 6, fasa: fasa } } }); }
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const buka = async (cara, fasa) => {
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data(cara, fasa)); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 70)); } } return o; }, [BM, sel]); semak(!b.length, 'BM bocor (' + n + '): ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  return { pg: pg, L: L, st: (f, a) => pg.evaluate(f, a), klik: async (q) => { await pg.evaluate((x) => { const b = document.querySelector(x); if (!b || b.disabled) { throw new Error('tiada/dikunci ' + x); } b.click(); }, q); await pg.waitForTimeout(350); }, X: () => pg.evaluate(() => MyPolitikPembubaran.ambil(MyPolitikSave.loadPlayer())) }; };
  /* Timbalan Presiden: kesediaan, pujuk PM */
  let k = await buka('mohon'); await k.st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('parti', true); document.querySelector('.pbr-kad').open = true; }); await k.pg.waitForTimeout(300); await k.L('mohon', '.pbr-kad'); await k.klik('[data-pbr="hujah:mandat"]'); semak(await k.st(() => document.querySelector('[data-pbr="hujah:mandat"]').getAttribute('aria-pressed') === 'true'), 'hujah dipilih');
  await k.st(() => { Math.random = () => 0; }); await k.klik('[data-pbr="mohon"]'); semak((await k.X()).mohon, 'PM bersetuju'); await k.L('istana', '.pbr-kad'); await k.pg.close();
  /* PM: butang Kuasa membuka kad, nasihat */
  k = await buka('pm'); await k.st(() => NusaPembubaranUI.lihat()); await k.pg.waitForTimeout(400); semak(await k.st(() => !!document.querySelector('.pbr-kad[open]')), 'kad PM terbuka'); await k.L('pm', '.pbr-kad'); await k.klik('[data-pbr="nasihat"]'); await k.pg.waitForSelector('#modal.is-open .btn--primary'); await k.L('sah', '#modal'); await k.pg.click('#modal.is-open .btn--primary'); await k.pg.waitForTimeout(400); semak((await k.X()).mohon.fasa === 'istana', 'nasihat dihantar'); await k.pg.close();
  /* PM: umum tarikh serentak */
  k = await buka('pm', 'tarikh'); await k.st(() => NusaUI.gotoTab('tindakan')); await k.pg.waitForTimeout(400); await k.L('tarikh', '.pbr-seg'); const n0 = await k.st(() => document.querySelectorAll('.pbr-seg [aria-pressed="true"]').length); await k.klik('.pbr-seg [aria-pressed="true"]'); semak(await k.st(() => document.querySelectorAll('.pbr-seg [aria-pressed="true"]').length) === n0 - 1, 'negeri ditolak');
  await k.klik('[data-pbr="umum"]'); await k.pg.waitForSelector('#modal.is-open .btn--primary'); await k.pg.click('#modal.is-open .btn--primary'); await k.pg.waitForTimeout(800); semak(await k.st((n) => { const a = MyPolitikPRU.getPRU(MyPolitikSave.loadPlayer()).aktif; return !!a && a.sebab === 'pm' && a.serentak.length === n; }, n0 - 1), 'PRU serentak bermula'); await k.pg.close();
  /* pembangkang */
  k = await buka('desak'); await k.st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('parti', true); document.querySelector('.pbr-kad').open = true; }); await k.pg.waitForTimeout(300); await k.L('desak', '.pbr-kad'); await k.klik('[data-pbr="desak"]'); semak((await k.X()).cuba, 'desak'); await k.pg.close();
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Pembubaran lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
