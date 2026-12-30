#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-hilang-jawatan.js   (v16.90, baris 337, 339)
   Ujian pelayar (telefon): sebab hilang jawatan, lawatan tapak projek negara.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-hilang-jawatan.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Hilang Jawatan dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|tidak|sudah|dalam|pada|atau|boleh|setiap|bulan|jawatan|perlu|pilih|menunggu|jawapan|sokongan|kerajaan|perubahan|tamat|mesyuarat|tindakan|pilihan|hilang|dipotong|teruskan)\\b';
function data() {
  P.daftar({ umur: 50, jantina: 'L', nama: 'Ahmad bin Uji' }); const R = g.MyPolitikPRU, K = g.MyPolitikKabinet, LP = g.MyPolitikLegasiPM;
  P.tetap({ tahun: 2031, bulan: 6, ap: 12, ip: 500, reputasi: 70, pru: Object.assign({}, R.getPRU(S.loadPlayer()), { aktif: null, status: { jenis: 'MP', kerusi: 'Uji', kerajaan: true, sejakTahun: 2028, sejakBulan: 2 }, tahunPRU: 2033, bulanPRU: 2 }), kerusiNasional: { tahun: 2028, bulan: 2, parti: 80, rakan: 60, pembangkang: 80, bebas: 2, kerajaan: true }, kabinet: Object.assign({}, K.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri' }) }); LP.mulaProjek('sekolah', 'buka');
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const buka = async (jn) => {
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data(jn)); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 70)); } } return o; }, [BM, sel]); semak(!b.length, 'BM bocor (' + n + '): ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  return { pg: pg, L: L, st: (f, a) => pg.evaluate(f, a), klik: async (q) => { await pg.evaluate((x) => { const b = document.querySelector(x); if (!b || b.disabled) { throw new Error('tiada/dikunci ' + x); } b.click(); }, q); await pg.waitForTimeout(350); }, X: () => pg.evaluate(() => MyPolitikPembubaran.ambil(MyPolitikSave.loadPlayer())) }; };
  const parti = async (k) => { await k.st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('parti', true); }); await k.pg.waitForTimeout(900); }, butang = async (k) => { await k.st(() => { const b = document.querySelectorAll('#modal-kaki button'); b[b.length - 1].click(); }); await k.pg.waitForTimeout(600); };
  const k = await buka(); await k.st(() => { const e = document.createElement('section'); e.className = 'card'; e.id = 'uji-projek'; e.innerHTML = NusaLegasiPM_UI.projek(MyPolitikSave.loadPlayer()); document.getElementById('panel-tindakan').prepend(e); NusaUI.gotoTab('tindakan'); }); await k.pg.waitForTimeout(400);
  await k.st(() => { const e = document.createElement('div'); e.id = 'uji-p'; e.className = 'card'; e.innerHTML = NusaLegasiPM_UI.projek(MyPolitikSave.loadPlayer()).split('<h3')[1].replace(/^/, '<h3'); document.body.appendChild(e); }); await k.L('tapak', '#uji-p'); await k.klik('#uji-p [data-lgp="tapak:sekolah"]'); semak(await k.st(() => MyPolitikSave.loadPlayer().lpm.projek[0].maju > 0), 'lawatan tapak');
  await k.st(() => { MyPolitikKabinet.lucutJawatan('Kerajaan hilang majoriti.'); document.getElementById('uji-p').remove(); NusaUI.render(); NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('utama', true); }); await k.pg.waitForTimeout(500); await k.L('hilang', '#kad-hilang'); await k.klik('[data-act="tutup-hilang"]'); semak(await k.st(() => !document.getElementById('kad-hilang')), 'ditutup');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Hilang Jawatan lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
