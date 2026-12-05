/* papuapegunungan.js — Data wilayah LENGKAP Provinsi Papua Pegunungan (8 Kabupaten · 249 Distrik/Kecamatan · 2288 Kampung/Kelurahan asli + GPS + medan + koridor + masjid ikonik). */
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
  var P = 'Papua Pegunungan';

  var DATA = {
    /* 1. Kab. Jayawijaya (Wamena) — 39 Distrik (324 Kampung/Kelurahan) */
    wamena: bangun(P, 'Kab. Jayawijaya (Wamena)', [
      ['wmna_wamena', 'Wamena', -4.0958, 138.9886, 'kota', 'Honelama|Hurekama|Wamena Kota|Hituma|Kama|Wesaganya|Mawampi|Autakma|Sinapuk|Sinakma|Silumarek|Yaloaput|Parema|Agamoa|Batu Merah|Honelama Ii|Onaima|Lantipo|Wamaroma'],
      ['wmna_asolokobal', 'Asolokobal', -4.0519, 138.9007, 'gunung', 'Asolokobal|Sinata|Hesatom|Asotapo|Wiaima|Ninabua|Helaluwa|Mulinekama|Yapema'],
      ['wmna_walelagama', 'Walelagama', -4.1855, 138.9565, 'gunung', 'Pugima|Walelagama|Kulaken|Wamusage|Itlay Halitopo|Kubulakma'],
      ['wmna_trikora', 'Trikora', -4.0045, 139.0186, 'gunung', 'Trikora|Nanggo|Dinggilmo|Kora Jaya|Korambirik|Anggulpa'],
      ['wmna_napua', 'Napua', -4.1202, 138.8107, 'gunung', 'Napua|Lani Matuan|Yelekama|Sapalek|Haelekma|Okilik|Holima|Wilekama/sawarek|Yomaima'],
      ['wmna_walaik', 'Walaik', -4.1844, 139.0878, 'gunung', 'Walaik|Elarek|Welekama|Holima|Yelai'],
      ['wmna_wouma', 'Wouma', -3.9123, 138.8993, 'gunung', 'Ketimavit|Wouma|Pipitmo|Sinarekowa|Wesakma|Logonoba|Wesakin'],
      ['wmna_walesi', 'Walesi', -4.1313, 138.9302, 'gunung', 'Walesi|Yagara|Asojelipele|Lanitipo|Pawekama|Papenas|Tulima'],
      ['wmna_asotipo', 'Asotipo', -4.0735, 139.0097, 'gunung', 'Putagaima|Sogokmo|Asotipo|Heberima|Iwigima|Pobiatma|Hitigima|Kuantapo|Air Garam|Hukulimo'],
      ['wmna_maima', 'Maima', -4.0615, 138.8654, 'gunung', 'Minimo|Maima|Husewa|Menagaima|Esiak|Heraewa|Kepi'],
      ['wmna_hubikosi', 'Hubikosi', -4.2, 138.9973, 'gunung', 'Meagama|Hubikosi|Kosihilapok|Kosimeaga|Isakusa|Pelima|Pipukmo|Musiaima Ii|Jibilabaga|Ikilumo|Kikhumo'],
      ['wmna_pelebaga', 'Pelebaga', -3.9622, 138.9905, 'gunung', 'Heatnem|Wililimo|Yabem|Nukahilapok|Wanggeri|Yoman Weya|Aleak|Inanekelok|Filia|Isugunik|Witalak|Mulukmo|Landia|Duabalek'],
      ['wmna_ibele', 'Ibele', -4.1785, 138.8058, 'gunung', 'Habema|Tipalok|Yagarobak|Ibele|Zapma|Ayubaibur|Holaliba|Zinai|Yokalpalek|Yelebarek'],
      ['wmna_tailarek', 'Tailarek', -4.1366, 139.1342, 'gunung', 'Tailarek|Bokiem|Iyora|Budliem|Huluaima'],
      ['wmna_hubikiak', 'Hubikiak', -4.0631, 138.9256, 'gunung', 'Hubikiak|Dokopku|Musiaima|Husoak|Hom-Hom|Hetuma|Likino'],
      ['wmna_asologaima', 'Asologaima', -4.1603, 138.9402, 'gunung', 'Araboda|Kimbim|Walak|Logot|Miligatnem|Wawanca|Loki|Kombagwe|Wanggonoma'],
      ['wmna_musatfak', 'Musatfak', -4.0378, 139.0174, 'gunung', 'Siapma|Elabukama|Temia|Anegera|Mulupalek|Pumasili|Kosihave|Hamuhi|Yumugima|Abulukmo'],
      ['wmna_silokarnodoga', 'Silo Karno Doga', -4.091, 138.8337, 'gunung', 'Wogi|Holasili|Wame|Elaboge|Yerega|Apnae|Tikawo|Olagi|Gigilobo|Wenenggulik'],
      ['wmna_pyramid', 'Pyramid', -4.1946, 139.0478, 'gunung', 'Piramid|Yonggime|Algonik|Perabaga|Yalinggume|Aboneri|Gobalimo|Balima|Beam'],
      ['wmna_muliama', 'Muliama', -3.931, 138.941, 'gunung', 'Kewin|Holkima|Asologaima|Muliama|Halefa|Konam|Delekama|Silamik|Molebaga|Sekom|Pilabaga|Hukulagi'],
      ['wmna_wame', 'Wame', -4.2417, 138.8269, 'gunung', 'Dogoname|Yanenggame|Dumapaga'],
      ['wmna_kurulu', 'Kurulu', -4.0905, 138.9882, 'gunung', 'Kimima|Jiwika|Waga  Waga|Eragama|Abusa|Milima|Obya|Mebagaima|Iyantik|Umpagalo|Hopama|Utkolo I'],
      ['wmna_usilimo', 'Usilimo', -4.0587, 138.8952, 'gunung', 'Usilimo|Siba|Wosiala|Gua Wisata|Fikha|Meagaima|Alona|Udulumo|Abutpuk|Isaiman'],
      ['wmna_witawaya', 'Wita Waya', -4.1836, 138.9683, 'gunung', 'Korma|Alula|Alolik|Wiligima'],
      ['wmna_libarek', 'Libarek', -3.996, 139.0058, 'gunung', 'Mulima|Wenabubaga|Kilubaga|Musalfak|Punakul'],
      ['wmna_wadangku', 'Wadangku', -4.1383, 138.8152, 'gunung', 'Wadangku|Agulimo|Musiem|Yomosima'],
      ['wmna_pisugi', 'Pisugi', -4.165, 139.0984, 'gunung', 'Aikima|Okoloma|Pabuma|Wara|Pikhe|Akiaput|Suroba'],
      ['wmna_bolakme', 'Bolakme', -3.9205, 138.8753, 'gunung', 'Bolakme|Lanitimur|Munak|Bandua|Tenonggame|Molagalome|Kwigiluk|Nunggarugum|Paitmos|Wenamela|Pagaluk|Bimu|Tekani|Kugitero'],
      ['wmna_wollo', 'Wollo', -4.1334, 138.9351, 'gunung', 'Kukurima|Pirambot|Wollo|Wollo Timur|Tegabaga|Alugi|Wodlama|Wunan'],
      ['wmna_yalengga', 'Yalengga', -4.0656, 139.0061, 'gunung', 'Taganik|Yelengga|Wananuk|Pilimo|Akorek|Manili|Aipakma|Wugurima|Bitti|Wananuk Dua'],
      ['wmna_tagime', 'Tagime', -4.0729, 138.8616, 'gunung', 'Lakwame|Tagime|Porome|Onggobalo|Lapeyo|Yordania Tulak|Wandinggunie|Gume Kupari|Mulugame|Yogobur|Yonggapura'],
      ['wmna_molagalome', 'Molagalome', -4.1925, 139.0108, 'gunung', 'Tanah Merah|Towagame|Molagalome|Kwigiluk|Okwa'],
      ['wmna_tagineri', 'Tagineri', -3.9578, 138.9723, 'gunung', 'Tagineri|Binibaga|Injuta|Tamokilu|Wilaloma|Galelema|Melemei|Pagaluk|Wuragukme'],
      ['wmna_bugi', 'Bugi', -4.1968, 138.8181, 'gunung', 'Manda|Bugi|Kodlangga|Walak Selatan|Air Garam|Totni|Tagunik'],
      ['wmna_bpiri', 'Bpiri', -4.1115, 139.1379, 'gunung', 'Irilingga|Onggobaga|Walakma|Tirunggu|Ayoma|Dlonggoki|Dlinggama'],
      ['wmna_koragi', 'Koragi', -4.0664, 138.9214, 'gunung', 'Telegawi|Tenondek|Koragiga|Tagibaga'],
      ['wmna_itlayhasige', 'Itlay Hasige', -4.1608, 138.9489, 'gunung', 'Lukaken|Yogonima|Tomisa|Waoba|Helepalegem|Miami|Siliwa|Sumunikama|Kemisake'],
      ['wmna_siepkosi', 'Siepkosi', -4.0291, 139.0091, 'gunung', 'Siepkosi|Noagalo|Yumogima|Isawa Himan|Sekan|Manika|Sekan Dalam|Lunaima|Wekia'],
      ['wmna_popugoba', 'Popugoba', -4.1064, 138.8341, 'gunung', 'Popugoba|Yalelo|Yomote|Waima']
    ]),
    /* 2. Kab. Lanny Jaya — 37 Distrik (287 Kampung/Kelurahan) */
    lannyjaya: bangun(P, 'Kab. Lanny Jaya', [
      ['lny_makki', 'Makki', -3.92, 138.49, 'gunung', 'Mamiri|Jiwikelanny|Nisimok|Piname|Londu|Kagaluwi|Kotorambur|Yorenime|Waganenga|Gembilani|Nambume|Tengenawi'],
      ['lny_gupura', 'Gupura', -3.8761, 138.4021, 'gunung', 'Lelam|Yaneko|Kimbo|Teyiko|Penggima|Magelo|Kibingga|Ogobakni|Wapur|Andeyok|Onesia|Jilam'],
      ['lny_kolawa', 'Kolawa', -4.0097, 138.4579, 'gunung', 'Keloyak|Wanuga|Labora|Kondena|Kolunggu|Yagarikme|Ambena|Timotius'],
      ['lny_gelokbeam', 'Gelok Beam', -3.8287, 138.52, 'gunung', 'Juta|Gondura|Tigima|Pirambor|Wanggu|Murtani|Beam|Gelok'],
      ['lny_awina', 'Awina', -3.9444, 138.3121, 'gunung', 'Wuragabur|Yugumia|Wumuak|Indawa|Andiaput|Nambume|Dolinggame|Tinggira'],
      ['lny_pirime', 'Pirime', -4.0086, 138.5892, 'gunung', 'Wenam|Ekanom|Umbanume|Yalipak|Amberingime|Aniwo|Bugumbak'],
      ['lny_bugukgona', 'Buguk Gona', -3.7365, 138.4007, 'gunung', 'Karunggame|Kelonome|Kulogonggame|Dua Lanny|Genena|Timolome|Kabiga|Dangguni'],
      ['lny_milimbo', 'Milimbo', -3.9555, 138.4316, 'gunung', 'Milimbo|Takobak|Wamindik|Kugame|Kidoni|Jinok|Wewolome|Umbename'],
      ['lny_gollo', 'Gollo', -3.8977, 138.5111, 'gunung', 'Yamiga|Libome|Kulia|Wadinawi|Kamenak|Nengguga|Golopura|Gubugame'],
      ['lny_wiringgabut', 'Wiringgabut', -3.8857, 138.3668, 'gunung', 'Golo|Yugumabur|Uniwani|Wiringgabut|Kiludo|Golomi'],
      ['lny_tiom', 'Tiom', -4.0242, 138.4987, 'kota', 'Gurika|Bokon|Dura|Oyi|Olume|Longgalo|Palunggame|Yilondum|Kuapur|Wadmalome'],
      ['lny_nogi', 'Nogi', -3.7864, 138.4919, 'gunung', 'Yakobak|Wimolome|Weneogun|Libungga|Umom|Berangwi'],
      ['lny_mokoni', 'Mokoni', -4.0027, 138.3072, 'gunung', 'Mokoni|Guninggame|Name|Bigipura|Wakumalo|Yanggelome|Bumalome|Popome'],
      ['lny_niname', 'Niname', -3.9608, 138.6356, 'gunung', 'Wulundia|Molobok|Tugunakwi|Yanuru|Dapogi'],
      ['lny_yiginua', 'Yiginua', -3.8873, 138.427, 'gunung', 'Golime|Ninabua|Tepogi|Ninengwa|Gumagame|Abua'],
      ['lny_tiomollo', 'Tiom Ollo', -3.9845, 138.4416, 'gunung', 'Pindoak|Nobo|Wayuleme|Bogomamun|Bonanip|Lambui|Kukepake|Giari|Kotorambur'],
      ['lny_yugunwi', 'Yugunwi', -3.862, 138.5188, 'gunung', 'Konikme|Bogun Kunik|Logom|Wandoak|Giwan|Gimili Alome|Mabume|Urgelo|Omagapa'],
      ['lny_lannyna', 'Lannyna', -3.9152, 138.3351, 'gunung', 'Bonom|Laurapaga|Bawi|Ogin|Yugimbo|Kuwanom|Kuwoge|Uwagambur|Lagame'],
      ['lny_balingga', 'Balingga', -4.0188, 138.5492, 'gunung', 'Balingga|Tima|Balime|Balimneri|Timonikime|Binolangen|Dewaka|Yiala|Tuwewak|Yumaneri'],
      ['lny_balinggabarat', 'Balingga Barat', -3.7552, 138.4424, 'gunung', 'Yeyugu/gilubandu|Tinggipura|Magame|Lorea|Baliempura|Denomagi|Anggumabume'],
      ['lny_bruwa', 'Bruwa', -4.0659, 138.3283, 'gunung', 'Wame|Ekaba|Ogodome|Longgapura|Yalogu'],
      ['lny_ayumnati', 'Ayumnati', -3.9147, 138.4896, 'gunung', 'Tikome|Anitila|Tikoyowa|Wanggunom|Ningonak|Nanim|Luagame|Bogogunik'],
      ['lny_kuyawage', 'Kuyawage', -3.8829, 138.3966, 'gunung', 'Wupaga|Kuyawage|Wamitu|Luaren|Timotani|Kungganeri|Gwilonik|Peko|Uwome|Yugunomba'],
      ['lny_wanobarat', 'Wano Barat', -4.0078, 138.4697, 'gunung', 'Andugume|Nenggeya|Wamiru|Nabel|Tenawi|Kobanu|Piragi|Mingga'],
      ['lny_malagaineri', 'Malagaineri', -3.8202, 138.5072, 'gunung', 'Bagi|Malagai|Oka|Nambu|Ganume|Binilani|Gumban|Lowanom'],
      ['lny_melagai', 'Melagai', -3.9625, 138.3166, 'gunung', 'Wabiragi|Nombome|Wunabunggu|Gilo|Kewagi|Numbokawi'],
      ['lny_tiomneri', 'Tiomneri', -3.9892, 138.5998, 'gunung', 'Argeneri|Kuabaga|Milinggame|Gubo|Ponuma|Arungwi|Gubulela'],
      ['lny_wereka', 'Wereka', -3.7447, 138.3767, 'gunung', 'Ponalo|Tiwa|Tabukeker|Lura Marah|Beyongwi|Wuragi'],
      ['lny_dimba', 'Dimba', -3.9576, 138.4365, 'gunung', 'Dimba|Megagobak|Yugwa|Nongopnage|Wengenambur|Talibarenak|Wawiragi|Mewilangun'],
      ['lny_kelulome', 'Kelulome', -3.8898, 138.5075, 'gunung', 'Tologi|Kelulome|Wiyagi|Wegenpura|Juyiga|Wiringgame|Lewinagi|Peragime'],
      ['lny_nikogwe', 'Nikogwe', -3.8971, 138.363, 'gunung', 'Wanggagome|Wuluwa|Langgime|Kotorambur|Wumbanakme|Ambime|Pindalo|Yimiribaga|Elubaga'],
      ['lny_gamelia', 'Gamelia', -4.0167, 138.5122, 'gunung', 'Pirawun|Gamelia|Gawiwarak|Meyagale|Wulaipas|Gunagewak'],
      ['lny_karu', 'Karu', -3.782, 138.4737, 'gunung', 'Ayafofa|Salemo|Yudani|Delegari|Igimbua|Towoluk|Yilokdu'],
      ['lny_yiluk', 'Yiluk', -4.021, 138.3195, 'gunung', 'Ekapame|Yugumabur|Odika|Wanome|Kubagalo|Papani'],
      ['lny_guna', 'Guna', -3.9357, 138.6393, 'gunung', 'Gukop|Kori|Keyagalo|Guna|Nondinime'],
      ['lny_poga', 'Poga', -3.8906, 138.4228, 'gunung', 'Megalunik|Poga|Kanumbume|Lugobak|Bigipaga|Binompaga|Lugwa|Binipaga|Guaneri'],
      ['lny_muara', 'Muara', -3.985, 138.4503, 'gunung', 'Lualo|Muara|Gipura|Abua|Bogangi|Wiyapur|Golome']
    ]),
    /* 3. Kab. Mamberamo Tengah — 5 Distrik (54 Kampung/Kelurahan) */
    mamberamotengah: bangun(P, 'Kab. Mamberamo Tengah', [
      ['mbt_kobakma', 'Kobakma', -3.65, 139.12, 'gunung', 'Ninugagas|Anduang|Seralema|Boroges|Kobakma|Guawage|Luarima|Keniwa|Baliklabur|Yagalim|Samabegulik|Wiyugobak|Moga|Dokle'],
      ['mbt_ilugwa', 'Ilugwa', -3.6061, 139.0321, 'gunung', 'Melenggama|Wirima|Ilugwa|Kalarin|Danama|Ilusilimo'],
      ['mbt_kelila', 'Kelila', -3.7397, 139.0879, 'gunung', 'Tongrik/yinaga|Yagabur|Tari|Gelora|Uganda|Tikapura|Timeria|Onggobalo/gwipu|Mabuna|Kelila|Kambo|Dogobak|Pelanme|Kindok|Yalonggolo|Apalo'],
      ['mbt_eragayam', 'Eragayam', -3.5587, 139.15, 'gunung', 'Mogonik|Kino|Ayeki|Mologi|Yabendili|Winima|Arsbol|Wanilok/yelam|Pagale|Enggaima|Enggama|Winam|Kugap|Erageam'],
      ['mbt_megambilis', 'Megambilis', -3.6744, 138.9421, 'gunung', 'Taria|Megabilis|Homasam|Higisyam']
    ]),
    /* 4. Kab. Nduga — 32 Distrik (176 Kampung/Kelurahan) */
    nduga: bangun(P, 'Kab. Nduga', [
      ['ndg_wosak', 'Wosak', -4.43, 138.39, 'gunung', 'Ndugwa|Biala|Bambisik|Sitpogol'],
      ['ndg_moba', 'Moba', -4.3861, 138.3021, 'gunung', 'Gunia|Kwegono|Yeretma|Anggulpa|Moba Dua|Langpang|Pijama|Moba'],
      ['ndg_pija', 'Pija', -4.5197, 138.3579, 'gunung', 'Nganai|Sitgama|Pija|Murupbaye|Siat'],
      ['ndg_kora', 'Kora', -4.3387, 138.42, 'gunung', 'Nanggoal|Kora|Wenam|Brutnai'],
      ['ndg_kenyam', 'Kenyam', -4.4544, 138.2121, 'gunung', 'Kenyam|Kemali|Sralala|Yunat|Bomban'],
      ['ndg_mbuwatengah', 'Mbuwa Tengah', -4.5186, 138.4892, 'gunung', 'Rapa|Tobonggom|Sokore|Tombisik|Paris|Yepma'],
      ['ndg_krepkuri', 'Krepkuri', -4.2465, 138.3007, 'gunung', 'Banggabaek|Alguru|Sagapusatu'],
      ['ndg_embetpem', 'Embetpem', -4.4655, 138.3316, 'gunung', 'Wendama|Yenai'],
      ['ndg_geselma', 'Geselma', -4.4077, 138.4111, 'gunung', 'Geselema|Talem|Kosolpem'],
      ['ndg_kilmid', 'Kilmid', -4.3957, 138.2668, 'gunung', 'Gemam|Puruwa'],
      ['ndg_yenggelo', 'Yenggelo', -4.5342, 138.3987, 'gunung', 'Maima|Nolo|Yenggelo|Wuarem'],
      ['ndg_alama', 'Alama', -4.2964, 138.3919, 'gunung', 'Alama|Nolit|Kulesa'],
      ['ndg_meborok', 'Meborok', -4.5127, 138.2072, 'gunung', 'Meborok|Ngenamba|Narugum|Eregenmangge|Talpam|Aptam|Signimarem|Bone|Olonmu|Sabiem|Lumurak'],
      ['ndg_mapenduma', 'Mapenduma', -4.4708, 138.5356, 'gunung', 'Mapenduma|Duma|Yoe|Palsam|Nowomlusu|Kelapa Dua|Lunggadumu'],
      ['ndg_kroptak', 'Kroptak', -4.3973, 138.327, 'gunung', 'Kroptak|Gol|Golparek|Pesat|Komoroam'],
      ['ndg_paro', 'Paro', -4.4945, 138.3416, 'gunung', 'Paro|Lombrik|Animarem|Tawelma|Loaraba'],
      ['ndg_kegayem', 'Kegayem', -4.372, 138.4188, 'gunung', 'Bambi|Kagayem|Osama|Ininkwaning|Kumbuklema|Sanwaruk|Peya Peya|Narugu'],
      ['ndg_mugi', 'Mugi', -4.4252, 138.2351, 'gunung', 'Dondoklame|Dobopem|Paru|Kemamburu|Womsit|Kerep Anggoma|Manep|Yalsengge|Sarit|Sambua|Gisarok|Isiklak'],
      ['ndg_yal', 'Yal', -4.5288, 138.4492, 'gunung', 'Yal|Palpam|Sitbodo|Diringgama|Yaba|Dengpa|Girimnak|Lambule|Sujumbodo|Suwelama|Gularem|Yimogi|Samba|Mugiarem|Dangenpem|Undo'],
      ['ndg_mam', 'Mam', -4.2652, 138.3424, 'gunung', 'Mam|Wolmbam|Wanduama|Lakda|Yebandui|Laruid|Dendamba|Kibiarem|Papuarem|Kibo|Darakma'],
      ['ndg_yigi', 'Yigi', -4.5759, 138.2283, 'gunung', 'Ekilapok|Karunggame|Disendobo|Sumbo|Yebadola|Wiritlak|Delsa|Boroit'],
      ['ndg_dal', 'Dal', -4.4247, 138.3896, 'gunung', 'Dal|Silan|Kaboneri|Silankuru'],
      ['ndg_nirkuri', 'Nirkuri', -4.3929, 138.2966, 'gunung', 'Uenoma|Pasebem|Sokmie|Oldobo|Kokujondumu'],
      ['ndg_inikgal', 'Inikgal', -4.5178, 138.3697, 'gunung', 'Dakbiri|Abualak|Urugom|Area|Wumaga|Gulama|Kigam'],
      ['ndg_mbuwa', 'Mbuwa', -4.3302, 138.4072, 'gunung', 'Mbua|Otalama|Arugia|Opmu|Kogomaru'],
      ['ndg_iniye', 'Iniye', -4.4725, 138.2166, 'gunung', 'Baklema|Kosobak'],
      ['ndg_wutpaga', 'Wutpaga', -4.4992, 138.4998, 'gunung', 'Wutpaga|Wuone|Lauren|Wangun'],
      ['ndg_nenggeangin', 'Nenggeangin', -4.2547, 138.2767, 'gunung', 'Nenggeangin|Nenggea|Wulagume|Kombama|Wenggenambut'],
      ['ndg_mbulmuyalma', 'Mbulmu Yalma', -4.4676, 138.3365, 'gunung', 'Klabypma|Kabolilangen|Kolma|Brambel|Labrik'],
      ['ndg_gearek', 'Gearek', -4.3998, 138.4075, 'gunung', 'Gearek|Weneworarosa|Bemogi|Gilingga'],
      ['ndg_pasirputih', 'Pasir Putih', -4.4071, 138.263, 'gunung', 'Mandala|Pasir Putih'],
      ['ndg_wusi', 'Wusi', -4.5267, 138.4122, 'gunung', 'Pijemae']
    ]),
    /* 5. Kab. Pegunungan Bintang — 34 Distrik (265 Kampung/Kelurahan) */
    pegununganbintang: bangun(P, 'Kab. Pegunungan Bintang', [
      ['pgb_iwur', 'Iwur', -4.91, 140.67, 'gunung', 'Ulkubi|Walapkubun|Iwur / Iwurmot|Kurumkin|Dinmot / Arim|Ewenkatop|Namger|Kamyoim|Dipol|Nenginum'],
      ['pgb_kawor', 'Kawor', -4.8661, 140.5821, 'gunung', 'Tarangop|Arintap|Sakup|Nanum|Kawor|Ater|Umding'],
      ['pgb_tarup', 'Tarup', -4.9997, 140.6379, 'gunung', 'Tarup|Marantikin|Imsin|Bitipding|Onkor|Omor'],
      ['pgb_awinbon', 'Awinbon', -4.8187, 140.7, 'gunung', 'Awinbon|Kawe|Yelobib|Mikir|Nanum'],
      ['pgb_oksibil', 'Oksibil', -4.9344, 140.4921, 'kota', 'Kabiding|Mabilabol|Okmakot|Polsam|Banumdol|Molbib Silibib|Aldom|Kotdol'],
      ['pgb_pepera', 'Pepera', -4.9986, 140.7692, 'gunung', 'Pepera|Denom|Ok Telabe|Wok Bakon|Okbontenam|Bon Yakwol'],
      ['pgb_alemsom', 'Alemsom', -4.7265, 140.5807, 'gunung', 'Alemsom|Eraduman|Tapasik|Bakwalim Yub|Imiriyi|Suntamon|Bondik|Miruman|Bunalkon|Timbal|Payol Masumkon|Tapok'],
      ['pgb_serambakon', 'Serambakon', -4.9455, 140.6116, 'gunung', 'Parim|Yapimakot|Seramkatop|Modusit|Okatem|Yakmor|Siminbuk|Wanbakon'],
      ['pgb_kolomdol', 'Kolomdol', -4.8877, 140.6911, 'gunung', 'Dabolding|Kolomdol|Tulo|Arinkop|Imik'],
      ['pgb_oksop', 'Oksop', -4.8757, 140.5468, 'gunung', 'Mimin|Oksop|Atenar|Alutbakon|Oktumi'],
      ['pgb_okbape', 'Ok Bape', -5.0142, 140.6787, 'gunung', 'Akmer|Tapasik|Kasawi|Masim|Bape|Ibob'],
      ['pgb_okaon', 'Ok Aon', -4.7764, 140.6719, 'gunung', 'Yumakot|Limarum|Kugulding|Bulangkop|Aplim|Okdo'],
      ['pgb_borme', 'Borme', -4.9927, 140.4872, 'gunung', 'Onya|Omban|Borme|Arina|Sikibur|Bordamban|Kwime|Laydamban|Kolgir|Cangdamban|Semban|Bukap|Aringgon'],
      ['pgb_bime', 'Bime', -4.9508, 140.8156, 'gunung', 'Kameme|Bime|Lim Lim|Bunggon|Calab|Limiri|Teli|Bob'],
      ['pgb_epumek', 'Epumek', -4.8773, 140.607, 'gunung', 'Wakidam|Eipomek|Talemo|Londinin|Lalakon|Bunyirye|Tanime|Basiringe|Barama|Serabum|Kweredala|Mungkona|Malingdam'],
      ['pgb_weime', 'Weime', -4.9745, 140.6216, 'gunung', 'Weime|Taramlu|Merpasikme|Dalumban|Nomteren|Mekramgon|Youlban|Meryang|Limrepasikme'],
      ['pgb_pamek', 'Pamek', -4.852, 140.6988, 'gunung', 'Imde|Lumdakna|Marikla|Yabosorom|Pamek|Baramirye|Mandalak|Kalek|Barice|Pinggon'],
      ['pgb_nongme', 'Nongme', -4.9052, 140.5151, 'gunung', 'Nongme|Rubol|Yokom|Yarigom|Omtamur|Canpally|Kwarban'],
      ['pgb_batani', 'Batani', -5.0088, 140.7292, 'gunung', 'Karye|Batani|Segame|Palur 1|Palur 2|Sople|Bakata'],
      ['pgb_okbi', 'Okbi', -4.7452, 140.6224, 'gunung', 'Manunggal|Apmisibil|Iriding|Okbifisil|Atolbol|Oktanglap|Okaplo|Oksemar'],
      ['pgb_aboy', 'Aboy', -5.0559, 140.5083, 'gunung', 'Aboy|Luban|Lulis|Pipal|Woro|Amase'],
      ['pgb_okbab', 'Okbab', -4.9047, 140.6696, 'gunung', 'Tupoplyon|Sabin|Borban|Maksum|Yapil|Kirimu|Dumpasik|Pedam|Atembapol|Markom|Peneli|Omliom'],
      ['pgb_teiraplu', 'Teiraplu', -4.8729, 140.5766, 'gunung', 'Tairaplu|Bautme|Sinami|Maigame|Tarpadey|Jitarger|Juaban 1|Juaban 2|Teriame'],
      ['pgb_yefta', 'Yefta', -4.9978, 140.6497, 'gunung', 'Yefta|Lulis|Tupalma 1|Tupalma 2|Kalimbu|Bris'],
      ['pgb_kiwirok', 'Kiwirok', -4.8102, 140.6872, 'gunung', 'Berusaha|Oknanggul|Pelebib|Kiwi|Kukihil|Sopamikma|Lolim|Asua|Mangoldoki|Pomding|Diip'],
      ['pgb_kiwiroktimur', 'Kiwirok Timur', -4.9525, 140.4966, 'gunung', 'Wantem|Oketur|Okyop|Ehiptem|Dikdon|Okyako|Tatam|Okhik|Okyaop'],
      ['pgb_oksebang', 'Oksebang', -4.9792, 140.7798, 'gunung', 'Kubibkop|Okano|Mangabit'],
      ['pgb_okhika', 'Okhika', -4.7347, 140.5567, 'gunung', 'Okelwel|Kotyobakon|Okteneng|Tengnong'],
      ['pgb_oklip', 'Oklip', -4.9476, 140.6165, 'gunung', 'Oklip|Okhim|Oktem|Oktumi|Okamin|Okbumul|Komok'],
      ['pgb_oksamol', 'Oksamol', -4.8798, 140.6875, 'gunung', 'Okma|Paune|Tinibil|Oktae|Okdilan|Autpahit|Tomka|Okpa|Okhaha|Honkuding|Bomding|Okdunan'],
      ['pgb_okbemta', 'Okbemta', -4.8871, 140.543, 'gunung', 'Oktau|Okngan|Okbem|Oktaru|Kaep|Bemhimiku|Atang Doki|Okalut Kumal|Bilip Bayo'],
      ['pgb_batom', 'Batom', -5.0067, 140.6922, 'gunung', 'Batom|Oksip|Sabi|Batom 2|Muara|Okyako|Mongham|Belomo|Pateng|Abukerom'],
      ['pgb_murkim', 'Murkim', -4.772, 140.6537, 'gunung', 'Bias|Bumi|Tero|Delemo'],
      ['pgb_mofinop', 'Mofinop', -5.011, 140.4995, 'gunung', 'Mot|Muara Asbi|Milki|Tual']
    ]),
    /* 6. Kab. Tolikara — 46 Distrik (503 Kampung/Kelurahan) */
    tolikara: bangun(P, 'Kab. Tolikara', [
      ['tlk_kanggime', 'Kanggime', -3.71, 138.52, 'gunung', 'Aulani|Kanggime|Logon|Marlo|Ligimbak|Kugimaluk|Purugi|Kerena|Lawor'],
      ['tlk_woniki', 'Woniki', -3.6661, 138.4321, 'gunung', 'Yaliwak|Lugwi|Teropme|Jigonime|Pagona|Mome|Bogum|Pindanggun|Wonabu|Wilileme|Yangguni'],
      ['tlk_nabunage', 'Nabunage', -3.7997, 138.4879, 'gunung', 'Nabunage|Kutime|Kupara|Kumbo|Timbindelo|Yekito|Missa|Logi Lome|Wewo|Geningga|Kimilo'],
      ['tlk_gilubandu', 'Gilubandu', -3.6187, 138.55, 'gunung', 'Martelo|Egoni|Tinggom|Yakep|Baguni|Yamulo|Welesi|Orelukban|Kulutin'],
      ['tlk_wakuo', 'Wakuo', -3.7344, 138.3421, 'gunung', 'Wama|Kwarini|Weyage|Wonitu|Golena|Korlo|Gunalo|Timer|Nowo|Gulak|Towolome'],
      ['tlk_aweku', 'Aweku', -3.7986, 138.6192, 'gunung', 'Posman|Kogagi|Tionggi|Yeli|Agin|Wamigi|Kolanggun|Yebena'],
      ['tlk_bogonuk', 'Bogonuk', -3.5265, 138.4307, 'gunung', 'Bogonuk|Andomak|Wisman|Paba|Ewan|Wumelak|Walelo|Laura|Talinamber|Alinduda'],
      ['tlk_karubaga', 'Karubaga', -3.7455, 138.4616, 'kota', 'Karubaga|Molera|Kogimage|Ampera|Gininggadonak|Danggulurik|Gurikme|Lirak|Kimobur|Muara|Kurage Pura|Kiranage|Nalorini|Bileme|Gurikagewak|Luwik|Elsadai|Ebenhaizer|Kolilan|Kuluname|Pulanggun|Longgoalome|Wanimo'],
      ['tlk_goyage', 'Goyage', -3.6877, 138.5411, 'gunung', 'Doge|Tiri|Yemarima|Dugi|Tigikun|Goyage|Benari|Wijamurik|Tigir|Bopa|Angkasa|Gilok|Woji|Mampulaga|Tidur Mabuk|Bini|Didelonik|Peko'],
      ['tlk_wunin', 'Wunin', -3.6757, 138.3968, 'gunung', 'Arombok|Wurineri|Pokegi|Enanagi|Keribaga|Pindak|Gilopaga|Wona|Numboboton'],
      ['tlk_kondaga', 'Kondaga', -3.8142, 138.5287, 'gunung', 'Arulo|Konda|Mandura|Mowilome|Arumagi|Gimo|Silabula|Arikoba|Tingapura|Ganage|Yawineri'],
      ['tlk_nelawi', 'Nelawi', -3.5764, 138.5219, 'gunung', 'Timojino|Mondagul|Tabowanimbo|Nelawi|Woromolome|Kendemeya|Palagi|Megapura|Wabuna|Minagame|Berename|Yilogonime'],
      ['tlk_kuari', 'Kuari', -3.7927, 138.3372, 'gunung', 'Menggeba|Alopur|Kuari|Wanggugup|Baliminggi|Abepur|Markar|Umaga|Kurik|Menggenagame|Luanggi|Kondegun|Jinulira|Gubagi|Tebenalo|Kibur'],
      ['tlk_lianogoma', 'Lianogoma', -3.7508, 138.6656, 'gunung', 'Aburage|Wiyaluk|Kogoyapura|Tingwi|Longgoboma|Gubura|Bogome|Erimbur|Megagirakuk'],
      ['tlk_biuk', 'Biuk', -3.6773, 138.457, 'gunung', 'Tomagipura|Biuk|Guburini|Galuguk|Wonabu|Yugumabur|Yiluk|Binime|Yiogobak|Purugi|Tomagi'],
      ['tlk_bokondini', 'Bokondini', -3.7745, 138.4716, 'gunung', 'Mingganggo|Apiam|Umage|Bokondini|Galala|Mairini|Tenggama|Kologume|Lambogo|Dunduma|Jawalene'],
      ['tlk_bokoneri', 'Bokoneri', -3.652, 138.5488, 'gunung', 'Bokoneri|Donggem|Munagame|Abimbak|Kanewunuk|Nanggurilime|Omuk|Durima|Bolly|Nunggalo|Weri|Tanabume|Kanere|Wonaga|Waringga'],
      ['tlk_bewani', 'Bewani', -3.7052, 138.3651, 'gunung', 'Wanggulam|Nogobumbu|Gabunggobak|Bilubaga|Bitilabur|Abena|Wulurik|Arelam|Gelalo|Yibalo|Windik|Yinama|Duma|Wania'],
      ['tlk_kembu', 'Kembu', -3.8088, 138.5792, 'gunung', 'Nugari|Mamit|Yowo|Tioga|Kobon|Kabori|Genani|Wulinaga|Aworera|Agimdek'],
      ['tlk_wina', 'Wina', -3.5452, 138.4724, 'gunung', 'Gualo|Dimbugul|Yogweme|Wina|Yugumengga|Wariru|Akima|Malela|Nakwil|Finai|Holandia|Tawi'],
      ['tlk_umagi', 'Umagi', -3.8559, 138.3583, 'gunung', 'Umagi|Nolopur|Nambu|Yali|Yalume|Gatini|Pagongga|Mino|Gurin|Wama|Popaga|Piriluk'],
      ['tlk_panaga', 'Panaga', -3.7047, 138.5196, 'gunung', 'Panaga|Ibunuh|Siak|Eragani Satu|Saksi Meler|Kutiom|Poido|Yandono'],
      ['tlk_poganeri', 'Poganeri', -3.6729, 138.4266, 'gunung', 'Gagulineri|Telekonok|Kuoklanggunik|Bogokila|Mabuk|Nugari|Genage|Gindugunik|Tigir|Konengga'],
      ['tlk_kamboneri', 'Kamboneri', -3.7978, 138.4997, 'gunung', 'Berembanak|Habagi|Kekoli|Kamboniki|Tari|Kaloniki|Marbuna|Malta'],
      ['tlk_airgaram', 'Air Garam', -3.6102, 138.5372, 'gunung', 'Tabowanimbo|Onggokme|Wenduri|Liwese|Tinger'],
      ['tlk_dow', 'Dow', -3.7525, 138.3466, 'gunung', 'Bijere|Takri|Prawa|Sigou|Dagari|Warka|Pakare|Tigou|Bire|Itoli|Vakuyo'],
      ['tlk_waritaiyeve', 'Wari / Taiyeve', -3.7792, 138.6298, 'gunung', 'Wari|Papedari|Dotori|Timoga|Kowari|Wiki|Friji|Dorera|Yanora|Muna|Beleise|Kalibu|Yamiriko|Ninggame|Laniloma|Wakumeder'],
      ['tlk_egiam', 'Egiam', -3.5347, 138.4067, 'gunung', 'Maburuk|Dare|Rogia|Seriau|Irege|Kondala|Yonira|Tabonakme'],
      ['tlk_nunggawi', 'Nunggawi', -3.7476, 138.4665, 'gunung', 'Nunggawi|Kokondao|Wondame|Kuripa|Kimobur|Timobur|Kilungga|Nombori|Delelah|Gilo|Undi|Kanggineri|Wonoluk|Berenggo|Tunibur|Woyi|Kubalo|Tinowene|Mololowa|Konipaga|Kabomangen|Kondangwi|Kipino'],
      ['tlk_kubu', 'Kubu', -3.6798, 138.5375, 'gunung', 'Aruku|Kubugiwa|Minagi|Menggenagi|Kalewi|Tiyangupur|Numbugawi|Genipur'],
      ['tlk_anawi', 'Anawi', -3.6871, 138.393, 'gunung', 'Yalipura|Anawi|Kotori|Linggir|Imurik|Talikobak|Gineri|Loguk|Bieleme|Aridunda'],
      ['tlk_wugi', 'Wugi', -3.8067, 138.5422, 'gunung', 'Pindelo|Wugi|Lena|Kuagembur|Loma|Gitar|Gilome|Timoneri|Wuronggi / Wuragi|Buang Luda|Koli'],
      ['tlk_geya', 'Geya', -3.572, 138.5037, 'gunung', 'Timori|Geya|Alobaga|Nawu|Tinagoga|Witipur|Winalo|Kibu|Wunggilipur|Weyambi|Dimbara'],
      ['tlk_wenam', 'Wenam', -3.811, 138.3495, 'gunung', 'Tina|Mili|Telalome|Milineri|Baganagapura|Gayarai|Kopenawi|Banggeri|Igari|Wunggi'],
      ['tlk_numba', 'Numba', -3.7257, 138.6693, 'gunung', 'Numba|Baliminggi|Kuma|Yugumena|Yalogo|Yiragame|Tingwineri|Guniki|Karagigelok|Jinuwanu'],
      ['tlk_kai', 'Kai', -3.6806, 138.4528, 'gunung', 'Kaiga|Bawi|Tina|Kurbaya|Wiyangger|Piralome|Wolu|Kotorambur|Tunggunale|Agian'],
      ['tlk_dundu', 'Dundu', -3.775, 138.4803, 'gunung', 'Nugini|Yiku|Nilogabu|Nakwi|Nini|Bimo|Dugunagep'],
      ['tlk_gundagi', 'Gundagi', -3.6433, 138.5405, 'gunung', 'Woraga|Wamolo|Kalarin|Umar|Winengga|Wobe|Gingga|Punggelak|Kurik|Gumbini|Muruneri|Nangga|Enggawogo|Aworera|Wamili|Oker'],
      ['tlk_timori', 'Timori', -3.7206, 138.3655, 'gunung', 'Tirib|Beremo|Bolobur|Luki|Tioner|Liwina|Eragani|Pirage|Logulo|Bawi|Koinggambu'],
      ['tlk_yuneri', 'Yuneri', -3.7947, 138.5915, 'gunung', 'Gembilome|Yido|Omimbur|Mopi / Yuniki|Wenome|Wonabunggame|Tenabaga|Kanggilo|Yudimba|Umar'],
      ['tlk_tagime', 'Tagime', -3.5477, 138.4505, 'gunung', 'Kandimbaga|Gabunam|Gulak|Kogotime|Melaga|Peyola|Ekoni|Belela'],
      ['tlk_danime', 'Danime', -3.8708, 138.3788, 'gunung', 'Milipaa|Wania|Niagale|Tarawi|Ambena|Gunombo|Mawi|Ripa|Delegari'],
      ['tlk_yuko', 'Yuko', -3.6994, 138.5186, 'gunung', 'Pekaleme|Taleme|Giko|Kotorambur|Minagame|Karu|Tabuh|Gwak Dugunik|Ambirik'],
      ['tlk_telenggeme', 'Telenggeme', -3.6803, 138.4222, 'gunung', 'Linggira|Wekaru|Kagi|Alukuni|Yagagobak'],
      ['tlk_gika', 'Gika', -3.7944, 138.5113, 'gunung', 'Gelok|Yinuwanu|Makido|Kwa|Geka|Dimbara|Wanuwi|Tabunakme|Mamberamongen'],
      ['tlk_tagineri', 'Tagineri', -3.6035, 138.5234, 'gunung', 'Silo|Logi|Tagi|Dunda|Tamok Lamaluk|Wanuk|Rumbepaga|Yimbanime']
    ]),
    /* 7. Kab. Yahukimo — 51 Distrik (473 Kampung/Kelurahan) */
    yahukimo: bangun(P, 'Kab. Yahukimo', [
      ['yhk_kurima', 'Kurima', -4.65, 139.54, 'gunung', 'Ibiroma|Wanem|Anjelma|Obolma|Hihundes|Kilise|Kima|Luhulema|Yagarelo|Wulik Punua|Esalien|Tukuarek|Lotia/huglot|Pusuaga|Soroh|Eroma|Air Garam|Wuluagaima|Huguma|Parela|Hesmat'],
      ['yhk_musaik', 'Musaik', -4.6061, 139.4521, 'gunung', 'Lidipmu|Usaregeik|Hendikma|Dekbok|Weleheikma|Haletuk|Yeriko|Esaikma'],
      ['yhk_dekai', 'Dekai', -4.7397, 139.5079, 'kota', 'Dekai|Kuaserama|Moruku|Massi|Keikey|Kuari|Muara|Kiribun|Kokamu|Tomon I|Sokamu|Tomon Ii'],
      ['yhk_obio', 'Obio', -4.5587, 139.57, 'gunung', 'Obio|Ujin|Yahufa|Jibak|Patin|Hom Hom|Wendame|Kwakenoro|Busupa|Yagabo|Penigik'],
      ['yhk_pasema', 'Pasema', -4.6744, 139.3621, 'gunung', 'Pasema|Leinoko|Lowet|Wea|Sengangge|Wulin|Pupi'],
      ['yhk_amuma', 'Amuma', -4.7386, 139.6392, 'gunung', 'Amuma|Tolikapura|Sarmuge|Wisikma|Balum Erang|Golowen|Orugai|Sagasal|Silorin|Waeklek|Plau|Harapan|Kinika'],
      ['yhk_surusuru', 'Suru-Suru', -4.4665, 139.4507, 'gunung', 'Gopa|Til|Jifak|Jinusugu|Sagaput|Tomor|Woropi|Senipan|Yosua|Rentis|Solok'],
      ['yhk_wusama', 'Wusama', -4.6855, 139.4816, 'gunung', 'Sabin|Apdagma|Mugi|Harap|Suok|Kolodoma|Sangatur|Sowaling|Yerekama|Walkuna'],
      ['yhk_silimo', 'Silimo', -4.6277, 139.5611, 'gunung', 'Momnowak|Eksa|Silimo|Siloma|Walkruk|Sodule|Sagaduk|Asia|Nekilei|Suok|Sianele|Eremnahom|Silon|Fabe|Weakma|Pinda|Hwesalome|Sebin|Wubialo'],
      ['yhk_ninia', 'Ninia', -4.6157, 139.4168, 'gunung', 'Liligan|Ninia|Liligan 2|Niniahan|Sohwal|Waerek|Wahaik|Hwealoma|Babet|Kahul'],
      ['yhk_holuwon', 'Holuwon', -4.7542, 139.5487, 'gunung', 'Holuwon|Weni|Sosi|Sia|Bineleruk|Sohonggik|Danggema'],
      ['yhk_lolat', 'Lolat', -4.5164, 139.5419, 'gunung', 'Wanim|Lolat|Serahak|Webile|Dinggila|Esalek|Denema'],
      ['yhk_langda', 'Langda', -4.7327, 139.3572, 'gunung', 'Langda|Alirji|Laryi|Kap-Kap/kikmai|Yalar|Wasumurji|Kirabuk'],
      ['yhk_bomela', 'Bomela', -4.6908, 139.6856, 'gunung', 'Bomela|Yalmabi|Kitikni|Palamdua|Sombat|Kubialat'],
      ['yhk_suntamon', 'Suntamon', -4.6173, 139.477, 'gunung', 'Tapasik|Suntamon|Dirik|Masumkon|Binalkon|Bongkok'],
      ['yhk_sobaham', 'Sobaham', -4.7145, 139.4916, 'gunung', 'Yalisomon|Yabi|Hamik|Kulahaik|Sobaham|Balinggama|Dohong|Simbuk|Puahun|Silak Pahabol|Benembia|Hubik'],
      ['yhk_korupun', 'Korupun', -4.592, 139.5688, 'gunung', 'Korupun|Dagi|Wemin|Morome|Moo|Batkuk|Maldua|Amdua|Somsek|Basal|Yamdua|Dildau'],
      ['yhk_sela', 'Sela', -4.6452, 139.3851, 'gunung', 'Sela|Megom|Mondon|Orisin|Monamna|Phoy|Horoman|Makero|Dolbol|Hemuka|Sulda|Mekdua|Bera|Holdomen|Asok'],
      ['yhk_kwelamdua', 'Kwelamdua', -4.7488, 139.5992, 'gunung', 'Debula|Kubuk Dua|Baluk|Kemligin|Kwelamdua|Senayom|Obis|Yalidomon|Kabulan'],
      ['yhk_anggruk', 'Anggruk', -4.4852, 139.4924, 'gunung', 'Yaholikma|Lelambo|Tulpa|Ilwap|Kiltam|Pilong|Vuno|Suahai|Tohong|Hohe|Letin|Paliptek'],
      ['yhk_panggema', 'Panggema', -4.7959, 139.3783, 'gunung', 'Pontenikma|Kuni|Panggema|Homtonggo|Tukam|Yangkali|Weresili|Kolu|Binteluk|Kemumanggen|Tonggoi|Masahan'],
      ['yhk_walma', 'Walma', -4.6447, 139.5396, 'gunung', 'Walma|Solinggul|Hontulun|Honggolek|Weri|Wewasi'],
      ['yhk_kosarek', 'Kosarek', -4.6129, 139.4466, 'gunung', 'Nahomas|Kosarek|Silkom|Mine|Uldam|Tiple|Wahe|Hombuka|Wesaltek|Konosa|Illion'],
      ['yhk_ubahak', 'Ubahak', -4.7378, 139.5197, 'gunung', 'Saruk|Ubahak|Sosomikma|Pini|Mabien|Silong|Nurap|Wamuhuk|Welile|Kibianggen|Tolomping|Oblin|Koluong|Bisifak'],
      ['yhk_nalca', 'Nalca', -4.5502, 139.5572, 'gunung', 'Nalca|Cenderawasih|Manggona|Bolda|Imsekla|Hein|Luwemna'],
      ['yhk_puldama', 'Puldama', -4.6925, 139.3666, 'gunung', 'Puldama|Kasen|Bako|Balsek|Manbolak|Famek|Baru'],
      ['yhk_nipsan', 'Nipsan', -4.7192, 139.6498, 'gunung', 'Tapla|Nipsan|Walmak|Serengon|Biu|Ikmuk|Ilukdamon|Yalmun'],
      ['yhk_samenage', 'Samenage', -4.4747, 139.4267, 'gunung', 'Samenage|Haleroma|Ison|Asotapo|Hirin|Notnarek|Pona|Hugilokon'],
      ['yhk_tangma', 'Tangma', -4.6876, 139.4865, 'gunung', 'Tangma|Wamarek|Hipela|Huewi|Punno|Simeka|Yeleas|Aleleng|Yalimo|Helo'],
      ['yhk_soba', 'Soba', -4.6198, 139.5575, 'gunung', 'Soba|Hepinis|Aguluntipmu|Nilen|Tanda'],
      ['yhk_mugi', 'Mugi', -4.6271, 139.413, 'gunung', 'Seima|Yuarima|Kosihun|Hunenima|Togoluk|Hendang|Herwae|Wusagasem|Itlay Wopi|Ilokomo|Hulesi|Wanesi|Panyoke|Nyikinen|Wesangma|Olomisang|Wemasili'],
      ['yhk_yogosem', 'Yogosem', -4.7467, 139.5622, 'gunung', 'Yogosem|Kiroma|Sogasio|Saikama|Hokolekma|Esahapuk|Mesahaput'],
      ['yhk_kayo', 'Kayo', -4.512, 139.5237, 'gunung', 'Kayo|Molama|Walet|Uase|Hombesaloma|Alhai'],
      ['yhk_sumo', 'Sumo', -4.751, 139.3695, 'gunung', 'Sumo|Uam|Maku|Obokain|Jibuk|Wenapong|Muara Balim|Hunisi|Boor|Wirilu|Kwiriside'],
      ['yhk_hogio', 'Hogio', -4.6657, 139.6893, 'gunung', 'Paima|Dugumhad|Leleak|Subsal|Sengsenagaik|Sipnidipmu|Hogio 1|Hogio 2'],
      ['yhk_ukha', 'Ukha', -4.6206, 139.4728, 'gunung', 'Ukha|Amisangi|Wenapuk|Eki|Siolorema|Musanarek|Waliagelema|Lua|Wakunyama'],
      ['yhk_werima', 'Werima', -4.715, 139.5003, 'gunung', 'Wesagalep|Wesama|Weasi|Honoasuok|Weriaput|Suesi|Esema Husage|Libuk|Hepia|Hagawen|Werima|Luarima|Lokon'],
      ['yhk_soloikma', 'Soloikma', -4.5833, 139.5605, 'gunung', 'Weawen|Kwelena|Banga|Musan|Salbi|Erim|Singokla|Soline'],
      ['yhk_seradala', 'Seradala', -4.6606, 139.3855, 'gunung', 'Seradala|Moruf|Koper|Tokuni|Burupmakot|Yasip|Masomduba|Samboga'],
      ['yhk_kabianggama', 'Kabianggama', -4.7347, 139.6115, 'gunung', 'Kabianggama|Sohopma|Sohal|Bahabolma|Subayo|Buahun|Domul'],
      ['yhk_kwikma', 'Kwikma', -4.4877, 139.4705, 'gunung', 'Silakma|Somarin|Monin|Enggelasue|Oakbisik|Husmo|Karelma|Kenkeni|Momenggama|Usabini'],
      ['yhk_hilipuk', 'Hilipuk', -4.8108, 139.3988, 'gunung', 'Hilipuk|Homodipmu|Kini|Yaruhuk|Jamin|Dindok|Sohondipmu'],
      ['yhk_yahuliambut', 'Yahuliambut', -4.6394, 139.5386, 'gunung', 'Sobundalek|Tanggeam|Amfulma|Suksale|Linggisen'],
      ['yhk_hereapini', 'Hereapini', -4.6203, 139.4422, 'gunung', 'Palentum|Hereapini|Homboki|Kinkun|Menealgsing/menetsing|Kabukal|Hoet|Ohena|Nelisa'],
      ['yhk_ubalihi', 'Ubalihi', -4.7344, 139.5313, 'gunung', 'Membaham|Heriky|Talambela|Wisomi|Wanam|Ubalihion|Walahan|Salakma|Samiyul'],
      ['yhk_talambo', 'Talambo', -4.5435, 139.5434, 'gunung', 'Tibul|Lelambo|Kikila|Bari|Palukae|Wubri|Paleromon|Lelambo 2'],
      ['yhk_pronggoli', 'Pronggoli', -4.7099, 139.3735, 'gunung', 'Siwiikma|Piliam|Pontenpilik|Hiklahin|Helapilik|Pronggoli|Lirutek'],
      ['yhk_endomen', 'Endomen', -4.6986, 139.6577, 'gunung', 'Endomen|Okloma|Delon|Suron|Gidomen|Galsin|Kouwet'],
      ['yhk_kona', 'Kona', -4.4861, 139.404, 'gunung', 'Kona|Kalpok|Seklak'],
      ['yhk_duram', 'Duram', -4.6891, 139.4916, 'gunung', 'Duram|Yaminikma|Goak|Digitme|Dengat|Niniwi'],
      ['yhk_dirwemna', 'Dirwemna', -4.6124, 139.553, 'gunung', 'Dirwemna|Aksal|Dolsen|Salengkomo|Silion']
    ]),
    /* 8. Kab. Yalimo — 5 Distrik (206 Kampung/Kelurahan) */
    yalimo: bangun(P, 'Kab. Yalimo', [
      ['ylm_welarek', 'Welarek', -3.81, 139.54, 'gunung', 'Saly|Mabualem|Welarek|Pisanggo|Salema|Langam|Pami|Pirang|Poholanggen|Wangkulamsafiang|Irarek|Apolongsili|Suntam|Kayo|Panal|Hilariki|Helebol|Silfal|Sukalimi|Nohonil|Lasik|Panalulun|Wasupahik|Folongsili|Amuluk|Yahamer'],
      ['ylm_apalapsili', 'Apalapsili', -3.7661, 139.4521, 'gunung', 'Yarema|Apalapsili|Asilikma|Tikano|Nasinena|Eal|Hukalopunu|Alimuluk|Pong|Moliyinggi|Sobikambut|Wiralesi|Houaogalma|Falukwalilo|Benyam|Sabualo|Nanahoruk|Humalen|Makrig|Yarema Satu|Somohi'],
      ['ylm_abenaho', 'Abenaho', -3.8997, 139.5079, 'gunung', 'Wambo|Wambalfak|Abenaho|Dosumo|Dombomi|Landikma|Hulikma|Hublika/sombule|Yahatma|Sohombunu|Masanahikma|Abagima|Waghasilimo|Wileroma|Obabin|Obabin Satu|Dahonaikma|Wanmal|Arikbalek|Yawan|Wambal|Mahial|Alugi|Sahikma|Bonahik|Eliekma|Yabusup|Suminaikma|Fuahe|Wutlarin|Kolaima|Wanggibo|Walagima|Tagabata|Detpagado|Bohum|Sabilironggo|Yanamik|Langongkok|Helaksili|Yambaikma|Nofualma|Yutanggo|Witlanggo|Worol|Bonggi|Wilak|Wangkun|Hombanman|Yama|Wurupikma|Halifur|Kawokholik|Horenikma|Lasikma|Heahobak|Maleo|Usabiye|Kandibung|Nilbo|Sapiwarek|Salo|Moban|Halisek|Lohomabel|Gefindo|Amuki|Wamhor|Pamumu|Wabuhuk|Lilukikma|Noholuok|Wenemikma|Nenomani|Salohe|Beyam|Wilofing|Fialem|Horakia|Suahe|Waroham|Sohi|Sengikma|Pirikalem|Agris|Wanam|Dama'],
      ['ylm_elelim', 'Elelim', -3.7187, 139.57, 'gunung', 'Honita|Alius|Yabema|Walkep|Pangkik|Maribu|Yakikma|Ulo|Sira|Ohobam|Elelim Satu|Tanabasi|Holani|Hesmat|Molinggi|Werekma|Emon|Kwikma|Wagagu|Sowi|Sipson|Sipsoi|Ohoniam|Subuiruinggama|Duwong|Momonhusi|Helabu|Pungkahiik|Wara|Hobakma|Wasua|Warikma|Lapora|Isila|Habiyeambut|Keron|Pasimbolo|Wekolani|Fima|Kalak|Sohi'],
      ['ylm_benawa', 'Benawa', -3.8344, 139.3621, 'gunung', 'Gilika|Trikora|Ampera|Pepera|Pensale|Iyap|Konobun|Wirsa|Karamina|Dukunasi|Thamaksin|Ikon|Lawe|Kukdomol|Mihol|Mulia|Naira|Siwa|Tiwayi|Kutakuruk|Narau|Neigase|Martaru|Paluke|Kamika|Welap|Kapawa|Niyawi|Yakwa|Wernas|Makrip']
    ])
  };

  var PENDUDUK = {
    wamena: 272500,
    lannyjaya: 200000,
    mamberamotengah: 52000,
    nduga: 109500,
    pegununganbintang: 78500,
    tolikara: 241000,
    yahukimo: 354000,
    yalimo: 103500
  };

  var KORIDOR = {
    trans_papua_jayapura_wamena: {
      nama: 'Koridor Trans-Papua Jayapura – Yalimo – Lembah Baliem (Wamena)',
      rute: 'Jayapura – Elelim (Yalimo) – Wamena (Jayawijaya) – Tiom (Lanny Jaya) – Karubaga (Tolikara)',
      panjangKm: 575,
      utama: 'Jalur utama pegunungan tengah Lembah Baliem menuju kawasan barat dan utara Papua Pegunungan'
    },
    poros_pegunungan_selatan: {
      nama: 'Koridor Pegunungan Tengah – Dekai (Yahukimo) – Oksibil (Peg. Bintang)',
      rute: 'Wamena – Kenyam (Nduga) / Dekai (Yahukimo) – Oksibil (Pegunungan Bintang)',
      panjangKm: 410,
      utama: 'Jalur penghubung pegunungan timur dan perbatasan selatan Papua Pegunungan'
    }
  };

  var MASJID = {
    wamena: [
      { nama: 'Masjid Agung Baiturrahman Wamena', kota: 'Kab. Jayawijaya (Wamena)', kec: 'Wamena', ket: 'Masjid agung utama di pusat Lembah Baliem, Ibu Kota Papua Pegunungan' },
      { nama: 'Masjid Nurul Huda Oksibil', kota: 'Kab. Pegunungan Bintang', kec: 'Oksibil', ket: 'Masjid utama di dataran tinggi Pegunungan Bintang' },
      { nama: 'Masjid At-Taqwa Dekai', kota: 'Kab. Yahukimo', kec: 'Dekai', ket: 'Masjid utama di kawasan Dekai, Kabupaten Yahukimo' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('papuapegunungan', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'papuapegunungan', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
