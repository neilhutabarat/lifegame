/* yordania.js — Peta Wilayah Kerajaan Yordania LENGKAP 12 Kegubernuran (Amman, Zarqa, Balqa, Madaba, Irbid, Mafraq, Jerash, Ajloun, Karak, Tafilah, Ma'an, Aqaba).
   Menghubungkan Irak (Al-Karamah ↔ Trebil), Suriah (Jaber ↔ Nasib), Palestina (Allenby ↔ Jericho), dan Arab Saudi (Al-Omari ↔ Haditha, Mudawwara ↔ Tabuk). Zona waktu EET (UTC+3). */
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

  var JO_UTARA = 'Yordania Utara (Irbid–Mafraq–Jerash–Ajloun)';
  var DATA_UTARA = {
    jo_irbid: bangun(JO_UTARA, 'Kegubernuran Irbid (Umm Qais)', [
      ['jo_irb_kota', 'Irbid City, Yarmouk & Umm Qais', 32.5568, 35.8469, 'bukit', 'Irbid Downtown|Umm Qais (Gadara)|Pella|Al-Ramtha']
    ]),
    jo_mafraq: bangun(JO_UTARA, 'Kegubernuran Mafraq (Pos Jaber ↔ Suriah & Karamah ↔ Irak)', [
      ['jo_mfq_kota', 'Mafraq, Pos Jaber & Pos Al-Karamah (Ruwaished)', 32.3417, 36.2020, 'tanah', 'Mafraq|Jaber Border (↔ Nasib Suriah)|Ruwaished|Al-Karamah Border (↔ Trebil Al-Anbar Irak)|Safawi']
    ]),
    jo_jerash: bangun(JO_UTARA, 'Kegubernuran Jerash (Kota Romawi Kuno)', [
      ['jo_jrs_kota', 'Jerash Oval Plaza & Kuil Artemis', 32.2747, 35.8911, 'bukit', 'Jerash Archaeological Site|Hadrian\'s Arch|Dibeen Forest']
    ]),
    jo_ajloun: bangun(JO_UTARA, 'Kegubernuran Ajloun (Kastil Al-Rabad)', [
      ['jo_ajl_kota', 'Ajloun Castle & Hutan Ek', 32.3326, 35.7517, 'gunung', 'Ajloun Castle (Qal\'at ar-Rabad)|Ajloun Forest Reserve|Anjara']
    ])
  };

  var JO_TENGAH = 'Yordania Tengah (Amman–Zarqa–Balqa–Madaba)';
  var DATA_TENGAH = {
    jo_amman: bangun(JO_TENGAH, 'Kegubernuran Amman (Ibu Kota & Pos Al-Omari ↔ Saudi)', [
      ['jo_amm_kota', 'Downtown Amman, Abdali & Pos Al-Omari', 31.9454, 35.9284, 'bukit', 'Downtown Amman (Citadel & Roman Theatre)|Abdali Boulevard|King Abdullah I Mosque|Sahab|Al-Omari Border (↔ Al-Haditha Saudi)']
    ]),
    jo_zarqa: bangun(JO_TENGAH, 'Kegubernuran Zarqa (Al-Azraq & Qasr Amra)', [
      ['jo_zrq_kota', 'Zarqa, Al-Azraq Oasis & Qasr Amra UNESCO', 32.0728, 36.0880, 'tanah', 'Zarqa City|Al-Azraq Wetland & Castle|Qasr Amra (UNESCO)|Hashemite University']
    ]),
    jo_balqa: bangun(JO_TENGAH, 'Kegubernuran Al-Balqa (As-Salt & Jembatan Allenby ↔ Palestina)', [
      ['jo_blq_kota', 'As-Salt UNESCO, Fuheis & King Hussein Bridge', 32.0392, 35.7272, 'bukit', 'As-Salt Historic Town (UNESCO)|King Hussein / Allenby Bridge (↔ Jericho Palestina)|South Shuna']
    ]),
    jo_madaba: bangun(JO_TENGAH, 'Kegubernuran Madaba (Gunung Nebo & Laut Mati)', [
      ['jo_mdb_kota', 'Madaba, Mount Nebo & Dead Sea Resort', 31.7160, 35.7939, 'bukit', 'Madaba Mosaic Map|Mount Nebo|Dead Sea Sweimeh|Ma\'in Hot Springs']
    ])
  };

  var JO_SELATAN = 'Yordania Selatan (Karak–Tafilah–Petra/Ma\'an–Aqaba)';
  var DATA_SELATAN = {
    jo_karak: bangun(JO_SELATAN, 'Kegubernuran Al-Karak (Kastil Karak & Mu\'tah)', [
      ['jo_krk_kota', 'Karak Castle & Medan Perang Mu\'tah', 31.1853, 35.7048, 'gunung', 'Karak Crusader Castle|Al-Mazar / Mu\'tah Shrine|Ghor Al-Safi']
    ]),
    jo_tafilah: bangun(JO_SELATAN, 'Kegubernuran At-Tafilah (Dana Biosphere)', [
      ['jo_tfl_kota', 'At-Tafilah & Cagar Alam Dana', 30.8375, 35.6044, 'gunung', 'At-Tafilah|Dana Biosphere Reserve|Shobak']
    ]),
    jo_maan: bangun(JO_SELATAN, 'Kegubernuran Ma\'an (Petra & Pos Mudawwara ↔ Tabuk Saudi)', [
      ['jo_man_kota', 'Wadi Musa (Petra), Ma\'an & Pos Al-Mudawwara', 30.1927, 35.7342, 'gunung', 'Petra Treasury (Al-Khazneh)|Wadi Musa|Ma\'an|Al-Mudawwara Border (↔ Halat Ammar Tabuk Saudi)']
    ]),
    jo_aqaba: bangun(JO_SELATAN, 'Kegubernuran Aqaba (Pelabuhan Laut Merah & Wadi Rum)', [
      ['jo_aqj_kota', 'Aqaba Port, Tala Bay & Gurun Wadi Rum', 29.5321, 35.0063, 'pesisir', 'Aqaba Red Sea Port|Sharif Hussein bin Ali Mosque|Wadi Rum (UNESCO)|Tala Bay|Durra Border (↔ Haql Saudi)']
    ])
  };

  var PENDUDUK_JO = {
    jo_irbid: 2120000, jo_mafraq: 655000, jo_jerash: 280000, jo_ajloun: 210000,
    jo_amman: 4820000, jo_zarqa: 1640000, jo_balqa: 585000, jo_madaba: 225000,
    jo_karak: 375000, jo_tafilah: 115000, jo_maan: 190000, jo_aqaba: 225000
  };
  var IBADAH_JO = {
    jo_amm_kota: ['King Abdullah I Mosque Amman', 'Al-Husseini Mosque Downtown', 'King Hussein Bin Talal Mosque'],
    jo_aqj_kota: ['Sharif Hussein bin Ali Mosque Aqaba'],
    jo_krk_kota: ['Makam Syuhada Mu\'tah (Ja\'far bin Abi Thalib)']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_JO, { luarNegeri: true, negara: 'jo', penduduk: PENDUDUK_JO }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('jo_utara', 'Yordania Utara (Irbid–Mafraq–Jerash–Ajloun)', DATA_UTARA);
  daftar('jo_tengah', 'Yordania Tengah (Amman–Zarqa–Balqa–Madaba)', DATA_TENGAH);
  daftar('jo_selatan', 'Yordania Selatan (Karak–Petra/Ma\'an–Aqaba)', DATA_SELATAN);
})(typeof window !== 'undefined' ? window : this);
