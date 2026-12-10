/* asia_timur.js — Peta Wilayah Asia Timur (Tiongkok, Hong Kong, Makau, Taiwan, Korea Selatan, Jepang) rinci hingga Distrik/Prefektur & Desa/Kelurahan.
   Menghubungkan jalur darat dari Vietnam (Pingxiang/Dongxing), Laos (Mohan), Myanmar (Ruili), Pakistan (Khunjerab Pass), serta jalur RoRo/Feri Qingdao–Incheon & Busan–Hakata/Osaka & Xiamen–Keelung. */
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

  /* === 1. TIONGKOK (CN) === */
  var CN_S = 'Tiongkok Selatan (Gerbang ASEAN & Pesisir)';
  var CN_E = 'Tiongkok Timur & Utara (Shanghai–Qingdao–Beijing)';
  var CN_W = 'Tiongkok Barat & Jalur Sutra (Sichuan–Xinjiang)';
  var CN_DATA = {
    cn_guangxi: bangun(CN_S, 'Guangxi (Nanning–Pingxiang ↔ Vietnam)', [
      ['cn_gx_nanning', 'Nanning, Guilin & Liuzhou', 22.8170, 108.3665, 'kota', 'Qingxiu Nanning|Chaoyang|Guilin Elephant Trunk|Yangshuo|Liuzhou|Beihai'],
      ['cn_gx_pingxiang', 'Pingxiang (Friendship Pass) & Dongxing (↔ Vietnam)', 22.1058, 106.7547, 'perbukitan', 'Youyiguan / Friendship Pass (↔ Huu Nghi Vietnam)|Pingxiang|Chongzuo|Dongxing Port (↔ Mong Cai Vietnam)|Fangchenggang']
    ]),
    cn_yunnan: bangun(CN_S, 'Yunnan (Kunming–Mohan ↔ Laos & Ruili ↔ Myanmar)', [
      ['cn_yn_kunming', 'Kunming, Dali & Lijiang', 25.0389, 102.7183, 'perbukitan', 'Wuhua Kunming|Dianchi Lake|Dali Old Town|Erhai|Lijiang Old Town|Shangri-La'],
      ['cn_yn_mohan', 'Xishuangbanna (Mohan ↔ Boten Laos) & Ruili (↔ Muse Myanmar)', 21.1847, 101.6889, 'gunung', 'Mohan Port (↔ Boten Laos)|Jinghong|Mengla|Ruili Jiegao Gate (↔ Muse Myanmar)|Mangshi|Tengchong']
    ]),
    cn_guangdong: bangun(CN_S, 'Guangdong (Guangzhou–Shenzhen–Zhuhai)', [
      ['cn_gd_guangzhou', 'Guangzhou, Foshan & Dongguan', 23.1291, 113.2644, 'kota', 'Tianhe Guangzhou|Yuexiu|Canton Tower|Panyu|Foshan Chancheng|Dongguan Songshan Lake'],
      ['cn_gd_shenzhen', 'Shenzhen, Zhuhai & HZMB Hub', 22.5431, 114.0579, 'kota', 'Futian Shenzhen|Luohu|Nanshan|Shekou Port|Shenzhen Bay|Zhuhai Gongbei (↔ Makau)|Hengqin']
    ]),
    cn_fujian: bangun(CN_S, 'Fujian (Xiamen–Fuzhou–Quanzhou · RoRo Taiwan)', [
      ['cn_fj_xiamen', 'Xiamen, Quanzhou & Fuzhou', 24.4798, 118.0894, 'pesisir', 'Siming Xiamen|Gulangyu|Xiamen Dongdu Port (RoRo ↔ Taiwan)|Quanzhou|Fuzhou Three Lanes|Pingtan']
    ]),
    cn_shanghai: bangun(CN_E, 'Shanghai, Zhejiang & Jiangsu (Delta Yangtze)', [
      ['cn_sh_kota', 'Shanghai Pudong, Puxi, Suzhou & Hangzhou', 31.2304, 121.4737, 'kota', 'The Bund (Waitan)|Lujiazui Pudong|Jing\'an|Wusongkou Port (RoRo ↔ Jepang/Korea)|Suzhou Industrial|Hangzhou West Lake|Ningbo']
    ]),
    cn_shandong: bangun(CN_E, 'Shandong (Qingdao–Yantai · RoRo Korea Selatan)', [
      ['cn_sd_qingdao', 'Qingdao, Yantai, Weihai & Jinan', 36.0671, 120.3826, 'pesisir', 'Qingdao Shinan|Qingdao Dagang Port (RoRo ↔ Incheon)|Laoshan|Yantai|Weihai|Jinan Baotu Spring|Qufu']
    ]),
    cn_beijing: bangun(CN_E, 'Beijing, Tianjin & Hebei (Ibu Kota Tiongkok)', [
      ['cn_bj_kota', 'Beijing Dongcheng, Chaoyang, Haidian & Tianjin', 39.9042, 116.4074, 'kota', 'Tiananmen Square|Forbidden City|Chaoyang CBD|Sanlitun|Haidian Zhongguancun|Badaling Great Wall|Tianjin Binhai Port']
    ]),
    cn_sichuan: bangun(CN_W, 'Sichuan, Chongqing & Shaanxi (Chengdu–Xi\'an)', [
      ['cn_sc_chengdu', 'Chengdu, Chongqing & Xi\'an (Awal Jalur Sutra)', 30.5728, 104.0668, 'kota', 'Chunxi Road Chengdu|Jinjiang|Panda Base|Leshan|Chongqing Jiefangbei|Xi\'an Terracotta Warriors|Lanzhou']
    ]),
    cn_xinjiang: bangun(CN_W, 'Xinjiang (Urumqi–Kashgar–Khunjerab ↔ Pakistan & Khorgos ↔ Kazakhstan)', [
      ['cn_xj_urumqi', 'Urumqi, Turpan & Khorgos Border (↔ Kazakhstan)', 43.8256, 87.6168, 'tanah', 'Urumqi Tianshan|Grand Bazaar|Turpan Oasis|Khorgos Port (↔ Almaty Kazakhstan)|Yining|Alashankou'],
      ['cn_xj_kashgar', 'Kashgar, Tashkurgan & Khunjerab Pass (↔ Gilgit Pakistan)', 39.4704, 75.9897, 'gunung', 'Kashgar Old City|Id Kah Mosque|Karakul Lake|Tashkurgan|Khunjerab Pass (↔ Sost Pakistan N35)|Irkeshtam (↔ Kirgizstan)']
    ]),
    cn_hainan: bangun(CN_S, 'Hainan (Pulau Tropis Tiongkok · Haikou–Sanya)', [
      ['cn_han_kota', 'Haikou, Sanya, Wenchang & Qionghai', 20.0440, 110.1983, 'pesisir', 'Haikou Qilou Old Street|Xuwen–Haikou RoRo Ferry|Wenchang Space Launch|Qionghai Boao|Wanning|Sanya Yalong Bay|Nanshan Guanyin', 1]
    ])
  };
  var PENDUDUK_CN = {
    cn_guangxi: 50100000, cn_yunnan: 47200000, cn_guangdong: 126500000, cn_fujian: 41800000,
    cn_shanghai: 85000000, cn_shandong: 101600000, cn_beijing: 35600000, cn_sichuan: 115000000, cn_xinjiang: 25900000, cn_hainan: 10300000
  };
  var IBADAH_CN = {
    cn_xj_kashgar: ['Id Kah Mosque Kashgar'],
    cn_bj_kota: ['Niujie Mosque Beijing', 'Temple of Heaven'],
    cn_gd_guangzhou: ['Huaisheng Mosque Guangzhou']
  };
  var A_CN = ['cn_tiongkok', 'Tiongkok (China)', CN_DATA, null, IBADAH_CN, { luarNegeri: true, negara: 'cn', penduduk: PENDUDUK_CN }];

  /* === 2. HONG KONG (HK) & MAKAU (MO) === */
  var HK_DATA = {
    hk_hongkong: bangun('Hong Kong SAR', 'Hong Kong (Central–Kowloon–Lantau)', [
      ['hk_hkg_kota', 'Hong Kong Island, Kowloon & Shenzhen Bay', 22.3193, 114.1694, 'kota', 'Central|Causeway Bay|Tsim Sha Tsui|Mong Kok|Lantau (Tung Chung)|HZMB Port (↔ Makau/Zhuhai)|Lok Ma Chau (↔ Shenzhen)', 1]
    ])
  };
  var A_HK = ['hk_hongkong', 'Hong Kong', HK_DATA, null, { hk_hkg_kota: ['Kowloon Mosque', 'Jamia Mosque Central'] }, { luarNegeri: true, negara: 'hk', penduduk: { hk_hongkong: 7500000 } }];

  var MO_DATA = {
    mo_macau: bangun('Macau SAR', 'Makau (Peninsula–Taipa–Cotai)', [
      ['mo_mfm_kota', 'Macau Peninsula, Cotai Strip & Gongbei Gate', 22.1987, 113.5439, 'kota', 'Senado Square|Ruins of St. Paul|Taipa Village|Cotai Strip|Gongbei Border (↔ Zhuhai)|HZMB Macau Port (↔ Hong Kong)', 1]
    ])
  };
  var A_MO = ['mo_makau', 'Makau', MO_DATA, null, { mo_mfm_kota: ['Macau Mosque'] }, { luarNegeri: true, negara: 'mo', penduduk: { mo_macau: 685000 } }];

  /* === 3. TAIWAN (TW) === */
  var TW_P = 'Taiwan (Taipei–Taichung–Kaohsiung)';
  var TW_DATA = {
    tw_taipei: bangun(TW_P, 'Taiwan Utara (Taipei–Keelung–Taoyuan)', [
      ['tw_tpe_kota', 'Taipei, New Taipei, Keelung Port & Taoyuan', 25.0330, 121.5654, 'kota', 'Xinyi (Taipei 101)|Ximending|Daan|Banqiao|Taoyuan|Keelung Port (RoRo ↔ Xiamen)|Jiufen|Tamsui', 1]
    ]),
    tw_kaohsiung: bangun(TW_P, 'Taiwan Tengah & Selatan (Taichung–Tainan–Kaohsiung)', [
      ['tw_khh_kota', 'Taichung, Tainan, Kaohsiung & Hualien', 22.6273, 120.3014, 'kota', 'Taichung Xitun|Sun Moon Lake|Tainan Anping|Kaohsiung Pier-2|Kaohsiung Port|Kenting|Hualien Taroko', 1]
    ])
  };
  var A_TW = ['tw_taiwan', 'Taiwan', TW_DATA, null, { tw_tpe_kota: ['Taipei Grand Mosque'] }, { luarNegeri: true, negara: 'tw', penduduk: { tw_taipei: 11200000, tw_kaohsiung: 12200000 } }];

  /* === 4. KOREA SELATAN (KR) === */
  var KR_P = 'Korea Selatan (Seoul–Incheon–Busan)';
  var KR_DATA = {
    kr_seoul: bangun(KR_P, 'Seoul Capital Area (Seoul–Incheon–Suwon)', [
      ['kr_sel_kota', 'Seoul (Gangnam–Myeongdong–Itaewon)', 37.5665, 126.9780, 'kota', 'Myeongdong|Gangnam|Hongdae|Itaewon|Gwanghwamun|Jamsil|Dongdaemun|Suwon Hwaseong'],
      ['kr_sel_incheon', 'Incheon International Port & Songdo (RoRo ↔ Qingdao)', 37.4563, 126.7052, 'pesisir', 'Incheon Port International Terminal (RoRo ↔ Qingdao)|Songdo|Yeongjongdo|Wolmido|Pyeongtaek Port']
    ]),
    kr_busan: bangun(KR_P, 'Korea Selatan Bagian Selatan (Busan–Daegu–Jeju)', [
      ['kr_pus_kota', 'Busan Port, Daegu, Gyeongju & Daejeon', 35.1796, 129.0756, 'pesisir', 'Busan Port International Terminal (Feri ↔ Fukuoka/Osaka)|Haeundae|Seomyeon|Nampo-dong|Gyeongju|Daegu|Daejeon'],
      ['kr_pus_jeju', 'Pulau Jeju (Feri dari Busan/Mokpo)', 33.4996, 126.5312, 'pesisir', 'Jeju City|Seogwipo|Hallasan|Seongsan Ilchulbong|Jeju Port', 1]
    ])
  };
  var A_KR = ['kr_korea', 'Korea Selatan', KR_DATA, null, { kr_sel_kota: ['Seoul Central Mosque Itaewon'], kr_pus_kota: ['Busan Al-Fatah Mosque'] }, { luarNegeri: true, negara: 'kr', penduduk: { kr_seoul: 26000000, kr_busan: 25600000 } }];

  /* === 5. JEPANG (JP) === */
  var JP_P = 'Jepang (Tokyo–Osaka–Fukuoka)';
  var JP_DATA = {
    jp_tokyo: bangun(JP_P, 'Kanto (Tokyo–Yokohama–Chiba–Fuji)', [
      ['jp_tyo_kota', 'Tokyo 23 Wards (Shinjuku–Shibuya–Asakusa)', 35.6762, 139.6503, 'kota', 'Shinjuku|Shibuya|Ginza|Akihabara|Asakusa|Ueno|Roppongi|Odaiba|Tokyo Port', 1],
      ['jp_tyo_yokohama', 'Yokohama, Chiba, Hakone & Kawaguchiko', 35.4437, 139.6380, 'kota', 'Minato Mirai Yokohama|Yokohama Chinatown|Kawasaki|Chiba Makuhari|Kamakura|Hakone|Mount Fuji (Kawaguchiko)', 1]
    ]),
    jp_osaka: bangun(JP_P, 'Kansai & Chubu (Osaka–Kyoto–Kobe–Nagoya)', [
      ['jp_osa_kota', 'Osaka, Kyoto, Kobe & Nagoya', 34.6937, 135.5023, 'kota', 'Namba Dotonbori Osaka|Umeda|Osaka Nanko Port (Feri ↔ Busan/Shanghai)|Kyoto Gion|Arashiyama|Kobe Harborland|Nara|Nagoya Sakae', 1]
    ]),
    jp_fukuoka: bangun(JP_P, 'Kyushu, Chugoku & Hokkaido (Fukuoka–Hiroshima–Sapporo)', [
      ['jp_fuk_kota', 'Fukuoka (Hakata Port ↔ Busan), Nagasaki & Hiroshima', 33.5902, 130.4017, 'pesisir', 'Hakata Port (Feri ↔ Busan)|Tenjin Fukuoka|Kumamoto|Nagasaki|Hiroshima Peace Park|Miyajima', 1],
      ['jp_fuk_sapporo', 'Sapporo, Otaru & Sendai (Jepang Utara)', 43.0618, 141.3545, 'kota', 'Odori Sapporo|Susukino|Otaru Canal|Hakodate|Sendai|Aomori', 1]
    ]),
    jp_okinawa: bangun(JP_P, 'Okinawa & Kepulauan Ryukyu (Naha–Ishigaki–Miyakojima)', [
      ['jp_oka_kota', 'Naha, Churaumi, Miyakojima & Ishigaki', 26.2124, 127.6809, 'pesisir', 'Kokusai Dori Naha|Shuri Castle|Naha Tomari Port|Okinawa Churaumi|Miyakojima|Ishigaki Island|Yonaguni', 1]
    ])
  };
  var A_JP = ['jp_jepang', 'Jepang', JP_DATA, null, { jp_tyo_kota: ['Tokyo Camii (Masjid Tokyo)', 'Asakusa Senso-ji'], jp_osa_kota: ['Osaka Masjid', 'Kobe Muslim Mosque'] }, { luarNegeri: true, negara: 'jp', penduduk: { jp_tokyo: 37200000, jp_osaka: 29500000, jp_fukuoka: 24500000, jp_okinawa: 1470000 } }];

  [A_CN, A_HK, A_MO, A_TW, A_KR, A_JP].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
