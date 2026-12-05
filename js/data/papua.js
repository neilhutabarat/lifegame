/* papua.js — Data wilayah LENGKAP Provinsi Papua (9 Kab/Kota · 115 Distrik/Kecamatan · 963 Kampung/Kelurahan asli + GPS + medan + koridor + masjid ikonik). */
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
  var P = 'Papua';

  var DATA = {
    /* 1. Kota Jayapura — 5 Distrik (37 Kampung/Kelurahan) */
    jayapura: bangun(P, 'Kota Jayapura', [
      ['jpr_muaratami', 'Muara Tami', -2.5337, 140.7581, 'kota', 'Koya Barat|Holtekam|Skow Yambe|Koya Timur|Skow Mabo|Skow Sae|Koya Tengah|Kampung Mosso'],
      ['jpr_abepura', 'Abepura', -2.4898, 140.6702, 'kota', 'Asano|Nafri|Engros|Awiyo|Koya Koso|Yobe|Abe Pantai|Kota Baru|Wai Mhorock|Wahno'],
      ['jpr_heram', 'Heram', -2.6234, 140.726, 'kota', 'Yoka|Kampung Waena|Hedam|Waena|Yabansai'],
      ['jpr_jayapuraselatan', 'Jayapura Selatan', -2.4424, 140.7881, 'kota', 'Entrop|Tobati|Hamadi|Ardipura|Numbai|Argapura|Tahima Soroma'],
      ['jpr_jayapurautara', 'Jayapura Utara', -2.5581, 140.5802, 'kota', 'Gurabesi|Bayangkara|Mandala|Trikora|Angkasapura|Tanjung Ria|Kampung Kayobatu']
    ]),
    /* 2. Kab. Jayapura — 19 Distrik (136 Kampung/Kelurahan) */
    kabjayapura: bangun(P, 'Kab. Jayapura', [
      ['kjp_kaureh', 'Kaureh', -2.5731, 140.5578, 'kota', 'Soskotek|Lapua|Umbron|Yadauw'],
      ['kjp_airu', 'Airu', -2.5292, 140.4699, 'kota', 'Pagai|Hulu Atas|Aurina|Muara Nawa|Kamikaru|Naira'],
      ['kjp_yapsi', 'Yapsi', -2.6628, 140.5257, 'kota', 'Tabbeyan|Ongan Jaya|Kwarja|Bumi Sahaja|Nawa Mulya|Nawa Mukti|Takwa Bangun|Purnawa Jati'],
      ['kjp_kemtuk', 'Kemtuk', -2.4818, 140.5878, 'kota', 'Kwansu|Nambon|Namei|Mamda|Mandayawan|Sama|Soaib|Sabeab Kecil|Sekori|Skoaim|Aib|Bengguin Progo'],
      ['kjp_kemtukgresi', 'Kemtuk Gresi', -2.5975, 140.3799, 'kota', 'Nembugresi|Ibub|Hatib|Bring|Pupehabu|Damoi Kati|Demetim|Yanbra|Braso|Hyansip|Jagrang|Swentab'],
      ['kjp_gresiselatan', 'Gresi Selatan', -2.6617, 140.657, 'kota', 'Klaisu|Bangai|Iwon|Omon'],
      ['kjp_nimboran', 'Nimboran', -2.3896, 140.4685, 'kota', 'Oyengsi|Singgriway|Tabri|Singgri|Benyom|Kuipons|Imsar|Kaitemung|Kuwase|Pobaim|Yenggu Baru'],
      ['kjp_nimborantimurnamblong', 'Nimboran Timur / Namblong', -2.6086, 140.4994, 'kota', 'Sanggai|Sarmai Atas|Sarmai Bawah|Yakasib|Karya Bumi|Imestum|Hanggai Hamong'],
      ['kjp_nimbokrang', 'Nimbokrang', -2.5508, 140.5789, 'kota', 'Benyom Jaya I|Benyom Jaya Ii|Nembukrang|Nimbokrang Sari|Berab|Wahab|Hamongkrang|Bunyom|Rhepang Muaib'],
      ['kjp_unurumguay', 'Unurum Guay', -2.5388, 140.4346, 'kota', 'Guriyad|Sentosa|Beneik|Garusa|Sawesuma|Nandalzi'],
      ['kjp_demta', 'Demta', -2.6773, 140.5665, 'kota', 'Kamdera|Muaif|Ambora|Yaugapsa|Demta Kota|Yakore|Muris Kecil'],
      ['kjp_yokari', 'Yokari', -2.4395, 140.5597, 'kota', 'Maruway|Meukisi|Endokisi|Snamai|Buseryo'],
      ['kjp_depapre', 'Depapre', -2.6558, 140.375, 'kota', 'Kendate|Entiyebo|Waiya|Tablasupa|Yepase|Wambena|Yewena|Doromena'],
      ['kjp_ravenirara', 'Ravenirara', -2.6139, 140.7034, 'kota', 'Yongsu Sapari|Yongsu Dosoyo|Ormuwari|Necheibe (nehiba / Nacha Tawa)'],
      ['kjp_sentanibarat', 'Sentani Barat', -2.5404, 140.4948, 'kota', 'Sabron Sari|Sabron Yoru|Dosai|Waibron|Maribu'],
      ['kjp_waibu', 'Waibu', -2.6376, 140.5094, 'kota', 'Dondai|Kwadeware|Yakonde|Sosiri|Doyo Lama|Doyo Baru|Bambar'],
      ['kjp_sentani', 'Sentani', -2.5151, 140.5866, 'kota', 'Hobong|Ifale / Ajau|Yoboy / Kehusa / Kehiran|Dobonsolo|Yobeh|Ifar Besar|Sentani Kota|Hinekombe|Yahim'],
      ['kjp_ebungfau', 'Ebungfau', -2.5683, 140.4029, 'kota', 'Babrongko|Simporo|Khameyaka|Atabar|Ebungfa'],
      ['kjp_sentanitimur', 'Sentani Timur', -2.6719, 140.617, 'kota', 'Puai|Itakiwa|Asei Besar|Asei Kecil|Nolokla|Nendali|Yokiwa']
    ]),
    /* 3. Kab. Keerom — 11 Distrik (72 Kampung/Kelurahan) */
    keerom: bangun(P, 'Kab. Keerom', [
      ['krm_web', 'Web', -3.1333, 140.79, 'gunung', 'Semografi|Umuaf|Yamraf Ii|Tatakra'],
      ['krm_towe', 'Towe', -3.0894, 140.7021, 'gunung', 'Towe Lama / Towe Atas|Towe Hitam|Bias|Terpones|Tefalma'],
      ['krm_yaffi', 'Yaffi', -3.223, 140.7579, 'gunung', 'Amgotro|Fafenumbu|Akarinda|Jifanggry|Jabanda|Monggoafi'],
      ['krm_senggi', 'Senggi', -3.042, 140.82, 'gunung', 'Molof|Warlef|Woslay|Waley|Namla'],
      ['krm_kaisenar', 'Kaisenar', -3.1577, 140.6121, 'gunung', 'Wonam|Kiambra|Kaisenar|Tefanma I'],
      ['krm_waris', 'Waris', -3.2219, 140.8892, 'gunung', 'Kalimo|Yuwainda|Banda|Kalifam|Ampas|Bompai|Sack'],
      ['krm_arso', 'Arso', -2.9498, 140.7007, 'gunung', 'Nawa / Sawanawa|Workwana|Upt Pir Iii / Bagia|Ubiyau|Upt Pir Ii / Yamta|Arso Kota|Upt Pir I / Yanamaa|Upt Arso Ii / Yuwanain|Asyaman|Sawabum|Bate / Bibiosi'],
      ['krm_arsotimur', 'Arso Timur', -3.1688, 140.7316, 'gunung', 'Kibay|Sangke|Skofro|Amyu'],
      ['krm_arsobarat', 'Arso Barat', -3.111, 140.8111, 'gunung', 'Upt Arso X / Yaturaharja|Upt Arso Xi / Ifia-Fia|Upt Arso Vi / Yammua|Upt Arso Viii / Dukwia|Upt Arso I / Sanggaria|Upt Arso Vii / Warbo|Yowong|Baburia'],
      ['krm_mannem', 'Mannem', -3.099, 140.6668, 'gunung', 'Sawyatami|Pyawi|Wambes|Upt Pir V / Yamara|Upt Pir Iv / Wonorejo|Uskwar'],
      ['krm_skanto', 'Skanto', -3.2375, 140.7987, 'gunung', 'Skamto|Upt Arso Xiii / Naramben|Upt Arso Xiv / Wulukubun|Upt Arso V / Wiyantri|Upt Arso Iv / Arsopura|Upt Arso Iii / Jaifuri|Upt Arso Ix / Intaimilyan|Upt Arso Xii / Traimilyan|Walma|Gudang Garam|Saefen 4.2|Alang-Alang Raya']
    ]),
    /* 4. Kab. Sarmi — 19 Distrik (101 Kampung/Kelurahan) */
    sarmi: bangun(P, 'Kab. Sarmi', [
      ['srm_pantaitimurbagianbarat', 'Pantai Timur Bagian Barat', -1.8689, 138.7906, 'pantai', 'Dabe|Vinyabor|Dabe Ii|Fito|Nengke Ii / Nengke Baru|Artibe|Burtin / Assyaf|Takar Iii / Kwentor'],
      ['srm_pantaitimur', 'Pantai Timur', -1.825, 138.7027, 'pantai', 'Yamben / Beneraf|Betaf|Sunum / Yamna|Betaf Ii / Tamnir|Berenaf Ii / Simapde|Betaf Iii'],
      ['srm_sungaibiri', 'Sungai Biri', -1.9586, 138.7585, 'pantai', 'Komra|Ansudu|Ansudu Ii / Srem|Maweswares'],
      ['srm_veen', 'Veen', -1.7776, 138.8206, 'pantai', 'Mafen Tor|Nika Tidi|Arare|Ampera|Tabrawar|Timron'],
      ['srm_bonggo', 'Bonggo', -1.8933, 138.6127, 'pantai', 'Taronta|Armopa|Bebon Jaya|Tetom|Narum'],
      ['srm_bonggotimur', 'Bonggo Timur', -1.9575, 138.8898, 'pantai', 'Tarawasi|Mawesday|Kaptiau|Tamarsari|Mawesmukti|Gwinjaya'],
      ['srm_bonggobarat', 'Bonggo Barat', -1.6854, 138.7013, 'pantai', 'Krim / Podena|Anus|Rimsersari|Korur|Yarsun|Rotea|Anus Ii|Podena Ii'],
      ['srm_toratas', 'Tor Atas', -1.9044, 138.7322, 'pantai', 'Samanente|Konderjan|Denander|Sakron Tane'],
      ['srm_ismari', 'Ismari', -1.8466, 138.8117, 'pantai', 'Bora Bora|Togonfo / Teminabor|Waaf|Segar Tor'],
      ['srm_sarmi', 'Sarmi', -1.8346, 138.6674, 'kota', 'Sarmo|Sarmi|Mararena|Sawar|Armo|Tafarewar|Lembah Neidam'],
      ['srm_sarmitimur', 'Sarmi Timur', -1.9731, 138.7993, 'kota', 'Sewan|Waskey|Sewan Ii'],
      ['srm_sarmiselatan', 'Sarmi Selatan', -1.7353, 138.7925, 'kota', 'Munukania|Kasukwe|Wapoania'],
      ['srm_sobey', 'Sobey', -1.9516, 138.6078, 'pantai', 'Bagaiserwar|Nanot|Bagaiserwar Ii|Sumsar|Rorena'],
      ['srm_muarator', 'Muara Tor', -1.9097, 138.9362, 'pantai', 'Holmafem|Ebram|Tanjung Batu|Omte/kwepke'],
      ['srm_verkam', 'Verkam', -1.8362, 138.7276, 'pantai', 'Amsira|Siaratesa|Angkasa Ii|Kamenawari|Nisro|Siantoa'],
      ['srm_pantaibarat', 'Pantai Barat', -1.9334, 138.7422, 'pantai', 'Waim|Arbais|Aruswar|Martewar|Wari|Niwerawar|Webro'],
      ['srm_apawerhulu', 'Apawer Hulu', -1.8109, 138.8194, 'pantai', 'Sasawapece|Wamariri|Aurimi|Tamaya|Syurimania|Kwapitania'],
      ['srm_apawerhilir', 'Apawer Hilir', -1.8641, 138.6357, 'pantai', 'Karfasia|Masep|Burgena|Samorkena'],
      ['srm_apawertengah', 'Apawer Tengah', -1.9677, 138.8498, 'pantai', 'Kapeso|Pina|Airoran|Murara|Maniwa']
    ]),
    /* 5. Kab. Mamberamo Raya — 9 Distrik (55 Kampung/Kelurahan) */
    mamberamoraya: bangun(P, 'Kab. Mamberamo Raya', [
      ['mbr_waropenatas', 'Waropen Atas', -2.15, 137.84, 'pantai', 'Nadofoai|Rawiwa|Barapasi|Marikai|Bariwaro'],
      ['mbr_benuki', 'Benuki', -2.1061, 137.7521, 'gunung', 'Watiaro|Baitanisa|Dadat|Kamai|Gesa Baru|Kerema'],
      ['mbr_sawai', 'Sawai', -2.2397, 137.8079, 'gunung', 'Bensor|Sorabi|Poiwai|Rapamarei|Anasi|Bonoi|Tamakuri'],
      ['mbr_mamberamoilir', 'Mamberamo Ilir', -2.0587, 137.87, 'gunung', 'Baudi|Swaseso|Kapeso|Bagusa|Warembori|Yoke'],
      ['mbr_mamberamotengah', 'Mamberamo Tengah', -2.1744, 137.6621, 'gunung', 'Danau Bira|Burmeso|Kasonaweja|Namunaweja|Anggreso|Marine Valen|Kwerba|Muaramarei'],
      ['mbr_iwaso', 'Iwaso', -2.2386, 137.9392, 'gunung', 'Metaweja|Babija|Sasawakwesar'],
      ['mbr_mamberamotengahtimur', 'Mamberamo Tengah Timur', -1.9665, 137.7507, 'gunung', 'Kustra|Noyadi|Obogoi|Tuwao|Wakeyadi'],
      ['mbr_rofaer', 'Rofaer', -2.1855, 137.7816, 'gunung', 'Taiyai|Bareri|Kayi / Kay Seta|Sikari|Fona|Haya'],
      ['mbr_mamberamoulu', 'Mamberamo Ulu', -2.1277, 137.8611, 'gunung', 'Douw|Papasena Ii|Papasena I|Taiyeve|Dabra|Foau|Fokri / Baso|Taria|Kwa']
    ]),
    /* 6. Kab. Biak Numfor — 19 Distrik (256 Kampung/Kelurahan) */
    biaknumfor: bangun(P, 'Kab. Biak Numfor', [
      ['bik_numforbarat', 'Numfor Barat', -1.1767, 136.1222, 'pantai', 'Namber|Baruki|Warido|Kameri|Subangungsi|Serbin|Kansai|Pondori|Rimba Raya|Semayen|Mambondo Sawai|Pomdori Sup', true],
      ['bik_orkeri', 'Orkeri', -1.1328, 136.0343, 'pantai', 'Wansra|Masyara|Pakreki|Rawar|Supmander|Saribi|Yenbepon|Yenbeba|Manwor Indah', true],
      ['bik_numfortimur', 'Numfor Timur', -1.2664, 136.0901, 'pantai', 'Yenburwo|Kornasoren|Rarsibo|Asaryendi|Yenmanu|Fyepuri|Indaibori|Barkori|Asaibori', true],
      ['bik_bruyadori', 'Bruyadori', -1.0854, 136.1522, 'pantai', 'Mandori|Bruyadori|Dafi|Sandau|Amberparem/amperem|Duai|Mandori Sup|Warbukor|Arimi Jaya|Kamumi', true],
      ['bik_poiru', 'Poiru', -1.2011, 135.9443, 'pantai', 'Bawei|Manggari|Sauribru|Syoribo|Andei|Sauri|Serdori|Koryakam|Andei Sup', true],
      ['bik_padaido', 'Padaido', -1.2653, 136.2214, 'pantai', 'Auki|Wundi|Nusi Babaruk|Nusi|Pai|Sandidori|Sorina|Inbeyomi|Kanai|Sokani|Paidori', true],
      ['bik_aimandopadaido', 'Aimando Padaido', -0.9932, 136.0329, 'pantai', 'Meos Mangguandi|Supraima|Samber Pasi|Pasi|Karabai|Mbromsi|Nyansoren|Saribra|Padaido|Yeri|Sasari|Yen Manaina|Anobo', true],
      ['bik_biaktimur', 'Biak Timur', -1.2122, 136.0638, 'pantai', 'Sareidi|Owi|Rim|Yenusi|Orwer|Woniki|Bindusi|Kajasi|Kajasbo|Rimba Jaya|Soon|Ruar|Mandon|Insumarires|Soryar|Yendakem|Wasori|Afefbo|Yenberok|Adorbari|Bosnik Sup|Inofi|Waderbo|Inmdi', true],
      ['bik_oridek', 'Oridek', -1.1544, 136.1433, 'pantai', 'Opiaref|Bakribo|Marao|Sawa|Wadibu|Anggopi|Anggaduber|Animi|Kakur|Tanjung Barari|Sawadori|Sauri|Makmakerbo|Yensama', true],
      ['bik_biakkota', 'Biak Kota', -1.1424, 135.999, 'kota', 'Inggiri|Sorido|Saramom|Waupnor|Burokub|Fandoi|Mandala|Ambroben|Swapodibo|Mokmer|Parai|Insrom|Samau|Manswam|Anggraidi|Inggupi|Babrinbo|Karyendi|Kababur|Sanumi|Manggandisapi', true],
      ['bik_samofa', 'Samofa', -1.2809, 136.1309, 'pantai', 'Samofa|Mandouw|Brambaken|Yafdas|Maryendi|Sambawofuar|Karang Mulia|Adainasnosen|Dafuar|Anjereuw|Wisata Binsari|Kamorfuar|Kinmom', true],
      ['bik_yendidori', 'Yendidori', -1.0431, 136.1241, 'pantai', 'Waroi|Samber|Sunyar|Adoki|Yendidori|Moibaken|Wirmaker|Syabes|Samber Sup|Kabidon|Rarmpimbo|Padwa|Suneri|Binyeri|Amyabenram|Inpendi|Birubi|Padwa Pantai', true],
      ['bik_biakutara', 'Biak Utara', -1.2594, 135.9394, 'pantai', 'Kobeoser|Sarwom|Mambesak|Andei|Saukobye|Yobdi|Waromi|Warsansan|Dernafi|Rosayendi|Korem|Mnuswor|Warbon|Wari|Dofyo Wafor', true],
      ['bik_andey', 'Andey', -1.2175, 136.2678, 'pantai', 'Makuker|Wouna|Rodifu|Warbinsi|Wonabraidi|Rumbin|Wodu|Faknikdi|Armnu|Dasdo|Mamorbo', true],
      ['bik_warsa', 'Warsa', -1.144, 136.0592, 'pantai', 'Marur|Diano|Saway|Aman|Yeruboy|Ammoy|Inswanbesi|Koyomi|Wasani|Karuiberik|Komboy|Inswanbesi Sup|Inyobi|Warawaf|Wir Insos|Biawer|Waniri|Imbari|Manbeori|Mamfias', true],
      ['bik_yawosi', 'Yawosi', -1.2412, 136.0738, 'pantai', 'Karmon|Sor|Yawosi/fanindi|Wasori|Bosnabraidi|Asur|Indawi|Madirai', true],
      ['bik_bondifuar', 'Bondifuar', -1.1187, 136.151, 'pantai', 'Sansundi|Wopes', true],
      ['bik_biakbarat', 'Biak Barat', -1.1719, 135.9673, 'pantai', 'Wasyai|Andei|Kababur|Warberik|Sosmay|Yomdori|Kanaan|Asaryendi|Opuri|Sopendo|Mamoribo|Asarkir|Dousi|Marisen|Sumbinya|Insiri|Karnindi|Banasrares|Dedifu|Sopendo Sup Karkir|Rarsbari', true],
      ['bik_swandiwe', 'Swandiwe', -1.2755, 136.1814, 'pantai', 'Farusi|Mandenderi|Mardori|Swaipak|Kandi Bundi/ampunbukor|Sarwa|Napdori|Ramdori|Wombrisauw|Swainober|Yenbepioper|Busdori|Insusbari|Andoina|Orkdori|Saswarbo', true]
    ]),
    /* 7. Kab. Supiori — 5 Distrik (33 Kampung/Kelurahan) */
    supiori: bangun(P, 'Kab. Supiori', [
      ['spr_supioriselatan', 'Supiori Selatan', -0.7417, 135.6522, 'pantai', 'Didiabolo|Odori|Fanindi|Awaki|Warbefondi|Maryaidori', true],
      ['spr_kepulauanaruri', 'Kepulauan Aruri', -0.6978, 135.5643, 'pantai', 'Aruri|Yamnaisu|Rayori|Wongkeina|Imbirsbari|Mbruwandi|Manggonswan', true],
      ['spr_supioriutara', 'Supiori Utara', -0.8314, 135.6201, 'pantai', 'Warsa|Warbor|Kobari Jaya|Fanjur', true],
      ['spr_supioribarat', 'Supiori Barat', -0.6504, 135.6822, 'pantai', 'Napisndi|Amyas|Koiryakam|Waryei|Masyai|Wayori|Mapia', true],
      ['spr_supioritimur', 'Supiori Timur', -0.7661, 135.4743, 'pantai', 'Wafor|Sauyas|Sorendidori|Waryesi|Wombonda|Yawerma|Marsram|Douwbo|Syurdori', true]
    ]),
    /* 8. Kab. Kepulauan Yapen — 16 Distrik (161 Kampung/Kelurahan) */
    kepulauanyapen: bangun(P, 'Kab. Kepulauan Yapen', [
      ['ypn_yapentimur', 'Yapen Timur', -1.8744, 136.2822, 'pantai', 'Wabo|Korombobi|Wonsyupi|Wabompi|Nunsembai|Mereruni|Dawai|Awunawai|Nunsyiari|Duai', true],
      ['ypn_panturayapen', 'Pantura Yapen', -1.8305, 136.1943, 'pantai', 'Yobi|Soromasen|Sambrawai|Tindaret|Kiriyou|Roswari / Artaneng|Doreimanona', true],
      ['ypn_telukampimoi', 'Teluk Ampimoi', -1.9641, 136.2501, 'pantai', 'Wabuayar|Ampimoi|Karoaipi|Randawaya|Ayari|Warironi|Waita|Tarei|Bareraipi|Siromi|Arareni', true],
      ['ypn_raimbawi', 'Raimbawi', -1.7831, 136.3122, 'pantai', 'Barawai|Waindu|Sawenui|Kororompui|Woda|Aisau|Sawendui', true],
      ['ypn_pulaukurudu', 'Pulau Kurudu', -1.8988, 136.1043, 'pantai', 'Kaipuri|Doreiamini|Andesaria|Kirimbri|Mansiesi|Manusundu|Mnukwar', true],
      ['ypn_angkaisera', 'Angkaisera', -1.963, 136.3814, 'pantai', 'Wadapi|Wawuti|Kainui I|Kainui Ii|Ransarnoni|Aitiri|Menawi|Roipi|Wanampompi|Roipi Ii|Mananayam', true],
      ['ypn_kepambai', 'Kep. Ambai', -1.6909, 136.1929, 'pantai', 'Umani|Saweru|Rondepi|Ambai|Wamori|Kawipi|Adiwipi|Baisore|Ambai Ii|Mambawi|Imboriawa|Bairei|Nuniande|Dorau|Perea|Toroa|Marawi|Aiwaranggani', true],
      ['ypn_yawakukat', 'Yawakukat', -1.9099, 136.2238, 'pantai', 'Borai|Kabuaena|Yapanani|Kontiunai|Waniwon|Rambai|Sanayoka', true],
      ['ypn_yapenselatan', 'Yapen Selatan', -1.8521, 136.3033, 'pantai', 'Banawa|Serui Laut|Pasir Putih|Pasir Hitam|Tarau|Serui Kota|Serui Jaya|Barawaikap|Nundawipi|Bawai|Manaini|Imandoa', true],
      ['ypn_kosiwo', 'Kosiwo', -1.8401, 136.159, 'pantai', 'Kanawa|Mariarotu|Kamanap|Panduami|Ariepi|Tatui|Aromarea|Serawandori|Ambaidiru|Mambo|Ariepi Ii|Manainin|Serawandori Ii|Numamam|Ramangkurani', true],
      ['ypn_anataurei', 'Anataurei', -1.9786, 136.2909, 'pantai', 'Mariadei|Warari|Anataurei|Mantembu|Famboaman|Yapan|Ketuapi|Kandowarira', true],
      ['ypn_yapenbarat', 'Yapen Barat', -1.7408, 136.2841, 'pantai', 'Webi|Warabori|Wimoni|Ansus|Natabui|Papuma|Kairawi|Sasawa|Yenusi Marau|Marau|Inowa|Maniri|Yarori|Toweta|Moiwani|Nuwiora|Narei', true],
      ['ypn_wonawa', 'Wonawa', -1.9571, 136.0994, 'pantai', 'Woinap|Kanaki|Dumani|Wooi|Aibondeni|Karemoni|Rembai|Haihorei|Jamaria|Awado', true],
      ['ypn_pulauyerui', 'Pulau Yerui', -1.9152, 136.4278, 'pantai', 'Miosnum|Jeniari|Yeituarau|Ausem|Kumpeki', true],
      ['ypn_poom', 'Poom', -1.8417, 136.2192, 'pantai', 'Poom I|Poom Ii|Rarisi|Makiroan|Worioi|Humbe Awai|Nurawi', true],
      ['ypn_windesi', 'Windesi', -1.9389, 136.2338, 'pantai', 'Waisani|Munggui|Asai|Windesi|Saruman|Kaonda|Karawi|Rosbori|Aryobu', true]
    ]),
    /* 9. Kab. Waropen — 12 Distrik (112 Kampung/Kelurahan) */
    waropen: bangun(P, 'Kab. Waropen', [
      ['wrp_waropenbawah', 'Waropen Bawah', -2.275, 136.4067, 'pantai', 'Sawara Jaya Sp Vi|Waren Satu|Waren Dua|Sarafambai|Nonomi|Batu Zaman'],
      ['wrp_inggerus', 'Inggerus', -2.2311, 136.3188, 'pantai', 'Toire Sp I|Awaso|Soimiangga|Harapan Jaya Sp Ii|Demisa Sp Iii|Otodemo|Firo'],
      ['wrp_ureifaisei', 'Urei Faisei', -2.3647, 136.3746, 'pantai', 'Kemon Jaya Sp V|Mambui|Urei Faisei Tiga|Urei Faisei Dua|Nubuai|Apainabo|Urei Faisei Satu/sanggei|Usaiwa|Ronggaiwa|Paradoi|Ghoyui|Rorisi'],
      ['wrp_oudate', 'Oudate', -2.1837, 136.4367, 'pantai', 'Sowiwa|Ruambak Jaya Sp Vii|Baino Jaya Sp Iv|Botawa|Aiboa/epawa|Rasawa|Morowa|Nau'],
      ['wrp_wapoga', 'Wapoga', -2.2994, 136.2288, 'pantai', 'Wapoga|Awera|Pirare|Syewa/mirare|Dokis|Kamarisano|Waweri'],
      ['wrp_masirei', 'Masirei', -2.3636, 136.5059, 'pantai', 'Sinonde|Sauri Sirami|Koweda|Kali Baru|Sirami|Obutai|Wairo|Kowogi|Emauri'],
      ['wrp_riseisayati', 'Risei Sayati', -2.0915, 136.3174, 'pantai', 'Fafado|Wobari|Unareu|Aimasi|Ghaiwando|Orambin|Waghare|Ghaiwaru|Womorisi'],
      ['wrp_demba', 'Demba', -2.3105, 136.3483, 'pantai', 'Aniboi|Fafai|Urato|Mayaghaido|Aiwa|Demba|Ronarai|Wudokuri|Biati'],
      ['wrp_soyoimambai', 'Soyoi Mambai', -2.2527, 136.4278, 'pantai', 'Mambai|Napani|Soyoi|Daimboa|Wainarisi|Fafarui|Segha|Sinabo|Dawoa|Woinui'],
      ['wrp_wonti', 'Wonti', -2.2407, 136.2835, 'pantai', 'Wonti Bokhodaro|Odase|Wanda|Sifuisera|Borumei|Wonti Kai|Gheroi|Ghoiwi Samberi|Moyufuri|Fimore'],
      ['wrp_walani', 'Walani', -2.3792, 136.4154, 'pantai', 'Matadi|Dimba|Mpominatadi|Maiyapo|Oyetadi|Maolagi|Mbaindotadi|Nabuya|Dapiyaga|Walampa Butu|Didiwoi|Malewoya|Tunggamba|Ebawaida|Daboto'],
      ['wrp_kirihi', 'Kirihi', -2.1414, 136.4086, 'pantai', 'Dairi|Spoiri|Sooh|Diwa|Kawari|Kuaisa|Foida|Dirou|Antu Aru|Wauka']
    ])
  };

  var PENDUDUK = {
    jayapura: 415000,
    kabjayapura: 176000,
    keerom: 64500,
    sarmi: 43200,
    mamberamoraya: 38400,
    biaknumfor: 141000,
    supiori: 24100,
    kepulauanyapen: 117000,
    waropen: 35800
  };

  var KORIDOR = {
    trans_papua_utara: {
      nama: 'Koridor Trans-Papua Pesisir Utara (Jayapura – Sentani – Sarmi – Mamberamo)',
      rute: 'Kota Jayapura – Sentani (Kab. Jayapura) – Arso (Keerom) – Sarmi – Burmeso (Mamberamo Raya)',
      panjangKm: 430,
      utama: 'Jalur utama pantai utara Papua dan perbatasan RI–PNG (Skouw / Keerom)'
    },
    teluk_saireri_biak_yapen: {
      nama: 'Koridor Maritim Teluk Saireri (Biak – Supiori – Kepulauan Yapen – Waropen)',
      rute: 'Pelabuhan Biak – Sorendiweri (Supiori) – Serui (Kep. Yapen) – Botawa (Waropen) – Nabire',
      panjangKm: 310,
      utama: 'Rute pelayaran kapal Ro-Ro dan feri penghubung kepulauan Teluk Cenderawasih bagian utara'
    }
  };

  var MASJID = {
    jayapura: [
      { nama: 'Masjid Raya Baiturrahim Jayapura', kota: 'Kota Jayapura', kec: 'Jayapura Utara', ket: 'Masjid raya utama di pusat Ibu Kota Provinsi Papua' },
      { nama: 'Masjid Agung Al-Aqsha Sentani', kota: 'Kab. Jayapura', kec: 'Sentani', ket: 'Masjid agung ikonik dekat Bandara Sentani dan Danau Sentani' },
      { nama: 'Masjid Agung Baiturrahman Biak', kota: 'Kab. Biak Numfor', kec: 'Biak Kota', ket: 'Masjid agung utama di Pulau Biak' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('papua', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'papua', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
