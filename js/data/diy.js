/* Data wilayah LENGKAP Provinsi DI Yogyakarta + GPS + medan + koridor + masjid ikonik. */
(function (g) {
  'use strict';

  function bangun(prov, nama, baris) {
    return {
      nama: nama, prov: prov,
      kec: baris.map(function (b) {
        return { id: b[0], nama: b[1], lat: b[2], lon: b[3], medan: b[4], desa: b[5].split('|') };
      })
    };
  }
  var P = 'DI Yogyakarta';

  var DATA = {
    /* 1. Kota Yogyakarta — 14 Kecamatan */
    yogyakarta: bangun(P, 'Kota Yogyakarta', [
      ['yogy_gondokusuman', 'Gondokusuman', -7.7956, 110.3695, 'kota', 'Baciro|Demangan|Klitren|Kotabaru|Terban'],
      ['yogy_mantrijeron', 'Mantrijeron', -7.7857, 110.354, 'kota', 'Gedongkiwo|Suryodiningratan|Mantrijeron'],
      ['yogy_kraton', 'Kraton', -7.8123, 110.3716, 'kota', 'Patehan|Panembahan|Kadipaten'],
      ['yogy_mergangsan', 'Mergangsan', -7.7811, 110.3854, 'kota', 'Brontokusuman|Keparakan|Wirogunan'],
      ['yogy_umbulharjo', 'Umbulharjo', -7.799, 110.3419, 'kota', 'Giwangan|Sorosutan|Pandeyan|Warungboto|Tahunan|Muja Muju|Semaki'],
      ['yogy_kotagede', 'Kotagede', -7.8067, 110.3945, 'kota', 'Prenggan|Purbayan|Rejowinangun'],
      ['yogy_danurejan', 'Danurejan', -7.7745, 110.3614, 'kota', 'Suryatmajan|Tegal Panggung|Bausasran'],
      ['yogy_pakualaman', 'Pakualaman', -7.8158, 110.3545, 'kota', 'Purwo Kinanti'],
      ['yogy_gondomanan', 'Gondomanan', -7.7875, 110.4012, 'kota', 'Prawirodirjan|Ngupasan'],
      ['yogy_ngampilan', 'Ngampilan', -7.7863, 110.3371, 'kota', 'Notoprajan|Ngampilan'],
      ['yogy_wirobrajan', 'Wirobrajan', -7.8185, 110.3848, 'kota', 'Patangpuluhan|Wirobrajan|Pakuncen'],
      ['yogy_gedongtengen', 'Gedong Tengen', -7.7707, 110.3806, 'kota', 'Pringgokusuman|Sosromenduran'],
      ['yogy_jetis', 'Jetis', -7.809, 110.3364, 'kota', 'Bumijo|Gowongan|Cokrodiningratan'],
      ['yogy_tegalrejo', 'Tegalrejo', -7.8015, 110.4078, 'kota', 'Tegalrejo|Kricak|Karangwaru']
    ]),
    /* 2. Kab. Sleman — 17 Kecamatan */
    sleman: bangun(P, 'Kab. Sleman', [
      ['slem_sleman', 'Sleman', -7.7156, 110.3556, 'kota', 'Catur Harjo|Triharjo|Tridadi|Pandowo Harjo|Tri Mulyo'],
      ['slem_moyudan', 'Moyudan', -7.6948, 110.3232, 'bukit', 'Sumberrahayu|Sumbersari|Sumber Agung|Sumberarum'],
      ['slem_minggir', 'Minggir', -7.7503, 110.36, 'bukit', 'Sendang Mulyo|Sendang Arum|Sendang Rejo|Sendangsari|Sendangagung'],
      ['slem_seyegan', 'Seyegan', -7.6855, 110.3886, 'bukit', 'Margoluwih|Margodadi|Margomulyo|Margoagung|Margokaton'],
      ['slem_godean', 'Godean', -7.7227, 110.2985, 'bukit', 'Sidorejo|Sidoluhur|Sidomulyo|Sidoagung|Sidokarto|Sidoarum|Sidomoyo'],
      ['slem_gamping', 'Gamping', -7.7386, 110.4073, 'bukit', 'Balecatur|Ambarketawang|Banyuraden|Nogotirto|Trihanggo'],
      ['slem_mlati', 'Mlati', -7.6721, 110.3389, 'bukit', 'Tirtoadi|Sumberadi|Tlogoadi|Sendangadi|Sinduadi'],
      ['slem_depok', 'Depok', -7.7572, 110.3247, 'bukit', 'Catur Tunggal|Maguwoharjo|Condong Catur'],
      ['slem_berbah', 'Berbah', -7.6989, 110.421, 'bukit', 'Sendang Tirto|Tegal Tirto|Jogo Tirto|Kali Tirto'],
      ['slem_prambanan', 'Prambanan', -7.6964, 110.289, 'bukit', 'Sumber Harjo|Wukir Harjo|Gayam Harjo|Sambi Rejo|Madu Rejo|Boko Harjo'],
      ['slem_kalasan', 'Kalasan', -7.7627, 110.3871, 'bukit', 'Purwo Martani|Tirto Martani|Taman Martani|Selo Martani'],
      ['slem_ngemplak', 'Ngemplak', -7.6645, 110.3785, 'bukit', 'Wedomartani|Umbulmartani|Widodo Martani|Bimo Martani|Sindumartani'],
      ['slem_ngaglik', 'Ngaglik', -7.7431, 110.2877, 'bukit', 'Sari Harjo|Sinduharjo|Minomartani|Suko Harjo|Sardonoharjo|Donoharjo'],
      ['slem_tempel', 'Tempel', -7.7277, 110.4342, 'bukit', 'Banyu Rejo|Tambak Rejo|Sumber Rejo|Pondok Rejo|Moro Rejo|Margo Rejo|Lumbung Rejo|Merdiko Rejo'],
      ['slem_turi', 'Turi', -7.6684, 110.3082, 'bukit', 'Bangun Kerto|Donokerto|Giri Kerto|Wono Kerto'],
      ['slem_pakem', 'Pakem', -7.7741, 110.3448, 'bukit', 'Purwo Binangun|Candi Binangun|Harjo Binangun|Pakem Binangun|Hargo Binangun'],
      ['slem_cangkringan', 'Cangkringan', -7.6768, 110.4214, 'bukit', 'Wukir Sari|Argo Mulyo|Glagah Harjo|Kepuh Harjo|Umbul Harjo']
    ]),
    /* 3. Kab. Bantul — 17 Kecamatan */
    bantul: bangun(P, 'Kab. Bantul', [
      ['bant_bantul', 'Bantul', -7.8889, 110.3289, 'kota', 'Palbapang|Ringin Harjo|Bantul|Trirenggo|Sabdodadi'],
      ['bant_srandakan', 'Srandakan', -7.8681, 110.2965, 'pesisir', 'Poncosari|Trimurti'],
      ['bant_sanden', 'Sanden', -7.9236, 110.3333, 'pesisir', 'Gadingsari|Gadingharjo|Srigading|Murtigading'],
      ['bant_kretek', 'Kretek', -7.8588, 110.3619, 'pesisir', 'Tirtohargo|Parangtritis|Donotirto|Tirtosari|Tirtomulyo'],
      ['bant_pundong', 'Pundong', -7.896, 110.2718, 'pesisir', 'Seloharjo|Panjangrejo|Srihardono'],
      ['bant_bambanglipuro', 'Bambang Lipuro', -7.9119, 110.3806, 'pesisir', 'Sidomulyo|Mulyodadi|Sumbermulyo'],
      ['bant_pandak', 'Pandak', -7.8454, 110.3122, 'pesisir', 'Caturharjo|Triharjo|Gilangharjo|Wijirejo'],
      ['bant_jetis', 'Jetis', -7.9305, 110.298, 'pesisir', 'Patalan|Canden|Sumber Agung|Trimulyo'],
      ['bant_imogiri', 'Imogiri', -7.8722, 110.3943, 'pesisir', 'Selopamioro|Sriharjo|Kebon Agung|Karang Tengah|Girirejo|Karangtalun|Imogiri|Wukirsari'],
      ['bant_dlingo', 'Dlingo', -7.8697, 110.2623, 'pesisir', 'Mangunan|Dlingo|Jatimulyo|Terong'],
      ['bant_pleret', 'Pleret', -7.936, 110.3604, 'pesisir', 'Wonokromo|Segoroyoso|Bawuran|Wonolelo'],
      ['bant_piyungan', 'Piyungan', -7.8378, 110.3518, 'pesisir', 'Sitimulyo|Srimulyo|Srimartani'],
      ['bant_banguntapan', 'Banguntapan', -7.9164, 110.261, 'pesisir', 'Tamanan|Jagalan|Singosaren|Wirokerten|Jambidan|Potorono|Baturetno|Banguntapan'],
      ['bant_sewon', 'Sewon', -7.901, 110.4075, 'pesisir', 'Pendowoharjo|Timbulharjo|Bangunharjo|Panggungharjo'],
      ['bant_kasihan', 'Kasihan', -7.8417, 110.2815, 'pesisir', 'Bangunjiwo|Tirtonirmolo|Tamantirto|Ngestiharjo'],
      ['bant_pajangan', 'Pajangan', -7.9474, 110.3181, 'pesisir', 'Triwidadi|Sendangsari|Guwosari'],
      ['bant_sedayu', 'Sedayu', -7.8501, 110.3947, 'pesisir', 'Argodadi|Argorejo|Argosari|Argomulyo']
    ]),
    /* 4. Kab. Kulon Progo — 12 Kecamatan */
    kulonprogo: bangun(P, 'Kab. Kulon Progo', [
      ['kulo_wates', 'Wates', -7.8617, 110.1578, 'kota', 'Karang Wuni|Sogan|Kulwaru|Ngestiharjo|Triharjo|Bendungan|Giri Peni|Wates'],
      ['kulo_temon', 'Temon', -7.8409, 110.1254, 'bukit', 'Jangkaran|Sindutan|Palihan|Glagah|Kali Dengen|Plumbon|Kedundang|Kaligintung|Temon Wetan|Temon Kulon|Kebonrejo|Janten|Karang Wuluh'],
      ['kulo_panjatan', 'Panjatan', -7.8964, 110.1622, 'bukit', 'Garongan|Kanoman|Depok|Bojong|Tayuban|Gotakan|Panjatan|Krembangan'],
      ['kulo_galur', 'Galur', -7.8316, 110.1908, 'bukit', 'Karang Sewu|Banaran|Kranggan|Nomporejo|Brosot|Pandowan|Tirta Rahayu'],
      ['kulo_lendah', 'Lendah', -7.8688, 110.1007, 'bukit', 'Wahyuharjo|Bumirejo|Jatirejo|Sidorejo|Gulurejo|Ngentakrejo'],
      ['kulo_sentolo', 'Sentolo', -7.8847, 110.2095, 'bukit', 'Demangrejo|Srikayangan|Tuksono|Salamrejo|Sukoreno|Kaliagung|Sentolo|Banguncipto'],
      ['kulo_pengasih', 'Pengasih', -7.8182, 110.1411, 'bukit', 'Tawangsari|Karangsari|Kedungsari|Margosari|Pengasih|Sendangsari|Sidomulyo'],
      ['kulo_kokap', 'Kokap', -7.9033, 110.1269, 'bukit', 'Hargomulyo|Hargorejo|Hargowilis|Kalirejo|Hargotirto'],
      ['kulo_girimulyo', 'Girimulyo', -7.845, 110.2232, 'bukit', 'Jatimulyo|Giripurwo|Pendoworejo|Purwosari'],
      ['kulo_nanggulan', 'Nanggulan', -7.8425, 110.0912, 'bukit', 'Banyuroto|Donomulyo|Wijimulyo|Tanjungharjo|Jati Sarono|Kembang'],
      ['kulo_kalibawang', 'Kalibawang', -7.9088, 110.1893, 'bukit', 'Banjararum|Banjarasri|Banjarharjo|Banjaroyo'],
      ['kulo_samigaluh', 'Samigaluh', -7.8106, 110.1807, 'bukit', 'Kebon Harjo|Banjarsari|Purwoharjo|Sidoharjo|Gerbosari|Ngargosari|Pagerharjo']
    ]),
    /* 5. Kab. Gunung Kidul — 18 Kecamatan */
    gunungkidul: bangun(P, 'Kab. Gunung Kidul', [
      ['gunu_wonosari', 'Wonosari', -7.9667, 110.6028, 'kota', 'Mulo|Wareng|Pulutan|Siraman|Karang Rejek|Baleharjo|Selang|Wonosari|Piyaman|Karang Tengah|Gari'],
      ['gunu_panggang', 'Panggang', -7.9459, 110.5704, 'bukit', 'Giriharjo|Giriwungu|Girimulyo|Girikarto|Girisekar|Girisuko'],
      ['gunu_purwosari', 'Purwosari', -8.0014, 110.6072, 'bukit', 'Girijati|Giriasih|Giricahyo|Giripurwo|Giritirto'],
      ['gunu_paliyan', 'Paliyan', -7.9366, 110.6358, 'bukit', 'Karang Duwet|Karang Asem|Mulusan|Giring|Sodo|Pampang|Grogol'],
      ['gunu_saptosari', 'Sapto Sari', -7.9738, 110.5457, 'bukit', 'Krambil Sawit|Kanigoro|Planjan|Monggol|Nglora|Jetis'],
      ['gunu_tepus', 'Tepus', -7.9897, 110.6545, 'bukit', 'Sidoharjo|Purwodadi|Giripanggung'],
      ['gunu_tanjungsari', 'Tanjungsari', -7.9232, 110.5861, 'bukit', 'Kemadang|Kemiri|Banjarejo|Ngestirejo|Hargosari'],
      ['gunu_rongkop', 'Rongkop', -8.0083, 110.5719, 'bukit', 'Melikan|Bohol|Pringombo|Botodayakan|Petir|Semugih|Karangwuni|Pucanganom'],
      ['gunu_girisubo', 'Girisubo', -7.95, 110.6682, 'bukit', 'Balong|Jepitu|Karangawen|Tileng|Nglindur|Songbanyu'],
      ['gunu_semanu', 'Semanu', -7.9475, 110.5362, 'bukit', 'Pacarejo|Candirejo|Dadapayu|Ngeposari|Semanu'],
      ['gunu_ponjong', 'Ponjong', -8.0138, 110.6343, 'bukit', 'Gombang|Sidorejo|Bedoyo|Karang Asem|Ponjong|Genjahan|Sumber Giri|Tambakromo|Sawahan|Umbul Rejo'],
      ['gunu_karangmojo', 'Karangmojo', -7.9156, 110.6257, 'bukit', 'Bendungan|Bejiharjo|Wiladeg|Kelor|Ngipak|Karangmojo|Gedang Rejo|Ngawis|Jati Ayu'],
      ['gunu_playen', 'Playen', -7.9942, 110.5349, 'bukit', 'Banyusoco|Plembutan|Bleberan|Getas|Dengok|Playen|Ngawu|Bandung|Logandeng|Gading|Banaran|Ngleri'],
      ['gunu_patuk', 'Patuk', -7.9788, 110.6814, 'bukit', 'Semoyo|Pengkok|Beji|Nglegi|Putat|Salam|Patuk|Ngoro Oro|Nglanggeran|Terbah'],
      ['gunu_gedangsari', 'Gedang Sari', -7.9195, 110.5554, 'bukit', 'Ngalang|Hargo Mulyo|Tegalrejo|Watu Gajah|Sampang'],
      ['gunu_nglipar', 'Nglipar', -8.0252, 110.592, 'bukit', 'Kedung Keris|Nglipar|Pengkol|Kedungpoh|Katongan|Pilang Rejo|Natah'],
      ['gunu_ngawen', 'Ngawen', -7.9279, 110.6686, 'bukit', 'Watu Sigar|Beji|Kampung|Jurang Jero|Sambirejo|Tancep'],
      ['gunu_semin', 'Semin', -7.9642, 110.5152, 'bukit', 'Kalitekuk|Kemejing|Semin|Pundung Sari|Karang Sari|Rejosari|Bulurejo|Sumberrejo|Candi Rejo']
    ])
  };

  var PENDUDUK = {
    yogyakarta: 415020,
    sleman: 1125800,
    bantul: 985770,
    kulonprogo: 443280,
    gunungkidul: 776580
  };

  var KORIDOR = {
    'yogyakarta|sleman': [['yogyakarta', 'yogy_gondokusuman'], ['sleman', 'slem_sleman']],
    'yogyakarta|bantul': [['yogyakarta', 'yogy_gondokusuman'], ['bantul', 'bant_bantul']],
    'yogyakarta|kulonprogo': [['yogyakarta', 'yogy_gondokusuman'], ['kulonprogo', 'kulo_wates']],
    'yogyakarta|gunungkidul': [['yogyakarta', 'yogy_gondokusuman'], ['gunungkidul', 'gunu_wonosari']],
    'sleman|klaten': [['sleman', 'slem_sleman'], ['klaten', '']],
    'sleman|kabmagelang': [['sleman', 'slem_sleman'], ['kabmagelang', '']],
    'kulonprogo|purworejo': [['kulonprogo', 'kulo_wates'], ['purworejo', '']],
    'gunungkidul|wonogiri': [['gunungkidul', 'gunu_wonosari'], ['wonogiri', '']]
  };

  var MASJID = {
    yogy_gondokusuman: ['Masjid Gedhe Kauman Yogyakarta', 'Masjid Jogokariyan', 'Masjid Syuhada Kotabaru'],
    slem_sleman: ['Masjid Kampus UGM'],
    bant_bantul: ['Masjid Agung Manunggal Bantul']
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('diy', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g._KK_PENDING_PROV = g._KK_PENDING_PROV || [];
    g._KK_PENDING_PROV.push(['diy', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK }]);
  }
})(typeof window !== 'undefined' ? window : this);
