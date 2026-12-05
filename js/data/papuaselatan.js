/* papuaselatan.js — Data wilayah LENGKAP Provinsi Papua Selatan (4 Kabupaten · 78 Distrik/Kecamatan · 627 Kampung/Kelurahan asli + GPS + medan + koridor + masjid ikonik). */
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
  var P = 'Papua Selatan';

  var DATA = {
    /* 1. Kab. Merauke — 20 Distrik (167 Kampung/Kelurahan) */
    merauke: bangun(P, 'Kab. Merauke', [
      ['mrk_kimaam', 'Kimaam', -8.4932, 140.4418, 'pantai', 'Komolom|Kumbis|Kalilam|Turiram|Mambum|Deka|Woner|Kiworo|Kimaam|Teri|Sabudom', true],
      ['mrk_waan', 'Waan', -8.4493, 140.3539, 'pantai', 'Kladar|Sabon|Tor|Waan|Konorau|Sibenda|Wetau|Kawe', true],
      ['mrk_tabonji', 'Tabonji', -8.5829, 140.4097, 'pantai', 'Konjombando|Yeraha|Wanggambi|Bamol Ii|Bamol I|Iromoro|Yamuka|Suam|Tabonji', true],
      ['mrk_ilwayab', 'Ilwayab', -8.4019, 140.4718, 'pantai', 'Bibikem|Padua|Wogekel|Wanam', true],
      ['mrk_okaba', 'Okaba', -8.5176, 140.2639, 'pantai', 'Wambi|Dufmira|Iwol|Makaling|Okaba|Alaku|Alatep|Sanggase|Es Wambi'],
      ['mrk_tubang', 'Tubang', -8.5818, 140.541, 'pantai', 'Wamal|Dokib|Yowied|Welbuti|Dodalim|Woboyo'],
      ['mrk_ngguti', 'Ngguti', -8.3097, 140.3525, 'pantai', 'Po-Epe|Taga Epe|Nakias|Salamepe|Yawimu|Yomop'],
      ['mrk_kaptel', 'Kaptel', -8.5287, 140.3834, 'pantai', 'Kwemzied|Kanis Kobat|Kaptel|Ihalik'],
      ['mrk_kurik', 'Kurik', -8.4709, 140.4629, 'pantai', 'Kurik|Harapan Makmur|Ivi Mahad|Telaga Sari|Salor Indah|Sumber Rejeki|Jaya Makmur|Sumber Mulya|Kaliki|Wapeko'],
      ['mrk_malind', 'Malind', -8.4589, 140.3186, 'pantai', 'Rawasari|Kaiburse|Padang Raharja|Onggari|Suka Maju|Domande'],
      ['mrk_animha', 'Animha', -8.5974, 140.4505, 'pantai', 'Senegi|Baad|Wajau / Wayao|Koa|Kaisah'],
      ['mrk_merauke', 'Merauke', -8.3596, 140.4437, 'kota', 'Nasem|Rimba Jaya|Wasur|Kelapa Lima|Maro|Mandala|Samkai|Karang Indah|Bambu Pemali|Seringgu Jaya|Nggolar|Bokem'],
      ['mrk_semangga', 'Semangga', -8.5759, 140.259, 'pantai', 'Waninggap Nanggo|Matara|Muram Sari|Semangga Jaya|Sidomulyo|Kuprik|Marga Mulya|Waninggap Kai'],
      ['mrk_tanahmiring', 'Tanah Miring', -8.534, 140.5874, 'pantai', 'Soa|Tambat|Sumber Harapan|Yasa Mulya|Waninggap Say|Waninggap Miraf|Isanombias|Yaba Maru|Amunkai|Hidup Baru|Sermayam Indah|Ngguti Bob|Bersehati|Kamangi'],
      ['mrk_jagebob', 'Jagebob', -8.4605, 140.3788, 'pantai', 'Kamno Sari|Gurinda Jaya|Jagebob Raya|Mimi Baru|Wenda Asri|Angger Parmegi|Kartini|Makarti Jaya|Nalkin|Poo|Blandin Kakayo|Jemunaen Jaya|Melin Megikar|Obathrow'],
      ['mrk_sota', 'Sota', -8.5577, 140.3934, 'pantai', 'Rawa Biru|Yanggandur|Sota|Erambu|Toray'],
      ['mrk_naukenjerai', 'Naukenjerai', -8.4352, 140.4706, 'pantai', 'Kondo|Tomerau|Tomer|Onggaya'],
      ['mrk_muting', 'Muting', -8.4884, 140.2869, 'pantai', 'Waan|Selauw|Kolam|Boha|Pachas|Muting|Wan Wai Bob|Afkab Makmur|Andaito|Elanggol Jaya|Sigabel|Sed Agung'],
      ['mrk_eligobel', 'Eligobel', -8.592, 140.501, 'pantai', 'Tanaas|Sipias|Enggal Jaya|Geriser|Metaat Makmur|Bupul Indah|Bouwer|Bunggay|Tof-Tof'],
      ['mrk_ulilin', 'Ulilin', -8.3284, 140.3942, 'pantai', 'Kumaaf|Nggayu|Kafyamke|Belbeland|Mandekman|Rawahayu|Kindiki|Selil|Kireli|Kandrakai|Baidub']
    ]),
    /* 2. Kab. Boven Digoel — 20 Distrik (105 Kampung/Kelurahan) */
    bovendigoel: bangun(P, 'Kab. Boven Digoel', [
      ['bvd_jair', 'Jair', -6.0978, 140.3381, 'mulus', 'Getentiri|Butiptiri|Anggai|Asiki|Miri'],
      ['bvd_subur', 'Subur', -6.0539, 140.2502, 'mulus', 'Kaisa|Bhakti / Wagai|Aiwat'],
      ['bvd_kia', 'Kia', -6.1875, 140.306, 'mulus', 'Metto|Ujungkia|Obinangge|Watemu|Kapohu'],
      ['bvd_mindiptana', 'Mindiptana', -6.0065, 140.3681, 'mulus', 'Epsembit|Umap|Imko|Anggumbit|Niyimbang|Andopbit|Tinggam|Osso|Kamka|Mindiptana|Wanggatkibi|Awayanka|Kakuna'],
      ['bvd_iniyandit', 'Iniyandit', -6.1222, 140.1602, 'mulus', 'Autriop|Ogenatan|Langgoan|Warik Toop|Tetop'],
      ['bvd_kombut', 'Kombut', -6.1864, 140.4373, 'mulus', 'Amuan|Mokbiran|Kawangtet|Kombut'],
      ['bvd_sesnuk', 'Sesnuk', -5.9143, 140.2488, 'mulus', 'Anggamburan|Amboran|Kanggup|Yomkondo'],
      ['bvd_mandobo', 'Mandobo', -6.1333, 140.2797, 'mulus', 'Ampera|Persatuan|Mawan|Sokanggo|Mariam'],
      ['bvd_fofi', 'Fofi', -6.0755, 140.3592, 'mulus', 'Bangun|Sadar|Makmur|Hamkhu|Hello|Domo|Sohokanggo|Navini'],
      ['bvd_arimop', 'Arimop', -6.0635, 140.2149, 'mulus', 'Patriot|Ginggimob|Maju|Bukit|Arimbit|Aroa'],
      ['bvd_kouh', 'Kouh', -6.202, 140.3468, 'mulus', 'Jair|Mandobo|Kouh'],
      ['bvd_bomakia', 'Bomakia', -5.9642, 140.34, 'mulus', 'Somi|Bomakia I|Bomakia Ii|Aifo|Uni'],
      ['bvd_firiwage', 'Firiwage', -6.1805, 140.1553, 'mulus', 'Firiwage|Karuwage|Waliburu|Kabuwage'],
      ['bvd_manggelum', 'Manggelum', -6.1386, 140.4837, 'mulus', 'Manggelum|Mangga Tiga|Kewam|Bayanggop|Gaguop|Burunggop'],
      ['bvd_yaniruma', 'Yaniruma', -6.0651, 140.2751, 'mulus', 'Fefero|Yaniruma|Manggemahe'],
      ['bvd_kawagit', 'Kawagit', -6.1623, 140.2897, 'mulus', 'Biwage 2|Biwage 1|Kombai|Niop|Kawagit|Wanggom'],
      ['bvd_kombay', 'Kombay', -6.0398, 140.3669, 'mulus', 'Wanggemalo|Dema|Ugo|Yafufla|Sinimburu'],
      ['bvd_waropko', 'Waropko', -6.093, 140.1832, 'mulus', 'Winiktit|Kanggewot|Upyetetko|Waropko|Wombon|Upkim|Ikcan'],
      ['bvd_ambatkwi', 'Ambatkwi', -6.1966, 140.3973, 'mulus', 'Anyumka|Nyum / Awaken|Kolopkam|Arimbit'],
      ['bvd_ninati', 'Ninati', -5.933, 140.2905, 'mulus', 'Ninati|Kawaktetbut|Tembutka|Timka']
    ]),
    /* 3. Kab. Mappi — 15 Distrik (149 Kampung/Kelurahan) */
    mappi: bangun(P, 'Kab. Mappi', [
      ['mpp_nambiomanbapai', 'Nambioman Bapai', -6.54, 139.36, 'pantai', 'Wagin|Linggua|Yatan|Katan|Monana|Waman|Koba|Kogoyaman|Ima|Agham|Magabak|Ghanu|Warume'],
      ['mpp_minyamur', 'Minyamur', -6.4961, 139.2721, 'pantai', 'Kabe|Sumur Aman|Kofar|Komru|Taragae|Upin|Khaumi|Atti|Kayagae|Pano|Kogir'],
      ['mpp_edera', 'Edera', -6.6297, 139.3279, 'pantai', 'Yodom|Banamepe|Bade|Isyaman|Gimikia|Geturki'],
      ['mpp_venaha', 'Venaha', -6.4487, 139.39, 'pantai', 'Sahapikia|Yibin|Harapan|Pies|Mopio|Sien|Getiyo'],
      ['mpp_syahcame', 'Syahcame', -6.5644, 139.1821, 'pantai', 'Homilikia|Kobeta|Asset|Osso|Bosma|Ogoto'],
      ['mpp_bamgi', 'Bamgi', -6.6286, 139.4592, 'pantai', 'Yeloba|Konebi|Sibi|Tagaimon Siwo|Tagaimon Korame'],
      ['mpp_yakomi', 'Yakomi', -6.3565, 139.2707, 'pantai', 'Amk|Yame|Benggo|Kokoya|Mulya / Borobaha|Ogorito'],
      ['mpp_obaa', 'Obaa', -6.5755, 139.3016, 'pantai', 'Mappi Bawah|Wanggate|Kadam/oyim|Piai|Kogo|Soba|Dagimon|Kepi|Obaa|Tokom|Muin|Rayam|Mairu|Gauda|Marbin|Harome|Yangpop|Paedam|Madu|Metim|Masin'],
      ['mpp_passue', 'Passue', -6.5177, 139.3811, 'pantai', 'Rimba Jaya / Gayu|Kaime|T A I M/pasue|Kotiak|Nohon|Kotup / Xotup|Tokompatu|Menya|Bagaram|Sepoh|Baitate|Afogoma'],
      ['mpp_haju', 'Haju', -6.5057, 139.2368, 'pantai', 'Pagai|Arare|Katage|Yagatsu|Sogophe|Wiyage|Tsemtaipim|Amagatsu|Atsipim|Okor|Warogom|Gairipim|Kaibusene|Kasima|Kaibu|Amenda|Amuro|Mani'],
      ['mpp_assue', 'Assue', -6.6442, 139.3687, 'pantai', 'Sigare|Kaitok|Homang|Jufo Kecil|Eci|Yame|Aboge|Kopi|Isage|Kiki|Khabu|Jufo Besar|Asaren|Chanani|Girimio|Haffo|Meda'],
      ['mpp_citakmitak', 'Citakmitak', -6.4064, 139.3619, 'pantai', 'Tamanim|Senggo|Abau|Kumasma|Womin|Bidneu'],
      ['mpp_kaibar', 'Kaibar', -6.6227, 139.1772, 'pantai', 'Fomu|Tiau|Binerbis|Amasu|Imembi|Tayau'],
      ['mpp_passuebawah', 'Passue Bawah', -6.5808, 139.5056, 'pantai', 'Wonggi|Busiri|Keta|Veta|Honya|Haku|Samarukie|Bifo'],
      ['mpp_tizain', 'Ti-Zain', -6.5073, 139.297, 'pantai', 'Sagis|Kumaban|Tugumau|Basman|Merokima|Pier|Tarwa']
    ]),
    /* 4. Kab. Asmat — 23 Distrik (206 Kampung/Kelurahan) */
    asmat: bangun(P, 'Kab. Asmat', [
      ['asm_pantaikasuari', 'Pantai Kasuari', -5.5417, 138.1733, 'pantai', 'Sanapai|Eseib|Bawor|Seramit|Yagamit|Yahui|Kamur|Hainam|Sarmafo'],
      ['asm_kopay', 'Kopay', -5.4978, 138.0854, 'pantai', 'Kawem|Airo Sapem|Kaipom|Hahare|Aikut|Senepit|Sanem|Sasime|Wagasu|Heiyaram'],
      ['asm_derkoumur', 'Der Koumur', -5.6314, 138.1412, 'pantai', 'Amkai|Yamkap|Amaru|Amkum|Erosaman|Amagais'],
      ['asm_safan', 'Safan', -5.4504, 138.2033, 'pantai', 'Tareo|Semendoro|Saman|Aworket|Primapun|Kairin|Bayun|Santambor|Yaptambor|Simsagar|Itersok'],
      ['asm_awyu', 'Awyu', -5.5661, 137.9954, 'pantai', 'Sohomane|Suagai|Sagare|Yefuwagi|Wagi'],
      ['asm_fayit', 'Fayit', -5.6303, 138.2725, 'pantai', 'Basim|Waras|Ocenep|Pirien|Biopis|Nanai (nanay)|Ais|Yawas|Kayarpis|Bakyor|Isar|Sayoa|Bora'],
      ['asm_aswi', 'Aswi', -5.3582, 138.084, 'pantai', 'Piramat|Bawos|Bagair|Tauro|Kagas|Wiyar|Amaita|Akan Tapak|Mapane|Ainamsato'],
      ['asm_atsy', 'Atsy', -5.5772, 138.1149, 'pantai', 'Ambisu|Yasiu/yaisu|Atsy|Amanamkai|Bipim|Bine|Sogoni|Bakasei|Cewewyamew'],
      ['asm_sirets', 'Sirets', -5.5194, 138.1944, 'pantai', 'Waganu|Fos|Awok|Kaimo|Yausakor|Damen|Biwar Darat|Sakor'],
      ['asm_ayip', 'Ayip', -5.5074, 138.0501, 'pantai', 'Comoro|Kawet|Mausi'],
      ['asm_bectbamu', 'Bectbamu', -5.6459, 138.182, 'pantai', 'Omanasep|Warkai|You|Biwar Laut|Atambuts|Pirpis'],
      ['asm_suator', 'Suator', -5.4081, 138.1752, 'pantai', 'Jinak|Wowi|Karbis|Bubis|Binam|Burbis|Waganu Dua|Sorai|Wagabus|Emnam'],
      ['asm_kolfbraza', 'Kolf Braza', -5.6244, 137.9905, 'pantai', 'Binamzain|Pirabanak|Woutu Braza|Patippi|Woutu Kolof|Sipanap|Pepera|Ulakin|Waijens|Butukatnau|Auban|Kapayap I|Kapayap Ii'],
      ['asm_joutu', 'Joutu', -5.5825, 138.3189, 'pantai', 'Daikot|Somnak|Dekamer|Vakam|Wabak|Vakam Dua|Bor'],
      ['asm_korowaybuluanop', 'Koroway Buluanop', -5.509, 138.1103, 'pantai', 'Mabul|Ayak|Banum|Ujung Batu|Nagatun|Amakot|Kapayap Iii'],
      ['asm_akat', 'Akat', -5.6062, 138.1249, 'pantai', 'Ayam / Akat|Manep|Beco|Yuni|Betkuar|Waw Cesaw|Bayiw Pinam|Jewes Doar|Fakan|Simini'],
      ['asm_jetsy', 'Jetsy', -5.4837, 138.2021, 'pantai', 'Sesakam|Amborep|Pau|Akamar|Birak|Katew|Dawer'],
      ['asm_agats', 'Agats', -5.5369, 138.0184, 'kota', 'Beriten|Yomoth|Asuwetsy|Bis Agats|Bismam|Mbait|Bou|Kaye|Saw'],
      ['asm_sawaerma', 'Sawa Erma', -5.6405, 138.2325, 'pantai', 'Erma|Sona|Sawa|Pupis|Agani|Sauti|Mumugu Ii'],
      ['asm_surusuru', 'Suru-Suru', -5.3769, 138.1257, 'pantai', 'Tomor|Jifak|Tii|Sagapu|Jesenko|Koba|Dumaten|Hom-Hom|Ajin|Korobuk|Katalina|Obio|Salbik|Linduk|Besika|Laluk|Kebikduk|Hulam|Walase|Berimono|Asgun'],
      ['asm_unirsirau', 'Unir Sirau', -5.6876, 138.0116, 'pantai', 'Komor|Warer|Ayir|Paar|Amor|Berip|Jipawer|Abamu'],
      ['asm_joerat', 'Joerat', -5.5364, 138.1729, 'pantai', 'Yeni|Yamas|Omor|Onavai|Yufri|Yaun'],
      ['asm_pulautiga', 'Pulau Tiga', -5.5046, 138.0799, 'pantai', 'Weo|As|Atat|Kapi|Nakai|Aou|Esmapan|Eroko|Yakapis|Fumeiripits|Aoap']
    ])
  };

  var PENDUDUK = {
    merauke: 234500,
    bovendigoel: 66500,
    mappi: 110500,
    asmat: 112500
  };

  var KORIDOR = {
    trans_papua_merauke_bovendigoel: {
      nama: 'Koridor Trans-Papua Selatan (Merauke – Sota – Tanah Merah / Boven Digoel)',
      rute: 'Kota Merauke – Pos Lintas Batas Sota (RI–PNG) – Tanah Merah (Boven Digoel) – Oksibil',
      panjangKm: 425,
      utama: 'Jalur darat utama di ujung timur Nusantara penghubung Merauke dan pedalaman Boven Digoel'
    },
    pesisir_selatan_mappi_asmat: {
      nama: 'Koridor Sungai & Pesisir Selatan (Merauke – Kepi/Mappi – Agats/Asmat – Timika)',
      rute: 'Pelabuhan Merauke – Kepi (Mappi) – Agats (Asmat) – Pelabuhan Pomako (Timika)',
      panjangKm: 460,
      utama: 'Jalur pelayaran sungai & pesisir rawa selatan Papua yang dikenal sebagai Kota Seribu Papan (Asmat)'
    }
  };

  var MASJID = {
    merauke: [
      { nama: 'Masjid Raya Al-Aqsha Merauke', kota: 'Kab. Merauke', kec: 'Merauke', ket: 'Masjid raya termegah di ujung paling timur Indonesia, Ibu Kota Papua Selatan' },
      { nama: 'Masjid Agung Darussalam Tanah Merah', kota: 'Kab. Boven Digoel', kec: 'Mandobo', ket: 'Masjid utama di Kota Tanah Merah, Boven Digoel' },
      { nama: 'Masjid Agung An-Nur Agats', kota: 'Kab. Asmat', kec: 'Agats', ket: 'Masjid utama berdiri di atas konstruksi panggung kayu khas Kota Agats' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('papuaselatan', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'papuaselatan', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
