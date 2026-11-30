/* sejarah.js — data ekonomi nyata Indonesia 2020–2026 untuk game (P180).
   Aturan: selama kalender game belum melewati waktu nyata (19 Nov 2026), angka ekonomi
   mengikuti data sejarah. Sesudah itu, aturan bebas (acak) seperti sebelumnya.
   Sumber: BPS (inflasi Desember y-o-y), Kemnaker (rata-rata UMP), Pertamina/detik/CNBC/CNN (harga BBM).
   Yang bertanda "perkiraan" belum terverifikasi persis per tanggal. */
(function (g) {
  'use strict';
  var HARI = 864e5;
  function dn(y, m, d) { return Math.floor(Date.UTC(y, m - 1, d) / HARI); }
  var AKHIR_NYATA = dn(2026, 11, 19);

  /* inflasi tahunan BPS (y-o-y Desember), persen */
  var INFLASI = { 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57, 2025: 2.92, 2026: 2.9 /* 2026: perkiraan, tahun belum selesai */ };
  /* kenaikan rata-rata UMP nasional pada tahun tsb (Kemnaker), persen */
  var UMP = { 2021: 0.57, 2022: 1.41, 2023: 7.26, 2024: 3.65, 2025: 6.5, 2026: 5.91 };

  /* Pertamax Jawa-Bali: [tanggal berlaku, harga]. 2020 dan akhir 2022 = perkiraan. */
  var PERTAMAX = [
    [dn(2020, 1, 1), 9850], [dn(2020, 3, 1), 9000], [dn(2022, 4, 1), 12500], [dn(2022, 9, 3), 14500], [dn(2022, 12, 1), 13900],
    [dn(2023, 1, 3), 12800], [dn(2023, 3, 1), 13300], [dn(2023, 5, 1), 12500], [dn(2023, 9, 1), 13300], [dn(2023, 10, 1), 14000],
    [dn(2024, 1, 1), 12950], [dn(2024, 8, 1), 13700], [dn(2024, 11, 1), 12100], [dn(2025, 1, 1), 12500], [dn(2025, 4, 1), 12400],
    [dn(2025, 10, 1), 12750], [dn(2026, 1, 1), 12350], [dn(2026, 6, 10), 16250], [dn(2026, 8, 1), 15950]
  ];
  var PERTALITE = [[dn(2020, 1, 1), 7650], [dn(2022, 9, 3), 10000]];
  var SOLAR = [[dn(2020, 1, 1), 5150], [dn(2022, 9, 3), 6800]];
  /* Turbo/Dexlite/Dex sebelum 10 Jun 2026: kelipatan Pertamax (Jan 2026: 13.400/13.500/13.600 vs 12.350) = perkiraan */
  var RASIO = { turbo: 1.085, dexlite: 1.093, dex: 1.1 };

  function cari(tabel, n) {
    var h = tabel[0][1];
    for (var i = 0; i < tabel.length; i++) { if (tabel[i][0] <= n) h = tabel[i][1]; else break; }
    return h;
  }
  /* harga per liter pada hari n (nomor hari) untuk jenis & wilayah; null bila di luar rentang sejarah */
  function bbm(n, jenis, wil) {
    if (n == null || n > AKHIR_NYATA || n < dn(2020, 1, 1)) return null;
    var N = g.KK_NYATA && g.KK_NYATA.bbm, rg = N && N[wil] && N[wil].pertamax ? N[wil].pertamax / N.jawa.pertamax : 1;
    if (jenis === 'pertalite') return cari(PERTALITE, n);
    if (jenis === 'solar') return cari(SOLAR, n);
    var px = cari(PERTAMAX, n);
    if (jenis === 'pertamax') return Math.round(px * rg / 50) * 50;
    if (!N || !N.jawa[jenis]) return null;
    if (n >= dn(2026, 6, 10)) return Math.round(N[wil][jenis] * (px / N.jawa.pertamax) / 50) * 50;
    return Math.round(px * (RASIO[jenis] || 1) * rg / 50) * 50;
  }
  function inflasiTahun(thn) { return INFLASI[thn] != null ? INFLASI[thn] / 100 : null; }
  function umpTahun(thn) { return UMP[thn] != null ? UMP[thn] / 100 : null; }

  /* indeks harga konsumen (Des 2019 = 100), interpolasi linear antar akhir tahun; basis penyesuaian harga katalog (Nov 2026) */
  var IHK = { 2019: 100 };
  (function () { var v = 100; for (var y = 2020; y <= 2026; y++) { v *= 1 + INFLASI[y] / 100; IHK[y] = v; } })();
  function ihk(n) {
    var t = new Date(n * HARI), y = t.getUTCFullYear(), awal = Date.UTC(y, 0, 1) / HARI, pj = (Date.UTC(y + 1, 0, 1) - Date.UTC(y, 0, 1)) / HARI;
    var a = IHK[y - 1] != null ? IHK[y - 1] : IHK[2026], b = IHK[y] != null ? IHK[y] : a * 1.03;
    return a + (b - a) * (n - awal) / pj;
  }
  /* pengali harga untuk hari n relatif harga katalog (Nov 2026). Tahap berikutnya dipakai untuk kendaraan dkk. */
  function faktorHarga(n) { return ihk(Math.min(n, AKHIR_NYATA)) / ihk(AKHIR_NYATA); }

  /* P196: faktor upah (UMP nasional, berlaku tiap 1 Januari) relatif upah 2026. Katalog gaji/UMK berbasis 2026. */
  function faktorUpah(n) {
    if (n > AKHIR_NYATA) return 1;
    var y = new Date(Math.max(n, dn(2020, 1, 1)) * HARI).getUTCFullYear(), f = 1;
    for (var t = y + 1; t <= 2026; t++) f *= 1 + (UMP[t] || 0) / 100;
    return 1 / f;
  }
  /* P196: kenaikan tarif cukai hasil tembakau (rata-rata, PMK) dan perkiraan terusan ke harga eceran 85% */
  var CUKAI = { 2021: 12.5, 2022: 12, 2023: 10, 2024: 10, 2025: 0, 2026: 0 };
  function faktorRokok(n) {
    if (n > AKHIR_NYATA) return 1;
    var y = new Date(Math.max(n, dn(2020, 1, 1)) * HARI).getUTCFullYear(), f = 1;
    for (var t = y + 1; t <= 2026; t++) f *= 1 + (CUKAI[t] || 0) * 0.85 / 100;
    return 1 / f;
  }
  /* faktor harga untuk state S: sejarah sampai 19 Nov 2026, sesudahnya mengikuti indeks inflasi game */
  function fh(S) { if (!S || S.hari == null) return 1; return S.hari > AKHIR_NYATA ? ((S.eko && S.eko.inflasi) || 1) : faktorHarga(S.hari); }
  function fu(S) { if (!S || S.hari == null) return 1; return S.hari > AKHIR_NYATA ? ((S.eko && S.eko.umkMult) || 1) : faktorUpah(S.hari); }

  /* Katalog berharga basis Nov 2026 yang ikut disesuaikan. Modul mendaftarkan katalog lokalnya lewat daftar(). */
  var DAFTAR = [];
  function daftar(wadah, kunci, jenis) { if (wadah) DAFTAR.push({ w: wadah, k: kunci || ['harga'], j: jenis || 'harga' }); terakhir = null; }
  (g.KK_SKALA_ANTRE || []).forEach(function (x) { DAFTAR.push({ w: x[0], k: x[1] || ['harga'], j: x[2] || 'harga' }); });
  function langkah(v) { v = Math.abs(v); return v < 100 ? 0.5 : v < 1000 ? 5 : v < 10000 ? 100 : v < 100000 ? 500 : v < 1e6 ? 1000 : v < 1e8 ? 50000 : 500000; }
  function aturNilai(o, kunci, f, bulat) {
    if (!o || typeof o[kunci] !== 'number') return; var d = '_d_' + kunci; if (o[d] == null) o[d] = o[kunci];
    if (o[d] === 0) return; var st = bulat || langkah(o[d]);
    o[kunci] = Math.max(st, Math.round(o[d] * f / st) * st);
  }
  function tiapIsi(w, fn) { if (Array.isArray(w)) w.forEach(function (x) { if (x && typeof x === 'object') fn(x); }); else if (w && typeof w === 'object') Object.keys(w).forEach(function (k) { if (w[k] && typeof w[k] === 'object' && !Array.isArray(w[k])) fn(w[k]); }); }

  /* Sesuaikan harga katalog (basis Nov 2026) ke tahun game. Idempoten, dasar disimpan sekali. */
  var terakhir = null;
  function terapkan(S) {
    var N = g.KK_NYATA; if (!N || !S || S.hari == null) return;
    var f = Math.round(fh(S) * 1000) / 1000, fw = Math.round(fu(S) * 1000) / 1000, fr = Math.round((S.hari > AKHIR_NYATA ? f : faktorRokok(S.hari)) * 1000) / 1000;
    if (S.eko && S.hari <= AKHIR_NYATA) { S.eko.umkMult = fw; S.eko.inflasi = 1; }
    var kunciT = f + '|' + fw + '|' + fr + '|' + DAFTAR.length; if (kunciT === terakhir) return; terakhir = kunciT;
    function atur(o, kunci, bulat) { aturNilai(o, kunci, f, bulat); }
    function aturL(w, kunci, faktor) { tiapIsi(w, function (o) { kunci.forEach(function (k) { aturNilai(o, k, faktor); }); }); }
    (N.motor || []).forEach(function (o) { atur(o, 'harga', 50000); });
    (N.mobil || []).forEach(function (o) { atur(o, 'harga', 500000); });
    (N.motorBekas || []).forEach(function (o) { atur(o, 'min', 100000); atur(o, 'maks', 100000); });
    (N.mobilBekas || []).forEach(function (o) { atur(o, 'min', 500000); atur(o, 'maks', 500000); });
    (N.kota || []).forEach(function (o) { atur(o, 'kos', 25000); atur(o, 'makan', 500); aturNilai(o, 'umk', fw, 1000); });
    /* P196: kebutuhan harian, jasa, sekolah, properti, perawatan kendaraan, angkutan, rokok, gaji pasangan */
    aturL(N.makanan, ['harga'], f); aturL(N.minuman, ['harga'], f); aturL(N.barangRumah, ['harga', 'sewaHarian'], f);
    aturL(N.paketData && N.paketData.kuota, ['harga'], f); if (N.paketData && N.paketData.wifiRumah) { aturNilai(N.paketData.wifiRumah, 'pasang', f); aturNilai(N.paketData.wifiRumah, 'hargaBulan', f); }
    aturL(N.aksesoris, ['harga'], f); aturL(N.apotek, ['harga'], f); aturL(N.pasarPokok, ['harga'], f);
    if (N.rentalPsConfig) { ['hargaTvUnit', 'gajiPenjaga', 'modalStokMinum', 'hargaJualMinum'].forEach(function (k) { aturNilai(N.rentalPsConfig, k, k === 'gajiPenjaga' ? fw : f); }); aturL(N.rentalPsConfig.lokasi, ['sewaBulan', 'biayaBuka'], f); if (N.rentalPsConfig.tarifDefault) Object.keys(N.rentalPsConfig.tarifDefault).forEach(function (k) { aturNilai(N.rentalPsConfig.tarifDefault, k, f); }); }
    aturL(N.rumahTangga, ['dasar', 'perAnak'], f); aturL(N.pendidikanPasangan, ['ukt'], f); aturL(N.sekolahAnak, ['pangkal', 'spp'], f);
    aturL(N.aktivitasAkhirPekan, ['biaya'], f); aturL(N.kerjaPasangan, ['gaji'], fw);
    if (N.makanOjol) aturNilai(N.makanOjol, 'ongkir', f); if (N.kurir) { aturNilai(N.kurir, 'dasar', f); aturNilai(N.kurir, 'perKm', f); }
    if (typeof N.ojekKos === 'number') { if (N._d_ojekKos == null) N._d_ojekKos = N.ojekKos; N.ojekKos = Math.round(N._d_ojekKos * f / 500) * 500; }
    if (N.asetUsaha) Object.keys(N.asetUsaha).forEach(function (k) { aturNilai(N.asetUsaha, k, f); });
    if (N.properti) { aturNilai(N.properti, 'jasaPindahan', f); if (N.properti.kota) tiapIsi(N.properti.kota, function (o) { ['subsidi', 'komersial', 'mewah', 'tanahM2'].forEach(function (k) { aturNilai(o, k, f); }); }); }
    [N.rawat, N.rawatMobil].forEach(function (r) { if (!r) return; ['oli', 'servis'].forEach(function (k) { aturNilai(r, k, f); }); if (r.banHarga) Object.keys(r.banHarga).forEach(function (k) { aturNilai(r.banHarga, k, f); }); });
    if (N.bisnisMobil) { if (N.bisnisMobil.ruteTravel) Object.keys(N.bisnisMobil.ruteTravel).forEach(function (k) { aturL(N.bisnisMobil.ruteTravel[k], ['ongkos'], f); }); aturL(N.bisnisMobil.angkutan, ['bayar'], f); }
    aturL(N.rokokLegal, ['harga', 'eceran'], fr); if (N.rokokIlegal) Object.keys(N.rokokIlegal).forEach(function (k) { aturL(N.rokokIlegal[k], ['harga', 'eceran'], fr); });
    /* katalog modul (salon, pakaian, hotel, wisata, bahan kopi, peralatan, dll.) */
    DAFTAR.forEach(function (x) { aturL(x.w, x.k, x.j === 'upah' ? fw : x.j === 'rokok' ? fr : f); });
    if (g.KK_DUNIA && g.KK_DUNIA.terapkanHarga && S.dunia) g.KK_DUNIA.terapkanHarga(S);
  }

  /* P196: harga satuan basis Nov 2026 menjadi harga di tahun game, dibulatkan wajar */
  g.KK_HARGA = function (S, n) { var st = langkah(n); return Math.max(st, Math.round(n * fh(S) / st) * st); };
  /* P196: jangkar harga pasar nyata (Logam Mulia Antam, BEI, CoinGecko/CoinMarketCap via berita Bisnis, Kontan, Katadata, CNBC).
     Emas = rupiah per gram; saham = rupiah per lembar (BBCA disesuaikan split 1:5 Okt 2021, BMRI split 2:1 Apr 2023); kripto = rupiah per koin; usd = rupiah per dolar.
     Titik di antaranya diinterpolasi log-linear; sebagian titik antara tahun = perkiraan. Sebelum tanggal pertama: belum ada (SOL baru Apr 2020). */
  function T(y, m, d, v) { return [dn(y, m, d), v]; }
  var PASAR = {
    emas: [T(2020, 1, 1, 762000), T(2020, 8, 7, 1065000), T(2021, 1, 1, 960000), T(2022, 1, 1, 935000), T(2023, 1, 1, 1026000), T(2024, 1, 1, 1130000), T(2025, 1, 1, 1520000), T(2025, 10, 20, 2487000), T(2026, 1, 1, 2488000), T(2026, 2, 28, 3080000), T(2026, 11, 19, 2520000)],
    bbca: [T(2020, 1, 1, 6685), T(2020, 3, 24, 5505), T(2021, 1, 1, 6770), T(2022, 1, 1, 7300), T(2023, 1, 1, 8550), T(2024, 1, 1, 9400), T(2025, 1, 1, 9675), T(2026, 1, 1, 8025), T(2026, 11, 9, 5325), T(2026, 11, 19, 5300)],
    bbri: [T(2020, 1, 1, 4400), T(2020, 3, 24, 2440), T(2021, 1, 1, 4170), T(2022, 1, 1, 4110), T(2023, 1, 1, 4940), T(2024, 1, 1, 5725), T(2025, 1, 1, 4080), T(2026, 1, 1, 3690), T(2026, 11, 9, 2820), T(2026, 11, 19, 2800)],
    bmri: [T(2020, 1, 1, 3838), T(2020, 3, 24, 2000), T(2021, 1, 1, 3163), T(2022, 1, 1, 3513), T(2023, 1, 1, 4963), T(2024, 1, 1, 6050), T(2025, 1, 1, 5700), T(2026, 1, 1, 5100), T(2026, 11, 10, 3750), T(2026, 11, 19, 3700)],
    tlkm: [T(2020, 1, 1, 3970), T(2020, 3, 24, 2800), T(2021, 1, 1, 3310), T(2022, 1, 1, 4040), T(2023, 1, 1, 3750), T(2024, 1, 1, 3950), T(2025, 1, 1, 2710), T(2026, 1, 1, 3470), T(2026, 11, 9, 2050), T(2026, 11, 19, 2000)],
    asii: [T(2020, 1, 1, 6925), T(2020, 3, 24, 3800), T(2021, 1, 1, 6025), T(2022, 1, 1, 5700), T(2023, 1, 1, 5700), T(2024, 1, 1, 5650), T(2025, 1, 1, 4900), T(2026, 1, 1, 6000), T(2026, 11, 9, 5150), T(2026, 11, 19, 5000)],
    antm: [T(2020, 1, 1, 840), T(2020, 3, 24, 400), T(2021, 1, 1, 1935), T(2022, 1, 1, 2250), T(2023, 1, 1, 1985), T(2024, 1, 1, 1705), T(2025, 1, 1, 1525), T(2026, 1, 1, 3190), T(2026, 11, 4, 2600), T(2026, 11, 19, 2550)],
    btc: [T(2020, 1, 1, 100e6), T(2020, 3, 13, 74e6), T(2021, 1, 1, 407e6), T(2021, 11, 10, 951e6), T(2022, 1, 1, 671e6), T(2022, 11, 21, 251e6), T(2023, 1, 1, 259e6), T(2024, 1, 1, 655e6), T(2025, 1, 1, 1513e6), T(2025, 10, 6, 2046e6), T(2026, 1, 1, 1470e6), T(2026, 2, 24, 1082e6), T(2026, 11, 9, 1346e6), T(2026, 11, 19, 1167e6)],
    eth: [T(2020, 1, 1, 1.81e6), T(2020, 3, 13, 1.6e6), T(2021, 1, 1, 10.3e6), T(2021, 11, 10, 68e6), T(2022, 1, 1, 52.8e6), T(2022, 6, 18, 14.8e6), T(2023, 1, 1, 18.7e6), T(2024, 1, 1, 35.4e6), T(2025, 1, 1, 54e6), T(2025, 8, 24, 80e6), T(2026, 1, 1, 49.6e6), T(2026, 2, 24, 31.3e6), T(2026, 11, 11, 37.1e6), T(2026, 11, 19, 33e6)],
    sol: [T(2020, 4, 10, 14800), T(2021, 1, 1, 21000), T(2021, 11, 6, 3.67e6), T(2022, 1, 1, 2.43e6), T(2022, 12, 29, 155000), T(2024, 1, 1, 1.56e6), T(2025, 1, 1, 3.06e6), T(2026, 1, 1, 2.09e6), T(2026, 2, 24, 1.32e6), T(2026, 11, 9, 1.56e6), T(2026, 11, 19, 1.27e6)],
    usd: [T(2020, 1, 1, 13900), T(2020, 3, 23, 16575), T(2020, 6, 1, 14100), T(2021, 1, 1, 14050), T(2022, 1, 1, 14270), T(2022, 10, 31, 15600), T(2023, 1, 1, 15600), T(2024, 1, 1, 15400), T(2024, 6, 20, 16450), T(2025, 1, 1, 16100), T(2025, 4, 7, 16950), T(2026, 1, 1, 16700), T(2026, 11, 9, 18110), T(2026, 11, 19, 18100)]
  };
  PASAR.usdt = PASAR.usd;
  /* harga pasar nyata pada hari n; null bila di luar sejarah (sesudah 19 Nov 2026 atau sebelum aset ada) */
  function pasar(id, n) {
    var t = PASAR[id]; if (!t || n == null || n > AKHIR_NYATA || n < t[0][0]) return null;
    for (var i = 1; i < t.length; i++) if (n <= t[i][0]) { var a = t[i - 1], b = t[i], u = (n - a[0]) / Math.max(1, b[0] - a[0]); return a[1] * Math.pow(b[1] / a[1], u); }
    return t[t.length - 1][1];
  }
  function adaPasar(id) { return !!PASAR[id]; }
  function mulaiPasar(id) { return PASAR[id] ? PASAR[id][0][0] : null; }

  g.KK_SEJARAH = { pasar: pasar, adaPasar: adaPasar, mulaiPasar: mulaiPasar, daftar: daftar, fh: fh, fu: fu, faktorUpah: faktorUpah, faktorRokok: faktorRokok, terapkan: terapkan, bbm: bbm, inflasiTahun: inflasiTahun, umpTahun: umpTahun, ihk: ihk, faktorHarga: faktorHarga, AKHIR_NYATA: AKHIR_NYATA };
})(typeof window !== 'undefined' ? window : globalThis);
