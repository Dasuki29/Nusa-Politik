/* Nusa Politik — tools/ujian-terhenti.js (v14.66): ujian pelayar keahlian terhenti DAP (banner, PRK Bebas, BM / EN). Guna: node tools/ujian-terhenti.js [folder] [BM|EN] */
const fs = require('fs'), path = require('path'), http = require('http'); const PW = require('playwright'); const P = require('./persekitaran');
const ROOT = path.join(__dirname, '..'); const g = P.muat(); const S = g.MyPolitikSave, PRU = g.MyPolitikPRU, LP = g.MyPolitikLompat, I = g.MyPolitikIntegriti || require('../js/integriti.js');
P.daftar({ parti: 'DAP' }); const p0 = S.loadPlayer(), pru = PRU.getPRU(p0); pru.status = { jenis: 'MP', kerusi: 'Cameron Highlands', kerajaan: true };
P.tetap({ parti: 'DAP', negeri: 'Pahang', reputasi: 60, myr: 50000, pru, integriti: Object.assign({}, p0.integriti || {}, { amaran: { perkara: 'Mengundi menentang arahan parti', tahun: p0.tahun, bulan: p0.bulan } }) });
const rr = I.jawabAmaran('ingkar', { rng: () => 0.99 }); if (!rr.terhenti) { console.log('GAGAL: persediaan'); process.exit(1); }
const BEKAL = {}; g.localStorage._peta.forEach((v, k) => { BEKAL[k] = v; }); BEKAL.nusaLang = process.argv[3] || 'BM';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port; const br = await PW.chromium.launch(); const out = process.argv[2] || null; const gagal = [];
  const EN = process.argv[3] === 'EN', RE = /(Keahlian|terhenti|Kerusi dikosongkan|Bertanding|Tidak bertanding|calon Bebas|pindaan|Perlembagaan)/;
  const pg = await br.newPage({ viewport: { width: 420, height: 900 } }); const er = []; pg.on('pageerror', (e) => er.push(e.message));
  await pg.route('**/*', (rt) => rt.request().url().startsWith(base) ? rt.continue() : rt.abort());
  await pg.addInitScript((d) => { if (sessionStorage.getItem('__bekal')) { return; } sessionStorage.setItem('__bekal', '1'); Object.keys(d).forEach((k) => localStorage.setItem(k, d[k])); }, BEKAL);
  await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])');
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) {} }); await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#mpa-bar,.toast-stack{display:none!important}' });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  const ban = await pg.$('#p-gantung'); const tb = ban ? await ban.innerText() : '';
  if (!EN && !/Keahlian anda terhenti/.test(tb)) { gagal.push('banner: ' + tb.slice(0, 200)); }
  const lc = await pg.$eval('#p-jawatan', (x) => x.textContent); if (!EN && lc !== 'Keahlian Terhenti') { gagal.push('lencana ' + lc); }
  if (EN && RE.test(tb + lc)) { gagal.push('BM bocor: ' + tb + ' | ' + lc); }
  if (out) { await ban.screenshot({ path: out + '/terhenti-' + (EN ? 'en' : 'bm') + '.png' }); }
  await pg.click('#p-gantung [data-act="prk-bebas"]'); await pg.waitForTimeout(300);
  const st = await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); return { myr: p.myr, bebas: p.lompat.prk[0].bebas }; });
  if (!st.bebas) { gagal.push('PRK Bebas tidak didaftar'); }
  const tb2 = await (await pg.$('#p-gantung')).innerText(); if (!EN && !/Anda calon Bebas/.test(tb2)) { gagal.push('banner selepas daftar: ' + tb2.slice(0, 200)); }
  if (EN && RE.test(tb2)) { gagal.push('BM bocor (selepas): ' + tb2); }
  if (er.length) { gagal.push('ralat ' + er.join(' | ')); }
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); } else { console.log('Ujian Keahlian Terhenti lulus.'); }
})();
