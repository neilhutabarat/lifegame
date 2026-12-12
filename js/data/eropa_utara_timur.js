/* eropa_utara_timur.js — Peta Wilayah Eropa Timur (Ukraina, Moldova, Belarus, Rusia). */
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

  /* === EROPA TIMUR (UKRAINA, MOLDOVA, BELARUS, RUSIA) === */
  var UA_DATA = {
    ua_kyiv: bangun('Ukraina (Kyiv–Lviv–Odesa–Kharkiv)', 'Kyiv, Lviv (↔ Polandia), Odesa & Kharkiv', [
      ['ua_iev_kota', 'Kyiv, Lviv, Odesa & Kharkiv', 50.4501, 30.5234, 'kota', 'Maidan Nezalezhnosti Kyiv|Khreshchatyk|Lviv Old Town|Krakovets (↔ Polandia)|Odesa Black Sea Port|Dnipro|Kharkiv']
    ])
  };
  var A_UA = ['ua_ukraina', 'Ukraina', UA_DATA, null, { ua_iev_kota: ['Ar-Rahma Mosque Kyiv'] }, { luarNegeri: true, negara: 'ua', penduduk: { ua_kyiv: 37000000 } }];

  var MD_DATA = {
    md_chisinau: bangun('Moldova (Chișinău–Bălți–Sculeni)', 'Chișinău, Orhei, Bălți & Sculeni (↔ Rumania)', [
      ['md_kiv_kota', 'Chișinău, Orheiul Vechi & Sculeni', 47.0105, 28.8638, 'mulus', 'Ștefan cel Mare Chișinău|Orheiul Vechi|Cricova|Bălți|Leușeni–Albița (↔ Rumania)|Palanca (↔ Odesa Ukraina)']
    ])
  };
  var A_MD = ['md_moldova', 'Moldova', MD_DATA, null, { md_kiv_kota: ['Islamic League Mosque Chișinău'] }, { luarNegeri: true, negara: 'md', penduduk: { md_chisinau: 2510000 } }];

  var BY_DATA = {
    by_minsk: bangun('Belarus (Minsk–Brest–Gomel)', 'Minsk, Brest (↔ Polandia), Grodno & Gomel', [
      ['by_msq_kota', 'Minsk, Brest Fortress & Gomel', 53.9006, 27.5590, 'mulus', 'Independence Square Minsk|Nesvizh Castle|Brest Fortress (↔ Terespol Polandia)|Grodno|Vitebsk|Gomel|Orsha (↔ Moskow Rusia)']
    ])
  };
  var A_BY = ['by_belarus', 'Belarus', BY_DATA, null, { by_msq_kota: ['Minsk Cathedral Mosque'] }, { luarNegeri: true, negara: 'by', penduduk: { by_minsk: 9200000 } }];

  var RU_P = 'Rusia (Moskow–St. Petersburg–Kaukasus–Siberia–Vladivostok)';
  var RU_DATA = {
    ru_moskow: bangun(RU_P, 'Rusia Eropa (Moskow–St. Petersburg–Kazan–Sochi)', [
      ['ru_mow_kota', 'Moskow, St. Petersburg, Kazan & Sochi (↔ Georgia/Azerbaijan)', 55.7558, 37.6173, 'kota', 'Red Square & Kremlin Moskow|Arbat|Nevsky Prospekt St. Petersburg|Kazan Kul Sharif|Nizhny Novgorod|Volgograd|Sochi|Vladikavkaz (↔ Georgia)|Derbent (↔ Azerbaijan)']
    ]),
    ru_siberia: bangun(RU_P, 'Trans-Siberia & Timur Jauh (Yekaterinburg–Irkutsk–Vladivostok)', [
      ['ru_ovb_kota', 'Yekaterinburg, Novosibirsk, Irkutsk Baikal & Vladivostok', 55.0084, 82.9357, 'mulus', 'Yekaterinburg|Omsk (↔ Astana Kazakhstan)|Novosibirsk|Krasnoyarsk|Irkutsk & Lake Baikal|Ulan-Ude (↔ Mongolia)|Khabarovsk|Vladivostok Pacific Port (↔ Tiongkok/Korut)']
    ])
  };
  var A_RU = ['ru_rusia', 'Rusia', RU_DATA, null, { ru_mow_kota: ['Moscow Cathedral Mosque', 'Saint Petersburg Mosque', 'Kul Sharif Mosque Kazan'] }, { luarNegeri: true, negara: 'ru', penduduk: { ru_moskow: 108000000, ru_siberia: 36000000 } }];

  [A_UA, A_MD, A_BY, A_RU].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
