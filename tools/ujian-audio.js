#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-audio.js   (v17.26)
   Ujian pelayar (Playwright): muzik latar: UMNO bermula dengan lagu parti, parti lain dengan lagu latar; giliran seterusnya; tiada mars dijana.
   Dilangkau (kod keluar 0) jika Playwright atau Chromium tiada. Guna: node tools/ujian-audio.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Audio dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = []; const semak = (ok, msg) => { if (!ok) { gagal.push(msg); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|perwakilan|kerusi|tiada|perlu|pilih|jelajah|dana|lantikan|kedekatan|keahlian|sumbangan)\b/i;
async function cuba(br, base, parti) {
  const ctx = await br.newContext({ viewport: { width: 420, height: 900 } }), pg = await ctx.newPage(), minta = [], ralat = [];
  pg.on('pageerror', (e) => ralat.push(e.message)); pg.on('request', (q) => { if (/\.mp3/.test(q.url())) { minta.push(q.url()); } });
  await pg.route('**/*', (rt) => { if (rt.request().url().startsWith(base)) { rt.continue(); } else { rt.abort(); } });
  await pg.goto(base + '/index.html'); await pg.waitForTimeout(1000);
  const P = require('./persekitaran'), g = P.muat(); P.daftar({ nama: 'Audio Uji' }); P.tetap({ parti });
  const kod = g.MyPolitikSlot.kod(g.MyPolitikSlot.eksport());
  await pg.click('[data-menu="slot"]'); await pg.waitForTimeout(400); await pg.click('#slp-imp summary'); await pg.fill('#slp-teks', kod); await pg.waitForTimeout(200); await pg.click('#slp-btn-import'); await pg.waitForTimeout(3000);
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  const pt = await pg.evaluate(() => MyPolitikSave.loadPlayer().parti);
  await pg.click('#mpa-bar .mpa-btn', { force: true }); await pg.waitForTimeout(1500);
  const on = await pg.evaluate(() => MyPolitikAudio.isPlaying()), n1 = minta.length; await pg.evaluate(() => MyPolitikAudio.seterusnya()); await pg.waitForTimeout(900); const lagi = minta.slice(n1), masih = await pg.evaluate(() => MyPolitikAudio.isPlaying());
  await ctx.close(); return { pt, minta, ralat, on, lagi, masih };
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] } : { args: ['--autoplay-policy=no-user-gesture-required'] });
  const u = await cuba(br, base, 'UMNO'); semak(u.pt === 'UMNO', 'pemain UMNO'); semak(u.minta.some((x) => /lagu-umno\.mp3/.test(x)), 'UMNO memuat lagu-umno.mp3');
  const m = await cuba(br, base, 'MCA'); semak(m.pt === 'MCA', 'pemain MCA (' + m.pt + ')'); semak(/latar-1\.mp3/.test(m.minta[0]), 'MCA: lagu BN atau latar: ' + m.minta[0]); semak(!m.minta.some((x) => /umno/.test(x)), 'MCA tiada lagu UMNO'); [u, m].forEach((z) => { semak(z.on && z.masih, z.pt + ' bermain'); semak(z.lagi.some((x) => /latar-|jom-/.test(x)), z.pt + ' giliran seterusnya: ' + z.lagi.join()); });
  { const M = require('../js/audio.js'), L = M.LAGU_PARTI; Object.keys(L).forEach((k) => { const s = M.senarai(k); semak(s.filter((x) => /latar-/.test(x)).length === 3, k + ': tiga lagu latar'); s.forEach((x) => semak(fs.existsSync(path.join(ROOT, x)), 'fail tiada: ' + x)); }); semak(M.senarai('PBB').length === 4, 'tanpa lagu parti: latar sahaja'); semak(M.senarai('PAS').filter((x) => /pas-/.test(x)).length === 2 && M.senarai('MIC').some((x) => /jom-mengundi/.test(x)), 'PAS dua lagu; Jom Mengundi untuk semua'); semak(!/createOscillator/.test(fs.readFileSync(path.join(ROOT, 'js/audio.js'), 'utf8')), 'mars dibuang'); }
  semak(fs.statSync(path.join(ROOT, 'assets/audio/lagu-umno.mp3')).size > 100000, 'fail lagu wujud');
  semak(u.ralat.concat(m.ralat).length === 0, 'ralat JavaScript: ' + u.ralat.concat(m.ralat).slice(0, 3).join(' | '));
  await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Audio lulus.'); process.exit(gagal.length ? 1 : 0);
})();
