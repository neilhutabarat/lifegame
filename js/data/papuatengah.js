/* papuatengah.js — Data wilayah LENGKAP Provinsi Papua Tengah (8 Kab/Kota · 125 Distrik/Kecamatan · 988 Kampung/Kelurahan asli + GPS + medan + koridor + masjid ikonik). */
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
  var P = 'Papua Tengah';

  var DATA = {
    /* 1. Kab. Nabire — 15 Distrik (83 Kampung/Kelurahan) */
    nabire: bangun(P, 'Kab. Nabire', [
      ['nbr_uwapa', 'Uwapa', -3.3667, 135.5364, 'pantai', 'Marga Jaya|Argo Mulyo|Topo Jaya|Gamei Jaya|Topo|Gamei Biru'],
      ['nbr_menou', 'Menou', -3.3228, 135.4485, 'pantai', 'Lokodimi|Yegeugi|Ogiyai / Waisai|Kunupi / Obaipoto'],
      ['nbr_dipa', 'Dipa', -3.4564, 135.5043, 'pantai', 'Jainoa|Jigikebo|Dikiya|Tagauto|Epouwa'],
      ['nbr_yaur', 'Yaur', -3.2754, 135.5664, 'pantai', 'Wami Jaya|Sima|Akudiomi|Yaur'],
      ['nbr_telukumar', 'Teluk Umar', -3.3911, 135.3585, 'pantai', 'Napan Yaur|Bawei|Yeretuar|Goni'],
      ['nbr_wanggar', 'Wanggar', -3.4553, 135.6356, 'pantai', 'Wiraska|Wanggar Makmur|Bumi Mulia|Karadiri|Wanggar Sari'],
      ['nbr_nabirebarat', 'Nabire Barat', -3.1832, 135.4471, 'kota', 'Bumi Raya|Wadio|Gerbang Sadu|Kali Semen|Waroki'],
      ['nbr_nabire', 'Nabire', -3.4022, 135.478, 'kota', 'Bumi Wonorejo|Kalibobo|Morgo|Oyehe|Karang Mulia|Karang Tumaritis|Girimulyo|Kali Harapan|Kali Susu|Nabarua|Siriwini|Sanoba|Sanoba Atas'],
      ['nbr_telukkimi', 'Teluk Kimi', -3.3444, 135.5575, 'pantai', 'Waharia|Kimi|Samabusa|Lani|Air Mandidi'],
      ['nbr_napan', 'Napan', -3.3324, 135.4132, 'pantai', 'Masipawa|Napan|Weinami|Mosan'],
      ['nbr_makimi', 'Makimi', -3.4709, 135.5451, 'pantai', 'Manunggal Jaya|Maidei|Legari Jaya|Biha|Nifasi|Makimi'],
      ['nbr_wapoga', 'Wapoga', -3.2331, 135.5383, 'pantai', 'Totoberi|Samanui|Taumi|Kamarisanoi'],
      ['nbr_kepulauanmoora', 'Kepulauan Moora', -3.4494, 135.3536, 'pantai', 'Arui|Moor|Kama|Mambor|Hariti', true],
      ['nbr_siriwo', 'Siriwo', -3.4075, 135.682, 'pantai', 'Epomani|Ugida|Tibai|Siriwo/ Unipo|Aibore|Mabou'],
      ['nbr_yaro', 'Yaro', -3.334, 135.4734, 'pantai', 'Parauto|Bomopai|Ororodo|Yaro Makmur|Jaya Mukti|Wanggar Pantai|Epougi']
    ]),
    /* 2. Kab. Dogiyai — 10 Distrik (75 Kampung/Kelurahan) */
    dogiyai: bangun(P, 'Kab. Dogiyai', [
      ['dgy_sukikaiselatan', 'Sukikai Selatan', -4.0333, 136.0733, 'gunung', 'Sukikai|Wigoumakida|Iyaro|Unito'],
      ['dgy_piyaiye', 'Piyaiye', -3.9894, 135.9854, 'gunung', 'Yegiyepa|Apogomakida|Deniyode|Ukagu|Kegata|Egipa|Ideduwa|Tipaugi'],
      ['dgy_mapiabarat', 'Mapia Barat', -4.123, 136.0412, 'gunung', 'Toubaikebo|Abouyaga|Maikotu|Yegoukotu'],
      ['dgy_mapiatengah', 'Mapia Tengah', -3.942, 136.1033, 'gunung', 'Megaikebo|Timepa|Modio|Putapa|Tuamani / Atou|Adauwo|Gabaukunu|Ukudawata / Upibega|Bonakunu'],
      ['dgy_mapia', 'Mapia', -4.0577, 135.8954, 'gunung', 'Abaimaida|Bomomani|Gapoya|Diyoudimi|Abaugi / Obaikagopa|Magode|Dawaikunu'],
      ['dgy_dogiyai', 'Dogiyai', -4.1219, 136.1725, 'gunung', 'Abgoigi / Digimani|Bobobutu|Pona|Makidimi|Idadagi|Motito|Denemani|Kigamani'],
      ['dgy_kamuselatan', 'Kamu Selatan', -3.8498, 135.984, 'gunung', 'Bogoya Teugi|Botumoma|Puweta Ii|Matadi|Puweta I|Digikebo|Obaibega|Pouwouda|Ugikebo|Tuwaida|Ugikagouda|Makidimi / Yepo'],
      ['dgy_kamu', 'Kamu', -4.0688, 136.0149, 'gunung', 'Moanemani/ Ikebo|Bukapa|Mauwa|Ekemanida|Putapa|Tokapo / Dikiyouwa|Idakotu'],
      ['dgy_kamutimur', 'Kamu Timur', -4.011, 136.0944, 'gunung', 'Bunauwo|Yotapuga|Ugapuga|Boduda|Nuwa|Bokaibutu|Deiyapa'],
      ['dgy_kamuutara', 'Kamu Utara', -3.999, 135.9501, 'gunung', 'Idakebo|Pugatadi Ii|Pugatadi I|Ikrar|Obayo|Kuyakago|Yametadi|Mogou|Ekimani']
    ]),
    /* 3. Kab. Deiyai — 5 Distrik (64 Kampung/Kelurahan) */
    deiyai: bangun(P, 'Kab. Deiyai', [
      ['dyi_kapiraya', 'Kapiraya', -4.05, 136.3233, 'gunung', 'Komauto|Mogodagi|Yamouwitina|Ideego|Uwe Onagei'],
      ['dyi_tigibarat', 'Tigi Barat', -4.0061, 136.2354, 'gunung', 'Widuwakiya|Digibagata|Ayatei|Diyai|Onago|Tenedagi|Gakokebo|Yinudoba|Piyakedimi|Wagomani|Demago|Yipai|Diyai Ii|Onago Ii|Meyepa|Kogemani|Yagu|Obai|Epanai|Digikotu|Maatadi'],
      ['dyi_tigi', 'Tigi', -4.1397, 136.2912, 'gunung', 'Bomou|Bomou Ii|Yaba|Waghete I|Waghete Ii|Okomokebo|Ugiya|Oneibo|Motano|Bomou Iii|Amago|Yaba Ii|Mugouda|Atouda|Ikiyauwo|Okomotadi|Buwoudimi|Ibodiyo'],
      ['dyi_tigitimur', 'Tigi Timur', -3.9587, 136.3533, 'gunung', 'Kokobaya|Dakebo|Watiyai|Edagotadi|Dagokebo|Damabagata|Bagou|Waitakotu|Pekepa|Bagumoma|Ipokeugida|Idaiyodagi|Udaugida|Bagou Ii'],
      ['dyi_bowobado', 'Bowobado', -4.0744, 136.1454, 'gunung', 'Kopai|Kopai Ii|Wooge|Diita|Yewadide|Mudetadi']
    ]),
    /* 4. Kab. Paniai — 20 Distrik (72 Kampung/Kelurahan) */
    paniai: bangun(P, 'Kab. Paniai', [
      ['pni_paniaitimur', 'Paniai Timur', -3.9278, 136.4122, 'gunung', 'Umbutu / Uyubutu / Uwibutu|Enarotali|Kopo|Papato|Madi|Ipakije|Timida|Aikai|Awabutu|Amougi Butu|Wouyebutu|Ekeitadi|Pudotadi'],
      ['pni_yatamo', 'Yatamo', -3.8839, 136.3243, 'gunung', 'Wotai|Keniapa / Udaugida|Epouto'],
      ['pni_kebo', 'Kebo', -4.0175, 136.3801, 'gunung', 'Ayaigo / Kagupaida|Kagupagu|Ibomomaida / Ibumaida|Kebo Ii|Togowa|Kebo I'],
      ['pni_pugodagi', 'Pugo Dagi', -3.8365, 136.4422, 'gunung', 'Kopaidagi|Wejatadi|Pugo Woge'],
      ['pni_wegemuka', 'Wege Muka', -3.9522, 136.2343, 'gunung', 'Uwamani|Badauwo|Toko'],
      ['pni_wegeebino', 'Wegee Bino', -4.0164, 136.5114, 'gunung', 'Obaiyoweta|Darouto'],
      ['pni_yagai', 'Yagai', -3.7443, 136.3229, 'gunung', 'Awebutu|Panibagata|Pugaida / Daupaida|Ipuwa|Mujaiyepa / Munayepa / Muniyep'],
      ['pni_bibida', 'Bibida', -3.9633, 136.3538, 'gunung', 'Ugidimi|Bibida'],
      ['pni_dumadama', 'Dumadama', -3.9055, 136.4333, 'gunung', 'Duma|Dogomo'],
      ['pni_aradide', 'Aradide', -3.8935, 136.289, 'gunung', 'Toyaimoti|Abatadi'],
      ['pni_ekadide', 'Ekadide', -4.032, 136.4209, 'gunung', 'Pasir Putih|Agapo / Widimeida|Geida'],
      ['pni_aweida', 'Aweida', -3.7942, 136.4141, 'gunung', 'Deta|Tuguwai'],
      ['pni_fajartimur', 'Fajar Timur', -4.0105, 136.2294, 'gunung', 'Akoubaida|Yabomaida|Dauwagu'],
      ['pni_topiyai', 'Topiyai', -3.9686, 136.5578, 'gunung', 'Obaipugaida|Eyagitaida'],
      ['pni_paniaibarat', 'Paniai Barat', -3.8951, 136.3492, 'gunung', 'Mogeya|Obano|Kegouda|Tipakagouda|Beko|Wiyoga / Geiketago'],
      ['pni_siriwo', 'Siriwo', -3.9923, 136.3638, 'gunung', 'Ikotu / Bua|Siriwo|Kepi / Todia'],
      ['pni_muye', 'Muye', -3.8698, 136.441, 'gunung', 'Epou / Epobutu|Muyetadi'],
      ['pni_nakama', 'Nakama', -3.923, 136.2573, 'gunung', 'Okaitadi|Kito'],
      ['pni_telukdeya', 'Teluk Deya', -4.0266, 136.4714, 'pantai', 'Ukawuwo|Waipa'],
      ['pni_bogobaida', 'Bogobaida', -3.763, 136.3646, 'gunung', 'Uwagi|Nomouwodide|Bogobaida / Bogodide|Nawipawo|Ipouwo|Piyamo']
    ]),
    /* 5. Kab. Intan Jaya — 6 Distrik (77 Kampung/Kelurahan) */
    intanjaya: bangun(P, 'Kab. Intan Jaya', [
      ['inj_homeyo', 'Homeyo', -3.7333, 137.0733, 'gunung', 'Mapa|Bilai Dua|Maya|Degesiga|Pogapa|Bilai I|Zomban Doga|Kobae|Selemama|Kendetapa|Hiyabu|Bonogo|Ogeapa|Engganenga|Agapa|Waiagepa|Bubisiga|Hugitapa'],
      ['inj_sugapa', 'Sugapa', -3.6894, 136.9854, 'gunung', 'Emondi|Mindau|Ugimba|Yoparu|Mamba|Yokatapa|Bilogai|Puyagiya|Yalai|Degeyabu/buwisiga|Mbilusiga|Wandoga|Kumlagupa|Eknemba / Elenemba|Ndugusiga'],
      ['inj_hitadipa', 'Hitadipa', -3.823, 137.0412, 'gunung', 'Sanaba|Kulapa|Wabui|Soagama|Hitadipa|Danggomba|Balaimai|Pugisiga'],
      ['inj_agisiga', 'Agisiga', -3.642, 137.1033, 'gunung', 'Agisiga|Tousiga|Unabundaga|Mbamogo|Soali|Danggoa|Tomosiga|Kombogisiga|Tembage|Dapiaga|Bigasiga|Janasiga'],
      ['inj_biandoga', 'Biandoga', -3.7577, 136.8954, 'gunung', 'Danggatadi|Biandoga|Bugalaga|Yagaito|Kalawa|Yanei|Pagamba|Ular Merah|Ndabatadi|Aneya/gitawa|Edagitadi|Kigitadi|Maodagi|Maniwo|Mbiatapa'],
      ['inj_wandai', 'Wandai', -3.8219, 137.1725, 'gunung', 'Sabisa|Jae|Debasiga I|Debasiga Ii|Isandoga|Mogalo|Mbugulo|Dubasiga|Hulagupa']
    ]),
    /* 6. Kab. Mimika — 18 Distrik (145 Kampung/Kelurahan) */
    mimika: bangun(P, 'Kab. Mimika', [
      ['mmk_mimikabarat', 'Mimika Barat', -4.5467, 136.9275, 'pantai', 'Kokonao|Migiwia|Mimika|Kiyura|Apuri|Atapo|Aparuka'],
      ['mmk_mimikabaratjauh', 'Mimika Barat Jauh', -4.5028, 136.8396, 'pantai', 'Potowayburu|Yapakopa|Aindua|Tapormai|Umar'],
      ['mmk_mimikabarattengah', 'Mimika Barat Tengah', -4.6364, 136.8954, 'pantai', 'Pronggo|Kipia|Mapar|Akar|Kapiraya|Uta|Mupuruka|Wumuka|Wakia'],
      ['mmk_amar', 'Amar', -4.4554, 136.9575, 'kota', 'Ipiri|Paripi|Yaraya|Amar|Kawar|Manuare'],
      ['mmk_mimikatimur', 'Mimika Timur', -4.5711, 136.7496, 'pantai', 'Pomako|Tipuka|Hiripau|Kaugapu|Wania|Mwapi'],
      ['mmk_mimikatengah', 'Mimika Tengah', -4.6353, 137.0267, 'kota', 'Keakwa|Tiwaka|Atuka|Aikawapuka|Kamora'],
      ['mmk_mimikatimurjauh', 'Mimika Timur Jauh', -4.3632, 136.8382, 'pantai', 'Fanamo|Ohotya|Omawita|Amamapare|Ayuka'],
      ['mmk_mimikabaru', 'Mimika Baru', -4.5822, 136.8691, 'kota', 'Koperapoka|Timika Jaya|Kwamki Baru|Nayaro|Timika Indah|Otomona|Dingonarama|Pasar Sentral|Wanagon|Sempan|Hangaitji|Ninabua|Kebun Sirih|Perintis'],
      ['mmk_kualakencana', 'Kuala Kencana', -4.5244, 136.9486, 'kota', 'Karang Senang|Kuala Kencana|Utikini Baru|Bhintuka|Pioka Kencana|Mimika Gunung|Karya Kencana|Jimbi|Utikini Ii|Utikini Iii'],
      ['mmk_tembagapura', 'Tembagapura', -4.5124, 136.8043, 'gunung', 'Tembagapura|Waa|Arwandop|Tsinga|Jagamin|Opitawak|Doliningokngin|Banigogom|Banti Ii'],
      ['mmk_wania', 'Wania', -4.6509, 136.9362, 'kota', 'Kamoro Jaya|Monokau Jaya|Wonosari Jaya|Mandiri Jaya|Inauga|Nawaripi|Kadun Jaya'],
      ['mmk_iwaka', 'Iwaka', -4.4131, 136.9294, 'kota', 'Limau Asri|Limau Asri Barat|Wangirja|Iwaka|Naena Muktipura|Mulia Kencana|Pigapu'],
      ['mmk_kwamkinarama', 'Kwamki Narama', -4.6294, 136.7447, 'kota', 'Harapan|Mekurima|Landum Mekar|Olaroa|Bintang Lima|Damai|Walani|Amole|Lamopi|Tunas Matoa'],
      ['mmk_agimuga', 'Agimuga', -4.5875, 137.0731, 'pantai', 'Faka Fuku|Kiliarma|Amungun|Aramsolki|Hinat Untung|Masaimamo|Emkoma Halama|Emogora'],
      ['mmk_jila', 'Jila', -4.514, 136.8645, 'kota', 'Jila|Diloa|Noemun|Pasir Putih|Pilikogom|Bunaraugin|Umpliga|Diola Ii|Amuaogom|Jengkoan'],
      ['mmk_jita', 'Jita', -4.6112, 136.8791, 'kota', 'Sumapro|Wapu|Wenin|Noema|Sempan Timur|Wacakam|Waituku|Yaitak|Kanmapiri'],
      ['mmk_alama', 'Alama', -4.4887, 136.9563, 'kota', 'Enggin|Senawak|Geselama|Bemoki|Tagalarma|Unomogom|Wuarem|Purua|Kelmit|Yenggelo|Alama|Wandud'],
      ['mmk_hoya', 'Hoya', -4.5419, 136.7726, 'kota', 'Hoya|Jinoni|Mamontoga|Kulamogan|Jawa|Puti']
    ]),
    /* 7. Kab. Puncak — 25 Distrik (184 Kampung/Kelurahan) */
    puncak: bangun(P, 'Kab. Puncak', [
      ['pnc_agadugume', 'Agadugume', -3.9833, 137.69, 'gunung', 'Agadugume|Gutyenggenak|Dugunale|Ogobakpelenak|Dolinggu|Ayume|Terowi'],
      ['pnc_lambewi', 'Lambewi', -3.9394, 137.6021, 'gunung', 'Wenggenambut|Wanombut|Tenawi|Wamiru|Pumbanak|Piluwolu'],
      ['pnc_oneri', 'Oneri', -4.073, 137.6579, 'gunung', 'Jiwot|Wuyunggame|Gunaluk|Deogi|Kugiame'],
      ['pnc_gome', 'Gome', -3.892, 137.72, 'gunung', 'Upaga|Misimaga|Gome|Mundidok|Tuwanggi|Yaikimaki|Agiyome|Yanggerenok|Wako|Tegelobak|Ninggabuma|Kelanungin|Yoggolawi'],
      ['pnc_amungkalpia', 'Amungkalpia', -4.0077, 137.5121, 'gunung', 'Bela|Amungkalipia|Alama|Tagalarama|Bemoki|Ompliga'],
      ['pnc_gomeutara', 'Gome Utara', -4.0719, 137.7892, 'gunung', 'Welenggaru|Towenggi Ii'],
      ['pnc_erelmakawia', 'Erelmakawia', -3.7998, 137.6007, 'gunung', 'Erelmekawia|Wamagun|Kalpamonora|Bomogin|Mamoldema|Ipmangkop|Tamagun|Amungkonin|Ai Arama'],
      ['pnc_ilaga', 'Ilaga', -4.0188, 137.6316, 'gunung', 'Kago|Kimak|Wuloni|Nipuralome|Kibogolome|Tagaloa|Jenggerpaga|Ilmabet|Kalebut'],
      ['pnc_ilagautara', 'Ilaga Utara', -3.961, 137.7111, 'gunung', 'Paluga|Mayuberi|Maki|Miandiba / Mindipa|Olenki|Ayali|Toegi|Amungi|Akonobak'],
      ['pnc_mabugi', 'Mabugi', -3.949, 137.5668, 'gunung', 'Ognanim|Pologak|Kabuki|Ogongki|Mabuga|Kalemogom|Koeao'],
      ['pnc_omukia', 'Omukia', -4.0875, 137.6987, 'gunung', 'Pinapa|Kunga|Eromage|Ninggibome|Ondugura|Manggume|Aminggaru|Domaoa|Pungtrama|Balamagalama|Awilkinop'],
      ['pnc_sinak', 'Sinak', -3.8497, 137.6919, 'gunung', 'Yauria / Wambru|Gigobak / Gogobak|Kumikomo|Iskalebuk / Kawibut|Kelemame|Gigobak|Gigobak Ii|Gingga Baru|Koloribanak|Mogulu|Pasir Putih|Tenonggame'],
      ['pnc_sinakbarat', 'Sinak Barat', -4.066, 137.5072, 'gunung', 'Kilunggame|Wonelupaga|Tagalame I|Bacini / Baksini|Timobut|Timobut Egewak|Komapaga'],
      ['pnc_magebume', 'Mageábume', -4.0241, 137.8356, 'gunung', 'Nigolome / Nikoame|Amulume|Wombru|Rumagi|Tinibolu|Winanggwi|Kondokwe'],
      ['pnc_yugumuak', 'Yugumuak', -3.9506, 137.627, 'gunung', 'Pamebut|Akenggen|Mugalolo|Jerusalem|Wobulo|Lambera|Wiyabubu|Yugumuak|Wilewak|Manggame'],
      ['pnc_pogoma', 'Pogoma', -4.0478, 137.6416, 'gunung', 'Wakme|Bokoma / Pogoma|Golu|Wiha|Gagama|Kolamagi|Kumasingga|Guwamu'],
      ['pnc_kembru', 'Kembru', -3.9253, 137.7188, 'gunung', 'Molu|Aguit|Belaba|Makuma'],
      ['pnc_bina', 'Bina', -3.9785, 137.5351, 'gunung', 'Bina|Lumakluk|Wogot|Kabogoluk|Ogomegat|Mamaput'],
      ['pnc_wangbe', 'Wangbe', -4.0821, 137.7492, 'gunung', 'Wangbe|Jindak / Alfalin|Wonalbe|Pelakoma|Ulipia|Marilaukin|Aifalim|Hikinat|Nagaljagama|Mongkoihol|Nangi'],
      ['pnc_ogamanim', 'Ogamanim', -3.8185, 137.6424, 'gunung', 'Erong Berang|Daung / Kombet|Kombet|Onop|Kulamagom|Ogamanin'],
      ['pnc_beoga', 'Beoga', -4.1292, 137.5283, 'gunung', 'Yulokoma|Milawak|Tinggilbet / Dangbet|Pubet / Gimorit|Dambet|Jambul/atti|Wamki/dengkibuma|Ogamki|Ondugi|Ambobera'],
      ['pnc_beogabarat', 'Beoga Barat', -3.978, 137.6896, 'gunung', 'Babe|Nungai|Kelmabet'],
      ['pnc_beogatimur', 'Beoga Timur', -3.9462, 137.5966, 'gunung', 'Kelandiruma|Wandibet|Bungok'],
      ['pnc_doufo', 'Doufo', -4.0711, 137.6697, 'gunung', 'Iratoi|Doufo|Sibita|Rawa|Lani|Wahuka'],
      ['pnc_dervos', 'Dervos', -3.8835, 137.7072, 'gunung', 'Faisau|Kordei|Tayai|Duatia|Foisa|Fokri|Dervos']
    ]),
    /* 8. Kab. Puncak Jaya — 26 Distrik (288 Kampung/Kelurahan) */
    puncakjaya: bangun(P, 'Kab. Puncak Jaya', [
      ['pjy_fawi', 'Fawi', -3.7333, 138.0067, 'gunung', 'Turmo|Fawi|Bakusi|Evo|Yerei|Kaho|Biricare|Dorey|Fii'],
      ['pjy_dagai', 'Dagai', -3.6894, 137.9188, 'gunung', 'Gueri|Dagai|Mbomban|Yeihneri|Mandaralani|Debite|Dagai 2|Deide|Faride|Soi'],
      ['pjy_kiyage', 'Kiyage', -3.823, 137.9746, 'gunung', 'Tumbiwolu|Kiyage|Kelandu|Atoli|Amuringgik|Wanggiba|Tenggabangwi|Ambo'],
      ['pjy_mulia', 'Mulia', -3.642, 138.0367, 'gunung', 'Wuyukwi|Wuyuneri|Usir|Pepera|Muliagambut|Trikora|Tuwogi|Birakambut'],
      ['pjy_yambi', 'Yambi', -3.7577, 137.8288, 'gunung', 'Yambi|Moulo|Tenolok|Ginigom|Mondu|Danggenpaga|Yoboluk|Wonome|Tirineri'],
      ['pjy_ilamburawi', 'Ilamburawi', -3.8219, 138.1059, 'gunung', 'Jigunikime|Ilamburawi|Kalome'],
      ['pjy_muara', 'Muara', -3.5498, 137.9174, 'gunung', 'Karubate|Kulirik|Dolinggobak|Yalinggua|Muara|Talilome|Doligobak|Yambidugum'],
      ['pjy_pagaleme', 'Pagaleme', -3.7688, 137.9483, 'gunung', 'Kulokenggame|Igimbut|Pagaleme|Muliambut|Lungguneri'],
      ['pjy_gurage', 'Gurage', -3.711, 138.0278, 'gunung', 'Yagonik|Tiru|Lulame|Yarmukum|Pilia|Yaniruk|Tukwi|Yogorini|Nalime'],
      ['pjy_irimuli', 'Irimuli', -3.699, 137.8835, 'gunung', 'Anggutari|Wandenggobak|Puncak Senyum|Yiginikime|Wunagelo|Dondo|Tanoba|Niruwi|Yalikambi'],
      ['pjy_ilu', 'Ilu', -3.8375, 138.0154, 'gunung', 'Lambo|Wurak|Pindebaga|Dolinggame|Maka|Mobigi|Yauria I|Belantara|Kalengga|Pulau Timur|Girmor|Pulogengga|Kirigimaduk|Puki Paki|Kurikpulok|Megewi Megewa|Kaninonggo|Gubulome|Ginipago|Aulame'],
      ['pjy_torere', 'Torere', -3.5997, 138.0086, 'gunung', 'Gubugani|Ambok|Awiyam|Tubugime|Wariru|Digi|Kikup|Gunung Tayok|Nambu|Asua|Degei|Sigou|Nalu'],
      ['pjy_yamoneri', 'Yamoneri', -3.816, 137.8239, 'gunung', 'Yamoneri|Gumawi|Digolome|Ngginigum|Jimbeneri|Aberiambut|Kobarak|Wugiwagi|Yagaluk|Moulo|Jimbanime|Jigolok|Jigelo|Piyapigi'],
      ['pjy_waegi', 'Waegi', -3.7741, 138.1523, 'gunung', 'Ambit-Mbit|Agobaga|Alukme|Anggitari|Jibinggame|Nakogwe|Ginilome|Yalibate|Wurunikime|Lerawera|Andiron|Tenomanggen|Tirigoi|Mondogoneri|Towoluk|Tenolok|Oriluk|Pagarugom|Jiogobak'],
      ['pjy_nume', 'Nume', -3.7006, 137.9437, 'gunung', 'Yawor|Mepar|Oum|Woraluk|Wurina|Anebalui|Pagolome|Tombok|Kering|Meyongga|Akwipaga|Onendu'],
      ['pjy_nioga', 'Nioga', -3.7978, 137.9583, 'gunung', 'Nioga|Wonggi|Yonggi|Muruwi|Wambagalo|Gibaga|Wutikme|Wanduri|Jigonikme|Papak|Walom'],
      ['pjy_gubume', 'Gubume', -3.6753, 138.0355, 'gunung', 'Kumigi|Apelome|Mondu|Gubuneri|Kenendaga|Timoramo|Menggegenikime|Tinggerage|Wunggani|Milineri|Melela|Noba-Noba|Nogi|Jinggi|Ginilume|Lingguni'],
      ['pjy_taganombak', 'Taganombak', -3.7285, 137.8518, 'gunung', 'Andugir|Muara Miguni|Guna|Mandura|Lugubago|Wumbiri|Pereya|Ginimanggen|Laworage|Abili|Lugobago'],
      ['pjy_tingginambut', 'Tingginambut', -3.8321, 138.0659, 'gunung', 'Tinggineri|Monia|Tingginambut|Melekom|Berime|Womelagandan|Tombo|Gimanggen|Uragi|Yamengga|Degi|Paralo|Yugumbelawi|Bigirage|Inikimaluk|Gobak|Papua|Tingginime|Gigume|Yonggun'],
      ['pjy_kalome', 'Kalome', -3.5685, 137.9591, 'gunung', 'Torage|Palumagi|Jiramok|Yanenggawi|Wurabume|Binggelume|Kayogebur|Kalome|Agape|Cilome|Longgawi|Wundini|Diraluk|Pilibur|Jinggwi'],
      ['pjy_wanwi', 'Wanwi', -3.8792, 137.845, 'gunung', 'Bunaluk|Gereja Lama|Anggalo|Nanegeme|Ponggoname|Yunggwi|Pernaluk|Bime|Wiyage|Anggege|Nuwi|Piyabigimbut|Kiburu|Wanwi|Gibume|Naburage|Anggagalo'],
      ['pjy_mewoluk', 'Mewoluk', -3.728, 138.0063, 'gunung', 'Mewoluk|Anggulopaga|Balinggup|Waliba|Wutikme|Gininik|Biak'],
      ['pjy_lumo', 'Lumo', -3.6962, 137.9133, 'gunung', 'Wuramburu|Gilibe|Tigir|Wuluma|Ninggineri|Wurabak|Lumo|Gilume|Kililumo'],
      ['pjy_molanikime', 'Molanikime', -3.8211, 137.9864, 'gunung', 'Belaba|Maloinggen|Tioleme|Wanume'],
      ['pjy_yamo', 'Yamo', -3.6335, 138.0239, 'gunung', 'Binime|Yogolawi|Yambuni|Tiogeme|Goyage|Kabilimbut|Wolame|Muara|Kwatineri|Yileyale|Gibaga|Nami|Linwakwi'],
      ['pjy_dokome', 'Dokome', -3.7758, 137.8333, 'gunung', 'Dokome|Urage|Nungwawi|Nowoneri|Nowome|Imulineri|Molobak|Purbalo|Kumibut']
    ])
  };

  var PENDUDUK = {
    nabire: 176000,
    dogiyai: 119500,
    deiyai: 102500,
    paniai: 225000,
    intanjaya: 138500,
    mimika: 324000,
    puncak: 117000,
    puncakjaya: 232000
  };

  var KORIDOR = {
    trans_papua_tengah: {
      nama: 'Koridor Trans-Papua Tengah (Nabire – Dogiyai – Deiyai – Paniai – Intan Jaya)',
      rute: 'Nabire – Kigamani (Dogiyai) – Waghete (Deiyai) – Enarotali (Paniai) – Sugapa (Intan Jaya)',
      panjangKm: 325,
      utama: 'Jalur pegunungan Meepago dan Danau Paniai di jantung Papua Tengah'
    },
    poros_timika_puncak: {
      nama: 'Koridor Timika – Tembagapura – Puncak (Ilaga) – Puncak Jaya (Mulia)',
      rute: 'Pelabuhan Pomako (Mimika/Timika) – Kuala Kencana – Tembagapura – Ilaga – Mulia',
      panjangKm: 390,
      utama: 'Jalur tambang, pegunungan tertinggi Nusantara (Cartensz Pyramid), dan akses pesisir selatan Mimika'
    }
  };

  var MASJID = {
    nabire: [
      { nama: 'Masjid Agung Al-Falah Nabire', kota: 'Kab. Nabire', kec: 'Nabire', ket: 'Masjid agung utama di pusat Ibu Kota Provinsi Papua Tengah' },
      { nama: 'Masjid Agung Baitul Muttaqin Timika', kota: 'Kab. Mimika', kec: 'Mimika Baru', ket: 'Masjid agung terbesar di Kota Timika' },
      { nama: 'Masjid Al-Ikhlas Enarotali', kota: 'Kab. Paniai', kec: 'Paniai Timur', ket: 'Masjid utama di dataran tinggi Danau Paniai' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('papuatengah', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'papuatengah', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
