/* norwegia.js — Peta Wilayah Norwegia 100% (15 Fylker / Counties resmi). */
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
  var P = 'Norwegia (15 Fylker)';
  var DATA = {
    no_oslo: bangun(P, 'Oslo (Ibu Kota Norwegia)', [
      ['no_osl_kota', 'Oslo Sentrum, Karl Johans Gate & Oslo Port', 59.9139, 10.7522, 'kota', 'Karl Johans Gate|Oslo Opera House|Akershus Fortress|Vigeland Park|Oslo Port (Feri ↔ Kiel/Copenhagen)', 0]
    ]),
    no_akershus: bangun(P, 'Akershus (Bærum, Lillestrøm & Gardermoen)', [
      ['no_ake_kota', 'Lillestrøm, Bærum, Asker & Jessheim', 59.9560, 11.0504, 'tol', 'Lillestrøm|Sandvika (Bærum)|Asker|Oslo Airport Gardermoen|Eidsvoll', 0]
    ]),
    no_ostfold: bangun(P, 'Østfold (Fredrikstad, Sarpsborg & Svinesund)', [
      ['no_ost_kota', 'Fredrikstad, Sarpsborg, Moss & Halden', 59.2181, 10.9298, 'mulus', 'Fredrikstad|Sarpsborg|Moss (Feri ↔ Horten)|Halden|Svinesund Bridge (E6 ↔ Gothenburg Swedia)', 0]
    ]),
    no_buskerud: bangun(P, 'Buskerud (Drammen, Kongsberg & Geilo)', [
      ['no_bus_kota', 'Drammen, Hønefoss, Kongsberg & Geilo', 59.7440, 10.2045, 'gunung', 'Drammen|Kongsberg|Hønefoss|Gol|Geilo (Hardangervidda)', 0]
    ]),
    no_innlandet: bangun(P, 'Innlandet (Hamar, Lillehammer & Elverum)', [
      ['no_inn_kota', 'Hamar, Lillehammer, Gjøvik & Elverum', 60.7945, 11.0680, 'gunung', 'Hamar (Mjøsa)|Lillehammer (Olimpiade)|Gjøvik|Elverum|Kongsvinger (↔ Karlstad Swedia)|Dombås', 0]
    ]),
    no_vestfold: bangun(P, 'Vestfold (Tønsberg, Sandefjord & Larvik)', [
      ['no_ves_kota', 'Tønsberg, Sandefjord, Horten & Larvik', 59.2675, 10.4076, 'pesisir', 'Tønsberg|Horten|Sandefjord Port (Feri ↔ Strömstad Swedia)|Larvik Port (Feri ↔ Hirtshals Denmark)', 0]
    ]),
    no_telemark: bangun(P, 'Telemark (Skien, Porsgrunn & Rjukan)', [
      ['no_tel_kota', 'Skien, Porsgrunn, Notodden & Rjukan', 59.2096, 9.6090, 'gunung', 'Skien|Porsgrunn|Notodden|Rjukan (Telemark)', 0]
    ]),
    no_agder: bangun(P, 'Agder (Kristiansand, Arendal & Grimstad)', [
      ['no_agd_kota', 'Kristiansand, Arendal, Grimstad & Mandal', 58.1599, 8.0182, 'pesisir', 'Kristiansand Port (Feri ↔ Hirtshals Denmark)|Arendal|Grimstad|Mandal|Lindesnes', 0]
    ]),
    no_rogaland: bangun(P, 'Rogaland (Stavanger, Sandnes & Haugesund)', [
      ['no_rog_kota', 'Stavanger, Sandnes, Haugesund & Egersund', 58.9700, 5.7331, 'pesisir', 'Stavanger (Preikestolen)|Sandnes|Egersund|Haugesund', 0]
    ]),
    no_vestland: bangun(P, 'Vestland (Bergen, Voss, Flåm & Førde)', [
      ['no_vsl_kota', 'Bergen, Voss, Sogndal & Førde', 60.3913, 5.3221, 'gunung', 'Bergen Bryggen UNESCO|Voss|Flåm (Aurlandsfjord)|Sogndal|Førde', 0]
    ]),
    no_moreogromsdal: bangun(P, 'Møre og Romsdal (Ålesund, Molde & Kristiansund)', [
      ['no_mor_kota', 'Ålesund, Molde, Geiranger & Kristiansund', 62.4722, 6.1495, 'gunung', 'Ålesund Art Nouveau|Geirangerfjord UNESCO|Molde|Atlantic Ocean Road|Kristiansund', 0]
    ]),
    no_trondelag: bangun(P, 'Trøndelag (Trondheim, Steinkjer & Røros)', [
      ['no_tro_kota', 'Trondheim, Stjørdal, Steinkjer & Røros', 63.4305, 10.3951, 'gunung', 'Nidaros Cathedral Trondheim|Stjørdal|Steinkjer|Røros UNESCO|Namsos', 0]
    ]),
    no_nordland: bangun(P, 'Nordland (Bodø, Narvik, Mo i Rana & Lofoten)', [
      ['no_nor_kota', 'Bodø, Narvik, Mo i Rana & Svolvær (Lofoten)', 67.2804, 14.4049, 'gunung', 'Bodø|Mo i Rana|Narvik (E10 ↔ Kiruna Swedia)|Svolvær (Lofoten)', 0]
    ]),
    no_troms: bangun(P, 'Troms (Tromsø, Harstad & Finnsnes)', [
      ['no_tms_kota', 'Tromsø, Harstad & Bardufoss', 69.6492, 18.9553, 'gunung', 'Arctic Cathedral Tromsø|Harstad|Finnsnes|Skibotn (E8 ↔ Finlandia)', 0]
    ]),
    no_finnmark: bangun(P, 'Finnmark (Alta, Kirkenes & Nordkapp)', [
      ['no_fin_kota', 'Alta, Hammerfest, Honningsvåg (Nordkapp) & Kirkenes', 69.9689, 23.2716, 'gunung', 'Alta|Hammerfest|Honningsvåg (Nordkapp / North Cape)|Karasjok (↔ Utsjoki Finlandia)|Kirkenes', 0]
    ])
  };
  var A_NO = ['no_norwegia', 'Norwegia', DATA, null, { no_osl_kota: ['Central Jamaat-e Ahl-e Sunnat Oslo'] }, { luarNegeri: true, negara: 'no', penduduk: { no_oslo: 717000, no_akershus: 728000, no_ostfold: 312000, no_buskerud: 270000, no_innlandet: 376000, no_vestfold: 256000, no_telemark: 177000, no_agder: 319000, no_rogaland: 499000, no_vestland: 651000, no_moreogromsdal: 270000, no_trondelag: 482000, no_nordland: 243000, no_troms: 169000, no_finnmark: 75000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_NO);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_NO); }
})(typeof window !== 'undefined' ? window : this);
