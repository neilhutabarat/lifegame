/* jakarta.js — Data wilayah LENGKAP Provinsi DKI Jakarta (6 Kab/Kota · 44 Kecamatan · 267 Kelurahan resmi Kemendagri/BPS + GPS + medan jalan + koridor + masjid ikonik).
   Didaftarkan modular ke window.KK_WILAYAH. Kecamatan pertama tiap kota/kabupaten = pusat/ibu kota. */
(function (g) {
  'use strict';

  /* baris: [id, nama, lat, lon, medan, 'Kel1|Kel2|...', pulauBool] */
  function bangun(prov, nama, baris) {
    return {
      nama: nama, prov: prov,
      kec: baris.map(function (b) {
        var o = { id: b[0], nama: b[1], lat: b[2], lon: b[3], medan: b[4], desa: b[5].split('|') };
        if (b[6]) o.pulau = true;
        return o;
      })
    };
  }
  var P = 'DKI Jakarta';

  var JAKARTA = {
    /* 1. KOTA ADM. JAKARTA PUSAT (kunci 'jakarta' agar selaras dengan ibu kota Jakarta) — 8 Kecamatan · 44 Kelurahan */
    jakarta: bangun(P, 'Kota Adm. Jakarta Pusat', [
      ['jkp_gambir', 'Gambir', -6.1754, 106.8272, 'kota', 'Cideng|Duri Pulo|Gambir|Kebon Kelapa|Petojo Selatan|Petojo Utara'],
      ['jkp_sawahbesar', 'Sawah Besar', -6.1500, 106.8350, 'kota', 'Gunung Sahari Utara|Karang Anyar|Kartini|Mangga Dua Selatan|Pasar Baru'],
      ['jkp_kemayoran', 'Kemayoran', -6.1610, 106.8540, 'kota', 'Cempaka Baru|Gunung Sahari Selatan|Harapan Mulya|Kebon Kosong|Kemayoran|Serdang|Sumur Batu|Utan Panjang'],
      ['jkp_senen', 'Senen', -6.1850, 106.8450, 'kota', 'Bungur|Kenari|Kramat|Kwitang|Paseban|Senen'],
      ['jkp_cempakaputih', 'Cempaka Putih', -6.1780, 106.8710, 'kota', 'Cempaka Putih Barat|Cempaka Putih Timur|Rawasari'],
      ['jkp_menteng', 'Menteng', -6.1950, 106.8330, 'kota', 'Cikini|Gondangdia|Kebon Sirih|Menteng|Pegangsaan'],
      ['jkp_tanahabang', 'Tanah Abang', -6.2020, 106.8110, 'kota', 'Bendungan Hilir|Gelora|Kampung Bali|Karet Tengsin|Kebon Kacang|Kebon Melati|Petamburan'],
      ['jkp_joharbaru', 'Johar Baru', -6.1810, 106.8580, 'kota', 'Galur|Johar Baru|Kampung Rawa|Tanah Tinggi']
    ]),

    /* 2. KOTA ADM. JAKARTA UTARA — 6 Kecamatan · 31 Kelurahan */
    jakut: bangun(P, 'Kota Adm. Jakarta Utara', [
      ['jku_tanjungpriok', 'Tanjung Priok', -6.1260, 106.8750, 'kota', 'Kebon Bawang|Papanggo|Sungai Bambu|Sunter Agung|Sunter Jaya|Tanjung Priok|Warakas'],
      ['jku_penjaringan', 'Penjaringan', -6.1210, 106.7910, 'pesisir', 'Kamal Muara|Kapuk Muara|Pejagalan|Penjaringan|Pluit'],
      ['jku_koja', 'Koja', -6.1180, 106.9050, 'kota', 'Koja|Lagoa|Rawa Badak Selatan|Rawa Badak Utara|Tugu Selatan|Tugu Utara'],
      ['jku_cilincing', 'Cilincing', -6.1240, 106.9420, 'pesisir', 'Cilincing|Kalibaru|Marunda|Rorotan|Semper Barat|Semper Timur|Sukapura'],
      ['jku_pademangan', 'Pademangan', -6.1350, 106.8380, 'kota', 'Ancol|Pademangan Barat|Pademangan Timur'],
      ['jku_kelapagading', 'Kelapa Gading', -6.1590, 106.9050, 'kota', 'Kelapa Gading Barat|Kelapa Gading Timur|Pegangsaan Dua']
    ]),

    /* 3. KOTA ADM. JAKARTA BARAT — 8 Kecamatan · 56 Kelurahan */
    jakbar: bangun(P, 'Kota Adm. Jakarta Barat', [
      ['jkb_kembangan', 'Kembangan', -6.1890, 106.7380, 'kota', 'Joglo|Kembangan Selatan|Kembangan Utara|Meruya Selatan|Meruya Utara|Srengseng'],
      ['jkb_kebonjeruk', 'Kebon Jeruk', -6.1910, 106.7740, 'kota', 'Duri Kepa|Kebon Jeruk|Kedoya Selatan|Kedoya Utara|Kelapa Dua|Sukabumi Selatan|Sukabumi Utara'],
      ['jkb_palmerah', 'Palmerah', -6.1900, 106.7950, 'kota', 'Jatipulo|Kemanggisan|Kota Bambu Selatan|Kota Bambu Utara|Palmerah|Slipi'],
      ['jkb_grogolpetamburan', 'Grogol Petamburan', -6.1650, 106.7880, 'kota', 'Grogol|Jelambar|Jelambar Baru|Tanjung Duren Selatan|Tanjung Duren Utara|Tomang|Wijaya Kusuma'],
      ['jkb_tambora', 'Tambora', -6.1460, 106.8030, 'kota', 'Angke|Duri Selatan|Duri Utara|Jembatan Besi|Jembatan Lima|Kali Anyar|Krendang|Pekojan|Roa Malaka|Tambora|Tanah Sereal'],
      ['jkb_tamansari', 'Taman Sari', -6.1470, 106.8190, 'kota', 'Glodok|Keagungan|Krukut|Mangga Besar|Maphar|Pinangsia|Taman Sari|Tangki'],
      ['jkb_cengkareng', 'Cengkareng', -6.1460, 106.7310, 'kota', 'Cengkareng Barat|Cengkareng Timur|Duri Kosambi|Kapuk|Kedaung Kali Angke|Rawa Buaya'],
      ['jkb_kalideres', 'Kalideres', -6.1360, 106.7010, 'mulus', 'Kalideres|Kamal|Pegadungan|Semanan|Tegal Alur']
    ]),

    /* 4. KOTA ADM. JAKARTA SELATAN — 10 Kecamatan · 65 Kelurahan */
    jaksel: bangun(P, 'Kota Adm. Jakarta Selatan', [
      ['jks_kebayoranbaru', 'Kebayoran Baru', -6.2440, 106.7990, 'kota', 'Cipete Utara|Gandaria Utara|Gunung|Kramat Pela|Melawai|Petogogan|Pulo|Rawa Barat|Selong|Senayan'],
      ['jks_kebayoranlama', 'Kebayoran Lama', -6.2470, 106.7740, 'kota', 'Cipulir|Grogol Selatan|Grogol Utara|Kebayoran Lama Selatan|Kebayoran Lama Utara|Pondok Pinang'],
      ['jks_pesanggrahan', 'Pesanggrahan', -6.2570, 106.7570, 'kota', 'Bintaro|Pesanggrahan|Petukangan Selatan|Petukangan Utara|Ulujami'],
      ['jks_cilandak', 'Cilandak', -6.2880, 106.7950, 'kota', 'Cilandak Barat|Cipete Selatan|Gandaria Selatan|Lebak Bulus|Pondok Labu'],
      ['jks_pasarminggu', 'Pasar Minggu', -6.2920, 106.8330, 'kota', 'Cilandak Timur|Jati Padang|Kebagusan|Pasar Minggu|Pejaten Barat|Pejaten Timur|Ragunan'],
      ['jks_jagakarsa', 'Jagakarsa', -6.3320, 106.8240, 'mulus', 'Ciganjur|Cipedak|Jagakarsa|Lenteng Agung|Srengseng Sawah|Tanjung Barat'],
      ['jks_mampangprapatan', 'Mampang Prapatan', -6.2490, 106.8230, 'kota', 'Bangka|Kuningan Barat|Mampang Prapatan|Pela Mampang|Tegal Parang'],
      ['jks_pancoran', 'Pancoran', -6.2530, 106.8470, 'kota', 'Cikoko|Duren Tiga|Kalibata|Pancoran|Pengadegan|Rawajati'],
      ['jks_tebet', 'Tebet', -6.2300, 106.8510, 'kota', 'Bukit Duri|Kebon Baru|Manggarai|Manggarai Selatan|Menteng Dalam|Tebet Barat|Tebet Timur'],
      ['jks_setiabudi', 'Setiabudi', -6.2150, 106.8290, 'kota', 'Guntur|Karet|Karet Kuningan|Karet Semanggi|Kuningan Timur|Menteng Atas|Pasar Manggis|Setiabudi']
    ]),

    /* 5. KOTA ADM. JAKARTA TIMUR — 10 Kecamatan · 65 Kelurahan */
    jaktim: bangun(P, 'Kota Adm. Jakarta Timur', [
      ['jkt_cakung', 'Cakung', -6.1850, 106.9420, 'kota', 'Cakung Barat|Cakung Timur|Jatinegara|Penggilingan|Pulo Gebang|Rawa Terate|Ujung Menteng'],
      ['jkt_matraman', 'Matraman', -6.2020, 106.8630, 'kota', 'Kayu Manis|Kebon Manggis|Pal Meriam|Pisangan Baru|Utan Kayu Selatan|Utan Kayu Utara'],
      ['jkt_pulogadung', 'Pulo Gadung', -6.1910, 106.8930, 'kota', 'Cipinang|Jati|Jatinegara Kaum|Kayu Putih|Pisangan Timur|Pulo Gadung|Rawamangun'],
      ['jkt_jatinegara', 'Jatinegara', -6.2240, 106.8750, 'kota', 'Bali Mester|Bidara Cina|Cipinang Besar Selatan|Cipinang Besar Utara|Cipinang Cempedak|Cipinang Muara|Kampung Melayu|Rawa Bunga'],
      ['jkt_durensawit', 'Duren Sawit', -6.2310, 106.9170, 'kota', 'Duren Sawit|Klender|Malaka Jaya|Malaka Sari|Pondok Bambu|Pondok Kelapa|Pondok Kopi'],
      ['jkt_kramatjati', 'Kramat Jati', -6.2710, 106.8670, 'kota', 'Balekambang|Batu Ampar|Cawang|Cililitan|Dukuh|Kampung Tengah|Kramat Jati'],
      ['jkt_makasar', 'Makasar', -6.2690, 106.8940, 'kota', 'Cipinang Melayu|Halim Perdana Kusuma|Kebon Pala|Makasar|Pinang Ranti'],
      ['jkt_pasarrebo', 'Pasar Rebo', -6.3180, 106.8580, 'kota', 'Baru|Cijantung|Gedong|Kalisari|Pekayon'],
      ['jkt_ciracas', 'Ciracas', -6.3290, 106.8790, 'mulus', 'Cibubur|Ciracas|Kelapa Dua Wetan|Rambutan|Susukan'],
      ['jkt_cipayung', 'Cipayung', -6.3190, 106.9060, 'mulus', 'Bambu Apus|Ceger|Cilangkap|Cipayung|Lubang Buaya|Munjul|Pondok Ranggon|Setu']
    ]),

    /* 6. KAB. ADM. KEPULAUAN SERIBU — 2 Kecamatan · 6 Kelurahan */
    kepseribu: bangun(P, 'Kab. Adm. Kepulauan Seribu', [
      ['kps_utara', 'Kepulauan Seribu Utara', -5.6500, 106.5750, 'pulau', 'Pulau Harapan|Pulau Kelapa|Pulau Panggang', true],
      ['kps_selatan', 'Kepulauan Seribu Selatan', -5.8550, 106.6150, 'pulau', 'Pulau Pari|Pulau Tidung|Pulau Untung Jawa', true]
    ])
  };

  var PENDUDUK_JAKARTA = {
    jakarta: 1056896,
    jakut: 1802591,
    jakbar: 2472285,
    jaksel: 2244623,
    jaktim: 3083883,
    kepseribu: 28925
  };

  var KORIDOR_JAKARTA = {
    'jakarta|jakut': [['jakarta', 'jkp_sawahbesar'], ['jakut', 'jku_pademangan'], ['jakut', 'jku_tanjungpriok']],
    'jakarta|jakbar': [['jakarta', 'jkp_gambir'], ['jakbar', 'jkb_grogolpetamburan'], ['jakbar', 'jkb_kembangan']],
    'jakarta|jaksel': [['jakarta', 'jkp_menteng'], ['jaksel', 'jks_setiabudi'], ['jaksel', 'jks_kebayoranbaru']],
    'jakarta|jaktim': [['jakarta', 'jkp_senen'], ['jaktim', 'jkt_matraman'], ['jaktim', 'jkt_pulogadung']],
    'jakut|jaktim': [['jakut', 'jku_kelapagading'], ['jaktim', 'jkt_cakung']],
    'jakut|jakbar': [['jakut', 'jku_penjaringan'], ['jakbar', 'jkb_tambora']],
    'jakbar|jaksel': [['jakbar', 'jkb_kebonjeruk'], ['jaksel', 'jks_kebayoranlama']],
    'jaksel|jaktim': [['jaksel', 'jks_pancoran'], ['jaktim', 'jkt_kramatjati']],
    'jakut|kepseribu': [['jakut', 'jku_pademangan'], ['kepseribu', 'kps_selatan'], ['kepseribu', 'kps_utara']]
  };

  var MASJID_JAKARTA = {
    jkp_sawahbesar: ['Masjid Istiqlal Jakarta'],
    jkp_gambir: ['Masjid Baiturrahman Monas'],
    jku_tanjungpriok: ['Masjid Jakarta Islamic Centre'],
    jks_kebayoranbaru: ['Masjid Agung Al-Azhar'],
    jkt_kramatjati: ['Masjid At-Tin TMII']
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('jakarta', P, JAKARTA, KORIDOR_JAKARTA, MASJID_JAKARTA, { penduduk: PENDUDUK_JAKARTA });
  } else {
    g._KK_PENDING_PROV = g._KK_PENDING_PROV || [];
    g._KK_PENDING_PROV.push(['jakarta', P, JAKARTA, KORIDOR_JAKARTA, MASJID_JAKARTA, { penduduk: PENDUDUK_JAKARTA }]);
  }
})(typeof window !== 'undefined' ? window : this);
