/* kaltim.js — Data wilayah LENGKAP Provinsi Kalimantan Timur (3 kota · 7 kabupaten · Otorita IKN · 103 kecamatan · 1.038+ desa/kelurahan + GPS + medan jalan + koridor Trans-Kalimantan Kaltim + masjid ikonik).
   Didaftarkan modular ke window.KK_WILAYAH seperti kalbar.js, kalteng.js, kalsel.js, kaltara.js. Kecamatan pertama tiap kabupaten/kota = pusat/ibu kota. */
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
    /* 1. KOTA SAMARINDA — ibu kota provinsi · 10 kecamatan · 59 kelurahan */
    samarinda: bangun(P, 'Kota Samarinda', [
      ['smd_kota', 'Samarinda Kota', -0.5020, 117.1530, 'kota', 'Bugis|Karang Mumus|Pasar Pagi|Pelabuhan|Sungai Pinang Luar'],
      ['smd_ilir', 'Samarinda Ilir', -0.5170, 117.1550, 'kota', 'Pelita|Selili|Sidodamai|Sidomulyo|Sungai Dama'],
      ['smd_ulu', 'Samarinda Ulu', -0.4750, 117.1500, 'kota', 'Air Hitam|Air Putih|Bukit Pinang|Dadi Mulya|Gunung Kelua|Jawa|Sidodadi|Teluk Lerong Ulu'],
      ['smd_utara', 'Samarinda Utara', -0.4300, 117.1500, 'kota', 'Budaya Pampang|Lempake|Sempaja Barat|Sempaja Selatan|Sempaja Timur|Sempaja Utara|Sungai Siring|Tanah Merah'],
      ['smd_seberang', 'Samarinda Seberang', -0.5230, 117.1300, 'kota', 'Baqa|Gunung Panjang|Mangkupalas|Mesjid|Sungai Keledang|Tenun'],
      ['smd_kunjang', 'Sungai Kunjang', -0.5050, 117.1050, 'kota', 'Karang Anyar|Karang Asam Ilir|Karang Asam Ulu|Loa Bakung|Loa Buah|Loa Janan Ulu|Teluk Lerong Ilir'],
      ['smd_spinang', 'Sungai Pinang', -0.4900, 117.1700, 'kota', 'Bandara|Gunung Lingai|Mugirejo|Sungai Pinang Dalam|Temindung Permai'],
      ['smd_sambutan', 'Sambutan', -0.5450, 117.2000, 'mulus', 'Makroman|Pulau Atas|Sambutan|Sindang Sari|Sungai Kapih'],
      ['smd_loajanan', 'Loa Janan Ilir', -0.5600, 117.1250, 'mulus', 'Harapan Baru|Rapak Dalam|Sengkotek|Simpang Tiga|Tani Aman'],
      ['smd_palaran', 'Palaran', -0.5750, 117.0700, 'mulus', 'Bantuas|Bukuan|Handil Bakti|Rawa Makmur|Simpang Pasir']
    ]),
    /* 2. KOTA BALIKPAPAN — 6 kecamatan · 34 kelurahan */
    balikpapan: bangun(P, 'Kota Balikpapan', [
      ['bpn_kota', 'Balikpapan Kota', -1.2650, 116.8350, 'kota', 'Damai|Klandasan Ilir|Klandasan Ulu|Prapatan|Telaga Sari'],
      ['bpn_selatan', 'Balikpapan Selatan', -1.2700, 116.8650, 'kota', 'Damai Bahagia|Damai Baru|Gunung Bahagia|Sepinggan|Sepinggan Baru|Sepinggan Raya|Sungai Nangka'],
      ['bpn_tengah', 'Balikpapan Tengah', -1.2500, 116.8400, 'kota', 'Gunung Sari Ilir|Gunung Sari Ulu|Karang Jati|Karang Rejo|Mekar Sari|Sumber Rejo'],
      ['bpn_utara', 'Balikpapan Utara', -1.1600, 116.8700, 'kota', 'Batu Ampar|Graha Indah|Gunung Samarinda|Gunung Samarinda Baru|Karang Joang|Muara Rapak'],
      ['bpn_barat', 'Balikpapan Barat', -1.2200, 116.8000, 'mulus', 'Baru Ilir|Baru Tengah|Baru Ulu|Kariangau|Margasari|Margomulyo'],
      ['bpn_timur', 'Balikpapan Timur', -1.2200, 116.9300, 'mulus', 'Lamaru|Manggar|Manggar Baru|Teritip']
    ]),
    /* 3. KOTA BONTANG — 3 kecamatan · 15 kelurahan */
    bontang: bangun(P, 'Kota Bontang', [
      ['btg_utara', 'Bontang Utara', 0.1350, 117.4900, 'kota', 'Api-Api|Bontang Baru|Bontang Kuala|Gunung Elai|Guntung|Loktuan'],
      ['btg_selatan', 'Bontang Selatan', 0.0900, 117.4800, 'kota', 'Berebas Pantai|Berebas Tengah|Bontang Lestari|Satimpo|Tanjung Laut|Tanjung Laut Indah'],
      ['btg_barat', 'Bontang Barat', 0.1300, 117.4400, 'mulus', 'Belimbing|Gunung Telihan|Kanaan']
    ]),
    /* 4. OTORITA IKN NUSANTARA — Sepaku · 15 desa/kelurahan */
    ikn: bangun(P, 'Nusantara (IKN · Sepaku)', [
      ['ikn_sepaku', 'Sepaku', -0.9600, 116.6900, 'mulus', 'Argo Mulyo|Binuang|Bukit Raya|Bumi Harapan|Karang Jinawi|Maridan|Mentawir|Pemaluan|Semoi Dua|Sepaku|Suko Mulyo|Sukaraja|Telemow|Tengin Baru|Wonosari']
    ]),
    /* 5. KAB. PENAJAM PASER UTARA — 3 kecamatan (Sepaku masuk Otorita IKN) · 39 desa/kelurahan */
    ppu: bangun(P, 'Kab. Penajam Paser Utara', [
      ['ppu_penajam', 'Penajam', -1.2700, 116.7100, 'kota', 'Bukit Subur|Gersik|Giri Mukti|Giripurwa|Gunung Seteleng|Jenebora|Kampung Baru|Lawe-Lawe|Nenang|Nipah-Nipah|Pantai Lango|Pejala|Penajam|Petung|Riko|Saloloang|Sepan|Sesulu|Sidorejo|Sotek|Sungai Parit|Tanjung Tengah'],
      ['ppu_waru', 'Waru', -1.3200, 116.5500, 'mulus', 'Api-Api|Bangun Mulya|Sesulu|Sesumpu|Waru'],
      ['ppu_babulu', 'Babulu', -1.4900, 116.5300, 'bergelombang', 'Babulu Darat|Babulu Laut|Gunung Intan|Gunung Makmur|Gunung Mulia|Labangka|Labangka Barat|Rawa Mulia|Rintik|Sebakung Jaya|Sri Raharja|Sumber Sari']
    ]),
    /* 6. KAB. PASER — 10 kecamatan · 144 desa/kelurahan */
    paser: bangun(P, 'Kab. Paser', [
      ['psr_tgrogot', 'Tanah Grogot', -1.9100, 116.2000, 'kota', 'Janju|Jone|Muara Pasir|Padang Pengrapat|Pepara|Perepat|Pulau Rantau|Rantau Panjang|Sempulang|Senaken|Sungai Langir|Sungai Tuak|Tanah Grogot|Tanah Periuk|Tapis|Tepian Batang'],
      ['psr_kuaro', 'Kuaro', -1.9500, 116.0500, 'mulus', 'Harapan Baru|Kendarom|Keliuang Paser|Kerta Bumi|Klempang Sari|Kuaro|Lolo|Modang|Padang Jaya|Pasir Mayang|Pondong Baru|Rangan|Sandeley'],
      ['psr_longikis', 'Long Ikis', -1.7700, 115.9500, 'bergelombang', 'Adang Jaya|Atang Pait|Belimbing|Brewe|Bukit Saloka|Jemparing|Kayungo|Kayungo Sari|Kerta Bhakti|Krayan Bahagia|Krayan Jaya|Krayan Makmur|Krayan Sentosa|Lombok|Long Gelang|Long Ikis|Muara Adang|Olok|Pait|Sekuan Makmur|Sawit Jaya|Semuntai|Tajer Mulya|Tajur|Teluk Waru|Tiwei'],
      ['psr_longkali', 'Long Kali', -1.5800, 116.1500, 'bergelombang', 'Bente Tualan|Gunung Putar|Kepala Telake|Long Kali|Makmur Jaya|Maruat|Mendik|Mendik Bhakti|Mendik Karya|Mendik Makmur|Muara Adang II|Muara Lambakan|Muara Pias|Muara Telake|Muara Toyu|Munggu|Perkuwin|Petiku|Pinang Jatus|Putang|Sebakung|Sebakung Makmur|Sebakung Taka'],
      ['psr_mkomam', 'Muara Komam', -1.7000, 115.9500, 'rusak', 'Batu Botuk|Binangon|Long Sayo|Lusan|Muara Komam|Muara Kuaro|Muara Langon|Muara Payang|Prayon|Sekuan|Selerong|Swan Slutung|Uko'],
      ['psr_msamu', 'Muara Samu', -1.8000, 115.7500, 'rusak', 'Biu|Libur Dinding|Luan|Muara Andeh|Muser|Rantau Atas|Rantau Bintungan|Suweto|Tanjung Pinang'],
      ['psr_bsopang', 'Batu Sopang', -1.9000, 115.8500, 'bergelombang', 'Batu Kajang|Busui|Kasungai|Legai|Rantau Buta|Rantau Layung|Samurangau|Songka|Sungai Terik'],
      ['psr_bengau', 'Batu Engau', -2.0500, 116.0000, 'bergelombang', 'Bai Jaya|Kerang|Kerang Dayu|Langgai|Lombu|Mengkuas|Pengguren Jaya|Petangis|Riwang|Saing Prupuk|Segendang|Tampang|Tebru Paser Damai'],
      ['psr_pbelengkong', 'Pasir Belengkong', -2.0200, 116.2500, 'bergelombang', 'Bekoso|Damit|Keresik Bura|Laburan|Laburan Baru|Lempesu|Olong Pinang|Pasir Belengkong|Sangkuriman|Seniung Jaya|Suatang|Suatang Keteban|Suliliran|Suliliran Baru|Sunai'],
      ['psr_tharapan', 'Tanjung Harapan', -1.8800, 116.1300, 'bergelombang', 'Keladen|Labuangkallo|Lori|Random|Selengot|Senipah|Tanjung Aru']
    ]),
    /* 7. KAB. KUTAI KARTANEGARA — 18 kecamatan (Tenggarong) · 237 desa/kelurahan */
    kukar: bangun(P, 'Kab. Kutai Kartanegara', [
      ['kkr_tenggarong', 'Tenggarong', -0.4150, 116.9950, 'kota', 'Baru|Bendang Raya|Bukit Biru|Jahab|Kampung Baru|Loa Ipuh|Loa Ipuh Darat|Loa Tebu|Maluhu|Mangkurawang|Melayu|Panji|Rapak Lambur|Sukarame|Sumber Sari|Timbau'],
      ['kkr_tseberang', 'Tenggarong Seberang', -0.4250, 117.0500, 'mulus', 'Bangun Rejo|Bhuana Jaya|Bukit Pariaman|Bukit Raya|Embalut|Karang Tunggal|Kerta Buana|Loa Lepu|Loa Pari|Loa Raya|Loa Ulung|Manunggal Jaya|Mulawarman|Perjiwa|Separi|Suka Maju|Tanjung Batu|Teluk Dalam'],
      ['kkr_loajanan', 'Loa Janan', -0.6000, 117.0900, 'mulus', 'Bakungan|Batuah|Loa Duri Ilir|Loa Duri Ulu|Loa Janan Ulu|Purwajaya|Tani Bakti|Tani Harapan'],
      ['kkr_loakulu', 'Loa Kulu', -0.5700, 116.9900, 'bergelombang', 'Jembayan|Jembayan Dalam|Jembayan Tengah|Jonggon|Jonggon Desa|Jongkang|Loa Kulu Kota|Loh Sumber|Lung Anai|Margahayu|Ponoragan|Rempanga|Sepakat|Sumber Sari|Sungai Payang'],
      ['kkr_sebulu', 'Sebulu', -0.3200, 116.9500, 'bergelombang', 'Beloro|Giri Agung|Lekaq Kidau|Manunggal Daya|Mekar Jaya|Sanggulan|Sebulu Ilir|Sebulu Modern|Sebulu Ulu|Segihan|Selerong|Senoni|Sumber Sari|Tanjung Harapan'],
      ['kkr_kbangun', 'Kota Bangun', -0.2850, 116.5700, 'rusak', 'Benua Baru|Kedang Ipil|Kedang Murung|Kota Bangun Ilir|Kota Bangun Seberang|Kota Bangun Ulu|Kota Bangun III|Liang|Liang Ulu|Loleng|Muhuran|Pela|Sangkuliman|Sari Nadi|Sebelimbingan|Sedulang|Sukabumi|Sumber Sari|Wonosari'],
      ['kkr_mmuntai', 'Muara Muntai', -0.1000, 116.5500, 'rusak', 'Batuq|Jantur|Jantur Baru|Jantur Selatan|Kayu Batu|Muara Aloh|Muara Leka|Muara Muntai Ilir|Muara Muntai Ulu|Perian|Pulau Harapan|Rebaq Rinding|Tanjung Batuq Harapan'],
      ['kkr_mkaman', 'Muara Kaman', -0.0500, 116.7500, 'rusak', 'Benua Puhun|Bukit Jering|Bunga Jadi|Cipari Makmur|Kupang Baru|Lebaho Ulaq|Menamang Kanan|Menamang Kiri|Muara Kaman Ilir|Muara Kaman Ulu|Muara Siran|Panca Jaya|Puan Cepak|Rantau Hempang|Sabintulung|Sedulang|Sidomukti|Teratak|Tunjungan'],
      ['kkr_mwis', 'Muara Wis', -0.2000, 116.4000, 'rusak', 'Enggelam|Lebak Cilong|Lebak Mantan|Melintang|Muara Enggelam|Muara Wis|Sebemban'],
      ['kkr_kenohan', 'Kenohan', -0.2900, 116.4500, 'rusak', 'Kahala|Kahala Ilir|Lamin Pulut|Lamin Telihan|Semayang|Teluk Bingkai|Teluk Muda|Tuana Tuha|Tubuhan'],
      ['kkr_kjanggut', 'Kembang Janggut', -0.5600, 116.2500, 'rusak', 'Bukit Layang|Genting Tanah|Hambau|Kelekat|Kembang Janggut|Loa Sakoh|Long Beleh Haloq|Long Beleh Modang|Muai|Perdana|Pulau Pinang'],
      ['kkr_tabang', 'Tabang', 0.4300, 116.5000, 'tanah', 'Bila Talang|Buluk Sen|Gunung Sari|Kampung Baru|Long Lalang|Muara Belinau|Muara Kebaq|Muara Pedohon|Muara Ritan|Muara Salung|Muara Tiq|Muara Tuboq|Ritan Baru|Sidomulyo|Tabang Lama|Tukung Ritan|Umaq Bekuai|Umaq Dian|Umaq Tukung'],
      ['kkr_anggana', 'Anggana', -0.5833, 117.4333, 'pesisir', 'Anggana|Handil Terusan|Kutai Lama|Muara Pantuan|Sepatin|Sidomulyo|Sungai Mariam|Tani Baru'],
      ['kkr_mbadak', 'Muara Badak', -0.2000, 117.3000, 'pesisir', 'Badak Baru|Badak Mekar|Batu-Batu|Gas Alam Badak I|Muara Badak Ilir|Muara Badak Ulu|Saliki|Salo Cella|Salo Palai|Suka Damai|Sungai Bawang|Tanah Datar|Tanjung Limau'],
      ['kkr_mkayu', 'Marang Kayu', -0.0300, 117.4300, 'pesisir', 'Bunga Putih|Kersik|Makarti|Perangat Baru|Perangat Selatan|Sambera Baru|Santan Ilir|Santan Tengah|Santan Ulu|Sebuntal|Semangko'],
      ['kkr_mjawa', 'Muara Jawa', -0.7500, 117.2700, 'mulus', 'Dondang|Muara Jawa Ilir|Muara Jawa Pesisir|Muara Jawa Tengah|Muara Jawa Ulu|Muara Kembang|Tamapole|Teluk Dalam'],
      ['kkr_sanga', 'Sanga-Sanga', -0.6800, 117.2400, 'mulus', 'Jawa|Pendingin|Sanga-Sanga Dalam|Sanga-Sanga Muara|Sarijaya'],
      ['kkr_samboja', 'Samboja', -0.9700, 117.0300, 'mulus', 'Ambarawang Darat|Ambarawang Laut|Argosari|Beringin Agung|Bukit Merdeka|Bukit Raya|Handil Baru|Handil Baru Darat|Kampung Lama|Karya Jaya|Karya Merdeka|Margomulyo|Muara Sembilang|Salok Api Darat|Salok Api Laut|Samboja Kuala|Sanipah|Sei Merdeka|Sei Seluang|Tani Bakti|Tanjung Harapan|Teluk Pemedas|Wonotirto']
    ]),
    /* 8. KAB. KUTAI BARAT — 16 kecamatan (Sendawar) · 194 desa/kelurahan */
    kubar: bangun(P, 'Kab. Kutai Barat (Sendawar)', [
      ['kbr_barongtongkok', 'Barong Tongkok', -0.2200, 115.7000, 'mulus', 'Asa|Balok Asa|Barong Tongkok|Belempung Ulaq|Engkuni Pasek|Geleo Asa|Geleo Baru|Gemuhan Asa|Juaq Asa|Juhan Asa|Mencimin|Muara Asa|Ngenyan Asa|Ombau Asa|Ongko Asa|Pepas Asa|Pepas Eheng|Rejo Basuki|Sendawar|Sumber Sari|Simpang Raya'],
      ['kbr_melak', 'Melak', -0.2300, 115.7300, 'mulus', 'Empakuq|Empas|Melak Ilir|Melak Ulu|Muara Benangaq|Muara Bunyut'],
      ['kbr_linggangbigung', 'Linggang Bigung', -0.2100, 115.6500, 'mulus', 'Bangun Sari|Bigung Baru|Linggang Amer|Linggang Bigung|Linggang Kebut|Linggang Mapan|Linggang Melapeh|Linggang Mencelew|Linggang Purwodadi|Melapeh Baru|Tutum'],
      ['kbr_damai', 'Damai', -0.4000, 115.8000, 'bergelombang', 'Benung|Bermai|Besik|Damai Kota|Damai Seberang|Jengan Danum|Keay|Kelian|Lumpat Dahuq|Mantar|Mendika|Muara Bomboy|Muara Nilik|Muara Nyahing|Muara Tokong|Sempatn|Tepulang'],
      ['kbr_jempang', 'Jempang', -0.2833, 116.1000, 'bergelombang', 'Bekokong Makmur|Lembonah|Mancong|Muara Nayan|Muara Ohong|Muara Tae|Pentat|Perigiq|Pulau Lanting|Tanjung Isuy|Tanjung Jan|Tanjung Jone'],
      ['kbr_mpahu', 'Muara Pahu', -0.0500, 116.0000, 'bergelombang', 'Abid|Dasaq|Gunung Bayan|Jerang Dayak|Jerang Melayu|Mendung|Muara Baroh|Muara Beloan|Sebelang|Tanjung Laong|Tanjung Pagar|Teluk Tempudau'],
      ['kbr_nyuatan', 'Nyuatan', -0.1700, 115.9000, 'bergelombang', 'Awai|Dempar|Intu Lingau|Jontai|Lakan Bilem|Muut|Sembuan|Sentalar|Temula|Terajuk'],
      ['kbr_bongan', 'Bongan', -0.2000, 116.3000, 'rusak', 'Bukit Harapan|Deraya|Gerunggung|Jambuk|Jambuk Makmur|Lemper|Muara Gusik|Muara Kedang|Muara Siram|Penawai|Pereng Taliq|Resak|Siram Jaya|Siram Makmur|Tanjung Sari|Tanjung Soke'],
      ['kbr_penyinggahan', 'Penyinggahan', -0.3000, 115.9000, 'rusak', 'Bakung|Loa Deras|Minta|Penyinggahan Ilir|Penyinggahan Ulu|Tanjung Haur'],
      ['kbr_mlawa', 'Muara Lawa', -0.4500, 115.6000, 'rusak', 'Benggeris|Cempedes|Dingin|Lambing|Lotaq|Muara Begai|Muara Lawa|Payang'],
      ['kbr_siluq', 'Siluq Ngurai', -0.5500, 115.5500, 'tanah', 'Bentas|Betung|Kaliq|Kendesiq|Kenyanyan|Kiaq|Lendian Liang Nayuq|Muara Kelawit|Muara Ponaq|Muhur|Penawang|Rikong|Sansang|Tanah Mea|Tebisaq|Tendiq'],
      ['kbr_sdarat', 'Sekolaq Darat', -0.5000, 115.7000, 'bergelombang', 'Leleng|Sekolaq Darat|Sekolaq Joleq|Sekolaq Muliaq|Sekolaq Oday|Srimulyo|Sumber Bangun|Sumber Rejo'],
      ['kbr_bbesar', 'Bentian Besar', -0.7000, 115.5000, 'tanah', 'Anan Jaya|Dilang Puti|Jelmu Sibak|Penarung|Randa Empas|Sambung|Suakong|Tende|Tukuq'],
      ['kbr_tering', 'Tering', 0.1000, 115.6500, 'rusak', 'Gabung Baru|Jelemuk|Kelian Dalam|Muara Mujan|Muyub Aket|Muyub Ilir|Muyub Ulu|Purworejo|Tering Baru|Tering Lama|Tering Lama Ulu|Tering Seberang|Tukul|Tanjung Batik|Tukuk'],
      ['kbr_longiram', 'Long Iram', 0.0200, 115.5300, 'rusak', 'Anah|Kelian Luar|Keliwai|Long Daliq|Long Iram Bayan|Long Iram Ilir|Long Iram Kota|Long Iram Seberang|Muara Leban|Sukomulyo|Ujoh Halang'],
      ['kbr_mmb', 'Mook Manaar Bulatn', -0.1300, 115.4000, 'tanah', 'Abat|Gadur|Gemuruh|Gunung Rampah|Jengan|Karangan|Kelihang|Merayaq|Muara Batuq|Muara Jawaq|Muara Kalaq|Rembayan|Sakaq Lotoq|Sakaq Tada|Tondoh|Tunjung']
    ]),
    /* 9. KAB. MAHAKAM ULU — 5 kecamatan (Ujoh Bilang) · 50 kampung */
    mahakamulu: bangun(P, 'Kab. Mahakam Ulu (Ujoh Bilang)', [
      ['mhu_longbagun', 'Long Bagun', 0.7800, 114.5700, 'rusak', 'Batoq Kelo|Batu Majang|Long Bagun Ilir|Long Bagun Ulu|Long Hurai|Long Melaham|Long Merah|Memahak Besar|Memahak Ulu|Rukun Damai|Ujoh Bilang'],
      ['mhu_longhubung', 'Long Hubung', 0.9000, 114.7000, 'tanah', 'Datah Bilang Baru|Datah Bilang Ilir|Datah Bilang Ulu|Long Hubung|Long Hubung Ulu|Lutan|Matalibaq|Memahak Teboq|Sirau|Tri Pariq Makmur|Wana Pariq'],
      ['mhu_laham', 'Laham', 0.7000, 114.8500, 'tanah', 'Danum Paroy|Laham|Long Gelawang|Muara Ratah|Nyaribungan'],
      ['mhu_longpahangai', 'Long Pahangai', 1.0500, 114.5000, 'tanah', 'Datah Naha|Delang Kerohong|Lirung Ubing|Liu Mulang|Long Isun|Long Lunuk|Long Lunuk Baru|Long Pahangai I|Long Pahangai II|Long Pakaq|Long Pakaq Baru|Long Tuyoq|Naha Aruq'],
      ['mhu_longapari', 'Long Apari', 1.3500, 114.3500, 'tanah', 'Long Apari|Long Kerioq|Long Penaneh I|Long Penaneh II|Long Penaneh III|Naha Buan|Naha Silat|Naha Tifab|Tiong Buu|Tiong Ohang']
    ]),
    /* 10. KAB. KUTAI TIMUR — 18 kecamatan (Sangatta) · 141 desa/kelurahan */
    kutim: bangun(P, 'Kab. Kutai Timur (Sangatta)', [
      ['kti_sgtutara', 'Sangatta Utara', 0.5100, 117.5400, 'kota', 'Sangatta Utara|Singa Gembara|Swarga Bara|Teluk Lingga'],
      ['kti_sgtselatan', 'Sangatta Selatan', 0.4600, 117.5100, 'kota', 'Sangatta Selatan|Sangkima|Singa Geweh|Teluk Singkama'],
      ['kti_tpandan', 'Teluk Pandan', 0.3300, 117.5100, 'mulus', 'Danau Redan|Kandolo|Martadinata|Suka Damai|Suka Rahmat|Teluk Pandan'],
      ['kti_bengalon', 'Bengalon', 0.8700, 117.5500, 'mulus', 'Keraitan|Muarabengalon|Sekerat|Sepaso|Sepaso Barat|Sepaso Selatan|Sepaso Timur|Tebangan Lembak|Tepian Baru|Tepian Indah|Tepian Langsat'],
      ['kti_kaubun', 'Kaubun', 0.7000, 117.6800, 'bergelombang', 'Bukit Permata|Bumi Etam|Bumi Jaya|Bumi Rapak|Cipta Graha|Kadungan Jaya|Mata Air|Pengadan Baru'],
      ['kti_kaliorang', 'Kaliorang', 0.8800, 117.8500, 'bergelombang', 'Bangun Jaya|Bukit Harapan|Bukit Makmur|Bumi Sejahtera|Citra Manunggal Jaya|Kaliorang|Selangkau'],
      ['kti_sangkulirang', 'Sangkulirang', 1.0200, 118.0000, 'pesisir', 'Benua Baru Ilir|Benua Baru Ulu|Kerayaan|Kolek|Maloy|Mandau Pantai Sejahtera|Mandu Dalam|Pelawan|Peridan|Perupuk|Pulau Miang|Saka|Sempayau|Tanjung Manis|Tepian Terap'],
      ['kti_rpulung', 'Rantau Pulung', 0.3500, 117.1000, 'bergelombang', 'Kebon Agung|Manunggal Jaya|Margo Mulyo|Mukti Jaya|Pulung Sari|Rantau Makmur|Tanjung Labu|Tepian Makmur'],
      ['kti_sandaran', 'Sandaran', 0.5500, 117.2500, 'bergelombang', 'Manubar|Manubar Dalam|Marukangan|Sandaran|Susuk Dalam|Susuk Luar|Susuk Tengah|Tadoan|Tanjung Mangkalihat'],
      ['kti_bampar', 'Batu Ampar', 0.2500, 117.3000, 'bergelombang', 'Batu Timbau|Batu Timbau Ulu|Beno Harapan|Himba Lestari|Mawai Indah|Mugi Rahayu|Telaga'],
      ['kti_karangan', 'Karangan', 0.9500, 117.3000, 'bergelombang', 'Baay|Batu Lepoq|Karangan Dalam|Karangan Hilir|Karangan Seberang|Mukti Lestari|Pengadan'],
      ['kti_kongbeng', 'Kongbeng', 0.9500, 116.9000, 'rusak', 'Kongbeng Indah|Makmur Jaya|Marga Mulia|Miau Baru|Sidomulyo|Sri Pantun|Suka Maju'],
      ['kti_lmesangat', 'Long Mesangat', 0.9000, 116.7000, 'rusak', 'Melan|Mukti Utama|Segoi Makmur|Sika Makmur|Sumber Agung|Sumber Sari|Tanah Abang'],
      ['kti_mbengkal', 'Muara Bengkal', 0.8500, 116.9000, 'rusak', 'Batu Balai|Benua Baru|Muara Bengkal Ilir|Muara Bengkal Ulu|Mulupan|Ngayau|Senambah'],
      ['kti_mancalong', 'Muara Ancalong', 0.6000, 116.8000, 'rusak', 'Gemar Baru|Kelinjau Ilir|Kelinjau Ulu|Long Nah|Long Poq Baru|Long Tesak|Muara Dun|Senyiur'],
      ['kti_mwahau', 'Muara Wahau', 1.0000, 116.6000, 'bergelombang', 'Bea Nehas|Dabak|Dea Beq|Diaq Lay|Jak Luay|Karya Bhakti|Long Wehea|Muara Wahau|Nehas Liah Bing|Wanasari'],
      ['kti_telen', 'Telen', 0.9000, 116.5000, 'tanah', 'Juk Ayak|Kernyanyan|Long Melah|Long Noran|Long Segar|Marah Haloq|Muara Pantun|Rantau Panjang'],
      ['kti_busang', 'Busang', 1.1000, 116.4000, 'tanah', 'Long Bentuk|Long Lees|Long Nyelong|Long Pejeng|Mekar Baru|Rantau Sentosa']
    ]),
    /* 11. KAB. BERAU — 13 kecamatan (Tanjung Redeb) · 110 desa/kelurahan */
    berau: bangun(P, 'Kab. Berau (Tanjung Redeb)', [
      ['brw_tredeb', 'Tanjung Redeb', 2.1500, 117.5000, 'kota', 'Bugis|Gayam|Gunung Panjang|Karang Ambun|Sungai Bedungun|Tanjung Redeb'],
      ['brw_sambaliung', 'Sambaliung', 2.1000, 117.5500, 'mulus', 'Bebakung|Bena Baru|Gurimbang|Inaran|Long Lanuk|Pegat Bukur|Pesayan|Pilanjau|Rantau Panjang|Sambaliung|Suaran|Sukan Tengah|Tanjung Perangat|Tumbit Dayak'],
      ['brw_gtabur', 'Gunung Tabur', 2.0700, 117.4600, 'mulus', 'Batu-Batu|Birang|Gunung Tabur|Maluang|Melati Jaya|Merancang Ilir|Merancang Ulu|Pulau Besing|Sambakungan|Samburakat|Tasuk'],
      ['brw_tbayur', 'Teluk Bayur', 2.1500, 117.5200, 'mulus', 'Labanan Jaya|Labanan Makarti|Labanan Makmur|Rinding|Teluk Bayur|Tumbit Melayu'],
      ['brw_biatan', 'Biatan', 2.1000, 117.7000, 'bergelombang', 'Biatan Bapinang|Biatan Baru|Biatan Ilir|Biatan Lempake|Biatan Ulu|Bukit Makmur Jaya|Karangan|Manunggal Jaya'],
      ['brw_segah', 'Segah', 2.0500, 117.2000, 'rusak', 'Batu Rajang|Bukit Makmur|Gunung Sari|Harapan Jaya|Long Ayap|Long Ayan|Long Laai|Pandan Sari|Punan Mahkam|Punan Malinau|Punan Segah|Siduung Indah|Tepian Buah'],
      ['brw_kelay', 'Kelay', 1.8000, 117.1000, 'tanah', 'Lesan Dayak|Long Beliu|Long Duhung|Long Keluh|Long Lamcin|Long Pelay|Long Sului|Mapulu|Merabu|Merapun|Merasa|Muara Lesan|Panaan|Sido Bangen'],
      ['brw_talisayan', 'Talisayan', 1.8000, 118.0000, 'pesisir', 'Bumi Jaya|Campur Sari|Capuak|Dumaring|Eka Sapta|Purna Sari Jaya|Sumber Mulya|Suka Murya|Talisayan|Tunggal Bhakti'],
      ['brw_tabalar', 'Tabalar', 1.9000, 118.0500, 'bergelombang', 'Buyung-Buyung|Harapan Maju|Semurut|Tabalar Muara|Tabalar Ulu|Tubaan'],
      ['brw_bputih', 'Batu Putih', 1.5000, 118.4000, 'bergelombang', 'Ampen Medang|Balikukup|Batu Putih|Kayu Indah|Lobang Kelatak|Sumber Agung|Tembudan'],
      ['brw_biduk', 'Biduk-Biduk', 1.4500, 118.7000, 'bergelombang', 'Biduk-Biduk|Giring-Giring|Pantai Harapan|Tanjung Perepat|Teluk Sulaiman|Teluk Sumbang'],
      ['brw_derawan', 'Pulau Derawan', 2.2800, 118.2000, 'pesisir', 'Kasai|Pegat Batumbuk|Pulau Derawan|Tanjung Batu|Teluk Semanting'],
      ['brw_maratua', 'Maratua', 2.2500, 118.6000, 'pesisir', 'Bohe Silian|Payung-Payung|Teluk Alulu|Teluk Harapan']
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
