/* babel.js — Data wilayah LENGKAP Provinsi Kepulauan Bangka Belitung (7 Kab/Kota: 1 Kota, 6 Kabupaten · 47 Kecamatan · seluruh Desa/Kelurahan asli + GPS + medan + koridor + masjid ikonik). */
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
  var P = 'Kep. Bangka Belitung';

  var DATA = {
    /* 1. Kota Pangkalpinang (Ibu Kota Provinsi Kep. Bangka Belitung) — 7 Kecamatan (42 Kelurahan) */
    pangkalpinang: bangun(P, 'Kota Pangkalpinang', [
      ['pkp_bukitintan', 'Bukit Intan', -2.1485, 106.1385, 'kota', 'Air Itam|Air Mawar|Bacang|Pasir Putih|Semabung Lama|Sinar Bulan|Temberan'],
      ['pkp_gabek', 'Gabek', -2.0985, 106.1085, 'kota', 'Air Salemba|Gabek Dua|Gabek Satu|Jerambah Gantung|Selindung|Selindung Baru'],
      ['pkp_gerunggang', 'Gerunggang', -2.1185, 106.0885, 'kota', 'Air Kepala Tujuh|Bukit Merapin|Bukit Sari|Kacang Pedang|Taman Bunga|Tua Tunu'],
      ['pkp_girimaya', 'Girimaya', -2.1385, 106.1185, 'kota', 'Batu Intan|Bukit Besar|Pasar Padi|Semabung Baru|Sriwijaya'],
      ['pkp_pangkalbalam', 'Pangkal Balam', -2.1085, 106.1285, 'kota', 'Ampui|Ketapang|Lontong Pancur|Pasir Garam|Rejosari'],
      ['pkp_rangkui', 'Rangkui', -2.1285, 106.1085, 'kota', 'Asam|Bintang|Gajah Mada|Keramat|Masjid Jamik|Melintang|Parit Lalang|Pintu Air'],
      ['pkp_tamansari', 'Taman Sari', -2.1225, 106.1145, 'kota', 'Batin Tikal|Gedung Nasional|Kejaksaan|Opas Indah|Rawa Bangun']
    ]),

    /* 2. Kabupaten Bangka (Sungailiat) — 8 Kecamatan (81 Desa/Kelurahan) */
    bangka: bangun(P, 'Kab. Bangka', [
      ['bka_sungailiat', 'Sungailiat', -1.8585, 106.1185, 'kota', 'Bukit Betung|Jelitik|Kenanga|Kuday|Lubuk Kelik|Matras|Parit Padang|Rebo|Sinar Baru|Sinar Jaya Jelutung|Sri Menanti|Sungailiat|Surya Timur'],
      ['bka_belinyu', 'Belinyu', -1.6485, 105.7785, 'kota', 'Air Jukung|Air Asam|Bintet|Bukit Ketok|Gunung Muda|Gunung Pelawan|Kuto Panji|Lumut|Mantung|Remodong Indah|Riding Panjang|Sungai Buaya'],
      ['bka_merawang', 'Merawang', -1.9885, 106.0985, 'mulus', 'Air Anyir|Balunijuk|Batu Rusa|Dwi Makmur|Jada Bahrin|Jurung|Kimak|Merawang|Pagarawan|Riding Panjang'],
      ['bka_mendobarat', 'Mendo Barat', -2.1385, 105.9485, 'mulus', 'Air Buluh|Air Duren|Cengkong Abang|Kace|Kace Timur|Kemuja|Kota Kapur|Labuh Air Pandan|Mendo|Paya Benua|Penagan|Petaling|Petaling Banjar|Rukam|Zed'],
      ['bka_pemali', 'Pemali', -1.8785, 106.0585, 'mulus', 'Air Duren|Air Ruay|Karya Makmur|Pemali|Penyamun|Sempan'],
      ['bka_bakam', 'Bakam', -1.8985, 105.9385, 'mulus', 'Bakam|Bukit Layang|Dalil|Kapuk|Mabat|Mangka|Maras Senang|Neknang|Tiang Tarah'],
      ['bka_riausilip', 'Riau Silip', -1.7485, 105.8985, 'mulus', 'Banyu Asin|Berbura|Cit|Deniang|Mapur|Pugul|Riau|Silip|Pangkal Niur'],
      ['bka_pudingbesar', 'Puding Besar', -1.9985, 105.9285, 'mulus', 'Kayu Besi|Kota Waringin|Labu|Nibung|Puding Besar|Saing|Tanah Bawah']
    ]),

    /* 3. Kabupaten Bangka Barat (Mentok) — 6 Kecamatan (66 Desa/Kelurahan) */
    bangkabarat: bangun(P, 'Kab. Bangka Barat', [
      ['bkb_mentok', 'Mentok', -2.0685, 105.1685, 'kota', 'Air Belo|Air Limau|Air Putih|Belo Laut|Keranggan|Mayang|Sungai Baru|Sungai Daeng|Tanjung'],
      ['bkb_simpangteritip', 'Simpang Teritip', -1.9385, 105.3385, 'mulus', 'Air Menduyung|Air Nyatoh|Berang|Bukit Terak|Ibul|Kundi|Mayang|Pangek|Pelangas|Peradong|Rambat|Simpang Tiga|Tebing'],
      ['bkb_jebus', 'Jebus', -1.7285, 105.4885, 'mulus', 'Air Kuang|Jebus|Ketap|Limbung|Mislak|Pebuar|Ranggi Asam|Rukam|Sinar Manik|Sungai Buluh|Tumbak Petar'],
      ['bkb_parittiga', 'Parittiga', -1.6685, 105.5485, 'mulus', 'Air Gantang|Bakik|Cupat|Kapit|Kelabat|Puput|Sekar Biru|Semulut|Telak|Teluk Limau'],
      ['bkb_kelapa', 'Kelapa', -1.9185, 105.6485, 'mulus', 'Air Bulin|Beruas|Dendang|Kacung|Kayu Arang|Kelapa|Mancung|Pangkal Beras|Pusuk|Sinar Sari|Tebing|Tugang|Tuik|Terentang'],
      ['bkb_tempilang', 'Tempilang', -2.0985, 105.6485, 'mulus', 'Air Lintang|Benteng Kota|Buyan Kelumbi|Penyampak|Sangku|Sinar Surya|Sinarsari|Tanjung Niur|Tempilang']
    ]),

    /* 4. Kabupaten Bangka Tengah (Koba) — 6 Kecamatan (63 Desa/Kelurahan) */
    bangkatengah: bangun(P, 'Kab. Bangka Tengah', [
      ['bkt_koba', 'Koba', -2.4985, 106.4085, 'kota', 'Arung Dalam|Berok|Guntung|Koba|Kurau|Kurau Barat|Nibung|Padang Mulia|Penyak|Simpang Perlang|Terentang III'],
      ['bkt_pangkalanbaru', 'Pangkalan Baru', -2.1785, 106.1585, 'kota', 'Air Mesu|Air Mesu Timur|Batu Belubang|Beluluk|Benteng|Dul|Jeruk|Kebintik|Mangkol|Padang Baru|Pedindang|Tanjung Gunung'],
      ['bkt_sungaiselan', 'Sungai Selan', -2.4185, 105.9885, 'mulus', 'Kemingking|Kerakas|Kerantai|Keretak|Keretak Atas|Lampur|Melabun|Munggu|Romadhon|Sarang Mandi|Sungai Selan|Sungai Selan Atas|Tanjung Pura'],
      ['bkt_simpangkatis', 'Simpang Katis', -2.2885, 106.0585, 'mulus', 'Beruas|Celuak|Katis|Pasir Garam|Pinang Sebatang|Puput|Simpang Katis|Sungkap|Terak|Teru'],
      ['bkt_namang', 'Namang', -2.3385, 106.1985, 'mulus', 'Belilik|Bhaskara Bhakti|Bukit Kijang|Cambai|Cambai Selatan|Jelutung|Kayu Besi|Namang'],
      ['bkt_lubukbesar', 'Lubuk Besar', -2.5685, 106.5985, 'mulus', 'Batu Beriga|Belimbing|Kulur|Kulur Ilir|Lubuk Besar|Lubuk Lingkuk|Lubuk Pabrik|Perlang|Trubus']
    ]),

    /* 5. Kabupaten Bangka Selatan (Toboali) — 8 Kecamatan (53 Desa/Kelurahan) */
    bangkaselatan: bangun(P, 'Kab. Bangka Selatan', [
      ['bks_toboali', 'Toboali', -3.0085, 106.4585, 'kota', 'Bikang|Gadung|Jeriji|Kepoh|Keposang|Rias|Rindik|Serdang|Tanjung Ketapang|Teladan|Toboali'],
      ['bks_lepar', 'Lepar', -2.9385, 106.7985, 'pantai', 'Kumbung|Penutuk|Tanjung Labu|Tanjung Sangkar', 1],
      ['bks_pongok', 'Kepulauan Pongok', -2.8685, 107.0485, 'pantai', 'Celagen|Pongok', 1],
      ['bks_airgegas', 'Airgegas', -2.7585, 106.2785, 'mulus', 'Air Bara|Airgegas|Bencah|Delas|Nangka|Nyelanding|Pergam|Ranggas|Sidoharjo|Tepus'],
      ['bks_simpangrimba', 'Simpang Rimba', -2.6285, 105.9885, 'mulus', 'Bangka Kota|Gudang|Jelutung II|Permis|Rajik|Sebagin|Simpang Rimba'],
      ['bks_payung', 'Payung', -2.6185, 106.1285, 'mulus', 'Bedengung|Irat|Malik|Nadung|Paku|Pangkal Buluh|Payung|Ranggung|Sengir'],
      ['bks_pulaubesar', 'Pulau Besar', -2.6685, 106.2985, 'mulus', 'Batu Betumpang|Fajar Indah|Panca Tunggal|Sukajaya|Sumber Jaya Permai'],
      ['bks_tukaksadai', 'Tukak Sadai', -2.9785, 106.6385, 'pantai', 'Bukit Terap|Pasir Putih|Sadai|Tiram|Tukak']
    ]),

    /* 6. Kabupaten Belitung (Tanjung Pandan) — 5 Kecamatan (49 Desa/Kelurahan) */
    belitung: bangun(P, 'Kab. Belitung', [
      ['blt_tanjungpandan', 'Tanjung Pandan', -2.7485, 107.6385, 'kota', 'Air Ketekok|Air Merbau|Air Rayak|Air Saga|Aik Pelempang Jaya|Buluh Tumbang|Dukong|Juru Seberang|Kampong Damai|Kota|Lesung Batang|Paal Satu|Pangkallalang|Parit|Perawas|Tanjung Pendam', 1],
      ['blt_membalong', 'Membalong', -3.0285, 107.6685, 'pantai', 'Bantan|Gunung Riting|Kembiri|Lassar|Membalong|Mentigi|Padang Kandis|Perpat|Pulau Seliu|Pulau Sumedang|Simpang Rusa|Tanjung Rusa', 1],
      ['blt_selatnasik', 'Selat Nasik', -2.6285, 107.4085, 'pantai', 'Petaling|Pulau Gersik|Selat Nasik|Suak Gual', 1],
      ['blt_sijuk', 'Sijuk', -2.5685, 107.7285, 'pantai', 'Air Selumar|Air Seruk|Batu Itam|Keciput|Pelepak Pute|Sijuk|Sungai Padang|Tanjung Binga|Terong|Tanjung Tinggi', 1],
      ['blt_badau', 'Badau', -2.8185, 107.7785, 'mulus', 'Air Batu Buding|Badau|Cerucuk|Ibul|Kacang Butor|Pegantungan|Sungai Samak', 1]
    ]),

    /* 7. Kabupaten Belitung Timur (Manggar) — 7 Kecamatan (39 Desa/Kelurahan) */
    belitungtimur: bangun(P, 'Kab. Belitung Timur', [
      ['bltm_manggar', 'Manggar', -2.8685, 108.2585, 'kota', 'Baru|Bentaian Jaya|Buku Limau|Kelubi|Kurnia Jaya|Lalang|Lalang Jaya|Mekar Jaya|Padang', 1],
      ['bltm_gantung', 'Gantung', -2.9685, 108.1685, 'mulus', 'Batu Penyu|Gantung|Jangkar Asam|Lenggang|Lilangan|Limbongan|Selingsing', 1],
      ['bltm_dendang', 'Dendang', -3.0585, 107.9285, 'mulus', 'Balok|Dendang|Jangkang|Nyuruk', 1],
      ['bltm_kelapakampit', 'Kelapa Kampit', -2.7585, 108.0885, 'mulus', 'Buding|Cendil|Mayang|Mentawak|Pembaharuan|Senyubuk', 1],
      ['bltm_damar', 'Damar', -2.7985, 108.1885, 'pantai', 'Air Kelik|Burong Mandi|Mengkubang|Mempaya|Sukamandi', 1],
      ['bltm_simpangrenggiang', 'Simpang Renggiang', -2.8785, 107.9785, 'mulus', 'Aik Madu|Lintang|Renggiang|Simpang Tiga', 1],
      ['bltm_simpangpesak', 'Simpang Pesak', -3.0685, 108.1085, 'pantai', 'Dukong|Simpang Pesak|Tanjung Batu Itam|Tanjung Kelumpang', 1]
    ])
  };

  var PENDUDUK = {
    pangkalpinang: 229800,
    bangka: 339200,
    bangkabarat: 212400,
    bangkatengah: 205600,
    bangkaselatan: 207100,
    belitung: 191200,
    belitungtimur: 132400
  };

  var KORIDOR = {
    bangka: {
      nama: 'Koridor Lintas Pulau Bangka',
      rute: 'Pelabuhan Tanjung Kalian (Mentok) – Kelapa – Sungailiat – Pangkalpinang – Koba – Toboali – Sadai',
      panjangKm: 283,
      utama: 'Jalur utama Pulau Bangka dari pelabuhan feri Selat Bangka di Mentok hingga Pelabuhan Sadai'
    },
    belitung: {
      nama: 'Koridor Lintas Pulau Belitung (Laskar Pelangi)',
      rute: 'Pelabuhan Tanjung Ru (Membalong) – Tanjung Pandan – Sijuk (Tanjung Tinggi) – Kelapa Kampit – Manggar – Gantung',
      panjangKm: 174,
      utama: 'Rute wisata pantai granit ikonik dan kota tambang timah bersejarah di Pulau Belitung'
    }
  };

  var MASJID = {
    pangkalpinang: [
      { nama: 'Masjid Jamik Pangkalpinang', kota: 'Kota Pangkalpinang', kec: 'Rangkui', ket: 'Masjid bersejarah pusat syiar Islam dan ikon titik nol Kota Pangkalpinang' },
      { nama: 'Masjid Agung Kubah Timah', kota: 'Kota Pangkalpinang', kec: 'Taman Sari', ket: 'Masjid ikonik modern berkubah tudung saji timah di pusat alun-alun Pangkalpinang' },
      { nama: 'Masjid Agung Sungailiat', kota: 'Kab. Bangka', kec: 'Sungailiat', ket: 'Masjid megah kebanggaan warga Sungailiat di Pulau Bangka bagian utara' },
      { nama: 'Masjid Jamik Mentok', kota: 'Kab. Bangka Barat', kec: 'Mentok', ket: 'Masjid tua abad ke-19 berarsitektur unik berdampingan dengan klenteng bersejarah' },
      { nama: 'Masjid Agung Al-Mabrur Tanjung Pandan', kota: 'Kab. Belitung', kec: 'Tanjung Pandan', ket: 'Masjid raya bersejarah pusat kegiatan umat Islam di Pulau Belitung' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('babel', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'babel', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
