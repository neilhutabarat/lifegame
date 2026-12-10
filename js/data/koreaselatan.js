/* koreaselatan.js — Peta Wilayah Korea Selatan LENGKAP 17 Provinsi & Kota Khusus (Teukbyeolsi / Gwangyeoksi / Do) -> Distrik (Gu/Si/Gun) -> Dong/Eup/Myeon.
   Menghubungkan Feri RoRo Qingdao ↔ Incheon/Seoul serta Busan ↔ Hakata (Fukuoka, Jepang). */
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

  /* === 1. SUDOGWON / WILAYAH IBU KOTA (3 Provinsi/Kota) === */
  var KR_SUDO = 'Sudogwon (Seoul–Incheon–Gyeonggi)';
  var DATA_SUDO = {
    kr_seoul: bangun(KR_SUDO, 'Seoul (Teukbyeolsi · Ibu Kota)', [
      ['kr_sel_pusat', 'Jongno-gu, Jung-gu & Yongsan (Myeongdong–Itaewon)', 37.5665, 126.9780, 'kota', 'Gwanghwamun|Myeongdong|Namdaemun|Dongdaemun|Itaewon|Hannam-dong|Bukchon Hanok|Insadong'],
      ['kr_sel_selatan', 'Gangnam-gu, Seocho, Songpa & Mapo (Hongdae)', 37.4979, 127.0276, 'kota', 'Gangnam Station|COEX Samseong|Apgujeong|Sinsa Garosu-gil|Jamsil Lotte|Hongdae|Yeouido|Hangang Park']
    ]),
    kr_incheon: bangun(KR_SUDO, 'Incheon (Gwangyeoksi · Pelabuhan RoRo)', [
      ['kr_icn_kota', 'Jung-gu, Yeonsu (Songdo) & Yeongjongdo', 37.4563, 126.7052, 'pesisir', 'Incheon Port International (RoRo ↔ Qingdao)|Songdo Central Park|Incheon Airport (ICN)|Chinatown|Wolmido|Bupyeong|Ganghwa Island']
    ]),
    kr_gyeonggi: bangun(KR_SUDO, 'Provinsi Gyeonggi-do (Suwon–Seongnam–Yongin)', [
      ['kr_gyg_selatan', 'Suwon, Seongnam (Bundang) & Yongin', 37.2636, 127.0286, 'kota', 'Suwon Hwaseong|Bundang Seongnam|Pangyo Techno Valley|Yongin Everland|Pyeongtaek Port|Hwaseong'],
      ['kr_gyg_utara', 'Goyang (Ilsan), Paju, Gimpo & Bucheon', 37.6584, 126.8320, 'kota', 'Ilsan Lake Park|KINTEX Goyang|Paju Imjingak DMZ|Heyri Art Valley|Gimpo|Uijeongbu|Namyangju']
    ])
  };

  /* === 2. GANGWON (1 Provinsi Otonom Khusus) === */
  var KR_GANG = 'Gangwon (Chuncheon–Gangneung–Pyeongchang)';
  var DATA_GANG = {
    kr_gangwon: bangun(KR_GANG, 'Provinsi Gangwon-do (Chuncheon–Sokcho–Gangneung)', [
      ['kr_gwn_barat', 'Chuncheon & Wonju', 37.8813, 127.7298, 'gunung', 'Chuncheon Myeongdong|Nami Island|Soyanggang|Wonju|Chiaksan'],
      ['kr_gwn_timur', 'Gangneung, Sokcho, Donghae & Pyeongchang', 37.7519, 128.8761, 'pesisir', 'Gyeongpodae Gangneung|Sokcho Port|Seoraksan|Pyeongchang Alpensia|Donghae Mukho Port|Samcheok']
    ])
  };

  /* === 3. CHUNGCHEONG (4 Provinsi/Kota) === */
  var KR_CHUNG = 'Chungcheong (Daejeon–Sejong–Cheongju–Cheonan)';
  var DATA_CHUNG = {
    kr_daejeon: bangun(KR_CHUNG, 'Daejeon (Gwangyeoksi · Kota Sains)', [
      ['kr_dj_kota', 'Yuseong-gu (KAIST), Seo-gu & Jung-gu', 36.3504, 127.3845, 'kota', 'Yuseong Hot Springs|KAIST Daedeok|Dunsan-dong|Eunhaeng-dong|Expo Science Park|Daejeon Station']
    ]),
    kr_sejong: bangun(KR_CHUNG, 'Sejong (Teukbyeoljachisi · Pusat Administrasi)', [
      ['kr_sjg_kota', 'Sejong City & Jochiwon', 36.4801, 127.2890, 'kota', 'Government Complex Sejong|Sejong Lake Park|Dodam-dong|Hansol-dong|Jochiwon']
    ]),
    kr_chungbuk: bangun(KR_CHUNG, 'Provinsi Chungcheongbuk-do (Cheongju–Chungju)', [
      ['kr_cbk_kota', 'Cheongju, Chungju, Jecheon & Danyang', 36.6424, 127.4890, 'gunung', 'Seongangil Cheongju|Cheongju Airport|Chungju Lake|Jecheon Uirimji|Danyang Eight Views|Jincheon']
    ]),
    kr_chungnam: bangun(KR_CHUNG, 'Provinsi Chungcheongnam-do (Cheonan–Asan–Boryeong)', [
      ['kr_cnm_kota', 'Cheonan, Asan, Gongju, Seosan & Boryeong', 36.8151, 127.1139, 'pesisir', 'Cheonan|Asan Onyang|Gongju Baekje|Buyeo|Seosan|Dangjin Port|Daecheon Beach Boryeong|Taean']
    ])
  };

  /* === 4. HONAM & JEJU (4 Provinsi/Kota) === */
  var KR_HONAM = 'Honam & Jeju (Gwangju–Jeonju–Mokpo–Jeju)';
  var DATA_HONAM = {
    kr_gwangju: bangun(KR_HONAM, 'Gwangju (Gwangyeoksi)', [
      ['kr_gwj_kota', 'Dong-gu (Chungjangno), Seo-gu & Gwangsan', 35.1595, 126.8526, 'kota', 'Chungjangno|ACC Asia Culture Center|Sangmu District|Mudeungsan|Yangnim-dong|Songjeong']
    ]),
    kr_jeonbuk: bangun(KR_HONAM, 'Provinsi Jeonbuk-do (Jeonju–Gunsan–Iksan)', [
      ['kr_jnb_kota', 'Jeonju Hanok Village, Iksan, Gunsan & Namwon', 35.8242, 127.1480, 'kota', 'Jeonju Hanok Village|Iksan KTX|Gunsan Port|Saemangeum|Jeongeup Naejangsan|Namwon Gwanghallu|Muju']
    ]),
    kr_jeonnam: bangun(KR_HONAM, 'Provinsi Jeollanam-do (Mokpo–Yeosu–Suncheon)', [
      ['kr_jnn_kota', 'Mokpo Port, Yeosu, Suncheon & Wando', 34.8118, 126.3922, 'pesisir', 'Mokpo Port (Feri ↔ Jeju)|Yeosu Expo & Cable Car|Suncheon Bay|Naju|Gwangyang Port|Boseong Green Tea|Wando']
    ]),
    kr_jeju: bangun(KR_HONAM, 'Provinsi Khusus Jeju-do (Pulau Jeju)', [
      ['kr_jej_kota', 'Jeju City, Seogwipo, Hallasan & Seongsan', 33.4996, 126.5312, 'pesisir', 'Jeju City|Jeju Port (Feri ↔ Busan/Mokpo)|Aewol|Hallim|Seogwipo|Jungmun|Seongsan Ilchulbong|Udo Island', 1]
    ])
  };

  /* === 5. YEONGNAM (5 Provinsi/Kota) === */
  var KR_YEONG = 'Yeongnam (Busan–Daegu–Ulsan–Gyeongju)';
  var DATA_YEONG = {
    kr_busan: bangun(KR_YEONG, 'Busan (Gwangyeoksi · Pelabuhan Internasional ↔ Jepang)', [
      ['kr_pus_kota', 'Haeundae, Nampo-dong, Seomyeon & Busan Port', 35.1796, 129.0756, 'pesisir', 'Busan Port International (Feri ↔ Hakata Fukuoka/Osaka)|Haeundae Beach|Gwangalli|Seomyeon|Nampo-dong BIFF|Gamcheon Culture Village|Gimhae Airport']
    ]),
    kr_daegu: bangun(KR_YEONG, 'Daegu (Gwangyeoksi)', [
      ['kr_dgu_kota', 'Jung-gu (Dongseongno), Suseong & Dalseo', 35.8714, 128.6014, 'kota', 'Dongseongno|Suseong Lake|Seomun Market|Apsan|Palgongsan|Daegu E-World']
    ]),
    kr_ulsan: bangun(KR_YEONG, 'Ulsan (Gwangyeoksi · Kota Industri & Pelabuhan)', [
      ['kr_uls_kota', 'Nam-gu, Dong-gu (Hyundai) & Ulju', 35.5384, 129.3114, 'pelabuhan', 'Ulsan Port|Hyundai Heavy Industries|Taehwagang National Garden|Ganjeolgot|Bangudae|Ilsan Beach']
    ]),
    kr_gyeongbuk: bangun(KR_YEONG, 'Provinsi Gyeongsangbuk-do (Gyeongju–Pohang–Andong)', [
      ['kr_gyb_kota', 'Gyeongju, Pohang, Gumi & Andong', 35.8562, 129.2247, 'kota', 'Bulguksa Gyeongju|Gyeongju Hwangnidan-gil|Pohang Homigot & Port|Andong Hahoe Village|Gumi|Gimcheon|Ulleungdo', 0]
    ]),
    kr_gyeongnam: bangun(KR_YEONG, 'Provinsi Gyeongsangnam-do (Changwon–Gimhae–Tongyeong)', [
      ['kr_gyn_kota', 'Changwon, Gimhae, Jinju, Geoje & Tongyeong', 35.2279, 128.6811, 'pesisir', 'Changwon|Jinhae|Gimhae|Jinju Fortress|Yangsan|Geoje Island|Tongyeong Cable Car|Namhae']
    ])
  };

  var PENDUDUK_KR = {
    kr_seoul: 9400000, kr_incheon: 3000000, kr_gyeonggi: 13650000,
    kr_gangwon: 1530000,
    kr_daejeon: 1440000, kr_sejong: 390000, kr_chungbuk: 1590000, kr_chungnam: 2130000,
    kr_gwangju: 1420000, kr_jeonbuk: 1750000, kr_jeonnam: 1800000, kr_jeju: 675000,
    kr_busan: 3290000, kr_daegu: 2370000, kr_ulsan: 1100000, kr_gyeongbuk: 2550000, kr_gyeongnam: 3250000
  };
  var IBADAH_KR = {
    kr_sel_pusat: ['Seoul Central Mosque (Itaewon)'],
    kr_icn_kota: ['Incheon Masjid Al-Ansar'],
    kr_gyg_selatan: ['Ansan Masjid', 'Suwon Islamic Center'],
    kr_dj_kota: ['Daejeon Islamic Center'],
    kr_gwj_kota: ['Gwangju Masjid'],
    kr_pus_kota: ['Busan Al-Fatah Mosque'],
    kr_dgu_kota: ['Daegu Mosque'],
    kr_jej_kota: ['Jeju Islamic Cultural Center']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_KR, { luarNegeri: true, negara: 'kr', penduduk: PENDUDUK_KR }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('kr_sudogwon', 'Sudogwon (Seoul–Incheon–Gyeonggi)', DATA_SUDO);
  daftar('kr_gangwon_reg', 'Gangwon-do (Chuncheon–Gangneung)', DATA_GANG);
  daftar('kr_chungcheong', 'Chungcheong (Daejeon–Sejong–Cheongju)', DATA_CHUNG);
  daftar('kr_honam', 'Honam & Jeju (Gwangju–Jeonju–Jeju)', DATA_HONAM);
  daftar('kr_yeongnam', 'Yeongnam (Busan–Daegu–Ulsan–Gyeongju)', DATA_YEONG);
})(typeof window !== 'undefined' ? window : this);
