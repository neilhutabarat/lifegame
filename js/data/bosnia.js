/* bosnia.js — Peta Wilayah Bosnia & Herzegovina LENGKAP (10 Kanton Federasi BiH + Republika Srpska + Distrik Brčko = 12 Entitas Tingkat-1).
   Menghubungkan Serbia (Zvornik/Višegrad), Montenegro (Šćepan Polje/Trebinje), dan Kroasia (Gradiška/Neum/Metković). Zona waktu CET (UTC+1). */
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

  var BF = 'Federasi Bosnia & Herzegovina (10 Kanton)';
  var BA_FBIH = {
    ba_sarajevo: bangun(BF, 'Kanton Sarajevo (Ibu Kota · Baščaršija & Pegunungan Olimpik)', [
      ['ba_sjj_kota', 'Baščaršija, Latin Bridge, Ilidža & Bjelašnica', 43.8563, 18.4131, 'kota', 'Baščaršija|Gazi Husrev-beg Mosque|Latin Bridge|Vrelo Bosne|Bjelašnica']
    ]),
    ba_tuzla: bangun(BF, 'Kanton Tuzla (Danau Garam Pannonian)', [
      ['ba_tuz_kota', 'Tuzla, Pannonian Lakes & Gradačac', 44.5384, 18.6671, 'kota', 'Tuzla Pannonian Lakes|Gradačac Castle|Srebrenik|Lukavac']
    ]),
    ba_zenica: bangun(BF, 'Kanton Zenica–Doboj (Visoko Piramida & Koridor Vc)', [
      ['ba_zen_kota', 'Zenica, Visoko & Tešanj', 44.2017, 17.9040, 'tol', 'Zenica|Visoko|Kakanj|Tešanj Fortress']
    ]),
    ba_tengah: bangun(BF, 'Kanton Bosnia Tengah (Travnik & Air Terjun Jajce)', [
      ['ba_trv_kota', 'Travnik Colored Mosque, Jajce & Vlašić', 44.2264, 17.6658, 'gunung', 'Travnik Fortress|Šarena Džamija|Jajce Waterfall|Vlašić']
    ]),
    ba_herzegovina: bangun(BF, 'Kanton Herzegovina–Neretva (Mostar Stari Most & Pesisir Neum)', [
      ['ba_mos_kota', 'Mostar Stari Most, Blagaj Tekija & Neum Adriatic', 43.3438, 17.8078, 'pesisir', 'Stari Most Mostar (UNESCO)|Blagaj Tekija|Počitelj|Neum Adriatic Coast']
    ]),
    ba_una_sana: bangun(BF, 'Kanton Una–Sana (Bihać & Air Terjun Štrbački Buk)', [
      ['ba_bih_kota', 'Bihać, Una National Park & Cazin', 44.8120, 15.8708, 'gunung', 'Štrbački Buk Una|Bihać Kapetanova Kula|Ostrožac Castle|Velika Kladuša']
    ]),
    ba_podrinje: bangun(BF, 'Kanton Bosnian-Podrinje (Goražde Lembah Drina)', [
      ['ba_gor_kota', 'Goražde & Lembah Sungai Drina', 43.6680, 18.9756, 'bukit', 'Goražde|Drina Bridge|Ustikolina']
    ]),
    ba_posavina: bangun(BF, 'Kanton Posavina (Orašje ↔ Kroasia)', [
      ['ba_ora_kota', 'Orašje, Odžak & Jembatan Sungai Sava', 45.0333, 18.6933, 'mulus', 'Orašje Sava Bridge|Odžak|Domaljevac']
    ]),
    ba_herzegovina_brt: bangun(BF, 'Kanton Herzegovina Barat (Široki Brijeg & Ljubuški Kravica)', [
      ['ba_ljb_kota', 'Široki Brijeg, Ljubuški (Kravica Falls) & Posušje', 43.3829, 17.5942, 'bukit', 'Kravica Waterfalls|Široki Brijeg|Grude|Posušje']
    ]),
    ba_canton10: bangun(BF, 'Kanton 10 / Livno (Livno, Tomislavgrad & Kupres)', [
      ['ba_liv_kota', 'Livno, Kupres Ski & Danau Buško', 43.8269, 17.0075, 'gunung', 'Livno Wild Horses|Buško Lake|Kupres|Tomislavgrad']
    ])
  };

  var BR = 'Republika Srpska & Distrik Brčko (2 Entitas)';
  var BA_RS_BRCKO = {
    ba_banjaluka: bangun(BR, 'Republika Srpska (Banja Luka, Bijeljina, Višegrad & Trebinje)', [
      ['ba_bnx_kota', 'Banja Luka Kastel, Doboj & Gradiška (↔ Kroasia)', 44.7722, 17.1910, 'kota', 'Kastel Fortress Banja Luka|Vrbas Canyon|Gradiška Border (↔ Kroasia)|Doboj'],
      ['ba_vsg_timur', 'Bijeljina, Višegrad (Jembatan Drina UNESCO) & Trebinje', 43.7826, 19.2926, 'gunung', 'Mehmed Paša Sokolović Bridge Višegrad|Trebinje|Bijeljina|Sutjeska Park']
    ]),
    ba_brcko: bangun(BR, 'Distrik Brčko (Pelabuhan Sungai Sava)', [
      ['ba_brc_kota', 'Brčko Center & Jembatan Gunja (↔ Kroasia)', 44.8728, 18.8083, 'mulus', 'Brčko City Hall|Sava Port|Gunja Bridge (↔ Kroasia)']
    ])
  };

  var PENDUDUK_BA = {
    ba_banjaluka: 1120000, ba_tuzla: 445000, ba_sarajevo: 420000, ba_zenica: 364000,
    ba_una_sana: 273000, ba_tengah: 254000, ba_herzegovina: 222000, ba_herzegovina_brt: 94000,
    ba_canton10: 84000, ba_brcko: 83000, ba_posavina: 43000, ba_podrinje: 23000
  };
  var IBADAH_BA = {
    ba_sjj_kota: ['Gazi Husrev-beg Mosque Sarajevo', 'Emperor\'s Mosque Sarajevo'],
    ba_mos_kota: ['Koski Mehmed Pasha Mosque Mostar'],
    ba_bnx_kota: ['Ferhadija Mosque Banja Luka']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_BA, { luarNegeri: true, negara: 'ba', penduduk: PENDUDUK_BA }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ba_fbih', 'Federasi Bosnia & Herzegovina (10 Kanton)', BA_FBIH);
  daftar('ba_rs_brcko', 'Republika Srpska & Distrik Brčko (2 Entitas)', BA_RS_BRCKO);
})(typeof window !== 'undefined' ? window : this);
