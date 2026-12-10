/* asia_tengah.js — Peta Wilayah Asia Tengah & Jalur Sutra (Kazakhstan, Kirgizstan, Uzbekistan, Turkmenistan, Tajikistan, Afghanistan).
   Menghubungkan Xinjiang Tiongkok (Khorgos & Irkeshtam) & Pakistan (Torkham/Chaman) menuju Mashhad Iran — melengkapi 100% jaringan darat Benua Asia! */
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

  /* === 1. KAZAKHSTAN (KZ) === */
  var KZ_P = 'Kazakhstan (Almaty–Astana–Khorgos)';
  var KZ_DATA = {
    kz_almaty: bangun(KZ_P, 'Almaty, Khorgos (↔ Xinjiang) & Shymkent', [
      ['kz_ala_kota', 'Almaty, Khorgos Gate & Taraz', 43.2220, 76.8512, 'perbukitan', 'Medeu Almaty|Kok-Tobe|Zhibek Zholy|Khorgos ICBC Border (↔ Xinjiang Tiongkok)|Taldykorgan|Taraz|Shymkent|Turkistan']
    ]),
    kz_astana: bangun(KZ_P, 'Astana (Ibu Kota), Karaganda & Aktau', [
      ['kz_nqz_kota', 'Astana, Karaganda & Aktau (Laut Kaspia)', 51.1694, 71.4491, 'mulus', 'Baiterek Astana|Khan Shatyr|Nur-Astana Mosque|Karaganda|Aktobe|Atyrau|Aktau Caspian Port']
    ])
  };
  var A_KZ = ['kz_kazakhstan', 'Kazakhstan', KZ_DATA, null, { kz_nqz_kota: ['Hazrat Sultan Mosque Astana'], kz_ala_kota: ['Central Mosque Almaty'] }, { luarNegeri: true, negara: 'kz', penduduk: { kz_almaty: 9800000, kz_astana: 10200000 } }];

  /* === 2. KIRGIZSTAN (KG) === */
  var KG_P = 'Kirgizstan (Bishkek–Osh–Irkeshtam)';
  var KG_DATA = {
    kg_bishkek: bangun(KG_P, 'Bishkek, Issyk-Kul, Osh & Irkeshtam (↔ Kashgar)', [
      ['kg_fru_kota', 'Bishkek, Tokmok, Issyk-Kul & Osh', 42.8746, 74.5698, 'gunung', 'Ala-Too Square Bishkek|Osh Bazaar|Tokmok (Burana)|Cholpon-Ata (Issyk-Kul)|Naryn|Osh|Sary-Tash|Irkeshtam Pass (↔ Kashgar Tiongkok)']
    ])
  };
  var A_KG = ['kg_kirgizstan', 'Kirgizstan', KG_DATA, null, { kg_fru_kota: ['Imam Sarakhsi Central Mosque Bishkek'] }, { luarNegeri: true, negara: 'kg', penduduk: { kg_bishkek: 7100000 } }];

  /* === 3. UZBEKISTAN (UZ) === */
  var UZ_P = 'Uzbekistan (Tashkent–Samarkand–Bukhara–Khiva)';
  var UZ_DATA = {
    uz_tashkent: bangun(UZ_P, 'Tashkent, Fergana, Samarkand & Bukhara', [
      ['uz_tas_kota', 'Tashkent, Samarkand (Registan), Bukhara & Khiva', 41.2995, 69.2401, 'mulus', 'Chorsu Bazaar Tashkent|Hazrati Imam|Andijan (Fergana)|Samarkand Registan|Imam al-Bukhari Complex|Bukhara Poi Kalyan|Khiva Itchan Kala|Alat Border (↔ Turkmenistan)']
    ])
  };
  var A_UZ = ['uz_uzbekistan', 'Uzbekistan', UZ_DATA, null, { uz_tas_kota: ['Hazrati Imam Complex Tashkent', 'Bibi-Khanym Mosque Samarkand', 'Poi Kalyan Bukhara'] }, { luarNegeri: true, negara: 'uz', penduduk: { uz_tashkent: 36400000 } }];

  /* === 4. TURKMENISTAN (TM) === */
  var TM_P = 'Turkmenistan (Ashgabat–Mary–Sarakhs ↔ Iran)';
  var TM_DATA = {
    tm_ashgabat: bangun(TM_P, 'Ashgabat, Mary, Darvaza & Sarakhs (↔ Mashhad Iran)', [
      ['tm_asb_kota', 'Ashgabat, Mary, Turkmenabat & Sarakhs', 37.9601, 58.3261, 'tanah', 'Ashgabat White Marble|Nisa Ruins|Darvaza Gas Crater|Turkmenbashi Port|Mary (Merv)|Turkmenabat (Farap ↔ Bukhara)|Sarakhs Border (↔ Mashhad Iran)']
    ])
  };
  var A_TM = ['tm_turkmenistan', 'Turkmenistan', TM_DATA, null, { tm_asb_kota: ['Ertogrul Gazi Mosque Ashgabat', 'Turkmenbashi Ruhy Mosque'] }, { luarNegeri: true, negara: 'tm', penduduk: { tm_ashgabat: 6500000 } }];

  /* === 5. TAJIKISTAN (TJ) === */
  var TJ_P = 'Tajikistan (Dushanbe–Khujand–Pamir)';
  var TJ_DATA = {
    tj_dushanbe: bangun(TJ_P, 'Dushanbe, Khujand & Pamir Highway (Khorog)', [
      ['tj_dyu_kota', 'Dushanbe, Khujand & Khorog (Pamir M41)', 38.5598, 68.7870, 'gunung', 'Rudaki Park Dushanbe|Hisor Fortress|Khujand|Panjakent|Khorog|Murgab (Pamir Highway ↔ Osh Kirgizstan)']
    ])
  };
  var A_TJ = ['tj_tajikistan', 'Tajikistan', TJ_DATA, null, { tj_dyu_kota: ['Dushanbe Central Mosque'] }, { luarNegeri: true, negara: 'tj', penduduk: { tj_dushanbe: 10100000 } }];

  /* === 6. AFGHANISTAN (AF) === */
  var AF_P = 'Afghanistan (Kabul–Jalalabad–Kandahar–Herat)';
  var AF_DATA = {
    af_kabul: bangun(AF_P, 'Kabul, Torkham (↔ Peshawar), Kandahar & Herat (↔ Mashhad)', [
      ['af_kbl_kota', 'Kabul, Jalalabad (Torkham), Mazar-i-Sharif & Kandahar', 34.5553, 69.2075, 'gunung', 'Shahr-e Naw Kabul|Jalalabad|Torkham Border (↔ Peshawar Pakistan)|Mazar-i-Sharif (Blue Mosque)|Kandahar|Spin Boldak (↔ Chaman Pakistan)|Herat|Islam Qala (↔ Mashhad Iran)']
    ])
  };
  var A_AF = ['af_afghanistan', 'Afghanistan', AF_DATA, null, { af_kbl_kota: ['Pul-e Khishti Mosque Kabul', 'Blue Mosque Mazar-i-Sharif'] }, { luarNegeri: true, negara: 'af', penduduk: { af_kabul: 41100000 } }];

  [A_KZ, A_KG, A_UZ, A_TM, A_TJ, A_AF].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
