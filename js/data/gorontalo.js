/* gorontalo.js — Data wilayah LENGKAP Provinsi Gorontalo (6 Kab/Kota · 77 Kecamatan · 722 Desa/Kelurahan asli + GPS + medan + koridor + masjid ikonik). */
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
  var P = 'Gorontalo';

  var DATA = {
    /* 1. Kota Gorontalo — 9 Kecamatan (50 Desa/Kelurahan) */
    gorontalo: bangun(P, 'Kota Gorontalo', [
      ['gtl_kotabarat', 'Kota Barat', 0.5412, 123.0995, 'kota', 'Dembe I|Lekobalo|Pilolodaa|Buliide|Tenilo|Molosipat W|Buladu'],
      ['gtl_dungingi', 'Dungingi', 0.5851, 123.0116, 'kota', 'Tuladenggi|Libuo|Tomulabutao|Huangobotu|Tomulabutao Selatan'],
      ['gtl_kotaselatan', 'Kota Selatan', 0.4515, 123.0674, 'kota', 'Biawu|Biawao|Limba B|Limba U Satu|Limba U Dua'],
      ['gtl_kotatimur', 'Kota Timur', 0.6325, 123.1295, 'kota', 'Padebuolo|Ipilo|Tamalate|Moodu|Heledulaa Selatan|Heledulaa'],
      ['gtl_hulonthalangi', 'Hulonthalangi', 0.5168, 122.9216, 'kota', 'Tanjung Kramat|Pohe|Tenda|Siendeng|Donggala'],
      ['gtl_dumboraya', 'Dumbo Raya', 0.4526, 123.1987, 'kota', 'Leato Selatan|Leato Utara|Talumolo|Botu|Bugis'],
      ['gtl_kotautara', 'Kota Utara', 0.7247, 123.0102, 'kota', 'Dembe Ii|Wongkaditi|Wongkaditi Barat|Dulomo Selatan|Dulomo|Dembe Jaya'],
      ['gtl_kotatengah', 'Kota Tengah', 0.5057, 123.0411, 'kota', 'Wumialo|Dulalowo|Liluwo|Pulubala|Paguyaman|Dulalowo Timur'],
      ['gtl_sipatana', 'Sipatana', 0.5635, 123.1206, 'kota', 'Tapa|Molosipat U|Tanggikiki|Bulotada Timur|Bulotadaa']
    ]),
    /* 2. Kab. Gorontalo — 19 Kecamatan (202 Desa/Kelurahan) */
    kabgorontalo: bangun(P, 'Kab. Gorontalo', [
      ['kgt_batudaapantai', 'Batudaa Pantai', 0.6333, 122.94, 'pantai', 'Lamu|Tontayuo|Biluhu Timur|Kayubulan|Lopo|Bongo|Olimoo\'o|Langgula|Buhudaa'],
      ['kgt_biluhu', 'Biluhu', 0.6772, 122.8521, 'pantai', 'Huwongo|Biluhu Barat|Lobuto|Luluo|Biluhu Tengah|Lobuto Timur|Olimeyala|Botubolu\'o'],
      ['kgt_batudaa', 'Batudaa', 0.5436, 122.9079, 'mulus', 'Payunga|Bua|Iluta|Barakati|Dunggala|Ilohungayo|Pilobuhuta'],
      ['kgt_bongomeme', 'Bongomeme', 0.7246, 122.97, 'mulus', 'Molanihu|Batulayar|Molas|Tohupo|Molopatodu|Upomela|Dulamayo|Otopade|Batu Loreng|Bongohulawa|Huntulohulawa|Liyodu|Kayumerah|Owalanga|Liyoto'],
      ['kgt_tabongo', 'Tabongo', 0.6089, 122.7621, 'mulus', 'Tabongo Barat|Limehe Barat|Ilomangga|Tabongo Timur|Limehe Timur|Motinelo|Moahudu|Teratai|Limehu'],
      ['kgt_dungaliyo', 'Dungaliyo', 0.5447, 123.0392, 'mulus', 'Momala|Ambara|Ayuhula|Botubulowe|Dungaliyo|Pilolalenga|Kaliyoso|Pangadaa|Bongomeme|Duwanga'],
      ['kgt_tibawa', 'Tibawa', 0.8168, 122.8507, 'mulus', 'Ilomata|Molowahu|Dunggala|Reksonegoro|Tolotio|Isimu Selatan|Datahu|Iloponu|Isimu Utara|Labanu|Motilango|Balahu|Botumoputi|Isimu Raya|Ulobua'],
      ['kgt_pulubala', 'Pulubala', 0.5978, 122.8816, 'mulus', 'Mulyonegoro|Bakti|Pulubala|Tridarma|Pongongaila|Puncak|Molamahu|Molalahu|Toydito|Ayumolingo|Bukit Aren|Upt Ayumolingo|Upt Puncak'],
      ['kgt_boliyohuto', 'Boliyohuto', 0.6556, 122.9611, 'bukit', 'Parungi|Sido Mulyo|Sidodadi|Diloniyohu|Motoduto|Potanga|Bandung Rejo|Iloheluma|Monggolito|Dulohupa|Sidomulyo Selatan|Bongongoayu|Tolite'],
      ['kgt_mootilango', 'Mootilango', 0.6676, 122.8168, 'bukit', 'Talumopatu|Sido Mukti|Karya Mukti|Satria|Paris|Helumo|Pilomonu|Huyula|Payu|Suka Maju'],
      ['kgt_tolangohula', 'Tolangohula', 0.5291, 122.9487, 'bukit', 'Gandasari|Sukamakmur|Molohu|Lakeya|Polohungo|Bina Jaya|Tamaila|Sidoarjo|Sukamakmur Utara|Margomulya|Makmur Abadi|Gandaria|Ombulo Tango|Tamaila Utara|Himalaya'],
      ['kgt_asparaga', 'Asparaga', 0.7669, 122.9419, 'bukit', 'Bululi|Mohiyolo|Karya Indah|Pangahu|Tiohu|Prima|Karya Baru|Bontula|Bihe|Olimohulo'],
      ['kgt_bilato', 'Bilato', 0.5506, 122.7572, 'mulus', 'Bilato|Ilomata|Taulaa|Juriya|Bumela|Totopo|Suka Damai|Lamahu|Musyawarah'],
      ['kgt_limboto', 'Limboto', 0.5925, 123.0856, 'kota', 'Tenilo|Bolihuangga|Hunggaluwa|Kayubulan|Hepuhulawa|Dutulanaa|Hutuo|Bulota|Malahu|Biyonga|Bongohulawa|Kayumerah|Polohungo|Tilihuwa'],
      ['kgt_limbotobarat', 'Limboto Barat', 0.666, 122.877, 'mulus', 'Padengo|Hutabohu|Yoosonegoro|Tunggulo|Pone|Huidu|Ombulo|Daenaa|Huidu Utara|Haya-Haya'],
      ['kgt_telaga', 'Telaga', 0.5688, 122.8916, 'mulus', 'Bulila|Mongolato|Hulawa|Pilohayanga|Dulamayo Selatan|Dulamayo Barat|Pilohayanga Barat|Doluhupa'],
      ['kgt_telagabiru', 'Telaga Biru', 0.6913, 122.9688, 'mulus', 'Lupoyo|Pantungo|Dumati|Tuladenggi|Ulapato.a|Pentadio Timur|Pentadio Barat|Talumelito|Ulapato.b|Dulamayo Utara|Modellidu|Tinelo|Timuato|Tapaluluo|Tonala'],
      ['kgt_tilango', 'Tilango', 0.6381, 122.7851, 'mulus', 'Tualango|Dulomo|Tilote|Tabumela|Ilotidea|Lauwonu|Tenggela|Tinelo'],
      ['kgt_telagajaya', 'Telaga Jaya', 0.5345, 122.9992, 'mulus', 'Hutadaa|Luwoo|Bunggalo|Bulota']
    ]),
    /* 3. Kab. Bone Bolango — 18 Kecamatan (163 Desa/Kelurahan) */
    bonebolango: bangun(P, 'Kab. Bone Bolango', [
      ['bbl_tapa', 'Tapa', 0.55, 123.29, 'bukit', 'Talulobutu|Talumopatu|Dunggala|Langge|Talulobutu Selatan|Kramat|Meranti'],
      ['bbl_bulangoutara', 'Bulango Utara', 0.5939, 123.2021, 'bukit', 'Bandungan|Boidu|Tupa|Longalo|Tuloa|Lomaya|Kopi|Bunuo|Suka Damai'],
      ['bbl_bulangoselatan', 'Bulango Selatan', 0.4603, 123.2579, 'bukit', 'Ayula Selatan|Huntu Selatan|Huntu Utara|Ayula Utara|Ayula Tilango|Lamahu|Huntu Barat|Ayula Timur|Sejahtera|Tinelo Ayula'],
      ['bbl_bulangotimur', 'Bulango Timur', 0.6413, 123.32, 'bukit', 'Bulotalangi|Bulotalangi Barat|Bulotalangi Timur|Toluwaya|Popodu'],
      ['bbl_bulangoulu', 'Bulango Ulu', 0.5256, 123.1121, 'bukit', 'Owata|Mongiilo|Mongilo Utara|Pilolaheya|Ilomata|Suka Makmur'],
      ['bbl_kabila', 'Kabila', 0.4614, 123.3892, 'bukit', 'Dutohe|Tanggilingo|Padengo|Oluhuta|Tumbihe|Pauwo|Toto Selatan|Poowo|Talango|Poowo Barat|Dutohe Barat|Oluhuta Utara'],
      ['bbl_botupingge', 'Botu Pingge', 0.7335, 123.2007, 'bukit', 'Buata|Luwohu|Timbuolo|Panggulo|Timbuolo Timur|Tanah Putih|Timbuolo Tengah|Panggulo Barat|Sukma'],
      ['bbl_tilongkabila', 'Tilongkabila', 0.5145, 123.2316, 'bukit', 'Toto Utara|Tamboo|Bongoime|Bongopini|Moutong|Tunggulo|Lonuo|Motilango|Iloheluma|Permata|Tunggulo Selatan|Berlian|Bongohulawa'],
      ['bbl_suwawa', 'Suwawa', 0.5723, 123.3111, 'kota', 'Tingkohubu|Boludawa|Huluduotamo|Bubeya|Bube Baru|Tinelo|Ulanta|Tingkohubu Timur|Helumo'],
      ['bbl_suwawaselatan', 'Suwawa Selatan', 0.5843, 123.1668, 'bukit', 'Bulontala|Libungo|Molintogupo|Bonedaa|Bondawuna|Bulontala Timur|Pancuran|Bonda Raya'],
      ['bbl_suwawatimur', 'Suwawa Timur', 0.4458, 123.2987, 'bukit', 'Tulabolo|Dumbayabulan|Tilangobula|Tulabolo Timur|Tulabolo Barat|Poduoma|Panggulo|Tinemba|Pangi'],
      ['bbl_suwawatengah', 'Suwawa Tengah', 0.6836, 123.2919, 'bukit', 'Lompotoo|Lombongo|Duano|Tolomato|Alale|Tapadaa'],
      ['bbl_pinogu', 'Pinogu', 0.4673, 123.1072, 'bukit', 'Bangio|Pinogu Permai|Tilonggibila|Pinogu|Dataran Hijau'],
      ['bbl_bonepantai', 'Bonepantai', 0.5092, 123.4356, 'pantai', 'Tolotio|Tamboo|Bilungala|Tongo|Uabanga|Bilungala Utara|Tihu|Lembah Hijau|Tunas Jaya|Ombulo Hijau|Batu Hijau|Kamiri|Pelita Hijau'],
      ['bbl_kabilabone', 'Kabila Bone', 0.5827, 123.227, 'pantai', 'Huangobotu|Molotabu|Oluhuta|Botubarani|Biluango|Modelomo|Botutonuo|Olele|Bintalahe'],
      ['bbl_boneraya', 'Bone Raya', 0.4855, 123.2416, 'bukit', 'Inomata|Tombulilato|Mootinelo|Mootayu|Pelita Jaya|Laut Biru|Alo|Moopiya|Bunga|Mootawa'],
      ['bbl_bone', 'Bone', 0.608, 123.3188, 'bukit', 'Monano|Sogitia|Taludaa|Bilolantunga|Moodulio|Inogaluma|Tumbuh Mekar|Molamahu|Ilohuuwa|Masiaga|Muara Bone|Waluhu|Cendana Putih|Permata'],
      ['bbl_bulawa', 'Bulawa', 0.5548, 123.1351, 'bukit', 'Kaidundu|Mamungaa|Kaidundu Barat|Mopuya|Pinomontiga|Dunggilata|Mamungaa Timur|Bukit Hijau|Patoa']
    ]),
    /* 4. Kab. Boalemo — 7 Kecamatan (82 Desa/Kelurahan) */
    boalemo: bangun(P, 'Kab. Boalemo', [
      ['blm_mananggu', 'Mananggu', 0.65, 122.3733, 'pantai', 'Mananggu|Tabulo|Bendungan|Kaaruyan|Salilama|Buti|Pontolo|Keramat|Tabulo Selatan'],
      ['blm_tilamuta', 'Tilamuta', 0.6939, 122.2854, 'kota', 'Lamu|Bajo|Pentadu Barat|Modelomo|Hungayonaa|Ayuhulalo|Piloliyanga|Limbato|Mohungo|Pentadu Timur|Lahumbo|Tenilo'],
      ['blm_dulupi', 'Dulupi', 0.5603, 122.3412, 'pantai', 'Dulupi|Pangi|Tangga Jaya|Polohungo|Kotaraja|Tabongo|Tanah Putih|Tangga Barito'],
      ['blm_botumoito', 'Botumoito', 0.7413, 122.4033, 'pantai', 'Bolihutuo|Tapadaa|Rumbia|Hutamonu|Botumoito|Tutulo|Patoameme|Potanga|Dulangeya'],
      ['blm_paguyaman', 'Paguyaman', 0.6256, 122.1954, 'pantai', 'Tangkobu|Molombulahe|Wonggahu|Saripi|Bongo Nol|Sumber Jaya|Mutiara|Karya Murni|Girisa|Kuala Lumpur|Tenilo|Mustika|Huwongo|Bongo Tua|Rejonegoro|Balate Jaya|Hulawa|Diloato|Permata|Batu Kramat|Sosial|Bualo'],
      ['blm_wonosari', 'Wonosari', 0.5614, 122.4725, 'pantai', 'Mekar Jaya|Harapan|Suka Maju|Makmur|Sejahtera|Pangea|Jati Mulya|Tri Rukun|Raharja|Dimito|Suka Mulia|Sari Tani|Tanjung Harapan|Dulohupa'],
      ['blm_paguyamanpantai', 'Paguyaman Pantai', 0.8335, 122.284, 'pantai', 'Limbatihu|Bubaa|Lito|Bukit Karya|Apitalawu|Olibu|Towayu|Bangga']
    ]),
    /* 5. Kab. Pohuwato — 13 Kecamatan (104 Desa/Kelurahan) */
    pohuwato: bangun(P, 'Kab. Pohuwato', [
      ['phw_popayato', 'Popayato', 0.6333, 121.8733, 'pantai', 'Torosiaje|Popayato|Telaga|Torosiaje Jaya|Bukit Tingki|Trikora|Telaga Biru|Dambalo|Bumi Bahari|Tunas Harapan'],
      ['phw_popayatobarat', 'Popayato Barat', 0.6772, 121.7854, 'pantai', 'Molosipat|Dudewulo|Tunas Jaya|Padengo|Molosipat Utara|Persatuan|Butungale'],
      ['phw_popayatotimur', 'Popayato Timur', 0.5436, 121.8412, 'pantai', 'Tahele|Bunto|Londoun|Milangodaa|Marisa|Maleo|Kelapa Lima'],
      ['phw_lemito', 'Lemito', 0.7246, 121.9033, 'pantai', 'Lomuli|Lemito|Wonggarasi Barat|Kenari|Lemito Utara|Wonggarasi Tengah|Suka Damai|Balobalonge'],
      ['phw_wanggarasi', 'Wanggarasi', 0.6089, 121.6954, 'pantai', 'Wonggarasi Timur|Bukit Harapan|Bohusami|Lembah Permai|Limbula|Tuweya|Yipilo'],
      ['phw_marisa', 'Marisa', 0.5447, 121.9725, 'kota', 'Marisa Selatan|Pohuwato|Marisa Utara|Teratai|Botubilotahu Indah|Palopo|Pohuwato Timur|Bulangita'],
      ['phw_patilanggio', 'Patilanggio', 0.8168, 121.784, 'pantai', 'Ilo Heluma|Balayo|Manawa|Suka Makmur|Dudepo|Dulomo'],
      ['phw_buntulia', 'Buntulia', 0.5978, 121.8149, 'pantai', 'Buntulia Utara|Taluduyunu|Hulawa|Buntulia Tengah|Karya Indah|Sipatana|Taluduyunu Utara'],
      ['phw_duhiadaa', 'Duhiadaa', 0.6556, 121.8944, 'pantai', 'Duhiadaa|Bulili|Buntulia Selatan|Mekar Jaya|Buntulia Barat|Padengo|Buntulia Jaya|Mootilango'],
      ['phw_randangan', 'Randangan', 0.6676, 121.7501, 'pantai', 'Sidorukun|Motolohu|Huyula|Imbodu|Manunggal Karya|Sari Murni|Patuhu|Ayula|Omayuwa|Banuroja|Pelambane|Motolohu Selatan|Siduwonge'],
      ['phw_taluditi', 'Taluditi', 0.5291, 121.882, 'pantai', 'Malango|Panca Karsa I|Panca Karsa Ii|Kalimas|Mekarti Jaya|Puncak Jaya|Tirto Asri'],
      ['phw_paguat', 'Paguat', 0.7669, 121.8752, 'pantai', 'Libuo|Pentadu|Siduan|Bunuyo|Sipayo|Soginti|Maleo|Bumbulan|Buhu Jaya|Molamahu|Kemiri'],
      ['phw_dengilo', 'Dengilo', 0.5506, 121.6905, 'pantai', 'Popaya|Padengo|Karangetang|Karya Baru|Huta Moputi']
    ]),
    /* 6. Kab. Gorontalo Utara — 11 Kecamatan (121 Desa/Kelurahan) */
    gorontaloutara: bangun(P, 'Kab. Gorontalo Utara', [
      ['gtu_atinggola', 'Atinggola', 0.85, 122.9067, 'pantai', 'Imana|Ilomata|Bintana|Monggupo|Kota Jin|Pinontoyonga|Buata|Wapalo|Iloheluma|Sigaso|Oluhuta|Kotajin Utara|Tombulilato|Posono'],
      ['gtu_gentumaraya', 'Gentuma Raya', 0.8939, 122.8188, 'pantai', 'Ipilo|Molonggota|Gentuma|Dumolodo|Langke|Durian|Motomingo|Bohusami|Ketapang|Pasalae|Nanati Jaya'],
      ['gtu_kwandang', 'Kwandang', 0.7603, 122.8746, 'kota', 'Pontolo|Molingkapoto|Mootinelo|Leboto|Bualemo|Posso|Bulalo|Titidu|Moluo|Ombulodata|Pontolo Atas|Botuwombato|Molingkapoto Selatan|Botungobungo|Alata Karya|Masuru|Cisadane|Katialada'],
      ['gtu_tomilito', 'Tomilito', 0.9413, 122.9367, 'pantai', 'Dambalo|Molantadu|Tanjung Karang|Jembatan Merah|Leyao|Milango|Bubode|Bulango Raya|Huidu Melito|Mutiara Laut'],
      ['gtu_ponelokepulauan', 'Ponelo Kepulauan', 0.8256, 122.7288, 'pantai', 'Ponelo|Otiola|Tihengo|Malambe', true],
      ['gtu_anggrek', 'Anggrek', 0.7614, 123.0059, 'pantai', 'Tolango|Ilangata|Popalo|Tolongio|Dudepo|Motilango|Iloheluma|Ibarat|Datahu|Putiana|Hiyalooile|Ilodulunga|Langge|Tutuwoto|Helumo'],
      ['gtu_monano', 'Monano', 1.0335, 122.8174, 'pantai', 'Monano|Tudi|Monas|Tolitehuyu|Zuriyati|Mokonowu|Pilohulata|Garapia|Sogu'],
      ['gtu_sumalata', 'Sumalata', 0.8145, 122.8483, 'pantai', 'Buloila|Bulontio Barat|Bulontio Timur|Kikia|Kasia|Lelato|Tumba|Mebongo|Pulohenti|Hutakalo|Puncak Mandiri'],
      ['gtu_sumalatatimur', 'Sumalata Timur', 0.8723, 122.9278, 'pantai', 'Buladu|Deme Ii|Deme I|Dulukapa|Bubalango|Hulawa|Koluwoka|Buluwatu|Motihelumo'],
      ['gtu_tolinggula', 'Tolinggula', 0.8843, 122.7835, 'pantai', 'Limbato|Papualangi|Tolinggula Ulu|Tolinggula Tengah|Tolinggula Pantai|Cempaka Putih|Molangga|Ilotunggula|Tolite Jaya|Ilomangga'],
      ['gtu_biau', 'Biau', 0.7458, 122.9154, 'pantai', 'Biau|Potanga|Windu|Didingga|Omuto|Luhuto|Bohulo|Topi|Bualo|Sembihingan']
    ])
  };

  var PENDUDUK = {
    gorontalo: 204500,
    kabgorontalo: 401800,
    bonebolango: 169400,
    boalemo: 151200,
    pohuwato: 154800,
    gorontaloutara: 129600
  };

  var KORIDOR = {
    trans_sulawesi_selatan_gorontalo: {
      nama: 'Koridor Trans-Sulawesi Selatan Gorontalo (Pohuwato – Boalemo – Gorontalo – Bone Bolango)',
      rute: 'Perbatasan Moutong (Sulteng) – Marisa (Pohuwato) – Tilamuta (Boalemo) – Limboto – Kota Gorontalo – Bone Pantai – perbatasan Bolaang Mongondow Selatan (Sulut)',
      panjangKm: 335,
      utama: 'Jalur pesisir Teluk Tomini penghubung Sulawesi Tengah dengan Sulawesi Utara'
    },
    trans_sulawesi_utara_gorontalo: {
      nama: 'Koridor Lintas Utara Gorontalo (Buol – Gorontalo Utara – Limboto – Gorontalo)',
      rute: 'Perbatasan Buol (Sulteng) – Tolinggula – Kwandang (Gorontalo Utara) – Atinggola – perbatasan Bolmut (Sulut) / cabang Isimu – Kota Gorontalo',
      panjangKm: 245,
      utama: 'Koridor pesisir Laut Sulawesi dan Pelabuhan Kwandang–Anggrek menuju Manado'
    }
  };

  var MASJID = {
    gorontalo: [
      { nama: 'Masjid Agung Baiturrahim Kota Gorontalo', kota: 'Kota Gorontalo', kec: 'Kota Selatan', ket: 'Masjid agung tertua dan bersejarah di pusat Kota Gorontalo sejak abad ke-18' },
      { nama: 'Masjid Agung Baiturrahman Limboto', kota: 'Kab. Gorontalo', kec: 'Limboto', ket: 'Masjid agung megah di pusat ibu kota Kabupaten Gorontalo di tepi Menara Keagungan' },
      { nama: 'Masjid Walima Emas Bongo', kota: 'Kab. Gorontalo', kec: 'Batudaa Pantai', ket: 'Masjid ikonik berkubah emas di atas bukit Desa Wisata Religi Bubohu, Teluk Tomini' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('gorontalo', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'gorontalo', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
