/* prancis.js — Peta Wilayah Republik Prancis (France Métropolitaine) LENGKAP 13/13 Region hingga level departemen/distrik & kota/komune (Commune).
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
    fr_paris: bangun(FU, 'Île-de-France (Ibu Kota Paris & 8 Departemen)', [
      ['fr_par_kota', 'Paris Pusat (Rive Droite & Rive Gauche)', 48.8566, 2.3522, 'kota', 'Eiffel Tower|Champs-Élysées|Louvre|Le Marais|Quartier Latin|Grande Mosquée de Paris|Saint-Germain|Opéra'],
      ['fr_par_nord', 'Montmartre, Saint-Denis & Roissy CDG', 48.9362, 2.3574, 'kota', 'Montmartre|Pigalle|Belleville|Saint-Denis Stade de France|Aubervilliers|Bobigny|Roissy CDG Airport|Argenteuil'],
      ['fr_par_ouest', 'La Défense, Boulogne & Versailles (Yvelines)', 48.8049, 2.1204, 'kota', 'La Défense|Neuilly-sur-Seine|Boulogne-Billancourt|Versailles Palace|Saint-Germain-en-Laye|Rambouillet|Poissy'],
      ['fr_par_est', 'Marne-la-Vallée, Créteil & Fontainebleau', 48.8674, 2.7836, 'tol', 'Disneyland Paris Chessy|Créteil|Vincennes|Fontainebleau|Meaux|Melun|Provins (UNESCO)|Orly Airport|Évry']
    ]),
    fr_hautsdefrance: bangun(FU, 'Hauts-de-France (Lille, Calais Eurotunnel & Picardie)', [
      ['fr_hdf_kota', 'Lille Métropole & Flanders Prancis', 50.6292, 3.0573, 'kota', 'Lille Grand-Place|Roubaix|Tourcoing|Villeneuve-d\'Ascq|Valenciennes|Douai|Cambrai|Maubeuge'],
      ['fr_hdf_calais', 'Calais, Dunkirk & Côte d\'Opale', 50.9513, 1.8587, 'pesisir', 'Calais Eurotunnel (↔ Dover UK)|Dunkirk|Boulogne-sur-Mer|Le Touquet|Saint-Omer|Arras|Lens|Béthune'],
      ['fr_hdf_amiens', 'Amiens, Beauvais & Compiègne (Picardie)', 49.8941, 2.2958, 'mulus', 'Amiens Cathedral (UNESCO)|Abbeville|Baie de Somme|Beauvais|Compiègne|Chantilly|Saint-Quentin|Laon']
    ]),
    fr_normandie: bangun(FU, 'Normandy / Normandie (Rouen, Le Havre, Caen & Mont-Saint-Michel)', [
      ['fr_nor_kota', 'Rouen, Le Havre & Seine-Maritime', 49.4432, 1.0999, 'pesisir', 'Rouen Cathedral|Le Havre Port (UNESCO)|Étretat Cliffs|Dieppe|Fécamp|Honfleur|Évreux|Giverny'],
      ['fr_nor_caen', 'Caen, Bayeux & Pantai D-Day (Calvados)', 49.1829, -0.3707, 'pesisir', 'Caen|Bayeux|Omaha Beach|Arromanches|Deauville|Trouville|Lisieux|Falaise|Alençon'],
      ['fr_nor_manche', 'Mont-Saint-Michel & Cherbourg (Manche)', 48.6361, -1.5115, 'pesisir', 'Mont-Saint-Michel (UNESCO)|Cherbourg Port|Granville|Avranches|Saint-Lô|Coutances|Barfleur']
    ]),
    fr_bretagne: bangun(FU, 'Brittany / Bretagne (Rennes, Saint-Malo, Brest & Quimper)', [
      ['fr_bre_kota', 'Rennes & Saint-Malo (Ille-et-Vilaine)', 48.1173, -1.6778, 'pesisir', 'Rennes|Saint-Malo Walled City|Dinard|Cancale|Fougères|Vitré|Dinan|Saint-Brieuc'],
      ['fr_bre_brest', 'Brest, Quimper & Finistère', 48.3904, -4.4861, 'pesisir', 'Brest Port|Quimper|Concarneau|Douarnenez|Pointe du Raz|Morlaix|Roscoff (↔ Plymouth/Cork)|Ouessant'],
      ['fr_bre_morbihan', 'Vannes, Lorient & Carnac (Morbihan)', 47.6582, -2.7608, 'pesisir', 'Vannes|Lorient|Carnac Megaliths|Quiberon|Auray|Belle-Île-en-Mer|Pontivy|Lannion']
    ]),
    fr_paysdelaloire: bangun(FU, 'Pays de la Loire (Nantes, Le Mans, Angers & Vendée)', [
      ['fr_pdl_kota', 'Nantes & Saint-Nazaire (Loire-Atlantique)', 47.2184, -1.5536, 'kota', 'Nantes Machines de l\'Île|Rezé|Saint-Nazaire|La Baule|Guérande|Pornic|Clisson'],
      ['fr_pdl_angers', 'Angers, Le Mans & Laval', 47.4784, -0.5632, 'tol', 'Angers Castle|Saumur|Cholet|Le Mans 24h Circuit|Laval|Mayenne|La Flèche'],
      ['fr_pdl_vendee', 'La Roche-sur-Yon & Les Sables-d\'Olonne', 46.6705, -1.4264, 'pesisir', 'La Roche-sur-Yon|Les Sables-d\'Olonne|Puy du Fou|Île de Noirmoutier|Île d\'Yeu|Fontenay-le-Comte']
    ]),
    fr_centreval: bangun(FU, 'Centre-Val de Loire (Orléans, Tours, Blois & Kastil Loire)', [
      ['fr_cvl_kota', 'Orléans, Chartres & Bourges', 47.9029, 1.9093, 'tol', 'Orléans|Chartres Cathedral (UNESCO)|Dreux|Montargis|Bourges|Vierzon|Châteauroux'],
      ['fr_cvl_tours', 'Tours, Blois & Lembah Kastil Loire', 47.3941, 0.6848, 'mulus', 'Tours|Amboise|Château de Chenonceau|Blois|Château de Chambord (UNESCO)|Chinon|Loches|Azay-le-Rideau']
    ])
  };

  var FT = 'Prancis Timur & Pegunungan Alpen–Rhône (4 Region)';
  var FR_TIMUR = {
    fr_grandest: bangun(FT, 'Grand Est (Strasbourg, Colmar, Metz, Nancy & Reims)', [
      ['fr_ges_kota', 'Strasbourg & Alsace (Bas-Rhin & Haut-Rhin)', 48.5734, 7.7521, 'kota', 'Strasbourg Petite France (UNESCO)|Kehl Border (↔ Jerman)|Colmar|Mulhouse|Riquewihr|Eguisheim|Obernai|Haguenau'],
      ['fr_ges_lorraine', 'Metz, Nancy & Vosges (Lorraine)', 49.1193, 6.1757, 'tol', 'Metz|Thionville (↔ Luksemburg)|Nancy Place Stanislas (UNESCO)|Épinal|Verdun|Forbach|Gérardmer'],
      ['fr_ges_champagne', 'Reims, Troyes & Ardennes (Champagne)', 49.2583, 4.0317, 'mulus', 'Reims Cathedral (UNESCO)|Épernay|Troyes|Châlons-en-Champagne|Charleville-Mézières|Sedan|Chaumont']
    ]),
    fr_bourgogne: bangun(FT, 'Bourgogne-Franche-Comté (Dijon, Beaune, Besançon & Jura)', [
      ['fr_bfc_kota', 'Dijon, Beaune & Auxerre (Bourgogne)', 47.3220, 5.0415, 'tol', 'Dijon Ducal Palace|Beaune Hospices|Chalon-sur-Saône|Mâcon|Auxerre|Chablis|Nevers|Vézelay (UNESCO)'],
      ['fr_bfc_besancon', 'Besançon, Belfort & Jura (Franche-Comté)', 47.2378, 6.0241, 'bukit', 'Besançon Citadel (UNESCO)|Belfort|Montbéliard|Dole|Lons-le-Saunier|Pontarlier (↔ Swiss)|Vesoul']
    ]),
    fr_auvergne: bangun(FT, 'Auvergne-Rhône-Alpes (Lyon, Chamonix Mont Blanc, Annecy & Clermont)', [
      ['fr_ara_kota', 'Lyon & Saint-Étienne (Rhône)', 45.7640, 4.8357, 'kota', 'Lyon Vieux-Lyon (UNESCO)|Bellecour|Villeurbanne|Vienne|Villefranche-sur-Saône|Saint-Étienne|Roanne'],
      ['fr_ara_alpes', 'Annecy, Chamonix & Chambéry (Savoie)', 45.8992, 6.1294, 'gunung', 'Annecy|Chamonix Mont Blanc (↔ Italia)|Megève|Évian-les-Bains|Annemasse (↔ Jenewa Swiss)|Chambéry|Aix-les-Bains|Albertville|Val d\'Isère'],
      ['fr_ara_grenoble', 'Grenoble, Valence & Drôme-Ardèche', 45.1885, 5.7245, 'gunung', 'Grenoble|Alpe d\'Huez|Voiron|Valence|Montélimar|Bourg-en-Bresse|Privas|Vallon-Pont-d\'Arc'],
      ['fr_ara_auvergne', 'Clermont-Ferrand, Vichy & Puy-en-Velay', 45.7772, 3.0870, 'gunung', 'Clermont-Ferrand|Puy de Dôme|Vichy|Moulins|Le Puy-en-Velay|Aurillac|Montluçon']
    ]),
    fr_nouvelle: bangun(FT, 'Nouvelle-Aquitaine (Bordeaux, Biarritz, La Rochelle & Limoges)', [
      ['fr_naq_kota', 'Bordeaux, Arcachon & Gironde', 44.8378, -0.5792, 'kota', 'Bordeaux Place de la Bourse|Mérignac|Saint-Émilion (UNESCO)|Arcachon|Dune du Pilat|Pauillac|Libourne'],
      ['fr_naq_basque', 'Biarritz, Bayonne, Pau & Landes (Pays Basque)', 43.4832, -1.5586, 'pesisir', 'Biarritz|Bayonne|Saint-Jean-de-Luz|Hendaye (↔ San Sebastián Spanyol)|Pau|Dax|Mont-de-Marsan|Hossegor'],
      ['fr_naq_charente', 'La Rochelle, Poitiers & Cognac', 46.1603, -1.1511, 'pesisir', 'La Rochelle|Île de Ré|Rochefort|Poitiers Futuroscope|Niort|Angoulême|Cognac|Saintes'],
      ['fr_naq_limoges', 'Limoges, Périgueux & Sarlat (Dordogne)', 45.8336, 1.2611, 'bukit', 'Limoges|Brive-la-Gaillarde|Périgueux|Sarlat-la-Canéda|Bergerac|Lascaux|Agen|Guéret']
    ])
  };

  var FS = 'Prancis Selatan: Mediterania, Pirenia & Korsika (3 Region)';
  var FR_SELATAN = {
    fr_occitanie: bangun(FS, 'Occitanie (Toulouse, Montpellier, Carcassonne & Pirenia)', [
      ['fr_occ_kota', 'Toulouse, Albi & Lourdes (Midi-Pyrénées)', 43.6047, 1.4442, 'kota', 'Toulouse Capitole|Blagnac Airbus|Albi (UNESCO)|Montauban|Tarbes|Lourdes|Foix (↔ Andorra)|Rodez|Cahors|Auch'],
      ['fr_occ_montpellier', 'Montpellier, Nîmes & Sète (Languedoc)', 43.6108, 3.8767, 'pesisir', 'Montpellier|Nîmes Arènes|Pont du Gard (UNESCO)|Sète|Béziers|Agde|Aigues-Mortes|Mende'],
      ['fr_occ_perpignan', 'Carcassonne, Narbonne & Perpignan (Roussillon)', 43.2130, 2.3491, 'pesisir', 'Carcassonne Citadel (UNESCO)|Narbonne|Perpignan|Collioure|Argelès-sur-Mer|Le Perthus (↔ Spanyol)']
    ]),
    fr_marseille: bangun(FS, 'Provence-Alpes-Côte d\'Azur (Marseille, Nice, Cannes & Avignon)', [
      ['fr_mrs_kota', 'Marseille, Aix-en-Provence & Toulon', 43.2965, 5.3698, 'pesisir', 'Vieux-Port Marseille|Mosquée de Marseille|Cassis Calanques|Aix-en-Provence|Aubagne|Toulon|Hyères|Saint-Tropez|Fréjus'],
      ['fr_mrs_nice', 'Nice, Cannes & Antibes (Côte d\'Azur)', 43.7102, 7.2620, 'pesisir', 'Nice Promenade des Anglais|Cannes|Antibes|Grasse|Menton (↔ Monako/Italia)|Cagnes-sur-Mer|Èze|Villefranche-sur-Mer'],
      ['fr_mrs_avignon', 'Avignon, Arles & Haute-Provence', 43.9493, 4.8055, 'bukit', 'Avignon Palais des Papes (UNESCO)|Arles|Orange|Gordes Luberon|Manosque|Digne-les-Bains|Gap|Briançon']
    ]),
    fr_korsika: bangun(FS, 'Corsica / Corse (Ajaccio, Bastia, Calvi & Bonifacio)', [
      ['fr_cor_kota', 'Ajaccio, Porto-Vecchio & Bonifacio (Corse-du-Sud)', 41.9192, 8.7386, 'pesisir', 'Ajaccio|Bonifacio Cliffs|Porto-Vecchio|Propriano|Sartène|Cargèse|Piana Calanques', 1],
      ['fr_cor_bastia', 'Bastia, Calvi & Corte (Haute-Corse)', 42.6973, 9.4509, 'gunung', 'Bastia Port (↔ Marseille/Livorno)|Calvi|L\'Île-Rousse|Saint-Florent|Corte|Cap Corse|Aléria', 1]
    ])
  };

  var PENDUDUK_FR = {
    fr_paris: 12420000, fr_auvergne: 8230000, fr_nouvelle: 6150000, fr_occitanie: 6150000,
    fr_hautsdefrance: 5990000, fr_grandest: 5560000, fr_marseille: 5210000, fr_paysdelaloire: 3920000,
    fr_bretagne: 3450000, fr_normandie: 3320000, fr_bourgogne: 2790000, fr_centreval: 2570000, fr_korsika: 355000
  };
  var IBADAH_FR = {
    fr_par_kota: ['Grande Mosquée de Paris', 'Notre-Dame de Paris'],
    fr_par_est: ['Grande Mosquée de Créteil', 'Cathédrale d\'Évry'],
    fr_ara_kota: ['Grande Mosquée de Lyon', 'Basilique Notre-Dame de Fourvière'],
    fr_ges_kota: ['Grande Mosquée de Strasbourg', 'Cathédrale de Strasbourg'],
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
