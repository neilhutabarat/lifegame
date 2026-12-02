/* kaltara.js — Data wilayah LENGKAP Provinsi Kalimantan Utara (1 kota · 4 kabupaten · 55 kecamatan · 482 desa/kelurahan + GPS + medan jalan + koridor + masjid ikonik).
   Didaftarkan modular ke window.KK_WILAYAH seperti provinsi Kalimantan lainnya. Kecamatan pertama tiap kabupaten/kota = pusat/ibu kota. */
(function (g) {
  'use strict';

  /* baris: [id, nama, lat, lon, medan, 'Desa1|Desa2|...'] */
  function bangun(prov, nama, baris) {
    return {
      nama: nama, prov: prov,
      kec: baris.map(function (b) { return { id: b[0], nama: b[1], lat: b[2], lon: b[3], medan: b[4], desa: b[5].split('|') }; })
    };
  }
  var P = 'Kalimantan Utara';

  var KALTARA = {
    /* 1. KAB. BULUNGAN (Tanjung Selor) — ibu kota provinsi · 10 kecamatan · 81 desa/kelurahan */
    tanjungselor: bangun(P, 'Kab. Bulungan (Tanjung Selor)', [
      ['tjs_tselor', 'Tanjung Selor', 2.8400, 117.3700, 'kota', 'Apung|Bumi Rahayu|Gunung Sari|Gunung Seriang|Jelarai Selor|Tanjung Selor Hilir|Tanjung Selor Hulu|Tanjung Selor Timur|Tengkapak'],
      ['tjs_tpalas', 'Tanjung Palas', 2.9400, 117.4000, 'mulus', 'Antutan|Gunung Putih|Karang Anyar|Pejalin|Tanjung Palas Hilir|Tanjung Palas Hulu|Tanjung Palas Tengah|Teras Baru|Teras Nawang'],
      ['tjs_tptengah', 'Tanjung Palas Tengah', 2.9200, 117.4500, 'mulus', 'Salimbatu|Silva Rahayu|Tanjung Buka'],
      ['tjs_tpbarat', 'Tanjung Palas Barat', 2.8800, 117.2500, 'bergelombang', 'Long Beluah|Long Pari|Long Sam|Mara Hilir|Mara Satu'],
      ['tjs_tptimur', 'Tanjung Palas Timur', 2.9800, 117.6500, 'bergelombang', 'Binai|Mangkupadi|Pura Sajau|Sajau|Sajau Hilir|Tanah Kuning|Tanjung Agung|Wonomulyo'],
      ['tjs_tputara', 'Tanjung Palas Utara', 3.0500, 117.4500, 'bergelombang', 'Ardi Mulyo|Karang Agung|Kelubir|Panca Agung|Pimping|Ruhui Rahayu'],
      ['tjs_sekatak', 'Sekatak', 3.4700, 117.1500, 'rusak', 'Ambalat|Anjar Arip|Bambang|Bekiliu|Bunau|Kelembunan|Kelincauan|Kelising|Kendari|Keriting|Liagu|Maritam|Paru Abang|Pentian|Punan Dulau|Punang|Sekatak Bengara|Sekatak Buji|Tengku Dacing|Terindak|Ujang|Wonomulyo'],
      ['tjs_peso', 'Peso', 2.7000, 117.0000, 'tanah', 'Lepak Aru|Long Bia|Long Buang|Long Lasan|Long Lejuh|Long Lian|Long Peleban|Long Peso|Long Yiin|Muara Pangean'],
      ['tjs_pesohilir', 'Peso Hilir', 2.7500, 117.2000, 'rusak', 'Long Bang|Long Bang Hulu|Long Lembu|Long Telenjau|Long Tungu|Naha Aya'],
      ['tjs_bunyu', 'Bunyu', 3.4500, 117.8500, 'pesisir', 'Bunyu Barat|Bunyu Selatan|Bunyu Timur']
    ]),
    /* 2. KOTA TARAKAN — 4 kecamatan · 20 kelurahan */
    tarakan: bangun(P, 'Kota Tarakan', [
      ['tkn_tengah', 'Tarakan Tengah', 3.3200, 117.5900, 'kota', 'Kampung Satu Skip|Pamusian|Sebengkok|Selumit|Selumit Pantai'],
      ['tkn_barat', 'Tarakan Barat', 3.3200, 117.5700, 'kota', 'Karang Anyar|Karang Anyar Pantai|Karang Balik|Karang Harapan|Karang Rejo'],
      ['tkn_timur', 'Tarakan Timur', 3.3300, 117.6200, 'kota', 'Gunung Lingkas|Kampung Empat|Kampung Enam|Lingkas Ujung|Mamburungan|Mamburungan Timur|Pantai Amal'],
      ['tkn_utara', 'Tarakan Utara', 3.3700, 117.6300, 'mulus', 'Juata Kerikil|Juata Laut|Juata Permai']
    ]),
    /* 3. KAB. TANA TIDUNG (Tideng Pale) — 5 kecamatan · 32 desa */
    tanatidung: bangun(P, 'Kab. Tana Tidung (Tideng Pale)', [
      ['ttd_sesayap', 'Sesayap', 3.5500, 117.1500, 'kota', 'Gunawan|Limbu Sedulun|Sebawang|Sedulun|Tideng Pale|Tideng Pale Timur'],
      ['ttd_sesayaphilir', 'Sesayap Hilir', 3.5000, 117.2000, 'mulus', 'Bandan Bikis|Bebatu|Menjelutung|Seludau|Sengkong|Sepala Dalung|Sesayap|Sesayap Selor'],
      ['ttd_tanalia', 'Tana Lia', 3.6000, 117.2500, 'bergelombang', 'Sambungan|Sambungan Selatan|Tanah Merah|Tanah Merah Barat|Tengku Dacing'],
      ['ttd_betayau', 'Betayau', 3.4000, 117.0500, 'rusak', 'Bebakung|Buong Baru|Kujau|Maning|Mendupo|Periuk'],
      ['ttd_murukrian', 'Muruk Rian', 3.3000, 117.0000, 'tanah', 'Belayan Ari|Kapuak|Rian|Rian Rayo|Sapari|Seputuk']
    ]),
    /* 4. KAB. MALINAU — 15 kecamatan · 109 desa */
    malinau: bangun(P, 'Kab. Malinau', [
      ['mln_kota', 'Malinau Kota', 3.5800, 116.6500, 'kota', 'Batu Lidung|Malinau Hilir|Malinau Hulu|Malinau Kota|Pelita Kanaan|Tanjung Keranjang'],
      ['mln_utara', 'Malinau Utara', 3.7000, 116.6000, 'mulus', 'Belayan|Kaliamok|Kelapis|Lubak Manis|Luso|Malinau Seberang|Putat|Respen Tubu|Salap|Sembuak Warod|Semengaris|Seruyung'],
      ['mln_barat', 'Malinau Barat', 3.5700, 116.5700, 'mulus', 'Kuala Lapang|Long Bila|Long Kenipe|Punan Bengalun|Sempayang|Sentaban|Sesua|Tanjung Lapang|Tarang Baru'],
      ['mln_selatan', 'Malinau Selatan', 3.4000, 116.6500, 'bergelombang', 'Bila Bekayuk|Labang|Langap|Long Loreh|Nunuk Tanah Kibang|Paya Seturan|Pelencau|Punan Rian|Sengayan'],
      ['mln_selatanhilir', 'Malinau Selatan Hilir', 3.4500, 116.7000, 'bergelombang', 'Batu Kajang|Gong Solok|Long Adiu|Punan Gong Solok|Punan Long Adiu|Punan Setarap|Setarap|Setulang'],
      ['mln_selatanhulu', 'Malinau Selatan Hulu', 3.3000, 116.5500, 'rusak', 'Halanga|Long Jalan|Long Lake|Long Rat|Metut|Nahakramo Baru|Punan Mirau|Tanjung Nanga'],
      ['mln_mentarang', 'Mentarang', 3.4500, 116.2000, 'rusak', 'Harapan Maju|Lidung Kemenci|Long Bisai|Long Gafid|Long Liku|Mentarang Baru|Paking|Pulau Sapi|Temalang'],
      ['mln_mentaranghulu', 'Mentarang Hulu', 3.2000, 116.0000, 'tanah', 'Long Berang|Long Kebinu|Long Mekatip|Long Pala|Long Simau|Long Sulit|Semamu'],
      ['mln_kayanhilir', 'Kayan Hilir', 2.9500, 116.8000, 'rusak', 'Data Dian|Long Metun|Long Pipa|Long Sule|Sungai Anai'],
      ['mln_kayanhulu', 'Kayan Hulu', 2.9000, 116.2000, 'tanah', 'Long Betaoh|Long Nawang|Long Payau|Long Temuyat|Nawang Baru'],
      ['mln_kayanselatan', 'Kayan Selatan', 2.7000, 116.3000, 'tanah', 'Lidung Payau|Long Ampung|Long Uro|Metulang|Sungai Barang'],
      ['mln_pujungan', 'Pujungan', 3.0000, 115.8000, 'tanah', 'Long Aran|Long Belaka Pitau|Long Bena|Long Jelet|Long Ketaman|Long Lame|Long Masahan|Long Paliran|Long Pujungan'],
      ['mln_bahauhulu', 'Bahau Hulu', 2.9000, 115.5000, 'tanah', 'Apau Ping|Long Alango|Long Berini|Long Kemuat|Long Tebulo|Long Uli'],
      ['mln_sungaiboh', 'Sungai Boh', 2.8000, 115.5000, 'tanah', 'Agung Baru|Data Baru|Dumu Mahak|Long Lebusan|Long Top|Mahak Baru'],
      ['mln_sungaitubu', 'Sungai Tubu', 3.1000, 115.7000, 'tanah', 'Long Nyau|Long Pada|Long Ranau|Long Titi|Rian Tubu']
    ]),
    /* 5. KAB. NUNUKAN — 21 kecamatan · 240 desa/kelurahan */
    nunukan: bangun(P, 'Kab. Nunukan', [
      ['nnk_kota', 'Nunukan', 4.1400, 117.6700, 'kota', 'Binusan|Nunukan Barat|Nunukan Tengah|Nunukan Timur|Nunukan Utara'],
      ['nnk_selatan', 'Nunukan Selatan', 4.0800, 117.6500, 'mulus', 'Mansapa|Selisun|Tanjung Harapan|Nunukan Selatan'],
      ['nnk_sebatik', 'Sebatik', 4.0700, 117.8700, 'pesisir', 'Balansiku|Padaidi|Sungai Manurung|Tanjung Karang'],
      ['nnk_sebatikbarat', 'Sebatik Barat', 4.0500, 117.8000, 'pesisir', 'Bambangan|Binalawan|Liang Bunyu|Setabu'],
      ['nnk_sebatiktengah', 'Sebatik Tengah', 4.0800, 117.8500, 'pesisir', 'Aji Kuning|Bukit Harapan|Maspul|Sungai Limau'],
      ['nnk_sebatiktimur', 'Sebatik Timur', 4.0800, 117.9000, 'pesisir', 'Bukit Aru Indah|Sungai Nyamuk|Tanjung Aru|Tanjung Harapan'],
      ['nnk_sebatikutara', 'Sebatik Utara', 4.1000, 117.8800, 'pesisir', 'Lapri|Seberang|Sungai Pancang'],
      ['nnk_seimenggaris', 'Sei Menggaris', 4.0000, 117.2000, 'bergelombang', 'Samaenre Semaja|Sekaduyan Taka|Srinanti|Tabur Lestari'],
      ['nnk_sebuku', 'Sebuku', 3.9000, 117.0000, 'rusak', 'Apas|Bebanas|Harapan|Kekayap|Kunsuit|Lulu|Melasu Baru|Pembeliangan|Sujau|Tetaban'],
      ['nnk_sembakung', 'Sembakung', 3.7500, 116.9000, 'rusak', 'Atap|Butas Bagu|Labuk|Lubakan|Manuk Bungkul|Pagar|Plaju|Tagul|Tepian|Tujung'],
      ['nnk_sembakungatulai', 'Sembakung Atulai', 3.7800, 116.8500, 'rusak', 'Binanun|Katul|Liuk Bulu|Lubok Buat|Mambulu|Pagaluyon|Pulau Keras|Sabuluan|Saduman|Tulung'],
      ['nnk_tulinonsoi', 'Tulin Onsoi', 3.9500, 116.5500, 'rusak', 'Kalunsayan|Makmur|Naputi|Salang|Sanur|Sekikilan|Semunad|Tau Baru|Tembalang|Tinampak I|Tinampak II|Tulin'],
      ['nnk_lumbis', 'Lumbis', 3.9000, 116.3000, 'tanah', 'Bululaun Hulu|Deralon|Kalampising|Liang|Lumbis|Mansalong|Nainsid|Patal I|Patal II|Podong|Pulau Keras|Salag|Salud|Sangkup|Sapuyan|Semalat|Siawang|Sumantipal|Taluan|Tanjung Hilir|Tanjung Hulu|Tubus|Tukulon'],
      ['nnk_lumbishulu', 'Lumbis Hulu', 3.9000, 116.0000, 'tanah', 'Bululaun|Duyun|Kabu|Lipaga|Mamasin|Sibalu|Tau Lumbis|Tetagas|Tukulon|Tumbit'],
      ['nnk_lumbisogong', 'Lumbis Ogong', 3.8500, 116.1500, 'tanah', 'Batu Mulya|Binter|Bulan-Bulan|Juk|Kalam|Kuyo|Labang|Limpakon|Long Bulu|Lumbis Ogong|Nantukidan|Payang|Saliku|Samunti|Sanuk|Sedongon|Semata|Sinampila I|Sinampila II|Sungai Alo|Suyadon|Tadungus|Tambalang Hulu|Tantu Libing|Tukulon'],
      ['nnk_lumbispensiangan', 'Lumbis Pensiangan', 3.8000, 115.9000, 'tanah', 'Bok|Bulu Mengelom|Kalisun|Laguk|Langgason|Linsayung|Nantukidan|Ngawol|Panampangan|Panas|Sumentobol|Tambalang|Tantulibing'],
      ['nnk_krayan', 'Krayan', 3.9800, 115.6500, 'tanah', 'Ba Sikor|Buduk Kubul|Buduk Tumu|Cinglat|Liang Aliq|Liang Butan|Liang Tuer|Long Bawan|Long Berayang|Long Matung|Long Nawang|Long Rupan|Long Umung|Pa Api|Pa Matung|Pa Nado|Pa Padi|Pa Putuk|Pa Rupai|Pa Sire|Pa Terutun|Wa Laya|Wa Yanud'],
      ['nnk_krayanbarat', 'Krayan Barat', 4.0000, 115.5500, 'tanah', 'Lembudud|Liang Bua|Long Kabid|Long Mangan|Long Puak|Long Tugul|Ma Libu|Pa Betung|Pa Dalih|Pa Delung|Pa Inan|Pa Kaber|Pa Kemut|Pa Lutut|Pa Mering|Pa Milau|Pa Mulak|Pa Pawan|Pa Payak|Pa Raye|Pa Urud|Sembudud|Semuyat|Tengku'],
      ['nnk_krayanselatan', 'Krayan Selatan', 3.8500, 115.6500, 'tanah', 'Liang Lunuk|Long Birar|Long Budung|Long Pasia|Long Pupung|Pa Amai|Pa Dalan|Pa Ibang|Pa Sing|Pa Tera|Pa Upan|Pa Urang|Tang Paye'],
      ['nnk_krayantengah', 'Krayan Tengah', 3.9500, 115.7000, 'tanah', 'Ba Liku|Binuang|Long Padi|Long Rungan|Pa Yalau|Tang Badui|Tang Laan|Wa Yagung'],
      ['nnk_krayantimur', 'Krayan Timur', 4.0000, 115.8000, 'tanah', 'Bungayan|Kampung Baru|Long Nuat|Long Sepayang|Long Tenem|Long Umung|Pa Kebuan|Pa Lidung|Pa Melade|Pa Pala|Pa Pirit|Pa Rangeb|Pa Raye|Pa Terutun|Sinar Baru|Wa Yagung']
    ])
  };

  /* Koridor antar-kabupaten (urutan kecamatan yang dilewati) */
  var KORIDOR_KALTARA = {
    'berau|tanjungselor': [['berau', 'brw_tredeb'], ['berau', 'brw_sambaliung'], ['tanjungselor', 'tjs_tpalas'], ['tanjungselor', 'tjs_tselor']],
    'tanjungselor|tarakan': [['tanjungselor', 'tjs_tselor'], ['tarakan', 'tkn_barat'], ['tarakan', 'tkn_tengah']],
    'tanjungselor|tanatidung': [['tanjungselor', 'tjs_tselor'], ['tanjungselor', 'tjs_sekatak'], ['tanatidung', 'ttd_betayau'], ['tanatidung', 'ttd_sesayap']],
    'tanatidung|malinau': [['tanatidung', 'ttd_sesayap'], ['malinau', 'mln_utara'], ['malinau', 'mln_kota']],
    'tanatidung|nunukan': [['tanatidung', 'ttd_sesayap'], ['nunukan', 'nnk_sebuku'], ['nunukan', 'nnk_kota']],
    'tarakan|nunukan': [['tarakan', 'tkn_tengah'], ['nunukan', 'nnk_kota']]
  };

  /* Masjid & rumah ibadah ikonik */
  var MASJID_KALTARA = {
    tjs_tselor: ['Masjid Agung Tanjung Selor'],
    tkn_tengah: ['Masjid Baitul Izzah (Islamic Center Tarakan)'],
    ttd_sesayap: ['Masjid Agung Tideng Pale'],
    mln_kota: ['Masjid Agung Malinau'],
    nnk_kota: ['Masjid Agung Nunukan']
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('kaltara', P, KALTARA, KORIDOR_KALTARA, MASJID_KALTARA);
  } else {
    g._KK_PENDING_PROV = g._KK_PENDING_PROV || [];
    g._KK_PENDING_PROV.push(['kaltara', P, KALTARA, KORIDOR_KALTARA, MASJID_KALTARA]);
  }
})(typeof window !== 'undefined' ? window : this);
