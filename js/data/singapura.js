/* singapura.js — Data wilayah Republik Singapura (5 Wilayah URA · 55 Area Perencanaan · titik MRT/permukiman/kawasan terkenal + GPS + medan kota).
   Negara kota: Wilayah URA setara "kabupaten", Area Perencanaan setara "kecamatan", titik di dalamnya setara "desa".
   Tahap 1: hanya data (tersembunyi dari pemilih sampai aturan masuk/visa di tahap 3 aktif). Didaftarkan modular ke window.KK_WILAYAH. */
(function (g) {
  'use strict';
  function A(id, nama, lat, lon, desa) { return { id: 'sg_' + id, nama: nama, lat: lat, lon: lon, medan: 'kota', desa: desa }; }

  var SINGAPURA = {
    sg_central: {
      nama: 'Wilayah Tengah (Central Region)', prov: 'Singapura',
      kec: [
        A('bishan', 'Bishan', 1.3526, 103.8352, ['Bishan', 'Marymount', 'Upper Thomson', 'Sin Ming']),
        A('bukitmerah', 'Bukit Merah', 1.2819, 103.8239, ['Alexandra', 'Bukit Ho Swee', 'Henderson', 'Redhill', 'Tiong Bahru', 'Telok Blangah', 'HarbourFront', 'Mount Faber', 'Depot Road']),
        A('bukittimah', 'Bukit Timah', 1.3294, 103.8021, ['Anak Bukit', 'Coronation Road', 'Hillcrest', 'Holland Road', 'Swiss Club', 'Ulu Pandan', 'Cluny Road']),
        A('downtown', 'Downtown Core', 1.2793, 103.8520, ['Anson', 'Bayfront', 'Cecil', 'Clifford Pier', 'Maxwell', 'Phillip', 'Raffles Place', 'Marina Centre']),
        A('geylang', 'Geylang', 1.3201, 103.8918, ['Aljunied', 'Geylang East', 'Kampong Ubi', 'MacPherson', 'Eunos']),
        A('kallang', 'Kallang', 1.3114, 103.8714, ['Bendemeer', 'Boon Keng', 'Crawford', 'Geylang Bahru', 'Kallang Bahru', 'Kampong Bugis', 'Lavender', 'Whampoa', 'Tanjong Rhu']),
        A('marinaeast', 'Marina East', 1.2900, 103.8700, ['Marina East']),
        A('marinasouth', 'Marina South', 1.2710, 103.8630, ['Marina South', 'Gardens by the Bay']),
        A('marineparade', 'Marine Parade', 1.3020, 103.9070, ['Marine Parade', 'Katong', 'Joo Chiat', 'Amber', 'East Coast Park']),
        A('museum', 'Museum', 1.2966, 103.8485, ['Bencoolen', 'Dhoby Ghaut', 'Fort Canning', 'Bras Basah']),
        A('newton', 'Newton', 1.3138, 103.8420, ['Cairnhill', 'Goodwood Hill', 'Istana Negara', "Monk's Hill", 'Newton Circus']),
        A('novena', 'Novena', 1.3204, 103.8438, ['Balestier', 'Dunearn', 'Malcolm', 'Moulmein', 'Mount Pleasant', 'Novena']),
        A('orchard', 'Orchard', 1.3048, 103.8318, ['Boulevard', 'Somerset', 'Orchard']),
        A('outram', 'Outram', 1.2800, 103.8400, ['Chinatown', 'Everton Park', 'Kreta Ayer', "Pearl's Hill", 'Tanjong Pagar', 'Cantonment']),
        A('queenstown', 'Queenstown', 1.2942, 103.8061, ['Queenstown', 'Commonwealth', 'Dover', 'Buona Vista', 'Ghim Moh', 'Tanglin Halt', 'Mei Chin', 'Margaret Drive']),
        A('rivervalley', 'River Valley', 1.2929, 103.8330, ['Institution Hill', 'Leonie Hill', 'One Tree Hill', 'Oxley', 'River Valley']),
        A('rochor', 'Rochor', 1.3040, 103.8554, ['Bugis', 'Farrer Park', 'Kampong Glam', 'Little India', 'Rochor Canal', 'Selegie', 'Sungei Road']),
        A('sgriver', 'Singapore River', 1.2900, 103.8465, ['Clarke Quay', 'Robertson Quay', 'Boat Quay']),
        A('southernislands', 'Southern Islands', 1.2494, 103.8303, ['Sentosa', 'Pulau Brani', 'Kusu Island', "St John's Island"]),
        A('straitsview', 'Straits View', 1.2650, 103.8600, ['Straits View']),
        A('tanglin', 'Tanglin', 1.3080, 103.8130, ['Chatsworth', 'Nassim', 'Ridout', 'Tyersall', 'Dempsey Hill', 'Botanic Gardens']),
        A('toapayoh', 'Toa Payoh', 1.3343, 103.8563, ['Bidadari', 'Braddell', 'Joo Seng', 'Kim Keat', 'Pierce', 'Potong Pasir', 'Sennett', 'Toa Payoh Central', 'Toa Payoh West', 'Woodleigh'])
      ]
    },
    sg_east: {
      nama: 'Wilayah Timur (East Region)', prov: 'Singapura',
      kec: [
        A('bedok', 'Bedok', 1.3236, 103.9273, ['Bedok North', 'Bedok Reservoir', 'Bedok South', 'Frankel', 'Kaki Bukit', 'Kembangan', 'Siglap', 'Tanah Merah', 'Bayshore', 'Upper East Coast']),
        A('changi', 'Changi', 1.3644, 103.9915, ['Changi Airport', 'Changi Point', 'Changi West', 'Changi Village']),
        A('changibay', 'Changi Bay', 1.3250, 104.0000, ['Changi Bay']),
        A('payalebar', 'Paya Lebar', 1.3600, 103.9000, ['Paya Lebar East', 'Paya Lebar North', 'Paya Lebar West']),
        A('pasirris', 'Pasir Ris', 1.3721, 103.9474, ['Pasir Ris Central', 'Pasir Ris Drive', 'Pasir Ris Park', 'Pasir Ris Wafer Fab Park', 'Loyang East', 'Loyang West', 'Flora Drive']),
        A('tampines', 'Tampines', 1.3496, 103.9568, ['Simei', 'Tampines East', 'Tampines North', 'Tampines West'])
      ]
    },
    sg_north: {
      nama: 'Wilayah Utara (North Region)', prov: 'Singapura',
      kec: [
        A('catchment', 'Central Water Catchment', 1.3800, 103.8000, ['MacRitchie Reservoir', 'Upper Peirce Reservoir', 'Lower Peirce Reservoir', 'Upper Seletar Reservoir']),
        A('limchukang', 'Lim Chu Kang', 1.4330, 103.7120, ['Lim Chu Kang', 'Sungei Buloh Wetland Reserve', 'Neo Tiew']),
        A('mandai', 'Mandai', 1.4100, 103.7900, ['Mandai East', 'Mandai West', 'Mandai Estate', 'Singapore Zoo', 'Night Safari', 'River Wonders', 'Bird Paradise']),
        A('sembawang', 'Sembawang', 1.4491, 103.8185, ['Sembawang Central', 'Canberra', 'Sembawang North', 'Sembawang East', 'Sembawang Springs', 'Sembawang Straits']),
        A('simpang', 'Simpang', 1.4400, 103.8600, ['Simpang North', 'Simpang South']),
        A('sungeikadut', 'Sungei Kadut', 1.4140, 103.7480, ['Sungei Kadut Industrial Estate']),
        A('woodlands', 'Woodlands', 1.4382, 103.7890, ['Woodlands East', 'Woodlands Regional Centre', 'Woodlands South', 'Woodlands West', 'Admiralty', 'Marsiling', 'Woodgrove', 'Riverside', 'Senoko North', 'Senoko South', 'Woodlands Checkpoint']),
        A('yishun', 'Yishun', 1.4304, 103.8354, ['Yishun Central', 'Yishun East', 'Yishun South', 'Yishun West', 'Khatib', 'Nee Soon', 'Chong Pang', 'Lower Seletar'])
      ]
    },
    sg_northeast: {
      nama: 'Wilayah Timur Laut (North-East Region)', prov: 'Singapura',
      kec: [
        A('angmokio', 'Ang Mo Kio', 1.3691, 103.8454, ['Ang Mo Kio Town Centre', 'Cheng San', 'Chong Boon', 'Kebun Bahru', 'Sembawang Hills', 'Shangri-La', 'Tagore', 'Townsville', 'Yio Chu Kang']),
        A('hougang', 'Hougang', 1.3612, 103.8863, ['Hougang Central', 'Hougang East', 'Hougang West', 'Kovan', 'Lorong Ah Soo', 'Trafalgar']),
        A('neislands', 'North-Eastern Islands', 1.4044, 103.9615, ['Pulau Ubin', 'Pulau Tekong', 'Pulau Sekudu']),
        A('punggol', 'Punggol', 1.4043, 103.9021, ['Matilda', 'Punggol Field', 'Punggol Town Centre', 'Coney Island', 'Northshore', 'Waterway East']),
        A('seletar', 'Seletar', 1.4040, 103.8690, ['Seletar Aerospace Park', 'Seletar Camp']),
        A('sengkang', 'Sengkang', 1.3868, 103.8914, ['Anchorvale', 'Compassvale', 'Fernvale', 'Jalan Kayu', 'Rivervale', 'Lorong Halus', 'Sengkang West', 'Sengkang Town Centre']),
        A('serangoon', 'Serangoon', 1.3554, 103.8679, ['Lorong Chuan', 'Seletar Hills', 'Serangoon Central', 'Serangoon Garden', 'Serangoon North', 'Upper Paya Lebar'])
      ]
    },
    sg_west: {
      nama: 'Wilayah Barat (West Region)', prov: 'Singapura',
      kec: [
        A('boonlay', 'Boon Lay', 1.3040, 103.7060, ['Boon Lay Place', 'Liu Fang', 'Samulun', 'Shipyard']),
        A('bukitbatok', 'Bukit Batok', 1.3590, 103.7637, ['Brickworks', 'Bukit Batok Central', 'Bukit Batok East', 'Bukit Batok South', 'Bukit Batok West', 'Gombak', 'Guilin', 'Hillview', 'Hong Kah North']),
        A('bukitpanjang', 'Bukit Panjang', 1.3774, 103.7719, ['Bangkit', 'Dairy Farm', 'Fajar', 'Jelebu', 'Saujana', 'Senja', 'Zhenghua']),
        A('choachukang', 'Choa Chu Kang', 1.3840, 103.7470, ['Choa Chu Kang Central', 'Choa Chu Kang North', 'Keat Hong', 'Peng Siang', 'Teck Whye', 'Yew Tee']),
        A('clementi', 'Clementi', 1.3162, 103.7649, ['Clementi Central', 'Clementi North', 'Clementi West', 'Clementi Woods', 'Faber', 'Pandan', 'Sunset Way', 'Toh Tuck', 'West Coast']),
        A('jurongeast', 'Jurong East', 1.3329, 103.7436, ['Jurong Gateway', 'International Business Park', 'Lakeside', 'Toh Guan', 'Yuhua East', 'Yuhua West', 'Chinese Garden', 'Jurong East Central']),
        A('jurongwest', 'Jurong West', 1.3404, 103.7090, ['Hong Kah', 'Jurong West Central', 'Kian Teck', 'Safti', 'Taman Jurong', 'Wenya', 'Yunnan']),
        A('pioneer', 'Pioneer', 1.3150, 103.6970, ['Gul Basin', 'Gul Circle', 'Joo Koon', 'Pioneer Sector']),
        A('tengah', 'Tengah', 1.3570, 103.7300, ['Tengah Plantation', 'Tengah Garden', 'Tengah Park', 'Tengah Forest Hill', 'Brickland']),
        A('tuas', 'Tuas', 1.2950, 103.6350, ['Tuas View', 'Tuas Bay', 'Tuas South', 'Tuas Link', 'Tuas Checkpoint', 'Tuas Port']),
        A('westernislands', 'Western Islands', 1.2660, 103.6990, ['Jurong Island', 'Pulau Bukom', 'Pulau Semakau']),
        A('wcatchment', 'Western Water Catchment', 1.3900, 103.6900, ['Poyan Reservoir', 'Murai Reservoir', 'Sarimbun Reservoir', 'Tengeh Reservoir'])
      ]
    }
  };

  /* Perkiraan penduduk (resident + non-resident) per Wilayah URA */
  var PENDUDUK_SG = { sg_central: 1000000, sg_east: 700000, sg_north: 650000, sg_northeast: 1000000, sg_west: 1000000 };

  /* Ikon tempat ibadah khas Singapura */
  var IBADAH_SG = {
    sg_rochor: ['Masjid Sultan', 'Sri Veeramakaliamman Temple'], sg_outram: ['Buddha Tooth Relic Temple', 'Sri Mariamman Temple', 'Masjid Jamae'],
    sg_novena: ['Church of Saints Peter and Paul'], sg_museum: ['St Andrew\'s Cathedral'], sg_bishan: ['Kong Meng San Phor Kark See Monastery']
  };

  var PROV_OPSI = { luarNegeri: true, negara: 'sg', penduduk: PENDUDUK_SG };
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('singapura', 'Singapura', SINGAPURA, null, IBADAH_SG, PROV_OPSI);
  } else {
    g._KK_PENDING_PROV = g._KK_PENDING_PROV || [];
    g._KK_PENDING_PROV.push(['singapura', 'Singapura', SINGAPURA, null, IBADAH_SG, PROV_OPSI]);
  }
})(typeof window !== 'undefined' ? window : this);
