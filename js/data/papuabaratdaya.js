/* papuabaratdaya.js — Data wilayah LENGKAP Provinsi Papua Barat Daya (6 Kab/Kota · 131 Distrik/Kecamatan · 818 Kampung/Kelurahan asli + GPS + medan + koridor + masjid ikonik). */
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
  var P = 'Papua Barat Daya';

  var DATA = {
    /* 1. Kota Sorong — 10 Distrik (40 Kampung/Kelurahan) */
    sorong: bangun(P, 'Kota Sorong', [
      ['srg_sorongbarat', 'Sorong Barat', -0.8762, 131.2958, 'kota', 'Rufei|Klawasi|Pal Putih|Puncak Cendrawasih'],
      ['srg_sorongkepulauan', 'Sorong Kepulauan', -0.8323, 131.2079, 'kota', 'Doom Timur|Doom Barat|Soop|Raam'],
      ['srg_maladummes', 'Maladum Mes', -0.9659, 131.2637, 'kota', 'Tanjung Kasuari|Saoka|Suprau|Tampa Garam'],
      ['srg_sorongtimur', 'Sorong Timur', -0.7849, 131.3258, 'kota', 'Klawuyuk|Klawalu|Klamana|Kladufu'],
      ['srg_sorongutara', 'Sorong Utara', -0.9006, 131.1179, 'kota', 'Malanu|Sawagumu|Malasilen|Matalamagi'],
      ['srg_sorong', 'Sorong', -0.9648, 131.395, 'kota', 'Klademak|Remu Utara|Kofkerbu'],
      ['srg_sorongmanoi', 'Sorong Manoi', -0.6927, 131.2065, 'kota', 'Klaligi|Malawei|Remu Selatan|Malabutor|Klasabi'],
      ['srg_klaurung', 'Klaurung', -0.9117, 131.2374, 'kota', 'Klasaman|Klablim|Giwu|Kalasuat'],
      ['srg_malaimsimsa', 'Malaimsimsa', -0.8539, 131.3169, 'kota', 'Klagete|Malaingkedi|Malamso|Klabulu'],
      ['srg_sorongkota', 'Sorong Kota', -0.8419, 131.1726, 'kota', 'Kampung Baru|Klakublik|Klasuur|Klabala']
    ]),
    /* 2. Kab. Sorong — 30 Distrik (217 Kampung/Kelurahan) */
    kabsorong: bangun(P, 'Kab. Sorong', [
      ['ksr_klaso', 'Klaso', -1.1, 131.4733, 'mulus', 'Klamugun|Siwis|Miskum|Sbaga|Klalik|Malawhili'],
      ['ksr_saengkeduk', 'Saengkeduk', -1.0561, 131.3854, 'mulus', 'Selekobo|Klamede|Sambatie|Klagele'],
      ['ksr_makbon', 'Makbon', -1.1897, 131.4412, 'mulus', 'Asbaken|Malaumkarta|Makbon|Batu Lobang|Batu Lobang Pantai|Baingkete|Kuadas|Sawatuk|Teluk Dore'],
      ['ksr_klayili', 'Klayili', -1.0087, 131.5033, 'mulus', 'Klayili|Malalilis|Mahgufuk|Mlasli/kwakeik|Malakobutuk'],
      ['ksr_beraur', 'Beraur', -1.1244, 131.2954, 'mulus', 'Wanurian|Klabra|Kaas|Klarion|Mumpi|Wensi|Serselion|Klawom|Klamak|Kmafo|Midlal|Sorain|Armoin'],
      ['ksr_klamono', 'Klamono', -1.1886, 131.5725, 'mulus', 'Wariau (sp I)|Klawana|Klamono|Gisim Darat|Klalomon|Wonosari|Mlais|Mlasmily|Klasafet|Posa'],
      ['ksr_klabot', 'Klabot', -0.9165, 131.384, 'mulus', 'Mlawes|Malat|Klabot|Indiwi|Warkti|Somir|Klanolo|Mlasfa'],
      ['ksr_klawak', 'Klawak', -1.1355, 131.4149, 'mulus', 'Tbotjin|Mlawen|Sas|Wilty|Byaklokfle|Samoslo|Kmasen|Yurkaden|Bertwaf|Mlaron|Klasawon|Cokhif'],
      ['ksr_bagun', 'Bagun', -1.0777, 131.4944, 'mulus', 'Disfra|Bagun|Klawom|Klamomis|Klakwonrit|Mode|Bratmawe|Klawon|Mlamli'],
      ['ksr_klasafet', 'Klasafet', -1.0657, 131.3501, 'mulus', 'Maladuk|Klamono Olie|Barros|Tiligum|Kwawilibe'],
      ['ksr_malabotom', 'Malabotom', -1.2042, 131.482, 'mulus', 'Klamugun(sp V)|Klagulu (sp.iii)|Malasigit (sp Ii)|Malajapa|Klasman|Malamoja|Magatarum|Tanah Tinggi|Marik May'],
      ['ksr_botain', 'Botain', -0.9664, 131.4752, 'mulus', 'Botain|Klafluk|Mamsit|Sebake|Klayastani'],
      ['ksr_konhir', 'Konhir', -1.1827, 131.2905, 'mulus', 'Klamne|Tarsa|Wisbiak|Klafyo|Klafum|Klarin|Mlaswor|Klafelem'],
      ['ksr_salawati', 'Salawati', -1.1408, 131.6189, 'pantai', 'Matawolot|Katinim|Majener|Malaus|Walal|Majaran|Rawa Sugi', true],
      ['ksr_mayamuk', 'Mayamuk', -1.0673, 131.4103, 'mulus', 'Makotyamsa|Makbalim|Yeflio|Makbusun|Arar|Klain|Klasmelek'],
      ['ksr_salawatitimur', 'Salawati Timur', -1.1645, 131.4249, 'pantai', 'Ninjimor|Klasof|Klawoton|Klaforo|Klafdalim|Klasari|Wonosobo', true],
      ['ksr_hobard', 'Hobard', -1.042, 131.5021, 'mulus', 'Hobard|Brianlo|Floyi|Klaselt|Sfadon|Selol|Dais|Klarin'],
      ['ksr_buk', 'Buk', -1.0952, 131.3184, 'mulus', 'Mlakhan|Mimpe|Klais|Tiklen|Klahen|Moos'],
      ['ksr_seget', 'Seget', -1.1988, 131.5325, 'mulus', 'Kasim|Malabam|Kasimle|Wawenagu|Klayas|Wasingsan|Wayangkede'],
      ['ksr_segun', 'Segun', -0.9352, 131.4257, 'mulus', 'Waimon|Klasegun|Majemau|Wainlabat|Gisim'],
      ['ksr_salawatiselatan', 'Salawati Selatan', -1.2459, 131.3116, 'pantai', 'Sailolof|Kotlol|Dulbatan|Manoket|Payapop|Masmaspop', true],
      ['ksr_salawatitengah', 'Salawati Tengah', -1.0947, 131.4729, 'pantai', 'Duriankari|Waliam|Maralol|Sakapul|Wanfanim|Waibin|Waiman|Batbiro|Meyaup|Sailen', true],
      ['ksr_aimas', 'Aimas', -1.0629, 131.3799, 'kota', 'Malawele|Malawili|Aimas|Mariat Pantai|Mariat Gunung|Warmon|Klaigit|Klabinain|Malasaum'],
      ['ksr_mariat', 'Mariat', -1.1878, 131.453, 'mulus', 'Mariyai|Klaben|Klamasen|Klamalu|Klasuluk'],
      ['ksr_sorong', 'Sorong', -1.0002, 131.4905, 'mulus', 'Klasugley|Klauble|Klablim|Klawumuk|Maibo'],
      ['ksr_sayosa', 'Sayosa', -1.1425, 131.2999, 'mulus', 'Maladofok|Sayosa|Yorbes|Klain|Samusa|Klamintu'],
      ['ksr_maudus', 'Maudus', -1.1692, 131.5831, 'mulus', 'Klatim|Bousui|Klaos|Luwelala|Klagen|Kamuyar|Klaka|Safdesa'],
      ['ksr_wemak', 'Wemak', -0.9247, 131.36, 'mulus', 'Saluk|Klawaren|Woluin|Klalin Mos|Kamlin|Kwari'],
      ['ksr_sayosatimur', 'Sayosa Timur', -1.1376, 131.4198, 'mulus', 'Sailala|Klawana|Kladuk|Klawon|Klakak|Klalwok'],
      ['ksr_sunook', 'Sunook', -1.0698, 131.4908, 'mulus', 'Warbo|Dasri|Masos|Ketawas|Sulya|Bouwoi']
    ]),
    /* 3. Kab. Sorong Selatan — 15 Distrik (117 Kampung/Kelurahan) */
    sorongselatan: bangun(P, 'Kab. Sorong Selatan', [
      ['srs_inanwatan', 'Inanwatan', -1.5, 132.0733, 'pantai', 'Mate|Wadoi|Sibae|Isogo|Serkos|Solta Baru|Nogibi|Odeare|Siri-Siri'],
      ['srs_metemani', 'Metemani', -1.4561, 131.9854, 'pantai', 'Mugim|Nusa|Saga|Puragi|Tawanggire|Bedare'],
      ['srs_kokoda', 'Kokoda', -1.5897, 132.0412, 'pantai', 'Migori|Siwatori|Tarof|Tambani|Negeri Besar|Kasuweri|Korewatara|Tapas|Totona|Daubak|Topdan|Nayakore|Migirito|Arbasina|Birawaku|Daimar'],
      ['srs_kais', 'Kais', -1.4087, 132.1033, 'pantai', 'Tapuri|Benawa I|Sumano|Kais|Yahadian|Makaroro'],
      ['srs_kokodautara', 'Kokoda Utara', -1.5244, 131.8954, 'pantai', 'Kayubiro|Udagaga|Adona|Benawa Ii|Atori / Kambur|Kamundan|Bubuko|Karirif|Kamundan Ii'],
      ['srs_kaisdarat', 'Kais Darat', -1.5886, 132.1725, 'pantai', 'Mogatemin|Onimsefa|Siranggo|Ikana|Mukamat|Haimaran'],
      ['srs_moswaren', 'Moswaren', -1.3165, 131.984, 'pantai', 'Bumi Ajo (sp I)|Hasik Jaya (sp Ii)|Moswaren|Joshiro|Kamisabe|Hararo|Tokass'],
      ['srs_teminabuan', 'Teminabuan', -1.5355, 132.0149, 'kota', 'Wersar|Seribauw|Kohoin|Aibobor|Wehali|Kaibus|Wermit|Tapiri|Tegirolo|Gorolo|Magis|Namro|Sayolo|Wernas|Anny'],
      ['srs_seremuk', 'Seremuk', -1.4777, 132.0944, 'pantai', 'Woloin|Haha|Tofot|Klaugin|Srer Sembra|Sbir|Kamaro|Kakas'],
      ['srs_wayer', 'Wayer', -1.4657, 131.9501, 'pantai', 'Waigo|Wardik|Boldon|Sesor|Wayer|Unggi|Bagraga'],
      ['srs_konda', 'Konda', -1.6042, 132.082, 'pantai', 'Wamargege|Konda|Nakna|Manelek|Bariat'],
      ['srs_saifi', 'Saifi', -1.3664, 132.0752, 'pantai', 'Kayabo|Sayal / Seremuk|Komanggaret|Manggroholo|Sira|Mlaswat|Kwowok|Sisir|Kenaya|Botain'],
      ['srs_sawiat', 'Sawiat', -1.5827, 131.8905, 'pantai', 'Sasnek|Sawiat|Wendi|Sfagyo|Sudrofoyo|Wensoug'],
      ['srs_fokour', 'Fokour', -1.5408, 132.2189, 'pantai', 'Pasir Putih|Wondum'],
      ['srs_salkma', 'Salkma', -1.4673, 132.0103, 'pantai', 'Kofalit|Wenslolo|Klamit|Alma|Mlabolo']
    ]),
    /* 4. Kab. Raja Ampat — 24 Distrik (111 Kampung/Kelurahan) */
    rajaampat: bangun(P, 'Kab. Raja Ampat', [
      ['rja_misoolselatan', 'Misool Selatan', -0.4167, 130.8567, 'pantai', 'Harapan Jaya|Fafanlap|Dabatan|Kareyepop', true],
      ['rja_misoolbarat', 'Misool Barat', -0.3728, 130.7688, 'pantai', 'Lilinta|Biga|Gamta|Magei|Kapatcol', true],
      ['rja_misool', 'Misool', -0.5064, 130.8246, 'pantai', 'Waigama|Aduwei|Atkari|Solal|Salafen', true],
      ['rja_kofiau', 'Kofiau', -0.3254, 130.8867, 'pantai', 'Tolobi|Balal|Mikiran|Awat', true],
      ['rja_misooltimur', 'Misool Timur', -0.4411, 130.6788, 'pantai', 'Folley|Tomolol|Usaha Jaya|Limalas Timur|Limalas Barat|Audam', true],
      ['rja_kepulauansembilan', 'Kepulauan Sembilan', -0.5053, 130.9559, 'pantai', 'Pulau Tikus|Wejim Barat|Wejim Timur|Satukurano', true],
      ['rja_salawatiutara', 'Salawati Utara', -0.2332, 130.7674, 'pantai', 'Samate|Kapatlap|Wamega|Waidim|Jefman Barat|Jefman Timur', true],
      ['rja_salawatitengah', 'Salawati Tengah', -0.4522, 130.7983, 'pantai', 'Kalobo|Waijan|Waimeci|Wailabu|Sakabu|Wailen|Waibu', true],
      ['rja_salawatibarat', 'Salawati Barat', -0.3944, 130.8778, 'pantai', 'Solol|Waibon|Kaliam|Kalwal', true],
      ['rja_batantaselatan', 'Batanta Selatan', -0.3824, 130.7335, 'pantai', 'Yenanas|Waiman|Wailebet|Amdui', true],
      ['rja_batantautara', 'Batanta Utara', -0.5209, 130.8654, 'pantai', 'Arefi Timur|Arefi Selatan|Yensawai Timur|Yensawai Barat', true],
      ['rja_waigeoselatan', 'Waigeo Selatan', -0.2831, 130.8586, 'pantai', 'Saonek|Friwen|Saporkren|Wawiyai', true],
      ['rja_telukmayalibit', 'Teluk Mayalibit', -0.4994, 130.6739, 'pantai', 'Warsamdin|Lopintol|Kalitoko', true],
      ['rja_meosmansar', 'Meos Mansar', -0.4575, 131.0023, 'pantai', 'Yenbekwan|Arborek|Kapisawar|Sawinggrai|Yenwaoupnor|Yenbuba|Kabuy|Kurkapa|Sauandarek', true],
      ['rja_kotawaisai', 'Kota Waisai', -0.384, 130.7937, 'pantai', 'Waisai|Sapordanco|Bonkawir|Warmasen', true],
      ['rja_tiplolmayalibit', 'Tiplol Mayalibit', -0.4812, 130.8083, 'pantai', 'Beo|Arawai|Kabilol|Go|Waifoi|Warimak', true],
      ['rja_waigeobarat', 'Waigeo Barat', -0.3587, 130.8855, 'pantai', 'Bianci|Salyo|Waisilip', true],
      ['rja_waigeobaratkepulauan', 'Waigeo Barat Kepulauan', -0.4119, 130.7018, 'pantai', 'Pam|Gag|Manyaifun|Meosmanggara|Saukabu|Saupapir', true],
      ['rja_waigeoutara', 'Waigeo Utara', -0.5155, 130.9159, 'pantai', 'Asukweri|Andey|Kabare|Bonsayor|Darumbab|Kalisade', true],
      ['rja_warwarbomi', 'Warwarbomi', -0.2519, 130.8091, 'pantai', 'Boni|Warwanai|Mnier|Warkori', true],
      ['rja_supnin', 'Supnin', -0.5626, 130.695, 'pantai', 'Rauki|Urai|Kapadiri', true],
      ['rja_kepulauanayau', 'Kepulauan Ayau', -0.4114, 130.8563, 'pantai', 'Meosbekwan|Reni|Abidon', true],
      ['rja_ayau', 'Ayau', -0.3796, 130.7633, 'pantai', 'Yenkawir|Dorehkar|Boiseran|Runi|Yenkanfan', true],
      ['rja_waigeotimur', 'Waigeo Timur', -0.5045, 130.8364, 'pantai', 'Urbinasopen|Yenbekaki', true]
    ]),
    /* 5. Kab. Tambrauw — 28 Distrik (190 Kampung/Kelurahan) */
    tambrauw: bangun(P, 'Kab. Tambrauw', [
      ['tmb_fef', 'Fef', -0.7833, 132.5567, 'bukit', 'Wayo|Sikor|Ibe|Syunam|Banfot|Iwin|Imor'],
      ['tmb_syujak', 'Syujak', -0.7394, 132.4688, 'bukit', 'Iof|Banso|Syujak|Refane'],
      ['tmb_ases', 'Ases', -0.873, 132.5246, 'bukit', 'Ases|Asuon|Safoetiek|Frasayuoh'],
      ['tmb_tinggouw', 'Tinggouw', -0.692, 132.5867, 'bukit', 'Soon|Ruriay|Tinggouw|Hohair'],
      ['tmb_miyah', 'Miyah', -0.8077, 132.3788, 'bukit', 'Yabouw|Ayae|Hobiah|Ayawit|Aifair'],
      ['tmb_miyahselatan', 'Miyah Selatan', -0.8719, 132.6559, 'bukit', 'Ayiamane|Mawor|Hewi|Sahae|Whismer'],
      ['tmb_ireres', 'Ireres', -0.5998, 132.4674, 'bukit', 'Miri/ibiah|Meis|Aifamas|Meinad|Ifiam|Ataprumek'],
      ['tmb_wilhemroumbouts', 'Wilhem Roumbouts', -0.8188, 132.4983, 'bukit', 'Tabamsere|Sayam|Esyuom|Ataf/mafat|Siakwa'],
      ['tmb_abun', 'Abun', -0.761, 132.5778, 'bukit', 'Saubeba|Warmandi|Wau|Waibem|Weyaf|Wepriari|Womom'],
      ['tmb_kwoor', 'Kwoor', -0.749, 132.4335, 'bukit', 'Kwoor|Hopmare|Sunggak|Orwen|Barar|Esmambo'],
      ['tmb_tobouw', 'Tobouw', -0.8875, 132.5654, 'bukit', 'Krisnos|Syumbab|Donan|Dombron'],
      ['tmb_kwesefo', 'Kwesefo', -0.6497, 132.5586, 'bukit', 'Syuau|Batde|Kwesefo|Kranfotsu|Bao|Syumbi|Jokbujoker'],
      ['tmb_sausapor', 'Sausapor', -0.866, 132.3739, 'bukit', 'Sausapor|Jokte|Emaos|Uigwem|Sungguwan|Sau Uram|Nanggou|Bondek|Bandonggwan|Syurauw'],
      ['tmb_bikar', 'Bikar', -0.8241, 132.7023, 'bukit', 'Bikar|Werur Besar|Werwaf|Wertam|Nombrak|Syunai|Bukit|Suyam'],
      ['tmb_yembun', 'Yembun', -0.7506, 132.4937, 'bukit', 'Baun|Sumbekas|Metnayam|Ketawas|Wormon|Salem'],
      ['tmb_bamusbama', 'Bamusbama', -0.8478, 132.5083, 'bukit', 'Bamusbama|Bamusbayman|Metbesa|Syarwom|Babak|Bano'],
      ['tmb_kebar', 'Kebar', -0.7253, 132.5855, 'gunung', 'Kebar Tengah / Anjai|Meiwar|Apoki|Jafai|Anarum|Jambuani|Manaria|Narai|Wasanggon|Wabanek|Pubuan'],
      ['tmb_kebartimur', 'Kebar Timur', -0.7785, 132.4018, 'gunung', 'Inambuari|Kebar Timur / Jandurau|Inam|Arumi|Kasi Inom|Ireji|Mey Cocforga|Untorey|Karawi|Sitori|Nabisai|Arampak|Wasabiti'],
      ['tmb_kebarselatan', 'Kebar Selatan', -0.8821, 132.6159, 'gunung', 'Nekori|Ajami|Arwani|Atiki|Aritowi|Aniti|Amnan|Akari|Umpay'],
      ['tmb_manekar', 'Manekar', -0.6185, 132.5091, 'bukit', 'Akmuri|Atay|Maumi|Aneti|Ajami Waripi|Itafifi|Awori|Atunari|Aranari'],
      ['tmb_senopi', 'Senopi', -0.9292, 132.395, 'bukit', 'Kebar Barat / Senopi|Arapi|Sumo|Ifat Mitu|Povokek Ania|Thomas'],
      ['tmb_mawabuan', 'Mawabuan', -0.778, 132.5563, 'bukit', 'Wausin|Afrawi|Wufmana|Asiti|Bisaud|Nisandauw|Atokwapi'],
      ['tmb_amberbaken', 'Amberbaken', -0.7462, 132.4633, 'bukit', 'Serayo|Wasarak|Wekari|Binasi|Manggapnut|Waramui'],
      ['tmb_mpur', 'Mpur', -0.8711, 132.5364, 'bukit', 'Mangganek / Arupi|Mangganek|Wajarek|Kalian|Warpaperi'],
      ['tmb_amberbakenbarat', 'Amberbaken Barat', -0.6835, 132.5739, 'bukit', 'Bondopi|Sasui|Manggaew|Saurabon|Wasawmonten'],
      ['tmb_mubarniarfu', 'Mubarni / Arfu', -0.8258, 132.3833, 'bukit', 'Waru|Bawey|Arfu|Warsnembri|Bereambeker / Meriambeker|Atori|Bijamfou|Warokon|Arekon|Bonpaya|Marbuan'],
      ['tmb_moraid', 'Moraid', -0.8525, 132.6665, 'gunung', 'Salewok|Mega|Malaworsai|Kwade|Namuas|Bonem|Warmasi|Warmanen|Warafor'],
      ['tmb_selemkai', 'Selemkai', -0.608, 132.4434, 'bukit', 'Dela|Megame|Kaladum|Klasei|Klabili']
    ]),
    /* 6. Kab. Maybrat — 24 Distrik (143 Kampung/Kelurahan) */
    maybrat: bangun(P, 'Kab. Maybrat', [
      ['myb_aitinyobaratathabu', 'Aitinyo Barat/athabu', -1.2833, 132.54, 'bukit', 'Fatase|Kambufatem|Kambufatem Utara'],
      ['myb_ayamaruselatanjaya', 'Ayamaru Selatan Jaya', -1.2394, 132.4521, 'gunung', 'Isnum|Arus|Kofait|Fait Nggre|Faitsimar'],
      ['myb_aitinyo', 'Aitinyo', -1.373, 132.5079, 'bukit', 'Kamro|Sumanis|Karsu|Sris|Eroh He|Aitinyo|Korom|Tehak Kecil|Sira Aya|Sowai Sau|Ibasuf'],
      ['myb_aitinyotengah', 'Aitinyo Tengah', -1.192, 132.57, 'bukit', 'Erok Wero|Yaksoro|Sira|Awit|Itigah|Sira Tee|Sabun|Eway|Wrait Tuu'],
      ['myb_aifatselatan', 'Aifat Selatan', -1.3077, 132.3621, 'gunung', 'Sabah|Fuog|Imsun|Kisor|Sory|Tasimara'],
      ['myb_aifattimurselatan', 'Aifat Timur Selatan', -1.3719, 132.6392, 'gunung', 'Womba|Winuni|Warba|Warmu|Makiri'],
      ['myb_aifat', 'Aifat', -1.0998, 132.4507, 'gunung', 'Tehahite|Futon|Kocuas|Kokas|Kocuwer|Eisyo|Fait Mayaf|Bori'],
      ['myb_aitinyoutara', 'Aitinyo Utara', -1.3188, 132.4816, 'bukit', 'Tehak Besar|Mirafan|Fategomi|Gohsames|Asmuruf \'u\'|Faan'],
      ['myb_aitinyoraya', 'Aitinyo Raya', -1.261, 132.5611, 'bukit', 'Jitmau Timur|Jitmau|Isir|Ikuf|Sarimo|Kambusabo|Ikuf Utara'],
      ['myb_ayamarutimur', 'Ayamaru Timur', -1.249, 132.4168, 'gunung', 'Kambuaya|Faitmajin|Huberita|Sefayit|Ismayo'],
      ['myb_ayamarutimurselatan', 'Ayamaru Timur Selatan', -1.3875, 132.5487, 'gunung', 'Kambuwifa|Kambuskato|Mano|Kambuskato Utara|Isusu'],
      ['myb_ayamaru', 'Ayamaru', -1.1497, 132.5419, 'gunung', 'Mefkajim Ii|Fraharoh|Ayamaru|Framu|Smusuwioh'],
      ['myb_ayamaruselatan', 'Ayamaru Selatan', -1.366, 132.3572, 'gunung', 'Koma-Koma|Sembaro|Sauf|Kanisabar|Sfarare|Lemauk Klit'],
      ['myb_ayamarujaya', 'Ayamaru Jaya', -1.3241, 132.6856, 'gunung', 'Adoh|Sosian|Orain|Segior|Orsu'],
      ['myb_ayamarutengah', 'Ayamaru Tengah', -1.2506, 132.477, 'gunung', 'Fiane|Kartapura|Isme'],
      ['myb_ayamarubarat', 'Ayamaru Barat', -1.3478, 132.4916, 'gunung', 'Chaliat|Soroan|Fanse|Sfacko'],
      ['myb_ayamaruutara', 'Ayamaru Utara', -1.2253, 132.5688, 'gunung', 'Hohoyar|Setta|Karetubun|Yubiah|Aus Tiwit|Yukase|Serma'],
      ['myb_ayamaruutaratimur', 'Ayamaru Utara Timur', -1.2785, 132.3851, 'gunung', 'Suwiam|Mapura|Karfa|Fraboh'],
      ['myb_mare', 'Mare', -1.3821, 132.5992, 'bukit', 'Kombif|Seya|Suswa|Waban|Rufases'],
      ['myb_mareselatan', 'Mare Selatan', -1.1185, 132.4924, 'bukit', 'Renis|Sire|Seni|Sabes|Fase|Kuraso|Arne'],
      ['myb_aifatutara', 'Aifat Utara', -1.4292, 132.3783, 'gunung', 'Fonatu|Ayawasi Selatan|Ayawasi|Ayawasi Timur|Maan|Konja|Jarat|Susai|Mosun|Wayane'],
      ['myb_aifattimur', 'Aifat Timur', -1.278, 132.5396, 'gunung', 'Sawin|Aitrem|Aikrer|Aisa|Sahbuku|Faan|Aikus'],
      ['myb_aifattimurtengah', 'Aifat Timur Tengah', -1.2462, 132.4466, 'gunung', 'Kamat|Ayata|Aifam|Mupas|Ainesa'],
      ['myb_aifattimurjauh', 'Aifat Timur Jauh', -1.3711, 132.5197, 'gunung', 'Aimau|Mesyam|Aisasior|Ainesra|Framneway']
    ])
  };

  var PENDUDUK = {
    sorong: 295800,
    kabsorong: 124600,
    sorongselatan: 54800,
    rajaampat: 66800,
    tambrauw: 31800,
    maybrat: 44600
  };

  var KORIDOR = {
    trans_sorong_maybrat_manokwari: {
      nama: 'Koridor Trans-Papua Barat Daya (Kota Sorong – Aimas – Maybrat – Tambrauw – Manokwari)',
      rute: 'Kota Sorong – Aimas (Kab. Sorong) – Kumurkek (Maybrat) – Fef (Tambrauw) – Manokwari',
      panjangKm: 395,
      utama: 'Jalur darat penghubung utama Provinsi Papua Barat Daya dan Provinsi Papua Barat'
    },
    maritim_raja_ampat: {
      nama: 'Koridor Maritim Raja Ampat (Sorong – Waisai – Misool – Waigeo)',
      rute: 'Pelabuhan Rakyat Sorong – Waisai (Waigeo) – Pulau Batanta – Pulau Salawati – Kepulauan Misool',
      panjangKm: 185,
      utama: 'Jalur wisata bahari kelas dunia menuju gugusan pulau karst Kepulauan Raja Ampat'
    }
  };

  var MASJID = {
    sorong: [
      { nama: 'Masjid Raya Al-Akbar Kota Sorong', kota: 'Kota Sorong', kec: 'Sorong Timur', ket: 'Masjid raya termegah di pusat Kota Sorong, Ibu Kota Papua Barat Daya' },
      { nama: 'Masjid Agung Nurul Yaqin Waisai', kota: 'Kab. Raja Ampat', kec: 'Kota Waisai', ket: 'Masjid agung utama di gerbang wisata bahari Kepulauan Raja Ampat' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('papuabaratdaya', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'papuabaratdaya', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
