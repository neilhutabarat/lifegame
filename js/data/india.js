/* india.js — Peta Wilayah Republik India LENGKAP 28 Negara Bagian & 8 Wilayah Persatuan (36/36 States & UTs).
   Koridor darat Moreh–Imphal–Assam–Kolkata–Varanasi–Delhi–Amritsar (Attari-Wagah) + Koridor Himalaya, Tengah, Barat, Selatan & Kepulauan. Zona waktu IST (UTC+5:30). */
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

  /* === 1. INDIA TIMUR LAUT (8 Negara Bagian — Seven Sisters & Sikkim) === */
  var ITL = 'India Timur Laut (Moreh–Assam–Sikkim)';
  var IN_TIMUR_LAUT = {
    in_manipur: bangun(ITL, 'Manipur (Imphal & Moreh ↔ Myanmar)', [
      ['in_mn_moreh', 'Moreh Border ICP (Pos Tamu) & Imphal', 24.2528, 94.3036, 'bukit', 'Moreh ICP Border|Tengnoupal|Loktak Lake|Imphal Kangla Fort']
    ]),
    in_nagaland: bangun(ITL, 'Nagaland (Kohima & Dimapur)', [
      ['in_nl_kota', 'Kohima & Dimapur AH1', 25.6751, 94.1086, 'bukit', 'Kohima War Cemetery|Kisama Heritage|Dimapur|Mokokchung']
    ]),
    in_assam: bangun(ITL, 'Assam (Guwahati & Lembah Brahmaputra)', [
      ['in_as_guwahati', 'Guwahati, Kaziranga & Dibrugarh', 26.1445, 91.7362, 'kota', 'Dispur|Kamakhya Temple|Brahmaputra Bridge|Kaziranga|Dibrugarh']
    ]),
    in_meghalaya: bangun(ITL, 'Meghalaya (Shillong & Dawki ↔ Bangladesh)', [
      ['in_ml_shillong', 'Shillong, Cherrapunji & Dawki ICP', 25.5788, 91.8933, 'bukit', 'Shillong Police Bazar|Cherrapunji|Mawlynnong|Dawki Border (↔ Tamabil)']
    ]),
    in_arunachal: bangun(ITL, 'Arunachal Pradesh (Itanagar & Tawang)', [
      ['in_ar_itanagar', 'Itanagar, Bomdila & Biara Tawang', 27.0844, 93.6053, 'gunung', 'Itanagar Ita Fort|Ziro Valley|Bomdila|Tawang Monastery|Sela Pass']
    ]),
    in_mizoram: bangun(ITL, 'Mizoram (Aizawl & Zokhawthar ↔ Myanmar)', [
      ['in_mz_aizawl', 'Aizawl, Lunglei & Zokhawthar', 23.7271, 92.7176, 'bukit', 'Aizawl Bara Bazar|Reiek Peak|Lunglei|Zokhawthar Border']
    ]),
    in_tripura: bangun(ITL, 'Tripura (Agartala & Pos Akhaura ↔ Bangladesh)', [
      ['in_tr_agartala', 'Agartala, Ujjayanta & Akhaura ICP', 23.8315, 91.2868, 'mulus', 'Ujjayanta Palace|Neermahal|Akhaura ICP (↔ Brahmanbaria)|Udaipur Tripura']
    ]),
    in_sikkim: bangun(ITL, 'Sikkim (Gangtok & Himalaya Timur)', [
      ['in_sk_gangtok', 'Gangtok, Pelling & Jalur Nathu La', 27.3314, 88.6138, 'gunung', 'MG Marg Gangtok|Rumtek Monastery|Tsomgo Lake|Pelling|Namchi']
    ])
  };

  /* === 2. INDIA TIMUR (5 Negara Bagian) === */
  var ITM = 'India Timur (Bengal–Bihar–Odisha–Chhattisgarh)';
  var IN_TIMUR = {
    in_westbengal: bangun(ITM, 'West Bengal (Kolkata & Koridor Siliguri)', [
      ['in_wb_petrapole', 'Petrapole ICP (↔ Benapole) & Bongaon', 23.0389, 88.8842, 'mulus', 'Petrapole Border|Bongaon|Barasat'],
      ['in_wb_kolkata', 'Kolkata (Howrah, Victoria & Salt Lake)', 22.5726, 88.3639, 'kota', 'Howrah Bridge|Victoria Memorial|Park Street|Darjeeling & Siliguri']
    ]),
    in_bihar: bangun(ITM, 'Bihar (Patna & Bodh Gaya)', [
      ['in_br_patna', 'Patna, Nalanda & Bodh Gaya', 25.5941, 85.1376, 'kota', 'Patna Junction|Mahabodhi Bodh Gaya|Nalanda|Muzaffarpur']
    ]),
    in_jharkhand: bangun(ITM, 'Jharkhand (Ranchi & Dhanbad)', [
      ['in_jh_ranchi', 'Ranchi, Jamshedpur & Dhanbad', 23.3441, 85.3096, 'mulus', 'Ranchi|Jamshedpur Steel City|Dhanbad|Deoghar']
    ]),
    in_odisha: bangun(ITM, 'Odisha (Bhubaneswar & Puri)', [
      ['in_od_bhubaneswar', 'Bhubaneswar, Konark & Puri', 20.2961, 85.8245, 'pesisir', 'Lingaraj Bhubaneswar|Konark Sun Temple|Puri Beach|Cuttack']
    ]),
    in_chhattisgarh: bangun(ITM, 'Chhattisgarh (Raipur & Bastar)', [
      ['in_cg_raipur', 'Raipur, Naya Raipur & Bilaspur', 21.2514, 81.6296, 'mulus', 'Raipur Marine Drive|Naya Raipur|Bhilai|Bilaspur|Chitrakote']
    ])
  };

  /* === 3. INDIA UTARA, HIMALAYA & DELHI (11 Negara Bagian / UT) === */
  var IUT = 'India Utara, Himalaya & Delhi (AH1–NH44)';
  var IN_UTARA = {
    in_up: bangun(IUT, 'Uttar Pradesh (Varanasi, Lucknow & Agra)', [
      ['in_up_varanasi', 'Varanasi (Kashi) & Prayagraj', 25.3176, 82.9739, 'kota', 'Dashashwamedh Ghat|Kashi Vishwanath|Sarnath|Prayagraj Sangam'],
      ['in_up_lucknow', 'Lucknow, Ayodhya & Kanpur', 26.8467, 80.9462, 'tol', 'Bara Imambara Lucknow|Gomti Nagar|Kanpur|Ayodhya'],
      ['in_up_agra', 'Agra (Taj Mahal & Yamuna Expressway)', 27.1767, 78.0081, 'tol', 'Taj Mahal|Agra Fort|Fatehpur Sikri|Mathura']
    ]),
    in_delhi: bangun(IUT, 'New Delhi (NCT Delhi — Ibu Kota India)', [
      ['in_dl_kota', 'New Delhi, Connaught Place & Old Delhi', 28.6139, 77.2090, 'kota', 'India Gate|Connaught Place|Jama Masjid|Red Fort|Qutub Minar']
    ]),
    in_haryana: bangun(IUT, 'Haryana (Gurugram, Panipat & Ambala)', [
      ['in_hr_gurugram', 'Gurugram Cyber City & Ambala NH44', 28.4595, 77.0266, 'tol', 'CyberHub Gurugram|Faridabad|Panipat|Kurukshetra|Ambala Cantt']
    ]),
    in_uttarakhand: bangun(IUT, 'Uttarakhand (Dehradun, Haridwar & Rishikesh)', [
      ['in_uk_dehradun', 'Dehradun, Haridwar & Rishikesh', 30.3165, 78.0322, 'bukit', 'Har Ki Pauri Haridwar|Lakshman Jhula Rishikesh|Dehradun|Mussoorie|Nainital']
    ]),
    in_punjab: bangun(IUT, 'Punjab (Amritsar & Attari–Wagah ↔ Pakistan)', [
      ['in_pb_amritsar', 'Amritsar (Golden Temple) & Ludhiana', 31.6340, 74.8723, 'tol', 'Golden Temple (Harmandir Sahib)|Jallianwala Bagh|Ludhiana|Jalandhar'],
      ['in_pb_attari', 'Attari–Wagah Border ICP (AH1 ↔ Lahore)', 31.6047, 74.5739, 'tol', 'Attari ICP Terminal|Upacara Wagah Border|Grand Trunk Road AH1']
    ]),
    in_rajasthan: bangun(IUT, 'Rajasthan (Jaipur, Udaipur & Gurun Thar)', [
      ['in_rj_jaipur', 'Jaipur (Pink City), Jodhpur & Jaisalmer', 26.9124, 75.7873, 'kota', 'Hawa Mahal Jaipur|Amber Fort|Udaipur Lake|Jodhpur|Jaisalmer Thar']
    ]),
    in_mp: bangun(IUT, 'Madhya Pradesh (Bhopal, Indore & Ujjain)', [
      ['in_mp_bhopal', 'Bhopal, Indore & Gwalior', 23.2599, 77.4126, 'kota', 'Upper Lake Bhopal|Indore Rajwada|Ujjain|Gwalior Fort|Khajuraho']
    ]),
    in_himachal: bangun(IUT, 'Himachal Pradesh (Shimla, Manali & Dharamshala)', [
      ['in_hp_shimla', 'Shimla Mall Road, Kullu & Manali', 31.1048, 77.1734, 'gunung', 'Shimla Ridge|Solang Valley Manali|Rohtang Pass|Dharamshala McLeod Ganj']
    ]),
    in_jk: bangun(IUT, 'Jammu & Kashmir [UT] (Srinagar & Jammu)', [
      ['in_jk_srinagar', 'Srinagar Dal Lake, Gulmarg & Jammu', 34.0837, 74.7973, 'gunung', 'Dal Lake Srinagar|Lal Chowk|Gulmarg|Pahalgam|Jammu Tawi']
    ]),
    in_ladakh: bangun(IUT, 'Ladakh [UT] (Leh, Pangong & Khardung La)', [
      ['in_la_leh', 'Leh, Nubra Valley & Pangong Tso', 34.1526, 77.5771, 'gunung', 'Leh Palace|Shanti Stupa|Khardung La|Pangong Lake|Kargil']
    ]),
    in_chandigarh: bangun(IUT, 'Chandigarh [UT] (Kota Terencana Le Corbusier)', [
      ['in_ch_kota', 'Chandigarh Sector 17 & Sukhna Lake', 30.7333, 76.7794, 'kota', 'Sector 17 Plaza|Rock Garden|Sukhna Lake|Capitol Complex']
    ])
  };

  /* === 4. INDIA BARAT, SELATAN & KEPULAUAN (12 Negara Bagian / UT) === */
  var IBS = 'India Barat, Selatan & Kepulauan';
  var IN_BARAT_SELATAN = {
    in_gujarat: bangun(IBS, 'Gujarat (Ahmedabad, Surat & Rann of Kutch)', [
      ['in_gj_ahmedabad', 'Ahmedabad, Vadodara & Surat', 23.0225, 72.5714, 'tol', 'Sabarmati Riverfront|Gandhinagar|Surat Diamond Hub|Statue of Unity|Bhuj']
    ]),
    in_maharashtra: bangun(IBS, 'Maharashtra (Mumbai, Pune & Nagpur)', [
      ['in_mh_mumbai', 'Mumbai, Navi Mumbai & Pune', 19.0760, 72.8777, 'kota', 'Gateway of India|Marine Drive|Bandra–Worli Sea Link|Pune|Nagpur']
    ]),
    in_goa: bangun(IBS, 'Goa (Panaji, Calangute & Pelabuhan Mormugao)', [
      ['in_ga_panaji', 'Panaji, Old Goa & Margao', 15.4909, 73.8278, 'pesisir', 'Panaji Fontainhas|Basilica of Bom Jesus|Baga–Calangute|Mormugao Port']
    ]),
    in_dnhdd: bangun(IBS, 'Dadra & Nagar Haveli and Daman & Diu [UT]', [
      ['in_dn_daman', 'Daman, Silvassa & Pulau Diu', 20.3974, 72.8328, 'pesisir', 'Nani Daman Fort|Jampore Beach|Silvassa|Diu Fort']
    ]),
    in_telangana: bangun(IBS, 'Telangana (Hyderabad & Warangal)', [
      ['in_tg_hyderabad', 'Hyderabad (HITEC City & Charminar)', 17.3850, 78.4867, 'kota', 'Charminar|HITEC City|Golconda Fort|Hussain Sagar|Warangal']
    ]),
    in_andhra: bangun(IBS, 'Andhra Pradesh (Visakhapatnam, Vijayawada & Tirupati)', [
      ['in_ap_vizag', 'Visakhapatnam, Amaravati & Tirupati', 17.6868, 83.2185, 'pesisir', 'RK Beach Visakhapatnam|Vijayawada|Amaravati|Tirupati']
    ]),
    in_karnataka: bangun(IBS, 'Karnataka (Bengaluru, Mysuru & Mangaluru)', [
      ['in_ka_bengaluru', 'Bengaluru (IT Hub), Mysuru & Hampi', 12.9716, 77.5946, 'kota', 'MG Road Bengaluru|Electronic City|Mysore Palace|Mangaluru|Hampi']
    ]),
    in_tamilnadu: bangun(IBS, 'Tamil Nadu (Chennai, Madurai & Rameswaram)', [
      ['in_tn_chennai', 'Chennai Marina, Madurai & Kanyakumari', 13.0827, 80.2707, 'pesisir', 'Marina Beach|Pelabuhan Chennai|Meenakshi Madurai|Rameswaram']
    ]),
    in_puducherry: bangun(IBS, 'Puducherry [UT] (White Town & Auroville)', [
      ['in_py_kota', 'Pondicherry Promenade, White Town & Karaikal', 11.9416, 79.8083, 'pesisir', 'White Town French Quarter|Promenade Beach|Auroville|Karaikal']
    ]),
    in_kerala: bangun(IBS, 'Kerala (Kochi, Thiruvananthapuram & Munnar)', [
      ['in_kl_kochi', 'Kochi, Backwaters Alleppey & Trivandrum', 9.9312, 76.2673, 'pesisir', 'Fort Kochi|Alleppey Backwaters|Thiruvananthapuram|Kozhikode|Munnar']
    ]),
    in_andaman: bangun(IBS, 'Kepulauan Andaman & Nikobar [UT] (Port Blair)', [
      ['in_an_portblair', 'Port Blair, Pulau Havelock & Car Nicobar', 11.6234, 92.7265, 'pesisir', 'Port Blair Cellular Jail|Havelock Radhanagar|Neil Island|Car Nicobar', 1]
    ]),
    in_lakshadweep: bangun(IBS, 'Kepulauan Lakshadweep [UT] (Kavaratti)', [
      ['in_ld_kavaratti', 'Kavaratti, Agatti & Pulau Minicoy', 10.5669, 72.6420, 'pesisir', 'Kavaratti Lagoon|Agatti Airport|Bangaram Atoll|Minicoy', 1]
    ])
  };

  var PENDUDUK_IN = {
    in_manipur: 3200000, in_nagaland: 2250000, in_assam: 35600000, in_meghalaya: 3360000,
    in_arunachal: 1570000, in_mizoram: 1240000, in_tripura: 4170000, in_sikkim: 690000,
    in_westbengal: 99600000, in_bihar: 128000000, in_jharkhand: 39400000, in_odisha: 46300000,
    in_chhattisgarh: 30200000,
    in_up: 237000000, in_delhi: 32900000, in_haryana: 30200000, in_uttarakhand: 11700000,
    in_punjab: 30900000, in_rajasthan: 81000000, in_mp: 86500000, in_himachal: 7490000,
    in_jk: 13600000, in_ladakh: 300000, in_chandigarh: 1220000,
    in_gujarat: 71500000, in_maharashtra: 126300000, in_goa: 1580000, in_dnhdd: 1050000,
    in_telangana: 38100000, in_andhra: 53200000, in_karnataka: 67600000, in_tamilnadu: 76900000,
    in_puducherry: 1640000, in_kerala: 35700000, in_andaman: 405000, in_lakshadweep: 70000
  };

  var IBADAH_IN = {
    in_dl_kota: ['Jama Masjid Delhi', 'Akshardham Temple', 'Bangla Sahib Gurudwara'],
    in_up_agra: ['Taj Mahal Masjid Agra'],
    in_up_varanasi: ['Kashi Vishwanath', 'Gyanvapi Varanasi'],
    in_pb_amritsar: ['Golden Temple (Harmandir Sahib)'],
    in_wb_kolkata: ['Nakhoda Masjid Kolkata', 'Dakshineswar Kali'],
    in_mh_mumbai: ['Haji Ali Dargah', 'Siddhivinayak Mumbai'],
    in_tg_hyderabad: ['Mecca Masjid Charminar'],
    in_ga_panaji: ['Basilica of Bom Jesus Old Goa'],
    in_jk_srinagar: ['Hazratbal Shrine Srinagar', 'Jamia Masjid Srinagar'],
    in_la_leh: ['Thiksey Monastery Ladakh']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_IN, { luarNegeri: true, negara: 'in', penduduk: PENDUDUK_IN }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('in_timurlaut', 'India Timur Laut (8 Negara Bagian · Seven Sisters & Sikkim)', IN_TIMUR_LAUT);
  daftar('in_timur', 'India Timur (5 Negara Bagian · Bengal–Odisha–Chhattisgarh)', IN_TIMUR);
  daftar('in_utara', 'India Utara, Himalaya & Delhi (11 Negara Bagian / UT)', IN_UTARA);
  daftar('in_barat_selatan', 'India Barat, Selatan & Kepulauan (12 Negara Bagian / UT)', IN_BARAT_SELATAN);
})(typeof window !== 'undefined' ? window : this);
