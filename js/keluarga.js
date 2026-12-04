/* ==========================================================================
   Nusa Politik — js/keluarga.js   (v14.18, Dinasti Politik, mockup dipersetujui)
   Keluarga dan Dinasti Politik.
     - Berkahwin (umur 21 hingga 60, 2 AP, RM 30,000, Reputasi +2). Pasangan ialah NPC.
     - Anak: peluang 35% setahun (ibu berumur 45 ke bawah), maksimum 5 anak.
     - Bimbing anak (1 AP, sekali sebulan bagi setiap anak, umur 10+): Minat Politik +5.
     - Daftar sayap (umur 18+, Minat 30+): anak naik jawatan sayap sendiri pada tahun pemilihan parti sahaja (sekali sepenggal; v14.45,
       dahulu setiap Januari)
       (AJK Cawangan, Naib Ketua Cawangan, Ketua Cawangan, AJK Bahagian).
     - Risiko nepotisme: anak naik jawatan ketika anda memegang jawatan Pusat = 30% Reputasi -3.
     - Waris: apabila kerjaya tamat, anak 21+ boleh meneruskan permainan (atau 2 calon dijana jika tiada).
       Warisan separa: parti dan bahagian sama, Reputasi 30 + 25%, dana 25%, jawatan sayap anak sendiri,
       label Anak Tokoh 5 tahun (kekuatan pemilihan cawangan dan bahagian +5; 10% setahun tuduhan nepotisme).
     - Pokok Dinasti: rekod setiap generasi dan Skor Dinasti.
   v14.64 (mockup dipersetujui, "tak puas hati dengan subtab family"): subtab sendiri 👪 Keluarga;
     pasangan berlatar (suri rumah / ahli perniagaan / aktivis NGO / profesional, pilih 1 daripada 2 calon), makan malam & kempen pasangan;
     Keharmonian 0-100 (berkait Stres, skandal, cerai); Masa bersama anak (1 AP sebulan untuk semua anak, pilih fokus) menggantikan Bimbing;
     anak bersifat, Pendidikan, laluan & kerjaya pada umur 23, Kesediaan waris; 8 peristiwa keluarga; belanja rumah tangga ikut gaya hidup;
     anak sebagai Pegawai Khas & sokong kempen anak (risiko nepotisme).
   ANDAIAN: semua angka ialah angka permainan.
   State: p.keluarga = { kaum, pasangan:{nama,j,lahir,tahun}|null, anak:[{id,nama,j,lahir,minat,sayap,sayapTahun,aras,bimbing}], tahunProses }
          p.dinasti  = { nama, generasi:[{gen,nama,j,dari,hingga,jawatan,kerajaan,menang,sebab,umur,skor}], tahunMula, umurMula, anakTokohHingga }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKeluarga = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function Dt() { return modul('MyPolitikData', 'data.js'); }
  function SY() { return modul('MyPolitikSayap', 'sayap.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function HY() { return modul('MyPolitikHayat', 'hayat.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return o === undefined || o === null ? o : JSON.parse(JSON.stringify(o)); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }
  /** Penjana rawak berbenih (calon waris dijana secara deterministik). */
  function benih(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }

  var CONFIG = {
    KAHWIN: { umurMin: 21, umurMaks: 60, ap: 2, myr: 30000, reputasi: 2 },
    ANAK: { peluang: 0.35, maks: 5, ibuMaks: 45 },
    BIMBING: { ap: 1, minat: 5, umurMin: 10 },
    DAFTAR: { umur: 18, minat: 30 },
    NAIK: { asas: 0.25, nepotisme: 0.30, pangkatTinggi: 8, reputasi: -3 },
    WARIS: { umur: 21, reputasiAsas: 30, reputasiKadar: 0.25, danaKadar: 0.25, ipAras: 15, tokohTahun: 5, tokohBonus: 5, tokohNepotisme: 0.10 },
    TAHUN_MULA: 2026,
    /* v14.64 */
    HARMONI: { awal: 70, apHabis: -2, stres: 60, stresTurun: -1, tinggi: 70, pulih: 1, rendah: 30, stresNaik: 3, skandal: 0.10, skandalRep: -4, cerai: 15, ceraiBulan: 3, ceraiRep: -6, ceraiDana: 0.2, selepasCerai: 40, cuti: 15 },
    LATAR: {
      suri: { ikon: '🏠', nama: 'Suri rumah', harmoni: 1, belanja: 0.9 },
      peniaga: { ikon: '💼', nama: 'Ahli perniagaan', myr: 800, sprm: 1 },
      aktivis: { ikon: '🤝', nama: 'Aktivis NGO', akarUmbi: 1, kempen: 5 },
      profesional: { ikon: '🩺', nama: 'Profesional', rep6: 1, stres: -1 }
    },
    MAKAN: { ap: 1, myr: 300, harmoni: 6 },
    KEMPEN_PASANGAN: { mata: 3, vs: 2, harmoni: -5 },
    MASA: { ap: 1, harmoni: 3, minat: 4, didik: 5, umurMin: 6 },
    BELANJA: { asas: 600, pasangan: 200, anak: 250, umurAnak: 23, gaya: { sederhana: 1, selesa: 1.5, mewah: 2.5 }, harmoniGaya: { sederhana: 0, selesa: 1, mewah: 2 }, mewahRep: -1, mewahSprm: 1 },
    PERISTIWA: { setiap: 6, peluang: 0.5, luput: 2, abai: -5 },
    PEGAWAI: { umur: 21, pangkat: 7, gaji: 1500, ap: 1, minat: 2, nepotisme: 0.05, rep: -3 },
    SOKONG: { ap: 2, myr: 3000, peluang: 0.15 },
    SIFAT: ['rajin', 'memberontak', 'influencer', 'peramah'],
    KERJAYA_UMUR: 23, UNI: { umur: 18, didik: 50 }
  };
  /* v14.64: peristiwa keluarga (2 pilihan). syarat: semak(p, k) -> anak sasaran / true / null. */
  var PERISTIWA = [
    { kod: 'sakit', tajuk: '🤒 {anak} demam panas ketika anda sibuk berpolitik', syarat: function (p, k) { return anakUmur(p, k, 0, 11); },
      a: { label: 'Pulang ke rumah', kesan: { ap: -2, harmoni: 8 } }, b: { label: 'Teruskan kerja politik', kesan: { harmoni: -8, stres: 3 } } },
    { kod: 'kahwinAnak', tajuk: '💒 Majlis perkahwinan {anak}', syarat: function (p, k) { return anakUmur(p, k, 24, 99, function (a) { return !a.kahwin; }); },
      a: { label: 'Besar-besaran (jemput semua pemimpin)', kesan: { myr: -25000, reputasi: 2, akarUmbi: 3, sprm: 3, kahwin: true } }, b: { label: 'Sederhana', kesan: { myr: -6000, harmoni: 5, kahwin: true } } },
    { kod: 'tular', tajuk: '📱 {anak} tular di media sosial', syarat: function (p, k) { return anakUmur(p, k, 14, 99, function (a) { return a.sifat === 'influencer' || a.sifat === 'memberontak'; }); },
      a: { label: 'Pertahankan anak', kesan: { harmoni: 5, reputasi: -3 } }, b: { label: 'Minta maaf secara terbuka', kesan: { reputasi: 1, harmoni: -6 } } },
    { kod: 'saham', tajuk: '📈 Pasangan ditawarkan saham syarikat kontraktor kerajaan', syarat: function (p, k) { return !!k.pasangan; },
      a: { label: 'Terima saham', kesan: { myr: 20000, sprm: 12 } }, b: { label: 'Tolak (elak konflik kepentingan)', kesan: { reputasi: 1 } } },
    { kod: 'ibuBapa', tajuk: '🧓 Ibu bapa anda uzur', syarat: function (p) { return umurPemain(p) >= 40; },
      a: { label: 'Jaga sendiri', kesan: { ap: -2, myr: -5000, harmoni: 6, stres: 2 } }, b: { label: 'Upah penjaga', kesan: { myr: -12000 } } },
    { kod: 'rumahTerbuka', tajuk: '🎉 Rumah terbuka {perayaan}', syarat: function () { return true; },
      a: { label: 'Besar-besaran untuk orang ramai', kesan: { myr: -8000, akarUmbi: 4, ip: 5 } }, b: { label: 'Keluarga sahaja', kesan: { harmoni: 5 } } },
    { kod: 'biasiswa', tajuk: '🎓 {anak} ditawarkan biasiswa ke luar negara', syarat: function (p, k) { return anakUmur(p, k, 17, 19, function (a) { return (a.didik || 0) >= 60 && !a.biasiswa; }); },
      a: { label: 'Lepaskan ke luar negara', kesan: { didik: 15, minat: -10, biasiswa: true } }, b: { label: 'Belajar dalam negara', kesan: { didik: 5, minat: 5, biasiswa: true } } },
    { kod: 'ulangTahun', tajuk: '💐 Ulang tahun perkahwinan', syarat: function (p, k) { return !!k.pasangan; },
      a: { label: 'Raikan bersama', kesan: { myr: -3000, harmoni: 10 } }, b: { label: 'Tangguh kerana sibuk', kesan: { harmoni: -10 } } }
  ];
  var PERAYAAN = { melayu: 'Hari Raya', cina: 'Tahun Baru Cina', india: 'Deepavali', dayak: 'Gawai', kdm: 'Kaamatan' };
  var ARAS = [null, 'sayap_ajk_cawangan_', 'sayap_naib_cawangan_', 'sayap_cawangan_', 'sayap_ajk_bahagian_'];

  function umurPemain(p) { var H = HY(); return H && H.umurSemasa ? H.umurSemasa(p) : 30; }
  function jantinaPemain(p) { var j = String((p && p.demografik && p.demografik.jantina) || 'L'); return /^p/i.test(j) ? 'P' : 'L'; }
  function getK(p) {
    var k = p && p.keluarga && typeof p.keluarga === 'object' ? salin(p.keluarga) : {}; k.pasangan = k.pasangan || null; k.anak = Array.isArray(k.anak) ? k.anak : [];
    /* v14.64: medan baharu (simpanan lama dilengkapkan secara berbenih) */
    k.harmoni = isFinite(Number(k.harmoni)) && k.harmoni !== null && k.harmoni !== undefined ? clamp(Math.round(Number(k.harmoni)), 0, 100) : CONFIG.HARMONI.awal;
    k.gaya = CONFIG.BELANJA.gaya[k.gaya] ? k.gaya : 'sederhana';
    if (k.pasangan && !CONFIG.LATAR[k.pasangan.latar]) { var rl = benih('latar|' + k.pasangan.nama), L = Object.keys(CONFIG.LATAR); k.pasangan.latar = L[Math.floor(rl() * L.length)]; }
    k.anak.forEach(function (a) {
      var ra = benih('anak|' + a.id + '|' + a.nama);
      if (CONFIG.SIFAT.indexOf(a.sifat) < 0) { a.sifat = CONFIG.SIFAT[Math.floor(ra() * CONFIG.SIFAT.length)]; }
      if (!isFinite(Number(a.didik)) || a.didik === null || a.didik === undefined) { a.didik = clamp(Math.round(20 + Math.max(0, (parseInt(p && p.tahun, 10) || 0) - a.lahir) * 2.5 + ra() * 20), 0, 90); }
      a.laluan = a.laluan && typeof a.laluan === 'object' ? a.laluan : { perniagaan: 0, masyarakat: 0 };
    });
    return k;
  }
  function getDn(p) { var d = p && p.dinasti && typeof p.dinasti === 'object' ? salin(p.dinasti) : {}; d.generasi = Array.isArray(d.generasi) ? d.generasi : []; return d; }
  function umurAnak(p, a) { return (parseInt(p.tahun, 10) || 0) - a.lahir; }

  /* ---------- Nama keluarga ---------- */
  function kaumKeluarga(p) {
    var n = String(p.nama || '');
    if (/\b(bin|binti|bt|bte)\b/i.test(n)) { return 'melayu'; }
    if (/\ba\/[lp]\b/i.test(n)) { return 'india'; }
    var D = Dt(), w = D && D.KAUM_PARTI ? D.KAUM_PARTI[p.parti] : null, m = null, t = -1;
    if (w) { Object.keys(w).forEach(function (k) { if (w[k] > t) { t = w[k]; m = k; } }); }
    return m || 'melayu';
  }
  function bersih(n) { return String(n || '').replace(/^(Tun|Tan Sri|Puan Sri|Toh Puan|Pehin Sri|(?:Datuk|Dato'?|Datin) (?:Seri Utama|Seri Diraja|Sri Diraja|Seri Panglima|Seri|Sri|Wira|Pahlawan|Indera|Setia|Patinggi|Amar|Paduka)|Datuk|Dato'|Datin Paduka|Datin|Dr\.|Ir\.)\s+/i, '').trim(); }
  function namaDiri(n) { return bersih(n).split(/\s+(bin|binti|bt|bte|a\/l|a\/p)\s+/i)[0]; }
  function namaBapa(p, k) { return jantinaPemain(p) === 'L' ? namaDiri(p.nama) : (k.pasangan ? namaDiri(k.pasangan.nama) : namaDiri(p.nama)); }
  function janaNama(r, j, kaum) { var D = Dt(); try { return D && D.janaNama ? D.janaNama(r, j, null, { etnik: kaum }) : (j === 'L' ? 'Ahmad' : 'Aminah'); } catch (e) { return j === 'L' ? 'Ahmad' : 'Aminah'; } }
  /** Nama anak mengikut adat penamaan keluarga (bin/binti, a/l, nama keluarga Cina). */
  function namaAnak(r, j, p, k) {
    var kaum = k.kaum || kaumKeluarga(p), n = janaNama(r, j, kaum), bapa = namaBapa(p, k);
    if (kaum === 'melayu') { return n.split(/\s+(bin|binti)\s+/)[0] + (j === 'L' ? ' bin ' : ' binti ') + bapa; }
    if (kaum === 'india') { return n.split(/\s+a\/[lp]\s+/)[0] + (j === 'L' ? ' a/l ' : ' a/p ') + bapa.split(/\s+/)[0]; }
    if (kaum === 'cina') { var b = n.split(/\s+/), kel = bapa.split(/\s+/); var ix = b.length > 3 ? 1 : 0; b[ix] = kel[kel.length > 3 ? 1 : 0]; return b.join(' '); }
    return n;
  }
  function namaDinasti(p) {
    var n = namaDiri(p.nama).split(/\s+/), kaum = kaumKeluarga(p);
    return 'Dinasti ' + (kaum === 'cina' ? n[n.length > 3 ? 1 : 0] : n[n.length - 1]);
  }

  /* ---------- Tindakan ---------- */
  function semakKahwin(p) {
    var k = getK(p), u = umurPemain(p), C = CONFIG.KAHWIN, kos = S().kosSebenar ? S().kosSebenar(p, C.myr) : C.myr;
    if (p.tamat) { return { boleh: false, sebab: 'Kerjaya sudah tamat.' }; }
    if (k.pasangan) { return { boleh: false, sebab: 'Anda sudah berkahwin.' }; }
    if (u < C.umurMin || u > C.umurMaks) { return { boleh: false, sebab: 'Umur mesti ' + C.umurMin + ' hingga ' + C.umurMaks + ' tahun.' }; }
    if ((Number(p.ap) || 0) < C.ap) { return { boleh: false, sebab: 'AP tidak mencukupi.' }; }
    if ((Number(p.myr) || 0) < kos) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, kos: kos };
  }
  /** v14.64: dua calon pasangan (berbenih ikut bulan semasa) dengan latar berbeza. */
  function calonPasangan(p) {
    var r = benih('calon|' + p.id + '|' + p.nama + '|' + p.tahun + '|' + p.bulan), jp = jantinaPemain(p), js = jp === 'L' ? 'P' : 'L', u = umurPemain(p), kaum = (getK(p).kaum) || kaumKeluarga(p);
    var L = Object.keys(CONFIG.LATAR), i1 = Math.floor(r() * L.length), i2 = (i1 + 1 + Math.floor(r() * (L.length - 1))) % L.length;
    return [i1, i2].map(function (i) { var beza = Math.floor(r() * 5); return { nama: janaNama(r, js, kaum), j: js, umur: jp === 'L' ? u - beza : u + beza, latar: L[i] }; });
  }
  function kahwin(o) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var s = semakKahwin(p); if (!s.boleh) { return { ok: false, ralat: s.sebab }; }
    var k = getK(p), c = calonPasangan(p)[o && o.pilih === 1 ? 1 : 0];
    k.kaum = k.kaum || kaumKeluarga(p);
    k.pasangan = { nama: c.nama, j: c.j, lahir: p.tahun - c.umur, tahun: p.tahun, latar: c.latar }; k.harmoni = CONFIG.HARMONI.awal;
    k.tahunProses = p.tahun;
    var h = Sv.applyEffects({ ap: -CONFIG.KAHWIN.ap, myr: -s.kos, reputasi: CONFIG.KAHWIN.reputasi }, { kiraTindakan: true, patch: { keluarga: k }, log: { tindakan: 'kahwin', nama: 'Berkahwin dengan ' + k.pasangan.nama, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Tahniah! Anda berkahwin dengan ' + k.pasangan.nama + '. Reputasi +' + CONFIG.KAHWIN.reputasi + '.' } : { ok: false, ralat: h.ralat };
  }
  function cariAnak(k, id) { return k.anak.filter(function (a) { return a.id === id; })[0] || null; }
  function bimbing(id) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p || p.tamat) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var k = getK(p), a = cariAnak(k, id); if (!a) { return { ok: false, ralat: 'Anak tidak dijumpai.' }; }
    if (umurAnak(p, a) < CONFIG.BIMBING.umurMin) { return { ok: false, ralat: 'Anak masih terlalu kecil.' }; }
    if (a.bimbing === idx(p)) { return { ok: false, ralat: 'Sudah dibimbing bulan ini.' }; }
    if (a.minat >= 100) { return { ok: false, ralat: 'Minat politik sudah penuh.' }; }
    if ((Number(p.ap) || 0) < CONFIG.BIMBING.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    a.bimbing = idx(p); a.minat = clamp(a.minat + CONFIG.BIMBING.minat, 0, 100);
    var h = Sv.applyEffects({ ap: -CONFIG.BIMBING.ap }, { kiraTindakan: true, patch: { keluarga: k }, log: { tindakan: 'bimbing_anak', nama: 'Membimbing ' + a.nama, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Anda membawa ' + a.nama + ' ke program parti. Minat politik +' + CONFIG.BIMBING.minat + '.' } : { ok: false, ralat: h.ralat };
  }
  function sayapAnak(p, a, umur) { var Y = SY(); return Y && Y.cadangan ? Y.cadangan(a.j, umur, p.parti) : 'utama'; }
  function daftar(id) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p || p.tamat) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var k = getK(p), a = cariAnak(k, id); if (!a) { return { ok: false, ralat: 'Anak tidak dijumpai.' }; }
    if (a.sayap) { return { ok: false, ralat: 'Sudah menjadi ahli parti.' }; }
    if (umurAnak(p, a) < CONFIG.DAFTAR.umur) { return { ok: false, ralat: 'Umur minimum ' + CONFIG.DAFTAR.umur + ' tahun.' }; }
    if (a.minat < CONFIG.DAFTAR.minat) { return { ok: false, ralat: 'Minat politik perlu ' + CONFIG.DAFTAR.minat + ' ke atas. Bimbing anak dahulu.' }; }
    a.sayap = sayapAnak(p, a, umurAnak(p, a)); a.sayapTahun = p.tahun; a.aras = 0;
    var nm = labelSayap(a.sayap, p.parti);
    var h = Sv.applyEffects({}, { kiraTindakan: true, patch: { keluarga: k }, log: { tindakan: 'daftar_anak', nama: a.nama + ' menyertai ' + nm, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: a.nama + ' kini ahli ' + nm + '.' } : { ok: false, ralat: h.ralat };
  }
  function labelSayap(s, parti) { var Y = SY(), i = Y && Y.INFO ? Y.INFO[s] : null; return s === 'utama' || !i ? (parti || 'parti') : i.nama + ' ' + (parti || ''); }
  function jawatanAras(a) { var J0 = J(), kod = a && a.aras && a.sayap && a.sayap !== 'utama' ? ARAS[a.aras] + a.sayap : null, d = kod && J0 && J0.cariDef ? J0.cariDef(kod) : null; return d; }

  /* ---------- Bulanan (calendar.js): proses tahunan pada Januari ---------- */
  /** v14.45: anak hanya boleh naik jawatan pada tahun pemilihan parti (ikut kitaran parti pemain, cth. 3 tahun). */
  function E() { return modul('MyPolitikElection', 'election.js'); }
  function tahunPemilihan(p) { var e = E(); try { if (e && e.adalahTahunPemilihan) { return !!e.adalahTahunPemilihan(p.tahun); } } catch (x) { /* tiada */ } return ((parseInt(p.tahun, 10) || 0) - CONFIG.TAHUN_MULA) % 3 === 0; }
  function pemilihanSeterusnya(p) { var e = E(), t = parseInt(p.tahun, 10) || CONFIG.TAHUN_MULA; try { if (e && e.tahunPemilihanSeterusnya) { var n = e.tahunPemilihanSeterusnya(parseInt(p.bulan, 10) > 1 ? t + 1 : t); return typeof n === 'object' ? (n.tahun || n) : n; } } catch (x) { /* tiada */ } return t; }
  function pangkatPemain(p) { var J0 = J(); return J0 && J0.pangkatTertinggi ? (Number(J0.pangkatTertinggi(p)) || 0) : 0; }
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [], r = rng(o);
    if (!p || p.tamat || (!p.keluarga && !p.dinasti)) { return { peristiwa: ev }; }
    var k = getK(p), dn = getDn(p), kesan = {}, ubah = false;
    if (p.keluarga && berkeluarga(k) && k.bulanProses !== idx(p)) { k.bulanProses = idx(p); bulanan(p, k, kesan, ev, r, o || {}); ubah = true; }   // v14.64: Keharmonian, belanja, latar, peristiwa, Pegawai Khas
    if (p.keluarga && k.tahunProses !== p.tahun && parseInt(p.bulan, 10) === 1) {
      k.tahunProses = p.tahun; ubah = true;
      var ibu = k.pasangan ? (jantinaPemain(p) === 'P' ? umurPemain(p) : p.tahun - k.pasangan.lahir) : 99;
      if (k.pasangan && k.anak.length < CONFIG.ANAK.maks && ibu <= CONFIG.ANAK.ibuMaks && r() < CONFIG.ANAK.peluang) {
        var j = r() < 0.5 ? 'L' : 'P', a = { id: 'a' + p.tahun + k.anak.length, nama: namaAnak(r, j, p, k), j: j, lahir: p.tahun, minat: 10 + Math.floor(r() * 21), sayap: null, aras: 0, bimbing: 0, sifat: CONFIG.SIFAT[Math.floor(r() * CONFIG.SIFAT.length)], didik: 10, laluan: { perniagaan: 0, masyarakat: 0 } };
        k.anak.push(a); ev.push({ jenis: 'keluarga', mesej: '👶 Tahniah! Anak ' + (j === 'L' ? 'lelaki' : 'perempuan') + ' anda, ' + a.nama + ', dilahirkan.' });
      }
      var tinggi = pangkatPemain(p) >= CONFIG.NAIK.pangkatTinggi, pemilihan = tahunPemilihan(p);
      k.anak.forEach(function (a) {
        if (!a.sayap) { return; }
        a.minat = clamp(a.minat + (pangkatPemain(p) >= 5 ? 2 : 1), 0, 100);
        if (!pemilihan || a.sayap === 'utama' || a.aras >= ARAS.length - 1 || p.tahun <= a.sayapTahun) { return; }   // v14.45: sekali sepenggal
        var pel = CONFIG.NAIK.asas + a.minat / 200 + ((Number(p.reputasi) || 50) - 50) / 200 + (a.sokong ? CONFIG.SOKONG.peluang : 0), dsk = !!a.sokong; a.sokong = false;   // v14.64: sokong kempen anak
        if (r() < pel) {
          a.aras += 1; var d = jawatanAras(a);
          ev.push({ jenis: 'keluarga', mesej: a.nama + ' dipilih sebagai ' + (d ? d.jawatan : 'pemimpin sayap') + '.' });
          if ((tinggi || dsk) && r() < CONFIG.NAIK.nepotisme * (tinggi && dsk ? 2 : 1)) { kesan.reputasi = (kesan.reputasi || 0) + CONFIG.NAIK.reputasi; ev.push({ jenis: 'keluarga', mesej: '⚠️ Tuduhan nepotisme: pengkritik mendakwa ' + a.nama + ' naik kerana pengaruh anda. Reputasi ' + CONFIG.NAIK.reputasi + '.' }); }
        }
      });
      tahunanAnak(p, k, kesan, ev);   // v14.64: Pendidikan, universiti, kerjaya umur 23
    }
    if (p.dinasti && dn.anakTokohHingga && p.tahun <= dn.anakTokohHingga && parseInt(p.bulan, 10) === 1 && dn.tahunNepotisme !== p.tahun) {
      dn.tahunNepotisme = p.tahun; ubah = true;
      if (r() < CONFIG.WARIS.tokohNepotisme) { kesan.reputasi = (kesan.reputasi || 0) + CONFIG.NAIK.reputasi; ev.push({ jenis: 'keluarga', mesej: '⚠️ Tuduhan nepotisme: lawan politik mempersoalkan status anda sebagai anak tokoh. Reputasi ' + CONFIG.NAIK.reputasi + '.' }); }
    }
    if (ubah) {
      var patch = {}, lain = { stres: kesan.stres || 0, sprm: kesan.sprm || 0, sprmSebab: kesan.sprmSebab }; delete kesan.stres; delete kesan.sprm; delete kesan.sprmSebab;
      if (p.keluarga) { patch.keluarga = k; } if (p.dinasti) { patch.dinasti = dn; }
      if (kesan.myr < 0) { kesan.myr = -Math.min(-kesan.myr, Math.max(0, (Number(p.myr) || 0) + (kesan.myr > 0 ? kesan.myr : 0))); }   // belanja tidak menjadikan dana negatif
      Sv.applyEffects(kesan, { kiraTindakan: false, pindahan: true, patch: patch, log: kesan.myr ? { tindakan: 'keluarga_bulan', nama: 'Rumah tangga', peringkat: 'bulan' } : undefined });
      kesanLain(lain);
    }
    return { peristiwa: ev };
  }

  /* ---------- v14.64: Keharmonian, pasangan, anak, peristiwa, rumah tangga ---------- */
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function STR() { return modul('MyPolitikStres', 'stress.js'); }
  function SPRM() { return modul('MyPolitikSPRM', 'sprm.js'); }
  function berkeluarga(k) { return !!(k.pasangan || k.anak.length); }
  function kerajaan(p) { try { var K = KB(), x = K && K.getKabinet ? K.getKabinet(p) : null; return !!(x && x.hasGovernmentRole); } catch (e) { return false; } }
  function anakUmur(p, k, a0, a1, f) { var c = k.anak.filter(function (a) { var u = umurAnak(p, a); return u >= a0 && u <= a1 && (!f || f(a)); }); return c.length ? c[0] : null; }
  /** Kesan sampingan (stres, SPRM) di luar applyEffects. */
  function kesanLain(l) {
    if (l.stres) { var T = STR(); if (T && T.laras) { T.laras({ stress: l.stres }); } }
    if (l.sprm) { var X = SPRM(); if (X && X.tambah) { X.tambah(l.sprm, 'konflik', l.sprmSebab || 'Keluarga'); } }
  }
  /** Belanja rumah tangga sebulan (positif = kos). */
  function belanja(p, k) {
    k = k || getK(p); if (!berkeluarga(k)) { return { jumlah: 0, butiran: [] }; }
    var B = CONFIG.BELANJA, bawah = k.anak.filter(function (a) { return umurAnak(p, a) < B.umurAnak; }).length, g = B.gaya[k.gaya];
    var asas = B.asas + (k.pasangan ? B.pasangan : 0) + bawah * B.anak, faktor = g * (k.pasangan && k.pasangan.latar === 'suri' ? CONFIG.LATAR.suri.belanja : 1);
    var pegawai = k.anak.filter(function (a) { return a.pegawai; }).length * CONFIG.PEGAWAI.gaji;
    return { jumlah: Math.round(asas * faktor) + pegawai, rumah: Math.round(asas * faktor), pegawai: pegawai, bawah: bawah, gaya: k.gaya, faktor: faktor,
      butiran: [{ nama: 'Asas isi rumah', jumlah: B.asas }].concat(k.pasangan ? [{ nama: 'Pasangan', jumlah: B.pasangan }] : []).concat(bawah ? [{ nama: 'Anak bawah ' + B.umurAnak, jumlah: bawah * B.anak, bil: bawah }] : []) };
  }
  /** Pendapatan pasangan (latar Ahli perniagaan). */
  function pendapatanPasangan(p, k) { k = k || getK(p); var L = k.pasangan && CONFIG.LATAR[k.pasangan.latar]; return L && L.myr ? L.myr : 0; }
  function tambahH(k, n) { k.harmoni = clamp(k.harmoni + n, 0, 100); }
  function bulanan(p, k, kesan, ev, r, o) {
    var H = CONFIG.HARMONI, B = CONFIG.BELANJA, bln = parseInt(p.bulan, 10) || 1, st = Number(p.stress) || 0, L = k.pasangan && CONFIG.LATAR[k.pasangan.latar];
    kesan.myr = (kesan.myr || 0) - belanja(p, k).jumlah + pendapatanPasangan(p, k);
    // Keharmonian
    if (o.apAkhir === 0) { tambahH(k, H.apHabis); }
    if (st >= H.stres) { tambahH(k, H.stresTurun); }
    tambahH(k, B.harmoniGaya[k.gaya] + (L && L.harmoni ? L.harmoni : 0));
    if (k.harmoni >= H.tinggi) { kesan.stres = (kesan.stres || 0) - H.pulih; }
    if (k.harmoni < H.rendah) {
      kesan.stres = (kesan.stres || 0) + H.stresNaik;
      if (r() < H.skandal) { kesan.reputasi = (kesan.reputasi || 0) + H.skandalRep; ev.push({ jenis: 'keluarga', mesej: '💔 Skandal rumah tangga anda menjadi bualan media. Reputasi ' + H.skandalRep + '.' }); }
    }
    k.rendahBulan = k.harmoni < H.cerai ? (k.rendahBulan || 0) + 1 : 0;
    if (k.pasangan && k.rendahBulan >= H.ceraiBulan) {
      var nm = k.pasangan.nama; k.bekas = (k.bekas || []).concat([{ nama: nm, tahun: p.tahun }]); k.pasangan = null; k.rendahBulan = 0; k.harmoni = H.selepasCerai;
      kesan.reputasi = (kesan.reputasi || 0) + H.ceraiRep; kesan.myr -= Math.round(Math.max(0, Number(p.myr) || 0) * H.ceraiDana);
      ev.push({ jenis: 'keluarga', mesej: '💔 ' + nm + ' memfailkan perceraian. Reputasi ' + H.ceraiRep + ', Dana −' + Math.round(H.ceraiDana * 100) + '%.' });
    }
    // latar pasangan
    var kj = kerajaan(p);
    if (L && L.sprm && kj) { kesan.sprm = (kesan.sprm || 0) + L.sprm; kesan.sprmSebab = 'Perniagaan pasangan'; }
    if (L && L.akarUmbi) { kesan.kesetiaan = Object.assign({}, kesan.kesetiaan || {}); kesan.kesetiaan.akarUmbi = (kesan.kesetiaan.akarUmbi || 0) + L.akarUmbi; }
    if (L && L.rep6 && (bln === 1 || bln === 7)) { kesan.reputasi = (kesan.reputasi || 0) + L.rep6; }
    if (L && L.stres) { kesan.stres = (kesan.stres || 0) + L.stres; }
    // gaya hidup mewah
    if (k.gaya === 'mewah') { if (bln % 3 === 0) { kesan.reputasi = (kesan.reputasi || 0) + B.mewahRep; } if (kj) { kesan.sprm = (kesan.sprm || 0) + B.mewahSprm; kesan.sprmSebab = 'Gaya hidup mewah'; } }
    // Pegawai Khas
    k.anak.forEach(function (a) {
      if (!a.pegawai) { return; }
      if (!bolehPegawaiAsas(p)) { a.pegawai = false; ev.push({ jenis: 'keluarga', mesej: a.nama + ' tamat berkhidmat sebagai Pegawai Khas kerana anda tidak lagi memegang jawatan yang layak.' }); return; }
      kesan.ap = (kesan.ap || 0) + CONFIG.PEGAWAI.ap; a.minat = clamp(a.minat + CONFIG.PEGAWAI.minat, 0, 100);
      if (r() < CONFIG.PEGAWAI.nepotisme) { kesan.reputasi = (kesan.reputasi || 0) + CONFIG.PEGAWAI.rep; ev.push({ jenis: 'keluarga', mesej: '⚠️ Tuduhan nepotisme: ' + a.nama + ' dilantik sebagai Pegawai Khas anda. Reputasi ' + CONFIG.PEGAWAI.rep + '.' }); }
    });
    // peristiwa
    var P = CONFIG.PERISTIWA, now = idx(p);
    if (k.peristiwa && now - k.peristiwa.mula >= P.luput) { tambahH(k, P.abai); ev.push({ jenis: 'keluarga', mesej: 'Peristiwa keluarga tidak dijawab. Keharmonian ' + P.abai + '.' }); k.peristiwa = null; }
    if (!k.peristiwa && now - (k.peristiwaAkhir || 0) >= P.setiap && r() < P.peluang) {
      var calon = PERISTIWA.map(function (e) { return { e: e, s: e.syarat(p, k) }; }).filter(function (x) { return !!x.s; });
      if (calon.length) {
        var c = calon[Math.floor(r() * calon.length)]; k.peristiwa = { kod: c.e.kod, mula: now, anak: c.s && c.s.id ? c.s.id : null }; k.peristiwaAkhir = now;
        ev.push({ jenis: 'keluarga', mesej: '📌 Peristiwa keluarga: ' + tajukPeristiwa(p, k) + '. Jawab di tab Profil › Keluarga.' });
      }
    }
  }
  function tahunanAnak(p, k, kesan, ev) {
    k.anak.forEach(function (a) {
      var u = umurAnak(p, a);
      if (u >= 6 && u < CONFIG.KERJAYA_UMUR) { a.didik = clamp((a.didik || 0) + 3 + (a.sifat === 'rajin' ? 3 : 0), 0, 100); }
      if (a.sifat === 'peramah' && u >= 10) { a.minat = clamp(a.minat + 1, 0, 100); }
      if (u === CONFIG.UNI.umur && !a.tahap) { a.tahap = a.didik >= CONFIG.UNI.didik ? 'universiti' : 'kerja'; ev.push({ jenis: 'keluarga', mesej: a.tahap === 'universiti' ? '🎓 ' + a.nama + ' melanjutkan pelajaran ke universiti.' : a.nama + ' mula bekerja selepas tamat sekolah.' }); }
      if (u >= CONFIG.KERJAYA_UMUR && !a.kerjaya) {
        var L = a.laluan || {}, kj = a.sayap || a.minat >= 60 ? 'politik' : (L.perniagaan > L.masyarakat ? 'peniaga' : L.masyarakat > L.perniagaan ? 'aktivis' : (a.tahap === 'universiti' ? 'profesional' : 'peniaga'));
        if (kj === 'peniaga' && !L.perniagaan && a.tahap === 'universiti' && a.didik >= 70) { kj = 'profesional'; }
        a.kerjaya = kj;
        if (kj === 'profesional') { kesan.reputasi = (kesan.reputasi || 0) + 1; }
        if (kj === 'aktivis') { kesan.kesetiaan = Object.assign({}, kesan.kesetiaan || {}); kesan.kesetiaan.akarUmbi = (kesan.kesetiaan.akarUmbi || 0) + 3; }
        if (kj === 'peniaga') { kesan.myr = (kesan.myr || 0) + 5000; }
        ev.push({ jenis: 'keluarga', mesej: a.nama + ' memilih kerjaya ' + NAMA_KERJAYA[kj] + '.' });
      }
    });
  }
  var NAMA_KERJAYA = { politik: 'politik', profesional: 'profesional', peniaga: 'peniaga', aktivis: 'aktivis' };
  function tajukPeristiwa(p, k) {
    var e = k.peristiwa && PERISTIWA.filter(function (x) { return x.kod === k.peristiwa.kod; })[0]; if (!e) { return ''; }
    var a = k.peristiwa.anak ? cariAnak(k, k.peristiwa.anak) : null;
    return e.tajuk.replace('{anak}', a ? namaDiri(a.nama) : '').replace('{perayaan}', PERAYAAN[k.kaum || kaumKeluarga(p)] || 'Hari Raya');
  }

  /* Tindakan v14.64 */
  function mula() { var Sv = S(), p = Sv && Sv.loadPlayer(); return p && !p.tamat ? { Sv: Sv, p: p, k: getK(p) } : null; }
  function simpanK(x, kesan, log) { var h = x.Sv.applyEffects(kesan || {}, { kiraTindakan: !!log, patch: { keluarga: x.k }, log: log }); return h; }
  function semakMakan(p, k) {
    if (!k.pasangan) { return 'Belum berkahwin.'; }
    if (k.makanBulan === idx(p)) { return 'Sudah dilaksanakan bulan ini.'; }
    if ((Number(p.ap) || 0) < CONFIG.MAKAN.ap) { return 'AP tidak mencukupi.'; }
    if (!S().cukupDana(p, CONFIG.MAKAN.myr)) { return 'Dana tidak mencukupi.'; }
    return null;
  }
  function makanMalam() {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var e = semakMakan(x.p, x.k); if (e) { return { ok: false, ralat: e }; }
    x.k.makanBulan = idx(x.p); tambahH(x.k, CONFIG.MAKAN.harmoni);
    var h = simpanK(x, { ap: -CONFIG.MAKAN.ap, myr: -CONFIG.MAKAN.myr }, { tindakan: 'makan_malam', nama: 'Makan malam bersama pasangan', peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: 'Makan malam bersama ' + x.k.pasangan.nama + '. Keharmonian +' + CONFIG.MAKAN.harmoni + '.' } : { ok: false, ralat: h.ralat };
  }
  /** Musim kempen semasa: { jenis: 'pemilihan'|'pru', kunci } atau null. */
  function musimKempen(p) {
    var a = p.pru && p.pru.aktif; if (a && a.fasa === 'kempen') { return { jenis: 'pru', kunci: 'pru' + (a.mula || a.id || p.tahun) }; }
    var e = E(); try { if (e && e.adalahTahunPemilihan && e.adalahTahunPemilihan(p.tahun)) { return { jenis: 'pemilihan', kunci: 'pil' + p.tahun }; } } catch (x) { /* tiada */ }
    return null;
  }
  function semakKempenPasangan(p, k) {
    if (!k.pasangan) { return 'Belum berkahwin.'; }
    var m = musimKempen(p); if (!m) { return 'Hanya semasa musim pemilihan parti atau kempen PRU.'; }
    if (k.kempenPasangan === m.kunci) { return 'Pasangan sudah berkempen musim ini.'; }
    return null;
  }
  function kempenPasangan() {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var e = semakKempenPasangan(x.p, x.k); if (e) { return { ok: false, ralat: e }; }
    var m = musimKempen(x.p), C = CONFIG.KEMPEN_PASANGAN, akt = x.k.pasangan.latar === 'aktivis', patch = { keluarga: x.k }, nilai;
    x.k.kempenPasangan = m.kunci; tambahH(x.k, C.harmoni);
    if (m.jenis === 'pru') { var pru = salin(x.p.pru); nilai = C.vs + (akt ? 1 : 0); pru.aktif.voterSupport = clamp((Number(pru.aktif.voterSupport) || 0) + nilai, 0, 100); patch.pru = pru; }
    else { var st = E().getKeadaanPemilihan(x.p); nilai = akt ? CONFIG.LATAR.aktivis.kempen : C.mata; st.kempen.mata = clamp(st.kempen.mata + nilai, 0, 100); patch.pemilihan = st; }
    var h = x.Sv.applyEffects({}, { kiraTindakan: true, patch: patch, log: { tindakan: 'kempen_pasangan', nama: 'Pasangan turun berkempen', peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: x.k.pasangan.nama + ' turun berkempen: ' + (m.jenis === 'pru' ? 'sokongan pengundi +' + nilai + '%' : '+' + nilai + ' mata kempen') + '. Keharmonian ' + C.harmoni + '.' } : { ok: false, ralat: h.ralat };
  }
  function semakMasa(p, k) {
    if (!k.anak.some(function (a) { return umurAnak(p, a) >= CONFIG.MASA.umurMin; })) { return 'Tiada anak berumur ' + CONFIG.MASA.umurMin + ' tahun ke atas.'; }
    if (k.masaBulan === idx(p)) { return 'Sudah dilaksanakan bulan ini.'; }
    if ((Number(p.ap) || 0) < CONFIG.MASA.ap) { return 'AP tidak mencukupi.'; }
    return null;
  }
  var FOKUS = ['politik', 'pelajaran', 'perniagaan', 'masyarakat'];
  function masaAnak(fokus) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    if (FOKUS.indexOf(fokus) < 0) { return { ok: false, ralat: 'Fokus tidak sah.' }; }
    var e = semakMasa(x.p, x.k); if (e) { return { ok: false, ralat: e }; }
    var M = CONFIG.MASA, n = 0; x.k.masaBulan = idx(x.p); x.k.masaFokus = fokus; tambahH(x.k, M.harmoni);
    x.k.anak.forEach(function (a) {
      var u = umurAnak(x.p, a); if (u < M.umurMin) { return; }
      if (fokus === 'politik' && u >= CONFIG.BIMBING.umurMin) { a.minat = clamp(a.minat + M.minat, 0, 100); n++; }
      if (fokus === 'pelajaran' && u < CONFIG.KERJAYA_UMUR) { a.didik = clamp((a.didik || 0) + M.didik, 0, 100); n++; }
      if (fokus === 'perniagaan' && u >= 12 && !a.kerjaya) { a.laluan.perniagaan += 1; n++; }
      if (fokus === 'masyarakat' && u >= 12 && !a.kerjaya) { a.laluan.masyarakat += 1; n++; }
    });
    var h = simpanK(x, { ap: -M.ap }, { tindakan: 'masa_anak', nama: 'Masa bersama anak', peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: 'Masa bersama anak (' + LABEL_FOKUS[fokus] + '): ' + n + ' anak terkesan. Keharmonian +' + M.harmoni + '.' } : { ok: false, ralat: h.ralat };
  }
  var LABEL_FOKUS = { politik: 'Politik', pelajaran: 'Pelajaran', perniagaan: 'Perniagaan', masyarakat: 'Masyarakat' };
  function setGaya(g) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    if (!CONFIG.BELANJA.gaya[g]) { return { ok: false, ralat: 'Gaya hidup tidak sah.' }; }
    x.k.gaya = g; var h = simpanK(x, {}); return h.ok ? { ok: true, mesej: 'Gaya hidup kini ' + LABEL_GAYA[g] + '.' } : { ok: false, ralat: h.ralat };
  }
  var LABEL_GAYA = { sederhana: 'Sederhana', selesa: 'Selesa', mewah: 'Mewah' };
  function bolehPegawaiAsas(p) { return kerajaan(p) || pangkatPemain(p) >= CONFIG.PEGAWAI.pangkat; }
  function semakPegawai(p, k, a) {
    if (!a) { return 'Anak tidak dijumpai.'; }
    if (a.pegawai) { return 'Sudah menjadi Pegawai Khas.'; }
    if (umurAnak(p, a) < CONFIG.PEGAWAI.umur) { return 'Umur minimum ' + CONFIG.PEGAWAI.umur + ' tahun.'; }
    if (!bolehPegawaiAsas(p)) { return 'Perlu jawatan kerajaan atau Ketua Bahagian ke atas.'; }
    if (k.anak.some(function (x) { return x.pegawai; })) { return 'Hanya seorang anak boleh menjadi Pegawai Khas.'; }
    return null;
  }
  function lantikPegawai(id) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var a = cariAnak(x.k, id), e = semakPegawai(x.p, x.k, a); if (e) { return { ok: false, ralat: e }; }
    a.pegawai = true; var h = simpanK(x, {}, { tindakan: 'pegawai_khas', nama: 'Melantik ' + a.nama + ' sebagai Pegawai Khas', peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: a.nama + ' dilantik sebagai Pegawai Khas: AP +' + CONFIG.PEGAWAI.ap + ' sebulan, gaji RM ' + CONFIG.PEGAWAI.gaji.toLocaleString('en') + ' sebulan.' } : { ok: false, ralat: h.ralat };
  }
  function berhentiPegawai(id) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var a = cariAnak(x.k, id); if (!a || !a.pegawai) { return { ok: false, ralat: 'Bukan Pegawai Khas.' }; }
    a.pegawai = false; var h = simpanK(x, {}); return h.ok ? { ok: true, mesej: a.nama + ' tamat berkhidmat sebagai Pegawai Khas.' } : { ok: false, ralat: h.ralat };
  }
  function semakSokong(p, k, a) {
    if (!a || !a.sayap || a.sayap === 'utama') { return 'Anak perlu ahli sayap parti.'; }
    if (a.aras >= ARAS.length - 1) { return 'Sudah di jawatan sayap tertinggi.'; }
    if (a.sokong) { return 'Sokongan sudah diberi untuk pemilihan seterusnya.'; }
    if ((Number(p.ap) || 0) < CONFIG.SOKONG.ap) { return 'AP tidak mencukupi.'; }
    if (!S().cukupDana(p, CONFIG.SOKONG.myr)) { return 'Dana tidak mencukupi.'; }
    return null;
  }
  function sokongAnak(id) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var a = cariAnak(x.k, id), e = semakSokong(x.p, x.k, a); if (e) { return { ok: false, ralat: e }; }
    a.sokong = true; var h = simpanK(x, { ap: -CONFIG.SOKONG.ap, myr: -CONFIG.SOKONG.myr }, { tindakan: 'sokong_anak', nama: 'Menyokong kempen ' + a.nama, peringkat: 'ahli' });
    return h.ok ? { ok: true, mesej: 'Anda akan berkempen untuk ' + a.nama + ' pada pemilihan seterusnya: peluang naik +' + Math.round(CONFIG.SOKONG.peluang * 100) + '%, risiko nepotisme lebih tinggi.' } : { ok: false, ralat: h.ralat };
  }
  function semakPeristiwa(p, k, pil) {
    var e = k.peristiwa && PERISTIWA.filter(function (z) { return z.kod === k.peristiwa.kod; })[0]; if (!e) { return 'Tiada peristiwa.'; }
    var c = e[pil]; if (!c) { return 'Pilihan tidak sah.'; }
    if (c.kesan.ap && (Number(p.ap) || 0) < -c.kesan.ap) { return 'AP tidak mencukupi.'; }
    if (c.kesan.myr < 0 && !S().cukupDana(p, -c.kesan.myr)) { return 'Dana tidak mencukupi.'; }
    return null;
  }
  function jawabPeristiwa(pil) {
    var x = mula(); if (!x) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var er = semakPeristiwa(x.p, x.k, pil); if (er) { return { ok: false, ralat: er }; }
    var e = PERISTIWA.filter(function (z) { return z.kod === x.k.peristiwa.kod; })[0], c = e[pil].kesan, a = x.k.peristiwa.anak ? cariAnak(x.k, x.k.peristiwa.anak) : null;
    var kesan = {}; if (c.ap) { kesan.ap = c.ap; } if (c.myr) { kesan.myr = c.myr; } if (c.reputasi) { kesan.reputasi = c.reputasi; } if (c.ip) { kesan.ip = c.ip; } if (c.akarUmbi) { kesan.kesetiaan = { akarUmbi: c.akarUmbi }; }
    if (c.harmoni) { tambahH(x.k, c.harmoni); }
    if (a) { if (c.minat) { a.minat = clamp(a.minat + c.minat, 0, 100); } if (c.didik) { a.didik = clamp((a.didik || 0) + c.didik, 0, 100); } if (c.kahwin) { a.kahwin = true; } if (c.biasiswa) { a.biasiswa = true; } }
    var tj = tajukPeristiwa(x.p, x.k); x.k.peristiwa = null;
    var h = x.Sv.applyEffects(kesan, { kiraTindakan: true, pindahan: c.myr > 0, patch: { keluarga: x.k }, log: { tindakan: 'peristiwa_keluarga', nama: 'Peristiwa keluarga: ' + e[pil].label, peringkat: 'ahli' } });
    if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    kesanLain({ stres: c.stres || 0, sprm: c.sprm || 0, sprmSebab: tj });
    return { ok: true, mesej: 'Keputusan keluarga: ' + e[pil].label + '.' };
  }
  /** Percutian keluarga (stress.js) menambah Keharmonian. */
  function tambahHarmoni(n) { var x = mula(); if (!x || !berkeluarga(x.k)) { return; } tambahH(x.k, n); simpanK(x, {}); }
  /** Kesediaan waris 0-100. */
  function kesediaan(p, a) { var d = jawatanAras(a); return clamp(Math.round(0.5 * a.minat + 0.2 * (a.didik || 0) + (a.aras || 0) * 8 + (a.kerjaya === 'politik' ? 10 : 0) + (umurAnak(p, a) >= CONFIG.WARIS.umur ? 5 : 0) + (d ? 0 : 0)), 0, 100); }
  function warisTerkuat(p, k) { k = k || getK(p); var b = null; k.anak.forEach(function (a) { var s0 = kesediaan(p, a); if (!b || s0 > b.skor) { b = { id: a.id, nama: a.nama, skor: s0 }; } }); return b; }

  /* ---------- Anak Tokoh ---------- */
  function anakTokoh(p) { var d = p && p.dinasti; return !!(d && d.anakTokohHingga && (parseInt(p.tahun, 10) || 0) <= d.anakTokohHingga); }
  /** Bonus kekuatan calon dalam pemilihan parti peringkat cawangan dan bahagian (election.js). */
  function bonusPemilihan(p, peringkat) { return anakTokoh(p) && (peringkat === 'cawangan' || peringkat === 'bahagian') ? CONFIG.WARIS.tokohBonus : 0; }

  /* ---------- Waris ---------- */
  function calonWaris(p) {
    if (!p || !p.tamat) { return []; }
    var k = getK(p), out = k.anak.filter(function (a) { return umurAnak(p, a) >= CONFIG.WARIS.umur; }).map(function (a) {
      return { id: a.id, nama: a.nama, j: a.j, umur: umurAnak(p, a), minat: a.minat, sayap: a.sayap, aras: a.aras || 0, sayapTahun: a.sayapTahun, jawatan: (jawatanAras(a) || {}).jawatan || null, hubungan: 'anak', kesediaan: kesediaan(p, a) };
    });
    if (out.length) { return out; }
    var r = benih(p.id + '|' + p.nama + '|' + p.tamat.tahun), kk = { kaum: k.kaum || kaumKeluarga(p), pasangan: k.pasangan }, sendiri = k.anak.length > 0 || !!k.pasangan;
    return [0, 1].map(function (i) {
      var j = i === 0 ? 'L' : 'P', saudara = sendiri ? true : r() < 0.5;
      return { id: 'jana' + i, nama: saudara ? janaNama(r, j, kk.kaum) : namaAnak(r, j, p, kk), j: j, umur: 25 + Math.floor(r() * 11), minat: 40, sayap: null, aras: 0, jawatan: null, hubungan: saudara ? 'anak saudara' : 'anak', jana: true };
    });
  }
  function skorGenerasi(t) {
    var pr = t.pilihanRaya || {}, kj = (pr.jawatanKerajaan || []).length + (pr.kabinetSemasa ? 1 : 0);
    var pm = (pr.jawatanKerajaan || []).indexOf('Perdana Menteri') >= 0 || pr.kabinetSemasa === 'Perdana Menteri';
    return Math.round((Number(t.pangkatTertinggi) || 0) * 50 + (Number(pr.menang) || 0) * 40 + kj * 60 + (t.gelarList || []).length * 25 + (pm ? 300 : 0));
  }
  function rekodGenerasi(p, dn) {
    var t = p.tamat || {}, pr = t.pilihanRaya || {}, G = modul('MyPolitikGelaran', 'gelaran.js'), aw = '';
    try { aw = G && G.awalan ? G.awalan(p) : ''; } catch (e) { aw = ''; }
    return { gen: dn.generasi.length + 1, nama: aw + p.nama, j: jantinaPemain(p), dari: dn.tahunMula || CONFIG.TAHUN_MULA, hingga: t.tahun || p.tahun,
      jawatan: t.jawatanTertinggi || 'Ahli Biasa', kerajaan: (pr.jawatanKerajaan || []).slice(-2).join(', ') || pr.kabinetSemasa || '', menang: Number(pr.menang) || 0,
      sebab: t.tajuk || '', umur: t.umur || null, skor: skorGenerasi(t), parti: p.parti };
  }
  function skorDinasti(dn) { return dn.generasi.reduce(function (s, g) { return s + (Number(g.skor) || 0); }, 0); }

  /** Teruskan permainan sebagai waris (indeks dalam calonWaris). Pulang { ok, profil, mesej }. */
  function teruskan(i) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p || !p.tamat) { return { ok: false, ralat: 'Kerjaya belum tamat.' }; }
    var c = calonWaris(p)[i]; if (!c) { return { ok: false, ralat: 'Waris tidak sah.' }; }
    var D = Dt(), Y = SY(), W0 = CONFIG.WARIS, dn = getDn(p), k = getK(p);
    dn.nama = dn.nama || namaDinasti(p);
    dn.generasi = dn.generasi.concat([rekodGenerasi(p, dn)]);
    var dem = D && D.tentukanDemografi ? D.tentukanDemografi(c.j, c.umur, p.parti) : null;
    if (!dem) { return { ok: false, ralat: 'Data demografi waris tidak sah.' }; }
    var kel = Y && Y.kelayakan ? Y.kelayakan(c.j, c.umur, p.parti) : {}, sy = c.sayap && kel[c.sayap] && kel[c.sayap].boleh ? c.sayap : (Y && Y.cadangan ? Y.cadangan(c.j, c.umur, p.parti) : 'utama');
    var cw = Object.assign({}, p.cawanganInfo || {}, { idSheet: p.id, id: p.id, negeri: p.negeri, bahagianNama: p.bahagian, dunNama: p.dun, nama: p.cawangan });
    if (p.cawanganInfo && p.cawanganInfo.kumpulan) { cw.kumpulan = p.cawanganInfo.kumpulan; }
    var st = p.settings || {};
    var h = Sv.buildPlayerProfile({ nama: c.nama, demografik: dem, cawangan: cw, parti: p.parti, blokPBB: p.blokPBB, komunitiPBS: p.komunitiPBS, dunInfo: p.dunInfo,
      sayap: sy, avatar: dem.kod, currentLang: st.currentLang, difficultyLevel: st.difficultyLevel, careerBackground: p.careerBackground, pendidikan: 'ijazah', tahunAhli: 0 });
    var tahun = parseInt(p.tamat.tahun || p.tahun, 10), bulan = parseInt(p.tamat.bulan || p.bulan, 10) || 1;
    h.tahun = tahun; h.bulan = bulan;
    h.demografik.umur = c.umur - Math.max(0, tahun - CONFIG.TAHUN_MULA);      // umur pendaftaran maya: umurSemasa() = umur sebenar waris
    h.reputasi = clamp(Math.round(W0.reputasiAsas + W0.reputasiKadar * (Number(p.reputasi) || 0)), 0, 100);
    h.myr = 1000 + Math.round(W0.danaKadar * Math.max(0, Number(p.myr) || 0));
    var kekal = c.sayap && c.sayap === h.sayap && c.aras > 0, d = kekal ? jawatanAras(c) : null;
    h.ip = 10 + (d ? c.aras * W0.ipAras : 0);
    h.keahlian = { sejakTahun: c.sayap ? (c.sayapTahun || tahun) : tahun, sejakBulan: 1 };
    if (d) { h.jawatanList = [{ kod: d.kod, jawatan: d.jawatan, peringkat: d.peringkat, kumpulan: d.kumpulan, sayap: d.sayap, pangkat: d.pangkat, tahun: tahun }]; h.jawatan = d.jawatan; }
    dn.tahunMula = tahun; dn.umurMula = c.umur; dn.anakTokohHingga = tahun + W0.tokohTahun - 1; dn.tahunNepotisme = tahun;
    h.dinasti = dn;
    h.keluarga = { kaum: k.kaum || kaumKeluarga(p), pasangan: null, anak: [], tahunProses: tahun,
      adik: k.anak.filter(function (a) { return a.id !== c.id; }).map(function (a) { return a.nama; }) };
    h.dicipta = new Date().toISOString();
    var r = Sv.savePlayer(h);
    if (!r || !r.ok) { return { ok: false, ralat: (r && r.ralat) || 'Gagal menyimpan waris.' }; }
    return { ok: true, profil: h, mesej: c.nama + ' meneruskan perjuangan ' + dn.nama + ' (Generasi ' + (dn.generasi.length + 1) + ').' };
  }

  function keadaan(p) {
    var k = getK(p), dn = getDn(p), kini = idx(p);
    return { kahwin: semakKahwin(p), pasangan: k.pasangan, umurPasangan: k.pasangan ? p.tahun - k.pasangan.lahir : null,
      anak: k.anak.map(function (a) {
        var u = umurAnak(p, a), d = jawatanAras(a);
        return { id: a.id, nama: a.nama, j: a.j, umur: u, minat: a.minat, sayap: a.sayap, label: a.sayap ? labelSayap(a.sayap, p.parti) : null, jawatan: d ? d.jawatan : (a.sayap ? 'Ahli' : null),
          bimbing: !p.tamat && u >= CONFIG.BIMBING.umurMin && a.bimbing !== kini && a.minat < 100 && (Number(p.ap) || 0) >= CONFIG.BIMBING.ap,
          daftar: !p.tamat && !a.sayap && u >= CONFIG.DAFTAR.umur && a.minat >= CONFIG.DAFTAR.minat, bolehDaftarUmur: u >= CONFIG.DAFTAR.umur,
          sifat: a.sifat, didik: a.didik, tahap: a.tahap || (u < 7 ? 'kecil' : u < 18 ? 'sekolah' : null), kerjaya: a.kerjaya || null, pegawai: !!a.pegawai, sokong: !!a.sokong, kesediaan: kesediaan(p, a),
          semakPegawai: semakPegawai(p, k, a), semakSokong: a.sayap && a.sayap !== 'utama' ? semakSokong(p, k, a) : null };
      }), adik: k.adik || [], dinasti: dn, skor: skorDinasti(dn), anakTokoh: anakTokoh(p),
      /* v14.64 */
      berkeluarga: berkeluarga(k), harmoni: k.harmoni, gaya: k.gaya, belanja: belanja(p, k), pendapatanPasangan: pendapatanPasangan(p, k), latar: k.pasangan ? CONFIG.LATAR[k.pasangan.latar] : null, latarKod: k.pasangan ? k.pasangan.latar : null,
      calon: k.pasangan ? [] : calonPasangan(p), makan: semakMakan(p, k), kempenPasangan: semakKempenPasangan(p, k), masa: semakMasa(p, k), masaFokus: k.masaFokus || 'politik',
      peristiwa: k.peristiwa ? (function () { var e = PERISTIWA.filter(function (z) { return z.kod === k.peristiwa.kod; })[0]; return e ? { kod: e.kod, tajuk: tajukPeristiwa(p, k), a: e.a, b: e.b, baki: Math.max(1, CONFIG.PERISTIWA.luput - (kini - k.peristiwa.mula)), semakA: semakPeristiwa(p, k, 'a'), semakB: semakPeristiwa(p, k, 'b') } : null; })() : null,
      waris: warisTerkuat(p, k), bekas: k.bekas || [], kerajaan: kerajaan(p) };
  }

  return { pemilihanSeterusnya: pemilihanSeterusnya, tahunPemilihan: tahunPemilihan, CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, getK: getK, getDn: getDn, semakKahwin: semakKahwin, kahwin: kahwin, bimbing: bimbing, daftar: daftar,
    prosesBulan: prosesBulan, anakTokoh: anakTokoh, bonusPemilihan: bonusPemilihan, calonWaris: calonWaris, teruskan: teruskan, keadaan: keadaan, skorDinasti: skorDinasti,
    skorGenerasi: skorGenerasi, namaDinasti: namaDinasti, labelSayap: labelSayap, kaumKeluarga: kaumKeluarga,
    /* v14.64 */ PERISTIWA: PERISTIWA, calonPasangan: calonPasangan, makanMalam: makanMalam, kempenPasangan: kempenPasangan, masaAnak: masaAnak, setGaya: setGaya, lantikPegawai: lantikPegawai,
    berhentiPegawai: berhentiPegawai, sokongAnak: sokongAnak, jawabPeristiwa: jawabPeristiwa, tambahHarmoni: tambahHarmoni, belanja: belanja, pendapatanPasangan: pendapatanPasangan, kesediaan: kesediaan, warisTerkuat: warisTerkuat, musimKempen: musimKempen };
});
