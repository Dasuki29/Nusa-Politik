/* Nusa Politik service worker.
   v7.25: network-first supaya sentiasa dapat versi terkini; cache hanya sebagai sandaran luar talian.
   v8.0 : kerangka aplikasi (halaman, CSS, JS, ikon dan data peta utama) dicache semasa pemasangan supaya
          permainan boleh dibuka luar talian sejak lawatan pertama. Satu fail yang gagal dimuat tidak lagi
          menggagalkan pemasangan. Fail data besar lain (data/dun.json, data/dm-*.json) dicache selepas dimuat.
   Tukar VERSI apabila senarai ASAS berubah supaya cache lama dibuang. */
var VERSI = 'nusa-v17.66';
/* v16.00: fail besar yang hanya dimuat apabila digunakan; dibawa ke cache versi baharu supaya 3D kekal boleh dibuka luar talian. */
var KEKAL = ['js/dewan-3d-enjin.js?v=7f251762'];
var ASAS = [
  'index.html',
  'dashboard.html',
  '404.html',
  'privasi.html',
  'manifest.webmanifest',
  'css/style.css',
  'css/responsive.css',
  'css/tema.css',
  'css/susun.css',
  'css/tema-index.css',
  'css/rival.css',
  'css/map.css',
  'css/paparan.css',
  'css/telefon.css',
  'js/tema.js',
  'js/pwa.js',
  'js/data.js',
  'js/sayap.js',
  'js/save.js',
  'js/infra.js',
  'js/calendar.js',
  'js/avatar.js',
  'js/profesional.js',
  'js/parti-pratetap.js',
  'js/struktur.js',
  'js/kerabat.js',
  'data/psm-semenanjung.csv',
  'data/bersama-semenanjung.csv',
  'data/muda-semenanjung.csv',
  'data/pejuang-semenanjung.csv',
  'js/map.js',
  'js/slot.js',
  'js/slotpanel.js',
  'js/awan-config.js',
  'js/awan.js',
  'js/awan-ui.js',
  'js/awan-umum.js',
  'js/firebase-nusa.js',
  'js/menu.js',
  'js/latihan.js',
  'js/perlembagaan.js',
  'js/lz-string.js',
  'js/pejabat-khidmat.js',
  'js/keluarga-politik.js',
  'js/pembangkang-ui.js',
  'js/app.js',
  'js/i18n.js',
  'js/translations.js',
  'js/translations-acara.js',
  'js/translations-data.js',
  'js/translations-ui.js',
  'js/translations-baharu.js',
  'js/translations-perlembagaan.js',
  'js/translations-pindah.js',
  'js/tutorial-en.js',
  'assets/images/logo-ph.jpg',
  'assets/images/logo-pkr.png',
  'assets/images/logo-dap.svg',
  'assets/images/logo-amanah.png',
  'assets/images/logo-pas.svg',
  'assets/images/logo-pn.svg',
  'assets/images/logo-bersatu.png',
  'assets/images/logo-gerakan.png',
  'assets/images/logo-mipp.jpg',
  'assets/images/logo-wawasan.jpg',
  'js/pendidikan.js',
  'js/maklumbalas.js',
  'js/panduan.js',
  'js/parti.js',
  'js/sarawak.js',
  'js/translations-parti.js',
  'js/lompat.js',
  'js/parti-tamat.js',
  'assets/images/favicon.svg',
  'assets/images/favicon-32.png',
  'assets/images/favicon-192.png',
  'assets/images/apple-touch-icon.png',
  'assets/images/icon-512.png',
  'assets/images/kopi-qr.png',
  'assets/images/logo-pbk.png',
  'assets/images/bendera-pbk.png',
  'assets/images/logo-aspirasi.png',
  'assets/images/bendera-aspirasi.png',
  'assets/images/logo-pbds.png',
  'assets/images/bendera-pbds.png',
  'assets/images/logo-pwr.png',
  'assets/images/bendera-pwr.png',
  'assets/images/icon-maskable-512.png',
  'assets/images/logo.png',
  'assets/images/logo-nusa.svg',
  'assets/images/logo-pbb.png',
  'assets/images/logo-bn.png',
  'assets/images/logo-ppp.jpg',
  'assets/images/logo-berjasa.png',
  'assets/images/logo-psm.png',
  'assets/images/logo-bersama.png',
  'assets/images/logo-muda.png',
  'assets/images/logo-pejuang.png',
  'assets/images/logo-grs.png',
  'assets/images/logo-gagasan.png',
  'assets/images/logo-pbs.png',
  'assets/images/logo-upko.png',
  'assets/images/logo-ldp.png',
  'assets/images/logo-phrs.png',
  'assets/images/logo-pcs.png',
  'assets/images/logo-warisan.png',
  'assets/images/logo-pbrs.jpg',
  'assets/images/logo-kimma.png',
  'assets/images/logo-mmsp.png',
  'assets/images/logo-ipf.png',
  'assets/images/logo-miup.png',
  'assets/images/logo-gps.png',
  'assets/images/logo-prs.jpg',
  'assets/images/logo-supp.svg',
  'assets/images/logo-pdp.jpg',
  'assets/images/logo-psb.png',
  'assets/images/logo-mca.jpg',
  'assets/images/logo-mic.png',
  'assets/images/logo-placeholder.svg',
  'assets/fonts/anton.woff2',
  'assets/fonts/plus-jakarta-sans.woff2',
  'data/meta.json',
  'data/negeri.json',
  'data/parlimen.json',
  'data/demografi.json',
  'js/data-sarawak.js',
  'js/fetch-lokal.js',
  'data/pbb-sarawak.csv',
  'data/prs-sarawak.csv',
  'data/supp-sarawak.csv',
  'data/pdp-sarawak.csv',
  'data/psb-sarawak.csv',
  'data/mca-semenanjung.csv',
  'data/mic-semenanjung.csv',
  'data/pbb-dun.json',
  'js/asas-ui.js',
  'js/peringkat.js',
  'js/gabung/blok.js',
  'js/gabung/audio.js',
  'js/gabung/jawatan.js',
  'js/gabung/meeting.js',
  'js/gabung/putaran.js',
  'js/gabung/tutorial.js',
  'js/gabung/organisasi.js',
  'js/gabung/pru.js',
  'js/gabung/kabinet.js',
  'js/gabung/sarawak-premier.js',
  'js/gabung/jemaah-rakan.js',
  'js/gabung/solo-borneo.js',
  'js/gabung/sprm.js',
  'js/gabung/mca-data.js',
  'js/gabung/psm-data.js',
  'js/gabung/parti-kecil.js',
  'js/gabung/bersama.js',
  'js/gabung/grs.js',
  'js/gabung/pbrs.js',
  'js/gabung/dap.js',
  'js/gabung/pendidikan-ui.js',
  'js/gabung/pencen.js',
  'js/gabung/rundingan-parti.js',
  'js/gabung/usul-wakil.js',
  'js/gabung/panduan-ui.js',
  'js/gabung/lompat-ui.js',
  'js/gabung/senat-ui.js',
  'js/gabung/keluarga-politik-ui.js',
  'js/gabung/dewan-ui.js',
  'js/gabung/krisis-negara.js',
  'js/gabung/pejabat-khidmat-ui.js',
  'js/gabung/kosong-kerusi.js',
  'js/gabung/jatuh-rakan-ui.js',
  'js/gabung/paparan.js'
];

