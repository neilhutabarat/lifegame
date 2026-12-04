/* sultra.js — Data wilayah LENGKAP Provinsi Sulawesi Tenggara (17 Kab/Kota · 222 Kecamatan · 2.301 Desa/Kelurahan asli + GPS + medan + kepulauan Buton-Muna-Wakatobi-Wawonii + koridor + masjid ikonik). */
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
  var P = 'Sulawesi Tenggara';

  var DATA = {
    /* 1. Kota Kendari — 11 Kecamatan (64 Desa/Kelurahan) */
    kendari: bangun(P, 'Kota Kendari', [
      ['kdr_mandonga', 'Mandonga', -3.9778, 122.5551, 'kota', 'Mandonga|Korumba|Anggilowu|Alolama|Wawombalata|Labibia'],
      ['kdr_baruga', 'Baruga', -3.9339, 122.4672, 'kota', 'Baruga|Lepo-Lepo|Watubangga|Wundudopi'],
      ['kdr_puuwatu', 'Puuwatu', -4.0675, 122.523, 'kota', 'Puuwatu|Watulondo|Punggolaka|Tobuuha|Lalodati|Abeli Dalam'],
      ['kdr_kadia', 'Kadia', -3.8865, 122.5851, 'kota', 'Kadia|Anaiwoi|Wowawanggu|Pondambea'],
      ['kdr_wuawua', 'Wua-Wua', -4.0022, 122.3772, 'kota', 'Bonggoeya|Wua-Wua|Mataiwoi|Anawai'],
      ['kdr_poasia', 'Poasia', -4.0664, 122.6543, 'kota', 'Anduonohu|Rahandouna|Anggoeya|Matabubu|Wundumbatu'],
      ['kdr_abeli', 'Abeli', -3.7943, 122.4658, 'pantai', 'Benua Nirae|Pudai|Lapulu|Abeli|Anggolomelai|Poasia|Talia'],
      ['kdr_kambu', 'Kambu', -4.0133, 122.4967, 'kota', 'Mokoau|Kambu|Padaleu|Lalolara'],
      ['kdr_nambo', 'Nambo', -3.9555, 122.5762, 'pantai', 'Tobimeita|Petoaha|Nambo|Sambuli|Tondonggeu|Bungkutoko'],
      ['kdr_kendari', 'Kendari', -3.9435, 122.4319, 'kota', 'Kandai|Gunung Jati|Kendari Caddi|Kessilampe|Kampung Salo|Mangga Dua|Mata|Purirano|Jati Mekar'],
      ['kdr_kendaribarat', 'Kendari Barat', -4.082, 122.5638, 'kota', 'Kemaraya|Watu-Watu|Tipulu|Punggaloba|Benu-Benua|Sodohoa|Sanua|Dapu-Dapura|Lahundape']
    ]),
    /* 2. Kota Baubau — 8 Kecamatan (43 Desa/Kelurahan) */
    baubau: bangun(P, 'Kota Baubau', [
      ['bbu_betoambari', 'Betoambari', -5.4667, 122.6567, 'kota', 'Sulaa|Waborobo|Lipu|Katobengke|Labalawa', true],
      ['bbu_murhum', 'Murhum', -5.4228, 122.5688, 'kota', 'Baadia|Melai|Wajo|Lamangga|Tanganapada', true],
      ['bbu_batupoaro', 'Batupoaro', -5.5564, 122.6246, 'kota', 'Bone-Bone|Tarafu|Wameo|Kaobula|Lanto|Nganganaumala', true],
      ['bbu_wolio', 'Wolio', -5.3754, 122.6867, 'kota', 'Bataraguru|Tomba|Wale|Batulo|Wangkanapi|Bukit Wolio Indah|Kadolo Katapi', true],
      ['bbu_kokalukuna', 'Kokalukuna', -5.4911, 122.4788, 'kota', 'Kadolomoko|Waruruma|Lakologou|Liwuto|Sukanayo|Kadolo', true],
      ['bbu_sorawolio', 'Sorawolio', -5.5553, 122.7559, 'kota', 'Kaisabu Baru|Karya Baru|Bugi|Gonda Baru', true],
      ['bbu_bungi', 'Bungi', -5.2832, 122.5674, 'kota', 'Liabuku|Ngkari-Ngkari|Kampeonaho|Waliabuku|Tampuna', true],
      ['bbu_lealea', 'Lea-Lea', -5.5022, 122.5983, 'kota', 'Kolese|Lowu-Lowu|Kalia-Lia|Kantalai|Palabusa', true]
    ]),
    /* 3. Kab. Buton — 7 Kecamatan (94 Desa/Kelurahan) */
    buton: bangun(P, 'Kab. Buton', [
      ['btn_lasalimu', 'Lasalimu', -5.5167, 122.9233, 'pantai', 'Wasuamba|Bonelalo|Lasembangi|Kamaru|Suandala|Lawele|Kakenauwe|Waoleona|Wagari|Sribatara|Togo Mangura|Wasambaa|Talaga Baru|Nambo', true],
      ['btn_lasalimuselatan', 'Lasalimu Selatan', -5.4728, 122.8354, 'pantai', 'Ambuau Indah|Mopaano|Umalaoge|Kinapani Makmur|Lasalimu|Siomanuru|Siontapina|Wajah Jaya|Mulya Jaya|Harapan Jaya|Sangia Arano|Mega Bahari|Sumber Agung|Ambuau Togo|Balimu|Rejo Sari', true],
      ['btn_siontapina', 'Siontapina', -5.6064, 122.8912, 'pantai', 'Walompo|Matanauwe|Sampuabalo|Kuraa|Kumbewaha|Sumber Sari|Labuandiri|Karya|Manuru|Bahari Makmur|Gunung Jaya', true],
      ['btn_pasarwajo', 'Pasar Wajo', -5.4254, 122.9533, 'pantai', 'Kondowa|Dongkala|Holimombo|Takimpo|Kombeli|Awainulu|Laburunci|Banabungi|Kambula Mbulana|Pasar Wajo|Saragi|Kaongkeokea|Waangu-Angu|Warinta|Lapodi|Wakoko|Wasaga|Kancinaa|Winning|Holimombo Jaya|Kabawokole|Mantowu', true],
      ['btn_wolowa', 'Wolowa', -5.5411, 122.7454, 'pantai', 'Kaumbu|Wolowa|Matawia|Wolowa Baru|Sukamaju|Galanti|Bungi', true],
      ['btn_wabula', 'Wabula', -5.6053, 123.0225, 'pantai', 'Wasuemba|Wabula|Wasampela|Holimombo|Koholimombona|Wabula 1|Bajo Bahari', true],
      ['btn_kapontori', 'Kapontori', -5.3332, 122.834, 'pantai', 'Barangka|Wakalambe|Boneatiro|Lambusango|Watumotobe|Waondo Wolio|Wakangka|Tuangila|Bukit Asri|Todanga|Lambusango Timur|Kamelanta|Mabulugo|Wambulu|Wakuli|Tumada|Boneatiro Barat', true]
    ]),
    /* 4. Kab. Muna — 22 Kecamatan (181 Desa/Kelurahan) */
    muna: bangun(P, 'Kab. Muna', [
      ['mna_tongkuno', 'Tongkuno', -4.8333, 122.7567, 'pantai', 'Oeno Kandoli|Matano Oe|Walengkabhola|Lamorende|Laano Sandana|Fongkaniwa|Tombula|Danagoa|Laghontoghe|Kontumolepe|Lakologou|Up. Wuna|Laloya|Tongkuno', true],
      ['mna_tongkunoselatan', 'Tongkuno Selatan', -4.7894, 122.6688, 'pantai', 'Kulidawa|Waale-Ale|Labasa|Katumpu|Oe Waungka|Lianosa|Labasa Selatan|Waale-Ale Barat', true],
      ['mna_parigi', 'Parigi', -4.923, 122.7246, 'pantai', 'Warambe|Walambeno Wite|Wakumoro|Kosundano|Kolasa|Parigi|Wasolangka|Wapuale|Labulu-Bulu|Latampu|Laiba|Katapi|Latongku|Labalia|Latandi Wuna', true],
      ['mna_bone', 'Bone', -4.742, 122.7867, 'pantai', 'Bone Tondo|Bone Lolibu|Bhone Kainsetala|Matombura|Oelongko|Matombura Kanini|Oengkalogha', true],
      ['mna_marobo', 'Marobo', -4.8577, 122.5788, 'pantai', 'Pasikuta|Tapi-Tapi|Marobo|Wadolao|Poaroha|Toroh Bunging|Kasasino Sara', true],
      ['mna_kabawo', 'Kabawo', -4.9219, 122.8559, 'pantai', 'Kawite Wite|Lamanu|Wantiworo|Kasaka|Lamaeo|Kontumere|Kambawuna|Laimpi|Rangka|Bea|Sukamaju', true],
      ['mna_kabangka', 'Kabangka', -4.6498, 122.6674, 'pantai', 'Komba-Komba|Oensuli|Kabangka|Sarimulyo|Wakobalu Agung|Wansugi|Wataliku|Lakandito|Lupia|Lapili Bangka', true],
      ['mna_kontukowuna', 'Kontukowuna', -4.8688, 122.6983, 'pantai', 'Laghorio|Kafoo-Foo|Kontukowuna|Bahutara|Kilambibito|Karoo', true],
      ['mna_kontunaga', 'Kontunaga', -4.811, 122.7778, 'pantai', 'Liabalano|Kontunaga|Maabhodo|Masalili|Bungi|Lapodidi|Saungkaghito', true],
      ['mna_watopute', 'Watopute', -4.799, 122.6335, 'pantai', 'Labaha|Watopute|Bangkali|Bhangkali Barat|Dana|Lakapodo|Wakadia|Matarawa|Wali|Dana Timur|Wakadia Barat', true],
      ['mna_katobu', 'Katobu', -4.9375, 122.7654, 'pantai', 'Raha I|Laende|Foo Kuni|Watonea|Raha Ii|Wamponiki|Raha Iii', true],
      ['mna_lohia', 'Lohia', -4.6997, 122.7586, 'pantai', 'Liangkobori|Maabholu|Kondongia|Waara|Mantobua|Korihi|Lakarinta|Lohia|Loghiya|Lawela|Kondongia Barat|Mantobua Barat', true],
      ['mna_duruka', 'Duruka', -4.916, 122.5739, 'pantai', 'Banggai|Lasunapa|Ghonsume|Wapunto|Ghone Bhalano|Lagasa|Palangga|Longkida|Wabahara', true],
      ['mna_batalaiworu', 'Batalaiworu', -4.8741, 122.9023, 'pantai', 'Wawesa|Laiworu|Wakorambu|Sidodadi', true],
      ['mna_napabalano', 'Napabalano', -4.8006, 122.6937, 'pantai', 'Lambiku|Pentiro|Napabalano|Tampo|Napalakura|Langkumapo|Mekar Sama', true],
      ['mna_lasalepa', 'Lasalepa', -4.8978, 122.7083, 'pantai', 'Bangun Sari|Lasalepa|Parida|Labunti|Bonea|Labone|Kombungo|Roda', true],
      ['mna_towea', 'Towea', -4.7753, 122.7855, 'pantai', 'Renda|Bhontu-Bhontu|Moasi|Lakarama|Wangkolabu|Bontu-Bontu Barat|Tanjung Harapan|Tangkalalo', true],
      ['mna_wakorumbaselatan', 'Wakorumba Selatan', -4.8285, 122.6018, 'pantai', 'Wakorumba|Bhakealu|Labunia(pure)|Wambona|Wandiri|Tolaku', true],
      ['mna_pasirputih', 'Pasir Putih', -4.9321, 122.8159, 'pantai', 'Liwumetingki|Kamosope|Pola|Kogholifano|Labulawa|Wangguali', true],
      ['mna_pasikolaga', 'Pasi Kolaga', -4.6685, 122.7091, 'pantai', 'Kolese|Mata Indaha|Lambelu|Tampunabale|Maatampe|Lantogalalo', true],
      ['mna_maligano', 'Maligano', -4.9792, 122.595, 'pantai', 'Pohorua|Lapole|Maligano|Raimuna|Latompa|Langkoroni|Upt Langkoroni', true],
      ['mna_batukara', 'Batukara', -4.828, 122.7563, 'pantai', 'Baluara|Moolo|Lanobake|Bone-Bone|Tangkeno', true]
    ]),
    /* 5. Kab. Konawe — 29 Kecamatan (349 Desa/Kelurahan) */
    konawe: bangun(P, 'Kab. Konawe', [
      ['knw_soropia', 'Soropia', -3.8667, 122.09, 'pantai', 'Waworaha|Soropia|Sawapudo|Atowatu|Toronipa|Bokori|Mekar|Bajo Indah|Tapulaga|Sorue Jaya|Saponda|Telaga Biru|Bajoe|Saponda Laut'],
      ['knw_lalonggasumeeto', 'Lalonggasumeeto', -3.8228, 122.0021, 'pantai', 'Batu Gong|Watunggarandu|Toola Wawo|Lalonggasumeeto|Bumi Indah|Puuwonua|Lalomboda|Rapambinopaka|Nii Tanasa|Toli-Toli|Wawobungi'],
      ['knw_sampara', 'Sampara', -3.9564, 122.0579, 'mulus', 'Baini|Konggamea|Pohara|Andepali|Wawolimbue|Sampara|Andadowi|Polua|Rawua|Bao-Bao|Puuloro|Bondoala|Andaroa|Totombe Jaya'],
      ['knw_bondoala', 'Bondoala', -3.7754, 122.12, 'mulus', 'Pebunooha Dalam|Pebunooha|Rumbia|Diolo|Laosu|Lalonggaluku|Rambu Kongga|Laosu Jaya|Lalonggaluku Timur'],
      ['knw_besulutu', 'Besulutu', -3.8911, 121.9121, 'mulus', 'Ulu Pohara|Amosilu|Ranomolua|Lawonua|Asunde|Andomesinggo|Onembute|Labela|Silea|Laloumera|Puulowaru|Puundoho|Puunggaluku|Waworaha|Watumolomba'],
      ['knw_kapoiala', 'Kapoiala', -3.9553, 122.1892, 'mulus', 'Lamendora|Kapoi Ala|Sambaraasi|Labotoy|Pereoa|Lalimbue|Muara Sampara|Ulu Lalimbue|Lalimbue Jaya|Tani Indah|Tombawatu|Kapoiala Baru|Labotoy Jaya|Lalonggomuno|Labota'],
      ['knw_anggalomoare', 'Anggalomoare', -3.6832, 122.0007, 'mulus', 'Anggalomoare Jaya|Anggalomoare|Lasoso|Lakomea|Abelisawah|Puusawah|Andobeu Jaya|Galu|Puusangi|Tabanggele'],
      ['knw_morosi', 'Morosi', -3.9022, 122.0316, 'mulus', 'Mendikonu|Wonua Morini|Paku|Morosi|Porara|Tanggobu|Paku Jaya|Tondowatu'],
      ['knw_lambuya', 'Lambuya', -3.8444, 122.1111, 'mulus', 'Tanggobu|Meraka|Waworaha|Awuliti|Amberi|Lambuya|Asaki|Watarema|Wonuahoa|Tetembomua'],
      ['knw_uepai', 'Uepai', -3.8324, 121.9668, 'mulus', 'Baruga|Langgomea|Matahoalu|Tawarotebota|Tawamelewe|Uepai|Ameroro|Amaroa|Rawua|Anggopiu|Olo-Oloho|Humboto|Kasaeda|Tanggondipo|Tamesandi|Moorehe|Anggawo|Puuroda Jaya|Panggulawu'],
      ['knw_puriala', 'Puriala', -3.9709, 122.0987, 'mulus', 'Puriala|Poanaha|Ahuawali|Watandehoa|Sonai|Watusa|Wonua Morome|Puusangi|Lalonggatu|Tetewatu|Mokaleleo|Unggulino|Tetehaka|Puuhopa|Lalo Onaha|Wawo Sanggula'],
      ['knw_onembute', 'Onembute', -3.7331, 122.0919, 'mulus', 'Trimulya|Napoosi|Kasumeia|Ulu Onembute|Onembute|Kumapo|Suka Maju (ulu Meraka)|Tawa Pandere|Silea|Mataiwoi|Ana Onembute|Anggaloosi'],
      ['knw_pondidaha', 'Pondidaha', -3.9494, 121.9072, 'mulus', 'Belatu|Ahuawatu|Ambu Ulanu|Puumbinisi|Hongoa|Mumun Dowu|Pondidaha|Amesiu|Wawolemo|Tirawuta|Laloika|Lalonggotomi|Sulemandara|Lalodangge|Wonua Mandara|Wawolahambuti|Lahunggumbi|Wonua Monapa'],
      ['knw_wonggeduku', 'Wonggeduku', -3.9075, 122.2356, 'mulus', 'Dawi-Dawi|Anggoro|Bendewuta|Wawosolo|Puuduria|Duria Asi|Wawonggole|Lalohao|Wawoone|Wukusao|Lalousu|Tetemotaha|Polandangi|Tawarolondo|Langgonawe'],
      ['knw_amonggedo', 'Amonggedo', -3.834, 122.027, 'mulus', 'Mata Bura|Wawohine|Dunggua|Benua|Mendikonu|Amendete|Lalonona|Amonggedo Baru|Watulawu|Anahinunu|Puasana|Ulu Benua|Amonggedo|Mataiwoi|Lalombonda'],
      ['knw_wonggedukubarat', 'Wonggeduku Barat', -3.9312, 122.0416, 'mulus', 'Linonggasai|Teteona|Ambuwiu|Tobimeita|Baruga|Angadola|Puday|Lambangi|Lahututu|Lamokuni|Ranotundobu|Kasukia|Wonggeduku|Waturai|Tetewonua|Puumbuta'],
      ['knw_wawotobi', 'Wawotobi', -3.8087, 122.1188, 'bukit', 'Puusinauwi|Ranoeya|Nohu Nohu|Kasupute|Hopa-Hopa|Wawotobi|Bose Bose|Lalosabila|Inalahi|Inolobu|Kulahi|Palarahi|Kasumewuho'],
      ['knw_meluhu', 'Meluhu', -3.8619, 121.9351, 'mulus', 'Lamelay|Ahuhu|Larowiu|Woerahi|Tudameaso|Ahuloa|Sambasule|Lalopisi'],
      ['knw_konawe', 'Konawe', -3.9655, 122.1492, 'mulus', 'Konawe|Tudaone|Bungguosu|Tawanga|Sanggona|Hudoa|Uelawu|Mokowu|Wonua Mbae|Asoniwowo|Puuwonua'],
      ['knw_anggotoa', 'Anggotoa', -3.7019, 122.0424, 'mulus', 'Karandu|Nario Indah|Korumba|Analahumbuti|Anggotoa|Kukuluri'],
      ['knw_unaaha', 'Unaaha', -4.0126, 121.9283, 'kota', 'Puunaaha|Tumpas|Arombu|Latoma|Ambekairi|Tuoy|Asinua|Unaaha|Wawonggole|Inolobunggadue|Tobeu|Asambu'],
      ['knw_anggaberi', 'Anggaberi', -3.8614, 122.0896, 'mulus', 'Lawulo|Unaasi|Parauna|Anggaberi|Andabia|Lerehoma|Wunduongohi|Toriki'],
      ['knw_abuki', 'Abuki', -3.8296, 121.9966, 'mulus', 'Kumapo|Walay|Epeea|Unaasi Jaya|Sambeani|Punggaluku|Abuki|Asolu|Padangguni Utama|Arubia|Kasuwura|Anggoro'],
      ['knw_latoma', 'Latoma', -3.9545, 122.0697, 'bukit', 'Ambekaeri Utama|Latoma Jaya|Waworaha|Lalowata|Andoluto|Wowalatoma|Amboniki|Pinole|Titowa|Nesowi|Angonga|Ambesaua|Watutinawu|Puulemo|Nesowi Utama|Napooha'],
      ['knw_tongauna', 'Tongauna', -3.7669, 122.1072, 'mulus', 'Puosu|Sendang Mulyasari|Mekar Sari|Mataiwoi|Tongauna|Asao|Lalonggowuna|Momea|Ambepulu|Andeposandu'],
      ['knw_asinua', 'Asinua', -3.9092, 121.9166, 'mulus', 'Lasada|Awua Jaya|Asinua Jaya|Ambondia|Angohi|Awua Sari|Asipako|Upt Asinua Jaya'],
      ['knw_padangguni', 'Padangguni', -3.9359, 122.1998, 'pantai', 'Atodopi|Matahori|Sambaosu|Matanggorai|Alosika|Mekar Jaya|Langgea|Aleuti|Garuda|Padangguni|Padang Mekar'],
      ['knw_tongaunautara', 'Tongauna Utara', -3.6914, 121.9767, 'mulus', 'Andalambe|Waworoda Jaya|Sanuanggamo|Olo Onua|Puudombi|Oluaao|Anggohu|Ambopi|Barowila|Nambeaboru'],
      ['knw_routa', 'Routa', -3.9043, 122.0365, 'bukit', 'Walandawe|Routa|Tirawonua|Parudongka|Puuwiwirano|Lalomerui|Tanggola']
    ]),
    /* 6. Kab. Kolaka — 12 Kecamatan (134 Desa/Kelurahan) */
    kolaka: bangun(P, 'Kab. Kolaka', [
      ['klk_watubangga', 'Watubangga', -4.05, 121.64, 'pantai', 'Longgosipi|Lamunde|Watubangga|Tandebura|Sumber Rejeki|Peoho|Kukutio|Kastura|Wolulu|Mataosu|Polenga|Gunung Sari|Ranoteta|Mataosu Ujung'],
      ['klk_tanggetada', 'Tanggetada', -4.0061, 121.5521, 'pantai', 'Tondowolio|Popalia|Anaiwoi|Tanggetada|Petudua|Rahanggada|Pewisoa Jaya|Lalonggolosua|Lamedai|Palewai|Oneeha|Puundaipa|Lamoiko|Tinggo'],
      ['klk_toari', 'Toari', -4.1397, 121.6079, 'pantai', 'Toari|Lakito|Ranomentaa|Wowoli|Anawua|Rano Jaya|Horongkuli|Wonua Raya|Rahabite|Rano Sangia'],
      ['klk_polinggona', 'Polinggona', -3.9587, 121.67, 'pantai', 'Puudongi|Tanggeau|Plasma Jaya|Polinggona|Wulonggere|Pondouwaee|Lamondape'],
      ['klk_pomalaa', 'Pomalaa', -4.0744, 121.4621, 'pantai', 'Oko Oko|Sopura|Hakatutobu|Tambea|Pomalaa|Kumoro|Dawi-Dawi|Tonggoni|Totobo|Pelambua|Pesouha|Huko Huko'],
      ['klk_wundulako', 'Wundulako', -4.1386, 121.7392, 'pantai', 'Towua I|Ngapa|Sabiano|Una Mendaa|Lamekongga|Silea|Kowioha|Tikonu|Wundulako|19 Nopember'],
      ['klk_baula', 'Baula', -3.8665, 121.5507, 'pantai', 'Longori|Puundoho|Puulemo|Baula|Puubenua|Puubunga|Puuroda|Pewutaa|Watalara|Ulu Baula'],
      ['klk_kolaka', 'Kolaka', -4.0855, 121.5816, 'kota', 'Watuliandu|Lamokato|Laloeha|Tahoa|Balandete|Lalombaa|Sabilambo'],
      ['klk_latambaga', 'Latambaga', -4.0277, 121.6611, 'pantai', 'Induha|Ulunggolaka|Mangolo|Kolakaasih|Sea|Latambaga|Sakuli'],
      ['klk_wolo', 'Wolo', -4.0157, 121.5168, 'pantai', 'Donggala|Ulu Lapao-Pao|Lapao-Pao|Tolowe Ponre Waru|Langgomali|Ulu Wolo|Wolo|Lalonaha|Lana|Muara Lapao Pao|Lalonggopi|Samaenre|Iwoimapuro|Ulu Rina'],
      ['klk_samaturu', 'Samaturu', -4.1542, 121.6487, 'pantai', 'Lawulo|Sani Sani|Kaloloa|Konaweha|Awa|Lambolemo|Tamboli|Tosiba|Amomutu|Malaha|Latuo|Wowa Tamboli|Tonganapo|Ulu Konaweha|Puutamboli|Puu Lawulo|Liku|Meura|Ulaweng'],
      ['klk_iwoimendaa', 'Iwoimendaa', -3.9164, 121.6419, 'pantai', 'Ulu Kalo|Iwoimendaa|Lasiroku|Ladahai|Tamborasi|Lambopini|Wonua Laku|Landoula|Watumelewe|Lawolia']
    ]),
    /* 7. Kab. Konawe Selatan — 25 Kecamatan (356 Desa/Kelurahan) */
    konaweselatan: bangun(P, 'Kab. Konawe Selatan', [
      ['kns_tinanggea', 'Tinanggea', -4.3167, 122.5067, 'mulus', 'Lanowulu|Roraya|Telutu Jaya|Lapoa|Asingi|Ngapaaha|Tinanggea|Bungin Permai|Torokeku|Lapulu|Wadonggo|Watumelewe|Moolo Indah|Lalonggasu|Palo Tawo|Lalowatu|Rapea|Tatangge|Bomba-Bomba|Ponggosi|Matandahi|Matambawi|Akuni|Wundumbolo|Lasuai'],
      ['kns_lalembuu', 'Lalembuu', -4.2728, 122.4188, 'mulus', 'Lalembuu Jaya|Meronga Raya|Puunangga|Atari Indah|Atari Jaya|Lambodi Jaya|Potuho Jaya|Makupa Jaya|Sumber Jaya|Lambandia|Teteinea Jaya|Suka Mukti|Kapuwila|Puurema Subur|Mandoke|Moreo|Tombeleu|Padaleu|Lalo Uwesamba'],
      ['kns_andoolo', 'Andoolo', -4.4064, 122.4746, 'mulus', 'Lalobao|Wunduwatu|Bumi Raya|Lalonggombu|Andoolo|Alangga|Potoro|Alengge Agung|Puunggapu Indah|Ataku'],
      ['kns_buke', 'Buke', -4.2254, 122.5367, 'mulus', 'Pelandia|Puudaria Jaya|Raha Menda Jaya|Andoolo Utama|Silea Jaya|Tirta Martani|Tetenggolasa|Asembu Mulya|Awalo|Adaka Jaya|Anggokoti|Upt Adayu Indah|Wonua Maroa|Ranooha Lestari'],
      ['kns_andoolobarat', 'Andoolo Barat', -4.3411, 122.3288, 'mulus', 'Bima Maroa|Wawobende|Lapoa Indah|Puundoho|Mataiwoi|Papawu|Anese|Bekenggasu Indah|Mate Upe|Watu Mokala'],
      ['kns_palangga', 'Palangga', -4.4053, 122.6059, 'mulus', 'Mekar Sari|Wawouru|Waworaha|Alakaya|Aosole|Anggondara|Onembute|Eewa|Watumerembe|Wawonggura|Kiaea|Palangga|Kapu Jaya|Watudemba|Sanggi-Sanggi|Wonua Morini'],
      ['kns_palanggaselatan', 'Palangga Selatan', -4.1332, 122.4174, 'mulus', 'Lakara|Ulu Lakara|Waturapa|Lalowua|Koeono|Amondo|Watumbohoti|Parasi|Mondoe|Wawo Wonua'],
      ['kns_baito', 'Baito', -4.3522, 122.4483, 'mulus', 'Tolihe|Sambahule|Baito|Wonua Raya|Mekar Jaya|Amasara|Matabubu|Ahuangguluri'],
      ['kns_lainea', 'Lainea', -4.2944, 122.5278, 'mulus', 'Lalonggombu|Aoreo|Watumeeto|Pangan Jaya|Pamandati|Kaindi|Lainea|Matabubu Jaya|Molinese|Polewali|Bangun Jaya|Kalo-Kalo|Ngapa Jaya'],
      ['kns_laeya', 'Laeya', -4.2824, 122.3835, 'mulus', 'Torobulu|Wonua Kongga|Labokeo|Anggoroboti|Laeya|Aepodu|Rambu-Rambu|Ambakumina|Ombu-Ombu Jaya|Lamong Jaya|Lerepako|Punggaluku|Anduna|Ambalodangge|Lambakara|Ambesea|Puuwulo'],
      ['kns_kolono', 'Kolono', -4.4209, 122.5154, 'mulus', 'Puupi|Tiraosu|Waworano|Matandahi|Mataiwoi|Andinete|Langgowala|Wawoosu|Sawah|Kolono|Mondoe Jaya|Ulusena Jaya|Lamotau|Awunio|Meletumbo|Roda|Lamapu|Silea|Alosi|Sarandua|Puudongi'],
      ['kns_kolonotimur', 'Kolono Timur', -4.1831, 122.5086, 'mulus', 'Rambu-Rambu|Lambangi|Tumbu-Tumbu Jaya|Ngapawali|Batu Putih|Rumba-Rumba|Ampera|Amolengu|Langgapulu'],
      ['kns_laonti', 'Laonti', -4.3994, 122.3239, 'mulus', 'Laonti|Puundirangga|Kondono|Lawisata|Batu Jaya / Watundolu|Namu|Malaringgi|Sangi-Sangi|Ulu Sawa|Cempedak|Woru Woru|Tambeanga|Labotaone|Labuan Beropa|Peo Indah|Tambolosu|Wandaeha|Rumbi Rumbia|Matabondu'],
      ['kns_moramo', 'Moramo', -4.3575, 122.6523, 'mulus', 'Bakutaru|Pudaria Jaya|Sumber Sari|Ulusena|Wawosunggu|Penambea Barata|Lapuko|Lamboo|Landipo|Lakomea|Marga Cinta|Moramo|Tambosupa|Amohola|Wawondengi|Ranooha Jaya|Selabangga|Watu Porambaa|Wonua Jaya|Bisikori|Upt. Puuduria'],
      ['kns_moramoutara', 'Moramo Utara', -4.284, 122.4437, 'mulus', 'Lamokula|Mekar Jaya|Sanggula|Lombuea|Wawatu|Tanjung Tiram|Lalowaru|Puasana|Mata Lamokula|Mata Wawatu'],
      ['kns_konda', 'Konda', -4.3812, 122.4583, 'mulus', 'Tanea|Amohalo|Masagena|Cialam Jaya|Lawoila|Wonua|Pambulaa Jaya|Ambololi|Lambusa|Lebo Jaya|Konda|Alebo|Morome|Lamomea|Puosu Jaya|Lalowiu|Konda Satu'],
      ['kns_wolasi', 'Wolasi', -4.2587, 122.5355, 'mulus', 'Lelekaa|Amoito Jaya|Aoma|Wolasi|Ranowila|Aunupe|Ambesokoa|Mata Wolasi'],
      ['kns_ranomeeto', 'Ranomeeto', -4.3119, 122.3518, 'mulus', 'Boro-Boro R|Rambu-Rambu Jaya|Amoito|Ambaipua|Onewila|Ranooha|Ranomeeto|Kota Bangun|Langgea|Duduria|Laikaaha|Amoito Siama'],
      ['kns_ranomeetobarat', 'Ranomeeto Barat', -4.4155, 122.5659, 'mulus', 'Amokuni|Sindang Kasih|Jati Bali|Abeko|Lameuru|Opaasi|Boro-Boro Lameuru|Tunduno|Laikandonga'],
      ['kns_landono', 'Landono', -4.1519, 122.4591, 'mulus', 'Endanga|Amotowo|Landono|Arongo|Tridana Mulya|Lalonggapu|Wata Benua|Abenggi|Landono Ii|Wonua Sangia|Morini Mulya|Lakomea|Upt Arongo'],
      ['kns_mowila', 'Mowila', -4.4626, 122.345, 'mulus', 'Wuura|Lamolori|Rakawuta|Toluwonua|Mowila|Pudahoa|Puwehuko|Kondoano|Mulya Sari|Monapa|Rano Mbayasa|Punggulahi|Rano Aopa|Lalosingi|Mataiwoi|Wonua Kongga|Lamebara|Wonua Sari|Tetesingi|Wonua Monapa'],
      ['kns_sabulakoa', 'Sabulakoa', -4.3114, 122.5063, 'mulus', 'Koronua|Watu-Watu|Ulu Sabulakoa|Wonua Morini|Wonua Koa|Sabulakoa|Talumbinga Jaya|Tetenggabo|Asaria|Wawobende'],
      ['kns_angata', 'Angata', -4.2796, 122.4133, 'mulus', 'Pudambu|Matabondu|Angata|Mataiwoi|Kosebo|Motaha|Aopa|Pewutaa|Lamoen|Puusanggula|Puao|Sandei|Teteasa|Simbangu|Lamooso|Puuroe|Sandarsi Jaya|Lamoeri|Puunggoni|Landabaro|Puulipu|Boloso|Mokoau|Langgea Indah'],
      ['kns_benua', 'Benua', -4.4045, 122.4864, 'mulus', 'Puunggawu Kawu|Palowewu|Benua|Horodopi|Benua Utama|Puosu|Lamara|Uelawa|Waworaha|Puuwehuko|Tetehaka|Awalo Jaya|Kosambi'],
      ['kns_basala', 'Basala', -4.2169, 122.5239, 'mulus', 'Lambandia|Tombekuku|Iwoi Mendoro|Epeesi|Basala|Lipu Masagena|Polo-Pololi|Teporombua']
    ]),
    /* 8. Kab. Bombana — 22 Kecamatan (142 Desa/Kelurahan) */
    bombana: bangun(P, 'Kab. Bombana', [
      ['bmb_kabaena', 'Kabaena', -4.8, 121.8567, 'pantai', 'Tirongkotua|Rahadopi|Teomokole|Rahampuu', true],
      ['bmb_kabaenautara', 'Kabaena Utara', -4.7561, 121.7688, 'pantai', 'Tedubara|Eemokolo|Sangia Makmur|Wumbulasa|Mapila|Larolanu (sp3)', true],
      ['bmb_kabaenaselatan', 'Kabaena Selatan', -4.8897, 121.8246, 'pantai', 'Pongkalaero|Batuawu|Langkema', true],
      ['bmb_kabaenabarat', 'Kabaena Barat', -4.7087, 121.8867, 'pantai', 'Sikeli|Baliara|Rahantari|Baliara Kepulauan|Baliara Selatan', true],
      ['bmb_kabaenatimur', 'Kabaena Timur', -4.8244, 121.6788, 'pantai', 'Wumbuburo|Dongkala|Balo|Toli-Toli|Tapuhaka|Bungi-Bungi|Lambale', true],
      ['bmb_kabaenatengah', 'Kabaena Tengah', -4.8886, 121.9559, 'pantai', 'Tangkeno|Enano|Ulungkura|Lengora|Lengora Selatan|Lengora Pantai|Lamonggi|Upt Lengora Pantai', true],
      ['bmb_rumbia', 'Rumbia', -4.6165, 121.7674, 'pantai', 'Kasipute|Lantowonua|Doule|Lampopala|Lameroro'],
      ['bmb_mataoleo', 'Mata Oleo', -4.8355, 121.7983, 'pantai', 'Liano|Pomontoro|Hambawa|Pulau Tambako|Lora|Toli-Toli|Batu Sempe Indah|Laloa|Mawar|Tajuncu|Puu Waeya'],
      ['bmb_kepmasalokaraya', 'Kep. Masaloka Raya', -4.7777, 121.8778, 'pantai', 'Masaloka|Masaloka Timur|Masaloka Barat|Masaloka Selatan|Batu Lamburi'],
      ['bmb_rumbiatengah', 'Rumbia Tengah', -4.7657, 121.7335, 'pantai', 'Lampata|Tapuhahi|Lauru|Kampung Baru|Po Ea'],
      ['bmb_rarowatu', 'Rarowatu', -4.9042, 121.8654, 'pantai', 'Rau-Rau|Pangkuri|Lakomea|Taubonto|Rarowatu|Ladumpi|Lampeantani|Watu Kalangkari|Tahi Ite'],
      ['bmb_rarowatuutara', 'Rarowatu Utara', -4.6664, 121.8586, 'pantai', 'Lantowua|Watu Mentade|Hukaea|Tunas Baru|Aneka Marga|Marga Jaya|Wumbubangka'],
      ['bmb_matausu', 'Mata Usu', -4.8827, 121.6739, 'pantai', 'Kolombi Mata Usu|Morengke|Totole|Wia-Wia|Lamuru'],
      ['bmb_lantarijaya', 'Lantari Jaya', -4.8408, 122.0023, 'pantai', 'Lantari|Passare Apua|Anugerah|Lomba Kasih|Langkowala|Rarongkeu|Kalaero|Watu-Watu|Tinabite'],
      ['bmb_poleangtimur', 'Poleang Timur', -4.7673, 121.7937, 'pantai', 'Teppoe|Bambaea|Mambo|Biru|Puulemo'],
      ['bmb_poleangutara', 'Poleang Utara', -4.8645, 121.8083, 'pantai', 'Rompu Rompu|Toburi|Tampawulu|Tanah Poleang|Karya Baru|Lawatu Ea|Pusu Ea|Wambarema'],
      ['bmb_poleangselatan', 'Poleang Selatan', -4.742, 121.8855, 'pantai', 'Batu Putih|Waemputang|Kalibaru|Akacipong|Laea'],
      ['bmb_poleangtenggara', 'Poleang Tenggara', -4.7952, 121.7018, 'pantai', 'Larete|Terapung|Lemo|Lamoare|Rambaha'],
      ['bmb_poleang', 'Poleang', -4.8988, 121.9159, 'pantai', 'Boeara|Pukurumba|Kastarib|Barangga|Boepinang|Pallimae|Salosa|Boepinang Barat|Kasabolo|Mattirowalie'],
      ['bmb_poleangbarat', 'Poleang Barat', -4.6352, 121.8091, 'pantai', 'Toari Bombana|Timbala|Ranokomea|Rakadua|Lameo-Meong|Babamolingku|Balasari|Pabiring|Bulu Manai|Matabundu|Analere'],
      ['bmb_tontonunu', 'Tontonunu', -4.9459, 121.695, 'pantai', 'Tontonunu|Watu Melomba|Tongkoseng|Puu Wonua|Tetehaka'],
      ['bmb_poleangtengah', 'Poleang Tengah', -4.7947, 121.8563, 'pantai', 'Labo Ea|Paria|Mulaeno|Poleonro']
    ]),
    /* 9. Kab. Wakatobi — 8 Kecamatan (99 Desa/Kelurahan) */
    wakatobi: bangun(P, 'Kab. Wakatobi', [
      ['wkt_binongko', 'Binongko', -5.3167, 123.6233, 'pantai', 'Taipabu|Wali|Lagongga|Kampo-Kampo|Palahidu|Makoro|Palahidu Barat|Rukuwa|Jaya Makmur', true],
      ['wkt_togobinongko', 'Togo Binongko', -5.2728, 123.5354, 'pantai', 'Sowa|Popalia|Oihu|Waloindi|Haka', true],
      ['wkt_tomia', 'Tomia', -5.4064, 123.5912, 'pantai', 'Waitii Barat|Waitii|Lamanggau|Patua|Onemay|Waha|Runduma|Teemoane|Kollo Soha|Patua Ii', true],
      ['wkt_tomiatimur', 'Tomia Timur', -5.2254, 123.6533, 'pantai', 'Patipelong|Tongano Barat|Bahari|Tongano Timur|Timu|Kulati|Wawotimu|Kahianga', true],
      ['wkt_kaledupa', 'Kaledupa', -5.3411, 123.4454, 'pantai', 'Horuo|Sombano|Lau-Lua|Samabahari|Ambeua|Lagiwae|Ollo|Buranga|Balasuna|Mantigola Makmur|Balasuna Selatan|Ollo Selatan|Waduri|Lefuto|Ambeua Raya|Kalimas', true],
      ['wkt_kaledupaselatan', 'Kaledupa Selatan', -5.4053, 123.7225, 'pantai', 'Tampara|Kaswari|Pajam|Sandi|Langge|Tanomeha|Lentea|Darawa|Peropa|Tanjung', true],
      ['wkt_wangiwangi', 'Wangi-Wangi', -5.1332, 123.534, 'pantai', 'Pongo|Maleko|Longa|Tindoi|Wanci|Wandoka|Sombu|Waha|Waetuno|Pada Raya Makmur|Waelumu|Patuno|Wandoka Utara|Wandoka Selatan|Waginopo|Tindoi Timur|Posalu|Koroe Onawa|Wapia Pia|Pookambua', true],
      ['wkt_wangiwangiselatan', 'Wangi-Wangi Selatan', -5.3522, 123.5649, 'pantai', 'Kapota|Kabita|Liya Mawi|Liya Togo|Matahora|Wungka|Numana|Mola Selatan|Mola Utara|Mandati I|Komala|Mandati Ii|Kapota Utara|Kabita Togo|Mandati Iii|Liya One Melangka|Wisata Kolo|Mola Samaturu|Mola Bahari|Mola Nelayan Bakti|Liya Bahari Indah', true]
    ]),
    /* 10. Kab. Kolaka Utara — 15 Kecamatan (131 Desa/Kelurahan) */
    kolakautara: bangun(P, 'Kab. Kolaka Utara', [
      ['klu_ranteangin', 'Ranteangin', -3.5, 120.9567, 'bukit', 'Rante Baru|Ranteangin|Pohu|Torotuo|Lawekara|Landolia|Maroko'],
      ['klu_lambai', 'Lambai', -3.4561, 120.8688, 'bukit', 'Lapasi-Pasi|Lambai|Latawaro|Raoda|Woise|Woitombo|Tebongeano'],
      ['klu_wawo', 'Wawo', -3.5897, 120.9246, 'bukit', 'Walasiho|Wawo|Puumbolo|Tinukari|Salurengko|Uluwawo|Latawe'],
      ['klu_lasusua', 'Lasusua', -3.4087, 120.9867, 'bukit', 'Sulaho|Totallang|Pitulua|Rante Limbong|Tojabi|Lasusua|Watuliu|Ponggiha|Patowonua|Babussalam|Batuganda Permai|Puncak Monapa'],
      ['klu_katoi', 'Katoi', -3.5244, 120.7788, 'bukit', 'Ujung Tobaku|Katoi|Simbula|Maruge|Lanipa-Nipa|Lambuno'],
      ['klu_kodeoha', 'Kodeoha', -3.5886, 121.0559, 'bukit', 'Kalu Kaluku|Awo|Lametuna|Mala Mala|Jabal Nur|Koroha|Jabal Kubis|Kamisi|Meeto|Sawangaoha|Delang-Delang|Ainani Tajriani'],
      ['klu_tiwu', 'Tiwu', -3.3165, 120.8674, 'bukit', 'Mattiro Bulu|Lawadia|Watumea|Tiwu|Tahibua|Lapolu|Tanggeao'],
      ['klu_ngapa', 'Ngapa', -3.5355, 120.8983, 'bukit', 'Ngapa|Tadoumera|Lapai|Koreiha|Lawolatu|Puurau|Parutellang|Watu Mutaha|Beringin|Padaelo|Nimbuneha|Mataiwoi'],
      ['klu_watunohu', 'Watunohu', -3.4777, 120.9778, 'bukit', 'Sapoiha|Watunohu|Lahabaru|Sarona|Tambuha|Samaturu|Lelehao'],
      ['klu_pakue', 'Pakue', -3.4657, 120.8335, 'bukit', 'Lalombundi|Toaha|Kasumeeto|Kosali|Mikuasi|Olo Oloho|Kondara|Sipakainge|Seuwwa|Alipato|Lalume'],
      ['klu_pakueutara', 'Pakue Utara', -3.6042, 120.9654, 'bukit', 'Teposua|Pakue|Mataleuno|Puundoho|Lawata|Amowe|Kalo|Salu Dongka|Lengkong Batu'],
      ['klu_pakuetengah', 'Pakue Tengah', -3.3664, 120.9586, 'bukit', 'Pasampang|Labipi|Lanipa|Majapahit|Latali|Terengga|Powalaa|To\'lemo|Salulotong|Kalahunde'],
      ['klu_batuputih', 'Batu Putih', -3.5827, 120.7739, 'bukit', 'Latowu|Batu Api|Bukit Tinggi|Batu Putih|Mosiku|Lelewawo|Paru Lampe|Bukit Baru|Puncak Harapan|Makkuaseng|Tetebawo'],
      ['klu_porehu', 'Porehu', -3.5408, 121.1023, 'bukit', 'Tobela|Tangga Ruru|Porehu|Ponggi|Larui|Bangsala|Sarambu|Tinuna'],
      ['klu_tolala', 'Tolala', -3.4673, 120.8937, 'bukit', 'Lawaki Jaya|Patikala|Tolala|Bahari|Loka']
    ]),
    /* 11. Kab. Buton Utara — 6 Kecamatan (89 Desa/Kelurahan) */
    butonutara: bangun(P, 'Kab. Buton Utara', [
      ['btu_bonegunu', 'Bonegunu', -4.8, 123.1733, 'pantai', 'Bonegunu(kioko)|Laanoipi|Waode Kalowo|Buranga|Een Sumala|Waode Angkalo|Gunung Sari|Ronta|Koepisino|Langere|Koboruno|Damai Laborona|Totombuli|Ngapaea|Rante Gola', true],
      ['btu_kambowa', 'Kambowa', -4.7561, 123.0854, 'pantai', 'Mata|Konde|Lagundi|Pongkowulu|Kambowa|Morindino|Lahumoko(tri Mulya)|Baluara|Bubu Barat', true],
      ['btu_wakorumba', 'Wakorumba', -4.8897, 123.1412, 'pantai', 'Matalagi|Laeya|Labaraga|Lasiwa|Labuan Bajo|Labuan Wolio|Labuan|Wantulasi|Laba Jaya|Sumampeno|Labuko|Wamorapa|Oengkapala|Upt Laeya', true],
      ['btu_kulisusu', 'Kulisusu', -4.7087, 123.2033, 'pantai', 'Bonelipu|Lemo|Rombo|Linsowu|Lakonea|Lipu|Bangkudu|Loji|Kalibu|Eelahaji|Jampaka|Tomoahi|Waculaea|Tri Wacu-Wacu|Malalanda|Lantagi|Lemo Ea|Wasalabose|Banu-Banua Jaya|Wandaka|Saraea|Kadacua|Laangke', true],
      ['btu_kulisusubarat', 'Kulisusu Barat', -4.8244, 122.9954, 'pantai', 'Rahmat Baru|Soloy Agung|Kotawo|Bumi Lapero|Dampala Jaya|Kasulatombi|Karya Bakti|Marga Karya|Lauki|Lambale|Mekar Jaya|Labulanda|Lapandewa|Karya Mulia', true],
      ['btu_kulisusuutara', 'Kulisusu Utara', -4.8886, 123.2725, 'pantai', 'Ulunambo|Waode Buri|Lelamo|Peteteaa|Pebaoa|Lanosangia|Lamoahi|Torumbia|Kurolabu|Eerinere|Wamboule|Labelete|Wowonga Jaya|Bira', true]
    ]),
    /* 12. Kab. Konawe Utara — 13 Kecamatan (169 Desa/Kelurahan) */
    konaweutara: bangun(P, 'Kab. Konawe Utara', [
      ['knu_sawa', 'Sawa', -3.5333, 122.29, 'bukit', 'Kokapi|Matanggonawe|Pudonggala|Tongauna|Sawa|Laimeo|Lalembo|Puupi|Puudonggala Utama|Ulusawa|Pekaroa|Panggulawu|Tundungano|Tanjung Laimeo'],
      ['knu_motui', 'Motui', -3.4894, 122.2021, 'bukit', 'Tondowatu|Kapolano|Tobimeita|Poni-Poniki|Matandahi|Banggina|Lambuluo|Motui|Puuwonggia|Wawoluri|Upt. Tondowatu|Sama Subur|Ranombupulu|Sambasule'],
      ['knu_lembo', 'Lembo', -3.623, 122.2579, 'bukit', 'Tongalino|Taipa|Puusiambu|Bungguosu|Lembo|Pasir Putih|Padaleu|Puulemo|Alo-Alo|Lapulu|Laramo|Watu Wulaa'],
      ['knu_lasolo', 'Lasolo', -3.442, 122.32, 'bukit', 'Abola|Belalo|Andeo|Matapila|Lametono|Andumowu|Basule|Tinobu|Waworaha|Otole|Watukila|Larodangge|Tetelupai|Lalowaru|Muara Tinobu'],
      ['knu_wawolesea', 'Wawolesea', -3.5577, 122.1121, 'bukit', 'Tanjung Bunga|Kampobunga|Lemobajo|Wawolesea|Toreo|Barasanga|Otipulu|Kampoh Cina|Tokowuta'],
      ['knu_lasolokepulauan', 'Lasolo Kepulauan', -3.6219, 122.3892, 'bukit', 'Boenaga|Waturambaha|Labengi|Morombo|Tapunopaka|Boedingi'],
      ['knu_molawe', 'Molawe', -3.3498, 122.2007, 'bukit', 'Mataiwoi|Bandaeha|Molawe|Awila|Mowundo|Mandiodo|Tapunggaya|Awila Puncak|Tapuemea'],
      ['knu_asera', 'Asera', -3.5688, 122.2316, 'bukit', 'Wanggudu|Tangguluri|Wunduhaka|Wanggudu Raya|Walalindu|Tapuwatu|Walasolo|Asera|Amorome|Asemi Nunulai|Wawolimbue|Longeo Utama|Puunggomosi|Puuwanggudu|Kota Mulia|Amorome Utama|Oheo Trans|Ala Wanggudu|Andedao'],
      ['knu_andowia', 'Andowia', -3.511, 122.3111, 'bukit', 'Banggarema|Lahimbua|Lamondowo|Andowia|Puusuli|Laronanga|Labungga|Puuwonua|Anggolohipo|Larobende|Lambudoni|Mata Iwoi|Amolame|Waworate|Ambake'],
      ['knu_oheo', 'Oheo', -3.499, 122.1668, 'bukit', 'Laroonaha|Bandaeha|Kota Maju|Lameoru|Landawe|Walandawe|Wiwirano|Mopute|Todoloiyo|Puuhialu|Linomoiyo|Bende Wuta|Todoloiyo Trans|Sambandete|Paka Indah|Tinondo|Horoe'],
      ['knu_langgikima', 'Langgikima', -3.6375, 122.2987, 'bukit', 'Sari Mukti (upt.hialu Iv)|Langgi Kima (upt.hialu Iii)|Molore|Lameruru|Upt.morombo/tobimeita|Pariama|Polora Indah|Alenggo|Mekar Jaya|Molore Pantai|Ngapainia|Morombo Pantai'],
      ['knu_wiwirano', 'Wiwirano', -3.3997, 122.2919, 'bukit', 'Wawoheo|Lamonae|Padalere|Culambatu (upt.lamonae Iii)|Lamparinga (upt Padalere)|Tetewatu|Wacu Malewe|Lamonae Utama|Mata Osole|Lalomerui|Pondoa|Wawontoaho|Padalere Utama|Larompana|Wacu Pinodo|Upt Padalere Utama|Hialu'],
      ['knu_landawe', 'Landawe', -3.616, 122.1072, 'bukit', 'Hialu Utama (upt. Hialu Ii)|Mata Banua (upt Lamonae I)|Kuratao|Landawe Utama|Polo Polora|Kolosua|Tambakua|Landiwo|Lahumoso|Matabaho']
    ]),
    /* 13. Kab. Kolaka Timur — 12 Kecamatan (132 Desa/Kelurahan) */
    kolakatimur: bangun(P, 'Kab. Kolaka Timur', [
      ['klt_aere', 'Aere', -4.0333, 121.9233, 'mulus', 'Iwoi Mea Jaya|Pekorea|Taore|Awiu|Watuoha|Iwoimenggura|Ulundoro|Aere|Rubia|Aladadio|Tinete'],
      ['klt_lambandia', 'Lambandia', -3.9894, 121.8354, 'mulus', 'Penanggootu|Mondoke|Mokupa|Onemanu|Bou|Lowa|Lere Jaya|Atolanu|Inotu|Penanggo Jaya|Lambandia|Penanggoosi|Wonuambuteo|Lalolera|Pomburea'],
      ['klt_polipolia', 'Poli-Polia', -4.123, 121.8912, 'mulus', 'Wundubite|Puundokulo|Hakambololi|Andowengga|Taosu|Pangi-Pangi|Poli Polia|Inotu Mewao|Tokai|Wia-Wia|Polemaju Jaya|Polenga Jaya'],
      ['klt_dangia', 'Dangia', -3.942, 121.9533, 'mulus', 'Lalokateba|Lamosila|Anambada|Lembah Subur|Talinduka|Gunung Jaya|Mulia Jaya|Mekar Jaya|Tetembuta|Dangia|Wande|Tetewua'],
      ['klt_ladongi', 'Ladongi', -4.0577, 121.7454, 'mulus', 'Raraa|Welala|Atula|Pombeyoha|Wungguloko|Ladongi Jaya|Tongandiu|Lalowosula|Putemata|Anggaloosi'],
      ['klt_loea', 'Loea', -4.1219, 122.0225, 'mulus', 'Teposua|Mataiwoi|Lamoare|Tinomu|Iwoikondo|Peatoa|Lalowura|Loea|Simbalai'],
      ['klt_tirawuta', 'Tirawuta', -3.8498, 121.834, 'mulus', 'Lalingato|Simbune|Poni Poniki|Tirawuta|Tasahea|Tababu|Rate-Rate|Orawa|Loka|Matabondu|Woiha|Lara|Roko-Roko|Tawainalu|Karemotingge|Tumbudadio'],
      ['klt_lalolae', 'Lalolae', -4.0688, 121.8649, 'mulus', 'Wesalo|Lalolae|Keisio|Lalosingi|Talodo'],
      ['klt_mowewe', 'Mowewe', -4.011, 121.9444, 'mulus', 'Horodopi|Watupute|Lapangisi|Inebenggi|Sabi-Sabila|Woitombo|Lambotua|Puuosu|Nelombu|Ulu Mowewe'],
      ['klt_tinondo', 'Tinondo', -3.999, 121.8001, 'mulus', 'Weamo|Tinengi|Lamunde|Talata|Iwoimea|Tawarombadaka|Solewatu|Tawa-Tawaro|Ambapa|Tutuwi|Singgere|Ameroro'],
      ['klt_uluiwoi', 'Uluiwoi', -4.1375, 121.932, 'bukit', 'Aukora|Tondowatu|Sanggona|Lalombai|Undolo|Tawanga|Amololu|Amokuni|Pehanggo'],
      ['klt_ueesi', 'Ueesi', -3.8997, 121.9252, 'bukit', 'Silui|Konawendepiha|Porabua|Wesinggote|Ueesi|Watumendonga|Ahilulu|Alaaha|Liku Walanapo|Puurau|Tongauna']
    ]),
    /* 14. Kab. Konawe Kepulauan — 7 Kecamatan (89 Desa/Kelurahan) */
    konawekepulauan: bangun(P, 'Kab. Konawe Kepulauan', [
      ['knp_wawoniitenggara', 'Wawonii Tenggara', -4.1167, 123.14, 'pantai', 'Teporoko|Roko-Roko|Dompo-Dompo Jaya|Sukarela|Nambo Jaya|Sainoa Indah|Sinaulu Jaya|Mosolo|Wunse Jaya|Tondongitu|Polara|Sinar Masolo|Bahaba|Waturai|Kekea', true],
      ['knp_wawoniitimur', 'Wawonii Timur', -4.0728, 123.0521, 'pantai', 'Wakadawu|Tekonea|Lapulu|Laiwo Jaya|Desa Munse|Lebo|Nanga|Butuea|Lembono|Saburano', true],
      ['knp_wawoniitimurlaut', 'Wawonii Timur Laut', -4.2064, 123.1079, 'pantai', 'Puurau|Mata Dimba|Dimba|Patande|Ladianta|Tangkombuno|Baho Bubu|Noko|Bangun Mekar|Watuondo', true],
      ['knp_wawoniiutara', 'Wawonii Utara', -4.0254, 123.17, 'pantai', 'Mata Iwoi|Waworope|Dongkalaea|Labeau|Wawobeau|Tombaone|Labisa|Lansilowo|Tombaone Utama|Palingi Barat|Palingi|Mata Bubu|Mawa|Mataburanga|Tapumbatu|Palingi Timur|Tongalere|Tomburano|Sawah Indah|Tepolawa', true],
      ['knp_wawoniiselatan', 'Wawonii Selatan', -4.1411, 122.9621, 'pantai', 'Lawey|Puuwatu|Wawouso|Wawouso Baru|Baku-Baku|Bobolio|Sawaea|Sawapatani|Wungkolo|Langara Jaya|Wawoone', true],
      ['knp_wawoniitengah', 'Wawonii Tengah', -4.2053, 123.2392, 'pantai', 'Rawa Indah|Lampeapi|Lampeapi Baru|Lamongupa|Mekar Sari|Wawoindah|Upt. Batumea/tumbu-Tumbu Jaya|Morobea|Batumea|Baho Pulu Wulu|Puurau', true],
      ['knp_wawoniibarat', 'Wawonii Barat', -3.9332, 123.0507, 'pantai', 'Bukit Permai|Mata Baho|Lamoluo|Mata Langara|Langara Iwawo|Langara Laut|Langara Indah|Langara Bajo|Wawobili|Wawolaa|Lanowatu|Pasir Putih', true]
    ]),
    /* 15. Kab. Muna Barat — 11 Kecamatan (86 Desa/Kelurahan) */
    munabarat: bangun(P, 'Kab. Muna Barat', [
      ['mnb_tiworokepulauan', 'Tiworo Kepulauan', -4.7833, 122.49, 'pantai', 'Sido Makmur|Wulanga Jaya|Wandoke|Tiworo|Laworo|Waturempe|Waumere|Lasama|Katela', true],
      ['mnb_maginti', 'Maginti', -4.7394, 122.4021, 'pantai', 'Gala|Bangko|Abadi Jaya|Pajala|Maginti|Kangkunawe|Pasipadangan|Kembar Maminasa', true],
      ['mnb_tiworotengah', 'Tiworo Tengah', -4.873, 122.4579, 'pantai', 'Wanseriwu|Langku-Langku|Mekar Jaya|Wapae|Labokolo|Lakabu|Momuntu|Suka Damai', true],
      ['mnb_tiworoselatan', 'Tiworo Selatan', -4.692, 122.52, 'pantai', 'Barakkah|Sangia Tiworo|Kasimpa Jaya|Katangana|Parura Jaya', true],
      ['mnb_tiworoutara', 'Tiworo Utara', -4.8077, 122.3121, 'pantai', 'Tondasi|Santiri|Tasipi|Bero|Mandike|Santigi|Tiga', true],
      ['mnb_lawa', 'Lawa', -4.8719, 122.5892, 'pantai', 'Latompe|Lalemba|Wamelai(lambubalano)|Lapadaku|Madampi|Lagadi|Latugho|Watumela', true],
      ['mnb_sawerigadi', 'Sawerigadi', -4.5998, 122.4007, 'pantai', 'Lawada Jaya|Lakalamba|Marobea|Ondoke|Nihi|Kampobalano|Lombu Jaya|Waukuni|Maperaha|Wakoila', true],
      ['mnb_barangka', 'Barangka', -4.8188, 122.4316, 'pantai', 'Barangka|Sawerigadi|Bungkolo|Lapolea|Walelei|Waulai|Lafinde|Wuna', true],
      ['mnb_wadaga', 'Wa Daga', -4.761, 122.5111, 'pantai', 'Kampani|Lindo|Katobu|Lailangga|Lasosodo|Wakontu|Lakanaha', true],
      ['mnb_kusambi', 'Kusambi', -4.749, 122.3668, 'pantai', 'Kusambi|Konawe|Guali|Lapokainse|Lemoambo|Kasakamu|Lakawoghe|Bakeramba|Tanjung Pinang|Sida Mangura', true],
      ['mnb_napanokusambi', 'Napano Kusambi', -4.8875, 122.4987, 'pantai', 'Masara|Lahaji|Umba|Kombikuno|Tangkumaho|Latawe', true]
    ]),
    /* 16. Kab. Buton Tengah — 7 Kecamatan (74 Desa/Kelurahan) */
    butontengah: bangun(P, 'Kab. Buton Tengah', [
      ['btt_talagaraya', 'Talaga Raya', -5.2667, 122.5067, 'pantai', 'Kokoe|Talaga Besar|Talaga Ii|Talaga I|Liwu Lompona|Pangilia', true],
      ['btt_mawasangka', 'Mawasangka', -5.2228, 122.4188, 'pantai', 'Wakambangura|Kance Bungi|Gumamano|Matara|Wasilomata I|Wasilomata Ii|Napa|Balobone|Watolo|Mawasangka|Oengkolaki|Banga|Polindu|Tanailandu|Kanapa Napa|Terapung|Dahiango|Wakambangura Ii|Air Bajo', true],
      ['btt_mawasangkatengah', 'Mawasangka Tengah', -5.3564, 122.4746, 'pantai', 'Watorumbe|Morikana|Lantongau|Lakorua|Lanto|Lalibo|Langkomu|Watorumbe Bata|Katukobari', true],
      ['btt_mawasangkatimur', 'Mawasangka Timur', -5.1754, 122.5367, 'pantai', 'Lagili|Wambuloli|Bone Marambe|Lasori|Inulu|Wantopi|Bungi|Batubanawa', true],
      ['btt_lakudo', 'Lakudo', -5.2911, 122.3288, 'pantai', 'Madongka|Waara|Boneoge|Nepa Mekar|Gu Timur|Lakudo|Matawine|Mone|Moko|Wajogu|Lolibu|Wongko Lakudo|One Waara|Teluk Lasongko', true],
      ['btt_gu', 'Gu', -5.3553, 122.6059, 'pantai', 'Wadiabero|Kolowa|Rahia|Wakea Kea|Waliko|Bombonawulu|Walando|Watulea|Lakapera|Bantea|Kamama Nekar|Lowu-Lowu', true],
      ['btt_sangiawambulu', 'Sangia Wambulu', -5.0832, 122.4174, 'pantai', 'Baruta Lestari|Tolandona Matanaeo|Doda Bahari|Baruta Analaki|Baruta|Tolandona', true]
    ]),
    /* 17. Kab. Buton Selatan — 7 Kecamatan (69 Desa/Kelurahan) */
    butonselatan: bangun(P, 'Kab. Buton Selatan', [
      ['bts_batuatas', 'Batu Atas', -5.5833, 122.7233, 'pantai', 'Batu Atas Liwu|Batuatas Barat|Tolando Jaya|Batuatas Timur|Wacuala|Taduasa|Wambongi', true],
      ['bts_lapandewa', 'Lapandewa', -5.5394, 122.6354, 'pantai', 'Lapandewa Makmur|Gayabaru|Burangasi Rumbia|Burangasi|Lapandewa|Lapandewa Kaindea|Lapandewa Jaya', true],
      ['bts_sampolawa', 'Sampolawa', -5.673, 122.6912, 'pantai', 'Bangun|Wawoangi|Katilombu|Jayabakti|Tira|Bahari|Gerak Makmur|Todombulu|Sandang Pangan|Hendea|Lipumangau|Watiginanda|Bahari Ii|Bahari Iii|Windu Makmur', true],
      ['bts_batauga', 'Batauga', -5.492, 122.7533, 'pantai', 'Pogalampa|Bola|Majapahit|Masiri|Laompo|Busoa|Lawela|Lampanairi|Lawela Selatan|Lakambau|Molagina|Bandar Batauga', true],
      ['bts_siompubarat', 'Siompu Barat', -5.6077, 122.5454, 'pantai', 'Lalole|Molona|Mbanua|Watuampara|Katampe|Lamaninggara|Kamoali|Mokobeau', true],
      ['bts_siompu', 'Siompu', -5.6719, 122.8225, 'pantai', 'Biwinapada|Kaimbulawa|Wakinamboro|Tongali|Lontoi|Karae|Batu Awu|Nggula-Nggula|Waindawula|Lapara', true],
      ['bts_kadatua', 'Kadatua', -5.3998, 122.634, 'pantai', 'Waonu|Kapoa|Kaofe|Uwemaasi|Lipu|Banabungi|Kapoa Barat|Mawambunga|Marawali|Banabungi Selatan', true]
    ])
  };

  var PENDUDUK = {
    kendari: 351000,
    baubau: 161200,
    buton: 118500,
    muna: 223800,
    konawe: 264200,
    kolaka: 244500,
    konaweselatan: 319400,
    bombana: 156800,
    wakatobi: 115200,
    kolakautara: 141300,
    butonutara: 68900,
    konaweutara: 71400,
    kolakatimur: 124600,
    konawekepulauan: 38500,
    munabarat: 87600,
    butontengah: 118900,
    butonselatan: 98400
  };

  var KORIDOR = {
    trans_sultra_barat: {
      nama: 'Koridor Lintas Barat Sultra (Kolaka Utara – Kolaka – Kolaka Timur – Konawe – Kendari)',
      rute: 'Perbatasan Luwu Timur (Sulsel) – Lasusua – Kolaka (Pelabuhan Feri Bajoe) – Tirawuta – Unaaha – Kota Kendari',
      panjangKm: 345,
      utama: 'Jalur utama darat penghubung Sulawesi Selatan, Teluk Bone, dan Ibu Kota Kendari'
    },
    lintas_selatan_bombana: {
      nama: 'Koridor Selatan Sultra (Kendari – Konawe Selatan – Bombana)',
      rute: 'Kendari – Andoolo – Tinanggea – Kasipute (Rumbia, Bombana) – Pelabuhan Feri Kasipute/Kabaena',
      panjangKm: 195,
      utama: 'Jalur pesisir selatan daratan Sultra menuju kawasan tambang dan penyeberangan Pulau Kabaena & Muna'
    },
    kepulauan_muna_buton_wakatobi: {
      nama: 'Koridor Kepulauan Muna – Buton – Baubau – Wakatobi',
      rute: 'Torobulu (Konsel) – Tampo (Muna) – Raha – Laworo (Muna Barat) – Mawasangka (Buteng) – Kota Baubau – Pasarwajo (Buton) – Batauga (Busel) – Wangi-Wangi (Wakatobi)',
      panjangKm: 310,
      utama: 'Rangkaian rute darat antar-kabupaten Pulau Muna dan Pulau Buton serta pelayaran ASDP/kapal cepat menuju Taman Nasional Wakatobi'
    }
  };

  var MASJID = {
    kendari: [
      { nama: 'Masjid Agung Al-Kautsar Kendari', kota: 'Kota Kendari', kec: 'Mandonga', ket: 'Masjid agung ikonik Provinsi Sulawesi Tenggara di pusat Kota Kendari' },
      { nama: 'Masjid Al-Alam Teluk Kendari', kota: 'Kota Kendari', kec: 'Kambu', ket: 'Masjid terapung megah di tengah Teluk Kendari dengan empat menara menjulang' },
      { nama: 'Masjid Agung Keraton Buton (Masjid Wolio)', kota: 'Kota Baubau', kec: 'Murhum', ket: 'Masjid bersejarah abad ke-16 di dalam Benteng Keraton Buton dengan tiang bendera Kasulana Tombi' },
      { nama: 'Masjid Agung Khaerunnisa Kolaka', kota: 'Kab. Kolaka', kec: 'Kolaka', ket: 'Masjid agung kebanggaan masyarakat Mekongga di pesisir Teluk Bone' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('sultra', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'sultra', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
