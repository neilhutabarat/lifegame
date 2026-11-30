/* kaltim.js — Data wilayah Provinsi Kalimantan Timur (3 kota · 7 kabupaten · Otorita IKN · 103 kecamatan + GPS + medan jalan + koridor Trans-Kalimantan Kaltim + masjid ikonik).
   Kecamatan mengikuti pembagian resmi; desa/kelurahan yang dimuat adalah yang utama di tiap kecamatan (belum seluruhnya).
   Didaftarkan modular ke window.KK_WILAYAH seperti kalbar.js & kalteng.js. Kecamatan pertama tiap kabupaten/kota = pusat/ibu kota. */
(function (g) {
  'use strict';

  /* baris: [id, nama, lat, lon, medan, 'Desa1|Desa2|...'] */
  function bangun(prov, nama, baris) {
    return {
      nama: nama, prov: prov,
      kec: baris.map(function (b) { return { id: b[0], nama: b[1], lat: b[2], lon: b[3], medan: b[4], desa: b[5].split('|') }; })
    };
  }
  var P = 'Kalimantan Timur';

  var KALTIM = {
    /* 1. KOTA SAMARINDA — ibu kota provinsi · 10 kecamatan */
    samarinda: bangun(P, 'Kota Samarinda', [
      ['smd_kota', 'Samarinda Kota', -0.5020, 117.1530, 'kota', 'Bugis|Karang Mumus|Pasar Pagi|Pelabuhan|Sungai Pinang Luar'],
      ['smd_ilir', 'Samarinda Ilir', -0.5170, 117.1550, 'kota', 'Selili|Sidodamai|Sidomulyo|Sungai Dama'],
      ['smd_ulu', 'Samarinda Ulu', -0.4750, 117.1500, 'kota', 'Air Hitam|Air Putih|Bukit Pinang|Dadi Mulya|Gunung Kelua|Jawa|Teluk Lerong Ulu'],
      ['smd_utara', 'Samarinda Utara', -0.4300, 117.1500, 'kota', 'Lempake|Sempaja Selatan|Sempaja Utara|Sempaja Barat|Sempaja Timur|Budaya Pampang|Tanah Merah'],
      ['smd_seberang', 'Samarinda Seberang', -0.5230, 117.1300, 'kota', 'Baqa|Mesjid|Mangkupalas|Gunung Panjang|Sungai Keledang'],
      ['smd_kunjang', 'Sungai Kunjang', -0.5050, 117.1050, 'kota', 'Karang Asam Ilir|Karang Asam Ulu|Loa Bakung|Loa Buah|Teluk Lerong Ilir'],
      ['smd_spinang', 'Sungai Pinang', -0.4900, 117.1700, 'kota', 'Gunung Lingai|Sungai Pinang Dalam|Temindung Permai|Mugirejo|Bandara'],
      ['smd_sambutan', 'Sambutan', -0.5450, 117.2000, 'mulus', 'Sambutan|Sindang Sari|Pulau Atas|Makroman|Sungai Kapih'],
      ['smd_loajanan', 'Loa Janan Ilir', -0.5600, 117.1250, 'mulus', 'Harapan Baru|Rapak Dalam|Simpang Tiga|Sengkotek|Tani Aman'],
      ['smd_palaran', 'Palaran', -0.5750, 117.0700, 'mulus', 'Bukuan|Handil Bakti|Rawa Makmur|Simpang Pasir']
    ]),
    /* 2. KOTA BALIKPAPAN — 6 kecamatan */
    balikpapan: bangun(P, 'Kota Balikpapan', [
      ['bpn_kota', 'Balikpapan Kota', -1.2650, 116.8350, 'kota', 'Damai Baru|Klandasan Ilir|Klandasan Ulu|Prapatan|Telaga Sari'],
      ['bpn_selatan', 'Balikpapan Selatan', -1.2700, 116.8650, 'kota', 'Damai|Gunung Bahagia|Sepinggan|Sepinggan Baru|Sepinggan Raya|Sungai Nangka'],
      ['bpn_tengah', 'Balikpapan Tengah', -1.2500, 116.8400, 'kota', 'Gunung Sari Ilir|Gunung Sari Ulu|Karang Rejo|Karang Jati|Mekar Sari|Gunung Malang'],
      ['bpn_utara', 'Balikpapan Utara', -1.1600, 116.8700, 'kota', 'Batu Ampar|Gunung Samarinda|Gunung Samarinda Baru|Graha Indah|Karang Joang|Muara Rapak'],
      ['bpn_barat', 'Balikpapan Barat', -1.2200, 116.8000, 'mulus', 'Baru Ilir|Baru Tengah|Baru Ulu|Kariangau|Margasari|Margomulyo'],
      ['bpn_timur', 'Balikpapan Timur', -1.2200, 116.9300, 'mulus', 'Manggar|Manggar Baru|Lamaru|Teritip']
    ]),
    /* 3. KOTA BONTANG — 3 kecamatan */
    bontang: bangun(P, 'Kota Bontang', [
      ['btg_utara', 'Bontang Utara', 0.1350, 117.4900, 'kota', 'Api-Api|Bontang Baru|Bontang Kuala|Gunung Elai|Guntung|Loktuan'],
      ['btg_selatan', 'Bontang Selatan', 0.0900, 117.4800, 'kota', 'Berebas Pantai|Berebas Tengah|Bontang Lestari|Satimpo|Tanjung Laut|Tanjung Laut Indah'],
      ['btg_barat', 'Bontang Barat', 0.1300, 117.4400, 'mulus', 'Belimbing|Gunung Telihan|Kanaan']
    ]),
    /* 4. OTORITA IKN NUSANTARA — Sepaku */
    ikn: bangun(P, 'Nusantara (IKN · Sepaku)', [
      ['ikn_sepaku', 'Sepaku', -0.9600, 116.6900, 'mulus', 'Sepaku|Tengin Baru|Semoi Dua|Binuang|Bumi Harapan|Bukit Raya|Suko Mulyo|Mentawir|Pemaluan|Telemow|Argo Mulyo|Karang Jinawi|Wonosari|Maridan']
    ]),
    /* 5. KAB. PENAJAM PASER UTARA — 3 kecamatan (Sepaku masuk Otorita IKN) */
    ppu: bangun(P, 'Kab. Penajam Paser Utara', [
      ['ppu_penajam', 'Penajam', -1.2700, 116.7100, 'kota', 'Nenang|Penajam|Pantai Lango|Riko|Gunung Seteleng|Giri Mukti|Jenebora|Sesulu|Saloloang|Lawe-Lawe'],
      ['ppu_waru', 'Waru', -1.3200, 116.5500, 'mulus', 'Waru|Api-Api|Bangun Mulya|Bukit Subur|Sesumpu|Gunung Intan'],
      ['ppu_babulu', 'Babulu', -1.4900, 116.5300, 'bergelombang', 'Babulu Darat|Babulu Laut|Gunung Makmur|Labangka|Rintik|Sri Raharja']
    ]),
    /* 6. KAB. PASER — 10 kecamatan */
    paser: bangun(P, 'Kab. Paser', [
      ['psr_tgrogot', 'Tanah Grogot', -1.9100, 116.2000, 'kota', 'Tanah Grogot|Tanah Periuk|Pepara|Jone|Tapis|Kandangan Lama'],
      ['psr_kuaro', 'Kuaro', -1.9500, 116.0500, 'mulus', 'Kuaro|Janju|Pait|Rantau Atas'],
      ['psr_longikis', 'Long Ikis', -1.7700, 115.9500, 'bergelombang', 'Long Ikis|Bumi Jaya|Pasir Mayang|Sawit Jaya'],
      ['psr_longkali', 'Long Kali', -1.5800, 116.1500, 'bergelombang', 'Long Kali|Muara Toyu|Kasungai'],
      ['psr_mkomam', 'Muara Komam', -1.7000, 115.9500, 'rusak', 'Muara Komam|Batu Kajang|Muara Langon'],
      ['psr_msamu', 'Muara Samu', -1.8000, 115.7500, 'rusak', 'Muara Samu|Swan Slutung|Rantau Buta'],
      ['psr_bsopang', 'Batu Sopang', -1.9000, 115.8500, 'bergelombang', 'Batu Sopang|Songka|Rantau Panjang'],
      ['psr_bengau', 'Batu Engau', -2.0500, 116.0000, 'bergelombang', 'Batu Engau|Lombok|Kayungo'],
      ['psr_pbelengkong', 'Pasir Belengkong', -2.0200, 116.2500, 'bergelombang', 'Pasir Belengkong|Kerang Dayu|Pasir Mayang'],
      ['psr_tharapan', 'Tanjung Harapan', -1.8800, 116.1300, 'bergelombang', 'Tanjung Harapan|Sebakung Jaya|Ritan Baru']
    ]),
    /* 7. KAB. KUTAI KARTANEGARA — 18 kecamatan (Tenggarong) */
    kukar: bangun(P, 'Kab. Kutai Kartanegara', [
      ['kkr_tenggarong', 'Tenggarong', -0.4150, 116.9950, 'kota', 'Melayu|Timbau|Maluhu|Sukarame|Loa Ipuh|Mangkurawang|Panji|Jahab'],
      ['kkr_tseberang', 'Tenggarong Seberang', -0.4250, 117.0500, 'mulus', 'Manunggal Daya|Bangun Rejo|Embalut|Loa Raya|Perjiwa|Separi|Teluk Dalam'],
      ['kkr_loajanan', 'Loa Janan', -0.6000, 117.0900, 'mulus', 'Loa Janan Ulu|Loa Duri Ilir|Loa Duri Ulu|Purwajaya|Tani Harapan|Rempanga'],
      ['kkr_loakulu', 'Loa Kulu', -0.5700, 116.9900, 'bergelombang', 'Loa Kulu Kota|Jonggon|Margahayu|Ponoragan|Loh Sumber|Sungai Payang'],
      ['kkr_sebulu', 'Sebulu', -0.3200, 116.9500, 'bergelombang', 'Sebulu Ulu|Sebulu Ilir|Mekar Baru|Giri Agung|Beloro|Manunggal Jaya'],
      ['kkr_kbangun', 'Kota Bangun', -0.2850, 116.5700, 'rusak', 'Kota Bangun Ulu|Kota Bangun Ilir|Liang|Kedang Murung'],
      ['kkr_mmuntai', 'Muara Muntai', -0.1000, 116.5500, 'rusak', 'Muara Muntai Ulu|Muara Muntai Ilir|Perian|Muara Kedang'],
      ['kkr_mkaman', 'Muara Kaman', -0.0500, 116.7500, 'rusak', 'Muara Kaman Ulu|Muara Kaman Ilir|Benua Puhun|Sabintulung'],
      ['kkr_mwis', 'Muara Wis', -0.2000, 116.4000, 'rusak', 'Muara Wis|Enggelam|Melintang|Panau'],
      ['kkr_kenohan', 'Kenohan', -0.2900, 116.4500, 'rusak', 'Kahala|Kedang Ipil|Sebelimbingan'],
      ['kkr_kjanggut', 'Kembang Janggut', -0.5600, 116.2500, 'rusak', 'Kembang Janggut|Long Beleh Haloq|Pulau Pinang'],
      ['kkr_tabang', 'Tabang', 0.4300, 116.5000, 'tanah', 'Tabang|Long Lees|Muara Tiga'],
      ['kkr_anggana', 'Anggana', -0.5833, 117.4333, 'pesisir', 'Anggana|Handil Terusan|Kutai Lama|Sepatin|Sungai Meriam|Muara Pantuan'],
      ['kkr_mbadak', 'Muara Badak', -0.2000, 117.3000, 'pesisir', 'Muara Badak Ulu|Muara Badak Ilir|Saliki|Badak Baru|Tanjung Limau|Salo Palai|Badak Mekar'],
      ['kkr_mkayu', 'Marang Kayu', -0.0300, 117.4300, 'pesisir', 'Sebuntal|Santan Ulu|Santan Ilir'],
      ['kkr_mjawa', 'Muara Jawa', -0.7500, 117.2700, 'mulus', 'Muara Jawa Ulu|Muara Jawa Ilir|Muara Jawa Pesisir|Dondang|Teluk Dalam'],
      ['kkr_sanga', 'Sanga-Sanga', -0.6800, 117.2400, 'mulus', 'Sanga-Sanga Dalam|Sanga-Sanga Muara|Pendingin|Jawa|Sarijaya'],
      ['kkr_samboja', 'Samboja', -0.9700, 117.0300, 'mulus', 'Samboja Kuala|Handil Baru|Karya Merdeka|Margomulyo|Wonotirto|Kampung Lama|Ambarawang Laut|Tanjung Harapan|Beringin Agung|Bukit Merdeka']
    ]),
    /* 8. KAB. KUTAI BARAT — 16 kecamatan (Sendawar) */
    kubar: bangun(P, 'Kab. Kutai Barat (Sendawar)', [
      ['kbr_barongtongkok', 'Barong Tongkok', -0.2200, 115.7000, 'mulus', 'Sendawar|Ngenyan Asa|Mantar|Empas|Eheng|Dilang Puti'],
      ['kbr_melak', 'Melak', -0.2300, 115.7300, 'mulus', 'Melak Ulu|Melak Ilir|Muara Beloan'],
      ['kbr_linggangbigung', 'Linggang Bigung', -0.2100, 115.6500, 'mulus', 'Linggang Bigung|Linggang Amer|Linggang Melapeh|Linggang Mapan'],
      ['kbr_damai', 'Damai', -0.4000, 115.8000, 'bergelombang', 'Muara Ohong|Dempar|Mancong'],
      ['kbr_jempang', 'Jempang', -0.2833, 116.1000, 'bergelombang', 'Tanjung Isuy|Pulau Lanting|Pentat|Tanjung Jone'],
      ['kbr_mpahu', 'Muara Pahu', -0.0500, 116.0000, 'bergelombang', 'Muara Pahu|Muara Nilik|Tanjung Laong'],
      ['kbr_nyuatan', 'Nyuatan', -0.1700, 115.9000, 'bergelombang', 'Ongko Asa|Jengan Danum'],
      ['kbr_bongan', 'Bongan', -0.2000, 116.3000, 'rusak', 'Bongan|Perigiq'],
      ['kbr_penyinggahan', 'Penyinggahan', -0.3000, 115.9000, 'rusak', 'Penyinggahan|Tanjung Soke'],
      ['kbr_mlawa', 'Muara Lawa', -0.4500, 115.6000, 'rusak', 'Muara Lawa|Lamin Telihan'],
      ['kbr_siluq', 'Siluq Ngurai', -0.5500, 115.5500, 'tanah', 'Siluq Ngurai|Tering Seberang'],
      ['kbr_sdarat', 'Sekolaq Darat', -0.5000, 115.7000, 'bergelombang', 'Sekolaq Darat|Sekolaq Joleq|Sekolaq Odoy'],
      ['kbr_bbesar', 'Bentian Besar', -0.7000, 115.5000, 'tanah', 'Gunung Rampah|Jelmu Sibak'],
      ['kbr_tering', 'Tering', 0.1000, 115.6500, 'rusak', 'Tering Baru|Tering Lama|Tering Seberang'],
      ['kbr_longiram', 'Long Iram', 0.0200, 115.5300, 'rusak', 'Long Iram Kota|Long Iram Seberang|Naha Aruq'],
      ['kbr_mmb', 'Mook Manaar Bulatn', -0.1300, 115.4000, 'tanah', 'Mook Manaar Bulatn|Muara Ohong']
    ]),
    /* 9. KAB. MAHAKAM ULU — 5 kecamatan (Ujoh Bilang) */
    mahakamulu: bangun(P, 'Kab. Mahakam Ulu (Ujoh Bilang)', [
      ['mhu_longbagun', 'Long Bagun', 0.7800, 114.5700, 'rusak', 'Ujoh Bilang|Long Bagun Ulu|Long Bagun Ilir|Batoq Kelo'],
      ['mhu_longhubung', 'Long Hubung', 0.9000, 114.7000, 'tanah', 'Long Hubung|Datah Bilang Ulu|Datah Bilang Ilir'],
      ['mhu_laham', 'Laham', 0.7000, 114.8500, 'tanah', 'Laham|Long Gelawang|Muara Siram'],
      ['mhu_longpahangai', 'Long Pahangai', 1.0500, 114.5000, 'tanah', 'Long Pahangai I|Long Pahangai II|Naha Buan'],
      ['mhu_longapari', 'Long Apari', 1.3500, 114.3500, 'tanah', 'Tiong Ohang|Long Apari']
    ]),
    /* 10. KAB. KUTAI TIMUR — 18 kecamatan (Sangatta) */
    kutim: bangun(P, 'Kab. Kutai Timur (Sangatta)', [
      ['kti_sgtutara', 'Sangatta Utara', 0.5100, 117.5400, 'kota', 'Singa Geweh|Teluk Lingga|Sangatta Utara|Sangatta Baru|Swarga Bara|Sangkima'],
      ['kti_sgtselatan', 'Sangatta Selatan', 0.4600, 117.5100, 'kota', 'Sangatta Selatan|Kabo Jaya|Teluk Singkama|Singa Gembara'],
      ['kti_tpandan', 'Teluk Pandan', 0.3300, 117.5100, 'mulus', 'Teluk Pandan|Sidrap|Martadinata'],
      ['kti_bengalon', 'Bengalon', 0.8700, 117.5500, 'mulus', 'Sepaso|Sepaso Timur|Sepaso Selatan|Bengalon|Kadungan Jaya|Sepaso Barat'],
      ['kti_kaubun', 'Kaubun', 0.7000, 117.6800, 'bergelombang', 'Kaubun|Bumi Etam|Suka Rahmat'],
      ['kti_kaliorang', 'Kaliorang', 0.8800, 117.8500, 'bergelombang', 'Kaliorang|Karya Bhakti|Bumi Rapak|Maloy'],
      ['kti_sangkulirang', 'Sangkulirang', 1.0200, 118.0000, 'pesisir', 'Sangkulirang|Benua Baru|Pelawan|Sekerat'],
      ['kti_rpulung', 'Rantau Pulung', 0.3500, 117.1000, 'bergelombang', 'Rantau Pulung|Sumber Sari|Margo Mulyo'],
      ['kti_sandaran', 'Sandaran', 0.5500, 117.2500, 'bergelombang', 'Sandaran|Sandaran Baru'],
      ['kti_bampar', 'Batu Ampar', 0.2500, 117.3000, 'bergelombang', 'Batu Ampar|Sepaso'],
      ['kti_karangan', 'Karangan', 0.9500, 117.3000, 'bergelombang', 'Karangan Dalam|Karangan Hilir'],
      ['kti_kongbeng', 'Kongbeng', 0.9500, 116.9000, 'rusak', 'Kongbeng|Sidomulyo'],
      ['kti_lmesangat', 'Long Mesangat', 0.9000, 116.7000, 'rusak', 'Long Mesangat|Long Lees'],
      ['kti_mbengkal', 'Muara Bengkal', 0.8500, 116.9000, 'rusak', 'Muara Bengkal Ulu|Muara Bengkal Ilir'],
      ['kti_mancalong', 'Muara Ancalong', 0.6000, 116.8000, 'rusak', 'Muara Ancalong|Long Pejeng'],
      ['kti_mwahau', 'Muara Wahau', 1.0000, 116.6000, 'bergelombang', 'Muara Wahau|Nehas Liah Bing|Diaq Lay'],
      ['kti_telen', 'Telen', 0.9000, 116.5000, 'tanah', 'Telen|Long Bentuk'],
      ['kti_busang', 'Busang', 1.1000, 116.4000, 'tanah', 'Busang|Long Lees']
    ]),
    /* 11. KAB. BERAU — 13 kecamatan (Tanjung Redeb) */
    berau: bangun(P, 'Kab. Berau (Tanjung Redeb)', [
      ['brw_tredeb', 'Tanjung Redeb', 2.1500, 117.5000, 'kota', 'Bugis|Gayam|Karang Ambun|Tanjung Redeb|Gunung Panjang'],
      ['brw_sambaliung', 'Sambaliung', 2.1000, 117.5500, 'mulus', 'Bena Baru|Gurimbang|Inaran|Long Lanuk|Pegat Bukur|Pesayan|Sambaliung|Tumbit Dayak'],
      ['brw_gtabur', 'Gunung Tabur', 2.0700, 117.4600, 'mulus', 'Batu-Batu|Birang|Gunung Tabur|Maluang|Melati Jaya|Merancang Ilir|Merancang Ulu|Pulau Besing|Sambakungan|Samburakat|Tasuk'],
      ['brw_tbayur', 'Teluk Bayur', 2.1500, 117.5200, 'mulus', 'Labanan Jaya|Labanan Makarti|Labanan Makmur|Tumbit Melayu'],
      ['brw_biatan', 'Biatan', 2.1000, 117.7000, 'bergelombang', 'Biatan Ilir|Biatan Lempake'],
      ['brw_segah', 'Segah', 2.0500, 117.2000, 'rusak', 'Pandan Sari'],
      ['brw_kelay', 'Kelay', 1.8000, 117.1000, 'tanah', 'Lesan Dayak|Long Beliu|Long Duhung|Long Keluh|Long Lamcin|Long Pelay|Long Sului|Mapulu|Merabu|Merapun|Merasa|Muara Lesan|Panaan|Sido Bangen'],
      ['brw_talisayan', 'Talisayan', 1.8000, 118.0000, 'pesisir', 'Talisayan|Dumaring|Tunggal Bhakti'],
      ['brw_tabalar', 'Tabalar', 1.9000, 118.0500, 'bergelombang', 'Tabalar Muara|Tabalar Ulu'],
      ['brw_bputih', 'Batu Putih', 1.5000, 118.4000, 'bergelombang', 'Batu Putih|Tembudan'],
      ['brw_biduk', 'Biduk-Biduk', 1.4500, 118.7000, 'bergelombang', 'Biduk-Biduk|Tanjung Perepat|Teluk Sumbang|Pantai Harapan|Giring-Giring'],
      ['brw_derawan', 'Pulau Derawan', 2.2800, 118.2000, 'pulau', 'Tanjung Batu|Kasai|Pegat Batumbuk'],
      ['brw_maratua', 'Maratua', 2.2500, 118.6000, 'pulau', 'Teluk Alulu|Payung-Payung|Bohe Silian|Teluk Harapan']
    ])
  };

  /* Koridor antar-kabupaten (urutan kecamatan yang dilewati) */
  var KORIDOR_KALTIM = {
    'tabalong|paser': [['tabalong', 'tbl_tanjung'], ['tabalong', 'tbl_muarauya'], ['paser', 'psr_bsopang'], ['paser', 'psr_longikis'], ['paser', 'psr_kuaro'], ['paser', 'psr_tgrogot']],
    'tanahbumbu|paser': [['tanahbumbu', 'tbb_batulicin'], ['tanahbumbu', 'tbb_simpang4'], ['paser', 'psr_kuaro'], ['paser', 'psr_tgrogot']],
    'paser|ppu': [['paser', 'psr_tgrogot'], ['paser', 'psr_kuaro'], ['ppu', 'ppu_babulu'], ['ppu', 'ppu_waru'], ['ppu', 'ppu_penajam']],
    'ppu|ikn': [['ppu', 'ppu_penajam'], ['ppu', 'ppu_waru'], ['ikn', 'ikn_sepaku']],
    'ppu|balikpapan': [['ppu', 'ppu_penajam'], ['balikpapan', 'bpn_barat'], ['balikpapan', 'bpn_kota']],
    'balikpapan|ikn': [['balikpapan', 'bpn_utara'], ['balikpapan', 'bpn_barat'], ['ikn', 'ikn_sepaku']],
    'balikpapan|samarinda': [['balikpapan', 'bpn_utara'], ['kukar', 'kkr_samboja'], ['kukar', 'kkr_sanga'], ['kukar', 'kkr_loajanan'], ['samarinda', 'smd_sambutan'], ['samarinda', 'smd_ilir']],
    'ikn|kukar': [['ikn', 'ikn_sepaku'], ['kukar', 'kkr_loajanan'], ['kukar', 'kkr_loakulu'], ['kukar', 'kkr_tenggarong']],
    'samarinda|kukar': [['samarinda', 'smd_seberang'], ['kukar', 'kkr_tseberang'], ['kukar', 'kkr_tenggarong']],
    'kukar|kubar': [['kukar', 'kkr_tenggarong'], ['kukar', 'kkr_sebulu'], ['kukar', 'kkr_kbangun'], ['kubar', 'kbr_jempang'], ['kubar', 'kbr_melak'], ['kubar', 'kbr_barongtongkok']],
    'kubar|mahakamulu': [['kubar', 'kbr_barongtongkok'], ['kubar', 'kbr_tering'], ['kubar', 'kbr_longiram'], ['mahakamulu', 'mhu_longbagun']],
    'samarinda|bontang': [['samarinda', 'smd_utara'], ['kukar', 'kkr_mbadak'], ['kukar', 'kkr_mkayu'], ['bontang', 'btg_selatan'], ['bontang', 'btg_utara']],
    'bontang|kutim': [['bontang', 'btg_utara'], ['kutim', 'kti_tpandan'], ['kutim', 'kti_sgtselatan'], ['kutim', 'kti_sgtutara']],
    'kutim|berau': [['kutim', 'kti_sgtutara'], ['kutim', 'kti_bengalon'], ['kutim', 'kti_kaubun'], ['kutim', 'kti_mwahau'], ['berau', 'brw_segah'], ['berau', 'brw_gtabur'], ['berau', 'brw_tredeb']]
  };

  /* Masjid & rumah ibadah ikonik */
  var MASJID_KALTIM = {
    smd_seberang: ['Masjid Islamic Center Samarinda', 'Masjid Shirathal Mustaqiem (tertua di Samarinda)'],
    smd_kota: ['Masjid Raya Darussalam Samarinda', 'Masjid Jami Hasanuddin'],
    bpn_kota: ['Masjid Agung Al-Ikhlas Balikpapan', 'Masjid Kubah Emas Baiturrahman Balikpapan'],
    bpn_selatan: ['Masjid Al-Hijrah Sepinggan'],
    btg_utara: ['Masjid Agung Al-Ikhlas Bontang', 'Masjid Terapung Bontang Kuala'],
    ikn_sepaku: ['Masjid Negara IKN'],
    ppu_penajam: ['Masjid Agung Nurul Hidayah Penajam'],
    psr_tgrogot: ['Masjid Agung Al-Ikhlas Tana Paser'],
    kkr_tenggarong: ['Masjid Agung Sultan Sulaiman Tenggarong', 'Masjid Jami Aji Amir Hasanuddin'],
    kbr_barongtongkok: ['Masjid Agung Sendawar'],
    mhu_longbagun: ['Masjid Al-Hidayah Ujoh Bilang'],
    kti_sgtutara: ['Masjid Agung Sangatta Al-Faruq', 'Masjid Islamic Center Sangatta'],
    brw_tredeb: ['Masjid Agung Baitul Hikmah Berau', 'Masjid Jami Sultan Gunung Tabur']
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('kaltim', P, KALTIM, KORIDOR_KALTIM, MASJID_KALTIM);
  } else {
    g._KK_PENDING_PROV = g._KK_PENDING_PROV || [];
    g._KK_PENDING_PROV.push(['kaltim', P, KALTIM, KORIDOR_KALTIM, MASJID_KALTIM]);
  }
})(typeof window !== 'undefined' ? window : this);
