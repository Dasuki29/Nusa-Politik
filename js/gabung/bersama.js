/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/bersama.js */
;/* ==========================================================================
   Nusa Politik — js/bersama.js   (v16.15, maklum balas baris 88 dan 92, mockup v16-parti-baharu dipersetujui)
   BERSAMA (Parti Bersama Malaysia): parti tanpa gabungan (Lain-lain) TANPA cawangan, bahagian dan sayap.
   Fakta (laporan berita 2026): ahli diurus secara berpusat melalui aplikasi Kancil; bertanding tanpa pakatan; ~29,200 ahli (Ogos 2026);
   sasaran 70% calon bawah 50 tahun.
   ANDAIAN PERMAINAN: tangga pangkat Mata Kancil, penilaian calon, undi digital semua ahli bagi jawatan Pusat setiap 3 tahun (dari 2029,
   Konvensyen bulan 7), kawasan operasi Semenanjung dan semua angka. Watak NPC fiksyen. Bukan laman rasmi parti.
   Pangkat Kancil disimpan sebagai jawatan katalog sedia ada (istilah ditukar oleh js/parti.js) supaya PRU, IP dan rekod berfungsi:
     Sukarelawan = ajk_cawangan, Pasukan Tugas = ketua_cawangan, Bakal Calon = ketua_bahagian.
   State: p.bersama = { kekuatan, mata, bulan, buat:{id:1}, pasukan, temuduga:{markah, i}, menangPRU }
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikBersama = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function DATA() { return modul('MyPolitikBersamaData', 'bersama-data.js') || { parlimen: {}, dun: {} }; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(t, b) { return (parseInt(t, 10) || 0) * 12 + (parseInt(b, 10) || 1); }
  function kini(p) { return idx(p.tahun, p.bulan); }

  var CONFIG = {
    TAHUN_MULA: 2029, KITARAN_TAHUN: 3, AHLI: 29200, KELUAR_MENGUNDI: 0.4,
    KEKUATAN: { awal: 12, undiMin: 1, undiMaks: 20, menangMP: 6, menangADUN: 3 },
    TUGAS: [
      { id: 'data', nama: 'Kemas kini data pengundi', ap: 1, myr: 0, mata: 20, pasukan: 'data' },
      { id: 'khidmat', nama: 'Khidmat komuniti hujung minggu', ap: 1, myr: 0, mata: 30, pasukan: 'dasar', akarUmbi: 1 },
      { id: 'jelajah', nama: 'Jelajah trak kancil', ap: 2, myr: 1000, mata: 55, pasukan: 'kempen', kekuatan: 1 }
    ],
    PASUKAN: { data: 'Data', dasar: 'Dasar', kempen: 'Kempen' }, BONUS_PASUKAN: 10,
    TANGGA: [
      { id: 'ahli', nama: 'Ahli', mata: 0 },
      { id: 'sukarelawan', nama: 'Sukarelawan', mata: 100, kod: 'ajk_cawangan', jawatan: 'AJK Cawangan', peringkat: 'cawangan', pangkat: 1 },
      { id: 'pasukan', nama: 'Pasukan Tugas', mata: 300, kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', pangkat: 3 },
      { id: 'calon', nama: 'Bakal Calon', mata: 600, kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', pangkat: 7 }
    ],
    PUSAT: 1000, TEMUDUGA: { ap: 2, min: 8, maks: 18, semula: 3 }, CALON: { lulus: 65, tinggi: 80, ofsetTinggi: 2, muda: 5, hadMuda: 50, mata: 40 },
    OFSET: { solo: -17, soloSkala: 0.16, bandar: 5, belia: 4 }
  };
  function adalah(p) { return !!(p && p.parti === 'BERSAMA'); }
  function st(p) {
    var m = p && p.bersama && typeof p.bersama === 'object' ? JSON.parse(JSON.stringify(p.bersama)) : {};
    if (typeof m.kekuatan !== 'number') { m.kekuatan = CONFIG.KEKUATAN.awal; } if (typeof m.mata !== 'number') { m.mata = 0; } if (!m.buat || m.bulan !== kini(p)) { m.buat = {}; } return m;
  }
  function kekuatan(p) { return st(p).kekuatan; }
  function undiParti(p) { var K = CONFIG.KEKUATAN; return Math.round((K.undiMin + kekuatan(p) / 100 * (K.undiMaks - K.undiMin)) * 10) / 10; }
  function simpan(m, kesan, log, patch, kira) { return S().applyEffects(kesan || {}, { kiraTindakan: !!kira, pindahan: true, patch: Object.assign({ bersama: m }, patch || {}), log: log ? { tindakan: log[0], nama: log[1], peringkat: 'ahli' } : undefined }); }

  /* ---------- pangkat Kancil ---------- */
  /** Indeks pangkat ikut mata (0 Ahli .. 3 Bakal Calon). */
  function pangkat(mata) { var T = CONFIG.TANGGA, i = 0; T.forEach(function (x, j) { if (mata >= x.mata) { i = j; } }); return i; }
  /** Samakan jawatan katalog dengan pangkat Kancil. Pulang patch { jawatan, jawatanList } atau null jika tiada perubahan. */
  function selaraskan(p, mata) {
    var t = CONFIG.TANGGA[pangkat(mata)], l = (p.jawatanList || []).slice(), KOD = CONFIG.TANGGA.map(function (x) { return x.kod; }).filter(Boolean), lama = l.filter(function (j) { return KOD.indexOf(j.kod) >= 0; });
    if (lama.length === (t.kod ? 1 : 0) && (!t.kod || (lama[0].kod === t.kod && lama[0].tahun === p.tahun))) { return null; }
    l = l.filter(function (j) { return KOD.indexOf(j.kod) < 0 && j.peringkat === 'pusat'; });
    if (t.kod) { l.push({ kod: t.kod, jawatan: t.jawatan, peringkat: t.peringkat, kumpulan: 'utama', sayap: null, pangkat: t.pangkat, tahun: p.tahun }); }
    var top = l.slice().sort(function (a, b) { return (b.pangkat || 0) - (a.pangkat || 0); })[0]; return { jawatanList: l, jawatan: top ? top.jawatan : 'Ahli Biasa' };
  }
  function tugas(id) { return CONFIG.TUGAS.filter(function (t) { return t.id === id; })[0] || null; }
  function mataTugas(p, t) { return t.mata + (st(p).pasukan === t.pasukan ? CONFIG.BONUS_PASUKAN : 0); }
  function semakTugas(p, id) {
    var t = tugas(id); if (!adalah(p) || !t) { return 'Hanya untuk BERSAMA.'; } if (st(p).buat[id]) { return 'Selesai bulan ini.'; }
    if ((Number(p.ap) || 0) < t.ap) { return 'AP tidak mencukupi.'; } return (Number(p.myr) || 0) < t.myr ? 'Dana tidak mencukupi.' : '';
  }
  function buatTugas(id) {
    var p = S().loadPlayer(), e = semakTugas(p, id); if (e) { return { ok: false, ralat: e }; } var t = tugas(id), m = st(p), a = pangkat(m.mata), n = mataTugas(p, t);
    m.mata += n; m.bulan = kini(p); m.buat[id] = 1; if (t.kekuatan) { m.kekuatan = clamp(m.kekuatan + t.kekuatan, 0, 100); }
    var b = pangkat(m.mata), kes = { ap: -t.ap }; if (t.myr) { kes.myr = -t.myr; } if (t.akarUmbi) { kes.kesetiaan = { akarUmbi: t.akarUmbi }; }
    var r = simpan(m, kes, ['bersama_tugas', 'Tugasan Kancil: ' + t.nama], selaraskan(p, m.mata), true);
    return r.ok ? { ok: true, naik: b > a, mesej: b > a ? 'Mata Kancil +' + n + '. Pangkat baharu: ' + CONFIG.TANGGA[b].nama + '!' : 'Mata Kancil +' + n + '. Jumlah kini ' + m.mata + '.' } : { ok: false, ralat: r.ralat };
  }
  function pilihPasukan(k) {
    var p = S().loadPlayer(), m = st(p); if (!adalah(p) || !CONFIG.PASUKAN[k]) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (pangkat(m.mata) < 2) { return { ok: false, ralat: 'Perlu pangkat Pasukan Tugas.' }; }
    m.pasukan = k; m.bulan = kini(p); var r = simpan(m, {}, ['bersama_pasukan', 'Menyertai Pasukan ' + CONFIG.PASUKAN[k]]); return r.ok ? { ok: true, mesej: 'Anda kini dalam Pasukan ' + CONFIG.PASUKAN[k] + '. Tugasan pasukan memberi Mata Kancil +' + CONFIG.BONUS_PASUKAN + ' lagi.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- penilaian calon ---------- */
  function integriti(p) { var I = modul('MyPolitikIntegriti', 'integriti.js'), n = I && I.getIntegriti ? Number(I.getIntegriti(p).skor) : 70; return clamp(Math.round(isNaN(n) ? 70 : n), 0, 100); }
  function umur(p) { var H = modul('MyPolitikHayat', 'hayat.js'); return H && H.umurSemasa ? H.umurSemasa(p) : 30; }
  /** { baris:[[nama, markah, penuh]], jumlah, lulus, temuduga } */
  function penilaian(p) {
    var C = CONFIG.CALON, m = st(p), ig = integriti(p), ak = Number(p.kesetiaan && p.kesetiaan.akarUmbi) || 50, td = m.temuduga ? m.temuduga.markah : 0, muda = umur(p) < C.hadMuda ? C.muda : 0;
    var b = [['Mata Kancil ' + m.mata, Math.min(C.mata, Math.round(m.mata / CONFIG.PUSAT * C.mata)), C.mata], ['Integriti ' + ig, Math.round(ig / 5), 20], ['Pengenalan di kawasan', Math.round(ak / 5), 20], ['Temu duga dasar', td, 20]]; if (muda) { b.push(['Calon bawah 50 tahun', muda, muda]); }
    var j = Math.min(100, b.reduce(function (a, x) { return a + x[1]; }, 0)); return { baris: b, jumlah: j, temuduga: !!m.temuduga, lulus: !!m.temuduga && pangkat(m.mata) >= 3 && j >= C.lulus };
  }
  function semakTemuduga(p) {
    var m = st(p), T = CONFIG.TEMUDUGA; if (!adalah(p)) { return 'Hanya untuk BERSAMA.'; } if (pangkat(m.mata) < 3) { return 'Perlu pangkat Bakal Calon (' + CONFIG.TANGGA[3].mata + ' mata).'; }
    if (m.temuduga && kini(p) < m.temuduga.i + T.semula) { return 'Temu duga semula dalam ' + (m.temuduga.i + T.semula - kini(p)) + ' bulan.'; } return (Number(p.ap) || 0) < T.ap ? 'AP tidak mencukupi.' : '';
  }
  function temuduga(o) {
    var p = S().loadPlayer(), e = semakTemuduga(p), T = CONFIG.TEMUDUGA; if (e) { return { ok: false, ralat: e }; } var m = st(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|bersama|temuduga|' + kini(p)), n = Math.round(T.min + r() * (T.maks - T.min) + ((Number(p.reputasi) || 50) - 50) / 25);
    n = clamp(n, 0, 20); if (m.temuduga) { n = Math.max(n, m.temuduga.markah); } m.temuduga = { markah: n, i: kini(p) }; m.bulan = kini(p); var h = simpan(m, { ap: -T.ap }, ['bersama_temuduga', 'Temu duga calon BERSAMA: ' + n + '/20'], null, true); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var z = penilaian(S().loadPlayer()); return { ok: true, lulus: z.lulus, mesej: 'Markah temu duga ' + n + '/20. Jumlah penilaian ' + z.jumlah + '/100: ' + (z.lulus ? 'anda layak menjadi calon.' : 'belum lulus.') };
  }
  /** Dipanggil oleh js/pru.js kelayakan: sebab sekatan atau ''. Lulus = pencalonan pasti diterima. */
  function sekatanCalon(p) { var z = penilaian(p); if (pangkat(st(p).mata) < 3) { return 'Perlu pangkat Bakal Calon dalam aplikasi Kancil (' + CONFIG.TANGGA[3].mata + ' mata)'; } if (!z.temuduga) { return 'Hadiri temu duga calon dahulu (Tindakan › Parti)'; } return z.lulus ? '' : 'Markah penilaian calon ' + z.jumlah + '/100 (perlu ' + CONFIG.CALON.lulus + ')'; }
  /** Dipanggil oleh js/jawatan.js: jawatan Pusat memerlukan Mata Kancil, bukan jawatan Bahagian. */
  function semakPusat(p) { var m = st(p); return m.mata < CONFIG.PUSAT ? 'Perlu ' + CONFIG.PUSAT.toLocaleString('en') + ' Mata Kancil (anda ' + m.mata + ').' : ''; }

  /* ---------- PRU (antara muka enjin parti kecil) ---------- */
  function kodPL(p) { var k = p && p.kod && p.kod.parlimen; return k ? 'P.' + String(parseInt(k, 10)).padStart(3, '0') : null; }
  function kawasan(p) {
    var d = DATA(), kp = kodPL(p), pl = kp ? d.parlimen[kp] : null, dn = null; if (pl && p.kod && parseInt(p.kod.dun, 10) > 0) { var kd = pl.ng + '_N.' + String(parseInt(p.kod.dun, 10)).padStart(2, '0'); dn = d.dun[kd] ? Object.assign({ kod: kd }, d.dun[kd]) : null; }
    return { parlimen: pl ? Object.assign({ kod: kp }, pl) : null, dun: dn, kuotaPL: !!pl, kuotaDUN: !!dn, bilBahagian: Object.keys(d.parlimen).length };
  }
  function sebabKuota(p, jenis) { return 'Kerusi ' + (jenis === 'DUN' ? 'DUN' : 'Parlimen') + ' ini di luar kawasan operasi BERSAMA'; }
  /** Bonus bandar: +5 di bandar penuh, -5 di luar bandar. */
  function ofsetBandar(p) { var k = kawasan(p).parlimen; return k ? Math.round(((Number(k.u) || 0) - 50) / 50 * CONFIG.OFSET.bandar) : 0; }
  function ofset(p) { var O = CONFIG.OFSET; return Math.round((O.solo + O.belia + kekuatan(p) * O.soloSkala + ofsetBandar(p) + (penilaian(p).jumlah >= CONFIG.CALON.tinggi ? CONFIG.CALON.ofsetTinggi : 0)) * 10) / 10; }
  function lawan(p) { return ofsetBandar(p) >= 0 ? ['PH', 'BN'] : ['PN', 'BN']; }
  function kerusiParlimen(pop, rng) { var Sv = S(), p = Sv && Sv.loadPlayer ? Sv.loadPlayer() : null, k = adalah(p) ? kekuatan(p) : CONFIG.KEKUATAN.awal; return { parti: clamp(Math.floor(k / 14 + (k > 50 ? (k - 50) / 5 : 0) + rng() * 1.6 - 0.8), 0, 24), rakan: 0 }; }
  function kadarDUN(kodNegeri, pop, rng) { var Sv = S(), p = Sv && Sv.loadPlayer ? Sv.loadPlayer() : null, k = adalah(p) ? kekuatan(p) : CONFIG.KEKUATAN.awal, bandar = /^(7|10|14)$/.test(String(kodNegeri)); return clamp(k / 100 * (bandar ? 0.16 : 0.06) + rng() * 0.02, 0, 0.25); }

  /* ---------- pemilihan Pusat: undi digital semua ahli ---------- */
  function adalahTahunPemilihan(p, tahun) { var t = parseInt(tahun, 10); return t >= CONFIG.TAHUN_MULA && (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN === 0; }
  function tahunSeterusnya(p, tahun) { var t = parseInt(tahun, 10); if (t <= CONFIG.TAHUN_MULA) { return CONFIG.TAHUN_MULA; } var b = (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN; return b === 0 ? t : t + CONFIG.KITARAN_TAHUN - b; }
  function tahunLepas(p, tahun) { var t = parseInt(tahun, 10); return t < CONFIG.TAHUN_MULA ? null : t - ((t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN); }
  function ringkasPusat(p) { var m = st(p), pur = clamp(34 + m.mata / 90, 30, 62), n = Math.round(CONFIG.AHLI * (0.6 + m.kekuatan / 30) * CONFIG.KELUAR_MENGUNDI); return { purata: Math.round(pur * 10) / 10, pengundi: n, bilBahagian: Object.keys(DATA().parlimen).length, sokongUndi: Math.round(n * pur / 100) }; }
  function bonusPusat(p) { return adalah(p) ? Math.round((ringkasPusat(p).purata - 40) * 3) / 10 : 0; }

  /* ---------- bulanan ---------- */
  function prosesBulan() { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !adalah(pI)) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat || !adalah(p)) { return { peristiwa: ev }; }
    var m = st(p), pr = PRU().getPRU(p), r = (pr.riwayat || []).filter(function (x) { return x && x.jenis !== 'PRN'; }), l = r[r.length - 1], t = l ? idx(l.tahun, l.bulan) : 0;
    if (t && m.menangPRU !== t && t < kini(p)) {
      m.menangPRU = t; var n = 0; [pr.status, pr.statusKedua].forEach(function (x) { if (x && x.sejakTahun && idx(x.sejakTahun, x.sejakBulan) === t) { n += x.jenis === 'MP' ? CONFIG.KEKUATAN.menangMP : CONFIG.KEKUATAN.menangADUN; } });
      if (n) { m.kekuatan = clamp(m.kekuatan + n, 0, 100); ev.push({ jenis: 'bersama', mesej: 'Kemenangan kerusi BERSAMA menarik ahli baharu: Kekuatan parti +' + n + '.' }); }
    }
    simpan(m, {}, null, Object.assign(p.sayap && p.sayap !== 'utama' ? { sayap: 'utama' } : {}, selaraskan(p, m.mata) || {})); return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, adalah: adalah, keadaan: st, kekuatan: kekuatan, undiParti: undiParti, pangkat: pangkat, selaraskan: selaraskan, mataTugas: mataTugas, semakTugas: semakTugas, buatTugas: buatTugas, pilihPasukan: pilihPasukan, integriti: integriti, penilaian: penilaian, semakTemuduga: semakTemuduga, temuduga: temuduga,
    sekatanCalon: sekatanCalon, semakPusat: semakPusat, kawasan: kawasan, sebabKuota: sebabKuota, ofsetBandar: ofsetBandar, ofset: ofset, lawan: lawan, kerusiParlimen: kerusiParlimen, kadarDUN: kadarDUN, adalahTahunPemilihan: adalahTahunPemilihan, tahunSeterusnya: tahunSeterusnya, tahunLepas: tahunLepas, ringkasPusat: ringkasPusat, bonusPusat: bonusPusat, prosesBulan: prosesBulan };
});
/* js/psm.js */
;/* ==========================================================================
   Nusa Politik — js/psm.js   (v14.96, maklum balas baris 82 "tambah PSM", mockup dipersetujui)
   PSM (Parti Sosialis Malaysia), parti tanpa gabungan (kumpulan "Lain-lain"), MOD RINGAN: enjin Parti Kecil yang sama seperti js/berjasa.js.
   Struktur (ANDAIAN): Cawangan (= kawasan DUN) -> Kawasan (= kawasan Parlimen Semenanjung) -> Pusat (Jawatankuasa Pusat; Pengerusi Nasional).
   Kongres Nasional bulan 7 (ANDAIAN: pemilihan setiap 2 tahun dari 2027). Sayap Pemuda Sosialis dan Wanita Sosialis (ANDAIAN).
   Mekanik (mockup PSM): Kekuatan Parti (mula 6; undi 1-12%); ✊ Kempen isu rakyat (2 AP + RM 1,000); 🩺 Khidmat rakyat percuma (1 AP, sebulan sekali,
   Reputasi +1; kerusi pengundi India >= 15%: Kekuatan +1); 🤝 Pakatan PH / PN (1-3 kerusi; Demokratik Sentralisme: Kongres meluluskan 80%) atau
   ✊ Kuasa Ketiga (ofset undi +2 di semua kerusi); PRU solo di seluruh Semenanjung (kerusi pengundi India >= 15%: ofset +3); ⚖️ Penentu kerajaan.
   State: p.psm = { kekuatan, dakwahBulan, khidmatBulan, isu, pakatan:{pru, i, gab, jaya, kerusi, kongres}, penentu:{...}, pusat:{} }
   SEMUA ANGKA ANDAIAN PERMAINAN. Watak NPC fiksyen. Permainan simulasi; bukan laman rasmi parti.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPSM = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function DATA() { return modul('MyPolitikPSMData', 'psm-data.js') || { parlimen: {}, dun: {} }; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(t, b) { return (parseInt(t, 10) || 0) * 12 + (parseInt(b, 10) || 1); }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  var CONFIG = {
    TAHUN_MULA: 2027, KITARAN_TAHUN: 2, BULAN_PUSAT: 7,                 // ANDAIAN: Cawangan bulan 3, Kawasan bulan 5, Kongres Nasional bulan 7; pemilihan setiap 2 tahun dari 2027
    KUOTA_PARLIMEN: 0, KUOTA_DUN: 0,
    KEKUATAN: { awal: 6, undiMin: 1, undiMaks: 12, menangMP: 6, menangADUN: 3 },
    DAKWAH: { ap: 2, myr: 1000, kekuatan: 1, akarUmbi: 2 },
    ISU: { gaji: 'Gaji minimum', rumah: 'Perumahan & peneroka bandar', ladang: 'Pekerja ladang', alam: 'Alam sekitar' },
    KHIDMAT: { ap: 1, reputasi: 1, kekuatan: 1, india: 15 },
    PAKATAN: { bulanSebelum: 6, asas: 18, skala: 0.8, maks: 65, gagal: -2, gab: ['PH', 'PN', 'KETIGA'], kongres: 0.8 },
    OFSET: { solo: -14, soloSkala: 0.12, pakatan: -6, pakatanSkala: 0.06, ketiga: 2, india: 3, indiaMin: 15 },
    PENENTU: { bulan: 3, asas: 30, skala: 0.4, maks: 70, gagal: -3, gab: ['BN', 'PN', 'PH'] },
    PUSAT: { sendiri: 60, lain: [30, 45], bonusSkala: 0.3, wakilBahagian: 1, mt: 15 }
  };
  var NAMA_GAB = { BN: 'Barisan Nasional', PN: 'Perikatan Nasional', PH: 'Pakatan Harapan', KETIGA: 'Kuasa Ketiga' };

  function adalah(p) { return !!(p && p.parti === 'PSM'); }
  function st(p) {
    var m = p && p.psm && typeof p.psm === 'object' ? p.psm : {};
    if (typeof m.kekuatan !== 'number') { m.kekuatan = CONFIG.KEKUATAN.awal; }
    if (!m.pusat || typeof m.pusat !== 'object') { m.pusat = {}; }
    return m;
  }
  function simpan(p, m, kesan, log, patchTambah) {
    var patch = { psm: m }; if (patchTambah) { for (var k in patchTambah) { patch[k] = patchTambah[k]; } }
    return S().applyEffects(kesan || {}, { kiraTindakan: !!(log && log.kira), patch: patch, log: log && log.nama ? { tindakan: log.tindakan || 'psm', nama: log.nama, peringkat: 'ahli' } : undefined });
  }
  function sekarang(p) { return idx(p.tahun, p.bulan); }
  function kodPL(p) { var k = p && p.kod && p.kod.parlimen; return k ? 'P.' + String(parseInt(k, 10)).padStart(3, '0') : null; }
  function kekuatan(p) { return st(p).kekuatan; }
  /** Undi parti (peratus) ikut Kekuatan: 1% hingga 15%. */
  function undiParti(p) { var K = CONFIG.KEKUATAN; return Math.round((K.undiMin + kekuatan(p) / 100 * (K.undiMaks - K.undiMin)) * 10) / 10; }

  /* ---------- PRU: jadual dan riwayat ---------- */
  function getPRU(p) { var P0 = PRU(); try { return P0 && P0.getPRU ? P0.getPRU(p) : (p && p.pru) || {}; } catch (e) { return (p && p.pru) || {}; } }
  function jadualPRU(p) { var pr = getPRU(p); return pr && pr.tahunPRU ? idx(pr.tahunPRU, pr.bulanPRU || 3) : idx(2031, 3); }
  function pruAktif(p) { var pr = getPRU(p); return !!(pr && pr.aktif); }
  function pruTerakhir(p) { var r = (getPRU(p).riwayat || []).filter(function (x) { return x && x.jenis !== 'PRN'; }); var l = r[r.length - 1]; return l ? idx(l.tahun, l.bulan) : 0; }
  /** Pakatan yang sah untuk PRU akan datang (dirunding selepas PRU terakhir). */
  function pakatanSah(p) { var m = st(p); return m.pakatan && pruTerakhir(p) < m.pakatan.i ? m.pakatan : null; }

  /* ---------- Kawasan (antara muka sama seperti MCA/MIC/PPP untuk js/pru.js) ---------- */
  function kawasan(p) {
    var d = DATA(), kp = kodPL(p), pl = kp ? d.parlimen[kp] : null, dn = null;
    if (pl && p.kod && p.kod.dun && parseInt(p.kod.dun, 10) > 0) { var kd = pl.ng + '_N.' + String(parseInt(p.kod.dun, 10)).padStart(2, '0'); dn = d.dun[kd] ? Object.assign({ kod: kd }, d.dun[kd]) : null; }
    return { parlimen: pl ? Object.assign({ kod: kp }, pl) : null, dun: dn, kuotaPL: !!pl, kuotaDUN: !!dn, bilBahagian: Object.keys(d.parlimen).length };
  }
  function sebabKuota(p, jenis) { return 'Kerusi ' + (jenis === 'DUN' ? 'DUN' : 'Parlimen') + ' ini di luar kawasan operasi PSM'; }
  /** Ofset undi kerusi: solo jauh lebih sukar; pakatan mengelak pertembungan dengan rakan. */
  function ofset(p) {
    var O = CONFIG.OFSET, k = kekuatan(p), pk = pakatanSah(p), kw = kawasan(p), ind = kw.parlimen && Number(kw.parlimen.i) >= O.indiaMin ? O.india : 0;
    var asas = pk && pk.jaya && pk.gab !== 'KETIGA' ? O.pakatan + k * O.pakatanSkala : O.solo + k * O.soloSkala + (pk && pk.gab === 'KETIGA' ? O.ketiga : 0);
    return Math.round((asas + ind) * 10) / 10;
  }
  function lawan(p) {
    var pk = pakatanSah(p);
    if (pk && pk.jaya && pk.gab !== 'KETIGA') { return pk.gab === 'PN' ? ['BN', 'PH'] : ['PN', 'BN']; }
    return ['PH', 'PN'];
  }
  /** Anggaran kerusi Parlimen nasional (js/pru.js janaNasional, js/paparan.js): parti kecil, tiada rakan gabungan. */
  function kerusiParlimen(pop, rng) {
    var Sv = S(), p = Sv && Sv.loadPlayer ? Sv.loadPlayer() : null, k = p ? kekuatan(p) : CONFIG.KEKUATAN.awal, pk = p ? pakatanSah(p) : null;
    var n = Math.floor(k / 30 + rng() * 1.3 + (pk && pk.jaya && pk.gab !== 'KETIGA' ? pk.kerusi * 0.5 : 0));
    return { parti: clamp(n, 0, 10), rakan: 0 };
  }
  /** Bahagian kerusi DUN negeri: kecil, sedikit lebih tinggi di Kelantan dan Terengganu. */
  function kadarDUN(kodNegeri, pop, rng) {
    var Sv = S(), p = Sv && Sv.loadPlayer ? Sv.loadPlayer() : null, k = p ? kekuatan(p) : CONFIG.KEKUATAN.awal, kubu = String(kodNegeri) === '8' || String(kodNegeri) === '10';   // Perak, Selangor
    return clamp(k / 100 * (kubu ? 0.10 : 0.05) + rng() * 0.02, 0, 0.25);
  }

  /* ---------- Kitaran pemilihan 2 tahun dari 2027 (ANDAIAN) ---------- */
  function adalahTahunPemilihan(p, tahun) { var t = parseInt(tahun, 10); return t >= CONFIG.TAHUN_MULA && (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN === 0; }
  function tahunSeterusnya(p, tahun) { var t = parseInt(tahun, 10); if (t <= CONFIG.TAHUN_MULA) { return CONFIG.TAHUN_MULA; } var b = (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN; return b === 0 ? t : t + CONFIG.KITARAN_TAHUN - b; }
  function tahunLepas(p, tahun) { var t = parseInt(tahun, 10); return t < CONFIG.TAHUN_MULA ? null : t - ((t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN); }

  /* ---------- Kongres Nasional: pemilihan Pusat (ANDAIAN 1 perwakilan setiap Kawasan + 15 AJK Pusat, ~180 perwakilan) ---------- */
  function ringkasPusat(p) {
    var d = DATA(), m = st(p), own = kodPL(p), ks = Object.keys(d.parlimen), jum = 0;
    ks.forEach(function (k) { var v = m.pusat[k]; if (typeof v !== 'number') { var c = CONFIG.PUSAT.lain; v = k === own ? CONFIG.PUSAT.sendiri : c[0] + (hash(String(p.id) + '|psm|' + k) % (c[1] - c[0] + 1)); } jum += v; });
    var purata = ks.length ? jum / ks.length : 0, pengundi = ks.length * CONFIG.PUSAT.wakilBahagian + CONFIG.PUSAT.mt;
    return { purata: Math.round(purata * 10) / 10, pengundi: pengundi, bilBahagian: ks.length, sokongUndi: Math.round(pengundi * purata / 100) };
  }
  function bonusPusat(p) { return adalah(p) ? Math.round((ringkasPusat(p).purata - 40) * CONFIG.PUSAT.bonusSkala * 10) / 10 : 0; }

  /* ---------- Tindakan 1: ✊ Kempen isu rakyat ---------- */
  function statusDakwah(p) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk PSM.' }; }
    var m = st(p); if (m.dakwahBulan === sekarang(p)) { return { boleh: false, sebab: 'Sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < CONFIG.DAKWAH.ap) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    if ((Number(p.myr) || 0) < CONFIG.DAKWAH.myr) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function dakwah(isu) {
    var p = S().loadPlayer(), s0 = statusDakwah(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var nIsu = CONFIG.ISU[isu] || CONFIG.ISU.gaji, m = st(p), a = m.kekuatan, D = CONFIG.DAKWAH; m.kekuatan = clamp(a + D.kekuatan, 0, 100); m.dakwahBulan = sekarang(p); m.isu = isu || 'gaji';
    var r = simpan(p, m, { ap: -D.ap, myr: -D.myr, kesetiaan: { akarUmbi: D.akarUmbi } }, { kira: true, tindakan: 'psm_kempen', nama: 'Kempen isu rakyat PSM: ' + nIsu });
    return r.ok ? { ok: true, mesej: '✊ Kempen isu rakyat (' + nIsu + '). Kekuatan Parti ' + a + ' → ' + m.kekuatan + ', sokongan akar umbi +' + D.akarUmbi + '.' } : { ok: false, ralat: r.ralat };
  }
  /* ---------- 🩺 Khidmat rakyat percuma ---------- */
  function statusKhidmat(p) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk PSM.' }; }
    var m = st(p); if (m.khidmatBulan === sekarang(p)) { return { boleh: false, sebab: 'Sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < CONFIG.KHIDMAT.ap) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function khidmat() {
    var p = S().loadPlayer(), s0 = statusKhidmat(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    var K = CONFIG.KHIDMAT, m = st(p), kw = kawasan(p), ind = kw.parlimen && Number(kw.parlimen.i) >= K.india, a = m.kekuatan;
    m.khidmatBulan = sekarang(p); if (ind) { m.kekuatan = clamp(a + K.kekuatan, 0, 100); }
    var r = simpan(p, m, { ap: -K.ap, reputasi: K.reputasi }, { kira: true, tindakan: 'psm_khidmat', nama: 'Khidmat rakyat percuma PSM' });
    return r.ok ? { ok: true, mesej: '🩺 Khidmat rakyat percuma: Reputasi +' + K.reputasi + '.' + (ind ? ' Kekuatan Parti ' + a + ' → ' + m.kekuatan + ' (pengundi India ≥ ' + K.india + '%).' : '') } : { ok: false, ralat: r.ralat };
  }

  /* ---------- Tindakan 2: Pakatan pilihan raya (6 bulan sebelum PRU) ---------- */
  function peluangPakatan(p) { var P = CONFIG.PAKATAN; return Math.round(clamp(P.asas + kekuatan(p) * P.skala, 0, P.maks)); }
  function statusPakatan(p) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk PSM.' }; }
    if (pakatanSah(p)) { return { boleh: false, sebab: 'Rundingan pakatan untuk PRU ini sudah dibuat.', sudah: true }; }
    var j = jadualPRU(p), now = sekarang(p);
    if (!(pruAktif(p) || (now >= j - CONFIG.PAKATAN.bulanSebelum && now <= j))) { return { boleh: false, sebab: 'Hanya ' + CONFIG.PAKATAN.bulanSebelum + ' bulan sebelum PRU.' }; }
    if (pruTerakhir(p) >= now) { return { boleh: false, sebab: 'PRU baru selesai.' }; }
    return { boleh: true, sebab: '' };
  }
  function runding(gab, o) {
    var p = S().loadPlayer(), s0 = statusPakatan(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    if (CONFIG.PAKATAN.gab.indexOf(gab) < 0) { return { ok: false, ralat: 'Pilih PH, PN atau Kuasa Ketiga.' }; }
    var m = st(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|psm|pakatan|' + sekarang(p));
    if (gab === 'KETIGA') {
      m.pakatan = { pru: jadualPRU(p), i: sekarang(p), gab: gab, jaya: true, kerusi: 0, kongres: true };
      var r0 = simpan(p, m, {}, { kira: true, tindakan: 'psm_pakatan', nama: 'Kuasa Ketiga bersama parti kecil kiri' });
      return r0.ok ? { ok: true, jaya: true, mesej: '✊ PSM membentuk Kuasa Ketiga bersama parti kecil kiri: ofset undi +' + CONFIG.OFSET.ketiga + ' di semua kerusi PSM, tiada kerusi bebas pertembungan.' } : { ok: false, ralat: r0.ralat };
    }
    var pel = peluangPakatan(p), jaya = r() * 100 < pel, kongres = jaya ? r() < CONFIG.PAKATAN.kongres : false;
    var kerusi = jaya && kongres ? clamp(1 + Math.floor(m.kekuatan / 30), 1, 3) : 0;
    m.pakatan = { pru: jadualPRU(p), i: sekarang(p), gab: gab, jaya: jaya && kongres, kerusi: kerusi, peluang: pel, kongres: kongres };
    if (!jaya) { m.kekuatan = clamp(m.kekuatan + CONFIG.PAKATAN.gagal, 0, 100); }
    var res = simpan(p, m, {}, { kira: true, tindakan: 'psm_pakatan', nama: 'Pakatan pilihan raya dengan ' + gab + (jaya && kongres ? ' (berjaya)' : ' (gagal)') });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    return { ok: true, jaya: jaya && kongres, mesej: !jaya ? NAMA_GAB[gab] + ' menolak pakatan (peluang ' + pel + '%). PSM bertanding solo; Kekuatan Parti ' + CONFIG.PAKATAN.gagal + '.'
      : !kongres ? '🏛️ ' + NAMA_GAB[gab] + ' bersetuju, tetapi Kongres Nasional PSM menolak pakatan itu (Demokratik Sentralisme). PSM bertanding solo.'
      : '🏛️ Kongres Nasional meluluskan pakatan. ' + NAMA_GAB[gab] + ' tidak meletak calon di ' + kerusi + ' kerusi PSM. Kerusi anda termasuk dalam pakatan: tiada pertembungan dengan ' + gab + '.' };
  }

  /* ---------- Tindakan 3: Penentu kerajaan (Ahli Parlimen PSM selepas PRU) ---------- */
  function statusMP(p) { var pr = getPRU(p); return [pr.status, pr.statusKedua].filter(function (x) { return x && x.jenis === 'MP'; })[0] || null; }
  function peluangPenentu(p) { var P = CONFIG.PENENTU; return Math.round(clamp(P.asas + kekuatan(p) * P.skala, 0, P.maks)); }
  function statusPenentu(p) {
    if (!adalah(p)) { return { boleh: false, sebab: 'Hanya untuk PSM.' }; }
    var mp = statusMP(p); if (!mp) { return { boleh: false, sebab: 'Hanya Ahli Parlimen PSM selepas PRU.' }; }
    if (mp.kerajaan) { return { boleh: false, sebab: 'Anda sudah menyokong kerajaan.', sudah: true }; }
    var m = st(p), t = pruTerakhir(p); if (m.penentu && m.penentu.pru === t) { return { boleh: false, sebab: 'Tawaran sokongan sudah dibuat selepas PRU ini.', sudah: true }; }
    if (sekarang(p) > t + CONFIG.PENENTU.bulan) { return { boleh: false, sebab: 'Hanya dalam ' + CONFIG.PENENTU.bulan + ' bulan selepas PRU.' }; }
    var K = KB(), k = K && K.getKabinet ? K.getKabinet(p) : null; if (k && k.hasGovernmentRole) { return { boleh: false, sebab: 'Sudah memegang jawatan kerajaan.' }; }
    return { boleh: true, sebab: '' };
  }
  function sokong(gab, o) {
    var p = S().loadPlayer(), s0 = statusPenentu(p); if (!s0.boleh) { return { ok: false, ralat: s0.sebab }; }
    if (CONFIG.PENENTU.gab.indexOf(gab) < 0) { return { ok: false, ralat: 'Pilih BN, PN atau PH.' }; }
    var m = st(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|psm|penentu|' + sekarang(p)), pel = peluangPenentu(p), jaya = r() * 100 < pel;
    m.penentu = { pru: pruTerakhir(p), gab: gab, jaya: jaya };
    if (!jaya) { m.kekuatan = clamp(m.kekuatan + CONFIG.PENENTU.gagal, 0, 100); }
    var res = simpan(p, m, {}, { kira: true, tindakan: 'psm_penentu', nama: 'Tawaran sokongan kepada ' + gab + (jaya ? ' (diterima)' : ' (ditolak)') });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    if (!jaya) { return { ok: true, jaya: false, mesej: NAMA_GAB[gab] + ' tidak memerlukan sokongan PSM (peluang ' + pel + '%). Kekuatan Parti ' + CONFIG.PENENTU.gagal + '.' }; }
    // diterima: status MP kerajaan dan jawatan Timbalan Menteri
    var p2 = S().loadPlayer(), pr = getPRU(p2);
    ['status', 'statusKedua'].forEach(function (k) { if (pr[k] && pr[k].jenis === 'MP') { pr[k].kerajaan = true; } });
    S().applyEffects({}, { kiraTindakan: false, patch: { pru: pr } });
    var K = KB(), nama = 'Timbalan Menteri Sumber Manusia'; if (K && K.lantikTM) { K.lantikTM(nama); }
    return { ok: true, jaya: true, mesej: NAMA_GAB[gab] + ' menerima sokongan PSM. Anda dilantik sebagai ' + nama + '.' };
  }

  /* ---------- Bulanan (rantaian kalendar) ---------- */
  function prosesBulan() { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !adalah(pI)) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !adalah(p)) { return { peristiwa: ev }; }
    var m = st(p), patch = null, msj = [], now = sekarang(p), umur = 0;
    // kemenangan kerusi selepas PRU menaikkan Kekuatan Parti (sekali bagi setiap PRU)
    var t = pruTerakhir(p), pr = getPRU(p);
    if (t && m.menangPRU !== t && t < now) {
      m.menangPRU = t; var naik = 0;
      [pr.status, pr.statusKedua].forEach(function (x) { if (x && x.sejakTahun && idx(x.sejakTahun, x.sejakBulan) === t) { naik += x.jenis === 'MP' ? CONFIG.KEKUATAN.menangMP : CONFIG.KEKUATAN.menangADUN; } });
      if (naik) { m.kekuatan = clamp(m.kekuatan + naik, 0, 100); msj.push('Kemenangan kerusi PSM dalam PRU menarik ahli baharu: Kekuatan Parti +' + naik + '.'); }
    }
    // peringatan pakatan
    var j = jadualPRU(p);
    if (!pakatanSah(p) && now === j - CONFIG.PAKATAN.bulanSebelum) { msj.push('PRU dijangka dalam ' + CONFIG.PAKATAN.bulanSebelum + ' bulan. Runding pakatan pilihan raya dengan PH atau PN, atau bentuk Kuasa Ketiga, dalam kad PSM (tab Profil); jika tidak, PSM bertanding solo.'); }
    simpan(p, m, {}, null, patch);
    msj.forEach(function (x) { ev.push({ jenis: 'psm', mesej: x }); });
    return { peristiwa: ev };
  }

  /** Ringkasan untuk kad UI. */
  function keadaan(p) {
    var m = st(p), pk = pakatanSah(p);
    return { kekuatan: m.kekuatan, undi: undiParti(p), pakatan: pk, peluangPakatan: peluangPakatan(p), peluangPenentu: peluangPenentu(p), ofset: ofset(p),
      dakwah: statusDakwah(p), khidmat: statusKhidmat(p), isu: m.isu || null, statusPakatan: statusPakatan(p), statusPenentu: statusPenentu(p), penentu: m.penentu || null, jadualPRU: jadualPRU(p) };
  }

  return { CONFIG: CONFIG, adalah: adalah, kawasan: kawasan, sebabKuota: sebabKuota, ofset: ofset, lawan: lawan, kerusiParlimen: kerusiParlimen, kadarDUN: kadarDUN,
    adalahTahunPemilihan: adalahTahunPemilihan, tahunLepas: tahunLepas, tahunSeterusnya: tahunSeterusnya, ringkasPusat: ringkasPusat, bonusPusat: bonusPusat,
    kekuatan: kekuatan, undiParti: undiParti, pakatanSah: pakatanSah, keadaan: keadaan,
    statusDakwah: statusDakwah, dakwah: dakwah, statusKhidmat: statusKhidmat, khidmat: khidmat, statusPakatan: statusPakatan, runding: runding, statusPenentu: statusPenentu, sokong: sokong, prosesBulan: prosesBulan };
});
/* js/pejuang-ui.js */
;/* ==========================================================================
   Nusa Politik — js/pejuang-ui.js   (v16.17)
   Kad PEJUANG: kuota PN, tindakan dan peluang jika PN menang. Logik dalam js/pejuang.js; mini game dalam js/runding-ui.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPejuang, S = W.MyPolitikSave; if (!M || !S) { return; }
  var C = M.CONFIG;
  var esc = W.NusaAsas.esc;
  function UI() { return W.NusaUI || {}; }
  function sk(x) { return '<span data-i18n-skip>' + x + '</span>'; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function baris(a, b, k) { return '<div class="bsm-kv"><span>' + a + '</span><b' + (k ? ' class="' + k + '"' : '') + '>' + b + '</b></div>'; }
  function bar(v) { return '<div class="bsm-bar"><i style="width:' + Math.max(0, Math.min(100, v)) + '%"></i></div>'; }
  function butang(act, tajuk, ap, info, ralat) { return '<button type="button" class="bsm-tg" data-pjg="' + act + '"' + (ralat ? ' disabled' : '') + '><span class="bsm-tg__a"><b>' + tajuk + '</b>' + sk(ap + ' AP') + '</span><small>' + info + '</small>' + (ralat ? '<small class="bsm-ral">' + esc(ralat) + '</small>' : '') + '</button>'; }
  function kepala() { return '<div class="bsm-kep"><img class="bsm-log" src="assets/images/logo-pejuang.png" alt="" width="52" height="52"><div><b>PEJUANG</b><small>Parti Pejuang Tanah Air</small><small>Komponen PN sejak Jun 2026</small></div></div>'; }
  function kekuatan(p) { var k = M.kekuatan(p); return baris('Kekuatan parti', sk(Math.round(k) + ' / 100')) + bar(k); }

  function kadTindakan(p) {
    if (!M.adalah(p)) { return ''; }
    var h = '<div class="bsm-kump"><section data-jenama-skip class="card bsm pjg">' + kepala() + '<div class="bsm-isi">' + kekuatan(p) + baris('Struktur', 'Cawangan › Bahagian › Negeri › Pusat') + baris('Sayap', 'Pejuang Muda, Pejuanita, Pejuanita Muda') + baris('Pemilihan', 'Setiap ' + C.KITARAN_TAHUN + ' tahun (' + M.tahunSeterusnya(p, p.tahun) + ')') + '</div></section>';
    var R = W.MyPolitikRunding, rs = R ? R.ringkasan(p) : null, s = R ? R.semak(p, 'pru', 'PARLIMEN') : { boleh: false, sebab: 'Data kerusi tidak tersedia.' }, sambung = rs && rs.aktif && rs.aktif.sumber === 'pru', b = M.belum(p);
    h += '<section data-jenama-skip class="card bsm pjg bsm-isi"><h2 class="card__title">Kuota PN</h2><div class="pjg-kuota">' + M.kuota(p).map(function (k) { return '<span class="pjg-cip">⭐ ' + sk(esc(M.namaKerusi(k))) + '</span>'; }).join('') + (b ? '<span class="pjg-cip is-belum">' + b + ' belum dipersetujui</span>' : '') + '</div><p class="note">Kuota bertambah satu bagi setiap ' + C.KUOTA_SETIAP + ' Kekuatan. PAS dan BERSATU mendapat bahagian lebih besar.</p>';
    h += butang('minta', sambung ? 'Sambung rundingan kerusi' : 'Minta kerusi daripada PN', sambung ? 0 : R ? R.CONFIG.AP : 2, '<span>Kerusi anda:</span> ' + sk(esc(p.bahagian || '-')) + ' · <span>Mini game Rundingan Kerusi. Peluang naik ikut Kekuatan</span>', sambung || s.boleh ? '' : s.sebab);
    h += butang('negeri', 'Persidangan Tahunan Negeri', C.NEGERI.ap, 'Kekuatan +' + C.NEGERI.kekuatan + ', sekali setahun', M.semakNegeri(p)) + butang('bantu', 'Bantu kempen calon PN', C.BANTU.ap, 'Hubungan PN +' + C.BANTU.hubungan + ', sekali sebulan', M.semakBantu(p)) + '</section>';
    return h + '<section data-jenama-skip class="card bsm pjg bsm-isi"><h2 class="card__title">Jika PN menang</h2>' + baris('Lobi Menteri dan Timbalan', 'Dibuka', 'bsm-naik') + baris('Perdana Menteri', 'Parti utama PN', 'bsm-turun') + '</section></div>';
  }
  function kad(p) {
    if (!M.adalah(p)) { return ''; } var o = M.ofset(p, 'PARLIMEN'), h = Math.round(M.hubungan(p)), q = M.dalamKuota(p);
    return '<section data-jenama-skip class="card bsm pjg">' + kepala() + '<div class="bsm-isi">' + kekuatan(p) + baris('Undi parti dianggarkan', sk(M.undiParti(p) + '%')) + baris('Hubungan PN', sk(h + ' / 100')) + baris('Kerusi kuota PN', sk(M.kuota(p).length + ' / ' + M.had(p))) + baris('Kerusi anda dalam kuota', q ? 'Ya' : 'Belum', q ? 'bsm-naik' : 'bsm-turun') + baris('Undi di kerusi anda', sk(tanda(o)), o >= 0 ? 'bsm-naik' : 'bsm-turun') +
      '<p class="note">Kekuatan naik melalui Persidangan Tahunan Negeri dan kemenangan kerusi. Kuota dan tindakan ada di Tindakan › Parti.</p><p class="note">⚠️ Kuota, takwim dan semua angka ialah andaian permainan. Watak NPC fiksyen.</p></div></section>';
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pjg]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-pjg');
    if (a === 'minta') { if (W.NusaRundingUI) { W.NusaRundingUI.main('pru', 'PARLIMEN'); } return; }
    var r = a === 'negeri' ? M.negeri() : a === 'bantu' ? M.bantu() : null; if (!r) { return; }
    if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (UI().render) { UI().render(); }
  });
  W.MyPolitikPejuangUI = { kad: kad, kadTindakan: kadTindakan };
})(window);
/* js/lebih-ui.js */
;/* ==========================================================================
   Nusa Politik — js/lebih-ui.js   (v16.19)
   Kerja lebih masa: jalur dalam Tindakan › Utama dan tetingkap pengesahan.
   Peraturan dan angka dalam js/stress.js (CONFIG.LEBIH).
   ========================================================================== */
(function (W) {
  'use strict';
  function S() { return W.MyPolitikSave; }
  function T() { return W.MyPolitikStres; }

  function kad(p) {
    var c = T() && T().semakLebih ? T().semakLebih(p) : null; if (!c || c.kod === 'tamat' || c.kod === 'penjara') { return ''; }
    if (!c.boleh) {
      var letih = c.kod === 'letih';
      return '<div class="lm lm--tutup' + (letih ? ' lm--letih' : '') + '" data-lebih="' + c.kod + '"><span aria-hidden="true">' + (letih ? '🥵' : '🌙') + '</span><div><b>' + (letih ? 'Terlalu letih untuk kerja lebih masa' : 'Kerja lebih masa') + '</b><small>' + c.sebab + '</small></div></div>';
    }
    return '<div class="lm" data-lebih="buka"><span aria-hidden="true">🌙</span><div><b>Kerja lebih masa</b><small>+1 AP, Stress +' + c.kos + '</small></div>' +
      '<button type="button" class="btn btn--gold btn--sm" data-act="lebih-masa" data-fk="lebih">Buka</button></div>';
  }

  async function buka() {
    var U = W.NusaUI, p = S().loadPlayer(), c = T().semakLebih(p); if (!c.boleh) { U.toast(c.sebab, 'ralat'); return; }
    var isi = '<p>Bekerja hingga lewat malam. AP bertambah sekarang, badan menanggung kemudian.</p><div class="lm-tg">' + c.senarai.map(function (x, i) {
      var k = i < c.kali ? 'is-lepas' : i === c.kali ? 'is-kini' : '';
      return '<div class="lm-k ' + k + '"><small>Kali ke-' + (i + 1) + '</small><b>+1 AP</b><em>Stress +' + x + '</em><small>' + (i < c.kali ? '✓ Diambil' : i === c.kali ? 'Pilihan sekarang' : '🔒 Belum dibuka') + '</small></div>';
    }).join('') + '</div><div class="lm-uj"><div><small>AP</small><b data-i18n-skip>' + c.ap + ' → ' + (c.ap + 1) + '</b></div><div><small>Stress</small><b data-i18n-skip>' + c.stress + ' → ' + c.stressBaru + '</b></div><div><small>Tahap</small><b>' + c.label + '</b></div></div>' +
      '<div class="lm-sk" aria-hidden="true"><i></i><i></i><i></i><i></i><u style="left:' + c.stressBaru + '%"></u></div><div class="lm-skl" aria-hidden="true" data-i18n-skip><span style="left:0">0</span><span style="left:40%">40</span><span style="left:60%">60</span><span style="left:80%">80</span></div>' +
      '<p>⚠️ Lebih 40, Kesihatan berhenti pulih. Lebih 60, Kesihatan mula merosot.</p>';
    var ya = await U.modal({ tajuk: '🌙 Kerja lebih masa', isi: isi, butang: [{ label: 'Batal', nilai: false }, { label: 'Ambil +1 AP', nilai: 'ya', kelas: 'btn--gold' }] });
    if (ya !== 'ya') { return; }
    var r = T().kerjaLebih(); U.render(); if (!r.ok) { U.toast(r.ralat, 'ralat'); }   // jaya: notifikasi perubahan (paparan.js) sudah menunjukkan AP dan Stress
  }
  W.NusaLebihUI = { kad: kad, buka: buka };
})(window);
/* js/telefon.js */
;/* ==========================================================================
   Nusa Politik — js/telefon.js   (v16.19)
   Paparan telefon ringkas (css/telefon.css, lebar <= 600px):
   - pindahkan butang notifikasi dan muzik ke bar atas (dan kembalikan pada skrin lebar)
   - jalur profil boleh dibuka / ditutup
   - kad tindakan: ketik kad = penerangan, butang AP = lakukan
   - sasar(pemilih): elemen yang patut disorot tutorial / latihan apabila elemen asal disorok
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, mq = W.matchMedia ? W.matchMedia('(max-width: 600px)') : null, mqL = W.matchMedia ? W.matchMedia('(min-width: 900px)') : null;
  function $(id) { return D.getElementById(id); }
  function aktif() { return !!(mq && mq.matches); }
  function profil() { return D.querySelector('.dash-profile'); }

  function susun() {
    var kepala = D.querySelector('.app-header .header-actions'), menu = $('btn-menu'), a = aktif() || !!(mqL && mqL.matches);   // v16.35: komputer juga (butang terapung menutup lajur watak)
    if (!kepala || !menu) { return; }
    ['pp-loceng', 'mpa-bar'].forEach(function (id) {
      var b = $(id); if (!b) { return; }
      if (a && b.parentNode !== kepala) { kepala.insertBefore(b, menu); } else if (!a && b.parentNode === kepala) { D.body.appendChild(b); }
    });
  }

  function togol(buka) {
    var k = profil(), b = $('tf-tog'); if (!k || !b) { return; }
    var o = buka === undefined ? !k.classList.contains('is-buka') : !!buka;
    k.classList.toggle('is-buka', o); b.setAttribute('aria-expanded', String(o));
    if (o && aktif()) { W.scrollTo(0, 0); }
  }

  /** Tutorial / latihan: elemen setara pada telefon bagi pemilih yang disorok. Pulang null jika tiada pertukaran. */
  function sasar(sel) {
    if (!aktif() || !sel) { return null; }
    var m = /^#tab-([a-z]+)$/.exec(sel); if (m) { return D.querySelector('#bottom-nav [data-tab="' + m[1] + '"]'); }
    if (sel === '.tut-fab') { return $('btn-menu'); }
    var e = null; try { e = D.querySelector(sel); } catch (x) { return null; }
    if (!e) { return null; }
    if (sel === '#btn-bersara') { e.classList.add('tf-tunjuk'); return e; }
    var k = profil(), dalam = k && k.contains(e) && !e.closest('.dash-bulan');
    if (k && k.classList.contains('is-buka') !== !!(dalam && !e.closest('.res-bar, .meter:first-child'))) { togol(!!(dalam && !e.closest('.res-bar, .meter:first-child'))); }
    return e;
  }

  function latihan() { var L = W.MyPolitikLatihan; return !!(L && L.aktif && L.aktif()); }

  D.addEventListener('click', function (ev) {
    var t = ev.target; if (!t || !t.closest || !aktif()) { return; }
    var ap = t.closest('.tn-apc');
    if (ap) { var ck = ap.parentNode.querySelector('.choice'); if (ck) { ck.click(); } return; }
    var c = t.closest('.tn-kad > .choice');
    if (c && ev.detail > 0 && !latihan()) {                                  // klik papan kekunci / program (detail 0) terus melakukan tindakan
      ev.preventDefault(); ev.stopPropagation();
      var o = c.classList.toggle('is-buka'); c.setAttribute('aria-expanded', String(o)); return;
    }
    if (t.closest('#tf-tog')) { togol(); return; }
    if (t.closest('.dash-profile') && !t.closest('button, a, summary, .is-buka .takwim') && !D.querySelector('.tut-kad')) { togol(); return; }
    if (t.closest('#bottom-nav [data-tab]')) { togol(false); W.setTimeout(function () { W.scrollTo(0, 0); }, 0); }
  }, true);

  function mula() {
    susun();
    var bt = $('tel-bantuan'), lg = $('tel-lagu'), v = $('tel-vol'), A = W.MyPolitikAudio, x = $('menu-tutup');
    if (bt) { bt.addEventListener('click', function () { if (x) { x.click(); } var f = $('tut-fab'); if (f) { f.click(); } }); }
    if (lg) { var l0 = $('btn-lagu'); lg.hidden = !l0 || l0.style.display === 'none'; lg.addEventListener('click', function () { if (x) { x.click(); } if (l0) { W.setTimeout(function () { l0.click(); }, 0); } }); }
    var rs = $('tel-reset'), r0 = $('btn-reset'); if (rs && r0) { rs.addEventListener('click', function () { if (x) { x.click(); } r0.click(); }); }
    if (v) { var asal = D.querySelector('.mpa-vol'); if (asal) { v.value = asal.value; } v.addEventListener('input', function () { if (asal) { asal.value = v.value; } if (A && A.setVolume) { A.setVolume(v.value / 100); } }); }
    if (mq) { var u = function () { susun(); if (!aktif()) { togol(false); } }; if (mq.addEventListener) { mq.addEventListener('change', u); } else if (mq.addListener) { mq.addListener(u); } }
    if (mqL && mqL.addEventListener) { mqL.addEventListener('change', susun); }
    if (W.MutationObserver) { var mo = new W.MutationObserver(susun); mo.observe(D.body, { childList: true }); }   // loceng dan bar muzik dibina oleh modul lain
  }
  W.NusaTelefon = { aktif: aktif, sasar: sasar, togol: togol, susun: susun };
  if (D.readyState === 'loading') { D.addEventListener('DOMContentLoaded', mula); } else { mula(); }
})(window);
/* js/susun.js */
;/* ==========================================================================
   Nusa Politik — js/susun.js   (v16.35, maklum balas baris 124, mockup v16-susun-atur dipersetujui)
   Susun atur lebih kemas (gaya dalam css/susun.css):
     - tab Tindakan: keputusan menunggu menjadi baris "Perlu perhatian"; kad dalam sub-tab menjadi baris yang boleh dibuka;
       pada telefon, tab bermula dengan menu kumpulan.
     - komputer: butang Butiran pada lajur watak, kad "Akan datang" di sisi.
   Ujian automatik (navigator.webdriver) melihat semua kad terbuka dan sub-tab Utama, kecuali __UJI_SUSUN__ ditetapkan.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, mq = W.matchMedia ? W.matchMedia('(max-width: 600px)') : null;
  var EMOJI = /^\s*((?:\p{Extended_Pictographic}|\p{Regional_Indicator})[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D\p{Regional_Indicator}]*)\s*/u;
  function $(id) { return D.getElementById(id); }
  function auto() { return !!(W.navigator && W.navigator.webdriver) && !W.__UJI_SUSUN__; }
  function telefon() { return !!(mq && mq.matches); }
  function panduan() { var L = W.MyPolitikLatihan; return !!((L && L.aktif && L.aktif()) || D.querySelector('.tut-kad')); }
  /** Telefon: tab Tindakan bermula dengan menu kumpulan (bukan semasa tutorial atau latihan). */
  function menu() { return telefon() && !auto() && !panduan(); }
  function ingat() { try { return JSON.parse(W.sessionStorage.getItem('nusa_susun') || '{}'); } catch (e) { return {}; } }
  function simpan(k, v) { try { var o = ingat(); o[k] = v ? 1 : 0; W.sessionStorage.setItem('nusa_susun', JSON.stringify(o)); } catch (e) { /* abai */ } }
  function kunci(t) { return String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40); }

  /** Bungkus satu kad (section.card) menjadi baris <details>. */
  function baris(kad, ruang, buka) {
    var nT = kad.getAttribute('data-ss-t'), nK = kad.getAttribute('data-ss-k'), h = kad.querySelector('h2, h3'), label = kad.querySelector('.isu-label'), asal = h || label; if (!asal) { return null; }
    var bm = asal.textContent.trim(), m = EMOJI.exec(bm), ikon = m ? m[1] : (label && EMOJI.exec(label.textContent) || [])[1] || '📌', id = ruang + ':' + kunci(bm.replace(EMOJI, '')), st = ingat();
    var d = D.createElement('details'); d.className = 'ss-b'; d.setAttribute('data-ss', id); d.open = auto() || (Object.prototype.hasOwnProperty.call(st, id) ? !!st[id] : !!buka);
    var s = D.createElement('summary'), i = D.createElement('span'), t = D.createElement('span'), b = D.createElement('b'), k = D.createElement('span');
    i.className = 'ss-i'; i.setAttribute('aria-hidden', 'true'); i.textContent = ikon; t.className = 'ss-t'; b.innerHTML = asal.innerHTML; if (m) { var n1 = b; while (n1 && n1.nodeType !== 3) { n1 = n1.firstChild; } if (n1) { n1.nodeValue = n1.nodeValue.replace(EMOJI, ''); } }   // v17.59: termasuk emoji di dalam <span>
    if (nT) { b.textContent = nT.replace(EMOJI, ''); }   // v17.58: ikon tidak lagi berganda
    t.appendChild(b); if (nK) { var sk = D.createElement('small'); sk.textContent = nK; t.appendChild(sk); } else if (h && label) { var sm = D.createElement('small'); sm.innerHTML = label.innerHTML; if (sm.firstChild && sm.firstChild.nodeType === 3) { sm.firstChild.nodeValue = sm.firstChild.nodeValue.replace(EMOJI, ''); } t.appendChild(sm); }
    k.className = 'ss-k'; k.textContent = 'Buka'; s.appendChild(i); s.appendChild(t); s.appendChild(k);
    if (kad.hasAttribute('data-jenama-skip')) { d.setAttribute('data-jenama-skip', ''); }
    kad.parentNode.insertBefore(d, kad); d.appendChild(s); d.appendChild(kad); return d;
  }
  /* ---------- v17.60 (mockup v17-kad-disatukan dipersetujui): kad Parti dan Kerajaan disatukan mengikut kerja ----------
     Hanya susun atur: setiap kad asal dan butangnya kekal, dipindahkan ke dalam baris kumpulan. Kad yang tiada dalam senarai kekal berasingan di atas. */
  var KUMP = {
    parti: [
      { id: 'gabungan', i: '🤝', t: 'Gabungan dan rakan', r: [/^gabungan-parti-anda/, /^pikat-parti-lain/, /^persefahaman-parti/, /^rakan-di-dun/, /^jatuhkan-rakan-gabungan/] },
      { id: 'calon', i: '🪪', t: 'Calon dan kerusi', r: [/^calon-pilihan-anda/, /^pelan-pru-parti/, /^calon-kerusi-sukar/, /^kosongkan-kerusi-lawan/, /^kerusi-dun-setiap-negeri/] },
      { id: 'organisasi', i: '🏛️', t: 'Organisasi parti', r: [/^kewangan-parti/, /^badan-/, /^veteran-/, /^gerakan-parti-negeri/, /^had-penggal-ketua-parti/] }
    ],
    kerajaan: [
      { id: 'kerja', i: '🏛️', t: 'Kerja jawatan anda', r: [/^(perdana-menteri|menteri-besar|ketua-menteri|premier)$/, /^(pejabat-pemimpin|tugas-bulan-ini)/, /^jemaah-menteri/, /^prestasi-negeri-/, /^pulangkan-mandat/, /^kuota-senator/, /^(jawatan-lantikan-politik|lantikan-glc)/] },
      { id: 'negeri', i: '🗺️', t: 'Negeri', r: [/^kerajaan-negeri-lain/, /^(menteri-besar|ketua-menteri|premier)-/, /^peta-prn/] },
      { id: 'pejabat', i: '🧑\u200d💼', t: 'Pejabat dan kemudahan anda', r: [/^gaji-dan-pejabat/, /^pembantu-peribadi/, /^pemandu-dan-pengawal/, /^kereta-rasmi/] },
      { id: 'keadaan', i: '📊', t: 'Keadaan kerajaan', r: [/^siapa-memerintah/, /^rapor-kerajaan/, /^dana-(negeri|rizab)/, /^gps-di-parlimen/] }
    ]
  };
  var KET = [[/^gabungan-parti-anda/, 'Kedudukan dan kuota kerusi'], [/^pikat-parti-lain/, 'Ajak parti masuk gabungan'], [/^persefahaman-parti/, 'Janji tidak bertembung'], [/^rakan-di-dun/, 'Sokongan di negeri anda'], [/^jatuhkan-rakan-gabungan/, 'Tekan atau singkirkan rakan'],
    [/^calon-pilihan-anda/, 'Sokong calon sebelum pilihan raya'], [/^calon-kerusi-sukar/, 'Hantar calon ke kerusi yang sukar dimenangi'], [/^kosongkan-kerusi-lawan/, 'Cetuskan pilihan raya kecil'], [/^kerusi-dun-setiap-negeri/, 'Sasaran kerusi DUN'],
    [/^kewangan-parti/, 'Dana, resit dan audit'], [/^gerakan-parti-negeri/, 'Jentera parti di negeri'], [/^had-penggal/, 'Tempoh memimpin parti'], [/^pulangkan-mandat/, 'Bubar dan adakan pilihan raya'], [/^kuota-senator/, 'Cadangkan Senator'],
    [/^gaji-dan-pejabat/, 'Gaji dan peruntukan pejabat'], [/^pembantu-peribadi/, 'Pegawai yang membantu anda'], [/^pemandu-dan-pengawal/, 'Keselamatan dan perjalanan'], [/^kereta-rasmi/, 'Pilih kereta'], [/^siapa-memerintah/, 'Kerajaan pusat dan negeri'], [/^rapor-kerajaan/, 'Gred penggal kerajaan'], [/^dana-rizab/, 'Simpanan negara'], [/^peta-prn/, 'Undi di setiap DUN']];
  function idKad(d) { var k = d.getAttribute('data-ss'); if (k) { return k.split(':')[1]; } var s = d.querySelector('summary .lipat__t') || d.querySelector('summary'); return s ? kunci((d.getAttribute('data-ss-t') || s.textContent).trim().replace(EMOJI, '')) : ''; }
  /** Ringkasan baris dalam kumpulan: ikon, nama, satu ayat penerangan. Kad <details> asal (jr-kad, pbr-kad, lipat) turut diseragamkan. */
  function seragam(d, id) {
    var s = d.querySelector('summary'), t = s && s.querySelector('.ss-t');
    if (s && !t) {
      var asal = s.querySelector('.lipat__t') || s, m = EMOJI.exec(asal.textContent.trim()), i = D.createElement('span'), b = D.createElement('b'), n = asal; t = D.createElement('span');
      while (n && n.nodeType !== 3) { n = n.firstChild; } if (n && m) { n.nodeValue = n.nodeValue.replace(EMOJI, ''); }
      i.className = 'ss-i'; i.setAttribute('aria-hidden', 'true'); i.textContent = m ? m[1] : '📌'; t.className = 'ss-t'; while (asal.firstChild) { b.appendChild(asal.firstChild); } t.appendChild(b); s.textContent = ''; s.appendChild(i); s.appendChild(t); s.className = '';
    }
    var sv = t && t.querySelector('b > svg:first-child'), ik = s && s.querySelector('.ss-i'); if (sv && ik) { ik.textContent = ''; ik.appendChild(sv); }   // ikon SVG (Veteran)
    d.classList.add('ss-sub'); var ket = KET.filter(function (x) { return x[0].test(id); })[0]; if (t && ket && !t.querySelector('small')) { var k = D.createElement('small'); k.textContent = ket[1]; t.appendChild(k); }
  }
  function kumpul(pn, sub, el) {
    var K = KUMP[sub]; if (!K) { return; }
    if (sub === 'kerajaan') { var pr = el.querySelector('.tn-pane[data-sub="kawasan"] > [data-ss="kawasan:peta-prn"]'); if (pr) { pn.appendChild(pr); } }
    var ada = Array.prototype.filter.call(pn.children, function (x) { return x.tagName === 'DETAILS'; }).map(function (x) { return { e: x, id: idKad(x) }; }), nota = Array.prototype.filter.call(pn.children, function (x) { return x.tagName === 'P'; }), st = ingat();
    K.forEach(function (g) {
      var l = []; g.r.forEach(function (r) { ada.forEach(function (x) { if (!x.g && r.test(x.id)) { x.g = 1; l.push(x); } }); }); if (!l.length) { return; } if (l.length === 1) { pn.appendChild(l[0].e); return; }
      var id = sub + ':k-' + g.id, d = D.createElement('details'), s = D.createElement('summary'), dl = D.createElement('div'), pm = g.id === 'kerja' && l.some(function (x) { return x.id === 'perdana-menteri'; });
      d.className = 'ss-b ss-kump'; d.setAttribute('data-ss', id); d.open = st[id] !== undefined ? !!st[id] : l.some(function (x) { return !x.e.hasAttribute('data-ss') && !x.e.classList.contains('lipat') && x.id !== 'kereta-rasmi' && x.e.open; });
      s.innerHTML = '<span class="ss-i" aria-hidden="true">' + g.i + '</span><span class="ss-t"><b>' + (pm ? 'Kerja Perdana Menteri' : g.t) + '</b><small><span data-i18n-skip>' + l.length + '</span> <span>perkara</span></small></span><span class="ss-k">Buka</span>'; dl.className = 'ss-in';
      l.forEach(function (x) { seragam(x.e, x.id); dl.appendChild(x.e); }); d.appendChild(s); d.appendChild(dl); pn.appendChild(d);
    });
    nota.forEach(function (x) { pn.appendChild(x); });
  }
  /* ---------- v17.64 (mockup v17-profil-dikemas dipersetujui): Peribadi, Keluarga dan Pencapaian menjadi baris ringkas ---------- */
  function elem(t, c, h) { var e = D.createElement(t); if (c) { e.className = c; } if (h !== undefined) { e.innerHTML = h; } return e; }
  function kecil(teks, tetap) { return teks === null || teks === undefined || teks === '' ? '' : '<small' + (tetap ? ' data-i18n-skip data-jenama-skip' : '') + '>' + W.NusaAsas.esc(teks) + '</small>'; }
  /** Baris <details> baharu. isi: nod atau senarai nod. */
  function petak(id, ikon, tajuk, nota, isi, buka) {
    var st = ingat(), d = elem('details', 'ss-b'), b = elem('div', 'ss-in'); d.setAttribute('data-ss', id); d.open = st[id] !== undefined ? !!st[id] : !!buka;
    d.appendChild(elem('summary', '', '<span class="ss-i" aria-hidden="true">' + ikon + '</span><span class="ss-t"><b>' + tajuk + '</b>' + (nota || '') + '</span><span class="ss-k">Buka</span>')); [].concat(isi).forEach(function (n) { b.appendChild(n); }); d.appendChild(b); return d;
  }
  /** Kad lipat menjadi ahli kumpulan (tertutup pada mulanya, keadaan diingati sepanjang sesi). */
  function ahliLipat(d, id, buka) { var l = d.querySelector('summary .lipat__l'), st = ingat(), k = 'pf:' + id; if (l) { l.remove(); } seragam(d, id); if (l) { d.querySelector('summary .ss-t b').appendChild(l); } d.classList.remove('lipat'); d.setAttribute('data-ss', k); d.open = st[k] !== undefined ? !!st[k] : !!(buka || l); return d; }
  function barisLipat(d, id, tajuk) { var b = ahliLipat(d, id), k = elem('span', 'ss-k', 'Buka'); b.classList.remove('ss-sub'); b.classList.add('ss-b'); b.querySelector('summary').appendChild(k); if (tajuk) { b.querySelector('summary .ss-t b').textContent = tajuk; } return b; }
  function profil(el, p) {
    var pn = function (s) { return el.querySelector('.tn-pane[data-sub="' + s + '"]'); }, a = pn('peribadi'), k = pn('keluarga'), c = pn('pencapaian'); if (a) { peribadi(a, p); } if (k) { keluarga(k, p); } if (c) { pencapaian(c, p); }
  }
  function rm(n) { return 'RM ' + (Number(n) || 0).toLocaleString('en-MY'); }
  function peribadi(pn, p) {
    var L = function (id) { return pn.querySelector(':scope > [data-lipat="' + id + '"]'); }, diri = ['pf-klinik', 'pf-nama', 'pf-gaya'].map(function (x) { var d = L(x); return d ? ahliLipat(d, x) : null; }).filter(Boolean), didik = L('pf-pendidikan'), harta = L('pf-harta'), letak = [];
    if (diri.length) { letak.push(petak('peribadi:k-diri', '🏥', 'Diri dan kesihatan', kecil('Klinik, nama dan gaya kepimpinan'), diri, diri.some(function (d) { return d.open; }))); }
    if (didik) { letak.push(barisLipat(didik, 'pf-pendidikan', 'Pendidikan dan bahasa')); }
    if (harta) {
      var seg = harta.querySelector('.kw-seg'), isi = harta.querySelector('.kw-isi'), der = ['kad-belanja', 'kad-ancaman'].map(function (x) { return harta.querySelector('#' + x); }).filter(Boolean), lencana = harta.querySelector('summary .lipat__l');
      if (seg && isi && isi.parentNode) {
        var bal = elem('div', 'kw-seg ss-wang'), st = ingat(), on = !!(st['peribadi:kw'] || lencana), wang = [], HT = W.MyPolitikHarta, r = HT && HT.ringkasan ? HT.ringkasan(p) : null, SP = W.MyPolitikSPRM, akt = '';
        var KT = { aset: 'Hartanah, kenderaan dan koleksi', bank: 'Simpanan dan pinjaman', saham: 'Pelaburan', pendapatan: 'Gaji dan belanja bulanan' };
        Array.prototype.forEach.call(seg.querySelectorAll('[data-kw="tab"]'), function (b) {
          var id = b.getAttribute('data-id'), m = EMOJI.exec(b.textContent.trim()), bil = b.querySelector('i'), nm = (bil ? b.textContent.replace(bil.textContent, '') : b.textContent).trim().replace(EMOJI, ''), buka = on && b.classList.contains('is-on'), w = elem('div', id === 'sprm' ? 'ss-b ss-tabw' : 'ss-sub ss-tabw');
          if (b.classList.contains('is-on')) { akt = id; }
          b.className = 'ss-tab'; b.removeAttribute('role'); b.removeAttribute('aria-selected'); b.setAttribute('aria-expanded', String(buka)); b.innerHTML = '<span class="ss-i" aria-hidden="true">' + (m ? m[1] : '📌') + '</span><span class="ss-t"><b><span>' + nm + '</span>' + (bil ? ' <span class="ss-n" data-i18n-skip>' + bil.textContent + '</span>' : '') + '</b>' + (id === 'sprm' ? (SP ? '<small><span>Risiko SPRM</span> <span data-i18n-skip>' + Math.round(SP.risiko(p)) + ' / 100</span></small>' : '') : kecil(KT[id] || '')) + '</span><span class="ss-a" aria-hidden="true">' + (buka ? '▴' : '›') + '</span>';
          w.appendChild(b); if (buka) { var pj = elem('div', 'ss-tabi'); pj.appendChild(isi); w.appendChild(pj); } if (id === 'sprm') { bal.integriti = w; } else { wang.push(w); }
        });
        wang.sort(function (x, y) { var o = ['pendapatan', 'bank', 'saham', 'aset'], q = function (z) { return o.indexOf(z.querySelector('[data-kw="tab"]').getAttribute('data-id')); }; return q(x) - q(y); });
        var dw = petak('peribadi:k-wang', '💰', 'Wang dan harta', r ? kecil(rm(r.bersih), true) : '', wang, on && akt !== 'sprm'); dw.setAttribute('data-lipat', 'pf-harta'); if (lencana) { dw.querySelector('summary .ss-t b').appendChild(lencana); dw.open = true; }
        bal.appendChild(dw); if (bal.integriti) { bal.appendChild(bal.integriti); } letak.push(bal); harta.remove();
      }
      if (der.length && seg) { der.forEach(function (x) { var h = x.querySelector('h3'); if (x.id === 'kad-belanja' && h) { x.setAttribute('data-ss-t', 'Derma dan hidup mewah'); } pn.appendChild(x); }); der = der.map(function (x) { var b = baris(x, 'peribadi', false); seragam(b, x.id); return b; }); letak.push(petak('peribadi:k-derma', '💚', 'Derma, gaya hidup dan keselamatan', kecil('Bantu rakyat, belanja mewah, pengawal'), der)); }
    }
    letak.forEach(function (x) { pn.appendChild(x); });
  }
  function keluarga(pn, p) {
    var s = pn.querySelector(':scope > .kl-kad'); if (!s || !s.querySelector(':scope > .kl-h')) { return; } var KL = W.MyPolitikKeluarga, kk = KL.keadaan(p), bil = kk.anak ? kk.anak.length : 0, G = [
      { id: 'pasangan', i: '💍', t: 'Pasangan dan agama', r: /Pasangan|Agama/, n: kk.pasangan ? kecil(kk.pasangan.nama, true) : kecil('Bujang') },
      { id: 'anak', i: '🧒', t: 'Anak', r: /Anak/, n: '<small><span data-i18n-skip>' + bil + '</span> <span>orang</span></small>' },
      { id: 'ibubapa', i: '🧓', t: 'Ibu bapa dan adik-beradik', r: /Ibu bapa/, n: '' },
      { id: 'harta', i: '🏦', t: 'Harta, amanah dan pilihan keluarga', r: /Harta|Rumah tangga/, n: '' }], kini = null, akhir = s;
    Array.prototype.slice.call(s.children).forEach(function (x) { if (x.classList.contains('kl-h')) { var tx = x.textContent; kini = G.filter(function (g) { return g.r.test(tx); })[0] || kini || G[3]; } if (kini) { (kini.l = kini.l || []).push(x); } });
    var kp = pn.querySelector(':scope > .kp2-kad');
    G.forEach(function (g) {
      if (!g.l && !(g.id === 'harta' && kp)) { return; } var b = elem('section', 'card kl-kad'), h = (g.l || []).filter(function (x) { return x.classList.contains('kl-h'); }); if (h.length === 1) { h[0].hidden = true; } (g.l || []).forEach(function (x) { b.appendChild(x); });
      var isi = g.l ? [b] : []; if (g.id === 'harta' && kp) { isi.push(kp); } var d = petak('keluarga:k-' + g.id, g.i, g.t, g.n, isi); akhir.parentNode.insertBefore(d, akhir.nextSibling); akhir = d;
    });
    if (s.children.length <= 1) { s.remove(); } var dn = pn.querySelector(':scope > [data-lipat="pf-dinasti"]'); if (dn) { barisLipat(dn, 'pf-dinasti'); }
  }
  function pencapaian(pn, p) {
    var s = pn.querySelector('.lipat__isi .pc-kat'); if (!s) { return; } s = s.parentNode; var UI = W.NusaPencapaian_UI, hp = UI && UI.hampir ? UI.hampir(p) : null, pertama = s.querySelector('.pc-kat'), kats = Array.prototype.slice.call(s.querySelectorAll('.pc-kat')), satu = kats.length === 1;
    Array.prototype.forEach.call(s.querySelectorAll('.pc-c'), function (b) { if (!/^(semua|kunci)$/.test(b.getAttribute('data-pc-kat')) && !b.classList.contains('is-on')) { b.hidden = true; } });
    if (hp) { var z = elem('button', 'ss-dekat', '<span class="ss-i" aria-hidden="true">⭐</span><span class="ss-t"><b>Paling hampir</b><small><span>' + W.NusaAsas.esc(hp.d.nama) + '</span>: <span>' + W.NusaAsas.esc(hp.kem) + '</span></small></span><span class="ss-k">Lihat</span>'); z.type = 'button'; z.setAttribute('data-ss-dekat', hp.d.id); s.insertBefore(z, pertama); }
    kats.forEach(function (h) {
      var l = [], x = h.nextElementSibling, m = /(\d+) \/ (\d+)/.exec(h.textContent), nm = h.querySelector('span'), ik = EMOJI.exec(h.textContent.trim()); while (x && x.classList.contains('pc-kad')) { l.push(x); x = x.nextElementSibling; }
      var baru = l.some(function (y) { return y.querySelector('.pc-baru'); }), d = petak('pencapaian:' + kunci(nm.textContent), ik ? ik[1] : '🏆', nm.innerHTML + (baru ? ' <span class="ss-n">Baharu</span>' : ''), m ? '<small data-i18n-skip>' + m[1] + ' / ' + m[2] + '</small><i class="ss-pg" aria-hidden="true"><i style="width:' + Math.round(m[1] / m[2] * 100) + '%"></i></i>' : '', l, satu); s.insertBefore(d, h); h.remove();
    });
  }
  D.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target : null, b = t && t.closest('.ss-tab'); if (b) { simpan('peribadi:kw', !(ev.isTrusted && b.getAttribute('aria-expanded') === 'true')); return; }
    b = t && t.closest('[data-ss-dekat]'); if (b) { var e = D.querySelector('[data-pc-id="' + b.getAttribute('data-ss-dekat') + '"]'); if (e) { W.NusaSusun.buka(e); e.scrollIntoView({ block: 'center' }); } }
  }, true);
  function anakKad(el) { return Array.prototype.filter.call(el.children, function (x) { return x.tagName === 'SECTION' && x.classList.contains('card'); }); }
  function kemas(el, tab, p) {
    datang(p); if (tab === 'profil' && !auto() && p) { try { profil(el, p); } catch (eP) { if (W.console) { W.console.error('[susun profil]', eP); } } } if (tab !== 'tindakan') { return; }
    var sg = el.querySelector('.tn-segera');
    if (sg) {
      var l = anakKad(sg), n = 0; l.forEach(function (k) { if (baris(k, 'segera', n === 0 && !telefon())) { n++; } });
      if (n) { var h = D.createElement('h2'); h.className = 'ss-h'; h.innerHTML = '<span>Perlu perhatian</span> <span class="ss-n" data-i18n-skip>' + n + '</span>'; sg.insertBefore(h, sg.firstChild); var bl = el.querySelector('.tn-balik'); if (bl) { bl.insertAdjacentHTML('beforeend', '<span class="ss-n" data-i18n-skip>' + n + '</span>'); } }
    }
    Array.prototype.forEach.call(el.querySelectorAll('.tn-pane'), function (pn) {
      if (pn.getAttribute('data-sub') === 'utama') { return; }
      var k = anakKad(pn); if (k.length < 2 && !(KUMP[pn.getAttribute('data-sub')] && k.length)) { return; } pn.classList.add('ss-grid'); k.forEach(function (x) { baris(x, pn.getAttribute('data-sub'), false); });
    });
    if (!auto()) { Object.keys(KUMP).forEach(function (s) { var pn = el.querySelector('.tn-pane[data-sub="' + s + '"]'); if (pn) { kumpul(pn, s, el); } }); }
  }

  /* ---------- Akan datang (komputer) ---------- */
  function datang(p) {
    var e = $('ss-datang'); if (!e || !p) { return; }
    try {
      var P = W.MyPolitikPRU, E = W.MyPolitikElection, pr = P && P.getPRU ? P.getPRU(p) : null, BL = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'], t = parseInt(p.tahun, 10), b = parseInt(p.bulan, 10), o = [], y;
      var bebasK = (P && P.dipecat && P.dipecat(p)) || !!(p.tyt && p.tyt.aktif) || !!(p.duta && p.duta.aktif); if (!bebasK && E && E.adalahTahunPemilihan) { for (y = t; y < t + 6; y++) { if (E.adalahTahunPemilihan(y)) { o.push({ i: y === t ? t * 12 + b : y * 12 + 1, a: y === t ? 'Tahun ini' : 'Januari', y: y === t ? '' : y, t: 'Pemilihan parti' }); break; } } }
      if (pr && !pr.aktif && pr.tahunPRU) { o.push({ i: pr.tahunPRU * 12 + (Number(pr.bulanPRU) || 1), a: BL[(Number(pr.bulanPRU) || 1) - 1], y: pr.tahunPRU, t: pr.jenisPBB === 'PRN' ? 'Pilihan raya negeri' : 'Pilihan raya umum' }); }
      var MT = W.MyPolitikMeeting, ms = !bebasK && MT && MT.getKeadaanMesyuarat ? MT.getKeadaanMesyuarat(p).peringkat.filter(function (x) { return !x.sayap && x.tetingkap && x.tetingkap.mula && x.tetingkap.tamat >= b && x.status !== 'selesai'; }).sort(function (x, z) { return x.tetingkap.mula - z.tetingkap.mula; })[0] : null;   // takwim dan istilah ikut parti
      if (ms) { o.push({ i: t * 12 + Math.max(b, ms.tetingkap.mula), a: BL[Math.max(b, ms.tetingkap.mula) - 1], y: t, t: ms.nama }); }
      o.sort(function (x, z) { return x.i - z.i; });
      e.innerHTML = '<h2 class="stats-panel__title">Akan datang</h2><ul class="ss-d">' + o.map(function (x) { return '<li><b>' + x.t + '</b><small><span>' + x.a + '</span>' + (x.y ? ' <span data-i18n-skip>' + x.y + '</span>' : '') + '</small></li>'; }).join('') + '</ul>'; e.hidden = !o.length;
    } catch (x) { e.hidden = true; }
  }

  D.addEventListener('toggle', function (ev) { var d = ev.target; if (d && d.classList && d.classList.contains('ss-b') && d.hasAttribute('data-ss') && !auto()) { simpan(d.getAttribute('data-ss'), d.open); } }, true);
  D.addEventListener('click', function (ev) {
    var t = ev.target; if (!t || !t.closest) { return; }
    if (t.closest('#tf-tog') && !telefon()) { var k = D.querySelector('.dash-profile'), o = k.classList.toggle('is-buka'); $('tf-tog').setAttribute('aria-expanded', String(o)); return; }
    var n = t.closest('#bottom-nav [data-tab="tindakan"]'), pn = $('panel-tindakan');     // ketik Tindakan sekali lagi = kembali ke menu
    if (n && pn && !pn.hidden && menu() && W.NusaUI) { W.NusaUI.subTindakan('menu'); W.scrollTo(0, 0); }
    if (t.closest('.tn-seg.is-menu [data-act="tn-sub"], .tn-balik')) { W.setTimeout(function () { W.scrollTo(0, 0); }, 0); }
  });
  /* ---------- v16.53 (baris 174): komputer lebih ringkas: panel sisi dilipat, Bersara dan Reset dalam Menu ---------- */
  function sisi() {
    var a = D.querySelector('.dashboard-layout__side'), l = a ? Array.prototype.filter.call(a.children, function (x) { return x.id !== 'ss-datang'; }) : []; if (!l.length || a.querySelector('.ss-lain')) { return; }
    var d = D.createElement('details'), m = W.matchMedia('(min-width: 900px)'), b = false; d.className = 'ss-lain'; d.innerHTML = '<summary>📊 <span>Sokongan, isu dan log</span></summary>'; l.forEach(function (x) { d.appendChild(x); }); a.appendChild(d);
    try { b = W.localStorage.getItem('nusa_sisi') === '1'; } catch (e) { /* abai */ } function set() { d.open = !m.matches || b; } set(); if (m.addEventListener) { m.addEventListener('change', set); }
    d.querySelector('summary').addEventListener('click', function () { b = !d.open; try { W.localStorage.setItem('nusa_sisi', b ? '1' : '0'); } catch (e) { /* abai */ } });
  }
  if (!auto()) { D.documentElement.classList.add('ss'); if (D.readyState === 'loading') { D.addEventListener('DOMContentLoaded', sisi); } else { sisi(); } }
  W.NusaSusun = { kemas: kemas, menu: menu, buka: function (el) { var x = el; while (x && x.parentElement) { if (x.tagName === 'DETAILS') { x.open = true; } x = x.parentElement; } } };
})(window);
/* js/kemaskini-data.js */
;/* ==========================================================================
   Nusa Politik — js/kemaskini-data.js   (v16.22)
   Catatan kemas kini untuk PEMAIN (bahasa mudah, BM dan EN). Paparan: js/kemaskini-ui.js.
   SETIAP versi baharu WAJIB menambah satu catatan di atas senarai (diuji dalam tools/ujian.js).
     v: versi (sama dengan sw.js) · t: tarikh YYYY-MM-DD · r: [ringkasan BM, EN]
     b: perkara baharu  [{ i: ikon, t: [tajuk], d: [penerangan], ke: destinasi butang Lihat, p: 1 = permintaan pemain,
                           w: kepentingan 1-5 (tiga tertinggi dibuka dalam tetingkap), tel: 1 = telefon sahaja }]
     f: pembetulan      [[BM, EN]]
   Versi yang hanya mengandungi f tidak memunculkan tetingkap (label merah di menu sahaja).
   ke: 'tab:sub' (tindakan:utama, profil:kerjaya ...), 'dewan' atau 'reputasi'.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.NusaKemasKiniData = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function () {
  'use strict';
  return [
    { v:'v17.66', t:'2027-01-02', r:['Pembetulan pepijat daripada maklum balas pemain.','Bug fixes from player feedback.'], b:[], f:[
      ['Akaun media sosial kekal apabila anda menubuhkan atau bertukar parti.','Your social media account stays when you found or change party.'],
      ['Nama cucu dan anak waris ikut nama bapa sebenar.','Grandchildren and heirs\' children now carry their real father\'s name.'],
      ['Calon pilihan anda yang menang muncul dalam senarai Ahli Parlimen dan ADUN.','Your winning candidates now appear in the MP and assemblymember lists.'],
      ['MB dan EXCO tidak lagi hilang jawatan kerana usul di Parlimen.','MBs and EXCO members no longer lose office over a motion in Parliament.'],
      ['PRK tidak lagi diadakan di kerusi anda sendiri, dan PRK DUN menggunakan kerusi sebenar.','By-elections no longer happen in your own seat, and state ones use real seats.'],
      ['DUN Sarawak memaparkan GPS untuk parti luar Sarawak.','The Sarawak assembly shows GPS for parties from outside Sarawak.'],
      ['Pendapatan media sosial disenaraikan dalam penyata bulanan.','Social media income is listed in the monthly statement.'],
      ['DAP: dua cubaan pencalonan JTP sebulan; sokongan 70% ke atas pasti berjaya.','DAP: two CEC nomination attempts a month; 70% support or more always succeeds.'],
      ['Pencapaian Bajet Diluluskan, gelaran Gs. dan pekerjaan ibu bapa waris dibetulkan.','Budget Passed achievement, the Gs. title and heirs\' parents\' occupations are fixed.'],
      ['Peta: "Peluang" kini "Kesan lobi" supaya tidak disangka peluang menang.','Map: "Opportunity" is now "Lobbying effect", so it is not mistaken for your chance of winning.']] },
    { v:'v17.65', t:'2027-01-02', r:['Kad Bulan ini: tiga perkara paling penting','This month card: three things that matter most'], b:[ { i:'📌', w:1, ke:'tindakan:utama', t:['Apa patut saya buat bulan ini?','What should I do this month?'], d:['Kad baharu di tab Tindakan memberi tiga cadangan, setiap satu dengan sebab dan butang terus.','A new card in the Actions tab gives three suggestions, each with a reason and a direct button.'] } ], f:[['Nama bulan dalam Akan datang kini diterjemah ke Bahasa Inggeris.','Month names in Coming soon are now translated.']] },
    { v:'v17.64', t:'2027-01-02', r:['Profil lebih kemas','A tidier Profile'], b:[ { i:'👤', w:1, ke:'profil:peribadi', t:['Peribadi dan Keluarga lebih ringkas','Shorter Personal and Family'], d:['Kad panjang kini menjadi baris yang boleh dibuka. Semua fungsi lama masih ada.','Long cards are now rows you can open. Every old function is still there.'] }, { i:'⭐', w:2, ke:'profil:pencapaian', t:['Pencapaian paling hampir','Your closest achievement'], d:['Lihat terus pencapaian yang paling hampir anda capai.','See at once which achievement you are closest to.'] } ], f:[] },
    { v:'v17.63', t:'2027-01-02', r:['Permulaan lebih mudah untuk watak baharu','An easier start for new characters'], b:[ { i:'🌱', w:1, t:['Permulaan berperingkat','Step-by-step start'], d:['Watak baharu bermula dengan tiga tab. Bahagian lain dibuka sedikit demi sedikit.','New characters start with three tabs. Other parts open gradually.'] } ], f:[['Pemain baharu kini diberitahu tentang pemilihan parti sebelum undian bermula.','New players are now told about party elections before voting starts.'],['Simpanan sedia ada tidak berubah.','Existing saves are unchanged.']] },
    { v:'v17.62', t:'2027-01-02', r:['Tukar bulan lebih laju','Faster month change'], b:[], f:[['Tukar bulan kini kira-kira tiga kali lebih laju, terutama dalam kerjaya yang panjang.','Advancing a month is now about three times faster, especially in long careers.'],['Setiap bulan disimpan sekali gus, jadi storan telefon kurang dibebani.','Each month is saved in one go, which is lighter on phone storage.'],['Tulisan pada butang Media Sosial tidak lagi terlalu rapat.','Text on the Social Media buttons is no longer cramped.']] },
    { v:'v17.61', t:'2027-01-02', r:['Permainan dibuka lebih cepat','The game opens faster'], b:[], f:[['Skrip permainan digabungkan, jadi halaman memuat 68 fail dan bukan lebih 400.','Game scripts are bundled, so the page loads 68 files instead of over 400.']] },
    { v:'v17.60', t:'2027-01-02', r:['Tindakan lebih kemas: kad disatukan mengikut kerja','Tidier Actions tab: cards grouped by task'], b:[ { i:'🗂️', w:1, ke:'tindakan:parti', t:['Parti lebih ringkas','Shorter Party list'], d:['Gabungan, calon dan organisasi kini dalam tiga kumpulan. Semua fungsi lama masih ada.','Coalition, candidates and organisation now sit in three groups. Every old function is still there.'] }, { i:'🏛️', w:2, ke:'tindakan:kerajaan', t:['Kerajaan lebih ringkas','Shorter Government list'], d:['Kerja jawatan, negeri, pejabat anda dan keadaan kerajaan kini berasingan.','Office duties, states, your office and the state of the government are now separate.'] } ], f:[['Rakan gabungan kini bernama Jatuhkan rakan gabungan, mengikut fungsinya.','Coalition partners is now called Bring down a coalition partner, matching what it does.']] },
    { v:'v17.59', t:'2027-01-02', r:['Nama ketua sayap UMNO kini sama di semua tab','UMNO wing chief names now match in every tab'], b:[], f:[['Nama Ketua Wanita, Pemuda dan Puteri dalam Struktur Induk kini sama dengan tab sayap.','Wanita, Pemuda and Puteri chiefs in the main Structure tab now match the wing tabs.'],['Pertubuhan PBB tidak lagi bertukar menjadi nama parti bagi pemain PRS, SUPP, PDP dan PSB.','The United Nations is no longer shown as a party name for PRS, SUPP, PDP and PSB players.'],['Ikon kad Gabungan parti anda tidak lagi berganda.','The Your party coalition card no longer shows its icon twice.']] },
    { v:'v17.58', t:'2027-01-02', r:['Paparan Inggeris lebih laju dan kemas kini jimat data','Faster English view and smaller updates'], b:[], f:[['Paparan Bahasa Inggeris jauh lebih laju untuk parti selain UMNO.','The English view is much faster for parties other than UMNO.'],['Kemas kini versi kini memuat turun hanya fail yang berubah.','Version updates now download only the files that changed.'],['Peratus sokongan usul Presiden kini dipaparkan dengan betul.','The support percentage for President motions now shows correctly.'],['Borang pendaftaran tidak lagi gagal apabila data kawasan belum dimuat.','The registration form no longer fails when area data has not loaded.'],['PPP yang dibekukan tidak lagi memaparkan mesyuarat sebagai boleh dimulakan.','A suspended PPP no longer shows meetings as ready to start.'],['Lantikan AJK negeri tidak lagi tersekat apabila tiada calon yang tinggal.','State committee appointments no longer get stuck when no candidates remain.'],['Kad Gabungan parti anda tidak lagi melimpah pada skrin kecil.','The Your party\'s coalition card no longer overflows on small screens.']] },
    { v:'v17.57', t:'2027-01-02', r:['Saranan Presiden dan lantikan GLC.','President endorsements and GLC appointments.'], b:[
      { i:'👑', w:1, t:['Saranan Presiden','President endorsements'], d:['Presiden menyokong paling banyak tiga nama dalam pemilihan parti. Pemenang masuk Struktur.','A party president endorses up to three names in party elections. Winners appear in Structure.'] },
      { i:'🏢', w:1, ke:'tindakan:kerajaan', t:['Syarikat kementerian','Ministry companies'], d:['Menteri melantik ahli lembaga tiga syarikat rekaan. Prestasi syarikat mempengaruhi KPI.','Ministers appoint board members to three fictional companies. Company performance affects KPI.'] }
    ], f:[] },
    { v:'v17.56', t:'2027-01-02', r:['Penjelasan Ameerah dalam Dewan Muslimat.','Ameerah explained under Dewan Muslimat.'], b:[
      { i:'🌸', w:1, ke:'profil:parti', t:['Ameerah dalam PAS','Ameerah in PAS'], d:['Kad PAS dan Struktur menerangkan Ameerah sebagai ruang wanita muda dalam Dewan Muslimat.','The PAS card and Structure explain Ameerah as a space for young women in Dewan Muslimat.'] }
    ], f:[] },
    { v:'v17.55', t:'2027-01-02', r:['Nikah secara tertutup.','Private weddings.'], b:[
      { i:'🤫', w:1, ke:'profil:keluarga', t:['Nikah tertutup','Private wedding'], d:['Majlis kecil RM 5,000 tanpa hebahan. Umumkan sendiri, atau media mungkin bertanya dahulu.','A small RM 5,000 wedding with no announcement. Announce it yourself, or the media may ask first.'] }
    ], f:[] },
    { v:'v17.54', t:'2027-01-02', r:['Presiden boleh melihat kerusi DUN setiap negeri.','Presidents can see state seats in every state.'], b:[
      { i:'🗺️', w:1, ke:'tindakan:parti', t:['Kerusi DUN setiap negeri','State seats in every state'], d:['Lihat peta DUN negeri lain di Semenanjung, kemudian hantar bantuan sebelum pilihan raya.','See state seat maps across Peninsular Malaysia, then send help before an election.'] },
      { i:'⚖️', w:1, ke:'tindakan:parti', t:['Bahagi kerusi DUN ikut negeri','Share state seats by state'], d:['Presiden parti dalam BN, PH atau PN berunding kerusi dengan rakan, 12 bulan sebelum PRU.','Party presidents in BN, PH or PN negotiate seats with partners 12 months before a general election.'] }
    ], f:[] },
    { v:'v17.53', t:'2027-01-01', r:['Kenal penyokong sebelum melantik.','Know who supports you before appointing.'], b:[
      { i:'🟢', w:1, t:['Lencana penyokong','Supporter badges'], d:['Senarai lantikan menunjukkan siapa penyokong anda, atas pagar atau penyokong lawan.','Appointment lists show who supports you, who is undecided and who backs a rival.'] },
      { i:'⚠️', w:1, t:['Lantikan yang membuat hal','Appointees who cause trouble'], d:['Penyokong lawan mungkin membantah anda. Pujuk, beri amaran atau gugurkan.','A rival supporter may oppose you. Persuade, warn or remove them.'] }
    ], f:[] },
    { v:'v17.52', t:'2027-01-01', r:['Main semula dan kod simpanan baharu.','Replay and a new save code.'], b:[
      { i:'🔁', w:1, t:['Main semula selepas meninggal dunia','Replay after death'], d:['Kembali ke titik 5 tahun lalu dalam slot baharu, atau sambung sebagai waris seperti biasa.','Go back to a point from up to 5 years ago in a new slot, or continue as an heir as before.'] },
      { i:'💾', w:1, t:['Kod simpanan lebih pendek','Shorter save codes'], d:['Kod yang diubah akan membawa lencana Diubah suai. Kod dan fail lama masih boleh digunakan.','A changed code carries a Modified badge. Old codes and files still work.'] }
    ], f:[] },
    { v:'v17.51', t:'2027-01-01', r:['Siaran langsung dan animasi pilihan raya.','Live broadcast and election animations.'], b:[
      { i:'🔴', w:1, t:['Sidang media secara langsung','Live press conferences'], d:['Wartawan dan anda bergerak di skrin. Penonton memberi reaksi ikut jawapan anda.','The reporter and you move on screen. Viewers react to your answers.'] },
      { i:'🎉', w:1, t:['Penamaan calon dan keputusan','Nomination and results'], d:['Babak pendek pada Hari Penamaan Calon, serta ketika menang atau kalah. Boleh dilangkau.','Short scenes on Nomination Day and when you win or lose. You can skip them.'] },
      { i:'⚙️', w:1, t:['Tetapan Animasi','Animation setting'], d:['Dalam Menu: Penuh, Saat penting sahaja atau Tutup.','In the Menu: Full, Key moments only or Off.'] }
    ], f:[] },
    { v:'v17.50', t:'2027-01-01', r:['Pejabat pemimpin, tugas EXCO dan lantikan baharu.','Leader office, EXCO tasks and new appointments.'], b:[
      { i:'🏛️', w:1, ke:'tindakan:kerajaan', t:['Nasihat projek dan ADC','Project advice and your ADC'], d:['PM, TPM dan ketua negeri mendapat nasihat projek serta jadual acara yang disemak ADC.','PM, DPM and state leaders get project advice and an event schedule checked by an ADC.'] },
      { i:'📋', w:1, ke:'tindakan:kerajaan', t:['Tugas EXCO dan menteri','EXCO and minister tasks'], d:['Dua tugas setiap bulan ikut portfolio. Menteri juga boleh berucap di luar negara setahun sekali.','Two tasks a month by portfolio. Ministers can also speak abroad once a year.'] },
      { i:'🏙️', w:1, ke:'tindakan:kerajaan', t:['Datuk Bandar dan anak syarikat GLC','Mayor and GLC subsidiary'], d:['Dua lantikan baharu untuk pemimpin Bahagian yang belum menjadi wakil rakyat.','Two new appointments for Division leaders who are not yet elected.'] }
    ], f:[] },
    { v:'v17.49', t:'2027-01-01', r:['Mesyuarat sebelum pemilihan parti.','A meeting before the party election.'], b:[
      { i:'🪑', w:1, t:['Jawatan dipertandingkan atau tidak','Contested or uncontested posts'], d:['Tiga bulan sebelum pemilihan Pusat, parti mengundi sama ada jawatan tertinggi dipertandingkan.','Three months before the national party vote, members decide if top posts are contested.'] },
      { i:'👑', w:1, t:['Jika anda Presiden','If you are President'], d:['Minta jawatan anda tidak dipertandingkan, atau buka pertandingan untuk ganjaran.','Ask for your post to go uncontested, or open the contest for a reward.'] }
    ], f:[] },
    { v:'v17.48', t:'2027-01-01', r:['Kerusi parti dibetulkan, dan peta pilihan raya negeri.','Party seats corrected, plus a state election map.'], b:[
      { i:'⚖️', w:1, t:['Kerusi parti lebih munasabah','More realistic party seats'], d:['Parti tidak lagi menang lebih daripada kerusi yang ditandinginya. Berkuat kuasa PRU akan datang.','A party no longer wins more seats than it contests. Applies from your next election.'] },
      { i:'🗺️', w:1, ke:'tindakan:kawasan', t:['Peta PRN','State election map'], d:['Bina undi DUN demi DUN sebelum pilihan raya negeri. Kini untuk Semenanjung sahaja.','Build votes seat by seat before a state election. Peninsular states only for now.'] },
      { i:'✊', w:1, t:['Pembangkang di DUN','Opposition in the State Assembly'], d:['ADUN pembangkang mendapat empat tindakan baharu setiap sidang.','Opposition assembly members get four new actions every sitting.'] }
    ], f:[['UMNO dan parti Semenanjung lain tidak lagi memenangi kerusi di Sarawak pada peta.','UMNO and other Peninsular parties no longer win Sarawak seats on the map.']] },
    { v:'v17.47', t:'2027-01-01', r:['Kerjaya polis dan tentera sebelum politik.','Police and military careers before politics.'], b:[
      { i:'🎽', w:1, t:['Sertai polis atau tentera','Join the police or military'], d:['Mula sebagai Pelajar, kemudian mohon pada umur 18 hingga 28. Latihan enam bulan.','Start as a Student, then apply between ages 18 and 28. Six months of training.'] },
      { i:'🎖️', w:1, t:['Pangkat kekal pada nama','Your rank stays on your name'], d:['Contoh: DSP (B) Ahmad. Boleh disembunyikan. Khidmat 10 tahun memberi pencen.','Example: DSP (B) Ahmad. You can hide it. Ten years of service earns a pension.'] }
    ], f:[] },
    { v:'v17.46', t:'2027-01-01', r:['Peruntukan kawasan lebih besar dan perlu dilaporkan.','Bigger constituency allocations that must be reported.'], b:[
      { i:'🏛️', w:1, ke:'tindakan:kawasan', t:['Peruntukan dinaikkan','Allocations increased'], d:['ADUN RM 8,000, Ahli Parlimen RM 20,000 sebulan. Kos projek besar turut naik.','ADUN RM 8,000, MP RM 20,000 a month. Large project costs rise too.'] },
      { i:'🧮', w:1, ke:'tindakan:kawasan', t:['Keutamaan dan projek bulanan','Priorities and monthly projects'], d:['Bahagikan kepada empat kumpulan dan bina satu projek setiap bulan.','Split it among four groups and build one project every month.'] },
      { i:'📑', w:1, ke:'tindakan:kawasan', t:['Laporan tahunan','Annual report'], d:['Belanja 80% ke atas: Integriti +2. Bawah 50%: penduduk merungut.','Spend 80% or more: Integrity +2. Below 50%: residents complain.'] }
    ], f:[] },
    { v:'v17.45', t:'2027-01-01', r:['Kerja sampingan, perniagaan kecil dan kursus baharu.','Side jobs, small businesses and new courses.'], b:[
      { i:'💼', w:1, ke:'profil:peribadi', t:['Kerja sampingan dan niaga','Side jobs and small businesses'], d:['Empat kerja dan tiga perniagaan kecil. Lihat Profil › Harta › Pendapatan.','Four jobs and three small businesses. See Profile › Assets › Income.'] },
      { i:'🎓', w:1, t:['Empat kursus baharu','Four new courses'], d:['Keselamatan, Kejururawatan, Pelancongan dan Hubungan Antarabangsa, dengan kerja masing-masing.','Security, Nursing, Tourism and International Relations, each with its own job.'] },
      { i:'📜', w:1, ke:'profil:peribadi', t:['Sijil pendek','Short certificates'], d:['Tiga sijil 3 bulan dengan kesan kekal. Lihat Profil › Pendidikan.','Three 3-month certificates with permanent effects. See Profile › Education.'] }
    ], f:[['Honorarium parti kini muncul dalam penyata pendapatan.','The party honorarium now appears in the income statement.']] },
    { v:'v17.44', t:'2027-01-01', r:['Rundingan kerajaan lebih mendalam.','Deeper government negotiations.'], b:[
      { i:'🏛️', w:1, t:['Kerusi setiap parti','Seats by party'], d:['Keputusan pilihan raya kini menunjukkan kerusi setiap parti, bukan gabungan sahaja.','Election results now show the seats of every party, not only coalitions.'] },
      { i:'🚪', w:1, t:['Pujuk satu parti komponen','Win over one component party'], d:['Parlimen tergantung: runding terus dengan satu parti. Gabungan asalnya akan kecewa.','Hung Parliament: negotiate with a single party. Its coalition will be upset.'] },
      { i:'⚖️', w:1, t:['Speaker, GLC dan CSA','Speaker, GLC and CSA'], d:['Tiga tawaran baharu di meja rundingan. Sokongan bersyarat boleh ditarik semula.','Three new offers at the table. Conditional support can be withdrawn.'] },
      { i:'👑', w:1, t:['Anda pilih Perdana Menteri','You choose the Prime Minister'], d:['Presiden parti terbesar boleh menamakan diri, Timbalan Presiden atau calon rakan.','The largest party\'s President can nominate self, the Deputy or a partner.'] }
    ], f:[['Parti tunggal dengan 15 kerusi ke atas kini boleh berunding membentuk kerajaan.','Parties outside coalitions with 15 or more seats can now negotiate to form a government.']] },
    { v:'v17.43', t:'2027-01-01', r:['Empat parti Sarawak baharu.','Four new Sarawak parties.'], b:[
      { i:'🏴', w:1, t:['PBK, Aspirasi, PBDS dan PWR','PBK, Aspirasi, PBDS and PWR'], d:['Mulakan watak baharu sebagai ahli parti pembangkang Sarawak. Pilih di menu utama › Lain-lain.','Start a new character in a Sarawak opposition party. Choose them in the main menu › Others.'] }
    ], f:[] },
    { v:'v17.42', t:'2027-01-01', r:['Kerajaan negeri lain boleh bertukar.','Other state governments can change.'], b:[
      { i:'🗺️', w:1, ke:'tindakan:kerajaan', t:['Kerajaan negeri lain','Other state governments'], d:['Semua negeri Semenanjung kini boleh bertukar kerajaan selepas PRU, atau jatuh jika majoriti tipis.','Every Peninsular state can now change hands after a general election, or fall on a thin majority.'] },
      { i:'⚠️', w:2, t:['Negeri goyah','Shaky states'], d:['Presiden ada sebulan untuk menyelamatkan kerajaan negeri kawan, atau mengambil alih negeri lawan.','The President has a month to save a friendly state government, or take over a rival one.'] }
    ], f:[] },
    { v:'v17.41', t:'2027-01-01', r:['Honorarium parti.','Party honoraria.'], b:[
      { i:'💵', w:1, ke:'tindakan:parti', t:['Honorarium parti','Party honoraria'], d:['Pemegang jawatan Pusat kini dibayar. Presiden memilih kadar dalam Kewangan Parti.','National office holders are now paid. The President sets the rate in Party Finances.'] },
      { i:'🗳️', w:2, ke:'tindakan:parti', t:['Usul bajet parti','Party budget motion'], d:['Presiden boleh mengusulkan kenaikan bajet tahunan parti.','The President can move to raise the yearly party budget.'] }
    ], f:[] },
    { v:'v17.40', t:'2027-01-01', r:['Lebih AP untuk jawatan tinggi.','More AP for top posts.'], b:[
      { i:'⚡', w:1, t:['AP jawatan tinggi','AP for top posts'], d:['Ketua negeri dan TPM kini +4 AP sebulan, had 30. Guna lebih 15 AP sebulan: Stres bertambah.','State leaders and the DPM now get +4 AP a month, up to 30. Using over 15 AP a month adds stress.'] }
    ], f:[] },
    { v:'v17.39', t:'2027-01-01', r:['Simpanan Google lebih cepat segerak.','Google saves sync faster.'], b:[], f:[['Simpanan Google dihantar apabila anda menutup permainan, dan diambil apabila anda membukanya pada peranti lain','Google saves are sent when you leave the game and fetched when you open it on another device'],['Nama ketua parti rakan kini sepadan dengan partinya','Partner party leaders now have names that fit their party']] },
    { v:'v17.38', t:'2027-01-01', r:['Kuasa baharu Presiden parti.','New powers for the party President.'], b:[
      { i:'🪪', w:1, ke:'tindakan:parti', t:['Calon pilihan anda','Your chosen candidates'], d:['Presiden boleh meletakkan anak atau orang kepercayaan sebagai calon DUN atau Parlimen.','The President can field a child or trusted person for a state or Parliament seat.'] },
      { i:'👑', w:2, ke:'tindakan:kerajaan', t:['Ketua negeri daripada ADUN','State leader from your assemblymen'], d:['Pilih Menteri Besar daripada senarai ADUN parti anda. Menteri persekutuan perlu melepaskan jawatan dahulu.','Pick the Menteri Besar from your party assemblymen. Federal ministers must resign first.'] },
      { i:'🚐', w:3, t:['Jentera pusat','National machinery'], d:['Semasa kempen, Presiden menghantar tiga pasukan ke kerusi sukar.','During the campaign, the President sends three teams to difficult seats.'] }
    ], f:[['Ketua parti NPC kini bersara dan berganti','NPC party leaders now retire and are replaced'],['DAP, PKR, AMANAH dan BERSATU boleh mengusulkan had 3 penggal dibuang','DAP, PKR, AMANAH and BERSATU can move to scrap the 3-term limit'],['Presiden dan Timbalan Presiden tidak lagi menerima arahan pelantikan','Presidents and Deputy Presidents no longer receive appointment orders']] },
    { v:'v17.37', t:'2027-01-01', r:['Babak 3D dibetulkan','3D scenes fixed'], b:[], f:[['Babak 3D baharu tidak lagi kosong','New 3D scenes are no longer blank'],['Nama kerabat bergelar Tunku tidak lagi berulang','Relatives titled Tunku no longer have a repeating name'],['Gelaran Haji, Hajah, Ustaz dan Ustazah kini ikut jantina','Haji, Hajah, Ustaz and Ustazah titles now match gender']] },
    { v:'v17.36', t:'2027-01-01', r:['Sebelas babak 3D baharu, dari Bajet hingga istana.','Eleven new 3D scenes, from the Budget to the palace.'], b:[
      { i:'🎬', w:1, t:['Babak 3D baharu','New 3D scenes'], d:['Bentang Bajet, sidang OIC, lawatan rasmi, berita krisis, ucapan PM dan banyak lagi.','Table the Budget, the OIC summit, official visits, crisis news, PM speeches and more.'] }
    ], f:[['Semua babak boleh dilangkau, atau dimatikan bersama animasi istiadat.','Every scene can be skipped, or turned off together with the ceremony animations.']] },
    { v:'v17.35', t:'2027-01-01', r:['Belanja besar, bangunan parti, Pejabat KBS dan sasaran menteri.','Big spending, party buildings, the Youth and Sports Office and ministers\' targets.'], b:[
      { i:'💚', w:1, ke:'profil:peribadi', t:['Belanja besar dan keselamatan','Big spending and safety'], d:['Bantu orang ramai atau hidup mewah. Tahap ancaman tinggi? Mohon pengawal KDN.','Help the public or live in luxury. High threat level? Request a Home Ministry guard.'] },
      { i:'🏢', w:1, ke:'tindakan:parti', t:['Bangunan parti','Party buildings'], d:['Presiden membina pejabat, akademi atau kilang cetak dengan Dana parti.','The President builds an office, academy or printing plant with party funds.'] },
      { i:'⚽', w:1, ke:'tindakan:kerajaan', t:['Pejabat Belia dan Sukan','Youth and Sports Office'], d:['Latih atlet, urus krisis, bida temasya dan kejar sasaran emas.','Train athletes, handle crises, bid for games and chase a gold medal target.'] },
      { i:'🎯', w:1, ke:'tindakan:kerajaan', t:['Sasaran tahunan menteri','Ministers\' yearly targets'], d:['PM memberi sasaran pada Januari dan menerima laporan pada Disember.','The PM sets targets in January and gets a report in December.'] },
      { i:'🤝', w:1, ke:'tindakan:parti', t:['Ajak parti kecil','Invite small parties'], d:['MUDA, PSM dan BERSAMA boleh diajak ke dalam gabungan anda.','MUDA, PSM and BERSAMA can be invited into your coalition.'] }
    ], f:[['Senarai watak kini memaparkan gelaran keturunan seperti Raja.','The character list now shows inherited titles such as Raja.']] },
    { v:'v17.34', t:'2027-01-01', r:['Speaker, pindaan Perlembagaan, pemandu dan pengawal.','Speaker, constitutional amendments, driver and bodyguard.'], b:[
      { i:'⚖️', w:1, ke:'tindakan:kerajaan', t:['Pemilihan Speaker','Choosing the Speaker'], d:['PM mengusulkan Speaker Dewan Rakyat. MB, KM atau Premier mengusulkan Speaker DUN.','The PM proposes the Dewan Rakyat Speaker. An MB, KM or Premier proposes the State Assembly Speaker.'] },
      { i:'📜', w:1, ke:'tindakan:kerajaan', t:['Pinda Perlembagaan','Amend the Constitution'], d:['Empat usul untuk PM. Perlu dua pertiga undi di Dewan Rakyat dan Dewan Negara.','Four motions for the PM. Needs two thirds of the votes in the Dewan Rakyat and the Dewan Negara.'] },
      { i:'🚘', w:1, ke:'tindakan:kerajaan', t:['Pemandu dan pengawal','Driver and bodyguard'], d:['Guna lantikan kerajaan secara percuma, atau lantik orang sendiri dengan gaji.','Use the government appointees for free, or hire your own people.'] }
    ], f:[['Nama yang sudah dipilih dalam kabinet kini ditanda ✓ dan dikunci.','Names already chosen for the cabinet are now marked ✓ and locked.'],['"K80 · S55" kini ditulis penuh: Cekap 80 · Setia 55.','"K80 · S55" is now written in full.'],['Kad Dana Rizab Kerajaan kini menerangkan apa itu dana rizab.','The Government Reserve Fund card now explains what the fund is.']] },
    { v:'v17.33', t:'2027-01-01', r:['Gelaran doktor','Doctor title'], b:[
      { i:'🩺', w:1, ke:'profil:peribadi', t:['Ijazah Perubatan memberi Dr.','A Medicine degree gives Dr.'], d:['Gelaran Dr. muncul sebaik tamat Ijazah Sarjana Muda Perubatan. Watak yang sudah ada ijazah itu turut mendapatnya.','The Dr. title appears once you finish a Bachelor of Medicine. Characters who already have one get it too.'] }
    ], f:[['Butang Teruskan jauh lebih pantas, terutamanya di telefon.','The Continue button is much faster, especially on phones.'],['Teks kuota tidak lagi muncul selepas parti keluar daripada gabungan.','Quota text no longer shows after a party leaves its coalition.']] },
    { v:'v17.32', t:'2027-01-01', r:['Orang anda, pilihan anda','Your people, your choice'], b:[
      { i:'👑', w:1, ke:'tindakan:kerajaan', t:['Pilih Menteri Besar anda','Choose your Menteri Besar'], d:['Presiden parti memilih satu daripada tiga calon. Calon cekap menaikkan undi, tetapi mungkin mencabar anda.','A party President picks one of three candidates. A capable one wins votes but may challenge you.'] },
      { i:'🤝', w:2, ke:'tindakan:parti', t:['Persefahaman dua parti besar','Pacts between big parties'], d:['UMNO, PAS, PKR atau DAP boleh bekerjasama tanpa meninggalkan gabungan.','UMNO, PAS, PKR or DAP can work together without leaving their coalitions.'] },
      { i:'🩺', w:3, t:['Doktor memberi pilihan','The doctor gives you a choice'], d:['Ikut nasihat, kurangkan kerja atau abaikan. Anda hanya dipaksa bersara pada kali ketiga.','Follow the advice, cut your workload or ignore it. You are only forced to retire the third time.'] },
      { i:'🏘️', w:4, ke:'profil:peribadi', t:['Sepuluh aset baharu','Ten new assets'], d:['Inap desa, restoran, ladang solar, kereta klasik dan lain-lain.','A homestay, a restaurant, a solar farm, a classic car and more.'] }
    ], f:[['Presiden boleh memilih Bendahari parti.','The President can choose the party Treasurer.'],['TPM boleh memegang Kementerian Kewangan jika Kepercayaan PM 65.','The DPM can hold Finance with PM Trust 65.'],['Amaran sebelum melepaskan kerusi Parlimen.','A warning before you give up a Parliament seat.'],['Gelaran keturunan bapa dipaparkan.','A father\'s hereditary title is now shown.']] },
    { v:'v17.31', t:'2027-01-01', r:['Pepijat PM dan Sarawak','PM and Sarawak fixes'], b:[
      { i:'🏛️', w:1, ke:'dewan', t:['Majoriti PM kekal selepas PRN','PM majority survives state polls'], d:['Kerusi Parlimen tidak lagi berubah selepas PRN Sabah atau Sarawak. Simpanan lama dibetulkan sendiri.','Parliament seats no longer change after a Sabah or Sarawak state election. Old saves are fixed automatically.'] },
      { i:'👑', w:2, ke:'tindakan:parti', t:['PM boleh membentuk kerajaan Sarawak','PM can form the Sarawak government'], d:['Kekal dalam Kabinet. Timbalan Presiden parti anda menjadi Premier.','Stay in the Cabinet. Your Deputy President becomes Premier.'] }
    ], f:[['Butang tindakan yang ditutup kini kelabu dan bergaris putus.','Closed action buttons are now grey with a dashed border.']] },
    { v:'v17.30', t:'2027-01-01', r:['Panduan baharu, PBB dan parti','New guide, UN and party'], b:[
      { i:'🧭', w:1, ke:'tindakan:utama', t:['Panduan 12 bulan pertama','First 12 months guide'], d:['Watak baharu mendapat satu tugasan mudah setiap bulan. Pemain lama boleh membukanya di Bantuan.','New characters get one easy task a month. Existing players can open it in Help.'] },
      { i:'🌐', w:2, ke:'tindakan:kerajaan', t:['Malaysia di PBB','Malaysia at the UN'], d:['PM dan Menteri Luar boleh mengemukakan resolusi dan bertanding kerusi Majlis Keselamatan.','The PM and Foreign Minister can table resolutions and run for a Security Council seat.'] },
      { i:'📜', w:3, ke:'tindakan:parti', t:['Pinda perlembagaan parti sendiri','Amend your own party constitution'], d:['Buang atau tetapkan had 3 penggal Presiden. Perlu undi 67% perwakilan dan pengesahan ROS.','Remove or set the 3-term limit for President. Needs 67% of delegates and ROS approval.'] },
      { i:'🚪', w:5, ke:'tindakan:utama', t:['Jumpa Presiden semasa digantung','Meet the President while suspended'], d:['Minta maaf, bela diri atau guna orang tengah untuk memendekkan tempoh gantung.','Apologise, defend yourself or use a go-between to shorten the suspension.'] }
    ], f:[['Krisis dengan negara rekaan: nota bantahan, sekatan dagangan, putus hubungan atau pasukan pengaman.','Crises with fictional countries: protest note, trade limits, cutting ties or peacekeepers.'],['Pinda tempoh jawatan Presiden parti sendiri kini juga melalui undian perwakilan.','Changing the term length of your own party President now also needs a delegate vote.']] },
    { v:'v17.29', t:'2027-01-01', r:['Pepijat pemain, haji dan umrah','Player bugs, Haj and umrah'], b:[
      { i:'✍️', w:1, ke:'tindakan:parti', t:['Presiden pilih kerusi sendiri','President picks the seat'], d:['Presiden parti menandatangani watikah sendiri untuk PRU dan PRK. Tiada lobi.','Party Presidents sign their own nomination for general and by-elections. No lobbying.'] },
      { i:'🌱', w:1, ke:'tindakan:parti', t:['Asas parti kini boleh naik','Party Base can now grow'], d:['Kekalkan Gerakan +10 ke atas. Asas naik +1 setiap 3 bulan dan tidak susut, maksimum +20.','Keep the Movement at +10 or above. Base rises +1 every 3 months and never drops, up to +20.'] },
      { i:'🕋', w:2, ke:'profil:keluarga', t:['Umrah dan Haji','Umrah and Haj'], d:['Turunkan Stres. Selepas haji, gelaran Haji atau Hajah muncul pada nama anda.','Lower your Stress. After the Haj, the title Haji or Hajah appears on your name.'] },
      { i:'🏛️', w:3, ke:'tindakan:kerajaan', t:['Kestabilan kerajaan negeri','State government stability'], d:['Setiap lantikan baharu bermula segar. Cara menaikkannya kini dipaparkan.','Each new appointment starts fresh. How to raise it is now shown.'] }
    ], f:[
      ['Parti yang bergerak solo tidak lagi disekat kuota kerusi gabungan.','Parties going solo are no longer blocked by coalition seat quotas.'],
      ['Yang di-Pertua Negeri dan Duta tiada lagi aktiviti, pemilihan atau mesyuarat parti.','Governors and ambassadors no longer have party activities, elections or meetings.'],
      ['Jawatan parti digantung dan jawatan kerajaan dilepaskan semasa di penjara.','Party posts are suspended and government posts given up while in prison.'],
      ['ADUN dan calon menteri MCA kini bernama Cina, MIC bernama India.','MCA assembly members and minister candidates now have Chinese names, MIC Indian names.'],
      ['Marudi (N76) dibuka untuk PDP.','Marudi (N76) is open to PDP.'],
      ['Watak baharu dengan nama yang sama tidak lagi mendapat keluarga yang sama.','A new character with the same name no longer gets the same family.'],
      ['Waris yang sudah berkahwin membawa pasangan dan anaknya.','An heir who is already married brings along their spouse and children.'],
      ['Menteri Besar bukan Melayu di negeri beraja: peluang amat rendah.','Non-Malay Menteri Besar in states with a Ruler: a very low chance.'],
      ['Parti sendiri: buka hingga 5 Bahagian sebulan. Projek mega negeri: 12 kelulusan setahun.','Own party: open up to 5 Divisions a month. State mega projects: 12 approvals a year.'],
      ['Bajet tahunan parti mengikut dana parti. STPM dan Matrikulasi ditambah.','The yearly party budget follows party funds. STPM and Matriculation added.'],
      ['Tukar nama isteri kedua hingga keempat, dan pilih calon pasangan dari Barat.','Rename your second to fourth wife, and choose Western partner candidates.'],
      ['Pendapatan media sosial ikut pengikut. Gelaran negeri lain tidak lagi terhad kepada 3.','Social media income by followers. Titles from other states are no longer capped at 3.'],
      ['Rawatan di luar negara, dengan pemangku jika cuti sakit melebihi 6 bulan.','Treatment overseas, with an acting replacement if sick leave exceeds 6 months.']] },
    { v:'v17.28', t:'2026-12-31', r:['Pembetulan pepijat pemain','Player bug fixes'], b:[
      {i:'🗳️',w:1,t:['Pemilihan Presiden MUDA','MUDA presidential election'],d:['Undian Presiden, Timbalan dan Naib Presiden MUDA kini juga ada di tab Pemilihan.','The vote for MUDA President, Deputy and Vice Presidents is now also in the Elections tab.']}
    ], f:[['Nama Parlimen sama dengan DUN bagi parti sendiri di Sarawak.','Parliament seat had the same name as the state seat for own parties in Sarawak.'],['Parti rakan seperti Amanah tiada calon dalam senarai menteri.','Partner parties such as Amanah had no candidates in the minister list.'],['Lag semasa memilih AJK pada kertas undi.','Lag when choosing committee members on the ballot.']] },
    { v:'v17.27', t:'2026-12-31', r:['Lagu parti anda','Your party song'], b:[
      {i:'🎶',w:5,t:['Lagu rasmi enam parti','Six official party songs'],d:['PAS, PKR, DAP, Bersatu, BERSAMA dan UMNO kini mendengar lagu parti sendiri, bergilir dengan lagu lain.','PAS, PKR, DAP, Bersatu, BERSAMA and UMNO now hear their own songs, rotating with others.']},
      {i:'🗳️',w:2,t:['Jom Mengundi untuk semua','Jom Mengundi for everyone'],d:['Lagu ini masuk giliran untuk semua parti.','This song joins the rotation for every party.']}
    ], f:[] },
    { v:'v17.26', t:'2026-12-31', r:['Muzik latar baharu','New background music'], b:[
      {i:'🎵',w:3,t:['Tiga lagu latar bergilir','Three rotating tracks'],d:['Mars lama dibuang. Lagu bertukar sendiri apabila tamat, dan UMNO bergilir dengan lagu partinya.','The old march is gone. Tracks change when they end, and UMNO rotates with its party song.']}
    ], f:[] },
    { v:'v17.25', t:'2026-12-31', r:['Simpanan Google lebih jimat','Lighter Google saves'], b:[
      {i:'☁️',w:1,ke:'profil:peribadi',t:['Awan disimpan setiap 45 minit','Cloud saves every 45 minutes'],d:['Simpanan pada peranti tetap serta-merta. Tekan Segerak sekarang sebelum bertukar peranti.','Saves on this device stay instant. Press Sync now before switching devices.']}
    ], f:[['Pelayan simpanan Google penuh setiap hari kerana terlalu banyak muat turun. Kini jauh lebih jimat.','Google save server filled up daily from too many downloads. It now uses far less.']] },
    { v:'v17.24', t:'2026-12-31', r:['Tabung kutipan, saham ikut lot, jual bisnes','Collection fund, sell shares by lot, sell businesses'], b:[
      {i:'🤲',w:5,t:['Tabung kutipan','Collection fund'],d:['Guna kutipan untuk program, kempen atau parti. Masuk poket sendiri boleh, tetapi hukuman AMLA berat.','Use collections for programmes, campaigns or the party. Pocketing it is possible, but AMLA is harsh.']},
      {i:'📈',w:3,t:['Jual saham ikut lot','Sell shares by lot'],d:['Pilih bilangan lot untuk dijual, atau jual semua.','Choose how many lots to sell, or sell all.']},
      {i:'🏪',w:3,t:['Jual aktiviti sampingan','Sell side businesses'],d:['Jual syarikat atau NGO anda untuk menamatkan konflik kepentingan.','Sell your company or NGO to end the conflict of interest.']},
      {i:'🎖️',w:2,t:['Sebab setiap calon darjah','Why each honours candidate'],d:['Tuan Yang Terutama melihat umur, jasa dan rekod setiap calon sebelum memilih.','Governors see each candidate age, service and record before choosing.']},
      {i:'🌙',w:2,t:['Kerja lebih masa 5 kali','Overtime up to 5 times'],d:['Had sebulan naik daripada 3 kepada 5 kali, dengan Stress yang makin tinggi.','The monthly limit rises from 3 to 5, with rising Stress.']}
    ], f:[] },
    { v:'v17.23', t:'2026-12-31', r:['Tahap bukti skandal','Scandal evidence stages'], b:[
      {i:'🗞️',w:5,t:['Skandal politik','Political scandals'],d:['Khabar angin boleh menjadi bukti penuh. Nafi, dedah, alih perhatian atau minta maaf.','A rumour can become full evidence. Deny, reveal, distract or apologise.']},
      {i:'📬',w:3,t:['Dokumen tentang lawan','Documents about rivals'],d:['Sahkan dahulu, atau dedahkan terus dan mengambil risiko disaman.','Verify first, or reveal at once and risk being sued.']}
    ], f:[] },
    { v:'v17.22', t:'2026-12-31', r:['Turunkan Risiko SPRM dengan cara sah','Lower MACC Risk legally'], b:[
      {i:'🧹',w:5,t:['Cara sah menurunkan risiko','Legal ways to lower risk'],d:['Isytihar harta, pulangkan wang, lantik peguam atau hadir ke SPRM secara sukarela.','Declare assets, return money, hire a lawyer or go to MACC voluntarily.']},
      {i:'🏅',w:3,t:['Rekod bersih 12 bulan','12-month clean record'],d:['Sijil integriti: Reputasi +4 dan risiko turun lebih cepat.','Integrity certificate: Reputation +4 and risk falls faster.']}
    ], f:[['Risiko rendah tidak lagi disiasat seperti risiko tinggi. Tiada siasatan jika risiko bawah 20.','Low risk is no longer investigated like high risk. No investigation if risk is below 20.']] },
    { v:'v17.21', t:'2026-12-31', r:['Sarawak dibuka, parti negeri dikemaskan','Sarawak opened, state parties tidied'], b:[
      {i:'🗺️',w:5,t:['Bertanding di Sarawak','Contest in Sarawak'],d:['PAS, PKR, DAP, Amanah dan parti lain boleh memilih kerusi di Sarawak. Lawan di sana ialah GPS.','PAS, PKR, DAP, Amanah and others can choose seats in Sarawak. Rivals there are GPS.']},
      {i:'🌏',w:3,t:['Parti kecil di mana-mana','Small parties anywhere'],d:['MUDA, PSM, Berjasa, Bersama, Pejuang dan parti sendiri kini boleh bertanding di 222 kerusi.','MUDA, PSM, Berjasa, Bersama, Pejuang and your own party can now contest all 222 seats.']}
    ], f:[['Senarai negeri lama kekal selepas lompat parti: kini dimuat semula.','The old state list stayed after switching parties: it now reloads.'],['Gagasan tidak lagi mempunyai Badan Perhubungan Negeri.','Gagasan no longer has a State Liaison Body.']] },
    { v:'v17.20', t:'2026-12-31', r:['Bersara, kemudian hidup terus','Retire, then live on'], b:[
      {i:'🏡',w:5,t:['Kehidupan bersara','Retired life'],d:['Dari umur 55, bersara dan terus bermain sebagai negarawan. Satu giliran ialah tiga bulan.','From age 55, retire and keep playing as a statesman. One turn is three months.']},
      {i:'🌱',w:3,t:['Bimbing pewaris','Mentor your heir'],d:['Kenalkan anak kepada akar umbi dan sediakan dana kempennya.','Introduce your child to the grassroots and set aside campaign funds.']},
      {i:'🕊️',w:3,t:['Serah legasi bila-bila masa','Hand over at any time'],d:['Main sebagai anak anda. Anda masih hidup dan boleh dilawati.','Play as your child. You are still alive and can be visited.']}
    ], f:[] },
    { v:'v17.19', t:'2026-12-31', r:['Umur lebih panjang dan rizab kerajaan','Longer lives and government reserves'], b:[
      {i:'⏳',w:3,t:['Hidup lebih lama','Live longer'],d:['Risiko kesihatan setiap umur kini separuh, dan selepas 75 tahun anda mendapat satu amaran.','Health risk at every age is halved, and after 75 you get one warning.']},
      {i:'🏦',w:1,ke:'tindakan:kerajaan',t:['Baki rizab untuk Perdana Menteri','Reserves shown to the Prime Minister'],d:['Lihat baki rizab dan baki selepas setiap keputusan di Pejabat PM.','See the reserves, and what is left after each decision, in the PM Office.']},
      {i:'💳',w:3,ke:'tindakan:parti',t:['Caruman semua wakil rakyat parti','Contributions from all party lawmakers'],d:['Lebih banyak kerusi, lebih banyak dana. Sumbang kepada semua cawangan tiga kali setahun.','More seats, more funds. Donate to every branch three times a year.']}
    ], f:[] },
    { v:'v17.18', t:'2026-12-31', r:['Parti solo tiada rakan untuk berunding','Solo parties have no partners to bargain with'], b:[
      {i:'🚶',w:1,ke:'tindakan:parti',t:['Bergerak solo sepenuhnya','Truly going solo'],d:['Rundingan kerusi dengan bekas gabungan tidak lagi muncul.','Seat talks with your former coalition no longer appear.']}
    ], f:[] },
    { v:'v17.17', t:'2026-12-31', r:['Pujuk ADUN mengosongkan kerusi','Persuade assemblymen to vacate seats'], b:[
      {i:'🏢',w:5,ke:'tindakan:parti',t:['ADUN negeri anda','State assemblymen'],d:['Pujuk seorang ADUN lawan melepaskan kerusi, kemudian menang PRK DUN.','Persuade a rival assemblyman to give up a seat, then win the by-election.']},
      {i:'⚠️',w:2,ke:'tindakan:parti',t:['Kerajaan negeri boleh jatuh','State governments can fall'],d:['Jika lawan hilang majoriti, kumpul akuan sumpah, tuntut PRN atau tunggu.','If rivals lose their majority, gather declarations, demand an election or wait.']},
      {i:'🛡️',w:1,ke:'tindakan:parti',t:['Lawan memujuk ADUN anda','Rivals court your assemblymen'],d:['Pertahankan dia, atau hadapi PRK.','Keep them, or face a by-election.']}
    ], f:[] },
    { v:'v17.16', t:'2026-12-31', r:['Peluang kedua pencalonan','A second chance at nomination'], b:[
      {i:'📍',w:3,t:['Tidak dipilih? Cuba kerusi lain','Not selected? Try another seat'],d:['Mohon satu kerusi lain, atau serah kepada parti untuk menempatkan anda.','Apply for one more seat, or let the party place you.']},
      {i:'🎤',w:2,t:['Malam pengumuman calon','Candidate announcement night'],d:['Senarai calon dibacakan sebelum kempen. Presiden menyusun calonnya sendiri.','The candidate list is read out before the campaign. A President arranges their own.']},
      {i:'📌',w:1,ke:'tindakan:kerajaan',t:['Senarai janji belum ditunaikan','List of promises not yet kept'],d:['Semua janji anda dalam satu kad, dengan baki masa dan butang ke tempatnya.','All your promises in one card, with time left and a button to each place.']}
    ], f:[['Calon pengganti menteri dan EXCO kini menunjukkan partinya.','Replacement ministers and EXCO members now show their party.']] },
    { v:'v17.15', t:'2026-12-31', r:['Simpanan Google lebih jimat','Leaner Google saves'], b:[
      {i:'☁️',w:1,ke:'profil:peribadi',t:['Awan disimpan setiap 15 minit','Cloud saves every 15 minutes'],d:['Simpanan pada peranti tetap serta-merta. Tekan Segerak sekarang sebelum bertukar peranti.','Saves on this device are still instant. Press Sync now before switching devices.']}
    ], f:[['Mesej kuota awan penuh kini menunjukkan jam ia dibuka semula.','The cloud limit message now shows the time it reopens.']] },
    { v:'v17.14', t:'2026-12-31', r:['Keluarkan wang bank dengan mudah','Easier bank withdrawals'], b:[
      {i:'🏦',w:1,ke:'profil:peribadi',t:['Keluarkan semua','Withdraw all'],d:['Satu butang memindahkan semua simpanan Bank Nusa ke tunai anda.','One button moves all your Bank Nusa savings into cash.']}
    ], f:[['Jumlah bertanda koma seperti 100,000 kini diterima di Bank Nusa.','Bank Nusa now accepts amounts typed with commas, like 100,000.']] },
    { v:'v17.13', t:'2026-12-31', r:['Caruman gaji masuk dana parti','Salary contributions reach the party fund'], b:[
      {i:'🏦',w:3,ke:'tindakan:parti',t:['Caruman gaji anda','Your salary contribution'],d:['15% gaji wakil rakyat anda kini masuk ke dana parti dan dipaparkan dalam penyata.','15% of your lawmaker salary now goes into the party fund and shows in the statement.']},
      {i:'🧑‍💼',w:1,ke:'tindakan:kerajaan',t:['Pegawai untuk Perdana Menteri','Officers for the Prime Minister'],d:['Perdana Menteri kini boleh melantik tiga pegawai, sama seperti Menteri.','The Prime Minister can now appoint three officers, just like a Minister.']}
    ], f:[['Nama adik-beradik kini mengikut nama bapa yang anda tetapkan, termasuk dalam simpanan lama.','Sibling names now follow the father name you set, including in old saves.']] },
    { v:'v17.12', t:'2026-12-31', r:['Gerak solo untuk parti GPS dan GRS','Going solo for GPS and GRS parties'], b:[
      {i:'🚶',w:3,ke:'tindakan:parti',t:['Keluar daripada GPS atau GRS','Leave GPS or GRS'],d:['Presiden parti boleh membawa partinya keluar melalui undian. PBB dan Gagasan perlu dua undian.','A party President can take the party out by a vote. PBB and Gagasan need two votes.']},
      {i:'🎯',w:2,ke:'tindakan:parti',t:['Strategi PRN sendiri','Your own state election strategy'],d:['Pertahankan kubu, tambah pedalaman atau bertanding di seluruh negeri.','Defend strongholds, add rural seats or contest statewide.']},
      {i:'👑',w:5,ke:'tindakan:parti',t:['Jadi penentu kerajaan negeri','Become the state kingmaker'],d:['Selepas PRN, sertai semula gabungan, sokong dari luar atau jadi pembangkang.','After the election, rejoin the coalition, support from outside or join the opposition.']}
    ], f:[] },
    { v:'v17.11', t:'2026-12-31', r:['Satu Dana Negeri','One State Fund'], b:[
      {i:'💰',w:1,ke:'tindakan:kerajaan',t:['Dana pejabat dan dana projek digabung','Office and project funds merged'],d:['MB, Ketua Menteri dan Premier kini ada satu baki sahaja. Baki simpanan lama dicampur.','MBs, Chief Ministers and the Premier now have one balance. Old balances were added up.']},
      {i:'🛟',w:2,ke:'tindakan:kerajaan',t:['Simpanan kecemasan','Emergency reserve'],d:['Asingkan RM 30 atau 60 juta untuk krisis. Jika dana hampir habis, pilih cara menambahnya.','Set aside RM 30 or 60 million for crises. If funds run low, choose how to top up.']}
    ], f:[] },
    { v:'v17.10', t:'2026-12-31', r:['Watak awan pada peranti penuh, ansuran pinjaman dan panduan gelaran','Cloud characters on a full device, loan instalments and title guide'], b:[
      {i:'☁️',w:1,t:['Buka watak dari peranti lain','Open a character from another device'],d:['Telefon sudah ada lima watak? Simpanan Google kini membenarkan anda menukar satu slot.','Phone already has five characters? Google saves now lets you swap a slot.']},
      {i:'🏦',w:2,ke:'profil:peribadi',t:['Ansuran sebelum meminjam','Instalments before you borrow'],d:['Isi jumlah pinjaman untuk melihat ansuran sebulan, faedah dan jumlah bayaran.','Enter a loan amount to see the monthly instalment, interest and total.']},
      {i:'📐',w:3,ke:'profil:peribadi',t:['Panduan Ir., Ts. dan Gs.','Guide to Ir., Ts. and Gs.'],d:['Kad Pendidikan menunjukkan ijazah yang diperlukan untuk setiap gelaran.','The Education card shows which degree each title needs.']}
    ], f:[['Kerusi DUN kini ikut negeri baharu selepas anda berpindah.','State seats now follow your new state after you move.'],['Menteri dan TPM tidak lagi melihat kad Ketua Pembangkang.','Ministers and DPMs no longer see the Opposition Leader card.']] },
    { v:'v17.09', t:'2026-12-31', r:['Slip gaji, jawatan pengerusi dan pegawai menteri','Payslip, chair posts and ministers\' officers'], b:[
      {i:'🏢',w:3,ke:'tindakan:kerajaan',t:['Jadi pengerusi badan kerajaan','Chair a government body'],d:['Menteri, EXCO dan MB boleh memegang dua jawatan. Setiap 3 bulan, pilih politik atau kepentingan awam.','Ministers, EXCO and MBs can hold two posts. Every 3 months, choose politics or public interest.']},
      {i:'💼',w:1,ke:'tindakan:kerajaan',t:['Slip gaji dan pusat khidmat','Payslip and constituency office'],d:['Lihat semua potongan gaji. Pilih belanja pusat khidmat: Jimat, Biasa atau Aktif.','See every salary deduction. Set your office spending: Frugal, Regular or Active.']},
      {i:'🧑‍💼',w:2,ke:'tindakan:kerajaan',t:['Tiga pegawai menteri','Three ministerial officers'],d:['Lantik Setiausaha Politik, Setiausaha Akhbar dan Pegawai Khas. Gaji mereka dibayar kerajaan.','Appoint a Political Secretary, Press Secretary and Special Officer, paid by the government.']}
    ], f:[] },
    { v:'v17.08', t:'2026-12-31', r:['Jumlah amanah bebas, jawatan parti PM dan kerusi keluarga','Any trust amount, the PM\'s party post and family seats'], b:[
      {i:'🔐',w:1,ke:'profil:keluarga',t:['Isi sendiri jumlah amanah keluarga','Type your own family trust amount'],d:['Simpan atau keluarkan apa-apa jumlah, RM 100 ke atas. Pengeluaran masih sekali setahun.','Deposit or withdraw any amount from RM 100. Withdrawals are still once a year.']}
    ], f:[['Perdana Menteri lain kini menunjukkan jawatan partinya.','Other Prime Ministers now show their party post.'],['Ahli keluarga yang menjadi MP atau ADUN kini ada dalam senarai kerusi.','Relatives who are MPs or ADUNs now appear in the seat lists.']] },
    { v:'v17.07', t:'2026-12-31', r:['Kereta rasmi, calon kerusi sukar dan U-turn dasar','Official car, hard-seat candidates and policy U-turns'], b:[
      {i:'🚗',w:1,ke:'tindakan:kerajaan',t:['Kereta rasmi','Official car'],d:['PM, Menteri Besar, Ketua Menteri dan Premier memilih kereta setiap penggal. Kereta boleh rosak.','PM, Menteri Besar, Chief Minister and Premier pick a car each term. It can break down.']},
      {i:'🔄',w:5,ke:'tindakan:kerajaan',t:['U-turn dasar','Policy U-turns'],d:['Dasar mega PM boleh ditentang. Teruskan, pinda atau tarik balik. Terlalu kerap melemahkan dasar baharu.','A PM\'s mega policy can be opposed. Continue, amend or withdraw. Doing it often weakens new policies.']},
      {i:'🪂',w:2,ke:'tindakan:parti',t:['Calon kerusi sukar','Hard-seat candidate'],d:['Presiden parti menghantar calon luar sebelum PRU. Cawangan tempatan mungkin protes.','Party presidents send an outside candidate before an election. Local branches may protest.']}
    ], f:[] },
    { v:'v17.06', t:'2026-12-31', r:['Kosongkan kerusi lawan','Vacate a rival\'s seat'], b:[
      {i:'🪑',w:3,ke:'tindakan:parti',t:['Kosongkan kerusi lawan','Vacate a rival\'s seat'],d:['Pujuk wakil lawan melepaskan kerusi Parlimen, kemudian menang dalam PRK. Sekali setahun.','Persuade a rival MP to give up the seat, then win the by-election. Once a year.']},
      {i:'🗳️',w:2,ke:'tindakan:parti',t:['Pilih calon dan penjelasan','Pick a candidate and a message'],d:['Calonkan bekas wakil itu atau orang anda. Tunaikan janji dalam 6 bulan.','Field the former MP or your own person. Keep your promises within 6 months.']}
    ], f:[] },
    { v:'v17.05', t:'2026-12-31', r:['15 aset baharu: perniagaan, koleksi dan banyak lagi','15 new assets: businesses, collectibles and more'], b:[
      {i:'🏪',w:1,ke:'profil:peribadi',t:['23 aset dalam 5 kategori','23 assets in 5 categories'],d:['Beli kedai kopi, stesen minyak, emas, bot dan lain-lain. Nilai aset kini naik dan turun.','Buy a coffee shop, petrol station, gold, a boat and more. Asset values now rise and fall.']},
      {i:'📈',w:2,ke:'profil:peribadi',t:['Peristiwa aset','Asset events'],d:['Kedai boleh sesak, rumah boleh dinaiki air. Buka cawangan kedua untuk menggandakan pendapatan.','Shops get busy, houses get flooded. Open a second branch to double the income.']},
      {i:'📰',w:3,ke:'profil:peribadi',t:['Gaya hidup pemimpin','A leader\'s lifestyle'],d:['Empat aset mewah atau lebih menjejaskan sokongan. Menteri boleh menyerah perniagaan kepada pemegang amanah.','Four or more luxury assets hurt support. Ministers can hand businesses to a trustee.']}
    ], f:[] },
    { v:'v17.04', t:'2026-12-31', r:['Bentuk kabinet sambil memenuhi permintaan rakan','Form a Cabinet that satisfies your partners'], b:[
      {i:'🤝',w:1,ke:'tindakan:kerajaan',t:['Permintaan rakan','What partners want'],d:['Setiap parti rakan menyatakan jawatan yang mereka mahu. Kepuasan berubah semasa anda memilih.','Each partner says which posts it wants. Satisfaction changes as you choose.']},
      {i:'👑',w:2,ke:'tindakan:kerajaan',t:['Anda sebagai Menteri Kewangan','You as Finance Minister'],d:['PM boleh terus memilih diri sendiri sebagai Menteri Kewangan semasa membentuk kabinet.','A PM can now pick themselves as Finance Minister while forming the Cabinet.']},
      {i:'⭐',w:3,ke:'tindakan:kerajaan',t:['Dua TPM dan Menteri Kanan','Two Deputies and Senior Ministers'],d:['Lantik sehingga dua TPM dengan portfolio, dan sehingga empat Menteri Kanan.','Appoint up to two Deputy PMs with portfolios, and up to four Senior Ministers.']}
    ], f:[] },
    { v:'v17.03', t:'2026-12-31', r:['Dewan negeri menunjukkan parti yang betul','State assembly view shows the right parties'], b:[], f:[
      ['Dewan negeri Sarawak dan Sabah: GPS, GRS dan Warisan tidak lagi dilabel PH atau PN.','Sarawak and Sabah assemblies: GPS, GRS and Warisan are no longer labelled PH or PN.'],
      ['Jumlah kerusi kerajaan negeri kini sama dengan kad Kerusi DUN.','State government seat totals now match the state seats card.'],
      ['Parti sendiri menggunakan warnanya sendiri dalam carta Dewan.','Your own party uses its own colour in the assembly chart.']
    ] },
    { v:'v17.02', t:'2026-12-31', r:['Pikat parti daripada gabungan lain','Win over parties from other coalitions'], b:[
      {i:'🧲',w:1,ke:'tindakan:parti',t:['Pikat parti lain','Win over another party'],d:['Presiden UMNO, PAS atau PKR boleh membawa satu parti masuk. Tunaikan janji, atau mereka keluar semula.','The UMNO, PAS or PKR President can bring in a party. Keep your promises, or they leave again.']}
    ], f:[] },
    { v:'v17.01', t:'2026-12-31', r:['Rusuhan, darurat dan gelombang kedua wabak','Riots, emergencies and a second outbreak wave'], b:[
      {i:'📢',w:1,ke:'tindakan:kerajaan',t:['Kemarahan rakyat','Public anger'],d:['Harga naik, janji dimungkiri dan menteri lemah boleh membawa kepada rusuhan. Bertindak awal sebagai PM.','Rising prices, broken promises and weak ministers can lead to riots. Act early as PM.']},
      {i:'🛑',w:2,ke:'tindakan:kerajaan',t:['Permohonan darurat','Emergency request'],d:['Untuk krisis tahap 80 ke atas. Tiga langkah setiap mesyuarat, tetapi Populariti turun setiap bulan.','For crises at level 80 or above. Three measures per meeting, but Popularity falls monthly.']},
      {i:'🦠',w:3,t:['Gelombang kedua wabak','Second outbreak wave'],d:['Wabak boleh merebak semula. Pilih sekatan penuh, sekatan separa atau percepat vaksin.','An outbreak can return. Choose a full lockdown, a partial lockdown or faster vaccines.']}
    ], f:[] },
    { v:'v17.00', t:'2026-12-31', r:['PRU tidak lagi berulang beberapa kali setahun','Elections no longer repeat several times a year'], b:[], f:[
      ['PRU berulang: tarikan sokongan lama tidak lagi dibawa ke kerajaan baharu.','Repeat elections: old withdrawn support no longer carries into a new government.'],
      ['Tiada usul tidak percaya dalam 12 bulan pertama selepas pilihan raya.','No confidence motions in the first 12 months after an election.'],
      ['BN sentiasa ada dalam rundingan membentuk kerajaan.','BN is always present in coalition talks.'],
      ['Ketua parti rakan yang tidak menjadi TPM boleh dilantik sebagai menteri.','An ally party leader who is not Deputy PM can be made a minister.'],
      ['Agama yang dipilih semasa mendaftar kini kekal dalam profil.','The religion chosen at registration now stays in your profile.'],
      ['Nama Dayak: "anak" tidak lagi berulang, dan anak menggunakan nama bapa sebenar.','Dayak names: "anak" no longer repeats, and children carry their real father\'s name.'],
      ['Avatar wanita tanpa tudung tidak lagi bertukar sendiri.','The avatar without a headscarf no longer changes by itself.'],
      ['Akhbar menulis gelaran keturunan seperti Tengku.','Newspapers print hereditary titles such as Tengku.'],
      ['Syarat 3 gelaran Datuk mengira setiap gelaran, termasuk dua dari negeri yang sama.','The 3 Datuk-title rule counts every title, including two from the same state.']
    ] },
    { v:'v16.99', t:'2026-12-31', r:['Simpan watak dalam akaun Google','Save characters to Google'], b:[{i:'☁️',w:5,p:'cadangan',t:['Simpanan Google','Google saves'],d:['Log masuk di Menu. Watak disimpan sendiri dan ada pada semua peranti anda. Pilihan sahaja.','Sign in from the Menu. Characters save themselves and appear on all your devices. Optional.']}], f:[['Menu simpanan lebih kemas. Kod dan fail kini di bawah "Cara lain".','A tidier save menu. Codes and files are now under "Other ways".']] },
    { v:'v16.98', t:'2026-12-31', r:['Persediaan simpanan Google','Preparing Google saves'], b:[], f:[['Persediaan untuk menyimpan watak dalam akaun Google.','Preparation for saving characters to a Google account.']] },
    { v:'v16.97', t:'2026-12-31', r:['Agama dan perceraian','Religion and divorce'], b:[{i:'🕊️',w:2,ke:'profil:keluarga',t:['Pilihan agama','Choose a religion'],d:['Pilih semasa mendaftar atau di Profil › Keluarga. Hanya menentukan undang-undang keluarga.','Choose at registration or in Profile › Family. It only decides family law.']},{i:'💔',w:3,ke:'profil:keluarga',t:['Bercerai, berdamai dan rujuk','Divorce, reconcile and rujuk'],d:['Prosesnya mengikut agama watak. Anda boleh berdamai sebelum kes selesai.','The process follows the character\'s religion. You can reconcile before it ends.']},{i:'🏠',w:1,ke:'profil:keluarga',t:['Sehingga empat isteri','Up to four wives'],d:['Lelaki Islam sahaja. Setiap isteri ada Keharmonian sendiri.','Muslim men only. Each wife has her own Harmony.']}], f:[] },
    { v:'v16.96', t:'2026-12-31', r:['Pembaikan penjara, stres dan umur','Prison, stress and age fixes'], b:[{i:'🌿',w:1,ke:'profil:peribadi',t:['Stres pulih lebih cepat','Stress recovers faster'],d:['Setiap bulan, stres turun tambahan 5% daripada paras semasa. Percuma.','Each month, stress drops by an extra 5% of its current level. Free.']}], f:[['Pemain tidak lagi mati kerana stres di penjara.','Players no longer die from stress in prison.'],['Tiada bayi lahir selepas 9 bulan anda dipenjara.','No babies are born once you have been in prison for 9 months.'],['Umur kini kelihatan pada iPad dan komputer.','Age now shows on iPad and computer.']] },
    { v:'v16.95', t:'2026-12-30', r:['Tindakan disiplin parti','Party disciplinary action'], b:[{i:'🚪',w:3,ke:'tindakan:parti',t:['Presiden boleh menggantung atau memecat ahli','The President can suspend or expel members'],d:['Buka tab Pemilihan. Badan disiplin parti anda yang memutuskan kes itu.','Open the Elections tab. Your party\'s disciplinary body decides the case.']},{i:'⚖️',w:1,ke:'tindakan:parti',t:['Nama badan ikut parti','Body named after each party'],d:['PAS dan DAP: Jawatankuasa Tatatertib. AMANAH: Lembaga Tatatertib.','PAS and DAP: Disciplinary Committee. AMANAH: Disciplinary Board.']}], f:[['Pertukaran bulan jauh lebih pantas. Kelambatan ini bermula pada v16.86.','Moving to the next month is much faster. The slowdown began in v16.86.']] },
    { v:'v16.94', t:'2026-12-30', r:['Mahkamah Rayuan','Court of Appeal'], b:[{i:'⚖️',w:3,ke:'profil:peribadi',t:['Rayuan dua peringkat','Two levels of appeal'],d:['Rayu sabitan ke Mahkamah Rayuan dan Mahkamah Persekutuan. Pilih alasan dan peguam.','Appeal a conviction to the Court of Appeal and Federal Court. Choose your ground and lawyer.']},{i:'💼',w:1,ke:'profil:peribadi',t:['Jawatan kekal semasa merayu','Posts stay during the appeal'],d:['Kerusi dan jawatan hanya hilang selepas rayuan terakhir ditolak.','You lose your seat and posts only after the final appeal fails.']}], f:[] },
    { v:'v16.93', t:'2026-12-30', r:['MP goyah dan akuan setia','Wavering MPs and loyalty pledges'], b:[{i:'⚠️',w:3,ke:'tindakan:kerajaan',t:['MP goyah kini bernama','Wavering MPs now have names'],d:['Setiap seorang ada sebab dan risiko lompat. Berbincang dengannya di Pejabat PM.','Each has a reason and a defection risk. Talk to them in the PM\'s Office.']},{i:'✍️',w:1,ke:'tindakan:kerajaan',t:['Akuan setia','Pledge of loyalty'],d:['Minta MP menandatangani akuan dalam enam bulan pertama penggal.','Ask MPs to sign a pledge in the first six months of the term.']}], f:[] },
    { v:'v16.92', t:'2026-12-30', r:['Mod gelap baharu yang lebih lembut', 'A softer new dark mode'], b:[
      { i:'🌙', w:1, t:['Mod gelap diwarnakan semula', 'Dark mode recoloured'], d:['Garis kuning terang diganti kelabu lembut. Kuning kekal untuk butang utama dan tab aktif.', 'Bright yellow lines are now soft grey. Yellow stays for main buttons and active tabs.'] },
      { i:'🔴', w:2, t:['Peringatan mesyuarat bulanan', 'Monthly meeting reminder'], d:['Angka merah muncul pada tab Mesyuarat jika anda belum hadir mesyuarat bulan ini.', 'A red number appears on the Meetings tab if you have not attended this month.'] }
    ], f:[] },
    { v:'v16.91', t:'2026-12-30', r:['Sebab hilang jawatan, lawatan tapak projek, dan mod gelap dibaiki', 'Why you lost a post, project site visits, and dark mode fixes'], b:[
      { i:'❓', w:1, ke:'tindakan:utama', t:['Kenapa anda hilang jawatan', 'Why you lost your post'], d:['Sebab dan petua dipaparkan apabila jawatan kerajaan anda hilang, sehingga anda menutupnya.', 'The reason and a tip appear when you lose a government post, until you close them.'] },
      { i:'👷', w:2, ke:'tindakan:kerajaan', t:['Lawat tapak projek negara', 'Visit national project sites'], d:['Perdana Menteri boleh melawat tapak sekali sebulan (2 AP) supaya projek siap lebih awal.', 'The Prime Minister can visit a site once a month (2 AP) to finish a project sooner.'] }
    ], f:[['Tulisan butang dalam mesyuarat, pidato dan debat 3D kini jelas dalam mod gelap.', 'Button text in 3D meetings, speeches and debates is now readable in dark mode.']] },
    { v:'v16.90', t:'2026-12-30', r:['Simpanan tidak lagi "hilang" apabila storan pelayar penuh', 'Saves no longer "disappear" when browser storage is full'], b:[], f:[['Storan pelayar penuh tidak lagi membuat permainan meminta anda mendaftar semula.', 'Full browser storage no longer makes the game ask you to register again.'], ['Ruang dilapangkan sendiri supaya kemajuan terus disimpan.', 'Space is freed automatically so your progress keeps saving.']] },
    { v:'v16.89', t:'2026-12-30', r:['Lagi simbol rosak dalam simpanan dipulihkan', 'More broken symbols in saves are repaired'], b:[], f:[['Ikon yang bertukar menjadi "ğ" kini pulih sendiri. Fail simpanan baharu tidak rosak apabila dipindahkan.', 'Icons that turned into "ğ" now repair themselves. New save files no longer break when moved.']] },
    { v:'v16.88', t:'2026-12-30', r:['Kedudukan diplomatik negara', 'The country\'s diplomatic standing'], b:[
      { i:'🌐', w:1, t:['Malaysia di mata dunia', 'Malaysia in the eyes of the world'], d:['Kad baharu di bawah peta: kedudukan diplomatik, hubungan empat blok dan perubahan terkini.', 'New card below the map: diplomatic standing, four blocs and recent changes.'] },
      { i:'📊', w:2, ke:'tindakan:kerajaan', t:['Ukuran kelima dalam rapor', 'Fifth measure in the report card'], d:['Kedudukan diplomatik kini dikira dalam gred rapor kerajaan.', 'Diplomatic standing now counts in the government\'s grade.'] },
      { i:'🎤', w:3, t:['Soal di Dewan', 'Question in Parliament'], d:['Ahli Parlimen pembangkang boleh menyoal kerajaan jika kedudukan bawah 40.', 'Opposition MPs can question the government when the standing is below 40.'] }
    ], f:[] },
    { v:'v16.87', t:'2026-12-30', r:['Tiada lagi kematian mengejut akibat penyakit', 'No more sudden deaths from illness'], b:[
      { i:'🏥', w:1, ke:'profil:peribadi', t:['Sambung watak yang mati mengejut', 'Continue a character who died suddenly'], d:['Watak yang meninggal akibat penyakit dalam v16.85 atau v16.86 boleh disambung dari rumusan kerjaya.', 'Characters who died of illness in v16.85 or v16.86 can be continued from the career summary.'] },
      { i:'⚠️', w:2, t:['Amaran dahulu', 'Warning first'], d:['Penyakit hanya merebak selepas anda dimaklumkan. Kali pertama kritikal ialah amaran, bukan kematian.', 'Illness only spreads after you are told. The first critical event is a warning, not death.'] }
    ], f:[['Laluan Profesional kini memaparkan notis penyakit apabila beberapa bulan berlalu.', 'The Professional path now shows illness notices when several months pass.']] },
    { v:'v16.86', t:'2026-12-30', r:['Simbol rosak dalam simpanan dipulihkan', 'Broken symbols in saves are repaired'], b:[], f:[['Simpanan yang memaparkan "â" menggantikan ✓ atau anak panah kini pulih sendiri apabila dibuka.', 'Saves that show "â" instead of ✓ or arrows now repair themselves when opened.']] },
    { v:'v16.85', t:'2026-12-30', r:['Klinik, penyakit dan rawatan; waris bertanding dalam PRK', 'Clinic, illness and treatment; heirs contest a by-election'], b:[
      { i:'🏥', w:1, ke:'profil:peribadi', t:['Klinik dan penyakit', 'Clinic and illness'], d:['Mulai umur 40, watak boleh jatuh sakit. Pilih rawatan sebelum penyakit merebak. Boleh dimatikan.', 'From age 40 your character can fall ill. Treat it before it spreads. You can turn this off.'] },
      { i:'🛡️', w:2, ke:'profil:peribadi', t:['Kos rawatan dan insurans', 'Treatment costs and insurance'], d:['Kos naik mengikut umur dan tahap. Insurans menanggung 60% jika dibeli sebelum sakit.', 'Costs rise with age and stage. Insurance covers 60% if bought before you fall ill.'] },
      { i:'🕊️', w:3, t:['Kerusi keluarga melalui PRK', 'Family seat by by-election'], d:['Apabila kerjaya tamat, kerusi dikosongkan. Waris perlu memenangi PRK dua bulan kemudian.', 'When a career ends, the seat falls vacant. The heir must win a by-election two months later.'] }
    ], f:[['Sebab kerjaya tamat kini dipaparkan dalam rumusan kerjaya penuh.', 'The reason a career ended now appears in the full career summary.']] },
    { v:'v16.84', t:'2026-12-30', r:['Gelaran Ts., Gs., Sr. dan TPr., tukar nama, kutipan dana bersih dan notis pencen', 'Ts., Gs., Sr. and TPr. titles, name change, clean fundraising and pension notice'], b:[
      { i:'🎓', w:1, ke:'profil:peribadi', t:['Gelaran profesional baharu', 'New professional titles'], d:['Ts., Gs., Sr., TPr. dan Ar. selepas lulus ujian. Peluang lobi GLC naik hingga 10%.', 'Ts., Gs., Sr., TPr. and Ar. after an exam. GLC lobbying chances rise by up to 10%.'] },
      { i:'✏️', w:2, ke:'profil:peribadi', t:['Tukar nama anda', 'Change your name'], d:['Percuma, sekali setiap 12 bulan. Nama dalam parti dan keluarga turut bertukar.', 'Free, once every 12 months. Party and family records change too.'] },
      { i:'🤲', w:3, ke:'tindakan:media', t:['Kutipan dana bersih', 'Clean fundraising'], d:['Tabung dalam talian, barangan, jamuan dan sumbangan peniaga. Tiada Risiko SPRM.', 'Online fund, merchandise, dinners and business donations. No MACC risk.'] }
    ], f:[['Notis dipaparkan apabila pencen anda mula dibayar atau terhenti.', 'A notice appears when your pension starts or stops.']] },
    { v:'v16.83', t:'2026-12-30', r:['Parti besar boleh keluar gabungan.','Major parties can leave their coalition.'], b:[
      { i:'🚶', w:1, ke:'tindakan:parti', t:['Keluar gabungan','Leave the coalition'], d:['Presiden UMNO, PAS, PKR dan DAP boleh bersendirian atau bertukar gabungan. Perlu dua undian.','UMNO, PAS, PKR and DAP presidents can go alone or switch coalition. Two votes are needed.'] },
      { i:'🏗️', w:2, ke:'tindakan:parti', t:['Tubuh gabungan baharu','Form a new coalition'], d:['Pilih nama dan dua atau tiga parti rakan.','Choose a name and two or three partner parties.'] },
      { i:'🗺️', w:3, ke:'tindakan:parti', t:['Rakan di DUN','State assembly partners'], d:['Runding atau tamatkan kerjasama di DUN, berasingan daripada Parlimen.','Negotiate or end a state partnership, separately from Parliament.'] },
      { i:'⏩', w:5, ke:'tindakan:kerajaan', t:['Projek negara lebih cepat','Faster national projects'], d:['Tender terbuka boleh dipercepat 25% dengan kos 25% lebih tinggi.','Open tenders can be sped up by 25% for 25% more cost.'] }
    ], f:[['WARISAN kini boleh menyertai BN, PH atau PN.','WARISAN can now join BN, PH or PN.'],['Ahli Politik Bebas tidak lagi disebut sebagai ahli UMNO dalam akhbar.','Independents are no longer called UMNO members in the newspaper.'],['Calon Pengerusi Perhubungan kini datang dari negeri yang betul.','State liaison chairman candidates now come from the right state.'],['PRN Sarawak tidak lagi dipaparkan sebagai PRN Sabah.','The Sarawak state election is no longer shown as Sabah.']] },
    { v:'v16.82', t:'2026-12-30', r:['Parti kecil boleh menjadi besar.','Small parties can grow big.'], b:[
      { i:'📈', w:1, ke:'tindakan:parti', t:['Had Gerakan sehingga +30','Movement limit up to +30'], d:['Had naik apabila parti kecil menang kerusi atau memerintah negeri itu.','The limit rises when a small party wins seats in or governs a state.'] },
      { i:'🏰', w:2, ke:'tindakan:parti', t:['Kubu baharu','New strongholds'], d:['Menang di negeri yang sama dalam dua PRU berturut-turut menaikkan asas negeri itu.','Winning in the same state in two elections in a row raises its base.'] },
      { i:'🎯', w:3, ke:'tindakan:parti', t:['Pelan bertanding','Contest plan'], d:['Presiden memilih 30, 80 atau 165 kerusi, dan lima kerusi sasaran.','The President chooses 30, 80 or 165 seats, plus five target seats.'] },
      { i:'🔭', w:5, ke:'tindakan:parti', t:['Unjuran kerusi','Seat projection'], d:['Lihat julat kerusi parti anda sebelum PRU dan puncanya.','See your party\'s seat range before the election and what drives it.'] }
    ], f:[['Parti kecil yang mendapat majoriti sendiri kini membentuk kerajaan negeri.','A small party that wins its own majority now forms the state government.']] },
    { v:'v16.81', t:'2026-12-30', r:['Tukar logo dan bubarkan parti sendiri.','Change the logo of your own party, or dissolve it.'], b:[
      { i:'🎨', w:1, ke:'tindakan:parti', t:['Tukar logo parti','Change party logo'], d:['Reka semula atau muat naik gambar sendiri, sekali setiap dua tahun.','Redesign it or upload your own image, once every two years.'] },
      { i:'🗑️', w:2, ke:'tindakan:parti', t:['Bubarkan atau serah parti','Dissolve or hand over'], d:['Bubar melalui undian dan kekalkan kerusi, atau serah kepada Timbalan.','Dissolve by vote and keep your seat, or hand over to the Deputy.'] },
      { i:'📐', w:3, ke:'profil:peribadi', t:['Gelaran Ir.','The Ir. title'], d:['Lulusan Kejuruteraan boleh mengambil ujian jurutera profesional.','Engineering graduates can sit the professional engineer exam.'] }
    ], f:[['Umur anda kini dipaparkan di bahagian atas skrin telefon.','Your age now shows at the top of the phone screen.']] },
    { v:'v16.80', t:'2026-12-30', r:['Enam aduan kecil dibaiki dan 12 projek mega baharu.','Six small complaints fixed and 12 new mega projects.'], b:[
      {i:'👨‍👩‍👧',w:2,ke:'profil:keluarga',t:['Adik-beradik sebapa','Siblings share a father'],d:['Pilih Abang, Kakak atau Adik. Bin atau Binti dan nama bapa dibetulkan sendiri.','Choose elder or younger brother or sister. Bin or Binti and the father\'s name follow.']},
      {i:'🏗️',w:3,ke:'tindakan:kerajaan',t:['12 projek mega baharu','12 new mega projects'],d:['Enam projek negara untuk Perdana Menteri dan enam projek negeri untuk kerajaan negeri.','Six national projects for the Prime Minister and six state projects for state governments.']},
      {i:'🧼',w:1,ke:'profil:parti',t:['Rekod disiplin boleh bersih','Disciplinary record can clear'],d:['Satu hukuman dipadam selepas 24 bulan tanpa kesalahan baharu.','One penalty is removed after 24 months without a new offence.']}],
      f:[['Rehat & Masa Keluarga kini menaikkan Keharmonian +4.','Rest & Family Time now raises Harmony by 4.'],['Butang Mula Kempen menyatakan apa yang belum dipilih.','The Start Campaign button now says what is still missing.'],['Presiden parti teras diberitahu sebab tiada pilihan keluar gabungan.','Presidents of pillar parties are told why leaving the coalition is unavailable.']] },
    { v:'v16.79', t:'2026-12-30', r:['Kenal calon sebelum memilih','Know the candidates before you choose'], b:[
      { i:'🗳️', w:2, ke:'profil:parti', t:['Kecekapan dan Kesetiaan calon','Candidate competence and loyalty'], d:['Setiap calon dalam kertas undi parti ada dua angka. Tekan ℹ️ untuk kad penuh.','Each candidate on the party ballot has two figures. Tap ℹ️ for the full card.'] },
      { i:'🏁', w:1, t:['Pasukan pilihan anda','Your chosen team'], d:['Calon yang anda undi dan menang memberi kesan setiap bulan.','Candidates you voted for who win have an effect every month.'] },
      { i:'📊', w:3, ke:'tindakan:kerajaan', t:['Prestasi EXCO','EXCO performance'], d:['Menteri Besar boleh memberi sasaran, menegur atau menggantikan seorang EXCO.','The Menteri Besar can set targets, reprimand or replace one EXCO member.'] },
      { i:'🏞️', w:5, ke:'tindakan:kerajaan', t:['Rapor tahunan EXCO','Annual EXCO report'], d:['Setiap Disember, purata prestasi menjejaskan Populariti atau Tekanan Politik.','Each December, average performance affects Popularity or Political Pressure.'] }
    ], f:[['EXCO Agama tidak lagi dipegang oleh MCA, MIC atau DAP.','The Religious Affairs EXCO is no longer held by MCA, MIC or DAP.']] },
    { v:'v16.78', t:'2026-12-30', r:['20 usul baharu dan amaran kesihatan','20 new motions and a health warning'], b:[
      { i:'📢', w:1, ke:'dewan', t:['Usul rakyat','People\'s motions'], d:['Semua Ahli Parlimen dan ADUN boleh mengemukakan satu usul setiap sidang.','Every MP and state representative can table one motion each sitting.'] },
      { i:'📜', w:3, ke:'dewan', t:['Sepuluh RUU baharu','Ten new bills'], d:['Gaji minimum, makanan sekolah, air bersih, tender terbuka dan banyak lagi. DUN juga boleh guna.','Minimum wage, school meals, clean water, open tenders and more. State assemblies can use them too.'] },
      { i:'🏥', w:5, t:['Amaran kesihatan','Health warning'], d:['Pemain sihat bawah 60 tahun menerima amaran dahulu sebelum kerjaya boleh tamat.','Healthy players under 60 get a warning before their career can end.'] },
      { i:'🔙', w:2, ke:'tindakan:kerajaan', t:['Pulangkan dana rizab secara ansuran','Return reserve funds in instalments'], d:['Bayar 25%, 50% atau penuh.','Pay 25%, 50% or in full.'] },
      { i:'👤', w:1, t:['Pilih kaum','Choose ethnicity'], d:['Untuk pemain yang bermula sebagai Pelajar atau Profesional.','For players who start as a Student or Professional.'] }
    ], f:[['Bursa Nusa: taip sendiri bilangan lot.','Bursa Nusa: type the number of lots yourself.']] },
    { v:'v16.77', t:'2026-12-30', r:['Beli saham lebih cepat dan penjelasan baharu','Faster share buying and clearer answers'], b:[
      { i:'📈', w:2, ke:'profil:peribadi', t:['Beli 10 atau 100 lot sekali tekan','Buy 10 or 100 lots in one tap'], d:['Pilih 1, 10, 100 atau Maks di Bursa Nusa.','Choose 1, 10, 100 or Max in Bursa Nusa.'] },
      { i:'📝', w:3, t:['PKR: pengecualian Presiden','PKR: President\'s exemption'], d:['Ahli baharu boleh memohon untuk bertanding jawatan parti sebelum cukup 3 tahun.','New members can ask to contest party posts before 3 years.'] },
      { i:'📜', w:1, t:['Janji anda dalam Papan Pemuka','Your promises in the Dashboard'], d:['Janji manifesto dan janji gabungan kini di satu tempat.','Manifesto and coalition promises are now in one place.'] },
      { i:'📉', w:5, ke:'profil:peribadi', t:['Cara menurunkan Risiko SPRM','How to lower MACC Risk'], d:['Panduan ringkas di Harta › Integriti.','A short guide in Assets › Integrity.'] }
    ], f:[['Skrin tamat kerjaya kini menerangkan sebab dan risiko pada tahun itu.','The end-of-career screen now explains why and the risk that year.']] },
    { v:'v16.76', t:'2026-12-30', r:['Papan Pemuka: semua bar dan tugasan di satu tempat','Dashboard: every bar and task in one place'], b:[
      { i:'📊', w:1, t:['Butang Papan Pemuka','Dashboard button'], d:['Tekan 📊 di atas untuk melihat semua perkara yang menunggu dan semua bar.','Tap 📊 at the top to see everything that is waiting and every bar.'] },
      { i:'🔴', w:3, t:['Angka merah pada tab','Red numbers on tabs'], d:['Setiap tab menunjukkan bilangan perkara yang perlu dijawab.','Each tab shows how many things need an answer.'] },
      { i:'📈', w:2, t:['Cara menaikkan bar','How to raise a bar'], d:['Tekan satu bar untuk melihat tindakan yang sesuai dan sebab perubahan bulan lalu.','Tap a bar to see suitable actions and why it changed last month.'] },
      { i:'⚠️', w:5, t:['Pengesahan pilihan besar','Confirmation for big choices'], d:['Muncul jika jawatan akan hilang, dana dipotong lebih 25% atau Risiko SPRM naik 10 atau lebih.','Appears if a post will be lost, funds drop by more than 25% or MACC risk rises by 10 or more.'] }
    ], f:[] },
    { v:'v16.75', t:'2026-12-30', r:['Pulangkan mandat kepada rakyat','Return the mandate to the people'], b:[
      { i:'🗳️', w:1, ke:'tindakan:parti', t:['Minta pilihan raya awal','Ask for an early election'], d:['Presiden dan Timbalan Presiden boleh memujuk PM membubarkan Parlimen. Pembangkang boleh mendesak.','Party presidents and deputies can persuade the PM to dissolve Parliament. The opposition can press for it.'] },
      { i:'👑', w:5, ke:'tindakan:kerajaan', t:['Perkenan Istana','Palace consent'], d:['PM dan Menteri Besar menghantar nasihat. Keputusan tiba pada bulan berikutnya.','The PM and Menteri Besar send advice. The decision comes the next month.'] },
      { i:'🗺️', w:3, t:['Pilihan raya serentak','Simultaneous elections'], d:['PM mengajak negeri sekutu mengadakan PRN serentak: kos kempen −20%.','The PM invites allied states to vote together: campaign costs −20%.'] }
    ], f:[] },
    { v:'v16.74', t:'2026-12-30', r:['Caruman parti lebih adil dan empat pembaikan','Fairer party contribution and four fixes'], b:[
      { i:'💰', w:2, t:['Caruman parti 15%','15% party contribution'], d:['Hanya daripada gaji wakil rakyat. Gaji jawatan kerajaan dan GLC tidak dipotong lagi.','Only from the elected representative salary. Government and GLC pay is no longer deducted.'] },
      { i:'🏗️', w:1, ke:'tindakan:kerajaan', t:['Pejabat PM pada telefon','PM Office on phones'], d:['Tab Dunia, Projek dan Legasi kini kelihatan tanpa perlu ditatal.','The World, Projects and Legacy tabs now show without scrolling.'] }
    ], f:[['Undi pemilihan parti kini pantas walaupun memilih ramai calon.','Voting in party elections is now fast even with many candidates.'],['Tempahan barangan parti tidak lagi memaparkan "Pilihan tidak sah".','Ordering party merchandise no longer shows "Invalid choice".'],['Ahli Bebas tidak lagi nampak misi, mesyuarat dan kelab parti.','Independents no longer see party missions, meetings and clubs.']] },
    { v:'v16.73', t:'2026-12-30', r:['Enam pepijat dibetulkan','Six bugs fixed'], b:[{i:'👪',w:1,ke:'profil:keluarga',t:['Keluarga dalam kabinet','Family in the Cabinet'],d:['Ibu bapa atau adik-beradik yang menjadi Menteri atau EXCO kini muncul dalam senarai.','Parents or siblings who become ministers or EXCO members now appear in the list.']},{i:'📈',w:2,ke:'tindakan:parti',t:['Kenapa Kekuatan berubah','Why Strength changed'],d:['Kad parti sendiri kini menyenaraikan punca setiap perubahan Kekuatan.','Your party card now lists the cause of every Strength change.']}], f:[['Cip Sokongan di Tindakan membawa anda terus ke bar AJK, Perwakilan dan Atas Pagar.','The Support chip in Actions takes you to the AJK, delegate and fence-sitter bars.'],['Nama PM dan sejarah pemimpin kekal selepas tukar parti.','PM names and leader history stay after switching parties.'],['Akhbar menggunakan nama perhimpunan parti anda.','Newspapers use the name of your party\'s assembly.']] },
    { v:'v16.72', t:'2026-12-30', r:['Dua ijazah dan ijazah palsu','Two degrees and fake degrees'], b:[{i:'🎓',w:2,ke:'profil:peribadi',t:['Ijazah kedua','Second degree'],d:['Ambil ijazah, Sarjana atau PhD kedua dalam bidang lain, dan menangi golongan terpelajar.','Take a second degree, Master\'s or PhD in another field, and win over the educated.']},{i:'📰',w:1,ke:'profil:peribadi',t:['Ijazah palsu disiasat','Fake degrees are investigated'],d:['Ijazah segera boleh dibongkar wartawan. Mengaku, upah peguam atau tunjuk sijil palsu.','Journalists can expose instant degrees. Confess, hire a lawyer or show a fake certificate.']}], f:[['Hukuman parti: amaran, digantung 12 bulan atau digantung 24 bulan.','Party punishment: a warning, or suspension for 12 or 24 months.']] },
    { v:'v16.71', t:'2026-12-30', r:['Parti sendiri di Sarawak','Your own party in Sarawak'], b:[{i:'🌿',w:2,ke:'profil:kerjaya',t:['Tubuh parti di Sarawak','Found a party in Sarawak'],d:['Pemain Sarawak kini boleh menubuhkan parti, dengan dasar baharu Hak Sarawak.','Sarawak players can now found a party, with the new Sarawak Rights policy.']},{i:'👑',w:3,ke:'tindakan:parti',t:['Haluan selepas PRN','Direction after the state election'],d:['Sertai GPS, jadi rakan bebas, pimpin pembangkang atau bentuk kerajaan dan jadi Premier.','Join GPS, stay independent, lead the opposition, or form the government and become Premier.']}], f:[['Bahagian pedalaman Sarawak: 4 AP dan RM 14,000.','Interior Sarawak Divisions: 4 AP and RM 14,000.']] },
    { v:'v16.70', t:'2026-12-30', r:['SPRM lebih adil dan pembetulan kerajaan','Fairer MACC cases and government fixes'], b:[{i:'⚖️',w:1,ke:'reputasi',t:['Didakwa tidak lagi hilang jawatan','Charged no longer means losing posts'],d:['Semasa kes berjalan anda bercuti (−2 AP). Jawatan hanya hilang jika mahkamah mendapati anda bersalah.','During a case you are on leave (−2 AP). Posts are lost only if the court finds you guilty.']},{i:'🏢',w:2,ke:'tindakan:kerajaan',t:['Letak jawatan GLC','Resign from a GLC post'],d:['Jawatan GLC sahaja tidak lagi membawa kepada pertuduhan, dan anda boleh meletak jawatan bila-bila masa.','A GLC post alone no longer leads to charges, and you can resign at any time.']}], f:[['Kerajaan, PM dan bilangan kerusi kini sepadan di semua kad.','Government, PM and seat numbers now match on every card.'],['Tukar parti yang tersangkut boleh disambung atau dibatalkan.','A stuck party switch can be continued or cancelled.'],['Butang Reka bendera kini menerangkan apa yang belum lengkap.','The Design flag button now explains what is missing.'],['Lantikan lama tamat apabila anda menjadi Presiden parti.','Old appointments end when you become party President.']] },
    { v:'v16.69', t:'2026-12-30', r:['Sarjana dan PhD separuh masa kini dikira untuk naik pangkat','Part-time Master and PhD now count for promotion'], b:[{i:'🎓',w:1,ke:'profil:kerjaya',t:['Naik pangkat','Promotion'],d:['Ijazah yang tamat melalui kad Pendidikan kini memenuhi syarat Ijazah Sarjana.','Degrees finished through the Education card now meet the Master\'s requirement.']}], f:[['Simpanan lama dibetulkan sendiri.','Old saves are fixed automatically.']] },
    { v:'v16.68', t:'2026-12-30', r:['Jatuhkan parti rakan dalam gabungan','Bring down a partner party in your coalition'], b:[{i:'🎯',w:1,ke:'tindakan:parti',t:['Rakan gabungan','Coalition partners'],d:['Lemahkan, rampas kerusi atau singkirkan parti rakan melalui tiga langkah kempen.','Weaken a partner party, take its seats or expel it in a three-step campaign.']},{i:'🗳️',w:3,ke:'tindakan:parti',t:['Usul singkir','Expulsion motion'],d:['Perlu dua pertiga undi. Kerajaan anda boleh tumbang jika hilang majoriti.','Needs two-thirds of the votes. Your government can fall if it loses its majority.']}], f:[['Penantian Yang di-Pertua Negeri tidak lagi tersangkut; Duta boleh dipilih semasa menunggu.','Waiting for the Governor post no longer gets stuck; Ambassador can be chosen while waiting.'],['Ketik dua kali tidak lagi membesarkan skrin.','Double-tapping no longer zooms the screen.'],['Hubungan gabungan kini dipaparkan di tab Pemilihan.','Coalition relations now show in the Elections tab.'],['Satu sasaran setiap penggal; kempen boleh terbongkar dalam berita.','One target per term; the campaign can be exposed in the news.']] },
    { v:'v16.67', t:'2026-12-30', r:['Lebih AP untuk Presiden dan PM, pusaka keluarga','More AP for Presidents and PMs, family inheritance'], b:[
      { i:'⚡', w:1, ke:'tindakan:utama', t:['Presiden +3 AP, PM +5 AP','President +3 AP, PM +5 AP'], d:['Presiden parti yang juga Perdana Menteri kini menerima sekurang-kurangnya 15 AP sebulan.','A party President who is also Prime Minister now gets at least 15 AP a month.'] },
      { i:'🏠', w:2, ke:'profil:keluarga', t:['Waris menerima pusaka','Heirs receive an inheritance'], d:['Simpan satu aset atau jual semua. Rumah, yayasan dan kenalan keluarga turut diwarisi.','Keep one asset or sell them all. The home, foundation and family contacts pass on too.'] },
      { i:'📰', w:5, ke:'profil:keluarga', t:['Skandal ibu bapa diingati','A parent\'s scandal is remembered'], d:['Jika anda disabitkan rasuah, waris bermula dengan Reputasi −10 selama 5 tahun.','If you are convicted of bribery, your heir starts with Reputation −10 for 5 years.'] }
    ], f:[] },
    { v:'v16.66', t:'2026-12-25', r:['Mod Inggeris lebih laju','English mode is faster'], b:[], f:[
      ['Klik butang dalam mod Inggeris tidak lagi tersekat beberapa saat.','Clicking buttons in English mode no longer freezes for several seconds.']
    ] },
    { v:'v16.65', t:'2026-12-25', r:['Hidup adik-beradik, had IP 45','Your siblings\' lives, IP cap 45'], b:[
      { i:'🎓', w:1, ke:'profil:keluarga', t:['Adik-beradik ada jalan sendiri','Siblings follow their own path'], d:['Umur 18: belajar, bekerja atau politik. Mereka boleh tukar kerjaya dan naik melalui sayap.','At 18: study, work or politics. They can change careers and rise through the wings.'] },
      { i:'🏥', w:2, ke:'profil:keluarga', t:['Berita sedih dan kes mahkamah','Sad news and court cases'], d:['Keluarga boleh sakit, meninggal dunia atau didakwa. Keputusan anda memberi kesan.','Family can fall ill, pass away or be charged. Your decisions matter.'] },
      { i:'🔓', w:5, ke:'profil:keluarga', t:['Bebaskan dengan kuasa?','Free them with power?'], d:['PM dan Menteri boleh guna pengaruh. Jika bocor, SPRM membuka siasatan terhadap anda.','PMs and Ministers can use influence. If it leaks, the MACC investigates you.'] },
      { i:'⭐', w:3, ke:'tindakan:utama', t:['Had IP jawatan naik ke 45','Post IP cap up to 45'], d:['PM yang juga Presiden dan Ahli Parlimen kini menerima 42 IP sebulan.','A PM who is also President and MP now gets 42 IP a month.'] }
    ], f:[] },
    { v:'v16.64', t:'2026-12-25', r:['Penyata kewangan parti dibetulkan','Party finance statement fixed'], b:[], f:[
      ['Hasil jualan barangan parti kini muncul dalam penyata bulan ia diterima.','Party merchandise sales now show in the statement for the month they arrive.'],
      ['Tekan "Bersih bulan lepas" untuk melihat pecahannya.','Tap "Last month net" to see the breakdown.']
    ] },
    { v:'v16.63', t:'2026-12-25', r:['Majlis projek 3D dan undian PBB','3D project ceremonies and UN votes'], b:[
      { i:'🏗️', w:2, ke:'tindakan:kerajaan', t:['Lancar dan rasmikan projek dalam 3D','Launch and open projects in 3D'], d:['PM dan ketua kerajaan negeri: majlis pecah tanah, kemudian potong reben apabila projek siap.','PMs and state leaders: a groundbreaking ceremony, then a ribbon cutting when the project is done.'] },
      { i:'🗳️', w:3, ke:'tindakan:kerajaan', t:['Malaysia mengundi di PBB','Malaysia votes at the UN'], d:['Perang antara negara rekaan. Pujuk, pinda usul, kemudian undi. Kesannya kepada dagangan dan hubungan.','A war between fictional countries. Persuade, amend, then vote. It affects trade and relations.'] },
      { i:'🎙️', w:5, ke:'tindakan:kerajaan', t:['PM berucap di pentas PBB','The PM speaks at the UN'], d:['Setiap September: pilih mesej, nada dan janji anda. Tepukan dewan menentukan kesannya.','Every September: choose your message, tone and promise. The applause decides the effect.'] }
    ], f:[] },
    { v:'v16.62', t:'2026-12-25', r:['IP bulanan daripada jawatan, had AP 25','Monthly IP from posts, AP cap 25'], b:[
      { i:'⭐', w:3, ke:'tindakan:utama', t:['Jawatan memberi IP setiap bulan','Posts give IP every month'], d:['Cawangan +1, Bahagian +2, Pusat +4, Presiden +8, ADUN +3, MP +4. Had 30 sebulan.','Branch +1, Division +2, National +4, President +8, State +3, MP +4. Cap 30 a month.'] },
      { i:'⚡', w:1, ke:'tindakan:utama', t:['Simpan lebih banyak AP','Save up more AP'], d:['Had simpanan AP naik daripada 20 kepada 25. Hardcore: 15 kepada 18.','The AP cap rises from 20 to 25. Hardcore: from 15 to 18.'] }
    ], f:[] },
    { v:'v16.61', t:'2026-12-25', r:['Adik-beradik lebih realistik','More realistic siblings'], b:[], f:[
      ['Adik-beradik bawah 18 tahun kini masih belajar, bukan ahli politik.','Siblings under 18 are now still in school, not politicians.'],
      ['Tidak semua adik-beradik jadi ahli politik: satu, atau dua dalam keluarga besar.','Not every sibling is a politician: one, or two in a large family.'],
      ['Jawatan parti adik-beradik kini mengikut umur, contohnya Ketua Cawangan mulai 25 tahun.','Sibling party posts now depend on age, for example Branch Head from age 25.']
    ] },
    { v:'v16.60', t:'2026-12-25', r:['Banyak jawatan, lebih AP; dipecat tetap Ahli Parlimen','More posts, more AP; expelled but still an MP'], b:[
      { i:'⚡', w:1, ke:'tindakan:utama', t:['AP ikut bilangan jawatan','AP follows your number of posts'], d:['+1 AP sebulan bagi setiap dua jawatan, sehingga +3. Setiap AP itu menambah Stres +1 sebulan.','+1 AP a month for every two posts, up to +3. Each of those AP adds +1 Stress a month.'] }
    ], f:[
      ['Wakil rakyat yang dipecat boleh menyertai parti lain. Hanya kerusi yang dimenangi sebagai Bebas hilang.','Expelled representatives can join another party. Only seats won as an Independent are lost.']
    ] },
    { v:'v16.59', t:'2026-12-25', r:['Keluarga politik','Political family'], b:[
      { i:'🏛️', w:1, p:'cadangan', ke:'profil:keluarga', t:['Ibu atau bapa ahli politik','A politician parent'], d:['Watak baharu: peluang 1 dalam 6. Pilih parti yang sama atau bina haluan sendiri.','New characters: a 1 in 6 chance. Join the same party or take your own path.'] },
      { i:'👥', w:2, p:'cadangan', ke:'profil:keluarga', t:['Kerjaya politik adik-beradik','Siblings in politics'], d:['Mereka ada parti, jawatan, kerusi dan gelaran yang berubah setiap tahun.','They have a party, posts, seats and titles that change every year.'] },
      { i:'⚔️', w:5, p:'cadangan', t:['Cabaran sesama keluarga','Family challenge'], d:['Adik-beradik separti boleh mencabar anda. Pujuk, bertanding, beri laluan atau tawar jawatan.','A sibling in your party may challenge you. Persuade, contest, give way or offer a post.'] }], f:[] },
    { v:'v16.58', t:'2026-12-25', r:['Majlis kahwin 3D dan notis kelahiran','3D wedding and birth notice'], b:[
      { i:'💍', w:1, p:'cadangan', ke:'profil:keluarga', t:['Majlis kahwin 3D','3D wedding'], d:['Pilih akad, kenduri kampung atau majlis besar. Pakaian dan pelamin ikut kaum watak.','Choose a solemnisation, village feast or grand reception. Outfits and dais follow your ethnicity.'] },
      { i:'👶', w:2, p:'cadangan', ke:'profil:keluarga', t:['Notis kelahiran','Birth notice'], d:['Beri nama sebaik anak lahir, kemudian pilih cuti bersama bayi atau terus bekerja.','Name your baby at birth, then choose time off or keep working.'] }],
      f:[['Kos perkahwinan tidak lagi dikira dua kali pada tahap sukar.','Wedding cost is no longer scaled twice on harder levels.']] },
    { v:'v16.57', t:'2026-12-25', r:['Umur calon, tugas pembantu dan bendera parti','Candidate age, assistant tasks and party flag'], b:[
      { i:'🚩', w:1, p:'cadangan', t:['Bendera parti sendiri','Your own party flag'], d:['Reka bendera atau muat naik gambar semasa menubuhkan parti. Ia muncul di pentas dan pejabat 3D.','Design a flag or upload a picture when founding a party. It shows on the 3D stage and office.'] },
      { i:'🧑‍💼', w:2, p:'cadangan', ke:'tindakan:kerajaan', t:['Kerja Pembantu Peribadi','What your assistant does'], d:['Beri satu tugas setiap bulan dan baca laporannya. Pengalaman membuat dia lebih cekap.','Give one task a month and read the report. Experience makes them better.'] },
      { i:'💍', w:5, p:'cadangan', ke:'profil:keluarga', t:['Pilih umur calon','Choose the candidate age'], d:['Lihat calon 20-an, 30-an, 40-an atau 50-an. Beza lebih 20 tahun menjejaskan Imej Awam.','See candidates in their 20s, 30s, 40s or 50s. A gap over 20 years hurts Public Image.'] }], f:[] },
    { v:'v16.56', t:'2026-12-25', r:['Usul Ahli Parlimen dan rapor kerajaan','MP motions and the government report card'], b:[
      { i:'📜', w:1, p:'cadangan', ke:'dewan', t:['Usul Ahli Parlimen','Member of Parliament motions'], d:['Kemukakan usul percaya atau tidak percaya terhadap PM atau seorang Menteri. Kumpul undi dalam tiga hari.','Move a confidence or no-confidence motion on the PM or a Minister. Gather votes within three days.'] },
      { i:'📊', w:2, p:'cadangan', ke:'tindakan:kerajaan', t:['Rapor kerajaan','Government report card'], d:['Gred setiap penggal: ekonomi, kesihatan, pendidikan, integriti, projek dan janji.','A grade for every term: economy, health, education, integrity, projects and promises.'] },
      { i:'🏢', w:3, p:'cadangan', ke:'profil:jawatan', t:['Lantikan untuk wakil Bebas','Appointments for independents'], d:['Mohon jawatan lembaga pengarah ikut kedudukan anda: menyokong, berkecuali atau pembangkang.','Apply for board posts based on your position: supporting, neutral or opposition.'] },
      { i:'🧍', w:5, p:'cadangan', ke:'profil:kerjaya', t:['Paparan Bebas','Independent view'], d:['Notis pecat hilang selepas dibaca. Sejarahnya ada di Profil › Kerjaya.','The expulsion notice disappears once read. Its history is in Profile › Career.'] }], f:[] },
    { v:'v16.55', t:'2026-12-25', r:['Enam pembetulan kerusi, gelaran dan profil','Six fixes for seats, titles and profile'], b:[
      { i:'🎤', w:3, p:'cadangan', ke:'dewan', t:['Sidang DUN untuk semua ADUN','State Assembly sittings for every assemblyman'], d:['ADUN pembangkang boleh bertanya soalan, menyokong atau membangkang usul bulan 4, 9 dan 11.','Opposition members can ask questions and support or oppose motions in months 4, 9 and 11.'] },
      { i:'👑', w:2, t:['Kerabat diraja','Royal family'], d:['Khidmat anda dikira untuk gelaran negeri kerabat, dan gelaran itu diterima dahulu.','Your service counts towards your royal state, and its title now comes first.'] }],
      f:[['Kerusi DUN bertukar selepas menang PRK, termasuk Sarawak.','State seats now change after a by-election win, including in Sarawak.'],
        ['Senarai ADUN Sarawak sama dengan carta kerusi.','The Sarawak assemblyman list now matches the seat chart.'],
        ['Lencana kerusi Dewan mengira semua perubahan sejak PRU.','Seat badges in the Chamber now count every change since the GE.'],
        ['Nama Premier sama di Istana dan Siapa memerintah.','The Premier has the same name in the Palace and Who governs.'],
        ['Datuk persekutuan dipapar sebelum gelaran negeri yang setara.','A federal Datuk title now shows before an equal state title.'],
        ['Pelajar dan profesional: jawatan parti "Tiada", pejabat disembunyikan.','Students and professionals: party post shows "None" and the office is hidden.']] },
    { v:'v16.54', t:'2026-12-25', r:['Bertanding dua kerusi berfungsi semula dan akhbar lebih pelbagai','Contesting two seats works again, and more varied newspapers'], b:[
      { i:'📰', w:1, p:'cadangan', t:['Akhbar lebih pelbagai','More varied newspapers'], d:['Lawatan PM, sidang ASEAN, projek mega siap dan dasar baharu kini masuk akhbar.','PM visits, ASEAN summits, completed mega projects and new policies now make the news.'], ke:'tindakan:utama' },
      { i:'⏳', w:2, t:['Kerajaan sementara','Caretaker government'], d:['Semasa PRU, Kabinet lama ditanda sebagai kerajaan sementara sehingga kerajaan baharu dibentuk.','During an election the old Cabinet is marked as a caretaker until a new government is formed.'] }
    ], f:[['Butang "Dengar keputusan" tidak lagi tersekat apabila memohon kerusi Parlimen dan DUN serentak','"Hear the decision" no longer gets stuck when applying for Parliament and State seats together'],['Orang lain tidak lagi muncul sebagai PM semasa anda berkempen','Someone else no longer appears as PM while you are campaigning'],['Notis penggantungan keahlian kini menyatakan sebabnya','The membership suspension notice now states the reason']] },
    { v:'v16.53', t:'2026-12-25', r:['Politik kampus, konvokesyen 3D dan PRN satu negeri','Campus politics, 3D convocation and single-state elections'], b:[
      { i:'🗳️', w:1, p:'cadangan', t:['Politik kampus','Campus politics'], d:['Bertanding Ahli, Exco, Timbalan dan Presiden MPP. Sertai persatuan, debat dan 14 peristiwa kampus.','Run for Student Council posts up to President. Join societies, debates and 14 campus events.'], ke:'tindakan:utama' },
      { i:'🎓', w:3, p:'cadangan', t:['Konvokesyen 3D','3D convocation'], d:['Naik pentas dengan jubah dan skrol bagi Diploma, Sarjana Muda, Sarjana dan PhD.','Walk on stage in your robe for a Diploma, Bachelor\'s, Master\'s or PhD.'] },
      { i:'🚩', w:5, t:['Politik luar kampus','Politics outside campus'], d:['Sertai sayap pemuda dan kempen parti, tetapi jaga mata disiplin. Terlalu tinggi, anda digantung.','Join a youth wing and party campaigns, but watch your discipline points or you will be suspended.'], ke:'tindakan:utama' },
      { i:'🏛️', w:2, p:'cadangan', t:['PRN satu negeri','Single-state elections'], d:['ADUN pembangkang boleh mengemukakan usul tidak percaya. Jika lulus, hanya negeri itu mengundi.','Opposition assembly members can table a no-confidence motion. If it passes, only that state votes.'], ke:'dewan' },
      { i:'👑', w:2, p:'cadangan', t:['Urusan Istana untuk TYT','Palace duties for the TYT'], d:['14 urusan bulanan: pentadbiran negeri, Majlis Raja-Raja dan rakyat. TYT Sarawak bergelar Pehin Sri.','14 monthly matters on state affairs, the Rulers and the people. Sarawak\'s TYT becomes Pehin Sri.'] },
      { i:'🖥️', w:5, p:'cadangan', t:['Paparan komputer lebih ringkas','A cleaner desktop layout'], d:['Panel sokongan dan log kini dilipat. Bersara dan Reset berada dalam Menu.','Support and log panels are now folded. Retire and Reset moved into the Menu.'] }
    ], f:[['Pembubaran DUN tidak lagi mencetuskan pilihan raya umum seluruh negara','Dissolving a State Assembly no longer triggers a nationwide general election'],['Pengajian Sarjana Muda lebih panjang: giliran dua bulan dan 6 AP','Bachelor\'s studies last longer: two-month turns with 6 AP'],['Ahli Parlimen dan Menteri persekutuan Sarawak kini layak untuk Datuk dan Dato Sri','Sarawak MPs and federal ministers now qualify for Datuk and Dato Sri']] },
    { v:'v16.52', t:'2026-12-25', r:['Tangga kerjaya sehingga CEO dan jemputan parti','Career ladder up to CEO, and party invitations'], b:[
      { i:'🪜', w:1, p:'cadangan', t:['Naik pangkat sehingga CEO','Get promoted all the way to CEO'], d:['Lima aras: eksekutif, Pengurus, Pengarah, CEO dan Ahli Lembaga Pengarah. Penjawat awam ada tangga sendiri.','Five levels: executive, Manager, Director, CEO and Board Member. Civil servants have their own ladder.'], ke:'tindakan:utama' },
      { i:'🔁', w:2, t:['Tukar syarikat','Change company'], d:['Gaji naik sehingga 20%, tetapi prestasi kerja bermula semula.','Your salary rises by up to 20%, but work performance starts again.'], ke:'tindakan:utama' },
      { i:'🤝', w:3, t:['Jemputan parti','Party invitations'], d:['Sertai sebagai ahli biasa, atau terus menjadi calon jika Reputasi 65. Calon terus kehilangan 10 Akar Umbi.','Join as an ordinary member, or stand right away with Reputation 65. Doing so costs 10 Grassroots.'], ke:'tindakan:utama' },
      { i:'💼', w:5, t:['Kerjaya membantu portfolio','Your career helps with portfolios'], d:['Pengalaman dalam bidang sepadan menambah 12% peluang portfolio. Bekas CEO mendapat 10% untuk ekonomi.','Matching experience adds 12% to portfolio odds. Former CEOs get 10% for economic posts.'] }
    ], f:[['Senarai kerja dan pendapatan memaparkan nama jawatan sebenar anda','The job list and income statement show your actual post']] },
    { v:'v16.51', t:'2026-12-25', r:['Pencen jawatan awam dan nama lawan yang betul','Public office pensions and correct opponent names'], b:[
      { i:'🏅', w:1, p:'cadangan', t:['Pencen wakil rakyat dan menteri','Pensions for representatives and ministers'], d:['Layak selepas 36 bulan, dibayar mulai umur 50 selepas anda tidak lagi berjawatan. Maksimum 60% gaji.','Eligible after 36 months, paid from age 50 once you leave office. Maximum 60% of salary.'], ke:'profil:peribadi' },
      { i:'🏛️', w:2, p:'cadangan', t:['Peringatan sidang Dewan','House sitting reminders'], d:['Jalur peringatan muncul apabila Dewan Rakyat atau DUN bersidang, ada usul atau soalan untuk anda.','A reminder appears when Parliament or the State Assembly sits, or has a motion or question for you.'], ke:'dewan' }
    ], f:[['Nama parti lawan tidak lagi bertukar menjadi parti anda sendiri semasa pilihan raya','Opponent party names no longer change to your own party during elections']] },
    { v:'v16.50', t:'2026-12-24', r:['Akhbar kembali di atas menu Tindakan; had penggal Presiden parti sendiri boleh bermula semula','The newspaper is back above the Actions menu; own-party presidential term limits can reset'], b:[
      { i:'🗞️', w:1, p:'cadangan', t:['Akhbar mudah dicari','Newspaper easy to find'], d:['Berita bulan lalu muncul di atas menu Tindakan. Projek kawasan yang siap kini masuk akhbar.','Last month\'s news sits above the Actions menu. Finished local projects now make the paper.'], ke:'tindakan:utama' }
    ], f:[['Had 3 penggal Presiden parti sendiri kini dikira berturut-turut dan dibuka semula selepas satu penggal.','The 3-term limit in your own party now counts terms in a row and reopens after one term.']] },
    { v:'v16.49', t:'2026-12-24', r:['Bermula sebagai pelajar atau profesional sebelum masuk politik','Start as a student or a professional before entering politics'], b:[
      { i:'🎓', w:1, p:'cadangan', t:['Pengajian','Studies'], d:['12 kursus dan 18 universiti dengan syarat PNGK, biasiswa atau pinjaman. Ulang kaji menentukan PNGK anda.','12 courses and 18 universities with CGPA requirements, scholarships or loans. Revision shapes your CGPA.'] },
      { i:'💼', w:3, p:'cadangan', t:['Kerja awam dan swasta','Public and private jobs'], d:['Doktor, jurutera, peguam, bank, guru dan lain-lain. Peluang ikut PNGK, pengalaman dan kenalan.','Doctor, engineer, lawyer, banker, teacher and more. Chances follow CGPA, experience and contacts.'] },
      { i:'🗳️', w:5, p:'cadangan', t:['Masuk politik apabila bersedia','Enter politics when ready'], d:['Satu giliran ialah tiga bulan. Ijazah dan pengalaman memberi Reputasi dan IP permulaan.','One turn is three months. Degrees and experience give starting Reputation and IP.'] }
    ], f:[] },
    { v:'v16.48', t:'2026-12-24', r:['Dua mini game 3D baharu: Debat calon di TV dan Sidang Kemuncak ASEAN','Two new 3D mini games: Candidate debate on TV and the ASEAN Summit'], b:[
      { i:'📺', w:1, t:['Debat calon di TV','Candidate debate on TV'], d:['Semasa kempen PRU atau PRK, pilih studio TV. Balas tiga topik dan habiskan ucapan sebelum loceng.','During a campaign, choose the TV studio. Answer three topics and finish before the bell.'] },
      { i:'🌏', w:3, t:['Sidang Kemuncak ASEAN','ASEAN Summit'], d:['Perdana Menteri memujuk sepuluh negara di meja bulat. Padankan tawaran dengan kebimbangan mereka.','The Prime Minister persuades ten countries at a round table. Match offers to their concerns.'], ke:'tindakan:kerajaan' }
    ], f:[] },
    { v:'v16.47', t:'2026-12-24', r:['Presiden parti boleh keluar atau menyertai gabungan lain','Party Presidents can leave or join another coalition'], b:[
      { i:'🔀', w:1, p:'cadangan', t:['Tukar gabungan','Change coalition'], d:['MUDA, PSM, MCA, AMANAH, BERSATU dan lain-lain: kekal, bersendirian, atau sertai BN, PH atau PN.','MUDA, PSM, MCA, AMANAH, BERSATU and others: stay, go solo, or join BN, PH or PN.'], ke:'tindakan:parti' },
      { i:'🏛️', w:3, p:'cadangan', t:['Undian Majlis Tertinggi','Supreme Council vote'], d:['Pilih hujah, dapatkan lebih 50% sokongan, kemudian runding kuota kerusi. Sekali setiap penggal.','Choose an argument, win more than 50%, then negotiate a seat quota. Once per term.'], ke:'tindakan:parti' }
    ], f:[] },
    { v:'v16.46', t:'2026-12-24', r:['Lebih banyak keluhan rakyat, usul dan bentuk pindaan; calon pasangan muda, sebaya atau tua; gaji GLC lama dinaikkan','More public complaints, motions and amendment types; younger, same-age or older partners; old GLC pay raised'], b:[
      { i:'📣', w:1, p:'cadangan', t:['Keluhan dan usul lebih pelbagai','More varied complaints and motions'], d:['17 keluhan baharu ikut bandar, luar bandar dan musim, serta 24 usul mesyuarat baharu.','17 new complaints by city, rural area and season, plus 24 new meeting motions.'], ke:'tindakan:kawasan' },
      { i:'📝', w:3, p:'cadangan', t:['Enam bentuk pindaan','Six amendment types'], d:['Penentang kini boleh meminta percubaan, audit, pelaksanaan berperingkat, perluasan dan lain-lain.','Opponents can now ask for a pilot, an audit, phasing in, a wider scope and more.'], ke:'tindakan:parti' },
      { i:'💍', w:2, p:'cadangan', t:['Pilihan umur pasangan dan poligami','Partner age choices and polygamy'], d:['Tiga calon: lebih muda, sebaya, lebih tua. Poligami perlu kebenaran mahkamah dan menjejaskan imej.','Three candidates: younger, same age, older. Polygamy needs court permission and hurts your image.'], ke:'profil:keluarga' }
    ], f:[['Lantikan GLC lama kini dibayar mengikut kadar baharu.','Old GLC appointments are now paid at the new rates.']] },
    { v:'v16.45', t:'2026-12-24', r:['Pembetulan paparan komputer.','Computer layout fix.'], b:[], f:[['Tab Tindakan di komputer tidak lagi memaparkan semua sub-tab serentak.','The Actions tab on a computer no longer shows every sub-tab at once.']] },
    { v:'v16.44', t:'2026-12-24', r:['Legasi PM dan MB: pentas dunia, pelabur asing, projek negara, kedudukan ASEAN dan rekod penggal.','PM and MB legacy: world stage, foreign investors, national projects, ASEAN ranking and term records.'], b:[
      { i:'🌏', w:5, p:1, t:['Pentas dunia untuk PM','A world stage for the PM'], d:['Sidang ASEAN, OIC, PBB, lawatan rasmi dan rundingan pelabur asing dalam Pejabat PM.','ASEAN, OIC and UN meetings, official visits and foreign investor talks in the PM Office.'], ke:'tindakan:kerajaan' },
      { i:'🏗️', w:5, p:1, t:['Projek mega baharu','New mega projects'], d:['Lapan projek negara untuk PM dan lima projek negeri tambahan untuk MB dan EXCO.','Eight national projects for the PM and five more state projects for the MB and EXCO.'], ke:'tindakan:kerajaan' },
      { i:'🏅', w:4, p:1, t:['Kedudukan dan rekod penggal','Ranking and term records'], d:['Malaysia dinilai bersama negara ASEAN. Setiap penggal PM atau MB mendapat gred.','Malaysia is ranked within ASEAN. Every PM or MB term earns a grade.'], ke:'tindakan:kerajaan' }], f:[] },
    { v:'v16.43', t:'2026-12-24', r:['Peringatan mesyuarat dan pencalonan, senarai ADUN, dan tempoh Presiden lebih lama untuk parti sendiri.','Meeting and nomination reminders, an ADUN list, and longer Presidential terms for your own party.'], b:[
      { i:'🔔', w:5, p:1, t:['Mesyuarat tidak lagi terlepas','Never miss a meeting'], d:['Mesyuarat dan pendaftaran calon yang dibuka kini muncul di atas setiap tab.','Open meetings and candidate registration now show at the top of every tab.'], ke:'tindakan:utama' },
      { i:'🏛️', w:4, p:1, t:['Senarai ADUN','ADUN list'], d:['Lihat pemenang setiap kerusi DUN negeri anda, dengan carian dan tapisan parti.','See who won every state seat, with search and a party filter.'] },
      { i:'📜', w:2, p:1, t:['Tempoh Presiden 5 tahun','Five-year Presidential term'], d:['Parti sendiri: tempoh asal kini 5 tahun. Parti sedia ada boleh meminda perlembagaan (2 AP).','Own party: the default term is now 5 years. Existing parties can amend the constitution (2 AP).'], ke:'tindakan:parti' }], f:[] },
    { v:'v16.42', t:'2026-12-24', r:['Gaji jawatan ikut kadar sebenar, dan projek besar untuk kawasan anda.','Office salaries follow real rates, plus major projects for your constituency.'], b:[
      { i:'💼', w:5, p:1, t:['Gaji ikut kadar sebenar','Real salary rates'], d:['Ahli Parlimen RM 16,000; ADUN dan MB ikut negeri. Caruman parti, pusat khidmat dan cukai dipotong.','MPs earn RM 16,000; ADUN and MB pay varies by state. Party, office and tax costs are deducted.'], ke:'profil:kerjaya' },
      { i:'🏗️', w:5, p:1, t:['Projek Kawasan','Constituency Projects'], d:['Bina taman, dewan, jalan, pasar, klinik atau tebatan banjir dengan baki peruntukan.','Build a park, hall, road, market, clinic or flood works with your remaining allocation.'], ke:'tindakan:kawasan' }],
      f:[['Calon di kerusi lain tidak lagi berdepan parti atau gabungan sendiri.','Candidates in other seats no longer face their own party or coalition.']] },
    { v:'v16.41', t:'2026-12-24', r:['Kini anda boleh bermula sebagai calon Bebas, tanpa parti.','You can now start as an Independent, without a party.'],
      b:[{ i:'🧍', w:5, p:1, t:['Mula sebagai calon Bebas','Start as an Independent'], d:['Pilih Calon Bebas dalam borang pendaftaran. Tiada parti, tiada ketua, tiada jentera.','Choose Independent in the registration form. No party, no boss, no machinery.'] },
         { i:'🏠', w:4, p:1, t:['Pejabat Khidmat','Service Office'], d:['Ziarah, selesaikan aduan dan kumpul sukarelawan supaya undi anda naik. Pemain yang dipecat parti turut mendapatnya.','Visit homes, resolve complaints and recruit volunteers to raise your vote. Expelled players get it too.'], ke:'tindakan:kawasan' },
         { i:'⚖️', w:3, p:1, t:['Penentu kerajaan','Kingmaker'], d:['Jika tiada gabungan mencapai majoriti, wakil Bebas boleh meminta peruntukan atau jawatan.','If no coalition has a majority, Independent members can ask for funding or a post.'] }], f:[] },
    { v:'v16.40', t:'2026-12-24', r:['PAU tidak lagi terlangkau, dan jawatan Duta, Senator serta TYT boleh dilepaskan.','The PAU is no longer skipped, and Ambassador, Senator and Governor posts can be given up.'],
      b:[{ i:'🏛️', w:4, p:1, t:['Mesyuarat sayap terus ke PAU','Wing meeting leads to the PAU'], d:['Selepas menutup mesyuarat sayap, mesyuarat utama bermula sendiri. Sama untuk Cawangan dan Bahagian.','After the wing meeting closes, the main meeting starts by itself. Same for Branch and Division.'] },
         { i:'🚪', w:3, p:1, t:['Letak jawatan selepas politik','Resign after politics'], d:['Duta, Senator dan TYT boleh meletak jawatan lalu kembali ke politik sebagai ahli biasa.','Ambassadors, Senators and Governors can resign and return to politics as ordinary members.'], ke:'profil:kerjaya' },
         { i:'🏦', w:3, p:1, t:['Dana parti untuk cawangan','Party funds for branches'], d:['Presiden boleh membayar program Gerakan Parti Negeri dengan dana parti.','The President can pay for State Party Drive programmes with party funds.'], ke:'tindakan:parti' }], f:[] },
    { v:'v16.39', t:'2026-12-24', r:['Waris kini mengekalkan jawatan yang sudah dipegangnya.','Heirs now keep the posts they already hold.'],
      b:[{ i:'👪', w:4, p:1, t:['Waris kekal ADUN atau MB','Heirs stay ADUN or MB'], d:['Anak yang sudah menjadi ADUN, MB atau Menteri kekal dalam jawatan itu apabila anda bersara dan bermain sebagai dia.','A child who is already an ADUN, MB or Minister keeps that post when you retire and play as them.'] },
         { i:'🌏', w:2, t:['Dunia politik diteruskan','The political world carries on'], d:['Kerusi Parlimen, jadual PRU, sejarah pemimpin dan dana parti tidak lagi bermula semula.','Parliament seats, the election schedule, past leaders and party funds no longer restart.'] }], f:[] },
    { v:'v16.38', t:'2026-12-24', r:['Presiden parti boleh menarik sokongan dan menukar kerajaan di tengah penggal.','Party Presidents can withdraw support and change the government mid-term.'],
      b:[{ i:'🔀', w:5, p:1, t:['Tukar kerajaan','Change the government'], d:['Berunding secara senyap, kumpul 112 akuan, kemudian menghadap Istana. Sekali sahaja setiap penggal.','Hold secret talks, gather 112 declarations, then go to the Palace. Only once each term.'], ke:'tindakan:kerajaan' },
         { i:'👑', w:3, t:['Berjaya: anda jadi PM','Succeed: you become PM'], d:['Tunaikan janji kepada rakan dalam 3 bulan. Populariti turun dan kerajaan bermula kurang stabil.','Keep promises to partners within 3 months. Popularity drops and the government starts less stable.'] },
         { i:'❌', w:3, t:['Gagal: harga yang mahal','Fail: a heavy price'], d:['Reputasi −12 dan jawatan hilang. PM kekal, Parlimen dibubarkan, atau anda berdamai.','Reputation −12 and your post is lost. The PM stays, Parliament dissolves, or you make peace.'] }], f:[] },
    { v:'v16.37', t:'2026-12-24', r:['Parti kini ada dana sendiri: yuran, derma, barangan, program dan audit.','Parties now have their own funds: fees, donations, merchandise, programmes and audits.'],
      b:[{ i:'🏦', w:5, p:1, t:['Kewangan Parti','Party Finances'], d:['Presiden mengurus dana parti, berasingan daripada wang sendiri. Naib Presiden ke atas boleh melihat penyata.','Presidents manage party funds, separate from their own money. Vice Presidents and above can view them.'], ke:'tindakan:parti' },
         { i:'👕', w:3, p:1, t:['Kedai parti','Party shop'], d:['Jual baju, topi, bendera dan poster. Permintaan naik ketika musim pilihan raya dan perhimpunan agung.','Sell shirts, caps, flags and posters. Demand rises in election and general assembly seasons.'], ke:'tindakan:parti' },
         { i:'🧾', w:3, t:['Audit Disember','December audit'], d:['Derma tanpa resit akan dipersoalkan. Dedahkan, sembunyikan atau salahkan Bendahari.','Donations without receipts will be questioned. Disclose, hide or blame the Treasurer.'] }], f:[] },
    { v:'v16.36', t:'2026-12-24', r:['PM boleh membubarkan Parlimen, dan sejarah pemimpin boleh dilihat.','The PM can dissolve Parliament, and past leaders can be viewed.'],
      b:[{ i:'🗳️', w:4, p:1, t:['Bubar Parlimen','Dissolve Parliament'], d:['PM boleh memanggil PRU awal dalam Pejabat PM, tab Kuasa. Perlu perkenan Istana dan 12 bulan selepas PRU lalu.','The PM can call an early election in the PM\'s Office, Powers tab. Needs Palace consent and 12 months since the last.'] },
         { i:'🕰️', w:3, p:1, t:['Sejarah pemimpin','Past leaders'], d:['Senarai PM, ketua kerajaan negeri dan Presiden parti dalam kad Siapa memerintah. Semua nama ialah watak rekaan.','PMs, state leaders and your party Presidents, in the Who governs card. All names are fictional.'] },
         { i:'🤝', w:3, p:1, t:['PBB: mohon Timbalan PM','PBB: apply for Deputy PM'], d:['Ahli Parlimen PBB yang memegang Naib Presiden Kanan atau lebih boleh memohon jawatan Timbalan PM.','PBB MPs who are Senior Vice President or higher can apply to be Deputy PM.'] }],
      f:[['Nilai laluan Peniaga dan Aktivis setiap anak kini dipaparkan dalam kad Keluarga.','Each child\'s Business and Activist path values are now shown in the Family card.']] },
    { v: 'v16.35', t: '2026-12-24', r: ['Susun atur lebih kemas', 'A tidier layout'], b: [
      { i: '🖥️', w: 4, t: ['Komputer: semua dalam satu skrin', 'Computer: everything on one screen'], d: ['Watak dan butang bulan kekal di kiri. Tindakan terus kelihatan di tengah.', 'Your character and the month button stay on the left. Actions show right away.'] },
      { i: '📱', w: 4, t: ['Telefon: menu Tindakan baharu', 'Phone: new Actions menu'], d: ['Perkara mendesak di atas, selebihnya dalam kumpulan. Ketik Tindakan sekali lagi untuk kembali ke menu.', 'Urgent items first, the rest in groups. Tap Actions again to return to the menu.'] },
      { i: '🎨', w: 3, t: ['Gaya lebih tenang', 'A calmer look'], d: ['Satu gaya kad, latar lembut dan Profil dalam bentuk senarai.', 'One card style, a soft background and Profile as a list.'] },
      { i: '👪', w: 2, p: 1, t: ['Keluarga dalam Struktur Organisasi', 'Family in the Organisation Structure'], d: ['Nama pasangan, anak dan adik-beradik ditanda (isteri), (abang) dan sebagainya.', 'Your spouse, children and siblings are marked, such as (wife) or (elder brother).'] }], f: [
      ['Pemain Sabah tidak lagi memegang dua jawatan ADUN serentak. Simpanan lama dibaiki sendiri.', 'Sabah players no longer hold two assemblyman posts at once. Old saves fix themselves.']] },
    { v: 'v16.34', t: '2026-12-24', r: ['Parti GPS di Parlimen', 'GPS parties in Parliament'], b: [
      { i: '🪑', w: 4, p: 1, t: ['Kuota 31 kerusi Parlimen', 'Quota for 31 parliamentary seats'], d: ['PRS, SUPP dan PDP berunding kerusi sebelum PRU: kekal, tuntut atau tukar.', 'PRS, SUPP and PDP negotiate seats before the GE: keep, claim or swap.'] },
      { i: '📜', w: 4, p: 1, t: ['Tuntutan Sarawak', 'Sarawak\'s demands'], d: ['Ahli Parlimen GPS mendesak jalan pedalaman, hospital dan hak MA63.', 'GPS MPs press for rural roads, hospitals and MA63 rights.'] },
      { i: '🗂️', w: 3, t: ['Jawatan persekutuan GPS', 'Federal posts for GPS'], d: ['Mohon jawatan Menteri atau Timbalan Menteri daripada bahagian parti anda.', 'Apply for a Minister or Deputy Minister post from your party\'s share.'] },
      { i: '🤝', w: 3, t: ['Undi Majlis Tertinggi GPS', 'GPS Supreme Council votes'], d: ['Presiden PRS, SUPP dan PDP menentukan sokongan kepada PM.', 'PRS, SUPP and PDP Presidents decide on support for the PM.'] }], f: [] },
    { v: 'v16.33', t: '2026-12-24', r: ['Krisis Negara', 'National crises'], b: [
      { i: '🚨', w: 4, t: ['Krisis Negara', 'National crises'], d: ['Banjir, wabak, serangan siber dan enam lagi. PM memanggil Kabinet dan memilih dua langkah sebulan.', 'Floods, outbreaks, cyber attacks and six more. The PM calls the Cabinet and picks two measures a month.'] },
      { i: '🌧️', w: 3, t: ['Amaran awal', 'Early warnings'], d: ['Bersedia awal lebih murah daripada mengurus krisis kemudian.', 'Preparing early costs less than handling the crisis later.'] },
      { i: '🤝', w: 3, t: ['Bukan PM? Anda tetap terlibat', 'Not the PM? You still have a role'], d: ['Menteri mencadangkan langkah, MB mengurus negeri, wakil rakyat turun padang, pembangkang membantu atau mengkritik.', 'Ministers propose, state leaders manage aid, representatives go to the ground, the opposition helps or criticises.'] },
      { i: '📚', w: 2, t: ['Rekod krisis PM', 'The PM\'s crisis record'], d: ['Setiap krisis diberi gred A hingga D. Lihat di Pejabat PM › Krisis.', 'Each crisis is graded A to D. See PM\'s Office › Crisis.'] }], f: [] },
    { v: 'v16.32', t: '2026-12-24', r: ['PAS kini di seluruh Malaysia', 'PAS is now across Malaysia'], b: [
      { i: '🟢', w: 4, t: ['PAS di Sabah, Labuan dan Sarawak', 'PAS in Sabah, Labuan and Sarawak'], d: ['Daftar sebagai ahli PAS di Borneo. Karambunai ialah kubu kuat; kawasan lain lebih sukar.', 'Register as a PAS member in Borneo. Karambunai is a stronghold; other seats are harder.'] }], f: [] },
    { v: 'v16.31', t: '2026-12-24', r: ['Enam mini game 3D: Pemilihan dan Mesyuarat', 'Six 3D mini games: Elections and Meetings'], b: [
      { i: '🎤', w: 4, t: ['Pidato Calon', 'Candidate Speech'], d: ['Sebut tiga ayat tepat pada masanya untuk 6 hingga 16 mata kempen.', 'Time three lines well for 6 to 16 campaign points.'] },
      { i: '🤝', w: 3, t: ['Santuni Perwakilan', 'Meet the Delegates'], d: ['Jawab isu lima perwakilan sebelum masa tamat.', 'Answer five delegates before time runs out.'] },
      { i: '🗳️', w: 3, t: ['Malam kira undi', 'Vote count night'], d: ['Keputusan jawatan anda kini diumumkan di pentas 3D.', 'Your party election results are now announced on a 3D stage.'] },
      { i: '🏠', w: 3, t: ['Pengerusi Mesyuarat', 'Meeting Chair'], d: ['Ketua memilih siapa bercakap dan menjaga suasana.', 'The chair picks who speaks and keeps the mood under control.'] },
      { i: '⚔️', w: 3, t: ['Perbahasan Usul', 'Motion Debate'], d: ['Fakta, Emosi atau Serangan: tiga pusingan menentang lawan.', 'Facts, Emotion or Attack: three rounds against an opponent.'] },
      { i: '🏟️', w: 3, t: ['Pujuk blok perwakilan', 'Persuade delegate blocs'], d: ['Usul perhimpunan agung lulus jika lebih tiga blok menyokong.', 'A general assembly motion passes if more than three blocs support it.'] }], f: [
      ['Setiap mini game boleh dilangkau dengan hasil purata.', 'Every mini game can be skipped for an average result.']] },
    { v: 'v16.30', t: '2026-12-24', r: ['Dana permulaan, sandaran dan siasatan SPRM', 'Starting money, backups and MACC investigations'], b: [
      { i: '💰', w: 4, t: ['Pilih dana permulaan', 'Choose your starting money'], d: ['Sederhana, Selesa atau Berada. Lebih kaya bermakna sokongan Akar Umbi lebih rendah.', 'Modest, Comfortable or Wealthy. Richer means lower Grassroots support.'] },
      { i: '🗑️', w: 4, p: 1, t: ['Halang siasatan SPRM', 'Obstruct an MACC investigation'], d: ['Musnahkan bukti atau guna orang dalam. Jika gagal, penjara lebih lama.', 'Destroy evidence or use an insider. If it fails, the jail term is longer.'] },
      { i: '💾', w: 3, t: ['Peringatan sandaran mingguan', 'Weekly backup reminder'], d: ['Permainan mengingatkan anda menyalin kod simpanan setiap 7 hari.', 'The game reminds you to copy your save code every 7 days.'] },
      { i: '👪', w: 3, p: 1, t: ['Keluarga dalam carta parti', 'Family in the party chart'], d: ['Tab Pemilihan menunjukkan isteri, suami, anak dan adik-beradik yang memegang jawatan.', 'The Elections tab shows which family members hold party posts.'] },
      { i: '🕌', w: 2, t: ['Ustaz, Ustazah dan Tuan Guru', 'Ustaz, Ustazah and Tuan Guru'], d: ['Untuk lulusan Pengajian Islam. Pilih dalam kad Gelaran.', 'For Islamic Studies graduates. Choose it in the Titles card.'] }], f: [
      ['Pembantu Peribadi kini memberi AP +1 pada bulan yang sama.', 'The Personal Assistant now gives AP +1 in the same month.'],
      ['Harga banglo turun kepada RM 800,000.', 'The bungalow price drops to RM 800,000.']] },
    { v: 'v16.29', t: '2026-12-24', r: ['Lantikan politik, pilihan keluarga dan gelaran Sarawak', 'Political appointments, family options and Sarawak titles'], b: [
      { i: '🗂️', w: 5, p: 1, ke: 'tindakan:kerajaan', t: ['Jawatan lantikan politik', 'Political appointments'], d: ['Jadi Pegawai Khas atau Setiausaha Politik sebelum anda menjadi wakil rakyat.', 'Become a Special Officer or Political Secretary before you are elected.'] },
      { i: '🧑‍💼', w: 3, p: 1, ke: 'tindakan:kerajaan', t: ['Pembantu Peribadi', 'Personal Assistant'], d: ['AP +1 sebulan dengan gaji RM 1,500. Untuk Ketua Bahagian ke atas.', 'AP +1 a month for a RM 1,500 salary. For Division Chiefs and above.'] },
      { i: '👪', w: 5, p: 1, ke: 'profil:keluarga', t: ['Pilihan keluarga', 'Family options'], d: ['Tetapkan nama ibu bapa dan adik-beradik, dan rancang bila mahu anak.', 'Set the names of parents and siblings, and plan when to have children.'] },
      { i: '🏛️', w: 4, p: 1, ke: 'profil:keluarga', t: ['Cadangkan anak', 'Nominate your child'], d: ['Presiden boleh mencadangkan anak sebagai MB, Menteri atau Pengerusi negeri.', 'A President can nominate a child as Menteri Besar, Minister or state chairman.'] },
      { i: '🎖️', w: 3, p: 1, t: ['Gelaran Sarawak dan tolak gelaran', 'Sarawak titles and declining titles'], d: ['Dato Sri, Timbalan Premier dan Timbalan Menteri ditambah. Gelaran baharu boleh ditolak.', 'Dato Sri, Deputy Premier and Deputy Ministers added. New titles can be declined.'] }], f: [
      ['Timbalan Premier Sarawak kini dikira untuk gelaran Datuk Amar.', 'Sarawak Deputy Premiers now count towards the Datuk Amar title.']] },
    { v: 'v16.28', t: '2026-12-24', r: ['Rundingan membentuk kerajaan negeri', 'State government coalition talks'], b: [
      { i: '🏛️', w: 5, p: 1, ke: 'tindakan:kerajaan', t: ['DUN tergantung', 'Hung State Assembly'], d: ['Pengerusi Badan Perhubungan Negeri ada 3 hari untuk mencari rakan dan membentuk kerajaan negeri.', 'The State Liaison Committee Chairman has 3 days to find partners and form the state government.'] },
      { i: '📜', w: 3, p: 1, t: ['Kerusi EXCO dan janji negeri', 'EXCO seats and state promises'], d: ['Tawaran anda mesti ditunaikan selepas kerajaan dibentuk.', 'Your offers must be honoured after the government is formed.'] }], f: [] },
    { v: 'v16.27', t: '2026-12-24', r: ['Istiadat angkat sumpah 3D', '3D swearing-in ceremony'], b: [
      { i: '👑', w: 5, t: ['Istiadat angkat sumpah 3D', '3D swearing-in ceremony'], d: ['Dimainkan selepas kerajaan dibentuk. Jika bukan ketua, anda duduk menyaksikannya.', 'It plays after a government is formed. If you are not the leader, you watch from your seat.'] },
      { i: '🏛️', w: 5, p: 1, ke: 'tindakan:kerajaan', t: ['Siapa memerintah', 'Who is in power'], d: ['Lihat PM, Menteri Besar, kabinet, EXCO dan pemimpin terdahulu, walaupun anda pembangkang.', 'See the PM, Menteri Besar, Cabinet, EXCO and former leaders, even in opposition.'] },
      { i: '📊', w: 3, p: 1, t: ['Carta kepimpinan terkini', 'Current leadership chart'], d: ['Ada dalam tab Pemilihan. Berubah setiap kali jawatan bertukar.', 'Found in the Elections tab. It changes whenever a post changes hands.'] },
      { i: '💺', w: 2, p: 1, t: ['Kerusi ikut jawatan', 'Seats follow your post'], d: ['Pemimpin duduk di barisan hadapan dalam carta Dewan.', 'Leaders sit in the front rows of the chamber chart.'] }], f: [
      ['Tambahan IP yang dipaparkan kini sama dengan IP yang anda terima.', 'The IP gain shown now matches the IP you receive.']] },
    { v: 'v16.26', t: '2026-12-24', r: ['Berunding untuk membentuk kerajaan', 'Negotiate to form the government'], b: [
      { i: '🤝', w: 5, p: 1, ke: 'tindakan:utama', t: ['Berunding membentuk kerajaan', 'Negotiate to form the government'], d: ['Presiden ada 5 hari selepas PRU untuk memikat rakan. Setiap tawaran ada harganya.', 'A party President has 5 days after the election to win partners. Every offer has a price.'] },
      { i: '🎖️', w: 4, p: 1, ke: 'tindakan:utama', t: ['Jadi wakil runding', 'Become a negotiator'], d: ['Timbalan dan Naib Presiden boleh ditugaskan mendapatkan rakan gabungan.', 'Deputy and Vice Presidents can be asked to win over coalition partners.'] },
      { i: '📜', w: 3, ke: 'tindakan:kerajaan', t: ['Janji gabungan', 'Coalition promises'], d: ['Janji dasar perlu ditunaikan dalam 24 bulan, atau gabungan menjadi goyah.', 'Policy promises must be delivered within 24 months, or the coalition weakens.'] }] },
    { v: 'v16.25', t: '2026-12-23', r: ['Empat pembetulan daripada laporan pemain', 'Four fixes from player reports'], f: [
      ['Soalan di Dewan tidak lagi datang daripada pembangkang gabungan anda sendiri.', 'Questions in the House no longer come from an opposition MP of your own coalition.'],
      ['Jadual Gerakan Parti Negeri kini menunjukkan Asas, Gerakan dan Jumlah.', 'The State Party Drive table now shows Basic, Drive and Total.'],
      ['Gelaran Tengku pada nama anak kini sama bagi semua, iaitu ikut bapa.', 'The Tengku title is now the same for all children: it follows the father.'],
      ['Menteri, Timbalan Menteri dan EXCO Hal Ehwal Agama kini orang Islam.', 'Religious Affairs ministers, deputies and EXCO members are now Muslim.']] },
    { v: 'v16.24', t: '2026-12-23', r: ['Senator boleh menjadi menteri', 'Senators can become ministers'], b: [
      { i: '🎯', w: 5, p: 1, ke: 'profil:jawatan', t: ['Senator boleh menjadi menteri', 'Senators can become ministers'], d: ['PM menilai Senator setiap Julai. Anda juga boleh melobi sekali setahun.', 'The PM reviews Senators every July. You can also lobby once a year.'] },
      { i: '📜', w: 5, p: 1, ke: 'profil:jawatan', t: ['Tawaran selepas kalah PRU', 'An offer after losing an election'], d: ['Pemimpin kanan dan ahli lama boleh ditawarkan Senator dan jawatan Kabinet.', 'Senior leaders and long-time members can be offered a Senate and Cabinet post.'] },
      { i: '🏛️', w: 4, p: 1, t: ['Tab Dewan Negara baharu', 'New Senate tab'], d: ['Senator kini ada sub-tab, carta 70 kerusi dan paparan 3D seperti Dewan Rakyat.', 'Senators now get sub-tabs, a 70-seat chart and a 3D view, just like the Dewan Rakyat.'] }] },
    { v: 'v16.23', t: '2026-12-23', r: ['Tiga projek mega setahun', 'Three mega projects a year'], b: [
      { i: '🏗️', w: 5, p: 1, ke: 'tindakan:kerajaan', t: ['Tiga projek mega setahun', 'Three mega projects a year'], d: ['Menteri Besar, Ketua Menteri dan Premier boleh menjalankan tiga projek serentak.', 'A Menteri Besar, Chief Minister or Premier can run three projects at the same time.'] }], f: [
      ['Bank kini memaklumkan apabila ansuran pinjaman diambil daripada akaun simpanan.', 'The bank now tells you when a loan instalment is taken from your savings.']] },
    { v: 'v16.22', t: '2026-12-23', r: ['Catatan kemas kini dalam permainan', 'Update notes inside the game'], b: [
      { i: '📣', w: 2, p: 1, t: ['Apa yang baharu', 'What\'s new'], d: ['Lihat perubahan setiap versi di sini. Buka semula bila-bila masa dari Menu.', 'See what changed in each version here. Reopen it any time from the Menu.'] }] },
    { v: 'v16.21', t: '2026-12-23', r: ['Kekuatan negeri dan aktiviti anak lebih jelas', 'Clearer state strength and children\'s activities'], f: [
      ['Kekuatan parti di setiap negeri kini termasuk cawangan baharu yang anda buka.', 'Party strength in each state now includes the new branches you open.'],
      ['Kegunaan setiap aktiviti bersama anak kini diterangkan.', 'Each activity with your children now explains what it does.']] },
    { v: 'v16.20', t: '2026-12-23', r: ['Notifikasi tidak lagi bertindan pada telefon', 'Notifications no longer pile up on phones'], b: [
      { i: '🔔', w: 2, tel: 1, t: ['Notifikasi tidak lagi bertindan', 'Notifications no longer pile up'], d: ['Paling banyak dua serentak. Mesej lain disimpan dalam loceng.', 'Two at most at a time. Other messages are kept in the bell.'] }] },
    { v: 'v16.19', t: '2026-12-23', r: ['Kerja lebih masa dan paparan telefon ringkas', 'Overtime and a simpler phone view'], b: [
      { i: '📱', w: 5, p: 1, tel: 1, ke: 'tindakan:utama', t: ['Paparan telefon lebih ringkas', 'Simpler phone view'], d: ['Ketik kad untuk baca penerangan. Tekan butang merah AP untuk melakukannya.', 'Tap a card to read about it. Press the red AP button to do it.'] },
      { i: '🌙', w: 5, p: 1, ke: 'tindakan:utama', t: ['Kerja lebih masa', 'Work overtime'], d: ['Tambah AP sehingga 3 kali sebulan. Harganya Stress.', 'Gain extra AP up to 3 times a month. The price is Stress.'] }] },
    { v: 'v16.18', t: '2026-12-23', r: ['Tempoh pengajian jarak jauh dibetulkan', 'Distance learning duration fixed'], f: [
      ['Tempoh pengajian jarak jauh kini tepat, contohnya 38 / 54 bulan.', 'Distance learning now shows the right duration, such as 38 / 54 months.']] },
    { v: 'v16.17', t: '2026-12-23', r: ['Parti PEJUANG', 'PEJUANG party'], b: [
      { i: '🗳️', w: 4, p: 1, t: ['Parti baharu: PEJUANG', 'New party: PEJUANG'], d: ['Parti kecil dalam PN. Kuatkan parti, kemudian runding kerusi tambahan.', 'A small party in PN. Build it up, then negotiate for more seats.'] }], f: [
      ['Musim Cawangan bagi Amanah dan BERSATU kini memaparkan bulan yang betul.', 'The Branch season for Amanah and BERSATU now shows the right month.']] },
    { v: 'v16.16', t: '2026-12-23', r: ['Parti MUDA', 'MUDA party'], b: [
      { i: '🗳️', w: 4, p: 1, t: ['Parti baharu: MUDA', 'New party: MUDA'], d: ['Presiden dipilih dalam dua peringkat. Kumpul 13 undi melalui janji kepada kumpulan wilayah.', 'The President is chosen in two rounds. Gather 13 votes through pledges to regional groups.'] }] },
    { v: 'v16.15', t: '2026-12-23', r: ['Parti BERSAMA', 'BERSAMA party'], b: [
      { i: '🗳️', w: 4, p: 1, t: ['Parti baharu: BERSAMA', 'New party: BERSAMA'], d: ['Naik pangkat melalui tugasan aplikasi Kancil. Semua ahli mengundi secara digital.', 'Rise through tasks in the Kancil app. Every member votes digitally.'] }], f: [
      ['Parti kecil dalam kerajaan tidak lagi mendapat Perdana Menteri secara tiba-tiba.', 'Small parties in government no longer end up with the Prime Minister unexpectedly.']] },
    { v: 'v16.14', t: '2026-12-23', r: ['Tubuh gabungan sendiri', 'Form your own coalition'], b: [
      { i: '🤝', w: 3, t: ['Tubuh gabungan sendiri', 'Form your own coalition'], d: ['Jika parti sendiri cukup kuat, ajak 2 atau 3 rakan dan bertanding sebagai blok baharu.', 'When your own party is strong enough, invite 2 or 3 partners and run as a new bloc.'] }] },
    { v: 'v16.13', t: '2026-12-23', r: ['Parti sendiri boleh sertai gabungan', 'Your own party can join a coalition'], b: [
      { i: '🧩', w: 2, t: ['Sertai gabungan', 'Join a coalition'], d: ['Parti sendiri kini boleh memohon masuk BN, PH atau PN.', 'Your own party can now apply to join BN, PH or PN.'] }] },
    { v: 'v16.12', t: '2026-12-23', r: ['Kotak Reputasi', 'Reputation box'], b: [
      { i: '⭐', w: 2, ke: 'reputasi', t: ['Kotak Reputasi', 'Reputation box'], d: ['Tekan Reputasi di atas untuk melihat kesannya dan cara menaikkannya.', 'Press Reputation at the top to see its effects and how to raise it.'] }] },
    { v: 'v16.11', t: '2026-12-22', r: ['Tubuh parti sendiri', 'Start your own party'], b: [
      { i: '🏛️', w: 5, p: 1, ke: 'profil:kerjaya', t: ['Tubuh parti sendiri', 'Start your own party'], d: ['Reka nama, logo dan dasar, cari penaja, kemudian tunggu kelulusan ROS.', 'Design the name, logo and policies, find sponsors, then wait for ROS approval.'] }] },
    { v: 'v16.10', t: '2026-12-22', r: ['Berita dalam permainan', 'In-game news'], b: [
      { i: '📰', w: 4, p: 1, ke: 'tindakan:utama', t: ['Akhbar bulanan', 'Monthly newspapers'], d: ['Tiga akhbar rekaan melaporkan kejadian dalam kerjaya anda dari sudut berbeza.', 'Three fictional newspapers report on your career from different angles.'] }] },
    { v: 'v16.09', t: '2026-12-22', r: ['Kerusi menteri dan 222 Ahli Parlimen', 'Ministers\' seats and all 222 MPs'], b: [
      { i: '🪑', w: 3, p: 1, t: ['Lihat 222 Ahli Parlimen', 'See all 222 MPs'], d: ['Cari kerusi, undi dan majoriti setiap Ahli Parlimen, termasuk menteri.', 'Look up the seat, votes and majority of every MP, ministers included.'] }], f: [
      ['Nama menteri kini kekal sepanjang penggal.', 'Ministers\' names now stay the same for the whole term.']] },
    { v: 'v16.08', t: '2026-12-22', r: ['Prestasi Negeri dan Projek Mega', 'State Performance and Mega Projects'], b: [
      { i: '🏗️', w: 4, p: 1, ke: 'tindakan:kerajaan', t: ['Prestasi Negeri dan Projek Mega', 'State Performance and Mega Projects'], d: ['EXCO dan Menteri Besar boleh membina projek besar dan menaikkan kedudukan negeri.', 'EXCO members and Menteri Besar can build major projects and lift the state\'s ranking.'] }] },
    { v: 'v16.07', t: '2026-12-22', r: ['Ikon tab gaya komik', 'Comic-style tab icons'], b: [
      { i: '🎨', w: 1, t: ['Ikon tab baharu', 'New tab icons'], d: ['Ikon gaya komik yang sama pada semua peranti.', 'Comic-style icons that look the same on every device.'] }] },
    { v: 'v16.06', t: '2026-12-22', r: ['Istiadat gelaran 3D', '3D title ceremony'], b: [
      { i: '🎖️', w: 3, p: 1, t: ['Istiadat gelaran 3D', '3D title ceremony'], d: ['Naik ke pentas setiap kali anda dikurniakan gelaran seperti Datuk atau Tan Sri.', 'Walk on stage whenever you receive a title such as Datuk or Tan Sri.'] }] },
    { v: 'v16.05', t: '2026-12-22', r: ['Gelaran lebih jelas', 'Clearer titles'], f: [
      ['Kad Gelaran kini menyatakan syarat yang belum cukup.', 'The Titles card now shows which conditions you have not met yet.'],
      ['Anda boleh memilih untuk memaparkan gelaran persekutuan sahaja pada nama.', 'You can choose to show only your federal title in your name.']] },
    { v: 'v16.04', t: '2026-12-22', r: ['Ceramah Perdana 3D', '3D major rally'], b: [
      { i: '🎤', w: 3, t: ['Ceramah Perdana 3D', '3D major rally'], d: ['Berucap di pentas semasa kempen PRU dan lihat reaksi hadirin.', 'Speak on stage during the general election campaign and watch the crowd react.'] }] },
    { v: 'v16.03', t: '2026-12-22', r: ['Pejabat Anda 3D', 'Your Office in 3D'], b: [
      { i: '🏢', w: 3, ke: 'profil:ringkasan', t: ['Pejabat Anda 3D', 'Your Office in 3D'], d: ['Bilik anda membesar apabila jawatan naik. Ketik barang untuk pintasan.', 'Your room grows as you rise. Tap objects for shortcuts.'] }] },
    { v: 'v16.02', t: '2026-12-22', r: ['Malam pengiraan undi 3D', '3D election night'], b: [
      { i: '📺', w: 3, t: ['Malam pengiraan undi 3D', '3D election night'], d: ['Tonton 222 kerusi diumumkan satu demi satu selepas PRU.', 'Watch 222 seats called one by one after a general election.'] }] },
    { v: 'v16.01', t: '2026-12-22', r: ['Avatar PKR baharu', 'New PKR avatars'], b: [
      { i: '👕', w: 1, t: ['Avatar PKR baharu', 'New PKR avatars'], d: ['Baju korporat rasmi parti bagi enam avatar.', 'Official party corporate wear for six avatars.'] }] },
    { v: 'v16.00', t: '2026-12-22', r: ['Dewan 3D', '3D Parliament'], b: [
      { i: '🏟️', w: 3, ke: 'dewan', t: ['Dewan 3D', '3D Parliament'], d: ['Lihat Dewan Rakyat dan DUN dalam 3D, termasuk belah bahagi.', 'See the Dewan Rakyat and state assemblies in 3D, including divisions.'] }] }
  ];
});
/* js/kemaskini-ui.js */
;/* ==========================================================================
   Nusa Politik — js/kemaskini-ui.js   (v16.22, maklum balas baris 104, mockup v16-apa-baharu dipersetujui)
   "Apa yang baharu": tetingkap sekali selepas kemas kini dan senarai penuh dari Menu.
   - Pilihan per peranti: nusa_versi_lihat (versi terakhir dibaca), nusa_kemaskini_auto ('0' = jangan muncul sendiri).
   - Pemain baharu: ditanda sudah dibaca tanpa tetingkap. Pemain sedia ada tanpa rekod: bermula dari ASAS.
   - Menunggu acara, tutorial, latihan atau tetingkap lain ditutup dahulu.
   Teks dwibahasa datang terus daripada data (data-i18n-skip); nama parti tidak dijenamakan semula (data-jenama-skip).
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, DATA = W.NusaKemasKiniData || [], K_LIHAT = 'nusa_versi_lihat', K_AUTO = 'nusa_kemaskini_auto', ASAS = 'v16.17', PENTING = 3;
  if (!DATA.length || !D.getElementById('btn-tahun')) { return; }
  var KINI = DATA[0].v, ov = null, fokusLama = null, tapis = 'semua';
  function $(id) { return D.getElementById(id); }
  function baca(k) { try { return W.localStorage.getItem(k); } catch (e) { return null; } }
  function tulis(k, v) { try { W.localStorage.setItem(k, v); } catch (e) { /* abaikan */ } }
  var esc = W.NusaAsas.esc;
  function en() { var I = W.MyPolitikI18n; return !!(I && I.getLanguage && I.getLanguage() === 'EN'); }
  function T(bm, eng) { return en() ? eng : bm; }
  function dua(x) { return esc(x[en() ? 1 : 0]); }
  function telefon() { return !!(W.NusaTelefon && W.NusaTelefon.aktif()); }
  function nombor(v) { var m = /^v(\d+)\.(\d+)$/.exec(v || ''); return m ? Number(m[1]) * 1000 + Number(m[2]) : 0; }
  var BLN = [['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'], ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']];
  function tarikh(t) { var a = t.split('-'); return Number(a[2]) + ' ' + BLN[en() ? 1 : 0][Number(a[1]) - 1] + ' ' + a[0]; }

  /** Catatan selepas versi `sejak`: { baharu (penting dahulu), betul }. */
  function himpun(sejak) {
    var n = nombor(sejak), b = [], f = [], sah = DATA.filter(function (x) { return nombor(x.v) > n; });
    sah.forEach(function (x) { (x.b || []).forEach(function (y) { if (!y.tel || telefon()) { b.push(y); } }); f = f.concat(x.f || []); });
    b = b.map(function (x, i) { return [x, i]; }).sort(function (p, q) { return q[0].w - p[0].w || p[1] - q[1]; }).map(function (x) { return x[0]; });
    return { versi: sah.length, baharu: b, betul: f };
  }
  function bolehKe(ke) {
    if (!ke) { return false; }
    if (ke === 'reputasi') { return !!D.querySelector('[data-rep-buka]'); }
    var a = ke.split(':'), t = $('tab-' + a[0]); if (!t || t.hidden) { return false; }
    if (ke !== 'tindakan:kerajaan') { return true; }                       // panel hanya dilukis apabila tabnya aktif, jadi sub-tab tidak boleh disemak dalam DOM
    try { return !!W.MyPolitikKabinet.getKabinet(W.MyPolitikSave.loadPlayer()).hasGovernmentRole; } catch (e) { return false; }
  }
  function pergi(ke) {
    var a = ke.split(':'), U = W.NusaUI; tutup();
    if (ke === 'reputasi') { D.querySelector('[data-rep-buka]').click(); return; }
    if (a[0] === 'profil' && a[1]) { U.subProfil(a[1]); } else { if (a[1]) { U.subTindakan(a[1]); } U.gotoTab(a[0]); }
    W.scrollTo(0, 0);
  }

  function baris(x) {
    return '<div class="km-r"><span class="km-i" aria-hidden="true">' + x.i + '</span><div><b>' + dua(x.t) + '</b><p>' + dua(x.d) + '</p>' + (x.p ? '<em>' + T('Permintaan pemain', 'Player request') + '</em>' : '') + '</div>' +
      (bolehKe(x.ke) ? '<button type="button" class="btn btn--sm btn--ghost" data-km="ke:' + x.ke + '" aria-label="' + T('Lihat', 'View') + ': ' + dua(x.t) + '">' + T('Lihat', 'View') + '</button>' : '') + '</div>';
  }
  function senaraiBetul(f) { return '<ul>' + f.map(function (x) { return '<li>' + dua(x) + '</li>'; }).join('') + '</ul>'; }
  function kepala(kecil, kanan) {
    return '<div class="km-kp"><div><small>' + kecil + '</small><h2 id="km-tajuk">' + T('Apa yang baharu', 'What\'s new') + '</h2></div>' + kanan + '<button type="button" class="km-x" data-km="tutup" aria-label="' + T('Tutup', 'Close') + '">&times;</button></div>';
  }
  function htmlRingkas(sejak) {
    var h = himpun(sejak), had = h.baharu.length === PENTING + 1 ? PENTING + 1 : PENTING, atas = h.baharu.slice(0, had), lagi = h.baharu.slice(had);   // jangan lipat satu perkara sahaja
    return kepala(h.versi > 1 ? T('Sejak anda bermain kali terakhir', 'Since you last played') : T('Kemas kini ', 'Updated ') + tarikh(DATA[0].t), '<span class="km-cop">' + KINI + '</span>') +
      '<div class="modal__body km-isi">' + atas.map(baris).join('') +
      (lagi.length ? '<details class="km-lg"><summary>' + T('Lagi ' + lagi.length + ' perkara baharu', lagi.length + ' more new things') + '</summary>' + lagi.map(baris).join('') + '</details>' : '') +
      (h.betul.length ? '<details class="km-lg"' + (h.betul.length <= 3 && !lagi.length ? ' open' : '') + '><summary>🔧 ' + T(h.betul.length + ' pembetulan', h.betul.length + (h.betul.length > 1 ? ' fixes' : ' fix')) + '</summary>' + senaraiBetul(h.betul) + '</details>' : '') +
      '<button type="button" class="km-semua" data-km="penuh">' + T('Lihat semua versi', 'See all versions') + '</button></div>' +
      '<div class="km-kk"><button type="button" class="btn btn--gold" data-km="tutup">' + T('Teruskan bermain', 'Keep playing') + '</button><label><input type="checkbox" id="km-auto"' + (baca(K_AUTO) === '0' ? '' : ' checked') + '> ' + T('Tunjuk selepas setiap kemas kini', 'Show after every update') + '</label></div>';
  }
  function htmlPenuh() {
    var TB = [['semua', T('Semua', 'All')], ['baharu', T('Baharu', 'New')], ['betul', T('Dibetulkan', 'Fixed')]];
    var L = DATA.filter(function (x) { return tapis === 'semua' || (tapis === 'baharu' ? x.b : x.f); });
    return kepala(T('Semua kemas kini', 'All updates'), '') + '<div class="modal__body km-isi"><div class="km-tb" role="group" aria-label="' + T('Tapis', 'Filter') + '">' + TB.map(function (x) { return '<button type="button" data-km="tapis:' + x[0] + '" aria-pressed="' + (x[0] === tapis) + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      L.map(function (x, i) {
        return '<details class="km-v"' + (i === 0 ? ' open' : '') + '><summary><span><b>' + x.v + '</b> <small>' + tarikh(x.t) + '</small><span class="km-rk">' + dua(x.r) + '</span></span></summary>' +
          (x.b && tapis !== 'betul' ? x.b.map(baris).join('') : '') + (x.f && tapis !== 'baharu' ? '<p class="km-f">🔧 ' + T('Dibetulkan', 'Fixed') + '</p>' + senaraiBetul(x.f) : '') + '</details>';
      }).join('') + '</div><div class="km-kk"><button type="button" class="btn btn--ghost" data-maklumbalas>💬 ' + T('Ada cadangan? Hantar maklum balas', 'Got a suggestion? Send feedback') + '</button></div>';
  }

  function lukis(html) { ov.innerHTML = '<div class="modal km" role="dialog" aria-modal="true" aria-labelledby="km-tajuk" data-i18n-skip data-jenama-skip>' + html + '</div>'; }
  function buka(html, fokus) {
    if (!ov) {
      ov = D.createElement('div'); ov.className = 'modal-overlay'; ov.id = 'km-win'; ov.setAttribute('aria-hidden', 'true'); D.body.appendChild(ov);
      ov.addEventListener('click', klik);
      ov.addEventListener('change', function (ev) { if (ev.target.id === 'km-auto') { tulis(K_AUTO, ev.target.checked ? '1' : '0'); } });
      D.addEventListener('keydown', kunci);
      D.addEventListener('click', function (ev) {                           // maklum balas (js/maklumbalas.js, fasa tangkap) menggantikan tetingkap ini
        if (ov.classList.contains('is-open') && ev.target.closest && ev.target.closest('#km-win [data-maklumbalas]')) { tutup(); W.setTimeout(function () { if (D.querySelector('.modal-overlay.is-open')) { D.body.classList.add('modal-open'); } }, 0); }
      }, true);
    }
    if (!ov.classList.contains('is-open')) { fokusLama = D.activeElement; }
    lukis(html); ov.classList.add('is-open'); ov.setAttribute('aria-hidden', 'false'); D.body.classList.add('modal-open');
    tulis(K_LIHAT, KINI); lencana(); var f = ov.querySelector(fokus); if (f) { f.focus({ preventScroll: true }); }
  }
  function tutup() {
    if (!ov || !ov.classList.contains('is-open')) { return; }
    ov.classList.remove('is-open'); ov.setAttribute('aria-hidden', 'true'); D.body.classList.remove('modal-open');
    if (fokusLama && fokusLama.focus) { try { fokusLama.focus({ preventScroll: true }); } catch (e) { /* abaikan */ } }
  }
  function kunci(ev) {
    if (!ov.classList.contains('is-open')) { return; }
    if (ev.key === 'Escape') { tutup(); return; }
    if (ev.key !== 'Tab') { return; }
    var f = Array.prototype.filter.call(ov.querySelectorAll('button, summary, input'), function (x) { return x.getClientRects().length; }), a = f[0], z = f[f.length - 1];
    if (ev.shiftKey && D.activeElement === a) { ev.preventDefault(); z.focus(); } else if (!ev.shiftKey && D.activeElement === z) { ev.preventDefault(); a.focus(); }
  }
  function klik(ev) {
    if (ev.target === ov) { tutup(); return; }
    var b = ev.target.closest ? ev.target.closest('[data-km]') : null; if (!b) { return; }
    var a = b.getAttribute('data-km');
    if (a === 'tutup') { tutup(); } else if (a === 'penuh') { tapis = 'semua'; bukaPenuh(); }
    else if (a.indexOf('tapis:') === 0) { tapis = a.slice(6); lukis(htmlPenuh()); var t = ov.querySelector('[data-km="' + a + '"]'); if (t) { t.focus(); } }
    else if (a.indexOf('ke:') === 0) { pergi(a.slice(3)); }
  }
  function bukaPenuh() { buka(htmlPenuh(), '.km-tb button'); }
  function bukaRingkas(sejak) { buka(htmlRingkas(sejak), '.km-kk .btn'); }

  function belumBaca() { return nombor(baca(K_LIHAT)) < nombor(KINI); }
  function lencana() { var e = $('km-lencana'); if (e) { e.hidden = !belumBaca(); e.textContent = KINI; } }

  function sibuk() {
    return D.hidden || D.body.classList.contains('modal-open') || D.body.classList.contains('u3-buka') || !!D.querySelector('.modal-overlay.is-open, .tut-kad, .lat-kad, .tut-kodeks.is-open') || !!($('kandungan') && $('kandungan').hidden);
  }
  function mula() {
    var S = W.MyPolitikSave, p = S && S.loadPlayer(), TT = W.MyPolitikTutorial, LT = W.MyPolitikLatihan;
    var bt = $('btn-kemaskini'); if (bt) { bt.addEventListener('click', function () { var x = $('menu-tutup'); if (x) { x.click(); } tapis = 'semua'; bukaPenuh(); }); }
    if (!p || (LT && LT.aktif && LT.aktif())) { lencana(); return; }
    var lihat = baca(K_LIHAT);
    if (!nombor(lihat)) {                                                   // kali pertama ciri ini dimuatkan pada peranti
      if (TT && TT.sudahSelesai && !TT.sudahSelesai(p)) { tulis(K_LIHAT, KINI); lihat = KINI; } else { lihat = ASAS; tulis(K_LIHAT, ASAS); }
    }
    lencana();
    try { if (W.navigator.webdriver && !W.__UJI_KEMASKINI__) { return; } } catch (e) { /* abaikan */ }   // ujian automatik lain tidak terganggu
    if (!belumBaca() || baca(K_AUTO) === '0' || !himpun(lihat).baharu.length) { return; }
    var tenang = 0, n = 0, t = W.setInterval(function () {
      n += 1; tenang = sibuk() ? 0 : tenang + 1;
      if (!belumBaca() || n > 400) { W.clearInterval(t); return; }
      if (tenang >= 2) { W.clearInterval(t); bukaRingkas(lihat); }
    }, 900);
  }
  W.NusaKemasKini = { himpun: himpun, buka: bukaPenuh, bukaRingkas: bukaRingkas, tutup: tutup, KINI: KINI };
  if (D.readyState === 'loading') { D.addEventListener('DOMContentLoaded', mula); } else { mula(); }
})(window);
/* js/muda-ui.js */
;/* ==========================================================================
   Nusa Politik — js/muda-ui.js   (v16.16)
   Kad MUDA: Pemilihan pusat dua peringkat (JKEP memilih Presiden), Sekolah Politik, Blok Progresif. Logik dalam js/muda.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikMuda, S = W.MyPolitikSave; if (!M || !S) { return; }
  var C = M.CONFIG, pilih = { sasaran: 'presiden', janji: [] };                 // pilihan sementara sebelum mengundi
  var esc = W.NusaAsas.esc;
  function UI() { return W.NusaUI || {}; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function sk(x) { return '<span data-i18n-skip>' + x + '</span>'; }
  function baris(a, b, k) { return '<div class="bsm-kv"><span>' + a + '</span><b' + (k ? ' class="' + k + '"' : '') + '>' + b + '</b></div>'; }
  function bar(v) { return '<div class="bsm-bar"><i style="width:' + Math.max(0, Math.min(100, v)) + '%"></i></div>'; }
  function butang(act, tajuk, ap, info, ralat) { return '<button type="button" class="bsm-tg" data-mud="' + act + '"' + (ralat ? ' disabled' : '') + '><span class="bsm-tg__a"><b>' + tajuk + '</b>' + sk(ap + ' AP') + '</span><small>' + info + '</small>' + (ralat ? '<small class="bsm-ral">' + esc(ralat) + '</small>' : '') + '</button>'; }
  function kepala() { return '<div class="bsm-kep"><img class="bsm-log" src="assets/images/logo-muda.png" alt="" width="52" height="52"><div><b>MUDA</b><small>Ikatan Demokratik Malaysia</small><small>Blok Progresif bersama PSM</small></div></div>'; }

  function kadUtama(p) {
    var m = M.keadaan(p); return '<section data-jenama-skip class="card bsm mud">' + kepala() + '<div class="bsm-isi">' + baris('Kekuatan parti', sk(Math.round(m.kekuatan) + ' / 100')) + bar(m.kekuatan) + baris('Struktur', 'Bahagian › Negeri › JKEP') + baris('Sayap', 'Tiada') + baris('Pemilihan', 'Setiap ' + C.KITARAN_TAHUN + ' tahun (' + M.tahunSeterusnya(p, p.tahun) + ')') + '</div></section>';
  }
  function kadPusat(p) {
    var s = M.statusJKEP(p), m = M.keadaan(p), lepas = s.status === 'buka' || s.status === 'selesai', h = '<section data-jenama-skip class="card bsm mud bsm-isi"><h2 class="card__title">Pemilihan pusat</h2>';
    h += '<div class="mud-pk' + (lepas ? ' is-ok' : '') + '"><b>' + (lepas ? '✓ ' : '') + '<span>Peringkat 1</span></b><small>125 perwakilan Bahagian memilih 25 ahli JKEP.</small>' + (lepas ? '<small>Anda ahli JKEP.</small>' : '<small>' + esc(s.sebab) + '</small>') + '</div>';
    h += '<div class="mud-pk"><b>Peringkat 2: JKEP memilih Presiden</b><small>Perlu 13 daripada 25 undi. Beri paling banyak dua janji.</small></div>';
    if (s.status === 'buka') {
      var KP = M.kumpulan(p, pilih.sasaran); pilih.janji = pilih.janji.filter(function (x) { return KP.some(function (k) { return k.id === x && !k.musuh; }); });
      var n = M.anggaran(p, pilih.sasaran, pilih.janji), T = C.SASARAN[pilih.sasaran], kIP = (Number(p.ip) || 0) < T.ip;
      h += '<div class="bsm-ps" role="group" aria-label="Jawatan">' + Object.keys(C.SASARAN).map(function (k) { return '<button type="button" class="btn btn--sm' + (pilih.sasaran === k ? ' is-pilih' : '') + '" aria-pressed="' + (pilih.sasaran === k) + '" data-mud="sasar:' + k + '">' + C.SASARAN[k].nama + '</button>'; }).join('') + '</div>';
      var bulat = ''; for (var i = 0; i < C.JKEP; i++) { bulat += '<i class="' + (i < n ? 'is-isi' : '') + '"></i>'; }
      h += '<div class="mud-undi" aria-hidden="true">' + bulat + '</div>' + baris('Anggaran undi anda', sk(n + ' / ' + C.JKEP), n >= C.MENANG ? 'bsm-naik' : 'bsm-turun');
      KP.forEach(function (k) { var a = pilih.janji.indexOf(k.id) >= 0, penuh = !a && pilih.janji.length >= C.HAD_JANJI; h += '<button type="button" class="bsm-tg' + (a ? ' is-janji' : '') + '" aria-pressed="' + a + '" data-mud="janji:' + k.id + '"' + (k.musuh || penuh ? ' disabled' : '') + '><span class="bsm-tg__a"><b>' + k.nama + '</b><span>' + k.undi + ' undi</span></span><small>' + (k.musuh ? 'Menentang anda: janji lalu tidak ditunaikan' : 'Mahu jawatan ' + k.mahu) + '</small></button>'; });
      h += '<button type="button" class="btn btn--primary mud-undi-btn" data-mud="undi"' + (kIP ? ' disabled' : '') + '>Undi sekarang</button>' + (kIP ? '<small class="bsm-ral">Perlukan ' + T.ip + ' IP (anda ada ' + (Number(p.ip) || 0) + ').</small>' : '') + '<p class="note">Undi sebenar boleh berbeza satu undi daripada anggaran. Janji mesti ditunaikan dalam ' + C.LANTIK.bulan + ' bulan. Jika tidak, kumpulan itu menentang anda dalam JKEP.</p>';
    } else if (s.status === 'selesai') {
      var r = s.rekod; h += '<div class="bsm-ok"><b>' + (r.menang ? 'JKEP memilih anda: ' + C.SASARAN[r.sasaran].nama : 'Anda tidak dipilih: ' + C.SASARAN[r.sasaran].nama) + '</b>' + baris('Undi anda', sk(r.undi + ' / ' + C.JKEP)) + '</div>';
    }
    if (m.hutang.length) { h += '<h3>Janji belum ditunaikan</h3>'; m.hutang.forEach(function (x) { var baki = Math.max(0, x.had - M.kini(p)); h += butang('tunai:' + x.k, 'Lantik ' + x.jawatan, C.LANTIK.ap, (baki ? 'Tempoh tinggal ' + baki + ' bulan' : 'Bulan terakhir'), (Number(p.ap) || 0) < C.LANTIK.ap ? 'AP tidak mencukupi.' : ''); }); }
    return h + '</section>';
  }
  function kadKhas(p) {
    var h = '<section data-jenama-skip class="card bsm mud bsm-isi"><h2 class="card__title">Tindakan khas</h2>';
    h += butang('sekolah', '🎓 Sekolah Politik', C.SEKOLAH.ap, 'Kekuatan +' + C.SEKOLAH.kekuatan + ', Sokongan Belia +' + C.BELIA.naik + '. Sekali sebulan', M.semakSekolah(p));
    h += butang('blok', '🤝 Bahagi kerusi Blok Progresif', C.BLOK.ap, 'PSM tidak bertanding di kerusi anda dalam PRU: undi +' + C.BLOK.ofset, M.semakBlok(p));
    var k = M.semakKosong(p); if (k !== 'Anda sudah memegang jawatan.') { h += butang('kosong', '🪑 Isi kekosongan AJK Bahagian', C.KOSONG.ap, 'Lantikan di luar musim pemilihan, perlu ' + C.KOSONG.ip + ' IP', k); }
    return h + '</section>';
  }
  function kadTindakan(p) { return M.adalah(p) ? '<div class="bsm-kump">' + kadUtama(p) + kadPusat(p) + kadKhas(p) + '</div>' : ''; }
  function kad(p) {
    if (!M.adalah(p)) { return ''; } var m = M.keadaan(p), b = M.ofsetBandar(p), y = M.ofsetBelia(p), bl = M.blokSah(p);
    return '<section data-jenama-skip class="card bsm mud">' + kepala() + '<div class="bsm-isi">' + baris('Kekuatan parti', sk(Math.round(m.kekuatan) + ' / 100')) + bar(m.kekuatan) + baris('Undi parti dianggarkan', sk(M.undiParti(p) + '%')) + baris('Sokongan Belia', sk(Math.round(m.belia) + ' / 100')) +
      baris('Undi Belia', sk(tanda(y)), y ? 'bsm-naik' : '') + baris(b >= 0 ? 'Kawasan bandar' : 'Kawasan luar bandar', sk(tanda(b)), b >= 0 ? 'bsm-naik' : 'bsm-turun') + baris('Blok Progresif', bl ? sk('+' + C.BLOK.ofset) : 'Belum', bl ? 'bsm-naik' : 'bsm-turun') +
      '<p class="note">Kekuatan naik melalui Sekolah Politik dan kemenangan kerusi. Undian JKEP dan tindakan khas ada di Tindakan › Parti.</p><p class="note">⚠️ Kumpulan JKEP, takwim dan semua angka ialah andaian permainan. Watak NPC fiksyen.</p></div></section>';
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-mud]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-mud').split(':'), r = null;
    if (a[0] === 'sasar') { pilih.sasaran = a[1]; } else if (a[0] === 'janji') { var i = pilih.janji.indexOf(a[1]); if (i >= 0) { pilih.janji.splice(i, 1); } else { pilih.janji.push(a[1]); } }
    else { r = a[0] === 'sekolah' ? M.sekolah() : a[0] === 'blok' ? M.bahagiKerusi() : a[0] === 'kosong' ? M.isiKosong() : a[0] === 'tunai' ? M.tunai(a[1]) : a[0] === 'undi' ? M.undiJKEP(pilih.sasaran, pilih.janji) : null; if (!r) { return; } if (a[0] === 'undi' && r.ok) { pilih = { sasaran: 'presiden', janji: [] }; } }
    if (r && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.menang === false ? 'info' : 'ok') : 'ralat'); } if (UI().render) { UI().render(); }
  });
  /** v17.28 (baris 409): pemilihan Presiden, Timbalan dan Naib Presiden juga dipaparkan di tab Pemilihan. */
  function kadPemilihan(p) { try { return M.adalah(p) ? kadPusat(p).replace('<h2 class="card__title">Pemilihan pusat</h2>', '<h2 class="card__title">Pemilihan Presiden, Timbalan dan Naib Presiden</h2>') : ''; } catch (e) { return ''; } }
  W.MyPolitikMudaUI = { kad: kad, kadTindakan: kadTindakan, kadPemilihan: kadPemilihan };
})(window);
/* js/bersama-ui.js */
;/* ==========================================================================
   Nusa Politik — js/bersama-ui.js   (v16.15)
   Kad BERSAMA: aplikasi Kancil (tugasan bulanan, laluan pangkat, penilaian calon). Logik dalam js/bersama.js.
   Tindakan › Parti: kad penuh. Profil › Parti: ringkasan parti dan anggaran undi.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikBersama, S = W.MyPolitikSave; if (!M || !S) { return; }
  var esc = W.NusaAsas.esc;
  function n0(n) { return Math.round(Number(n) || 0).toLocaleString('en'); }
  function UI() { return W.NusaUI || {}; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function bar(v, m, kelas) { return '<div class="bsm-bar' + (kelas ? ' ' + kelas : '') + '"><i style="width:' + Math.max(0, Math.min(100, v / m * 100)) + '%"></i></div>'; }
  function baris(a, b, k) { return '<div class="bsm-kv"><span>' + a + '</span><b' + (k ? ' class="' + k + '"' : '') + '>' + b + '</b></div>'; }
  function kepala(tajuk, k1, k2) { return '<div class="bsm-kep"><img class="bsm-log" src="assets/images/logo-bersama.png" alt="" width="52" height="52"><div><b>' + tajuk + '</b><small>' + k1 + '</small><small>' + k2 + '</small></div></div>'; }
  function butang(act, tajuk, ap, info, ralat) { return '<button type="button" class="bsm-tg" data-bsm="' + act + '"' + (ralat ? ' disabled' : '') + '><span class="bsm-tg__a"><b>' + tajuk + '</b><span data-i18n-skip>' + ap + ' AP</span></span><small>' + info + '</small>' + (ralat ? '<small class="bsm-ral">' + esc(ralat) + '</small>' : '') + '</button>'; }

  function kadMata(p, m, i) {
    var T = M.CONFIG.TANGGA, nx = T[i + 1], had = nx ? nx.mata : M.CONFIG.PUSAT, h = '<section data-jenama-skip class="card bsm">' + kepala('BERSAMA', 'Parti Bersama Malaysia', 'Bertanding solo, tanpa gabungan') + '<div class="bsm-isi">';
    h += baris('Mata Kancil', '<span data-i18n-skip>' + n0(m.mata) + ' / ' + n0(had) + '</span>') + bar(m.mata, had);
    h += '<p class="note"><span>Pangkat sekarang:</span> <b>' + T[i].nama + '</b>. <span>Seterusnya:</span> <span>' + (nx ? nx.nama : 'Majlis Pimpinan') + '</span>.</p>';
    return h + '</div></section>';
  }
  function kadTugas(p) {
    var h = '<section data-jenama-skip class="card bsm bsm-isi"><h2 class="card__title">📱 Tugasan bulan ini</h2>' + baris('AP tinggal', '<span data-i18n-skip>' + n0(p.ap) + '</span>');
    M.CONFIG.TUGAS.forEach(function (t) { h += butang('tugas:' + t.id, t.nama, t.ap, '<span>Mata Kancil +' + M.mataTugas(p, t) + '</span>' + (t.kekuatan ? ' · <span>Kekuatan parti +' + t.kekuatan + '</span>' : '') + (t.myr ? ' · <span data-i18n-skip>RM ' + n0(t.myr) + '</span>' : ''), M.semakTugas(p, t.id)); });
    return h + '</section>';
  }
  function kadTangga(p, m, i) {
    var T = M.CONFIG.TANGGA, pusat = (p.jawatanList || []).filter(function (j) { return j.peringkat === 'pusat'; }), pres = pusat.some(function (j) { return j.kod === 'presiden'; }), P = M.CONFIG.PASUKAN;
    var L = [['Ahli', 'Daftar melalui aplikasi'], ['Sukarelawan', T[1].mata + ' mata'], ['Pasukan Tugas', T[2].mata + ' mata. Pilih pasukan Data, Dasar atau Kempen'], ['Bakal Calon', T[3].mata + ' mata dan lulus penilaian'], ['Majlis Pimpinan', n0(M.CONFIG.PUSAT) + ' mata dan undi digital semua ahli'], ['Presiden', 'Undi digital semua ahli, setiap ' + M.CONFIG.KITARAN_TAHUN + ' tahun']];
    var kini = pres ? 5 : pusat.length ? 4 : i, h = '<section data-jenama-skip class="card bsm bsm-isi"><h2 class="card__title">Laluan pangkat</h2><ol class="bsm-tangga">';
    L.forEach(function (x, j) {
      h += '<li class="' + (j < kini ? 'is-ok' : j === kini ? 'is-kini' : '') + '"><span class="bsm-no" aria-hidden="true">' + (j < kini ? '✓' : j + 1) + '</span><div><b>' + x[0] + '</b><small>' + x[1] + '</small>';
      if (j === 2 && i >= 2) { h += '<div class="bsm-ps" role="group" aria-label="Pasukan">' + Object.keys(P).map(function (k) { return '<button type="button" class="btn btn--sm' + (m.pasukan === k ? ' is-pilih' : '') + '" aria-pressed="' + (m.pasukan === k) + '" data-bsm="pasukan:' + k + '">' + P[k] + '</button>'; }).join('') + '</div>'; }
      h += '</div></li>';
    });
    return h + '</ol><p class="note">Tiada mesyuarat cawangan dan bahagian. Slot itu diganti tugasan aplikasi.</p></section>';
  }
  function kadNilai(p) {
    var z = M.penilaian(p), rt = M.semakTemuduga(p), T = M.CONFIG.TEMUDUGA, C = M.CONFIG.CALON, h = '<section data-jenama-skip class="card bsm">' + kepala('Penilaian calon', '<span>Kerusi:</span> <span data-i18n-skip>' + esc(p.bahagian || '-') + '</span>', 'Pusat memilih calon ikut markah') + '<div class="bsm-isi">';
    z.baris.forEach(function (b) { h += baris(b[0], '<span data-i18n-skip>' + b[1] + ' / ' + b[2] + '</span>'); });
    h += baris('Jumlah', '<span data-i18n-skip>' + z.jumlah + ' / 100</span>') + bar(z.jumlah, 100, 'is-nilai') + '<p class="note">Lulus pada ' + C.lulus + '. Markah ' + C.tinggi + ' ke atas memberi undi +' + C.ofsetTinggi + '.</p>';
    h += z.lulus ? '<div class="bsm-ok"><b>✓ Anda layak menjadi calon</b><small>Mohon pencalonan semasa musim pilihan raya. Pencalonan pasti diterima.</small></div>' : '';
    h += butang('temuduga', z.temuduga ? 'Ulang temu duga dasar' : 'Hadiri temu duga dasar', T.ap, z.temuduga ? 'Markah terbaik disimpan.' : 'Markah ' + T.min + ' hingga ' + T.maks + ' daripada 20', rt);
    return h + '</div></section>';
  }
  function kadTindakan(p) {
    if (!M.adalah(p)) { return ''; } var m = M.keadaan(p), i = M.pangkat(m.mata);
    return '<div class="bsm-kump">' + kadMata(p, m, i) + kadTugas(p) + kadTangga(p, m, i) + (i >= 3 ? kadNilai(p) : '') + '</div>';
  }
  function kad(p) {
    if (!M.adalah(p)) { return ''; } var k = M.kekuatan(p), kw = M.kawasan(p).parlimen, b = M.ofsetBandar(p), rp = M.ringkasPusat(p), th = M.tahunSeterusnya(p, p.tahun);
    var h = '<section data-jenama-skip class="card bsm">' + kepala('BERSAMA', 'Parti Bersama Malaysia', 'Bertanding solo, tanpa gabungan') + '<div class="bsm-isi">' + baris('Kekuatan parti', '<span data-i18n-skip>' + Math.round(k) + ' / 100</span>') + bar(k, 100);
    h += baris('Undi parti dianggarkan', '<span data-i18n-skip>' + M.undiParti(p) + '%</span>') + (kw ? baris(b >= 0 ? 'Kawasan bandar' : 'Kawasan luar bandar', '<span data-i18n-skip>' + tanda(b) + '</span>', b >= 0 ? 'bsm-naik' : 'bsm-turun') : '');
    h += baris('Undi Belia', '<span data-i18n-skip>+' + M.CONFIG.OFSET.belia + '</span>', 'bsm-naik') + baris('Pakatan kerusi', 'Tiada', 'bsm-turun') + baris('Undi digital seterusnya', '<span data-i18n-skip>' + th + '</span>') + baris('Ahli dijangka mengundi', '<span data-i18n-skip>' + n0(rp.pengundi) + '</span>');
    return h + '<p class="note">Kekuatan naik melalui Jelajah trak kancil dan kemenangan kerusi. Tugasan, pangkat dan penilaian calon ada di Tindakan › Parti.</p><p class="note">⚠️ Mata, pangkat dan peraturan pemilihan ialah andaian permainan. Watak NPC fiksyen.</p></div></section>';
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-bsm]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-bsm').split(':'), r = a[0] === 'tugas' ? M.buatTugas(a[1]) : a[0] === 'pasukan' ? M.pilihPasukan(a[1]) : a[0] === 'temuduga' ? M.temuduga() : null; if (!r) { return; }
    if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (UI().render) { UI().render(); }
  });
  W.MyPolitikBersamaUI = { kad: kad, kadTindakan: kadTindakan };
})(window);
/* js/psm-ui.js */
;/* ==========================================================================
   Nusa Politik — js/psm-ui.js   (v14.96)
   Kad "✊ PSM: Parti Kecil" di tab Profil (logik dalam js/psm.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPSM, S = W.MyPolitikSave;
  if (!M || !S) { return; }
  var esc = W.NusaAsas.esc;
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function UI() { return W.NusaUI || {}; }
  function btn(id, teks, t, kelas) { return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + '" data-psm="' + id + '"' + (t && t.boleh === false ? ' disabled' : '') + '>' + esc(teks) + '</button>'; }
  function act(tajuk, info, t, b) { return '<div class="prkl-act"><div><b>' + tajuk + '</b><small>' + esc(info) + '</small>' + (t && !t.boleh && t.sebab && !t.sudah ? '<small class="jm-amaran">' + esc(t.sebab) + '</small>' : '') + '</div>' + b + '</div>'; }
  function kad(p) {
    try {
      if (!M.adalah(p)) { return ''; }
      var C = M.CONFIG, k = M.keadaan(p), kw = M.kawasan(p), h = '<section class="card bj-kad psm-kad">';
      h += '<div class="bj-ban"><img src="assets/images/logo-psm.png" alt="" width="40" height="40"><div><b>✊ PSM: Parti Kecil</b><small>Tanpa gabungan (Lain-lain) · undi parti ±' + k.undi + '%</small></div></div>';
      if (kw.parlimen) { h += '<p class="note">Kawasan <span data-i18n-skip>' + esc(kw.parlimen.n) + '</span> · India ' + kw.parlimen.i + '% · anggaran ' + Number(kw.parlimen.a || 0).toLocaleString('en') + ' ahli dalam ' + kw.parlimen.b + ' Cawangan.</p>'; }
      h += '<div class="jm-meter__t"><span>Kekuatan Parti</span><b>' + Math.round(k.kekuatan) + '/100</b></div><div class="prkl-bar bj-bar psm-bar"><i style="width:' + Math.round(k.kekuatan) + '%"></i></div>';
      h += '<small class="note">Naik melalui Kempen isu rakyat, Khidmat rakyat dan kemenangan kerusi. Menentukan undi parti (' + C.KEKUATAN.undiMin + '% hingga ' + C.KEKUATAN.undiMaks + '%) dan kekuatan calon PSM (ofset undi kerusi ' + (k.ofset > 0 ? '+' : '') + k.ofset + ').</small>';
      h += '<h3 style="margin:10px 0 4px">📋 Tindakan</h3>';
      h += act('✊ Kempen isu rakyat', C.DAKWAH.ap + ' AP · ' + rm(C.DAKWAH.myr) + ' · sekali sebulan · Kekuatan +' + C.DAKWAH.kekuatan + ', sokongan akar umbi +' + C.DAKWAH.akarUmbi, k.dakwah,
        '<span class="pbg-3 psm-isu">' + Object.keys(C.ISU).map(function (i) { return btn('isu:' + i, C.ISU[i], k.dakwah); }).join('') + '</span>');
      h += act('🩺 Khidmat rakyat percuma', C.KHIDMAT.ap + ' AP · sekali sebulan · Reputasi +' + C.KHIDMAT.reputasi + ' · kerusi pengundi India ≥ ' + C.KHIDMAT.india + '%: Kekuatan +' + C.KHIDMAT.kekuatan, k.khidmat, btn('khidmat', 'Mula', k.khidmat));
      var pk = k.pakatan;
      if (pk) {
        h += act('🤝 Pakatan pilihan raya', pk.gab === 'KETIGA' ? 'Kuasa Ketiga: ofset undi +' + C.OFSET.ketiga + ' di semua kerusi PSM.' : pk.jaya ? 'Berjaya: ' + pk.gab + ' tidak meletak calon di ' + pk.kerusi + ' kerusi PSM.' : pk.kongres === false && pk.peluang ? 'Ditolak Kongres Nasional. PSM bertanding solo.' : 'Gagal: ' + pk.gab + ' menolak. PSM bertanding solo.', null, '');
      } else {
        h += act('🤝 Pakatan pilihan raya', C.PAKATAN.bulanSebelum + ' bulan sebelum PRU · runding dengan PH atau PN untuk 1-3 kerusi tanpa pertembungan · peluang ' + k.peluangPakatan + '% · Kongres Nasional meluluskan ' + Math.round(C.PAKATAN.kongres * 100) + '%. Atau Kuasa Ketiga: ofset undi +' + C.OFSET.ketiga + '.', k.statusPakatan,
          '<span class="pbg-3">' + btn('pakatan:PH', 'PH', k.statusPakatan) + btn('pakatan:PN', 'PN', k.statusPakatan) + btn('pakatan:KETIGA', '✊ Kuasa Ketiga', k.statusPakatan) + '</span>');
      }
      h += act('🗳️ PRU solo', 'Tanpa pakatan, calon PSM boleh bertanding di mana-mana kerusi Semenanjung tetapi sukar menang. Kerusi pengundi India ≥ ' + C.OFSET.indiaMin + '%: ofset +' + C.OFSET.india + '.', null, '');
      var pn = k.penentu, sp = k.statusPenentu;
      if (pn && pn.pru && sp.sudah) { h += act('⚖️ Penentu kerajaan', pn.jaya ? 'Sokongan kepada ' + pn.gab + ' diterima: anda Timbalan Menteri.' : 'Sokongan kepada ' + pn.gab + ' ditolak.', null, ''); }
      else {
        h += act('⚖️ Penentu kerajaan', 'Ahli Parlimen PSM, ' + C.PENENTU.bulan + ' bulan selepas PRU · tawar sokongan kepada BN, PN atau PH untuk jawatan Timbalan Menteri · peluang ' + k.peluangPenentu + '%', sp,
          '<span class="pbg-3">' + btn('sokong:BN', 'BN', sp) + btn('sokong:PN', 'PN', sp) + btn('sokong:PH', 'PH', sp) + '</span>');
      }
      h += '<p class="note">⚠️ Struktur, takwim dan angka PSM ialah andaian permainan. Watak NPC fiksyen.</p>';
      return h + '</section>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-psm]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-psm'), r = null;
    if (a.indexOf('isu:') === 0) { r = M.dakwah(a.slice(4)); }
    else if (a === 'khidmat') { r = M.khidmat(); }
    else if (a.indexOf('pakatan:') === 0) { r = M.runding(a.slice(8)); }
    else if (a.indexOf('sokong:') === 0) { r = M.sokong(a.slice(7)); }
    if (!r) { return; }
    if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); }
    if (UI().render) { UI().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.psm-logo{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:8px;background:#c8102e;color:#fff;font-weight:900;font-size:.8rem;letter-spacing:.5px}' +
    '.psm-bar i{background:#c8102e}.psm-isu{flex-wrap:wrap}';
  W.document.head.appendChild(st);
  W.MyPolitikPSMUI = { kad: kad };
})(window);
/* js/grs-data.js */
;/* Dijana oleh tools/build-grs.js. Jangan sunting dengan tangan. Kerusi Sabah (+ Labuan) dan, bagi setiap parti GRS, kawasan operasi (ops), anggaran ahli / Cawangan setiap Bahagian (kaw), kuota Parlimen (qPL) dan kuota DUN (qDUN) dalam GRS (andaian permainan). */
(function (r) { var d = {"parlimen":{"P.167":{"n":"Kudat","m":94.1,"c":5.4,"ng":"12"},"P.168":{"n":"Kota Marudu","m":97.6,"c":2,"ng":"12"},"P.169":{"n":"Kota Belud","m":97.8,"c":1.7,"ng":"12"},"P.170":{"n":"Tuaran","m":96.8,"c":2.4,"ng":"12"},"P.171":{"n":"Sepanggar","m":85.6,"c":12.8,"ng":"12"},"P.172":{"n":"Kota Kinabalu","m":62.2,"c":36.4,"ng":"12"},"P.173":{"n":"Putatan","m":91.5,"c":6.8,"ng":"12"},"P.174":{"n":"Penampang","m":74.7,"c":23.7,"ng":"12"},"P.175":{"n":"Papar","m":94.4,"c":4.7,"ng":"12"},"P.176":{"n":"Kimanis","m":97.9,"c":1.6,"ng":"12"},"P.177":{"n":"Beaufort","m":94.4,"c":4.5,"ng":"12"},"P.178":{"n":"Sipitang","m":95.4,"c":3.9,"ng":"12"},"P.179":{"n":"Ranau","m":98.6,"c":0.9,"ng":"12"},"P.180":{"n":"Keningau","m":93.1,"c":5.8,"ng":"12"},"P.181":{"n":"Tenom","m":96,"c":3.5,"ng":"12"},"P.182":{"n":"Pensiangan","m":98.6,"c":1,"ng":"12"},"P.183":{"n":"Beluran","m":97.6,"c":0.6,"ng":"12"},"P.184":{"n":"Libaran","m":86.7,"c":11,"ng":"12"},"P.185":{"n":"Batu Sapi","m":75.9,"c":22.1,"ng":"12"},"P.186":{"n":"Sandakan","m":73.1,"c":25,"ng":"12"},"P.187":{"n":"Kinabatangan","m":95,"c":0.7,"ng":"12"},"P.188":{"n":"Lahad Datu","m":90.1,"c":5.9,"ng":"12"},"P.189":{"n":"Semporna","m":98,"c":1,"ng":"12"},"P.190":{"n":"Tawau","m":77.9,"c":17.2,"ng":"12"},"P.191":{"n":"Kalabakan","m":88.8,"c":8.4,"ng":"12"},"P.166":{"n":"Labuan","m":86.2,"c":11.7,"ng":"15"}},"dun":{"12_N.01":{"n":"Banggi","m":98.8,"c":0,"p":"P.167"},"12_N.02":{"n":"Bengkoka","m":98.9,"c":1,"p":"P.167"},"12_N.03":{"n":"Pitas","m":98.7,"c":0.6,"p":"P.167"},"12_N.04":{"n":"Tanjong Kapor","m":89.3,"c":10.3,"p":"P.167"},"12_N.05":{"n":"Matunggong","m":98.4,"c":1.4,"p":"P.168"},"12_N.06":{"n":"Bandau","m":97,"c":2.4,"p":"P.168"},"12_N.07":{"n":"Tandek","m":97.4,"c":2.1,"p":"P.168"},"12_N.08":{"n":"Pintasan","m":98.2,"c":1.2,"p":"P.169"},"12_N.09":{"n":"Tempasuk","m":99,"c":0.6,"p":"P.169"},"12_N.10":{"n":"Usukan","m":95.5,"c":4,"p":"P.169"},"12_N.11":{"n":"Kadamaian","m":99.1,"c":0.5,"p":"P.169"},"12_N.12":{"n":"Sulaman","m":97,"c":2,"p":"P.170"},"12_N.13":{"n":"Pantai Dalit","m":96.6,"c":2.7,"p":"P.170"},"12_N.14":{"n":"Tamparuli","m":95.8,"c":3.1,"p":"P.170"},"12_N.15":{"n":"Kiulu","m":99.3,"c":0.6,"p":"P.170"},"12_N.16":{"n":"Karambunai","m":92.2,"c":6.1,"p":"P.171"},"12_N.17":{"n":"Darau","m":85.1,"c":13.2,"p":"P.171"},"12_N.18":{"n":"Inanam","m":76.9,"c":21.8,"p":"P.171"},"12_N.19":{"n":"Likas","m":67.5,"c":30.5,"p":"P.172"},"12_N.20":{"n":"Api-Api","m":80.2,"c":19.3,"p":"P.172"},"12_N.21":{"n":"Luyang","m":53.3,"c":45.4,"p":"P.172"},"12_N.22":{"n":"Tanjong Aru","m":90.5,"c":8.3,"p":"P.173"},"12_N.23":{"n":"Petagas","m":92.7,"c":5.7,"p":"P.173"},"12_N.24":{"n":"Tanjung Keramat","m":91,"c":6.9,"p":"P.173"},"12_N.25":{"n":"Kapayan","m":68.2,"c":30,"p":"P.174"},"12_N.26":{"n":"Moyog","m":89.3,"c":9.6,"p":"P.174"},"12_N.27":{"n":"Limbahau","m":93.8,"c":5.6,"p":"P.175"},"12_N.28":{"n":"Kawang","m":95.5,"c":3.4,"p":"P.175"},"12_N.29":{"n":"Pantai Manis","m":92.8,"c":6.2,"p":"P.175"},"12_N.30":{"n":"Bongawan","m":98.8,"c":0.8,"p":"P.176"},"12_N.31":{"n":"Membakut","m":96.4,"c":2.8,"p":"P.176"},"12_N.32":{"n":"Klias","m":91.3,"c":7.4,"p":"P.177"},"12_N.33":{"n":"Kuala Penyu","m":98,"c":1.2,"p":"P.177"},"12_N.34":{"n":"Lumadan","m":92.6,"c":6.7,"p":"P.178"},"12_N.35":{"n":"Sindumin","m":97.7,"c":1.7,"p":"P.178"},"12_N.36":{"n":"Kundasang","m":98.8,"c":0.8,"p":"P.179"},"12_N.37":{"n":"Karanaan","m":97.8,"c":1.9,"p":"P.179"},"12_N.38":{"n":"Paginatan","m":99,"c":0.6,"p":"P.179"},"12_N.39":{"n":"Tambunan","m":99.2,"c":0.6,"p":"P.180"},"12_N.40":{"n":"Bingkor","m":95.9,"c":3.3,"p":"P.180"},"12_N.41":{"n":"Liawan","m":87.4,"c":10.9,"p":"P.180"},"12_N.42":{"n":"Melalap","m":94.3,"c":5.2,"p":"P.181"},"12_N.43":{"n":"Kemabong","m":97.7,"c":1.8,"p":"P.181"},"12_N.44":{"n":"Tulid","m":98.8,"c":1,"p":"P.182"},"12_N.45":{"n":"Sook","m":97.5,"c":1.8,"p":"P.182"},"12_N.46":{"n":"Nabawan","m":99.6,"c":0.3,"p":"P.182"},"12_N.47":{"n":"Telupid","m":96.5,"c":0.7,"p":"P.183"},"12_N.48":{"n":"Sugut","m":97.8,"c":0.6,"p":"P.183"},"12_N.49":{"n":"Labuk","m":98.5,"c":0.5,"p":"P.183"},"12_N.50":{"n":"Gum-Gum","m":88.2,"c":9.9,"p":"P.184"},"12_N.51":{"n":"Sungai Manila","m":88.6,"c":8.7,"p":"P.184"},"12_N.52":{"n":"Sungai Sibuga","m":85.3,"c":12.3,"p":"P.184"},"12_N.53":{"n":"Sekong","m":71.9,"c":26.2,"p":"P.185"},"12_N.54":{"n":"Karamunting","m":88.3,"c":9.2,"p":"P.185"},"12_N.55":{"n":"Elopura","m":71,"c":27.3,"p":"P.186"},"12_N.56":{"n":"Tanjong Papat","m":85.5,"c":11.7,"p":"P.186"},"12_N.57":{"n":"Kuamut","m":98.8,"c":0.8,"p":"P.187"},"12_N.58":{"n":"Lamag","m":92.4,"c":0.6,"p":"P.187"},"12_N.59":{"n":"Sukau","m":93.6,"c":0.6,"p":"P.187"},"12_N.60":{"n":"Tungku","m":95.8,"c":0.8,"p":"P.188"},"12_N.61":{"n":"Segama","m":84.5,"c":11.4,"p":"P.188"},"12_N.62":{"n":"Silam","m":93.2,"c":5,"p":"P.188"},"12_N.63":{"n":"Kunak","m":92,"c":1.8,"p":"P.188"},"12_N.64":{"n":"Sulabayan","m":99.4,"c":0.1,"p":"P.189"},"12_N.65":{"n":"Senallang","m":97.6,"c":1.5,"p":"P.189"},"12_N.66":{"n":"Bugaya","m":97.7,"c":0.9,"p":"P.189"},"12_N.67":{"n":"Balung","m":89,"c":6.3,"p":"P.190"},"12_N.68":{"n":"Apas","m":89.5,"c":5.9,"p":"P.190"},"12_N.69":{"n":"Sri Tanjong","m":53.3,"c":41.4,"p":"P.190"},"12_N.70":{"n":"Kukusan","m":78,"c":17.9,"p":"P.191"},"12_N.71":{"n":"Tanjung Batu","m":96,"c":2.1,"p":"P.191"},"12_N.72":{"n":"Merotai","m":85.1,"c":11.5,"p":"P.191"},"12_N.73":{"n":"Sebatik","m":98.1,"c":0.4,"p":"P.191"}},"parti":{"GAGASAN":{"ops":["P.166","P.167","P.168","P.169","P.170","P.171","P.172","P.173","P.174","P.175","P.176","P.177","P.178","P.179","P.180","P.181","P.182","P.183","P.184","P.185","P.186","P.187","P.188","P.189","P.190","P.191"],"kaw":{"P.166":{"a":15003,"b":17},"P.167":{"a":25039,"b":49},"P.168":{"a":27187,"b":57},"P.169":{"a":26408,"b":44},"P.170":{"a":28088,"b":40},"P.171":{"a":36727,"b":26},"P.172":{"a":22650,"b":22},"P.173":{"a":21167,"b":17},"P.174":{"a":24689,"b":20},"P.175":{"a":20344,"b":20},"P.176":{"a":13461,"b":19},"P.177":{"a":14079,"b":24},"P.178":{"a":15068,"b":30},"P.179":{"a":22230,"b":52},"P.180":{"a":29526,"b":37},"P.181":{"a":14071,"b":22},"P.182":{"a":19021,"b":36},"P.183":{"a":15210,"b":37},"P.184":{"a":23988,"b":25},"P.185":{"a":14608,"b":13},"P.186":{"a":17300,"b":17},"P.187":{"a":15373,"b":27},"P.188":{"a":33989,"b":31},"P.189":{"a":24608,"b":32},"P.190":{"a":29012,"b":23},"P.191":{"a":27050,"b":21}},"qPL":["P.169","P.171","P.173","P.176","P.178","P.183","P.184","P.188"],"qDUN":["12_N.01","12_N.02","12_N.03","12_N.04","12_N.05","12_N.06","12_N.07","12_N.08","12_N.09","12_N.10","12_N.11","12_N.12","12_N.13","12_N.14","12_N.15","12_N.16","12_N.17","12_N.18","12_N.19","12_N.54","12_N.55","12_N.56","12_N.57","12_N.60","12_N.61","12_N.62","12_N.63","12_N.64","12_N.65","12_N.66","12_N.67","12_N.68","12_N.69","12_N.70","12_N.71","12_N.72","12_N.73"],"ahli":575896},"PBS":{"ops":["P.167","P.168","P.170","P.174","P.175","P.179","P.180","P.181","P.182","P.183"],"kaw":{"P.167":{"a":60487,"b":49},"P.168":{"a":69129,"b":57},"P.170":{"a":65380,"b":40},"P.174":{"a":39484,"b":20},"P.175":{"a":44718,"b":20},"P.179":{"a":53614,"b":52},"P.180":{"a":70048,"b":37},"P.181":{"a":34831,"b":22},"P.182":{"a":42811,"b":36},"P.183":{"a":38743,"b":37}},"qPL":["P.170","P.179"],"qDUN":["12_N.01","12_N.02","12_N.03","12_N.04","12_N.05","12_N.06","12_N.07","12_N.14","12_N.15","12_N.48","12_N.49"],"ahli":519245},"UPKO":{"ops":["P.168","P.170","P.173","P.174","P.179","P.180","P.181","P.182","P.183","P.187"],"kaw":{"P.168":{"a":12493,"b":57},"P.170":{"a":12906,"b":40},"P.173":{"a":9784,"b":17},"P.174":{"a":11739,"b":20},"P.179":{"a":10215,"b":52},"P.180":{"a":13566,"b":37},"P.181":{"a":6467,"b":22},"P.182":{"a":8781,"b":36},"P.183":{"a":6990,"b":37},"P.187":{"a":7063,"b":27}},"qPL":["P.174"],"qDUN":["12_N.22","12_N.23","12_N.24","12_N.25","12_N.26","12_N.57","12_N.58","12_N.59"],"ahli":100004},"LDP":{"ops":["P.172","P.174","P.185","P.186","P.190"],"kaw":{"P.172":{"a":4127,"b":22},"P.174":{"a":4663,"b":20},"P.185":{"a":2725,"b":13},"P.186":{"a":3199,"b":17},"P.190":{"a":5291,"b":23}},"qPL":[],"qDUN":[],"ahli":20005},"PHRS":{"ops":["P.188","P.189","P.190","P.191"],"kaw":{"P.188":{"a":18781,"b":31},"P.189":{"a":13562,"b":32},"P.190":{"a":15992,"b":23},"P.191":{"a":15663,"b":21}},"qPL":[],"qDUN":[],"ahli":63998},"PCS":{"ops":["P.175","P.176","P.177","P.178"],"kaw":{"P.175":{"a":4848,"b":20},"P.176":{"a":3208,"b":19},"P.177":{"a":3354,"b":24},"P.178":{"a":3589,"b":30}},"qPL":[],"qDUN":[],"ahli":14999}}}; if (typeof module === 'object' && module.exports) { module.exports = d; } r.MyPolitikGRSData = d; })(typeof globalThis !== 'undefined' ? globalThis : this);
