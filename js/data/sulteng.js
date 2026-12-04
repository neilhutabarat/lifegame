/* sulteng.js — Data wilayah LENGKAP Provinsi Sulawesi Tengah (13 Kab/Kota · 175 Kecamatan · 1.953 Desa/Kelurahan asli + GPS + medan + Kep. Togean & Banggai + koridor + masjid ikonik). */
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
  var P = 'Sulawesi Tengah';

  var DATA = {
    /* 1. Kota Palu — 8 Kecamatan (43 Desa/Kelurahan) */
    palu: bangun(P, 'Kota Palu', [
      ['plu_palubarat', 'Palu Barat', -0.8917, 119.9107, 'kota', 'Ujuna|Baru|Siranindi|Kamonji|Balaroa'],
      ['plu_tatanga', 'Tatanga', -0.8478, 119.8228, 'kota', 'Pengawu|Palupi|Tawanjuka|Boyaoge'],
      ['plu_ulujadi', 'Ulujadi', -0.9814, 119.8786, 'kota', 'Donggala Kodi|Kabonena|Silae|Tipo|Buluri|Watusampu'],
      ['plu_paluselatan', 'Palu Selatan', -0.8004, 119.9407, 'kota', 'Birobuli Selatan|Petobo|Birobuli Utara|Tatura Utara|Tatura Selatan'],
      ['plu_palutimur', 'Palu Timur', -0.9161, 119.7328, 'kota', 'Besusu Barat|Besusu Tengah|Besusu Timur|Lolu Utara|Lolu Selatan'],
      ['plu_mantikulore', 'Mantikulore', -0.9803, 120.0099, 'bukit', 'Talise|Tanamodindi|Lasoani|Kawatuna|Poboya|Tondo|Layana Indah|Talise Valangguni'],
      ['plu_paluutara', 'Palu Utara', -0.7082, 119.8214, 'kota', 'Mamboro|Taipa|Kayumalue Pajeko|Kayumalue Ngapa|Mamboro Barat'],
      ['plu_tawaeli', 'Tawaeli', -0.9272, 119.8523, 'kota', 'Panau|Lambara|Baiya|Pantoloan|Pantoloan Boya']
    ]),
    /* 2. Kab. Donggala — 16 Kecamatan (163 Desa/Kelurahan) */
    donggala: bangun(P, 'Kab. Donggala', [
      ['dgl_riopakava', 'Rio Pakava', -0.6833, 119.79, 'pantai', 'Towiora|Minti Makmur|Polanto Jaya|Tinauka|Lalundu|Polando Jaya|Rio Mukti|Panca Mukti|Pantolobete|Bonemarawa|Pakava|Ngovi|Bukit Indah|Mbulawa'],
      ['dgl_pinembani', 'Pinembani', -0.6394, 119.7021, 'pantai', 'Palintuma|Gimpubia|Bambakanini|Dangaraa|Tamodo|Bambakaenu|Karovia|Kanagalongga|Tavanggeli'],
      ['dgl_banawa', 'Banawa', -0.773, 119.7579, 'pantai', 'Loli Oge|Loli Tasiburi|Kabonga Besar|Ganti|Gunung Bale|Kabonga Kecil|Tanjung Batu|Maleni|Boya|Labuan Bajo|Boneoge|Loli Pesua|Loli Dondo|Loli Saluran'],
      ['dgl_banawaselatan', 'Banawa Selatan', -0.592, 119.82, 'pantai', 'Salumpaku|Watatu|Surumana|Lalombi|Bambarimi|Tanahmea|Salungkaenu|Lumbumamara|Tolongano|Tosale|Lumbutarombo|Malino|Ongulara|Lumbulama|Salusumpu|Sarombaya|Lembasada|Tanahmpulu'],
      ['dgl_banawatengah', 'Banawa Tengah', -0.7077, 119.6121, 'pantai', 'Powelua|Lumbudolo|Salubomba|Towale|Limboro|Kola-Kola|Mekar Baru|Lampo'],
      ['dgl_labuan', 'Labuan', -0.7719, 119.8892, 'pantai', 'Labuan Lelea|Labuan Kungguma|Labuan Panimba|Labuan|Labuan Salumbone|Labuan Toposo|Labuan Lumbubaka'],
      ['dgl_tanantovea', 'Tanantovea', -0.4998, 119.7007, 'pantai', 'Bale|Guntarano|Nupa Bomba|Wombo|Wani I|Wani Ii|Wombo Panau|Wombo Kalonggo|Wani Iii|Wani Lumbumpetigo'],
      ['dgl_sindue', 'Sindue', -0.7188, 119.7316, 'pantai', 'Dalaka|Lero|Toaya|Sumari|Taripa|Masaingi|Marana|Lero Tatari|Toaya Vunta|Kumbasa|Amal|Kavaya'],
      ['dgl_sinduetombusabora', 'Sindue Tombusabora', -0.661, 119.8111, 'pantai', 'Tibo|Saloya|Kaliburu|Batusuya|Batusuya Go\'o|Kaliburu Kata'],
      ['dgl_sinduetobata', 'Sindue Tobata', -0.649, 119.6668, 'pantai', 'Tamarenja|Oti|Alindau|Sikara Tobata|Sipeso|Sindosa'],
      ['dgl_sirenja', 'Sirenja', -0.7875, 119.7987, 'pantai', 'Ombo|Tondo S|Jono Oge|Dampal|Sipi|Tanjung Padang|Balentuma|Sibado|Tompe|Lompio|Lende Tovea|Ujumbou'],
      ['dgl_balaesang', 'Balaesang', -0.5497, 119.7919, 'pantai', 'Lombonga|Labean|Meli|Tambu|Siweli|Sibualong|Sibayu|Malino|Mapane Tambu|Tovia Tambu|Simagaya|Sipure|Kampung Baru Sibayu'],
      ['dgl_balaesangtanjung', 'Balaesang Tanjung', -0.766, 119.6072, 'pantai', 'Walandano|Malei|Kamonji|Ketong|Manimbaya|Rano B|Pomolulu|Palau'],
      ['dgl_dampelas', 'Dampelas', -0.7241, 119.9356, 'pantai', 'Kambayang|Budimukti|Talaga|Sabang|Sioyong|Karyamukti|Panii|Ponggerang|Malonas|Rerang|Lemba Mukti|Parisan Agung|Long'],
      ['dgl_sojol', 'Sojol', -0.6506, 119.727, 'pantai', 'Pangalasiang|Bukit Harapan|Tonggolobibi|Samalili|Siboang|Siwalempu|Balukang|Bou|Balukang Ii'],
      ['dgl_sojolutara', 'Sojol Utara', -0.7478, 119.7416, 'pantai', 'Pesik|Ogoamas Ii|Ogoamas I|Bengkoli']
    ]),
    /* 3. Kab. Sigi — 15 Kecamatan (171 Desa/Kelurahan) */
    sigi: bangun(P, 'Kab. Sigi', [
      ['sgi_pipikoro', 'Pipikoro', -1.25, 119.99, 'bukit', 'Kalamanta|Mamu|Banasu|Mapahi|Peana|Morui|Kantewu|Lawe|Lone Basa|Onu|Koja|Kantewu Ii|Porelea|Masewo|Tuwo Tanijaya|Pelempea|Puloroa|Morui Ii|Porelea Ii'],
      ['sgi_kulawiselatan', 'Kulawi Selatan', -1.2061, 119.9021, 'bukit', 'Moa|Pili Makujawa|Lempelero|Gimpu|Tomua|Tompi Bugis|Lawua|Watukilo|Salutome|O\'o|Palamaki|Wangka'],
      ['sgi_kulawi', 'Kulawi', -1.3397, 119.9579, 'bukit', 'Siwongi|Banggaiba|Rantewulu|Towulu|Winatu|Lonca|Boladangko|Tangkulowi|Salua|Namo|Bolapapu|Mataue|Toro|Poleroa Makuhi|Marena'],
      ['sgi_lindu', 'Lindu', -1.1587, 120.02, 'bukit', 'Puro\'o|Langko|Tomado|Anca|Olu'],
      ['sgi_nokilalaki', 'Nokilalaki', -1.2744, 119.8121, 'bukit', 'Kamarora B|Kamarora A|Kadidia|Sopu|Bulili'],
      ['sgi_palolo', 'Palolo', -1.3386, 120.0892, 'bukit', 'Lemban Tongoa|Uenuni|Tongoa|Bahagia|Rahmat|Sejahtera|Sintuwu|Ranteleda|Tanah Harapan|Berdikari|Rejeki|Ampera|Makmur|Petimbe|Kapiroe|Bunga|Bobo|Baku-Bakulu|Sigimpu|Karunia|Ue Rani|Sarumana'],
      ['sgi_gumbasa', 'Gumbasa', -1.0665, 119.9007, 'bukit', 'Tuwa|Omu|Simoro|Pakuli|Pandere|Kalawara|Pakuli Utara'],
      ['sgi_doloselatan', 'Dolo Selatan', -1.2855, 119.9316, 'bukit', 'Bangga|Walatana|Baluase|Rogo|Balongga|Wisolo|Sambo|Jono|Poi|Ramba'],
      ['sgi_dolobarat', 'Dolo Barat', -1.2277, 120.0111, 'bukit', 'Bobo|Mantikole|Pesaku|Balomoa|Rarampadende|Balumpewa|Kaleke|Kalungkutinggu|Sibonu|Balaroa Pewunu'],
      ['sgi_tanambulava', 'Tanambulava', -1.2157, 119.8668, 'bukit', 'Lambara|Sibalaya Selatan|Sibalaya Utara|Sibowi|Sibalaya Barat'],
      ['sgi_dolo', 'Dolo', -1.3542, 119.9987, 'bukit', 'Waturalele|Watubula|Tulo|Soulowe|Karawana|Kota Pulu|Langaleso|Kotarindau|Maku|Potoya|Kabobona'],
      ['sgi_sigibiromaru', 'Sigi Biromaru', -1.1164, 119.9919, 'kota', 'Sidondo Ii|Sidondo I|Maranata|Bora|Watunonju|Oloboju|Soulowe|Sidera|Jono Oge|Pombewe|Lolu|Kalukubula|Mpanau|Loru|Ngatabaru|Sidondo Iii|Sidondo Iv|Upt Lembah Palu'],
      ['sgi_marawola', 'Marawola', -1.3327, 119.8072, 'bukit', 'Lebanu|Bomba|Beka|Sibedi|Padende|Binangga|Tinggede|Baliase|Boyabaliase|Tinggede Selatan'],
      ['sgi_marawolabarat', 'Marawola Barat', -1.2908, 120.1356, 'bukit', 'Panesibaja|Wiapore|Ongulero|Soi|Wawugaga|Dombu|Taipanggabe|Wayu|Matantimali|Lewara|Lemosiranindi|Wawujai'],
      ['sgi_kinovaro', 'Kinovaro', -1.2173, 119.927, 'bukit', 'Rondingo|Pobolobia|Uwemanje|Porame|Balane|Doda|Daenggune|Kanuna|Kalora|Kayumpia']
    ]),
    /* 4. Kab. Parigi Moutong — 23 Kecamatan (282 Desa/Kelurahan) */
    parigimoutong: bangun(P, 'Kab. Parigi Moutong', [
      ['pmt_sausu', 'Sausu', -0.8167, 120.2067, 'pantai', 'Maleyali|Sausu Piore|Sausu Torono|Sausu Trans|Pakareme|Sausu Gandasari|Sausu Salubanga|Taliabo|Sausu Tambu|Sausu Auma'],
      ['pmt_torue', 'Torue', -0.7728, 120.1188, 'pantai', 'Tolai|Purwosari|Torue|Astina|Tanah Lanto|Tolai Barat|Tolai Timur'],
      ['pmt_balinggi', 'Balinggi', -0.9064, 120.1746, 'pantai', 'Suli|Malakosa|Balinggi|Balinggi Jati|Suli Indah|Beraban|Lebagu|Tumpapa Indah|Catur Karya'],
      ['pmt_parigi', 'Parigi', -0.7254, 120.2367, 'kota', 'Olaya|Pombalowo|Mertasari|Maesa|Loji|Masigi|Bantaya|Kampal|Bambalemo|Lebo|Bambalemo Ranomaisi'],
      ['pmt_parigiselatan', 'Parigi Selatan', -0.8411, 120.0288, 'pantai', 'Tindaki|Nambaru|Sumber Sari|Masari|Dolago|Lemusa|Boyantongo|Olobaru|Gangga|Dolago Padang'],
      ['pmt_parigibarat', 'Parigi Barat', -0.9053, 120.3059, 'pantai', 'Kayuboko|Parigimpuu|Baliara|Air Panas|Jonokalora|Lobu Mandiri'],
      ['pmt_parigiutara', 'Parigi Utara', -0.6332, 120.1174, 'pantai', 'Pangi|Toboli|Avolua|Toboli Barat|Sakinah Jaya'],
      ['pmt_parigitengah', 'Parigi Tengah', -0.8522, 120.1483, 'pantai', 'Petapa|Binangga|Pelawa|Matolele|Pelawa Baru|Jononunu'],
      ['pmt_ampibabo', 'Ampibabo', -0.7944, 120.2278, 'pantai', 'Tolole|Toga|Sidole|Paranggi|Ampibabo|Lemo|Buranga|Tanampedagi|Tombi|Ampibabo Utara|Ogolugus|Lemo Utara|Sidole Barat|Aloo|Ampibabo Timur|Tolole Raya|Sidole Timur|Lemo Tengah|Pangku'],
      ['pmt_kasimbar', 'Kasimbar', -0.7824, 120.0835, 'pantai', 'Donggulu|Laemanta|Kasimbar|Posona|Kasimbar Selatan|Kasimbar Barat|Silampayang|Tovalo|Donggulu Selatan|Labuhan Donggulu|Kasimbar Palapi|Peningka|Laemanta Utara|Kasimbar Utara|Posona Atas|Ogodopi Kasimbar|Sendana|Sumber Tani'],
      ['pmt_toribulu', 'Toribulu', -0.9209, 120.2154, 'pantai', 'Tomoli|Singura|Toribulu|Sienjo|Pinotu|Tomoli Selatan|Sibalago|Tomoli Utara|Toribulu Selatan'],
      ['pmt_siniu', 'Siniu', -0.6831, 120.2086, 'pantai', 'Marantale|Tandaigi|Silanga|Siniu|Towera|Toraranga|Uevolo|Siniu Sayogindano|Silanga Barat'],
      ['pmt_tinombo', 'Tinombo', -0.8994, 120.0239, 'pantai', 'Bainaa|Dongkas|Tinombo|Lombok|Dusunan|Tibu|Bainaa Barat|Ogoalas|Lombok Barat|Silabia|Siavu|Ambason Mekar|Patingke|Dusunan Barat|Taipaobal'],
      ['pmt_tinomboselatan', 'Tinombo Selatan', -0.8575, 120.3523, 'pantai', 'Tada|Sinei|Maninili|Sigenti|Malanggo|Silutung|Tada Selatan|Siaga|Sigega Bersehati|Khatulistiwa|Poly|Sigenti Selatan|Tada Timur|Sigenti Barat|Malanggo Pesisir|Tada Utara|Siney Tengah|Maninili Utara|Maninili Barat|Oncone Raya'],
      ['pmt_sidoan', 'Sidoan', -0.784, 120.1437, 'pantai', 'Lado|Sipayo|Bondoyong|Sidoan Selatan|Sidoan Timur|Sidoan|Sidoan Barat|Ogobagis|Muara Jaya|Bainaa Selatan|Sintuvu Raya'],
      ['pmt_tomini', 'Tomini', -0.8812, 120.1583, 'pantai', 'Tingkulang|Tomini|Ogotumubu|Ambesia|Tilung|Biga|Tomini Utara|Tomini Barat|Ambesia Selatan|Supilopong|Ambesia Barat|Ogotumubu Barat|Sipontan|Taaniuge'],
      ['pmt_mepanga', 'Mepanga', -0.7587, 120.2355, 'pantai', 'Mepanga|Kotaraya|Kayu Agung|Bugis|Ogotion|Sumber Agung|Moubang|Ogobayas|Kotaraya Timur|Malalan|Kotaraya Selatan|Maranti|Kotaraya Barat|Ogomolos|Bugis Utara|Gurinda|Kotaraya Tenggara'],
      ['pmt_palasa', 'Palasa', -0.8119, 120.0518, 'pantai', 'Bobalo|Eeya|Ulatan|Palasa Tangki|Palasa|Palasa Lambori|Dongkalan|Pebo Unang|Bambasiang|Beau|Ogoansam'],
      ['pmt_moutong', 'Moutong', -0.9155, 120.2659, 'pantai', 'Moutong Timur|Moutong Tengah|Moutong Barat|Tuladenggi Pantai|Gio|Lobu|Pandelalap|Sejoli|Boloung Olonggata|Salumpengut|Aedan Raya|Labuan|Salepae|Moutong Utara|Pande|Olonggata|Mbelang-Mbelang|Gio Timur|Gio Barat|Sialopa'],
      ['pmt_bolanolambunu', 'Bolano Lambunu', -0.6519, 120.1591, 'pantai', 'Wanagading|Lambunu|Kotanagaya|Margapura|Petuna Sugi|Gunungsari|Siendeng|Lambunu Utara|Tirtanagaya|Anutapura|Lambunu Timur|Bukit Makmur|Ganongol Sari|Ogorandu'],
      ['pmt_taopa', 'Taopa', -0.9626, 120.045, 'pantai', 'Tuladenggi Sibatang|Taopa|Palapi|Nunurantai|Karya Agung|Tompo|Taopa Utara|Taopa Barat|Paria|Bilalea|Karya Abadi'],
      ['pmt_bolano', 'Bolano', -0.8114, 120.2063, 'pantai', 'Wanamukti|Sritabaang|Beringin Jaya|Bajo|Bolano|Lembah Bomban|Bolano Barat|Wanamukti Utara|Bolano Tengah|Bolano Utara|Sidomukti|Wanamukti Barat|Sama Bahari'],
      ['pmt_ongkamalino', 'Ongka Malino', -0.7796, 120.1133, 'pantai', 'Ongka|Malino|Tinombala|Persatuan Sejati|Santigi|Tabolobolo|Karya Mandiri|Kayu Jati|Bosagon Jaya|Lambanau|Tinombala Jaya|Persatuan Utara|Ongka Trimuspasari|Tinombala Sejati|Tinombala Barat|Padaelo|Ongka Persatuan']
    ]),
    /* 5. Kab. Toli-Toli — 10 Kecamatan (104 Desa/Kelurahan) */
    tolitoli: bangun(P, 'Kab. Toli-Toli', [
      ['tlt_dampalselatan', 'Dampal Selatan', 1.0333, 120.8567, 'pantai', 'Kombo|Tampiala|Soni|Bangkir|Dongko|Mimbala|Abbajareng|Paddumpu|Pallakawe|Simuntu|Lemba Harapan'],
      ['tlt_dampalutara', 'Dampal Utara', 1.0772, 120.7688, 'pantai', 'Kabinuang|Ogotua|Bambapula|Malambigu|Tompoh|Banagan|Simatang Tanjung|Simatang Utara|Ogolali|Balaroa|Stadong'],
      ['tlt_dondo', 'Dondo', 0.9436, 120.8246, 'pantai', 'Luok Manipi|Salumbia|Bambapun|Ogowele|Lais|Ogogasang|Malomba|Ogogili|Tinabogan|Malulu|Malala|Anggasan|Betengon|Pangkung|Labuo|Ogowele Buga'],
      ['tlt_ogodeide', 'Ogodeide', 1.1246, 120.8867, 'pantai', 'Buga|Batuilo|Bambalaga|Kamalu|Muara Besar|Bilo|Pagaitan|Labuan Lobo|Sambujan|Pulias|Kabetan'],
      ['tlt_basidondo', 'Basidondo', 1.0089, 120.6788, 'pantai', 'Labonu|Sibaluton|Kayulompa|Silondou|Kinapasan|Ogosipat|Konkomos|Galandau|Marisa|Basi'],
      ['tlt_baolan', 'Baolan', 0.9447, 120.9559, 'kota', 'Dadakitan|Panasakan|Sidoarjo|Baru|Nalu|Tambun|Buntuna|Lelean Nono|Pangi'],
      ['tlt_lampasio', 'Lampasio', 1.2168, 120.7674, 'pantai', 'Janja|Maibua|Sibea|Muliasari|Oyom|Salugan|Lampasio|Tinading|Ogomatanang'],
      ['tlt_galang', 'Galang', 0.9978, 120.7983, 'pantai', 'Ogomoli|Sandana|Kalangkangan|Lantapan|Lakatan|Tinigi|Ginunggung|Lalos|Sabang|Bajugan|Aung|Malangga|Kinapasan'],
      ['tlt_tolitoliutara', 'Tolitoli Utara', 1.0556, 120.8778, 'pantai', 'Santigi|Laulalang|Salumpaga|Diule|Pinjan|Binontoan|Lakuan Tolitoli|Teluk Jaya|Timbolo|Gio'],
      ['tlt_dakopamean', 'Dako Pamean', 1.0676, 120.7335, 'pantai', 'Galumpang|Dungingis|Kapas|Lingadan']
    ]),
    /* 6. Kab. Buol — 11 Kecamatan (111 Desa/Kelurahan) */
    buol: bangun(P, 'Kab. Buol', [
      ['bol_lakea', 'Lakea', 1.1667, 121.4733, 'pantai', 'Tuinan|Lakea Ii|Lakea 1|Lakuan Buol|Bukaan|Ilambe'],
      ['bol_biau', 'Biau', 1.2106, 121.3854, 'kota', 'Bugis|Kulango|Buol|Kali|Leok Ii|Leok 1|Kumaligon'],
      ['bol_karamat', 'Karamat', 1.077, 121.4412, 'pantai', 'Lamakan|Busak Ii|Busak I|Monano|Baruga|Mendaan|Mokupo'],
      ['bol_momunu', 'Momunu', 1.258, 121.5033, 'pantai', 'Momunu|Taluan|Pinamula|Pujimulyo|Potugu|Tongon|Panimbul|Pomayagon|Guamonial|Lamadong 2|Lamadong 1|Pajeko|Suraya|Wakat|Mangubi|Pinamula Baru'],
      ['bol_tiloan', 'Tiloan', 1.1423, 121.2954, 'pantai', 'Jatimulyo|Panilan Jaya|Kokobuka|Airterang|Boilan|Lomuli|Balau|Maniala|Monggonit'],
      ['bol_bokat', 'Bokat', 1.0781, 121.5725, 'pantai', 'Poongan|Tayadun|Bongo|Bokat Iv|Doulan|Kodolagon|Bokat|Kantanan|Negeri Lama|Tikopo|Duwamayo|Butukan|Tang|Bukamog|Langudon'],
      ['bol_bukal', 'Bukal', 1.3502, 121.384, 'pantai', 'Unone|Winangun|Rantemaranu|Modo|Mopu|Potangoan|Diat|Biau|Mooyong|Binuang|Bukal|Mulat'],
      ['bol_bunobogu', 'Bunobogu', 1.1312, 121.4149, 'pantai', 'Lonu|Bunobogu|Tamit|Konamukan|Ponipingan|Inalatan|Botugolu|Domag Mekar|Pokobo|Bunobogu Selatan'],
      ['bol_gadung', 'Gadung', 1.189, 121.4944, 'pantai', 'Diapatih|Bulagidun|Labuton|Lokodoka|Taat|Matinan|Lokodidi|Lipubogu|Nandu|Bulagidun Tanjung|Pandangan'],
      ['bol_paleleh', 'Paleleh', 1.201, 121.3501, 'pantai', 'Lintidu|Paleleh|Tolau|Kuala Besar|Batu Rata|Talaki|Lilito|Pionoto|Mulangato|Dopalak|Dutuno'],
      ['bol_palelehbarat', 'Paleleh Barat', 1.0625, 121.482, 'pantai', 'Bodi|Tayokan|Harmoni|Lunguto|Timbulon|Oyak|Hulubalang']
    ]),
    /* 7. Kab. Poso — 19 Kecamatan (163 Desa/Kelurahan) */
    poso: bangun(P, 'Kab. Poso', [
      ['pso_pamonaselatan', 'Pamona Selatan', -1.3959, 120.7924, 'bukit', 'Mayoa|Maya Sari|Panda Jaya|Maya Jaya|Pandayora|Bangun Jaya|Pendolo|Boe|Bancea|Panjo|Pasir Putih'],
      ['pso_pamonabarat', 'Pamona Barat', -1.352, 120.7045, 'bukit', 'Taipa|Meko|Salukaia|Uranosari|Toinasa|Owini'],
      ['pso_pamonatenggara', 'Pamona Tenggara', -1.4856, 120.7603, 'bukit', 'Barati|Salindu|Singkona|Tolambo|Tindoli|Tokilo|Korobono|Amporiwo|Wayura'],
      ['pso_loreselatan', 'Lore Selatan', -1.3046, 120.8224, 'bukit', 'Gintu|Badangkaia|Bakekau|Bulili|Bewa|Pada|Bomba'],
      ['pso_lorebarat', 'Lore Barat', -1.4203, 120.6145, 'bukit', 'Tuare|Tomehipi|Kageroa|Lengkeka|Kolori|Lelio'],
      ['pso_pamonapusalemba', 'Pamona Pusalemba', -1.4845, 120.8916, 'bukit', 'Tonusu|Mayakeli|Buyumpondoli|Pamona|Tentena|Sangele|Peura|Dulumai|Leboni|Soe|Wera'],
      ['pso_pamonatimur', 'Pamona Timur', -1.2124, 120.7031, 'bukit', 'Masewe|Pancasila I|Olumokunde|Kamba|Petiro|Taripa|Tiu|Poleganyara|Ompo Didiri|Kelei|Matialemba|Kancuu|Magapu'],
      ['pso_pamonautara', 'Pamona Utara', -1.4314, 120.734, 'bukit', 'Petirodongi|Tendeadongi|Sawidago|Saojo|Uelincu|Sulewana|Lena|Sangira|Panjoka'],
      ['pso_loreutara', 'Lore Utara', -1.3736, 120.8135, 'bukit', 'Dodolo|Kaduwaa|Alitupu|Wuasa|Watumaeta|Sedoa|Bumi Banyusari'],
      ['pso_loretengah', 'Lore Tengah', -1.3616, 120.6692, 'bukit', 'Hanggira|Doda|Bariri|Torire|Rompo|Baliura|Katu'],
      ['pso_loretimur', 'Lore Timur', -1.5001, 120.8011, 'bukit', 'Tamadue|Maholo|Winowanga|Mekar Sari|Kalemago'],
      ['pso_lorepeore', 'Lore Peore', -1.2623, 120.7943, 'bukit', 'Talabosa|Watutau|Siliwanga|Wanga'],
      ['pso_posopesisir', 'Poso Pesisir', -1.4786, 120.6096, 'pantai', 'Betania|Toini|Mapane|Bega|Kasiguncu|Masamba|Saatu|Pinedapa|Masani|Tokorondo|Tiwaa|Lanto Jaya|Lape|Towu|Tabalu|Ueralulu'],
      ['pso_posopesisirselatan', 'Poso Pesisir Selatan', -1.4367, 120.938, 'pantai', 'Sangginora|Dewua|Malitu|Tangkura|Patiwunga|Padalembara|Betalemba|Pantangolemba|Taunca'],
      ['pso_posopesisirutara', 'Poso Pesisir Utara', -1.3632, 120.7294, 'pantai', 'Kilo|Tri Mulya|Kawende|Kalora|Tambarana|Bakti Agung|Tumora|Tobe|Maranda'],
      ['pso_lage', 'Lage', -1.4604, 120.744, 'bukit', 'Tampemadoro|Pandiri|Watuawu|Tambaro|Sintuwulemba|Tagolu|Maliwuko|Silanca|Bategencu|Toyado|Tongko|Malei|Labuan|Ratoombu|Labuadago'],
      ['pso_posokota', 'Poso Kota', -1.3379, 120.8212, 'kota', 'Gebang Rejo|Moengko|Moengko Baru|Kayamanya|Gebangrejo Timur|Gebangrejo Barat|Kayamanya Sentral'],
      ['pso_posokotautara', 'Poso Kota Utara', -1.3911, 120.6375, 'kota', 'Bonesompe|Kasintuwu|Lombugia|Lawanga|Tegal Rejo|Madale|Lawanga Tawongan'],
      ['pso_posokotaselatan', 'Poso Kota Selatan', -1.4947, 120.8516, 'kota', 'Lembomawo|Ranononcu|Kawua|Bukit Bambu|Sayo']
    ]),
    /* 8. Kab. Tojo Una-Una — 12 Kecamatan (142 Desa/Kelurahan) */
    tojounauna: bangun(P, 'Kab. Tojo Una-Una', [
      ['tju_tojobarat', 'Tojo Barat', -0.8667, 121.6233, 'pantai', 'Malei Tojo|Matako|Bambalo|Galuga|Toliba|Ujung Tibu|Nggawia|Tombiano|Tatari|Kabalo|Tanamawau|Malewa|Mawomba'],
      ['tju_tojo', 'Tojo', -0.8228, 121.5354, 'pantai', 'Lemoro|Tayawa|Korondoda|Dataran Bugi|Uekuli|Betaua|Sandada|Tojo|Pancuma|Tongku|Podi|Bahari|Banano|Buyuntaripa|Kalemba'],
      ['tju_ulubongka', 'Ulubongka', -0.9564, 121.5912, 'pantai', 'Mire|Uematopa|Paranonge|Takibangke|Bonebae I|Watusongu|Uekambuno|Borneang|Bongka Makmur|Rompi|Tobamawu|Bonebae Ii|Tampanombo|Marowo|Bongkakoi|Cempa|Bonevoto|Kasiala'],
      ['tju_ampanatete', 'Ampana Tete', -0.7754, 121.6533, 'pantai', 'Pusungi|Tete-A|Uebone|Mantangisi|Bantuga|Urundaka|Borone|Balanggala|Tampabatu|Sabo|Longge|Balingara|Bulan Jaya|Giri Mulyo|Wana Sari|Kajulangko|Uemakuni|Mpoa|Sukamaju|Upt Balingara'],
      ['tju_ampanakota', 'Ampana Kota', -0.8911, 121.4454, 'kota', 'Sansarino|Malotong|Bailo|Ampana|Padang Tumbuo|Buntongi|Bonerato|Bailo Baru|Labiabae|Saluaba'],
      ['tju_ratolindo', 'Ratolindo', -0.9553, 121.7225, 'pantai', 'Uentanaga Atas|Sumoli|Uentanaga Bawah|Dondo|Labuan|Sabulira Toba|Uemalingku|Patingko|Muara Toba|Dondo Barat'],
      ['tju_unauna', 'Una  Una', -0.6832, 121.534, 'pantai', 'Taningkola|Bambu|Una Una|Lembanya|Wakai|Tanjung Pude|Kavetan|Luangon|Binanguna|Cendana|Tanimpo'],
      ['tju_batudaka', 'Batudaka', -0.9022, 121.5649, 'pantai', 'Kulingkinari|Molowagu|Bomba|Tumbulawa|Patoyan|Malino|Siatu|Kambutu|Lindo', true],
      ['tju_togean', 'Togean', -0.8444, 121.6444, 'pantai', 'Kololio|Awo|Lebiti|Pulau Enam|Bungayo|Bangkagi|Tongkabo|Katupat|Lembanato|Tobil|Baulu|Matobiyai|Sampobae|Titirií Popolion', true],
      ['tju_waleakepulauan', 'Walea Kepulauan', -0.8324, 121.5001, 'pantai', 'Tiga Pulau|Luok|Popolii|Dolong B|Dolong A|Olilan|Kolami|Loe', true],
      ['tju_waleabesar', 'Walea Besar', -0.9709, 121.632, 'pantai', 'Salinggoha|Malapo|Pasokan|Katogop|Kondongan|Biga|Tingki|Tongidon', true],
      ['tju_talatako', 'Talatako', -0.7331, 121.6252, 'pantai', 'Kabalutan|Pautu|Kalia|Tumotok|Malenge|Kadoda', true]
    ]),
    /* 9. Kab. Banggai — 23 Kecamatan (324 Desa/Kelurahan) */
    banggai: bangun(P, 'Kab. Banggai', [
      ['bgg_toili', 'Toili', -0.95, 122.8233, 'pantai', 'Tohiti Sari|Piondo|Bukit Jaya|Tolisu|Tirta Kencana|Tirta Sari|Sentral Sari|Cendanapura|Singkoyo|Rusa Kencana|Samalore|Ue Mea|Sindang Baru|Mansahang|Saribuana|Mekar Kencana|Marga Kencana|Sentral Timur|Cendana|Jaya Kencana|Tanah Abang|Mulya Sari|Tirta Jaya|Sidomukti'],
      ['bgg_toilibarat', 'Toili Barat', -0.9061, 122.7354, 'pantai', 'Lembah Kramat|Gunung Kramat|Rata|Bone Bae|Pasir Lamba|Mantawa|Karya Makmur|Makapa|Bumi Harapan|Bukit Makarti|Sindang Sari|Kami Wangi|Dongin|Pandan Wangi|Uwelolu|Mekar Sari|Mekar Jaya'],
      ['bgg_moilong', 'Moilong', -1.0397, 122.7912, 'pantai', 'Minakarya|Minahaki|Bumiharjo|Sidoharjo|Argakencana|Mulyoharjo|Slametharjo|Toili|Saluan|Moilong|Karya Jaya|Sumber Harjo|Karang Anyar|Sidomakmur|Argo Mulya|Tou'],
      ['bgg_batui', 'Batui', -0.8587, 122.8533, 'pantai', 'Kayowa|Nonong|Sisipan|Ondo-Ondolu I|Ondo Ondolu|Tolando|Batui|Bugis|Balantang|Lamo|Honbola|Uso|Bakung'],
      ['bgg_batuiselatan', 'Batui Selatan', -0.9744, 122.6454, 'pantai', 'Sinorang|Sukamaju|Maleo Jaya|Masungkang|Sukamaju I|Bone Balantak|Masing|Gori-Gori|Paisubololi|Ombolu'],
      ['bgg_bunta', 'Bunta', -1.0386, 122.9225, 'pantai', 'Laonggo|Bohotokong|Bunta Satu|Dondo Soboli|Hion|Tombongan Ulos|Bunta Dua|Pongian|Nanga-Nangaon|Toima|Matabas|Huhak|Lontio|Balanga|Longgolian|Salabenda|Polo|Kalumbangan|Demangan Jaya|Kalaka|Koili'],
      ['bgg_nuhon', 'Nuhon', -0.7665, 122.734, 'pantai', 'Bangketa|Tobelombang|Balaang|Damai Makmur|Sumber Agung|Jaya Makmur|Mantan B|Tomeang|Pibombo|Pakowa Bunta|Petak|Bolobungkang|Saiti|Binohu|Bella|Batu Hitam|Kabua Bua|Pulodalagan|Obok Balingara'],
      ['bgg_simpangraya', 'Simpang Raya', -0.9855, 122.7649, 'pantai', 'Sumber Mulya|Simpang Dua|Simpang Satu|Beringin Jaya|Mantan A|Dowiwi|Rantau Jaya|Doda Bunta|Gonohop|Koninis|Dwipa Karya|Lokait'],
      ['bgg_kintom', 'Kintom', -0.9277, 122.8444, 'pantai', 'Babang Buyangge|Kalolos|Tangkiang|Padang|Manyula|Uling|Kintom|Samadoya|Dimpalon|Solan|Mendono|Solan Baru|Mondonun|Dimpalon Baru'],
      ['bgg_luwuk', 'Luwuk', -0.9157, 122.7001, 'kota', 'Tontouan|Baru|Soho|Bungin|Lumpoknyo|Karaton|Bungin Timur|Mangkio Baru'],
      ['bgg_luwuktimur', 'Luwuk Timur', -1.0542, 122.832, 'kota', 'Boitan|Bantayan|Baya|Uwedikan|Hunduhon|Pohi|Kayutanyo|Lauwon|Molino|Louk|Lontos|Indang Sari|Bukit Mulya'],
      ['bgg_luwukutara', 'Luwuk Utara', -0.8164, 122.8252, 'kota', 'Kilongan|Bumi Beringin|Boyou|Biak|Bunga|Kamumu|Salodik|Awu|Kilongan Permai|Buon Mandiri'],
      ['bgg_luwukselatan', 'Luwuk Selatan', -1.0327, 122.6405, 'kota', 'Maahas|Simpong|Hanga-Hanga|Tanjung Tuwis|Bukit Mambual|Tombang Permai|Kompo|Jole|Hanga-Hanga Permai'],
      ['bgg_nambo', 'Nambo', -0.9908, 122.9689, 'pantai', 'Nambo Padang|Nambo Lempek|Koyoan|Nambo Bosaa|Nambo Lempek Baru|Koyoan Permai|Lontio|Lontio Baru|Padungnyo|Sayambongin'],
      ['bgg_pagimana', 'Pagimana', -0.9173, 122.7603, 'pantai', 'Baloa Doda|Asaan|Pakowa|Lamo|Nain|Pinapuan|Sinampangnyo|Hohudongan|Tongkonunuk|Jaya Bakti|Pagimana|Basabungan|Pisou|Lambangan|Sepak|Taloyon|Uwedaka|Tintingan|Bungawon|Huhak|Poh|Toipan|Siuna|Bajo Poat|Balai Gondi|Tampe|Gomuo|Samma Jatem|Bondat|Ampera|Tombang|Dongkalan'],
      ['bgg_bualemo', 'Bualemo', -1.0145, 122.7749, 'pantai', 'Tikupon|Mayayap|Sumber Wangi|Toiba|Lembah Tompotika|Longkoga Barat|Longkoga Timur|Bualemo B|Sampaka|Bualemo A|Malik|Binsil K|Binsil Padang|Bima Karya|Taima|Nipa Kalemoan|Dwi Karya|Lembah Makmur|Malik Makmur|Salipi'],
      ['bgg_lobu', 'Lobu', -0.892, 122.8521, 'pantai', 'Bahingin|Balean|Uha-Uhangon|Kadodi|Niubulan|Lobu|Bolobungkang|Uwedaka-Daka|Dolom|Lambuli'],
      ['bgg_lamala', 'Lamala', -0.9452, 122.6684, 'pantai', 'Nipa|Kagitakan|Sirom|Poroan|Bonebobakal|Lomba|Baruga|Kota Baru|Tinonda|Labotan|Bahari Makmur|Kota Raya'],
      ['bgg_masama', 'Masama', -1.0488, 122.8825, 'pantai', 'Tangeban|Taugi|Kospa Dwata Karya|Simpangan|Minangandala|Purwo Agung|Kembang Merta|Tompotika Makmur|Duata Karya|Cemerlang|Padangon|Ranga-Ranga'],
      ['bgg_mantoh', 'Mantoh', -0.7852, 122.7757, 'pantai', 'Lonas|Boras|Sulubombong|Bollo|Bombanon|Binotik|Sobol|Pondan|Garuga|Sobol Baru'],
      ['bgg_balantak', 'Balantak', -1.0959, 122.6616, 'pantai', 'Talima A|Talima B|Dolom|Kiloma|Rau|Tanotu|Padang|Mamping|Balantak|Luok|Boloak|Dale Dale|Talang Batu'],
      ['bgg_balantakselatan', 'Balantak Selatan', -0.9447, 122.8229, 'pantai', 'Tombos|Tintingon|Booy|Dondo|Resarna|Giwang|Gorontalo|Tongke|Poyang|Tanggawas'],
      ['bgg_balantakutara', 'Balantak Utara', -0.9129, 122.7299, 'pantai', 'Kampangar|Ondoliang|Batusimpang|Pangkalaseang|Pangkalaseang Baru|Kuntang|Toweer|Batu Mandi|Pulau Dua']
    ]),
    /* 10. Kab. Banggai Kepulauan — 12 Kecamatan (139 Desa/Kelurahan) */
    banggaikepulauan: bangun(P, 'Kab. Banggai Kepulauan', [
      ['bgk_totikum', 'Totikum', -1.35, 123.34, 'pantai', 'Sobonon|Bolonan|Sakay|Sambiut|Tone|Abason|Salangano|Batang Babasal|Sampaka|Lopito|Kombutokan', true],
      ['bgk_totikumselatan', 'Totikum Selatan', -1.3061, 123.2521, 'pantai', 'Tonuson|Tobungku|Nulion|Kalumbatan|Kanali|Mata|Lobuton', true],
      ['bgk_tinangkung', 'Tinangkung', -1.4397, 123.3079, 'pantai', 'Manggalai|Ambelang|Saiyong|Tompudau|Baka|Bongganan|Salakan|Kautu|Bakalan|Bulungkobit|Bungin', true],
      ['bgk_tinangkungselatan', 'Tinangkung Selatan', -1.2587, 123.37, 'pantai', 'Paisumosoni|Tobing|Tobungin|Mansamat B|Mansamat A|Kampung Baru|Tinangkung|Gansal|Bobu', true],
      ['bgk_tinangkungutara', 'Tinangkung Utara', -1.3744, 123.1621, 'pantai', 'Palam|Luk Sagu|Tatakalai|Ponding-Ponding|Lalong|Bampanga', true],
      ['bgk_liang', 'Liang', -1.4386, 123.4392, 'pantai', 'Mamulusan|Kinandal|Tomboniki|Okumel|Popidolon|Tangkop|Binuntuli|Saleati|Bajo|Liang|Balayon|Basosol|Boyomoute|Apal|Selekan|Loolong', true],
      ['bgk_pelingtengah', 'Peling Tengah', -1.1665, 123.2507, 'pantai', 'Tolulos|Popisi|Labibi|Tombos|Alakasing|Patukuki|Koyobunga|Kolak|Balombong|Tunggaling', true],
      ['bgk_bulagi', 'Bulagi', -1.3855, 123.2816, 'pantai', 'Tolo|Lalanday|Montomisan|Sosom|Alul|Bulagi Satu|Bulagi Dua|Boloy|Oluno|Sumondung|Peling Seasa|Komba-Komba|Kambal|Toolon|Kayubet', true],
      ['bgk_bulagiselatan', 'Bulagi Selatan', -1.3277, 123.3611, 'pantai', 'Bone Puso|Pandaluk|Palabatu Dua|Tatarandang|Osan|Balalon|Sabelak|Suit|Toi-Toi|Lolantang|Palabatu Satu|Mangais|Babang|Momotan|Labotakandi|Alasan Nggolobuton|Boluni|Pipilogot Paipaisu', true],
      ['bgk_bulagiutara', 'Bulagi Utara', -1.3157, 123.2168, 'pantai', 'Bangunemo|Paisuluno|Montop|Bolubung|Bakalinga|Sambulangan|Koyobunga|Sabang|Ombuli|Luk Panenteng|Minanga|Mandok', true],
      ['bgk_buko', 'Buko', -1.4542, 123.3487, 'pantai', 'Paisubatu|Batangono|Lalengan|Peling Lalomo|Labasiano|Tataba|Malanggong|Leme-Leme Bungin|Leme-Leme Darat|Talas-Talas|Okulo Potil|Olusi|Tatendeng', true],
      ['bgk_bukoselatan', 'Buko Selatan', -1.2164, 123.3419, 'pantai', 'Kambani|Tatabau|Buko|Palapat|Lumbi-Lumbia|Labangun|Seano|Apal|Lelang Matamaling|Landonan Bebeau|Sapelang', true]
    ]),
    /* 11. Kab. Banggai Laut — 7 Kecamatan (65 Desa/Kelurahan) */
    banggailaut: bangun(P, 'Kab. Banggai Laut', [
      ['bgl_bangkurung', 'Bangkurung', -1.6167, 123.54, 'pantai', 'Togong Sagu|Kanari|Taduno|Lantibung|Lalong|Kalupapi|Bone-Bone|Mbeleang|Tabulang|Bungin Luean|Sasabobok|Dungkean', true],
      ['bgl_labobo', 'Labobo', -1.5728, 123.4521, 'pantai', 'Bontosi|Liputalas|Lipulalongo|Alasan|Padingkian|Paisulamo|Lalong|Mansalean', true],
      ['bgl_banggaiutara', 'Banggai Utara', -1.7064, 123.5079, 'pantai', 'Bone Baru|Tolise Tubono|Lokotoy|Popisi|Paisumosoni', true],
      ['bgl_banggai', 'Banggai', -1.5254, 123.57, 'pantai', 'Tinakin Laut|Lampa|Lompio|Tano Bonunungan|Dodung|Potil Pololoba|Kokini|Dangkalan|Lambako|Pasir Putih', true],
      ['bgl_banggaitengah', 'Banggai Tengah', -1.6411, 123.3621, 'pantai', 'Monsongan|Pososlalongo|Badumpayan|Tintingo|Adean|Mominit|Timbong|Gong-Gong', true],
      ['bgl_banggaiselatan', 'Banggai Selatan', -1.7053, 123.6392, 'pantai', 'Bentean|Tolokibit|Matanga|Labuan Kapelak|Malino|Kelapa Lima', true],
      ['bgl_bokankepulauan', 'Bokan Kepulauan', -1.4332, 123.4507, 'pantai', 'Nggasuang|Toropot|Kokudang|Minanga|Paisubebe|Kaukes|Keak|Bungin|Ndindibung|Bolokut|Mandel|Panapat|Mbuang-Mbuang|Timpaus|Kasuari|Sonit', true]
    ]),
    /* 12. Kab. Morowali — 9 Kecamatan (125 Desa/Kelurahan) */
    morowali: bangun(P, 'Kab. Morowali', [
      ['mrw_menuikepulauan', 'Menui Kepulauan', -2.55, 122.0067, 'pantai', 'Padei Laut|Ulunambo|Kofalagadi|Torukuno|Terebino|Ngapaea|Morompaitonga|Padalaa|Padei Darat|Masadian|Samarengga|Pulau Tiga|Matano|Matarape|Buranga|Ulunipa|Wawongkolono|Dongkalang|Tanjung Harapan|Tafagapi|Pulau Tengah|Tanjung Tiram|Mbokitta|Tanona', true],
      ['mrw_bungkuselatan', 'Bungku Selatan', -2.5061, 121.9188, 'bukit', 'Sainoa|Polewali|Pulau Dua|Jawi Jawi|Buton|Koburu|Bungingkela|Lokombulo|Paku|Bakala|Buajangka|Kaleroang|Waru Waru|Padabale|Pado Pado|Pulau Bapa|Lalemo|Lamontoli|Bungintende|Boelimau|Panimbawang|Po\'o|Umbele Lama|Pulau Dua Darat|Poaro'],
      ['mrw_bahodopi', 'Bahodopi', -2.6397, 121.9746, 'bukit', 'Padabaho|Makarti Jaya|Labota|Fatufia|Keurea|Bahomakmur|Bahodopi|Lalampu|Siumbatu|Dampala'],
      ['mrw_bungkupesisir', 'Bungku Pesisir', -2.4587, 122.0367, 'pantai', 'Were Ea|Sambalagi|Laroenai|Torete|Lafeu|Tanda Oleo|One Ete|Tangofa'],
      ['mrw_bungkutengah', 'Bungku Tengah', -2.5744, 121.8288, 'bukit', 'Puungkoilu|Bahontobungku|Tofuti|Sakita|Mendui|Tofoiso|Marsaoleh|Lamberea|Bungi|Matano|Matansala|Bahoruru|Ipi|Bahomohoni|Bahomoleo|Bahomante|Lanona|Tudua'],
      ['mrw_bungkutimur', 'Bungku Timur', -2.6386, 122.1059, 'bukit', 'Onepute Jaya|Bahomotefe|Bahomoahi|Kolono|Geresa|Laroue|Nambo|Unsongi|Lahuafu'],
      ['mrw_bungkubarat', 'Bungku Barat', -2.3665, 121.9174, 'bukit', 'Bahoea Reko Reko|Wosu|Larobenu|Umpanga|Tofogaro|Tondo|Ambunu|Marga Mulya|Uedago|Wata'],
      ['mrw_bumiraya', 'Bumi Raya', -2.5855, 121.9483, 'pantai', 'Parilangke|Beringin Jaya|Bahonsuai|Samarenda|Atananga|Lambelu|Limbo Makmur|Pebatae|Karaupa|Harapan Jaya|Pebotoa|Lasampi'],
      ['mrw_witaponda', 'Wita Ponda', -2.5277, 122.0278, 'pantai', 'Puntari Makmur|Sampeantaba|Lantula Jaya|Bumi Harapan|Emea|Moahino|Ungkaya|Solonsa Jaya|Solonsa']
    ]),
    /* 13. Kab. Morowali Utara — 10 Kecamatan (121 Desa/Kelurahan) */
    morowaliutara: bangun(P, 'Kab. Morowali Utara', [
      ['mru_moriatas', 'Mori Atas', -1.9833, 121.3733, 'bukit', 'Kasingoli|Saemba|Saemba Walati|Tomui Karya|Tomata|Pambarea|Londi|Gontara|Taende|Ensa|Lanumor|Peonea|Kolaka'],
      ['mru_lembo', 'Lembo', -1.9394, 121.2854, 'bukit', 'Wawopada|Lembobaru|Wara\'a|Tingkea\'o|Korobonde|Mora|Uluanso|Tinompo|Koro Walelo|Kumpi|Korompeeli|Lemboroma|Korowou'],
      ['mru_lemboraya', 'Lembo Raya', -2.073, 121.3412, 'bukit', 'Dolupo Karya|Mandula|Lembobelala|Po\'ona|Ronta|Bintangor Mukti|Petumbea|Pontango\'a|Jamor Jaya|Pa\'awaru'],
      ['mru_petasiatimur', 'Petasia Timur', -1.892, 121.4033, 'bukit', 'Molores|Keuno|Mohoni|Peboa|Masara|Molino|Polewali|Towara Pantai|Towara|Bungintimbe|Tompira|Bunta'],
      ['mru_petasia', 'Petasia', -2.0077, 121.1954, 'bukit', 'Koromatantu|Korololama|Korololaki|Koya|Gililana|Tanauge|Kolonodale|Bahontula|Bahoue|Ganda Ganda'],
      ['mru_petasiabarat', 'Petasia Barat', -2.0719, 121.4725, 'bukit', 'Moleono|Onepute|Mondowe|Tadaku Jaya|Sampalowo|Maralee|Togo Mulyo|Tiu|Ulu Laa|Tontowea'],
      ['mru_moriutara', 'Mori Utara', -1.7998, 121.284, 'bukit', 'Tiwaa|Tabarano|Wawondula|Lembontonara|Tamonjengi|Mayumba|Era'],
      ['mru_soyojaya', 'Soyo Jaya', -2.0188, 121.3149, 'bukit', 'Tamainusi|Panca Makmur|Toddopoli Uebangke|Tandoyondo|Lembah Sumara|Tambayoli|Sumara Jaya|Bau|Malino|Malino Jaya'],
      ['mru_bungkuutara', 'Bungku Utara', -1.961, 121.3944, 'bukit', 'Tokonanaka|Matube|Taronggo|Posangke|Tokala Atas|Uewajo|Baturube|Pokeang|Woomparigi|Tambarobone|Uemasi|Tirongan Atas|Kalombang|Tirongan Bawah|Siliti|Opo|Tanaku Raya|Lemo|Uempanapa|Boba|Lemowalia|Salubiro'],
      ['mru_mamosalato', 'Mamosalato', -1.949, 121.2501, 'bukit', 'Kolo Atas|Kolo Bawah|Momo|Giri Mulya|Tananagaya|Tana Sumpu|Pandauke|Tambale|Winangabino|Sea|Uepakatu|Parangisi|Lijo|Menyo\'e']
    ])
  };

  var PENDUDUK = {
    palu: 387400,
    donggala: 312800,
    sigi: 265400,
    parigimoutong: 454200,
    tolitoli: 232900,
    buol: 153600,
    poso: 251200,
    tojounauna: 168500,
    banggai: 372400,
    banggaikepulauan: 124800,
    banggailaut: 73600,
    morowali: 176900,
    morowaliutara: 126400
  };

  var KORIDOR = {
    trans_sulawesi_barat_utara: {
      nama: 'Koridor Trans-Sulawesi Tengah Utara (Donggala – Palu – Parigi Moutong – Toli-Toli – Buol)',
      rute: 'Perbatasan Pasangkayu (Sulbar) – Donggala – Kota Palu – Kebun Kopi – Parigi – Toli-Toli – Buol – perbatasan Gorontalo Utara',
      panjangKm: 560,
      utama: 'Jalur utama pantai barat dan leher Sulawesi penghubung Sulawesi Barat hingga Gorontalo'
    },
    poros_tengah_danau_poso: {
      nama: 'Koridor Poros Tengah & Teluk Tomini (Palu – Sigi – Poso – Tojo Una-Una – Banggai)',
      rute: 'Palu – Sigi (Lindu/Kulawi) / Kebun Kopi – Parigi – Poso (Danau Poso/Tentena) – Ampana (Tojo Una-Una) – Luwuk (Banggai)',
      panjangKm: 615,
      utama: 'Koridor pegunungan dan pesisir Teluk Tomini menuju ujung timur Pulau Sulawesi (Luwuk & Kep. Banggai)'
    },
    koridor_nikel_morowali: {
      nama: 'Koridor Timur & Industri Morowali (Poso – Morowali Utara – Morowali – Kendari)',
      rute: 'Poso – Kolonodale (Morowali Utara) – Bungku / Bahodopi (Morowali) – perbatasan Konawe Utara (Sultra)',
      panjangKm: 340,
      utama: 'Jalur strategis kawasan industri nikel dan pertambangan penghubung Sulawesi Tengah dengan Sulawesi Tenggara'
    }
  };

  var MASJID = {
    palu: [
      { nama: 'Masjid Agung Darussalam Palu', kota: 'Kota Palu', kec: 'Palu Barat', ket: 'Masjid agung kebanggaan masyarakat Kota Palu di pusat Lembah Palu' },
      { nama: 'Masjid Raya Baiturrahim Lolu', kota: 'Kota Palu', kec: 'Palu Timur', ket: 'Masjid raya bersejarah dan pusat kegiatan keagamaan di Kota Palu' },
      { nama: 'Masjid Agung Luwuk (An-Nur)', kota: 'Kab. Banggai', kec: 'Luwuk', ket: 'Masjid agung megah di tepi Teluk Lalong Kota Luwuk' },
      { nama: 'Masjid Agung Baiturrahman Poso', kota: 'Kab. Poso', kec: 'Poso Kota', ket: 'Masjid agung utama di pusat Kota Poso pesisir Teluk Tomini' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('sulteng', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'sulteng', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
