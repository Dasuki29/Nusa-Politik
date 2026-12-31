#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-pm-keluarga.js   (v17.08)
   Ujian pelayar (telefon): jumlah amanah bebas, jawatan parti PM, kerusi ahli keluarga.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-pm-keluarga.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian PM dan keluarga dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 50, sayap: 'utama', tahunAhli: 20 }); const pr = g.MyPolitikPRU.getPRU(S.loadPlayer()); pr.tahunPRU = 2032; pr.bulanPRU = 3; pr.hubunganGabungan = 10; pr.sejarah = [{ jenis: 'PARLIMEN', kerusi: S.loadPlayer().bahagian, hasil: 'menang', anda: 51.2, majoriti: 1234, tahun: 2028, bulan: 3 }]; pr.status = { jenis: 'MP', kerusi: S.loadPlayer().bahagian, sejakTahun: 2028, sejakBulan: 3, kerajaan: true }; pr.riwayat = [{ tahun: 2028, bulan: 3, jenis: 'PRU' }];
  P.tetap({ parti: 'UMNO', tahun: 2029, bulan: 3, ap: 30, ip: 900, myr: 60000, reputasi: 60, jawatan: 'Presiden', jawatanList: [{ jawatan: 'Presiden', kod: 'presiden', peringkat: 'pusat' }], pru: pr, kerusiNasional: { tahun: 2028, bulan: 3, parti: 70, rakan: 45, pembangkang: 103, bebas: 4, kerajaan: true } });
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; if (process.env.GELAP) { o.nusa_mod = 'gelap'; } return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    sel = sel || '.pg-kad'; const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|krisis|langkah|darurat|kemarahan|sebulan|penuh|katil|separa|mesyuarat|digantung|ditangguh|percuma|bertindak|tahap|bilion|dana|negeri|pilih|belanja|populariti|'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  const st = (f, a) => pg.evaluate(f, a);
  await st(() => { const q = MyPolitikSave.loadPlayer(), k = MyPolitikKeluarga.getK(q); k.saudara = [{ id: 's1', nama: 'Ujian Kakak binti Ahmad', j: 'P', lahir: 1985, tua: true, hub: 60, kerjaya: 'politik', aras: 3, pol: { parti: q.parti, aras: 4, kerusi: 'MP', ker: null, gel: 'Datuk', sej: [] } }]; q.keluarga = k; q.myr = 90000; if (q.kabinet) { q.kabinet.hasGovernmentRole = false; q.kabinet.roleLevel = null; } MyPolitikSave.savePlayer(q); MyPolitikPemerintah.prosesBulan(); NusaUI.gotoTab('profil'); });
  await pg.waitForTimeout(600); const t0 = await st(() => { const p = MyPolitikSave.loadPlayer(), a = performance.now(); for (let i = 0; i < 20; i++) { MyPolitikJemaah.senarai(p); } return (performance.now() - a) / 20; }); semak(t0 < 25, 'senarai kabinet ' + t0.toFixed(1) + ' ms');
  const pm = await st(() => { const p = MyPolitikSave.loadPlayer(), k = MyPolitikPemerintah.kini(p); return [k.pm.nama, k.pmParti, !!k.pusat && k.pusat.kami]; }); semak(pm[1], 'jawatan parti PM');
  await st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan', true); }); await pg.waitForTimeout(700); semak(await pg.$('.pg-kad'), 'kad Siapa memerintah'); await L('pm', '.pg-kad');
  await st(async () => { await MyPolitikKerusiParti.muat(); const q = MyPolitikSave.loadPlayer(); q.kerusiNasional = NusaPaparan.anggarKerusi(q, { tahun: 2028, bulan: 3 }, { pop: 60 }); MyPolitikSave.savePlayer(q); NusaUI.render(); NusaPaparan.render(MyPolitikSave.loadPlayer()); }); await pg.waitForTimeout(500); semak(await pg.$('#pp-kerusi [data-wk="buka"]'), 'butang: ' + await st(() => (document.getElementById('pp-kerusi') || {}).outerHTML)); await st(() => document.querySelector('#pp-kerusi [data-wk="buka"]').click()); await pg.waitForSelector('#modal.is-open .wk-l li'); await pg.fill('#modal [data-wk-cari]', 'Ujian Kakak'); await pg.waitForTimeout(500);
  const bk = await pg.textContent('#modal .wk-l'); semak(/Datuk Ujian Kakak/.test(bk) && (EN ? /older sister/ : /Kakak anda/).test(bk), 'kakak dalam senarai MP: ' + bk.slice(0, 120)); await L('mp', '#modal .wk-l'); await st(() => { for (const b of document.querySelectorAll('#modal button')) { if (/tutup|close/i.test(b.getAttribute('aria-label') || b.textContent)) { b.click(); break; } } });
  await st(() => { NusaUI.gotoTab('profil'); NusaUI.subProfil('keluarga', true); }); await pg.waitForTimeout(700); const klik = async (q) => { await st((x) => document.querySelector(x).click(), q); await pg.waitForTimeout(400); };
  await st(() => { document.querySelector('[data-kl-am]').value = '25750'; }); await klik('[data-kl="amanah:isi"]'); semak(await st(() => MyPolitikSave.loadPlayer().keluarga.amanah) === 25750, 'simpan jumlah sendiri'); await L('amanah', '.kl-am');
  await st(() => { document.querySelector('[data-kl-am]').value = '750'; }); await klik('[data-kl="keluar:isi"]'); semak(await st(() => MyPolitikSave.loadPlayer().keluarga.amanah) === 25000, 'keluarkan jumlah sendiri'); await L('amanah2', '.kl-am');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian PM dan keluarga lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
