/* irlandia.js — Peta Wilayah Republik Irlandia (Éire) LENGKAP 26/26 County di 4 Provinsi Historis (Leinster, Munster, Connacht, Ulster).
   Terhubung dari Britania Raya via Feri Laut Irlandia (Dublin Port ↔ Holyhead/Liverpool) dan Jalan Tol M1 dari Belfast. Zona waktu GMT (UTC+0). */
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

  var IL = 'Leinster: Dublin & Irlandia Timur (12 County)';
  var IE_LEINSTER = {
    ie_dublin: bangun(IL, 'Dublin (Ibu Kota · Temple Bar, Trinity College & Dublin Port ↔ UK)', [
      ['ie_dub_kota', 'Dublin City, Temple Bar, Trinity & Dublin Port', 53.3498, -6.2603, 'pesisir', 'Temple Bar|Trinity College|Dublin Port (↔ Holyhead)|Clonskeagh Mosque', 1]
    ]),
    ie_wicklow: bangun(IL, 'Wicklow (Glendalough & Powerscourt)', [
      ['ie_wic_kota', 'Bray, Glendalough Monastic Site & Wicklow Mountains', 53.0117, -6.3275, 'gunung', 'Glendalough|Powerscourt Waterfall|Bray Head', 1]
    ]),
    ie_wexford: bangun(IL, 'Wexford (Rosslare Europort ↔ Wales/Prancis)', [
      ['ie_wex_kota', 'Wexford, Rosslare Europort & Hook Lighthouse', 52.3369, -6.4633, 'pesisir', 'Rosslare Europort|Hook Lighthouse|Curracloe Beach', 1]
    ]),
    ie_kilkenny: bangun(IL, 'Kilkenny (Kastil Kilkenny & Medieval Mile)', [
      ['ie_kil_kota', 'Kilkenny Castle & St. Canice Cathedral', 52.6541, -7.2448, 'mulus', 'Kilkenny Castle|Medieval Mile|Jerpoint Abbey', 1]
    ]),
    ie_carlow: bangun(IL, 'Carlow (Dolmen Brownshill)', [
      ['ie_car_kota', 'Carlow Town & Brownshill Dolmen', 52.8408, -6.9261, 'mulus', 'Carlow Castle|Brownshill Dolmen|Altamont Gardens', 1]
    ]),
    ie_kildare: bangun(IL, 'Kildare (Naas, Newbridge & Curragh)', [
      ['ie_kid_kota', 'Naas, Kildare Village & Irish National Stud', 53.1589, -6.9096, 'tol', 'Irish National Stud|Kildare Village|Maynooth', 1]
    ]),
    ie_laois: bangun(IL, 'Laois (Portlaoise & Rock of Dunamase)', [
      ['ie_lao_kota', 'Portlaoise & Rock of Dunamase', 53.0344, -7.2998, 'tol', 'Rock of Dunamase|Portlaoise|Slieve Bloom', 1]
    ]),
    ie_offaly: bangun(IL, 'Offaly (Tullamore & Biara Clonmacnoise)', [
      ['ie_off_kota', 'Tullamore & Clonmacnoise Monastic Site', 53.2740, -7.4930, 'mulus', 'Clonmacnoise|Birr Castle|Tullamore', 1]
    ]),
    ie_westmeath: bangun(IL, 'Westmeath (Mullingar & Athlone Tengah Irlandia)', [
      ['ie_wme_kota', 'Athlone Shannon Bridge & Mullingar', 53.4239, -7.9407, 'tol', 'Athlone Castle|Sean\'s Bar|Mullingar Lough Ennell', 1]
    ]),
    ie_longford: bangun(IL, 'Longford (Center Parcs & Sungai Shannon)', [
      ['ie_lng_kota', 'Longford Town & Corlea Trackway', 53.7276, -7.7933, 'mulus', 'Longford Cathedral|Corlea Bog|Lanesborough', 1]
    ]),
    ie_meath: bangun(IL, 'Meath (Newgrange Brú na Bóinne UNESCO & Hill of Tara)', [
      ['ie_mea_kota', 'Navan, Newgrange (UNESCO) & Trim Castle', 53.6528, -6.6814, 'tol', 'Newgrange (UNESCO)|Hill of Tara|Trim Castle', 1]
    ]),
    ie_louth: bangun(IL, 'Louth (Dundalk, Drogheda & M1 ↔ Belfast)', [
      ['ie_lou_kota', 'Dundalk, Drogheda & Carlingford M1 (↔ NI)', 53.9979, -6.4059, 'tol', 'Drogheda Boyne|Dundalk M1 (↔ Belfast)|Carlingford Lough', 1]
    ])
  };

  var IM = 'Munster: Cork, Kerry, Limerick & Clare (6 County)';
  var IE_MUNSTER = {
    ie_cork: bangun(IM, 'Cork (English Market, Blarney Castle & Cobh Port)', [
      ['ie_cor_kota', 'Cork City, Blarney Stone, Kinsale & Cobh', 51.8985, -8.4756, 'pesisir', 'English Market Cork|Blarney Castle|Cobh Titanic Port|Kinsale', 1]
    ]),
    ie_kerry: bangun(IM, 'Kerry (Ring of Kerry, Killarney & Dingle Peninsula)', [
      ['ie_ker_kota', 'Killarney National Park, Tralee & Dingle Slea Head', 52.0599, -9.5044, 'pesisir', 'Ring of Kerry|Killarney Lakes|Dingle Peninsula|Skellig Michael (UNESCO)', 1]
    ]),
    ie_limerick: bangun(IM, 'Limerick (King John\'s Castle & Adare)', [
      ['ie_lim_kota', 'Limerick City, King John\'s Castle & Adare', 52.6638, -8.6267, 'kota', 'King John\'s Castle|Adare Village|University of Limerick', 1]
    ]),
    ie_clare: bangun(IM, 'Clare (Tebing Cliffs of Moher, Burren & Shannon Airport)', [
      ['ie_cla_kota', 'Ennis, Cliffs of Moher, The Burren & Doolin', 52.8468, -8.9807, 'pesisir', 'Cliffs of Moher|The Burren|Bunratty Castle|Shannon', 1]
    ]),
    ie_tipperary: bangun(IM, 'Tipperary (Benteng Rock of Cashel)', [
      ['ie_tip_kota', 'Clonmel, Cashel & Nenagh', 52.5200, -7.8906, 'mulus', 'Rock of Cashel|Cahir Castle|Nenagh', 1]
    ]),
    ie_waterford: bangun(IM, 'Waterford (Kota Viking Tertua Irlandia & Copper Coast)', [
      ['ie_wat_kota', 'Waterford Viking Triangle, Dungarvan & Tramore', 52.2593, -7.1101, 'pesisir', 'Waterford Crystal|Reginald\'s Tower|Copper Coast', 1]
    ])
  };

  var IC = 'Connacht & Ulster Republik (8 County)';
  var IE_BARAT = {
    ie_galway: bangun(IC, 'Galway (Latin Quarter, Connemara & Kepulauan Aran)', [
      ['ie_gal_kota', 'Galway City, Connemara Kylemore & Aran Islands', 53.2707, -9.0568, 'pesisir', 'Eyre Square Galway|Kylemore Abbey Connemara|Aran Islands', 1]
    ]),
    ie_mayo: bangun(IC, 'Mayo (Westport, Croagh Patrick & Achill Island)', [
      ['ie_may_kota', 'Westport, Castlebar, Knock & Achill Island', 53.8000, -9.5167, 'pesisir', 'Croagh Patrick|Westport House|Achill Island|Knock', 1]
    ]),
    ie_roscommon: bangun(IC, 'Roscommon (Rathcroghan & Boyle)', [
      ['ie_ros_kota', 'Roscommon Castle, Boyle Abbey & Lough Key', 53.6333, -8.1833, 'mulus', 'Lough Key Forest|Roscommon Castle|Rathcroghan', 1]
    ]),
    ie_sligo: bangun(IC, 'Sligo (Gunung Meja Benbulben & Strandhill Surfing)', [
      ['ie_sli_kota', 'Sligo Town, Benbulben & Carrowmore', 54.2766, -8.4761, 'pesisir', 'Benbulben Mountain|Strandhill Beach|Carrowmore Tombs', 1]
    ]),
    ie_leitrim: bangun(IC, 'Leitrim (Carrick-on-Shannon & Air Terjun Glencar)', [
      ['ie_lei_kota', 'Carrick-on-Shannon & Glencar Waterfall', 53.9469, -8.0900, 'bukit', 'Carrick-on-Shannon|Glencar Waterfall|Parke\'s Castle', 1]
    ]),
    ie_donegal: bangun(IC, 'Donegal (Tebing Tertinggi Slieve League & Malin Head)', [
      ['ie_don_kota', 'Letterkenny, Slieve League Cliffs & Malin Head', 54.9538, -7.7342, 'pesisir', 'Slieve League Cliffs|Malin Head|Glenveagh Park (↔ Derry NI)', 1]
    ]),
    ie_cavan: bangun(IC, 'Cavan (365 Danau & Cuilcagh Geopark)', [
      ['ie_cav_kota', 'Cavan Town & Cuilcagh Lakelands', 53.9908, -7.3606, 'mulus', 'Cavan Burren Park|Lough Oughter|Cloughoughter Castle', 1]
    ]),
    ie_monaghan: bangun(IC, 'Monaghan (Perbatasan Utara ↔ Irlandia Utara)', [
      ['ie_mon_kota', 'Monaghan Town, Carrickmacross & Castleblayney', 54.2492, -6.9683, 'mulus', 'Rossmore Forest Park|Monaghan|Castleblayney', 1]
    ])
  };

  var PENDUDUK_IE = {
    ie_dublin: 1458000, ie_cork: 584000, ie_galway: 277000, ie_kildare: 247000, ie_meath: 220000,
    ie_limerick: 209000, ie_tipperary: 168000, ie_donegal: 167000, ie_wexford: 163000, ie_wicklow: 155000,
    ie_kerry: 156000, ie_louth: 139000, ie_mayo: 137000, ie_clare: 127000, ie_waterford: 127000,
    ie_kilkenny: 104000, ie_westmeath: 96000, ie_laois: 91000, ie_offaly: 83000, ie_cavan: 81000,
    ie_sligo: 70000, ie_roscommon: 70000, ie_monaghan: 65000, ie_carlow: 61000, ie_longford: 46000, ie_leitrim: 35000
  };
  var IBADAH_IE = {
    ie_dub_kota: ['Islamic Cultural Centre of Ireland (Clonskeagh)', 'St. Patrick\'s Cathedral Dublin']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_IE, { luarNegeri: true, negara: 'ie', penduduk: PENDUDUK_IE }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ie_leinster', 'Irlandia Timur: Leinster & Dublin (12 County)', IE_LEINSTER);
  daftar('ie_munster', 'Irlandia Selatan: Munster & Cork (6 County)', IE_MUNSTER);
  daftar('ie_barat', 'Irlandia Barat & Utara: Connacht–Ulster (8 County)', IE_BARAT);
})(typeof window !== 'undefined' ? window : this);
