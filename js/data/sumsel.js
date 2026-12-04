/* sumsel.js — Data wilayah LENGKAP Provinsi Sumatera Selatan (17 Kab/Kota: 4 Kota, 13 Kabupaten · 241 Kecamatan · seluruh Desa/Kelurahan asli + GPS + medan + koridor + masjid ikonik). */
(function (g) {
  'use strict';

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
  var P = 'Sumatera Selatan';

  var DATA = {
    /* 1. Kota Palembang (Ibu Kota Provinsi Sumatera Selatan) — 18 Kecamatan (107 Kelurahan) */
    palembang: bangun(P, 'Kota Palembang', [
      ['plg_ilirbarat1', 'Ilir Barat I', -2.9945, 104.7245, 'kota', '26 Ilir D-I|Bukit Baru|Bukit Lama|Demang Lebar Daun|Lorok Pakjo|Siring Agung'],
      ['plg_ilirbarat2', 'Ilir Barat II', -2.9985, 104.7425, 'kota', '27 Ilir|28 Ilir|29 Ilir|30 Ilir|32 Ilir|35 Ilir|Kemang Manis'],
      ['plg_ilirtimur1', 'Ilir Timur I', -2.9765, 104.7565, 'kota', '13 Ilir|14 Ilir|15 Ilir|16 Ilir|17 Ilir|18 Ilir|20 Ilir D-I|20 Ilir D-III|20 Ilir D-IV|Kepandean Baru|Sungai Pangeran'],
      ['plg_ilirtimur2', 'Ilir Timur II', -2.9685, 104.7765, 'kota', '1 Ilir|2 Ilir|3 Ilir|5 Ilir|Lawang Kidul|Sungai Buah'],
      ['plg_ilirtimur3', 'Ilir Timur Tiga', -2.9645, 104.7645, 'kota', '8 Ilir|9 Ilir|10 Ilir|11 Ilir|Duku|Kuto Batu'],
      ['plg_seberangulu1', 'Seberang Ulu I', -3.0085, 104.7645, 'kota', '1 Ulu|2 Ulu|3-4 Ulu|5 Ulu|7 Ulu'],
      ['plg_seberangulu2', 'Seberang Ulu II', -3.0025, 104.7865, 'kota', '11 Ulu|12 Ulu|13 Ulu|14 Ulu|16 Ulu|Sentosa|Tangga Takat'],
      ['plg_jakabaring', 'Jakabaring', -3.0245, 104.7845, 'kota', '8 Ulu|9/10 Ulu|15 Ulu|Silaberanti|Tuan Kentang'],
      ['plg_plaju', 'Plaju', -2.9985, 104.8185, 'kota', 'Bagus Kuning|Komperta|Plaju Darat|Plaju Ilir|Plaju Ulu|Talang Bubuk|Talang Putri'],
      ['plg_kertapati', 'Kertapati', -3.0345, 104.7425, 'kota', 'Karya Jaya|Kemang Agung|Kemas Rindo|Keramasan|Kertapati|Ogan Baru'],
      ['plg_gandus', 'Gandus', -3.0285, 104.6885, 'mulus', 'Gandus|Karang Anyar|Karang Jaya|Pulo Kerto|Sungai Lacak'],
      ['plg_bukitkecil', 'Bukit Kecil', -2.9885, 104.7545, 'kota', '19 Ilir|22 Ilir|23 Ilir|24 Ilir|26 Ilir|Talang Semut'],
      ['plg_kemuning', 'Kemuning', -2.9545, 104.7445, 'kota', '20 Ilir D-II|Ario Kemuning|Pahlawan|Pipa Reja|Sekip Jaya|Talang Aman'],
      ['plg_sukarami', 'Sukarami', -2.9185, 104.7185, 'kota', 'Kebun Bunga|Sukabangun|Sukajaya|Sukarami|Sukodadi|Talang Betutu|Talang Jambe'],
      ['plg_alangalang', 'Alang-Alang Lebar', -2.9245, 104.6885, 'kota', 'Alang-Alang Lebar|Karya Baru|Srijaya|Talang Kelapa'],
      ['plg_sako', 'Sako', -2.9285, 104.7885, 'kota', 'Sako|Sako Baru|Sialang|Sukamaju'],
      ['plg_kalidoni', 'Kalidoni', -2.9545, 104.8145, 'kota', 'Bukit Sangkal|Kalidoni|Sei Lais|Sei Selayur|Sei Selincah'],
      ['plg_sematangborang', 'Sematang Borang', -2.9345, 104.8285, 'mulus', 'Karya Mulya|Lebung Gajah|Sri Mulya|Sukamulya']
    ]),

    /* 2. Kota Prabumulih — 6 Kecamatan (45 Desa/Kelurahan) */
    prabumulih: bangun(P, 'Kota Prabumulih', [
      ['pbm_prabubarat', 'Prabumulih Barat', -3.4345, 104.2185, 'kota', 'Gunung Kemala|Muntang Tapus|Patih Galung|Payuputat|Prabumulih|Tanjung Telang'],
      ['pbm_prabutimur', 'Prabumulih Timur', -3.4285, 104.2585, 'kota', 'Arimbi Jaya|Gunung Ibul|Gunung Ibul Barat|Gunung Ibul Selatan|Gunung Ibul Timur|Gunung Ibul Utara|Karang Jaya|Karang Raja|Muara Dua|Muara Dua Barat|Prabu Jaya|Sukajadi|Tugu Kecil'],
      ['pbm_prabuutara', 'Prabumulih Utara', -3.4185, 104.2345, 'kota', 'Anak Petai|Mangga Besar|Pasar I|Pasar II|Sidogede|Sidomulyo|Wonosari'],
      ['pbm_prabuselatan', 'Prabumulih Selatan', -3.4585, 104.2445, 'kota', 'Majasari|Sukaraja|Tanjung Menang|Tanjung Raman'],
      ['pbm_cambai', 'Cambai', -3.3785, 104.2685, 'mulus', 'Cambai|Muara Sungai|Pangkul|Sindur|Sungai Medang'],
      ['pbm_rambangkampak', 'Rambang Kapak Tengah', -3.5185, 104.2885, 'mulus', 'Jungai|Karang Bindu|Karangan|Karya Mulya|Kemang Tanduk|Rambang Senuling|Sinar Rambang|Talang Batu|Tanjung Rambang']
    ]),

    /* 3. Kota Pagar Alam — 5 Kecamatan (35 Kelurahan) */
    pagaralam: bangun(P, 'Kota Pagar Alam', [
      ['pga_pagaralamutara', 'Pagar Alam Utara', -4.0145, 103.2485, 'kota', 'Alun Dua|Bangun Jaya|Bangun Rejo|Beringin Jaya|Curup Jare|Dempo Makmur|Kuripan Babas|Pagar Alam|Selibar|Sukorejo'],
      ['pga_pagaralamselatan', 'Pagar Alam Selatan', -4.0445, 103.2485, 'kota', 'Besemah Serasan|Gunung Dempo|Nendagung|Sidorejo|Tanjung Agung|Tebat Giri Indah|Tumbak Ulas|Ulu Rurah'],
      ['pga_dempoutara', 'Dempo Utara', -3.9985, 103.1985, 'bukit', 'Agung Lawangan|Bumi Agung|Burung Dinang|Jangkar Mas|Muara Siban|Pagar Wangi|Rebah Tinggi'],
      ['pga_demposelatan', 'Dempo Selatan', -4.0885, 103.2685, 'bukit', 'Atung Bungsu|Kance Diwe|Lubuk Buntak|Penjalang|Prahu Dipo'],
      ['pga_dempotengah', 'Dempo Tengah', -4.0585, 103.2885, 'bukit', 'Candi Jaya|Jokoh|Karang Dalo|Padang Temu|Pelang Kenidai']
    ]),

    /* 4. Kota Lubuklinggau — 8 Kecamatan (72 Kelurahan) */
    lubuklinggau: bangun(P, 'Kota Lubuklinggau', [
      ['llg_timur1', 'Lubuklinggau Timur I', -3.2885, 102.8985, 'kota', 'Air Kuti|Batu Urip Taba|Majapahit|Nikan Jaya|Taba Jemekeh|Taba Koji|Taba Lestari|Watervang'],
      ['llg_timur2', 'Lubuklinggau Timur II', -3.2985, 102.8785, 'kota', 'Cereme Taba|Dempo|Jawa Kanan|Jawa Kanan SS|Jawa Kiri|Karya Bakti|Mesat Jaya|Mesat Seni|Wira Karya'],
      ['llg_barat1', 'Lubuklinggau Barat I', -3.2945, 102.8485, 'kota', 'Bandung Kiri|Bandung Ujung|Kayu Ara|Lubuk Tanjung|Muara Enim|Pelita Jaya|Sukajadi|Tanjung Aman|Tanjung Indah|Watang'],
      ['llg_barat2', 'Lubuklinggau Barat II', -3.2985, 102.8625, 'kota', 'Bandung Kanan|Keputraan|Lubuklinggau Ilir|Lubuklinggau Ulu|Pasar Permiri|Sidorejo|Tapak Lebar|Ulak Lebar'],
      ['llg_utara1', 'Lubuklinggau Utara I', -3.2085, 102.8785, 'mulus', 'Belalau I|Belalau II|Durian Rampak|Marga Bakti|Margorejo|Petanang Ilir|Petanang Ulu|Sumber Agung|Taba Baru|Tanjung Raya'],
      ['llg_utara2', 'Lubuklinggau Utara II', -3.2585, 102.8885, 'kota', 'Batu Urip|Jogoboyo|Kali Serayu|Kenanga|Megang|Pasar Satelit|Ponorogo|Puncak Kemuning|Senalang|Ulak Surung'],
      ['llg_selatan1', 'Lubuklinggau Selatan I', -3.3385, 102.9385, 'mulus', 'Air Kati|Air Temam|Jukung|Lubuk Binjai|Lubuk Kupang|Perumnas Rahma|Rahma'],
      ['llg_selatan2', 'Lubuklinggau Selatan II', -3.3185, 102.9085, 'kota', 'Eka Marga|Karang Ketuan|Marga Mulya|Marga Rahayu|Moneng Sepati|Siring Agung|Taba Pingin|Tanah Periuk|Tengah']
    ]),

    /* 5. Kabupaten Ogan Ilir (Indralaya) — 16 Kecamatan (241 Desa/Kelurahan) */
    oganilir: bangun(P, 'Kab. Ogan Ilir', [
      ['oi_indralaya', 'Indralaya', -3.2345, 104.6485, 'kota', 'Indralaya Indah|Indralaya Mulya|Indralaya Raya|Lubuk Sakti|Muara Penimbung Ilir|Muara Penimbung Ulu|Penyandingan|Saka Tiga|Saka Tiga Seberang|Sejaro Sakti|Sudimampir|Talang Aur|Tanjung Agung|Tanjung Gelam|Tanjung Sejaro|Tanjung Seteko|Tebing Gerinting Selatan|Tebing Gerinting Utara|Tunas Aur|Ulak Bedil'],
      ['oi_indralayautara', 'Indralaya Utara', -3.1485, 104.6385, 'mulus', 'Bakung|Lorok|Palem Raya|Parit|Payakabung|Permata Baru|Pulau Kabal|Pulau Semambu|Purnajaya|Soak Batok|Suka Mulya|Sungai Rambutan|Tanjung Baru|Tanjung Pering|Tanjung Pule|Timbangan'],
      ['oi_indralayaselatan', 'Indralaya Selatan', -3.2785, 104.6685, 'mulus', 'Arisan Gading|Beti|Mandi Angin|Meranjat I|Meranjat II|Meranjat III|Meranjat Ilir|Sukaraja Baru|Sukaraja Lama|Tanjung Dayang Selatan|Tanjung Dayang Utara|Tanjung Lubuk|Tebing Gerinting|Ulak Segelung'],
      ['oi_tanjungraja', 'Tanjung Raja', -3.3445, 104.7745, 'kota', 'Belanti|Kerinjing|Siring Alam|Skonjing|Seri Dalam|Suka Pindah|Talang Balai Baru I|Talang Balai Baru II|Talang Balai Lama|Tanjung Agas|Tanjung Harapan|Tanjung Raja|Tanjung Raja Barat|Tanjung Raja Selatan|Tanjung Raja Timur|Tanjung Raja Utara|Tanjung Temiang|Ulak Kerbau Baru|Ulak Kerbau Lama'],
      ['oi_tanjungbatu', 'Tanjung Batu', -3.3685, 104.6385, 'mulus', 'Bangun Jaya|Burai|Limbang Jaya I|Limbang Jaya II|Pajar Bulan|Senuro Barat|Senuro Timur|Sentul|Seri Bandung|Seri Tanjung|Tanjung Atap|Tanjung Atap Barat|Tanjung Baru Petai|Tanjung Batu|Tanjung Batu Seberang|Tanjung Batu Timur|Tanjung Pinang I|Tanjung Pinang II|Tanjung Tambak|Tanjung Tambak Baru|Tanjung Laut'],
      ['oi_pemulutan', 'Pemulutan', -3.1185, 104.7585, 'mulus', 'Aurstanding|Babatan Saudagar|Harapan|Ibul Besar I|Ibul Besar II|Ibul Besar III|Kedukan Bujang|Lebung Jangkar|Mekarjaya|Muara Baru|Muara Dua|Palau|Pegayut|Pelabuhan Dalam|Pemulutan Ilir|Pemulutan Ulu|Pipa Putih|Rawa Jaya|Sembadak|Sukarami|Sungai Buaya|Sungai Rasau|Tanjung Pasir|Teluk Kecapi|Ujung Tanjung'],
      ['oi_pemulutanbarat', 'Pemulutan Barat', -3.1585, 104.7185, 'mulus', 'Arisan Jaya|Kamal|Pulau Negara|Sarang Elang|Seribanding|Suka Merindu|Talang Pangeran Ilir|Talang Pangeran Ulu|Ulak Kembahang I|Ulak Kembahang II|Ulak Petangisan'],
      ['oi_pemulutanselatan', 'Pemulutan Selatan', -3.1985, 104.7585, 'mulus', 'Cahaya Marga|Harimau Tandang|Kapuk|Lebak Pering|Maju Jaya|Mayapati|Naikan Tembakang|Pematang Bangsal|Pematang Bungur|Segayam|Sungai Keli|Sungai Lebung|Sungai Lebung Ulu|Sungai Ondok|Ulak Aurstanding'],
      ['oi_muarakuang', 'Muara Kuang', -3.6585, 104.5585, 'mulus', 'Kelampadu|Kasah|Kuang Anyar|Muara Kuang|Munggu|Nagasari|Rama Kasih|Rantau Sialang|Seri Kembang|Seri Menanti|Suka Cinta|Sukajadi|Tanabang Ilir|Tanabang Ulu'],
      ['oi_rantaualai', 'Rantau Alai', -3.4485, 104.7385, 'mulus', 'Kerta Bayang|Kelampaian|Lebung Bandung|Mekar Sari|Rantau Alai|Sandang|Sirah Pulau Kilip|Sukamarga|Sukamaju|Sukananti|Sukananti Baru|Talang Sari|Tanjung Mas'],
      ['oi_rantaupanjang', 'Rantau Panjang', -3.2885, 104.7685, 'mulus', 'Arisan Deras|Jagolano|Jagaraja|Ketapang I|Ketapang II|Kota Daro I|Kota Daro II|Rantau Panjang Ilir|Rantau Panjang Ulu|Sejangko I|Sejangko II|Sungai Rotan'],
      ['oi_sungaipinang', 'Sungai Pinang', -3.3785, 104.8085, 'mulus', 'Penyandingan|Pinang Jaya|Pinang Mas|Serijabo|Serijabo Baru|Sungai Pinang I|Sungai Pinang II|Sungai Pinang III|Sungai Pinang Lagati|Sungai Pinang Nibung|Talang Dukun|Tanjung Serian'],
      ['oi_kandis', 'Kandis', -3.4985, 104.7785, 'mulus', 'Kandis I|Kandis II|Kumbang Ilir|Kumbang Ulu|Lubuk Rukam|Lubuk Segonang|Miji|Muara Kumbang|Pandan Arang|Santapan Barat|Santapan Timur|Tanjung Alai'],
      ['oi_rambangkuang', 'Rambang Kuang', -3.6285, 104.4585, 'mulus', 'Beringin Dalam|Ibul Dalam|Kayu Ara|Kuang Dalam Barat|Kuang Dalam Timur|Lubuk Tunggal|Suka Rami|Sunur|Tambang Rambang|Tangai|Tanjung Bulan|Tanjung Miring|Ulak Segara'],
      ['oi_lubukkeliat', 'Lubuk Keliat', -3.5185, 104.6085, 'mulus', 'Betung I|Betung II|Embacang|Kasih Raja|Ketiau|Lubuk Keliat|Payalingkung|Talang Tengah Darat|Talang Tengah Laut|Ulak Kembahang'],
      ['oi_payaraman', 'Payaraman', -3.4285, 104.5885, 'mulus', 'Lubuk Bandung|Paya Besar|Payaraman Barat|Payaraman Timur|Rengas I|Rengas II|Seri Kembang I|Seri Kembang II|Seri Kembang III|Talang Seleman|Tanjung Lalang|Tebedak I|Tebedak II']
    ]),

    /* 6. Kabupaten Ogan Komering Ilir / OKI (Kayuagung) — 18 Kecamatan (327 Desa/Kelurahan) */
    oki: bangun(P, 'Kab. Ogan Komering Ilir', [
      ['oki_kayuagung', 'Kayu Agung', -3.3885, 104.8385, 'kota', 'Anyar|Arisan Buntal|Bandung Kiri|Buluh Cawang|Celikah|Cintaraja|Jua-Jua|Kayu Agung Asli|Kedaton|Kijang Ulu|Kota Raya|Lubuk Dalam|Mangun Jaya|Muara Baru|Paku|Perigi|Serigeni|Serigeni Baru|Sidakersa|Sukadana|Tanjung Lubuk|Tanjung Menang|Tanjung Rancing|Teloko|Tengah'],
      ['oki_tanjunglubuk', 'Tanjung Lubuk', -3.5085, 104.8185, 'mulus', 'Ataran Buntu|Bumi Agung|Jambu Ilir|Jukdadak|Kota Bumi|Pengarayan|Pulau Gemantung|Pulau Gemantung Darat|Pulau Gemantung Ilir|Pulau Gemantung Ulu|Seri Tanjung|Sukamulya|Sukarami|Tanjung Baru|Tanjung Beringin|Tanjung Harapan|Tanjung Laga|Tanjung Laut|Tanjung Lubuk|Tanjung Merindu|Ulak Balam|Ulak Kapal'],
      ['oki_pedamaran', 'Pedamaran', -3.4485, 104.8885, 'mulus', 'Burnai Timur|Cinta Jaya|Lebuh Rarak|Menang Raya|Pedamaran I|Pedamaran II|Pedamaran III|Pedamaran IV|Pedamaran V|Pedamaran VI|Serinanti|Sukadamai|Sukapulih|Suka Raja'],
      ['oki_pedamarantimur', 'Pedamaran Timur', -3.5285, 105.0385, 'mulus', 'Gading Raja|Kayu Labu|Maribaya|Pancawarna|Pulau Geronggang|Sumber Hidup|Tanjung Makmur'],
      ['oki_mesuji', 'Mesuji', -3.8685, 105.0585, 'mulus', 'Jaya Bakti|Kali Deras|Karya Mukti|Kembang Jajar|Kota Baru|Lembah Jaya|Makarti Mulya|Margo Bakti|Mekar Wangi|Pagar Dewa|Pematang Kasih|Pematang Panggang|Sido Basuki|Suka Mukti|Sumber Deras|Sungai Sodong|Surya Adi'],
      ['oki_mesujimakmur', 'Mesuji Makmur', -3.8285, 104.9385, 'mulus', 'Beringin Jaya|Bina Karsa|Cahaya Mas|Cahaya Mulya|Catur Tunggal|Gading Sari|Kampung Baru|Karya Jaya|Karya Usaha|Mesuji Jaya|Mukti Karya|Pematang Binatani|Pematang Sari|Pematang Sukaramah|Pematang Sukatani|Sumber Mulya|Surya Karta|Tegal Sari|Tugu Agung'],
      ['oki_mesujiraya', 'Mesuji Raya', -3.7285, 104.9985, 'mulus', 'Balian|Balian Makmur|Bumi Makmur|Cipta Sari|Dabuk Rejo|Embacang|Embacang Permai|Gedung Rejo|Kemang Indah|Kertamukti|Mataram Jaya|Mulya Jaya|Rotan Mulya|Sedyomulyo|Suka Sari|Sumber Baru|Sumbu Sari'],
      ['oki_lempuing', 'Lempuing', -3.7285, 104.8485, 'mulus', 'Bumi Agung|Bumi Arjo|Bumi Arjo Makmur|Cahaya Bumi|Cahaya Maju|Cahaya Makmur|Dabuk Makmur|Kepayang|Kutapandan|Mekar Jaya|Sindang Sari|Suka Mulya|Sumber Agung|Sumber Makmur|Tebing Suluh|Tugu Agung|Tugu Jaya|Tugu Mulyo|Tulung Harapan'],
      ['oki_lempuingjaya', 'Lempuing Jaya', -3.6585, 104.8785, 'mulus', 'Lubuk Makmur|Lubuk Seberuk|Muara Burnai I|Muara Burnai II|Mukti Sari|Purwo Asri|Rantau Durian I|Rantau Durian II|Rantau Durian Asli|Sukajaya|Suka Maju|Sungai Belida|Tania Makmur|Tanjung Sari I|Tanjung Sari II|Tania Makmur Jaya'],
      ['oki_tulungselapan', 'Tulung Selapan', -3.1985, 105.3085, 'mulus', 'Cambai|Kayuara|Kuala Dua Belas|Lebung Gajah|Lebung Itam|Penanggoan Duren|Penyandingan|Petaling|Pulau Beruang|Rantau Lurus|Simpang Tiga|Simpang Tiga Abadi|Simpang Tiga Jaya|Simpang Tiga Makmur|Simpang Tiga Sakti|Tanjung Batu|Toman|Tulung Selapan Ilir|Tulung Selapan Timur|Tulung Selapan Ulu|Ujung Tanjung|Jerambah Rengas|Kuala Sungai Jeruju'],
      ['oki_pampangan', 'Pampangan', -3.2185, 105.0085, 'mulus', 'Bangsal|Jermun|Jungkal|Kandis|Keman|Keman Baru|Kuro|Menggeris|Pampangan|Pulau Betung|Pulau Layang|Secondong|Sepang|Serdang|Serimenang|Sri Mulya|Tanjung Kemang|Tapus|Ulak Depati|Ulak Kemang|Ulak Kemang Baru|Ulak Pianggu'],
      ['oki_sirahpulaupadang', 'Sirah Pulau Padang', -3.2685, 104.8585, 'mulus', 'Awal Terusan|Batu Ampar|Batu Ampar Baru|Belanti|Berlian Makmur|Bungin Tinggi|Mangun Jaya|Pantai|Pematang Buluran|Penyandingan|Rawang Besar|Serdang Menang|Sirah Pulau Padang|Sukaraja|Tanjung Alai|Terate|Terusan Laut|Terusan Menang|Ulak Jermun|Ulak Jermun Baru'],
      ['oki_jejawi', 'Jejawi', -3.1585, 104.8985, 'mulus', 'Air Itam|Batun Baru|Bubusan|Danau Ceper|Jejawi|Karang Agung|Lingkis|Lubuk Ketepeng|Muara Batun|Padang Bulan|Pematang Kijang|Simpang Empat|Sukadarma|Talang Cempedak|Tanjung Ali|Tanjung Aur|Terusan Jawa|Ulak Tembaga|Pedu'],
      ['oki_pangkalanlampam', 'Pangkalan Lampam', -3.3385, 105.0485, 'mulus', 'Air Pedara|Air Rumbai|Bukit Batu|Darat|Deling|Lirik|Pangkalan Lampam|Perigi|Pulauan|Rambai|Riding|Rimbas|Sukadamai|Sukaraja|Sungai Bungin|Sungai Ceper|Sungai Menang|Sungai Pinang|Talang Daya'],
      ['oki_airsugihan', 'Air Sugihan', -2.8185, 105.1285, 'mulus', 'Bandar Jaya|Banyu Biru|Beringin Jaya|Bukit Batu|Jadi Mulya|Kerta Mukti|Marga Tani|Mukti Jaya|Negeri Sakti|Nusantara|Nusa Karta|Pangkalan Damai|Pangkalan Sakti|Rantau Karya|Rengas Abang|Sido Makmur|Srijaya Baru|Sukamulya|Tirta Mulya'],
      ['oki_sungaimenang', 'Sungai Menang', -3.6585, 105.3385, 'mulus', 'Bumi Pratama Mandira|Gajah Makmur|Gajah Mati|Gajah Mukti|Gajah Mulya|Harapan Jaya|Karang Sia|Pinang Indah|Sidomulyo|Sri Gading|Sungai Ceper|Sungai Menang|Sungai Sibur|Sungai Tepuk|Talang Jaya|Talang Makmur|Tanjung Harapan|Tanjung Baru'],
      ['oki_cengal', 'Cengal', -3.4885, 105.3385, 'mulus', 'Adil Makmur|Balam Jeruju|Cengal|Kebun Cabe|Kuala Sungai Jeruju|Kuala Sungai Pasir|Lebak Beriang|Pantai Harapan|Parit Raya|Pelimbangan|Sungai Jeruju|Sungai Ketupak|Sungai Lumpur|Sungai Pasir|Sungai Somor|Talang Rimba|Ulak Kedondong'],
      ['oki_telukgelam', 'Teluk Gelam', -3.4885, 104.7685, 'mulus', 'Benawa|Bumi Harapan|Cinta Marga|Kuripan|Muara Telang|Mulyaguna|Panca Tunggal Benawa|Penyandingan|Serapek|Seriguna|Sugih Waras|Talang Pangeran|Tanjung Mulya|Teluk Gelam|Ulak Ketapang']
    ]),

    /* 7. Kabupaten Muara Enim — 22 Kecamatan (255 Desa/Kelurahan) */
    muaraenim: bangun(P, 'Kab. Muara Enim', [
      ['me_muaraenim', 'Muara Enim', -3.6585, 103.7785, 'kota', 'Air Lintang|Harapan Jaya|Karang Raja|Kepur|Lubuk Empelas|Muara Enim|Muara Harapan|Muara Lawai|Pasar I Muara Enim|Pasar II Muara Enim|Pasar III Muara Enim|Saka Jaya|Tanjung Jati|Tanjung Raja|Tanjung Serian|Tungkal'],
      ['me_lawangkidul', 'Lawang Kidul', -3.7385, 103.7885, 'kota', 'Darmah|Keban Agung|Lingga|Pasar Tanjung Enim|Tanjung Enim|Tanjung Enim Selatan|Tegal Rejo'],
      ['me_tanjungagung', 'Tanjung Agung', -3.8185, 103.7985, 'bukit', 'Embacang|Indramayu|Lesi|Matas|Muara Emil|Paduraksa|Pagar Dewa|Pandan Enim|Penyandingan|Pulau Panggung|Seleman|Tanjung Agung|Tanjung Bulan|Tanjung Karangan|Tanjung Lalang'],
      ['me_panangenim', 'Panang Enim', -3.8785, 103.8185, 'bukit', 'Bedegung|Indramayu|Lambur|Lebak Budi|Lubuk Nipis|Muara Meo|Padang Bindu|Pagar Jati|Pandan Dulang|Sugih Waras|Sukaraja|Tanjung Baru'],
      ['me_sementedaratlaut', 'Semende Darat Laut', -4.0285, 103.6885, 'bukit', 'Babatan|Karya Nyata|Muara Danau|Muara Dua|Pagar Agung|Penindaian|Penyandingan|Perapau|Pulau Panggung|Tanah Abang'],
      ['me_sementedaratengah', 'Semende Darat Tengah', -4.0885, 103.6285, 'bukit', 'Batu Surau|Gunung Agung|Kota Agung|Kota Padang|Muara Tenang|Palak Tanah|Rejo Sari|Sri Tanjung|Swarna Dwipa|Tanjung Raya|Tebing Abang|Tenam Bungkuk'],
      ['me_sementedaratulu', 'Semende Darat Ulu', -4.1685, 103.5785, 'bukit', 'Aremantai|Cahaya Alam|Danau Gerak|Datar Lebar|Pajar Bulan|Pelakat|Segamit|Siring Agung|Tanjung Agung|Tanjung Tiga'],
      ['me_ugun', 'Ujan Mas', -3.5785, 103.8485, 'mulus', 'Guci|Muara Gula Baru|Muara Gula Lama|Pinang Belarik|Tanjung Raman|Ujan Mas Baru|Ujan Mas Lama|Ulak Bandung'],
      ['me_gunungmegang', 'Gunung Megang', -3.4885, 103.9285, 'mulus', 'Bangun Sari|Fajar Indah|Gunung Megang Dalam|Gunung Megang Luar|Kayu Ara Sakti|Lubuk Mumpo|Pajar Indah|Panang Jaya|Penanggiran|Perjito|Sidomulyo|Sumaja Makmur|Tanjung Muning|Tanjung Terang'],
      ['me_benakat', 'Benakat', -3.4185, 103.8185, 'mulus', 'Betung|Hidup Baru|Padang Bindu|Pagar Dewa|Pagar Jati|Rami Pasai'],
      ['me_belimbing', 'Belimbing', -3.4185, 103.9885, 'mulus', 'Belimbing|Belimbing Jaya|Berugo|Bulang|Cinta Kasih|Dalam|Darmo Kasih|Simpang Tanjung|Tanjung|Teluk Lubuk'],
      ['me_rambang', 'Rambang', -3.6585, 104.2285, 'mulus', 'Air Keruh|Baru Rambang|Kencana Mulia|Marga Mulya|Negeri Agung|Pagar Agung|Sugih Waras|Sugihan|Sukarami|Sumber Rahayu|Tanjung Dalam|Tanjung Raya|Tebat Agung'],
      ['me_rambangniru', 'Rambang Niru', -3.5285, 104.1485, 'mulus', 'Air Cekdam|Air Enau|Air Limau|Air Talas|Aur Duri|Cahaya Alam|Gemawang|Gerinam|Jemenang|Kasih Dewa|Lubuk Raman|Manunggal Jaya|Manunggal Makmur|Muara Niru|Suban Jeriji|Tanjung Menang|Tebat Agung'],
      ['me_empatpetulaidangku', 'Empat Petulai Dangku', -3.3785, 104.0485, 'mulus', 'Banuayu|Batu Raja|Dangku|Gunung Raja|Kahar|Kuripan|Kuripan Selatan|Muara Niru|Pangkalan Babat|Siku'],
      ['me_lubai', 'Lubai', -3.6285, 104.3485, 'mulus', 'Air Asam|Aur|Beringin|Gunung Raja|Jiwa Baru|Kota Baru|Menanti|Pagar Gunung|Suka Merindu|Tanjung Kemala'],
      ['me_lubaiulu', 'Lubai Ulu', -3.7285, 104.3285, 'mulus', 'Karang Agung|Karang Mulia|Karang Sari|Lecah|Lubai Makmur|Lubai Persada|Mekar Jaya|Pagar Dewa|Prabumenang|Sumber Asri|Sumber Mulya'],
      ['me_gelumbang', 'Gelumbang', -3.2085, 104.4585, 'mulus', 'Bitis|Gaung Telang|Gelumbang|Gumai|Jambu|Karang Endah|Karang Endah Selatan|Kartamulia|Midar|Mililian|Payabakal|Pedataran|Pinang Banjar|Putak|Sebau|Segayam|Sigam|Sukamenang|Suka Jaya|Talang Taling|Tambangan Kelekar|Teluk Limau|Tiga Puluh'],
      ['me_lembak', 'Lembak', -3.3085, 104.3085, 'mulus', 'Alai|Alai Selatan|Kemang|Lembak|Lubuk Enau|Petanang|Sungai Duren|Talang Nangka|Tanjung Baru|Tapus'],
      ['me_sungairotan', 'Sungai Rotan', -3.1185, 104.4585, 'mulus', 'Danau Baru|Danau Rata|Danau Tampang|Kasai|Modong|Muara Lematang|Paya Angus|Penandingan|Petar Dalam|Petar Luar|Suka Cinta|Suka Jadi|Suka Maju|Suka Merindu|Suka Rami|Sungai Rotan|Tanding Marga|Tanjung Miring|Tanjung Terang'],
      ['me_muarabelida', 'Muara Belida', -3.0585, 104.5885, 'mulus', 'Arisan Musi|Arisan Musi Timur|Gedung Buruk|Harapan Mulya|Kayu Ara Batu|Mulya Abadi|Patra Tani|Tanjung Baru'],
      ['me_kelekar', 'Kelekar', -3.2985, 104.4285, 'mulus', 'Embacang Kelekar|Menanti|Menanti Selatan|Pelempang|Suban Baru|Teluk Jaya|Tanjung Medang'],
      ['me_belidadarat', 'Belida Darat', -3.3885, 104.4485, 'mulus', 'Babatan|Gaung Asam|Ibul|Lubuk Getam|Lubuk Semantung|Sialingan|Talang Balai|Talang Beliung|Tanjung Bunut|Tanjung Tiga']
    ]),

    /* 8. Kabupaten Penukal Abab Lematang Ilir / PALI (Talang Ubi) — 5 Kecamatan (71 Desa/Kelurahan) */
    pali: bangun(P, 'Kab. PALI', [
      ['pli_talangubi', 'Talang Ubi', -3.2885, 103.8285, 'kota', 'Benakat Minyak|Benuang|Beruge Darat|Handayani Mulya|Karta Dewa|Pasar Bhayangkara|Panta Dewa|Semangus|Simpang Tais|Sinar Dewa|Suka Damai|Sukamaju|Sungai Baung|Sungai Ibul|Talang Akar|Talang Bulang|Talang Ubi Barat|Talang Ubi Selatan|Talang Ubi Timur|Talang Ubi Utara'],
      ['pli_penukal', 'Penukal', -3.2085, 103.9885, 'mulus', 'Air Itam|Air Itam Timur|Babat|Gunung Menang|Gunung Raja|Mangkunegara|Mangkunegara Timur|Purun|Purun Timur|Raja Jaya|Spantan Jaya|Suka Raja|Sungai Langan'],
      ['pli_penukalutara', 'Penukal Utara', -3.0685, 103.9485, 'mulus', 'Karang Tanding|Kota Baru|Lubuk Tampui|Muara Ikan|Prabu Menang|Suka Rami|Tambak|Tanding Marga|Tanjung Baru|Tempirai|Tempirai Selatan|Tempirai Timur|Tempirai Utara'],
      ['pli_abab', 'Abab', -3.2085, 104.1285, 'mulus', 'Betung|Betung Barat|Betung Selatan|Karang Agung|Pengabuan|Pengabuan Timur|Prambatan|Tanjung Kurung'],
      ['pli_tanahabang', 'Tanah Abang', -3.2985, 104.1785, 'mulus', 'Bumi Ayu|Curup|Harapan Jaya|Lunas Jaya|Muara Dua|Muara Sungai|Pandan|Raja|Raja Barat|Sedupi|Suka Manis|Tanah Abang Jaya|Tanah Abang Selatan|Tanah Abang Utara|Tanjung Dalam|Tanjung Agung|Muara Ikan']
    ]),

    /* 9. Kabupaten Lahat — 24 Kecamatan (377 Desa/Kelurahan) */
    lahat: bangun(P, 'Kab. Lahat', [
      ['lht_lahat', 'Lahat', -3.7885, 103.5445, 'kota', 'Bandar Agung|Bandar Jaya|Gunung Gajah|Kota Baru|Kota Jaya|Kota Negara|Lahat Tengah|Manggul|Padang Lengkuas|Pagar Agung|Pagar Negara|Pagar Sari|Pasar Baru|Pasar Bawah|Pasar Lama|RD PJKA Bandar Agung|RD PJKA Lahat|Sari Bungamas|Selawi|Senabing|Sukanegara|Talang Jawa|Talang Jawa Selatan|Talang Jawa Utara|Ulak Lebar|Ulak Mas|Makarti Tama|Kebur|Nantal|Giriyoso'],
      ['lht_lahatselatan', 'Lahat Selatan', -3.8285, 103.5685, 'mulus', 'Banjar Negara|Karang Anyar|Karang Baru|Muara Cawang|Nantal|Talang Sawah|Talang Sejemput|Tanjung Payang|Tanjung Tebat|Kerung'],
      ['lht_merapibarat', 'Merapi Barat', -3.7685, 103.6585, 'mulus', 'Gunung Agung|Karang Endah|Karang Rejo|Kebur|Lebak Budi|Lubuk Kepayang|Merapi|Muara Maung|Muara Temiang|Negeri Agung|Payo|Purwosari|Suka Cinta|Suka Marga|Tanjung Baru|Tanjung Pinang|Tanjung Telang|Telatang|Ulak Pandan'],
      ['lht_merapitimur', 'Merapi Timur', -3.7385, 103.7285, 'mulus', 'Arahan|Banjar Sari|Cempaka Wangi|Gedung Agung|Gunung Kembang|Lematang Jaya|Lebuay Bandung|Muara Lawai|Nanjungan|Prabu Menang|Sengkuang|Sirah Pulau|Tanjung Jambu|Tanjung Lontar'],
      ['lht_merapiselatan', 'Merapi Selatan', -3.8685, 103.6885, 'bukit', 'Geramat|Lubuk Betung|Lubuk Pedaro|Padang|Perangai|Suka Merindu|Talang Akar|Tanjung Beringin|Tanjung Menang'],
      ['lht_pulauPinang', 'Pulau Pinang', -3.8685, 103.4785, 'bukit', 'Jati|Karang Dalam|Kuba|Lubuk Sepang|Muara Siban|Pagar Batu|Perigi|Pulau Pinang|Tanjung Mulak|Tanjung Sirih'],
      ['lht_gumaytalang', 'Gumay Talang', -3.7385, 103.4785, 'mulus', 'Batu Niding|Darmaraja|Indikat Ilir|Mandi Angin|Muara Tandi|Ngalam Baru|Sugi Waras|Sukarami|Suko Makmur|Tanah Pilih|Tanjung Baru|Tanjung Dalam|Tanjung Karangan|Tanjung Periuk|Tebat Sibun'],
      ['lht_gumayulu', 'Gumay Ulu', -3.9185, 103.4485, 'bukit', 'Lubuk Selo|Padang Gumay|Rindu Hati|Simpur|Sinjar Bulan|Sumber Karya|Tanjung Aur|Tanjung Raja|Tinggi Hari|Trans SP II Padang Muara Dua'],
      ['lht_kikimtimur', 'Kikim Timur', -3.6585, 103.4285, 'mulus', 'Babatan Baru|Batu Urip|Binjai|Bunga Mas|Cempaka Sakti|Datar Serdang|Gedung Agung|Gelumbang|Gunung Aji|Gunung Karto|Gunung Kembang|Karang Endah|Kencana Sari|Lubuk Kute|Lubuk Layang Ilir|Lubuk Layang Ulu|Lubuk Nambulan|Lubuk Tapang|Marga Mulya|Muara Danau|Muara Empayang|Padang Bindu|Patikal Baru|Patikal Lama|Purwaraja|Sendawar|Seronggo|Suka Harjo|Tanda Raja|Tanjung Bindu|Tanjung Tambak|Tanjung Tiga'],
      ['lht_kikimtengah', 'Kikim Tengah', -3.6385, 103.2885, 'mulus', 'Banyu Mas|Kepala Siring|Maspura|Muara Lingsing|Sukaraja|Sungai Laru|Tanjung Aur|Tanjung Baru|Tebing Tinggi'],
      ['lht_kikimbarat', 'Kikim Barat', -3.5785, 103.2085, 'mulus', 'Babatan|Bandar Jaya|Darma Raharja|Jajaran Baru|Jajaran Lama|Lubuk Seketi|Mekar Jaya|Penantian|Purnama Sari|Purworejo|Saung Naga|Sido Makmur|Singapure|Suka Bakti|Suka Merindu|Suka Rami|Ulak Bandung|Wanaraya|Wono Rejo'],
      ['lht_kikimselatan', 'Kikim Selatan', -3.7585, 103.3085, 'mulus', 'Beringin Janggut|Beringin Jaya|Jaga Baya|Karang Cahaya|Kebun Agung|Kebun Jati|Lubuk Lungkang|Nanjungan|Padang Bindu|Pagardin|Pagar Jati|Pandan Arang|Pulau Beringin|Sirah Pulau|Tanjung Alam|Tanjung Beringin|Tanjung Kurung|Tanjung Mulak'],
      ['lht_pseksu', 'Pseksu', -3.6785, 103.5285, 'mulus', 'Batu Niding|Lubuk Atung|Lubuk Mabar|Lubuk Tuba|Muara Cawang|Pagar Agung|Penandingan|Sukajadi|Talang Tinggi|Tanjung Agung|Tanjung Raya'],
      ['lht_pajarbulan', 'Pajar Bulan', -4.0485, 103.3985, 'bukit', 'Aceh|Bantunan|Benua Raja|Gelung Sakti|Jenti|Kota Raya Darat|Kota Raya Lembak|Pajar Bulan|Pajar Tinggi|Pulau|Pulau Panggung|Suka Bumi|Sumur|Talang Baru|Talang Mengkenang|Talang Padang Tinggi|Talang Pagar Agung|Talang Tangsi|Tongkok|Ulak Bandung'],
      ['lht_sukamerindu', 'Sukamerindu', -4.0385, 103.3385, 'bukit', 'Gunung Liwat|Kapitan|Karang Caya|Pagar Kaya|Rambai Kaca|Suka Merindu|Suka Raja|Tanjung Agung|Tanjung Raya|Tanjung Tengah'],
      ['lht_jarai', 'Jarai', -3.9685, 103.2285, 'bukit', 'Aromantai|Bandar Aji|Gunung Kaya|Gunung Megang|Jemaring|Karang Tanding|Kedaton|Lubuk Saung|Muara Tawi|Nanti Giri|Pagar Dewa|Pamah Salak|Pelajaran|Penantian|Sadan|Serambi|Suka Bumi|Tanjung Menang|Tertap|Pama Salak|Jarai'],
      ['lht_muarapayang', 'Muara Payang', -3.9485, 103.1685, 'bukit', 'Bandu Agung|Lawang Agung Baru|Lawang Agung Lama|Muara Gelumpai|Muara Jauh|Muara Payang|Talang Tinggi'],
      ['lht_pagargunung', 'Pagar Gunung', -3.9485, 103.5385, 'bukit', 'Air Lingkar|Bandung Agung|Batu Rusa|Danau|Germidar Ilir|Germidar Ulu|Karang Agung|Kedaton|Kupang|Lesung Batu|Merindu|Muara Dua|Padang Pagun|Pagar Alam|Pagar Gunung|Penantian|Rimba Sujud|Sawah Darat|Siring Agung|Tanjung Agung'],
      ['lht_mulakulu', 'Mulak Ulu', -3.9885, 103.5685, 'bukit', 'Air Puar|Babatan|Danau Belidang|Datar Balam|Geramat|Karang Lebak|Lawang Agung|Mengkenang|Muara Tiga|Padang Bindu|Pajar Bulan|Pengentaan|Penindayan|Sengkuang|Suka Bumi|Tebing Tinggi'],
      ['lht_mulaksebingkai', 'Mulak Sebingkai', -3.9585, 103.6285, 'bukit', 'Danau Rata|Durian Dangkal|Jadian Baru|Jadian Lama|Kebun Agung|Lubuk Dendan|Padang Masat|Penandingan|Talang Berangin|Talang Padang'],
      ['lht_kotaagung', 'Kota Agung', -4.0985, 103.4985, 'bukit', 'Bangke|Bintuhan|Gedung Agung|Gunung Liwat|Karang Agung|Karang Endah|Kebun Jati|Kota Agung|Lawang Agung|Muara Gula|Mutung|Pagaruyung|Pandan Arang|Singapure|Suka Raja|Sukarami|Tanjung Beringin|Tanjung Bulan|Tanjung Raman|Tebat Langsat|Tunggul Bute|Ujung Pulau'],
      ['lht_tanjungtebat', 'Tanjung Tebat', -4.0285, 103.4785, 'bukit', 'Air Dingin Baru|Air Dingin Lama|Muara Danau|Padang Perigi|Pandan Arang|Talang Jawa|Tanjung Bai|Tanjung Baru|Tanjung Kurung Ilir|Tanjung Kurung Ulu|Tanjung Menang|Tanjung Nibung|Tanjung Raya|Tanjung Tebat'],
      ['lht_tanjungsakti_pumi', 'Tanjung Sakti Pumi', -4.1685, 103.0585, 'bukit', 'Batu Rancing|Benteng|Gunung Kembang|Gunung Kerto|Gunung Meraksa|Lubuk Dalam|Lubuk Tabun|Masam Bulau|Negeri Kaya|Pagar Agung|Pagar Jati|Pagar Kaya|Penandingan|Pulau Panas|Pulau Panggung|Sindang Panjang|Tanjung Sakti|Ulak Lebar'],
      ['lht_tanjungsakti_pumu', 'Tanjung Sakti Pumu', -4.1285, 103.1185, 'bukit', 'Batu Rancing|Genteng|Gunung Raya|Karang Agung|Kepala Siring|Kembang Ayun|Muara Cawang|Simpang III Pumu|Suban|Talang Tinggi|Tanjung Alam|Tanjung Bulan|Ujung Pulau|Ulak Bandung']
    ]),

    /* 10. Kabupaten Empat Lawang (Tebing Tinggi) — 10 Kecamatan (156 Desa/Kelurahan) */
    empatlawang: bangun(P, 'Kab. Empat Lawang', [
      ['el_tebingtinggi', 'Tebing Tinggi', -3.5985, 103.0985, 'kota', 'Aur Gading|Batu Panceh|Batu Raja Baru|Batu Raja Lama|Jayaloka|Kelumpang Jaya|Kemang Manis|Kota Gading|Kupang|Lampar Baru|Lubuk Gelanggang|Mekar Jaya|Pasar Tebing Tinggi|Rantau Tenang|Seguring Kecil|Sugiwaras|Tanjung Kupang|Tanjung Kupang Baru|Tanjung Makmur|Terusan Baru|Terusan Lama|Tualang|Ujung Alih|Ulak Mengkudu|Pancur Mas|Jaya Loka'],
      ['el_pendopo', 'Pendopo', -3.7785, 102.9385, 'bukit', 'Bandar Agung|Batu Cawang|Bayau|Beruge Ilir|Beruge Tengah|Gunung Meraksa Baru|Gunung Meraksa Lama|Jarakan|Landur|Lubuk Layang|Lubuk Sepang|Manggilan|Muara Karang|Nanjungan|Pagar Tengah|Pendopo|Sarang Bulan|Tanjung Eran|Tanjung Raman'],
      ['el_pendopobarat', 'Pendopo Barat', -3.8185, 102.8685, 'bukit', 'Air Kandis|Karang Caya|Lingge|Muara Lintang Baru|Muara Lintang Lama|Nanjungan|Padang Bindu|Rantau Dodor|Tanjung Raya|Tebat Payang'],
      ['el_lintangkanan', 'Lintang Kanan', -3.8485, 102.9985, 'bukit', 'Babatan|Batu Ampar|Endalo|Karang Tanding|Lesung Batu|Lubuk Cik|Lubuk Tapang|Muara Danau|Nibung|Pagar Jati|Rantau Alih|Rantau Kasai|Sukarami|Tanjung Alam|Tanjung Jati|Umo Jati'],
      ['el_muarapinandang', 'Muara Pinang', -3.8985, 103.0485, 'bukit', 'Batu Galang|Batu Jungul|Belimbing|Gedung Agung|Lubuk Tanjung|Lubuk Uluan|Muara Pinang Baru|Muara Pinang Lama|Muara Semah|Muara Timbuk|Niur|Padang Burnai|Pajar Menang|Sapa Panjang|Sawah|Seleman Ilir|Seleman Ulu|Sukadana|Talang Baru|Talang Benteng|Tanjung Kurung|Tanjung Tawang'],
      ['el_pasemahairkeruh', 'Pasemah Air Keruh', -3.8685, 102.7785, 'bukit', 'Air Mayan|Bandar Agung|Kebon Jati|Lawang Agung|Muara Aman|Muara Rungga|Muara Sindang|Nanjungan|Padang Bindu|Padang Gelai|Padang Jati|Penantian|Talang Padang|Talang Randai|Tanjung Beringin'],
      ['el_sikapdalam', 'Sikap Dalam', -3.7385, 102.8285, 'bukit', 'Bandar Aji|Karang Anyar|Karang Dapo Baru|Karang Dapo Lama|Karang Gede|Martapura|Padang Tepong|Puntang|Tangga Rasa|Tapa Baru|Tapa Lama'],
      ['el_ulu_musi', 'Ulu Musi', -3.6985, 102.8885, 'bukit', 'Air Kelinsar|Batu Bidung|Batu Lintang|Galang|Kundang|Lubuk Puding Baru|Lubuk Puding Lama|Muara Betung|Muara Kalangan|Padang Tepong|Pulau Kemang|Simpang Perigi|Talang Bengkulu|Tanjung Agung'],
      ['el_talangpadang', 'Talang Padang', -3.6585, 103.0185, 'bukit', 'Canggu|Karang Are|Kembahang Baru|Kembahang Lama|Lampar Baru|Lubuk Buntak|Macang Manis|Padang Titiran|Pasar Talang Padang|Remantai|Talang Durian|Talang Padang|Ulak Dabuk'],
      ['el_saling', 'Saling', -3.5785, 103.2285, 'mulus', 'Kebon|Lubuk Kelumpang|Muara Saling|Suka Kaya|Taba|Tanjung Ning Jaya|Tanjung Ning Lama|Tanjung Ning Simpang|Tanjung Ning Tengah|Tanjung Ning Baru']
    ]),

    /* 11. Kabupaten Musi Rawas (Muara Beliti) — 14 Kecamatan (199 Desa/Kelurahan) */
    musirawas: bangun(P, 'Kab. Musi Rawas', [
      ['mr_muarabeliti', 'Muara Beliti', -3.2685, 103.0185, 'kota', 'Air Lesing|Air Satan|Bumi Agung|Durian Remuk|Ketuan Jaya|Mana Resmi|Muara Beliti Baru|Pasar Muara Beliti|Pedang|Satan Indah Jaya|Suro|Tanah Periuk'],
      ['mr_tugumulyo', 'Tugumulyo', -3.1985, 102.9385, 'mulus', 'Dwijaya|Kali Bening|Mataram|Ngadirejo|Sidoraharjo|Sidomulyo|Sitiharjo|Srikaton|Suka Mulya|Sumber Asri|Tambahasri|Tegalrejo|Triwikaton|Wukirsari|Widodo|Wonokerto|Wonosari|Yosowinangun'],
      ['mr_purwodadi', 'Purwodadi', -3.1785, 103.0285, 'mulus', 'Bangun Sari|Karya Dadi|Kerto Sari|Mardiharjo|Mangunharjo|Pagersari|Purwakarya|Purwodadi|Rejosari|Sadarkarya|Tri Karya'],
      ['mr_sumberharta', 'Sumber Harta', -3.1185, 102.9885, 'mulus', 'Jamburejo|Madang|Suka Jaya|Suka Maju|Suka Mulya|Suka Rami|Sumber Asri|Sumber Harta|Sumber Jaya|Sumber Sari'],
      ['mr_megangsakti', 'Megang Sakti', -3.0585, 103.0885, 'mulus', 'Campur Sari|Jajaran Baru I|Jajaran Baru II|Karya Mulya|Marga Puspita|Megang Sakti I|Megang Sakti II|Megang Sakti III|Megang Sakti IV|Megang Sakti V|Mekar Sari|Muara Megang|Muara Megang I|Mulyo Harjo|Pagar Ayu|Rejosari|Suka Jadi|Sumber Rejo|Tegal Sari|Trisakti|Wonosari'],
      ['mr_muarakelingi', 'Muara Kelingi', -3.1485, 103.2485, 'mulus', 'Beliti Jaya|Bingin Janggut|Bina Karya|Karya Mukti|Karya Sakti|Karya Teladan|Lubuk Muda|Lubuk Tua|Mambang|Mandi Angin|Mekar Sari|Muara Kelingi|Petrans Jaya|Pulau Panggung|Suka Menang|Tanjung|Temuan Jaya|Temuan Sari|Tugu Sempurna'],
      ['mr_muaralakitan', 'Muara Lakitan', -2.9985, 103.3285, 'mulus', 'Anyar|Bumi Makmur|Harapan Makmur|Lubuk Pandan|Marga Baru|Muara Lakitan|Muara Rengas|Pelawe|Pendingan|Prabumulih I|Prabumulih II|Semangus|Semangus Baru|Semeteh|Sindang Laya|Sungai Pinang|Tri Anggun Jaya|Mekar Jaya|Piano|Sido Mulyo'],
      ['mr_btsulu', 'BTS Ulu', -3.2785, 103.3285, 'mulus', 'Bangun Jaya|Budi Luhur|Gunung Kembang Baru|Gunung Kembang Lama|Kembang Tanjung|Kota Baru|Mekar Jaya|Mulyo Harjo|Pangkalan Tarum Lama|Pelawe|Raksa Budi|Sembatu Jaya|Suka Makmur|Sungai Bunut|Sungai Naik|Tambangan|Trikoyo|Lubuk Pauh'],
      ['mr_jayaloka', 'Jayaloka', -3.3385, 103.1185, 'mulus', 'Bumi Rejo|Donorejo|Giriyoso|Kertosono|Marga Tunggal|Marga Yoshi|Ngestiboga I|Ngestiboga II|Ngestikarya|Purwodadi|Sidodadi|Sukowono|Tanjung Raja'],
      ['mr_tiangkepungut', 'Tiang Pumpung Kepungut', -3.3985, 103.0185, 'mulus', 'Batu Bandung|Kebur|Kebur Jaya|Lubuk Besar|Muara Kati Baru I|Muara Kati Baru II|Muara Kati Lama|Rantau Bingin|Rantau Serik|Simpang Gegas Temuan'],
      ['mr_sukasari', 'Suka Karya', -3.2985, 103.1585, 'mulus', 'Bangun Rejo|Ciptodadi|Ciptodadi II|Rantau Alih|Sugih Waras|Sukarena|Sukowarno|Yudha Karya Bakti'],
      ['mr_tuahnegeri', 'Tuah Negeri', -3.1985, 103.1485, 'mulus', 'Air Beliti|Bamasco|Dharma Sakti|Jaya Bakti|Jaya Tunggal|Leban Jaya|Lubuk Rumbai|Petunang|Remayu|Suka Mulya|Banpres'],
      ['mr_selangit', 'Selangit', -3.1085, 102.7985, 'mulus', 'Batu Gane|Karang Panggung|Lubuk Ngin|Lubuk Ngin Baru|Muara Nilau|Napper|Prabu Menang|Selangit|Taba Gindo|Taba Remanik|Taba Renah|Taba Tengah'],
      ['mr_stl_uluterawas', 'STL Ulu Terawas', -3.0285, 102.8685, 'bukit', 'Babatan|Kosgoro|Paduraksa|Pasundan|Sri Mulyo|Sukakarya|Sukamana|Sukamerindu|Sukaraya|Sukaraya Baru|Sumber Karya|Terawas|Taba Terunjam']
    ]),

    /* 12. Kabupaten Musi Rawas Utara / Muratara (Rupit) — 7 Kecamatan (89 Desa/Kelurahan) */
    muratara: bangun(P, 'Kab. Musi Rawas Utara', [
      ['mrt_rupit', 'Rupit', -2.7985, 102.9385, 'kota', 'Batu Gajah|Batu Gajah Baru|Beringin Jaya|Bingin Rupit|Karang Anyar|Karang Waru|Lawang Agung|Lubuk Rumbai|Lubuk Rumbai Baru|Maur Baru|Maur Lama|Muara Rupit|Noman|Noman Baru|Pantai|Sungai Jernih|Tanjung Beringin'],
      ['mrt_karangdapo', 'Karang Dapo', -2.8485, 103.0585, 'mulus', 'Aringin|Biara Baru|Biara Lama|Bina Karya|Karang Dapo I|Karang Dapo II|Kerta Sari|Rantau Kadam|Setia Marga'],
      ['mrt_karangjaya', 'Karang Jaya', -2.8985, 102.8185, 'bukit', 'Bukit Langkap|Bukit Ulu|Embacang Baru|Embacang Baru Ilir|Embacang Lama|Karang Jaya|Lubuk Kumbung|Muara Batang Empu|Muara Tiku|Rantau Jaya|Rantau Telang|Suka Menang|Sukaraja|Tanjung Agung|Terusan'],
      ['mrt_rawasilir', 'Rawas Ilir', -2.7485, 103.2485, 'mulus', 'Air Bening|Batu Kucing|Belani|Beringin Makmur I|Beringin Makmur II|Bingin Teluk|Ketapat Bening|Mandi Angin|Mekar Sari|Pauh|Pauh I|Pulau Kidak|Tanjung Raja'],
      ['mrt_rawasulu', 'Rawas Ulu', -2.6785, 102.7785, 'bukit', 'Kerta Dewa|Lesung Batu|Lesung Batu Muda|Lubuk Kemang|Lubuk Mas|Pangkalan|Pasar Surulangun|Pulau Lebar|Remban|Simpang Nibung Rawas|Sukaomaju|Sungai Baung|Sungai Jauh|Sungai Kijang|Sungai Lanang|Surulangun|Teladas'],
      ['mrt_nibung', 'Nibung', -2.6785, 103.0785, 'mulus', 'Bumi Makmur|Jadi Mulya|Jadi Mulya I|Karya Makmur|Krani Jaya|Mulya Jaya|Sri Jaya Makmur|Sumber Makmur|Sumber Sari|Tebing Tinggi|Tebing Tinggi Ulu'],
      ['mrt_ulurawas', 'Ulu Rawas', -2.6385, 102.5685, 'bukit', 'Jangkat|Kuto Tanjung|Muara Kuis|Muara Kulam|Napal Licin|Pulau Kidak|Sosokan']
    ]),

    /* 13. Kabupaten Musi Banyuasin / Muba (Sekayu) — 15 Kecamatan (240 Desa/Kelurahan) */
    muba: bangun(P, 'Kab. Musi Banyuasin', [
      ['mba_sekayu', 'Sekayu', -2.8885, 103.8485, 'kota', 'Bailangu|Bailangu Timur|Balai Agung|Kayuara|Lumpatan|Lumpatan II|Muara Teladan|Rimbo Ukur|Serasan Jaya|Soak Baru|Sukarami|Sungai Batang|Sungai Medak|Teluk'],
      ['mba_sungaililin', 'Sungai Lilin', -2.5485, 104.1185, 'kota', 'Berlian Makmur|Bukit Jaya|Bumi Kencana|Cinta Damai|Linggosari|Mekar Jadi|Mulyo Rejo|Nusa Serasan|Panca Tunggal|Pinang Banjar|Srigunung|Sukadamai Baru|Sumber Rejeki|Sungai Lilin|Sungai Lilin Jaya'],
      ['mba_bayunglencir', 'Bayung Lencir', -2.0485, 103.6985, 'mulus', 'Bayat Ilir|Bayung Lencir|Bayung Lencir Indah|Kali Berau|Kepayang|Mangsang|Mekar Jaya|Mendik|Mendik Jaya|Muara Bahar|Muara Medak|Muara Merang|Pagar Desa|Pangkalan Bayat|Pulau Gading|Senawar Jaya|Simpang Bayat|Sindang Marga|Sukajaya|Tampik|Telang|Wono Rejo|Lubuk Harjo'],
      ['mba_tungkaljaya', 'Tungkal Jaya', -2.2385, 103.9385, 'mulus', 'Banjar Jaya|Beji Mulyo|Berlian Jaya|Bero Jaya Timur|Margo Mulyo|Pandan Sari|Peninggalan|Sido Mulyo|Sinar Harapan|Sinar Tungkal|Sri Mulyo|Suka Damai|Sumber Harum|Sumber Sari|Simpang Tungkal|Pangkalan Tungkal'],
      ['mba_babatsupat', 'Babat Supat', -2.6785, 104.1585, 'mulus', 'Babat Banyuasin|Babat Ramba Jaya|Bandar Tenggulang|Gajah Mati|Gajah Muda|Langkap|Letang|Seratus Lapan|Suka Maju|Sumber Jaya|Supat|Supat Barat|Supat Timur|Tanjung Kerang|Tenggulang Baru|Tenggulang Jaya'],
      ['mba_keluang', 'Keluang', -2.6285, 103.9285, 'mulus', 'Cipta Praja|Dawas|Karya Maju|Keluang|Loka Jaya|Mekar Jaya|Mulyo Asih|Sido Rejo|Sridamai|Sumber Agung|Tanjung Dalam|Tegal Mulyo|Tengaro|Karang Agung'],
      ['mba_lais', 'Lais', -2.8485, 104.0185, 'mulus', 'Danau Cala|Epil|Epil Barat|Gardu Harapan|Lais|Lais Utara|Petaling|Purwosari|Rantau Keroya|Tanjung Agung Barat|Tanjung Agung Selatan|Tanjung Agung Timur|Tanjung Agung Utara|Teluk|Teluk Kijing I|Teluk Kijing II|Teluk Kijing III'],
      ['mba_batangharileko', 'Batanghari Leko', -2.7485, 103.6285, 'mulus', 'Bukit Pangkuasan|Bukit Sejahtera|Bukit Selabu|Lubuk Bintialo|Lubuk Buah|Pangkalan Bulian|Pengaturan|Pinggap|Sako Suban|Sungai Napal|Talang Buluh|Talang Leban|Tanah Abang|Tanjung Bali|Ulak Kembang|Ulak Paceh'],
      ['mba_lawangwetan', 'Lawang Wetan', -2.7685, 103.7585, 'mulus', 'Bumi Ayu|Karang Anyar|Karang Ringin I|Karang Ringin II|Karang Waru|Napal|Pandan Dulang|Rantau Kasih|Rantau Panjang|Simpang Sari|Talang Piase|Tanjung Durian|Ulak Paceh|Ulak Paceh Jaya|Ulak Teberau'],
      ['mba_babattoman', 'Babat Toman', -2.7585, 103.6585, 'mulus', 'Babat|Bangun Sari|Beruge|Kasmaran|Mangun Jaya|Muara Punjung|Sereka|Srigunung|Sugih Raya|Sugih Waras|Sungai Angit|Toman|Toman Baru'],
      ['mba_sangadesa', 'Sanga Desa', -2.6985, 103.4185, 'mulus', 'Air Balui|Air Itam|Jud I|Jud II|Kebon|Kemang|Macang Sakti|Nganti|Ngunang|Ngulak|Ngulak I|Ngulak II|Ngulak III|Panai|Penggage|Tanjung Raya|Terusan|Ulak Embacang|Ngaras'],
      ['mba_plakattinggi', 'Plakat Tinggi', -2.9285, 103.6085, 'mulus', 'Air Putih Ilir|Air Putih Ulu|Bangun Harja|Bukit Indah|Cinta Karya|Sialang Agung|Sido Mukti|Sido Rahayu|Suka Damai|Suka Jaya|Suka Maju|Suka Makmur|Sumber Rejeki|Tanjung Kaputran|Warga Mulya'],
      ['mba_sungaikeruh', 'Sungai Keruh', -3.0085, 103.7485, 'mulus', 'Gajah Mati|Kerta Jaya|Kertayu|Pagar Kaya|Rantau Sialang|Sindang Marga|Sukalali|Sungai Dua|Tebing Bulang|Keramat Jaya'],
      ['mba_jirakjaya', 'Jirak Jaya', -3.1185, 103.6385, 'mulus', 'Bangkit Jaya|Baru Jaya|Jembatan Gantung|Jirak|Layan|Mekar Jaya|Rejosari|Rukun Rahayu|Setia Jaya|Sinar Jaya|Talang Mandung|Talang Simpang'],
      ['mba_lalan', 'Lalan', -2.3185, 104.3485, 'mulus', 'Agung Jaya|Bandar Agung|Bumi Agung|Galih Sari|Jaya Agung|Karang Agung|Karang Makmur|Karang Rejo|Karang Sari|Karang Tirta|Karya Mukti|Madya Mulya|Mandala Sari|Mekar Jaya|Mekar Sari|Mulya Agung|Mulya Jaya|Perumpung Raya|Purwo Agung|Ringin Agung|Sari Agung|Sri Gading|Sri Karang Rejo|Suka Jadi|Suka Makmur|Tri Mulya Agung|Karang Mukti']
    ]),

    /* 14. Kabupaten Banyuasin (Pangkalan Balai) — 21 Kecamatan (313 Desa/Kelurahan) */
    banyuasin: bangun(P, 'Kab. Banyuasin', [
      ['bya_banyuasin3', 'Banyuasin III', -2.8985, 104.3885, 'kota', 'Cinta Manis Lama|Galang Tinggi|Kedondong Raye|Langkan|Lubuk Saung|Mulia Agung|Pangkalan Balai|Pangkalan Panji|Pelajau|Pelajau Ilir|Petaling|Regan Agung|Rimau Sungsang|Seterio|Sidomulyo|Sri Bandung|Suka Mulya|Sukaraja|Sukaraja Baru|Tanjung Agung|Tanjung Beringin|Tanjung Kepayang|Tanjung Menang|Terentang|Terlangu|Ujung Tanjung'],
      ['bya_talangkelapa', 'Talang Kelapa', -2.8885, 104.6485, 'kota', 'Air Batu|Air Batu Jaya|Gasing|Kenten|Kenten Laut|Pangkalan Benteng|Rawa Maju|Sukajadi|Sukamoro|Sungai Rengit|Sungai Rengit Murni|Talang Buluh|Talang Keramat|Tanah Mas|Tanah Mas Indah|Tanjung Kerang'],
      ['bya_betung', 'Betung', -2.8485, 104.2285, 'kota', 'Betung|Bukit|Lubuk Karet|Pulau Rajak|Rimba Asam|Rimba Terab|Sri Kembang|Suka Mulya|Taja Indah|Taja Mulya|Taja Raya I|Taja Raya II'],
      ['bya_suaktapeh', 'Suak Tapeh', -2.8185, 104.3185, 'mulus', 'Air Senggeris|Bengkuang|Biyuku|Durian Daun|Lubuk Lancang|Meranti|Rimba Terap|Sedang|Suka Raja|Talang Ipuh|Tanjung Laut'],
      ['bya_sembawa', 'Sembawa', -2.9385, 104.5185, 'mulus', 'Lalangan|Limau|Mainan|Muaradamai|Pulau Harapan|Pulau Muning|Purwosari|Rejodadi|Sako Makmur|Santani|Sembawa'],
      ['bya_rantau_bayur', 'Rantau Bayur', -3.0285, 104.4085, 'mulus', 'Kemang Bejalu|Lebung|Lubuk Rengas|Muara Abab|Pagar Bulan|Peldas|Penandingan|Rantau Bayur|Rantau Harapan|Sejagung|Semuntul|Sri Jaya|Suka Rela|Sungai Lilin|Sungai Naik|Sungai Pinang|Talang Kemang|Tanjung Menang Musi|Tanjung Pasir|Tanjung Tiga|Tebing Abang'],
      ['bya_pulau_rimau', 'Pulau Rimau', -2.6285, 104.3985, 'mulus', 'Banjar Sari|Buana Murti|Budi Asih|Dana Mulya|Majatra|Mukut|Nunggal Sari|Rawa Banda|Rukun Makmur|Sumber Mulyo|Sumber Rejeki|Tabuan Asri|Teluk Betung|Tirta Mulya|Wana Mukti|Wonosari|Ringin Harjo'],
      ['bya_selat_penuguan', 'Selat Penuguan', -2.5385, 104.4985, 'mulus', 'Bumi Rejo|Karang Manunggal|Kelapa Dua|Mekar Sari|Penuguan|Purwodadi|Ringin Harjo|Songo Makmur|Sumber Agung|Sumber Hidup|Sumber Mukti|Sumber Rejeki|Wonodadi|Wonosari|Gajah Mati|Karang Baru'],
      ['bya_tungkal_ilir', 'Tungkal Ilir', -2.3885, 104.4885, 'mulus', 'Bentayan|Bumi Serdang|Karang Anyar|Karang Asem|Karang Mulya|Kelapa Dua|Marga Rahayu|Panca Mulya|Sido Mulyo|Suka Jaya|Suka Karya|Suka Mulya|Suka Raja|Teluk Tenggulang'],
      ['bya_banyuasin2', 'Banyuasin II', -2.3585, 104.8885, 'pantai', 'Marga Sungsang|Muara Sungsang|Perajen Jaya|Rimau Sungsang|Sungsang I|Sungsang II|Sungsang III|Sungsang IV|Tanah Pilih|Tanjung Api-Api'],
      ['bya_karangagungilir', 'Karang Agung Ilir', -2.2685, 104.6485, 'mulus', 'Jati Sari|Karang Sari|Maju Ria|Mekar Sari|Sri Agung|Sumber Rejeki|Tabala Jaya'],
      ['bya_sumbermarga_telang', 'Sumber Marga Telang', -2.4485, 104.7685, 'mulus', 'Karang Anyar|Karang Baru|Muara Telang|Muara Telang Marga|Sri Tiga|Sumber Jaya|Talang Lubuk|Terusan Dalam|Terusan Muara|Terusan Tengah'],
      ['bya_muara_telang', 'Muara Telang', -2.5685, 104.7385, 'mulus', 'Marga Rahayu|Mekar Mukti|Mekar Sari|Mukti Jaya|Panca Mukti|Sumber Hidup|Sumber Mulya|Talang Indah|Talang Jaya|Talang Karya|Telang Jaya|Telang Karya|Telang Makmur|Telang Rejo|Upang Cemara|Upang Jaya'],
      ['bya_tanjung_lago', 'Tanjung Lago', -2.6785, 104.6685, 'mulus', 'Bangun Sari|Banyu Urip|Bunga Karang|Kuala Puntian|Manggar Raya|Mulya Sari|Purwosari|Sebalik|Sri Menanti|Suka Damai|Suka Tani|Sumber Mekar Mukti|Tanjung Lago|Telang Sari|Muara Sugih'],
      ['bya_muara_padang', 'Muara Padang', -2.6285, 105.0585, 'mulus', 'Air Gading|Daya Makmur|Daya Utama|Karang Anyar|Marga Sugihan|Muara Padang|Purwodadi|Sido Mulyo 18|Sido Mulyo 20|Sido Rejo|Sumber Makmur|Tanjung Baru|Tirta Jaya|Tirta Raharja|Tirtasari'],
      ['bya_muara_sugihan', 'Muara Sugihan', -2.5385, 104.9385, 'mulus', 'Argo Mulyo|Beringin Agung|Cendana|Daya Bangun Harjo|Daya Kesuma|Daya Murni|Ganjaran|Gilang Jaya|Indrapura|Jalur Mulya|Juru Taro|Kuala Sugihan|Marga Rukun|Mekarjaya|Rejosari|Sido Makmur|Sumber Mulyo|Timbul Jaya|Tirta Harja|Tirto Mulyo|Jati Sari|Sugih Waras'],
      ['bya_air_salek', 'Air Salek', -2.6985, 104.9685, 'mulus', 'Air Solok Batu|Bintaran|Damar Wulan|Enggal Rejo|Salek Agung|Salek Jaya|Salek Makmur|Salek Mukti|Salek Mulya|Sido Harjo|Srikaton|Sri Mulyo|Upang|Upang Marga'],
      ['bya_makarti_jaya', 'Makarti Jaya', -2.5585, 104.8585, 'mulus', 'Delta Upang|Makarti Jaya|Muara Baru|Pendowo Harjo|Pangkalan Makmur|Purwosari|Sungai Semut|Tirta Kencana|Tirta Mulya|Upang Makmur|Upang Mulya|Upang Karya'],
      ['bya_air_kumbang', 'Air Kumbang', -2.8785, 104.9585, 'mulus', 'Air Kumbang Bakti|Budi Mulya|Cinta Manis Baru|Kumbang Padang Permata|Muara Baru|Nusa Makmur|Panca Desa|Panca Mulya|Rimba Jaya|Sebokor|Sebubus|Sido Makmur|Teluk Tenggirik|Tirta Makmur|Cinta Manis Lama|Sido Mulyo'],
      ['bya_banyuasin1', 'Banyuasin I', -2.9785, 104.8885, 'kota', 'Cinta Manis Lama|Duren Ijo|Mariana|Mariana Ilir|Merah Mata|Pematang Palas|Perajen|Perambahan|Perambahan Baru|Pulau Borang|Sungai Gerong|Sungai Rebo|Tirto Sari'],
      ['bya_rambutan', 'Rambutan', -3.0985, 104.8685, 'mulus', 'Baru|Durian Gadis|Gelebak Dalam|Jakabaring Selatan|Kebon Sahang|Menten|Pangkalan Gelebak|Parit|Pelaju|Pulau Parang|Rambutan|Sako|Siju|Sungai Dua|Sungai Kedukan|Sungai Pinang|Tanah Lembak|Tanjung Kerang|Tanjung Merbu|Tanjung Sakti']
    ]),

    /* 15. Kabupaten Ogan Komering Ulu / OKU (Baturaja) — 13 Kecamatan (157 Desa/Kelurahan) */
    oku: bangun(P, 'Kab. Ogan Komering Ulu', [
      ['oku_baturajatimur', 'Baturaja Timur', -4.1285, 104.1885, 'kota', 'Air Paoh|Baturaja Lama|Baturaja Permai|Kemala Raja|Kemelak Bindung Langit|Pasar Baru|Sekar Jaya|Sepancar Lawang Kulon|Sukajadi|Sukaraya|Tanjung Baru|Tanjung Kemala|Terusan'],
      ['oku_baturajabarat', 'Baturaja Barat', -4.1185, 104.1485, 'kota', 'Air Gading|Batu Putih|Karang Agung|Karang Endah|Laya|Pusar|Saung Naga|Sukamaju|Talang Jawa|Tanjung Agung|Tanjung Karang|Tanjung Karangan'],
      ['oku_lubukbatang', 'Lubuk Batang', -3.9685, 104.2485, 'mulus', 'Air Wall|Bandar Agung|Banuayu|Belatung|Gunung Meraksa|Karta Mulia|Kurup|Lubuk Batang Baru|Lubuk Batang Lama|Lunggaian|Markisa|Sumber Bahagia|Tanjung Dalam|Tanjung Manggus|Tanjung Aman'],
      ['oku_peninjauan', 'Peninjauan', -3.8185, 104.3885, 'mulus', 'Belimbing|Bindu|Durian|Espetiga|Karang Dapo|Kedondong|Kepayang|Lubuk Kemiling|Lubuk Rukam|Makarti Jaya|Makartitama|Mendala|Mitra Kencana|Panji Jaya|Peninjauan|Saung Naga'],
      ['oku_kedatonpeninjauan', 'Kedaton Peninjauan Raya', -3.7785, 104.4685, 'mulus', 'Bunglai|Kampung Baru|Kedaton|Kedaton Timur|Lubuk Kemiling|Rantau Panjang|Sinar Kedaton|Suka Pindah'],
      ['oku_sinarpeninjauan', 'Sinar Peninjauan', -3.8885, 104.3585, 'mulus', 'Karya Jaya|Karya Mukti|Marga Bakti|Marga Mulya|Sri Mulya|Tanjung Makmur'],
      ['oku_sosohbuayrayap', 'Sosoh Buay Rayap', -4.2385, 104.2485, 'bukit', 'Bandar|Kungkilan|Lubuk Baru|Lubuk Leban|Mekar Jaya|Mekar Sari|Negeri Sindang|Penantian|Penyandingan|Rantau Kumpai|Tungku Jaya'],
      ['oku_pengandonan', 'Pengandonan', -4.1185, 103.9385, 'bukit', 'Belambangan|Gunung Kuripan|Gunung Liwat|Gunung Meraksa|Kesambirata|Pengandonan|Semanding|Tangsi Lontar|Tanjung Pura|Tanjung Sari|Tanjungan|Ujan Mas'],
      ['oku_semidangaji', 'Semidang Aji', -4.0885, 103.9985, 'bukit', 'Banjarsari|Batang Hari|Bedegung|Guna Makmur|Kebun Jati|Nyiur Sayak|Padang Bindu|Pandan Dulang|Panggal-Panggal|Panai Makmur|Pengaringan|Raksa Jiwa|Seleman|Singapura|Suka Merindu|Sukarami|Tanjung Kurung|Tebing Kampung|Tubohan|Ulak Pandan|Kebun Agung'],
      ['oku_uluogan', 'Ulu Ogan', -4.1885, 103.8585, 'bukit', 'Belandang|Gunung Tiga|Kelumpang|Mendingin|Pedataran|Sukajadi|Ulak Lebar'],
      ['oku_muarajaya', 'Muara Jaya', -4.1485, 103.8985, 'bukit', 'Beringin|Karang Lantang|Kemala Jaya|Lubuk Tupak|Lumpatan|Muara Saeh|Surau'],
      ['oku_lengkiti', 'Lengkiti', -4.2685, 104.0685, 'bukit', 'Bandar Jaya|Bumi Kawa|Bunga Tanjung|Fajar Jaya|Gedung Pakuon|Karang Endah|Lubuk Hara|Lubuk Dalam|Pajar Bulan|Pagar Dewa|Segara Kembang|Simpang Empat|Sukaraja|Sundung|Tanjung Agung|Tanjung Lengkayap|Tihang|Tualang|Umpam|Wai Heling|Lubuk Nipis|Suka Negeri'],
      ['oku_lubukraja', 'Lubuk Raja', -4.0685, 104.2985, 'mulus', 'Batu Marta I|Batu Marta II|Batu Raden|Battumarta|Lekis Rejo|Lubuk Banjar|Marta Jaya']
    ]),

    /* 16. Kabupaten Ogan Komering Ulu Timur / OKU Timur (Martapura) — 20 Kecamatan (312 Desa/Kelurahan) */
    okutimur: bangun(P, 'Kab. OKU Timur', [
      ['okut_martapura', 'Martapura', -4.3185, 104.3485, 'kota', 'Bukit Sari|Dusun Martapura|Keromongan|Kota Baru|Kota Baru Barat|Kota Baru Selatan|Paku Sengkunyit|Pasar Martapura|Perjaya|Perjaya Barat|Sukomulyo|Sungai Tuha Jaya|Tanjung Kemala|Tanjung Kemala Barat|Tebat Sari|Veteran Jaya'],
      ['okut_bungamayang', 'Bunga Mayang', -4.3885, 104.3885, 'mulus', 'Baturaja Bungin|Negeri Ratu|Negeri Ratu Baru|Peracak|Sabahlioh|Suka Baru|Tulang Bawang|Tunas Peracak'],
      ['okut_jayapura', 'Jayapura', -4.3685, 104.2885, 'mulus', 'Bunga Mayang|Condong|Jaya Pura|Kambang|Mendah|Peracak Jaya|Tumijaya|Way Salak'],
      ['okut_buaypemuka_peliung', 'Buay Pemuka Peliung', -4.2385, 104.4585, 'mulus', 'Bantan|Bantan Pelita|Bandar Jaya|Banuayu|Banumas|Negeri Agung|Negeri Agung Jaya|Negeri Pakuan|Pahang Asri|Pemeteung Basuki|Pulau Negara|Saung Dadi|Trantang Sakti'],
      ['okut_madangsuku1', 'Madang Suku I', -4.0585, 104.5885, 'mulus', 'Agung Jati|Gunung Terang|Harjomulyo|Jaya Bakti|Jatisari|Karang Binangun|Karang Binangun II|Karta Mulya|Mendayun|Mengulak|Rasuan|Rasuan Darat|Simpang Karta Mulya'],
      ['okut_madangsuku2', 'Madang Suku II', -4.1185, 104.5085, 'mulus', 'Banjar Sari|Dadi Mulyo|Jati Mulyo II|Kalirejo|Karang Negara|Kerta Negara|Kota Negara|Kota Negara Timur|Margo Tani|Pandan Agung|Pandan Jaya|Riang Bandung|Riang Bandung Ilir|Sri Kencana|Sri Mulyo|Suka Negara|Talang Giring|Tanjung Sari|Rasuan Baru'],
      ['okut_madangsuku3', 'Madang Suku III', -4.0985, 104.4285, 'mulus', 'Batumarta VI|Batumarta X|Bandung Jaya|Bina Amarta|Karya Makmur|Marta V Jaya|Nikan|Suka Damai|Surabaya|Wana Bakti'],
      ['okut_semendawaibarat', 'Semendawai Barat', -3.9685, 104.6485, 'mulus', 'Adu Manis|Betung|Betung Timur|Kangkung|Kangkung Ilir|Menanga Besar|Menanga Sari|Menanga Tengah|Sri Tanjung|Suka Negeri|Tanjung Kukuh|Tanjung Mas'],
      ['okut_semendawaisuku3', 'Semendawai Suku III', -4.0285, 104.7285, 'mulus', 'Cahaya Negeri|Gunung Sugih|Jaya Mulya|Karang Endah|Karang Marga|Karya Bakti|Krui|Margo Dadi|Mujo Rahayu|Nusa Agung|Nusa Bakti|Nusa Bali|Nusa Jaya|Nusa Maju|Nusa Raya|Nusa Tenggara|Nusa Tunggal|Sriwangi|Sriwangi Ulu|Taman Agung|Taman Harjo|Taman Mulyo|Taraman|Taraman Jaya|Triyoso'],
      ['okut_semendawaitimur', 'Semendawai Timur', -3.9885, 104.8185, 'mulus', 'Bawang Tikar|Bungin Jaya|Burnai Jaya|Burnai Mulya|Harapan Jaya|Karang Anyar|Karang Melati|Karang Menjangan|Karang Mulya|Kota Mulya|Kota Tanah|Melati Jaya|Melati Agung|Mulya Jaya|Nirwana|Tulung Harapan|Wanasari|Bumi Agung'],
      ['okut_cempaka', 'Cempaka', -3.8685, 104.6485, 'mulus', 'Campang Tiga Ilir|Campang Tiga Jaya|Campang Tiga Ulu|Cempaka|Gunung Batu|Gunung Jati|Harisan Jaya|Kuripan|Meluai Indah|Negeri Sakti|Sukabumi|Sukaraja|Ulak Baru'],
      ['okut_buaymadang', 'Buay Madang', -4.2385, 104.5685, 'mulus', 'Aman Jaya|Cipta Muda|Ganjar Agung|Kurungan Nyawa|Kurungan Nyawa I|Kurungan Nyawa II|Kurungan Nyawa III|Muda Sentosa|Mulyo Agung|Pisang Jaya|Sridadi|Sukaraja|Sukaraja Tuha|Sumber Agung|Tanjung Bulan|Tebat Jaya|Way Halom'],
      ['okut_buaymadangtimur', 'Buay Madang Timur', -4.1885, 104.6485, 'mulus', 'Bangun Harjo|Banyu Mas Asri|Berasan Mulya|Bukit Mas|Bumi Agung|Karang Tengah|Kumpul Mulyo|Kumpul Rejo|Liman Sari|Metro Rejo|Pengandonan|Pengandonan Jaya|Rowodadi|Sri Bantolo|Suka Maju|Sukodadi|Sukoharjo|Sumber Asri|Sumber Harjo|Sumber Mulyo|Sumber Tani|Tambak Boyo|Tanjung Agung|Tanjung Mulya|Tanjung Sari|Tekorejo|Tokorejo|Rejodadi|Kedu'],
      ['okut_belitang', 'Belitang', -4.1185, 104.6485, 'kota', 'Bedilan|Gedung Rejo|Gumawang|Gunung Mas|Harjowinangun|Karang Kemiri|Mojosari|Pujorahayu|Serbaguna|Sidodadi|Sidogede|Sidomakmur|Sidomulyo|Sukajadi|Sukarami|Sukosari|Sumber Suko|Sumber Suko Jaya|Tanjung Raya|Tawang Rejo|Tegal Rejo|Triyoso|Trijaya'],
      ['okut_belitang2', 'Belitang II', -4.0885, 104.7685, 'mulus', 'Bangun Rejo|Batu Mas|Darma Buana|Karang Jaya|Karang Manik|Kemuning Jaya|Keli Rejo|Margo Mulyo|Purworejo|Purwosari|Raman Jaya|Sinar Bali|Sri Bantolo|Sumber Jaya|Sumber Rahayu|Sumber Rejo|Sumber Sari|Tanjung Kemuning|Tegal Besar|Tegal Sari|Toto Rejo'],
      ['okut_belitang3', 'Belitang III', -4.1685, 104.7685, 'mulus', 'Dadi Rejo|Dama Sari|Ganti Warno|Karang Jadi|Karang Sari|Karya Maju|Kutosari|Nusa Bakti|Nusa Jaya|Nusa Raya|Nusa Tunggal|Ringin Sari|Sari Guna|Sido Dadi|Sido Gede|Sido Mulyo|Sinar Rejo|Suka Negara|Sumber Rejo|Tri Karya'],
      ['okut_belitangjaya', 'Belitang Jaya', -4.1985, 104.7085, 'mulus', 'Argo Mulyo|Banjar Rejo|Giri Mulyo|Karsa Jaya|Karya Makmur|Madugondo|Margo Koyo|Panca Tunggal|Rejosari|Rejosari Jaya|Sidorejo|Sumber Agung|Windu Sari'],
      ['okut_belitangmadangraya', 'Belitang Madang Raya', -4.1685, 104.5885, 'mulus', 'Bangsa Negara|Jati Mulyo I|Karang Binangun|Lubuk Harjo|Marga Cinta|Mekarjaya|Pandansari|Pelita Jaya|Rantau Jaya|Tebing Sari Mulya|Tugu Harum|Tugu Mulyo|Tulung Sari|Yosowinangun'],
      ['okut_belitangmulya', 'Belitang Mulya', -4.0485, 104.6885, 'mulus', 'Mulyo Sari|Petanggan|Purwodadi|Rejo Sari|Sari Guna|Sido Waluyo|Sri Mulyo|Sribudaya|Sugi Waras|Sukoharjo|Tulung Sari|Ulak Buntar'],
      ['okut_buaypemukabangsaraja', 'Buay Pemuka Bangsa Raja', -4.2785, 104.5185, 'mulus', 'Anyar|Muncak Kabau|Pandan Sari|Rawa Sari|Sri Bunga|Surya Menang|Tiga Raja']
    ]),

    /* 17. Kabupaten Ogan Komering Ulu Selatan / OKU Selatan (Muaradua) — 19 Kecamatan (259 Desa/Kelurahan) */
    okuselatan: bangun(P, 'Kab. OKU Selatan', [
      ['okus_muaradua', 'Muaradua', -4.5385, 104.0785, 'kota', 'Batu Belang II|Batu Belang Jaya|Bumi Agung|Datar|Gedung Lepihan|Gunung Tiga|Kisau|Mehanggin|Pasar Muaradua|Pelangki|Pendagan|Sukabanjar|Suka Raja II|Tangsi Agung'],
      ['okus_buayrawan', 'Buay Rawan', -4.5785, 104.1485, 'bukit', 'Bendi|Bumi Agung Jaya|Bumi Jaya|Gunung Cahya|Majar|Pekuwolan|Pelawi|Rantau Panjang|Ruos|Sukajaya|Tanjung Baru'],
      ['okus_buaysandangaji', 'Buay Sandang Aji', -4.4585, 104.0785, 'bukit', 'Bunga Mas|Gunung Terang|Kenali|Kota Karang|Lubuk Liku|Madura|Negeri Agung|Negeri Batin|Negeri Cahya|Sukaraja I|Sukarami|Talang Baru|Tanjung Menang Ilir|Tanjung Menang Ulu|Tanjung Raya|Way Timah'],
      ['okus_tigasuku_buayrunjung', 'Buay Runjung', -4.4085, 104.0185, 'bukit', 'Bedeng Blambangan|Belambangan|Kagungan|Nagaraja|Padang Bindu|Padang Sari|Paninjauan|Perupus Blambangan|Saung Naga|Simpang Saga|Sukajadi Blambangan|Suka Bumi|Tanjung Jaya|Tanjung Lama'],
      ['okus_runjungagung', 'Runjung Agung', -4.3485, 103.9785, 'bukit', 'Air Baru|Bumi Genap|Gedung Nyapah|Gedung Wani|Karang Endah|Merpang|Penanggungan|Suka Negara|Tanjung Kurung'],
      ['okus_kisamtinggi', 'Kisam Tinggi', -4.3085, 103.8585, 'bukit', 'Air Alun|Bandar Alam|Berasang|Danau Rata|Gunung Megang|Kota Agung|Muara Payang|Padang Lay|Padang Bindu|Pajar Bulan|Pulau Panggung|Simpang Tiga|Singalaga|Siring Agung|Sugihan|Tanjung Tebat|Tenang|Ulak Pandan|Way Wangi'],
      ['okus_muaraduakisam', 'Muaradua Kisam', -4.3885, 103.7585, 'bukit', 'Alun Dua|Bandar Alam Baru|Bayur Tengah|Dusun Dalam|Gunung Gare|Lawang Agung|Muaradua Kisam|Pagar Dewa|Penantian|Penyandingan|Simpang Lubuk Dalam|Suka Raja|Sukarami|Tanjung Tebat|Tanjung Beringin|Ulak Agung Ilir|Ulak Agung Ulu|Sugihan'],
      ['okus_kisamilir', 'Kisam Ilir', -4.4585, 103.9085, 'bukit', 'Campang Jaya|Kebun Agung|Muara Sindang|Pengandonan|Pius|Pulau Kemiling|Simpang Campang|Siring Alam|Tanjung Jati'],
      ['okus_pulauberingin', 'Pulau Beringin', -4.4585, 103.6385, 'bukit', 'Anugerah Kemu|Aromantai|Gunung Batu|Kemu|Kemu Ulu|Pagar Agung|Pematang Ogan|Pulau Beringin|Pulau Beringin Utara|Simpang Pancur|Tanjung Bulan|Tanjung Bulan Ulu|Tanjung Kari'],
      ['okus_sindangdanau', 'Sindang Danau', -4.4285, 103.5285, 'bukit', 'Muara Sindang Ilir|Muara Sindang Tengah|Muara Sindang Ulu|Pematang Danau|Tanjung Harapan|Tebat Layang|Ulu Danau'],
      ['okus_sungaiare', 'Sungai Are', -4.5385, 103.5985, 'bukit', 'Cukoh Nau|Guntung Jaya|Pecah Pinggan|Pulau Kemuning|Sebaja|Simpang Luas|Tanah Pilih|Ujan Mas'],
      ['okus_mekakauilir', 'Mekakau Ilir', -4.6485, 103.7185, 'bukit', 'Air Baru|Bunut|Galang Tinggi|Kemang Bandung|Kota Baru|Kota Dalam|Perean|Pulau Duku|Selabung Belimbing Jaya|Sinar Marga|Sri Menanti|Sukaraja|Tanjung Besar|Teluk Agung|Kepayang'],
      ['okus_bandingagung', 'Banding Agung', -4.8185, 103.9185, 'bukit', 'Air Rupik|Bandar Agung Ranau|Banding Agung|Bumi Agung|Karang Indah|Mekar Sari|Penantian|Rantau Nipis|Sido Dadi|Sinar Napalan|Sugih Waras|Sukamaju|Sumber Makmur|Surabaya|Surabaya Timur|Talang Merbau|Tangsi Agung|Tanjung Agung|Tanjung Harapan|Terap Mulia|Way Relai'],
      ['okus_warkukranauselatan', 'Warkuk Ranau Selatan', -4.9285, 103.9785, 'bukit', 'Banding Agung|Bedeng Tiga|Bumi Agung|Gunung Aji|Gunung Raya|Kiara|Kota Batu|Mekar Sari|Pagar Dewa|Pilla|Remanam Jaya|Segigok Raya|Sukajaya|Tanjung Baru|Tanjung Jati|Way Wangi Seminung'],
      ['okus_buaypematangriburanautengah', 'Buay Pematang Ribu Ranau Tengah', -4.8685, 103.8585, 'bukit', 'Gedung Baru|Hangkusa|Jepara|Karta Mulya|Kota Bumi|Padang Ratu|Pakusengkunyit|Simpang Sender|Simpang Sender Selatan|Simpang Sender Tengah|Simpang Sender Timur|Simpang Sender Utara|Subik|Suka Bumi|Sukamarga|Sukarami|Sumber Jaya|Sumber Mulya|Tanjung Kemala|Tanjung Sari|Tanjung Setia|Way Relai'],
      ['okus_buaypemaca', 'Buay Pemaca', -4.6485, 104.0485, 'bukit', 'Air Kelian|Danau Jaya|Durian Sembilan|Karet Jaya|Kembang Tinggi|Kota Way|Mekar Jaya|Sido Rahayu|Sinar Baru|Sinar Danau|Sipin|Sri Menanti|Sumber Ringin|Sumber Raya|Talang Padang|Tanjung Baru|Tanjung Durian|Tanjung Jaya|Tanjung Menang|Tanjung Sari|Tunas Jaya|Serakat Jaya'],
      ['okus_simpang', 'Simpang', -4.5385, 104.2485, 'mulus', 'Karang Agung|Lubuk Liku|Simpang Agung|Simpangan|Sinar Mulyo|Tanjung Sari|Bungin Campang'],
      ['okus_tigadihaji', 'Tiga Dihaji', -4.4685, 104.1885, 'bukit', 'Karang Pendeta|Kota Agung|Kuripan|Kuripan II|Peninggiran|Sukabumi|Sukarena|Surabaya'],
      ['okus_beringingraya', 'Beringin Raya', -4.4885, 104.1485, 'bukit', 'Batu Mas|Cukoh Nau|Gajah Mati|Gedung Baru|Kagungan|Karang Agung|Kemang|Kota Batu|Tanjung Kurung']
    ])
  };

  var PENDUDUK = {
    palembang: 1742100,
    prabumulih: 203800,
    pagaralam: 149200,
    lubuklinggau: 241800,
    oganilir: 438500,
    oki: 794600,
    muaraenim: 641200,
    pali: 204900,
    lahat: 446800,
    empatlawang: 348200,
    musirawas: 412400,
    muratara: 196800,
    muba: 668900,
    banyuasin: 862400,
    oku: 382600,
    okutimur: 678500,
    okuselatan: 424700
  };

  var KORIDOR = {
    palembang: {
      nama: 'Koridor Lintas Timur & Tol Trans-Sumatera Sumsel',
      rute: 'Bayung Lencir – Sungai Lilin – Pangkalan Balai – Palembang – Indralaya – Kayuagung – Mesuji',
      panjangKm: 336,
      utama: 'Jalur utama Lintas Timur & Tol Palindra–Kapalbetung–Kayuagung penghubung Jambi, Palembang, dan Lampung'
    },
    tengah: {
      nama: 'Koridor Lintas Tengah & Bukit Barisan Sumsel',
      rute: 'Rupit – Lubuklinggau – Tebing Tinggi – Lahat – Pagar Alam – Muara Enim – Baturaja – Martapura – Muaradua',
      panjangKm: 485,
      utama: 'Rute pegunungan, tambang batubara Tanjung Enim, Gunung Dempo, hingga Danau Ranau di perbatasan Bengkulu–Lampung'
    },
    prabu: {
      nama: 'Koridor Tol Indralaya–Prabumulih & PALI',
      rute: 'Palembang – Indralaya – Prabumulih – Talang Ubi (PALI) – Muara Enim',
      panjangKm: 158,
      utama: 'Jalur cepat tol Palindra–Prabumulih dan sentra migas-batubara menuju jantung ekonomi Sumsel'
    }
  };

  var MASJID = {
    palembang: [
      { nama: 'Masjid Agung Sultan Mahmud Badaruddin Jayo Wikramo', kota: 'Kota Palembang', kec: 'Bukit Kecil', ket: 'Masjid agung bersejarah peninggalan Kesultanan Palembang Darussalam di tepi Jembatan Ampera' },
      { nama: 'Masjid Cheng Ho Palembang', kota: 'Kota Palembang', kec: 'Jakabaring', ket: 'Masjid unik perpaduan arsitektur Tionghoa, Nusantara, dan Timur Tengah' },
      { nama: 'Masjid Agung An-Nur Indralaya', kota: 'Kab. Ogan Ilir', kec: 'Indralaya', ket: 'Masjid megah kebanggaan masyarakat Ogan Ilir di kawasan terpadu Tanjung Senai' },
      { nama: 'Masjid Agung Kayuagung', kota: 'Kab. Ogan Komering Ilir', kec: 'Kayu Agung', ket: 'Pusat syiar Islam di tepian Sungai Komering dan jalur lintas timur Sumatera' },
      { nama: 'Masjid Agung Prabumulih', kota: 'Kota Prabumulih', kec: 'Prabumulih Timur', ket: 'Masjid raya berornamen megah di Kota Nanas Prabumulih' },
      { nama: 'Masjid Agung As-Salam Lubuklinggau', kota: 'Kota Lubuklinggau', kec: 'Lubuklinggau Barat II', ket: 'Ikon wisata religi di gerbang barat Sumatera Selatan dengan menara pandang' },
      { nama: 'Masjid Agung Baiturrahman Sekayu', kota: 'Kab. Musi Banyuasin', kec: 'Sekayu', ket: 'Masjid megah di pusat Kota Sekayu tepian Sungai Musi' },
      { nama: 'Masjid Agung Islamic Center Baturaja', kota: 'Kab. Ogan Komering Ulu', kec: 'Baturaja Timur', ket: 'Pusat kegiatan keislaman masyarakat OKU di tepian Sungai Ogan' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('sumsel', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'sumsel', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
