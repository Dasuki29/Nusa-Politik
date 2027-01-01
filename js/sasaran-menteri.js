/* ==========================================================================
   Nusa Politik — js/sasaran-menteri.js   (v17.35)
   Baris 249 (mockup v17-sasaran-menteri dipersetujui): sasaran tahunan menteri.
     PM: Januari memberi 1 hingga 3 sasaran kepada 8 menteri utama (KPI: js/pejabat-pm.js); dibiarkan hingga Mac = sasaran mudah.
     Kemajuan bulanan ikut KPI; lebih banyak sasaran = lebih perlahan. Tindakan: peruntukan, amaran, siasat, kecilkan.
     Krisis negara: tugaskan paling banyak dua menteri, sekali bagi setiap krisis. Disember: laporan.
     Menteri: PM memberi satu sasaran; gagal dua tahun berturut-turut = Risiko rombakan naik.
   State p.ssm = { tahun, m:{ port:{ t:[0..2], maju, buat:{}, kecil } }, tugas:{ k, p:[] }, lapor:{…}, saya:{ tahun, i, maju, buat, gagal } }.
   ANDAIAN: semua sasaran dan angka rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSasaranMenteri = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function aras(p) { var k = KB().getKabinet(p); return k.hasGovernmentRole ? k.roleLevel : ''; }
  function PP() { return modul('MyPolitikPejabatPM', 'pejabat-pm.js'); }
  function KN() { return modul('MyPolitikKrisisNegara', 'krisis-negara.js'); }
  var CONFIG = {
    SUSAH: [{ nama: 'Mudah', beban: 0.7, ganjar: 2 }, { nama: 'Sederhana', beban: 1, ganjar: 4 }, { nama: 'Sukar', beban: 1.5, ganjar: 7 }], ASAS: 9.5, AUTO: 3,
    BUAT: { dana: { ikon: '💰', nama: 'Tambah peruntukan', nota: 'Kemajuan +15', maju: 15, rizab: 0.2 }, amaran: { ikon: '⚠️', nama: 'Beri amaran', nota: 'Kemajuan +8, Setia −6', maju: 8, ap: 1, setia: -6 }, siasat: { ikon: '🔎', nama: 'Siasat prestasi', nota: 'Tahu sebab lewat, Kemajuan +5', maju: 5, ap: 1 }, kecil: { ikon: '✏️', nama: 'Kecilkan sasaran', nota: 'Kemajuan +25, ganjaran separuh', maju: 25 } },
    SAYA: { ap: 2, maju: 12, ip: 20, rating: 5, gagal: -4, rombak: 25 }, KRISIS: { baik: 9, sesuai: 5, kurang: 2, maks: 2 },
    T: {
      'Menteri Kewangan': ['Kemas kini sistem cukai', 'Kurangkan hutang negara', 'Seimbangkan belanjawan'], 'Menteri Dalam Negeri': ['Percepat urusan pasport', 'Kurangkan jenayah jalanan', 'Tumpaskan sindiket penipuan'], 'Menteri Pertahanan': ['Baiki rumah anggota tentera', 'Kawal sempadan laut', 'Ganti kapal lama'], 'Menteri Pendidikan': ['Cat semula 200 sekolah', 'Baiki 300 sekolah usang', 'Naikkan kadar celik membaca'],
      'Menteri Kesihatan': ['Pendekkan masa menunggu', 'Siapkan 5 klinik desa', 'Lantik 2,000 jururawat'], 'Menteri Luar Negeri': ['Buka dua pejabat konsul', 'Tambah perjanjian dagang', 'Anjurkan sidang damai'], 'Menteri Ekonomi': ['Latih semula 10,000 pekerja', 'Tarik pelabur baharu', 'Naikkan gaji pekerja'], 'Menteri Kerja Raya': ['Turap jalan berlubang', 'Siapkan jambatan tertangguh', 'Siapkan lebuh raya baharu']
    },
    PADAN: { bencana: ['Menteri Kerja Raya', 'Menteri Kesihatan', 'Menteri Pertahanan'], ekonomi: ['Menteri Ekonomi', 'Menteri Kewangan', 'Menteri Luar Negeri'], kesihatan: ['Menteri Kesihatan', 'Menteri Dalam Negeri', 'Menteri Kewangan'], keselamatan: ['Menteri Dalam Negeri', 'Menteri Pertahanan', 'Menteri Kesihatan'], teknologi: ['Menteri Kerja Raya', 'Menteri Dalam Negeri', 'Menteri Pertahanan'], luar: ['Menteri Luar Negeri', 'Menteri Ekonomi', 'Menteri Kewangan'] },
    AM: ['Siapkan aduan tertunggak', 'Lancarkan satu program rakyat', 'Ubah cara kementerian bekerja']
  };
  function X(p) { var x = p && p.ssm && typeof p.ssm === 'object' ? salin(p.ssm) : {}; x.m = x.m || {}; return x; }
  function pm(p) { return !!p && !p.tamat && aras(p) === 'PERDANA_MENTERI'; }
  function menteri(p) { return !!p && !p.tamat && /^(MENTERI_PENUH|TIMBALAN_PM)$/.test(aras(p)); }
  function senarai(p) { return pm(p) ? PP().senaraiMenteri(p).filter(function (m) { return CONFIG.T[m.portfolio]; }) : []; }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: Object.assign({ ssm: x }, patch || {}), log: log ? { tindakan: 'sasaran', nama: log, peringkat: 'ahli' } : undefined }); }
  function tahunIni(p) { var x = X(p); if (x.tahun !== parseInt(p.tahun, 10)) { x.tahun = parseInt(p.tahun, 10); x.mula = idx(p); x.m = {}; } return x; }
  function kadar(m, t) { var b = t.reduce(function (a, i) { return a + CONFIG.SUSAH[i].beban; }, 0); return CONFIG.ASAS * (m.kpi / 55) / Math.max(0.8, b * 0.8); }
  /** Pilih atau buang satu sasaran (Januari hingga Mac, atau 3 bulan pertama sebagai PM). */
  function bolehPilih(p) { var x = tahunIni(p); return pm(p) && idx(p) - (x.mula || idx(p)) < CONFIG.AUTO && parseInt(p.bulan, 10) <= 9; }
  function pilih(port, i) {
    var p = S().loadPlayer(), x, y; i = Number(i); if (!bolehPilih(p) || !senarai(p).some(function (m) { return m.portfolio === port; }) || !CONFIG.SUSAH[i]) { return gagal('Pilihan tidak sah.'); } x = tahunIni(p); y = x.m[port] || { t: [], maju: 0, buat: {} }; var ada = y.t.indexOf(i) >= 0; if (ada && y.t.length === 1) { return gagal('Setiap menteri perlu sekurang-kurangnya satu sasaran.'); }
    y.t = ada ? y.t.filter(function (z) { return z !== i; }) : y.t.concat([i]).sort(); x.m[port] = y; var r = simpan(x); return r.ok ? { ok: true, senyap: true, mesej: '' } : gagal(r);
  }
  function semakBuat(p, port, id) { var x = X(p), y = x.m[port], B = CONFIG.BUAT[id]; if (!pm(p) || !y || !B || x.tahun !== parseInt(p.tahun, 10)) { return 'Pilihan tidak sah.'; } if (y.maju >= 100) { return 'Sudah tercapai.'; } if (y.buat[id] === (id === 'kecil' ? 1 : idx(p))) { return id === 'kecil' ? 'Sudah dikecilkan.' : 'Sudah dibuat bulan ini.'; } if (B.rizab) { var rz = modul('MyPolitikMOF', 'mof.js').rizab(p).kini; if (Number(rz) < B.rizab) { return 'Rizab negara tidak mencukupi.'; } } return apKurang(p, B.ap || 0); }
  function buat(port, id) {
    var p = S().loadPlayer(), e = semakBuat(p, port, id); if (e) { return gagal(e); } var x = X(p), y = x.m[port], B = CONFIG.BUAT[id], patch = {}, kes = B.ap ? { ap: -B.ap } : {}, m = B.nota + '.'; y.maju = clamp(y.maju + B.maju, 0, 100); y.buat[id] = id === 'kecil' ? 1 : idx(p); if (id === 'kecil') { y.kecil = 1; }
    if (B.rizab) { var mf = salin(p.mof || modul('MyPolitikMOF', 'mof.js').getMOF({})); mf.nationalTreasury = Math.round(((Number(mf.nationalTreasury) || 0) - B.rizab) * 10) / 10; patch.mof = mf; } if (B.setia) { var q = PP().getPPM(p), ms = senarai(p).filter(function (z) { return z.portfolio === port; })[0]; q.menteri.setia[port] = clamp((ms ? ms.setia : 60) + B.setia, 0, 100); patch.ppm = q; }
    if (id === 'siasat') { var z = senarai(p).filter(function (q1) { return q1.portfolio === port; })[0]; m = (z && z.kpi < 50 ? 'Sebab lewat: menteri kurang cekap.' : y.t.length > 2 ? 'Sebab lewat: terlalu banyak sasaran.' : 'Sebab lewat: kekurangan kakitangan.') + ' Kemajuan +5.'; } var r = simpan(x, kes, B.nama + ': ' + port, patch); return r.ok ? { ok: true, mesej: m } : gagal(r);
  }
  /* ---------- Krisis ---------- */
  function krisis(p) { var s = p && p.krisisNegara, a = s && s.aktif; return pm(p) && a && a.fasa !== 'amaran' ? { a: a, k: KN().cari(a.id), kunci: a.id + a.mula } : null; }
  function padan(k, port) { var l = CONFIG.PADAN[k.kat] || [], i = l.indexOf(port); return i === 0 ? 'baik' : i > 0 ? 'sesuai' : 'kurang'; }
  function tugas(port) {
    var p = S().loadPlayer(), q = krisis(p), x = X(p); if (!q || !senarai(p).some(function (m) { return m.portfolio === port; })) { return gagal('Tiada krisis untuk diuruskan.'); } if (!x.tugas || x.tugas.k !== q.kunci) { x.tugas = { k: q.kunci, p: [] }; } if (x.tugas.p.indexOf(port) >= 0) { return gagal('Menteri ini sudah ditugaskan.'); } if (x.tugas.p.length >= CONFIG.KRISIS.maks) { return gagal('Paling banyak dua menteri.'); } var e = apKurang(p, 1); if (e) { return gagal(e); }
    x.tugas.p.push(port); var kn = salin(p.krisisNegara), n = CONFIG.KRISIS[padan(q.k, port)]; kn.aktif.potong = (kn.aktif.potong || 0) + n; var r = simpan(x, { ap: -1 }, 'Tugas kecemasan: ' + port, { krisisNegara: kn }); return r.ok ? { ok: true, mesej: port + ' ditugaskan. Tahap krisis bulan depan −' + n + '.' } : gagal(r);
  }
  /* ---------- Anda sebagai menteri ---------- */
  function sayaT(p, i) { var k = KB().getKabinet(p), l = CONFIG.T[k.portfolioName] || CONFIG.AM; return l[i]; }
  function semakSaya(p) { var s = X(p).saya; return !menteri(p) || !s ? 'Pilihan tidak sah.' : s.maju >= 100 ? 'Sudah tercapai.' : s.buat === idx(p) ? 'Sudah dibuat bulan ini.' : apKurang(p, CONFIG.SAYA.ap); }
  function usaha() { var p = S().loadPlayer(), e = semakSaya(p); if (e) { return gagal(e); } var x = X(p); x.saya.maju = clamp(x.saya.maju + CONFIG.SAYA.maju, 0, 100); x.saya.buat = idx(p); var r = simpan(x, { ap: -CONFIG.SAYA.ap }, 'Menumpukan sasaran PM'); return r.ok ? { ok: true, mesej: 'Kemajuan +' + CONFIG.SAYA.maju + '.' } : gagal(r); }
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], x, b, r; if (!p || p.tamat) { return { peristiwa: ev }; } b = parseInt(p.bulan, 10); r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|ssm|' + idx(p)); function E(m) { ev.push({ jenis: 'kabinet', mesej: m }); }
    if (pm(p)) {
      var L = senarai(p); if (!L.length) { return { peristiwa: ev }; } x = tahunIni(p); var tg = krisis(p) && x.tugas && x.tugas.k === krisis(p).kunci ? x.tugas.p : [], d = { pop: 0, rating: 0, rombak: 0 };
      if (b === 1) { E('🎯 Tahun baharu: beri sasaran kepada menteri di Pejabat PM › Menteri.'); } L.forEach(function (m) { var y = x.m[m.portfolio]; if (!y && idx(p) - x.mula >= CONFIG.AUTO - 1) { y = x.m[m.portfolio] = { t: [0], maju: 0, buat: {} }; } if (y && tg.indexOf(m.portfolio) < 0) { y.maju = Math.round(clamp(y.maju + kadar(m, y.t) * (0.85 + r() * 0.3), 0, 100)); } });
      if (b === 12 && idx(p) - x.mula >= 5) { var j = [], patch = {}, q = PP().getPPM(p); L.forEach(function (m) { var y = x.m[m.portfolio]; if (!y) { return; } var ok = y.maju >= 100, g = y.t.reduce(function (a, i) { return a + CONFIG.SUSAH[i].ganjar; }, 0) / (y.kecil ? 2 : 1); j.push({ p: m.portfolio, n: m.nama, ok: ok, maju: y.maju }); if (ok) { d.pop += g; q.menteri.kpi[m.portfolio] = clamp(m.kpi + 4, 0, 100); } else { d.rating--; q.menteri.kpi[m.portfolio] = clamp(m.kpi - 4, 0, 100); } }); patch.ppm = q; d.pop = Math.min(8, Math.round(d.pop / 5)); d.rating = Math.max(-5, d.rating) + 2; x.lapor = { tahun: x.tahun, l: j, pop: d.pop, rating: d.rating }; simpan(x, {}, null, patch); KB().laras(d); E('📜 Laporan sasaran menteri: ' + j.filter(function (z) { return z.ok; }).length + ' daripada ' + j.length + ' tercapai.'); }
      else { simpan(x); } return { peristiwa: ev };
    }
    if (!menteri(p)) { if (p.ssm) { simpan(null); } return { peristiwa: ev }; } x = X(p); var s = x.saya, C = CONFIG.SAYA, kes = {}, lr = null, kb = KB().getKabinet(p), th = parseInt(p.tahun, 10);
    if (!s || (s.tahun !== th)) { if (b <= 6) { x.saya = { tahun: th, i: r() < 0.5 ? 1 : r() < 0.6 ? 0 : 2, maju: 0, gagal: s ? s.gagal || 0 : 0 }; simpan(x); E('🎯 PM memberi anda sasaran tahun ini: ' + sayaT(p, x.saya.i) + '.'); } return { peristiwa: ev }; }
    s.maju = Math.round(clamp(s.maju + CONFIG.ASAS * 0.75 * ((Number(kb.governanceRating) || 50) / 55) / Math.max(0.8, CONFIG.SUSAH[s.i].beban), 0, 100));
    if (b === 12 && !s.siap) { s.siap = 1; if (s.maju >= 100) { s.gagal = 0; kes.ip = C.ip; lr = { rating: C.rating, rombak: -5 }; E('🎯 Sasaran PM tercapai. KPI +' + C.rating + '.'); } else { s.gagal = (s.gagal || 0) + 1; lr = { rating: C.gagal, rombak: s.gagal >= 2 ? C.rombak : 5 }; E('🎯 Sasaran PM gagal. KPI ' + C.gagal + '.' + (s.gagal >= 2 ? ' Gagal dua tahun: Risiko rombakan +' + C.rombak + '.' : '')); } }
    simpan(x, kes); if (lr) { KB().laras(lr); } return { peristiwa: ev };
  }
  function keadaan(p) {
    if (pm(p)) { var x = tahunIni(p), q = krisis(p), tg = q && x.tugas && x.tugas.k === q.kunci ? x.tugas.p : []; return { pm: true, tahun: x.tahun, boleh: bolehPilih(p), lapor: x.lapor || null, senarai: senarai(p).map(function (m) { var y = x.m[m.portfolio] || null; return { port: m.portfolio, nama: m.nama, kpi: m.kpi, y: y, t: CONFIG.T[m.portfolio].map(function (n, i) { return { i: i, nama: n, susah: CONFIG.SUSAH[i].nama, ganjar: CONFIG.SUSAH[i].ganjar, on: !!(y && y.t.indexOf(i) >= 0) }; }), lewat: !!(y && y.maju < 100 && y.maju < (idx(p) - x.mula) * 8 - 8), buat: Object.keys(CONFIG.BUAT).map(function (id) { return Object.assign({ id: id, sebab: semakBuat(p, m.portfolio, id) }, CONFIG.BUAT[id]); }) }; }), krisis: q ? { nama: q.k.nama, ikon: q.k.ikon, sudah: tg, l: senarai(p).map(function (m) { return { port: m.portfolio, padan: padan(q.k, m.portfolio), n: CONFIG.KRISIS[padan(q.k, m.portfolio)] }; }).sort(function (a, c) { return c.n - a.n; }).slice(0, 5) } : null }; }
    var s = menteri(p) ? X(p).saya : null; return s ? { pm: false, nama: sayaT(p, s.i), susah: CONFIG.SUSAH[s.i].nama, maju: s.maju, gagal: s.gagal || 0, sebab: semakSaya(p) } : null;
  }
  return { CONFIG: CONFIG, pilih: pilih, buat: buat, tugas: tugas, usaha: usaha, prosesBulan: prosesBulan, keadaan: keadaan };
});
