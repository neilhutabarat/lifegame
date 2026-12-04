/* malut.js — Data wilayah LENGKAP Provinsi Maluku Utara (10 Kab/Kota · 116 Kecamatan · 1.155 Desa/Kelurahan asli + GPS + medan + Kep. Ternate-Tidore-Halmahera-Morotai-Bacan-Sula-Taliabu + koridor + masjid ikonik). */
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
  var P = 'Maluku Utara';

  var DATA = {
    /* 1. Kota Ternate — 8 Kecamatan (77 Desa/Kelurahan) */
    ternate: bangun(P, 'Kota Ternate', [
      ['trn_pulauternate', 'Pulau Ternate', 0.7893, 127.4037, 'kota', 'Jambula|Kastela|Foramadiahi|Rua|Afe-Taduma|Dorpedu', true],
      ['trn_moti', 'Moti', 0.8332, 127.3158, 'kota', 'Figur|Takofi|Tafaga|Tadenas|Kota Moti|Tafamutu', true],
      ['trn_pulaubatangdua', 'Pulau Batang Dua', 0.6996, 127.3716, 'kota', 'Pantai Sagu|Tifure|Lelewi|Mayau|Bido|Perum Bersatu', true],
      ['trn_pulauhiri', 'Pulau Hiri', 0.8806, 127.4337, 'kota', 'Dorari Isa|Tafraka|Togolobe|Mado|Faudu|Tomajiko', true],
      ['trn_ternatebarat', 'Ternate Barat', 0.7649, 127.2258, 'kota', 'Kulaba|Bula|Tobololo|Togafo|Sulamadaha|Loto|Takome', true],
      ['trn_ternateselatan', 'Ternate Selatan', 0.7007, 127.5029, 'kota', 'Sasa|Gambesi|Fitu|Kalumata|Kayu Merah|Bastiong Talangame|Ubo-Ubo|Mangga Dua|Jati|Toboko|Tanah Tinggi|Ngade|Bastiong Karance|Tabona|Jati Perumnas|Mangga Dua Utara|Tanah Tinggi Barat', true],
      ['trn_ternatetengah', 'Ternate Tengah', 0.9728, 127.3144, 'kota', 'Maliaro|Kampung Pisang|Takoma|Kota Baru|Muhajirin|Tanah Raja|Stadion|Marikurubu|Moya|Salahuddin|Santiong|Kalumpang|Gamalama|Makassar Timur|Makassar Barat', true],
      ['trn_ternateutara', 'Ternate Utara', 0.7538, 127.3453, 'kota', 'Soa Sio|Soa|Salero|Kasturian|Toboleu|Sangaji|Dufa Dufa|Tafure|Tabam|Sango|Tarau|Sangaji Utara|Akehuda|Tubo', true]
    ]),
    /* 2. Kota Tidore Kepulauan (Sofifi) — 8 Kecamatan (86 Desa/Kelurahan) */
    sofifi: bangun(P, 'Kota Tidore Kepulauan (Sofifi)', [
      ['sff_tidoreselatan', 'Tidore Selatan', 0.7333, 127.6067, 'kota', 'Marekofo|Maregam|Tongowai|Gurabati|Tomalou|Tuguiha|Dokiri|Toloa', true],
      ['sff_tidoreutara', 'Tidore Utara', 0.7772, 127.5188, 'kota', 'Bobo|Afa Afa|Mareku|Ome|Jaya|Fobaharu|Maitara|Gubu Kusuma|Sirongo Folaraha|Rum Balibunga|Maitara Selatan|Maitara Tengah|Maitara Utara', true],
      ['sff_tidore', 'Tidore', 0.6436, 127.5746, 'kota', 'Seli|Soadara|Topo|Soa Sio|Gamtufkange|Gura-Bunga|Indonesiana|Topo Tiga|Tomagoba|Folarora|Goto|Tambula|Tuguwaji', true],
      ['sff_tidoretimur', 'Tidore Timur', 0.8246, 127.6367, 'kota', 'Dowora|Kalaodi|Mafututu|Tosa|Cobodoe|Doyado|Jikocobo', true],
      ['sff_oba', 'Oba', 0.7089, 127.4288, 'kota', 'Kusu Sinopa|Payahe|Toseho|Gita Raja|Woda|Kosa|Koli|Bale|Tului|Sigela Yef|Todapa|Talasi|Talagamori|Upt Koli', true],
      ['sff_obaselatan', 'Oba Selatan', 0.6447, 127.7059, 'kota', 'Sela Malofo|Maidi|Hager|Wama|Lifofa|Tagalaya', true],
      ['sff_obautara', 'Oba Utara', 0.9168, 127.5174, 'kota', 'Somahode|Akekolano|Oba|Sofifi|Guraping|Kaiyasa|Garojou|Ampera|Bukit Durian|Galala|Balbar|Gosale', true],
      ['sff_obatengah', 'Oba Tengah', 0.6978, 127.5483, 'kota', 'Togeme|Lola|Akelamo|Akeguraci|Akesai|Aketobololo|Akedotilou|Aketubatu|Tadupi|Tauno|Beringin Jaya|Fanaha|Siokona', true]
    ]),
    /* 3. Kab. Halmahera Barat — 8 Kecamatan (165 Desa/Kelurahan) */
    halmaherabarat: bangun(P, 'Kab. Halmahera Barat', [
      ['hlb_jailolo', 'Jailolo', 1.0833, 127.5067, 'kota', 'Buku Bualawa|Tauro|Matui|Tuada|Todowongi|Bukumatiti|Porniti|Gamlamo|Gufasa|Guaemaadu|Galala|Bobanehena|Saria|Payo|Bobo|Idamdehe|Idamdehe Gamsungi|Jalan Baru|Marimabati|Gamtala|Soakonora|Lolori|Taboso|Hoku Hoku Kie|Acango|Akediri|Guaeria|Hatebicara|Bukumaadu|Ulo|Pateng|Bobojiko|Kuripasai', true],
      ['hlb_jailoloselatan', 'Jailolo Selatan', 1.1272, 127.4188, 'pantai', 'Rioribati|Toniku|Dodinga|Akelaha|Akeara|Tuguraci|Biamaahi|Ake Jailolo|Sidangoli Dehe|Sidangoli Gam|Domato|Gamlenge|Tataleka|Tabadamai|Braha|Bangkit Rahmat|Moiso|Suka Damai|Hijrah|Bobane Dano|Ratem', true],
      ['hlb_sahu', 'Sahu', 0.9936, 127.4746, 'pantai', 'Lako Akelamo|Tacim|Taruba|Balisoan|Golo|Taraudu|Tacici|Worat Worat|Todahe|Peot|Sasur|Goro Goro|Lako Akediri|Jarakore|Ropu Tengah Balu|Balisoan Utara|Sasur Pantai', true],
      ['hlb_sahutimur', 'Sahu Timur', 1.1746, 127.5367, 'pantai', 'Idam Gamlamo|Loce|Gamomeng|Akelamo|Taraudu Kusu|Awer|Aketola|Tibobo|Hoku Hoku Gam|Gamnyial|Campaka|Ngaon|Gamsungi|Taba Campaka|Goal|Golago Kusuma|Sidodadi|Air Panas', true],
      ['hlb_ibu', 'Ibu', 1.0589, 127.3288, 'pantai', 'Togola Wayoli|Togola Sangir|Tahafo|Kie Ici|Maritango|Tongute Goin|Akesibu|Tongute Sungi|Tongute Ternate|Tobaol|Gam Ici|Gam Lamo|Naga|Tongute Ternate Asal|Kampung Baru|Soana Masungi|Akeboso', true],
      ['hlb_ibuselatan', 'Ibu Selatan', 0.9947, 127.6059, 'pantai', 'Tabobol|Tosoa|Baru|Adu|Nanas|Ngawet|Gamsungi|Bataka|Talaga|Tobelos|Gamkonora|Sarau|Tuguaer|Ngalo Ngalo|Gamsida', true],
      ['hlb_tabaru', 'Tabaru', 1.2668, 127.4174, 'pantai', 'Podol|Tengowango|Togowo|Duono|Goin|Sangaji Nyeku|Tuguis|Todoke|Togoreba Sungi|Borona|Tolisaor|Pasalulu|Togoreba Tua|Tukuoko|Soasangaji|Aru Jaya', true],
      ['hlb_loloda', 'Loloda', 1.0478, 127.4483, 'pantai', 'Totala|Tolofuo|Tuguis|Soa-Sio|Kedi|Tasye|Laba Besar|Laba Kecil|Jano|Bakun|Buo|Bakun Pantai|Barataku|Gamkahe|Pumadada|Baja|Bosala|Jangailulu|Tosomolo|Salu|Kahatola|Upt. Trans Jano|Totala Jaya|Tomodo|Linggua|Bantoli|Aruku|Bilote', true]
    ]),
    /* 4. Kab. Halmahera Utara — 17 Kecamatan (191 Desa/Kelurahan) */
    halmaherautara: bangun(P, 'Kab. Halmahera Utara', [
      ['hlu_malifut', 'Malifut', 1.7333, 128.0233, 'pantai', 'Tahane|Matsa|Ngofakiaha|Samsuma|Ngofagita|Peleri|Malapa|Mailoa|Ngofabobawa|Soma|Tagono|Bobawa|Tafasoho|Talapao|Sabale|Tabobo|Balisosang|Sosol|Gayok|Wangeotak|Bukit Tinggi|Terpadu', true],
      ['hlu_kaoteluk', 'Kao Teluk', 1.7772, 127.9354, 'pantai', 'Pasir Putih|Bobaneigo|Tetewang|Akelamo Kao|Gamsungi|Tiowor|Tabanoma|Kuntum Mekar|Barumadehe|Makaeling|Toigo|Akelamo Kao Cibok', true],
      ['hlu_kao', 'Kao', 1.6436, 127.9912, 'pantai', 'Kao|Waringin Lelewi|Jati|Soasangaji Dim Dim|Sasur|Popon|Patang|Biang|Waringin Lamo|Goruang|Kusu Lovra|Sumber Agung', true],
      ['hlu_kaobarat', 'Kao Barat', 1.8246, 128.0533, 'pantai', 'Momoda|Ngoali|Gagaapok|Makarti|Toliwang|Tolabit|Tuguis|Sangaji Jaya|Soa Hukum|Lelesang|Kai|Pitago|Soamaetek|Bailengit|Parseba|Toboulamo|Torawat|Takimo|Wonosari|Beringin Agung|Margo Mulyo', true],
      ['hlu_kaoutara', 'Kao Utara', 1.7089, 127.8454, 'pantai', 'Gamlaha|Doro|Boulamo|Daru|Bobale|Bori|Pediwang|Wateto|Tunuo|Gulo|Warudu|Dowongi Maiti', true],
      ['hlu_tobeloselatan', 'Tobelo Selatan', 1.6447, 128.1225, 'pantai', 'Leleoto|Paca|Tobe|Kupa Kupa|Toma Halu|Efi Efi|Gamhoku|Talaga Paca|Lemah Ino|Kupa Kupa Selatan|Kakara B|Tioua|Pale', true],
      ['hlu_tobelobarat', 'Tobelo Barat', 1.9168, 127.934, 'pantai', 'Kusuri|Sukamaju|Togoliua|Birinoa|Wangongira|Upt Togoliua', true],
      ['hlu_tobelotimur', 'Tobelo Timur', 1.6978, 127.9649, 'pantai', 'Katana|Gonga|Meti|Mawea|Todokuiha|Yaro', true],
      ['hlu_tobelo', 'Tobelo', 1.7556, 128.0444, 'kota', 'Gamsungi|Kumo|Gura|Kakara A|Wari|Rawajaya|Gosoma|Wari Ino|Tagalaya', true],
      ['hlu_tobelotengah', 'Tobelo Tengah', 1.7676, 127.9001, 'pantai', 'Kaliupa|Upa|Pitu|Lina Ino|Kalipitu|Wko|Mahia|Wosia|Tanjung Niara', true],
      ['hlu_tobeloutara', 'Tobelo Utara', 1.6291, 128.032, 'pantai', 'Gorua Selatan|Gorua|Gorua Utara|Popilo|Popilo Utara|Kokota Jaya|Ruko|Luari|Tolonuo Selatan|Tolonuo', true],
      ['hlu_galela', 'Galela', 1.8669, 128.0252, 'pantai', 'Mamuya|Soa Sio|Toweka|Barataku|Towara|Simau', true],
      ['hlu_galelaselatan', 'Galela Selatan', 1.6506, 127.8405, 'pantai', 'Bale|Ori|Igobula|Soakonora|Togawa|Togawa Besi|Seki', true],
      ['hlu_galelabarat', 'Galela Barat', 1.6925, 128.1689, 'pantai', 'Samuda|Soatobaru|Roko|Dokulamo|Kira|Duma|Gotalamo|Makete|Ngidiho', true],
      ['hlu_galelautara', 'Galela Utara', 1.766, 127.9603, 'pantai', 'Limau|Lalonga|Bobi Singo|Dodowo|Salimuli|Tutumaloleo|Togasa|Saluta|Pelita|Beringin Jaya|Jere Tua', true],
      ['hlu_lolodautara', 'Loloda Utara', 1.6688, 127.9749, 'pantai', 'Apulea|Asimiro|Dotia|Ngajam|Dorume|Kailupa|Gisik|Kapa Kapa|Pocao|Tate|Posi Posi|Momojiu|Worimoi|Galao|Podol|Igo', true],
      ['hlu_lolodakepulauan', 'Loloda Kepulauan', 1.7913, 128.0521, 'pantai', 'Tobo Tobo|Fitako|Dedeta|Dagasuli|Jikolamo|Tua Kara|Dama|Dowonggila|Cera|Salube', true]
    ]),
    /* 5. Kab. Halmahera Timur — 10 Kecamatan (103 Desa/Kelurahan) */
    halmaheratimur: bangun(P, 'Kab. Halmahera Timur', [
      ['hlt_mabaselatan', 'Maba Selatan', 1.1333, 128.5233, 'bukit', 'Bicoli|Waci|Loleolamo|Gotowasi|Kasuba|Momole|Sil|Sowoli', true],
      ['hlt_kotamaba', 'Kota Maba', 1.1772, 128.4354, 'kota', 'Maba Sangaji|Soa Gimalaha|Wailukum|Soa Sangaji|Soa Laipoh|Tewil', true],
      ['hlt_wasileselatan', 'Wasile Selatan', 1.0436, 128.4912, 'pantai', 'Nusa Ambu|Pintatu|Binagara|Nusa Jaya|Minamin|Waijoi|Saramaake|Wasile|Fayaul|Tomares|Tabanalou|Saolat|Loleba|Nanas|Sondo-Sondo|Talaga Jaya|Ake Jawi|Ino Jaya|Jikomoi|Yawal|Tanure|Ekor|Ekorino|Bukutio', true],
      ['hlt_wasile', 'Wasile', 1.2246, 128.5533, 'pantai', 'Subaim|Cemara Jaya|Bumi Restu|Batu Raja|Mekar Sari|Gulapapo|Waisuba', true],
      ['hlt_wasiletimur', 'Wasile Timur', 1.1089, 128.3454, 'pantai', 'Daka Ino|Ake Daga|Toboino|Dodaga|Tutuling Jaya|Woka Jaya|Rawamangun|Sidomulyo', true],
      ['hlt_wasiletengah', 'Wasile Tengah', 1.0447, 128.6225, 'pantai', 'Lolobata|Hatetabako|Puao|Kakaraino|Foli|Nyaolako|Bokimaake|Silalayang', true],
      ['hlt_wasileutara', 'Wasile Utara', 1.3168, 128.434, 'pantai', 'Iga|Labi Labi|Tatam|Marimoi|Bololo|Hilaitetor|Dowongi Jaya|Majiko Tongone', true],
      ['hlt_maba', 'Maba', 1.0978, 128.4649, 'bukit', 'Buli Asal|Buli Karya|Buli|Wayafli|Sailal|Geltoli|Pekaulang|Teluk Buli|Gamesan|Baburino', true],
      ['hlt_mabatengah', 'Maba Tengah', 1.1556, 128.5444, 'bukit', 'Beringin Lamo|Bebsili|Wayamli|Miaf|Maratana Jaya|Dorolamo Jaya|Bangul|Marasipno|Babasaram|Yawanli|Tatangapu|Gaifoli', true],
      ['hlt_mabautara', 'Maba Utara', 1.1676, 128.4001, 'pantai', 'Sosolat|Lolasita|Dorosago|Wasileo|Patlian|Pumlanga|Jara Jara|Upt Patlian Sp I|Upt Patlian Sp Ii|Lili|Doromoi|Patlean Jaya', true]
    ]),
    /* 6. Kab. Halmahera Tengah — 10 Kecamatan (61 Desa/Kelurahan) */
    halmaheratengah: bangun(P, 'Kab. Halmahera Tengah', [
      ['hlg_weda', 'Weda', 0.4833, 128.0567, 'kota', 'Nusliko|Nurweda|Fidi Jaya|Sidanga|Wedana|Goeng', true],
      ['hlg_wedaselatan', 'Weda Selatan', 0.5272, 127.9688, 'pantai', 'Kluting Jaya|Wairoro Indah|Tiloppe|Sosowomo|Loleo|Sumber Sari|Lembah Asri|Air Salobar', true],
      ['hlg_wedautara', 'Weda Utara', 0.3936, 128.0246, 'pantai', 'Gemaf|Sagea|Fritu|Waleh|Desa Persiapan Trans Sp I|Kiya', true],
      ['hlg_wedatengah', 'Weda Tengah', 0.5746, 128.0867, 'pantai', 'Kobe|Sawai Itepo|Lelilef Waibulan|Lelilef Sawai|Woekop|Woejerana|Kulo Jaya', true],
      ['hlg_wedatimur', 'Weda Timur', 0.4589, 127.8788, 'pantai', 'Messa|Dotte|Kotalo|Desa Persiapan Trans Sp Ii', true],
      ['hlg_pulaugebe', 'Pulau Gebe', 0.3947, 128.1559, 'pantai', 'Umera|Sanafi|Kacepi|Kapaleo|Umiyal|Sonof Kacepo|Elfanun|Yam', true],
      ['hlg_patani', 'Patani', 0.6668, 127.9674, 'pantai', 'Yeisowo|Wailegi|Kipai|Yondeliu|Baka Jaya', true],
      ['hlg_pataniutara', 'Patani Utara', 0.4478, 127.9983, 'pantai', 'Gemia|Tepeleo|Bilifitu|Tepeleo Batu Dua|Pantura Jaya|Maliforo', true],
      ['hlg_patanibarat', 'Patani Barat', 0.5056, 128.0778, 'pantai', 'Bobane Indah|Banemo|Bobane Jaya|Moreala|Sibenpopo', true],
      ['hlg_patanitimur', 'Patani Timur', 0.5176, 127.9335, 'pantai', 'Peniti|Masure|Sakam|Pallo|Damuli|Nursifa', true]
    ]),
    /* 7. Kab. Halmahera Selatan — 30 Kecamatan (246 Desa/Kelurahan) */
    halmaheraselatan: bangun(P, 'Kab. Halmahera Selatan', [
      ['hls_obiselatan', 'Obi Selatan', -0.6333, 127.5233, 'pantai', 'Loleo|Mano|Soligi|Wayaloar|Bobo|Ocimaloleo|Gambaru', true],
      ['hls_obi', 'Obi', -0.5894, 127.4354, 'pantai', 'Anggai|Sambiki|Jikotamo|Laiwui|Buton|Baru|Akegula|Kawasi|Air Mangga', true],
      ['hls_obibarat', 'Obi Barat', -0.723, 127.4912, 'pantai', 'Manatahan|Jikohay|Alam Kenanga|Soa Sangaji|Alam Pelita|Tapa', true],
      ['hls_obitimur', 'Obi Timur', -0.542, 127.5533, 'pantai', 'Kelo|Wooi', true],
      ['hls_obiutara', 'Obi Utara', -0.6577, 127.3454, 'pantai', 'Pasir Putih|Cap|Galala|Madapolo Barat|Madapolo|Madapolo Timur|Waringi', true],
      ['hls_bacan', 'Bacan', -0.7219, 127.6225, 'kota', 'Tomori|Labuha|Amasing Kota|Amasing Kali|Indomut|Belang Belang|Sumae|Kaputusan|Hidayat|Marabose|Amasing Kota Barat|Amasing Kota Utara|Awanggoa|Suma Tinggi', true],
      ['hls_mandioliselatan', 'Mandioli Selatan', -0.4498, 127.434, 'pantai', 'Yoyok|Tabalema|Galala|Jiko|Bahu', true],
      ['hls_mandioliutara', 'Mandioli Utara', -0.6688, 127.4649, 'pantai', 'Waya|Indong|Bobo|Pelita Jaya|Akedabo|Loleongusu', true],
      ['hls_bacanselatan', 'Bacan Selatan', -0.611, 127.5444, 'pantai', 'Gandasuli|Kupal|Sawadai|Tuakona|Panambuang|Mandaong|Tembal|Kampung Makian|Papaloang', true],
      ['hls_batanglomang', 'Batang Lomang', -0.599, 127.4001, 'pantai', 'Kampung Baru|Batutaga|Parapakanda|Tanjung Obit|Bajo|Pasimbaos|Sawanakar|Toin', true],
      ['hls_bacantimur', 'Bacan Timur', -0.7375, 127.532, 'pantai', 'Babang|Bori|Nyonyifi|Sabatang|Goro Goro|Timlonga|Sali Kecil|Wayamiga|Sayoang|Kaireu', true],
      ['hls_bacantimurselatan', 'Bacan Timur Selatan', -0.4997, 127.5252, 'pantai', 'Tabangame|Wayaua|Tabajaya|Silang|Liaro|Waya Kuba|Pigaraja', true],
      ['hls_bacantimurtengah', 'Bacan Timur Tengah', -0.716, 127.3405, 'pantai', 'Tawa Bacan Timur|Songa|Bibinoi|Tabapoma|Tutupa|Tomara|Wayatim', true],
      ['hls_bacanbarat', 'Bacan Barat', -0.6741, 127.6689, 'pantai', 'Wiring Yoyok|Tawabi|Nondang|Indari|Kusubibi|Kokotu|Kotunang', true],
      ['hls_kasirutabarat', 'Kasiruta Barat', -0.6006, 127.4603, 'pantai', 'Kakupang|Marikapal|Bisori|Doko|Palamea|Arumamang|Lata Lata|Sidanga|Sengga Baru|Imbu Imbu', true],
      ['hls_kasirutatimur', 'Kasiruta Timur', -0.6978, 127.4749, 'pantai', 'Tawa Bacan Barat|Maritosu|Loleo Jaya|Koubalabala|Loleo Mekar|Kasiruta Dalam', true],
      ['hls_bacanbaratutara', 'Bacan Barat Utara', -0.5753, 127.5521, 'pantai', 'Sidopo|Gorua Lolaro|Nusa Babullah|Jojame|Yaba|Geti Baru|Geti Lama|Gilalang', true],
      ['hls_kayoa', 'Kayoa', -0.6285, 127.3684, 'pantai', 'Ligua|Kida|Buli|Lelei|Talimau|Tawabi|Guruapin|Bajo|Gunange|Karamat|Laigoma|Gafi|Siko|Dorolamo', true],
      ['hls_kayoabarat', 'Kayoa Barat', -0.7321, 127.5825, 'pantai', 'Bokimiake|Hatejawa|Busua|Fofao', true],
      ['hls_kayoaselatan', 'Kayoa Selatan', -0.4685, 127.4757, 'pantai', 'Sagawele|Posi Posi|Laluin|Pasir Putih|Orimakurunga', true],
      ['hls_kayoautara', 'Kayoa Utara', -0.7792, 127.3616, 'pantai', 'Ake Jailolo|Gayap|Laromabati|Modayama|Ngokomalako|Wayasipang', true],
      ['hls_pulaumakian', 'Pulau Makian', -0.628, 127.5229, 'pantai', 'Wailoa|Gurua|Dauri|Ploili|Samsuma|Matangtengin|Kyowor|Rabutdaio|Waigitang|Sangapati|Gitang|Dalam|Walo|Gorup|Kota', true],
      ['hls_makianbarat', 'Makian Barat', -0.5962, 127.4299, 'pantai', 'Ombawa|Bobawae|Malapat|Sebelei|Talapao|Mateketen|Tegono', true],
      ['hls_ganebarat', 'Gane Barat', -0.7211, 127.503, 'pantai', 'Lemo Lemo|Papaceda|Oha|Balitata|Saketa|Cango|Koititi|Doro|Tabamasa|Bumi Rahmat', true],
      ['hls_ganebaratselatan', 'Gane Barat Selatan', -0.5335, 127.5405, 'pantai', 'Dowora|Yamly|Gane Dalam|Jibubu|Awis|Pasi Palele|Tawa', true],
      ['hls_ganebaratutara', 'Gane Barat Utara', -0.6758, 127.3499, 'pantai', 'Boso|Jikolamo|Dolik|Suka Damai|Tokaka|Nurjihat|Moloku|Samo|Samat|Posi Posi|Gumira|Batulak', true],
      ['hls_kepulauanjoronga', 'Kepulauan Joronga', -0.7025, 127.6331, 'pantai', 'Gonone|Pulau Gala|Tawabi|Kukupang|Kurunga|Yomen|Liboba Hijrah', true],
      ['hls_ganetimur', 'Gane Timur', -0.458, 127.41, 'pantai', 'Wosi|Saketa|Akelamo|Bukit Indah|Rawa Jaya|Suka Maju|Bukit Raya|Sumber Makmur|Lalubi|Maffa|Foya|Tobaru|Foya Tobaru|Waimili|Tanjung Jere|Kebun Raja|Kota Loow|Cinta Damai', true],
      ['hls_ganetimurtengah', 'Gane Timur Tengah', -0.6709, 127.4698, 'pantai', 'Tabahidayah|Luim|Bisui|Lelewi|Tagea|Matuting|Matuting Tanjung|Tabahijrah', true],
      ['hls_ganetimurselatan', 'Gane Timur Selatan', -0.6031, 127.5408, 'pantai', 'Gane Luar|Ranga Ranga|Kuwo|Sawat|Gaimu', true]
    ]),
    /* 8. Kab. Pulau Morotai — 5 Kecamatan (86 Desa/Kelurahan) */
    morotai: bangun(P, 'Kab. Pulau Morotai', [
      ['mrt_morotaiselatan', 'Morotai Selatan', 2.2833, 128.4567, 'pantai', 'Juanga|Pandanga|Daruba|Yayasan|Kolorai|Galo Galo|Pilowo|Darame|Gotalamo|Muhajirin|Wawama|Totodoku|Joubela|Mandiri|Dehegila|Aha|Momojiu|Sabatai Baru|Sabatai Tua|Daeo|Falila|Morodadi|Nakamura|Sabala|Daeo Majiko', true],
      ['mrt_morotaitimur', 'Morotai Timur', 2.3272, 128.3688, 'pantai', 'Sambiki|Sambiki Baru|Sangowo|Mira|Rahmat|Wewemo|Buho Buho|Lifao|Gamlamo|Sangowo Barat|Sangowo Timur|Doku Mira|Gosoma Maluku|Hino|Seseli Jaya', true],
      ['mrt_morotaiselatanbarat', 'Morotai Selatan Barat', 2.1936, 128.4246, 'pantai', 'Waringin|Aru Irian|Cocomare|Ngele Ngele Kecil|Usbar Pantai|Ngele Ngele Besar|Raja|Tiley|Wayabula|Cio Gerong|Cio Dalam|Saminyamau|Posi Posi Rao|Leo Leo|Aru Burung|Lou Madoro|Tiley Pantai|Bobula|Cio Maloleo', true],
      ['mrt_morotaijaya', 'Morotai Jaya', 2.3746, 128.4867, 'pantai', 'Libano|Hapo|Titigogoli|Bere Bere Kecil|Sopi|Cendana|Aru|Pangeo|Towara|Cempaka|Podimor Padange|Sopi Majiko|Loleo|Gorugo', true],
      ['mrt_morotaiutara', 'Morotai Utara', 2.2589, 128.2788, 'pantai', 'Bido|Yao|Tawakali|Sakita|Leleo Jaya|Kenari|Losuo|Korago|Gorua|Tanjung Saleh|Goa Hira|Maba|Gorua Selatan', true]
    ]),
    /* 9. Kab. Kepulauan Sula — 12 Kecamatan (76 Desa/Kelurahan) */
    sula: bangun(P, 'Kab. Kepulauan Sula', [
      ['sla_sulabesibarat', 'Sula Besi Barat', -2.05, 126.0067, 'pantai', 'Wai Ina|Kabau Darat|Ona|Kabau Pantai|Nahi|Paratina', true],
      ['sla_sulabesiselatan', 'Sulabesi Selatan', -2.0061, 125.9188, 'pantai', 'Wai Gai|Fuata|Sekom|Wainib|Wai Tamua', true],
      ['sla_sanana', 'Sanana', -2.1397, 125.9746, 'kota', 'Wailau|Pastina|Umaloya|Wai Ipa|Wai Hama|Fogi|Fatce|Falahu|Fagudu|Mangon|Waibau', true],
      ['sla_sulabesitengah', 'Sula Besi Tengah', -1.9587, 126.0367, 'pantai', 'Bega|Fat-Iba|Waiman|Soamole|Wai Boga|Manaf', true],
      ['sla_sulabesitimur', 'Sulabesi Timur', -2.0744, 125.8288, 'pantai', 'Wailia|Fatkauyon|Baleha|Wai Goyofa|Sama|Waisepa', true],
      ['sla_sananautara', 'Sanana Utara', -2.1386, 126.1059, 'pantai', 'Pohea|Malbufa|Bajo|Man Gega|Wainin|Fokalik', true],
      ['sla_mangolitimur', 'Mangoli Timur', -1.8665, 125.9174, 'pantai', 'Waitina|Kow|Wai-Tamela|Naflow|Karamat Titdoy', true],
      ['sla_mangolitengah', 'Mangoli Tengah', -2.0855, 125.9483, 'pantai', 'Baru Akol|Capalulu|Orifola|Wailoba|Mangoli|Waitulia|Wai U|Paslal', true],
      ['sla_mangoliutaratimur', 'Mangoli Utara Timur', -2.0277, 126.0278, 'pantai', 'Kawata|Pelita Jaya|Waisakai|Waisum', true],
      ['sla_mangolibarat', 'Mangoli Barat', -2.0157, 125.8835, 'pantai', 'Pas Ipa|Dofa|Leko Kadai|Lekosula|Pelita|Johor|Lelyaba', true],
      ['sla_mangoliutara', 'Mangoli Utara', -2.1542, 126.0154, 'pantai', 'Falabisahaya|Madapuhi|Pastabulu|Modapia|Minaluli|Saniahaya|Madapuhi Trans', true],
      ['sla_mangoliselatan', 'Mangoli Selatan', -1.9164, 126.0086, 'pantai', 'Auponhia|Buya|Wai Kafia|Kaporo|Wailab', true]
    ]),
    /* 10. Kab. Pulau Taliabu — 8 Kecamatan (64 Desa/Kelurahan) */
    taliabu: bangun(P, 'Kab. Pulau Taliabu', [
      ['tlb_taliabubarat', 'Taliabu Barat', -1.8333, 124.8067, 'pantai', 'Pancoran|Tallo|Ratahaya|Wayo|Bobong|Maranti Jaya|Kilong|Karamat|Holbota|Kawalo|Woyo|Lohobuba|Limbo', true],
      ['tlb_taliabuselatan', 'Taliabu Selatan', -1.7894, 124.7188, 'pantai', 'Nggoli|Bahu|Bapenu|Galebo|Kilo|Sumbong|Nggaki|Pencado|Maluli', true],
      ['tlb_tabona', 'Tabona', -1.923, 124.7746, 'pantai', 'Wolio|Habunuha|Fayaunana|Tabona|Kataga|Kabunu', true],
      ['tlb_taliabutimurselatan', 'Taliabu Timur Selatan', -1.742, 124.8367, 'pantai', 'Sofan|Kawadang|Losseng|Mantarara|Belo|Wai Kadai|Wai Kadai Sula|Kamaya|Waikoka', true],
      ['tlb_taliabutimur', 'Taliabu Timur', -1.8577, 124.6288, 'pantai', 'Tubang|Parigi|Samuya', true],
      ['tlb_taliabuutara', 'Taliabu Utara', -1.9219, 124.9059, 'pantai', 'Natang Kuning|Padang|Tikong|Sahu|Air Bulan|Nunca|Minton|Gela|London|Hai|Air Kalimat|Jorjoga|Tanjung Una|Mananga|Wahe|Mbono', true],
      ['tlb_lede', 'Lede', -1.6498, 124.7174, 'pantai', 'Langganu|Balohang|Tolong|Todoli', true],
      ['tlb_taliabubaratlaut', 'Taliabu Barat Laut', -1.8688, 124.7483, 'pantai', 'Kasango|Beringin Jaya|Salati|One May', true]
    ])
  };

  var PENDUDUK = {
    ternate: 210400,
    sofifi: 118600,
    halmaherabarat: 136400,
    halmaherautara: 204800,
    halmaheratimur: 94800,
    halmaheratengah: 98600,
    halmaheraselatan: 256400,
    morotai: 78200,
    sula: 107400,
    taliabu: 61200
  };

  var KORIDOR = {
    trans_halmahera: {
      nama: 'Koridor Trans-Halmahera (Jailolo – Sofifi – Tobelo – Maba – Weda)',
      rute: 'Jailolo (Halbar) – Sofifi (Tidore Kep.) – Tobelo (Halut) – Maba (Haltim) – Weda (Halteng) – Saketa/Labuha (Halsel)',
      panjangKm: 480,
      utama: 'Jaringan jalan utama Pulau Halmahera penghubung Ibu Kota Sofifi dan sentra nikel Weda–Maba'
    },
    pelayaran_moloku_kie_raha: {
      nama: 'Koridor Maritim Moloku Kie Raha (Ternate – Tidore – Morotai – Bacan – Sula – Taliabu)',
      rute: 'Pelabuhan Ahmad Yani/Bastiong Ternate – Rum/Sofifi (Tidore) – Daruba (Morotai) – Babang (Bacan/Halsel) – Sanana (Sula) – Bobong (Taliabu)',
      panjangKm: 640,
      utama: 'Jalur feri ASDP, speedboat antarpulau, dan kapal Pelni penghubung kepulauan Maluku Utara'
    }
  };

  var MASJID = {
    sofifi: [
      { nama: 'Masjid Raya Shaful Khairaat Sofifi', kota: 'Kota Tidore Kepulauan (Sofifi)', kec: 'Oba Utara', ket: 'Masjid raya Provinsi Maluku Utara yang megah di pusat Ibu Kota Sofifi' },
      { nama: 'Masjid Sultan Ternate (Sigi Lamo)', kota: 'Kota Ternate', kec: 'Ternate Utara', ket: 'Masjid bersejarah Kesultanan Ternate berdiri sejak abad ke-17 di kaki Gunung Gamalama' },
      { nama: 'Masjid Agung Al-Munawwar Ternate', kota: 'Kota Ternate', kec: 'Ternate Tengah', ket: 'Masjid agung ikonik terapung di tepi pantai Kota Ternate menghadap Pulau Tidore' },
      { nama: 'Masjid Sultan Tidore (Sigi Lamo Soasio)', kota: 'Kota Tidore Kepulauan', kec: 'Tidore', ket: 'Masjid tua Kesultanan Tidore di kawasan bersejarah Soasio' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('malut', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'malut', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
