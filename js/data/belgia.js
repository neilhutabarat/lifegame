/* belgia.js — Peta Wilayah Kerajaan Belgia LENGKAP 11/11 Entitas Tingkat-1 (Region Brussels + 5 Provinsi Flanders + 5 Provinsi Wallonia).
   Menghubungkan Belanda (Antwerp/Maastricht), Jerman (Aachen/Liège), Luksemburg (Arlon), dan Prancis (Lille/Mons). Zona waktu CET (UTC+1). */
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

  var BF = 'Brussels & Flanders Utara (6 Wilayah)';
  var BE_FLANDERS = {
    be_brussel: bangun(BF, 'Brussels-Capital Region (Ibu Kota Belgia & Uni Eropa)', [
      ['be_bru_kota', 'Grand Place, Atomium & Markas Uni Eropa', 50.8503, 4.3517, 'kota', 'Grand Place Brussels|Atomium|EU Quarter|Great Mosque of Brussels']
    ]),
    be_antwerp: bangun(BF, 'Antwerp / Antwerpen (Pelabuhan Terbesar Kedua Eropa)', [
      ['be_ant_kota', 'Antwerp Centraal, Port of Antwerp & Mechelen', 51.2194, 4.4025, 'kota', 'Antwerp Centraal|Grote Markt Antwerp|Port of Antwerp|Mechelen']
    ]),
    be_oostvlaanderen: bangun(BF, 'East Flanders (Ghent Gravensteen & Dendermonde)', [
      ['be_ovl_kota', 'Ghent Korenlei, Gravensteen & Aalst', 51.0543, 3.7174, 'kota', 'Ghent Graslei|Gravensteen Castle|Sint-Niklaas']
    ]),
    be_westvlaanderen: bangun(BF, 'West Flanders (Bruges UNESCO, Pelabuhan Zeebrugge & Ostend)', [
      ['be_wvl_kota', 'Bruges Markt, Zeebrugge Port, Ostend & Kortrijk', 51.2093, 3.2247, 'pesisir', 'Bruges Belfry (UNESCO)|Zeebrugge Port|Ostend|Kortrijk (↔ Lille Prancis)']
    ]),
    be_vlaamsbrabant: bangun(BF, 'Flemish Brabant (Leuven & Bandara Zaventem)', [
      ['be_vbr_kota', 'Leuven Town Hall, Zaventem & Tervuren', 50.8798, 4.7005, 'tol', 'Leuven Old Market|Brussels Airport Zaventem|Halle']
    ]),
    be_limburg: bangun(BF, 'Limburg Belgia (Hasselt, Genk & Maasmechelen ↔ Belanda)', [
      ['be_lim_kota', 'Hasselt, Genk & Maasmechelen (↔ Maastricht)', 50.9307, 5.3325, 'tol', 'Hasselt|Bokrijk|Maasmechelen (↔ Maastricht Belanda)']
    ])
  };

  var BW = 'Wallonia Selatan (5 Provinsi)';
  var BE_WALLONIA = {
    be_waalsbrabant: bangun(BW, 'Walloon Brabant (Wavre & Medan Perang Waterloo)', [
      ['be_wbr_kota', 'Waterloo Lion\'s Mound, Wavre & Nivelles', 50.7158, 4.3983, 'tol', 'Waterloo Battlefield|Wavre|Nivelles']
    ]),
    be_hainaut: bangun(BW, 'Hainaut (Mons, Charleroi, Tournai & Valenciennes ↔ Prancis)', [
      ['be_hai_kota', 'Mons Belfry, Charleroi & Tournai', 50.4542, 3.9567, 'tol', 'Mons Grand-Place|Tournai Cathedral (UNESCO)|Charleroi|Hensies E19 (↔ Prancis)']
    ]),
    be_namur: bangun(BW, 'Namur (Benteng Namur, Dinant & Sungai Meuse)', [
      ['be_nam_kota', 'Namur Citadel, Dinant & Rochefort', 50.4674, 4.8720, 'bukit', 'Namur Citadel|Dinant Saxophone Citadel|Han-sur-Lesse Caves']
    ]),
    be_liege: bangun(BW, 'Liège (Stasiun Guillemins, Spa-Francorchamps & Eupen ↔ Aachen Jerman)', [
      ['be_lie_kota', 'Liège, Spa-Francorchamps F1 & E40 Aachen Border', 50.6326, 5.5797, 'kota', 'Liège Guillemins|Spa-Francorchamps Circuit|Huy|Eynatten E40 (↔ Aachen Jerman)']
    ]),
    be_luxembourg: bangun(BW, 'Luxembourg Belgia (Arlon, Bastogne & Pegunungan Ardennes ↔ Luksemburg)', [
      ['be_lux_kota', 'Arlon, Bastogne, Bouillon Castle & Durbuy', 49.6833, 5.8167, 'gunung', 'Bastogne War Museum|Bouillon Castle|Durbuy|Arlon E411 (↔ Luksemburg)']
    ])
  };

  var PENDUDUK_BE = {
    be_antwerp: 1925000, be_oostvlaanderen: 1570000, be_hainaut: 1360000, be_brussel: 1245000,
    be_westvlaanderen: 1225000, be_vlaamsbrabant: 1195000, be_liege: 1120000, be_limburg: 900000,
    be_namur: 504000, be_waalsbrabant: 414000, be_luxembourg: 295000
  };
  var IBADAH_BE = {
    be_bru_kota: ['Great Mosque of Brussels', 'Cathedral of St. Michael and St. Gudula']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_BE, { luarNegeri: true, negara: 'be', penduduk: PENDUDUK_BE }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('be_flanders', 'Brussels & Flanders Utara (6 Wilayah)', BE_FLANDERS);
  daftar('be_wallonia', 'Wallonia Selatan (5 Provinsi)', BE_WALLONIA);
})(typeof window !== 'undefined' ? window : this);
