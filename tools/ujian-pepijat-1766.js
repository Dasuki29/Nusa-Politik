#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-pepijat-1766.js   (v17.66, baris 477-535)
   Ujian pelayar: kerusi GPS, keluarga waris, penyata media sosial, label peta. EN=1, GELAP=1, SKRIN=awalan.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Belanja Sasaran dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|kerusi|tiada|perlu|pilih|dana|giliran|gelaran|rawatan|jawatan|naik)\b/i;
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox'] } : {}), pg = await (await br.newContext({ viewport: { width: 420, height: 900 } })).newPage();
  const ralat = []; pg.on('pageerror', (e) => ralat.push(e.message));
  await pg.route('**/*', (rt) => { if (rt.request().url().startsWith(base)) { rt.continue(); } else { rt.abort(); } });
  await pg.goto(base + '/index.html'); await pg.waitForTimeout(1000);
  const P = require('./persekitaran'), g = P.muat(); P.daftar({ nama: 'Uji Baharu', umur: 45 }); P.tetap({ nama: 'Ahmad bin Ali', parti: 'UMNO', negeri: 'Johor' });
  const kod = g.MyPolitikSlot.kod(g.MyPolitikSlot.eksport());
  await pg.click('[data-menu="slot"]'); await pg.waitForTimeout(400); await pg.click('#slp-imp summary'); await pg.fill('#slp-teks', kod); await pg.waitForTimeout(200); await pg.click('#slp-btn-import'); await pg.waitForTimeout(3000);
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  if (process.env.EN) { await pg.evaluate(() => { (window.MyPolitikI18n || window.NusaI18n).setLanguage('EN'); }); await pg.waitForTimeout(600); }
  if (process.env.GELAP) { await pg.evaluate(() => document.documentElement.setAttribute('data-skema', 'gelap')); }
  const set = async (o) => { await pg.waitForFunction(() => window.NusaUI && NusaUI.render, null, { timeout: 60000 }); await pg.evaluate((x) => { MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: x }); NusaUI.render(); }, o); await pg.waitForTimeout(350); };
  const ke = async (t, s) => { await pg.evaluate(([a, b]) => { NusaUI.gotoTab(a); const x = document.querySelector('[data-act="tn-sub"][data-v="' + b + '"]'); if (a === 'tindakan' && x) { x.click(); } else if (a === 'profil' && NusaUI.subProfil) { NusaUI.subProfil(b, true); } document.querySelectorAll('.panel details, [id^="panel-"] details').forEach((d) => { d.open = true; }); }, [t, s]); await pg.waitForTimeout(450); };
  const cek = async (sel, nama) => { await pg.evaluate((s) => { if (s !== '#modal') { const n = document.querySelector('#modal.is-open .modal__close, #modal.is-open [aria-label="Tutup"], #modal.is-open [aria-label="Close"]'); if (n) { n.click(); } } document.querySelectorAll('.toast').forEach((t) => t.remove()); }, sel); await pg.waitForTimeout(200); const r = await pg.evaluate(([s, re, en]) => { const e = document.querySelector(s); if (!e) { return 'tiada ' + s; } const o = []; if (document.documentElement.scrollWidth > 421) { o.push('melimpah ' + document.documentElement.scrollWidth); } if (en) { const R = new RegExp(re, 'i'), w = document.createTreeWalker(e, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && R.test(t) && !n.parentElement.closest('[data-i18n-skip],script,style,option')) { o.push(t.slice(0, 140)); } } } return o.join(' ## '); }, [sel, BM.source, !!process.env.EN]); semak(!r, nama + ': ' + r); if (process.env.SKRIN) { const e = await pg.$(sel); if (e) { await pg.evaluate((q) => document.querySelector(q).scrollIntoView({ block: 'start', behavior: 'instant' }), sel); await pg.evaluate(() => window.scrollBy(0, -140)); await pg.waitForTimeout(150); await pg.screenshot({ path: process.env.SKRIN + nama + '.png' }); } } };
  const J = [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2030 }], klik = async (sel) => { const b = await pg.$(sel); semak(!!b, 'butang ' + sel); if (b) { await pg.evaluate((x) => document.querySelector(x).click(), sel); await pg.waitForTimeout(350); } };
  await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' });

  await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' });
  await set({ parti: 'PKR', negeri: 'Sarawak', tahun: 2031, bulan: 3, ap: 20, myr: 90000 });
  await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(), t = p.tahun, i = t * 12 + p.bulan; p.nama = 'Hakim bin Osman'; p.pru = MyPolitikPRU.getPRU(p); p.pru.sejarah = [{ jenis: 'PARLIMEN', kerusi: 'Uji', hasil: 'kalah', tahun: 2031, bulan: 2 }];
    p.kerusiNasional = NusaPaparan.anggarKerusi(p, { tahun: 2031, bulan: 2 }, { pop: 60, negeri: 'Sarawak' }); p.sosial = { pengikut: 200000, akhirHantar: i, bulan: i, kali: 1, pengurus: true };
    p.keluarga = { kaum: 'melayu', anak: [{ id: 'a1', nama: 'Amir bin Hakim', j: 'L', lahir: t - 30, minat: 50, kahwin: true, menantu: { nama: 'Aina binti Zul', j: 'P', jenis: 'profesional' }, cucu: [{ nama: 'Danial bin Rosli', j: 'L', lahir: t - 3 }] }], ibubapa: { ayah: { nama: 'Osman bin Daud', lahir: t - 70, hidup: true, tetap: true, kerjaya: 'Pesara guru' }, ibu: { nama: 'Minah binti Said', lahir: t - 68, hidup: true } } };
    p.dinasti = { nama: 'Dinasti Osman', tahunMula: t, generasi: [{ nama: 'Osman bin Daud', j: 'L', hingga: t - 1, umur: 69, jawatan: 'Ketua Bahagian', kerajaan: 'Menteri Besar Johor' }] }; MyPolitikSave.savePlayer(p); NusaUI.render(); }); await pg.waitForTimeout(600);
  const ks = await pg.evaluate(() => NusaPaparan.htmlKerusi ? NusaPaparan.htmlKerusi(MyPolitikSave.loadPlayer()) : document.body.innerHTML); semak(/GPS/.test(ks), 'GPS dalam kad kerusi'); semak(await pg.evaluate(() => MyPolitikWakil.wakilDUN(MyPolitikSave.loadPlayer()).kerusi.filter((z) => z.blokNama === 'GPS').length) >= 42, 'GPS dalam senarai ADUN');
  await ke('profil', 'keluarga'); const kt = await pg.evaluate(() => document.querySelector('.tn-pane[data-sub="keluarga"]').textContent);  semak(await pg.evaluate(() => MyPolitikKeluarga.getK(MyPolitikSave.loadPlayer()).anak[0].cucu[0].nama) === 'Danial bin Amir', 'nama cucu'); semak((process.env.EN ? /Former\s+Menteri Besar/ : /Bekas\s+Menteri Besar Johor/).test(kt), 'pekerjaan ayah'); await cek('.tn-pane[data-sub="keluarga"]', 'keluarga');
  semak(await pg.evaluate(() => JSON.stringify(MyPolitikPendapatan.penyata(MyPolitikSave.loadPlayer())).includes('Pendapatan media sosial')), 'penyata media sosial');
  await pg.evaluate(() => NusaUI.gotoTab('peta')); await pg.waitForTimeout(2500); const pt = await pg.evaluate(() => (document.querySelector('#peta-host') || document.body).textContent); semak((process.env.EN ? /Lobbying effect/ : /Kesan lobi/).test(pt), 'label peta'); await pg.screenshot({ path: (process.env.SKRIN || '/tmp/ui/x_') + 'peta.png' });
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 4).join(' | ')); await br.close(); srv.close(); console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian pepijat-1766 lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message.slice(0, 400)); process.exit(1); });
