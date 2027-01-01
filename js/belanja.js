/* ==========================================================================
   Nusa Politik — js/belanja.js   (v17.35)
   Baris 238 (mockup v17-belanja-besar dipersetujui): belanja besar daripada Dana peribadi dan tahap ancaman keselamatan.
     Belanja baik dan belanja mewah: setiap pilihan sekali setiap 6 bulan. Mewah melebihi pendapatan rasmi setahun = Risiko SPRM naik.
     Ancaman 0-100 bergerak ke sasaran (jawatan, krisis, persepsi, populariti). 60 ke atas tanpa pengawal: Stress +3 sebulan.
     Pengawal KDN: mohon 1 AP, diluluskan bulan depan, 12 bulan. Kamera dan pagar: kekal.
   State p.blj = { guna:{id:idx}, mewah:[[idx,rm]], ancam, kdn:{ mohon, tamat }, kamera }.
   ANDAIAN: semua angka rekaan. Tiada serangan atau keganasan digambarkan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikBelanja = api;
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
  var CONFIG = {
    JEDA: 6,
    BAIK: { biasiswa: { ikon: '🎓', nama: 'Tabung biasiswa kawasan', rm: 80000, akar: 4, reputasi: 2 }, dialisis: { ikon: '🏥', nama: 'Mesin dialisis klinik', rm: 150000, reputasi: 4 }, rumah: { ikon: '🛖', nama: 'Baiki 10 rumah usang', rm: 120000, akar: 6 }, pasukan: { ikon: '⚽', nama: 'Taja pasukan kampung', rm: 30000, akar: 2 } },
    MEWAH: { kapal: { ikon: '🛥️', nama: 'Percutian kapal persiaran', rm: 60000, stress: -15, imej: 3 }, majlis: { ikon: '🎉', nama: 'Majlis hari jadi besar', rm: 90000, perwakilan: 3, imej: 4 }, jam: { ikon: '⌚', nama: 'Koleksi jam mewah', rm: 200000, stress: -5, imej: 2, sprm: 4 } },
    SPRM: 5, PATUT: 60000, ANCAM: { tinggi: 60, langkah: 5, stress: 3, kdn: 30, kamera: 15, bulan: 12 }, KDN_AP: 1, KAMERA: 40000
  };
  function X(p) { var x = p && p.blj && typeof p.blj === 'object' ? salin(p.blj) : {}; x.guna = x.guna || {}; x.mewah = Array.isArray(x.mewah) ? x.mewah : []; x.ancam = typeof x.ancam === 'number' ? x.ancam : 15; return x; }
  function kos(p, n) { return S().kosSebenar ? S().kosSebenar(p, n) : n; }
  function cari(id) { return CONFIG.BAIK[id] ? [CONFIG.BAIK[id], 'baik'] : CONFIG.MEWAH[id] ? [CONFIG.MEWAH[id], 'mewah'] : null; }
  function simpan(x, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: Object.assign({ blj: x }, patch || {}), log: log ? { tindakan: 'belanja', nama: log, peringkat: 'ahli' } : undefined }); }
  function semak(p, id) { var c = cari(id), x = X(p), b; if (!c || !p || p.tamat) { return 'Pilihan tidak sah.'; } b = x.guna[id] ? CONFIG.JEDA - (idx(p) - x.guna[id]) : 0; return b > 0 ? 'Boleh dibuat semula dalam ' + b + ' bulan.' : (Number(p.myr) || 0) < kos(p, c[0].rm) ? 'Dana tidak mencukupi.' : ''; }
  /** Pendapatan rasmi setahun (gaji kerajaan dan wakil rakyat): had wajar untuk belanja mewah. */
  function patut(p) { var k = KB().getKabinet(p), t = k.hasGovernmentRole ? (KB().TAHAP || {})[k.roleLevel] : null, n = t && t.elaun ? Number(t.elaun.myr) || 0 : 0; return Math.max(CONFIG.PATUT, n * 12 * 1.5); }
  function mewahSetahun(p) { var i = idx(p); return X(p).mewah.reduce(function (a, z) { return a + (i - z[0] < 12 ? z[1] : 0); }, 0); }
  function teks(C) { var l = []; function t(n, v) { if (v) { l.push(n + ' ' + (v > 0 ? '+' : '−') + Math.abs(v)); } } t('Akar Umbi', C.akar); t('Reputasi', C.reputasi); t('Perwakilan', C.perwakilan); t('Stress', C.stress); t('Imej Awam', C.imej ? -C.imej : 0); return l.join(', '); }
  function beli(id) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return gagal(e); } var c = cari(id), C = c[0], x = X(p), kes = { myr: -C.rm, kesetiaan: {} }, patch = {}, m = teks(C) + '.', r, lebih = false;
    x.guna[id] = idx(p); if (C.akar) { kes.kesetiaan.akarUmbi = C.akar; } if (C.perwakilan) { kes.kesetiaan.perwakilan = C.perwakilan; } if (C.reputasi) { kes.reputasi = C.reputasi; }
    if (c[1] === 'mewah') { x.mewah = x.mewah.filter(function (z) { return idx(p) - z[0] < 12; }).concat([[idx(p), kos(p, C.rm)]]); lebih = x.mewah.reduce(function (a, z) { return a + z[1]; }, 0) > patut(p); }
    if (C.imej) { var M = modul('MyPolitikMedia', 'media.js'), d = salin(M.getMedia(p)); d.persepsi = clamp((Number(d.persepsi) || 0) + C.imej, 0, 100); patch.media = d; }
    r = simpan(x, kes, C.nama, patch); if (!r.ok) { return gagal(r); } var ST = modul('MyPolitikStres', 'stress.js'), SP = modul('MyPolitikSPRM', 'sprm.js'); if (C.stress) { ST.laras({ stress: C.stress }); }
    if (c[1] === 'mewah' && (lebih || C.sprm)) { var n = (lebih ? CONFIG.SPRM : 0) + (C.sprm || 0); SP.tambah(n, 'lain', 'Belanja mewah'); m += ' Risiko SPRM +' + n + '.'; } return { ok: true, mesej: m };
  }
  function sasaranAncam(p) {
    var a = aras(p), x = X(p), i = idx(p), t = a === 'PERDANA_MENTERI' ? 45 : a === 'TIMBALAN_PM' ? 35 : a ? 28 : 10, M = p.media || {}, kn = p.krisisNegara, seb = a ? 'Jawatan kerajaan' : '';
    if (kn && kn.aktif && a) { t += 18; seb = 'Krisis negara'; } if ((Number(M.persepsi) || 0) > 55) { t += 15; seb = 'Persepsi negatif tinggi'; } if (a && (Number(KB().getKabinet(p).popularitiNasional) < 35 || (p.uturn && p.uturn.dasar && /^(tentang|terus)$/.test(p.uturn.dasar.fasa)))) { t += 15; seb = 'Dasar ditentang'; }
    if (x.kdn && x.kdn.tamat > i) { t -= CONFIG.ANCAM.kdn; } if (x.kamera) { t -= CONFIG.ANCAM.kamera; } return { nilai: clamp(t, 0, 95), sebab: seb };
  }
  function semakKDN(p) { var x = X(p), i = idx(p); return x.kdn && x.kdn.mohon ? 'Permohonan sedang dinilai.' : x.kdn && x.kdn.tamat > i ? 'Pengawal KDN bertugas ' + (x.kdn.tamat - i) + ' bulan lagi.' : x.ancam < 40 ? 'Hanya jika Tahap ancaman 40 ke atas.' : apKurang(p, CONFIG.KDN_AP); }
  function mohonKDN() { var p = S().loadPlayer(), e = semakKDN(p); if (e) { return gagal(e); } var x = X(p); x.kdn = { mohon: idx(p) }; var r = simpan(x, { ap: -CONFIG.KDN_AP }, 'Memohon pengawal daripada KDN'); return r.ok ? { ok: true, mesej: 'Permohonan dihantar kepada KDN. Keputusan bulan depan.' } : gagal(r); }
  function semakKamera(p) { return X(p).kamera ? 'Sudah dipasang.' : (Number(p.myr) || 0) < kos(p, CONFIG.KAMERA) ? 'Dana tidak mencukupi.' : ''; }
  function kamera() { var p = S().loadPlayer(), e = semakKamera(p); if (e) { return gagal(e); } var x = X(p); x.kamera = idx(p); var r = simpan(x, { myr: -CONFIG.KAMERA }, 'Kamera dan pagar rumah'); return r.ok ? { ok: true, mesej: 'Kamera dan pagar dipasang. Tahap ancaman akan menurun.' } : gagal(r); }
  function prosesBulan() {
    var p = S().loadPlayer(), ev = [], x, t, i, A = CONFIG.ANCAM; if (!p || p.tamat || (!p.blj && !aras(p))) { return { peristiwa: ev }; } x = X(p); i = idx(p); var lama = x.ancam;
    if (x.kdn && x.kdn.mohon && i > x.kdn.mohon) { x.kdn = { tamat: i + A.bulan }; ev.push({ jenis: 'kabinet', mesej: '🛡️ KDN meluluskan pengawal untuk anda selama 12 bulan.' }); } else if (x.kdn && x.kdn.tamat && x.kdn.tamat <= i) { x.kdn = null; ev.push({ jenis: 'kabinet', mesej: '🛡️ Tempoh pengawal KDN tamat. Mohon semula jika perlu.' }); }
    var q = S().loadPlayer(); q.blj = x; t = sasaranAncam(q).nilai; x.ancam = Math.round(x.ancam + clamp(t - x.ancam, -A.langkah, A.langkah)); simpan(x); if (x.ancam >= A.tinggi && lama < A.tinggi) { ev.push({ jenis: 'kabinet', mesej: '⚠️ Tahap ancaman anda kini tinggi. Lihat Profil › Peribadi.' }); }
    if (x.ancam >= A.tinggi && !(x.kdn && x.kdn.tamat)) { modul('MyPolitikStres', 'stress.js').laras({ stress: A.stress }); } return { peristiwa: ev };
  }
  function keadaan(p) { if (!p || p.tamat) { return null; } var x = X(p); function peta(D) { return Object.keys(D).map(function (id) { return { id: id, ikon: D[id].ikon, nama: D[id].nama, kesan: teks(D[id]), rm: kos(p, D[id].rm), sebab: semak(p, id), sprm: D[id].sprm || 0 }; }); } return { baik: peta(CONFIG.BAIK), mewah: peta(CONFIG.MEWAH), ancam: x.ancam, sebab: sasaranAncam(p).sebab, kdn: x.kdn || null, semakKDN: semakKDN(p), semakKamera: semakKamera(p), kamera: kos(p, CONFIG.KAMERA), patut: patut(p), sudah: mewahSetahun(p) }; }
  return { CONFIG: CONFIG, semak: semak, beli: beli, sasaranAncam: sasaranAncam, mohonKDN: mohonKDN, kamera: kamera, prosesBulan: prosesBulan, keadaan: keadaan };
});
