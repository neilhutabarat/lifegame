/* filipina.js — Peta Wilayah Filipina rinci per Pulau Utama -> Region/Kota -> Distrik/City -> Barangay/Desa.
   Terhubung dari Indonesia via Pelabuhan RoRo ASEAN Bitung (Sulawesi Utara) ↔ Davao, serta jaringan RoRo Nautical Highway Mindanao ↔ Visayas ↔ Luzon & Palawan. */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var PL = 'Luzon — Ibu Kota Manila & Utara Filipina';
  var PH_LUZON = {
    ph_manila: bangun(PL, 'Metro Manila (NCR · Intramuros–Makati–BGC–Quezon City)', [
      ['ph_mnl_pusat', 'Manila, Intramuros, Makati & BGC Taguig', 14.5995, 120.9842, 'kota', 'Intramuros|Ermita (Rizal Park)|Binondo|Makati CBD|BGC Taguig|NAIA Pasay|Quezon City Diliman|Ortigas']
    ]),
    ph_clark: bangun(PL, 'Central Luzon (Angeles Clark–Subic–Pampanga NLEX)', [
      ['ph_crk_kota', 'Angeles Clark, San Fernando & Subic Bay', 15.1450, 120.5887, 'mulus', 'Clark Freeport|Angeles City|San Fernando Pampanga|Subic Bay Olongapo|Tarlac|Malolos Bulacan']
    ]),
    ph_baguio: bangun(PL, 'Baguio & Cordillera (Banaue Rice Terraces)', [
      ['ph_bag_kota', 'Baguio City, La Trinidad & Banaue', 16.4023, 120.5960, 'gunung', 'Session Road Baguio|Burnham Park|Mines View|La Trinidad|Sagada|Banaue Rice Terraces']
    ]),
    ph_laoag: bangun(PL, 'Ilocos Utara (Laoag–Vigan Heritage–Pagudpud)', [
      ['ph_lao_kota', 'Laoag, Vigan & Pagudpud', 18.1960, 120.5927, 'pesisir', 'Laoag City|Paoay Church|Vigan Calle Crisologo|Bangui Windmills|Pagudpud|Tuguegarao']
    ]),
    ph_batangas: bangun(PL, 'Calabarzon (Batangas RoRo Port–Tagaytay–Laguna)', [
      ['ph_btg_kota', 'Batangas Port, Tagaytay & Santa Rosa Laguna', 13.7565, 121.0583, 'kota', 'Batangas RoRo Port|Tagaytay Ridge (Taal)|Calamba|Santa Rosa Nuvali|Lipa|Lucena Quezon']
    ]),
    ph_bicol: bangun(PL, 'Bicol Region (Legazpi Mayon & Pelabuhan Feri Matnog)', [
      ['ph_bic_kota', 'Naga, Legazpi & Matnog Port (↔ Samar Visayas)', 13.1391, 123.7438, 'pesisir', 'Legazpi City|Cagsawa Ruins (Mayon)|Naga City|Sorsogon|Matnog RoRo Terminal (↔ Allen Samar)']
    ])
  };

  var PV = 'Visayas & Palawan (Cebu–Iloilo–Boracay–Samar–Puerto Princesa)';
  var PH_VISAYAS = {
    ph_samar: bangun(PV, 'Samar & Leyte (Allen Port–Tacloban–San Juanico)', [
      ['ph_sam_kota', 'Allen Port, Calbayog & Tacloban Leyte', 11.2543, 125.0000, 'pesisir', 'Allen RoRo Port (↔ Matnog Luzon)|Catarman|Calbayog|Catbalogan|Tacloban|San Juanico Bridge|Ormoc', 1]
    ]),
    ph_cebu: bangun(PV, 'Central Visayas (Metro Cebu–Mactan–Bohol)', [
      ['ph_ceb_kota', 'Cebu City, Mactan & Bohol Panglao', 10.3157, 123.8854, 'kota', 'Cebu Port Colon|IT Park Lahug|Mactan Airport|Moalboal|Oslob|Tagbilaran Bohol|Chocolate Hills|Panglao', 1]
    ]),
    ph_iloilo: bangun(PV, 'Western Visayas (Iloilo–Bacolod–Boracay Caticlan)', [
      ['ph_ilo_kota', 'Iloilo, Bacolod & Boracay Caticlan', 10.7202, 122.5621, 'pesisir', 'Iloilo City Esplanade|Guimaras|Bacolod MassKara|Dumaguete|Kalibo|Caticlan Jetty (Boracay)', 1]
    ]),
    ph_palawan: bangun(PV, 'Palawan (Puerto Princesa–El Nido–Coron)', [
      ['ph_pps_kota', 'Puerto Princesa, El Nido & Coron', 9.7392, 118.7353, 'pesisir', 'Puerto Princesa|Underground River (Sabang)|Port Barton|El Nido|Coron (Busuanga)|Brooke\'s Point', 1]
    ])
  };

  var PM = 'Mindanao (Davao · Gerbang Bitung Indonesia–Cagayan–Zamboanga)';
  var PH_MINDANAO = {
    ph_cagayandeoro: bangun(PM, 'Mindanao Utara & Caraga (Cagayan de Oro–Surigao–Siargao)', [
      ['ph_cdo_kota', 'Cagayan de Oro, Iligan & Surigao Lipata Port', 8.4542, 124.6319, 'pesisir', 'Cagayan de Oro Divisoria|Macabalan Port|Bukidnon|Camiguin|Iligan|Surigao Lipata Port (↔ Leyte)|Siargao', 1]
    ]),
    ph_davao: bangun(PM, 'Davao & General Santos (Gerbang Feri Bitung Sulawesi Utara)', [
      ['ph_dvo_kota', 'Davao City, Samal Island & General Santos', 7.1907, 125.4553, 'kota', 'Davao Poblacion|Sasa Wharf (RoRo Bitung Indonesia)|Samal Island|Mount Apo Digos|Tagum|General Santos (SocSarGen)', 1]
    ]),
    ph_zamboanga: bangun(PM, 'Zamboanga Peninsula & Sulu–Tawi-Tawi', [
      ['ph_zmb_kota', 'Zamboanga City, Dipolog & Bongao Tawi-Tawi', 6.9214, 122.0790, 'pesisir', 'Zamboanga Port|Paseo del Mar|Fort Pilar|Pagadian|Dipolog|Jolo Sulu|Bongao Tawi-Tawi', 1]
    ])
  };

  var PENDUDUK_PH = {
    ph_manila: 14200000, ph_clark: 12400000, ph_batangas: 16200000, ph_cebu: 8100000,
    ph_davao: 5400000, ph_iloilo: 7900000, ph_bicol: 6100000, ph_cagayandeoro: 7800000,
    ph_samar: 4600000, ph_zamboanga: 4200000, ph_laoag: 5300000, ph_baguio: 1850000, ph_palawan: 1250000
  };
  var IBADAH_PH = {
    ph_mnl_pusat: ['Manila Cathedral Intramuros', 'San Agustin Church', 'Quiapo Golden Mosque (Masjid Al-Dahab)'],
    ph_ceb_kota: ['Basilica Minore del Santo Nino Cebu', 'Masjid Al-Khairiah Cebu'],
    ph_dvo_kota: ['San Pedro Cathedral Davao', 'Davao Grand Mosque']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_PH, { luarNegeri: true, negara: 'ph', penduduk: PENDUDUK_PH }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ph_luzon', 'Luzon (Manila–Clark–Baguio–Bicol)', PH_LUZON);
  daftar('ph_visayas', 'Visayas & Palawan (Cebu–Iloilo–Samar)', PH_VISAYAS);
  daftar('ph_mindanao', 'Mindanao (Davao–Cagayan–Zamboanga)', PH_MINDANAO);
})(typeof window !== 'undefined' ? window : this);
