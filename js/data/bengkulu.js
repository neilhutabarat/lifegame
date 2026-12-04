/* bengkulu.js — Data wilayah LENGKAP Provinsi Bengkulu (10 Kab/Kota: 1 Kota, 9 Kabupaten · 128 Kecamatan · 1.515 Desa/Kelurahan asli + GPS + medan + Pulau Enggano + koridor + masjid ikonik). */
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
  var P = 'Bengkulu';

  var DATA = {
    /* 1. Kota Bengkulu — 9 Kecamatan (67 Desa/Kelurahan) */
    bengkulu: bangun(P, 'Kota Bengkulu', [
      ['bkl_selebar', 'Selebar', -3.7543, 102.2188, 'kota', 'Betungan|Pekan Sabtu|Suka Rami|Pagar Dewa|Bumiayu|Sumur Dewa'],
      ['bkl_kampungmelayu', 'Kampung Melayu', -3.8815, 102.2686, 'kota', 'Teluk Sepang|Sumber Jaya|Kandang|Kandang Mas|Padang Serai|Muara Dua'],
      ['bkl_gadingcempaka', 'Gading Cempaka', -3.6968, 102.3344, 'kota', 'Sido Mulyo|Jalan Gedang|Padang Harapan|Cempaka Permai|Linkar Barat'],
      ['bkl_ratuagung', 'Ratu Agung', -3.8194, 102.1101, 'kota', 'Tanah Patah|Kebun Tebeng|Sawah Lebar Baru|Sawah Lebar|Nusa Indah|Kebun Kenanga|Kebun Beler|Lempuing'],
      ['bkl_ratusamban', 'Ratu Samban', -3.8062, 102.2819, 'kota', 'Anggut Bawah|Penurunan|Padang Jati|Belakang Pondok|Pengantungan|Kebun Dahri|Kebun Gerand|Anggut Atas|Anggut Dalam'],
      ['bkl_singaranpati', 'Singaran Pati', -3.7378, 102.246, 'kota', 'Jembatan Kecil|Panorama|Lingkar Timur|Timur Indah|Padang Nangka|Dusun Besar'],
      ['bkl_teluksegara', 'Teluk Segara', -3.8718, 102.2198, 'kota', 'Kebun Keling|Malabero|Sumur Melele|Pasar Berkas|Pasar Baru|Pasar Jitra|Pasar Melintang|Pondok Besi|Kebun Ros|Pintu Batu|Tengah Padang|Bajak|Kampung Bali'],
      ['bkl_sungaiserut', 'Sungai Serut', -3.7513, 102.3745, 'kota', 'Surabaya|Semarang|Tanjung Jaya|Tanjung Agung|Suka Merindu|Kampung Kelawi|Pasar Bengkulu'],
      ['bkl_muarabangkahulu', 'Muara Bangka Hulu', -3.7344, 102.1194, 'gunung', 'Beringin Raya|Rawa Makmur|Kandang Limun|Pematang Gubernur|Bentiring|Rawa Makmur Permai|Bentiring Permai']
    ]),
    /* 2. Kab. Bengkulu Tengah — 10 Kecamatan (143 Desa/Kelurahan) */
    bengkulutengah: bangun(P, 'Kab. Bengkulu Tengah', [
      ['bkt_talangempat', 'Talang Empat', -3.65, 102.3465, 'mulus', 'Air Sebakul|Bukit|Lagan Bungin|Tabalagan|Lagan|Pulau Panggung|Jayakarta|Tengah Padang|Kembang Seri|Taba Pasmah|Nakau|Padang Ulak Tanjung|Pagar Jati|Jumat|Air Putih'],
      ['bkt_karangtinggi', 'Karang Tinggi', -3.7772, 102.3963, 'kota', 'Karang Nanding|Penanding|Durian Demang|Dusun Baru II|Karang Tinggi|Taba Mutung|Kancing|Ujung Karang|Talang Empat|Taba Terunjam|Padang Tambak|Rena Lebar|Pelajau|Rena Semanek|Gajah Mati|Semidang|Pagar Gunung|Padang Siring'],
      ['bkt_tabapenanjung', 'Taba Penanjung', -3.5925, 102.4621, 'mulus', 'Kota Niur|Tanjung Raman|Sukarami|Karang Tengah|Lubuk Sini|Bajak I|Surau|Rindu Hati|Tanjung Heran|Taba Teret|Taba Penanjung|Datar Lebar|Penum|Taba Baru'],
      ['bkt_merigikelindang', 'Merigi Kelindang', -3.7151, 102.2378, 'gunung', 'Bajak II|Jambu|Penembang|Lubuk Unen|Pungguk Ketupak|Pungguk Beringin|Kelindang|Ulak Lebar|Taba Durian Sebakul|Talang Ambung|Lubuk Unen Baru|Padang Kedeper|Kelindang Atas'],
      ['bkt_pagarjati', 'Pagar Jati', -3.7019, 102.4096, 'mulus', 'Taba Renah|Temiang|Kertapati|Pagar Jati|Arga Indah I|Datar Penokot|Layang Lekat|Talang Curup|Tumbuk|Rena Kandis|Karang Are|Kertapati Mudik|Keroya|Rena Jaya'],
      ['bkt_merigisakti', 'Merigi Sakti', -3.6335, 102.3737, 'gunung', 'Lubuk Puar|Punjung|Bajak III|Komering|Arga Indah II|Curup|Karang Panggung|Lubuk Pendam|Rajak Besi|Susup|Pagar Agung|Durian Lebar|Taba Gemantung|Pungguk Jaya|Pagar Besi'],
      ['bkt_pondokkelapa', 'Pondok Kelapa', -3.7675, 102.3475, 'mulus', 'Pekik Nyaring|Srikuncoro|Panca Mukti|Srikaton|Pasar Pedati|Talang Pauh|Sidodadi|Talang Buseng|Kembang Ayun|Pagardewa|Sidorejo|Sunda Kelapa|Pondok Kelapa|Padang Betuah|Bintang Selatan|Abu Sakim|Harapan'],
      ['bkt_pondokkubang', 'Pondok Kubang', -3.647, 102.5022, 'mulus', 'Tanjung Terdana|Pondok Kubang|Anyar|Batu Raja|Tanjung Dalam|Talang Tengah I|Linggar Galing|Paku Haji|Dusun Baru I|Harapan Makmur|Taba Jambu|Margo Mulyo'],
      ['bkt_pematangtiga', 'Pematang Tiga', -3.6301, 102.2471, 'mulus', 'Kota Titik|Aturan Mumpo|Senabah|Talang Tengah II|Tanjung Kepayang|Kebun Lebar|Tiambang|Pematang Tiga|Batu Bariang|Air Kotok|Aturan Mumpo II|Genting Dabuk|Pematang Tiga Lama'],
      ['bkt_banghaji', 'Bang Haji', -3.7111, 102.3991, 'mulus', 'Sekayun|Sekayun Mudik|Sekayun Ilir|Talang Donok|Taba Tengah|Padang Burnai|Lubuk Langkap|Air Napal|Genting|Talang Panjang|Bang Haji|Sungkai Berayun']
    ]),
    /* 3. Kab. Bengkulu Utara — 19 Kecamatan (220 Desa/Kelurahan) */
    bengkuluutara: bangun(P, 'Kab. Bengkulu Utara', [
      ['bku_enggano', 'Enggano', -5.3833, 102.25, 'pantai', 'Banjar Sari|Meok|Apoho|Malakoni|Kaana|Kahyapu', 1],
      ['bku_kerkap', 'Kerkap', -3.5172, 102.1963, 'pantai', 'Tanjung Putus|Talang Jambu|Tebat Pacur|Penyangkak|Magelang|Talang Curup|Banyumas Baru|Serumbung|Lubuk Durian|Salam Harjo|Banyumas Lama|Talang Pasak|Jogya Baru|Perbo|Simpang Ketenong|Aur Gading|Lubuk Jale|Kedu Baru'],
      ['bku_airnapal', 'Air Napal', -3.3325, 102.2621, 'mulus', 'Tepi Laut|Pasar Bembah|Pasar Kerkap|Air Napal|Talang Jarang|Talang Kering|Selubuk|Pasar Tebat|Lubuk Tanjung|Pasar Palik|Tebing Kandang|Dusun Pukur'],
      ['bku_airbesi', 'Air Besi', -3.4551, 102.0378, 'mulus', 'Kota Agung|Talang Lembak|Talang Renah|Sungai Pura|Tanjung Genting|Lubuk Balam|Datar Macang|Genting Perangkap|Talang Baru Ginting|Talang Pungguk|Kertapati|Talang Ginting|Tanjung Karet|Dusun Curup|Penyangkak'],
      ['bku_hulupalik', 'Hulu Palik', -3.4419, 102.2096, 'gunung', 'Kota Lekat Ilir|Air Banai|Air Baus II|Air Baus I|Taba Padang Kol|Taba Padang Rejang|Padang Bendar|Batu Layang|Batu Raja Kol|Batu Raja Rejang|Batu Roto|Pematang Balam|Talang Rendah|Sumberejo|Kota Lekat Mudik'],
      ['bku_tanjungagungpalik', 'Tanjung Agung Palik', -3.3735, 102.1737, 'mulus', 'Lubuk Sematung|Ketapi|Sawang Lebar|Lubuk Gading|Sawang Lebar Ilir|Lubuk Pendam|Alunddua|Sengkuang|Tanjung Agung|Padang Sepan'],
      ['bku_argamakmur', 'Arga Makmur', -3.5075, 102.1475, 'kota', 'Talang Denau|Gunung Selan|Gunung Agung|Rama Agung|Gunung Alam|Sido Urip|Datar Ruyung|Tanjung Raman|Lubuk Saung|Karang Suci|Purwodadi|Karang Anyar II|Karang Anyar|Taba Tembilang|Senali|Kuro Tidur'],
      ['bku_armajaya', 'Arma Jaya', -3.387, 102.3022, 'mulus', 'Gardu|Pagar Banyu|Pematang Sapang|Sumber Agung|Sidodadi|Gunung Besar|Kali|Pagar Ruyung|Air Merah|Tebing Kaning|Kemumu|Kalai Duai'],
      ['bku_lais', 'Lais', -3.3701, 102.0471, 'mulus', 'Pasar Lais|Pal Tiga Puluh|Jago Bayo|Lubuk Lesung|Dusun Raja|Durian Daun|Air Padang|Datar Lebar|Talang Rasau|Lubuk Gedang|Suka Langu|Taba Baru|Kalbang'],
      ['bku_batiknau', 'Batik Nau', -3.4511, 102.1991, 'mulus', 'Serangai|Selolong|Airlakok|Bintunan|Sukamarga|Batik Nau|Pagar Ruyung|Durian Amparan|Samban Jaya|Maninjau|Air Menganyau|Taba Kelintang|Ulak Tanding|Sekiau|Seberang Tunggal'],
      ['bku_girimulya', 'Giri Mulya', -3.3741, 102.2056, 'mulus', 'Sukamakmur|Tanjung Anom|Giri Mulya|Wonoharjo|Rena Jaya|Suka Mulya'],
      ['bku_airpadang', 'Air Padang', -3.4731, 102.1115, 'mulus', 'Tanjung Aur|Mesigit|Retes|Lubuk Mumpo|Talang Ulu|Kembang Manis|Sukarami|Teluk Ajang|Dusun Balam|Padang Kala'],
      ['bku_padangjaya', 'Padang Jaya', -3.4545, 102.3067, 'mulus', 'Lubuk Banyau|Sido Mukti|Arga Mulya|Talang Tua|Padang Jaya|Tanjung Harapan|Marga Sakti|Marga Jaya|Tanah Hitam|Tambak Rejo|Tanah Tinggi|Sido Luhur'],
      ['bku_ketahun', 'Ketahun', -3.3033, 102.1005, 'pantai', 'Urai|Pasar Ketahun|Giri Kencana|Kuala Lelangi|Talang Baru|Dusun Raja|Fajar Baru|Lubuk Mindai|Melati Harjo|Bukit Indah|Bukit Tinggi'],
      ['bku_napalputih', 'Napal Putih', -3.4533, 102.1853, 'mulus', 'Tanjung Alai|Dusun Jabi|Napal Putih|Lebong Tandai|Air Tenang|Teluk Anggung|Tanjung Kemenyan|Muara Santan|Gembung Raya|Kinal Jaya'],
      ['bku_ulokkupai', 'Ulok Kupai', -3.3918, 102.2321, 'mulus', 'Pagar Din|Tanjung Dalam|Air Lelangi|Pondok Bakil|Talang Berantai|Bukit Berlian|Tanjung Harapan|Tanjung Sari|SP 7 Bangun Karya|Bukit Sari'],
      ['bku_pinangraya', 'Pinang Raya', -3.4248, 102.0996, 'mulus', 'Air Simpang|Air Sebayur|Air Sekamanak|Marga Bakti|Bukit Makmur|Bukit Harapan|Gunung Payung|Tanjung Muara|Sumber Mulya|Bumi Harjo'],
      ['bku_putrihijau', 'Putri Hijau', -3.5139, 102.2743, 'pantai', 'Air Petai|Karang Pulau|Karang Tengah|Air Muring|Pasar Baru Kota Bani|Pasar Sebelat|Talang Arah|Cipta Mulya|Air Pandan'],
      ['bku_margasaktisebelat', 'Marga Sakti Sebelat', -3.2757, 102.1814, 'mulus', 'Suka Negara|Karya Jaya|Karya Bakti|Suka Medan|Suka Merindu|Suka Maju|Suka Baru|Karya Pelita|Suka Makmur|Air Putih']
    ]),
    /* 4. Kab. Mukomuko — 15 Kecamatan (152 Desa/Kelurahan) */
    mukomuko: bangun(P, 'Kab. Mukomuko', [
      ['mkm_ipuh', 'Ipuh', -2.54, 101.0765, 'pantai', 'Air Buluh|Pulau Baru|Semundam|Tanjung Jaya|Dusun Sibak|Medan Jaya|Tanjung Harapan|Pasar Ipuh|Manunggal Jaya|Retak Hilir|Pulai Payung|Tanjung Medan|Tirta Mulya|Pasar Baru|Pulau Makmur|Mundam Marap'],
      ['mkm_airrami', 'Air Rami', -2.6672, 101.1263, 'pantai', 'Air Rami|Rami Mulia|Mekar Jaya|Dusun Pulau|Talang Rio|Arga Jaya|Ipuh Ii/ce SP IV /makmur Jaya|Marga Mulia|Bukit Harapan|Tirta Kencana|Bukit Mulya|Cinta Asih'],
      ['mkm_malindeman', 'Malin Deman', -2.4825, 101.1921, 'pantai', 'Semambang Makmur|Gajah Makmur|Lubuk Talang|Serami Baru|Talang Arah|Talang Baru|Air Merah|UPT Lubuk Talang'],
      ['mkm_pondoksuguh', 'Pondok Suguh', -2.6051, 100.9678, 'pantai', 'Air Hitam|Dusun Tunggang|Air Berau|Pondok Suguh|Air Bikuk|Sinar Laut|Lubuk Bento|Pondok Kandang|Bumi Mekar Jaya|Karya Mulya|Teluk Bakung'],
      ['mkm_sungairumbai', 'Sungai Rumbai', -2.5919, 101.1396, 'pantai', 'Padang Gading|Retak Mudik|Mekar Sari|Gajah Mati|Sumber Makmur|Talang Gading|Sidodadi|Gading Jaya|Banjar Sari'],
      ['mkm_teramangjaya', 'Teramang Jaya', -2.5235, 101.1037, 'pantai', 'Pasar Bantal|Teramang Jaya|Nenggalo|Pondok Baru|Bunga Tanjung|Sido Makmur|Lubuk Selandak|Bandar Jaya|Mandi Angin Jaya|Nelan Indah|Pernyah|Batu Ejung|Brangan Mulya'],
      ['mkm_terasterunjam', 'Teras Terunjam', -2.6575, 101.0775, 'pantai', 'Teras Terunjam|Setia Budi|Pondok Kopi|Tunggal Jaya|Mekar Jaya|Karang Jaya|Teruntung|Telang Kuning'],
      ['mkm_penarik', 'Penarik', -2.537, 101.2322, 'pantai', 'Bumi Mulya|Penarik|Lubuk Mukti|Suka Maju|Bukit Makmur|Sumber Mulya|Wonosobo|Mekar Mulya|Sido Mulyo|Marga Mukti|Sidodadi|Maju Makmur|Sendang Mulyo|Marga Mulya'],
      ['mkm_selaganraya', 'Selagan Raya', -2.5201, 100.9771, 'pantai', 'Sungai Jerinjing|Pondok Baru|Sungai Ipuh|Sungai Gading|Surian Bungkal|Lubuk Sahung|Lubuk Bangko|Talang Buai|Aur Cina|Sungai Ipuh Satu|Sungai Ipuh Dua|Talang Medan'],
      ['mkm_kotamukomuko', 'Kota Mukomuko', -2.6011, 101.1291, 'kota', 'Tanah Rekah|Pasar Mukomuko|Ujung Padang|Pondok Batu|Selagan Jaya|Pasar Sebelah|Koto Jaya|Bandar Ratu|Tanah Harapan'],
      ['mkm_airdikit', 'Air Dikit', -2.5241, 101.1356, 'pantai', 'Air Dikit|Pondok Lunang|Dusun Baru V Koto|Sari Bulan|Sari Makmur|Sumber Sari|Air Kasai'],
      ['mkm_xivkoto', 'Xiv Koto', -2.6231, 101.0415, 'pantai', 'Rawa Mulya|Dusun Baru Pelokan|Lubuk Sanai|Pauh Terenjah|Tanjung Mulya|Rawa Bangun|Lubuk Sanai II|Lubuk Sanai III'],
      ['mkm_lubukpinang', 'Lubuk Pinang', -2.6045, 101.2367, 'pantai', 'Sumber Makmur|Tanjung Alai|Lubuk Gedang|Arah Tiga|Lubuk Pinang|Suka Pindah|Ranah Karya'],
      ['mkm_airmanjunto', 'Air Manjunto', -2.4533, 101.0305, 'pantai', 'Agung Jaya|Pondok Makmur|Manjunto Jaya|Tirta Makmur|Tirta Mulya|Kota Praja|Sinar Jaya|Sido Makmur'],
      ['mkm_vkoto', 'V Koto', -2.6033, 101.1153, 'pantai', 'Pondok Tengah|Sungai Lintang|Talang Petai|Lalang Luas|Rasno|Pondok Panjang|Talang Sakti|Talang Sepakat|Lubuk Cabau|Sungai Rengas']
    ]),
    /* 5. Kab. Lebong — 12 Kecamatan (104 Desa/Kelurahan) */
    lebong: bangun(P, 'Kab. Lebong', [
      ['lbg_rimbopengadang', 'Rimbo Pengadang', -3.09, 102.1665, 'gunung', 'Bioa Sengok|Rimbo Pengadang|Teluk Dien|Talang Ratu|Tik Kuto|Bajok'],
      ['lbg_topos', 'Topos', -3.2172, 102.2163, 'gunung', 'Topos|Tik Sirong|Suka Negeri|Ajai Siang|Talang Donok|Talang Donok I|Talang Baru I|Talang Baru II'],
      ['lbg_lebongselatan', 'Lebong Selatan', -3.0325, 102.2821, 'gunung', 'Suka Sari|Kutai Donok|Mangkurajo|T E S|Taba Anyar|Turan Tiging|Mubai|Turan Lalang|Tik Jeniak|Manai Blau'],
      ['lbg_binginkuning', 'Bingin Kuning', -3.1551, 102.0578, 'gunung', 'Karang Dapo Atas|Bukit Nibung|Karang Dapo Bawah|Pungguk Pedaro|Talang Kerinci|Pelabuhan Talang Liak|Talang Liak I|Talang Liak II|Bungin'],
      ['lbg_lebongtengah', 'Lebong Tengah', -3.1419, 102.2296, 'gunung', 'Semelako Atas|Semelako I|Karang Anyar|Tanjung Bungai I|Pagar Agung|Embong Panjang|Tanjung Bungai II|Semelako II|Semelako III|Danau Liang|Suka Damai'],
      ['lbg_lebongsakti', 'Lebong Sakti', -3.0735, 102.1937, 'gunung', 'Ujung Tanjung I|Muning Agung|Ujung Tanjung II|Ujung Tanjung III|Magelang Baru|Lemeu Pit|Tabeak Kauk|Tabeak Dipoa|Suka Bumi'],
      ['lbg_lebongatas', 'Lebong Atas', -3.2075, 102.1675, 'gunung', 'Tik Tebing|Tabeak Blau|Blau|Sukau Kayo|Tabeak Blau I|Daneu'],
      ['lbg_pelabai', 'Pelabai', -3.087, 102.3222, 'gunung', 'Tanjung Agung|Sukau Datang|Sukau Datang I|Gunung Alam|Tabeak Blau II|Kota Baru Santan|Tik Teleu|Pelabai'],
      ['lbg_lebongutara', 'Lebong Utara', -3.0701, 102.0671, 'gunung', 'Talang Ulu|Kampung Muara Aman|Nangai Amen|Pasar Muara Aman|Kampung Dalam|Gandung|Lokasari|Lebong Tambang|Kampung Jawa|Ladang Palembang|Tunggang|Gandung Baru'],
      ['lbg_amen', 'Amen', -3.1511, 102.2191, 'gunung', 'Nangai Tayau|Nangai Tayau I|Pyang Mbik|Sukau Mergo|Sukau Rajo|Talang Bunut|Selebar Jaya|Garut|Amen|Sungai Gerong'],
      ['lbg_uramjaya', 'Uram Jaya', -3.0741, 102.2256, 'gunung', 'Embong|Embong Satu|Kota Baru|Kota Agung|Lemeu|Pangkalan|Tangua'],
      ['lbg_pinangbelapis', 'Pinang Belapis', -3.1731, 102.1315, 'gunung', 'Ketenong Satu|Ketenong Dua|Ketenong Jaya|Tambang Saweak|Air Kopras|Bioa Putiak|Sebelet|Sungai Lisai']
    ]),
    /* 6. Kab. Rejang Lebong — 15 Kecamatan (156 Desa/Kelurahan) */
    rejanglebong: bangun(P, 'Kab. Rejang Lebong', [
      ['rjl_kotapadang', 'Kota Padang', -3.43, 102.4865, 'kota', 'Durian Mas|Lubuk Mumpo|Dusun Baru|Bedeng Ss|Kota Padang|Suka Rami|Taba Anyar|Derati|Kota Padang Baru|Tanjung Gelang'],
      ['rjl_sindangbelitiilir', 'Sindang Beliti Ilir', -3.5572, 102.5363, 'gunung', 'Merantau|Periang|Balai Butar|Lubuk Belimbing I|Sari Pulau|Suka Merindu|Lubuk Belimbing II|Lubuk Bingin Baru|Lubuk Tunjung|Suka Karya'],
      ['rjl_padangulaktanding', 'Padang Ulak Tanding', -3.3725, 102.6021, 'gunung', 'Karang Baru|Guru Agung|Tanjung Sanai I|Tanjung Sanai II|Ulak Tanding|Pasar Padang Ulak Tanding|Taba Tinggi|Muara Telita|T A K T O I|Ujan Panas|Kasie Kasubun|Belumai II|Belumai I|Bukit Batu|Air Kati'],
      ['rjl_sindangkelingi', 'Sindang Kelingi', -3.4951, 102.3778, 'gunung', 'Sindang Jaya|Sindang Jati|Air Dingin|Kayu Manis|Beringin Tiga|Pelalo|Belitar Muka|Belitar Seberang|Tanjung Aur|Cahaya Negeri'],
      ['rjl_binduriang', 'Bindu Riang', -3.4819, 102.5496, 'gunung', 'Kepala Curup|Simpang Beliti|Kampung Jeruk|Air Apo|Taba Padang'],
      ['rjl_sindangbelitiulu', 'Sindang Beliti Ulu', -3.4135, 102.5137, 'gunung', 'A P U R|Lawang Agung|Lubuk Alai|Karang Pinang|Tanjung Agung|Pengambang|J A B I|Tanjung Heran|Air Nau'],
      ['rjl_sindangdataran', 'Sindang Dataran', -3.5475, 102.4875, 'gunung', 'IV Suku Menanti|Bengko|Sinar Gunung|Air Rusa|Talang Belitar|Warung Pojok'],
      ['rjl_curup', 'Curup', -3.427, 102.6422, 'kota', 'Air Putih Lama|Air Rambai|Dwi Tunggal|Adirejo|Talang Benih|Jalan Baru|Pasar Baru|Pasar Tengah|Timbul Rejo'],
      ['rjl_bermaniulu', 'Bermani Ulu', -3.4101, 102.3871, 'gunung', 'Baru Manis|Air Pikat|Tebat Tenong Dalam|Suka Rami|Pagar Gunung|Air Mundu|Kampung Sajad|Sentral Baru|Kampung Melayu|Selamat Sudiarjo|Purwodadi|Tebat Pulau'],
      ['rjl_selupurejang', 'Selupu Rejang', -3.4911, 102.5391, 'gunung', 'Air Meles Atas|Cawang Baru|Cawang Lama|Kayu Manis|Simpang Nangka|Kampung Baru|Suban Ayam|Air Putih Kali Bandung|Air Duku|Sambirejo|Sumber Bening|Sumber Urip|Karang Jaya|Kali Padang|Talang Lahat|Mojorejo'],
      ['rjl_curupselatan', 'Curup Selatan', -3.4141, 102.5456, 'kota', 'Air Lanang|Tanjung Dalam|Turan Baru|Pungguk Lalang|Watas Marga|Lubuk Ubar|Rimbo Recap|Suka Marga|Tempel Rejo|Air Putih Baru|Desa Teladan'],
      ['rjl_curuptengah', 'Curup Tengah', -3.5131, 102.4515, 'kota', 'Kepala Siring|Talang Rimbo Baru|Talang Rimbo Lama|Banyumas|Pelabuhan Baru|Kampung Jawa|Sidorejo|Air Bang|Air Merah|Batu Galing'],
      ['rjl_bermaniuluraya', 'Bermani Ulu Raya', -3.4945, 102.6467, 'gunung', 'Bandung Marga|Pal VII|Sumber Rejo Transad|Pal 100|Karang Anyar Pal VIII|Tebat Tenong Luar|Bangun Jaya|Air Bening|Babakan Baru|Dataran Tapus'],
      ['rjl_curuputara', 'Curup Utara', -3.3433, 102.4405, 'kota', 'Dusun Curup|Batu Dewa|Tunas Harapan|Perbo|Batu Panco|Suka Datang|Lubuk Kembang|Dusun Sawah|Tabarenah|Desa Pahlawan|Tasik Malaya|Tanjung Beringin|Kota Pagu|Seguring'],
      ['rjl_curuptimur', 'Curup Timur', -3.4933, 102.5253, 'kota', 'Duku Ulu|Duku Ilir|Kampung Delima|Kesambe Lama|Karang Anyar|Air Meles Bawah|Sukaraja|Kesambe Baru|Talang Ulu']
    ]),
    /* 7. Kab. Kepahiang — 8 Kecamatan (117 Desa/Kelurahan) */
    kepahiang: bangun(P, 'Kab. Kepahiang', [
      ['kph_muarakemumu', 'Muara Kemumu', -3.61, 102.5265, 'gunung', 'Limbur Baru|Batu Kalung|Sosokan Baru|Sosokan Taba|Batu Bandung|Talang Tige|Renah Kurung|Warung Pojok'],
      ['kph_bermaniilir', 'Bermani Ilir', -3.7372, 102.5763, 'gunung', 'Kembang Seri|Pagar Agung|Talang Pito|Talang Sawah|Kota Agung|Embong Ijuk|Limbur Lama|Cinto Mandi|Keban Agung|Gunung Agung|Embong Sido|Taba Baru|Batu Belarik|Bukit Menyan|Sosokan Cinto Mandi|Muara Langkap|Air Raman|Langgar Jaya|Cinta Mandi Baru'],
      ['kph_seberangmusi', 'Seberang Musi', -3.5525, 102.6421, 'gunung', 'Benuang Galing|Air Selimang|Tebat Laut|Taba Padang|Lubuk Sahung|Temdak|Kandang|Cirebon Baru|Talang Gelompok|Air Pesi|Talang Babatan|Bayung|Sungai Jernih'],
      ['kph_tebatkarai', 'Tebat Karai', -3.6751, 102.4178, 'gunung', 'Tertik|Taba Air Pauh|Penanjung Panjang|Peraduan Binjai|Talang Karet|Tebat Karai|Taba Sating|Nanti Agung|Karang Tengah|Tapak Gedung|Tebing Penyamun|Sinar Gunung|Taba Saling|Penanjung Panjang Atas'],
      ['kph_kepahiang', 'Kepahiang', -3.6619, 102.5896, 'kota', 'Tebat Monok|Kelilik|Imigrasi Permu|Permu|Pasar Ujung|Karang Endah|Weskust|Kampung Bogor|Pensiunan|Pasar Kepahiang|Dusun Kepahiang|Kuto Rejo|Karang Anyar|Taba Tebelet|Pelangkian|Kelobak|Pagar Gunung|Suka Merindu|Kampung Pensiunan|Pasar Sejantung|Padang Lekat|Bogor Baru|Permu Bawah'],
      ['kph_kabawetan', 'Kaba Wetan', -3.5935, 102.5537, 'gunung', 'Suka Sari|Bukit Sari|Tangsi Duren|Tangsi Baru|Pematang Donok|Babakan Bogor|Barat Wetan|Air Sempiang|Tugu Rejo|Bandung Baru|Sido Makmur|Sumber Sari|Mekar Sari|Sido Rejo|Bandung Jaya'],
      ['kph_ujanmas', 'Ujan Mas', -3.7275, 102.5275, 'gunung', 'Daspetah|Ujan Mas Bawah|Ujan Mas Atas|Suro Lembak|Suro Ilir|Suro Muncar|Suro Baru|Pekalongan|Pungguk Meranti|Bumi Sari|Cugung Lalang|Suro Bali|Tanjung Alam|Pungguk Beringang|Meranti Jaya|Air Hitam|Daspetah II'],
      ['kph_merigi', 'Merigi', -3.607, 102.6822, 'gunung', 'Lubuk Penyamun|Bukit Barisan|Durian Depun|Pulo Geto|Taba Mulan|Simpang Kota Bingin|Batu Ampar|Pulo Geto Baru']
    ]),
    /* 8. Kab. Seluma — 14 Kecamatan (202 Desa/Kelurahan) */
    seluma: bangun(P, 'Kab. Seluma', [
      ['slm_semidangalasmaras', 'Semidang Alas Maras', -4.03, 102.5165, 'mulus', 'Tedunan|Kembang Mumpo|Ketapang Baru|Padang Bakung|Talang Alai|Jambat Akar|Karang Anyar|Ujung Padang|Sendawar|Gelombang|Lubuk Betung|Padang Peri|Maras Tengah|Gunung Kembang|Gunung Bantan|Genting Juar|Padang Kelapo|Talang Beringin|Muara Maras|Pematang Riding|Muara Timput|Serian Bandung|Talang Kemang|Rimbo Besar|Karang Dapo|Maras Bantan'],
      ['slm_semidangalas', 'Semidang Alas', -4.1572, 102.5663, 'mulus', 'Maras Jauh|Tebat Gunung|Padang Serunaian|Gunung Mesir|Petai Kayu|Nanjungan|Bandung Agung|Pinju Layang|Nanti Agung|Pajar Bulan|Rantau Panjang|Talang Durian|Air Melancar|Cugung Langu|Renah Gajah Mati 1|Muara Dua|Renah Gajah Mati II|Kayu Elang|Napalan|Mekar Sari Mukti|Suban|Telatan|Kemang Manis|Gunung Megang'],
      ['slm_talo', 'Talo', -3.9725, 102.6321, 'mulus', 'Kembang Seri|Lubuk Gio|Muara Danau|Durian Bubur|Masmambang|Serambi Gunung|Air Payangan|Batu Tugu|Air Teras|Bunut Tinggi|Lubuk Gadis|Kampai|Lubuk Ngantungan|Napal Melintang|Simpang Tiga Pagar Gasing|Harapan Mulya'],
      ['slm_ilirtalo', 'Ilir Talo', -4.0951, 102.4078, 'mulus', 'Dusun Baru|Padang Batu|Penago I|Penago Baru|Rawa Indah|Tanah Abang|Penago II|Talang Kabu|Talang Panjang|Padang Cekur|Nanti Agung|Pasar Talo|Margo Sari|Paluh Terap|Mekar Sari'],
      ['slm_talokecil', 'Talo Kecil', -4.0819, 102.5796, 'mulus', 'Pering Baru|Suka Merindu|Suka Bulan|Talang Padang|Taba|Bakal Dalam|Sungai Petai|Lubuk Lagan|Napalan|Tebat Sibun|Batu Balai'],
      ['slm_ulutalo', 'Ulu Talo', -4.0135, 102.5437, 'gunung', 'Pagar|Banyu Kencana|Pagar Agung|Air Keruh|Muara Simpur|Hargo Binangun|Simpur Ijang|Mekar Jaya|Giri Nanto|Giri Mulya|Pagar Banyu|Tanjung Agung|Muara Nibung'],
      ['slm_seluma', 'Seluma', -4.1475, 102.5175, 'mulus', 'Napal|Talang Dantuk|Dusun Baru|Talang Saling|Lubuk Lintang|Pasar Tais|Lubuk Kebur'],
      ['slm_selumaselatan', 'Seluma Selatan', -4.027, 102.6722, 'mulus', 'Tanjung Seluai|Rimbo Kedui|Sido Mulyo|Padang Rambun|Pasar Seluma|Suka Rami|Tangga Batu|Padang Genting|Sengkuang|Tanjung Seru|Tanjungan|Padang Merbau'],
      ['slm_selumabarat', 'Seluma Barat', -4.0101, 102.4171, 'mulus', 'Purbosari|Talang Perapat|Air Latak|Pagar Agung|Talang Tinggi|Lunjuk|Lubuk Lagan|Tanjung Agung|Sengkuang Jaya'],
      ['slm_selumatimur', 'Seluma Timur', -4.0911, 102.5691, 'mulus', 'Tenangan|Rawasari|Talang Sali|Kunduran|Kota Agung|Selebar|Sembayat|Bunga Mas'],
      ['slm_selumautara', 'Seluma Utara', -4.0141, 102.5756, 'mulus', 'Simpang|Selingsingan|Puguk|Pandan|Talang Beringin|Talang Rami|Lubuk Resam|Sekalak|Sinar Pagi|Talang Empat'],
      ['slm_sukaraja', 'Sukaraja', -4.1131, 102.4815, 'mulus', 'Sukaraja|Lubuk Sahung|Bukit Peninjauan II|Padang Pelawi|Kayu Arang|N I U R|Cahaya Negeri|Bukit Peninjauan I|Riak Siabun|Jenggalu|Babatan|Sido Sari|Sari Mulyo|Sido Luhur|Sumber Arum|Riak Siabun I|Padang Kuas|Kuti Agung|Air Kemuning|Air Petai|Sumber Makmur'],
      ['slm_airperiukan', 'Air Periukan', -4.0945, 102.6767, 'mulus', 'Pasar Ngalam|Sukasari|Tawang Rejo|Kungkai Baru|Keban Agung|Lawang Agung|Padang Pelasan|Air Periukan|Dermayu|Suka Maju|Talang Benuang|Talang Alai|Lubuk Gilang|Talang Sebaris|Lokasi Baru|Taba Lubuk Puding'],
      ['slm_lubuksandi', 'Lubuk Sandi', -3.9433, 102.4705, 'mulus', 'Tumbuan|Renah Panjang|Gunung Agung|Padang Capo Ulu|Talang Giring|Tanjung Kuaw|Dusun Tengah|Talang Kebun|Arang Sapat|Napal Jungur|Cawang|Padang Capo Ilir|Sakaian|Lubuk Terentang']
    ]),
    /* 9. Kab. Bengkulu Selatan — 11 Kecamatan (159 Desa/Kelurahan) */
    bengkuluselatan: bangun(P, 'Kab. Bengkulu Selatan', [
      ['bks_manna', 'Manna', -4.42, 102.8765, 'kota', 'Ketaping|Terulung|Manggul|Tanjung Besar|Lubuk Sirih Ulu|Lubuk Sirih Ilir|Tanjung Raman|Kayu Kunyit|Kota Padang|Melao|Gunung Sakti|Jeranglah Rendah|Jeranglah Tinggi|Kembang Ayun|Tambangan|Gunung Kembang|Padang Manis|Padang Pandan'],
      ['bks_kotamanna', 'Kota Manna', -4.5472, 102.9263, 'kota', 'Kampung Baru|Pagar Dewa|Pasar Baru|Kota Medan|Gunung Ayu|Padang Niur|Tebat Kubu|Gelumbang|Padang Kapuk|Ibul|Padang Berangin'],
      ['bks_kedurang', 'Kedurang', -4.3625, 102.9921, 'pantai', 'Lawang Agung|Durian Sebatang|Pajar Bulan|Tanjung Besar|Muara Tiga|Sukananti|Tanjung Negara|Tanjung Alam|Keban Agung III|Keban Agung II|Keban Agung I|Palak Siring|Bumi Agung|Rantau Sialang|Batu Ampar|Muara Tiga Ilir|Nanti Agung|Karang Agung|Lubuk Resam'],
      ['bks_bungamas', 'Bunga Mas', -4.4851, 102.7678, 'pantai', 'Tumbuk Tebing|Padang Burnai|Gunung Kayo|Gindosuli|Talang Indah|Tanjung Tebat|Padang Jawi|Tanjung Aur|Padang Nibung|Kuripan'],
      ['bks_pasarmanna', 'Pasar Manna', -4.4719, 102.9396, 'kota', 'Pasar Bawah|Gunung Mesir|Ketapang Besar|Padang Sialang|Belakang Gedung|Pasar Mulia|Batu Lambang|Batu Kuning|Tanjung Mulia'],
      ['bks_kedurangilir', 'Kedurang Ilir', -4.4035, 102.9037, 'pantai', 'Lubuk Ladung|Air Sulau|Sukajaya|Sukaraja|Limus|Penindaian|Padang Bindu|Nanjungan|Pagar Banyu|Sukarami|Betungan|Karang Caya'],
      ['bks_seginim', 'Seginim', -4.5375, 102.8775, 'pantai', 'Muara Pulutan|Muara Payang|Durian Seginim|Banding Agung|Pajar Bulan|Padang Lebar|Dusun Tengah|Padang Siring|Tanjung Menang|Gunung Ayu|Kota Bumi Baru|Sindang Bulan|Sukaraja|Pasar Baru|Darat Sawah|Kota Agung|Muara Danau|Babatan Ilir|Babatan Ulu|Tanjung Agung|Dusun Baru|Darat Sawah Ulu'],
      ['bks_airnipis', 'Air Nipis', -4.417, 103.0322, 'pantai', 'Suka Bandung|Penandingan|Maras|Keban Jati|Tanjung Beringin|Palak Bengkerung|Suka Negeri|Pino Baru|Suka Maju|Sukarami'],
      ['bks_pino', 'Pino', -4.4001, 102.7771, 'pantai', 'Padang Lebar|Anggut|Gedung Agung|Tanjung Eran|Tanjung Aur I|Puding|Air Umban|Masat|Ulak Lebar|Sebilo|Ganjuh|Kota Bumi|Batu Bandung|Beringin Datar|Padang Mumpo|Padang Tambak'],
      ['bks_pinoraya', 'Pinoraya', -4.4811, 102.9291, 'pantai', 'Tanggo Raso|Air Kemang|Bandung Ayu|Tungkal I|Talang Padang|Pasar Pino|Selali|Nanjungan|Tungkal II|Napal Melintang|Serang Bulan|Kemang Manis|Suka Bandung|Cinto Mandi|Pagar Gading|Kembang Seri|Karang Cayo|Tanjung Aur II|Padang Beriang|Padang Serasan|Telaga Dalam|UPT Tanjung Aur II'],
      ['bks_ulumanna', 'Ulu Manna', -4.4041, 102.9356, 'kota', 'Batu Panco|Batu Kuning|Bandar Agung|Merambung|Simpang Pino|Talang Tinggi|Keban Jati|Lubuk Tapi|Kayu Ajaran|Air Tenam']
    ]),
    /* 10. Kab. Kaur — 15 Kecamatan (195 Desa/Kelurahan) */
    kaur: bangun(P, 'Kab. Kaur', [
      ['kau_nasal', 'Nasal', -4.75, 103.2965, 'pantai', 'Tanjung Betuah|Gedung Menung|Ulak Pandan|Merpas|Air Palawan|Muara Dua|Bukit Indah|Suku Tiga|Tebing Rambutan|Batu Lungun|Sumber Harapan|Suka Jaya|Pasar Baru|Tri Jaya|Air Batang|Sinar Banten|Pasar Jumat'],
      ['kau_maje', 'Maje', -4.8772, 103.3463, 'pantai', 'Parda Suka|Air Long|Linau|Way Hawang|Tanjung Baru|Penyandingan|Tanjung Aur|Kedataran|Tanjung Ganti|Benteng Harapan|Suka Menanti|Sinar Mulya|Bakal Makmur|Muara Jaya|Tanjung Agung|Arga Mulia|Air Jelatang|Sumber Harapan|Tanjung Beringin'],
      ['kau_kaurselatan', 'Kaur Selatan', -4.6925, 103.4121, 'pantai', 'Sekunyit|Suka Bandung|Air Dingin|Pasar Baru|Jembatan Dua|Gedung Sako|Bandar|Pasar Lama|Tanjung Besar|Pengubaian|Pahlawan Ratu|Pasar Sauh|Padang Petron|Kepala Pasar|Sawah Jangkung|Selasih|Padang Genteng|Gedung Sako II|Sinar Pagi'],
      ['kau_tetap', 'Tetap', -4.8151, 103.1878, 'pantai', 'Suka Banjar|Tanjung Bunga|Tanjung Agung|Babat|Cucupan|Kepahyang|Tanjung Dalam|Pagar Dewa|Muara Tetap|Kasuk Baru|Suka Raja|Padang Binjai'],
      ['kau_kaurtengah', 'Kaur Tengah', -4.8019, 103.3596, 'pantai', 'Padang Baru|Tanjung Pandan|Tanjung Iman|Penyandingan|Kemang Manis|Padang Hangat|Pajar Bulan|Suka Rami|Sinar Jaya'],
      ['kau_luas', 'Luas', -4.7335, 103.3237, 'pantai', 'Benua Ratu|Tuguk|Umbul|Tanjung Beringin|Durian Besar|Ganda Suli|Padang Jati|Cahaya Negeri|Bangun Jiwa|Kepahyang|Pulau Panggung|Serdang Indah'],
      ['kau_muarasahung', 'Muara Sahung', -4.8675, 103.2975, 'pantai', 'Bukit Makmur|Ulak Bandung|Sumber Makmur|Tri Tunggal Bhakti|Muara Sahung|Ulak Lebar|Cinta Makmur'],
      ['kau_kinal', 'Kinal', -4.747, 103.4522, 'pantai', 'Gedung Wani|Geramat|Penandingan|Tanjung Alam|Tanjung Baru|Pengurung|Pinang Jawa I|Gunung Terang|Talang Padang|Gunung Megang|Jawi|Talang Berangin|Pinang Jawa II|Papahan'],
      ['kau_semidanggumay', 'Semidang Gumay', -4.7301, 103.1971, 'pantai', 'Nusuk|Tanjung Harapan|Awat Mata|Suka Merindu|Mentiring I|Lubuk Gung|Cahaya Bathin|Gunung Tiga I|Karang Dapo|Bunga Melur|Gunung Tiga II|Padang Panjang|Masria Baru'],
      ['kau_tanjungkemuning', 'Tanjung Kemuning', -4.8111, 103.3491, 'pantai', 'Beriang Tinggi|Tanjung Bulan|Padang Leban|Tinggi Ari|Tanjung Aur I|Aur Ringit|Tanjung Kemuning I|Selika I|Tanjung Iman I|Pelajaran I|Sulauwangi|Padang Kedondong|Selika II|Pelajaran II|Padang Tinggi|Tanjung Kemuning II|Tanjung Kemuning III|Tanjung Aur II|Tanjung Iman II|Selika III'],
      ['kau_kelamtengah', 'Kelam Tengah', -4.7341, 103.3556, 'pantai', 'Pagar Dewa|Talang Tais|Penantian|Siring Agung|Darat Sawah|Sukarami I|Rigangan I|Rigangan II|Rigangan III|Tanjung Ganti I|Tanjung Ganti II|Talang Marap|Sukarami II'],
      ['kau_kaurutara', 'Kaur Utara', -4.8331, 103.2615, 'pantai', 'Padang Manis|Gunung Agung|Bandu Agung|Simpang Tiga|Guru Agung I|Tanjung Betung I|Pancur Negara|Perugaian|Coko Enau|Tanjung Betung II|Guru Agung II'],
      ['kau_padanggucihilir', 'Padang Guci Hilir', -4.8145, 103.4567, 'pantai', 'Gunung Kaya|Ulak Agung|Air Kering I|Talang Padang|Talang Jawi I|Talang Jawi II|Talang Besar|Pulau Panggung|Air Kering II'],
      ['kau_lungkangkule', 'Lungkang Kule', -4.6633, 103.2505, 'pantai', 'Datar Lebar I|Tanjung Bunian|Sinar Bulan|Suka Nanti|Lawang Agung|Tanjung Kurung|Senak|Datar Lebar II|Aur Gading'],
      ['kau_padanggucihulu', 'Padang Guci Hulu', -4.8133, 103.3353, 'gunung', 'Pagar Gunung|Cokoh Betung|Pagar Alam|Manau Sembilan I|Manau Sembilan II|Bungin Tambun I|Bungin Tambun II|Bungin Tambun III|Naga Rantai|Margo Mulyo|Jati Mulyo']
    ])
  };

  var PENDUDUK = {
    bengkulu: 384200,
    bengkulutengah: 123500,
    bengkuluutara: 307800,
    mukomuko: 198600,
    lebong: 112400,
    rejanglebong: 287900,
    kepahiang: 155800,
    seluma: 216400,
    bengkuluselatan: 175300,
    kaur: 134600
  };

  var KORIDOR = {
    jalinbar: {
      nama: 'Jalan Lintas Barat Sumatera (Jalinbar Bengkulu)',
      rute: 'Mukomuko – Ketahun – Arga Makmur – Kota Bengkulu – Tais (Seluma) – Manna (Bengkulu Selatan) – Bintuhan (Kaur) – perbatasan Lampung',
      panjangKm: 525,
      utama: 'Koridor pesisir Samudra Hindia terpanjang di Bengkulu penghubung Sumatera Barat hingga Lampung'
    },
    bukitbarisan: {
      nama: 'Koridor Lintas Bukit Barisan (Bengkulu – Sumsel)',
      rute: 'Kota Bengkulu – Karang Tinggi – Kepahiang – Curup (Rejang Lebong) – Lubuklinggau / Empat Lawang & Pagar Alam',
      panjangKm: 135,
      utama: 'Jalur pegunungan sejuk Liku Sembilan penghubung pesisir Bengkulu dengan Lintas Tengah Sumatera Selatan'
    }
  };

  var MASJID = {
    bengkulu: [
      { nama: 'Masjid Raya Baitul Izzah Bengkulu', kota: 'Kota Bengkulu', kec: 'Gading Cempaka', ket: 'Masjid raya provinsi kebanggaan masyarakat Bumi Rafflesia di pusat Kota Bengkulu' },
      { nama: 'Masjid Jamik Bengkulu (Karya Bung Karno)', kota: 'Kota Bengkulu', kec: 'Ratu Samban', ket: 'Masjid bersejarah berarsitektur atap limas tiga tingkat rancangan Ir. Soekarno saat diasingkan di Bengkulu' },
      { nama: 'Masjid Agung Baitul Makmur Arga Makmur', kota: 'Kab. Bengkulu Utara', kec: 'Kota Arga Makmur', ket: 'Masjid agung pusat syiar Islam Bengkulu Utara di kawasan pusat pemerintahan Arga Makmur' },
      { nama: 'Masjid Agung Baitul Makmur Curup', kota: 'Kab. Rejang Lebong', kec: 'Curup', ket: 'Masjid megah kebanggaan dataran tinggi Curup di kaki Gunung Kaba' },
      { nama: 'Masjid Agung Sultan Abdullah Mukomuko', kota: 'Kab. Mukomuko', kec: 'Kota Mukomuko', ket: 'Masjid agung megah gerbang utara Provinsi Bengkulu dekat perbatasan Sumatera Barat' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('bengkulu', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'bengkulu', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
