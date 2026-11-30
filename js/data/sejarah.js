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

  /* Sesuaikan harga katalog (basis Nov 2026) ke tahun game: kendaraan baru/bekas, kos, makan. Idempoten, dasar disimpan sekali. */
  var terakhir = null;
  function terapkan(S) {
    var N = g.KK_NYATA; if (!N || !S || S.hari == null) return;
    var f = Math.round(faktorHarga(S.hari) * 1000) / 1000; if (f === terakhir) return; terakhir = f;
    function atur(o, kunci, bulat) {
      if (o[kunci] == null) return; var d = '_d_' + kunci; if (o[d] == null) o[d] = o[kunci];
      o[kunci] = Math.round(o[d] * f / bulat) * bulat;
    }
    (N.motor || []).forEach(function (o) { atur(o, 'harga', 50000); });
    (N.mobil || []).forEach(function (o) { atur(o, 'harga', 500000); });
    (N.motorBekas || []).forEach(function (o) { atur(o, 'min', 100000); atur(o, 'maks', 100000); });
    (N.mobilBekas || []).forEach(function (o) { atur(o, 'min', 500000); atur(o, 'maks', 500000); });
    (N.kota || []).forEach(function (o) { atur(o, 'kos', 25000); atur(o, 'makan', 500); });
  }

  g.KK_SEJARAH = { terapkan: terapkan, bbm: bbm, inflasiTahun: inflasiTahun, umpTahun: umpTahun, ihk: ihk, faktorHarga: faktorHarga, AKHIR_NYATA: AKHIR_NYATA };
})(typeof window !== 'undefined' ? window : globalThis);
