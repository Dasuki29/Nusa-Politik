#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-parti-teras.js   (v16.83, baris 261, 318, 320, 324)
   Ujian pelayar (telefon): parti teras keluar gabungan (dua undian), gabungan baharu, rakan DUN, WARISAN, projek dipercepat.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-parti-teras.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Parti Teras dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|tidak|sudah|dalam|pada|atau|boleh|setiap|bulan|jawatan|perlu|pilih|menunggu|jawapan|sokongan|kerajaan|perubahan|tamat|mesyuarat|tindakan|pilihan|hilang|dipotong|teruskan)\\b';
function data(j) {
  P.daftar({ umur: 45, jantina: 'L', nama: 'Ahmad bin Uji' }); const R = g.MyPolitikPRU, wr = j === 'warisan', pm = j === 'pm', bebas = j === 'bebas';
  const pru = Object.assign({}, R.getPRU(S.loadPlayer()), { tahunPRU: 2034, bulanPRU: 2, sejarah: [{ tahun: 2029, bulan: 2, jenis: 'PARLIMEN', kerusi: 'X', hasil: 'menang' }], status: { jenis: 'MP', kerusi: 'X', kerajaan: true, sejakTahun: 2029, sejakBulan: 2 } });
  P.tetap({ negeri: wr ? 'Sabah' : 'Perak', tahun: 2030, bulan: 3, ap: 14, ip: 900, myr: 500000, reputasi: 80, kesetiaan: { akarUmbi: 60, ajk: 80, perwakilan: 90, atas: 50 }, pru: pru });
  if (bebas) { P.tetap({ mulaBebas: true }); } else { P.tetap({ parti: wr ? 'WARISAN' : j === 'pas' ? 'PAS' : 'UMNO', jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', sayap: null, pangkat: 12, tahun: 2029 }] }); }
  g.NusaPaparan.kemaskiniKerusi(S.loadPlayer());
  if (j === 'umno') { const kn = JSON.parse(JSON.stringify(S.loadPlayer().kerusiNasional)); kn.dun = { jumlah: 59, kerajaan: 26, bebas: 2, pembangkang: 31, negeri: 'Perak', pecah: { PH: 16, PN: 15 }, ubah: { PH: 0, PN: 0 } }; P.tetap({ kerusiNasional: kn }); }
  if (pm) { P.tetap({ kabinet: Object.assign({}, g.MyPolitikKabinet.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri' }) }); }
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
  const parti = async (k) => { await k.st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('parti', true); }); await k.pg.waitForTimeout(700); }, T = (k) => k.st(() => { const p = MyPolitikSave.loadPlayer(), t = MyPolitikTukarGabungan; return { k: t.kini(p), b: t.baharu(p), u: t.undiMenunggu(p), m: !!(p.tg && p.tg.mohon) }; });
  let k = await buka('umno'); await parti(k); await k.L('teras', '[data-tkg-kad-utama]'); await k.L('dun', '[data-tkg-dun]'); await k.klik('[data-tkg="buka:SOLO"]'); await k.L('mt', '#modal-isi'); await k.st(() => { MyPolitikTukarGabungan.CONFIG.UNDI.asas = 90; MyPolitikTukarGabungan.CONFIG.TERAS.asas = 90; }); await k.klik('[data-tkg="undi"]'); await k.pg.waitForTimeout(700); semak((await T(k)).u, 'menunggu undian khas'); await k.L('khas', '#modal-isi'); await k.klik('[data-tkg="sk:bangkang"]'); await k.klik('[data-tkg="khas"]'); await k.pg.waitForTimeout(500);
  semak((await T(k)).k === 'SOLO', 'bersendirian'); await k.L('solo', '[data-tkg-kad-utama]'); semak(await k.st(() => { const v = NusaPaparan.kerusiGabungan(MyPolitikSave.loadPlayer()); return v.BN + v.PH + v.PN + v.LAIN === 222 && NusaPaparan.labelBN(MyPolitikSave.loadPlayer()).pendek === 'UMNO'; }), 'kerusi 222'); await k.klik('[data-tkg-dun] [data-mj-buka="negeri"]'); await k.pg.waitForTimeout(600); semak(await k.st(() => !!MyPolitikMeja.mejaNegeri(MyPolitikSave.loadPlayer())), 'meja DUN dibuka'); await k.pg.close();
  k = await buka('pas'); await parti(k); await k.st(() => { MyPolitikTukarGabungan.CONFIG.UNDI.asas = 90; MyPolitikTukarGabungan.CONFIG.TERAS.asas = 90; }); await k.klik('[data-tkg="buka:BAHARU"]'); await k.klik('[data-tkg="undi"]'); await k.pg.waitForTimeout(700); await k.klik('[data-tkg="rk:0"]'); await k.klik('[data-tkg="rk:2"]'); await k.pg.fill('[data-tkg-in="nm"]', 'Gabungan Rakyat Baharu'); await k.pg.fill('[data-tkg-in="sk"]', 'GRB'); await k.L('baharu', '#modal-isi'); await k.klik('[data-tkg="khas"]'); await k.pg.waitForTimeout(400); semak((await T(k)).b, 'gabungan baharu'); await k.L('baharu2', '[data-tkg-kad-utama]'); await k.pg.close();
  k = await buka('warisan'); await parti(k); await k.L('warisan', '[data-tkg-kad-utama]'); await k.st(() => { MyPolitikTukarGabungan.CONFIG.UNDI.asas = 90; }); await k.klik('[data-tkg="buka:GAB"]'); await k.klik('[data-tkg="undi"]'); await k.pg.waitForTimeout(700); await k.klik('[data-tkg="g:PH"]'); await k.klik('[data-tkg="mohon"]'); semak((await T(k)).m, 'warisan memohon'); await k.pg.close();
  k = await buka('pm'); await k.st(() => { MyPolitikLegasiPM.mulaProjek('solar', 'buka'); NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan', true); }); await k.pg.waitForTimeout(700); semak(await k.st(() => { const p = MyPolitikSave.loadPlayer(); return p.lpm && p.lpm.projek[0].cara === 'buka' && MyPolitikLegasiPM.percepat('solar').ok && MyPolitikSave.loadPlayer().lpm.projek[0].cara === 'laju'; }), 'projek dipercepat'); await k.pg.close();
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Parti Teras lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
