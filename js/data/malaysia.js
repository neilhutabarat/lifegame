/* malaysia.js — Data LENGKAP Malaysia Timur di Borneo: Sarawak (12 bahagian · 40 daerah) & Sabah (5 bahagian · 27 daerah) + GPS + medan jalan + rumah ibadah.
   Bahagian = setara "kabupaten", daerah (district) = setara "kecamatan", kampung/taman/kota = setara "desa".
   Luar negeri: tersembunyi dari pemilih wilayah sampai pemain melintas batas (lihat js/ln_aturan.js).
   Id kabupaten berawalan my_ ; id kecamatan berawalan my_. Didaftarkan modular ke window.KK_WILAYAH. */
(function (g) {
  'use strict';
  function bangun(prov, nama, baris) {
    return {
      nama: nama, prov: prov,
      kec: baris.map(function (b) { return { id: b[0], nama: b[1], lat: b[2], lon: b[3], medan: b[4], desa: b[5].split('|') }; })
    };
  }
  var SW = 'Sarawak', SB = 'Sabah';

  var SARAWAK = {
    my_kuching: bangun(SW, 'Bahagian Kuching', [
      ['my_kch_kuching', 'Kuching', 1.5535, 110.3593, 'kota', 'Kuching Bandar Raya|Padungan|Satok|Petra Jaya|Matang|Batu Kawa|Kota Sentosa|Pending|Tabuan Jaya|Bako|Santubong|Semariang|Gita|Siol Kandis|Demak Laut|Batu Lintang|Stampin'],
      ['my_kch_bau', 'Bau', 1.4140, 110.1500, 'mulus', 'Pekan Bau|Serikin|Tebakang|Krokong|Siniawan|Buso|Tondong|Jambusan|Paku|Tasik Biru|Musin|Bidi|Singai'],
      ['my_kch_lundu', 'Lundu', 1.6670, 109.8670, 'mulus', 'Pekan Lundu|Biawak|Sematan|Stunggang|Telok Melano|Pandan|Sebat|Rambungan|Sampadi|Kendaie|Jangkar']
    ]),
    my_samarahan: bangun(SW, 'Bahagian Samarahan', [
      ['my_sam_samarahan', 'Samarahan', 1.4600, 110.4300, 'kota', 'Kota Samarahan|Meranek|Muara Tuang|Desa Ilmu|Kampung Baru|Pinang|Tambirat|Entingan|Beradek|Nakan'],
      ['my_sam_asajaya', 'Asajaya', 1.5100, 110.5200, 'mulus', 'Pekan Asajaya|Sambir|Sebandi|Moyong|Beliong|Sampun|Tanjung Apong|Rebak|Tambey'],
      ['my_sam_simunjan', 'Simunjan', 1.3900, 110.7500, 'bergelombang', 'Pekan Simunjan|Gedong|Sebuyau|Ensengei|Gunung Ngeli|Nanas|Sageng|Terasi|Sekitong'],
      ['my_sam_sebuyau', 'Sebuyau', 1.5200, 110.9400, 'pesisir', 'Pekan Sebuyau|Bajong|Tebelu|Tungkah|Entangor|Kelka|Lunying']
    ]),
    my_serian: bangun(SW, 'Bahagian Serian', [
      ['my_srn_serian', 'Serian', 1.1670, 110.5670, 'mulus', 'Pekan Serian|Mongkos|Kampung Pantu|Taee|Bunan|Tarum|Ranchan|Munggu|Kakai|Tarat|Batu Gong'],
      ['my_srn_tebedu', 'Tebedu', 1.0300, 110.3500, 'mulus', 'Pekan Tebedu|Kampung Tebedu|Entikong-Tebedu|Bunan Gega|Temong|Kujang Sain|Amo|Gahat'],
      ['my_srn_siburan', 'Siburan', 1.3650, 110.4050, 'mulus', 'Pekan Siburan|Tapah|Beratok|Padawan|Annah Rais|Bengoh|Panchor|Simpok']
    ]),
    my_sriaman: bangun(SW, 'Bahagian Sri Aman', [
      ['my_sri_sriaman', 'Sri Aman', 1.2400, 111.4600, 'kota', 'Sri Aman|Simanggang|Batang Lupar|Lingga|Banting|Sibu Laut|Melugu|Stumbin|Temudok|Pasir Panas'],
      ['my_sri_lubokantu', 'Lubok Antu', 1.0500, 111.8300, 'bergelombang', 'Pekan Lubok Antu|Batu Lintang|Engkilili|Batang Ai|Nanga Delok|Menyang|Skrang|Lemanak'],
      ['my_sri_pantu', 'Pantu', 1.1600, 111.1200, 'mulus', 'Pekan Pantu|Lachau|Selantik|Klakuh|Kara|Keranggas'],
      ['my_sri_lingga', 'Lingga', 1.3500, 111.1700, 'pesisir', 'Pekan Lingga|Maludam|Seduku|Banting|Pulau Seduku']
    ]),
    my_betong: bangun(SW, 'Bahagian Betong', [
      ['my_btg_betong', 'Betong', 1.4100, 111.5300, 'mulus', 'Pekan Betong|Spaoh|Debak|Layar|Padeh|Entanak|Skuyat|Banting|Munggu'],
      ['my_btg_saratok', 'Saratok', 1.7700, 111.4700, 'mulus', 'Pekan Saratok|Roban|Krian|Nyabor|Budu|Nanga Atoi|Sessang'],
      ['my_btg_pusa', 'Pusa', 1.6200, 111.2900, 'pesisir', 'Pekan Pusa|Beladin|Maludam|Spinang|Kalok|Tambak|Tuie'],
      ['my_btg_kabong', 'Kabong', 1.8100, 111.1200, 'pesisir', 'Pekan Kabong|Nyabor|Gerigat|Alit|Paloh']
    ]),
    my_sarikei: bangun(SW, 'Bahagian Sarikei', [
      ['my_srk_sarikei', 'Sarikei', 2.1270, 111.5180, 'kota', 'Sarikei Bandar|Repok|Jakar|Nyelong|Selalang|Belawai|Susur Jambu|Sg Paoh'],
      ['my_srk_meradong', 'Meradong', 2.1650, 111.6350, 'mulus', 'Bintangor|Sungai Tulai|Mador|Kelik|Nanga Strass|Sg Bakong'],
      ['my_srk_julau', 'Julau', 2.0400, 112.0500, 'bergelombang', 'Pekan Julau|Nanga Entabai|Nanga Wak|Nanga Ju|Nanga Maong|Ulu Kanowit'],
      ['my_srk_pakan', 'Pakan', 1.8850, 111.6850, 'bergelombang', 'Pekan Pakan|Nanga Kemalih|Nanga Kara|Ulu Kota|Wuak']
    ]),
    my_sibu: bangun(SW, 'Bahagian Sibu', [
      ['my_sbu_sibu', 'Sibu', 2.2870, 111.8300, 'kota', 'Sibu Bandar|Sungai Merah|Oya Road|Lanang|Sibu Jaya|Bawang Assan|Naman|Durin|Pelawan|Seduan'],
      ['my_sbu_selangau', 'Selangau', 2.4800, 112.1800, 'mulus', 'Pekan Selangau|Tamin|Stapang|Batu 36|Nanga Sekuau|Arip'],
      ['my_sbu_kanowit', 'Kanowit', 2.1000, 112.1500, 'mulus', 'Pekan Kanowit|Nanga Merit|Nanga Ngemah|Nanga Machan|Nanga Dap|Lukut']
    ]),
    my_mukah: bangun(SW, 'Bahagian Mukah', [
      ['my_muk_mukah', 'Mukah', 2.9000, 112.0900, 'mulus', 'Bandar Mukah|Balingian|Petanak|Tellian|Penakub|Kenyana|Bedengan|Teh'],
      ['my_muk_dalat', 'Dalat', 2.7300, 111.8800, 'mulus', 'Pekan Dalat|Oya|Kut|Medong|Kekan|Ud|Balan'],
      ['my_muk_matu', 'Matu', 2.6300, 111.5200, 'pesisir', 'Pekan Matu|Igan|Tian|Bawang|Sekaan|Jemoreng|Sok'],
      ['my_muk_daro', 'Daro', 2.5150, 111.4300, 'pesisir', 'Pekan Daro|Pulau Bruit|Semop|Saai|Penibong|Lemang Pek'],
      ['my_muk_tmanis', 'Tanjung Manis', 2.1450, 111.3500, 'pesisir', 'Tanjung Manis|Belawai|Rajang|Jerijeh|Paloh|Beruan']
    ]),
    my_kapit: bangun(SW, 'Bahagian Kapit', [
      ['my_kpt_kapit', 'Kapit', 2.0170, 112.9330, 'tanah', 'Bandar Kapit|Sungai Katibas|Pelagus|Balleh|Nanga Gaat|Nanga Mujong|Nanga Yong'],
      ['my_kpt_song', 'Song', 1.9800, 112.5300, 'tanah', 'Pekan Song|Nanga Entawau|Nanga Bangkit|Nanga Tekalit|Nanga Temalat'],
      ['my_kpt_belaga', 'Belaga', 2.6800, 113.7700, 'tanah', 'Pekan Belaga|Sungai Asap|Bakun|Uma Bawang|Long Murum|Uma Belor'],
      ['my_kpt_bmabong', 'Bukit Mabong', 1.8500, 113.5500, 'tanah', 'Tunoh|Nanga Tunoh|Nanga Balang|Long Busang|Nanga Entuloh']
    ]),
    my_bintulu: bangun(SW, 'Bahagian Bintulu', [
      ['my_btl_bintulu', 'Bintulu', 3.1700, 113.0300, 'kota', 'Bintulu Bandar|Kidurong|Tanjung Kidurong|Samalaju|Jepak|Kemena|Tanjung Batu|Sg Plan|Nyalau'],
      ['my_btl_tatau', 'Tatau', 3.2700, 112.8400, 'mulus', 'Pekan Tatau|Kuala Tatau|Sangan|Nanga Tau|Kakus|Anap'],
      ['my_btl_sebauh', 'Sebauh', 3.1100, 113.2650, 'mulus', 'Pekan Sebauh|Pandan|Labang|Tubau|Binyo|Sigu']
    ]),
    my_miri: bangun(SW, 'Bahagian Miri', [
      ['my_mri_miri', 'Miri', 4.3990, 113.9910, 'kota', 'Miri Bandar|Pujut|Lutong|Krokop|Permyjaya|Tudan|Senadin|Piasau|Riam|Lambir|Bakam'],
      ['my_mri_subis', 'Subis', 3.8100, 113.7800, 'mulus', 'Bekenu|Batu Niah|Niah|Sepupok|Suai|Sibuti|Saeh'],
      ['my_mri_sibuti', 'Beluru', 4.1100, 114.1100, 'bergelombang', 'Bakong|Beluru|Lapok|Teru|Long Teru|Sungai Tujoh'],
      ['my_mri_marudi', 'Marudi', 4.1900, 114.3200, 'tanah', 'Pekan Marudi|Bario|Long Terawan|Mulu|Long Panai|Lubok Nibong|Tinjar'],
      ['my_mri_telangusan', 'Telang Usan', 3.9500, 115.0500, 'tanah', 'Long Lama|Long Bedian|Long San|Long Silat|Long Banga|Long Moh|Lio Mato']
    ]),
    my_limbang: bangun(SW, 'Bahagian Limbang', [
      ['my_lmb_limbang', 'Limbang', 4.7500, 115.0000, 'mulus', 'Bandar Limbang|Pandaruan|Medamit|Ukong|Batu Danau|Kubong|Tedungan|Nanga Medamit'],
      ['my_lmb_lawas', 'Lawas', 4.8500, 115.4000, 'mulus', 'Bandar Lawas|Sundar|Trusan|Merapok|Ba Kelalan|Long Semado|Punang|Awat-Awat|Kuala Lawas']
    ])
  };

  var SABAH = {
    my_pantaibarat: bangun(SB, 'Bahagian Pantai Barat (Kota Kinabalu)', [
      ['my_pb_kk', 'Kota Kinabalu', 5.9804, 116.0735, 'kota', 'Kota Kinabalu Bandar|Likas|Inanam|Luyang|Tanjung Aru|Sembulan|Menggatal|Sepanggar|Telipok|Karambunai|Kepayan'],
      ['my_pb_penampang', 'Penampang', 5.9100, 116.1100, 'mulus', 'Donggongon|Penampang|Moyog|Babagon|Kipouvo|Terawi|Nambazan|Limbanak'],
      ['my_pb_putatan', 'Putatan', 5.8800, 116.0500, 'mulus', 'Pekan Putatan|Lok Kawi|Petagas|Tanjung Dumpil|Sri Serigai|Ketiau'],
      ['my_pb_papar', 'Papar', 5.7300, 115.9300, 'mulus', 'Pekan Papar|Kinarut|Kawang|Bongawan|Kimanis|Benoni|Pantai Manis|Pengalat'],
      ['my_pb_tuaran', 'Tuaran', 6.1800, 116.2300, 'mulus', 'Pekan Tuaran|Tamparuli|Tenghilan|Kiulu|Mengkabong|Sulaman|Berungis|Topokon'],
      ['my_pb_kotabelud', 'Kota Belud', 6.3500, 116.4300, 'mulus', 'Pekan Kota Belud|Tempasuk|Kadamaian|Usukan|Pintasan|Taginambur|Kuala Abai|Ambong'],
      ['my_pb_ranau', 'Ranau', 5.9500, 116.6700, 'perbukitan', 'Pekan Ranau|Kundasang|Kinabalu|Poring|Bundu Tuhan|Karanaan|Lohan|Paginatan']
    ]),
    my_kudat: bangun(SB, 'Bahagian Kudat', [
      ['my_kdt_kudat', 'Kudat', 6.8900, 116.8400, 'mulus', 'Bandar Kudat|Bandau|Tip of Borneo|Banggi|Matunggong|Sikuati|Karaki|Tanjung Kapor'],
      ['my_kdt_kotamarudu', 'Kota Marudu', 6.5000, 116.8000, 'mulus', 'Pekan Kota Marudu|Tandek|Langkon|Goshen|Taritipan|Simpangan|Tagaroh'],
      ['my_kdt_pitas', 'Pitas', 6.7000, 117.0500, 'bergelombang', 'Pekan Pitas|Telaga|Kanibongan|Bengkoka|Bongkol|Pinapak|Dandun']
    ]),
    my_pedalaman: bangun(SB, 'Bahagian Pedalaman (Keningau)', [
      ['my_pd_keningau', 'Keningau', 5.3400, 116.1600, 'mulus', 'Bandar Keningau|Apin-Apin|Bingkor|Sook|Liawan|Tulid|Lanas|Bulu Silou'],
      ['my_pd_tenom', 'Tenom', 5.1300, 115.9500, 'perbukitan', 'Pekan Tenom|Melalap|Kemabong|Entabuan|Lagud|Sapong|Pangi'],
      ['my_pd_beaufort', 'Beaufort', 5.3500, 115.7500, 'mulus', 'Bandar Beaufort|Weston|Bukau|Membakut|Gadong|Lumadan|Binsulok'],
      ['my_pd_sipitang', 'Sipitang', 5.0800, 115.5500, 'mulus', 'Pekan Sipitang|Mesapol|Sindumin|Long Pasia|Meligan|Ulu Bole|Mendulong'],
      ['my_pd_tambunan', 'Tambunan', 5.6800, 116.3700, 'perbukitan', 'Pekan Tambunan|Kg Kaingaran|Sunsuron|Tiong|Nambayan|Patau|Monsok'],
      ['my_pd_nabawan', 'Nabawan', 5.0300, 116.4300, 'rusak', 'Pekan Nabawan|Pensiangan|Sapulut|Pagalungan|Salong|Pandewan'],
      ['my_pd_kpenyu', 'Kuala Penyu', 5.5700, 115.5900, 'pesisir', 'Pekan Kuala Penyu|Menumbok|Bundu|Klias|Tempurung|Kilugus']
    ]),
    my_sandakan: bangun(SB, 'Bahagian Sandakan', [
      ['my_sdk_sandakan', 'Sandakan', 5.8394, 118.1172, 'kota', 'Sandakan Bandar|Batu Sapi|Sungai Batang|Gum-Gum|Sibuga|Sekong|Sepilok|Tanjung Aru|Libaran|Karamunting'],
      ['my_sdk_beluran', 'Beluran', 5.8800, 117.5500, 'bergelombang', 'Pekan Beluran|Paitan|Sugut|Sapi|Nangoh|Pamol|Tetabuan'],
      ['my_sdk_kinabatangan', 'Kinabatangan', 5.5000, 118.3000, 'bergelombang', 'Kota Kinabatangan|Sukau|Lamag|Bilit|Bukit Garam|Kuamut|Paris'],
      ['my_sdk_telupid', 'Telupid', 5.6300, 117.1300, 'bergelombang', 'Pekan Telupid|Wonod|Buis|Tawai|Ulu Dusun'],
      ['my_sdk_tongod', 'Tongod', 5.2800, 117.0100, 'rusak', 'Pekan Tongod|Pinangah|Kuamut|Entilibon|Sogo-Sogo|Mangkawagu']
    ]),
    my_tawau: bangun(SB, 'Bahagian Tawau', [
      ['my_twu_tawau', 'Tawau', 4.2440, 117.8910, 'kota', 'Tawau Bandar|Sabindo|Apas Balung|Kg Hilir|Merotai|Tanjung Batu|Sri Tanjung|Kukusan|Sin On|Batu Payung'],
      ['my_twu_kunak', 'Kunak', 4.6800, 118.2600, 'mulus', 'Pekan Kunak|Madai|Mostyn|Tingkayu|Lormalong|Pangi'],
      ['my_twu_lahaddatu', 'Lahad Datu', 5.0300, 118.3300, 'mulus', 'Bandar Lahad Datu|Tungku|Segama|Silam|Felda Sahabat|Tambisan|Dam'],
      ['my_twu_semporna', 'Semporna', 4.4800, 118.6100, 'pesisir', 'Pekan Semporna|Pulau Sipadan|Bum-Bum|Mabul|Bugaya|Sulabayan|Senallang'],
      ['my_twu_kalabakan', 'Kalabakan', 4.4100, 117.4800, 'bergelombang', 'Pekan Kalabakan|Serudong|Luasong|Brantian|Umas-Umas']
    ])
  };

  var PENDUDUK_MY = {
    my_kuching: 700000, my_samarahan: 280000, my_serian: 100000, my_sriaman: 100000, my_betong: 130000, my_sarikei: 130000, my_sibu: 270000,
    my_mukah: 140000, my_kapit: 120000, my_bintulu: 270000, my_miri: 360000, my_limbang: 110000,
    my_pantaibarat: 1100000, my_kudat: 200000, my_pedalaman: 450000, my_sandakan: 550000, my_tawau: 450000
  };
  var IBADAH_SARAWAK = {
    my_kch_kuching: ['Masjid Bandaraya Kuching', 'Tua Pek Kong Temple', 'St Joseph\'s Cathedral'],
    my_mri_miri: ['Masjid Jamek Miri', 'Tua Pek Kong Temple Miri'],
    my_sbu_sibu: ['Tua Pek Kong Sibu', 'Masjid Darul Hana']
  };
  var IBADAH_SABAH = {
    my_pb_kk: ['Masjid Bandaraya Kota Kinabalu (Masjid Terapung)', 'Sabah State Mosque', 'Puh Toh Se Temple'],
    my_sdk_sandakan: ['Masjid Jamek Sandakan', 'Puu Jih Shih Temple'],
    my_twu_tawau: ['Masjid Al-Kauthar Tawau']
  };

  function daftar(id, nama, data, masjid, penduduk) {
    var a = [id, nama, data, null, masjid, { luarNegeri: true, negara: 'my', penduduk: penduduk }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('sarawak', 'Sarawak (Malaysia)', SARAWAK, IBADAH_SARAWAK, PENDUDUK_MY);
  daftar('sabah', 'Sabah (Malaysia)', SABAH, IBADAH_SABAH, PENDUDUK_MY);
})(typeof window !== 'undefined' ? window : this);
