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
      ['sa_hd_arar', 'Arar & Jadidat Arar (Gerbang Irak Highway 80)', 30.9753, 41.0381, 'tanah', 'Jadidat Arar Border (↔ Nukhaib Irak)|Al-Faisaliyah Arar|Al-Muhammadiyah|Al-Mansouriyah|Al-Uwayqilah|Hazm Al-Jalamid'],
      ['sa_hd_rafha', 'Rafha & Turaif (Rute Utara Trans-Arabian)', 29.6391, 43.4910, 'tanah', 'Rafha City|Al-Jumaimah|Linah Historical Village|Turaif|Waad Al-Shamal|Al-Shubah']
    ]),
    sa_jawf: bangun(SH, 'Al-Jawf (Sakaka–Qurayyat Al-Haditha–Dumat Al-Jandal)', [
      ['sa_jf_sakaka', 'Sakaka & Dumat Al-Jandal', 29.9697, 40.2064, 'mulus', 'Sakaka Markazi|Zaabal Castle|Al-Qara|Dumat Al-Jandal Lake|Marid Castle|Omar Ibn Al-Khattab Mosque'],
      ['sa_jf_qurayyat', 'Al-Qurayyat, Al-Haditha & Tabarjal', 31.3318, 37.3428, 'tanah', 'Al-Haditha Border (↔ Al-Omari Yordania)|Al-Qurayyat|Kaf|Ithra|Al-Isawiyah|Tabarjal|Abu Ajram']
    ]),
    sa_tabuk: bangun(SH, 'Tabuk (Halat Ammar–NEOM–Laut Merah)', [
      ['sa_tb_kota', 'Tabuk, Halat Ammar (↔ Yordania) & Tayma', 28.3835, 36.5662, 'mulus', 'Halat Ammar Border (↔ Mudawwara Yordania)|Al-Faisaliyah Tabuk|Al-Muruj|Al-Mughayrah|Tayma Oasis|Bir Ibn Hirmas|Al-Disah Valley'],
      ['sa_tb_pantai', 'NEOM (Sharma), Haql, Duba & Umluj', 27.3490, 35.6901, 'pesisir', 'Haql Gulf of Aqaba|Al-Bad (Madyan)|Magna|Sharma (NEOM)|Duba Port|Al-Wajh|Umluj (Red Sea Islands)']
    ]),
    sa_hail: bangun(SH, 'Ha\'il (Ha\'il–Jubbah–Baq\'a)', [
      ['sa_hl_kota', 'Ha\'il, Jubbah & Al-Ghazalah', 27.5114, 41.7208, 'mulus', 'Barzan Quarter Ha\'il|A\'arif Fort|Jubbah Rock Art (UNESCO)|Baq\'a|Al-Ghazalah|Al-Shinan|Al-Sulaimi|Mawqaq']
    ])
  };

  var ST = 'Arab Saudi Timur & Tengah (Dammam–Riyadh–Qassim)';
  var SA_TENGAH_TIMUR = {
    sa_sharqiyah: bangun(ST, 'Al-Sharqiyah / Provinsi Timur (Dammam–Hafr Al-Batin–Ahsa)', [
      ['sa_shq_dammam', 'Dammam, Khobar & Dhahran (Aramco)', 26.4207, 50.0888, 'kota', 'Dammam Corniche|Al-Shati|Al-Khobar Corniche|Aziziyah Half Moon Bay|Dhahran Ithra (Aramco)|Qatif|Tarout Island|Saihat'],
      ['sa_shq_jubail', 'Jubail & Ras Al-Khafji (↔ Nuwaiseeb Kuwait)', 27.0174, 49.6225, 'kota', 'Jubail Fanateer|Jubail Industrial|An-Nairyah|Ras Al-Khafji|Al-Khafji Border (↔ Nuwaiseeb Kuwait)|Qaryat Al-Ulya'],
      ['sa_shq_hafr', 'Hafr Al-Batin & Al-Raqi (↔ Salmi Kuwait)', 28.4337, 45.9636, 'mulus', 'Al-Raqi Border (↔ Al-Salmi Kuwait)|Hafr Al-Batin Markazi|Al-Qaisumah|King Khalid Military City (KKMC)|As-Sufairi'],
      ['sa_shq_ahsa', 'Al-Ahsa (Hofuf), Uqayr & Salwa/Batha', 25.3833, 49.5833, 'mulus', 'Al-Hofuf|Al-Mubarraz|Al-Qarah Mountain|Al-Uyun|Al-Uqayr|Salwa Border (Qatar)|Batha Border (UAE)']
    ]),
    sa_qassim: bangun(ST, 'Al-Qassim (Buraidah–Unaizah–Ar-Rass · Route 65)', [
      ['sa_qs_kota', 'Buraidah, Unaizah & Ar-Rass', 26.3260, 43.9750, 'kota', 'Al-Safra Buraidah|Al-Nakheel|King Abdullah Park|Unaizah Date City|Ar-Rass|Al-Bukayriyah|Al-Badai|Al-Mithnab|Uyun Al-Jiwa']
    ]),
    sa_riyadh: bangun(ST, 'Riyadh (Ibu Kota Arab Saudi · Diriyah–Al-Kharj)', [
      ['sa_ryd_kota', 'Riyadh Pusat, Olaya, Diriyah & Diplomatic Quarter', 24.7136, 46.6753, 'kota', 'Al-Olaya (Kingdom Centre)|Al-Murabba|Deera (Masmak Fort)|Al-Batha|Al-Diriyah (At-Turaif UNESCO)|Al-Yasmin|Al-Narjis|Diplomatic Quarter|KKIA Airport'],
      ['sa_ryd_selatan', 'Al-Kharj, Dawadmi, Majma\'ah & Wadi Ad-Dawasir', 24.1554, 47.3346, 'mulus', 'Al-Kharj|Ad-Dilam|Al-Aflaj (Layla)|As-Sulayyil|Wadi ad-Dawasir|Al-Quway\'iyah|Afif|Ad-Dawadmi|Shaqra|Al-Majma\'ah|Al-Zulfi']
    ])
  };

  var HJ = 'Hijaz — Dua Tanah Suci (Makkah–Madinah–Jeddah)';
  var SA_HIJAZ = {
    sa_madinah: bangun(HJ, 'Al-Madinah Al-Munawwarah (Masjid Nabawi–Yanbu–Al-Ula)', [
      ['sa_md_haram', 'Kota Madinah Al-Munawwarah & Miqat Dzul Hulaifah', 24.4672, 39.6112, 'kota', 'Al-Haram Al-Nabawi (Al-Masjid an-Nabawi)|Quba|Al-Awali|Qiblatain|Sultana|Jabal Uhud|Al-Aziziyah|Abyar Ali (Miqat Dzul Hulaifah)'],
      ['sa_md_yanbu', 'Yanbu Al-Bahr, Badr & Khaybar', 24.0232, 38.1900, 'pesisir', 'Yanbu Historic Quarter|Yanbu Industrial|Yanbu Al-Nakhl|Badr Hunayn|Al-Hinakiyah|Khaybar Oasis|Mahd Ad-Dhahab'],
      ['sa_md_alula', 'Al-Ula (Hegra Madain Saleh) & Al-Ais', 26.6085, 37.9232, 'gunung', 'Al-Ula Old Town|Hegra (Mada\'in Salih UNESCO)|Elephant Rock|Al-Jadidah|Al-Ais']
    ]),
    sa_makkah: bangun(HJ, 'Makkah Al-Mukarramah (Masjidil Haram–Jeddah–Ta\'if)', [
      ['sa_mk_haram', 'Makkah Al-Mukarramah (Al-Haram–Mina–Arafah)', 21.4225, 39.8262, 'kota', 'Al-Haram (Ka\'bah & Masjidil Haram)|Ajyad|Al-Aziziyah|Al-Shisha|Al-Awali|Jarwal|Kudai|Mina|Muzdalifah|Jabal Rahmah Arafah|Al-Tan\'im|Al-Ji\'ranah'],
      ['sa_mk_jeddah', 'Jeddah (Al-Balad–Corniche–KAIA) & Rabigh', 21.4858, 39.1925, 'pesisir', 'Al-Balad (Historic Jeddah)|Al-Hamra Corniche|King Abdulaziz Airport (KAIA)|Jeddah Islamic Port|Al-Rawdah|Obhur|Thuwal (KAUST)|King Abdullah Economic City (KAEC)|Rabigh'],
      ['sa_mk_taif', 'Ta\'if, Al-Hada, Miqat Al-Sail & Al-Qunfudhah', 21.2854, 40.4262, 'gunung', 'Al-Shafa Highlands|Al-Hada Cable Car|Al-Hawiyah|Al-Sail Al-Kabir (Miqat Qarn Al-Manazil)|Ashayrah|Turubah|Al-Lith|Al-Qunfudhah']
    ])
  };

  var SW = 'Arab Saudi Barat Daya & Selatan (Asir–Al-Bahah–Jazan–Najran)';
  var SA_SELATAN = {
    sa_bahah: bangun(SW, 'Al-Bahah (Pegunungan Hijaz–Thee Ain)', [
      ['sa_bh_kota', 'Al-Bahah, Baljurashi & Al-Makhwah', 20.0129, 41.4677, 'gunung', 'Al-Bahah Raghadan|Baljurashi|Al-Mandaq|Al-Qura|Al-Makhwah|Thee Ain Marble Village|Qilwah']
    ]),
    sa_asir: bangun(SW, '\'Asir (Abha–Khamis Mushait–Rijal Almaa–Bisha)', [
      ['sa_as_abha', 'Abha, Al-Soudah & Khamis Mushait', 18.2164, 42.5053, 'gunung', 'Al-Muftaha Abha|Jabal Al-Soudah|Rijal Almaa Heritage|Khamis Mushait|Ahad Rafidah|Al-Namas|Tanomah|Bisha|Mahayel Asir']
    ]),
    sa_jazan: bangun(SW, 'Jazan & Kepulauan Farasan (Laut Merah Selatan)', [
      ['sa_jz_kota', 'Jazan, Sabya, Fayfa & Farasan (Feri)', 16.8894, 42.5706, 'pesisir', 'Jazan Corniche|Sabya|Abu Arish|Samtah|Al-Aridah|Fayfa Mountain Terraces|Al-Darb'],
      ['sa_jz_farasan', 'Pulau Farasan (Feri dari Pelabuhan Jazan)', 16.7011, 42.1180, 'pesisir', 'Pelabuhan Farasan|Al-Qassar Village|Al-Sajid|Pelabuhan Feri Jazan–Farasan', 1]
    ]),
    sa_najran: bangun(SW, 'Najran (Oasis Selatan & Sharurah)', [
      ['sa_nj_kota', 'Najran, Al-Ukhdud & Sharurah', 17.5656, 44.2289, 'tanah', 'Emara Palace Najran|Al-Ukhdud Archaeological Site|Aba Al-Saud|Habuna|Badr Al-Janoub|Yadamah|Sharurah (Empty Quarter)']
    ])
  };

  var PENDUDUK_SA = {
    sa_makkah: 8550000, sa_riyadh: 8600000, sa_sharqiyah: 5150000, sa_madinah: 2450000,
    sa_asir: 2350000, sa_jazan: 1650000, sa_qassim: 1520000, sa_tabuk: 960000,
    sa_hail: 760000, sa_najran: 620000, sa_jawf: 590000, sa_bahah: 490000, sa_hudud: 390000
  };

  var IBADAH_SA = {
    sa_mk_haram: ['Masjidil Haram (Ka\'bah Al-Musyarrafah)', 'Masjid Al-Tan\'im (Aisyah)', 'Masjid Al-Khaif Mina', 'Masjid Namirah Arafah'],
    sa_mk_jeddah: ['Masjid Al-Rahmah (Floating Mosque)', 'Masjid Al-Shafi\'i Al-Balad'],
    sa_mk_taif: ['Masjid Abdullah Ibn Abbas Ta\'if', 'Masjid Miqat Qarn Al-Manazil'],
    sa_md_haram: ['Al-Masjid an-Nabawi', 'Masjid Quba', 'Masjid Al-Qiblatain', 'Masjid Miqat Dzul Hulaifah'],
    sa_md_yanbu: ['Masjid Al-Arish Badr'],
    sa_ryd_kota: ['Imam Turki bin Abdullah Grand Mosque', 'Al-Rajhi Grand Mosque Riyadh'],
    sa_shq_dammam: ['King Fahd Mosque Khobar', 'Al-Furqan Grand Mosque Dammam'],
    sa_qs_kota: ['King Khalid Grand Mosque Buraidah']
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
