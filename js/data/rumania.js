/* rumania.js — Peta Wilayah Rumania LENGKAP 42/42 Wilayah Administratif Tingkat-1 (41 Județe + Municipiul București).
   Menghubungkan Bulgaria (Giurgiu–Ruse & Calafat–Vidin), Serbia (Porțile de Fier), Hungaria (Nădlac/Borș), Ukraina (Siret/Isaccea), dan Moldova (Albița/Sculeni). Zona waktu EET (UTC+2). */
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

  /* === 1. BUKARES, MUNTENIA & OLTENIA (16 Wilayah — Rumania Selatan) === */
  var RS = 'Rumania Selatan (Bukares–Muntenia–Oltenia · 16 Wilayah)';
  var RO_SELATAN = {
    ro_bukares: bangun(RS, 'Bucharest / București [Ibu Kota] (Lipscani & Parliament)', [
      ['ro_buh_kota', 'Bucharest Sector 1–6, Old Town Lipscani & Otopeni', 44.4268, 26.1025, 'kota', 'Old Town Lipscani|Palace of Parliament|Herăstrău Park|Otopeni']
    ]),
    ro_ilfov: bangun(RS, 'Ilfov (Sabuk Metropolitan & Snagov)', [
      ['ro_ilf_kota', 'Otopeni, Voluntari, Snagov & Mogoșoaia', 44.5356, 26.0772, 'tol', 'Mogoșoaia Palace|Snagov Lake|Otopeni|Buftea']
    ]),
    ro_giurgiu: bangun(RS, 'Giurgiu (Jembatan Danube ↔ Ruse Bulgaria)', [
      ['ro_grg_kota', 'Giurgiu Port & Friendship Bridge (↔ Ruse)', 43.9037, 25.9699, 'mulus', 'Danube Friendship Bridge (↔ Bulgaria)|Giurgiu Port|Comana Park']
    ]),
    ro_prahova: bangun(RS, 'Prahova (Ploiești, Istana Peleș Sinaia & Bușteni)', [
      ['ro_prh_kota', 'Ploiești, Sinaia (Peleș Castle) & Bușteni', 44.9462, 26.0254, 'gunung', 'Peleș Castle Sinaia|Ploiești|Bușteni Bucegi|Azuga']
    ]),
    ro_dambovita: bangun(RS, 'Dâmbovița (Menara Chindia Târgoviște)', [
      ['ro_dmb_kota', 'Târgoviște & Pucioasa', 44.9254, 25.4567, 'mulus', 'Chindia Tower Târgoviște|Princely Court|Pucioasa|Moreni']
    ]),
    ro_arges: bangun(RS, 'Argeș (Pitești, Curtea de Argeș & Transfăgărășan)', [
      ['ro_arg_kota', 'Pitești, Curtea de Argeș & Vidraru Dam', 44.8565, 24.8692, 'gunung', 'Pitești|Curtea de Argeș|Vidraru Dam (Transfăgărășan)|Poenari']
    ]),
    ro_buzau: bangun(RS, 'Buzău (Gunung Lumpur Berca)', [
      ['ro_buz_kota', 'Buzău, Berca Mud Volcanoes & Râmnicu Sărat', 45.1500, 26.8333, 'mulus', 'Berca Mud Volcanoes|Buzău|Râmnicu Sărat|Nehoiu']
    ]),
    ro_ialomita: bangun(RS, 'Ialomița (Slobozia & Tol Autostrada Soarelui)', [
      ['ro_ial_kota', 'Slobozia, Fetești & Urziceni', 44.5642, 27.3661, 'tol', 'Slobozia|Fetești Bridge|Urziceni|Amara']
    ]),
    ro_calarasi: bangun(RS, 'Călărași (Penyeberangan Danube ↔ Silistra Bulgaria)', [
      ['ro_cal_kota', 'Călărași, Oltenița & Feri Ostrov', 44.2050, 27.3336, 'mulus', 'Călărași|Chiciu–Ostrov Ferry (↔ Silistra Bulgaria)|Oltenița']
    ]),
    ro_teleorman: bangun(RS, 'Teleorman (Alexandria & Turnu Măgurele)', [
      ['ro_tel_kota', 'Alexandria, Roșiorii de Vede & Zimnicea', 43.9686, 25.3333, 'mulus', 'Alexandria|Zimnicea Danube|Turnu Măgurele|Roșiorii de Vede']
    ]),
    ro_dolj: bangun(RS, 'Dolj (Craiova & Jembatan Calafat ↔ Vidin Bulgaria)', [
      ['ro_dlj_kota', 'Craiova, Nicolae Romanescu Park & Calafat', 44.3302, 23.7949, 'kota', 'Craiova|Romanescu Park|Calafat–Vidin Bridge (↔ Bulgaria)|Băilești']
    ]),
    ro_olt: bangun(RS, 'Olt (Slatina & Caracal)', [
      ['ro_olt_kota', 'Slatina, Caracal & Corabia', 44.4304, 24.3642, 'mulus', 'Slatina|Caracal|Corabia Danube|Balș']
    ]),
    ro_valcea: bangun(RS, 'Vâlcea (Râmnicu Vâlcea, Biara Horezu & Olt Gorge)', [
      ['ro_vlc_kota', 'Râmnicu Vâlcea, Horezu (UNESCO) & Călimănești', 45.0997, 24.3693, 'gunung', 'Horezu Monastery (UNESCO)|Călimănești Cozia|Râmnicu Vâlcea|Transalpina']
    ]),
    ro_gorj: bangun(RS, 'Gorj (Târgu Jiu Brâncuși & Transalpina)', [
      ['ro_gor_kota', 'Târgu Jiu & Rânca Transalpina', 45.0378, 23.2747, 'gunung', 'Endless Column Târgu Jiu|Rânca Transalpina|Tismana|Motru']
    ]),
    ro_mehedinti: bangun(RS, 'Mehedinți (Drobeta-Turnu Severin & Iron Gates ↔ Serbia)', [
      ['ro_mhd_kota', 'Drobeta-Turnu Severin & Porțile de Fier', 44.6369, 22.6597, 'bukit', 'Iron Gates Dam (↔ Serbia)|Decebalus Rock Sculpture|Drobeta|Orșova']
    ]),
    ro_braila: bangun(RS, 'Brăila (Jembatan Gantung Danube Timur)', [
      ['ro_brl_kota', 'Brăila Port & Podul Brăila', 45.2692, 27.9575, 'mulus', 'Brăila Bridge|Brăila Old Center|Lacu Sărat|Însurăței']
    ])
  };

  /* === 2. MOLDAVIA & DOBROGEA (10 Județe — Rumania Timur & Laut Hitam) === */
  var RT = 'Rumania Timur (Dobrogea Laut Hitam & Moldavia · 10 Județe)';
  var RO_TIMUR = {
    ro_constanta: bangun(RT, 'Constanța (Pelabuhan Laut Hitam, Mamaia & Vama Veche)', [
      ['ro_cnt_kota', 'Constanța Port, Carol I Mosque & Mamaia', 44.1598, 28.6348, 'pesisir', 'Constanța Casino|Carol I Mosque|Mamaia Beach|Vama Veche (↔ Bulgaria)']
    ]),
    ro_tulcea: bangun(RT, 'Tulcea (Delta Danube UNESCO & Sulina)', [
      ['ro_tlc_kota', 'Tulcea, Sulina & Isaccea Ferry (↔ Ukraina)', 45.1667, 28.8000, 'pesisir', 'Danube Delta (UNESCO)|Sulina|Isaccea Ferry (↔ Orlivka Ukraina)|Măcin']
    ]),
    ro_galati: bangun(RT, 'Galați (Pelabuhan Sungai Danube & Giurgiulești ↔ Moldova)', [
      ['ro_gal_kota', 'Galați Port & Giurgiulești Border', 45.4353, 28.0080, 'kota', 'Galați Danube Promenade|Tecuci|Giurgiulești Border (↔ Moldova/Ukraina)']
    ]),
    ro_vrancea: bangun(RT, 'Vrancea (Focșani & Kebun Anggur Panciu)', [
      ['ro_vra_kota', 'Focșani, Panciu & Lepșa', 45.6967, 27.1833, 'bukit', 'Focșani Union Square|Panciu|Lepșa Cheile Tișiței|Adjud']
    ]),
    ro_bacau: bangun(RT, 'Bacău (Onești & Slănic-Moldova)', [
      ['ro_bac_kota', 'Bacău, Onești & Slănic-Moldova', 46.5670, 26.9146, 'mulus', 'Bacău|Slănic-Moldova Spa|Onești|Târgu Ocna Salt Mine']
    ]),
    ro_vaslui: bangun(RT, 'Vaslui (Pos Albița ↔ Leușeni Moldova)', [
      ['ro_vas_kota', 'Vaslui, Bârlad, Huși & Albița Border', 46.6407, 27.7276, 'mulus', 'Vaslui|Bârlad|Huși|Albița Border (↔ Moldova)']
    ]),
    ro_neamt: bangun(RT, 'Neamț (Piatra Neamț, Ngarai Bicaz & Benteng Neamț)', [
      ['ro_nmt_kota', 'Piatra Neamț, Bicaz Gorge & Târgu Neamț', 46.9275, 26.3708, 'gunung', 'Bicaz Gorge|Neamț Citadel|Piatra Neamț|Ceahlău']
    ]),
    ro_iasi: bangun(RT, 'Iași (Istana Kebudayaan & Pos Sculeni ↔ Moldova)', [
      ['ro_ias_kota', 'Iași Palace of Culture & Sculeni Border', 47.1585, 27.6014, 'kota', 'Palace of Culture Iași|Copou Park|Sculeni Border (↔ Moldova)|Pașcani']
    ]),
    ro_botosani: bangun(RT, 'Botoșani (Stânca-Costești ↔ Moldova)', [
      ['ro_bot_kota', 'Botoșani, Dorohoi & Stânca-Costești', 47.7487, 26.6695, 'mulus', 'Botoșani|Ipotești|Dorohoi|Stânca-Costești Border']
    ]),
    ro_suceava: bangun(RT, 'Suceava (Biara Bucovina UNESCO & Pos Siret ↔ Ukraina)', [
      ['ro_suc_kota', 'Suceava, Voroneț & Siret Border (↔ Chernivtsi Ukraina)', 47.6514, 26.2556, 'gunung', 'Voroneț Monastery (UNESCO)|Suceava Fortress|Siret Border (↔ Ukraina)|Vatra Dornei']
    ])
  };

  /* === 3. TRANSYLVANIA TENGAH (10 Județe) === */
  var TR = 'Transylvania (Brașov–Sibiu–Cluj-Napoca–Sighișoara · 10 Județe)';
  var RO_TRANSYLVANIA = {
    ro_brasov: bangun(TR, 'Brașov (Kastil Bran Dracula & Poiana Brașov)', [
      ['ro_brs_kota', 'Brașov Black Church, Bran Castle & Râșnov', 45.6580, 25.6012, 'gunung', 'Brașov Council Square|Bran Castle|Râșnov|Poiana Brașov|Făgăraș']
    ]),
    ro_covasna: bangun(TR, 'Covasna (Sfântu Gheorghe & Lembah Szekler)', [
      ['ro_cov_kota', 'Sfântu Gheorghe, Târgu Secuiesc & Balvanyos', 45.8636, 25.7875, 'gunung', 'Sfântu Gheorghe|Saint Anne Lake|Balvanyos|Covasna']
    ]),
    ro_harghita: bangun(TR, 'Harghita (Miercurea Ciuc & Danau Merah Lacu Roșu)', [
      ['ro_har_kota', 'Miercurea Ciuc, Odorheiu Secuiesc & Praid', 46.3595, 25.8016, 'gunung', 'Lacu Roșu|Praid Salt Mine|Miercurea Ciuc|Sovata Border']
    ]),
    ro_mures: bangun(TR, 'Mureș (Târgu Mureș & Kota Tua Sighișoara UNESCO)', [
      ['ro_mur_kota', 'Târgu Mureș, Sighișoara Citadel & Sovata', 46.5386, 24.5514, 'bukit', 'Sighișoara Citadel (UNESCO)|Târgu Mureș Palace|Sovata Bear Lake|Reghin']
    ]),
    ro_sibiu: bangun(TR, 'Sibiu (Kota Tua Abad Pertengahan & Transfăgărășan Utara)', [
      ['ro_sib_kota', 'Sibiu Big Square, Astra Museum & Bâlea Lake', 45.7983, 24.1256, 'gunung', 'Sibiu Piața Mare|Bridge of Lies|Bâlea Lake|Mediaș']
    ]),
    ro_alba: bangun(TR, 'Alba (Benteng Bintang Alba Iulia)', [
      ['ro_alb_kota', 'Alba Iulia Citadel, Sebeș & Roșia Montană', 46.0733, 23.5805, 'bukit', 'Alba Carolina Citadel|Sebeș|Aiud|Scărișoara Ice Cave']
    ]),
    ro_hunedoara: bangun(TR, 'Hunedoara (Kastil Corvin & Sarmizegetusa)', [
      ['ro_hun_kota', 'Deva, Hunedoara Corvin Castle & Petroșani', 45.7697, 22.9056, 'gunung', 'Corvin Castle|Deva Fortress|Sarmizegetusa Regia|Petroșani']
    ]),
    ro_cluj: bangun(TR, 'Cluj (Cluj-Napoca & Tambang Garam Turda)', [
      ['ro_clj_kota', 'Cluj-Napoca Union Square & Salina Turda', 46.7712, 23.6236, 'kota', 'Cluj-Napoca|Salina Turda|Dej|Huedin']
    ]),
    ro_bistrita: bangun(TR, 'Bistrița-Năsăud (Celah Tihuța Pegunungan Carpathia)', [
      ['ro_bis_kota', 'Bistrița, Colibița Lake & Tihuța Pass', 47.1332, 24.5001, 'gunung', 'Bistrița|Colibița Lake|Tihuța Pass|Năsăud']
    ]),
    ro_salaj: bangun(TR, 'Sălaj (Zalău & Benteng Romawi Porolissum)', [
      ['ro_sal_kota', 'Zalău, Jibou & Porolissum', 47.1833, 23.0500, 'bukit', 'Zalău|Porolissum|Jibou Botanical Garden|Șimleu Silvaniei']
    ])
  };

  /* === 4. BANAT, CRIȘANA & MARAMUREȘ (6 Județe — Rumania Barat ↔ Hungaria) === */
  var RB = 'Rumania Barat (Timișoara–Oradea–Maramureș · 6 Județe)';
  var RO_BARAT = {
    ro_timis: bangun(RB, 'Timiș (Timișoara — Ibu Kota Budaya Eropa)', [
      ['ro_tim_kota', 'Timișoara Victory Square, Lugoj & Moravița (↔ Serbia)', 45.7489, 21.2087, 'kota', 'Timișoara Union Square|Lugoj|Moravița Border (↔ Serbia)|Jimbolia']
    ]),
    ro_caras: bangun(RB, 'Caraș-Severin (Reșița, Air Terjun Bigăr & Băile Herculane)', [
      ['ro_car_kota', 'Reșița, Băile Herculane & Nera Gorge', 45.3000, 21.8833, 'gunung', 'Băile Herculane|Cheile Nerei|Reșița|Oravița']
    ]),
    ro_arad: bangun(RB, 'Arad (Pos Nădlac A1 ↔ Szeged Hungaria)', [
      ['ro_ard_kota', 'Arad City & Nădlac Motorway Border (↔ Hungaria)', 46.1866, 21.3123, 'tol', 'Arad Fortress|Nădlac A1 Border (↔ Szeged Hungaria)|Lipova']
    ]),
    ro_bihor: bangun(RB, 'Bihor (Oradea Art Nouveau & Pos Borș ↔ Debrecen Hungaria)', [
      ['ro_bih_kota', 'Oradea, Băile Felix & Borș Border (↔ Hungaria)', 47.0465, 21.9189, 'kota', 'Oradea Black Eagle Palace|Băile Felix|Borș A3 Border (↔ Hungaria)|Apuseni']
    ]),
    ro_satumare: bangun(RB, 'Satu Mare (Pos Petea ↔ Hungaria & Halmeu ↔ Ukraina)', [
      ['ro_sat_kota', 'Satu Mare, Carei & Petea Border', 47.8017, 22.8576, 'mulus', 'Satu Mare|Carei Károlyi Castle|Petea Border (↔ Hungaria)|Negrești-Oaș']
    ]),
    ro_maramures: bangun(RB, 'Maramureș (Baia Mare, Gereja Kayu UNESCO & Merry Cemetery)', [
      ['ro_mar_kota', 'Baia Mare, Sighetu Marmației & Săpânța', 47.6567, 23.5850, 'gunung', 'Baia Mare|Merry Cemetery Săpânța|Bârsana Wooden Church|Sighet (↔ Ukraina)']
    ])
  };

  var PENDUDUK_RO = {
    ro_bukares: 1716000, ro_iasi: 760000, ro_cluj: 679000, ro_prahova: 695000, ro_timis: 650000,
    ro_constanta: 655000, ro_suceava: 642000, ro_dolj: 599000, ro_bacau: 601000, ro_brasov: 546000,
    ro_arges: 569000, ro_bihor: 551000, ro_ilfov: 542000, ro_mures: 518000, ro_galati: 496000,
    ro_dambovita: 479000, ro_maramures: 452000, ro_neamt: 454000, ro_buzau: 404000, ro_arad: 410000,
    ro_sibiu: 388000, ro_olt: 383000, ro_botosani: 392000, ro_vaslui: 374000, ro_valcea: 341000,
    ro_vrancea: 335000, ro_satumare: 330000, ro_hunedoara: 361000, ro_alba: 325000, ro_teleorman: 323000,
    ro_gorj: 314000, ro_braila: 281000, ro_harghita: 291000, ro_calarasi: 283000, ro_bistrita: 295000,
    ro_giurgiu: 262000, ro_ialomita: 250000, ro_caras: 246000, ro_mehedinti: 234000, ro_salaj: 212000,
    ro_covasna: 200000, ro_tulcea: 193000
  };
  var IBADAH_RO = {
    ro_buh_kota: ['People\'s Salvation Cathedral Bucharest', 'Stavropoleos Monastery'],
    ro_cnt_kota: ['Carol I Mosque Constanța'],
    ro_brs_kota: ['Black Church Brașov'],
    ro_suc_kota: ['Voroneț Monastery (UNESCO)']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_RO, { luarNegeri: true, negara: 'ro', penduduk: PENDUDUK_RO }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ro_selatan', 'Rumania Selatan: Bukares, Muntenia & Oltenia (16 Wilayah)', RO_SELATAN);
  daftar('ro_timur', 'Rumania Timur: Dobrogea & Moldavia (10 Județe)', RO_TIMUR);
  daftar('ro_transylvania', 'Rumania Tengah: Transylvania (10 Județe)', RO_TRANSYLVANIA);
  daftar('ro_barat', 'Rumania Barat: Banat, Crișana & Maramureș (6 Județe)', RO_BARAT);
})(typeof window !== 'undefined' ? window : this);
