/* india.js — Peta Wilayah India rinci per Koridor -> State/UT -> Tehsil/Subdistrict -> Town/Gram/Mohalla.
   Menghubungkan gerbang Myanmar (Moreh) & Bangladesh (Petrapole/Dawki/Siliguri) sepanjang Grand Trunk Road AH1/AH2 hingga Attari–Wagah (Gerbang Pakistan Tahap 3). */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var NE = 'India Timur Laut (Gerbang Myanmar)';
  var IN_TIMUR_LAUT = {
    in_manipur: bangun(NE, 'Manipur (Moreh — Pos Tamu Myanmar)', [
      ['in_mn_moreh', 'Tengnoupal (Moreh ICP) & Imphal', 24.2528, 94.3005, 'perbukitan', 'Moreh Border ICP (Pos Tamu Myanmar)|Tengnoupal|Pallel|Thoubal|Imphal Kangla|Loktak Lake|Ukhrul']
    ]),
    in_nagaland: bangun(NE, 'Nagaland (Kohima–Dimapur)', [
      ['in_nl_kohima', 'Kohima & Dimapur', 25.6751, 94.1086, 'perbukitan', 'Kohima|Mao Gate|Dimapur (NH2/AH1 Hub)|Chumoukedima|Mokokchung|Wokha']
    ]),
    in_assam: bangun(NE, 'Assam (Guwahati–Silchar)', [
      ['in_as_guwahati', 'Guwahati (Kamrup), Nagaon & Jorhat', 26.1445, 91.7362, 'kota', 'Dispur|Pan Bazaar|Kamakhya|Nagaon|Kaziranga|Jorhat|Dibrugarh|Bongaigaon|Silchar']
    ]),
    in_meghalaya: bangun(NE, 'Meghalaya (Shillong–Dawki)', [
      ['in_ml_shillong', 'Shillong & Dawki (Pos Tamabil BD)', 25.5788, 91.8933, 'perbukitan', 'Shillong Police Bazar|Cherrapunji (Sohra)|Mawlynnong|Dawki ICP (Pos Tamabil Bangladesh)|Nongpoh|Tura']
    ])
  };

  var ET = 'India Timur (Bengal–Bihar–Odisha)';
  var IN_TIMUR = {
    in_westbengal: bangun(ET, 'West Bengal (Kolkata–Petrapole–Siliguri)', [
      ['in_wb_kolkata', 'Kolkata & Howrah (Petrapole ICP)', 22.5726, 88.3639, 'kota', 'Park Street|Esplanade|Howrah Bridge|Salt Lake|Barasat|Bongaon|Petrapole ICP (Pos Benapole BD)|Kharagpur'],
      ['in_wb_siliguri', 'Siliguri, Darjeeling & Asansol', 26.7271, 88.3953, 'mulus', 'Siliguri Junction|Phulbari (Pos Banglabandha BD)|Bagdogra|Darjeeling|Malda|Asansol|Durgapur|Bardhaman']
    ]),
    in_bihar: bangun(ET, 'Bihar (Patna–Gaya)', [
      ['in_br_patna', 'Patna, Bodh Gaya & Sasaram', 25.5941, 85.1376, 'kota', 'Patna Junction|Kankarbagh|Nalanda|Rajgir|Gaya|Bodh Gaya|Sasaram (GT Road AH1)|Aurangabad|Purnia']
    ]),
    in_jharkhand: bangun(ET, 'Jharkhand (Ranchi–Dhanbad)', [
      ['in_jh_ranchi', 'Ranchi, Dhanbad & Jamshedpur', 23.3441, 85.3096, 'mulus', 'Ranchi|Dhanbad (NH19 Barhi)|Bokaro|Jamshedpur|Hazaribagh|Deoghar']
    ]),
    in_odisha: bangun(ET, 'Odisha (Bhubaneswar–Puri)', [
      ['in_od_bbsr', 'Bhubaneswar, Cuttack & Puri', 20.2961, 85.8245, 'pesisir', 'Bhubaneswar|Cuttack|Puri (Jagannath)|Konark|Rourkela|Sambalpur']
    ])
  };

  var NT = 'India Utara & Delhi (Koridor AH1 Wagah)';
  var IN_UTARA = {
    in_up: bangun(NT, 'Uttar Pradesh (Varanasi–Lucknow–Agra)', [
      ['in_up_varanasi', 'Varanasi (Kashi) & Prayagraj', 25.3176, 82.9739, 'kota', 'Dashashwamedh Ghat|Varanasi Cantt|Mughalsarai|Prayagraj (Sangam)|Mirzapur|Ayodhya'],
      ['in_up_agra', 'Lucknow, Kanpur, Agra & Noida', 27.1767, 78.0081, 'kota', 'Tajganj (Taj Mahal)|Agra Fort|Yamuna Expressway|Kanpur|Lucknow Hazratganj|Noida|Mathura|Jhansi']
    ]),
    in_delhi: bangun(NT, 'NCT Delhi (New & Old Delhi)', [
      ['in_dl_pusat', 'New Delhi, Connaught Place & Old Delhi', 28.6139, 77.2090, 'kota', 'India Gate|Connaught Place|Chandni Chowk (Jama Masjid)|Karol Bagh|Dwarka|IGI Airport|Okhla|Rohini']
    ]),
    in_haryana: bangun(NT, 'Haryana (Gurugram–Panipat–Ambala)', [
      ['in_hr_gurugram', 'Gurugram, Panipat & Ambala', 28.4595, 77.0266, 'kota', 'Cyber City Gurugram|Faridabad|Sonipat|Panipat|Karnal|Kurukshetra|Ambala Cantt|Hisar']
    ]),
    in_uttarakhand: bangun(NT, 'Uttarakhand (Dehradun–Haridwar)', [
      ['in_uk_dehradun', 'Dehradun, Haridwar & Rishikesh', 30.3165, 78.0322, 'gunung', 'Dehradun|Mussoorie|Haridwar (Har Ki Pauri)|Rishikesh|Nainital|Haldwani']
    ]),
    in_punjab: bangun(NT, 'Punjab (Amritsar — Attari-Wagah Gerbang Pakistan)', [
      ['in_pb_chandigarh', 'Ludhiana, Jalandhar & Chandigarh', 30.9010, 75.8573, 'kota', 'Chandigarh Sector 17|Khanna|Ludhiana|Phagwara|Jalandhar|Patiala|Bathinda'],
      ['in_pb_amritsar', 'Amritsar & Attari–Wagah Border (AH1 Pakistan)', 31.6340, 74.8723, 'kota', 'Hall Bazar|Harmandir Sahib (Golden Temple)|Chheharta|Attari ICP (Wagah Border Gate to Lahore Pakistan)|Pathankot|Tarn Taran']
    ]),
    in_rajasthan: bangun(NT, 'Rajasthan (Jaipur–Jodhpur–Udaipur)', [
      ['in_rj_jaipur', 'Jaipur, Ajmer, Jodhpur & Jaisalmer', 26.9124, 75.7873, 'kota', 'Pink City (Hawa Mahal)|Amber Fort|Ajmer Sharif Dargah|Udaipur|Jodhpur|Jaisalmer|Bikaner|Munabao (Thar Border)']
    ]),
    in_mp: bangun(NT, 'Madhya Pradesh (Bhopal–Indore)', [
      ['in_mp_bhopal', 'Bhopal, Indore & Gwalior', 23.2599, 77.4126, 'mulus', 'Bhopal|Rajwada Indore|Ujjain|Gwalior|Jabalpur|Khajuraho']
    ])
  };

  var WS = 'India Barat & Selatan (Mumbai–Gujarat–Selatan)';
  var IN_BARAT_SELATAN = {
    in_gujarat: bangun(WS, 'Gujarat (Ahmedabad–Surat–Kutch)', [
      ['in_gj_ahmedabad', 'Ahmedabad, Vadodara, Surat & Bhuj', 23.0225, 72.5714, 'kota', 'Sabarmati|SG Highway|Gandhinagar|Vadodara|Surat|Rajkot|Bhuj (Rann of Kutch)']
    ]),
    in_maharashtra: bangun(WS, 'Maharashtra (Mumbai–Pune–Nagpur)', [
      ['in_mh_mumbai', 'Mumbai, Navi Mumbai & Pune', 19.0760, 72.8777, 'kota', 'Colaba (Gateway of India)|Bandra|Andheri|BKC|Thane|Lonavala|Pune Shivajinagar'],
      ['in_mh_nagpur', 'Nagpur & Nashik', 21.1458, 79.0882, 'kota', 'Sitabuldi Nagpur|Samruddhi Mahamarg|Nashik|Aurangabad']
    ]),
    in_telangana: bangun(WS, 'Telangana (Hyderabad)', [
      ['in_tg_hyd', 'Hyderabad & Secunderabad', 17.3850, 78.4867, 'kota', 'Charminar|HITEC City|Banjara Hills|Secunderabad|Warangal']
    ]),
    in_karnataka: bangun(WS, 'Karnataka (Bengaluru–Mysuru)', [
      ['in_ka_blr', 'Bengaluru & Mysuru', 12.9716, 77.5946, 'kota', 'MG Road|Whitefield|Electronic City|Koramangala|Mysuru Palace|Mangaluru']
    ]),
    in_tamilnadu: bangun(WS, 'Tamil Nadu (Chennai–Madurai)', [
      ['in_tn_chn', 'Chennai, Coimbatore & Madurai', 13.0827, 80.2707, 'pesisir', 'Marina Beach|T. Nagar|Sriperumbudur|Vellore|Coimbatore|Madurai|Rameswaram']
    ]),
    in_kerala: bangun(WS, 'Kerala (Kochi–Thiruvananthapuram)', [
      ['in_kl_kochi', 'Kochi & Thiruvananthapuram', 9.9312, 76.2673, 'pesisir', 'Fort Kochi|Ernakulam|Munnar|Alappuzha|Kozhikode|Kovalam']
    ]),
    in_andaman: bangun(WS, 'Kepulauan Andaman & Nikobar (Teluk Benggala)', [
      ['in_an_portblair', 'Port Blair, Havelock (Swaraj Dweep) & Car Nicobar', 11.6234, 92.7265, 'pesisir', 'Port Blair Cellular Jail|Haddo Wharf (Kapal ↔ Chennai/Kolkata)|Swaraj Dweep (Havelock)|Neil Island|Diglipur|Car Nicobar|Great Nicobar (Indira Point)', 1]
    ]),
    in_lakshadweep: bangun(WS, 'Lakshadweep (Kepulauan Karang Laut Arab)', [
      ['in_ld_kavaratti', 'Kavaratti, Agatti, Bangaram & Minicoy', 10.5669, 72.6420, 'pesisir', 'Kavaratti Island|Agatti Airport & Jetty|Bangaram Atoll|Kadmat|Kalpeni|Minicoy (Maliku)', 1]
    ])
  };

  var PENDUDUK_IN = {
    in_manipur: 3200000, in_nagaland: 2200000, in_assam: 35600000, in_meghalaya: 3350000,
    in_westbengal: 99600000, in_bihar: 128000000, in_jharkhand: 39400000, in_odisha: 46300000,
    in_up: 237800000, in_delhi: 21500000, in_haryana: 30200000, in_uttarakhand: 11700000,
    in_punjab: 30800000, in_rajasthan: 81000000, in_mp: 86500000,
    in_gujarat: 71500000, in_maharashtra: 126300000, in_telangana: 38500000, in_karnataka: 67600000,
    in_tamilnadu: 76800000, in_kerala: 35700000, in_andaman: 420000, in_lakshadweep: 68000
  };

  var IBADAH_IN = {
    in_dl_pusat: ['Jama Masjid Delhi', 'Nizamuddin Dargah', 'Akshardham Temple', 'Sacred Heart Cathedral'],
    in_up_agra: ['Masjid Taj Mahal', 'Moti Masjid Agra'],
    in_up_varanasi: ['Kashi Vishwanath Temple', 'Gyanvapi Mosque'],
    in_pb_amritsar: ['Harmandir Sahib (Golden Temple)', 'Jama Masjid Khairuddin Amritsar'],
    in_mh_mumbai: ['Haji Ali Dargah', 'Siddhivinayak Temple', 'Minara Masjid'],
    in_tg_hyd: ['Mecca Masjid Hyderabad', 'Charminar'],
    in_wb_kolkata: ['Nakhoda Masjid Kolkata', 'Dakshineswar Kali Temple']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_IN, { luarNegeri: true, negara: 'in', penduduk: PENDUDUK_IN }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('in_timurlaut', 'India Timur Laut (Moreh–Assam)', IN_TIMUR_LAUT);
  daftar('in_timur', 'India Timur (Bengal–Bihar)', IN_TIMUR);
  daftar('in_utara', 'India Utara & Delhi (AH1)', IN_UTARA);
  daftar('in_barat_selatan', 'India Barat & Selatan', IN_BARAT_SELATAN);
})(typeof window !== 'undefined' ? window : this);
