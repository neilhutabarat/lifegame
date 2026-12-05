/* kalsel.js — Data wilayah LENGKAP Provinsi Kalimantan Selatan (2 kota · 11 kabupaten · 156 kecamatan · 2.008+ desa/kelurahan + GPS + medan jalan + koridor Trans-Kalsel + masjid khas).
   Didaftarkan modular ke window.KK_WILAYAH seperti kalbar.js, kalteng.js, kaltim.js, kaltara.js. Kecamatan pertama tiap kabupaten/kota = pusat/ibu kota. */
(function (g) {
  'use strict';

  /* baris: [id, nama, lat, lon, medan, 'Desa1|Desa2|...'] */
  function bangun(prov, nama, baris) {
    return {
      nama: nama, prov: prov,
      kec: baris.map(function (b) { return { id: b[0], nama: b[1], lat: b[2], lon: b[3], medan: b[4], desa: b[5].split('|') }; })
    };
  }
  var P = 'Kalimantan Selatan';

  var KALSEL = {
    /* 1. KOTA BANJARMASIN — ibu kota provinsi · 5 kecamatan · 52 kelurahan */
    banjarmasin: bangun(P, 'Kota Banjarmasin', [
      ['bjm_tengah', 'Banjarmasin Tengah', -3.3194, 114.5908, 'kota', 'Antasan Besar|Gadang|Kertak Baru Ilir|Kertak Baru Ulu|Kelayan Luar|Mawar|Melayu|Pasar Lama|Pekapuran Laut|Seberang Mesjid|Sungai Baru|Teluk Dalam'],
      ['bjm_utara', 'Banjarmasin Utara', -3.2890, 114.5920, 'kota', 'Alalak Selatan|Alalak Tengah|Alalak Utara|Antasan Kecil Timur|Kuin Utara|Pangeran|Sungai Andai|Sungai Jingah|Sungai Miai|Surgi Mufti'],
      ['bjm_selatan', 'Banjarmasin Selatan', -3.3470, 114.5930, 'kota', 'Basirih Selatan|Kelayan Barat|Kelayan Dalam|Kelayan Selatan|Kelayan Tengah|Kelayan Timur|Mantuil|Murung Raya|Pekauman|Pemurus Baru|Pemurus Dalam|Tanjung Pagar'],
      ['bjm_timur', 'Banjarmasin Timur', -3.3260, 114.6180, 'kota', 'Benua Anyar|Karang Mekar|Kebun Bunga|Kuripan|Pekapuran Raya|Pemurus Luar|Pengambangan|Sungai Bilu|Sungai Lulut'],
      ['bjm_barat', 'Banjarmasin Barat', -3.3210, 114.5680, 'kota', 'Basirih|Belitung Selatan|Belitung Utara|Kuin Cerucuk|Kuin Selatan|Pelambuan|Telaga Biru|Telawang|Teluk Tiram']
    ]),
    /* 2. KOTA BANJARBARU — 5 kecamatan · 20 kelurahan */
    banjarbaru: bangun(P, 'Kota Banjarbaru', [
      ['bjb_utara', 'Banjarbaru Utara', -3.4415, 114.8325, 'kota', 'Komet|Loktabat Utara|Mentaos|Sungai Ulin'],
      ['bjb_selatan', 'Banjarbaru Selatan', -3.4520, 114.8340, 'kota', 'Guntung Paikat|Kemuning|Loktabat Selatan|Sungai Besar'],
      ['bjb_landasan', 'Landasan Ulin', -3.4440, 114.7650, 'kota', 'Guntung Manggis|Guntung Payung|Landasan Ulin Timur|Syamsudin Noor'],
      ['bjb_liang', 'Liang Anggang', -3.4530, 114.7250, 'mulus', 'Landasan Ulin Barat|Landasan Ulin Selatan|Landasan Ulin Tengah|Landasan Ulin Utara'],
      ['bjb_cempaka', 'Cempaka', -3.4950, 114.8580, 'bergelombang', 'Bangkal|Cempaka|Palam|Sungai Tiung']
    ]),
    /* 3. KAB. BANJAR (Martapura) — 20 kecamatan · 290 desa/kelurahan */
    kabbanjar: bangun(P, 'Kab. Banjar (Martapura)', [
      ['bnj_martapura', 'Martapura', -3.4105, 114.8475, 'kota', 'Bincau|Bincau Muara|Cindai Alus|Indrasari|Jawa|Jawa Laut|Keraton|Labuan Tabu|Murung Kenanga|Murung Keraton|Pasayangan|Pasayangan Barat|Pasayangan Selatan|Pasayangan Utara|Sekumpul|Sungai Paring|Sungai Sipai|Tambak Baru|Tambak Baru Ilir|Tambak Baru Ulu|Tanjung Rema|Tanjung Rema Darat|Tunggul Irang|Tunggul Irang Ilir|Tunggul Irang Ulu|Tungkaran'],
      ['bnj_mbarat', 'Martapura Barat', -3.3720, 114.7980, 'mulus', 'Antasan Sutun|Keliling Benteng Tengah|Keliling Benteng Ulu|Penggalaman|Sungai Batang|Sungai Batang Ilir|Sungai Rangas|Sungai Rangas Hambuku|Sungai Rangas Tengah|Sungai Rangas Ulu|Tangkas|Teluk Selong|Teluk Selong Ulu'],
      ['bnj_mtimur', 'Martapura Timur', -3.3950, 114.8720, 'mulus', 'Akar Bagantung|Akar Baru|Antasan Senor|Antasan Senor Ilir|Dalam Pagar|Dalam Pagar Ulu|Keramat|Keramat Baru|Mekar|Melayu Ilir|Melayu Tengah|Melayu Ulu|Pekauman|Pekauman Dalam|Pekauman Ulu|Pematang Baru|Sungai Kitano|Tambak Anyar|Tambak Anyar Ilir|Tambak Anyar Ulu'],
      ['bnj_kintan', 'Karang Intan', -3.4480, 114.9380, 'bergelombang', 'Abirau|Awang Bangkal Barat|Awang Bangkal Timur|Balau|Biih|Jingah Habang Ilir|Jingah Habang Ulu|Karang Intan|Kiram|Lihung|Lok Tangga|Mali-Mali|Mandi Angin Barat|Mandi Angin Timur|Mandi Kapau Barat|Mandi Kapau Timur|Padang Panjang|Pandak Daun|Pasar Lama|Penyambaran|Pulau Nyiur|Sungai Alang|Sungai Arfat|Sungai Asam|Sungai Besar|Sungai Landas'],
      ['bnj_astambul', 'Astambul', -3.3680, 114.9250, 'mulus', 'Astambul Kota|Astambul Seberang|Banua Anyar DS|Banua Anyar ST|Danau Salak|Jati|Kalampaian Ilir|Kalampaian Tengah|Kalampaian Ulu|Kaliukan|Limamar|Lok Gabang|Munggu Raya|Pasar Jati|Pematang Hambawang|Pingaran Ilir|Pingaran Ulu|Sungai Alat|Sungai Tuan Ilir|Sungai Tuan Ulu|Tambak Danau|Tambangan'],
      ['bnj_gambut', 'Gambut', -3.4120, 114.6980, 'kota', 'Banyu Hirang|Gambut|Gambut Barat|Guntung Papuyu|Guntung Ujung|Kayu Bawang|Keladan Baru|Makmur|Malintang|Malintang Baru|Pematang Panjang|Sungai Kupang|Tambak Sirang Baru|Tambak Sirang Darat|Tambak Sirang Laut'],
      ['bnj_kertak', 'Kertak Hanyar', -3.3720, 114.6680, 'kota', 'Banua Hanyar|Kertak Hanyar I|Kertak Hanyar II|Manarap Baru|Manarap Lama|Manarap Tengah|Mandarsari|Mekar Raya|Pasar Kemis|Simpang Empat|Sungai Lakum|Tatah Belayung Baru|Tatah Pemangkih Laut'],
      ['bnj_beruntung', 'Beruntung Baru', -3.4550, 114.6420, 'mulus', 'Babirik|Handil Purai|Haur Kuning|Jambu Burung|Jambu Raya|Kampung Baru|Lawahan|Muara Halayung|Pindahan Baru|Rumpiang|Selat Makmur|Tambak Padi'],
      ['bnj_aluh', 'Aluh-Aluh', -3.4750, 114.5950, 'pesisir', 'Aluh-Aluh Besar|Aluh-Aluh Kecil|Aluh-Aluh Kecil Muara|Bakambat|Balimau|Bunipah|Handil Baru|Handil Bujur|Kuin Besar|Kuin Kecil|Labat Muara|Pemurus|Podok|Pulantan|Simpang Warga|Simpang Warga Dalam|Sungai Musang|Tanipah|Terapu'],
      ['bnj_sungaitabuk', 'Sungai Tabuk', -3.3280, 114.6950, 'mulus', 'Abumbun Jaya|Gudang Hirang|Gudang Tengah|Keliling Benteng Ilir|Lok Baintan|Lok Baintan Dalam|Lok Buntar|Paku Alam|Pejambuan|Pemakuan|Pematang Panjang|Pembantanan|Sungai Bakung|Sungai Bangkal|Sungai Lulut|Sungai Pinang|Sungai Pinang Baru|Sungai Tabuk Keramat|Sungai Tabuk Kota|Sungai Tandipah|Tajau Landung'],
      ['bnj_telaga', 'Telaga Bauntung', -3.1950, 115.1150, 'perbukitan', 'Lok Tanah|Rampah|Rantau Bujur|Telaga Baru'],
      ['bnj_cintapuri', 'Cintapuri Darussalam', -3.2150, 114.9450, 'bergelombang', 'Alalak Padang|Benua Anyar|Cintapuri|Garis Hanyar|Karya Makmur|Keramat Mina|Makmur Karya|Simpang Lima|Sindang Jaya|Sumber Sari|Surian Hanyar'],
      ['bnj_tatah', 'Tatah Makmur', -3.4020, 114.6150, 'mulus', 'Jaruju Laut|Layap Baru|Mekar Sari|Pandan Sari|Pemangkih Baru|Pemangkih Darat|Pemangkih Tengah|Taibah Raya|Tampang Awang|Tatah Bangkal|Tatah Bangkal Tengah|Tatah Jaruju|Tatah Layap'],
      ['bnj_mataraman', 'Mataraman', -3.3250, 114.9780, 'mulus', 'Baru|Bawahan Pasar|Bawahan Seberang|Bawahan Selan|Gunung Ulin|Lok Tamu|Mangkalawat|Mataraman|Pasiraman|Pematang Danau|Simpang Tiga|Sungai Jati|Surian|Takuti|Tanah Abang'],
      ['bnj_simpang4', 'Simpang Empat', -3.2850, 115.0150, 'mulus', 'Batu Balian|Berkat Mulia|Cabi|Lawiran|Lok Cantung|Paku|Paring Tali|Pasar Lama|Simpang Empat|Sungai Langsat|Sungai Raya|Sungai Tabuk|Sungai Ulin|Sungkai|Tanah Intan'],
      ['bnj_pengaron', 'Pengaron', -3.2450, 115.0780, 'bergelombang', 'Alimukim|Antaraku|Ati Im|Benteng|Kertak Empat|Lobang Baru|Lumpangi|Mangkauk|Maniapun|Panyiuran|Pengaron|Tunggul Nangka'],
      ['bnj_sambung', 'Sambung Makmur', -3.2780, 115.1250, 'bergelombang', 'Baliangin|Batang Banyu|Batu Tanam|Gunung Batu|Madurejo|Pasar Baru|Sungai Lurus'],
      ['bnj_sinpinang', 'Sungai Pinang', -3.2180, 115.1650, 'perbukitan', 'Belimbing Baru|Belimbing Lama|Hakim Makmur|Kahelaan|Kupang Rejo|Pakutik|Rantau Bakula|Rantau Nangka|Sumber Baru|Sumber Harapan|Sungai Pinang'],
      ['bnj_aranio', 'Aranio', -3.5250, 115.0450, 'perbukitan', 'Apuai|Aranio|Artain|Belangian|Benua Riam|Bunglai|Kalaan|Paau|Rantau Balai|Rantau Bujur|Tiwingan Baru|Tiwingan Lama'],
      ['bnj_paramasan', 'Paramasan', -3.0250, 115.3250, 'tanah', 'Angkipih|Paramasan Atas|Paramasan Bawah|Remo']
    ]),
    /* 4. KAB. BARITO KUALA (Marabahan) — 17 kecamatan · 201 desa/kelurahan */
    baritokuala: bangun(P, 'Kab. Barito Kuala (Marabahan)', [
      ['btk_marabahan', 'Marabahan', -2.9825, 114.7635, 'kota', 'Antar Baru|Antar Jaya|Antar Raya|Bagus|Baliuk|Karya Maju|Marabahan Kota|Penghulu|Sido Makmur|Ulu Benteng'],
      ['btk_anjirpasar', 'Anjir Pasar', -3.1420, 114.5350, 'mulus', 'Andaman|Andaman II|Anjir Pasar Kota|Anjir Pasar Kota II|Anjir Pasar Lama|Anjir Seberang Pasar I|Anjir Seberang Pasar II|Banyiur|Barunai Baru|Danau Karya|Gandaraya|Gandaria|Hilir Mesjid|Mentaren|Pandan Sari'],
      ['btk_anjirmuara', 'Anjir Muara', -3.1950, 114.5750, 'mulus', 'Anjir Muara Kota|Anjir Muara Kota Tengah|Anjir Muara Lama|Anjir Serapat Baru|Anjir Serapat Baru I|Anjir Serapat Lama|Anjir Serapat Muara|Anjir Serapat Muara I|Beringin Jaya|Marabahan Baru|Patih Muhur|Patih Muhur Baru|Sepakat Bersama|Sungai Punggu|Sungai Punggu Baru'],
      ['btk_alalak', 'Alalak', -3.2550, 114.5850, 'kota', 'Belandean|Belandean Muara|Berangas|Berangas Barat|Berangas Timur|Beringin|Handil Bakti|Panca Karya|Pulau Alalak|Pulau Sewangi|Pulau Sugara|Semangat Bakti|Semangat Dalam|Semangat Karya|Sungai Lumbah|Sungai Pitung|Tanjung Harapan|Tatah Mesjid'],
      ['btk_belawang', 'Belawang', -3.1120, 114.6650, 'mulus', 'Bambangin|Belawang|Karang Buah|Karang Dukuh|Murung Keramat|Parimata|Patih Selera|Rangas|Samuda|Sukaramai|Sungai Seluang|Sungai Seluang Pasar|Tanah Putih'],
      ['btk_barambai', 'Barambai', -2.9950, 114.6450, 'mulus', 'Bagagap|Barambai|Barambai Kolam Kanan|Barambai Kolam Kiri|Barambai Kolam Kiri Dalam|Handil Barabai|Karya Baru|Karya Tani|Pendalaman|Pendalaman Baru|Sungai Kali'],
      ['btk_mandastana', 'Mandastana', -3.1980, 114.6620, 'mulus', 'Antasan Segera|Bangkit Baru|Karang Bunga|Karang Indah|Lok Rawa|Pantai Hambawang|Puntik Dalam|Puntik Luar|Puntik Tengah|Sungai Ramania|Tabing Rimbah|Tanipah|Tatah Alayung|Terantang'],
      ['btk_cerbon', 'Cerbon', -3.0350, 114.7850, 'mulus', 'Badandan|Bantuil|Sawahan|Simpang Nungki|Sungai Kambat|Sungai Rasau|Sungai Raya|Sungai Tunjang'],
      ['btk_wanaraya', 'Wanaraya', -3.0850, 114.5950, 'mulus', 'Babat Raya|Dwipasari|Kolam Kanan|Kolam Kiri|Kolam Makmur|Pinang Habang|Roham Raya|Sidomulyo|Simpang Jaya|Sumber Rahayu|Surya Kanta|Tumih|Waringin Kencana'],
      ['btk_tabukan', 'Tabukan', -2.7650, 114.8450, 'bergelombang', 'Bandar Karya|Karya Indah|Karya Jadi|Karya Makmur|Muara Pulau|Pantang Baru|Pantang Raya|Rantau Bamban|Tamba Jaya|Tamban Baru|Teluk Tamba'],
      ['btk_bakumpai', 'Bakumpai', -2.9350, 114.7750, 'mulus', 'Bahalayung|Balukung|Banitan|Batik|Benua Anyar|Lepasan|Murung Raya|Palingkau|Sungai Lirik'],
      ['btk_kuripan', 'Kuripan', -2.6550, 114.8150, 'tanah', 'Asia Baru|Balai|Jambu|Jambu Baru|Jarenang|Kabuau|Kuripan|Rimbun Tulang|Tabatan|Tabatan Baru'],
      ['btk_jejangkit', 'Jejangkit', -3.1550, 114.7450, 'mulus', 'Bahandang|Cahaya Baru|Jejangkit Barat|Jejangkit Muara|Jejangkit Pasar|Jejangkit Timur|Sampurna'],
      ['btk_rbadauh', 'Rantau Badauh', -3.0550, 114.7150, 'mulus', 'Danda Jaya|Pindahan Baru|Simpang Arja|Sinar Baru|Sungai Bamban|Sungai Gampa|Sungai Gampa Asahi|Sungai Pantai|Sungai Sahurai'],
      ['btk_mekarsari', 'Mekarsari', -3.2750, 114.4450, 'bergelombang', 'Indah Sari|Jelapat II|Karang Mekar|Mekarsari|Tamban Raya|Tamban Raya Baru|Tinggiran Baru|Tinggiran Darat|Tinggiran Tengah'],
      ['btk_tamban', 'Tamban', -3.3350, 114.5150, 'mulus', 'Damsari|Jelapat Baru|Jelapat I|Koanda|Purwosari Baru|Purwosari I|Purwosari II|Sekata Baru|Sidorejo|Tamban Bangun|Tamban Bangun Baru|Tamban Kecil|Tamban Muara|Tamban Muara Baru|Tamban Sari Baru|Tinggiran II Luar'],
      ['btk_tabunganen', 'Tabunganen', -3.4450, 114.4950, 'pesisir', 'Beringin Kencana|Karya Baru|Kuala Lupak|Sungai Jingah Besar|Sungai Telan Besar|Sungai Telan Kecil|Sungai Telan Muara|Sungai Teras Dalam|Sungai Teras Luar|Tabunganen Kecil|Tabunganen Muara|Tabunganen Pemurus|Tabunganen Tengah|Tanggul Rejo']
    ]),
    /* 5. KAB. TANAH LAUT (Pelaihari) — 11 kecamatan · 135 desa/kelurahan */
    tanahlaut: bangun(P, 'Kab. Tanah Laut (Pelaihari)', [
      ['tla_pelaihari', 'Pelaihari', -3.7985, 114.7735, 'kota', 'Ambungan|Angsau|Atu-Atu|Bumi Jaya|Guntung Besar|Kampung Baru|Karang Taruna|Pabahanan|Panggung|Panggung Baru|Panjaratan|Pelaihari|Pemuda|Sarang Halang|Sumber Mulia|Sungai Riam|Tampang|Telaga|Tungkaran|Ujung Batu'],
      ['tla_batiati', 'Bati-Bati', -3.6280, 114.7080, 'mulus', 'Banyu Irang|Bati-Bati|Bentok Darat|Bentok Kampung|Benua Raya|Kait-Kait|Kait-Kait Baru|Liang Anggang|Nusa Indah|Padang|Pandahan|Sambangan|Ujung|Ujung Baru'],
      ['tla_tambangulang', 'Tambang Ulang', -3.6950, 114.7450, 'mulus', 'Bingkulu|Gunung Raja|Kayu Habang|Martadah|Martadah Baru|Pulau Sari|Sungai Jelai|Sungai Pinang|Tambang Ulang'],
      ['tla_tanahlaut', 'Bumi Makmur', -3.5750, 114.6150, 'pesisir', 'Bumi Harapan|Handil Babirik|Handil Birayang Atas|Handil Birayang Bawah|Handil Gayam|Handil Labuan Amas|Handil Maluka|Handil Suruk|Kurau Utara|Pantai Harapan|Sungai Rasau'],
      ['tla_jorong', 'Jorong', -3.9550, 115.0250, 'mulus', 'Alur|Asam Jaya|Asam-Asam|Asri Mulya|Batalang|Jorong|Karang Rejo|Muara Asam-Asam|Sabuhur|Simpang Empat Sungai Baru|Swarangan'],
      ['tla_kurau', 'Kurau', -3.6550, 114.5850, 'pesisir', 'Bawah Layung|Handil Negara|Kali Besar|Kurau|Maluka Baulin|Padang Luas|Pantai Linuh|Raden|Sarikandi|Sungai Bakau|Tambak Karya|Tambak Sarinah'],
      ['tla_bajuin', 'Bajuin', -3.7750, 114.8750, 'bergelombang', 'Bajuin|Galam|Ketapang|Kunyit|Pamalongan|Sungai Bakar|Tanjung|Tebing Siring|Tirta Jaya'],
      ['tla_panyipatan', 'Panyipatan', -4.0250, 114.7150, 'pesisir', 'Batakan|Batu Mulya|Batu Tungku|Bumi Asih|Kandangan Baru|Kandangan Lama|Kuringkit|Panyipatan|Suka Ramah|Tanjung Dewa'],
      ['tla_takisung', 'Takisung', -3.8650, 114.6250, 'pesisir', 'Batilai|Benua Lawas|Benua Tengah|Gunung Makmur|Kuala Tambangan|Pagatan Besar|Ranggang|Ranggang Dalam|Sumber Makmur|Tabanio|Takisung|Telaga Langsat'],
      ['tla_bampar', 'Batu Ampar', -3.8350, 114.9650, 'bergelombang', 'Ambawang|Batu Ampar|Bluru|Damar Lima|Damit|Damit Hulu|Durian Bungkuk|Gunung Mas|Gunung Melati|Jilatan|Jilatan Alur|Pantai Linuh|Tajau Mulya|Tajau Pecah'],
      ['tla_kintap', 'Kintap', -3.8850, 115.2750, 'mulus', 'Bukit Mulia|Kebun Raya|Kintap|Kintap Kecil|Kintapura|Mekar Sari|Muara Kintap|Pandan Sari|Pasir Putih|Riam Adungan|Salaman|Sebamban Baru|Sumber Jaya|Sungai Cuka']
    ]),
    /* 6. KAB. TAPIN (Rantau) — 12 kecamatan · 135 desa/kelurahan */
    tapin: bangun(P, 'Kab. Tapin (Rantau)', [
      ['tpn_utara', 'Tapin Utara', -2.9380, 115.1450, 'kota', 'Antasan Hilir|Badaun|Banua Halat Kanan|Banua Halat Kiri|Banua Hanyar|Banua Hanyar Hulu|Jingah Babaris|Kakaran|Keramat|Kupang|Labung|Lumbu Raya|Perintis Raya|Rangda Malingkung|Rantau Kanan|Rantau Kiwa'],
      ['tpn_tengah', 'Tapin Tengah', -2.9350, 115.0250, 'mulus', 'Andhika|Batang Lantik|Hiyung|Kepayang|Labung|Mandurian|Mandurian Hilir|Pandahan|Pandulangan|Papagan Makmur|Pematang Karangan|Pematang Karangan Hilir|Pematang Karangan Hulu|Serawi|Suka Ramai|Sungai Bahalang|Tirta Jaya'],
      ['tpn_selatan', 'Tapin Selatan', -3.0550, 115.1150, 'mulus', 'Cempaka|Harapan Masa|Hatiwin|Lawahan|Rumintin|Sawaja|Suato Tatakan|Tambarangan|Tandui|Tatakan|Timbaan'],
      ['tpn_bakarangan', 'Bakarangan', -2.8750, 115.1250, 'mulus', 'Bakarangan|Bundung|Gadung|Gadung Karamat|Ketapang|Masta|Parigi|Parigi Kecil|Paul|Tangkawang|Tangkawang Baru|Waringin'],
      ['tpn_binuang', 'Binuang', -3.1450, 115.0850, 'mulus', 'A. Yani Pura|Binuang|Gunung Batu|Karang Putih|Mekar Sari|Padang Sari|Pualam Sari|Pulau Pinang|Pulau Pinang Utara|Raya Belanti|Tungkap'],
      ['tpn_bungur', 'Bungur', -2.9950, 115.1750, 'mulus', 'Banua Padang|Banua Padang Hilir|Bungur|Bungur Baru|Hangui|Kalumpang|Linuh|Paring Guling|Purut|Rantau Bujur|Shabah|Timbung'],
      ['tpn_lokpaikat', 'Lokpaikat', -2.9450, 115.1950, 'mulus', 'Ayunan Papan|Bataratat|Binderang|Bitahan|Bitahan Baru|Budi Mulya|Lokpaikat|Parandakan|Puncak Harapan'],
      ['tpn_clutara', 'Candi Laras Utara', -2.7650, 114.9650, 'tanah', 'Batalas|Buas-Buas|Buas-Buas Hilir|Kaladan|Margasari Hilir|Pariok|Rawana|Rawana Hulu|Sawaja|Sungai Puting|Sungai Salai|Sungai Salai Hilir|Teluk Haur'],
      ['tpn_clselatan', 'Candi Laras Selatan', -2.8550, 115.0150, 'mulus', 'Baringin A|Baringin B|Baulin|Candi Laras|Marampiau|Marampiau Hilir|Margasari Hulu|Pabaungan Hilir|Pabaungan Hulu|Pabaungan Pantai|Sungai Rutas|Sungai Rutas Hulu'],
      ['tpn_hatungun', 'Hatungun', -3.1750, 115.1750, 'bergelombang', 'Asam Randah|Bagak|Batu Hapu|Burakai|Hatungun|Kambang Kuning|Matang Batas|Tarungin'],
      ['tpn_piani', 'Piani', -2.9550, 115.2950, 'perbukitan', 'Balawaian|Baramban|Batu Ampar|Batung|Buniin Jaya|Harakit|Miawa|Pipitak Jaya'],
      ['tpn_salam', 'Salam Babaris', -3.0650, 115.2050, 'mulus', 'Kambang Habang Baru|Kambang Habang Lama|Pantai Cabe|Salam Babaris|Suato Baru|Suato Lama']
    ]),
    /* 7. KAB. HULU SUNGAI SELATAN (Kandangan) — 11 kecamatan · 148 desa/kelurahan */
    hss: bangun(P, 'Kab. Hulu Sungai Selatan (Kandangan)', [
      ['hss_kandangan', 'Kandangan', -2.7755, 115.2655, 'kota', 'Amawang Kanan|Amawang Kiri|Amawang Kiri Muka|Baluti|Bangkau|Bariang|Gambah Dalam|Gambah Dalam Barat|Gambah Luar|Gambah Luar Muka|Jambu Hilir|Kandangan Barat|Kandangan Kota|Kandangan Utara|Kupang|Lungau|Sungai Kupang|Sungai Paring|Tibung Raya'],
      ['hss_simpur', 'Simpur', -2.7150, 115.2250, 'mulus', 'Amparaya|Garunggang|Kapuh|Panjampang Bahagia|Pantai Ulin|Simpur|Tebing Tinggi|Ulin|Wasah Hilir|Wasah Hulu|Wasah Tengah'],
      ['hss_angkinang', 'Angkinang', -2.7150, 115.2750, 'mulus', 'Angkinang|Angkinang Selatan|Bakarung|Bamban|Bamban Selatan|Bamban Utara|Kayu Abang|Taniran Kubah|Taniran Selatan|Tawia|Telaga Sili-Sili'],
      ['hss_sraya', 'Sungai Raya', -2.8150, 115.2350, 'mulus', 'Asam|Baru|Batang Kulur Kanan|Batang Kulur Kiri|Batang Kulur Tengah|Bumi Berkat|Hamalau|Hariti|Ida Manggala|Karang Jawa|Karang Jawa Muka|Paring Agung|Sarang Halang|Sungai Kali|Sungai Raya Selatan|Sungai Raya Utara|Tamiyang|Tanah Bangkang'],
      ['hss_dutara', 'Daha Utara', -2.5950, 115.1150, 'mulus', 'Baruh Kembang|Belah Paikat|Hakaur|Hamayung|Hamayung Utara|Mandala Murung Mesjid|Murung Raya|Paharangan|Pakan Dalam|Pakapuran Kecil|Pandak Daun|Panggandingan|Paramaian|Pasungkan|Sungai Garuda|Sungai Mandala|Taluk Haur|Taluk Labak|Tambak Bitin'],
      ['hss_dselatan', 'Daha Selatan', -2.6550, 115.1250, 'mulus', 'Banjar Baru|Banua Hanyar|Baruh Jaya|Bayanan|Habirau|Habirau Tengah|Muning Baru|Muning Dalam|Muning Tengah|Pandan Sari|Pandanu|Parigi|Samuda|Sungai Pinang|Tambangan|Tumbukan Banyu'],
      ['hss_dbarat', 'Daha Barat', -2.6650, 115.0450, 'tanah', 'Badaun|Bajayau|Bajayau Lama|Bajayau Tengah|Baru|Siang Gantung|Tanjung Selor'],
      ['hss_kalumpang', 'Kalumpang', -2.7350, 115.1750, 'mulus', 'Bago Tanggul|Balanti|Balimau|Kalumpang|Karang Bulan|Karang Paci|Sirih|Sirih Hulu|Tambingkar'],
      ['hss_telaga', 'Telaga Langsat', -2.7350, 115.3350, 'bergelombang', 'Ambutun|Gumbil|Hamak|Hamak Timur|Hamak Utara|Lok Binuang|Longawang|Mandala|Pakuan Timur|Pandulangan|Telaga Langsat'],
      ['hss_padang', 'Padang Batung', -2.7850, 115.3250, 'bergelombang', 'Batu Bini|Batu Laki|Durian Rabung|Jambu Hulu|Jelatang|Jembatan Merah|Kaliring|Karang Bulan|Karang Jawa|Madang|Malilingin|Malutu|Mawangi|Padang Batung|Pahampangan|Pandan Sari|Tabihi'],
      ['hss_loksado', 'Loksado', -2.7950, 115.4950, 'perbukitan', 'Halunuk|Haratai|Hulu Banyu|Kamawakan|Loksado|Lumpangi|Malinau|Muara Ulang|Panggungan|Tumingki|Ulang']
    ]),
    /* 8. KAB. HULU SUNGAI TENGAH (Barabai) — 11 kecamatan · 169 desa/kelurahan */
    hst: bangun(P, 'Kab. Hulu Sungai Tengah (Barabai)', [
      ['hst_barabai', 'Barabai', -2.5835, 115.3835, 'kota', 'Ayuang|Babai|Bakapas|Banua Binjai|Banua Budi|Banua Jingah|Barabai Barat|Barabai Darat|Barabai Selatan|Barabai Timur|Barabai Utara|Benawa Tengah|Bukat|Gambah|Kayu Bawang|Mandingin|Mandungin|Pajukungan'],
      ['hst_pandawan', 'Pandawan', -2.5450, 115.3250, 'mulus', 'Banua Asam|Banua Batung|Banua Hanyar|Banua Supanggal|Buluan|Hilang|Hilir Banua|Jaranih|Jatuh|Kambat Selatan|Kambat Utara|Kayu Rabah|Mahang Matang Landung|Mahang Putat|Mahang Sungai Hanyar|Masiraan|Matang Ginalon|Palajau|Pandawan|Setiap|Walangku'],
      ['hst_bas', 'Batang Alai Selatan', -2.5750, 115.4450, 'mulus', 'Anduhum|Banua Rantau|Birayang|Birayang Surapati|Birayang Timur|Cukan Lipai|Kapar|Kapuh|Labuhan|Limbar|Lok Besar|Lunjuk|Mahela|Paya Besar|Rangas|Tanah Habang|Tembok Bahalang|Wawai|Wawai Gardu'],
      ['hst_bau', 'Batang Alai Utara', -2.4950, 115.4450, 'mulus', 'Awang|Awang Baru|Dangu|Hapingin|Haur Gading|Ilung|Ilung Pasar Lama|Ilung Tengah|Labung Anak|Maringgit|Muara Rintis|Sumanggi|Sumanggi Seberang|Telang'],
      ['hst_bat', 'Batang Alai Timur', -2.5350, 115.5650, 'perbukitan', 'Aing Bantai|Atiran|Batu Perahu|Batu Tangga|Datar Batung|Hinas Kiri|Juhu|Muara Hungi|Nateh|Pembakulan|Tandilang'],
      ['hst_las', 'Labuan Amas Selatan', -2.6350, 115.2950, 'mulus', 'Bangkal|Banua Kepayang|Batang Bahalang|Durian Gantang|Guha|Jamil|Mahang Baru|Mundar|Murung Taal|Panggang Marak|Pantai Hambawang Barat|Pantai Hambawang Timur|Sungai Jaranih|Sungai Rangas|Taal|Tabudarat Hilir|Tabudarat Hulu|Tarang'],
      ['hst_lau', 'Labuan Amas Utara', -2.5550, 115.2450, 'mulus', 'Banua Kupang|Binjai Pemangkih|Binjai Pirua|Kadundung|Kasau|Mantaas|Pahalatan|Parumahan|Pemangkih|Pemangkih Seberang|Rantau Bujur|Rantau Keminting|Samhurang|Sungai Buluh|Tabat|Tungkup'],
      ['hst_haruyan', 'Haruyan', -2.6750, 115.3450, 'mulus', 'Andang|Barikin|Batu Panggung|Hapulang|Haruyan|Haruyan Seberang|Lok Buntar|Mangunan|Pandanu|Panggung|Pengambau Hilir Dalam|Pengambau Hilir Luar|Pengambau Hulu|Sungai Harang|Tabat Padang|Teluk Mesjid'],
      ['hst_batubenawa', 'Batu Benawa', -2.6350, 115.4250, 'bergelombang', 'Aluan|Aluan Besar|Aluan Mati|Aluan Sumur|Bakapas|Baru|Haliau|Kahakan|Kalibaru|Layuh|Murung A|Pagat|Pantai Batung|Paya'],
      ['hst_limpasu', 'Limpasu', -2.4750, 115.4850, 'bergelombang', 'Abung|Abung Surapati|Hawanga|Kabang|Karau|Karatungan|Limpasu|Pau|Tapuk'],
      ['hst_hantakan', 'Hantakan', -2.6350, 115.4750, 'perbukitan', 'Alat|Batu Tunggal|Bulayak|Datar Ajab|Hantakan|Haruyan Dayak|Hinas Kanan|Kindingan|Murung B|Pasting|Patikalain|Tilahan']
    ]),
    /* 9. KAB. HULU SUNGAI UTARA (Amuntai) — 10 kecamatan · 219 desa/kelurahan */
    hsu: bangun(P, 'Kab. Hulu Sungai Utara (Amuntai)', [
      ['hsu_atengah', 'Amuntai Tengah', -2.4185, 115.2485, 'kota', 'Antasari|Danau Caramin|Datu Kuning|Harus|Harusan|Hulu Pasar|Kandang Halang|Kebun Sari|Kembang Kuning|Kota Raden|Kota Raden Hulu|Mawar Sari|Muara Tapus|Murung Sari|Palampitan|Palampitan Hulu|Paliwara|Pasar Senin|Pinangkara|Rantawan|Sungai Baring|Sungai Karias|Sungai Malang|Tambalangan|Tangga Ulin|Tangga Ulin Hulu|Tapus|Tigarun|Tuhuran'],
      ['hsu_autara', 'Amuntai Utara', -2.3650, 115.2650, 'mulus', 'Air Tawar|Cakru|Guntung|Kamayahan|Kuangan|Muara Baruh|Murung Karangan|Padang Basar|Padang Basar Hilir|Padang Luar|Pakacangan|Pakapuran|Pamintangan|Panangian|Panangkalaan|Panangkalaan Hulu|Panyaungan|Pimping|Sungai Turak|Sungai Turak Dalam|Tabalong Mati|Tabing Liring|Tayur|Telaga Bamban|Teluk Daun|Teluk Limbung'],
      ['hsu_aselatan', 'Amuntai Selatan', -2.4750, 115.2550, 'mulus', 'Bajawit|Banyu Hirang|Cangkering|Cempaka|Harusan Telaga|Ilir Mesjid|Jarangkau|Jumba|Kayakah|Keramat|Kota Raja|Kutai Kecil|Mamar|Murung Panggang|Murung Sari|Padang Darat|Padang Tanggul|Panyiuran|Pulau Tambak|Rukam Hilir|Rukam Hulu|Simpang Tiga|Telaga Hanyar|Telaga Sari|Telaga Silaba|Teluk Baru|Teluk Paring|Teluk Sari|Ujung Murung'],
      ['hsu_babirik', 'Babirik', -2.5350, 115.1350, 'mulus', 'Babirik Hilir|Babirik Hulu|Hambuku Baru|Hambuku Hilir|Hambuku Lima|Kalumpang Dalam|Kalumpang Luar|Murung Kupang|Murung Panti Hilir|Murung Panti Hulu|Pajukungan Hilir|Pajukungan Hulu|Parupukan|Sungai Dalam|Sungai Durait Hilir|Sungai Durait Hulu|Sungai Durait Tengah|Sungai Janjam|Sungai Luang Hilir|Sungai Luang Hulu|Sungai Nyiur|Sungai Papuyu|Teluk Limbung'],
      ['hsu_stabukan', 'Sungai Tabukan', -2.5150, 115.2250, 'mulus', 'Banua Hanyar|Galagah|Galagah Hulu|Gampa Raya|Hilir Mesjid|Nelayan|Pasar Sabtu|Pematang Benteng|Pematang Benteng Hilir|Rantau Bujur Darat|Rantau Bujur Hilir|Rantau Bujur Hulu|Rantau Bujur Tengah|Sungai Haji|Sungai Tabukan|Tambalang Raya|Teluk Cati'],
      ['hsu_spandan', 'Sungai Pandan', -2.4850, 115.1950, 'mulus', 'Banyu Tajun Dalam|Banyu Tajun Hilir|Banyu Tajun Hulu|Banyu Tajun Pangkalan|Bararawa|Hambuku Hulu|Hambuku Pasar|Hambuku Raya|Hambuku Tengah|Jalan Lurus|Murung Asam|Padang Bangkal|Pandulangan|Pangkalan Sari|Pondok Babaris|Putat Atas|Rantau Karau Hilir|Rantau Karau Hulu|Rantau Karau Raya|Rantau Karau Tengah|Sungai Kuini|Sungai Pinang|Sungai Sandung|Tambalangan|Tambalangan Kecil|Tambalangan Tengah|Tatah Laban|Teluk Mesjid|Teluk Sinar'],
      ['hsu_banjang', 'Banjang', -2.4250, 115.3250, 'mulus', 'Banjang|Baruh Tabing|Beringin|Danau Terati|Garunggang|Kalintamui|Kaludan Besar|Kaludan Kecil|Karias Dalam|Lok Bangkai|Murung Padang|Palanjungan Sari|Pandulangan|Patarikan|Pawaringan|Pulau Damar|Rantau Bujur|Sungai Bahadangan|Teluk Buluh|Teluk Sarikat'],
      ['hsu_haurgading', 'Haur Gading', -2.4450, 115.1750, 'mulus', 'Bayur|Haur Gading|Jingah Bujur|Keramat|Lok Soga|Loksuga|Palimbang|Palimbang Gusti|Palimbangsari|Panawakan|Pihaung|Polantani|Sungai Binuang|Sungai Limas|Tambak Sari Panji|Tangkawang|Teluk Haur|Tuwung'],
      ['hsu_dpanggang', 'Danau Panggang', -2.4550, 115.0550, 'tanah', 'Baru|Bitin|Danau Panggang|Darussalam|Longkong|Manarap|Manarap Hulu|Palukahan|Pandamaan|Pararain|Rintisan|Sarang Burung|Sungai Namang|Sungai Panangah|Telaga Mas|Teluk Mesjid'],
      ['hsu_paminggir', 'Paminggir', -2.4850, 114.9550, 'tanah', 'Ambahai|Bararawa|Pal Batu|Paminggir|Paminggir Seberang|Sapala|Tampakang']
    ]),
    /* 10. KAB. BALANGAN (Paringin) — 8 kecamatan · 157 desa/kelurahan */
    balangan: bangun(P, 'Kab. Balangan (Paringin)', [
      ['blg_paringin', 'Paringin', -2.3365, 115.4625, 'kota', 'Babaluh|Balang|Batu Piring|Dahai|Hujan Mas|Kalahiang|Lamida Bawah|Lasung Batu|Layap|Lok Batung|Mangkayahu|Murung Ilung|Paran|Paringin Kota|Paringin Timur|Sungai Katapi'],
      ['blg_pselatan', 'Paringin Selatan', -2.3750, 115.4550, 'mulus', 'Baruh Panyambaran|Batu Merah|Binjai|Bungai|Galumbang|Halubau|Halubau Utara|Inan|Lingsir|Maradap|Murung Abuin|Murung Jambu|Panggung|Tarangan|Telaga Purun|Timbun Tulang'],
      ['blg_lampihong', 'Lampihong', -2.3550, 115.3550, 'mulus', 'Batu Merah|Hiliparak|Jimamun|Jungkal|Kandang Jaya|Karuh|Kupang|Kusambi Hilir|Kusambi Hulu|Lajar|Lampihong Kanan|Lampihong Kiri|Lampihong Selatan|Lok Hamawang|Lok Panginangan|Matang Hanau|Matang Lurus|Mundang|Panimba|Pupuyuan|Simpang Tiga|Sungai Awang|Sungai Tabuk|Tampakan|Tanah Habang Kanan|Tanah Habang Kiri|Teluk Karya'],
      ['blg_juai', 'Juai', -2.2850, 115.5450, 'bergelombang', 'Bata|Buntu|Buntu Karau|Galumbang|Gulinggang|Hamparaya|Hukai|Juai|Lalai|Mihu|Muara Ninian|Mungkur Uyam|Pamurus|Panimba|Sirap|Sumber Rejeki|Sungai Batung|Tawahan|Teluk Bayur|Tigaran|Wonorejo'],
      ['blg_halong', 'Halong', -2.2450, 115.6550, 'perbukitan', 'Aniungan|Bangkal|Bangkalan|Baruh Panyambaran|Binjai Punggal|Binuang Santang|Buntu Pilanduk|Gunung Riut|Halong|Hauwai|Kapul|Karya|Liyu|Mahuang|Mantuyan|Marajai|Mauya|Padang Raya|Puyun|Sumber Agung|Suryatama|Tabuan|Tampan|Uren'],
      ['blg_awayan', 'Awayan', -2.3950, 115.5250, 'bergelombang', 'Ambakiang|Awayan|Awayan Hilir|Badalungga|Badalungga Hilir|Baramban|Baru|Bihara|Bihara Hilir|Kedondong|Merah|Muara Jaya|Nungka|Pematang|Piyait|Pudak|Pulantan|Putat Basiun|Sikontan|Sungai Pumpung|Tangalin|Tundakan|Tundi'],
      ['blg_batumandi', 'Batumandi', -2.4250, 115.4250, 'mulus', 'Bakung|Banua Hanyar|Batumandi|Bungur|Guha|Gunung Manau|Hampa Raya|Karuh|Kasai|Lok Batu|Mampari|Mantimin|Munjung|Pelajau|Riwa|Tariwin|Teluk Mesjid|Timbun Tulang'],
      ['blg_tebing', 'Tebing Tinggi', -2.4150, 115.5950, 'perbukitan', 'Ajung|Auh|Dayak Pitap|Gunung Batu|Juuh|Kambiyain|Langkap|Mayanau|Simpang Bumbuan|Simpang Nadong|Sungsum|Tebing Tinggi']
    ]),
    /* 11. KAB. TABALONG (Tanjung) — 12 kecamatan · 131 desa/kelurahan */
    tabalong: bangun(P, 'Kab. Tabalong (Tanjung)', [
      ['tbl_tanjung', 'Tanjung', -2.1655, 115.3885, 'kota', 'Agung|Banyu Tajun|Garunggung|Hikun|Jangkung|Juai|Kambitin|Kambitin Raya|Kitang|Mahe Seberang|Pamarangan Kiwa|Puain Kiwa|Sungai Pimping|Tanjung|Wayau'],
      ['tbl_murungpudak', 'Murung Pudak', -2.1750, 115.4250, 'kota', 'Belimbing|Belimbing Raya|Kapar|Kasiau|Kasiau Raya|Maburai|Mabuun|Masukau|Pembataan|Sulingan'],
      ['tbl_haruai', 'Haruai', -2.0750, 115.4850, 'bergelombang', 'Bongkang|Catur Karya|Halong|Hayup|Kembang Kuning|Lokbatu|Mahe Pasar|Marindi|Nawin|Seradang|Suput|Suriyan|Wirang'],
      ['tbl_upau', 'Upau', -2.1450, 115.5650, 'bergelombang', 'Bilas|Kaong|Kinarum|Masingai I|Masingai II|Pangelak'],
      ['tbl_muarauya', 'Muara Uya', -1.9250, 115.5950, 'perbukitan', 'Binjai|Kampung Baru|Kupang Nunding|Lumbang|Mangkupum|Muara Uya|Palapi|Pasar Batu|Ribang|Salikung|Santun|Simpung Layung|Sungai Kumap|Uwie'],
      ['tbl_jaro', 'Jaro', -1.8050, 115.6550, 'perbukitan', 'Garagata|Jaro|Lano|Muang|Nalui|Namun|Purui|Solan|Teratau'],
      ['tbl_kelua', 'Kelua', -2.2750, 115.2750, 'mulus', 'Ampukung|Bahungin|Binturu|Karangan Putih|Masih|Masintan|Paliat|Pasar Panas|Pudak Setegal|Pulau|Takulat|Telaga Itar'],
      ['tbl_pugaan', 'Pugaan', -2.3250, 115.2950, 'mulus', 'Halangan|Jirak|Pampanan|Pugaan|Sungai Rukam I|Sungai Rukam II|Tamunti'],
      ['tbl_tanta', 'Tanta', -2.2150, 115.4550, 'mulus', 'Barimbun|Lukbayur|Mangkusip|Murung Baru|Padang Panjang|Padangan|Pamarangan Kanan|Puain Kanan|Pulau KuU|Tamiyang|Tanta|Tanta Hulu|Walangkir|Warukin'],
      ['tbl_muaraharus', 'Muara Harus', -2.2450, 115.3250, 'mulus', 'Harus|Manduin|Mantuil|Murung Karangan|Padangin|Tantaringin|Tantaringin Timur'],
      ['tbl_bintangara', 'Bintang Ara', -1.9450, 115.4350, 'perbukitan', 'Argo Mulyo|Bintang Ara|Bumi Makmur|Burum|Dambung Raya|Hegarmanah|Panaan|Uwie|Waling'],
      ['tbl_banualawas', 'Banua Lawas', -2.3150, 115.2250, 'mulus', 'Bangkiling|Bangkiling Raya|Banua Lawas|Banua Rantau|Batang Banyu|Bungin|Habau|Habau Hulu|Hapalah|Hariang|Pematang|Purai|Sungai Anyar|Sungai Durian|Talan']
    ]),
    /* 12. KAB. TANAH BUMBU (Batulicin) — 12 kecamatan · 157 desa/kelurahan */
    tanahbumbu: bangun(P, 'Kab. Tanah Bumbu (Batulicin)', [
      ['tbb_batulicin', 'Batulicin', -3.4555, 116.0025, 'kota', 'Batulicin|Danau Indah|Gunung Tinggi|Kersik Putih|Kusambi|Maju Bersama|Maju Makmur|Polewali Marajae|Segumbang|Sukamaju'],
      ['tbb_simpang4', 'Simpang Empat', -3.4350, 115.9850, 'kota', 'Barokah|Batu Ampar|Bersujud|Gunung Antasari|Gunung Besar|Kampung Baru|Mekar Sari|Pulau Panjang|Sari Gadung|Sejahtera|Sungai Dua|Tungkaran Pangeran'],
      ['tbb_ksnhilir', 'Kusan Hilir', -3.5750, 115.9250, 'pesisir', 'Barugelang|Batuah|Beringin|Betung|Gusunge|Juku Eja|Kampung Baru|Kota Pagatan|Muara Pagatan|Muara Pagatan Tengah|Mudalang|Pagaruyung|Pasar Baru|Pejala|Penyolongan|Pulau Salak|Pulau Satu|Rantau Panjang Hilir|Rantau Panjang Hulu|Sungai Lembu|Tanette|Wirittasi'],
      ['tbb_angsana', 'Angsana', -3.7250, 115.5850, 'mulus', 'Angsana|Banjar Sari|Bayansari|Bumi Berkah|Bunati|Karang Indah|Makmur|Mekar Jaya|Purwodadi'],
      ['tbb_satui', 'Satui', -3.7750, 115.4350, 'mulus', 'Al-Kautsar|Jombang|Makmur Mulia|Muara Satui|Pandamaran Jaya|Satui Barat|Satui Timur|Sejahtera Mulia|Sekapuk|Setarap|Sinar Bulan|Sumber Arum|Sumber Makmur|Sungai Cuka|Sungai Danau|Tegal Sari|Wonorejo'],
      ['tbb_kuranji', 'Kuranji', -3.5550, 115.6350, 'bergelombang', 'Giri Mulya|Indraloka Jaya|Karang Intan|Kuranji|Mustika|Ringkit|Waringin Tunggal'],
      ['tbb_karangbintang', 'Karang Bintang', -3.4450, 115.8650, 'mulus', 'Batu Licin Irigasi|Karang Bintang|Karang Rejo|Madu Retno|Maju Sejahtera|Manunggal|Pandan Sari|Pematang Ulin|Rejo Winangun|Sela Selilau|Sumber Wangi'],
      ['tbb_sloban', 'Sungai Loban', -3.6850, 115.7450, 'mulus', 'Batu Meranti|Biduri Bersujud|Damar Indah|Dwi Marga Utama|Kerta Buwana|Marga Mulya|Sari Mulya|Sari Utama|Sebamban Baru|Sebamban Lama|Sumber Makmur|Sumber Sari|Sungai Dua Laut|Sungai Loban|Tri Martani|Tri Mulya|Wanasari'],
      ['tbb_tkepayang', 'Teluk Kepayang', -3.3950, 115.6550, 'perbukitan', 'Batu Bulan|Dadap Kusan Raya|Darasan Binjai|Guntung|Hati-If|Mangkukus|Tamunih|Tapus|Teluk Kepayang|Tibarau Panjang'],
      ['tbb_ksntengah', 'Kusan Tengah', -3.6050, 115.8450, 'pesisir', 'Api-Api|Batarang|Karya Bakti|Manurung|Mekar Jaya|Pakatellu|Pulau Tanjung|Salimuran|Saring Sungai Binjai|Saring Sungai Bubu|Satiung|Sepunggur|Serdangan'],
      ['tbb_ksnhulu', 'Kusan Hulu', -3.4550, 115.7250, 'bergelombang', 'Anjir Baru|Bakarangan|Binawara|Harapan Jaya|Karang Mulya|Karang Sari|Lasung|Manuntung|Pacakan|Sungai Rukam|Wonorejo'],
      ['tbb_mantewe', 'Mantewe', -3.3250, 115.7850, 'perbukitan', 'Bulu Rejo|Dukuh Rejo|Emil Baru|Gunung Raya|Karya Bakti|Maju Mulyo|Mantewe|Rejosari|Sari Mulya|Sepakat|Sidomulyo|Suka Damai']
    ]),
    /* 13. KAB. KOTABARU (Pulau Laut) — 22 kecamatan · 202 desa/kelurahan */
    kotabaru: bangun(P, 'Kab. Kotabaru (Pulau Laut)', [
      ['ktb_plutara', 'Pulau Laut Utara', -3.2385, 116.2255, 'kota', 'Baharu Selatan|Batuah|Dirgahayu|Gunung Sari|Gunung Ulin|Kotabaru Hilir|Kotabaru Hulu|Kotabaru Tengah|Megasari|Rampa|Sebatung|Segumbang|Semayap|Stagen|Sungai Taib|Tirawan'],
      ['ktb_plselatan', 'Pulau Laut Selatan', -3.8850, 116.1750, 'pesisir', 'Alle-Alle|Labuan Mas|Sungai Bahim|Sungai Bulan|Tanjung Seloka|Tanjung Seloka Utara|Tanjung Serudung|Teluk Sirih'],
      ['ktb_pltengah', 'Pulau Laut Tengah', -3.4850, 116.1250, 'pesisir', 'Mekar Pura|Pantai Baru|Salino|Selaru|Semisir|Sungai Kupang|Sungai Pasir|Tanjung Serdang'],
      ['ktb_pltimur', 'Pulau Laut Timur', -3.4350, 116.2250, 'pesisir', 'Batu Tunau|Bekambit|Bekambit Asri|Berangas|Betung|Karang Sari Indah|Kulipak|Langkang Baru|Langkang Lama|Sejakah|Sungai Limau|Tanjung Pengharapan|Teluk Gosong|Teluk Mesjid'],
      ['ktb_plbarat', 'Pulau Laut Barat', -3.7250, 116.0550, 'pesisir', 'Bandar Raya|Gemuruh|Lontar Selatan|Lontar Timur|Lontar Utara|Sebanti|Semaras|Sepagar|Subur Makmur|Sumber Sari|Tapian Balai'],
      ['ktb_pltanjung', 'Pulau Laut Tanjung Selayar', -3.9550, 116.0350, 'pesisir', 'Bandar Raya|Bangun Rejo|Gosong Panjang|Kampung Baru|Tanjung Kunyit|Tanjung Pelayar|Tanjung Sungkai|Tanjung Tengah|Tatah Mekar|Teluk Tamiang'],
      ['ktb_plsigam', 'Pulau Laut Sigam', -3.2750, 116.2450, 'pesisir', 'Baharu Utara|Batuah|Gedambaan|Hilir Muara|Kotabaru Tengah|Sarang Tiung|Sari Gadung|Sebelimbingan|Sigam|Tiram|Tirawan'],
      ['ktb_plkepulauan', 'Pulau Laut Kepulauan', -3.8450, 116.2650, 'pesisir', 'Kerayaan Utara|Oka-Oka|Pulau Kerasian|Pulau Kerayaan|Pulau Kerumputan|Tanjung Lalak Selatan|Tanjung Lalak Utara|Teluk Aru|Teluk Kemuning'],
      ['ktb_sebuku', 'Pulau Sebuku', -3.4650, 116.3850, 'pesisir', 'Belambus|Kanibungan|Mandala|Rampa|Sarang Tiung|Sekapung|Sungai Bali|Ujung'],
      ['ktb_sembilan', 'Pulau Sembilan', -4.3850, 116.1250, 'pesisir', 'Labuan Barat|Marabatuan|Tanjung Nyiur|Teluk Sungai|Tengah'],
      ['ktb_klmphilir', 'Kelumpang Hilir', -3.2150, 116.0450, 'mulus', 'Langadai|Mandala|Pelajau Baru|Pulau Panci|Sahapi|Serongga|Tarjun|Tegalrejo|Telaga Sari'],
      ['ktb_klmptengah', 'Kelumpang Tengah', -2.9350, 116.1650, 'pesisir', 'Geronggang|Pudi|Pudi Seberang|Sang-Sang|Sebuli|Sembilang|Senakin|Senakin Seberang|Sungai Pinang|Sungai Punggawa|Tamiang Bakung|Tanjung Batu|Tebing Tinggi'],
      ['ktb_klmpselatan', 'Kelumpang Selatan', -3.1250, 116.1350, 'pesisir', 'Bumi Asih|Pantai|Pantai Baru|Pembelacanan|Sangking Baru|Suka Maju|Sungai Kupang Jaya|Sungai Nipah|Tanjung Pangga'],
      ['ktb_klmputara', 'Kelumpang Utara', -2.7650, 116.1850, 'pesisir', 'Mangga|Pantai|Pudi|Sulangkit|Sungai Hanyar|Sungai Seluang|Wilas'],
      ['ktb_klmpbarat', 'Kelumpang Barat', -2.9550, 115.7950, 'perbukitan', 'Batang Kulur|Bungkukan|Magalau Hilir|Magalau Hulu|Siayuh|Tanjung Sari'],
      ['ktb_klmphulu', 'Kelumpang Hulu', -3.0250, 115.8950, 'bergelombang', 'Bangkalan Dayak|Bangkalan Melayu|Banua Lawas|Cantung Kiri Hilir|Karang Liwar|Karang Payau|Laburan|Mangkirana|Sidomulyo|Sungai Kupang'],
      ['ktb_sampanahan', 'Sampanahan', -2.6650, 116.1250, 'bergelombang', 'Banua Tengah|Basuang|Gunung Batu Besar|Papaan|Rampa Manunggul|Sampanahan|Sampanahan Hilir|Sepapah|Suka Maju|Sungai Betung'],
      ['ktb_hampang', 'Hampang', -3.0950, 115.7450, 'perbukitan', 'Cantung Kanan|Cantung Kiri Hulu|Hampang|Hulu Sampanahan|Lalang Jaya|Limbungan|Limbur|Muara Orie|Paramasan Dua Kali Songo'],
      ['ktb_sdurian', 'Sungai Durian', -2.7850, 115.8650, 'bergelombang', 'Banua Lawas|Gendang Timburu|Manunggul Baru|Manunggul Lama|Rantau Buda|Rantau Jaya|Terombong Sari'],
      ['ktb_pamukanutara', 'Pamukan Utara', -2.3550, 116.0650, 'bergelombang', 'Bakau|Balamea|Bepara|Betung|Binturung|Harapan Baru|Kalian|Lintang Jaya|Mulyoharjo|Pamukan Indah|Sekayu Baru|Tamiang|Wonorejo'],
      ['ktb_pamukanselatan', 'Pamukan Selatan', -2.5950, 116.2650, 'pesisir', 'Gunung Calang|Mulyodadi|Pondok Labu|Rampa Cengal|Sakadoyan|Sakalimau|Sekandis|Sesulung|Suka Damai|Talusi|Tanjung Samalantakan'],
      ['ktb_pamukanbarat', 'Pamukan Barat', -2.4750, 115.9350, 'perbukitan', 'Batuah|Manggalau|Marga Jaya|Mayang Sari|Sengayam']
    ])
  };

  /* Koridor antar-kabupaten (urutan kecamatan yang dilewati) */
  var KORIDOR_KALSEL = {
    'baritokuala|banjarmasin': [['baritokuala', 'btk_marabahan'], ['baritokuala', 'btk_alalak'], ['banjarmasin', 'bjm_utara'], ['banjarmasin', 'bjm_tengah']],
    'banjarmasin|banjarbaru': [['banjarmasin', 'bjm_tengah'], ['banjarmasin', 'bjm_timur'], ['kabbanjar', 'bnj_kertak'], ['banjarbaru', 'bjb_selatan'], ['banjarbaru', 'bjb_utara']],
    'banjarbaru|kabbanjar': [['banjarbaru', 'bjb_utara'], ['kabbanjar', 'bnj_martapura']],
    'banjarbaru|tanahlaut': [['banjarbaru', 'bjb_selatan'], ['banjarbaru', 'bjb_landasan'], ['tanahlaut', 'tla_batiati'], ['tanahlaut', 'tla_tambangulang'], ['tanahlaut', 'tla_pelaihari']],
    'kabbanjar|tapin': [['kabbanjar', 'bnj_martapura'], ['kabbanjar', 'bnj_astambul'], ['kabbanjar', 'bnj_kintan'], ['tapin', 'tpn_selatan'], ['tapin', 'tpn_utara']],
    'tapin|hss': [['tapin', 'tpn_utara'], ['tapin', 'tpn_bakarangan'], ['hss', 'hss_angkinang'], ['hss', 'hss_kandangan']],
    'hss|hst': [['hss', 'hss_kandangan'], ['hss', 'hss_simpur'], ['hst', 'hst_pandawan'], ['hst', 'hst_barabai']],
    'hst|hsu': [['hst', 'hst_barabai'], ['hst', 'hst_las'], ['hsu', 'hsu_aselatan'], ['hsu', 'hsu_atengah']],
    'hst|balangan': [['hst', 'hst_barabai'], ['hst', 'hst_bau'], ['balangan', 'blg_pselatan'], ['balangan', 'blg_paringin']],
    'hsu|tabalong': [['hsu', 'hsu_atengah'], ['hsu', 'hsu_spandan'], ['tabalong', 'tbl_kelua'], ['tabalong', 'tbl_tanjung']],
    'balangan|tabalong': [['balangan', 'blg_paringin'], ['balangan', 'blg_juai'], ['tabalong', 'tbl_haruai'], ['tabalong', 'tbl_tanjung']],
    'tanahlaut|tanahbumbu': [['tanahlaut', 'tla_pelaihari'], ['tanahlaut', 'tla_jorong'], ['tanahlaut', 'tla_kintap'], ['tanahbumbu', 'tbb_satui'], ['tanahbumbu', 'tbb_angsana'], ['tanahbumbu', 'tbb_batulicin']],
    'banjarbaru|tanahbumbu': [['banjarbaru', 'bjb_cempaka'], ['kabbanjar', 'bnj_pengaron'], ['tanahbumbu', 'tbb_ksnhulu'], ['tanahbumbu', 'tbb_ksnhilir'], ['tanahbumbu', 'tbb_batulicin']],
    'tanahbumbu|kotabaru': [['tanahbumbu', 'tbb_batulicin'], ['kotabaru', 'ktb_pltengah'], ['kotabaru', 'ktb_plutara']]
  };

  /* Masjid & rumah ibadah ikonik */
  var MASJID_KALSEL = {
    bjm_tengah: ['Masjid Raya Sabilal Muhtadin', 'Masjid Jami Banjarmasin'],
    bjm_utara: ['Masjid Sultan Suriansyah (Kuin)', 'Masjid Jami Sungai Jingah'],
    bjb_utara: ['Masjid Agung Al-Munawwarah Banjarbaru'],
    bnj_martapura: ['Masjid Agung Al-Karomah Martapura'],
    btk_marabahan: ['Masjid Agung Al-Anwar Marabahan'],
    tla_pelaihari: ['Masjid Agung Syuhada Pelaihari'],
    tpn_utara: ['Masjid Agung Humasa Rantau'],
    hss_kandangan: ['Masjid Agung Taqwa Kandangan'],
    hst_barabai: ['Masjid Agung Riadhushshalihin Barabai'],
    hsu_atengah: ['Masjid Raya At-Taqwa Amuntai'],
    blg_paringin: ['Masjid Agung Al-Akbar Balangan'],
    tbl_tanjung: ['Masjid Agung Ash-Shiratal Mustaqim Tanjung'],
    tbb_batulicin: ['Masjid Agung Al-Falah Batulicin'],
    ktb_plutara: ['Masjid Agung Husnul Khatimah Kotabaru']
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('kalsel', P, KALSEL, KORIDOR_KALSEL, MASJID_KALSEL);
  } else {
    g._KK_PENDING_PROV = g._KK_PENDING_PROV || [];
    g._KK_PENDING_PROV.push(['kalsel', P, KALSEL, KORIDOR_KALSEL, MASJID_KALSEL]);
  }
})(typeof window !== 'undefined' ? window : this);
