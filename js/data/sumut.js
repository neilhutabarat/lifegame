/* sumut.js — Data wilayah LENGKAP Provinsi Sumatera Utara (33 Kab/Kota: 8 Kota, 25 Kabupaten · 455 Kecamatan · seluruh Desa/Kelurahan asli + GPS + medan + koridor + masjid ikonik). */
(function (g) {
  'use strict';

  function bangun(prov, nama, baris) {
    return {
      nama: nama, prov: prov,
      kec: baris.map(function (b) {
        var o = { id: b[0], nama: b[1], lat: b[2], lon: b[3], medan: b[4], desa: b[5].split('|') };
        if (b[6]) o.pulau = true;
        return o;
      })
    };
  }
  var P = 'Sumatera Utara';

  var DATA = {
    /* 1. Kota Medan (Ibu Kota Provinsi Sumatera Utara) — 21 Kecamatan (151 Kelurahan) */
    medan: bangun(P, 'Kota Medan', [
      ['mdn_medanbarat', 'Medan Barat', 3.6065, 98.6685, 'kota', 'Glugur Kota|Karang Berombak|Kesawan|Pulo Brayan Kota|Sei Agul|Silalas'],
      ['mdn_medankota', 'Medan Kota', 3.5785, 98.6945, 'kota', 'Kotamatsum III|Mesjid|Pandau Hulu I|Pasar Baru|Pasar Merah Barat|Pusat Pasar|Sei Rengas I|Sitirejo I|Sudirejo I|Sudirejo II|Teladan Barat|Teladan Timur'],
      ['mdn_medanbaru', 'Medan Baru', 3.5745, 98.6585, 'kota', 'Babura|Darat|Merdeka|Padang Bulan|Petisah Hulu|Titi Rantai'],
      ['mdn_medanpetisah', 'Medan Petisah', 3.5915, 98.6615, 'kota', 'Petisah Tengah|Sei Putih Barat|Sei Putih Tengah|Sei Putih Timur I|Sei Putih Timur II|Sei Sikambing D|Sekip'],
      ['mdn_medanmaimun', 'Medan Maimun', 3.5745, 98.6815, 'kota', 'Aur|Hamdan|Jati|Kampung Baru|Sei Mati|Suka Raja'],
      ['mdn_medanpolonia', 'Medan Polonia', 3.5565, 98.6745, 'kota', 'Anggrung|Madras Hulu|Polonia|Sari Rejo|Suka Damai'],
      ['mdn_medanjoh', 'Medan Johor', 3.5245, 98.6785, 'kota', 'Gedung Johor|Kedai Durian|Kwala Bekala|Pangkalan Masyhur|Suka Maju|Titi Kuning'],
      ['mdn_medanamplas', 'Medan Amplas', 3.5415, 98.7185, 'kota', 'Amplas|Bangun Mulia|Harjosari I|Harjosari II|Sitirejo II|Sitirejo III|Timbang Deli'],
      ['mdn_medandenai', 'Medan Denai', 3.5685, 98.7195, 'kota', 'Binjai|Denai|Medan Tenggara|Tegal Sari Mandala I|Tegal Sari Mandala II|Tegal Sari Mandala III'],
      ['mdn_medanarea', 'Medan Area', 3.5785, 98.7045, 'kota', 'Kotamatsum I|Kotamatsum II|Kotamatsum IV|Pandau Hulu II|Pasar Merah Timur|Sei Rengas II|Sei Rengas Permata|Sukaramai I|Sukaramai II|Tegal Sari I|Tegal Sari II|Tegal Sari III'],
      ['mdn_medantimur', 'Medan Timur', 3.6065, 98.6845, 'kota', 'Durian|Gaharu|Gang Buntu|Glugur Darat I|Glugur Darat II|Perintis|Pulo Brayan Bengkel|Pulo Brayan Bengkel Baru|Pulo Brayan Darat I|Pulo Brayan Darat II|Sidodadi'],
      ['mdn_medanperjuangan', 'Medan Perjuangan', 3.6025, 98.6985, 'kota', 'Pahlawan|Pandau Hilir|Sei Kera Hilir I|Sei Kera Hilir II|Sei Kera Hulu|Sidorame Barat I|Sidorame Barat II|Sidorame Timur|Tegal Rejo'],
      ['mdn_medantembung', 'Medan Tembung', 3.6025, 98.7145, 'kota', 'Bandar Selamat|Bantan|Bantan Timur|Indra Kasih|Sidorejo|Sidorejo Hilir|Tembung'],
      ['mdn_medansunggal', 'Medan Sunggal', 3.5885, 98.6285, 'kota', 'Babura Sunggal|Lalang|Sei Sikambing B|Simpang Tanjung|Sunggal|Tanjung Rejo'],
      ['mdn_medanhelvetia', 'Medan Helvetia', 3.6085, 98.6345, 'kota', 'Cinta Damai|Dwikora|Helvetia|Helvetia Tengah|Helvetia Timur|Sei Sikambing C II|Tanjung Gusta'],
      ['mdn_medanselayang', 'Medan Selayang', 3.5525, 98.6345, 'kota', 'Asam Kumbang|Beringin|Padang Bulan Selayang I|Padang Bulan Selayang II|Sempakata|Tanjung Sari'],
      ['mdn_medantuntungan', 'Medan Tuntungan', 3.5165, 98.6225, 'kota', 'Baru Ladang Bambu|Kemenangan Tani|Lau Cih|Mangga|Namo Gajah|Sidomulyo|Simalingkar B|Simpang Selayang|Tanjung Selamat'],
      ['mdn_medandeli', 'Medan Deli', 3.6585, 98.6725, 'kota', 'Kota Bangun|Mabar|Mabar Hilir|Tanjung Mulia|Tanjung Mulia Hilir|Titi Papan'],
      ['mdn_medanmarelan', 'Medan Marelan', 3.6945, 98.6545, 'kota', 'Labuhan Deli|Paya Pasir|Rengas Pulau|Tanah Enam Ratus|Terjun'],
      ['mdn_medanlabuhan', 'Medan Labuhan', 3.7145, 98.6825, 'pesisir', 'Besar|Martubung|Nelayan Indah|Pekan Labuhan|Sei Mati|Tangkahan'],
      ['mdn_medanbelawan', 'Medan Belawan', 3.7785, 98.6865, 'pesisir', 'Bagan Deli|Belawan Bahagia|Belawan Bahari|Belawan I|Belawan II|Belawan Sicanang']
    ]),

    /* 2. Kota Binjai — 5 Kecamatan (37 Kelurahan) */
    binjai: bangun(P, 'Kota Binjai', [
      ['bnj_binjaikota', 'Binjai Kota', 3.6015, 98.4855, 'kota', 'Berngam|Binjai|Kartini|Pekan Binjai|Satria|Setia|Tangsi'],
      ['bnj_binjaiutara', 'Binjai Utara', 3.6285, 98.4945, 'kota', 'Cengkeh Turi|Damai|Jati Karya|Jati Makmur|Jati Negara|Jati Utomo|Kebun Lada|Nangka|Pahlawan'],
      ['bnj_binjaitimur', 'Binjai Timur', 3.6045, 98.5165, 'kota', 'Dataran Tinggi|Mencirim|Sumber Karya|Sumber Mulyorejo|Tanah Tinggi|Timbang Langkat|Tunggurono'],
      ['bnj_binjaiselatan', 'Binjai Selatan', 3.5745, 98.4885, 'kota', 'Bhakti Karya|Binjai Estate|Pujidadi|Rambung Barat|Rambung Dalam|Rambung Timur|Tanah Merah|Tanah Seribu'],
      ['bnj_binjaibarat', 'Binjai Barat', 3.6065, 98.4625, 'kota', 'Bandar Senembah|Limau Mungkur|Limau Sundai|Paya Roba|Suka Maju|Suka Ramai']
    ]),

    /* 3. Kota Tebing Tinggi — 5 Kecamatan (35 Kelurahan) */
    tebingtinggi: bangun(P, 'Kota Tebing Tinggi', [
      ['tbt_padanghilir', 'Padang Hilir', 3.3325, 99.1685, 'kota', 'Bagelen|Damarsari|Deblod Sundoro|Satria|Tambangan|Tambangan Hulu|Tebing Tinggi'],
      ['tbt_rambutan', 'Rambutan', 3.3185, 99.1465, 'kota', 'Karya Jaya|Lalok|Mekar Sentosa|Rantau Laban|Sri Padang|Tanjung Marulak|Tanjung Marulak Hilir'],
      ['tbt_bajenis', 'Bajenis', 3.3265, 99.1325, 'kota', 'Bandar Sakti|Berohol|Bulian|Durian|Pelita|Pinang Mancung|Teluk Karang'],
      ['tbt_padanghulu', 'Padang Hulu', 3.3065, 99.1645, 'kota', 'Bandar Sono|Lubuk Baru|Lubuk Raya|Pabatu|Padang Merbau|Persiakan|Tualang'],
      ['tbt_tebingtinggikota', 'Tebing Tinggi Kota', 3.3285, 99.1565, 'kota', 'Badak Bejuang|Bandar Utama|Mandailing|Pasar Baru|Pasar Gambir|Rambung|Tebing Tinggi Lama']
    ]),

    /* 4. Kota Pematangsiantar — 8 Kecamatan (53 Kelurahan) */
    siantar: bangun(P, 'Kota Pematangsiantar', [
      ['pms_siantarbarat', 'Siantar Barat', 2.9615, 99.0545, 'kota', 'Banjar|Bantan|Dwikora|Proklamasi|Simarito|Sipin|Teladan|Timbang Galung'],
      ['pms_siantartimur', 'Siantar Timur', 2.9645, 99.0725, 'kota', 'Asuhan|Kebun Sayur|Merdeka|Pahlawan|Pardomuan|Siopat Suhu|Tomuan'],
      ['pms_siantarutara', 'Siantar Utara', 2.9765, 99.0645, 'kota', 'Bane|Baru|Kahean|Martoba|Melayu|Sigulang-Gulang|Sukadame'],
      ['pms_siantarselatan', 'Siantar Selatan', 2.9485, 99.0625, 'kota', 'Aek Nauli|Karang|Kristen|Martimbang|Simalungun|Toba'],
      ['pms_siantarmarihat', 'Siantar Marihat', 2.9365, 99.0765, 'kota', 'BP Nauli|Mekar Nauli|Pardamean|Parhorasan Nauli|Sukamakmur|Sukamaju|Sukaraja'],
      ['pms_siantarmartoba', 'Siantar Martoba', 2.9925, 99.0685, 'kota', 'Naga Pita|Naga Pitu|Pondok Sayur|Sumber Jaya|Tambun Nabolon|Tanjung Pinggir|Tanjung Tongah'],
      ['pms_siantarsitalasari', 'Siantar Sitalasari', 2.9685, 99.0365, 'kota', 'Bah Kapul|Bah Sorma|Bukit Sofa|Gurilla|Setia Negara'],
      ['pms_siantarmarimbun', 'Siantar Marimbun', 2.9325, 99.0445, 'kota', 'Marihat Jaya|Naga Huta|Naga Huta Timur|Pematang Marihat|Simarimbun|Tong Marimbun']
    ]),

    /* 5. Kota Tanjungbalai — 6 Kecamatan (31 Kelurahan) */
    tanjungbalai: bangun(P, 'Kota Tanjungbalai', [
      ['tjb_tanjungbalaiselatan', 'Tanjungbalai Selatan', 2.9615, 99.7985, 'kota', 'Indra Sakti|Karya|Pantai Burung|Perwira|Tanjungbalai Kota I|Tanjungbalai Kota II'],
      ['tjb_tanjungbalaiutara', 'Tanjungbalai Utara', 2.9715, 99.8025, 'kota', 'Kuala Silo Bestari|Matahalasan|Sejahtera|Tanjungbalai Kota III|Tanjungbalai Kota IV'],
      ['tjb_datukbandar', 'Datuk Bandar', 2.9445, 99.8025, 'kota', 'Gading|Pahang|Pantai Johor|Sijambi|Sirantau'],
      ['tjb_datukbandartimur', 'Datuk Bandar Timur', 2.9525, 99.8185, 'kota', 'Bunga Tanjung|Pulau Simardan|Selat Lancang|Selat Tanjung Medan|Semula Jadi'],
      ['tjb_seitualangraso', 'Sei Tualang Raso', 2.9785, 99.7845, 'pesisir', 'Keramat Kubah|Muara Sentosa|Pasar Baru|Sumber Sari|Sungai Raja'],
      ['tjb_teluknibung', 'Teluk Nibung', 2.9965, 99.8165, 'pesisir', 'Beting Kuala Kapias|Kapias Pulau Buaya|Pematang Pasir|Perjuangan|Sei Merbau']
    ]),

    /* 6. Kota Sibolga — 4 Kecamatan (17 Kelurahan) */
    sibolga: bangun(P, 'Kota Sibolga', [
      ['sbg_sibolgakota', 'Sibolga Kota', 1.7415, 98.7815, 'kota', 'Kota Beringin|Pasar Baru|Pasar Belakang|Pancuran Gerobak'],
      ['sbg_sibolgautara', 'Sibolga Utara', 1.7515, 98.7745, 'pesisir', 'Angin Nauli|Huta Barangan|Huta Tonga-Tonga|Sibolga Ilir|Simare-Mare'],
      ['sbg_sibolgaselatan', 'Sibolga Selatan', 1.7245, 98.7915, 'pesisir', 'Aek Habil|Aek Manis|Aek Muara Pinang|Aek Parombunan'],
      ['sbg_sibolgasambas', 'Sibolga Sambas', 1.7345, 98.7865, 'pesisir', 'Pancuran Bambu|Pancuran Dewa|Pancuran Kerambil|Pancuran Pinang']
    ]),

    /* 7. Kota Padangsidimpuan — 6 Kecamatan (79 Desa/Kelurahan) */
    padangsidimpuan: bangun(P, 'Kota Padangsidimpuan', [
      ['psp_utara', 'Padangsidimpuan Utara', 1.3765, 99.2715, 'kota', 'Batang Ayumi Jae|Batang Ayumi Julu|Bincar|Bonan Dolok|Kantin|Kayu Ombun|Losung Batu|Panyanggar|Sadabuan|Tanobato|Timbangan|Tobat|Ujung Padang|Wek I|Wek II|Wek III|Wek IV'],
      ['psp_selatan', 'Padangsidimpuan Selatan', 1.3625, 99.2725, 'kota', 'Aek Tampang|Hanopan|Losung|Padang Matinggi|Padang Matinggi Lestari|Sidangkal|Silandit|Sitamiang|Sitamiang Baru|Ujung Padang|Wek V|Wek VI'],
      ['psp_tenggara', 'Padangsidimpuan Tenggara', 1.3345, 99.3145, 'mulus', 'Goti|Huta Koje|Huta Lombang|Huta Padang|Labuhan Labo|Labuhan Rasoki|Manegen|Manunggang Jae|Manunggang Julu|Palopat Maria|Perk. Pijorkoling|Pijorkoling|Purwodadi|Salambue|Sihitang|Sigulang|Tarutung Baru'],
      ['psp_batunadua', 'Padangsidimpuan Batunadua', 1.3845, 99.3025, 'mulus', 'Aek Bayur|Aek Najaji|Aek Tuhul|Bargot Topong|Baruas|Batang Bahal|Batunadua Jae|Batunadua Julu|Gunung Hasahatan|Pudun Jae|Pudun Julu|Purbatua PK|Siloting|Simirik|Ujung Gurap'],
      ['psp_hutaimbaru', 'Padangsidimpuan Hutaimbaru', 1.3785, 99.2425, 'bukit', 'Huta Padang|Hutaimbaru|Lembah Lubuk Manik|Lubuk Raya|Palopat Poken|Partihaman Saroha|Sabungan Jae|Sabungan Sipabangun|Singali|Tinjoman Lama'],
      ['psp_angkola', 'Padangsidimpuan Angkola Julu', 1.4345, 99.2545, 'bukit', 'Batu Layan|Joring Lombang|Joring Natobang|Mombang|Pintu Langit Jae|Rimba Soping|Simasom|Simatohir']
    ]),

    /* 8. Kota Gunungsitoli (Pulau Nias) — 6 Kecamatan (101 Desa/Kelurahan) */
    gunungsitoli: bangun(P, 'Kota Gunungsitoli', [
      ['gst_gunungsitoli', 'Gunungsitoli', 1.2845, 97.6145, 'kota', 'Bawodesolo|Boyo|Dahadano Gawu-Gawu|Dahana Tabaloho|Fadoro Lasara|Hilihao|Hilimbaruzo|Hilina\'a|Ilir|Iraonogeba|Lasara Bahili|Lolowonu Niko\'otano|Madula|Madolaoli|Mudik|Miga|Mo\'awo|Ombolata Ulu|Onozitoli Olora|Onozitoli Sifaoroasi|Pasar Gunungsitoli|Saombo|Sifalaete Tabaloho|Sifalaete Ulu|Sihare\'o II Tabaloho|Simandraolo|Sisobahili Tabaloho|Tuhemberua Ulu', true],
      ['gst_utara', 'Gunungsitoli Utara', 1.3645, 97.5745, 'pesisir', 'Afia|Gawu-Gawu Bouso|Hambawa|Hiligodu Ulu|Hilimbosi|Lasara Sowu|Lolo\'ana\'a Lolomoyo|Olora|Teluk Belukar|Tetehosi Afia', true],
      ['gst_selatan', 'Gunungsitoli Selatan', 1.2145, 97.6245, 'bukit', 'Fodo|Hiligara|Hiligodu Ombolata|Lolomboli|Lolofaoso Tabaloho|Luaha Laraga|Mazingo Tabaloho|Ombolata Simenari|Ononamolo I Lot|Onozitoli Tabaloho|Sihare\'o I Tabaloho|Sisobahili I Tanose\'o|Tetehosi Ombolata', true],
      ['gst_barat', 'Gunungsitoli Barat', 1.2485, 97.5645, 'bukit', 'Gada|Hilimbowo Olora|Lolomoyo Tuhemberua|Onohondro|Ononamolo II Lot|Orahili Tumori|Sihare\'o Siwahili|Tumori|Tumori Balohili', true],
      ['gst_aloa', 'Gunungsitoli Alo\'oa', 1.2985, 97.5345, 'bukit', 'Fadoro Hilimbowo|Fadoro You|Iraonolase|Lololawa|Niko\'otano Dao|Orahili Tanose\'o|Tarakhaini|Tetehosi I', true],
      ['gst_idanoi', 'Gunungsitoli Idanoi', 1.1925, 97.6845, 'pesisir', 'Alo\'oa|Awa\'ai|Bawodesolo|Binaka|Dahana|Fowa|Helefanikha|Hiliweto Idanoi|Humene|Idanotae|Lewuoguru Idanoi|Lolo\'ana\'a Idanoi|Ombolata|Onowaembo|Samasi|Sifalaete|Siwalubanua I|Siwalubanua II|Tetehosi II|Tuhegeo I|Tuhegeo II', true]
    ]),

    /* 9. Kab. Deli Serdang (Lubuk Pakam · Bandara Kualanamu) — 22 Kecamatan */
    deliserdang: bangun(P, 'Kab. Deli Serdang', [
      ['dls_lubukpakam', 'Lubuk Pakam', 3.5565, 98.8745, 'kota', 'Bakaran Batu|Cemara|Lubuk Pakam I-II|Lubuk Pakam III|Lubuk Pakam Pekan|Pagar Jati|Pagar Merbau III|Paluh Kemiri|Pasar Melintang|Petapahan|Sekip|Syahmad|Tanjung Garbus I'],
      ['dls_percutseituan', 'Percut Sei Tuan', 3.6385, 98.7685, 'kota', 'Amplas|Bandar Khalipah|Bandar Klippa|Bandar Setia|Cinta Damai|Cinta Rakyat|Kenangan|Kenangan Baru|Kolam|Laut Dendang|Medan Estate|Pematang Lalang|Percut|Saentis|Sampali|Sei Rotan|Sumber Rejo Timur|Tanjung Rejo|Tanjung Selamat|Tembung'],
      ['dls_sunggal', 'Sunggal', 3.5845, 98.5845, 'kota', 'Helvetia|Kampung Lalang|Medan Krio|Mulyorejo|Paya Geli|Puji Mulyo|Purwodadi|Sei Beras Sekata|Sei Mencirim|Sei Semayang|Serba Jadi|Suka Maju|Sumber Melati Diski|Sunggal Kanan|Tanjung Gusta|Tanjung Selamat|Telaga Sari'],
      ['dls_tanjungmorawa', 'Tanjung Morawa', 3.5245, 98.7885, 'kota', 'Aek Pancur|Bandar Labuhan|Bangun Rejo|Bangun Sari|Bangun Sari Baru|Buntu Bedimbar|Dagang Kelambir|Dagang Kerawan|Dalu Sepuluh A|Dalu Sepuluh B|Lengau Seprang|Limau Manis|Medan Sinembah|Naga Timbul|Pekan Tanjung Morawa|Penara Kebun|Perdamaian|Punden Rejo|Sei Merah|Tanjung Baru|Tanjung Morawa A|Tanjung Morawa B|Tanjung Mulia|Telaga Sari|Ujung Serdang|Wonosari'],
      ['dls_delitua', 'Deli Tua', 3.4945, 98.6785, 'kota', 'Deli Tua|Deli Tua Barat|Deli Tua Timur|Kedai Durian|Mekar Sari|Suka Makmur'],
      ['dls_patumbak', 'Patumbak', 3.5045, 98.7125, 'kota', 'Lantasan Baru|Lantasan Lama|Marindal I|Marindal II|Patumbak I|Patumbak II|Patumbak Kampung|Sigara-Gara'],
      ['dls_namorambe', 'Namorambe', 3.4545, 98.6685, 'bukit', 'Batu Gemuk|Batu Mbelin|Batu Penjemuran|Batu Rejo|Bekukul|Cinta Rakyat|Deli Tua|Gunung Berita|Gunung Kelawas|Jaba|Jati Kesuma|Kuta Tengah|Kuta Tualah|Lau Mulgap|Lubang Ido|Namo Batang|Namo Landur|Namo Mbelin|Namo Mbuah|Namo Pakam|Namo Pinang|Namo Rambe|Rimo Mungkur|Rumah Keben|Rumah Mbacang|Salang Tungir|Silue-Lue|Suka Mulia Hilir|Suka Mulia Hulu|Tangkahan|Tanjung Selamat|Timbang Lawan|Ujung Labuhan|Uruk Gedang'],
      ['dls_birubiru', 'Sibiru-Biru', 3.4285, 98.7245, 'bukit', 'Aji Baho|Biru-Biru|Candi Rejo|Kuala Dekah|Kuta Mulyo|Mbaruai|Namo Suro Baru|Namo Tualang|Penanggalan|Peria-Ria|Rumah Gerat|Sarilaba Jahe|Selamat|Sidodadi|Sidomulyo|Tanjung Sena|Mardinding Julu'],
      ['dls_stmhilir', 'STM Hilir', 3.4185, 98.7845, 'bukit', 'Gunung Rintih|Juma Tombak|Kuta Jurung|Lau Rakit|Lau Rempak|Limau Mungkur|Negara Beringin|Penungkiren|Rambai|Siguci|Sumbukan|Tadukan Raga|Talapeta|Talun Kenas|Tala Peta'],
      ['dls_stmhulu', 'STM Hulu', 3.2985, 98.7685, 'bukit', 'Bah Bah Buntu|Durian Empat Mbelang|Durian Tinggung|Gunung Manumpak A|Gunung Manumpak B|Kuta Mbelin|Liang Muda|Liang Pematang|Ranggit-Git|Rumah Lengo|Rumah Rih|Rumah Sumbul|Sibunga-Bunga Hilir|Sipispis|Tana Gara Hulu|Tanjung Bampu|Tanjung Muda|Tanjung Raja|Tanjung Timur|Tiga Juhar'],
      ['dls_bangunpurba', 'Bangun Purba', 3.4245, 98.8785, 'bukit', 'Bagerpang|Bah Balua|Bah Perak|Bandar Gugung|Bandar Kuala|Bandar Meriah|Bangun Purba|Bangun Purba Tengah|Batu Gingging|Batu Rata|Cimahi|Damak Maliho|Greahan|Marombun Barat|Marombun Ujung Jawi|Mbaruai|Perguroan|Rumah Deleng|Sialang|Sibaganding|Suka Damai|Tanjung Purba|Ujung Rambe|Urung Ganjang'],
      ['dls_galang', 'Galang', 3.4325, 98.9185, 'mulus', 'Bandar Kuala|Batu Lokong|Galang Barat|Galang Kota|Galang Suka|Jaharum A|Jaharum B|Juhar Baru|Kelapa Satu|Keramat Gajah|Kotangan|Kotisari|Nogo Rejo|Paku|Paya Itik|Paya Kuda|Paya Sampir|Petangguhan|Petumbukan|Pisang Pala|Pulau Gambar|Pulau Tagor Baru|Sei Karang|Sei Putih|Tanjung Gusti|Tanjung Siporkis|Tanah Abang|Tanah Merah|Timbang Deli'],
      ['dls_pagarmerbau', 'Pagar Merbau', 3.5325, 98.9145, 'mulus', 'Bandar Dolok|Jati Baru|Jati Rejo|Pagar Merbau I|Pagar Merbau II|Perbarakan|Purwodadi|Sidodadi Batu 8|Sidoharjo I Pasar Miring|Sidoharjo I Jati Mulyo|Sukamandi Hilir|Sukamandi Hulu|Suka Mulia|Sumber Rejo|Tanjung Garbus II|Tanjung Garbus Kampung|Tanjung Mulia'],
      ['dls_beringin', 'Beringin', 3.6065, 98.8945, 'pesisir', 'Aras Kabu|Beringin|Emplasmen Kuala Namu|Karang Anyar|Pasar V Kebun Kelapa|Pasar VI Kuala Namu|Serdang|Sidoarjo II Ramunia|Sidodadi Ramunia|Sidourip|Tumpatan'],
      ['dls_pantaicermin', 'Pantai Labu', 3.6585, 98.8985, 'pesisir', 'Bagelen|Bagan Serdang|Binjai Bakung|Denai Kuala|Denai Lama|Denai Sarang Burung|Durian|Kelambir|Kubah Sentang|Paluh Sibaji|Pantai Labu Baru|Pantai Labu Pekan|Perkebunan Ramunia|Pematang Biara|Ramunia I|Ramunia II|Rantau Panjang|Rugemuk|Sei Tuan'],
      ['dls_batangkuis', 'Batang Kuis', 3.6045, 98.8225, 'mulus', 'Bakaran Batu|Baru|Batang Kuis Pekan|Bintang Meriah|Mesjid|Paya Gambar|Sena|Sidodadi|Sugiharjo|Tanjung Sari|Tumpatan Nibung'],
      ['dls_labuhandeli', 'Labuhan Deli', 3.6945, 98.6985, 'pesisir', 'Helvetia|Karang Gading|Manunggal|Pematang Johar|Telaga Tujuh'],
      ['dls_hamparanperak', 'Hamparan Perak', 3.6785, 98.5845, 'pesisir', 'Buluh Cina|Hamparan Perak|Klambir|Klambir Lima Kebon|Klambir Lima Kampung|Klumpang Kebun|Klumpang Kampung|Kota Datar|Kota Rantang|Lama|Paluh Kurau|Paluh Manan|Paya Bakung|Sei Baharu|Sialang Muda|Tandam Hilir I|Tandam Hilir II|Tandam Hulu I|Tandam Hulu II|Tanjung Anom'],
      ['dls_kutalimbaru', 'Kutalimbaru', 3.4745, 98.5325, 'bukit', 'Kuala Lau Bicik|Kuta Limbaru|Lau Bakeri|Namo Mirik|Namo Rube Julu|Pasar X|Perpanden|Sampe Cita|Sawit Rejo|Sei Mencirim|Suka Dame|Suka Makmur|Suka Rende|Tanjung Anom'],
      ['dls_pancurbatu', 'Pancur Batu', 3.4885, 98.6025, 'bukit', 'Baru|Bintang Meriah|Durin Jangak|Durin Simbelang|Durin Tonggal|Gunung Tinggi|Hulu|Lama|Namo Bintang|Namo Riam|Namo Simpur|Pertampilen|Perumnas Simalingkar|Salam Tani|Sei Glugur|Sembahe Baru|Suka Raya|Sugau|Tanjung Anom|Tiang Layar|Tuntungan I|Tuntungan II'],
      ['dls_sibolangit', 'Sibolangit', 3.2985, 98.5625, 'bukit', 'Bandar Baru|Batu Layang|Batu Mbelin|Bengkurung|Betimus Baru|Bingkawan|Buah Nabar|Bukum|Buluh Awar|Cinta Rakyat|Durin Serugun|Ketangkuhen|Kuala|Martelu|Negeri Gugung|Puang Aja|Rumah Kinangkung SP|Rumah Pil-Pil|Rumah Sumbul|Sala Bulan|Sayum Sabah|Sembahe|Sibolangit|Sikeben|Suka Maju|Suka Makmur|Tambunen|Tanjung Beringin|Ujung Deleng'],
      ['dls_gunungmeriah', 'Gunung Meriah', 3.2145, 98.7185, 'bukit', 'Bintang Meriah|Gunung Meriah|Gunung Paribuan|Gunung Seribu|Gunung Sinembah|Kuta Bayu|Kuta Tengah|Marjandi Pematang|Marjandi Tongah|Pekan Gunung Meriah|Simempar|Ujung Meriah']
    ]),

    /* 10. Kab. Langkat (Stabat) — 23 Kecamatan */
    langkat: bangun(P, 'Kab. Langkat', [
      ['lkt_stabat', 'Stabat', 3.7585, 98.4545, 'kota', 'Ara Condong|Banyumas|Dendang|Karang Rejo|Kuala Begumit|Kwala Bingai|Pantai Gemi|Paya Mabar|Perdamaian|Sidomulyo|Stabat Baru|Stabat Lama'],
      ['lkt_binjai', 'Binjai', 3.6585, 98.4745, 'mulus', 'Kuala Begumit|Perdamaian|Sambirejo|Sendang Rejo|Sido Mulyo|Suka Makmur|Tanjung Jati'],
      ['lkt_selesai', 'Selesai', 3.6065, 98.4045, 'mulus', 'Bekulap|Kuta Parit|Kwala Air Hitam|Lau Mulgap|Mancang|Nambiki|Padang Brahrang|Padang Cermin|Pekan Selesai|Perhiasan|Sei Limbat|Selayang|Selayang Baru|Tanjung Merahe'],
      ['lkt_kuala', 'Kuala', 3.5325, 98.3825, 'bukit', 'Balai Kasih|Bekiung|Bela Rakyat|Beruam|Besadi|Blankahan|Dalan Naman|Garunggang|Namo Mbelin|Parit Bindu|Pekan Kuala|Perkebunan Bekiun|Raja Tengah|Sei Penjara|Sido Makmur|Suka Damai'],
      ['lkt_salapian', 'Salapian', 3.4945, 98.2745, 'bukit', 'Adin Tengah|Bandar Telu|Lau Gugur|Lau Tepu|Minta Kasih|Naman Jahe|Panco Warno|Pancasila|Parangguam|Perk. Bandar Telu|Perk. Gelugur Langkat|Perk. Tambunan|Tanjung Langkat|Turangi|Ujung Bandar|Ujung Teran'],
      ['lkt_kutambaru', 'Kutambaru', 3.4285, 98.2345, 'bukit', 'Kaperas|Kuta Gajah|Kutambaru|Marike|Namo Tongan|Perk. Marike|Rampah|Sulkam'],
      ['lkt_seibingei', 'Sei Bingei', 3.4745, 98.4145, 'bukit', 'Belinteng|Durian Lingga|Gunung Ambat|Mekar Jaya|Namu Ukur Selatan|Namu Ukur Utara|Pasar IV Namo Terasi|Pasar VI Kwala Mencirim|Pasar VIII Namo Terasi|Pekan Sawah|Purwobinangun|Rumah Galuh|Simpang Kuta Buluh|Tanjung Gunung|Telagah'],
      ['lkt_bohorok', 'Bahorok', 3.4985, 98.1285, 'bukit', 'Batu Jongjong|Bukit Lawang|Empus|Lau Damak|Musam Pembangunan|Pekan Bahorok|Perk. Bungara|Perk. Pulau Rambong|Perk. Sei Musam|Perk. Turangi|Sampe Raya|Sei Musam Kendit|Sempurna|Simpang Pulau Rambong|Suka Rakyat|Tanjung Lenggang|Timbang Jaya|Timbang Lawan|Ujung Bandar'],
      ['lkt_sirapit', 'Sirapit', 3.5625, 98.2525, 'bukit', 'Aman Damai|Gunung Tinggi|Perk. Amal Tani|Pulau Semikat|Sebertung|Serapit|Sidorejo|Suka Pulung|Sumber Jaya|Tanjung Keriahan'],
      ['lkt_wampu', 'Wampu', 3.7485, 98.3745, 'mulus', 'Besilam Bukit Lembasa|Bingai|Bukit Melintang|Gergas|Gohor Lama|Jentera Stabat|Kebun Balok|Mekar Jaya|Paya Tusam|Pertumbukan|Stabat Lama Barat|Stungkit|Sumber Mulyo|Tanjung Beringin'],
      ['lkt_batangserangan', 'Batang Serangan', 3.7485, 98.2485, 'bukit', 'Batang Serangan|Karya Jadi|Kwala Musam|Namo Sialang|Paluh Pakih Babussalam|Sei Bamban|Sei Musam|Sei Serdang'],
      ['lkt_sawitseberang', 'Sawit Seberang', 3.8285, 98.3085, 'mulus', 'Alur Gadung|Alur Melati|Mekar Sawit|Sawit Hulu|Sawit Seberang|Sei Litur Tasik|Simpang Tiga'],
      ['lkt_padangtualang', 'Padang Tualang', 3.8385, 98.3825, 'mulus', 'Banjaran Raya|Besilam|Bukit Sari|Buluh Telang|Jati Sari|Kuala Besilam|Padang Tualang|Serapuh ABC|Suka Ramai|Tanjung Putus|Tanjung Selamat|Tebing Tanjung Selamat'],
      ['lkt_hinai', 'Hinai', 3.8485, 98.4425, 'mulus', 'Baru Pasar VIII|Batu Melenggang|Cempa|Hinai Kanan|Kebun Lada|Muka Paya|Paya Rengas|Perk. Tanjung Beringin|Suka Damai|Suka Damai Timur|Suka Jadi|Tamaran|Tanjung Mulia'],
      ['lkt_secanggang', 'Secanggang', 3.8485, 98.5285, 'pesisir', 'Cinta Raja|Jaring Halus|Karang Anyar|Karang Gading|Kebun Kelapa|Kepala Sungai|Pantai Gading|Perk. Tanjung Keliling|Secanggang|Selotong|Suka Mulia|Sungai Ular|Tanjung Ibus|Telaga Jernih|Teluk'],
      ['lkt_tanjungpura', 'Tanjung Pura', 3.9025, 98.4245, 'pesisir', 'Baja Kuning|Bubun|Kwala Langkat|Kwala Serapuh|Lalwang|Pantai Cermin|Paya Perupuk|Pekan Tanjung Pura|Pekubuan|Pematang Cengal|Pematang Cengal Barat|Pematang Serai|Pematang Tengah|Pulau Banyak|Serapuh Asli|Suka Maju|Tapak Kuda|Teluk Bakung'],
      ['lkt_gebang', 'Gebang', 3.9825, 98.3625, 'pesisir', 'Air Hitam|Bukit Mengkirai|Dogang|Kwala Gebang|Padang Langkat|Paluh Manis|Pasar Rawa|Paya Bengkuang|Pekan Gebang|Pasiran|Sanggalima'],
      ['lkt_babalan', 'Babalan', 4.0225, 98.2825, 'kota', 'Brandan Barat|Brandan Timur|Brandan Timur Baru|Pelawi Selatan|Pelawi Utara|Securai Selatan|Securai Utara|Teluk Meku'],
      ['lkt_seilepan', 'Sei Lepan', 3.9725, 98.2485, 'mulus', 'Alur Dua|Alur Dua Baru|Harapan Baru|Harapan Jaya|Harapan Maju|Harapan Makmur|Lama|Lama Baru|Mekar Makmur|Puraka I|Puraka II|Sei Bilah|Sei Bilah Timur|Telaga Said'],
      ['lkt_brandanbarat', 'Brandan Barat', 4.0345, 98.2685, 'pesisir', 'Kelantan|Lubuk Kasih|Lubuk Kertang|Perlis|Sei Tualang|Tangkahan Durian|Teluk'],
      ['lkt_besitang', 'Besitang', 4.0885, 98.1745, 'bukit', 'Bukit Mas|Bukit Selamat|Halaban|Kampung Lama|Pekan Besitang|Pir ADB Besitang|Sekoci|Suka Jaya|Suka Tani'],
      ['lkt_pangkalansusu', 'Pangkalan Susu', 4.1185, 98.2225, 'pesisir', 'Alur Cempedak|Beras Basah|Bukit Jengkol|Pangkalan Siata|Paya Tampak|Pintu Air|Pulau Kampai|Pulau Sembilan|Sei Meran|Sei Siur|Tanjung Pasir'],
      ['lkt_pematangjaya', 'Pematang Jaya', 4.1325, 98.1285, 'mulus', 'Damai|Limpahan|Pematang Tengah|Perkebunan Damar Condong|Salahaji|Serang Jaya|Serang Jaya Hilir|Suka Damai']
    ]),

    /* 11. Kab. Karo (Kabanjahe–Berastagi) — 17 Kecamatan */
    karo: bangun(P, 'Kab. Karo', [
      ['kar_kabanjahe', 'Kabanjahe', 3.1015, 98.4915, 'kota', 'Gung Leto|Gung Negeri|Kaban|Kacaribu|Kampung Dalam|Ketaren|Lau Cimba|Lausimomo|Padang Mas|Rumah Kabanjahe|Samura|Sumber Mufakat|Suran'],
      ['kar_berastagi', 'Berastagi', 3.1855, 98.5085, 'kota', 'Daulu|Doulu|Gundaling I|Gundaling II|Gurusinga|Lau Gumba|Raya|Rumah Berastagi|Semangat Gunung|Tambak Lau Mulgap I|Tambak Lau Mulgap II'],
      ['kar_simpatempat', 'Simpang Empat', 3.1485, 98.4345, 'bukit', 'Beganding|Berastepu|Bulan Baru|Gajah|Gamber|Jerah|Kuta Tengah|Lingge|Nangbelawan|Ndokum Siroga|Perteguhen|Pintu Besi|Serumbia|Suka Nalu|Suran|Tiga Pancur|Torong'],
      ['kar_namantaran', 'Naman Teran', 3.1885, 98.4385, 'bukit', 'Bekerah|Gung Pinto|Kebiayen|Kuta Gugung|Kuta Mbelin|Kuta Rayat|Kuta Tonggal|Naman|Ndeskati|Sigarang-Garang|Simacem|Suka Meriah|Suka Nalu|Suka Ndebi'],
      ['kar_merdeka', 'Merdeka', 3.1925, 98.4725, 'bukit', 'Cinta Rakyat|Deram|Gong Sol|Jarangu|Merdeka|Sada Perarih|Semangat|Sempajaya|Ujung Teran'],
      ['kar_payung', 'Payung', 3.1045, 98.3825, 'bukit', 'Batu Karang|Cimbang|Gurukinayan|Payung|Rimo Kayu|Selandi|Suka Meriah|Ujung Payung'],
      ['kar_tiganderket', 'Tiganderket', 3.1365, 98.3325, 'bukit', 'Gunung Merlawan|Jandi Meriah|Kuta Kepar|Kuta Mbaru|KutaMBelin|Mardingding|Nari Gunung I|Nari Gunung II|Penampen|Perbaji|Suka Tendel|Susuk|Tanjung Mbelang|Tanjung Merawa|Tanjung Pulo|Temburun|Tiganderket'],
      ['kar_kutabuluh', 'Kutabuluh', 3.1685, 98.2745, 'bukit', 'Bintang Meriah|Buah Raya|Gunung Meriah|Jinabun|Kutabuluh|Kutabuluh Gugung|Kuta Male|Laubuluh|Liang Melas|Mburidi|Negeri Jahe|Pola Tebu|Rih Tengah|Siabang-Abang|Suka Maju|Ujung Deleng'],
      ['kar_munte', 'Munte', 3.0585, 98.3885, 'bukit', 'Bandar Meriah|Barung Kersap|Biak Nampe|Bulan Jahe|Bulan Julu|Gunung Manumpak|Gunung Saribu|Gurubenua|Kabantua|Kineppen|Kuta Mbaru|Kuta Suah|Kutagerat|Munthe|Nageri|Parimbalang|Pertumbuken|Sarimunte|Sarinembah|Singgamanik|Suka Rame|Tanjung Beringin'],
      ['kar_tigapanah', 'Tigapanah', 3.0845, 98.5425, 'bukit', 'Ajibuhara|Aji Jahe|Aji Julu|Aji Mbelang|Bertah|Bekerah|Bunuraya|Kacinambun|Kubusimbelang|Kuta Bale|Kuta Julu|Kuta Kepar|Kuta Mbelin|Lambar|Lauriman|Lepar Samura|Manuk Mulia|Mulawari|Rumah Sumbul|Seberaya|Simpang Pergendangen|Suka|Suka Maju|Suka Mbayak|Suka Sipilihen|Tigapanah'],
      ['kar_dolatrakyat', 'Dolat Rayat', 3.1685, 98.5445, 'bukit', 'Bukit|Dolat Rayat|Kubucolia|Melas|Sampun|Sugihen|Ujung Sampun'],
      ['kar_barusjahe', 'Barusjahe', 3.1125, 98.5985, 'bukit', 'Barusjahe|Barus Julu|Bulan Julu|Paribun|Penampen|Persadanta|Pertumbuken|Rumamis|Sarimanis|Semangat|Serdang|Sukanalu|Sukajulu|Talimbaru|Tanduk Benua|Tanjung Barus|Tiga Jumpa|Tugu'],
      ['kar_merek', 'Merek', 2.9485, 98.5245, 'bukit', 'Aek Popo|Bandar Tongging|Dokan|Garingging|Kodon-Kodon|Merek|Muliah Rakyat|Naga Lingga|Negeri Tongging|Pancasila|Pangambatan|Partibi Lama|Partibi Tembe|Pengambatan|Regaji|Sibolangit|Situnggaling|Sukamandi|Tongging'],
      ['kar_tigabinanga', 'Tigabinanga', 3.0745, 98.2485, 'bukit', 'Batu Mamak|Bunga Baru|Gunung|Juhar|Kem-Kem|Kuala|Kuta Bangun|Kuta Buara|Kuta Galuh|Kuta Gerat|Kuta Julu|Kuta Raya|Lau Kapur|Limang|Pergendangen|Perbesi|Simolap|Simpang Pergendangen|Suka Julu|Tigabinanga'],
      ['kar_juhar', 'Juhar', 2.9965, 98.3185, 'bukit', 'Batu Gingging|Bekilang|Buluh Pancur|Gunung Juhar|Jandi|Juhar Ginting|Juhar Ginting Sadanioga|Juhar Perangin-Angin|Juhar Tarigan|Keriahen|Ketawaren|Kidupen|Kuta Gugung|Kuta Mbelin|Lau Kidupen|Lau Lingga|Mbetong|Nageri|Namosuro|Naga|Pasar Baru|Pernantin|Sigenderang|Suka Rame|Sugihen'],
      ['kar_laubaleng', 'Laubaleng', 3.1485, 98.0845, 'bukit', 'Buluh Pancur|Durin Rugun|Kuta Mbelin|Laubaleng|Lau Peradep|Lau Peranggunan|Mbal-Mbal Petarum|Martelu|Pardomuan|Perbulan|Pintu Angin|Rambah Tampu|Rih Tengah|Sungai Omas|Tanjung Gunung'],
      ['kar_mardingding', 'Mardingding', 3.2145, 98.0185, 'bukit', 'Bandar Purba|Bukit Makmur|Kuta Pengkih|Lau Garut|Lau Kasumpat|Lau Mulgap|Lau Pakam|Lau Pengulu|Lau Solu|Mardingding|Rimo Bunga|Tanjung Pamah']
    ]),
    /* 12. Kab. Serdang Bedagai (Sei Rampah) — 17 Kecamatan */
    serdangbedagai: bangun(P, 'Kab. Serdang Bedagai', [
      ['sdg_seirampah', 'Sei Rampah', 3.4745, 99.1325, 'kota', 'Cempedak Lobang|Firdaus|Firdaus Estate|Pematang Ganjang|Pematang Pelintahan|Pergulaan|Rambung Estate|Rambung Sialang Hilir|Rambung Sialang Hulu|Rambung Sialang Tengah|Sei Parit|Sei Rampah|Sei Rejo|Silau Rakyat|Simpang Empat|Sinah Kasih|Tanah Raja'],
      ['sdg_perbaungan', 'Perbaungan', 3.5685, 98.9625, 'pesisir', 'Adolina|Batang Terap|Bengkel|Bintang Bayu|Cinta Air|Citaman Jernih|Deli Muda Hilir|Deli Muda Hulu|Jambur Pulau|Kesatuan|Kota Galuh|Lidah Tanah|Lubuk Bayas|Lubuk Cemara|Lubuk Dendang|Lubuk Rotan|Melati II|Melati Kebun|Pantai Cermin Kanan|Pematang Sijonam|Pematang Tatal|Sei Buluh|Sei Nagalawan|Sei Sijenggi|Simpang Tiga Pekan|Suka Beras|Suka Jadi|Tanah Merah|Tanjung Buluh|Tualang'],
      ['sdg_pantaicermin', 'Pantai Cermin', 3.6385, 98.9845, 'pesisir', 'Arapayung|Besar II Terjun|Celawan|Kota Pari|Lubuk Saban|Naga Kisar|Pantai Cermin Kanan|Pantai Cermin Kiri|Pematang Kasih|Sementara|Sungai Ular|Ujung Rambung'],
      ['sdg_telukmengkudu', 'Teluk Mengkudu', 3.5545, 99.0925, 'pesisir', 'Bogak Besar|Liberia|Makmur|Mata Pao|Pasar Baru|Pekan Sialang Buah|Pematang Guntung|Pematang Kuala|Pematang Setrak|Sei Buluh|Sentang|Sialang Buah'],
      ['sdg_tanjungberingin', 'Tanjung Beringin', 3.5045, 99.1945, 'pesisir', 'Bagian Kuala|Mangga Dua|Nagur|Pekan Tanjung Beringin|Pematang Cermai|Pematang Terang|Suka Jadi|Tebing Tinggi'],
      ['sdg_seibamban', 'Sei Bamban', 3.4485, 99.1885, 'mulus', 'Bakaran Batu|Gempolan|Penggalangan|Pon|Rampah Estate|Sei Bamban|Sei Bamban Estate|Sei Belutu|Sei Buluh|Suka Damai'],
      ['sdg_bandarkhalipah', 'Bandar Khalipah', 3.4285, 99.2625, 'pesisir', 'Bandar Tengah|Gelam Sei Serimah|Juhar|Kampung Juhar|Kayu Besar|Pekan Bandar Khalipah'],
      ['sdg_tebingtinggi', 'Tebing Tinggi', 3.3685, 99.1485, 'mulus', 'Bah Sumbu|Jambu|Kedai Damar|Kuta Baru|Mariah Padang|Naga Kesiangan|Paya Bagas|Paya Lombang|Paya Mabar|Penonggol|Pertapaan|Sei Priok|Sei Serimah|Sibulan'],
      ['sdg_tebingsyahbandar', 'Tebing Syahbandar', 3.3545, 99.2185, 'mulus', 'Bahilang|Binjai|Kuta Pinang|Laut Tador|Paya Pasir|Paya Pinang|Penggalangan|Penggalian|Sibulan|Tanah Besi'],
      ['sdg_dolokmasihul', 'Dolok Masihul', 3.3585, 99.0185, 'mulus', 'Aras Panjang|Bah Kerapuh|Bantan|Batu XII|Batu XIII|Blok Sepuluh|Bukit Cermin Hilir|Dame|Dolok Manampang|Dolok Sagala|Durian Puloan|Huta Nauli|Kerapuh|Kota Tengah|Mala Sori|Martebing|Pekan Kamis|Pekan Dolok Masihul|Pertambatan|Sarang Ginting|Sarang Torop|Silau Merawan|Tanjung Maria|Tegal Sari|Ujung Silau'],
      ['sdg_kotarih', 'Kotarih', 3.2485, 98.9185, 'bukit', 'Bandar Bayu|Banjaran Godang|Durian Kondot|Huta Galuh|Kotarih Baru|Kotarih Pekan|Perbahingan|Rubun Dunia|Sei Kari|Sei Ujan-Ujan|Sialtong'],
      ['sdg_silinda', 'Silinda', 3.3045, 98.8945, 'bukit', 'Batu Masagi|Damak Gelugur|Kulasar|Pagar Manik|Pamah|Silinda|Sungai Buaya|Tapak Meriah|Tarean'],
      ['sdg_serbajadi', 'Serba Jadi', 3.3945, 98.9685, 'mulus', 'Bah Sidua-Dua|Karang Tengah|Kelapa Bajohom|Kuala Bali|Manggis|Pulau Gambar|Pulau Tagor|Serba Jadi|Tambak Cekur|Tanjung Harap'],
      ['sdg_pegajahan', 'Pegajahan', 3.4945, 99.0045, 'mulus', 'Bengabing|Bingkat|Jati Mulyo|Karang Anyar|Lestari Dadi|Pegajahan|Petuaran Hilir|Petuaran Hulu|Pondok Tengah|Sennah|Sukajadi|Suka Sari|Tanjung Putus'],
      ['sdg_dolokmerawan', 'Dolok Merawan', 3.1685, 99.1045, 'bukit', 'Afd. VI Dolok Ilir|Afd. VII Dolok Ilir|Bah Damar|Bandarawan|Dolok Merawan|Gunung Para II|Kalembak|Korajim|Limbong|Mainu Tengah|Nagaraja I|Pabatu I|Pabatu II|Pabatu III|Pabatu VI|Panglong|Paritokan'],
      ['sdg_sipispis', 'Sipispis', 3.1945, 98.9985, 'bukit', 'Bartong|Bulu Duri|Damak Urat|Gunung Monako|Gunung Pane|Marjanji|Marubun|Mariah Nagur|Naga Raja|Parlambean|Pispis Kampung|Rimbun|Serbananti|Sibarau|Silau Padang|Simalas|Sipispis|Tinokkah'],
      ['sdg_bintangbayu', 'Bintang Bayu', 3.3145, 98.9585, 'bukit', 'Bandar Magodang|Bandar Negeri|Bandar Pinang Kebun|Bandar Pinang Rambe|Bintang Bayu|Damak Tolong Buho|Dolok Masango|Gudang Garam|Huta Durian|Kampung Kristen|Marihat Dolok|Panombean|Pegajahan Hulu|Pegajahan Kahan|Sarang Giting Hulu|Sarang Giting Kahan|Siahap|Ujung Negeri Hulu|Ujung Negeri Kahan']
    ]),

    /* 13. Kab. Simalungun (Raya · Parapat) — 32 Kecamatan */
    simalungun: bangun(P, 'Kab. Simalungun', [
      ['sml_raya', 'Raya', 2.9685, 98.8545, 'kota', 'Bahapal Raya|Bah Bolon|Bongguran Kariahan|Dame Raya|Dalig Raya|Dolog Huluan|Lokkung Raya|Merek Raya|Pamatang Raya|Pardomuan Nauli|Raya Bayu|Raya Bosi|Sihubu Raya|Silou Buntu|Silou Huluan|Simbou Baru|Siporkas|Sondi Raya'],
      ['sml_siantar', 'Siantar', 2.9885, 99.0885, 'kota', 'Dolok Hataran|Dolok Marlawan|Karang Bangun|Lestari Indah|Marihat Baris|Nusa Harapan|Pamatang Simalungun|Pantoan Maju|Rambung Merah|Sejahtera|Siantar Estate|Silampuyang|Silau Malaha|Silau Manik|Sitalasari|Suak'],
      ['sml_girsangsipanganbolon', 'Girsang Sipangan Bolon', 2.6625, 98.9385, 'danau', 'Girsang|Parapat|Sibaganding|Sipangan Bolon|Sipangan Bolon Mekar|Tiga Raja'],
      ['sml_tanahjawa', 'Tanah Jawa', 2.8685, 99.1885, 'mulus', 'Bah Jambi II|Bah Jambi III|Bah Kisat|Baliju|Balimbingan|Baja Dolok|Bosar Galugur|Maligas Tongah|Marubun Bayu|Marubun Jaya|Mekar Mulia|Muara Mulia|Pagar Jambi|Panombean Marjanji|Pardamean Asih|Parbalogan|Pematang Tanah Jawa|Tanjung Pasir|Totap Majawa'],
      ['sml_hatonduhan', 'Hatonduhan', 2.7545, 99.2085, 'bukit', 'Bosar Nauli|Buntu Bayu|Buntu Turunan|Jawa Tongah|Jawa Tongah II|Parhundalian Jawadipar|Saribu Asih|Tangga Batu|Tonduhan'],
      ['sml_dolokpanribuan', 'Dolok Panribuan', 2.7885, 98.9885, 'bukit', 'Bandar Dolok|Dolok Parmonangan|Dolok Tomuan|Gunung Mariah|Lumban Gorat|Marihat Dolok|Marihat Marsada|Marihat Pondok|Marihat Raja|Negeri Dolok|Palianaopat|Pondok Buluh|Siatasan|Tiga Dolok|Ujung Bondar'],
      ['sml_purba', 'Purba', 2.9045, 98.6985, 'bukit', 'Bandar Sauhur|Bunga Sampang|Hinalang|Huta Raja|Nagori Tongah|Pematang Purba|Purba Dolok|Purba Sipinggan|Purba Tengah|Purba Tua|Purba Tua Etek|Purba Tua Baru|Seribu Jandi|Tiga Runggu|Urung Purba'],
      ['sml_haranggaol', 'Haranggaol Horison', 2.8285, 98.6685, 'danau', 'Haranggaol|Nagori Purba|Purba Horisan|Purba Pasir|Sihalpe'],
      ['sml_dolokpardamean', 'Dolok Pardamean', 2.8185, 98.7885, 'bukit', 'Buttu Bayu Panei Raja|Dolok Saribu|Nagori Bayu|Parik Sabungan|Sibuntuon|Sihemun Baru|Silikkit|Sirube-Rube Gunung Purba|Tanjung Saribu|Tiga Ras|Togu Domu Nauli'],
      ['sml_pematangsidamanik', 'Pematang Sidamanik', 2.8145, 98.8985, 'bukit', 'Bandar Manik|Gorak|Jorlang Huluan|Pamatang Sidamanik|Pamatang Tambun Raya|Sait Buttu Saribu|Sarimattin|Sihaporas|Simantin|Sipolha Horison'],
      ['sml_sidamanik', 'Sidamanik', 2.8685, 98.9185, 'bukit', 'Ambarisan|Bahal Gajah|Bah Biak|Bah Butong I|Bah Butong II|Birong Ulu Manriah|Bukit Rejo|Kebun Sayur|Manik Hataran|Manik Maraja|Manik Rambung|Mekar Sidamanik|Sarimatondang|Sidamanik|Tiga Bolon'],
      ['sml_jorlanghataran', 'Jorlang Hataran', 2.8685, 98.9785, 'bukit', 'Bah Birong Ulu|Bah Sampuran|Dipar Hataran|Dolok Marlawan|Dolok Parriasan|Jorlang Hataran|Kasindir|Pagar Pinang|Panombean Huta Urung|Pematang Jorlang|Pinang Ratus|Sibunga-Bunga|Tiga Balata'],
      ['sml_panei', 'Panei', 2.9185, 98.9685, 'bukit', 'Bah Bolon Tongah|Bah Liran Siborna|Bangun Dasmariah|Bangun Rakyat|Bangun Sitolu Bah|Janggir Leto|Mekar Sari Raya|Nauli Baru|Panei Tongah|Rawang Pardomuan Nauli|Siborna|Sigodang|Sigodang Barat|Simantin Pane Dame|Simpang Raya|Simpang Raya Dasma|Sipoldas'],
      ['sml_panombeanpanei', 'Panombeian Panei', 2.9385, 98.9885, 'bukit', 'Banuh Raya|Janjimatogu|Marjandi|Marjandi Pisang|Naga Bosar|Naga Jaya I|Naga Jaya II|Panombeian|Pematang Panei|Pematang Panombeian|Rukun Mulyo|Sibaganding|Simbolon Tengkoh|Simpang Panei|Talun Kondot'],
      ['sml_rayakahean', 'Raya Kahean', 3.0985, 98.9145, 'bukit', 'Ambarokan Pane Raya|Bah Bulian|Bah Tonang|Bangun Raya|Banjaran|Durian Banggal|Gunung Datas|Marubun Siboras|Pamatang Raya|Panduman|Puli Buah|Sambosar Raya|Sindar Raya|Sorba Dolog'],
      ['sml_siloukahean', 'Silou Kahean', 3.1685, 98.8485, 'bukit', 'Bah Sarimah|Bandar Maruhur|Bandar Nagori|Buttu Bayu|Damakitang|Dolok Marawa|Dolok Saribu Bangun|Mariah Buttu|Naga Dolok|Naga Tani|Negeri Dolok|Pardomuan Bandar|Pardomuan Tongah|Sinasih|Silau Dunia|Silau Paribuan|Tani'],
      ['sml_doloksilau', 'Dolok Silau', 3.0745, 98.6985, 'bukit', 'Bosi Sinombah|Cingkes|Dolok Mariah|Huta Saing|Marubun Lokkung|Paribuan|Perasmian|Saran Padang|Silau Marawan|Tanjung Purba|Togur|Ujung Bawang|Ujung Mariah|Ujung Saribu'],
      ['sml_silimakuta', 'Silimakuta', 2.9485, 98.5845, 'bukit', 'Bangun Mariah|Mardinding|Purba Sinomba|Purba Tua|Sinar Baru|Saribu Dolok|Ujung Mariah'],
      ['sml_pamatangsilimakuta', 'Pamatang Silimakuta', 2.9185, 98.5485, 'bukit', 'Bandar Saribu|Naga Bosar|Naga Mariah|Silimakuta Barat|Sinar Naga Mariah|Tiga Raja|Ujung Meriah|Ujung Saribu'],
      ['sml_dolokbatunanggar', 'Dolok Batu Nanggar', 3.1125, 99.1345, 'mulus', 'Aman Sari|Bahung Huluan|Bahung Kahean|Bandar Selamat|Dolok Ilir I|Dolok Ilir II|Dolok Mainu|Dolok Merangir I|Dolok Merangir II|Dolok Tenera|Kahean|Naga Jaya|Padang Mainu|Serbelawan|Silenduk|Tarutung'],
      ['sml_tapian', 'Tapian Dolok', 3.0625, 99.0925, 'mulus', 'Batu Silangit|Dolok Kahean|Dolok Maraja|Dolok Simbolon|Dolok Ulu|Naga Dolok|Negeri Bayu Muslimin|Pamatang Dolok Kahean|Purbasari|Sinaksak|Tanjung Purba'],
      ['sml_gunungmalela', 'Gunung Malela', 3.0385, 99.1885, 'mulus', 'Bandar Siantar|Bangun|Bukit Maraja|Dolok Malela|Lingga|Margomulyo|Margo Mulio|Nusa Jaya|Pamatang Asilum|Pamatang Gajing|Pamatang Sah Kuda|Sahkuda Bayu|Senio|Serapuh|Silau Malela|Silulu'],
      ['sml_gunungmaligas', 'Gunung Maligas', 3.0325, 99.1125, 'mulus', 'Bandar Malela|Gajing|Hutadipar|Karang Anyer|Karang Rejo|Karang Sari|Rabuhit|Silau Bayu|Tumorang'],
      ['sml_hutabayuraja', 'Huta Bayu Raja', 2.9145, 99.3185, 'mulus', 'Bahal Batu|Bosar Bayu|Dolok Sinumbah|Jawa Baru|Maligas Bayu|Manrayap Bayu|Mariah Hombang|Marihat Mayang|Pematang Jawa|Pokan Baru|Pulo Bayu|Raja Maligas|Raja Maligas I|Silakkidir|Talang Bayu'],
      ['sml_jawamaraja', 'Jawa Maraja Bah Jambi', 2.9385, 99.2425, 'mulus', 'Bah Joga|Bahalat Bayu|Jawa Maraja|Mariah Jambi|Mekar Bahalat|Moho|Negeri Bayu|Tanjung Maraja'],
      ['sml_pematangbandar', 'Pematang Bandar', 3.0945, 99.2485, 'mulus', 'Bandar Manis|Kandangan|Kerasaan I|Kerasaan II|Mariah Bandar|Pardomuan Nauli|Pematang Bandar|Purba Ganda|Purwodadi|Purwosari|Talun Madear|Talun Rejo|Wonorejo'],
      ['sml_bandarhuluan', 'Bandar Huluan', 3.1325, 99.2185, 'mulus', 'Bah Gunung|Bandar Betsy I|Bandar Betsy II|Bandar Tongah|Larangan|Naga Jaya I|Naga Jaya II|Naga Soppa|Silo Jawa|Tanjung Hataran'],
      ['sml_bandarmaslam', 'Bandar Masilam', 3.1685, 99.3145, 'mulus', 'Bandar Masilam|Bandar Masilam II|Bandar Rejo|Bandar Silou|Bandar Tinggi|Gunung Serawan|Lias Baru|Panombean Baru|Partimbalan|Silo Baru'],
      ['sml_bandar', 'Bandar', 3.1645, 99.3425, 'kota', 'Bah Lias|Bandar Jawa|Bandar Pulo|Bandar Rakyat|Marihat Bandar|Naga Raja|Perdagangan I|Perdagangan II|Perdagangan III|Perlanaan|Pematang Kerasaan|Pematang Kerasaan Rejo|Sidotani|Sugarang Bayu|Timbaan|Wonokerto'],
      ['sml_bosarmaligas', 'Bosar Maligas', 2.9885, 99.3545, 'mulus', 'Adil Makmur|Boluk|Bosar Maligas|Dusun Pengkolan|Gunung Bayu|Marihat Buttu|Marihat Tanjung|Mayang|Mekar Rejo|Nanggar Bayu|Parbutaran|Sei Mangkei|Sei Torop|Sidomulyo|Talun Saragih|Teladan|Tempel Jaya'],
      ['sml_ujungpadang', 'Ujung Padang', 3.0485, 99.4545, 'mulus', 'Aek Gerger Sidodadi|Bangun Sordang|Banjar Hulu|Dusun Ulu|Huta Parik|Kampung Lalang|Pagar Bosi|Pulo Pitu Marihat|Riah Naposo|Sayur Matinggi|Sei Merbau|Siringan-Ringan|Sordang Baru|Sordang Bolon|Tanjung Rapuan|Tarmining|Teluk Lapian|Tinjoan|Tinjowan|Ujung Padang'],
      ['sml_dolokmasagal', 'Dolok Masagal', 2.8685, 98.8185, 'bukit', 'Bah Bolon|Bintang Mariah|Dolog Huluan|Parjalangan|Pamatang Sinaman|Raya Huluan|Raya Usang|Siantar Jaya|Silau Buntu|Sinaman Labah']
    ]),

    /* 14. Kab. Batu Bara (Lima Puluh) — 12 Kecamatan */
    batubara: bangun(P, 'Kab. Batu Bara', [
      ['bbr_limapuluh', 'Lima Puluh', 3.1785, 99.4385, 'kota', 'Antara|Barung-Barung|Empat Negeri|Kwala Gunung|Lima Puluh Kota|Mangkai Baru|Mangkai Lama|Perkebunan Dolok|Perk. Lima Puluh|Perk. Tanah Gambus|Simpang Gambus|Sumber Makmur'],
      ['bbr_limapuluhpesisir', 'Lima Puluh Pesisir', 3.2485, 99.4885, 'pesisir', 'Barung-Barung|Bulan-Bulan|Gambus Laut|Guntung|Lubuk Cuik|Pasir Permit|Pematang Panjang|Pematang Tengah|Perupuk|Titi Merah'],
      ['bbr_datuklimapuluh', 'Datuk Lima Puluh', 3.1385, 99.4685, 'mulus', 'Air Hitam|Cahaya Pardomuan|Empat Negeri|Kwala Indah|Lubuk Besar|Lubuk Hulu|Perk. Kwala Gunung|Perk. Tanah Itam Ulu|Simpang Dolok|Sumber Rejo'],
      ['bbr_talawi', 'Talawi', 3.2245, 99.5425, 'pesisir', 'Bagan Dalam|Benteng Jaya|Dahari Indah|Dahari Selebar|Gunung Rante|Indra Yaman|Labuhan Ruku|Mesjid Lama|Padang Genting|Pahang|Panjang|Perk. Petatal|Sei Muka|Sukarame|Tanjung Tiram'],
      ['bbr_tanjungtiram', 'Tanjung Tiram', 3.2285, 99.5785, 'pesisir', 'Bagan Arya|Bandar Rahmat|Bogak|Guntung|Pahlawan|Suka Jaya|Suka Maju|Tanjung Tiram'],
      ['bbr_nibunghangus', 'Nibung Hangus', 3.1685, 99.6345, 'pesisir', 'Bagan Baru|Bandar Sono|Jati Mulia|Kapal Merah|Lima Laras|Mekar Laras|Pematang Rambai|Sei Mentaram|Tanjung Mulia|Ujung Kubu'],
      ['bbr_seibalai', 'Sei Balai', 3.0945, 99.5985, 'mulus', 'Benteng|Durian|Kwala Sikasim|Mekar Baru|Mekar Mulio|Perjuangan|Perkebunan Sei Balai|Perkebunan Sei Bejangkar|Sei Balai|Sei Bejangkar|Sidomulyo|Suka Ramai|Sukorejo|Tanah Merah'],
      ['bbr_seirawai', 'Sei Suka', 3.2845, 99.3285, 'mulus', 'Brohol|Kuala Indah|Kuala Tanjung|Pematang Jering|Pematang Kuing|Sei Suka Deras|Simodong|Simpang Kopi|Tanjung Gading|Tanjung Muda'],
      ['bbr_airputih', 'Air Putih', 3.2745, 99.3785, 'kota', 'Aras|Indrapura|Indrasakti|Limau Sundai|Pasar Lapan|Pematang Panjang|Perk. Sipare-Pare|Sipare-Pare|Sukaraja|Suka Ramai|Tanah Rendah|Tanjung Harapan|Tanjung Kubah|Tanjung Muda|Titi Payung'],
      ['bbr_medangderas', 'Medang Deras', 3.4185, 99.3185, 'pesisir', 'Aek Nauli|Cengkering Pekan|Durian|Lalang|Mandarsah|Medang|Medang Baru|Nenasiam|Pagurawan|Pangkalan Dodek|Pangkalan Dodek Baru|Pematang Cengkering|Pematang Nibung|Sei Buah Keras|Sei Raja|Sei Rakyat|Sido Mulyo|Tanjung Sigoni'],
      ['bbr_lauttador', 'Laut Tador', 3.2485, 99.2785, 'mulus', 'Dewi Sri|Kandangan|Laut Tador|Mekar Sari|Pelanggiran Laut Tador|Perk. Tanjung Kasau|Sei Simujur|Tanjung Kasau|Tanjung Prapat|Tanjung Seri'],
      ['bbr_datuktanahdatar', 'Datuk Tanah Datar', 3.1885, 99.4985, 'mulus', 'Bangkang|Binjai Baru|Glugur Makmur|Karang Baru|Mekar Baru|Perk. Petatal|Perk. Tanah Datar|Sei Muka|Sumber Tani']
    ]),

    /* 15. Kab. Asahan (Kisaran) — 25 Kecamatan */
    kisaran: bangun(P, 'Kab. Asahan', [
      ['ash_kisaranbarat', 'Kota Kisaran Barat', 2.9815, 99.6185, 'kota', 'Bunut|Bunut Barat|Dadi Mulyo|Kisaran Baru|Kisaran Kota|Mekar Baru|Sei Renggas|Sendang Sari|Sidodadi|Sidomukti|Tebing Kisaran|Tegal Sari'],
      ['ash_kisarantimur', 'Kota Kisaran Timur', 2.9885, 99.6345, 'kota', 'Gambir Baru|Karang Anyer|Kedai Ledang|Kisaran Naga|Kisaran Timur|Lestari|Mutiara|Selawan|Sentang|Siumbut Baru|Siumbut-Umbut|Teladan'],
      ['ash_airjoman', 'Air Joman', 2.9785, 99.7285, 'mulus', 'Air Joman|Air Joman Baru|Banjar|Binjai Serbangan|Pasar Lembu|Punggulan|Subur'],
      ['ash_tanjungbalai', 'Tanjung Balai', 3.0145, 99.8325, 'pesisir', 'Asahan Mati|Bagian Asahan|Bagan Asahan Baru|Bagan Asahan Pekan|Kapias Batu VIII|Pematang Sei Baru|Sei Apung|Sei Apung Jaya'],
      ['ash_seikepayang', 'Sei Kepayang', 2.9045, 99.8445, 'pesisir', 'Bangun Baru|Perbangunan|Pertahanan|Sei Kepayang Kanan|Sei Kepayang Tengah|Sei Paham'],
      ['ash_seikepayangbarat', 'Sei Kepayang Barat', 2.9185, 99.7985, 'mulus', 'Sei Jawi-Jawi|Sei Lendir|Sei Nangka|Sei Serindan|Sei Tualang Pandau'],
      ['ash_seikepayangtimur', 'Sei Kepayang Timur', 2.8685, 99.8845, 'pesisir', 'Sarang Helang|Sei Lunang|Sei Pasir|Sei Sembilang|Sei Tempurung'],
      ['ash_simpangempat', 'Simpang Empat', 2.8985, 99.6885, 'mulus', 'Anjung Ganjang|Perk. Hessa|Perk. Sukaraja|Sei Dua Hulu|Sei Lama|Silomlom|Simpang Empat|Sipaku Area'],
      ['ash_airbatu', 'Air Batu', 2.9345, 99.5145, 'mulus', 'Air Genting|Air Teluk Hessa|Danau Sijabut|Hessa Air Genting|Hessa Perlompongan|Perk. Air Batu I-II|Perk. Air Batu III-IX|Perk. Pulahan|Pinanggiripan|Pulau Pule|Sei Alim Ulu|Sijabut Teratai'],
      ['ash_pulobandring', 'Pulo Bandring', 2.9945, 99.5745, 'mulus', 'Bunut Seberang|Gedangan|Perhutaan Silau|Pulo Bandring|Suka Damai|Suka Damai Barat|Suka Makmur|Taman Sari|Tanah Rakyat|Tanjung Alam'],
      ['ash_rawangpancaarga', 'Rawang Panca Arga', 3.0385, 99.6745, 'mulus', 'Panca Arga|Pondok Bungur|Rawang Baru|Rawang Lama|Rawang Pasar IV|Rawang Pasar V|Rawang Pasar VI'],
      ['ash_meranti', 'Meranti', 3.0685, 99.5845, 'mulus', 'Air Putih|Gajah|Meranti|Perk. Sei Balai|Serdang|Suka Jadi|Sungai Beluru'],
      ['ash_siloulaut', 'Silau Laut', 3.0845, 99.7285, 'pesisir', 'Bangun Sari|Lubuk Palas|Silau Bonto|Silau Jawa|Silau Laut'],
      ['ash_buntupane', 'Buntu Pane', 2.9185, 99.4425, 'bukit', 'Ambalutu|Buntu Pane|Karya Ambalutu|Lestari|Mekar Sari|Perk. Sei Silau|Prapat Janji|Sei Silau Timur|Sionggang'],
      ['ash_tinggiraja', 'Tinggi Raja', 3.0285, 99.4985, 'mulus', 'Depan Tinggi Raja|Piasa Ulu|Perk. Piasa Ulu|Sidomulyo|Sumber Harapan|Teladan|Terusan Tengah|Tinggi Raja'],
      ['ash_setiajanji', 'Setia Janji', 2.9785, 99.4945, 'mulus', 'Bangun Sari|Sei Silau Barat|Sei Silau Tua|Silau Maraja|Urung Pane'],
      ['ash_bandarpasirmandoge', 'Bandar Pasir Mandoge', 2.7485, 99.3285, 'bukit', 'Bandar Pasir Mandoge|Gotting Sidodadi|Huta Bagasan|Huta Padang|Suka Makmur|Sei Kopas|Sei Nadoras|Silau Jawa|Tomuan Holbung'],
      ['ash_bandarpulau', 'Bandar Pulau', 2.6885, 99.4985, 'bukit', 'Aek Nagali|Bandar Pulau Pekan|Buntu Maraja|Gajah Sakti|Gonting Malaha|Gunung Berkat|Huta Rao|Padang Pulau|Perk. Aek Tarum|Perk. Padang Pulau'],
      ['ash_aeksongsongan', 'Aek Songsongan', 2.6585, 99.5645, 'bukit', 'Aek Bamban|Aek Songsongan|Lobujior|Marjanji Aceh|Mekar Marjanji|Perk. Bandar Pulau|Perk. Bandar Selamat|Situnjak|Tangga'],
      ['ash_rauning', 'Rahuning', 2.7585, 99.5685, 'mulus', 'Batu Anam|Gunung Melayu|Perk. Aek Nagaga|Perk. Gunung Melayu|Rahuning|Rahuning I|Rahuning II'],
      ['ash_pulorakyat', 'Pulau Rakyat', 2.7085, 99.6185, 'mulus', 'Bangun|Baru|Manis|Mekar Sari|Orika|Ofa Padang Mahondang|Padang Mahondang|Perk. Ofa Padang Mahondang|Pulau Rakyat Pekan|Pulau Rakyat Tua|Sei Piring|Tunggul 45'],
      ['ash_aekledong', 'Aek Ledong', 2.6345, 99.6545, 'mulus', 'Aek Bange|Aek Korsik|Aek Ledong|Aek Nabuntu|Ledong Barat|Ledong Timur|Padang Sipirok|Suka Damai'],
      ['ash_seidadap', 'Sei Dadap', 2.9285, 99.6245, 'mulus', 'Bahung Sibatu-Batu|Pasiran|Perk. Sei Dadap I-II|Perk. Sei Dadap III-IV|Sei Alim Hasak|Sei Kamah Baru|Sei Kamah I|Sei Kamah II|Tanjung Alam|Tanjung Asri'],
      ['ash_telukdalam', 'Teluk Dalam', 2.8485, 99.6245, 'mulus', 'Air Teluk Kiri|Mekar Tanjung|Perk. Teluk Dalam|Pulau Maria|Pulau Tanjung|Teluk Dalam'],
      ['ash_aekkuasan', 'Aek Kuasan', 2.6945, 99.5885, 'mulus', 'Aek Loba|Aek Loba Afdeling I|Aek Loba Pekan|Alang Bonbon|Loburappa|Rawa Sari|Sengon Sari']
    ]),

    /* 16. Kab. Labuhanbatu (Rantauprapat) — 9 Kecamatan */
    rantauprapat: bangun(P, 'Kab. Labuhanbatu', [
      ['lbt_rantauutara', 'Rantau Utara', 2.1045, 99.8285, 'kota', 'Aek Tapa|Binaraga|Cendana|Kartini|Padang Bulan|Padang Matinggi|Pulo Padang|Rantauprapat|Sirandorung|Siringo-Ringo'],
      ['lbt_rantauselatan', 'Rantau Selatan', 2.0845, 99.8345, 'kota', 'Bakaran Batu|Danobale|Lobusona|Pardamean|Sidorejo|Sigambal|Sioldengan|Ujung Bandar|Ujung Kompas'],
      ['lbt_bilahbarat', 'Bilah Barat', 2.1545, 99.7885, 'mulus', 'Aek Buru Selatan|Bandar Kumbul|Janji|Kampung Baru|Kwala Bangka|Sibargot|Tanjung Medan|Tebing Linggahara|Tebing Linggahara Baru|Ujung Batu'],
      ['lbt_bilahhulu', 'Bilah Hulu', 2.1245, 99.9385, 'mulus', 'Bandar Tinggi|Emplasmen Aek Nabara|Gunung Selamat|Kampung Dalam|Linggatiga|Meranti|N-1 Aek Nabara|N-2 Aek Nabara|N-3 Aek Nabara|N-4 Aek Nabara|N-5 Aek Nabara|N-6 Aek Nabara|N-7 Aek Nabara|N-8 Aek Nabara|Pematang Seleng|Perbaungan|Pondok Batu|S-1 Aek Nabara|S-2 Aek Nabara|S-3 Aek Nabara|S-4 Aek Nabara|S-5 Aek Nabara|S-6 Aek Nabara|Tanjung Siram'],
      ['lbt_bilahhilir', 'Bilah Hilir', 2.3885, 100.0685, 'pesisir', 'Kampung Bilah|Negeri Baru|Negeri Lama|Negeri Lama Seberang|Perk. Bilah|Perk. Negeri Lama|Perk. Sennah|Sei Kasih|Sei Tarolat|Sei Tampang|Selat Besar|Sidomulyo|Tanjung Haloban'],
      ['lbt_panaihulu', 'Panai Hulu', 2.4885, 100.1285, 'pesisir', 'Ajamu|Cinta Makmur|Meranti Paham|Perk. IV Ajamu|Sei Jawi-Jawi|Sei Sentosa|Tanjung Sarang Elang|Teluk Sentosa'],
      ['lbt_panaitengah', 'Panai Tengah', 2.4485, 100.2585, 'pesisir', 'Bagan Bilah|Labuhan Bilik|Pasar Tiga|Sei Merdeka|Sei Nahodaris|Sei Pelancang|Sei Rakyat|Sei Siarti|Selat Beting|Telaga Suka'],
      ['lbt_panaihilir', 'Panai Hilir', 2.6685, 100.1485, 'pesisir', 'Sei Baru|Sei Berombang|Sei Lumut|Sei Penggantungan|Sei Sakat|Sei Sanggul|Sei Tawar|Wonosari'],
      ['lbt_pangkatan', 'Pangkatan', 2.1785, 99.9885, 'mulus', 'Kampung Padang|Pangkatan|Perk. Pangkatan|Sennah|Sidorukun|Tanjung Harapan|Tebing Tinggi Pangkatan']
    ]),

    /* 17. Kab. Labuhanbatu Utara (Aek Kanopan) — 8 Kecamatan */
    labuhanbatuutara: bangun(P, 'Kab. Labuhanbatu Utara', [
      ['lbu_kualuhhulu', 'Kualuh Hulu', 2.5745, 99.6345, 'kota', 'Aek Kanopan|Aek Kanopan Timur|Kuala Beringin|Londut|Perk. Hanna|Perk. Kanopan Ulu|Perk. Labuhan Haji|Perk. Membang Muda|Pulo Dogom|Suka Rame|Suka Rame Baru'],
      ['lbu_kualuhselatan', 'Kualuh Selatan', 2.4785, 99.6545, 'mulus', 'Bandar Lama|Damuli Kebun|Damuli Pekan|Gunting Saga|Hasang|Lobuhuala|Perk. Damuli|Siamporik|Sidua-Dua|Simangalam|Sonomartani|Tanjung Pasir'],
      ['lbu_kualuhleidong', 'Kualuh Leidong', 2.7585, 99.9845, 'pesisir', 'Air Hitam|Kelapa Sebatang|Pangkalan Lunang|Simandulang|Tanjung Leidong|Teluk Pulai Dalam|Teluk Pulai Luar'],
      ['lbu_kualuhhilir', 'Kualuh Hilir', 2.6145, 99.8985, 'pesisir', 'Kampung Mesjid|Kuala Bangka|Sei Apung|Sei Sentang|Tanjung Mangedar|Teluk Binjai|Teluk Piai'],
      ['lbu_aekkuo', 'Aek Kuo', 2.4485, 99.7845, 'mulus', 'Aek Korsik|Bandar Selamat|Karang Anyar|Padang Halaban|Perk. Padang Halaban|Perk. Panigoran|Purworejo|Sidomulyo'],
      ['lbu_marbau', 'Marbau', 2.3385, 99.7545, 'mulus', 'Aek Hitetoras|Aek Tapa|Babussalam|Belongkut|Bulungihit|Loburappa|Marbau|Marbau Selatan|Perk. Brussel|Perk. Marbau Selatan|Perk. Milano|Perk. Pernantian|Pulo Bargot|Simpang Empat|Sipare-Pare Hilir|Sipare-Pare Tengah|Sumber Mulyo|Tubiran'],
      ['lbu_naixx', 'Na IX-X', 2.2585, 99.7545, 'bukit', 'Aek Kota Batu|Bangun Rejo|Batu Tunggal|Hatapang|Kampung Pajak|Meranti Omas|Pasang Lela|Pematang|Perk. Berangir|Pulo Jantan|Silumajang|Simpang Marbau|Sungai Raja'],
      ['lbu_aeknatas', 'Aek Natas', 2.4285, 99.6185, 'bukit', 'Adian Torop|Bandar Durian|Kampung Yaman|Pangkalan|Perk. Aek Pamingke|Perk. Halimbe|Poldung|Rombisan|Sibito|Simonis|Terang Bulan|Ujung Padang']
    ]),

    /* 18. Kab. Labuhanbatu Selatan (Kotapinang) — 5 Kecamatan */
    labuhanbatuselatan: bangun(P, 'Kab. Labuhanbatu Selatan', [
      ['lbs_kotapinang', 'Kotapinang', 1.8845, 100.0885, 'kota', 'Hadundung|Kotapinang|Mampang|Pasir Tuntung|Perk. Nagodang|Perk. Normark|Perk. Sei Rumbia|Simatahari|Sisumut|Sosopan'],
      ['lbs_kampungrakyat', 'Kampung Rakyat', 2.0245, 100.1285, 'mulus', 'Air Merah|Kebun Teluk Panji|Perk. Batang Seponggol|Perk. Perlabian|Perk. Teluk Panji|Perk. Tolan I-II|Perlabian|Sri Pinang|Tanjung Medan|Tanjung Mulia|Tanjung Selamat|Teluk Panji|Teluk Panji I|Teluk Panji II|Teluk Panji III|Teluk Panji IV'],
      ['lbs_torgamba', 'Torgamba', 1.7345, 100.2845, 'mulus', 'Aek Batu|Aek Raso|Asam Jawa|Bangai|Beringin Jaya|Bukit Tujuh|Bunut|Pangarungan|Pinang Dame|Rasau|Sei Meranti|Teluk Rampah|Torgamba|Torganda'],
      ['lbs_sungaikanan', 'Sungai Kanan', 1.8045, 99.9545, 'bukit', 'Batang Nadenggan|Hajoran|Huta Godang|Langga Payung|Marsonja|Parimburan|Sabungan|Sampean|Ujung Gading'],
      ['lbs_silangkitang', 'Silangkitang', 1.9485, 99.9485, 'mulus', 'Aek Goti|Binanga Dua|Mandala Sena|Rintis|Suka Dame|Ulumahuam']
    ]),

    /* 19. Kab. Dairi (Sidikalang) — 15 Kecamatan */
    dairi: bangun(P, 'Kab. Dairi', [
      ['dai_sidikalang', 'Sidikalang', 2.7425, 98.3185, 'kota', 'Batang Beruh|Belang Malum|Bintang|Bintang Hulu|Bintang Mersada|Huta Rakyat|Kalang|Kalang Simbara|Kuta Gambir|Sidiangkat|Sidikalang'],
      ['dai_sitinjo', 'Sitinjo', 2.7245, 98.3685, 'bukit', 'Panjaitan|Sitinjo|Sitinjo I|Sitinjo II'],
      ['dai_parbuluan', 'Parbuluan', 2.6685, 98.4185, 'bukit', 'Bangun|Bangun I|Lae Hole|Lae Hole I|Lae Hole II|Parbuluan I|Parbuluan II|Parbuluan III|Parbuluan IV|Parbuluan V|Parbuluan VI'],
      ['dai_sumbul', 'Sumbul', 2.7445, 98.3985, 'bukit', 'Barisan Nauli|Dolok Tolong|Kuta Gugung|Pangguruan|Pargambiran|Pegagan Julu I|Pegagan Julu II|Pegagan Julu III|Pegagan Julu IV|Pegagan Julu V|Pegagan Julu VI|Pegagan Julu VII|Pegagan Julu VIII|Pegagan Julu IX|Pegagan Julu X|Perjuangan|Sileuh-Leuh Parsaoran|Tanjung Beringin|Tanjung Beringin I'],
      ['dai_pegaganhilir', 'Pegagan Hilir', 2.8685, 98.3785, 'bukit', 'Bandar Huta Usang|Bukit Baru|Bukit Tinggi|Kuta Usang|Laksa|Linggaraja|Linggaraja II|Mbinanga|Onan Lama|Perik Mbue|Simanduma|Simartugan|Tanjung Saluksuk'],
      ['dai_silahisabungan', 'Silahisabungan', 2.8145, 98.5245, 'danau', 'Paropo|Paropo I|Silalahi I|Silalahi II|Silalahi III'],
      ['dai_tigalingga', 'Tigalingga', 2.9185, 98.2285, 'bukit', 'Bertungen Julu|Juma Gerat|Lau Bagot|Lau Mil|Lau Molgap|Lau Pakpak|Lau Sireme|Palding|Palding Jaya Sumbul|Sarintonu|Suka Makmur|Sumbul Tengah|Tigalingga|Ujung Teran'],
      ['dai_gunungsitember', 'Gunung Sitember', 2.9645, 98.1885, 'bukit', 'Batu Gun-Gun|Bukit Lau Kersik|Gundaling|Gunung Sitember|Kendit Liang|Lau Lebah|Rante Besi|Tupak Raja'],
      ['dai_tanahpinem', 'Tanah Pinem', 3.0445, 98.0845, 'bukit', 'Alur Subur|Balandua|Harapan|Kempawa|Kuta Buluh|Kuta Gamber|Lau Njuhar I|Lau Tawar|Liang Jering|Mangan Molih|Pamah|Pasir Mbelang|Pasir Tengah|Renun|Sinar Pagi|Suka Dame|Tanah Pinem'],
      ['dai_siempatnempu', 'Siempat Nempu', 2.8045, 98.2685, 'bukit', 'Adian Gupa|Adian Nangka|Buntu Raja|Gomit|Huta Imbaru|Jumantuang|Juma Siulok|Juma Teguh|Maju|Mbinanga|Sinampang|Sihorbo|Sosor Lontung'],
      ['dai_siempatnempuhulu', 'Siempat Nempu Hulu', 2.8045, 98.3285, 'bukit', 'Bakal Julu|Gunung Meriah|Kuta Tengah|Lae Nuaha|Pandan|Pangaribuan|Silumboyah|Sipoltong|Sungai Raya|Tambahan|Tualang'],
      ['dai_siempatnempuhilir', 'Siempat Nempu Hilir', 2.8645, 98.1985, 'bukit', 'Jambur Indonesia|Janji|Lae Haporas|Lae Itam|Lae Luhung|Lae Markelang|Lae Sering|Pardomuan|Simungun|Sopo Butar'],
      ['dai_berampu', 'Berampu', 2.7585, 98.2645, 'bukit', 'Banjar Toba|Berampu|Karing|Pasi|Sambaliang'],
      ['dai_laeparira', 'Lae Parira', 2.7085, 98.2585, 'bukit', 'Buluduri|Kabanjulu|Kentara|Lae Parira|Lumban Sihite|Lumban Toruan|Pandiangan|Sempung Polling|Sumbul'],
      ['dai_silimapunggapungga', 'Silima Pungga-Pungga', 2.7545, 98.1745, 'bukit', 'Bakal Gajah|Bongkaras|Bonian|Lae Ambat|Lae Pangaroan|Lae Panginuman|Lae Rambong|Longkotan|Palianopan|Parongil|Pollung|Siboras|Siratah|Sumbari|Tungtung Batu|Uruk Belin']
    ]),

    /* 20. Kab. Pakpak Bharat (Salak) — 8 Kecamatan */
    pakpakbharat: bangun(P, 'Kab. Pakpak Bharat', [
      ['ppb_salak', 'Salak', 2.5585, 98.3245, 'kota', 'Boangmanalu|Kuta Tinggi|Penanggalan Binanga Boang|Salak I|Salak II|Sibongkaras'],
      ['ppb_sitellutaliurungjehe', 'Sitellu Tali Urang Jehe', 2.6685, 98.2185, 'bukit', 'Bandar Baru|Kaban Tengah|Malum|Maholida|Mbinalun|Perjaga|Perolihen|Simberuna|Tanjung Meriah|Tanjung Mulia'],
      ['ppb_sitellutaliurangjulu', 'Sitellu Tali Urang Julu', 2.5945, 98.3685, 'bukit', 'Cikaok|Lae Langge Namuseng|Pardomuan|Silima Kuta|Ulumerah'],
      ['ppb_kerajaan', 'Kerajaan', 2.6085, 98.2685, 'bukit', 'Kuta Dame|Kuta Meriah|Kuta Saga|Majanggut I|Majanggut II|Pardomuan|Perduhapen|Sukaramai|Surung Mersada|Tanjung Meriah'],
      ['ppb_tinada', 'Tinada', 2.6425, 98.2985, 'bukit', 'Buluh Tellang|Kuta Babo|Mahala|Prongil|Silima Kuta|Tinada'],
      ['ppb_pergettenggettengsengkut', 'Pergetteng Getteng Sengkut', 2.5485, 98.3785, 'bukit', 'Aornakan I|Aornakan II|Kecupak I|Kecupak II|Simerpara'],
      ['ppb_siempatrube', 'Siempat Rube', 2.5185, 98.3645, 'bukit', 'Kuta Jungak|Mungkur|Siempat Rube I|Siempat Rube II|Siempat Rube IV|Traju'],
      ['ppb_pagindar', 'Pagindar', 2.4185, 98.1885, 'bukit', 'Lae Mbentar|Napatalun Perlambukan|Pagindar|Sibagindar']
    ]),

    /* 21. Kab. Toba (Balige) — 16 Kecamatan */
    toba: bangun(P, 'Kab. Toba', [
      ['tob_balige', 'Balige', 2.3345, 99.0645, 'kota', 'Aek Bolon Jae|Aek Bolon Julu|Balige I|Balige II|Balige III|Baru Ara|Bonan Dolok I|Bonan Dolok II|Bonan Dolok III|Hinalang Bagasan|Huta Bulu Mejan|Huta Dame|Huta Namora|Hutagaol Peatalun|Longat|Lumban Bulbul|Lumban Dolok Haume Bange|Lumban Gaol|Lumban Gorat|Lumban Pea|Lumban Pea Timur|Lumban Silintong|Matio|Napitupulu Bagasan|Paindoan|Pardede Onan|Parsuratan|Sangkarnihuta|Sariburaja Janji Maria|Sibolahotang Sas|Siboruon|Sibuntuon|Silalahi Pagar Batu|Tambunan Sunge'],
      ['tob_tampahan', 'Tampahan', 2.3185, 99.0045, 'danau', 'Gurgur Aek Raja|Lintong Nihuta|Meat|Tangga Batu Barat|Tangga Batu Timur|Tarabunga'],
      ['tob_laguboti', 'Laguboti', 2.3545, 99.1345, 'mulus', 'Aruan|Gasaribu|Haunatas I|Haunatas II|Lumban Bagasan|Lumban Binanga|Ompu Raja Hatulian|Ompu Raja Hutapea|Ompu Raja Hutapea Timur|Pardinggaran|Pardomuan Nauli|Pasar Laguboti|Pintu Bosi|Sibarani Nasampulu|Sibuea|Sidulang|Simatibung|Sintong Marnipi|Siraja Gorat|Sitangkola|Sitoluama|Tinggir Nipasir|Ujung Tanduk'],
      ['tob_sigumpar', 'Sigumpar', 2.3785, 99.1745, 'mulus', 'Banua Huta|Dolok Jior|Marsangap|Maju|Nauli|Parrparean I|Parrparean II|Parrparean III|Parrparean IV|Sigumpar Barat|Sigumpar Dangsina|Sigumpar Julu'],
      ['tob_silaen', 'Silaen', 2.3685, 99.2345, 'bukit', 'Dalihan Natolu|Huta Gurgur I|Huta Gurgur II|Hutagaol Sihujur|Hutanamora|Lumban Dolok|Marbulang|Meranti Barat|Napitupulu|Natolutali|Ombur|Panindi|Pardomuan|Parsambilan|Pintu Batu|Sianipar Sihailhail|Sibide|Sibide Barat|Sigodang Tua|Silaen|Simanobak|Sinta Dame|Siringkiron'],
      ['tob_habinsaran', 'Habinsaran', 2.2885, 99.3885, 'bukit', 'Aek Ulok|Batu Nabolon|Hitetano|Lobuhole|Lumban Balik|Lumban Gaol|Lumban Lintong|Lumban Pea|Lumban Pinasa|Lumban Pinasa Saroha|Lumban Rau Barat|Lumban Rau Selatan|Lumban Rau Tengah|Pagar Batu|Panamparan|Pangujungan|Pararungan|Parsoburan Barat|Parsoburan Tengah|Sibuntuon|Taon Marisi|Tornagodang'],
      ['tob_borbor', 'Borbor', 2.2245, 99.2685, 'bukit', 'Aek Unsim|Huta Gurgur|Janji Maria|Lintong|Lumban Sewa|Natumingka|Pangururan|Pangururan II|Pangururan III|Pardomuan Nauli|Pasar Borbor|Purba Tua|Rianiate|Riganjang|Simare'],
      ['tob_nassau', 'Nassau', 2.2745, 99.4985, 'bukit', 'Batu Manumpak|Cinta Damai|Liat Tondung|Lumban Rau Tenggara|Lumban Rau Timur|Lumban Rau Utara|Napajoring|Siantarasa|Sipuraturan|Sipagabu'],
      ['tob_porsea', 'Porsea', 2.4445, 99.1545, 'kota', 'Amborgang|Galagala Pangkailan|Lumban Gurning|Nalela|Parparean I|Parparean II|Parparean III|Parparean IV|Patane I|Patane II|Patane III|Patane IV|Patane V|Pasar Porsea|Raut Bosi|Silamosik I|Simpang Siguragura'],
      ['tob_pintupohanmeranti', 'Pintu Pohan Meranti', 2.5045, 99.2785, 'bukit', 'Ambar Halim|Halado|Meranti Tengah|Meranti Timur|Meranti Utara|Pintu Pohan|Pintu Pohan Dolok'],
      ['tob_siantarnarumonda', 'Siantar Narumonda', 2.4285, 99.1885, 'mulus', 'Narumonda I|Narumonda II|Narumonda III|Narumonda IV|Narumonda V|Narumonda VI|Narumonda VII|Narumonda VIII|Siantar Dangsina|Siantar Sigordang|Siantar Sitiotio|Siantar Tonga-Tonga I|Siantar Tonga-Tonga II|Siantar Tonga-Tonga III'],
      ['tob_parmaksian', 'Parmaksian', 2.4485, 99.2085, 'mulus', 'Banjar Ganjang|Bius Gu Barat|Dolok Nauli|Jonggi Manulus|Lumban Huala|Lumban Manurung|Lumban Sitorus|Pangombusan|Siantar Utara|Tangga Batu I|Tangga Batu II'],
      ['tob_uluan', 'Uluan', 2.4845, 99.1045, 'bukit', 'Dolok Nagodang|Dolok Saribu|Dolok Saribu Janji Matogu|Lumban Binanga|Lumban Holbung|Lumban Nabolon|Marom|Parbagasan Janji Matogu|Parhabinsaran Janji Matogu|Parik|Partor Janji Matogu|Partoruan Janji Matogu|Sampuara|Sibuntuon|Sigaol Barat|Sigaol Timur|Siregar Aek Nalas'],
      ['tob_lumbanjulu', 'Lumban Julu', 2.5745, 99.0485, 'bukit', 'Aek Natolu Jaya|Hatinggian|Huta Namora|Jangga Dolok|Jangga Toruan|Jonggi Nihuta|Lintong Julu|Pasar Lumban Julu|Sionggang Selatan|Sionggang Tengah|Sionggang Utara|Sibaruang'],
      ['tob_ajibata', 'Ajibata', 2.6485, 98.9445, 'danau', 'Horsik|Motung|Pardamean Ajibata|Pardamean Sibisa|Pardomuan Ajibata|Pardomuan Motung|Parsaoran Ajibata|Parsaoran Sibisa|Sigapiton|Sirungkungon'],
      ['tob_bonatualunasi', 'Bonatua Lunasi', 2.5245, 99.1045, 'mulus', 'Harungguan|Lumban Lobu|Lumban Sangkalan|Naga Timbul|Naga Timbul Timur|Pardolok Lumban Lobu|Partoruan Lumban Lobu|Sibadihon|Sihiong|Silamosik II|Silombu|Sinar Sabungan']
    ]),

    /* 22. Kab. Samosir (Pangururan · Pulau Samosir) — 9 Kecamatan */
    samosir: bangun(P, 'Kab. Samosir', [
      ['sms_pangururan', 'Pangururan', 2.6085, 98.6985, 'danau', 'Aek Nauli|Huta Bolon|Huta Namora|Huta Tinggi|Lumban Pinggol|Lumban Suhi-Suhi Dolok|Lumban Suhi-Suhi Toruan|Panampangan|Pardomuan I|Pardomuan Nauli|Pardugul|Parbaba Dolok|Parhorasan|Parlondut|Pintu Sona|Rianiate|Saitnihuta|Sianting-Anting|Sialanguan|Sinabulan|Siopat Sosor|Sitolu Huta|Situngkir|Tajur|Tanjung Bunga', true],
      ['sms_simanindo', 'Simanindo', 2.7185, 98.7885, 'danau', 'Ambarita|Cinta Dame|Dosroha|Garoga|Huta Ginjang|Maduma|Martoba|Parmonangan|Siallagan Pindaraya|Sihusapi|Simanindo|Simanindo Sangkal|Simarmata|Tanjungan|Tomok|Tomok Parsaoran|Tuktuk Siadong|Unjur', true],
      ['sms_onanrunggu', 'Onan Runggu', 2.4645, 98.9645, 'danau', 'Harian|Huta Hotang|Janji Matogu|Onan Runggu|Pakpahan|Pardomuan|Rinabolak|Silima Lombu|Sipira|Sitamiang|Sitinjak|Tambun Sungkean', true],
      ['sms_nainggolan', 'Nainggolan', 2.4485, 98.8985, 'danau', 'Huta Rihit|Janji Marapot|Nainggolan|Pananggangan|Pananggangan II|Pangaloan|Pasaran I|Pasaran Parsaoran|Sibonor Ompu Ratus|Sinaga Uruk Pandiangan|Sipiggam|Siruma Hombar|Toguan Galung', true],
      ['sms_palipi', 'Palipi', 2.4945, 98.8085, 'danau', 'Gorat Pallombuan|Hatoguan|Huta Dame|Huta Ginjang|Pallombuan|Palipi|Pardomuan Nauli|Parsaoran Urat|Saor Nauli Hatoguan|Sigaol Marbun|Sigaol Simbolon|Simbolon Purba|Suhut Nihuta Pardomuan|Sideak|Urat II|Urat Timur', true],
      ['sms_ronggurnihuta', 'Ronggur Nihuta', 2.6285, 98.7785, 'bukit', 'Lintong Nihuta|Paraduan|Ronggur Nihuta|Sabungan Nihuta|Salaon Dolok|Salaon Toba|Salaon Tonga-Tonga|Sijambur', true],
      ['sms_sianjurmulamula', 'Sianjur Mula-Mula', 2.5785, 98.6185, 'bukit', 'Aek Sipitudai|Bohot|Bonan Dolok|Ginolat|Hasinggaan|Huta Ginjang|Huta Gurgur|Rimba Raya|Sari Marihit|Sianjur Mula-Mula|Siboro|Singkam'],
      ['sms_harian', 'Harian', 2.5245, 98.6685, 'bukit', 'Dolok Raja|Hariarapohan|Hariarapintu|Janji Martahan|Partungkonaginjang|Sampur Toba|Sihotang|Siparmahan|Sosor Dolok|Turpuk Limbong|Turpuk Malau|Turpuk Sagala|Turpuk Sihotang'],
      ['sms_sitiotio', 'Sitio-Tio', 2.4285, 98.7185, 'danau', 'Buntu Mauli|Cinta Maju|Holbung|Janji Maria|Janji Raja|Parsaoran|Sabulan|Tambahan']
    ]),
    /* 23. Kab. Humbang Hasundutan (Doloksanggul) — 10 Kecamatan */
    humbahas: bangun(P, 'Kab. Humbang Hasundutan', [
      ['hmb_doloksanggul', 'Doloksanggul', 2.2585, 98.7485, 'kota', 'Aek Lung|Bonan Dolok|Huta Raja|Hutabagasan|Hutaraja|Janji|Lumban Purba|Lumban Tobing|Matiti I|Matiti II|Pakkat|Parik Sinomba|Pasar Doloksanggul|Purba Dolok|Purba Manalu|Saitnihuta|Sampean|Sihite I|Sihite II|Silaga-Laga|Sileang|Simangaronsang|Simarigung|Sirisi-Risi|Sosor Gonting|Sosor Tambok'],
      ['hmb_lintongnihuta', 'Lintong Nihuta', 2.2685, 98.8585, 'mulus', 'Bonan Dolok|Dolok Margu|Habeahan|Hutasoit|Hutasoit II|Lobugoti|Lumban Sianturi|Naga Saribu I|Naga Saribu II|Naga Saribu III|Naga Saribu IV|Naga Saribu V|Pargaulan|Parulohan|Sibuntuon|Sigumpar|Siponjot|Sitolu Bahal|Tapian Nauli'],
      ['hmb_paranginan', 'Paranginan', 2.3185, 98.9185, 'bukit', 'Lobutolong|Lobutolong Habinsaran|Lumban Barat|Lumban Sialaman|Lumban Sianturi|Paranginan Selatan|Paranginan Utara|Pearung|Pearung Silali|Sihonongan|Siborutorop'],
      ['hmb_pollung', 'Pollung', 2.3485, 98.7185, 'bukit', 'Aek Nauli I|Aek Nauli II|Huta Julu|Huta Paung|Huta Paung Utara|Pansur Batu|Pardomuan|Parsingguran I|Parsingguran II|Pollung|Ria-Ria|Sipitu Huta|Suhut Nihuta'],
      ['hmb_baktiraja', 'Baktiraja', 2.3185, 98.8145, 'danau', 'Marbun Tonga Marbun Dolok|Marbun Toruan|Simamora|Simangulampe|Sinambela|Siunong-Unong Julu|Tipang'],
      ['hmb_parlilitan', 'Parlilitan', 2.3345, 98.4885, 'bukit', 'Baringin|Baringin Natam|Janji Hutanapa|Pushera|Sihotang Hasugian Dolok I|Sihotang Hasugian Dolok II|Sihotang Hasugian Habinsaran|Sihotang Hasugian Tonga|Simataniari|Sionom Hudon Julu|Sionom Hudon Runggu|Sionom Hudon Selatan|Sionom Hudon Sibulbulon|Sionom Hudon Timur|Sionom Hudon Timur II|Sionom Hudon Tonga|Sionom Hudon Toruan|Sionom Hudon Utara|Sionom Hudon VII|Tiga'],
      ['hmb_pakkat', 'Pakkat', 2.1545, 98.4885, 'bukit', 'Ambobi Paranginan|Banuarea|Hauagong|Karya|Lumban Tonga-Tonga|Manalu|Panggugunan|Parmonangan|Purba Baringin|Purba Bersatu|Purba Sianjur|Pulo Godang|Rura Aek Sopang|Rura Tanjung|Siambaton|Siambaton Pahae|Sipagabu|Tukke'],
      ['hmb_onanganjang', 'Onan Ganjang', 2.1385, 98.6185, 'bukit', 'Aek Godang Arbaan|Batu Nagodang Siatas|Huta Julu|Janji Nagodang|Parnapa|Parbotihan|Sampetua|Sihikkit|Sigalogo|Simanullang Toruan|Sitinjo'],
      ['hmb_sijamapolang', 'Sijamapolang', 2.1185, 98.6885, 'bukit', 'Batu Nagajar|Bonan Dolok I|Bonan Dolok II|Huta Ginjang|Nagurguran|Siborboron|Sibuntuon|Sigulok|Sitapongan|Situnggaling'],
      ['hmb_tarabintang', 'Tarabintang', 2.2685, 98.3745, 'bukit', 'Marbun|Mungkur|Sihas Toruan|Sihombu|Simbara|Sitanduk|Tarabintang']
    ]),

    /* 24. Kab. Tapanuli Utara (Tarutung) — 15 Kecamatan */
    tapanuliutara: bangun(P, 'Kab. Tapanuli Utara', [
      ['tpu_tarutung', 'Tarutung', 2.0215, 98.9645, 'kota', 'Aek Siansimun|Hapoltahan|Hutabarat|Hutagalung Siwaluompu|Hutatoruan IV|Hutatoruan V|Hutatoruan VI|Hutatoruan VII|Hutatoruan IX|Hutatoruan X|Hutatoruan XI|Jambur Nauli|Parbaju Julu|Parbaju Tonga|Parbaju Toruan|Parbubu Dolok|Parbubu I|Parbubu II|Parbubu Pea|Partali Julu|Partali Toruan|Siraja Oloan|Sosunggulon'],
      ['tpu_sipoholon', 'Sipoholon', 2.0785, 98.9385, 'mulus', 'Huta Raja|Huta Raja Hasundutan|Huta Raja Simanungkalit|Hutauruk|Hutauruk Hasundutan|Lobusingkam|Pagar Batu|Rura Julu Dolok|Rura Julu Toruan|Simanungkalit|Sipahutar|Situmeang Habinsaran|Situmeang Hasundutan|Tapian Nauli'],
      ['tpu_siborongborong', 'Siborongborong', 2.2085, 98.9685, 'kota', 'Bahal Batu I|Bahal Batu II|Bahal Batu III|Hutabulu|Lobu Siregar I|Lobu Siregar II|Lumban Tonga-Tonga|Paniaran|Parik Sabungan|Pasar Siborongborong|Pohan Jae|Pohan Julu|Pohan Tonga|Siaro|Siborongborong I|Siborongborong II|Sigumbang|Silait-Lait|Sitabo-Tabo|Sitabotabo Toruan|Sitampurung'],
      ['tpu_pagaran', 'Pagaran', 2.1885, 98.8945, 'bukit', 'Banualuhu|Dolok Saribu|Hasibuan|Lubis|Lumban Ina-Ina|Lumban Julu|Lumban Motung|Lumban Silintong|Pagaran|Parhorboan|Sibaragas|Simamora Hasibuan|Sipultak|Sipultak Dolok'],
      ['tpu_parmahanan', 'Parmonangan', 2.1185, 98.7685, 'bukit', 'Aek Raja|Batu Arimo|Horisan Ranggitgit|Huta Tinggi|Hutajulu|Hutajulu Parbalik|Hutatua|Lobu Sunut|Manalu|Manalu Dolok|Manalu Purba|Pertengahan|Purba Dolok|Sisordak'],
      ['tpu_adiankoting', 'Adian Koting', 1.9285, 98.8945, 'bukit', 'Adian Koting|Banuaji I|Banuaji II|Banuaji IV|Dolok Nauli|Pagaran Lambung I|Pagaran Lambung II|Pagaran Lambung III|Pagaran Lambung IV|Pagaran Pisang|Pansurbatu|Pardomuan Nauli|Siantar Naipospos|Sibalanga'],
      ['tpu_sipahutar', 'Sipahutar', 2.0945, 99.1085, 'bukit', 'Aek Nauli I|Aek Nauli II|Aek Nauli III|Aek Nauli IV|Onan Runggu I|Onan Runggu II|Onan Runggu III|Onan Runggu IV|Sabungan Nihuta I|Sabungan Nihuta II|Sabungan Nihuta III|Sabungan Nihuta IV|Sabungan Nihuta V|Siabal-Abal I|Siabal-Abal II|Siabal-Abal III|Siabal-Abal IV|Siabal-Abal V|Siabal-Abal VI|Sipahutar I|Sipahutar II|Sipahutar III|Tapian Nauli I|Tapian Nauli II|Tapian Nauli III'],
      ['tpu_pangaribuan', 'Pangaribuan', 1.9885, 99.1885, 'bukit', 'Batu Manumpak|Batu Nadua|Godung Borotan|Harianja|Hutaraja|Lumban Sormin|Najumambe|Padang Parsadaan|Pakpahan|Pansur Natolu|Parlombaan|Parratusan|Parsibarungan|Parsorminan I|Pasaribu|Purbatua|Rahut Bosi|Rahut Bosi Onan|Sibaganding|Sidojadi|Silantom Jae|Silantom Julu|Silantom Tonga|Simaninggir|Sinaga|Sitolu Ama'],
      ['tpu_garoga', 'Garoga', 1.9645, 99.3285, 'bukit', 'Aek Tangga|Garoga Sibargot|Gonting Garoga|Gonting Salak|Lontung Jae I|Lontung Jae II|Padang Siandomang|Parinsoran Pangorian|Parmanuhan|Parsosoran|Sibaganding|Sibalanga|Simpang Bolon'],
      ['tpu_pahaejulu', 'Pahae Julu', 1.9285, 99.0485, 'bukit', 'Hutabarat|Janji Natogu|Lobu Pining|Lontung Dolok|Lumban Dolok|Lumban Gaol|Lumban Garaga|Lumban Jaean|Lumban Tonga|Onan Hasang|Pangaribuan|Pangurdotan|Pantob|Sibaganding|Simanampang|Simardangiang|Simasom|Simataniari|Sitoluama'],
      ['tpu_pahaejae', 'Pahae Jae', 1.8185, 99.1045, 'bukit', 'Nahornop Marsada|Pardamean Nainggolan|Pardomuan Nainggolan|Parsaoran Nainggolan|Pasar Sarulla|Setia|Sigurung-Gurung|Silangkitang|Simangumban|Sitolu Ompu|Sukamaju|Tordolok Nauli|Tornauli'],
      ['tpu_simangumban', 'Simangumban', 1.7245, 99.1485, 'bukit', 'Aek Nabara|Dolok Sanggul|Lobusihim|Pardomuan|Silangkitang|Simangumban Jae|Simangumban Julu|Tapian Nauli'],
      ['tpu_purbatua', 'Purbatua', 1.7685, 99.1585, 'bukit', 'Bonan Dolok|Huta Nagodang|Janji Maria|Parsaoran Janji Angkola|Purbatua|Robean|Selamat|Sibulan-Bulan|Sidua Bahal|Sitolu Bahal|Riau'],
      ['tpu_siatasbarita', 'Siatas Barita', 2.0045, 98.9985, 'bukit', 'Enda Portibi|Huta Raja|Lobuhole|Lumban Siagian Jae|Lumban Siagian Julu|Pancur Napitu|Sangkaran|Sidagal|Simorangkir Habinsaran|Simorangkir Julu|Siraja Hutagalung|Sitompul'],
      ['tpu_muara', 'Muara', 2.3385, 98.9045, 'danau', 'Aritonang|Bariba Niaek|Batu Binumbun|Dolok Martumbur|Huta Ginjang|Huta Lontung|Huta Nagodang|Papande|Sampuran|Sibandang|Silali Toruan|Siloan|Simatupang|Sitanggor|Unte Mungkur']
    ]),

    /* 25. Kab. Tapanuli Tengah (Pandan) — 20 Kecamatan */
    tapanulitengah: bangun(P, 'Kab. Tapanuli Tengah', [
      ['tpt_pandan', 'Pandan', 1.6885, 98.8285, 'kota', 'Aek Garut|Aek Sitio-Tio|Budi Luhur|Hajoran|Hajoran Indah|Kalangan|Kalangan Indah|Lubuk Tukko|Lubuk Tukko Baru|Mangga Dua|Muara Nibung|Pandan|Pandan Wangi|Pasar Baru|Sibuluan Indah|Sibuluan Nalambok|Sibuluan Raya|Sibuluan Terpadu|Sihaporas Nauli|Sitiotio Hilir|Tanjung Harapan|Tapian Nauli'],
      ['tpt_tukka', 'Tukka', 1.6785, 98.8785, 'bukit', 'Aek Tolang Induk|Bona Lumban|Hutanabolon|Huraba|Sait Nihuta Kalangan II|Sigiring-Giring|Sipakpahi Aek Lobu|Tapian Nauli Saur Manggita|Tukka'],
      ['tpt_sarudik', 'Sarudik', 1.7145, 98.8045, 'kota', 'Pasaribu Tobing Jae|Pondok Batu|Sarudik|Sibuluan Nalambok|Sipange'],
      ['tpt_tapiannauli', 'Tapian Nauli', 1.7845, 98.7685, 'pesisir', 'Aloban Bair|Bair|Mela I|Mela II|Mela Dolok|Mersi|Poriaha|Poriaha Julu|Tapian Nauli I|Tapian Nauli II|Tapian Nauli III|Tapian Nauli IV'],
      ['tpt_sitahuis', 'Sitahuis', 1.7985, 98.8285, 'bukit', 'Bonandolok|Mardame|Naga Timbul|Nauli|Rampa|Simaninggir'],
      ['tpt_kolang', 'Kolang', 1.8485, 98.6985, 'pesisir', 'Hudopa Nauli|Hurlang Muara Nauli|Kolang Nauli|Makarti Nauli|Pargaringan|Pasar Onan Hurlang|Rawa Makmur|Satria|Satahi Nauli|Sipakpahi|Simarpinggan|Unte Boang|Ujung Batu'],
      ['tpt_sorkam', 'Sorkam', 1.9185, 98.6185, 'pesisir', 'Bottot|Fajar|Gonting Mahe|Muara Nauli|Naipospos Barat|Pagaran Julu|Pardamean|Pargarutan|Pearaja|Pelita|Rianiate|Sihapas|Sorkam Kanan|Sorkam Tengah|Sorkam Kiri|Tarutung Bolak|Teluk Roban'],
      ['tpt_sorkambarat', 'Sorkam Barat', 1.9245, 98.5745, 'pesisir', 'Aek Raso|Binasi|Madani|Maduma|Pasar Sorkam|Pasaribu Tobing|Pahieme I|Pahieme II|Sidikalang|Sorkam Kanan|Sipea-Pea|Sima-Sima'],
      ['tpt_pasaributobing', 'Pasaribu Tobing', 1.9885, 98.6445, 'bukit', 'Aek Nadua|Makmur|Pasaribu Tobing|PO Simargarap|Sidakkal|Sipakpahi|Suga-Suga Hutagodang|Suka Maju|Tanjung Baringin'],
      ['tpt_barus', 'Barus', 2.0085, 98.4045, 'pesisir', 'Aek Dakka|Bungo Tanjung|Gabungan Hasang|Kampung Mudik|Kampung Solok|Kedai Gedang|Kinali|Padang Masiang|Pasar Batu Gerigis|Pasar Terandam|Patupangan|Sigambo-Gambo|Ujung Batu'],
      ['tpt_barusutara', 'Barus Utara', 2.0445, 98.4485, 'bukit', 'Huta Ginjang|Pananggahan|Parik Sinomba|Purbatua|Siharbangan|Sihorbo'],
      ['tpt_andamdewi', 'Andam Dewi', 2.0545, 98.3685, 'pesisir', 'Bondar Sihudon I|Bondar Sihudon II|Lobutua|Ladang Tengah|Pangaribuan|Rina Bolak|Sawah Lamo|Sigolang|Sijungkang|Sirampe|Sogar|Sosor Gonting|Uratan'],
      ['tpt_sirandorung', 'Sirandorung', 2.1385, 98.2785, 'pesisir', 'Bajamas|Masnauli|Muara Ore|Pardomuan|Sampang Maruhur|Sigodung|Simpang III Lae Bingke|Siordang'],
      ['tpt_mandumas', 'Manduamas', 2.2145, 98.2285, 'pesisir', 'Binjohara|Binjohara Baru|Binjohara Uruk|Lae Monong|Manduamas Baru|Manduamas Lama|Masundung|Pagaran Baru|Pagaran Nauli|Pardomuan|Parik Sinomba|Perkebunan|Pasar Onan Manduamas|Sarma Nauli|Sirih-Sirih|Tamba|Tumari|Tanjung Aek'],
      ['tpt_sosorgadong', 'Sosor Gadong', 2.0145, 98.4945, 'bukit', 'Barambang|Baringin|Huta Tombak|Muara Bolak|Sibintang|Siantar Ca|Siantar Dolok|Sosor Gadong|Unte Boang'],
      ['tpt_badiri', 'Badiri', 1.5645, 98.8945, 'mulus', 'Aek Horsik|Gunung Kelambu|Hutabalang|Jago-Jago|Kebun Pisang|Lopian|Lubuk Ampolu|Pagaran Honas|Sitinjak'],
      ['tpt_pinangsori', 'Pinangsori', 1.5645, 98.9085, 'kota', 'Albion Prancis|Danau Pandan|Gunung Marijo|Parjalihotan Baru|Pinang Baru|Pinangsori|Sihaporas|Sitonong Bangun|Toga Basir|Tukko'],
      ['tpt_sibabangun', 'Sibabangun', 1.4985, 98.9385, 'mulus', 'Anggoli|Huta Gurgur|Mombang Boru|Muara Sibuntuon|Sibabangun|Sibio-Bio|Simanosor'],
      ['tpt_lumut', 'Lumut', 1.4645, 98.9785, 'mulus', 'Aek Gambir|Lumut|Lumut Maju|Lumut Nauli|Masundung|Sialogo'],
      ['tpt_sukabangun', 'Sukabangun', 1.4045, 98.9685, 'pesisir', 'Janji Maria|Pulo Pakkat|Pulo Pakkat II|Sihadatuon|Sijungkang|Tebing Tinggi']
    ]),

    /* 26. Kab. Tapanuli Selatan (Sipirok) — 15 Kecamatan */
    tapanuliselatan: bangun(P, 'Kab. Tapanuli Selatan', [
      ['tps_sipirok', 'Sipirok', 1.6045, 99.2745, 'kota', 'Aek Batang Paya|Bagas Lombang|Baringin|Barnang Koling|Batu Horpak|Bulucina|Bunga Bondar|Dolok Sordang|Dolok Sordang Julu|Hasang Marsada|Hutasuhut|Janji Mauli|Kilang Papan|Luat Lombang|Marsada|Padang Bujur|Pahae Aek Sagala|Panaungan|Pangaribuan|Parausorat|Pasar Sipirok|Ramba Sihasur|Saba Batang Miha|Sampean|Sarogodung|Sialagundi|Sialaman|Sibadoar|Simaninggir|Sipagabu|Situmba|Situmba Julu|Tolang'],
      ['tps_batangtoru', 'Batang Toru', 1.4745, 99.0485, 'kota', 'Aek Ngadol|Aek Pining|Batu Horing|Batu Hula|Garoga|Hapesong Baru|Hapesong Lama|Hutabaru|Huta Godang|Mabong|Napa|Perk. Batang Toru|Perk. Hapesong|Sianggunan|Sigolang|Sipenggeng|Sumuran|Telo|Wek I|Wek II|Wek III|Wek IV'],
      ['tps_marancar', 'Marancar', 1.5545, 99.1685, 'bukit', 'Aek Nabara|Aek Sabaon|Gapuk Tua|Haunatas|Huraba|Marancar|Marancar Godang|Mompang|Pasar Sempurna|Simaninggir|Sugi|Tanjung Dolok'],
      ['tps_angkolabarat', 'Angkola Barat', 1.3845, 99.2085, 'bukit', 'Aek Nabara|Lembah Lubuk Raya|Lobuhole|Panobasan|Panobasan Lombang|Parsalakan|Sialogo|Sibangkua|Sigumuru|Simatorkis Sisoma|Sisundung|Situmba|Sitinjak'],
      ['tps_angkolatimur', 'Angkola Timur', 1.4785, 99.3285, 'bukit', 'Batu Horing|Huraba|Huta Ginjang|Lombang|Marisi|Pal XI|Pasar Pargarutan|Pargarutan Dolok|Pargarutan Jae|Pargarutan Julu|Pargarutan Tonga|Sanggumpal|Siamporik|Simatohir|Siuom'],
      ['tps_angkolaselatan', 'Angkola Selatan', 1.2485, 99.2185, 'bukit', 'Aek Natas|Dolok Godang|Gunung Baringin|Napa|Pardomuan|Pintu Padang|Siais|Sibong-Bong|Sihipion|Simarpinggan|Simarpinggan Baru|Sinunukan|Situmbaga|Suka Maju|Tano Ponggol|Tapian Nauli'],
      ['tps_angkolasangkunur', 'Angkola Sangkunur', 1.3245, 99.0645, 'pesisir', 'Aek Pardomuan|Bandar Tarutung|Batu Godang|Malombu|Perk. Hapesong|Rianiate|Sangkunur|Simataniari|Simatohir|Tindoan Laut'],
      ['tps_batangangkola', 'Batang Angkola', 1.2585, 99.3385, 'mulus', 'Aek Gunung|Aek Nauli|Bange|Bargot Topong|Benteng Huraba|Huta Padang|Janji Manaon|Pargumbangan|Pasar Lamot|Pintu Padang Raya I|Pintu Padang Raya II|Sibulele Muara|Sigalangan|Sitampa Simatoras|Sorik|Sorimanaon|Tahala|Tanjung Medan|Tatik'],
      ['tps_sayurmatinggi', 'Sayur Matinggi', 1.1585, 99.4185, 'mulus', 'Aek Libung|Bange|Bulugading|Huta Pardomuan|Janji Mauli|Lumban Huayan|Mondang|Pasar Sayur Matinggi|Sialang|Silaiya|Silaiya Tanjung Leuk|Simaninggir|Sipange Godang|Sipange Julu|Sipange Siunjam|Somanggal|Tolang Jae|Tolang Julu'],
      ['tps_muarabatangtoru', 'Muara Batang Toru', 1.3845, 98.9645, 'pesisir', 'Bandar Hapinis|Huta Raja|Muara Huta Raja|Muara Manompas|Muara Opu|Muara Upu|Pardamean|Suka Maju|Tarapung Raya'],
      ['tps_arsee', 'Arse', 1.6645, 99.3545, 'bukit', 'Aek Haminjon|Arse Nauli|Dalihan Natolu|Lancat|Nanggar Jati|Nanggar Jati Huta Padang|Natambang Roncitan|Pardomuan|Pinagar|Sipogu'],
      ['tps_saipardolokhole', 'Saipar Dolok Hole', 1.7245, 99.4385, 'bukit', 'Batu Satail|Damparan Haunatas|Pargumbangan|Parau Sorat Sitabo-Tabo|Pasar Sipagimbar|Pintu Padang Mandalasena|Saut Banua Simanosor|Sidapdap Simanosor|Silangkitang Tambiski|Simanosor Tapus|Somba Debata Purba|Sunut|Ulu Mamis Situnggaling'],
      ['tps_aekbilah', 'Aek Bilah', 1.7045, 99.5585, 'bukit', 'Aek Latong|Aek Urat|Biru|Gorogoro|Huta Baru|Lobutayas|Sihulambu|Silangkitang|Tapus Godang|Tapus Sipagabu|Tolang'],
      ['tps_tantomangkola', 'Tano Tombangan Angkola', 1.1985, 99.3645, 'bukit', 'Aek Kahombu|Aek Parupuk|Aek Uncim|Batu Horpak|Hareat|Huta Raja|Ingul Jae|Kota Tua|Lumban Jabi-Jabi|Lumban Ratus|Panabari Huta Tonga|Panasin|Purba Tua|Sisoma|Situmba|Tanjung Medan|Tanjung Mulia'],
      ['tps_angkolamuaratais', 'Angkola Muara Tais', 1.2985, 99.3185, 'mulus', 'Bintuju|Huta Holbung|Janji Mauli MT|Muara Purba Nauli|Muara Tais I|Muara Tais II|Muara Tais III|Pangaribuan|Pasir Matogu|Sori Manaon|Sori Madingin PP|Sori Tais|Tatajulu|Tanjung Barani']
    ]),

    /* 27. Kab. Padang Lawas Utara (Gunungtua) — 12 Kecamatan */
    paluta: bangun(P, 'Kab. Padang Lawas Utara', [
      ['plt_padangbolak', 'Padang Bolak', 1.5045, 99.6445, 'kota', 'Aek Gambir|Aek Jangkang|Aek Suhat|Ambama|Batang Baruhar Jae|Batang Baruhar Julu|Batu Sundung|Batu Tambun|Botung|Bukit Raya|Dolok Sae|Garoga|Gunung Manaon|Gunung Tua Baru|Gunung Tua Jae|Gunung Tua Julu|Gunung Tua Tonga|Hambiri|Huta Lombang|Liang Hasona|Losung Batu|Lubuk Torop|Mananti|Nabonggal|Naga Saribu|Pagaran Singkam|Pagaran Tonga|Paran Padang|Pasar Gunung Tua|Pintu Padang|Purba Sinomba|Rahuning Jae|Rampa Jae|Rampa Julu|Saba Bangunan|Saba Sitahul-Tahul|Sampuran|Sibagasi|Sibatang Kayu|Sigama|Sigama Ujung Gading|Simandiangin Dolok|Simandiangin Lombang|Simanosor|Simasi|Simbolon|Sitanggoru|Situnggaling|Sosopan|Sunut|Tanjung Marulak|Tanjung Tiram'],
      ['plt_padangbolakjulu', 'Padang Bolak Julu', 1.5445, 99.5385, 'bukit', 'Aek Bargot|Balakka|Batu Gana|Batu Pulut|Gariang|Hasambi|Lantosan II|Padang Baruas|Padang Bujur|Pamuangan|Paran Gadung|Paran Nangka|Parupuk Jae|Parupuk Julu|Sialang|Sitanggoru|Sobar|Sosopan|Ubar'],
      ['plt_padangbolaktenggara', 'Padang Bolak Tenggara', 1.4485, 99.6985, 'mulus', 'Aek Bayur|Aek Tolong|Bangun Purba|Gulangan|Lubuk Godang|Momang|Naga Saribu|Pijor Koling|Purba Tua|Sihoda-Hoda|Simaninggir|Siunggam Jae|Siunggam Julu|Tangga-Tangga Hambeng'],
      ['plt_portibi', 'Portibi', 1.4345, 99.6345, 'mulus', 'Aek Haruaya|Aek Siala|Aek Torop|Aloban|Bakkudu|Balangka|Bara|Batu Mamak|Gonting|Gunung Baringin|Gunung Manaon|Gunung Martua|Hadungdung|Hotang Sasa|Janji Matogu|Lantosan|Mangaledang|Mangaledang Lama|Muara Sigama|Napa Halas|Napa Lombang|Padang Manjoir|Parsirmaan|Pasir Pinang|Portibi Jae|Portibi Julu|Rondaman Dolok|Rondaman Lombang|Sihambeng|Simandiangin|Sipirok|Sitopayan|Tanjung Salamat|Torluk Muara Dolok'],
      ['plt_halongonan', 'Halongonan', 1.6285, 99.7845, 'mulus', 'Bargot Topong Jae|Bargot Topong Julu|Batu Tunggal|Hambulo|Hasatan|Hiteurat|Huta Baru|Huta Imbaru|Japinam|Napa Gadung Laut|Pangarambangan|Pangirkiran|Paolan|Rondaman|Saba|Siboruangin|Sigala-Gala|Silantoyung|Sipaho|Sipenggeng|Siringkit Jae|Siringkit Julu|Sitabola|Situmbaga|Tapus Jae|Ujung Padang'],
      ['plt_halongonantimur', 'Halongonan Timur', 1.6745, 99.8945, 'bukit', 'Batang Pane I|Batang Pane II|Batang Pane III|Bolatan|Gunung Intan|Gunung Manaon III|Huta Baru Nangka|Mompan|Mompang I|Pasir Bara|Siancimun|Sihopuk Baru|Sihopuk Lama|Simaninggir'],
      ['plt_simpangportibi', 'Simangambat', 1.5645, 99.9145, 'mulus', 'Aek Raru|Gunung Manaon|Huta Baringin|Huta Baru|Huta Pasir|Janji Matogu|Jabi-Jabi|Kosik Putih|Langkimat|Mandala Sari|Mandalasena|Paran Tonga|Pasir Ampolu Hepeng|Sionggoton|Simangambat Jae|Simangambat Julu|Tanjung Botung|Tanjung Maria|Ujung Gading Jae|Ujung Gading Julu|Ulak Tano'],
      ['plt_ujungbatu', 'Ujung Batu', 1.4985, 99.9645, 'bukit', 'Gunung Manaon|Huta Raja|Jambu Tonang|Labuhan Jurung|Marlaung|Mananti|Manare Tua|Pasir Lancat|Paya Bahung|Tobing Tinggi|Ujung Batu Jae|Ujung Batu Julu|Martujuan'],
      ['plt_batangonang', 'Batang Onang', 1.3845, 99.5145, 'bukit', 'Batu Nanggar|Batu Pulut|Bonan Dolok|Galanggang|Gunung Tua|Huta Lombang|Janji Manahan|Janji Mauli|Morong-Morong|Padang Garugur|Padang Matinggi|Paran Batu|Pasar Matanggor|Pasir Ampolu|Sayur Matinggi|Simangambat Dolok|Simaninggir|Simardona|Simatorkis|Tamosu|Tuju'],
      ['plt_hulusihapas', 'Hulu Sihapas', 1.3945, 99.4385, 'bukit', 'Aek Godang|Aek Nauli|Pangirkiran|Parmeraan|Pintu Bosi|Sampuran Simarloting|Sidongdong|Simaninggir|Sitabar|Suka Dame'],
      ['plt_dolok', 'Dolok', 1.7245, 99.6085, 'bukit', 'Aek Haruaya|Aek Ilung|Aek Rao|Aek Suhat Jae|Aek Suhat Tr|Aek Sundur|Bahap|Banda|Baringin Sil|Baringin Sip|Batu Runding|Binanga Gumbot|Binanga Panasahan|Bonal|Bukit Tinggi|Bunut|Dalihan Natolu|Dolok Sanggul|Gumarupu Baru|Gumarupu Lama|Gunung Maria|Gunung Salamat|Huta Baru|Huta Baru Sil|Janji Manahan|Janji Manahan Sil|Janji Matogu|Janjimatogu|Lubuk Godang|Lubuk Kundur|Lubuk Lanjung|Mompang|Nabonggal|Naga Saribu|Naga Sundung|Pagaran Julu I|Pagaran Julu II|Pagaran Siregar|Panca|Paran Dolok|Paran Gadung|Paran Honas|Paran Julu|Paran Napa|Paran Padang|Pasar Sipiongot|Paya Ombik|Pijor Koling|Pintu Padang|Rancaran|Rongkare|Saba|Siala Gundi|Sialang|Sibio-Bio|Sibur-Bur|Sigala-Gala|Siguga|Sijara-Jara|Silangge|Silogo-Logo|Simambuk|Simangambat Tua|Simaninggir|Simanosor|Simataniari|Simatorkis|Singanyal|Siraga Huta Padang|Siranap|Situmbaga|Sungai Datar|Sungai Pining|Sunut|Tanjung Baru|Tanjung Longat|Tarutung Bolak'],
      ['plt_doloksigompulon', 'Dolok Sigompulon', 1.7745, 99.6745, 'bukit', 'Aek Jabut|Aek Kanan|Aek Kundur|Aek Simanat|Batu Hibul|Gonting Bange|Gunung Sormin|Hasahatan|Huta Imbaru Simundol|Janji Manahan|Karang Anyar|Kuala Simpang|Malino|Nabundong|Padang Matinggi|Padang Malakka|Pamarai|Pasang Lela|Pasar Simundol|Pinarik|Pulo Liman|Salusuhan|Saba|Sigordang|Simundol|Sipogas A|Sipogas B|Sitonun|Sunut|Tanjung Baru|Tanjung Marulak']
    ]),

    /* 28. Kab. Padang Lawas (Sibuhuan) — 17 Kecamatan */
    padanglawas: bangun(P, 'Kab. Padang Lawas', [
      ['pls_barumun', 'Barumun', 1.0745, 99.7485, 'kota', 'Arse Simatorkis|Bangun Raya|Binabo Jae|Binabo Julu|Bulu Sonik|Handis Julu|Hasahatan Jae|Hasahatan Julu|Hutarimbaru|Janji Lobi|Janji Lobi Lima|Limbong|Pagaran Baringin|Pancaukan|Paran Dolok|Pasar Sibuhuan|Purba Tua|Sayur Matua|Saba Hotang|Sibuhuan Jae|Sibuhuan Julu|Sialambue|Sigorbus Jae|Sigorbus Julu|Simanuldang Jae|Simanuldang Julu|Tanjung Botung|Tanjung Durian|Tano Bato'],
      ['pls_barumunselatan', 'Barumun Selatan', 0.9945, 99.7285, 'mulus', 'Banua Tonga|Batang Bulu Baru|Batang Bulu Lama|Gunung Barani|Gunung Intan|Janji Lobi|Pagur|Panjaitan|Sayur Mahincat|Sidomulio|Tanjung Purba'],
      ['pls_barumuntengah', 'Barumun Tengah', 1.2445, 99.7845, 'kota', 'Aek Tanduk|Aek Tunung|Bara Batu|Batu Gajah|Batu Sundung|Bire|Ginduang Batu|Gunung Baringin|Gunung Manaon|Gunung Malintang|Janji Manahan|Janji Matogu|Janji Raja|Manombo|Padang Garugur|Padang Hasior|Pangirkiran Dolok|Pasar Binanga|Pp. Makmur|Sibatu Loting|Siboris Bahal|Siboris Dolok|Siboris Lombang|Sihaborgoan Dalan|Sihaborgoan Barumun|Sipirok|Sisalean|Tandihat|Unte Rudang'],
      ['pls_barumunbaru', 'Barumun Baru', 1.1885, 99.7785, 'mulus', 'Hasahatan|Lumban Huayan|Paran Napa Dolok|Paran Napa Jae|Saba Rimba|Siolip|Sitarolo Julu|Simaninggir|Simpang|Ujung Batu'],
      ['pls_barumunbarat', 'Barumun Barat', 1.1585, 99.6985, 'bukit', 'Aek Siala|Batu Nanggar|Gading|Huta Ruhom|Paran Julu|Paran Tonga|Sibontar|Sisalean|Tanjung|Tobing'],
      ['pls_sosopan', 'Sosopan', 1.1485, 99.5685, 'bukit', 'Aek Bargot|Banua Tonga|Hulim|Huta Bara|Huta Bargot|Huta Baru Siundol|Pagaran Bira Jae|Pagaran Bira Julu|Simaninggir|Simartolu|Siundol Dolok|Siundol Jae|Siundol Julu|Sosopan|Sosopan Julu|Ulu Aer'],
      ['pls_ulubarumun', 'Ulu Barumun', 1.0185, 99.6685, 'bukit', 'Aekharuaya|Handang Kopo|Matondang|Paringgonan|Paringgonan Julu|Pasar Ipuh|Simanuldang|Siraisan|Subulussalam|Tanjung'],
      ['pls_lubukbarumun', 'Lubuk Barumun', 1.0585, 99.8345, 'mulus', 'Aek Lancat|Bonal|Batang Bulu Jae|Batang Tanggal Baru|Batang Tanggal Lama|Gunung Manobot|Huta Dolok|Huta Ibus|Huta Lombang|Huta Nopan|Janji Lobi|Janji Matogu|Pagaran Jae|Pagaran Jalu-Jalu|Pagaran Malaka|Pagaran Mompang|Pasar Latong|Sangkilon|Sialang|Suro Dingin|Tangga Bosi'],
      ['pls_sosa', 'Sosa', 0.9985, 99.9345, 'mulus', 'Aek Tinga|Aek Bargot|Huta Imbaru|Huta Raja Lama|Janji Raja|Mondi|Parau Sorat|Pasar Ujung Batu|Rao-Rao Dolok|Simarancar|Tanjung Botung|Tanjung Bale'],
      ['pls_sosajulu', 'Sosa Julu', 0.9485, 99.8845, 'mulus', 'Ampolu|Huristak|Lumban Huayan|Pasir Julu|Ramba|Roburan|Sigalapung|Tanjung|Pasir Pinang'],
      ['pls_sosatimur', 'Sosa Timur', 1.0285, 100.0685, 'mulus', 'Air Bale|Gunung Intan|Muara Tige|Pagaran Baringin|Piramida|Ramba|Salambue|Sibodak Sosa Jae|Simangambat|Sungai Jior|Tanjung Ale'],
      ['pls_uluisosa', 'Ulu Sosa', 0.9085, 99.8285, 'bukit', 'Batu Gajah|Gunung Tua|Hapung|Hapung Torop|Harang Jae|Harang Julu|Horuan|Parapat|Pintu Padang|Ramban|Tanjung'],
      ['pls_hutarajatinggi', 'Hutaraja Tinggi', 0.8985, 100.0385, 'mulus', 'Aliaga|Huta Raja Tinggi|Lubuk Bunut|Mananti Sosa Jae|Mananti Sosa Julu|Pagarantonga|Panyabungan|Parmainan|Pasaribu|Payaombor|Pir Trans Sosa IA|Pir Trans Sosa IB|Pir Trans Sosa II|Pir Trans Sosa III|Pir Trans Sosa IV|Pir Trans Sosa V|Pir Trans Sosa VI|Sibodak Papaso|Sigalapung|Sungai Korang|Tanjung Baringin|Ujung Batu I|Ujung Batu II|Ujung Batu III|Ujung Batu IV|Ujung Batu V'],
      ['pls_huristak', 'Huristak', 1.2985, 99.8845, 'mulus', 'Binanga Tolu|Bulusonik|Gala Bonang|Ganal|Gunung Manaon|Gunung Matinggi|Huta Pasir Ulak Tano|Huristak|Paran Tonga|Pasar Huristak|Pasir Lancat Baru|Pasir Lancat Lama|Pasir Pinang|Paya Bujing|Pulo Bariang|Ramba|Siala Gundi|Sigading|Sipirok Baru|Tanjung Baringin|Tanjung Morang|Tobing Jae|Tobing Julu|Tobing Tinggi|Ujung Gading'],
      ['pls_aeknabarabarumun', 'Aek Nabara Barumun', 1.2845, 99.7145, 'bukit', 'Aek Bonban|Aek Buaton|Aek Nabara Jae|Aek Nabara Julu|Aek Nabara Tonga|Bangkudu|Hadungdung Aek Rampa|Hadungdung Pintu Padang|Huta Bargot|Janji Maria|Marenu|Padang Garugur Jae|Padang Garugur Julu|Padang Garugur Tonga|Paran Batu|Paya Bahung|Sayur Matinggi|Sidokan|Sipagabu|Tanjung|Tanjung Rokan|Tobing|Tonga'],
      ['pls_sihapasbarumun', 'Sihapas Barumun', 1.3245, 99.6445, 'bukit', 'Aek Goti|Balangka|Gulangan|Lubuk Gonting|Padang Hasior Dolok|Padang Hasior Lombang|Paran Dolok|Perk. Tanjung|Silengkung|Sitada-Tada|Tanjung Morang|Ujung Gading'],
      ['pls_batanglubusutam', 'Batang Lubu Sutam', 0.8345, 99.9485, 'bukit', 'Aek Sorik|Botung|Huta Baru|Huta Nopan|Manggis|Muara Malinto Baru|Muara Malinto Lama|Pagaran Manggis|Pinarik|Siojo|Sianggunan|Tamiang|Tandalon|Tanjung Baru|Tanjung Barani|Tanjung Botung']
    ]),

    /* 29. Kab. Mandailing Natal (Panyabungan) — 23 Kecamatan */
    madina: bangun(P, 'Kab. Mandailing Natal', [
      ['mdn_panyabungan', 'Panyabungan', 0.8585, 99.5645, 'kota', 'Adian Jior|Aek Banir|Aek Mata|Darussalam|Dalan Lidang|Gunung Barani|Gunung Manaon|Gunung Tua Jae|Gunung Tua Julu|Gunung Tua Tonga|Huta Bangun|Huta Lombang Lubis|Huta Siantar|Ipar Bondar|Kampung Padang|Kayu Jati|Kota Siantar|Lumban Pasir|Manyabar|Manyabar Jae|Pagarantonga|Panyabungan I|Panyabungan II|Panyabungan III|Panyabungan Jae|Panyabungan Julu|Panyabungan Tonga|Pidoli Dolok|Pidoli Lombang|Salam Bue|Sarak Matua|Sigalapang Julu|Siobon Jae|Siobon Julu|Sipapaga|Sipolu-Polu|Sopobatu'],
      ['mdn_panyabunganutara', 'Panyabungan Utara', 0.9485, 99.5285, 'mulus', 'Bange|Huta Dame|Jambur Padang Matinggi|Kampung Baru|Mompang Jae|Mompang Julu|Rumbio|Simanondong|Sopo Sorik|Sukaramai|Tanjung Mompang|Tor Banua Raja'],
      ['mdn_panyabungantimur', 'Panyabungan Timur', 0.9285, 99.6285, 'bukit', 'Aek Nabara|Banjar Lancat|Gunung Baringin|Huta Bangun|Huta Tinggi|Huta Tua|Pagur|Pardomuan|Parmompang|Ranto Natas|Sirangkap|Tanjung|Tanjung Julu|Tebing Tinggi'],
      ['mdn_panyabunganselatan', 'Panyabungan Selatan', 0.7785, 99.5585, 'bukit', 'Aek Ngali|Huta Julu|Huta Raja|Huta Rimbaru|Kayu Laut|Lumban Dolok|Pagaran Gala-Gala|Roburan Dolok|Roburan Lombang|Tano Bato'],
      ['mdn_panyabunganbarat', 'Panyabungan Barat', 0.8485, 99.4985, 'bukit', 'Barbaran|Barbaran Jae|Batang Gadis|Batang Gadis Jae|Huta Baringin|Huta Tonga BB|Longat|Rundind|Sabar Jior|Sirambas'],
      ['mdn_siabu', 'Siabu', 1.0745, 99.4645, 'mulus', 'Aek Mual|Bonan Dolok|Huta Baringin|Huta Godang Muda|Huta Puli|Huta Raja|Huraba I|Huraba II|Lumban Dolok|Lumban Pinasa|Muara Batang Angkola|Pintu Padang Jae|Pintu Padang Julu|Siabu|Sibaruang|Sihepeng|Sihepeng Dua|Sihepeng Lima|Sihepeng Opat|Sihepeng Sada|Sihepeng Tolu|Simaninggir|Simangambat|Sinonoan|Tangga Bosi|Tangga Bosi II|Tangga Bosi III|Tanjung Sialang'],
      ['mdn_bukitmalintang', 'Bukit Malintang', 1.0185, 99.5145, 'mulus', 'Bange|Bange Nauli|Huta Bangun|Huta Bangun Jae|Janji Matogu|Lambou Darul Ihsan|Malintang|Malintang Jae|Malintang Julu|Pasar Baru Malintang|Sidojadi'],
      ['mdn_kotanopan', 'Kotanopan', 0.6585, 99.7085, 'kota', 'Batahan|Botung|Gading Bain|Gunung Tua MS|Gunung Tua SM|Huta Baringin TB|Huta Dangka|Huta Padang SM|Huta Puli|Huta Pungkut Jae|Huta Pungkut Julu|Huta Pungkut Tonga|Huta Rimbaru SM|Manambin|Muara Botung|Muara Potan|Muara Pungkut|Muara Siambak|Padang Bulan|Pasar Kotanopan|Pagarantonga|Patialo|Saba Dolok|Sibio-Bio|Simandolam|Simpang Tolang Jae|Simpang Tolang Julu|Singengu Jae|Singengu Julu|Sopo Sorik|Tamiang|Tobang|Ujung Marisi|Usor Tolang'],
      ['mdn_lembahsorikmarapi', 'Lembah Sorik Marapi', 0.7285, 99.6085, 'bukit', 'Aek Marian MG|Bangun Purba|Magalombang|Pasar Maga|Purbabaru|Purba Lamo|Sian Tona'],
      ['mdn_tambangan', 'Tambangan', 0.6785, 99.6385, 'bukit', 'Angin Barat|Huta Tonga AB|Laru Baringin|Laru Bolak|Laru Lombang|Laru Pasar|Lumban Pasir|Muara Mais|Muara Mais Jambur|Padang Sanggar|Panjaringan|Pasar Laru|Pastap|Pastap Julu|Rao-Rao Dolok|Rao-Rao Lombang|Simangambat TB|Tambangan Jae|Tambangan Pasoman|Tambangan Tonga'],
      ['mdn_ulupungkut', 'Ulu Pungkut', 0.6145, 99.7845, 'bukit', 'Alahan Kae|Habincaran|Huta Godang|Huta Padang UP|Huta Rimbaru UP|Muara Saladi|Patahajang|Simpang Banyak Jae|Simpang Banyak Julu|Simpang Duhu Dolok|Simpang Duhu Lombang|Simpang Pining|Tolang'],
      ['mdn_muarasipongi', 'Muara Sipongi', 0.5645, 99.8485, 'bukit', 'Aek Botung|Bandar Panjang|Bandar Panjang Tuo|Kampung Pinang|Koto Baringin|Koto Boru|Limau Manis|Muara Kumpulan|Pasar Muara Sipongi|Ranjo Batu|Sibinail|Simpang Mandepo|Tamiang Mudo|Tanjung Alai|Tanjung Larangan|Tanjung Medan'],
      ['mdn_pakantan', 'Pakantan', 0.5285, 99.8985, 'bukit', 'Huta Gambir|Huta Julu|Huta Lancat|Huta Padang|Huta Toras|Lombang|Pakantan Dolok|Pakantan Lombang|Silogun'],
      ['mdn_puncaksorikmarapi', 'Puncak Sorik Marapi', 0.7085, 99.5585, 'bukit', 'Handel|Huta Baringin|Huta Baru|Huta Lombang|Huta Namale|Huta Tinggi|Purba Julu|Sibanggor Jae|Sibanggor Julu|Sibanggor Tonga|Sopotinjak'],
      ['mdn_batangnatal', 'Batang Natal', 0.5885, 99.3885, 'bukit', 'Aek Baru Jae|Aek Baru Julu|Aek Guo|Aek Holbung|Aek Manggis|Aek Nabara|Aek Nangali|Ampung Julu|Ampung Padang|Ampung Siala|Bangkelang|Banjar Malayu|Batu Madinding|Buluh Soma|Guo Batu|Hatupangan|Huta Lobu|Jambur Baru|Lubuk Bondar Panjang|Lubuk Samboa|Muara Parlampungan|Muara Soma|Muarasoma|Rantobi|Rao-Rao|Simanguntong|Sipogu|Sopotinjak|Tarlola|Tombang Kaluang'],
      ['mdn_linggabayu', 'Lingga Bayu', 0.6185, 99.2885, 'mulus', 'Aek Garingging|Aek Manyuruk|Bandar Limabung|Bonca Baiyon|Kampung Baru|Lancat|Lobung|Pangkalan|Perbatasan|Perk. Simpang Gambir|Simpang Bajole|Simpang Duku|Simpang Durian|Simpang Gambir|Simpang Koje|Tapus|Tangsi Atas|Tampang'],
      ['mdn_rantobaek', 'Ranto Baek', 0.5045, 99.4385, 'bukit', 'Bangun Saroha|Gonting|Gunung Godang|Huta Baringin|Huta Nauli|Huta Raja|Lubuk Kancah|Manisak|Muara Bangko|Ranto Nalinjang|Ranto Panjang|Sampuran|Simaninggir|Simpang Talap|Tandikek'],
      ['mdn_natal', 'Natal', 0.5585, 99.1185, 'pesisir', 'Balimbing|Bintuas|Bonda Kase|Buburan|Kampung Sawah|Kun-Kun|Panggautan|Pardamean Baru|Pasar I Natal|Pasar II Natal|Pasar III Natal|Pasar V Natal|Pasar VI Natal|Patiluban Hilir|Patiluban Mudik|Perk. Patiluban|Rukun Jaya|Sasaran|Setia Karya|Sikara-Kara|Sikara-Kara I|Sikara-Kara II|Sikara-Kara III|Sikara-Kara IV|Sinunukan V|Suka Maju|Taluk|Tegal Sari|Tunas Karya|Ulu Kun-Kun'],
      ['mdn_muarabatanggadis', 'Muara Batang Gadis', 0.8785, 99.0645, 'pesisir', 'Batu Mundom|Huta Imbaru|Lubuk Kapundung|Lubuk Kapundung II|Manuncang|Panunggulan|Pasar Singkuang I|Pasar Singkuang II|Ranto Panjang|Sale Baru|Sikapas|Suka Makmur|Tabuyung|Tagilang Julu'],
      ['mdn_batahan', 'Batahan', 0.4085, 99.1985, 'pesisir', 'Banjar Aur|Batahan|Batu Sondat|Bintungan Bejangkar|Kampung Kapas I|Kampung Kapas II|Kuala Batahan|Kubangan Pandan Sari|Kubangan Tompek|Muara Pertemuan|Pasar Batahan|Pasar Baru Batahan|Pulau Tamang|Sari Kenanga|Sinunukan VI|Suka Maju|Wono Sari'],
      ['mdn_sinunukan', 'Sinunukan', 0.4545, 99.2485, 'mulus', 'Air Apa|Banjar Aur Utara|Bintungan Bejangkar Baru|Kampung Kapas II|Pasir Putih|Sido Makmur|Sinunukan I|Sinunukan II|Sinunukan III|Sinunukan IV|Suka Damai|Suka Maju|Wido Daren|Wono Sari'],
      ['mdn_nagasikembang', 'Naga Juang', 0.9945, 99.4585, 'mulus', 'Banua Rakyat|Banua Simanosor|Humbang I|Sayur Matua|Tambiski|Tambiski Nauli|Tarutung Panjang'],
      ['mdn_hutabargot', 'Huta Bargot', 0.8645, 99.5145, 'mulus', 'Bangun Sejati|Binanga|Huta Bargot Dolok|Huta Bargot Lombang|Huta Bargot Nauli|Huta Bargot Setia|Huta Naingkan|Kumpulan Setia|Mondan|Pasar Huta Bargot|Saba Padang|Sayur Maincat|Simalagi']
    ]),

    /* 30. Kab. Nias (Gido · Pulau Nias) — 10 Kecamatan */
    nias: bangun(P, 'Kab. Nias', [
      ['nia_gido', 'Gido', 1.1245, 97.6945, 'kota', 'Akhelaume|Hiliotalua|Hilisebua|Hiliweto Gido|Hilizoi|Lahemo|Ladea|Ladea Orahua|Lasara Idanoi|Loloana\'a Gido|Nifolo\'o Lauru|Olindrawa Sisarahili|Sirete|Sisarahili Ma\'u|Somi|Somi Botogo\'o|Tulumbaho Salo\'o|Umbu', true],
      ['nia_bawolato', 'Bawolato', 1.0445, 97.7685, 'pesisir', 'Balale Toba\'a|Banua Sibohou Silima Ewali|Bawolato|Botohaenga|Dahana|Gazamanu|Hilialawa|Hilifaosi|Hiliganoita|Hilihoru|Hiliwarokha|Hou|Lagawa|Orahili|Orahua|Orahua Faondrato|Sifaoroasi Ulu Hou|Sindrondro|Siofabanua|Siofaewali|Sisarahili Bawolato|Sitolu Banua|Sohoya|Tagaule|Tetegeo', true],
      ['nia_idanoigawo', 'Idanogawo', 1.0745, 97.7885, 'pesisir', 'Ahedano|Awoni Lauso|Baruzo|Biouti|Biouti Timur|Bobozihono|Bozihona|Hiliadulo|Hiligogowoi Maliwa\'a|Hililawae|Hilimoasio|Hilimoasio Dua|Hili\'onozega|Hilitotao|Laira|Laowo Hilimbaruzo|Maliwa\'a|Mondrali|Olindrawa|Orahili Zuzundrao|Otalua|Saitagaramba|Sandruta|Sisobahili Iraono Hura|Tetehosi|Tiga Serangkai Maliwa\'a|Tuhewaebu', true],
      ['nia_sogae', 'Sogae\'adu', 1.1285, 97.6045, 'bukit', 'Baruzo|Hilibadalu|Hilimbana|La\'uri|Saitagaramba|Sihare\'o Sogae\'adu|Sisarahili Sogae\'adu|Tului|Tuhembuasi|Tulumbaho|We\'a-We\'a', true],
      ['nia_mau', 'Ma\'u', 1.1585, 97.5285, 'bukit', 'Atualuo|Balodano|Dekha|Lasara Siwalubanua|Lewa-Lewa|Lewuoguru II|Sihaero III|Sihare\'o III Bawosalo\'o Berua|Sihare\'o III Hilibadalu|Sisarahili|Tuhemberua', true],
      ['nia_somolomolo', 'Somolo-Molo', 1.0745, 97.6045, 'bukit', 'Huno|Hiliweto|Lewuoguru I|Sisaratandrawa|Sisobawino I|So\'ewali|Somolo-Molo', true],
      ['nia_hiliduho', 'Hiliduho', 1.2445, 97.5445, 'bukit', 'Dima|Fadoro Lauru|Hiliduho|Hiligodu Tanose\'o|Lasara Tanose\'o|Mazingo Tanose\'o|Ombolata Salo\'o|Ombolata Sisarahili|Ononamolo I Botomuzoi|Onozitoli Dulu|Silimabanua|Sinarikhi|Sisobahili I Tanose\'o|Sisobalauru|Tuhegafoa I|Tuhegafoa II', true],
      ['nia_hiliserangkai', 'Hiliserangkai', 1.2145, 97.5745, 'bukit', 'Awela|Dahadano Botombawo|Ehosakhozi|Fadoro Hunogoa|Fadoro Lalai|Fulolo Botombawo|Hilizia Lauru|Lalai I-II|Lawelu|Lolofaoso|Lolofaoso Lalai|Lolowua|Lolowua Hiliwarasi|Orahili Idanoi|Onowaembo Hiligara', true],
      ['nia_botomuzoi', 'Botomuzoi', 1.1845, 97.5345, 'bukit', 'Balohili Botomuzoi|Banua Sibohou Botomuzoi|Fulolo Botomuzoi|Hiliwa\'ele I|Hiliwa\'ele II|Hiligodu Botomuzoi|Hilimbowo Botomuzoi|Lasara Botomuzoi|Loloana\'a|Mohili Berua Botomuzoi|Ola Nori|Ononamolo Talafu|Simanaere Botomuzoi|Sisobahili Dola|Talafu|Tetehosi Botomuzoi|Tuhegafoa II', true],
      ['nia_ulugawo', 'Ulugawo', 1.0285, 97.6545, 'bukit', 'Fahandrona|Fatodano|Hilibadalu|Hiligafoa|Hilimbowo|Hiliweto Gido|Lawindra|Mohili|Onodalinga|Orahili|Sifaoroasi Ulugawo|Sisarahili Soroma\'asi|Sisobahili Ulugawo|Sisobawino II', true]
    ]),

    /* 31. Kab. Nias Selatan (Teluk Dalam · Pulau Nias & Kep. Batu) — 35 Kecamatan */
    niasselatan: bangun(P, 'Kab. Nias Selatan', [
      ['nsl_telukdalam', 'Teluk Dalam', 0.5685, 97.8185, 'kota', 'Bawodobara|Bawolowalani|Bawonifaoso|Bawosaloo|Ganowo Saua|Hiliamuri|Hiliamaetaniha|Hilibotodane|Hiligeho|Hililaza|Hiliana\'a|Hilisondrekha|Nanowa|Pasar Teluk Dalam', true],
      ['nsl_fanayama', 'Fanayama', 0.6145, 97.8085, 'bukit', 'Bawomataluo|Bawonahono|Bawogosali|Eho Orahili|Eho Sifalago|Hilikara|Hiliamaigila|Hiligito|Hilimagari|Hilizihono|Lahusa Fau|Orahili Fau|Siwalawa|Siliwulawa|Sohoya|Tetegeona\'ai', true],
      ['nsl_toma', 'Toma', 0.6345, 97.8685, 'pesisir', 'Bawoganowo|Hiliamaetaluo|Hilihoru|Hilialawa|Hilisataro|Hilisataro Eho Sofayo|Hilisataro Gewa|Hilisataro Nandisa|Hilisataro Raya|Hilisimaetano|Hilisimaetano Balaekha|Hilisimaetano Ndraso|Hilindrasoniha|Hilindraso Raya', true],
      ['nsl_maniamolo', 'Maniamolo', 0.6545, 97.7685, 'bukit', 'Bawogosali|Bawosaodano|Bonia Hilisimaetano|Eho Hilisimaetano|Faomasi Hilisimaetano|Hiliaurifa Hilisimaetano|Hilisimaetano|Idala Jaya Hilisimaetano|Ndraso Hilisimaetano|Pekan Hilisimaetano|Samadaya Hilisimaetano|Sifao\'oroasi|Sotou Hilisimaetano|Ulu Mazo', true],
      ['nsl_mazino', 'Mazino', 0.6945, 97.7485, 'bukit', 'Bawolahusa|Bawolahusa Doli-Doli|Hilifondege Hilizoroilawa|Hililaza Hilinawalo Mazino|Hilinawalo Mazino|Hilizalo\'otano|Hilizalo\'otano Laowo|Hilizalo\'otano Larono|Hilizoroi Lawa|Lawindra|Lolomboli', true],
      ['nsl_onolalu', 'Onolalu', 0.5945, 97.7585, 'bukit', 'Hilifalago|Hilifalago Raya|Hilifarono|Hilikara|Hilimondregeraya|Hilinamozaua|Hilinamozaua Raya|Hilihoru|Hilimaniara|Hilialawa', true],
      ['nsl_luahagundremaniamolo', 'Luahagundre Maniamolo', 0.5845, 97.7185, 'pesisir', 'Bawomataluo|Botohili Silambo|Botohili Sorake|Botohiliandra|Hiliamaetaniha|Hilimaenamolo|Lagundri|Orahili Faomasi|Sondregeasi|Tuhemberua', true],
      ['nsl_amandraya', 'Amandraya', 0.7285, 97.5985, 'bukit', 'Amandraya|Boholu|Hilifadolo|Hilihambawa|Hilimbowo|Hilindraso|Hiliweto|Loloabolo|Lolomoyo|Mohili|Orahili Eho|Sifaoroasi|Sinar Ino\'o|Sirofi|Sisobahili|Tuindrao|Tuindrao I', true],
      ['nsl_aramo', 'Aramo', 0.7685, 97.6985, 'bukit', 'Aramo|Balohao|Dao-Dao|Hiliadolowa|Hiliamauzula|Hilifadolo|Hiligafoa|Hiligumbu|Hilimagiao|Hilimbowo|Hiliordano|Hilitotao|Hiliorudua|Hume|Sisobambowo|Sikhorilafau|Sisarahili|Suka Maju', true],
      ['nsl_lahusa', 'Lahusa', 0.7845, 97.8185, 'pesisir', 'Angorudua Balaekha|Bawo\'otalua|Bawolato|Bawombombo|Golambanua I|Harenoro|Hiliabolata|Hilibombo|Hiligambukha|Hilinawalo Balaekha|Hilisimaetano Balaekha|Hiliwatema|Hilizombombo|Lahusa|Lahusa I|Mogae|Oikhoda Balaekha|Orahili Balaekha|Sarahililaza|Sinar Baru Darodaro|Sinar Helaowo|Sinarikhi|Sobawagoli|Tetezou', true],
      ['nsl_somambawa', 'Somambawa', 0.8085, 97.7685, 'pesisir', 'Fanedanu|Gabungan Tasua|Golambanua II|Hilialawa|Hiliombo|Hiliorahua Tasua|Mehaga|Olindrawa|Sifitubanua|Silima Banua|Sinar Susua|Siwalubanua|Somambawa|Meha'],
      ['nsl_siduaori', 'Sidua\'ori', 0.8185, 97.7185, 'bukit', 'Hilidohona|Hililaora|Hilisao\'otoniha|Hiliuso|Hiliweto|Hoya|Mondrowe|Na\'ai|Olanori|Taluzusua|Umbu Idanoi'],
      ['nsl_gomo', 'Gomo', 0.8485, 97.6385, 'bukit', 'Doli-Doli Idanotae|Gunung Gabungan|Hilianaa Gomo|Lawalawa Luo Gomo|Lolosoni|Orahili Gomo|Orahili Sibohou|Sifaoroasi Gomo|Suka Maju Mohili|Tanahara|Umbu Orahua'],
      ['nsl_susua', 'Susua', 0.8885, 97.6385, 'bukit', 'Bintang Baru|Dao-Dao Zanuwo|Hiliadulo|Hiliana\'a Susua|Hilidanayao|Hilimboe|Hilimbowo|Hiliweto|Hilitobara Susua|Hiliwaebu|Hiliwa\'ele|Orahili Bo\'e|Orahili Susua|Orahua Uluzoi|Sifaoroasi|Sisarahili Susua|Sisobahili|Sohoya'],
      ['nsl_mazo', 'Mazo', 0.8085, 97.5785, 'bukit', 'Guigui|Hilimaufa|Hilimbaruzo|Luahandroito|Orahuahili|Siofabanua|Tetegawu|Ulu Mazo|Tafulu|Hilimbowo'],
      ['nsl_umbunasi', 'Umbunasi', 0.8785, 97.5385, 'bukit', 'Ambukha|Balohili Mola|Foikhugaga|Hiliuso|Lawindra|Muara|Orahili Mola|Orlin|Sifaoroasi Mola|Tobualo|Umbunasi'],
      ['nsl_uluidanotae', 'Uluidanotae', 0.9085, 97.5885, 'bukit', 'Damai|Dao-Dao|Fanedanu|Fanedanu Sibohou|Hilialawa|Hiliamauzula|Hiliduruwa|Lawalawa Luo|Lolozukhu|Silima Banua Umbunasi|Sindrolo|Sisarahili Ewo'],
      ['nsl_boronadu', 'Boronadu', 0.8685, 97.6885, 'bukit', 'Balohili Gomo|Boho|Lewa-Lewa|Orsedes|Perjuangan|Sifalago Gomo|Siholi|Sinar Helaowo|Siraha|Tuhegafoa'],
      ['nsl_idanotae', 'Idanotae', 0.9645, 97.6345, 'bukit', 'Awoni|Balombaruzo Orahua|Buhawa|Damai|Fanedanu|Hiligabungan|Hilisalo\'o|Lahusa Idanotae|Laira|Orahua|Sisarahili Ekholo|Umbu Idanotae'],
      ['nsl_uluonolalu', 'Ulu Idanotae', 0.9445, 97.6045, 'bukit', 'Dao-Dao|Fanedanu|Hilialawa|Hiliduruwa|Lawalawa Luo|Lolozukhu|Silima Banua|Sindrolo|Sisarahili'],
      ['nsl_oou', 'O\'o\'u', 0.8245, 97.5085, 'bukit', 'Balohili O\'o\'u|Bawosalo\'o Bawoluo|Hilimbowo|Hilimbowo O\'o\'u|Hilinamazihono|Hilinamazihono Moale|Hiliweto|Lolomaya|Simandraolo|Simandraolo O\'o\'u|Suka Maju'],
      ['nsl_lolomatua', 'Lolomatua', 0.8645, 97.4385, 'bukit', 'Botohilindruria|Caro|Ewo|Hiliotalua|Hilisangowola|Karya|Koendrafo|Koilowalangi|Lawalawa Luo|Orudua|Orudua Sibohou|Tesikhori|Tuhemberua'],
      ['nsl_lolowau', 'Lolowau', 0.7985, 97.4285, 'pesisir', 'Amuri|Bawosalo\'o Siwalawa|Botohili|Hilifadolo|Hilimbowo Siwalawa|Hilikara|Lolofaoso|Lolohowa|Lolomoyo|Lolowau|Nituwu Boho|Samiri|Sisarahili Ekholo|Tuhegafoa'],
      ['nsl_hilimegai', 'Hilimegai', 0.7785, 97.4985, 'bukit', 'Bawosalo\'o Dao-Dao|Dao-Dao|Hiliadulo|Hilitoese|Soledua|Soledua I|Soledua II|Togizita|Togizita I|Tuho\'owo'],
      ['nsl_huruna', 'Huruna', 0.9145, 97.4945, 'bukit', 'Bawohosi|Ehosakhozi|Fadoro Tuhemberua|Hilimanawa|Hilizoliga|Lalimanawa|Luaha Mofa|Mombawa Oladano|Olayama|Sifalago|Sifaoroasi|Sisarahili Huruna|Tarewe|Tundrumbaho'],
      ['nsl_ono_hazumba', 'Onohazumba', 0.9485, 97.5385, 'bukit', 'Fadoro Ewo|Helefanikha|Hiliweto|Lausoho|Onohazumba|Orahili Huruna|Sisarahili Oyo|Sisobahili Huruna|Soroma\'asi|Tetehosi'],
      ['nsl_hilisalawa', 'Hilisalawa\'ahe', 0.8585, 97.4785, 'bukit', 'Anaoma|Berdikari|Hiliadulo|Hiligodu|Maluo|Manawadano|Sisobahili Siwalawa|Talio|Umbuasi|Umbuasi Barat|Zuzundrao'],
      ['nsl_ulunoyo', 'Ulunoyo', 0.9245, 97.4385, 'bukit', 'Amorosa|Ambukha I|Bawo Lolomatua|Boro\'osi|Hiliwaebu|Hilimayo|Loloana\'a|Marao|Orahili Ulunoyo|Puncak Lolomatua|Sambulu|Suka Maju|Ulunoyo'],
      ['nsl_pulaubatu', 'Pulau-Pulau Batu', -0.0545, 98.2885, 'pesisir', 'Balogia|Baruyulasara|Bawodobara|Bawolawindra|Bawomasi|Hiliamaodula|Hiliotalua|Koto|Lasonde|Lobui|Orahili|Pasar Pulau Tello|Rapa-Rapa Melayu|Sebuasi|Sidua Ewali|Sifitu Ewali|Silima Ewali|Sinauru|Siofa Ewali|Sisarahili|Walo', true],
      ['nsl_pulaubatutimur', 'Pulau-Pulau Batu Timur', -0.1845, 98.4945, 'pesisir', 'Adam|Bais|Bais Baru|Labara|Labuan Bajau|Labuan Hiu|Labuan Rima|Labuan Rima Baru|Lambak|Mahang Labara', true],
      ['nsl_pulaubatubarat', 'Pulau-Pulau Batu Barat', -0.0345, 98.1845, 'pesisir', 'Bawolawindra|Bawositora|Bintuang|Fuge|Hayon|Hilizamorano|Luaha Idano Pono|Sibaranun|Sigese', true],
      ['nsl_pulaubatuutara', 'Pulau-Pulau Batu Utara', 0.0885, 98.3385, 'pesisir', 'Afore Gobo|Bale-Bale|Bale-Bale Sibohou|Limo Biang|Majino Lorang|Marit Baru|Memong|Silima Banua Marit|Teluk Limo|Wawa|Zia Biang', true],
      ['nsl_hibala', 'Hibala', -0.3485, 98.4245, 'pesisir', 'Bawonifaoso|Duru|Eho|Hiliano|Hilikana|Hilimagiao|Hilimbowo|Hiliorudua|Lombukho|Lumbui Melayu|Lumbui Nias|Orahili|Sepakat|Sialema|Tano Mokini|Tebuolo|Tuwaso', true],
      ['nsl_tanahmasa', 'Tanah Masa', -0.1645, 98.4145, 'pesisir', 'Baluta|Bawo Analita Saeru|Bawo Ofuloa|Bawo Orudua|Eho Baluta|Hale Baluta|Hiligeho Sogawu|Hiliomasio|Jeke|Makole|Saeru Melayu|Sifauruasi', true],
      ['nsl_simuk', 'Simuk', -0.0745, 97.8745, 'pesisir', 'Gobo|Gobo Baru|Gondia|Maufa|Silina|Silina Baru', true]
    ]),

    /* 32. Kab. Nias Utara (Lotu · Pulau Nias) — 11 Kecamatan */
    niasutara: bangun(P, 'Kab. Nias Utara', [
      ['nut_lotu', 'Lotu', 1.3845, 97.3785, 'kota', 'Bahoi|Fadoro Fulolo|Hilidundra|Hiligeo Afia|Hiligodu|Lawira I|Lawira II|Lawira Satua|Lolofaoso|Lolomboli|Lombuza\'ua|Maziaya|Siofa Banua', true],
      ['nut_lahewa', 'Lahewa', 1.3945, 97.1745, 'pesisir', 'Afia|Balefadoro Tuho|Fadoro Hilihambawa|Fadoro Hilimbowo|Fadoro Sitolu Hili|Hili Gawolo|Hili Hati|Hili Zukhu|Iraono Lase|Lasara|Marafala|Mo\'awo|Ombolata|Onozalukhu|Pasar Lahewa|Sifaoro\'asi|Sihene\'asi|Sitolu Banua|Tetehosi Sorowi', true],
      ['nut_lahewatimur', 'Lahewa Timur', 1.3585, 97.2745, 'pesisir', 'Laowowaga|Lukhu Lase|Meafu|Muzoi|Tefa\'o|Tetehosi Afia|Tugala Lauru', true],
      ['nut_afalu', 'Afulu', 1.2645, 97.2145, 'pesisir', 'Afulu|Faekhuna\'a|Harewakhe|Lauru Fadoro|Lauru I|Lauru Lahewa|Ombolata Afulu|Sifaoroasi|Sisobahili', true],
      ['nut_alasa', 'Alasa', 1.2485, 97.3245, 'bukit', 'Anaoma|Banua Sibohou I|Banua Sibohou II|Bitaya|Dahana Alasa|Dahana Tugala Oyo|Fulolo|Hiligawoni|Hilisebua Siwalubanua|Lahemboho|Loloana\'a|Ombolata|Ononamolo Alasa|Ononamolo Tumula', true],
      ['nut_alasatalumuzoi', 'Alasa Talumuzoi', 1.2785, 97.3845, 'bukit', 'Banua Sibohou III|Harefanaese|Hilimbowo Kare|Laehuwa|Mazingo|Tetehosi Maziaya', true],
      ['nut_tugalaoyo', 'Tugala Oyo', 1.1985, 97.3685, 'bukit', 'Botona\'ai|Fabaliwa Oyo|Gunung Tua|Harefa|Humene Sihene\'asi|Ononazara|Sihene\'asi|Teolo', true],
      ['nut_namohaluesiwa', 'Namohalu Esiwa', 1.3185, 97.3885, 'bukit', 'Banua Gea|Berua|Esiwa|Hilibanua|Lasara|Namohalu|Orahili|Sisarahili|Sisobahili|Tuhenakhe I|Tuhenakhe II', true],
      ['nut_tuhemberua', 'Tuhemberua', 1.4485, 97.4545, 'pesisir', 'Alo\'oa|Banuagea|Botolakha|Fino|La\'aya|Ladara|Silima Banua|Siofa Banua', true],
      ['nut_sawo', 'Sawo', 1.4545, 97.3945, 'pesisir', 'Hiliduruwa|Lasara Sawo|Ombolata Sawo|Onozitoli Sawo|Sanawuyu|Sawo|Sifahandro|Sisarahili Teluk Siabang|Seriwa\'u|Teluk Bengkuang', true],
      ['nut_sitoluori', 'Sitolu Ori', 1.3945, 97.4585, 'pesisir', 'Batomba|Fulolo Salo\'o|Hilimbosi|Hilisalo\'o|Tetehosi Maziaya|Umbubalodano', true]
    ]),

    /* 33. Kab. Nias Barat (Lahomi · Pulau Nias) — 8 Kecamatan */
    niasbarat: bangun(P, 'Kab. Nias Barat', [
      ['nbr_lahomi', 'Lahomi', 1.0785, 97.4545, 'kota', 'Bawozamaiwo|Hiliadulo|Iraonogaila|Lologundre|Lolowau|Ono Limbu|Ono Waembo|Sisobambowo|Sisobaoho|Situlubanua|Tiga Serangkai', true],
      ['nbr_sirombu', 'Sirombu', 0.9645, 97.4285, 'pesisir', 'Bawasawa|Bawosaloo|Fadoro|Gunung Cahaya|Halamona|Hiliadulo|Hilimberua Na\'a|Hinako|Imana|Kafo-Kafo|Lahawa|Lahusa|Ombolata|Orahili|Pulau Bogi|Sinene Eto|Sirombu|Sisobandrao|Tetehosi|Togideu|Togimbogi|Tugala|Tugalagawu|Tuwa-Tuwa', true],
      ['nbr_mandrehe', 'Mandrehe', 1.0845, 97.4985, 'bukit', 'Doli-Doli|Fadoro Bahili|Fadorobahili|Hayano|Hiliwaloo I|Iraonogambo|Lakhene|Lasara Baene|Lologolu|Lolozirugi|Siana\'a|Simae\'asi|Sisarahili I|Tetehosi|Tuhemberua|Tumori|Zuzundrao|Fadoro', true],
      ['nbr_mandrehebarat', 'Mandrehe Barat', 1.1445, 97.4285, 'bukit', 'Fadoro Sifulu Banua|Hilidaura|Iraonogeba|Lasarafaga|Lasarabagawu|Lolohia|Mazingo|Onolimbu Raya|Onolimbu You|Ononamolo III|Orahili Badalu|Sisarahili II|Sisobambowo|Sisobaoho', true],
      ['nbr_mandreheutara', 'Mandrehe Utara', 1.1485, 97.5045, 'bukit', 'Balodano|Hiliwalo\'o II|Hiambanua|Lahagu|Lolomboli|Ononamolo I|Ononamolo II|Sihare\'o|Taraha|Tarahoso|Tetehosi|Tuhemberua'],
      ['nbr_moro', 'Moro\'o', 1.1585, 97.4485, 'bukit', 'Gunungbaru|Halifadolo|Hiliwaele|Hiliwaloo II|Hiliweto|Lasara Bahili|Onozalukhu You|Siduahili|Sitolubanua Fadoro|Sitolu Ewali'],
      ['nbr_lolofitumoi', 'Lolofitu Moi', 1.0845, 97.5545, 'bukit', 'Ambukha|Duria|Hilimbowo Mau|Hilimbuasi|Hiliuso|Lolofitu|Sisobawino II|Wango'],
      ['nbr_ulumoro', 'Ulu Moro\'o', 1.1045, 97.4685, 'bukit', 'Bukit Tinggi|Hilibadalu|Hilisanekhehe|Lawelu|Saloo']
    ])
  };

  var PENDUDUK = {
    medan: 2494512,
    binjai: 308245,
    tebingtinggi: 180614,
    siantar: 276951,
    tanjungbalai: 184426,
    sibolga: 92405,
    padangsidimpuan: 234145,
    gunungsitoli: 141254,
    deliserdang: 2012850,
    langkat: 1094512,
    karo: 425140,
    serdangbedagai: 681425,
    simalungun: 1031420,
    batubara: 432610,
    kisaran: 806240,
    rantauprapat: 518420,
    labuhanbatuutara: 398215,
    labuhanbatuselatan: 329640,
    dairi: 323815,
    pakpakbharat: 56420,
    toba: 218450,
    samosir: 142310,
    humbahas: 208140,
    tapanuliutara: 326815,
    tapanulitengah: 382610,
    tapanuliselatan: 318420,
    paluta: 276410,
    padanglawas: 274850,
    madina: 498120,
    nias: 151240,
    niasselatan: 378120,
    niasutara: 152840,
    niasbarat: 96420
  };

  var KORIDOR = {
    'medan|binjai': [['medan', 'mdn_medansunggal'], ['deliserdang', 'dls_sunggal'], ['binjai', 'bnj_binjaitimur']],
    'binjai|langkat': [['binjai', 'bnj_binjaiutara'], ['langkat', 'lkt_binjai'], ['langkat', 'lkt_stabat']],
    'medan|deliserdang': [['medan', 'mdn_medanamplas'], ['deliserdang', 'dls_tanjungmorawa'], ['deliserdang', 'dls_lubukpakam']],
    'medan|karo': [['medan', 'mdn_medantuntungan'], ['deliserdang', 'dls_pancurbatu'], ['deliserdang', 'dls_sibolangit'], ['karo', 'kar_berastagi'], ['karo', 'kar_kabanjahe']],
    'deliserdang|serdangbedagai': [['deliserdang', 'dls_pagarmerbau'], ['serdangbedagai', 'sdg_perbaungan'], ['serdangbedagai', 'sdg_seirampah']],
    'serdangbedagai|tebingtinggi': [['serdangbedagai', 'sdg_seibamban'], ['serdangbedagai', 'sdg_tebingtinggi'], ['tebingtinggi', 'tbt_tebingtinggikota']],
    'tebingtinggi|simalungun': [['tebingtinggi', 'tbt_padanghulu'], ['simalungun', 'sml_dolokbatunanggar'], ['simalungun', 'sml_tapian'], ['simalungun', 'sml_raya']],
    'tebingtinggi|siantar': [['tebingtinggi', 'tbt_padanghulu'], ['serdangbedagai', 'sdg_dolokmerawan'], ['simalungun', 'sml_tapian'], ['siantar', 'pms_siantarmartoba'], ['siantar', 'pms_siantarbarat']],
    'siantar|simalungun': [['siantar', 'pms_siantarmarimbun'], ['simalungun', 'sml_panei'], ['simalungun', 'sml_raya']],
    'simalungun|toba': [['simalungun', 'sml_girsangsipanganbolon'], ['toba', 'tob_ajibata'], ['toba', 'tob_lumbanjulu'], ['toba', 'tob_porsea'], ['toba', 'tob_balige']],
    'simalungun|samosir': [['simalungun', 'sml_girsangsipanganbolon'], ['samosir', 'sms_simanindo'], ['samosir', 'sms_pangururan']],
    'toba|samosir': [['toba', 'tob_ajibata'], ['samosir', 'sms_simanindo'], ['samosir', 'sms_pangururan']],
    'tebingtinggi|batubara': [['tebingtinggi', 'tbt_padanghilir'], ['serdangbedagai', 'sdg_tebingsyahbandar'], ['batubara', 'bbr_seirawai'], ['batubara', 'bbr_limapuluh']],
    'batubara|kisaran': [['batubara', 'bbr_seibalai'], ['kisaran', 'ash_meranti'], ['kisaran', 'ash_kisaranbarat']],
    'kisaran|tanjungbalai': [['kisaran', 'ash_airjoman'], ['tanjungbalai', 'tjb_tanjungbalaiselatan']],
    'kisaran|labuhanbatuutara': [['kisaran', 'ash_aekkuasan'], ['kisaran', 'ash_aekledong'], ['labuhanbatuutara', 'lbu_aeknatas'], ['labuhanbatuutara', 'lbu_kualuhhulu']],
    'labuhanbatuutara|rantauprapat': [['labuhanbatuutara', 'lbu_marbau'], ['rantauprapat', 'lbt_bilahbarat'], ['rantauprapat', 'lbt_rantauutara']],
    'rantauprapat|labuhanbatuselatan': [['rantauprapat', 'lbt_rantauselatan'], ['rantauprapat', 'lbt_bilahhulu'], ['labuhanbatuselatan', 'lbs_kampungrakyat'], ['labuhanbatuselatan', 'lbs_kotapinang']],
    'karo|dairi': [['karo', 'kar_merek'], ['dairi', 'dai_sumbul'], ['dairi', 'dai_sidikalang']],
    'karo|simalungun': [['karo', 'kar_tigapanah'], ['simalungun', 'sml_silimakuta'], ['simalungun', 'sml_raya']],
    'dairi|pakpakbharat': [['dairi', 'dai_sidikalang'], ['pakpakbharat', 'ppb_kerajaan'], ['pakpakbharat', 'ppb_salak']],
    'dairi|samosir': [['dairi', 'dai_sumbul'], ['dairi', 'dai_silahisabungan'], ['samosir', 'sms_harian'], ['samosir', 'sms_pangururan']],
    'dairi|humbahas': [['dairi', 'dai_parbuluan'], ['humbahas', 'hmb_pollung'], ['humbahas', 'hmb_doloksanggul']],
    'samosir|humbahas': [['samosir', 'sms_sianjurmulamula'], ['humbahas', 'hmb_baktiraja'], ['humbahas', 'hmb_doloksanggul']],
    'toba|humbahas': [['toba', 'tob_balige'], ['toba', 'tob_tampahan'], ['humbahas', 'hmb_lintongnihuta'], ['humbahas', 'hmb_doloksanggul']],
    'toba|tapanuliutara': [['toba', 'tob_balige'], ['tapanuliutara', 'tpu_siborongborong'], ['tapanuliutara', 'tpu_sipoholon'], ['tapanuliutara', 'tpu_tarutung']],
    'humbahas|tapanuliutara': [['humbahas', 'hmb_lintongnihuta'], ['tapanuliutara', 'tpu_siborongborong'], ['tapanuliutara', 'tpu_tarutung']],
    'humbahas|tapanulitengah': [['humbahas', 'hmb_pakkat'], ['humbahas', 'hmb_parlilitan'], ['tapanulitengah', 'tpt_barus'], ['tapanulitengah', 'tpt_pandan']],
    'tapanuliutara|tapanulitengah': [['tapanuliutara', 'tpu_adiankoting'], ['tapanulitengah', 'tpt_sitahuis'], ['tapanulitengah', 'tpt_pandan']],
    'tapanulitengah|sibolga': [['tapanulitengah', 'tpt_sarudik'], ['sibolga', 'sbg_sibolgakota']],
    'tapanuliutara|tapanuliselatan': [['tapanuliutara', 'tpu_pahaejulu'], ['tapanuliutara', 'tpu_pahaejae'], ['tapanuliselatan', 'tps_sipirok']],
    'tapanulitengah|tapanuliselatan': [['tapanulitengah', 'tpt_pinangsori'], ['tapanulitengah', 'tpt_sibabangun'], ['tapanuliselatan', 'tps_batangtoru'], ['tapanuliselatan', 'tps_sipirok']],
    'tapanuliselatan|padangsidimpuan': [['tapanuliselatan', 'tps_angkolabarat'], ['tapanuliselatan', 'tps_angkolatimur'], ['padangsidimpuan', 'psp_utara']],
    'padangsidimpuan|paluta': [['padangsidimpuan', 'psp_batunadua'], ['tapanuliselatan', 'tps_angkolatimur'], ['paluta', 'plt_padangbolak']],
    'rantauprapat|paluta': [['rantauprapat', 'lbt_rantauselatan'], ['labuhanbatuselatan', 'lbs_sungaikanan'], ['paluta', 'plt_simpangportibi'], ['paluta', 'plt_padangbolak']],
    'paluta|padanglawas': [['paluta', 'plt_portibi'], ['padanglawas', 'pls_barumuntengah'], ['padanglawas', 'pls_barumun']],
    'padangsidimpuan|madina': [['padangsidimpuan', 'psp_tenggara'], ['tapanuliselatan', 'tps_batangangkola'], ['madina', 'mdn_siabu'], ['madina', 'mdn_panyabungan']],
    'tapanuliselatan|madina': [['tapanuliselatan', 'tps_sayurmatinggi'], ['madina', 'mdn_siabu'], ['madina', 'mdn_panyabungan']],
    'sibolga|gunungsitoli': [['sibolga', 'sbg_sibolgakota'], ['gunungsitoli', 'gst_gunungsitoli']],
    'gunungsitoli|nias': [['gunungsitoli', 'gst_idanoi'], ['nias', 'nia_gido']],
    'gunungsitoli|niasutara': [['gunungsitoli', 'gst_utara'], ['niasutara', 'nut_sitoluori'], ['niasutara', 'nut_lotu']],
    'gunungsitoli|niasbarat': [['gunungsitoli', 'gst_barat'], ['nias', 'nia_hiliduho'], ['niasbarat', 'nbr_mandrehe'], ['niasbarat', 'nbr_lahomi']],
    'nias|niasselatan': [['nias', 'nia_idanoigawo'], ['nias', 'nia_bawolato'], ['niasselatan', 'nsl_lahusa'], ['niasselatan', 'nsl_telukdalam']]
  };

  var MASJID = {
    mdn_medankota: ['Masjid Raya Al-Mashun Medan'],
    mdn_medanbarat: ['Masjid Agung Sumatera Utara Medan'],
    bnj_binjaikota: ['Masjid Agung Binjai'],
    tbt_tebingtinggikota: ['Masjid Agung Kota Tebing Tinggi'],
    pms_siantarbarat: ['Masjid Raya Pematangsiantar'],
    tjb_tanjungbalaiselatan: ['Masjid Raya Sultan Ahmadsyah Tanjungbalai'],
    sbg_sibolgakota: ['Masjid Agung Sibolga'],
    psp_utara: ['Masjid Agung Al-Abror Padangsidimpuan'],
    gst_gunungsitoli: ['Masjid Agung Gunungsitoli'],
    dls_lubukpakam: ['Masjid Agung Sultan Thaf Sinar Basarsyah Deli Serdang'],
    lkt_stabat: ['Masjid Raya Stabat', 'Masjid Azizi Tanjung Pura'],
    kar_kabanjahe: ['Masjid Agung Kabanjahe'],
    sdg_seirampah: ['Masjid Agung Sergai Sei Rampah'],
    sml_girsangsipanganbolon: ['Masjid Raya Taqwa Parapat'],
    bbr_limapuluh: ['Masjid Agung Lima Puluh Batu Bara'],
    ash_kisaranbarat: ['Masjid Agung H. Achmad Bakrie Kisaran'],
    lbt_rantauutara: ['Masjid Agung Rantauprapat'],
    lbu_kualuhhulu: ['Masjid Raya Al-Aman Aek Kanopan'],
    lbs_kotapinang: ['Masjid Agung Kotapinang'],
    dai_sidikalang: ['Masjid Agung Sidikalang'],
    ppb_salak: ['Masjid Agung Salak'],
    tob_balige: ['Masjid Al-Hadhonah Balige'],
    sms_pangururan: ['Masjid Al-Hasanah Pangururan'],
    hmb_doloksanggul: ['Masjid Raya Doloksanggul'],
    tpu_tarutung: ['Masjid Raya Tarutung'],
    tpt_pandan: ['Masjid Raya Al-Muslimin Pandan'],
    tps_sipirok: ['Masjid Agung Syahrun Nur Sipirok'],
    plt_padangbolak: ['Masjid Raya Gunungtua'],
    pls_barumun: ['Masjid Agung Al-Munawwarah Sibuhuan'],
    mdn_panyabungan: ['Masjid Agung Nur Ala Nur Panyabungan'],
    nsl_telukdalam: ['Masjid Raya Teluk Dalam']
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('sumut', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g._KK_PENDING_PROV = g._KK_PENDING_PROV || [];
    g._KK_PENDING_PROV.push(['sumut', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK }]);
  }
})(typeof window !== 'undefined' ? window : this);
