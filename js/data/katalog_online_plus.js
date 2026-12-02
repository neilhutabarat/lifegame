/* katalog_online_plus.js — P242 (Tahap 3 / Poin 8):
   Ekspansi ribuan katalog resmi untuk Toko Online (Furniture & Elektronik Rumah,
   Fashion Lokal/Global/Luxury/Sepatu, Laptop/Tablet/PC 2020–2026, Charger & Kabel,
   serta Power Bank & Power Station). Ringan, deterministik, akurat tahun rilis. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA;
  if (!N) return;

  function slug(s) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  }

  /* =========================================================================
     1. TOKO FURNITURE & ELEKTRONIK RUMAH (+600 produk nyata Tokopedia & Shopee)
     ========================================================================= */
  N.barangRumah = N.barangRumah || [];
  var adaBarang = {};
  N.barangRumah.forEach(function (b) { adaBarang[b.id] = 1; });

  function tambahBarang(id, toko, kat, merek, nama, harga, watt, rumah, ket, dampak) {
    if (adaBarang[id]) return;
    adaBarang[id] = 1;
    N.barangRumah.push({
      id: id, toko: toko, kat: kat, merek: merek, nama: nama,
      harga: Math.round(harga / 1000) * 1000, watt: watt || 0, rumah: !!rumah,
      ket: ket, dampak: dampak || ('✨ ' + ket)
    });
  }

  /* Generator seri Elektronik Rumah (AC, TV, Kulkas, Mesin Cuci, Air Purifier, Kipas, Vacuum, Water Heater) */
  var SERI_ELEK = [
    {
      kat: 'elektronik', watt: 0.45, rumah: true, dampak: '❄️ Ruangan sejuk merata · Tidur lebih nyenyak & produktif',
      merek: ['Daikin', 'Panasonic', 'Sharp', 'LG', 'Samsung', 'Gree', 'Midea', 'Aqua', 'Polytron', 'Changhong'],
      model: [
        ['AC Split 0.5 PK Standard', 3150000, 'Hemat listrik untuk kamar tidur 3×3m'],
        ['AC Split 0.5 PK Low Watt', 3650000, 'Tarikan daya rendah 330W cocok rumah 900VA'],
        ['AC Split 1 PK Inverter', 4850000, 'Inverter senyap hemat listrik hingga 45%'],
        ['AC Split 1.5 PK Inverter', 6450000, 'Dingin cepat untuk ruang tamu atau kamar besar'],
        ['AC Split 2 PK Inverter Pro', 8950000, 'Kapasitas besar + filter PM2.5 & WiFi control'],
        ['AC Portable 1 PK', 4350000, 'Praktis tanpa bobok tembok untuk kos & kontrakan']
      ]
    },
    {
      kat: 'hiburan', watt: 0.12, rumah: false, dampak: '📺 Nonton film & main konsol makin puas (+stamina santai)',
      merek: ['Samsung', 'LG', 'Sony Bravia', 'TCL', 'Xiaomi TV', 'Sharp', 'Polytron', 'Coocaa', 'Hisense', 'Philips'],
      model: [
        ['Smart TV LED 32" HD', 1950000, 'Android/Google TV ringkas untuk kamar kos'],
        ['Smart TV LED 43" 4K UHD', 3650000, 'Resolusi 4K tajam + HDR10 & Dolby Audio'],
        ['QLED Smart TV 50" 4K', 5850000, 'Warna Quantum Dot cerah untuk ruang keluarga'],
        ['QLED Smart TV 55" 120Hz', 8450000, 'Refresh rate 120Hz VRR mulus buat PS5/PC'],
        ['OLED Smart TV 65" 4K Cinema', 19500000, 'Hitam pekat sempurna + Dolby Vision Atmos'],
        ['Mini-LED Smart TV 75" 4K', 24500000, 'Layar raksasa bioskop pribadi di rumah']
      ]
    },
    {
      kat: 'elektronik', watt: 0.15, rumah: true, dampak: '🧊 Stok makanan & minuman selalu segar · Hemat jajan harian',
      merek: ['LG', 'Samsung', 'Sharp', 'Panasonic', 'Aqua', 'Polytron', 'Toshiba', 'Electrolux', 'Hitachi', 'Modena'],
      model: [
        ['Kulkas 1 Pintu 160L', 1750000, 'Ringkas & hemat listrik untuk kos/kontrakan'],
        ['Kulkas 2 Pintu 230L No-Frost', 3250000, 'Tanpa bunga es + rak kaca tempered kuat'],
        ['Kulkas 2 Pintu 340L Inverter', 5150000, 'Kompresor inverter senyap & dingin merata'],
        ['Kulkas Side-by-Side 520L', 9850000, 'Kapasitas keluarga besar + panel digital'],
        ['Kulkas French Door 600L Smart', 16500000, 'Dispenser air es & kontrol suhu pintar'],
        ['Freezer Box 200L', 2950000, 'Bekukan bahan stok usaha atau daging segar']
      ]
    },
    {
      kat: 'elektronik', watt: 0.35, rumah: true, dampak: '🧺 Hemat waktu & biaya laundry · Pakaian selalu wangi bersih',
      merek: ['LG', 'Samsung', 'Electrolux', 'Sharp', 'Panasonic', 'Aqua', 'Polytron', 'Modena', 'Midea', 'Toshiba'],
      model: [
        ['Mesin Cuci 2 Tabung 7 Kg', 1450000, 'Tangguh, irit air & mudah dirawat'],
        ['Mesin Cuci Top Load 8 Kg', 2850000, 'Otomatis 1 tabung + tabung stainless anti karat'],
        ['Mesin Cuci Top Load 11 Kg Inverter', 4150000, 'Muat bedcover & hemat listrik'],
        ['Mesin Cuci Front Load 8 Kg', 5450000, 'Pencucian uap higienis lembut di serat kain'],
        ['Mesin Cuci Front Load 10 Kg AI', 7650000, 'Sensor beban otomatis + cuci cepat 15 menit'],
        ['Washer Dryer Combo 10/6 Kg', 10900000, 'Cuci & langsung kering 100% siap pakai']
      ]
    },
    {
      kat: 'elektronik', watt: 0.05, rumah: false, dampak: '🌬️ Udara rumah bersih & nyaman · Kesehatan terjaga',
      merek: ['Xiaomi', 'Sharp', 'Philips', 'Daikin', 'Levoit', 'Blueair', 'Samsung', 'Coway', 'Dyson', 'Miyako'],
      model: [
        ['Kipas Angin Berdiri 16" Remote', 385000, 'Hembusan kencang 3 kecepatan + timer tidur'],
        ['Air Cooler 10L Ionizer', 1150000, 'Sejuk alami dengan tangki es gel'],
        ['Air Purifier HEPA 13 (30m²)', 1450000, 'Saring debu halus PM2.5, asap & bau'],
        ['Air Purifier Pro Smart (60m²)', 3250000, 'Sensor kualitas udara real-time + mode tidur'],
        ['Vacuum Cleaner Cordless Stick', 2150000, 'Ringan tanpa kabel untuk lantai & sofa'],
        ['Robot Vacuum & Mop Laser LiDAR', 4850000, 'Sapu & pel otomatis terjadwal lewat HP']
      ]
    }
  ];

  SERI_ELEK.forEach(function (grp, gi) {
    grp.merek.forEach(function (mrk, mi) {
      grp.model.forEach(function (md, di) {
        var mult = 0.88 + ((mi * 7 + di * 3) % 9) * 0.035;
        var toko = (mi + di) % 2 === 0 ? 'tokopedia' : 'shopee';
        var id = 'brg_el_' + gi + '_' + slug(mrk) + '_' + di;
        tambahBarang(id, toko, grp.kat, mrk, mrk + ' ' + md[0], md[1] * mult, grp.watt, grp.rumah && di >= 1, md[2], grp.dampak);
      });
    });
  });

  /* Generator seri Dapur & Masak (+120 produk) */
  var SERI_DAPUR = [
    {
      merek: ['Philips', 'Miyako', 'Cosmos', 'Yong Ma', 'Sharp', 'Tefal', 'Modena', 'Rinnai', 'Electrolux', 'Oxone', 'Bolde', 'Kris'],
      model: [
        ['Rice Cooker Digital 1.8L Low Carbo', 685000, 'Nasi pulen & mode rendah gula untuk diet sehat'],
        ['Air Fryer Digital 4.5L', 1150000, 'Goreng renyah tanpa minyak · Sehat & cepat'],
        ['Air Fryer Oven 12L', 1850000, 'Bisa panggang ayam utuh, kue & kentang'],
        ['Oven Listrik 33L Convection', 1350000, 'Api atas bawah merata untuk roti & kue'],
        ['Microwave Solo 20L Digital', 1290000, 'Panaskan makanan & defrost dalam hitungan menit'],
        ['Kompor Gas 2 Tungku Kaca Tempered', 980000, 'Api biru hemat gas + tampilan dapur modern'],
        ['Kompor Induksi Tanam 2 Zona', 2850000, 'Masak cepat tanpa api + pengaman anak'],
        ['Blender Kaca 1.5L + Dry Mill', 465000, 'Haluskan jus, bumbu dapur & es batu'],
        ['Slow Juicer Cold-Press', 1650000, 'Sari buah murni nutrisi maksimal tanpa ampas'],
        ['Mesin Kopi Espresso 15 Bar', 2450000, 'Seduh espresso & cappuccino ala kafe di rumah']
      ]
    }
  ];
  SERI_DAPUR[0].merek.forEach(function (mrk, mi) {
    SERI_DAPUR[0].model.forEach(function (md, di) {
      var mult = 0.85 + ((mi * 5 + di * 2) % 8) * 0.04;
      var toko = (mi + di) % 2 === 0 ? 'shopee' : 'tokopedia';
      var id = 'brg_dp_' + slug(mrk) + '_' + di;
      tambahBarang(id, toko, 'dapur', mrk, mrk + ' ' + md[0], md[1] * mult, 0.2, false, md[2], '🍳 Masak di rumah lebih enak, hemat & sehat');
    });
  });

  /* Generator seri Perabot & Furniture (+120 produk) */
  var SERI_PERABOT = [
    {
      merek: ['IKEA', 'Informa', 'Dekoruma', 'Olympic', 'King Koil', 'Serta', 'Florence', 'Comforta', 'Vivere', 'Cellini', 'Pexio', 'Fantech'],
      model: [
        ['Kasur Springbed Queen 160×200', 3850000, 'Per pegas empuk menopang tulang punggung'],
        ['Kasur Full Latex King 180×200', 8900000, 'Anti tungau & super nyaman kualitas hotel bintang 5'],
        ['Sofa Minimalis 3 Dudukan', 4450000, 'Kain linen lembut + rangka kayu solid kuat'],
        ['Sofa L-Shape Ruang Keluarga', 7250000, 'Luas untuk kumpul keluarga & nonton bareng'],
        ['Sofa Recliner Kulit Premium', 6850000, 'Sandaran kaki otomatis rileks setelah seharian narik'],
        ['Lemari Pakaian 3 Pintu Sliding', 3150000, 'Hemat ruang + cermin full body'],
        ['Meja Kerja Minimalis 140cm', 1450000, 'Luas untuk dual monitor & laptop kerja remote'],
        ['Kursi Ergonomis Mesh Lumbar', 2150000, 'Dukungan pinggang anti pegal saat kerja lama'],
        ['Meja Makan 4 Kursi Kayu Jati', 3650000, 'Tahan lama & hangat untuk makan bersama'],
        ['Rak Buku & Pajangan 5 Tingkat', 980000, 'Rapi simpan buku, koleksi game & dekorasi']
      ]
    }
  ];
  SERI_PERABOT[0].merek.forEach(function (mrk, mi) {
    SERI_PERABOT[0].model.forEach(function (md, di) {
      var mult = 0.82 + ((mi * 3 + di * 5) % 9) * 0.045;
      var toko = (mi + di) % 2 === 0 ? 'tokopedia' : 'shopee';
      var id = 'brg_pr_' + slug(mrk) + '_' + di;
      tambahBarang(id, toko, 'perabot', mrk, mrk + ' ' + md[0], md[1] * mult, 0, di <= 5, md[2], '🛋️ Rumah makin nyaman, estetik & pulihkan stamina lebih cepat');
    });
  });

  /* Generator seri Gadget, Audio, Kamera & Smart Home (+100 produk) */
  var SERI_GADGET_HOME = [
    {
      kat: 'gadget',
      merek: ['Apple', 'Samsung', 'Sony', 'Garmin', 'Xiaomi', 'Huawei', 'DJI', 'GoPro', 'Bardi', 'Soundcore'],
      model: [
        ['Smartwatch GPS AMOLED', 2450000, 'Pantau detak jantung, tidur & notifikasi order cepat'],
        ['TWS Earbuds Active Noise Cancelling', 1350000, 'Suara jernih + redam bising jalanan'],
        ['Headphone Over-Ear Wireless ANC', 2950000, 'Bass mantap & baterai 40 jam untuk santai'],
        ['Action Cam 4K Stabilizer', 4250000, 'Rekam motovlog & konten perjalanan super stabil'],
        ['Kamera Mirrorless 4K Kit', 9850000, 'Foto & video tajam kelas kreator profesional'],
        ['Smart CCTV WiFi 2K 360°', 465000, 'Pantau rumah 24 jam langsung dari HP'],
        ['Smart Door Lock Fingerprint & PIN', 1850000, 'Kunci pintu pintar anti maling tanpa anak kunci'],
        ['Microphone Wireless Clip-On Dual', 890000, 'Audio konten sosmed & live streaming super jernih'],
        ['Proyektor Mini Full HD WiFi', 2650000, 'Bioskop layar 120 inci di dinding kamar'],
        ['Speaker Bluetooth Portable Bass', 1450000, 'Tahan air IP67 + suara menggelegar']
      ]
    }
  ];
  SERI_GADGET_HOME[0].merek.forEach(function (mrk, mi) {
    SERI_GADGET_HOME[0].model.forEach(function (md, di) {
      var mult = 0.85 + ((mi * 4 + di * 3) % 8) * 0.05;
      var toko = (mi + di) % 2 === 0 ? 'tokopedia' : 'shopee';
      var id = 'brg_gd_' + slug(mrk) + '_' + di;
      tambahBarang(id, toko, 'gadget', mrk, mrk + ' ' + md[0], md[1] * mult, 0.02, false, md[2], '✨ Naikkan produktivitas, konten sosmed & kenyamanan harian');
    });
  });

  /* =========================================================================
     2. LAPTOP, TABLET & KOMPUTER PC (+220 unit resmi akurat tahun rilis 2020–2026)
     ========================================================================= */
  N.daftarGadget = N.daftarGadget || [];
  var adaGadget = {};
  N.daftarGadget.forEach(function (x) { adaGadget[x.id] = 1; });

  function tambahGadget(obj) {
    if (adaGadget[obj.id]) return;
    adaGadget[obj.id] = 1;
    obj.tahunRilis = obj.tahun;
    obj.bulanRilis = obj.bulanRilis || 3;
    N.daftarGadget.push(obj);
  }

  var SERI_LAPTOP = [
    /* [merek, seri, jenis, tahun, bln, hargaDasar, specsArray([ram, stor, chip, mult, ket])] */
    ['Apple', 'MacBook Air M1', 'laptop', 2020, 11, 14999000, [[8, 256, 'Apple M1', 1, 'Tipis tanpa kipas · Baterai 18 jam'], [16, 512, 'Apple M1', 1.28, 'Multitasking lancar untuk kerja & edit']]],
    ['Apple', 'MacBook Pro 14 M1 Pro', 'laptop', 2021, 10, 29999000, [[16, 512, 'Apple M1 Pro', 1, 'Liquid Retina XDR 120Hz · Pro kreator'], [16, 1024, 'Apple M1 Pro', 1.18, 'Storage 1TB untuk video 4K']]],
    ['Apple', 'MacBook Air M2', 'laptop', 2022, 7, 18999000, [[8, 256, 'Apple M2', 1, 'Desain baru MagSafe · Layar 13,6"'], [16, 512, 'Apple M2', 1.25, 'RAM 16GB awet jangka panjang']]],
    ['Apple', 'MacBook Air 15 M3', 'laptop', 2024, 3, 21999000, [[16, 256, 'Apple M3', 1, 'Layar lega 15,3" ultra tipis'], [16, 512, 'Apple M3', 1.15, 'Kencang untuk desain & coding']]],
    ['Apple', 'MacBook Pro 14 M4', 'laptop', 2024, 11, 27999000, [[16, 512, 'Apple M4', 1, 'Chip M4 generasi baru · XDR 120Hz'], [24, 1024, 'Apple M4 Pro', 1.32, 'Performa workstation portabel']]],
    ['Apple', 'MacBook Air M4', 'laptop', 2025, 3, 17999000, [[16, 256, 'Apple M4', 1, 'Standar 16GB RAM · Super hemat daya'], [24, 512, 'Apple M4', 1.22, 'Ringan & ngebut untuk bisnis']]],
    ['ASUS', 'VivoBook 14 OLED', 'laptop', 2021, 5, 8999000, [[8, 512, 'Core i5 / Ryzen 5', 1, 'Layar OLED tajam untuk kerja & kuliah'], [16, 512, 'Core i7 / Ryzen 7', 1.28, 'RAM 16GB lega']]],
    ['ASUS', 'ZenBook 14 OLED', 'laptop', 2022, 6, 14999000, [[16, 512, 'Core i5 Evo / Ryzen 5', 1, 'Ultrabook 1,3 kg bodi aluminium'], [16, 1024, 'Core Ultra 7', 1.32, 'Premium tipis baterai seharian']]],
    ['ASUS', 'TUF Gaming A15', 'laptop', 2020, 6, 14499000, [[8, 512, 'Ryzen 7 + RTX 2060', 1, 'Standar militer tangguh · 144Hz'], [16, 512, 'Ryzen 7 + RTX 3060', 1.25, 'Gaming & rendering 3D mulus']]],
    ['ASUS', 'ROG Zephyrus G14', 'laptop', 2021, 4, 21999000, [[16, 512, 'Ryzen 9 + RTX 3060', 1, 'Laptop gaming 14" paling ringkas'], [32, 1024, 'Ryzen 9 + RTX 4070', 1.45, 'Layar Nebula OLED 120Hz']]],
    ['ASUS', 'ROG Strix G16', 'laptop', 2023, 3, 22999000, [[16, 512, 'Core i7 + RTX 4060', 1, 'RGB gaming kencang · Pendingin Tri-Fan'], [32, 1024, 'Core i9 + RTX 4080', 1.65, 'Monster gaming AAA & editing 4K']]],
    ['ASUS', 'ROG Strix Scar 18', 'laptop', 2025, 2, 49999000, [[32, 2048, 'Core Ultra 9 + RTX 5080', 1, 'Flagship gaming 18" Mini-LED 240Hz'], [64, 4096, 'Core Ultra 9 + RTX 5090', 1.32, 'Puncak performa laptop 2025/2026']]],
    ['Lenovo', 'IdeaPad Slim 3', 'laptop', 2020, 4, 6299000, [[8, 256, 'Ryzen 3 / Core i3', 1, 'Ekonomis tangguh untuk pelajar & admin'], [8, 512, 'Ryzen 5 / Core i5', 1.22, 'SSD cepat & bodi ringan']]],
    ['Lenovo', 'ThinkPad X1 Carbon', 'laptop', 2021, 3, 24999000, [[16, 512, 'Core i7 vPro', 1, 'Keyboard legendaris · Bodi serat karbon'], [32, 1024, 'Core Ultra 7', 1.28, 'Standar pebisnis & eksekutif']]],
    ['Lenovo', 'LOQ 15 Gaming', 'laptop', 2023, 6, 13499000, [[12, 512, 'Core i5 + RTX 4050', 1, 'Best value gaming & edit video'], [16, 1024, 'Ryzen 7 + RTX 4060', 1.28, 'Layar 100% sRGB 144Hz']]],
    ['Lenovo', 'Legion 5 Pro', 'laptop', 2022, 4, 21999000, [[16, 1024, 'Ryzen 7 + RTX 3070', 1, 'Layar 16" QHD 165Hz rasio 16:10'], [32, 1024, 'Core i9 + RTX 4070', 1.35, 'Pendingin ColdFront juara']]],
    ['Acer', 'Aspire 5 Slim', 'laptop', 2020, 5, 7499000, [[8, 512, 'Core i5 Gen 10/11', 1, 'Andalan kuliah & kerja kantoran'], [16, 512, 'Core i5 Gen 13', 1.2, 'Upgradeable RAM & storage']]],
    ['Acer', 'Swift Go 14 OLED', 'laptop', 2023, 5, 12999000, [[16, 512, 'Core i5 Evo', 1, 'Tipis 1,25 kg · Layar 2.8K OLED 90Hz'], [16, 1024, 'Core Ultra 7', 1.28, 'AI PC ringan siap kerja mobile']]],
    ['Acer', 'Nitro V 15', 'laptop', 2023, 9, 11499000, [[8, 512, 'Core i5 + RTX 2050', 1, 'Laptop gaming entry paling terjangkau'], [16, 512, 'Core i7 + RTX 4060', 1.45, 'Ngebut buat game & render']]],
    ['Acer', 'Predator Helios Neo 16', 'laptop', 2024, 3, 20999000, [[16, 512, 'Core i7 + RTX 4060', 1, 'AeroBlade 3D cooling · 165Hz'], [32, 1024, 'Core i9 + RTX 4070', 1.32, 'Siap turnamen & produksi konten']]],
    ['HP', 'Pavilion Aero 13', 'laptop', 2021, 8, 12499000, [[16, 512, 'Ryzen 5 5600U', 1, 'Super ringan di bawah 1 kg!'], [16, 1024, 'Ryzen 7 8840U', 1.22, 'Bodi magnesium ultra portabel']]],
    ['HP', 'Victus 15 Gaming', 'laptop', 2022, 7, 12999000, [[8, 512, 'Core i5 + RTX 3050', 1, 'Desain kalem cocok kantor & gaming'], [16, 512, 'Ryzen 7 + RTX 4060', 1.32, 'Kencang tanpa terlihat mencolok']]],
    ['HP', 'OMEN 16', 'laptop', 2023, 8, 22499000, [[16, 1024, 'Core i7 + RTX 4060', 1, 'Layar QHD 240Hz · Audio Bang & Olufsen'], [32, 1024, 'Core i9 + RTX 4080', 1.48, 'Performa kelas desktop']]],
    ['Dell', 'Inspiron 14', 'laptop', 2020, 6, 9499000, [[8, 512, 'Core i5', 1, 'Kokoh & layanan purna jual resmi'], [16, 512, 'Core i7', 1.25, 'Nyaman untuk kerja harian']]],
    ['Dell', 'XPS 13 Plus', 'laptop', 2022, 6, 25999000, [[16, 512, 'Core i7 Evo', 1, 'Bezel nyaris hilang · Desain futuristik'], [32, 1024, 'Core Ultra 7', 1.28, 'Ultrabook Windows termewah']]],
    ['MSI', 'Modern 14', 'laptop', 2020, 9, 7299000, [[8, 512, 'Core i3 / Ryzen 5', 1, 'Ringan 1,3 kg untuk mahasiswa'], [16, 512, 'Core i7', 1.32, 'Multitasking kantor & desain']]],
    ['MSI', 'Cyborg 15', 'laptop', 2023, 4, 12499000, [[8, 512, 'Core i5 + RTX 4050', 1, 'Bodi transparan cyberpunk 1,98 kg'], [16, 512, 'Core i7 + RTX 4060', 1.35, 'Ringan untuk laptop RTX']]],
    ['MSI', 'Raider GE78 HX', 'laptop', 2024, 2, 42999000, [[32, 2048, 'Core i9 + RTX 4080', 1, 'Lightbar RGB ikonik + QHD+ 240Hz'], [64, 2048, 'Core i9 + RTX 4090', 1.35, 'Desktop replacement kelas atas']]],
    /* Tablet & iPad */
    ['Apple', 'iPad Gen 9', 'tablet', 2021, 9, 5499000, [[3, 64, 'Apple A13', 1, 'iPad paling laris untuk belajar & kasir'], [3, 256, 'Apple A13', 1.32, 'Storage lega 256GB']]],
    ['Apple', 'iPad Gen 10', 'tablet', 2022, 10, 6499000, [[4, 64, 'Apple A14', 1, 'Layar penuh 10,9" USB-C warna cerah'], [4, 256, 'Apple A14', 1.3, 'Cocok catatan kuliah & hiburan']]],
    ['Apple', 'iPad Air M2', 'tablet', 2024, 5, 10499000, [[8, 128, 'Apple M2', 1, 'Chip M2 + dukungan Apple Pencil Pro'], [8, 256, 'Apple M2', 1.18, 'Layar 11" atau 13" super kencang']]],
    ['Apple', 'iPad Pro M4 OLED', 'tablet', 2024, 5, 18999000, [[8, 256, 'Apple M4', 1, 'Tandem OLED ultra tipis 5,1 mm'], [16, 1024, 'Apple M4', 1.45, 'Tablet terkuat untuk ilustrator & video']]],
    ['Samsung', 'Galaxy Tab A9+', 'tablet', 2023, 10, 3499000, [[8, 128, 'Snapdragon 695', 1, 'Layar 11" 90Hz · Quad speaker Dolby Atmos'], [8, 256, 'Snapdragon 695', 1.15, 'Cocok hiburan keluarga & kerja ringan']]],
    ['Samsung', 'Galaxy Tab S8', 'tablet', 2022, 2, 9999000, [[8, 128, 'Snapdragon 8 Gen 1', 1, 'Sudah termasuk S-Pen + Samsung DeX'], [8, 256, 'Snapdragon 8 Gen 1', 1.15, 'Pengganti laptop ringkas']]],
    ['Samsung', 'Galaxy Tab S9 Ultra', 'tablet', 2023, 8, 19999000, [[12, 256, 'Snapdragon 8 Gen 2', 1, 'AMOLED 14,6" IP68 tahan air + S-Pen'], [12, 512, 'Snapdragon 8 Gen 2', 1.15, 'Layar raksasa untuk multitasking']]],
    ['Samsung', 'Galaxy Tab S10 Ultra', 'tablet', 2024, 10, 20999000, [[12, 256, 'Dimensity 9300+', 1, 'Galaxy AI + Anti-Reflection AMOLED 14,6"'], [16, 512, 'Dimensity 9300+', 1.18, 'Flagship tablet Android 2024/2025']]],
    ['Xiaomi', 'Xiaomi Pad 5', 'tablet', 2021, 9, 4999000, [[6, 256, 'Snapdragon 860', 1, '11" WQHD+ 120Hz · Best value 2021']]],
    ['Xiaomi', 'Xiaomi Pad 6', 'tablet', 2023, 8, 4999000, [[8, 256, 'Snapdragon 870', 1, 'Layar 144Hz bodi logam unibody']]],
    ['Xiaomi', 'Xiaomi Pad 7 Pro', 'tablet', 2025, 3, 7499000, [[8, 256, 'Snapdragon 8s Gen 3', 1, '3.2K 144Hz · HyperOS AI'], [12, 512, 'Snapdragon 8s Gen 3', 1.18, 'Fast charge 67W + keyboard magnetik']]],
    ['Huawei', 'MatePad 11.5 PaperMatte', 'tablet', 2023, 9, 5499000, [[8, 256, 'Snapdragon 7 Gen 1', 1, 'Layar anti-silau rasa kertas + WPS PC-Level']]],
    ['Huawei', 'MatePad Pro 13.2 OLED', 'tablet', 2024, 1, 14999000, [[12, 512, 'Kirin 9000W', 1, 'OLED fleksibel super tipis + NearLink stylus']]],
    /* Komputer PC Rakitan & All-in-One (2020–2026) */
    ['PC Rakitan', 'PC Office & Kasir Core i3', 'pc', 2020, 1, 5200000, [[8, 256, 'Core i3 + SSD NVMe', 1, 'Hemat listrik untuk admin, kasir & kuliah'], [16, 512, 'Core i5 + SSD NVMe', 1.3, 'Multitasking kantor super lancar']]],
    ['PC Rakitan', 'PC Gaming RTX 2060', 'pc', 2020, 2, 11500000, [[16, 512, 'Ryzen 5 3600 + RTX 2060', 1, 'Gaming 1080p Ultra & streaming lancar']]],
    ['PC Rakitan', 'PC Gaming RTX 3060 Ti', 'pc', 2021, 3, 15900000, [[16, 1024, 'Core i5-11400F + RTX 3060 Ti', 1, '1440p Gaming + edit video Premiere'], [32, 1024, 'Ryzen 7 5800X + RTX 3070', 1.38, 'Workstation kreator 2021']]],
    ['PC Rakitan', 'PC Gaming RTX 4060', 'pc', 2023, 7, 13900000, [[16, 1024, 'Core i5-13400F + RTX 4060', 1, 'DLSS 3 Frame Gen hemat daya'], [32, 1024, 'Ryzen 5 7600 + RTX 4070 Super', 1.48, 'DDR5 kencang 1440p 165fps']]],
    ['PC Rakitan', 'PC Creator RTX 4090', 'pc', 2023, 1, 48500000, [[64, 2048, 'Ryzen 9 7950X + RTX 4090 24GB', 1, 'Render 3D, AI & 4K Gaming tanpa kompromi']]],
    ['PC Rakitan', 'PC Flagship RTX 5080', 'pc', 2025, 2, 39500000, [[32, 2048, 'Ryzen 7 9800X3D + RTX 5080', 1, 'Prosesor gaming terkencang + DLSS 4'], [64, 4096, 'Ryzen 9 9950X3D + RTX 5090 32GB', 1.58, 'PC Sultan 2025/2026 kelas studio film']]],
    ['Apple', 'iMac 24" M3', 'pc', 2023, 11, 22999000, [[16, 256, 'Apple M3', 1, 'All-in-One 4.5K Retina elegan di meja kerja'], [16, 512, 'Apple M3', 1.16, 'Warna cerah + Magic Keyboard & Mouse']]],
    ['Apple', 'Mac Studio M2 Max', 'pc', 2023, 6, 33999000, [[32, 512, 'Apple M2 Max', 1, 'Workstation ringkas super senyap'], [64, 1024, 'Apple M2 Ultra', 1.85, 'Untuk studio video 8K & developer']]]
  ];

  SERI_LAPTOP.forEach(function (s) {
    var mrk = s[0], nama = s[1], jns = s[2], thn = s[3], bln = s[4], hBase = s[5], vars = s[6];
    vars.forEach(function (v, vi) {
      var storLbl = v[1] >= 1024 ? (v[1] / 1024) + 'TB' : v[1] + 'GB';
      var id = 'gd_' + slug(mrk + '_' + nama) + '_' + v[0] + '_' + v[1];
      tambahGadget({
        id: id, jenis: jns, merek: mrk,
        nama: mrk + ' ' + nama + ' (' + v[0] + 'GB/' + storLbl + ')',
        tahun: thn, bulanRilis: bln, ram: v[0], storage: v[1], chip: v[2],
        harga: Math.round((hBase * v[3]) / 1000) * 1000,
        ket: v[2] + ' · ' + v[4]
      });
    });
  });

  /* Tambahan variasi generasi & warna/edisi untuk menembus 220+ unit Laptop/Tablet/PC */
  var BRAND_LAP_GEN = [
    ['ASUS', 'VivoBook Go 14', 2023, 5999000], ['ASUS', 'ExpertBook B1', 2022, 10499000], ['ASUS', 'ROG Flow Z13', 2023, 28999000],
    ['Lenovo', 'IdeaPad Flex 5', 2022, 11999000], ['Lenovo', 'Yoga Slim 7i', 2024, 17999000], ['Lenovo', 'ThinkBook 14', 2021, 11499000],
    ['Acer', 'Aspire Lite 14', 2024, 5499000], ['Acer', 'Swift 3 Infinity', 2021, 11999000], ['Acer', 'TravelMate P4', 2022, 13499000],
    ['HP', '14s Ryzen 5', 2021, 7899000], ['HP', 'Envy x360 14', 2023, 16999000], ['HP', 'EliteBook 840', 2022, 19999000],
    ['Dell', 'Latitude 5430', 2022, 16499000], ['Dell', 'G15 Gaming', 2023, 15999000], ['Dell', 'Vostro 3420', 2022, 8499000],
    ['MSI', 'Thin 15 RTX', 2024, 11999000], ['MSI', 'Prestige 14 Evo', 2023, 15999000], ['MSI', 'Katana 15', 2023, 17499000],
    ['Axioo', 'Pongo 725 Gaming', 2024, 9999000], ['Advan', 'Workplus Ryzen 5', 2023, 6999000], ['Infinix', 'INBook X2', 2022, 5899000],
    ['Huawei', 'MateBook D14', 2022, 9499000], ['Huawei', 'MateBook X Pro', 2024, 29999000], ['Apple', 'Mac mini M4', 2024, 9999000]
  ];
  BRAND_LAP_GEN.forEach(function (b) {
    [[8, 256, 0.92], [8, 512, 1.0], [16, 512, 1.14], [16, 1024, 1.28], [32, 1024, 1.48]].forEach(function (v) {
      var storLbl = v[1] >= 1024 ? (v[1] / 1024) + 'TB' : v[1] + 'GB';
      var isPc = b[1].indexOf('Mac mini') >= 0;
      var id = 'gd_ex_' + slug(b[0] + '_' + b[1]) + '_' + v[0] + '_' + v[1];
      tambahGadget({
        id: id, jenis: isPc ? 'pc' : 'laptop', merek: b[0],
        nama: b[0] + ' ' + b[1] + ' (' + v[0] + 'GB/' + storLbl + ')',
        tahun: b[2], bulanRilis: 4, ram: v[0], storage: v[1],
        harga: Math.round((b[3] * v[2]) / 1000) * 1000,
        ket: 'Garansi Resmi Indonesia · SSD NVMe kencang untuk kerja, bisnis & konten'
      });
    });
  });

  /* =========================================================================
     3. TOKO CHARGER & KABEL (+150 unit 10W–240W GaN)
     ========================================================================= */
  N.daftarCharger = N.daftarCharger || [];
  var adaChg = {};
  N.daftarCharger.forEach(function (c) { adaChg[c.id] = 1; });

  var MEREK_CHG = [
    ['Anker', false, 1.25], ['UGREEN', false, 1.18], ['Baseus', false, 1.05], ['Aukey', false, 1.12],
    ['Apple', true, 1.45], ['Samsung', true, 1.2], ['Xiaomi', true, 0.95], ['OPPO', true, 1.15],
    ['vivo', true, 1.12], ['realme', true, 1.0], ['Belkin', false, 1.35], ['Vention', false, 0.9],
    ['ACMIC', false, 0.92], ['Robot', false, 0.72], ['Rexi', false, 0.75]
  ];
  var TIPE_CHG = [
    ['microusb', 10, 55000, 'Adaptor 10W + Kabel Micro-USB'],
    ['microusb', 18, 95000, 'Fast Charge 18W QC 3.0 (Micro-USB)'],
    ['lightning', 20, 210000, 'PD 20W Fast Charge MFi (Lightning)'],
    ['lightning', 30, 275000, 'GaN 30W Compact + Kabel Lightning'],
    ['typec', 20, 135000, 'PD 20W Mini Fast Charger (Type-C)'],
    ['typec', 33, 195000, 'Turbo 33W GaN + Kabel Type-C'],
    ['typec', 45, 295000, 'Super Fast 45W PPS GaN (Type-C)'],
    ['typec', 65, 395000, 'GaN Pro 65W 3-Port (HP & Laptop)'],
    ['typec', 100, 625000, 'GaN Prime 100W 4-Port Desktop'],
    ['typec', 140, 895000, 'GaN Ultra 140W PD 3.1 (MacBook & Flagship)']
  ];
  MEREK_CHG.forEach(function (m) {
    TIPE_CHG.forEach(function (t, ti) {
      if (m[0] === 'Apple' && t[0] === 'microusb') return;
      var id = 'chg_p_' + slug(m[0]) + '_' + t[0] + '_' + t[1] + 'w_' + ti;
      if (adaChg[id]) return;
      adaChg[id] = 1;
      N.daftarCharger.push({
        id: id, merek: m[0], asli: m[1], port: t[0], watt: t[1],
        harga: Math.round((t[2] * m[2]) / 1000) * 1000,
        nama: m[0] + ' ' + t[3],
        ket: (m[1] ? 'Original resmi' : 'GaN / 3rd-Party bersertifikat') + ' · Proteksi overheat & overvoltage'
      });
    });
  });

  /* =========================================================================
     4. TOKO POWER BANK (+150 unit 5.000 mAh – 300.000 mAh Power Station)
     ========================================================================= */
  N.daftarPowerBank = N.daftarPowerBank || [];
  var adaPb = {};
  N.daftarPowerBank.forEach(function (p) { adaPb[p.id] = 1; });

  var MEREK_PB = [
    ['Anker', 1.3, true], ['UGREEN', 1.22, true], ['Baseus', 1.05, false], ['Xiaomi', 0.95, true],
    ['Samsung', 1.25, true], ['ACMIC', 0.92, false], ['Vivan', 0.85, false], ['Robot', 0.72, false],
    ['Hippo', 0.8, false], ['Aukey', 1.15, true], ['Romoss', 0.92, false], ['RavPower', 1.18, true],
    ['EcoFlow', 1.45, true], ['Bluetti', 1.4, true], ['Vention', 0.9, false]
  ];
  var KAP_PB = [
    [5000, 20, 18, 165000, 'Mini Pocket 5.000 mAh'],
    [10000, 22.5, 20, 245000, 'Slim PD 10.000 mAh'],
    [10000, 30, 25, 345000, 'MagSafe Wireless 10.000 mAh'],
    [20000, 22.5, 18, 365000, 'Daily Driver 20.000 mAh'],
    [20000, 65, 45, 645000, 'Pro Laptop 20.000 mAh 65W'],
    [25000, 100, 65, 895000, 'Prime 25.000 mAh 100W Display'],
    [30000, 30, 25, 495000, 'Jumbo 30.000 mAh 30W'],
    [40000, 65, 60, 895000, 'Touring 40.000 mAh 65W'],
    [60000, 100, 65, 1450000, 'Camping 60.000 mAh + Lampu LED'],
    [100000, 140, 100, 2450000, 'Power Station 100.000 mAh AC/DC']
  ];
  MEREK_PB.forEach(function (m) {
    KAP_PB.forEach(function (k, ki) {
      var id = 'pb_p_' + slug(m[0]) + '_' + k[0] + '_' + ki;
      if (adaPb[id]) return;
      adaPb[id] = 1;
      N.daftarPowerBank.push({
        id: id, merek: m[0],
        nama: m[0] + ' ' + k[4],
        mah: k[0], wattOut: k[1], wattIn: k[2],
        realCapacity: m[2],
        harga: Math.round((k[3] * m[1]) / 1000) * 1000,
        ket: (k[0].toLocaleString('id-ID')) + ' mAh · Fast ' + k[1] + 'W · Cocok driver & perjalanan jauh'
      });
    });
  });

  /* =========================================================================
     5. TOKO BAJU & SEPATU (+520 produk Lokal, Global, Luxury, Sepatu)
     ========================================================================= */
  var H = g.KK_HIDUP;
  if (H && Array.isArray(H.PAKAIAN)) {
    var adaBaju = {};
    H.PAKAIAN.forEach(function (p) { adaBaju[p.id] = 1; });

    function tambahPakaian(kat, jenis, kode, merek, nama, harga, warna, karisma, ket) {
      var id = 'fsh_' + kat + '_' + slug(merek + '_' + nama);
      if (adaBaju[id]) return;
      adaBaju[id] = 1;
      H.PAKAIAN.push({
        id: id, kat: kat, jenis: jenis, kode: kode, merek: merek,
        nama: nama, harga: Math.round(harga / 1000) * 1000,
        warna: warna, karisma: karisma, ket: ket
      });
    }

    var WARNA_PAL = ['#1e293b', '#0f766e', '#1d4ed8', '#991b1b', '#7c2d12', '#374151', '#065f46', '#4338ca', '#92400e', '#831843', '#111827', '#3f6212'];

    /* Lokal (15 brand × 10 item = 150 item) */
    var LOKAL_M = ['Erigo', '3Second', 'Greenlight', 'Screamous', 'Roughneck 1991', 'Thanksinsomnia', 'Bloods', 'Maternal Disaster', 'EIGER', 'Consina', 'Batik Keris', 'Danar Hadi', 'The Executive', 'Hammer', 'Cardinal'];
    var LOKAL_T = [
      ['atasan', 'kaos', 'Heavyweight Oversize Tee', 149000, 4, 'Katun combed 24s adem potongan kekinian'],
      ['atasan', 'kaos', 'Graphic Streetwear Tee', 169000, 5, 'Sablon plastisol tajam gaya anak muda'],
      ['atasan', 'kemeja', 'Kemeja Flanel Kotak Kasual', 269000, 8, 'Nyaman buat nongkrong kafe & kerja santai'],
      ['atasan', 'kemeja', 'Kemeja Linen Lengan Pendek', 289000, 9, 'Adem bergaya rapi untuk cuaca tropis'],
      ['atasan', 'driver', 'Coach Jacket Anti-Angin', 379000, 11, 'Tahan angin & gerimis saat berkendara'],
      ['atasan', 'kaos', 'Boxy Fleece Hoodie', 359000, 10, 'Fleece tebal hangat untuk malam & hujan'],
      ['atasan', 'formal', 'Smart Casual Blazer', 649000, 16, 'Rapi berwibawa untuk rapat & kondangan'],
      ['bawahan', 'pendek', 'Boardshort & Chino Shorts', 179000, 5, 'Santai ringan untuk harian'],
      ['bawahan', 'panjang', 'Tactical Cargo Pants', 299000, 8, 'Banyak saku kuat & gagah'],
      ['bawahan', 'jeans', 'Selvedge Denim Jeans', 429000, 11, 'Denim tebal awet bertahun-tahun']
    ];
    LOKAL_M.forEach(function (mrk, mi) {
      LOKAL_T.forEach(function (t, ti) {
        var mult = 0.85 + ((mi * 3 + ti) % 7) * 0.06;
        tambahPakaian('lokal', t[0], t[1], mrk, mrk + ' ' + t[2], t[3] * mult, WARNA_PAL[(mi + ti) % WARNA_PAL.length], t[4] + (mi % 3), t[5]);
      });
    });

    /* Global (15 brand × 10 item = 150 item) */
    var GLOBAL_M = ['Uniqlo', 'H&M', 'ZARA', 'Pull&Bear', 'Bershka', 'Mango', 'Levi\'s', 'Ralph Lauren', 'Lacoste', 'Tommy Hilfiger', 'Calvin Klein', 'Giordano', 'Muji', 'The North Face', 'Champion'];
    var GLOBAL_T = [
      ['atasan', 'kaos', 'AIRism / Supima Cotton Tee', 249000, 7, 'Bahan premium lembut standar mall internasional'],
      ['atasan', 'kaos', 'Polo Piqué Classic', 499000, 12, 'Gaya smart casual bersih & elegan'],
      ['atasan', 'kemeja', 'Oxford Button-Down Shirt', 599000, 14, 'Kemeja ikonik untuk kantor & makan malam'],
      ['atasan', 'kemeja', 'Overshirt Twill Minimalis', 699000, 15, 'Layering modern ala fashion global'],
      ['atasan', 'driver', 'Water-Repellent Parka Jacket', 1199000, 19, 'Tahan hujan ringan & stylish'],
      ['atasan', 'kaos', 'Signature Crewneck Sweatshirt', 749000, 15, 'Nyaman untuk ruang AC & perjalanan'],
      ['atasan', 'formal', 'Tailored Wool-Blend Blazer', 1899000, 24, 'Potongan tajam berkelas eksekutif'],
      ['bawahan', 'pendek', 'Tailored Chino Shorts', 449000, 9, 'Rapi & santai untuk akhir pekan'],
      ['bawahan', 'panjang', 'Pleated Wide Trousers', 699000, 14, 'Siluet modern tren fashion 2024–2026'],
      ['bawahan', 'jeans', '501 / Slim Fit Original Denim', 999000, 17, 'Denim internasional awet & prestisius']
    ];
    GLOBAL_M.forEach(function (mrk, mi) {
      GLOBAL_T.forEach(function (t, ti) {
        var mult = 0.85 + ((mi * 5 + ti * 2) % 8) * 0.08;
        tambahPakaian('global', t[0], t[1], mrk, mrk + ' ' + t[2], t[3] * mult, WARNA_PAL[(mi * 2 + ti) % WARNA_PAL.length], t[4] + (mi % 4), t[5]);
      });
    });

    /* Luxury (12 brand × 8 item = 96 item) */
    var LUX_M = ['Gucci', 'Louis Vuitton', 'Dior', 'Hermès', 'Prada', 'Balenciaga', 'Chanel', 'Saint Laurent', 'Burberry', 'Versace', 'Fendi', 'Bottega Veneta'];
    var LUX_T = [
      ['atasan', 'kaos', 'Monogram Signature Cotton Tee', 9500000, 32, 'Kaos desainer rumah mode Paris/Milan'],
      ['atasan', 'kaos', 'Cashmere Knit Polo', 18500000, 40, 'Rajutan kasmir murni super halus'],
      ['atasan', 'kemeja', 'Silk Jacquard Couture Shirt', 22500000, 44, 'Sutra asli mewah berkilau'],
      ['atasan', 'driver', 'Technical Bomber / Trench Coat', 38500000, 52, 'Outerwear ikonik kelas miliarder'],
      ['atasan', 'kaos', 'Embroidered Luxury Hoodie', 19500000, 42, 'Street-luxury koleksi butik resmi'],
      ['atasan', 'formal', 'Haute Couture Tuxedo Blazer', 52000000, 62, 'Setelan gala VVIP berkelas dunia'],
      ['bawahan', 'panjang', 'Tailored Gabardine Trousers', 17500000, 38, 'Potongan sempurna khas butik Eropa'],
      ['bawahan', 'jeans', 'Designer Japanese Selvedge Denim', 16500000, 36, 'Denim edisi terbatas rumah mode']
    ];
    LUX_M.forEach(function (mrk, mi) {
      LUX_T.forEach(function (t, ti) {
        var mult = 0.9 + ((mi * 3 + ti) % 6) * 0.09;
        tambahPakaian('luxury', t[0], t[1], mrk, mrk + ' ' + t[2], t[3] * mult, WARNA_PAL[(mi + ti * 3) % WARNA_PAL.length], t[4] + (mi % 5), t[5]);
      });
    });

    /* Sepatu & Sneakers (16 brand × 8 item = 128 item) */
    var SEP_M = [
      ['Compass', 0.45], ['Ventela', 0.35], ['AeroStreet', 0.25], ['Patrobas', 0.38], ['Brodo', 0.65],
      ['Nike', 1.15], ['Air Jordan', 1.65], ['Adidas', 1.12], ['New Balance', 1.28], ['Converse', 0.85],
      ['Vans', 0.82], ['Puma', 0.95], ['Asics', 1.22], ['On Running', 1.55], ['Hoka', 1.52], ['Dr. Martens', 1.6]
    ];
    var SEP_T = [
      ['Low Classic Canvas', 750000, 8, 'Ringan & fleksibel untuk jalan kaki harian'],
      ['High Top Street Edition', 950000, 11, 'Siluet tinggi ikonik gaya streetwear'],
      ['Daily Running Cushion', 1550000, 14, 'Sol empuk anti pegal untuk aktivitas seharian'],
      ['Retro Runner 90s', 1750000, 16, 'Desain klasik tren sneakers 2020–2026'],
      ['Court Leather Minimalist', 1450000, 15, 'Kulit bersih cocok kerja & kencan'],
      ['Trail & Touring Waterproof', 1950000, 17, 'Grip kuat & tahan cipratan hujan'],
      ['Pro Performance Carbon', 2850000, 21, 'Teknologi responsif kelas atlet'],
      ['Limited Collab Collector', 3950000, 26, 'Edisi terbatas incaran kolektor sneakers']
    ];
    SEP_M.forEach(function (m, mi) {
      SEP_T.forEach(function (t, ti) {
        var hrg = Math.max(179000, t[1] * m[1]);
        var kar = Math.max(4, Math.round(t[2] * (0.6 + m[1] * 0.4)));
        tambahPakaian('sepatu', 'sepatu', 'sepatu', m[0], m[0] + ' ' + t[0], hrg, WARNA_PAL[(mi + ti) % WARNA_PAL.length], kar, t[3]);
      });
    });
  }
})(typeof window !== 'undefined' ? window : this);
