/* Dijana oleh tools/gabung.js: jangan sunting. */
/* js/putaran.js */
;/* ==========================================================================
   Nusa Politik — js/putaran.js   (v14.94, maklum balas baris 73, mockup dipersetujui)
   🔄 Putaran pemimpin sayap (NPC): setiap tahun pemilihan parti, selepas tetingkap pemilihan sayap peringkat itu tamat
   (takwim js/calendar.js: sayap_cawangan, sayap_bahagian, sayap_pau), slot sayap Cawangan / Kawasan-Bahagian / Pusat berputar:
     Ketua kekal: penggal 1 65% · penggal 2 50% · penggal 3+ 35%; Pemuda / Puteri / Putera wajib berundur selepas 3 penggal (had umur).
     Pengganti Ketua: Timbalan / Naib 60% · AJK 25% · muka baharu 15%; kekosongan berantai diisi (AJK naik atau muka baharu).
     Timbalan & Naib kekal 70%.
   Dikecualikan: slot pemain, slot anak (js/keluarga.js), slot yang pemain tandingi tahun ini (p.npc.ditanding, js/organisasi.js).
   State (dalam p.npc): nama{kunci}, sejak{kunci: tahun}, baru{kunci: tahun}, penggal{kunci: n}, putaran{ 'tahun|peringkat': true }
   ANDAIAN: peluang dan had penggal ialah anggaran permainan; had umur sebenar sayap berbeza ikut parti. Ketua Induk tidak berputar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPutaran = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function OG() { return modul('MyPolitikOrganisasi', 'organisasi.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }

  var CONFIG = {
    KEKAL_KETUA: [0.65, 0.5, 0.35],
    HAD_PENGGAL: { pemuda: 3, puteri: 3, putera: 3 },
    PENGGANTI: { naib: 0.6, ajk: 0.85 },
    KEKAL_LAIN: 0.7,
    TETINGKAP: { cawangan: 'sayap_cawangan', bahagian: 'sayap_bahagian', pusat: 'sayap_pau' },
    BULAN_ASAL: { cawangan: 6, bahagian: 7, pusat: 8 }
  };
  var PERINGKAT = ['cawangan', 'bahagian', 'pusat'];

  function tahunPemilihan(p) {
    var E = modul('MyPolitikElection', 'election.js'); try { if (E && E.adalahTahunPemilihan) { return !!E.adalahTahunPemilihan(p.tahun); } } catch (e) { /* teruskan */ }
    return false;
  }
  function bulanTamat(peringkat) {
    var K = modul('MyPolitikCalendar', 'calendar.js'); try { var t = K && K.getTetingkap ? K.getTetingkap(CONFIG.TETINGKAP[peringkat], 1) : null; if (t && t.tamat) { return t.tamat; } } catch (e) { /* teruskan */ }
    return CONFIG.BULAN_ASAL[peringkat];
  }
  function sayapAktif(p) { var O = OG(), st = O.getStruktur(p); return Object.keys(st.sayap || {}); }
  function rngP(p, k) { var Sv = S(); return Sv && Sv.rngBerbenih ? Sv.rngBerbenih(String(p.id || p.nama) + '|putaran|' + k) : Math.random; }

  /** Putar satu blok (peringkat, sayap). Ubah npc; pulang ringkasan perubahan Ketua. */
  function putarBlok(p, npc, peringkat, sayap, r) {
    var O = OG(), b = O.blok(p, peringkat, sayap), t = p.tahun, dit = npc.ditanding || {};
    function bebas(x, slot) { return x && !x.pemain && !x.anak && dit[peringkat + '|' + sayap + '|' + slot] !== t; }
    function tetap(x, nama) { npc.nama[x.kunci] = nama; npc.sejak[x.kunci] = t; npc.baru[x.kunci] = t; npc.penggal[x.kunci] = 1; }
    function mukaBaru(slot) { return O.namaSlot(p, peringkat, sayap, slot, r); }
    var ajkBebas = b.ajk.filter(function (a) { return bebas(a, 'ajk'); }), guna = {};
    function ambilAjk() { var c = ajkBebas.filter(function (a) { return !guna[a.kunci]; }); if (!c.length) { return null; } var a = c[Math.floor(r() * c.length)]; guna[a.kunci] = true; return a; }
    function isiKosong(x, slot) {   // slot pegawai kosong: AJK naik (60%) atau muka baharu
      var a = slot !== 'ajk' && r() < CONFIG.PENGGANTI.naib ? ambilAjk() : null;
      if (a) { tetap(x, a.nama); tetap(a, mukaBaru('ajk')); } else { tetap(x, mukaBaru(slot)); }
    }
    var hasil = null, ketua = b.ketua;
    if (bebas(ketua, 'ketua')) {
      var pg = Number(npc.penggal[ketua.kunci]) || 1, had = CONFIG.HAD_PENGGAL[sayap], wajib = had && pg >= had;
      var kekal = !wajib && r() < CONFIG.KEKAL_KETUA[Math.min(pg, 3) - 1];
      if (kekal) { npc.penggal[ketua.kunci] = pg + 1; hasil = { kekal: true, nama: ketua.nama, penggal: pg + 1 }; }
      else {
        var lama = ketua.nama, x = r(), dari = 'baharu', calonN = [b.timbalan, b.naib].filter(function (y) { return y && bebas(y, y === b.timbalan ? 'timbalan' : 'naib'); });
        if (x < CONFIG.PENGGANTI.naib && calonN.length) { var n = calonN[0]; dari = n === b.timbalan ? 'timbalan' : 'naib'; tetap(ketua, n.nama); isiKosong(n, dari); guna[n.kunci] = true; }
        else if (x < CONFIG.PENGGANTI.ajk && ajkBebas.length) { var a = ambilAjk(); dari = 'ajk'; tetap(ketua, a.nama); tetap(a, mukaBaru('ajk')); }
        else { tetap(ketua, mukaBaru('ketua')); }
        hasil = { kekal: false, nama: npc.nama[ketua.kunci], lama: lama, dari: dari, wajib: !!wajib, penggal: pg };
      }
    }
    [['timbalan', b.timbalan], ['naib', b.naib]].forEach(function (z) {
      var y = z[1]; if (!bebas(y, z[0]) || guna[y.kunci] || npc.baru[y.kunci] === t) { return; }
      if (r() >= CONFIG.KEKAL_LAIN) { var a = ambilAjk(); if (a) { tetap(y, a.nama); tetap(a, mukaBaru('ajk')); } else { tetap(y, mukaBaru(z[0])); } }
    });
    return hasil;
  }
  function namaSayap(p, sayap) { var O = OG(), st = O.getStruktur(p); return (st.sayap[sayap] && st.sayap[sayap].nama) || sayap; }
  function labelPeringkat(peringkat) { return peringkat === 'cawangan' ? 'Cawangan' : peringkat === 'bahagian' ? 'Bahagian' : 'Pusat'; }

  /** Putar semua sayap bagi satu peringkat (sekali setahun). */
  function putar(p0, peringkat) {
    var Sv = S(), p = p0 || Sv.loadPlayer(), O = OG(); if (!p || !O) { return { peristiwa: [] }; }
    var npc = p.npc && typeof p.npc === 'object' ? salin(p.npc) : {}, ev = [], k = p.tahun + '|' + peringkat;
    ['nama', 'sejak', 'baru', 'penggal', 'putaran'].forEach(function (f) { npc[f] = npc[f] || {}; });
    if (npc.putaran[k]) { return { peristiwa: ev }; }
    npc.putaran[k] = true;
    var r = rngP(p, k), milik = (O.getStruktur(p) || {}).laluan;
    sayapAktif(p).forEach(function (w) {
      var pX = Object.assign({}, p, { npc: npc }), h = putarBlok(pX, npc, peringkat, w, r); if (!h || (h.kekal && w !== milik)) { return; }   // Ketua kekal: dimaklumkan bagi sayap pemain sahaja
      var tj = 'Pemilihan ' + namaSayap(p, w) + ' ' + labelPeringkat(peringkat);
      ev.push({ jenis: 'putaran', mesej: '🔄 ' + tj + ': ' + (h.kekal ? 'Ketua kekal: ' + h.nama + ' (penggal ' + h.penggal + ').' :
        'Ketua baharu: ' + h.nama + (h.dari === 'timbalan' ? ' (sebelum ini Timbalan).' : h.dari === 'naib' ? ' (sebelum ini Naib).' : h.dari === 'ajk' ? ' (sebelum ini AJK).' : ' (muka baharu).') +
        ' ' + h.lama + (h.wajib ? ' berundur kerana had umur.' : ' berundur selepas ' + h.penggal + ' penggal.')) });
    });
    Sv.applyEffects({}, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: { npc: npc } });
    return { peristiwa: ev };
  }
  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || p.parti === 'BERSAMA' || p.parti === 'MUDA' || !tahunPemilihan(p)) { return { peristiwa: ev }; }
    PERINGKAT.forEach(function (pr) {
      if (Number(p.bulan) > bulanTamat(pr)) { var q = Sv.loadPlayer(); if (!(q.npc && q.npc.putaran && q.npc.putaran[q.tahun + '|' + pr])) { ev = ev.concat(putar(q, pr).peristiwa); } }
    });
    return { peristiwa: ev };
  }

  return { CONFIG: CONFIG, putar: putar, putarBlok: putarBlok, prosesBulan: prosesBulan, bulanTamat: bulanTamat, tahunPemilihan: tahunPemilihan };
});
/* js/veteran.js */
;/* ==========================================================================
   Nusa Politik — js/veteran.js   (v15.03, cadangan pengguna "Kelab Veteran UMNO", mockup dipersetujui)
   🎖️ Veteran UMNO: kelab bekas pemimpin dan ahli lama UMNO (bukan sayap: keputusan MT Disember 2004;
   Perlembagaan UMNO 2023 tidak menyebut veteran). Tiada undi PAU / jawatan Pusat parti, tetapi kelab memilih
   pemegang jawatannya sendiri dengan ENJIN PEMILIHAN YANG SAMA (MyPolitikElection.undi, labelPeluang,
   adalahTahunPemilihan, tahunPemilihanSeterusnya).
     Syarat sertai (andaian permainan): UMNO, umur >= 55, dan (pernah Ketua Cawangan atau lebih tinggi, atau ahli >= 25 tahun),
       tidak digantung / dipecat. 1 AP.
     Pemilihan (tahun pemilihan UMNO): Bahagian bulan 6 (Pengerusi, Timbalan Pengerusi, Setiausaha, 8 AJK; pengundi:
       perwakilan veteran Cawangan), Konvensyen Veteran bulan 9 (Pengerusi Veteran UMNO Malaysia; pengundi: Pengerusi +
       2 wakil setiap Bahagian). Pengerusi Veteran Negeri dilantik selepas Konvensyen. Penyandang mesti mendaftar semula.
     Ex-officio: Pengerusi Bahagian -> AJK UMNO Bahagian; Negeri -> Badan Perhubungan; Malaysia -> Ahli MKT Dilantik (kuota 13 Presiden).
     Had: jawatan Pengerusi Veteran tidak boleh serentak Ketua Bahagian ke atas.
     Aktiviti: khidmat kebajikan, nasihat ahli muda (maks 2 sebulan setiap satu), turun jentera kempen (musim PRU / PRN),
       kenyataan media (sokong / tekan Presiden, sekali sebulan).
   State p.veteran = { ahli, sejak, jawatan:'ahli'|'ajk'|'setiausaha'|'timbalan'|'pengerusi', negeri, malaysia, pengaruh, restu,
     kebajikan, kali:{bulan, kebajikan, nasihat, media}, jentera:{musim, kali}, aktif, calon, keputusan, npc, pernah }
   ANDAIAN: syarat, bulan, angka kesan dan pengundi ialah penyeimbang simulasi (cara pemilihan sebenar tidak dijumpai).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikVeteran = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function E() { return modul('MyPolitikElection', 'election.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function HY() { return modul('MyPolitikHayat', 'hayat.js'); }
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function DT() { return modul('MyPolitikData', 'data.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function fmt(n) { return Math.round(Number(n) || 0).toLocaleString('en'); }
  function benih(p, k) { var s = S(); return s && s.rngBerbenih ? s.rngBerbenih(String(p.id) + '|veteran|' + k) : Math.random; }
  function normal(r, m, sd) { var u = 1 - r(), v = r(); return m + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

  var CONFIG = {
    UMUR: 55, PANGKAT: 3, TAHUN_AHLI: 25, AP_SERTAI: 1, PANGKAT_HAD: 7,
    BULAN: { bahagian: 6, konvensyen: 9 },
    JAWATAN: {
      ajk: { nama: 'AJK Veteran Bahagian', kerusi: 8, pesaing: 5, ip: 10, pengaruh: 5, aras: -4 },
      setiausaha: { nama: 'Setiausaha Veteran Bahagian', kerusi: 1, pesaing: 1, ip: 15, pengaruh: 6, aras: 0 },
      timbalan: { nama: 'Timbalan Pengerusi Veteran Bahagian', kerusi: 1, pesaing: 2, ip: 15, pengaruh: 6, aras: 2 },
      pengerusi: { nama: 'Pengerusi Veteran Bahagian', kerusi: 1, pesaing: 1, ip: 20, pengaruh: 10, aras: 4, perwakilan: 5, bebas: true },
      malaysia: { nama: 'Pengerusi Veteran UMNO Malaysia', kerusi: 1, pesaing: 2, ip: 40, pengaruh: 15, aras: 8, reputasi: 3, bebas: true, perluPengerusi: true }
    },
    NEGERI: { nama: 'Pengerusi Veteran Negeri', ip: 15, pengaruh: 5, asas: 0.15 },
    TANGGA: ['ahli', 'ajk', 'setiausaha', 'timbalan', 'pengerusi'],
    AP: { daftar: 2, kempen: 1 }, KEMPEN_MATA: 8, PENYANDANG: 5,
    RUNDING: { myr: 2000, faktor: 0.6 },
    PEMILIH: { perCawangan: 2, cawangan: 25, malaysia: 191 * 3 },
    IP_SKALA: { bahagian: 250, malaysia: 450 },
    AKTIVITI: {
      kebajikan: { ikon: '🕌', nama: 'Khidmat kebajikan (masjid, surau, ziarah warga emas)', ap: 2, reputasi: 2, akar: 3, pengaruh: 4, maks: 2 },
      nasihat: { ikon: '🧓', nama: 'Nasihat ahli muda', ap: 1, ip: 10, belia: 2, pengaruh: 2, maks: 2 },
      jentera: { ikon: '🗳️', nama: 'Turun jentera kempen', ap: 2, myr: 500, sokongan: 1, akar: 2, ip: 5, maks: 3 },
      media: { ikon: '📰', nama: 'Kenyataan media veteran', ap: 1, maks: 1 }
    },
    MEDIA: { sokong: { restu: 5 }, tekan: { pengaruh: 6, restu: -5, risiko: 20 } },
    BULANAN: { ap: 1, ipMalaysia: 3, susut: 1 },
    PIN: { ahli: 1, pengerusi: 2 }
  };

  function umno(p) { var PRb = modul('MyPolitikPRU', 'pru.js'); return !!(p && p.parti === 'UMNO' && !(PRb && PRb.dipecat && PRb.dipecat(p))); }   // v16.74 (baris 268): bukan bagi ahli Bebas
  function getV(p) {
    var x = p && p.veteran && typeof p.veteran === 'object' ? salin(p.veteran) : {};
    x.ahli = !!x.ahli; x.jawatan = x.jawatan || 'ahli'; x.pengaruh = Number(x.pengaruh) || 0; x.restu = isFinite(Number(x.restu)) && x.restu !== undefined ? Number(x.restu) : 50;
    x.kebajikan = Number(x.kebajikan) || 0; x.kali = x.kali || {}; x.npc = x.npc || {}; x.pernah = x.pernah || {};
    return x;
  }
  function kaliBulan(p, x, k) { return x.kali && x.kali.bulan === idx(p) ? (Number(x.kali[k]) || 0) : 0; }
  function tambahKali(p, x, k) { if (!x.kali || x.kali.bulan !== idx(p)) { x.kali = { bulan: idx(p) }; } x.kali[k] = (Number(x.kali[k]) || 0) + 1; x.aktif = idx(p); }
  function umur(p) { var H = HY(); return H && H.umurSemasa ? H.umurSemasa(p) : null; }
  function tahunAhli(p) { var k = p && p.keahlian; if (!k) { return 0; } return Math.floor((idx(p) - ((parseInt(k.sejakTahun, 10) || 0) * 12 + (parseInt(k.sejakBulan, 10) || 1))) / 12); }
  function pangkatSejarah(p) { var j = J(), a = j && j.pangkatTertinggi ? j.pangkatTertinggi(p) : 0; return Math.max(a, Number(p && p.jawatanTertinggi && p.jawatanTertinggi.pangkat) || 0, Number(p && p.pangkatUtamaLalu) || 0); }
  function pangkatKini(p) { var j = J(); return j && j.pangkatTertinggi ? j.pangkatTertinggi(p, 'utama') : 0; }
  function statusEtika(p) { var e = ET(); try { return e && e.getEtika ? e.getEtika(p).status : 'baik'; } catch (x) { return 'baik'; } }
  function namaJawatan(x) {
    if (!x || !x.ahli) { return ''; }
    if (x.malaysia) { return CONFIG.JAWATAN.malaysia.nama; }
    if (x.negeri) { return CONFIG.NEGERI.nama; }
    return x.jawatan === 'ahli' ? 'Ahli Veteran' : CONFIG.JAWATAN[x.jawatan].nama;
  }
  function pengerusi(x) { return !!(x && x.ahli && (x.jawatan === 'pengerusi' || x.negeri || x.malaysia)); }

  /* ---------- syarat ---------- */
  function syarat(p) {
    var u = umur(p), pk = pangkatSejarah(p), ta = tahunAhli(p), st = statusEtika(p), J0 = J();
    var tertinggi = p && p.jawatanTertinggi && p.jawatanTertinggi.jawatan ? p.jawatanTertinggi.jawatan : (J0 && J0.jawatanTertinggi ? J0.jawatanTertinggi(p) : '');
    var s = [
      { id: 'umur', teks: 'Umur ' + CONFIG.UMUR + ' tahun ke atas', ok: u !== null && u >= CONFIG.UMUR, nilai: u === null ? '–' : String(u) },
      { id: 'jasa', teks: 'Pernah Ketua Cawangan atau lebih tinggi, atau ahli ' + CONFIG.TAHUN_AHLI + ' tahun', ok: pk >= CONFIG.PANGKAT || ta >= CONFIG.TAHUN_AHLI, nilai: pk >= CONFIG.PANGKAT ? tertinggi : ta + ' tahun' },
      { id: 'disiplin', teks: 'Tidak digantung / dipecat', ok: st !== 'digantung' && st !== 'dipecat', nilai: '' }
    ];
    return { senarai: s, layak: umno(p) && s.every(function (c) { return c.ok; }) };
  }
  function sekatan(p, x) {
    if (!p || p.tamat) { return 'Kerjaya tamat.'; }
    if (!umno(p)) { return 'Untuk ahli UMNO sahaja.'; }
    if (!x.ahli) { return 'Sertai Veteran UMNO dahulu.'; }
    var st = statusEtika(p); if (st === 'digantung' || st === 'dipecat') { return 'Keahlian parti anda digantung / dipecat.'; }
    return '';
  }

  function sertai() {
    var Sv = S(), p = Sv.loadPlayer(), x = getV(p), sy = syarat(p);
    if (!umno(p)) { return { ok: false, ralat: 'Untuk ahli UMNO sahaja.' }; }
    if (x.ahli) { return { ok: false, ralat: 'Anda sudah ahli Veteran UMNO.' }; }
    if (!sy.layak) { return { ok: false, ralat: 'Belum layak menyertai Veteran UMNO.' }; }
    if ((Number(p.ap) || 0) < CONFIG.AP_SERTAI) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    x.ahli = true; x.sejak = idx(p); x.jawatan = 'ahli'; x.pengaruh = Math.max(x.pengaruh, 10 + Math.min(20, pangkatSejarah(p) * 2)); x.aktif = idx(p);
    var r = Sv.applyEffects({ ap: -CONFIG.AP_SERTAI }, { kiraTindakan: true, patch: { veteran: x }, log: { tindakan: 'veteran_sertai', nama: 'Sertai Veteran UMNO', peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: '🎖️ Anda kini Ahli Veteran UMNO Bahagian ' + (p.bahagian || '') + '.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- aktiviti ---------- */
  function musimPRU(p) { var a = p && p.pru && p.pru.aktif; return a && a.fasa !== 'keputusan' ? a : null; }
  function kunciMusim(p) { var a = musimPRU(p), pr = p.pru || {}; return a ? String(pr.tahunPRU || p.tahun) + '-' + String(pr.bulanPRU || '') + '-' + String(a.sebab || '') : ''; }
  function semakAktiviti(p, id, x) {
    x = x || getV(p); var a = CONFIG.AKTIVITI[id]; if (!a) { return 'Pilihan tidak sah.'; }
    var e = sekatan(p, x); if (e) { return e; }
    if (id === 'jentera') {
      if (!musimPRU(p)) { return 'Hanya semasa musim PRU / PRN.'; }
      if (x.jentera && x.jentera.musim === kunciMusim(p) && x.jentera.kali >= a.maks) { return 'Maksimum ' + a.maks + ' kali semusim.'; }
      if ((Number(p.myr) || 0) < a.myr) { return 'Dana tidak mencukupi.'; }
    } else if (kaliBulan(p, x, id) >= a.maks) { return a.maks === 1 ? 'Sekali sebulan sahaja.' : 'Maksimum ' + a.maks + ' kali sebulan.'; }
    if ((Number(p.ap) || 0) < a.ap) { return 'AP tidak mencukupi.'; }
    return '';
  }
  function kesanMedia(p, patch, belia) { var M = modul('MyPolitikMedia', 'media.js'), d = M && M.getMedia ? salin(M.getMedia(p)) : salin(p.media || {}); d.belia = clamp((Number(d.belia) || 0) + belia, 0, 100); patch.media = d; }
  /** id: 'kebajikan' | 'nasihat' | 'jentera' | 'media' (o.arah 'sokong' | 'tekan'). o.rng untuk ujian. */
  function aktiviti(id, o) {
    o = o || {};
    var Sv = S(), p = Sv.loadPlayer(), x = getV(p), e = semakAktiviti(p, id, x); if (e) { return { ok: false, ralat: e }; }
    var a = CONFIG.AKTIVITI[id], kes = { ap: -a.ap }, patch = {}, ms = a.ikon + ' ' + a.nama + ': ', Et = ET();
    if (id === 'kebajikan') {
      kes.reputasi = a.reputasi; kes.kesetiaan = { akarUmbi: a.akar }; x.pengaruh = clamp(x.pengaruh + a.pengaruh, 0, 100); x.kebajikan += 1;
      if (Et && Et.selepasTindakanBersih) { patch.etika = Et.selepasTindakanBersih(p, { modal: 1 }); }
      ms += 'Reputasi +' + a.reputasi + ', Sokongan Akar Umbi +' + a.akar + ', pengaruh veteran +' + a.pengaruh + '.';
    } else if (id === 'nasihat') {
      kes.ip = a.ip; kesanMedia(p, patch, a.belia); x.pengaruh = clamp(x.pengaruh + a.pengaruh, 0, 100);
      ms += 'IP +' + a.ip + ', Sokongan Belia +' + a.belia + ', pengaruh veteran +' + a.pengaruh + '.';
    } else if (id === 'jentera') {
      kes.myr = -a.myr; var k = kunciMusim(p); x.jentera = x.jentera && x.jentera.musim === k ? x.jentera : { musim: k, kali: 0 }; x.jentera.kali += 1;
      var ak = musimPRU(p);
      if (ak && typeof ak.voterSupport === 'number' && ak.candidateType && ak.candidateType !== 'NONE') {
        var pr = salin(p.pru); pr.aktif.voterSupport = clamp(pr.aktif.voterSupport + a.sokongan, 10, 70); pr.aktif.bonusVeteran = (Number(pr.aktif.bonusVeteran) || 0) + a.sokongan; patch.pru = pr;
        ms += 'sokongan pengundi kempen anda +' + a.sokongan + '.';
      } else { kes.kesetiaan = { akarUmbi: a.akar }; kes.ip = a.ip; ms += 'jentera parti di Bahagian diperkukuh: Sokongan Akar Umbi +' + a.akar + ', IP +' + a.ip + '.'; }
    } else if (id === 'media') {
      var arah = o.arah === 'tekan' ? 'tekan' : 'sokong', M = CONFIG.MEDIA[arah];
      x.restu = clamp(x.restu + M.restu, 0, 100);
      if (arah === 'sokong') { ms += 'anda menyokong kepimpinan Presiden. Restu Presiden +' + M.restu + '.'; }
      else {
        x.pengaruh = clamp(x.pengaruh + M.pengaruh, 0, 100); ms += 'anda menekan kepimpinan Presiden. Pengaruh veteran +' + M.pengaruh + ', Restu Presiden ' + M.restu + '.';
        if (Et && Et.selepasAktiviti) { var ea = Et.selepasAktiviti(p, { tahap: 'kelabu', risiko: M.risiko, tambahRisiko: 5, berat: 1, perkara: 'Kenyataan media veteran mengkritik kepimpinan parti', fasal: 'Fasal 20.13' }, { rng: o.rng }); patch.etika = ea.etika; if (ea.mesej) { ms += ' ' + ea.mesej; } }
      }
    }
    if (id !== 'jentera') { tambahKali(p, x, id); } else { x.aktif = idx(p); }
    patch.veteran = x;
    var res = Sv.applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'veteran_' + id, nama: 'Veteran UMNO: ' + a.nama, peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: ms } : { ok: false, ralat: res.ralat };
  }

  /* ---------- pemilihan (enjin MyPolitikElection) ---------- */
  function tahunPilih(p) { var e = E(); return !!(e && e.adalahTahunPemilihan && e.adalahTahunPemilihan(p.tahun)); }
  function tahunSeterusnya(p) { var e = E(), t = parseInt(p.tahun, 10); if (!e || !e.tahunPemilihanSeterusnya) { return t; } var n = e.tahunPemilihanSeterusnya(t); return n === t && Number(p.bulan) >= CONFIG.BULAN.konvensyen ? e.tahunPemilihanSeterusnya(t + 1) : n; }
  function peringkatKod(kod) { return kod === 'malaysia' ? 'malaysia' : 'bahagian'; }
  function bulanUndi(kod) { return kod === 'malaysia' ? CONFIG.BULAN.konvensyen : CONFIG.BULAN.bahagian; }
  function semakDaftar(p, kod, x) {
    x = x || getV(p); var d = CONFIG.JAWATAN[kod]; if (!d) { return 'Jawatan tidak sah.'; }
    var e = sekatan(p, x); if (e) { return e; }
    if (!tahunPilih(p)) { return 'Pemilihan Veteran pada tahun pemilihan ' + tahunSeterusnya(p) + '.'; }
    if (x.calon && x.calon.tahun === Number(p.tahun) && !x.calon.selesai) { return 'Anda sudah calon ' + CONFIG.JAWATAN[x.calon.kod].nama + '.'; }
    if (kod === 'malaysia') {
      var b = Number(p.bulan); if (b <= CONFIG.BULAN.bahagian || b >= CONFIG.BULAN.konvensyen) { return 'Pencalonan Konvensyen dibuka bulan ' + (CONFIG.BULAN.bahagian + 1) + '–' + (CONFIG.BULAN.konvensyen - 1) + '.'; }
      if (x.jawatan !== 'pengerusi') { return 'Perlu jawatan Pengerusi Veteran Bahagian.'; }
    } else if (Number(p.bulan) >= CONFIG.BULAN.bahagian) { return 'Pencalonan Bahagian ditutup (bulan ' + CONFIG.BULAN.bahagian + ').'; }
    if (d.bebas && pangkatKini(p) >= CONFIG.PANGKAT_HAD) { return 'Tidak boleh serentak Ketua Bahagian ke atas.'; }
    if ((Number(p.ap) || 0) < CONFIG.AP.daftar) { return 'AP tidak mencukupi.'; }
    return '';
  }
  function kekuatan(p, x, kod) {
    var c = x.calon || {}, sk = CONFIG.IP_SKALA[peringkatKod(kod)], ipS = Math.min(100, 100 * (Number(p.ip) || 0) / sk);
    var v = ipS * 0.25 + x.pengaruh * 0.35 + (Number(c.kempen) || 0) * 0.25 + x.restu * 0.15 + Math.min(10, pangkatSejarah(p));
    if (c.penyandang) { v += CONFIG.PENYANDANG; }
    if (kod === 'malaysia' && x.negeri) { v += 5; }
    return clamp(v, 0, 100);
  }
  function pemilih(p, kod) { if (kod === 'malaysia') { return CONFIG.PEMILIH.malaysia; } var bc = p && p.bahagianInfo && p.bahagianInfo.bilCawangan; return CONFIG.PEMILIH.perCawangan * (Number(bc) || CONFIG.PEMILIH.cawangan); }
  function npcCalon(p, kod, n) {
    var r = benih(p, 'calon|' + p.tahun + '|' + kod), D = DT(), d = CONFIG.JAWATAN[kod], out = [];
    for (var i = 0; i < n; i++) { var nm; try { nm = D && D.janaNama ? D.janaNama(r, r() < 0.15 ? 'P' : 'L', kod === 'malaysia' ? 'pusat' : 'bahagian', { senior: true }) : 'Veteran NPC ' + (i + 1); } catch (e) { nm = 'Veteran NPC ' + (i + 1); } out.push({ nama: nm, kekuatan: clamp(Math.round(normal(r, 44 + d.aras, 12)), 5, 95) }); }
    return out;
  }
  function daftar(kod) {
    var Sv = S(), p = Sv.loadPlayer(), x = getV(p), e = semakDaftar(p, kod, x); if (e) { return { ok: false, ralat: e }; }
    var d = CONFIG.JAWATAN[kod], peny = kod === 'malaysia' ? !!x.malaysia : x.jawatan === kod;
    x.calon = { kod: kod, tahun: Number(p.tahun), kempen: 0, runding: false, penyandang: peny, npc: npcCalon(p, kod, d.kerusi + d.pesaing - 1) };
    var r = Sv.applyEffects({ ap: -CONFIG.AP.daftar }, { kiraTindakan: true, patch: { veteran: x }, log: { tindakan: 'veteran_daftar', nama: 'Calon ' + d.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: '🗳️ Anda mendaftar sebagai calon ' + d.nama + '. Pengundian bulan ' + bulanUndi(kod) + '.' } : { ok: false, ralat: r.ralat };
  }
  function calonAktif(p, x) { var c = x.calon; return c && !c.selesai && c.tahun === Number(p.tahun) ? c : null; }
  function kempen() {
    var Sv = S(), p = Sv.loadPlayer(), x = getV(p), c = calonAktif(p, x), e = sekatan(p, x);
    if (e) { return { ok: false, ralat: e }; } if (!c) { return { ok: false, ralat: 'Tiada pencalonan aktif.' }; }
    if (c.kempen >= 100) { return { ok: false, ralat: 'Kempen sudah maksimum.' }; }
    if ((Number(p.ap) || 0) < CONFIG.AP.kempen) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    c.kempen = Math.min(100, c.kempen + CONFIG.KEMPEN_MATA); x.aktif = idx(p);
    var r = Sv.applyEffects({ ap: -CONFIG.AP.kempen }, { kiraTindakan: true, patch: { veteran: x }, log: { tindakan: 'veteran_kempen', nama: 'Kempen ' + CONFIG.JAWATAN[c.kod].nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: '📣 Kempen veteran: mata kempen ' + c.kempen + ' / 100.' } : { ok: false, ralat: r.ralat };
  }
  function runding(o) {
    var Sv = S(), p = Sv.loadPlayer(), x = getV(p), c = calonAktif(p, x), e = sekatan(p, x), R = CONFIG.RUNDING;
    if (e) { return { ok: false, ralat: e }; } if (!c) { return { ok: false, ralat: 'Tiada pencalonan aktif.' }; }
    if (c.runding) { return { ok: false, ralat: 'Rundingan sudah dibuat.' }; }
    if (!c.npc.length) { return { ok: false, ralat: 'Tiada pencabar.' }; }
    if ((Number(p.myr) || 0) < R.myr) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
    var r = (o && o.rng) || Math.random, kuat = c.npc.slice().sort(function (a, b) { return b.kekuatan - a.kekuatan; })[0], ok = r() < clamp((x.pengaruh / 100) * R.faktor + 0.1, 0.1, 0.8);
    c.runding = true; var ms;
    if (ok) { c.npc = c.npc.filter(function (n) { return n !== kuat && n.nama !== kuat.nama; }); ms = '🤝 ' + kuat.nama + ' bersetuju menarik diri.'; } else { ms = '🤝 ' + kuat.nama + ' menolak untuk menarik diri.'; }
    var res = Sv.applyEffects({ myr: -R.myr }, { kiraTindakan: false, patch: { veteran: x }, log: { tindakan: 'veteran_runding', nama: 'Rundingan pemilihan veteran', peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: ms, berjaya: ok } : { ok: false, ralat: res.ralat };
  }
  function tarikBalik() {
    var Sv = S(), p = Sv.loadPlayer(), x = getV(p); if (!calonAktif(p, x)) { return { ok: false, ralat: 'Tiada pencalonan aktif.' }; }
    var nm = CONFIG.JAWATAN[x.calon.kod].nama; x.calon = null;
    var r = Sv.applyEffects({}, { kiraTindakan: false, patch: { veteran: x } });
    return r.ok ? { ok: true, mesej: 'Pencalonan ' + nm + ' ditarik balik.' } : { ok: false, ralat: r.ralat };
  }
  function senaraiCalon(p, x, c) { return [{ nama: p.nama || 'Anda', pemain: true, kekuatan: kekuatan(p, x, c.kod) }].concat(c.npc.map(function (n) { return { nama: n.nama, pemain: false, kekuatan: n.kekuatan }; })); }
  /** Anggaran peluang menang (%) dengan enjin undi yang sama (MyPolitikElection.undi). */
  function peluang(p, x) {
    x = x || getV(p); var c = calonAktif(p, x), e = E(); if (!c || !e || !e.undi) { return null; }
    var d = CONFIG.JAWATAN[c.kod], cal = senaraiCalon(p, x, c), pm = pemilih(p, c.kod), r = benih(p, 'anggar|' + idx(p) + '|' + c.kempen), m = 0, N = 200;
    for (var i = 0; i < N; i++) { var h = e.undi(cal, d.kerusi, pm, r); if (h.jadual.some(function (j) { return j.pemain && j.menang; })) { m++; } }
    var pc = Math.round(m / N * 100);
    return { peratus: pc, label: e.labelPeluang ? e.labelPeluang(pc) : '', kekuatan: Math.round(cal[0].kekuatan), pemilih: pm, calon: cal.length };
  }
  function selesaikan(p, x, kes, ev, rng) {
    var c = x.calon, d = CONFIG.JAWATAN[c.kod], e = E(), cal = senaraiCalon(p, x, c), h = e.undi(cal, d.kerusi, pemilih(p, c.kod), rng);
    var me = h.jadual.filter(function (j) { return j.pemain; })[0], menang = !!(me && me.menang);
    c.selesai = true;
    x.keputusan = { kod: c.kod, tahun: c.tahun, menang: menang, hadir: h.hadir, jadual: h.jadual.slice(0, 6).map(function (j) { return { nama: j.nama, undi: j.undi, menang: j.menang, pemain: !!j.pemain }; }) };
    if (menang) {
      if (c.kod === 'malaysia') { x.malaysia = true; x.pernah.malaysia = true; } else { x.jawatan = c.kod; if (c.kod === 'pengerusi') { x.pernah.pengerusi = true; } }
      kes.ip = (kes.ip || 0) + d.ip; x.pengaruh = clamp(x.pengaruh + d.pengaruh, 0, 100);
      if (d.perwakilan) { kes.kesetiaan = { perwakilan: d.perwakilan }; } if (d.reputasi) { kes.reputasi = (kes.reputasi || 0) + d.reputasi; }
      ev.push({ jenis: 'veteran', mesej: '🎖️ Anda menang ' + d.nama + ' (' + fmt(me.undi) + ' undi). IP +' + d.ip + '.' });
    } else {
      if (c.kod === 'malaysia') { x.malaysia = false; } else { x.jawatan = 'ahli'; }   // semua jawatan Bahagian dipilih semula serentak
      ev.push({ jenis: 'veteran', mesej: '🎖️ Anda kalah dalam pemilihan ' + d.nama + ' (' + fmt(me ? me.undi : 0) + ' undi).' });
    }
    return menang;
  }

  /* ---------- NPC pemegang jawatan (Struktur) ---------- */
  function namaNPC(p, k, tahun) { var r = benih(p, 'npc|' + k + '|' + tahun), D = DT(); try { return D && D.janaNama ? D.janaNama(r, 'L', k === 'malaysia' ? 'pusat' : 'bahagian', { senior: true }) : 'Veteran NPC'; } catch (e) { return 'Veteran NPC'; } }
  /** Nama NPC yang menang pertandingan yang ditandingi pemain (supaya Struktur sepadan dengan keputusan). */
  function pemenangNPC(x, t, kod) { var k = x.keputusan; if (!k || k.tahun !== t || k.kod !== kod || k.menang) { return ''; } var w = (k.jadual || []).filter(function (j) { return j.menang && !j.pemain; })[0]; return w ? w.nama : ''; }
  function kitar(p) { var e = E(), t = parseInt(p.tahun, 10); return e && e.tahunPemilihanLepas ? (e.tahunPemilihanLepas(t) || t) : t; }
  function npcPemegang(p, x, k) { var t = kitar(p); return x.npc[k] && x.npc[k].tahun === t ? x.npc[k].nama : namaNPC(p, k, t); }

  /* ---------- bulanan ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !p.veteran || !umno(p)) { return { peristiwa: ev }; }
    var x = getV(p); if (!x.ahli) { return { peristiwa: ev }; }
    var rng = (o && o.rng) || benih(p, 'bulan|' + idx(p)), kes = {}, b = Number(p.bulan), t = Number(p.tahun), pilih = tahunPilih(p);
    var st = statusEtika(p);
    if (st === 'dipecat') { ev.push({ jenis: 'veteran', mesej: '🎖️ Keahlian Veteran UMNO anda tamat kerana keahlian parti dipecat.' }); Sv.applyEffects({}, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: { veteran: { ahli: false, pernah: x.pernah, kebajikan: x.kebajikan } } }); return { peristiwa: ev }; }
    // had: Pengerusi Veteran tidak boleh serentak Ketua Bahagian ke atas
    if (pengerusi(x) && pangkatKini(p) >= CONFIG.PANGKAT_HAD) { x.jawatan = 'ahli'; x.negeri = false; x.malaysia = false; ev.push({ jenis: 'veteran', mesej: '🎖️ Anda melepaskan jawatan Pengerusi Veteran kerana kini memegang jawatan Ketua Bahagian ke atas.' }); }
    // pemilihan Bahagian / Konvensyen
    var c = x.calon;
    if (c && !c.selesai && (t > c.tahun || b >= bulanUndi(c.kod))) { selesaikan(p, x, kes, ev, rng); }
    if (pilih && b === CONFIG.BULAN.bahagian && !(x.lupus && x.lupus.b === t)) {
      x.lupus = { b: t, m: x.lupus && x.lupus.m };
      var daftarB = x.keputusan && x.keputusan.tahun === t && x.keputusan.kod !== 'malaysia';
      if (x.jawatan !== 'ahli' && !daftarB) { ev.push({ jenis: 'veteran', mesej: '🎖️ Penggal ' + CONFIG.JAWATAN[x.jawatan].nama + ' tamat (tidak bertanding semula).' }); x.jawatan = 'ahli'; }
      x.npc.pengerusi = { tahun: t, nama: pemenangNPC(x, t, 'pengerusi') || namaNPC(p, 'pengerusi', t) };
      if (x.jawatan !== 'pengerusi') { x.negeri = false; }
    }
    if (pilih && b === CONFIG.BULAN.konvensyen && !(x.lupus && x.lupus.m === t)) {
      x.lupus = { b: x.lupus && x.lupus.b, m: t };
      var daftarM = x.keputusan && x.keputusan.tahun === t && x.keputusan.kod === 'malaysia';
      if (x.malaysia && !daftarM) { x.malaysia = false; ev.push({ jenis: 'veteran', mesej: '🎖️ Penggal Pengerusi Veteran UMNO Malaysia tamat (tidak bertanding semula).' }); }
      x.npc.malaysia = { tahun: t, nama: pemenangNPC(x, t, 'malaysia') || namaNPC(p, 'malaysia', t) };
      if (!x.malaysia) { ev.push({ jenis: 'veteran', mesej: '🎖️ Konvensyen Veteran UMNO: ' + x.npc.malaysia.nama + ' dipilih Pengerusi Veteran UMNO Malaysia (Ahli MKT Dilantik).' }); }
      // lantikan Pengerusi Veteran Negeri
      x.negeri = false;
      if (x.jawatan === 'pengerusi' && !x.malaysia) {
        var pl = clamp(CONFIG.NEGERI.asas + x.pengaruh / 200 + x.restu / 400, 0.1, 0.85);
        if (rng() < pl) { x.negeri = true; x.pernah.negeri = true; kes.ip = (kes.ip || 0) + CONFIG.NEGERI.ip; x.pengaruh = clamp(x.pengaruh + CONFIG.NEGERI.pengaruh, 0, 100); ev.push({ jenis: 'veteran', mesej: '🎖️ Anda dilantik ' + CONFIG.NEGERI.nama + ' ' + (p.negeri || '') + ' (ahli Badan Perhubungan). IP +' + CONFIG.NEGERI.ip + '.' }); }
      }
      x.npc.negeri = { tahun: t, nama: namaNPC(p, 'negeri', t) };
    }
    // kesan bulanan
    if (pengerusi(x) && st !== 'digantung') { kes.ap = (kes.ap || 0) + CONFIG.BULANAN.ap; }
    if (x.malaysia && st !== 'digantung') { kes.ip = (kes.ip || 0) + CONFIG.BULANAN.ipMalaysia; }
    if (x.aktif !== idx(p) - 1 && x.aktif !== idx(p)) { x.pengaruh = clamp(x.pengaruh - CONFIG.BULANAN.susut, 0, 100); }
    Sv.applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: { veteran: x } });
    return { peristiwa: ev };
  }

  /* ---------- integrasi ---------- */
  /** Bonus sokongan permulaan kempen PRU (js/pru.js): ahli +1, Pengerusi Veteran +2. */
  function bonusKempen(p) { if (!umno(p) || !p.veteran) { return 0; } var x = getV(p); return !x.ahli ? 0 : pengerusi(x) ? 2 : 1; }
  /** Pin pingat pada avatar: 0 tiada, 1 ahli, 2 Pengerusi. */
  function tahapPin(p) { if (!umno(p) || !p || !p.veteran) { return 0; } var x = getV(p); return !x.ahli ? 0 : pengerusi(x) ? CONFIG.PIN.pengerusi : CONFIG.PIN.ahli; }
  function pingatSVG(w, tebal) {
    return '<svg class="vt-pingat" width="' + w + '" height="' + Math.round(w * 1.3) + '" viewBox="0 0 40 52" aria-hidden="true"><path d="M8 0h10l6 18h-10z" fill="#C8102E"/><path d="M22 0h10l-6 18h-10z" fill="#fff" stroke="#111" stroke-width="1"/><path d="M18 0h4l2 18h-8z" fill="#F2B705"/>' +
      '<circle cx="20" cy="34" r="15" fill="#F2B705" stroke="#8A6400" stroke-width="' + (tebal ? 4 : 2.5) + '"/><circle cx="20" cy="34" r="10.5" fill="none" stroke="#8A6400" stroke-width="1.2"/><path d="M20 25.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z" fill="#C8102E"/></svg>';
  }
  /** Lencana header: keahlian + jawatan veteran (HTML). */
  function lencanaHTML(p) {
    var tp = tahapPin(p); if (!tp) { return ''; }
    var x = getV(p), jw = x.jawatan !== 'ahli' || x.negeri || x.malaysia ? namaJawatan(x) : '';
    return ' <span class="badge-veteran" title="Veteran UMNO">' + pingatSVG(12, tp === 2) + '<span>Veteran UMNO</span></span>' + (jw ? ' <span class="badge-office badge-office--veteran">' + jw + '</span>' : '');
  }
  function htmlStruktur(p) {
    if (!umno(p)) { return ''; }
    var x = getV(p), esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var baris = function (jw, nm, pemain, tag) { return '<div class="org-baris' + (pemain ? ' is-anda' : '') + '"><span><span>' + esc(jw) + '</span>' + (tag ? ' <span class="org-tag">' + esc(tag) + '</span>' : '') + '</span><span><span data-i18n-skip>' + esc(nm) + '</span>' + (pemain ? ' <span>(anda)</span>' : '') + '</span></div>'; };
    return '<div><h3 class="org-h">🎖️ Veteran UMNO</h3>' +
      baris(CONFIG.JAWATAN.malaysia.nama, x.malaysia ? p.nama : npcPemegang(p, x, 'malaysia'), !!x.malaysia, 'Ahli MKT Dilantik') +
      baris(CONFIG.NEGERI.nama, x.negeri ? p.nama : npcPemegang(p, x, 'negeri'), !!x.negeri, 'Badan Perhubungan') +
      baris(CONFIG.JAWATAN.pengerusi.nama, x.ahli && x.jawatan === 'pengerusi' ? p.nama : npcPemegang(p, x, 'pengerusi'), !!(x.ahli && x.jawatan === 'pengerusi'), 'AJK UMNO Bahagian') + '</div>';
  }

  function ringkasan(p) {
    var x = getV(p), sy = syarat(p), c = calonAktif(p, x), b = Number(p.bulan);
    return {
      umno: umno(p), x: x, syarat: sy, ahli: x.ahli, jawatan: namaJawatan(x), pengerusi: pengerusi(x), tanpaJawatanParti: !(J() && J().getJawatan && J().getJawatan(p).length),
      tahunPilih: tahunPilih(p), tahunSeterusnya: tahunSeterusnya(p), calon: c, peluang: c ? peluang(p, x) : null, keputusan: x.keputusan,
      aktiviti: Object.keys(CONFIG.AKTIVITI).map(function (id) { var e = semakAktiviti(p, id, x); return Object.assign({ id: id, boleh: !e, sebab: e, kali: id === 'jentera' ? (x.jentera && x.jentera.musim === kunciMusim(p) ? x.jentera.kali : 0) : kaliBulan(p, x, id) }, CONFIG.AKTIVITI[id]); }),
      daftar: Object.keys(CONFIG.JAWATAN).map(function (k) { var e = semakDaftar(p, k, x), d = CONFIG.JAWATAN[k]; return { kod: k, nama: d.nama, kerusi: d.kerusi, calon: d.kerusi + d.pesaing, boleh: !e, sebab: e }; }),
      fasa: !tahunPilih(p) ? 'tutup' : b < CONFIG.BULAN.bahagian ? 'bahagian' : b < CONFIG.BULAN.konvensyen ? 'konvensyen' : 'selesai',
      npc: { malaysia: npcPemegang(p, x, 'malaysia') }
    };
  }

  return { CONFIG: CONFIG, getV: getV, syarat: syarat, sertai: sertai, semakAktiviti: semakAktiviti, aktiviti: aktiviti, semakDaftar: semakDaftar, daftar: daftar, kempen: kempen, runding: runding, tarikBalik: tarikBalik,
    kekuatan: kekuatan, peluang: peluang, prosesBulan: prosesBulan, bonusKempen: bonusKempen, tahapPin: tahapPin, pingatSVG: pingatSVG, lencanaHTML: lencanaHTML, htmlStruktur: htmlStruktur, namaJawatan: namaJawatan, ringkasan: ringkasan };
});
/* js/bebas.js */
;/* ==========================================================================
   Nusa Politik — js/bebas.js   (v15.17, mockup v15.17-bebas)
   Wakil rakyat Bebas (menang PRU / PRK sebagai calon Bebas): pilih kedudukan di Dewan
   - 🤝 Mesra kerajaan: status kerajaan (peruntukan kawasan penuh), Imej Awam −3, peluang tawaran Pengerusi GLC;
     wajib menyokong kerajaan: "Bangkang keras" dalam perbahasan = amaran, kali kedua sokongan ditarik.
   - ⚖️ Pembangkang bebas: Imej Awam +2, bebas mengundi, peruntukan ×0.4.
   Pilih semula setiap penggal baharu (kerajaan baharu); tukar sekali setahun (2 AP, Imej Awam −2).
   ANDAIAN: angka kesan ialah penyeimbang simulasi. Semua NPC / GLC rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikBebas = api; if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof self !== 'undefined' ? self : (typeof globalThis !== 'undefined' ? globalThis : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* abai */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function MD() { return modul('MyPolitikMedia', 'media.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return o === undefined || o === null ? o : JSON.parse(JSON.stringify(o)); }
  function rngLalai() { return Math.random(); }

  var CONFIG = {
    MESRA: { imej: -3 }, PEMBANGKANG: { imej: 2 }, BERKECUALI: { imej: 0 }, LANTIK: { reputasi: 60, skop: { kerajaan: 'semua', berkecuali: 'badan', pembangkang: 'swasta' } },
    TUKAR: { ap: 2, imej: -2 },
    LANGGAR: { maks: 2 },
    GLC: { peluang: 0.12, bulan: 1, elaun: 4000, ip: 3,
      nama: ['Lembaga Kemajuan Wilayah Rekaan', 'Perbadanan Pembangunan Usahawan Bandar', 'Lembaga Perumahan Rakyat Bersepadu', 'Perbadanan Air & Tenaga Luar Bandar', 'Lembaga Pemasaran Hasil Tani'] }
  };

  function penggal(p) { var P = PRU(), r = P && P.getPRU ? P.getPRU(p) : null; return r && r.mulaIdx ? r.mulaIdx : 0; }
  function getPru(p) { var P = PRU(); return P && P.getPRU ? P.getPRU(p) : (p.pru || {}); }
  /** Status wakil rakyat yang menang sebagai Bebas. */
  function statusBebas(p) { var r = getPru(p); return [r.status, r.statusKedua].filter(function (s) { return s && s.bebas && (s.jenis === 'MP' || s.jenis === 'ADUN'); }); }
  function getX(p) { var x = p && p.bebasDewan && typeof p.bebasDewan === 'object' ? salin(p.bebasDewan) : {}; x.langgar = Number(x.langgar) || 0; return x; }
  function sikap(p) { var s = statusBebas(p)[0]; return s ? (s.sikap || null) : null; }
  /** Perlu memilih kedudukan: wakil Bebas yang belum memilih, atau penggal baharu sejak pilihan terakhir. */
  function perluPilih(p) { if (!p || p.tamat) { return false; } var pg = penggal(p); return statusBebas(p).some(function (s) { return !s.sikap || (pg && s.sikapPenggal !== pg); }); }
  function ubahImej(p, patch, n) { var M = MD(), d = salin(M && M.getMedia ? M.getMedia(p) : (p.media || {})) || {}; d.persepsi = clamp((Number(d.persepsi) || 0) - n, 0, 100); patch.media = d; }

  function CS(s0) { return s0 === 'kerajaan' ? CONFIG.MESRA : s0 === 'berkecuali' ? CONFIG.BERKECUALI : CONFIG.PEMBANGKANG; }
  function GL() { return modul('MyPolitikGLC', 'glc.js'); }
  function terap(p, s0, patch) {
    if (GL() && GL().tutupBebas && sikap(p) && sikap(p) !== s0) { var gb = GL().tutupBebas(p); if (gb) { patch.glc = gb; } }   // v16.56: tukar pihak menamatkan lantikan
    var r = salin(getPru(p)), pg = penggal(p);
    [r.status, r.statusKedua].forEach(function (s) { if (s && s.bebas && (s.jenis === 'MP' || s.jenis === 'ADUN')) { s.sikap = s0; s.kerajaan = s0 === 'kerajaan'; s.sikapPenggal = pg; s.sikapTahun = p.tahun; } });
    patch.pru = r;
  }
  /** s0: 'kerajaan' | 'pembangkang' (pilihan selepas menang / penggal baharu). */
  function pilih(s0) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    if (['kerajaan', 'berkecuali', 'pembangkang'].indexOf(s0) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (!statusBebas(p).length) { return { ok: false, ralat: 'Anda bukan wakil rakyat Bebas.' }; }
    if (!perluPilih(p)) { return { ok: false, ralat: 'Kedudukan sudah dipilih. Tukar di kad Wakil Rakyat Bebas.' }; }
    var patch = {}, x = getX(p), C = CS(s0); terap(p, s0, patch); ubahImej(p, patch, C.imej); x.langgar = 0; patch.bebasDewan = x;
    var h = Sv.applyEffects({}, { kiraTindakan: false, patch: patch, log: { tindakan: 'bebas_sikap', nama: s0 === 'berkecuali' ? 'Wakil Bebas berkecuali' : s0 === 'kerajaan' ? 'Wakil Bebas mesra kerajaan' : 'Wakil Bebas pembangkang', peringkat: 'ahli' } });
    if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    return { ok: true, mesej: s0 === 'berkecuali' ? '🕊️ Anda kini wakil Bebas berkecuali: mengundi ikut isu.' : s0 === 'kerajaan' ? '🤝 Anda kini wakil Bebas mesra kerajaan: peruntukan kawasan penuh, Imej Awam ' + C.imej + '.' : '⚖️ Anda kini wakil Bebas pembangkang: bebas mengundi, Imej Awam +' + C.imej + '.' };
  }
  function semakTukar(p) {
    if (!statusBebas(p).length) { return 'Anda bukan wakil rakyat Bebas.'; }
    if (perluPilih(p)) { return 'Pilih kedudukan anda dahulu.'; }
    var x = getX(p); if (x.tukarTahun === p.tahun) { return 'Sekali setahun sahaja.'; }
    if ((Number(p.ap) || 0) < CONFIG.TUKAR.ap) { return 'AP tidak mencukupi.'; }
    return '';
  }
  function tukar(ke0) {
    var Sv = S(), p = Sv.loadPlayer(), e = semakTukar(p); if (e) { return { ok: false, ralat: e }; }
    var ke = ['kerajaan', 'berkecuali', 'pembangkang'].indexOf(ke0) >= 0 ? ke0 : sikap(p) === 'kerajaan' ? 'pembangkang' : 'kerajaan', patch = {}, x = getX(p), C = CS(ke); if (ke === sikap(p)) { return { ok: false, ralat: 'Ini kedudukan anda sekarang.' }; }
    terap(p, ke, patch); ubahImej(p, patch, C.imej + CONFIG.TUKAR.imej); x.tukarTahun = p.tahun; x.langgar = 0; if (ke !== 'kerajaan') { x.glc = null; } patch.bebasDewan = x;
    var h = Sv.applyEffects({ ap: -CONFIG.TUKAR.ap }, { kiraTindakan: true, patch: patch, log: { tindakan: 'bebas_tukar', nama: 'Tukar kedudukan wakil Bebas', peringkat: 'ahli' } });
    if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var im = C.imej + CONFIG.TUKAR.imej;
    return { ok: true, mesej: (ke === 'berkecuali' ? '🕊️ Anda beralih menjadi wakil Bebas berkecuali.' : ke === 'kerajaan' ? '🤝 Anda beralih menjadi wakil Bebas mesra kerajaan.' : '⚖️ Anda beralih menjadi wakil Bebas pembangkang.') + ' Imej Awam ' + (im >= 0 ? '+' : '') + im + ' (dilihat tidak konsisten).' };
  }
  /** v16.56 (baris 182): permohonan lantikan lembaga pengarah untuk wakil Bebas. */
  function lantikan(p) {
    var s0 = sikap(p), x = getX(p), SP = modul('MyPolitikSPRM', 'sprm.js'), sp = null, g = GL() ? GL().getGLC(p) : {}; try { sp = SP ? SP.getSPRM(p) : null; } catch (e) { sp = null; }
    var syarat = [{ ok: statusBebas(p).length > 0, teks: 'Menang kerusi Parlimen atau DUN' }, { ok: (Number(p.reputasi) || 0) >= CONFIG.LANTIK.reputasi, teks: 'Reputasi ' + CONFIG.LANTIK.reputasi + ' ke atas' }, { ok: !(sp && (sp.kes || sp.audit)), teks: 'Tiada kes SPRM' }];
    var sebab = !s0 || perluPilih(p) ? 'Pilih kedudukan anda dahulu.' : g.jawatan ? 'Anda sudah memegang jawatan GLC.' : g.lobi ? 'Lantikan sudah dibuka di Jawatan & Aset Luar.' : x.mohonTahun === p.tahun ? 'Sekali setahun sahaja.' : syarat.some(function (z) { return !z.ok; }) ? 'Syarat belum cukup.' : '';
    return { skop: s0 ? CONFIG.LANTIK.skop[s0] : null, syarat: syarat, sebab: sebab, jawatan: g.jawatan && g.jawatan.bebas ? g.jawatan.nama : '' };
  }
  function mohonLantikan() {
    var Sv = S(), p = Sv.loadPlayer(), l = lantikan(p); if (l.sebab || !l.skop) { return { ok: false, ralat: l.sebab || 'Tidak sah.' }; }
    var x = getX(p); x.mohonTahun = p.tahun; Sv.applyEffects({}, { kiraTindakan: false, patch: { bebasDewan: x } }); var r = GL().bukaBebas(l.skop); return r.ok ? { ok: true, mesej: 'Lantikan dibuka. Pilih jawatan di Jawatan & Aset Luar.' } : { ok: false, ralat: 'Gagal.' };
  }
  /** Dipanggil apabila wakil Bebas mesra kerajaan membangkang kerajaan dalam Dewan (perbahasan "Bangkang keras"). */
  function langgar(p0) {
    var Sv = S(), p = p0 || Sv.loadPlayer(); if (sikap(p) !== 'kerajaan') { return null; }
    var x = getX(p), patch = {}; x.langgar += 1;
    if (x.langgar >= CONFIG.LANGGAR.maks) {
      terap(p, 'pembangkang', patch); x.langgar = 0; x.glc = null; patch.bebasDewan = x; Sv.applyEffects({}, { kiraTindakan: false, patch: patch });
      return '🧍 Kerajaan menarik sokongan terhadap anda kerana membangkang dalam Dewan: kini wakil Bebas pembangkang (peruntukan kawasan ×0.4).';
    }
    patch.bebasDewan = x; Sv.applyEffects({}, { kiraTindakan: false, patch: patch });
    return '⚠️ Amaran kerajaan: wakil Bebas mesra kerajaan dijangka menyokong kerajaan. Sekali lagi, sokongan ditarik.';
  }
  /** Bulanan: elaun Pengerusi GLC; tawaran GLC (Januari) untuk wakil Bebas mesra kerajaan. */
  function prosesBulan(o) {
    var Sv = S(), p = Sv.loadPlayer(), ev = []; if (!p || p.tamat || !statusBebas(p).length) { return { peristiwa: ev }; }
    var x = getX(p), r = (o && o.rng) || rngLalai, kes = {}, ubah = false, C = CONFIG.GLC;
    if (x.glc && sikap(p) !== 'kerajaan') { x.glc = null; ubah = true; }
    if (x.glc) { kes.myr = C.elaun; kes.ip = C.ip; ubah = true; }
    if (sikap(p) === 'kerajaan' && !x.glc && parseInt(p.bulan, 10) === C.bulan && x.glcTahun !== p.tahun) {
      x.glcTahun = p.tahun; ubah = true;
      if (r() < C.peluang) { x.glc = { nama: C.nama[Math.floor(r() * C.nama.length)], tahun: p.tahun }; ev.push({ jenis: 'bebas', mesej: '🏢 Kerajaan melantik anda Pengerusi ' + x.glc.nama + ' (elaun RM ' + C.elaun.toLocaleString('en-US') + ' sebulan).' }); }
    }
    if (perluPilih(p)) { ev.push({ jenis: 'bebas_pilih', mesej: '🧍 Pilih kedudukan anda di Dewan sebagai wakil Bebas.' }); }
    if (ubah) { Sv.applyEffects(kes, { kiraTindakan: false, pindahan: !!kes.myr, patch: { bebasDewan: x } }); }
    return { peristiwa: ev };
  }
  function ringkasan(p) {
    var st = statusBebas(p), x = getX(p);
    return { ada: !!st.length, kerusi: st.map(function (s) { return { label: s.jenis === 'MP' ? 'Ahli Parlimen' : 'ADUN', nama: s.kerusi || '' }; }), sikap: sikap(p), perluPilih: perluPilih(p), semakTukar: semakTukar(p), langgar: x.langgar, glc: x.glc || null, CONFIG: CONFIG };
  }
  return { lantikan: lantikan, mohonLantikan: mohonLantikan, terap: terap, ubahImej: ubahImej, CONFIG: CONFIG, statusBebas: statusBebas, sikap: sikap, perluPilih: perluPilih, pilih: pilih, tukar: tukar, semakTukar: semakTukar, langgar: langgar, prosesBulan: prosesBulan, ringkasan: ringkasan };
});
/* js/runding.js */
;/* ==========================================================================
   Nusa Politik — js/runding.js   (v15.22, mockup v15.22-runding dipersetujui)
   Mini game Rundingan Kerusi: apabila kerusi pemain di luar kuota parti dalam gabungan (cth. PKR dalam PH,
   kerusi untuk DAP), pemain boleh berunding dengan wakil parti rakan (watak rekaan) — 3 pusingan, satu kad
   setiap pusingan. Persetujuan >= 70: kerusi menjadi kuota parti pemain (PRK itu / PRU semasa).
   Tempat: modal PRK, modal pencalonan PRU, dan butang "Runding Kerusi <gabungan> Negeri" (Pengerusi / Ketua Sayap Negeri).
   Kad: Hujah data (+12..+20), Tukar kerusi (+30; satu kerusi parti diserah kepada rakan pada PRU seterusnya),
        Sokong jentera (+15, RM 8,000), Kongsi DUN (+20, Parlimen sahaja), Desak (+25, kesabaran -1, hubungan -5;
        2x desak = rundingan putus).
   Keputusan: berjaya IP +5; gagal IP -2; putus IP -2 & hubungan gabungan -10.
   ANDAIAN: nilai kad dan sasaran 70 ialah anggaran permainan. Syarat lain pencalonan (IP, jawatan) kekal.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  root.MyPolitikRunding = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function PRK() { return modul('MyPolitikPRK', 'prk.js'); }
  function KP() { return modul('MyPolitikKerusiParti', 'kerusi-parti.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o || {})); }
  function samaNama(a, b) { return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase(); }

  var CONFIG = {
    AP: 2, SASARAN: 70, PUSINGAN: 3, SABAR: 3, DESAK_PUTUS: 2,
    KAD: {
      data:    { id: 'data', ikon: '📊', nama: 'Hujah data', min: 12, maks: 20 },
      tukar:   { id: 'tukar', ikon: '🔁', nama: 'Tukar kerusi', nilai: 30, sekali: true },
      jentera: { id: 'jentera', ikon: '💰', nama: 'Sokong jentera', nilai: 15, myr: 8000, sekali: true },
      dun:     { id: 'dun', ikon: '🏛️', nama: 'Kongsi DUN', nilai: 20, sekali: true },
      desak:   { id: 'desak', ikon: '😤', nama: 'Desak', nilai: 25, sabar: -1, hubungan: -5 }
    },
    HASIL: { berjaya: { ip: 5 }, gagal: { ip: -2 }, putus: { ip: -2, hubungan: -10 } },
    NAMA_PARTI: { GERAKAN: 'Gerakan' }
  };
  var JAWAB = {
    buka: ['"Kerusi ini kubu kami. Apa yang {s} boleh tawarkan?"', '"Akar umbi kami tidak akan terima begitu sahaja. Yakinkan kami."', '"Kami dengar. Tetapi kenapa {s} lebih layak di sini?"'],
    naik: ['"Hujah yang munasabah. Teruskan."', '"Itu tawaran yang boleh kami bawa ke mesyuarat."', '"Baik, kami mula nampak gambaran."'],
    desak: ['"Jangan tekan kami begini. Hubungan gabungan penting."', '"Nada begini tidak membantu rundingan."']
  };

  /* ---------- data kerusi ---------- */
  function GS() { return modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js'); }
  function dataD() { var K = KP(); return K && K.dataSegera ? K.dataSegera() : null; }
  function cariParlimen(d, nama) { var out = null; Object.keys(d.parlimen).some(function (k) { if (samaNama(d.parlimen[k].nama, nama)) { out = d.parlimen[k]; return true; } return false; }); return out; }
  function cariDun(d, nama) { var out = null; Object.keys(d.dun).some(function (k) { if (samaNama(d.dun[k].nama, nama)) { out = d.dun[k]; return true; } return false; }); return out; }
  function namaParti(k) { return CONFIG.NAMA_PARTI[k] || k; }
  /** Kerusi pemain dan parti rakan yang memegang kuotanya. */
  function konteks(p, jenis, sumber) {
    var gsK = GS(); if (sumber === 'ps' && gsK) {                             // v16.13: tuntut kerusi tambahan untuk parti sendiri
      var kk = KP(), gg = gsK.gab(p), sk = gg ? gsK.calonTuntut(p) : null, rk = sk ? kk.CONFIG.GABUNGAN[gg].ahli.filter(function (z) { return z !== 'GERAKAN'; }).sort(function (a, b) { return kk.serasi(b, sk) - kk.serasi(a, sk); })[0] : null;
      return { jenis: jenis, kerusi: sk ? sk.nama : '', gab: gg, rakan: rk, kod: sk ? sk.kod : null, s: sk };
    }
    var K = KP(), d = dataD(), gab = K && K.gabunganParti ? K.gabunganParti(p && p.parti) : null; var TGr = p && p.tg ? modul('MyPolitikTukarGabungan', 'tukar-gabungan.js') : null; if (TGr && (TGr.soloTeras(p) || (gsK && gsK.kodP(p) === 'TGSOLO'))) { gab = null; }   // v17.18 (baris 397): bersendirian = tiada rakan untuk berunding
    var nama = jenis === 'DUN' ? p.dun : p.bahagian, out = { jenis: jenis, kerusi: nama || '', gab: gab, rakan: null, kod: null, s: null };
    if (!gab || !d || !nama) { return out; }
    var s = jenis === 'DUN' ? (function () { var u = cariDun(d, nama); return u ? d.parlimen[u.parlimen] || u : null; })() : cariParlimen(d, nama);
    if (!s) { return out; }
    out.s = s; out.kod = s.kod;
    var x = K.agih(p), pemilik = null; if (x && x.agih) { Object.keys(x.agih).forEach(function (kod) { if (x.agih[kod].indexOf(s.kod) >= 0) { pemilik = kod; } }); }
    if (!pemilik || pemilik === p.parti) {                              // modul kuota parti berbeza daripada agihan asas: rakan paling serasi
      var G = K.CONFIG.GABUNGAN[gab]; pemilik = G.ahli.filter(function (z) { return z !== p.parti && z !== 'GERAKAN'; }).sort(function (a, b) { return K.serasi(b, s) - K.serasi(a, s); })[0] || null;
    }
    out.rakan = pemilik; return out;
  }
  /** Kekuatan tuntutan rakan: lebih tinggi = rundingan bermula lebih rendah. */
  function tuntutan(p, kx) {
    var K = KP(); if (!kx.s || !kx.rakan || !K) { return { nilai: 50, label: 'Sederhana', mula: 30, ket: '' }; }
    var sr = K.serasi(kx.rakan, kx.s), ss = K.serasi(p.parti, kx.s), beza = sr - ss, PJt = p.parti === 'PEJUANG' ? modul('MyPolitikPejuang', 'pejuang.js') : null, mula = clamp(Math.round(40 - sr / 3 + (ss - 50) / 5 + (PJt ? PJt.kekuatan(p) * PJt.CONFIG.RUNDING_SKALA : 0)), 10, 45);
    var s = kx.s, ket = kx.rakan === 'DAP' || kx.rakan === 'MCA' || kx.rakan === 'GERAKAN' ? 'pengundi Cina ' + Math.round(s.cina) + '%' : kx.rakan === 'MIC' ? 'pengundi India ' + Math.round(s.india) + '%' : 'pengundi Bumiputera ' + Math.round(s.bumi) + '%';
    return { nilai: Math.round(beza), label: mula <= 20 ? 'Tinggi' : mula <= 32 ? 'Sederhana' : 'Rendah', mula: mula, ket: ket };
  }

  /* ---------- keadaan ---------- */
  function getR(p) { var r = p && p.rundingMini && typeof p.rundingMini === 'object' ? salin(p.rundingMini) : {}; r.menang = Array.isArray(r.menang) ? r.menang : []; r.serah = Array.isArray(r.serah) ? r.serah : []; r.guna = r.guna || {}; r.aktif = r.aktif || null; return r; }
  function kunciPRU(p) { var P = PRU(), pr = P && P.getPRU ? P.getPRU(p) : {}; return 'pru:' + (pr.tahunPRU || 0) + '-' + (pr.bulanPRU || 1); }
  function kunciPRK(p) { var K = PRK(), a = K && K.getPRK ? K.getPRK(p).aktif : null; return a ? 'prk:' + a.jenis + ':' + a.nama + ':' + (a.mula || '') : null; }
  function kunci(p, sumber) { return sumber === 'prk' ? kunciPRK(p) : kunciPRU(p); }
  /** Rundingan berjaya yang masih sah untuk kerusi semasa pemain. */
  function dapat(p, jenis) {
    if (!p || !p.rundingMini) { return false; }
    var r = getR(p), kp = kunciPRK(p), ku = kunciPRU(p), nama = jenis === 'DUN' ? p.dun : p.bahagian;
    return r.menang.some(function (m) { return m.jenis === jenis && samaNama(m.kerusi, nama) && (m.kunci === kp || m.kunci === ku); });
  }
  function sebabKuota(s) { return /di luar kuota/i.test(String(s || '')); }
  /** Boleh mula rundingan? sumber: 'prk' | 'pru' | 'negeri'. */
  function semak(p, sumber, jenis) {
    if (!p) { return { boleh: false, sebab: 'Tiada pemain.' }; }
    var kx = konteks(p, jenis, sumber), k = kunci(p, sumber), r = getR(p);
    if (sumber === 'ps') { var es = GS().semakTuntut(p); return { boleh: !es, sebab: es, kx: kx }; }
    if (!kx.gab) { return { boleh: false, sebab: 'Parti anda tidak berada dalam gabungan BN / PH / PN.', kx: kx }; }
    if (!kx.rakan) { return { boleh: false, sebab: 'Data kerusi tidak tersedia.', kx: kx }; }
    if (!k) { return { boleh: false, sebab: 'Tiada pilihan raya aktif.', kx: kx }; }
    var PJ = p.parti === 'PEJUANG' && sumber !== 'prk' ? modul('MyPolitikPejuang', 'pejuang.js') : null, eJ = PJ && !dapat(p, jenis) ? PJ.semakMinta(p) : ''; if (eJ) { return { boleh: false, sebab: eJ, kx: kx }; }   // v16.17
    if (dapat(p, jenis)) { return { boleh: false, sebab: 'Kerusi ini sudah menjadi kuota parti anda.', kx: kx, sudah: true }; }
    if (r.guna[k + ':' + jenis]) { return { boleh: false, sebab: 'Rundingan bagi kerusi ini sudah dibuat.', kx: kx }; }
    if ((Number(p.ap) || 0) < CONFIG.AP) { return { boleh: false, sebab: 'AP tidak mencukupi (' + CONFIG.AP + ' AP).', kx: kx }; }
    return { boleh: true, sebab: '', kx: kx };
  }
  /** Kerusi parti pemain yang paling serasi dengan rakan (untuk kad Tukar kerusi). */
  function calonTukar(p, kx) {
    var K = KP(), d = dataD(); if (!K || !d || !kx.s) { return null; }
    var x = K.agih(p), milik = (x && x.agih && x.agih[p.parti]) || [], r = getR(p), dah = {}; r.serah.forEach(function (z) { dah[z.kod] = true; });
    var c = milik.filter(function (k) { return k !== kx.s.kod && !dah[k] && d.parlimen[k] && String(d.parlimen[k].negeri) === String(kx.s.negeri); });
    if (!c.length) { c = milik.filter(function (k) { return k !== kx.s.kod && !dah[k] && d.parlimen[k]; }); }
    c.sort(function (a, b) { return K.serasi(kx.rakan, d.parlimen[b]) - K.serasi(kx.rakan, d.parlimen[a]) || (a < b ? -1 : 1); });
    return c[0] ? { kod: c[0], nama: d.parlimen[c[0]].nama } : null;
  }
  function rngR(p, a) { var Sv = S(); return Sv.rngBerbenih(String(p.id) + '|runding|' + a.kunci + '|' + a.pusingan + '|' + (a.guna || []).join(',')); }
  function pilihAyat(r, arr, s) { return arr[Math.floor(r() * arr.length)].replace('{s}', s); }

  function mula(sumber, jenis) {
    var Sv = S(), p = Sv.loadPlayer(), c = semak(p, sumber, jenis); if (!c.boleh) { return { ok: false, ralat: c.sebab }; }
    var kx = c.kx, t = tuntutan(p, kx), r = getR(p), k = kunci(p, sumber);
    var a = { sumber: sumber, jenis: jenis, kunci: k, kerusi: kx.kerusi, kod: kx.kod, rakan: kx.rakan, gab: kx.gab, pusingan: 1, persetujuan: t.mula, sabar: CONFIG.SABAR, desak: 0, guna: [], hubungan: 0, myr: 0, tukar: null, dunKongsi: false, tuntutan: t };
    a.ayat = pilihAyat(rngR(p, a), JAWAB.buka, p.parti);
    r.aktif = a; if (sumber !== 'ps') { r.guna[k + ':' + jenis] = true; }
    var h = Sv.applyEffects({ ap: -(sumber === 'ps' ? GS().CONFIG.TUNTUT.ap : CONFIG.AP) }, { kiraTindakan: true, patch: Object.assign({ rundingMini: r }, sumber === 'ps' ? { partiSendiri: GS().tandaTuntut(p) } : {}), log: { tindakan: 'runding_mini', nama: 'Rundingan kerusi ' + kx.kerusi + ' dengan ' + namaParti(kx.rakan), peringkat: 'negeri' } });
    if (!h.ok) { return h; }
    return { ok: true, aktif: ringkasan(Sv.loadPlayer()).aktif };
  }
  /** Kad yang boleh dipilih bagi pusingan semasa. */
  function kadSenarai(p) {
    var r = getR(p), a = r.aktif; if (!a) { return []; }
    var C = CONFIG.KAD, Sv = S(), kx = konteks(p, a.jenis, a.sumber), tk = calonTukar(p, kx), myr = Sv && Sv.kosSebenar ? Sv.kosSebenar(p, C.jentera.myr) : C.jentera.myr;
    var sent = sentimen(p);
    return [
      { id: 'data', ikon: C.data.ikon, nama: C.data.nama, nilai: '+' + C.data.min + ' hingga +' + C.data.maks, ket: 'Reputasi ' + (Number(p.reputasi) || 50) + ' · sentimen ' + (sent > 0 ? '+' : '') + sent, boleh: true },
      { id: 'tukar', ikon: C.tukar.ikon, nama: C.tukar.nama, nilai: '+' + C.tukar.nilai, ket: tk ? 'Serah ' + tk.nama + ' kepada ' + namaParti(a.rakan) + ' pada PRU akan datang' : 'Tiada kerusi untuk ditukar', boleh: !!tk && a.guna.indexOf('tukar') < 0, kerusiTukar: tk },
      { id: 'jentera', ikon: C.jentera.ikon, nama: C.jentera.nama, nilai: '+' + C.jentera.nilai + ' · RM ' + myr.toLocaleString('ms-MY'), ket: 'Dana kempen bersama', boleh: a.guna.indexOf('jentera') < 0 && (Number(p.myr) || 0) >= myr, myr: myr },
      { id: 'dun', ikon: C.dun.ikon, nama: C.dun.nama, nilai: '+' + C.dun.nilai, ket: 'Satu DUN di bawah Parlimen ini untuk ' + namaParti(a.rakan), boleh: a.jenis === 'PARLIMEN' && a.guna.indexOf('dun') < 0 },
      { id: 'desak', ikon: C.desak.ikon, nama: C.desak.nama, nilai: '+' + C.desak.nilai + ' · kesabaran ' + C.desak.sabar, ket: 'Hubungan gabungan ' + C.desak.hubungan + '; ' + CONFIG.DESAK_PUTUS + '× desak = rundingan putus', boleh: true }
    ];
  }
  function sentimen(p) { var K = PRK(); try { return K && K.sentimenNasional ? Math.round(K.sentimenNasional(p) * 10) / 10 : 0; } catch (e) { return 0; } }
  function main(id) {
    var Sv = S(), p = Sv.loadPlayer(), r = getR(p), a = r.aktif; if (!a) { return { ok: false, ralat: 'Tiada rundingan aktif.' }; }
    var k = kadSenarai(p).filter(function (x) { return x.id === id; })[0]; if (!k || !k.boleh) { return { ok: false, ralat: 'Kad tidak boleh dipilih.' }; }
    var C = CONFIG.KAD, rg = rngR(p, a), naik = 0, kesan = {}, ayat;
    if (id === 'data') { var bonus = ((Number(p.reputasi) || 50) - 50) / 10 + sentimen(p) / 5; naik = clamp(Math.round(C.data.min + rg() * (C.data.maks - C.data.min) + bonus), C.data.min, C.data.maks); }
    else if (id === 'tukar') { naik = C.tukar.nilai; a.tukar = k.kerusiTukar; }
    else if (id === 'jentera') { naik = C.jentera.nilai; kesan.myr = -k.myr; a.myr += k.myr; }
    else if (id === 'dun') { naik = C.dun.nilai; a.dunKongsi = true; }
    else if (id === 'desak') { naik = C.desak.nilai; a.sabar += C.desak.sabar; a.desak += 1; a.hubungan += C.desak.hubungan; }
    a.persetujuan = clamp(a.persetujuan + naik, 0, 100); a.guna = a.guna.concat([id]);
    ayat = pilihAyat(rg, id === 'desak' ? JAWAB.desak : JAWAB.naik, p.parti);
    a.log = (a.log || []).concat([{ kad: id, naik: naik }]); a.ayat = ayat;
    var tamat = a.desak >= CONFIG.DESAK_PUTUS ? 'putus' : a.pusingan >= CONFIG.PUSINGAN ? (a.persetujuan >= CONFIG.SASARAN ? 'berjaya' : 'gagal') : a.persetujuan >= CONFIG.SASARAN ? 'berjaya' : null;
    if (!tamat) { a.pusingan += 1; r.aktif = a; var h0 = Sv.applyEffects(kesan, { kiraTindakan: false, patch: { rundingMini: r } }); if (!h0.ok) { return h0; } return { ok: true, naik: naik, ayat: ayat, aktif: ringkasan(Sv.loadPlayer()).aktif }; }
    return selesai(p, r, a, tamat, kesan, naik);
  }
  function selesai(p, r, a, tamat, kesan, naik) {
    var Sv = S(), H = CONFIG.HASIL[tamat], patch = {}, hub = a.hubungan + (H.hubungan || 0);
    kesan.ip = (kesan.ip || 0) + H.ip;
    if (tamat === 'berjaya' && a.sumber === 'ps') { patch.partiSendiri = GS().hasilTuntut(p, a.kod); }
    else if (tamat === 'berjaya') {
      r.menang = r.menang.concat([{ sumber: a.sumber, kunci: a.kunci, jenis: a.jenis, kerusi: a.kerusi, kod: a.kod, rakan: a.rakan, tahun: p.tahun }]).slice(-12);
      if (a.tukar) { r.serah = r.serah.concat([{ kod: a.tukar.kod, nama: a.tukar.nama, ke: a.rakan, kunci: kunciPRU(p), dariKunci: a.kunci }]).slice(-12); }
    }
    if (hub) { var P = PRU(); if (P && P.getPRU) { var pr = salin(P.getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + hub, 0, 100); patch.pru = pr; } }
    var hasil = { tamat: tamat, sumber: a.sumber, jenis: a.jenis, kerusi: a.kerusi, rakan: a.rakan, persetujuan: a.persetujuan, sasaran: CONFIG.SASARAN, ip: H.ip, hubungan: hub, tukar: a.tukar, dunKongsi: a.dunKongsi, myr: a.myr, gab: a.gab };
    r.aktif = null; r.akhir = hasil; patch.rundingMini = r;
    var mesej = tamat === 'berjaya' ? namaParti(a.rakan) + ' bersetuju menyerahkan ' + a.kerusi + ' kepada ' + p.parti + '.' : tamat === 'putus' ? 'Rundingan putus. ' + a.kerusi + ' kekal untuk ' + namaParti(a.rakan) + '.' : 'Rundingan gagal (' + a.persetujuan + ' / ' + CONFIG.SASARAN + '). ' + a.kerusi + ' kekal untuk ' + namaParti(a.rakan) + '.';
    var h = Sv.applyEffects(kesan, { kiraTindakan: false, patch: patch, log: { tindakan: 'runding_mini_tamat', nama: 'Rundingan kerusi ' + a.kerusi + ': ' + tamat, peringkat: 'negeri' } });
    if (!h.ok) { return h; }
    hasil.mesej = mesej; return { ok: true, naik: naik, tamat: tamat, hasil: hasil, mesej: mesej };
  }
  /** Kerusi diserah kepada rakan (kad Tukar kerusi) yang berkuat kuasa pada agihan kerusi PRU (kerusi-parti.js). */
  function serahan(p) { if (!p || !p.rundingMini) { return []; } var r = getR(p), ku = kunciPRU(p); return r.serah.filter(function (z) { return z.kunci === ku; }); }
  function dapatKod(p) { if (!p || !p.rundingMini) { return []; } var r = getR(p), ku = kunciPRU(p); return r.menang.filter(function (m) { return m.kunci === ku && m.kod; }).map(function (m) { return { kod: m.kod, dari: m.rakan }; }); }
  function ringkasan(p) {
    var r = getR(p), a = r.aktif;
    return { aktif: a ? Object.assign({}, a, { namaRakan: namaParti(a.rakan), sasaran: CONFIG.SASARAN, maksPusingan: CONFIG.PUSINGAN, kad: kadSenarai(p) }) : null, akhir: r.akhir || null, menang: r.menang };
  }
  if (typeof window !== 'undefined') { setTimeout(function () { var K = KP(); if (K && K.muat) { K.muat(); } }, 0); }   // data demografi untuk mengenal pasti parti rakan
  return { CONFIG: CONFIG, konteks: konteks, tuntutan: tuntutan, semak: semak, mula: mula, main: main, kadSenarai: kadSenarai, dapat: dapat, sebabKuota: sebabKuota, serahan: serahan, dapatKod: dapatKod, ringkasan: ringkasan, namaParti: namaParti, kunciPRU: kunciPRU };
});
/* js/badan.js */
;/* ==========================================================================
   Nusa Politik — js/badan.js   (v15.04, kajian "Badan UMNO", mockup dipersetujui)
   🏛️ Badan UMNO di luar sayap rasmi (semua jawatan DILANTIK, bukan pemilihan). UMNO sahaja.
     🎓 UMNOSiswa (Kelab Mahasiswa UMNO, dilancar 2019 di bawah Pemuda): sedang belajar di IPT dalam negara, umur <= 30.
        Ahli -> Pengerusi Kampus (dilantik Pemuda Negeri) -> Presiden UMNOSiswa Malaysia (dilantik Ketua Pemuda).
     ✈️ Kelab UMNO Luar Negara (KULN, sejak 1956 / 1968): sedang belajar di institusi luar negara. Ahli -> Pengerusi Kelab.
        Executive Apprentice (musim cuti, bulan 6–8): sebulan di kementerian. Alumni layak Ketua Sekretariat KULN.
     🕌 Majlis Ulama UMNO (PAU 2022): bidang Pengajian Islam / al-Azhar. Anggota -> Panel Muzakarah -> Anggota Tertinggi -> Pengerusi.
     📜 Lantikan Presiden (rombakan 2018: majlis, jawatankuasa, sekretariat; MKT "turut hadir"): Ketua Bahagian ke atas.
        Tawaran 1–3 jawatan selepas PAU (bulan 10). Tahun pemilihan: rombakan. Restu Presiden < 20: dilucutkan.
        Jika pemain Presiden: lantik NPC (cekap / setia).
   State p.badan = { siswa:{ahli,jawatan,nilai,sejak}, kuln:{ahli,jawatan,pengaruh,negara,apprentice}, ulama:{ahli,tahap,halaqah,muzakarah},
     lantikan:{kod,sejak}|null, tawaran:{senarai,tahun}|null, restu, kali:{bulan,...}, pernah:{}, presiden:{kod:'cekap'|'setia'} }
   ANDAIAN: syarat, had umur, cara lantikan, senarai jawatan tawaran dan angka kesan ialah penyeimbang simulasi. Semua NPC rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikBadan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function E() { return modul('MyPolitikElection', 'election.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function HY() { return modul('MyPolitikHayat', 'hayat.js'); }
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function PD() { return modul('MyPolitikPendidikan', 'pendidikan.js'); }
  function DT() { return modul('MyPolitikData', 'data.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function benih(p, k) { var s = S(); return s && s.rngBerbenih ? s.rngBerbenih(String(p.id) + '|badan|' + k) : Math.random; }

  var CONFIG = {
    SISWA: { umur: 30, aktiviti: {
      program: { ikon: '🎤', nama: 'Program mahasiswa di kampus', ap: 1, maks: 2, belia: 2, ip: 5, nilai: 3 },
      isu: { ikon: '📢', nama: 'Kenyataan isu mahasiswa (AUKU, yuran)', ap: 1, maks: 1, imej: 2, pengajian: 1 } },
      kampus: { nilai: 30, asas: 0.1 }, presiden: { nilai: 70, peluang: 0.3, bulan: 8, ip: 10 }, bonusPemuda: 3 },
    KULN: { aktiviti: {
      himpun: { ikon: '🤝', nama: 'Himpun pelajar Malaysia', ap: 1, maks: 2, ip: 5, pengaruh: 4 },
      apprentice: { ikon: '🏛️', nama: 'Executive Apprentice (musim cuti)', ap: 3, maks: 1, ip: 20, pengajian: 1, lantikan: 0.01, bulan: [6, 7, 8] } },
      kelab: { pengaruh: 30, asas: 0.1 }, pau: { reputasi: 2 }, lantikanMaks: 0.03 },
    ULAMA: { aktiviti: {
      halaqah: { ikon: '📖', nama: 'Halaqah tarbiah ahli', ap: 1, maks: 2, akar: 3, modal: 1 },
      muzakarah: { ikon: '🪑', nama: 'Muzakarah Meja Bulat', ap: 2, maks: 1, ip: 10, tahap: 1 },
      nasihat: { ikon: '🤲', nama: 'Nasihat kepada kerajaan / parti', ap: 1, maks: 1, restu: 3 } },
      TAHAP: ['Anggota', 'Panel Muzakarah', 'Anggota Tertinggi'], naik: { panel: 6, tertinggi: 6, ipTertinggi: 200 }, bonusKempen: 1 },
    LANTIKAN: {
      pilihanraya: { ikon: '🗳️', nama: 'Ketua Jabatan Pilihanraya', kesan: 'PRU: sokongan kempen anda +2', kempen: 2 },
      raja: { ikon: '👑', nama: 'Pengerusi Majlis Hal Ehwal Kedaulatan Raja-Raja', kesan: 'Reputasi +2 · peluang gelaran +5%', reputasi: 2, istiadat: 0.05 },
      pertanian: { ikon: '🌾', nama: 'Ketua Sekretariat Pertanian, Perladangan & Komuniti', kesan: 'kerusi luar bandar: sokongan kempen +2', kempenLuar: 2 },
      disiplin: { ikon: '⚖️', nama: 'Pengerusi Lembaga Disiplin', kesan: 'Badan bebas · Integriti +5 · Modal Sosial +1 sebulan', integriti: 5, modal: 1, bebas: 'penuh', umur: 55, integritiMin: 60, utama: true },
      perlembagaan: { ikon: '📜', nama: 'Pengerusi Jawatankuasa Perlembagaan dan Peraturan', kesan: 'bentang usul pindaan di PAU: Reputasi +2 setahun', reputasiPAU: 2, bebas: 'kerajaan' },
      pendidikan: { ikon: '🎓', nama: 'Ketua Sekretariat Pendidikan', kesan: 'Sokongan Belia +1 sebulan', belia: 1 },
      kuln: { ikon: '✈️', nama: 'Ketua Sekretariat Kelab UMNO Luar Negara', kesan: 'IP +3 sebulan', ip: 3, perlu: 'kuln' },
      hakasasi: { ikon: '🛡️', nama: 'Pengerusi Majlis Hak Asasi dan Kepentingan Melayu/Bumiputera', kesan: 'Sokongan Akar Umbi +1 sebulan', akar: 1 },
      ulama: { ikon: '🕌', nama: 'Pengerusi Majlis Ulama UMNO', kesan: 'Modal Sosial +1 sebulan · kempen PRU +1', modal: 1, kempen: 1, perlu: 'ulama' },
      sabah: { ikon: '🌴', nama: 'Ketua Sekretariat Kerajaan Perpaduan Sabah', kesan: 'IP +3 sebulan', ip: 3, perlu: 'sabah' }
    },
    PANGKAT: 7, AP_BULAN: 1, TAWARAN: { bulan: 10, maks: 3, tolak: -3, peluangBukanPilihan: 0.5 }, RESTU: { awal: 50, lucut: 20 },
    PRESIDEN: { setia: 1, setiaMaks: 3, cekapKempen: 1, disiplinBebas: 2, disiplinSetiaRisiko: 3 },
    /* v15.06 (mockup v15.06-disiplin): tekanan kes disiplin (Apandi 2019 sebagai ilham; NPC rekaan). */
    KES_DISIPLIN: { bulan: 3, peluang: 0.4, tempoh: 3,
      tangguh: { restu: 4, integriti: -6, reputasi: -2 }, teruskan: { restu: -6, integriti: 4, reputasi: 3 }, letak: { restu: -8, integriti: 6, imej: 3 } },
    BADAN: { siswa: { ikon: '🎓', nama: 'UMNOSiswa' }, kuln: { ikon: '✈️', nama: 'Kelab UMNO Luar Negara' }, ulama: { ikon: '🕌', nama: 'Majlis Ulama UMNO' } }
  };

  function umno(p) { var PRb = modul('MyPolitikPRU', 'pru.js'); return !!(p && p.parti === 'UMNO' && !(PRb && PRb.dipecat && PRb.dipecat(p))); }   // v16.74 (baris 268): bukan bagi ahli Bebas
  function getB(p) {
    var x = p && p.badan && typeof p.badan === 'object' ? salin(p.badan) : {};
    x.siswa = x.siswa || {}; x.kuln = x.kuln || {}; x.ulama = x.ulama || {}; x.kali = x.kali || {}; x.pernah = x.pernah || {}; x.presiden = x.presiden || {};
    if (x.lantikan && presiden(p)) { x.lantikan = null; x.kesDisiplin = null; }   // v16.70 (baris 266, 301): Presiden melantik orang lain; lantikan sendiri tamat
    x.siswa.nilai = Number(x.siswa.nilai) || 0; x.kuln.pengaruh = Number(x.kuln.pengaruh) || 0; x.kuln.apprentice = Number(x.kuln.apprentice) || 0;
    x.ulama.tahap = Number(x.ulama.tahap) || 0; x.ulama.halaqah = Number(x.ulama.halaqah) || 0; x.ulama.muzakarah = Number(x.ulama.muzakarah) || 0;
    return x;
  }
  /** Restu Presiden dikongsi dengan Veteran UMNO (p.veteran.restu) jika ada. */
  function restu(p, x) { var v = p && p.veteran && isFinite(Number(p.veteran.restu)) && p.veteran.restu !== undefined ? Number(p.veteran.restu) : null; return v !== null ? v : (x && isFinite(Number(x.restu)) && x.restu !== undefined ? Number(x.restu) : CONFIG.RESTU.awal); }
  function ubahRestu(p, x, n, patch) { var r = clamp(restu(p, x) + n, 0, 100); x.restu = r; if (p.veteran) { var v = salin(p.veteran); v.restu = r; patch.veteran = v; } return r; }
  function kaliBulan(p, x, k) { return x.kali && x.kali.bulan === idx(p) ? (Number(x.kali[k]) || 0) : 0; }
  function tambahKali(p, x, k) { if (!x.kali || x.kali.bulan !== idx(p)) { x.kali = { bulan: idx(p) }; } x.kali[k] = (Number(x.kali[k]) || 0) + 1; }
  function umur(p) { var H = HY(); return H && H.umurSemasa ? H.umurSemasa(p) : null; }
  function belajar(p) { var P0 = PD(), d = P0 && P0.getPendidikan ? P0.getPendidikan(p) : (p && p.pendidikan) || {}; return d && d.belajar ? d.belajar : null; }
  function institusi(kod) { var P0 = PD(); return P0 && P0.INSTITUSI ? P0.INSTITUSI.filter(function (i) { return i.kod === kod; })[0] || null : null; }
  function bidangIslam(p) { var P0 = PD(), d = P0 && P0.getPendidikan ? P0.getPendidikan(p) : (p && p.pendidikan) || {}, b = d.belajar; if (b && (b.bidang === 'islam' || b.inst === 'azhar')) { return true; } return (d.ijazah || []).some(function (i) { return i && (i.bidang === 'islam' || i.inst === 'azhar'); }); }
  function pangkatKini(p) { var j = J(); return j && j.pangkatTertinggi ? j.pangkatTertinggi(p, 'utama') : 0; }
  function presiden(p) { var j = J(); return !!(j && j.getJawatan && j.getJawatan(p).some(function (x) { return x.kod === 'presiden'; })); }
  function statusEtika(p) { var e = ET(); try { return e && e.getEtika ? e.getEtika(p).status : 'baik'; } catch (x) { return 'baik'; } }
  function sekatan(p) { if (!p || p.tamat) { return 'Kerjaya tamat.'; } if (!umno(p)) { return 'Untuk ahli UMNO sahaja.'; } var st = statusEtika(p); if (st === 'digantung' || st === 'dipecat') { return 'Keahlian parti anda digantung / dipecat.'; } return ''; }

  /* ---------- kelayakan ---------- */
  function layak(p, kod) {
    var b = belajar(p), i = b ? institusi(b.inst) : null, u = umur(p);
    if (kod === 'siswa') { if (!b) { return 'Perlu sedang belajar di IPT dalam negara (Profil › Pendidikan).'; } if (i && i.luar) { return 'Anda belajar di luar negara: sertai Kelab UMNO Luar Negara.'; } if (u !== null && u > CONFIG.SISWA.umur) { return 'Umur ' + CONFIG.SISWA.umur + ' tahun ke bawah sahaja.'; } return ''; }
    if (kod === 'kuln') { if (!b || !i || !i.luar) { return 'Perlu sedang belajar di institusi luar negara.'; } return ''; }
    if (kod === 'ulama') { return bidangIslam(p) ? '' : 'Perlu bidang Pengajian Islam / al-Azhar.'; }
    if (kod === 'lantikan') { return pangkatKini(p) >= CONFIG.PANGKAT || presiden(p) ? '' : 'Perlu Ketua Bahagian ke atas.'; }
    return 'Pilihan tidak sah.';
  }
  function nilaiLayak(p, kod) { var b = belajar(p), i = b ? institusi(b.inst) : null, u = umur(p); if (kod === 'siswa' || kod === 'kuln') { return b && i ? i.nama + (u !== null ? ' · umur ' + u : '') : ''; } if (kod === 'ulama') { return bidangIslam(p) ? 'Pengajian Islam' : ''; } return ''; }

  function sertai(kod) {
    var Sv = S(), p = Sv.loadPlayer(), x = getB(p), e = sekatan(p) || layak(p, kod); if (e) { return { ok: false, ralat: e }; }
    if (!CONFIG.BADAN[kod]) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (x[kod].ahli) { return { ok: false, ralat: 'Anda sudah ahli.' }; }
    if ((Number(p.ap) || 0) < 1) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    x[kod].ahli = true; x[kod].sejak = idx(p); x.pernah[kod] = true;
    if (kod === 'kuln') { var i = institusi(belajar(p).inst); x.kuln.negara = i ? i.nama : ''; }
    var r = Sv.applyEffects({ ap: -1 }, { kiraTindakan: true, patch: { badan: x }, log: { tindakan: 'badan_sertai_' + kod, nama: 'Sertai ' + CONFIG.BADAN[kod].nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: CONFIG.BADAN[kod].ikon + ' Anda kini ahli ' + CONFIG.BADAN[kod].nama + '.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- aktiviti ---------- */
  function defAkt(kod, id) { var g = kod === 'siswa' ? CONFIG.SISWA : kod === 'kuln' ? CONFIG.KULN : kod === 'ulama' ? CONFIG.ULAMA : null; return g && g.aktiviti[id] ? g.aktiviti[id] : null; }
  function semakAktiviti(p, kod, id, x) {
    x = x || getB(p); var a = defAkt(kod, id); if (!a) { return 'Pilihan tidak sah.'; }
    var e = sekatan(p); if (e) { return e; } if (!x[kod].ahli) { return 'Sertai ' + CONFIG.BADAN[kod].nama + ' dahulu.'; }
    if (a.tahap && x.ulama.tahap < a.tahap) { return 'Perlu Panel Muzakarah.'; }
    if (a.bulan && a.bulan.indexOf(Number(p.bulan)) < 0) { return 'Musim cuti sahaja (bulan ' + a.bulan[0] + '–' + a.bulan[a.bulan.length - 1] + ').'; }
    if (id === 'apprentice' && x.kuln.apprenticeTahun === Number(p.tahun)) { return 'Sekali setahun sahaja.'; }
    if (kaliBulan(p, x, kod + '_' + id) >= a.maks) { return a.maks === 1 ? 'Sekali sebulan sahaja.' : 'Maksimum ' + a.maks + ' kali sebulan.'; }
    if ((Number(p.ap) || 0) < a.ap) { return 'AP tidak mencukupi.'; }
    return '';
  }
  function tambahPengajian(p, patch, n) { var P0 = PD(); var d = salin(P0 && P0.getPendidikan ? P0.getPendidikan(p) : p.pendidikan || {}); if (!d.belajar) { return; } d.belajar.jumlah = Math.max(d.belajar.bulan + 1, (Number(d.belajar.jumlah) || 0) + n); patch.pendidikan = d; }
  function ubahMedia(p, patch, belia, persepsi) { var M = modul('MyPolitikMedia', 'media.js'), d = salin(M && M.getMedia ? M.getMedia(p) : (p.media || {})); if (belia) { d.belia = clamp((Number(d.belia) || 0) + belia, 0, 100); } if (persepsi) { d.persepsi = clamp((Number(d.persepsi) || 0) + persepsi, 0, 100); } patch.media = d; }
  function aktiviti(kod, id) {
    var Sv = S(), p = Sv.loadPlayer(), x = getB(p), e = semakAktiviti(p, kod, id, x); if (e) { return { ok: false, ralat: e }; }
    var a = defAkt(kod, id), kes = { ap: -a.ap }, patch = {}, ms = a.ikon + ' ' + a.nama + ': ', Et = ET();
    if (kod === 'siswa' && id === 'program') { ubahMedia(p, patch, a.belia, 0); kes.ip = a.ip; x.siswa.nilai = clamp(x.siswa.nilai + a.nilai, 0, 100); ms += 'Sokongan Belia +' + a.belia + ', IP +' + a.ip + ', penilaian Pemuda +' + a.nilai + '.'; }
    else if (kod === 'siswa' && id === 'isu') { ubahMedia(p, patch, 0, -a.imej); tambahPengajian(p, patch, a.pengajian); ms += 'Imej Awam +' + a.imej + ', pengajian +' + a.pengajian + ' bulan.'; }
    else if (kod === 'kuln' && id === 'himpun') { kes.ip = a.ip; x.kuln.pengaruh = clamp(x.kuln.pengaruh + a.pengaruh, 0, 100); ms += 'IP +' + a.ip + ', pengaruh kelab +' + a.pengaruh + '.'; }
    else if (kod === 'kuln' && id === 'apprentice') { kes.ip = a.ip; x.kuln.apprentice += 1; x.kuln.apprenticeTahun = Number(p.tahun); tambahPengajian(p, patch, a.pengajian); ms += 'sebulan di kementerian. IP +' + a.ip + ', peluang lantikan kerajaan +' + Math.round(a.lantikan * 100) + '%, pengajian +' + a.pengajian + ' bulan.'; }
    else if (kod === 'ulama' && id === 'halaqah') { kes.kesetiaan = { akarUmbi: a.akar }; if (Et && Et.selepasTindakanBersih) { patch.etika = Et.selepasTindakanBersih(p, { modal: a.modal }); } x.ulama.halaqah += 1; ms += 'Sokongan Akar Umbi +' + a.akar + ', Modal Sosial +' + a.modal + '.'; }
    else if (kod === 'ulama' && id === 'muzakarah') { kes.ip = a.ip; x.ulama.muzakarah += 1; ms += 'resolusi isu umat Islam dibentangkan. IP +' + a.ip + '.'; }
    else if (kod === 'ulama' && id === 'nasihat') { var rr = ubahRestu(p, x, a.restu, patch); ms += 'Restu Presiden +' + a.restu + ' (kini ' + rr + ').'; }
    tambahKali(p, x, kod + '_' + id); patch.badan = x;
    var res = Sv.applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'badan_' + kod + '_' + id, nama: CONFIG.BADAN[kod].nama + ': ' + a.nama, peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: ms } : { ok: false, ralat: res.ralat };
  }

  /* ---------- lantikan Presiden ---------- */
  function namaNPC(p, k, t, jt) { var r = benih(p, 'npc|' + k + '|' + t), D = DT(); try { return D && D.janaNama ? D.janaNama(r, jt || 'L', 'pusat', /^ulama/.test(k) ? { peranan: 'ulama' } : null) : 'Pemimpin NPC'; } catch (e) { return 'Pemimpin NPC'; } }
  function kitar(p) { var e = E(), t = parseInt(p.tahun, 10); return e && e.tahunPemilihanLepas ? (e.tahunPemilihanLepas(t) || t) : t; }
  /* ---------- v15.06: badan bebas (Lembaga Disiplin, Jawatankuasa Perlembagaan) ---------- */
  function kabinetP(p) { var K = modul('MyPolitikKabinet', 'kabinet.js'); try { return (K && K.getKabinet ? K.getKabinet(p) : p.kabinet) || {}; } catch (e) { return p.kabinet || {}; } }
  /** Nama jawatan kerajaan semasa (MB / KM / EXCO / Menteri / Timbalan Menteri / PM) atau ''. */
  function jawatanKerajaan(p) { var k = kabinetP(p); return k && k.hasGovernmentRole ? String(k.portfolioName || 'Kerajaan') : ''; }
  /** Jawatan parti peringkat atas (Naib Presiden ke atas, Ketua Sayap Pusat) atau ''. */
  function jawatanPartiAtas(p) { var j = J(), s = j && j.getJawatan ? j.getJawatan(p) : []; var a = s.filter(function (y) { return /^(presiden|timbalan_presiden|naib_presiden|naib_presiden_kanan)$/.test(y.kod) || /^sayap_pusat_/.test(y.kod); })[0]; return a ? a.jawatan : ''; }
  function skorIntegriti(p) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { return I && I.getIntegriti ? Number(I.getIntegriti(p).skor) : null; } catch (e) { return null; } }
  function namaBadanBebas(kod) { return kod === 'disiplin' ? 'Lembaga Disiplin' : 'Jawatankuasa Perlembagaan'; }
  /** Sebab tidak layak jawatan badan bebas ('' jika layak). */
  function sebabBebas(p, kod) {
    var d = CONFIG.LANTIKAN[kod]; if (!d || !d.bebas) { return ''; }
    var g = jawatanKerajaan(p); if (g) { return 'Anda memegang jawatan kerajaan (' + g + '): ' + namaBadanBebas(kod) + ' perlu bebas daripada jawatan politik aktif.'; }
    var a = jawatanPartiAtas(p); if (a) { return 'Anda memegang jawatan ' + a + ': ' + namaBadanBebas(kod) + ' perlu bebas daripada jawatan politik aktif.'; }
    if (d.bebas !== 'penuh') { return ''; }
    var u = umur(p); if (d.umur && u !== null && u < d.umur) { return 'Umur ' + d.umur + ' tahun ke atas.'; }
    var s0 = skorIntegriti(p); if (d.integritiMin && s0 !== null && isFinite(s0) && s0 < d.integritiMin) { return 'Integriti Parti sekurang-kurangnya ' + d.integritiMin + '.'; }
    return '';
  }
  /** Calon diutamakan Lembaga Disiplin: ahli Veteran UMNO, ijazah Undang-undang, atau bekas Menteri / MB / KM. */
  function diutamakan(p) {
    if (p.veteran && p.veteran.ahli) { return true; }
    var P0 = PD(), pd = P0 && P0.getPendidikan ? P0.getPendidikan(p) : (p.pendidikan || {}); if ((pd.ijazah || []).some(function (i) { return i.bidang === 'undang'; })) { return true; }
    return (kabinetP(p).sejarah || []).some(function (h) { return h.hasil === 'dilantik' && /Menteri/.test(String(h.nama)); });
  }
  function syaratLantikan(p, x, kod) { var d = CONFIG.LANTIKAN[kod]; if (!d) { return false; } if (d.bebas && sebabBebas(p, kod)) { return false; } if (d.perlu === 'kuln') { return !!x.pernah.kuln; } if (d.perlu === 'ulama') { return x.ulama.ahli && x.ulama.tahap >= 2; } if (d.perlu === 'sabah') { return p.negeri === 'Sabah'; } return true; }
  function janaTawaran(p, x, rng) {
    var kod = Object.keys(CONFIG.LANTIKAN).filter(function (k) { return syaratLantikan(p, x, k) && !(x.lantikan && x.lantikan.kod === k); });
    var n = clamp(1 + Math.floor((restu(p, x) - 30) / 25) + ((Number(p.ip) || 0) >= 400 ? 1 : 0), 1, CONFIG.TAWARAN.maks), out = [];
    if (kod.indexOf('disiplin') >= 0 && diutamakan(p)) { kod.push('disiplin'); }   // v15.06: peluang ×2
    while (out.length < n && kod.length) { var i = Math.floor(rng() * kod.length), k0 = kod.splice(i, 1)[0]; if (out.indexOf(k0) < 0) { out.push(k0); } }
    return out;
  }
  function terima(kod) {
    var Sv = S(), p = Sv.loadPlayer(), x = getB(p), e = sekatan(p); if (e) { return { ok: false, ralat: e }; }
    if (!x.tawaran || x.tawaran.senarai.indexOf(kod) < 0) { return { ok: false, ralat: 'Tiada tawaran ini.' }; }
    var sb = sebabBebas(p, kod); if (sb) { return { ok: false, ralat: sb }; }
    var d = CONFIG.LANTIKAN[kod], kes = {}, patch = {}; x.lantikan = { kod: kod, sejak: idx(p), tahun: Number(p.tahun) }; x.tawaran = null; x.pernah['lantik_' + kod] = true;
    if (d.reputasi) { kes.reputasi = d.reputasi; }
    if (d.integriti) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { if (I && I.ubahSkor) { I.ubahSkor(d.integriti, 'Pengerusi Lembaga Disiplin UMNO'); p = Sv.loadPlayer(); } } catch (er) { /* abai */ } }
    patch.badan = x;
    var r = Sv.applyEffects(kes, { kiraTindakan: false, patch: patch, log: { tindakan: 'badan_lantik_' + kod, nama: 'Dilantik ' + d.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: d.ikon + ' Anda dilantik ' + d.nama + ' (Ahli MKT turut hadir).' } : { ok: false, ralat: r.ralat };
  }
  function tolak() {
    var Sv = S(), p = Sv.loadPlayer(), x = getB(p); if (!x.tawaran) { return { ok: false, ralat: 'Tiada tawaran.' }; }
    var patch = {}, rr = ubahRestu(p, x, CONFIG.TAWARAN.tolak, patch); x.tawaran = null; patch.badan = x;
    var r = Sv.applyEffects({}, { kiraTindakan: false, patch: patch });
    return r.ok ? { ok: true, mesej: 'Tawaran lantikan ditolak. Restu Presiden ' + CONFIG.TAWARAN.tolak + ' (kini ' + rr + ').' } : { ok: false, ralat: r.ralat };
  }
  function letak() {
    var Sv = S(), p = Sv.loadPlayer(), x = getB(p); if (!x.lantikan) { return { ok: false, ralat: 'Tiada jawatan lantikan.' }; }
    var nm = CONFIG.LANTIKAN[x.lantikan.kod].nama; x.lantikan = null; x.kesDisiplin = null;
    var r = Sv.applyEffects({}, { kiraTindakan: false, patch: { badan: x } });
    return r.ok ? { ok: true, mesej: 'Anda meletak jawatan ' + nm + '.' } : { ok: false, ralat: r.ralat };
  }
  /** Calon NPC bagi setiap jawatan (pemain Presiden): [cekap, setia]. */
  var LATAR_DISIPLIN = ['bekas hakim Mahkamah Rayuan', 'bekas Peguam Negara', 'bekas Menteri, kini bersara', 'peguam kanan parti'];
  function namaDisiplin(p, k, t, r) { var D = DT(), r2 = benih(p, 'npc|' + k + '|' + t); try { return D && D.janaNama ? D.janaNama(r2, 'L', 'tan', { umur: 60 + Math.floor(r() * 15), polos: true }).replace(/^(Tan Sri) /, '$1 Dr. ') : 'Pemimpin NPC'; } catch (e) { return 'Pemimpin NPC'; } }
  function calonPresiden(p, kod) {
    var t = kitar(p), r = benih(p, 'calon|' + kod + '|' + t);
    if (kod === 'disiplin') { var la = Math.floor(r() * LATAR_DISIPLIN.length); return [{ jenis: 'cekap', label: 'bebas', nama: namaDisiplin(p, kod + 'c', t, r), latar: LATAR_DISIPLIN[la], cekap: 80 + Math.floor(r() * 18), setia: 25 + Math.floor(r() * 20) }, { jenis: 'setia', label: 'setia', nama: namaDisiplin(p, kod + 's', t, r), latar: LATAR_DISIPLIN[(la + 2) % LATAR_DISIPLIN.length], cekap: 45 + Math.floor(r() * 20), setia: 80 + Math.floor(r() * 18) }]; }
    return [{ jenis: 'cekap', nama: namaNPC(p, kod + 'c', t), cekap: 70 + Math.floor(r() * 25), setia: 35 + Math.floor(r() * 25) }, { jenis: 'setia', nama: namaNPC(p, kod + 's', t), cekap: 40 + Math.floor(r() * 25), setia: 75 + Math.floor(r() * 20) }];
  }
  /** v15.06: jawab kes disiplin pemimpin kanan (tangguh | teruskan | letak). */
  function jawabKes(pil) {
    var Sv = S(), p = Sv.loadPlayer(), x = getB(p), K = CONFIG.KES_DISIPLIN[pil]; if (!x.kesDisiplin || !x.lantikan || x.lantikan.kod !== 'disiplin') { return { ok: false, ralat: 'Tiada kes disiplin.' }; }
    if (!K || pil === 'bulan' || pil === 'peluang' || pil === 'tempoh') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var kes = {}, patch = {}, rr = ubahRestu(p, x, K.restu, patch), I = modul('MyPolitikIntegriti', 'integriti.js'), nm = x.kesDisiplin.nama;
    try { if (I && I.ubahSkor) { I.ubahSkor(K.integriti, 'Kes disiplin ' + nm); p = Sv.loadPlayer(); } } catch (e) { /* abai */ }
    if (K.reputasi) { kes.reputasi = K.reputasi; } if (K.imej) { ubahMedia(p, patch, 0, -K.imej); }
    x.kesDisiplin = null; if (pil === 'letak') { x.lantikan = null; } x.restu = rr; patch.badan = x;
    var r = Sv.applyEffects(kes, { kiraTindakan: false, patch: patch, log: { tindakan: 'badan_kes_' + pil, nama: 'Kes disiplin: ' + pil, peringkat: 'ahli' } });
    var tanda = function (n) { return (n >= 0 ? '+' : '') + n; };
    var m = pil === 'tangguh' ? '⚖️ Pendengaran kes ' + nm + ' ditangguhkan ikut arahan. Restu Presiden ' + tanda(K.restu) + ', Integriti ' + tanda(K.integriti) + ', Reputasi ' + tanda(K.reputasi) + '.'
      : pil === 'teruskan' ? '⚖️ Anda meneruskan pendengaran kes ' + nm + '. Restu Presiden ' + tanda(K.restu) + ', Integriti ' + tanda(K.integriti) + ', Reputasi ' + tanda(K.reputasi) + '.'
      : '⚖️ Anda meletak jawatan Pengerusi Lembaga Disiplin sebagai bantahan terhadap campur tangan. Integriti ' + tanda(K.integriti) + ', Imej Awam ' + tanda(K.imej) + ', Restu Presiden ' + tanda(K.restu) + '.';
    return r.ok ? { ok: true, mesej: m } : { ok: false, ralat: r.ralat };
  }
  function lantikNPC(kod, jenis) {
    var Sv = S(), p = Sv.loadPlayer(), x = getB(p); if (!presiden(p)) { return { ok: false, ralat: 'Untuk Presiden parti sahaja.' }; }
    if (!CONFIG.LANTIKAN[kod] || (jenis !== 'cekap' && jenis !== 'setia')) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    x.presiden[kod] = jenis; var c = calonPresiden(p, kod).filter(function (n) { return n.jenis === jenis; })[0];
    var r = Sv.applyEffects({}, { kiraTindakan: false, patch: { badan: x } });
    return r.ok ? { ok: true, mesej: '📜 ' + c.nama + ' dilantik ' + CONFIG.LANTIKAN[kod].nama + '.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- bulanan ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !umno(p)) { return { peristiwa: ev }; }
    var x = getB(p), rng = (o && o.rng) || benih(p, 'bulan|' + idx(p)), kes = {}, patch = {}, b = Number(p.bulan), t = Number(p.tahun), st = statusEtika(p), ubah = false, Et = ET();
    var adaKes = function () { ubah = true; };
    // keahlian tamat
    if (x.siswa.ahli && layak(p, 'siswa')) { x.siswa = { nilai: 0 }; ev.push({ jenis: 'badan', mesej: '🎓 Keahlian UMNOSiswa anda tamat (tamat pengajian / had umur).' }); adaKes(); }
    if (x.kuln.ahli && layak(p, 'kuln')) { x.kuln = { pengaruh: 0, apprentice: x.kuln.apprentice || 0 }; ev.push({ jenis: 'badan', mesej: '✈️ Anda pulang ke tanah air: kini alumni Kelab UMNO Luar Negara.' }); adaKes(); }
    if (st === 'dipecat' && (x.ulama.ahli || x.lantikan)) { x.ulama = {}; x.lantikan = null; ev.push({ jenis: 'badan', mesej: '🏛️ Semua keanggotaan badan dan lantikan parti tamat kerana keahlian dipecat.' }); adaKes(); }
    // UMNOSiswa: lantikan Pengerusi Kampus / Presiden
    if (x.siswa.ahli && !x.siswa.jawatan && x.siswa.nilai >= CONFIG.SISWA.kampus.nilai && rng() < CONFIG.SISWA.kampus.asas + x.siswa.nilai / 300) { x.siswa.jawatan = 'kampus'; x.pernah.siswaKampus = true; ev.push({ jenis: 'badan', mesej: '🎓 Pemuda UMNO Negeri melantik anda Pengerusi UMNOSiswa Kampus.' }); adaKes(); }
    if (x.siswa.jawatan === 'kampus' && b === CONFIG.SISWA.presiden.bulan && x.siswa.nilai >= CONFIG.SISWA.presiden.nilai && rng() < CONFIG.SISWA.presiden.peluang) { x.siswa.jawatan = 'presiden'; ev.push({ jenis: 'badan', mesej: '🎓 Ketua Pemuda melantik anda Presiden UMNOSiswa Malaysia.' }); adaKes(); }
    if (x.siswa.jawatan === 'presiden' && b === 9) { kes.ip = (kes.ip || 0) + CONFIG.SISWA.presiden.ip; ev.push({ jenis: 'badan', mesej: '🎓 UMNOSiswa hadir sebagai pemerhati PAU. IP +' + CONFIG.SISWA.presiden.ip + '.' }); adaKes(); }
    // KULN: Pengerusi Kelab, bahas PAU
    if (x.kuln.ahli && !x.kuln.jawatan && x.kuln.pengaruh >= CONFIG.KULN.kelab.pengaruh && rng() < CONFIG.KULN.kelab.asas + x.kuln.pengaruh / 300) { x.kuln.jawatan = 'kelab'; ev.push({ jenis: 'badan', mesej: '✈️ Anda dilantik Pengerusi Kelab UMNO ' + (x.kuln.negara || '') + '.' }); adaKes(); }
    if (x.kuln.jawatan === 'kelab' && b === 9) { kes.reputasi = (kes.reputasi || 0) + CONFIG.KULN.pau.reputasi; ev.push({ jenis: 'badan', mesej: '✈️ Anda berbahas di PAU sebagai wakil Kelab UMNO Luar Negara. Reputasi +' + CONFIG.KULN.pau.reputasi + '.' }); adaKes(); }
    // Majlis Ulama: kenaikan tahap
    var N = CONFIG.ULAMA.naik;
    if (x.ulama.ahli && x.ulama.tahap === 0 && x.ulama.halaqah >= N.panel) { x.ulama.tahap = 1; ev.push({ jenis: 'badan', mesej: '🕌 Anda dilantik Panel Muzakarah Majlis Ulama UMNO.' }); adaKes(); }
    if (x.ulama.ahli && x.ulama.tahap === 1 && x.ulama.muzakarah >= N.tertinggi && (Number(p.ip) || 0) >= N.ipTertinggi) { x.ulama.tahap = 2; ev.push({ jenis: 'badan', mesej: '🕌 Anda dilantik Anggota Tertinggi Majlis Ulama UMNO.' }); adaKes(); }
    // Lantikan Presiden: rombakan & tawaran
    var e0 = E(), pilih = !!(e0 && e0.adalahTahunPemilihan && e0.adalahTahunPemilihan(t)), L = x.lantikan, dL = L ? CONFIG.LANTIKAN[L.kod] : null;
    if (L && restu(p, x) < CONFIG.RESTU.lucut) { ev.push({ jenis: 'badan', mesej: '📜 Presiden melucutkan anda daripada jawatan ' + dL.nama + ' (Restu Presiden rendah).' }); x.lantikan = null; L = null; adaKes(); }
    if (b === CONFIG.TAWARAN.bulan && !(x.tawaran && x.tawaran.tahun === t) && !presiden(p)) {
      if (pilih && L && L.tahun !== t) { ev.push({ jenis: 'badan', mesej: '📜 Rombakan selepas PAU: penggal ' + dL.nama + ' tamat.' }); x.lantikan = null; L = null; adaKes(); }
      if (!L && !layak(p, 'lantikan') && st !== 'digantung' && (pilih || rng() < CONFIG.TAWARAN.peluangBukanPilihan)) {
        var tw = janaTawaran(p, x, rng); if (tw.length) { x.tawaran = { senarai: tw, tahun: t }; ev.push({ jenis: 'badan', mesej: '📜 Presiden menawarkan ' + tw.length + ' jawatan lantikan kepada anda. Lihat kad Badan UMNO (Tindakan › Parti).' }); adaKes(); }
      }
    }
    if (x.tawaran && x.tawaran.tahun !== t && b >= CONFIG.TAWARAN.bulan) { x.tawaran = null; adaKes(); }
    // v15.06: konflik kepentingan badan bebas
    if (L && CONFIG.LANTIKAN[L.kod].bebas) {
      var kg = jawatanKerajaan(p), ka = kg || jawatanPartiAtas(p);
      if (ka) { ev.push({ jenis: 'badan', mesej: '📜 Anda kini memegang jawatan ' + ka + '. Jawatan ' + CONFIG.LANTIKAN[L.kod].nama + ' dilepaskan untuk mengelak konflik kepentingan.' }); x.lantikan = null; x.kesDisiplin = null; L = null; adaKes(); }
    }
    // v15.06: tekanan kes disiplin
    var KD = CONFIG.KES_DISIPLIN;
    if (x.kesDisiplin && idx(p) - x.kesDisiplin.idx >= KD.tempoh) { ev.push({ jenis: 'badan', mesej: '⚖️ Kes ' + x.kesDisiplin.nama + ' diputuskan oleh ahli lembaga lain tanpa anda.' }); x.kesDisiplin = null; adaKes(); }
    if (L && L.kod === 'disiplin' && b === KD.bulan && x.kesDiTahun !== t && !x.kesDisiplin) {
      x.kesDiTahun = t; adaKes();
      if (rng() < KD.peluang) { var D0 = DT(), r3 = benih(p, 'kes|' + t), nmK = D0 && D0.janaNama ? D0.janaNama(r3, 'L', 'dato', { senior: true }) : 'Pemimpin NPC'; x.kesDisiplin = { nama: nmK, idx: idx(p) }; ev.push({ jenis: 'badan', mesej: '⚖️ Pejabat Presiden meminta pendengaran kes disiplin Naib Presiden ' + nmK + ' ditangguhkan. Buat keputusan di kad Badan UMNO (Tindakan › Parti).' }); }
    }
    // v15.06: barisan Presiden — Lembaga Disiplin bebas / setia (setiap PAU)
    if (presiden(p) && b === 9 && x.presiden.disiplin) {
      if (x.presiden.disiplin === 'cekap') { var I2 = modul('MyPolitikIntegriti', 'integriti.js'); try { if (I2 && I2.ubahSkor) { I2.ubahSkor(CONFIG.PRESIDEN.disiplinBebas, 'Lembaga Disiplin bebas'); p = Sv.loadPlayer(); } } catch (e2) { /* abai */ } ev.push({ jenis: 'badan', mesej: '⚖️ Lembaga Disiplin yang bebas meningkatkan kepercayaan ahli. Integriti +' + CONFIG.PRESIDEN.disiplinBebas + '.' }); }
      else if (Et && Et.getEtika) { var e3 = Et.getEtika(p); e3.risiko = clamp((Number(e3.risiko) || 0) + CONFIG.PRESIDEN.disiplinSetiaRisiko, 0, 100); patch.etika = e3; ev.push({ jenis: 'badan', mesej: '⚖️ Lembaga Disiplin dilihat berat sebelah. Risiko Etika parti +' + CONFIG.PRESIDEN.disiplinSetiaRisiko + '.' }); }
      adaKes();
    }
    // kesan bulanan lantikan
    if (L && st !== 'digantung') {
      kes.ap = (kes.ap || 0) + CONFIG.AP_BULAN; var d = CONFIG.LANTIKAN[L.kod];
      if (d.ip) { kes.ip = (kes.ip || 0) + d.ip; }
      if (d.akar) { kes.kesetiaan = { akarUmbi: d.akar }; }
      if (d.belia) { ubahMedia(p, patch, d.belia, 0); }
      if (d.modal && Et && Et.selepasTindakanBersih) { patch.etika = Object.assign({}, Et.selepasTindakanBersih(p, { modal: d.modal }), patch.etika && patch.etika.risiko !== undefined ? { risiko: patch.etika.risiko } : {}); }
      if (d.reputasiPAU && b === 9) { kes.reputasi = (kes.reputasi || 0) + d.reputasiPAU; ev.push({ jenis: 'badan', mesej: '📜 Anda membentang usul pindaan perlembagaan di PAU. Reputasi +' + d.reputasiPAU + '.' }); }
      adaKes();
    }
    if (ubah || Object.keys(kes).length) { patch.badan = x; Sv.applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: patch }); }
    return { peristiwa: ev };
  }

  /* ---------- integrasi ---------- */
  /** Bonus sokongan permulaan kempen PRU (js/pru.js). a = objek kempen (constituencyType) jika ada. */
  function bonusKempen(p, a) {
    if (!umno(p) || !p.badan) { return 0; } var x = getB(p), n = 0, L = x.lantikan, d = L ? CONFIG.LANTIKAN[L.kod] : null;
    if (d && d.kempen) { n += d.kempen; } if (d && d.kempenLuar && a && a.constituencyType === 'RURAL') { n += d.kempenLuar; }
    if (x.ulama.ahli && x.ulama.tahap >= 1) { n += CONFIG.ULAMA.bonusKempen; }
    if (presiden(p) && x.presiden.pilihanraya === 'cekap') { n += CONFIG.PRESIDEN.cekapKempen; }
    return n;
  }
  /** Bonus kekuatan pemilihan (js/election.js): Pengerusi UMNOSiswa Kampus -> Ketua Pemuda Cawangan; Presiden dengan barisan setia -> pertandingan Presiden. */
  function bonusUndi(p, d) {
    if (!umno(p) || !p.badan || !d) { return 0; } var x = getB(p), n = 0;
    if ((x.siswa.jawatan || x.pernah.siswaKampus) && d.sayap === 'pemuda' && d.peringkat === 'cawangan') { n += CONFIG.SISWA.bonusPemuda; }
    if (d.kod === 'presiden') { n += Math.min(CONFIG.PRESIDEN.setiaMaks, Object.keys(x.presiden).filter(function (k) { return x.presiden[k] === 'setia'; }).length * CONFIG.PRESIDEN.setia); }
    return n;
  }
  /** Bonus peluang lantikan kerajaan (js/kabinet.js): Executive Apprentice. */
  function bonusLantikan(p) { if (!umno(p) || !p.badan) { return 0; } return Math.min(CONFIG.KULN.lantikanMaks, getB(p).kuln.apprentice * CONFIG.KULN.aktiviti.apprentice.lantikan); }
  /** Bonus peluang istiadat gelaran (js/gelaran.js). */
  function bonusIstiadat(p) { if (!umno(p) || !p.badan) { return 0; } var L = getB(p).lantikan; return L && CONFIG.LANTIKAN[L.kod].istiadat ? CONFIG.LANTIKAN[L.kod].istiadat : 0; }

  function jawatanBadan(x) {
    var o = [];
    if (x.siswa.ahli) { o.push({ kod: 'siswa', nama: x.siswa.jawatan === 'presiden' ? 'Presiden UMNOSiswa Malaysia' : x.siswa.jawatan === 'kampus' ? 'Pengerusi UMNOSiswa Kampus' : 'Ahli UMNOSiswa' }); }
    if (x.kuln.ahli) { o.push({ kod: 'kuln', nama: x.kuln.jawatan === 'kelab' ? 'Pengerusi Kelab UMNO Luar Negara' : 'Ahli Kelab UMNO Luar Negara' }); }
    if (x.ulama.ahli) { o.push({ kod: 'ulama', nama: CONFIG.ULAMA.TAHAP[x.ulama.tahap] + ' Majlis Ulama' }); }
    return o;
  }
  function lencanaHTML(p) {
    if (!umno(p) || !p.badan) { return ''; } var x = getB(p), W = { siswa: '#E9F7EF', kuln: '#E7F0FD', ulama: '#F1EFE6' };
    var h = jawatanBadan(x).map(function (j) { return ' <span class="badge-badan" style="background:' + W[j.kod] + '">' + CONFIG.BADAN[j.kod].ikon + ' <span>' + j.nama + '</span></span>'; }).join('');
    if (x.lantikan) { h += ' <span class="badge-office badge-office--veteran">' + CONFIG.LANTIKAN[x.lantikan.kod].nama + '</span>'; }
    return h;
  }
  function htmlStruktur(p) {
    if (!umno(p)) { return ''; }
    var x = getB(p), t = kitar(p), pr = presiden(p), esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var baris = Object.keys(CONFIG.LANTIKAN).filter(function (k) { return k !== 'sabah' || p.negeri === 'Sabah'; }).map(function (k) {
      var d = CONFIG.LANTIKAN[k], anda = x.lantikan && x.lantikan.kod === k, nm = anda ? p.nama : pr && x.presiden[k] ? calonPresiden(p, k).filter(function (c) { return c.jenis === x.presiden[k]; })[0].nama : namaNPC(p, k, t);
      return '<div class="org-baris' + (anda ? ' is-anda' : '') + '"><span>' + d.ikon + ' <span>' + esc(d.nama) + '</span></span><span><span data-i18n-skip>' + esc(nm) + '</span>' + (anda ? ' <span>(anda)</span>' : '') + '</span></div>';
    }).join('');
    return '<div><h3 class="org-h">📜 Jemaah Penasihat, Majlis &amp; Sekretariat</h3>' + baris + '</div>';
  }

  function ringkasan(p) {
    var x = getB(p), akt = function (kod) { var g = kod === 'siswa' ? CONFIG.SISWA : kod === 'kuln' ? CONFIG.KULN : CONFIG.ULAMA; return Object.keys(g.aktiviti).map(function (id) { var e = semakAktiviti(p, kod, id, x); return Object.assign({ kod: kod, id: id, boleh: !e, sebab: e }, g.aktiviti[id]); }); };
    return { umno: umno(p), x: x, restu: restu(p, x), presiden: presiden(p),
      layak: { siswa: layak(p, 'siswa'), kuln: layak(p, 'kuln'), ulama: layak(p, 'ulama'), lantikan: layak(p, 'lantikan') },
      nilai: { siswa: nilaiLayak(p, 'siswa'), kuln: nilaiLayak(p, 'kuln'), ulama: nilaiLayak(p, 'ulama') },
      aktiviti: { siswa: akt('siswa'), kuln: akt('kuln'), ulama: akt('ulama') }, jawatan: jawatanBadan(x),
      tawaran: x.tawaran ? x.tawaran.senarai.map(function (k) { return Object.assign({ kod: k }, CONFIG.LANTIKAN[k]); }) : [],
      lantikan: x.lantikan ? Object.assign({ kod: x.lantikan.kod }, CONFIG.LANTIKAN[x.lantikan.kod]) : null, kesDisiplin: x.kesDisiplin || null,
      bebas: { disiplin: sebabBebas(p, 'disiplin'), perlembagaan: sebabBebas(p, 'perlembagaan') }, diutamakan: diutamakan(p),
      barisan: presiden(p) ? Object.keys(CONFIG.LANTIKAN).filter(function (k) { return k !== 'sabah' || p.negeri === 'Sabah'; }).map(function (k) { return { kod: k, nama: CONFIG.LANTIKAN[k].nama, ikon: CONFIG.LANTIKAN[k].ikon, pilih: x.presiden[k] || '', calon: calonPresiden(p, k) }; }) : [] };
  }

  return { CONFIG: CONFIG, bidangIslam: bidangIslam, getB: getB, restu: restu, layak: layak, sertai: sertai, semakAktiviti: semakAktiviti, aktiviti: aktiviti, terima: terima, tolak: tolak, letak: letak,
    calonPresiden: calonPresiden, lantikNPC: lantikNPC, jawabKes: jawabKes, sebabBebas: sebabBebas, jawatanKerajaan: jawatanKerajaan, prosesBulan: prosesBulan, bonusKempen: bonusKempen, bonusUndi: bonusUndi, bonusLantikan: bonusLantikan, bonusIstiadat: bonusIstiadat,
    lencanaHTML: lencanaHTML, htmlStruktur: htmlStruktur, ringkasan: ringkasan, janaTawaran: janaTawaran };
});
/* js/sosial.js */
;/* ==========================================================================
   Nusa Politik — js/sosial.js   (v14.95, maklum balas baris 78 "media sosial", mockup dipersetujui)
   📱 Media Sosial (tab Tindakan › Media): meter pengikut + hantaran (1 AP, maks 2 sebulan):
     🏘️ Kerja kawasan (+3%, Akar Umbi +1) · 🎬 Video santai (+8%, Belia +1, tular 15%) · 🗞️ Ulasan isu (+5%, IP +5, kontroversi 10%)
     ⚔️ Serang lawan (+12%, Persepsi Negatif +3, kontroversi 30%). 👥 Pengurus media sosial: RM 3,000 sebulan, 1 hantaran Kerja kawasan automatik.
   Tahap: Mikro 10,000 (Belia +1, kempen PRU +1) · Pengaruh 100,000 (+2, +2, IP +2 sebulan) · Bintang 1,000,000 (+3, +3, IP +4 sebulan).
   Tular positif: pengikut ×1.5, Reputasi +2. Kontroversi: Padam & mohon maaf (Reputasi −1, pengikut −5%) /
   Pertahankan (pengikut +5%, 40% laporan polis Seksyen 233 Akta Komunikasi dan Multimedia 1998: Integriti −5, Stres +10).
   Tiada hantaran sebulan: pengikut −2%. Bonus kempen PRU: js/pru.js. Sokongan Belia & Persepsi: p.media (js/media.js).
   State p.sosial = { pengikut, bulan (idx), kali, pengurus (bool), kontroversi: { jenis, idx } | null, akhirHantar (idx) }
   ANDAIAN: semua angka penyeimbang simulasi.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSosial = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function fmt(n) { return Math.round(Number(n) || 0).toLocaleString('en'); }

  var CONFIG = {
    MULA: [500, 2000], MAKS_BULAN: 2, SUSUT: 0.02, AP: 1,
    HANTAR: {
      kawasan: { ikon: '🏘️', nama: 'Kerja kawasan', naik: 0.03, akar: 1, tular: 0, kontro: 0 },
      video: { ikon: '🎬', nama: 'Video santai / pendek', naik: 0.08, belia: 1, tular: 0.15, kontro: 0 },
      isu: { ikon: '🗞️', nama: 'Ulasan isu semasa', naik: 0.05, ip: 5, tular: 0, kontro: 0.10 },
      serang: { ikon: '⚔️', nama: 'Serang lawan politik', naik: 0.12, persepsi: 3, tular: 0, kontro: 0.30 }
    },
    TAHAP: [{ min: 1000000, nama: 'Bintang', belia: 3, kempen: 3, ip: 4 }, { min: 100000, nama: 'Pengaruh', belia: 2, kempen: 2, ip: 2 }, { min: 10000, nama: 'Mikro', belia: 1, kempen: 1, ip: 0 }],
    TULAR: { kali: 1.5, reputasi: 2 },
    KONTRO: { maaf: { reputasi: -1, pengikut: -0.05 }, tahan: { pengikut: 0.05, polis: 0.4, integriti: -5, stres: 10 } },
    PENGURUS: { myr: 3000 }, DUIT: { min: 10000, asas: 200, kuasa: 0.8, maks: 30000 },   // v17.29 (baris 245)
    BELIA_HAD: 75
  };

  function getSO(p) {
    var x = p && p.sosial && typeof p.sosial === 'object' ? salin(p.sosial) : {};
    if (typeof x.pengikut !== 'number') { var rep = clamp(Number(p && p.reputasi) || 50, 0, 100); x.pengikut = Math.round(CONFIG.MULA[0] + (CONFIG.MULA[1] - CONFIG.MULA[0]) * rep / 100); }
    x.kali = Number(x.kali) || 0; x.bulan = Number(x.bulan) || 0; return x;
  }
  function tahap(n) { for (var i = 0; i < CONFIG.TAHAP.length; i++) { if (n >= CONFIG.TAHAP[i].min) { return CONFIG.TAHAP[i]; } } return null; }
  function seterusnya(n) { var t = CONFIG.TAHAP.slice().reverse().filter(function (x) { return n < x.min; })[0]; return t || null; }
  function kaliBulan(p, x) { return x.bulan === idx(p) ? x.kali : 0; }
  /** Bonus sokongan permulaan kempen PRU (js/pru.js). */
  function bonusKempen(p) { var t = tahap(getSO(p).pengikut); return t ? t.kempen : 0; }

  /** Pendapatan sebulan daripada pengikut (iklan dan tajaan). Dibayar hanya jika ada hantaran bulan lalu atau pengurus. */
  function pendapatan(p) { var D = CONFIG.DUIT, n = getSO(p).pengikut; return !p || p.tamat || !p.sosial || n < D.min ? 0 : Math.min(D.maks, Math.round(D.asas * Math.pow(n / D.min, D.kuasa) / 10) * 10); }
  function semak(p, id) {
    var x = getSO(p), h = CONFIG.HANTAR[id]; if (!h) { return 'Pilihan tidak sah.'; }
    if (p.tamat) { return 'Kerjaya tamat.'; }
    if (x.kontroversi) { return 'Selesaikan kontroversi dahulu.'; }
    if (kaliBulan(p, x) >= CONFIG.MAKS_BULAN) { return 'Maksimum ' + CONFIG.MAKS_BULAN + ' hantaran sebulan.'; }
    if ((Number(p.ap) || 0) < CONFIG.AP) { return 'AP tidak mencukupi.'; }
    return '';
  }
  function kesanMedia(p, patch, belia, persepsi) {
    if (!belia && !persepsi) { return; }
    var M = modul('MyPolitikMedia', 'media.js'), d = M && M.getMedia ? salin(M.getMedia(p)) : salin(p.media || {});
    if (belia) { d.belia = clamp((Number(d.belia) || 0) + belia, 0, 100); }
    if (persepsi) { d.persepsi = clamp((Number(d.persepsi) || 0) + persepsi, 0, 100); }
    patch.media = d;
  }
  /** Hantar kandungan. rng pilihan (ujian). */
  function hantar(id, o) {
    var Sv = S(), p = Sv.loadPlayer(), e = semak(p, id); if (e) { return { ok: false, ralat: e }; }
    var r = (o && o.rng) || Math.random, h = CONFIG.HANTAR[id], x = getSO(p), kes = { ap: -CONFIG.AP }, patch = {}, ms = h.ikon + ' ' + h.nama + ': ';
    if (x.bulan !== idx(p)) { x.bulan = idx(p); x.kali = 0; }
    x.kali += 1; x.akhirHantar = idx(p);
    var naik = Math.max(50, Math.round(x.pengikut * h.naik)); x.pengikut += naik; ms += 'pengikut +' + fmt(naik) + '.';
    if (h.akar) { kes.kesetiaan = { akarUmbi: h.akar }; }
    if (h.ip) { kes.ip = h.ip; }
    kesanMedia(p, patch, h.belia || 0, h.persepsi || 0);
    var tular = false, kontro = false;
    if (h.tular && r() < h.tular) { tular = true; var t0 = x.pengikut; x.pengikut = Math.round(x.pengikut * CONFIG.TULAR.kali); kes.reputasi = CONFIG.TULAR.reputasi; ms += ' 🔥 Tular! Pengikut +' + fmt(x.pengikut - t0) + ', Reputasi +' + CONFIG.TULAR.reputasi + '.'; }
    else if (h.kontro && r() < h.kontro) { kontro = true; x.kontroversi = { jenis: id, idx: idx(p) }; ms += ' ⚠️ Hantaran anda mencetuskan kontroversi. Pilih tindakan dalam kad Media Sosial.'; }
    patch.sosial = x;
    var res = Sv.applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'sosial_' + id, nama: 'Media sosial: ' + h.nama, peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: ms, tular: tular, kontroversi: kontro } : { ok: false, ralat: res.ralat };
  }
  function jawabKontroversi(pilih, o) {
    var Sv = S(), p = Sv.loadPlayer(), x = getSO(p); if (!x.kontroversi) { return { ok: false, ralat: 'Tiada kontroversi.' }; }
    var r = (o && o.rng) || Math.random, K = CONFIG.KONTRO, kes = {}, ms;
    if (pilih === 'maaf') { var t = Math.round(x.pengikut * -K.maaf.pengikut); x.pengikut -= t; kes.reputasi = K.maaf.reputasi; ms = '🙏 Hantaran dipadam dan anda memohon maaf. Pengikut −' + fmt(t) + ', Reputasi ' + K.maaf.reputasi + '.'; }
    else if (pilih === 'tahan') {
      var n = Math.round(x.pengikut * K.tahan.pengikut); x.pengikut += n; ms = '💪 Anda mempertahankan hantaran. Pengikut +' + fmt(n) + '.';
      if (r() < K.tahan.polis) {
        ms += ' 🚔 Laporan polis dibuat di bawah Seksyen 233 Akta Komunikasi dan Multimedia 1998: Integriti ' + K.tahan.integriti + ', Stres +' + K.tahan.stres + '.';
        var I = modul('MyPolitikIntegriti', 'integriti.js'); try { if (I && I.ubahSkor) { I.ubahSkor(K.tahan.integriti, 'Laporan polis: hantaran media sosial'); } } catch (e) { /* abai */ }
        var ST = modul('MyPolitikStres', 'stress.js'); try { if (ST && ST.laras) { ST.laras({ stress: K.tahan.stres }); } } catch (e) { /* abai */ }
        p = Sv.loadPlayer();
      }
    } else { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    x.kontroversi = null;
    var res = Sv.applyEffects(kes, { kiraTindakan: false, patch: { sosial: x }, log: { tindakan: 'sosial_kontroversi', nama: 'Kontroversi media sosial: ' + (pilih === 'maaf' ? 'mohon maaf' : 'pertahankan'), peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: ms } : { ok: false, ralat: res.ralat };
  }
  function pengurus(aktif) {
    var Sv = S(), p = Sv.loadPlayer(), x = getSO(p); x.pengurus = !!aktif;
    var r = Sv.applyEffects({}, { kiraTindakan: false, patch: { sosial: x } });
    return r.ok ? { ok: true, mesej: aktif ? '👥 Pengurus media sosial diupah (RM ' + fmt(CONFIG.PENGURUS.myr) + ' sebulan).' : '👥 Pengurus media sosial diberhentikan.' } : { ok: false, ralat: r.ralat };
  }

  function prosesBulan() { var pI = S() && S().intip ? S().intip() : null; if (!pI || pI.tamat || !pI.sosial) { return { peristiwa: [] }; }   // v17.58: bacaan tanpa JSON.parse
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !p.sosial) { return { peristiwa: ev }; }
    var x = getSO(p), kes = {}, patch = {}, lepas = idx(p) - 1;
    if (x.kontroversi && x.kontroversi.idx < idx(p)) { x.kontroversi = null; var t = Math.round(x.pengikut * -CONFIG.KONTRO.maaf.pengikut); x.pengikut -= t; ev.push({ jenis: 'sosial', mesej: '📱 Kontroversi media sosial reda tanpa respons: pengikut −' + fmt(t) + '.' }); }
    var sudah = x.akhirHantar === lepas;
    if (x.pengurus) {
      if ((Number(p.myr) || 0) >= CONFIG.PENGURUS.myr) { kes.myr = -CONFIG.PENGURUS.myr; var n = Math.max(50, Math.round(x.pengikut * CONFIG.HANTAR.kawasan.naik)); x.pengikut += n; sudah = true; kes.kesetiaan = { akarUmbi: CONFIG.HANTAR.kawasan.akar }; }
      else { x.pengurus = false; ev.push({ jenis: 'sosial', mesej: '👥 Pengurus media sosial berhenti: dana tidak mencukupi.' }); }
    }
    var duit = sudah ? pendapatan(Object.assign({}, p, { sosial: x })) : 0; if (duit) { kes.myr = (kes.myr || 0) + duit; ev.push({ jenis: 'sosial', mesej: '📱 Pendapatan media sosial: RM ' + fmt(duit) + '.' }); }   // v17.29
    if (!sudah) { x.pengikut = Math.round(x.pengikut * (1 - CONFIG.SUSUT)); }
    var tp = tahap(x.pengikut);
    if (tp) { if (tp.ip) { kes.ip = tp.ip; } var M = modul('MyPolitikMedia', 'media.js'), d = M && M.getMedia ? salin(M.getMedia(p)) : null; if (d && (Number(d.belia) || 0) < CONFIG.BELIA_HAD) { d.belia = clamp((Number(d.belia) || 0) + tp.belia, 0, CONFIG.BELIA_HAD); patch.media = d; } }
    if (x.tahapLama !== (tp ? tp.nama : '')) { if (tp && (!x.tahapLama || CONFIG.TAHAP.map(function (z) { return z.nama; }).indexOf(tp.nama) < CONFIG.TAHAP.map(function (z) { return z.nama; }).indexOf(x.tahapLama))) { ev.push({ jenis: 'sosial', mesej: '📱 Akaun media sosial anda mencapai tahap ' + tp.nama + ' (' + fmt(tp.min) + ' pengikut).' }); } x.tahapLama = tp ? tp.nama : ''; }
    patch.sosial = x;
    Sv.applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: patch });
    return { peristiwa: ev };
  }

  function ringkasan(p) {
    var x = getSO(p), tp = tahap(x.pengikut), nx = seterusnya(x.pengikut);
    return { pendapatan: pendapatan(Object.assign({}, p, { sosial: x })), pengikut: x.pengikut, tahap: tp, seterusnya: nx, peratus: nx ? Math.round(x.pengikut / nx.min * 100) : 100, kali: kaliBulan(p, x), maks: CONFIG.MAKS_BULAN, pengurus: !!x.pengurus, kontroversi: x.kontroversi,
      hantar: Object.keys(CONFIG.HANTAR).map(function (id) { var e = semak(p, id); return Object.assign({ id: id, boleh: !e, sebab: e }, CONFIG.HANTAR[id]); }) };
  }

  return { CONFIG: CONFIG, getSO: getSO, tahap: tahap, bonusKempen: bonusKempen, pendapatan: pendapatan, semak: semak, hantar: hantar, jawabKontroversi: jawabKontroversi, pengurus: pengurus, prosesBulan: prosesBulan, ringkasan: ringkasan };
});
/* js/EventDatabase.js */
;/* ==========================================================================
   Nusa Politik — js/EventDatabase.js   (v7.25; v14.43: +24 acara ikut peranan)
   Pangkalan data acara rawak (ACARA). Dipecahkan daripada js/events.js supaya fail logik tidak terlalu panjang.
   Format acara dan makna medan: lihat "DEFINISI ACARA" dalam js/events.js.
   Penggunaan: MyPolitikEventDB.buat({ etika, sayapIni, ketuaSayap, bilJ, CONFIG }) -> senarai ACARA
   (fungsi pembantu dihantar masuk kerana beberapa syarat/berat acara menggunakannya).
   Perlu dimuatkan SEBELUM js/events.js.
   ========================================================================== */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikEventDB = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function () {
  'use strict';

  function buat(H) {
    var etika = H.etika, sayapIni = H.sayapIni, ketuaSayap = H.ketuaSayap, bilJ = H.bilJ, CONFIG = H.CONFIG;
    var ACARA = [
      /* --- Isu Cawangan --- */
      {
        id: 'dana_program_kering', kategori: 'cawangan', ikon: '💸', tajuk: 'Dana Program Cawangan Kering',
        huraian: 'Bendahari Cawangan {cawangan} melapor tabung program telah kosong, sedangkan majlis Hari Keluarga tinggal beberapa hari lagi. Ahli mula berbisik.',
        pilihan: [
          { id: 'a', label: 'Tampung dengan Dana sendiri', huraian: 'Anda keluarkan wang peribadi.', kesan: { myr: -400, ip: 12, kesetiaan: { ketuaCawangan: 6, akarUmbi: 4 } }, mesej: 'Majlis berjalan lancar. Ahli menghargai kesanggupan anda berkorban.' },
          { id: 'b', label: 'Kutip derma (guna AP)', huraian: 'Turun padang meminta sumbangan ahli.', kesan: { ap: -2, ip: 6, kesetiaan: { akarUmbi: 3 } }, mesej: 'Sumbangan terkumpul agak cukup. Majlis diadakan secara sederhana.' },
          { id: 'c', label: 'Biarkan Bendahari uruskan', huraian: 'Tiada kos, tetapi risiko kecewa.', kesan: { ip: -5, kesetiaan: { akarUmbi: -4, ketuaCawangan: -2 } }, mesej: 'Majlis dibatalkan. Ahli kecewa dengan kepimpinan cawangan.' }
        ]
      },
      {
        id: 'isu_keahlian', kategori: 'cawangan', ikon: '📋', tajuk: 'Isu Keahlian Tertunggak',
        huraian: 'Puluhan ahli di Cawangan {cawangan} didapati belum menjelaskan yuran dan terancam hilang kelayakan mengundi.',
        pilihan: [
          { id: 'a', label: 'Bayarkan yuran mereka', huraian: 'Kos tinggi, tetapi sokongan dijamin.', kesan: { myr: -500, ip: 8, kesetiaan: { akarUmbi: 8, ajk: 3 } }, mesej: 'Keahlian dipulihkan. Mereka berjanji menyokong anda.' },
          { id: 'b', label: 'Jalankan operasi ziarah', huraian: 'Pujuk satu demi satu.', kesan: { ap: -2, ip: 10, kesetiaan: { akarUmbi: 4 } }, mesej: 'Sebahagian besar ahli menjelaskan sendiri selepas dipujuk.' },
          { id: 'c', label: 'Biarkan', huraian: 'Tiada kos.', kesan: { kesetiaan: { akarUmbi: -6 }, ip: -4 }, mesej: 'Ramai ahli gugur kelayakan. Ada yang menyalahkan anda.' }
        ]
      },
      {
        id: 'ahli_baharu_ramai', kategori: 'cawangan', ikon: '🧑‍🤝‍🧑', tajuk: 'Gelombang Ahli Baharu',
        huraian: 'Sekumpulan belia di {dun} berminat menyertai parti tetapi mahu bertemu dengan anda dahulu.',
        pilihan: [
          { id: 'a', label: 'Anjur sesi bual mesra (Dana)', huraian: 'Sediakan jamuan ringan.', kesan: { myr: -150, ip: 14, kesetiaan: { akarUmbi: 5 } }, mesej: 'Belia teruja dan mendaftar ramai-ramai.' },
          { id: 'b', label: 'Jumpa sendiri (AP)', huraian: 'Luangkan masa bersembang.', kesan: { ap: -1, ip: 8, kesetiaan: { akarUmbi: 3 } }, mesej: 'Beberapa orang menyertai selepas bersembang dengan anda.' },
          { id: 'c', label: 'Minta mereka daftar sendiri', huraian: 'Abaikan.', kesan: { ip: -2 }, mesej: 'Minat mereka beransur pudar.' }
        ]
      },
      {
        id: 'pertikaian_ajk', kategori: 'cawangan', ikon: '⚖️', tajuk: 'Pertikaian Dalaman AJK',
        huraian: 'Dua AJK Cawangan {cawangan} bertelagah terbuka di WhatsApp. Tangkap layar sudah tersebar.',
        pilihan: [
          { id: 'a', label: 'Damaikan dengan jamuan (Dana)', huraian: 'Mengundang kedua-duanya makan malam.', kesan: { myr: -200, kesetiaan: { ajk: 8, ketuaCawangan: 3 } }, mesej: 'Kedua-dua pihak berdamai dan berjabat tangan.' },
          { id: 'b', label: 'Jadi orang tengah (AP)', huraian: 'Runding secara berasingan.', kesan: { ap: -2, ip: 6, kesetiaan: { ajk: 5 } }, mesej: 'Anda dihormati sebagai pendamai.' },
          { id: 'c', label: 'Tidak masuk campur', huraian: 'Biar reda sendiri.', kesan: { kesetiaan: { ajk: -6 }, ip: -3 }, mesej: 'Pertelagahan berlarutan dan memecahkan cawangan.' }
        ]
      },

      /* --- Projek / Aktiviti --- */
      {
        id: 'program_kebajikan', kategori: 'projek', ikon: '🤲', tajuk: 'Program Kebajikan Warga Emas',
        huraian: 'Sayap Wanita mencadangkan program kebajikan dan agihan bakul makanan untuk warga emas di {dun}. Mereka memerlukan penaja.',
        pilihan: [
          { id: 'a', label: 'Taja sepenuhnya (Dana)', huraian: 'Anda menjadi penaja utama.', kesan: { myr: -450, ip: 18, reputasi: 2, kesetiaan: { akarUmbi: 6 } }, mesej: 'Program meriah. Gambar anda tersebar dengan sentimen positif.' },
          { id: 'b', label: 'Turun membantu (AP)', huraian: 'Jadi sukarelawan agihan.', kesan: { ap: -2, ip: 10, kesetiaan: { akarUmbi: 4 } }, mesej: 'Warga emas mengenali wajah anda.' },
          { id: 'c', label: 'Hanya beri ucapan terima kasih', huraian: 'Tiada kos.', kesan: { ip: 1 }, mesej: 'Program berjalan kecil-kecilan tanpa banyak kesan.' }
        ]
      },
      {
        id: 'sukaneka_pemuda', kategori: 'projek', ikon: '⚽', tajuk: 'Sukaneka Pemuda',
        huraian: 'Pemuda cawangan mahu menganjurkan Sukaneka peringkat {bahagian}. Peluang menarik belia dan menunjukkan kepimpinan.',
        pilihan: [
          { id: 'a', label: 'Sediakan hadiah & jersi (Dana)', huraian: 'Penajaan penuh.', kesan: { myr: -350, ip: 14, kesetiaan: { akarUmbi: 5, ajk: 3 } }, mesej: 'Sukaneka meriah dengan ratusan peserta.' },
          { id: 'b', label: 'Jadi pengelola (AP)', huraian: 'Kendalikan pasukan dan jadual.', kesan: { ap: -2, ip: 9, kesetiaan: { akarUmbi: 4 } }, mesej: 'Penganjuran kemas dan anda dipuji.' },
          { id: 'c', label: 'Lepaskan peluang', huraian: 'Biar Pemuda uruskan sendiri.', kesan: { ip: -3, kesetiaan: { akarUmbi: -2 } }, mesej: 'Pemuda kecewa tiada sokongan.' }
        ]
      },
      {
        id: 'konvensyen_puteri', kategori: 'projek', syarat: function (p) { return !p.parti || p.parti === 'UMNO' || p.parti === 'MIC' || p.parti === 'PPP' || p.parti === 'GAGASAN' || p.parti === 'WARISAN' || p.parti === 'AMANAH' || p.parti === 'BERSATU' || p.parti === 'PEJUANG'; }, ikon: '🎤', tajuk: 'Konvensyen Puteri',
        huraian: 'Puteri UMNO menjemput anda hadir ke Konvensyen Puteri dan memohon sokongan logistik.',
        pilihan: [
          { id: 'a', label: 'Sumbang penginapan & bas (Dana)', huraian: 'Bantuan logistik.', kesan: { myr: -300, ip: 12, kesetiaan: { akarUmbi: 4, ajk: 4 } }, mesej: 'Delegasi cawangan anda menyerlah di konvensyen.' },
          { id: 'b', label: 'Hadir & berucap (AP)', huraian: 'Luangkan masa seharian.', kesan: { ap: -2, ip: 11, reputasi: 1 }, mesej: 'Ucapan anda mendapat tepukan gemuruh.' },
          { id: 'c', label: 'Hantar mesej tahniah sahaja', huraian: 'Tiada kos.', kesan: { ip: 1 }, mesej: 'Ucapan anda dibaca sepintas lalu.' }
        ]
      },
      {
        id: 'konvensyen_wanita', kategori: 'projek', syarat: function (p) { return !!p.parti && p.parti !== 'UMNO' && p.parti !== 'MIC' && p.parti !== 'PPP' && p.parti !== 'GAGASAN' && p.parti !== 'WARISAN' && p.parti !== 'AMANAH' && p.parti !== 'BERSATU' && p.parti !== 'PEJUANG'; }, ikon: '🎤', tajuk: 'Konvensyen Wanita',
        huraian: 'Wanita UMNO menjemput anda hadir ke Konvensyen Wanita peringkat pusat dan memohon sokongan logistik.',
        pilihan: [
          { id: 'a', label: 'Sumbang penginapan & bas (Dana)', huraian: 'Bantuan logistik.', kesan: { myr: -300, ip: 12, kesetiaan: { akarUmbi: 4, ajk: 4 } }, mesej: 'Delegasi cawangan anda menyerlah di konvensyen.' },
          { id: 'b', label: 'Hadir & berucap (AP)', huraian: 'Luangkan masa seharian.', kesan: { ap: -2, ip: 11, reputasi: 1 }, mesej: 'Ucapan anda mendapat tepukan gemuruh.' },
          { id: 'c', label: 'Hantar mesej tahniah sahaja', huraian: 'Tiada kos.', kesan: { ip: 1 }, mesej: 'Ucapan anda dibaca sepintas lalu.' }
        ]
      },
      {
        id: 'arahan_pusat_cawangan', kategori: 'projek', ikon: '🏛️', tajuk: 'Arahan Pusat: Pimpin Cawangan Kawasan Pembangkang', berat: 1,
        syarat: function (p) {
          var st = p.pru ? [p.pru.status, p.pru.statusKedua] : [], mp = st.some(function (x) { return x && x.jenis === 'MP'; });
          var pusat = Array.isArray(p.jawatanList) && p.jawatanList.some(function (j) { return j.peringkat === 'pusat'; });
          return p.parti === 'PBB' && mp && !pusat;
        },
        huraian: 'Anda Ahli Parlimen tanpa jawatan Pusat. Jawatankuasa Pusat meminta anda memimpin cawangan di sebuah kawasan pembangkang bagi memperkukuh parti di sana.',
        pilihan: [
          { id: 'a', label: 'Terima arahan Pusat', huraian: 'Kerja berat, tetapi Pusat menghargai anda. Stress +4.', kesan: { ip: 10, reputasi: 3 }, stres: { stress: 4 }, mesej: 'Anda menerima tugas itu. Pusat berpuas hati dan akar umbi di kawasan baharu mula mengenali anda.' },
          { id: 'b', label: 'Minta tangguh', huraian: 'Anda perlukan masa menyelesaikan urusan kawasan sendiri.', kesan: { ip: -5, kesetiaan: { ajk: -4 } }, mesej: 'Pusat bersetuju menangguhkan, tetapi sebahagian pemimpin menilai anda kurang komited.' },
          { id: 'c', label: 'Tolak', huraian: 'Anda enggan meninggalkan kawasan sendiri.', kesan: { reputasi: -6, ip: -4 }, mesej: 'Penolakan anda tidak disenangi Pusat dan menjejaskan nama baik anda.' }
        ]
      },
      {
        id: 'kursus_kepimpinan', kategori: 'projek', ikon: '🎓', tajuk: 'Kursus Kepimpinan Parti',
        huraian: 'Bahagian {bahagian} membuka tempat terhad untuk Kursus Kepimpinan. Peserta mendapat kenalan dan kredibiliti.',
        pilihan: [
          { id: 'a', label: 'Daftar kursus berbayar (Dana)', huraian: 'Kursus intensif tiga hari.', kesan: { myr: -400, ip: 16, reputasi: 2, kesetiaan: { ajk: 3 } }, mesej: 'Anda pulang dengan jaringan dan sijil yang bernilai.' },
          { id: 'b', label: 'Ikuti sesi percuma (AP)', huraian: 'Versi ringkas hujung minggu.', kesan: { ap: -2, ip: 8 }, mesej: 'Sesi ringkas, tetapi cukup menambah ilmu.' },
          { id: 'c', label: 'Tolak', huraian: 'Terlalu sibuk.', kesan: {}, mesej: 'Peluang berlalu begitu sahaja.' }
        ]
      },
      {
        id: 'gotong_royong_besar', kategori: 'projek', ikon: '🧹', tajuk: 'Gotong-Royong Perdana',
        huraian: 'Ketua Cawangan mengajak semua AJK menjayakan gotong-royong membersihkan surau dan balairaya.',
        pilihan: [
          { id: 'a', label: 'Sertai & bawa makanan', huraian: 'Guna AP dan Dana.', kesan: { ap: -1, myr: -100, ip: 10, kesetiaan: { ketuaCawangan: 8, akarUmbi: 4 } }, mesej: 'Ketua Cawangan menyebut nama anda dalam ucapan penutup.' },
          { id: 'b', label: 'Sertai sahaja (AP)', huraian: 'Turun bekerja.', kesan: { ap: -1, ip: 6, kesetiaan: { ketuaCawangan: 5 } }, mesej: 'Peluh anda dilihat ramai.' },
          { id: 'c', label: 'Beri alasan tidak hadir', huraian: 'Tiada kos.', kesan: { kesetiaan: { ketuaCawangan: -5 }, ip: -2 }, mesej: 'Ketiadaan anda disedari Ketua Cawangan.' }
        ]
      },

      /* --- Isu Tempatan --- */
      {
        id: 'banjir_kilat', kategori: 'tempatan', ikon: '🌊', tajuk: 'Banjir di Kawasan Cawangan',
        berat: function (p) { return CONFIG.BULAN_BANJIR.indexOf(p.bulan) >= 0 ? 4 : 0.6; },
        huraian: 'Hujan lebat berterusan. Beberapa kampung di Cawangan {cawangan} dinaiki air dan mangsa menunggu bantuan di pusat pemindahan.',
        pilihan: [
          { id: 'a', label: 'Sumbang bantuan tunai & makanan (Dana)', huraian: 'Kos besar, kesan besar.', kesan: { myr: -500, ip: 22, reputasi: 3, kesetiaan: { akarUmbi: 10 } }, mesej: 'Bantuan anda sampai pantas. Mangsa banjir berterima kasih.' },
          { id: 'b', label: 'Turun padang membantu (AP)', huraian: 'Bergotong-royong bersama sukarelawan.', kesan: { ap: -3, ip: 14, kesetiaan: { akarUmbi: 7 } }, mesej: 'Anda berlumpur bersama penduduk. Foto anda tular.' },
          { id: 'c', label: 'Abaikan', huraian: 'Serahkan kepada agensi.', kesan: { ip: -10, reputasi: -3, kesetiaan: { akarUmbi: -8 } }, mesej: 'Penduduk marah kerana ketiadaan anda ketika diperlukan.' }
        ]
      },
      {
        id: 'jalan_berlubang', kategori: 'tempatan', ikon: '🕳️', tajuk: 'Jalan Berlubang Jadi Viral',
        huraian: 'Gambar jalan berlubang di {dun} tular di media sosial. Penduduk menuntut tindakan wakil parti.',
        pilihan: [
          { id: 'a', label: 'Tampal sendiri melalui kontraktor kecil (Dana)', huraian: 'Pantas tetapi mahal.', kesan: { myr: -250, ip: 12, kesetiaan: { akarUmbi: 5 } }, mesej: 'Jalan ditampal dalam dua hari. Penduduk lega.' },
          { id: 'b', label: 'Adukan rasmi ke pejabat daerah (AP)', huraian: 'Desak melalui saluran.', kesan: { ap: -2, ip: 8, kesetiaan: { akarUmbi: 3 } }, mesej: 'Aduan anda diberi perhatian. Kerja baik pulih bermula.' },
          { id: 'c', label: 'Tunggu pihak berkuasa', huraian: 'Tiada tindakan.', kesan: { ip: -4, kesetiaan: { akarUmbi: -3 } }, mesej: 'Penduduk menyindir wakil parti yang menyepi.' }
        ]
      },
      {
        id: 'kenduri_kematian', kategori: 'tempatan', ikon: '🕊️', tajuk: 'Kematian Ahli Veteran',
        huraian: 'Seorang ahli veteran Cawangan {cawangan} meninggal dunia. Keluarganya mengharapkan kehadiran wakil parti.',
        pilihan: [
          { id: 'a', label: 'Hadir & beri sumbangan (Dana)', huraian: 'Sumbangan khairat.', kesan: { myr: -120, ip: 8, kesetiaan: { akarUmbi: 5, ketuaCawangan: 3 } }, mesej: 'Keluarga arwah terharu dengan keprihatinan anda.' },
          { id: 'b', label: 'Hadir menziarah (AP)', huraian: 'Beri takziah.', kesan: { ap: -1, ip: 6, kesetiaan: { akarUmbi: 4 } }, mesej: 'Kehadiran anda dihargai.' },
          { id: 'c', label: 'Hantar ucapan takziah sahaja', huraian: 'Tiada kos.', kesan: { ip: -2, kesetiaan: { akarUmbi: -2 } }, mesej: 'Ada yang menganggap anda tidak mengambil berat.' }
        ]
      },
      {
        id: 'kebakaran_rumah', kategori: 'tempatan', ikon: '🔥', tajuk: 'Kebakaran Rumah Penduduk',
        huraian: 'Sebuah rumah penduduk di {dun} terbakar. Keluarga itu kehilangan hampir segala-galanya.',
        pilihan: [
          { id: 'a', label: 'Sumbang wang & pakaian (Dana)', huraian: 'Bantuan segera.', kesan: { myr: -300, ip: 15, reputasi: 1, kesetiaan: { akarUmbi: 7 } }, mesej: 'Keluarga itu dapat berteduh sementara berkat bantuan anda.' },
          { id: 'b', label: 'Koordinasi bantuan ahli (AP)', huraian: 'Kumpul derma melalui cawangan.', kesan: { ap: -2, ip: 11, kesetiaan: { akarUmbi: 5, ajk: 3 } }, mesej: 'Ahli cawangan bergabung tenaga membantu mangsa.' },
          { id: 'c', label: 'Abaikan', huraian: 'Bukan urusan anda.', kesan: { ip: -6, kesetiaan: { akarUmbi: -5 } }, mesej: 'Kisah ini tersebar dan imej anda terjejas.' }
        ]
      },

      /* --- Politik / Media --- */
      {
        id: 'fitnah_media_sosial', kategori: 'politik', ikon: '📱', tajuk: 'Fitnah di Media Sosial',
        huraian: 'Akaun tanpa nama menuduh anda menyalahgunakan dana cawangan. Kandungan itu dikongsi di kumpulan WhatsApp ahli.',
        pilihan: [
          { id: 'a', label: 'Lantik peguam & keluarkan kenyataan (Dana)', huraian: 'Tegas dan rasmi.', kesan: { myr: -400, reputasi: 2, ip: 6 }, mesej: 'Tuduhan tidak berasas dibersihkan dan imej anda pulih.' },
          { id: 'b', label: 'Jelaskan secara peribadi (AP)', huraian: 'Terangkan kepada ketua-ketua.', kesan: { ap: -2, ip: 3, kesetiaan: { ketuaCawangan: 3 } }, mesej: 'Ketua-ketua menerima penjelasan anda.' },
          { id: 'c', label: 'Biarkan reda', huraian: 'Tiada kos.', hasil: [
              { peluang: 0.5, kesan: { ip: -2 }, mesej: 'Isu padam sendiri tanpa banyak kesan.' },
              { peluang: 0.5, kesan: { ip: -10, reputasi: -3, kesetiaan: { akarUmbi: -5 } }, mesej: 'Fitnah merebak dan ramai mula mempercayainya.' } ] }
        ]
      },
      {
        id: 'tawaran_penaja', kategori: 'politik', ikon: '🤝', tajuk: 'Tawaran Penaja Misteri',
        huraian: 'Seorang usahawan menawarkan RM 800 untuk "membantu aktiviti anda", tetapi mahu dijemput ke setiap majlis cawangan.',
        pilihan: [
          { id: 'a', label: 'Terima tawaran', huraian: 'Dapat wang, tetapi ada risiko.', hasil: [
              { peluang: 0.6, kesan: { myr: 800, ip: 3 }, mesej: 'Usahawan itu jujur dan wang digunakan untuk aktiviti.' },
              { peluang: 0.4, kesan: { myr: 800, reputasi: -5, ip: -8, kesetiaan: { ketuaCawangan: -6 } }, mesej: 'Hubungan itu dibongkar dan anda dituduh menerima dana tidak telus.' } ], kesan: {} },
          { id: 'b', label: 'Tolak baik-baik (AP)', huraian: 'Jelaskan sebab dengan hormat.', kesan: { ap: -1, reputasi: 1, ip: 2 }, mesej: 'Pendirian berintegriti anda dipuji.' },
          { id: 'c', label: 'Abaikan mesej itu', huraian: 'Tiada kos.', kesan: {}, mesej: 'Tawaran itu hilang begitu sahaja.' }
        ]
      },
      {
        id: 'wartawan_temu_bual', kategori: 'politik', ikon: '🎙️', tajuk: 'Wartawan Mahu Temu Bual',
        huraian: 'Wartawan portal berita tempatan mahu menemu bual anda tentang masa depan parti di peringkat akar umbi.',
        pilihan: [
          { id: 'a', label: 'Sediakan bahan & hadir (AP)', huraian: 'Bersedia sebaiknya.', kesan: { ap: -2, ip: 12, reputasi: 2 }, mesej: 'Temu bual tersiar dengan sorotan positif.' },
          { id: 'b', label: 'Jawab spontan', huraian: 'Tiada kos, tetapi berisiko.', hasil: [
              { peluang: 0.6, kesan: { ip: 6 }, mesej: 'Jawapan spontan anda kelihatan jujur dan meyakinkan.' },
              { peluang: 0.4, kesan: { ip: -6, reputasi: -2 }, mesej: 'Anda tersilap kata dan ayat itu dipotong untuk tajuk berita.' } ], kesan: {} },
          { id: 'c', label: 'Tolak temu bual', huraian: 'Tiada komen.', kesan: {}, mesej: 'Wartawan mencari tokoh lain.' }
        ]
      },

      /* --- Tataetika & Disiplin (Perlembagaan Fasal 20; Tataetika Ahli UMNO 2025) --- */
      {
        id: 'tawaran_wang_politik', kategori: 'politik', ikon: '💰', tajuk: 'Tawaran Wang Politik',
        huraian: 'Seorang taukeh yang rapat dengan Bahagian {bahagian} menghulurkan sampul tebal berisi RM 5,000 "untuk membantu kempen anda", dengan syarat anda memberi laluan kepada projeknya kelak. Tiada siapa lain melihat.',
        syarat: function (p) { return p.jawatan !== 'Ahli Biasa' || p.ip >= 40; },
        berat: function (p) { return (p.tahun - 2026) % 3 === 0 && p.bulan >= 3 && p.bulan <= 8 ? 2.5 : 0.5; },
        pilihan: [
          { id: 'a', label: 'Terima sampul itu', huraian: 'Dana segera, tetapi ini rasuah politik.', kesan: { myr: 5000, kesetiaan: { ajk: 4 } },
            etika: { modal: -12, risiko: 30, lapor: { peluang: 25, berat: 3, perkara: 'Menerima wang bagi mendapatkan sokongan dan kontrak (Tataetika Perkara 5.1.3, 6.1)', fasal: 'Fasal 20.13' } },
            mesej: 'Anda menyimpan sampul itu. Wang masuk, tetapi anda kini berhutang budi, dan ramai yang boleh bersuara kelak.' },
          { id: 'b', label: 'Tolak dan laporkan kepada Setiausaha Bahagian', huraian: 'Jujur dan selamat. Dikenang oleh akar umbi.', kesan: { ap: -1, ip: 6, reputasi: 4 },
            etika: { modal: 8, risiko: -10 }, mesej: 'Anda menolak dan melaporkan dengan jelas. Berita integriti anda tersebar dengan baik.' },
          { id: 'c', label: 'Tolak dengan sopan', huraian: 'Tiada kos.', kesan: {}, etika: { modal: 3 }, mesej: 'Taukeh itu beredar kecewa. Nama anda kekal bersih.' }
        ]
      },
      {
        id: 'aduan_tataetika_palsu', kategori: 'politik', ikon: '📨', tajuk: 'Fitnah: Dituduh Beri Wang Undi',
        huraian: 'Lawan anda menyebar mesej bahawa anda "membeli undi". Tuduhan itu tidak benar, tetapi sudah dikongsi dalam kumpulan WhatsApp Bahagian.',
        syarat: function (p) { return p.ip >= 30; },
        berat: function (p) { return (p.tahun - 2026) % 3 === 0 ? 1.5 : 0.4; },
        pilihan: [
          { id: 'a', label: 'Kemukakan penafian rasmi kepada JK Disiplin (AP)', huraian: 'Ikut saluran parti (Fasal 20.5).', kesan: { ap: -2, reputasi: 3 }, etika: { modal: 4, risiko: -8 },
            mesej: 'Jawatankuasa Disiplin menerima penafian anda dan memberi peringatan kepada penyebar fitnah.' },
          { id: 'b', label: 'Balas di media sosial', huraian: 'Memuaskan hati, tetapi anda pun melanggar Tataetika.', kesan: { ip: 4, reputasi: -3 },
            etika: { modal: -4, risiko: 12, lapor: { peluang: 14, berat: 1, perkara: 'Membalas fitnah di media sosial secara terbuka (Tataetika Perkara 5.3)', fasal: 'Tataetika 5.3' } },
            mesej: 'Balasan anda viral. Sokongan padu, namun ada yang mengadu kepada parti.' },
          { id: 'c', label: 'Abaikan', huraian: 'Biar masa menjawab.', kesan: { ip: -3 }, etika: { modal: -2 }, mesej: 'Desas-desus terus berlegar dan sebahagian ahli mula ragu.' }
        ]
      },
      {
        id: 'kenduri_kahwin_kempen', kategori: 'politik', ikon: '🍛', tajuk: 'Kenduri Kahwin Anak Ketua Cawangan',
        huraian: 'Anda dijemput ke kenduri kahwin di Cawangan {cawangan}. Ramai perwakilan hadir. Ada yang mengajak anda "bercakap sedikit" kepada para tetamu.',
        berat: function (p) { return (p.tahun - 2026) % 3 === 0 ? 1.5 : 0.6; },
        pilihan: [
          { id: 'a', label: 'Hadir, bersalam, tidak berucap', huraian: 'Tunjuk muka sebagai jiran.', kesan: { ip: 4, kesetiaan: { akarUmbi: 3 } }, etika: { modal: 3 },
            mesej: 'Anda dihormati kerana hadir tanpa berkempen.' },
          { id: 'b', label: 'Berucap meraih undi', huraian: 'Cepat dikenali, tetapi melanggar Tataetika Perkara 5.6.', kesan: { ip: 10, kesetiaan: { akarUmbi: 6, ajk: 3 } },
            etika: { modal: -3, risiko: 10, lapor: { peluang: 10, berat: 1, perkara: 'Berucap meraih undi di majlis kenduri (Tataetika Perkara 5.6)', fasal: 'Tataetika 5.6' } },
            mesej: 'Ucapan anda disambut. Seorang tetamu merakam sebahagiannya.' },
          { id: 'c', label: 'Tidak hadir', huraian: 'Hantar salam sahaja.', kesan: { ip: -2, kesetiaan: { akarUmbi: -2 } }, mesej: 'Ada yang berkecil hati.' }
        ]
      },
      {
        id: 'program_integriti', kategori: 'politik', ikon: '🎓', tajuk: 'Jemputan Program Integriti Ahli',
        huraian: 'Parti anda menganjurkan program Tataetika Ahli dan integriti di {dun}. Anda diminta mewakili Cawangan {cawangan}.',
        berat: 0.8,
        pilihan: [
          { id: 'a', label: 'Hadir dan jadi panel (AP)', huraian: 'Bina imej bersih.', kesan: { ap: -2, ip: 6, reputasi: 3 }, etika: { modal: 8, risiko: -12 }, mesej: 'Anda dikenali sebagai ahli yang berprinsip. Risiko dilapor merosot.' },
          { id: 'b', label: 'Hantar wakil', huraian: 'Kos kecil.', kesan: { ap: -1, ip: 2 }, etika: { modal: 2 }, mesej: 'Cawangan hadir, tetapi anda tidak kelihatan.' },
          { id: 'c', label: 'Abaikan', huraian: 'Tiada kos.', kesan: {}, mesej: 'Jemputan tidak dibalas.' }
        ]
      },
      {
        id: 'pendengaran_disiplin', kategori: 'politik', ikon: '⚖️', tajuk: 'Pendengaran Jawatankuasa Disiplin',
        huraian: 'Anda dipanggil Jawatankuasa Disiplin berhubung aduan terhadap anda. Keputusan akan dibuat bulan depan (Fasal 20.4 dan 20.5). Bagaimana anda mahu bertindak?',
        syarat: function (p) { return !!(p.etika && p.etika.siasatan && p.etika.siasatan.fasa === 'pendengaran' && !p.etika.siasatan.dijawab); },
        berat: function (p) { return p.etika && p.etika.siasatan && p.etika.siasatan.fasa === 'pendengaran' && !p.etika.siasatan.dijawab ? 1000 : 0; },
        pilihan: [
          { id: 'a', label: 'Kemukakan pembelaan bertulis dan saksi (AP)', huraian: 'Peluang terbaik mengurangkan hukuman.', kesan: { ap: -2 }, pendengaran: 'pembelaan', mesej: 'Pembelaan anda dikemukakan dengan teratur. Jawatankuasa mencatatnya.' },
          { id: 'b', label: 'Akui kesilapan dan mohon maaf', huraian: 'Sikap jujur sedikit meringankan.', kesan: { reputasi: 2 }, pendengaran: 'akur', mesej: 'Anda mengakui dan memohon maaf. Jawatankuasa mengambil kira keikhlasan anda.' },
          { id: 'c', label: 'Ugut bawa ke mahkamah awam', huraian: 'Fasal 20.7: membawa perkara parti ke mahkamah sebelum mematuhi peraturan parti menggugurkan keahlian.', kesan: {}, pendengaran: 'mahkamah', mesej: 'Anda mengancam mahkamah. Jawatankuasa mencatat bahawa anda telah melanggar Fasal 20.7.' }
        ]
      },

      /* --- Krisis Akar Umbi (v5.6): dicetus oleh Stress tinggi / jawatan tinggi. v5.7: berat naik mengikut bilangan jawatan --- */
      {
        id: 'akar_umbi_terpinggir', kategori: 'politik', krisis: true, ikon: '😔', tajuk: 'Akar Umbi Rasa Terpinggir',
        syarat: function (p) { return (Number(p.stress) || 0) >= 60 && p.jawatan !== 'Ahli Biasa'; },
        berat: function (p) { return 4 + ((Number(p.stress) || 0) - 60) / 4 + 2 * (bilJ(p) - 1); },
        huraian: 'Anda terlalu sibuk dengan tugas dan tekanan. Ahli cawangan {cawangan} merungut tidak pernah bertemu anda lagi dan mula berasa terpinggir.',
        pilihan: [
          { id: 'a', label: 'Lepaskan jawatan paling membebankan', huraian: 'Serahkan jawatan yang paling berat kepada orang lain. Stress -35.', lepasJawatan: true, stres: { stress: -35, kesihatan: 3 }, kesan: { kesetiaan: { akarUmbi: 6 } }, mesej: 'Anda melepaskan jawatan. Ahli menghargai kejujuran anda dan tekanan berkurang.' },
          { id: 'b', label: 'Turun padang bertemu ahli (AP)', huraian: 'Luangkan masa, tetapi memenatkan. Stress -5.', kesan: { ap: -3, kesetiaan: { akarUmbi: 5 } }, stres: { stress: -5 }, mesej: 'Ahli gembira anda hadir, namun jadual anda bertambah padat.' },
          { id: 'c', label: 'Abaikan rungutan itu', huraian: 'Sokongan akar umbi jatuh drastik.', kesan: { ip: -10, kesetiaan: { akarUmbi: -15 } }, stres: { stress: 6 }, mesej: 'Ahli berasa diketepikan. Sokongan akar umbi merosot dan tekanan anda bertambah.' }
        ]
      },
      {
        id: 'sabotaj_akar_umbi', kategori: 'politik', krisis: true, ikon: '🕵️', tajuk: 'Sabotaj dalam Cawangan',
        syarat: function (p) { return ((Number(p.stress) || 0) >= 65 || (p.stress >= 50 && p.jawatan === 'Presiden')) && p.jawatan !== 'Ahli Biasa'; },
        berat: function (p) { return 3 + ((Number(p.stress) || 0) - 60) / 4 + 2 * (bilJ(p) - 1); },
        huraian: 'Sekumpulan ahli yang marah menyebarkan khabar angin bahawa anda sudah letih dan tidak layak. Mereka menghalang usaha anda di persidangan tahunan cawangan {cawangan}.',
        pilihan: [
          { id: 'a', label: 'Letak jawatan paling membebankan dengan terhormat', huraian: 'Serangan terhenti. Stress -30.', lepasJawatan: true, stres: { stress: -30, kesihatan: 2 }, kesan: { reputasi: 1 }, mesej: 'Anda berundur dengan maruah. Serangan politik terhadap anda reda.' },
          { id: 'b', label: 'Bendung dengan jamuan & pujukan (Dana)', huraian: 'Kos tinggi tetapi menenangkan keadaan. Stress +4.', kesan: { myr: -600, kesetiaan: { akarUmbi: 4, ajk: 3 } }, stres: { stress: 4 }, mesej: 'Pujukan anda berjaya meredakan sebahagian ahli, tetapi anda semakin letih.' },
          { id: 'c', label: 'Lawan balik', huraian: 'Berisiko tinggi.', stres: { stress: 8 }, kesan: {}, hasil: [
              { peluang: 0.4, kesan: { ip: 6, kesetiaan: { akarUmbi: 3 } }, mesej: 'Anda mematahkan hujah mereka dan ahli kembali menyokong anda.' },
              { peluang: 0.6, kesan: { ip: -14, reputasi: -3, kesetiaan: { akarUmbi: -14, ajk: -8 } }, mesej: 'Pertengkaran terbuka merosakkan imej anda. Sokongan akar umbi jatuh drastik.' } ] }
        ]
      },
      {
        id: 'ahli_marah_pemimpin_letih', kategori: 'politik', krisis: true, ikon: '😡', tajuk: 'Ahli Marah: Pemimpin Dah Tak Peduli',
        syarat: function (p) { return (Number(p.stress) || 0) >= 60 && p.jawatan !== 'Ahli Biasa'; },
        berat: function (p) { return 3 + ((Number(p.stress) || 0) - 60) / 5 + 2 * (bilJ(p) - 1); },
        huraian: 'Ahli akar umbi di {dun} meluahkan kemarahan di media sosial kerana anda kelihatan letih, lewat membalas dan tidak lagi mendengar masalah mereka.',
        pilihan: [
          { id: 'a', label: 'Ambil cuti rehat sebulan (AP)', huraian: 'Pulihkan diri, dan minta ahli bersabar. Stress -20.', kesan: { ap: -3, kesetiaan: { akarUmbi: -3 } }, stres: { stress: -20, kesihatan: 5 }, mesej: 'Anda berehat dan kembali lebih bertenaga. Sedikit ahli kecewa, tetapi ramai memahami.' },
          { id: 'b', label: 'Lepaskan jawatan paling membebankan', huraian: 'Serahkan kepada orang lain. Stress -35.', lepasJawatan: true, stres: { stress: -35, kesihatan: 3 }, kesan: {}, mesej: 'Anda menyerahkan tugas kepada orang lain dan memulihkan diri.' },
          { id: 'c', label: 'Teruskan seperti biasa', huraian: 'Sokongan jatuh drastik.', kesan: { reputasi: -3, kesetiaan: { akarUmbi: -12, ajk: -6 } }, stres: { stress: 5 }, mesej: 'Kemarahan ahli merebak. Sokongan akar umbi jatuh dan tekanan anda bertambah.' }
        ]
      },
      {
        id: 'cemburu_cabaran_jawatan', kategori: 'politik', krisis: true, ikon: '🗡️', tajuk: 'Ahli Cemburu: Cabaran terhadap Kedudukan Anda',
        syarat: function (p) { return bilJ(p) >= 2 && (Number(p.stress) || 0) >= 80; },
        berat: function (p) { return 6 + 3 * (bilJ(p) - 2) + ((Number(p.stress) || 0) - 80) / 3; },
        huraian: 'Anda memegang terlalu banyak jawatan serentak dan sudah kepenatan. Pemimpin muda di {cawangan} berasa terpinggir dan cemburu; mereka mengumpul sokongan untuk mencabar dan merampas salah satu jawatan anda.',
        pilihan: [
          { id: 'a', label: 'Lepaskan jawatan paling membebankan', huraian: 'Beri laluan kepada orang lain. Stress -25.', lepasJawatan: true, stres: { stress: -25, kesihatan: 2 }, kesan: { kesetiaan: { akarUmbi: 5 } }, mesej: 'Anda melepaskan satu jawatan. Pencabar reda dan ahli menghargai langkah itu.' },
          { id: 'b', label: 'Agihkan tugas dan beri ruang kepada pencabar (AP)', huraian: 'Meredakan api cemburu, tetapi memerlukan tenaga. Stress -8.', kesan: { ap: -4, kesetiaan: { akarUmbi: 4, ajk: 3 } }, stres: { stress: -8 }, mesej: 'Anda mengagihkan beberapa tugas. Pencabar berpuas hati buat masa ini.' },
          { id: 'c', label: 'Pertahankan semua jawatan', huraian: 'Berisiko: pencabar mungkin merampas jawatan paling rendah anda.', stres: { stress: 8 }, kesan: {}, hasil: [
              { peluang: 0.45, kesan: { ip: 5, kesetiaan: { akarUmbi: 2 } }, mesej: 'Anda mematahkan cabaran itu dan kedudukan anda kekal.' },
              { peluang: 0.55, lucut: true, kesan: { ip: -10, reputasi: -2, kesetiaan: { akarUmbi: -12, ajk: -6 } }, mesej: 'Pencabar berjaya merampas salah satu jawatan anda dan sokongan akar umbi jatuh drastik.' } ] }
        ]
      },
      {
        id: 'monopoli_jawatan_sabotaj', kategori: 'politik', krisis: true, ikon: '😒', tajuk: 'Sabotaj: "Semua Jawatan Awak Nak Ambil?"',
        syarat: function (p) { return bilJ(p) >= 3 && (Number(p.stress) || 0) >= 70; },
        berat: function (p) { return 5 + (bilJ(p) - 3) * 2 + ((Number(p.stress) || 0) - 70) / 4; },
        huraian: 'Anda memegang jawatan di Cawangan, Bahagian dan Pusat sekaligus. Ahli yang tidak dilantik mengadu bahawa kuasa dimonopoli dan mula menyabotaj mesyuarat serta memboikot program anda.',
        pilihan: [
          { id: 'a', label: 'Lepaskan jawatan peringkat paling rendah', huraian: 'Beri peluang kepada ahli cawangan. Stress -15.', lepasJawatan: 'terendah', stres: { stress: -15, kesihatan: 2 }, kesan: { kesetiaan: { akarUmbi: 6 } }, mesej: 'Anda melepaskan jawatan peringkat bawah. Ahli tempatan menyambut baik keputusan anda.' },
          { id: 'b', label: 'Bendung dengan jamuan & pujukan (Dana)', huraian: 'Kos tinggi dan meletihkan. Stress +4.', kesan: { myr: -800, kesetiaan: { akarUmbi: 3, ajk: 3 } }, stres: { stress: 4 }, mesej: 'Pujukan anda meredakan sebahagian ahli, namun anda semakin letih.' },
          { id: 'c', label: 'Abaikan dan teruskan', huraian: 'Pembangkang dalaman menang sokongan; salah satu jawatan anda dilucutkan.', lucut: true, stres: { stress: 6 }, kesan: { ip: -8, kesetiaan: { akarUmbi: -14 } }, mesej: 'Sabotaj merebak dan salah satu jawatan anda dilucutkan. Sokongan akar umbi jatuh drastik.' }
        ]
      },

      /* --- Krisis & Dilema Kepimpinan (v5.8). hanyaKrisis: hanya keluar melalui undian krisis bulanan. 2-3 pilihan, sentiasa ada satu pilihan tanpa kos. --- */
      {
        id: 'krisis_pemberontakan_akar_umbi', kategori: 'krisis', krisis: true, hanyaKrisis: true, ikon: '🔥', tajuk: 'Pemberontakan Akar Umbi',
        berat: function (p) { var ak = (p.kesetiaan && Number(p.kesetiaan.akarUmbi)) || 0; return 2 + (ak < 40 ? 3 : 0) + ((Number(p.stress) || 0) >= 60 ? 2 : 0); },
        huraian: 'Sekumpulan ahli {cawangan} mengadakan mesyuarat tergempar tanpa pengetahuan anda. Mereka mahu memboikot program anda dan menuntut perubahan kepimpinan.',
        pilihan: [
          { id: 'a', label: 'Akur tuntutan dan taja dialog terbuka (Dana + AP)', huraian: 'Mahal dan meletihkan, tetapi meredakan api. Stress +3.', kesan: { myr: -600, ap: -2, kesetiaan: { akarUmbi: 8, ketuaCawangan: 3 } }, stres: { stress: 3 }, mesej: 'Dialog terbuka meredakan keadaan. Ketua ranting kembali menyokong anda.' },
          { id: 'b', label: 'Tegur dan singkirkan penghasut', huraian: 'Berisiko. Stress +5.', stres: { stress: 5 }, kesan: {}, hasil: [
              { peluang: 0.45, kesan: { ip: 6, kesetiaan: { ajk: 4, akarUmbi: 2 } }, mesej: 'Penghasut ditegur dan kumpulan itu berpecah. Kedudukan anda diperkukuh.' },
              { peluang: 0.55, kesan: { ip: -10, reputasi: -3, kesetiaan: { akarUmbi: -14, ajk: -6 } }, mesej: 'Tindakan keras menimbulkan lebih banyak kemarahan. Pemberontakan merebak ke ranting lain.' } ] },
          { id: 'c', label: 'Abaikan, mereka akan reda sendiri', huraian: 'Tiada kos, tetapi sokongan jatuh. Stress +6.', kesan: { ip: -8, kesetiaan: { akarUmbi: -16 } }, stres: { stress: 6 }, mesej: 'Pemberontakan dibiarkan membesar. Akar umbi berasa anda tidak peduli.' }
        ]
      },
      {
        id: 'krisis_kebocoran_dana', kategori: 'krisis', krisis: true, hanyaKrisis: true, ikon: '💸', tajuk: 'Isu Kebocoran Dana',
        berat: function (p) { return 2 + (Number(p.myr) >= 3000 ? 2 : 0); },
        huraian: 'Audit dalaman mendapati RM 4,800 dana program {cawangan} tidak dapat dijelaskan. Bendahari mengaku kehilangan resit, dan khabar angin sudah sampai ke Bahagian.',
        pilihan: [
          { id: 'a', label: 'Tanggung kerugian dengan Dana sendiri', huraian: 'Selamatkan nama baik. Stress +2.', kesan: { myr: -1500, ip: 4, reputasi: 2, kesetiaan: { akarUmbi: 4 } }, etika: { modal: 3 }, stres: { stress: 2 }, mesej: 'Anda menutup kekurangan dengan wang sendiri. Ahli menghormati sikap bertanggungjawab anda.' },
          { id: 'b', label: 'Laporkan dan minta siasatan dalaman (AP)', huraian: 'Jujur tetapi memalukan buat sementara. Stress +5.', kesan: { ap: -2, ip: -4, reputasi: 3, kesetiaan: { akarUmbi: -4, ajk: 3 } }, etika: { modal: 4 }, stres: { stress: 5 }, mesej: 'Siasatan dibuka. Imej cawangan tercalar tetapi integriti anda dipuji.' },
          { id: 'c', label: 'Tutup cerita secara senyap', huraian: 'Tiada kos, tetapi sangat berisiko. Stress +4.', stres: { stress: 4 }, etika: { modal: -4, risiko: 10 }, kesan: {}, hasil: [
              { peluang: 0.5, kesan: { ip: 0 }, mesej: 'Isu itu tenggelam tanpa sesiapa menyedarinya, buat masa ini.' },
              { peluang: 0.5, kesan: { ip: -15, reputasi: -4, kesetiaan: { akarUmbi: -12, ajk: -8 } }, mesej: 'Isu bocor ke media. Anda dituduh menutup salah laku dan sokongan runtuh.' } ] }
        ]
      },
      {
        id: 'krisis_sabotaj_musuh', kategori: 'krisis', krisis: true, hanyaKrisis: true, ikon: '🕵️', tajuk: 'Sabotaj Musuh Politik',
        berat: function (p) { return 2 + Math.min(3, Math.floor((Number(p.ip) || 0) / 150)); },
        huraian: 'Surat layang dan dokumen mesyuarat dalaman anda sampai ke tangan wartawan. Pesaing politik anda dipercayai berada di sebalik kebocoran itu.',
        pilihan: [
          { id: 'a', label: 'Siasat dan dedahkan dalangnya (AP + Dana)', huraian: 'Perlukan bukti kukuh. Stress +4.', kesan: { ap: -2, myr: -400 }, stres: { stress: 4 }, hasil: [
              { peluang: 0.5, kesan: { ip: 10, reputasi: 2, kesetiaan: { ajk: 4, perwakilan: 3 } }, mesej: 'Dalang dikenal pasti dan pesaing anda malu. Sokongan kepada anda menguat.' },
              { peluang: 0.5, kesan: { ip: -6, reputasi: -2 }, mesej: 'Bukti tidak cukup. Anda dituduh membuat tuduhan melulu.' } ] },
          { id: 'b', label: 'Perkukuh barisan: tutup semua pintu bocor (AP)', huraian: 'Selamat tetapi memenatkan. Stress +3.', kesan: { ap: -2, ip: 3, kesetiaan: { ajk: 5 } }, stres: { stress: 3 }, mesej: 'Anda mengetatkan kawalan maklumat. AJK lebih bersatu, walaupun suasana tegang.' },
          { id: 'c', label: 'Buat tidak tahu', huraian: 'Tiada kos. Stress +2.', kesan: { ip: -5, kesetiaan: { perwakilan: -4 } }, stres: { stress: 2 }, mesej: 'Anda berdiam diri. Pesaing menganggap anda lemah dan terus menyerang.' }
        ]
      },
      {
        id: 'krisis_kenyataan_media', kategori: 'krisis', krisis: true, hanyaKrisis: true, ikon: '🎙️', tajuk: 'Kontroversi Kenyataan Media',
        berat: function (p) { return 2 + ((Number(p.ip) || 0) >= 100 ? 2 : 0); },
        huraian: 'Sebahagian kenyataan anda dalam sidang media dipotong dan tular. Netizen menuduh anda menghina rakyat, dan kumpulan WhatsApp ahli penuh dengan kemarahan.',
        pilihan: [
          { id: 'a', label: 'Minta maaf secara terbuka', huraian: 'Pahit tetapi ikhlas. Stress -2.', kesan: { ip: -3, reputasi: 1, kesetiaan: { akarUmbi: 4 } }, stres: { stress: -2 }, mesej: 'Permohonan maaf anda diterima ramai. Kontroversi reda dalam beberapa hari.' },
          { id: 'b', label: 'Pertahankan kenyataan dengan penjelasan penuh (AP)', huraian: 'Berisiko. Stress +4.', kesan: { ap: -2 }, stres: { stress: 4 }, hasil: [
              { peluang: 0.5, kesan: { ip: 8, reputasi: 2, kesetiaan: { akarUmbi: 3 } }, mesej: 'Klip penuh disebarkan dan ramai sedar anda dipotong di luar konteks. Sokongan naik.' },
              { peluang: 0.5, kesan: { ip: -9, reputasi: -3, kesetiaan: { akarUmbi: -8 } }, mesej: 'Penjelasan anda dianggap berdolak-dalik dan kemarahan bertambah.' } ] },
          { id: 'c', label: 'Salahkan wartawan dan netizen', huraian: 'Memuaskan hati, tetapi sokongan jatuh. Stress +3.', kesan: { ip: -8, reputasi: -3, kesetiaan: { akarUmbi: -7 } }, stres: { stress: 3 }, mesej: 'Anda menyalahkan orang lain. Ramai menganggap anda angkuh dan tidak bertanggungjawab.' }
        ]
      },
      {
        id: 'krisis_skandal_orang_kanan', kategori: 'krisis', krisis: true, hanyaKrisis: true, ikon: '📰', tajuk: 'Skandal Orang Kanan',
        berat: 2,
        huraian: 'Setiausaha politik anda didakwa menyalahgunakan nama anda untuk mengutip "sumbangan" daripada peniaga di {dun}. Media mula bertanya sama ada anda tahu.',
        pilihan: [
          { id: 'a', label: 'Pecat serta-merta dan buat laporan', huraian: 'Tegas dan bersih. Stress +3.', kesan: { ip: 2, reputasi: 2, kesetiaan: { akarUmbi: 3, ajk: -3 } }, etika: { modal: 3 }, stres: { stress: 3 }, mesej: 'Anda bertindak tegas. Imej bersih terpelihara, walaupun sebahagian AJK yang rapat dengannya kecewa.' },
          { id: 'b', label: 'Lindungi dia dan nafikan segala tuduhan', huraian: 'Tiada kos, tetapi berisiko tinggi. Stress +5.', stres: { stress: 5 }, etika: { modal: -3, risiko: 8 }, kesan: {}, hasil: [
              { peluang: 0.4, kesan: { kesetiaan: { ajk: 5 } }, mesej: 'Tuduhan tidak dapat dibuktikan dan orang kanan anda terhutang budi.' },
              { peluang: 0.6, kesan: { ip: -12, reputasi: -4, kesetiaan: { akarUmbi: -10 } }, mesej: 'Bukti baharu muncul dan anda dituduh bersubahat. Sokongan akar umbi jatuh.' } ] },
          { id: 'c', label: 'Serahkan kepada Jawatankuasa Disiplin (AP)', huraian: 'Ikut saluran rasmi. Stress +2.', kesan: { ap: -1, ip: -2, reputasi: 2, kesetiaan: { ajk: 2 } }, etika: { modal: 2 }, stres: { stress: 2 }, mesej: 'Anda menyerahkan perkara itu kepada parti. Prosesnya lambat tetapi anda dilihat adil.' }
        ]
      },
      /* --- v6.4: Peristiwa khas sayap (hanya untuk laluan sayap berkenaan) --- */
      {
        id: 'sayap_pemuda_siswazah', kategori: 'sayap', ikon: '🎓', tajuk: 'Siswazah Belia Menganggur Mengadu',
        syarat: function (p) { return sayapIni(p, 'pemuda'); }, berat: 1.5,
        huraian: 'Sekumpulan siswazah belia di {cawangan} sudah berbulan menganggur dan mengadu gaji permulaan yang ditawarkan terlalu rendah. Mereka bertanya apa yang Pemuda boleh buat untuk mereka.',
        pilihan: [
          { id: 'a', label: 'Anjur bengkel kerjaya dan temu duga (Dana + AP)', huraian: 'Kos sederhana, kesan jelas. Stress +1.', kesan: { myr: -500, ap: -1, ip: 8, kesetiaan: { akarUmbi: 5 } }, stres: { stress: 1 }, mesej: 'Bengkel itu dipenuhi belia. Beberapa orang mendapat temu duga dan nama Pemuda disebut baik.' },
          { id: 'b', label: 'Hubungi rakan korporat mencari jawatan kosong (AP)', huraian: 'Bergantung pada hubungan anda.', kesan: { ap: -2 }, hasil: [
              { peluang: 0.5, kesan: { ip: 10, reputasi: 2, kesetiaan: { akarUmbi: 5 } }, mesej: 'Dua syarikat menawarkan jawatan kosong. Belia pulang dengan harapan.' },
              { peluang: 0.5, kesan: { ip: -3 }, mesej: 'Tiada syarikat menjawab. Belia kecewa dengan hasilnya.' } ] },
          { id: 'c', label: 'Nasihatkan mereka bersabar', huraian: 'Tiada kos, tetapi mereka kecewa.', kesan: { ip: -6, kesetiaan: { akarUmbi: -6 } }, mesej: 'Belia merasakan Pemuda tidak peduli dan sebahagian mula menjauhkan diri.' }
        ]
      },
      {
        id: 'sayap_pemuda_tular', kategori: 'sayap', ikon: '📱', tajuk: 'Pengkritik Belia Tular di Media Sosial',
        syarat: function (p) { return sayapIni(p, 'pemuda'); }, berat: 1.5,
        huraian: 'Seorang penjana kandungan belia menyiarkan video yang mengkritik parti dan menuduh Pemuda hanya pandai berpidato. Video itu sudah ditonton ratusan ribu kali.',
        pilihan: [
          { id: 'a', label: 'Balas dengan video kreatif (AP)', huraian: 'Berisiko, tetapi boleh meletup.', kesan: { ap: -1 }, hasil: [
              { peluang: 0.55, kesan: { ip: 9, reputasi: 2, kesetiaan: { akarUmbi: 4 } }, mesej: 'Balasan anda disambut ramai dan ramai belia mula melihat Pemuda dengan pandangan baharu.' },
              { peluang: 0.45, kesan: { ip: -5, reputasi: -1 }, mesej: 'Balasan anda dianggap defensif dan menjadi bahan sindiran.' } ] },
          { id: 'b', label: 'Jemput pengkritik berdialog di Balai (AP)', huraian: 'Matang tetapi memenatkan. Stress +2.', kesan: { ap: -2, ip: 5, reputasi: 2, kesetiaan: { akarUmbi: 3 } }, stres: { stress: 2 }, mesej: 'Dialog berlangsung terbuka. Pengkritik itu mengakui ada isu yang wajar diperbaiki.' },
          { id: 'c', label: 'Buat laporan dan minta video diturunkan', huraian: 'Nampak lemah. Stress +2.', kesan: { ip: -7, reputasi: -2 }, stres: { stress: 2 }, mesej: 'Tindakan itu dianggap menyekat suara belia. Kemarahan bertambah.' }
        ]
      },
      {
        id: 'sayap_pemuda_gig', kategori: 'sayap', ikon: '🛵', tajuk: 'Rider dan Pekerja Gig Minta Perlindungan',
        syarat: function (p) { return sayapIni(p, 'pemuda'); }, berat: 1.5,
        huraian: 'Sekumpulan rider penghantaran dan pekerja gig belia di {dun} mahu Pemuda memperjuangkan caruman dan perlindungan kemalangan. Mereka menunggu jawapan anda.',
        pilihan: [
          { id: 'a', label: 'Tajai kursus kemahiran digital penuh (Dana)', huraian: 'Pelaburan untuk masa depan mereka.', kesan: { myr: -800, ip: 10, kesetiaan: { akarUmbi: 6 } }, mesej: 'Kursus penuh dengan peserta. Belia melihat Pemuda benar-benar membantu.' },
          { id: 'b', label: 'Rundingkan skim dengan platform gig (AP)', huraian: 'Bergantung pada kesediaan platform. Stress +2.', kesan: { ap: -2 }, stres: { stress: 2 }, hasil: [
              { peluang: 0.6, kesan: { ip: 12, reputasi: 3, kesetiaan: { akarUmbi: 5 } }, mesej: 'Platform bersetuju melancarkan skim perlindungan percubaan. Nama anda dipuji.' },
              { peluang: 0.4, kesan: { ip: -2 }, mesej: 'Rundingan buntu, tetapi anda dilihat mencuba.' } ] },
          { id: 'c', label: 'Katakan itu urusan kerajaan', huraian: 'Tiada kos.', kesan: { ip: -5, kesetiaan: { akarUmbi: -5 } }, mesej: 'Rider berasa Pemuda lepas tangan. Sokongan di kalangan mereka turun.' }
        ]
      },
      {
        id: 'sayap_puteri_gangguan', kategori: 'sayap', ikon: '🛡️', tajuk: 'Aduan Gangguan dalam Kalangan Ahli',
        syarat: function (p) { return sayapIni(p, 'puteri'); }, berat: 1.5,
        huraian: 'Seorang ahli Puteri di {cawangan} mengadu dia diganggu oleh seorang pemimpin muda. Dia takut membuat laporan rasmi, kerana pemimpin itu rapat dengan ramai AJK.',
        pilihan: [
          { id: 'a', label: 'Bela mangsa dan lapor kepada Bahagian (AP)', huraian: 'Tegas dan bersih. Stress +4.', kesan: { ap: -2, ip: -2, reputasi: 4, kesetiaan: { akarUmbi: 6, ajk: -4 } }, etika: { modal: 3 }, stres: { stress: 4 }, mesej: 'Anda berpihak kepada mangsa. Sebahagian AJK tidak senang, tetapi ahli Puteri semakin yakin kepada anda.' },
          { id: 'b', label: 'Selesaikan secara dalaman (AP)', huraian: 'Cepat, tetapi berisiko bocor. Stress +3.', kesan: { ap: -1 }, stres: { stress: 3 }, hasil: [
              { peluang: 0.5, kesan: { ip: 3, kesetiaan: { ajk: 3 } }, mesej: 'Isu diselesaikan secara senyap dan pemimpin itu dipindahkan.' },
              { peluang: 0.5, kesan: { ip: -10, reputasi: -4, kesetiaan: { akarUmbi: -8 } }, mesej: 'Isu bocor. Anda dituduh melindungi pemimpin berkenaan.' } ] },
          { id: 'c', label: 'Abaikan, takut menimbulkan masalah', huraian: 'Tiada kos, tetapi sangat memudaratkan. Stress +3.', kesan: { ip: -8, reputasi: -3, kesetiaan: { akarUmbi: -10 } }, etika: { modal: -2 }, stres: { stress: 3 }, mesej: 'Mangsa berasa ditinggalkan. Ahli Puteri mula meragui kepimpinan anda.' }
        ]
      },
      {
        id: 'sayap_puteri_geran', kategori: 'sayap', ikon: '💼', tajuk: 'Peluang Geran Usahawan Muda',
        syarat: function (p) { return sayapIni(p, 'puteri'); }, berat: 1.5,
        huraian: 'Sebuah agensi membuka geran kecil untuk usahawan perempuan muda, tetapi permohonannya rumit. Ramai ahli Puteri di {dun} berminat tetapi tidak tahu bermula dari mana.',
        pilihan: [
          { id: 'a', label: 'Tulis cadangan geran bagi sayap (AP)', huraian: 'Boleh menambah Dana sayap. Stress +2.', kesan: { ap: -2 }, stres: { stress: 2 }, hasil: [
              { peluang: 0.55, kesan: { myr: 1200, ip: 8, reputasi: 2, kesetiaan: { akarUmbi: 4 } }, mesej: 'Cadangan anda berjaya dan geran masuk. Program usahawan Puteri dapat dimulakan.' },
              { peluang: 0.45, kesan: { ip: 1 }, mesej: 'Permohonan ditolak, tetapi anda belajar banyak untuk percubaan seterusnya.' } ] },
          { id: 'b', label: 'Bantu tiga usahawan mengisi permohonan (AP)', huraian: 'Kecil tetapi bermakna.', kesan: { ap: -1, ip: 6, kesetiaan: { akarUmbi: 5 } }, mesej: 'Tiga usahawan muda mendapat bantuan permulaan. Mereka menjadi penyokong setia anda.' },
          { id: 'c', label: 'Biarkan mereka cuba sendiri', huraian: 'Tiada kos.', kesan: { ip: -3, kesetiaan: { akarUmbi: -3 } }, mesej: 'Hanya segelintir yang berjaya memohon. Peluang itu terlepas begitu sahaja.' }
        ]
      },
      {
        id: 'sayap_puteri_mental', kategori: 'sayap', ikon: '💬', tajuk: 'Ahli Muda Tertekan dan Dibuli Siber',
        syarat: function (p) { return sayapIni(p, 'puteri'); }, berat: 1.5,
        huraian: 'Beberapa ahli Puteri muda di {cawangan} dilaporkan tertekan akibat buli siber dan tekanan kerja. Seorang daripadanya berhenti hadir semua aktiviti.',
        pilihan: [
          { id: 'a', label: 'Anjur sesi sokongan rakan sebaya (Dana + AP)', huraian: 'Selamat dan mesra. Stress -2.', kesan: { myr: -300, ap: -1, ip: 7, kesetiaan: { akarUmbi: 6 } }, stres: { stress: -2 }, mesej: 'Sesi itu menjadi ruang selamat. Ahli yang menyepi mula kembali hadir.' },
          { id: 'b', label: 'Rujuk kepada kaunselor profesional (Dana)', huraian: 'Lebih berkesan, tetapi mahal.', kesan: { myr: -700, ip: 9, reputasi: 2, kesetiaan: { akarUmbi: 4 } }, etika: { modal: 2 }, mesej: 'Kaunselor memberi bantuan kepada beberapa ahli. Program itu dipuji dan dicontohi cawangan lain.' },
          { id: 'c', label: 'Anggap itu masalah peribadi', huraian: 'Tiada kos.', kesan: { ip: -5, kesetiaan: { akarUmbi: -6 } }, mesej: 'Ahli muda berasa tidak difahami. Sebahagiannya berhenti menyertai Puteri.' }
        ]
      },
      {
        id: 'sayap_wanita_penjaga', kategori: 'sayap', ikon: '🧓', tajuk: 'Penjaga Warga Emas Meminta Bantuan',
        syarat: function (p) { return sayapIni(p, 'wanita'); }, berat: 1.5,
        huraian: 'Ramai ahli Wanita di {cawangan} menjaga ibu bapa yang uzur dan tidak mampu bekerja. Mereka meluahkan keletihan dan bertanya adakah parti boleh membantu.',
        pilihan: [
          { id: 'a', label: 'Wujudkan pusat jagaan harian sukarela (Dana + AP)', huraian: 'Beban berat tetapi bermakna. Stress +2.', kesan: { myr: -500, ap: -1, ip: 8, kesetiaan: { akarUmbi: 7 } }, stres: { stress: 2 }, mesej: 'Pusat jagaan itu menjadi sandaran keluarga. Ahli Wanita menghargai usaha anda.' },
          { id: 'b', label: 'Rujuk Jabatan Kebajikan dan uruskan permohonan (AP)', huraian: 'Perlukan kesabaran.', kesan: { ap: -2, ip: 5, reputasi: 2, kesetiaan: { akarUmbi: 4 } }, mesej: 'Beberapa keluarga mendapat bantuan bulanan. Anda dikenali sebagai pemimpin yang prihatin.' },
          { id: 'c', label: 'Nasihatkan mereka bersabar', huraian: 'Tiada kos.', kesan: { ip: -5, kesetiaan: { akarUmbi: -6 } }, mesej: 'Ahli merasakan keluh-kesah mereka tidak didengari.' }
        ]
      },
      {
        id: 'sayap_wanita_dapur', kategori: 'sayap', ikon: '🛒', tajuk: 'Harga Barang Dapur Naik Mendadak',
        syarat: function (p) { return sayapIni(p, 'wanita'); }, berat: 1.5,
        huraian: 'Harga ayam, telur dan minyak masak melonjak. Ibu rumah di {dun} menyerbu pejabat Wanita bertanya apa yang parti boleh lakukan.',
        pilihan: [
          { id: 'a', label: 'Anjur jualan murah bersama peniaga (Dana)', huraian: 'Bantuan segera yang dilihat jelas.', kesan: { myr: -900, ip: 10, reputasi: 1, kesetiaan: { akarUmbi: 8 } }, mesej: 'Jualan murah sesak dengan pembeli. Wanita dipuji kerana turun padang.' },
          { id: 'b', label: 'Bawa isu ini kepada ADUN dan pegawai harga (AP)', huraian: 'Bergantung pada tindak balas mereka. Stress +2.', kesan: { ap: -2 }, stres: { stress: 2 }, hasil: [
              { peluang: 0.55, kesan: { ip: 9, reputasi: 2, kesetiaan: { akarUmbi: 4 } }, mesej: 'Pemantauan harga diperketatkan dan peniaga nakal ditegur.' },
              { peluang: 0.45, kesan: { ip: -1 }, mesej: 'Aduan itu hanya dicatat tanpa tindakan.' } ] },
          { id: 'c', label: 'Katakan harga di luar kawalan parti', huraian: 'Tiada kos.', kesan: { ip: -6, kesetiaan: { akarUmbi: -7 } }, mesej: 'Ibu rumah merasakan Wanita tidak berguna ketika mereka paling memerlukan.' }
        ]
      },
      {
        id: 'sayap_wanita_saringan', kategori: 'sayap', ikon: '🩺', tajuk: 'Kempen Saringan Kesihatan Wanita',
        syarat: function (p) { return sayapIni(p, 'wanita'); }, berat: 1.5,
        huraian: 'Seorang ahli Wanita di {cawangan} disahkan menghidap kanser peringkat awal selepas saringan yang lewat. Ahli lain mula meminta kempen saringan dianjurkan.',
        pilihan: [
          { id: 'a', label: 'Anjur kempen saringan percuma (Dana + AP)', huraian: 'Kos tinggi, nama baik tinggi. Stress +2.', kesan: { myr: -600, ap: -2, ip: 10, reputasi: 3, kesetiaan: { akarUmbi: 6 } }, stres: { stress: 2 }, mesej: 'Ratusan wanita hadir untuk saringan. Beberapa kes awal dikesan dan anda menerima ucapan terima kasih.' },
          { id: 'b', label: 'Sertai kempen yang dianjurkan klinik (AP)', huraian: 'Murah dan mudah.', kesan: { ap: -1, ip: 6, kesetiaan: { akarUmbi: 3 } }, mesej: 'Wanita menjadi rakan program klinik. Kehadiran memuaskan.' },
          { id: 'c', label: 'Tangguh ke tahun depan', huraian: 'Tiada kos.', kesan: { ip: -3, kesetiaan: { akarUmbi: -3 } }, mesej: 'Ahli kecewa kerana kempen ditangguhkan.' }
        ]
      },
      /* --- v6.4: Krisis khas Ketua sayap (pemegang jawatan Ketua sayap sahaja) --- */
      {
        id: 'krisis_sayap_pemuda_himpunan', kategori: 'krisis', krisis: true, hanyaKrisis: true, ikon: '🔥', tajuk: 'Himpunan Belia Hampir Tidak Terkawal',
        syarat: function (p) { return ketuaSayap(p, 'pemuda'); }, berat: 4,
        huraian: 'Himpunan belia anjuran Pemuda di {dun} menjadi tegang apabila sekumpulan belia mula memprovokasi pihak lawan. Polis memerhati dan kamera media sudah menyala.',
        pilihan: [
          { id: 'a', label: 'Henti program dan minta polis kawal (AP)', huraian: 'Selamat tetapi mengecewakan. Stress +4.', kesan: { ap: -2, ip: -3, reputasi: 1, kesetiaan: { akarUmbi: -2 } }, stres: { stress: 4 }, mesej: 'Himpunan dibubarkan tanpa kecederaan. Sebahagian belia kecewa tetapi imej Pemuda terpelihara.' },
          { id: 'b', label: 'Turun sendiri menenangkan belia (AP)', huraian: 'Berisiko, tetapi menunjukkan kepimpinan. Stress +5.', kesan: { ap: -2 }, stres: { stress: 5 }, hasil: [
              { peluang: 0.6, kesan: { ip: 10, reputasi: 2, kesetiaan: { akarUmbi: 5, perwakilan: 3 } }, mesej: 'Belia mendengar kata-kata anda dan keadaan reda. Kepimpinan anda dipuji.' },
              { peluang: 0.4, kesan: { ip: -10, reputasi: -3, kesetiaan: { akarUmbi: -6 } }, mesej: 'Belia tidak mendengar kata anda. Insiden itu tular dan anda dipersalahkan.' } ] },
          { id: 'c', label: 'Biarkan, mereka hanya bersemangat', huraian: 'Tiada kos, tetapi sangat berisiko. Stress +3.', kesan: { ip: -12, reputasi: -3, kesetiaan: { akarUmbi: -8, perwakilan: -4 } }, stres: { stress: 3 }, mesej: 'Keadaan menjadi kecoh dan Pemuda dipersalahkan oleh Bahagian dan media.' }
        ]
      },
      {
        id: 'krisis_sayap_puteri_kuota', kategori: 'krisis', krisis: true, hanyaKrisis: true, ikon: '📣', tajuk: 'Puteri Tuntut Kuota Calon, Ancam Boikot',
        syarat: function (p) { return ketuaSayap(p, 'puteri'); }, berat: 4,
        huraian: 'Ahli Puteri menuduh Bahagian mengabaikan kuota calon perempuan muda. Sebahagian mengancam memboikot jentera pilihan raya jika tuntutan itu tidak dipenuhi.',
        pilihan: [
          { id: 'a', label: 'Bawa tuntutan ke mesyuarat perwakilan Bahagian (AP)', huraian: 'Bergantung pada sambutan Bahagian. Stress +3.', kesan: { ap: -2 }, stres: { stress: 3 }, hasil: [
              { peluang: 0.55, kesan: { ip: 10, reputasi: 3, kesetiaan: { akarUmbi: 4, perwakilan: 3 } }, mesej: 'Bahagian bersetuju mengkaji kuota. Puteri melihat anda sebagai pejuang mereka.' },
              { peluang: 0.45, kesan: { ip: -4, kesetiaan: { ajk: -3 } }, mesej: 'Tuntutan itu ditolak buat sementara. Suasana tegang di Bahagian.' } ] },
          { id: 'b', label: 'Pujuk ahli supaya bersabar', huraian: 'Tiada kos. Stress +2.', kesan: { ip: -3, kesetiaan: { akarUmbi: -5 } }, stres: { stress: 2 }, mesej: 'Sebahagian ahli menerima, tetapi ramai merasakan suara mereka diperkecilkan.' },
          { id: 'c', label: 'Sokong boikot secara terbuka', huraian: 'Garang, dan tegang dengan Bahagian. Stress +4.', kesan: { ip: -12, reputasi: -3, kesetiaan: { ajk: -8, perwakilan: -4 } }, stres: { stress: 4 }, mesej: 'Hubungan anda dengan Bahagian memburuk. Sebahagian ahli menyokong, tetapi ramai menganggap anda melampaui batas.' }
        ]
      },
      {
        id: 'krisis_sayap_wanita_senior', kategori: 'krisis', krisis: true, hanyaKrisis: true, ikon: '👵', tajuk: 'Ahli Senior Wanita Kecewa, Ugut Keluar',
        syarat: function (p) { return ketuaSayap(p, 'wanita'); }, berat: 4,
        huraian: 'Sekumpulan ahli Wanita warga emas kecewa kerana program sayap kini lebih menumpukan anak muda. Mereka mengugut untuk meninggalkan parti dan membawa pengikut bersama.',
        pilihan: [
          { id: 'a', label: 'Jumpa dan dengar luahan mereka (AP)', huraian: 'Perlukan kesabaran. Stress +3.', kesan: { ap: -2, ip: 4, kesetiaan: { akarUmbi: 6 } }, stres: { stress: 3 }, mesej: 'Mereka berasa dihargai dan bersetuju memberi anda peluang.' },
          { id: 'b', label: 'Anjur program khas untuk ahli senior (Dana)', huraian: 'Tunjukkan sikap prihatin.', kesan: { myr: -700, ip: 6, reputasi: 1, kesetiaan: { akarUmbi: 8 } }, mesej: 'Program itu meriah. Ahli senior kembali menyokong dan ramai membawa rakan baharu.' },
          { id: 'c', label: 'Biarkan, parti perlukan darah muda', huraian: 'Tiada kos. Stress +2.', kesan: { ip: -10, kesetiaan: { akarUmbi: -12, perwakilan: -3 } }, stres: { stress: 2 }, mesej: 'Sebahagian ahli senior keluar dan membawa pengikut mereka bersama.' }
        ]
      }

    ];
    /* ---------- v14.43 Fasa 2: 24 acara ikut peranan (8 pek). Semua nama rekaan. 'luarParti' = layak semasa Duta / TYT. ---------- */
    function st(p) { var r = p.pru || {}; return [r.status, r.statusKedua].filter(function (x) { return x && (x.jenis === 'MP' || x.jenis === 'ADUN'); }); }
    function wakil(p) { return st(p).length > 0; }
    function kerajaan(p) { return !!(p.kabinet && p.kabinet.hasGovernmentRole); }
    function senator(p) { return !!(p.senat && p.senat.aktif); }
    function dewan(p) { return senator(p) || st(p).some(function (x) { return x.jenis === 'MP'; }); }
    function pembangkang(p) { return !kerajaan(p) && st(p).some(function (x) { return x.jenis === 'MP' && !x.kerajaan; }); }
    function luar(p) { return !!((p.duta && p.duta.aktif) || (p.tyt && p.tyt.aktif)); }
    function sahamAda(p) { var s = p.kw && p.kw.saham && p.kw.saham.pegang; return !!s && Object.keys(s).some(function (k) { return s[k] > 0; }); }
    function pinjamanAda(p) { return !!(p.kw && p.kw.bank && p.kw.bank.pinjaman); }
    function kewangan(p) { return sahamAda(p) || pinjamanAda(p) || !!(p.kw && p.kw.bank && p.kw.bank.simpanan >= 5000); }
    function sprm(p) { var x = p.sprm; return !!(x && !x.penjara && ((Number(x.risiko) || 0) >= 25 || (x.bukti && x.bukti.length) || x.kes)); }
    function awal(p) { return !wakil(p) && !kerajaan(p) && !luar(p) && !senator(p) && bilJ(p) <= 1; }
    ACARA = ACARA.concat([
      {
        id: 'wakil_aduan_pengundi', kategori: 'wakil', peranan: true, ikon: '📨', tajuk: 'Aduan Pengundi Beramai-ramai',
        syarat: function (p) { return wakil(p); }, berat: 1.5,
        huraian: 'Pusat khidmat anda di {dun} dibanjiri aduan: lampu jalan rosak, longkang tersumbat dan bantuan kebajikan lambat. Pengundi mula bertanya ke mana wakil mereka.',
        pilihan: [
          { id: 'a', label: 'Turun padang sendiri (AP)', huraian: 'Bertemu pengundi satu demi satu. Stress +3.', kesan: { ap: -3, ip: 10, reputasi: 2, kesetiaan: { akarUmbi: 6 } }, stres: { stress: 3 }, mesej: 'Pengundi menghargai anda datang sendiri. Banyak aduan diselesaikan di tempat.' },
          { id: 'b', label: 'Upah kontraktor kecil (Dana)', huraian: 'Selesai cepat tanpa banyak AP.', kesan: { myr: -500, ip: 6, kesetiaan: { akarUmbi: 4 } }, mesej: 'Kerja pembaikan siap dalam seminggu. Aduan reda.' },
          { id: 'c', label: 'Serahkan kepada pihak berkuasa tempatan', huraian: 'Tiada kos, tetapi lambat.', kesan: { ip: -6, kesetiaan: { akarUmbi: -5 } }, mesej: 'Aduan berlarutan berminggu-minggu. Pengundi merungut di media sosial.' }
        ]
      },
      {
        id: 'wakil_banjir_kawasan', kategori: 'wakil', peranan: true, ikon: '🌊', tajuk: 'Banjir di Kawasan Anda',
        syarat: function (p) { return wakil(p); }, berat: function (p) { return CONFIG.BULAN_BANJIR.indexOf(parseInt(p.bulan, 10)) >= 0 ? 2.5 : 0.6; },
        huraian: 'Hujan lebat semalaman menenggelamkan beberapa kampung di {dun}. Pusat pemindahan sesak dan bekalan makanan kian berkurang.',
        pilihan: [
          { id: 'a', label: 'Salurkan bantuan segera (Dana)', huraian: 'Bekalan makanan dan tilam ke pusat pemindahan.', kesan: { myr: -600, ip: 12, reputasi: 3, kesetiaan: { akarUmbi: 8 } }, mesej: 'Bantuan anda tiba lebih awal daripada agensi. Mangsa banjir tidak lupa.' },
          { id: 'b', label: 'Gerakkan sukarelawan parti (AP)', huraian: 'Kerahkan jentera parti. Stress +4.', kesan: { ap: -3, ip: 8, kesetiaan: { akarUmbi: 5, ajk: 3 } }, stres: { stress: 4 }, mesej: 'Sukarelawan bekerja siang malam. Nama parti harum di kawasan.' },
          { id: 'c', label: 'Ambil gambar di pusat pemindahan', huraian: 'Murah, tetapi berisiko dikecam.', kesan: {  }, hasil: [
              { peluang: 0.5, kesan: { ip: 4 }, mesej: 'Gambar anda tular sebagai wakil yang prihatin.' },
              { peluang: 0.5, kesan: { ip: -8, reputasi: -3, kesetiaan: { akarUmbi: -4 } }, mesej: 'Netizen mengecam "lawatan bergambar" anda tanpa bantuan.' } ] }
        ]
      },
      {
        id: 'wakil_pusat_khidmat', kategori: 'wakil', peranan: true, ikon: '🏢', tajuk: 'Pusat Khidmat Kehabisan Dana',
        syarat: function (p) { return wakil(p); }, berat: 1.5,
        huraian: 'Pengurus pusat khidmat anda melapor sewa dan gaji kakitangan tertunggak dua bulan. Kakitangan mula mencari kerja lain.',
        pilihan: [
          { id: 'a', label: 'Bayar tunggakan (Dana)', huraian: 'Pusat khidmat terus beroperasi.', kesan: { myr: -500, ip: 4, kesetiaan: { ajk: 4, akarUmbi: 3 } }, mesej: 'Kakitangan lega dan kembali bersemangat melayan pengundi.' },
          { id: 'b', label: 'Kongsi premis dengan cawangan parti', huraian: 'Jimat, tetapi kurang profesional. Stress +2.', kesan: { ap: -1, ip: 2, kesetiaan: { ketuaCawangan: 3 } }, stres: { stress: 2 }, mesej: 'Pusat khidmat berpindah ke bilik cawangan. Pengundi bukan ahli kurang selesa.' },
          { id: 'c', label: 'Tutup sementara', huraian: 'Tiada kos.', kesan: { ip: -8, reputasi: -2, kesetiaan: { akarUmbi: -6 } }, mesej: 'Pintu pusat khidmat berkunci. Pembangkang mengedar gambarnya.' }
        ]
      },
      {
        id: 'kerajaan_dokumen_bocor', kategori: 'kerajaan', peranan: true, ikon: '📂', tajuk: 'Pegawai Kanan Bocorkan Dokumen',
        syarat: function (p) { return kerajaan(p); }, berat: 1.5,
        huraian: 'Dokumen dalaman kementerian anda tersebar di media sosial. Isinya memalukan tetapi tidak menyalahi undang-undang.',
        pilihan: [
          { id: 'a', label: 'Jalankan siasatan dalaman (AP)', huraian: 'Kenal pasti pembocor. Stress +3.', kesan: { ap: -2, reputasi: 1 }, stres: { stress: 3 }, lain: { tadbir: 4 }, mesej: 'Pembocor dikenal pasti dan prosedur keselamatan diperketat.' },
          { id: 'b', label: 'Akui dan jelaskan secara terbuka', huraian: 'Telus, tetapi pedih.', kesan: { ip: 4, reputasi: 3 }, lain: { tadbir: 2 }, mesej: 'Rakyat menghargai ketelusan anda. Isu reda dalam seminggu.' },
          { id: 'c', label: 'Upah firma PR (Dana)', huraian: 'Kawal naratif.', kesan: { myr: -800, ip: 2 }, hasil: [
              { peluang: 0.6, kesan: { reputasi: 1 }, mesej: 'Naratif berjaya dialih. Media beralih ke isu lain.' },
              { peluang: 0.4, kesan: { reputasi: -4 }, mesej: 'Media mendedahkan anda mengupah firma PR. Isu bertambah besar.' } ] }
        ]
      },
      {
        id: 'kerajaan_lawatan_bertembung', kategori: 'kerajaan', peranan: true, ikon: '📅', tajuk: 'Lawatan Rasmi Bertembung',
        syarat: function (p) { return kerajaan(p); }, berat: 1.5,
        huraian: 'Lawatan rasmi ke luar negara bertembung dengan majlis besar parti di {bahagian}. Kedua-dua pihak mengharapkan kehadiran anda.',
        pilihan: [
          { id: 'a', label: 'Utamakan lawatan rasmi', huraian: 'Tugas kerajaan didahulukan.', kesan: { ip: 4, kesetiaan: { akarUmbi: -4, ketuaCawangan: -2 } }, lain: { tadbir: 3 }, mesej: 'Lawatan membuahkan memorandum kerjasama. Ahli parti terasa diketepikan.' },
          { id: 'b', label: 'Hadir majlis parti', huraian: 'Akar umbi gembira, kementerian kecewa.', kesan: { ip: 6, kesetiaan: { akarUmbi: 6, perwakilan: 3 } }, lain: { tadbir: -4 }, mesej: 'Ahli parti bersorak, tetapi pegawai kementerian merungut tentang keutamaan anda.' },
          { id: 'c', label: 'Pendekkan lawatan dan kejar kedua-duanya (Dana)', huraian: 'Tambang penerbangan mahal. Stress +5.', kesan: { myr: -700, ip: 8, kesetiaan: { akarUmbi: 3 } }, stres: { stress: 5 }, lain: { tadbir: 1 }, mesej: 'Anda sempat hadir kedua-duanya, tetapi keletihan jelas kelihatan.' }
        ]
      },
      {
        id: 'kerajaan_projek_lewat', kategori: 'kerajaan', peranan: true, ikon: '🏗️', tajuk: 'Projek Kerajaan Lewat Siap',
        syarat: function (p) { return kerajaan(p); }, berat: 1.5,
        huraian: 'Projek kementerian anda tertangguh setahun. Kontraktor menyalahkan kenaikan harga bahan; rakyat menyalahkan anda.',
        pilihan: [
          { id: 'a', label: 'Ambil alih pengurusan projek (AP)', huraian: 'Turun ke tapak setiap minggu. Stress +4.', kesan: { ap: -3, ip: 6, reputasi: 2 }, stres: { stress: 4 }, lain: { tadbir: 6 }, mesej: 'Kerja dipercepat dan tarikh siap baharu diumumkan.' },
          { id: 'b', label: 'Tamatkan kontrak dan tender semula', huraian: 'Telus tetapi lebih lambat.', kesan: { ip: 2, reputasi: 2 }, lain: { tadbir: 2, sprm: -3 }, mesej: 'Tender terbuka baharu dibuka. Pengkritik memuji pendirian tegas anda.' },
          { id: 'c', label: 'Luluskan kos tambahan kontraktor', huraian: 'Cepat, tetapi menimbulkan persoalan.', kesan: { ip: 3 }, lain: { tadbir: -3, sprm: 8 }, mesej: 'Projek bergerak semula, tetapi juruaudit menanda kos tambahan itu.' }
        ]
      },
      {
        id: 'dewan_usul_tergempar', kategori: 'dewan', peranan: true, ikon: '📜', tajuk: 'Usul Tergempar di Dewan',
        syarat: function (p) { return dewan(p); }, berat: 1.5,
        huraian: 'Satu usul tergempar tentang kenaikan harga barang dibentangkan. Parti mahu anda berucap, tetapi isu itu sensitif kepada pengundi anda.',
        pilihan: [
          { id: 'a', label: 'Berucap mengikut garis parti', huraian: 'Setia kepada parti.', kesan: { ip: 6, kesetiaan: { perwakilan: 4, akarUmbi: -3 } }, mesej: 'Pimpinan parti berpuas hati. Sebahagian pengundi kecewa.' },
          { id: 'b', label: 'Suarakan kebimbangan pengundi', huraian: 'Berani, tetapi parti tidak senang. Stress +2.', kesan: { ip: 4, reputasi: 3, kesetiaan: { akarUmbi: 6, perwakilan: -4 } }, stres: { stress: 2 }, mesej: 'Ucapan anda tular sebagai suara rakyat. Whip parti memanggil anda bertemu.' },
          { id: 'c', label: 'Sediakan ucapan berdata (AP)', huraian: 'Kajian mendalam. Stress +3.', kesan: { ap: -2, ip: 10, reputasi: 2 }, stres: { stress: 3 }, mesej: 'Ucapan berfakta anda dipetik media dan dihormati kedua-dua belah Dewan.' }
        ]
      },
      {
        id: 'dewan_ponteng_tular', kategori: 'dewan', peranan: true, ikon: '📸', tajuk: 'Gambar Ponteng Sidang Tular',
        syarat: function (p) { return dewan(p); }, berat: 1.5,
        huraian: 'Gambar kerusi anda kosong ketika undian penting tular. Netizen mempersoalkan komitmen anda.',
        pilihan: [
          { id: 'a', label: 'Jelaskan dengan bukti tugas rasmi', huraian: 'Memerlukan masa. Stress +2.', kesan: { ap: -1, ip: 2 }, stres: { stress: 2 }, hasil: [
              { peluang: 0.7, kesan: { reputasi: 2 }, mesej: 'Penjelasan anda diterima. Isu reda.' },
              { peluang: 0.3, kesan: { reputasi: -3 }, mesej: 'Netizen tidak percaya dan terus mengecam.' } ] },
          { id: 'b', label: 'Mohon maaf secara terbuka', huraian: 'Rendah diri.', kesan: { reputasi: 1, kesetiaan: { akarUmbi: 2 } }, mesej: 'Permohonan maaf anda dianggap matang. Rekod kehadiran anda diperbaiki.' },
          { id: 'c', label: 'Abaikan', huraian: 'Tiada kos.', kesan: { ip: -5, reputasi: -3 }, mesej: 'Isu itu berlarutan dan dijadikan modal pembangkang.' }
        ]
      },
      {
        id: 'dewan_pindaan_ruu', kategori: 'dewan', peranan: true, ikon: '⚖️', tajuk: 'Pindaan RUU Menekan Parti',
        syarat: function (p) { return dewan(p); }, berat: 1.5,
        huraian: 'Satu pindaan rang undang-undang menjejaskan penyokong tegar parti anda. Kumpulan pendesak meminta anda mengundi menentang.',
        pilihan: [
          { id: 'a', label: 'Undi bersama kerajaan / blok', huraian: 'Disiplin blok terpelihara.', kesan: { ip: 4, kesetiaan: { perwakilan: 3, akarUmbi: -4 } }, mesej: 'Pindaan diluluskan. Kumpulan pendesak mengecam anda.' },
          { id: 'b', label: 'Berkecuali', huraian: 'Selamat di tengah.', kesan: { ip: -2, kesetiaan: { perwakilan: -2 } }, mesej: 'Tiada siapa benar-benar berpuas hati, tetapi tiada siapa marah.' },
          { id: 'c', label: 'Cadangkan pindaan balas (AP)', huraian: 'Kerja keras di jawatankuasa. Stress +3.', kesan: { ap: -2, ip: 8, reputasi: 3, kesetiaan: { akarUmbi: 3 } }, stres: { stress: 3 }, mesej: 'Pindaan balas anda diterima sebahagian. Anda dilihat sebagai penggubal yang serius.' }
        ]
      },
      {
        id: 'pembangkang_dokumen_kerajaan', kategori: 'pembangkang', peranan: true, ikon: '🗂️', tajuk: 'Pendedahan Dokumen Kerajaan',
        syarat: function (p) { return pembangkang(p); }, berat: 1.5,
        huraian: 'Seorang pemberi maklumat menghantar dokumen yang didakwa membuktikan salah guna dana kerajaan. Kesahihannya belum disahkan.',
        pilihan: [
          { id: 'a', label: 'Dedahkan segera di sidang media', huraian: 'Pantas dan berisiko.', kesan: { ap: -1 }, hasil: [
              { peluang: 0.55, kesan: { ip: 14, reputasi: 4, kesetiaan: { akarUmbi: 5 } }, mesej: 'Dokumen itu sahih. Kerajaan terpaksa menjawab dan nama anda naik.' },
              { peluang: 0.45, kesan: { ip: -8, reputasi: -6 }, mesej: 'Dokumen itu palsu. Anda diancam saman fitnah.' } ] },
          { id: 'b', label: 'Sahkan dahulu dengan peguam (Dana)', huraian: 'Lambat tetapi selamat.', kesan: { myr: -400, ip: 8, reputasi: 3 }, mesej: 'Selepas disahkan, pendedahan anda kukuh dan sukar disangkal.' },
          { id: 'c', label: 'Serahkan kepada SPRM', huraian: 'Bertanggungjawab.', kesan: { ip: 3, reputasi: 4 }, mesej: 'SPRM membuka kertas siasatan. Anda dipuji kerana mengikut saluran.' }
        ]
      },
      {
        id: 'pembangkang_ahli_lompat', kategori: 'pembangkang', peranan: true, ikon: '🦘', tajuk: 'Ahli Kerajaan Mahu Lompat',
        syarat: function (p) { return pembangkang(p); }, berat: 1.5,
        huraian: 'Seorang Ahli Parlimen kerajaan menghubungi anda secara rahsia dan mahu menyertai blok pembangkang, dengan syarat tertentu.',
        pilihan: [
          { id: 'a', label: 'Terima dengan syarat (Dana)', huraian: 'Beri sokongan kempen kepadanya.', kesan: { myr: -600, ip: 10, kesetiaan: { perwakilan: 4 } }, lain: { sprm: 6 }, mesej: 'Kemasukannya menggegar kerajaan, tetapi persoalan tentang "syarat" timbul.' },
          { id: 'b', label: 'Terima tanpa sebarang janji', huraian: 'Bersih.', kesan: { ip: 6, reputasi: 2 }, mesej: 'Dia menyertai blok kerana prinsip. Pembangkang lebih kuat.' },
          { id: 'c', label: 'Tolak: tiada politik katak', huraian: 'Pendirian berprinsip.', kesan: { reputasi: 4, kesetiaan: { akarUmbi: 3 } }, mesej: 'Anda dipuji kerana menolak politik lompat parti.' }
        ]
      },
      {
        id: 'pembangkang_demonstrasi', kategori: 'pembangkang', peranan: true, ikon: '📣', tajuk: 'Demonstrasi Aman',
        syarat: function (p) { return pembangkang(p); }, berat: 1.5,
        huraian: 'Gabungan NGO merancang himpunan aman membantah kenaikan kos sara hidup dan meminta anda berucap.',
        pilihan: [
          { id: 'a', label: 'Berucap di himpunan (AP)', huraian: 'Tampil di hadapan. Stress +4.', kesan: { ap: -2, ip: 10, reputasi: 2, kesetiaan: { akarUmbi: 6, penentang: 3 } }, stres: { stress: 4 }, mesej: 'Ucapan anda membakar semangat ribuan peserta.' },
          { id: 'b', label: 'Taja logistik (Dana)', huraian: 'Sokong dari belakang.', kesan: { myr: -400, ip: 5, kesetiaan: { akarUmbi: 3 } }, mesej: 'Himpunan berjalan tersusun. NGO berterima kasih kepada anda.' },
          { id: 'c', label: 'Tidak terlibat', huraian: 'Elak risiko.', kesan: { ip: -3, kesetiaan: { akarUmbi: -3 } }, mesej: 'Penyokong tertanya-tanya mengapa anda tidak hadir.' }
        ]
      },
      {
        id: 'luar_protokol_diraja', kategori: 'luar', peranan: true, luarParti: true, ikon: '👑', tajuk: 'Protokol Majlis Rasmi',
        syarat: function (p) { return luar(p); }, berat: 1.5,
        huraian: 'Majlis rasmi besar akan diadakan dan susunan protokol tetamu menimbulkan rasa tidak puas hati beberapa pihak.',
        pilihan: [
          { id: 'a', label: 'Ikut protokol sedia ada dengan tegas', huraian: 'Tiada kompromi.', kesan: { reputasi: 2 }, mesej: 'Majlis berjalan lancar mengikut adat; beberapa tetamu berkecil hati.' },
          { id: 'b', label: 'Rundingkan susunan baharu (AP)', huraian: 'Diplomasi halus. Stress +2.', kesan: { ap: -2, reputasi: 3, ip: 4 }, stres: { stress: 2 }, mesej: 'Semua pihak berpuas hati. Kebijaksanaan anda dipuji.' },
          { id: 'c', label: 'Tambah majlis sambutan berasingan (Dana)', huraian: 'Mahal tetapi menyenangkan semua.', kesan: { myr: -300, reputasi: 2, ip: 3 }, mesej: 'Majlis sambutan tambahan meredakan suasana.' }
        ]
      },
      {
        id: 'luar_rakyat_terkandas', kategori: 'luar', peranan: true, luarParti: true, ikon: '🧳', tajuk: 'Rakyat Malaysia Terkandas',
        syarat: function (p) { return !!(p.duta && p.duta.aktif); }, berat: 1.5,
        huraian: 'Sekumpulan rakyat Malaysia terkandas selepas syarikat pelancongan mereka muflis. Keluarga mereka merayu melalui media.',
        pilihan: [
          { id: 'a', label: 'Atur penerbangan pulang (Dana)', huraian: 'Tindakan segera.', kesan: { myr: -500, reputasi: 4, ip: 6 }, mesej: 'Mereka tiba di tanah air dan berterima kasih secara terbuka kepada anda.' },
          { id: 'b', label: 'Rundingkan dengan syarikat penerbangan (AP)', huraian: 'Tiada kos tetapi memerlukan usaha. Stress +3.', kesan: { ap: -2, reputasi: 3, ip: 4 }, stres: { stress: 3 }, mesej: 'Syarikat penerbangan bersetuju menghantar mereka pulang secara percuma.' },
          { id: 'c', label: 'Rujuk ke ibu pejabat', huraian: 'Ikut prosedur.', kesan: { reputasi: -3 }, mesej: 'Proses berbulan-bulan. Media mengkritik kelambatan anda.' }
        ]
      },
      {
        id: 'luar_jemputan_negeri', kategori: 'luar', peranan: true, luarParti: true, ikon: '✉️', tajuk: 'Jemputan Kerajaan Negeri',
        syarat: function (p) { return !!(p.tyt && p.tyt.aktif); }, berat: 1.5,
        huraian: 'Kerajaan negeri menjemput anda merasmikan projek yang dikritik pembangkang. Kehadiran anda boleh dilihat sebagai memihak.',
        pilihan: [
          { id: 'a', label: 'Hadir sebagai tetamu kehormat', huraian: 'Menjaga hubungan.', kesan: { ip: 3, reputasi: -1 }, mesej: 'Kerajaan negeri gembira; pembangkang menuduh anda tidak berkecuali.' },
          { id: 'b', label: 'Hantar wakil', huraian: 'Berkecuali.', kesan: { reputasi: 2 }, mesej: 'Pendirian berkecuali anda dihormati semua pihak.' },
          { id: 'c', label: 'Tolak dengan sopan', huraian: 'Elak kontroversi.', kesan: { ip: -2, reputasi: 1 }, mesej: 'Kerajaan negeri sedikit terguris, tetapi isu itu berlalu.' }
        ]
      },
      {
        id: 'kewangan_pasaran_jatuh', kategori: 'kewangan', peranan: true, luarParti: true, ikon: '📉', tajuk: 'Pasaran Saham Jatuh',
        syarat: function (p) { return kewangan(p) && sahamAda(p); }, berat: 1.5,
        huraian: 'Bursa jatuh mendadak selepas laporan ekonomi yang lemah. Penasihat kewangan anda menelefon dalam keadaan panik.',
        pilihan: [
          { id: 'a', label: 'Tahan dan tunggu', huraian: 'Sabar. Stress +3.', kesan: {  }, stres: { stress: 3 }, mesej: 'Anda tidak menjual. Pasaran pulih perlahan-lahan.' },
          { id: 'b', label: 'Beli lagi semasa murah (Dana)', huraian: 'Spekulasi.', kesan: { myr: -500 }, hasil: [
              { peluang: 0.6, kesan: { myr: 900 }, mesej: 'Harga melantun semula. Anda untung.' },
              { peluang: 0.4, kesan: {  }, mesej: 'Pasaran terus lemah. Wang anda tersangkut.' } ] },
          { id: 'c', label: 'Jual dan potong rugi', huraian: 'Tenang, tetapi rugi.', kesan: { myr: -200 }, stres: { stress: -2 }, mesej: 'Anda keluar dengan kerugian kecil dan tidur lebih lena.' }
        ]
      },
      {
        id: 'kewangan_skim_pelaburan', kategori: 'kewangan', peranan: true, luarParti: true, ikon: '💰', tajuk: 'Tawaran Skim Pelaburan',
        syarat: function (p) { return kewangan(p); }, berat: 1.5,
        huraian: 'Seorang kenalan menawarkan skim pelaburan dengan pulangan "dijamin" 30% setahun. Ramai ahli parti sudah menyertainya.',
        pilihan: [
          { id: 'a', label: 'Labur (Dana)', huraian: 'Pulangan tinggi, risiko tinggi.', kesan: { myr: -800 }, hasil: [
              { peluang: 0.25, kesan: { myr: 1400 }, mesej: 'Skim itu membayar. Buat masa ini.' },
              { peluang: 0.75, kesan: { reputasi: -3 }, mesej: 'Skim itu rupanya skim cepat kaya dan runtuh. Nama anda dikaitkan.' } ] },
          { id: 'b', label: 'Tolak dengan sopan', huraian: 'Selamat.', kesan: {  }, mesej: 'Anda menolak. Beberapa bulan kemudian, skim itu disiasat polis.' },
          { id: 'c', label: 'Amaran kepada ahli parti (AP)', huraian: 'Lindungi ahli.', kesan: { ap: -1, ip: 4, reputasi: 2, kesetiaan: { akarUmbi: 3 } }, mesej: 'Ramai ahli menarik diri tepat pada masanya dan berterima kasih kepada anda.' }
        ]
      },
      {
        id: 'kewangan_bank_struktur', kategori: 'kewangan', peranan: true, luarParti: true, ikon: '🏦', tajuk: 'Bank Menawar Penstrukturan',
        syarat: function (p) { return kewangan(p) && pinjamanAda(p); }, berat: 1.5,
        huraian: 'Bank menawarkan penstrukturan semula pinjaman peribadi anda: ansuran lebih rendah, tempoh lebih panjang, caj pentadbiran.',
        pilihan: [
          { id: 'a', label: 'Terima penstrukturan (Dana)', huraian: 'Caj sekali.', kesan: { myr: -150 }, stres: { stress: -3 }, mesej: 'Beban bulanan terasa ringan.' },
          { id: 'b', label: 'Tolak, bayar seperti biasa', huraian: 'Tiada kos.', kesan: {  }, mesej: 'Anda kekal dengan jadual asal.' },
          { id: 'c', label: 'Rundingkan kadar lebih baik (AP)', huraian: 'Masa dan usaha.', kesan: { ap: -1 }, hasil: [
              { peluang: 0.5, kesan: { myr: 300 }, mesej: 'Bank memberi rebat faedah.' },
              { peluang: 0.5, kesan: {  }, mesej: 'Bank enggan berunding lanjut.' } ] }
        ]
      },
      {
        id: 'sprm_saksi_runding', kategori: 'sprm', peranan: true, luarParti: true, ikon: '🤐', tajuk: 'Saksi Mahu Berunding',
        syarat: function (p) { return sprm(p); }, berat: 1.5,
        huraian: 'Seorang bekas pembantu menghubungi peguam anda: dia sedia "lupa" beberapa perkara jika diberi pampasan.',
        pilihan: [
          { id: 'a', label: 'Bayar (Dana)', huraian: 'Sangat berisiko.', kesan: { myr: -1000 }, lain: { sprm: -5 }, hasil: [
              { peluang: 0.6, kesan: {  }, mesej: 'Dia diam. Buat masa ini.' },
              { peluang: 0.4, kesan: { reputasi: -6 }, mesej: 'Rakaman perbualan bocor. Cubaan menyogok saksi kini disiasat.' } ] },
          { id: 'b', label: 'Tolak dan laporkan', huraian: 'Berani.', kesan: { reputasi: 3 }, lain: { sprm: -6 }, mesej: 'Laporan anda direkodkan sebagai kerjasama dengan penyiasat.' },
          { id: 'c', label: 'Abaikan', huraian: 'Tiada kos.', kesan: {  }, stres: { stress: 3 }, lain: { sprm: 4 }, mesej: 'Dia beralih ke media. Tekanan bertambah.' }
        ]
      },
      {
        id: 'sprm_wartawan_aset', kategori: 'sprm', peranan: true, luarParti: true, ikon: '🔎', tajuk: 'Wartawan Siasat Aset Anda',
        syarat: function (p) { return sprm(p); }, berat: 1.5,
        huraian: 'Seorang wartawan penyiasat meminta penjelasan tentang aset dan gaya hidup anda sebelum menerbitkan laporan.',
        pilihan: [
          { id: 'a', label: 'Dedahkan penyata harta secara sukarela', huraian: 'Telus.', kesan: { reputasi: 4 }, lain: { sprm: -5 }, mesej: 'Laporan itu adil dan memuji ketelusan anda.' },
          { id: 'b', label: 'Ugut saman (Dana)', huraian: 'Yuran guaman.', kesan: { myr: -400 }, hasil: [
              { peluang: 0.5, kesan: {  }, mesej: 'Penerbitan ditangguhkan.' },
              { peluang: 0.5, kesan: { reputasi: -4 }, mesej: 'Laporan tetap diterbitkan, kini dengan tajuk "Cuba Membungkam Media".' } ] },
          { id: 'c', label: 'Tiada komen', huraian: 'Diam.', kesan: { reputasi: -2 }, lain: { sprm: 3 }, mesej: 'Laporan diterbitkan dengan sudut yang tidak memihak kepada anda.' }
        ]
      },
      {
        id: 'sprm_rakan_reman', kategori: 'sprm', peranan: true, luarParti: true, ikon: '🚔', tajuk: 'Rakan Rapat Ditahan Reman',
        syarat: function (p) { return sprm(p); }, berat: 1.5,
        huraian: 'Rakan rapat yang pernah menguruskan kewangan kempen anda ditahan reman. Media menunggu reaksi anda.',
        pilihan: [
          { id: 'a', label: 'Jauhkan diri secara terbuka', huraian: 'Selamatkan diri.', kesan: { reputasi: 1, kesetiaan: { ajk: -4 } }, lain: { sprm: -2 }, mesej: 'Anda selamat buat sementara, tetapi orang dalam menganggap anda tidak setia.' },
          { id: 'b', label: 'Beri sokongan peguam (Dana)', huraian: 'Setia kawan.', kesan: { myr: -600, kesetiaan: { ajk: 4 } }, lain: { sprm: 5 }, mesej: 'Rakan anda berterima kasih, tetapi penyiasat mencatat hubungan kewangan itu.' },
          { id: 'c', label: 'Beri kerjasama penuh kepada penyiasat (AP)', huraian: 'Stress +3.', kesan: { ap: -2, reputasi: 3 }, stres: { stress: 3 }, lain: { sprm: -8 }, mesej: 'Kerjasama anda direkod. Risiko siasatan terhadap anda menurun.' }
        ]
      },
      {
        id: 'awal_mentor', kategori: 'awal', peranan: true, ikon: '🧓', tajuk: 'Mentor Menawar Sokongan',
        syarat: function (p) { return awal(p); }, berat: 1.5,
        huraian: 'Seorang veteran parti yang dihormati menawarkan diri menjadi mentor anda, tetapi mengharapkan kesetiaan dalam pemilihan akan datang.',
        pilihan: [
          { id: 'a', label: 'Terima dan setia', huraian: 'Laluan cepat.', kesan: { ip: 12, kesetiaan: { perwakilan: 3, penentang: -2 } }, mesej: 'Pintu-pintu mula terbuka untuk anda.' },
          { id: 'b', label: 'Terima sebagai penasihat sahaja', huraian: 'Bebas tetapi kurang laju.', kesan: { ip: 6, reputasi: 1 }, mesej: 'Anda belajar banyak tanpa terikat.' },
          { id: 'c', label: 'Tolak dengan hormat', huraian: 'Kekal bebas.', kesan: { ip: -2, reputasi: 2 }, mesej: 'Veteran itu menghormati keputusan anda, walaupun sedikit kecewa.' }
        ]
      },
      {
        id: 'awal_program_belia', kategori: 'awal', peranan: true, ikon: '⚽', tajuk: 'Program Belia Kampung',
        syarat: function (p) { return awal(p); }, berat: 1.5,
        huraian: 'Belia di {cawangan} mahu mengadakan kejohanan futsal tetapi tiada penganjur. Mereka meminta bantuan anda.',
        pilihan: [
          { id: 'a', label: 'Anjurkan sendiri (AP)', huraian: 'Kerja keras. Stress +2.', kesan: { ap: -2, ip: 10, kesetiaan: { akarUmbi: 5 } }, stres: { stress: 2 }, mesej: 'Kejohanan meriah. Belia mula mengenali anda.' },
          { id: 'b', label: 'Taja hadiah (Dana)', huraian: 'Sumbangan kecil.', kesan: { myr: -250, ip: 6, kesetiaan: { akarUmbi: 3 } }, mesej: 'Nama anda tertera pada sepanduk kejohanan.' },
          { id: 'c', label: 'Cadangkan mereka berjumpa Ketua Cawangan', huraian: 'Tiada kos.', kesan: { ip: -2, kesetiaan: { ketuaCawangan: 2 } }, mesej: 'Ketua Cawangan mengambil alih dan mendapat nama.' }
        ]
      },
      {
        id: 'awal_pidato', kategori: 'awal', peranan: true, ikon: '🎤', tajuk: 'Pertandingan Pidato Parti',
        syarat: function (p) { return awal(p); }, berat: 1.5,
        huraian: 'Pertandingan pidato peringkat bahagian dibuka. Juara akan berucap di perhimpunan agung.',
        pilihan: [
          { id: 'a', label: 'Bertanding (AP)', huraian: 'Berlatih bersungguh-sungguh. Stress +3.', kesan: { ap: -2 }, stres: { stress: 3 }, hasil: [
              { peluang: 0.5, kesan: { ip: 16, reputasi: 3, kesetiaan: { perwakilan: 4 } }, mesej: 'Anda juara! Pidato anda di perhimpunan agung mendapat tepukan gemuruh.' },
              { peluang: 0.5, kesan: { ip: 5 }, mesej: 'Anda naib juara. Ramai perwakilan mula mengenali anda.' } ] },
          { id: 'b', label: 'Bantu calon lain berlatih', huraian: 'Sokongan di belakang tabir.', kesan: { ip: 4, kesetiaan: { ajk: 3 } }, mesej: 'Calon yang anda bantu menang dan berterima kasih kepada anda.' },
          { id: 'c', label: 'Tidak menyertai', huraian: 'Tiada kos.', kesan: {  }, mesej: 'Anda menonton dari kerusi penonton.' }
        ]
      }
    ]);
    return ACARA;
  }

  return { buat: buat };
});
/* js/events.js */
;/* ==========================================================================
   Nusa Politik — js/events.js
   Sistem Acara Rawak (Random Event Pop-Up).

   Cetusan
     - 'bulan'    : setiap kali bulan bertukar (peluang CONFIG.PELUANG_BULAN)
     - 'aktiviti' : selepas tindakan akar umbi (peluang CONFIG.PELUANG_AKTIVITI,
                    maks CONFIG.MAKS_AKTIVITI_SEBULAN sebulan)

   Setiap acara ada 2-3 pilihan dengan implikasi berbeza (guna Dana / guna AP /
   abaikan). Kesan terus dikenakan melalui MyPolitikSave.applyEffects().
   Pilihan yang kosnya melebihi AP/Dana pemain dinyahaktifkan; pilihan
   "abaikan" sentiasa ada, jadi pemain tidak pernah terperangkap.

   Acara yang belum dijawab disimpan (kunci 'myPolitik_events') supaya tidak
   hilang jika halaman dimuat semula.

   Cara guna:
     var a = MyPolitikEvents.janaAcara({ pencetus: 'bulan' });   // acara | null
     // a = { uid, id, kategori, ikon, tajuk, huraian, pilihan:[{id,label,huraian,ringkas,boleh,sebab}] }
     var h = MyPolitikEvents.pilih(a.pilihan[0].id);             // { ok, mesej, ringkas, perubahan, acara, pilihan }
     MyPolitikEvents.getTertunggak();                            // acara belum dijawab | null
   Perlu dimuatkan selepas js/save.js.
   ========================================================================== */
(function (root, factory) {
  var S = root.MyPolitikSave || (typeof module === 'object' && typeof require === 'function' ? require('./save.js') : null);
  if (!S) { throw new Error('events.js memerlukan js/save.js dimuatkan dahulu.'); }
  var api = factory(S, root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikEvents = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (S, root) {
  'use strict';

  function etika() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikEtika) { return g.MyPolitikEtika; } try { return typeof require === 'function' ? require('./etika.js') : null; } catch (e) { return null; } }

  var KEY = 'myPolitik_events';

  var CONFIG = {
    PELUANG_BULAN: 0.7,            // peluang acara apabila bulan bertukar
    PELUANG_AKTIVITI: 0.15,        // peluang acara selepas satu tindakan
    MAKS_AKTIVITI_SEBULAN: 2,
    ELAK_ULANG: 8,                 // acara sama tidak diulang dalam N acara terakhir (v14.43: 4 -> 8)
    BERTENANG: 18,                 // v14.43: acara sama tidak muncul semula dalam N bulan (jika kolam mencukupi)
    BULAN_BANJIR: [11, 12, 1, 2],  // musim tengkujuh: banjir lebih kerap
    PELUANG_KRISIS: 0.35,          // v5.8: peluang krisis politik apabila bulan bertukar (pemegang jawatan sahaja)
    KRISIS_JARAK_BULAN: 2          // sekurang-kurangnya N bulan antara dua krisis (purata satu krisis setiap ~4-5 bulan)
  };

  /* ------------------------------------------------------------------------
     DEFINISI ACARA
     kategori : 'cawangan' | 'projek' | 'tempatan' | 'politik'
     syarat   : fn(profil) -> boolean (pilihan)
     berat    : nombor | fn(profil) -> nombor (lalai 1)
     pilihan  : [{ id, label, huraian, kesan, mesej, hasil? }]
        kesan  : dihantar ke applyEffects (ap/myr negatif = kos)
        hasil  : (pilihan) [{ peluang, kesan, mesej }] — keputusan berisiko;
                 jumlah peluang = 1. Kos asas dikira dahulu daripada `kesan`.
     Teks boleh guna {cawangan} / {bahagian} / {dun}.
     ------------------------------------------------------------------------ */
  /* v6.4: peristiwa khas sayap. 'sayapIni' = laluan sayap pemain; 'ketuaSayap' = memegang jawatan Ketua sayap di mana-mana peringkat. */
  function sayapIni(p, k) { return p.sayap === k; }
  function ketuaSayap(p, k) { return p.sayap === k && Array.isArray(p.jawatanList) && p.jawatanList.some(function (j) { return j.kumpulan === 'sayap' && j.sayap === k; }); }
  function bilJ(p) { return Array.isArray(p.jawatanList) ? p.jawatanList.length : (p.jawatan && p.jawatan !== 'Ahli Biasa' ? 1 : 0); }

  var DB = root.MyPolitikEventDB || (typeof module === 'object' && typeof require === 'function' ? require('./EventDatabase.js') : null);   // v7.25: data acara dalam js/EventDatabase.js
  if (!DB) { throw new Error('events.js memerlukan js/EventDatabase.js dimuatkan dahulu.'); }
  var ACARA = DB.buat({ etika: etika, sayapIni: sayapIni, ketuaSayap: ketuaSayap, bilJ: bilJ, CONFIG: CONFIG });

  /* ------------------------------------------------------------------------
     STATE (localStorage, berasingan daripada profil)
     ------------------------------------------------------------------------ */
  function storan() { try { return root.localStorage || null; } catch (e) { return null; } }
  var memori = null;            // sandaran jika localStorage tidak tersedia

  function lalai() { return { pemilik: '', sejarah: [], tertunggak: null, kiraBulan: {}, bil: 0, krisisTerakhir: 0, akhirId: {} }; }
  function muat() {
    var s = storan(), d = null;
    if (s) { try { d = JSON.parse(s.getItem(KEY)); } catch (e) { d = null; } }
    else { d = memori; }
    if (!d || typeof d !== 'object') { d = lalai(); }
    d.sejarah = Array.isArray(d.sejarah) ? d.sejarah : [];
    d.kiraBulan = d.kiraBulan && typeof d.kiraBulan === 'object' ? d.kiraBulan : {};
    d.akhirId = d.akhirId && typeof d.akhirId === 'object' ? d.akhirId : {};
    return d;
  }
  function simpan(d) {
    memori = d;
    var s = storan();
    if (s) { try { s.setItem(KEY, JSON.stringify(d)); } catch (e) { /* abaikan */ } }
  }
  /** State dipadankan dengan pemain semasa; jika pemain baharu, mula semula. */
  function muatUntuk(p) {
    var d = muat(), pemilik = p ? String(p.nama || '') + '|' + String(p.cawangan || '') : '';
    if (d.pemilik !== pemilik) { d = lalai(); d.pemilik = pemilik; simpan(d); }
    return d;
  }
  function reset() {
    memori = null;
    var s = storan();
    if (s) { try { s.removeItem(KEY); } catch (e) { /* abaikan */ } }
  }

  /* ------------------------------------------------------------------------
     PEMBANTU
     ------------------------------------------------------------------------ */
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function def(id) { for (var i = 0; i < ACARA.length; i++) { if (ACARA[i].id === id) { return ACARA[i]; } } return null; }
  function isi(teks, p) {
    return String(teks || '')
      .replace(/\{cawangan\}/g, p.cawangan || 'anda')
      .replace(/\{bahagian\}/g, p.bahagian || 'anda')
      .replace(/\{dun\}/g, p.dun || 'kawasan anda');
  }
  /** v8.13: Agensi Penerangan / Syarikat Media (js/harta.js) mengurangkan peluang krisis politik bulanan. */
  function faktorHarta(p) { var H = typeof globalThis !== 'undefined' ? globalThis.MyPolitikHarta : null; return H && H.faktorKrisis ? H.faktorKrisis(p) : 1; }
  var ACARA_MEDIA = ['fitnah_media_sosial', 'krisis_kenyataan_media'];   // v14.51: berkongsi satu kitaran berita sebulan
  function beritaPenuh(p) { var M = modul('MyPolitikMedia', 'media.js'); try { return !!(M && M.bolehBerita && !M.bolehBerita(p)); } catch (e) { return false; } }
  /* v15.18: pemain dipecat (Bebas): hanya acara tanpa unsur parti (bukan cawangan / sayap / AJK / Tataetika parti). */
  var BEBAS_KAT = ['wakil', 'luar', 'kewangan', 'sprm'], BEBAS_ID = ['kebakaran_rumah', 'dewan_ponteng_tular', 'pembangkang_dokumen_kerajaan', 'pembangkang_demonstrasi'];
  function dipecatP(p) { var P = modul('MyPolitikPRU', 'pru.js'); try { if (P && P.dipecat) { return !!P.dipecat(p); } } catch (e) { /* abai */ } return !!(p && p.etika && p.etika.status === 'dipecat'); }
  function bebasAcara(a) { return BEBAS_KAT.indexOf(a.kategori) >= 0 || BEBAS_ID.indexOf(a.id) >= 0; }
  function beratAcara(a, p) {
    if (luarParti(p) && !a.luarParti) { return 0; }
    if (dipecatP(p) && !bebasAcara(a)) { return 0; }
    if (ACARA_MEDIA.indexOf(a.id) >= 0 && beritaPenuh(p)) { return 0; }               // v14.43: Duta / TYT (keahlian parti digantung): tiada acara parti
    if (a.syarat && !a.syarat(p)) { return 0; }
    var b = typeof a.berat === 'function' ? a.berat(p) : (a.berat == null ? 1 : a.berat);
    if ((a.kategori === 'cawangan' || a.kategori === 'projek') && b < 1000 && pengganda(p) >= 6) { b *= 0.3; }   // v14.43: acara cawangan jarang untuk Menteri ke atas
    return b > 0 ? b : 0;
  }
  function kosPilihan(k) { return { ap: Math.abs(Math.min(0, k.ap || 0)), myr: Math.abs(Math.min(0, k.myr || 0)) }; }

  /* v14.43 (audit acara rawak): kos & ganjaran Dana berskala ikut peringkat jawatan tertinggi; sekatan Duta / TYT / penjara. */
  var PENGGANDA = { PERDANA_MENTERI: 10, TIMBALAN_PM: 8, MENTERI_PENUH: 6, TIMBALAN_MENTERI: 6, MENTERI_BESAR: 6, EXCO_NEGERI: 3.5 };
  function modul(n, fail) { if (root[n]) { return root[n]; } try { return typeof require === 'function' ? require('./' + fail) : null; } catch (e) { return null; } }
  function pengganda(p) {
    if (!p) { return 1; }
    var f = 1;
    try { var K = modul('MyPolitikKabinet', 'kabinet.js'), k = K && K.getKabinet ? K.getKabinet(p) : p.kabinet; if (k && k.hasGovernmentRole && PENGGANDA[k.roleLevel]) { f = Math.max(f, PENGGANDA[k.roleLevel]); } } catch (e) { /* tiada */ }
    if (p.tyt && p.tyt.aktif) { f = Math.max(f, 8); }
    if (p.duta && p.duta.aktif) { f = Math.max(f, 6); }
    try { var PR = modul('MyPolitikPRU', 'pru.js'); if (PR && PR.pegang) { if (PR.pegang(p, 'MP')) { f = Math.max(f, 3.5); } else if (PR.pegang(p, 'ADUN')) { f = Math.max(f, 2.5); } } } catch (e) { /* tiada */ }
    if (p.senat && p.senat.aktif) { f = Math.max(f, 3.5); }
    return f;
  }
  function skala(k, f) { var o = salin(k || {}); if (o.myr && f !== 1) { o.myr = Math.round(o.myr * f / 10) * 10; } return o; }
  function luarParti(p) { return !!(p && ((p.duta && p.duta.aktif) || (p.tyt && p.tyt.aktif))); }
  function dipenjara(p) { var SP = modul('MyPolitikSPRM', 'sprm.js'); try { return !!(SP && SP.dipenjara && SP.dipenjara(p)); } catch (e) { return false; } }
  /** v14.43: kesan ke sistem lain: tadbir (Penarafan Tadbir Urus kabinet, %), sprm (Risiko Siasatan SPRM). */
  function teksLain(l) { var t = []; if (!l) { return ''; } if (l.tadbir) { t.push('Tadbir Urus ' + (l.tadbir > 0 ? '+' : '-') + Math.abs(l.tadbir) + '%'); } if (l.sprm) { t.push('Risiko SPRM ' + (l.sprm > 0 ? '+' : '-') + Math.abs(l.sprm)); } return t.join(', '); }
  function gunaLain(l) {
    if (!l) { return; }
    var p = S.loadPlayer(), patch = {};
    if (l.tadbir) { var KB = modul('MyPolitikKabinet', 'kabinet.js'), k = KB && KB.getKabinet ? salin(KB.getKabinet(p)) : null; if (k && k.hasGovernmentRole) { k.governanceRating = Math.max(0, Math.min(100, (Number(k.governanceRating) || 0) + l.tadbir)); patch.kabinet = k; } }
    if (Object.keys(patch).length) { S.applyEffects({}, { kiraTindakan: false, patch: patch }); }
    if (l.sprm) { var SP = modul('MyPolitikSPRM', 'sprm.js'); if (SP && SP.tambah) { SP.tambah(l.sprm, l.sumber || 'lain'); } }   // v14.47: meter tunggal
  }
  function adaMyr(c) { return !!((c.kesan && c.kesan.myr) || (c.hasil || []).some(function (h) { return h.kesan && h.kesan.myr; })); }

  function bina(a, p, uid) {
    return {
      uid: uid, id: a.id, kategori: a.kategori, ikon: a.ikon, krisis: !!a.krisis,
      tajuk: a.tajuk, huraian: isi(a.huraian, p),
      bulan: p.bulan, tahun: p.tahun
    };
  }
  /** Sifat pilihan (boleh/sebab/ringkas) dikira semasa dipaparkan, ikut sumber semasa. */
  function huraikanPilihan(acara, p) {
    var a = def(acara.id);
    if (!a) { return []; }
    var f = pengganda(p);
    return a.pilihan.map(function (c) {
      var ks = skala(c.kesan, f), kos = kosPilihan(ks), boleh = true, sebab = '', kp = S.kesanPapar ? S.kesanPapar(p, ks) : ks;   // v14.43: berskala   // v8.0: kos ikut tahap kesukaran
      kos.myr = Math.abs(Math.min(0, kp.myr || 0));
      if (p.ap < kos.ap) { boleh = false; sebab = 'AP tidak mencukupi (perlu ' + kos.ap + ').'; }
      else if (p.myr < kos.myr) { boleh = false; sebab = 'Dana tidak mencukupi (perlu RM ' + kos.myr.toLocaleString('ms-MY') + ').'; }
      var ringkas = S.ringkasPerubahan({ ip: kp.ip || 0, myr: kp.myr || 0, ap: kp.ap || 0, reputasi: kp.reputasi || 0, kesetiaan: kp.kesetiaan || {} });
      var o = { id: c.id, label: c.label, huraian: c.huraian || '', ringkas: ((ringkas || '') + (c.stres && c.stres.stress ? (ringkas ? ', ' : '') + 'Stress ' + (c.stres.stress > 0 ? '+' : '') + c.stres.stress : '') + ((c.lepasJawatan || c.lucut) ? (ringkas || (c.stres && c.stres.stress) ? ', ' : '') + (c.lucut ? 'Jawatan dilucutkan' : 'Lepas jawatan') : '')) || 'Tiada kos', berisiko: !!c.hasil, kos: kos, boleh: boleh, sebab: sebab, pengganda: f !== 1 && adaMyr(c) ? f : 0 };
      if (c.lepasJawatan || c.lucut || kos.myr || (c.lain && c.lain.sprm > 0)) { var STn = modul('MyPolitikStres', 'stress.js'); o.sah = { jawatan: c.lucut ? true : c.lepasJawatan && STn && STn.namaLepas ? STn.namaLepas(p, c.lepasJawatan === 'terendah') : '', myr: kos.myr, sprm: c.lain ? c.lain.sprm || 0 : 0 }; }   // v16.76: pengesahan pilihan besar
      if (c.lain) { o.ringkas = (o.ringkas === 'Tiada kos' ? '' : o.ringkas + ', ') + teksLain(c.lain); }   // v14.43
      return o;
    });
  }
  function papar(acara, p) {
    var o = salin(acara);
    o.pilihan = huraikanPilihan(acara, p); o.pengganda = pengganda(p);
    return o;
  }

  /* ------------------------------------------------------------------------
     JANA ACARA
     opts: { pencetus:'bulan'|'aktiviti', rng, paksa:idAcara, abaikanPeluang }
     Pulang acara siap paparan, atau null (tiada acara kali ini).
     ------------------------------------------------------------------------ */
  function janaAcara(opts) {
    opts = opts || {};
    var p = S.loadPlayer();
    if (!p) { return null; }
    if (!opts.paksa && dipenjara(p)) { return null; }             // v14.43: tiada acara rawak semasa dipenjara
    var rng = opts.rng || Math.random, d = muatUntuk(p);
    if (d.tertunggak) { return papar(d.tertunggak, p); }          // satu acara pada satu masa

    var wajib = !opts.paksa ? ACARA.filter(function (x) { return beratAcara(x, p) >= 1000; })[0] : null;   // cth. pendengaran disiplin
    if (wajib) { opts.paksa = wajib.id; }
    var kunciBulan = p.tahun + '-' + p.bulan;
    if (opts.pencetus === 'aktiviti' && (d.kiraBulan[kunciBulan] || 0) >= CONFIG.MAKS_AKTIVITI_SEBULAN) { return null; }
    var a = null;
    var indeksBulan = p.tahun * 12 + p.bulan, adaJawatan = p.jawatan && p.jawatan !== 'Ahli Biasa';
    function segar(x) { var t = d.akhirId[x.id]; return !(t && indeksBulan - t < CONFIG.BERTENANG); }   // v14.43: tempoh bertenang
    if (!opts.paksa && opts.pencetus !== 'aktiviti') {                 // v5.8: undian krisis bulanan (pemegang jawatan sahaja)
      var layakKrisis = adaJawatan && (opts.krisis === true || (!opts.abaikanPeluang && indeksBulan - (d.krisisTerakhir || 0) >= CONFIG.KRISIS_JARAK_BULAN && rng() < CONFIG.PELUANG_KRISIS * faktorHarta(p)));
      if (layakKrisis) {
        var kolam = ACARA.filter(function (x) { return x.krisis && segar(x) && d.sejarah.slice(-CONFIG.ELAK_ULANG).indexOf(x.id) < 0 && beratAcara(x, p) > 0; });
        if (!kolam.length) { kolam = ACARA.filter(function (x) { return x.krisis && d.sejarah.slice(-CONFIG.ELAK_ULANG).indexOf(x.id) < 0 && beratAcara(x, p) > 0; }); }
        if (!kolam.length) { kolam = ACARA.filter(function (x) { return x.krisis && beratAcara(x, p) > 0; }); }
        if (kolam.length) {
          var jk = kolam.reduce(function (n, x) { return n + beratAcara(x, p); }, 0), tk = rng() * jk;
          for (var k = 0; k < kolam.length; k++) { tk -= beratAcara(kolam[k], p); if (tk < 0) { a = kolam[k]; break; } }
          a = a || kolam[kolam.length - 1]; d.krisisTerakhir = indeksBulan;
        }
      }
    }
    if (!a && !opts.paksa && !opts.abaikanPeluang) {                   // acara biasa: peluang bulanan / aktiviti
      var peluang = opts.pencetus === 'aktiviti' ? CONFIG.PELUANG_AKTIVITI : CONFIG.PELUANG_BULAN;
      if (rng() >= peluang) { return null; }
    }
    if (a) { /* krisis dipilih */ }
    else if (opts.paksa) { a = def(opts.paksa); if (!a) { return null; } }
    else {
      var calon = ACARA.filter(function (x) { return !x.hanyaKrisis && segar(x) && d.sejarah.slice(-CONFIG.ELAK_ULANG).indexOf(x.id) < 0 && beratAcara(x, p) > 0; });
      if (!calon.length) { calon = ACARA.filter(function (x) { return !x.hanyaKrisis && d.sejarah.slice(-CONFIG.ELAK_ULANG).indexOf(x.id) < 0 && beratAcara(x, p) > 0; }); }
      if (!calon.length) { calon = ACARA.filter(function (x) { return !x.hanyaKrisis && beratAcara(x, p) > 0; }); }
      if (!calon.length) { return null; }                         // v14.43: tiada acara layak (cth. Duta / TYT)
      var jumlah = calon.reduce(function (n, x) { return n + beratAcara(x, p); }, 0), t = rng() * jumlah;
      for (var i = 0; i < calon.length; i++) { t -= beratAcara(calon[i], p); if (t < 0) { a = calon[i]; break; } }
      a = a || calon[calon.length - 1];
    }

    d.bil += 1;
    var inst = bina(a, p, 'ev' + d.bil + '-' + a.id);
    d.tertunggak = inst;
    d.sejarah.push(a.id); d.sejarah = d.sejarah.slice(-20); d.akhirId[a.id] = indeksBulan;
    if (ACARA_MEDIA.indexOf(a.id) >= 0) { var Mm = modul('MyPolitikMedia', 'media.js'); if (Mm && Mm.tandaBerita) { Mm.tandaBerita('acara'); p = S.loadPlayer(); } }
    if (opts.pencetus === 'aktiviti') {
      d.kiraBulan[kunciBulan] = (d.kiraBulan[kunciBulan] || 0) + 1;
      Object.keys(d.kiraBulan).forEach(function (k) { var b = k.split('-'); if ((parseInt(b[0], 10) || 0) * 12 + (parseInt(b[1], 10) || 0) < indeksBulan - 2) { delete d.kiraBulan[k]; } });   // v8.0: simpan 3 bulan terakhir sahaja
    }
    simpan(d);
    return papar(inst, p);
  }

  /** Cuba cetus acara selepas aktiviti. Pulang acara atau null. */
  function selepasAktiviti(opts) {
    opts = opts || {}; opts.pencetus = 'aktiviti'; return janaAcara(opts);
  }

  function getTertunggak() {
    var p = S.loadPlayer();
    if (!p) { return null; }
    var d = muatUntuk(p);
    return d.tertunggak ? papar(d.tertunggak, p) : null;
  }

  /* ------------------------------------------------------------------------
     PILIH TINDAKAN
     Pulang { ok, mesej, ringkas, perubahan, acara, pilihan, berisiko } atau { ok:false, ralat }
     ------------------------------------------------------------------------ */
  function pilih(idPilihan, opts) {
    opts = opts || {};
    var p = S.loadPlayer();
    if (!p) { return { ok: false, kod: 'tiada_profil', ralat: 'Tiada profil pemain.' }; }
    var d = muatUntuk(p), t = d.tertunggak;
    if (!t) { return { ok: false, kod: 'tiada_acara', ralat: 'Tiada acara yang menunggu keputusan.' }; }
    var a = def(t.id), c = null;
    for (var i = 0; a && i < a.pilihan.length; i++) { if (a.pilihan[i].id === idPilihan) { c = a.pilihan[i]; break; } }
    if (!c) { return { ok: false, kod: 'pilihan', ralat: 'Pilihan tidak sah.' }; }

    var f = pengganda(p), rng = opts.rng || Math.random, kesan = skala(c.kesan, f), mesej = c.mesej || '', lucutHasil = false;   // v14.43: berskala
    if (c.hasil && c.hasil.length) {                              // keputusan berisiko
      var r = rng(), kum = 0, pilihanHasil = c.hasil[c.hasil.length - 1];
      for (var j = 0; j < c.hasil.length; j++) { kum += c.hasil[j].peluang; if (r < kum) { pilihanHasil = c.hasil[j]; break; } }
      var h = skala(pilihanHasil.kesan, f);
      ['ip', 'myr', 'ap', 'reputasi'].forEach(function (k) { if (h[k]) { kesan[k] = (kesan[k] || 0) + h[k]; } });
      if (h.kesetiaan) { kesan.kesetiaan = kesan.kesetiaan || {}; for (var n in h.kesetiaan) { kesan.kesetiaan[n] = (kesan.kesetiaan[n] || 0) + h.kesetiaan[n]; } }
      mesej = pilihanHasil.mesej || mesej; lucutHasil = !!pilihanHasil.lucut;
    }

    var Et = etika(), eo = Et && c.etika ? Et.selepasAcara(p, c.etika, { rng: rng }) : null;
    var res = S.applyEffects(kesan, {
      kiraTindakan: false,
      patch: eo ? { etika: eo.etika } : undefined,
      log: { tindakan: 'acara:' + t.id, acara: t.tajuk, pilihan: c.label }
    });
    if (!res.ok) { return { ok: false, kod: res.kod, ralat: res.ralat }; }   // cth AP/Dana tidak cukup: acara kekal menunggu
    var STr = root.MyPolitikStres || (typeof require === 'function' ? (function () { try { return require('./stress.js'); } catch (e) { return null; } })() : null);
    if (STr) {                                                    // v5.6: kesan Stress/Kesihatan dan melepaskan jawatan
      if (c.lepasJawatan) { var lp = STr.lepasJawatan(c.lepasJawatan === 'terendah' ? { terendah: true } : undefined); if (lp && lp.jawatanLama) { mesej += ' (Dilepaskan: ' + lp.jawatanLama + '.)'; } }
      if (c.lucut || lucutHasil) { var lc = STr.lucutJawatan(); if (lc && lc.jawatanLama) { mesej += ' (Dilucutkan: ' + lc.jawatanLama + '.)'; } }
      if (c.stres) { STr.laras(c.stres); }
    }
    if (Et && c.pendengaran) { Et.responsPendengaran(c.pendengaran); }
    if (eo && eo.mesej) { mesej += eo.mesej; }

    gunaLain(c.lain);                                             // v14.43: Tadbir Urus / Risiko Siasatan
    d.tertunggak = null; simpan(d);
    return {
      ok: true, mesej: mesej, perubahan: res.perubahan,
      ringkas: [S.ringkasPerubahan(res.perubahan), c.stres && c.stres.stress ? 'Stress ' + (c.stres.stress > 0 ? '+' : '') + c.stres.stress : '', teksLain(c.lain)].filter(Boolean).join(', ') || 'Tiada perubahan sumber',
      acara: { id: t.id, tajuk: t.tajuk, ikon: t.ikon }, pilihan: { id: c.id, label: c.label }, berisiko: !!c.hasil
    };
  }

  /** Buang acara tertunggak tanpa kesan (cth. untuk ujian). */
  function buangTertunggak() { var p = S.loadPlayer(), d = muatUntuk(p); d.tertunggak = null; simpan(d); }

  return {
    KEY: KEY, CONFIG: CONFIG,
    senaraiAcara: function () { return ACARA.map(function (a) { return { id: a.id, kategori: a.kategori, tajuk: a.tajuk }; }); },
    janaAcara: janaAcara, pengganda: pengganda, skala: skala, luarParti: luarParti, beratAcara: function (id, p) { var a = def(id); return a ? beratAcara(a, p) : 0; },
    selepasAktiviti: selepasAktiviti,
    getTertunggak: getTertunggak,
    pilih: pilih,
    buangTertunggak: buangTertunggak,
    reset: reset
  };
});
/* js/geo.js */
;/* ==========================================================================
   Nusa Politik — js/geo.js
   Penyesuai (adapter) data peta sempadan dan demografi.

   Modul ini HANYA pembekal data visual dan statistik. Ia tidak menyentuh
   mesyuarat, hierarki jawatan, AP, dana atau pemilihan. Tiada modul lain
   perlu diubah; sambungkan apabila anda mahu.

   Fail data (dijana oleh tools/build-geo.js): data/
     negeri.json, parlimen.json, dun.json, demografi.json, meta.json

   1. LOADER        await MyPolitikGeo.muat(['negeri','parlimen','dun'])
                    await MyPolitikGeo.muatDM('10')        // Daerah Mengundi (= Lokaliti/Cawangan), pemilih SEBENAR; Selangor = '10'
   2. DEMOGRAFI     MyPolitikGeo.getDemografi('parlimen', 'P.097')   // objek bernama permainan
                    MyPolitikGeo.kunciDariCawangan(profil | cawangan) // { negeri, parlimen, dun }
                    MyPolitikGeo.perkaya(data)                        // lampirkan .geo (tak boleh dikira/disimpan)
   3. PAPARAN SVG   MyPolitikGeo.mount(elemen, { peringkat, warna, fokus, onPilih })
   4. PHASER/Canvas MyPolitikGeo.toPolygons(fitur, { skala }) -> [[{x,y},...]]   (untuk Graphics.fillPoints)

   Nama medan permainan (boleh diubah melalui CONFIG.ALIAS atau opts.alias):
     NAMA_KAWASAN, KOD_KAWASAN, JUMLAH_PEMILIH (ANGGARAN), JUMLAH_PENDUDUK,
     LUAS_KM2, PERATUS_BUMI, PERATUS_CINA, PERATUS_INDIA, PERATUS_LAIN,
     PENDAPATAN_MEDIAN, KADAR_KEMISKINAN, TAHAP_KESUKARAN (1-5, heuristik)
   Peringkat 'dm' (negeri yang fail dm-<kod>.json ada: semua kecuali Sarawak) memberi NAMA_DM dan
   JUMLAH_PEMILIH sebenar (ANGGARAN=false). Peringkat lain: JUMLAH_PEMILIH ialah anggaran (ANGGARAN=true).
   Kunci DM sepadan dengan ID Sheet: '097/013/001' -> '097/13/01'.

   Kredit data (wajib dipaparkan, lihat Open Data License DOSM): KREDIT.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikGeo = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  /** v10.0: parti Sarawak (PBB mod penuh; PRS dan lain-lain mod ringan) guna enjin Sarawak yang sama. */
  function SW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }

  var CONFIG = {
    BASE: 'data/',
    ALIAS: {}                                   // cth { JUMLAH_PEMILIH: 'JUMLAH_PEMILIH_ANGGARAN' }
  };
  var KREDIT = 'Data sempadan dan banci 2020: Jabatan Perangkaan Malaysia (DOSM), Open Data License. Bukan produk rasmi; jumlah pemilih peringkat negeri/parlimen/DUN ialah anggaran.';
  var PERINGKAT = ['negeri', 'parlimen', 'dun'];
  var SVGNS = 'http://www.w3.org/2000/svg';

  /* ------------------------------------------------------------------------
     1. LOADER
     ------------------------------------------------------------------------ */
  var cache = {};                               // nama -> Promise
  function ambil(nama) {
    if (!cache[nama]) {
      // Sengaja tanpa pengepala khas (cth. cache:'no-store') supaya tiada preflight CORS.
      cache[nama] = root.fetch(CONFIG.BASE + nama + '.json').then(function (r) {
        if (!r.ok) { throw new Error('Gagal memuat ' + nama + '.json (' + r.status + ')'); }
        return r.json();
      }).catch(function (e) { delete cache[nama]; throw e; });
    }
    return cache[nama];
  }
  var data = { meta: null, demografi: null, fitur: {}, indeks: {}, dmNegeri: {} };

  /** Muat peringkat yang diminta (dan meta + demografi). Pulang Promise. */
  function muat(peringkat) {
    var senarai = peringkat == null ? PERINGKAT : (Array.isArray(peringkat) ? peringkat : [peringkat]);
    senarai.forEach(function (p) { if (PERINGKAT.indexOf(p) < 0) { throw new Error('Peringkat tidak sah: ' + p); } });
    var tugas = [ambil('meta'), ambil('demografi')].concat(senarai.map(ambil));
    return Promise.all(tugas).then(function (h) {
      var dmLama = data.demografi && data.demografi.dm;
      data.meta = h[0]; data.demografi = h[1]; if (dmLama) { data.demografi.dm = dmLama; }
      senarai.forEach(function (p, i) {
        var j = h[2 + i]; data.fitur[p] = j.fitur;
        var ix = {}; j.fitur.forEach(function (f) { ix[f.id] = f; }); data.indeks[p] = ix;
      });
      return api;
    });
  }
  /** Untuk ujian Node / pemuat tersuai: suntik data yang sudah dibaca. */
  function suntik(o) {
    data.meta = o.meta; data.demografi = o.demografi; if (o.dm) { suntikDM(o.dm); }
    PERINGKAT.forEach(function (p) {
      if (o[p]) { data.fitur[p] = o[p].fitur; var ix = {}; o[p].fitur.forEach(function (f) { ix[f.id] = f; }); data.indeks[p] = ix; }
    });
    return api;
  }
  /** Muat Daerah Mengundi satu negeri (cth. '10' = Selangor). Perlu muat() dahulu atau serentak. */
  function muatDM(kodNegeri) {
    kodNegeri = String(kodNegeri);
    return Promise.all([ambil('meta'), ambil('demografi'), ambil('dm-' + kodNegeri)]).then(function (h) {
      data.meta = h[0]; data.demografi = data.demografi || h[1]; suntikDM(h[2]); return api;
    });
  }
  function suntikDM(j) {
    data.fitur.dm = (data.fitur.dm || []).filter(function (f) { return f.negeri !== j.negeri; }).concat(j.fitur);
    data.indeks.dm = {}; data.fitur.dm.forEach(function (f) { data.indeks.dm[f.id] = f; });
    data.demografi = data.demografi || {}; data.demografi.dm = Object.assign(data.demografi.dm || {}, j.demografi);
    data.dmNegeri[j.negeri] = true;
    return api;
  }
  function getFitur(p) { return data.fitur[p] || []; }
  function getMeta() { return data.meta; }

  /* ------------------------------------------------------------------------
     2. DEMOGRAFI -> OBJEK PERMAINAN
     ------------------------------------------------------------------------ */
  var PETA_MEDAN = {
    NAMA_KAWASAN: 'nama', KOD_KAWASAN: 'kod', JUMLAH_PEMILIH: 'pemilih', JUMLAH_PENDUDUK: 'penduduk', LUAS_KM2: 'luas',
    PERATUS_BUMI: 'bumi', PERATUS_CINA: 'cina', PERATUS_INDIA: 'india', PERATUS_LAIN: 'lain',
    PENDAPATAN_MEDIAN: 'pendapatanMedian', KADAR_KEMISKINAN: 'kemiskinan', TAHAP_KESUKARAN: 'kesukaran'
  };
  var SALIN = {};
  function gunaAlias(o, alias) {
    var peta = Object.assign({}, CONFIG.ALIAS, alias || {}), hasil = Object.assign({}, o);
    Object.keys(peta).forEach(function (baru) {
      var lama = peta[baru];
      if (Object.prototype.hasOwnProperty.call(o, lama)) { hasil[baru] = o[lama]; }
    });
    return hasil;
  }
  /** Entri demografi mentah -> objek dengan nama medan permainan (+ alias). Pulang null jika tiada. */
  function getDemografi(peringkat, kod, alias) {
    var d = data.demografi && data.demografi[peringkat] && data.demografi[peringkat][kod];
    if (!d) { return null; }
    var o = { PERINGKAT: peringkat };
    Object.keys(PETA_MEDAN).forEach(function (k) { o[k] = d[PETA_MEDAN[k]] == null ? null : d[PETA_MEDAN[k]]; });
    o.ANGGARAN = true;                                  // JUMLAH_PEMILIH ialah anggaran, bukan daftar pemilih sebenar
    if (peringkat === 'dm') {                           // Daerah Mengundi: data sebenar
      o.ANGGARAN = false; o.NAMA_DM = d.nama; o.NAMA_DUN = d.namaDun; o.NAMA_PARLIMEN = d.namaParlimen;
      o.KOD_DUN = d.dun; o.KOD_PARLIMEN = d.parlimen;
    }
    return gunaAlias(o, alias);
  }

  function dua(n) { n = parseInt(n, 10); return (n < 10 ? '0' : '') + n; }
  function tiga(n) { n = parseInt(n, 10); return (n < 10 ? '00' : n < 100 ? '0' : '') + n; }
  /**
   * Padankan cawangan/profil permainan dengan kunci geo.
   * Menerima profil pemain (profil.kod.parlimen/.dun), objek cawangan (id '097/013/001')
   * atau teks ID ('009/097/013/001' atau '097/013/001').
   * Pulang { negeri:'10', parlimen:'P.097', dun:'10_N.13', dm:'097/13/01' } (medan null jika tidak ditemui; dm hanya jika dimuatDM).
   */
  function kunciDariCawangan(x) {
    if (x && SW(x.parti) && x.kod) {                 // v8.32: PBB: kod.parlimen = no DUN (Bahagian), kod.lokaliti = no DM dalam DUN; kod geo sebenar diterbitkan daripada banci DUN
      var kd = '13_N.' + dua(x.kod.parlimen), dD = data.demografi && data.demografi.dun && data.demografi.dun[kd];
      var noP = dD ? String(dD.parlimen).replace('P.', '') : null;
      var km = noP ? tiga(noP) + '/' + dua(x.kod.parlimen) + '/' + dua(x.kod.lokaliti) : null;
      if (km && !(data.demografi && data.demografi.dm && data.demografi.dm[km])) { km = null; }
      return { negeri: '13', parlimen: dD ? dD.parlimen : null, dun: dD ? kd : null, dm: km };
    }
    var par = null, dn = null;
    if (x && x.kod && x.kod.parlimen) { par = x.kod.parlimen; dn = x.kod.dun; }
    else {
      var id = typeof x === 'string' ? x : (x && (x.idSheet || x.id)) || '', b = String(id).split('/');
      if (b.length >= 3) { par = b[b.length - 3]; dn = b[b.length - 2]; }
    }
    var lok = null;
    if (par != null && x && x.kod && x.kod.lokaliti != null) { lok = x.kod.lokaliti; }
    else if (par != null && typeof x !== 'object') { var bb = String(x).split('/'); lok = bb[bb.length - 1]; }
    else if (par != null && x && (x.idSheet || x.id)) { var b2 = String(x.idSheet || x.id).split('/'); lok = b2[b2.length - 1]; }
    if (par == null) { return { negeri: null, parlimen: null, dun: null, dm: null }; }
    var kodP = 'P.' + tiga(par), dP = data.demografi && data.demografi.parlimen[kodP];
    var neg = dP ? dP.negeri : (data.meta && data.meta.negeriDariParlimen ? data.meta.negeriDariParlimen[kodP] : null);
    var kodD = neg && dn != null ? neg + '_N.' + dua(dn) : null;
    if (kodD && data.demografi && !data.demografi.dun[kodD]) { kodD = null; }      // cth. Wilayah Persekutuan tiada DUN
    var kodM = lok != null ? tiga(par) + '/' + dua(dn) + '/' + dua(lok) : null;
    if (kodM && !(data.demografi && data.demografi.dm && data.demografi.dm[kodM])) { kodM = null; }   // null jika DM negeri itu belum dimuat
    return { negeri: neg || null, parlimen: dP ? kodP : null, dun: kodD, dm: kodM };
  }

  /**
   * Lampirkan data geo pada data parti (hasil MyPolitikData.loadPartyData) TANPA mengubah
   * medan sedia ada: sifat `geo` ditambah sebagai bukan-enumerable, jadi JSON.stringify,
   * Object.keys dan penyimpanan tidak terkesan. Pulang data yang sama.
   *   negeri.geo, bahagian.geo (parlimen), dun.geo, cawangan.geo (DM, jika dimuatDM)
   */
  function perkaya(partyData, alias) {
    if (!partyData || !data.demografi) { return partyData; }
    function lekat(o, nilai) { if (o && nilai) { Object.defineProperty(o, 'geo', { value: nilai, enumerable: false, configurable: true, writable: true }); } }
    (partyData.bahagian || []).forEach(function (b) {
      var kodP = 'P.' + tiga(b.kod || b.id), dP = data.demografi.parlimen[kodP];
      lekat(b, getDemografi('parlimen', kodP, alias));
      (b.dun || []).forEach(function (d) {
        var kodD = dP ? dP.negeri + '_N.' + dua(d.kod) : null;
        lekat(d, kodD ? getDemografi('dun', kodD, alias) : null);
        (d.cawangan || []).forEach(function (c) {          // Cawangan = Daerah Mengundi (jika dimuatDM)
          var km = tiga(b.kod || b.id) + '/' + dua(d.kod) + '/' + dua(c.kod);
          lekat(c, data.demografi.dm && data.demografi.dm[km] ? getDemografi('dm', km, alias) : null);
        });
      });
    });
    (partyData.negeri || []).forEach(function (n) {
      var b0 = (n.bahagian || [])[0], dP = b0 ? data.demografi.parlimen['P.' + tiga(b0.kod || b0.id)] : null;
      lekat(n, dP ? getDemografi('negeri', dP.negeri, alias) : null);
    });
    return partyData;
  }

  /* ------------------------------------------------------------------------
     3. LALUAN SVG -> POLIGON (Phaser / Canvas)
     ------------------------------------------------------------------------ */
  /** Huraikan "M x y l dx dy ... z" kepada gelang [[{x,y}...], ...]. skala/ofset pilihan. */
  function toPolygons(fitur, o) {
    o = o || {}; var sk = o.skala == null ? 1 : o.skala, ox = o.ofsetX || 0, oy = o.ofsetY || 0, d = typeof fitur === 'string' ? fitur : fitur.d;
    var hasil = [], gel = null, x = 0, y = 0, re = /([Mlz])([^Mlz]*)/g, m;
    while ((m = re.exec(d))) {
      if (m[1] === 'M') { var a = m[2].trim().split(/\s+/); x = +a[0]; y = +a[1]; gel = [{ x: x * sk + ox, y: y * sk + oy }]; hasil.push(gel); }
      else if (m[1] === 'l') {
        var n = m[2].trim().split(/\s+/);
        for (var i = 0; i + 1 < n.length; i += 2) { x += +n[i]; y += +n[i + 1]; gel.push({ x: x * sk + ox, y: y * sk + oy }); }
      }
    }
    return hasil;
  }
  /** Titik tengah (bbox) dalam koordinat peta. */
  function pusat(f) { return { x: (f.bbox[0] + f.bbox[2]) / 2, y: (f.bbox[1] + f.bbox[3]) / 2 }; }

  /* ------------------------------------------------------------------------
     4. PAPARAN SVG INTERAKTIF
     opts: {
       peringkat: 'negeri'|'parlimen'|'dun'  (lalai 'negeri')
       negeri:    kod negeri untuk ditapis/dizum (cth. '10'); lalai semua
       warna:     'pemilih' | 'kesukaran' | 'bumi' | 'kepadatan' | 'tiada' | fungsi(fitur, demografi) -> warna CSS
       fokus:     profil / cawangan / {negeri,parlimen,dun} untuk disorot kawasan pemain
       latar:     true -> mod latar belakang (malap, tidak interaktif, aria-hidden)
       onPilih(fitur, demografi), onHover(fitur, demografi|null)
       alias:     alias medan untuk callback
       kredit:    false untuk sembunyi kredit (TIDAK disyorkan)
     }
     Pulang { setPeringkat, setWarna, zumKe(negeri), pilih(kod), destroy, svg }
     ------------------------------------------------------------------------ */
  var CSS = '.geo{position:relative;width:100%;font:inherit;color:var(--text,#F4F5F7)}' +
    '.geo svg{display:block;width:100%;height:auto;max-height:70vh;background:transparent}' +
    '.geo path{stroke:var(--bg,#0E0F13);stroke-width:.6;vector-effect:non-scaling-stroke;fill-rule:evenodd;transition:fill .15s}' +
    '.geo--aktif path{cursor:pointer}.geo--aktif path:hover,.geo--aktif path:focus-visible{stroke:var(--gold-light,#FFD84D);stroke-width:1.6;outline:none}' +
    '.geo path.is-fokus{stroke:var(--gold,#F2B705);stroke-width:2.2}.geo path.is-pilih{stroke:#fff;stroke-width:2.2}' +
    '.geo--latar{position:absolute;inset:0;opacity:.18;pointer-events:none}.geo--latar svg{height:100%;max-height:none}' +
    '.geo__tip{position:absolute;z-index:5;pointer-events:none;background:var(--bg-elev-3,#262A34);border:1px solid var(--border,#2E333F);border-radius:8px;padding:6px 10px;font-size:.78rem;line-height:1.4;max-width:240px;display:none}' +
    '.geo__bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px;font-size:.8rem}' +
    '.geo__leg{display:flex;gap:4px;align-items:center;font-size:.72rem;opacity:.85;margin-top:6px;flex-wrap:wrap}.geo__leg i{display:inline-block;width:14px;height:10px;border-radius:2px}' +
    '.geo__kredit{margin:6px 0 0;font-size:.68rem;opacity:.65}';
  function suntikCSS(d) { if (d.getElementById('geo-css')) { return; } var s = d.createElement('style'); s.id = 'geo-css'; s.textContent = CSS; d.head.appendChild(s); }

  function lerp(a, b, t) { return Math.round(a + (b - a) * t); }
  function campur(t) {                                         // gelap -> emas
    t = Math.max(0, Math.min(1, t)); var a = [38, 42, 52], b = [242, 183, 5];
    return 'rgb(' + lerp(a[0], b[0], t) + ',' + lerp(a[1], b[1], t) + ',' + lerp(a[2], b[2], t) + ')';
  }
  var KESUKARAN_WARNA = { 1: '#2F9E6B', 2: '#7BB661', 3: '#E0B93A', 4: '#E07B39', 5: '#C8453F' };

  function bina(peringkat, nilaiFn) {                           // fungsi skala warna ikut persentil
    var nilai = getFitur(peringkat).map(function (f) { var d = data.demografi[peringkat][f.id]; return d ? nilaiFn(d) : null; }).filter(function (v) { return v != null; }).sort(function (a, b) { return a - b; });
    return function (v) {
      if (v == null || !nilai.length) { return '#2A2D36'; }
      var lo = 0, hi = nilai.length; while (lo < hi) { var mid = (lo + hi) >> 1; if (nilai[mid] <= v) { lo = mid + 1; } else { hi = mid; } }
      return campur(0.1 + 0.9 * (lo / nilai.length));
    };
  }

  function mount(host, opts) {
    opts = opts || {};
    var d = host.ownerDocument || root.document;
    if (!data.meta || !data.demografi) { throw new Error('Panggil await MyPolitikGeo.muat() dahulu.'); }
    suntikCSS(d);
    var st = { peringkat: opts.peringkat || 'negeri', negeri: opts.negeri || null, warna: opts.warna || 'pemilih', pilih: null };
    if (!data.fitur[st.peringkat]) { throw new Error('Peringkat belum dimuat: ' + st.peringkat); }
    var fokus = opts.fokus ? (opts.fokus.parlimen !== undefined && opts.fokus.dun !== undefined && !opts.fokus.kod ? opts.fokus : kunciDariCawangan(opts.fokus)) : null;

    host.classList.add('geo'); if (opts.latar) { host.classList.add('geo--latar'); } else { host.classList.add('geo--aktif'); }
    host.innerHTML = '';
    var bar = d.createElement('div'); bar.className = 'geo__bar';
    var svg = d.createElementNS(SVGNS, 'svg'); svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    if (opts.latar) { svg.setAttribute('aria-hidden', 'true'); } else { svg.setAttribute('role', 'group'); svg.setAttribute('aria-label', 'Peta sempadan Malaysia'); }
    var tip = d.createElement('div'); tip.className = 'geo__tip'; tip.setAttribute('role', 'tooltip');
    var leg = d.createElement('div'); leg.className = 'geo__leg';
    if (!opts.latar) { host.appendChild(bar); }
    host.appendChild(svg); host.appendChild(tip); if (!opts.latar) { host.appendChild(leg); }
    if (opts.kredit !== false && !opts.latar) { var kr = d.createElement('p'); kr.className = 'geo__kredit'; kr.textContent = KREDIT; host.appendChild(kr); }

    function warnaFn() {
      var p = st.peringkat;
      if (typeof st.warna === 'function') { return function (f, dm) { return st.warna(f, dm); }; }
      if (st.warna === 'kesukaran') { return function (f, dm) { return dm ? KESUKARAN_WARNA[dm.kesukaran] : '#2A2D36'; }; }
      if (st.warna === 'tiada') { return function () { return '#2A2D36'; }; }
      var kunci = { pemilih: 'pemilih', bumi: 'bumi', kepadatan: null }[st.warna] || 'pemilih';
      var sk = bina(p, kunci ? function (x) { return x[kunci]; } : function (x) { return x.luas ? x.penduduk / x.luas : null; });
      return function (f, dm) { return sk(dm ? (kunci ? dm[kunci] : (dm.luas ? dm.penduduk / dm.luas : null)) : null); };
    }
    function legenda() {
      if (opts.latar) { return; }
      if (st.peringkat === 'dm' && st.warna === 'pemilih') { leg.innerHTML = 'Rendah <i style="background:' + campur(.1) + '"></i><i style="background:' + campur(.4) + '"></i><i style="background:' + campur(.7) + '"></i><i style="background:' + campur(1) + '"></i> Tinggi (pemilih sebenar)'; return; }
      if (st.warna === 'kesukaran') { leg.innerHTML = 'Tahap kesukaran: ' + [1, 2, 3, 4, 5].map(function (n) { return '<i style="background:' + KESUKARAN_WARNA[n] + '"></i>' + n; }).join(' '); }
      else if (typeof st.warna === 'function' || st.warna === 'tiada') { leg.innerHTML = ''; }
      else { leg.innerHTML = 'Rendah <i style="background:' + campur(.1) + '"></i><i style="background:' + campur(.4) + '"></i><i style="background:' + campur(.7) + '"></i><i style="background:' + campur(1) + '"></i> Tinggi (' + ({ pemilih: 'anggaran pemilih', bumi: '% Bumiputera', kepadatan: 'kepadatan penduduk' }[st.warna] || st.warna) + ')'; }
    }
    function bboxGabung(fs) {
      var b = [Infinity, Infinity, Infinity * -1, Infinity * -1];
      fs.forEach(function (f) { b[0] = Math.min(b[0], f.bbox[0]); b[1] = Math.min(b[1], f.bbox[1]); b[2] = Math.max(b[2], f.bbox[2]); b[3] = Math.max(b[3], f.bbox[3]); });
      return b;
    }
    function tunjukTip(f, dm, ev) {
      if (!dm) { tip.textContent = f.nama; }
      else {
        tip.innerHTML = '';
        var t = d.createElement('b'); t.textContent = f.nama; tip.appendChild(t);
        [[dm.ANGGARAN === false ? 'Pemilih' : 'Pemilih (anggaran)', dm.JUMLAH_PEMILIH], ['DUN', dm.NAMA_DUN], ['Penduduk', dm.JUMLAH_PENDUDUK], ['Bumiputera', dm.PERATUS_BUMI == null ? null : dm.PERATUS_BUMI + '%'], ['Kesukaran', dm.TAHAP_KESUKARAN == null ? null : dm.TAHAP_KESUKARAN + '/5']].forEach(function (r) {
          if (r[1] == null) { return; } var ln = d.createElement('div'); ln.textContent = r[0] + ': ' + (typeof r[1] === 'number' ? r[1].toLocaleString('ms-MY') : r[1]); tip.appendChild(ln);
        });
      }
      tip.style.display = 'block';
      var hb = host.getBoundingClientRect(), x = (ev && ev.clientX != null ? ev.clientX - hb.left : 20) + 12, y = (ev && ev.clientY != null ? ev.clientY - hb.top : 20) + 12;
      tip.style.left = Math.min(x, hb.width - 180) + 'px'; tip.style.top = y + 'px';
    }

    function lukis() {
      while (svg.firstChild) { svg.removeChild(svg.firstChild); }
      var p = st.peringkat, fs = getFitur(p).filter(function (f) { return !st.negeri || f.negeri === String(st.negeri); });
      var b = fs.length ? bboxGabung(fs) : [0, 0, data.meta.viewBox[2], data.meta.viewBox[3]], pad = Math.max(20, (b[2] - b[0]) * 0.03);
      svg.setAttribute('viewBox', [b[0] - pad, b[1] - pad, b[2] - b[0] + pad * 2, b[3] - b[1] + pad * 2].join(' '));
      var wf = warnaFn();
      fs.forEach(function (f) {
        var dm = getDemografi(p, f.id, opts.alias), el = d.createElementNS(SVGNS, 'path');
        el.setAttribute('d', f.d); el.setAttribute('fill', wf(f, data.demografi[p][f.id] || null)); el.setAttribute('data-kod', f.id);
        if (fokus && ((p === 'negeri' && f.id === fokus.negeri) || (p === 'parlimen' && f.id === fokus.parlimen) || (p === 'dun' && f.id === fokus.dun) || (p === 'dm' && f.id === fokus.dm))) { el.setAttribute('class', 'is-fokus'); }
        if (st.pilih === f.id) { el.setAttribute('class', (el.getAttribute('class') || '') + ' is-pilih'); }
        if (!opts.latar) {
          el.setAttribute('tabindex', fs.length <= 120 ? '0' : '-1'); el.setAttribute('role', 'button'); el.setAttribute('aria-label', f.nama);
          el.addEventListener('mousemove', function (ev) { tunjukTip(f, dm, ev); if (opts.onHover) { opts.onHover(f, dm); } });
          el.addEventListener('mouseleave', function () { tip.style.display = 'none'; if (opts.onHover) { opts.onHover(null, null); } });
          el.addEventListener('focus', function () { tunjukTip(f, dm, null); });
          el.addEventListener('blur', function () { tip.style.display = 'none'; });
          var pilih = function () { st.pilih = f.id; Array.prototype.forEach.call(svg.querySelectorAll('.is-pilih'), function (n) { n.classList.remove('is-pilih'); }); el.classList.add('is-pilih'); if (opts.onPilih) { opts.onPilih(f, dm); } };
          el.addEventListener('click', pilih);
          el.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pilih(); } });
        }
        svg.appendChild(el);
      });
      legenda();
    }

    function bukaBar() {
      if (opts.latar) { return; }
      bar.innerHTML = '';
      function pilihan(label, nilai, semasa, fn) {
        var s = d.createElement('select'); s.setAttribute('aria-label', label);
        nilai.forEach(function (n) { var o = d.createElement('option'); o.value = n[0]; o.textContent = n[1]; if (n[0] === semasa) { o.selected = true; } s.appendChild(o); });
        s.addEventListener('change', function () { fn(s.value); }); bar.appendChild(s);
      }
      pilihan('Peringkat', [['negeri', 'Negeri'], ['parlimen', 'Parlimen / Bahagian'], ['dun', 'DUN'], ['dm', 'Daerah Mengundi / Cawangan']].filter(function (x) { return data.fitur[x[0]]; }), st.peringkat, function (v) { api2.setPeringkat(v); });
      pilihan('Negeri', [['', 'Semua negeri']].concat((data.fitur.negeri || []).map(function (f) { return [f.id, f.nama]; })), st.negeri || '', function (v) { api2.zumKe(v || null); });
      pilihan('Warna', (st.peringkat === 'dm' ? [['pemilih', 'Pemilih'], ['kesukaran', 'Tahap kesukaran']] : [['pemilih', 'Anggaran pemilih'], ['kesukaran', 'Tahap kesukaran'], ['bumi', '% Bumiputera'], ['kepadatan', 'Kepadatan penduduk']]), typeof st.warna === 'string' ? st.warna : 'pemilih', function (v) { api2.setWarna(v); });
    }

    var api2 = {
      svg: svg,
      setPeringkat: function (p) {
        if (!data.fitur[p]) { return false; }
        st.peringkat = p; if ((p === 'dun' || p === 'dm') && !st.negeri && fokus) { st.negeri = fokus.negeri; }
        if (p === 'dm' && (!st.negeri || !data.dmNegeri[st.negeri])) { st.negeri = Object.keys(data.dmNegeri)[0] || null; }
        if (p === 'dm' && st.warna !== 'kesukaran' && typeof st.warna === 'string') { st.warna = 'pemilih'; }
        st.pilih = null; lukis(); bukaBar(); return true; },
      setWarna: function (w) { st.warna = w; lukis(); },
      zumKe: function (negeri) { st.negeri = negeri; if (!negeri && st.peringkat === 'dun') { st.peringkat = 'parlimen'; } lukis(); bukaBar(); },
      pilih: function (kod) { st.pilih = kod; lukis(); },
      state: st,
      destroy: function () { host.innerHTML = ''; host.classList.remove('geo', 'geo--aktif', 'geo--latar'); }
    };
    if (fokus && fokus.negeri && !st.negeri && st.peringkat !== 'negeri') { st.negeri = fokus.negeri; }
    lukis(); bukaBar();
    return api2;
  }

  /* ------------------------------------------------------------------------
     GEOJSON TULEN -> fitur dalaman (v3.1)
     Membolehkan peta membaca fail GeoJSON asal (lon/lat) yang diletakkan dalam data/,
     cth. data/electoral_0_parlimen.geojson, tanpa melalui tools/build-geo.js.
     Medan dikenali (DOSM / kempen-222): code_state, state, code_parlimen, parlimen,
     code_dun, dun, code_state_dun. Gunakan opts.id / opts.nama / opts.negeri untuk fail lain.
     ------------------------------------------------------------------------ */
  var KOS_LAT = Math.cos(4 * Math.PI / 180);
  function unjurLL(lon, lat) { return [(lon - 99.5) * 1000 * KOS_LAT, (7.5 - lat) * 1000]; }
  function buangKod(teks) { return String(teks == null ? '' : teks).replace(/^[PN]\.\d+\s*/, ''); }
  function gelangKeLaluan(r, toleransi, bb) {
    var pts = [], i, p, l;
    for (i = 0; i < r.length; i++) {
      p = unjurLL(r[i][0], r[i][1]); p = [Math.round(p[0]), Math.round(p[1])]; l = pts[pts.length - 1];
      if (!l || Math.abs(p[0] - l[0]) + Math.abs(p[1] - l[1]) >= toleransi) { pts.push(p); }
    }
    if (pts.length > 1 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]) { pts.pop(); }
    if (pts.length < 3) { return ''; }
    var d = 'M' + pts[0][0] + ' ' + pts[0][1] + 'l', rel = [];
    for (i = 0; i < pts.length; i++) {
      bb[0] = Math.min(bb[0], pts[i][0]); bb[1] = Math.min(bb[1], pts[i][1]); bb[2] = Math.max(bb[2], pts[i][0]); bb[3] = Math.max(bb[3], pts[i][1]);
      if (i) { rel.push((pts[i][0] - pts[i - 1][0]) + ' ' + (pts[i][1] - pts[i - 1][1])); }
    }
    return d + rel.join(' ') + 'z';
  }
  /** FeatureCollection -> { peringkat, bil, fitur:[{id,nama,negeri,parlimen?,noDun?,bbox,d}] } */
  function daripadaGeoJSON(fc, peringkat, opts) {
    opts = opts || {};
    if (!fc || fc.type !== 'FeatureCollection' || !Array.isArray(fc.features)) { throw new Error('Bukan FeatureCollection GeoJSON yang sah.'); }
    var tol = opts.toleransi == null ? { negeri: 3, parlimen: 2, dun: 1.5, dm: 1 }[peringkat] || 2 : opts.toleransi;
    var fitur = [];
    fc.features.forEach(function (f, n) {
      var g = f.geometry, pr = f.properties || {};
      if (!g || (g.type !== 'Polygon' && g.type !== 'MultiPolygon')) { return; }
      var polis = g.type === 'Polygon' ? [g.coordinates] : g.coordinates, bb = [Infinity, Infinity, -Infinity, -Infinity], d = '';
      polis.forEach(function (p) { p.forEach(function (r) { d += gelangKeLaluan(r, tol, bb); }); });
      if (!d) { return; }
      var id, nama, neg = pr.code_state != null ? String(pr.code_state) : '', o;
      if (peringkat === 'negeri') { id = pr.code_state != null ? String(pr.code_state) : String(n); nama = pr.state; }
      else if (peringkat === 'parlimen') { id = pr.code_parlimen; nama = buangKod(pr.parlimen); }
      else { id = pr.code_state_dun || (neg + '_' + pr.code_dun); nama = buangKod(pr.dun); }
      if (opts.id) { id = opts.id(pr, f); } if (opts.nama) { nama = opts.nama(pr, f); } if (opts.negeri) { neg = String(opts.negeri(pr, f)); }
      o = { id: String(id), nama: nama || String(id), negeri: neg, bbox: bb, d: d };
      if (peringkat !== 'negeri' && pr.code_parlimen) { o.parlimen = pr.code_parlimen; }
      if (peringkat === 'dun' && pr.code_dun) { o.noDun = pr.code_dun; }
      fitur.push(o);
    });
    return { peringkat: peringkat, bil: fitur.length, fitur: fitur };
  }
  /** Muat fail GeoJSON tulen dan gantikan lapisan peringkat itu. Pulang Promise<api>. */
  function muatGeoJSON(peringkat, url, opts) {
    if (PERINGKAT.indexOf(peringkat) < 0) { return Promise.reject(new Error('Peringkat tidak sah: ' + peringkat)); }
    return root.fetch(url).then(function (r) {
      if (!r.ok) { throw new Error('Gagal memuat ' + url + ' (' + r.status + ')'); }
      return r.json();
    }).then(function (fc) {
      var j = daripadaGeoJSON(fc, peringkat, opts);
      data.fitur[peringkat] = j.fitur; data.indeks[peringkat] = {}; j.fitur.forEach(function (f) { data.indeks[peringkat][f.id] = f; });
      return api;
    });
  }

  var api = {
    CONFIG: CONFIG, KREDIT: KREDIT, PERINGKAT: PERINGKAT,
    muat: muat, muatDM: muatDM, suntik: suntik, suntikDM: suntikDM, getFitur: getFitur, getMeta: getMeta,
    getDemografi: getDemografi, kunciDariCawangan: kunciDariCawangan, perkaya: perkaya,
    toPolygons: toPolygons, pusat: pusat, mount: mount,
    daripadaGeoJSON: daripadaGeoJSON, muatGeoJSON: muatGeoJSON
  };
  return api;
});
