/* turkmenistan.js — Peta Wilayah Turkmenistan LENGKAP 6 Wilayah Tingkat Satu (Ashgabat + 5 Welayat: Ahal, Balkan, Dashoguz, Lebap, Mary).
   Menghubungkan Uzbekistan (Farap ↔ Bukhara, Dashoguz ↔ Khiva), Iran (Sarakhs/Bajgiran ↔ Mashhad), dan Afghanistan (Serhetabat ↔ Herat). Zona waktu TMT (UTC+5). */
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

  var TM_P = 'Turkmenistan (6 Wilayah · Marmer Putih & Jalur Sutra)';
  var TM_DATA = {
    tm_ashgabat: bangun(TM_P, 'Kota Ashgabat (Ibu Kota Marmer Putih)', [
      ['tm_asb_kota', 'Ashgabat White Marble, Nisa & Ertogrul Gazi', 37.9601, 58.3261, 'kota', 'Ashgabat Independence Monument|Nisa Ruins (UNESCO)|Ertogrul Gazi Mosque|Turkmenbashi Ruhy Mosque|Russian Bazaar']
    ]),
    tm_ahal: bangun(TM_P, 'Welayat Ahal (Anau–Darvaza–Sarakhs ↔ Mashhad Iran)', [
      ['tm_ahl_kota', 'Anau, Darvaza Gas Crater & Pos Bajgiran/Sarakhs', 37.8833, 58.5167, 'tanah', 'Anau|Darvaza Gas Crater (Door to Hell)|Tejen|Bajgiran Border (↔ Mashhad Iran)|Sarakhs Border (↔ Iran)']
    ]),
    tm_balkan: bangun(TM_P, 'Welayat Balkan (Pelabuhan Turkmenbashi Laut Kaspia)', [
      ['tm_blk_kota', 'Turkmenbashi Port, Awaza & Balkanabat', 40.0222, 52.9552, 'pesisir', 'Turkmenbashi International Port (Laut Kaspia)|Awaza Resort|Balkanabat|Yangykala Canyon']
    ]),
    tm_dashoguz: bangun(TM_P, 'Welayat Dashoguz (Kunya-Urgench ↔ Khiva Uzbekistan)', [
      ['tm_dsg_kota', 'Dashoguz & Kunya-Urgench (UNESCO)', 41.8363, 59.9666, 'tanah', 'Kunya-Urgench (UNESCO)|Dashoguz|Shavat Border (↔ Urgench/Khiva Uzbekistan)']
    ]),
    tm_lebap: bangun(TM_P, 'Welayat Lebap (Turkmenabat–Farap ↔ Bukhara Uzbekistan)', [
      ['tm_lbp_kota', 'Turkmenabat, Amul & Pos Farap (↔ Bukhara)', 39.0733, 63.5786, 'mulus', 'Turkmenabat|Amu Darya Bridge|Farap Border (↔ Alat/Bukhara Uzbekistan)|Koytendag']
    ]),
    tm_mary: bangun(TM_P, 'Welayat Mary (Merv UNESCO & Serhetabat ↔ Herat)', [
      ['tm_mry_kota', 'Mary, Ancient Merv & Serhetabat (↔ Herat)', 37.5938, 61.8303, 'tanah', 'Ancient Merv (UNESCO)|Mary|Bayramaly|Serhetabat Border (↔ Torghundi/Herat Afghanistan)']
    ])
  };

  var PENDUDUK_TM = { tm_ashgabat: 1030000, tm_ahal: 890000, tm_balkan: 530000, tm_dashoguz: 1550000, tm_lebap: 1450000, tm_mary: 1610000 };
  var IBADAH_TM = { tm_asb_kota: ['Ertogrul Gazi Mosque Ashgabat', 'Turkmenbashi Ruhy Mosque'] };
  var A_TM = ['tm_turkmenistan', 'Turkmenistan (6 Wilayah)', TM_DATA, null, IBADAH_TM, { luarNegeri: true, negara: 'tm', penduduk: PENDUDUK_TM }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_TM);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_TM); }
})(typeof window !== 'undefined' ? window : this);
