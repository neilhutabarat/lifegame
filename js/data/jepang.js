/* jepang.js — Peta Wilayah Jepang LENGKAP 47 Prefektur (To-Do-Fu-Ken) dari Hokkaido hingga Okinawa -> Kota/Distrik -> Ward/Desa.
   Menghubungkan Feri RoRo Busan ↔ Hakata (Fukuoka), Shanghai ↔ Osaka Nanko, serta Taiwan ↔ Naha (Okinawa). */
(function (g) {
  'use strict';
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  /* === 1. HOKKAIDO & TOHOKU (7 Prefektur) === */
  var JP_UTARA = 'Jepang Utara (Hokkaido & Tohoku)';
  var DATA_UTARA = {
    jp_hokkaido: bangun(JP_UTARA, 'Hokkaido (Sapporo–Hakodate–Asahikawa)', [
      ['jp_hkd_sapporo', 'Sapporo, Otaru & Chitose', 43.0618, 141.3545, 'kota', 'Odori Sapporo|Susukino|Sapporo Station|Otaru Canal|New Chitose|Teine', 1],
      ['jp_hkd_hakodate', 'Hakodate, Asahikawa, Kushiro & Wakkanai', 41.7687, 140.7288, 'gunung', 'Hakodate Port|Goryokaku|Asahikawa|Furano|Obihiro|Kushiro|Abashiri|Wakkanai', 1]
    ]),
    jp_aomori: bangun(JP_UTARA, 'Prefektur Aomori (Terowongan Seikan)', [
      ['jp_aom_kota', 'Aomori, Hirosaki & Hachinohe', 40.8244, 140.7400, 'pesisir', 'Aomori Port|Nebuta Warasse|Hirosaki Castle|Hachinohe|Towada|Oma', 1]
    ]),
    jp_iwate: bangun(JP_UTARA, 'Prefektur Iwate (Morioka–Hiraizumi)', [
      ['jp_iwt_kota', 'Morioka, Ichinoseki & Miyako', 39.7036, 141.1527, 'gunung', 'Morioka|Hiraizumi|Hanamaki|Kitakami|Miyako|Kamaishi', 1]
    ]),
    jp_miyagi: bangun(JP_UTARA, 'Prefektur Miyagi (Sendai–Matsushima)', [
      ['jp_myg_kota', 'Sendai, Matsushima & Ishinomaki', 38.2682, 140.8694, 'kota', 'Aoba-ku Sendai|Ichibancho|Matsushima Bay|Ishinomaki|Shiogama|Zao', 1]
    ]),
    jp_akita: bangun(JP_UTARA, 'Prefektur Akita (Akita–Oga–Kakunodate)', [
      ['jp_akt_kota', 'Akita, Yokote & Kakunodate', 39.7186, 140.1024, 'pesisir', 'Akita Senshu|Oga Peninsula|Kakunodate|Yokote|Noshiro|Odate', 1]
    ]),
    jp_yamagata: bangun(JP_UTARA, 'Prefektur Yamagata (Yamagata–Zao–Ginzan)', [
      ['jp_ymg_kota', 'Yamagata, Yonezawa & Tsuruoka', 38.2404, 140.3633, 'gunung', 'Yamagata City|Yamadera|Zao Onsen|Ginzan Onsen|Yonezawa|Tsuruoka|Sakata', 1]
    ]),
    jp_fukushima: bangun(JP_UTARA, 'Prefektur Fukushima (Fukushima–Aizuwakamatsu)', [
      ['jp_fks_kota', 'Fukushima, Koriyama, Aizuwakamatsu & Iwaki', 37.7503, 140.4676, 'gunung', 'Fukushima|Koriyama|Aizuwakamatsu (Tsuruga)|Inawashiro|Iwaki|Shirakawa', 1]
    ])
  };

  /* === 2. KANTO (7 Prefektur) === */
  var JP_KANTO = 'Wilayah Kanto (Tokyo & Sekitarnya)';
  var DATA_KANTO = {
    jp_ibaraki: bangun(JP_KANTO, 'Prefektur Ibaraki (Mito–Tsukuba)', [
      ['jp_ibr_kota', 'Mito, Tsukuba, Hitachi & Kashima', 36.3418, 140.4468, 'mulus', 'Kairaku-en Mito|Tsukuba Science City|Oarai Port|Hitachi|Kashima|Tsuchiura', 1]
    ]),
    jp_tochigi: bangun(JP_KANTO, 'Prefektur Tochigi (Utsunomiya–Nikko)', [
      ['jp_tcg_kota', 'Utsunomiya, Nikko & Nasu', 36.5658, 139.8836, 'gunung', 'Utsunomiya|Nikko Toshogu|Lake Chuzenji|Nasu Highlands|Ashikaga|Oyama', 1]
    ]),
    jp_gunma: bangun(JP_KANTO, 'Prefektur Gunma (Maebashi–Takasaki–Kusatsu)', [
      ['jp_gnm_kota', 'Maebashi, Takasaki & Kusatsu Onsen', 36.3911, 139.0608, 'gunung', 'Maebashi|Takasaki|Kusatsu Onsen|Ikaho|Isesaki|Ota|Tomioka', 1]
    ]),
    jp_saitama: bangun(JP_KANTO, 'Prefektur Saitama (Saitama–Kawagoe–Chichibu)', [
      ['jp_sit_kota', 'Omiya, Urawa, Kawagoe & Chichibu', 35.8617, 139.6455, 'kota', 'Omiya|Urawa|Kawagoe Little Edo|Tokorozawa|Koshigaya|Chichibu|Kumagaya', 1]
    ]),
    jp_chiba: bangun(JP_KANTO, 'Prefektur Chiba (Chiba–Narita–Disney)', [
      ['jp_chb_kota', 'Chiba, Urayasu, Narita & Kisarazu', 35.6073, 140.1063, 'kota', 'Makuhari Chiba|Urayasu (Tokyo Bay)|Funabashi|Narita Airport|Kashiwa|Tateyama|Choshi', 1]
    ]),
    jp_tokyo: bangun(JP_KANTO, 'Tokyo Metropolis (23 Wards–Tama)', [
      ['jp_tyo_kota', 'Tokyo 23 Wards (Shinjuku–Shibuya–Asakusa–Ginza)', 35.6762, 139.6503, 'kota', 'Shinjuku|Shibuya|Ginza|Akihabara|Asakusa|Ueno|Roppongi|Odaiba|Ikebukuro|Tokyo Port', 1],
      ['jp_tyo_tama', 'Hachioji, Tachikawa, Machida & Takao', 35.6550, 139.3239, 'kota', 'Hachioji|Mount Takao|Tachikawa|Kichijoji|Chofu|Machida|Ome', 1]
    ]),
    jp_kanagawa: bangun(JP_KANTO, 'Prefektur Kanagawa (Yokohama–Kamakura–Hakone)', [
      ['jp_kng_kota', 'Yokohama, Kawasaki, Kamakura & Hakone', 35.4437, 139.6380, 'kota', 'Minato Mirai Yokohama|Yokohama Chinatown|Kawasaki|Yokosuka|Kamakura|Enoshima|Odawara|Hakone', 1]
    ])
  };

  /* === 3. CHUBU (9 Prefektur) === */
  var JP_CHUBU = 'Wilayah Chubu (Gunung Fuji–Alpen Jepang–Nagoya)';
  var DATA_CHUBU = {
    jp_niigata: bangun(JP_CHUBU, 'Prefektur Niigata (Niigata–Nagaoka–Sado)', [
      ['jp_ngt_kota', 'Niigata Port, Nagaoka, Joetsu & Yuzawa', 37.9162, 139.0364, 'pesisir', 'Niigata Port|Bandai Bridge|Nagaoka|Echigo-Yuzawa|Joetsu|Sado Island', 1]
    ]),
    jp_toyama: bangun(JP_CHUBU, 'Prefektur Toyama (Toyama–Tateyama Kurobe)', [
      ['jp_tym_kota', 'Toyama, Takaoka & Tateyama Alpine', 36.6953, 137.2113, 'gunung', 'Toyama City|Tateyama Kurobe|Takaoka|Uozu|Tonami|Gokayama', 1]
    ]),
    jp_ishikawa: bangun(JP_CHUBU, 'Prefektur Ishikawa (Kanazawa–Noto)', [
      ['jp_isk_kota', 'Kanazawa, Komatsu & Wajima', 36.5613, 136.6562, 'pesisir', 'Kenroku-en Kanazawa|Higashi Chaya|Komatsu|Kaga Onsen|Nanao|Wajima', 1]
    ]),
    jp_fukui: bangun(JP_CHUBU, 'Prefektur Fukui (Fukui–Tojinbo–Tsuruga)', [
      ['jp_fki_kota', 'Fukui, Tsuruga & Eiheiji', 36.0641, 136.2195, 'pesisir', 'Fukui Dinosaur Museum|Eiheiji|Tojinbo Cliffs|Tsuruga Port|Takefu|Obama', 1]
    ]),
    jp_yamanashi: bangun(JP_CHUBU, 'Prefektur Yamanashi (Kofu–Gunung Fuji)', [
      ['jp_ymn_kota', 'Kofu, Fujiyoshida & Kawaguchiko', 35.6621, 138.5683, 'gunung', 'Kofu|Kawaguchiko (Mount Fuji)|Fujiyoshida|Yamanakako|Fuefuki|Otsuki', 1]
    ]),
    jp_nagano: bangun(JP_CHUBU, 'Prefektur Nagano (Nagano–Matsumoto–Karuizawa)', [
      ['jp_ngn_kota', 'Nagano, Matsumoto, Karuizawa & Hakuba', 36.6485, 138.1942, 'gunung', 'Zenko-ji Nagano|Matsumoto Castle|Karuizawa|Hakuba|Kamikochi|Suwa|Ueda', 1]
    ]),
    jp_gifu: bangun(JP_CHUBU, 'Prefektur Gifu (Gifu–Takayama–Shirakawa-go)', [
      ['jp_gif_kota', 'Gifu, Takayama, Gero & Shirakawa-go', 35.4233, 136.7607, 'gunung', 'Gifu Castle|Takayama Old Town|Shirakawa-go|Gero Onsen|Ogaki|Tajimi', 1]
    ]),
    jp_shizuoka: bangun(JP_CHUBU, 'Prefektur Shizuoka (Shizuoka–Hamamatsu–Izu)', [
      ['jp_szk_kota', 'Shizuoka, Hamamatsu, Gotemba & Atami', 34.9756, 138.3828, 'pesisir', 'Shizuoka|Shimizu Port|Gotemba|Atami Izu|Numazu|Hamamatsu|Kakegawa', 1]
    ]),
    jp_aichi: bangun(JP_CHUBU, 'Prefektur Aichi (Nagoya–Toyota–Okazaki)', [
      ['jp_aic_kota', 'Nagoya, Toyota, Okazaki & Toyohashi', 35.1815, 136.9066, 'kota', 'Sakae Nagoya|Nagoya Station|Nagoya Port|Toyota City|Okazaki|Inuyama|Toyohashi|Centrair Tokoname', 1]
    ])
  };

  /* === 4. KANSAI / KINKI (7 Prefektur) === */
  var JP_KANSAI = 'Wilayah Kansai (Osaka–Kyoto–Kobe–Nara)';
  var DATA_KANSAI = {
    jp_mie: bangun(JP_KANSAI, 'Prefektur Mie (Tsu–Ise–Suzuka–Yokkaichi)', [
      ['jp_mie_kota', 'Tsu, Yokkaichi, Suzuka & Ise', 34.7186, 136.5057, 'pesisir', 'Yokkaichi Port|Suzuka Circuit|Tsu|Matsusaka|Ise|Toba|Iga Ueno', 1]
    ]),
    jp_shiga: bangun(JP_KANSAI, 'Prefektur Shiga (Otsu–Danau Biwa–Hikone)', [
      ['jp_shg_kota', 'Otsu, Kusatsu, Hikone & Nagahama', 35.0179, 135.8549, 'mulus', 'Otsu Lake Biwa|Enryaku-ji|Kusatsu|Hikone Castle|Nagahama|Koka', 1]
    ]),
    jp_kyoto: bangun(JP_KANSAI, 'Prefektur Kyoto (Kyoto–Uji–Amanohashidate)', [
      ['jp_kyt_kota', 'Kyoto, Arashiyama, Uji & Maizuru', 35.0116, 135.7681, 'kota', 'Kyoto Station|Gion|Kiyomizu|Arashiyama|Fushimi|Uji|Maizuru Port|Amanohashidate', 1]
    ]),
    jp_osaka: bangun(JP_KANSAI, 'Prefektur Osaka (Osaka Nanko–Sakai–Kansai)', [
      ['jp_osa_kota', 'Osaka Umeda, Namba, Sakai & Pelabuhan Nanko', 34.6937, 135.5023, 'kota', 'Namba Dotonbori|Umeda Kita|Osaka Castle|Osaka Nanko Port (Feri ↔ Busan/Shanghai)|Tennoji|Sakai|Kansai Airport Izumisano|Suita', 1]
    ]),
    jp_hyogo: bangun(JP_KANSAI, 'Prefektur Hyogo (Kobe–Himeji–Awaji)', [
      ['jp_hyg_kota', 'Kobe, Himeji, Nishinomiya & Toyooka', 34.6901, 135.1956, 'kota', 'Kobe Harborland|Sannomiya|Port of Kobe|Nishinomiya|Akashi Kaikyo Bridge|Himeji Castle|Kinosaki|Awaji Island', 1]
    ]),
    jp_nara: bangun(JP_KANSAI, 'Prefektur Nara (Nara–Kashihara–Yoshino)', [
      ['jp_nar_kota', 'Nara, Tenri, Kashihara & Yoshino', 34.6851, 135.8048, 'gunung', 'Nara Park|Todai-ji|Kasuga|Ikoma|Kashihara|Ikaruga (Horyu-ji)|Mount Yoshino', 1]
    ]),
    jp_wakayama: bangun(JP_KANSAI, 'Prefektur Wakayama (Wakayama–Shirahama–Koyasan)', [
      ['jp_wky_kota', 'Wakayama, Shirahama, Tanabe & Koyasan', 34.2305, 135.1708, 'pesisir', 'Wakayama Castle|Koyasan|Shirahama|Tanabe (Kumano Kodo)|Shingu|Nachi', 1]
    ])
  };

  /* === 5. CHUGOKU & SHIKOKU (9 Prefektur) === */
  var JP_BARAT = 'Jepang Barat (Chugoku & Shikoku)';
  var DATA_BARAT = {
    jp_tottori: bangun(JP_BARAT, 'Prefektur Tottori (Tottori–Yonago)', [
      ['jp_ttr_kota', 'Tottori Sand Dunes, Kurayoshi & Yonago', 35.5011, 134.2351, 'pesisir', 'Tottori Sand Dunes|Tottori City|Kurayoshi|Yonago|Sakaiminato Port', 1]
    ]),
    jp_shimane: bangun(JP_BARAT, 'Prefektur Shimane (Matsue–Izumo)', [
      ['jp_smn_kota', 'Matsue, Izumo, Hamada & Masuda', 35.4681, 133.0484, 'pesisir', 'Matsue Castle|Lake Shinji|Izumo|Iwami Ginzan|Hamada|Masuda', 1]
    ]),
    jp_okayama: bangun(JP_BARAT, 'Prefektur Okayama (Okayama–Kurashiki–Seto Ohashi)', [
      ['jp_oky_kota', 'Okayama, Kurashiki & Tsuyama', 34.6551, 133.9195, 'kota', 'Korakuen Okayama|Kurashiki Bikan|Kojima (Seto Ohashi ↔ Shikoku)|Tsuyama|Uno Port', 1]
    ]),
    jp_hiroshima: bangun(JP_BARAT, 'Prefektur Hiroshima (Hiroshima–Miyajima–Onomichi)', [
      ['jp_hrs_kota', 'Hiroshima, Hatsukaichi, Fukuyama & Onomichi', 34.3853, 132.4553, 'kota', 'Hiroshima Peace Park|Kamiyacho|Miyajima|Kure|Onomichi (Shimanami Kaido)|Fukuyama', 1]
    ]),
    jp_yamaguchi: bangun(JP_BARAT, 'Prefektur Yamaguchi (Shimonoseki–Yamaguchi–Iwakuni)', [
      ['jp_ymg2_kota', 'Yamaguchi, Shimonoseki (Kanmon ↔ Kyushu) & Iwakuni', 34.1785, 131.4737, 'pesisir', 'Shimonoseki Port (Kanmon Bridge ↔ Kitakyushu)|Yamaguchi|Iwakuni Kintaikyo|Ube|Hagi', 1]
    ]),
    jp_tokushima: bangun(JP_BARAT, 'Prefektur Tokushima (Tokushima–Naruto)', [
      ['jp_tks_kota', 'Tokushima, Naruto (↔ Awaji/Kobe) & Iya Valley', 34.0703, 134.5548, 'pesisir', 'Tokushima|Naruto Whirlpools|Anan|Miyoshi (Iya Valley)|Komatsushima', 1]
    ]),
    jp_kagawa: bangun(JP_BARAT, 'Prefektur Kagawa (Takamatsu–Shodoshima)', [
      ['jp_kgw_kota', 'Takamatsu, Marugame & Sakaide', 34.3428, 134.0466, 'pesisir', 'Takamatsu Port|Ritsurin Garden|Sakaide (Seto Ohashi)|Marugame|Kotohira|Shodoshima', 1]
    ]),
    jp_ehime: bangun(JP_BARAT, 'Prefektur Ehime (Matsuyama–Imabari–Uwajima)', [
      ['jp_ehm_kota', 'Matsuyama, Imabari & Uwajima', 33.8392, 132.7657, 'pesisir', 'Matsuyama Castle|Dogo Onsen|Imabari (Shimanami Kaido ↔ Hiroshima)|Niihama|Uwajima', 1]
    ]),
    jp_kochi: bangun(JP_BARAT, 'Prefektur Kochi (Kochi–Shimanto)', [
      ['jp_koc_kota', 'Kochi, Nangoku & Shimanto', 33.5597, 133.5311, 'pesisir', 'Kochi Castle|Katsurahama|Nangoku|Shimanto River|Sukumo|Muroto', 1]
    ])
  };

  /* === 6. KYUSHU & OKINAWA (8 Prefektur) === */
  var JP_SELATAN = 'Kyushu & Okinawa (8 Prefektur Selatan)';
  var DATA_SELATAN = {
    jp_fukuoka: bangun(JP_SELATAN, 'Prefektur Fukuoka (Hakata Port ↔ Busan–Kitakyushu)', [
      ['jp_fuk_kota', 'Fukuoka Hakata Port (Feri ↔ Busan), Tenjin & Kurume', 33.5902, 130.4017, 'kota', 'Hakata Port International Terminal (Feri ↔ Busan)|Tenjin|Canal City|Fukuoka Airport|Dazaifu|Kurume', 1],
      ['jp_fuk_kitakyushu', 'Kitakyushu (Kokura–Moji Port) & Iizuka', 33.8835, 130.8752, 'pesisir', 'Kokura|Mojiko Retro (Kanmon ↔ Shimonoseki)|Shin-Moji Port|Yawata|Iizuka', 1]
    ]),
    jp_saga: bangun(JP_SELATAN, 'Prefektur Saga (Saga–Karatsu–Arita)', [
      ['jp_sga_kota', 'Saga, Tosu, Karatsu & Imari', 33.2635, 130.3009, 'mulus', 'Saga City|Tosu Junction|Yoshinogari|Karatsu|Imari|Arita|Ureshino', 1]
    ]),
    jp_nagasaki: bangun(JP_SELATAN, 'Prefektur Nagasaki (Nagasaki–Sasebo–Tsushima)', [
      ['jp_ngs_kota', 'Nagasaki, Sasebo, Isahaya & Shimabara', 32.7503, 129.8777, 'pesisir', 'Nagasaki Peace Park|Dejima|Glover Garden|Sasebo|Huis Ten Bosch|Isahaya|Shimabara|Tsushima', 1]
    ]),
    jp_kumamoto: bangun(JP_SELATAN, 'Prefektur Kumamoto (Kumamoto–Mount Aso–Amakusa)', [
      ['jp_kmm_kota', 'Kumamoto, Mount Aso, Yatsushiro & Amakusa', 32.8031, 130.7079, 'gunung', 'Kumamoto Castle|Kamitori|Mount Aso|Yatsushiro|Amakusa|Hitoyoshi', 1]
    ]),
    jp_oita: bangun(JP_SELATAN, 'Prefektur Oita (Oita–Beppu–Yufuin)', [
      ['jp_oit_kota', 'Oita, Beppu Onsen, Yufuin & Nakatsu', 33.2396, 131.6093, 'pesisir', 'Oita|Beppu Onsen|Yufuin|Usa|Nakatsu|Saiki|Hita', 1]
    ]),
    jp_miyazaki: bangun(JP_SELATAN, 'Prefektur Miyazaki (Miyazaki–Takachiho)', [
      ['jp_myz_kota', 'Miyazaki, Nobeoka, Miyakonojo & Takachiho', 31.9077, 131.4202, 'pesisir', 'Miyazaki|Aoshima|Nichinan|Miyakonojo|Nobeoka|Takachiho Gorge', 1]
    ]),
    jp_kagoshima: bangun(JP_SELATAN, 'Prefektur Kagoshima (Kagoshima–Sakurajima–Yakushima)', [
      ['jp_kgs_kota', 'Kagoshima Port (Feri ↔ Okinawa), Kirishima & Ibusuki', 31.5966, 130.5571, 'pesisir', 'Kagoshima Chuo|Kagoshima Port (Feri ↔ Naha Okinawa)|Sakurajima|Kirishima|Ibusuki|Yakushima|Amami Oshima', 1]
    ]),
    jp_okinawa: bangun(JP_SELATAN, 'Prefektur Okinawa (Naha–Churaumi–Ishigaki–Miyakojima)', [
      ['jp_oka_kota', 'Naha Port, Nago, Miyakojima & Ishigaki', 26.2124, 127.6809, 'pesisir', 'Kokusai Dori Naha|Shuri Castle|Naha Tomari Port|Chatan|Nago Churaumi|Miyakojima|Ishigaki Island|Yonaguni', 1]
    ])
  };

  var PENDUDUK_JP = {
    jp_hokkaido: 5140000, jp_aomori: 1200000, jp_iwate: 1180000, jp_miyagi: 2280000, jp_akita: 920000, jp_yamagata: 1030000, jp_fukushima: 1790000,
    jp_ibaraki: 2830000, jp_tochigi: 1910000, jp_gunma: 1910000, jp_saitama: 7330000, jp_chiba: 6280000, jp_tokyo: 14100000, jp_kanagawa: 9230000,
    jp_niigata: 2150000, jp_toyama: 1010000, jp_ishikawa: 1110000, jp_fukui: 750000, jp_yamanashi: 800000, jp_nagano: 2010000, jp_gifu: 1940000, jp_shizuoka: 3580000, jp_aichi: 7490000,
    jp_mie: 1740000, jp_shiga: 1410000, jp_kyoto: 2550000, jp_osaka: 8780000, jp_hyogo: 5400000, jp_nara: 1300000, jp_wakayama: 900000,
    jp_tottori: 540000, jp_shimane: 650000, jp_okayama: 1860000, jp_hiroshima: 2760000, jp_yamaguchi: 1310000, jp_tokushima: 700000, jp_kagawa: 930000, jp_ehime: 1310000, jp_kochi: 670000,
    jp_fukuoka: 5110000, jp_saga: 800000, jp_nagasaki: 1280000, jp_kumamoto: 1710000, jp_oita: 1100000, jp_miyazaki: 1050000, jp_kagoshima: 1560000, jp_okinawa: 1470000
  };
  var IBADAH_JP = {
    jp_tyo_kota: ['Tokyo Camii (Masjid Tokyo)', 'Asakusa Masjid', 'Okachimachi Assalaam Mosque'],
    jp_osa_kota: ['Osaka Masjid', 'Namba Mosque'],
    jp_hyg_kota: ['Kobe Muslim Mosque'],
    jp_aic_kota: ['Nagoya Mosque'],
    jp_fuk_kota: ['Fukuoka Masjid Al-Nour'],
    jp_hkd_sapporo: ['Sapporo Masjid'],
    jp_oka_kota: ['Okinawa Islamic Center Naha']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_JP, { luarNegeri: true, negara: 'jp', penduduk: PENDUDUK_JP }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('jp_utara', 'Jepang Utara (Hokkaido & Tohoku)', DATA_UTARA);
  daftar('jp_kanto', 'Kanto (Tokyo & Sekitarnya)', DATA_KANTO);
  daftar('jp_chubu', 'Chubu (Fuji, Alpen & Nagoya)', DATA_CHUBU);
  daftar('jp_kansai', 'Kansai (Osaka, Kyoto, Kobe & Nara)', DATA_KANSAI);
  daftar('jp_barat', 'Chugoku & Shikoku', DATA_BARAT);
  daftar('jp_selatan', 'Kyushu & Okinawa', DATA_SELATAN);
})(typeof window !== 'undefined' ? window : this);
