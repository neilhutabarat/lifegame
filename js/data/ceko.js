/* ceko.js — Peta Wilayah Republik Ceko (Česko) LENGKAP 14/14 Region (Praha + 13 Kraje).
   Menghubungkan Austria (Mikulov/Dolní Dvořiště), Slovakia (Lanžhot), Polandia (Náchod/Bohumín), dan Jerman (Rozvadov/Petrovice). Zona waktu CET (UTC+1). */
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

  var CB = 'Bohemia (Praha, Plzeň, Karlovy Vary & České Budějovice · 8 Region)';
  var CZ_BOHEMIA = {
    cz_praha: bangun(CB, 'Prague / Praha (Ibu Kota · Charles Bridge & Kastil Praha)', [
      ['cz_prg_kota', 'Staré Město, Malá Strana & Prague Castle', 50.0755, 14.4378, 'kota', 'Charles Bridge|Old Town Astronomical Clock|Prague Castle|Islamic Center Prague']
    ]),
    cz_stredocesky: bangun(CB, 'Central Bohemia (Kutná Hora UNESCO & Kastil Karlštejn)', [
      ['cz_stc_kota', 'Kutná Hora, Karlštejn, Kladno & Mladá Boleslav', 49.9484, 15.2682, 'tol', 'Kutná Hora Sedlec (UNESCO)|Karlštejn Castle|Mladá Boleslav Škoda']
    ]),
    cz_jihocesky: bangun(CB, 'South Bohemia (Český Krumlov UNESCO & České Budějovice)', [
      ['cz_jhc_kota', 'České Budějovice, Český Krumlov & Hluboká', 48.9745, 14.4743, 'bukit', 'Český Krumlov (UNESCO)|České Budějovice|Hluboká Castle|Lipno']
    ]),
    cz_plzensky: bangun(CB, 'Plzeň Region (Plzeň & Pos Rozvadov D5 ↔ Nuremberg Jerman)', [
      ['cz_plz_kota', 'Plzeň, Šumava & Rozvadov D5 Border', 49.7384, 13.3736, 'tol', 'Plzeň Republic Square|Šumava Park|Rozvadov D5 (↔ Bavaria Jerman)']
    ]),
    cz_karlovarsky: bangun(CB, 'Karlovy Vary (Kota Spa Bohemia & Mariánské Lázně)', [
      ['cz_kv_kota', 'Karlovy Vary, Mariánské Lázně & Cheb', 50.2327, 12.8712, 'bukit', 'Karlovy Vary Colonnade|Loket Castle|Mariánské Lázně|Cheb']
    ]),
    cz_ustecky: bangun(CB, 'Ústí nad Labem (Bohemian Switzerland & Petrovice D8 ↔ Dresden)', [
      ['cz_ust_kota', 'Ústí nad Labem, Děčín Hřensko & Petrovice D8', 50.6607, 14.0323, 'bukit', 'Pravčická Brána|Děčín|Ústí nad Labem|Petrovice D8 (↔ Dresden)']
    ]),
    cz_liberecky: bangun(CB, 'Liberec (Menara Ještěd & Bohemian Paradise)', [
      ['cz_lib_kota', 'Liberec Ještěd, Jablonec & Harrachov', 50.7663, 15.0543, 'gunung', 'Ještěd Tower|Liberec|Bohemian Paradise|Harrachov']
    ]),
    cz_kralovehradecky: bangun(CB, 'Hradec Králové (Adršpach Rocks & Krkonoše)', [
      ['cz_khk_kota', 'Hradec Králové, Adršpach & Špindlerův Mlýn', 50.2104, 15.8252, 'bukit', 'Adršpach Rock Town|Hradec Králové|Krkonoše|Náchod (↔ Polandia)']
    ])
  };

  var CM = 'Bohemia Timur & Moravia–Silesia (6 Region)';
  var CZ_MORAVIA = {
    cz_pardubicky: bangun(CM, 'Pardubice & Kastil Litomyšl UNESCO', [
      ['cz_par_kota', 'Pardubice, Litomyšl & Dolní Morava', 50.0343, 15.7812, 'mulus', 'Litomyšl Castle (UNESCO)|Pardubice|Dolní Morava Sky Bridge']
    ]),
    cz_vysocina: bangun(CM, 'Vysočina (Telč UNESCO & Jihlava Koridor D1)', [
      ['cz_vys_kota', 'Jihlava, Telč & Žďár nad Sázavou', 49.3961, 15.5912, 'bukit', 'Telč Square (UNESCO)|Zelená Hora (UNESCO)|Jihlava']
    ]),
    cz_jihomoravsky: bangun(CM, 'South Moravia (Brno, Lednice–Valtice & Mikulov ↔ Vienna)', [
      ['cz_jhm_kota', 'Brno Špilberk, Lednice & Lanžhot D2', 49.1951, 16.6068, 'kota', 'Brno Špilberk|Lednice–Valtice (UNESCO)|Mikulov (↔ Austria)|Lanžhot D2 (↔ Slovakia)']
    ]),
    cz_olomoucky: bangun(CM, 'Olomouc (Kolom Tritunggal Suci UNESCO & Jeseníky)', [
      ['cz_olo_kota', 'Olomouc Old Town, Bouzov & Jeseník', 49.5938, 17.2509, 'kota', 'Holy Trinity Column Olomouc (UNESCO)|Bouzov Castle|Jeseníky']
    ]),
    cz_zlinsky: bangun(CM, 'Zlín (Kroměříž UNESCO & Pegunungan Beskydy)', [
      ['cz_zln_kota', 'Zlín, Kroměříž Gardens & Rožnov', 49.2264, 17.6667, 'bukit', 'Kroměříž Gardens (UNESCO)|Zlín Baťa|Rožnov Wallachian Village']
    ]),
    cz_moravskoslezsky: bangun(CM, 'Moravia–Silesia (Ostrava & Pos Bohumín D1 ↔ Katowice Polandia)', [
      ['cz_msk_kota', 'Ostrava Dolní Vítkovice, Opava & Bohumín D1', 49.8209, 18.2625, 'tol', 'Dolní Vítkovice Ostrava|Bohumín D1 (↔ Polandia)|Štramberk']
    ])
  };

  var PENDUDUK_CZ = {
    cz_praha: 1384000, cz_stredocesky: 1455000, cz_jihomoravsky: 1226000, cz_moravskoslezsky: 1189000,
    cz_ustecky: 811000, cz_jihocesky: 654000, cz_olomoucky: 632000, cz_plzensky: 613000,
    cz_zlinsky: 580000, cz_kralovehradecky: 556000, cz_pardubicky: 530000, cz_vysocina: 517000,
    cz_liberecky: 450000, cz_karlovarsky: 295000
  };
  var IBADAH_CZ = {
    cz_prg_kota: ['Islamic Center Prague', 'St. Vitus Cathedral Prague'],
    cz_jhm_kota: ['Brno Mosque']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_CZ, { luarNegeri: true, negara: 'cz', penduduk: PENDUDUK_CZ }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('cz_bohemia', 'Republik Ceko: Bohemia (8 Region)', CZ_BOHEMIA);
  daftar('cz_moravia', 'Republik Ceko: Moravia & Silesia (6 Region)', CZ_MORAVIA);
})(typeof window !== 'undefined' ? window : this);
