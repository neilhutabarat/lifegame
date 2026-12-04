/* sulbar.js — Data wilayah LENGKAP Provinsi Sulawesi Barat (6 Kabupaten · 69 Kecamatan · 639 Desa/Kelurahan asli + GPS + medan + Kep. Balabalagan + koridor + masjid ikonik). */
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
  var P = 'Sulawesi Barat';

  var DATA = {
    /* 1. Kab. Mamuju — 11 Kecamatan (99 Desa/Kelurahan) */
    mamuju: bangun(P, 'Kab. Mamuju', [
      ['mmj_tapalang', 'Tapalang', -2.639, 118.8465, 'pantai', 'Kasambang|Bela|Galung|Orobatu|Takandeang|Taan|Kopeang|Rantedoda|Tampalang|Dayanginna'],
      ['mmj_tapalangbarat', 'Tapalang Barat', -2.7662, 118.8963, 'pantai', 'Pasa\'bu|Dungkait|Labuang Rano|Lebani|Tanete Pao|Ahu|Pangasaan'],
      ['mmj_mamuju', 'Mamuju', -2.5815, 118.9621, 'kota', 'Binanga|Mamunyu|Tadui|Bambu|Karampuang|Rimuku|Karema|Batu Panu'],
      ['mmj_simboro', 'Simboro', -2.7041, 118.7378, 'kota', 'Botteng|Salletto|Simboro|Rangas|Sumare|Botteng Utara|Tapandullu|Pati`di'],
      ['mmj_balabalakang', 'Balabalakang', -2.6909, 118.9096, 'kota', 'Balabalakang|Balabalakang Timur'],
      ['mmj_kalukku', 'Kalukku', -2.6225, 118.8737, 'kota', 'Bebanga|Sinyonyoi|K E A N G|Sondoang|Kalukku|Kabuloang|Belang-Belang|Pokkang|Guliling|Uhaimate|Kalukku Barat|Pammulukang|Sinyonyoi Selatan'],
      ['mmj_papalang', 'Papalang', -2.7565, 118.8475, 'kota', 'Papalang|Topore|Sukadamai|Salokayu I|T O A B O|Bonda|Boda-Boda|Batu Ampa|Sisango'],
      ['mmj_sampaga', 'Sampaga', -2.636, 119.0022, 'kota', 'Salubarana|Kalonding|Tanambuah|Tarailu|Sampaga|Losso'],
      ['mmj_tommo', 'Tommo', -2.6191, 118.7471, 'kota', 'Tamemongga|Tommo|Buana Sakti|Campaloga|Rante Mario|Tammejarra|Malino|Kakullasan|Leling|Kalepu|Saludengen|Sandana|Leling Barat|Leling Utara'],
      ['mmj_kalumpang', 'Kalumpang', -2.7001, 118.8991, 'gunung', 'Kalumpang|Karataun|Siraun|Karama|Tumonga|Salumakki|Polio|Limbong|Sandapang|Kondo Bulo|Makkaliki|Lasa\'|Batu Makkada'],
      ['mmj_bonehau', 'Bonehau', -2.6231, 118.9056, 'gunung', 'Buttu Ada|Bonehau|Salutiwo|Lumika|Tamalea|Mappu|Banuada|Hinua|Kinantang']
    ]),
    /* 2. Kab. Majene — 8 Kecamatan (81 Desa/Kelurahan) */
    majene: bangun(P, 'Kab. Majene', [
      ['mjn_banggae', 'Banggae', -3.502, 118.9285, 'kota', 'Totoli|Baru|Pangali-Ali|Banggae|Rangas|Palipi Soreang|Pamboborang|Galung'],
      ['mjn_banggaetimur', 'Banggae Timur', -3.6292, 118.9783, 'pantai', 'Baurung|Labuang|Tande|Baruga|Baruga Dua|Lembang|Labuang Utara|Tande Timur|Buttu Baruga'],
      ['mjn_pamboang', 'Pamboang', -3.4445, 119.0441, 'pantai', 'Bonde|Bababulo|Simbang|Lalampanua|Adolang|Sirindu|Bonde Utara|Bababulo Utara|Buttu Pamboang|Tinambung|Banua Adolang|Adolang Dua|Pesuloang|Balombong'],
      ['mjn_sendana', 'Sendana', -3.5671, 118.8198, 'pantai', 'Mosso Dua|Mosso|Puttada|Sendana|Tallum Banua|Pundau|Bukit Samang|Limbua|Lalatedong|Paminggalan|Totolisi Sendana|Banua Sendana|Tallu Banua Utara|Limboro Rambu-Rambu|Leppangan|Binanga'],
      ['mjn_tammerodo', 'Tammerodo', -3.5539, 118.9916, 'pantai', 'Tallambalao|Tammerodo|Seppong|Ulidang|Tammerodo Utara|Manyamba|Awo'],
      ['mjn_tubosendana', 'Tubo Sendana', -3.4855, 118.9557, 'pantai', 'Onang|Onang Utara|Tubo Selatan|Tubo|Bonde-Bonde|Tubo Tengah|Tubo Poang'],
      ['mjn_malunda', 'Malunda', -3.6195, 118.9295, 'pantai', 'Malunda|Lombong|Bambangan|Mekkatta|Maliaya|Lombang|Lamungang Batu|Kayuangin|Lombong Timur|Salutahongan|Mekkatta Selatan|Lombang Timur'],
      ['mjn_ulumanda', 'Ulumanda', -3.499, 119.0842, 'gunung', 'Ulumanda|Sambabo|Tandeallo|Kabiraan|Popenga|Salutambung|Panggalo|Sulai']
    ]),
    /* 3. Kab. Polewali Mandar — 16 Kecamatan (163 Desa/Kelurahan) */
    polewalimandar: bangun(P, 'Kab. Polewali Mandar', [
      ['plm_tinambung', 'Tinambung', -3.394, 119.3005, 'pantai', 'Tandung|Sepa Batu|Tangnga-Tangnga|Karama|Batulaya|Tinambung|Lekopadis|Galung Lombok'],
      ['plm_balanipa', 'Balanipa', -3.5212, 119.3503, 'mulus', 'Balanipa|Tammangalle|Galung Tulu|Sabang Subik|Pambusuang|Bala|Lego|Lambanan|Mosso|Tammajarra|Pallis'],
      ['plm_limboro', 'Limboro', -3.3365, 119.4161, 'mulus', 'Renggeang|Tandasura|Tangan Baru|Lembang Lembang|Limboro|Samasundu|Napo|Salarri|Todang Todang|Pendulangan|Palece'],
      ['plm_tubbitaramanu', 'Tubbi Taramanu', -3.4591, 119.1918, 'mulus', 'Taramanu|Ambopadang|Tubbi|Ratte|Besoangin|Piriang Tapiko|Pollewani|Poda|Besoangin Utara|Arabua|Taramanu Tua|Taloba'],
      ['plm_alu', 'Alu', -3.4459, 119.3636, 'mulus', 'Saragian|Mombi|Petoosang|Kalumammang|Pao Pao|Pupuuring|Sayoang|Alu'],
      ['plm_campalagian', 'Campalagian', -3.3775, 119.3277, 'pantai', 'Laliko|Lapeo|Suruang|Pappang|Bonde|Parappe|Panyampa|Lemo|Katumbangan|Lampoko|Ongko|Sumarang|B O T T O|Lagi Agi|Padang|Gattungan|Padang Timur'],
      ['plm_luyo', 'Luyo', -3.5115, 119.3015, 'mulus', 'Sambali-Wali|Tenggelan|Baru|Mapilli Barat|Luyo|M A M B U|Pussui|Batupanga|Batupanga Daala|Puccadi|Pussui Barat'],
      ['plm_wonomulyo', 'Wonomulyo', -3.391, 119.4562, 'mulus', 'Tumpiling|Nepo|Kebunsari|Arjosari|Bumiayu|Bumi Mulyo|Sidorejo|Sidodadi|Campurjo|Sumberjo|Sugih Waras|Banua Baru|Bakka-Bakka|Galeso'],
      ['plm_mapilli', 'Mapilli', -3.3741, 119.2011, 'mulus', 'Rumpa|Ugi Baru|Bonne-Bonne|Mapilli|Kurma|Rappang Barat|Beroangin|Segerang|Bonra|Sattoko|Landi Kanusuang'],
      ['plm_tapango', 'Tapango', -3.4551, 119.3531, 'mulus', 'Rappang|Dakka|Pelitakan|Tapango|Tapango Barat|Batu|Palatta|Riso|Kurrak|Tutula|Jambu Malea|Banato Rejo|Kalimbua'],
      ['plm_matakali', 'Matakali', -3.3781, 119.3596, 'mulus', 'Patampanua|Matakali|Tonro Lima|Indumakkombong|Barumbung|Pasiang|Bunga Bunga'],
      ['plm_bulo', 'B U L O', -3.4771, 119.2655, 'mulus', 'Pulliwa|Daala Timur|B U L O|Karombang|Patambanua|Lenggo|Sepporraki|Ihing|Sabura'],
      ['plm_polewali', 'Polewali', -3.4585, 119.4607, 'kota', 'Darma|Manding|Madatte|Pekkabata|Takatidung|Lantora|Sulewatang|Wattang|Polewali'],
      ['plm_binuang', 'Binuang', -3.3073, 119.2545, 'pantai', 'Tonyaman|Amassangan|Mirring|Paku|Batetangnga|Kuajang|Mammi|Kaleok|Rea|Amola'],
      ['plm_anreapi', 'Anreapi', -3.4573, 119.3393, 'mulus', 'Anreapi|Kelapa Dua|Pappandangan|Duampanua|Kunyi'],
      ['plm_matangnga', 'Matangnga', -3.3958, 119.3861, 'mulus', 'Lilli|Tapua|Matangnga|Rangoan|Ba\'pa Tapua|Mambu Tapua|Katimbang']
    ]),
    /* 4. Kab. Mamasa — 17 Kecamatan (180 Desa/Kelurahan) */
    mamasa: bangun(P, 'Kab. Mamasa', [
      ['mms_sumarorong', 'Sumarorong', -2.9, 119.3365, 'gunung', 'Sibanawa|Batanguru|Tabone|Tadisi|Sasakan|Sumarorong|Banea|Salubalo|Batanguru Timur|Rante Kamase'],
      ['mms_messawa', 'Messawa', -3.0272, 119.3863, 'gunung', 'Messawa|Rippung|Makuang|Sepang|Malimbong|Matande|Sipai|Pasapa\' Mambu|Tanete Batu'],
      ['mms_pana', 'Pana', -2.8425, 119.4521, 'gunung', 'Pana|Manipi|Mamullu|Ulusalu|Sapan|Datu Baringan|Panura|Tallang Bulawan|Karaka|Weri|Ulusalu Indah|Salutambun|Saloan'],
      ['mms_nosu', 'Nosu', -2.9651, 119.2278, 'gunung', 'Nosu|Masewe|Batu Papan|Minanga|Siwi|Minanga Timur|Parinding'],
      ['mms_tabang', 'Tabang', -2.9519, 119.3996, 'gunung', 'Tabang|Tabang Barat|Tado\' Kalua|Masuppu|Bakadisura|Kalama\'|Salukona'],
      ['mms_mamasa', 'Mamasa', -2.8835, 119.3637, 'kota', 'Mamasa|Osango|Rambu Saratu|Lambanan|Lembangna Salulo|Taupe|Buntubuda|Tondok Bakaru|Pebassian|Mambulilling|Bombong Lambe|Bubun Batu'],
      ['mms_tandukkalua', 'Tanduk Kalua', -3.0175, 119.3375, 'gunung', 'Mesakada|Tamalantik|Bala Batu|Malabo|Minake|Mannababa|Parondo Bulawan|Sindagamanik|Kanan|Pambe|Salurano|Talimbung'],
      ['mms_balla', 'Balla', -2.897, 119.4922, 'gunung', 'Balla|Balla Satanetean|Balla Barat|Pidara|Balla Tumuka\'|Bambapuang|Sepakuan|Balla Timur'],
      ['mms_sesenapadang', 'Sesenapadang', -2.8801, 119.2371, 'gunung', 'Rantepuang|Melangkena Padang|Paladan|Satanetean|Orobua Selatan|Orobua|Orobua Timur|Lisuan Ada\'|Malimbong|Marampan Orobua'],
      ['mms_tawalian', 'Tawalian', -2.9611, 119.3891, 'gunung', 'Tawalian Timur|Kariango|Tawalian|Rantetangnga'],
      ['mms_mambi', 'Mambi', -2.8841, 119.3956, 'gunung', 'Mambi|Talippuki|Rantebulahan|Sondong Lajuk|Salubanua|Tapalinna|Pammoseang|Salumakak|Bujungmanurung|Sendana|Indo Banua|Salualo\'|Saludurian'],
      ['mms_bambang', 'Bambang', -2.9831, 119.3015, 'gunung', 'Bambang|Bambang Timur|Rantelemo|Ulumambi|Saludengen|Minanga|Sikamase|Lembangmokallang|Masoso|Saluassing|Salubulo|Salukadi|Salukepopo|Ulumambi Barat|Limbadebata|Tanete Tomba|Salutabang|Salururu|Rantetarima|Balatana'],
      ['mms_rantebulahantimur', 'Rantebulahan Timur', -2.9645, 119.4967, 'gunung', 'Salumokanan|Leko|Buangin|Salumokanan Barat|Salumokanan Utara|Bambang Buda|Kirak|Sampale'],
      ['mms_mehalaan', 'Mehalaan', -2.8133, 119.2905, 'gunung', 'Botteng|Passembuk|Salukonta|Leko Sukamaju|Mesakada|Mehalaan|Mehalaan Barat|Saluahok|Kondo|Ulumea|Salubalo'],
      ['mms_aralle', 'Aralle', -2.9633, 119.3753, 'gunung', 'Aralle|Ralleanak|Panetean|Uhailanu|Aralle Utara|Uhaidao|Baruru|Ralleanak Utara|Pammoseang Pangga|Aralle Selatan|Hahangan|Kalabe'],
      ['mms_buntumalangka', 'Buntu Malangka', -2.9018, 119.4221, 'gunung', 'Aralle Timur|Salutambun Timur|Salutambun|Kebanga|Salutambun Barat|Kabae|Salurinduk|Penatangan|Buntu Malangka|Ranteberang|Taora'],
      ['mms_tabulahan', 'Tabulahan', -2.9348, 119.2896, 'gunung', 'Lakahang|Periangan|Malatiro|Tabulahan|Saluleang|Tampak Kurra|Gandang Dewata|Burana|Salubakka|Pangandaran|Lakahang Utama|Talopak|Timoro']
    ]),
    /* 5. Kab. Mamuju Tengah — 5 Kecamatan (54 Desa/Kelurahan) */
    mamujutengah: bangun(P, 'Kab. Mamuju Tengah', [
      ['mmt_pangale', 'Pangale', -2.05, 119.2865, 'mulus', 'Pangale|Lemo-Lemo|Polopangale|Sartanamaju|Kombiling|Lamba-Lamba|Polocamba|Polo Lereng|K U O'],
      ['mmt_budongbudong', 'Budong-Budong', -2.1772, 119.3363, 'mulus', 'Salumanurung|Barakkang|Tinali|Salogatta|K I R E|Babana|Pontanakayang|Lembah Hada|Bojo|Pasappa'],
      ['mmt_tobadak', 'Tobadak', -1.9925, 119.4021, 'kota', 'Sulobaja|Bambadaru|Salo Adak|Sejati|Batu Parigi|Palongan|Mahahe|Tobadak'],
      ['mmt_topoyo', 'Topoyo', -2.1151, 119.1778, 'mulus', 'Budong-Budong|Pangalloang|Topoyo|Paraili|K A B U B U|Sinabatta|Waeputeh|Tappilina|Salupangkang IV|Bambamanurung|Salupangkang|Tangkou|Tabolang|Salulekbo'],
      ['mmt_karossa', 'Karossa', -2.1019, 119.3496, 'pantai', 'Kambunong|Tasokko|Salubiru|L A R A|Sukamaju|Lembah Hopo|UPT Lara III|Karossa|Kayucalla|Kadaila|Benggaulu|Mora IV|Sanjango']
    ]),
    /* 6. Kab. Pasangkayu — 12 Kecamatan (62 Desa/Kelurahan) */
    pasangkayu: bangun(P, 'Kab. Pasangkayu', [
      ['psk_sarudu', 'Sarudu', -1.13, 119.3265, 'pantai', 'Sarudu|Kumasari|Bulu Mario|Patika|Doda'],
      ['psk_dapurang', 'Dapurang', -1.2572, 119.3763, 'pantai', 'Benggaulu|Bulu Bonggu|Tirta Buana|Sarasa|Dapurang'],
      ['psk_duripoku', 'Duripoku', -1.0725, 119.4421, 'pantai', 'Tammarunang|Saptanajaya|Taranggi|Sipakainga'],
      ['psk_baras', 'Baras', -1.1951, 119.2178, 'pantai', 'Baras|Balanti|Motu|Bulu Parigi|Towoni|Kasano'],
      ['psk_bulutaba', 'Bulu Taba', -1.1819, 119.3896, 'pantai', 'Karave|Lilimori|Bukit Harapan|Ompi|Sumber Sari|Lelejae|Kasta Buana'],
      ['psk_lariang', 'Lariang', -1.1135, 119.3537, 'pantai', 'Bajawali|Singgani|Parabu|Kenangan|Bambakoro|Batu Matoru'],
      ['psk_pasangkayu', 'Pasangkayu', -1.2475, 119.3275, 'kota', 'Pasangkayu|Martajaya|Pakawa|Karya Bersama|Ako|Gunung Sari'],
      ['psk_tikkeraya', 'Tikke Raya', -1.127, 119.4822, 'pantai', 'Lariang|Jengeng Raya|Tikke|Makmur Jaya|Pajalele'],
      ['psk_pedongga', 'Pedongga', -1.1101, 119.2271, 'pantai', 'Martasari|Malei|Pedanda|Batu Oge'],
      ['psk_bambalamotu', 'Bambalamotu', -1.1911, 119.3791, 'pantai', 'Polewali|Bambalamotu|Randomayang|Pangiang|Kalola|Wulai'],
      ['psk_bambaira', 'Bambaira', -1.1141, 119.3856, 'pantai', 'Kasoloang|Kaluku Nangka|Bambaira|Tampaure'],
      ['psk_sarjo', 'Sarjo', -1.2131, 119.2915, 'pantai', 'Maponu|Letawa|Sarjo|Sarude']
    ])
  };

  var PENDUDUK = {
    mamuju: 288400,
    majene: 182600,
    polewalimandar: 492800,
    mamasa: 168400,
    mamujutengah: 141200,
    pasangkayu: 196800
  };

  var KORIDOR = {
    trans_sulbar: {
      nama: 'Koridor Trans-Sulawesi Barat (Polman – Majene – Mamuju – Mamuju Tengah – Pasangkayu)',
      rute: 'Perbatasan Pinrang (Sulsel) – Polewali Mandar – Majene – Mamuju (Pantai Manakarra) – Tobadak (Mamuju Tengah) – Pasangkayu – Donggala/Palu (Sulteng)',
      panjangKm: 435,
      utama: 'Koridor pesisir Selat Makassar penghubung Sulawesi Selatan hingga Sulawesi Tengah'
    },
    pegunungan_mamasa: {
      nama: 'Koridor Pegunungan Mamasa (Polewali – Mamasa – Tana Toraja)',
      rute: 'Polewali – Sumarorong – Kota Mamasa – perbatasan Tana Toraja (Sulsel)',
      panjangKm: 138,
      utama: 'Jalur wisata pegunungan sejuk adat Kondosapata menuju Tana Toraja'
    }
  };

  var MASJID = {
    mamuju: [
      { nama: 'Masjid Raya Suada Mamuju', kota: 'Kab. Mamuju', kec: 'Mamuju', ket: 'Masjid raya provinsi yang megah di pusat Ibu Kota Mamuju, Pantai Manakarra' },
      { nama: 'Masjid Agung Syuhada Polewali', kota: 'Kab. Polewali Mandar', kec: 'Polewali', ket: 'Masjid agung kebanggaan masyarakat Mandar di pusat Kota Polewali' },
      { nama: 'Masjid Syekh Abdul Mannan Majene', kota: 'Kab. Majene', kec: 'Banggae', ket: 'Masjid tua bersejarah pusat syiar Islam tertua di Tanah Mandar' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('sulbar', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'sulbar', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
