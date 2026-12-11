/* filipina.js — Peta Wilayah Republik Filipina LENGKAP 82 Provinsi + Metro Manila NCR (83/83 Wilayah Administratif Tingkat-1 di 17 Region).
   Terhubung dari Indonesia via RoRo Bitung (Sulawesi Utara) ↔ Davao & Malaysia Sabah Sandakan ↔ Zamboanga, plus Nautical Highway Mindanao–Visayas–Luzon. */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  /* === 1. LUZON, NCR & MIMAROPA (37 Provinsi/Metro di Pulau Luzon & Sekitarnya) === */
  var PL = 'Luzon, NCR Manila, Cordillera & Bicol (37 Provinsi/Metro)';
  var PH_LUZON = {
    ph_manila: bangun(PL, 'Metro Manila (NCR · 16 Cities)', [
      ['ph_mnl_pusat', 'Manila, Intramuros, Makati, BGC & Pasay', 14.5995, 120.9842, 'kota', 'Intramuros|Ermita|Makati Ayala|BGC Taguig|NAIA Pasay'],
      ['ph_mnl_utara', 'Quezon City, Mandaluyong, Pasig & Caloocan', 14.6760, 121.0437, 'kota', 'QC Diliman|Cubao|Ortigas Pasig|Mandaluyong|Caloocan']
    ]),
    ph_bulacan: bangun(PL, 'Bulacan (Malolos & Bocaue NLEX)', [
      ['ph_bul_kota', 'Malolos, Meycauayan & Bocaue', 14.8433, 120.8114, 'kota', 'Malolos|Meycauayan|Bocaue|San Jose del Monte']
    ]),
    ph_rizal: bangun(PL, 'Rizal (Antipolo & Sierra Madre)', [
      ['ph_riz_kota', 'Antipolo, Taytay, Cainta & Tanay', 14.5878, 121.1760, 'bukit', 'Antipolo Cathedral|Taytay|Cainta|Tanay Masungi']
    ]),
    ph_cavite: bangun(PL, 'Cavite (Tagaytay Taal, Bacoor & Kawit)', [
      ['ph_cav_kota', 'Tagaytay, Bacoor, Imus & Dasmarinas', 14.1153, 120.9621, 'kota', 'Tagaytay Ridge|Bacoor|Kawit|Dasmarinas']
    ]),
    ph_laguna: bangun(PL, 'Laguna (Santa Rosa, Calamba & Los Banos)', [
      ['ph_lag_kota', 'Santa Rosa, Calamba, Los Banos & Pagsanjan', 14.2127, 121.1642, 'kota', 'Santa Rosa Nuvali|Calamba|Los Banos|Pagsanjan Falls']
    ]),
    ph_batangas: bangun(PL, 'Batangas (Batangas RoRo Port & Lipa)', [
      ['ph_btg_kota', 'Batangas City Port, Lipa & Nasugbu', 13.7565, 121.0583, 'pesisir', 'Batangas RoRo Port|Lipa City|Taal Heritage|Anilao']
    ]),
    ph_quezon: bangun(PL, 'Quezon Province (Lucena & Tayabas)', [
      ['ph_qzn_kota', 'Lucena City, Tayabas, Sariaya & Gumaca', 13.9373, 121.6172, 'mulus', 'Lucena City|Lucban|Tayabas|Atimonan']
    ]),
    ph_clark: bangun(PL, 'Pampanga (Angeles Clark & San Fernando)', [
      ['ph_crk_kota', 'Angeles Clark Freeport & San Fernando', 15.1450, 120.5887, 'mulus', 'Clark Freeport|Angeles|San Fernando|Mabalacat']
    ]),
    ph_tarlac: bangun(PL, 'Tarlac (Tarlac City & Capas SCTEX)', [
      ['ph_tar_kota', 'Tarlac City, Capas & Monasterio de Tarlac', 15.4755, 120.5963, 'mulus', 'Tarlac City|Capas|Concepcion|Monasterio']
    ]),
    ph_zambales: bangun(PL, 'Zambales (Subic Bay Freeport & Olongapo)', [
      ['ph_zmb_subic', 'Olongapo, Subic Bay Freeport & Iba', 14.8386, 120.2842, 'pesisir', 'Olongapo|Subic Bay|Anawangin|Iba']
    ]),
    ph_bataan: bangun(PL, 'Bataan (Balanga, Mt. Samat & Mariveles)', [
      ['ph_btn_kota', 'Balanga, Pilar (Mt. Samat) & Mariveles', 14.6761, 120.5361, 'pesisir', 'Balanga|Mt. Samat Shrine|Las Casas Bagac|Mariveles']
    ]),
    ph_nuevaecija: bangun(PL, 'Nueva Ecija (Cabanatuan & Munoz)', [
      ['ph_nec_kota', 'Cabanatuan, Palayan & San Jose', 15.4865, 120.9734, 'mulus', 'Cabanatuan|Palayan|Munoz|San Jose']
    ]),
    ph_aurora: bangun(PL, 'Aurora (Baler Sabang Surfing & Dingalan)', [
      ['ph_aur_kota', 'Baler, Maria Aurora & Dingalan', 15.7595, 121.5603, 'pesisir', 'Baler Surfing|Sabang Beach|Ditumabo Falls|Dingalan']
    ]),
    ph_pangasinan: bangun(PL, 'Pangasinan (Dagupan & Alaminos Hundred Islands)', [
      ['ph_pan_kota', 'Dagupan, Alaminos & Manaoag', 16.0433, 120.3333, 'pesisir', 'Dagupan|Hundred Islands|Bolinao|Manaoag']
    ]),
    ph_launion: bangun(PL, 'La Union (San Fernando & San Juan Surfing)', [
      ['ph_lun_kota', 'San Fernando & San Juan Urbiztondo', 16.6159, 120.3209, 'pesisir', 'San Fernando|San Juan Surf|Bauang|Agoo']
    ]),
    ph_baguio: bangun(PL, 'Benguet (Baguio City & La Trinidad)', [
      ['ph_bag_kota', 'Baguio City, La Trinidad & Atok', 16.4023, 120.5960, 'gunung', 'Session Road Baguio|Burnham Park|La Trinidad|Atok']
    ]),
    ph_mtprovince: bangun(PL, 'Mountain Province (Bontoc & Sagada)', [
      ['ph_mtp_kota', 'Bontoc & Sagada Hanging Coffins', 17.0833, 120.9667, 'gunung', 'Sagada|Sumaguing Cave|Bontoc|Besao']
    ]),
    ph_ifugao: bangun(PL, 'Ifugao (Banaue Rice Terraces UNESCO)', [
      ['ph_ifu_kota', 'Banaue, Batad & Lagawe', 16.9248, 121.0558, 'gunung', 'Banaue Terraces|Batad|Lagawe|Kiangan']
    ]),
    ph_kalinga: bangun(PL, 'Kalinga (Tabuk & Buscalan)', [
      ['ph_kal_kota', 'Tabuk City, Tinglayan & Buscalan', 17.4167, 121.4333, 'gunung', 'Tabuk City|Chico River|Buscalan|Lubuagan']
    ]),
    ph_abra: bangun(PL, 'Abra (Bangued & Kaparkan Falls)', [
      ['ph_abr_kota', 'Bangued, Tayum & Tineg', 17.5955, 120.6186, 'gunung', 'Bangued|Victoria Park|Kaparkan Falls|Tayum']
    ]),
    ph_apayao: bangun(PL, 'Apayao (Kabugao & Luna)', [
      ['ph_apa_kota', 'Kabugao, Luna & Lussok Cave', 18.0124, 121.1710, 'gunung', 'Kabugao|Luna|Lussok Crystal Cave|Conner']
    ]),
    ph_ilocossur: bangun(PL, 'Ilocos Sur (Kota Pusaka Vigan UNESCO)', [
      ['ph_ils_kota', 'Vigan Calle Crisologo & Candon', 17.5747, 120.3869, 'pesisir', 'Vigan Heritage|Bantay Bell Tower|Santa Maria|Candon']
    ]),
    ph_laoag: bangun(PL, 'Ilocos Norte (Laoag, Paoay & Pagudpud)', [
      ['ph_lao_kota', 'Laoag, Paoay, Bangui & Pagudpud', 18.1960, 120.5927, 'pesisir', 'Laoag|Paoay Sand Dunes|Bangui Windmills|Pagudpud']
    ]),
    ph_cagayan: bangun(PL, 'Cagayan (Tuguegarao, Callao & Aparri)', [
      ['ph_cag_kota', 'Tuguegarao, Callao Cave & Aparri', 17.6132, 121.7270, 'mulus', 'Tuguegarao|Callao Cave|Aparri|Santa Ana Palaui']
    ]),
    ph_batanes: bangun(PL, 'Batanes (Basco, Sabtang & Itbayat)', [
      ['ph_bta_kota', 'Basco, Ivana & Pulau Sabtang', 20.4485, 121.9708, 'pesisir', 'Basco Lighthouse|Vayang Rolling Hills|Marlboro Country|Sabtang', 1]
    ]),
    ph_isabela: bangun(PL, 'Isabela (Ilagan, Cauayan & Santiago)', [
      ['ph_isa_kota', 'Ilagan, Cauayan, Santiago & Palanan', 16.9754, 121.8107, 'mulus', 'Ilagan|Cauayan|Santiago City|Magat Dam']
    ]),
    ph_nuevavizcaya: bangun(PL, 'Nueva Vizcaya (Bayombong & Dalton Pass)', [
      ['ph_nvz_kota', 'Bayombong, Solano & Santa Fe (Dalton Pass)', 16.4811, 121.1500, 'gunung', 'Bayombong|Solano|Dalton Pass|Imugan Falls']
    ]),
    ph_quirino: bangun(PL, 'Quirino (Cabarroguis & Maddela)', [
      ['ph_qur_kota', 'Cabarroguis, Maddela & Nagtipunan', 16.5167, 121.5167, 'gunung', 'Cabarroguis|Governor Rapids|Aglipay Caves|Maddela']
    ]),
    ph_camarinesnorte: bangun(PL, 'Camarines Norte (Daet & Calaguas Islands)', [
      ['ph_cmn_kota', 'Daet (Bagasbas Surfing) & Vinzons', 14.1122, 122.9553, 'pesisir', 'Daet|Bagasbas Beach|Calaguas Islands|Paracale']
    ]),
    ph_camarinessur: bangun(PL, 'Camarines Sur (Naga, Pili & Caramoan)', [
      ['ph_cms_kota', 'Naga City, Pili & Caramoan', 13.6218, 123.1948, 'pesisir', 'Naga City|CWC Pili|Iriga|Caramoan']
    ]),
    ph_catanduanes: bangun(PL, 'Catanduanes (Virac & Puraran Surfing)', [
      ['ph_cat_kota', 'Virac, Baras (Puraran) & Bato', 13.5833, 124.2333, 'pesisir', 'Virac|Puraran Majestic Waves|Binurong Point|Bato', 1]
    ]),
    ph_bicol: bangun(PL, 'Albay (Legazpi City & Gunung Berapi Mayon)', [
      ['ph_bic_kota', 'Legazpi, Daraga (Mayon) & Tabaco', 13.1391, 123.7438, 'pesisir', 'Legazpi City|Cagsawa Ruins|Mt. Mayon|Tabaco Port']
    ]),
    ph_sorsogon: bangun(PL, 'Sorsogon (Donsol & Pelabuhan RoRo Matnog)', [
      ['ph_sor_kota', 'Sorsogon City, Donsol & Matnog RoRo Port', 12.9742, 124.0058, 'pesisir', 'Sorsogon City|Donsol Whale Sharks|Bulusan Lake|Matnog Port (↔ Allen)']
    ]),
    ph_masbate: bangun(PL, 'Masbate (Masbate City & Pulau Ticao–Burias)', [
      ['ph_mas_kota', 'Masbate City, Aroroy & Pulau Burias', 12.3714, 123.6244, 'pesisir', 'Masbate City|Rodeo Masbate|Ticao Island|Burias Island', 1]
    ]),
    ph_marinduque: bangun(PL, 'Marinduque (Boac & Balanacan Port)', [
      ['ph_mrq_kota', 'Boac, Mogpog (Balanacan) & Santa Cruz', 13.4461, 121.8400, 'pesisir', 'Boac|Balanacan Port|Moriones Festival|Maniwaya Island', 1]
    ]),
    ph_romblon: bangun(PL, 'Romblon (Marble Capital & Pulau Sibuyan–Tablas)', [
      ['ph_rom_kota', 'Romblon Town, Odiongan & Sibuyan', 12.5778, 122.2692, 'pesisir', 'Romblon Port|Bonbon Beach|Tablas Island|Mt. Guiting-Guiting Sibuyan', 1]
    ]),
    ph_occmindoro: bangun(PL, 'Occidental Mindoro (San Jose, Mamburao & Apo Reef)', [
      ['ph_omd_kota', 'San Jose, Sablayan (Apo Reef) & Mamburao', 12.3536, 121.0669, 'pesisir', 'San Jose|Sablayan|Apo Reef Natural Park|Abra de Ilog Port', 1]
    ])
  };

  /* === 2. VISAYAS, ORIENTAL MINDORO & PALAWAN (18 Provinsi/Pulau) === */
  var PV = 'Visayas, Mindoro & Palawan (18 Provinsi/Pulau)';
  var PH_VISAYAS = {
    ph_mindoro: bangun(PV, 'Oriental Mindoro (Calapan RoRo & Puerto Galera)', [
      ['ph_mdr_kota', 'Calapan Port, Puerto Galera & Roxas', 13.4117, 121.1803, 'pesisir', 'Calapan Port (↔ Batangas)|Puerto Galera|Roxas Bulalacao (↔ Caticlan)', 1]
    ]),
    ph_palawan: bangun(PV, 'Palawan (Puerto Princesa, El Nido & Coron)', [
      ['ph_pps_kota', 'Puerto Princesa, El Nido & Coron', 9.7392, 118.7353, 'pesisir', 'Puerto Princesa|Underground River|El Nido|Coron Busuanga', 1]
    ]),
    ph_northernsamar: bangun(PV, 'Northern Samar (Allen RoRo Port & Catarman)', [
      ['ph_nsm_kota', 'Allen Port (↔ Matnog Luzon), Catarman & Biri', 12.5000, 124.6333, 'pesisir', 'Allen RoRo Port|Catarman|Biri Rock Formations|Laoang', 1]
    ]),
    ph_samar: bangun(PV, 'Samar / Western Samar (Calbayog & Catbalogan)', [
      ['ph_sam_kota', 'Catbalogan, Calbayog & Basey (Sohoton)', 11.7753, 124.8861, 'pesisir', 'Catbalogan|Calbayog|Basey Sohoton|San Juanico', 1]
    ]),
    ph_easternsamar: bangun(PV, 'Eastern Samar (Borongan & Guiuan)', [
      ['ph_esm_kota', 'Borongan City, Guiuan & Calicoan Surfing', 11.6081, 125.4328, 'pesisir', 'Borongan|Guiuan|Calicoan Island|Homonhon', 1]
    ]),
    ph_biliran: bangun(PV, 'Biliran (Naval & Air Terjun Sambawan)', [
      ['ph_bil_kota', 'Naval, Biliran Bridge & Pulau Sambawan', 11.5597, 124.3958, 'pesisir', 'Naval|Biliran Bridge|Sambawan Island|Tinago Falls', 1]
    ]),
    ph_leyte: bangun(PV, 'Leyte (Tacloban, San Juanico & Ormoc Port)', [
      ['ph_ley_kota', 'Tacloban, Palo, Ormoc Port & Baybay', 11.2543, 125.0000, 'pesisir', 'Tacloban|San Juanico Bridge|Ormoc Port|Kalanggaman Island', 1]
    ]),
    ph_southernleyte: bangun(PV, 'Southern Leyte (Maasin & Pelabuhan Liloan ↔ Surigao)', [
      ['ph_sly_kota', 'Maasin City, Limasawa & Liloan Ferry Port', 10.1333, 124.8500, 'pesisir', 'Maasin City|Limasawa Island|Liloan RoRo Port (↔ Surigao)|Sogod Bay', 1]
    ]),
    ph_cebu: bangun(PV, 'Cebu (Metro Cebu, Mactan, CCLEX & Oslob)', [
      ['ph_ceb_kota', 'Cebu City, Mactan, Toledo & Oslob', 10.3157, 123.8854, 'kota', 'Cebu Port|IT Park|CCLEX Bridge|Mactan|Moalboal|Oslob', 1]
    ]),
    ph_bohol: bangun(PV, 'Bohol (Tagbilaran, Chocolate Hills & Panglao)', [
      ['ph_boh_kota', 'Tagbilaran, Panglao & Carmen', 9.6500, 123.8500, 'pesisir', 'Tagbilaran|Panglao Alona|Chocolate Hills|Anda', 1]
    ]),
    ph_negrosocc: bangun(PV, 'Negros Occidental (Bacolod & San Carlos Port)', [
      ['ph_noc_kota', 'Bacolod, Silay & San Carlos Port', 10.6765, 122.9509, 'kota', 'Bacolod|Silay The Ruins|San Carlos Port|Sipalay', 1]
    ]),
    ph_negrosori: bangun(PV, 'Negros Oriental (Dumaguete & Apo Island)', [
      ['ph_nor_kota', 'Dumaguete, Bais & Apo Island', 9.3068, 123.3054, 'pesisir', 'Dumaguete|Manjuyod Sandbar|Apo Island|Sibulan Port', 1]
    ]),
    ph_siquijor: bangun(PV, 'Siquijor (Larena Port & Cambugahay Falls)', [
      ['ph_siq_kota', 'Siquijor Town, Larena & San Juan', 9.2144, 123.5150, 'pesisir', 'Larena Port|Cambugahay Falls|Salagdoong|San Juan', 1]
    ]),
    ph_iloilo: bangun(PV, 'Iloilo (Iloilo City & Miagao UNESCO)', [
      ['ph_ilo_kota', 'Iloilo City, Miagao & Carles Gigantes', 10.7202, 122.5621, 'kota', 'Iloilo Esplanade|Molo|Miagao Church|Islas de Gigantes', 1]
    ]),
    ph_guimaras: bangun(PV, 'Guimaras (Jordan Port & Kebun Mangga)', [
      ['ph_gui_kota', 'Jordan, Buenavista & Nueva Valencia', 10.5928, 122.5928, 'pesisir', 'Jordan Port|Guisi Lighthouse|Alubihod Beach|Mango Farms', 1]
    ]),
    ph_capiz: bangun(PV, 'Capiz (Roxas City Seafood Capital)', [
      ['ph_cpz_kota', 'Roxas City, Baybay & Panay', 11.5853, 122.7511, 'pesisir', 'Roxas City|Baybay Beach|Panay Bell|Culajao', 1]
    ]),
    ph_antique: bangun(PV, 'Antique (San Jose de Buenavista & Culasi)', [
      ['ph_ant_kota', 'San Jose de Buenavista, Tibiao & Culasi', 10.7450, 121.9417, 'pesisir', 'San Jose|Tibiao Kawa|Mararison Island|Pandan', 1]
    ]),
    ph_aklan: bangun(PV, 'Aklan (Kalibo, Caticlan Jetty & Pulau Boracay)', [
      ['ph_akl_kota', 'Kalibo, Caticlan & Boracay White Beach', 11.9674, 121.9248, 'pesisir', 'Kalibo|Caticlan RoRo|Boracay White Beach|Puka Beach', 1]
    ])
  };

  /* === 3. MINDANAO, CARAGA & BANGSAMORO (28 Provinsi) === */
  var PM = 'Mindanao, Caraga & Bangsamoro (28 Provinsi)';
  var PH_MINDANAO = {
    ph_surigao: bangun(PM, 'Surigao del Norte (Lipata Port & Pulau Siargao)', [
      ['ph_sur_kota', 'Surigao City (Lipata) & Siargao Cloud 9', 9.7890, 125.4950, 'pesisir', 'Surigao City|Lipata Port|Dapa Siargao|Cloud 9', 1]
    ]),
    ph_dinagat: bangun(PM, 'Dinagat Islands (San Jose & Basilisa)', [
      ['ph_din_kota', 'San Jose, Basilisa & Libjo Lagoons', 10.0083, 125.5700, 'pesisir', 'San Jose Dinagat|Pangabangan Blue Lagoon|Lake Bababu|Libjo', 1]
    ]),
    ph_surigaodelsur: bangun(PM, 'Surigao del Sur (Tandag, Hinatuan & Bislig)', [
      ['ph_sds_kota', 'Tandag, Hinatuan Enchanted River & Bislig', 9.0750, 126.1986, 'pesisir', 'Tandag|Hinatuan Enchanted River|Tinuy-an Falls|Britania Islands', 1]
    ]),
    ph_agusan: bangun(PM, 'Agusan del Norte (Butuan City & Cabadbaran)', [
      ['ph_agu_kota', 'Butuan City, Masao Port & Cabadbaran', 8.9475, 125.5406, 'mulus', 'Butuan City|Balanghai Shrine|Masao Port|Cabadbaran', 1]
    ]),
    ph_agusandelsur: bangun(PM, 'Agusan del Sur (Prosperidad & Bayugan)', [
      ['ph_ags_kota', 'Prosperidad, Bayugan & Agusan Marsh', 8.5994, 125.9150, 'mulus', 'Prosperidad|Bayugan|San Francisco|Agusan Marsh', 1]
    ]),
    ph_cagayandeoro: bangun(PM, 'Misamis Oriental (Cagayan de Oro Port & Gingoog)', [
      ['ph_cdo_kota', 'Cagayan de Oro, Macabalan Port & Gingoog', 8.4542, 124.6319, 'kota', 'CDO Divisoria|Macabalan Port|El Salvador|Gingoog', 1]
    ]),
    ph_camiguin: bangun(PM, 'Camiguin (Mambajao, White Island & Sunken Cemetery)', [
      ['ph_cam_kota', 'Mambajao, Benoni Port & White Island', 9.2478, 124.7167, 'pesisir', 'Mambajao|White Island|Sunken Cemetery|Hibok-Hibok', 1]
    ]),
    ph_bukidnon: bangun(PM, 'Bukidnon (Malaybalay, Valencia & Dahilayan)', [
      ['ph_buk_kota', 'Malaybalay, Valencia & Manolo Fortich', 8.1575, 125.1278, 'gunung', 'Malaybalay|Dahilayan|Valencia|Mt. Kitanglad', 1]
    ]),
    ph_lanaodelnorte: bangun(PM, 'Lanao del Norte (Iligan Maria Cristina Falls & Tubod)', [
      ['ph_ldn_kota', 'Iligan City, Tubod & Panguil Bay Bridge', 8.2280, 124.2452, 'kota', 'Iligan City|Maria Cristina Falls|Tinago Falls|Tubod', 1]
    ]),
    ph_misamisocc: bangun(PM, 'Misamis Occidental (Ozamiz, Oroquieta & Tangub)', [
      ['ph_moc_kota', 'Ozamiz Port, Oroquieta & Tangub City', 8.1483, 123.8406, 'pesisir', 'Ozamiz City|Cotta Fort|Oroquieta|Tangub', 1]
    ]),
    ph_davaodelnorte: bangun(PM, 'Davao del Norte (Tagum, Panabo & Pulau Samal)', [
      ['ph_ddn_kota', 'Tagum City, Panabo & Island Garden City of Samal', 7.4478, 125.8078, 'kota', 'Tagum City|Panabo|Samal Island|Kaputian', 1]
    ]),
    ph_davaodeoro: bangun(PM, 'Davao de Oro (Nabunturan & Maragusan)', [
      ['ph_ddo_kota', 'Nabunturan, Monkayo & Maragusan Highlands', 7.6061, 125.9639, 'gunung', 'Nabunturan|Maragusan|Awao Falls|Monkayo', 1]
    ]),
    ph_davaooriental: bangun(PM, 'Davao Oriental (Mati Dahican & Cape San Agustin)', [
      ['ph_dor_kota', 'Mati City, Dahican Surfing & Aliwagwag Falls', 6.9551, 126.2166, 'pesisir', 'Mati City|Dahican Beach|Sleeping Dinosaur|Aliwagwag Falls', 1]
    ]),
    ph_davao: bangun(PM, 'Davao del Sur & Davao City (Gerbang RoRo Bitung Indonesia)', [
      ['ph_dvo_kota', 'Davao City (Sasa Wharf) & Digos Mt. Apo', 7.1907, 125.4553, 'kota', 'Davao Poblacion|Sasa Wharf (RoRo Bitung)|Digos|Mt. Apo', 1]
    ]),
    ph_davaoocc: bangun(PM, 'Davao Occidental (Malita & Kepulauan Sarangani)', [
      ['ph_doc_kota', 'Malita, Jose Abad Santos & Balut Island', 6.4106, 125.6056, 'pesisir', 'Malita|Jose Abad Santos|Balut Island|Sarangani Island', 1]
    ]),
    ph_northcotabato: bangun(PM, 'Cotabato / North Cotabato (Kidapawan & Kabacan)', [
      ['ph_nco_kota', 'Kidapawan, Kabacan & Midsayap', 7.0083, 125.0894, 'mulus', 'Kidapawan|Lake Agco|Kabacan|Midsayap', 1]
    ]),
    ph_gensan: bangun(PM, 'South Cotabato (General Santos, Koronadal & Lake Sebu)', [
      ['ph_ges_kota', 'General Santos (Makar Port), Koronadal & Lake Sebu', 6.1164, 125.1716, 'mulus', 'General Santos|Makar Port|Koronadal|Lake Sebu', 1]
    ]),
    ph_sarangani: bangun(PM, 'Sarangani (Alabel & Pantai Putih Glan Gumasa)', [
      ['ph_sar_kota', 'Alabel, Glan (Gumasa Beach) & Kiamba', 6.1031, 125.2875, 'pesisir', 'Alabel|Gumasa Beach Glan|Maasim|Kiamba', 1]
    ]),
    ph_sultankudarat: bangun(PM, 'Sultan Kudarat (Isulan, Tacurong & Kalamansig)', [
      ['ph_skd_kota', 'Isulan, Tacurong & Lebak Coastal', 6.6292, 124.6050, 'mulus', 'Isulan|Tacurong|La Palmera Ridge|Kalamansig', 1]
    ]),
    ph_cotabato: bangun(PM, 'Maguindanao del Norte & Cotabato City (BARMM)', [
      ['ph_cot_kota', 'Cotabato City (Grand Mosque) & Datu Odin Sinsuat', 7.2047, 124.2310, 'mulus', 'Cotabato City|Grand Mosque|Polloc Port|Datu Odin Sinsuat', 1]
    ]),
    ph_maguindanaosur: bangun(PM, 'Maguindanao del Sur (Buluan & Shariff Aguak)', [
      ['ph_mgs_kota', 'Buluan, Shariff Aguak & Datu Saudi Ampatuan', 6.8428, 124.4922, 'mulus', 'Buluan|Shariff Aguak|Pink Mosque Datu Saudi|Lake Buluan', 1]
    ]),
    ph_lanaodelsur: bangun(PM, 'Lanao del Sur (Marawi City & Danau Lanao)', [
      ['ph_lds_kota', 'Marawi City, Lake Lanao & Malabang', 8.0000, 124.2833, 'gunung', 'Marawi City|Lake Lanao|Mindanao State Univ|Malabang', 1]
    ]),
    ph_zamboangadelNorte: bangun(PM, 'Zamboanga del Norte (Dipolog & Dapitan Pulauan Port)', [
      ['ph_zdn_kota', 'Dipolog, Dapitan (Pulauan RoRo) & Sindangan', 8.5872, 123.3409, 'pesisir', 'Dipolog|Dapitan Rizal Shrine|Pulauan Port|Sindangan', 1]
    ]),
    ph_zamboangasibugay: bangun(PM, 'Zamboanga Sibugay (Ipil & Pulau Buluan)', [
      ['ph_zsb_kota', 'Ipil, Titay & Alicia', 7.7833, 122.5833, 'mulus', 'Ipil|Buluan Island|Titay|Kabasalan', 1]
    ]),
    ph_zamboanga: bangun(PM, 'Zamboanga del Sur & Zamboanga City (Feri ↔ Sandakan)', [
      ['ph_zmb_kota', 'Zamboanga International Port & Pagadian', 6.9214, 122.0790, 'pesisir', 'Zamboanga Port (↔ Sandakan)|Paseo del Mar|Pink Beach|Pagadian', 1]
    ]),
    ph_basilan: bangun(PM, 'Basilan (Isabela City, Lamitan & Malamawi)', [
      ['ph_bas_kota', 'Isabela City, Lamitan & Pulau Malamawi', 6.7041, 121.9712, 'pesisir', 'Isabela City|Malamawi Beach|Lamitan|Tipo-Tipo', 1]
    ]),
    ph_sulu: bangun(PM, 'Sulu (Jolo, Maimbung & Kepulauan Sulu)', [
      ['ph_sul_kota', 'Jolo Port, Patikul & Parang Sulu', 6.0522, 121.0022, 'pesisir', 'Jolo Port|Mt. Tumatangis|Maimbung|Patikul', 1]
    ]),
    ph_tawitawi: bangun(PM, 'Tawi-Tawi (Bongao, Bud Bongao & Sibutu ↔ Sabah)', [
      ['ph_taw_kota', 'Bongao Port, Bud Bongao & Sitangkai', 5.0292, 119.7731, 'pesisir', 'Bongao Port|Bud Bongao|Sitangkai|Simunul Mosque', 1]
    ])
  };

  var PENDUDUK_PH = {
    ph_manila: 14200000, ph_cavite: 4550000, ph_bulacan: 3850000, ph_laguna: 3550000,
    ph_rizal: 3350000, ph_cebu: 5250000, ph_pangasinan: 3250000, ph_negrosocc: 3280000,
    ph_davao: 2450000, ph_clark: 2950000, ph_batangas: 3020000, ph_iloilo: 2580000,
    ph_nuevaecija: 2380000, ph_quezon: 2280000, ph_camarinessur: 2120000, ph_leyte: 2050000,
    ph_zamboanga: 2050000, ph_isabela: 1720000, ph_cagayandeoro: 1750000, ph_gensan: 1580000,
    ph_bukidnon: 1580000, ph_tarlac: 1540000, ph_northcotabato: 1520000, ph_negrosori: 1460000,
    ph_bohol: 1420000, ph_bicol: 1400000, ph_cagayan: 1300000, ph_palawan: 1280000,
    ph_lanaodelsur: 1220000, ph_davaodelnorte: 1150000, ph_zamboangadelNorte: 1080000,
    ph_lanaodelnorte: 1080000, ph_zambales: 920000, ph_mindoro: 925000, ph_masbate: 920000,
    ph_bataan: 870000, ph_sorsogon: 840000, ph_launion: 840000, ph_baguio: 860000,
    ph_samar: 805000, ph_capiz: 820000, ph_davaodeoro: 780000, ph_agusan: 775000,
    ph_agusandelsur: 750000, ph_ilocossur: 720000, ph_sultankudarat: 870000, ph_cotabato: 960000,
    ph_maguindanaosur: 750000, ph_sulu: 1020000, ph_zamboangasibugay: 685000, ph_surigaodelsur: 655000,
    ph_northernsamar: 650000, ph_camarinesnorte: 640000, ph_aklan: 635000, ph_misamisocc: 630000,
    ph_laoag: 625000, ph_antique: 625000, ph_davaooriental: 585000, ph_sarangani: 595000,
    ph_surigao: 550000, ph_basilan: 575000, ph_occmindoro: 540000, ph_nuevavizcaya: 510000,
    ph_easternsamar: 485000, ph_tawitawi: 455000, ph_southernleyte: 440000, ph_davaoocc: 325000,
    ph_romblon: 315000, ph_kalinga: 235000, ph_abra: 255000, ph_catanduanes: 275000,
    ph_marinduque: 245000, ph_aurora: 240000, ph_ifugao: 215000, ph_quirino: 205000,
    ph_guimaras: 192000, ph_biliran: 182000, ph_mtprovince: 162000, ph_dinagat: 132000,
    ph_apayao: 128000, ph_siquijor: 105000, ph_camiguin: 95000, ph_batanes: 19000
  };
  var IBADAH_PH = {
    ph_mnl_pusat: ['Manila Cathedral Intramuros', 'San Agustin Church', 'Quiapo Golden Mosque (Masjid Al-Dahab)'],
    ph_ceb_kota: ['Basilica Minore del Santo Nino Cebu', 'Masjid Al-Khairiah Cebu'],
    ph_dvo_kota: ['San Pedro Cathedral Davao', 'Davao Grand Mosque'],
    ph_cot_kota: ['Sultan Hassanal Bolkiah Grand Mosque (Cotabato)']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_PH, { luarNegeri: true, negara: 'ph', penduduk: PENDUDUK_PH }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ph_luzon', 'Luzon, NCR Manila, Cordillera & Bicol (37 Provinsi/Metro)', PH_LUZON);
  daftar('ph_visayas', 'Visayas, Oriental Mindoro & Palawan (18 Provinsi/Pulau)', PH_VISAYAS);
  daftar('ph_mindanao', 'Mindanao, Caraga & Bangsamoro (28 Provinsi)', PH_MINDANAO);
})(typeof window !== 'undefined' ? window : this);
