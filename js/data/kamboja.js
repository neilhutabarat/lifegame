/* kamboja.js — Peta Wilayah Kamboja LENGKAP 25 Provinsi (24 Khet + Phnom Penh) -> Distrik (Krong/Srok/Khan) -> Sangkat/Khum/Phum.
   Menghubungkan Thailand (Poipet, O Smach, Pailin, Cham Yeam), Laos (Trapeang Kriel/Veun Kham), hingga Vietnam (Bavet/Moc Bai, Trapeang Phlong, Chrey Thom, Phnom Den, Prek Chak/Ha Tien & O Yadav). */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var KU = 'Kamboja Barat Laut & Angkor (7 Provinsi)';
  var KH_UTARA = {
    kh_banteaymeanchey: bangun(KU, 'Banteay Meanchey (Poipet–Sisophon · Gerbang Thailand AH1)', [
      ['kh_bmc_poipet', 'Krong Poipet (Pos Aranyaprathet) & O Chrov', 13.6584, 102.5625, 'kota', 'Poipet Border Gate (↔ Sa Kaeo Thailand AH1)|Phsar Kandal Poipet|Nimit|O Chrov|Kouk Kathin'],
      ['kh_bmc_sisophon', 'Serei Saophoan (Sisophon), Mongkol Borei & Thma Puok', 13.5859, 102.9737, 'mulus', 'Serei Saophoan|Banteay Chhmar (Thma Puok)|Mongkol Borei|Preah Netr Preah|Phnom Srok|Svay Chek']
    ]),
    kh_oddarmeanchey: bangun(KU, 'Oddar Meanchey (Samraong–Anlong Veng–O Smach)', [
      ['kh_omc_kota', 'Samraong, Anlong Veng & Chong Kal', 14.1818, 103.5176, 'perbukitan', 'Krong Samraong|O Smach Border (↔ Surin Thailand)|Anlong Veng|Choam (↔ Chong Sa-ngam)|Banteay Ampil|Chong Kal']
    ]),
    kh_pailin: bangun(KU, 'Pailin (Krong Pailin–Sala Krau)', [
      ['kh_pln_kota', 'Krong Pailin & Sala Krau (Pos Prom)', 12.8489, 102.6093, 'perbukitan', 'Pailin Sangkat Tuol Lvea|Phnom Yat|Bar Yakha|Sala Krau|Prom Border (↔ Chanthaburi Thailand)']
    ]),
    kh_battambang: bangun(KU, 'Battambang (Kota Sungai Sangkae)', [
      ['kh_bbm_kota', 'Krong Battambang, Sangkae & Ek Phnom', 13.0957, 103.2022, 'kota', 'Battambang Riverside (Svay Por)|Ratanak|Wat Kor|O Dambang (Bamboo Train)|Ek Phnom|Banan'],
      ['kh_bbm_luar', 'Thma Koul, Moung Ruessei & Kamrieng', 13.2680, 103.0520, 'mulus', 'Thma Koul|Bavel|Moung Ruessei|Kamrieng (↔ Pong Nam Ron TH)|Phnum Proek|Samlout']
    ]),
    kh_pursat: bangun(KU, 'Pursat (Tonle Sap Barat–Cardamom)', [
      ['kh_pst_kota', 'Krong Pursat, Krakor & Veal Veng', 12.5388, 103.9192, 'perbukitan', 'Pteah Prey Pursat|Kampong Luong (Floating Village)|Krakor|Kandieng|Phnom Kravanh|Veal Veng (Cardamom)']
    ]),
    kh_siemreap: bangun(KU, 'Siem Reap (Angkor Wat & Danau Tonle Sap)', [
      ['kh_rep_kota', 'Krong Siem Reap, Angkor Wat & Bakong', 13.3633, 103.8564, 'kota', 'Svay Dangkum (Pub Street)|Sala Kamraeuk|Angkor Wat|Angkor Thom (Bayon)|Prasat Bakong|Chong Khneas (Tonle Sap)'],
      ['kh_rep_luar', 'Banteay Srei, Svay Leu (Kulen) & Puok', 13.5989, 103.9631, 'perbukitan', 'Banteay Srei|Phnom Kulen (Svay Leu)|Puok|Kralanh|Chi Kraeng|Kampong Phluk']
    ]),
    kh_preahvihear: bangun(KU, 'Preah Vihear (Tbeng Meanchey & Candi Preah Vihear)', [
      ['kh_pvh_kota', 'Krong Preah Vihear, Choam Khsant & Rovieng', 13.8073, 104.9804, 'perbukitan', 'Tbeng Meanchey|Preah Vihear Cliff Temple|Choam Khsant|Kulen|Rovieng|Chhaeb|Chey Saen']
    ])
  };

  var KT = 'Kamboja Tengah & Ibu Kota Phnom Penh (9 Provinsi)';
  var KH_TENGAH = {
    kh_phnompenh: bangun(KT, 'Ibu Kota Phnom Penh (Khan Daun Penh–Chroy Changvar–Meanchey)', [
      ['kh_pnh_kota', 'Daun Penh, Chamkar Mon, 7 Makara & Tuol Kork', 11.5564, 104.9282, 'kota', 'Royal Palace & Sisowath Quay|Wat Phnom|BKK1 Chamkar Mon|Olympic 7 Makara|Tuol Kork|Phsar Thmei (Central Market)'],
      ['kh_pnh_luar', 'Sen Sok, Chroy Changvar, Meanchey & Por Sen Chey', 11.5880, 104.8830, 'kota', 'Sen Sok (AEON 2)|Chroy Changvar|Chbar Ampov|Meanchey|Por Sen Chey (Airport)|Prek Pnov']
    ]),
    kh_kandal: bangun(KT, 'Kandal (Ta Khmau–Kien Svay–Pos Chrey Thom)', [
      ['kh_kdl_kota', 'Ta Khmau, Kien Svay, Koh Thom & Angk Snuol', 11.4833, 104.9500, 'mulus', 'Krong Ta Khmau|Techo Airport Area|Kien Svay|Lvea Aem|Mukh Kampul|Koh Thom|Chrey Thom Border (↔ An Giang Vietnam)']
    ]),
    kh_kampongchhnang: bangun(KT, 'Kampong Chhnang (Keramik & Tonle Sap)', [
      ['kh_kcg_kota', 'Krong Kampong Chhnang, Baribo & Rolea B\'ier', 12.2500, 104.6667, 'mulus', 'Phsar Krom|Phnom Krang Dei Meas (Pottery)|Rolea B\'ier|Kampong Tralach|Baribo|Chol Kiri']
    ]),
    kh_kampongthom: bangun(KT, 'Kampong Thom (Sambor Prei Kuk UNESCO)', [
      ['kh_ktm_kota', 'Stung Saen, Prasat Sambor, Baray & Santuk', 12.7111, 104.8887, 'mulus', 'Krong Stung Saen|Sambor Prei Kuk Temples|Santuk|Baray|Stoung|Prasat Balangk|Sandan']
    ]),
    kh_kampongcham: bangun(KT, 'Kampong Cham (Jembatan Kizuna Mekong)', [
      ['kh_kch_kota', 'Krong Kampong Cham, Prey Chhor & Cheung Prey', 11.9934, 105.4635, 'kota', 'Kampong Cham Mekong Bridge|Wat Nokor Bachey|Koh Pen Bamboo Bridge|Cheung Prey (Skun Spider Town)|Batheay|Prey Chhor|Kang Meas']
    ]),
    kh_tboungkhmum: bangun(KT, 'Tboung Khmum (Suong–Memot–Pos Trapeang Phlong)', [
      ['kh_tbk_kota', 'Suong, Memot, Ponhea Kraek & Krouch Chhmar', 11.9150, 105.6560, 'mulus', 'Krong Suong|Tboung Khmum|Ponhea Kraek|Memot|Trapeang Phlong Border (↔ Xa Mat/Tay Ninh Vietnam)|Dambae|Krouch Chhmar']
    ]),
    kh_preyveng: bangun(KT, 'Prey Veng (Neak Loeung Mekong Bridge)', [
      ['kh_pvg_kota', 'Krong Prey Veng, Neak Loeung (Peam Ro) & Kamchay Mear', 11.4868, 105.3253, 'mulus', 'Krong Prey Veng|Neak Loeung (Tsubasa Bridge)|Peam Ro|Ba Phnum|Kamchay Mear|Banteay Chakrei Border']
    ]),
    kh_svayrieng: bangun(KT, 'Svay Rieng (Pos Bavet ↔ Moc Bai Vietnam AH1)', [
      ['kh_svr_bavet', 'Krong Bavet (Pos Moc Bai AH1), Svay Rieng & Chantrea', 11.0746, 106.1656, 'mulus', 'Bavet Border Terminal (↔ Moc Bai Vietnam AH1)|Krong Svay Rieng|Chiphu|Svay Teab|Chantrea|Romeas Haek|Kampong Rou']
    ]),
    kh_kampongspeu: bangun(KT, 'Kampong Speu (Udong–Kirirom–Phnom Aural)', [
      ['kh_ksp_kota', 'Chbar Mon, Udong, Phnom Sruoch & Kirirom', 11.4533, 104.5209, 'perbukitan', 'Krong Chbar Mon|Oudong Historic Capital|Phnom Sruoch (Kirirom National Park)|Kong Pisei|Samraong Tong|Aoral (Mt. Aural)']
    ])
  };

  var KS = 'Kamboja Pesisir & Timur Laut (9 Provinsi)';
  var KH_SELATAN_TIMUR = {
    kh_sihanoukville: bangun(KS, 'Preah Sihanouk (Sihanoukville–Koh Rong · Tol E4)', [
      ['kh_kos_kota', 'Sihanoukville, Otres, Ream & Koh Rong', 10.6275, 103.5221, 'pesisir', 'Serendipity & Ochheuteal|Otres Beach|Sihanoukville Autonomous Port|Ream Beach|Kampong Seila|Prey Nob|Koh Rong Pier', 1]
    ]),
    kh_kohkong: bangun(KS, 'Koh Kong (Pos Cham Yeam ↔ Trat–Pegunungan Cardamom)', [
      ['kh_kkz_kota', 'Khemarak Phoumin, Cham Yeam & Botum Sakor', 11.6153, 102.9838, 'pesisir', 'Khemarak Phoumin|Cham Yeam Border (↔ Hat Lek/Trat Thailand)|Tatai Falls|Koh Kong Island|Botum Sakor|Sre Ambel']
    ]),
    kh_kampot: bangun(KS, 'Kampot (Bokor–Lada Kampot–Pos Prek Chak ↔ Ha Tien)', [
      ['kh_kmp_kota', 'Krong Kampot, Phnom Bokor & Kampong Trach (Prek Chak)', 10.6104, 104.1815, 'pesisir', 'Kampot Old Market|Bokor Hill Station|Kampot Pepper Farms|Tuek Chhou|Kampong Trach|Prek Chak Border (↔ Ha Tien Vietnam)|Chhuk']
    ]),
    kh_kep: bangun(KS, 'Kep (Kep Crab Market & Koh Tonsay)', [
      ['kh_kep_kota', 'Krong Kep, Kep National Park & Damnak Chang\'aeur', 10.4833, 104.3167, 'pesisir', 'Kep Beach|Kep Crab Market|Kep National Park|Koh Tonsay (Rabbit Island Pier)|Damnak Chang\'aeur']
    ]),
    kh_takeo: bangun(KS, 'Takeo (Doun Kaev–Angkor Borei–Pos Phnom Den)', [
      ['kh_tko_kota', 'Doun Kaev, Bati (Ta Prohm), Angkor Borei & Kirivong', 10.9908, 104.7850, 'mulus', 'Krong Doun Kaev|Angkor Borei (Funan)|Phnom Chisor|Tonle Bati|Tram Kak|Kirivong|Phnom Den Border (↔ Chau Doc Vietnam)']
    ]),
    kh_kratie: bangun(KS, 'Kratie (Mekong Kampi Dolphins–Snuol)', [
      ['kh_krt_kota', 'Krong Kratie, Sambour, Chhloung & Snuol', 12.4881, 106.0188, 'mulus', 'Kratie Mekong Waterfront|Kampi Dolphin Pool|Koh Trong Island|Sambour (100-Pillar Pagoda)|Chhloung|Snuol (↔ Binh Phuoc Vietnam)']
    ]),
    kh_stungtreng: bangun(KS, 'Stung Treng (Pos Trapeang Kriel ↔ Veun Kham Laos)', [
      ['kh_stg_kota', 'Krong Stung Treng, Thalaborivat & Sesan', 13.5259, 105.9683, 'mulus', 'Stung Treng Mekong Confluence|Trapeang Kriel Border (↔ Veun Kham Laos)|Preah Rumkel (Sopheakmit Falls)|Thalaborivat|Sesan|Siem Pang']
    ]),
    kh_ratanakiri: bangun(KS, 'Ratanakiri (Banlung–Danau Kawah Yeak Laom–Pos O Yadav)', [
      ['kh_rtk_kota', 'Banlung, Lumphat & O Yadav (Gerbang Gia Lai)', 13.7394, 106.9873, 'gunung', 'Krong Banlung|Yeak Laom Volcanic Lake|Ka Chanh Falls|Lumphat|Voen Sai|O Yadav Border (↔ Le Thanh/Pleiku Vietnam)']
    ]),
    kh_mondulkiri: bangun(KS, 'Mondulkiri (Senmonorom–Air Terjun Bousra)', [
      ['kh_mdk_kota', 'Senmonorom, Pichrada (Bousra) & Keo Seima', 12.4558, 107.1881, 'gunung', 'Krong Senmonorom|Bousra Waterfall|Elephant Valley Project|Pech Chreada|Keo Seima|Dak Dam Border (↔ Dak Nong Vietnam)']
    ])
  };

  var PENDUDUK_KH = {
    kh_phnompenh: 2350000, kh_kandal: 1220000, kh_preyveng: 1080000, kh_siemreap: 1050000,
    kh_battambang: 1020000, kh_kampongcham: 910000, kh_takeo: 915000, kh_kampongspeu: 885000,
    kh_banteaymeanchey: 880000, kh_tboungkhmum: 790000, kh_kampongthom: 690000, kh_kampot: 605000,
    kh_kampongchhnang: 535000, kh_svayrieng: 530000, kh_pursat: 425000, kh_kratie: 385000,
    kh_sihanoukville: 325000, kh_oddarmeanchey: 268000, kh_preahvihear: 258000, kh_ratanakiri: 222000,
    kh_stungtreng: 168000, kh_kohkong: 132000, kh_mondulkiri: 94000, kh_pailin: 76000, kh_kep: 44000
  };
  var IBADAH_KH = {
    kh_pnh_kota: ['Wat Phnom', 'Silver Pagoda Royal Palace', 'Al-Serkal Mosque Phnom Penh'],
    kh_rep_kota: ['Angkor Wat', 'Wat Bo Siem Reap', 'Masjid Neakmah Siem Reap'],
    kh_kmp_kota: ['Masjid Nurul Iman Kampot']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_KH, { luarNegeri: true, negara: 'kh', penduduk: PENDUDUK_KH }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('kh_utara', 'Kamboja Barat Laut & Angkor (7 Provinsi)', KH_UTARA);
  daftar('kh_tengah', 'Kamboja Tengah & Phnom Penh (9 Provinsi)', KH_TENGAH);
  daftar('kh_selatan_timur', 'Kamboja Pesisir & Timur Laut (9 Provinsi)', KH_SELATAN_TIMUR);
})(typeof window !== 'undefined' ? window : this);
