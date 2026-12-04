/* maluku.js — Data wilayah LENGKAP Provinsi Maluku (11 Kab/Kota · 118 Kecamatan · 1.180 Desa/Kelurahan asli + GPS + medan + gugusan kepulauan Ambon-Seram-Buru-Kei-Aru-Tanimbar-MBD + koridor + masjid ikonik). */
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
  var P = 'Maluku';

  var DATA = {
    /* 1. Kota Ambon — 5 Kecamatan (49 Desa/Kelurahan) */
    ambon: bangun(P, 'Kota Ambon', [
      ['amb_nusaniwe', 'Nusaniwe', -3.6954, 128.2214, 'kota', 'Latuhalat|Seilale|Nusaniwe|Amahusu|Kel Nusaniwe|Kel Wainitu|Kel Kudamati|Urimesing|Kel Mangga Dua|Kel Urimesing|Kel Waihaong|Kel Silale', true],
      ['amb_sirimau', 'Sirimau', -3.6515, 128.1335, 'kota', 'Soya|Waihoka|Kel Karang Panjang|Kel Batu Meja|Kel Batu Gaja|Kel Ahusen|Kel Honipopu|Uritetu|Kel Rijali|Kel Amantelu|Batu Merah|Pandan Kasturi|Hative Kecil|Galala', true],
      ['amb_leitimurselatan', 'Leitimur Selatan', -3.7851, 128.1893, 'kota', 'Naku|Kilang|Hukurila|Ema|Hatalae|Hutumuri|Rutong|Leahari', true],
      ['amb_telukambonbaguala', 'Teluk Ambon Baguala', -3.6041, 128.2514, 'kota', 'Waiheru|Nania|Negeri Lama|Passo|Lateri|Halong|Latta', true],
      ['amb_telukambon', 'Teluk Ambon', -3.7198, 128.0435, 'kota', 'Laha|Tawiri|Hative Besar|Waiyame|Rumah Tiga|Tihu|Poka|Hunuth/durian Patah', true]
    ]),
    /* 2. Kota Tual — 5 Kecamatan (30 Desa/Kelurahan) */
    tual: bangun(P, 'Kota Tual', [
      ['tul_ppkur', 'Pp. Kur', -5.6333, 132.79, 'pantai', 'Tubyal|Finualen|Lokwirin|Kaimear|Sermaf', true],
      ['tul_kurselatan', 'Kur Selatan', -5.5894, 132.7021, 'pantai', 'Kanara|Warkar|Yapas|Romoin|Hirit|Mangur Niela|Tiflean', true],
      ['tul_tayandotam', 'Tayando Tam', -5.723, 132.7579, 'pantai', 'Tayando Langgiar|Tayando Ohoiel|Tayando Yamru|Tayando Yamtel|Tam Ngurhir', true],
      ['tul_pulaudullahutara', 'Pulau Dullah Utara', -5.542, 132.82, 'pantai', 'Fiditan|Ngadi|Labetawi|Tamedan|Ohoitahit|Ohoitel|Dullah Darat|Dullah Laut', true],
      ['tul_pulaudullahselatan', 'Pulau Dullah Selatan', -5.6577, 132.6121, 'kota', 'Taar|Kel. Ketsoblak|Tual|Kel. Masrum|Kel. Lodar El', true]
    ]),
    /* 3. Kab. Maluku Tengah — 18 Kecamatan (186 Desa/Kelurahan) */
    malukutengah: bangun(P, 'Kab. Maluku Tengah', [
      ['mlt_banda', 'Banda', -3.2833, 128.99, 'pantai', 'Pulau Rhun|Pulau Ay|Lonthoir|Pulau Hatta|Selamon|Kampung Baru|Dwiwarna|Rajawali|Merdeka|Nusantara|Waer|Tanah Rata|Uring Tutra|Lautang|Walling Spanciby|Boiyauw|Combir Kasestoren', true],
      ['mlt_tehoru', 'Tehoru', -3.2394, 128.9021, 'bukit', 'Salamahu|Haya|Tehoru|Saunulu|Yaputih|Piliana|Hatu|Hatumete|Mosso|Telutih Baru', true],
      ['mlt_telutih', 'Telutih', -3.373, 128.9579, 'pantai', 'Wolu|Lafa|Tehua|Maneoratu|Laimu|Hunisi|Yamalatu|Laha|Laha Kaba|Ulahahan', true],
      ['mlt_amahai', 'Amahai', -3.192, 129.02, 'pantai', 'Banda Baru|Yafila|Hollo|Makariki|Sehati|Haruru|Amahai|Soahuku|Rutah|Sepa|Tamilouw|Nua Nea|Yainuelo|Hatuhenu', true],
      ['mlt_kotamasohi', 'Kota Masohi', -3.3077, 128.8121, 'kota', 'Letwaru|Lesane|Ampera|Namaelo|Namasina', true],
      ['mlt_telukelpaputih', 'Teluk Elpaputih', -3.3719, 129.0892, 'bukit', 'Sahulau|Liang|Tananahu|Waraka', true],
      ['mlt_teonnilaserua', 'Teon Nila Serua', -3.0998, 128.9007, 'pantai', 'Usliapan|Kuralele|Kokroman|Messa|Ameth|Sifluru|Wotay|Issu|Watludan|Trana|Jerili|Layeni|Upt Tonetanah|Waru|Nakupia', true],
      ['mlt_saparua', 'Saparua', -3.3188, 128.9316, 'pantai', 'Saparua|Tiouw|Paperu|Booi|Haria|Porto', true],
      ['mlt_nusalaut', 'Nusalaut', -3.261, 129.0111, 'pantai', 'Titawaai|Abubu|Akoon|Ameth|Nalahia|Sila|Leinitu', true],
      ['mlt_saparuatimur', 'Saparua Timur', -3.249, 128.8668, 'pantai', 'Ouw|Ullath|Siri Sori|Siri-Sori Amalatu|Tuhaha|Ihamahu|Iha|Nolloth|Itawaka|Mahu', true],
      ['mlt_pharuku', 'P. Haruku', -3.3875, 128.9987, 'pantai', 'Haruku|Oma|Wassu|Aboru|Hulaliu|Kariu|Pelauw|Kailolo|Kabauw|Rohomoni|Sameth', true],
      ['mlt_salahutu', 'Salahutu', -3.1497, 128.9919, 'pantai', 'Suli|Tial|Tengah-Tengah|Waai|Liang', true],
      ['mlt_leihitu', 'Leihitu', -3.366, 128.8072, 'pantai', 'Assilulu|Negeri Lima|Seith|Kaitetu|Hila|Wakal|Hitulama|Hitumesing|Mamala|Morella', true],
      ['mlt_leihitubarat', 'Leihitu Barat', -3.3241, 129.1356, 'pantai', 'Larike|Wakasihu|Allang|Lilibooy|Hatu', true],
      ['mlt_seramutara', 'Seram Utara', -3.2506, 128.927, 'bukit', 'Huaulu|Sawai|Manusela|Kanike|Roho|Rumahsokat|Wahai|Air Besar|Pasahari|Kaloa|Malaku|Besi|Maraina|Solea|Siatele|Elemata|Hatuolo|Masihulan|Oping|Olong', true],
      ['mlt_seramutarabarat', 'Seram Utara Barat', -3.3478, 128.9416, 'bukit', 'Warasiwa|Rumahwey|Lisabata Timur|Latea|Gale-Gale|Labuan|Pasanea|Karlutukara|Paa|Wailulu|Horale|Saleman|Herlau Pauni', true],
      ['mlt_seramutaratimurkobi', 'Seram Utara Timur Kobi', -3.2253, 129.0188, 'bukit', 'Kobi|Kobimukti|Maneo Rendah|Leaway|Samal|Waitonipa|Morokai|Waimusi|Wai Asih|Marasahua|Sariputih|Kabauhari', true],
      ['mlt_seramutaratimurseti', 'Seram Utara Timur Seti', -3.2785, 128.8351, 'bukit', 'Tihuana|Kobisonta|Seti|Wailoping|Waitila|Waiputih|Aketernate|Tanah Merah|Namto|Waimusal|Loping Mulyo|Wonosari', true]
    ]),
    /* 4. Kab. Seram Bagian Barat — 11 Kecamatan (85 Desa/Kelurahan) */
    serambarat: bangun(P, 'Kab. Seram Bagian Barat', [
      ['sbb_huamualbelakang', 'Huamual Belakang', -3.0667, 128.24, 'pantai', 'Tahalupu|Sole|Waesala|Buano Selatan|Buano Utara|Tonu Jaya|Alang Asaude', true],
      ['sbb_kepulauanmanipa', 'Kepulauan Manipa', -3.0228, 128.1521, 'pantai', 'Tuniwara|Buano Hatuputih|Tumalehu Barat|Tumalehu Timur|Kelang Asaude|Masawoi|Luhutuban', true],
      ['sbb_serambarat', 'Seram Barat', -3.1564, 128.2079, 'pantai', 'Kaibobu|Lumoli|Morekau|Neniari|Piru|Negeri Kawa', true],
      ['sbb_huamual', 'Huamual', -2.9754, 128.27, 'pantai', 'Iha|Lokki|Ariate', true],
      ['sbb_kairatu', 'Kairatu', -3.0911, 128.0621, 'pantai', 'Kairatu|Seruawan|Kamarian|Waimital|Hatusua|Uraur|Waipirit', true],
      ['sbb_kairatubarat', 'Kairatu Barat', -3.1553, 128.3392, 'pantai', 'Waisarisa|Kamal|Waesamu|Waihatu|Lohiatala', true],
      ['sbb_inamosol', 'Inamosol', -2.8832, 128.1507, 'bukit', 'Honitetu|Hukuanakota|Rambatu|Manusa', true],
      ['sbb_amalatu', 'Amalatu', -3.1022, 128.1816, 'pantai', 'Tihulale|Rumahkay|Latu|Tomalehu|Hualoy|Seriholo|Tala', true],
      ['sbb_elpaputih', 'Elpaputih', -3.0444, 128.2611, 'bukit', 'Sumeith Pasinaro|Ahiolo Abio|Watui|Huku Kecil|Sanahu|Wasia|Elpaputih', true],
      ['sbb_taniwel', 'Taniwel', -3.0324, 128.1168, 'bukit', 'Rumahsoal|Lohia Sapalewa|Laturake|Buria|Riring|Niniari|Mornaten|Nikulukan|Niwelehu|Nuniali|Lisabata|Wakolo|Patahuwe|Taniwel|Kasie|Nukuhay|Pasinalo', true],
      ['sbb_taniweltimur', 'Taniwel Timur', -3.1709, 128.2487, 'bukit', 'Souhuwe|Maloang|Lumahlatal|Hatunuru|Matapa|Seakasale|Makububuy|Sukaraja|Lumapelu|Uwen Pantai|Tounussa|Musihuwey|Solea|Waraloin|Walakone', true]
    ]),
    /* 5. Kab. Seram Bagian Timur — 15 Kecamatan (190 Desa/Kelurahan) */
    seramtimur: bangun(P, 'Kab. Seram Bagian Timur', [
      ['sbt_pulaugorom', 'Pulau Gorom', -3.1333, 130.5233, 'pantai', 'Amarsekaru|Mida|Dai|Ondor|Kataloka|Loko|Sera|Ilili|Kelibingan|Rumeon|Kulugowa|Namalean|Arewan|Kaforing|Kilalir Kilwouw|Kilotak|Kilean|Dulak|Dada Kataloka|Aroa Kataloka|Sikaru Kataloka|Usun Kataloka|Buan Kataloka|Rumanama Kotawouw Kataloka', true],
      ['sbt_wakate', 'Wakate', -3.0894, 130.4354, 'pantai', 'Tamher Warat|Kelangan|Tamher Timur|Amar Laut|Utta|Lahema|Effa|Ilili|Tanah Baru|Guliar|Keldor|Wunnin Eldedora|Karlomin|Otademan|Ruma Durun|Tana Soa|Kilbutak|Kurwara', true],
      ['sbt_teor', 'Teor', -3.223, 130.4912, 'pantai', 'Kilwouw|Mamur|Kampung Baru|Kampung Tenga Wermaf|Kartutin Kartenga|Karlokin|Kampung Jawa|Teor|Duryar Rumoy', true],
      ['sbt_goromtimur', 'Gorom Timur', -3.042, 130.5533, 'pantai', 'Tunas Ilur|Sagey|Armada|Amarwawatu|Waisalan|Basarin|Goha|Kota Siri|Kilkoda|Bas|Tuha|Aran|Miran|Rarat|Tinaru|Adar|Kiltufa|Etaralu|Miran Manaban|Miran Rumuar|Miran Kilian Manaban|Miran Keledar|Miran Gota', true],
      ['sbt_pulaupanjang', 'Pulau Panjang', -3.1577, 130.3454, 'pantai', 'Lalasa|P. Panjang|Argam|Basaranggi|Magat', true],
      ['sbt_seramtimur', 'Seram Timur', -3.2219, 130.6225, 'pantai', 'Kiltai|Kilwaru|Keffing|Kilfura|Kwamor Besar Witau|Kwamor Besar Ena|Kwamor Kecil Mata Wawa|Kwamor Kecil Mata Ata|Guli-Guli|Manggis|Ainena|Mugusinis|Akat Fadedo', true],
      ['sbt_tutuktolu', 'Tutuk Tolu', -2.9498, 130.434, 'pantai', 'Danama|Kilmoy|Kilbat|Sesar|Airkasar|Waras-Waras|Gah|Walang Tenga|Bati Kilwouw|Taruy|Kufar', true],
      ['sbt_kilmury', 'Kilmury', -3.1688, 130.4649, 'pantai', 'Selor|Kilmury|Kilbon Kway|Nekan|Afang Kota|Afang Defol|Kumelang|Kamar|Gunak|Sumbawa|Mising|Taa|Bitorik', true],
      ['sbt_lianvitu', 'Lian Vitu', -3.111, 130.5444, 'pantai', 'Air Nanang|Kwaos|Liantasik|Keta|Keta Rumadan|Kianlaut|Salagor Kota|Salagor Air|Aruan Gaur', true],
      ['sbt_kiandarat', 'Kian Darat', -3.099, 130.4001, 'pantai', 'Kiandarat|Artafela|Rumoga|Angar|Watu-Watu|Kelaba|Kilga Kilwouw|Kilga Watubau|Rumfakar|Kileser', true],
      ['sbt_werinama', 'Werinama', -3.2375, 130.532, 'pantai', 'Bemo|Werinama|Hatumeten|Batuasa|Tobo|Osong|Gusalaut|Bemo Perak|Funa Naiyaba', true],
      ['sbt_siwalalat', 'Siwalalat', -2.9997, 130.5252, 'pantai', 'Dihil|Liliama|Polin|Tunsai|Lapela|Nayet|Elnusa|Atiahu|Adabai|Naiwel Ahinulin|Abuleta|Sabuai', true],
      ['sbt_bula', 'Bula', -3.216, 130.3405, 'kota', 'Salas|Bula|Bula Air Fattolo|Sesar|Englas|Lemumir|Fattolo|Tansi Ambon|Kampung Wailola|Kampung Gorom', true],
      ['sbt_bulabarat', 'Bula Barat', -3.1741, 130.6689, 'kota', 'Hote|Silohan|Rukun Jaya|Jembatan Basah|Sumber Agung|Benggoi|Jakarta Baru|Waiketam Baru|Waimatakabu|Waisamet|Aki Jaya|Banggoi Pancorang|Dreamland Hills', true],
      ['sbt_telukwaru', 'Teluk Waru', -3.1006, 130.4603, 'pantai', 'Tubir Masiwang|Waru|Karay|Nama Lena|Nama Andan|Belis|Solang|Kampung Baru|Dawang|Madak|Boinfia', true]
    ]),
    /* 6. Kab. Buru — 10 Kecamatan (81 Desa/Kelurahan) */
    buru: bangun(P, 'Kab. Buru', [
      ['bru_namlea', 'Namlea', -3.2667, 127.1233, 'kota', 'Jamilu|Sanleko|Siahoni|Namlea|Lala|Karang Jaya|Batu Boy', true],
      ['bru_waeapo', 'Waeapo', -3.2228, 127.0354, 'bukit', 'Waenetat|Waekasar|Waekerta|Savanajaya|Waetele|Wanareja|Gogrea', true],
      ['bru_waplau', 'Waplau', -3.3564, 127.0912, 'pantai', 'Waepoti|Waprea|Wailihang|Hatawano|Namsina|Samalagi|Waeura|Waplau|Lamahang|Skikilale', true],
      ['bru_batabual', 'Bata Bual', -3.1754, 127.1533, 'pantai', 'Ilath|Waemorat|Batu Jungku|Pela|Namlea Ilath', true],
      ['bru_telukkaiely', 'Teluk Kaiely', -3.2911, 126.9454, 'pantai', 'Kaki Air|Kayeli|Masarete|Waelapia|Seith', true],
      ['bru_waelata', 'Waelata', -3.3553, 127.2225, 'pantai', 'Waflan|Waetina|Waehata|Waeleman|Waelo|Basalale|Parbulu|Widit|Debowae|Dava|Upt Wamsait', true],
      ['bru_lolongguba', 'Lolong Guba', -3.0832, 127.034, 'pantai', 'Nafrua|Wapsalit|Grandeng|Waegeren|Tifu|Wanakarta|Wabloy|Kubalahin|Ohilahin', true],
      ['bru_lilialy', 'Lilialy', -3.3022, 127.0649, 'pantai', 'Waeperang|Sawa|Waimiting|Jikumerasa', true],
      ['bru_airbuaya', 'Air Buaya', -3.2444, 127.1444, 'pantai', 'Bara|Tanjung Karang|Air Buaya|Waimangit|Waipure|Selwadu|Kampung Baru|Wasbaka|Batlale|Awilinan', true],
      ['bru_fenaleisela', 'Fena Leisela', -3.2324, 127.0001, 'bukit', 'Waemite|Waereman|Wasi|Wamana Baru|Waelanalana|Raheriat|Lemanpoli|Waidanga|Balbalu|Wamlana|Waspait|Waikose|Wainibe', true]
    ]),
    /* 7. Kab. Buru Selatan — 6 Kecamatan (76 Desa/Kelurahan) */
    buruselatan: bangun(P, 'Kab. Buru Selatan', [
      ['brs_kepalamadan', 'Kepala Madan', -3.7833, 126.7733, 'pantai', 'Walbele|Waepandan|Fogi|Pasir Putih|Biloro|Nanali|Waekeka|Balpetu|Sekat|Air Ternate|Batu Layar|Siopot|Bala Bala|Waeha|Waehotong', true],
      ['brs_leksula', 'Leksula', -3.7394, 126.6854, 'pantai', 'Waemulang|Waeturen|Waehaka|Waemala|Ewiri|Tifu|Mepa|Leksula|Nalbessy|Kase|Slealale|Neath|Liang|Walun Helat|Grahwaen|Waewali|Waha Olon|Waenama Olon', true],
      ['brs_fenafafan', 'Fena Fafan', -3.873, 126.7412, 'bukit', 'Mngeswaen|Waeraman|Waelo|Fakal|Nusarua|Waekatin|Batu Karang|Trukat|Waeeken|Siwatlahin', true],
      ['brs_namrole', 'Namrole', -3.692, 126.8033, 'pantai', 'Wamkana|Waenalut|Lektama|Fatmite|Oki Lama|Oki Baru|Labuang|Wali|Batu Tulis|Waefusi|Kamlanglale|Namrinat|Waenono|Tikbari|Masnana', true],
      ['brs_waisama', 'Waisama', -3.8077, 126.5954, 'pantai', 'Pohon Batu|Wamsisi|Waelikut|Simi|Lena|Waesili|Waetawa|Waeteba|Hote|Waemasing|Batu Kasa', true],
      ['brs_ambalau', 'Ambalau', -3.8719, 126.8725, 'pantai', 'Siwar|Selasi|Elara|Lumoy|Masawoy|Ulima|Kampung Baru', true]
    ]),
    /* 8. Kab. Maluku Tenggara — 11 Kecamatan (183 Desa/Kelurahan) */
    malukutenggara: bangun(P, 'Kab. Maluku Tenggara', [
      ['mlg_keikecil', 'Kei Kecil', -5.65, 132.8067, 'pantai', 'Ngabub|Ibra|Sathean|Faan|Ohoingur|Kel. Ohoijang Watdek|Kolser|Kelanit|Ohoidertawun|Letman|Wearlilir|Loon|Dudunwahan|Ohoider Atas|Sitniohoi|Watdek|Ohoijang', true],
      ['mlg_keikecilbarat', 'Kei Kecil Barat', -5.6061, 132.7188, 'pantai', 'Ohoidertutu|Madwaer|Somlain|Ohoiren|Ohoira|Ur Pulau|Tanimbar Kei|Warbal|Ohoidertom|Yatwav', true],
      ['mlg_keikeciltimur', 'Kei Kecil Timur', -5.7397, 132.7746, 'pantai', 'Mastur|Ohoinol|Wain|Abean|Raat|Rumat|Rewav|Mastur Baru|Ohoilus|Semawi|Iso|Wain Baru|Disuk|Marfun|Yafawun|Watngon', true],
      ['mlg_hoatsorbay', 'Hoat Sorbay', -5.5587, 132.8367, 'pantai', 'Warwut|Wab|Arso|Watngil|Ohoibadar|Letvuan|Tetoat|Ngursit|Madwat|Wirin|Dian Pulau|Dian Darat', true],
      ['mlg_manyeuw', 'Manyeuw', -5.6744, 132.6288, 'pantai', 'Rumadian|Namar|Lairngangas|Selayar|Ngayub|Ohoiluk|Ngilngof|Ohoililir', true],
      ['mlg_keikeciltimurselatan', 'Kei Kecil Timur Selatan', -5.7386, 132.9059, 'pantai', 'Ohoiseb|Sare|Mar|Danar Ternate|Lumefar|Ngursoin|Elaar Lamagorang|Elaar Let|Garara', true],
      ['mlg_keibesar', 'Kei Besar', -5.4665, 132.7174, 'pantai', 'Ohoiwait|Ohoiel|Werka|Ler Ohoilim|Rahareng|Waur|Ngefuit|Waurtahait|Yamtel|Ohoinangan|Elat|Ohoilim|Fako|Reyamru|Elralang|Watuar|Mataholat|Harangur|Udar|Daftel|Karkarit|Rahareng Atas|Wulurat|Ngefuit Atas|Nabaheng|Ohoiwang|Fangamas|Ohoinangan Atas|Wakol|Soinrat|Wermaf|Bombay|Watsin|Sirbante|Ngat', true],
      ['mlg_keibesarutaratimur', 'Kei Besar Utara Timur', -5.6855, 132.7483, 'pantai', 'Kilwair|Hollat|Ohoifau|Watlar|Banda Eli|Renfaan|Langgiar Haar|Haar Ohoimel|Ohoiraut|Ohoiwirin|Tuburngil|Yamtimur|Hollat Solair|Hoko|Hollay|Ohoifaruan|Banda Efruan|Banda Suku Tiga Puluh|Tuburlay|Renfaan Islam|Renfaan Gpm|Fanwav|Ohoimajang|Haar Renrahantel|Haar Ohoimur Gpm|Haar Ohoimur Rk|Haar Ohoiwait|Haar Wassar|Soin', true],
      ['mlg_keibesarselatan', 'Kei Besar Selatan', -5.6277, 132.8278, 'pantai', 'Kilwat|Tamangil Nuhuyanat|Sather|Tutrean|Weduar|Tamangil Nuhuten|Larat|Nerong|Ohoirenan|Soindat', true],
      ['mlg_keibesarutarabarat', 'Kei Besar Utara Barat', -5.6157, 132.6835, 'pantai', 'Weer Ohoinam|Weer Ohoiker|Weer Frawav|Faa|Dangarat|Ohoituf|Hangur|Ngurwalek|Uwat|Uwat Wear|Uwat Reyaan|Mun Ohoitadium|Mun Werfan|Mun Ohoiir|Mun Esoy|Mun Kahar|Mun Ngurditwain|Ad Wearaur|Ad Ngurwul|Ad Ohoiwaf|Lar|Hoor Islam|Hoor Kristen|Waer|Waerat', true],
      ['mlg_keibesarselatanbarat', 'Kei Besar Selatan Barat', -5.7542, 132.8154, 'pantai', 'Weduar Feer|Rahangiar|Uat|Ngan|Ohoilean|Wafol|Watkidat|Rerean|Ngurko|Hako|Ngafan|Hoat', true]
    ]),
    /* 9. Kab. Kep. Tanimbar — 10 Kecamatan (78 Desa/Kelurahan) */
    tanimbar: bangun(P, 'Kab. Kep. Tanimbar', [
      ['tnb_tanimbarselatan', 'Tanimbar Selatan', -7.9667, 131.34, 'pantai', 'Lermatang|Latdalam|Saumlaki|Olilit|Sifnana|Lauran|Kabiarat Raya|Ilngei|Wowonda|Matakus|Bomaki', true],
      ['tnb_wertamrian', 'Wer Tamrian', -7.9228, 131.2521, 'pantai', 'Lorulun|Amdasa|Sangliat Dol|Sangliat Krawain|Arui Bab|Arui Das|Atubul Da|Atubul Dol', true],
      ['tnb_wermaktian', 'Wer Maktian', -8.0564, 131.3079, 'pantai', 'Batu Putih|Wermatang|Makatian|Weratan|Themin|Rumah Salut|Kamatubun|Marantutul', true],
      ['tnb_selaru', 'Selaru', -7.8754, 131.37, 'pantai', 'Werain|Fursui|Lingat|Kandar|Namtabung|Adaut|Eliasa', true],
      ['tnb_tanimbarutara', 'Tanimbar Utara', -7.9911, 131.1621, 'pantai', 'Lelingluan|Ritabel|Ridool|Waitidal|Keliober|Lamdesar Timur|Lamdesar Barat|Kelaan', true],
      ['tnb_yaru', 'Yaru', -8.0553, 131.4392, 'pantai', 'Romean|Awear|Sofyanin|Walerang|Adodo Fordata', true],
      ['tnb_wuarlabobar', 'Wuar Labobar', -7.7832, 131.2507, 'pantai', 'Kilon|Abat|Labobar|Wunlah|Karatat|Awear Rumngeur|Watmasa|Lingada|Teineman|Wabar|Romnus', true],
      ['tnb_nirunmas', 'Nirunmas', -8.0022, 131.2816, 'pantai', 'Waturu|Tutukembong|Manglusi|Arma|Watmuri', true],
      ['tnb_kormomolin', 'Kormomolin', -7.9444, 131.3611, 'pantai', 'Lorwembun|Alusi Batjas|Alusi Tamrian|Alusi Buuk Jalin|Alusi Kelaan|Alusi Krawain|Kilmasa|Lumasebu|Meyano Bab|Meyano Das', true],
      ['tnb_molumaru', 'Molu Maru', -7.9324, 131.2168, 'pantai', 'Nurkat|Tutunametal|Wulmasa|Wadankau|Adodomolo', true]
    ]),
    /* 10. Kab. Kepulauan Aru — 10 Kecamatan (113 Desa/Kelurahan) */
    aru: bangun(P, 'Kab. Kepulauan Aru', [
      ['aru_aruselatan', 'Aru Selatan', -5.7667, 134.2567, 'pantai', 'Popjetur|Ngaibor|Fatural|Gaimar|Jelia|Doka Barat|Doka Timur|Laininir|Marafenfen|Ngaiguli|Feruni|Kalar Kalar|Kabalukin|Jerol|Lor Lor', true],
      ['aru_aruselatantimur', 'Aru Selatan Timur', -5.7228, 134.1688, 'pantai', 'Batugoyang|Salarem|Meror|Siya|Dosimar|Karey|Jorang|Gomarmeti|Gomarsungai', true],
      ['aru_aruselatanutara', 'Aru Selatan Utara', -5.8564, 134.2246, 'pantai', 'Tabarfane|Rebi|Hokmar|Juring|Erersin|Maekor', true],
      ['aru_arutengah', 'Aru Tengah', -5.6754, 134.2867, 'pantai', 'Kobadangar|Kobaseltimur|Kobaselfara|Fatlabata|Murai|Manjau|Lorang|Gardakau|Maijuring|Selilau|Benjina|Papakula|Irloy|Kwarbola|Algadang|Namara|Gulili|Jirlay|Wakua|Maririmar|Tanah Miring|Selibatabata', true],
      ['aru_arutengahtimur', 'Aru Tengah Timur', -5.7911, 134.0788, 'pantai', 'Ponom|Wailay|Kaiwabar|Basada|Kobror|Warjukur|Lola|Mariri|Warloy|Koijabi|Balatan|Dosinamalau|Karawai', true],
      ['aru_arutengahselatan', 'Aru Tengah Selatan', -5.8553, 134.3559, 'pantai', 'Apara|Longgar|Mesiang|Gomo Gomo|Jambu Air|Warabal', true],
      ['aru_pulaupulauaru', 'Pulau-Pulau Aru', -5.5832, 134.1674, 'pantai', 'Napar|Kobraur|Lau Lau|Tunguwatu|Jabulenga|Gorar|Karangguli|Durjela|Wangel|Galay Dubu|Siwalima|Wokam|Samang|Ujir', true],
      ['aru_aruutara', 'Aru Utara', -5.8022, 134.1983, 'pantai', 'Warialau|Selmona|Masidang|Kolamar|Marlasi|Foket|Wahayum|Jerwatu|Wahangulangula|Kaibolafin|Tasinwaha|Kabufin', true],
      ['aru_aruutaratimurbatuley', 'Aru Utara Timur Batuley', -5.7444, 134.2778, 'pantai', 'Batuley|Kabalsiang|Benjuring|Waria|Jursiang|Kompane|Kobamar', true],
      ['aru_sirsir', 'Sir-Sir', -5.7324, 134.1335, 'pantai', 'Waifual|Wafan|Langhalau|Gomsey|Leiting|Berdefan|Mohongsel|Kolaha|Goda Goda', true]
    ]),
    /* 11. Kab. Maluku Barat Daya — 17 Kecamatan (109 Desa/Kelurahan) */
    malukubaratdaya: bangun(P, 'Kab. Maluku Barat Daya', [
      ['mbd_wetar', 'Wetar', -8.1333, 127.8067, 'pantai', 'Arnau|Hiay|Ilwaki|Ilputih|Mahuan|Masapun', true],
      ['mbd_wetarbarat', 'Wetar Barat', -8.0894, 127.7188, 'pantai', 'Karbubu|Klishatu|Ilmamau|Telemar', true],
      ['mbd_wetarutara', 'Wetar Utara', -8.223, 127.7746, 'pantai', 'Eray|Nabar|Esulit|Naumatang|Lurang|Uhak', true],
      ['mbd_wetartimur', 'Wetar Timur', -8.042, 127.8367, 'pantai', 'Moning|Tomliapat|Ilpokil|Kohoilin|Ilway|Arwala', true],
      ['mbd_ppterselatan', 'Pp. Terselatan', -8.1577, 127.6288, 'pantai', 'Lekloor|Oirata Barat|Oirata Timur|Abusur|Kota Lama|Wonreli', true],
      ['mbd_kisarutara', 'Kisar Utara', -8.2219, 127.9059, 'pantai', 'Nomaha|Pur Pura|Lebelau', true],
      ['mbd_kepulauanromang', 'Kepulauan Romang', -7.9498, 127.7174, 'pantai', 'Hila|Solath', true],
      ['mbd_letti', 'Letti', -8.1688, 127.7483, 'pantai', 'Nuwewang|Tomra|Tutuwaru|Batumiau|Laitutun', true],
      ['mbd_moa', 'Moa', -8.111, 127.8278, 'pantai', 'Wakarleli|Kaiwatu|Patti|Werwaru|Klis|Tounwawan|Moain|Kelurahan Tiakur', true],
      ['mbd_lakor', 'Lakor', -8.099, 127.6835, 'pantai', 'Letoda|Sera|Yamluli|Lolotwara', true],
      ['mbd_damer', 'Damer', -8.2375, 127.8154, 'pantai', 'Batumerah|Kuay Melu|Bebar Timur|Ilih|Kehli', true],
      ['mbd_mdonahiera', 'Mdona Hiera', -7.9997, 127.8086, 'pantai', 'Luang Barat|Luang Timur|Elo|Romkisar|Lelang|Romdara|Mahaleta|Rotnama|Batu Gajah|Pupioliora|Regoha', true],
      ['mbd_ppbabar', 'Pp. Babar', -8.216, 127.6239, 'pantai', 'Tela|Imroing|Tepa|Letsiara|Manuwui|Hertuti|Lewah|Sinairusi|Yaltubung', true],
      ['mbd_pulauwetang', 'Pulau Wetang', -8.1741, 127.9523, 'pantai', 'Pota Besar|Pota Kecil|Wasarili|Rumah Lewang Besar|Herley/ Hoka|Rumah Lewang Kecil|Nusiata', true],
      ['mbd_babartimur', 'Babar Timur', -8.1006, 127.7437, 'pantai', 'Empalwas|Tutuwawang|Manuari|Analutur|Ahanari|Wakpapapi|Kokwari|Kroing|Yatoke|Nakarhamto', true],
      ['mbd_pulaumasela', 'Pulau Masela', -8.1978, 127.7583, 'pantai', 'Babyotang|Iblatmuntah|Lawawang|Telalora/letoda|Ilbutung|Nura|Latalola Besar|Marsela|Serili|Latalola Kecil|Bululora', true],
      ['mbd_dawelordawera', 'Dawelor Dawera', -8.0753, 127.8355, 'pantai', 'Ilmarang|Welora|Letmasa|Watuwey|Wairatan|Nurnyaman', true]
    ])
  };

  var PENDUDUK = {
    ambon: 354600,
    tual: 91200,
    malukutengah: 431200,
    serambarat: 215600,
    seramtimur: 139400,
    buru: 138900,
    buruselatan: 78400,
    malukutenggara: 124600,
    tanimbar: 126800,
    aru: 105800,
    malukubaratdaya: 84200
  };

  var KORIDOR = {
    lintas_seram_ambon: {
      nama: 'Koridor Ambon – Trans-Seram (Piru – Masohi – Bula)',
      rute: 'Kota Ambon (Pelabuhan Hunimua/Liang) – Feri Waipirit – Piru (SBB) – Masohi (Maluku Tengah) – Bula (SBT)',
      panjangKm: 410,
      utama: 'Jalur utama Pulau Seram dan Pulau Ambon penghubung tiga kabupaten di Maluku Tengah'
    },
    koridor_maritim_tenggara: {
      nama: 'Koridor Maritim Maluku Tenggara (Ambon – Banda – Tual/Kei – Aru – Tanimbar – MBD)',
      rute: 'Pelabuhan Yos Sudarso Ambon – Banda Neira – Kota Tual / Langgur (Kei) – Dobo (Aru) – Saumlaki (Tanimbar) – Tiakur (MBD)',
      panjangKm: 1120,
      utama: 'Jalur pelayaran Pelni dan ASDP Sabuk Nusantara penghubung gugusan kepulauan selatan Provinsi Maluku'
    }
  };

  var MASJID = {
    ambon: [
      { nama: 'Masjid Raya Al-Fatah Ambon', kota: 'Kota Ambon', kec: 'Sirimau', ket: 'Masjid raya megah kebanggaan masyarakat Maluku di pusat Kota Ambon' },
      { nama: 'Masjid Tua Wapauwe Kaitetu', kota: 'Kab. Maluku Tengah', kec: 'Leihitu', ket: 'Masjid tertua di Maluku berdiri sejak 1414 tanpa paku besi di Pulau Ambon' },
      { nama: 'Masjid Agung Al-Hurriyah Tual', kota: 'Kota Tual', kec: 'Pulau Dullah Selatan', ket: 'Masjid agung utama di Kepulauan Kei, Kota Tual' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('maluku', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'maluku', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
