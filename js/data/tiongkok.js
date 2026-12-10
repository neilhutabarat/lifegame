/* tiongkok.js — Peta Wilayah Tiongkok LENGKAP 31 Provinsi, Munisipalitas & Daerah Otonom Daratan (total 34 bersama Hong Kong, Makau, Taiwan) -> Kota/Prefektur -> Distrik/Desa.
   Menghubungkan jalur darat ke Vietnam, Laos, Myanmar, Pakistan, Kirgizstan, Kazakhstan, Mongolia, Korea Utara, Rusia serta RoRo ke Korea Selatan, Jepang, dan Taiwan. */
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

  /* === 1. TIONGKOK UTARA (5 Wilayah) === */
  var CN_UTARA = 'Tiongkok Utara (Beijing–Tianjin–Hebei–Shanxi–Mongolia Dalam)';
  var DATA_UTARA = {
    cn_beijing: bangun(CN_UTARA, 'Beijing (Munisipalitas · Ibu Kota)', [
      ['cn_bj_kota', 'Dongcheng, Xicheng, Chaoyang & Haidian', 39.9042, 116.4074, 'kota', 'Tiananmen Square|Forbidden City|Chaoyang CBD|Sanlitun|Niujie|Haidian Zhongguancun|Badaling Great Wall']
    ]),
    cn_tianjin: bangun(CN_UTARA, 'Tianjin (Munisipalitas & Pelabuhan Bohai)', [
      ['cn_tj_kota', 'Heping, Nankai & Binhai New Area', 39.3434, 117.3616, 'pelabuhan', 'Tianjin Eye|Five Great Avenues|Ancient Culture Street|Tianjin Binhai Port|Eco-City']
    ]),
    cn_hebei: bangun(CN_UTARA, 'Provinsi Hebei (Shijiazhuang–Tangshan–Qinhuangdao)', [
      ['cn_he_kota', 'Shijiazhuang, Baoding, Tangshan & Shanhaiguan', 38.0428, 114.5149, 'kota', 'Shijiazhuang|Xiong\'an New Area|Chengde Mountain Resort|Tangshan|Qinhuangdao Shanhaiguan']
    ]),
    cn_shanxi: bangun(CN_UTARA, 'Provinsi Shanxi (Taiyuan–Datong–Pingyao)', [
      ['cn_sx_kota', 'Taiyuan, Datong (Yungang) & Pingyao', 37.8706, 112.5489, 'gunung', 'Taiyuan|Pingyao Ancient City|Yungang Grottoes Datong|Wutaishan|Hukou Waterfall']
    ]),
    cn_neimenggu: bangun(CN_UTARA, 'Mongolia Dalam / Nei Mongol (Hohhot–Baotou–Erlian)', [
      ['cn_nm_kota', 'Hohhot, Baotou, Ordos & Pos Erlianhot (↔ Mongolia)', 40.8424, 111.7492, 'tanah', 'Hohhot|Dazhao Temple|Baotou|Ordos Kangbashi|Hulunbuir|Erlianhot Border (↔ Zamyn-Üüd Mongolia)']
    ])
  };

  /* === 2. TIONGKOK TIMUR LAUT / MANCHURIA (3 Wilayah) === */
  var CN_DONGBEI = 'Tiongkok Timur Laut (Liaoning–Jilin–Heilongjiang)';
  var DATA_DONGBEI = {
    cn_liaoning: bangun(CN_DONGBEI, 'Provinsi Liaoning (Shenyang–Dalian–Dandong ↔ Korut)', [
      ['cn_ln_kota', 'Shenyang, Dalian Port & Dandong (↔ Sinuiju)', 41.8057, 123.4315, 'pelabuhan', 'Shenyang Imperial Palace|Dalian Xinghai Square|Dalian Port|Anshan|Dandong Yalu Bridge (↔ Korea Utara)']
    ]),
    cn_jilin: bangun(CN_DONGBEI, 'Provinsi Jilin (Changchun–Yanji–Changbaishan)', [
      ['cn_jl_kota', 'Changchun, Jilin City & Yanji', 43.8171, 125.3235, 'kota', 'Changchun FAW Auto|Changchun Movie Wonderland|Songhua Lake|Changbaishan Heaven Lake|Yanji']
    ]),
    cn_heilongjiang: bangun(CN_DONGBEI, 'Provinsi Heilongjiang (Harbin–Suifenhe ↔ Rusia)', [
      ['cn_hl_kota', 'Harbin, Qiqihar, Suifenhe & Mohe', 45.8038, 126.5350, 'kota', 'Harbin Ice-Snow World|Saint Sophia Cathedral|Central Street|Suifenhe Border (↔ Vladivostok Rusia)|Mohe Arctic Village']
    ])
  };

  /* === 3. TIONGKOK TIMUR (7 Wilayah) === */
  var CN_TIMUR = 'Tiongkok Timur (Shanghai–Jiangsu–Zhejiang–Shandong–Fujian)';
  var DATA_TIMUR = {
    cn_shanghai: bangun(CN_TIMUR, 'Shanghai (Munisipalitas · Pelabuhan RoRo ↔ Jepang)', [
      ['cn_sh_kota', 'Pudong, Huangpu (The Bund), Jing\'an & Wusongkou', 31.2304, 121.4737, 'kota', 'The Bund (Waitan)|Lujiazui Pudong|Nanjing Road|Jing\'an|Wusongkou Port (RoRo ↔ Osaka)|Yangshan Deepwater Port|Disneyland']
    ]),
    cn_jiangsu: bangun(CN_TIMUR, 'Provinsi Jiangsu (Nanjing–Suzhou–Wuxi)', [
      ['cn_js_kota', 'Nanjing, Suzhou, Wuxi, Yangzhou & Lianyungang', 32.0603, 118.7969, 'kota', 'Nanjing Confucius Temple|Suzhou Classical Gardens|Suzhou Industrial Park|Wuxi Taihu|Yangzhou|Lianyungang Port']
    ]),
    cn_zhejiang: bangun(CN_TIMUR, 'Provinsi Zhejiang (Hangzhou–Ningbo–Yiwu–Wenzhou)', [
      ['cn_zj_kota', 'Hangzhou (West Lake), Ningbo Port, Yiwu & Wenzhou', 30.2741, 120.1551, 'kota', 'West Lake Hangzhou|Alibaba Xixi|Ningbo-Zhoushan Port|Yiwu International Trade City|Wuzhen|Wenzhou']
    ]),
    cn_anhui: bangun(CN_TIMUR, 'Provinsi Anhui (Hefei–Huangshan–Wuhu)', [
      ['cn_ah_kota', 'Hefei, Wuhu & Gunung Huangshan', 31.8206, 117.2272, 'gunung', 'Hefei Swan Lake|Huangshan Yellow Mountain|Hongcun Village|Wuhu|Anqing']
    ]),
    cn_fujian: bangun(CN_TIMUR, 'Provinsi Fujian (Fuzhou–Xiamen–Quanzhou ↔ Taiwan)', [
      ['cn_fj_xiamen', 'Xiamen, Quanzhou, Fuzhou & Pingtan', 24.4798, 118.0894, 'pesisir', 'Siming Xiamen|Gulangyu|Xiamen Dongdu Port (RoRo ↔ Taiwan/Kinmen)|Quanzhou|Fuzhou Three Lanes|Pingtan']
    ]),
    cn_jiangxi: bangun(CN_TIMUR, 'Provinsi Jiangxi (Nanchang–Jingdezhen–Lushan)', [
      ['cn_jx_kota', 'Nanchang, Jingdezhen (Kota Porselen) & Jiujiang', 28.6829, 115.8582, 'kota', 'Tengwang Pavilion Nanchang|Poyang Lake|Jingdezhen Porcelain|Mount Lushan|Ganzhou']
    ]),
    cn_shandong: bangun(CN_TIMUR, 'Provinsi Shandong (Qingdao–Jinan–Yantai ↔ Korea)', [
      ['cn_sd_qingdao', 'Qingdao Port, Jinan, Yantai & Qufu', 36.0671, 120.3826, 'pesisir', 'Qingdao Shinan|Qingdao Dagang Port (RoRo ↔ Incheon)|Laoshan|Yantai|Weihai|Jinan Baotu Spring|Qufu|Mount Tai']
    ])
  };

  /* === 4. TIONGKOK TENGAH & SELATAN (6 Wilayah) === */
  var CN_TENGAH = 'Tiongkok Tengah & Selatan (Henan–Hubei–Hunan–Guangdong–Guangxi–Hainan)';
  var DATA_TENGAH = {
    cn_henan: bangun(CN_TENGAH, 'Provinsi Henan (Zhengzhou–Luoyang–Kaifeng)', [
      ['cn_ha_kota', 'Zhengzhou, Luoyang (Longmen) & Shaolin', 34.7466, 113.6253, 'kota', 'Zhengzhou|Shaolin Temple Dengfeng|Longmen Grottoes Luoyang|Kaifeng Millennium Park|Anyang']
    ]),
    cn_hubei: bangun(CN_TENGAH, 'Provinsi Hubei (Wuhan–Yichang Three Gorges)', [
      ['cn_hb_kota', 'Wuhan (Sungai Yangtze), Yichang & Wudangshan', 30.5928, 114.3055, 'kota', 'Yellow Crane Tower Wuhan|Optics Valley|Hankou|Three Gorges Dam Yichang|Wudang Mountains']
    ]),
    cn_hunan: bangun(CN_TENGAH, 'Provinsi Hunan (Changsha–Zhangjiajie)', [
      ['cn_hn_kota', 'Changsha, Zhangjiajie & Fenghuang', 28.2282, 112.9388, 'gunung', 'Orange Isle Changsha|Wuyi Square|Zhangjiajie Avatar Mountains|Tianmen Mountain|Fenghuang Ancient Town']
    ]),
    cn_guangdong: bangun(CN_TENGAH, 'Provinsi Guangdong (Guangzhou–Shenzhen–Zhuhai)', [
      ['cn_gd_guangzhou', 'Guangzhou, Foshan & Dongguan', 23.1291, 113.2644, 'kota', 'Tianhe Guangzhou|Yuexiu|Canton Tower|Panyu|Foshan Chancheng|Dongguan Songshan Lake'],
      ['cn_gd_shenzhen', 'Shenzhen, Zhuhai & HZMB Hub', 22.5431, 114.0579, 'kota', 'Futian Shenzhen|Luohu|Nanshan|Shekou Port|Shenzhen Bay|Zhuhai Gongbei (↔ Makau)|Hengqin']
    ]),
    cn_guangxi: bangun(CN_TENGAH, 'Daerah Otonom Guangxi (Nanning–Guilin–Pingxiang ↔ Vietnam)', [
      ['cn_gx_nanning', 'Nanning, Guilin & Liuzhou', 22.8170, 108.3665, 'kota', 'Qingxiu Nanning|Chaoyang|Guilin Elephant Trunk|Yangshuo|Liuzhou|Beihai'],
      ['cn_gx_pingxiang', 'Pingxiang (Friendship Pass) & Dongxing (↔ Vietnam)', 22.1058, 106.7547, 'bukit', 'Youyiguan / Friendship Pass (↔ Huu Nghi Vietnam)|Pingxiang|Chongzuo|Dongxing Port (↔ Mong Cai Vietnam)|Fangchenggang']
    ]),
    cn_hainan: bangun(CN_TENGAH, 'Provinsi Hainan (Pulau Tropis Haikou–Sanya)', [
      ['cn_han_kota', 'Haikou, Sanya, Wenchang & Qionghai', 20.0440, 110.1983, 'pesisir', 'Haikou Qilou Old Street|Xuwen–Haikou RoRo Ferry|Wenchang Space Launch|Qionghai Boao|Wanning|Sanya Yalong Bay|Nanshan Guanyin', 1]
    ])
  };

  /* === 5. TIONGKOK BARAT DAYA (5 Wilayah) === */
  var CN_BARATDAYA = 'Tiongkok Barat Daya (Chongqing–Sichuan–Guizhou–Yunnan–Tibet)';
  var DATA_BARATDAYA = {
    cn_chongqing: bangun(CN_BARATDAYA, 'Chongqing (Munisipalitas · Kota Gunung 8D)', [
      ['cn_cq_kota', 'Yuzhong (Jiefangbei), Jiangbei & Wulong', 29.5630, 106.5516, 'kota', 'Jiefangbei CBD|Hongyadong|Liziba Monorail|Ciqikou|Wulong Karst|Dazu Rock Carvings']
    ]),
    cn_sichuan: bangun(CN_BARATDAYA, 'Provinsi Sichuan (Chengdu–Leshan–Jiuzhaigou)', [
      ['cn_sc_chengdu', 'Chengdu, Leshan, Mianyang & Jiuzhaigou', 30.5728, 104.0668, 'kota', 'Chunxi Road Chengdu|Jinjiang|Chengdu Panda Base|Leshan Giant Buddha|Mount Emei|Jiuzhaigou']
    ]),
    cn_guizhou: bangun(CN_BARATDAYA, 'Provinsi Guizhou (Guiyang–Zunyi–Huangguoshu)', [
      ['cn_gz_kota', 'Guiyang, Zunyi & Anshun', 26.6470, 106.6302, 'gunung', 'Guiyang Jiaxiu Tower|Huangguoshu Waterfall|FAST Telescope Pingtang|Zunyi|Xijiang Miao Village']
    ]),
    cn_yunnan: bangun(CN_BARATDAYA, 'Provinsi Yunnan (Kunming–Mohan ↔ Laos & Ruili ↔ Myanmar)', [
      ['cn_yn_kunming', 'Kunming, Dali & Lijiang', 25.0389, 102.7183, 'bukit', 'Wuhua Kunming|Dianchi Lake|Dali Old Town|Erhai|Lijiang Old Town|Shangri-La'],
      ['cn_yn_mohan', 'Xishuangbanna (Mohan ↔ Boten) & Ruili (↔ Muse)', 21.1847, 101.6889, 'gunung', 'Mohan Port (↔ Boten Laos)|Jinghong|Mengla|Ruili Jiegao Gate (↔ Muse Myanmar)|Mangshi|Tengchong']
    ]),
    cn_tibet: bangun(CN_BARATDAYA, 'Daerah Otonom Tibet / Xizang (Lhasa–Shigatse–Everest)', [
      ['cn_xz_kota', 'Lhasa (Potala Palace), Nyingchi & Shigatse', 29.6500, 91.1000, 'gunung', 'Potala Palace Lhasa|Barkhor Street|Namtso Lake|Nyingchi|Shigatse|Everest Base Camp North']
    ])
  };

  /* === 6. TIONGKOK BARAT LAUT / JALUR SUTRA (5 Wilayah) === */
  var CN_BARATLAUT = 'Tiongkok Barat Laut (Shaanxi–Gansu–Qinghai–Ningxia–Xinjiang)';
  var DATA_BARATLAUT = {
    cn_shaanxi: bangun(CN_BARATLAUT, 'Provinsi Shaanxi (Xi\'an · Awal Jalur Sutra)', [
      ['cn_sn_kota', 'Xi\'an (Terracotta Warriors), Xianyang & Yan\'an', 34.3416, 108.9398, 'kota', 'Terracotta Army Xi\'an|Giant Wild Goose Pagoda|Muslim Quarter Xi\'an|Bell Tower|Mount Huashan|Yan\'an']
    ]),
    cn_gansu: bangun(CN_BARATLAUT, 'Provinsi Gansu (Lanzhou–Zhangye–Dunhuang)', [
      ['cn_gs_kota', 'Lanzhou, Zhangye Danxia, Jiayuguan & Dunhuang', 36.0611, 103.8343, 'tanah', 'Lanzhou Yellow River|Zhangye Rainbow Mountains|Jiayuguan Great Wall|Dunhuang Mogao Caves|Crescent Lake']
    ]),
    cn_qinghai: bangun(CN_BARATLAUT, 'Provinsi Qinghai (Xining–Danau Qinghai–Golmud)', [
      ['cn_qh_kota', 'Xining, Qinghai Lake & Golmud', 36.6171, 101.7782, 'gunung', 'Dongguan Mosque Xining|Qinghai Lake|Chaka Salt Lake|Kumbum Monastery|Golmud']
    ]),
    cn_ningxia: bangun(CN_BARATLAUT, 'Daerah Otonom Ningxia (Yinchuan–Shapotou)', [
      ['cn_nx_kota', 'Yinchuan & Zhongwei (Gurun Tengger)', 38.4872, 106.2309, 'tanah', 'Nanguan Mosque Yinchuan|Western Xia Tombs|Helan Mountain|Shapotou Desert Zhongwei']
    ]),
    cn_xinjiang: bangun(CN_BARATLAUT, 'Daerah Otonom Xinjiang (Urumqi–Kashgar–Khunjerab ↔ Pakistan)', [
      ['cn_xj_urumqi', 'Urumqi, Turpan & Khorgos Border (↔ Kazakhstan)', 43.8256, 87.6168, 'tanah', 'Urumqi Tianshan|Grand Bazaar|Turpan Oasis|Khorgos Port (↔ Almaty Kazakhstan)|Yining|Alashankou'],
      ['cn_xj_kashgar', 'Kashgar, Tashkurgan & Khunjerab Pass (↔ Pakistan)', 39.4704, 75.9897, 'gunung', 'Kashgar Old City|Id Kah Mosque|Karakul Lake|Tashkurgan|Khunjerab Pass (↔ Sost Pakistan)|Irkeshtam (↔ Kirgizstan)']
    ])
  };

  var PENDUDUK_CN = {
    cn_beijing: 21850000, cn_tianjin: 13640000, cn_hebei: 73930000, cn_shanxi: 34660000, cn_neimenggu: 23960000,
    cn_liaoning: 41820000, cn_jilin: 23390000, cn_heilongjiang: 30620000,
    cn_shanghai: 24870000, cn_jiangsu: 85260000, cn_zhejiang: 66270000, cn_anhui: 61210000, cn_fujian: 41830000, cn_jiangxi: 45150000, cn_shandong: 101230000,
    cn_henan: 98150000, cn_hubei: 58380000, cn_hunan: 65680000, cn_guangdong: 127060000, cn_guangxi: 50270000, cn_hainan: 10430000,
    cn_chongqing: 31910000, cn_sichuan: 83680000, cn_guizhou: 38650000, cn_yunnan: 46730000, cn_tibet: 3650000,
    cn_shaanxi: 39520000, cn_gansu: 24650000, cn_qinghai: 5940000, cn_ningxia: 7290000, cn_xinjiang: 25980000
  };
  var IBADAH_CN = {
    cn_bj_kota: ['Niujie Mosque Beijing', 'Temple of Heaven'],
    cn_gd_guangzhou: ['Huaisheng Mosque Guangzhou'],
    cn_sn_kota: ['Great Mosque of Xi\'an'],
    cn_qh_kota: ['Dongguan Mosque Xining'],
    cn_nx_kota: ['Nanguan Mosque Yinchuan'],
    cn_xj_kashgar: ['Id Kah Mosque Kashgar'],
    cn_xj_urumqi: ['Yanghang Mosque Urumqi']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_CN, { luarNegeri: true, negara: 'cn', penduduk: PENDUDUK_CN }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('cn_utara', 'Tiongkok Utara (Beijing–Tianjin–Hebei)', DATA_UTARA);
  daftar('cn_timurlaut', 'Tiongkok Timur Laut (Liaoning–Jilin–Harbin)', DATA_DONGBEI);
  daftar('cn_timur', 'Tiongkok Timur (Shanghai–Jiangsu–Zhejiang–Fujian)', DATA_TIMUR);
  daftar('cn_tengahselatan', 'Tiongkok Tengah & Selatan (Guangdong–Hubei–Hainan)', DATA_TENGAH);
  daftar('cn_baratdaya', 'Tiongkok Barat Daya (Sichuan–Yunnan–Tibet)', DATA_BARATDAYA);
  daftar('cn_baratlaut', 'Tiongkok Barat Laut / Jalur Sutra (Xi\'an–Xinjiang)', DATA_BARATLAUT);
})(typeof window !== 'undefined' ? window : this);
