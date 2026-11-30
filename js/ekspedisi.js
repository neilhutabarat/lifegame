/* ekspedisi.js — Ekspedisi antarkota dengan mobil pikap (P183).
   Rute, jarak, tol, dan kapal memakai peta KK_RUTE. Upah dihitung agar untung minimal 30% walau pulang kosong
   (biaya pulang-pergi x1,3), atau tarif per kilometer menurut bobot muatan, mana yang lebih besar.
   Muatan balik: 35% ada, 65% pulang kosong. Munculnya muatan balik acak 0–7 hari dan tidak ditampilkan sebagai hitungan. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA, R = g.KK_RUTE, MOBIL = function () { return g.KK_MOBIL; };
  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function acak(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function fh(S) { return g.KK_SEJARAH ? g.KK_SEJARAH.faktorHarga(S.hari) : 1; }
  var P_BALIK = 0.35, UNTUNG_MIN = 1.3;
  var KECEPATAN = { tol: 80, mulus: 55, bergelombang: 42, rusak: 28, tanah: 20 };
  var RISIKO_RUSAK = { tol: 0.004, mulus: 0.01, bergelombang: 0.03, rusak: 0.08, tanah: 0.14 };
  var BARANG = [
    { id: 'sembako', nama: 'Sembako & karung beras', kg: [300, 800], rapuh: 0.5, tarif: 1 },
    { id: 'material', nama: 'Bahan bangunan', kg: [500, 900], rapuh: 0.2, tarif: 0.95 },
    { id: 'elektronik', nama: 'Elektronik & pecah belah', kg: [80, 250], rapuh: 1.6, tarif: 1.5 },
    { id: 'sayur', nama: 'Sayur & buah segar', kg: [300, 700], rapuh: 1, tarif: 1, busuk: true },
    { id: 'furnitur', nama: 'Furnitur & lemari', kg: [150, 500], rapuh: 1.2, tarif: 1.2 },
    { id: 'paket', nama: 'Paket ekspedisi campur', kg: [200, 600], rapuh: 0.8, tarif: 1.1 },
    { id: 'hasilbumi', nama: 'Hasil kebun (karet, kopi, lada)', kg: [400, 800], rapuh: 0.3, tarif: 0.9 }
  ];
  function E(S) { if (!S.ekspedisi) S.ekspedisi = { posisi: null, asal: null, balik: null, tawaran: null, total: { trip: 0, bersih: 0 } }; return S.ekspedisi; }
  function sedangDiLuar(S) { return !!(S && S.ekspedisi && S.ekspedisi.posisi); }
  function namaKota(id) { return (R.kota[id] && R.kota[id].nama) || id; }
  function kapasitasKg(S) { var m = S.mobil; return m ? Math.round((m.muat || 400) * 2) : 0; }
  function dana(S) { return Math.max(0, (S.bank && S.bank.saldo) || 0) + Math.max(0, (S.uang && S.uang.dompet) || 0); }
  function bayar(S, jml, ket) {
    jml = Math.round(jml); if (jml <= 0) return 0; var sisa = jml;
    if (S.bank && S.bank.saldo > 0) { var d = Math.min(S.bank.saldo, sisa); S.bank.saldo -= d; g.KK_MOTOR.catatBank(S, ket, -d); sisa -= d; }
    if (sisa > 0 && S.uang && S.uang.dompet > 0) { var d2 = Math.min(S.uang.dompet, sisa); S.uang.dompet -= d2; sisa -= d2; }
    return jml - sisa;
  }
  function lokasiSekarang(S) { return E(S).posisi || S.kota; }

  /* biaya, waktu, dan risiko satu perjalanan searah */
  function hitung(S, asal, tujuan, kg) {
    var j = R.jalur(asal, tujuan); if (!j) return null;
    var m = S.mobil, jam = 0, rapuhKm = 0;
    j.ruas.forEach(function (r) {
      if (r.laut) { jam += (r.jam || 2) + 2; return; }
      var k = r.kondisi || (r.tol > 0 ? 'tol' : 'mulus');
      jam += r.km / (KECEPATAN[k] || 55);
    });
    var istirahat = Math.floor(jam / 3) * 0.33, total = jam + istirahat;
    var malam = total > 11 ? Math.ceil(total / 10) - 1 : 0, menit = Math.round((total + malam * 8) * 60), hari = Math.max(1, Math.ceil(menit / 1440));
    var f = fh(S), beban = 1 + 0.1 * Math.min(1, kg / Math.max(1, kapasitasKg(S)));
    var liter = j.km / Math.max(1, m.kml || 11) * beban;
    var bbm = Math.round(liter * g.KK_MOTOR.hargaBbm(S, m.bbm || 'pertalite'));
    var kotaIni = (N.kota || []).filter(function (x) { return x.id === S.kota; })[0];
    var makan = Math.round(3 * hari * ((kotaIni && kotaIni.makan) || 14000) * 1.1);
    var inap = Math.round(malam * 120000 * f), aus = Math.round(j.km * 350 * f);
    var biaya = bbm + (j.tol || 0) + (j.kapalMobil || 0) + makan + inap + aus;
    return { j: j, km: j.km, tol: j.tol || 0, kapal: j.kapalMobil || 0, jam: Math.round(total * 10) / 10, menit: menit, malam: malam, liter: liter, bbm: bbm, makan: makan, inap: inap, aus: aus, biaya: biaya };
  }
  function upah(S, h, kg, brg) {
    var frac = Math.min(1, kg / Math.max(1, kapasitasKg(S)));
    var tarifKm = Math.round((3000 + 4500 * frac) * brg.tarif * fh(S));
    var cost = Math.round(h.biaya * 2 * UNTUNG_MIN);
    return Math.round(Math.max(cost, h.km * tarifKm) / 5000) * 5000;
  }
  function buatOrder(S, asal, tujuan, kg, brg) {
    var h = hitung(S, asal, tujuan, kg); if (!h) return null;
    return { asal: asal, tujuan: tujuan, nama: namaKota(tujuan), brg: brg.id, barang: brg.nama, kg: kg, km: h.km, jam: h.jam, malam: h.malam, biaya: h.biaya, upah: upah(S, h, kg, brg), tol: h.tol, kapal: h.kapal };
  }
  function pilihBarang() { return BARANG[Math.floor(Math.random() * BARANG.length)]; }
  function tawaran(S) {
    var e = E(S), asal = lokasiSekarang(S);
    if (e.posisi) return { posisi: e.posisi, daftar: [] };
    if (e.tawaran && e.tawaran.hari === S.hari && e.tawaran.kota === asal) return e.tawaran;
    var ids = Object.keys(R.kota).filter(function (k) { return k !== asal; }), daftar = [], pakai = {}, coba = 0, kap = kapasitasKg(S);
    while (daftar.length < 4 && coba++ < 60) {
      var t = ids[Math.floor(Math.random() * ids.length)]; if (pakai[t]) continue;
      var brg = pilihBarang(), kg = Math.min(kap, acak(brg.kg[0], brg.kg[1]));
      var o = buatOrder(S, asal, t, kg, brg);
      if (!o || o.km < 60 || o.km > 650) continue;
      pakai[t] = true; daftar.push(o);
    }
    daftar.sort(function (a, b) { return a.km - b.km; });
    e.tawaran = { hari: S.hari, kota: asal, daftar: daftar };
    return e.tawaran;
  }

  /* jalankan satu perjalanan searah; kembalikan {ok,menit,teks} atau pesan galat */
  function tempuh(S, order, bayarUpah) {
    var m = S.mobil, h = hitung(S, order.asal, order.tujuan, order.kg), kabar = [], menit = h.menit;
    var uangJalan = h.biaya;
    if (dana(S) < uangJalan) return 'Uang jalan kurang. Perjalanan ini butuh sekitar ' + rp(uangJalan) + ' (BBM, tol, kapal, makan, penginapan).';
    var punya = Math.max(0, Math.min(1, Number(m.isi) || 0)) * m.tangki, perluL = h.liter;
    var beli = Math.max(0, perluL - punya), bbmBayar = Math.round(beli * g.KK_MOTOR.hargaBbm(S, m.bbm || 'pertalite'));
    m.isi = beli > 0 ? 0 : Math.max(0, (punya - perluL) / m.tangki);
    bayar(S, bbmBayar, 'BBM ekspedisi ' + namaKota(order.tujuan));
    bayar(S, h.tol + h.kapal, 'Tol dan kapal ekspedisi');
    bayar(S, h.makan + h.inap, 'Makan dan penginapan ekspedisi');
    m.km += h.km; S.hariIni.bensin = (S.hariIni.bensin || 0) + bbmBayar;
    var telat = MOBIL().telatServis ? MOBIL().telatServis(S) : 0;
    /* ban bocor dan mogok */
    var pBan = 0, pMogok = h.km * 0.00004 + telat / 2500 * 0.01;
    h.j.ruas.forEach(function (r) { var k = r.kondisi || (r.tol > 0 ? 'tol' : 'mulus'); pBan += r.km * 0.0010 * ((R.kondisiJalan[k] || {}).risikoBan || 1); });
    if (Math.random() < pBan) { var ban = acak(6, 12) * 10000; bayar(S, ban, 'Tambal/ganti ban di jalan'); menit += 45; kabar.push('Ban bocor di jalan, ' + rp(ban) + ' dan telat 45 menit.'); }
    if (Math.random() < pMogok) { var derek = acak(3, 6) * 100000; bayar(S, derek, 'Derek dan bengkel ' + m.nama); menit += 90; kabar.push('Mobil mogok. Derek dan bengkel ' + rp(derek) + ', telat 1,5 jam.'); }
    /* kerusakan muatan */
    var brg = BARANG.filter(function (b) { return b.id === order.brg; })[0], rusak = 0;
    if (bayarUpah && brg) {
      h.j.ruas.forEach(function (r) {
        if (r.laut) return; var k = r.kondisi || (r.tol > 0 ? 'tol' : 'mulus');
        if (Math.random() < r.km / 100 * (RISIKO_RUSAK[k] || 0.01) * brg.rapuh * (m.bekas ? 1.3 : 1)) rusak += 0.1 + Math.random() * 0.2;
      });
      if (brg.busuk && h.jam > 12) rusak += 0.15 + (h.jam - 12) * 0.02;
      rusak = Math.min(0.7, rusak);
    }
    var terima = 0;
    if (bayarUpah) {
      terima = Math.round(order.upah * (1 - rusak) / 5000) * 5000;
      S.bank.saldo += terima; g.KK_MOTOR.catatBank(S, 'Ekspedisi ' + order.barang + ' ke ' + namaKota(order.tujuan), terima);
      m.totalHasil = (m.totalHasil || 0) + terima; S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + terima; S.hariIni.mobil = (S.hariIni.mobil || 0) + terima;
      if (S.bisnisMobil) { S.bisnisMobil.hariIni.trip++; S.bisnisMobil.hariIni.bersih += terima; S.bisnisMobil.total.trip++; S.bisnisMobil.total.bersih += terima; }
      if (rusak > 0.02) kabar.push('Muatan ' + Math.round(rusak * 100) + '% rusak di jalan, upah dipotong.');
    }
    return { ok: true, menit: menit, kabar: kabar, terima: terima, biaya: h.biaya, rusak: rusak, tiba: S.hari + Math.floor((S.menit + menit) / 1440) };
  }
  function cekSiap(S) {
    var m = S.mobil;
    if (!m || !MOBIL().pikap(S)) return 'Ekspedisi antarkota butuh mobil pikap (Gran Max, Carry, Hilux, atau L300).';
    if (MOBIL().disewakan && MOBIL().disewakan(S)) return 'Mobil utama sedang disewakan di Sewa Aset.';
    if (S.ojek && S.ojek.online) return 'Matikan aplikasi driver dulu.';
    if (m.kredit && m.kredit.tunggakan > 0) return 'Pikap masih menunggak cicilan. Lunasi tunggakan dulu.';
    if (m.mogokAir) return 'Mobil sedang mogok kena banjir. Kuras mesin dulu di Garasi.';
    return null;
  }
  function ambil(S, idx) {
    var e = E(S), er = cekSiap(S); if (er) return er;
    if (e.posisi) return 'Pikapmu masih di ' + namaKota(e.posisi) + '. Pulang dulu.';
    var o = tawaran(S).daftar[+idx]; if (!o) return 'Order sudah tidak tersedia.';
    var r = tempuh(S, o, true); if (typeof r === 'string') return r;
    e.posisi = o.tujuan; e.asal = S.kota; e.tawaran = null;
    e.balik = { ada: Math.random() < P_BALIK, muncul: r.tiba + acak(0, 7), order: null };
    e.total.trip++; e.total.bersih += r.terima - r.biaya;
    return { ok: true, menit: r.menit, teks: 'Muatan ' + o.barang + ' (' + o.kg + ' kg) tiba di ' + o.nama + '. Upah +' + rp(r.terima) + ', biaya jalan sekitar ' + rp(r.biaya) + '.' + (r.kabar.length ? ' ' + r.kabar.join(' ') : '') };
  }
  /* muatan balik hanya tampak setelah waktunya; pemain tidak melihat hitungan apa pun */
  function balikTampak(S) {
    var e = E(S); if (!e.posisi || !e.balik || !e.balik.ada || S.hari < e.balik.muncul) return null;
    if (!e.balik.order) {
      var brg = pilihBarang(), kg = Math.min(kapasitasKg(S), acak(brg.kg[0], brg.kg[1]));
      var h = hitung(S, e.posisi, e.asal, kg); if (!h) return null;
      var o = { asal: e.posisi, tujuan: e.asal, nama: namaKota(e.asal), brg: brg.id, barang: brg.nama, kg: kg, km: h.km, jam: h.jam, malam: h.malam, biaya: h.biaya, tol: h.tol, kapal: h.kapal };
      var frac = Math.min(1, kg / Math.max(1, kapasitasKg(S)));
      o.upah = Math.round(Math.max(h.biaya * 1.3, h.km * (3000 + 4500 * frac) * brg.tarif * fh(S) * 0.85) / 5000) * 5000;
      e.balik.order = o;
    }
    return e.balik.order;
  }
  function pulang(S, denganMuatan) {
    var e = E(S), er = cekSiap(S); if (er) return er;
    if (!e.posisi) return 'Pikapmu sudah di rumah.';
    var o = denganMuatan ? balikTampak(S) : null;
    if (denganMuatan && !o) return 'Muatan balik sudah tidak ada.';
    if (!o) { var h0 = hitung(S, e.posisi, e.asal, 0); if (!h0) return 'Rute pulang tidak ditemukan.'; o = { asal: e.posisi, tujuan: e.asal, nama: namaKota(e.asal), barang: 'kosong', brg: '', kg: 0, upah: 0 }; }
    var r = tempuh(S, o, !!denganMuatan); if (typeof r === 'string') return r;
    var asalKota = e.asal; e.posisi = null; e.asal = null; e.balik = null;
    if (denganMuatan) e.total.bersih += r.terima - r.biaya; else e.total.bersih -= r.biaya;
    return { ok: true, menit: r.menit, teks: denganMuatan ? 'Pulang ke ' + namaKota(asalKota) + ' membawa ' + o.barang + '. Upah +' + rp(r.terima) + ', biaya jalan sekitar ' + rp(r.biaya) + '.' + (r.kabar.length ? ' ' + r.kabar.join(' ') : '') : 'Pulang kosong ke ' + namaKota(asalKota) + ', biaya jalan sekitar ' + rp(r.biaya) + '.' + (r.kabar.length ? ' ' + r.kabar.join(' ') : '') };
  }
  function tunggu(S) {
    var e = E(S); if (!e.posisi) return 'Pikapmu sudah di rumah.';
    var biaya = Math.round((120000 + 3 * 15000) * fh(S));
    if (dana(S) < biaya) return 'Uang tidak cukup untuk menginap (' + rp(biaya) + ').';
    bayar(S, biaya, 'Menginap dan makan di ' + namaKota(e.posisi));
    return { ok: true, menit: 1440, teks: 'Menginap di ' + namaKota(e.posisi) + ', biaya ' + rp(biaya) + '. Cari muatan di terminal dan warung.' };
  }
  function perkiraanPulang(S) { var e = E(S); if (!e.posisi) return null; var h = hitung(S, e.posisi, e.asal, 0); return h ? { biaya: h.biaya, jam: h.jam, km: h.km } : null; }

  g.KK_EKSPEDISI = { tawaran: tawaran, ambil: ambil, pulang: pulang, tunggu: tunggu, balikTampak: balikTampak, sedangDiLuar: sedangDiLuar, perkiraanPulang: perkiraanPulang, kapasitasKg: kapasitasKg, posisi: function (S) { return E(S).posisi; }, nama: namaKota, hitung: hitung, UNTUNG_MIN: UNTUNG_MIN, P_BALIK: P_BALIK };
})(window);
