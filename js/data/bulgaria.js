/* bulgaria.js — Peta Wilayah Republik Bulgaria LENGKAP 28/28 Oblast (Provinsi).
   Menghubungkan Turki (Kapitan Andreevo–Kapıkule), Yunani (Kulata–Promachonas), Makedonia Utara, Serbia (Kalotina–Gradina), dan Rumania (Ruse–Giurgiu & Vidin–Calafat). Zona waktu EET (UTC+2). */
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

  /* === 1. BULGARIA BARAT & SOFIA (9 Oblast) === */
  var BB = 'Bulgaria Barat & Pegunungan Balkan Barat (9 Oblast)';
  var BG_BARAT = {
    bg_sofia: bangun(BB, 'Sofia City (Ibu Kota · Vitosha & Alexander Nevsky)', [
      ['bg_sof_kota', 'Sofia Center, Vitosha Blvd & Kalotina (↔ Serbia)', 42.6977, 23.3219, 'kota', 'Vitosha Blvd|Alexander Nevsky Cathedral|Banya Bashi Mosque|Boyana Church']
    ]),
    bg_sofiaprov: bangun(BB, 'Sofia Province (Botevgrad, Borovets & Koprivshtitsa)', [
      ['bg_sfo_kota', 'Botevgrad, Samokov (Borovets) & Koprivshtitsa', 42.9069, 23.7917, 'gunung', 'Borovets Ski|Koprivshtitsa|Botevgrad|Kalotina Border (↔ Serbia)']
    ]),
    bg_pernik: bangun(BB, 'Pernik (Kota Industri Barat Sofia)', [
      ['bg_prn_kota', 'Pernik & Radomir', 42.6052, 23.0378, 'bukit', 'Pernik Krakra Fortress|Radomir|Tran Gorge']
    ]),
    bg_kyustendil: bangun(BB, 'Kyustendil (Biara Rila UNESCO & Gyueshevo ↔ Makedonia)', [
      ['bg_kyu_kota', 'Kyustendil, Dupnitsa & Rila Monastery', 42.2869, 22.6939, 'gunung', 'Rila Monastery (UNESCO)|Seven Rila Lakes|Kyustendil|Gyueshevo Border']
    ]),
    bg_blagoevgrad: bangun(BB, 'Blagoevgrad (Bansko Ski & Pos Kulata ↔ Yunani)', [
      ['bg_blg_kota', 'Blagoevgrad, Bansko, Sandanski & Kulata Border', 42.0209, 23.0943, 'gunung', 'Bansko Pirin Ski|Melnik|Sandanski|Kulata Border (↔ Promachonas Yunani)']
    ]),
    bg_vratsa: bangun(BB, 'Vratsa (Ngarai Iskar & Gua Ledenika)', [
      ['bg_vra_kota', 'Vratsa, Kozloduy & Oriahovo Danube Ferry', 43.2102, 23.5529, 'bukit', 'Vratsa Balkan|Ledenika Cave|Kozloduy|Oryahovo Ferry']
    ]),
    bg_montana: bangun(BB, 'Montana (Danube Lom & Pegunungan Balkan Barat)', [
      ['bg_mon_kota', 'Montana, Berkovitsa & Lom Danube Port', 43.4085, 23.2257, 'mulus', 'Montana|Lom Port|Berkovitsa|Chiprovtsi']
    ]),
    bg_vidin: bangun(BB, 'Vidin (Benteng Baba Vida & Jembatan Danube ↔ Calafat Rumania)', [
      ['bg_vid_kota', 'Vidin, Belogradchik Rocks & New Europe Bridge', 43.9962, 22.8679, 'mulus', 'Baba Vida Fortress|Belogradchik Rocks|Vidin–Calafat Bridge (↔ Rumania)']
    ]),
    bg_lovech: bangun(BB, 'Lovech (Jembatan Tertutup & Gua Devetashka)', [
      ['bg_lov_kota', 'Lovech, Troyan Monastery & Teteven', 43.1370, 24.7142, 'bukit', 'Lovech Covered Bridge|Devetashka Cave|Troyan Monastery|Apriltsi']
    ])
  };

  /* === 2. BULGARIA TENGAH & LEMBAH MAWAR (9 Oblast) === */
  var BT = 'Bulgaria Tengah, Thrace & Lembah Mawar (9 Oblast)';
  var BG_TENGAH = {
    bg_plovdiv: bangun(BT, 'Plovdiv (Kota Tua Romawi & Kapana)', [
      ['bg_plv_kota', 'Plovdiv Old Town, Nebet Tepe & Asenovgrad', 42.1354, 24.7453, 'kota', 'Plovdiv Roman Theatre|Kapana District|Bachkovo Monastery|Asenovgrad']
    ]),
    bg_pazardzhik: bangun(BT, 'Pazardzhik (Velingrad Spa & Danau Batak)', [
      ['bg_paz_kota', 'Pazardzhik, Velingrad & Panagyurishte', 42.1928, 24.3336, 'bukit', 'Pazardzhik|Velingrad Spa|Batak Lake|Panagyurishte']
    ]),
    bg_smolyan: bangun(BT, 'Smolyan (Pegunungan Rhodope & Pamporovo)', [
      ['bg_sml_kota', 'Smolyan, Pamporovo & Gua Devil\'s Throat', 41.5774, 24.7011, 'gunung', 'Pamporovo Ski|Trigrad Gorge|Shiroka Laka|Smolyan']
    ]),
    bg_kardzhali: bangun(BT, 'Kardzhali (Kota Kuno Perperikon & Makaza ↔ Yunani)', [
      ['bg_krd_kota', 'Kardzhali, Perperikon & Pos Makaza', 41.6338, 25.3777, 'bukit', 'Perperikon|Stone Mushrooms|Kardzhali Dam|Makaza Border']
    ]),
    bg_haskovo: bangun(BT, 'Haskovo (Svilengrad · Pos Kapitan Andreevo ↔ Kapıkule Turki)', [
      ['bg_hsk_kota', 'Haskovo, Svilengrad & Kapitan Andreevo ICP', 41.9344, 25.5556, 'tol', 'Haskovo|Svilengrad|Kapitan Andreevo (↔ Kapıkule Turki)|Mezek']
    ]),
    bg_starazagora: bangun(BT, 'Stara Zagora (Kazanlak Lembah Mawar & Buzludzha)', [
      ['bg_stz_kota', 'Stara Zagora, Kazanlak Rose Valley & Shipka', 42.4258, 25.6345, 'kota', 'Stara Zagora|Kazanlak Thracian Tomb|Shipka Pass|Buzludzha']
    ]),
    bg_gabrovo: bangun(BT, 'Gabrovo (Etar Open-Air Museum & Tryavna)', [
      ['bg_gab_kota', 'Gabrovo, Etar & Tryavna', 42.8742, 25.3187, 'bukit', 'Etar Ethnographic Museum|Bozhentsi|Tryavna|Sevlievo']
    ]),
    bg_velikotarnovo: bangun(BT, 'Veliko Tarnovo (Ibu Kota Kekaisaran Tsarevets)', [
      ['bg_vt_kota', 'Veliko Tarnovo Tsarevets, Arbanasi & Svishtov', 43.0757, 25.6172, 'bukit', 'Tsarevets Fortress|Arbanasi|Samovodska Charshiya|Svishtov Danube']
    ]),
    bg_pleven: bangun(BT, 'Pleven (Panorama Pleven & Dataran Danube)', [
      ['bg_ple_kota', 'Pleven Panorama & Kaylaka Park', 43.4170, 24.6067, 'mulus', 'Pleven Panorama|Kaylaka Park|Nikopol Danube|Cherven Bryag']
    ])
  };

  /* === 3. BULGARIA TIMUR, DANUBE & LAUT HITAM (10 Oblast) === */
  var BR = 'Bulgaria Timur, Danube & Pesisir Laut Hitam (10 Oblast)';
  var BG_TIMUR = {
    bg_varna: bangun(BR, 'Varna (Ibu Kota Maritim Laut Hitam & Golden Sands)', [
      ['bg_var_kota', 'Varna Sea Garden, Pelabuhan & Golden Sands', 43.2141, 27.9147, 'pesisir', 'Sea Garden Varna|Dormition Cathedral|Golden Sands|Aladzha Monastery']
    ]),
    bg_burgas: bangun(BR, 'Burgas (Nessebar UNESCO, Sunny Beach & Sozopol)', [
      ['bg_bur_kota', 'Burgas Port, Nessebar, Sunny Beach & Sozopol', 42.5048, 27.4626, 'pesisir', 'Burgas Sea Garden|Old Nessebar (UNESCO)|Sunny Beach|Sozopol']
    ]),
    bg_dobrich: bangun(BR, 'Dobrich (Balchik Palace & Tanjung Kaliakra)', [
      ['bg_dob_kota', 'Dobrich, Balchik & Kaliakra Cape', 43.5726, 27.8273, 'pesisir', 'Balchik Botanical Garden|Cape Kaliakra|Albena|Dobrich']
    ]),
    bg_shumen: bangun(BR, 'Shumen (Madara Rider UNESCO & Masjid Tombul)', [
      ['bg_shu_kota', 'Shumen, Tombul Mosque & Madara Horseman', 43.2712, 26.9361, 'mulus', 'Madara Rider (UNESCO)|Tombul Mosque|Pliska|Shumen Plateau']
    ]),
    bg_targovishte: bangun(BR, 'Targovishte (Popovo & Omurtag)', [
      ['bg_tar_kota', 'Targovishte, Popovo & Omurtag', 43.2512, 26.5721, 'mulus', 'Targovishte|Misionis|Popovo|Omurtag']
    ]),
    bg_razgrad: bangun(BR, 'Razgrad (Makam Thracian Sveshtari UNESCO)', [
      ['bg_raz_kota', 'Razgrad, Abritus & Sveshtari Tomb', 43.5337, 26.5241, 'mulus', 'Sveshtari Tomb (UNESCO)|Abritus|Ibrahim Pasha Mosque|Isperih']
    ]),
    bg_ruse: bangun(BR, 'Ruse (Danube Friendship Bridge ↔ Giurgiu Rumania)', [
      ['bg_rus_kota', 'Ruse Center, Basarbovo & Danube Bridge', 43.8356, 25.9657, 'kota', 'Danube Bridge (↔ Giurgiu Rumania)|Ruse Liberty Square|Ivanovo Rock Churches']
    ]),
    bg_silistra: bangun(BR, 'Silistra (Cagar Alam Srebarna UNESCO & Danube)', [
      ['bg_sil_kota', 'Silistra, Srebarna Biosphere & Tutrakan', 44.1147, 27.2672, 'mulus', 'Srebarna Lake (UNESCO)|Medzhidi Tabiya|Tutrakan|Pos Ostrov (↔ Rumania)']
    ]),
    bg_sliven: bangun(BR, 'Sliven (Tebing Biru Sinite Kamani)', [
      ['bg_sli_kota', 'Sliven, Kotel & Zheravna', 42.6817, 26.3229, 'bukit', 'Sinite Kamani|Zheravna Wooden Village|Kotel|Nova Zagora']
    ]),
    bg_yambol: bangun(BR, 'Yambol (Lesovo Border ↔ Turki)', [
      ['bg_yam_kota', 'Yambol, Elhovo & Lesovo Border', 42.4842, 26.5035, 'mulus', 'Yambol Bezisten|Kabile|Elhovo|Lesovo Border (↔ Hamzabeyli Turki)']
    ])
  };

  var PENDUDUK_BG = {
    bg_sofia: 1280000, bg_plovdiv: 635000, bg_varna: 432000, bg_burgas: 380000, bg_starazagora: 296000,
    bg_blagoevgrad: 292000, bg_sofiaprov: 231000, bg_pleven: 226000, bg_pazardzhik: 229000, bg_velikotarnovo: 207000,
    bg_haskovo: 211000, bg_ruse: 193000, bg_sliven: 172000, bg_vratsa: 152000, bg_dobrich: 150000,
    bg_shumen: 151000, bg_kardzhali: 141000, bg_lovech: 116000, bg_montana: 119000, bg_pernik: 114000,
    bg_yambol: 109000, bg_kyustendil: 111000, bg_razgrad: 103000, bg_gabrovo: 98000, bg_targovishte: 98000,
    bg_silistra: 97000, bg_smolyan: 96000, bg_vidin: 75000
  };
  var IBADAH_BG = {
    bg_sof_kota: ['Alexander Nevsky Cathedral Sofia', 'Banya Bashi Mosque Sofia'],
    bg_plv_kota: ['Dzhumaya Mosque Plovdiv', 'Bachkovo Monastery'],
    bg_shu_kota: ['Tombul Mosque Shumen']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_BG, { luarNegeri: true, negara: 'bg', penduduk: PENDUDUK_BG }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('bg_barat', 'Bulgaria Barat & Sofia (9 Oblast)', BG_BARAT);
  daftar('bg_tengah', 'Bulgaria Tengah & Thrace (9 Oblast)', BG_TENGAH);
  daftar('bg_timur', 'Bulgaria Timur, Danube & Laut Hitam (10 Oblast)', BG_TIMUR);
})(typeof window !== 'undefined' ? window : this);
