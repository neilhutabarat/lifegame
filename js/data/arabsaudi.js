/* arabsaudi.js — Peta Wilayah Arab Saudi LENGKAP 13 Region/Emirah (Mintaqah) -> Muhafazah (Governorate) -> Markaz / Hayy / Desa.
   Menghubungkan gerbang darat Irak (Jadidat Arar), Kuwait (Al-Khafji & Al-Raqi), dan Yordania (Al-Haditha & Halat Ammar)
   hingga Kota Suci Makkah Al-Mukarramah, Madinah Al-Munawwarah, Riyadh, Jeddah, Dammam & seluruh pelosok Kerajaan Arab Saudi! */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var SH = 'Arab Saudi Utara (Gerbang Irak & Yordania)';
  var SA_UTARA = {
    sa_hudud: bangun(SH, 'Al-Hudud Al-Shamaliyah (Arar–Rafha–Turaif)', [
      ['sa_hd_arar', 'Arar & Jadidat Arar (Gerbang Irak Highway 80)', 30.9753, 41.0381, 'tanah', 'Jadidat Arar Border (↔ Nukhaib Irak)|Al-Faisaliyah Arar|Al-Muhammadiyah|Al-Mansouriyah|Al-Jawharah|Al-Aziziyah Arar|Al-Salihiyah'],
      ['sa_hd_rafha', 'Rafha & Linah (Rute Utara Trans-Arabian)', 29.6391, 43.4910, 'tanah', 'Rafha City|Al-Jumaimah|Linah Historical Village|Al-Shubah|Nisab|Luga|Al-Qaisumah Junction'],
      ['sa_hd_uwayqilah', 'Al-Uwayqilah & Hazm Al-Jalamid', 30.3333, 42.2500, 'tanah', 'Al-Uwayqilah|Hazm Al-Jalamid|Al-Dhaid|Umm Khunsur|Al-Sulaimaniyah|Al-Rawdah'],
      ['sa_hd_turaif', 'Turaif & Waad Al-Shamal (Koridor Yordania Utara)', 31.6725, 38.6637, 'tanah', 'Turaif Markazi|Waad Al-Shamal|Al-Khadra|Al-Gharbiyah Turaif|Al-Musa\'idiyah|Al-Sulaymaniyah Turaif']
    ]),
    sa_jawf: bangun(SH, 'Al-Jawf (Sakaka–Qurayyat Al-Haditha–Dumat Al-Jandal)', [
      ['sa_jf_sakaka', 'Sakaka & Qara (Ibu Kota Al-Jawf)', 29.9697, 40.2064, 'mulus', 'Sakaka Markazi|Zaabal Castle|Al-Qara|Al-Tuwayr|Suwayr|Al-Nafa\'ah|Al-Shifa Sakaka'],
      ['sa_jf_dumat', 'Dumat Al-Jandal & Abu Ajram', 29.8114, 39.8672, 'mulus', 'Dumat Al-Jandal Lake|Marid Castle|Omar Ibn Al-Khattab Mosque|Abu Ajram|Al-Radifah|Al-Adari\'|Miqwa'],
      ['sa_jf_qurayyat', 'Al-Qurayyat, Al-Haditha & Tabarjal', 31.3318, 37.3428, 'tanah', 'Al-Haditha Border (↔ Al-Omari Yordania)|Al-Qurayyat|Kaf|Ithra|Al-Isawiyah|Tabarjal|Al-Nabk Abu Qasr|Ghadir']
    ]),
    sa_tabuk: bangun(SH, 'Tabuk (Halat Ammar–NEOM–Laut Merah)', [
      ['sa_tb_kota', 'Tabuk & Halat Ammar (↔ Yordania)', 28.3835, 36.5662, 'mulus', 'Halat Ammar Border (↔ Mudawwara Yordania)|Al-Faisaliyah Tabuk|Al-Muruj|Al-Mughayrah|Bir Ibn Hirmas|Al-Disah Valley|Shigri'],
      ['sa_tb_tayma', 'Tayma Oasis & Al-Qalibah', 27.6297, 38.5453, 'tanah', 'Tayma Oasis|Bir Haddaj Well|Qasr Al-Hamra|Al-Qalibah|Al-Juhra|Fajr|Al-Muazzam'],
      ['sa_tb_pantai', 'NEOM (Sharma), Haql & Duba', 27.3490, 35.6901, 'pesisir', 'Haql Gulf of Aqaba|Al-Bad (Madyan)|Magna|Sharma (NEOM)|Duba Port|Al-Muwaylih|Al-Khuraybah'],
      ['sa_tb_umluj', 'Al-Wajh & Umluj (Kepulauan Laut Merah)', 25.0213, 37.2685, 'pesisir', 'Al-Wajh Old Town|Al-Manqoor|Umluj Corniche|Al-Harrat|Al-Shab\'an|Al-Hassani Island|Al-Jazira']
    ]),
    sa_hail: bangun(SH, 'Ha\'il (Ha\'il–Jubbah–Baq\'a)', [
      ['sa_hl_kota', 'Ha\'il & Al-Ghazalah', 27.5114, 41.7208, 'mulus', 'Barzan Quarter Ha\'il|A\'arif Fort|Qishlah Palace|Al-Ghazalah|Al-Sulaimi|Mawqaq|Al-Shamli'],
      ['sa_hl_jubbah', 'Jubbah, Baq\'a & Al-Shinan', 28.0108, 40.9411, 'tanah', 'Jubbah Rock Art (UNESCO)|Al-Khittah|Baq\'a|Al-Shinan|Samira|Al-Kahfah|Fayd Historic Town']
    ])
  };

  var ST = 'Arab Saudi Timur & Tengah (Dammam–Riyadh–Qassim)';
  var SA_TENGAH_TIMUR = {
    sa_sharqiyah: bangun(ST, 'Al-Sharqiyah / Provinsi Timur (Dammam–Hafr Al-Batin–Ahsa)', [
      ['sa_shq_dammam', 'Dammam, Khobar & Dhahran (Aramco)', 26.4207, 50.0888, 'kota', 'Dammam Corniche|Al-Shati|Al-Khobar Corniche|Aziziyah Half Moon Bay|Dhahran Ithra (Aramco)|King Fahd Causeway (↔ Bahrain)|Abqaiq'],
      ['sa_shq_qatif', 'Qatif, Tarout, Saihat & Ras Tanura', 26.5196, 50.0115, 'pesisir', 'Qatif Old Town|Tarout Castle|Darine Port|Saihat|Safwa|Anak|Ras Tanura Oil Terminal'],
      ['sa_shq_jubail', 'Jubail & Ras Al-Khafji (↔ Nuwaiseeb Kuwait)', 27.0174, 49.6225, 'kota', 'Jubail Fanateer|Jubail Industrial|An-Nairyah|Ras Al-Khafji|Al-Khafji Border (↔ Nuwaiseeb Kuwait)|Qaryat Al-Ulya|As-Saffaniyah'],
      ['sa_shq_hafr', 'Hafr Al-Batin & Al-Raqi (↔ Salmi Kuwait)', 28.4337, 45.9636, 'mulus', 'Al-Raqi Border (↔ Al-Salmi Kuwait)|Hafr Al-Batin Markazi|Al-Qaisumah|King Khalid Military City (KKMC)|As-Sufairi|Al-Dhibiyah'],
      ['sa_shq_ahsa', 'Al-Ahsa (Hofuf), Mubarraz & Al-Uqayr', 25.3833, 49.5833, 'mulus', 'Al-Hofuf|Al-Mubarraz|Al-Qarah Mountain|Al-Uyun|Al-Uqayr Historic Port|Al-Jafr|Al-Taraf|Al-Omran'],
      ['sa_shq_batha', 'Salwa, Batha & Haradh (Gerbang Qatar & UAE)', 24.1981, 51.4667, 'tanah', 'Salwa Border (↔ Abu Samra Qatar)|Al-Batha Border (↔ Al-Ghuwaifat UAE)|Haradh|Khurais|Shaybah Oasis (Rub\' al-Khali)']
    ]),
    sa_qassim: bangun(ST, 'Al-Qassim (Buraidah–Unaizah–Ar-Rass · Route 65)', [
      ['sa_qs_kota', 'Buraidah, Al-Bukayriyah & Uyun Al-Jiwa', 26.3260, 43.9750, 'kota', 'Al-Safra Buraidah|Al-Nakheel|King Abdullah Park|Al-Bukayriyah|Uyun Al-Jiwa|Al-Shimasiyah|Al-Asyah|Qiba'],
      ['sa_qs_unaizah', 'Unaizah, Ar-Rass, Al-Badai & Al-Mithnab', 26.0840, 43.9935, 'mulus', 'Unaizah Date City|Al-Musawkaf Souq|Ar-Rass|Al-Badai|Al-Mithnab|Riyadh Al-Khabra|Al-Nabhaniyah']
    ]),
    sa_riyadh: bangun(ST, 'Riyadh (Ibu Kota Arab Saudi · Diriyah–Al-Kharj)', [
      ['sa_ryd_kota', 'Riyadh Pusat, Olaya & Diplomatic Quarter', 24.7136, 46.6753, 'kota', 'Al-Olaya (Kingdom Centre)|Al-Murabba|Deera (Masmak Fort)|Al-Batha|Al-Yasmin|Al-Narjis|Diplomatic Quarter|KKIA Airport|Al-Malaz'],
      ['sa_ryd_diriyah', 'Al-Diriyah (At-Turaif), Majma\'ah & Zulfi', 24.7341, 46.5756, 'kota', 'Al-Diriyah (At-Turaif UNESCO)|Al-Bujairi Terrace|Al-Uyaynah|Huraymila|Thadiq|Al-Majma\'ah|Al-Ghat|Al-Zulfi|Rumah'],
      ['sa_ryd_dawadmi', 'Dawadmi, Shaqra, Afif & Al-Quway\'iyah', 24.5071, 44.4051, 'mulus', 'Ad-Dawadmi|Shaqra Heritage Village|Ushaiqer|Marat|Al-Quway\'iyah|Afif|Al-Bijadiyah|Sajir'],
      ['sa_ryd_selatan', 'Al-Kharj, Ad-Dilam & Hawtat Bani Tamim', 24.1554, 47.3346, 'mulus', 'Al-Kharj|Ad-Dilam|Al-Hayathim|Al-Hariq|Hawtat Bani Tamim|Muzahmiyya|Dhurma'],
      ['sa_ryd_wadi', 'Al-Aflaj, As-Sulayyil & Wadi Ad-Dawasir', 20.4648, 44.7897, 'tanah', 'Al-Aflaj (Layla)|Al-Badie|As-Sulayyil|Wadi ad-Dawasir|Al-Khamasin|Tamrah']
    ])
  };

  var HJ = 'Hijaz — Dua Tanah Suci (Makkah–Madinah–Jeddah)';
  var SA_HIJAZ = {
    sa_madinah: bangun(HJ, 'Al-Madinah Al-Munawwarah (Masjid Nabawi–Yanbu–Al-Ula)', [
      ['sa_md_haram', 'Kota Madinah Al-Munawwarah & Miqat Dzul Hulaifah', 24.4672, 39.6112, 'kota', 'Al-Haram Al-Nabawi (Al-Masjid an-Nabawi)|Quba|Al-Awali|Qiblatain|Sultana|Jabal Uhud|Al-Aziziyah|Abyar Ali (Miqat Dzul Hulaifah)|Baqi Al-Gharqad'],
      ['sa_md_yanbu', 'Yanbu Al-Bahr & Yanbu Al-Nakhl', 24.0232, 38.1900, 'pesisir', 'Yanbu Historic Quarter|Yanbu Industrial|Yanbu Al-Nakhl|Al-Sharm|Al-Jariyah|Ar-Rayis'],
      ['sa_md_badr', 'Badr Hunayn, Wadi Al-Safra & Al-Hinakiyah', 23.7829, 38.7905, 'mulus', 'Badr Hunayn|Al-Musaijid|Wadi Al-Safra|Al-Hinakiyah|Mahd Ad-Dhahab|Al-Suwayriqiyah'],
      ['sa_md_khaybar', 'Khaybar Oasis & Al-Ais', 25.6989, 39.2932, 'gunung', 'Khaybar Oasis|Qamus Fort|Al-Thamad|Al-Ais|Al-Mulaileh|Shuja'],
      ['sa_md_alula', 'Al-Ula (Hegra Madain Saleh)', 26.6085, 37.9232, 'gunung', 'Al-Ula Old Town|Hegra (Mada\'in Salih UNESCO)|Elephant Rock|Al-Jadidah|Maraya Valley|Dadan']
    ]),
    sa_makkah: bangun(HJ, 'Makkah Al-Mukarramah (Masjidil Haram–Jeddah–Ta\'if)', [
      ['sa_mk_haram', 'Makkah Al-Mukarramah (Al-Haram–Tan\'im–Ji\'ranah)', 21.4225, 39.8262, 'kota', 'Al-Haram (Ka\'bah & Masjidil Haram)|Ajyad|Al-Aziziyah|Al-Shisha|Al-Awali|Jarwal|Kudai|Al-Tan\'im (Masjid Aisyah)|Al-Ji\'ranah|Hudaibiyah'],
      ['sa_mk_mina', 'Mina, Muzdalifah & Arafah (Masya\'ir Muqaddasah)', 21.4133, 39.8933, 'gunung', 'Mina Jamarat|Masjid Al-Khaif|Muzdalifah|Masjid Al-Mash\'ar Al-Haram|Jabal Rahmah Arafah|Masjid Namirah|Wadi Urnah'],
      ['sa_mk_jeddah', 'Jeddah (Al-Balad–Corniche–KAIA)', 21.4858, 39.1925, 'pesisir', 'Al-Balad (Historic Jeddah)|Al-Hamra Corniche|King Abdulaziz Airport (KAIA)|Jeddah Islamic Port|Al-Rawdah|Obhur|Al-Shati|Bahrah|Khulais'],
      ['sa_mk_rabigh', 'Rabigh, KAEC & Thuwal (Jalur Hijrah Pesisir)', 22.7986, 39.0349, 'pesisir', 'Thuwal (KAUST)|King Abdullah Economic City (KAEC)|Rabigh|Masturah|Al-Juhfah (Miqat)|Qadimah'],
      ['sa_mk_taif', 'Ta\'if, Al-Hada & Miqat Qarn Al-Manazil', 21.2854, 40.4262, 'gunung', 'Al-Shafa Highlands|Al-Hada Cable Car|Al-Hawiyah|Al-Sail Al-Kabir (Miqat Qarn Al-Manazil)|Ashayrah|Turubah|Al-Khurma|Ranyah'],
      ['sa_mk_qunfudhah', 'Al-Lith & Al-Qunfudhah (Pesisir Tihamah)', 19.1281, 41.0787, 'pesisir', 'Al-Lith|Al-Shuqaiq|Al-Mudaylif|Al-Qunfudhah|Al-Qawz|Hali|Adham']
    ])
  };

  var SW = 'Arab Saudi Barat Daya & Selatan (Asir–Al-Bahah–Jazan–Najran)';
  var SA_SELATAN = {
    sa_bahah: bangun(SW, 'Al-Bahah (Pegunungan Hijaz–Thee Ain)', [
      ['sa_bh_kota', 'Al-Bahah, Al-Mandaq & Al-Qura', 20.0129, 41.4677, 'gunung', 'Al-Bahah Raghadan|Al-Mandaq|Al-Qura|Al-Aqiq|Bani Hasan|Ghamid Al-Zinad'],
      ['sa_bh_baljurashi', 'Baljurashi, Al-Makhwah & Thee Ain', 19.8588, 41.5572, 'gunung', 'Baljurashi|Al-Makhwah|Thee Ain Marble Village|Qilwah|Shada Mountain|Al-Hujrah']
    ]),
    sa_asir: bangun(SW, '\'Asir (Abha–Khamis Mushait–Rijal Almaa–Bisha)', [
      ['sa_as_abha', 'Abha, Al-Soudah & Mahayel Asir', 18.2164, 42.5053, 'gunung', 'Al-Muftaha Abha|Jabal Al-Soudah|Al-Habala|Mahayel Asir|Bariq|Al-Majardah|Al-Qahmah'],
      ['sa_as_khamis', 'Khamis Mushait, Ahad Rafidah & Bisha', 18.3000, 42.7333, 'gunung', 'Khamis Mushait|Ahad Rafidah|Tathlith|Bisha|Sarat Abidah|Dhahran Al-Janoub|Al-Harajah'],
      ['sa_as_namas', 'Al-Namas, Tanomah & Rijal Almaa Heritage', 19.1200, 42.1300, 'gunung', 'Al-Namas|Tanomah|Balqarn|Rijal Almaa Heritage|Al-Birk|Sabt Al-Alaya']
    ]),
    sa_jazan: bangun(SW, 'Jazan & Kepulauan Farasan (Laut Merah Selatan)', [
      ['sa_jz_kota', 'Jazan & Al-Darb (Pesisir Selatan)', 16.8894, 42.5706, 'pesisir', 'Jazan Corniche|Jazan Port|Al-Darb|Baish|Al-Shuqaiq|Samtah|Ahad Al-Masarihah|Al-Tuwal'],
      ['sa_jz_sabya', 'Sabya, Abu Arish & Fayfa Mountains', 17.1495, 42.6254, 'gunung', 'Sabya|Abu Arish|Al-Aridah|Fayfa Mountain Terraces|Al-Dayer (Bani Malik)|Al-Rayth|Damad'],
      ['sa_jz_farasan', 'Pulau Farasan (Feri dari Pelabuhan Jazan)', 16.7011, 42.1180, 'pesisir', 'Pelabuhan Farasan|Al-Qassar Village|Al-Sajid|Pelabuhan Feri Jazan–Farasan|Al-Maharraq', 1]
    ]),
    sa_najran: bangun(SW, 'Najran (Oasis Selatan & Sharurah)', [
      ['sa_nj_kota', 'Najran, Al-Ukhdud & Badr Al-Janoub', 17.5656, 44.2289, 'tanah', 'Emara Palace Najran|Al-Ukhdud Archaeological Site|Aba Al-Saud|Habuna|Badr Al-Janoub|Thar|Yadamah'],
      ['sa_nj_sharurah', 'Sharurah & Al-Wadiah (Rub\' al-Khali)', 17.4833, 47.1167, 'tanah', 'Sharurah City|Al-Wadiah|Khubash|Al-Kharkhir|Empty Quarter Dunes']
    ])
  };

  var PENDUDUK_SA = {
    sa_makkah: 8550000, sa_riyadh: 8600000, sa_sharqiyah: 5150000, sa_madinah: 2450000,
    sa_asir: 2350000, sa_jazan: 1650000, sa_qassim: 1520000, sa_tabuk: 960000,
    sa_hail: 760000, sa_najran: 620000, sa_jawf: 590000, sa_bahah: 490000, sa_hudud: 390000
  };

  var IBADAH_SA = {
    sa_mk_haram: ['Masjidil Haram (Ka\'bah Al-Musyarrafah)', 'Masjid Al-Tan\'im (Aisyah)', 'Masjid Al-Ji\'ranah'],
    sa_mk_mina: ['Masjid Al-Khaif Mina', 'Masjid Al-Mash\'ar Al-Haram Muzdalifah', 'Masjid Namirah Arafah'],
    sa_mk_jeddah: ['Masjid Al-Rahmah (Floating Mosque)', 'Masjid Al-Shafi\'i Al-Balad'],
    sa_mk_taif: ['Masjid Abdullah Ibn Abbas Ta\'if', 'Masjid Miqat Qarn Al-Manazil'],
    sa_md_haram: ['Al-Masjid an-Nabawi', 'Masjid Quba', 'Masjid Al-Qiblatain', 'Masjid Miqat Dzul Hulaifah'],
    sa_md_badr: ['Masjid Al-Arish Badr'],
    sa_ryd_kota: ['Imam Turki bin Abdullah Grand Mosque', 'Al-Rajhi Grand Mosque Riyadh'],
    sa_shq_dammam: ['King Fahd Mosque Khobar', 'Al-Furqan Grand Mosque Dammam'],
    sa_qs_kota: ['King Khalid Grand Mosque Buraidah'],
    sa_hd_arar: ['Prince Abdullah bin Abdulaziz Grand Mosque Arar'],
    sa_tb_kota: ['Al-Tawbah Mosque Tabuk'],
    sa_as_abha: ['King Faisal Mosque Abha']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_SA, { luarNegeri: true, negara: 'sa', penduduk: PENDUDUK_SA }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('sa_utara', 'Arab Saudi Utara (Arar–Jawf–Tabuk–Ha\'il)', SA_UTARA);
  daftar('sa_tengah_timur', 'Arab Saudi Tengah & Timur (Dammam–Riyadh–Qassim)', SA_TENGAH_TIMUR);
  daftar('sa_hijaz', 'Hijaz Dua Tanah Suci (Makkah–Madinah–Jeddah)', SA_HIJAZ);
  daftar('sa_selatan', 'Arab Saudi Selatan (Asir–Al-Bahah–Jazan–Najran)', SA_SELATAN);
})(typeof window !== 'undefined' ? window : this);
