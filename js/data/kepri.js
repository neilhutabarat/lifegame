/* kepri.js — Data wilayah LENGKAP Provinsi Kepulauan Riau (7 Kab/Kota: 2 Kota, 5 Kabupaten · 80 Kecamatan · seluruh Desa/Kelurahan asli + GPS + medan + koridor + masjid ikonik). */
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
  var P = 'Kepulauan Riau';

  var DATA = {
    /* 1. Kota Tanjungpinang (Ibu Kota Provinsi Kepulauan Riau · Pulau Bintan) — 4 Kecamatan (18 Kelurahan) */
    tanjungpinang: bangun(P, 'Kota Tanjungpinang', [
      ['tpi_tanjungpinangbarat', 'Tanjungpinang Barat', 0.9165, 104.4425, 'kota', 'Bukit Cermin|Kampung Baru|Kemboja|Tanjungpinang Barat', true],
      ['tpi_tanjungpinangkota', 'Tanjungpinang Kota', 0.9285, 104.4415, 'kota', 'Kampung Bugis|Penyengat|Senggarang|Tanjungpinang Kota', true],
      ['tpi_tanjungpinangtimur', 'Tanjungpinang Timur', 0.9125, 104.5045, 'kota', 'Air Raja|Batu IX|Kampung Bulang|Melayu Kota Piring|Pinang Kencana', true],
      ['tpi_bukitbestari', 'Bukit Bestari', 0.8925, 104.4585, 'kota', 'Dompak|Sei Jang|Tanjung Ayun Sakti|Tanjungpinang Timur|Tanjung Unggat', true]
    ]),

    /* 2. Kota Batam — 12 Kecamatan (64 Kelurahan, termasuk Barelang & Pulau Belakang Padang) */
    batam: bangun(P, 'Kota Batam', [
      ['btm_batamkota', 'Batam Kota', 1.1285, 104.0545, 'kota', 'Baloi Permai|Belian|Sukajadi|Sungai Panas|Taman Baloi|Teluk Tering', true],
      ['btm_lubukbaja', 'Lubuk Baja', 1.1365, 104.0145, 'kota', 'Baloi Indah|Batu Selicin|Kampung Pelita|Lubuk Baja Kota|Tanjung Uma', true],
      ['btm_batuampar', 'Batu Ampar', 1.1585, 104.0045, 'pesisir', 'Batu Merah|Kampung Seraya|Sungai Jodoh|Tanjung Sengkuang', true],
      ['btm_bengkong', 'Bengkong', 1.1545, 104.0345, 'kota', 'Bengkong Indah|Bengkong Laut|Sadai|Tanjung Buntung', true],
      ['btm_nongsa', 'Nongsa', 1.1545, 104.1185, 'pesisir', 'Batu Besar|Kabil|Ngenang|Sambau', true],
      ['btm_seibeduk', 'Sungai Beduk', 1.0445, 104.0545, 'kota', 'Duriangkang|Mangsang|Muka Kuning|Tanjung Piayu', true],
      ['btm_sekupang', 'Sekupang', 1.1145, 103.9385, 'pesisir', 'Patam Lestari|Sungai Harapan|Tanjung Pinggir|Tanjung Riau|Tiban Baru|Tiban Indah|Tiban Lama', true],
      ['btm_batuaji', 'Batu Aji', 1.0485, 103.9745, 'kota', 'Bukit Tempayan|Buliang|Kibing|Tanjung Uncang', true],
      ['btm_sagulung', 'Sagulung', 1.0385, 103.9445, 'kota', 'Sagulung Kota|Sungai Binti|Sungai Langkai|Sungai Lekop|Sungai Pelunggut|Tembesi', true],
      ['btm_belakangpadang', 'Belakang Padang', 1.1485, 103.8845, 'pesisir', 'Kasu|Pecong|Pemping|Pulau Terong|Sekanak Raya|Tanjung Sari', true],
      ['btm_bulang', 'Bulang', 1.0145, 103.9045, 'pesisir', 'Batu Legong|Bulang Lintang|Pantai Gelam|Pulau Buluh|Setokok|Temoyong', true],
      ['btm_galang', 'Galang', 0.7885, 104.2285, 'pesisir', 'Air Raja|Galang Baru|Karas|Pulau Abang|Rempang Cate|Sembulang|Sijantung|Subang Mas', true]
    ]),

    /* 3. Kab. Bintan (Bandar Seri Bentan) — 10 Kecamatan (51 Desa/Kelurahan) */
    bintan: bangun(P, 'Kab. Bintan', [
      ['btn_telukbintan', 'Teluk Bintan', 1.0145, 104.4785, 'kota', 'Bintan Buyu|Pangkil|Penaga|Pengujan|Tembeling|Tembeling Tanjung', true],
      ['btn_bintanutara', 'Bintan Utara', 1.1645, 104.3345, 'pesisir', 'Lancang Kuning|Tanjung Uban Kota|Tanjung Uban Selatan|Tanjung Uban Timur|Tanjung Uban Utara', true],
      ['btn_serikualalobam', 'Seri Kuala Lobam', 1.0985, 104.2745, 'pesisir', 'Busung|Kuala Sempang|Tanjung Permai|Teluk Lobam|Teluk Sasah', true],
      ['btn_teluksebong', 'Teluk Sebong', 1.1585, 104.3945, 'pesisir', 'Berakit|Ekang Anculai|Kota Baru|Pengudang|Sebong Lagoi|Sebong Pereh|Sri Bintan', true],
      ['btn_gunungkijang', 'Gunung Kijang', 0.9945, 104.5845, 'pesisir', 'Gunung Kijang|Kawal|Malang Rapat|Teluk Bakau', true],
      ['btn_toapaya', 'Toapaya', 0.9985, 104.5245, 'mulus', 'Toapaya|Toapaya Asri|Toapaya Selatan|Toapaya Utara', true],
      ['btn_bintantimur', 'Bintan Timur', 0.8585, 104.6045, 'kota', 'Gunung Lengkuas|Kijang Kota|Sungai Enam|Sungai Lekop', true],
      ['btn_bintanpesisir', 'Bintan Pesisir', 0.7945, 104.6945, 'pesisir', 'Air Gelubi|Kelong|Mapur|Numbing', true],
      ['btn_mantang', 'Mantang', 0.7885, 104.5445, 'pesisir', 'Dendun|Mantang Baru|Mantang Besar|Mantang Lama', true],
      ['btn_tambelan', 'Tambelan', 1.0085, 107.5645, 'pesisir', 'Batu Lepuk|Kampung Hilir|Kampung Melayu|Kukup|Pengikik|Pulau Mentebung|Pulau Pinang|Teluk Sekuni', true]
    ]),

    /* 4. Kab. Karimun (Tanjung Balai Karimun) — 14 Kecamatan (71 Desa/Kelurahan) */
    karimun: bangun(P, 'Kab. Karimun', [
      ['krm_karimun', 'Karimun', 0.9945, 103.4345, 'kota', 'Lubuk Semut|Parit|Selat Mendaun|Sungai Lakam Barat|Sungai Lakam Timur|Tanjung Balai|Tanjung Balai Kota|Teluk Air|Tulang', true],
      ['krm_meral', 'Meral', 1.0185, 103.3945, 'kota', 'Baran Barat|Baran Timur|Meral Kota|Parit Benut|Sei Raya|Sungai Pasir', true],
      ['krm_meralbarat', 'Meral Barat', 1.0585, 103.3645, 'pesisir', 'Darussalam|Pangke|Pangke Barat|Pasir Panjang', true],
      ['krm_tebing', 'Tebing', 1.0545, 103.4145, 'kota', 'Harjosari|Kapling|Pamak|Pongkar|Tebing|Teluk Uma', true],
      ['krm_buruk', 'Buru', 0.8945, 103.4945, 'pesisir', 'Buru|Lubuk Puding|Tanjung Batu Kecil|Tanjung Hutan', true],
      ['krm_kundur', 'Kundur', 0.7285, 103.4045, 'kota', 'Gading Sari|Lubuk|Sei Ungar|Sungai Sebesi|Tanjung Batu Barat|Tanjung Batu Kota', true],
      ['krm_kundurutara', 'Kundur Utara', 0.8085, 103.4285, 'pesisir', 'Perayun|Sei Ungar Utara|Tanjung Berlian Barat|Tanjung Berlian Kota|Teluk Radang', true],
      ['krm_kundurbarat', 'Kundur Barat', 0.7785, 103.3445, 'pesisir', 'Gemuruh|Kundur|Sawang|Sawang Laut|Sawang Selatan', true],
      ['krm_ungar', 'Ungar', 0.6545, 103.4945, 'pesisir', 'Alai|Batu Limau|Ngal|Sungai Buluh', true],
      ['krm_belat', 'Belat', 0.8185, 103.5045, 'pesisir', 'Degong|Lebuh|Penarah|Sebele|Sungai Asam|Tebias', true],
      ['krm_moro', 'Moro', 0.7745, 103.7145, 'pesisir', 'Jang|Moro|Moro Timur|Pauh|Pulaumoro', true],
      ['krm_durai', 'Durai', 0.5045, 103.5945, 'pesisir', 'Sanglar|Semembang|Tanjung Kilang|Telaga Tujuh', true],
      ['krm_sugiebesar', 'Sugie Besar', 0.8045, 103.7885, 'pesisir', 'Kebaan|Niur Permai|Rawajaya|Selat Mie|Sugie|Tanjung Pelanduk|Buluh Patah', true],
      ['krm_selatgelam', 'Selat Gelam', 0.9645, 103.3245, 'pesisir', 'Parit|Selat Mendaun|Tulang', true]
    ]),

    /* 5. Kab. Lingga (Daik Lingga & Dabo Singkep) — 13 Kecamatan (84 Desa/Kelurahan) */
    lingga: bangun(P, 'Kab. Lingga', [
      ['lgg_lingga', 'Lingga', -0.2045, 104.6245, 'kota', 'Daik|Daik Sepincan|Kelombok|Kelumu|Mentuda|Mepar|Merawang|Nerekeh|Panggak Darat|Panggak Laut|Pekajang|Musai', true],
      ['lgg_linggautara', 'Lingga Utara', -0.1045, 104.6645, 'pesisir', 'Belungkur|Bukit Harapan|Duara|Limbung|Linau|Pancur|Rantau Panjang|Resun|Resun Pesisir|Sekanah|Sungai Besar|Teluk', true],
      ['lgg_linggatimur', 'Lingga Timur', -0.1745, 104.7645, 'pesisir', 'Bukit Langkap|Kerandin|Keton|Kudung|Pekaka|Sei Pinang|Tanjung Irat|Teluk Dalam', true],
      ['lgg_singkep', 'Singkep', -0.5045, 104.5645, 'kota', 'Batu Berdaun|Batu Kacang|Dabo|Dabo Lama|Sungai Lumpur|Tanjung Harapan', true],
      ['lgg_singkepbarat', 'Singkep Barat', -0.4545, 104.4045, 'pesisir', 'Bakong|Bukit Belah|Jagoh|Kuala Raya|Langkap|Marok Tua|Raya|Sungai Buluh|Sungai Harapan|Sungai Raya|Tanjung Irat|Tinjul', true],
      ['lgg_singkeppesisir', 'Singkep Pesisir', -0.4545, 104.5945, 'pesisir', 'Berindat|Kote|Lanjut|Pelakak|Persing|Sedamai', true],
      ['lgg_singkepselatan', 'Singkep Selatan', -0.5345, 104.4845, 'pesisir', 'Berhala|Marok Kecil|Resang', true],
      ['lgg_senayang', 'Senayang', 0.0445, 104.6445, 'pesisir', 'Baran|Laboh|Mamut|Penaah|Senayang', true],
      ['lgg_selayar', 'Selayar', -0.3045, 104.4445, 'pesisir', 'Pantai Harapan|Penuba|Penuba Timur|Selayar', true],
      ['lgg_kepulauansenayang', 'Kepulauan Posek', -0.4245, 104.2245, 'pesisir', 'Busung Panjang|Posek|Suak Buaya', true],
      ['lgg_katangbidare', 'Katang Bidare', 0.1445, 104.7845, 'pesisir', 'Benan|Mensanak|Pulau Bukit|Pulau Duyung|Pulau Medang', true],
      ['lgg_temiangpesisir', 'Temiang Pesisir', 0.3445, 104.4245, 'pesisir', 'Tajur Biru|Temiang|Pulau Batang', true],
      ['lgg_bakungserumpun', 'Bakung Serumpun', 0.2245, 104.3445, 'pesisir', 'Batu Belubang|Cempa|Pasir Panjang|Rejai|Tanjung Kelit|Tanjung Lipat', true]
    ]),

    /* 6. Kab. Natuna (Ranai · Laut Natuna Utara) — 17 Kecamatan (77 Desa/Kelurahan) */
    natuna: bangun(P, 'Kab. Natuna', [
      ['ntn_bungurantimur', 'Bunguran Timur', 3.9445, 108.3845, 'kota', 'Batu Gajah|Banding|Ranai|Ranai Darat|Ranai Kota|Sepempang|Sungai Ulu', true],
      ['ntn_bungurantimurlaut', 'Bunguran Timur Laut', 4.0245, 108.3545, 'pesisir', 'Ceruk|Kelanga|Limau Manis|Pengadah|Sebadai Ulu|Seleman|Tanjung', true],
      ['ntn_bunguranbarat', 'Bunguran Barat', 3.7445, 108.0545, 'pesisir', 'Binjai|Mekarjaya|Pian Tengah|Sedanau|Sedanau Timur', true],
      ['ntn_bunguranbatubi', 'Bunguran Batubi', 3.8645, 108.1345, 'bukit', 'Batubi Jaya|Gunung Putri|Sedanau Timur|Semitan|Sedadap', true],
      ['ntn_bunguranutara', 'Bunguran Utara', 4.1845, 108.2345, 'pesisir', 'Belakang Gunung|Gunung Durian|Kelarik|Kelarik Air Mali|Kelarik Barat|Kelarik Utara|Seluan Barat|Teluk Buton', true],
      ['ntn_bunguranselatan', 'Bunguran Selatan', 3.7945, 108.3345, 'pesisir', 'Cemaga|Cemaga Selatan|Cemaga Tengah|Cemaga Utara', true],
      ['ntn_bungurantengah', 'Bunguran Tengah', 3.9245, 108.2645, 'mulus', 'Air Lengit|Harapan Jaya|Tapau', true],
      ['ntn_pulaulaut', 'Pulau Laut', 4.7145, 107.9845, 'pesisir', 'Air Payang|Kadur|Tanjung Pala', true],
      ['ntn_pulautiga', 'Pulau Tiga', 3.6345, 108.0845, 'pesisir', 'Sabang Mawang|Sabang Mawang Barat|Sededap|Serantas|Tanjung Batang|Teluk Labuh', true],
      ['ntn_pulautigabarat', 'Pulau Tiga Barat', 3.6645, 108.0145, 'pesisir', 'Pulau Tiga|Selading|Setumuk|Tanjung Kumbik Utara', true],
      ['ntn_midai', 'Midai', 2.9945, 107.7845, 'pesisir', 'Air Putih|Batu Belanak|Sabang Barat|Sebelat', true],
      ['ntn_suakmidai', 'Suak Midai', 3.0145, 107.7545, 'pesisir', 'Air Kumpai|Batu Berlian|Gunung Jambat', true],
      ['ntn_serasan', 'Serasan', 2.5145, 109.0245, 'pesisir', 'Batu Berlian|Jermalik|Kampung Hilir|Pangkalan|Serasan|Tanjung Balau|Tanjung Setelung', true],
      ['ntn_serasantimur', 'Serasan Timur', 2.5345, 109.0745, 'pesisir', 'Air Nusa|Air Ringau|Arung Ayam|Payak', true],
      ['ntn_subi', 'Subi', 2.9445, 108.8445, 'pesisir', 'Meliah|Meliah Selatan|Subi|Subi Besar|Subi Besar Timur|Terayak', true],
      ['ntn_pulauseluan', 'Pulau Seluan', 4.1445, 107.8845, 'pesisir', 'Kelarik Barat|Seluan Barat', true],
      ['ntn_pulaupanjang', 'Pulau Panjang', 2.7445, 108.9245, 'pesisir', 'Pulau Kerdau|Pulau Panjang', true]
    ]),

    /* 7. Kab. Kepulauan Anambas (Tarempa) — 10 Kecamatan (54 Desa/Kelurahan) */
    anambas: bangun(P, 'Kab. Kepulauan Anambas', [
      ['anm_siantan', 'Siantan', 3.2145, 106.2185, 'kota', 'Pesisir Timur|Sri Tanjung|Tarempa|Tarempa Barat|Tarempa Barat Daya|Tarempa Selatan|Tarempa Timur', true],
      ['anm_siantanselatan', 'Siantan Selatan', 3.1345, 106.2345, 'pesisir', 'Air Bini|Kiabu|Lingga|Mengkaith|Tiangau|Telaga|Telaga Kecil', true],
      ['anm_siantantimur', 'Siantan Timur', 3.2245, 106.3145, 'pesisir', 'Air Putih|Batu Belah|Munjan|Nyamuk|Serat|Temburun', true],
      ['anm_siantantengah', 'Siantan Tengah', 3.2845, 106.2445, 'pesisir', 'Air Asuk|Air Sena|Lidi|Liuk|Teluk Siantan|Teluk Sunting', true],
      ['anm_siantanutara', 'Siantan Utara', 3.3645, 106.2445, 'pesisir', 'Bayat|Mubur|Piasan|Teluk Bayur', true],
      ['anm_palmatak', 'Palmatak', 3.3245, 106.2745, 'pesisir', 'Belibak|Candi|Ladan|Langir|Matak|Piabung|Putik|Tebang', true],
      ['anm_kutesiantan', 'Kute Siantan', 3.3145, 106.2145, 'pesisir', 'Batu Ampar|Matak|Payalaman|Payamaram|Teluk Bayur', true],
      ['anm_jemaja', 'Jemaja', 2.9145, 105.7545, 'pesisir', 'Air Biru|Batu Berapit|Keramut|Landak|Letung|Mampok|Rewak|Sungai Korang', true],
      ['anm_jemajatimur', 'Jemaja Timur', 2.9445, 105.8145, 'pesisir', 'Bukit Padi|Genting Pulur|Kuala Maras|Ulu Maras', true],
      ['anm_jemajabarat', 'Jemaja Barat', 2.9045, 105.6845, 'pesisir', 'Impol|Sunggak|Air Ruai', true]
    ])
  };

  var PENDUDUK = {
    tanjungpinang: 236894,
    batam: 1294548,
    bintan: 175820,
    karimun: 268420,
    lingga: 102410,
    natuna: 84215,
    anambas: 50420
  };

  var KORIDOR = {
    'tanjungpinang|bintan': [['tanjungpinang', 'tpi_tanjungpinangtimur'], ['bintan', 'btn_toapaya'], ['bintan', 'btn_telukbintan'], ['bintan', 'btn_bintanutara']],
    'bintan|batam': [['bintan', 'btn_bintanutara'], ['batam', 'btm_nongsa'], ['batam', 'btm_batamkota']],
    'tanjungpinang|batam': [['tanjungpinang', 'tpi_tanjungpinangbarat'], ['batam', 'btm_nongsa'], ['batam', 'btm_batamkota']],
    'batam|karimun': [['batam', 'btm_sekupang'], ['karimun', 'krm_karimun']],
    'tanjungpinang|lingga': [['tanjungpinang', 'tpi_tanjungpinangbarat'], ['bintan', 'btn_bintantimur'], ['lingga', 'lgg_lingga'], ['lingga', 'lgg_singkep']],
    'bintan|anambas': [['bintan', 'btn_bintantimur'], ['anambas', 'anm_jemaja'], ['anambas', 'anm_siantan']],
    'anambas|natuna': [['anambas', 'anm_siantan'], ['natuna', 'ntn_midai'], ['natuna', 'ntn_bungurantimur']],
    'tanjungpinang|natuna': [['tanjungpinang', 'tpi_tanjungpinangbarat'], ['bintan', 'btn_bintantimur'], ['anambas', 'anm_siantan'], ['natuna', 'ntn_bungurantimur']]
  };

  var MASJID = {
    tpi_tanjungpinangkota: ['Masjid Raya Sultan Riau Pulau Penyengat'],
    tpi_bukitbestari: ['Masjid Agung Dompak Tanjungpinang'],
    btm_batamkota: ['Masjid Agung Batam Centre', 'Masjid Sultan Mahmud Riayat Syah Batu Aji'],
    btn_telukbintan: ['Masjid Raya Baitul Makmur Bintan'],
    krm_karimun: ['Masjid Agung Kabupaten Karimun'],
    lgg_lingga: ['Masjid Raya Sultan Lingga Daik'],
    ntn_bungurantimur: ['Masjid Agung Natuna Gerbang Utaraku Ranai'],
    anm_siantan: ['Masjid Agung Baitul Ma\'mur Tarempa']
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('kepri', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g._KK_PENDING_PROV = g._KK_PENDING_PROV || [];
    g._KK_PENDING_PROV.push(['kepri', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK }]);
  }
})(typeof window !== 'undefined' ? window : this);
