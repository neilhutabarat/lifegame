/* thailand.js — Peta Wilayah Thailand rinci per Wilayah (Region) -> Changwat -> Amphoe -> Tambon/Muban.
   Menggunakan ID th_* agar terintegrasi dengan Travel, Imigrasi (KK_LN), & rute darat AH1/AH2/AH18 ke Myanmar. */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var S = 'Thailand Selatan';
  var TH_SELATAN = {
    th_songkhla: bangun(S, 'Changwat Songkhla', [
      ['th_skl_mueang', 'Mueang Songkhla', 7.1898, 100.5954, 'pesisir', 'Bo Yang|Khao Rup Chang|Ko Yo|Phawong|Thung Wang'],
      ['th_skl_hatyai', 'Hat Yai', 7.0086, 100.4747, 'kota', 'Hat Yai|Kho Hong|Khlong Hae|Khu Tao|Thung Yai|Ban Phru'],
      ['th_skl_sadao', 'Sadao & Danok (Pos Bukit Kayu Hitam)', 6.6389, 100.4256, 'mulus', 'Sadao|Samnak Kham (Danok)|Padang Besar TH|Prik|Thung Mo|Khao Mi Kiat'],
      ['th_skl_chana', 'Chana & Thepha', 6.9125, 100.7422, 'pesisir', 'Ban Na|Taling Chan|Sakom|Thepha|Pak Bang|Lam Phlai']
    ]),
    th_satun: bangun(S, 'Changwat Satun', [
      ['th_stn_mueang', 'Mueang Satun', 6.6238, 100.0673, 'pesisir', 'Phiman|Khlong Khut|Ban Khuan|Tammalang (Feri Langkawi)|Ko Sarai'],
      ['th_stn_khuandon', 'Khuan Don & La-ngu (Pos Wang Kelian)', 6.7875, 100.1180, 'perbukitan', 'Khuan Don|Wang Prachan (Pos Wang Kelian)|Ya Roi|Kamphaeng|Pak Nam (Pak Bara)|Ko Lipe']
    ]),
    th_yala: bangun(S, 'Changwat Yala', [
      ['th_yla_mueang', 'Mueang Yala', 6.5411, 101.2803, 'kota', 'Sateng|Sateng Nok|Lam Mai|Tha Sap|Budi|Yupo'],
      ['th_yla_betong', 'Betong (Pos Pengkalan Hulu)', 5.7745, 101.0725, 'perbukitan', 'Betong|Yarom|Tano Maero|Aiyoeweng|Than Nam Thip'],
      ['th_yla_bannang', 'Bannang Sata & Yaha', 6.2650, 101.2650, 'perbukitan', 'Bannang Sata|Bacho|Khuan Nori|Yaha|Tachi']
    ]),
    th_narathiwat: bangun(S, 'Changwat Narathiwat', [
      ['th_nrw_mueang', 'Mueang Narathiwat', 6.4255, 101.8253, 'pesisir', 'Bang Nak|Khok Khian|Lamphu|Kaluwo|Manang Tayo'],
      ['th_nrw_kolok', 'Su-ngai Kolok (Pos Rantau Panjang)', 6.0297, 101.9658, 'kota', 'Su-ngai Kolok|Pasemas|Muno|Puyo'],
      ['th_nrw_takbai', 'Tak Bai & Waeng', 6.2597, 102.0547, 'pesisir', 'Chehe (Feri Pengkalan Kubor)|Phraiwan|Ko Sathon|Waeng|Lochut (Buketa)']
    ]),
    th_pattani: bangun(S, 'Changwat Pattani', [
      ['th_ptn_mueang', 'Mueang Pattani', 6.8695, 101.2505, 'pesisir', 'Sabarang|Anoru|Chabang Tiko|Rusamelae|Bana'],
      ['th_ptn_nongchik', 'Nong Chik & Sai Buri', 6.8430, 101.1780, 'mulus', 'Tuyong|Bo Thong|Taluban|Palas|Kapho']
    ]),
    th_phatthalung: bangun(S, 'Changwat Phatthalung', [
      ['th_plg_mueang', 'Mueang Phatthalung', 7.6167, 100.0740, 'mulus', 'Khuha Sawan|Khao Chiak|Lampam|Tamnan|Khuan Maphrao'],
      ['th_plg_khuankhanun', 'Khuan Khanun & Kong Ra', 7.7347, 100.0080, 'mulus', 'Khuan Khanun|Thale Noi|Makok Nuea|Phanom Wang|Kong Ra']
    ]),
    th_trang: bangun(S, 'Changwat Trang', [
      ['th_trg_mueang', 'Mueang Trang', 7.5645, 99.6239, 'kota', 'Thap Thiang|Ban Pho|Na Ta Luang|Khok Lo|Bang Rak'],
      ['th_trg_kantang', 'Kantang & Sikao', 7.4058, 99.5150, 'pesisir', 'Kantang|Ko Libong|Bang Mak|Mai Fat|Pak Meng']
    ]),
    th_nakhonsi: bangun(S, 'Changwat Nakhon Si Thammarat', [
      ['th_nst_mueang', 'Mueang Nakhon Si Thammarat', 8.4304, 99.9631, 'kota', 'Nai Mueang|Tha Wang|Khlang|Pak Nakhon|Pho Sadet'],
      ['th_nst_thungsong', 'Thung Song & Sichon', 8.1647, 99.6808, 'mulus', 'Pak Phraek|Chamai|Thung Song|Sichon|Thung Prang|Khanom']
    ]),
    th_krabi: bangun(S, 'Changwat Krabi', [
      ['th_krb_mueang', 'Mueang Krabi & Ao Nang', 8.0863, 98.9063, 'pesisir', 'Pak Nam|Krabi Yai|Ao Nang|Nong Thale|Railay|Ko Phi Phi'],
      ['th_krb_lanta', 'Ko Lanta & Khlong Thom', 7.6130, 99.0430, 'pesisir', 'Sala Dan|Ko Lanta Yai|Khlong Thom Tai|Khlong Phon', 1]
    ]),
    th_phuket: bangun(S, 'Changwat Phuket', [
      ['th_hkt_mueang', 'Mueang Phuket', 7.8804, 98.3923, 'kota', 'Talat Yai|Talat Nuea|Ratsada|Wichit|Chalong|Rawai|Kata-Karon'],
      ['th_hkt_kathu', 'Kathu (Patong) & Thalang', 7.8965, 98.3020, 'pesisir', 'Patong|Kamala|Kathu|Thep Krasattri|Choeng Thale|Mai Khao']
    ]),
    th_surat: bangun(S, 'Changwat Surat Thani', [
      ['th_srt_mueang', 'Mueang Surat Thani & Phunphin', 9.1382, 99.3217, 'kota', 'Talat|Bang Kung|Makham Tia|Tha Kham (Phunphin)|Wat Pradu'],
      ['th_srt_samui', 'Don Sak & Ko Samui', 9.3120, 99.6900, 'pesisir', 'Don Sak|Na Thon|Bo Phut (Chaweng)|Maret (Lamai)|Ko Pha-ngan']
    ]),
    th_chumphon: bangun(S, 'Changwat Chumphon', [
      ['th_cpn_mueang', 'Mueang Chumphon', 10.4930, 99.1800, 'pesisir', 'Tha Taphao|Bang Mak|Pak Nam Chumphon|Thung Kha|Na Thung'],
      ['th_cpn_langsuan', 'Lang Suan & Tha Sae', 9.9460, 99.0780, 'mulus', 'Lang Suan|Pak Nam Lang Suan|Tha Sae|Sawi|Pathio']
    ])
  };

  var C = 'Thailand Tengah';
  var TH_TENGAH = {
    th_prachuap: bangun(C, 'Changwat Prachuap Khiri Khan', [
      ['th_pkn_mueang', 'Mueang Prachuap Khiri Khan', 11.8126, 99.7973, 'pesisir', 'Prachuap Khiri Khan|Ao Noi|Ko Lak|Khlong Wan|Dan Singkhon'],
      ['th_pkn_huahin', 'Hua Hin & Pran Buri', 12.5684, 99.9577, 'pesisir', 'Hua Hin|Nong Kae|Hin Lek Fai|Pran Buri|Pak Nam Pran|Kui Buri']
    ]),
    th_phetchaburi: bangun(C, 'Changwat Phetchaburi', [
      ['th_pbi_mueang', 'Mueang Phetchaburi & Cha-am', 13.1119, 99.9398, 'mulus', 'Khlong Kra Saeng|Tha Rap|Cha-am|Bang Kao|Khao Yoi|Kaeng Krachan']
    ]),
    th_samutsongkhram: bangun(C, 'Changwat Samut Songkhram & Sakhon', [
      ['th_skm_mueang', 'Mueang Samut Songkhram (Amphawa)', 13.4146, 100.0026, 'pesisir', 'Mae Klong|Amphawa|Bang Nok Khwaek|Maha Chai|Om Noi|Krathum Baen']
    ]),
    th_bangkok: bangun(C, 'Bangkok (Krung Thep Maha Nakhon)', [
      ['th_bkk_phranakhon', 'Phra Nakhon, Siam & Silom', 13.7563, 100.5018, 'kota', 'Phra Borom Maha Ratchawang|Khao San|Yaowarat (Samphanthawong)|Pathum Wan (Siam)|Si Lom|Bang Rak|Sathon'],
      ['th_bkk_sukhumvit', 'Sukhumvit & Khlong Toei', 13.7367, 100.5600, 'kota', 'Khlong Toei|Asok|Phrom Phong|Thong Lo|Ekkamai|Phra Khanong|Bang Na'],
      ['th_bkk_chatuchak', 'Chatuchak & Don Mueang', 13.8282, 100.5597, 'kota', 'Chatuchak (Mo Chit)|Lat Yao|Bang Sue (Krung Thep Aphiwat)|Lat Phrao|Don Mueang|Lak Si'],
      ['th_bkk_thonburi', 'Thon Buri & Lat Krabang', 13.7200, 100.4850, 'kota', 'Bangkok Noi|Thon Buri|Bang Khae|Lat Krabang|Min Buri|Nong Chok']
    ]),
    th_nonthaburi: bangun(C, 'Changwat Nonthaburi & Pathum Thani', [
      ['th_ntb_mueang', 'Nonthaburi & Rangsit', 13.8622, 100.5144, 'kota', 'Suan Yai|Talat Khwan|Pak Kret|Ko Kret|Prachathipat (Rangsit)|Khlong Luang']
    ]),
    th_samutprakan: bangun(C, 'Changwat Samut Prakan', [
      ['th_spk_mueang', 'Samut Prakan & Suvarnabhumi', 13.5991, 100.5998, 'kota', 'Pak Nam|Bang Pu|Racha Thewa (Suvarnabhumi)|Bang Phli|Phra Pradaeng']
    ]),
    th_nakhonpathom: bangun(C, 'Changwat Nakhon Pathom', [
      ['th_npt_mueang', 'Mueang Nakhon Pathom', 13.8199, 100.0443, 'kota', 'Phra Pathom Chedi|Sanam Chan|Salaya|Sam Phran|Kamphaeng Saen|Nakhon Chai Si']
    ]),
    th_ayutthaya: bangun(C, 'Changwat Phra Nakhon Si Ayutthaya', [
      ['th_aya_mueang', 'Phra Nakhon Si Ayutthaya', 14.3532, 100.5684, 'kota', 'Pratu Chai|Ho Rattanachai|Klong Suan Phlu|Bang Pa-in|Wang Noi|Uthai']
    ]),
    th_saraburi: bangun(C, 'Changwat Saraburi', [
      ['th_sri_mueang', 'Mueang Saraburi', 14.5289, 100.9101, 'mulus', 'Pak Phriao|Kaeng Khoi|Phra Phutthabat|Muak Lek|Nong Khae']
    ]),
    th_nakhonsawan: bangun(C, 'Changwat Nakhon Sawan', [
      ['th_nsn_mueang', 'Mueang Nakhon Sawan', 15.7047, 100.1372, 'kota', 'Pak Nam Pho|Wat Sai|Nakhon Sawan Tok|Takhli|Lat Yao|Chum Saeng']
    ])
  };

  var W = 'Thailand Barat (Koridor AH1)';
  var TH_BARAT = {
    th_kanchanaburi: bangun(W, 'Changwat Kanchanaburi', [
      ['th_kcb_mueang', 'Mueang Kanchanaburi', 14.0228, 99.5328, 'mulus', 'Ban Nuea|Pak Phraek|Tha Makham (River Kwai)|Tha Muang|Sai Yok'],
      ['th_kcb_sangkhla', 'Sangkhla Buri (Three Pagodas)', 15.1558, 98.4525, 'perbukitan', 'Nong Lu|Wang Ka|Laiwo|Phra Chedi Sam Ong (Three Pagodas Pass)|Thong Pha Phum']
    ]),
    th_suphanburi: bangun(W, 'Changwat Suphan Buri', [
      ['th_spb_mueang', 'Mueang Suphan Buri', 14.4745, 100.1177, 'mulus', 'Tha Phi Liang|Rua Yai|U Thong|Sam Chuk|Doem Bang Nang Buat']
    ]),
    th_chainat: bangun(W, 'Changwat Chai Nat & Uthai Thani', [
      ['th_cnt_mueang', 'Chai Nat & Uthai Thani', 15.1852, 100.1251, 'mulus', 'Nai Mueang|Manorom|Sankhaburi|Uthai Mai|Nong Chang']
    ]),
    th_kamphaengphet: bangun(W, 'Changwat Kamphaeng Phet', [
      ['th_kpt_mueang', 'Mueang Kamphaeng Phet', 16.4828, 99.5227, 'mulus', 'Nai Mueang|Nong Pling|Nakhon Chum|Khlong Khlung|Khanu Woralaksaburi']
    ]),
    th_tak: bangun(W, 'Changwat Tak (Mae Sot — Gerbang Myanmar)', [
      ['th_tak_mueang', 'Mueang Tak', 16.8840, 99.1259, 'perbukitan', 'Rahaeng|Nong Luang|Mai Ngam|Wang Hin|Sam Ngao (Bhumibol Dam)'],
      ['th_tak_maesot', 'Mae Sot (Friendship Bridge — Myawaddy)', 16.7128, 98.5705, 'perbukitan', 'Mae Sot|Tha Sai Luat (Rim Moei / Jembatan 1)|Mae Pa (Jembatan 2 AH1)|Mae Ku|Phop Phra|Mae Ramat']
    ])
  };

  var N = 'Thailand Utara';
  var TH_UTARA = {
    th_sukhothai: bangun(N, 'Changwat Sukhothai', [
      ['th_skt_mueang', 'Mueang Sukhothai', 17.0056, 99.8264, 'mulus', 'Thani|Mueang Kao (Taman Sejarah)|Ban Kluai|Sawankhalok|Si Satchanalai']
    ]),
    th_phitsanulok: bangun(N, 'Changwat Phitsanulok', [
      ['th_plk_mueang', 'Mueang Phitsanulok', 16.8211, 100.2659, 'kota', 'Nai Mueang|Aranyik|Hua Ro|Wang Thong|Bang Rakam']
    ]),
    th_lampang: bangun(N, 'Changwat Lampang', [
      ['th_lpg_mueang', 'Mueang Lampang', 18.2888, 99.4908, 'perbukitan', 'Suan Dok|Hua Wiang|Sop Tui|Ko Kha|Thoen|Ngao']
    ]),
    th_chiangmai: bangun(N, 'Changwat Chiang Mai', [
      ['th_cnx_mueang', 'Mueang Chiang Mai', 18.7883, 98.9853, 'kota', 'Si Phum (Kota Tua)|Chang Khlan|Suthep (Doi Suthep)|Wat Ket|Fa Ham|Nimmanhaemin'],
      ['th_cnx_maerim', 'Mae Rim, Doi Inthanon & Fang', 18.9130, 98.9430, 'gunung', 'Rim Tai (Mae Rim)|Hang Dong|San Kamphaeng|Chom Thong (Doi Inthanon)|Chiang Dao|Fang|Tha Ton']
    ]),
    th_chiangrai: bangun(N, 'Changwat Chiang Rai', [
      ['th_cei_mueang', 'Mueang Chiang Rai', 19.9105, 99.8406, 'perbukitan', 'Wiang|Rop Wiang|Pa O Don Chai (Wat Rong Khun)|Nang Lae|Ban Du'],
      ['th_cei_maesai', 'Mae Sai & Golden Triangle', 20.4335, 99.8825, 'perbukitan', 'Wiang Phang Kham (Pos Tachileik Myanmar)|Ko Chang|Chiang Saen (Sop Ruak)|Chiang Khong (Laos)']
    ])
  };

  var E = 'Thailand Timur & Isan';
  var TH_TIMUR = {
    th_chonburi: bangun(E, 'Changwat Chon Buri (Pattaya)', [
      ['th_cbi_mueang', 'Mueang Chon Buri & Si Racha', 13.3611, 100.9847, 'kota', 'Bang Pla Soi|Saen Suk (Bang Saen)|Si Racha|Thung Sukhla (Laem Chabang)|Ko Si Chang'],
      ['th_cbi_pattaya', 'Bang Lamung (Pattaya)', 12.9236, 100.8825, 'pesisir', 'Nong Prue (Pattaya Tengah)|Na Kluea|Jomtien|Sattahip|U-Tapao']
    ]),
    th_rayong: bangun(E, 'Changwat Rayong', [
      ['th_ryg_mueang', 'Mueang Rayong & Ko Samet', 12.6814, 101.2816, 'pesisir', 'Tha Pradu|Noen Phra|Map Ta Phut|Phe (Ko Samet)|Klaeng|Ban Chang']
    ]),
    th_korat: bangun(E, 'Changwat Nakhon Ratchasima (Khorat)', [
      ['th_krt_mueang', 'Mueang Nakhon Ratchasima', 14.9799, 102.0978, 'kota', 'Nai Mueang|Pho Klang|Hua Thale|Cho Ho|Phimai|Pak Thong Chai'],
      ['th_krt_pakchong', 'Pak Chong (Khao Yai)', 14.7080, 101.4160, 'perbukitan', 'Pak Chong|Mu Si (Khao Yai)|Klang Dong|Sikhio']
    ]),
    th_khonkaen: bangun(E, 'Changwat Khon Kaen', [
      ['th_kkc_mueang', 'Mueang Khon Kaen', 16.4322, 102.8236, 'kota', 'Nai Mueang|Sila|Ban Pet|Tha Phra|Ban Phai|Chum Phae']
    ]),
    th_udonthani: bangun(E, 'Changwat Udon Thani', [
      ['th_udn_mueang', 'Mueang Udon Thani', 17.4138, 102.7872, 'kota', 'Mak Khaeng|Ban Lueam|Nong Bua|Ban Chiang|Nong Han|Kumphawapi']
    ]),
    th_nongkhai: bangun(E, 'Changwat Nong Khai', [
      ['th_nki_mueang', 'Mueang Nong Khai (Friendship Bridge Laos)', 17.8783, 102.7420, 'mulus', 'Nai Mueang|Mi Chai (Jembatan Persahabatan Laos)|Nong Kom Ko|Tha Bo|Phon Phisai']
    ])
  };

  var PENDUDUK_TH = {
    th_songkhla: 1430000, th_satun: 325000, th_yala: 545000, th_narathiwat: 810000, th_pattani: 730000,
    th_phatthalung: 525000, th_trang: 640000, th_nakhonsi: 1550000, th_krabi: 480000, th_phuket: 420000,
    th_surat: 1070000, th_chumphon: 510000,
    th_prachuap: 550000, th_phetchaburi: 485000, th_samutsongkhram: 780000, th_bangkok: 5500000,
    th_nonthaburi: 2450000, th_samutprakan: 1360000, th_nakhonpathom: 920000, th_ayutthaya: 820000,
    th_saraburi: 645000, th_nakhonsawan: 1030000,
    th_kanchanaburi: 895000, th_suphanburi: 830000, th_chainat: 520000, th_kamphaengphet: 710000, th_tak: 685000,
    th_sukhothai: 580000, th_phitsanulok: 845000, th_lampang: 720000, th_chiangmai: 1790000, th_chiangrai: 1300000,
    th_chonburi: 1600000, th_rayong: 760000, th_korat: 2630000, th_khonkaen: 1780000, th_udonthani: 1560000, th_nongkhai: 520000
  };

  var IBADAH_TH = {
    th_skl_hatyai: ['Masjid Pusat Provinsi Songkhla (Central Mosque)', 'Wat Hat Yai Nai', 'Phra Maha Chedi Tripob Trimongkol'],
    th_bkk_phranakhon: ['Wat Phra Kaew (Grand Palace)', 'Wat Pho', 'Wat Arun', 'Masjid Bang Luang', 'Masjid Haroon'],
    th_bkk_sukhumvit: ['Masjid Darul Aman', 'Masjid Indonesia Bangkok (Soi Polo)'],
    th_aya_mueang: ['Wat Mahathat Ayutthaya', 'Wat Chaiwatthanaram', 'Masjid Takia Ayutthaya'],
    th_cnx_mueang: ['Wat Phra That Doi Suthep', 'Wat Chedi Luang', 'Masjid Ban Ho Chiang Mai'],
    th_cei_mueang: ['Wat Rong Khun (White Temple)', 'Wat Rong Suea Ten (Blue Temple)'],
    th_tak_maesot: ['Masjid Nurul Islam Mae Sot', 'Wat Thai Wattanaram (Mae Sot)'],
    th_hkt_mueang: ['Big Buddha Phuket', 'Wat Chalong', 'Masjid Yameay Phuket'],
    th_ptn_mueang: ['Masjid Kru Ze Pattani', 'Masjid Agung Pattani']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_TH, { luarNegeri: true, negara: 'th', penduduk: PENDUDUK_TH }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('th_selatan', 'Thailand Selatan', TH_SELATAN);
  daftar('th_tengah', 'Thailand Tengah & Bangkok', TH_TENGAH);
  daftar('th_barat', 'Thailand Barat (Koridor AH1)', TH_BARAT);
  daftar('th_utara', 'Thailand Utara', TH_UTARA);
  daftar('th_timur', 'Thailand Timur & Isan', TH_TIMUR);
})(typeof window !== 'undefined' ? window : this);
