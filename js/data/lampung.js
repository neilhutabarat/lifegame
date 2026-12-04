/* lampung.js — Data wilayah LENGKAP Provinsi Lampung (15 Kab/Kota: 2 Kota, 13 Kabupaten · 228 Kecamatan · 2.642 Desa/Kelurahan asli + GPS + medan + Bakauheni + koridor + masjid ikonik). */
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
  var P = 'Lampung';

  var DATA = {
    /* 1. Kota Bandar Lampung — 20 Kecamatan (125 Desa/Kelurahan) */
    lampung: bangun(P, 'Kota Bandar Lampung', [
      ['bdl_telukbetungbarat', 'Teluk Betung Barat', -5.3887, 105.2168, 'kota', 'Bakung|Kuripan|Negeri Olok Gading|Sukarame II|Batu Putuk'],
      ['bdl_telukbetungtimur', 'Telukbetung Timur', -5.5238, 105.2693, 'kota', 'Sukamaju|Keteguhan|Kota Karang|Perwata|Way Tataan|Kota Karang Raya'],
      ['bdl_telukbetungselatan', 'Teluk Betung Selatan', -5.326, 105.3401, 'kota', 'Gedong Pakuon|Talang|Pesawahan|Teluk Betung|Sumur Putri|Gunung Mas'],
      ['bdl_bumiwaras', 'Bumi Waras', -5.4579, 105.0985, 'kota', 'Kangkung|Bumi Waras|Bumi Raya|Sukaraja|Garuntang'],
      ['bdl_panjang', 'Panjang', -5.4426, 105.2821, 'kota', 'Panjang Selatan|Panjang Utara|Pidada|Karang Maritim|Way Lunik|Ketapang|Ketapang Kuala'],
      ['bdl_tanjungkarangtimur', 'Tanjung Karang Timur', -5.3713, 105.2454, 'kota', 'Kota Baru|Tanjung Agung|Kebon Jeruk|Sawah Lama|Sawah Brebes'],
      ['bdl_kedamaian', 'Kedamaian', -5.5135, 105.2172, 'kota', 'Tanjung Gading|Tanjung Raya|Kedamaian|Kalibalau Kencana|Tanjung Baru|Bumi Kedamaian|Tanjung Agung Raya'],
      ['bdl_telukbetungutara', 'Teluk Betung Utara', -5.3846, 105.3831, 'kota', 'Kupang Kota|Kupang Teba|Kupang Raya|Sumur Batu|Gulak Galik|Pengajaran'],
      ['bdl_tanjungkarangpusat', 'Tanjung Karang Pusat', -5.3662, 105.1085, 'kota', 'Durian Payung|Gotong Royong|Palapa|Kaliawi|Kelapa Tiga|Pasir Gintung|Kaliawi Persada'],
      ['bdl_enggal', 'Enggal', -5.4518, 105.2716, 'kota', 'Gunung Sari|Tanjung Karang|Pelita|Enggal|Rawa Laut|Pahoman'],
      ['bdl_tanjungkarangbarat', 'Tanjung Karang Barat', -5.372, 105.279, 'kota', 'Susunan Baru|Sukadana Ham|Sukajawa|Gedong Air|Segala Mider|Sukajawa Baru|Kelapa Tiga Permai'],
      ['bdl_kemiling', 'Kemiling', -5.4768, 105.1788, 'kota', 'Sumber Agung|Kedaung|Pinang Jaya|Beringin Raya|Sumber Rejo|Kemiling Permai|Sumberrejo Sejahtera|Beringin Jaya|Kemiling Raya'],
      ['bdl_langkapura', 'Langkapura', -5.4571, 105.388, 'kota', 'Bilabong Jaya|Langkapura|Langkapura Baru|Gunung Terang|Gunung Agung'],
      ['bdl_kedaton', 'Kedaton', -5.2942, 105.1661, 'kota', 'Sukamenanti|Sidodadi|Surabaya|Kedaton|Sukamenanti Baru|Penengahan|Penengahan Raya'],
      ['bdl_rajabasa', 'Rajabasa', -5.454, 105.2578, 'pantai', 'Gedong Meneng|Rajabasa|Rajabasa Raya|Rajabasa Jaya|Gedong Meneng Baru|Rajabasa Pemuka|Rajabasa Nunyai'],
      ['bdl_tanjungsenang', 'Tanjung Senang', -5.3905, 105.3069, 'kota', 'Labuhan Dalam|Tanjung Senang|Way Kandis|Perumnas Way Kandis|Pematang Wangi'],
      ['bdl_labuhanratu', 'Labuhan Ratu', -5.4253, 105.1661, 'kota', 'Labuhan Ratu|Kampung Baru|Sepang Jaya|Labuhan Ratu Raya|Kota Sepang|Kampung Baru Raya'],
      ['bdl_sukarame', 'Sukarame', -5.5209, 105.3531, 'kota', 'Sukarame|Way Dadi|Korpri Jaya|Way Dadi Baru|Korpri Raya|Sukarame Baru'],
      ['bdl_sukabumi', 'Sukabumi', -5.2644, 105.2534, 'kota', 'Sukabumi Indah|Sukabumi|Nusantara Permai|Campang Raya|Campang Jaya|Way Gubak|Way Laga'],
      ['bdl_wayhalim', 'Way Halim', -5.4484, 105.245, 'kota', 'Jagabaya I|Jagabaya II|Jagabaya III|Gunung Sulah|Way Halim Permai|Perumnas Way Halim']
    ]),
    /* 2. Kota Metro — 5 Kecamatan (22 Desa/Kelurahan) */
    metro: bangun(P, 'Kota Metro', [
      ['mtr_metroselatan', 'Metro Selatan', -5.0725, 105.2625, 'kota', 'Sumbersari|Rejomulyo|Margodadi|Margorejo'],
      ['mtr_metrobarat', 'Metro Barat', -5.2076, 105.315, 'kota', 'Mulyojati|Mulyosari|Ganjaragung|Ganjarasri'],
      ['mtr_metrotimur', 'Metro Timur', -5.0098, 105.3858, 'kota', 'Tejosari|Tejoagung|Iringmulyo|Yosorejo|Yosodadi'],
      ['mtr_metropusat', 'Metro Pusat', -5.1417, 105.1442, 'kota', 'Metro|Imopuro|Hadimulyo Barat|Hadimulyo Timur|Yosomulyo'],
      ['mtr_metroutara', 'Metro Utara', -5.1264, 105.3278, 'kota', 'Banjarsari|Purwosari|Purwoasri|Karangrejo']
    ]),
    /* 3. Kab. Lampung Selatan — 17 Kecamatan (260 Desa/Kelurahan) */
    lampungselatan: bangun(P, 'Kab. Lampung Selatan', [
      ['lsl_natar', 'Natar', -5.688, 105.5543, 'pantai', 'Hajimena|Sidosari|Pemanggilan|Natar|Merak Batin|Krawang Sari|Muara Putih|Tanjungsari|Negara Ratu|Rejosari|Bumisari|Candi Mas|Pancasila|Sukadamai|Bandarejo|Purwosari|Rulung Raya|Brantiraya|Haduyang|Banjarnegeri|Mandah|Rulunghelok|Kali Sari|Wai Sari|Rulung Mulya|Rulung Sari'],
      ['lsl_jatiagung', 'Jati Agung', -5.8231, 105.6068, 'pantai', 'Way Huwi|Jatimulyo|Banjar Agung|Gedung Harapan|Gedung Agung|Margomulyo|Sidodadi Asri|Purwotani|Sumber Jaya|Margodadi|Margo Lestari|Marga Agung|Marga Kaya|Sinar Rejeki|Sidoharjo|Rejomulyo|Karang Anyar|Fajar Baru|Karang Sari|Karang Rejo|Margorejo'],
      ['lsl_tanjungbintang', 'Tanjung Bintang', -5.6253, 105.6776, 'pantai', 'Kali Asin|Lematang|Sabah Balau|Sukanegara|Galih Lunik|Serdang|Sinar Ogan|Budi Lestari|Jatibaru|Jati Indah|Trimulyo|Sindang Sari|Purwodadi Simpang|Way Galih|Rejomulyo|Srikaton'],
      ['lsl_tanjungsari', 'Tanjung Sari', -5.7572, 105.436, 'pantai', 'Sidomukti|Wawasan|Bangunsari|Mulyo Sari|Kertosari|Wonodadi|Purwodadi Dalam|Malang Sari'],
      ['lsl_katibung', 'Katibung', -5.7419, 105.6196, 'pantai', 'Tarahan|Karya Tunggal|Babatan|Pardasuka|Sukajaya|Tanjungratu|Tanjungagung|Tanjungan|Trans Tanjungan|Neglasari|Rangai Tri Tunggal|Sido Mekar'],
      ['lsl_merbaumataram', 'Merbau Mataram', -5.6706, 105.5829, 'pantai', 'Tanjung Baru|Baru Ranji|Karang Raja|Mekar Jaya|Suban|Merbau Mataram|Triharjo|Panca Tunggal|Talang Jawa|Lebungsari|Pujirahayu|Batuagung|Sinar Karya|Tanjung Harapan|Karang Jaya'],
      ['lsl_waysulan', 'Way Sulan', -5.8128, 105.5547, 'pantai', 'Pemulihan|Purwodadi|Sukamaju|Banjarsari|Karang Pucung|Talang Way Sulan|Sumberagung|Mekarsari'],
      ['lsl_sidomulyo', 'Sidomulyo', -5.6839, 105.7206, 'pantai', 'Suak|Siring Jaha|Budi Daya|Sukamaju|Sukamarga|Sidowaluyo|Sidorejo|Sidodadi|Seloretno|Kota Dalam|Sukabanjar|Talang Baru|Bandar Dalam|Campang Tiga|Sidomulyo|Banjar Suri'],
      ['lsl_candipuro', 'Candipuro', -5.6655, 105.446, 'pantai', 'Rantau Minyak|Sidoasri|Way Gelam|Candipuro/titiwangi|Trimomukti|Bumi Jaya|Rawa Selapan|Sinar Pasemah|Beringin Kencana|Banyumas|Cintamulya|Sinar Palembang|Karya Mulya Sari|Batuliman Indah'],
      ['lsl_waypanji', 'Way Panji', -5.7511, 105.6091, 'pantai', 'Sidoharjo|Sidomakmur|Sidoreno|Balinuraga'],
      ['lsl_kalianda', 'Kalianda', -5.6713, 105.6165, 'kota', 'Jondong|Tengkujuh|Pauh Tanjung Iman|Maja|Bumi Agung|Kalianda|Sumur Kumbang|Buah Berak|Kesugihan|Pematang|Kecapi|Babulang|Sukaratu|Palembapang|Tajimalela|Marga Catur|Suka Tani|Canggu|Kedaton|Way Urang|Merak Belantung|Gunung Terang|Munjuk Sempurna|Bulok|Agom|Negeri Pandan|Taman Agung|Wai Lubuk|Hara Banjar Manis'],
      ['lsl_rajabasa', 'Rajabasa', -5.7761, 105.5163, 'pantai', 'Tejang Pulau Sebesi|Hargo Pancoran|Kerinjing|Cugung|Batu Balak|Kunjir|Waymuli|Sukaraja|Rajabasa|Banding|Canti|Canggung|Betung|Tanjung Gading|Kota Guring|Wai Muli Timur'],
      ['lsl_palas', 'Palas', -5.7564, 105.7255, 'pantai', 'Tanjung Sari|Bangunan|Sukaraja|Suka Mulya|Sukabakti|Palas Pasemah|Palas Jaya|Pulau Tengah|Bandan Hurip|Palas Aji|Rejo Mulyo|Bali Agung|Bumi Daya|Bumi Restu|Tanjung Jaya|Bumi Asih|Mekar Mulya|Pematang Baru|Kali Rejo|Bumi Asri|Pulau Jaya'],
      ['lsl_sragi', 'Sragi', -5.5935, 105.5036, 'pantai', 'Bakti Rasa|Sukapura|Mandalasari|Sumber Sari|Margajasa|Kedaung|Sumber Agung|Kuala Sekampung|Bandar Agung|Margasari'],
      ['lsl_penengahan', 'Penengahan', -5.7533, 105.5953, 'pantai', 'Tanjung Heran|Pisang|Sukabaru|Tetaan|Sukajaya|Penengahan|Gayam|Gedungharta|Way Kalam|Padan|Kampungbaru|Banjarmasin|Klaten|Pasuruan|Ruang Tengah|Kelau|Taman Baru|Kuripan|Rawi|Belambangan|Kekiling|Gandri'],
      ['lsl_ketapang', 'Ketapang', -5.6898, 105.6444, 'pantai', 'Sumur|Ruguk|Tridarmayoga|Legundi|Ketapang|Bangun Rejo|Karang Sari|Sri Pendowo|Sumbernadi|Taman Sari|Kemukus|Lebung Nala|Sidoasih|Pematang Pasir|Berundung|Sidoluhur|Wai Sidomukti'],
      ['lsl_bakauheni', 'Bakauheni', -5.8698, 105.7524, 'pantai', 'Totoharjo|Kelawi|Bakauheni|Hata|Semanak']
    ]),
    /* 4. Kab. Pesawaran — 11 Kecamatan (144 Desa/Kelurahan) */
    pesawaran: bangun(P, 'Kab. Pesawaran', [
      ['psw_punduhpidada', 'Punduh Pidada', -5.388, 105.0143, 'pantai', 'Sukamaju|Bawang|Pagar Jaya|Pulau Legundi|Sukarame|Kota Jawa|Rusaba|Sukajaya Pidada|Batu Raja|Banding Agung|Bangun Rejo'],
      ['psw_margapunduh', 'Marga Punduh', -5.5231, 105.0668, 'pantai', 'Kampungbaru|Kekatang|Pekon Ampai|Kunyaian|Umbul Limus|Tajur|Penyandingan|Maja|Suka Jaya Punduh|Pulau Pahawang'],
      ['psw_padangcermin', 'Padang Cermin', -5.3253, 105.1376, 'pantai', 'Sanggi|Durian|Banjaran|Way Urang|Paya|Tambangan|Hanau Berak|Padang Cermin|Gayau|Trimulyo|Khepong Jaya'],
      ['psw_telukpandan', 'Teluk Pandan', -5.4572, 104.896, 'pantai', 'Batu Menyan|Gebang|Sidodadi|Hanura|Cilimus|Hurun|Sukajaya Lempasing|Munca|Tanjung Agung|Talang Mulyo'],
      ['psw_wayratai', 'Way Ratai', -5.4419, 105.0796, 'pantai', 'Sumber Jaya|Bunut Seberang|Ceringin Asri|Poncorejo|Gunung Rejo|Mulyosari|Wates Way Ratai|Bunut|Pesawaran Indah|Harapan Jaya'],
      ['psw_kedondong', 'Kedondong', -5.3706, 105.0429, 'pantai', 'Sukamaju|Waykepayang|Kedondong|Sinar Harapan|Tempel Rejo|Pasar Baru|Kerta Sana|Gunung Sugih|Babakan Loa|Pesawaran|Tebajawa|Harapan Jaya'],
      ['psw_waykhilau', 'Way Khilau', -5.5128, 105.0147, 'pantai', 'Bayas Jaya|Padang Cermin|Sukajaya|Penengahan|Tanjung Kerta|Kotajawa|Mada Jaya|Gunungsari|Kubu Batu|Tanjung Rejo'],
      ['psw_waylima', 'Way Lima', -5.3839, 105.1806, 'pantai', 'Gunungrejo|Cimanuk|Sukamandi|Way Harong|Margodadi|Tanjung Agung|Kotadalam|Baturaja|Sindang Garut|Sidodadi|Gedung Dalam|Pekondoh|Pekondoh Gedung|Banjar Negeri|Padang Manis|Paguyuban'],
      ['psw_gedungtataan', 'Gedung Tataan', -5.3655, 104.906, 'pantai', 'Padang Ratu|Cipadang|Pampangan|Waylayap|Sukadadi|Bogorejo|Sukaraja|Gedung Tataan|Kutoarjo|Karang Anyar|Bagelen|Kebagusan|Wiyono|Tamansari|Bernung|Sungai Langka|Negeri Sakti|Kurungannyawa|Sukabanjar'],
      ['psw_negerikaton', 'Negeri Katon', -5.4511, 105.0691, 'pantai', 'Purworejo|Kagunganratu|Pujorahayu|Kalirejo|Tanjung Rejo|Negerikatun|Negarasaka|Pejambon|Halangan Ratu|Trisno Maju|Lumbi Rejo|Roworejo|Sidomulyo|Poncokresno|Tri Rahayu|Sinarbandung|Bangun Sari|Karangrejo|Negeri Ulangan Jaya'],
      ['psw_tegineneng', 'Tegineneng', -5.3713, 105.0765, 'pantai', 'Kresno Widodo|Gedung Gumanti|Kejadian|Bumiagung|Batang Hari Ogan|Rejoagung|Kota Agung|Negara Ratuwates|Gunung Sugih Baru|Margo Mulyo|Trimulyo|Sinar Jati|Margo Rejo|Gerning|Panca Bakti|Sriwedari']
    ]),
    /* 5. Kab. Pringsewu — 9 Kecamatan (131 Desa/Kelurahan) */
    pringsewu: bangun(P, 'Kab. Pringsewu', [
      ['prs_pardasuka', 'Pardasuka', -5.318, 104.9343, 'mulus', 'Selapan|Kedaung|Suka Negeri|Rantau Tijang|Pardasuka|Tanjung Rusia|Wargo Mulyo|Pujodadi|Sukorejo|Sidodadi|Pardasuka Timur|Tanjung Rusia Timur|Pardasuka Selatan'],
      ['prs_ambarawa', 'Ambarawa', -5.4531, 104.9868, 'mulus', 'Kresnomulyo|Sumber Agung|Ambarawa|Ambarawa Barat|Tanjung Anom|Jati Agung|Margodadi|Ambarawa Timur'],
      ['prs_pagelaran', 'Pagelaran', -5.2553, 105.0576, 'mulus', 'Candi Retno|Tanjung Dalam|Way Ngisom|Karangsari|Gumuk Mas|Patoman|Pagelaran|Sukaratu|Sukawangi|Lugusari|Panutan|Bumi Ratu|Gemah Ripah|Pamenang|Pasir Ukir|Gumuk Rejo|Puji Harjo|Padang Rejo|Sidodadi|Sumber Rejo|Ganjaran|Bumi Rejo'],
      ['prs_pagelaranutara', 'Pagelaran Utara', -5.3872, 104.816, 'mulus', 'Fajar Baru|Kemilin|Neglasari|Sumber Bandung|Giri Tunggal|Margosari|Fajar Mulia|Madaraya|Gunung Raya|Way Kunir'],
      ['prs_pringsewu', 'Pringsewu', -5.3719, 104.9996, 'kota', 'Margakaya|Waluyojati|Pajar Esuk|Sidoharjo|Podomoro|Bumi Arum|Pajar Agung|Pringsewu Utara|Pringsewu Selatan|Pringsewu Barat|Pringsewu Timur|Rejosari|Bumi Ayu|Podosari|Fajar Agung Barat'],
      ['prs_gadingrejo', 'Gading Rejo', -5.3006, 104.9629, 'mulus', 'Parerejo|Blitarejo|Panjerejo|Bulukarto|Wates|Bulurejo|Tambak Rejo|Wonodadi|Gading Rejo|Tegalsari|Tulung Agung|Jogyakarta|Kediri|Mataram|Wonosari|Klaten|Wates Timur|Wates Selatan|Gading Rejo Timur|Gading Rejo Utara|Tambah Rejo Barat|Yogyakarta Selatan|Wonodadi Utara'],
      ['prs_sukoharjo', 'Sukoharjo', -5.4428, 104.9347, 'mulus', 'Sinar Baru|Sukoharjo I|Sukoharjo II|Sukoharjo IV|Panggung Rejo|Pandansari|Pandan Surat|Sukoharjo III|Keputran|Sukoyoso|Siliwangi|Waringinsari Barat|Pandansari Selatan|Sinar Baru Timur|Panggung Rejo Utara|Sukoharjo III Barat'],
      ['prs_banyumas', 'Banyumas', -5.3139, 105.1006, 'mulus', 'Waya Krui|Sri Rahayu|Nusa Wungu|Sukamulya|Banjarejo|Sriwungu|Banyuwangi|Banyumas|Sinar Mulia|Mulyorejo|Banyu Urip'],
      ['prs_adiluwih', 'Adi Luwih', -5.2955, 104.826, 'mulus', 'Sinar Waya|Bandung Baru|Waringinsari Timur|Tritunggal Mulya|Enggal Rejo|Sukoharum|Adi Luwih|Purwodadi|Srikaton|Tunggul Pawenang|Bandung Baru Barat|Toto Karto|Kuta Waringin']
    ]),
    /* 6. Kab. Tanggamus — 20 Kecamatan (302 Desa/Kelurahan) */
    tanggamus: bangun(P, 'Kab. Tanggamus', [
      ['tgm_wonosobo', 'Wonosobo', -5.448, 104.5843, 'gunung', 'Karang Anyar|Kalirejo|Dadirejo|Banyu Urip|Wonosobo|Soponyono|Bandar Kejadian|Way Panas|Sinar Saudara|Sridadi|Lakaran|Padang Ratu|Parda Suka|Tanjung Kurung|Padang Manis|Kejadian|Dadisari|Kalisari|Banjar Negoro|Pekon Balak|Kunyayan|Banjarsari|Negeri Ngarip|Sampang Turus|Way Liwok|Sumur Tujuh|Dadi Mulyo|Sri Melati'],
      ['tgm_semaka', 'Semaka', -5.5831, 104.6368, 'gunung', 'Tugu Papak|Karang Rejo|Garut|Sido Dadi|Kaca Pura|Tugu Rejo|Bangun Rejo|Sukaraja|Sedayu|Kanoman|Sudimoro|Sudimoro Bangun|Way Kerap|Sri Purnomo|Sri Kuncoro|Sri Katon|Parda Waras|Karang Agung|Sido Mulyo|Tulung Asahan|Margo Mulyo|Suka Jaya'],
      ['tgm_bandarnegerisemuong', 'Bandar Negeri Semuong', -5.3853, 104.7076, 'gunung', 'Negeri Agung|Bandar Sukabumi|Sanggi|Raja Basa|Gunung Doh|Banding|Atar Lebar|Simpang Bayur|Sanggi Unggak|Sinar Bangun|Tulung Sari'],
      ['tgm_kotaagung', 'Kota Agung', -5.5172, 104.466, 'kota', 'Negeri Ratu|Penanggungan|Terdana|Baros|Pasar Madang|Kuripan|Kelungu|Pardasuka|Teratas|Kusa|Terbaya|Kedamaian|Kota Agung|Kota Batu|Campang Tiga|Bentengan Jaya'],
      ['tgm_pematangsawa', 'Pematang Sawa', -5.5019, 104.6496, 'gunung', 'Tampang|Kaur Gading|Tirom|Way Nipah|Guring|Betung|Tanjungan|Teluk Brak|Karang Brak|Pesanguan|Way Asahan|Tampang Muda|Kampung Baru|Matanda'],
      ['tgm_kotaagungtimur', 'Kota Agung Timur', -5.4306, 104.6129, 'kota', 'Teba|Karta|Tanjung Anom|Umbul Buah|Kagungan|Suka Banjar|Menggala|Mulang Maya|Kampung Baru|Batu Keramat|Talang Rejo|Tanjung Jati'],
      ['tgm_kotaagungbarat', 'Kota Agung Barat', -5.5728, 104.5847, 'kota', 'Belu|Negara Batin|Banjar Masin|Kanyangan|Kali Miring|Payung|Maja|Pulau Benawang|Gedung Jambu|Kandang Besi|Teba Bunuk|Way Gelang|Tela Gening|Kesugihan|Pajajaran|Tanjung Agung'],
      ['tgm_pulaupanggung', 'Pulau Panggung', -5.4439, 104.7506, 'gunung', 'Talang Beringin|Gunung Megang|Tanjung Rejo|Tanjung Begelung|Sinar Mulyo|Kemuning|Gedung Agung|Penantian|Muara Dua|Tekad|Pulau Panggung|Way Ilahan|Gunung Meraksa|Batu Bedil|Air Bakoman|Sumber Mulya|Sindang Marga|Talang Jawa|Tanjung Gunung|Sinar Mancak|Sri Menganten'],
      ['tgm_ulubelu', 'Ulubelu', -5.4255, 104.476, 'gunung', 'Datarajan|Gunungtiga|Karangrejo|Pagaralam Ulubelu|Muaradua Ulubelu|Ngarip|Penantian Ulubelu|Gunungsari|Sirnagalih|Ulu Semong|Rejosari|Sukamaju|Tanjung Baru|Sinar Banten|Air Abang|Petay Kayu'],
      ['tgm_airnaningan', 'Air Naningan', -5.5111, 104.6391, 'gunung', 'Way Harong|Air Kubang|Karang Sari|Sidomulyo|Air Naningan|Sinar Jawa|Datar Lebuay|Batu Tegi|Sinar Sekampung|Margo Mulyo'],
      ['tgm_talangpadang', 'Talang Padang', -5.4313, 104.6465, 'gunung', 'Kalibening|Kejayaan|Sukabumi|Sukanegeri Jaya|Banjarsari|Singosari|Sinar Banten|Sukarame|Banding Agung|Talang Padang|Suka Negeri|Suka Bandung|Suka Merindu|Sinar Semendo|Negeri Agung|Sinar Petir|Way Halom|Talang Sepuh|Sinar Harapan|Sinar Betung'],
      ['tgm_sumberejo', 'Sumberejo', -5.5361, 104.5463, 'gunung', 'Margoyoso|Dadapan|Simpang Kanan|Margodadi|Argopeni|Sumber Mulyo|Wonoharjo|Tegal Binangun|Sumberrejo|Sidomulyo|Kebumen|Argomulyo|Sidorejo'],
      ['tgm_gisting', 'Gisting', -5.5164, 104.7555, 'gunung', 'Gisting Atas|Gisting Bawah|Purwodadi|Kuta Dalom|Banjarmanis|Campang|Sidokaton|Lanbauw|Gisting Permai'],
      ['tgm_gunungalip', 'Gunung Alip', -5.3535, 104.5336, 'gunung', 'Banjar Negeri|Ciherang|Sukaraja|Banjar Agung|Kedaloman|Sukabanjar|Sukamernah|Pariaman|Sukadamai|Way Halom|Penanggungan|Darus Salam'],
      ['tgm_pugung', 'Pugung', -5.5133, 104.6253, 'gunung', 'Tamansari|Campang Way Handak|Gading|Sumanda|Tanjung Agung|Babakan|Gunung Kasih|Tanjung Kemala|Binjai Wangi|Sukajadi|Rantau Tijang|Sinar Agung|Negeri Ratu|Way Jaha|Tiuh Memon|Banjar Agung Ilir|Banjar Agung Udik|Tanjung Heran|Tangkit Serdang|Way Pring|Pungkut|Sukamaju|Sukamulya|Kayu Hubi|Gunung Tiga|Way Manak|Talang Lebar'],
      ['tgm_bulok', 'Bulok', -5.4498, 104.6744, 'gunung', 'Sinarpetir|Napal|Gunung Terang|Banjar Masin|Sukamara|Sukanegara|Suka Agung Timur|Suka Agung Barat|Pematang Nebak|Tanjung Sari'],
      ['tgm_cukuhbalak', 'Cukuh Balak', -5.4846, 104.5336, 'gunung', 'Karang Buah|Sawang Balak|Sukaraja|Banjar Negeri|Gedung|Kejadianlom|Sukapadang|Kacamarga|Pampangan|Tanjung Jati|Tanjung Raja|Way Rilau|Tengor|Banjar Manis|Tanjung Betuah|Putih Doh|Pekon Doh|Kubu Langka|Kuta Kakhang|Suka Banjar'],
      ['tgm_kelumbayan', 'Kelumbayan', -5.5802, 104.7206, 'pantai', 'Umbar|Paku|Napal|Negeri Kelumbayan|Pekon Susuk|Penyandingan|Pekon Unggak|Kiluan Negeri'],
      ['tgm_limau', 'Limau', -5.3237, 104.6209, 'gunung', 'Badak|Kuripan|Tegineneng|Ketapang|Padang Ratu|Banjar Agung|Pekon Ampai|Pariaman|Antarbrak|Tanjung Siom|Tanjung Jaya'],
      ['tgm_kelumbayanbarat', 'Kelumbayan Barat', -5.5077, 104.6125, 'pantai', 'Sidoharjo|Lengkukai|Merbau|Batu Patah|Purwosari|Margamulya']
    ]),
    /* 7. Kab. Pesisir Barat — 11 Kecamatan (118 Desa/Kelurahan) */
    pesisirbarat: bangun(P, 'Kab. Pesisir Barat', [
      ['psb_lemong', 'Lemong', -5.148, 103.8943, 'pantai', 'Way Batang|Parda Haga|Tanjung Sakti|Tanjung Jati|Rata Agung|Lemong|Cahaya Negeri|Suka Mulya|Malaya|Bambang|Pagar Dalam|Bandar Pugung|Penengahan'],
      ['psb_pesisirutara', 'Pesisir Utara', -5.2831, 103.9468, 'pantai', 'Walur|Padang Rindu|Kuripan|Negeri Ratu|Kerbang Langgar|Kerbang Dalam|Balam|Way Narta|Kota Karang|Baturaja|Gedau|Pemancar'],
      ['psb_pulaupisang', 'Pulau Pisang', -5.0853, 104.0176, 'pantai', 'Sukamarga|Pekon Lok|Bandar Dalam|Pasar Pulau Pisang|Sukadana|Labuhan'],
      ['psb_karyapenggawa', 'Karya Penggawa', -5.2172, 103.776, 'pantai', 'Tembakak Way Sindi|Way Sindi Utara|Asahan Way Sindi|Way Sindi Hanuan|Way Sindi|Kebuayan|Way Nukak|Laay|Penggawa Lima Ulu|Penengahan|Penggawa Lima Tengah|Menyancang'],
      ['psb_waykrui', 'Way Krui', -5.2019, 103.9596, 'pantai', 'Bumiwaras|Pajar Bulan|Penggawa Lima|Penggawa Lima Ilir|Banjar Agung|Suka Baru|Ulu Krui|Gunung Kemala|Labuhan Mandi|Gunung Kemala Timur'],
      ['psb_pesisirtengah', 'Pesisir Tengah', -5.1306, 103.9229, 'pantai', 'Way Redak|Seray|Rawas|Kampung Jawa|Pasar Krui|Pasar Kota Krui|Sukanegara|Pahmungan'],
      ['psb_kruiselatan', 'Krui Selatan', -5.2728, 103.8947, 'pantai', 'Walur|Pemerihan|Lintik|Suka Jadi|Padang Haluan|Way Napal|Way Suluh|Padang Raya|Balai Kencana|Mandiri Sejati'],
      ['psb_pesisirselatan', 'Pesisir Selatan', -5.1439, 104.0606, 'pantai', 'Marang|Tanjung Raya|Bangun Negara|Way Jambu|Paku Negara|Ulok Manik|Biha|Tanjung Setia|Sumur Jaya|Pagar Dalam|Tanjung Jati|Pelita Jaya|Sukarame|Negeri Ratu Tenumbang|Tulung Bamban'],
      ['psb_ngambur', 'Ngambur', -5.1255, 103.786, 'pantai', 'Gedung Cahya Kuningan|Suka Banjar|Suka Negara|Pekon Mon|Muara Tembulih|Negeri Ratu Ngambur|Bumi Ratu|Ulok Mukti|Sumber Agung'],
      ['psb_bengkunat', 'Bengkunat', -5.2111, 103.9491, 'pantai', 'Parda Suka|Sukarame|Sukamaju|Raja Basa|Mulang Maya|Padang Dalam|Bandar Jaya|Negeri Ratu Ngaras|Kota Batu'],
      ['psb_bengkunatbelimbing', 'Bengkunat Belimbing', -5.1313, 103.9565, 'pantai', 'Way Haru|Siring Gading|Way Tias|Bandar Dalam|Sumber Rejo|Suka Negeri|Kota Jawa|Pagar Bukit Induk|Penyandingan|Pemerihan|Tanjung Kemala|Suka Marga|Tanjung Rejo|Pagar Bukit']
    ]),
    /* 8. Kab. Lampung Barat — 15 Kecamatan (136 Desa/Kelurahan) */
    lampungbarat: bangun(P, 'Kab. Lampung Barat', [
      ['lbr_balikbukit', 'Balik Bukit', -4.988, 104.0243, 'gunung', 'Kubu Perahu|Way Empulau Ulu|Watas|Padang Dalom|Gunung Sugih|Sebarus|Pasar Liwa|Way Mengaku|Padang Cahya|Sukarame|Bahway|Sedampah Indah'],
      ['lbr_sukau', 'Sukau', -5.1231, 104.0768, 'gunung', 'Tanjung Raya|Hanakau|Buay Nyerupa|Tapak Siring|Pagar Dewa|Jaga Raga|Suka Mulya|Bandar Baru|Bumi Jaya|Teba Pering Raya'],
      ['lbr_lumbokseminung', 'Lumbok Seminung', -4.9253, 104.1476, 'gunung', 'Lombok|Heni Arong|Suka Banjar|Lombok Timur|Suka Banjar II Ujung Rembun|Suka Maju|Ujung|Keagungan|Tawan Suka Mulya|Pancur Mas|Lombok Selatan'],
      ['lbr_belalau', 'Belalau', -5.0572, 103.906, 'gunung', 'Hujung|Kenali|Bedudu|Sukarami|Kejadian|Bumi Agung|Turgak|Serungkuk|Suka Makmur|Pajar Agung'],
      ['lbr_sekincau', 'Sekincau', -5.0419, 104.0896, 'gunung', 'Tiga Jaya|Waspada|Giham Sukamaju|Sekincau|Pampangan'],
      ['lbr_suoh', 'Suoh', -4.9706, 104.0529, 'gunung', 'Tugu Ratu|Banding Agung|Roworejo|Sumber Agung|Suka Marga|Sido Rejo|Ringin Sari'],
      ['lbr_batubrak', 'Batu Brak', -5.1128, 104.0247, 'gunung', 'Kota Besi|Canggu|Gunung Sugih|Pekon Balak|Sukabumi|Kegeringan|Negeri Ratu|Kembahang|Sukaraja|Kerang|Teba Liyokh'],
      ['lbr_pagardewa', 'Pagar Dewa', -4.9839, 104.1906, 'gunung', 'Pahayu Jaya|Basungan|Mekar Sari|Sidomulyo|Sidodadi|Marga Jaya|Suka Jaya|Batu Api|Pagar Dewa|Suka Mulya'],
      ['lbr_batuketulis', 'Batu Ketulis', -4.9655, 103.916, 'gunung', 'Argomulyo|Batu Kebayan|Atar Bawang|Campang Tiga|Luas|Bakhu|Way Ngison|Kubu Liku Jaya|Sumber Rejo|Atar Kuwau'],
      ['lbr_bandarnegerisuoh', 'Bandar Negeri Suoh', -5.0511, 104.0791, 'gunung', 'Suoh|Srimulyo|Bandar Agung|Ringin Jaya|Bumi Hantatai|Gunung Ratu|Tanjung Sari|Negeri Jaya|Tembelang|Tri Mekar Jaya'],
      ['lbr_sumberjaya', 'Sumber Jaya', -4.9713, 104.0865, 'gunung', 'Sindang Pagar|Suka Jaya|Simpang Sari|Way Petay|Sukapura|Tugusari'],
      ['lbr_waytenong', 'Way Tenong', -5.0761, 103.9863, 'gunung', 'Tambak Jaya|Padang Tambak|Sukaraja|Sukananti|Tanjung Raya|Mutar Alam|Karang Agung|Pura Laksana|Fajar Bulan'],
      ['lbr_gedungsurian', 'Gedung Surian', -5.0564, 104.1955, 'gunung', 'Mekar Jaya|Pura Mekar|Cipta Waras|Tri Mulyo|Gedung Surian'],
      ['lbr_kebuntebu', 'Kebun Tebu', -4.8935, 103.9736, 'gunung', 'Pura Jaya|Pura Wiwitan|Tribudi Syukur|Muara Jaya I|Muara Jaya II|Tribudi Makmur|Tugu Mulya|Cipta Mulya|Muara Baru|Sinar Luas'],
      ['lbr_airhitam', 'Air Hitam', -5.0533, 104.0653, 'gunung', 'Sidodadi|Semarang Jaya|Sumber Alam|Gunung Terang|Suka Jadi|Sri Menanti|Sinar Jaya|Rigis Jaya|Suka Damai|Manggarai']
    ]),
    /* 9. Kab. Lampung Tengah — 28 Kecamatan (314 Desa/Kelurahan) */
    lampungtengah: bangun(P, 'Kab. Lampung Tengah', [
      ['ltg_padangratu', 'Padang Ratu', -4.828, 105.1643, 'mulus', 'Purwosari|Mojokerto|Sendang Ayu|Surabaya|Bandarsari|Sri Agung|Kota Baru|Margorejo|Karang Tanjung|Kuripan|Haduyang Ratu|Padang Ratu|Karang Sari|Sumbersari|Purworejo'],
      ['ltg_selagailingga', 'Selagai Lingga', -4.9631, 105.2168, 'mulus', 'Marga Jaya|Lingga Pura|Nyukang Harjo|Sidoharjo|Taman Sari|Negeri Katon|Karang Anyar|Galih Karangjati|Gedung Harta|Negeri Agung|Tanjung Ratu|Gedung Haji|Negeri Jaya|Mekar Harjo'],
      ['ltg_pubian', 'Pubian', -4.7653, 105.2876, 'mulus', 'Kota Batu|Tawang Negeri|Payung Makmur|Payung Dadi|Payung Rejo|Tanjung Rejo|Sangun Ratu|Gunung Raya|Gunung Haji|Negeri Ratu|Tanjung Kemala|Negeri Kepayungan|Payung Batu|Segala Mider|Tias Bangun|Sinar Negeri|Riau Periangan|Pekandangan|Payung Mulya|Padang Rejo'],
      ['ltg_anaktuha', 'Anak Tuha', -4.8972, 105.046, 'mulus', 'Sri Katon|Jaya Sakti|Bumi Jaya|Mulyo Haji|Haji Pemanggilan|Negara Bumi Ilir|Bumi Aji|Negara Aji Tua|Negara Bumi Udik|Negara Aji Baru|Gunung Agung|Tanjung Harapan'],
      ['ltg_anakratuaji', 'Anak Ratu Aji', -4.8819, 105.2296, 'mulus', 'Gedung Ratu|Sri Mulyo|Gedung Sari|Bandar Putih Tua|Sukajaya|Karang Jawa'],
      ['ltg_kalirejo', 'Kalirejo', -4.8106, 105.1929, 'mulus', 'Sri Way Langsep|Wayakroy|Kali Rejo|Balai Rejo|Sri Basuki|Kali Wungu|Kali Dadi|Sri Mulyo|Sri Dadi|Sukosari|Watu Agung|Sinar Sari|Ponco Warno|Sri Purnomo|Agung Timur|Sinar Rejo|Kali Sari'],
      ['ltg_sendangagung', 'Sendang Agung', -4.9528, 105.1647, 'mulus', 'Sendang Mulyo|Sendang Rejo|Sendang Agung|Sendang Retno|Sendang Baru|Sendang Asih|Sendang Asri|Sendang Mukti|Kutowinangun'],
      ['ltg_bangunrejo', 'Bangunrejo', -4.8239, 105.3306, 'mulus', 'Purwodadi|Sidodadi|Sidorejo|Cimarias|Bangun Rejo|Sidoluhur|Sidomulyo|Timbul Rejo|Suka Waringin|Suka Negara|Sri Pendowo|Sinar Seputih|Sinar Luas|Tanjung Jaya|Tanjung Pandan|Mekar Jaya|Suka Negeri'],
      ['ltg_gunungsugih', 'Gunung Sugih', -4.8055, 105.056, 'kota', 'Terbanggi Subing|Wono Sari|Terbanggi Agung|Gunung Sugih Raya|Komering Agung|Komering Putih|Pajar Bulan|Seputih Jaya|Gunung Sari|Gunung Sugih|Buyut Udik|Putra Buyut|Buyut Ilir|Buyut Utara|Bangun Rejo'],
      ['ltg_bekri', 'Bekri', -4.8911, 105.2191, 'mulus', 'Kedatuan|Binjai Agung|Rengas|Kesumadadi|Goras Jaya|Sinar Banten/bekri|Kesuma Jaya|Bangunsari'],
      ['ltg_bumiratunuban', 'Bumi Ratu Nuban', -4.8113, 105.2265, 'mulus', 'Sukajawa|Sidokerto|Sukajadi|Wates|Bumiratu|Bumiraharjo|Bumirahayu|Sidowaras|Bulusari|Tulung Kakan'],
      ['ltg_trimurjo', 'Trimurjo', -4.9161, 105.1263, 'mulus', 'Adipuro|Leman Benawi|Depok Rejo|Tempuran|Simbar Waringin|Trimurjo|Notoharjo|Untoro|Purwoadi|Purwodadi|Pujodadi|Pujokerto|Pujo Basuki|Pujoasri'],
      ['ltg_punggur', 'Punggur', -4.8964, 105.3355, 'mulus', 'Nunggal Rejo|Badran Sari|Sri Sawahan|Toto Katon|Tanggul Angin|Ngesti Rahayu|Mojo Pahit|Asto Mulyo|Sido Mulyo'],
      ['ltg_kotagajah', 'Kota Gajah', -4.7335, 105.1136, 'kota', 'Sri Tejo Kencono|Sapto Mulyo|Nambah Rejo|Sumber Rejo|Purworejo|Kota Gajah|Kota Gajah Timur'],
      ['ltg_seputihraman', 'Seputih Raman', -4.8933, 105.2053, 'mulus', 'Rejo Basuki|Rejo Asri|Rukti Endah|Rama Gunawan|Rama Dewa|Ratna Khaton|Ramayana|Rama Indera|Rukti Harjo|Rama Murti|Rama Utama|Rama Nirwana|Buyut Baru|Rama Kelandungan'],
      ['ltg_terbanggibesar', 'Terbanggi Besar', -4.8298, 105.2544, 'kota', 'Adi Jaya|Yukum Jaya|Indra Putra Subing|Karang Endah|Nambah Dadi|Ono Harjo|Terbanggi Besar|Poncowati|Bandar Jaya Timur|Bandar Jaya Barat'],
      ['ltg_seputihagung', 'Seputih Agung', -4.8646, 105.1136, 'mulus', 'Harapan Rejo|Endang Rejo|Dono Arum|Simpang Agung|Bumi Kencana|Gayau Sakti|Fajar Asri|Selusuban|Muji Rahayu|Bumi Mas'],
      ['ltg_waypengubuan', 'Way Pengubuan', -4.9602, 105.3006, 'mulus', 'Banjar Ratu|Candi Rejo|Purnama Tunggal|Tanjung Ratu Ilir|Banjar Kertarahayu|Lempuyang Bandar|Banjar Rejo|Putra Lempuyang'],
      ['ltg_terusannunyai', 'Terusan Nunyai', -4.7037, 105.2009, 'mulus', 'Gunung Agung|Bandar Agung|Bandar Sakti|Tanjung Anom|Gunung Batin Baru|Gunung Batin Udik|Gunung Batin Ilir'],
      ['ltg_seputihmataram', 'Seputih Mataram', -4.8877, 105.1925, 'mulus', 'Fajar Mataram|Qurnia Mataram|Rejosari Mataram|Sumber Agung Mataram|Utama Jaya Mataram|Trimulyo Mataram|Wirata Agung Mataram|Varia Agung|Subing Karya|Bumi Setia Mataram|Dharma Agung Mataram|Banjar Agung Mataram'],
      ['ltg_bandarmataram', 'Bandar Mataram', -4.8605, 105.268, 'mulus', 'Uman Agung|Sri Wijaya|Sendang Agung Mataram|Jati Datar Mataram|Terbanggi Mulya|Terbanggi Ilir|Mataram Udik|Mataram Jaya|UPT Way Terusan SP 1|UPT Way Terusan Sp. 2|UPT Way Terusan Sp.3|Sumber Rejeki'],
      ['ltg_seputihbanyak', 'Seputih Banyak', -4.8142, 105.1305, 'mulus', 'Sumber Bahagia|Setia Bumi|Siswa Bangun|Sanggar Buana|Sakti Buana|Setia Bakti|Sumber Baru|Tanjung Harapan|Sari Bakti|Sri Basuki|Swastika Buana|Sumber Fajar|Tanjung Kerajan'],
      ['ltg_wayseputih', 'Way Seputih', -4.9953, 105.237, 'mulus', 'Sri Bawono|Sri Budaya|Suko Binangun|Sri Busono|Sido Binangun|Sangga Buana'],
      ['ltg_rumbia', 'Rumbia', -4.7253, 105.2905, 'mulus', 'Bina Karya Buana|Binakarya Putra|Rukti Basuki|Restu Baru|Restu Buana|Reno Basuki|Rekso Binangun|Teluk Dalem Ilir|Bina Karya Mandiri'],
      ['ltg_buminabung', 'Bumi Nabung', -4.8761, 105.1847, 'mulus', 'Bumi Nabung Selatan|Bumi Nabung Baru|Sri Kencono|Bumi Nabung Timur|Bumi Nabung Ilir|Bumi Nabung Utara|Sri Kencono Baru'],
      ['ltg_putrarumbia', 'Putra Rumbia', -4.8937, 105.263, 'mulus', 'Joharan|Rantau Jaya Ilir|Bina Karya Sakti|Bina Karya Jaya|Bina Karya Utama|Rantau Jaya Baru|Meranggi Jaya|Mekar Jaya|Bina Karya Baru|Rantau Jaya Makmur'],
      ['ltg_seputihsurabaya', 'Seputih Surabaya', -4.7809, 105.1718, 'mulus', 'Gaya Baru Enam|Rawa Betik|Gaya Baru Empat|Gaya Baru Tujuh|Sumber Katon|Sri Katon|Gaya Baru Dua|Gaya Baru Tiga|Kenanga Sari|Sri Mulya Jaya|Gaya Baru Satu|Gaya Baru Delapan|Mataram Ilir'],
      ['ltg_bandarsurabaya', 'Bandar Surabaya', -4.9908, 105.1645, 'mulus', 'Raja Wali|Surabaya Ilir|Beringin Jaya|Cempaka Putih|Sido Dadi|Cabang|Sumber Agung|Gaya Baru Lima|Subang Jaya|Surabaya Baru']
    ]),
    /* 10. Kab. Lampung Timur — 24 Kecamatan (264 Desa/Kelurahan) */
    lampungtimur: bangun(P, 'Kab. Lampung Timur', [
      ['ltm_metrokibang', 'Metro Kibang', -5.068, 105.6443, 'kota', 'Sumber Agung|Purbo Sembodo|Kibang|Margo Jaya|Margo Toto|Margo Sari|Jaya Asri'],
      ['ltm_batanghari', 'Batanghari', -5.2031, 105.6968, 'mulus', 'Buana Sakti|Balai Kencono|Rejo Agung|Adi Warno|Nampi Rejo|Banar Joyo|Telogo Rejo|Sumber Rejo|Banjar Rejo|Bumi Harjo|Bale Rejo|Batang Harjo|Bumi Mas|Selo Rejo|Sri Basuki|Sumber Agung|Purwodadi Mekar'],
      ['ltm_sekampung', 'Sekampung', -5.0053, 105.7676, 'mulus', 'Sidomukti|Karya Mukti|Sidomulyo|Sidodadi|Trimulyo|Girikarto|Hargomulyo|Wonokarto|Suko Harjo|Giri Kelopo Mulyo|Sumber Gede|Sambikarto|Sumbersari|Mekar Mulya|Mekar Mukti|Jadi Mulyo|Mekar Sari'],
      ['ltm_margatiga', 'Margatiga', -5.1372, 105.526, 'mulus', 'Jaya Guna|Sukaraja Tiga|Gedung Wani|Gedung Wani Timur|Surya Mataram|Nabang Baru|Negeri Jemanten|Negeri Agung|Negeri Katon|Sukadana Baru|Tanjung Harapan|Negeri Tua|Tri Sinar'],
      ['ltm_sekampungudik', 'Sekampung Udik', -5.1219, 105.7096, 'mulus', 'Gunung Agung|Gunung Pasir Jaya|Gunung Sugih Besar|Bauh Gunung Sari|Brawijaya|Sidorejo|Pugung Raharjo|Bojong|Banjar Agung|Tuba|Mengandung Sari|Sindang Anom|Bumi Mulyo|Gunung Mulyo|Purwo Kencono'],
      ['ltm_jabung', 'Jabung', -5.0506, 105.6729, 'mulus', 'Mekar Jaya|Adirejo|Asahan|Belimbing Sari|Gunung Mekar|Benteng Sari|Mumbang Jaya|Gunung Sugih Kecil|Pematang Tahalo|Negara Batin|Negara Saka|Jabung|Adi Luhur|Tanjung Sari|Sambi Rejo'],
      ['ltm_pasirsakti', 'Pasir Sakti', -5.1928, 105.6447, 'mulus', 'Sumur Kucing|Labuhan Ratu|Kedung Ringin|Rejo Mulyo|Purworejo|Mulyo Sari|Pasir Sakti|Mekar Sari'],
      ['ltm_wawaykarya', 'Waway Karya', -5.0639, 105.8106, 'mulus', 'Marga Batin|Sido Rahayu|Ngesti Karya|Sumber Jaya|Sumber Rejo|Mekar Karya|Tanjung Wangi|Tri Tunggal|Jembrana|Karang Anom|Karya Basuki'],
      ['ltm_margasekampung', 'Marga Sekampung', -5.0455, 105.536, 'mulus', 'Bungkuk|Giri Mulyo|Gunung Mas|Batu Badak|Peniangan|Purwosari|Gunung Raya|Bukit Raya'],
      ['ltm_labuhanmaringgai', 'Labuhan Maringgai', -5.1311, 105.6991, 'pantai', 'Karyatani|Karya Makmur|Bandar Negeri|Maringgai|Muara Gading Mas|Labuhan Maringai|Sri Gading|Sri Minosari|Margasari|Sukorahayu|Karang Anyar'],
      ['ltm_matarambaru', 'Mataram Baru', -5.0513, 105.7065, 'mulus', 'Tulungpasik|Mandala Sari|Kebon Damar|Mataram Baru|Rajabasa Baru|Teluk Dalem|Wai Arang'],
      ['ltm_bandarsribawono', 'Bandar Sribawono', -5.1561, 105.6063, 'mulus', 'Waringin Jaya|Sri Bawono|Sri Menanti|Sri Pendowo|Bandar Agung|Sadar Sriwijaya|Mekar Jaya'],
      ['ltm_melinting', 'Melinting', -5.1364, 105.8155, 'mulus', 'Sidomakmur|Tanjung Aji|Tebing|Wana|Sumberhadi|Itik Rendai'],
      ['ltm_gunungpelindung', 'Gunung Pelindung', -4.9735, 105.5936, 'gunung', 'Negeri Agung|Pempen|Pelindung Jaya|Wai Mili|Nibung'],
      ['ltm_wayjepara', 'Way Jepara', -5.1333, 105.6853, 'mulus', 'Braja Fajar|Braja Emas|Braja Caka|Braja Dewa|Sri Wangi|Jepara|Sumberjo|Sri Rejosari|Labuhan Ratu Dua|Sumur Bandung|Labuhan Ratu Satu|Braja Sakti|Braja Asri|Sumber Marga|Labuhan Ratu Danau|Labuhan Ratu Baru'],
      ['ltm_brajaslebah', 'Braja Slebah', -5.0698, 105.7344, 'mulus', 'Braja Gemilang|Braja Luhur|Braja Kencana|Braja Harjosari|Braja Indah|Braja Yekti|Braja Mulya'],
      ['ltm_labuhanratu', 'Labuhan Ratu', -5.1046, 105.5936, 'mulus', 'Labuhan Ratu Empat|Labuhan Ratu Lima|Labuhan Ratu Tiga|Labuhan Ratu VII|Labuhan Ratu|Labuhan Ratu Enam|Raja Basa Lama|Raja Basa Lama Satu|Raja Basa Lama Dua|Labuhan Ratu VIII|Labuhan Ratu IX'],
      ['ltm_sukadana', 'Sukadana', -5.2002, 105.7806, 'mulus', 'Raja Basa Batanghari|Sukadana|Putra Aji Dua|Pakuan Aji|Bumi Nabung Udik|Sukadana Timur|Surabaya Udik|Rantau Jaya Udik II|Muara Jaya|Rantau Jaya Udik|Pasar Sukadana|Mataram Marga|Terbanggi Marga|Sukadana Ilir|Negara Nabung|Bumi Ayu|Putra Aji I|Sukadana Selatan|Sukadana Tengah|Sukadana Jaya'],
      ['ltm_bumiagung', 'Bumi Agung', -4.9437, 105.6809, 'mulus', 'Marga Mulya|Donomulyo|Nyampir|Bumi Tinggi|Lehan|Catur Swako|Mulyo Asri'],
      ['ltm_batangharinuban', 'Batanghari Nuban', -5.1277, 105.6725, 'mulus', 'Gunung Tiga|Sukacari|Negara Ratu|Bumi Jawa|Gedung Dalam|Sukaraja Nuban|Trisno Mulyo|Cempaka Nuban|Kedaton II (dua)|Kedaton Induk|Kedaton I (satu)|Tulung Balak|Purwosari'],
      ['ltm_pekalongan', 'Pekalongan', -5.1005, 105.748, 'mulus', 'Adirejo|Sidodadi|Gondang Rejo|Siraman|Pekalongan|Tulus Rejo|Jojog|Ganti Warno|Kali Bening|Wono Sari|Adijaya|Gantimulyo'],
      ['ltm_ramanutara', 'Raman Utara', -5.0542, 105.6105, 'mulus', 'Raman Aji|Rukti Sediyo|Ratna Daya|Kota Raman|Rejo Binangun|Rantau Fajar|Raman Endra|Raman Fajar|Restu Rahayu|Rejo Katon|Rama Puja'],
      ['ltm_purbolinggo', 'Purbolinggo', -5.2353, 105.717, 'mulus', 'Taman Asri|Taman Bogo|Tambah Dadi|Taman Cari|Taman Endah|Taman Fajar|Tegal Gondo|Toto Harjo|Tambah Luhur|Tanjung Inten|Tegal Yoso|Tanjung Kesuma'],
      ['ltm_waybungur', 'Way Bungur', -4.9653, 105.7705, 'mulus', 'Toto Mulyo|Tegal Ombo|Toto Projo|Taman Negeri|Tanjung Kencono|Tambah Subur|Tanjung Tirto|Kali Pasir']
    ]),
    /* 11. Kab. Lampung Utara — 23 Kecamatan (247 Desa/Kelurahan) */
    lampungutara: bangun(P, 'Kab. Lampung Utara', [
      ['lut_bukitkemuning', 'Bukit Kemuning', -4.788, 104.8443, 'gunung', 'Tanjung Baru|Tanjung Baru Timur|Bukit Kemuning|Muara Aman|Suka Menanti|Tanjung Waras|Dwikora|Sidomulyo'],
      ['lut_abungtinggi', 'Abung Tinggi', -4.9231, 104.8968, 'mulus', 'Sidokayo|Sekipi|Muara Dua|Ulak Rengas|Pulau Panggung|Kebon Dalam|Sukamaju|Sukamarga'],
      ['lut_tanjungraja', 'Tanjung Raja', -4.7253, 104.9676, 'mulus', 'Tulung Balak|Suka Mulya|Gunung Katon|Karang Waringin|Sukasari|Sido Mulyo|Tanjung Beringin|Merambung|Sinar Jaya|Sindang Agung|Mekar Jaya|Sri Menanti|Tanjung Raja|Tanjung Riang|Kemala Raja|Ulak Ata|Sindang Marga|Sinar Mulya|Priangan Baru'],
      ['lut_abungbarat', 'Abung Barat', -4.8572, 104.726, 'mulus', 'Hujan Mas|Bumi Nabung|Pengaringan|Simpang Abung|Way Wakak|Tanjung Harta|Cahaya Negeri|Ogan Lima|Kistang|Kemplas|Pematang Kasih|Lepang Besar|Gunung Betuah|Bumi Mandiri'],
      ['lut_abungtengah', 'Abung Tengah', -4.8419, 104.9096, 'mulus', 'Gunung Gijul|Gunung Sadar|Subik|Pekurun Selatan|Pekurun Barat|Pekurun Utara|Kedaton|Sri Bandung|Negla Sari|Kinciran|Gunung Besar'],
      ['lut_abungkunang', 'Abung Kunang', -4.7706, 104.8729, 'mulus', 'Beringin|Sabuk Empat|Sabuk Indah|Talang Jembatan|Aji Kagungan|Bindu|Way Perancang'],
      ['lut_abungpekurun', 'Abung Pekurun', -4.9128, 104.8447, 'mulus', 'Campang Gijul|Nyapah Banyu|Sinar Gunung|Ogan Campang|Sumber Tani|Ogan Jaya|Pekurun Udik|Pekurun Tengah|Pekurun'],
      ['lut_kotabumi', 'Kotabumi', -4.7839, 105.0106, 'kota', 'Talang Bojong|Kota Gapura|Cempedak|Sribasuki|Rejosari|Kotabumi Tengah|Kotabumi Ilir|Kotabumi Pasar|Kotabumi Udik|Sindang Sari|Kotabumi Tengah Barat|Bojong Barat|Sumber Arum'],
      ['lut_kotabumiutara', 'Kotabumi Utara', -4.7655, 104.736, 'kota', 'Kali Cinta|Madukoro Baru|Madukoro|Talang Jali|Margorejo|Banjar Wangi|Wonomarto|Sawo Jajar'],
      ['lut_kotabumiselatan', 'Kotabumi Selatan', -4.8511, 104.8991, 'kota', 'Taman Jaya|Jerangkang|Way Melan|Bandar Putih|Karang Agung|Mulang Maya|Curup Guruh Kagungan|Kota Alam|Kelapa Tujuh|Tanjung Aman|Tanjung Senang|Tanjung Harapan|Alam Jaya|Sinar Mas Alam'],
      ['lut_abungselatan', 'Abung Selatan', -4.7713, 104.9065, 'mulus', 'Gilih Sukanegeri|Cabang Empat|Sinar Ogan|Candi Mas|Trimodadi|Kali Balangan|Kembang Tanjung|Kembang Gading|Abung Jayo|Cabang Abung Raya|Kalibening Raya|Ratu Abung|Kemalo Abung|Bandar Kagungan Raya|Way Lunik|Bumi Raya'],
      ['lut_abungsemuli', 'Abung Semuli', -4.8761, 104.8063, 'mulus', 'Sukamaju|Semuli Jaya|Semuli Raya|Papan Asri|Sido Rahayu|Gunung Kramat|Gunung Sari'],
      ['lut_blambanganpagar', 'Blambangan Pagar', -4.8564, 105.0155, 'mulus', 'Jagang|Tanjung Iman|Blambangan|Pagar Gading|Tulung Singkip|Pagar|Buring Kencana'],
      ['lut_abungtimur', 'Abung Timur', -4.6935, 104.7936, 'mulus', 'Banjar Agung|Bumi Agung Marga|Peraduan Waras|Penagan Ratu|Gedung Nyapah|Pungguk Lama|Surakarta|Sumber Agung|Sidomukti|Bumi Jaya|Rejo Mulyo|Papan Rejo'],
      ['lut_abungsurakarta', 'Abung Surakarta', -4.8533, 104.8853, 'mulus', 'Bandar Abung|Bangun Sari|Tata Karya|Sukoharjo|Bumi Restu|Bumi Raharja|Purba Sakti|Bandar Sakti|Karya Sakti'],
      ['lut_sungkaiselatan', 'Sungkai Selatan', -4.7898, 104.9344, 'mulus', 'Bumi Ratu|Sirna Galih|Labuhan Ratu Pasar|Labuhan Ratu Kampung|Gedung Ketapang|Banjar Ketapang|Kota Agung|Ketapang|Karang Rejo|Sidodadi|Gunung Labuhan'],
      ['lut_muarasungkai', 'Muara Sungkai', -4.8246, 104.7936, 'mulus', 'Negeri Ratu|Pakuan Agung|Banjar Ratu|Banjar Negeri|Negeri Ujung Karang|Bandar Agung|Karang Sari|Karang Sakti|Karang Rejo II|Karang Mulyo|Sumber Agung'],
      ['lut_bungamayang', 'Bunga Mayang', -4.9202, 104.9806, 'mulus', 'Kota Napal|Tanah Abang|Negara Tulang Bawang|Tulang Bawang Baru|Sukadana Ilir|Sukadana Udik|Haduyang Ratu|Isorejo|Mulyo Rejo II|Mulyo Rejo I|Sukamaju'],
      ['lut_sungkaibarat', 'Sungkai Barat', -4.6637, 104.8809, 'mulus', 'Comok Sinar Jaya|Way Isem|Sinar Harapan|Cahaya Mas|Gunung Maknibai|Negeri Sakti|Gunung Raja|Kubuhitu|Tanjung Jaya|Negeri Batin Jaya'],
      ['lut_sungkaijaya', 'Sungkai Jaya', -4.8477, 104.8725, 'mulus', 'Lepang Tengah|Sukajaya|Negara Agung|Sri Agung|Cahaya Makmur|Sri Jaya|Cempaka Barat|Cempaka|Cempaka Timur'],
      ['lut_sungkaiutara', 'Sungkai Utara', -4.8205, 104.948, 'mulus', 'Baru Raharja|Ogan Jaya|Bangun Jaya|Negeri Ratu|Padang Ratu|Negeri Sakti|Ciamis|Gedung Batin|Negara Batin|Batu Raja|Negara Ratu|Kota Negara|Hanakau Jaya|Negara Batin II|Kota Negara Ilir'],
      ['lut_hulusungkai', 'Hulusungkai', -4.7742, 104.8105, 'gunung', 'Bunglai Tengah|Negara Kemakmuran|Tanjung Harapan|Lubuk Rukam|Gedung Makripat|Beringin Jaya|Ibul Jaya|Tulung Buyut|Gedung Raja|Gedung Negara'],
      ['lut_sungkaitengah', 'Sungkai Tengah', -4.9553, 104.917, 'mulus', 'Negeri Campang Jaya|Pampang Tangguk Jaya|Ratu Jaya|Negeri Galih Rejo|Batu Nangkop|Mekar Asri|Negara Bumi|Melungun Ratu']
    ]),
    /* 12. Kab. Way Kanan — 14 Kecamatan (227 Desa/Kelurahan) */
    waykanan: bangun(P, 'Kab. Way Kanan', [
      ['wkn_banjit', 'Banjit', -4.408, 104.4843, 'mulus', 'Juku Batu|Bandar Agung|Sumber Sari|Bonglai|Campang Delapan|Kemu|Sumber Baru|Neki|Rantau Temiang|Menanga Siamang|Menanga Jaya|Rebang Tinggi|Argomulyo|Rantau Jaya|Simpang Asam|Pasar Banjit|Bali Sadar Selatan|Bali Sadar Tengah|Bali Sadar Utara|Dono Mulyo'],
      ['wkn_baradatu', 'Baradatu', -4.5431, 104.5368, 'mulus', 'Banjar Masin|Banjar Agung|Banjar Mulia|Banjar Baru|Banjar Negara|Banjar Setia|Mekar Asri|Tiuh Balak|Campur Asri|Gedung Rejo|Taman Asri|Tiuh Balak Pasar|Setia Negara|Bhakti Negara|Tiuh Balak I|Gedung Pakuon|Cugah|Bumi Merapi|Bumi Rejo|Banjar Sari|Sukosari|Gunung Katun'],
      ['wkn_gununglabuhan', 'Gunung Labuhan', -4.3453, 104.6076, 'gunung', 'Banjar Ratu|Banjar Sakti|Gunung Baru|Suka Negeri|Negeri Mulyo|Negeri Sungkai|Gunung Sari|Gunung Labuhan|Bengkulu Rejo|Bengkulu|Way Tuba|Bengkulu Raman|Kayu Batu|Bengkulu Jaya|Curup Patah|Tiuh Balak II|Sukarame|Negeri Ujan Mas|Bengkulu Tengah|Gunung Pekuwon|Labuhan Jaya'],
      ['wkn_kasui', 'Kasui', -4.4772, 104.366, 'mulus', 'Sinar Gading|Sukajadi|Karang Lantang|Kedaton|Datar Bancong|Kasui Pasar|Kasui Lama|Talang Mangga|Jaya Tinggi|Gelombang Panjang|Kampung Baru|Tangkas|Jukuh Kemuning|Kota Way|Tanjung Bulan|Tanjung Harapan|Tanjung Kurung|Tanjung Kurung Lama|Bukit Batu'],
      ['wkn_rebangtangkas', 'Rebang Tangkas', -4.4619, 104.5496, 'mulus', 'Gunung Sari|Lebak Peniangan|Madang Jaya|Tanjung Tiga|Air Ringkih|Simpang Tiga|Tanjung Raya|Beringin Jaya|Karya Maju|Mulya Jaya'],
      ['wkn_blambanganumpu', 'Blambangan Umpu', -4.3906, 104.5129, 'mulus', 'Rambang Jaya|Gistang|Negeri Batin|Negeri Baru|Bumi Ratu|Sriwijaya|Sidoarjo|Brata Yuda|Gedung Batin|Sri Rejeki|Blambangan Umpu|Lembasung|Umpu Bakti|Umpu Kencana|Karang Umpu|Gunung Sangkaran|Sangkaran Bhakti|Bumi Baru|Tanjung Sari|Tanjung Raja Giham|Segara Midar|Tanjung Raja Sakti|Negeri Bumi Putra|Panca Negeri|Gedung Riang|Ojolali'],
      ['wkn_waytuba', 'Way Tuba', -4.5328, 104.4847, 'mulus', 'Bukit Gemuruh|Bumi Dana|Way Mencar|Bandar Sari|Suma Mukti|Ramsai|Way Tuba|Karya Jaya|Say Umpu|Beringin Jaya|Bukit Harapan|Way Pisang|Way Tuba Asri'],
      ['wkn_negeriagung', 'Negeri Agung', -4.4039, 104.6506, 'mulus', 'Gedung Jaya|Way Limau|Kali Papan|Bandar Dalam|Negeri Agung|Pulau Batu|Karya Agung|Penengahan|Mulya Sari|Tanjung Rejo|Sungsang|Kota Baru|Kotabumi Way Kanan|Gedung Menang|Gedung Harapan|Rejo Sari|Bandar Kasih|Sumber Rejeki|Mulya Agung'],
      ['wkn_bahuga', 'Bahuga', -4.3855, 104.376, 'mulus', 'Giri Harjo|Tulang Bawang|Mesir Udik|Mesir Ilir|Bumi Agung Watas|Serdang Kuring|Sapto Renggo|Bumi Agung|Mekar Jaya|Kota Dewa|Dewa Agung'],
      ['wkn_buaybahuga', 'Buay Bahuga', -4.4711, 104.5391, 'mulus', 'Punjul Agung|Suka Agung|Suka Dana|Sukabumi|Bumi Harjo|Sri Tunggal|Nuar Maju|Lebung Lawe|Way Agung'],
      ['wkn_bumiagung', 'Bumi Agung', -4.3913, 104.5465, 'mulus', 'Tanjung Dalom|Karangan|Bumi Agung|Mulyo Harjo|Wonoharjo|Pisang Baru|Srinumpi|Pisang Indah|Suka Maju|Bumi Say Agung'],
      ['wkn_pakuanratu', 'Pakuan Ratu', -4.4961, 104.4463, 'mulus', 'Bhakti Negara|Tanjung Serupa|Sukabumi|Tanjung Agung|Serupa Indah|Pakuan Baru|Tanjung Ratu|Way Tawar|Pakuan Sakti|Negara Harja|Negara Tama|Bumi Mulya|Negara Sakti|Negara Ratu|Rumbih|Gunung Waras|Gunung Cahya|Pakuan Ratu|Karang Agung'],
      ['wkn_negarabatin', 'Negara Batin', -4.4764, 104.6555, 'mulus', 'Setia Negara|Purwa Agung|Sri Mulyo|Sri Menanti|Negara Batin|Purwa Negara|Marga Jaya|Karta Jaya|Gedong Jaya|Adi Jaya|Sari Jaya|Gisting Jaya|Bumi Jaya|Negara Mulya|Kota Jawa'],
      ['wkn_negeribesar', 'Negeri Besar', -4.3135, 104.4336, 'mulus', 'Sri Basuki|Negara Jaya|Bima Sakti|Tegal Mukti|Pagar Iman|Kaliawi|Negeri Besar|Tiuh Baru|Kiling Kiling|Kaliawi Indah|Negeri Jaya|Tanjung Mas|Negeri Kasih']
    ]),
    /* 13. Kab. Tulang Bawang Barat — 9 Kecamatan (96 Desa/Kelurahan) */
    tulangbawangbarat: bangun(P, 'Kab. Tulang Bawang Barat', [
      ['tbb_tulangbawangudik', 'Tulang Bawang Udik', -4.418, 105.0143, 'mulus', 'Marga Kencana|Kagungan Ratu|Karta Raharja|Way Sido|Karta Sari|Karta|Gunung Katun Malay|Gunung Katun Tanjungan|Gedung Ratu'],
      ['tbb_tumijajar', 'Tumi Jajar', -4.5531, 105.0668, 'mulus', 'Gunung Menanti|Margo Dadi|Murni Jaya|Margo Mulyo|Daya Asri|Daya Murni|Daya Sakti|Makarti|Sumber Rejo|Gunung Timbul'],
      ['tbb_tulangbawangtengah', 'Tulang Bawang Tengah', -4.3553, 105.1376, 'mulus', 'Mulya Asri|Candra Kencana|Mulya Kencana|Pulung Kencana|Tirta Kencana|Panaragan Jaya|Penumangan|Penumangan Baru|Panaragan|Bandar Dewa|Menggala Mas|Tunas Asri|Wonokerto|Panaragan Jaya Utama|Panaragan Jaya Indah|Mulya Jaya|Tirta Makmur|Candra Mukti|Candra Jaya'],
      ['tbb_pagardewa', 'Pagar Dewa', -4.4872, 104.896, 'mulus', 'Pagar Dewa|Bujung Dewa|Bujung Sari Marga|Pagar Dewa Suka Mulya|Cahyou Randu|Marga Jaya Indah'],
      ['tbb_lambukibang', 'Lambu Kibang', -4.4719, 105.0796, 'mulus', 'Lesung Bakti Jaya|Mekar Sari Jaya|Pagar Jaya|Sumber Rejo|Gunung Sari|Kibang Budi Jaya|Kibang Yekti Jaya|Kibang Tri Jaya|Gilang Tunggal Makarta|Kibang Mulya Jaya'],
      ['tbb_gunungterang', 'Gunung Terang', -4.4006, 105.0429, 'gunung', 'Gunung Terang|Gunung Agung|Toto Mulyo|Setia Bumi|Kagungan Jaya|Terang Mulya|Terang Bumi Agung|Setia Agung|Mulyo Jadi|Terang Makmur'],
      ['tbb_batuputih', 'Batu Putih', -4.5428, 105.0147, 'mulus', 'Mulyo Sari|Marga Sari|Toto Wonodadi|Sido Makmur|Panca Marga|Toto Katon|Toto Makmur|Margo Dadi|Marga Mulyo|Sakti Jaya'],
      ['tbb_gunungagung', 'Gunung Agung', -4.4139, 105.1806, 'gunung', 'Marga Jaya|Mekar Jaya|Suka Jaya|Mulya Jaya|Wono Rejo|Sumber Jaya|Bangun Jaya|Tunas Jaya|Jaya Murni|Tri Tunggal Jaya|Mulya Sari|Dwikora Jaya|Sumber Rejeki'],
      ['tbb_waykenanga', 'Way Kenanga', -4.3955, 104.906, 'mulus', 'Agung Jaya|Mercu Buana|Balam Jaya|Indraloka II|Pagar Buana|Indraloka I|Balam Asri|Indraloka Mukti|Indraloka Jaya']
    ]),
    /* 14. Kab. Tulang Bawang — 15 Kecamatan (151 Desa/Kelurahan) */
    tulangbawang: bangun(P, 'Kab. Tulang Bawang', [
      ['tbg_banjaragung', 'Banjar Agung', -4.418, 105.3143, 'mulus', 'Banjar Agung|Tunggal Warga|Dwi Warga Tunggal Jaya|Moris Jaya|Tri Dharma Wirajaya|Tri Mulya Jaya|Tri Mukti Jaya|Tri Tunggal Jaya|Warga Makmur Jaya|Warga Indah Jaya|Banjar Dewa'],
      ['tbg_banjarmargo', 'Banjar Margo', -4.5531, 105.3668, 'mulus', 'Ringin Sari|Catur Karya Buana Jaya|Bujuk Agung|Sukamaju|Penawar Jaya|Purwa Jaya|Agung Dalem|Sumber Makmur|Tri Tunggal Jaya|Agung Jaya|Penawar Rejo|Mekar Jaya'],
      ['tbg_banjarbaru', 'Banjar Baru', -4.3553, 105.4376, 'mulus', 'Jaya Makmur|Kahuripan Jaya|Bawang Sakti Jaya|Bawang Tirto Mulyo|Mekar Indah Jaya|Mekar Jaya|Balai Murni Jaya|Karya Murni Jaya|Panca Karsa Purna Jaya|Panca Mulia'],
      ['tbg_gedungaji', 'Gedung Aji', -4.4872, 105.196, 'mulus', 'Penawar Baru|Gedung Aji|Penawar|Aji Jaya Knpi|Kecubung Jaya|Kecubung Mulya|Aji Murni Jaya|Aji Mesir|Aji Permai Talang Buah|Bandar Aji Jaya'],
      ['tbg_penawaraji', 'Penawar Aji', -4.4719, 105.3796, 'mulus', 'Sumber Sari|Karya Makmur|Panca Tunggal Jaya|Gedung Harapan|Gedung Rejo Sakti|Wono Rejo|Gedung Asri|Pasar Batang|Suka Makmur'],
      ['tbg_meraksaaji', 'Meraksa Aji', -4.4006, 105.3429, 'mulus', 'Paduan Rajawali|Bangun Rejo|Sukarame|Bina Bumi|Karya Bhakti|Kecubung Raya|Marga Jaya|Mulyo Aji'],
      ['tbg_menggala', 'Menggala', -4.5428, 105.3147, 'mulus', 'Bujung Tenuk|Astra Ksetra|Ujung Gunung Ilir|Menggala Selatan|Ujung Gunung|Menggala Tengah|Menggala Kota|Kagungan Rahayu|Tiuh Tohou'],
      ['tbg_penawartama', 'Penawar Tama', -4.4139, 105.4806, 'mulus', 'Boga Tama|Tri Rejo Mulyo|Sidoharjo|Sidomulyo|Tri Jaya|Tri Tunggal Jaya|Wiratama|Pulo Gadung|Sidodadi|Dwimulyo|Rejo Sari|Wira Agung Sari|Sidomakmur|Trikarya'],
      ['tbg_rawajituselatan', 'Rawajitu Selatan', -4.3955, 105.206, 'mulus', 'Bumi Ratu|Hargo Rejo|Yudha Karya Jitu|Karya Jitu Mukti|Hargo Mulyo|Wono Agung|Medasari|Gedung Karya Jitu|Karya Cipta Abadi'],
      ['tbg_gedungmeneng', 'Gedung Meneng', -4.4811, 105.3691, 'mulus', 'Bakung Udik|Bakung Ilir|Gunung Tapa|Gedung Meneng|Gedung Bandar Rahayu|Gunung Tapa Ilir|Gunung Tapa Tengah|Gunung Tapa Udik|Gedung Bandar Rejo|Bakung Rahayu|Gedung Meneng Baru'],
      ['tbg_rawajitutimur', 'Rawajitu Timur', -4.4013, 105.3765, 'mulus', 'Bumi Dipasena Sentosa|Bumi Dipasena Utama|Bumi Dipasena Agung|Bumi Dipasena Jaya|Bumi Dipasena Mulya|Bumi Dipasena Makmur|Bumi Dipasena Sejahtera|Bumi Dipasena Abadi'],
      ['tbg_rawapitu', 'Rawa Pitu', -4.5061, 105.2763, 'mulus', 'Rawa Ragil|Gedung Jaya|Duto Yoso Mulyo|Andalas Cermin|Panggung Mulyo|Batang Hari|Sumber Agung|Bumi Sari|Mulyo Dadi'],
      ['tbg_gedungajibaru', 'Gedung Aji Baru', -4.4864, 105.4855, 'mulus', 'Batu Ampar|Suka Bhakti|Sido Mukti|Makarti Tama|Setia Tama|Mesir Dwi Jaya|Sumber Jaya|Mekar Asri|Sidomekar'],
      ['tbg_denteteladas', 'Dente Teladas', -4.3235, 105.2636, 'mulus', 'Pasiran Jaya|Bratasena Mandiri|Bratasena Adiwarna|Sungai Nibung|Mahabang|Kuala Teladas|Kekatung|Teladas|Way Dente|Dente Makmur|Pendowo Asri|Sungai Burung'],
      ['tbg_menggalatimur', 'Menggala Timur', -4.4833, 105.3553, 'mulus', 'Menggala|Sungai Luar|Bedarou Indah|Kibang|Cempaka Jaya|Tri Makmur Jaya|Kahuripan Dalam|Lebuh Dalem|Cempaka Dalam|Lingai']
    ]),
    /* 15. Kab. Mesuji — 7 Kecamatan (105 Desa/Kelurahan) */
    mesuji: bangun(P, 'Kab. Mesuji', [
      ['msj_wayserdang', 'Way Serdang', -3.988, 105.3443, 'mulus', 'Bumi Harapan|Buko Poso|Hadi Mulyo|Gedung Boga/raja|Suka Agung|Rejo Mulyo|Labuhan Baru|Panca Warna|Kebun Dalam|Kejadian|Labuhan Batin|Labuhan Makmur|Gedung Sri Mulyo|Labuhan Permai|Sumber Rejo|Margo Bhakti|Labuhan Mulya|Karang Mulya|Tri Tunggal Jaya|Suka Mandiri'],
      ['msj_simpangpematang', 'Simpang Pematang', -4.1231, 105.3968, 'mulus', 'Budi Aji|Simpang Pematang|Harapan Jaya|Margo Rahayu|Wira Bangun|Agung Batin|Bangun Mulyo|Jaya Sakti|Rejo Binangun|Simpang Mesuji|Margo Makmur|Aji Jaya|Mulya Agung'],
      ['msj_pancajaya', 'Panca Jaya', -3.9253, 105.4676, 'mulus', 'Mukti Karya|Adi Luhur|Fajar Baru|Adi Mulyo|Fajar Asri|Fajar Indah|Adi Karya Mulya'],
      ['msj_tanjungraya', 'Tanjung Raya', -4.0572, 105.226, 'mulus', 'Muara Tenang|Brabasan|Gedung Ram|Mekar Sari|Sinar Laga|Wira Jaya|Bangun Jaya|Bujung Buring|Harapan Mukti|Tri Karya Mulya|Tanjung Sari|Kagungan Dalam|Sri Tanjung|Berasan Makmur|Mekar Jaya|Gedung Mulya|Tanjung Harapan|Muara Tenang Timur|Sriwijaya|Mukti Jaya|Bujung Buring Baru'],
      ['msj_mesuji', 'Mesuji', -4.0419, 105.4096, 'mulus', 'Tirta Laga|Wiralaga I|Wiralaga II|Tanjung Serayan|Nipah Kuning|Sungai Badak|Sidomulyo|Sumber Makmur|Mulya Sari|Wiralaga Mulya|Suka Maju'],
      ['msj_mesujitimur', 'Mesuji Timur', -3.9706, 105.3729, 'mulus', 'Pangkal Mas Mulya|Pangkal Mas Jaya|Tanjung Mas Makmur|Muara Mas|Tanjung Mas Mulya|Tanjung Mas Jaya|Wonosari|Dwi Karya Mustika|Eka Mulya|Marga Jadi|Tanjung Menang|Talang Batu|Sungai Cambai|Margo Jaya|Pangkal Mas|Tanjung Menang Raya|Tebing Karya Mandiri|Tanjung Mas Rejo|Margo Mulyo|Muara Asri'],
      ['msj_rawajituutara', 'Rawajitu Utara', -4.1128, 105.3447, 'mulus', 'Sidang Gunung Tiga|Sidang Bandar Anom|Sidang Kurnia Agung|Sidang Iso Mukti|Sidang Sido Rahayu|Sidang Way Puji|Panggung Jaya|Tlogo Rejo|Panggung Rejo|Sungai Buaya|Sungai Sidang|Sidang Muara Jaya|Sidang Makmur']
    ])
  };

  var PENDUDUK = {
    lampung: 1214300,
    metro: 174500,
    lampungselatan: 1102400,
    pesawaran: 489600,
    pringsewu: 421300,
    tanggamus: 662800,
    pesisirbarat: 171200,
    lampungbarat: 311500,
    lampungtengah: 1512600,
    lampungtimur: 1138400,
    lampungutara: 651900,
    waykanan: 487200,
    tulangbawangbarat: 294800,
    tulangbawang: 438600,
    mesuji: 239400
  };

  var KORIDOR = {
    jtts: {
      nama: 'Jalan Tol Trans-Sumatera (Bakauheni – Terbanggi Besar – Pematang Panggang)',
      rute: 'Pelabuhan Bakauheni – Kalianda – Bandar Lampung – Gunung Sugih – Terbanggi Besar – Menggala – Mesuji – Kayuagung (Sumsel)',
      panjangKm: 285,
      utama: 'Tulang punggung tol cepat penghubung Pelabuhan Bakauheni (Selat Sunda) hingga Sumatera Selatan'
    },
    jalinbar_lpg: {
      nama: 'Jalan Lintas Barat Lampung (Bengkulu – Krui – Bandar Lampung)',
      rute: 'Perbatasan Kaur (Bengkulu) – Krui (Pesisir Barat) – Kota Agung (Tanggamus) – Pringsewu – Gedong Tataan – Bandar Lampung',
      panjangKm: 245,
      utama: 'Koridor wisata pantai surfing Krui, pegunungan TNBBS dan jalur penghubung Bengkulu ke Bandar Lampung'
    },
    jalinteng_lpg: {
      nama: 'Jalan Lintas Tengah Lampung (Bandar Lampung – Kotabumi – Way Kanan)',
      rute: 'Bandar Lampung – Terbanggi Besar – Kotabumi (Lampung Utara) – Bukit Kemuning – Blambangan Umpu (Way Kanan) – Martapura (Sumsel)',
      panjangKm: 210,
      utama: 'Jalur logistik tengah penghubung Bandar Lampung dengan OKU Timur dan Sumatera Selatan'
    }
  };

  var MASJID = {
    lampung: [
      { nama: 'Masjid Agung Al-Furqon Bandar Lampung', kota: 'Kota Bandar Lampung', kec: 'Teluk Betung Utara', ket: 'Masjid agung ikonik dengan menara pandang megah di pusat Kota Bandar Lampung' },
      { nama: 'Masjid Taqwa Kota Metro', kota: 'Kota Metro', kec: 'Metro Pusat', ket: 'Masjid bersejarah pusat syiar Islam dan ikon alun-alun Taman Merdeka Kota Metro' },
      { nama: 'Masjid Agung Kalianda', kota: 'Kab. Lampung Selatan', kec: 'Kalianda', ket: 'Masjid agung megah di jalur menuju Pelabuhan Bakauheni dan kaki Gunung Rajabasa' },
      { nama: 'Masjid Baitus Shobur (Masjid 99 Cahaya)', kota: 'Kab. Tulang Bawang Barat', kec: 'Tulang Bawang Tengah', ket: 'Masjid kontemporer karya arsitek Andra Matin tanpa kubah yang ikonik di Tubaba' },
      { nama: 'Masjid Agung Al-Falah Liwa', kota: 'Kab. Lampung Barat', kec: 'Balik Bukit', ket: 'Masjid agung sejuk di dataran tinggi Liwa, Bumi Sekala Brak Lampung Barat' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('lampung', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'lampung', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
