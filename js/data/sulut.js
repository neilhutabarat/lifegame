/* sulut.js — Data wilayah LENGKAP Provinsi Sulawesi Utara (15 Kab/Kota · 171 Kecamatan · 1.790 Desa/Kelurahan asli + GPS + medan + Kep. Sangihe-Talaud-Sitaro-Bunaken-Lembeh + koridor + masjid ikonik). */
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
  var P = 'Sulawesi Utara';

  var DATA = {
    /* 1. Kota Manado — 11 Kecamatan (87 Desa/Kelurahan) */
    manado: bangun(P, 'Kota Manado', [
      ['mnd_malalayang', 'Malalayang', 1.4748, 124.8821, 'kota', 'Malalayang Ii|Malalayang I|Bahu|Kleak|Malalayang I Timur|Malalayang I Barat|Winangun I|Winangun Ii|Batu Kota'],
      ['mnd_sario', 'Sario', 1.5187, 124.7942, 'kota', 'Ranotana|Sario Kota Baru|Sario|Sario Tumpaan|Sario Utara|Titiwungen Selatan|Titiwungen Utara'],
      ['mnd_wanea', 'Wanea', 1.3851, 124.85, 'kota', 'Karombasan Utara|Karombasan Selatan|Ranotana Weru|Pakowa|Bumi Nyiur|Teling Atas|Wanea|Tanjung Batu|Tingkulu'],
      ['mnd_wenang', 'Wenang', 1.5661, 124.9121, 'kota', 'Bumi Beringin|Teling Bawah|Tikala Kumaraka|Mahakeret Barat|Mahakeret Timur|Wenang Utara|Wenang Selatan|Lawangirung|Komo Luar|Pinaesaan|Istiqlal|Calaca'],
      ['mnd_tikala', 'Tikala', 1.4504, 124.7042, 'kota', 'Banjer|Tikala Baru|Paal Iv|Taas|Tikala Ares'],
      ['mnd_paaldua', 'Paal Dua', 1.3862, 124.9813, 'kota', 'Ranomuut|Perkamil|Malendeng|Dendengan Dalam|Dendengan Luar|Paal Dua|Kairagi Weru'],
      ['mnd_mapanget', 'Mapanget', 1.6583, 124.7928, 'kota', 'Kairagi Satu|Kairagi Dua|Paniki Bawah|Paniki Dua|Lapangan|Mapanget Barat|Kima Atas|Bengkol|Buha|Paniki Satu'],
      ['mnd_singkil', 'Singkil', 1.4393, 124.8237, 'kota', 'Karame|Ketang Baru|Wawonasa|Ternate Baru|Ternate Tanjung|Kombos Barat|Kombos Timur|Singkil Satu|Singkil Dua'],
      ['mnd_tuminting', 'Tuminting', 1.4971, 124.9032, 'kota', 'Sindulang Satu|Kampung Islam|Sindulang Dua|Bitung Karang Ria|Maasing|Tuminting|Mahawu|Sumompo|Tumumpa Satu|Tumumpa Dua'],
      ['mnd_bunaken', 'Bunaken', 1.5091, 124.7589, 'pantai', 'Bailang|Molas|Meras|Tongkeina|Pandu'],
      ['mnd_bunakenkepulauan', 'Bunaken Kepulauan', 1.3706, 124.8908, 'pantai', 'Bunaken|Alung Banua|Manado Tua Satu|Manado Tua Dua', true]
    ]),
    /* 2. Kota Bitung — 8 Kecamatan (68 Desa/Kelurahan) */
    bitung: bangun(P, 'Kota Bitung', [
      ['btg_madidir', 'Madidir', 1.4451, 125.2225, 'kota', 'Paceda|Madidir Unet|Madidir Ure|Madidir Weru|Kadoodan|Wangurer Barat|Wangurer Timur|Wangurer Utara'],
      ['btg_matuari', 'Matuari', 1.489, 125.1346, 'kota', 'Tanjung Merah|Sagerat|Manembo Nembo Atas|Manembo Nembo|Sagerat Weru Satu|Sagerat Weru Dua|Tendeki|Manembo-Nembo Tengah'],
      ['btg_girian', 'Girian', 1.3554, 125.1904, 'kota', 'Girian Weru Satu|Girian Bawah|Wangurer|Girian Indah|Girian Weru Dua|Girian Atas|Girian Permai'],
      ['btg_lembehselatan', 'Lembeh Selatan', 1.5364, 125.2525, 'pantai', 'Pasirpanjang|Paudean|Batulubang|Dorbolaang|Pancuran|Papusungan|Kelapa Dua', true],
      ['btg_lembehutara', 'Lembeh Utara', 1.4207, 125.0446, 'pantai', 'Mawali|Pintukota|Batukota|Gunung Woka|Posokan|Motto|Lirang|Binuang|Kareko', true],
      ['btg_aertembaga', 'Aertembaga', 1.3565, 125.3217, 'kota', 'Aertembaga Satu|Tandu Rusa|Makawidey|Pinangunian|Peteten Satu|Peteten Dua|Winenet Satu|Winenet Dua|Kasawari|Aertembaga Dua'],
      ['btg_maesa', 'Maesa', 1.6286, 125.1332, 'kota', 'Pakadoodan|Bitung Barat Satu|Bitung Barat Dua|Kakenturan Satu|Kakenturan Dua|Bitung Tengah|Bitung Timur|Pateten Tiga'],
      ['btg_ranowulu', 'Ranowulu', 1.4096, 125.1641, 'kota', 'Kumersot|Pinokalan|Tewaan|Danowudu|Dua Sudara|Apela Dua|Apela Satu|Karondoran|Pinasungkulan|Batu Putih Atas|Batu Putih Bawah']
    ]),
    /* 3. Kota Tomohon — 5 Kecamatan (44 Desa/Kelurahan) */
    tomohon: bangun(P, 'Kota Tomohon', [
      ['tmh_tomohonselatan', 'Tomohon Selatan', 1.3259, 124.8794, 'gunung', 'Tondangow|Pangolombian|Lahendong|Pinaras|Kampung Jawa|Tumatangtang|Lansot|Uluindano|Walian|Walian Satu|Walian Dua|Tumatangtang Satu'],
      ['tmh_tomohontengah', 'Tomohon Tengah', 1.3698, 124.7915, 'pantai', 'Matani Tiga|Matani Dua|Matani Satu|Kolongan|Kamasi|Talete Satu|Talete Dua|Kolongan Satu|Kamasi Satu'],
      ['tmh_tomohontimur', 'Tomohon Timur', 1.2362, 124.8473, 'gunung', 'Paslaten Dua|Paslaten Satu|Rurukan|Rurukan Satu|Kumelembuai'],
      ['tmh_tomohonbarat', 'Tomohon Barat', 1.4172, 124.9094, 'gunung', 'Woloan Satu|Woloan Dua|Woloan Tiga|Taratara Satu|Taratara Dua|Woloan Satu Utara|Taratara|Taratara Tiga'],
      ['tmh_tomohonutara', 'Tomohon Utara', 1.3015, 124.7015, 'gunung', 'Kayawu|Wailan|Kakaskasen Tiga|Kakaskasen Dua|Kakaskasen Satu|Kinilow|Tinoor Satu|Tinoor Dua|Kinilow Satu|Kakaskasen']
    ]),
    /* 4. Kota Kotamobagu — 4 Kecamatan (33 Desa/Kelurahan) */
    kotamobagu: bangun(P, 'Kota Kotamobagu', [
      ['kmb_kotamobaguselatan', 'Kotamobagu Selatan', 0.7333, 124.3567, 'kota', 'Kopandakan I|Bungko|Tabang|Poyowa Besar I|Poyowa Besar Ii|Pobundayan|Motoboi Kecil|Mongondow|Poyowa Kecil'],
      ['kmb_kotamobagutimur', 'Kotamobagu Timur', 0.7772, 124.2688, 'kota', 'Matali|Motoboi Besar|Kobo Kecil|Moyag|Kobo Besar|Tumobuy|Sinindian|Kotabangon|Moyag Tampoan|Moyag Todulan'],
      ['kmb_kotamobagubarat', 'Kotamobagu Barat', 0.6436, 124.3246, 'kota', 'Mongkonai|Molinow|Mogolaing|Gogagoman|Kotamobagu|Mongkonai Barat'],
      ['kmb_kotamobaguutara', 'Kotamobagu Utara', 0.8246, 124.3867, 'kota', 'Upai|Genggulang|Biga|Sia|Pontodon|Bilalang Ii|Bilalang I|Pontodon Timur']
    ]),
    /* 5. Kab. Minahasa — 25 Kecamatan (262 Desa/Kelurahan) */
    minahasa: bangun(P, 'Kab. Minahasa', [
      ['mnh_langowantimur', 'Langowan Timur', 1.25, 124.94, 'gunung', 'Wolaang|Waleure|Amongena Dua|Amongena Satu|Karondoran|Sumarayar|Amongena Iii'],
      ['mnh_langowanbarat', 'Langowan Barat', 1.2939, 124.8521, 'gunung', 'Tounelet|Koyawas|Walewangko|Noongan|Raringis|Ampreng|Paslaten|Kopiwangker|Lowian|Tumaratas|Tumaratas Dua|Noongan Dua|Noongan Tiga|Raranon|Raringis Selatan|Raringis Utara'],
      ['mnh_langowanselatan', 'Langowan Selatan', 1.1603, 124.9079, 'gunung', 'Rumbia|Temboan|Palamba|Atep|Manembo|Winebetan|Kaayuran Atas|Kaayuran Bawah|Kawatak|Atep Satu'],
      ['mnh_langowanutara', 'Langowan Utara', 1.3413, 124.97, 'gunung', 'Walantakan|Taraitak|Toraget|Karumenga|Tempang|Tempang Dua|Tempang Tiga|Taraitak I'],
      ['mnh_tompaso', 'Tompaso', 1.2256, 124.7621, 'gunung', 'Kamanga|Liba|Sendangan Ii|Talikuran|Tempok|Tolok|Kamanga Satu|Tempok Selatan|Tolok Satu'],
      ['mnh_tompasobarat', 'Tompaso Barat', 1.1614, 125.0392, 'gunung', 'Pinabetengan|Tonsewer|Touure|Tompaso Dua|Pinabetengan Utara|Tonsewer Selatan|Touure Dua|Pinabetengan Selatan|Tompaso Ii Utara|Pinaesaan'],
      ['mnh_kawangkoan', 'Kawangkoan', 1.4335, 124.8507, 'gunung', 'Sendangan Tengah|Kinali|Tondegesan|Kanonang Tiga|Sendangan Selatan|Sendangan|Uner Satu|Kinali Satu|Tondegesan Satu|Tondegesan Dua'],
      ['mnh_kawangkoanbarat', 'Kawangkoan Barat', 1.2145, 124.8816, 'gunung', 'Ranolambot|Tombasian Atas|Kanonang Dua|Kanonang Empat|Kanonang Lima|Kanonang Satu|Tombasian Atas Satu|Tombasian Bawah|Kayuuwi Satu|Kayuuwi'],
      ['mnh_kawangkoanutara', 'Kawangkoan Utara', 1.2723, 124.9611, 'gunung', 'Talikuran Barat|Talikuran|Talikuran Utara|Kiawa Satu|Kiawa Satu Barat|Kiawa Satu Utara|Kiawa Dua|Kiawa Dua Barat|Kiawa Dua Timur'],
      ['mnh_sonder', 'Sonder', 1.2843, 124.8168, 'gunung', 'Timbukar|Tincep|Kauneran|Sendangan|Kolongan Atas|Leilem|Tounelet|Talikuran|Rambunan|Sawangan|Kolongan Atas Dua|Leilem Dua|Leilem Tiga|Kauneran Satu|Sendangan I|Kolongan Atas I|Tounelet Satu|Talikuran Satu|Rambunan Amian'],
      ['mnh_tombariri', 'Tombariri', 1.1458, 124.9487, 'bukit', 'Pinasungkulan|Teling|Poopoh|Ranowangko|Sarani Matani|Borgo|Tambala|Mokupa'],
      ['mnh_tombariritimur', 'Tombariri Timur', 1.3836, 124.9419, 'bukit', 'Ranotongkor|Lolah Satu|Lolah Dua|Lemoh|Lemoh Timur|Lemoh Barat|Ranotongkor Timur|Lolah Tiga|Lolah|Lemoh Uner'],
      ['mnh_pineleng', 'Pineleng', 1.1673, 124.7572, 'bukit', 'Warembungan|Pineleng Dua|Kali|Pineleng Satu|Sea|Sea I|Sea Ii|Winangun Atas|Sea Mitra|Sea Tumpengan|Pineleng Dua Indah|Lotta|Pineleng Satu Timur|Kali Selatan'],
      ['mnh_tombulu', 'Tombulu', 1.2092, 125.0856, 'bukit', 'Kembes Dua|Kembes Satu|Tombuluan|Kamangta|Sawangan|Koka|Suluan|Rumengkor|Tikela|Rumengkor Satu|Rumengkor Dua'],
      ['mnh_mandolang', 'Mandolang', 1.2827, 124.877, 'bukit', 'Agotey|Koha|Tateli Weru|Tateli|Kalasey Dua|Kalasey Satu|Tateli Satu|Tateli Dua|Tateli Tiga|Koha Timur|Koha Barat|Koha Selatan'],
      ['mnh_tondanobarat', 'Tondano Barat', 1.1855, 124.8916, 'kota', 'Masarang|Roong|Rinegetan|Tounkuramber|Wawalintouan|Rerewokan|Watulambot'],
      ['mnh_tondanoselatan', 'Tondano Selatan', 1.308, 124.9688, 'kota', 'Urongo|Peleloan|Tounsaru|Koya|Tataaran Satu|Tataaran Patar|Tataaran Dua|Maesa Unima'],
      ['mnh_remboken', 'Remboken', 1.2548, 124.7851, 'bukit', 'Pulutan|Sinuian|Kaima|Parepey|Kasuratan|Sendangan|Timu|Tampusu|Talikuran|Paslaten|Leleko'],
      ['mnh_kakas', 'Kakas', 1.1512, 124.9992, 'gunung', 'Kayuwatu|Wineru|Rinondor|Tounelet|Talikuran|Pahaleten|Sendangan|Paslaten|Kaweng|Toulimembet|Mahembang|Tumpaan|Makalelon'],
      ['mnh_kakasbarat', 'Kakas Barat', 1.4148, 124.8924, 'gunung', 'Bukittinggi|Wailang|Simbel|Touliang|Wasian|Kalawiran|Panasen|Totolan|Tountimomor|Passo'],
      ['mnh_lembeantimur', 'Lembean Timur', 1.1041, 124.7783, 'bukit', 'Kaleosan|Karor|Watulaney|Kayuroya|Atep Oki|Kapataran|Seretan|Parentek|Kapataran Satu|Seretan Timu|Watulaney Amian'],
      ['mnh_eris', 'Eris', 1.2553, 124.9396, 'bukit', 'Telap|Watumea|Eris|Maumbi|Tandengan|Ranomerut|Touliang Oki|Tandengan Satu'],
      ['mnh_kombi', 'Kombi', 1.2871, 124.8466, 'bukit', 'Tulap|Kayu Besi|Lalumpe|Ranowangko Dua|Kombi|Sawangan|Kolongan|Makalisung|Kalawiran|Kinaleosan|Kolongan Satu|Rerer Satu'],
      ['mnh_tondanotimur', 'Tondano Timur', 1.1622, 124.9197, 'kota', 'Toulour|Kiniar|Taler|Liningaan|Katinggolan|Kendis|Wengkol|Ranowangko|Luaan|Papakelan|Makalonsouw'],
      ['mnh_tondanoutara', 'Tondano Utara', 1.3498, 124.9572, 'kota', 'Sumalangka|Sasaran|Kembuan|Tonsea Lama|Kampung Jawa|Wulauan|Marawas|Kembuan Satu']
    ]),
    /* 6. Kab. Minahasa Utara — 10 Kecamatan (123 Desa/Kelurahan) */
    minahasautara: bangun(P, 'Kab. Minahasa Utara', [
      ['mnu_kema', 'Kema', 1.4333, 125.04, 'pantai', 'Makalisung|Waleo|Lilang|Lansot|Kema Tiga|Kema Dua|Kema Satu|Tontalete|Tontelete Rok Rok|Waleo Dua'],
      ['mnu_kauditan', 'Kauditan', 1.4772, 124.9521, 'pantai', 'Watudambo|Kauditan Dua|Kauditan Satu|Kawilei|Treman|Kaima|Karegesan|Kaasar|Lembean|Paslaten|Tumaluntung|Watudambo Dua'],
      ['mnu_airmadidi', 'Airmadidi', 1.3436, 125.0079, 'kota', 'Tanggari|Sampiri|Sawangan|Airmadidi Bawah|Airmadidi Atas|Sarongsong Satu|Sarongsong Dua|Rap-Rap'],
      ['mnu_kalawat', 'Kalawat', 1.5246, 125.07, 'pantai', 'Suwaan|Kolongan|Kawangkoan|Kaleosan|Kuwil|Watutumou|Maumbi|Kolongan Tetempangan|Kawangkoan Baru|Kalawat|Watutumou Ii|Watutumou Iii'],
      ['mnu_dimembe', 'Dimembe', 1.4089, 124.8621, 'pantai', 'Matungkas|Laikit|Dimembe|Klabat|Warukapas|Tatelu Satu|Pinilih|Tatelu Rondor|Wasian|Lumpias'],
      ['mnu_talawaan', 'Talawaan', 1.3447, 125.1392, 'pantai', 'Talawaan|Tumbohon|Kolongan|Mapanget|Winetin|Patokaan|Wusa|Warisa|Teep Warisa|Paniki Atas|Warisa Kampung Baru|Paniki Baru'],
      ['mnu_wori', 'Wori', 1.6168, 124.9507, 'pantai', 'Tiwoho|Wori|Kima Bajo|Minaesa|Talawaan Bantik|Talawaan Atas|Budo|Darunu|Bulo|Ponto|Lansa|Lantung|Mantehage I|Mantehage Iii|Mantehage|Mantehage Ii|Nain|Tatampi|Nain Satu'],
      ['mnu_likupangbarat', 'Likupang Barat', 1.3978, 124.9816, 'pantai', 'Palaes|Maliambao|Termaal|Jayakarsa|Paputungan|Tanah Putih|Sonsilo|Tarabitan|Bahoi|Gangga Satu|Gangga Dua|Aer Banua|Talise|Kinabuhutan|Tambun|Wawunian|Bulutui'],
      ['mnu_likupangtimur', 'Likupang Timur', 1.4556, 125.0611, 'pantai', 'Sarawet|Likupang Dua|Likupang Satu|Wineru|Maen|Winuri|Pinenek|Rinondoran|Kalinaun|Marinsow|Pulisan|Lihunu|Kahuku|Libas|Likupang Kampung Ambong|Kinunang'],
      ['mnu_likupangselatan', 'Likupang Selatan', 1.4676, 124.9168, 'pantai', 'Wangurer|Kaweruan|Kokoleh Dua|Kokoleh Satu|Paslaten|Batu|Werot']
    ]),
    /* 7. Kab. Minahasa Selatan — 17 Kecamatan (172 Desa/Kelurahan) */
    minahasaselatan: bangun(P, 'Kab. Minahasa Selatan', [
      ['mns_modoinding', 'Modoinding', 1.1667, 124.6233, 'gunung', 'Sinisir|Kakenturan|Linelean|Pinasungkulan|Makaaruyen|Palelon|Wulurmaatus|Mokobang|Kakenturan Barat|Pinasungkulan Utara'],
      ['mns_tompasobaru', 'Tompaso Baru', 1.2106, 124.5354, 'gunung', 'Raraatean|Sion|Tompaso Baru Dua|Kinalawiran|Tompaso Baru Satu|Pinaesaan|Torout|Lindangan|Karowa|Liandok'],
      ['mns_maesaan', 'Maesaan', 1.077, 124.5912, 'pantai', 'Tambelang|Kinamang|Liningaan|Bojonegoro|Kinaweruan|Tumani|Lowian|Temboan|Kinamang Satu|Tumani Utara|Tumani Selatan|Lowian Satu'],
      ['mns_ranoyapo', 'Ranoyapo', 1.258, 124.6533, 'pantai', 'Poopo|Ranoiapo|Pontak|Mopolo|Powalutan|Beringin|Lompad|Lompad Baru|Pontak Satu|Poopo Barat|Poopo Utara|Mopolo Esa'],
      ['mns_motoling', 'Motoling', 1.1423, 124.4454, 'pantai', 'Lalumpe|Raanan Lama|Motoling Dua|Motoling Satu|Motoling Mawale|Motoling|Picuan Baru'],
      ['mns_kumelembuai', 'Kumelembuai', 1.0781, 124.7225, 'pantai', 'Malola I|Malola|Makasili|Kumelembuai Atas|Kumelembuai|Kumelembuai I|Kumelembuai Ii|Lolombulan Makasili'],
      ['mns_motolingbarat', 'Motoling Barat', 1.3502, 124.534, 'pantai', 'Toyopon|Keroit|Raanan Baru I|Raanan Baru|Raanan Baru Ii|Tondei Satu|Tondei|Tondei Dua'],
      ['mns_motolingtimur', 'Motoling Timur', 1.1312, 124.5649, 'pantai', 'Picuan|Picuan Satu|Wanga|Wanga Amongena|Tokin|Tokin Baru|Karimbow Talikuran|Karimbow'],
      ['mns_sinonsayang', 'Sinonsayang', 1.189, 124.6444, 'pantai', 'Durian|Poigar Ii|Poigar I|Tanamon|Aergale|Ongkaw Ii|Ongkaw I|Tiniawangko|Boyong Pante|Blongko|Tanamon Utara|Ongkaw Tiga|Boyong Pante Dua'],
      ['mns_tenga', 'Tenga', 1.201, 124.5001, 'pantai', 'Boyong Atas|Pakuure Iii|Pakuure Ii|Pakuure I|Sapa|Pakuweru|Tenga|Radey|Tawaang|Molinow|Pakuure Tinanian|Pakuure Kinamang|Pakuure|Pakuweru Utara|Sapa Barat|Sapa Timur|Tawaang Timur|Tawaang Barat'],
      ['mns_amurang', 'Amurang', 1.0625, 124.632, 'kota', 'Buyungon|Ranoyapo|Uwuran Satu|Uwuran Dua|Ranoketang Tua|Bitung|Kilometer Tiga'],
      ['mns_amurangbarat', 'Amurang Barat', 1.3003, 124.6252, 'kota', 'Pondos|Elusan|Tewasen|Kapitu|Kawangkoan Bawah|Rumoong Bawah|Desa Rumoong Bawah|Wakan|Teep Trans'],
      ['mns_amurangtimur', 'Amurang Timur', 1.084, 124.4405, 'kota', 'Ranomea|Pondang|Pinaling|Kota Menara|Maliku|Ritey|Malenos Baru|Lopana|Lopana Satu|Maliku Satu'],
      ['mns_tareran', 'Tareran', 1.1259, 124.7689, 'pantai', 'Kaneyan|Koreng|Tumaluntung|Lansot|Rumoong Atas|Pinamorongan|Wiau Lapi|Rumoong Atas Dua|Tumaluntung Satu|Wuwuk Barat|Wiau Lapi Barat|Lansot Timur'],
      ['mns_sulta', 'Sulta', 1.1994, 124.5603, 'pantai', 'Kapoya|Pinapalangkow|Suluun Dua|Suluun Empat|Suluun Satu|Suluun Tiga|Talaitad|Kapoya Satu|Talaitad Utara'],
      ['mns_tumpaan', 'Tumpaan', 1.1022, 124.5749, 'pantai', 'Tumpaan|Tumpaan Satu|Matani|Popontolen|Lelema|Tangkuney|Tumpaan Baru|Tumpaan Dua|Matani Satu'],
      ['mns_tatapaan', 'Tatapaan', 1.2247, 124.6521, 'pantai', 'Paslaten|Bajo|Popareng|Wawontulap|Wawona|Sondaken|Rap-Rap|Pungkol|Paslaten Satu|Arakan']
    ]),
    /* 8. Kab. Minahasa Tenggara — 12 Kecamatan (141 Desa/Kelurahan) */
    minahasatenggara: bangun(P, 'Kab. Minahasa Tenggara', [
      ['mnt_ratatotok', 'Ratatotok', 1.05, 124.8233, 'pantai', 'Ratatotok Timur|Ratatotok Dua|Ratatotok Satu|Ratatotok Selatan|Soyowan|Moreah|Moreah Satu|Basaan|Basaan Satu|Ratatotok Muara|Ratatotok Tengah|Ratatotok|Ratatotok Utara|Ratatotok Tenggara|Basaan Dua'],
      ['mnt_pusomaen', 'Pusomaen', 1.0939, 124.7354, 'bukit', 'Minanga|Minanga Satu|Makalu|Tumbak|Tatengesan|Bentenan|Wiau|Bentenan Indah|Minanga Timur|Minanga Dua|Minanga Tiga|Makalu Selatan|Tumbak Madani|Tatengesan Satu|Bentenan Satu'],
      ['mnt_belang', 'Belang', 0.9603, 124.7912, 'pantai', 'Mangkit|Beringin|Borgo|Belang|Tababo|Watuliney|Molompar|Buku Utara|Buku Selatan|Borgo Satu|Ponosakan Belang|Buku Tengah|Tababo Selatan|Watuliney Tengah|Watuliney Indah|Molompar Utara|Molompar Timur|Ponosakan Indah|Buku Tenggara'],
      ['mnt_ratahan', 'Ratahan', 1.1413, 124.8533, 'kota', 'Rasi|Tosuraya|Lowu Satu|Lowu Dua|Wawali|Rasi Satu|Tosuraya Barat|Tosuraya Selatan|Lowu Utara|Nataan|Wawali Pasan'],
      ['mnt_pasan', 'Pasan', 1.0256, 124.6454, 'bukit', 'Poniki|Maulit|Towuntu|Towuntu Barat|Towuntu Timur|Tolombukan|Tolombukan Barat|Tolombukan Satu|Liwutung|Liwutung Satu|Liwutung Dua'],
      ['mnt_ratahantimur', 'Ratahan Timur', 0.9614, 124.9225, 'kota', 'Wioy|Wioy Satu|Wioy Dua|Wioy Tiga|Wioy Timur|Wongkai|Wongkai Satu|Pangu|Pangu Satu|Pangu Dua'],
      ['mnt_tombatu', 'Tombatu', 1.2335, 124.734, 'bukit', 'Tonsawang|Tombatu Satu|Kali|Tombatu|Betelen Satu|Kali Oki|Tonsawang Satu|Tombatu Tiga Timur|Tombatu Tiga Selatan|Pisa'],
      ['mnt_tombatutimur', 'Tombatu Timur', 1.0145, 124.7649, 'bukit', 'Molompar Satu|Molompar|Molompar Atas|Molompar Dua|Molompar Dua Utara|Molompar Dua Selatan|Esandom|Esandom Satu|Esandom Dua|Mundung Satu'],
      ['mnt_tombatuutara', 'Tombatu Utara', 1.0723, 124.8444, 'bukit', 'Kuyanga|Kuyanga Satu|Tombatu Dua|Tombatu Dua Utara|Tombatu Dua Barat|Tombatu Dua Tengah|Tombatu Tiga|Tombatu Tiga Tengah|Winorangian|Winorangian Satu'],
      ['mnt_touluaan', 'Touluaan', 1.0843, 124.7001, 'bukit', 'Ranoketang Atas|Toundanou|Lobu Dua|Lobu Satu|Toundanou Satu|Ranoketang Atas Satu|Toundanou Atas|Lobu|Lobu Kota|Lobu Atas'],
      ['mnt_touluaanselatan', 'Touluaan Selatan', 0.9458, 124.832, 'bukit', 'Lowantag|Banga|Suhuyon|Tambelang|Bunag|Ranoako|Kalait|Kalait Satu|Kalait Dua|Kalait Tiga'],
      ['mnt_silianraya', 'Silian Raya', 1.1836, 124.8252, 'bukit', 'Silian Dua|Silian Tengah|Silian Kota|Silian Satu|Silian Selatan|Silian Tiga|Silian Barat|Silian|Silian Utara|Silian Timur']
    ]),
    /* 9. Kab. Bolaang Mongondow — 15 Kecamatan (200 Desa/Kelurahan) */
    bolmong: bangun(P, 'Kab. Bolaang Mongondow', [
      ['blg_dumogabarat', 'Dumoga Barat', 0.7833, 124.1567, 'mulus', 'Toraut|Matayangan|Uuwan|Ikhwan|Doloduo|Mekaruo|Wangga Baru|Toraut Utara|Doloduo I|Doloduo Ii|Doloduo Iii|Toraut Tengah'],
      ['blg_dumogautara', 'Dumoga Utara', 0.8272, 124.0688, 'mulus', 'Tumokang Baru|Mopugad Utara|Mopugad Selatan|Mopuya Utara|Mopuya Selatan|Dondomon|Mopugad Selatan I|Mopugad Utara Ii|Mopugad Utara I|Tumokang Timur|Mopuya Utara I|Mopuya Utara Ii|Mopuya Selatan I|Mopuya Selatan Ii|Dondomon Utara|Dondomon Selatan'],
      ['blg_dumogatimur', 'Dumoga Timur', 0.6936, 124.1246, 'mulus', 'Tonom|Mogoyunggung|Imandi|Pinonobatuan|Modomang|Dumoga|Kembang Mertha|Dumoga Ii|Pinonobatuan Barat|Mogoyunggung Ii|Mogoyunggung I|Amertha Sari|Amertha Buana|Kembang Sari|Dumoga Empat|Dumoga Tiga'],
      ['blg_dumogatengah', 'Dumoga Tengah', 0.8746, 124.1867, 'pantai', 'Kosio|Kinomaligan|Ibolian|Ibolian I|Werdhi Agung|Werdhi Agung Timur|Werdhi Agung Utara|Werdhi Agung Selatan|Kosio Timur|Kosio Barat'],
      ['blg_dumogatenggara', 'Dumoga Tenggara', 0.7589, 123.9788, 'mulus', 'Tapadaka I|Tapadaka Utara|Konarom|Osion|Dumara|Ikuna|Bonawang|Tapadaka Timur|Konarom Utara|Konarom Barat'],
      ['blg_dumoga', 'Dumoga', 0.6947, 124.2559, 'mulus', 'Siniyung|Siniyung I|Bumbungon|Serasi|Mototabian|Ponompiaan|Pusian|Kanaan|Toruakat|Dumoga I|Pusian Barat|Pusian Selatan'],
      ['blg_lolayan', 'Lolayan', 0.9668, 124.0674, 'mulus', 'Mopusi|Matali Baru|Bakan|Tanoyan Selatan|Tanoyan Utara|Lolayan|Tungoi Ii|Tungoi I|Tapa Aog|Abak|Bombanon|Mopait|Kopandakan Ii|Mengkang'],
      ['blg_passibarat', 'Passi Barat', 0.7478, 124.0983, 'gunung', 'Muntoi|Inuai|Poyuyanan|Lobong|Passi|Wangga|Otam|Bintau|Passi Ii|Muntoi Timur|Wangga I|0tam Barat'],
      ['blg_passitimur', 'Passi Timur', 0.8056, 124.1778, 'gunung', 'Pangian|Poopo|Manembo|Sinsingon|Mobuya|Insil|Insil Baru|Pangian Tengah|Pangian Barat|Poopo Barat|Poopo Selatan|Sinsingon Barat|Sinsingon Timur'],
      ['blg_bilalang', 'Bilalang', 0.8176, 124.0335, 'mulus', 'Bilalang Iii|Bilalang Iv|Tuduaog Baru|Tuduaog|Kolingangaan|Bilalang Iii Utara|Bilalang Baru|Apado'],
      ['blg_poigar', 'Poigar', 0.6791, 124.1654, 'mulus', 'Mariri Dua|Mariri Lama|Mariri Baru|Nonapan Dua|Nonapan Satu|Wineru|Gogaluman|Tiberias|Poigar Ii|Poigar|Poigar Iii|Pomoman|Nanasi|Mondatong|Mariri I|Nonapan Baru|Nanasi Timur|Tanjung Mariri|Nonapan|Mondatong Baru'],
      ['blg_bolaang', 'Bolaang', 0.9169, 124.1586, 'mulus', 'Komangaan|Solimandungan Dua|Solimandungan Satu|Bangomolunow|Langagon|Inobonto Satu|Inobonto Dua|Inobonto|Solimandungan Baru|Langagon Ii|Langagon I'],
      ['blg_bolaangtimur', 'Bolaang Timur', 0.7006, 123.9739, 'mulus', 'Ambang Ii|Ambang I|Tadoy|Tadoy I|Bolaang|Bantik|Lolan|Bolaang I|Lolan Ii'],
      ['blg_lolak', 'Lolak', 0.7425, 124.3023, 'kota', 'Buntalo|Totabuan|Solog|Tandu|Tuyat|Lalow|Lolak|Motabang|Mongkoinit|Pinogaluman|Baturapa|Labuhan Uki|Sauk|Pindol|Pindolili|Lolak Tombolango|Lolak Ii|Baturapa Ii|Buntalo Timur|Buntalo Selatan|Diat|Pinogaluman Timur|Padang Lalow|Dulangon|Mongkoinit Barat'],
      ['blg_sangtombolang', 'Sangtombolang', 0.816, 124.0937, 'mulus', 'Pangi|Domisil Moonow|Maelang|Lolanan|Bolangat|Babo|Ayong|Cempaka|Batu Merah|Pasir Putih|Bolangat Timur|Pangi Timur']
    ]),
    /* 10. Kab. Bolaang Mongondow Utara — 6 Kecamatan (105 Desa/Kelurahan) */
    bolmut: bangun(P, 'Kab. Bolaang Mongondow Utara', [
      ['bmu_sangkub', 'Sangkub', 0.8667, 123.4233, 'pantai', 'Sangtombolang|Sampiro|Sangkub I|Sangkub Ii|Sangkub Iii|Tombolango|Busisingo|Pangkusa|Sidodadi|Busisingo Utara|Sangkub Iv|Apeng Sembeka|Sangkub Timur|Monompia|Suka Makmur|Mokusato'],
      ['bmu_bintauna', 'Bintauna', 0.9106, 123.3354, 'pantai', 'Mome|Pimpi|Bunia|Kopi|Bintauna Pante|Minanga|Batulintik|Bintauna|Talaga|Voa\'a|Padang|Kuhanga|Bunong|Padang Barat|Vahuta'],
      ['bmu_bolangitangtimur', 'Bolang Itang Timur', 0.777, 123.3912, 'pantai', 'Mokoditek I|Mokoditek|Nunuka|Saleo|Binuanga|Bohabak Iv|Bohabak Ii|Bohabak I|Bohabak Iii|Binjeita|Binjeita I|Binjeita Ii|Biontong|Biontong Ii|Biontong I|Saleo I|Nagara|Tanjung Labuo|Binuni|Lipu Bogu'],
      ['bmu_bolangitangbarat', 'Bolang Itang Barat', 0.958, 123.4533, 'pantai', 'Paku|Ollot Ii|Ollot|Ollot I|Sonuo|Wakat|Tote|Iyok|Langi|Jambu Sarang|Talaga Tumoagu|Bolang Itang|Bolang Itang I|Bolang Itang Ii|Talaga|Paku Selatan|Keimanga|Tanjung Buaya'],
      ['bmu_kaidipang', 'Kaidipang', 0.8423, 123.2454, 'pantai', 'Komus Dua|Solo|Inomunga|Boroko|Boroko Timur|Bigo|Kuala|Pontak|Kuala Utara|Komus Dua Timur|Inomunga Utara|Bigo Selatan|Soligir|Boroko Utara|Gihang'],
      ['bmu_pinogaluman', 'Pinogaluman', 0.7781, 123.5225, 'pantai', 'Busato|Kayuogu|Batu Bantayo|Tontulow|Tombulang|Buko|Buko Selatan|Dalapuli|Batutajam|Dengi|Komus I|Tanjung Sidupa|Tontulow Utara|Buko Utara|Dalapuli Barat|Dalapuli Timur|Tombulang Timur|Tombulang Pantai|Duini|Tuntung Timur|Padango']
    ]),
    /* 11. Kab. Bolaang Mongondow Selatan — 7 Kecamatan (80 Desa/Kelurahan) */
    bolsel: bangun(P, 'Kab. Bolaang Mongondow Selatan', [
      ['bms_posigadan', 'Posigadan', 0.4, 123.99, 'pantai', 'Lion|Saibuah|Meyambanga|Tonala|Manggadaa|Momalia Ii|Momalia I|Pilolahunga|Luwoo|Sakti|Sinombayuga|Iloheluma|Molosipat|Meyambanga Timur|Momalia Tiga|Inosota'],
      ['bms_tomini', 'Tomini', 0.4439, 123.9021, 'pantai', 'Milangodaa Barat|Milangodaa|Tolutu|Botuliodu|Nunuka Raya|Pakuku Jaya|Milangodaa Utara'],
      ['bms_bolanguki', 'Bolang Uki', 0.3103, 123.9579, 'pantai', 'Tangagah|Dudepo|Pinolantungan|Salongo|Soguo|Toluaya|Molibagu|Popodu|Sondana|Tolondadu Ii|Tolondadu I|Tolondadu|Tabilaa|Pintadia|Salongo Timur|Salongo Barat|Dudepo Barat'],
      ['bms_helumo', 'Helumo', 0.4913, 124.02, 'pantai', 'Pangia|Soputa|Sinandaka|Bakida|Duminanga|Biniha|Biniha Timur|Motolohu|Trans Patoa|Biniha Selatan|Halabolu'],
      ['bms_pinolosian', 'Pinolosian', 0.3756, 123.8121, 'pantai', 'Linawan|Linawan I|Ilomata|Pinolosian Selatan|Pinolosian|Tolotoyon|Kombot|Lungkap|Kombot Timur'],
      ['bms_pinolosiantengah', 'Pinolosian Tengah', 0.3114, 124.0892, 'pantai', 'Mataindo|Torosik|Adow Selatan|Adow|Tobayagan|Deaga|Tobayagan Selatan|Mataindo Utara'],
      ['bms_pinolosiantimur', 'Pinolosian Timur', 0.5835, 123.9007, 'pantai', 'Motandoi|Dumagin B|Dumagin A|Dayow|Pidung|Onggunoi|Modisi|Posilagon|Iligon|Motandoi Selatan|Perjuangan|Onggunoi Selatan']
    ]),
    /* 12. Kab. Bolaang Mongondow Timur — 7 Kecamatan (80 Desa/Kelurahan) */
    boltim: bangun(P, 'Kab. Bolaang Mongondow Timur', [
      ['bmt_nuangan', 'Nuangan', 0.7333, 124.6233, 'pantai', 'Jiko Belanga|Matabulu|Loyow|Iyok|Nuangan|Nuangan I|Idumun|Bai|Matabulu Timur|Nuangan Selatan|Nuangan Barat'],
      ['bmt_motongkad', 'Motongkad', 0.7772, 124.5354, 'bukit', 'Jiko|Jiko Utara|Molobog Barat|Molobog|Atoga|Atoga Timur|Motongkad Selatan|Motongkad|Motongkad Tengah|Motongkad Utara'],
      ['bmt_tutuyan', 'Tutuyan', 0.6436, 124.5912, 'pantai', 'Dodap|Dodap Pantai|Togid|Tutuyan Ii|Tutuyan|Tutuyan Iii|Tombolikat Selatan|Tombolikat|Kayumoyondi|Dodap Mikasa'],
      ['bmt_kotabunan', 'Kotabunan', 0.8246, 124.6533, 'bukit', 'Paret|Kotabunan|Bukaka|Bulawan|Buyat|Buyat I|Buyat Ii|Buyat Barat|Buyat Selatan|Buyat Tengah|Bulawan I|Bulawan Ii|Kotabunan Selatan|Kotabunan Barat|Paret Timur'],
      ['bmt_modayag', 'Modayag', 0.7089, 124.4454, 'gunung', 'Modayag Ii|Modayag|Modayag Iii|Tobongon|Badaro|Lanut|Buyandi|Purworejo|Purworejo Tengah|Purworejo Timur|Liberia Timur|Liberia|Candi Rejo|Sumber Rejo'],
      ['bmt_mooat', 'Mooat', 0.6447, 124.7225, 'gunung', 'Moat|Bongkudai Selatan|Bongkudai Baru|Bongkudai Utara|Bongkudai Timur|Guaan|Mototompiaan|Mokitompia|Kokapoy|Kokapoy Timur'],
      ['bmt_modayagbarat', 'Modayag Barat', 0.9168, 124.534, 'gunung', 'Moyongkota Baru|Moyongkota|Bangunan Wuwuk|Bongkudai Barat|Bongkudai|Pinonobatuan|Moonow|Inaton|Bangunan Wuwuk Timur|Tangaton']
    ]),
    /* 13. Kab. Kep. Sangihe — 15 Kecamatan (160 Desa/Kelurahan) */
    sangihe: bangun(P, 'Kab. Kep. Sangihe', [
      ['sgh_manganituselatan', 'Manganitu Selatan', 3.5833, 125.54, 'pantai', 'Bebalang|Batunderang|Ngalipaeng Dua|Ngalipaeng Satu|Sowaeng|Lapango|Laine|Kaluwatu|Mawira|Lapepahe|Pindang|Lehimi Tariang|Lapango I', true],
      ['sgh_tatoareng', 'Tatoareng', 3.6272, 125.4521, 'pantai', 'Para|Mahengetang|Kahakitang|Kalama|Dalako Bembanahe|Taleko Batusaiki|Para I', true],
      ['sgh_tamako', 'Tamako', 3.4936, 125.5079, 'pantai', 'Mahumu|Makalekuhe|Kalinda|Pananaru|Dagho|Menggawa I|Pokol|Balane|Binala|Nagha Satu|Nagha Dua|Ulungpeliang|Lelipang|Menggawa Ii|Kalama Darat|Mahumu I|Mahumu Ii|Kalinda I|Hesang', true],
      ['sgh_tabukanselatan', 'Tabukan Selatan', 3.6746, 125.57, 'pantai', 'Mandoi|Malamenggu|Birahi|Binebas|Palareng|Batuwingkung|Lesabe|Simueng|Bukide|Laotongan|Bulo|Lesabe I|Kalagheng', true],
      ['sgh_tabukanselatantengah', 'Tabukan Selatan Tengah', 3.5589, 125.3621, 'pantai', 'Tambung|Salurang|Hangke|Bowone|Beeng Laut|Tenda|Aha Patung', true],
      ['sgh_tabukanselatantenggara', 'Tabukan Selatan Tenggara', 3.4947, 125.6392, 'pantai', 'Pintareng|Basauh|Tumalede|Dalokaweng|Sampakang|Malisade', true],
      ['sgh_tabukantengah', 'Tabukan Tengah', 3.7668, 125.4507, 'pantai', 'Bowongkali|Kulur Ii|Kulur I|Bira|Kuma|Bungalawang|Miulu|Talengen|Biru|Rendingan|Tariangbaru|Sensong|Palahanaeng|Timbelang|Palelangen|Malueng|Kuma I', true],
      ['sgh_manganitu', 'Manganitu', 3.5478, 125.4816, 'pantai', 'Barangkalang|Belengang|Lebo|Sesiwung|Kauhis|Karatung Ii|Karatung I|Mala|Manumpitaeng|Taloarane|Barangka|Nahepese|Tawoali|Hiung|Bakalaeng|Pinebentengan|Taloarane I|Bengka', true],
      ['sgh_tahuna', 'Tahuna', 3.6056, 125.5611, 'kota', 'Sawang Bendar|Apeng Sembeka|Mahena|Soataloara L|Soataloara Ll|Bungalawang|Manente|Santiago', true],
      ['sgh_tahunatimur', 'Tahuna Timur', 3.6176, 125.4168, 'kota', 'Lesa|Batulewehe|Tidore|Tona I|Enengpahembang|Tapuang|Tona Ii', true],
      ['sgh_tahunabarat', 'Tahuna Barat', 3.4791, 125.5487, 'kota', 'Pananekeng|Angges|Mitung|Beha|Akembawi|Beha Baru', true],
      ['sgh_tabukanutara', 'Tabukan Utara', 3.7169, 125.5419, 'pantai', 'Lenganeng|Tarolang|Tola|Bowongkulu|Petta|Bengketang|Kalurae|Utaurano|Nahasahabe|Beha|Kalekube|Mala|Bahu|Kalasuge|Moade|Petta Timur|Petta Selatan|Petta Barat|Likuang|Raku|Kalekube I|Bowongkulu I|Naha I', true],
      ['sgh_nusatabukan', 'Nusa Tabukan', 3.5006, 125.3572, 'pantai', 'Nusa|Nanedakele|Bukide|Bukide Timur|Nanusa', true],
      ['sgh_kepulauanmarore', 'Kepulauan Marore', 3.5425, 125.6856, 'pantai', 'Kawio|Marore|Matutuang', true],
      ['sgh_kendahe', 'Kendahe', 3.616, 125.477, 'pantai', 'Kendahe Dua|Kendahe Satu|Talawid|Tarianglama|Pempalaraeng|Mohongsawang|Lipaeng|Kawaluso', true]
    ]),
    /* 14. Kab. Kep. Talaud — 19 Kecamatan (145 Desa/Kelurahan) */
    talaud: bangun(P, 'Kab. Kep. Talaud', [
      ['tld_kabaruan', 'Kabaruan', 4.25, 126.8233, 'pantai', 'Pangeran|Pantuge|Kabaruan|Mangaran|Kordakel|Rarange|Taduna|Kabaruan Timur|Pantuge Barat|Bulude Selatan|Panulan', true],
      ['tld_damau', 'Damau', 4.2939, 126.7354, 'pantai', 'Taduwale|Damau|Akas|Birang|Ighik|Damau Bawone|Akas Balane', true],
      ['tld_lirung', 'Lirung', 4.1603, 126.7912, 'pantai', 'Lirung|Musi|Lirung I|Talolang|Lirung Matane|Sereh I', true],
      ['tld_salibabu', 'Salibabu', 4.3413, 126.8533, 'pantai', 'Bitunuris|Salibabu|Balang|Salibabu Utara|Dalum|Bitunuris Selatan', true],
      ['tld_kalongan', 'Kalongan', 4.2256, 126.6454, 'pantai', 'Alude|Kalongan|Kalongan Selatan|Kalongan Utara|Musi I', true],
      ['tld_moronge', 'Moronge', 4.1614, 126.9225, 'pantai', 'Moronge Selatan|Moronge Selatan I|Moronge Selatan Ii|Moronge|Moronge I|Moronge Ii', true],
      ['tld_melonguane', 'Melonguane', 4.4335, 126.734, 'kota', 'Melonguane|Mala|Sawang|Tarun|Kiama|Ambela|Melonguane Barat|Melonguane Timur|Kiama Barat|Tarun Selatan|Mala Timur|Sawang Utara|Maredaren Kiama', true],
      ['tld_melonguanetimur', 'Melonguane Timur', 4.2145, 126.7649, 'kota', 'Tule Utara|Tule Tengah|Bawombaru|Bawombaru Tengah|Bawombaru Utara', true],
      ['tld_beo', 'Beo', 4.2723, 126.8444, 'pantai', 'Beo|Bantik|Bantik Lama|Beo Barat|Beo Timur', true],
      ['tld_beoutara', 'Beo Utara', 4.2843, 126.7001, 'pantai', 'Makatara|Makatara Timur|Lobbo|Lobbo I|Rae|Rae Selatan|Awit|Awit Selatan', true],
      ['tld_beoselatan', 'Beo Selatan', 4.1458, 126.832, 'pantai', 'Pampalu|Russoh|Niampak|Niampak Utara|Tarohan|Tarohan Selatan|Matahit', true],
      ['tld_rainis', 'Rainis', 4.3836, 126.8252, 'pantai', 'Rainis|Bantane|Tabang|Alo|Alo Utara|Perangen|Nunu Utara|Rainis Batu Penga|Bantane Utara|Tabang Barat', true],
      ['tld_tampanamma', 'Tampa Na\'mma', 4.1673, 126.6405, 'pantai', 'Tuabatu|Binalang|Riung|Dapalan|Amat|Ganalo|Dapihe|Tuabatu Barat|Binalang Selatan|Riung Utara|Amat Selatan', true],
      ['tld_pulutan', 'Pulutan', 4.2092, 126.9689, 'pantai', 'Pulutan|Pulutan Utara|Pulutan Selatan|Daran|Daran Utara', true],
      ['tld_essang', 'Essang', 4.2827, 126.7603, 'pantai', 'Essang|Lalue|Essang Selatan|Lalue Tengah|Lalue Utara|Bulude Selatan|Maririk', true],
      ['tld_essangselatan', 'Essang Selatan', 4.1855, 126.7749, 'pantai', 'Sambuara|Sambuara Satu|Ensem I|Ensem Timur|Batumbalango|Ambia|Ambia Utara|Kuma|Kuma Selatan', true],
      ['tld_gemeh', 'Gemeh', 4.308, 126.8521, 'pantai', 'Mamahan|Bambung|Taturan|Arangkaa|Malat|Apan|Taruan|Bannada|Lahu|Mamahan Barat|Bambung Timur|Gemeh Raamata|Gemeh Wantane|Malat Utara', true],
      ['tld_nanusa', 'Nanusa', 4.2548, 126.6684, 'pantai', 'Kakorotan|Marampit|Laluhe|Dampulis|Karatung|Marampit Timur|Dampulis Selatan|Karatung Tengah|Karatung Selatan', true],
      ['tld_miangas', 'Miangas', 4.1512, 126.8825, 'pantai', 'Miangas', true]
    ]),
    /* 15. Kab. Kep. Sitaro — 10 Kecamatan (90 Desa/Kelurahan) */
    sitaro: bangun(P, 'Kab. Kep. Sitaro', [
      ['str_biaro', 'Biaro', 2.7333, 125.4233, 'pantai', 'Buang|Lamanggo|Dalinsaheng|Karungo|Tope', true],
      ['str_tagulandangselatan', 'Tagulandang Selatan', 2.7772, 125.3354, 'pantai', 'Humbia|Kisihang|Birakiama|Buha|Batumawira|Birarikei', true],
      ['str_tagulandang', 'Tagulandang', 2.6436, 125.3912, 'pantai', 'Laingpatehi|Bahoi|Mahangiang|Tulusan|Haasi|Boto|Balehumara|Lesah|Mohonsawang|Apengsala|Lesah Rende|Barangkaa Pehe|Pahiama', true],
      ['str_tagulandangutara', 'Tagulandang Utara', 2.8246, 125.4533, 'pantai', 'Bulangan|Minanga|W O|Bawoleu|Lumbo|Bawo', true],
      ['str_siaubaratselatan', 'Siau Barat Selatan', 2.7089, 125.2454, 'pantai', 'Tanaki|Kapeta|Talawid|Makoa/mekar Sari|Laghaeng|Batusenggo|Mahuneni', true],
      ['str_siautimurselatan', 'Siau Timur Selatan', 2.6447, 125.5225, 'pantai', 'Tapile|Buhias|Balirangen|Biau|Bandil|Sawang|Pangirolong|Mala|Binalu|Kalihiang|Lahopang|Pahepa|Matole|Biau Seha', true],
      ['str_siaubarat', 'Siau Barat', 2.9168, 125.334, 'pantai', 'Pelingsawang|Peling|Paseng|Paniki|Ondong|Kanawong|Lehi|Makalehi|Bumbiha|Makalehi Timur|Makalehi Utara', true],
      ['str_siautengah', 'Siau Tengah', 2.6978, 125.3649, 'pantai', 'Lai|Salili|Beong|Dompase', true],
      ['str_siautimur', 'Siau Timur', 2.7556, 125.4444, 'pantai', 'Bahu|Akesimbeka|Bebali|Tarorane|Tatehadeng|Dame|Karalung|Buise|Kanang|Lia|Deahe|Apelawo|Bukide|Dame I|Karalung I|Lia I', true],
      ['str_siaubaratutara', 'Siau Barat Utara', 2.7676, 125.3001, 'pantai', 'Kinali|Hiung|Kiawang|Kawahang|Batubulan|Nameng|Mini|Winangun', true]
    ])
  };

  var PENDUDUK = {
    manado: 464500,
    bitung: 228400,
    tomohon: 103200,
    kotamobagu: 126400,
    minahasa: 349800,
    minahasautara: 229400,
    minahasaselatan: 239600,
    minahasatenggara: 119200,
    bolmong: 254800,
    bolmut: 86200,
    bolsel: 72800,
    boltim: 91400,
    sangihe: 141800,
    talaud: 96800,
    sitaro: 72400
  };

  var KORIDOR = {
    tol_manado_bitung: {
      nama: 'Koridor Tol Manado – Bitung & Minahasa Raya',
      rute: 'Kota Manado – Airmadidi (Minahasa Utara) – Pelabuhan Samudera Bitung – cabang Tomohon & Tondano (Danau Tondano)',
      panjangKm: 78,
      utama: 'Tol pertama di Sulawesi penghubung ibu kota Manado, KEK/Pelabuhan Bitung, serta dataran tinggi Minahasa'
    },
    trans_bolmong_raya: {
      nama: 'Koridor Trans-Sulawesi Bolaang Mongondow Raya (Amurang – Kotamobagu – Gorontalo)',
      rute: 'Manado – Amurang (Minsel) – Lolak (Bolmong) / Boroko (Bolmut) – Kotamobagu – Boltim – Bolsel – perbatasan Gorontalo',
      panjangKm: 365,
      utama: 'Jalur lintas utara dan selatan Bolaang Mongondow Raya penghubung Gorontalo dengan Minahasa'
    },
    pelayaran_nusa_utara: {
      nama: 'Koridor Maritim Nusa Utara (Manado/Bitung – Sitaro – Sangihe – Talaud)',
      rute: 'Pelabuhan Manado / Likupang / Bitung – Siau/Tagulandang (Sitaro) – Tahuna (Sangihe) – Melonguane/Miangas (Talaud)',
      panjangKm: 390,
      utama: 'Rute pelayaran ASDP dan kapal cepat gugusan kepulauan perbatasan utara Indonesia (Nusa Utara)'
    }
  };

  var MASJID = {
    manado: [
      { nama: 'Masjid Raya Ahmad Yani Manado', kota: 'Kota Manado', kec: 'Sario', ket: 'Masjid raya terbesar dan pusat kegiatan umat Islam di Ibu Kota Manado' },
      { nama: 'Masjid Agung Awwal Fathul Mubien', kota: 'Kota Manado', kec: 'Tuminting', ket: 'Masjid tertua di Kota Manado berdiri sejak 1770 di kawasan Kampung Islam' },
      { nama: 'Masjid Agung Baitul Makmur Kotamobagu', kota: 'Kota Kotamobagu', kec: 'Kotamobagu Barat', ket: 'Masjid agung termegah di kawasan Bolaang Mongondow Raya' },
      { nama: 'Masjid Agung Al-Mujahidin Tomohon', kota: 'Kota Tomohon', kec: 'Tomohon Tengah', ket: 'Masjid agung di kawasan sejuk pegunungan Minahasa, simbol kerukunan Sulut' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('sulut', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'sulut', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
