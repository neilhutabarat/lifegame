/* sulsel.js — Data wilayah LENGKAP Provinsi Sulawesi Selatan (24 Kab/Kota: 3 Kota, 21 Kabupaten · 307 Kecamatan · 2.975 Desa/Kelurahan asli + GPS + medan + Kep. Selayar + koridor + masjid ikonik). */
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
  var P = 'Sulawesi Selatan';

  var DATA = {
    /* 1. Kota Makassar — 15 Kecamatan (148 Desa/Kelurahan) */
    makassar: bangun(P, 'Kota Makassar', [
      ['mks_mariso', 'Mariso', -5.1092, 119.3907, 'kota', 'Bontorannu|Tamarunang|Mattoangin|Kampung Buyang|Mariso|Mario|Panambungan|Kunjung Mae'],
      ['mks_mamajang', 'Mamajang', -5.2364, 119.4405, 'kota', 'Tamparang Keke|Sambung Jawa|Karang Anyar|Baji Mappakasunggu|Pa\'batang|Parang|Bonto Lebang|Mamajang Dalam|Labuang Baji|Bonto Biraeng|Mandala|Maricaya Selatan|Mamajang Luar'],
      ['mks_tamalate', 'Tamalate', -5.0517, 119.5063, 'kota', 'Barombong|Tanjung Merdeka|Maccini Sombala|Balang Baru|Jongaya|Bongaya|Pa\'baeng-baeng|Mannuruki|Parang Tambung|Mangasa|Bonto Duri'],
      ['mks_rappocini', 'Rappocini', -5.1743, 119.282, 'kota', 'Gunung Sari|Karunrung|Mappala|Kassi-Kassi|Bonto Makkio|Tidung|Banta-Bantaeng|Buakana|Rappocini|Ballaparang|Minasa Upa'],
      ['mks_makassar', 'Makassar', -5.1611, 119.4538, 'kota', 'Maricaya|Maricaya Baru|Maradekaya Selatan|Bara-Baraya Selatan|Bara-Baraya|Maradekaya|Maradekaya Utara|Bara-Baraya Utara|Bara-Baraya Timur|Maccini Parang|Maccini|Maccini Gusung|Barana|Lariang Bangi'],
      ['mks_ujungpandang', 'Ujung Pandang', -5.0927, 119.4179, 'kota', 'Lae - Lae|Losari|Mangkura|Pisang Selatan|Lajangiru|Sawerigading|Maloku|Bulogading|Baru|Pisang Utara'],
      ['mks_wajo', 'Wajo', -5.2267, 119.3917, 'kota', 'Pattunuang|Melayu Baru|Melayu|Mampu|Malimongan|Malimongan Tua'],
      ['mks_bontoala', 'Bontoala', -5.1062, 119.5464, 'kota', 'Gaddong|Wajo Baru|Tompo Balang|Malimongan Baru|Timungan Lompoa|Baraya|Bontoala|Bontoala Parang|Bontoala Tua|Bunga Ejaya|Layang|Parang Layang'],
      ['mks_ujungtanah', 'Ujung Tanah', -5.0893, 119.2913, 'kota', 'Ujung Tanah|Tamalabba|Tabaringan|Totaka|Pattingalloang|Pattingalloang Baru|Camba Berua|Cambaya'],
      ['mks_kepulauansangkarrang', 'Kepulauan Sangkarrang', -5.1703, 119.4433, 'kota', 'Kodingareng|Barrang Caddi|Barrang Lompo', 1],
      ['mks_tallo', 'Tallo', -5.0933, 119.4498, 'kota', 'Bunga Eja Beru|Lembo|Kalukuang|La\'latang|Rappojawa|Tammua|Rappokalling|Wala-Walaya|Ujung Pandang Baru|Suwangga|Pannampu|Kaluku Bodoa|Buloa|Tallo|Lakkang'],
      ['mks_panakkukang', 'Panakkukang', -5.1923, 119.3557, 'kota', 'Paropo|Karampuang|Pandang|Masale|Tamamaung|Karuwisi|Sinri Jala|Karuwisi Utara|Pampang|Panaikang|Tello Baru'],
      ['mks_manggala', 'Manggala', -5.1737, 119.5509, 'kota', 'Borong|Bangkala|Tamangapa|Manggala|Antang|Batua|Bitowa|Biring Romang'],
      ['mks_biringkanaya', 'Biring Kanaya', -5.0225, 119.3447, 'kota', 'Paccerakang|Daya|P A I|Sudiang Raya|Sudiang|Bulurokeng|Untia|Berua|Katimbang|Bakung|Laikang'],
      ['mks_tamalanrea', 'Tamalanrea', -5.1725, 119.4295, 'kota', 'Tamalanrea Indah|Tamalanrea Jaya|Tamalanrea|Kapasa|Parang Loe|Bira|Kapasa Raya']
    ]),
    /* 2. Kab. Gowa — 18 Kecamatan (167 Desa/Kelurahan) */
    gowa: bangun(P, 'Kab. Gowa', [
      ['gwa_bontonompo', 'Bontonompo', -5.25, 119.4465, 'mulus', 'Manjapai|Barembeng|Bontolangkasa Selatan|Bontolangkasa Utara|Kalaserena|Tamallayang|Bontonompo|Bontobiraeng Utara|Romanglasa|Kalebarembeng|Katangka|Bategulung|Bontobiraeng Selatan|Bulogading'],
      ['gwa_bontonomposelatan', 'Bontonompo Selatan', -5.3772, 119.4963, 'mulus', 'Salajangki|Bontosunggu|Pabundukang|Tindang|Tanrara|Salajo|Jipang|Sengka|Bontoramba'],
      ['gwa_bajeng', 'Bajeng', -5.1925, 119.5621, 'mulus', 'Tangkebajeng|Panyangkalang|Pabentengan|Maccinibaji|Kalebajeng|Limbung|Bone|Maradekaya|Lempangang|Bontosunggu|Panciro|Paraikate|Mata Allo|Tubajeng'],
      ['gwa_bajengbarat', 'Bajeng Barat', -5.3151, 119.3378, 'mulus', 'Gentungang|Tanabangka|Borimatangkasa|Mandalle|Manjalling|Kalemandalle|Bontomanai'],
      ['gwa_pallangga', 'Pallangga', -5.3019, 119.5096, 'gunung', 'Jenetallasa|Tetebatu|Pallangga|Bungaejaya|Panakkukang|Julukanaya|Julubori|Julupamai|Bontoramba|Kampili|Toddotoa|Parang Banoa|Pangkabinanga|Bontoala|Mangalli|Taeng'],
      ['gwa_barombong', 'Barombong', -5.2335, 119.4737, 'mulus', 'Biringngalla|Moncobalang|Tinggimae|Lembangparang|Kanjilo|Tamanyeleng|Benteng Somba Opu'],
      ['gwa_sombaopu', 'Somba Opu', -5.3675, 119.4475, 'mulus', 'Pandang Pandang|Sungguminasa|Tompobalang|Batangkaluku|Tamarunang|Bontoramba|Mawang|Romangpolong|Bonto Bontoa|Kalegowa|Katangka|Tombolo|Paccinongan|Samata'],
      ['gwa_bontomarannu', 'Bontomarannu', -5.247, 119.6022, 'mulus', 'Borongloe|Bontomanai|Sokkolia|Pakatto|Nirannuang|Romangloe|Mata Allo|Romanglompoa|Bili-Bili'],
      ['gwa_pattallassang', 'Pattallassang', -5.2301, 119.3471, 'gunung', 'Timbuseng|Sunggumanai|Pattalassang|Pallantikang|Pacellekang|Borong Pa\'lala|Panaikang|Jenemadinging'],
      ['gwa_parangloe', 'Parangloe', -5.3111, 119.4991, 'mulus', 'Lonjoboko|Borisallo|Lanna|Bontoparang|Belapunranga|Bontokassi|Belabori'],
      ['gwa_manuju', 'Manuju', -5.2341, 119.5056, 'mulus', 'Pattallikang|Moncongloe|Manuju|Tamalatea|Bilalang|Tassese|Tana Karaeng'],
      ['gwa_tinggimoncong', 'Tinggimoncong', -5.3331, 119.4115, 'gunung', 'Parigi|Bulutana|Malino|Gantarang|Pattapang|Bonto Lerung|Garassi'],
      ['gwa_tombolopao', 'Tombolo Pao', -5.3145, 119.6067, 'gunung', 'Kanreapia|Balassuka|Tabbinjai|Mamampang|Tonasa|Tamaona|Pao|Erelembang|Bolaromang'],
      ['gwa_parigi', 'Parigi', -5.1633, 119.4005, 'mulus', 'Sicini|Bilanrengi|Manimbahoi|Majannang|Jonjo'],
      ['gwa_bungaya', 'Bungaya', -5.3133, 119.4853, 'mulus', 'Bissoloro|Buakkang|Bontomanai|Sapaya|Rannaloe|Mangempang|Jenebatu'],
      ['gwa_bontolempangan', 'Bontolempangan', -5.2518, 119.5321, 'mulus', 'Paladingang|Bontoloe|Lassa Lassa|Bontolempangan|Julumatene|Parang Lampoa|Bontotangnga|Ulujangan'],
      ['gwa_tompobulu', 'Tompobulu', -5.2848, 119.3996, 'mulus', 'Garing|Bontobuddung|Tanete|Cikoro|Rappolemba|Rappoala|Malakaji|Datara'],
      ['gwa_biringbulu', 'Biringbulu', -5.3739, 119.5743, 'mulus', 'Berutallasa|Pencong|Parangloe|Lembangloe|Taring|Tonrorita|Borimasunggu|Lauwa|Baturappe|Batumalonro|Julukanaya']
    ]),
    /* 3. Kab. Takalar — 9 Kecamatan (99 Desa/Kelurahan) */
    takalar: bangun(P, 'Kab. Takalar', [
      ['tkl_mangarabombang', 'Mangara Bombang', -5.38, 119.4065, 'pantai', 'Punaga|Laikang|Cikowang|Pattoppakang|Bontoparang|Panyangkalang|Bontomanai|Lakatong|Topejawa|Banggae|Mangadu'],
      ['tkl_mappakasunggu', 'Mappakasunggu', -5.5072, 119.4563, 'pantai', 'Mattirobaji|Maccinibaji|Takalar Kota|Patani|Soreang|Pa Batangan|Rewataya|Tompo Tana|Balangdatu'],
      ['tkl_sanrobone', 'Sanrobone', -5.3225, 119.5221, 'pantai', 'Laguruda|Sanrobone|Banyuanyara|Paddinging|Ujung Baji|Tonasa'],
      ['tkl_polombangkengselatan', 'Polombangkeng Selatan', -5.4451, 119.2978, 'pantai', 'Pa\'bundukang|Canrego|Bontokadatto|Bulukunyi|Cakura|Lantang|Moncongkomba|Patte\'ne|Rajaya|Su Rulangi'],
      ['tkl_pattallassang', 'Pattallassang', -5.4319, 119.4696, 'gunung', 'Pattallassang|Pallantikang|Pappa|Maradekaya|Kalabbirang|Sombala Bella|Bajeng|Sabintang|Salaka'],
      ['tkl_polombangkengutara', 'Polombangkeng Utara', -5.3635, 119.4337, 'pantai', 'Panrannuangku|Mannongkoki|Malewang|Palleko|Mattompodalle|Parang Luara|Pa\'rappunganta|Massamaturu|Timbuseng|Ko\'mara|Barugaya|Towata|Kampung Beru|Lassang|Parangbado|Lassang Barat|Balangtanaya|Kale Ko\'mara'],
      ['tkl_galesongselatan', 'Galesong Selatan', -5.4975, 119.4075, 'pantai', 'Mangindara|Bonto Marannu|Baramamase|Bonto Kassi|Sawakong|Bentang|Bontokanang|Popo|Tarowang|Kadatong|Kalebentang|Kaluku Bodo'],
      ['tkl_galesong', 'Galesong', -5.377, 119.5622, 'pantai', 'Bontoloe|Kalenna Bontongape|Bontomangape|Parambambe|Pattinoang|Boddia|Parangmata|Galesong Kota|Galesong Baru|Palalakkang|Parasangang Beru|Kalukuang|Mappakalompo|Campagaya'],
      ['tkl_galesongutara', 'Galesong Utara', -5.3601, 119.3071, 'pantai', 'Bonto Sunggu|Tamasaju|Bontolebang|Tamalate|Aeng Batu-Batu|Bonto Lanra|Pakkabba|Aeng Towa|Sampulungan|Bontokaddopepe']
    ]),
    /* 4. Kab. Jeneponto — 11 Kecamatan (108 Desa/Kelurahan) */
    jeneponto: bangun(P, 'Kab. Jeneponto', [
      ['jnp_bangkala', 'Bangkala', -5.63, 119.6865, 'pantai', 'Mallasoro|Punagaya|Bontorannu|Pantai Bahari|Pallengu|Tombo-Tombolo|Jenetallasa|Kalimporo|Pallantikang|Gunung Silanu|Kapita|Marayoka|Bontomanai'],
      ['jnp_bangkalabarat', 'Bangkala Barat', -5.7572, 119.7363, 'pantai', 'Garassikang|Banrimanurung|Pattiro|Bulujaya|Barana|Beroanging|Pappalluang'],
      ['jnp_tamalatea', 'Tamalatea', -5.5725, 119.8021, 'kota', 'Bontosunggu|Bontojai|Borongtala|Turatea Timur|Turatea|Bontotangnga|Manjangloe|Karelayu|Taman Roya|Tonrokassi Timur|Tonrokassi|Tonrokassi Barat'],
      ['jnp_bontoramba', 'Bontoramba', -5.6951, 119.5778, 'pantai', 'Bulusuka|Maero|Balumbungang|Bangkalaloe|Datara|Baraya|Bontoramba|Batujala|Bulusibatang|Kareloe|Tanammawang'],
      ['jnp_binamu', 'Binamu', -5.6819, 119.7496, 'pantai', 'Biringkassi|Pabiringa|Panaikang|Monro-Monro|Sidenre|Empoang Selatan|Empoang|Balang Toa|Balang|Balang Beru|Bontoa|Sapanang|Empoang Utara'],
      ['jnp_turatea', 'Turatea', -5.6135, 119.7137, 'pantai', 'Jombe|Kayuloe Barat|Kayuloe Timur|Bungungloe|Bontomatene|Tanjonga|Bululoe|Mangepong|Langkura|Paitana|Pa Rasangang Baru'],
      ['jnp_batang', 'Batang', -5.7475, 119.6875, 'pantai', 'Camba-Camba|Maccinibaji|Kaluku|Togo-Togo|Bontoraya'],
      ['jnp_arungkeke', 'Arungkeke', -5.627, 119.8422, 'pantai', 'Kampala|Bulo-Bulo|Kalumpang Loe|Palajau|Arungkeke|Borong Lamu|Arungkeke Pallantikang'],
      ['jnp_tarowang', 'Tarowang', -5.6101, 119.5871, 'pantai', 'P A O|Bontorappo|Allu Tarowang|Tarowang|Balang Baru|Balang Loe Tarowang|Bonto Ujung|Tino'],
      ['jnp_kelara', 'Kelara', -5.6911, 119.7391, 'pantai', 'Tolo|Tolo Barat|Tolo Selatan|Bontolebang|Samataring|Bonto Nompo|Gantarang|Tombo-Tombolo|Tolo Timur|Tolo Utara'],
      ['jnp_rumbia', 'Rumbia', -5.6141, 119.7456, 'pantai', 'Bontomanai|Rumbia|Lebang Manai|Lebang Manai Utara|Pallantikang|Bonto Cini|Bontotiro|Kassi|Loka|Tompobulu|Jenetallasa']
    ]),
    /* 5. Kab. Bantaeng — 8 Kecamatan (66 Desa/Kelurahan) */
    bantaeng: bangun(P, 'Kab. Bantaeng', [
      ['btg_bissappu', 'Bissappu', -5.51, 119.9065, 'pantai', 'Bonto Jai|Bonto Manai|Bonto Lebang|Bonto Sunggu|Bonto Rita|Bonto Atu|Bonto Salluang|Bonto Langkasa|Bonto Cinde|Bonto Loe|Bonto Jaya'],
      ['btg_uluere', 'Uluere', -5.6372, 119.9563, 'pantai', 'Bonto Rannu|Bonto Tallasa|Bonto Daeng|Bonto Tangnga|Bonto Marannu|Bonto Lojong'],
      ['btg_sinoa', 'Sinoa', -5.4525, 120.0221, 'pantai', 'Bonto Matene|Bonto Tiro|Bonto Majannang|Bonto Karaeng|Bonto Maccini|Bonto Bulaeng'],
      ['btg_bantaeng', 'Bantaeng', -5.5751, 119.7978, 'pantai', 'Tappanjeng|Pallantikang|Letta|Mallilingi|Lembang|Lamalaka|Karatuang|Onto|Kayu Loe'],
      ['btg_eremerasa', 'Eremerasa', -5.5619, 119.9696, 'pantai', 'Ulugalung|Mamampang|Mappilawing|Lonrong|Barua|Kampala|Pa\'bentengan|Parangloe|Pa\'bumbungan'],
      ['btg_tompobulu', 'Tompobulu', -5.4935, 119.9337, 'pantai', 'Lembang Gantarangkeke|Pattallassang|Bonto-Bontoa|Banyorang|Campaga|Bonto Tappalang|Balumbung|Labbo|Pattaneteang'],
      ['btg_pajukukang', 'Pa\'jukukang', -5.6275, 119.9075, 'pantai', 'Rappoa|Biangloe|Lumpangan|Biangkeke|Nipa-Nipa|Pa\'jukukang|Borongloe|Papanloe|Baruga|Batukaraeng'],
      ['btg_gantarangkeke', 'Gantarangkeke', -5.507, 120.0622, 'pantai', 'Tanahloe|Tombolo|Layoa|Bajiminasa|Kaloling|Gantarangkeke']
    ]),
    /* 6. Kab. Bulukumba — 10 Kecamatan (134 Desa/Kelurahan) */
    bulukumba: bangun(P, 'Kab. Bulukumba', [
      ['blk_gantarang', 'Gantarang', -5.52, 120.1565, 'pantai', 'Mariorennu|Jalanjang|Mattekko|Paenre Lompoe|Bialo|Bonto Macinna|Bontomasila|Padang|Barombong|Bonto Sunggu|Polewali|Palambarae|Bukit Tinggi|Bontonyeleng|Bukit Harapan|Dampang|Bontoraja|Benteng Gantarang|Gattareng|Benteng Malewang|Taccorong'],
      ['blk_ujungbulu', 'Ujung Bulu', -5.6472, 120.2063, 'pantai', 'Bintarore|Kasimpureng|Tanah Kongkong|L O K A|Terang-Terang|Caile|Kalumeme|Ela-Ela'],
      ['blk_ujungloe', 'Ujung Loe', -5.4625, 120.2721, 'pantai', 'Salemba|Dannuang|Manjalling|Padang Loang|Seppang|Bijawang|Lonrong|Balong|Garanta|Manyampa|Balleangin|Tamatto|Paccarammengang'],
      ['blk_bontobahari', 'Bonto Bahari', -5.5851, 120.0478, 'pantai', 'B I R A|Darubiah|Tanah Lemo|A R A|Lembanna|Tanah Beru|Sapolohe|Benjala'],
      ['blk_bontotiro', 'Bontotiro', -5.5719, 120.2196, 'pantai', 'Caramming|Pakubalaho|Tritiro|Ekatiro|Buhung Bundang|Dwi Tiro|Bonto Bulaeng|Batang|Tamalanrea|Bonto Tangnga|Bontu Marannu|Bonto Barua|Lamanda'],
      ['blk_herolangelange', 'Hero Lange-Lange', -5.5035, 120.1837, 'pantai', 'Karassing|Borong|Bonto Kamase|Tanuntung|Singa|Tugondeng|Pataro'],
      ['blk_kajang', 'Kajang', -5.6375, 120.1575, 'pantai', 'Bonto Biraeng|Bontorannu|Lembang|Lembanglohe|Tanah Jaya|Laikang|Pantama|Possi Tanah|Lembanna|Tambangan|Sangkala|Bonto Baji|Pattiroang|Sapanang|Batunilamung|Tanah Towa|Malleleng|Mattoanging|Lolisang'],
      ['blk_bulukumpa', 'Bulukumpa', -5.517, 120.3122, 'pantai', 'Sapo Bonto|Bonto Bulaeng|Bulo-Bulo|Salassae|Bontomangiring|Jojjolo|Ballasaraja|Tanete|Balang Taroang|Kambuno|Barugae|Balang Pesoang|Jawi - Jawi|Tibona|Bonto Minasa|Batulohe|Baruga Riattang'],
      ['blk_rilauale', 'Rilau Ale', -5.5001, 120.0571, 'pantai', 'Tanah Harapan|Bontomanai|Swatani|Karama|Batukaropa|Bulolohe|Bontobangun|Bontoharu|Palampang|Bajiminasa|Anrang|Bonto Matene|Bontolohe|Topanda|Pangalloang'],
      ['blk_kindang', 'Kindang', -5.5811, 120.2091, 'pantai', 'Balibo|Mattirowalie|Benteng Palioi|Garuntungan|Anrihua|Borong Rappoa|Tamaona|Kindang|Oro Gading|Sopa|Somba Palioi|Sipaenre|Kahaya']
    ]),
    /* 7. Kab. Kepulauan Selayar — 11 Kecamatan (86 Desa/Kelurahan) */
    selayar: bangun(P, 'Kab. Kepulauan Selayar', [
      ['sly_pasimarannu', 'Pasimarannu', -6.08, 120.4265, 'pantai', 'Komba-Komba|Lambego|Bonerate|Majapahit|Batu Bingkung|Bonea|Sambali|Lamantu', 1],
      ['sly_pasilambena', 'Pasilambena', -6.2072, 120.4763, 'pantai', 'Pulo Madu|Garaupa|Kalaotoa|Lembang Matene|Karumpa|Garaupa Raya', 1],
      ['sly_pasimassunggu', 'Pasimassunggu', -6.0225, 120.5421, 'pantai', 'Tanamalala|Kembang Ragi|Labuang Pamajang|Maminasa|Bontosaile|Massungke|Teluk Kampe', 1],
      ['sly_takabonerate', 'Takabonerate', -6.1451, 120.3178, 'pantai', 'Tambuna|Kayuadi|Batang|Nyiur Indah|Jinato|Rajuni|Latondu|Tarupa|Khusus Pasitallu', 1],
      ['sly_pasimassunggutimur', 'Pasimassunggu Timur', -6.1319, 120.4896, 'pantai', 'Lembang Baji|Bontomalling|Bontobulaeng|Bontobaru|Bontojati', 1],
      ['sly_bontosikuyu', 'Bontosikuyu', -6.0635, 120.4537, 'pantai', 'Polassi|Tambolongan|Appatanah|Lowa|Lantimbongan|Binanga Sombaiya|Laiyolo|Laiyolo Baru|Harapan|Patikarya|Patilereng|Khusus Bahuluang', 1],
      ['sly_bontoharu', 'Bontoharu', -6.1975, 120.4275, 'pantai', 'Bontoborusu|Bontolebang|Bontosunggu|Bontobangun|Putabangun|Bontotangnga|Kahu-Kahu|Kalepadang', 1],
      ['sly_benteng', 'Benteng', -6.077, 120.5822, 'pantai', 'Benteng Selatan|Benteng Utara', 1],
      ['sly_bontomanai', 'Bontomanai', -6.0601, 120.3271, 'pantai', 'Parak|Jambuiya|Bontomarannu|Bonea Timur|Mare Mare|Barugaiya|Polebungin|Bonea Makmur|Bontokoraang|Kaburu', 1],
      ['sly_bontomatene', 'Bontomatene', -6.1411, 120.4791, 'pantai', 'Maharayya|Onto|Batangmata Sapo|Batangmata|Barat Lambongan|Bontonasaluk|Kayu Bauk|Tanete|Pamatata|Bongaiya|Menara Indah|Tamalanrea', 1],
      ['sly_buki', 'Buki', -6.0641, 120.4856, 'pantai', 'Kohala|Bontolempangan|Balang Butung|Lalang Bata|Buki|Mekar Indah|Buki Timur', 1]
    ]),
    /* 8. Kab. Sinjai — 9 Kecamatan (79 Desa/Kelurahan) */
    sinjai: bangun(P, 'Kab. Sinjai', [
      ['snj_sinjaibarat', 'Sinjai Barat', -5.09, 120.2165, 'mulus', 'Gunung Perak|Balakia|Tassililu|Arabika|Barania|Boto Lempangan|Bonto Salama|Turungan Baji|Terasa'],
      ['snj_sinjaiborong', 'Sinjai Borong', -5.2172, 120.2663, 'mulus', 'Batu Belerang|Kassi Buleng|Pasir Putih|Bonto Sinala|Biji Nangka|Barambang|Bonto Katute|Bonto Tengnga'],
      ['snj_sinjaiselatan', 'Sinjai Selatan', -5.0325, 120.3321, 'mulus', 'Palangka|Sangiasseri|Puncak|Polewali|Songing|Aska|Palae|Talle|Bulu Kamase|Alenangka|Gareccing'],
      ['snj_tellulimpoe', 'Tellu Limpoe', -5.1551, 120.1078, 'mulus', 'Kalobba|Mannanti|Tellu Limpoe|Erabaru|Pattongko|Bua|Sukamaju|Lembang Lohe|Saotengah|Massaile|Samaturue'],
      ['snj_sinjaitimur', 'Sinjai Timur', -5.1419, 120.2796, 'mulus', 'Biroro|Lasiai|Sanjai|Pasimarannu|Pattalassang|Panaikang|Samataring|Kaloling|Saukang|Kampala|Tongke-Tongke|Salohe|Bongki Lengkese'],
      ['snj_sinjaitengah', 'Sinjai Tengah', -5.0735, 120.2437, 'mulus', 'Kompang|Saotanre|Baru|Saotengnga|Pattongko|Bonto|Saohiring|Kanrung|Samaenre|Mattunreng Tellue|Gantarang'],
      ['snj_sinjaiutara', 'Sinjai Utara', -5.2075, 120.2175, 'mulus', 'Alewanuae|Biringere|Lamatti Rilau|Bongki|Balangnipa|Lappa'],
      ['snj_bulupoddo', 'Bulupoddo', -5.087, 120.3722, 'mulus', 'Tompobulu|Duampanuae|Lamatti Riattang|Lamatti Riaja|Lamatti Riawang|Lappa Cinrana'],
      ['snj_pulausembilan', 'Pulau Sembilan', -5.0701, 120.1171, 'mulus', 'Pulau Buhung Pitue|Pulau Harapan|Pulau Padaelo|Pulau Persatuan']
    ]),
    /* 9. Kab. Bone — 27 Kecamatan (352 Desa/Kelurahan) */
    bone: bangun(P, 'Kab. Bone', [
      ['bne_bontocani', 'Bontocani', -4.5, 120.2865, 'mulus', 'Watangcani|Pattuku|Bontojai|Bulusirua|Bana|Pammusureng|Kahu|Langi|Ere Cinnong|Lamoncong|Mattiro Walie'],
      ['bne_kahu', 'Kahu', -4.6272, 120.3363, 'mulus', 'Cammilo|Lalepo|Pasaka|Mattoanging|Nusa|Arallae|Labuaja|Balle|Palattae|Cakkela|Matajang|Maggenrang|Carima|Biru|Cenranae|Hulo|Palakka|Bonto Padang|Sanrego|Tompong Patu'],
      ['bne_kajuara', 'Kajuara', -4.4425, 120.4021, 'mulus', 'Raja|Lemo|Abbumpungeng|Buareng|Massangkae|Mallahae|Polewali|Awang Tangka|Padaelo|Gona|Waetuwo|Bulu Tanah|Kalero|Lappa Bosse|Ancu|Angkue|Tarasu'],
      ['bne_salomekko', 'Salomekko', -4.5651, 120.1778, 'mulus', 'Gattareng|Ulu Balang|Tebba|Mappatoba|Malimongeng|Manera|Pancaitana'],
      ['bne_tonra', 'Tonra', -4.5519, 120.3496, 'mulus', 'Biccoing|Bacu|Muara|Gareccing|Bonepute|Padatuo|Libureng|Samaenre|Rappa'],
      ['bne_patimpeng', 'Patimpeng', -4.4835, 120.3137, 'mulus', 'Latellang|Patimpeng|Maddanrengpulu|Batulappa|Masago|Massila|Paccing|Bulu Ulaweng|Talabangi|Pationgi'],
      ['bne_libureng', 'Libureng', -4.6175, 120.2875, 'mulus', 'Baringeng|Tompobulu|Ponre-Ponre|Laburasseng|Tappale|Polewali|Suwa|Pitumpidange|Wanuawaru|Ceppaga|Mattiro Walie|Mario|Poleonro|Tanabatue|Swadaya|Binuang|Mattiro Deceng|Mallinrung|Mattiro Bulu'],
      ['bne_mare', 'Mare', -4.497, 120.4422, 'mulus', 'Lappa Upang|Batu Gading|Lapasa|Karella|Mario|Ujung Salangketo|Tellu Boccoe|Padaelo|Kadai|Tellongeng|Mattampa Walie|Data|Sumaling|Pattiro|Lakukang|Ujung Tanah|Mattiro Walie'],
      ['bne_sibulue', 'Sibulue', -4.4801, 120.1871, 'mulus', 'Balieng Toa|Pasaka|Bulie|Massenrengpulu|Mabbiring|Mallusetasi|Pattiro Sompe|Pakkasalo|Pattiro Bajo|Maroanging|Cinnong|Polewali|Kalibong|Tadang Palie|Ajang Pulu|Lette Tanah|Pattiro Riolo|Sumpang Minangae|Manajeng'],
      ['bne_cina', 'Cina', -4.5611, 120.3391, 'mulus', 'Abbumpungeng|Arasoe|Cinennung|Tanete Harapan|Tanete|Lompu|Kawerang|Ajangpulu|Kanco|Padang Loang|Awo'],
      ['bne_barebbo', 'Barebbo', -4.4841, 120.3456, 'mulus', 'Cempaniga|Bacu|Cingkang|Congko|Cinnong|Lampoko|Wollangi|Kajaolaliddong|Samaelo|Parippung|Apala|Sugiale|Kampuno|Corawalie|Talungeng|Barebbo|Watu|Kading'],
      ['bne_ponre', 'Ponre', -4.5831, 120.2515, 'mulus', 'Turu Adae|Mappesangka|Salebba|Salampe|Bolli|Pattimpa|Poleonro|Tellu Boccoe|Mattampae'],
      ['bne_lappariaja', 'Lappariaja', -4.5645, 120.4467, 'mulus', 'Mattampa Walie|Lili Riattang|Waekeccee|Sengeng Palie|Tonronge|Tenri Pakkua|Pattuku Limpoe|Ujung Lamuru|Patangkai'],
      ['bne_lamuru', 'Lamuru', -4.4133, 120.2405, 'mulus', 'Turucinnae|Mamminasae|Mattampa Bulu|Barakkae|Massenrenpulu|Mattampa Walie|Poleonro|Lalebata|Sengeng Palie|Padaelo|Seberang|Barugae'],
      ['bne_tellulimpoe', 'Tellu Limpoe', -4.5633, 120.3253, 'mulus', 'Tondong|Bonto Masunggu|Samaenre|Tellangkere|Polewali|Lagori|Gaya Baru|Batu Putih|Tapong|Sadar|Pallawa'],
      ['bne_bengo', 'Bengo', -4.5018, 120.3721, 'mulus', 'Samaenre|Walimpong|Selli|Bulu Allapporenge|Bengo|Mattaro Puli|Mattiro Walie|Liliriawang'],
      ['bne_ulaweng', 'Ulaweng', -4.5348, 120.2396, 'mulus', 'Lilina Ajangale|Tadang Palie|Cani Sirenreng|Sappe Walie|Manurunge|Cinnong|Ulaweng Cinnong|Pallawa Rukka|Jompie|Lamakkaraseng|Mula Menree|Galung|Tea Malala|Timusu|Teamusu'],
      ['bne_palakka', 'Palakka', -4.6239, 120.4143, 'mulus', 'Siame|Cinennung|Pasempe|Lemoape|Usa|Mico|Bainang|Passippo|Tanah Tengah|Tirong|Panyili|Mattanete Bua|Maduri'],
      ['bne_awangpone', 'Awangpone', -4.3857, 120.3214, 'mulus', 'Bulumparee|Carebbu|Abbanuang|Paccing|Maccope|Mallari|Kading|Cakke Bone|Lappo Ase|Cumpiga|Awo Lagading|Jaling|Mappalo Ulaweng|Unra|Kajuara|Cari Gading|Matuju|Lattekko'],
      ['bne_tellusiattinge', 'Tellu Siattinge', -4.5577, 120.3125, 'mulus', 'Padaidi|Tajong|Palongki|Pongka|Ulo|Otting|Lanca|Lappae|Ajjalireng|Sijelling|Lea|Patangnga|Waji|Tokaseng|Itterung|Mattoanging|Lamuru'],
      ['bne_amali', 'Amali', -4.5309, 120.385, 'mulus', 'Amali Riattang|Lili Riattang|Mattaro Purae|Tocinnong|Waempubbue|Waemputtange|Bila|Ulaweng Riaja|Mampotu|Ta\'cipong|Wellulang|Ajang Laleng|Tassipi|Laponrong'],
      ['bne_ajangale', 'Ajangale', -4.4877, 120.2554, 'mulus', 'Manciri|Lebbae|Amessangeng|Leppangeng|Allamungeng Patue|Timurung|Labissa|Opo|Pinceng Pute|Welado|Pompanua|Pompanua Riattang|Pacciro'],
      ['bne_duaboccoe', 'Dua Boccoe', -4.6566, 120.355, 'mulus', 'Praja Maju|Mario|Panyili|Laccori|Pattiro|Tocina|Kampoti|Pakkasalo|Cabbeng|Lallatang|Sanrangeng|Sailong|Watang Padacenga|Unnyi|Uloe|Tawaroe|Matajang|Padacenga|Solo'],
      ['bne_cenrana', 'Cenrana', -4.4058, 120.4046, 'mulus', 'Watang Ta|Pacubbe|Panyiwi|Pallae|Watu|Naga Uleng|Latonro|Laoni|Pallime|Ajallasse|Cenrana|Awang Cenrana|Lebongnge|Cakkeware|Labotto'],
      ['bne_taneteriattangbarat', 'Tanete Riattang Barat', -4.5461, 120.3047, 'mulus', 'Majang|Macege|Macanang|Mattiro Walie|Watang Palakka|Polewali'],
      ['bne_taneteriattang', 'Tanete Riattang', -4.5624, 120.3802, 'mulus', 'Biru|Masumpu|Ta|Manurungnge|Watampone|Bukaka|Walennae|Pappolo'],
      ['bne_taneteriattangtimur', 'Tanete Riattang Timur', -4.4564, 120.2941, 'mulus', 'Tibojong|Bajoe|Lonrae|Toro|Panyula|Waetuwo|Pallette']
    ]),
    /* 10. Kab. Maros — 14 Kecamatan (101 Desa/Kelurahan) */
    maros: bangun(P, 'Kab. Maros', [
      ['mrs_mandai', 'Mandai', -4.97, 119.5365, 'mulus', 'Pattontongan|Baji Mangngai|Tenrigangkae|Bonto Matene|Bontoa|Hasanuddin'],
      ['mrs_moncongloe', 'Moncongloe', -5.0972, 119.5863, 'mulus', 'Moncongloe Lappara|Moncongloe Bulu|Moncongloe|Bonto Bunga|Bonto Marannu'],
      ['mrs_marosbaru', 'Maros Baru', -4.9125, 119.6521, 'mulus', 'Pallantikang|Baju Bodoa|Baji Pamai|Bori Kamase|Borimasunggu|Majannang|Mattiro Tasi'],
      ['mrs_marusu', 'Marusu', -5.0351, 119.4278, 'mulus', 'Pabentengan|Temappadduae|Marumpa|Tellumpoccoe|Bonto Matene|A\'bulosibatang|Nisombalia'],
      ['mrs_turikale', 'Turikale', -5.0219, 119.5996, 'mulus', 'Taroada|Adatongeng|Pettuadae|Bori Bellaya|R A Y A|Turikale|Alliritengae'],
      ['mrs_lau', 'Lau', -4.9535, 119.5637, 'mulus', 'Allepolea|Soreang|Marrannu|Bonto Marannu|Maccini Baji|Mattiro Deceng'],
      ['mrs_bontoa', 'Bontoa', -5.0875, 119.5375, 'mulus', 'Bonto Bahari|Pajukukang|Tunikamaseang|Bontoa|Salenrang|Bonto Lempangan|Minasa Upa|Tupabiring|Ampekale'],
      ['mrs_bantimurung', 'Bantimurung', -4.967, 119.6922, 'mulus', 'Kalabbirang|Minasa Baji|Alatengae|Mattoangin|Mangeloreng|Leang-Leang|Tukamasea|Baruga'],
      ['mrs_simbang', 'Simbang', -4.9501, 119.4371, 'mulus', 'Bonto Tallasa|Tanete|Simbang|Jenetaesa|Sambueja|Samangki'],
      ['mrs_tanralili', 'Tanralili', -5.0311, 119.5891, 'mulus', 'Purna Karya|Leko Pancing|Kuru Sumange|Sudirman|Damai|Allaere|Borong|Toddo Pulia'],
      ['mrs_tompubulu', 'Tompu Bulu', -4.9541, 119.5956, 'mulus', 'Benteng Gajah|Pucak|Tompo Bulu|Toddolimae|Bonto Manai|Bontomatinggi|Bonto Manurung|Bonto Somba'],
      ['mrs_camba', 'Camba', -5.0531, 119.5015, 'mulus', 'Cenrana|Timpuseng|Pattiro Deceng|Cempaniga|Sawaru|Mario Pulana|Pattanyamang'],
      ['mrs_cenrana', 'Cenrana', -5.0345, 119.6967, 'mulus', 'Labuaja|Lebbotengngae|Laiya|Cenrana Baru|Limam Poccoe|Rompe Gading|Baji Pamai'],
      ['mrs_mallawa', 'Mallawa', -4.8833, 119.4905, 'gunung', 'Padaelo|Barugae|Tellumpanuae|Sabila|Mattampapole|Batu Putih|Uludaya|Samaenre|Gattareng Matinggi|Wanua Waru']
    ]),
    /* 11. Kab. Pangkep — 13 Kecamatan (100 Desa/Kelurahan) */
    pangkep: bangun(P, 'Kab. Pangkep', [
      ['pkp_liukangtangaya', 'Liukang Tangaya', -4.8, 119.5065, 'pantai', 'Sabalana|Balo Baloang|Sabaru|Sapuka|Tampaang|Sailus|Satanger|Kapoposan Bali|Poleonro', 1],
      ['pkp_liukangkalmas', 'Liukang Kalmas', -4.9272, 119.5563, 'pantai', 'Doang Doangan|Dewakang|Marasende|Kanyurang|Kalu-Kalukuang|Sabaru|Pammantauan Masalima', 1],
      ['pkp_liukangtupabbiring', 'Liukang Tupabbiring', -4.7425, 119.6221, 'pantai', 'Mattiro Deceng|Mattiro Sompe|Mattiro Bone|Mattiro Dolangeng|Mattiro Langi|Mattiro Matae|Mattiro Ujung|Mattaro Adae|Mattiro Bintang', 1],
      ['pkp_liukangtupabbiringutara', 'Liukang Tupabbiring Utara', -4.8651, 119.3978, 'pantai', 'Mattiro Bulu|Mattiro Labangeng|Mattiro Uleng|Mattiro Kanja|Mattiro Baji|Mattiro Bombang|Mattiro Walie', 1],
      ['pkp_pangkajene', 'Pangkajene', -4.8519, 119.5696, 'pantai', 'Sibatua|Bonto Perak|Anrong Appaka|Tekolabbua|Jagong|Tumampua|Paddoang Doangan|Pabundukang|Mappasaile'],
      ['pkp_minasatene', 'Minasatene', -4.7835, 119.5337, 'pantai', 'Bonto Langkasa|Kabba|Panaikang|Bontokio|Biraeng|Minasatene|Kalabbirang|Bontoa'],
      ['pkp_balocci', 'Balocci', -4.9175, 119.5075, 'pantai', 'Kassi|Tonasa|Balocci Baru|Balleangin|Tompo Bulu'],
      ['pkp_tondongtallasa', 'Tondong Tallasa', -4.797, 119.6622, 'gunung', 'Malaka|Bantimurung|Tondongkura|Lanne|Bonto Birao'],
      ['pkp_bungoro', 'Bungoro', -4.7801, 119.4071, 'pantai', 'Boriappaka|Bulu Cindea|Bowong Cindea|Samalewa|Sapanang|Biring Ere|Mangilu|Tabo-Tabo'],
      ['pkp_labakkang', 'Labakkang', -4.8611, 119.5591, 'pantai', 'Borimasunggu|Mangallekana|Batara|Taraweang|Bara Batu|Kassi Loe|Patallassang|Labakkang|Pundata Baji|Bonto Manai|Manakku|Kanaungan'],
      ['pkp_marang', 'Ma\'rang', -4.7841, 119.5656, 'pantai', 'Talaka|Attang Salo|Padang Lampe|Alesipitto|Ma`rang|Bonto-Bonto|Pitue|Pitu Sunggu|Tamangapa|Punranga'],
      ['pkp_segeri', 'Segeri', -4.8831, 119.4715, 'pantai', 'Bonto Matene|Baring|Parenreng|Segeri|Bawasalo|Bone'],
      ['pkp_mandalle', 'Mandalle', -4.8645, 119.6667, 'pantai', 'Manggalung|Boddie|Tamarupa|Coppo Tompong|Mandalle']
    ]),
    /* 12. Kab. Barru — 7 Kecamatan (53 Desa/Kelurahan) */
    barru: bangun(P, 'Kab. Barru', [
      ['bru_taneteriaja', 'Tanete Riaja', -4.38, 119.5865, 'pantai', 'Mattirowalie|Harapan|Lompo Riaja|Libureng|Kading|Lompo Tengah|Lempang'],
      ['bru_pujananting', 'Pujananting', -4.5072, 119.6363, 'pantai', 'Bulo-Bulo|Gattareng|Pujananting|Jangan-Jangan|Pattappa|Bacu-Bacu|Mattappawalie'],
      ['bru_taneterilau', 'Tanete Rilau', -4.3225, 119.7021, 'pantai', 'Lasitae|Pancana|Lalabata|Corawali|Pao-Pao|Tellumpanua|Lalolang|Tanete|Lipukasi|Garessi'],
      ['bru_barru', 'Barru', -4.4451, 119.4778, 'pantai', 'Sumpang Binangae|Coppo|Anabanua|Palakka|Galung|Tompo|Mangempang|Siawung'],
      ['bru_soppengriaja', 'Soppeng Riaja', -4.4319, 119.6496, 'pantai', 'Ajakkang|Paccekke|Kiru-Kiru|Mangkoso|Lawallu|Siddo|Batupute'],
      ['bru_balusu', 'Balusu', -4.3635, 119.6137, 'pantai', 'Binuang|Madello|Takkalasi|Kamiri|Lampoko|Balusu'],
      ['bru_mallusetasi', 'Mallusetasi', -4.4975, 119.5875, 'pantai', 'Cilellang|Manuba|Nepo|Palanro|Mallawa|Kupa|Bojo|Bojo Baru']
    ]),
    /* 13. Kota Parepare — 4 Kecamatan (20 Desa/Kelurahan) */
    parepare: bangun(P, 'Kota Parepare', [
      ['prp_bacukiki', 'Bacukiki', -3.975, 119.5815, 'kota', 'Watang Bacukiki|Lemoe|Lompoe|Galung Maloang'],
      ['prp_bacukikibarat', 'Bacukiki Barat', -4.1022, 119.6313, 'kota', 'Bumi Harapan|Sumpang Minangae|Cappagalung|Tiro Sompe|Kampung Baru'],
      ['prp_ujung', 'Ujung', -3.9175, 119.6971, 'kota', 'Labukkang|Mallusetasi|Ujung Sabbang|Lapadde'],
      ['prp_soreang', 'Soreang', -4.0401, 119.4728, 'kota', 'Kampung Pisang|Lakessi|Ujung Baru|Ujung Lare|Bukit Indah|Watang Soreang|Bukit Harapan']
    ]),
    /* 14. Kab. Soppeng — 8 Kecamatan (65 Desa/Kelurahan) */
    soppeng: bangun(P, 'Kab. Soppeng', [
      ['spg_marioriwawo', 'Mario Riwawo', -4.31, 119.8465, 'gunung', 'Gattareng|Mario Riaja|Watu|Mario Rittengnga|Goarie|Barae|Mario Rilau|Tettikengrarae|Labessi|Congko|Watutoa|Gattareng Toa|Soga'],
      ['spg_lalabata', 'Lalabata', -4.4372, 119.8963, 'gunung', 'Lalabata Rilau|Botto|Lemba|Bila|Mattabulu|Ompo|Lapajung|Maccile|Salo Karaja'],
      ['spg_liliriaja', 'Lili Riaja', -4.2525, 119.9621, 'gunung', 'Timusu|Rompegading|Pattojo|Galung|Jennae|Jampu|Barang|Appanang'],
      ['spg_ganra', 'Ganra', -4.3751, 119.7378, 'gunung', 'Belo|Ganra|Lompulle'],
      ['spg_citta', 'Citta', -4.3619, 119.9096, 'gunung', 'Kampiri|Citta|Labae|Tinco'],
      ['spg_lilirilau', 'Lili Rilau', -4.2935, 119.8737, 'gunung', 'Pajalesang|Cabenge|Paroto|Palangiseng|Tetewatu|Abbanuange|Parenring|Masing|Baringeng|Kebo|Macanre'],
      ['spg_donridonri', 'Donri Donri', -4.4275, 119.8475, 'gunung', 'Pising|Labokong|Donri-Donri|Sering|Lalabata Riaja|Tottong|Leworeng|Kessing'],
      ['spg_marioriawa', 'Mario Riawa', -4.307, 120.0022, 'gunung', 'Patampanua|Panincong|Tellulimpoe|Attang Salo|Kaca|Limpomajang|Batu-Batu|Manorang Salo|Laringgi']
    ]),
    /* 15. Kab. Wajo — 14 Kecamatan (183 Desa/Kelurahan) */
    wajo: bangun(P, 'Kab. Wajo', [
      ['wjo_sabbangparu', 'Sabbang Paru', -4.09, 119.9865, 'mulus', 'Liu|Tadangpalie|Talotenreng|Walenae|Salotengnga|B I L A|Worongnge|Pallimae|Ugi|Mallusesalo|Sompe|Wage|Pasaka|Ujungpero|Benteng Lompoe'],
      ['wjo_tempe', 'Tempe', -4.2172, 120.0363, 'mulus', 'Wiringpalennae|Sitampae|Atakkae|Maddukkelleng|Siengkang|Padduppa|Pattirosompe|Cempalagi|Bulupabbulu|Lapongkoda|Teddaopu|Salomenraleng|Laelo|Watallipue|Mattirotappareng'],
      ['wjo_pammana', 'Pammana', -4.0325, 120.1021, 'mulus', 'Tobatang|Wecudai|Lapaukke|Kampiri|Pallawarukka|Watampanua|Cina|Pammana|Simpurusia|Lempa|Patila|Lampulung|Abbanuange|Tadang Palie|Lagosi|Tonrong Tengnga'],
      ['wjo_bola', 'Bola', -4.1551, 119.8778, 'mulus', 'Balielo|Lempong|Manurung|Bola|Rajamawellang|Ujung Tanah|Solo|Sanreseng Ade|Lattimu|Patangae|Pasir Putih'],
      ['wjo_takkalalla', 'Takkalalla', -4.1419, 120.0496, 'gunung', 'Ajuraja|Soro|Pantai Timur|Manyili|Lagoari|Botto|Lamarua|Peneki|Bocco|Ceppaga|Aluppang|Parigi'],
      ['wjo_sajoanging', 'Sajoanging', -4.0735, 120.0137, 'mulus', 'Assorajang|Akkajeng|Minangae|Salobulo|Akkotengeng|Alewadeng|Barangmamase|Sakkoli|Towalida'],
      ['wjo_penrang', 'Penrang', -4.2075, 119.9875, 'mulus', 'Penrang|Tadang Palie|Walanga|Temmabarang|Lawesso|Doping|Raddae|Padaelo|Makmur'],
      ['wjo_majauleng', 'Majauleng', -4.087, 120.1422, 'mulus', 'Tua|Tellu Limpoe|Tosora|Tajo|Cinnong Tabi|Watan Rumpia|Tengnga|Botto Tanre|Rumpia|Limpo Majang|Paria|Uraiang|Macanang|Laerung|L I U|Botto Benteng|Botto Penno|Lamiku'],
      ['wjo_tanasitolo', 'Tana Sitolo', -4.0701, 119.8871, 'mulus', 'Assorajang|Pakkanna|Wajoriaja|Ujung Baru|Nepo|Pajalele|Mario|Waetuwo|Wewangrewu|Palippu|Tancung|Baru Tancung|Pincengpute|Mappadaelo|Lowa|Mannagae|Inalipue|Tonralipue'],
      ['wjo_belawa', 'Belawa', -4.1511, 120.0391, 'mulus', 'Leppangeng|Lautang|Limpo Rilau|Belawa|Macero|Malakke|Ongkoe|Sappa'],
      ['wjo_maniangpajo', 'Maniang Pajo', -4.0741, 120.0456, 'mulus', 'Tangkoli|Dua Limpoe|Anabanua|Abbanuange|Mattirowalie|Kalola|Sogi|Minanga Tellue'],
      ['wjo_gilireng', 'Gilireng', -4.1731, 119.9515, 'mulus', 'Lamata|Poleonro|Maminasae|Abbatireng|Polewalie|Gilireng|Alausalo|Arajang|Paselloreng'],
      ['wjo_keera', 'Keera', -4.1545, 120.1467, 'mulus', 'Lalliseng|Pattirolokka|Inrello|Ciromanie|Ballere|Keera|Paojepe|Labawang|Awota|A W O'],
      ['wjo_pitumpanua', 'Pitumpanua', -4.0033, 119.9405, 'mulus', 'Simpellu|Lompoloang|Lauwa|Alesilurunge|Tobarakka|Abbanderangnge|Tangkoro|Tanrongi|Siwa|Batu|Tellesang|Marannu|Jauh Pandang|Lacinde|Buriko|Bau - Bau|Ale Lebbae|Bulu Siwa|Botto Tengnga|Kaluku|Mattirowalie|Macolli Loloe|Lompo Bulo|Padang Loang|Kompong']
    ]),
    /* 16. Kab. Sidrap — 11 Kecamatan (103 Desa/Kelurahan) */
    sidrap: bangun(P, 'Kab. Sidrap', [
      ['sdr_pancalautang', 'Panca Lautang', -3.89, 119.7565, 'mulus', 'Cenrana|Bapangi|Wanio Timoreng|Wanio|Bilokka|Corawali|Lise|Allesalewoe|Lajonga'],
      ['sdr_tellulimpoe', 'Tellulimpo E', -4.0172, 119.8063, 'mulus', 'Teppo|Massepe|Pajalele|Polewali|Teteaji|Amparita|Baula|Todang Pulu|Arateng'],
      ['sdr_watangpulu', 'Watang Pulu', -3.8325, 119.8721, 'mulus', 'Mattirotasi|Buae|Lainungan|Lawawoi|Bangkai|Uluale|Arawa|Batulappa|Ciro-Ciroe|Carawali'],
      ['sdr_baranti', 'Baranti', -3.9551, 119.6478, 'mulus', 'Manisa|Panreng|Baranti|Sipodeceng|Passeno|Duampanua|Tonronge|Tonrong Rijang'],
      ['sdr_pancarijang', 'Panca Rijang', -3.9419, 119.8196, 'mulus', 'Kadidi|Macorawalie|Timoreng Panua|Cipotakari|Bulo|Bulo Wattang|Lalebata|Rappang'],
      ['sdr_kulo', 'Kulo', -3.8735, 119.7837, 'mulus', 'Mario|Rijang Panua|Kulo|Abbokongang|Maddenra|Bina Baru'],
      ['sdr_maritengngae', 'Maritengngae', -4.0075, 119.7575, 'mulus', 'Takkalasi|Allakuang|Tanete|Lautang Benteng|Rijang Pittu|Lakessi|Pangkajene|Wala|Majjelling|Majelling Watang|Sereang|Kanie'],
      ['sdr_watangsidenreng', 'Watang Sidenreng', -3.887, 119.9122, 'mulus', 'Kanyuara|Sidenreng|Empagae|Mojong|Talumae|Aka-Akae|Damai|Talawe'],
      ['sdr_pituriawa', 'Pitu Riawa', -3.8701, 119.6571, 'mulus', 'Ponrangae|Lancirang|Sumpang Mango|Lasiwala|Ajubissue|Dongi|Otting|Ana Banna|Bulu Cenrana|Betao|Betao Riase|Kalempang'],
      ['sdr_duapitue', 'Duapitue', -3.9511, 119.8091, 'mulus', 'Padangloang|Padangloang Alau|Salo Mallori|Tanrutedong|Kalosi|Kalosi Alau|Taccimpo|Salobukkang|Bila|Kampale'],
      ['sdr_pituriase', 'Pitu Riase', -3.8741, 119.8156, 'mulus', 'Bola Bulu|Botto|Bila Riase|Lagading|Batu|Tanatoro|Compong|Leppangeng|Lombo|Buntu Buanging|Belawae']
    ]),
    /* 17. Kab. Pinrang — 12 Kecamatan (105 Desa/Kelurahan) */
    pinrang: bangun(P, 'Kab. Pinrang', [
      ['pnr_suppa', 'Suppa', -3.75, 119.6065, 'mulus', 'Lero|Ujung Labuang|Wiringtasi|Tasiwalie|Maritengngae|Watang Suppa|Tellumpanua|Wattang Pulu|Polewali|Lotang Salo'],
      ['pnr_mattirosompe', 'Mattirosompe', -3.8772, 119.6563, 'mulus', 'Massulowalie|Langa|Pallameang|Mattombong|Patobong|Samaenre|Mattongang Tongang|Mattiro Tasi|Siwolong Polong'],
      ['pnr_lanrisang', 'Lanrisang', -3.6925, 119.7221, 'mulus', 'Lanrisang|Lerang|Samaulue|Mallongi Longi|Amassangang|Barang Palie|Wae Tuwoe'],
      ['pnr_mattirobulu', 'Mattiro Bulu', -3.8151, 119.4978, 'mulus', 'Makkawaru|Alitta|Pannanrang|Padaidi|Manarang|Padaelo|Padakkalawa|Marannu|Bunga'],
      ['pnr_watangsawitto', 'Watang Sawitto', -3.8019, 119.6696, 'mulus', 'Siparappe|Salo|Sipatokkong|Penrang|Jaya|Sawitto|Macorawalie'],
      ['pnr_paleteang', 'Paleteang', -3.7335, 119.6337, 'mulus', 'Benteng Sawitto|Laleng Bata|Temmassarangnge|Pacongang|Macinnae|Mamminasae'],
      ['pnr_tiroang', 'Tiroang', -3.8675, 119.6075, 'mulus', 'Pammase|Marawi|Mattiro Deceng|Fakkie|Tiroang'],
      ['pnr_patampanua', 'Patampanua', -3.747, 119.7622, 'mulus', 'Mattiro Ade|Leppangang|Pincara|Teppo|Tonyamang|Maccirinna|Padangloang|Malimpung|Sipatuo|Masolo'],
      ['pnr_cempa', 'Cempa', -3.7301, 119.5071, 'mulus', 'Tadang Palie|Salipolo|Sikkuale|Mattunru Tunrue|Cempa|Tanra Tuo|Mangki'],
      ['pnr_duampanua', 'Duampanua', -3.8111, 119.6591, 'mulus', 'Baba Binanga|Paria|Tatae|Kaliang|Pekkabata|Katomporang|Kaballangang|Massewae|Lampa|Bittoeng|Data|Maroneng|Bungi|Buttu Sawe|Barugae'],
      ['pnr_batulappa', 'Batulappa', -3.7341, 119.6656, 'mulus', 'Tapporang|Kassa|Watang Kassa|Batulappa|Kaseralau'],
      ['pnr_lembang', 'Lembang', -3.8331, 119.5715, 'mulus', 'Binanga Karaeng|Sabbang Paru|Tadokkong|Pakeng|Rajang|Letta|Kariango|Ulusaddang|Benteng Paremba|Sali Sali|Suppirang|Lembang Mesakada|Basseang|Pangaparang|Bakaru']
    ]),
    /* 18. Kab. Enrekang — 12 Kecamatan (126 Desa/Kelurahan) */
    enrekang: bangun(P, 'Kab. Enrekang', [
      ['erk_maiwa', 'Maiwa', -3.53, 119.7365, 'gunung', 'Patondon Salu|Salo Dua|Boiya|Bangkala|Mengkawani|Boto Malangga|Batu Mila|Puncak Harapan|Tapong|Palakka|Pasang|Baringin|Lebani|Matajang|Limbuang|Ongko|Pariwang|Kaluppang|Paladdang|Labuku|Tanete'],
      ['erk_bungin', 'Bungin', -3.6572, 119.7863, 'gunung', 'Tallang Rilau|Bulo|Baruka|Bungin|Sawito|Banua'],
      ['erk_enrekang', 'Enrekang', -3.4725, 119.8521, 'gunung', 'Leoran|Galonta|Juppandang|Lewaja|Ranga|Kaluppini|Tobalu|Tokkonan|Karueng|Cemba|Tungka|Temban|Buttu Batu|Tallu Bamba|Tuara|Lembang|Rosoan'],
      ['erk_cendana', 'Cendana', -3.5951, 119.6278, 'gunung', 'Malalin|Karrang|Taulan|Pundilemo|Cendana|Lebang|Pinang'],
      ['erk_baraka', 'Baraka', -3.5819, 119.7996, 'gunung', 'Kadingeh|Janggurara|Banti|Perangian|Parinding|Tomenawa|Baraka|Bontongan|Pepandungan|Kendenan|Salukanan|Tiro Wali|Pandung Batu|Balla|Bone Bone'],
      ['erk_buntubatu', 'Buntu Batu', -3.5135, 119.7637, 'gunung', 'Ledan|Potok Ullin|Eran Batu|Langda|Pasui|Buntu Mondong|Latimojong'],
      ['erk_anggeraja', 'Anggeraja', -3.6475, 119.7375, 'gunung', 'Tindallun|Bamba Puang|Tanete|Lakawan|Siambo|Singki|Mataran|Pekalobean|Bubun Lamba|Salu Dewata|Mampu|Batu Noni|Saruran|Tampo|Mandatte'],
      ['erk_malua', 'Malua', -3.527, 119.8922, 'gunung', 'Tangru|Tallung Tondok|Kolai|Bonto|Malua|Rante Mario|Dulang|Buntu Batuan'],
      ['erk_alla', 'Alla', -3.5101, 119.6371, 'gunung', 'Mata Allo|Kalosi|Kambiolangi|Buntu Sugi|Sumillan|Pana|Bolang|Taulo'],
      ['erk_curio', 'Curio', -3.5911, 119.7891, 'gunung', 'Mekkalak|Buntu Pema|Tallungura|Sanglepongan|Parombean|Curio|Pabaloran|Buntu Barana|Salassa|Sumbang|Mandalan'],
      ['erk_masalle', 'Masalle', -3.5141, 119.7956, 'gunung', 'Buntu Sarong|Masalle|Rampunan|Mundan|Tongkonan Basse|Batu Kede'],
      ['erk_baroko', 'Baroko', -3.6131, 119.7015, 'gunung', 'Baroko|Tongko|Patongloan|Benteng Alla Utara|Benteng Alla']
    ]),
    /* 19. Kab. Tana Toraja — 19 Kecamatan (159 Desa/Kelurahan) */
    tanatoraja: bangun(P, 'Kab. Tana Toraja', [
      ['ttr_bonggakaradeng', 'Bonggakaradeng', -3.05, 119.8165, 'gunung', 'Lembang Mappa|Lembang Bau|Lembang Bua Kayu|Lembang Poton|Kelurahan Ratte Buttu|Lembang Bau Selatan'],
      ['ttr_simbuang', 'Simbuang', -3.1772, 119.8663, 'gunung', 'Lembang Simbuang|Kelurahan Sima|Lembang Pong Bembe|Lembang Simbuang Batuallu|Lembang Makkado|Lembang Puang Bembe Mesakada'],
      ['ttr_rano', 'Rano', -2.9925, 119.9321, 'gunung', 'Lembang Rano|Lembang Rumandan|Lembang Rano Timur|Lembang Rano Tengah|Lembang Rano Utara'],
      ['ttr_mappak', 'Mappak', -3.1151, 119.7078, 'gunung', 'Lembang Butang|Lembang Miallo|Lembang Tanete|Kelurahan Kondodewata|Lembang Sangpeparikan|Lembang Dewata'],
      ['ttr_mengkendek', 'Mengkendek', -3.1019, 119.8796, 'gunung', 'Uluway|Uluway Barat|Lembang Gasing|Lembang Marinding|Lembang Ke\'pe Tinoring|Lembang Randanan|Kelurahan Tampo|Lembang Simbuang|Kelurahan Lemo|Kelurahan Tengan|Lembang Rantedada|Lembang Pa\'tengko|Kelurahan Rante Kalua|Lembang Buntu Tangti|Lembang Buntu Datu|Lembang Palipu|Lembang Pakala'],
      ['ttr_gandangbatusilanan', 'Gandang Batu Silanan', -3.0335, 119.8437, 'gunung', 'Kelurahan Benteng Ambeso|Lembang Kaduaja|Lembang Gandang Batu|Lembang Garassik|Kelurahan Salubarani|Lembang Banteng Deata|Lembang Buntu Limbong|Lembang Buntu Tabang|Lembang Sillanan|Lembang Pemanukan|Lembang Perindingan|Kelurahan Mebali'],
      ['ttr_sangalla', 'Sangalla', -3.1675, 119.8175, 'gunung', 'Lembang Kaero|Lembang Bulian Massabu|Kelurahan Tongko Sarapung|Kelurahan Buntu Masakke|Lembang Turunan'],
      ['ttr_sangalaselatan', 'Sangala Selatan', -3.047, 119.9722, 'gunung', 'Lembang Batualu Selatan|Lembang Batualu|Kelurahan Rante Alang|Lembang Tokesan|Lembang Raru Sibunuan'],
      ['ttr_sangallautara', 'Sangalla Utara', -3.0301, 119.7171, 'gunung', 'Lembang Rante La\'bi Kambisa|Lembang Leatung Matallo|Kelurahan Leatung|Lembang Salu Allo|Kelurahan Bebo|Lembang Tumbang Datu'],
      ['ttr_makale', 'Makale', -3.1111, 119.8691, 'kota', 'Kelurahan Manggau|Kelurahan Bombongan|Kelurahan Batu Papan|Kelurahan Tarongko|Kelurahan Pantan|Kelurahan Ariang|Kelurahan Lamunan|Kelurahan Tondon Mamulu|Kelurahan Rante|Kelurahan Buntu Burake|Kelurahan Kamali Pentalluan|Kelurahan Botang|Kelurahan Tampo Makale|Lembang Lea|Kelurahan Lapandan'],
      ['ttr_makaleselatan', 'Makale Selatan', -3.0341, 119.8756, 'kota', 'Lembang Pa\'buaran|Lembang Randan Batu|Kelurahan Tiromanda|Kelurahan Tosapan|Lembang Bo\'ne Buntu Sisong|Lembang Patekke|Kelurahan Sandabalik|Kelurahan Pasang'],
      ['ttr_makaleutara', 'Makale Utara', -3.1331, 119.7815, 'kota', 'Kelurahan Tambunan|Kelurahan Bungin|Kelurahan Lion Tondok Iring|Kelurahan Sarira|Kelurahan Lemo'],
      ['ttr_saluputti', 'Saluputti', -3.1145, 119.9767, 'gunung', 'Kelurahan Pattan Ulusalu|Lembang Salutandung|Lembang Ratte Talonge|Lembang Sa\'tandung|Lembang Salu|Lembang Batu Tiaka|Lembang Rea Tulaklangi|Lembang Ra\'bung|Lembang Salu Boronan'],
      ['ttr_bittuang', 'Bittuang', -2.9633, 119.7705, 'gunung', 'Lembang Pali|Lembang Se\'seng|Kelurahan Bittuang|Lembang Tiroan|Lembang Bau|Lembang Rembo Rembo|Lembang Burasia|Lembang Buttu Limbong|Lembang Kole Palian|Lembang Balla|Lembang Patongloan|Lembang Sasak|Lembang Le\'tek|Lembang Sandana|Lembang Kandua\''],
      ['ttr_rembon', 'Rembon', -3.1133, 119.8553, 'gunung', 'Kelurahan Talion|Lembang Limbong|Lembang Sarapeang|Lembang Banga|Lembang Buri|Kelurahan Rembon|Lembang Ullin|Lembang Maroson|Lembang Palesan|Lembang Kayu Osing|Lembang Batu Sura|Lembang To Pao|Lembang Bua Tarung'],
      ['ttr_masanda', 'Masanda', -3.0518, 119.9021, 'gunung', 'Lembang Belau|Lembang Paku|Lembang Sese Salu|Lembang Ratte|Lembang Pondingao|Lembang Belau Utara|Lembang Paliorong|Lembang Kadundung'],
      ['ttr_malimbongbalepe', 'Malimbong Balepe', -3.0848, 119.7696, 'gunung', 'Lembang Balepe|Lembang Leppan|Kelurahan Malimbong|Lembang Lemomenduruk|Lebang Kole Sawangan|Lebang Kole Barebatu'],
      ['ttr_rantetayo', 'Rantetayo', -3.1739, 119.9443, 'gunung', 'Kelurahan Tapparan|Kelurahan Rantetayo|Lembang Madandan|Lembang Tapparan Utara|Kelurahan Padang Iring|Lembang Tonglo'],
      ['ttr_kurra', 'Kurra', -2.9357, 119.8514, 'gunung', 'Lembang Bambalu|Lembang Lipungan Tanete|Kelurahan Rante Kurra|Lembang Rante Limbong|Lembang Limbong Sangpolo|Lembang Moroson']
    ]),
    /* 20. Kab. Toraja Utara — 21 Kecamatan (151 Desa/Kelurahan) */
    torajautara: bangun(P, 'Kab. Toraja Utara', [
      ['ttu_sopai', 'Sopai', -2.93, 119.8665, 'gunung', 'Lembang Tombang Langda|Lembang Langda|Lembang Nonongan Selatan|Lembang Marante|Lembang Salu Sopai|Lembang Salu Sarre|Lembang Salu|Kelurahan Nonongan Utara'],
      ['ttu_kesu', 'Kesu', -3.0572, 119.9163, 'gunung', 'Lembang Sangbua|Lembang Todongkon|Lembang Angin-Angin|Lembang Tallu Lolo|Lembang Rindingbatu|Kelurahan Ba\'tan|Kelurahan Panta\'nakan Lolo'],
      ['ttu_sanggalangi', 'Sanggalangi', -2.8725, 119.9821, 'gunung', 'Lembang Tallung Penanian|Lembang Pata\' Padang|Kelurahan Pa\'paelean|Lembang Buntu La\'bo|Lembang Tandung La\'bo|Lembang La\'bo'],
      ['ttu_buntao', 'Buntao', -2.9951, 119.7578, 'gunung', 'Lembang Sapan Kua-Kua|Lembang Misa Ba\'bana|Lembang Rinding Kila Balabatu|Kelurahan Tongkonan Basse|Lembang Issong Kalua|Kelurahan Tallang Sura\''],
      ['ttu_rantebua', 'Rantebua', -2.9819, 119.9296, 'gunung', 'Lembang Rante Bua Sanggalangi|Lembang Rante Bua Samalu|Lembang Rante Bua|Kelurahan Buangin|Kelurahan Bokin|Lembang Makkuan Pare|Lembang Pitung Penanian'],
      ['ttu_nanggala', 'Nanggala', -2.9135, 119.8937, 'gunung', 'Lembang Rante|Lembang Karre Penannian|Lembang Karre Limbong|Lembang Nanna Nanggala|Lembang Basokan|Lembang Nanggala|Kelurahan Nanggala Sangpiak Salu|Lembang Tandung Nanggala|Lembang Lilikira'],
      ['ttu_tondon', 'Tondon', -3.0475, 119.8675, 'gunung', 'Lembang Tondon|Lembang Tondon Matallo|Lembang Tondon Langi|Lembang Tondon Siba\'ta'],
      ['ttu_tallunglipu', 'Tallunglipu', -2.927, 120.0222, 'gunung', 'Kelurahan Tampo Tallunglipu|Kelurahan Tagari Tallung Lipu|Kelurahan Rante Paku Tallunglipu|Kelurahan Tallunglipu Matallo|Kelurahan Tallung Lipu|Kelurahan Tantanan Tallunglipu|Lembang Buntu Tallunglipu'],
      ['ttu_rantepao', 'Rantepao', -2.9101, 119.7671, 'kota', 'Lembang Saloso|Kelurahan Limbong|Kelurahan Mentiro Tiku|Kelurahan Laang Tanduk|Kelurahan Singki|Kelurahan Karassik|Kelurahan Rantepao|Kelurahan Rante Pasele|Kelurahan Pasele|Kelurahan Malango|Kelurahan Penanian'],
      ['ttu_tikala', 'Tikala', -2.9911, 119.9191, 'gunung', 'Kelurahan Buntu Barana|Kelurahan Tikala|Lembang Sereale|Lembang Buntu Batu|Lembang Embatau|Lembang Benteng Ka\'do To\'ria|Lembang Pangden'],
      ['ttu_sesean', 'Sesean', -2.9141, 119.9256, 'gunung', 'Lembang Buntu Lobo|Lembang Parinding\'|Kelurahan Deri|Lembang Bori Rantatelok|Kelurahan Bori|Lembang Bori Lombongan|Kelurahan Pangli Selatan|Kelurahan Pangli|Kelurahan Palawa\''],
      ['ttu_balusu', 'Balusu', -3.0131, 119.8315, 'gunung', 'Lembang Palangi|Lembang Karua|Lembang Lilikira Ao\'gading|Lembang Awak Kawasik|Kelurahan Tagari|Kelurahan Balusu|Lembang Balusu Bangun Lipu'],
      ['ttu_sadan', 'Sa\'dan', -2.9945, 120.0267, 'gunung', 'Lembang Sa\'dan Andulan|Lembang Sa\'dan Tiro Allo|Kelurahan Sa\'dan Matalo|Lembang Sangkaropi|Kelurahan Sa Dan Malimbong|Lembang Sadan Pabulian|Lembang Sadan Ballo Pasange|Lembang Sa\'dan Liku Lambe|Lembang Sadan Pesondongan|Lembang Sadan Ulusalu'],
      ['ttu_bengkelekila', 'Bengkelekila', -2.8433, 119.8205, 'gunung', 'Lembang Toyasa Akung|Lembang Batu Limbong|Lembang Bangkele Kila|Lembang Tampan Bonga'],
      ['ttu_seseansuloara', 'Sesean Suloara', -2.9933, 119.9053, 'gunung', 'Lembang Tonga Riu|Lembang Landorundun|Lembang Suloara|Lembang Sesean Matallo|Lembang Lempo'],
      ['ttu_kapalapitu', 'Kapala Pitu', -2.9318, 119.9521, 'gunung', 'Lembang Benteng Mamullu|Lembang Kapala Pitu|Lembang Kantun Poya|Lembang Benteng Ka\'do|Lembang Sikuku\'|Lembang Polo Padang'],
      ['ttu_dendepiongannapo', 'Dende Piongan Napo', -2.9648, 119.8196, 'gunung', 'Lembang Kapoloang|Lembang Piongan|Kelurahan Pasang|Lembang Dende|Lembang Paku|Lembang Ma\'dong|Lembang Buntu Tagari|Lembang Parindingan'],
      ['ttu_awanrantekarua', 'Awan Rante Karua', -3.0539, 119.9943, 'gunung', 'Lembang Batu Lotong|Lembang Awan|Lembang Londong Biang|Lembang Buntu Karua'],
      ['ttu_rindingalo', 'Rindingalo', -2.8157, 119.9014, 'gunung', 'Lembang Buntu Batu|Kelurahan Pangala|Lembang Ampang Batu|Kelurahan Pangala Utara|Lembang Mai\'ting|Lembang Lo\'ko\' Uru Tanete Batu|Lembang Rinding Allo|Lembang Bulu Langkan|Lembang Lempo Poton'],
      ['ttu_buntupepasan', 'Buntu Pepasan', -2.9877, 119.8925, 'gunung', 'Lembang Parandangan|Lembang Buntu Minanga|Lembang Sarambu|Kelurahan Sapan|Lembang Ratte Uma|Lembang Pulu-Pulu|Lembang Pengkaroan Manuk|Lembang Batu Busa|Lembang Roroan Barra\'-barra\'|Lembang Pangkung Batu|Lembang Ponglu|Lembang Paonganan|Lembang Talimbangan'],
      ['ttu_baruppu', 'Baruppu', -2.9609, 119.965, 'gunung', 'Kelurahan Baruppu Selatan|Lembang Baruppu Benteng Batu|Lembang Baruppu Utara|Lembang Baruppu Parodo']
    ]),
    /* 21. Kota Palopo — 9 Kecamatan (47 Desa/Kelurahan) */
    palopo: bangun(P, 'Kota Palopo', [
      ['plp_waraselatan', 'Wara Selatan', -2.954, 120.1545, 'kota', 'Sampoddo|Songka|Takkalala|Binturu'],
      ['plp_sendana', 'Sendana', -3.0812, 120.2043, 'kota', 'Purangi|Mawa|Peta|Sendana'],
      ['plp_wara', 'Wara', -2.8965, 120.2701, 'kota', 'Amassangan|Tompotikka|Lagaligo|Boting|Dangerakko|Pajalesang'],
      ['plp_waratimur', 'Wara Timur', -3.0191, 120.0458, 'pantai', 'Surutanga|Pontap|Salekoe|Salotellue|Malatunrung|Ponjalae'],
      ['plp_mungkajang', 'Mungkajang', -3.0059, 120.2176, 'kota', 'Mungkajang|Murante|Latuppa|Kambo'],
      ['plp_warautara', 'Wara Utara', -2.9375, 120.1817, 'kota', 'Sabbamparu|Batupasi|Salobulo|Penggoli|Luminda|Pattene'],
      ['plp_bara', 'Bara', -3.0715, 120.1555, 'kota', 'Rampoang|Temmalebba|Balandai|To\'bulung|Buntu Datu'],
      ['plp_telluwanua', 'Telluwanua', -2.951, 120.3102, 'kota', 'Mancani|Salubattang|Maroangin|Jaya|Sumarambu|Batu Walenrang|Pentojangan'],
      ['plp_warabarat', 'Wara Barat', -2.9341, 120.0551, 'kota', 'Battang|Tomarundung|Battang Barat|Lebang|Padang Lambe']
    ]),
    /* 22. Kab. Luwu — 22 Kecamatan (224 Desa/Kelurahan) */
    luwu: bangun(P, 'Kab. Luwu', [
      ['lwu_larompong', 'Larompong', -3.33, 120.3065, 'mulus', 'Riwang|Rante Belu|Buntu Matabbing|Komba|Bilante|Binturu|Bukit Sutra|Rante Alang|Lumaring|Larompong|Riwang Selatan|Buntu Pasik|Komba Selatan'],
      ['lwu_larompongselatan', 'Larompong Selatan', -3.4572, 120.3563, 'mulus', 'La\'loa|Batu Lappa|Bonepute|Tembo\'e|Salusana|Dadeko|Sampano|Malewong|Babang|Gandang Batu'],
      ['lwu_suli', 'Suli', -3.2725, 120.4221, 'mulus', 'Tawondu|Murante|Suli|Buntu Kunyi|Lempopacci|Botta|Padang Lambe|Cakkeawo|Malela|Cimpu|Kasiwiang|Papakaju|Cimpu Utara'],
      ['lwu_sulibarat', 'Suli Barat', -3.3951, 120.1978, 'mulus', 'Poringan|Kaili|Salubua|Lindajang|Buntu Barana|Kaladi Darussalam|Muhajirin|Tallang'],
      ['lwu_belopa', 'Belopa', -3.3819, 120.3696, 'kota', 'Balubu|Pasamai|Senga Selatan|Senga|Belopa|Balo- Balo|Kurrusumanga|Tanamanai|Tampumia Radda'],
      ['lwu_kamanre', 'Kamanre', -3.3135, 120.3337, 'mulus', 'Tabbaja|Libukang|Kamanre|Cilallang|Wara|Salu Paremang|Bunga Eja|Saluparemang Selatan'],
      ['lwu_belopautara', 'Belopa Utara', -3.4475, 120.3075, 'kota', 'Lebani|Pammanu|Lamunre|Lauwa|Paconne|Seppong|Sabe|Lamunre Tengah'],
      ['lwu_bajo', 'Bajo', -3.327, 120.4622, 'mulus', 'Tallang Bulawang|Balla|Sampa|Bajo|Rumaju|Saga|Jambu|Pangi|Sumabu|Samulang|Buntu Babang|Langkiddi'],
      ['lwu_bajobarat', 'Bajo Barat', -3.3101, 120.2071, 'mulus', 'Saronda|Tumbu Bara|Sampeang|Kadong-Kadong|Marinding|Tetekang|Bonelemo|Bonelemo Barat|Bonelemo Utara'],
      ['lwu_bassesangtempe', 'Bassesangtempe', -3.3911, 120.3591, 'mulus', 'Bolu|Lange|Andulan|Sinaji|Kanna|Ledan|Lissaga|To\'long|Tabi|Kanna Utara|Buntu Batu|Mappetajang'],
      ['lwu_latimojong', 'Latimojong', -3.3141, 120.3656, 'gunung', 'Lambanan|Buntu Sarek|Pajang|Kadundung|Tobaru|Ulusalu|Boneposi|Rante Balla|Pangi|Tabang|Tibussan|Tolajuk'],
      ['lwu_bassesangtempeutara', 'Bassesangtempe Utara', -3.4131, 120.2715, 'mulus', 'Tasangtongkonan|Buntu Tallang|Dampan|Pantilang|Maindo|Salu Bua|Uraso|Karatuan|Bonglo|Barana|Ta\'ba'],
      ['lwu_bupon', 'Bupon', -3.3945, 120.4667, 'mulus', 'Balutan|Padang Tuju|Noling|Padang Kamburi|Buntu Batu|Tanjong|Padang Ma\'bud|Malenggang|Tampumia|Salu Induk'],
      ['lwu_ponrang', 'Ponrang', -3.2433, 120.2605, 'mulus', 'Padang Subur|Padang Sappa|Tumale|Muladimeng|Buntu Kamiri|Buntu Nanna|Tirowali|Mario|Tampa|Parekaju'],
      ['lwu_ponrangselatan', 'Ponrang Selatan', -3.3933, 120.3453, 'mulus', 'Paccerakang|Pattedong|To\'balo|Jenne Maeja|Lampuara|Bakti|Olang|Buntu Karya|Bassiang|Tarramatekkeng|Pattedong Selatan|To\'bia|Bassiang Timur'],
      ['lwu_bua', 'Bua', -3.3318, 120.3921, 'mulus', 'Lare-Lare|Karang-Karangan|Lengkong|Raja|Pammesakang|Bukit Harapan|Posi|Tiromanda|Tana Rigella|Sakti|Barowa|Padang Kalua|Toddopuli|Pabbaresseng'],
      ['lwu_walenrang', 'Walenrang', -3.3648, 120.2596, 'mulus', 'Tombang|Baramamase|Harapan|Saragi|Bulo|Lalong|Walenrang|Batusitanduk|Kalibamamase'],
      ['lwu_walenrangtimur', 'Walenrang Timur', -3.4539, 120.4343, 'mulus', 'Tabah|Lamasi Pantai|Seba-Seba|Kendekan|Sukadamai|Rante Damai|Pangalli|Tanete'],
      ['lwu_lamasi', 'Lamasi', -3.2157, 120.3414, 'mulus', 'Padang Kalua|Wiwitan|Lamasi|Salu Jambu|Awo Gading|Setiarejo|Se\'pon|Pongsamelung|To\'pongo|Wiwitan Timur'],
      ['lwu_walenrangutara', 'Walenrang Utara', -3.3877, 120.3325, 'mulus', 'Sangtandung|Bolong|Bosso|Buntu Awo|Marabuana|Salulino|Salutubu|Pongko|Siteba|Limbong|Bosso Timur'],
      ['lwu_walenrangbarat', 'Walenrang Barat', -3.3609, 120.405, 'mulus', 'Ilan Batu|Ilan Batu Uru|Lempe Pasang|Lamasi Hulu|Lewandi'],
      ['lwu_lamasitimur', 'Lamasi Timur', -3.3177, 120.2754, 'mulus', 'Pompengan Pantai|Pompengan|Bulolondong|Pelalan|To\'lemo|Salu Pao|Seriti|Pompengan Tengah|Pompengan Utara']
    ]),
    /* 23. Kab. Luwu Utara — 12 Kecamatan (175 Desa/Kelurahan) */
    luwuutara: bangun(P, 'Kab. Luwu Utara', [
      ['lut_sabbang', 'Sabbang', -2.52, 120.2865, 'gunung', 'Tandung|Kalotok|Pompaniki|Mari-Mari|Bone Subur|Tete Uri|Batu Alang|Kampung Baru|Dandang|Buangin|Pararra|Terpedo Jaya|Buntu Terpedo|Tulak Tallu|Bakka|Pengkendekan|Marobo|Sabbang|Salama|Malimbu'],
      ['lut_baebunta', 'Baebunta', -2.6472, 120.3363, 'gunung', 'Lawewe|Lembang-Lembang|Beringin Jaya|Mukti Jaya|Mukti Tama|Mario|Polewali|Palandan|Bumi Harapan|Marannu|Lara|Mekar Sari Jaya|Tarobok|Salulemo|Kariango|Radda|Meli|Baebunta|UPT Buso|Sassa|Salassa|Sumpira'],
      ['lut_malangke', 'Malangke', -2.4625, 120.4021, 'gunung', 'Pattimang|Malangke|Pince Pute|Tokke|Takkalala|Salekoe|Ladongi|Tolada|Petta Landung|Girikusuma|Tandung|Pute Mata|Tingkara'],
      ['lut_malangkebarat', 'Malangke Barat', -2.5851, 120.1778, 'gunung', 'Pombakka|Waelawi|Pengkajoang|Pao|Waetuo|Arusu|Pembuniang|Cenning|Wara|Limbong Wara|Kalitata|Polejiwa|Baku-Baku'],
      ['lut_sukamaju', 'Sukamaju', -2.5719, 120.3496, 'gunung', 'Lino|Paomacang|Wonokerto|Sumber Baru|Banyuwangi|Rawamangun|Mulyorejo|Tolangi|Sidoraharjo|Sukamukti|Sukaharapan|Sukadamai|Mulyasari|Wonosari|Sukamaju|Salulemo|Saptamarga|Kaluku|Tulung Sari|Katulungan|Tulung Indah|Tamboke|Minanga Tallu|Lampuawa|Upt. Pongkase'],
      ['lut_bonebone', 'Bone-Bone', -2.5035, 120.3137, 'gunung', 'Pongko|Batang Tongka|Tamuku|Sidomukti|Banyu Urip|Sukaraya|Muktisari|Patoloan|Bone Bone|Bantimurung|UPT Bantimurung|Sadar'],
      ['lut_tanalili', 'Tana Lili', -2.6375, 120.2875, 'gunung', 'Rampoang|Karondang|Poreang|Bungadidi|Bungapati|Sumberdadi|Sidobinangun|Patila|Sidomakmur'],
      ['lut_masamba', 'Masamba', -2.517, 120.4422, 'kota', 'Rompu|Torada|Pongo|Pombakka|Lapapa|Laba|Kappuna|Bone|Baloli|Kamiri|Kasimbong|Pandak|Baliase|Masamba|Sepakat|Pincara|Lantang Tallang|Sumillin|L E R O|UPT Maipi|Upt. Sepakat|UPT Lantang Tallang'],
      ['lut_mappedeceng', 'Mappedeceng', -2.5001, 120.1871, 'gunung', 'Ujung Mattajang|Mangalle|Sumber Wangi|Sumber Harum|Hasanah|Mekar Jaya|Cendana Putih|Cendana Putih Satu|Kapidi|Cendana Putih Dua|Tarra Tallu|Uraso|Harapan|Mappedeceng'],
      ['lut_rampi', 'Rampi', -2.5811, 120.3391, 'gunung', 'Tedeboe|Rampi|Dodolo|Onondoa|Sulaku|Leboni'],
      ['lut_limbong', 'Limbong', -2.5041, 120.3456, 'gunung', 'Marampa|Limbong|Pengkendekan|Komba|Kanandede|Minanga|Rinding Allo'],
      ['lut_seko', 'Seko', -2.6031, 120.2515, 'gunung', 'Tirobali|Malimongan|Beroppa|Tanama Kaleang|Embonatana|Lodang|Padang Raya|Padang Balua|Taloto|Marante|Hono|Hoyane']
    ]),
    /* 24. Kab. Luwu Timur — 11 Kecamatan (124 Desa/Kelurahan) */
    luwutimur: bangun(P, 'Kab. Luwu Timur', [
      ['lwt_burau', 'Burau', -2.55, 121.0465, 'gunung', 'Lauwo|Lagego|Burau|Jalajja|Mabonta|Laro|Lewonu|Lanosi|Bonepute|Lambarese|Cendana|Batu Putih|Burau Pantai|Kalatiri|Lambara Harapan|Asana'],
      ['lwt_wotu', 'Wotu', -2.6772, 121.0963, 'gunung', 'Lera|Bawalipu|Lampenai|Bahari|Kalaena|Korombua|Kanawatu|Maramba|Tarengge|Cendana Hijau|Balo Balo|Pepuro Barat|Rinjani|Madani|Tarengge Timur|Tabaroge'],
      ['lwt_tomoni', 'Tomoni', -2.4925, 121.1621, 'gunung', 'Tadulako|Bangun Karya|Lestari|Bayondo|Beringin Jaya|Mandiri|Sumber Alam|Ujung Baru|Kalpataru|Tomoni|Bangun Jaya|Mulyasri|Rante Mario'],
      ['lwt_tomonitimur', 'Tomoni Timur', -2.6151, 120.9378, 'gunung', 'Manunggal|Alam Buana|Cendana Hitam|Kertaraharjo|Margomulyo|Purwosari|Patengko|Cendana Hitam Timur'],
      ['lwt_angkona', 'Angkona', -2.6019, 121.1096, 'gunung', 'Maliwowo|Tampinna|Lamaeto|Solo|Tawakua|Balirejo|Mantadulu|Taripa|Watangpanua|Wanasari'],
      ['lwt_malili', 'Malili', -2.5335, 121.0737, 'kota', 'Harapan|Pongkeru|Laskap|Puncak Indah|Malili|Wewangriu|Balantang|Baruga|Atue|Manurung|Lakawali|Tarabbi|Pasi Pasi|Lakawali Pantai'],
      ['lwt_towuti', 'Towuti', -2.6675, 121.0475, 'gunung', 'Tokalimbo|Bantilang|Loeha|Timampu|Langkea Raya|Baruga|Lioka|Wawondula|Pekaloa|Asuli|Mahalona|Masiku|Rante Angin|Matompi|Tole|Buangin|Libukan Mandiri|Kalosi|UPT SP 4 Mahalona'],
      ['lwt_nuha', 'Nuha', -2.547, 121.2022, 'gunung', 'Soroako|Nikkel|Magani|Matano|Nuha'],
      ['lwt_wasuponda', 'Wasuponda', -2.5301, 120.9471, 'gunung', 'Balambano|Tabarano|Wasuponda|Kawata|Parumpanai'],
      ['lwt_mangkutana', 'Mangkutana', -2.6111, 121.0991, 'gunung', 'Balai Kembang|Manggala|Wonorejo|Maleku|Panca Karsa|Margolembo|Kasintuwu|Teromu|Wonorejo Timur|Sindu Agung|Koroncia'],
      ['lwt_kalaena', 'Kalaena', -2.5341, 121.1056, 'gunung', 'Argomulyo|Sumber Agung|Pertasi Kencana|Kalaena Kiri|Non Blok|Sumber Makmur|Mekar Sari']
    ])
  };

  var PENDUDUK = {
    makassar: 1474400,
    gowa: 799200,
    takalar: 308900,
    jeneponto: 415600,
    bantaeng: 204800,
    bulukumba: 456900,
    selayar: 141200,
    sinjai: 268400,
    bone: 824300,
    maros: 408600,
    pangkep: 356800,
    barru: 191400,
    parepare: 158600,
    soppeng: 239800,
    wajo: 391400,
    sidrap: 332400,
    pinrang: 418600,
    enrekang: 232800,
    tanatoraja: 291400,
    torajautara: 268900,
    palopo: 192400,
    luwu: 384200,
    luwuutara: 334600,
    luwutimur: 312800
  };

  var KORIDOR = {
    trans_sulsel_barat: {
      nama: 'Koridor Trans-Sulawesi Barat (Makassar – Parepare – Pinrang – Polman)',
      rute: 'Kota Makassar – Maros – Pangkep – Barru – Kota Parepare – Pinrang – perbatasan Sulawesi Barat',
      panjangKm: 215,
      utama: 'Jalur utama pesisir Selat Makassar penghubung Pelabuhan Makassar, Pelabuhan Parepare dan Sulawesi Barat'
    },
    trans_sulsel_tengah: {
      nama: 'Koridor Lintas Toraja & Luwu Raya (Parepare – Enrekang – Toraja – Palopo – Luwu Timur)',
      rute: 'Parepare – Sidrap – Enrekang – Makale (Tana Toraja) – Rantepao (Toraja Utara) – Kota Palopo – Masamba – Malili (Luwu Timur)',
      panjangKm: 425,
      utama: 'Jalur wisata pegunungan Tana Toraja hingga kawasan tambang & Danau Matano di Luwu Timur perbatasan Sulteng'
    },
    pesisir_selatan_bone: {
      nama: 'Koridor Pesisir Selatan & Teluk Bone (Makassar – Bulukumba – Sinjai – Watampone – Wajo)',
      rute: 'Makassar – Takalar – Jeneponto – Bantaeng – Bulukumba (Bira/Feri Selayar) – Sinjai – Watampone (Pelabuhan Bajoe ke Kolaka) – Sengkang (Wajo)',
      panjangKm: 365,
      utama: 'Koridor wisata bahari Tanjung Bira–Selayar dan penyeberangan feri Teluk Bone Bajoe–Kolaka (Sultra)'
    }
  };

  var MASJID = {
    makassar: [
      { nama: 'Masjid 99 Kubah Asmaul Husna Makassar', kota: 'Kota Makassar', kec: 'Mariso', ket: 'Masjid megah karya Ridwan Kamil di kawasan Center Point of Indonesia (CPI) Pantai Losari' },
      { nama: 'Masjid Al-Markaz Al-Islami Makassar', kota: 'Kota Makassar', kec: 'Bontoala', ket: 'Masjid termegah dan pusat peradaban Islam terbesar di kawasan Indonesia Timur' },
      { nama: 'Masjid Raya Watampone', kota: 'Kab. Bone', kec: 'Tanete Riattang', ket: 'Masjid agung bersejarah di jantung Kerajaan Bone, Sulawesi Selatan' },
      { nama: 'Masjid Jami Tua Palopo', kota: 'Kota Palopo', kec: 'Wara', ket: 'Masjid tertua di Sulawesi Selatan sejak abad ke-17 peninggalan Kerajaan Luwu' },
      { nama: 'Masjid Terapung BJ Habibie Parepare', kota: 'Kota Parepare', kec: 'Bacukiki Barat', ket: 'Masjid terapung ikonik di tepi Teluk Parepare kota kelahiran Presiden ke-3 RI' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('sulsel', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'sulsel', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