/* v17.58 (audit lag): kemas kini memuat turun hanya fail yang berubah. CAP = cincangan kandungan setiap fail (tools/cincang.js); fail yang sama disalin daripada cache versi lama. */
var KUNCI_CAP = '__cap.json', CAP = {"index.html":"360d83c5","dashboard.html":"e11c8ef3","404.html":"9ddb6135","privasi.html":"56b3359d","manifest.webmanifest":"0a7d6cf1","css/style.css":"a44a0171","css/responsive.css":"d232ae53","css/tema.css":"d42cb0f2","css/susun.css":"6cdf640b","css/tema-index.css":"fffcd5a0","css/rival.css":"8291db2d","css/map.css":"8f87d519","css/paparan.css":"f83e6675","css/telefon.css":"066a97ac","js/tema.js":"4eb59a5b","js/pwa.js":"210d62da","js/data.js":"1b6b7804","js/sayap.js":"264d17f0","js/save.js":"6fa1f760","js/infra.js":"d3d98b17","js/calendar.js":"e87056bf","js/avatar.js":"9e371264","js/profesional.js":"cc235132","js/parti-pratetap.js":"ac1977b8","js/struktur.js":"91dda576","js/kerabat.js":"ce50603c","data/psm-semenanjung.csv":"c5c8f76c","data/bersama-semenanjung.csv":"09cc60a4","data/muda-semenanjung.csv":"79dceb54","data/pejuang-semenanjung.csv":"0e06120c","js/map.js":"14d42b71","js/slot.js":"ba7216ae","js/slotpanel.js":"82e104a9","js/awan-config.js":"6c7e2c6f","js/awan.js":"2362e358","js/awan-ui.js":"3b13c34a","js/awan-umum.js":"bfbad046","js/firebase-nusa.js":"cca4f7e8","js/menu.js":"acb9a89e","js/latihan.js":"8c4da071","js/perlembagaan.js":"5360d08a","js/lz-string.js":"42d757d7","js/pejabat-khidmat.js":"8d6982ba","js/keluarga-politik.js":"2065d7e6","js/pembangkang-ui.js":"54f25c1f","js/app.js":"33381e20","js/i18n.js":"33225408","js/translations.js":"258aee70","js/translations-acara.js":"4c92a811","js/translations-data.js":"5fad2907","js/translations-ui.js":"b787e662","js/translations-baharu.js":"ae0eeec5","js/translations-perlembagaan.js":"2fe17ab6","js/translations-pindah.js":"fe3fd61c","js/tutorial-en.js":"d007e58a","assets/images/logo-ph.jpg":"37d93312","assets/images/logo-pkr.png":"f702bb13","assets/images/logo-dap.svg":"a407265a","assets/images/logo-amanah.png":"f69b852f","assets/images/logo-pas.svg":"4d7d7d42","assets/images/logo-pn.svg":"f2e1f949","assets/images/logo-bersatu.png":"998d4a37","assets/images/logo-gerakan.png":"17dce8bf","assets/images/logo-mipp.jpg":"338ec3f9","assets/images/logo-wawasan.jpg":"b916890e","js/pendidikan.js":"d926fde3","js/maklumbalas.js":"744dc333","js/panduan.js":"134749fe","js/parti.js":"f9df2f80","js/sarawak.js":"d6ccbf67","js/translations-parti.js":"73314522","js/lompat.js":"c0dd0dfa","js/parti-tamat.js":"c0a75d46","assets/images/favicon.svg":"fb0881a0","assets/images/favicon-32.png":"8ea0b0c8","assets/images/favicon-192.png":"3f2a6f8f","assets/images/apple-touch-icon.png":"237906b9","assets/images/icon-512.png":"301ade05","assets/images/kopi-qr.png":"59e0c7e6","assets/images/logo-pbk.png":"f7eca935","assets/images/bendera-pbk.png":"c7f0812b","assets/images/logo-aspirasi.png":"00fed8ca","assets/images/bendera-aspirasi.png":"cd42e012","assets/images/logo-pbds.png":"ea463e06","assets/images/bendera-pbds.png":"92c62a13","assets/images/logo-pwr.png":"667e18eb","assets/images/bendera-pwr.png":"31cad996","assets/images/icon-maskable-512.png":"3768de8c","assets/images/logo.png":"b6a3f8f1","assets/images/logo-nusa.svg":"fb0881a0","assets/images/logo-pbb.png":"3412d2f6","assets/images/logo-bn.png":"c69ed598","assets/images/logo-ppp.jpg":"3a733cf6","assets/images/logo-berjasa.png":"b480d355","assets/images/logo-psm.png":"fe2f637c","assets/images/logo-bersama.png":"640ca4a7","assets/images/logo-muda.png":"a15f3aef","assets/images/logo-pejuang.png":"c158751b","assets/images/logo-grs.png":"e6cb9a99","assets/images/logo-gagasan.png":"71fb73a0","assets/images/logo-pbs.png":"578d2b45","assets/images/logo-upko.png":"8e9e3ab2","assets/images/logo-ldp.png":"458ddced","assets/images/logo-phrs.png":"7be5efc8","assets/images/logo-pcs.png":"2ec4caab","assets/images/logo-warisan.png":"5f4b9bfb","assets/images/logo-pbrs.jpg":"4290d0de","assets/images/logo-kimma.png":"1f2e1abb","assets/images/logo-mmsp.png":"fd100801","assets/images/logo-ipf.png":"5a3babba","assets/images/logo-miup.png":"af5d7660","assets/images/logo-gps.png":"dc6d71c3","assets/images/logo-prs.jpg":"b5b3d812","assets/images/logo-supp.svg":"e723fada","assets/images/logo-pdp.jpg":"104bec18","assets/images/logo-psb.png":"5f9018c3","assets/images/logo-mca.jpg":"61e23388","assets/images/logo-mic.png":"0c8b081e","assets/images/logo-placeholder.svg":"92f7adec","assets/fonts/anton.woff2":"b2fc96ad","assets/fonts/plus-jakarta-sans.woff2":"1ff09e67","data/meta.json":"7b166524","data/negeri.json":"d007826e","data/parlimen.json":"f29b0b8b","data/demografi.json":"5906acb1","js/data-sarawak.js":"8ac70b46","js/fetch-lokal.js":"98c9c609","data/pbb-sarawak.csv":"4b33b0b0","data/prs-sarawak.csv":"a2718863","data/supp-sarawak.csv":"14adc4d5","data/pdp-sarawak.csv":"5b52a1ed","data/psb-sarawak.csv":"d2df6bd2","data/mca-semenanjung.csv":"28c9312a","data/mic-semenanjung.csv":"7482dda2","data/pbb-dun.json":"1813078d","js/asas-ui.js":"b7b78fcb","js/peringkat.js":"f158379a","js/gabung/blok.js":"e9d4ec15","js/gabung/audio.js":"c39a16d3","js/gabung/jawatan.js":"c5bebbd7","js/gabung/meeting.js":"766c60f6","js/gabung/putaran.js":"afd1499c","js/gabung/tutorial.js":"25f5725c","js/gabung/organisasi.js":"b155725d","js/gabung/pru.js":"828229ac","js/gabung/kabinet.js":"af963df2","js/gabung/sarawak-premier.js":"f724bfc6","js/gabung/jemaah-rakan.js":"19e0e086","js/gabung/solo-borneo.js":"87ec9caa","js/gabung/sprm.js":"66eceab6","js/gabung/mca-data.js":"01726185","js/gabung/psm-data.js":"890ef2da","js/gabung/parti-kecil.js":"ca74e710","js/gabung/bersama.js":"3613816d","js/gabung/grs.js":"533c6506","js/gabung/pbrs.js":"abf9c430","js/gabung/dap.js":"5dc91fc8","js/gabung/pendidikan-ui.js":"fbb75c26","js/gabung/pencen.js":"cefda49f","js/gabung/rundingan-parti.js":"434243fc","js/gabung/usul-wakil.js":"080cd9f5","js/gabung/panduan-ui.js":"3b9fa9b3","js/gabung/lompat-ui.js":"4e6f4241","js/gabung/senat-ui.js":"fff955c4","js/gabung/keluarga-politik-ui.js":"7647cb80","js/gabung/dewan-ui.js":"ac6bffba","js/gabung/krisis-negara.js":"de885f51","js/gabung/pejabat-khidmat-ui.js":"5f0b7f30","js/gabung/kosong-kerusi.js":"9f901bcb","js/gabung/jatuh-rakan-ui.js":"079ce77f","js/gabung/paparan.js":"3484d6b2"};/*CAP*/
var SAH = {};   // cincangan sebenar fail yang dimuat turun: fail separuh jalan atau basi tidak dikira sama pada kemas kini akan datang
function heks(b) { var o = '', a = new Uint8Array(b); for (var i = 0; i < 4; i++) { o += ('0' + a[i].toString(16)).slice(-2); } return o; }
function cincang(r) { return r.arrayBuffer().then(function (b) { return crypto.subtle.digest('SHA-256', b); }).then(heks); }
/* Cuba cache HTTP dahulu (fail yang baru dimuat oleh halaman tidak diambil dua kali); jika kandungannya bukan versi ini, ambil terus dari pelayan. */
function ambil(c, u) {
  var ada = self.crypto && crypto.subtle && CAP[u];
  function satu(mod) {
    return fetch(new Request(u, { cache: mod })).then(function (r) {
      if (!r || !r.ok) { return false; }
      if (!ada) { return c.put(u, r).then(function () { return true; }); }
      return cincang(r.clone()).then(function (h) { if (h !== CAP[u] && mod !== 'reload') { return false; } SAH[u] = h; return c.put(u, r).then(function () { return true; }); });
    });
  }
  return (ada ? satu('default') : Promise.resolve(false)).catch(function () { return false; }).then(function (ok) { return ok || satu('reload'); }).catch(function () { /* fail tiada atau rangkaian gagal: abaikan */ });
}
function lamaSedia() {
  return caches.keys().then(function (ks) {
    var l = ks.filter(function (k) { return k !== VERSI && /^nusa-v/.test(k); }); if (!l.length) { return null; }
    return Promise.all(l.map(function (k) { return caches.open(k).then(function (c) { return c.match(KUNCI_CAP).then(function (m) { return m ? m.json().then(function (j) { return { c: c, cap: j }; }) : null; }); }); })).then(function (r) { r = r.filter(Boolean); return r[r.length - 1] || null; });
  }).catch(function () { return null; });
}

