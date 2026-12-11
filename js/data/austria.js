/* austria.js — Peta Wilayah Republik Austria (Österreich) LENGKAP 9/9 Negara Bagian (Bundesländer).
   Menghubungkan Hungaria (Nickelsdorf), Slovakia (Kittsee), Ceko (Mikulov/Wullowitz), Jerman (Passau/Salzburg/Kufstein), Swiss, Liechtenstein, Italia (Brenner/Tarvisio), dan Slovenia (Karawanks/Spielfeld). Zona waktu CET (UTC+1). */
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

  var AT_P = 'Republik Austria (9/9 Bundesländer)';
  var AT_DATA = {
    at_wina: bangun(AT_P, 'Vienna / Wien (Ibu Kota · Stephansplatz & Schönbrunn)', [
      ['at_vie_kota', 'Innere Stadt, Schönbrunn, Prater & Floridsdorf', 48.2082, 16.3738, 'kota', 'Stephansplatz Vienna|Schönbrunn Palace|Prater|Islamic Centre Vienna']
    ]),
    at_niederosterreich: bangun(AT_P, 'Lower Austria / Niederösterreich (St. Pölten, Wachau & Kittsee ↔ Slovakia)', [
      ['at_noe_kota', 'St. Pölten, Krems Wachau & Schwechat', 48.2047, 15.6256, 'tol', 'Wachau Valley (UNESCO)|Melk Abbey|St. Pölten|Bruck A4 (↔ Slovakia/Hungaria)']
    ]),
    at_burgenland: bangun(AT_P, 'Burgenland (Eisenstadt, Danau Neusiedl & Nickelsdorf ↔ Hungaria)', [
      ['at_bur_kota', 'Eisenstadt, Neusiedler See & Nickelsdorf A4', 47.8456, 16.5189, 'tol', 'Esterházy Palace Eisenstadt|Lake Neusiedl|Nickelsdorf A4 (↔ Hegyeshalom Hungaria)']
    ]),
    at_steiermark: bangun(AT_P, 'Styria / Steiermark (Graz & Spielfeld ↔ Maribor Slovenia)', [
      ['at_sty_kota', 'Graz Uhrturm, Schladming & Spielfeld A9', 47.0707, 15.4395, 'kota', 'Graz Clock Tower|Eggenberg Palace|Schladming Dachstein|Spielfeld A9 (↔ Slovenia)']
    ]),
    at_karnten: bangun(AT_P, 'Carinthia / Kärnten (Klagenfurt, Villach & Karawanks ↔ Slovenia/Italia)', [
      ['at_kar_kota', 'Klagenfurt Wörthersee, Villach & Arnoldstein', 46.6247, 14.3053, 'gunung', 'Wörthersee Klagenfurt|Villach|Karawanks Tunnel (↔ Slovenia)|Tarvisio (↔ Italia)']
    ]),
    at_oberosterreich: bangun(AT_P, 'Upper Austria / Oberösterreich (Linz, Hallstatt & Suben ↔ Passau Jerman)', [
      ['at_ooe_kota', 'Linz Danube, Hallstatt UNESCO & Wels', 48.3069, 14.2858, 'kota', 'Linz Ars Electronica|Hallstatt Salzkammergut (UNESCO)|Steyr|Suben A8 (↔ Passau Jerman)']
    ]),
    at_salzburg: bangun(AT_P, 'Salzburg (Kota Mozart UNESCO, Zell am See & Walserberg ↔ Munich)', [
      ['at_slz_kota', 'Salzburg Altstadt, Hohensalzburg & Zell am See', 47.8095, 13.0550, 'gunung', 'Hohensalzburg Fortress|Mozartplatz|Zell am See|Walserberg A1 (↔ Jerman)']
    ]),
    at_tirol: bangun(AT_P, 'Tyrol / Tirol (Innsbruck, Kufstein & Brenner Pass ↔ Italia)', [
      ['at_tir_kota', 'Innsbruck Golden Roof, Kitzbühel & Brenner Pass', 47.2692, 11.4041, 'gunung', 'Golden Roof Innsbruck|Swarovski Wattens|Kufstein|Brenner Pass A13 (↔ Italia)']
    ]),
    at_vorarlberg: bangun(AT_P, 'Vorarlberg (Bregenz Danau Constance, Feldkirch ↔ Swiss & Liechtenstein)', [
      ['at_vor_kota', 'Bregenz Bodensee, Dornbirn & Feldkirch', 47.5031, 9.7471, 'gunung', 'Bregenz Lake Constance|Feldkirch (↔ Liechtenstein)|Arlberg Tunnel|St. Margrethen (↔ Swiss)']
    ])
  };

  var PENDUDUK_AT = {
    at_wina: 2005000, at_niederosterreich: 1724000, at_oberosterreich: 1530000,
    at_steiermark: 1270000, at_tirol: 775000, at_karnten: 569000,
    at_salzburg: 571000, at_vorarlberg: 409000, at_burgenland: 301000
  };
  var IBADAH_AT = {
    at_vie_kota: ['Islamic Centre Vienna (Floridsdorf)', 'St. Stephen\'s Cathedral Vienna']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_AT, { luarNegeri: true, negara: 'at', penduduk: PENDUDUK_AT }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('at_austria', 'Austria (9/9 Bundesländer)', AT_DATA);
})(typeof window !== 'undefined' ? window : this);
