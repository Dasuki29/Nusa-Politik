/* ==========================================================================
   Nusa Politik — js/skandal.js   (v17.23, maklum balas baris 396 dan 398, mockup v17-tahap-skandal)
   Skandal wang, kuasa dan kakitangan dengan TAHAP BUKTI. Tiada skandal seks, tiada keganasan, tiada ugutan. Semua peristiwa rekaan.
     Tahap 1 Khabar angin (bukti bawah 40, Reputasi -1) · 2 Dokumen kabur (40-74, -3) · 3 Bukti penuh (75+, -8, ditambah hutang kredibiliti).
     Tuduhan boleh BENAR atau PALSU (pemain tahu). Peluang benar ikut Risiko SPRM. Tuduhan palsu tidak melepasi bukti 60 dan reda selepas 4 bulan.
     Jawapan (sekali sebulan): nafi (benar: hutang +20, bukti naik separuh bulan ini; palsu: 70% selesai) · dedah semuanya · alih perhatian (3 bulan) · minta maaf.
     Bukti penuh: bercuti 6 bulan (kesan Reputasi dipulangkan separuh, AP -2 sebulan) atau bertahan (undi parti; kalah = digantung).
     Pemulihan nama: 0 hingga 100. Khidmat kawasan +5 sebulan, temu bual jujur +10 sekali, sendiri +2 sebulan. Penuh: Reputasi +3.
     Skandal lawan: sampul tanpa nama. Sahkan (3 bulan, kemudian dedah tanpa risiko), dedah sekarang (40% fitnah: disaman), buang (Integriti +1).
   State p.skandal = { kini:{ id, benar, bukti, tahap, mula, nafi, alih, jawab, rep }, putus, cuti, hutang, pulih:{ n, temu, khidmat }, lawan:{ id, tahap, siap, mula }, akhir, log }.
   ANDAIAN: semua angka penyeimbang simulasi.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikSkandal = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function SP() { return modul('MyPolitikSPRM', 'sprm.js'); }
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  var rngLalai = null; function rng(o) { return (o && o.rng) || rngLalai || Math.random; }
  var CONFIG = {
    PELUANG: { asas: 0.012, risiko: 0.0004, jeda: 18, benar: 0.25, perRisiko: 0.0065 }, NAIK: [10, 20], AWAL: [18, 30], TAHAP: [{ had: 0, nama: 'Khabar angin', ikon: '🗞️', rep: -1 }, { had: 40, nama: 'Dokumen kabur', ikon: '📄', rep: -3 }, { had: 75, nama: 'Bukti penuh', ikon: '🎥', rep: -8 }],
    PALSU: { had: 60, bulan: 4, nafi: 0.7 }, HUTANG: { nafi: 20, kadar: 0.15, susut: 2 }, KOS: { nafi: 1, dedah: 2, alih: 2, maaf: 1 }, DEDAH: { reputasi: -3, pulih: 50 }, MAAF: { reputasi: -2, akar: 2, bukti: -20 }, ALIH: 3,
    CUTI: { bulan: 6, ap: 2 }, PULIH: { khidmat: 5, temu: 10, sendiri: 2, tamat: 3 }, LAWAN: { peluang: 0.03, jeda: 18, sah: 3, ap: 2, fitnah: 0.4, saman: 20000, rep: 4, repCepat: 2, repKalah: -4, integriti: 1 }
  };
  var JENIS = [
    { id: 'tender', ikon: '📦', nama: 'Tender kepada sahabat lama', isi: 'Portal berita bertanya tentang tender kepada sahabat lama anda.', kerajaan: true }, { id: 'melobi', ikon: '📱', nama: 'Mesej melobi bocor', isi: 'Tangkapan layar perbualan anda dengan seorang peniaga tersebar.', kerajaan: true },
    { id: 'pegawai', ikon: '🧑‍💼', nama: 'Pegawai yang tidak pernah hadir', isi: 'Seorang pekerja pejabat anda dikatakan menerima gaji tanpa bekerja.' }, { id: 'kenderaan', ikon: '🚐', nama: 'Kenderaan pejabat untuk cuti keluarga', isi: 'Gambar kenderaan pejabat anda di tempat peranginan menjadi bualan.' },
    { id: 'resit', ikon: '🧾', nama: 'Resit program yang hilang', isi: 'Bekas bendahari mendakwa resit satu program besar tidak lengkap.' }, { id: 'saudara', ikon: '👥', nama: 'Jawatan untuk saudara', isi: 'Seorang saudara anda dikatakan mendapat kerja tanpa temu duga.' },
    { id: 'kakitangan', ikon: '😠', nama: 'Layanan buruk kepada kakitangan', isi: 'Tiga bekas pegawai mendakwa anda sering menengking mereka.' }
  ];
  var LAWAN = [{ id: 'tender', nama: 'Dokumen tentang tender seorang menteri' }, { id: 'resit', nama: 'Resit palsu program seorang wakil rakyat lawan' }, { id: 'saudara', nama: 'Senarai saudara seorang ketua lawan yang mendapat jawatan' }];
  function jenis(id) { return JENIS.filter(function (z) { return z.id === id; })[0] || JENIS[0]; }
  function ambil(p) { var x = p && p.skandal && typeof p.skandal === 'object' ? salin(p.skandal) : {}; x.kini = x.kini || null; x.hutang = Number(x.hutang) || 0; x.pulih = x.pulih || null; x.lawan = x.lawan || null; x.cuti = Number(x.cuti) || 0; x.akhir = Number(x.akhir) || 0; x.lawanAkhir = Number(x.lawanAkhir) || 0; x.log = Array.isArray(x.log) ? x.log.slice(-6) : []; return x; }
  function tahap(b) { return b >= CONFIG.TAHAP[2].had ? 2 : b >= CONFIG.TAHAP[1].had ? 1 : 0; }
  function kesanPenuh(x) { return CONFIG.TAHAP[2].rep - Math.round(x.hutang * CONFIG.HUTANG.kadar); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function simpan(x, kes, nama, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!nama, pindahan: true, patch: Object.assign({ skandal: x }, patch || {}), log: nama ? { tindakan: 'skandal', nama: nama, peringkat: 'ahli' } : undefined }); }
  function catat(x, p, m) { x.log = x.log.concat([{ tahun: p.tahun, bulan: p.bulan, m: m }]).slice(-6); }
  function kerajaan(p) { var K = KB(); return !!(K && K.getKabinet && K.getKabinet(p).hasGovernmentRole); }
  function statusParti(p) { try { return ET().getEtika(p).status || 'baik'; } catch (e) { return 'baik'; } }
  function pangkat(p) { var J = modul('MyPolitikJawatan', 'jawatan.js'); try { return Number(J.pangkatTertinggi(p, 'utama')) || 0; } catch (e) { return 0; } }
  function wakil(p) { var P = modul('MyPolitikPRU', 'pru.js'); try { return P.semuaStatus(p).length > 0; } catch (e) { return false; } }
  function sekat(p) { return !p || p.tamat || p.mulaBebas || (p.duta && p.duta.aktif) || (p.tyt && p.tyt.aktif) || (SP() && (SP().dipenjara(p) || SP().bercuti(p))); }
  /** Tokoh yang cukup dikenali untuk menjadi berita. */
  function layak(p) { return !sekat(p) && (kerajaan(p) || wakil(p) || pangkat(p) >= 6); }
  function mula(p, x, r) {
    var gov = kerajaan(p), l = JENIS.filter(function (z) { return gov || !z.kerajaan; }), j = l[Math.floor(r() * l.length)], C = CONFIG, rs = SP() ? SP().risiko(p) : 0;
    x.kini = { id: j.id, benar: r() < C.PELUANG.benar + rs * C.PELUANG.perRisiko, bukti: Math.round(C.AWAL[0] + r() * (C.AWAL[1] - C.AWAL[0])), tahap: 0, mula: idx(p), nafi: 0, alih: 0, jawab: 0 }; catat(x, p, 'Khabar angin: ' + j.nama); return j;
  }
  function tamat(x, p, n, m) { x.kini = null; x.akhir = idx(p); if (n !== null) { x.pulih = { n: n, temu: false, khidmat: 0 }; } catat(x, p, m); }
  function semak(p, id) {
    var x = ambil(p), k = x.kini, C = CONFIG; if (sekat(p)) { return 'Tidak tersedia.'; }
    if (id === 'khidmat' || id === 'temu') { return !x.pulih ? 'Tiada label skandal.' : id === 'temu' ? (x.pulih.temu ? 'Sekali sahaja.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : '') : x.pulih.khidmat === idx(p) ? 'Sekali sebulan.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
    if (/^l-/.test(id)) { return !x.lawan || (id === 'l-sah' && x.lawan.tahap !== 'baharu') || (id === 'l-dedah' && x.lawan.tahap !== 'sah') || (id === 'l-kini' && x.lawan.tahap !== 'baharu') ? 'Pilihan tidak sah.' : id === 'l-sah' && (Number(p.ap) || 0) < C.LAWAN.ap ? 'AP tidak mencukupi.' : ''; }
    if (!k) { return 'Tiada skandal.'; } if (id === 'cuti' || id === 'tahan') { return !x.putus ? 'Pilihan tidak sah.' : id === 'tahan' && statusParti(p) !== 'baik' ? 'Keahlian parti anda tidak aktif.' : ''; }
    if (!C.KOS[id] || x.putus) { return 'Pilihan tidak sah.'; } return k.jawab === idx(p) ? 'Anda sudah menjawab bulan ini.' : id === 'alih' && k.alih > idx(p) ? 'Sedang berjalan.' : (Number(p.ap) || 0) < C.KOS[id] ? 'AP tidak mencukupi.' : '';
  }
  function peluangTahan(p) { var ks = p.kesetiaan || {}; return Math.round(clamp(0.05 + (Number(ks.ajk) || 0) / 200 + (Number(ks.perwakilan) || 0) / 250, 0.1, 0.9) * 100); }
  function buat(id, o) {
    var p = S().loadPlayer(), e = semak(p, id), C = CONFIG, x, k, kes = {}, m, r, h, R = rng(o); if (e) { return gagal(e); } x = ambil(p); k = x.kini;
    if (id === 'khidmat' || id === 'temu') { kes.ap = -1; x.pulih.n = Math.min(100, x.pulih.n + C.PULIH[id]); if (id === 'temu') { x.pulih.temu = true; } else { x.pulih.khidmat = idx(p); } h = simpan(x, kes, id === 'temu' ? 'Temu bual jujur' : 'Khidmat kawasan'); return h.ok ? { ok: true, mesej: 'Pemulihan nama +' + C.PULIH[id] + '.' } : gagal(h); }
    if (/^l-/.test(id)) { return buatLawan(p, x, id, R); }
    if (id === 'cuti') { r = k.rep || 0; kes.reputasi = Math.round(-r / 2); x.cuti = idx(p) + C.CUTI.bulan; x.putus = false; tamat(x, p, 0, 'Bercuti daripada jawatan'); h = simpan(x, kes, 'Bercuti kerana skandal'); return h.ok ? { ok: true, mesej: 'Anda bercuti selama ' + C.CUTI.bulan + ' bulan. Reputasi +' + kes.reputasi + ' dipulihkan.' } : gagal(h); }
    if (id === 'tahan') {
      var ya = R() * 100 < peluangTahan(p); x.putus = false; tamat(x, p, 0, ya ? 'Parti mengekalkan anda' : 'Parti menggantung anda'); h = simpan(x, {}, 'Bertahan selepas skandal'); if (!h.ok) { return gagal(h); } if (!ya) { ET().hukum('digantung', 'Skandal: ' + jenis(k.id).nama, 'Perlembagaan parti'); }
      return { ok: true, jaya: ya, mesej: ya ? '🛡️ Parti mengundi untuk mengekalkan anda.' : '⛔ Parti mengundi untuk menggantung anda. Semua jawatan parti hilang.' };
    }
    k.jawab = idx(p); kes.ap = -C.KOS[id];
    if (id === 'nafi') {
      k.nafi++; if (!k.benar && R() < C.PALSU.nafi) { tamat(x, p, null, 'Tuduhan terbukti palsu'); kes.reputasi = 1; m = '✅ Tuduhan terbukti palsu dan berita ditarik balik. Reputasi +1.'; }
      else if (k.benar) { x.hutang = Math.min(100, x.hutang + C.HUTANG.nafi); k.perlahan = idx(p); m = 'Berita reda buat sementara. Hutang kredibiliti +' + C.HUTANG.nafi + '.'; } else { k.bukti = Math.max(5, k.bukti - 10); m = 'Ramai masih ragu, tetapi berita mula reda. Bukti −10.'; }
    } else if (id === 'dedah') { kes.reputasi = C.DEDAH.reputasi; tamat(x, p, C.DEDAH.pulih, 'Didedahkan sendiri'); m = 'Anda mendedahkan semuanya. Skandal tamat. Reputasi ' + C.DEDAH.reputasi + '.'; }
    else if (id === 'alih') { k.alih = idx(p) + C.ALIH; m = 'Dasar baharu menarik perhatian. Bukti naik separuh selama ' + C.ALIH + ' bulan.'; }
    else { kes.reputasi = C.MAAF.reputasi; kes.kesetiaan = { akarUmbi: C.MAAF.akar }; k.bukti += C.MAAF.bukti; if (k.bukti <= 0) { tamat(x, p, C.DEDAH.pulih, 'Permohonan maaf diterima'); m = 'Permohonan maaf anda diterima dan skandal tamat.'; } else { m = 'Anda meminta maaf. Bukti ' + C.MAAF.bukti + ', Akar Umbi +' + C.MAAF.akar + '.'; } }
    if (x.kini) { x.kini.tahap = Math.max(x.kini.tahap, tahap(x.kini.bukti)); } h = simpan(x, kes, 'Skandal: ' + ({ nafi: 'nafi', dedah: 'dedah semuanya', alih: 'alih perhatian', maaf: 'minta maaf' })[id]); return h.ok ? { ok: true, mesej: m } : gagal(h);
  }
  function buatLawan(p, x, id, R) {
    var C = CONFIG.LAWAN, kes = {}, m, h, I = modul('MyPolitikIntegriti', 'integriti.js');
    if (id === 'l-sah') { x.lawan.tahap = 'semak'; x.lawan.siap = idx(p) + C.sah; kes.ap = -C.ap; m = 'Dokumen sedang disahkan. Siap dalam ' + C.sah + ' bulan.'; }
    else if (id === 'l-dedah') { kes.reputasi = C.rep; kes.ip = 10; x.lawan = null; m = '📣 Pendedahan anda disahkan media. Reputasi +' + C.rep + ', IP +10.'; }
    else if (id === 'l-kini') { if (R() < C.fitnah) { var s = Math.min(C.saman, Math.max(0, Number(p.myr) || 0)); kes.reputasi = C.repKalah; kes.myr = -s; m = '⚖️ Dokumen itu palsu dan anda disaman. Bayaran ' + rm(s) + ', Reputasi ' + C.repKalah + '.'; } else { kes.reputasi = C.repCepat; m = '📣 Dokumen itu benar. Reputasi +' + C.repCepat + '.'; } x.lawan = null; }
    else { x.lawan = null; m = 'Dokumen dibuang. Integriti +' + C.integriti + '.'; }
    if (!x.lawan) { x.lawanAkhir = idx(p); } h = simpan(x, kes, 'Maklumat tentang lawan'); if (!h.ok) { return gagal(h); } if (id === 'l-buang' && I) { I.ubahSkor(C.integriti, 'Menolak dokumen tanpa nama'); } return { ok: true, mesej: m };
  }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], x, k, R = rng(o), C = CONFIG, i, kes = {}, P = function (m) { ev.push({ jenis: 'skandal', mesej: m }); }; if (!p || p.tamat || (!p.skandal && !layak(p))) { return { peristiwa: ev }; } if (sekat(p)) { return { peristiwa: ev }; }
    x = ambil(p); k = x.kini; i = idx(p); if (x.cuti) { if (i > x.cuti) { x.cuti = 0; P('🚪 Cuti anda tamat dan anda kembali bertugas.'); } else { kes.ap = -Math.min(C.CUTI.ap, Number(p.ap) || 0); } }
    if (x.putus) { kes.reputasi = Math.round(-(k.rep || 0) / 2); x.putus = false; x.cuti = i + C.CUTI.bulan; tamat(x, p, 0, 'Bercuti daripada jawatan'); P('🚪 Anda tidak membuat keputusan. Parti mengarahkan anda bercuti selama ' + C.CUTI.bulan + ' bulan.'); }
    else if (k) {
      var n = C.NAIK[0] + R() * (C.NAIK[1] - C.NAIK[0]), t0 = k.tahap; if (k.alih > i || k.perlahan === i - 1 || k.perlahan === i) { n /= 2; } k.bukti = Math.min(k.benar ? 100 : C.PALSU.had, Math.round(k.bukti + n));
      if (!k.benar && i - k.mula >= C.PALSU.bulan) { tamat(x, p, null, 'Reda tanpa bukti'); P('🗞️ Skandal reda kerana tiada bukti ditemui.'); }
      else {
        var t1 = Math.max(t0, tahap(k.bukti)); k.tahap = t1;
        if (t1 > t0 && t1 === 1) { kes.reputasi = C.TAHAP[1].rep; P('📄 Dokumen kabur tentang anda bocor. Reputasi ' + C.TAHAP[1].rep + '.'); }
        else if (t1 > t0) { k.rep = kesanPenuh(x); kes.reputasi = k.rep; x.hutang = 0; x.putus = true; P('🎥 Bukti penuh keluar: ' + jenis(k.id).nama + '. Reputasi ' + k.rep + '. Buat keputusan bulan ini.'); }
      }
    } else {
      x.hutang = Math.max(0, x.hutang - C.HUTANG.susut); if (x.pulih) { x.pulih.n = Math.min(100, x.pulih.n + C.PULIH.sendiri); if (x.pulih.n >= 100) { x.pulih = null; kes.reputasi = C.PULIH.tamat; P('🌱 Nama anda pulih sepenuhnya. Reputasi +' + C.PULIH.tamat + '.'); } }
      if (layak(p) && !(p.pru && p.pru.aktif) && (!x.akhir || i - x.akhir >= C.PELUANG.jeda) && R() < C.PELUANG.asas + (SP() ? SP().risiko(p) : 0) * C.PELUANG.risiko) { var j = mula(p, x, R); x.pulih = null; kes.reputasi = (kes.reputasi || 0) + C.TAHAP[0].rep; P('🗞️ Khabar angin: ' + j.nama + '. Jawab awal di tab Tindakan.'); }
    }
    if (x.lawan) { if (x.lawan.tahap === 'semak' && i >= x.lawan.siap) { x.lawan.tahap = 'sah'; P('🔎 Dokumen tentang lawan anda disahkan benar.'); } else if (x.lawan.tahap === 'baharu' && i - x.lawan.mula >= 2) { x.lawan = null; x.lawanAkhir = i; } }
    else if (layak(p) && (!x.lawanAkhir || i - x.lawanAkhir >= C.LAWAN.jeda) && R() < C.LAWAN.peluang) { x.lawan = { id: LAWAN[Math.floor(R() * LAWAN.length)].id, tahap: 'baharu', mula: i }; P('📬 Anda menerima sampul tanpa nama tentang seorang lawan.'); }
    if (JSON.stringify(x) !== JSON.stringify(ambil(p)) || Object.keys(kes).length) { S().applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: { skandal: x } }); } return { peristiwa: ev };
  }
  function perlu(p) { var x = ambil(p); return !sekat(p) && !!(x.kini || x.putus); }
  function keadaan(p) {
    if (sekat(p)) { return null; } var x = ambil(p), k = x.kini; if (!k && !x.pulih && !x.lawan && x.cuti < idx(p) && !x.hutang) { return null; } var f = function (id) { return semak(p, id); }, sb = {}; ['nafi', 'dedah', 'alih', 'maaf', 'cuti', 'tahan', 'khidmat', 'temu', 'l-sah', 'l-dedah', 'l-kini', 'l-buang'].forEach(function (z) { sb[z] = f(z); });
    return { kini: k ? Object.assign({}, k, { j: jenis(k.id), t: k.tahap }) : null, putus: !!x.putus, hutang: x.hutang, kesanPenuh: kesanPenuh(x), pulih: x.pulih, lawan: x.lawan ? Object.assign({}, x.lawan, { nama: LAWAN.filter(function (z) { return z.id === x.lawan.id; })[0].nama, baki: x.lawan.siap ? Math.max(0, x.lawan.siap - idx(p)) : 0 }) : null, cuti: x.cuti >= idx(p) ? x.cuti - idx(p) + 1 : 0, tahan: peluangTahan(p), sebab: sb, log: x.log };
  }
  return { CONFIG: CONFIG, JENIS: JENIS, LAWAN: LAWAN, setRng: function (f) { rngLalai = f || null; }, ambil: ambil, layak: layak, semak: semak, buat: buat, peluangTahan: peluangTahan, prosesBulan: prosesBulan, perlu: perlu, keadaan: keadaan };
});
