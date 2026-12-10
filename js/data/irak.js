/* irak.js — Peta Wilayah Irak (Koridor Iran -> Baghdad/Najaf/Basra -> Perbatasan Arar Arab Saudi), plus Koridor Kuwait & Yordania.
   Menghubungkan 3 jalur darat nyata menuju Arab Saudi:
   1. Langsung Irak–Arab Saudi lewat Jadidat Arar (Al-Anbar ↔ Arar Northern Borders Saudi).
   2. Irak (Safwan/Basra) → Kuwait (Abdali–Kuwait City–Nuwaiseeb/Salmi) → Arab Saudi (Khafji / Hafr Al-Batin).
   3. Irak Barat (Rutba–Trebil) → Yordania (Al-Azraq–Amman–Al-Omari/Mudawwara) → Arab Saudi (Qurayyat Al-Haditha / Tabuk Halat Ammar). */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var IQ_S = 'Irak Selatan (Basra–Nasiriyah–Najaf)';
  var IRAK_SELATAN = {
    iq_basra: bangun(IQ_S, 'Basra (Shalamcheh Iran & Safwan Kuwait)', [
      ['iq_bsr_kota', 'Basra City, Shatt al-Arab & Shalamcheh', 30.5085, 47.7804, 'kota', 'Ashar Basra|Corniche Shatt al-Arab|Al-Maqal|Shatt al-Arab|Al-Tanumah|Shalamcheh Gate (↔ Khorramshahr Iran)|Abu Al-Khaseeb'],
      ['iq_bsr_zubair', 'Al-Zubair, Khor Al-Zubair & Umm Qasr', 30.3886, 47.7011, 'mulus', 'Al-Zubair|Khor Al-Zubair|Umm Qasr Port|Al-Faw Peninsula|Ras Al-Bishah'],
      ['iq_bsr_safwan', 'Safwan Border & Al-Qurnah', 30.1235, 47.7160, 'mulus', 'Safwan Terminal (↔ Abdali Kuwait)|Sanam Mountain|Al-Qurnah (Garden of Eden)|Al-Madinah|Al-Chibayish Marshes']
    ]),
    iq_maysan: bangun(IQ_S, 'Maysan & Wasit (Pos Chazabeh & Zurbatiyah Iran)', [
      ['iq_mys_amarah', 'Amarah, Al-Majar & Chazabeh Gate (Maysan)', 31.8356, 47.1449, 'mulus', 'Amarah|Al-Majar Al-Kabir|Qalat Saleh|Al-Kahla|Al-Shayb Border (↔ Chazabeh Iran)|Ali Al-Gharbi'],
      ['iq_mys_kut', 'Kut, Al-Numaniyah & Zurbatiyah (Wasit)', 32.5128, 45.8182, 'mulus', 'Kut Barrage|Al-Hai|Al-Numaniyah|Al-Suwayrah|Badra|Zurbatiyah Border (↔ Mehran Iran)']
    ]),
    iq_dhiqar: bangun(IQ_S, 'Dhi Qar (Nasiriyah–Ur) & Muthanna (Samawah)', [
      ['iq_dqr_nas', 'Nasiriyah, Ur & Shatrah (Dhi Qar)', 31.0439, 46.2573, 'mulus', 'Nasiriyah|Ziggurat of Ur|Shatrah|Suq Al-Shuyukh|Al-Rifai|Al-Chibayish'],
      ['iq_dqr_samawah', 'Samawah, Rumaitha & Salman Desert (Muthanna)', 31.3320, 45.2944, 'tanah', 'Samawah|Al-Rumaitha|Al-Khidr|Al-Salman Desert Track|Nuqrat Al-Salman|Al-Warka (Uruk)']
    ]),
    iq_najaf: bangun(IQ_S, 'Al-Najaf & Al-Qadisiyyah (Jalur Barat Menuju Arar)', [
      ['iq_njf_kota', 'Najaf, Kufa & Al-Mishkhab', 31.9996, 44.3267, 'kota', 'Old City Najaf|Imam Ali Shrine|Masjid Al-Kufa|Al-Hira|Al-Mishkhab|Al-Manathera|Al-Shabaka (Desert Rd to Arar)'],
      ['iq_njf_diwaniyah', 'Al-Diwaniyah, Afak & Al-Hamzah', 31.9879, 44.9255, 'mulus', 'Al-Diwaniyah|Afak|Al-Shamiya|Al-Hamzah|Nippur Ruins|Sumer']
    ])
  };

  var IQ_M = 'Irak Tengah & Utara (Baghdad–Karbala–Erbil)';
  var IRAK_TENGAH = {
    iq_karbala: bangun(IQ_M, 'Karbala & Babil (Hillah–Babylon)', [
      ['iq_krb_kota', 'Karbala, Al-Hindiya & Ain Al-Tamr', 32.6160, 44.0249, 'kota', 'Karbala Center|Al-Hindiya|Al-Hurr|Ain Al-Tamr|Ukhaidir Fortress|Al-Razaza Lake'],
      ['iq_krb_babil', 'Hillah, Babylon & Musayyib', 32.4722, 44.4222, 'mulus', 'Hillah|Babylon Ancient Ruins|Al-Musayyib|Al-Mahawil|Al-Hashimiyah|Borsippa']
    ]),
    iq_baghdad: bangun(IQ_M, 'Baghdad (Ibu Kota Irak · Diyala Hub)', [
      ['iq_bgw_kota', 'Baghdad Karkh, Rusafa & Kadhimiya', 33.3152, 44.3661, 'kota', 'Al-Mansour|Karrada|Al-Rasheed Street|Al-Kadhimiya|Adhamiya (Abu Hanifa)|Jadriya|Taji|Al-Madaen|Abu Ghraib'],
      ['iq_bgw_diyala', 'Baqubah, Khalis & Khanaqin (↔ Khosravi Iran)', 33.7540, 44.6052, 'mulus', 'Baqubah|Al-Khalis|Muqdadiyah|Jalawla|Khanaqin|Al-Muntheriya Border (↔ Khosravi Iran)|Mandali']
    ]),
    iq_mosul: bangun(IQ_M, 'Nineveh (Mosul), Kirkuk & Erbil Kurdistan', [
      ['iq_ebl_kota', 'Erbil, Shaqlawa & Sulaymaniyah (Kurdistan)', 36.1911, 44.0092, 'perbukitan', 'Erbil Citadel|Ankawa|Shaqlawa|Rawandiz|Sulaymaniyah|Halabja|Duhok|Zakho (Ibrahim Khalil Gate)'],
      ['iq_ebl_mosul', 'Mosul, Kirkuk, Tikrit & Samarra (Highway 1/2)', 36.3400, 43.1300, 'mulus', 'Mosul Corniche|Nineveh Ruins|Tal Afar|Hatra|Kirkuk Citadel|Tikrit|Samarra (Malwiya)']
    ])
  };

  var IQ_W = 'Irak Barat (Al-Anbar · Gerbang Arab Saudi & Yordania)';
  var IRAK_BARAT = {
    iq_anbar: bangun(IQ_W, 'Al-Anbar (Ramadi–Arar Border–Trebil Yordania)', [
      ['iq_anb_ramadi', 'Fallujah, Ramadi & Hit (Highway 10)', 33.4271, 43.2954, 'mulus', 'Fallujah|Amiriyat Fallujah|Habbaniyah Lake|Ramadi|Hit|Al-Baghdadi|Haditha|Ana|Rawa'],
      ['iq_anb_arar', 'Nukhaib & Pos Jadidat Arar (Gerbang Arab Saudi)', 31.3667, 41.4414, 'tanah', 'Nukhaib Desert Oasis|Jadidat Arar Border Terminal (↔ Arar Arab Saudi)|Al-Habariyah|Al-Khasfah'],
      ['iq_anb_trebil', 'Ar-Rutbah & Pos Trebil (↔ Karamah Yordania)', 33.0383, 40.2849, 'tanah', 'Kilometer 160 Junction|Ar-Rutbah Town|Al-Walid|Trebil Border Crossing (↔ Al-Karamah Jordan)|Al-Qaim']
    ])
  };

  var PENDUDUK_IQ = {
    iq_basra: 3250000, iq_maysan: 2450000, iq_dhiqar: 3150000, iq_najaf: 2950000,
    iq_karbala: 3500000, iq_baghdad: 9600000, iq_mosul: 7400000, iq_anbar: 1960000
  };
  var IBADAH_IQ = {
    iq_njf_kota: ['Imam Ali Shrine Najaf', 'Great Mosque of Kufa'],
    iq_krb_kota: ['Imam Husayn Shrine Karbala', 'Al-Abbas Shrine'],
    iq_bgw_kota: ['Al-Kadhimiya Mosque', 'Abu Hanifa Mosque Adhamiya', 'Abdul Qadir Gilani Shrine'],
    iq_bsr_kota: ['Basra Great Mosque'],
    iq_ebl_mosul: ['Great Mosque of Samarra (Al-Malwiya)', 'Great Mosque of al-Nuri Mosul']
  };

  function daftarIq(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_IQ, { luarNegeri: true, negara: 'iq', penduduk: PENDUDUK_IQ }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftarIq('iq_selatan', 'Irak Selatan (Basra–Najaf–Dhi Qar)', IRAK_SELATAN);
  daftarIq('iq_tengah', 'Irak Tengah & Utara (Baghdad–Karbala–Erbil)', IRAK_TENGAH);
  daftarIq('iq_barat', 'Irak Barat (Al-Anbar–Arar–Rutba)', IRAK_BARAT);

  /* === TRANSIT TELUK: KUWAIT (Koridor Irak Safwan -> Arab Saudi Khafji/Hafr Al-Batin) === */
  var KW_DATA = {
    kw_kuwait: bangun('Kuwait (Koridor Teluk Irak–Saudi)', 'Negara Kuwait (Abdali–Kuwait City–Nuwaiseeb/Salmi)', [
      ['kw_kwi_kota', 'Kuwait City, Jahra & Abdali (↔ Safwan Irak)', 29.3759, 47.9774, 'kota', 'Kuwait Towers|Souq Al-Mubarakiya|Salmiya|Hawalli|Al-Jahra|Al-Abdali Border (↔ Safwan Irak)'],
      ['kw_kwi_selatan', 'Al-Ahmadi, Nuwaiseeb & Salmi (Gerbang Arab Saudi)', 28.5620, 48.3806, 'mulus', 'Al-Ahmadi|Fahaheel|Al-Wafra|Al-Nuwaiseeb Border (↔ Khafji Arab Saudi)|Al-Salmi Border (↔ Al-Raqi Arab Saudi)']
    ])
  };
  var AKW = ['kw_teluk', 'Kuwait (Koridor Teluk)', KW_DATA, null, { kw_kwi_kota: ['Grand Mosque of Kuwait'] }, { luarNegeri: true, negara: 'kw', penduduk: { kw_kuwait: 4850000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, AKW);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(AKW); }

  /* === TRANSIT SYAM: YORDANIA (Koridor Irak Trebil -> Arab Saudi Haditha/Tabuk) === */
  var JO_DATA = {
    jo_amman: bangun('Yordania (Koridor Irak–Syam–Saudi)', 'Yordania (Al-Karamah–Amman–Al-Omari–Aqaba)', [
      ['jo_amm_kota', 'Amman, Zarqa & Al-Azraq (↔ Trebil Irak)', 31.9454, 35.9284, 'perbukitan', 'Downtown Amman|Abdali Boulevard|Zarqa|Al-Azraq|Al-Karamah Border (↔ Trebil Irak)|Al-Omari Border (↔ Haditha Arab Saudi)'],
      ['jo_amm_selatan', 'Ma\'an, Petra, Mudawwara & Aqaba (↔ Tabuk Saudi)', 29.5321, 35.0063, 'gunung', 'Wadi Musa (Petra)|Ma\'an|Wadi Rum|Aqaba Red Sea|Al-Mudawwara Border (↔ Halat Ammar Arab Saudi)']
    ])
  };
  var AJO = ['jo_syam', 'Yordania (Koridor Levant–Saudi)', JO_DATA, null, { jo_amm_kota: ['King Abdullah I Mosque Amman'] }, { luarNegeri: true, negara: 'jo', penduduk: { jo_amman: 11500000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, AJO);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(AJO); }
})(typeof window !== 'undefined' ? window : this);
