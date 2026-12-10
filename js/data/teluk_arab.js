/* teluk_arab.js — Peta Wilayah Negara Teluk & Jazirah Arab (UEA, Qatar, Bahrain, Oman, Yaman) rinci hingga Distrik/Emirat/Muhafazah & Desa/Hayy.
   Menghubungkan Arab Saudi melalui Batha (↔ Al-Ghuwaifat UEA), Salwa (↔ Abu Samra Qatar), King Fahd Causeway (↔ Bahrain), Ramlat Khaliya/Oman, serta Al-Tuwal & Al-Wadiah (↔ Yaman). */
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

  /* === 1. UNI EMIRAT ARAB (AE) === */
  var AE_P = 'Uni Emirat Arab (7 Emirat)';
  var AE_DATA = {
    ae_abudhabi: bangun(AE_P, 'Abu Dhabi & Al-Dhafra (Gerbang Batha Saudi E11)', [
      ['ae_auh_kota', 'Abu Dhabi Island, Yas, Saadiyat & Corniche', 24.4539, 54.3773, 'kota', 'Abu Dhabi Corniche|Al-Maryah Island|Yas Island|Saadiyat Island|Al-Reem|Mussafah|Khalifa City|Sheikh Zayed Grand Mosque'],
      ['ae_auh_dhafra', 'Al-Dhafra, Ruwais, Sila & Al-Ghuwaifat (↔ Batha Saudi)', 24.1325, 51.5925, 'mulus', 'Al-Ghuwaifat Border (↔ Batha Arab Saudi)|As-Sila|Ruwais|Mirfa|Madinat Zayed|Liwa Oasis (Moreeb Dune)'],
      ['ae_auh_alain', 'Al Ain Oasis & Jebel Hafeet (↔ Buraimi Oman)', 24.1302, 55.8023, 'mulus', 'Al Ain Oasis|Al-Jahili Fort|Jebel Hafeet|Mubazzarah|Khatm Al-Shiklah Border (↔ Oman)|Sweihan']
    ]),
    ae_dubai: bangun(AE_P, 'Dubai (Downtown–Marina–Jebel Ali–Hatta)', [
      ['ae_dxb_kota', 'Dubai Downtown, Deira, Jumeirah & Marina', 25.2048, 55.2708, 'kota', 'Downtown Dubai (Burj Khalifa)|Deira Gold Souq|Bur Dubai|Al-Fahidi|Jumeirah|Dubai Marina|Palm Jumeirah|Business Bay|Al-Barsha'],
      ['ae_dxb_jebelali', 'Jebel Ali, Expo City & Hatta Mountain Gate', 24.9857, 55.0273, 'kota', 'Jebel Ali Port|Dubai South (DWC)|Expo City|Al-Qudra|Hatta Heritage Village|Hatta Border (↔ Oman)']
    ]),
    ae_sharjah: bangun(AE_P, 'Sharjah, Khorfakkan & Kalba', [
      ['ae_shj_kota', 'Sharjah Corniche, University City & Khorfakkan', 25.3463, 55.4209, 'kota', 'Al-Majaz Waterfront|Heart of Sharjah|Al-Qasba|University City|Al-Dhaid|Mleiha|Khorfakkan Beach|Kalba']
    ]),
    ae_utara: bangun(AE_P, 'Ajman, Umm Al Quwain, Ras Al Khaimah & Fujairah', [
      ['ae_rak_kota', 'Ajman, UAQ, Ras Al Khaimah & Fujairah', 25.6741, 55.9804, 'pesisir', 'Ajman Corniche|Umm Al Quwain|Ras Al Khaimah Al-Hamra|Jebel Jais|Fujairah Port|Dibba Al-Fujairah|Al-Badiyah Mosque']
    ])
  };
  var PENDUDUK_AE = { ae_abudhabi: 3800000, ae_dubai: 3650000, ae_sharjah: 1800000, ae_utara: 1050000 };
  var IBADAH_AE = {
    ae_auh_kota: ['Sheikh Zayed Grand Mosque Abu Dhabi'],
    ae_dxb_kota: ['Jumeirah Mosque Dubai', 'Grand Bur Dubai Masjid'],
    ae_shj_kota: ['Al-Noor Mosque Sharjah', 'Sharjah Mosque']
  };
  var A_AE = ['ae_emirat', 'Uni Emirat Arab', AE_DATA, null, IBADAH_AE, { luarNegeri: true, negara: 'ae', penduduk: PENDUDUK_AE }];

  /* === 2. QATAR (QA) === */
  var QA_P = 'Qatar (Doha–Al-Wakrah–Al-Khor)';
  var QA_DATA = {
    qa_doha: bangun(QA_P, 'Doha, Lusail, Al-Wakrah & Abu Samra (↔ Salwa Saudi)', [
      ['qa_doh_kota', 'Doha, West Bay, Souq Waqif & The Pearl', 25.2854, 51.5310, 'kota', 'Souq Waqif|Corniche Doha|West Bay|Katara Cultural Village|The Pearl-Qatar|Lusail Marina|Al-Rayyan|Education City'],
      ['qa_doh_salwa', 'Al-Wakrah, Mesaieed & Abu Samra Border', 24.7486, 50.8586, 'mulus', 'Al-Wakrah Old Souq|Mesaieed|Sealine Beach|Khor Al-Adaid|Abu Samra Border (↔ Salwa Arab Saudi)']
    ]),
    qa_utara: bangun(QA_P, 'Al-Khor, Dukhan & Al-Shamal', [
      ['qa_khr_kota', 'Al-Khor, Al-Zubarah & Dukhan', 25.6804, 51.4969, 'pesisir', 'Al-Khor Corniche|Ras Laffan|Al-Zubarah Fort (UNESCO)|Madinat ash Shamal|Al-Ruwais|Dukhan|Al-Shahaniya']
    ])
  };
  var PENDUDUK_QA = { qa_doha: 2550000, qa_utara: 450000 };
  var IBADAH_QA = { qa_doh_kota: ['Imam Muhammad ibn Abd al-Wahhab Mosque (State Grand Mosque)', 'Fanar Islamic Cultural Center'] };
  var A_QA = ['qa_qatar', 'Qatar', QA_DATA, null, IBADAH_QA, { luarNegeri: true, negara: 'qa', penduduk: PENDUDUK_QA }];

  /* === 3. BAHRAIN (BH) === */
  var BH_P = 'Kerajaan Bahrain (King Fahd Causeway)';
  var BH_DATA = {
    bh_manama: bangun(BH_P, 'Manama, Muharraq, Riffa & Jembatan Raja Fahd', [
      ['bh_bah_kota', 'Manama, Muharraq & Juffair', 26.2285, 50.5860, 'kota', 'Bab Al Bahrain (Manama Souq)|Bahrain Bay|Juffair|Seef District|Muharraq Old Town|Amwaj Islands|Arad Fort', 1],
      ['bh_bah_causeway', 'Riffa, Hamad Town & King Fahd Causeway (↔ Khobar)', 26.1833, 50.4500, 'mulus', 'Al-Jasra Causeway Gate (↔ Khobar Arab Saudi)|Budaiya|Isa Town|Riffa|Awali|Sakhir (Bahrain GP)|Zallaq', 1]
    ])
  };
  var PENDUDUK_BH = { bh_manama: 1580000 };
  var IBADAH_BH = { bh_bah_kota: ['Al-Fateh Grand Mosque Bahrain', 'Khamis Mosque'] };
  var A_BH = ['bh_bahrain', 'Bahrain', BH_DATA, null, IBADAH_BH, { luarNegeri: true, negara: 'bh', penduduk: PENDUDUK_BH }];

  /* === 4. OMAN (OM) === */
  var OM_P = 'Kesultanan Oman (Muscat–Nizwa–Salalah)';
  var OM_DATA = {
    om_muscat: bangun(OM_P, 'Muscat, Sohar, Nizwa & Sur (Oman Utara)', [
      ['om_mct_kota', 'Muscat, Mutrah, Ruwi & Seeb', 23.5880, 58.3829, 'kota', 'Mutrah Corniche & Souq|Old Muscat (Al-Alam Palace)|Qurum|Al-Khuwair|Bawshar|Seeb|Barkaa'],
      ['om_mct_sohar', 'Sohar, Buraimi & Khatmat Malaha (↔ UEA)', 24.3643, 56.7468, 'pesisir', 'Sohar Fort & Port|Shinas|Khatmat Malaha Border (↔ Fujairah UEA)|Al-Buraimi (↔ Al Ain UEA)|Ibri|Rub\' al-Khali Gate (↔ Batha Saudi)'],
      ['om_mct_nizwa', 'Nizwa, Jebel Akhdar, Sur & Wahiba Sands', 22.9333, 57.5333, 'gunung', 'Nizwa Fort & Souq|Bahla Fort|Al-Hamra|Jebel Shams|Jebel Akhdar|Ibra|Bidiyah (Wahiba Sands)|Sur (Ras Al-Jinz)']
    ]),
    om_salalah: bangun(OM_P, 'Dhofar (Salalah–Mirbat) & Musandam (Khasab)', [
      ['om_sll_kota', 'Salalah, Taqah, Mirbat & Sarfait (↔ Yaman)', 17.0151, 54.0924, 'pesisir', 'Al-Haffa Salalah|Mughsail Beach|Taqah|Mirbat|Thumrait|Haima|Sarfait Border (↔ Al-Mazyunah/Yaman)'],
      ['om_sll_khasab', 'Khasab & Semenanjung Musandam (Selat Hormuz)', 26.1799, 56.2477, 'gunung', 'Khasab Fort|Khor Ash Sham|Bukha|Al-Darah Border (↔ RAK UEA)']
    ])
  };
  var PENDUDUK_OM = { om_muscat: 3950000, om_salalah: 650000 };
  var IBADAH_OM = { om_mct_kota: ['Sultan Qaboos Grand Mosque Muscat', 'Mohammed Al Ameen Mosque'], om_sll_kota: ['Sultan Qaboos Mosque Salalah'] };
  var A_OM = ['om_oman', 'Kesultanan Oman', OM_DATA, null, IBADAH_OM, { luarNegeri: true, negara: 'om', penduduk: PENDUDUK_OM }];

  /* === 5. YAMAN (YE) === */
  var YE_P = 'Republik Yaman (Sana\'a–Aden–Hadhramaut)';
  var YE_DATA = {
    ye_sanaa: bangun(YE_P, 'Yaman Utara & Barat (Sana\'a–Hudaydah–Taiz)', [
      ['ye_sah_kota', 'Old City Sana\'a, Amran & Sa\'dah', 15.3694, 44.1910, 'gunung', 'Bab Al-Yaman (Old Sana\'a UNESCO)|Al-Sabeen|Hadda|Shibam Kawkaban|Amran|Sa\'dah|Haradh Border (↔ Al-Tuwal Jazan Saudi)'],
      ['ye_sah_taiz', 'Al-Hudaydah, Zabid, Ibb & Taiz', 13.5795, 44.0209, 'pesisir', 'Al-Hudaydah Port|Zabid Historic Town|Ibb Green Highlands|Jibla|Taiz|Mokha (Mocha Port)']
    ]),
    ye_aden: bangun(YE_P, 'Yaman Selatan & Timur (Aden–Tarim–Al-Wadiah)', [
      ['ye_ade_kota', 'Aden Crater, Mukalla & Al-Mahrah', 12.7855, 45.0187, 'pesisir', 'Crater Aden|Gold Mohur|Little Aden|Abyan|Shabwah (Ataq)|Al-Mukalla|Ash-Shihr|Al-Ghaydah (↔ Oman)'],
      ['ye_ade_tarim', 'Hadhramaut (Tarim–Seiyun–Shibam) & Al-Wadiah', 15.9442, 48.7872, 'tanah', 'Tarim (Kota Seribu Wali)|Seiyun Palace|Shibam Hadhramaut (UNESCO)|Al-Qatn|Al-Abr|Al-Wadiah Border (↔ Sharurah Arab Saudi)']
    ]),
    ye_socotra: bangun(YE_P, 'Kepulauan Socotra (Samudra Hindia)', [
      ['ye_sct_hadibu', 'Hadibu, Qalansiyah & Hutan Pohon Darah Naga', 12.6486, 54.0193, 'pesisir', 'Hadibu|Qalansiyah Lagoon|Detwah|Dixam Plateau (Dragon\'s Blood Forest)|Hoq Cave|Socotra Port', 1]
    ])
  };
  var PENDUDUK_YE = { ye_sanaa: 21500000, ye_aden: 12500000, ye_socotra: 65000 };
  var IBADAH_YE = {
    ye_sah_kota: ['Great Mosque of Sana\'a', 'Al-Saleh Mosque'],
    ye_ade_tarim: ['Al-Muhdhar Mosque Tarim', 'Dar al-Mustafa Tarim']
  };
  var A_YE = ['ye_yaman', 'Yaman', YE_DATA, null, IBADAH_YE, { luarNegeri: true, negara: 'ye', penduduk: PENDUDUK_YE }];

  [A_AE, A_QA, A_BH, A_OM, A_YE].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
