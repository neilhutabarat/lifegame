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

  /* === OMAN (OM) === */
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

  [A_OM, A_YE].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
