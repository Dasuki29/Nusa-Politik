#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-baiki-1713.js   (v17.13; v17.14: keluarkan simpanan bank)
   Ujian pelayar (telefon): pegawai untuk Perdana Menteri, caruman gaji dalam penyata parti, nama adik-beradik ikut bapa.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-baiki-1713.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian baiki 17.13 dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ nama: 'Haziq Bakri', jantina: 'L', umur: 50, sayap: 'utama', tahunAhli: 20 }); const pr = g.MyPolitikPRU.getPRU(S.loadPlayer()); pr.tahunPRU = 2032; pr.bulanPRU = 3; pr.hubunganGabungan = 10; pr.riwayat = [{ tahun: 2028, bulan: 3, jenis: 'PRU' }];
  P.tetap({ parti: 'UMNO', tahun: 2029, bulan: 3, ap: 30, ip: 900, myr: 60000, reputasi: 60, jawatan: 'Presiden', jawatanList: [{ jawatan: 'Presiden', kod: 'presiden', peringkat: 'pusat' }], pru: pr, kerusiNasional: { tahun: 2028, bulan: 3, parti: 70, rakan: 45, pembangkang: 103, bebas: 4, kerajaan: true } });
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; if (process.env.GELAP) { o.nusa_mod = 'gelap'; } return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    sel = sel || '.pjm-kad'; const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|krisis|langkah|darurat|kemarahan|sebulan|penuh|katil|separa|mesyuarat|digantung|ditangguh|percuma|bertindak|tahap|bilion|dana|negeri|pilih|belanja|populariti|'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  const st = (f, a) => pg.evaluate(f, a), K = async (q) => { await st(() => document.querySelectorAll('.pjm-kad details').forEach((d) => { d.open = true; })); await pg.click('.pjm-kad ' + q); await pg.waitForTimeout(400); }, x = () => st(() => MyPolitikPejabatMenteri.ambil(MyPolitikSave.loadPlayer())), pergi = () => st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan', true); document.querySelectorAll('.pjm-kad details').forEach((d) => { d.open = true; }); }).then(() => pg.waitForTimeout(600));
  await st(() => { Math.random = () => 0; MyPolitikKabinet.lantikKanan('PERDANA_MENTERI'); const q = MyPolitikSave.loadPlayer(), r = MyPolitikPRU.getPRU(q), k = MyPolitikKeluarga.getK(q); r.status = { jenis: 'MP', kerusi: q.bahagian, sejakTahun: 2028, sejakBulan: 3, kerajaan: true }; q.pru = r;
    k.kaum = 'melayu'; k.ibubapa.ayah.nama = 'Muhammad Akmal'; k.ibubapa.ayah.tetap = true; k.saudara = [{ id: 's0', nama: 'Fahmi bin Shahrir', j: 'L', lahir: 1990, kerjaya: 'guru' }, { id: 's1', nama: 'Nurul Huda binti Shahrir', j: 'P', lahir: 1992, kerjaya: 'guru' }]; k.namaDiset = { ayah: 1, s0: 1, s1: 1 }; q.keluarga = k; MyPolitikSave.savePlayer(q); NusaUI.render(); });
  await pergi(); await st(() => document.querySelectorAll('.pjm-kad details').forEach((d) => { d.open = true; })); await L('pm'); semak(!(await pg.$('.pjm-kad [data-pjm^="terima:"]')), 'PM tiada jawatan pengerusi'); await K('[data-pjm="lantik:setpol"]'); await K('[data-pjm="lantik:khas"]'); semak(Object.keys((await x()).peg).length === 2, 'dua pegawai');
  await st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('parti', true); document.querySelectorAll('details').forEach((d) => { d.open = true; }); }); await pg.waitForTimeout(400); await L('dana', '.kp-kad'); semak(new RegExp(EN ? 'Your salary contribution' : 'Caruman gaji anda').test(await st(() => (document.querySelector('.kp-kad') || {}).textContent || '')), 'baris caruman');
  await st(() => { NusaUI.gotoTab('profil'); if (NusaUI.subProfil) { NusaUI.subProfil('keluarga', true); } document.querySelectorAll('.kp2-kad details').forEach((d) => { d.open = true; }); }); await pg.waitForTimeout(400); const kt = await st(() => (document.querySelector('.kp2-kad') || {}).textContent || ''); semak(/Fahmi bin Muhammad Akmal/.test(kt) && /Nurul Huda binti Muhammad Akmal/.test(kt), 'nama adik-beradik: ' + kt.slice(0, 200)); if (await pg.isVisible('.kp2-kad')) { await L('nama', '.kp2-kad'); }
  // v17.14 (baris 391): keluarkan simpanan bank, termasuk jumlah bertanda koma
  await st(() => { const q = MyPolitikSave.loadPlayer(), w = MyPolitikKewangan.getKW(q); w.bank.simpanan = 3719494.45; q.kw = w; q.ap = 0; MyPolitikSave.savePlayer(q); NusaUI.gotoTab('profil'); NusaUI.subProfil('peribadi', true); const d = document.querySelector('details[data-lipat="pf-harta"]'); if (d) { d.open = true; } }); await pg.waitForTimeout(400);
  if (!(await pg.$('.kw-isi [data-kw="keluar"]'))) { await pg.click('[data-kw="tab"][data-id="bank"]'); await pg.waitForTimeout(300); } await L('bank', '.kw-isi');
  const duit = () => st(() => { const q = MyPolitikSave.loadPlayer(); return [Math.round(q.myr), Math.round(MyPolitikKewangan.getKW(q).bank.simpanan * 100) / 100]; }), d0 = await duit(), isi = pg.locator('.kw-borang', { has: pg.locator('[data-kw="keluar"]') }).locator('.kw-n');
  await isi.fill('RM 100,000'); await pg.click('[data-kw="keluar"]'); await pg.waitForTimeout(300); let d1 = await duit(); semak(d1[0] === d0[0] + 100000 && d1[1] === 3619494.45, 'keluarkan 100,000: ' + d1);
  await pg.click('[data-kw="keluar-semua"]'); await pg.waitForTimeout(300); d1 = await duit(); semak(d1[0] === d0[0] + 3719494 && d1[1] < 1, 'keluarkan semua: ' + d1);
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian baiki 17.13 lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
