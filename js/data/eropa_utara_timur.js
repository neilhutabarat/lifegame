/* eropa_utara_timur.js — Peta Wilayah Eropa Utara, Baltik & Eropa Timur (Eropa Tahap 4 — Melengkapi 100% Benua Eropa):
   Denmark (dk), Swedia (se), Norwegia (no), Finlandia (fi), Islandia (is),
   Lituania (lt), Latvia (lv), Estonia (ee), Ukraina (ua), Moldova (md), Belarus (by), Rusia (ru). */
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

  /* === 1. NORDIK (DENMARK, SWEDIA, NORWEGIA, FINLANDIA, ISLANDIA) === */
  var DK_DATA = {
    dk_kopenhagen: bangun('Denmark (Jutland–Zealand–Øresund)', 'Copenhagen, Odense, Aarhus & Padborg (↔ Jerman)', [
      ['dk_cph_kota', 'Copenhagen, Øresund Bridge (↔ Swedia), Odense & Aarhus', 55.6761, 12.5683, 'pesisir', 'Nyhavn Copenhagen|Tivoli|Øresund Bridge (↔ Malmö Swedia)|Odense|Aarhus|Aalborg|Hirtshals Port (Feri ↔ Norwegia/Islandia)|Padborg (↔ Jerman)']
    ])
  };
  var A_DK = ['dk_denmark', 'Denmark', DK_DATA, null, { dk_cph_kota: ['Nusrat Djahan Mosque', 'Hamad Bin Khalifa Civilisation Center'] }, { luarNegeri: true, negara: 'dk', penduduk: { dk_kopenhagen: 5950000 } }];

  var SE_DATA = {
    se_stockholm: bangun('Swedia (Malmö–Gothenburg–Stockholm–Lapland)', 'Stockholm, Malmö, Gothenburg, Uppsala & Haparanda', [
      ['se_sto_kota', 'Stockholm, Uppsala, Malmö & Gothenburg', 59.3293, 18.0686, 'kota', 'Gamla Stan Stockholm|Södermalm|Uppsala|Gothenburg Port|Malmö (Øresund ↔ Denmark)|Umeå|Kiruna|Haparanda (↔ Tornio Finlandia)']
    ])
  };
  var A_SE = ['se_swedia', 'Swedia', SE_DATA, null, { se_sto_kota: ['Stockholm Mosque (Södermalm)', 'Malmö Mosque'] }, { luarNegeri: true, negara: 'se', penduduk: { se_stockholm: 10550000 } }];

  var NO_DATA = {
    no_oslo: bangun('Norwegia (Oslo–Bergen–Tromsø–Nordkapp)', 'Oslo, Bergen, Stavanger, Trondheim & Tromsø', [
      ['no_osl_kota', 'Oslo, Bergen, Trondheim, Tromsø & Nordkapp', 59.9139, 10.7522, 'gunung', 'Karl Johans Gate Oslo|Oslo Opera|Svinesund (↔ Swedia)|Stavanger|Bergen Bryggen|Trondheim|Tromsø|Nordkapp (North Cape)']
    ])
  };
  var A_NO = ['no_norwegia', 'Norwegia', NO_DATA, null, { no_osl_kota: ['Central Jamaat-e Ahl-e Sunnat Oslo'] }, { luarNegeri: true, negara: 'no', penduduk: { no_oslo: 5520000 } }];

  var FI_DATA = {
    fi_helsinki: bangun('Finlandia (Helsinki–Turku–Rovaniemi)', 'Helsinki Port (↔ Tallinn), Tampere, Turku & Rovaniemi', [
      ['fi_hel_kota', 'Helsinki, Turku, Tampere & Rovaniemi Lapland', 60.1699, 24.9384, 'mulus', 'Senate Square Helsinki|Helsinki West Harbour (Feri ↔ Tallinn)|Turku|Tampere|Oulu|Rovaniemi (Santa Claus Village)|Tornio (↔ Swedia)']
    ])
  };
  var A_FI = ['fi_finlandia', 'Finlandia', FI_DATA, null, { fi_hel_kota: ['Islam-talo Helsinki'] }, { luarNegeri: true, negara: 'fi', penduduk: { fi_helsinki: 5600000 } }];

  var IS_DATA = {
    is_reykjavik: bangun('Islandia (Reykjavik–Ring Road–Seyðisfjörður)', 'Reykjavik, Keflavik, Vik, Akureyri & Seyðisfjörður', [
      ['is_rek_kota', 'Reykjavik, Akureyri & Seyðisfjörður Port (Feri ↔ Denmark)', 64.1466, -21.9426, 'gunung', 'Hallgrímskirkja Reykjavik|Blue Lagoon Keflavik|Golden Circle|Vík í Mýrdal|Akureyri|Seyðisfjörður Ferry (↔ Hirtshals Denmark)', 1]
    ])
  };
  var A_IS = ['is_islandia', 'Islandia', IS_DATA, null, { is_rek_kota: ['Mosque of Reykjavik'] }, { luarNegeri: true, negara: 'is', penduduk: { is_reykjavik: 390000 } }];

  /* === 2. BALTIK (LITUANIA, LATVIA, ESTONIA) === */
  var LT_DATA = {
    lt_vilnius: bangun('Lituania (Vilnius–Kaunas–Klaipėda)', 'Vilnius, Kaunas, Klaipėda & Suwałki (↔ Polandia)', [
      ['lt_vno_kota', 'Vilnius, Kaunas, Šiauliai & Klaipėda', 54.6872, 25.2797, 'mulus', 'Vilnius Old Town|Trakai Castle|Kaunas|Klaipėda Baltic Port|Kalvarija (↔ Polandia)|Medininkai (↔ Belarus)']
    ])
  };
  var A_LT = ['lt_lituania', 'Lituania', LT_DATA, null, { lt_vno_kota: ['Kaunas Mosque'] }, { luarNegeri: true, negara: 'lt', penduduk: { lt_vilnius: 2860000 } }];

  var LV_DATA = {
    lv_riga: bangun('Latvia (Riga–Jūrmala–Daugavpils)', 'Riga, Jūrmala, Liepāja & Daugavpils', [
      ['lv_rix_kota', 'Riga Old Town, Jūrmala, Liepāja & Daugavpils', 56.9496, 24.1052, 'pesisir', 'Riga Old Town|Jūrmala Beach|Sigulda|Liepāja Port|Daugavpils|Bauska (↔ Lituania)']
    ])
  };
  var A_LV = ['lv_latvia', 'Latvia', LV_DATA, null, { lv_rix_kota: ['Riga Islamic Cultural Centre'] }, { luarNegeri: true, negara: 'lv', penduduk: { lv_riga: 1880000 } }];

  var EE_DATA = {
    ee_tallinn: bangun('Estonia (Tallinn–Tartu–Narva)', 'Tallinn Port (Feri ↔ Helsinki), Tartu, Pärnu & Narva', [
      ['ee_tll_kota', 'Tallinn Old Town, Tartu, Pärnu & Narva (↔ Rusia)', 59.4370, 24.7536, 'pesisir', 'Tallinn Old Town|Port of Tallinn (Feri ↔ Helsinki)|Pärnu|Tartu|Narva Bridge (↔ Ivangorod/St. Petersburg Rusia)']
    ])
  };
  var A_EE = ['ee_estonia', 'Estonia', EE_DATA, null, { ee_tll_kota: ['Turath Islamic Cultural Center Tallinn'] }, { luarNegeri: true, negara: 'ee', penduduk: { ee_tallinn: 1360000 } }];

  /* === 3. EROPA TIMUR (UKRAINA, MOLDOVA, BELARUS, RUSIA) === */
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

  [A_DK, A_SE, A_NO, A_FI, A_IS, A_LT, A_LV, A_EE, A_UA, A_MD, A_BY, A_RU].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
