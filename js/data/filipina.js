/* filipina.js — Peta Wilayah Filipina RINCI (Semua 17 Region · 38 Provinsi/Metro Utama · City/Municipality · Barangay/Desa).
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

  var PL = 'Luzon — NCR Manila, Utara & Bicol (18 Provinsi/Kota)';
  var PH_LUZON = {
    ph_manila: bangun(PL, 'Metro Manila (NCR · 16 Cities: Manila–Makati–BGC–Quezon City)', [
      ['ph_mnl_pusat', 'Manila, Intramuros, Makati, BGC Taguig & Pasay', 14.5995, 120.9842, 'kota', 'Intramuros|Ermita (Rizal Park)|Binondo|Quiapo|Makati Ayala CBD|BGC Taguig|NAIA Pasay|Mall of Asia'],
      ['ph_mnl_utara', 'Quezon City, Mandaluyong, Pasig, Marikina & Caloocan', 14.6760, 121.0437, 'kota', 'QC Diliman|Cubao|Ortigas Pasig|Mandaluyong|San Juan|Marikina|Caloocan|Valenzuela']
    ]),
    ph_bulacan: bangun(PL, 'Bulacan & Rizal (Malolos–Bocaue NLEX–Antipolo)', [
      ['ph_bul_kota', 'Malolos, Meycauayan, Bocaue & Antipolo (Rizal)', 14.8433, 120.8114, 'kota', 'Malolos (Barasoain)|Meycauayan|Bocaue (Philippine Arena)|San Jose del Monte|Antipolo|Tanay']
    ]),
    ph_clark: bangun(PL, 'Pampanga & Tarlac (Angeles Clark–San Fernando–SCTEX)', [
      ['ph_crk_kota', 'Angeles Clark, San Fernando & Tarlac City', 15.1450, 120.5887, 'mulus', 'Clark Freeport Zone|Angeles Balibago|San Fernando (Pampanga)|Mabalacat|Tarlac City|Capas']
    ]),
    ph_zambales: bangun(PL, 'Zambales & Bataan (Subic Bay–Olongapo–Balanga)', [
      ['ph_zmb_subic', 'Olongapo, Subic Bay Freeport, Iba & Balanga Bataan', 14.8386, 120.2842, 'pesisir', 'Olongapo|Subic Bay Freeport|San Antonio (Anawangin)|Iba|Balanga Bataan|Mt. Samat|Mariveles']
    ]),
    ph_nuevaecija: bangun(PL, 'Nueva Ecija & Aurora (Cabanatuan–Baler Surfing)', [
      ['ph_nec_kota', 'Cabanatuan, San Jose, Munoz & Baler (Aurora)', 15.4865, 120.9734, 'mulus', 'Cabanatuan|Palayan|Science City of Munoz|San Jose|Baler (Sabang Surfing)|Dingalan']
    ]),
    ph_pangasinan: bangun(PL, 'Pangasinan (Dagupan–Alaminos Hundred Islands–Manaog)', [
      ['ph_pan_kota', 'Dagupan, Alaminos (Hundred Islands), Urdaneta & Lingayen', 16.0433, 120.3333, 'pesisir', 'Dagupan|Lingayen Capitol|Alaminos (Hundred Islands)|Bolinao|Urdaneta|Manaoag Shrine']
    ]),
    ph_launion: bangun(PL, 'La Union (San Fernando–San Juan Surfing Capital)', [
      ['ph_lun_kota', 'San Fernando (La Union), San Juan & Bauang', 16.6159, 120.3209, 'pesisir', 'San Fernando (La Union)|San Juan Urbiztondo Surf|Bauang|Agoo|Bacnotan']
    ]),
    ph_baguio: bangun(PL, 'Benguet & Cordillera (Baguio–La Trinidad–Sagada)', [
      ['ph_bag_kota', 'Baguio City, La Trinidad, Atok & Sagada (Mt. Province)', 16.4023, 120.5960, 'gunung', 'Session Road Baguio|Burnham Park|Mines View|Camp John Hay|La Trinidad (Strawberry Farm)|Atok|Sagada (Hanging Coffins)']
    ]),
    ph_ifugao: bangun(PL, 'Ifugao, Kalinga & Nueva Vizcaya (Banaue Rice Terraces)', [
      ['ph_ifu_kota', 'Banaue, Batad, Lagawe, Tabuk & Bayombong', 16.9248, 121.0558, 'gunung', 'Banaue Rice Terraces|Batad Amphitheater|Lagawe|Kiangan|Tabuk (Kalinga)|Bayombong|Dalton Pass']
    ]),
    ph_ilocossur: bangun(PL, 'Ilocos Sur (Vigan Calle Crisologo UNESCO)', [
      ['ph_ils_kota', 'Vigan City, Bantay, Candon & Santa Maria', 17.5747, 120.3869, 'pesisir', 'Vigan Heritage (Calle Crisologo)|Bantay Bell Tower|Santa Maria Church|Candon|Narvacan']
    ]),
    ph_laoag: bangun(PL, 'Ilocos Norte (Laoag–Paoay–Bangui–Pagudpud)', [
      ['ph_lao_kota', 'Laoag, Paoay, Batac, Bangui & Pagudpud', 18.1960, 120.5927, 'pesisir', 'Laoag City|Paoay Sand Dunes & Church|Batac|Burgos Cape Bojeador|Bangui Windmills|Pagudpud Saud Beach']
    ]),
    ph_cagayan: bangun(PL, 'Cagayan & Isabela (Tuguegarao–Ilagan–Cauayan–Batanes)', [
      ['ph_cag_kota', 'Tuguegarao, Aparri, Cauayan & Santiago Isabela', 17.6132, 121.7270, 'mulus', 'Tuguegarao City|Callao Cave|Aparri|Santa Ana Palaui|Ilagan Isabela|Cauayan|Santiago']
    ]),
    ph_cavite: bangun(PL, 'Cavite (Tagaytay Taal–Kawit–Bacoor–Dasmarinas)', [
      ['ph_cav_kota', 'Tagaytay, Bacoor, Imus, Dasmarinas & Kawit', 14.1153, 120.9621, 'kota', 'Tagaytay Ridge (Taal Volcano View)|Bacoor|Imus|Kawit (Aguinaldo Shrine)|Dasmarinas|Trece Martires|Ternate']
    ]),
    ph_laguna: bangun(PL, 'Laguna (Santa Rosa–Calamba–Los Banos–Pagsanjan)', [
      ['ph_lag_kota', 'Santa Rosa, Calamba, Los Banos, San Pablo & Pagsanjan', 14.2127, 121.1642, 'kota', 'Santa Rosa Nuvali|Calamba (Rizal Shrine)|Los Banos|San Pablo (7 Lakes)|Santa Cruz|Pagsanjan Falls|Pakil']
    ]),
    ph_batangas: bangun(PL, 'Batangas (Batangas International RoRo Port–Lipa–Nasugbu)', [
      ['ph_btg_kota', 'Batangas City Port, Lipa, Taal Heritage & Nasugbu', 13.7565, 121.0583, 'pesisir', 'Batangas RoRo Port|Lipa City|Taal Basilica|Mabini Anilao Diving|Nasugbu|Laiyas San Juan']
    ]),
    ph_quezon: bangun(PL, 'Quezon Province (Lucena–Tayabas–Atimonan–Real)', [
      ['ph_qzn_kota', 'Lucena City, Tayabas, Sariaya & Gumaca', 13.9373, 121.6172, 'mulus', 'Lucena City|Kamay ni Hesus (Lucban)|Tayabas|Sariaya|Atimonan Bitukang Manok|Gumaca|Lopez']
    ]),
    ph_camarinessur: bangun(PL, 'Camarines Sur & Camarines Norte (Naga–Daet–Caramoan)', [
      ['ph_cms_kota', 'Naga City, Pili, Daet & Caramoan Islands', 13.6218, 123.1948, 'pesisir', 'Naga City (Penafrancia)|Pili (CWC Wakeboard)|Iriga|Daet (Bagasbas Surfing)|Caramoan Peninsula']
    ]),
    ph_bicol: bangun(PL, 'Albay & Sorsogon (Legazpi Mayon–Donsol–Matnog RoRo Port)', [
      ['ph_bic_kota', 'Legazpi, Daraga (Mayon), Sorsogon & Matnog Port', 13.1391, 123.7438, 'pesisir', 'Legazpi City|Cagsawa Ruins (Mt. Mayon)|Daraga|Tabaco|Donsol Whale Sharks|Sorsogon City|Matnog RoRo Port (↔ Allen Samar)']
    ])
  };

  var PV = 'Visayas, Mindoro & Palawan (11 Provinsi/Pulau)';
  var PH_VISAYAS = {
    ph_mindoro: bangun(PV, 'Oriental & Occidental Mindoro (Calapan Port–Puerto Galera–San Jose)', [
      ['ph_mdr_kota', 'Calapan RoRo Port, Puerto Galera & Roxas Mindoro', 13.4117, 121.1803, 'pesisir', 'Calapan RoRo Port (↔ Batangas)|Puerto Galera (White Beach)|Naujan|Pinamalayan|Roxas Bulalacao Port (↔ Caticlan)', 1]
    ]),
    ph_palawan: bangun(PV, 'Palawan (Puerto Princesa–El Nido–Coron)', [
      ['ph_pps_kota', 'Puerto Princesa, San Vicente, El Nido & Coron', 9.7392, 118.7353, 'pesisir', 'Puerto Princesa|Underground River (Sabang)|Port Barton|El Nido Bacuit Bay|Coron (Busuanga)|Brooke\'s Point', 1]
    ]),
    ph_samar: bangun(PV, 'Northern & Western Samar (Allen RoRo Port–Calbayog–Catbalogan)', [
      ['ph_sam_kota', 'Allen Port, Catarman, Calbayog & Catbalogan', 11.7753, 124.8861, 'pesisir', 'Allen RoRo Port (↔ Matnog Luzon)|Catarman|Biri Rock Formations|Calbayog|Catbalogan|Basey (Sohoton)', 1]
    ]),
    ph_leyte: bangun(PV, 'Leyte & Southern Leyte (Tacloban–San Juanico–Ormoc–Liloan)', [
      ['ph_ley_kota', 'Tacloban, Palo, Ormoc Port, Baybay & Liloan Ferry', 11.2543, 125.0000, 'pesisir', 'Tacloban City|San Juanico Bridge|Palo MacArthur Park|Ormoc Port (↔ Cebu)|Baybay|Maasin|Liloan Ferry (↔ Surigao)', 1]
    ]),
    ph_cebu: bangun(PV, 'Cebu (Metro Cebu–Mactan–CCLEX–Moalboal–Oslob)', [
      ['ph_ceb_kota', 'Cebu City, Mandaue, Lapu-Lapu (Mactan) & Toledo', 10.3157, 123.8854, 'kota', 'Cebu Port Colon|IT Park Lahug|CCLEX Bridge|Mactan Airport|Carcar|Moalboal|Oslob Whale Sharks|Bantayan Island|Toledo Port', 1]
    ]),
    ph_bohol: bangun(PV, 'Bohol (Tagbilaran–Chocolate Hills–Panglao Island)', [
      ['ph_boh_kota', 'Tagbilaran, Panglao, Carmen (Chocolate Hills) & Anda', 9.6500, 123.8500, 'pesisir', 'Tagbilaran Port|Panglao Alona Beach|Loboc River|Carmen Chocolate Hills|Tarsier Corella|Anda Beach|Ubay', 1]
    ]),
    ph_iloilo: bangun(PV, 'Iloilo & Guimaras (Iloilo City–Miagao–Port)', [
      ['ph_ilo_kota', 'Iloilo City, Pavia, Miagao & Jordan Guimaras', 10.7202, 122.5621, 'kota', 'Iloilo Esplanade|Molo|Jaro|Miagao UNESCO Church|Carles (Islas de Gigantes)|Jordan (Guimaras)', 1]
    ]),
    ph_capiz: bangun(PV, 'Capiz & Antique (Roxas City Seafood–San Jose de Buenavista)', [
      ['ph_cpz_kota', 'Roxas City, Panay & San Jose Antique', 11.5853, 122.7511, 'pesisir', 'Roxas City (Baybay)|Panay Bell|Culasi Antique|Tibiao|San Jose de Buenavista', 1]
    ]),
    ph_aklan: bangun(PV, 'Aklan (Kalibo–Caticlan Jetty–Pulau Boracay)', [
      ['ph_akl_kota', 'Kalibo, Malay (Caticlan) & Boracay White Beach', 11.9674, 121.9248, 'pesisir', 'Kalibo|Caticlan RoRo Jetty Port|Boracay White Beach|Puka Shell Beach|Nabas|Buruanga', 1]
    ]),
    ph_negrosocc: bangun(PV, 'Negros Occidental (Bacolod–Silay–San Carlos Port)', [
      ['ph_noc_kota', 'Bacolod, Silay (The Ruins), San Carlos & Sipalay', 10.6765, 122.9509, 'kota', 'Bacolod Lacson St|Silay (The Ruins)|Talisay|San Carlos Port (↔ Toledo Cebu)|Kabankalan|Sipalay Beach', 1]
    ]),
    ph_negrosori: bangun(PV, 'Negros Oriental & Siquijor (Dumaguete–Bais–Apo Island)', [
      ['ph_nor_kota', 'Dumaguete, Valencia, Bais & Larena (Siquijor)', 9.3068, 123.3054, 'pesisir', 'Dumaguete Rizal Blvd|Silliman|Valencia Falls|Bais Manjuyod Sandbar|Apo Island|Larena Siquijor', 1]
    ])
  };

  var PM = 'Mindanao, Caraga & Bangsamoro (9 Provinsi/Kota)';
  var PH_MINDANAO = {
    ph_surigao: bangun(PM, 'Surigao del Norte & Dinagat (Lipata RoRo Port–Pulau Siargao)', [
      ['ph_sur_kota', 'Surigao City (Lipata Port) & General Luna (Siargao)', 9.7890, 125.4950, 'pesisir', 'Surigao City|Lipata RoRo Port (↔ Liloan Leyte)|Dapa (Siargao)|Cloud 9 General Luna|Sohoton Cove', 1]
    ]),
    ph_agusan: bangun(PM, 'Agusan del Norte & Surigao del Sur (Butuan–Hinatuan Enchanted)', [
      ['ph_agu_kota', 'Butuan City, Cabadbaran, Tandag & Bislig (Tinuy-an)', 8.9475, 125.5406, 'mulus', 'Butuan City|Masao Port|Bayugan|Tandag|Hinatuan Enchanted River|Bislig Tinuy-an Falls', 1]
    ]),
    ph_cagayandeoro: bangun(PM, 'Misamis Oriental, Camiguin & Iligan (Cagayan de Oro Port)', [
      ['ph_cdo_kota', 'Cagayan de Oro, Opol, Camiguin & Iligan Waterfalls', 8.4542, 124.6319, 'kota', 'CDO Divisoria|Macabalan Port (↔ Cebu/Bohol)|El Salvador|Gingoog|Mambajao Camiguin|Iligan Maria Cristina Falls', 1]
    ]),
    ph_bukidnon: bangun(PM, 'Bukidnon (Malaybalay–Valencia–Dahilayan Pine Highlands)', [
      ['ph_buk_kota', 'Malaybalay, Valencia, Manolo Fortich & Maramag', 8.1575, 125.1278, 'gunung', 'Malaybalay|Impasugong|Manolo Fortich (Dahilayan)|Valencia|Maramag|Mt. Kitanglad', 1]
    ]),
    ph_davao: bangun(PM, 'Davao Region (Davao City · Gerbang RoRo Bitung Indonesia–Tagum–Mati)', [
      ['ph_dvo_kota', 'Davao City (Sasa Wharf), Samal Island, Digos, Tagum & Mati', 7.1907, 125.4553, 'kota', 'Davao Poblacion|Sasa Wharf (RoRo Bitung Indonesia)|Samal Island|Mt. Apo Digos|Tagum|Panabo|Mati Dahican Beach', 1]
    ]),
    ph_gensan: bangun(PM, 'SOCCSKSARGEN (General Santos–Koronadal–Lake Sebu)', [
      ['ph_ges_kota', 'General Santos (Makar Port), Polomolok, Koronadal & Lake Sebu', 6.1164, 125.1716, 'mulus', 'General Santos City|Makar Port (RoRo Bitung)|Tuna Fish Port|Polomolok|Koronadal (Marbel)|Lake Sebu T\'boli|Sarangani', 1]
    ]),
    ph_cotabato: bangun(PM, 'BARMM & Cotabato (Cotabato City–Marawi Lanao–Kidapawan)', [
      ['ph_cot_kota', 'Cotabato City, Kidapawan, Kabacan & Marawi (Lake Lanao)', 7.2047, 124.2310, 'mulus', 'Cotabato City (Grand Mosque)|Parang Polloc Port|Kidapawan|Kabacan|Marawi City|Lake Lanao', 1]
    ]),
    ph_zamboangadelNorte: bangun(PM, 'Zamboanga del Norte & Sur (Dipolog–Dapitan Port–Pagadian)', [
      ['ph_zdn_kota', 'Dipolog, Dapitan (Pulauan RoRo Port) & Pagadian', 8.5872, 123.3409, 'pesisir', 'Dipolog Boulevard|Dapitan Rizal Shrine|Pulauan RoRo Port (↔ Dumaguete/Cebu)|Sindangan|Pagadian', 1]
    ]),
    ph_zamboanga: bangun(PM, 'Zamboanga City & Sulu–Tawi-Tawi (Feri Laut Sulu ↔ Sandakan)', [
      ['ph_zmb_kota', 'Zamboanga Port, Jolo (Sulu) & Bongao (Tawi-Tawi)', 6.9214, 122.0790, 'pesisir', 'Zamboanga International Port (↔ Sandakan Sabah)|Paseo del Mar|Fort Pilar|Santa Cruz Pink Beach|Isabela Basilan|Jolo Sulu|Bongao Tawi-Tawi', 1]
    ])
  };

  var PENDUDUK_PH = {
    ph_manila: 14200000, ph_cavite: 4550000, ph_bulacan: 3850000, ph_laguna: 3550000,
    ph_pangasinan: 3250000, ph_cebu: 5250000, ph_clark: 3950000, ph_batangas: 3020000,
    ph_iloilo: 2580000, ph_negrosocc: 3280000, ph_nuevaecija: 2380000, ph_cagayan: 3150000,
    ph_quezon: 2280000, ph_camarinessur: 2120000, ph_leyte: 2050000, ph_davao: 3150000,
    ph_cagayandeoro: 2150000, ph_gensan: 2180000, ph_cotabato: 2450000, ph_bicol: 2280000,
    ph_zamboanga: 2250000, ph_zamboangadelNorte: 2100000, ph_bukidnon: 1580000, ph_bohol: 1420000,
    ph_samar: 1920000, ph_negrosori: 1460000, ph_zambales: 1950000, ph_palawan: 1280000,
    ph_agusan: 1420000, ph_mindoro: 1460000, ph_capiz: 1450000, ph_launion: 840000,
    ph_baguio: 860000, ph_ilocossur: 720000, ph_laoag: 625000, ph_aklan: 635000,
    ph_surigao: 690000, ph_ifugao: 495000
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
  daftar('ph_luzon', 'Luzon (NCR Manila–Cordillera–Ilocos–Bicol · 18 Area)', PH_LUZON);
  daftar('ph_visayas', 'Visayas, Mindoro & Palawan (11 Pulau/Provinsi)', PH_VISAYAS);
  daftar('ph_mindanao', 'Mindanao, Caraga & Bangsamoro (9 Area)', PH_MINDANAO);
})(typeof window !== 'undefined' ? window : this);
