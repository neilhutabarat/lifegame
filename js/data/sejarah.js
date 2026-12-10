/* sejarah.js — data ekonomi nyata Indonesia 2020–2026 untuk game (P180).
   Aturan: selama kalender game belum melewati waktu nyata (19 Nov 2026), angka ekonomi
   mengikuti data sejarah. Sesudah itu, aturan bebas (acak) seperti sebelumnya.
   Sumber: BPS (inflasi Desember y-o-y), Kemnaker (rata-rata UMP), Pertamina/detik/CNBC/CNN (harga BBM).
   Yang bertanda "perkiraan" belum terverifikasi persis per tanggal. */
(function (g) {
  'use strict';
  var HARI = 864e5;
  function dn(y, m, d) { return Math.floor(Date.UTC(y, m - 1, d) / HARI); }
  var AKHIR_NYATA = dn(2026, 12, 2);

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
  /* Harga BBM nyata di luar negeri per tahun/tanggal (dalam mata uang lokal negara masing-masing per liter/kWh).
     Sumber referensi historis (2020–2026): GlobalPetrolPrices, BSM Brunei, MoF/KPDN Malaysia (RON95 subsidi vs float), EPPO Thailand, PPAC India, BPC Bangladesh, Max Energy Myanmar, NIOPDC Iran, Saudi Aramco. */
  var BBM_NEGARA = {
    sg: {
      mata: 'SGD', spbu: 'SPC / Shell Singapore', ev: 'SP Group Fast EV', adaEcer: false,
      label: { pertalite: '92 Octane', pertamax: '95 Octane', turbo: 'V-Power 98', solar: 'Euro 6 Diesel', dexlite: 'Synergy Diesel', dex: 'Shell V-Power Diesel', listrik: 'SP Fast DC' },
      ket: { pertalite: 'RON 92 · Standard', pertamax: 'RON 95 · Populer', turbo: 'RON 98 · Performa', solar: 'Diesel · Pajak Tinggi SG', dexlite: 'Euro 6 Diesel', dex: 'V-Power Diesel', listrik: 'SP Group Charger' },
      series: {
        pertalite: [[dn(2020, 1, 1), 2.15], [dn(2020, 4, 1), 1.88], [dn(2021, 1, 1), 2.18], [dn(2022, 3, 1), 2.86], [dn(2023, 1, 1), 2.75], [dn(2024, 1, 1), 2.82], [dn(2025, 1, 1), 2.80], [dn(2026, 1, 1), 2.85]],
        pertamax: [[dn(2020, 1, 1), 2.25], [dn(2020, 4, 1), 1.98], [dn(2021, 1, 1), 2.28], [dn(2022, 3, 1), 2.98], [dn(2023, 1, 1), 2.86], [dn(2024, 1, 1), 2.92], [dn(2025, 1, 1), 2.88], [dn(2026, 1, 1), 2.95]],
        turbo: [[dn(2020, 1, 1), 2.68], [dn(2020, 4, 1), 2.42], [dn(2021, 1, 1), 2.75], [dn(2022, 3, 1), 3.48], [dn(2023, 1, 1), 3.35], [dn(2024, 1, 1), 3.42], [dn(2025, 1, 1), 3.38], [dn(2026, 1, 1), 3.45]],
        solar: [[dn(2020, 1, 1), 1.78], [dn(2020, 4, 1), 1.56], [dn(2021, 1, 1), 1.88], [dn(2022, 3, 1), 2.88], [dn(2023, 1, 1), 2.62], [dn(2024, 1, 1), 2.58], [dn(2025, 1, 1), 2.55], [dn(2026, 1, 1), 2.60]]
      }, listrik: 0.58
    },
    my: {
      mata: 'MYR', spbu: 'PETRONAS Mesra / Shell Malaysia', ev: 'Gentari DC Fast Charger', adaEcer: false,
      label: { pertalite: 'PETRONAS Primax 95', pertamax: 'Primax 97', turbo: 'Shell V-Power Racing', solar: 'Dynamic Diesel B10', dexlite: 'Euro 5 Diesel B7', dex: 'V-Power Diesel', listrik: 'Gentari Fast kWh' },
      ket: { pertalite: 'RON 95 · Subsidi Pemerintah MY', pertamax: 'RON 97 · Non-Subsidi (Float)', turbo: 'RON 100 · Racing', solar: 'Diesel Subsidi → Float Jun 2024', dexlite: 'Euro 5 Diesel', dex: 'V-Power Diesel', listrik: 'Gentari / JomCharge' },
      series: {
        pertalite: [[dn(2020, 1, 1), 2.08], [dn(2020, 4, 1), 1.25], [dn(2020, 6, 1), 1.65], [dn(2021, 2, 1), 2.05], [dn(2026, 1, 1), 2.05]],
        pertamax: [[dn(2020, 1, 1), 2.58], [dn(2020, 4, 1), 1.55], [dn(2021, 1, 1), 2.38], [dn(2022, 6, 1), 4.70], [dn(2023, 1, 1), 3.35], [dn(2024, 1, 1), 3.47], [dn(2025, 1, 1), 3.28], [dn(2026, 1, 1), 3.32]],
        turbo: [[dn(2020, 1, 1), 3.25], [dn(2020, 4, 1), 2.25], [dn(2021, 1, 1), 3.15], [dn(2022, 6, 1), 5.30], [dn(2023, 1, 1), 4.10], [dn(2024, 1, 1), 4.25], [dn(2025, 1, 1), 4.15], [dn(2026, 1, 1), 4.20]],
        solar: [[dn(2020, 1, 1), 2.18], [dn(2020, 4, 1), 1.40], [dn(2021, 2, 1), 2.15], [dn(2024, 6, 10), 3.35], [dn(2025, 1, 1), 3.18], [dn(2026, 1, 1), 3.15]]
      }, listrik: 1.40
    },
    bn: {
      mata: 'BND', spbu: 'Brunei Shell (BSM)', ev: 'BSM EV Charger', adaEcer: false,
      label: { pertalite: 'Regular RON 85', pertamax: 'Super RON 92', turbo: 'V-Power RON 97', solar: 'BSM Diesel', dexlite: 'BSM Euro Diesel', dex: 'BSM Clean Diesel', listrik: 'BSM EV kWh' },
      ket: { pertalite: 'RON 85 · Subsidi Kerajaan', pertamax: 'RON 92 · B$0,52 Tetap', turbo: 'RON 97 · B$0,53 Tetap', solar: 'Diesel · B$0,31 Tetap', dexlite: 'Clean Diesel', dex: 'Premium Diesel', listrik: 'Tarif US$ Subsidi' },
      series: {
        pertalite: [[dn(2020, 1, 1), 0.36]], pertamax: [[dn(2020, 1, 1), 0.52]], turbo: [[dn(2020, 1, 1), 0.53]], solar: [[dn(2020, 1, 1), 0.31]]
      }, listrik: 0.12
    },
    tl: {
      mata: 'USD', spbu: 'ETO / Pertamina International Timor-Leste', ev: 'EV Charger Dili', adaEcer: false,
      label: { pertalite: 'Pertalite RON 90 (TL)', pertamax: 'Pertamax RON 92 (TL)', turbo: 'RON 98 Import', solar: 'Diesel B20', dexlite: 'Euro 4 Diesel', dex: 'High-Cetane Diesel', listrik: 'Charge USD' },
      ket: { pertalite: 'RON 90 · Dili Pump', pertamax: 'RON 92 · Impor', turbo: 'RON 98 · Premium', solar: 'Diesel Niaga', dexlite: 'Diesel Bersih', dex: 'Diesel Premium', listrik: 'Tarif kWh' },
      series: {
        pertalite: [[dn(2020, 1, 1), 0.92], [dn(2022, 6, 1), 1.38], [dn(2024, 1, 1), 1.18], [dn(2026, 1, 1), 1.15]],
        pertamax: [[dn(2020, 1, 1), 1.05], [dn(2022, 6, 1), 1.52], [dn(2024, 1, 1), 1.32], [dn(2026, 1, 1), 1.28]],
        turbo: [[dn(2020, 1, 1), 1.22], [dn(2022, 6, 1), 1.72], [dn(2024, 1, 1), 1.52], [dn(2026, 1, 1), 1.48]],
        solar: [[dn(2020, 1, 1), 0.88], [dn(2022, 6, 1), 1.35], [dn(2024, 1, 1), 1.14], [dn(2026, 1, 1), 1.12]]
      }, listrik: 0.24
    },
    th: {
      mata: 'THB', spbu: 'PTT Station / Bangchak', ev: 'PTT EV Station PluZ', adaEcer: true, ecerNama: 'Pom Botol Pinggir Jalan',
      label: { pertalite: 'Gasohol 91', pertamax: 'Gasohol 95', turbo: 'Super Power 97', solar: 'PTT Diesel B7', dexlite: 'Hi Premium Diesel S', dex: 'Super Power Diesel', listrik: 'EV PluZ DC' },
      ket: { pertalite: 'RON 91 · Ethanol 10%', pertamax: 'RON 95 · Populer Thailand', turbo: 'RON 97/98 · Oktan Tinggi', solar: 'Diesel B7 · Bersubsidi THB', dexlite: 'Euro 5 Diesel', dex: 'Premium B7 Diesel', listrik: 'PTT PluZ DC' },
      series: {
        pertalite: [[dn(2020, 1, 1), 26.2], [dn(2020, 4, 1), 18.8], [dn(2021, 1, 1), 24.5], [dn(2022, 6, 1), 43.2], [dn(2023, 6, 1), 36.8], [dn(2024, 6, 1), 37.9], [dn(2025, 1, 1), 35.6], [dn(2026, 1, 1), 34.8]],
        pertamax: [[dn(2020, 1, 1), 26.8], [dn(2020, 4, 1), 19.3], [dn(2021, 1, 1), 25.1], [dn(2022, 6, 1), 44.1], [dn(2023, 6, 1), 37.4], [dn(2024, 6, 1), 38.6], [dn(2025, 1, 1), 36.4], [dn(2026, 1, 1), 35.8]],
        turbo: [[dn(2020, 1, 1), 33.8], [dn(2020, 4, 1), 26.5], [dn(2021, 1, 1), 32.5], [dn(2022, 6, 1), 51.4], [dn(2023, 6, 1), 45.2], [dn(2024, 6, 1), 46.5], [dn(2025, 1, 1), 44.8], [dn(2026, 1, 1), 44.2]],
        solar: [[dn(2020, 1, 1), 26.0], [dn(2020, 4, 1), 18.5], [dn(2021, 1, 1), 25.4], [dn(2022, 6, 1), 34.9], [dn(2023, 6, 1), 31.9], [dn(2024, 6, 1), 32.9], [dn(2025, 1, 1), 32.9], [dn(2026, 1, 1), 32.9]]
      }, listrik: 7.5
    },
    mm: {
      mata: 'MMK', spbu: 'Max Energy / Denko Fuel', ev: 'Myanmar EV Hub', adaEcer: true, ecerNama: 'Kios Bensin Tepi Jalan',
      label: { pertalite: '92 Octane', pertamax: '95 Octane', turbo: '97 Supreme', solar: 'Standard Diesel', dexlite: 'Premium Diesel', dex: 'Euro 5 Diesel', listrik: 'Charger kWh' },
      ket: { pertalite: 'RON 92 · Pasokan Terbatas', pertamax: 'RON 95 · Impor Myanmar', turbo: 'RON 97 · Premium', solar: 'Diesel Reguler', dexlite: 'Diesel Bersih', dex: 'Diesel Premium', listrik: 'Tarif EV' },
      series: {
        pertalite: [[dn(2020, 1, 1), 730], [dn(2020, 4, 1), 480], [dn(2021, 6, 1), 1180], [dn(2022, 6, 1), 2350], [dn(2023, 6, 1), 2180], [dn(2024, 6, 1), 2820], [dn(2025, 1, 1), 3050], [dn(2026, 1, 1), 2980]],
        pertamax: [[dn(2020, 1, 1), 840], [dn(2020, 4, 1), 560], [dn(2021, 6, 1), 1290], [dn(2022, 6, 1), 2480], [dn(2023, 6, 1), 2320], [dn(2024, 6, 1), 2980], [dn(2025, 1, 1), 3220], [dn(2026, 1, 1), 3150]],
        turbo: [[dn(2020, 1, 1), 980], [dn(2021, 6, 1), 1480], [dn(2022, 6, 1), 2750], [dn(2024, 6, 1), 3350], [dn(2026, 1, 1), 3550]],
        solar: [[dn(2020, 1, 1), 720], [dn(2020, 4, 1), 490], [dn(2021, 6, 1), 1150], [dn(2022, 6, 1), 2450], [dn(2023, 6, 1), 2280], [dn(2024, 6, 1), 2750], [dn(2025, 1, 1), 2890], [dn(2026, 1, 1), 2850]]
      }, listrik: 320
    },
    bd: {
      mata: 'BDT', spbu: 'Padma Oil / Meghna Petroleum', ev: 'Dhaka EV Charger', adaEcer: true, ecerNama: 'Kios BBM Lokal',
      label: { pertalite: 'Petrol (RON 89)', pertamax: 'Octane (RON 95)', turbo: 'Super Octane 98', solar: 'Padma Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'EV Fast DC' },
      ket: { pertalite: 'RON 89 · Harga BPC', pertamax: 'RON 95 · Harga BPC', turbo: 'RON 98 · Impor', solar: 'Diesel · Subsidi Terbatas', dexlite: 'Diesel Bersih', dex: 'Euro Diesel', listrik: 'Tarif kWh' },
      series: {
        pertalite: [[dn(2020, 1, 1), 86], [dn(2022, 8, 6), 130], [dn(2023, 1, 1), 125], [dn(2024, 3, 1), 127], [dn(2025, 1, 1), 122], [dn(2026, 1, 1), 124]],
        pertamax: [[dn(2020, 1, 1), 89], [dn(2022, 8, 6), 135], [dn(2023, 1, 1), 130], [dn(2024, 3, 1), 131], [dn(2025, 1, 1), 126], [dn(2026, 1, 1), 128]],
        turbo: [[dn(2020, 1, 1), 104], [dn(2022, 8, 6), 152], [dn(2024, 3, 1), 148], [dn(2026, 1, 1), 146]],
        solar: [[dn(2020, 1, 1), 65], [dn(2021, 11, 4), 80], [dn(2022, 8, 6), 114], [dn(2023, 1, 1), 109], [dn(2024, 3, 1), 107], [dn(2026, 1, 1), 106]]
      }, listrik: 16
    },
    'in': {
      mata: 'INR', spbu: 'IndianOil / Bharat Petroleum', ev: 'Tata Power EZ Charge', adaEcer: false,
      label: { pertalite: 'IndianOil Petrol', pertamax: 'XP95 (95 Octane)', turbo: 'XP100 (100 Octane)', solar: 'IndianOil Diesel', dexlite: 'XtraMile Diesel', dex: 'Euro 6 BS-VI Diesel', listrik: 'Tata EZ Charge' },
      ket: { pertalite: 'E20 / RON 91 · Pajak Negara', pertamax: 'RON 95 · High Octane', turbo: 'RON 100 · Supercar', solar: 'BS-VI Diesel', dexlite: 'XtraMile Aditif', dex: 'Premium Diesel', listrik: 'Tata Power DC' },
      series: {
        pertalite: [[dn(2020, 1, 1), 75], [dn(2021, 6, 1), 98], [dn(2022, 5, 22), 103], [dn(2024, 3, 15), 96], [dn(2025, 1, 1), 95], [dn(2026, 1, 1), 95]],
        pertamax: [[dn(2020, 1, 1), 82], [dn(2021, 6, 1), 105], [dn(2022, 5, 22), 110], [dn(2024, 3, 15), 103], [dn(2025, 1, 1), 102], [dn(2026, 1, 1), 102]],
        turbo: [[dn(2020, 1, 1), 130], [dn(2022, 5, 22), 160], [dn(2024, 3, 15), 158], [dn(2026, 1, 1), 158]],
        solar: [[dn(2020, 1, 1), 68], [dn(2021, 6, 1), 89], [dn(2022, 5, 22), 92], [dn(2024, 3, 15), 88], [dn(2025, 1, 1), 88], [dn(2026, 1, 1), 88]]
      }, listrik: 18
    },
    pk: {
      mata: 'PKR', spbu: 'PSO (Pakistan State Oil) / Attock', ev: 'PSO EV Hub', adaEcer: false,
      label: { pertalite: 'PSO Petrol', pertamax: 'Hi-Octane 97', turbo: 'RON 98 Import', solar: 'High Speed Diesel', dexlite: 'Euro 5 Diesel', dex: 'Premium Diesel', listrik: 'Charger kWh' },
      ket: { pertalite: 'Mogas · PSO', pertamax: 'HOBC 97', turbo: 'Premium Import', solar: 'HSD Euro 5', dexlite: 'Clean HSD', dex: 'Euro 5 Diesel', listrik: 'Tarif kWh' },
      series: {
        pertalite: [[dn(2020, 1, 1), 116], [dn(2022, 6, 1), 233], [dn(2023, 9, 1), 331], [dn(2024, 6, 1), 268], [dn(2025, 1, 1), 255], [dn(2026, 1, 1), 258]],
        pertamax: [[dn(2020, 1, 1), 132], [dn(2022, 6, 1), 265], [dn(2023, 9, 1), 358], [dn(2024, 6, 1), 295], [dn(2025, 1, 1), 282], [dn(2026, 1, 1), 285]],
        turbo: [[dn(2020, 1, 1), 150], [dn(2023, 9, 1), 385], [dn(2025, 1, 1), 315], [dn(2026, 1, 1), 320]],
        solar: [[dn(2020, 1, 1), 127], [dn(2022, 6, 1), 263], [dn(2023, 9, 1), 329], [dn(2024, 6, 1), 270], [dn(2025, 1, 1), 262], [dn(2026, 1, 1), 265]]
      }, listrik: 48
    },
    ir: {
      mata: 'IRR', spbu: 'NIOPDC (National Iranian Oil)', ev: 'Tehran EV Charger', adaEcer: false,
      label: { pertalite: 'Benzin Mamooli (Subsidi)', pertamax: 'Benzin Azad (Non-Kuota)', turbo: 'Benzin Super (RON 95)', solar: 'Gazoyl (Diesel)', dexlite: 'Clean Gazoyl', dex: 'Euro 5 Gazoyl', listrik: 'Charger kWh' },
      ket: { pertalite: 'Super Murah Negara Minyak (1.500 IRR!)', pertamax: 'Kuota Bebas (3.000 IRR — termurah di dunia)', turbo: 'RON 95 Super', solar: 'Diesel Subsidi Iran (600 IRR)', dexlite: 'Clean Diesel', dex: 'Premium Diesel', listrik: 'Listrik Murah Iran' },
      series: {
        pertalite: [[dn(2020, 1, 1), 1500]], pertamax: [[dn(2020, 1, 1), 3000]], turbo: [[dn(2020, 1, 1), 3500]], solar: [[dn(2020, 1, 1), 600]]
      }, listrik: 1200
    },
    iq: {
      mata: 'IQD', spbu: 'SOMO / State Oil Marketing Iraq', ev: 'Baghdad EV Charger', adaEcer: true, ecerNama: 'Kios BBM Lokal Irak',
      label: { pertalite: 'Normal Benzine (85)', pertamax: 'Muhassan (Super 95)', turbo: 'Super Plus 98', solar: 'Gasoil / Diesel', dexlite: 'Clean Gasoil', dex: 'Euro Diesel', listrik: 'Charger kWh' },
      ket: { pertalite: 'Subsidi Negara · 450 IQD', pertamax: 'Oktan Tinggi · 650–850 IQD', turbo: 'RON 98 Import · 1.050 IQD', solar: 'Diesel Subsidi · 400 IQD', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'Tarif kWh' },
      series: {
        pertalite: [[dn(2020, 1, 1), 450], [dn(2026, 1, 1), 450]],
        pertamax: [[dn(2020, 1, 1), 650], [dn(2024, 5, 1), 850], [dn(2026, 1, 1), 850]],
        turbo: [[dn(2020, 1, 1), 950], [dn(2024, 5, 1), 1150], [dn(2026, 1, 1), 1150]],
        solar: [[dn(2020, 1, 1), 400], [dn(2026, 1, 1), 400]]
      }, listrik: 180
    },
    kw: {
      mata: 'KWD', spbu: 'KNPC / Oula / Alfa Fuel Kuwait', ev: 'Kuwait EV Fast', adaEcer: false,
      label: { pertalite: 'Special 91', pertamax: 'Super 95', turbo: 'Ultra 98', solar: 'KNPC Diesel', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'Charger kWh' },
      ket: { pertalite: 'RON 91 · Subsidi 0,085 KWD', pertamax: 'RON 95 · Subsidi 0,105 KWD', turbo: 'RON 98 · 0,165 KWD', solar: 'Diesel Subsidi 0,115 KWD', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'Tarif kWh Kuwait' },
      series: {
        pertalite: [[dn(2020, 1, 1), 0.085]], pertamax: [[dn(2020, 1, 1), 0.105]], turbo: [[dn(2020, 1, 1), 0.165]], solar: [[dn(2020, 1, 1), 0.115]]
      }, listrik: 0.015
    },
    jo: {
      mata: 'JOD', spbu: 'TotalEnergies Jordan / Manaseer / JoPetrol', ev: 'Amman EV Hub', adaEcer: false,
      label: { pertalite: 'Octane 90', pertamax: 'Octane 95', turbo: 'Octane 98', solar: 'Solar Diesel', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'EV Fast DC' },
      ket: { pertalite: 'RON 90 · Tanpa Subsidi', pertamax: 'RON 95 · Non-Subsidi Tinggi', turbo: 'RON 98 · Premium', solar: 'Diesel Non-Subsidi JOD', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'Tarif kWh Yordania' },
      series: {
        pertalite: [[dn(2020, 1, 1), 0.75], [dn(2022, 7, 1), 0.99], [dn(2024, 1, 1), 0.92], [dn(2026, 1, 1), 0.90]],
        pertamax: [[dn(2020, 1, 1), 0.98], [dn(2022, 7, 1), 1.24], [dn(2024, 1, 1), 1.15], [dn(2026, 1, 1), 1.14]],
        turbo: [[dn(2020, 1, 1), 1.12], [dn(2022, 7, 1), 1.38], [dn(2024, 1, 1), 1.29], [dn(2026, 1, 1), 1.28]],
        solar: [[dn(2020, 1, 1), 0.56], [dn(2022, 7, 1), 0.86], [dn(2024, 1, 1), 0.74], [dn(2026, 1, 1), 0.72]]
      }, listrik: 0.16
    },
    sa: {
      mata: 'SAR', spbu: 'Saudi Aramco / SASCO / Aldrees', ev: 'EVIQ Saudi Fast', adaEcer: false,
      label: { pertalite: 'Aramco 91 (Hijau)', pertamax: 'Aramco 95 (Merah)', turbo: 'Aramco 98', solar: 'Aramco Diesel', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'EVIQ Charger' },
      ket: { pertalite: 'Octane 91 · Harga Stabil Aramco', pertamax: 'Octane 95 · Harga Resmi SASCO', turbo: 'Octane 98 · Performa', solar: 'Diesel Subsidi · SAR 0,63–1,15', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'EVIQ High-Power' },
      series: {
        pertalite: [[dn(2020, 1, 1), 1.55], [dn(2021, 6, 1), 2.18], [dn(2026, 1, 1), 2.18]],
        pertamax: [[dn(2020, 1, 1), 2.05], [dn(2021, 6, 1), 2.33], [dn(2026, 1, 1), 2.33]],
        turbo: [[dn(2020, 1, 1), 2.45], [dn(2021, 6, 1), 2.88], [dn(2026, 1, 1), 2.88]],
        solar: [[dn(2020, 1, 1), 0.52], [dn(2023, 1, 1), 0.75], [dn(2024, 1, 1), 1.15], [dn(2025, 1, 1), 1.66], [dn(2026, 1, 1), 1.66]]
      }, listrik: 0.48
    },
    ae: {
      mata: 'AED', spbu: 'ADNOC / ENOC / Emarat', ev: 'ADNOC E2GO / DEWA EV', adaEcer: false,
      label: { pertalite: 'E-Plus 91', pertamax: 'Special 95', turbo: 'Super 98', solar: 'ADNOC Diesel', dexlite: 'Euro 5 Diesel', dex: 'Ultra Diesel', listrik: 'DEWA EV kWh' },
      ket: { pertalite: 'RON 91 · Harga Pasar UEA', pertamax: 'RON 95 · Standar ADNOC/ENOC', turbo: 'RON 98 · Performa Tinggi', solar: 'Diesel Niaga UEA', dexlite: 'Euro 5 Diesel', dex: 'Ultra Diesel', listrik: 'DEWA/ADNOC Charger' },
      series: {
        pertalite: [[dn(2020, 1, 1), 1.80], [dn(2022, 7, 1), 4.44], [dn(2024, 1, 1), 2.75], [dn(2026, 1, 1), 2.65]],
        pertamax: [[dn(2020, 1, 1), 1.91], [dn(2022, 7, 1), 4.52], [dn(2024, 1, 1), 2.88], [dn(2026, 1, 1), 2.78]],
        turbo: [[dn(2020, 1, 1), 2.02], [dn(2022, 7, 1), 4.63], [dn(2024, 1, 1), 3.01], [dn(2026, 1, 1), 2.92]],
        solar: [[dn(2020, 1, 1), 2.05], [dn(2022, 7, 1), 4.76], [dn(2024, 1, 1), 2.95], [dn(2026, 1, 1), 2.85]]
      }, listrik: 0.70
    },
    qa: {
      mata: 'QAR', spbu: 'WOQOD (Qatar Fuel)', ev: 'Kahramaa Tarsheed EV', adaEcer: false,
      label: { pertalite: 'Premium 91', pertamax: 'Super 95', turbo: 'Super 98', solar: 'WOQOD Diesel', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'Tarsheed EV kWh' },
      ket: { pertalite: 'RON 91 · Subsidi Qatar', pertamax: 'RON 95 · Harga Resmi WOQOD', turbo: 'RON 98 · Performa', solar: 'Diesel WOQOD', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'Kahramaa EV' },
      series: {
        pertalite: [[dn(2020, 1, 1), 1.45], [dn(2022, 1, 1), 1.95], [dn(2026, 1, 1), 1.95]],
        pertamax: [[dn(2020, 1, 1), 1.60], [dn(2022, 1, 1), 2.10], [dn(2026, 1, 1), 2.10]],
        turbo: [[dn(2020, 1, 1), 1.90], [dn(2022, 1, 1), 2.45], [dn(2026, 1, 1), 2.45]],
        solar: [[dn(2020, 1, 1), 1.45], [dn(2022, 1, 1), 2.05], [dn(2026, 1, 1), 2.05]]
      }, listrik: 0.32
    },
    bh: {
      mata: 'BHD', spbu: 'Bapco Energies Bahrain', ev: 'EWA EV Charger', adaEcer: false,
      label: { pertalite: 'Jayyid 91', pertamax: 'Mumtaz 95', turbo: 'Super 98', solar: 'Bapco Diesel', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'EWA EV kWh' },
      ket: { pertalite: 'RON 91 · BHD 0.140', pertamax: 'RON 95 · BHD 0.200', turbo: 'RON 98 · Premium', solar: 'Diesel Bapco BHD 0.180', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'Tarif EWA Bahrain' },
      series: {
        pertalite: [[dn(2020, 1, 1), 0.14], [dn(2026, 1, 1), 0.14]],
        pertamax: [[dn(2020, 1, 1), 0.20], [dn(2026, 1, 1), 0.20]],
        turbo: [[dn(2020, 1, 1), 0.24], [dn(2026, 1, 1), 0.24]],
        solar: [[dn(2020, 1, 1), 0.18], [dn(2026, 1, 1), 0.18]]
      }, listrik: 0.03
    },
    om: {
      mata: 'OMR', spbu: 'Oman Oil / Shell Oman / Al Maha', ev: 'Nama EV Fast', adaEcer: false,
      label: { pertalite: 'M91 Regular', pertamax: 'M95 Super', turbo: 'M98 V-Power', solar: 'Oman Diesel', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'Nama EV kWh' },
      ket: { pertalite: 'RON 91 · Batas Subsidi Oman', pertamax: 'RON 95 · OMR 0.239', turbo: 'RON 98 · Performa', solar: 'Diesel Oman Oil', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'Tarif kWh Oman' },
      series: {
        pertalite: [[dn(2020, 1, 1), 0.195], [dn(2022, 1, 1), 0.229], [dn(2026, 1, 1), 0.229]],
        pertamax: [[dn(2020, 1, 1), 0.210], [dn(2022, 1, 1), 0.239], [dn(2026, 1, 1), 0.239]],
        turbo: [[dn(2020, 1, 1), 0.245], [dn(2022, 1, 1), 0.285], [dn(2026, 1, 1), 0.285]],
        solar: [[dn(2020, 1, 1), 0.230], [dn(2022, 1, 1), 0.258], [dn(2026, 1, 1), 0.258]]
      }, listrik: 0.025
    },
    ye: {
      mata: 'YER', spbu: 'Yemen Petroleum Company (YPC)', ev: 'Solar Charger', adaEcer: true, ecerNama: 'Jerigen Pinggir Jalan Yaman',
      label: { pertalite: 'Benzene 90', pertamax: 'Super 95', turbo: 'Premium 97', solar: 'YPC Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'kWh Lokal' },
      ket: { pertalite: 'RON 90 · Pasar Yaman', pertamax: 'RON 95 · Impor', turbo: 'RON 97 · Terbatas', solar: 'Diesel YPC', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'Tarif kWh' },
      series: {
        pertalite: [[dn(2020, 1, 1), 290], [dn(2022, 1, 1), 590], [dn(2026, 1, 1), 620]],
        pertamax: [[dn(2020, 1, 1), 340], [dn(2022, 1, 1), 680], [dn(2026, 1, 1), 710]],
        turbo: [[dn(2020, 1, 1), 390], [dn(2022, 1, 1), 760], [dn(2026, 1, 1), 790]],
        solar: [[dn(2020, 1, 1), 270], [dn(2022, 1, 1), 560], [dn(2026, 1, 1), 590]]
      }, listrik: 45
    },
    cn: {
      mata: 'CNY', spbu: 'Sinopec / PetroChina', ev: 'State Grid / NIO / BYD Supercharger', adaEcer: false,
      label: { pertalite: '92# Gasoline', pertamax: '95# Gasoline', turbo: '98# Performance', solar: '0# Diesel', dexlite: '-10# Clean Diesel', dex: 'China VI Diesel', listrik: 'State Grid DC kWh' },
      ket: { pertalite: 'RON 92 · Sinopec', pertamax: 'RON 95 · PetroChina', turbo: 'RON 98 · Performa', solar: 'Diesel Standar 0#', dexlite: 'Clean Diesel', dex: 'China VI Diesel', listrik: 'EV Fast Charge Tiongkok' },
      series: {
        pertalite: [[dn(2020, 1, 1), 6.5], [dn(2022, 7, 1), 9.1], [dn(2024, 1, 1), 7.8], [dn(2026, 1, 1), 7.6]],
        pertamax: [[dn(2020, 1, 1), 7.0], [dn(2022, 7, 1), 9.7], [dn(2024, 1, 1), 8.3], [dn(2026, 1, 1), 8.1]],
        turbo: [[dn(2020, 1, 1), 7.9], [dn(2022, 7, 1), 10.6], [dn(2024, 1, 1), 9.2], [dn(2026, 1, 1), 9.0]],
        solar: [[dn(2020, 1, 1), 6.1], [dn(2022, 7, 1), 8.8], [dn(2024, 1, 1), 7.4], [dn(2026, 1, 1), 7.2]]
      }, listrik: 1.4
    },
    hk: {
      mata: 'HKD', spbu: 'Shell / Caltex / Esso Hong Kong', ev: 'CLP / HK Electric EV', adaEcer: false,
      label: { pertalite: 'Formula Unleaded', pertamax: 'V-Power / Techron 98', turbo: 'V-Power Racing', solar: 'Euro 5 Diesel', dexlite: 'Clean Diesel', dex: 'Ultra Diesel', listrik: 'CLP EV kWh' },
      ket: { pertalite: 'RON 98 · Pajak Tinggi HK', pertamax: 'RON 98 · Premium', turbo: 'Racing Spec', solar: 'Diesel Euro 5', dexlite: 'Clean Diesel', dex: 'Ultra Diesel', listrik: 'Tarif EV HK' },
      series: {
        pertalite: [[dn(2020, 1, 1), 18.2], [dn(2022, 7, 1), 23.5], [dn(2026, 1, 1), 25.4]],
        pertamax: [[dn(2020, 1, 1), 19.6], [dn(2022, 7, 1), 25.1], [dn(2026, 1, 1), 27.1]],
        turbo: [[dn(2020, 1, 1), 20.8], [dn(2026, 1, 1), 28.5]],
        solar: [[dn(2020, 1, 1), 15.1], [dn(2022, 7, 1), 21.8], [dn(2026, 1, 1), 23.6]]
      }, listrik: 2.8
    },
    mo: {
      mata: 'MOP', spbu: 'Nam Kwong / Caltex Macau', ev: 'CEM EV Charger', adaEcer: false,
      label: { pertalite: 'Unleaded 95', pertamax: 'Unleaded 98', turbo: 'Super 98', solar: 'Euro 5 Diesel', dexlite: 'Clean Diesel', dex: 'Ultra Diesel', listrik: 'CEM EV kWh' },
      ket: { pertalite: 'RON 95 · Makau', pertamax: 'RON 98 · Premium', turbo: 'Racing', solar: 'Diesel Makau', dexlite: 'Clean Diesel', dex: 'Ultra Diesel', listrik: 'Tarif CEM' },
      series: {
        pertalite: [[dn(2020, 1, 1), 12.2], [dn(2026, 1, 1), 15.8]],
        pertamax: [[dn(2020, 1, 1), 13.1], [dn(2026, 1, 1), 16.9]],
        turbo: [[dn(2020, 1, 1), 14.2], [dn(2026, 1, 1), 18.0]],
        solar: [[dn(2020, 1, 1), 11.4], [dn(2026, 1, 1), 14.8]]
      }, listrik: 2.2
    },
    tw: {
      mata: 'TWD', spbu: 'CPC Corporation / Formosa Petrochemical', ev: 'U-Power / Taipower EV', adaEcer: false,
      label: { pertalite: '92 Unleaded', pertamax: '95 Unleaded', turbo: '98 Super', solar: 'Super Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'U-Power DC kWh' },
      ket: { pertalite: 'RON 92 · CPC Taiwan', pertamax: 'RON 95 · Populer', turbo: 'RON 98 · Performa', solar: 'Diesel CPC', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'Tarif EV Taiwan' },
      series: {
        pertalite: [[dn(2020, 1, 1), 25.0], [dn(2022, 6, 1), 30.2], [dn(2026, 1, 1), 29.4]],
        pertamax: [[dn(2020, 1, 1), 26.5], [dn(2022, 6, 1), 31.7], [dn(2026, 1, 1), 30.9]],
        turbo: [[dn(2020, 1, 1), 28.5], [dn(2022, 6, 1), 33.7], [dn(2026, 1, 1), 32.9]],
        solar: [[dn(2020, 1, 1), 22.8], [dn(2022, 6, 1), 28.1], [dn(2026, 1, 1), 27.6]]
      }, listrik: 9.5
    },
    kr: {
      mata: 'KRW', spbu: 'SK Energy / GS Caltex / S-OIL', ev: 'KEPCO / Hyundai E-pit', adaEcer: false,
      label: { pertalite: 'Regular Unleaded', pertamax: 'Premium Unleaded', turbo: 'High-Octane 100', solar: 'Korea Diesel', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'E-pit Fast kWh' },
      ket: { pertalite: 'Bensin Reguler Korea', pertamax: 'Bensin Premium', turbo: 'Oktan Tinggi', solar: 'Diesel Standar', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'Hyundai E-pit' },
      series: {
        pertalite: [[dn(2020, 1, 1), 1380], [dn(2022, 6, 1), 2120], [dn(2024, 1, 1), 1650], [dn(2026, 1, 1), 1640]],
        pertamax: [[dn(2020, 1, 1), 1650], [dn(2022, 6, 1), 2390], [dn(2024, 1, 1), 1920], [dn(2026, 1, 1), 1910]],
        turbo: [[dn(2020, 1, 1), 1850], [dn(2026, 1, 1), 2100]],
        solar: [[dn(2020, 1, 1), 1190], [dn(2022, 6, 1), 2140], [dn(2024, 1, 1), 1530], [dn(2026, 1, 1), 1510]]
      }, listrik: 347
    },
    jp: {
      mata: 'JPY', spbu: 'ENEOS / Idemitsu / Cosmo Oil', ev: 'CHAdeMO / e-Mobility Power', adaEcer: false,
      label: { pertalite: 'Regular (レギュラー)', pertamax: 'High-Octane (ハイオク)', turbo: 'ENEOS High-Octane', solar: 'Keiyu Diesel (軽油)', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'CHAdeMO Fast kWh' },
      ket: { pertalite: 'RON 90 · Reguler Jepang', pertamax: 'RON 100 · Haioku', turbo: 'RON 100 · Performa', solar: 'Diesel Keiyu', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'CHAdeMO DC' },
      series: {
        pertalite: [[dn(2020, 1, 1), 135], [dn(2022, 6, 1), 174], [dn(2024, 1, 1), 175], [dn(2026, 1, 1), 178]],
        pertamax: [[dn(2020, 1, 1), 146], [dn(2022, 6, 1), 185], [dn(2024, 1, 1), 186], [dn(2026, 1, 1), 189]],
        turbo: [[dn(2020, 1, 1), 152], [dn(2026, 1, 1), 195]],
        solar: [[dn(2020, 1, 1), 115], [dn(2022, 6, 1), 154], [dn(2024, 1, 1), 155], [dn(2026, 1, 1), 158]]
      }, listrik: 55
    },
    kz: {
      mata: 'KZT', spbu: 'KazMunayGas / Helios / Sinooil', ev: 'Almaty EV Hub', adaEcer: false,
      label: { pertalite: 'AI-92', pertamax: 'AI-95', turbo: 'AI-98', solar: 'Diesel', dexlite: 'Winter Diesel', dex: 'Euro 5 Diesel', listrik: 'EV kWh' },
      ket: { pertalite: 'AI-92 · Murah Produsen Minyak', pertamax: 'AI-95', turbo: 'AI-98', solar: 'Diesel KZT', dexlite: 'Winter Diesel', dex: 'Euro 5', listrik: 'Tarif EV' },
      series: { pertalite: [[dn(2020, 1, 1), 155], [dn(2024, 1, 1), 205], [dn(2026, 1, 1), 210]], pertamax: [[dn(2020, 1, 1), 185], [dn(2026, 1, 1), 255]], turbo: [[dn(2020, 1, 1), 220], [dn(2026, 1, 1), 295]], solar: [[dn(2020, 1, 1), 195], [dn(2026, 1, 1), 295]] }, listrik: 45
    },
    kg: {
      mata: 'KGS', spbu: 'Gazpromneft Kirgizstan / Red Petroleum', ev: 'Bishkek EV', adaEcer: true, ecerNama: 'Kios BBM Pegunungan',
      label: { pertalite: 'AI-92', pertamax: 'AI-95', turbo: 'AI-98', solar: 'Diesel', dexlite: 'Winter Diesel', dex: 'Euro 5 Diesel', listrik: 'EV kWh' },
      ket: { pertalite: 'AI-92', pertamax: 'AI-95', turbo: 'AI-98', solar: 'Diesel', dexlite: 'Winter Diesel', dex: 'Euro 5', listrik: 'Tarif EV' },
      series: { pertalite: [[dn(2020, 1, 1), 42], [dn(2026, 1, 1), 66]], pertamax: [[dn(2020, 1, 1), 46], [dn(2026, 1, 1), 73]], turbo: [[dn(2020, 1, 1), 52], [dn(2026, 1, 1), 82]], solar: [[dn(2020, 1, 1), 43], [dn(2026, 1, 1), 74]] }, listrik: 12
    },
    uz: {
      mata: 'UZS', spbu: 'Uzbekneftegaz / Lukoil Uzbekistan', ev: 'TokBor EV', adaEcer: false,
      label: { pertalite: 'AI-92', pertamax: 'AI-95', turbo: 'AI-98', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'TokBor kWh' },
      ket: { pertalite: 'AI-92', pertamax: 'AI-95', turbo: 'AI-98', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro 5', listrik: 'TokBor EV' },
      series: { pertalite: [[dn(2020, 1, 1), 6500], [dn(2026, 1, 1), 11200]], pertamax: [[dn(2020, 1, 1), 7800], [dn(2026, 1, 1), 13500]], turbo: [[dn(2020, 1, 1), 9000], [dn(2026, 1, 1), 15200]], solar: [[dn(2020, 1, 1), 7200], [dn(2026, 1, 1), 12400]] }, listrik: 1800
    },
    tm: {
      mata: 'TMT', spbu: 'Turkmennebit', ev: 'Ashgabat EV', adaEcer: false,
      label: { pertalite: 'A-92', pertamax: 'A-95', turbo: 'A-98', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'kWh' },
      ket: { pertalite: 'Subsidi Ekstrem (~TMT 1.50)', pertamax: 'A-95 Subsidi', turbo: 'A-98', solar: 'Diesel Subsidi', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'Tarif kWh' },
      series: { pertalite: [[dn(2020, 1, 1), 1.5], [dn(2026, 1, 1), 1.5]], pertamax: [[dn(2020, 1, 1), 1.8], [dn(2026, 1, 1), 1.8]], turbo: [[dn(2020, 1, 1), 2.2], [dn(2026, 1, 1), 2.2]], solar: [[dn(2020, 1, 1), 1.35], [dn(2026, 1, 1), 1.35]] }, listrik: 0.2
    },
    tj: {
      mata: 'TJS', spbu: 'Gazpromneft Tajikistan', ev: 'Dushanbe EV', adaEcer: true, ecerNama: 'Kios BBM Pamir',
      label: { pertalite: 'AI-92', pertamax: 'AI-95', turbo: 'AI-98', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'kWh' },
      ket: { pertalite: 'AI-92', pertamax: 'AI-95', turbo: 'AI-98', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'Tarif kWh' },
      series: { pertalite: [[dn(2020, 1, 1), 7.5], [dn(2026, 1, 1), 11.2]], pertamax: [[dn(2020, 1, 1), 8.2], [dn(2026, 1, 1), 12.4]], turbo: [[dn(2020, 1, 1), 9.4], [dn(2026, 1, 1), 13.8]], solar: [[dn(2020, 1, 1), 7.8], [dn(2026, 1, 1), 11.8]] }, listrik: 1.1
    },
    af: {
      mata: 'AFN', spbu: 'Afghan Fuel / Local Pump', ev: 'Solar Charger', adaEcer: true, ecerNama: 'Kios Jerigen Kabul–Herat',
      label: { pertalite: 'Petrol 92', pertamax: 'Super 95', turbo: 'Premium 97', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'kWh' },
      ket: { pertalite: 'Petrol Impor', pertamax: 'Super 95', turbo: 'Premium', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'Tarif kWh' },
      series: { pertalite: [[dn(2020, 1, 1), 46], [dn(2026, 1, 1), 68]], pertamax: [[dn(2020, 1, 1), 54], [dn(2026, 1, 1), 76]], turbo: [[dn(2020, 1, 1), 62], [dn(2026, 1, 1), 85]], solar: [[dn(2020, 1, 1), 44], [dn(2026, 1, 1), 66]] }, listrik: 12
    },
    np: { mata: 'NPR', spbu: 'Nepal Oil Corporation (NOC)', ev: 'NEA EV Charger', adaEcer: false, label: { pertalite: 'MS Petrol', pertamax: 'Super Petrol', turbo: 'Premium', solar: 'HSD Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'NEA kWh' }, ket: { pertalite: 'NOC Petrol', pertamax: 'Super', turbo: 'Premium', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'NEA EV' }, series: { pertalite: [[dn(2020, 1, 1), 108], [dn(2026, 1, 1), 168]], pertamax: [[dn(2020, 1, 1), 118], [dn(2026, 1, 1), 182]], turbo: [[dn(2020, 1, 1), 128], [dn(2026, 1, 1), 195]], solar: [[dn(2020, 1, 1), 94], [dn(2026, 1, 1), 152]] }, listrik: 12 },
    bt: { mata: 'BTN', spbu: 'BOBL / Druk Petroleum', ev: 'Bhutan EV', adaEcer: false, label: { pertalite: 'Petrol', pertamax: 'Super', turbo: 'Premium', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'EV kWh' }, ket: { pertalite: 'Subsidi Bhutan', pertamax: 'Super', turbo: 'Premium', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'Hidro EV' }, series: { pertalite: [[dn(2020, 1, 1), 58], [dn(2026, 1, 1), 68]], pertamax: [[dn(2020, 1, 1), 64], [dn(2026, 1, 1), 74]], turbo: [[dn(2020, 1, 1), 70], [dn(2026, 1, 1), 82]], solar: [[dn(2020, 1, 1), 52], [dn(2026, 1, 1), 63]] }, listrik: 4 },
    lk: { mata: 'LKR', spbu: 'Ceypetco / Lanka IOC', ev: 'ChargeNET LK', adaEcer: false, label: { pertalite: 'Octane 92', pertamax: 'Octane 95', turbo: 'Euro 4 95', solar: 'Auto Diesel', dexlite: 'Super Diesel', dex: 'Euro 4 Diesel', listrik: 'ChargeNET kWh' }, ket: { pertalite: 'RON 92', pertamax: 'RON 95', turbo: 'Euro 4', solar: 'Auto Diesel', dexlite: 'Super Diesel', dex: 'Euro 4', listrik: 'ChargeNET' }, series: { pertalite: [[dn(2020, 1, 1), 137], [dn(2022, 6, 1), 450], [dn(2026, 1, 1), 320]], pertamax: [[dn(2020, 1, 1), 161], [dn(2026, 1, 1), 385]], turbo: [[dn(2020, 1, 1), 175], [dn(2026, 1, 1), 410]], solar: [[dn(2020, 1, 1), 104], [dn(2026, 1, 1), 295]] }, listrik: 65 },
    mv: { mata: 'MVR', spbu: 'Fuel Supplies Maldives (FSM)', ev: 'STELCO EV', adaEcer: false, label: { pertalite: 'Petrol', pertamax: 'Super', turbo: 'Premium', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Marine Diesel', listrik: 'STELCO kWh' }, ket: { pertalite: 'FSM Petrol', pertamax: 'Super', turbo: 'Premium', solar: 'FSM Diesel', dexlite: 'Clean Diesel', dex: 'Marine', listrik: 'STELCO' }, series: { pertalite: [[dn(2020, 1, 1), 11.2], [dn(2026, 1, 1), 14.5]], pertamax: [[dn(2020, 1, 1), 12.5], [dn(2026, 1, 1), 16.0]], turbo: [[dn(2020, 1, 1), 13.8], [dn(2026, 1, 1), 17.5]], solar: [[dn(2020, 1, 1), 11.0], [dn(2026, 1, 1), 14.2]] }, listrik: 4 },
    sy: { mata: 'SYP', spbu: 'Sadcop Syria', ev: 'Solar Charger', adaEcer: true, ecerNama: 'Jerigen BBM Damaskus', label: { pertalite: 'Benzene', pertamax: 'Super 95', turbo: 'Premium', solar: 'Mazot Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'kWh' }, ket: { pertalite: 'Sadcop', pertamax: 'Super', turbo: 'Premium', solar: 'Mazot', dexlite: 'Clean', dex: 'Euro', listrik: 'kWh' }, series: { pertalite: [[dn(2020, 1, 1), 450], [dn(2026, 1, 1), 12500]], pertamax: [[dn(2020, 1, 1), 650], [dn(2026, 1, 1), 14500]], turbo: [[dn(2020, 1, 1), 800], [dn(2026, 1, 1), 16500]], solar: [[dn(2020, 1, 1), 350], [dn(2026, 1, 1), 11800]] }, listrik: 2500 },
    lb: { mata: 'LBP', spbu: 'IPT / TotalEnergies Lebanon', ev: 'EV Lebanon', adaEcer: false, label: { pertalite: 'Unleaded 95', pertamax: 'Unleaded 98', turbo: 'Super 98', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'kWh' }, ket: { pertalite: '95 Octane', pertamax: '98 Octane', turbo: 'Super', solar: 'Diesel', dexlite: 'Clean', dex: 'Euro', listrik: 'kWh' }, series: { pertalite: [[dn(2020, 1, 1), 24000], [dn(2026, 1, 1), 82000]], pertamax: [[dn(2020, 1, 1), 26000], [dn(2026, 1, 1), 86000]], turbo: [[dn(2020, 1, 1), 28000], [dn(2026, 1, 1), 90000]], solar: [[dn(2020, 1, 1), 18000], [dn(2026, 1, 1), 74000]] }, listrik: 15000 },
    ps: { mata: 'ILS', spbu: 'Al-Huda / Palestine Fuel', ev: 'EV Charger', adaEcer: false, label: { pertalite: '95 Octane', pertamax: '98 Octane', turbo: 'Super 98', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'kWh' }, ket: { pertalite: '95 Octane', pertamax: '98 Octane', turbo: 'Super', solar: 'Diesel', dexlite: 'Clean', dex: 'Euro', listrik: 'kWh' }, series: { pertalite: [[dn(2020, 1, 1), 5.8], [dn(2026, 1, 1), 7.1]], pertamax: [[dn(2020, 1, 1), 6.5], [dn(2026, 1, 1), 7.9]], turbo: [[dn(2020, 1, 1), 7.1], [dn(2026, 1, 1), 8.5]], solar: [[dn(2020, 1, 1), 5.4], [dn(2026, 1, 1), 6.8]] }, listrik: 0.7 },
    az: { mata: 'AZN', spbu: 'SOCAR Azerbaijan', ev: 'SOCAR EV', adaEcer: false, label: { pertalite: 'AI-92', pertamax: 'AI-95 Premium', turbo: 'AI-98 Super', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'SOCAR kWh' }, ket: { pertalite: 'AI-92 · Murah Produsen', pertamax: 'AI-95', turbo: 'AI-98', solar: 'Diesel', dexlite: 'Clean', dex: 'Euro 5', listrik: 'SOCAR EV' }, series: { pertalite: [[dn(2020, 1, 1), 0.90], [dn(2026, 1, 1), 1.10]], pertamax: [[dn(2020, 1, 1), 1.25], [dn(2026, 1, 1), 1.60]], turbo: [[dn(2020, 1, 1), 1.60], [dn(2026, 1, 1), 2.30]], solar: [[dn(2020, 1, 1), 0.60], [dn(2026, 1, 1), 1.00]] }, listrik: 0.15 },
    ge: { mata: 'GEL', spbu: 'Wissol / Gulf / Rompetrol Georgia', ev: 'E-Space Georgia', adaEcer: false, label: { pertalite: 'Regular 92', pertamax: 'Premium 95', turbo: 'Super 98', solar: 'Euro Diesel', dexlite: 'Clean Diesel', dex: 'Super Diesel', listrik: 'E-Space kWh' }, ket: { pertalite: 'RON 92', pertamax: 'RON 95', turbo: 'RON 98', solar: 'Euro Diesel', dexlite: 'Clean', dex: 'Super', listrik: 'E-Space' }, series: { pertalite: [[dn(2020, 1, 1), 2.1], [dn(2026, 1, 1), 3.1]], pertamax: [[dn(2020, 1, 1), 2.3], [dn(2026, 1, 1), 3.3]], turbo: [[dn(2020, 1, 1), 2.6], [dn(2026, 1, 1), 3.7]], solar: [[dn(2020, 1, 1), 2.1], [dn(2026, 1, 1), 3.2]] }, listrik: 0.45 },
    am: { mata: 'AMD', spbu: 'CPS / Flash Armenia', ev: 'EV Armenia', adaEcer: false, label: { pertalite: 'Regular 92', pertamax: 'Premium 95', turbo: 'Super 98', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'kWh' }, ket: { pertalite: 'RON 92', pertamax: 'RON 95', turbo: 'RON 98', solar: 'Diesel', dexlite: 'Clean', dex: 'Euro', listrik: 'kWh' }, series: { pertalite: [[dn(2020, 1, 1), 380], [dn(2026, 1, 1), 510]], pertamax: [[dn(2020, 1, 1), 410], [dn(2026, 1, 1), 540]], turbo: [[dn(2020, 1, 1), 460], [dn(2026, 1, 1), 590]], solar: [[dn(2020, 1, 1), 370], [dn(2026, 1, 1), 500]] }, listrik: 55 },
    mn: { mata: 'MNT', spbu: 'Petrovis / MT Oil Mongolia', ev: 'UB EV', adaEcer: false, label: { pertalite: 'AI-92', pertamax: 'AI-95', turbo: 'AI-98', solar: 'Diesel', dexlite: 'Winter Diesel', dex: 'Euro 5 Diesel', listrik: 'kWh' }, ket: { pertalite: 'AI-92', pertamax: 'AI-95', turbo: 'AI-98', solar: 'Diesel', dexlite: 'Winter', dex: 'Euro 5', listrik: 'kWh' }, series: { pertalite: [[dn(2020, 1, 1), 1750], [dn(2026, 1, 1), 2390]], pertamax: [[dn(2020, 1, 1), 2050], [dn(2026, 1, 1), 2890]], turbo: [[dn(2020, 1, 1), 2400], [dn(2026, 1, 1), 3250]], solar: [[dn(2020, 1, 1), 2100], [dn(2026, 1, 1), 3150]] }, listrik: 250 },
    kp: { mata: 'KPW', spbu: 'State Fuel Station Pyongyang', ev: 'EV Charger', adaEcer: false, label: { pertalite: 'Gasoline 92', pertamax: 'Super 95', turbo: 'Premium', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'kWh' }, ket: { pertalite: 'Gasoline', pertamax: 'Super', turbo: 'Premium', solar: 'Diesel', dexlite: 'Clean', dex: 'Euro', listrik: 'kWh' }, series: { pertalite: [[dn(2020, 1, 1), 1200], [dn(2026, 1, 1), 1600]], pertamax: [[dn(2020, 1, 1), 1400], [dn(2026, 1, 1), 1850]], turbo: [[dn(2020, 1, 1), 1600], [dn(2026, 1, 1), 2100]], solar: [[dn(2020, 1, 1), 1100], [dn(2026, 1, 1), 1500]] }, listrik: 150 },
    cx: { mata: 'AUD', spbu: 'Caltex Christmas Island', ev: 'Solar Charger', adaEcer: false, label: { pertalite: 'Unleaded 91', pertamax: 'Unleaded 95', turbo: 'Premium 98', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'kWh' }, ket: { pertalite: 'AUD Pulau Christmas', pertamax: 'Unleaded 95', turbo: 'Premium 98', solar: 'Diesel', dexlite: 'Clean', dex: 'Euro', listrik: 'kWh' }, series: { pertalite: [[dn(2020, 1, 1), 2.1], [dn(2026, 1, 1), 2.65]], pertamax: [[dn(2020, 1, 1), 2.3], [dn(2026, 1, 1), 2.85]], turbo: [[dn(2020, 1, 1), 2.5], [dn(2026, 1, 1), 3.05]], solar: [[dn(2020, 1, 1), 2.2], [dn(2026, 1, 1), 2.75]] }, listrik: 0.45 },
    cc: { mata: 'AUD', spbu: 'Cocos Islands Fuel Depot', ev: 'Solar Charger', adaEcer: false, label: { pertalite: 'Unleaded 91', pertamax: 'Unleaded 95', turbo: 'Premium 98', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'kWh' }, ket: { pertalite: 'AUD Cocos Keeling', pertamax: 'Unleaded 95', turbo: 'Premium 98', solar: 'Diesel', dexlite: 'Clean', dex: 'Euro', listrik: 'kWh' }, series: { pertalite: [[dn(2020, 1, 1), 2.2], [dn(2026, 1, 1), 2.75]], pertamax: [[dn(2020, 1, 1), 2.4], [dn(2026, 1, 1), 2.95]], turbo: [[dn(2020, 1, 1), 2.6], [dn(2026, 1, 1), 3.15]], solar: [[dn(2020, 1, 1), 2.3], [dn(2026, 1, 1), 2.85]] }, listrik: 0.48 },
    tr: { mata: 'TRY', spbu: 'Opet / Petrol Ofisi / Shell Türkiye', ev: 'ZES / Trugo EV', adaEcer: false, label: { pertalite: 'Kurşunsuz 95', pertamax: 'V-Power 95', turbo: 'Racing 98', solar: 'Motorin', dexlite: 'Ultra Force Motorin', dex: 'V-Power Diesel', listrik: 'Trugo DC kWh' }, ket: { pertalite: 'RON 95 · Lira Turki', pertamax: 'RON 95 Aditif', turbo: 'RON 98', solar: 'Motorin', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'Trugo/ZES' }, series: { pertalite: [[dn(2020, 1, 1), 6.8], [dn(2022, 6, 1), 27.5], [dn(2024, 1, 1), 40.5], [dn(2026, 1, 1), 45.2]], pertamax: [[dn(2020, 1, 1), 7.0], [dn(2026, 1, 1), 46.8]], turbo: [[dn(2020, 1, 1), 7.4], [dn(2026, 1, 1), 48.5]], solar: [[dn(2020, 1, 1), 6.2], [dn(2026, 1, 1), 44.8]] }, listrik: 8.5 },
    cy: { mata: 'EUR', spbu: 'Petrolina / EKO Cyprus', ev: 'EAC eCharge', adaEcer: false, label: { pertalite: 'Unleaded 95', pertamax: 'Unleaded 98', turbo: 'Super 98', solar: 'Euro Diesel', dexlite: 'Clean Diesel', dex: 'Ultimate Diesel', listrik: 'EAC kWh' }, ket: { pertalite: 'E5 95', pertamax: '98 Octane', turbo: 'Super', solar: 'Diesel', dexlite: 'Clean', dex: 'Ultimate', listrik: 'EAC' }, series: { pertalite: [[dn(2020, 1, 1), 1.15], [dn(2026, 1, 1), 1.48]], pertamax: [[dn(2020, 1, 1), 1.24], [dn(2026, 1, 1), 1.58]], turbo: [[dn(2020, 1, 1), 1.32], [dn(2026, 1, 1), 1.66]], solar: [[dn(2020, 1, 1), 1.18], [dn(2026, 1, 1), 1.54]] }, listrik: 0.35 },
    gr: { mata: 'EUR', spbu: 'EKO / Aegean / Shell Greece', ev: 'Fortizo / Blink EV', adaEcer: false, label: { pertalite: 'Unleaded 95', pertamax: 'V-Power 95', turbo: 'V-Power 100', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'V-Power Diesel', listrik: 'Blink kWh' }, ket: { pertalite: 'RON 95 · Yunani', pertamax: 'RON 95+', turbo: 'RON 100', solar: 'Diesel', dexlite: 'Clean', dex: 'V-Power', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 1.52], [dn(2026, 1, 1), 1.84]], pertamax: [[dn(2020, 1, 1), 1.65], [dn(2026, 1, 1), 1.98]], turbo: [[dn(2020, 1, 1), 1.78], [dn(2026, 1, 1), 2.15]], solar: [[dn(2020, 1, 1), 1.35], [dn(2026, 1, 1), 1.64]] }, listrik: 0.52 },
    bg: { mata: 'BGN', spbu: 'Lukoil / OMV / Eko Bulgaria', ev: 'Eldrive EV', adaEcer: false, label: { pertalite: 'A95', pertamax: 'A98', turbo: 'MaxxMotion 100', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'MaxxMotion Diesel', listrik: 'Eldrive kWh' }, ket: { pertalite: 'A95 · Lev', pertamax: 'A98', turbo: '100 Octane', solar: 'Diesel', dexlite: 'Clean', dex: 'MaxxMotion', listrik: 'Eldrive' }, series: { pertalite: [[dn(2020, 1, 1), 1.95], [dn(2026, 1, 1), 2.62]], pertamax: [[dn(2020, 1, 1), 2.25], [dn(2026, 1, 1), 2.95]], turbo: [[dn(2020, 1, 1), 2.45], [dn(2026, 1, 1), 3.15]], solar: [[dn(2020, 1, 1), 1.98], [dn(2026, 1, 1), 2.65]] }, listrik: 0.78 },
    ro: { mata: 'RON', spbu: 'Petrom / Rompetrol / MOL', ev: 'Renovatio e-charge', adaEcer: false, label: { pertalite: 'Benzină 95', pertamax: 'Benzină 98', turbo: 'EfixS 98', solar: 'Motorină Standard', dexlite: 'Clean Diesel', dex: 'EfixS Diesel', listrik: 'Renovatio kWh' }, ket: { pertalite: 'RON 95 · Leu', pertamax: 'RON 98', turbo: 'EfixS', solar: 'Motorină', dexlite: 'Clean', dex: 'EfixS', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 5.1], [dn(2026, 1, 1), 7.2]], pertamax: [[dn(2020, 1, 1), 5.8], [dn(2026, 1, 1), 7.9]], turbo: [[dn(2020, 1, 1), 6.2], [dn(2026, 1, 1), 8.4]], solar: [[dn(2020, 1, 1), 5.0], [dn(2026, 1, 1), 7.4]] }, listrik: 2.2 },
    rs: { mata: 'RSD', spbu: 'NIS Petrol / Gazprom Serbia', ev: 'Charge&GO', adaEcer: false, label: { pertalite: 'BMB 95', pertamax: 'G-Drive 100', turbo: 'Super 100', solar: 'Evro Dizel', dexlite: 'G-Drive Dizel', dex: 'Euro 5 Dizel', listrik: 'Charge&GO kWh' }, ket: { pertalite: 'BMB 95', pertamax: '100 Octane', turbo: 'Super', solar: 'Evro Dizel', dexlite: 'G-Drive', dex: 'Euro 5', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 148], [dn(2026, 1, 1), 192]], pertamax: [[dn(2020, 1, 1), 162], [dn(2026, 1, 1), 210]], turbo: [[dn(2020, 1, 1), 172], [dn(2026, 1, 1), 224]], solar: [[dn(2020, 1, 1), 156], [dn(2026, 1, 1), 204]] }, listrik: 48 },
    mk: { mata: 'MKD', spbu: 'Makpetrol / Lukoil', ev: 'EV Macedonia', adaEcer: false, label: { pertalite: 'Eurosuper 95', pertamax: 'Eurosuper 98', turbo: 'Super 100', solar: 'Eurodiesel', dexlite: 'Clean Diesel', dex: 'Ultra Diesel', listrik: 'kWh' }, ket: { pertalite: '95', pertamax: '98', turbo: '100', solar: 'Diesel', dexlite: 'Clean', dex: 'Ultra', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 66], [dn(2026, 1, 1), 82]], pertamax: [[dn(2020, 1, 1), 69], [dn(2026, 1, 1), 86]], turbo: [[dn(2020, 1, 1), 74], [dn(2026, 1, 1), 92]], solar: [[dn(2020, 1, 1), 58], [dn(2026, 1, 1), 76]] }, listrik: 15 },
    al: { mata: 'ALL', spbu: 'Kastrati / Bolv Oil Albania', ev: 'EV Albania', adaEcer: false, label: { pertalite: 'Benzinë 95', pertamax: 'Benzinë 98', turbo: 'Super 100', solar: 'Naftë Diesel', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'kWh' }, ket: { pertalite: '95', pertamax: '98', turbo: '100', solar: 'Naftë', dexlite: 'Clean', dex: 'Euro 5', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 165], [dn(2026, 1, 1), 185]], pertamax: [[dn(2020, 1, 1), 175], [dn(2026, 1, 1), 198]], turbo: [[dn(2020, 1, 1), 188], [dn(2026, 1, 1), 212]], solar: [[dn(2020, 1, 1), 162], [dn(2026, 1, 1), 184]] }, listrik: 25 },
    me: { mata: 'EUR', spbu: 'Jugopetrol EKO Montenegro', ev: 'EV Montenegro', adaEcer: false, label: { pertalite: 'BMB 95', pertamax: 'BMB 98', turbo: 'Super 100', solar: 'Eurodizel', dexlite: 'Clean Diesel', dex: 'Ultra Diesel', listrik: 'kWh' }, ket: { pertalite: '95', pertamax: '98', turbo: '100', solar: 'Eurodizel', dexlite: 'Clean', dex: 'Ultra', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 1.25], [dn(2026, 1, 1), 1.56]], pertamax: [[dn(2020, 1, 1), 1.32], [dn(2026, 1, 1), 1.64]], turbo: [[dn(2020, 1, 1), 1.42], [dn(2026, 1, 1), 1.75]], solar: [[dn(2020, 1, 1), 1.15], [dn(2026, 1, 1), 1.48]] }, listrik: 0.35 },
    ba: { mata: 'BAM', spbu: 'Petrol / Energopetrol / INA', ev: 'EV Bosnia', adaEcer: false, label: { pertalite: 'BMB 95', pertamax: 'BMB 98', turbo: 'Class Plus 100', solar: 'Eurodizel 5', dexlite: 'Clean Diesel', dex: 'Class Diesel', listrik: 'kWh' }, ket: { pertalite: '95', pertamax: '98', turbo: '100', solar: 'Eurodizel 5', dexlite: 'Clean', dex: 'Class', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 2.1], [dn(2026, 1, 1), 2.55]], pertamax: [[dn(2020, 1, 1), 2.25], [dn(2026, 1, 1), 2.75]], turbo: [[dn(2020, 1, 1), 2.45], [dn(2026, 1, 1), 2.95]], solar: [[dn(2020, 1, 1), 2.05], [dn(2026, 1, 1), 2.62]] }, listrik: 0.55 },
    hr: { mata: 'EUR', spbu: 'INA / Crodux / Petrol Croatia', ev: 'ELEN HEP EV', adaEcer: false, label: { pertalite: 'Eurosuper 95', pertamax: 'Eurosuper 100', turbo: 'Class Plus 100', solar: 'Eurodiesel', dexlite: 'Class Plus Diesel', dex: 'Euro 6 Diesel', listrik: 'ELEN kWh' }, ket: { pertalite: '95', pertamax: '100', turbo: 'Class Plus', solar: 'Eurodiesel', dexlite: 'Class Plus', dex: 'Euro 6', listrik: 'ELEN' }, series: { pertalite: [[dn(2020, 1, 1), 1.32], [dn(2026, 1, 1), 1.54]], pertamax: [[dn(2020, 1, 1), 1.48], [dn(2026, 1, 1), 1.78]], turbo: [[dn(2020, 1, 1), 1.58], [dn(2026, 1, 1), 1.88]], solar: [[dn(2020, 1, 1), 1.28], [dn(2026, 1, 1), 1.52]] }, listrik: 0.45 },
    si: { mata: 'EUR', spbu: 'Petrol Slovenija / OMV / MOL', ev: 'Gremo na elektriko', adaEcer: false, label: { pertalite: 'NMB 95', pertamax: 'Q Max 100', turbo: 'MaxxMotion 100', solar: 'Dizel', dexlite: 'Q Max Dizel', dex: 'Euro 6 Dizel', listrik: 'EV kWh' }, ket: { pertalite: '95', pertamax: '100', turbo: 'MaxxMotion', solar: 'Dizel', dexlite: 'Q Max', dex: 'Euro 6', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 1.28], [dn(2026, 1, 1), 1.52]], pertamax: [[dn(2020, 1, 1), 1.45], [dn(2026, 1, 1), 1.75]], turbo: [[dn(2020, 1, 1), 1.55], [dn(2026, 1, 1), 1.85]], solar: [[dn(2020, 1, 1), 1.25], [dn(2026, 1, 1), 1.55]] }, listrik: 0.42 },
    hu: { mata: 'HUF', spbu: 'MOL / OMV / Shell Hungary', ev: 'Mobiliti EV', adaEcer: false, label: { pertalite: '95 Benzin', pertamax: 'EVO 100 Plus', turbo: 'V-Power 100', solar: 'Gázolaj', dexlite: 'EVO Diesel', dex: 'Euro 6 Diesel', listrik: 'Mobiliti kWh' }, ket: { pertalite: '95 · Forint', pertamax: '100 Plus', turbo: 'V-Power', solar: 'Gázolaj', dexlite: 'EVO', dex: 'Euro 6', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 385], [dn(2026, 1, 1), 615]], pertamax: [[dn(2020, 1, 1), 430], [dn(2026, 1, 1), 675]], turbo: [[dn(2020, 1, 1), 460], [dn(2026, 1, 1), 710]], solar: [[dn(2020, 1, 1), 400], [dn(2026, 1, 1), 625]] }, listrik: 240 },
    at: { mata: 'EUR', spbu: 'OMV / BP / Shell Austria', ev: 'SMATRICS EnBW', adaEcer: false, label: { pertalite: 'Super 95', pertamax: 'MaxxMotion 98', turbo: 'MaxxMotion 100', solar: 'Diesel', dexlite: 'MaxxMotion Diesel', dex: 'Euro 6 Diesel', listrik: 'SMATRICS kWh' }, ket: { pertalite: 'Super 95', pertamax: '98', turbo: '100', solar: 'Diesel', dexlite: 'MaxxMotion', dex: 'Euro 6', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 1.18], [dn(2026, 1, 1), 1.58]], pertamax: [[dn(2020, 1, 1), 1.35], [dn(2026, 1, 1), 1.78]], turbo: [[dn(2020, 1, 1), 1.48], [dn(2026, 1, 1), 1.92]], solar: [[dn(2020, 1, 1), 1.15], [dn(2026, 1, 1), 1.62]] }, listrik: 0.55 },
    cz: { mata: 'CZK', spbu: 'Benzina Orlen / MOL / Shell CZ', ev: 'ČEZ Electromobility', adaEcer: false, label: { pertalite: 'Natural 95', pertamax: 'Verva 100', turbo: 'V-Power 100', solar: 'Nafta', dexlite: 'Verva Diesel', dex: 'Euro 6 Diesel', listrik: 'ČEZ kWh' }, ket: { pertalite: 'Natural 95', pertamax: 'Verva 100', turbo: 'V-Power', solar: 'Nafta', dexlite: 'Verva', dex: 'Euro 6', listrik: 'ČEZ' }, series: { pertalite: [[dn(2020, 1, 1), 28], [dn(2026, 1, 1), 37]], pertamax: [[dn(2020, 1, 1), 32], [dn(2026, 1, 1), 42]], turbo: [[dn(2020, 1, 1), 35], [dn(2026, 1, 1), 45]], solar: [[dn(2020, 1, 1), 27], [dn(2026, 1, 1), 36]] }, listrik: 13 },
    sk: { mata: 'EUR', spbu: 'Slovnaft / OMV Slovakia', ev: 'ZSE Drive', adaEcer: false, label: { pertalite: 'EVO 95', pertamax: 'EVO 100', turbo: 'MaxxMotion 100', solar: 'EVO Diesel', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'ZSE kWh' }, ket: { pertalite: '95', pertamax: '100', turbo: 'MaxxMotion', solar: 'Diesel', dexlite: 'Clean', dex: 'Euro 6', listrik: 'ZSE' }, series: { pertalite: [[dn(2020, 1, 1), 1.25], [dn(2026, 1, 1), 1.56]], pertamax: [[dn(2020, 1, 1), 1.42], [dn(2026, 1, 1), 1.78]], turbo: [[dn(2020, 1, 1), 1.52], [dn(2026, 1, 1), 1.88]], solar: [[dn(2020, 1, 1), 1.18], [dn(2026, 1, 1), 1.52]] }, listrik: 0.49 },
    pl: { mata: 'PLN', spbu: 'PKN Orlen / Lotos / BP Poland', ev: 'Orlen Charge / GreenWay', adaEcer: false, label: { pertalite: 'Pb95', pertamax: 'Verva 98', turbo: 'Racing 100', solar: 'ON Diesel', dexlite: 'Verva ON', dex: 'Euro 6 Diesel', listrik: 'GreenWay kWh' }, ket: { pertalite: 'Pb95 · Złoty', pertamax: 'Verva 98', turbo: 'Racing', solar: 'ON', dexlite: 'Verva ON', dex: 'Euro 6', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 4.6], [dn(2026, 1, 1), 6.2]], pertamax: [[dn(2020, 1, 1), 5.0], [dn(2026, 1, 1), 6.9]], turbo: [[dn(2020, 1, 1), 5.5], [dn(2026, 1, 1), 7.5]], solar: [[dn(2020, 1, 1), 4.5], [dn(2026, 1, 1), 6.3]] }, listrik: 2.8 },
    de: { mata: 'EUR', spbu: 'Aral / Shell / Esso Deutschland', ev: 'EnBW / Ionity Autobahn', adaEcer: false, label: { pertalite: 'Super E10', pertamax: 'Super E5 95', turbo: 'Aral Ultimate 102', solar: 'Diesel', dexlite: 'Ultimate Diesel', dex: 'Euro 6 Diesel', listrik: 'Ionity DC kWh' }, ket: { pertalite: 'RON 95 E10', pertamax: 'RON 95 E5', turbo: 'RON 102 Autobahn', solar: 'Diesel', dexlite: 'Ultimate', dex: 'Euro 6', listrik: 'Ionity' }, series: { pertalite: [[dn(2020, 1, 1), 1.32], [dn(2022, 6, 1), 2.15], [dn(2026, 1, 1), 1.76]], pertamax: [[dn(2020, 1, 1), 1.38], [dn(2026, 1, 1), 1.82]], turbo: [[dn(2020, 1, 1), 1.56], [dn(2026, 1, 1), 2.04]], solar: [[dn(2020, 1, 1), 1.18], [dn(2026, 1, 1), 1.66]] }, listrik: 0.65 },
    ch: { mata: 'CHF', spbu: 'Migrol / Coop / Shell Switzerland', ev: 'Swisscharge / Ionity', adaEcer: false, label: { pertalite: 'Bleifrei 95', pertamax: 'Bleifrei 98', turbo: 'V-Power 100', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'Swisscharge kWh' }, ket: { pertalite: '95 · Franc Swiss', pertamax: '98', turbo: '100', solar: 'Diesel', dexlite: 'Clean', dex: 'Euro 6', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 1.52], [dn(2026, 1, 1), 1.82]], pertamax: [[dn(2020, 1, 1), 1.64], [dn(2026, 1, 1), 1.94]], turbo: [[dn(2020, 1, 1), 1.76], [dn(2026, 1, 1), 2.08]], solar: [[dn(2020, 1, 1), 1.58], [dn(2026, 1, 1), 1.89]] }, listrik: 0.62 },
    li: { mata: 'CHF', spbu: 'BP / Migrol Liechtenstein', ev: 'LKW EV', adaEcer: false, label: { pertalite: 'Bleifrei 95', pertamax: 'Bleifrei 98', turbo: 'Super 100', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'kWh' }, ket: { pertalite: '95 · CHF', pertamax: '98', turbo: '100', solar: 'Diesel', dexlite: 'Clean', dex: 'Euro 6', listrik: 'LKW EV' }, series: { pertalite: [[dn(2020, 1, 1), 1.52], [dn(2026, 1, 1), 1.82]], pertamax: [[dn(2020, 1, 1), 1.64], [dn(2026, 1, 1), 1.94]], turbo: [[dn(2020, 1, 1), 1.76], [dn(2026, 1, 1), 2.08]], solar: [[dn(2020, 1, 1), 1.58], [dn(2026, 1, 1), 1.89]] }, listrik: 0.60 },
    it: { mata: 'EUR', spbu: 'Eni / IP / Q8 Italia', ev: 'Enel X Way / Free To X', adaEcer: false, label: { pertalite: 'Benzina 95', pertamax: 'Eni Blu Super+ 100', turbo: 'Q8 Hi Perform 100', solar: 'Gasolio', dexlite: 'Eni Diesel+', dex: 'Euro 6 Diesel', listrik: 'Enel X kWh' }, ket: { pertalite: 'Benzina 95', pertamax: '100 Octane', turbo: 'Racing', solar: 'Gasolio', dexlite: 'Diesel+', dex: 'Euro 6', listrik: 'Enel X' }, series: { pertalite: [[dn(2020, 1, 1), 1.48], [dn(2026, 1, 1), 1.84]], pertamax: [[dn(2020, 1, 1), 1.65], [dn(2026, 1, 1), 2.05]], turbo: [[dn(2020, 1, 1), 1.75], [dn(2026, 1, 1), 2.15]], solar: [[dn(2020, 1, 1), 1.38], [dn(2026, 1, 1), 1.74]] }, listrik: 0.69 },
    va: { mata: 'EUR', spbu: 'Vatican Fuel Station', ev: 'EV Charger', adaEcer: false, label: { pertalite: 'Benzina 95', pertamax: 'Super 98', turbo: 'Super 100', solar: 'Gasolio', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'kWh' }, ket: { pertalite: 'Bebas Pajak Vatikan', pertamax: 'Super 98', turbo: '100', solar: 'Gasolio', dexlite: 'Clean', dex: 'Euro 6', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 1.25], [dn(2026, 1, 1), 1.55]], pertamax: [[dn(2020, 1, 1), 1.38], [dn(2026, 1, 1), 1.68]], turbo: [[dn(2020, 1, 1), 1.48], [dn(2026, 1, 1), 1.78]], solar: [[dn(2020, 1, 1), 1.18], [dn(2026, 1, 1), 1.48]] }, listrik: 0.50 },
    sm: { mata: 'EUR', spbu: 'Tamoil / IP San Marino', ev: 'EV San Marino', adaEcer: false, label: { pertalite: 'Benzina 95', pertamax: 'Super 98', turbo: 'Super 100', solar: 'Gasolio', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'kWh' }, ket: { pertalite: '95', pertamax: '98', turbo: '100', solar: 'Gasolio', dexlite: 'Clean', dex: 'Euro 6', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 1.42], [dn(2026, 1, 1), 1.76]], pertamax: [[dn(2020, 1, 1), 1.58], [dn(2026, 1, 1), 1.94]], turbo: [[dn(2020, 1, 1), 1.68], [dn(2026, 1, 1), 2.05]], solar: [[dn(2020, 1, 1), 1.34], [dn(2026, 1, 1), 1.68]] }, listrik: 0.55 },
    mt: { mata: 'EUR', spbu: 'Enemed / Joe Gasan Malta', ev: 'Enemalta EV', adaEcer: false, label: { pertalite: 'Unleaded 95', pertamax: 'E-Power 98', turbo: 'Super 98', solar: 'E-Diesel', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'Enemalta kWh' }, ket: { pertalite: '€1.34 Subsidi Malta', pertamax: 'E-Power', turbo: 'Super', solar: 'E-Diesel €1.21', dexlite: 'Clean', dex: 'Euro 6', listrik: 'Enemalta' }, series: { pertalite: [[dn(2020, 1, 1), 1.34], [dn(2026, 1, 1), 1.34]], pertamax: [[dn(2020, 1, 1), 1.48], [dn(2026, 1, 1), 1.48]], turbo: [[dn(2020, 1, 1), 1.58], [dn(2026, 1, 1), 1.58]], solar: [[dn(2020, 1, 1), 1.21], [dn(2026, 1, 1), 1.21]] }, listrik: 0.25 },
    nl: { mata: 'EUR', spbu: 'Shell / Tango / TinQ Nederland', ev: 'Fastned EV', adaEcer: false, label: { pertalite: 'Euro 95 (E10)', pertamax: 'Super 98 (E5)', turbo: 'V-Power 98', solar: 'Diesel (B7)', dexlite: 'V-Power Diesel', dex: 'Euro 6 Diesel', listrik: 'Fastned DC kWh' }, ket: { pertalite: 'RON 95 E10', pertamax: 'RON 98', turbo: 'V-Power', solar: 'Diesel B7', dexlite: 'V-Power Diesel', dex: 'Euro 6', listrik: 'Fastned' }, series: { pertalite: [[dn(2020, 1, 1), 1.68], [dn(2026, 1, 1), 2.02]], pertamax: [[dn(2020, 1, 1), 1.85], [dn(2026, 1, 1), 2.24]], turbo: [[dn(2020, 1, 1), 1.95], [dn(2026, 1, 1), 2.34]], solar: [[dn(2020, 1, 1), 1.38], [dn(2026, 1, 1), 1.78]] }, listrik: 0.69 },
    be: { mata: 'EUR', spbu: 'Q8 / TotalEnergies / DATS 24', ev: 'Allego EV', adaEcer: false, label: { pertalite: 'Super 95 (E10)', pertamax: 'Super 98 (E5)', turbo: 'Excellium 98', solar: 'Diesel (B7)', dexlite: 'Excellium Diesel', dex: 'Euro 6 Diesel', listrik: 'Allego kWh' }, ket: { pertalite: '95 E10', pertamax: '98 E5', turbo: 'Excellium', solar: 'Diesel', dexlite: 'Clean', dex: 'Euro 6', listrik: 'Allego' }, series: { pertalite: [[dn(2020, 1, 1), 1.42], [dn(2026, 1, 1), 1.72]], pertamax: [[dn(2020, 1, 1), 1.56], [dn(2026, 1, 1), 1.89]], turbo: [[dn(2020, 1, 1), 1.66], [dn(2026, 1, 1), 1.98]], solar: [[dn(2020, 1, 1), 1.44], [dn(2026, 1, 1), 1.76]] }, listrik: 0.65 },
    lu: { mata: 'EUR', spbu: 'Aral / TotalEnergies / Q8 Luxembourg', ev: 'Chargy EV', adaEcer: false, label: { pertalite: 'Euro 95', pertamax: 'Super 98', turbo: 'Ultimate 98', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'Chargy kWh' }, ket: { pertalite: 'Pajak Rendah LU', pertamax: '98', turbo: 'Ultimate', solar: 'Diesel', dexlite: 'Clean', dex: 'Euro 6', listrik: 'Chargy' }, series: { pertalite: [[dn(2020, 1, 1), 1.18], [dn(2026, 1, 1), 1.52]], pertamax: [[dn(2020, 1, 1), 1.28], [dn(2026, 1, 1), 1.64]], turbo: [[dn(2020, 1, 1), 1.38], [dn(2026, 1, 1), 1.74]], solar: [[dn(2020, 1, 1), 1.12], [dn(2026, 1, 1), 1.46]] }, listrik: 0.45 },
    fr: { mata: 'EUR', spbu: 'TotalEnergies / Carrefour / Shell France', ev: 'Ionity / Electra EV', adaEcer: false, label: { pertalite: 'SP95-E10', pertamax: 'SP98 Excellium', turbo: 'Excellium 98+', solar: 'Gazole (B7)', dexlite: 'Gazole Excellium', dex: 'Euro 6 Diesel', listrik: 'Electra kWh' }, ket: { pertalite: 'SP95-E10', pertamax: 'SP98', turbo: 'Excellium', solar: 'Gazole', dexlite: 'Clean', dex: 'Euro 6', listrik: 'Electra' }, series: { pertalite: [[dn(2020, 1, 1), 1.44], [dn(2026, 1, 1), 1.78]], pertamax: [[dn(2020, 1, 1), 1.56], [dn(2026, 1, 1), 1.89]], turbo: [[dn(2020, 1, 1), 1.66], [dn(2026, 1, 1), 1.98]], solar: [[dn(2020, 1, 1), 1.38], [dn(2026, 1, 1), 1.72]] }, listrik: 0.59 },
    mc: { mata: 'EUR', spbu: 'Esso / TotalEnergies Monaco', ev: 'Monaco ON', adaEcer: false, label: { pertalite: 'SP95', pertamax: 'SP98', turbo: 'Racing 100', solar: 'Gazole', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'Monaco ON kWh' }, ket: { pertalite: 'SP95', pertamax: 'SP98', turbo: 'Racing', solar: 'Gazole', dexlite: 'Clean', dex: 'Euro 6', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 1.52], [dn(2026, 1, 1), 1.88]], pertamax: [[dn(2020, 1, 1), 1.64], [dn(2026, 1, 1), 1.98]], turbo: [[dn(2020, 1, 1), 1.75], [dn(2026, 1, 1), 2.12]], solar: [[dn(2020, 1, 1), 1.45], [dn(2026, 1, 1), 1.82]] }, listrik: 0.45 },
    ad: { mata: 'EUR', spbu: 'TotalEnergies / Repsol Andorra', ev: 'FEDA EV', adaEcer: false, label: { pertalite: 'Sense Plom 95', pertamax: 'Sense Plom 98', turbo: 'Super 98', solar: 'Gasoil', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'FEDA kWh' }, ket: { pertalite: 'Bebas Pajak Andorra', pertamax: '98', turbo: 'Super', solar: 'Gasoil', dexlite: 'Clean', dex: 'Euro 6', listrik: 'FEDA' }, series: { pertalite: [[dn(2020, 1, 1), 1.15], [dn(2026, 1, 1), 1.44]], pertamax: [[dn(2020, 1, 1), 1.24], [dn(2026, 1, 1), 1.54]], turbo: [[dn(2020, 1, 1), 1.32], [dn(2026, 1, 1), 1.64]], solar: [[dn(2020, 1, 1), 1.05], [dn(2026, 1, 1), 1.34]] }, listrik: 0.30 },
    es: { mata: 'EUR', spbu: 'Repsol / Cepsa / BP España', ev: 'Iberdrola / Zunder EV', adaEcer: false, label: { pertalite: 'Sin Plomo 95', pertamax: 'Sin Plomo 98', turbo: 'Efitec 98', solar: 'Diésel e+', dexlite: 'Diésel e+10', dex: 'Euro 6 Diesel', listrik: 'Iberdrola kWh' }, ket: { pertalite: '95 · Spanyol', pertamax: '98', turbo: 'Efitec', solar: 'Diésel', dexlite: 'e+10', dex: 'Euro 6', listrik: 'Iberdrola' }, series: { pertalite: [[dn(2020, 1, 1), 1.24], [dn(2026, 1, 1), 1.58]], pertamax: [[dn(2020, 1, 1), 1.38], [dn(2026, 1, 1), 1.74]], turbo: [[dn(2020, 1, 1), 1.48], [dn(2026, 1, 1), 1.84]], solar: [[dn(2020, 1, 1), 1.15], [dn(2026, 1, 1), 1.49]] }, listrik: 0.48 },
    pt: { mata: 'EUR', spbu: 'Galp / Repsol / BP Portugal', ev: 'Mobi.E EV', adaEcer: false, label: { pertalite: 'Gasolina 95', pertamax: 'Gasolina 98', turbo: 'Evologic 98', solar: 'Gasóleo', dexlite: 'Gasóleo Evologic', dex: 'Euro 6 Diesel', listrik: 'Mobi.E kWh' }, ket: { pertalite: '95', pertamax: '98', turbo: 'Evologic', solar: 'Gasóleo', dexlite: 'Clean', dex: 'Euro 6', listrik: 'Mobi.E' }, series: { pertalite: [[dn(2020, 1, 1), 1.44], [dn(2026, 1, 1), 1.74]], pertamax: [[dn(2020, 1, 1), 1.58], [dn(2026, 1, 1), 1.88]], turbo: [[dn(2020, 1, 1), 1.68], [dn(2026, 1, 1), 1.98]], solar: [[dn(2020, 1, 1), 1.32], [dn(2026, 1, 1), 1.62]] }, listrik: 0.45 },
    gb: { mata: 'GBP', spbu: 'BP / Shell / Esso UK', ev: 'Gridserve / Instavolt', adaEcer: false, label: { pertalite: 'Unleaded 95 (E10)', pertamax: 'Super Unleaded 97', turbo: 'V-Power 99', solar: 'Diesel', dexlite: 'V-Power Diesel', dex: 'Euro 6 Diesel', listrik: 'Gridserve kWh' }, ket: { pertalite: '95 E10 · Pound', pertamax: '97+', turbo: '99 RON', solar: 'Diesel', dexlite: 'V-Power', dex: 'Euro 6', listrik: 'Gridserve' }, series: { pertalite: [[dn(2020, 1, 1), 1.18], [dn(2026, 1, 1), 1.44]], pertamax: [[dn(2020, 1, 1), 1.32], [dn(2026, 1, 1), 1.60]], turbo: [[dn(2020, 1, 1), 1.42], [dn(2026, 1, 1), 1.70]], solar: [[dn(2020, 1, 1), 1.22], [dn(2026, 1, 1), 1.50]] }, listrik: 0.69 },
    ie: { mata: 'EUR', spbu: 'Circle K / Applegreen Ireland', ev: 'ESB eCars', adaEcer: false, label: { pertalite: 'Unleaded 95', pertamax: 'MilesPlus 95', turbo: 'Super 98', solar: 'Diesel', dexlite: 'MilesPlus Diesel', dex: 'Euro 6 Diesel', listrik: 'ESB eCars kWh' }, ket: { pertalite: '95', pertamax: 'MilesPlus', turbo: '98', solar: 'Diesel', dexlite: 'MilesPlus', dex: 'Euro 6', listrik: 'ESB' }, series: { pertalite: [[dn(2020, 1, 1), 1.38], [dn(2026, 1, 1), 1.74]], pertamax: [[dn(2020, 1, 1), 1.48], [dn(2026, 1, 1), 1.85]], turbo: [[dn(2020, 1, 1), 1.58], [dn(2026, 1, 1), 1.95]], solar: [[dn(2020, 1, 1), 1.30], [dn(2026, 1, 1), 1.69]] }, listrik: 0.56 },
    dk: { mata: 'DKK', spbu: 'Circle K / OK / Q8 Denmark', ev: 'Clever / E.ON DK', adaEcer: false, label: { pertalite: 'Blyfri 95', pertamax: 'MilesPlus 95', turbo: 'V-Power 99', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'Clever kWh' }, ket: { pertalite: '95 · Krone', pertamax: 'MilesPlus', turbo: '99', solar: 'Diesel', dexlite: 'Clean', dex: 'Euro 6', listrik: 'Clever' }, series: { pertalite: [[dn(2020, 1, 1), 10.8], [dn(2026, 1, 1), 14.5]], pertamax: [[dn(2020, 1, 1), 11.8], [dn(2026, 1, 1), 15.6]], turbo: [[dn(2020, 1, 1), 12.6], [dn(2026, 1, 1), 16.5]], solar: [[dn(2020, 1, 1), 9.6], [dn(2026, 1, 1), 13.4]] }, listrik: 3.5 },
    se: { mata: 'SEK', spbu: 'Circle K / Preem / OKQ8 Sweden', ev: 'Ionity / InCharge', adaEcer: false, label: { pertalite: 'Bensin 95', pertamax: 'Bensin 98', turbo: 'V-Power 98', solar: 'Diesel', dexlite: 'HVO100', dex: 'Euro 6 Diesel', listrik: 'InCharge kWh' }, ket: { pertalite: '95 · Krona', pertamax: '98', turbo: 'V-Power', solar: 'Diesel', dexlite: 'HVO100', dex: 'Euro 6', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 14.2], [dn(2026, 1, 1), 17.6]], pertamax: [[dn(2020, 1, 1), 15.2], [dn(2026, 1, 1), 18.8]], turbo: [[dn(2020, 1, 1), 16.2], [dn(2026, 1, 1), 19.9]], solar: [[dn(2020, 1, 1), 14.8], [dn(2026, 1, 1), 17.8]] }, listrik: 4.5 },
    no: { mata: 'NOK', spbu: 'Circle K / Esso / Uno-X Norway', ev: 'Mer / Tesla Supercharger', adaEcer: false, label: { pertalite: 'Blyfri 95', pertamax: 'Blyfri 98', turbo: 'V-Power 98', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'Mer EV kWh' }, ket: { pertalite: '95 · Krone', pertamax: '98', turbo: 'V-Power', solar: 'Diesel', dexlite: 'Clean', dex: 'Euro 6', listrik: 'Mer' }, series: { pertalite: [[dn(2020, 1, 1), 15.2], [dn(2026, 1, 1), 21.5]], pertamax: [[dn(2020, 1, 1), 16.4], [dn(2026, 1, 1), 22.8]], turbo: [[dn(2020, 1, 1), 17.5], [dn(2026, 1, 1), 23.9]], solar: [[dn(2020, 1, 1), 14.2], [dn(2026, 1, 1), 20.4]] }, listrik: 3.8 },
    fi: { mata: 'EUR', spbu: 'Neste / ABC / St1 Finland', ev: 'K-Lataus / Virta', adaEcer: false, label: { pertalite: '95 E10', pertamax: '98 E5', turbo: 'Neste Pro 98', solar: 'Diesel', dexlite: 'Neste MY Diesel', dex: 'Euro 6 Diesel', listrik: 'Virta kWh' }, ket: { pertalite: '95 E10', pertamax: '98 E5', turbo: 'Pro 98', solar: 'Diesel', dexlite: 'MY Renewable', dex: 'Euro 6', listrik: 'Virta' }, series: { pertalite: [[dn(2020, 1, 1), 1.44], [dn(2026, 1, 1), 1.82]], pertamax: [[dn(2020, 1, 1), 1.54], [dn(2026, 1, 1), 1.94]], turbo: [[dn(2020, 1, 1), 1.64], [dn(2026, 1, 1), 2.05]], solar: [[dn(2020, 1, 1), 1.34], [dn(2026, 1, 1), 1.74]] }, listrik: 0.38 },
    is: { mata: 'ISK', spbu: 'N1 / Orkan / Olís Iceland', ev: 'Ísorka EV', adaEcer: false, label: { pertalite: 'Bensín 95', pertamax: 'Bensín 98', turbo: 'Super 98', solar: 'Dísil', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'Ísorka kWh' }, ket: { pertalite: '95 · Króna', pertamax: '98', turbo: 'Super', solar: 'Dísil', dexlite: 'Clean', dex: 'Euro 6', listrik: 'Geothermal EV' }, series: { pertalite: [[dn(2020, 1, 1), 225], [dn(2026, 1, 1), 315]], pertamax: [[dn(2020, 1, 1), 245], [dn(2026, 1, 1), 335]], turbo: [[dn(2020, 1, 1), 265], [dn(2026, 1, 1), 355]], solar: [[dn(2020, 1, 1), 215], [dn(2026, 1, 1), 305]] }, listrik: 45 },
    lt: { mata: 'EUR', spbu: 'Circle K / Viada / Neste LT', ev: 'Ignitis ON', adaEcer: false, label: { pertalite: '95', pertamax: '98', turbo: 'MilesPlus 98', solar: 'Diesel', dexlite: 'Pro Diesel', dex: 'Euro 6 Diesel', listrik: 'Ignitis kWh' }, ket: { pertalite: '95', pertamax: '98', turbo: 'MilesPlus', solar: 'Diesel', dexlite: 'Pro', dex: 'Euro 6', listrik: 'Ignitis' }, series: { pertalite: [[dn(2020, 1, 1), 1.15], [dn(2026, 1, 1), 1.48]], pertamax: [[dn(2020, 1, 1), 1.25], [dn(2026, 1, 1), 1.58]], turbo: [[dn(2020, 1, 1), 1.35], [dn(2026, 1, 1), 1.68]], solar: [[dn(2020, 1, 1), 1.08], [dn(2026, 1, 1), 1.44]] }, listrik: 0.42 },
    lv: { mata: 'EUR', spbu: 'Circle K / Virši / Neste LV', ev: 'e-mobi / Eleport', adaEcer: false, label: { pertalite: '95E', pertamax: '98E', turbo: 'MilesPlus 98', solar: 'DD Diesel', dexlite: 'Pro Diesel', dex: 'Euro 6 Diesel', listrik: 'Eleport kWh' }, ket: { pertalite: '95E', pertamax: '98E', turbo: 'MilesPlus', solar: 'DD', dex: 'Euro 6', dexlite: 'Pro', listrik: 'Eleport' }, series: { pertalite: [[dn(2020, 1, 1), 1.18], [dn(2026, 1, 1), 1.56]], pertamax: [[dn(2020, 1, 1), 1.28], [dn(2026, 1, 1), 1.66]], turbo: [[dn(2020, 1, 1), 1.38], [dn(2026, 1, 1), 1.76]], solar: [[dn(2020, 1, 1), 1.12], [dn(2026, 1, 1), 1.52]] }, listrik: 0.44 },
    ee: { mata: 'EUR', spbu: 'Circle K / Alexela / Olerex', ev: 'Elmo / Enefit Volt', adaEcer: false, label: { pertalite: '95', pertamax: '98', turbo: 'MilesPlus 98', solar: 'Diisel', dexlite: 'Clean Diesel', dex: 'Euro 6 Diesel', listrik: 'Enefit kWh' }, ket: { pertalite: '95', pertamax: '98', turbo: 'MilesPlus', solar: 'Diisel', dexlite: 'Clean', dex: 'Euro 6', listrik: 'Enefit' }, series: { pertalite: [[dn(2020, 1, 1), 1.25], [dn(2026, 1, 1), 1.62]], pertamax: [[dn(2020, 1, 1), 1.35], [dn(2026, 1, 1), 1.72]], turbo: [[dn(2020, 1, 1), 1.45], [dn(2026, 1, 1), 1.82]], solar: [[dn(2020, 1, 1), 1.18], [dn(2026, 1, 1), 1.56]] }, listrik: 0.39 },
    ua: { mata: 'UAH', spbu: 'OKKO / WOG / Ukrnafta', ev: 'TOKA / Yasno EV', adaEcer: false, label: { pertalite: 'A-95', pertamax: 'Pulls 95', turbo: 'Mustang 100', solar: 'DP Diesel', dexlite: 'Pulls Diesel', dex: 'Euro 5 Diesel', listrik: 'Yasno kWh' }, ket: { pertalite: 'A-95 · Hryvnia', pertamax: 'Pulls 95', turbo: '100', solar: 'DP', dexlite: 'Pulls', dex: 'Euro 5', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 24], [dn(2026, 1, 1), 56]], pertamax: [[dn(2020, 1, 1), 27], [dn(2026, 1, 1), 59]], turbo: [[dn(2020, 1, 1), 30], [dn(2026, 1, 1), 64]], solar: [[dn(2020, 1, 1), 23], [dn(2026, 1, 1), 53]] }, listrik: 15 },
    md: { mata: 'MDL', spbu: 'Petrom / Rompetrol / Lukoil MD', ev: 'EV Point Moldova', adaEcer: false, label: { pertalite: 'A-95', pertamax: 'A-98', turbo: 'EfixS 98', solar: 'Motorină', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'kWh' }, ket: { pertalite: 'A-95', pertamax: 'A-98', turbo: 'EfixS', solar: 'Motorină', dexlite: 'Clean', dex: 'Euro 5', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 16.5], [dn(2026, 1, 1), 23.8]], pertamax: [[dn(2020, 1, 1), 18.2], [dn(2026, 1, 1), 25.5]], turbo: [[dn(2020, 1, 1), 19.5], [dn(2026, 1, 1), 27.0]], solar: [[dn(2020, 1, 1), 14.8], [dn(2026, 1, 1), 20.6]] }, listrik: 4.5 },
    by: { mata: 'BYN', spbu: 'Belorusneft / Gazpromneft BY', ev: 'Malanka EV', adaEcer: false, label: { pertalite: 'AI-92', pertamax: 'AI-95', turbo: 'AI-98', solar: 'DT Diesel', dexlite: 'Arctic Diesel', dex: 'Euro 5 Diesel', listrik: 'Malanka kWh' }, ket: { pertalite: 'AI-92 · BYN', pertamax: 'AI-95', turbo: 'AI-98', solar: 'DT', dexlite: 'Arctic', dex: 'Euro 5', listrik: 'Malanka' }, series: { pertalite: [[dn(2020, 1, 1), 1.70], [dn(2026, 1, 1), 2.36]], pertamax: [[dn(2020, 1, 1), 1.80], [dn(2026, 1, 1), 2.46]], turbo: [[dn(2020, 1, 1), 2.02], [dn(2026, 1, 1), 2.68]], solar: [[dn(2020, 1, 1), 1.80], [dn(2026, 1, 1), 2.46]] }, listrik: 0.52 },
    ru: { mata: 'RUB', spbu: 'Lukoil / Rosneft / Gazpromneft', ev: 'Punkt E / Mosenergo', adaEcer: false, label: { pertalite: 'AI-92', pertamax: 'AI-95', turbo: 'AI-100 Ekto', solar: 'DT Diesel', dexlite: 'Winter Diesel', dex: 'Euro 5 Diesel', listrik: 'Punkt E kWh' }, ket: { pertalite: 'AI-92 · Rubel Murah', pertamax: 'AI-95', turbo: 'AI-100', solar: 'DT', dexlite: 'Winter', dex: 'Euro 5', listrik: 'EV' }, series: { pertalite: [[dn(2020, 1, 1), 43], [dn(2026, 1, 1), 54]], pertamax: [[dn(2020, 1, 1), 47], [dn(2026, 1, 1), 59]], turbo: [[dn(2020, 1, 1), 54], [dn(2026, 1, 1), 74]], solar: [[dn(2020, 1, 1), 48], [dn(2026, 1, 1), 66]] }, listrik: 15 },
    la: {
      mata: 'LAK', spbu: 'Lao State Fuel (LSFC) / PTT Laos', ev: 'Vientiane EV Charger', adaEcer: true, ecerNama: 'Kios Botol BBM Mekong',
      label: { pertalite: 'Regular 91', pertamax: 'Super 95', turbo: 'Premium 97', solar: 'Lao Diesel', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'Charger kWh' },
      ket: { pertalite: 'RON 91 · Lao Kip', pertamax: 'RON 95 · Oktan Tinggi', turbo: 'RON 97 · Impor', solar: 'Diesel Niaga Laos', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'Tarif kWh' },
      series: {
        pertalite: [[dn(2020, 1, 1), 9400], [dn(2022, 7, 1), 23200], [dn(2024, 1, 1), 22800], [dn(2026, 1, 1), 22500]],
        pertamax: [[dn(2020, 1, 1), 10800], [dn(2022, 7, 1), 28900], [dn(2024, 1, 1), 28200], [dn(2026, 1, 1), 27800]],
        turbo: [[dn(2020, 1, 1), 12400], [dn(2022, 7, 1), 32500], [dn(2026, 1, 1), 31200]],
        solar: [[dn(2020, 1, 1), 8100], [dn(2022, 7, 1), 20500], [dn(2024, 1, 1), 19600], [dn(2026, 1, 1), 19200]]
      }, listrik: 2800
    },
    kh: {
      mata: 'KHR', spbu: 'Tela / Sokimex / PTT Cambodia', ev: 'Phnom Penh EV Fast', adaEcer: true, ecerNama: 'Kios Botol Pinggir Jalan',
      label: { pertalite: 'Regular 92', pertamax: 'Super 95', turbo: 'Supreme 97', solar: 'Tela Diesel', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'EV Fast kWh' },
      ket: { pertalite: 'RON 92 · Pasar Kamboja', pertamax: 'RON 95 · Premium', turbo: 'RON 97 · Performa', solar: 'Diesel Kamboja', dexlite: 'Clean Diesel', dex: 'Euro 5 Diesel', listrik: 'Tarif EDC kWh' },
      series: {
        pertalite: [[dn(2020, 1, 1), 3150], [dn(2022, 6, 1), 5700], [dn(2024, 1, 1), 4350], [dn(2026, 1, 1), 4250]],
        pertamax: [[dn(2020, 1, 1), 3650], [dn(2022, 6, 1), 6350], [dn(2024, 1, 1), 5050], [dn(2026, 1, 1), 4950]],
        turbo: [[dn(2020, 1, 1), 4150], [dn(2022, 6, 1), 7100], [dn(2026, 1, 1), 5650]],
        solar: [[dn(2020, 1, 1), 2750], [dn(2022, 6, 1), 5450], [dn(2024, 1, 1), 4150], [dn(2026, 1, 1), 4050]]
      }, listrik: 980
    },
    vn: {
      mata: 'VND', spbu: 'Petrolimex / PVOIL Vietnam', ev: 'VinFast Charging Station', adaEcer: false,
      label: { pertalite: 'E5 RON 92-II', pertamax: 'RON 95-III', turbo: 'RON 95-V Euro 5', solar: 'Diesel DO 0.05S', dexlite: 'Diesel DO 0.001S-V', dex: 'Euro 5 Diesel', listrik: 'VinFast DC kWh' },
      ket: { pertalite: 'Bioetanol E5 · Harga Petrolimex', pertamax: 'RON 95-III · Populer Vietnam', turbo: 'RON 95-V · Euro 5', solar: 'Diesel Standar Vietnam', dexlite: 'Diesel Bersih 0.001S', dex: 'Euro 5 Diesel', listrik: 'VinFast V-Green' },
      series: {
        pertalite: [[dn(2020, 1, 1), 19200], [dn(2020, 4, 28), 11900], [dn(2022, 6, 21), 31300], [dn(2024, 1, 1), 21900], [dn(2026, 1, 1), 21200]],
        pertamax: [[dn(2020, 1, 1), 20100], [dn(2020, 4, 28), 12560], [dn(2022, 6, 21), 32870], [dn(2024, 1, 1), 22950], [dn(2026, 1, 1), 22400]],
        turbo: [[dn(2020, 1, 1), 21200], [dn(2022, 6, 21), 33900], [dn(2024, 1, 1), 23800], [dn(2026, 1, 1), 23300]],
        solar: [[dn(2020, 1, 1), 16200], [dn(2022, 6, 21), 30010], [dn(2024, 1, 1), 20450], [dn(2026, 1, 1), 19900]]
      }, listrik: 3858
    },
    ph: {
      mata: 'PHP', spbu: 'Petron / Shell / Caltex Philippines', ev: 'ACMobility EV Fast', adaEcer: true, ecerNama: 'Sari-Sari Fuel Bottle',
      label: { pertalite: 'Xtra Advance (RON 91)', pertamax: 'XCS (RON 95)', turbo: 'Petron Blaze 100', solar: 'Diesel Max', dexlite: 'Turbo Diesel', dex: 'V-Power Diesel', listrik: 'ACMobility DC kWh' },
      ket: { pertalite: 'RON 91 · Unleaded', pertamax: 'RON 95 · XCS / V-Power', turbo: 'RON 100 · Racing', solar: 'Diesel Standar', dexlite: 'Turbo Diesel', dex: 'Premium Diesel', listrik: 'Tarif EV Manila/Cebu' },
      series: {
        pertalite: [[dn(2020, 1, 1), 49], [dn(2020, 4, 1), 36], [dn(2022, 6, 1), 84], [dn(2024, 1, 1), 59], [dn(2026, 1, 1), 58]],
        pertamax: [[dn(2020, 1, 1), 53], [dn(2020, 4, 1), 40], [dn(2022, 6, 1), 89], [dn(2024, 1, 1), 63], [dn(2026, 1, 1), 62]],
        turbo: [[dn(2020, 1, 1), 58], [dn(2022, 6, 1), 95], [dn(2024, 1, 1), 69], [dn(2026, 1, 1), 68]],
        solar: [[dn(2020, 1, 1), 41], [dn(2020, 4, 1), 29], [dn(2022, 6, 1), 86], [dn(2024, 1, 1), 55], [dn(2026, 1, 1), 54]]
      }, listrik: 24
    }
  };
  var KURS_PATOK_BBM = { SGD: 12460, MYR: 3860, BND: 12460, USD: 16200, THB: 470, MMK: 7.7, BDT: 135, INR: 192, PKR: 58, IRR: 0.25, IQD: 12.4, KWD: 52600, JOD: 22850, SAR: 4320, AED: 4410, QAR: 4450, BHD: 42950, OMR: 42080, YER: 64, CNY: 2240, HKD: 2080, MOP: 2020, TWD: 505, KRW: 11.8, JPY: 108, KZT: 33, KGS: 186, UZS: 1.28, TMT: 4620, TJS: 1520, AFN: 228, NPR: 120, BTN: 192, LKR: 54, MVR: 1050, SYP: 1.2, LBP: 0.18, ILS: 4450, AZN: 9530, GEL: 5850, AMD: 41.5, MNT: 4.7, KPW: 18, AUD: 10500, TRY: 475, EUR: 17500, BGN: 8950, RON: 3520, RSD: 150, MKD: 285, ALL: 175, BAM: 8950, HUF: 43.5, CZK: 695, PLN: 4120, CHF: 18400, GBP: 20650, DKK: 2345, SEK: 1540, NOK: 1480, ISK: 116, UAH: 395, MDL: 910, BYN: 4950, RUB: 168, LAK: 0.75, KHR: 4.0, VND: 0.64, PHP: 278 };
  function spbuNegara(neg) {
    if (!neg || neg === 'id') {
      return {
        neg: 'id', mata: 'IDR', spbu: 'SPBU Pertamina', ev: 'SPKLU PLN Fast Charging', adaEcer: true, ecerNama: 'Warung Madura',
        label: { pertalite: 'Pertalite', pertamax: 'Pertamax', turbo: 'Pertamax Turbo', solar: 'Bio Solar', dexlite: 'Dexlite', dex: 'Pertamina Dex', listrik: 'SPKLU Fast DC' },
        ket: { pertalite: 'RON 90 · Subsidi', pertamax: 'RON 92 · Bersih', turbo: 'RON 98 · Performa', solar: 'CN 48 · Subsidi', dexlite: 'CN 51 · Premium', dex: 'CN 53 · Performa', listrik: 'SPKLU Fast DC' }
      };
    }
    var d = BBM_NEGARA[neg] || {
      mata: 'USD', spbu: 'Local Petrol Station', ev: 'Fast EV Station', adaEcer: false,
      label: { pertalite: 'Regular 91', pertamax: 'Premium 95', turbo: 'Super 98', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'Fast EV kWh' },
      ket: { pertalite: 'RON 91', pertamax: 'RON 95', turbo: 'RON 98', solar: 'Diesel', dexlite: 'Clean Diesel', dex: 'Euro Diesel', listrik: 'Fast DC' },
      series: { pertalite: [[0, 1.15]], pertamax: [[0, 1.32]], turbo: [[0, 1.50]], solar: [[0, 1.10]] }, listrik: 0.35
    };
    return { neg: neg, mata: d.mata, spbu: d.spbu, ev: d.ev, adaEcer: !!d.adaEcer, ecerNama: d.ecerNama || 'Kios Bensin Lokal', label: d.label, ket: d.ket };
  }
  function bbmNegara(n, jenis, neg, wil, kursOpt) {
    if (!neg || neg === 'id') {
      var hrId = bbm(n, jenis, wil || 'jawa');
      return { mata: 'IDR', simbol: 'Rp', hargaLokal: hrId, hargaRp: hrId };
    }
    var d = BBM_NEGARA[neg];
    var inf = spbuNegara(neg);
    var hargaLokal = 1.25;
    if (jenis === 'listrik') {
      hargaLokal = (d && d.listrik) || 0.35;
    } else if (d && d.series) {
      var key = jenis;
      if (jenis === 'dexlite' || jenis === 'dex') key = 'solar';
      var tbl = d.series[key] || d.series.pertamax || d.series.pertalite;
      hargaLokal = cari(tbl, n != null ? n : dn(2024, 1, 1));
      if (jenis === 'dexlite') hargaLokal *= 1.12;
      if (jenis === 'dex') hargaLokal *= 1.22;
      if (neg === 'kw') hargaLokal = Math.round(hargaLokal * 1000) / 1000;
      else if (neg === 'my' || neg === 'bn' || neg === 'sg' || neg === 'tl' || neg === 'jo' || neg === 'sa') hargaLokal = Math.round(hargaLokal * 100) / 100;
      else if (neg === 'th') hargaLokal = Math.round(hargaLokal * 10) / 10;
      else hargaLokal = Math.round(hargaLokal);
    } else {
      var ras = { pertalite: 1.0, pertamax: 1.15, turbo: 1.32, solar: 0.96, dexlite: 1.08, dex: 1.18 };
      hargaLokal = Math.round((1.15 * (ras[jenis] || 1)) * 100) / 100;
    }
    var kurs = kursOpt || kursAsing(inf.mata, n) || KURS_PATOK_BBM[inf.mata] || 16200;
    var hargaRp = Math.max(50, Math.round(hargaLokal * kurs));
    return { mata: inf.mata, hargaLokal: hargaLokal, hargaRp: hargaRp, spbu: inf.spbu, ev: inf.ev };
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

  /* Kurs historis nyata per tahun (unit mata uang lokal per 1 USD, 2020–2026) -> dihitung silang terhadap USD/IDR hari game */
  var PER_USD_THN = {
    USD: [1, 1, 1, 1, 1, 1, 1],
    SGD: [1.38, 1.34, 1.38, 1.34, 1.34, 1.33, 1.31], BND: [1.38, 1.34, 1.38, 1.34, 1.34, 1.33, 1.31],
    MYR: [4.20, 4.14, 4.40, 4.56, 4.57, 4.42, 4.28], THB: [31.3, 32.0, 35.1, 34.8, 35.3, 34.1, 33.5],
    MMK: [1380, 1650, 1950, 2100, 2100, 2100, 2100], LAK: [9050, 9650, 14800, 19200, 21600, 21800, 22000],
    KHR: [4080, 4070, 4090, 4110, 4080, 4050, 4040], VND: [23200, 22900, 23400, 23850, 25100, 25450, 25500],
    PHP: [49.6, 49.3, 54.5, 55.6, 57.3, 57.8, 57.5], CNY: [6.90, 6.45, 6.73, 7.08, 7.20, 7.26, 7.22],
    HKD: [7.76, 7.77, 7.83, 7.83, 7.80, 7.78, 7.78], MOP: [7.99, 8.00, 8.06, 8.06, 8.03, 8.01, 8.01],
    TWD: [29.6, 28.0, 29.8, 31.2, 32.1, 32.5, 32.2], KRW: [1180, 1144, 1292, 1306, 1365, 1410, 1390],
    JPY: [106.8, 109.8, 131.5, 140.5, 151.5, 150.0, 148.0], INR: [74.1, 73.9, 78.6, 82.6, 83.7, 85.8, 86.2],
    BDT: [84.8, 85.1, 93.5, 108.0, 117.5, 121.0, 122.0], PKR: [161.8, 162.8, 204.9, 280.4, 278.5, 279.0, 280.0],
    LKR: [185.5, 198.8, 324.0, 327.0, 302.0, 298.0, 296.0], NPR: [118.5, 118.2, 125.8, 132.1, 133.9, 137.2, 137.9],
    BTN: [74.1, 73.9, 78.6, 82.6, 83.7, 85.8, 86.2], MVR: [15.4, 15.4, 15.4, 15.4, 15.4, 15.4, 15.4],
    AFN: [76.8, 82.5, 89.2, 79.5, 71.0, 71.5, 72.0], IRR: [42000, 42000, 50000, 58000, 64800, 68000, 70000],
    IQD: [1190, 1460, 1460, 1310, 1310, 1310, 1310], KWD: [0.306, 0.302, 0.306, 0.307, 0.307, 0.308, 0.308],
    JOD: [0.709, 0.709, 0.709, 0.709, 0.709, 0.709, 0.709], SAR: [3.75, 3.75, 3.75, 3.75, 3.75, 3.75, 3.75],
    AED: [3.6725, 3.6725, 3.6725, 3.6725, 3.6725, 3.6725, 3.6725], QAR: [3.64, 3.64, 3.64, 3.64, 3.64, 3.64, 3.64],
    BHD: [0.376, 0.376, 0.376, 0.376, 0.376, 0.376, 0.376], OMR: [0.3845, 0.3845, 0.3845, 0.3845, 0.3845, 0.3845, 0.3845],
    YER: [250, 250, 250, 250, 250, 250, 250], SYP: [1256, 2512, 3000, 8500, 13500, 13500, 13500],
    LBP: [1507, 1507, 1507, 15000, 89500, 89500, 89500], ILS: [3.44, 3.23, 3.36, 3.68, 3.70, 3.65, 3.64],
    KZT: [413, 426, 461, 456, 470, 505, 510], UZS: [10050, 10610, 11050, 11750, 12650, 12900, 13000],
    KGS: [77.3, 84.6, 84.1, 87.8, 86.9, 87.5, 87.8], TJS: [10.3, 11.3, 10.9, 10.9, 10.7, 10.8, 10.9],
    TMT: [3.5, 3.5, 3.5, 3.5, 3.5, 3.5, 3.5], AZN: [1.70, 1.70, 1.70, 1.70, 1.70, 1.70, 1.70],
    GEL: [3.11, 3.22, 2.91, 2.63, 2.72, 2.78, 2.77], AMD: [489, 504, 435, 392, 392, 393, 390],
    MNT: [2813, 2849, 3140, 3450, 3390, 3450, 3480], KPW: [900, 900, 900, 900, 900, 900, 900],
    AUD: [1.45, 1.33, 1.44, 1.51, 1.52, 1.55, 1.54], TRY: [7.01, 8.89, 16.56, 23.74, 32.85, 36.20, 38.50],
    EUR: [0.877, 0.845, 0.950, 0.924, 0.924, 0.935, 0.920], BGN: [1.715, 1.653, 1.858, 1.807, 1.807, 1.829, 1.800],
    RON: [4.24, 4.16, 4.69, 4.57, 4.60, 4.65, 4.60], RSD: [103.1, 99.4, 111.6, 108.3, 108.2, 109.5, 108.0],
    MKD: [54.0, 52.0, 58.5, 56.9, 56.8, 57.5, 56.8], ALL: [108.6, 103.5, 113.0, 100.8, 92.5, 92.0, 91.5],
    BAM: [1.715, 1.653, 1.858, 1.807, 1.807, 1.829, 1.800], HUF: [308, 303, 372, 353, 365, 375, 372],
    CZK: [23.2, 21.7, 23.4, 22.2, 23.2, 23.5, 23.3], PLN: [3.90, 3.86, 4.46, 4.20, 3.98, 4.02, 3.95],
    CHF: [0.939, 0.914, 0.955, 0.899, 0.880, 0.885, 0.880], GBP: [0.779, 0.727, 0.809, 0.804, 0.783, 0.790, 0.785],
    DKK: [6.54, 6.29, 7.07, 6.89, 6.90, 6.98, 6.87], SEK: [9.20, 8.58, 10.12, 10.61, 10.56, 10.65, 10.50],
    NOK: [9.41, 8.59, 9.61, 10.56, 10.74, 10.95, 10.80], ISK: [135.4, 127.0, 135.3, 137.9, 138.0, 139.5, 139.0],
    UAH: [27.0, 27.3, 32.3, 36.6, 40.2, 41.8, 42.2], MDL: [17.3, 17.7, 18.9, 18.2, 17.8, 18.0, 18.1],
    BYN: [2.44, 2.54, 2.62, 3.00, 3.25, 3.28, 3.30], RUB: [72.1, 73.7, 68.5, 85.2, 92.6, 95.0, 96.0]
  };
  function kursAsing(mata, n) {
    if (!mata || mata === 'IDR') return 1;
    var row = PER_USD_THN[mata];
    var hariVal = n != null ? n : dn(2020, 1, 1);
    var usdIdr = pasar('usd', hariVal);
    if (usdIdr == null) {
      var tblU = PASAR.usd;
      usdIdr = hariVal < tblU[0][0] ? tblU[0][1] : tblU[tblU.length - 1][1];
    }
    if (!row) return null;
    var d = new Date(hariVal * HARI), y = d.getUTCFullYear();
    var mFrac = (d.getUTCMonth() + d.getUTCDate() / 30) / 12;
    var i0 = Math.max(0, Math.min(6, y - 2020));
    var i1 = Math.min(6, i0 + 1);
    var perUsd = row[i0] + (row[i1] - row[i0]) * mFrac;
    var k = usdIdr / Math.max(0.01, perUsd);
    if (k >= 1000) return Math.round(k / 10) * 10;
    if (k >= 100) return Math.round(k);
    if (k >= 10) return Math.round(k * 10) / 10;
    if (k >= 1) return Math.round(k * 100) / 100;
    return Math.round(k * 1000) / 1000;
  }

  g.KK_SEJARAH = { pasar: pasar, adaPasar: adaPasar, mulaiPasar: mulaiPasar, daftar: daftar, fh: fh, fu: fu, faktorUpah: faktorUpah, faktorRokok: faktorRokok, terapkan: terapkan, bbm: bbm, bbmNegara: bbmNegara, spbuNegara: spbuNegara, kursAsing: kursAsing, inflasiTahun: inflasiTahun, umpTahun: umpTahun, ihk: ihk, faktorHarga: faktorHarga, AKHIR_NYATA: AKHIR_NYATA };
})(typeof window !== 'undefined' ? window : globalThis);
