/* islandia.js — Peta Wilayah Islandia 100% (8 Landshlutar / Regions resmi). */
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
  var P = 'Islandia (8 Landshlutar)';
  var DATA = {
    is_reykjavik: bangun(P, 'Höfuðborgarsvæðið (Ibu Kota Reykjavik & Kópavogur)', [
      ['is_rek_kota', 'Reykjavik, Kópavogur, Hafnarfjörður & Mosfellsbær', 64.1466, -21.9426, 'kota', 'Hallgrímskirkja Reykjavik|Harpa Concert Hall|Kópavogur|Hafnarfjörður|Mosfellsbær', 1]
    ]),
    is_sudurnes: bangun(P, 'Suðurnes (Keflavík, Blue Lagoon & Grindavík)', [
      ['is_sud_kota', 'Keflavík, Reykjanesbær & Grindavík', 63.9981, -22.5620, 'pesisir', 'Keflavík International Airport|Blue Lagoon|Grindavík|Garður', 1]
    ]),
    is_vesturland: bangun(P, 'Vesturland (Akranes, Borgarnes & Snæfellsnes)', [
      ['is_ves_kota', 'Akranes, Borgarnes & Stykkishólmur', 64.5383, -21.9206, 'gunung', 'Akranes|Borgarnes|Kirkjufell Snæfellsnes|Stykkishólmur', 1]
    ]),
    is_vestfirdir: bangun(P, 'Vestfirðir / Westfjords (Ísafjörður & Patreksfjörður)', [
      ['is_vf_kota', 'Ísafjörður, Bolungarvík & Patreksfjörður', 66.0749, -23.1350, 'gunung', 'Ísafjörður|Dynjandi Waterfall|Patreksfjörður|Látrabjarg', 1]
    ]),
    is_nordurlandvestra: bangun(P, 'Norðurland vestra (Sauðárkrókur & Blönduós)', [
      ['is_nv_kota', 'Sauðárkrókur, Blönduós & Hvammstangi', 65.7461, -19.6394, 'gunung', 'Sauðárkrókur|Blönduós|Hvammstangi|Hofsós', 1]
    ]),
    is_nordurlandeystra: bangun(P, 'Norðurland eystra (Akureyri, Húsavík & Mývatn)', [
      ['is_ne_kota', 'Akureyri, Húsavík, Siglufjörður & Mývatn', 65.6885, -18.1262, 'gunung', 'Akureyri|Goðafoss|Húsavík Whale Watching|Danau Mývatn|Dettifoss', 1]
    ]),
    is_austurland: bangun(P, 'Austurland (Egilsstaðir, Seyðisfjörður & Höfn)', [
      ['is_aus_kota', 'Egilsstaðir, Seyðisfjörður Port & Höfn', 65.2669, -14.3948, 'gunung', 'Egilsstaðir|Seyðisfjörður Ferry Port (↔ Hirtshals Denmark)|Neskaupstaður|Höfn (Vatnajökull)', 1]
    ]),
    is_sudurland: bangun(P, 'Suðurland (Selfoss, Golden Circle & Vík í Mýrdal)', [
      ['is_sl_kota', 'Selfoss, Þingvellir, Vík í Mýrdal & Vestmannaeyjar', 63.9331, -21.0023, 'gunung', 'Selfoss|Þingvellir & Geysir (Golden Circle)|Skógafoss|Vík í Mýrdal|Vestmannaeyjar', 1]
    ])
  };
  var A_IS = ['is_islandia', 'Islandia', DATA, null, { is_rek_kota: ['Mosque of Reykjavik'] }, { luarNegeri: true, negara: 'is', penduduk: { is_reykjavik: 247000, is_sudurnes: 31000, is_vesturland: 17500, is_vestfirdir: 7400, is_nordurlandvestra: 7400, is_nordurlandeystra: 31500, is_austurland: 11200, is_sudurland: 34000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_IS);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_IS); }
})(typeof window !== 'undefined' ? window : this);
