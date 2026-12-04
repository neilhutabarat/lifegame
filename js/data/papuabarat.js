/* papuabarat.js — Data wilayah LENGKAP Provinsi Papua Barat (7 Kab/Kota · 86 Distrik/Kecamatan · 914 Kampung/Kelurahan asli + GPS + medan + koridor + masjid ikonik). */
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
  var P = 'Papua Barat';

  var DATA = {
    /* 1. Kab. Manokwari — 9 Distrik (163 Kampung/Kelurahan) */
    manokwari: bangun(P, 'Kab. Manokwari', [
      ['mnk_warmare', 'Warmare', -0.8615, 134.102, 'kota', 'Nimbay|Prafi Kampung / Indise|Subsay|Meniy|Madrat|Dindey|Warmare|Tanah Merah|Hingk|Snaimboy|Ibuwau|Cening/sotea|Duwin Umsini|Gueintuy|Imboisrati|Sraindabey|Minogbey / Minbey|Kwau|Indobey|Figoud|Syou|Minggre|Dueibei|Asarbey|Kipouw|Mokwam|Amber|Bahamyenti|Aywou'],
      ['mnk_prafi', 'Prafi', -0.8176, 134.0141, 'kota', 'Waseki Indah|Waseki|Aimasi/sp Iii Aimasi|Udapi Hilir|Desay|Prafi Mulia|Ingkwoisi|Umbui|Bogor|Kali Amin|Oyehek Brik|Krenui|Somi|Matoa|Lismaungu|Jouben'],
      ['mnk_manokwaribarat', 'Manokwari Barat', -0.9512, 134.0699, 'kota', 'Tanah Merah Indah|Soribo|Wosi|Sanggeng|Manokwari Barat|Padarni|Manokwari Timur|Amban|Inggramui|Udopi'],
      ['mnk_manokwaritimur', 'Manokwari Timur', -0.7702, 134.132, 'kota', 'Mansinam|Pasir Putih|Arowi|Bakaro|Aipiri|Sunsweni|Ayambori'],
      ['mnk_manokwariutara', 'Manokwari Utara', -0.8859, 133.9241, 'kota', 'Inoduas|Cabang Dua|Pami|Sayro|Bremi|Yoom I|Meinyumfoka|Lebau|Saubeba|Yoom Ii|Tanah Rubu|Asay|Menaito / Mubraidiba|Mandopi|Mubri|Teluk Mubri|Inya|Warbepor|Yonggam|Singgimeba|Inyei|Indosufa . Indo Oufa'],
      ['mnk_manokwariselatan', 'Manokwari Selatan', -0.9501, 134.2012, 'kota', 'Acemo|Warsuami|Mupi|Angrisi|Misapmeysi|Maruni|Wamesa|Anday|Waruri / Weluri|Wasay|Warmumi|Dihara|Katebu|Masiepi|Sowi|Doput|Warkomi|Nginybou / Ngunibouw'],
      ['mnk_tanahrubu', 'Tanah Rubu', -0.678, 134.0127, 'kota', 'Misabugoid|Mbata|Hanghow|Ningdip|Ruambei / Urwambei|Imboiti|Wariari|Warami|Imhasuma|Imbaisika I|Imbaisika Ii/imboysika|Ungkopti|Warkapi|Mironi|Ayawi|Indibo|Warmarway|Wedoni|Wamigti|Ukembousi|Meinyumfoku'],
      ['mnk_masni', 'Masni', -0.897, 134.0436, 'kota', 'Igor|Membowi|Makwan|Macuan/sp V|Prafi Barat|Meiforga|Kali Merah|Muara Prafi/prafi Timur|Bowi Subur/sp Vi|Sembab|Sumber Boga/sp Vii|Wariori|Aurmios|Mansaburi/smaryam|Masni|Sibuni|Wam Bola|Wariori Indah|Ririnfos|Mobja|Jowen|Aska|Mantedi|Koyani|Muara Wariori|Undi|Yen Soribo|Meyof Ii'],
      ['mnk_sidey', 'Sidey', -0.8392, 134.1231, 'kota', 'Kaironi|Waramui|Sidey Jaya|Saray|Sidey Makmur|Kasi|Sidey|Sidey Baru|Wamnowi|Wariki|Meyof I|Manggupi']
    ]),
    /* 2. Kab. Manokwari Selatan — 6 Distrik (54 Kampung/Kelurahan) */
    manokwariselatan: bangun(P, 'Kab. Manokwari Selatan', [
      ['mks_tahota', 'Tahota', -1.4833, 134.2233, 'pantai', 'Kaprus|Reyob|Seimeba|Yermatum'],
      ['mks_dataranisim', 'Dataran Isim', -1.4394, 134.1354, 'pantai', 'Isim|Duhugesa|Umousi|Dihisu|Hugamod|Dibera|Tahosta|Inyuara|Sibjo|Desra|Mindermes'],
      ['mks_nenei', 'Nenei', -1.573, 134.1912, 'pantai', 'Aryawen Moho|Nenei|Wama|Disi|Benyas|Hoyou'],
      ['mks_momiwaren', 'Momi Waren', -1.392, 134.2533, 'pantai', 'Yekwandi|Gaya Baru|Nenei Pantai / Nij|Waren|Siwi|Demini'],
      ['mks_ransiki', 'Ransiki', -1.5077, 134.0454, 'pantai', 'Hamawi|Bamaha|Abresso|Ransiki Kota|Tobouw|Sabri|Kobrey|Hamor|Swer/wamcei|Mambrema|Yamboy|Nuhuei|Susmorof'],
      ['mks_oransbari', 'Oransbari', -1.5719, 134.3225, 'pantai', 'Warkwandi|Muari|Oransbari|Margomulyo|Margorukun|Akeju|Sindang Jaya|Waroser|Warbiadi|Watariri|Sidomulyo|Wandoki|Masabui 2|Masabui']
    ]),
    /* 3. Kab. Pegunungan Arfak — 10 Distrik (153 Kampung/Kelurahan) */
    pegununganarfak: bangun(P, 'Kab. Pegunungan Arfak', [
      ['arf_didohu', 'Didohu', -1.3667, 133.94, 'gunung', 'Kusmenau|Sneraner|Cirnohu|Disra|Dibetik|Danmou|Sirgemeih|Demdanei|Iranmeba|Gedeira|Dugrimog|Cigera|Tomsir|Miseda'],
      ['arf_sururey', 'Sururey', -1.3228, 133.8521, 'gunung', 'Inyaub|Duguhani|Kopo|Kobrey|Kostera|Saugemeba|Menesrij|Tuhubea|Anuk|Tomstera'],
      ['arf_anggigida', 'Anggi Gida', -1.4564, 133.9079, 'gunung', 'Itkau|Tuabyam|Sibiogud|Tombrok|Ingisrow|Seseran / Sisrang|Krobut / Kiwot|Sakuni/sakurai'],
      ['arf_membey', 'Membey', -1.2754, 133.97, 'gunung', 'Memti|Usti|Inyebow|Imbeisaba|Koney'],
      ['arf_anggi', 'Anggi', -1.3911, 133.7621, 'gunung', 'Pamaha|Testega Pamaha|Iraiweri|Imbai|Susi|Ingebai / Imbeisba|Suteibey|Ayaubey|Ulong'],
      ['arf_taige', 'Taige', -1.4553, 134.0392, 'gunung', 'Tridaga|Siskedouw|Irbos|Disura|Deroubu|Asum|Taige|Horeta|Awaikum / Awaigau|Ubeisa'],
      ['arf_hingk', 'Hingk', -1.1832, 133.8507, 'gunung', 'Minggot|Penibut|Monut|Sopnyai|Nungkimor|Ngimoubre|Kisap|Leiheak|Mbegau|Minyeimemut|Demunti|Cangoisi|Tumbeibehei|Tingkwoikiu|Mbrande / Mbramdega|Gueiuti|Humeysi|Kwaiyehep|Ikimabow|Ntap|Heatie Bouw|Arion|Kwok I|Kwokwisngung/kwok Ii|Tigau Comti|Gweipingbai|Urwong'],
      ['arf_menyambouw', 'Menyambouw', -1.4022, 133.8816, 'gunung', 'Mbingma|Inggrahim|Imbrekti|Memangker|Imbonggun|Bingwoyud|Misadwer/micadiwor|Demaisi|Coisi|Micomti|Ungga|Nimbiau|Sinaytoisi|Sigim|Smaingei|Simerbei|Apui|Awibehey|Aduer|Anggra|Ayau|Imbenti|Mitiede|Menyambouw|Ipingoisi|Piyausi|Mainda|Handuk|Indabri|Ninsimoi|Misapngoisi|Andang|Waminda|Driye|Njuar'],
      ['arf_catubouw', 'Catubouw', -1.3444, 133.9611, 'gunung', 'Soudin|Unti|Miey Comty|Coijud|Bingwaimod|Minmo|Ijigrek|Timtou|Minhou|Catubou|Aiga|Kaungwam|Bingrayud|Idemai|Mihiji|Imandrigo|Ndabou|Slomiou|Sugemah|Jim|Manggesuk'],
      ['arf_testega', 'Testega', -1.3324, 133.8168, 'gunung', 'Morumfeyi|Iba|Meksi|Meigehenawu|Mofoukeda|Meidogda|Asay Ii|Menjugiji|Meifekeni|Samen Hon|Testega|Ishom|Jijga|Demoura']
    ]),
    /* 4. Kab. Teluk Bintuni — 24 Distrik (250 Kampung/Kelurahan) */
    telukbintuni: bangun(P, 'Kab. Teluk Bintuni', [
      ['tbn_fafurwar', 'Fafurwar', -2.1167, 133.5567, 'pantai', 'Fruata|Maryedi|Riendo|Tarofa|Mambriema|Moniara|Wararoma'],
      ['tbn_babo', 'Babo', -2.0728, 133.4688, 'pantai', 'Amutu|Nusei|Kasira|Irarutu Iii / Babo|Modan Fisaura|Kanaisi'],
      ['tbn_sumuri', 'Sumuri', -2.2064, 133.5246, 'pantai', 'Tofoi|Saengga|Tanah Merah|Materabu Jaya|Forada|Agoda|Onar Lama|Onar Baru'],
      ['tbn_aroba', 'Aroba', -2.0254, 133.5867, 'pantai', 'Aroba|Yaru|Sido Makmur|Wimbro|Sangguar|Disyaga Air Terjun|Wamme'],
      ['tbn_kaitaro', 'Kaitaro', -2.1411, 133.3788, 'pantai', 'Sara|Warganusa|Warga Nusa Ii|Tugerama|Irarutu I / Suga|Kawaf'],
      ['tbn_kuri', 'Kuri', -2.2053, 133.6559, 'pantai', 'Kuri / Sarbei|Kuri Ii / Naramasa|Wagura|Rafideso|Obo|Awegro|Otemtra'],
      ['tbn_wamesa', 'Wamesa', -1.9332, 133.4674, 'pantai', 'Wamesa Ii / Idor|Yensei|Wamesa I / Yakati|Mamuranu|Wasari|Anakasi'],
      ['tbn_bintuni', 'Bintuni', -2.1522, 133.4983, 'kota', 'Bintuni Barat|Wesiri|Bintuni Timur|Masina|Sp V Manimery/ Argo Sigemeray|Tuasai|Iguriji|Beimes|Didguij|Cutibo|Trimoroi|Asouw|Kolak / Tolak|Kohoin|Tubi|Kampung Lama|Direb|Missin|Iguriji Ii|Hokut|Rosib|Auaba|Imbrij|Dacna'],
      ['tbn_manimeri', 'Manimeri', -2.0944, 133.5778, 'pantai', 'Bumi Saniari (sp Iii)|Banjar Ausoy (sp Iv)|Waraitama (spi)|Atibo / Manimery|Pasamai|Korano Jaya (sp Ii)|Horna Baru|Tinanteri / Manado|Idut|Muturi|Tihibo|Tirasai|Botai|Rubobo'],
      ['tbn_tuhiba', 'Tuhiba', -2.0824, 133.4335, 'pantai', 'Tuhiba|Tisaida|Kucir|Sibena Raya|Sibena Permai|Mincima|Agomeda|Inyesta|Duhumenau|Wassowi|Usemebij / Kucir 2|Kali Biru|Titkai'],
      ['tbn_dataranbeimes', 'Dataran Beimes', -2.2209, 133.5654, 'pantai', 'Horna|Cumnaji|Menci|Sir|Ugdohop|Ahaura'],
      ['tbn_tembuni', 'Tembuni', -1.9831, 133.5586, 'pantai', 'Tembuni|Araisum|Mogoy Baru|Bangun Mulia (stenkool I)|Membera|Ciner|Muntop|Pangkalan / Tussur|Bangun Harjo'],
      ['tbn_aranday', 'Aranday', -2.1994, 133.3739, 'pantai', 'Manunggal Jaya/hti 2|Kecap|Aranday|Kampung Baru|Yakora|Irira|Botonik|Kandarin'],
      ['tbn_kamundan', 'Kamundan', -2.1575, 133.7023, 'pantai', 'Kalitami Ii|Kalitami|Kenara|Bibiram|Maroro'],
      ['tbn_tomu', 'Tomu', -2.084, 133.4937, 'pantai', 'Sebyar Rejosari|Tomu|Taroi|Ekam|Wanagir|Ayut|Adur|Sorondaun|Pera-Pera|Tambanua|Totitra'],
      ['tbn_weriagar', 'Weriagar', -2.1812, 133.5083, 'pantai', 'Weriagar|Mogotira|Weriagar Baru|Weriagar Utara|Tuanakin|Weriagar Selatan'],
      ['tbn_moskonaselatan', 'Moskona Selatan', -2.0587, 133.5855, 'pantai', 'Jagiro|Inggof|Rawara|Meyenda|Barma Barat|Mesih|Mosusna|Meridey|Thimofro|Yahtiwa|Meyodo|Irahima|Orocomna|Momiyefew|Otwajd'],
      ['tbn_meyado', 'Meyado', -2.1119, 133.4018, 'pantai', 'Meyado|Barma|Barma Baru / Stekool 2|Vesco Damnem / Stenkool 3|Meyado Ii|Dagu|Kaibur|Manofi|Kali Hitam'],
      ['tbn_moskonabarat', 'Moskona Barat', -2.2155, 133.6159, 'pantai', 'Meyerga|Macok|Istikem|Majnik|Meyohda|Inokra|Igemi|Merok|Mahti|Meserkir|Mofickin|Mereneitej|Meyah|Masefa'],
      ['tbn_merdey', 'Merdey', -1.9519, 133.5091, 'pantai', 'Morombuy|Meyom|Anejero|Mekiesefep|Mogromus/mogmen|Meyejga|Menggerba|Meyokus|Bomer|Mojui|Kewisini|Meriraog|Meyewah|Taugo|Mosoima|Eneyinefa|Mosodevew|Makmi|Merenusga|Mear|Massy|Merifem|Marmey'],
      ['tbn_biscoop', 'Biscoop', -2.2626, 133.395, 'pantai', 'Jahabra|Ibori|Meyorga|Laudoho|Eniba|Mowtika|Biscoop|Dhija|Tomou|Mendesba|Meyad / Meyoij|Ijom|Meminjem'],
      ['tbn_masyeta', 'Masyeta', -2.1114, 133.5563, 'pantai', 'Masyeta|Mestofu|Kalibiru|Mesomda|Mesusuga|Meygera|Meyosa|Meyar|Onom|Mayefeb|Esnam|Makwafeb|Makira|Imuj'],
      ['tbn_moskonautara', 'Moskona Utara', -2.0796, 133.4633, 'pantai', 'Moyeba|Merestim|Mosum|Inofina|Moyeba Utara|Moyeba Timur|Moyeba Barat|Mesyem Timur|Mosror'],
      ['tbn_moskonatimur', 'Moskona Timur', -2.2045, 133.5364, 'pantai', 'Igomu|Mesna|Sumui|Mesua / Meyera|Injisni|Mesimer / Mesoimen|Injeif|Isurkohmey|Merenefa|Kaibur']
    ]),
    /* 5. Kab. Teluk Wondama — 13 Distrik (74 Kampung/Kelurahan) */
    telukwondama: bangun(P, 'Kab. Teluk Wondama', [
      ['twd_naikere', 'Naikere', -2.7333, 134.54, 'pantai', 'Sararti|Wosimo|Oya|Yabore|Inyora|Undurara'],
      ['twd_wondiboy', 'Wondiboy', -2.6894, 134.4521, 'pantai', 'Wondiboi|Isuy|Kabuow|Kaibi'],
      ['twd_rasiey', 'Rasiey', -2.823, 134.5079, 'pantai', 'Senderawoi|Tandia|Sasirei|Isei|Rasiei|Webi|Uriemi|Torey|Nggatu'],
      ['twd_kuriwamesa', 'Kuri Wamesa', -2.642, 134.57, 'pantai', 'Sobiar|Ambumi|Nanimori|Yerenusi|Muandarisi'],
      ['twd_wasior', 'Wasior', -2.7577, 134.3621, 'kota', 'Wondamawi Ii|Manopi|Maniwak|Wasior I|Wasior Ii|Rado|Dotir|Iriati|Moru|Maimare'],
      ['twd_duairi', 'Duairi', -2.8219, 134.6392, 'pantai', 'Sobei|Aisandami|Yopenggar|Sobey Indah'],
      ['twd_roon', 'Roon', -2.5498, 134.4507, 'pantai', 'Menarbu|Sariay|Niab|Inday|Syabes|Mena'],
      ['twd_windesi', 'Windesi', -2.7688, 134.4816, 'pantai', 'Yopmeos|Wamesa Tengah|Sombokoro|Sandey|Windesi'],
      ['twd_nikiwar', 'Nikiwar', -2.711, 134.5611, 'pantai', 'Werianggi|Mamisi|Werabur|Kurei|Tamoge'],
      ['twd_wamesa', 'Wamesa', -2.699, 134.4168, 'pantai', 'Sabubar|Karuan|Ambuar|Yarpate'],
      ['twd_roswar', 'Roswar', -2.8375, 134.5487, 'pantai', 'Waprak|Yomber|Syeiwar|Nordiwar'],
      ['twd_rumberpon', 'Rumberpon', -2.5997, 134.5419, 'pantai', 'Yomakan|Senebuay|Yembekiri I|Iseren|Yariari|Yembekiri Ii|Wetitindau'],
      ['twd_sougjaya', 'Soug Jaya', -2.816, 134.3572, 'pantai', 'Kaprus|Yermatum|Reyob|Siresi|Nuspairo']
    ]),
    /* 6. Kab. Fakfak — 17 Distrik (138 Kampung/Kelurahan) */
    fakfak: bangun(P, 'Kab. Fakfak', [
      ['ffk_fakfaktimur', 'Fakfak Timur', -2.9267, 132.3381, 'pantai', 'Tunas Gain|Urat|Sanggram|Weri|Kiria Bisa|Saharei'],
      ['ffk_karas', 'Karas', -2.8828, 132.2502, 'pantai', 'Antalisa|Mas|Tubirwasak|Tarak|Faur|Malakuli|Kiaba'],
      ['ffk_fakfaktimurtengah', 'Fakfak Timur Tengah', -3.0164, 132.306, 'pantai', 'Waserat|Kalamanuk|Kotam|Kwama|Wayati|Wayati Timur|Wayati Barat|Wambar|Wambar Timur'],
      ['ffk_fakfak', 'Fakfak', -2.8354, 132.3681, 'kota', 'Fak Fak Selatan|Fak Fak Utara|Wrikapal|Lusi Peri'],
      ['ffk_fakfaktengah', 'Fakfak Tengah', -2.9511, 132.1602, 'pantai', 'Dana Weria|Kayu Merah|Katemba|Nemewikarya|Raduria|Brongkendik|Air Besar|Kanantare|Mandopma|Pasir Putih|Pirma|Sakartemin|Uni Pokpok|Hambrangkendik|Krabelang'],
      ['ffk_pariwari', 'Pariwari', -3.0153, 132.4373, 'pantai', 'Torea|Sekban|Dulan Pok Pok|Kapaurtutin|Tanama|Wagom|Wagom Utara|Sukuru Tuare'],
      ['ffk_fakfakbarat', 'Fakfak Barat', -2.7432, 132.2488, 'pantai', 'Purwasak|Werba|Kiat|Wurkendik|Kwuhkendik'],
      ['ffk_wartutin', 'Wartutin', -2.9622, 132.2797, 'pantai', 'Sipatnanam|Siboru|Werabuan|Werpigan|Wartutin|Kamandu Tetar'],
      ['ffk_kokas', 'Kokas', -2.9044, 132.3592, 'pantai', 'Kriawaswas|Mambuniibuni|Mandoni|Batufiafas|Patimburak|Sekar|Kokas Kota|Sisir|Kampung Baru|Ugar|Kinam|Wafus|Kimina Kra|Sosar|Masina|Pang Wada'],
      ['ffk_telukpatipi', 'Teluk Patipi', -2.8924, 132.2149, 'pantai', 'Patipi Pasir|Puar|Tibatibananam|Offie|Tetar|Patipi Nusa|Mawar|Adora|Bisa|Muhriri'],
      ['ffk_kramongmongga', 'Kramongmongga', -3.0309, 132.3468, 'pantai', 'Kramongmongga|Kwamkwamur|Mamur|Pikpik|Bahbadan|Wargep|Gewab'],
      ['ffk_bomberay', 'Bomberay', -2.7931, 132.34, 'pantai', 'Onim Sari|Mekar Sari|Bomberay V (upt) / Pinang Agung|Bomberay Vi (upt) / Bumi Muroh Indah|Tesha|Onim Jaya|Wono Rejo'],
      ['ffk_arguni', 'Arguni', -3.0094, 132.1553, 'pantai', 'Andamata|Arguni|Fior|Porir|Arguni Barat'],
      ['ffk_mbahamdandara', 'Mbahamdandara', -2.9675, 132.4837, 'pantai', 'Darembang|Goras|Waremu|Metimber|Wos|Mbahamdandara|Goras Selatan'],
      ['ffk_furwagi', 'Furwagi', -2.894, 132.2751, 'pantai', 'Tanehamur|Rumbati|Tawar|Salakiti|Werfa|Gar|Sengkiti|Twootkendik'],
      ['ffk_kayauni', 'Kayauni', -2.9912, 132.2897, 'pantai', 'Rangkendak|Hamorkokma|Kuagas|Kayuni|Ubadari|Kaburbur|Mananmur/rangkendak Ii|Pattukar|Warpa'],
      ['ffk_tomage', 'Tomage', -2.8687, 132.3669, 'pantai', 'Otoweri|Mbima Jaya|Warisa Mulia|Bomberay Vii (upt) / Wonodadi Mulya|Tomage|Wamosan|Wammar|Wasa Mulya|Syena Salawir']
    ]),
    /* 7. Kab. Kaimana — 7 Distrik (82 Kampung/Kelurahan) */
    kaimana: bangun(P, 'Kab. Kaimana', [
      ['kmn_buruway', 'Buruway', -3.6606, 133.8142, 'pantai', 'Adijaya|Nusa Ulan|Kambala|Yarona|Hia|Tairi|Guriasa|Gaka|Esania|Edor'],
      ['kmn_telukarguni', 'Teluk Arguni', -3.6167, 133.7263, 'pantai', 'Erigara|Fudima|Wainaga|Kasira/kensi|Maskur|Bayeda|Moyana|Tugarni|Afuafu|Kokoroba|Tuguwara|Sawatawera|Wanggita|Bofuwer|Warwasi|Sawia|Weswasa|Borogerba|Pigo|Tiwara|Warua|Gusi'],
      ['kmn_telukargunibawah', 'Teluk Arguni Bawah', -3.7503, 133.7821, 'pantai', 'Wanoma|Inari|Urisa|Tanusan|Ruara|Kufuriai|Manggera|Warmenu|Agerwara|Jawera|Waromi|Ukiara|Seraran|Nagura'],
      ['kmn_kaimana', 'Kaimana', -3.5693, 133.8442, 'kota', 'Lumira|Saria|Lobo|Namatota|Mai Mai|Foroma Jaya|Murano|Sisir|Marsi|Kaimana Kota|Kroy|Trikora|Coa|Tanggaromi|Kamaka|Sara|Werua|Jarati|Oray'],
      ['kmn_kambrau', 'Kambrau', -3.685, 133.6363, 'pantai', 'Kooy|Wamesa|Waho|Bahumia|Werafuta|Rauna'],
      ['kmn_teluketna', 'Teluk Etna', -3.7492, 133.9134, 'pantai', 'Siawatan|Bamana|Boiya|Nariki|Rurumo'],
      ['kmn_yamor', 'Yamor', -3.4771, 133.7249, 'pantai', 'Hairapara|Coremuri/ombapamuku|Wosokuno|Wagioha|Urubika|Mury/uray']
    ])
  };

  var PENDUDUK = {
    manokwari: 198400,
    manokwariselatan: 38200,
    pegununganarfak: 39600,
    telukbintuni: 89400,
    telukwondama: 43800,
    fakfak: 87400,
    kaimana: 64600
  };

  var KORIDOR = {
    trans_papua_barat: {
      nama: 'Koridor Trans-Papua Barat (Manokwari – Ransiki – Bintuni – Kaimana)',
      rute: 'Kota Manokwari – Manokwari Selatan (Ransiki) – Pegunungan Arfak (Anggi) / Teluk Bintuni – Fakfak – Kaimana',
      panjangKm: 520,
      utama: 'Jalur utama Trans-Papua di Kepala Burung dan Leher Burung Papua Barat'
    },
    teluk_cenderawasih_wondama: {
      nama: 'Koridor Maritim Teluk Cenderawasih (Manokwari – Teluk Wondama – Nabire)',
      rute: 'Pelabuhan Manokwari – Wasior (Teluk Wondama) – Nabire (Papua Tengah)',
      panjangKm: 280,
      utama: 'Rute pelayaran Taman Nasional Teluk Cenderawasih penghubung Papua Barat dan Papua Tengah'
    }
  };

  var MASJID = {
    manokwari: [
      { nama: 'Masjid Agung Al-Falah Manokwari', kota: 'Kab. Manokwari', kec: 'Manokwari Barat', ket: 'Masjid agung utama di pusat Ibu Kota Provinsi Papua Barat' },
      { nama: 'Masjid Tua Patimburak Kokas', kota: 'Kab. Fakfak', kec: 'Kokas', ket: 'Masjid bersejarah peninggalan abad ke-19 di Teluk Kokas, Kabupaten Fakfak' },
      { nama: 'Masjid Agung Baitul Rahim Kaimana', kota: 'Kab. Kaimana', kec: 'Kaimana', ket: 'Masjid agung ikonik di Kota Senja Kaimana' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('papuabarat', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'papuabarat', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
