/* prancis.js — Peta Wilayah Republik Prancis (France Métropolitaine) LENGKAP 13/13 Region Administratif.
   Menghubungkan Belgia, Luksemburg, Jerman, Swiss, Italia, Monako, Andorra, Spanyol, serta Terowongan Channel Calais ↔ Dover Inggris. Zona waktu CET (UTC+1). */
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

  var FU = 'Prancis Utara, Barat & Paris (6 Region)';
  var FR_UTARA = {
    fr_paris: bangun(FU, 'Île-de-France (Ibu Kota Paris, Versailles & Disneyland)', [
      ['fr_par_kota', 'Paris Eiffel, Champs-Élysées, La Défense & Versailles', 48.8566, 2.3522, 'kota', 'Eiffel Tower|Champs-Élysées|Louvre|Grande Mosquée de Paris|Versailles']
    ]),
    fr_hautsdefrance: bangun(FU, 'Hauts-de-France (Lille, Amiens & Pelabuhan Calais Eurotunnel ↔ Inggris)', [
      ['fr_hdf_kota', 'Lille Grand-Place, Amiens & Calais Eurotunnel', 50.6292, 3.0573, 'tol', 'Lille Grand-Place|Calais Eurotunnel (↔ Dover UK)|Dunkirk|Amiens']
    ]),
    fr_normandie: bangun(FU, 'Normandy (Mont-Saint-Michel UNESCO, Rouen & Pantai D-Day)', [
      ['fr_nor_kota', 'Rouen, Le Havre Port, Caen & Mont-Saint-Michel', 49.4432, 1.0999, 'pesisir', 'Mont-Saint-Michel (UNESCO)|Rouen Cathedral|Le Havre Port|Omaha Beach']
    ]),
    fr_bretagne: bangun(FU, 'Brittany / Bretagne (Rennes, Saint-Malo & Brest)', [
      ['fr_bre_kota', 'Rennes, Saint-Malo Walled City & Brest', 48.1173, -1.6778, 'pesisir', 'Saint-Malo|Rennes|Brest Port|Quimper']
    ]),
    fr_paysdelaloire: bangun(FU, 'Pays de la Loire (Nantes, Le Mans 24h & Angers)', [
      ['fr_pdl_kota', 'Nantes, Angers & Sirkuit Le Mans', 47.2184, -1.5536, 'tol', 'Nantes Machines de l\'Île|Le Mans Circuit|Angers Castle']
    ]),
    fr_centreval: bangun(FU, 'Centre-Val de Loire (Orléans, Tours & Kastil Chambord UNESCO)', [
      ['fr_cvl_kota', 'Orléans, Tours & Château de Chambord', 47.9029, 1.9093, 'tol', 'Château de Chambord (UNESCO)|Chenonceau|Orléans|Tours']
    ])
  };

  var FT = 'Prancis Timur & Pegunungan Alpen–Rhône (4 Region)';
  var FR_TIMUR = {
    fr_grandest: bangun(FT, 'Grand Est (Strasbourg Parlemen Eropa, Reims, Colmar & Metz ↔ Jerman/Luksemburg)', [
      ['fr_ges_kota', 'Strasbourg, Colmar, Metz & Reims Champagne', 48.5734, 7.7521, 'kota', 'Strasbourg Petite France (UNESCO)|Colmar|Reims Cathedral|Metz (↔ Luksemburg)']
    ]),
    fr_bourgogne: bangun(FT, 'Bourgogne-Franche-Comté (Dijon, Besançon & Mulhouse/Basel)', [
      ['fr_bfc_kota', 'Dijon Mustard Capital, Beaune & Besançon', 47.3220, 5.0415, 'tol', 'Dijon Ducal Palace|Beaune Hospices|Besançon Citadel (UNESCO)']
    ]),
    fr_auvergne: bangun(FT, 'Auvergne-Rhône-Alpes (Lyon, Chamonix Mont Blanc & Annecy ↔ Swiss/Italia)', [
      ['fr_ara_kota', 'Lyon Bellecour, Annecy, Grenoble & Chamonix Mont Blanc', 45.7640, 4.8357, 'gunung', 'Lyon Old Town (UNESCO)|Annecy Venice of Alps|Chamonix Mont Blanc (↔ Italia)|Geneva Border']
    ]),
    fr_nouvelle: bangun(FT, 'Nouvelle-Aquitaine (Bordeaux, Biarritz & Hendaye ↔ San Sebastián Spanyol)', [
      ['fr_naq_kota', 'Bordeaux, La Rochelle, Biarritz & Hendaye', 44.8378, -0.5792, 'pesisir', 'Bordeaux Place de la Bourse|Dune du Pilat|Biarritz|Hendaye (↔ Spanyol)']
    ])
  };

  var FS = 'Prancis Selatan: Mediterania, Pirenia & Korsika (3 Region)';
  var FR_SELATAN = {
    fr_occitanie: bangun(FS, 'Occitanie (Toulouse Airbus, Carcassonne UNESCO & Perpignan ↔ Andorra/Spanyol)', [
      ['fr_occ_kota', 'Toulouse, Montpellier, Carcassonne & Perpignan', 43.6047, 1.4442, 'kota', 'Toulouse Capitole|Carcassonne Citadel (UNESCO)|Montpellier|Le Perthus (↔ Spanyol)']
    ]),
    fr_marseille: bangun(FS, 'Provence-Alpes-Côte d\'Azur (Marseille, Nice, Cannes & Menton ↔ Monako/Italia)', [
      ['fr_mrs_kota', 'Marseille Vieux-Port, Nice, Cannes & Avignon', 43.2965, 5.3698, 'pesisir', 'Vieux-Port Marseille|Mosquée de Marseille|Nice Promenade|Cannes|Avignon (UNESCO)']
    ]),
    fr_korsika: bangun(FS, 'Corsica / Corse (Ajaccio, Bastia & Tebing Bonifacio)', [
      ['fr_cor_kota', 'Ajaccio, Bastia Port & Bonifacio', 41.9192, 8.7386, 'pesisir', 'Ajaccio|Bonifacio Cliffs|Bastia Port (↔ Marseille/Livorno)', 1]
    ])
  };

  var PENDUDUK_FR = {
    fr_paris: 12420000, fr_auvergne: 8230000, fr_nouvelle: 6150000, fr_occitanie: 6150000,
    fr_hautsdefrance: 5990000, fr_grandest: 5560000, fr_marseille: 5210000, fr_paysdelaloire: 3920000,
    fr_bretagne: 3450000, fr_normandie: 3320000, fr_bourgogne: 2790000, fr_centreval: 2570000, fr_korsika: 355000
  };
  var IBADAH_FR = {
    fr_par_kota: ['Grande Mosquée de Paris', 'Notre-Dame de Paris'],
    fr_mrs_kota: ['Mosquée de Marseille', 'Notre-Dame de la Garde']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_FR, { luarNegeri: true, negara: 'fr', penduduk: PENDUDUK_FR }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('fr_utara', 'Prancis Utara, Barat & Paris (6 Region)', FR_UTARA);
  daftar('fr_timur', 'Prancis Timur, Alpen & Atlantik (4 Region)', FR_TIMUR);
  daftar('fr_selatan', 'Prancis Selatan, Pirenia & Korsika (3 Region)', FR_SELATAN);
})(typeof window !== 'undefined' ? window : this);
