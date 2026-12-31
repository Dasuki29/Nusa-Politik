#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-dewan-negeri.js   (v17.03)
   Ujian pelayar (telefon): carta DUN dan senarai ADUN menunjukkan kerajaan negeri yang sama dengan kad Kerusi DUN (parti sendiri di Sarawak).
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-dewan-negeri.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian dewan negeri dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ nama: 'Azfar bin Aza', jantina: 'L', umur: 50 }); const kn = { tahun: 2030, bulan: 3, parti: 40, rakan: 0, pembangkang: 178, bebas: 4, kerajaan: false, dun: { negeri: 'Sarawak', jumlah: 82, kerajaan: 15, pembangkang: 65, bebas: 2, pecah: { PH: 58, PN: 7 } } };
  P.tetap({ parti: 'PSENDIRI', negeri: 'Sarawak', dun: 'N.23 Gedong', tahun: 2030, bulan: 5, ap: 10, reputasi: 60, jawatan: 'Presiden', jawatanList: [{ jawatan: 'Presiden', kod: 'presiden', peringkat: 'pusat' }], kerusiNasional: kn, partiSendiri: { status: 'aktif', nm: 'Sarawak Pertiwiku', sk: 'PERTIWI', b: 0, i: 0, w1: 0, w2: 0, a: 4, pl: { t: 1, c: 0, h: 1 }, pj: [], mula: { tahun: 2026, bulan: 1 }, kekuatan: 90, ahli: 9000, bahagian: [], pusat: {}, warna: '#C8102E' },
    pru: Object.assign({}, g.MyPolitikPRU.getPRU(S.loadPlayer()), { aktif: null, tahunPRU: 2035, bulanPRU: 3, status: { jenis: 'ADUN', kerusi: 'N.23 Gedong', kerajaan: false, sejakTahun: 2030, sejakBulan: 3 } }) });
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; if (process.env.GELAP) { o.nusa_mod = 'gelap'; } return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    sel = sel || '.pkt-kad'; const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|krisis|langkah|darurat|kemarahan|sebulan|penuh|katil|separa|mesyuarat|digantung|ditangguh|percuma|bertindak|tahap|bilion|dana|negeri|pilih|belanja|populariti|'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  const st = (f, a) => pg.evaluate(f, a); await st(() => { NusaUI.gotoTab('dewan'); }); await pg.waitForTimeout(900); await st(() => { const d = document.querySelector('.dw-carta'); if (d) { d.open = true; d.id = 'uj'; } }); await L('dun', '#uj');
  const t = await st(() => { const e = document.querySelector('#uj'); return e ? e.innerText : ''; }); semak(/GPS 58/.test(t.replace(/\s+/g, ' ')), 'GPS 58: ' + t.slice(0, 500)); semak(!/PH 58/.test(t.replace(/\s+/g, ' ')), 'bukan PH 58'); semak((EN ? /Government 58 · Opposition 24/ : /Kerajaan 58 · Pembangkang 24/).test(t), 'kerajaan 58');
  const w = await st(() => [...document.querySelectorAll('#uj .dw-hemi-leg span')].map((x) => x.innerText.trim() + '=' + x.querySelector('i').style.background)); semak(w[0].indexOf('GPS=') === 0, 'GPS di kiri: ' + w.join()); semak(w.some((x) => x === 'PERTIWI=rgb(200, 16, 46)'), 'warna parti sendiri: ' + w.join());
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian dewan negeri lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
