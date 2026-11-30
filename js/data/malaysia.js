/* malaysia.js — Data DASAR Malaysia Timur di Borneo: Sarawak (12 bahagian) & Sabah (5 bahagian) — daerah + GPS perkiraan + medan jalan + masjid.
   Status: kerangka (tahap 1). Bahagian = setara "kabupaten", daerah (district) = setara "kecamatan", kampung/taman/kota = setara "desa".
   TODO (dilengkapi kemudian): kampung per daerah, koordinat presisi, nama daerah kecil. Luar negeri: tersembunyi dari pemilih wilayah sampai pemain melintas batas (lihat js/ln_aturan.js).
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
      ['my_kch_kuching', 'Kuching', 1.5535, 110.3593, 'kota', 'Kuching Bandar Raya|Padungan|Satok|Petra Jaya|Matang|Batu Kawa|Kota Sentosa'],
      ['my_kch_bau', 'Bau', 1.4140, 110.1500, 'mulus', 'Bau|Serikin|Tebakang|Krokong'],
      ['my_kch_lundu', 'Lundu', 1.6670, 109.8670, 'mulus', 'Lundu|Biawak|Sematan|Stunggang']
    ]),
    my_samarahan: bangun(SW, 'Bahagian Samarahan', [
      ['my_sam_samarahan', 'Samarahan', 1.4600, 110.4300, 'kota', 'Kota Samarahan|Meranek|Sadong Jaya'],
      ['my_sam_asajaya', 'Asajaya', 1.5100, 110.5200, 'mulus', 'Asajaya|Sambir'],
      ['my_sam_simunjan', 'Simunjan', 1.3900, 110.7500, 'bergelombang', 'Simunjan|Gedong']
    ]),
    my_serian: bangun(SW, 'Bahagian Serian', [
      ['my_srn_serian', 'Serian', 1.1670, 110.5670, 'mulus', 'Serian|Mongkos|Kampung Pantu'],
      ['my_srn_tebedu', 'Tebedu', 1.0300, 110.3500, 'mulus', 'Tebedu|Kampung Tebedu|Pekan Tebedu']
    ]),
    my_sriaman: bangun(SW, 'Bahagian Sri Aman', [
      ['my_sri_sriaman', 'Sri Aman', 1.2400, 111.4600, 'kota', 'Sri Aman|Simanggang|Batang Lupar'],
      ['my_sri_lubokantu', 'Lubok Antu', 1.0500, 111.8300, 'bergelombang', 'Lubok Antu|Batu Lintang|Engkilili']
    ]),
    my_betong: bangun(SW, 'Bahagian Betong', [
      ['my_btg_betong', 'Betong', 1.4100, 111.5300, 'mulus', 'Betong|Pusa|Spaoh'],
      ['my_btg_saratok', 'Saratok', 1.7700, 111.4700, 'mulus', 'Saratok|Kabong|Debak']
    ]),
    my_sarikei: bangun(SW, 'Bahagian Sarikei', [
      ['my_srk_sarikei', 'Sarikei', 2.1270, 111.5180, 'kota', 'Sarikei|Meradong|Bintangor'],
      ['my_srk_julau', 'Julau', 2.0400, 112.0500, 'bergelombang', 'Julau|Pakan']
    ]),
    my_sibu: bangun(SW, 'Bahagian Sibu', [
      ['my_sbu_sibu', 'Sibu', 2.2870, 111.8300, 'kota', 'Sibu Bandar|Sungai Merah|Oya Road|Lanang'],
      ['my_sbu_selangau', 'Selangau', 2.4800, 112.1800, 'mulus', 'Selangau|Tamin'],
      ['my_sbu_kanowit', 'Kanowit', 2.1000, 112.1500, 'mulus', 'Kanowit|Nanga Merit']
    ]),
    my_mukah: bangun(SW, 'Bahagian Mukah', [
      ['my_muk_mukah', 'Mukah', 2.9000, 112.0900, 'mulus', 'Mukah|Balingian|Oya'],
      ['my_muk_dalat', 'Dalat', 2.7300, 111.8800, 'mulus', 'Dalat|Tellian'],
      ['my_muk_matu', 'Matu', 2.6300, 111.5200, 'mulus', 'Matu|Daro|Tanjung Manis']
    ]),
    my_kapit: bangun(SW, 'Bahagian Kapit', [
      ['my_kpt_kapit', 'Kapit', 2.0170, 112.9330, 'tanah', 'Kapit|Sungai Katibas'],
      ['my_kpt_song', 'Song', 1.9800, 112.5300, 'tanah', 'Song|Nanga Entawau'],
      ['my_kpt_belaga', 'Belaga', 2.6800, 113.7700, 'tanah', 'Belaga|Sungai Asap']
    ]),
    my_bintulu: bangun(SW, 'Bahagian Bintulu', [
      ['my_btl_bintulu', 'Bintulu', 3.1700, 113.0300, 'kota', 'Bintulu Bandar|Kidurong|Tanjung Kidurong|Samalaju'],
      ['my_btl_tatau', 'Tatau', 3.2700, 112.8400, 'mulus', 'Tatau|Sebauh|Sangan']
    ]),
    my_miri: bangun(SW, 'Bahagian Miri', [
      ['my_mri_miri', 'Miri', 4.3990, 113.9910, 'kota', 'Miri Bandar|Pujut|Lutong|Krokop|Permyjaya|Tudan'],
      ['my_mri_subis', 'Subis', 3.8100, 113.7800, 'mulus', 'Niah|Subis|Bekenu'],
      ['my_mri_sibuti', 'Sibuti', 4.7600, 113.9700, 'mulus', 'Sibuti|Lopeng|Sungai Tujoh|Kuala Baram'],
      ['my_mri_marudi', 'Marudi', 4.1900, 114.3200, 'tanah', 'Marudi|Long Lama|Baram'],
      ['my_mri_telangusan', 'Telang Usan', 3.9500, 115.0500, 'tanah', 'Long Bedian|Long San']
    ]),
    my_limbang: bangun(SW, 'Bahagian Limbang', [
      ['my_lmb_limbang', 'Limbang', 4.7500, 115.0000, 'mulus', 'Limbang|Pandaruan|Medamit|Ukong'],
      ['my_lmb_lawas', 'Lawas', 4.8500, 115.4000, 'mulus', 'Lawas|Sundar|Trusan|Merapok']
    ])
  };

  var SABAH = {
    my_pantaibarat: bangun(SB, 'Bahagian Pantai Barat (Kota Kinabalu)', [
      ['my_pb_kk', 'Kota Kinabalu', 5.9804, 116.0735, 'kota', 'Kota Kinabalu Bandar|Likas|Inanam|Luyang|Tanjung Aru|Sembulan'],
      ['my_pb_penampang', 'Penampang', 5.9100, 116.1100, 'mulus', 'Penampang|Donggongon|Kg Kinarut'],
      ['my_pb_putatan', 'Putatan', 5.8800, 116.0500, 'mulus', 'Putatan|Lok Kawi'],
      ['my_pb_papar', 'Papar', 5.7300, 115.9300, 'mulus', 'Papar|Kinarut|Kawang'],
      ['my_pb_tuaran', 'Tuaran', 6.1800, 116.2300, 'mulus', 'Tuaran|Tamparuli|Mengkabong'],
      ['my_pb_kotabelud', 'Kota Belud', 6.3500, 116.4300, 'mulus', 'Kota Belud|Tempasuk'],
      ['my_pb_ranau', 'Ranau', 5.9500, 116.6700, 'perbukitan', 'Ranau|Kundasang|Kinabalu']
    ]),
    my_kudat: bangun(SB, 'Bahagian Kudat', [
      ['my_kdt_kudat', 'Kudat', 6.8900, 116.8400, 'mulus', 'Kudat|Bandau|Tip of Borneo'],
      ['my_kdt_kotamarudu', 'Kota Marudu', 6.5000, 116.8000, 'mulus', 'Kota Marudu|Bengkoka'],
      ['my_kdt_pitas', 'Pitas', 6.7000, 117.0500, 'bergelombang', 'Pitas|Telaga']
    ]),
    my_pedalaman: bangun(SB, 'Bahagian Pedalaman (Keningau)', [
      ['my_pd_keningau', 'Keningau', 5.3400, 116.1600, 'mulus', 'Keningau|Apin-Apin|Bingkor'],
      ['my_pd_tenom', 'Tenom', 5.1300, 115.9500, 'perbukitan', 'Tenom|Melalap'],
      ['my_pd_beaufort', 'Beaufort', 5.3500, 115.7500, 'mulus', 'Beaufort|Weston|Bukau'],
      ['my_pd_sipitang', 'Sipitang', 5.0800, 115.5500, 'mulus', 'Sipitang|Mesapol|Long Pasia'],
      ['my_pd_tambunan', 'Tambunan', 5.6800, 116.3700, 'perbukitan', 'Tambunan|Kg Kaingaran']
    ]),
    my_sandakan: bangun(SB, 'Bahagian Sandakan', [
      ['my_sdk_sandakan', 'Sandakan', 5.8394, 118.1172, 'kota', 'Sandakan Bandar|Batu Sapi|Sungai Batang'],
      ['my_sdk_beluran', 'Beluran', 5.8800, 117.5500, 'bergelombang', 'Beluran|Telupid'],
      ['my_sdk_kinabatangan', 'Kinabatangan', 5.5000, 118.3000, 'bergelombang', 'Kota Kinabatangan|Sukau']
    ]),
    my_tawau: bangun(SB, 'Bahagian Tawau', [
      ['my_twu_tawau', 'Tawau', 4.2440, 117.8910, 'kota', 'Tawau Bandar|Sabindo|Apas Balung|Kg Hilir'],
      ['my_twu_kunak', 'Kunak', 4.6800, 118.2600, 'mulus', 'Kunak'],
      ['my_twu_lahaddatu', 'Lahad Datu', 5.0300, 118.3300, 'mulus', 'Lahad Datu|Tungku|Segama'],
      ['my_twu_semporna', 'Semporna', 4.4800, 118.6100, 'mulus', 'Semporna|Pulau Sipadan']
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
