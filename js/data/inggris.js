/* inggris.js — Peta Wilayah Britania Raya (United Kingdom) LENGKAP 12/12 Wilayah Tingkat-1 (9 Region Inggris + Skotlandia + Wales + Irlandia Utara).
   Terhubung via Eurotunnel Calais ↔ Dover & Feri Rotterdam/Hoek van Holland ↔ Harwich/Hull, serta Feri Laut Irlandia Holyhead/Cairnryan ↔ Dublin/Belfast. Zona waktu GMT (UTC+0). */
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

  var UK_S = 'Inggris Selatan & London (4 Region)';
  var GB_SELATAN = {
    gb_london: bangun(UK_S, 'Greater London (Big Ben, Canary Wharf, Heathrow & Masjid Regent\'s Park)', [
      ['gb_lon_kota', 'Westminster, City of London, Whitechapel & Heathrow', 51.5072, -0.1276, 'kota', 'Big Ben Westminster|Tower Bridge|East London Mosque|Regent\'s Park Mosque|Heathrow']
    ]),
    gb_southeast: bangun(UK_S, 'South East England (Dover Eurotunnel ↔ Calais, Oxford, Brighton & Portsmouth)', [
      ['gb_se_kota', 'Dover Port/Eurotunnel, Oxford, Brighton & Portsmouth', 51.1279, 1.3134, 'pesisir', 'Dover Eurotunnel (↔ Calais)|White Cliffs of Dover|Oxford University|Brighton Pier|Portsmouth (↔ Santander)']
    ]),
    gb_southwest: bangun(UK_S, 'South West England (Bristol, Bath, Stonehenge & Cornwall Land\'s End)', [
      ['gb_sw_kota', 'Bristol, Bath Roman Baths, Stonehenge & Plymouth', 51.4545, -2.5879, 'pesisir', 'Stonehenge (UNESCO)|Bath Roman Baths|Bristol Clifton Bridge|St Ives Cornwall']
    ]),
    gb_east: bangun(UK_S, 'East of England (Cambridge, Harwich Port ↔ Belanda & Norwich)', [
      ['gb_ea_kota', 'Cambridge, Norwich & Harwich International Port', 52.2053, 0.1218, 'tol', 'Cambridge King\'s College|Harwich Port (↔ Hoek van Holland)|Norwich']
    ])
  };

  var UK_U = 'Inggris Tengah & Utara (5 Region)';
  var GB_UTARA = {
    gb_westmidlands: bangun(UK_U, 'West Midlands (Birmingham Bullring, Stratford & Coventry)', [
      ['gb_wm_kota', 'Birmingham, Coventry & Stratford-upon-Avon', 52.4862, -1.8904, 'kota', 'Birmingham Bullring|Birmingham Central Mosque|Stratford Shakespeare|Coventry']
    ]),
    gb_eastmidlands: bangun(UK_U, 'East Midlands (Nottingham, Leicester & Peak District)', [
      ['gb_em_kota', 'Nottingham Castle, Leicester & Derby', 52.9548, -1.1581, 'tol', 'Nottingham Sherwood Forest|Leicester|Peak District']
    ]),
    gb_northwest: bangun(UK_U, 'North West England (Manchester, Liverpool Port & Lake District)', [
      ['gb_nw_kota', 'Manchester, Liverpool Albert Dock & Lake District', 53.4808, -2.2426, 'kota', 'Manchester Old Trafford|Liverpool Royal Albert Dock (↔ Dublin)|Lake District']
    ]),
    gb_yorkshire: bangun(UK_U, 'Yorkshire and the Humber (Leeds, York Minster & Hull Port ↔ Rotterdam)', [
      ['gb_yh_kota', 'York Minster, Leeds, Sheffield & Hull Ferry Port', 53.9591, -1.0815, 'kota', 'York Shambles & Minster|Leeds|Hull Port (↔ Rotterdam)|Sheffield']
    ]),
    gb_northeast: bangun(UK_U, 'North East England (Newcastle Tyne Bridge & Durham UNESCO)', [
      ['gb_ne_kota', 'Newcastle upon Tyne, Durham Cathedral & Bamburgh', 54.9783, -1.6178, 'pesisir', 'Tyne Bridge Newcastle|Durham Cathedral (UNESCO)|Alnwick|Hadrian\'s Wall']
    ])
  };

  var UK_N = 'Skotlandia, Wales & Irlandia Utara (3 Negara Konstituen)';
  var GB_NEGARA = {
    gb_wales: bangun(UK_N, 'Wales (Cardiff Castle, Snowdonia & Pelabuhan Holyhead ↔ Dublin)', [
      ['gb_wal_kota', 'Cardiff, Swansea, Snowdonia & Holyhead Port (↔ Dublin)', 51.4816, -3.1791, 'gunung', 'Cardiff Castle|Snowdonia Eryri|Conwy Castle|Holyhead Port (↔ Dublin Irlandia)']
    ]),
    gb_edinburgh: bangun(UK_N, 'Scotland (Edinburgh Castle, Glasgow, Loch Ness & Cairnryan)', [
      ['gb_edi_kota', 'Edinburgh Royal Mile, Glasgow, Inverness & Cairnryan Ferry', 55.9533, -3.1883, 'gunung', 'Edinburgh Castle|Edinburgh Central Mosque|Glasgow|Loch Ness|Isle of Skye|Cairnryan (↔ Belfast)']
    ]),
    gb_northernireland: bangun(UK_N, 'Northern Ireland (Belfast Titanic, Giant\'s Causeway & Derry)', [
      ['gb_ni_kota', 'Belfast Port, Giant\'s Causeway UNESCO & Derry', 54.5973, -5.9301, 'pesisir', 'Titanic Belfast|Giant\'s Causeway (UNESCO)|Belfast Port (↔ Cairnryan)|Derry (↔ Irlandia)', 1]
    ])
  };

  var PENDUDUK_GB = {
    gb_southeast: 9420000, gb_london: 8950000, gb_northwest: 7520000, gb_east: 6410000,
    gb_westmidlands: 6050000, gb_southwest: 5780000, gb_yorkshire: 5560000, gb_edinburgh: 5490000,
    gb_eastmidlands: 4950000, gb_wales: 3160000, gb_northeast: 2680000, gb_northernireland: 1920000
  };
  var IBADAH_GB = {
    gb_lon_kota: ['East London Mosque', 'London Central Mosque (Regent\'s Park)', 'Westminster Abbey'],
    gb_wm_kota: ['Birmingham Central Mosque'],
    gb_edi_kota: ['Edinburgh Central Mosque', 'St Giles\' Cathedral Edinburgh']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_GB, { luarNegeri: true, negara: 'gb', penduduk: PENDUDUK_GB }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('gb_selatan', 'Inggris Selatan & London (4 Region)', GB_SELATAN);
  daftar('gb_utara', 'Inggris Tengah & Utara (5 Region)', GB_UTARA);
  daftar('gb_negara', 'Skotlandia, Wales & Irlandia Utara (3 Wilayah)', GB_NEGARA);
})(typeof window !== 'undefined' ? window : this);
