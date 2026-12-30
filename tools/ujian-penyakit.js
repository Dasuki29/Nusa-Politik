#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-penyakit.js   (v16.85, baris 328, 330)
   Ujian pelayar (telefon): klinik, rawatan, togol, PRK waris.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-penyakit.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Penyakit dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|tidak|sudah|dalam|pada|atau|boleh|setiap|bulan|jawatan|perlu|pilih|menunggu|jawapan|sokongan|kerajaan|perubahan|tamat|mesyuarat|tindakan|pilihan|hilang|dipotong|teruskan)\\b';
function data(j) {
  P.daftar({ umur: 53, jantina: 'L', nama: 'Ahmad bin Uji' }); const R = g.MyPolitikPRU, K = g.MyPolitikKeluarga;
  P.tetap({ tahun: 2031, bulan: 6, ap: 20, ip: 500, myr: 200000, reputasi: 70, kesihatan: 62, pru: Object.assign({}, R.getPRU(S.loadPlayer()), { aktif: null, status: { jenis: 'MP', kerusi: 'Uji Raya', kerajaan: true, sejakTahun: 2028, sejakBulan: 2 }, tahunPRU: 2033, bulanPRU: 2 }), sakit: { kini: { id: 'jantung', tahap: 1, mula: 2031 * 12 + 5, naik: 2031 * 12 + 14, kesan: false, rawat: null } } });
  if (j === 'pulih') { const x = S.loadPlayer(), t = g.MyPolitikHayat; P.tetap({ sakit: { kini: { id: 'kencing', tahap: 3, mula: 1, sedar: 1, amaran: 1, naik: 9e9, kesan: true, rawat: null } } }); let n = 0; t.prosesTahunBaharu({ rng: () => (n++ ? 0.2 : 0.999) }); P.tetap({ sakit: { kini: { id: 'kencing', tahap: 3, mula: 1, naik: 9e9, kesan: true, rawat: null } } }); }
  if (j === 'waris') { P.tetap({ keluarga: Object.assign({}, K.getK(S.loadPlayer()), { anak: [{ id: 'a1', nama: 'Aisyah binti Ahmad', j: 'P', lahir: 2000, minat: 80, didik: 60, aras: 0, sayap: null }] }), sakit: { kini: { id: 'jantung', tahap: 3, mula: 1, sedar: 1, amaran: 1, naik: 9e9, kesan: true, rawat: null } } }); let n = 0; g.MyPolitikHayat.prosesTahunBaharu({ rng: () => (n++ ? 0.2 : 0.999) }); }
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const buka = async (jn) => {
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data(jn)); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector(jn === 'waris' || jn === 'pulih' ? '#legasi:not([hidden])' : '#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 70)); } } return o; }, [BM, sel]); semak(!b.length, 'BM bocor (' + n + '): ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  return { pg: pg, L: L, st: (f, a) => pg.evaluate(f, a), klik: async (q) => { await pg.evaluate((x) => { const b = document.querySelector(x); if (!b || b.disabled) { throw new Error('tiada/dikunci ' + x); } b.click(); }, q); await pg.waitForTimeout(350); }, X: () => pg.evaluate(() => MyPolitikPembubaran.ambil(MyPolitikSave.loadPlayer())) }; };
  const parti = async (k) => { await k.st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('parti', true); }); await k.pg.waitForTimeout(900); }, butang = async (k) => { await k.st(() => { const b = document.querySelectorAll('#modal-kaki button'); b[b.length - 1].click(); }); await k.pg.waitForTimeout(600); };
  let k = await buka();
  await k.st(() => { const m = document.getElementById('m-cuti'); let e = m; while (e) { e.hidden = false; e = e.parentElement; } }); await k.klik('[data-pyk="ke"]'); await k.pg.waitForTimeout(500); await k.L('klinik', '#kad-klinik'); await k.klik('[data-pyk="periksa"]'); await k.L('jantung', '#kad-klinik'); await k.L('jalur', '#sakit-bar'); await k.klik('[data-pyk="swasta"]'); semak(await k.st(() => !document.getElementById('sakit-bar')), 'jalur hilang selepas rawatan'); await k.L('dirawat', '#kad-klinik');
  semak(await k.st(() => { const p = MyPolitikSave.loadPlayer(); return p.sakit.kini.rawat.cara === 'swasta' && p.myr < 185000; }), 'rawatan swasta'); await k.klik('[data-pyk="insurans"]'); await k.klik('[data-pyk="togol"]'); await k.L('togol-modal', '#modal .modal__box, #modal-isi'); await k.st(() => { const b = document.querySelectorAll('#modal-kaki button'); b[b.length - 1].click(); }); await k.pg.waitForTimeout(500); await k.L('mati', '#kad-klinik'); semak(await k.st(() => MyPolitikSave.loadPlayer().sakit.padam === true), 'dimatikan'); await k.pg.close();
  k = await buka('waris', true); await k.pg.waitForTimeout(500); await k.L('legasi', '.kl-legasi'); await k.L('kenapa', '.legasi__kenapa'); semak(await k.st(() => !!document.querySelector('.kl-prkw')), 'kad PRK waris');
  await Promise.all([k.pg.waitForNavigation().catch(() => 0), k.klik('[data-kl="teruskan"]').catch(() => 0)]); await k.pg.waitForTimeout(1200); semak(await k.st(() => !!(MyPolitikSave.loadPlayer().prkWaris)), 'PRK menunggu'); await k.st(() => { const p = MyPolitikSave.loadPlayer(); MyPolitikSave.applyEffects({}, { patch: { tahun: p.prkWaris.i % 12 ? Math.floor(p.prkWaris.i / 12) : p.prkWaris.i / 12 - 1, bulan: p.prkWaris.i % 12 || 12 } }); MyPolitikPRK.prosesBulan(); NusaUI.gotoTab('pilihanraya'); NusaUI.render(); }); await k.pg.waitForTimeout(500);
  semak(/Uji Raya/.test(await k.st(() => document.body.innerText)), 'PRK dipaparkan'); await k.st(() => { const b = document.querySelector('[data-pru="prk-buka"]'); if (b) { b.closest('.card').id = 'uji-prk'; } }); await k.L('prk', '#uji-prk');
  await k.pg.close(); k = await buka('pulih'); await k.L('pulih', '#sakit-pulih'); await Promise.all([k.pg.waitForNavigation().catch(() => 0), k.klik('[data-pyk="pulih"]').catch(() => 0)]); await k.pg.waitForTimeout(800); semak(await k.st(() => { const p = MyPolitikSave.loadPlayer(); return !p.tamat && !p.sakit.kini && !document.getElementById('kandungan').hidden; }), 'watak disambung');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Penyakit lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
