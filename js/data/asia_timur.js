/* asia_timur.js — Peta Wilayah Asia Timur (Tiongkok, Hong Kong, Makau, Taiwan, Korea Selatan, Jepang) rinci hingga Distrik/Prefektur & Desa/Kelurahan.
   Menghubungkan jalur darat dari Vietnam (Pingxiang/Dongxing), Laos (Mohan), Myanmar (Ruili), Pakistan (Khunjerab Pass), serta jalur RoRo/Feri Qingdao–Incheon & Busan–Hakata/Osaka & Xiamen–Keelung. */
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

  /* === HONG KONG (HK) & MAKAU (MO) === */
  var HK_DATA = {
    hk_hongkong: bangun('Hong Kong SAR', 'Hong Kong (Central–Kowloon–Lantau)', [
      ['hk_hkg_kota', 'Hong Kong Island, Kowloon & Shenzhen Bay', 22.3193, 114.1694, 'kota', 'Central|Causeway Bay|Tsim Sha Tsui|Mong Kok|Lantau (Tung Chung)|HZMB Port (↔ Makau/Zhuhai)|Lok Ma Chau (↔ Shenzhen)', 1]
    ])
  };
  var A_HK = ['hk_hongkong', 'Hong Kong', HK_DATA, null, { hk_hkg_kota: ['Kowloon Mosque', 'Jamia Mosque Central'] }, { luarNegeri: true, negara: 'hk', penduduk: { hk_hongkong: 7500000 } }];

  var MO_DATA = {
    mo_macau: bangun('Macau SAR', 'Makau (Peninsula–Taipa–Cotai)', [
      ['mo_mfm_kota', 'Macau Peninsula, Cotai Strip & Gongbei Gate', 22.1987, 113.5439, 'kota', 'Senado Square|Ruins of St. Paul|Taipa Village|Cotai Strip|Gongbei Border (↔ Zhuhai)|HZMB Macau Port (↔ Hong Kong)', 1]
    ])
  };
  var A_MO = ['mo_makau', 'Makau', MO_DATA, null, { mo_mfm_kota: ['Macau Mosque'] }, { luarNegeri: true, negara: 'mo', penduduk: { mo_macau: 685000 } }];

  [A_HK, A_MO].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
