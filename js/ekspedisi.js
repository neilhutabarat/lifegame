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

  /* ---------- perjalanan langsung (tanpa teleport): rencana + peristiwa sepanjang rute ---------- */
  var SINGGAH = {
    umum: ['Pasar desa', 'Warung kopi pinggir jalan', 'Masjid', 'Bengkel tambal ban', 'Rumah makan Padang', 'Pos ronda', 'Sekolah dasar'],
    sawit: ['Kebun sawit', 'Pabrik kelapa sawit', 'Truk TBS antre di timbangan'],
    sungai: ['Jembatan sungai', 'Dermaga perahu motor', 'Pasar terapung kecil'],
    gunung: ['Tanjakan berkelok', 'Kebun karet di lereng', 'Warung jagung bakar'],
    pantai: ['Tambak udang', 'Pasar ikan', 'Pantai di kejauhan'],
    danau: ['Tepi danau', 'Keramba ikan'],
    kota: ['Lampu merah pusat kota', 'Ruko berjajar', 'Minimarket'],
    sawah: ['Hamparan sawah', 'Penggilingan padi', 'Petani menjemur gabah di pinggir jalan']
  };
  function W() { return g.KK_WILAYAH; }
  function titikKab(id) { var w = W(); return w && w.titikAwal ? w.titikAwal(id) : null; }
  function namaLok(asalT, tujT, u) {
    var w = W(); if (!w || !w.titikAntara || !asalT || !tujT) return '';
    var t = w.titikAntara(asalT, tujT, u); if (!t) return '';
    return t.desa ? (t.desa + (t.kecNama ? ', Kec. ' + t.kecNama : '')) : (t.kecNama || t.kabNama || '');
  }
  function pilih(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function rencana(S, order, bawa, asalT) {
    var m = S.mobil, h = hitung(S, order.asal, order.tujuan, order.kg); if (!h) return 'Rute tidak ditemukan.';
    if (dana(S) < h.biaya) return 'Uang jalan kurang. Perjalanan ini butuh sekitar ' + rp(h.biaya) + ' (BBM, tol, kapal, makan, penginapan).';
    var tujT = titikKab(order.tujuan) || { kabId: order.tujuan, kabNama: namaKota(order.tujuan) };
    asalT = asalT || titikKab(order.asal);
    bayar(S, h.tol + h.kapal, 'Tol dan kapal ekspedisi');
    bayar(S, h.makan + h.inap, 'Bekal makan dan penginapan ekspedisi');
    var hBbm = g.KK_MOTOR.hargaBbm(S, m.bbm || 'pertalite'), tangkiL = Math.max(1, m.tangki || 43);
    var punyaL = Math.max(0, Math.min(1, Number(m.isi) || 0)) * tangkiL;
    var ev = [], tambah = 0, kmTot = Math.max(1, h.km), kmJalan = 0;
    function uKm(km) { return Math.max(0.02, Math.min(0.97, km / kmTot)); }
    /* BBM: berkurang bertahap; bila kurang, mampir SPBU saat tangki hampir kering */
    var bbmAwal = Math.min(punyaL, h.liter) / tangkiL, kurangL = h.liter - punyaL;
    if (kurangL > 0) {
      var uSp = Math.max(0.05, Math.min(0.9, punyaL / h.liter * 0.92));
      ev.push({ u: uSp, jenis: 'spbu', liter: tangkiL, sisaPakai: kurangL / tangkiL, harga: hBbm, menit: 15 });
      tambah += 15;
    }
    /* singgahan menurut ruas */
    h.j.ruas.forEach(function (r, i) {
      var ke = h.j.simpul[i + 1], kotaK = R.kota[ke] || {}, tema = kotaK.tema || 'umum';
      if (r.laut) { ev.push({ u: uKm(kmJalan + r.km * 0.1), jenis: 'info', teks: '⛴️ Naik kapal feri menyeberang ke ' + namaKota(ke) + ' (sekitar ' + (r.jam || 2) + ' jam).' }); kmJalan += r.km; return; }
      if (i > 0) ev.push({ u: uKm(kmJalan + 1), jenis: 'info', teks: '🪧 Masuk ' + namaKota(h.j.simpul[i]) + (r.jalan ? ', lanjut lewat ' + r.jalan : '') + '.' });
      var n = Math.max(0, Math.floor(r.km / 70));
      for (var k = 0; k < n; k++) {
        var kmP = kmJalan + r.km * (k + 0.5) / n, uP = uKm(kmP);
        var daftar = SINGGAH.umum.concat(SINGGAH[tema] || [], Math.random() < 0.5 ? SINGGAH.sawah : []);
        var lok = namaLok(asalT, tujT, uP);
        ev.push({ u: uP, jenis: 'info', teks: '📍 ' + pilih(daftar) + (lok ? ' di ' + lok : '') + '.' });
      }
      var kond = r.kondisi || (r.tol > 0 ? 'tol' : 'mulus');
      if (kond === 'rusak' || kond === 'tanah') ev.push({ u: uKm(kmJalan + r.km * 0.3), jenis: 'info', teks: '🕳️ Jalan ' + (kond === 'tanah' ? 'tanah berlumpur' : 'rusak berlubang') + ' sepanjang ' + Math.round(r.km) + ' km. Pelan-pelan, muatan bisa rusak.' });
      kmJalan += r.km;
    });
    /* istirahat tiap sekitar 3 jam menyetir, menginap bila perjalanan panjang */
    var jamSetir = h.jam;
    for (var jj = 3; jj < jamSetir; jj += 3) ev.push({ u: Math.min(0.95, jj / jamSetir), jenis: 'istirahat', menit: 20, teks: '☕ Istirahat 20 menit di warung pinggir jalan' });
    for (var mm = 1; mm <= h.malam; mm++) ev.push({ u: Math.min(0.95, mm / (h.malam + 1)), jenis: 'inap', teks: '🛏️ Menginap di losmen pinggir jalan, lanjut besok pagi.' });
    /* risiko di jalan */
    var telat = MOBIL().telatServis ? MOBIL().telatServis(S) : 0, pBan = 0;
    h.j.ruas.forEach(function (r) { var k = r.kondisi || (r.tol > 0 ? 'tol' : 'mulus'); pBan += r.km * 0.0010 * ((R.kondisiJalan[k] || {}).risikoBan || 1); });
    if (Math.random() < pBan) { ev.push({ u: 0.15 + Math.random() * 0.7, jenis: 'biaya', biaya: acak(6, 12) * 10000, menit: 45, teks: '🛞 Ban bocor kena paku. Tambal di bengkel terdekat' }); tambah += 45; }
    if (Math.random() < h.km * 0.00004 + telat / 2500 * 0.01) { ev.push({ u: 0.2 + Math.random() * 0.6, jenis: 'biaya', biaya: acak(3, 6) * 100000, menit: 90, teks: '🔧 Mesin mogok. Derek dan bengkel' }); tambah += 90; }
    var brg = BARANG.filter(function (b) { return b.id === order.brg; })[0], rusak = 0;
    if (bawa && brg) {
      var kmR = 0;
      h.j.ruas.forEach(function (r) {
        if (!r.laut) { var k = r.kondisi || (r.tol > 0 ? 'tol' : 'mulus');
          if (Math.random() < r.km / 100 * (RISIKO_RUSAK[k] || 0.01) * brg.rapuh * (m.bekas ? 1.3 : 1)) { var rr = 0.1 + Math.random() * 0.2; rusak += rr; ev.push({ u: uKm(kmR + r.km * Math.random()), jenis: 'info', teks: '📦 Guncangan keras! Sebagian muatan ' + brg.nama.toLowerCase() + ' rusak.' }); } }
        kmR += r.km;
      });
      if (brg.busuk && h.jam > 12) rusak += 0.15 + (h.jam - 12) * 0.02;
      rusak = Math.min(0.7, rusak);
    }
    ev.sort(function (a, b) { return a.u - b.u; });
    var ruasU = [], kmA = 0;
    h.j.ruas.forEach(function (r, i) { var k = r.laut ? 'laut' : (r.kondisi || (r.tol > 0 ? 'tol' : 'mulus')), kt = R.kota[h.j.simpul[i + 1]] || {}; ruasU.push({ u0: kmA / kmTot, u1: (kmA + r.km) / kmTot, k: k, tema: kt.tema || '', km: r.km }); kmA += r.km; });
    m.km += h.km;
    return { ruasU: ruasU, menit: h.menit + tambah, km: h.km, biaya: h.biaya, bbmAwal: bbmAwal, asalT: asalT, tujT: tujT, peristiwa: ev, rusak: rusak, order: order, bawa: !!bawa };
  }
  function cekSiap(S) {
    var m = S.mobil;
    if (!m || !MOBIL().pikap(S)) return 'Ekspedisi antarkota butuh mobil pikap (Gran Max, Carry, Hilux, atau L300).';
    if (MOBIL().disewakan && MOBIL().disewakan(S)) return 'Mobil utama sedang disewakan di Sewa Aset.';
    if (S.ojek && S.ojek.online) return 'Matikan aplikasi driver dulu.';
    if (S.travel && S.travel.aktif) return 'Selesaikan Travel dulu.';
    if (m.kredit && m.kredit.tunggakan > 0) return 'Pikap masih menunggak cicilan. Lunasi tunggakan dulu.';
    if (m.mogokAir) return 'Mobil sedang mogok kena banjir. Kuras mesin dulu di Garasi.';
    return null;
  }
  function lokasiPemain(S) { return g.KK_OJEK && g.KK_OJEK.lokasiSekarang ? g.KK_OJEK.lokasiSekarang(S) : null; }
  function pemainDekatPikap(S) {
    var e = E(S), lp = lokasiPemain(S), kab = lp && lp.kabId, letak = e.posisi || S.kota;
    if (!kab || kab === letak) return null;
    return 'Kamu tidak sedang bersama pikapmu (pikap ada di ' + namaKota(letak) + '). Datangi dulu.';
  }
  /* berangkat: kembalikan rencana untuk dijalankan sebagai perjalanan langsung */
  function berangkat(S, mode, idx) {
    var e = E(S), er = cekSiap(S) || pemainDekatPikap(S); if (er) return er;
    var order = null, bawa = true;
    if (mode === 'ambil') {
      if (e.posisi) return 'Pikapmu masih di ' + namaKota(e.posisi) + '. Pulang dulu.';
      order = tawaran(S).daftar[+idx]; if (!order) return 'Order sudah tidak tersedia.';
    } else {
      if (!e.posisi) return 'Pikapmu sudah di rumah.';
      if (mode === 'balik') { order = balikTampak(S); if (!order) return 'Muatan balik sudah tidak ada.'; }
      else { bawa = false; order = { asal: e.posisi, tujuan: e.asal, nama: namaKota(e.asal), barang: 'kosong', brg: '', kg: 0, upah: 0 }; }
    }
    var lp = lokasiPemain(S);
    var rc = rencana(S, order, bawa, lp && lp.lat != null ? lp : null); if (typeof rc === 'string') return rc;
    rc.mode = mode; e.tawaran = null;
    return { ok: true, rencana: rc, teks: (mode === 'ambil' ? '🚚 Berangkat membawa ' + order.barang + ' (' + order.kg + ' kg) ke ' + order.nama : mode === 'balik' ? '🚚 Pulang membawa muatan balik ke ' + order.nama : '🚚 Pulang kosong ke ' + order.nama) + ' (' + Math.round(rc.km) + ' km). Uang jalan sudah dibayar.' };
  }
  /* dipanggil tiap langkah perjalanan: munculkan peristiwa yang sudah terlewati */
  function langkah(S, T, u) {
    var rc = T.ekspedisi, out = []; if (!rc || !rc.peristiwa) return out;
    rc.peristiwa.forEach(function (p) {
      if (p.sudah || u < p.u) return; p.sudah = true;
      if (p.jenis === 'spbu') {
        var biaya = Math.round(p.liter * p.harga / 100) * 100; bayar(S, biaya, 'BBM SPBU di jalan (ekspedisi)');
        S.hariIni.bensin = (S.hariIni.bensin || 0) + biaya;
        if (S.mobil) S.mobil.isi = 1; T.bbmSisa = p.sisaPakai; T.bbmTarget = 'mobil';
        out.push('⛽ Tangki hampir kering. Isi penuh ' + Math.round(p.liter) + ' L di SPBU' + (namaLok(rc.asalT, rc.tujT, u) ? ' dekat ' + namaLok(rc.asalT, rc.tujT, u) : '') + ', ' + rp(biaya) + '.');
      } else if (p.jenis === 'biaya') {
        var dib = bayar(S, p.biaya, p.teks); S.hariIni.bengkel = (S.hariIni.bengkel || 0) + dib;
        out.push(p.teks + ' ' + rp(dib) + '.');
      } else if (p.jenis === 'istirahat') {
        if (S.diri) S.diri.stamina = Math.min(g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100, (S.diri.stamina || 0) + 8);
        out.push(p.teks + (namaLok(rc.asalT, rc.tujT, u) ? ' di ' + namaLok(rc.asalT, rc.tujT, u) : '') + '. Stamina pulih sedikit.');
      } else if (p.jenis === 'inap') {
        if (S.diri) S.diri.stamina = Math.min(g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100, (S.diri.stamina || 0) + 45);
        out.push(p.teks);
      } else out.push(p.teks);
    });
    return out;
  }
  /* tiba di tujuan */
  function tiba(S, T) {
    var e = E(S), rc = T.ekspedisi, o = rc.order, terima = 0, teks;
    if (rc.bawa) {
      terima = Math.round(o.upah * (1 - rc.rusak) / 5000) * 5000;
      S.bank.saldo += terima; g.KK_MOTOR.catatBank(S, 'Ekspedisi ' + o.barang + ' ke ' + namaKota(o.tujuan), terima);
      var m = S.mobil; if (m) m.totalHasil = (m.totalHasil || 0) + terima;
      S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + terima; S.hariIni.mobil = (S.hariIni.mobil || 0) + terima;
      if (S.bisnisMobil) { S.bisnisMobil.hariIni.trip++; S.bisnisMobil.hariIni.bersih += terima; S.bisnisMobil.total.trip++; S.bisnisMobil.total.bersih += terima; }
    }
    e.total.bersih += terima - rc.biaya;
    var potong = rc.bawa && rc.rusak > 0.02 ? ' Muatan ' + Math.round(rc.rusak * 100) + '% rusak, upah dipotong.' : '';
    if (rc.mode === 'ambil') {
      e.posisi = o.tujuan; e.asal = S.kota; e.total.trip++;
      e.balik = { ada: Math.random() < P_BALIK, muncul: S.hari + acak(0, 7), order: null };
      teks = '📦 Muatan ' + o.barang + ' diterima di ' + o.nama + '. Upah +' + rp(terima) + '.' + potong;
    } else {
      e.posisi = null; e.asal = null; e.balik = null;
      teks = rc.bawa ? '🏠 Tiba di ' + o.nama + ' membawa muatan balik. Upah +' + rp(terima) + '.' + potong : '🏠 Tiba di ' + o.nama + ' (pulang kosong).';
    }
    return { teks: teks, diRumah: rc.mode !== 'ambil', titik: rc.tujT };
  }
  /* pikap dibawa pulang lewat Peta & Pergi: anggap pulang kosong */
  function cekTibaRumah(S, T) {
    var e = E(S); if (!e.posisi || !T || T.kend !== 'mobil' || !T.tujuanTitik) return;
    if (T.tujuanTitik.kabId === e.asal) { e.posisi = null; e.asal = null; e.balik = null; }
    else if (T.tujuanTitik.kabId && R.kota[T.tujuanTitik.kabId]) e.posisi = T.tujuanTitik.kabId;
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
  function tunggu(S) {
    var e = E(S); if (!e.posisi) return 'Pikapmu sudah di rumah.';
    var biaya = Math.round((120000 + 3 * 15000) * fh(S));
    if (dana(S) < biaya) return 'Uang tidak cukup untuk menginap (' + rp(biaya) + ').';
    bayar(S, biaya, 'Menginap dan makan di ' + namaKota(e.posisi));
    return { ok: true, menit: 1440, teks: 'Menginap di ' + namaKota(e.posisi) + ', biaya ' + rp(biaya) + '. Cari muatan di terminal dan warung.' };
  }
  function perkiraanPulang(S) { var e = E(S); if (!e.posisi) return null; var h = hitung(S, e.posisi, e.asal, 0); return h ? { biaya: h.biaya, jam: h.jam, km: h.km } : null; }

  g.KK_EKSPEDISI = { tawaran: tawaran, berangkat: berangkat, langkah: langkah, tiba: tiba, cekTibaRumah: cekTibaRumah, tunggu: tunggu, balikTampak: balikTampak, sedangDiLuar: sedangDiLuar, perkiraanPulang: perkiraanPulang, kapasitasKg: kapasitasKg, posisi: function (S) { return E(S).posisi; }, nama: namaKota, hitung: hitung, UNTUNG_MIN: UNTUNG_MIN, P_BALIK: P_BALIK };
})(window);
