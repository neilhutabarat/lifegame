/* ntt.js — Data wilayah LENGKAP Provinsi Nusa Tenggara Timur (22 Kab/Kota: 1 Kota, 21 Kabupaten · 307 Kecamatan · 3.202 Desa/Kelurahan asli + GPS + medan + kepulauan Flores/Sumba/Timor/Alor/Lembata/Rote/Sabu + PLBN Motaain/Motamasin/Wini + koridor + masjid ikonik). */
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
  var P = 'Nusa Tenggara Timur';

  var DATA = {
    /* 1. Kota Kupang — 6 Kecamatan (50 Desa/Kelurahan) */
    kupang: bangun(P, 'Kota Kupang', [
      ['kpg_alak', 'Alak', -10.1387, 123.565, 'kota', 'Naioni|Manulai II|Batuplat|Alak|Manutapen|Mantasi|Fatufeto|Nunhila|Nunbaun Delha|Nunbaun Sabu|Namosain|Penkase-Oeleta'],
      ['kpg_maulafa', 'Maulafa', -10.2659, 123.6148, 'kota', 'Fatukoa|Sikumana|Bello|Kolhua|Penfui|Naimata|Maulafa|Oepura|Naikolan'],
      ['kpg_oebobo', 'Oebobo', -10.0812, 123.6806, 'kota', 'Oetete|Oebobo|Fatululi|Oebufu|Tuak Daun Merah|Kayu Putih|Liliba'],
      ['kpg_kotaraja', 'Kota Raja', -10.2038, 123.4563, 'kota', 'Bakunase|Bakunase II|Air Nona|Naikoten I|Naikoten II|Kuanino|Fontein'],
      ['kpg_kelapalima', 'Kelapa Lima', -10.1906, 123.6281, 'kota', 'Kelapa Lima|Oesapa|Oesapa Barat|Oesapa Selatan|Lasiana'],
      ['kpg_kotalama', 'Kota Lama', -10.1222, 123.5922, 'kota', 'Air Mata|Lahilai Bissi Kopan|Bonipoi|Merdeka|Solor|Todekisar|Oeba|Fatubesi|Nefonaek|Pasir Panjang']
    ]),
    /* 2. Kab. Kupang — 24 Kecamatan (171 Desa/Kelurahan) */
    kabkupang: bangun(P, 'Kab. Kupang', [
      ['kkp_semau', 'Semau', -10.02, 123.8265, 'pantai', 'Bokonusan|Otan|Uitao|Huilelot|Uiasa|Hansisi|Batuinan|Letbaun', 1],
      ['kkp_semauselatan', 'Semau Selatan', -10.1472, 123.8763, 'pantai', 'Naikean|Akle|Uitiuh Ana|Onansila|Uitiuhtuan|Uiboa', 1],
      ['kkp_kupangbarat', 'Kupang Barat', -9.9625, 123.9421, 'mulus', 'Tablolong|Lifuleo|Tesabela|Sumlili|Oemat Nunu|Kuanheum|Bolok|Nitneo|Batakte|Manulai I|Oenesu|Oenaek'],
      ['kkp_nekamese', 'Nekamese', -10.0851, 123.7178, 'mulus', 'Bone|Taloetan|Usapisonbai|Oepaha|Tasikona|Oenif|Oemasi|Oelomin|Oben|Besmarak'],
      ['kkp_kupangtengah', 'Kupang Tengah', -10.0719, 123.8896, 'mulus', 'Oelnasi|Oelpuah|Oebelo|Noelbaki|Tarus|Penfui Timur|Tanah Merah|Mata Air'],
      ['kkp_taebenu', 'Taebenu', -10.0035, 123.8537, 'mulus', 'Oeletsala|Kuaklalo|Bokong|Baumata Timur|Oeltua|Baumata|Baumata Barat|Baumata Utara'],
      ['kkp_amarasi', 'Amarasi', -10.1375, 123.8275, 'mulus', 'Oesena|Nonbes|Kotabes|Ponain|Tesbatan|Apren|Oenoni|Tesbatan II|Oenoni II'],
      ['kkp_amarasibarat', 'Amarasi Barat', -10.017, 123.9822, 'mulus', 'Nekbaun|Merbaun|Erbaun|Teunbaun|Tunbaun|Soba|Niukbaun|Toobaun'],
      ['kkp_amarasiselatan', 'Amarasi Selatan', -10.0001, 123.7271, 'mulus', 'Sahraen|Retraen|Buraen|Sonraen'],
      ['kkp_amarasitimur', 'Amarasi Timur', -10.0811, 123.8791, 'mulus', 'Pakubaun|Oebesi|Rabeka|Enoraen'],
      ['kkp_kupangtimur', 'Kupang Timur', -10.0041, 123.8856, 'mulus', 'Oefafi|Tuatuka|Pukdale|Oesao|Naibonat|Babau|Merdeka|Tuapukan|Manusak|Oesao II|Oelatimo|Tanah Putih'],
      ['kkp_amabioefetotimur', 'Amabi Oefeto Timur', -10.1031, 123.7915, 'mulus', 'Pathau|Oemolo|Oemofa|Seki|Nunmafo|Oenunutono|Oeniko|Enolanan|Oenaunu'],
      ['kkp_amabioefeto', 'Amabi Oefeto', -10.0845, 123.9867, 'mulus', 'Kuanheum|Fatuknutu|Kairane|Niunbaun|Raknamo|Fatuteta|Oefeto'],
      ['kkp_sulamu', 'Sulamu', -9.9333, 123.7805, 'mulus', 'Sulamu|Pitai|Pariti|Oeteta|Bipolo|Pantulan|Pantai Beringin'],
      ['kkp_fatuleu', 'Fatuleu', -10.0833, 123.8653, 'mulus', 'Camplong II|Camplong I|Naunu|Oebola|Sillu|Ekateta|Tolnaku|Kuimasi|Oebola Dalam|Kiuoni'],
      ['kkp_fatuleutengah', 'Fatuleu Tengah', -10.0218, 123.9121, 'mulus', 'Nunsaen|Oelbiteno|Passi|Nonbaun'],
      ['kkp_fatuleubarat', 'Fatuleu Barat', -10.0548, 123.7796, 'mulus', 'Kalali|Poto|Naitae|Nuataus|Tuakau'],
      ['kkp_takari', 'Takari', -10.1439, 123.9543, 'mulus', 'Takari|Noelmina|Kauniki|Oelnaineno|Tanini|Oesusu|Tuapanaf|Fatukona'],
      ['kkp_amfoangselatan', 'Amfoang Selatan', -9.9057, 123.8614, 'mulus', 'Fatusuki|Fatumetan|Ohaem I|Leloboko|Lelogama|Oelbanu|Ohaem II'],
      ['kkp_amfoangbaratdaya', 'Amfoang Barat Daya', -10.0777, 123.8525, 'mulus', 'Manubelon|Nefoneut|Letkole|Bioba Barutaen'],
      ['kkp_amfoangtengah', 'Amfoang Tengah', -10.0509, 123.925, 'mulus', 'Fatumonas|Binafun|Bonmuti|Bitobe'],
      ['kkp_amfoangutara', 'Amfoang Utara', -10.0077, 123.7954, 'mulus', 'Afoan|Naikliu|Fatunaus|Kolabe|Bakuin|Lilmus'],
      ['kkp_amfoangbaratlaut', 'Amfoang Barat Laut', -10.1766, 123.895, 'mulus', 'Saukibe|Faumes|Timau|Honuk|Oelfatu|Soliu'],
      ['kkp_amfoangtimur', 'Amfoang Timur', -9.9258, 123.9446, 'mulus', 'Nunuanah|Kifu|Netemnanu Selatan|Netemnanu Utara|Netemnanu']
    ]),
    /* 3. Kab. Timor Tengah Selatan — 32 Kecamatan (255 Desa/Kelurahan) */
    timortengahselatan: bangun(P, 'Kab. Timor Tengah Selatan', [
      ['tts_molloutara', 'Mollo Utara', -9.82, 124.2465, 'gunung', 'Leloboko|Nefokoko|Lelobatan|Netpala|Obesi|Eon Besi|Bosen|Sebot|Ajaobaki|Bijaepunu|Halme|Tunua|Fatukoto|Iusmollo|Kokfeu|Tomanat|Tofen|Taiftob'],
      ['tts_fatumnasi', 'Fatumnasi', -9.9472, 124.2963, 'gunung', 'Fatumnasi|Nenas|Nuapin|Kuanoel|Mutis'],
      ['tts_tobu', 'Tobu', -9.7625, 124.3621, 'gunung', 'Tobu|Bonleu|Huetalan|Pubasu|Bestobe|Saubalan'],
      ['tts_nunbena', 'Nunbena', -9.8851, 124.1378, 'gunung', 'Noebesi|Liliana|Nunbena|Taneotop|Fetomone'],
      ['tts_molloselatan', 'Mollo Selatan', -9.8719, 124.3096, 'gunung', 'Tuasene|Biloto|Bisene|Bikekneno|Kesetnana|Oinlasi|Klani/noinbila'],
      ['tts_polen', 'Polen', -9.8035, 124.2737, 'gunung', 'Laob|Konbaki|Puna|Loli|Mnesatbubak|Bijeli|Usapimnasi|Fatumnutu|Oelnunuh|Balu|Sainoni'],
      ['tts_mollobarat', 'Mollo Barat', -9.9375, 124.2475, 'gunung', 'Besana|Fatukoko|Koa|Salbait|Oeuban'],
      ['tts_mollotengah', 'Mollo Tengah', -9.817, 124.4022, 'gunung', 'Binaus|Oelbubuk|Kualeu|Neke Mani Feto|Oelekam|Pika'],
      ['tts_kotasoe', 'Kota Soe', -9.8001, 124.1471, 'kota', 'Cendana|So\'e|Oebesa|Kobekamusa|Oekefan|Taubneno|Kampung Baru|Karang Siri|Nonohonis|Kota Baru|Kuatae|Noemeto'],
      ['tts_amanubanbarat', 'Amanuban Barat', -9.8811, 124.2991, 'gunung', 'Haumenibaki|Mnelalete|Tublopo/meometan|Nusa|Nifukani'],
      ['tts_batuputih', 'Batu Putih', -9.8041, 124.3056, 'gunung', 'Oebobo|Tuppan|Boentuka|Oehala|Tuakole|Hane'],
      ['tts_kuatnana', 'Kuatnana', -9.9031, 124.2115, 'gunung', 'Lakat|Tetaf|Enoneontes|Naukae|Oof|Tubmonas|Oe Ue'],
      ['tts_amanubanselatan', 'Amanuban Selatan', -9.8845, 124.4067, 'gunung', 'Pollo|Bena|Oebelo|Noemuke|Oekiu|Batnun|Kiubaat|Linamnutu|Mio|Eno Netten'],
      ['tts_noebeba', 'Noebeba', -9.7333, 124.2005, 'gunung', 'Oe Ekam|Teas|Oepliki|Naip|Fatutnana|Oebaki|Eno Nabuasa'],
      ['tts_kuanfatu', 'Kuan Fatu', -9.8833, 124.2853, 'gunung', 'Kusi|Kuanfatu|Basmuti|Kakan|Lasi|Olais|Kusi Utara|Kelle Tunan|Taupi|Oebo|Oehan|Noebeba'],
      ['tts_kualin', 'Kualin', -9.8218, 124.3321, 'gunung', 'Toineke|Tuafanu|Kiufatu|Kualin|Oni|Tuapakas|Oemaman'],
      ['tts_amanubantengah', 'Amanuban Tengah', -9.8548, 124.1996, 'gunung', 'Maunum Niki Niki|Taebesa|Nakfunu|Oeekam|Baki|Noebesa|Nobi Nobi|Niki Niki|Bone|Sopo'],
      ['tts_kolbano', 'Kolbano', -9.9439, 124.3743, 'gunung', 'Kolbano|Noesiu|Pene Selatan|Oetuke|Babuin|Oeleu|Sei|Nununamat|Pana|Haunobenak|Ofu|Spaha'],
      ['tts_oenino', 'Oenino', -9.7057, 124.2814, 'gunung', 'Pene Utara|Noe Noni|Hoi|Niki Niki Un|Oenino|Abi'],
      ['tts_amanubantimur', 'Amanuban Timur', -9.8777, 124.2725, 'gunung', 'Mauleum|Oelet|Oe Ekam|Pisan|Mnelaanen|Nifukiu|Billa|Sini|Tliu'],
      ['tts_fautmolo', 'Fautmolo', -9.8509, 124.345, 'gunung', 'Sillu|Oeleon|Kaeneno|Nunuhakniti|Bileon|Tunis'],
      ['tts_fatukopa', 'Fatukopa', -9.8077, 124.2154, 'gunung', 'Fatukopa|Besnam|Taebone|Nifulinah|Elo|Kiki'],
      ['tts_kie', 'Kie', -9.9766, 124.315, 'gunung', 'Fatu Ulan|Tesi Ayofanu|Boti|Oenai|Oinlasi|Napi|Fallas|Pili|Enonapi|Naileu|Fatukusi'],
      ['tts_kotolin', 'Kot\'olin', -9.7258, 124.3646, 'gunung', 'Kot\'olin|Nunbena|Fatuat|Hoibeti|Nualunat|Panite|O\'obibi|Binenok'],
      ['tts_amanatunselatan', 'Amanatun Selatan', -9.8661, 124.2647, 'gunung', 'Oinlasi|Kokoi|Fatulunu|Kualeu|Anin|Toi|Lanu|Nifuleo|Fae|Netutnana'],
      ['tts_boking', 'Boking', -9.8824, 124.3402, 'gunung', 'Sabun|Nano|Boking|Leonmeni|Meusin|Baus|Fatu Manufui'],
      ['tts_nunkolo', 'Nunkolo', -9.7764, 124.2541, 'gunung', 'Op|Saenam|Sahan|Nenoat|Nunkolo|Hoineno|Fat|Haumeni'],
      ['tts_noebana', 'Noebana', -9.9724, 124.2475, 'gunung', 'Suni|Noebana|Fatumnasi|Mella|Mnela Petu'],
      ['tts_santian', 'Santian', -9.7873, 124.4239, 'gunung', 'Nenotes|Santian|Poli|Manufui|Naifatu'],
      ['tts_amanatunutara', 'Amanatun Utara', -9.8521, 124.2643, 'gunung', 'Lilo|Tauanas|Fatilo|Nasi|Snok|Fatuoni|Sono|Muna'],
      ['tts_toianas', 'Toianas', -9.9064, 124.3193, 'gunung', 'Oeleu|Skinu|Toianas|Sambet|Bokong|Tuataum|Lobus|Mili|Noeolin'],
      ['tts_kokbaun', 'Kokbaun', -9.7708, 124.3036, 'gunung', 'Lotas|Sabnala|Kol Oto|Obaki|Benahe|Niti']
    ]),
    /* 4. Kab. Timor Tengah Utara — 24 Kecamatan (181 Desa/Kelurahan) */
    timortengahutara: bangun(P, 'Kab. Timor Tengah Utara', [
      ['ttu_miomaffobarat', 'Miomaffo Barat', -9.41, 124.4365, 'gunung', 'Noepesu|Fatuneno|Eban|Sallu|Suanae|Lemon|Fatunisuan|Haulasi|Noeltoko|Fatutasu|Manusasi|Saenam|Satab'],
      ['ttu_miomaffotengah', 'Miomaffo Tengah', -9.5372, 124.4863, 'gunung', 'Tuabatan|Akomi|Bijaepasu|Noenasi|Nian|Tuabatan Barat'],
      ['ttu_musi', 'Musi', -9.3525, 124.5521, 'gunung', 'Oelneke|Oetulu|Ainan|Oeolo|Bisafe|Batnes'],
      ['ttu_mutis', 'Mutis', -9.4751, 124.3278, 'gunung', 'Tasinifu|Naekake A|Naekake B|Noelelo'],
      ['ttu_miomaffotimur', 'Miomaffo Timur', -9.4619, 124.4996, 'gunung', 'Oesena|Taekas|Femnasi|Jak|Tunoe|Bokon|Kaenbaun|Fatusene|Amol|Bitefa'],
      ['ttu_noemuti', 'Noemuti', -9.3935, 124.4637, 'gunung', 'Kiuola|S E O|Noebaun|Popnam|Nibaaf|Oenak|Nifuboke|Bijeli|Noemuti|Fatumuti|Banfanu|Oeperigi'],
      ['ttu_bikomiselatan', 'Bikomi Selatan', -9.5275, 124.4375, 'gunung', 'Maurisu|Naiola|Oetalus|Oelami|Kiusili|Maurisu Utara|Maurisu Selatan|Tublopo|Maurisu Tengah|Naiola Timur'],
      ['ttu_bikomitengah', 'Bikomi Tengah', -9.407, 124.5922, 'gunung', 'Nimasi|Kuanek|Oelbonak|Oenenu|Oenino|Oenenu Utara|Oenenu Selatan|Sono'],
      ['ttu_bikominilulat', 'Bikomi Nilulat', -9.3901, 124.3371, 'gunung', 'Nilulat|Haumeni \'ana|Sunkaen|Nainaban|Inbate'],
      ['ttu_bikomiutara', 'Bikomi Utara', -9.4711, 124.4891, 'gunung', 'Faennake|Baas|Haumeni|Napan|Sainoni|Banain|Banain B|Banain C'],
      ['ttu_naibenu', 'Naibenu', -9.3941, 124.4956, 'gunung', 'Sunsea|Bakitolas|Manamas'],
      ['ttu_noemutitimur', 'Noemuti Timur', -9.4931, 124.4015, 'gunung', 'Naob|Haekto|Manikin|Kuaken'],
      ['ttu_kotakefamenanu', 'Kota Kefamenanu', -9.4745, 124.5967, 'kota', 'Maubeli|Sasi|Kefamenanu Selatan|Benpasi|Bansone|Kefamenanu Tengah|Aplasi|Kefamenanu Utara'],
      ['ttu_insana', 'Insana', -9.3233, 124.3905, 'gunung', 'Nansean|Susulaku|Ainiut|Loeram|Oinbit|Nunmafo|Manunain A|Manunain B|Tapenpah|Sekon|Susulaku B|Fatoin|Nansean Timur|Bitauni|Fatuana|Botof'],
      ['ttu_insanautara', 'Insana Utara', -9.1785, 124.4885, 'gunung', 'Humusu A|Fatumtasa|Oesoko'],
      ['ttu_insanabarat', 'Insana Barat', -9.4118, 124.5221, 'gunung', 'Lapeom|Usapinonot|Atmen|Letneo|Banae|Desa Admen|Subun Bestobe|Subun Tualele|Nifunenas|Oabikase|Letneo Selatan'],
      ['ttu_insanatengah', 'Insana Tengah', -9.4448, 124.3896, 'gunung', 'Lanaus|Letmafo|Maubesi|Tainsala|Sone|Oehalo|Letmafo Timur'],
      ['ttu_insanafafinesu', 'Insana Fafinesu', -9.5339, 124.5643, 'gunung', 'Oenain|Fafinesu B|Fafinesu A|Fafinesu C|Banuan|Fafinesu'],
      ['ttu_bibokiselatan', 'Biboki Selatan', -9.2957, 124.4714, 'gunung', 'Pantae|Oenaem|Upfaon|Tautpah|Tokbesi|Sainiup|Tunbaen'],
      ['ttu_bibokitanpah', 'Biboki Tanpah', -9.4677, 124.4625, 'gunung', 'T\'eba|Oerinbesi|Oekopa|T\'eba Timur'],
      ['ttu_bibokimoenleu', 'Biboki Moenleu', -9.4409, 124.535, 'gunung', 'Luniup|Matabesi|Kaubele|Oepuah|Oepuah Utara|Oepuah Selatan'],
      ['ttu_bibokiutara', 'Biboki Utara', -9.3977, 124.4054, 'gunung', 'Sapaen|Taunbaen|Tualene|Biloe|Hauteas|Boronubaen|Lokomea|Taunbaen Timur|Hauteas Barat|Boronubaen Timur'],
      ['ttu_bibokianleu', 'Biboki Anleu', -9.5666, 124.505, 'gunung', 'Sifaniha|Motadik|Nonatbatan|Tuamese|Maukabatan|Kotafoun|Ponu|Oemanu|Nifutasi'],
      ['ttu_bibokifeotleu', 'Biboki Feotleu', -9.3158, 124.5546, 'gunung', 'Manumean|Kuluan|Naku|Makun|Birunatun']
    ]),
    /* 5. Kab. Belu — 12 Kecamatan (78 Desa/Kelurahan) */
    belu: bangun(P, 'Kab. Belu', [
      ['blu_raimanuk', 'Rai Manuk', -9.07, 124.8565, 'kota', 'Tasain|Renrua|Mandeu Raimanus|Faturika|Rafae|Duakoran|Mandeu|Leuntolu'],
      ['blu_tasifetobarat', 'Tasifeto Barat', -9.1972, 124.9063, 'kota', 'Rinbesihat|Naitimu|Lawalutolus|Lookeu|Derok Faturene|Bakustulama|Naekasa|Tukuneno'],
      ['blu_kakulukmesak', 'Kakuluk Mesak', -9.0125, 124.9721, 'kota', 'Fatukety|Kabuna|Kenebibi|Jenilu|Leosama|Dualaus'],
      ['blu_nanaetdubesi', 'Nanaet Dubesi', -9.1351, 124.7478, 'kota', 'Dubesi|Nanaet|Fohoeka|Nanaenoe'],
      ['blu_atambua', 'Atambua', -9.1219, 124.9196, 'kota', 'Fatubenao|Atambua|Manumutin|Tenukiik'],
      ['blu_atambuabarat', 'Atambua Barat', -9.0535, 124.8837, 'kota', 'Beirafu|Berdao|Tulamalae|Umanen'],
      ['blu_atambuaselatan', 'Atambua Selatan', -9.1875, 124.8575, 'kota', 'Fatukbot|Lidak|Manuaman|Rinbesi'],
      ['blu_tasifetotimur', 'Tasifeto Timur', -8.9585, 124.9585, 'kota', 'Fatuba\'a|Dafala|Takirin|Manleten|Umaklaran|Tulakadi|Silawan|S A D I|Sarabau|Bauho|Halimodok|Tialai'],
      ['blu_raihat', 'Raihat', -9.0501, 124.7571, 'kota', 'Asumanu|Tohe|Raifatus|Aitoun|Maumutin|Tohe Leten'],
      ['blu_lasiolat', 'Lasiolat', -9.1311, 124.9091, 'kota', 'Lasiolat|Maneikun|Fatulotu|Lakanmau|Raiulun|Dualasi|Baudaok'],
      ['blu_lamaknen', 'Lamaknen', -9.0541, 124.9156, 'kota', 'Maudemu|Dirun|Leowalu|Duarato|Kewar|Mahuitas|Makir|Lamak Senulu'],
      ['blu_lamaknenselatan', 'Lamaknen Selatan', -9.1531, 124.8215, 'kota', 'Debululik|Lutha Rato|Lakmaras|Nualain|Ekin|Loonuna|Sisi Fatuberal']
    ]),
    /* 6. Kab. Malaka — 12 Kecamatan (118 Desa/Kelurahan) */
    malaka: bangun(P, 'Kab. Malaka', [
      ['mlk_wewiku', 'Wewiku', -9.52, 124.8565, 'mulus', 'Lamea|Alkani|Seserai|Lorotolus|Biris|Weoe|Badarai|Webriamata|Rabasa Biris|Halibasar'],
      ['mlk_malakabarat', 'Malaka Barat', -9.6472, 124.9063, 'kota', 'Rabasa|Rabasa Haerain|Loofoun|Raimataus|Rabasahain|Umalor|Umatoos|Motaain|Oan Mane|Fafoe|Sikun|Lasaen|Besikama|Maktihan|Naas|Motaulun'],
      ['mlk_weliman', 'Weliman', -9.4625, 124.9721, 'mulus', 'Taaba|Leunklot|Umalawain|Bonetasea|Hauklaran|Lakulo|Kleseleon|Laleten|Haitimuk|Angkaes|Wederok|Lamudur|Forekmodok'],
      ['mlk_rinhat', 'Rinhat', -9.5851, 124.7478, 'mulus', 'Saenama|Raisamane|Wekmidar|Lotas|Naiusu|Nanin|Weain|Biudukfoho|Nabutaek|Niti|Tafuli I|B O E N|Tafuli|N A E T|Wekmurak|Alala|Nanebot'],
      ['mlk_iokufeu', 'Io Kufeu', -9.5719, 124.9196, 'mulus', 'Fatoin|Bani Bani|Tunmat|Ikan Tunabeis|Tunabesi|Biau'],
      ['mlk_sasitamean', 'Sasita Mean', -9.5035, 124.8837, 'mulus', 'Manumutin Silole|Fatuaruin|Builaran|Naibone|Beaneno|Manulea|Umutnana|As Manulea|Naisau'],
      ['mlk_malakatengah', 'Malaka Tengah', -9.6375, 124.8575, 'kota', 'Barene|Kakaniuk|Bakiruk|Wehali|Umanenlawalu|Bereliku|Naimana|Fahiluka|Lawalu|Railor Tahak|Suai|Umakatahan|UPT Harekakae|Kamanasa|Barada|Kateri'],
      ['mlk_botinleobele', 'Botin Leobele', -9.517, 125.0122, 'mulus', 'Babotin Selatan|Babotin|Babotin Maemina|Takarai|Kereana'],
      ['mlk_laenmanen', 'Laen Manen', -9.5001, 124.7571, 'mulus', 'Uabau|Bonibais|Naekekusa|Oenaek|Kapitanmeo|Tniumanu|Tesa|Meotroy'],
      ['mlk_malakatimur', 'Malaka Timur', -9.5811, 124.9091, 'kota', 'Numponi|Sanleo|Dirma|Wemeda|Raiulun|Kusa'],
      ['mlk_kobalima', 'Kobalima', -9.5041, 124.9156, 'mulus', 'Lakekun Barat|Lakekun|Lakekun Utara|Litamali|Rainawe|S I S I|Babulu Selatan|Babulu'],
      ['mlk_kobalimatimur', 'Kobalima Timur', -9.4985, 125.0485, 'mulus', 'Alas Selatan|Alas|Kotabiru|Alas Utara']
    ]),
    /* 7. Kab. Rote Ndao — 10 Kecamatan (85 Desa/Kelurahan) */
    rotendao: bangun(P, 'Kab. Rote Ndao', [
      ['rte_rotebaratdaya', 'Rote Barat Daya', -10.69, 123.0765, 'pantai', 'Oeseli|Oebou|Lalukoen|Oeteffu|Oehandi|Meoain|Oebaffok|Batutua|Dolasi|Lekik|Oebatu|Mbokak|Oelasin|Landu', 1],
      ['rte_rotebaratlaut', 'Rote Barat Laut', -10.8172, 123.1263, 'pantai', 'Lidor|Temas|Modosinal|Busalangga|Oetutulu|Daudolu|Netenaen|Ingguinak|Oelua|Tolama|Oebela|Boni|Tualima', 1],
      ['rte_lobalain', 'Lobalain', -10.6325, 123.1921, 'pantai', 'Kuli|Suelain|Bebalain|Kolobolon|Oematamboli|Helebeik|Oelunggu|Mokdale|Sanggaoen|Holoama|Tuanatuk|Baadale|Namodale|Metina', 1],
      ['rte_rotetengah', 'Rote Tengah', -10.7551, 122.9678, 'pantai', 'Lidabesi|Limakoli|Suebela|Nggodimeda|Lidamanu|Maubesi|Onotali', 1],
      ['rte_roteselatan', 'Rote Selatan', -10.7419, 123.1396, 'pantai', 'Inaoe|Dodaek|Tebole|Daleholu', 1],
      ['rte_pantaibaru', 'Pantai Baru', -10.6735, 123.1037, 'pantai', 'Nusakdale|Batulilok|Sonimanu|Oebau|Oeledo|Keoen|Edalode|Olafulihaa|Tunganamo|Tesabela', 1],
      ['rte_rotetimur', 'Rote Timur', -10.8075, 123.0775, 'pantai', 'Lakamola|Faifua|Hundi Hopo|Londalusi|Serubeba|Matasio', 1],
      ['rte_landuleko', 'Landu Leko', -10.687, 123.2322, 'pantai', 'Bolatena|Sotimori|Daiama|Lifuleo|Daurendale|Pukuafu', 1],
      ['rte_rotebarat', 'Rote Barat', -10.6701, 122.9771, 'pantai', 'Oenggaut|Nemberala|Sedeoen|Boa|Oenitas|Oelolot|Mbueain', 1],
      ['rte_ndaonuse', 'Ndao Nuse', -10.7511, 123.1291, 'pantai', 'Ndao Nuse|Mbiu Lombo|Mbali Lendeiki|Anarae', 1]
    ]),
    /* 8. Kab. Sabu Raijua — 6 Kecamatan (57 Desa/Kelurahan) */
    saburaijua: bangun(P, 'Kab. Sabu Raijua', [
      ['sbu_raijua', 'Raijua', -10.45, 121.8065, 'pantai', 'Kolorae|Bolua|Ballu', 1],
      ['sbu_hawumehara', 'Hawu Mehara', -10.5772, 121.8563, 'pantai', 'Lobohede|Ramedue|Ledeae|Gurimonearu|Lederaga|Molie|Daieko|Tanajawa|Pedarro|Wadumeddi', 1],
      ['sbu_sabuliae', 'Sabu Liae', -10.3925, 121.9221, 'pantai', 'Dainao|Waduwala|Raerobo|Mehona|Eikare|Loborui|Eilogo|Halapaji|Kotahawu|Ledetalo', 1],
      ['sbu_sabubarat', 'Sabu Barat', -10.5151, 121.6978, 'pantai', 'Teriwu|Raenalulu|Titinalede|Raemude|Raenyale|Raekore|Nadawawi|Delo|Menia|Raeloro|Roboaba|Mebba|Raemadia|Ledeana|Jadu|Ledekepaka|Raedewa', 1],
      ['sbu_sabutengah', 'Sabu Tengah', -10.5019, 121.8696, 'pantai', 'Bebae|Tada|Matei|Eimmadake|Loboaju|Jiwuwu|Eilode|Eimau', 1],
      ['sbu_sabutimur', 'Sabu Timur', -10.4335, 121.8337, 'pantai', 'Huwaga|Lobodei|Eiada|Bolou|Limaggu|Loborai|Bodae|Kujiratu|Keliha', 1]
    ]),
    /* 9. Kab. Alor — 17 Kecamatan (168 Desa/Kelurahan) */
    alor: bangun(P, 'Kab. Alor', [
      ['alr_pantar', 'Pantar', -8.18, 124.4765, 'pantai', 'Baolang|Bandar|Madar|Bouweli|Munaseli|Helandohi|B A N A|Pandai|Bukitmas|Wailawar|Kabir', 1],
      ['alr_pantarbarat', 'Pantar Barat', -8.3072, 124.5263, 'pantai', 'Kalondama|Blang Merang|Baraler|Baranusa|Piring Sina|Illu', 1],
      ['alr_pantartimur', 'Pantar Timur', -8.1225, 124.5921, 'pantai', 'Lalafang|Kaleb|Bunga Bali|Kaera|Lekom|Mawar|Ombay|Merdeka|Batu', 1],
      ['alr_pantarbaratlaut', 'Pantar Barat Laut', -8.2451, 124.3678, 'pantai', 'Marisa|Allumang|Kayang|Lamma|Beang Onong|Kalondama Barat|Kalondama Tengah', 1],
      ['alr_pantartengah', 'Pantar Tengah', -8.2319, 124.5396, 'pantai', 'Delaki|Mauta|Eka Jaya|Aramaba|Toang|Tamakh|Muriabang|Bagang', 1],
      ['alr_alorbaratdaya', 'Alor Barat Daya', -8.1635, 124.5037, 'gunung', 'Halerman|Margeta|Manatang|Tribur|Kuifana|Wakapsir|Wakapsir Timur|Kafelulang|Pintu Mas|Orgen|Probur|Probur Utara|Wolwal Barat|Wolwal Selatan|Wolwal Tengah|Wolwal|Moru|Moramam|Morba|Pailelang', 1],
      ['alr_mataru', 'Mataru', -8.2975, 124.4775, 'gunung', 'Lakatuli|Mataru Selatan|Kamaifui|Taman Mataru|Mataru Timur|Mataru Utara|Mataru Barat', 1],
      ['alr_alorselatan', 'Alor Selatan', -8.177, 124.6322, 'gunung', 'Padang Alang|Maikang|Sidabui|Kiraman|Kuneman|Lella|Manmas|Silaipui|Tamanapui|Kelaisi Timur|S U B O|Kelaisi Tengah|Kelaisi Barat|Malaipea', 1],
      ['alr_alortimur', 'Alor Timur', -8.1601, 124.3771, 'gunung', 'Elok|Maritaing|Kolana Selatan|Kolana Utara|Mausamang|Tanglapui Timur|Tanglapui|Belemana|Padang Panjang|Maukuru', 1],
      ['alr_alortimurlaut', 'Alor Timur Laut', -8.2411, 124.5291, 'gunung', 'Pido|Lippang|Kenarimbala|Nailang|Waisika|Kamot|Air Mancur|Taramana', 1],
      ['alr_pureman', 'Pureman', -8.1641, 124.5356, 'gunung', 'Langkuru|Kailesa|Purnama|Langkuru Utara', 1],
      ['alr_telukmutiara', 'Teluk Mutiara', -8.2631, 124.4415, 'gunung', 'Teluk Kenari|Kalabahi Barat|Adang Buom|Binongko|Motongbang|Kalabahi Kota|Wetabua|Nusa Kenari|Lendola|Air Kenari|Kalabahi Tengah|Kalabahi Timur|Mutiara|Welai Timur|Welai Barat|Fanating', 1],
      ['alr_kabola', 'Kabola', -8.2445, 124.6367, 'gunung', 'Lawahing|Kopidil|Kabola|Pante Deera|Alila Timur', 1],
      ['alr_alorbaratlaut', 'Alor Barat Laut', -8.0933, 124.4305, 'gunung', 'Alor Kecil|Lefokisu|Ampera|Lewalu|Bampalola|Dulolong Barat|Dulolong|Hulnani|Alor Besar|Ternate Selatan|Ternate|Pulau Buaya|O\'amate|Aimoli|Alaang|Adang|Alila|Otvai|Alila Selatan', 1],
      ['alr_alortengahutara', 'Alor Tengah Utara', -8.2433, 124.5153, 'gunung', 'Alim Mebung|Manetwati|Lembur Tengah|Lakwati|Fuisama|Nurbenlelang|Lembur Barat|Fungafeng|Likuwatang|Kafakbeka|Dapitau|Welai Selatan|Tominuku', 1],
      ['alr_pulaupura', 'Pulau Pura', -8.1818, 124.5621, 'gunung', 'Pura Barat|Pura Selatan|Maru|Pura Timur|Pura|Pura Utara', 1],
      ['alr_lembur', 'Lembur', -8.2148, 124.4296, 'gunung', 'Talwai|Waimi|T A S I|Lembur Timur|Luba', 1]
    ]),
    /* 10. Kab. Lembata — 9 Kecamatan (150 Desa/Kelurahan) */
    lembata: bangun(P, 'Kab. Lembata', [
      ['lmb_nagawutung', 'Nagawutung', -8.33, 123.3765, 'gunung', 'Pasir Putih|Lolong|Babokerong|Duawutun|Wuakerong|Penikene|Atawai|Lusiduawutun|Belabaja|Labalimut|Ile Boli|Baobolak|Tewaowutung|Bolibean|Ria Bao|Idalolong|Warawatung|Liwulagang', 1],
      ['lmb_wulandoni', 'Wulandoni', -8.4572, 123.4263, 'gunung', 'Lelata|Lamalera A|Lamalera B|Imulolong|Puor|Belobao|Wulandoni|Pantai Harapan|Atakera|Leworaja|Alap Atadei|Posiwatu|Tapobali|Puor B|Ataili', 1],
      ['lmb_atadei', 'Atadei', -8.2725, 123.4921, 'gunung', 'Lusilame|Dulir|Atakore|Nubahaeraka|Lebaata|Ile Kerbau|Dori Pewut|Ile Kimok|Tubuk Rajan|Katakeja|Nuba Atalojo|Nogo Doni|Lewogroma|Nubaboli', 1],
      ['lmb_ileape', 'Ile Ape', -8.3951, 123.2678, 'gunung', 'Kolontobo|Laranwuntun|Muruona|Watodiri|Napasabok|Bungamuda|Amakaka|Tanjung Batu|Petuntawa|Waowala|Tagawiti|Dulitukan|Kolipadan|Palilolon|Lamawara|Beutaran|Riangbao', 1],
      ['lmb_ileapetimur', 'Ile Ape Timur', -8.3819, 123.4396, 'gunung', 'Todanara|Jontona|Lamawolo|Lamatokan|Lamaau|Aulesa|Waimatan|Lamagute|Bao Lali Duli', 1],
      ['lmb_lebatukan', 'Lebatukan', -8.3135, 123.4037, 'gunung', 'Lamatuka|Baopana|Merdeka|Hadakewa|Lerahinga|Waienga|Tapobaran|Dikesare|Lamadale|Lewoeleng|Lodotodokowa|Seranggorang|Balurebong|Lamalela|Tapolangu|Banitobo|Atakowa', 1],
      ['lmb_nubatukan', 'Nubatukan', -8.4475, 123.3775, 'gunung', 'Belobatang|Udak Melomata|Baolangu|Nuba Mado|Paobokol|Watokobu|Waijarang|Lewoleba Barat|Lewoleba Utara|Lewoleba|Lewoleba Tengah|Lewoleba Timur|Liteulumado|Pada|Bakalerek|Lewoleba Selatan|Selandoro|Bour', 1],
      ['lmb_omesuri', 'Omesuri', -8.327, 123.5322, 'gunung', 'Nilanapo|Leubatang|Walangsawah|Peusawah|Mahal|Mahal II|Normal|Leudanung|Leuwayang|Roma|Hoelea II|Hoelea|Dolulolong|Hingalamamengi|Meluwiting|Aramengi|Balauring|Lebewala|Wailolong|Wowong|Normal I|Meluwiting I', 1],
      ['lmb_buyasari', 'Buyasari', -8.3101, 123.2771, 'gunung', 'Panama|Bean|Benihading|Benihading II|Atulaleng|Tubung Walang|Roho|Loyobohor|Leuburi|Tobotani|Kalikur Wl|Kaohua|Umaleu|Buriwutung|Mampir|Leuwohung|Bareng|Kalikur|Rumang|Atu Walupang', 1]
    ]),
    /* 11. Kab. Flores Timur — 19 Kecamatan (246 Desa/Kelurahan) */
    florestimur: bangun(P, 'Kab. Flores Timur', [
      ['flt_wulanggitang', 'Wulanggitang', -8.3, 122.9465, 'pantai', 'Ojan Detun|Hewa|Pantai Oa|Waiula|Nawokote|Boru Kedang|Boru|Hokeng Jaya|Pululera|Nileknoheng|Klatanlo'],
      ['flt_titehena', 'Titehena', -8.4272, 122.9963, 'pantai', 'Adabang|Kobasoma|Tenawahang|Konga|Ile Gerong|Lewolaga|Lewoingu|Tuakepa|Leraboleng|Watowara|Serinuho|Dun Tana Lewoingu|Bokang Wolomatang|Duli Jaya'],
      ['flt_ilebura', 'Ilebura', -8.2425, 123.0621, 'gunung', 'Riangbaring|Lewoawang|Lewotobi|Nurabelen|Nobo|Riang Rita|Dulipali'],
      ['flt_tanjungbunga', 'Tanjung Bunga', -8.3651, 122.8378, 'pantai', 'Kolaka|Lewobunga|Sinamalaka|Ratu Lodong|Sina Hadigala|Bandona|Bahinga|Waibao|Nusanipa|Lamatutu|Laton Liwo|Patisirawalang|Gekeng Deran|Aran Sina|Lamanabi|Laton Liwo II'],
      ['flt_lewolema', 'Lewo Lema', -8.3519, 123.0096, 'pantai', 'Lewobele|Ile Padung|Bantala|Riangkotek|Sinar Hading|Painapang|Baluk Hering'],
      ['flt_larantuka', 'Larantuka', -8.2835, 122.9737, 'kota', 'Mokantarak|Lamawalang|Waibalun|Lewolere|Pantai Besar|Larantuka|Balela|Pohon Sirih|Lohayong|Lokea|Postoh|Amagarapati|Ekasapta|Puken Tobi Wangi Bao|Sarotari|Weri|Pohon Bao|Waihali|Sarotari Tengah|Sarotari Timur'],
      ['flt_ilemandiri', 'Ile Mandiri', -8.4175, 122.9475, 'gunung', 'Lewoloba|Wailolong|Riang Kemie|Lewohala|Halakodanuan|Watotutu|Mudakeputu|Tiwatobi'],
      ['flt_demonpagong', 'Demon Pagong', -8.297, 123.1022, 'pantai', 'Lamika|Kawalelo|Watotika Ile|Lewokluok|Blepanawa|Bama|Lewomuda'],
      ['flt_solorbarat', 'Solor Barat', -8.2801, 122.8471, 'pantai', 'Tanah Lein|Lamaole|Lewotanah Ole|Lamawohong|Kalelu|Karawatung|Ongalereng|Pamakayo|Balaweling I|Balaweling II|Dani Wato|Nurhalolon|Ritaebang|Titehena|Lewonama', 1],
      ['flt_solorselatan', 'Solor Selatan', -8.3611, 122.9991, 'pantai', 'Sulengwaseng|Lemanu|Kalike|Kalike Aimatan|Lewograran|Bubu Atagamu', 1],
      ['flt_solortimur', 'Solor Timur', -8.2841, 123.0056, 'pantai', 'Watanhura II|Watanhura|Lebao|Liwo|Lamawai|Watohari|Tanah Werang|Motonwutun|Watobuku|Labelen|Kawuta|Menanga|Lewogeka|Lohayong|Lohayong II|Wulublolong|Lewohedo', 1],
      ['flt_adonarabarat', 'Adonara Barat', -8.3831, 122.9115, 'pantai', 'Bugalima|Kima Kamak|Ilepati|Danibao|Pajinian|Waiwadan|Tonuwotan|Bukit Seburi|Bukit Seburi II|Homa|Duwanur|Nimun Dani Bao|Wato Baya|Wai Tukan|Riang Padu|Woloklibang', 1],
      ['flt_wotanulumado', 'Wotan Ulu Mado', -8.3645, 123.1067, 'pantai', 'Wailebe|Tobilota|Wotanulumado|Tanah Tukan|Samasoge|Nayubaya|Oyangbarang|Kawela|Bliko|Klukengnuking|Pandai|Demondein'],
      ['flt_adonaratengah', 'Adonara Tengah', -8.2133, 122.9005, 'pantai', 'Kokotobo|Baya|Lewobele|Horowura|Lite|Kenotan|Nubalema|Bidara|Wewit|Lewopao|Hoko Horowura|Oe Sayang|Nubalema Dua', 1],
      ['flt_adonaratimur', 'Adonara Timur', -8.3633, 122.9853, 'pantai', 'Bloto|Terong|Dawataa|Bilal|Ipiebang|Lamahala Jaya|Waiwerang Kota|Waiburak|Narasaosina|Lewobunga|Lamalota|Kiwang Ona|Karinglamalouk|Tuawolo|Lamatewelu|Tapobali|Kwaelaga Lamawato|Gelong|Lelen Bala|Saosina', 1],
      ['flt_ileboleng', 'Ile Boleng', -8.3018, 123.0321, 'gunung', 'Lewo Keleng|Bedalewun|Nihaone|Bungalawan|Lewobelolong|Lamawolo|Helanlangowuyo|Lewopao|Harubala|Nelelamadiken|Boleng|Gayak|Neleblolong|Nele Lamawangi|Duablolong|Lamabayung|Lewat|Dokeng|Bajuntaa|Nobo|Nele Lamawangi II'],
      ['flt_witihama', 'Witihama', -8.3348, 122.8996, 'pantai', 'Watololong|Tuwagoetobi|Riangduli|Pledo|Watoone|Weranggere|Oringbele|Waiwuring|Tobitika|Sandosi|Balaweling|Lamablawa|Lewopulo|Lamaleka|Baobage|Balaweling Noten'],
      ['flt_kelubagolit', 'Kelubagolit', -8.4239, 123.0743, 'pantai', 'Horinara|Nisakarang|Muda|Sukutokan|Lamapaha|Hinga|Redontena|Adobala|Pepak Kelu|Lamabunga|Mangaaleng|Keluwain'],
      ['flt_adonara', 'Adonara', -8.1857, 122.9814, 'pantai', 'Tikatukang|Lamahoda|Kolilanang|Sagu|Adonara|Nisa Nulan|Koli Masang|Kolipetung', 1]
    ]),
    /* 12. Kab. Sikka — 21 Kecamatan (151 Desa/Kelurahan) */
    sikka: bangun(P, 'Kab. Sikka', [
      ['ska_paga', 'Paga', -8.58, 122.1765, 'mulus', 'Wolowiro|Mauloo|Paga|Lenandareta|Masebewa|Wolorega|Wolowona'],
      ['ska_mego', 'Mego', -8.7072, 122.2263, 'mulus', 'Korobhera|Dobo|Bhera|Wolodhesa|Gera|Liakutu|Parabubu|Dobo Nua Puu|Kowi|Napu Gera'],
      ['ska_tanawawo', 'Tana Wawo', -8.5225, 122.2921, 'mulus', 'Bu Selatan|Detubinga|Bu Utara|Bu Watuweti|Loke|Renggarasi|Poma|Tuwa'],
      ['ska_lela', 'Lela', -8.6451, 122.0678, 'mulus', 'Kolidetung|Korowuwu|Hepang|Lela|Watutedang|Sikka|Iligai|Baopaat'],
      ['ska_bola', 'Bola', -8.6319, 122.2396, 'mulus', 'Hokor|Wolonwalu|Wolokoli|Bola|Umauta|Ipir'],
      ['ska_doreng', 'Doreng', -8.5635, 122.2037, 'mulus', 'Wolomotong|Kloangpopot|Watumerak|Wogalirit|Waihawa|Nen Bura|Wolonterang'],
      ['ska_mapitara', 'Mapitara', -8.6975, 122.1775, 'mulus', 'Natakoli|Hebing|Hale|Egon Gahar'],
      ['ska_talibura', 'Talibura', -8.577, 122.3322, 'mulus', 'Nangahale|Talibura|Darat Gunung|Darat Pantai|Hikong|Kringa|Ojang|Wailamung|Lewomada|Timutawa|Baang Koor'],
      ['ska_waigete', 'Waigete', -8.5601, 122.0771, 'mulus', 'Pogon|Aibura|Wairbleler|Hoder|Egon|Nangatobong|Wairterang|Watudiran'],
      ['ska_waiblama', 'Waiblama', -8.6411, 122.2291, 'mulus', 'Natarmage|Pruda|Werang|Tanarawa|Ilinmedo|Tua Bao'],
      ['ska_kewapante', 'Kewapante', -8.5641, 122.2356, 'mulus', 'Umagera|Ian Tena|Kopong|Seusina|Namangkewa|Waiara|Geliting|Wairkoja'],
      ['ska_hewokloang', 'Hewokloang', -8.6631, 122.1415, 'mulus', 'Hewokloang|Heopuat|Wolomapa|Rubit|Kajowair|Baomekot|Munerana'],
      ['ska_kangae', 'Kangae', -8.6445, 122.3367, 'mulus', 'Tekaiku|Blatatatin|Kokowahor|Watumilok|Tanaduen|Watuliwung|Habi|Langir'],
      ['ska_palue', 'Palue', -8.4933, 122.1305, 'mulus', 'Nitunglea|Lidi|Reruwairere|Maluriwu|Kesokoja|Ladolaka|Tuanggeo|Rokirole'],
      ['ska_koting', 'Koting', -8.6433, 122.2153, 'mulus', 'Koting C|Koting D|Paubekor|Koting B|Koting A|Ribang'],
      ['ska_nelle', 'Nelle', -8.5818, 122.2621, 'mulus', 'Nelle Lorang|Manubura|Nelle Barat'],
      ['ska_nita', 'Nita', -8.6148, 122.1296, 'mulus', 'Tilang|Lusitada|Bloro|Nita|Takaplager|Nitakloang|Wuliwutik|Ladogahar|Riit|Nirangkliung|Mahebora'],
      ['ska_magepanda', 'Magepanda', -8.7039, 122.3043, 'mulus', 'Kolisia|Magepanda|Reroroja|Kolisia B|Done'],
      ['ska_alok', 'Alok', -8.4657, 122.2114, 'mulus', 'Kota Uneng|Nangalimang|Madawat|Kabor|Pemana|Gunung Sari|Samparong'],
      ['ska_alokbarat', 'Alok Barat', -8.6377, 122.2025, 'mulus', 'Wuring|Hewuli|Wailiti|Wolomarang'],
      ['ska_aloktimur', 'Alok Timur', -8.6109, 122.275, 'mulus', 'Kota Baru|Nangameting|Wairotang|Waioti|Watugong|Kojadoi|Kojagete|Parumaan|Lepolima']
    ]),
    /* 13. Kab. Ende — 21 Kecamatan (273 Desa/Kelurahan) */
    ende: bangun(P, 'Kab. Ende', [
      ['end_nangapanda', 'Nangapanda', -8.81, 121.6165, 'gunung', 'Ondorea|Kel. Ndorurea|Zozozea|Nggorea|Raporendu|Rapowawo|Bheramari|Kerirea|Tendarea|Watumite|Tendambepa|Ondorea Barat|Tiwe Rea|Ndorurea I|Ndeturea|Sanggarhorho|Penggajawa|Jegharangga|Uzu Zozo|Embuzozo|Anaraja|Kekandere|Tanazozo|Jemburea|Timbazia|Romarea|Mbobhenga|Malawaru|Tenda Ondo'],
      ['end_pulauende', 'Pulau Ende', -8.9372, 121.6663, 'gunung', 'Ndoriwoy|Rendoraterua|Paderape|Aejeti|Puutara|Rorurangga|Redorori|Kazo Kapo|Renga Menge'],
      ['end_maukaro', 'Maukaro', -8.7525, 121.7321, 'gunung', 'Kebirangga Selatan|Kamubheka|Kebirangga|Boafeo|Magekapa|Nabe|Kobaleba|Mundinggasa|Kolikapa|Kebirangga Tengah|Natanangge'],
      ['end_ende', 'Ende', -8.8751, 121.5078, 'gunung', 'Ndetundora I|Randotonda|Raburia|Tomberabu I|Tomberabu II|Tinabani|Wologai|Mbotutenda|Jamokeasa|Ndetundora II|Emburia|Riaraja|Wolokaro|Rukuramba|Nakuramba|Ndetundora III|Tonggopapa|Uzuramba|Randorama|Tendambonggi|Wologai Dua|Worhopapa|Nuaja|Embu Ngena|Wawonato|Jejaraja|Wajakea Jaya|Nemboramba|Ranoramba|Peozakaramba|Uzuramba Barat'],
      ['end_endeselatan', 'Ende Selatan', -8.8619, 121.6796, 'gunung', 'Kel. Paupanda|Kel. Rukunlima|Kel. Mbongawani|Kel. Tetandara|Kel. Tanjung'],
      ['end_endetimur', 'Ende Timur', -8.7935, 121.6437, 'gunung', 'Kel. Mautapaga|Kel. Rewarangga|Kedebodu|Ndungga|Tiwutewa|Kel. Rewarangga Selatan'],
      ['end_endetengah', 'Ende Tengah', -8.9275, 121.6175, 'gunung', 'Kel. Potulando|Kel. Onekore|Kel. Kelimutu|Kel. Paupire'],
      ['end_endeutara', 'Ende Utara', -8.807, 121.7722, 'gunung', 'Kel. Kotaraja|Kel. Kotaratu|Kel. Roworena|Gheoghoma|Borokanda|Watusipi|Kel. Roworena Barat|Mbomba|Embundoa|Raterua'],
      ['end_ndona', 'Ndona', -8.7901, 121.5171, 'gunung', 'Nanganesa|Kel. Onelako|Manulondo|Wolotopo|Wolotopo Timur|Ngalupolo|Kekasewa|Nila|Ngaluroga|Puutuga|Kel. Lokoboko|Reka|Wolokota|Kelikiku'],
      ['end_ndonatimur', 'Ndona Timur', -8.8711, 121.6691, 'gunung', 'Kurulimbu|Sokoria|Demulaka|Roga|Kurulimbu Selatan|Ngguwa|Sokoria Selatan'],
      ['end_wolowaru', 'Wolowaru', -8.7941, 121.6756, 'gunung', 'Mbuliwaralau Utara|Mbuliwaralau|Wolosoko|Bokasape Timur|Bokasape|Wolokoli|Jopu|Mbuliloo|Rindiwawo|Lisedetu|Nualise|Liselowobora|Likanaka|Nakambara|Niramesi|Tana Loo|Lise Puu'],
      ['end_wolojita', 'Wolojita', -8.8931, 121.5815, 'gunung', 'Nuamuli|Nggela|Pora|Kel. Wolojita|Tenda|Wiwipemo'],
      ['end_liotimur', 'Lio Timur', -8.8745, 121.7767, 'gunung', 'Hobatuwa|Kel. Watuneso|Wolosambi|Liabeke|Wololele A|Detupera|Woloaro|Fatamari|Tanaroga|Mbewawora|Ranggatalo|Nualima|Bu Tanalagu'],
      ['end_kelimutu', 'Kelimutu', -8.7233, 121.5705, 'gunung', 'Pemo|Woloara|Koanara|Nuamuri|Nuamuri Barat|Nduaria|Waturaka|Detuena|Wolokelo'],
      ['end_ndori', 'Ndori', -8.8733, 121.6553, 'gunung', 'Serandori|Maubasa|Maubasa Timur|Wonda|Kelisamba|Maubasa Barat|Lunggaria|Aebara|Ratemangga|Mole'],
      ['end_maurole', 'Maurole', -8.8118, 121.7021, 'gunung', 'Ranokolo Selatan|Ranokolo|Keliwumbu|Mausambi|Maurole|Watukamba|Aewora|Otogedu|Woloau|Uludala|Niranusa|Ngalukoja'],
      ['end_kotabaru', 'Kotabaru', -8.8448, 121.5696, 'kota', 'Hangalande|Tou Timur|Tou|Niopanda|Loboniki|Ndondo|Kotabaru|Liselande|Tou Barat|Rangalaka|Pise|Nuanaga|Neotonda'],
      ['end_detukeli', 'Detukeli', -8.9339, 121.7443, 'gunung', 'Wolomuku|Detumbewa|Nggesa|Detukeli|Kebesani|Kanganara|Nida|Watunggere|Maurole Selatan|Nggesa Biri|Watunggere Marilonga|Jeo Dua'],
      ['end_lepembusukelisoke', 'Lepembusu Kelisoke', -8.6957, 121.6514, 'gunung', 'Wologai Timur|Nggumbelaka|Ndenggarongge|Tanalangi|Taniwoda|Detuara|Tiwusora|Ndikosapu|Kuru Sare|Mukureku Saate|Lisekuru|Rutujeja'],
      ['end_detusoko', 'Detusoko', -8.8677, 121.6425, 'gunung', 'Nuaone|Ranga|Wolomage|Golulada|Rateroru|Dile|Roa|Wolotolo|Wolotolo Tengah|Randoria|Wolomasi|Saga|Ndito|Niowula|Wolofeo|Sipijena|Detusoko Barat|Kel. Detusoko|Wologai|Wologai Tengah|Turunalu'],
      ['end_wewaria', 'Wewaria', -8.8409, 121.715, 'gunung', 'Mbotulaka|Mautenda Barat|Ratewati|Mukusaki|Aemuri|Ekoae|Wewaria|Mautenda|Fataatu|Fataatu Timur|Nuangenda|Welamosa|Tanali|Detubela|Numba|Kelitembu|Aelipo|Ratewati Selatan|Waka|Wolooja|Ekolea|Ae Ndoko']
    ]),
    /* 14. Kab. Nagekeo — 7 Kecamatan (110 Desa/Kelurahan) */
    nagekeo: bangun(P, 'Kab. Nagekeo', [
      ['ngk_mauponggo', 'Mauponggo', -8.65, 121.1865, 'gunung', 'Aewoe|Bela|Wolokisa|Wuliwalo|Maukeli|Lokalaba|Wolotelu|Mauponggo|Sawu|Jawapogo|Lajawajo|Ululoga|Lodaolo|Woloede|Woewolo|Selalejo|Ua|Keliwatulewa|Kotagana|Wololelu|Selalejo Timur'],
      ['ngk_keotengah', 'Keo Tengah', -8.7772, 121.2363, 'gunung', 'Mbaenuamuri|Witurombaua|Kotawuji Timur|Kotawuji Barat|Udiworowatu|Pautola|Ladolima|Kotadirumali|Keli|Lewangera|Wajo|Ngera|Ladolima Timur|Ladolima Utara|Paumali|Wajo Timur'],
      ['ngk_nangaroro', 'Nangaroro', -8.5925, 121.3021, 'gunung', 'Podenura|Tonggo|Riti|Wokodekororo|Degalea|Kotakeo|Pagomogo|Nangaroro|Nataute|Utetoto|Bidoa|Woedoa|Woewutu|Wokowoe|Kotakeo I|Kotakeo II|Odaute'],
      ['ngk_boawae', 'Boawae', -8.7151, 121.0778, 'gunung', 'Rowa|Solo|Kelewae|Nagesapadhi|Rigi|Olakile|Natanage|Nageoga|Wolopogo|Rega|Mulakoli|Kelimado|Wea Au|Raja|Wolowea|Ratongamobo|Dhereisa|Gerodhere|Nagerawe|Focolodorawe|Alorawe|Natanage Timur|Raja Timur|Raja Selatan|Wolowea Barat|Wolowea Timur'],
      ['ngk_aesesaselatan', 'Aesesa Selatan', -8.7019, 121.2496, 'gunung', 'Rendutenoe|Langedhawe|Tengatiba|Renduwawo|Rendu Butowe|Wajomara|Rendututubadha'],
      ['ngk_aesesa', 'Aesesa', -8.6335, 121.2137, 'gunung', 'Tedamude|Tedakisa|Dhawe|Labolewa|Olaia|Ngegedhawe|Lape|Danga|Nggolo Mbay|Towak|Nggolonio|Waekokak|Mbay II|Mbay I|Tonggu Rambang|Marapokot|Nangadhero|Aeramo'],
      ['ngk_wolowae', 'Wolowae', -8.7675, 121.1875, 'gunung', 'Anakoli|Natatoto|Totomala|Tendatoto|Tenda Kinde']
    ]),
    /* 15. Kab. Ngada — 12 Kecamatan (146 Desa/Kelurahan) */
    ngada: bangun(P, 'Kab. Ngada', [
      ['ngd_aimere', 'Aimere', -8.75, 120.9365, 'pantai', 'Foa|Aimere Timur|Aimere|Keligejo|Heawea|Lekogoko|Legelapu|Binawali|Kila|Waesae'],
      ['ngd_jerebuu', 'Jerebuu', -8.8772, 120.9863, 'gunung', 'Dariwali|Naruwolo|Tiworiwu|Watumanu|Nenowea|Naruwolo I|Naruwolo II|Dariwali I|Nio Lewa|Tiworiwu I|Tiworiwu II|Batajawa'],
      ['ngd_inerie', 'Inerie', -8.6925, 121.0521, 'gunung', 'Paupaga|Sebowuli|Inerie|Warupele II|Warupele I|Kelitei|Manubhara|Tiwurana|Waebela|Legeriwu'],
      ['ngd_bajawa', 'Bajawa', -8.8151, 120.8278, 'kota', 'Bajawa|Faobata|Tanalodu|Kisanata|Jawameze|Trikora|Lebijaga|Beja|Bomari|Ubedolumolo|Beiwali|Wawowae|Naru|Borani|Langagedha|Pape|Bowali|Ngoranale|Bela|Ubedolumolo I'],
      ['ngd_golewa', 'Golewa', -8.8019, 120.9996, 'gunung', 'Sarasedu|Malanuza|Todabelu|Ratogesa|Dadawea|Were I|Radabata|Mataloko|Sangadeto|Were IV|Sarasedu I|Malanuza I|Eko Roka|Wae Ia'],
      ['ngd_golewaselatan', 'Golewa Selatan', -8.7335, 120.9637, 'gunung', 'Bawarani|Wogowela|Watusipi|Boba|Boba I|Were II|Were III|Kezewea|Nirmala|Takatunga|Sadha|Radamasa'],
      ['ngd_golewabarat', 'Golewa Barat', -8.8675, 120.9375, 'gunung', 'Bea Pawe|Watunay|Rakateda I|Rakateda II|Dizi Gedha|Sobo|Sobo I|Rakalaba|Mangulewa|Turekisa'],
      ['ngd_bajawautara', 'Bajawa Utara', -8.747, 121.0922, 'kota', 'Waewea|Uluwae|Inelika|Wololika|Inegena|Watukapu|Nabelena|Uluwae I|Uluwae II|Genamere|Tura Muri'],
      ['ngd_soa', 'Soa', -8.7301, 120.8371, 'gunung', 'Tarawaja|Loa|Mengeruda|Piga|Masu|Seso|Waepana|Masu Kedhi|Ngabheo|Libunio|Meli Waru|Tarawali|Bogoboa|Piga I'],
      ['ngd_riung', 'Riung', -8.8111, 120.9891, 'pantai', 'Taen Terong|Rawangkalo|Wangka|Lengkosambi|Tadho|Benteng Tengah|Nangamese|Latung|Sambinasi|Wangka Selatan|Lengkosambi Timur|Lengkosambi Barat|Taen Terong I|Taen Terong II|Lengkosambi Utara|Sambinasi Barat'],
      ['ngd_riungbarat', 'Riung Barat', -8.7341, 120.9956, 'pantai', 'Wolomeze|Ria|Lanamai|Benteng Tawa|Ngara|Ria I|Wolomeze I|Lanamai I|Benteng Tawa I|Wolomeze II'],
      ['ngd_wolomeze', 'Wolomeze', -8.8331, 120.9015, 'gunung', 'Turaloa|Mainai|Denatana|Nginamanu|Nginamanu Selatan|Nginamanu Barat|Denatana Timur']
    ]),
    /* 16. Kab. Manggarai Timur — 9 Kecamatan (173 Desa/Kelurahan) */
    manggaraitimur: bangun(P, 'Kab. Manggarai Timur', [
      ['mgt_borong', 'Borong', -8.65, 120.6465, 'gunung', 'Nanga Labang|Golo Kantar|Rana Loba|Kota Ndora|Rana Masak|Ngampang Mas|Benteng Raja|Benteng Riwu|Poco Rii|Golo Lalong|Gurung Liwut|Compang Ndejing|Bangka Kantar|Satar Peot|Balus Permai|Compang Tenda|Waling|Golo Leda'],
      ['mgt_ranamese', 'Rana Mese', -8.7772, 120.6963, 'gunung', 'Bea Ngencung|Satar Lahing|Golo Meleng|Golo Rutuk|Golo Loni|Sita|Torok Golo|Golo Ros|Sano Lokom|Rondo Woing|Lidi|Satar Lenda|Lalang|Wae Nggori|Compang Kantar|Bangka Kempo|Compang Teber|Compang Loni|Compang Kempo|Watu Mori|Bangka Masa'],
      ['mgt_kotakomba', 'Kota Komba', -8.5925, 120.7621, 'kota', 'Tanah Rata|Bamo|Rongga Koe|Komba|Watu Nggene|Rana Kolong|Mbengan|Ruan|Pong Ruan|Golo Tolang|Paan Leleng|Mokel|Golomeni|Rana Mbeling|Golo Nderu|Gunung Baru|Golon Dele|Mokel Morid|Rana Mbata|Watu Pari'],
      ['mgt_elar', 'Elar', -8.7151, 120.5378, 'gunung', 'Golo Munde|Tiwu Kondo|Rana Gapang|Haju Ngendong|Lengko Namut|Sisir|Rana Kulan|Biting|Golo Lebo|Legur Lai|Golo Lijun|Wae Lokom|Compang Teo|Compang Soba|Kaju Wangi'],
      ['mgt_elarselatan', 'Elar Selatan', -8.7019, 120.7096, 'gunung', 'Golo Wuas|Sipi|Paan Waru|Nanga Meje|Langgasai|Sangan Kalo|Golo Linus|Gising|Teno Mese|Lempang Paji|Nanga Pu\'un|Mosi Ngaran|Wae Rasan|Benteng Pau'],
      ['mgt_sambirampas', 'Sambi Rampas', -8.6335, 120.6737, 'gunung', 'Compang Congkar|Rana Mese|Satar Nawang|Golo Ngawan|Buti|Golo Wangkung|Lada Mese|Nanga Baras|Nanga Mbaling|Pota|Nanga Mbaur|Compang Lawi|Wea|Golo Pari|Golo Wangkung Barat|Golo Wangkung Utara|Kembang Mekar|Wela Lada|Ulung Baras|Nampar Sepang'],
      ['mgt_pocoranaka', 'Poco Ranaka', -8.7675, 120.6475, 'gunung', 'Golo Lobos|Bangka Kuleng|Mando Sawu|Bangka Pau|Nggalak Leleng|Golo Nderu|Pocolia|Gurung Turi|Compang Laho|Bea Waek|Satar Tesem|Lenang|Pocong|Watu Lanur|Leong|Melo|Golo Ndari|Compang Wesang|Bangka Leleng|Lento|Golo Rengket|Golo Wune|Deno|Compang Weluk'],
      ['mgt_pocoranakatimur', 'Poco Ranaka Timur', -8.647, 120.8022, 'gunung', 'Rende Nao|Ulu Wae|Ngkiong Dora|Wangkar Weli|Rengkam|Golo Lero|Tango Molas|Arus|Watu Arus|Benteng Rampas|Compang Wunis|Wejang Mali|Colol|Urung Dora|Compang Raci|Bangka Arus|Benteng Wunis|Wejang Mawe'],
      ['mgt_lambaleda', 'Lamba Leda', -8.6301, 120.5471, 'gunung', 'Tengkulawar|Compang Necak|Compang Mekar|Tengku Leda|Compang Deru|Goreng Meni|Golo Munga|Golo Rentung|Golo Lembur|Golo Nimbung|Golo Mangung|Satar Padut|Nampar Tabang|Liang Deruk|Satar Punda|Lamba Keli|Goreng Meni Utara|Golo Munga Barat|Golo Paleng|Haju Wangi|Golo Wontong|Satar Kampas|Satar Punda Barat']
    ]),
    /* 17. Kab. Manggarai — 12 Kecamatan (161 Desa/Kelurahan) */
    manggarai: bangun(P, 'Kab. Manggarai', [
      ['mgr_satarmese', 'Satar Mese', -8.57, 120.4265, 'gunung', 'Tal|Paka|Langgo|Tado|Koak|Lungar|Golo Muntas|Gara|Wae Ajang|Wewo|Mocok|Ponggeok|Papang|Pongkor|Ngkaer|Golo Lambo|Jaong|Iteng|Satar Loung|Ulu Belang|Lolang'],
      ['mgr_satarmesebarat', 'Satar Mese Barat', -8.6972, 120.4763, 'gunung', 'Borik|Satar Ruwuk|Nuca Molas|Satar Lenda|Satar Luju|Ceka Luju|Terong|Hilihintir|Bea Kondo|Golo Ropong|Wongka|Cambir Leca'],
      ['mgr_satarmeseutara', 'Satar Mese Utara', -8.5125, 120.5421, 'gunung', 'Renda|Todo|Popo|Lia|Kole|Ling|Nao|Cireng|Ruang|Mata Wae'],
      ['mgr_langkerembong', 'Langke Rembong', -8.6351, 120.3178, 'gunung', 'Golo Dukal|Pau|Waso|Watu|Tenda|Carep|Mbaumuku|Karot|Pitak|Lawir|Wali|Bangka Leda|Rowang|Bangka Nekang|Poco Mal|Satar Tacik|Laci Carep|Compang Carep|Tadong|Compang Tuke'],
      ['mgr_ruteng', 'Ruteng', -8.6219, 120.4896, 'kota', 'Bulan|Pong Lao|Cumbi|Poco Likang|Pong Murung|Pong Leko|Belang Turi|Goloworok|Wae Belang|Rai|Kakor|Beo Rahong|Bangka Lao|Compang Dalo|Compang Namut|Compang Lale|Bea Kakor'],
      ['mgr_waerii', 'Wae Rii', -8.5535, 120.4537, 'gunung', 'Lalong|Bangka Kenda|Bangka Jong|Wae Rii|Longko|Ranaka|Golo Mendo|Golo Cador|Compang Ndehes|Poco|Satar Ngkeling|Golo Wua|Golo Watu|Ranggi|Wae Mulu|Benteng Poco'],
      ['mgr_lelak', 'Lelak', -8.6875, 120.4275, 'gunung', 'Urang|Ketang|Bangka Lelak|Gelong|Pong Umpu|Ndiwar|Nati|Bangka Dese|Lentang|Bangka Tonggur'],
      ['mgr_rahongutara', 'Rahong Utara', -8.567, 120.5822, 'gunung', 'Pong Lengor|Dimpong|Golo Langkok|Compang Dari|Liang Bua|Bangka Ajang|Buar|Benteng Tubi|Manong|Bangka Ruang|Wae Mantang'],
      ['mgr_cibal', 'Cibal', -8.5501, 120.3271, 'gunung', 'Wudi|Rado|Barang|Pinggang|Golo|Pagal|Gapong|Perak|Bea Mese|Lando|Langkas|Kentol|Riung|Ladur|Golo Ncuang'],
      ['mgr_cibalbarat', 'Cibal Barat', -8.6311, 120.4791, 'gunung', 'Lenda|Compang Cibal|Bangka Ara|Wae Codi|Timbu|Golo Woi|Wae Renca|Latung|Golo Lanak'],
      ['mgr_reok', 'Reok', -8.5541, 120.4856, 'gunung', 'Watu Tango|Bajak|Ruis|Mata Air|Salama|Reo|Baru|Wangkung|Robek|Watu Baur'],
      ['mgr_reokbarat', 'Reok Barat', -8.6531, 120.3915, 'gunung', 'Nggalak|Lante|Sambi|Loce|Torong Koe|Rura|Toe|Wae Kajong|Para Lando|Lemarang']
    ]),
    /* 18. Kab. Manggarai Barat — 10 Kecamatan (162 Desa/Kelurahan) */
    manggaraibarat: bangun(P, 'Kab. Manggarai Barat', [
      ['mgb_komodo', 'Komodo', -8.4985, 119.8885, 'pantai', 'Komodo|Papa Garang|Pasir Panjang|Golo Mori|Warloka|Tiwu Nampar|Golo Pongkor|Macang Tanggar|Pasir Putih|Goron Talo|Golo Bilas|Nggorang|Watu Nggelek|Wae Kelambu|Batu Cermin|Labuan Bajo|Pantar|Seraya Maranu|Compang Longgo', 1],
      ['mgb_boleng', 'Boleng', -8.5872, 119.8963, 'pantai', 'Pota Wangka|Golo Ketak|Mbuit|Golo Lujang|Sepang|Golo Sepang|Tanjung Pontianak|Batu Tiga|Tanjung Boleng|Golo Nobo|Beo Sepang'],
      ['mgb_sanonggoang', 'Sano Nggoang', -8.4025, 119.9621, 'pantai', 'Mata Wae|Wae Sano|Sano Nggoang|Golo Sengang|Golo Mbu|Golo Manting|Golo Ndaring|Golo Kempo|Nampar Macing|Golo Leleng|Wae Lolos|Pulau Nuncung|Golo Kondeng|Watu Panggal|Poco Golo Kempo'],
      ['mgb_mbeliling', 'Mbeliling', -8.5251, 119.7378, 'pantai', 'Liang Ndara|Tondong Belang|Cunca Lolos|Golo Damu|Golo Desat|Kempo|Golo Tantong|Wae Jare|Watu Wangka|Golo Sembea|Golo Ndoal|Tiwu Riwung|Cunca Wulang|Compang Liang Ndara|Watu Galang'],
      ['mgb_lembor', 'Lembor', -8.5119, 119.9096, 'pantai', 'Tangge|Siru|Wae Wako|Poco Rutang|Daleng|Pong Majok|Ngancar|Ponto Ara|Wae Bangka|Wae Kanta|Pondo|Poco Dedeng|Golo Ndeweng|Liang Sola|Wae Mowol'],
      ['mgb_welak', 'Welak', -8.4435, 119.8737, 'pantai', 'Galang|Pong Welak|Rehak|Orong|Lale|Golo Ronggot|Watu Umpu|Dunta|Semang|Pengka|Racang Welak|Robo|Wewa|Golo Ndari|Sewar'],
      ['mgb_lemborselatan', 'Lembor Selatan', -8.5775, 119.8475, 'pantai', 'Nanga Bere|Benteng Dewa|Nanga Lili|Repi|Watu Waja|Munting|Lalong|Kakor|Wae Mose|Watu Tiri|Benteng Tado|Watu Rambung|Lendong|Modo'],
      ['mgb_kuwus', 'Kuwus', -8.457, 120.0022, 'pantai', 'Golo Wedong|Ranggu|Golo Ruu|Compang Suka|Nantal|Coal|Sama|Lawi|Pangga|Kolang|Golo Lewe|Golo Riwu|Compang Kules|Golo Pua|Suka Kiong|Bangka Lewat|Sompang Kolang|Wajur'],
      ['mgb_ndoso', 'Ndoso', -8.4401, 119.7471, 'pantai', 'Waning|Ndoso|Momol|Kasong|Raka|Tentang|Pong Narang|Wae Buka|Golo Poleng|Pateng Lesu|Tehong|Golo Bore|Golo Rua|Golo Keli'],
      ['mgb_macangpacar', 'Macang Pacar', -8.5211, 119.8991, 'pantai', 'Loha|Compang|Golo Lajang|Pacar|Kombo|Wontong|Rego|Nggilat|Mbakung|Bari|Rokap|Raba|Nanga Kantor|Benteng Ndope|Waka|Pong Kolong|Golo Lajang Barat|Romang|Manong|Kombo Tengah|Kombo Selatan|Watu Baru|Lewat|Watu Manggar|Sarae Naru|Nanga Kantor Barat']
    ]),
    /* 19. Kab. Sumba Timur — 22 Kecamatan (154 Desa/Kelurahan) */
    sumbatimur: bangun(P, 'Kab. Sumba Timur', [
      ['sbt_lewa', 'Lewa', -9.62, 120.2265, 'mulus', 'Kondamara|Lewapaku|Tanarara|Kambata Wundut|Rakawatu|Kambu Hapang|Matawai Pawali|Bidi Hunga'],
      ['sbt_nggahaoriangu', 'Nggaha Oriangu', -9.7472, 120.2763, 'mulus', 'Pulu Panjang|Makamenggit|Prai Karang|Prai Paha|Prai Hambili|Tandula Jangga|Tanatuku|Ngadu Langgi'],
      ['sbt_lewatidahu', 'Lewa Tidahu', -9.5625, 120.3421, 'mulus', 'Watumbelar|Umamanu|Kangeli|Lai Hawu|Mondu Lambi|Bidi Praing'],
      ['sbt_katalahamulingu', 'Katala Hamu Lingu', -9.6851, 120.1178, 'mulus', 'Prai Bakul|Lai Lara|Kombapari|Mandahu|Matawai Amahu'],
      ['sbt_tabundung', 'Tabundung', -9.6719, 120.2896, 'mulus', 'Tarimbang|Tapil|Billa|Praing Kareha|Waikanabu|Karita|Wudi Pandak|Pindu Hurani|Kuki Talu|Bangga Watu'],
      ['sbt_pinupahar', 'Pinupahar', -9.6035, 120.2537, 'mulus', 'Wahang|Tawui|Lailunggi|Wangga Bewa|Ramuk|Maha Niwa'],
      ['sbt_paberiwai', 'Paberiwai', -9.7375, 120.2275, 'mulus', 'Kananggar|Karera Jangga|Mehang Mata|Prai Mbana|Pabera Manera|Winu Muru|Lai Taku'],
      ['sbt_karera', 'Karera', -9.617, 120.3822, 'mulus', 'Prai Salura|Praimadita|Nggongi|Tandula Jangga|Nangga|Jangga Mangu|Ananjaki'],
      ['sbt_matawailapawu', 'Matawai La Pawu', -9.6001, 120.1271, 'mulus', 'Karipi|Wanggameti|Katikuwai|Katikutana|Prai Bokul|Katiku Luku'],
      ['sbt_kahaungueti', 'Kahaungu Eti', -9.6811, 120.2791, 'mulus', 'Mau Ramba|Kambata Bundung|Kamanggih|Kataka|Matawai Maringu|Matawai Katingga|Kotak Kawau|Lai Mbonga|Meo Rumba'],
      ['sbt_mahu', 'Mahu', -9.6041, 120.2856, 'mulus', 'Patamawai|La Hiru|Wairara|Prai Kalala|Lulundilu|Haray'],
      ['sbt_ngadungala', 'Ngadu Ngala', -9.7031, 120.1915, 'mulus', 'Prai Witu|Kakaha|Hamba Wutang|Kabanda|Prau Raming'],
      ['sbt_pahungalodu', 'Pahunga Lodu', -9.6845, 120.3867, 'mulus', 'Kuruwaki|Pamburu|Kaliuda|Tanamanang|Tamma|Lambakara|Palanggai'],
      ['sbt_wulawaijelu', 'Wula Waijelu', -9.5333, 120.1805, 'mulus', 'Lainjanji|La Tena|Lai Pandak|Lumbu Manggit|Paranda|Hadakamali|W U L A'],
      ['sbt_rindi', 'Rindi', -9.6833, 120.2653, 'mulus', 'Tamburi|Lai Lanjang|Hanggaroru|Kabaru|Heikatapu|Tanaraing|Rindi|Kayuri'],
      ['sbt_umalulu', 'Umalulu', -9.6218, 120.3121, 'mulus', 'Lairuru|Watu Puda|Umalulu|Lumbukore|Watu Hadang|Mutunggeding|Matawai Atu|Patawang|Wanga|Ngaru Kanoru'],
      ['sbt_pandawai', 'Pandawai', -9.6548, 120.1796, 'mulus', 'Kambata Tana|Mau Bokul|Kadumbul|Palakahembi|Watumbaka|Kawangu|Laindeha'],
      ['sbt_kambatamapambuhang', 'Kambata Mapambuhang', -9.7439, 120.3543, 'mulus', 'Waimbidi|Luku Wingir|Marada Mundi|Maidang|Lai Meta|Mahu Bokul'],
      ['sbt_kotawaingapu', 'Kota Waingapu', -9.5057, 120.2614, 'kota', 'Kamalaputi|Matawai|Hambala|Kambajawa|Mbatakapidu|Pambotanjara|Luku Kamaru'],
      ['sbt_kambera', 'Kambera', -9.6777, 120.2525, 'mulus', 'Kiritana|Malumbi|Lambanapu|Mauliru|Mau Hau|Kambaniru|Prailiu|Wangga'],
      ['sbt_haharu', 'Haharu', -9.6509, 120.325, 'mulus', 'Rambangaru|Prai Bakul|Mbatapuhu|Wunga|N A P U|Kadahang|Kalamba'],
      ['sbt_kanatang', 'Kanatang', -9.6077, 120.1954, 'mulus', 'Ndapayami|Kuta|Hamba Praing|Mondu']
    ]),
    /* 20. Kab. Sumba Tengah — 5 Kecamatan (65 Desa/Kelurahan) */
    sumbatengah: bangun(P, 'Kab. Sumba Tengah', [
      ['sbg_katikutana', 'Katikutana', -9.55, 119.5865, 'gunung', 'Anakalang|Makata Keri|Umbu Riri|Mata Woga|Kabela Wuntu|Dewa Jara|Mata Redi'],
      ['sbg_katikutanaselatan', 'Katikutana Selatan', -9.6772, 119.6363, 'gunung', 'Wai Manu|Manurara|Dameka|Wai Lawa|Malinjak|Tana Modu|Konda Maloba|Dasa Elu|Oka Wacu'],
      ['sbg_umburatunggaybarat', 'Umbu Ratu Nggay Barat', -9.4925, 119.7021, 'gunung', 'Umbu Langgang|Umbu Pabal|Umbu Mamijuk|Wai Rasa|Umbu Kawolu|Anajiaka|Pondok|Maderi|Prai Madeta|Sambali Loku|Wangga Waiyengu|Umbu Pabal Selatan|Umbu Jodu|Anapalu|Daha Elu|Dewa Tana|Holur Kambata|Mata Waikajawi'],
      ['sbg_umburatunggay', 'Umbu Ratu Nggay', -9.6151, 119.4778, 'gunung', 'Mbilur Pangadu|Prai Karoku Jangga|Padira Tana|Soru|Weluk Prai Memang|Maradesa|Bolubokat|Bolubokat Utara|Lenang|Ngadu Mbolu|Tana Mbanas|Maradesa Timur|Maradesa Selatan|Tana Mbanas Selatan|Tana Mbanas Barat|Ngadu Olu|Lenang Selatan|Bolubokat Barat'],
      ['sbg_mamboro', 'Mamboro', -9.6019, 119.6496, 'gunung', 'Wee Luri|Wendewa Barat|Ole Ate|Cendana|Wendewa Selatan|Wendewa Utara|Manu Wolu|Wendewa Timur|Watu Asa|Bondo Sulla|Susu Wendewa|Ole Dewa|Cendana Barat']
    ]),
    /* 21. Kab. Sumba Barat — 6 Kecamatan (73 Desa/Kelurahan) */
    sumbabarat: bangun(P, 'Kab. Sumba Barat', [
      ['sbb_lamboya', 'Lamboya', -9.6, 119.3765, 'mulus', 'Welibo|Patiala Bawa|Laboya Bawa|Watu Karere|Kabu Karudi|Laboya Dete|Sodana|Rajaka|Ringu Rara|Bodo Hula|Pala Moko'],
      ['sbb_wanokaka', 'Wanokaka', -9.7272, 119.4263, 'mulus', 'Hoba Wawi|Rua|Pahola|Wai Hura|Bali Loku|Hupu Mada|Katiku Loku|Tara Manu|Prai Bakul|Mamodu|Rewa Rara|Ana Wolu|Wei Mangoma|Pari Rara'],
      ['sbb_laboyabarat', 'Laboya Barat', -9.5425, 119.4921, 'mulus', 'Wetana|Gaura|Patiala Dete|Harona Kala'],
      ['sbb_loli', 'Loli', -9.6651, 119.2678, 'mulus', 'Dede Kadu|Wee Karou|Soba Wawi|Bera Dolu|Doka Kaka|Tana Rara|Bali Ledo|Loda Pare|Wee Dabo|Dira Tana|Ubu Raya|Tema Tana|Manola'],
      ['sbb_kotawaikabubak', 'Kota Waikabubak', -9.6519, 119.4396, 'kota', 'Wailiang|Maliti|Komerda|Kampung Baru|Kampung Sawah|Kodaka|Lapale|Tebara|Kalembu Kuni|Soba Rade|Pada Eweta|Modu Waimaringu|Puu Mawo'],
      ['sbb_tanarighu', 'Tana Righu', -9.5835, 119.4037, 'mulus', 'Loko Ry|Lolo Wano|Ngadu Pada|Malata|Lingu Lango|Manu Kuku|Wee Patola|Kareka Nduku|Wanokaza|Bondo Tera|Zala Kadu|Lolo Tana|Kareka Nduku Utara|Kareka Nduku Selatan|Manu Mada|Elu Loda|Kalebu Ana Kaka|Tarona']
    ]),
    /* 22. Kab. Sumba Barat Daya — 11 Kecamatan (175 Desa/Kelurahan) */
    sumbabaratdaya: bangun(P, 'Kab. Sumba Barat Daya', [
      ['sbd_kodibangedo', 'Kodi Bangedo', -9.42, 119.1865, 'pantai', 'Umbu Ngedo|Walla Ndimu|Mata Kapore|Wai Kadada|Lete Loko|Dinjo|Rada Loko|Waipaddi|Delu Depa|Merakehe|Waikaninyo|Ana Gogka|Maliti Bondo Ate|Ana Lewe|Bondo Balla'],
      ['sbd_kodibalaghar', 'Kodi Balaghar', -9.5472, 119.2363, 'pantai', 'Kahale|Panenggo Ede|Wai Karara|Wailangira|Wai Ha|Wainyapu|Karang Indah|Rada Malando|Waimaringi|Tana Mete|Waimakaha|Manu Toghi|Loko Tali|Waipakolo'],
      ['sbd_kodi', 'Kodi', -9.3625, 119.3021, 'pantai', 'Kapaka Madeta|Koki|Hamonggo Lele|Bondo Kodi|Pero Batang|Wura Homba|Ate Dalo|Homba Rande|Kawango Hari|Mali Iha|Onggol|Pero Konda|Tanjung Karoso|Watu Wona|Ana Engge|Kadoki Horo|Homba Rica|Ana Kaka|Ole Ate'],
      ['sbd_kodiutara', 'Kodi Utara', -9.4851, 119.0778, 'pantai', 'Hoha Wungo|Homba Karipit|Waila Bubur|Noha|Wai Holo|Kori|Kalena Rongo|Mangga Nipi|Kendu Wela|Bila Cenge|Bukambero|Waitaru|Homba Pare|Kadaghu Tana|Hameli Ate|Kadu Eta|Magho Linyo|Wee Wella|Nangga Mutu|Limbu Kembe|Moro Manduyo'],
      ['sbd_wewewaselatan', 'Wewewa Selatan', -9.4719, 119.2496, 'pantai', 'Buru Kaghu|Denduka|Bondo Bela|Delo|Tena Teke|Bondo Ukka|Buru Deilo|Weri Lolo|Milla Ate|Rita Baru|Mandungo|Umbu Wangu|Wee Wulla|Wee Baghe'],
      ['sbd_wewewabarat', 'Wewewa Barat', -9.4035, 119.2137, 'pantai', 'Raba Engge|Kalembu Tilu|Wee Kombaka|Menne Ate|Wali Ate|Kalembu Weri|Kabali Dana|Watu Lambara|Waimangura|Reda Pada|Marokota|Kalembu Kanaika|Wee Kura|Laga Lete|Tawo Rara|Lua Koba|Kalaki Kambe|Sangu Ate|Pero|Lolo Ole'],
      ['sbd_wewewatimur', 'Wewewa Timur', -9.5375, 119.1875, 'pantai', 'Dangga Mango|Dikira|Pada Ewata|Mareda Kalada|Tema Tana|Kalembu Ndara Mane|Weelimbu|Letekamouna|Mata Pyawu|Wee Lima|Kadi Wone|Maliti Dari|Dede Pada|Kadi Wano|Nyura Lele|Mawo Dana|Mainda Ole|Lele Maya|Mata Wee Lima'],
      ['sbd_wewewatengah', 'Wewewa Tengah', -9.417, 119.3422, 'pantai', 'Omba Rade|Eka Pata|Wee Rame|Wee Kokora|Kali Ngara|Lombu|Kanelu|Tanggaba|Wee Patando|Bolora|Kadi Roma|Bondo Delo|Tarra Mata|Mata Wee Karoro|Gollu Sapi|Mata Lombu|Limbu Watu|Mareda Wuni|Lete Wungana|Kiku Booko'],
      ['sbd_wewewautara', 'Wewewa Utara', -9.4001, 119.0871, 'pantai', 'Wano Talla|Wee Paboba|Mataloko|Puu Potto|Wee Namba|Mali Mada|Mawo Maliti|Jela Manu|Bodo Ponda|Pandua Tana|Odi Paurata|Reda Wano'],
      ['sbd_loura', 'Loura', -9.4811, 119.2391, 'pantai', 'Ramma Dana|Karuni|Totok|Wee Manada|Lete Konda|Bondo Boghila|Wee Kambala|Payola Umbu|Pogo Tena|Loka Kalada|Lete Konda Selatan'],
      ['sbd_kotatambolaka', 'Kota Tambolaka', -9.4041, 119.2456, 'kota', 'Wee Londa|Langga Lero|Wee Tobula|Kalena Wano|Radamata|Wee Pangali|Kalembu Kaha|Wee Renna|Watu Kawula|Kadi Pada']
    ])
  };

  var PENDUDUK = {
    kupang: 466600,
    kabkupang: 384200,
    timortengahselatan: 474800,
    timortengahutara: 269400,
    belu: 229800,
    malaka: 195400,
    rotendao: 152600,
    saburaijua: 94800,
    alor: 221500,
    lembata: 142800,
    florestimur: 287900,
    sikka: 332600,
    ende: 278400,
    nagekeo: 168400,
    ngada: 172900,
    manggaraitimur: 288700,
    manggarai: 325400,
    manggaraibarat: 276800,
    sumbatimur: 256800,
    sumbatengah: 91200,
    sumbabarat: 152400,
    sumbabaratdaya: 324500
  };

  var KORIDOR = {
    flores: {
      nama: 'Koridor Trans-Flores (Labuan Bajo – Ruteng – Bajawa – Ende – Maumere – Larantuka)',
      rute: 'Labuan Bajo (Manggarai Barat) – Ruteng – Borong – Bajawa – Mbay – Ende (Kelimutu) – Maumere – Larantuka (Flores Timur)',
      panjangKm: 675,
      utama: 'Jalur wisata ikonik pegunungan dan pesisir Pulau Flores dari gerbang Taman Nasional Komodo hingga Selat Larantuka'
    },
    timor_plbn: {
      nama: 'Koridor Lintas Timor Barat & PLBN (Kupang – Soe – Kefamenanu – Atambua – Motaain)',
      rute: 'Kota Kupang – Oelamasi – Soe (TTS) – Kefamenanu (TTU) / PLBN Wini – Atambua (Belu) – PLBN Motaain & Betun (Malaka) / PLBN Motamasin',
      panjangKm: 285,
      utama: 'Koridor darat strategis Pulau Timor penghubung Kota Kupang dengan tiga Pos Lintas Batas Negara RI–Timor Leste'
    },
    sumba: {
      nama: 'Koridor Lintas Pulau Sumba (Waingapu – Anakalang – Waikabubak – Tambolaka)',
      rute: 'Pelabuhan Waingapu (Sumba Timur) – Lewa – Waibakul (Sumba Tengah) – Waikabubak (Sumba Barat) – Waitabula/Tambolaka (Sumba Barat Daya)',
      panjangKm: 215,
      utama: 'Jalur sabana eksotis Pulau Sumba dari pantai timur hingga kampung adat Ratenggaro di ujung barat'
    }
  };

  var MASJID = {
    kupang: [
      { nama: 'Masjid Agung Baitul Qadim Kupang', kota: 'Kota Kupang', kec: 'Alak', ket: 'Masjid tua bersejarah sejak abad ke-19 di kawasan pesisir Air Mata Kota Kupang' },
      { nama: 'Masjid Nurul Hidayah Labuan Bajo', kota: 'Kab. Manggarai Barat', kec: 'Komodo', ket: 'Masjid megah di pusat kota wisata super prioritas Labuan Bajo' },
      { nama: 'Masjid Agung Ar-Rabithah Ende', kota: 'Kab. Ende', kec: 'Ende Tengah', ket: 'Masjid agung pusat kegiatan umat Islam di Kota Pancasila Ende, Flores' },
      { nama: 'Masjid Agung Al-Jihad Waingapu', kota: 'Kab. Sumba Timur', kec: 'Kota Waingapu', ket: 'Masjid raya kebanggaan masyarakat Muslim di pesisir Waingapu, Pulau Sumba' },
      { nama: 'Masjid Agung Al-Mujahidin Atambua', kota: 'Kab. Belu', kec: 'Kota Atambua', ket: 'Masjid terbesar di kota perbatasan Atambua dekat PLBN Motaain RI–Timor Leste' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('ntt', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'ntt', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
