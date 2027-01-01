/* ==========================================================================
   Nusa Politik — js/wakil-negeri.js   (v17.32, baris 441, mockup v17-wakil-premier dipersetujui)
   Presiden parti yang bukan ketua kerajaan negeri memilih orangnya sebagai Menteri Besar, Ketua Menteri atau Premier.
     1. Calon ialah ADUN parti dalam negeri (js/wakil.js wakilDUN), 2 AP. Jika data DUN belum dimuat: tiga calon rekaan. v17.38 (baris 456)
        ADUN yang juga Menteri perlu melepaskan jawatan dahulu (1 AP); PM memilih pengganti daripada tiga Ahli Parlimen (js/rapor.js ganti).
     2. Satu arahan setiap 3 bulan: projek, dana, kuasa penuh.
     3. Prestasi: Cekap 70 ke atas menaikkan Undi negeri, bawah 50 menurunkannya (had −6 hingga +8). Undi negeri menambah undi kerusi pemain dan peluang kerajaan negeri (js/gerakan.js bonusNegeriPemain).
     4. Setia bawah 40: membina kumpulan (Perwakilan −1 setiap 3 bulan). Bawah 30: mencabar anda (berdamai, ganti, atau lawan dalam pemilihan parti).
   State p.wakilMB = { negeri, parti, kod, nama, j, setia, cekap, sejak, arah: idx, undi, tuntut: idx|0, gen }.
   ANDAIAN: hanya parti yang lazim mengetuai kerajaan negeri; semua nama dan angka rekaan. Nama dipaparkan melalui js/pemerintah.js.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikWakilNegeri = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PM() { return modul('MyPolitikPemerintah', 'pemerintah.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  var CONFIG = {
    PARTI: /^(UMNO|PAS|PKR|BERSATU|AMANAH|PSENDIRI|PBB|WARISAN)$/, AP: 2, GANTI: { ap: 2, perwakilan: -5 }, LEPAS: 1, DAMAI: { ap: 3, setia: 15 }, LAWAN: 65, JEDA: 3, KUMPUL: 40, CABAR: 30, TUNGGU: 2, UNDI: [-6, 8],
    CEKAP: { baik: 70, lemah: 50 }, SUSUT: { setia: 0.2, cekap: 0.8, popular: 1 },
    CALON: { setia: { ikon: '🤝', jawatan: 'Timbalan Presiden', setia: [76, 88], cekap: [42, 58] }, cekap: { ikon: '📊', jawatan: 'Naib Presiden', setia: [50, 62], cekap: [74, 86] }, popular: { ikon: '🔥', jawatan: 'Ketua Penerangan', setia: [42, 52], cekap: [66, 78], undi: 2 } },
    ARAH: { projek: { ikon: '🏗️', nama: 'Utamakan projek kawasan saya', nota: 'Undi negeri +2, Setia −4', ap: 1, undi: 2, setia: -4 }, dana: { ikon: '💰', nama: 'Kongsi jentera negeri untuk PRU', nota: 'Populariti parti +2, Setia −6', ap: 1, pop: 2, setia: -6 }, kuasa: { ikon: '🫱', nama: 'Beri dia kuasa penuh', nota: 'Setia +8', ap: 0, setia: 8 } }
  };
  function negeri(p) { return String((p && p.negeri) || ''); }
  function presiden(p) { var P = modul('MyPolitikPRU', 'pru.js'); return !!(P && P.adalahPresiden && P.adalahPresiden(p)); }
  function label(p) { var K = KB(); return K && K.labelKetua ? K.labelKetua(p) : 'Menteri Besar'; }
  function anakMB(p) { return !!(p.keluarga && Array.isArray(p.keluarga.anak) && p.keluarga.anak.some(function (z) { return z.lantik && z.lantik.kod === 'mb' && !z.meninggal; })); }
  /** Kerajaan negeri diketuai parti pemain, dan ketuanya bukan pemain, anak pemain atau rakan gabungan. */
  function layak(p) {
    if (!p || p.tamat || !CONFIG.PARTI.test(p.parti) || !presiden(p) || !PM()) { return false; } var k = KB().getKabinet(p); if (k.hasGovernmentRole && k.roleLevel === 'MENTERI_BESAR') { return false; }
    if (PM().sementara(p) || anakMB(p) || (p.parti === 'PBB') !== /sarawak/i.test(negeri(p)) && p.parti !== 'PSENDIRI') { return false; } if (p.parti === 'WARISAN' && !/sabah/i.test(negeri(p))) { return false; }
    if (p.parti !== 'WARISAN' && p.parti !== 'PSENDIRI' && /sabah/i.test(negeri(p))) { return false; }
    var q = PM().kuasa(p, true); return !!(q && q.kami && !q.mbRakan) && !/wilayah|kuala lumpur|putrajaya|labuan/i.test(negeri(p));
  }
  function getW(p) { var w = p && p.wakilMB; return w && w.nama && w.negeri === negeri(p) && w.parti === p.parti ? salin(w) : null; }
  /** Nama untuk js/pemerintah.js. Tidak memanggil layak() supaya tiada gelung. */
  function nama(p) { var w = getW(p); return w ? w.nama : null; }
  function undi(p, kod) { var w = getW(p), A = modul('MyPolitikGerakan', 'gerakan.js'); if (!w || !w.undi) { return 0; } return !kod || (A && A.kodNegeri && A.kodNegeri(p.negeri) === kod) ? Number(w.undi) || 0 : 0; }
  function R0(p, k) { return S().rngBerbenih([p.id, 'wakilMB', k].join('|')); }
  /** v17.38: ADUN parti pemain dalam negeri. null jika data DUN tiada. */
  function adun(p) {
    var A = modul('MyPolitikWakil', 'wakil.js'), d = null, w = getW(p), x = p.wakilLepas; try { d = A && A.wakilDUN ? A.wakilDUN(p) : null; } catch (e) { d = null; } if (!d || String(d.negeri).toLowerCase() !== negeri(p).toLowerCase()) { return null; }
    var l = d.kerusi.filter(function (z) { return z.blok === 'PARTI' && !z.anda && !z.keluarga && (!w || z.nama && z.mp !== w.nama); }).map(function (z) {
      var r = R0(p, z.id + z.mp), c = 42 + Math.floor(r() * 44), s = 38 + Math.floor(r() * 46), g = 1 + Math.floor(r() * 4); return { id: z.id, ikon: s >= 70 ? '🤝' : c >= 72 ? '📊' : '🏛️', nama: z.mp, dun: z.nama, penggal: g, setia: s, cekap: Math.min(90, c + g), kod: s >= 70 ? 'setia' : 'cekap', gen: w ? (Number(w.gen) || 0) + 1 : Number(p.wakilGen) || 0, j: / binti | a\/p /.test(z.mp) ? 'P' : 'L' };
    }); if (l.length < 3) { return null; }
    var m = menteri(p), lp = x && x.negeri === negeri(p) && x.parti === p.parti ? x : null, i = Math.floor(R0(p, 'dwi')() * l.length);
    if (lp) { i = Math.max(0, l.map(function (z) { return z.id; }).indexOf(lp.dun)); } if ((m || lp) && (!w || w.nama !== (lp || m).nama)) { var q = l[i], rm = R0(p, 'dwi' + (lp || m).nama); l[i] = Object.assign({}, q, { ikon: '💼', nama: (lp || m).nama, j: / binti /.test((lp || m).nama) ? 'P' : 'L', cekap: 74 + Math.floor(rm() * 12), setia: 50 + Math.floor(rm() * 20), penggal: 3, kod: 'cekap', portfolio: lp ? '' : m.portfolio }); }
    return l.sort(function (a, b) { return b.cekap - a.cekap || (a.nama < b.nama ? -1 : 1); });
  }
  /** Seorang Menteri persekutuan daripada parti pemain yang juga ADUN negeri ini. */
  function menteri(p) {
    var J = modul('MyPolitikJemaah', 'jemaah.js'), l = null; try { l = J && p.jemaah && p.jemaah.umum !== false ? J.senarai(p) : null; } catch (e) { l = null; } if (!l) { return null; }
    l = l.filter(function (z) { return z.jenis === 'anda' && !z.anda && z.menteri && z.menteri !== p.nama && !/Perdana Menteri/.test(z.portfolio); }); if (!l.length) { return null; } var z = l[Math.floor(R0(p, 'mt' + ((p.kerusiNasional || {}).tahun || ''))() * l.length)];
    return { portfolio: z.portfolio, nama: String(z.menteri).replace(/^((Tan Sri|Dato' Seri|Datuk Seri|Dato'|Datuk|Datin|Dr\.|Ir\.)\s+)+/, '') };
  }
  function adalahPM(p) { var k = KB().getKabinet(p); return !!(k.hasGovernmentRole && k.roleLevel === 'PERDANA_MENTERI'); }
  /** Tiga Ahli Parlimen tanpa jawatan untuk mengisi kekosongan. */
  function pengganti(p, portfolio) { var d = modul('MyPolitikData', 'data.js'), r = R0(p, 'isi' + portfolio + ((p.kerusiNasional || {}).tahun || '')); return [0, 1, 2].map(function (i) { return { i: i, nama: "Dato' " + d.janaNama(r, r() < 0.7 ? 'L' : 'P', null, { etnik: 'melayu', polos: true, umur: 42 + Math.floor(r() * 16), tahun: parseInt(p.tahun, 10) }), cekap: 48 + Math.floor(r() * 36) }; }); }
  function semakLepas(p, id) { var c = calon(p).filter(function (z) { return z.id === id; })[0]; return !layak(p) || !c || !c.portfolio ? 'Pilihan tidak sah.' : semakLantik(p) || apKurang(p, CONFIG.LEPAS); }
  /** Calon melepaskan jawatan Menteri. i = pengganti (PM sahaja memilih; selain itu PM NPC memilih). */
  function lepas(id, i) {
    var p = S().loadPlayer(), e = semakLepas(p, id); if (e) { return gagal(e); } var c = calon(p).filter(function (z) { return z.id === id; })[0], l = pengganti(p, c.portfolio), g = adalahPM(p) ? l[Number(i)] : l[0], RP = modul('MyPolitikRapor', 'rapor.js'); if (!g) { return gagal('Pilih pengganti dahulu.'); }
    var x = RP.getR(p), n = x.ganti[c.portfolio] ? x.ganti[c.portfolio].n : 0; x.ganti[c.portfolio] = { n: n + 1, nama: g.nama, cekap: g.cekap }; var r = simpan(p.wakilMB || null, { ap: -CONFIG.LEPAS }, 'Jawatan Menteri dilepaskan: ' + c.nama, { rapor: x, wakilLepas: { negeri: negeri(p), parti: p.parti, nama: c.nama, dun: c.id } });
    return r.ok ? { ok: true, mesej: g.nama + ' mengambil alih portfolio itu.' } : gagal(r);
  }
  function calon(p) {
    var l0 = adun(p); if (l0) { return l0; }
    var w = getW(p), gen = w ? (Number(w.gen) || 0) + 1 : Number(p.wakilGen) || 0, d = modul('MyPolitikData', 'data.js'), guna = {}; if (w) { guna[w.nama] = 1; } guna[p.nama] = 1;
    return Object.keys(CONFIG.CALON).map(function (id) {
      var C = CONFIG.CALON[id], r = S().rngBerbenih([p.id, 'wakilMB', negeri(p), p.parti, gen, id].join('|')), j = r() < 0.75 ? 'L' : 'P', n = '', i = 0; function antara(a) { return a[0] + Math.floor(r() * (a[1] - a[0] + 1)); }
      do { n = d.janaNama(r, j, null, { etnik: 'melayu', polos: true, umur: 48 + Math.floor(r() * 12), tahun: parseInt(p.tahun, 10) }); i++; } while (guna[n] && i < 12); guna[n] = 1;
      return { id: id, ikon: C.ikon, jawatan: C.jawatan, nama: n, j: j, setia: antara(C.setia), cekap: antara(C.cekap), gen: gen };
    });
  }
  function simpan(w, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: !!log, patch: Object.assign({ wakilMB: w }, patch || {}), log: log ? { tindakan: 'wakil_mb', nama: log, peringkat: 'pusat' } : undefined }); }
  function apKurang(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function semakLantik(p) { var w = getW(p); return !layak(p) ? 'Dibuka apabila parti anda mengetuai kerajaan negeri.' : w && !w.tuntut ? 'Calon sudah dilantik.' : apKurang(p, w ? CONFIG.GANTI.ap : CONFIG.AP); }
  function lantik(id) {
    var p = S().loadPlayer(), e = semakLantik(p); if (e) { return gagal(e); } var c = calon(p).filter(function (z) { return z.id === id; })[0], lama = getW(p); if (!c) { return gagal('Pilihan tidak sah.'); } if (c.portfolio) { return gagal('Dia mesti melepaskan jawatan Menteri dahulu.'); }
    var w = { negeri: negeri(p), parti: p.parti, kod: c.kod || c.id, dunId: c.dun ? c.id : null, dun: c.dun || '', nama: c.nama, j: c.j, setia: c.setia, cekap: c.cekap, sejak: idx(p), arah: 0, undi: (CONFIG.CALON[id] || {}).undi || 0, tuntut: 0, gen: c.gen }, kes = { ap: -(lama ? CONFIG.GANTI.ap : CONFIG.AP) }; if (lama) { kes.kesetiaan = { perwakilan: CONFIG.GANTI.perwakilan }; }
    var r = simpan(w, kes, 'Lantik ' + label(p) + ': ' + c.nama, { wakilLepas: null }); if (!r.ok) { return gagal(r); } if (PM().prosesBulan) { PM().prosesBulan(); }
    return { ok: true, mesej: (lama ? 'Ketua kerajaan negeri diganti (Perwakilan −5): ' : 'Ketua kerajaan negeri dilantik: ') + c.nama };
  }
  function semakArah(p, id) { var w = getW(p), A = CONFIG.ARAH[id]; return !A || !w || !layak(p) ? 'Pilihan tidak sah.' : w.tuntut ? 'Selesaikan cabaran dahulu.' : w.arah && idx(p) - w.arah < CONFIG.JEDA ? 'Arahan seterusnya dalam ' + (CONFIG.JEDA - idx(p) + w.arah) + ' bulan.' : apKurang(p, A.ap); }
  function arah(id) {
    var p = S().loadPlayer(), e = semakArah(p, id); if (e) { return gagal(e); } var w = getW(p), A = CONFIG.ARAH[id], patch = {}; w.arah = idx(p); w.setia = clamp(w.setia + A.setia, 0, 100); if (A.undi) { w.undi = clamp(w.undi + A.undi, CONFIG.UNDI[0], CONFIG.UNDI[1]); }
    if (A.pop) { var PP = modul('MyPolitikPopulariti', 'populariti.js'), y = PP.getPP(p); y.nilai = clamp(Math.round((y.nilai + A.pop) * 10) / 10, PP.CONFIG.MIN, PP.CONFIG.MAKS); patch.popParti = y; }
    var r = simpan(w, { ap: -A.ap }, A.nama, patch); return r.ok ? { ok: true, mesej: A.nota + '.' } : gagal(r);
  }
  function semakCabar(p, id) { var w = getW(p); return !w || !w.tuntut ? 'Tiada cabaran.' : id === 'damai' ? apKurang(p, CONFIG.DAMAI.ap) : id === 'ganti' ? semakLantik(p) : ''; }
  /** Berdamai atau lawan. 'ganti' melalui lantik(). */
  function jawab(id) {
    var p = S().loadPlayer(), e = semakCabar(p, id); if (e) { return gagal(e); } var w = getW(p), patch = {}, kes = {}, m; w.tuntut = 0;
    if (id === 'damai') { kes.ap = -CONFIG.DAMAI.ap; w.setia = clamp(w.setia + CONFIG.DAMAI.setia, 0, 100); m = 'Anda berdamai dengan ' + w.nama + '. Setia +' + CONFIG.DAMAI.setia + '.'; }
    else if (id === 'lawan') { patch.rival = rival(p, w); w.setia = Math.max(w.setia, CONFIG.CABAR + 5); m = w.nama + ' akan mencabar anda sebagai Presiden dalam pemilihan parti.'; } else { return gagal('Pilihan tidak sah.'); }
    var r = simpan(w, kes, id === 'damai' ? 'Berdamai dengan ' + label(p) : 'Menerima cabaran ' + label(p), patch); return r.ok ? { ok: true, mesej: m } : gagal(r);
  }
  function rival(p, w) { var x = salin(p.rival || { siri: 1, tahunReset: p.tahun, senaraiPencabar: {}, amaran: [] }), l = x.senaraiPencabar = x.senaraiPencabar || {}, z = l.pusat || { tren: 0, serang: null, gaya: 'populis' }; z.nama = w.nama; z.kuasa = Math.max(Number(z.kuasa) || 0, CONFIG.LAWAN); l.pusat = z; if (x.rehat) { delete x.rehat.pusat; } return x; }
  function prosesBulan() { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.wakilMB) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var p = S().loadPlayer(), ev = [], w; if (!p || p.tamat || !p.wakilMB) { return { peristiwa: ev }; } w = getW(p); if (PM() && PM().sementara(p)) { return { peristiwa: ev }; }
    if (!w || !layak(p)) { S().applyEffects({}, { kiraTindakan: false, patch: { wakilMB: null, wakilGen: (Number(p.wakilMB.gen) || 0) + 1 } }); if (w) { ev.push({ jenis: 'kabinet', mesej: 'Ketua kerajaan negeri pilihan anda hilang jawatan: ' + w.nama }); } return { peristiwa: ev }; }
    var i = idx(p), C = CONFIG, kes = {}, patch = {}, lama = w.setia; w.setia = Math.round(clamp(w.setia - (C.SUSUT[w.kod] || 0.5), 0, 100) * 10) / 10;
    if ((i - w.sejak) % 3 === 0) { var d = w.cekap >= C.CEKAP.baik ? 1 : w.cekap < C.CEKAP.lemah ? -1 : 0; if (d) { w.undi = clamp(w.undi + d, C.UNDI[0], C.UNDI[1]); } if (w.setia < C.KUMPUL) { kes.kesetiaan = { perwakilan: -1 }; } }
    if (lama >= C.KUMPUL && w.setia < C.KUMPUL) { ev.push({ jenis: 'kabinet', mesej: '⚠️ ' + w.nama + ' mula membina kumpulan sendiri dalam parti.' }); }
    if (w.tuntut && i - w.tuntut >= C.TUNGGU) { patch.rival = rival(p, w); w.tuntut = 0; w.setia = C.CABAR + 5; ev.push({ jenis: 'kabinet', mesej: w.nama + ' mengisytiharkan pencalonan sebagai Presiden parti.' }); }
    else if (!w.tuntut && w.setia < C.CABAR) { w.tuntut = i; ev.push({ jenis: 'kabinet', mesej: '⚠️ Ketua kerajaan negeri mencabar anda. Jawab di Tindakan: ' + w.nama }); }
    S().applyEffects(kes, { kiraTindakan: false, patch: Object.assign({ wakilMB: w }, patch) }); return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!layak(p)) { return null; } var w = getW(p), k = KB().getKabinet(p), fed = !!(k.hasGovernmentRole && /^(TIMBALAN_MENTERI|MENTERI_PENUH|TIMBALAN_PM|PERDANA_MENTERI)$/.test(k.roleLevel));
    return { label: label(p), negeri: negeri(p), wakil: w, fed: fed, semak: semakLantik(p), calon: !w || w.tuntut ? calon(p).map(function (c) { return c.portfolio ? Object.assign({ semakLepas: semakLepas(p, c.id), pm: adalahPM(p), ganti: adalahPM(p) ? pengganti(p, c.portfolio) : [] }, c) : c; }) : [], tyt: /^(pulau pinang|melaka|sabah|sarawak)$/i.test(negeri(p)), arah: w && !w.tuntut ? Object.keys(CONFIG.ARAH).map(function (id) { return Object.assign({ id: id, sebab: semakArah(p, id) }, CONFIG.ARAH[id]); }) : [], tuntut: !!(w && w.tuntut), semakDamai: w && w.tuntut ? semakCabar(p, 'damai') : '' };
  }
  return { CONFIG: CONFIG, layak: layak, getW: getW, nama: nama, undi: undi, calon: calon, lepas: lepas, lantik: lantik, arah: arah, jawab: jawab, prosesBulan: prosesBulan, keadaan: keadaan };
});
