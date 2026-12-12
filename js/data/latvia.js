/* latvia.js — Peta Wilayah Latvia 100% (5 Plānošanas reģioni resmi). */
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
  var P = 'Latvia (5 Plānošanas reģioni)';
  var DATA = {
    lv_riga: bangun(P, 'Rīgas reģions (Riga, Jūrmala, Ogre & Salaspils)', [
      ['lv_rix_kota', 'Riga, Jūrmala, Ogre, Tukums & Sigulda', 56.9496, 24.1052, 'kota', 'Riga Old Town UNESCO|Riga Passenger Port|Jūrmala Beach|Sigulda|Ogre|Tukums|Saulkrasti', 0]
    ]),
    lv_kurzeme: bangun(P, 'Kurzemes reģions (Liepāja, Ventspils & Kuldīga)', [
      ['lv_kur_kota', 'Liepāja, Ventspils, Kuldīga & Talsi', 56.5047, 21.0108, 'pesisir', 'Liepāja Port (Feri ↔ Travemünde)|Ventspils Port (Feri ↔ Nynäshamn Swedia)|Kuldīga UNESCO|Talsi|Saldus', 0]
    ]),
    lv_zemgale: bangun(P, 'Zemgales reģions (Jelgava, Bauska & Jēkabpils)', [
      ['lv_zem_kota', 'Jelgava, Bauska, Jēkabpils & Dobele', 56.6511, 23.7214, 'mulus', 'Jelgava Palace|Rundāle Palace Bauska (Via Baltica ↔ Lituania)|Jēkabpils|Dobele|Aizkraukle', 0]
    ]),
    lv_vidzeme: bangun(P, 'Vidzemes reģions (Valmiera, Cēsis & Valka)', [
      ['lv_vid_kota', 'Valmiera, Cēsis, Madona & Valka (↔ Estonia)', 57.5385, 25.4242, 'mulus', 'Valmiera|Cēsis Castle|Madona|Gulbene|Alūksne|Valka (↔ Valga Estonia)|Ainaži (Via Baltica ↔ Pärnu)', 0]
    ]),
    lv_latgale: bangun(P, 'Latgales reģions (Daugavpils, Rēzekne & Ludza)', [
      ['lv_lat_kota', 'Daugavpils, Rēzekne, Krāslava & Ludza', 55.8747, 26.5362, 'mulus', 'Daugavpils Fortress|Rēzekne|Krāslava|Ludza|Terehova (M9 ↔ Rusia)|Pāternieki (↔ Belarus)', 0]
    ])
  };
  var A_LV = ['lv_latvia', 'Latvia', DATA, null, { lv_rix_kota: ['Riga Islamic Cultural Centre'] }, { luarNegeri: true, negara: 'lv', penduduk: { lv_riga: 998000, lv_kurzeme: 238000, lv_zemgale: 227000, lv_vidzeme: 181000, lv_latgale: 248000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_LV);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_LV); }
})(typeof window !== 'undefined' ? window : this);
