/* ==========================================================================
   Nusa Politik — js/bersih-sprm.js   (v17.22, maklum balas baris 394, mockup v17-bersih-sprm)
   Cara SAH menurunkan Risiko SPRM. Tiada pilihan cuci duit.
     📜 Isytihar harta: umum (2 AP, punca aset hilang, Integriti +3) atau kepada SPRM sahaja (1 AP, punca aset separuh). Cukai tertunggak dibayar.
     ↩️ Pulangkan wang: semua (bukti dipadam) atau separuh. Reputasi -3. Tidak boleh lagi selepas ditahan. Dana rizab ada cara sendiri (js/rizab.js).
     🧮 Juruaudit bebas: punca lain dan jalan pintas menjadi separuh (sekali setahun). 🧑‍⚖️ Peguam pematuhan: Risiko -2 sebulan selama 6 bulan.
     🏢 Lepaskan jawatan bertindih: jawatan GLC, syarikat sampingan dan jawatan pengarah dilepaskan; punca konflik hilang.
     🤝 Bekerjasama awal: 65% kes ditutup dengan denda sahaja; gagal = siasatan dibuka, hukuman separuh. Saksi pendakwa: Risiko -30.
     🏅 Rekod bersih 12 bulan (js/sprm.js x.bersih, x.sijil): Reputasi +4, susut 2 sebulan, serangan pencabar 30% kurang kerap.
   State p.bersih = { audit, peguam, sukarela, saksi, separuh }. ANDAIAN: semua angka ialah angka permainan, bukan prosedur SPRM sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikBersih = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function SP() { return modul('MyPolitikSPRM', 'sprm.js'); }
  function H() { return modul('MyPolitikHarta', 'harta.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  var CONFIG = {
    ISYTIHAR: { umum: { ap: 2, bahagian: 1, integriti: 3, besar: 1000000, reputasi: -1 }, sprm: { ap: 1, bahagian: 0.5 } }, PULANG: { reputasi: -3 },
    AUDIT: { kos: 15000, jeda: 12, bahagian: 0.5 }, PEGUAM: { kos: 8000, bulan: 6, susut: 2 },
    SUKARELA: { ap: 3, peluang: 0.65, risiko: -20, denda: 10000, jeda: 24, min: 20 }, SAKSI: { ap: 3, risiko: -30, parti: -15 }
  };
  function ambil(p) { var x = p && p.bersih && typeof p.bersih === 'object' ? salin(p.bersih) : {}; ['audit', 'peguam', 'sukarela', 'saksi'].forEach(function (k) { x[k] = Number(x[k]) || 0; }); return x; }
  function simpan(x, sp, kes, nama, patch) { return S().applyEffects(kes || {}, { kiraTindakan: true, pindahan: true, patch: Object.assign({ bersih: x, sprm: sp }, patch || {}), log: { tindakan: 'bersih_sprm', nama: nama, peringkat: 'ahli' } }); }
  function duit(p, n) { return (Number(p.myr) || 0) < n ? 'Dana tidak mencukupi.' : ''; }
  function tenaga(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  /** Boleh bertindak: belum ditahan, didakwa atau dipenjara. */
  function aktif(p) { if (!p || p.tamat || !SP()) { return false; } var s = SP().getSPRM(p); return !s.penjara && !s.rayu && (!s.kes || s.kes.tahap === 'siasat'); }
  function wang(s) { return s.bukti.filter(function (b) { return b.jenis !== 'rizab'; }).reduce(function (t, b) { return t + (Number(b.nilai) || 0); }, 0); }
  function cukai(p) { var h = H() ? H().getHarta(p) : null; return h ? h.cukaiElak + h.cukaiTerkumpul + h.tertunggak : 0; }
  function glc(p) { var G = modul('MyPolitikGLC', 'glc.js'); return !!(G && G.getGLC(p).jawatan); }
  function syarikat(p) { var M = modul('MyPolitikSampingan', 'sampingan.js'); return M ? M.getSampingan(p).pelaburan.filter(function (z) { return z.jenis === 'syarikat'; }).length : 0; }
  function pengarah(p) { var K = modul('MyPolitikKewangan', 'kewangan.js'); return !!(K && K.getKW && K.getKW(p).pendapatan.pengarah); }

  function semak(p, id) {
    if (!aktif(p)) { return 'Tidak boleh lagi pada peringkat ini.'; } var s = SP().getSPRM(p), x = ambil(p), C = CONFIG, h = H() ? H().getHarta(p) : null, a = String(id).split(':');
    if (a[0] === 'isytihar') { if (!C.ISYTIHAR[a[1]]) { return 'Pilihan tidak sah.'; } if (h && h.menunggu) { return 'Jawab Pengisytiharan Harta dahulu.'; } return !(s.sumber.aset > 0) && !(h && h.cukaiElak) ? 'Tiada aset yang disembunyikan.' : tenaga(p, C.ISYTIHAR[a[1]].ap) || duit(p, cukai(p)); }
    if (a[0] === 'pulang') { var w = wang(s); return !w ? 'Tiada wang untuk dipulangkan.' : a[1] === 'separuh' && x.separuh ? 'Separuh sudah dibayar. Pulangkan bakinya.' : duit(p, a[1] === 'separuh' ? w / 2 : w); }
    if (id === 'audit') { return x.audit && idx(p) - x.audit < C.AUDIT.jeda ? 'Sekali setahun.' : !(s.sumber.lain > 0) && !(s.sumber.kabinet > 0) ? 'Tiada punca tersembunyi.' : duit(p, C.AUDIT.kos); }
    if (id === 'peguam') { return x.peguam > idx(p) ? 'Sedang berkhidmat.' : s.risiko <= 0 ? 'Risiko SPRM sudah 0.' : duit(p, C.PEGUAM.kos); }
    if (id === 'konflik') { return !(s.sumber.konflik > 0) && !glc(p) && !syarikat(p) && !pengarah(p) ? 'Tiada jawatan bertindih.' : ''; }
    if (id === 'sukarela') { return x.sukarela && idx(p) - x.sukarela < C.SUKARELA.jeda ? 'Sekali setiap dua tahun.' : s.bukti.some(function (b) { return b.jenis === 'rizab'; }) ? 'Pulangkan dana rizab dahulu.' : s.risiko < C.SUKARELA.min && !s.bukti.length && !s.kes ? 'Tiada apa-apa untuk dilaporkan.' : tenaga(p, C.SUKARELA.ap) || duit(p, denda(s)); }
    if (id === 'saksi') { return x.saksi ? 'Sekali sahaja.' : s.risiko < C.SUKARELA.min ? 'Tiada apa-apa untuk dilaporkan.' : tenaga(p, C.SAKSI.ap); }
    return 'Pilihan tidak sah.';
  }
  function denda(s) { return Math.max(CONFIG.SUKARELA.denda, wang(s)); }
  function turun(s, k, f) { var n = Math.round((Number(s.sumber[k]) || 0) * f); if (!n) { return 0; } s.sumber[k] -= n; s.risiko = Math.max(0, s.risiko - n); return n; }
  function skor(n, sebab) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { if (I) { I.ubahSkor(n, sebab); } } catch (e) { /* abai */ } }
  function buat(id, o) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return gagal(e); } var s = SP().getSPRM(p), x = ambil(p), C = CONFIG, a = String(id).split(':'), kes = {}, patch = {}, n = 0, r, m;
    if (a[0] === 'isytihar') {
      var d = C.ISYTIHAR[a[1]], h = salin(H().getHarta(p)), byr = cukai(p); n = turun(s, 'aset', d.bahagian); h.cukaiElak = 0; h.cukaiTerkumpul = 0; h.tertunggak = 0; if (a[1] === 'umum') { h.terakhir = idx(p); } kes = { ap: -d.ap, myr: -byr }; patch.harta = h;
      if (d.reputasi && H().ringkasan(p).bersih >= d.besar) { kes.reputasi = d.reputasi; } SP().rekod(s, p, 'Isytihar harta secara sukarela'); r = simpan(x, s, kes, 'Isytihar harta secara sukarela', patch); if (!r.ok) { return gagal(r); } if (d.integriti) { skor(d.integriti, 'Isytihar harta secara sukarela'); }
      return { ok: true, mesej: 'Harta diisytihar dan cukai ' + rm(byr) + ' dibayar. Risiko SPRM −' + n + '.' };
    }
    if (a[0] === 'pulang') {
      var sep = a[1] === 'separuh', w = wang(s), bayar = Math.round(sep ? w / 2 : w); n = turun(s, 'rasuah', sep ? 0.5 : 1);
      if (sep) { s.bukti.forEach(function (b) { if (b.jenis !== 'rizab') { b.nilai = Math.round(b.nilai / 2); } }); x.separuh = true; } else { s.bukti = s.bukti.filter(function (b) { return b.jenis === 'rizab'; }); x.separuh = false; }
      SP().rekod(s, p, 'Wang dipulangkan: ' + rm(bayar)); r = simpan(x, s, { myr: -bayar, reputasi: C.PULANG.reputasi }, 'Pulangkan wang'); return r.ok ? { ok: true, mesej: rm(bayar) + ' dipulangkan. Risiko SPRM −' + n + '.' } : gagal(r);
    }
    if (id === 'audit') { n = turun(s, 'lain', C.AUDIT.bahagian) + turun(s, 'kabinet', C.AUDIT.bahagian); x.audit = idx(p); r = simpan(x, s, { myr: -C.AUDIT.kos }, 'Juruaudit bebas'); return r.ok ? { ok: true, mesej: 'Juruaudit membetulkan rekod anda. Risiko SPRM −' + n + '.' } : gagal(r); }
    if (id === 'peguam') { x.peguam = idx(p) + C.PEGUAM.bulan; r = simpan(x, s, { myr: -C.PEGUAM.kos }, 'Peguam pematuhan dilantik'); return r.ok ? { ok: true, mesej: 'Peguam dilantik selama ' + C.PEGUAM.bulan + ' bulan. Risiko SPRM −' + C.PEGUAM.susut + ' setiap bulan.' } : gagal(r); }
    if (id === 'konflik') {
      if (glc(p)) { modul('MyPolitikGLC', 'glc.js').letak(); } if (syarikat(p)) { modul('MyPolitikSampingan', 'sampingan.js').jualSemua('syarikat'); } if (pengarah(p)) { modul('MyPolitikKewangan', 'kewangan.js').togol('pengarah'); }
      p = S().loadPlayer(); s = SP().getSPRM(p); n = turun(s, 'konflik', 1); SP().rekod(s, p, 'Jawatan bertindih dilepaskan'); r = simpan(ambil(p), s, {}, 'Jawatan bertindih dilepaskan'); return r.ok ? { ok: true, mesej: 'Semua jawatan bertindih dilepaskan. Risiko SPRM −' + n + '.' } : gagal(r);
    }
    if (id === 'sukarela') {
      var ya = ((o && o.rng) || Math.random)() < C.SUKARELA.peluang, dn = denda(s); x.sukarela = idx(p); kes.ap = -C.SUKARELA.ap;
      if (ya) { kes.myr = -dn; s.kes = null; s.surat = null; s.audit = null; s.bukti = []; n = Math.min(s.risiko, -C.SUKARELA.risiko); s.risiko -= n; SP().selaras(s); SP().rekod(s, p, 'Keterangan sukarela: kes ditutup'); m = 'SPRM menutup kes anda dengan denda ' + rm(dn) + '. Risiko SPRM −' + n + '.'; }
      else { s.kes = Object.assign(s.kes || { tahap: 'siasat', mula: idx(p), nilai: wang(s) }, { sukarela: true }); SP().rekod(s, p, 'Keterangan sukarela: siasatan dibuka'); m = 'SPRM membuka siasatan. Jika disabitkan, hukuman anda separuh kerana datang sendiri.'; }
      r = simpan(x, s, kes, 'Keterangan sukarela kepada SPRM'); return r.ok ? { ok: true, jaya: ya, mesej: m } : gagal(r);
    }
    x.saksi = idx(p); n = Math.min(s.risiko, -C.SAKSI.risiko); s.risiko -= n; SP().selaras(s); SP().rekod(s, p, 'Menjadi saksi pendakwa'); r = simpan(x, s, { ap: -C.SAKSI.ap, kesetiaan: { ajk: C.SAKSI.parti, perwakilan: C.SAKSI.parti } }, 'Menjadi saksi pendakwa');
    return r.ok ? { ok: true, mesej: 'Anda menjadi saksi pendakwa. Risiko SPRM −' + n + ', tetapi parti berasa dikhianati.' } : gagal(r);
  }
  /** Bulanan: khidmat peguam (dipanggil selepas SPRM). */
  function prosesBulan() {
    var p = S().loadPlayer(), x, s, C = CONFIG.PEGUAM, ev = []; if (!p || p.tamat || !p.bersih || !p.bersih.peguam) { return { peristiwa: ev }; } x = ambil(p); s = SP().getSPRM(p);
    if (x.peguam < idx(p) || !aktif(p)) { x.peguam = 0; S().applyEffects({}, { kiraTindakan: false, patch: { bersih: x } }); return { peristiwa: ev }; }
    s.risiko = Math.max(0, s.risiko - C.susut); SP().selaras(s); var kes = {};
    if (x.peguam === idx(p)) { x.peguam = 0; ev.push({ jenis: 'sprm', mesej: '🧑‍⚖️ Khidmat peguam pematuhan anda tamat.' }); } else if ((Number(p.myr) || 0) < C.kos) { x.peguam = 0; ev.push({ jenis: 'sprm', mesej: '🧑‍⚖️ Peguam pematuhan berhenti kerana anda tidak mampu membayar.' }); } else { kes.myr = -C.kos; }
    S().applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: { bersih: x, sprm: s } }); return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!aktif(p)) { return null; } var s = SP().getSPRM(p), x = ambil(p), w = wang(s), f = function (id) { return semak(p, id); };
    return { risiko: Math.round(s.risiko), peluang: Math.round(SP().peluangSiasat(s) * 1000) / 10, bukti: s.bukti.length, wang: w, cukai: cukai(p), turunAset: Math.round(s.sumber.aset || 0), turunWang: Math.round(s.sumber.rasuah || 0), konflik: Math.round(s.sumber.konflik || 0), denda: denda(s), peguam: x.peguam > idx(p) ? x.peguam - idx(p) : 0,
      bersih: s.bersih, sijil: s.sijil, susut: s.sijil ? SP().CONFIG.BERSIH.susut : SP().CONFIG.RISIKO.susut, sebab: { umum: f('isytihar:umum'), sprm: f('isytihar:sprm'), semua: f('pulang:semua'), separuh: f('pulang:separuh'), audit: f('audit'), peguam: f('peguam'), konflik: f('konflik'), sukarela: f('sukarela'), saksi: f('saksi') } };
  }
  return { CONFIG: CONFIG, ambil: ambil, aktif: aktif, semak: semak, buat: buat, prosesBulan: prosesBulan, keadaan: keadaan };
});
