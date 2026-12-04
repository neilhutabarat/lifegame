/* jambi.js — Data wilayah LENGKAP Provinsi Jambi (11 Kab/Kota: 2 Kota, 9 Kabupaten · 144 Kecamatan · seluruh Desa/Kelurahan asli + GPS + medan + koridor + masjid ikonik). */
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
  var P = 'Jambi';

  var DATA = {
    /* 1. Kota Jambi (Ibu Kota Provinsi Jambi) — 11 Kecamatan (68 Kelurahan) */
    jambi: bangun(P, 'Kota Jambi', [
      ['jmb_telanaipura', 'Telanaipura', -1.6085, 103.5785, 'kota', 'Buluran Kenali|Pematang Sulur|Penyengat Rendah|Simpang IV Sipin|Sungai Putri|Telanaipura|Teluk Kenali'],
      ['jmb_jambiselatan', 'Jambi Selatan', -1.6285, 103.6285, 'kota', 'Pasir Putih|Pakuan Baru|Tambak Sari|The Hok|Wijaya Pura'],
      ['jmb_jambitimur', 'Jambi Timur', -1.6045, 103.6485, 'kota', 'Budiman|Kasang|Kasang Jaya|Rajawali|Sejinjang|Sulanjana|Talang Banjar|Tanjung Pinang|Tanjung Sari'],
      ['jmb_pasarJambi', 'Pasar Jambi', -1.5885, 103.6145, 'kota', 'Beringin|Orang Kayo Hitam|Pasar Jambi|Sungai Asam'],
      ['jmb_pelayangan', 'Pelayangan', -1.5685, 103.6245, 'kota', 'Arab Melayu|Jelmu|Mudung Laut|Tahtul Yaman|Tanjung Johor|Tengah'],
      ['jmb_danauteluk', 'Danau Teluk', -1.5745, 103.5945, 'mulus', 'Olak Kemang|Pasir Panjang|Tanjung Pasir|Tanjung Raden|Ulu Gedong'],
      ['jmb_kotabaru', 'Kota Baru', -1.6445, 103.5885, 'kota', 'Kenali Asam|Kenali Asam Atas|Kenali Asam Bawah|Paal Lima|Simpang Tiga Sipin|Suka Karya'],
      ['jmb_jelutung', 'Jelutung', -1.6145, 103.6125, 'kota', 'Cempaka Putih|Handil Jaya|Jelutung|Kebun Handil|Lebak Bandung|Payo Lebar|Talang Jauh'],
      ['jmb_alamBarajo', 'Alam Barajo', -1.6385, 103.5545, 'kota', 'Bagan Pete|Beliung|Kenali Besar|Mayang Mangurai|Rawa Sari|Simpang Rimbo|Pinang Merah'],
      ['jmb_danausipin', 'Danau Sipin', -1.6025, 103.5945, 'kota', 'Legok|Murni|Selamat|Solok Sipin|Sungai Putri'],
      ['jmb_paalmerah', 'Paal Merah', -1.6545, 103.6445, 'kota', 'Eka Jaya|Lingkar Selatan|Paal Merah|Payo Selincah|Talang Bakung|Bakung Jaya']
    ]),

    /* 2. Kota Sungai Penuh — 8 Kecamatan (69 Desa/Kelurahan) */
    sungaipenuh: bangun(P, 'Kota Sungai Penuh', [
      ['spn_sungaipenuh', 'Sungai Penuh', -2.0645, 101.3925, 'kota', 'Amar Sakti|Gedang|Pasar Baru|Pasar Sungai Penuh|Pondok Tinggi|Sungai Ning'],
      ['spn_pondoktinggi', 'Pondok Tinggi', -2.0785, 101.3845, 'kota', 'Aur Duri|Karya Bakti|Koto Lebu|Lawang Agung|Permanti|Pondok Agung|Pondok Tinggi|Sungai Jernih'],
      ['spn_sungaibungkal', 'Sungai Bungkal', -2.0545, 101.3745, 'bukit', 'Dusun Baru|Koto Tinggi|Pelayang Raya|Sumur Anyir|Sungai Ning|Talang Lindung'],
      ['spn_pesisirbukit', 'Pesisir Bukit', -2.0385, 101.4045, 'mulus', 'Koto Bento|Koto Dua|Koto Keras|Koto Lolo|Koto Renah|Koto Tengah|Seberang|Sungai Liuk|Sumur Gedang'],
      ['spn_hamparanrawang', 'Hamparan Rawang', -2.0685, 101.4485, 'mulus', 'Cempaka|Dusun Diilir|Kampung Dalam|Kampung Diilir|Koto Beringin|Koto Dian|Koto Teluk|Larang Kemuning|Maliki Air|Paling Serumpun|Simpang Tiga Rawang|Tanjung|Tanjung Muda'],
      ['spn_tanahkampung', 'Tanah Kampung', -2.0945, 101.4385, 'mulus', 'Baru Debai|Koto Baru Tanah Kampung|Koto Dumo|Koto Padang|Koto Panap|Koto Pudung|Koto Tengah|Koto Tuo|Mekar Jaya|Pendung Hiang|Sembilan|Tanjung Bunga|Tanjung Karang'],
      ['spn_kumundebai', 'Kumun Debai', -2.1045, 101.3945, 'bukit', 'Air Teluh|Debai|Kumun Hilir|Kumun Mudik|Muara Jaya|Pinggir Air|Renah Kayu Embun|Sandaran Galeh|Ulu Air'],
      ['spn_kotobaru', 'Koto Baru', -2.0445, 101.4285, 'mulus', 'Dujung Sakti|Kampung Tengah|Koto Baru|Koto Limau Manis|Permai Indah|Srimenanti']
    ]),

    /* 3. Kab. Muaro Jambi (Sengeti) — 11 Kecamatan (155 Desa/Kelurahan) */
    muarojambi: bangun(P, 'Kab. Muaro Jambi', [
      ['mjb_sekernan', 'Sekernan', -1.4645, 103.5245, 'kota', 'Berembang|Bukit Baling|Gerunggung|Kedemangan|Keranggan|Pematang Pulai|Pulau Kayu Aro|Rantau Majo|Sekernan|Sengeti|Suak Putat|Sukajadi|Tanjung Lanjut|Tantan|Tunas Baru|Tunas Mudo'],
      ['mjb_jambiluarkota', 'Jambi Luar Kota', -1.5785, 103.4945, 'kota', 'Danau Sarang Elang|Kedotan|Maro Sebo|Mendalo Darat|Mendalo Indah|Mendalo Laut|Muara Pijoan|Muhajirin|Pematang Gajah|Pematang Jering|Penyengat Olak|Rengas Bandung|Sarang Burung|Sembubuk|Senaung|Simpang Limo|Simpang Sungai Duren|Sungai Bertam|Sungai Duren|Pijoan'],
      ['mjb_marosebo', 'Maro Sebo', -1.4845, 103.6585, 'mulus', 'Bakung|Baru|Danau Kedap|Danau Lamo|Jambi Kecil|Jambi Tulo|Lubuk Raman|Muaro Jambi|Niaso|Setiris|Tanjung Katung|Tebat Patah'],
      ['mjb_kumpeh', 'Kumpeh', -1.4645, 103.9845, 'mulus', 'Betung|Gedong Karya|Jebus|Londerang|Maju Jaya|Mekar Sari|Pematang Raman|Petanang|Puding|Pulau Mentaro|Rantau Panjang|Rondang|Seponjen|Sogo|Sungai Aur|Sungai Bungur|Tanjung'],
      ['mjb_kumpehulu', 'Kumpeh Ulu', -1.5845, 103.7245, 'mulus', 'Arang-Arang|Kasang Kota Karang|Kasang Kumpeh|Kasang Lopak Alai|Kasang Pudak|Kota Karang|Lopak Alai|Muara Kumpeh|Pudak|Pemunduran|Ramin|Sipin Teluk Duren|Solok|Sumber Jaya|Sungai Terap|Tarikan|Teluk Raya|Tanjung'],
      ['mjb_sungaigelam', 'Sungai Gelam', -1.6885, 103.7245, 'mulus', 'Gambut Jaya|Kebon IX|Ladang Panjang|Mekar Jaya|Mingkung Jaya|Parit|Petaling Jaya|Sido Mukti|Sumber Agung|Sungai Gelam|Talang Belido|Talang Kerinci|Tangkit|Tangkit Baru|Trimulya Jaya'],
      ['mjb_mestong', 'Mestong', -1.7685, 103.5445, 'mulus', 'Baru|Ibru|Muaro Sebapo|Naga Sari|Nyogan|Pelempang|Pondok Meja|Sebapo|Suka Damai|Suka Maju|Sungai Landai|Tanjung Pauh KM 32|Tanjung Pauh KM 39|Tanjung Pauh Talang Pelita|Tempino'],
      ['mjb_sungaibahar', 'Sungai Bahar', -1.8745, 103.4045, 'mulus', 'Bakti Mulya|Berkah|Bukit Makmur|Bukit Mas|Marga Manunggal Jaya|Marga Mulya|Mekar Sari Makmur|Panca Bakti|Panca Mulya|Suka Makmur|Tanjung Harapan'],
      ['mjb_baharutara', 'Bahar Utara', -1.8145, 103.4585, 'mulus', 'Bahar Mulya|Bukit Jaya|Bukit Mulya|Markanding|Matra Manunggal|Mulya Jaya|Pinang Tinggi|Sumber Jaya|Sumber Mulya|Sungai Dayo|Talang Bukit|Talang Datar'],
      ['mjb_baharselatan', 'Bahar Selatan', -1.9445, 103.3545, 'mulus', 'Adipura Kencana|Bukit Subur|Mekar Jaya|Tanjung Baru|Tanjung Lebar|Tanjung Mulia|Tanjung Sari|Tri Jaya|Ujung Tanjung|Bukit Harapan'],
      ['mjb_tamanrajo', 'Taman Rajo', -1.4985, 103.8285, 'mulus', 'Dusun Mudo|Kemingking Dalam|Kemingking Luar|Kunangan|Manis Mato|Rukam|Sekumbung|Talang Duku|Tebat Patah|Teluk Jambu']
    ]),

    /* 4. Kab. Batanghari (Muara Bulian) — 8 Kecamatan (124 Desa/Kelurahan) */
    batanghari: bangun(P, 'Kab. Batanghari', [
      ['bth_muarabulian', 'Muara Bulian', -1.7245, 103.2745, 'kota', 'Aro|Bajubang Laut|Kembang Paseban|Malapari|Muara Bulian|Muara Singoan|Napal Sisik|Olak|Pasar Baru|Pelayangan|Rambahan|Rengas Condong|Rantau Puri|Simpang Sungai Rengas|Singkawang|Sridadi|Sungai Baung|Sungai Buluh|Tenam|Teratai'],
      ['bth_pemayung', 'Pemayung', -1.6245, 103.4185, 'mulus', 'Awin|Awin Jaya|Jembatan Mas|Kaumpan|Kuap|Kubukandang|Lubuk Ruso|Lopak Aur|Olak Rambahan|Pulau Betung|Pulau Raman|Selat|Senaning|Serasah|Simpang Kubu Kandang|Teluk|Teluk Ketapang|Tebing Tinggi|Ture'],
      ['bth_bajubang', 'Bajubang', -1.8045, 103.3085, 'mulus', 'Batin|Bungku|Ladang Peris|Mekar Jaya|Mekar Sari Ness|Penerokan|Petajen|Pompa Air|Sungai Gambir|Tanjung'],
      ['bth_muarotembesi', 'Muara Tembesi', -1.7285, 103.1185, 'mulus', 'Ampelu|Ampelu Mudo|Jebak|Kampung Baru|Pasar Muara Tembesi|Pelayangan|Pematang Lima Suku|Rambutan Masam|Rantau Kapas Mudo|Rantau Kapas Tuo|Sukaramai|Sungai Pulai|Tanjung Marwo|Tiduran'],
      ['bth_batinxxiv', 'Batin XXIV', -1.8545, 102.9945, 'mulus', 'Aur Gading|Bulian Baru|Hajran|Jangga Aur|Jangga Baru|Jelutih|Karmeo|Koto Boyo|Mata Gual|Muara Jangga|Olak Besar|Paku Aji|Simpang Aur Gading|Simpang Jelutih|Simpang Karmeo|Terentang Baru|Muara Tembesi'],
      ['bth_maroseboulu', 'Maro Sebo Ulu', -1.6645, 102.9285, 'mulus', 'Batu Sawar|Buluh Kasab|Kampung Baru|Kembang Seri|Kembang Seri Baru|Mekar Jaya|Padang Kelapo|Peninjauan|Rawa Mekar|Rengas IX|Simpang Sungai Rengas|Sungai Lingkar|Sungai Ruan Ilir|Sungai Ruan Ulu|Tebing Tinggi|Teluk Leban'],
      ['bth_maroseboilir', 'Maro Sebo Ilir', -1.6545, 103.2445, 'mulus', 'Bukit Sari|Bulian Jaya|Danau Embat|Karya Mukti|Kehidupan Baru|Terusan|Tidar Kuranji|Rantau Puri'],
      ['bth_mersam', 'Mersam', -1.6585, 103.0085, 'mulus', 'Belanti Jaya|Benteng Rendah|Bukit Harapan|Bukit Kemuning|Kembang Tanjung|Mersam|Pematang Gadung|Rantau Gedang|Sengkati Baru|Sengkati Gedang|Sengkati Kecil|Simpang Rantau Gedang|Sungai Puar|Tapah Sari|Teluk Melintang']
    ]),

    /* 5. Kab. Tanjung Jabung Barat (Kuala Tungkal) — 13 Kecamatan (134 Desa/Kelurahan) */
    tanjabbarat: bangun(P, 'Kab. Tanjung Jabung Barat', [
      ['tjb_tungkalilir', 'Tungkal Ilir', -0.8185, 103.4645, 'kota', 'Kampung Nelayan|Patunas|Sriwijaya|Sungai Nibung|Teluk Sialang|Tungkal II|Tungkal III|Tungkal IV Kota|Tungkal Harapan|Tungkal V'],
      ['tjb_bramitam', 'Bram Itam', -0.8845, 103.3845, 'pesisir', 'Bram Itam Kanan|Bram Itam Kiri|Bram Itam Raya|Jati Emas|Kemuning|Mekar Tanjung|Pantai Gading|Pembengis|Semau|Tanjung Senjulang'],
      ['tjb_seberangkota', 'Seberang Kota', -0.8245, 103.5045, 'pesisir', 'Harapan Jaya|Kuala Baru|Kuala Kahar|Mekar Alam|Muara Seberang|Sungai Dualap|Teluk Pulai Raya|Tungkal V'],
      ['tjb_betara', 'Betara', -1.0445, 103.4285, 'mulus', 'Bunga Tanjung|Lubuk Terentang|Makmur Jaya|Mekar Jaya|Mandala Jaya|Muntialo|Pematang Buluh|Pematang Lumut|Serdang Jaya|Sungai Gebar|Sungai Gebar Barat|Teluk Kulbi'],
      ['tjb_kualabetara', 'Kuala Betara', -0.9445, 103.4885, 'pesisir', 'Betara Kanan|Betara Kiri|Dataran Pinang|Kuala Indah|Suak Labu|Sungai Dungun|Sungai Dualap|Sungai Gebar|Tanjung Pasir|Tanjung Pasir Baru'],
      ['tjb_pengabuan', 'Pengabuan', -0.9245, 103.2445, 'pesisir', 'Karya Maju|Mekar Jati|Parit Bilal|Parit Pudin|Parit Sidang|Pasar Senin|Suak Samin|Sungai Baung|Sungai Jering|Sungai Pampang|Sungai Raya|Sungai Serindit|Teluk Nilau'],
      ['tjb_senyerang', 'Senyerang', -0.9545, 103.1185, 'mulus', 'Kempas Jaya|Lumahan|Margo Rukun|Sungsang|Senyerang|Sungai Kayu Aro|Sungai Kepayang|Sungai Landak|Sungai Rambai|Teluk Ketapang'],
      ['tjb_tungkalulu', 'Tungkal Ulu', -1.1645, 103.0045, 'mulus', 'Badang|Badang Sepakat|Brasau|Gemuruh|Kuala Dasal|Pelabuhan Dagang|Pematang Pauh|Pematang Tembesu|Taman Raja|Tanjung Tayas'],
      ['tjb_merlung', 'Merlung', -1.2645, 103.0345, 'mulus', 'Adi Purwa|Bukit Harapan|Lubuk Terap|Merlung|Merlung Kota|Penyabungan|Pinang Gading|Rantau Badak Lamo|Sungai Rotan|Tanjung Benanak|Tanjung Makmur|Tanjung Paku'],
      ['tjb_muarapapalik', 'Muara Papalik', -1.3545, 103.1845, 'mulus', 'Bukit Indah|Dusun Mudo|Intan Jaya|Kemang Manis|Lubuk Sebontan|Pematang Balam|Rantau Badak|Rantau Badak Lamo|Sungai Muluk|Sungai Papauh'],
      ['tjb_batangasam', 'Batang Asam', -1.0745, 102.9285, 'bukit', 'Kampung Baru|Lubuk Bernai|Lubuk Lawas|Rawa Medang|Sri Agung|Suban|Sungai Badar|Sungai Penoban|Taman Agung|Tanjung Bojo'],
      ['tjb_renahmendaluh', 'Renah Mendaluh', -1.2585, 102.8685, 'bukit', 'Bukit Bakar|Cinta Damai|Lampisi|Lubuk Kambing|Muara Danau|Pulau Pauh|Rantau Benar|Sungai Paur|Sungai Rotan|Tanah Tumbuh'],
      ['tjb_tebingtinggi', 'Tebing Tinggi', -1.1685, 103.1345, 'kota', 'Adi Jaya|Dataran Kempas|Delima|Kelagian|Purwodadi|Suka Damai|Sungai Keruh|Talang Makmur|Tebing Tinggi|Teluk Pengkah']
    ]),

    /* 6. Kab. Tanjung Jabung Timur (Muara Sabak) — 11 Kecamatan (93 Desa/Kelurahan) */
    tanjabtimur: bangun(P, 'Kab. Tanjung Jabung Timur', [
      ['tjt_muarasabakbarat', 'Muara Sabak Barat', -1.1245, 103.8185, 'kota', 'Kampung Singkep|Nibung Putih|Parit Culum I|Parit Culum II|Rano|Talang Babat|Teluk Dawan'],
      ['tjt_muarasabaktimur', 'Muara Sabak Timur', -1.1045, 103.8985, 'pesisir', 'Alang-Alang|Kota Harapan|Kota Raja|Kuala Simbur|Lambur|Lambur I|Lambur II|Muara Sabak Ilir|Muara Sabak Ulu|Siau Dalam|Simbur Naik|Sungai Ular'],
      ['tjt_dendang', 'Dendang', -1.2145, 103.7885, 'mulus', 'Catur Rahayu|Jati Mulyo|Kuala Dendang|Koto Kandis|Koto Kandis Dendang|Rantau Indah|Sido Mukti'],
      ['tjt_kualajambi', 'Kuala Jambi', -0.9445, 103.7945, 'pesisir', 'Kampung Laut|Kuala Lagan|Majelis Hidayah|Manunggal Makmur|Tanjung Solok|Teluk Majelis'],
      ['tjt_mendahara', 'Mendahara', -1.0385, 103.5985, 'pesisir', 'Bakti Idaman|Lagan Ilir|Mendahara Ilir|Mendahara Tengah|Merbau|Pangkal Duri|Pangkal Duri Ilir|Sinar Kalimantan|Sungai Tawar'],
      ['tjt_mendaharaulu', 'Mendahara Ulu', -1.1485, 103.5745, 'mulus', 'Bukit Tempurung|Mencolok|Pematang Rahim|Simpang Tuan|Sinar Wajo|Sungai Beras|Sungai Toman'],
      ['tjt_geragai', 'Geragai', -1.2245, 103.6585, 'mulus', 'Kota Baru|Lagan Tengah|Lagan Ulu|Pandan Jaya|Pandan Lagan|Pandan Makmur|Pandan Sejahtera|Rantau Karya|Suka Maju'],
      ['tjt_rantaupasang', 'Rantau Rasau', -1.2485, 104.0645, 'mulus', 'Bandar Jaya|Bangun Karya|Harapan Makmur|Karya Bakti|Marga Mulya|Pematang Mayan|Rantau Jaya|Rantau Makmur|Rantau Rasau I|Rantau Rasau II|Sungai Dusun|Tri Mulyo'],
      ['tjt_nipahpanjang', 'Nipah Panjang', -1.0645, 104.1985, 'pesisir', 'Bunga Tanjung|Nipah Panjang I|Nipah Panjang II|Pemusiran|Simpang Datuk|Simpang Jelita|Sungai Jeruk|Sungai Raya|Sungai Tering|Teluk Kijing'],
      ['tjt_sadu', 'Sadu', -1.2385, 104.3445, 'pesisir', 'Air Hitam Laut|Labuhan Pering|Remau Baku Tuo|Sungai Benuh|Sungai Cemara|Sungai Itik|Sungai Jambat|Sungai Lokan|Sungai Sayang'],
      ['tjt_berbak', 'Berbak', -1.3245, 104.1385, 'mulus', 'Rantau Makmur|Rantau Rasau Desa|Rawasari|Simpang|Sungai Rambut|Telago Limo']
    ]),

    /* 7. Kabupaten Sarolangun — 11 Kecamatan (158 Desa/Kelurahan) */
    sarolangun: bangun(P, 'Kab. Sarolangun', [
      ['srl_sarolangun', 'Sarolangun', -2.3015, 102.7145, 'kota', 'Aur Gading|Baru|Bernai|Bernai Dalam|Dusun Sarolangun|Gunung Kembang|Ladang Panjang|Lidung|Panti|Pasar Sarolangun|Sarkam|Sukasari|Sungai Abang|Sungai Baung|Tanjung Rambai|Tinting'],
      ['srl_pelawan', 'Pelawan', -2.3685, 102.6785, 'mulus', 'Batu Putih|Bukit|Lubuk Sepuh|Mekar Sari|Muara Danau|Pasar Pelawan|Pelawan|Pelawan Jaya|Pematang Kolim|Penegah|Pulau Aro|Rantau Tenang|Sungai Merah|Tanjung'],
      ['srl_singkut', 'Singkut', -2.5385, 102.7345, 'mulus', 'Argo Sari|Bukit Bumi Raya|Bukit Murau|Bukit Talang Mas|Bukit Tigo|Pasar Singkut|Payo Lebar|Perdamaian|Sendang Sari|Siliwangi|Simpang Nibung|Sungai Benteng|Sungai Gedang'],
      ['srl_bathinviii', 'Bathin VIII', -2.2885, 102.6285, 'mulus', 'Bangun Jayo|Batu Penyabung|Dusun Dalam|Limbur Tembesi|Muara Lati|Penarun|Pulau Buayo|Pulau Lintang|Pulau Melako|Rantau Gedang|Suka Jadi|Tanjung|Tanjung Gagak|Teluk Kecimbung|Teluk Mancur'],
      ['srl_limun', 'Limun', -2.4185, 102.5085, 'bukit', 'Berkun|Demang|Lubuk Bedorong|Meribung|Mersip|Moenti|Muara Limun|Muara Mansao|Napal Melintang|Panca Karya|Pulau Pandan|Ranggo|Suka Damai|Tanjung Raden|Temalang|Temenggung'],
      ['srl_batangasai', 'Batang Asai', -2.5585, 102.2885, 'bukit', 'Batin Pengambang|Batu Empang|Bukit Berantai|Bukit Kalimau Ulu|Bukit Sulah|Datuk Nan Duo|Kasiro|Kasiro Ilir|Lubuk Bangkar|Muara Air Dua|Muara Cuban|Muara Pemuat|Padang Jering|Paniban Baru|Pekan Gedang|Pulau Salak Baru|Raden Anom|Rantau Panjang|Simpang Narso|Sungai Baung|Sungai Bemban|Sungai Keradak|Tambak Ratu'],
      ['srl_cermingedang', 'Cermin Nan Gedang', -2.4585, 102.6085, 'bukit', 'Kampung Tujuh|Lubuk Resam|Lubuk Resam Hilir|Pemuncak|Sekamis|Sungai Tiung|Tambang Tinggi|Teluk Rendah|Teluk Tigo|Tendah'],
      ['srl_airhitam', 'Air Hitam', -2.0185, 102.7085, 'mulus', 'Baru|Bukit Suban|Jernih|Lubuk Jering|Lubuk Kepayang|Mentawak Baru|Mentawak Ulu|Pematang Kabau|Semurung'],
      ['srl_pauh', 'Pauh', -2.1485, 102.8285, 'mulus', 'Batu Ampar|Batu Kucing|Danau Serdang|Karang Mendapo|Kasang Melintang|Lamban Sigatal|Lubuk Napal|Pangidaran|Pangkal Bulian|Pauh|Seko Besar|Semaran|Sepintun|Taman Bandung'],
      ['srl_mandiangin', 'Mandiangin', -2.0485, 102.9885, 'mulus', 'Bukit Peranginan|Gurun Baru|Gurun Mudo|Gurun Tuo|Gurun Tuo Simpang|Kertopati|Kute Jaye|Mandiangin|Mandiangin Tuo|Muaro Ketalo|Pemusiran|Rangkiling|Rangkiling Simpang|Simpang Kertopati|Sungai Rotan|Talang Serdang|Taman Dewa|Tuo Sumai'],
      ['srl_mandiangintimur', 'Mandiangin Timur', -2.0985, 103.0985, 'mulus', 'Butang Baru|Guruh Baru|Jati Baru|Jati Mulyo|Meranti Baru|Meranti Jaya|Petiduran Baru|Suka Maju|Sungai Butang|Sungai Dingin']
    ]),

    /* 8. Kabupaten Merangin — 24 Kecamatan (215 Desa/Kelurahan) */
    merangin: bangun(P, 'Kab. Merangin', [
      ['mrg_bangko', 'Bangko', -2.0715, 102.2745, 'kota', 'Dusun Bangko|Kungkai|Langling|Mudo|Pasar Atas Bangko|Pasar Bangko|Pematang Kandis|Sungai Misang'],
      ['mrg_bangkobarat', 'Bangko Barat', -2.0985, 102.1885, 'mulus', 'Bedeng Rejo|Biuku Tanjung|Bukit Beringin|Pulau Rengas|Pulau Rengas Ulu|Sungai Putih'],
      ['mrg_batangmasumai', 'Batang Masumai', -2.1285, 102.2485, 'mulus', 'Dusun Baru|Kederasan Panjang|Lubuk Gaung|Nibung|Pelangki|Pulau Baru|Rantau Alai|Salam Buku|Sungai Ulak|Titian Teras'],
      ['mrg_nalotantan', 'Nalo Tantan', -2.0285, 102.2185, 'mulus', 'Aur Duri|Danau|Mentawak|Nalo Baru|Nalo Gedang|Sungai Ulak|Telun'],
      ['mrg_pamenang', 'Pamenang', -2.1185, 102.4885, 'mulus', 'Empang Benao|Jelatang|Karang Birahi|Keroya|Muara Belengo|Pamenang|Pauh Menang|Pelakar Jaya|Pematang Kancil|Rejo Sari|Sialang|Sungai Udang|Tanah Abang|Tanjung Gedang'],
      ['mrg_pamenangbarat', 'Pamenang Barat', -2.1685, 102.4185, 'mulus', 'Karang Anyar|Limbur Merangin|Mampun Baru|Papit|Pinang Merah|Pulau Tujuh|Simpang Limbur Merangin|Tanjung Lamin'],
      ['mrg_pamenangselatan', 'Pamenang Selatan', -2.2385, 102.4485, 'mulus', 'Pulau Bayur|Selango|Tambang Emas|Tanjung Benuang'],
      ['mrg_renahpamenang', 'Renah Pamenang', -2.1585, 102.5385, 'mulus', 'Bukit Bungkul|Lantak Seribu|Meranti|Rasau'],
      ['mrg_tabir', 'Tabir', -1.8785, 102.3185, 'mulus', 'Beluran Panjang|Dusun Baru|Kampung Baruh|Kandang|Koto Baru|Koto Rayo|Lubuk Napal|Mampun|Pasar Rantau Panjang|Seling|Tanjung Ilir'],
      ['mrg_tabirulu', 'Tabir Ulu', -1.8185, 102.1885, 'bukit', 'Kapuk|Medan Baru|Muara Jernih|Muara Seketuk|Pulau Aro|Rantau Ngarau'],
      ['mrg_tabirselatan', 'Tabir Selatan', -1.9485, 102.4285, 'mulus', 'Bungo Antoi|Bungo Tanjung|Gading Jaya|Mekar Jaya|Muara Delang|Rawa Jaya|Sinar Gading|Sungai Sahut'],
      ['mrg_tabirilir', 'Tabir Ilir', -1.7885, 102.4585, 'mulus', 'Air Batu|Kota Raja|Mekar Limau Manis|Rantau Limau Manis|Rejo Sari|Tunggul Bulin|Ulak Makam'],
      ['mrg_tabirtimur', 'Tabir Timur', -1.8385, 102.5185, 'mulus', 'Bukit Subur|Sri Sembilan|Sungai Bulian|Sungai Limau'],
      ['mrg_tabirlintas', 'Tabir Lintas', -1.9585, 102.3385, 'mulus', 'Koto Baru|Mensango|Sido Harjo|Sido Lego|Tambang Baru'],
      ['mrg_tabirbarat', 'Tabir Barat', -1.7485, 101.9885, 'bukit', 'Air Liki|Air Liki Baru|Baru Kibul|Batang Kibul|Muara Kibul|Muara Langeh|Ngaol|Ngaol Ilir|Pulau Lebar|Pulau Terbakar|Sungai Tabir|Tanjung Putus|Tegal Rejo|Telentam'],
      ['mrg_margotabir', 'Margo Tabir', -1.8985, 102.3985, 'mulus', 'Lubuk Bumbun|Sido Rukun|Suko Rejo|Sumber Agung|Tanjung Rejo|Tegal Rejo'],
      ['mrg_muarasiau', 'Muara Siau', -2.2685, 102.0785, 'bukit', 'Air Lago|Badak Tekurung|Durian Rambun|Lubuk Beringin|Lubuk Birah|Muara Siau|Pasar Muara Siau|Peradun Temeras|Pulau Raman|Rantau Bayur|Rantau Bidaro|Rantau Macang|Rantau Panjang|Sepantai Renah|Sungai Ulas|Teluk Sikumbang|Tiaro'],
      ['mrg_lembahmasurai', 'Lembah Masurai', -2.4185, 101.9385, 'bukit', 'Durian Mukut|Koto Rami|Muara Kelukup|Muara Lengayo|Muara Pangi|Nilo Dingin|Pasar Masurai|Rancan|Rantau Jering|Sungai Lalang|Talang Asal|Talang Paruh|Tanjung Berugo|Tanjung Dalam|Tuo'],
      ['mrg_jangkat', 'Jangkat', -2.5185, 101.7985, 'bukit', 'Koto Rawang|Koto Renah|Lubuk Mentilin|Lubuk Pungguk|Muara Madras|Pulau Tengah|Rantau Kermas|Renah Alai|Renah Kemumu|Renah Pelaan|Sungai Tenang'],
      ['mrg_jangkattimur', 'Jangkat Timur', -2.4785, 101.9885, 'bukit', 'Baru|Beringin Tinggi|Gedang|Jangkat|Kabu|Koto Baru|Koto Teguh|Pematang Pauh|Rantau Suli|Simpang Talang Tembago|Talang Tembago|Tanjung Alam|Tanjung Benuang|Tanjung Kasri'],
      ['mrg_sungaimanau', 'Sungai Manau', -2.1485, 102.0185, 'bukit', 'Benteng|Bukit Batu|Durian Lecah|Gelanggang|Palipan|Saringat|Sungai Manau|Sungai Nilau|Sungai Pinang|Tiangko'],
      ['mrg_pangkalanjambu', 'Pangkalan Jambu', -2.1985, 101.9185, 'bukit', 'Baru Pangkalan Jambu|Birun|Bukit Perentak|Bungo Tanjung|Kampung Lima|Sungai Jering|Tanjung Mudo|Tiga Alur'],
      ['mrg_tiangpumpung', 'Tiang Pumpung', -2.3185, 102.1885, 'bukit', 'Baru Bukit Punjung|Baru Sungai Sakai|Beringin Sanggul|Rantau Limau Kapas|Sekancing|Sekancing Ilir'],
      ['mrg_renahpembarap', 'Renah Pembarap', -2.0985, 102.1185, 'bukit', 'Air Batu|Durian Batakuk|Guguk|Markeh|Marus Jaya|Muara Bantan|Muara Panco Barat|Muara Panco Timur|Parit Ujung Tanjung|Renah Medan|Simpang Parit|Talang Segegah']
    ]),

    /* 9. Kabupaten Kerinci — 18 Kecamatan (287 Desa/Kelurahan) */
    kerinci: bangun(P, 'Kab. Kerinci', [
      ['krc_siulak', 'Siulak', -1.9185, 101.3485, 'kota', 'Air Terjun|Baru Sungai Pegeh|Bendar Sedap|Demong Sakti|Dusun Baru|Dusun Dalam|Koto Agung|Koto Beringin|Koto Lebuh Tinggi|Koto Rendah|Koto Tengah|Lubuk Nagodang|Padang Jantung|Pasar Senen|Pasar Siulak Gedang|Pelak Gedang|Pelak Naneh|Siulak Gedang|Siulak Kecil|Siulak Kecil Hilir|Siulak Kecil Mudik|Siulak Panjang|Sungai Lebuh|Sungai Pegeh|Telago Biru|Tutung Bungkuk'],
      ['krc_siulakmukai', 'Siulak Mukai', -1.8785, 101.3085, 'bukit', 'Koto Lua|Lubuk Tabun|Mukai Hilir|Mukai Mudik|Mukai Pintu|Mukai Seberang|Mukai Tengah|Mukai Tinggi|Pasir Jaya|Senimpik|Sungai Kuning|Sungai Langkap|Talang Tinggi|Tebing Tinggi'],
      ['krc_gunungkerinci', 'Gunung Kerinci', -1.8485, 101.2885, 'bukit', 'Air Betung|Baru Sungai Betung Mudik|Danau Tinggi|Lubuk Tabun|Simpang Tutup|Siulak Deras|Siulak Deras Mudik|Siulak Tenang|Suko Pangkat|Sungai Batu Gantih|Sungai Batu Gantih Hilir|Sungai Betung Hilir|Sungai Betung Mudik|Sungai Gelampeh|Tanjung Genting|Tanjung Genting Mudik|Ujung Ladang'],
      ['krc_kayuaro', 'Kayu Aro', -1.7885, 101.2685, 'bukit', 'Batang Sangir|Bedeng Baru|Bendung Air Timur|Bento|Gunung Labu|Kebun Baru|Kersik Tuo|Koto Baru|Koto Panjang|Koto Periang|Koto Tengah|Koto Tuo|Lindung Jaya|Mekar Jaya|Mekar Sari|Pasar Minggu|Renah Kasah|Sangir|Sangir Tengah|Sungai Bendung Air|Sungai Dalam|Sungai Sampun|Sungai Tanduk|Tanjung Bunga'],
      ['krc_kayuarobarat', 'Kayu Aro Barat', -1.7785, 101.2185, 'bukit', 'Batu Hampar|Bedeng Delapan|Bedeng Dua|Ensatu|Giri Mulyo|Gunung Labu|Kampung Baru|Kebun Baru|Pasar Minggu|Patok Empat|Sako Dua|Suko Pangkat|Sungai Asam|Sungai Jambu|Sungai Kering|Sungai Lintang|Sungai Renah'],
      ['krc_gunungtujuh', 'Gunung Tujuh', -1.7285, 101.3385, 'bukit', 'Bengkolan Dua|Bumbun Duri|Jernih Jaya|Lubuk Pauh|Pauh Tinggi|Pelompek|Pelompek Pasar Baru|Pesisir Bukit|Sungai Jernih|Sungai Rumpun|Sungai Sikai|Tangkil|Telun Berasap'],
      ['krc_airhangat', 'Air Hangat', -1.9685, 101.3785, 'mulus', 'Air Tenang|Balai|Baru Semurup|Koto Di Air|Koto Dua Lama|Koto Majidin|Koto Majidin Di Air|Koto Majidin Mudik|Muara Semerah|Muara Semerah Mudik|Padang Di Air|Pasar Semurup|Pendung Hilir|Pendung Mudik|Pendung Tengah|Sawahan Jaya|Sawahan Koto Majidin|Semurup'],
      ['krc_airhangattimur', 'Air Hangat Timur', -1.9785, 101.4185, 'mulus', 'Air Hangat|Air Panas Sungai Abu|Baru Air Hangat|Baru Sungai Abu|Baru Sungai Deras|Baru Sungai Medang|Baru Sungai Tutung|Kemantan Agung|Kemantan Darat|Kemantan Hilir|Kemantan Kebalai|Kemantan Mudik|Kemantan Raya|Kemantan Tinggi|Koto Tebat|Pondok Sungai Abu|Pungut Hilir|Pungut Mudik|Pungut Tengah|Simpang Empat Sungai Tutung|Sungai Abu|Sungai Deras|Sungai Medang|Sungai Tutung|Taman Jernih Sungai Tutung'],
      ['krc_airhangatbarat', 'Air Hangat Barat', -1.9585, 101.3485, 'mulus', 'Air Bersih|Baru Pungut|Hamparan Pugu|Kecil|Koto Cayo|Koto Datuk|Koto Dua Baru|Koto Mebai|Koto Mudik|Koto Tengah|Pasar Minggu|Pugu'],
      ['krc_depatitujuh', 'Depati Tujuh', -2.0185, 101.3985, 'mulus', 'Baru Kubang|Belui|Belui Tinggi|Kayu Aho Mangkak|Koto Lanang|Koto Panjang|Koto Payang|Koto Simpai Kubang|Koto Tuo|Kubang Agung|Kubang Gedang|Ladeh|Lubuk Suli|Pahlawan Belui|Sekungkung|Semumu|Simpang Belui|Tambak Tinggi|Tebat Ijuk|Tebat Ijuk Dili'],
      ['krc_setinjaulaut', 'Sitinjau Laut', -2.0985, 101.4685, 'mulus', 'Ambai Atas|Ambai Bawah|Angkasa Pura|Betung Kuning|Hiang|Hiang Karya|Hiang Lestari|Hiang Sakti|Hiang Tinggi|Kayuaro Ambai|Koto Baru Hiang|Koto Sekilan Ambai|Penawar Tinggi|Pondok Beringin|Sebukar|Tanjung Mudo'],
      ['krc_kelilingdanau', 'Keliling Danau', -2.1485, 101.4385, 'bukit', 'Benik|Dusun Baru Pulau Tengah|Jembatan Merah Pulau Tengah|Jujun|Keluru|Koto Agung|Koto Baru|Koto Dian Pulau Tengah|Koto Tuo Pulau Tengah|Limok Manaih Pulau Tengah|Pancuran Bangko|Pasar Jujun|Pidung|Pulau Tengah|Talang Lindung|Tanjung Batu|Telago'],
      ['krc_danaukerinci', 'Danau Kerinci', -2.1385, 101.5185, 'mulus', 'Baru Tanjung Tanah|Cupak|Koto Baru Sanggaran Agung|Koto Tengah|Pasar Sore Seleman|Sanggaran Agung|Seleman|Simpang Empat|Talang Kemulun|Tanjung Harapan|Tanjung Tanah|Tebing Tinggi'],
      ['krc_danaukerincibarat', 'Danau Kerinci Barat', -2.1785, 101.4585, 'bukit', 'Baru Pulau Sangkar|Bukit Pulai|Koto Baru Semerap|Koto Patah|Koto Tengah|Lolo Gedang|Lolo Hilir|Lolo Kecil|Pancuran Tiga|Pasar Minggu|Pematang Lingkung|Pondok Siguang|Pulau Pandan|Pulau Sangkar|Serumpun Pauh|Sumur Jauh|Tanjung Pauh Hilir|Tanjung Pauh Mudik'],
      ['krc_bukitkerman', 'Bukit Kerman', -2.2185, 101.5285, 'bukit', 'Bintang Marak|Karang Pandan|Lolo Gedang|Lolo Hilir|Lolo Kecil|Muak|Pasar Kerman|Pengasi Baru|Pengasi Lama|Pondok|Pulau Pandan|Pulau Sangkar|Talang Kemuning|Tanjung Syam'],
      ['krc_gunungraya', 'Gunung Raya', -2.2785, 101.5485, 'bukit', 'Air Mumu|Baru Lempur|Dusun Baru Lempur|Kebun Baru|Kebun Lima|Lempur Danau|Lempur Hilir|Lempur Mudik|Lempur Tengah|Manjunto Lempur|Masgo|Pasar Lempur|Perikan Tengah|Selampaung|Sungai Hangat'],
      ['krc_batangmerangin', 'Batang Merangin', -2.1985, 101.6685, 'bukit', 'Baru Pulau Sangkar|Batang Merangin|Muara Emat|Muara Hemat|Pasar Tamiai|Pematang Lingkung|Pengasi|Seberang Merangin|Tamiai|Tarutung'],
      ['krc_tanahcogok', 'Tanah Cogok', -2.1085, 101.4985, 'mulus', 'Agung Koto Iman|Bunga Tanjung|Kayu Aho|Koto Iman|Koto Petai|Koto Salak|Koto Tuo Ujung Pasir|Pendung Talang Genting|Pondok Beringin|Semerap|Tanjung Tanah|Ujung Pasir']
    ]),

    /* 10. Kabupaten Bungo — 17 Kecamatan (153 Desa/Kelurahan) */
    bungo: bangun(P, 'Kab. Bungo', [
      ['bng_pasarmuarobungo', 'Pasar Muaro Bungo', -1.4955, 102.1185, 'kota', 'Batang Bungo|Bungo Barat|Bungo Timur|Jaya Setia|Tanjung Gedang'],
      ['bng_rimbotengah', 'Rimbo Tengah', -1.5285, 102.1385, 'kota', 'Cadika|Pasir Putih|Sungai Buluh|Sungai Mengkuang'],
      ['bng_bathiniii', 'Bathin III', -1.4585, 102.1185, 'kota', 'Air Gemuruh|Bungo Taman Agung|Lubuk Benteng|Manggis|Purwo Bakti|Sarana Jaya|Sungai Binjai|Teluk Panjang'],
      ['bng_bungodani', 'Bungo Dani', -1.5085, 102.0785, 'kota', 'Pulau Pekan|Sungai Arang|Sungai Kerjan|Sungai Pinang|Talang Pantai'],
      ['bng_bathiniibabeko', 'Bathin II Babeko', -1.4885, 102.2185, 'mulus', 'Babeko|Sepunggur|Simpang Babeko|Suka Makmur|Tanjung Menanti|Tuo Sepunggur'],
      ['bng_mukomuko', 'Muko-Muko Bathin VII', -1.5485, 101.9885, 'mulus', 'Baru Pusat Jalo|Bedaro|Datar|Mangun Jayo|Pekan Jumat|Suka Jaya|Tanjung Agung|Tebat|Tebing Tinggi'],
      ['bng_pelayang', 'Bathin II Pelayang', -1.3985, 102.0185, 'mulus', 'Pelayang|Peninjau|Pulau Kerakap|Seberang Jaya|Talang Silungko'],
      ['bng_rantaupandan', 'Rantau Pandan', -1.6385, 101.9485, 'bukit', 'Leban|Lubuk Kayu Aro|Lubuk Mayan|Muara Buat|Rantau Duku|Rantau Pandan'],
      ['bng_bathiniiiulu', 'Bathin III Ulu', -1.6985, 101.8385, 'bukit', 'Aur Cino|Buat|Karak Apung|Laman Panjang|Lubuk Beringin|Muara Buat|Senamat Ulu|Sungai Telang|Timbolasi'],
      ['bng_tanahtumbuh', 'Tanah Tumbuh', -1.4385, 101.9385, 'mulus', 'Bukit Kemang|Koto Jayo|Lubuk Niur|Padang Palangeh|Paku Aji|Pedukun|Perenti Luweh|Rambah|Renah Jelmu|Tanah Tumbuh|Tebing Tinggi Uleh'],
      ['bng_tanahsepenggal', 'Tanah Sepenggal', -1.3985, 102.0985, 'mulus', 'Candi|Empelu|Pasar Lubuk Landai|Pasar Rantau Embacang|Sungai Gambir|Tanjung|Telentam|Teluk Pandak|Tenam|Tuo Lubuk Mengkuang'],
      ['bng_tanahsepenggallintas', 'Tanah Sepenggal Lintas', -1.3485, 102.0485, 'mulus', 'Embacang Gedang|Lubuk Landai|Paku Aji|Pematang Panjang|Rantau Embacang|Rantau Makmur|Sungai Lilin|Sungai Mancur|Sungai Puri|Sungai Tembang|Tanah Periuk|Tebing Tinggi'],
      ['bng_limburlubukmengkuang', 'Limbur Lubuk Mengkuang', -1.4685, 101.7985, 'bukit', 'Baru Lubuk Mengkuang|Limbur Baru|Lubuk Tanah Terban|Muara Tebo Pandak|Pauh Agung|Pemunyian|Rantau Tipu|Renah Sungai Besar|Renah Sungai Ipuh|Sekar Mengkuang|Tanjung Bungo|Tebo Jaya|Tuo Limbur|Tuo Lubuk Mengkuang'],
      ['bng_jujuhan', 'Jujuhan', -1.2485, 101.9285, 'mulus', 'Baru Balai Panjang|Jumbak|Pulau Jelmu|Rantau Ikil|Rantau Panjang|Sirih Sekapur|Sirih Sekapur Perkembangan|Talang Pamesun|Tanjung Belit|Ujung Tanjung'],
      ['bng_jujuhanilir', 'Jujuhan Ilir', -1.2585, 102.0485, 'mulus', 'Aur Gading|Bukit Sari|Kuamang|Lubuk Tenam|Pulau Batu|Sari Mulya|Tepian Danto'],
      ['bng_pelepat', 'Pelepat', -1.6685, 102.0985, 'bukit', 'Balai Jaya|Baru Pelepat|Batu Kerbau|Bukti Telago|Cilodang|Dwi Karya Bakti|Gapura Suci|Mulia Bakti|Mulia Jaya|Rantau Keloyang|Rantel|Sekampil|Senamat|Sungai Beringin|Sungai Gurun'],
      ['bng_pelepatilir', 'Pelepat Ilir', -1.6285, 102.2785, 'mulus', 'Bangun Harjo|Danau|Daya Murni|Karya Harapan Mukti|Koto Jayo|Kuamang Jaya|Kuning Gading|Lembah Kuamang|Lingga Kuamang|Maju Jaya|Muara Kuamang|Padang Pelangeh|Purwosari|Sumber Harapan|Sumber Mulya|Tirta Mulya|Tukup Mulya']
    ]),

    /* 11. Kabupaten Tebo — 12 Kecamatan (112 Desa/Kelurahan) */
    tebo: bangun(P, 'Kab. Tebo', [
      ['tbo_tebotengah', 'Tebo Tengah', -1.4685, 102.4385, 'kota', 'Aburan Batang Tebo|Bedaro Rampak|Kandang|Mangun Jayo|Muara Tebo|Pelayang|Semabu|Sungai Alai|Sungai Keruh|Tebing Tinggi|Teluk Pandak|Tengah Ulu'],
      ['tbo_teboilir', 'Tebo Ilir', -1.5285, 102.6385, 'mulus', 'Betung Bedarah Barat|Betung Bedarah Timur|Kunangan|Muara Ketalo|Sungai Aro|Sungai Bengkal|Sungai Bengkal Barat|Teluk Rendah Ilir|Teluk Rendah Pasar|Teluk Rendah Ulu|Tuo Ilir'],
      ['tbo_teboulu', 'Tebo Ulu', -1.3785, 102.2285, 'mulus', 'Bungo Tanjung|Jambu|Lubuk Benteng|Malako Intan|Medan Seri Rambahan|Pagar Puding|Pulau Jelmu|Pulau Panjang|Pulau Temiang|Rantau Langkap|Sungai Rambai|Tanjung Aur|Teluk Kasai Rambahan|Teluk Kembang Jambu|Teluk Kuali|Teluk Pandan Rambahan|Ulak Banjir Rambahan'],
      ['tbo_rimbobujang', 'Rimbo Bujang', -1.3285, 102.1185, 'kota', 'Mandiri Agung|Pematang Sapat|Perintis|Perintis Jaya|Perintis Makmur|Purwoharjo|Rimbo Mulyo|Sapta Mulia|Sarwo Agung|Suka Damai|Suka Maju|Tegal Arum|Tirta Kencana|Wirotho Agung'],
      ['tbo_rimboulu', 'Rimbo Ulu', -1.2485, 102.1585, 'mulus', 'Mekar Kencana|Sido Rukun|Suka Damai|Suka Maju|Sumber Sari|Sungai Pandan|Wana Mulya|Wanareja'],
      ['tbo_rimboilir', 'Rimbo Ilir', -1.2985, 102.2285, 'mulus', 'Giri Purno|Giriwinangun|Karang Dadi|Mekar Kencana|Pulung Rejo|Rantau Kembang|Sari Mulya|Sepakat Bersatu|Sumber Agung'],
      ['tbo_sumay', 'Sumay', -1.2785, 102.3785, 'mulus', 'Dusun Baru|Jati Belarik|Lembak Bungur|Muara Sekalo|Pemayungan|Punti Kalo|Semambu|Suo-Suo|Tambun Arang|Teluk Langkap|Teluk Singkawang|Teriti|Tuo Sumay'],
      ['tbo_tengahilir', 'Tengah Ilir', -1.3785, 102.5885, 'mulus', 'Lubuk Mandarsah|Lubuk Mandarsah Ulu|Mengupeh|Muara Kilis|Penapalan|Rantau Api'],
      ['tbo_viikoto', 'VII Koto', -1.1985, 101.9985, 'mulus', 'Aur Cino|Dusun Baru|Kuamang|Muara Niro|Muara Tabun|Pucuk Jambi|Sungai Abang|Tabun|Teluk Kayu Putih|Teluk Lancang'],
      ['tbo_viikotoilir', 'VII Koto Ilir', -1.2485, 102.0785, 'mulus', 'Balai Rajo|Cermin Alam|Paseban|Pasir Mayang|Sungai Karang|Teluk Kepayang Pulau Indah'],
      ['tbo_seraiserumpun', 'Serai Serumpun', -1.5385, 102.2485, 'bukit', 'Bukit Pemuatan|Napal Putih|Pagar Puding Lamo|Pinang Belai|Sako Makmur|Sekutur Jaya|Tanjung Aur Seberang|Teluk Melintang'],
      ['tbo_muaratabir', 'Muara Tabir', -1.6485, 102.4585, 'mulus', 'Bangun Seranten|Embacang Gedang|Olak Kemang|Pintas Tuo|Sungai Jernih|Tambun Arang|Tanah Garo']
    ])
  };

  var PENDUDUK = {
    jambi: 627800,
    sungaipenuh: 101200,
    muarojambi: 421400,
    batanghari: 312600,
    tanjabbarat: 329400,
    tanjabtimur: 237900,
    sarolangun: 302200,
    merangin: 365500,
    kerinci: 256800,
    bungo: 376900,
    tebo: 351700
  };

  var KORIDOR = {
    jambi: {
      nama: 'Koridor Tengah Jambi & Jalur Sungai Batanghari',
      rute: 'Kota Jambi – Muara Bulian – Muara Tembesi – Bangko – Muaro Bungo – Sungai Penuh',
      panjangKm: 418,
      utama: 'Jalur Lintas Tengah Sumatera & tepian Sungai Batanghari dari hilir Sengeti hingga lembah Gunung Kerinci'
    },
    timur: {
      nama: 'Koridor Lintas Timur & Pesisir Tanjab',
      rute: 'Sengeti – Merlung – Kuala Tungkal – Muara Sabak – Nipah Panjang',
      panjangKm: 235,
      utama: 'Penghubung jalur trans-Sumatera timur Riau–Jambi–Sumsel serta sentra pelabuhan pesisir Tanjung Jabung'
    },
    pegunungan: {
      nama: 'Koridor Dataran Tinggi Kerinci–Merangin',
      rute: 'Bangko – Muara Siau – Jangkat – Tamiai – Danau Kerinci – Sungai Penuh – Kayu Aro',
      panjangKm: 215,
      utama: 'Rute kelok pegunungan Bukit Barisan menuju Geopark Merangin, Danau Kerinci, dan Kebun Teh Kayu Aro'
    }
  };

  var MASJID = {
    jambi: [
      { nama: 'Masjid Agung Al-Falah (Masjid Seribu Tiang)', kota: 'Kota Jambi', kec: 'Pasar Jambi', ket: 'Masjid ikonik beratap terbuka dengan 256 tiang megah di pusat Kota Jambi' },
      { nama: 'Masjid Agung Pondok Tinggi', kota: 'Kota Sungai Penuh', kec: 'Pondok Tinggi', ket: 'Masjid bersejarah berarsitektur kayu tiga tingkat tanpa paku sejak abad ke-19' },
      { nama: 'Masjid Agung Baitul Ghafur', kota: 'Kab. Bungo', kec: 'Pasar Muaro Bungo', ket: 'Masjid raya berkubah keemasan pusat syiar Islam wilayah barat Jambi' },
      { nama: 'Masjid Agung Baitul Makmur', kota: 'Kab. Merangin', kec: 'Bangko', ket: 'Masjid kebanggaan warga Bangko dan jamaah jalur Lintas Sumatera' },
      { nama: 'Masjid As-Sulthon', kota: 'Kab. Sarolangun', kec: 'Sarolangun', ket: 'Masjid agung megah di tepi pertemuan Sungai Tembesi dan Batang Asai' },
      { nama: 'Masjid Raya Muara Sabak', kota: 'Kab. Tanjung Jabung Timur', kec: 'Muara Sabak Barat', ket: 'Pusat ibadah utama pesisir timur dan muara Sungai Batanghari' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('jambi', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'jambi', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