self.addEventListener('install', function (e) {
  e.waitUntil(Promise.all([caches.open(VERSI), lamaSedia()]).then(function (z) {
    var c = z[0], lama = z[1];
    return Promise.all(ASAS.map(function (u) {
      if (lama && CAP[u] && lama.cap[u] === CAP[u]) { return lama.c.match(u).then(function (m) { return m ? c.put(u, m).then(function () { SAH[u] = CAP[u]; }) : ambil(c, u); }).catch(function () { return ambil(c, u); }); }
      return ambil(c, u);
    })).then(function () { return c.put(KUNCI_CAP, new Response(JSON.stringify(SAH), { headers: { 'Content-Type': 'application/json' } })); }).catch(function () { /* abai */ });
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    var lama = ks.filter(function (k) { return k !== VERSI && /^nusa-/.test(k); });
    return caches.open(VERSI).then(function (c) {
      return Promise.all(KEKAL.map(function (u) { return Promise.all(lama.map(function (k) { return caches.open(k).then(function (l) { return l.match(u); }).then(function (m) { return m ? c.put(u, m) : null; }); })); }));
    }).catch(function () { /* abai */ }).then(function () { return Promise.all(ks.filter(function (k) { return k !== VERSI; }).map(function (k) { return caches.delete(k); })); });
  }).then(function () { return self.clients.claim(); }));
});

