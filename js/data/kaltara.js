/* kaltara.js — Data DASAR Provinsi Kalimantan Utara (1 kota · 4 kabupaten · 55 kecamatan + GPS perkiraan + medan jalan + koridor + masjid + kuliner).
   Status: kerangka. Daftar kecamatan mengikuti pembagian wilayah yang umum dikenal; koordinat adalah perkiraan; desa/kelurahan baru yang utama saja.
   TODO (dilengkapi kemudian dengan data resmi Kemendagri/BPS): seluruh desa/kelurahan per kecamatan, koordinat presisi, verifikasi nama kecamatan.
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
    /* 1. KAB. BULUNGAN (Tanjung Selor) — ibu kota provinsi · 10 kecamatan */
    tanjungselor: bangun(P, 'Kab. Bulungan (Tanjung Selor)', [
      ['tjs_tselor', 'Tanjung Selor', 2.8400, 117.3700, 'kota', 'Tanjung Selor Hilir|Tanjung Selor Hulu|Tanjung Selor Timur|Apung'],
      ['tjs_tpalas', 'Tanjung Palas', 2.9400, 117.4000, 'mulus', 'Tanjung Palas|Antutan|Pejalin'],
      ['tjs_tptengah', 'Tanjung Palas Tengah', 2.9200, 117.4500, 'mulus', 'Tanjung Palas Tengah'],
      ['tjs_tpbarat', 'Tanjung Palas Barat', 2.8800, 117.2500, 'bergelombang', 'Tanjung Palas Barat'],
      ['tjs_tptimur', 'Tanjung Palas Timur', 2.9800, 117.6500, 'bergelombang', 'Tanjung Palas Timur'],
      ['tjs_tputara', 'Tanjung Palas Utara', 3.0500, 117.4500, 'bergelombang', 'Tanjung Palas Utara'],
      ['tjs_sekatak', 'Sekatak', 3.4700, 117.1500, 'rusak', 'Sekatak Buji|Sekatak Bengara'],
      ['tjs_peso', 'Peso', 2.7000, 117.0000, 'tanah', 'Peso'],
      ['tjs_pesohilir', 'Peso Hilir', 2.7500, 117.2000, 'rusak', 'Peso Hilir'],
      ['tjs_bunyu', 'Bunyu', 3.4500, 117.8500, 'pulau', 'Bunyu Barat|Bunyu Selatan|Bunyu Timur']
    ]),
    /* 2. KOTA TARAKAN — 4 kecamatan */
    tarakan: bangun(P, 'Kota Tarakan', [
      ['tkn_tengah', 'Tarakan Tengah', 3.3200, 117.5900, 'kota', 'Pamusian|Sebengkok|Selumit|Selumit Pantai'],
      ['tkn_barat', 'Tarakan Barat', 3.3200, 117.5700, 'kota', 'Karang Anyar|Karang Anyar Pantai|Karang Balik|Karang Harapan|Karang Rejo'],
      ['tkn_timur', 'Tarakan Timur', 3.3300, 117.6200, 'kota', 'Gunung Lingkas|Juata Permai|Mamburungan|Mamburungan Timur|Pantai Amal'],
      ['tkn_utara', 'Tarakan Utara', 3.3700, 117.6300, 'mulus', 'Juata Kerikil|Juata Laut|Juata Permai']
    ]),
    /* 3. KAB. TANA TIDUNG (Tideng Pale) — 5 kecamatan */
    tanatidung: bangun(P, 'Kab. Tana Tidung (Tideng Pale)', [
      ['ttd_sesayap', 'Sesayap', 3.5500, 117.1500, 'kota', 'Tideng Pale|Sesayap|Seputuk'],
      ['ttd_sesayaphilir', 'Sesayap Hilir', 3.5000, 117.2000, 'mulus', 'Sesayap Hilir'],
      ['ttd_tanalia', 'Tana Lia', 3.6000, 117.2500, 'bergelombang', 'Tana Lia'],
      ['ttd_betayau', 'Betayau', 3.4000, 117.0500, 'rusak', 'Betayau'],
      ['ttd_murukrian', 'Muruk Rian', 3.3000, 117.0000, 'tanah', 'Muruk Rian']
    ]),
    /* 4. KAB. MALINAU — 15 kecamatan */
    malinau: bangun(P, 'Kab. Malinau', [
      ['mln_kota', 'Malinau Kota', 3.5800, 116.6500, 'kota', 'Malinau Kota|Malinau Hulu|Malinau Hilir|Malinau Seberang|Batu Lidung'],
      ['mln_utara', 'Malinau Utara', 3.7000, 116.6000, 'mulus', 'Malinau Utara'],
      ['mln_barat', 'Malinau Barat', 3.5700, 116.5700, 'mulus', 'Malinau Barat'],
      ['mln_selatan', 'Malinau Selatan', 3.4000, 116.6500, 'bergelombang', 'Malinau Selatan'],
      ['mln_selatanhilir', 'Malinau Selatan Hilir', 3.4500, 116.7000, 'bergelombang', 'Malinau Selatan Hilir'],
      ['mln_selatanhulu', 'Malinau Selatan Hulu', 3.3000, 116.5500, 'rusak', 'Malinau Selatan Hulu'],
      ['mln_mentarang', 'Mentarang', 3.4500, 116.2000, 'rusak', 'Mentarang'],
      ['mln_mentaranghulu', 'Mentarang Hulu', 3.2000, 116.0000, 'tanah', 'Mentarang Hulu'],
      ['mln_kayanhilir', 'Kayan Hilir', 2.9500, 116.8000, 'rusak', 'Kayan Hilir'],
      ['mln_kayanhulu', 'Kayan Hulu', 2.9000, 116.2000, 'tanah', 'Kayan Hulu'],
      ['mln_kayanselatan', 'Kayan Selatan', 2.7000, 116.3000, 'tanah', 'Kayan Selatan'],
      ['mln_pujungan', 'Pujungan', 3.0000, 115.8000, 'tanah', 'Pujungan'],
      ['mln_bahauhulu', 'Bahau Hulu', 2.9000, 115.5000, 'tanah', 'Bahau Hulu'],
      ['mln_sungaiboh', 'Sungai Boh', 2.8000, 115.5000, 'tanah', 'Sungai Boh'],
      ['mln_sungaitubu', 'Sungai Tubu', 3.1000, 115.7000, 'tanah', 'Sungai Tubu']
    ]),
    /* 5. KAB. NUNUKAN — 21 kecamatan */
    nunukan: bangun(P, 'Kab. Nunukan', [
      ['nnk_kota', 'Nunukan', 4.1400, 117.6700, 'kota', 'Nunukan Barat|Nunukan Timur|Nunukan Tengah|Nunukan Utara|Selisun'],
      ['nnk_selatan', 'Nunukan Selatan', 4.0800, 117.6500, 'mulus', 'Nunukan Selatan|Mansapa|Tanjung Harapan'],
      ['nnk_sebatik', 'Sebatik', 4.0700, 117.8700, 'pulau', 'Sebatik|Sungai Pancang'],
      ['nnk_sebatikbarat', 'Sebatik Barat', 4.0500, 117.8000, 'pulau', 'Sebatik Barat'],
      ['nnk_sebatiktengah', 'Sebatik Tengah', 4.0800, 117.8500, 'pulau', 'Sebatik Tengah'],
      ['nnk_sebatiktimur', 'Sebatik Timur', 4.0800, 117.9000, 'pulau', 'Sebatik Timur'],
      ['nnk_sebatikutara', 'Sebatik Utara', 4.1000, 117.8800, 'pulau', 'Sebatik Utara'],
      ['nnk_seimenggaris', 'Sei Menggaris', 4.0000, 117.2000, 'bergelombang', 'Sei Menggaris'],
      ['nnk_sebuku', 'Sebuku', 3.9000, 117.0000, 'rusak', 'Sebuku'],
      ['nnk_sembakung', 'Sembakung', 3.7500, 116.9000, 'rusak', 'Sembakung'],
      ['nnk_sembakungatulai', 'Sembakung Atulai', 3.7800, 116.8500, 'rusak', 'Sembakung Atulai'],
      ['nnk_tulinonsoi', 'Tulin Onsoi', 3.9500, 116.5500, 'rusak', 'Tulin Onsoi'],
      ['nnk_lumbis', 'Lumbis', 3.9000, 116.3000, 'tanah', 'Lumbis'],
      ['nnk_lumbishulu', 'Lumbis Hulu', 3.9000, 116.0000, 'tanah', 'Lumbis Hulu'],
      ['nnk_lumbisogong', 'Lumbis Ogong', 3.8500, 116.1500, 'tanah', 'Lumbis Ogong'],
      ['nnk_lumbispensiangan', 'Lumbis Pensiangan', 3.8000, 115.9000, 'tanah', 'Lumbis Pensiangan'],
      ['nnk_krayan', 'Krayan', 3.9800, 115.6500, 'tanah', 'Long Bawan|Long Layu'],
      ['nnk_krayanbarat', 'Krayan Barat', 4.0000, 115.5500, 'tanah', 'Krayan Barat'],
      ['nnk_krayanselatan', 'Krayan Selatan', 3.8500, 115.6500, 'tanah', 'Krayan Selatan'],
      ['nnk_krayantengah', 'Krayan Tengah', 3.9500, 115.7000, 'tanah', 'Krayan Tengah'],
      ['nnk_krayantimur', 'Krayan Timur', 4.0000, 115.8000, 'tanah', 'Krayan Timur']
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
