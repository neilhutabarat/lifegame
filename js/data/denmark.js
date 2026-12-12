/* denmark.js — Peta Wilayah Denmark 100% (5 Regioner resmi). */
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
  var P = 'Denmark (5 Regioner)';
  var DATA = {
    dk_kopenhagen: bangun(P, 'Region Hovedstaden (Copenhagen, Helsingør & Bornholm)', [
      ['dk_cph_kota', 'Copenhagen, Frederiksberg, Helsingør & Bornholm', 55.6761, 12.5683, 'kota', 'Nyhavn Copenhagen|Tivoli Gardens|Øresund Bridge (↔ Malmö Swedia)|Frederiksberg|Helsingør (Kronborg ↔ Helsingborg)|Hillerød|Rønne (Bornholm)', 0]
    ]),
    dk_sjaelland: bangun(P, 'Region Sjælland (Roskilde, Køge, Næstved & Rødby)', [
      ['dk_sjl_kota', 'Roskilde, Køge, Ringsted & Rødbyhavn', 55.6415, 12.0803, 'mulus', 'Roskilde Cathedral|Køge|Ringsted|Slagelse|Næstved|Nykøbing Falster|Rødbyhavn (Feri ↔ Puttgarden Jerman)', 0]
    ]),
    dk_syddanmark: bangun(P, 'Region Syddanmark (Odense, Esbjerg, Kolding & Padborg)', [
      ['dk_syd_kota', 'Odense, Esbjerg, Kolding, Sønderborg & Padborg', 55.4038, 10.4024, 'mulus', 'Odense (H.C. Andersen)|Storebælt Bridge|Esbjerg Port|Kolding|Vejle|Sønderborg|Padborg (E45 ↔ Flensburg Jerman)', 0]
    ]),
    dk_midtjylland: bangun(P, 'Region Midtjylland (Aarhus, Randers, Silkeborg & Herning)', [
      ['dk_mid_kota', 'Aarhus, Randers, Horsens, Silkeborg & Viborg', 56.1629, 10.2039, 'kota', 'Aarhus Docklands|ARoS Aarhus|Randers|Horsens|Silkeborg|Herning|Viborg|Holstebro', 0]
    ]),
    dk_nordjylland: bangun(P, 'Region Nordjylland (Aalborg, Hirtshals, Frederikshavn & Skagen)', [
      ['dk_nor_kota', 'Aalborg, Hjørring, Hirtshals & Skagen', 57.0488, 9.9217, 'pesisir', 'Aalborg Limfjord|Hjørring|Frederikshavn (Feri ↔ Gothenburg/Oslo)|Hirtshals Port (Feri ↔ Norwegia/Islandia)|Skagen (Grenen)', 0]
    ])
  };
  var A_DK = ['dk_denmark', 'Denmark', DATA, null, { dk_cph_kota: ['Nusrat Djahan Mosque', 'Hamad Bin Khalifa Civilisation Center'] }, { luarNegeri: true, negara: 'dk', penduduk: { dk_kopenhagen: 1910000, dk_sjaelland: 850000, dk_syddanmark: 1240000, dk_midtjylland: 1365000, dk_nordjylland: 595000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_DK);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_DK); }
})(typeof window !== 'undefined' ? window : this);
