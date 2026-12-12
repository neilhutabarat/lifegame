/* lituania.js — Peta Wilayah Lituania 100% (10 Apskritys / Counties resmi). */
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
  var P = 'Lituania (10 Apskritys)';
  var DATA = {
    lt_vilnius: bangun(P, 'Vilniaus apskritis (Vilnius, Trakai & Medininkai)', [
      ['lt_vno_kota', 'Vilnius, Trakai, Elektrėnai & Medininkai', 54.6872, 25.2797, 'kota', 'Vilnius Old Town UNESCO|Gediminas Tower|Trakai Island Castle|Šalčininkai|Medininkai (↔ Minsk Belarus)', 0]
    ]),
    lt_kaunas: bangun(P, 'Kauno apskritis (Kaunas, Kėdainiai & Jonava)', [
      ['lt_kau_kota', 'Kaunas, Jonava, Kėdainiai & Raseiniai', 54.8985, 23.9036, 'kota', 'Kaunas Old Town|Kaunas Castle|Jonava|Kėdainiai|Prienai', 0]
    ]),
    lt_klaipeda: bangun(P, 'Klaipėdos apskritis (Klaipėda Port & Palanga)', [
      ['lt_klp_kota', 'Klaipėda, Palanga, Kretinga & Neringa', 55.7033, 21.1443, 'pesisir', 'Klaipėda Baltic Port (Feri ↔ Karlshamn/Kiel)|Curonian Spit UNESCO|Palanga|Šilutė', 0]
    ]),
    lt_siauliai: bangun(P, 'Šiaulių apskritis (Šiauliai & Hill of Crosses)', [
      ['lt_sia_kota', 'Šiauliai, Radviliškis, Joniškis & Kelmė', 55.9349, 23.3137, 'mulus', 'Šiauliai|Hill of Crosses|Radviliškis|Joniškis (↔ Jelgava Latvia)', 0]
    ]),
    lt_panevezys: bangun(P, 'Panevėžio apskritis (Panevėžys & Biržai)', [
      ['lt_pan_kota', 'Panevėžys, Biržai, Rokiškis & Pasvalys', 55.7348, 24.3575, 'mulus', 'Panevėžys|Pasvalys (Via Baltica E67 ↔ Bauska Latvia)|Biržai|Rokiškis', 0]
    ]),
    lt_alytus: bangun(P, 'Alytaus apskritis (Alytus & Druskininkai)', [
      ['lt_aly_kota', 'Alytus, Druskininkai & Varėna', 54.3963, 24.0459, 'mulus', 'Alytus|Druskininkai Spa|Varėna|Lazdijai (↔ Polandia)', 0]
    ]),
    lt_marijampole: bangun(P, 'Marijampolės apskritis (Marijampolė & Kalvarija)', [
      ['lt_mar_kota', 'Marijampolė, Vilkaviškis & Kalvarija', 54.5599, 23.3541, 'tol', 'Marijampolė|Vilkaviškis|Kalvarija (Via Baltica ↔ Suwałki Polandia)', 0]
    ]),
    lt_taurage: bangun(P, 'Tauragės apskritis (Tauragė & Jurbarkas)', [
      ['lt_tau_kota', 'Tauragė, Jurbarkas & Šilalė', 55.2504, 22.2910, 'mulus', 'Tauragė|Jurbarkas|Šilalė|Pagėgiai', 0]
    ]),
    lt_telsiai: bangun(P, 'Telšių apskritis (Telšiai & Mažeikiai)', [
      ['lt_tel_kota', 'Telšiai, Mažeikiai & Plungė', 55.9814, 22.2472, 'mulus', 'Telšiai|Mažeikiai|Plungė|Žemaitija National Park', 0]
    ]),
    lt_utena: bangun(P, 'Utenos apskritis (Utena, Visaginas & Zarasai)', [
      ['lt_ute_kota', 'Utena, Visaginas, Anykščiai & Zarasai', 55.4976, 25.5992, 'mulus', 'Utena|Anykščiai|Visaginas|Zarasai (A6 ↔ Daugavpils Latvia)', 0]
    ])
  };
  var A_LT = ['lt_lituania', 'Lituania', DATA, null, { lt_kau_kota: ['Kaunas Mosque'] }, { luarNegeri: true, negara: 'lt', penduduk: { lt_vilnius: 851000, lt_kaunas: 580000, lt_klaipeda: 336000, lt_siauliai: 265000, lt_panevezys: 213000, lt_alytus: 136000, lt_marijampole: 136000, lt_taurage: 91000, lt_telsiai: 132000, lt_utena: 126000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_LT);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_LT); }
})(typeof window !== 'undefined' ? window : this);
