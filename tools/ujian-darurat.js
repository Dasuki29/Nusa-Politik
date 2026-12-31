#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-darurat.js   (v17.01)
   Ujian pelayar (telefon): kemarahan rakyat, rusuhan, permohonan dan tempoh darurat, gelombang kedua wabak, pemulihan dan pembangkang.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-darurat.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian darurat dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 50, sayap: 'utama', tahunAhli: 20 });
  P.tetap({ parti: 'UMNO', tahun: 2028, bulan: 11, ap: 30, ip: 900, myr: 60000, reputasi: 60, jawatan: 'Presiden', kerusiNasional: { parti: 70, rakan: 52, pembangkang: 95, bebas: 5, kerajaan: true, tahun: 2026, bulan: 11 } });
  const k = g.MyPolitikKabinet.getKabinet(S.loadPlayer()); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri', lobi: null, acara: null });
  P.tetap({ kabinet: k, krisisNegara: { dana: 3, danaTahun: 2028, tebat: {}, akhir: 0, rekod: [], aktif: null }, darurat: { marah: 72, panas: 1, sebab: { harga: 24, janji: 18, skandal: 12, popular: 18, krisis: 0 } } });
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; if (process.env.GELAP) { o.nusa_mod = 'gelap'; } return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    sel = sel || '.kn-kad'; const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|krisis|langkah|darurat|kemarahan|sebulan|penuh|katil|separa|mesyuarat|digantung|ditangguh|percuma|bertindak|tahap|bilion|dana|negeri|pilih|belanja|populariti|'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  const st = (f, a) => pg.evaluate(f, a), K = async (q) => { await pg.click('.kn-kad ' + q); await pg.waitForTimeout(300); }, set = async (o) => { await pg.evaluate((x) => { Math.random = () => 0; const q = MyPolitikSave.loadPlayer(); Object.assign(q, x); q.ap = 30; MyPolitikSave.savePlayer(q); NusaUI.render(); }, o); await pg.waitForTimeout(300); };
  const kr = (id, t, o) => ({ dana: 3, danaTahun: 2028, akhir: 0, rekod: [], tebat: {}, aktif: Object.assign({ id: id, negeri: id === 'rusuhan' ? 'Selangor' : '', fasa: 'tindakan', tahap: t, puncak: t, mula: 2028 * 12 + 10, sej: [t], guna: {}, kejutSudah: [] }, o) }), baca = (f) => st((x) => { let q = MyPolitikSave.loadPlayer(); x.split('.').forEach((z) => { q = q && q[z]; }); return q; }, f);
  await st(() => { NusaUI.gotoTab('tindakan'); }); await pg.waitForTimeout(400); await L('marah'); await K('[data-drt="reda:jumpa"]'); semak(await baca('darurat.marah') === 57, 'kemarahan −15'); await L('marah2');
  await set({ darurat: { marah: 20 }, krisisNegara: kr('rusuhan', 58) }); await L('rusuhan'); await K('[data-kn="langkah:polis"]'); await K('[data-kn="langkah:damai"]'); await L('rusuhan2'); await K('[data-kn="mesy"]'); semak((await baca('krisisNegara.aktif.langkah')).length === 2, 'dua langkah');
  await set({ krisisNegara: kr('rusuhan', 86) }); await L('mohon'); await K('[data-drt="mohon:negara"]'); await L('modal', '#modal .modal'); await st(() => { const b = document.querySelectorAll('#modal-kaki button'); b[b.length - 1].click(); }); await pg.waitForTimeout(500); semak(await baca('darurat.jenis') === 'negara', 'darurat diperkenan'); await L('darurat');
  for (const l of ['polis', 'kurung', 'damai']) { await K('[data-kn="langkah:' + l + '"]'); } await K('[data-kn="mesy"]'); semak((await baca('krisisNegara.aktif.langkah')).length === 3, 'tiga langkah semasa darurat'); await K('[data-drt="lanjut"]'); semak(await baca('darurat.lanjut') === 1, 'dilanjutkan'); await K('[data-drt="tamat"]'); semak(!(await baca('darurat.jenis')), 'ditamatkan');
  await set({ krisisNegara: kr('wabak', 66, { gelombang: 2 }), darurat: { marah: 10 } }); await L('wabak');
  await set({ krisisNegara: { dana: 3, danaTahun: 2028, rekod: [], pulih: { id: 'rusuhan', negeri: 'Johor', gred: 'B', belanja: 1.2, puncak: 66, tempoh: 3, pop: 3, rep: 1 } } }); await L('pulih'); await K('[data-kn="pulih:siasat"]'); semak(!(await pg.$('.kn-kad')), 'kad ditutup');
  await st(() => { const q = MyPolitikSave.loadPlayer(); q.kabinet = { hasGovernmentRole: false }; q.pru = q.pru || {}; q.pru.status = { jenis: 'MP', kerusi: 'Pekan', kerajaan: false }; MyPolitikSave.savePlayer(q); }); await set({ krisisNegara: kr('rusuhan', 60) }); await L('lawan'); await K('[data-kn="buat:bantu"]');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian darurat lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