/* v14.56 (audit prestasi): CACHE DAHULU bagi fail aplikasi. Setiap keluaran menukar VERSI, jadi cache = satu versi lengkap
   yang konsisten (halaman + skrip). Versi baharu dipasang di latar (pemasangan memuat ASAS dengan cache: 'reload'), kemudian
   halaman memaparkan bar "Versi baharu tersedia" (js/pwa.js, controllerchange). Lawatan semula: tiada muat turun skrip.
   Fail di luar cache dimuat dari rangkaian dan disimpan. Luar talian: halaman navigasi jatuh ke index.html. */
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin) { return; }       // abaikan Sheets, analitik dan fon luar
  if (r.headers.has('range')) { return; }                                         // v13.27: strim audio (206) tidak boleh disimpan dalam cache
  if (/\/sw\.js$/.test(u.pathname)) { return; }
  e.respondWith(caches.open(VERSI).then(function (c) {
    return c.match(r, { ignoreSearch: r.mode === 'navigate' }).then(function (m) {
      if (m) { return m; }
      return fetch(r).then(function (res) {
        if (res && res.ok && res.type === 'basic') { c.put(r, res.clone()); }
        return res;
      }).catch(function () {
        return r.mode === 'navigate' ? c.match('index.html').then(function (x) { return x || Response.error(); }) : Response.error();
      });
    });
  }));
});
