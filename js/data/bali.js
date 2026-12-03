/* Data wilayah LENGKAP Provinsi Bali (9 Kab/Kota, 57 Kecamatan, seluruh Desa/Kelurahan) + GPS + medan + koridor + tempat ibadah ikonik. */
(function (g) {
  'use strict';

  function bangun(prov, nama, baris) {
    return {
      nama: nama, prov: prov,
      kec: baris.map(function (b) {
        return { id: b[0], nama: b[1], lat: b[2], lon: b[3], medan: b[4], desa: b[5].split('|') };
      })
    };
  }
  var P = 'Bali';

  var DATA = {
    /* 1. Kota Denpasar — 4 Kecamatan (43 Desa/Kelurahan) */
    denpasar: bangun(P, 'Kota Denpasar', [
      ['denp_barat', 'Denpasar Barat', -8.6652, 115.2036, 'kota', 'Dauh Puri|Dauh Puri Kangin|Dauh Puri Kauh|Dauh Puri Klod|Padangsambian|Padangsambian Kaja|Padangsambian Klod|Pemecutan|Pemecutan Klod|Tegal Harum|Tegal Kertha'],
      ['denp_selatan', 'Denpasar Selatan', -8.7031, 115.2325, 'pesisir', 'Panjer|Pedungan|Pemogan|Renon|Sanur|Sanur Kaja|Sanur Kauh|Serangan|Sesetan|Sidakarya'],
      ['denp_timur', 'Denpasar Timur', -8.6458, 115.2389, 'kota', 'Dangin Puri|Dangin Puri Klod|Kesiman|Kesiman Kertalangu|Kesiman Petilan|Penatih|Penatih Dangin Puri|Sumerta|Sumerta Kaja|Sumerta Kauh|Sumerta Klod'],
      ['denp_utara', 'Denpasar Utara', -8.6345, 115.2118, 'kota', 'Dangin Puri Kaja|Dangin Puri Kangin|Dangin Puri Kauh|Dauh Puri Kaja|Peguyangan|Peguyangan Kaja|Peguyangan Kangin|Pemecutan Kaja|Tonja|Ubung|Ubung Kaja']
    ]),

    /* 2. Kab. Badung — 6 Kecamatan (62 Desa/Kelurahan) */
    badung: bangun(P, 'Kab. Badung', [
      ['badu_kuta', 'Kuta', -8.7233, 115.1723, 'pesisir', 'Kedonganan|Tuban|Kuta|Legian|Seminyak'],
      ['badu_kutaselatan', 'Kuta Selatan', -8.8135, 115.1748, 'pesisir', 'Benoa|Tanjung Benoa|Jimbaran|Pecatu|Ungasan|Kutuh'],
      ['badu_kutautara', 'Kuta Utara', -8.6478, 115.1569, 'pesisir', 'Canggu|Dalung|Kerobokan|Kerobokan Kaja|Kerobokan Kelod|Tibubeneng'],
      ['badu_mengwi', 'Mengwi', -8.5458, 115.1753, 'kota', 'Abianbase|Baha|Buduk|Cemagi|Gulingan|Kapal|Kekeran|Kuwum|Lukluk|Mengwi|Mengwitani|Munggu|Penarungan|Pererenan|Sading|Sembung|Sempidi|Sobangan|Tumbak Bayuh|Werdi Bhuwana'],
      ['badu_abiansemal', 'Abiansemal', -8.5236, 115.2215, 'bukit', 'Abiansemal|Abiansemal Dauh Yeh Cani|Angantaka|Ayunan|Blahkiuh|Bongkasa|Bongkasa Pertiwi|Darmasaba|Jagapati|Mambal|Mekar Bhuwana|Punggul|Sangeh|Sedang|Selat|Sibang Gede|Sibang Kaja|Taman'],
      ['badu_petang', 'Petang', -8.3822, 115.2256, 'bukit', 'Belok Sidan|Carangsari|Getasan|Pangsan|Pelaga|Petang|Sulangai']
    ]),

    /* 3. Kab. Gianyar — 7 Kecamatan (70 Desa/Kelurahan) */
    gianyar: bangun(P, 'Kab. Gianyar', [
      ['gian_gianyar', 'Gianyar', -8.5446, 115.3254, 'kota', 'Abianbase|Bakbakan|Beng|Bitera|Gianyar|Lebih|Petak|Petak Kaja|Samplangan|Serongga|Siangan|Sidan|Sumita|Suwat|Tegal Tugu|Temesi|Tulikup'],
      ['gian_ubud', 'Ubud', -8.5069, 115.2625, 'bukit', 'Kedewatan|Lodtunduh|Mas|Peliatan|Petulu|Sayan|Singakerta|Ubud'],
      ['gian_sukawati', 'Sukawati', -8.5965, 115.2804, 'pesisir', 'Batuan|Batuan Kaler|Batubulan|Batubulan Kangin|Celuk|Guwang|Kemenuh|Ketewel|Singapadu|Singapadu Kaler|Singapadu Tengah|Sukawati'],
      ['gian_blahbatuh', 'Blahbatuh', -8.5679, 115.3022, 'pesisir', 'Bedulu|Belega|Blahbatuh|Bona|Buruan|Keramas|Medahan|Pering|Saba'],
      ['gian_tampaksiring', 'Tampaksiring', -8.4426, 115.3118, 'bukit', 'Manukaya|Pejeng|Pejeng Kaja|Pejeng Kangin|Pejeng Kawan|Pejeng Kelod|Sanding|Tampaksiring'],
      ['gian_tegallalang', 'Tegallalang', -8.4342, 115.2791, 'bukit', 'Kedisan|Keliki|Kenderan|Pupuan|Sebatu|Taro|Tegallalang'],
      ['gian_payangan', 'Payangan', -8.4064, 115.2478, 'bukit', 'Bresela|Buahan|Buahan Kaja|Bukian|Kelusa|Kerta|Melinggih|Melinggih Kelod|Puhu']
    ]),

    /* 4. Kab. Tabanan — 10 Kecamatan (133 Desa) */
    tabanan: bangun(P, 'Kab. Tabanan', [
      ['taba_tabanan', 'Tabanan', -8.5413, 115.1252, 'kota', 'Bongan|Buahan|Dauh Peken|Dajan Peken|Delod Peken|Denbantas|Gubug|Sesandan|Subamia|Sudimara|Tunjuk|Wanasari'],
      ['taba_kediri', 'Kediri', -8.5802, 115.1342, 'pesisir', 'Abiantuwung|Banjar Anyar|Belalang|Bengkel|Beraban|Buwit|Cepaka|Kaba-Kaba|Kediri|Nyambu|Nyitdah|Pandak Bandung|Pandak Gede|Pangkung Tibah|Pejaten'],
      ['taba_kerambitan', 'Kerambitan', -8.5541, 115.0882, 'pesisir', 'Batuaji|Baturiti|Belumbang|Kelating|Kerambitan|Kesiut|Kukuh|Meliling|Pangkung Karung|Penarukan|Samsam|Sembung Gede|Tibubiu|Timpag|Tista'],
      ['taba_marga', 'Marga', -8.4728, 115.1642, 'bukit', 'Baru|Batannyuh|Beringkit Belayu|Cau Belayu|Geluntung|Kukuh|Kuwum|Marga|Marga Dajan Puri|Marga Dauh Puri|Payangan|Peken Belayu|Petiga|Selanbawak|Tegaljadi|Tua'],
      ['taba_baturiti', 'Baturiti', -8.3422, 115.1822, 'bukit', 'Angseri|Antapan|Apuan|Bangli|Batunya|Baturiti|Candikuning|Luwus|Mekarsari|Perean|Perean Kangin|Perean Tengah'],
      ['taba_penebel', 'Penebel', -8.4265, 115.1304, 'bukit', 'Babahan|Biaung|Buruan|Jatiluwih|Jegu|Mengesta|Penatahan|Penebel|Pesagi|Pitra|Rejasa|Riang Gede|Sangketan|Senganan|Tajen|Tegallinggah|Tengkudak|Wongaya Gede'],
      ['taba_selemadeg', 'Selemadeg', -8.5048, 115.0398, 'pesisir', 'Antap|Bajera|Bajera Utara|Berembeng|Manikyang|Pupuan Sawah|Selemadeg|Serampingan|Wanagiri|Wanagiri Kauh'],
      ['taba_selemadegtimur', 'Selemadeg Timur', -8.5322, 115.0631, 'pesisir', 'Bantas|Beraban|Dalang|Gadungan|Gadung Sari|Gunung Salak|Mambang|Megati|Tangguntiti|Tegal Mengkeb'],
      ['taba_selemadegbarat', 'Selemadeg Barat', -8.4648, 114.9965, 'bukit', 'Angkah|Antosari|Bengkel Sari|Lalang Linggah|Lumbung|Lumbung Kauh|Mundeh|Mundeh Kangin|Mundeh Kauh|Selabih|Tiying Gading'],
      ['taba_pupuan', 'Pupuan', -8.3345, 115.0252, 'bukit', 'Bantiran|Batungsel|Belatungan|Belimbing|Jelijih Punggang|Karya Sari|Kebon Padangan|Munduk Temu|Padangan|Pajahan|Pujungan|Pupuan|Sai|Sanda']
    ]),

    /* 5. Kab. Klungkung — 4 Kecamatan (59 Desa/Kelurahan, termasuk Nusa Penida!) */
    klungkung: bangun(P, 'Kab. Klungkung', [
      ['klun_klungkung', 'Klungkung', -8.5347, 115.4024, 'kota', 'Akah|Gelgel|Jumpai|Kamasan|Kampung Gelgel|Manduang|Satra|Selat|Selisihan|Semarapura Kaja|Semarapura Kangin|Semarapura Kauh|Semarapura Klod|Semarapura Klod Kangin|Semarapura Tengah|Tangkas|Tegak|Tojan'],
      ['klun_banjarangkan', 'Banjarangkan', -8.5284, 115.3746, 'mulus', 'Aan|Bakas|Banjarangkan|Bungbungan|Getakan|Negari|Nyanglan|Nyakalian|Takmung|Tihingan|Timuhun|Tohpati|Tusan'],
      ['klun_dawan', 'Dawan', -8.5458, 115.4422, 'pesisir', 'Besan|Dawan Kaler|Dawan Klod|Gunaksa|Kampung Kusamba|Kusamba|Paksebali|Pesinggahan|Pikat|Sampalan Klod|Sampalan Tengah|Sulang'],
      ['klun_nusapenida', 'Nusa Penida', -8.7278, 115.5444, 'pesisir', 'Batukandik|Batumadeg|Batununggul|Bunga Mekar|Jungutbatu|Kampung Toyapakeh|Klumpu|Kutampi|Kutampi Kaler|Lembongan|Ped|Pejukutan|Sakti|Sekartaji|Suana|Tanglad']
    ]),

    /* 6. Kab. Bangli — 4 Kecamatan (72 Desa/Kelurahan) */
    bangli: bangun(P, 'Kab. Bangli', [
      ['bang_bangli', 'Bangli', -8.4543, 115.3549, 'kota', 'Bebalang|Bunutin|Cempaga|Kawan|Kayubihi|Kubu|Landih|Pengotan|Taman Bali'],
      ['bang_susut', 'Susut', -8.4426, 115.3315, 'bukit', 'Abuan|Apuan|Demulih|Pengiangan|Penglumbaran|Selat|Sulahan|Susut|Tiga'],
      ['bang_tembuku', 'Tembuku', -8.4265, 115.3886, 'bukit', 'Bangbang|Jehem|Peninjoan|Tembuku|Undisan|Yangapi'],
      ['bang_kintamani', 'Kintamani', -8.2414, 115.3248, 'bukit', 'Abangsongan|Abuan|Awan|Bantang|Banua|Batu Dinding|Batukaang|Batur Selatan|Batur Tengah|Batur Utara|Bayung Cerik|Bayung Gede|Belancan|Belandingan|Belanga|Belantih|Binyan|Bonyoh|Buahan|Bunutin|Catur|Daup|Dausa|Gunungbau|Katung|Kedisan|Kintamani|Kutuh|Langgahan|Lembean|Mangguh|Manikliyu|Mengani|Pengejaran|Pinggan|Satra|Sekaan|Sekardadi|Selulung|Serai|Siakin|Songan A|Songan B|Subaya|Sukawana|Suter|Terunyan|Ulian']
    ]),

    /* 7. Kab. Karangasem — 8 Kecamatan (78 Desa/Kelurahan, termasuk Padangbai & Gunung Agung) */
    karangasem: bangun(P, 'Kab. Karangasem', [
      ['kara_karangasem', 'Karangasem', -8.4468, 115.6128, 'kota', 'Bugbug|Bukit|Karangasem|Padangkerta|Pertima|Seraya Barat|Seraya Tengah|Seraya Timur|Subagan|Tegalinggah|Tumbu'],
      ['kara_manggis', 'Manggis', -8.4982, 115.5125, 'pesisir', 'Antiga|Antiga Kelod|Gegelang|Manggis|Ngis|Nyuhtebel|Padangbai|Pesedahan|Selumbung|Sengkidu|Tenganan|Ulakan'],
      ['kara_abang', 'Abang', -8.3824, 115.6182, 'pesisir', 'Ababi|Abang|Bunutan|Culik|Datah|Kerta Mandala|Kesimpar|Laba Sari|Nawa Kerti|Pidpid|Purwakerti|Tista|Tiyingtali|Tri Buana'],
      ['kara_bebandem', 'Bebandem', -8.4265, 115.5528, 'bukit', 'Bebandem|Buana Giri|Budakeling|Bungaya|Bungaya Kangin|Jungutan|Macang|Sibetan'],
      ['kara_selat', 'Selat', -8.4285, 115.4882, 'bukit', 'Amerta Bhuana|Duda|Duda Timur|Duda Utara|Muncan|Pering Sari|Sebudi|Selat'],
      ['kara_rendang', 'Rendang', -8.4148, 115.4352, 'bukit', 'Besakih|Menanga|Nongan|Pempatan|Pesaban|Rendang'],
      ['kara_sidemen', 'Sidemen', -8.4812, 115.4426, 'bukit', 'Kertha Buana|Lokasari|Sangkan Gunung|Sidemen|Sinduwati|Talibeng|Tangkup|Telaga Tawang|Tri Eka Buana|Wisma Kerta'],
      ['kara_kubu', 'Kubu', -8.2542, 115.5682, 'pesisir', 'Ban|Batu Ringgit|Dukuh|Kubu|Sukadana|Tianyar|Tianyar Barat|Tianyar Tengah|Tulamben']
    ]),

    /* 8. Kab. Buleleng — 9 Kecamatan (148 Desa/Kelurahan, termasuk Singaraja & Lovina) */
    buleleng: bangun(P, 'Kab. Buleleng', [
      ['bule_buleleng', 'Buleleng', -8.1120, 115.0882, 'kota', 'Alasangker|Anturan|Astina|Bakti Seraga|Banjar Bali|Banjar Jawa|Banjar Tegal|Banyuasri|Banyuning|Beratan|Jinengdalem|Kalibukbuk|Kaliuntu|Kampung Anyar|Kampung Baru|Kampung Bugis|Kampung Kajanan|Kampung Singaraja|Kendran|Liligundi|Nagasepaha|Paket Agung|Pemaron|Penarukan|Penglatan|Petandakan|Poh Bergong|Sari Mekar|Tukadmungga'],
      ['bule_gerokgak', 'Gerokgak', -8.1924, 114.7825, 'pesisir', 'Banyupoh|Celukanbawang|Gerokgak|Musi|Patas|Pejarakan|Pemuteran|Pengulon|Penyabangan|Sanggalangit|Sumberklampok|Sumberkima|Tinga-Tinga|Tukadsumaga'],
      ['bule_seririt', 'Seririt', -8.1952, 114.9382, 'pesisir', 'Banjar Asem|Bestala|Bubunan|Gunungsari|Joanyar|Kalianget|Kalisada|Lokapaksa|Mayong|Munduk Bestala|Pangkung Paruk|Patemon|Pengastulan|Rangdu|Ringdikit|Seririt|Sulanyah|Tangguwisia|Ularan|Umeanyar|Unggahan'],
      ['bule_busungbiu', 'Busungbiu', -8.2642, 114.9482, 'bukit', 'Bengkel|Bongancina|Busungbiu|Kedis|Kekeran|Pelapuan|Pucaksari|Sepang|Sepang Kelod|Subuk|Telaga|Tinggarsari|Tista|Titab|Umejero'],
      ['bule_banjar', 'Banjar', -8.1842, 114.9965, 'pesisir', 'Banjar|Banjar Tegeha|Banyuatis|Banyuseri|Cempaga|Dencarik|Gesing|Gobleg|Kaliasem|Kayuputih|Munduk|Pedawa|Sidetapa|Tampekan|Temukus|Tigawasa|Tirtasari'],
      ['bule_sukasada', 'Sukasada', -8.1524, 115.1025, 'bukit', 'Ambengan|Gitgit|Kayuputih|Padangbulia|Pancasari|Panjik|Panji Anom|Pegadungan|Pegayaman|Sambangan|Selat|Silangjana|Sukasada|Tegal Linggah|Wanagiri'],
      ['bule_sawan', 'Sawan', -8.1282, 115.1642, 'pesisir', 'Bebetin|Bungkulan|Galungan|Giri Emas|Jagaraga|Kerobokan|Lemukih|Menyali|Sangsit|Sawan|Sekumpul|Sinabun|Sudaji|Suwug'],
      ['bule_kubutambahan', 'Kubutambahan', -8.1082, 115.2248, 'pesisir', 'Bengkala|Bila|Bontihing|Bukti|Bulian|Depeha|Kubutambahan|Mengening|Pakisan|Tajun|Tambakan|Tamblang|Tunjung'],
      ['bule_tejakula', 'Tejakula', -8.1342, 115.3426, 'pesisir', 'Bondalem|Julah|Les|Madenan|Pacung|Penuktukan|Sambirenteng|Sembiran|Tejakula|Tembok']
    ]),

    /* 9. Kab. Jembrana — 5 Kecamatan (51 Desa/Kelurahan, termasuk Pelabuhan Gilimanuk & Negara) */
    jembrana: bangun(P, 'Kab. Jembrana', [
      ['jemb_negara', 'Negara', -8.3562, 114.6248, 'kota', 'Baler Bale Agung|Baluk|Banjar Tengah|Banyubiru|Berangbang|Cupel|Kaliakah|Lelateng|Loloan Barat|Pengambengan|Tegal Badeng Barat|Tegal Badeng Timur'],
      ['jemb_jembrana', 'Jembrana', -8.3682, 114.6524, 'pesisir', 'Air Kuning|Batuagung|Budeng|Dangintukadaya|Dauhwaru|Loloan Timur|Pendem|Perancak|Sangkaragung|Yeh Kuning'],
      ['jemb_melaya', 'Melaya', -8.2542, 114.5024, 'pesisir', 'Blingbing Sari|Candikusuma|Ekasari|Gilimanuk|Manistutu|Melaya|Nusasari|Tuwed|Tukadaya|Warnasari'],
      ['jemb_mendoyo', 'Mendoyo', -8.3742, 114.7248, 'bukit', 'Delod Berawah|Mendoyo Dangin Tukad|Mendoyo Dauh Tukad|Penyaringan|Pergung|Pohsanten|Tegal Cangkring|Yeh Embang|Yeh Embang Kangin|Yeh Embang Kauh|Yeh Sumbul'],
      ['jemb_pekutatan', 'Pekutatan', -8.4265, 114.8426, 'pesisir', 'Asahduren|Gumbrih|Manggissari|Medewi|Pangyangan|Pekutatan|Pengeragoan|Pulukan']
    ])
  };

  var PENDUDUK = {
    denpasar: 726599,
    badung: 548191,
    gianyar: 515344,
    tabanan: 461630,
    klungkung: 206925,
    bangli: 258721,
    karangasem: 492402,
    buleleng: 791813,
    jembrana: 317064
  };

  var KORIDOR = {
    'jembrana|banyuwangi': [['jembrana', 'jemb_melaya'], ['banyuwangi', 'bany_kalipuro']],
    'jembrana|tabanan': [['jembrana', 'jemb_negara'], ['tabanan', 'taba_tabanan']],
    'jembrana|buleleng': [['jembrana', 'jemb_melaya'], ['buleleng', 'bule_gerokgak']],
    'tabanan|badung': [['tabanan', 'taba_tabanan'], ['badung', 'badu_mengwi']],
    'tabanan|denpasar': [['tabanan', 'taba_kediri'], ['denpasar', 'denp_barat']],
    'tabanan|buleleng': [['tabanan', 'taba_baturiti'], ['buleleng', 'bule_sukasada']],
    'badung|denpasar': [['badung', 'badu_kuta'], ['denpasar', 'denp_selatan']],
    'denpasar|gianyar': [['denpasar', 'denp_timur'], ['gianyar', 'gian_sukawati']],
    'gianyar|klungkung': [['gianyar', 'gian_gianyar'], ['klungkung', 'klun_klungkung']],
    'gianyar|bangli': [['gianyar', 'gian_tampaksiring'], ['bangli', 'bang_bangli']],
    'klungkung|karangasem': [['klungkung', 'klun_dawan'], ['karangasem', 'kara_manggis']],
    'bangli|buleleng': [['bangli', 'bang_kintamani'], ['buleleng', 'bule_kubutambahan']],
    'bangli|karangasem': [['bangli', 'bang_bangli'], ['karangasem', 'kara_rendang']],
    'buleleng|karangasem': [['buleleng', 'bule_tejakula'], ['karangasem', 'kara_kubu']]
  };

  var MASJID = {
    denp_barat: ['Masjid Agung Sudirman Denpasar', 'Masjid Al-Ikhlas Bandara Ngurah Rai'],
    badu_kutaselatan: ['Masjid Agung Ibnu Batutah Puja Mandala Nusa Dua'],
    jemb_negara: ['Masjid Agung Baitul Qodim Loloan Timur'],
    bule_buleleng: ['Masjid Agung Jami Singaraja'],
    kara_karangasem: ['Masjid Agung Jami Amlapura']
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('bali', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g._KK_PENDING_PROV = g._KK_PENDING_PROV || [];
    g._KK_PENDING_PROV.push(['bali', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK }]);
  }
})(typeof window !== 'undefined' ? window : this);
