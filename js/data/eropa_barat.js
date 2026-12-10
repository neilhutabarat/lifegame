/* eropa_barat.js — Peta Wilayah Eropa Barat & Kepulauan Inggris (Eropa Tahap 3):
   Belanda (nl), Belgia (be), Luksemburg (lu), Prancis (fr), Monako (mc),
   Andorra (ad), Spanyol (es), Portugal (pt), Britania Raya (gb), Irlandia (ie). */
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

  /* === 1. BENELUX (BELANDA, BELGIA, LUKSEMBURG) === */
  var NL_DATA = {
    nl_amsterdam: bangun('Belanda (Randstad–Rotterdam–Eindhoven)', 'Amsterdam, Rotterdam, Den Haag, Utrecht & Venlo', [
      ['nl_ams_kota', 'Amsterdam, Schiphol, Utrecht & Rotterdam Port', 52.3676, 4.9041, 'kota', 'Dam Square Amsterdam|Sloterdijk|Schiphol|Rotterdam Europoort (Feri ↔ Hull UK)|Den Haag (The Hague)|Utrecht|Eindhoven|Venlo (↔ Jerman)|Maastricht']
    ])
  };
  var A_NL = ['nl_belanda', 'Belanda', NL_DATA, null, { nl_ams_kota: ['Blauwe Moskee Amsterdam', 'Essalam Mosque Rotterdam'] }, { luarNegeri: true, negara: 'nl', penduduk: { nl_amsterdam: 17900000 } }];

  var BE_DATA = {
    be_brussel: bangun('Belgia (Brussels–Antwerp–Bruges)', 'Brussels, Antwerp, Ghent, Bruges & Liège', [
      ['be_bru_kota', 'Brussels, Antwerp, Bruges & Liège', 50.8503, 4.3517, 'kota', 'Grand Place Brussels|Atomium|Antwerp Port|Ghent|Bruges|Liège|Namur']
    ])
  };
  var A_BE = ['be_belgia', 'Belgia', BE_DATA, null, { be_bru_kota: ['Great Mosque of Brussels'] }, { luarNegeri: true, negara: 'be', penduduk: { be_brussel: 11750000 } }];

  var LU_DATA = {
    lu_luksemburg: bangun('Luksemburg', 'Luxembourg City, Esch & Vianden', [
      ['lu_lux_kota', 'Luxembourg City, Kirchberg & Esch-sur-Alzette', 49.6116, 6.1319, 'kota', 'Grund Luxembourg|Kirchberg|Esch-sur-Alzette|Ettelbruck|Vianden']
    ])
  };
  var A_LU = ['lu_luksemburg', 'Luksemburg', LU_DATA, null, { lu_lux_kota: ['Centre Culturel Islamique Luxembourg'] }, { luarNegeri: true, negara: 'lu', penduduk: { lu_luksemburg: 660000 } }];

  /* === 2. PRANCIS (FR), MONAKO (MC), ANDORRA (AD) === */
  var FR_P = 'Prancis (Paris–Calais–Lyon–Marseille)';
  var FR_DATA = {
    fr_paris: bangun(FR_P, 'Prancis Utara & Tengah (Paris–Calais–Strasbourg–Lyon)', [
      ['fr_par_kota', 'Paris, Versailles, Lille & Calais (Eurotunnel ↔ Inggris)', 48.8566, 2.3522, 'kota', 'Champs-Élysées Paris|Eiffel Tower|La Défense|Versailles|Lille|Calais Port / Eurotunnel (↔ Dover UK)|Strasbourg (↔ Jerman)|Lyon']
    ]),
    fr_marseille: bangun(FR_P, 'Prancis Selatan & Pesisir (Marseille–Nice–Bordeaux–Toulouse)', [
      ['fr_mrs_kota', 'Marseille, Nice, Toulouse, Bordeaux & Korsika', 43.2965, 5.3698, 'pesisir', 'Vieux-Port Marseille|Nice Promenade des Anglais|Cannes|Toulouse|Bordeaux|Montpellier|Perpignan (↔ Spanyol)|Ajaccio Corsica']
    ])
  };
  var A_FR = ['fr_prancis', 'Prancis', FR_DATA, null, { fr_par_kota: ['Grande Mosquée de Paris'], fr_mrs_kota: ['Mosquée de Marseille'] }, { luarNegeri: true, negara: 'fr', penduduk: { fr_paris: 42500000, fr_marseille: 25600000 } }];

  var MC_DATA = {
    mc_monako: bangun('Kepangeranan Monako', 'Monte Carlo, La Condamine & Fontvieille', [
      ['mc_mcm_kota', 'Monte Carlo Casino, Port Hercule & Fontvieille', 43.7384, 7.4246, 'kota', 'Monte Carlo|Port Hercule (F1 Circuit)|Monaco-Ville|Fontvieille|Larvotto']
    ])
  };
  var A_MC = ['mc_monako', 'Monako', MC_DATA, null, {}, { luarNegeri: true, negara: 'mc', penduduk: { mc_monako: 39000 } }];

  var AD_DATA = {
    ad_andorra: bangun('Andorra (Pegunungan Pirenia)', 'Andorra la Vella, Escaldes & Pas de la Casa', [
      ['ad_and_kota', 'Andorra la Vella, Pas de la Casa (↔ Prancis) & La Seu (↔ Spanyol)', 42.5063, 1.5218, 'gunung', 'Andorra la Vella|Escaldes-Engordany|Pas de la Casa (↔ Prancis)|Sant Julià de Lòria (↔ Spanyol)|Soldeu']
    ])
  };
  var A_AD = ['ad_andorra', 'Andorra', AD_DATA, null, {}, { luarNegeri: true, negara: 'ad', penduduk: { ad_andorra: 80000 } }];

  /* === 3. SPANYOL (ES) & PORTUGAL (PT) === */
  var ES_P = 'Spanyol (Madrid–Barcelona–Andalusia)';
  var ES_DATA = {
    es_madrid: bangun(ES_P, 'Spanyol Tengah & Utara (Madrid–Barcelona–Valencia–Bilbao)', [
      ['es_mad_kota', 'Madrid, Barcelona, Valencia, Zaragoza & Bilbao', 40.4168, -3.7038, 'kota', 'Puerta del Sol Madrid|Bernabéu|La Rambla Barcelona|Sagrada Família|Valencia|Zaragoza|Bilbao|San Sebastián (↔ Prancis)']
    ]),
    es_sevilla: bangun(ES_P, 'Andalusia & Kepulauan Balearic (Sevilla–Granada–Malaga)', [
      ['es_svq_kota', 'Sevilla, Córdoba, Granada, Málaga & Palma', 37.3891, -5.9845, 'pesisir', 'Sevilla Alcázar|Mezquita de Córdoba|Alhambra Granada|Málaga|Marbella|Algeciras Port (↔ Afrika/Maroko)|Palma de Mallorca']
    ])
  };
  var A_ES = ['es_spanyol', 'Spanyol', ES_DATA, null, { es_mad_kota: ['Islamic Cultural Center Madrid (M-30)'], es_svq_kota: ['Great Mosque of Granada', 'Mezquita-Catedral Córdoba'] }, { luarNegeri: true, negara: 'es', penduduk: { es_madrid: 33500000, es_sevilla: 14800000 } }];

  var PT_DATA = {
    pt_lisbon: bangun('Portugal (Lisbon–Porto–Faro)', 'Lisbon, Sintra, Coimbra, Porto & Faro', [
      ['pt_lis_kota', 'Lisbon, Porto, Coimbra & Algarve Faro', 38.7223, -9.1393, 'pesisir', 'Baixa Chiado Lisbon|Belém|Sintra|Coimbra|Porto Ribeira|Faro Algarve|Badajoz–Elvas (↔ Spanyol)']
    ])
  };
  var A_PT = ['pt_portugal', 'Portugal', PT_DATA, null, { pt_lis_kota: ['Central Mosque of Lisbon'] }, { luarNegeri: true, negara: 'pt', penduduk: { pt_lisbon: 10500000 } }];

  /* === 4. BRITANIA RAYA (GB) & IRLANDIA (IE) === */
  var GB_P = 'Britania Raya (Inggris–Skotlandia–Wales–Irlandia Utara)';
  var GB_DATA = {
    gb_london: bangun(GB_P, 'Inggris & Wales (London–Dover–Birmingham–Manchester)', [
      ['gb_lon_kota', 'London, Dover (Eurotunnel ↔ Calais), Birmingham & Manchester', 51.5072, -0.1276, 'kota', 'Westminster London|Oxford Street|Canary Wharf|Dover Port / Folkestone Eurotunnel (↔ Calais Prancis)|Oxford|Birmingham|Manchester|Liverpool Port|Cardiff', 1]
    ]),
    gb_edinburgh: bangun(GB_P, 'Skotlandia & Irlandia Utara (Edinburgh–Glasgow–Belfast)', [
      ['gb_edi_kota', 'Edinburgh, Glasgow, Aberdeen & Belfast (Feri ↔ Irlandia)', 55.9533, -3.1883, 'gunung', 'Royal Mile Edinburgh|Glasgow|Inverness|Aberdeen|Cairnryan Port|Belfast Titanic Quarter (↔ Dublin Irlandia)', 1]
    ])
  };
  var A_GB = ['gb_inggris', 'Britania Raya', GB_DATA, null, { gb_lon_kota: ['East London Mosque', 'London Central Mosque (Regent\'s Park)'], gb_edi_kota: ['Edinburgh Central Mosque'] }, { luarNegeri: true, negara: 'gb', penduduk: { gb_london: 59000000, gb_edinburgh: 8700000 } }];

  var IE_DATA = {
    ie_dublin: bangun('Republik Irlandia (Dublin–Cork–Galway)', 'Dublin, Cork, Limerick & Galway', [
      ['ie_dub_kota', 'Dublin Port (↔ UK), Cork, Limerick & Galway', 53.3498, -6.2603, 'pesisir', 'Temple Bar Dublin|Dublin Port (Feri ↔ Holyhead/Liverpool UK)|Cork|Galway|Limerick|Belfast Highway', 1]
    ])
  };
  var A_IE = ['ie_irlandia', 'Irlandia', IE_DATA, null, { ie_dub_kota: ['Islamic Cultural Centre of Ireland Dublin'] }, { luarNegeri: true, negara: 'ie', penduduk: { ie_dublin: 5280000 } }];

  [A_NL, A_BE, A_LU, A_FR, A_MC, A_AD, A_ES, A_PT, A_GB, A_IE].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
