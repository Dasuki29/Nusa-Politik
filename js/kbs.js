/* ==========================================================================
   Nusa Politik — js/kbs.js   (v17.35, baris 248, mockup v17-menteri-belia-sukan dipersetujui)
   Pejabat Menteri Belia dan Sukan (takrif untuk js/kementerian.js) serta bidaan dan temasya sukan.
     Temasya: Sukan SEA (tahun ganjil, bulan 12), Sukan Asia (2030, 2034 ...; bulan 9), Olimpik (2028, 2032 ...; bulan 8).
     Bidaan sekali setiap 2 tahun; menang = majlis 3 tahun kemudian (Sukan SEA dan Sukan Asia: tahun temasya berikutnya selepas 3 tahun).
   State p.kbs (meter), p.kbsT = { bida:{ id, i }, majlis:[{ id, tahun }], sasar:{ id, tahun, n }, hasil:[{ id, tahun, e, p, g, ked, ok }] }.
   ANDAIAN: pingat, kedudukan dan peluang ialah simulasi, bukan rekod sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var KM = root.MyPolitikKementerian || (typeof require === 'function' ? require('./kementerian.js') : null), api = factory(KM, root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKBS = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (KM, root) {
  'use strict';
  function S() { return root.MyPolitikSave || (typeof require === 'function' ? require('./save.js') : null); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function gagal(r) { return { ok: false, ralat: typeof r === 'string' ? r : (r && r.ralat) || 'Gagal menyimpan.' }; }
  var M = function (nama, awal) { return { nama: nama, awal: awal, min: 0, maks: 100, asas: 50, alir: 0.12, bahaya: function (v) { return v < 30; } }; };
  var api = KM.cipta({
    kunci: 'kbs', tab: '⚽ Pejabat KBS', pejabat: 'Pejabat KBS', portfolio: /^Menteri Belia dan Sukan$/, ralat: 'Hanya Menteri Belia dan Sukan.',
    meter: { sukan: M('Prestasi sukan', 50), belia: M('Pembangunan belia', 52), atlet: M('Kebajikan atlet', 47), urus: M('Tadbir urus persatuan', 55) },
    sasaran: function (k, m) { return k === 'sukan' ? Math.round((m.atlet - 50) * 0.2 + (m.urus - 50) * 0.1) : 0; },
    dana: { awal: 60, bulan: 15, had: 320 },
    tindakan: [
      { id: 'kem', ikon: '🎓', nama: 'Kem kepimpinan belia kebangsaan', kos: 6, kesan: { belia: 4 } },
      { id: 'kerja', ikon: '💼', nama: 'Program kerja belia', kos: 10, kesan: { belia: 5, akar: 1 } },
      { id: 'pusat', ikon: '🏟️', nama: 'Naik taraf pusat latihan sukan', kos: 25, siap: 6, kesan: { sukan: 8, atlet: 2 } },
      { id: 'elaun', ikon: '🏅', nama: 'Naikkan elaun atlet', kos: 8, kesan: { atlet: 6 } },
      { id: 'audit', ikon: '🔎', nama: 'Audit persatuan sukan', kos: 3, kesan: { urus: 6, sukan: -1 } }
    ],
    dasar: { fokus: { nama: 'Fokus kementerian', ikon: '🧭', lalai: 'seimbang', pilihan: [{ id: 'podium', label: 'Sukan prestasi tinggi', sas: { sukan: 8, belia: -6 } }, { id: 'seimbang', label: 'Seimbang' }, { id: 'rakyat', label: 'Sukan untuk semua', sas: { belia: 8, sukan: -4 }, kejut: { akar: 1 } }] } },
    isuPeluang: 0.17,
    isu: {
      doping: { ikon: '🔬', nama: 'Ujian doping atlet negara positif', tamat: 2, abai: { urus: -4 }, pilihan: [{ id: 'siasat', ikon: '🔬', label: 'Siasat secara bebas', kos: 2, kesan: { urus: 6, sukan: -3 }, mesej: 'Siasatan bebas bermula.' }, { id: 'bela', ikon: '🛡️', label: 'Pertahankan atlet', peluang: 0.55, kesan: { atlet: 5, sukan: 2 }, gagal: { reputasi: -4, urus: -5 }, mesej: 'Atlet terbukti bersih.', mesejGagal: 'Ujian kedua juga positif. Anda dikritik.' }, { id: 'gantung', ikon: '🚫', label: 'Gantung serta-merta', kesan: { reputasi: 2, atlet: -5 }, mesej: 'Atlet digantung sementara.' }] },
      rasuah: { ikon: '💼', nama: 'Persatuan sukan didakwa menyeleweng dana', tamat: 2, abai: { urus: -5, pop: -1 }, pilihan: [{ id: 'serah', ikon: '📁', label: 'Serahkan kepada SPRM', kesan: { urus: 7, sukan: -2, reputasi: 1 }, mesej: 'Fail diserahkan kepada SPRM.' }, { id: 'dalam', ikon: '🤐', label: 'Selesaikan secara dalaman', peluang: 0.4, kesan: { urus: 2 }, gagal: { reputasi: -4, urus: -6 }, mesej: 'Pengurusan persatuan ditukar.', mesejGagal: 'Cerita itu bocor kepada media.' }] },
      tarik: { ikon: '🎽', nama: 'Atlet utama mahu menarik diri', tamat: 2, abai: { sukan: -4 }, pilihan: [{ id: 'jumpa', ikon: '💬', label: 'Jumpa dan dengar masalahnya', kos: 1, kesan: { atlet: 4, sukan: 1 }, mesej: 'Atlet itu kembali berlatih.' }, { id: 'ganti', ikon: '🔄', label: 'Panggil atlet muda', kesan: { belia: 3, sukan: -2 }, mesej: 'Atlet muda diberi peluang.' }] },
      konflik: { ikon: '⚔️', nama: 'Persatuan sukan berpecah dua', tamat: 2, abai: { urus: -3, sukan: -1 }, pilihan: [{ id: 'tengah', ikon: '🤝', label: 'Jadi orang tengah', peluang: 0.6, kesan: { urus: 6 }, gagal: { urus: -3 }, mesej: 'Kedua-dua pihak berdamai.', mesejGagal: 'Rundingan gagal.' }, { id: 'pilih', ikon: '🗳️', label: 'Arahkan pemilihan semula', kesan: { urus: 4, sukan: -2 }, mesej: 'Pemilihan semula diadakan.' }] },
      hutang: { ikon: '💸', nama: 'Persatuan sukan kehabisan wang', tamat: 2, abai: { atlet: -3, sukan: -2 }, pilihan: [{ id: 'bantu', ikon: '💰', label: 'Beri dana kecemasan', kos: 8, kesan: { atlet: 4, sukan: 1 }, mesej: 'Dana kecemasan disalurkan.' }, { id: 'taja', ikon: '🏢', label: 'Cari penaja swasta', peluang: 0.55, kesan: { atlet: 3, urus: 2 }, gagal: { atlet: -3 }, mesej: 'Penaja swasta bersetuju.', mesejGagal: 'Tiada penaja berminat.' }] },
      ganas: { ikon: '⚽', nama: 'Penyokong bola sepak bergaduh di stadium', tamat: 2, abai: { pop: -2 }, pilihan: [{ id: 'kosong', ikon: '🏟️', label: 'Main tanpa penonton sebulan', kesan: { urus: 4, akar: -1 }, mesej: 'Perlawanan diadakan tanpa penonton.' }, { id: 'didik', ikon: '📣', label: 'Kempen penyokong berhemah', kos: 3, kesan: { belia: 3, urus: 1 }, mesej: 'Kelab penyokong menyertai kempen.' }] }
    },
    akibat: [{ meter: 'urus', bawah: 30, kesan: { rating: -2 }, mesej: 'Persatuan sukan tidak terurus (KPI −2).' }, { meter: 'belia', bawah: 30, kesan: { pop: -1 }, mesej: 'Belia kecewa dengan kerajaan (populariti −1).' }]
  });
  /* ---------- Temasya ---------- */
  var T = api.TEMASYA = {
    esukan: { ikon: '🎮', nama: 'Kejohanan e-sukan dunia', kos: 15, peluang: 70, kesan: { belia: 8 }, rep: 2 }, maraton: { ikon: '🏃', nama: 'Maraton antarabangsa', kos: 8, peluang: 85, kesan: { belia: 4 }, rep: 1 },
    sea: { ikon: '🥇', nama: 'Sukan SEA', kos: 90, peluang: 52, kesan: { sukan: 6, belia: 4 }, rep: 5, bulan: 12, sah: function (t) { return t % 2 === 1; }, asas: [30, 95], negara: 11 }, asia: { ikon: '🌏', nama: 'Sukan Asia', kos: 300, peluang: 18, kesan: { sukan: 10, belia: 6 }, rep: 8, bulan: 9, sah: function (t) { return t >= 2026 && (t - 2026) % 4 === 0; }, asas: [2, 14], negara: 45 }
  };
  var OLIM = { ikon: '🏅', nama: 'Olimpik', bulan: 8, sah: function (t) { return t >= 2028 && (t - 2028) % 4 === 0; }, asas: [0, 3], negara: 200 };
  function takrif(id) { return id === 'olimpik' ? OLIM : T[id]; }
  function X(p) { var x = p && p.kbsT && typeof p.kbsT === 'object' ? salin(p.kbsT) : {}; x.majlis = x.majlis || []; x.hasil = x.hasil || []; x.sasar = x.sasar || {}; return x; }
  function peluang(p, id) { var m = api.get(p), b = T[id]; return Math.round(clamp(b.peluang + (m.sukan - 50) * 0.4 + (m.urus - 50) * 0.3, 5, 95)); }
  function semakBida(p, id) { var x = X(p), b = T[id]; if (!b) { return 'Pilihan tidak sah.'; } if (!api.aktif(p)) { return api.def.ralat; } if (x.bida && idx(p) - x.bida.i < 24) { return 'Bidaan seterusnya dalam ' + (24 - idx(p) + x.bida.i) + ' bulan.'; } return api.get(p).dana < b.kos ? 'Dana tidak cukup.' : (Number(p.ap) || 0) < 2 ? 'AP tidak mencukupi.' : ''; }
  function bida(id, o) {
    var p = S().loadPlayer(), e = semakBida(p, id); if (e) { return gagal(e); } var x = X(p), m = api.get(p), b = T[id], ok = ((o && o.rng) || Math.random)() * 100 < peluang(p, id), t = (parseInt(p.tahun, 10) || 0) + 3; if (b.sah) { while (!b.sah(t)) { t++; } }
    x.bida = { id: id, i: idx(p) }; if (ok) { m.dana -= b.kos; x.majlis.push({ id: id, tahun: t }); } else { m.dana -= Math.round(b.kos * 0.1); } var r = S().applyEffects(ok ? { ap: -2, reputasi: 1 } : { ap: -2 }, { kiraTindakan: true, patch: { kbs: m, kbsT: x }, log: { tindakan: 'kbs_bida', nama: 'Bidaan: ' + b.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, menang: ok, mesej: ok ? 'Malaysia menang bidaan ' + b.nama + ' ' + t + '!' : 'Bidaan ' + b.nama + ' kalah. Hanya 10% kos digunakan.' } : gagal(r);
  }
  /** Temasya seterusnya: { id, tahun, bulan }. */
  function seterusnya(p) { var i = idx(p), l = []; ['sea', 'asia', 'olimpik'].forEach(function (id) { var z = takrif(id), t = parseInt(p.tahun, 10); while (!z.sah(t) || t * 12 + z.bulan < i) { t++; } l.push({ id: id, tahun: t, bulan: z.bulan, i: t * 12 + z.bulan }); }); return l.sort(function (a, b) { return a.i - b.i; })[0]; }
  function jangkaEmas(p, id, tahun) { var z = takrif(id), m = api.get(p), tuan = X(p).majlis.some(function (q) { return q.id === id && q.tahun === tahun; }); return z.asas[0] + (z.asas[1] - z.asas[0]) * Math.pow(clamp(m.sukan, 0, 100) / 100, 1.3) * (tuan ? 1.3 : 1); }
  function pilihanSasar(p) { var n = seterusnya(p), e = Math.max(1, Math.round(jangkaEmas(p, n.id, n.tahun))); return { temasya: n, l: [{ id: 'rendah', n: Math.max(1, Math.round(e * 0.7)), rep: 2 }, { id: 'tepat', n: Math.max(1, e), rep: 4 }, { id: 'tinggi', n: Math.max(2, Math.ceil(e * 1.25)), rep: 7 }] }; }
  function semakSasar(p) { var n = seterusnya(p), x = X(p); return !api.aktif(p) ? api.def.ralat : n.i - idx(p) > 12 ? 'Dibuka 12 bulan sebelum temasya.' : x.sasar.id === n.id && x.sasar.tahun === n.tahun ? 'Sasaran sudah ditetapkan.' : ''; }
  function sasar(id) { var p = S().loadPlayer(), e = semakSasar(p), q = pilihanSasar(p), c = q.l.filter(function (z) { return z.id === id; })[0]; if (e || !c) { return gagal(e || 'Pilihan tidak sah.'); } var x = X(p); x.sasar = { id: q.temasya.id, tahun: q.temasya.tahun, n: c.n, rep: c.rep }; var r = S().applyEffects({}, { kiraTindakan: false, patch: { kbsT: x } }); return r.ok ? { ok: true, mesej: 'Sasaran: ' + c.n + ' emas.' } : gagal(r); }
  api.prosesTemasya = function (o) {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat || !api.aktif(p)) { return { peristiwa: ev }; } var x = X(p), b = parseInt(p.bulan, 10), th = parseInt(p.tahun, 10), m = api.get(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|kbsT|' + idx(p)), kes = {}, ada = false;
    ['esukan', 'maraton'].forEach(function (id) { x.majlis.forEach(function (q) { if (q.id === id && q.tahun === th && b === 6) { ada = true; m.belia = clamp(m.belia + T[id].kesan.belia, 0, 100); kes.reputasi = (kes.reputasi || 0) + T[id].rep; ev.push({ jenis: 'kabinet', mesej: T[id].ikon + ' ' + T[id].nama + ' berlangsung dengan jaya. Reputasi +' + T[id].rep + '.' }); } }); });
    ['sea', 'asia', 'olimpik'].forEach(function (id) {
      var z = takrif(id); if (!z.sah(th) || b !== z.bulan) { return; } ada = true; var j = jangkaEmas(p, id, th), e = Math.max(0, Math.round(j * (0.85 + r() * 0.3) + (id === 'olimpik' ? r() - 0.6 : 0))), per = Math.round(e * (0.9 + r() * 0.4) + r() * 2), g = Math.round(e * (1.1 + r() * 0.5) + r() * 3), ked = Math.round(clamp((1 - Math.pow(e / (z.asas[1] * 1.25), 0.6)) * z.negara * (id === 'sea' ? 0.8 : 0.5), 1, z.negara)), s = x.sasar.id === id && x.sasar.tahun === th ? x.sasar : null, ok = !!(s && e >= s.n), tuan = x.majlis.some(function (q) { return q.id === id && q.tahun === th; });
      if (s) { kes.reputasi = (kes.reputasi || 0) + (ok ? s.rep : -3); } if (tuan) { kes.reputasi = (kes.reputasi || 0) + z.rep; m.belia = clamp(m.belia + z.kesan.belia, 0, 100); m.sukan = clamp(m.sukan + z.kesan.sukan, 0, 100); }
      x.hasil = x.hasil.concat([{ id: id, tahun: th, e: e, p: per, g: g, ked: ked, s: s ? s.n : 0, ok: ok, tuan: tuan }]).slice(-8); ev.push({ jenis: 'kabinet', mesej: z.ikon + ' ' + z.nama + ' ' + th + ': ' + e + ' emas.' + (s ? (ok ? ' Sasaran tercapai, Reputasi +' + s.rep + '.' : ' Sasaran gagal, Reputasi −3.') : '') });
    });
    if (ada) { x.majlis = x.majlis.filter(function (q) { return q.tahun > th || (q.tahun === th && (takrif(q.id).bulan || 6) > b); }); S().applyEffects(kes, { kiraTindakan: false, patch: { kbs: m, kbsT: x } }); } return { peristiwa: ev };
  };
  api.bida = bida; api.semakBida = semakBida; api.sasar = sasar;
  api.keadaanTemasya = function (p) { var x = X(p), q = pilihanSasar(p); return { bida: Object.keys(T).map(function (id) { return { id: id, ikon: T[id].ikon, nama: T[id].nama, kos: T[id].kos, peluang: peluang(p, id), sebab: semakBida(p, id) }; }), majlis: x.majlis.map(function (z) { return { nama: T[z.id].nama, ikon: T[z.id].ikon, tahun: z.tahun }; }), seterusnya: Object.assign({ nama: takrif(q.temasya.id).nama, ikon: takrif(q.temasya.id).ikon }, q.temasya), pilihan: q.l, semakSasar: semakSasar(p), sasar: x.sasar.id === q.temasya.id && x.sasar.tahun === q.temasya.tahun ? x.sasar : null, hasil: x.hasil.slice().reverse().map(function (z) { return Object.assign({ nama: takrif(z.id).nama, ikon: takrif(z.id).ikon, negara: takrif(z.id).negara }, z); }) }; };
  return api;
});
