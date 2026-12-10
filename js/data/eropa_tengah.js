/* eropa_tengah.js — Peta Wilayah Eropa Tengah & Selatan (Eropa Tahap 2):
   Hungaria (hu), Austria (at), Ceko (cz), Slovakia (sk), Polandia (pl), Jerman (de),
   Swiss (ch), Liechtenstein (li), Italia (it), Vatikan (va), San Marino (sm), Malta (mt). */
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

  /* === 1. HUNGARIA (HU) === */
  var HU_DATA = {
    hu_budapest: bangun('Hungaria (Budapest–Szeged–Győr)', 'Budapest, Szeged, Debrecen & Győr', [
      ['hu_bud_kota', 'Budapest (Buda–Pest), Győr & Debrecen', 47.4979, 19.0402, 'kota', 'Buda Castle|Parliament Pest|Hősök Tere|Győr|Debrecen|Szeged|Röszke Border (↔ Horgoš Serbia)|Nagylak (↔ Rumania)']
    ])
  };
  var A_HU = ['hu_hungaria', 'Hungaria', HU_DATA, null, { hu_bud_kota: ['Gül Baba Tomb Budapest'] }, { luarNegeri: true, negara: 'hu', penduduk: { hu_budapest: 9600000 } }];

  /* === 2. AUSTRIA (AT) === */
  var AT_DATA = {
    at_wina: bangun('Austria (Vienna–Graz–Salzburg–Innsbruck)', 'Vienna, Graz, Linz, Salzburg & Innsbruck', [
      ['at_vie_kota', 'Vienna (Wina), Graz & Linz', 48.2082, 16.3738, 'kota', 'Stephansplatz Vienna|Schönbrunn|Prater|Graz|Spielfeld (↔ Slovenia)|Linz|Salzburg'],
      ['at_vie_innsbruck', 'Salzburg, Innsbruck & Brenner Pass (↔ Italia)', 47.2692, 11.4041, 'gunung', 'Salzburg Old Town|Hallstatt|Innsbruck Golden Roof|Brenner Pass (↔ Bolzano Italia)|Feldkirch (↔ Liechtenstein)']
    ])
  };
  var A_AT = ['at_austria', 'Austria', AT_DATA, null, { at_vie_kota: ['Islamic Centre Vienna (Floridsdorf)'] }, { luarNegeri: true, negara: 'at', penduduk: { at_wina: 9100000 } }];

  /* === 3. CEKO (CZ) & SLOVAKIA (SK) === */
  var CZ_DATA = {
    cz_praha: bangun('Republik Ceko (Praha–Brno–Plzeň)', 'Praha, Brno, Ostrava & Plzeň', [
      ['cz_prg_kota', 'Praha Old Town, Brno, Plzeň & Ostrava', 50.0755, 14.4378, 'kota', 'Charles Bridge Praha|Old Town Square|Prague Castle|Brno|Plzeň|Karlovy Vary|Ostrava']
    ])
  };
  var A_CZ = ['cz_ceko', 'Ceko', CZ_DATA, null, { cz_prg_kota: ['Islamic Center Prague'] }, { luarNegeri: true, negara: 'cz', penduduk: { cz_praha: 10850000 } }];

  var SK_DATA = {
    sk_bratislava: bangun('Slovakia (Bratislava–Košice–Tatras)', 'Bratislava, Žilina & Košice', [
      ['sk_bts_kota', 'Bratislava, Žilina, Poprad & Košice', 48.1486, 17.1077, 'gunung', 'Bratislava Castle|Devín|Trnava|Žilina|High Tatras (Poprad)|Košice']
    ])
  };
  var A_SK = ['sk_slovakia', 'Slovakia', SK_DATA, null, { sk_bts_kota: ['Cordoba Islamic Center Bratislava'] }, { luarNegeri: true, negara: 'sk', penduduk: { sk_bratislava: 5420000 } }];

  /* === 4. POLANDIA (PL) === */
  var PL_DATA = {
    pl_warsawa: bangun('Polandia (Warsawa–Kraków–Gdańsk)', 'Warsawa, Kraków, Wrocław, Poznań & Gdańsk', [
      ['pl_waw_kota', 'Warsawa, Kraków, Wrocław & Gdańsk Baltik', 52.2297, 21.0122, 'kota', 'Old Town Warsaw|Palace of Culture|Kraków Wawel|Wieliczka|Wrocław|Poznań|Gdańsk Baltic Port|Łódź']
    ])
  };
  var A_PL = ['pl_polandia', 'Polandia', PL_DATA, null, { pl_waw_kota: ['Warsaw Mosque (Wilanów)', 'Gdańsk Mosque'] }, { luarNegeri: true, negara: 'pl', penduduk: { pl_warsawa: 36750000 } }];

  /* === 5. JERMAN (DE) === */
  var DE_P = 'Jerman (Autobahn · Berlin–Hamburg–Frankfurt–Munich)';
  var DE_DATA = {
    de_berlin: bangun(DE_P, 'Jerman Utara & Timur (Berlin–Hamburg–Dresden)', [
      ['de_ber_kota', 'Berlin, Potsdam, Dresden & Leipzig', 52.5200, 13.4050, 'kota', 'Brandenburg Gate|Alexanderplatz|Kreuzberg|Potsdam|Leipzig|Dresden Zwinger|Frankfurt (Oder)'],
      ['de_ber_hamburg', 'Hamburg, Bremen & Hanover', 53.5511, 9.9937, 'kota', 'Speicherstadt Hamburg|Port of Hamburg|Bremen|Hanover|Lübeck|Kiel']
    ]),
    de_munich: bangun(DE_P, 'Jerman Barat & Selatan (Frankfurt–Cologne–Munich)', [
      ['de_muc_kota', 'Munich, Stuttgart & Nuremberg (Bavaria)', 48.1351, 11.5820, 'kota', 'Marienplatz Munich|Allianz Arena|Neuschwanstein|Nuremberg|Stuttgart Mercedes/Porsche|Ulm'],
      ['de_muc_frankfurt', 'Frankfurt, Cologne, Düsseldorf & Aachen', 50.1109, 8.6821, 'kota', 'Römerberg Frankfurt|Mainhatten|Cologne Cathedral|Düsseldorf|Dortmund|Aachen (↔ Belanda/Belgia)']
    ])
  };
  var A_DE = ['de_jerman', 'Jerman', DE_DATA, null, { de_ber_kota: ['Şehitlik Mosque Berlin', 'Khadija Mosque'], de_muc_frankfurt: ['Cologne Central Mosque'] }, { luarNegeri: true, negara: 'de', penduduk: { de_berlin: 35000000, de_munich: 49400000 } }];

  /* === 6. SWISS (CH) & LIECHTENSTEIN (LI) === */
  var CH_DATA = {
    ch_zurich: bangun('Swiss (Zürich–Bern–Geneva–Lugano)', 'Zürich, Basel, Bern, Geneva & Lugano', [
      ['ch_zrh_kota', 'Zürich, Basel, Bern, Geneva & Gotthard Pass', 47.3769, 8.5417, 'gunung', 'Bahnhofstrasse Zürich|Basel|Bern Old City|Lucerne|Interlaken (Jungfrau)|Geneva Jet d\'Eau|Lausanne|Lugano (Gotthard ↔ Italia)']
    ])
  };
  var A_CH = ['ch_swiss', 'Swiss', CH_DATA, null, { ch_zrh_kota: ['Mahmood Mosque Zürich', 'Geneva Mosque'] }, { luarNegeri: true, negara: 'ch', penduduk: { ch_zurich: 8900000 } }];

  var LI_DATA = {
    li_vaduz: bangun('Liechtenstein (Vaduz–Schaan)', 'Vaduz, Schaan & Malbun', [
      ['li_vad_kota', 'Vaduz Castle, Schaan & Balzers', 47.1410, 9.5209, 'gunung', 'Vaduz Castle|Städtle Vaduz|Schaan|Triesen|Balzers|Malbun']
    ])
  };
  var A_LI = ['li_liechtenstein', 'Liechtenstein', LI_DATA, null, {}, { luarNegeri: true, negara: 'li', penduduk: { li_vaduz: 40000 } }];

  /* === 7. ITALIA (IT), VATIKAN (VA), SAN MARINO (SM), MALTA (MT) === */
  var IT_P = 'Italia (Milano–Venezia–Roma–Napoli–Sisilia)';
  var IT_DATA = {
    it_milano: bangun(IT_P, 'Italia Utara (Milano–Turin–Venice–Trieste)', [
      ['it_mil_kota', 'Milano, Turin, Bologna & Venice', 45.4642, 9.1900, 'kota', 'Duomo di Milano|Navigli|Turin|Genoa Port|Verona|Piazza San Marco Venice|Trieste (↔ Slovenia)|Bologna|Rimini']
    ]),
    it_roma: bangun(IT_P, 'Italia Tengah & Selatan (Roma–Florence–Naples–Sisilia)', [
      ['it_rom_kota', 'Roma, Florence, Pisa & Naples', 41.9028, 12.4964, 'kota', 'Colosseum Roma|Fontana di Trevi|Florence Duomo|Pisa|Naples|Amalfi|Bari Port (Feri ↔ Albania/Yunani)|Ancona'],
      ['it_rom_sisilia', 'Palermo, Catania & Pozzallo (Feri ↔ Malta)', 38.1157, 13.3615, 'pesisir', 'Palermo|Catania|Mount Etna|Taormina|Syracuse|Pozzallo Port (Feri ↔ Valletta Malta)|Messina', 1]
    ])
  };
  var A_IT = ['it_italia', 'Italia', IT_DATA, null, { it_rom_kota: ['Mosque of Rome (Grande Moschea di Roma)'], it_mil_kota: ['Moschea di Segrate Milano'] }, { luarNegeri: true, negara: 'it', penduduk: { it_milano: 27800000, it_roma: 31100000 } }];

  var VA_DATA = {
    va_vatikan: bangun('Kota Vatikan', 'St. Peter\'s Square & Vatican Museums', [
      ['va_vat_kota', 'Lapangan Santo Petrus & Basilika', 41.9029, 12.4534, 'kota', 'St. Peter\'s Basilica|St. Peter\'s Square|Sistine Chapel|Vatican Museums']
    ])
  };
  var A_VA = ['va_vatikan', 'Vatikan', VA_DATA, null, { va_vat_kota: ['St. Peter\'s Basilica'] }, { luarNegeri: true, negara: 'va', penduduk: { va_vatikan: 800 } }];

  var SM_DATA = {
    sm_sanmarino: bangun('Republik San Marino', 'Kota San Marino & Gunung Titano', [
      ['sm_sai_kota', 'San Marino Historic Centre & Borgo Maggiore', 43.9424, 12.4578, 'gunung', 'Guaita Fortress|Mount Titano|Piazza della Libertà|Borgo Maggiore|Serravalle']
    ])
  };
  var A_SM = ['sm_sanmarino', 'San Marino', SM_DATA, null, {}, { luarNegeri: true, negara: 'sm', penduduk: { sm_sanmarino: 34000 } }];

  var MT_DATA = {
    mt_valletta: bangun('Malta (Valletta–Mdina–Gozo)', 'Valletta, Sliema, Mdina & Gozo', [
      ['mt_mla_kota', 'Valletta Grand Harbour, Sliema, Mdina & Gozo', 35.8989, 14.5146, 'pesisir', 'Valletta Grand Harbour (Feri ↔ Sisilia)|St. Julian\'s|Sliema|Mdina|Marsaxlokk|Gozo Island', 1]
    ])
  };
  var A_MT = ['mt_malta', 'Malta', MT_DATA, null, { mt_mla_kota: ['Mariam Al-Batool Mosque Paola'] }, { luarNegeri: true, negara: 'mt', penduduk: { mt_valletta: 540000 } }];

  [A_HU, A_AT, A_CZ, A_SK, A_PL, A_DE, A_CH, A_LI, A_IT, A_VA, A_SM, A_MT].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
