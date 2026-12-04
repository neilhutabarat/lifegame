/* riau.js — Data wilayah LENGKAP Provinsi Riau (12 Kab/Kota: 2 Kota, 10 Kabupaten · 172 Kecamatan · seluruh Desa/Kelurahan asli + GPS + medan + koridor + masjid ikonik). */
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
  var P = 'Riau';

  var DATA = {
    /* 1. Kota Pekanbaru (Ibu Kota Provinsi Riau) — 15 Kecamatan (83 Kelurahan) */
    pekanbaru: bangun(P, 'Kota Pekanbaru', [
      ['pku_sukajadi', 'Sukajadi', 0.5145, 101.4345, 'kota', 'Harjosari|Jadirejo|Kampung Melayu|Kampung Tengah|Kedung Sari|Pulau Karam|Sukajadi'],
      ['pku_pekanbarukota', 'Pekanbaru Kota', 0.5265, 101.4485, 'kota', 'Kota Baru|Kota Tinggi|Simpang Empat|Sukaramai|Sumahilang|Tanah Datar'],
      ['pku_sail', 'Sail', 0.5165, 101.4625, 'kota', 'Cinta Raja|Suka Maju|Suka Mulia'],
      ['pku_limapuluh', 'Lima Puluh', 0.5325, 101.4645, 'kota', 'Pesisir|Rintis|Sekip|Tanjung Rhu'],
      ['pku_senapelan', 'Senapelan', 0.5345, 101.4385, 'kota', 'Kampung Bandar|Kampung Baru|Kampung Dalam|Padang Bulan|Padang Terubuk|Sago'],
      ['pku_payungsekaki', 'Payung Sekaki', 0.5125, 101.4045, 'kota', 'Air Hitam|Bandar Raya|Labuh Baru Barat|Labuh Baru Timur|Sungai Sibam|Tampan|Tirta Siak'],
      ['pku_bukitraya', 'Bukit Raya', 0.4645, 101.4645, 'kota', 'Air Dingin|Simpang Tiga|Tangkerang Labuai|Tangkerang Selatan|Tangkerang Utara'],
      ['pku_marpoyandamai', 'Marpoyan Damai', 0.4845, 101.4345, 'kota', 'Maharatu|Perhentian Marpoyan|Sidomulyo Timur|Tangkerang Barat|Tangkerang Tengah|Wonorejo'],
      ['pku_tenayanraya', 'Tenayan Raya', 0.5125, 101.5145, 'kota', 'Bambu Kuning|Bencah Lesung|Industri Tenayan|Melebung|Rejosari|Sialang Sakti|Tuah Negeri'],
      ['pku_kulim', 'Kulim', 0.4825, 101.5045, 'mulus', 'Kulim|Mentangor|Pebatuan|Pematang Kapau|Sialang Rampai'],
      ['pku_binawidya', 'Binawidya', 0.4745, 101.3845, 'kota', 'Binawidya|Delima|Simpang Baru|Sungai Sibam|Tobek Godang'],
      ['pku_tuahmadani', 'Tuahmadani', 0.4585, 101.3945, 'kota', 'Air Putih|Sialang Munggu|Sidomulyo Barat|Tuah Karya|Tuah Madani'],
      ['pku_rumbai', 'Rumbai', 0.5785, 101.4245, 'kota', 'Lembah Damai|Meranti Pandak|Palas|Sri Meranti|Umban Sari'],
      ['pku_rumbaibarat', 'Rumbai Barat', 0.6145, 101.3745, 'mulus', 'Agrowisata|Maharani|Muara Fajar Barat|Muara Fajar Timur|Rantau Panjang|Rumbai Bukit'],
      ['pku_rumbaitimur', 'Rumbai Timur', 0.5785, 101.4745, 'mulus', 'Lembah Sari|Limbungan|Limbungan Baru|Sungai Ambang|Sungai Ukai|Tebing Tinggi Okura']
    ]),

    /* 2. Kota Dumai — 7 Kecamatan (36 Kelurahan) */
    dumai: bangun(P, 'Kota Dumai', [
      ['dmi_dumaitimur', 'Dumai Timur', 1.6645, 101.4545, 'kota', 'Bukit Batrem|Buluh Kasap|Jaya Mukti|Tanjung Palas|Teluk Binjai'],
      ['dmi_dumaibarat', 'Dumai Barat', 1.6785, 101.4045, 'kota', 'Bagan Keladi|Pangkalan Sesai|Purnama|Simpang Tetap Darul Ichsan'],
      ['dmi_dumaikota', 'Dumai Kota', 1.6745, 101.4425, 'kota', 'Bintan|Dumai Kota|Laksamana|Rimba Sekampung|Sukajadi'],
      ['dmi_dumaiselatan', 'Dumai Selatan', 1.6485, 101.4345, 'kota', 'Bukit Datuk|Bukit Timah|Bumi Ayu|Mekar Sari|Ratu Sima'],
      ['dmi_bukitkapur', 'Bukit Kapur', 1.5485, 101.3785, 'mulus', 'Bagan Besar|Bagan Besar Timur|Bukit Kayu Kapur|Bukit Nenas|Gurun Panjang|Kampung Baru|Kayu Kapur'],
      ['dmi_medangkampai', 'Medang Kampai', 1.6245, 101.5645, 'pesisir', 'Guntung|Mundam|Pelintung|Teluk Makmur'],
      ['dmi_sungaisembilan', 'Sungai Sembilan', 1.7885, 101.2845, 'pesisir', 'Bangka|Basilam Baru|Batu Teritip|Lubuk Gaung|Tanjung Penyembal']
    ]),

    /* 3. Kab. Kampar (Bangkinang) — 21 Kecamatan (250 Desa/Kelurahan) */
    kampar: bangun(P, 'Kab. Kampar', [
      ['kmp_bangkinangkota', 'Bangkinang Kota', 0.3385, 101.0245, 'kota', 'Bangkinang|Kumantan|Langgini|Ridan Permai'],
      ['kmp_bangkinang', 'Bangkinang', 0.3685, 101.0445, 'mulus', 'Binuang|Bukit Payung|Bukit Sembilan|Laboy Jaya|Muara Uwai|Pasir Sialang|Pulau|Pulau Lawas|Suka Mulya'],
      ['kmp_kampa', 'Kampa', 0.3645, 101.1485, 'mulus', 'Deli Makmur|Indra Puri|Kampar|Koto Perambahan|Pulau Birandang|Pulau Rambai|Sawah Baru|Sungai Putih|Sungai Tarap|Tanjung Bungo'],
      ['kmp_kamparutara', 'Kampar Utara', 0.3885, 101.1245, 'mulus', 'Kampung Panjang|Kayu Aro|Muara Jalai|Naga Beralih|Sawah|Sendayan|Sungai Jalau|Sungai Tonang'],
      ['kmp_rumbiojaya', 'Rumbio Jaya', 0.3785, 101.1845, 'mulus', 'Alam Panjang|Batang Batindih|Bukit Kratai|Pulau Payung|Simpang Petai|Tambusai|Teratak'],
      ['kmp_tambang', 'Tambang', 0.3885, 101.2985, 'mulus', 'Aur Sati|Balam Jaya|Gobah|Kemang Indah|Kualu|Kuala Nenas|Kuapan|Padang Luas|Palung Raya|Parit Baru|Pulau Permai|Rimbo Panjang|Sungai Pinang|Tambang|Tarai Bangun|Teluk Kenidai|Teriang'],
      ['kmp_siakhulu', 'Siak Hulu', 0.3985, 101.4745, 'kota', 'Buluh Cina|Buluh Nipis|Desa Baru|Kepau Jaya|Kubang Jaya|Lubuk Siam|Pangkalan Baru|Pangkalan Serik|Pandau Jaya|Tanah Merah|Tanjung Balam|Teratak Buluh'],
      ['kmp_perhentianraja', 'Perhentian Raja', 0.2585, 101.4145, 'mulus', 'Hang Tuah|Kampung Pinang|Lubuk Sakat|Pantai Raja|Sialang Kubang'],
      ['kmp_kamparkiri', 'Kampar Kiri', 0.0185, 101.2045, 'mulus', 'Domo|IV Koto Setingkai|Kuntu|Kuntu Darussalam|Lipat Kain|Lipat Kain Selatan|Lipat Kain Utara|Muara Selaya|Padang Sawah|Sungai Geringging|Sungai Harapan|Sungai Liti|Sungai Paku|Sungai Raja|Sungai Rambai|Sungai Sarik|Tanjung Harapan|Tanjung Mas|Teluk Paman|Teluk Paman Timur'],
      ['kmp_kamparkirihilir', 'Kampar Kiri Hilir', 0.1485, 101.4545, 'mulus', 'Bangun Sari|Gading Permai|Mentulik|Rantau Kasih|Sungai Bunga|Sungai Pagar|Sungai Petai|Sungai Simpang Dua'],
      ['kmp_kamparkiritengah', 'Kampar Kiri Tengah', 0.1145, 101.3545, 'mulus', 'Bina Baru|Bukit Sakai|Hidup Baru|Karya Bakti|Koto Damai|Lubuk Sakai|Mayang Pongkai|Mekar Jaya|Penghidupan|Simalinyang|Utama Karya'],
      ['kmp_kamparkirihulu', 'Kampar Kiri Hulu', -0.1485, 101.0745, 'bukit', 'Aur Kuning|Batu Sanggan|Batu Sasak|Bukit Betung|Derawan|Gajah Bertalut|Gema|Kebun Tinggi|Kota Lama|Lubuk Bigau|Muara Bio|Pangkalan Kapas|Pangkalan Serai|Subayang Jaya|Sungai Santi|Tanjung Belit|Tanjung Belit Selatan|Tanjung Beringin|Tanjung Karang|Tanjung Permai|Terusan|Tanjung Mas|Dua Sepakat|Rantau Setingkai'],
      ['kmp_gunungsahilan', 'Gunung Sahilan', 0.0685, 101.2785, 'mulus', 'Gunung Mulya|Gunung Sahilan|Gunung Sari|Kebun Durian|Makmur Sejahtera|Sahilan Darussalam|Subarak|Suka Makmur|Sungai Lipai'],
      ['kmp_kuok', 'Kuok', 0.3485, 100.9445, 'mulus', 'Batu Langka Kecil|Bukit Melintang|Empat Balai|Kuok|Lereng|Merangin|Pulau Jambu|Pulau Terap|Silam'],
      ['kmp_salo', 'Salo', 0.3045, 101.0085, 'mulus', 'Ganting|Ganting Damai|Salo|Salo Timur|Siabu|Sipungguk'],
      ['kmp_xiiikotokampar', 'XIII Koto Kampar', 0.2985, 100.7845, 'bukit', 'Balung|Batu Bersurat|Binamang|Gunung Bungsu|Koto Mesjid|Koto Tuo|Koto Tuo Barat|Lubuk Agung|Muara Takus|Pongkai Istiqomah|Pulau Gadang|Ranah Sungkai|Tanjung Alai'],
      ['kmp_kotokamparhulu', 'Koto Kampar Hulu', 0.2145, 100.6745, 'bukit', 'Bandur Picak|Gunung Malelo|Pongkai|Sibiruang|Tabing|Tanjung'],
      ['kmp_tapung', 'Tapung', 0.5845, 101.1485, 'mulus', 'Air Terbit|Batu Gajah|Bencah Kelubi|Gading Sari|Indra Sakti|Indrapuri|Karya Indah|Kijang Rejo|Kinantan|Muara Mahat Baru|Mukti Sari|Pagaruyung|Pancasila|Pantai Cermin|Pelambaian|Petapahan|Petapahan Jaya|Sari Galuh|Sibayak|Suka Maju|Sumber Makmur|Sungai Agung|Sungai Lambu Makmur|Sungai Putih|Tanjung Sawit|Tri Manunggal'],
      ['kmp_tapunghulu', 'Tapung Hulu', 0.6545, 100.8485, 'bukit', 'Bukit Kemuning|Danau Lancang|Intan Jaya|Kasikan|Kuala Merbau|Kusau Makmur|Muara Intan|Rimba Beringin|Rimba Jaya|Rimba Makmur|Senama Nenek|Suka Ramai|Sumber Sari|Talang Danto'],
      ['kmp_tapunghilir', 'Tapung Hilir', 0.7285, 101.1645, 'mulus', 'Beringin Lestari|Cinta Damai|Gerbang Sari|Kijang Jaya|Kijang Makmur|Kota Bangun|Kota Baru|Kota Garo|Mekar Jaya|Pantai Cermin|Sekijang|Suka Maju|Tanah Tinggi|Tandan Sari|Tapung Lestari|Tapung Makmur|Tebing Lestari'],
      ['kmp_kampartimur', 'Kampar Timur', 0.3645, 101.2045, 'mulus', 'Koto Perambahan|Pulau Birandang|Pulau Rambai|Sungai Putih|Kampar|Deli Makmur']
    ]),

    /* 4. Kab. Siak (Siak Sri Indrapura) — 14 Kecamatan (131 Desa/Kelurahan) */
    siak: bangun(P, 'Kab. Siak', [
      ['sik_siak', 'Siak', 0.8025, 102.0445, 'kota', 'Buantan Besar|Kampung Dalam|Kampung Rempak|Langkai|Merempan Hulu|Rawang Air Putih|Suak Lanjut|Tumang'],
      ['sik_tualang', 'Tualang', 0.6645, 101.5885, 'kota', 'Bunut|Maredan|Maredan Barat|Perawang|Perawang Barat|Pinang Sebatang|Pinang Sebatang Barat|Pinang Sebatang Timur|Tualang'],
      ['sik_minas', 'Minas', 0.7445, 101.4485, 'mulus', 'Mandi Angin|Minas Barat|Minas Jaya|Minas Timur|Rantau Bertuah'],
      ['sik_kandis', 'Kandis', 0.9485, 101.2645, 'mulus', 'Bekalar|Belutu|Jambai Makmur|Kandis|Kandis Kota|Libo Jaya|Pencing Bekulo|Sam-Sam|Simpang Belutu|Sungai Gondang|Telaga Sam-Sam'],
      ['sik_sungaiapit', 'Sungai Apit', 1.1585, 102.2385, 'pesisir', 'Bunsur|Harapan|Kayu Ara Permai|Lalang|Mengkapan|Parit I-II|Penyengat|Rawa Mekar Jaya|Sungai Apit|Sungai Kayu Ara|Sungai Rawa|Tanjung Kuras|Teluk Batil|Teluk Lanus|Teluk Mesjid'],
      ['sik_dayun', 'Dayun', 0.6845, 101.9645, 'mulus', 'Banjar Seminai|Berumbung Baru|Buana Makmur|Dayun|Lubuk Tilan|Merangkai|Pangkalan Makmur|Sawit Permai|Sialang Sakti|Suka Mulya|Teluk Merbau'],
      ['sik_kerincikanan', 'Kerinci Kanan', 0.5685, 101.7685, 'mulus', 'Buana Bakti|Buatan Baru|Bukit Agung|Bukit Harapan|Delima Jaya|Gabung Makmur|Jati Mulya|Kerinci Kanan|Kerinci Kiri|Kumbara Utama|Seminai|Simpang Perak Jaya'],
      ['sik_lubukdalam', 'Lubuk Dalam', 0.6085, 101.8485, 'mulus', 'Empang Baru|Lubuk Dalam|Rawang Kao|Rawang Kao Barat|Sialang Baru|Sialang Palas|Sri Gading'],
      ['sik_kotogasib', 'Koto Gasib', 0.6945, 101.7985, 'mulus', 'Buatan I|Buatan II|Empang Pandan|Keranji Guguh|Kuala Gasib|Pangkalan Pisang|Rantau Panjang|Sengkemang|Sri Gemilang|Tasik Seminai|Teluk Rimba'],
      ['sik_mempura', 'Mempura', 0.7685, 102.0445, 'mulus', 'Benteng Hilir|Benteng Hulu|Kampung Tengah|Kota Ringin|Merempan Hilir|Paluh|Sungai Mempura|Teluk Merempan'],
      ['sik_sungaimandau', 'Sungai Mandau', 0.9645, 101.5845, 'mulus', 'Bencah Umbai|Lubuk Jering|Lubuk Umbut|Muara Bungkal|Muara Kelantan|Olak|Sungai Selodang|Tasik Betung|Teluk Lancang'],
      ['sik_bungaraya', 'Bunga Raya', 0.9045, 102.0785, 'mulus', 'Buantan Lestari|Bunga Raya|Dayang Suri|Jati Baru|Jaya Pura|Kemuning Muda|Langsat Permai|Suak Merambai|Temusai|Tuah Indrapura'],
      ['sik_sabakauh', 'Sabak Auh', 1.1145, 102.1645, 'pesisir', 'Bandar Pedada|Bandar Sungai|Belading|Laksamana|Rempak|Sabak Permai|Selat Guntung|Sungai Tengah'],
      ['sik_pusako', 'Pusako', 0.9385, 102.2145, 'pesisir', 'Benayah|Dosan|Dusun Pusaka|Pebadaran|Perincit|Sungai Berbari|Sungai Limau']
    ]),

    /* 5. Kab. Pelalawan (Pangkalan Kerinci) — 12 Kecamatan (118 Desa/Kelurahan) */
    pelalawan: bangun(P, 'Kab. Pelalawan', [
      ['pll_pangkalankerinci', 'Pangkalan Kerinci', 0.4085, 101.8545, 'kota', 'Kuala Terusan|Makmur|Mekar Jaya|Pangkalan Kerinci Barat|Pangkalan Kerinci Kota|Pangkalan Kerinci Timur|Rantau Baru'],
      ['pll_langgam', 'Langgam', 0.2585, 101.7085, 'mulus', 'Langgam|Langkan|Padang Luas|Pangkalan Gondai|Penarikan|Segati|Sotol|Tambak'],
      ['pll_pangkalankuras', 'Pangkalan Kuras', 0.0885, 102.0445, 'kota', 'Batang Kulim|Beringin Indah|Betung|Dundangan|Harapan Jaya|Kemang|Kesuma|Meranti|Palas|Sialang Indah|Sorek Dua|Sorek Satu|Surya Indah|Talau|Tanjung Beringin|Terantang Manuk'],
      ['pll_pangkalanlesung', 'Pangkalan Lesung', -0.0245, 102.1385, 'mulus', 'Dusun Tua|Genduang|Mayang Sari|Mulya Subur|Pangkalan Lesung|Pesaguan|Rawang Sari|Sari Makmur|Sari Mulya|Tanjung Kuyo'],
      ['pll_ukui', 'Ukui', -0.1585, 102.1985, 'mulus', 'Air Emas|Air Hitam|Bagian Limau|Bukit Gajah|Bukit Jaya|Kampung Baru|Lubuk Kembang Bunga|Lubuk Kembang Sari|Silikuan Hulu|Tri Mulya Jaya|Ukui Dua|Ukui Satu'],
      ['pll_bunut', 'Bunut', 0.2885, 102.1645, 'mulus', 'Bagian Laguh|Balam Merah|Keriung|Lubuk Mandian Gajah|Lubuk Mas|Merbau|Pangkalan Bunut|Petani|Sialang Kayu Batu|Sungai Buluh'],
      ['pll_bandarpetalangan', 'Bandar Petalangan', 0.1685, 102.0945, 'mulus', 'Air Terjun|Angkasa|Kuala Semundam|Lubuk Keranji Timur|Lubuk Raja|Lubuk Terap|Pompa Air|Rawang Empat|Sialang Bungkuk|Sialang Godang|Tambun'],
      ['pll_bandarseikijang', 'Bandar Sei Kijang', 0.3685, 101.6685, 'mulus', 'Kiab Jaya|Lubuk Ogong|Muda Setia|Sekijang|Simpang Beringin'],
      ['pll_pelalawan', 'Pelalawan', 0.4485, 102.0445, 'mulus', 'Batang Nilo Kecil|Delik|Kuala Tolam|Lalangkabung|Pelalawan|Ransang|Sering|Sungai Ara|Telayap'],
      ['pll_kualakampar', 'Kuala Kampar', 0.4745, 103.0945, 'pesisir', 'Serapung|Sokoi|Sungai Emas|Sungai Solok|Sungai Upih|Tanjung Sum|Teluk|Teluk Bakau|Teluk Beringin|Teluk Dalam', true],
      ['pll_kerumutan', 'Kerumutan', 0.0445, 102.4185, 'mulus', 'Banjar Panjang|Beringin Makmur|Bukit Lembah Subur|Kerumutan|Kopau|Lipai Bulan|Mak Teduh|Pangkalan Panduk|Pangkalan Tampoi|Tanjung Air Hitam'],
      ['pll_telukmeranti', 'Teluk Meranti', 0.1885, 102.5845, 'pesisir', 'Gambut Mutiara|Kuala Panduk|Labuhan Bilik|Pangkalan Terap|Petodaan|Pulau Muda|Segamai|Teluk Binjai|Teluk Meranti']
    ]),

    /* 6. Kab. Bengkalis — 11 Kecamatan (155 Desa/Kelurahan, termasuk Pulau Bengkalis & Rupat) */
    bengkalis: bangun(P, 'Kab. Bengkalis', [
      ['bks_bengkalis', 'Bengkalis', 1.4785, 102.1185, 'kota', 'Air Putih|Bengkalis Kota|Damon|Kelebuk|Kelemantan|Kelemantan Barat|Ketam Putih|Kuala Alam|Meskom|Pangkalan Batang|Pangkalan Batang Barat|Pedekik|Pematang Duku|Pematang Duku Timur|Penampi|Penebal|Prapat Tunggal|Rimba Sekampung|Sebauk|Sei Alam|Sekodi|Senderak|Simpang Ayam|Senggoro|Sungai Batang|Teluk Latak|Temeran|Tameran|Wonongsari|Kuala Alam', true],
      ['bks_bantan', 'Bantan', 1.5485, 102.2745, 'pesisir', 'Bantan Air|Bantan Sari|Bantan Tengah|Bantan Timur|Bantan Tua|Berancah|Deluk|Jangkang|Kembung Baru|Kembung Luar|Muntai|Muntai Barat|Pambang Baru|Pambang Pesisir|Pasiran|Resam Lapis|Selat Baru|Sukamaju|Teluk Lancar|Teluk Pambang|Teluk Papal|Ulu Pulau', true],
      ['bks_mandau', 'Mandau', 1.2785, 101.2145, 'kota', 'Air Jamban|Babussalam|Balik Alam|Batang Serosa|Bathin Betuah|Duri Barat|Duri Timur|Gajah Sakti|Harapan Baru|Pematang Pudu|Talang Mandi'],
      ['bks_bathinsolapan', 'Bathin Solapan', 1.3545, 101.1845, 'mulus', 'Air Kulim|Balai Makam|Bathin Sobanga|Boncah Mahang|Bulu Manis|Kesumbo Ampai|Pamesi|Pematang Obo|Petani|Sebangar|Simpang Padang|Tambusai Batang Dui|Bumbung'],
      ['bks_pinggir', 'Pinggir', 1.0785, 101.2945, 'mulus', 'Balai Pungut|Balai Raja|Muara Basung|Pangkalan Libut|Pinggir|Semunai|Sungai Meranti|Tengganau|Titian Antui'],
      ['bks_talangmuandau', 'Talang Muandau', 1.1485, 101.4745, 'mulus', 'Beringin|Koto Pait Beringin|Kuala Penaso|Melibur|Serai Wangi|Tasik Serai|Tasik Serai Barat|Tasik Serai Timur|Tasik Tebing Serai'],
      ['bks_bukitbatu', 'Bukit Batu', 1.4645, 101.9745, 'pesisir', 'Batang Duku|Buruk Bakul|Dompas|Pangkalan Jambi|Sejangat|Sungai Pakning|Sungai Selari|Sukajadi|Pakning Asal'],
      ['bks_siakkecil', 'Siak Kecil', 1.2145, 101.8745, 'mulus', 'Bandar Jaya|Koto Raja|Langkat|Liang Banir|Lubuk Gaung|Lubuk Muda|Muara Dua|Sadar Jaya|Sepotong|Sumber Jaya|Sungai Linau|Sungai Nibung|Sungai Siput|Tanjung Belit|Tanjung Damai|Tanjung Datuk'],
      ['bks_bandarlaksamana', 'Bandar Laksamana', 1.5645, 101.8045, 'pesisir', 'Api-Api|Bukit Kerikil|Parit I Api-Api|Sepahat|Tanjung Leban|Temiang|Tenggayun'],
      ['bks_rupat', 'Rupat', 1.7245, 101.6645, 'pesisir', 'Batu Panjang|Darul Aman|Dungun Baru|Hutan Panjang|Makeruh|Pancur Jaya|Pangkalan Nyirih|Pangkalan Pinang|Parit Kebumen|Pergam|Sri Tanjung|Sukarjo Mesin|Sungai Cingam|Tanjung Kapal|Teluk Lecah|Terkul', true],
      ['bks_rupatutara', 'Rupat Utara', 2.0445, 101.6245, 'pesisir', 'Hutan Ayu|Kadur|Putri Sembilan|Suka Damai|Tanjung Medang|Tanjung Punak|Teluk Rhu|Titi Akar', true]
    ]),
    /* 7. Kab. Kepulauan Meranti (Selatpanjang · Kepulauan) — 9 Kecamatan (101 Desa/Kelurahan) */
    meranti: bangun(P, 'Kab. Kepulauan Meranti', [
      ['mrt_tebingtinggi', 'Tebing Tinggi', 1.0085, 102.7085, 'kota', 'Alah Air|Alah Air Timur|Banglas|Banglas Barat|Selatpanjang Barat|Selatpanjang Kota|Selatpanjang Selatan|Selatpanjang Timur|Sesap', true],
      ['mrt_tebingtinggibarat', 'Tebing Tinggi Barat', 1.0185, 102.5685, 'pesisir', 'Alai|Alai Selatan|Batin Suir|Gogok Darussalam|Insit|Kundur|Maini Darul Aman|Mengkikip|Mekong|Tenan|Tanjung|Tanjung Darul Takzim|Tanjung Peranap|Sesap', true],
      ['mrt_tebingtinggitimur', 'Tebing Tinggi Timur', 0.9085, 102.9385, 'pesisir', 'Batin|Bintang|Kepau Baru|Lukun|Nipah Sendanu|Sendanu Darul Ihsan|Sungai Tohor|Sungai Tohor Barat|Tanjung Gadai|Tanjung Sari|Teluk Buntal', true],
      ['mrt_rangsang', 'Rangsang', 0.9645, 103.0285, 'pesisir', 'Bantar|Bugur|Citra Damai|Dwi Tunggal|Gemala Sari|Penyagun|Repan|Sungai Gayung Kiri|Tanjung Bakau|Tanjung Kedabu|Tanjung Samak|Tanjung Medang|Tebun|Teluk Samak|Topang|Wonosari', true],
      ['mrt_rangsangbarat', 'Rangsang Barat', 1.0645, 102.8385, 'pesisir', 'Anak Setatah|Bantar|Bina Maju|Bokor|Lemang|Mekar Baru|Melai|Permai|Segomeng|Sialang Pasung|Sokop|Sungai Cina|Telaga Baru', true],
      ['mrt_rangsangpesisir', 'Rangsang Pesisir', 0.8785, 103.1145, 'pesisir', 'Beting|Bungur|Kayu Ara|Kedabu Rapat|Sendaur|Sokop|Sonde|Tanjung Kedabu|Tanjung Gemuk|Telesung|Tenggayun Raya', true],
      ['mrt_merbau', 'Merbau', 1.1385, 102.4885, 'pesisir', 'Bagan Melibur|Lukit|Mayang Sari|Mekar Sari|Meranti Bunting|Pelantai|Sungai Anak Kamal|Sungai Tengah|Tanjung Kulim|Teluk Belitung', true],
      ['mrt_pulaumerbau', 'Pulau Merbau', 1.0785, 102.5845, 'pesisir', 'Baran Melintang|Batang Meranti|Centai|Kuala Merbau|Padang Kamal|Pangkalan Balai|Renak Dungun|Semukut|Tanjung Bunga|Teluk Ketapang|Tengkayun', true],
      ['mrt_tasikputripuyu', 'Tasik Putri Puyu', 1.3245, 102.3485, 'pesisir', 'Bandul|Dedap|Kudap|Mekar Delima|Mengkirau|Mengkopot|Putri Puyu|Selat Akar|Tanjung Padang|Tanjung Pisang', true]
    ]),

    /* 8. Kab. Rokan Hulu (Pasir Pengaraian) — 16 Kecamatan (145 Desa/Kelurahan) */
    rokanhulu: bangun(P, 'Kab. Rokan Hulu', [
      ['rhl_rambah', 'Rambah', 0.8685, 100.3085, 'kota', 'Babussalam|Koto Tinggi|Menaming|Pasir Baru|Pasir Maju|Pasir Pengaraian|Pematang Berangan|Rambah Tengah Barat|Rambah Tengah Hilir|Rambah Tengah Hulu|Rambah Tengah Utara|Sialang Jaya|Suka Maju|Tanjung Belit'],
      ['rhl_rambahhilir', 'Rambah Hilir', 0.9485, 100.4185, 'mulus', 'Lubuk Kerapat|Muara Musu|Pasir Jaya|Pasir Utama|Rambah|Rambah Hilir|Rambah Hilir Tengah|Rambah Hilir Timur|Rambah Muda|Sejati|Serombau Indah|Sungai Dua Indah|Sungai Sitolang'],
      ['rhl_rambahsamo', 'Rambah Samo', 0.8485, 100.3885, 'mulus', 'Karya Mulya|Langkitin|Lubuk Bilang|Lubuk Napal|Marga Mulya|Masda Makmur|Pasir Makmur|Rambah Baru|Rambah Samo|Rambah Samo Barat|Rambah Utama|Sei Kuning|Sei Salak|Teluk Aur'],
      ['rhl_bangunpurba', 'Bangun Purba', 0.9085, 100.2585, 'bukit', 'Bangun Purba|Bangun Purba Barat|Bangun Purba Timur Jaya|Pasir Agung|Pasir Intan|Rambah Jaya|Tangun'],
      ['rhl_tambusai', 'Tambusai', 1.0445, 100.2385, 'mulus', 'Batas|Lubuk Soting|Rantau Panjang|Sialang Rindang|Suka Maju|Sungai Kumango|Tali Kumain|Tambusai Barat|Tambusai Tengah|Tambusai Timur|Tingkok|Batang Kumu'],
      ['rhl_tambusaiutara', 'Tambusai Utara', 1.1945, 100.3185, 'mulus', 'Bangun Jaya|Mahato|Mahato Sakti|Mekar Jaya|Pagar Mayang|Payung Sekaki|Rantau Sakti|Simpang Harapan|Suka Damai|Tambusai Utara|Tanjung Medan'],
      ['rhl_kepanuhan', 'Kepenuhan', 1.0645, 100.5185, 'mulus', 'Kepenuhan Baru|Kepenuhan Barat|Kepenuhan Barat Mulya|Kepenuhan Barat Sei Rokan Jaya|Kepenuhan Hilir|Kepenuhan Raya|Kepenuhan Tengah|Kepenuhan Timur|Rantau Binuang Sakti|Ulak Patian'],
      ['rhl_kepenuhanhulu', 'Kepenuhan Hulu', 0.9585, 100.5285, 'mulus', 'Kepayan|Kepenuhan Hulu|Kepenuhan Jaya|Muara Jaya|Pekan Tebih'],
      ['rhl_kuntodarussalam', 'Kunto Darussalam', 0.8785, 100.7545, 'mulus', 'Bagian Tujuh|Bukit Intan Makmur|Kota Baru|Kota Intan|Kota Lama|Kota Raya|Muara Dilam|Pasir Indah|Pasir Luhur|Sungai Kuti'],
      ['rhl_pagarantapah', 'Pagaran Tapah Darussalam', 0.7845, 100.6445, 'mulus', 'Kembang Damai|Pagaran Tapah|Sangkir Indah'],
      ['rhl_bonaidarussalam', 'Bonai Darussalam', 1.1585, 100.8945, 'mulus', 'Bonai|Kasang Mungkal|Kasang Padang|Pauh|Rawa Makmur|Sontang|Teluk Sono'],
      ['rhl_ujungbatu', 'Ujung Batu', 0.7185, 100.5385, 'kota', 'Ngaso|Pematang Tebih|Suka Damai|Ujung Batu|Ujung Batu Timur'],
      ['rhl_tandun', 'Tandun', 0.6245, 100.6645, 'mulus', 'Bono Tapung|Dayo|Koto Tandun|Kumain|Puo Raya|Sei Kuning|Tandun|Tandun Barat|Tapung Jaya'],
      ['rhl_kabun', 'Kabun', 0.4945, 100.7285, 'bukit', 'Aliantan|Batu Langkah|Bencah Kesuma|Giti|Kabun|Koto Ranah'],
      ['rhl_rokanivkoto', 'Rokan IV Koto', 0.5685, 100.3885, 'bukit', 'Alahan|Cipang Kanan|Cipang Kiri Hilir|Cipang Kiri Hulu|Koto Ruang|Lubuk Bendahara|Lubuk Bendahara Timur|Lubuk Betung|Pemandang|Rokan|Rokan Koto Ruang|Rokan Timur|Sikebau Jaya|Tanjung Medan'],
      ['rhl_pendalianivkoto', 'Pendalian IV Koto', 0.5045, 100.4745, 'bukit', 'Air Panas|Bengkolan Salak|Pendalian|Suligi|Sei Kandis']
    ]),

    /* 9. Kab. Rokan Hilir (Bagansiapiapi) — 18 Kecamatan (184 Desa/Kelurahan) */
    rokanhilir: bangun(P, 'Kab. Rokan Hilir', [
      ['rhr_bangko', 'Bangko', 2.1545, 100.8145, 'kota', 'Bagan Barat|Bagan Hulu|Bagan Jawa|Bagan Jawa Pesisir|Bagan Kota|Bagan Punak|Bagan Punak Meranti|Bagan Punak Pesisir|Bagan Timur|Labuhan Tangga Baru|Labuhan Tangga Besar|Labuhan Tangga Hilir|Labuhan Tangga Kecil|Parit Aman|Serusa'],
      ['rhr_sinaboi', 'Sinaboi', 2.2545, 101.0285, 'pesisir', 'Darussalam|Raja Bejamu|Sinaboi|Sinaboi Kota|Sungai Bakau|Sungai Nyamuk'],
      ['rhr_batuhampar', 'Batu Hampar', 2.0085, 100.8645, 'pesisir', 'Bantayan|Bantayan Baru|Bantayan Hilir|Sungai Sialang|Sungai Sialang Hulu'],
      ['rhr_pekaitan', 'Pekaitan', 2.1185, 100.7145, 'pesisir', 'Karya Mulyo Sari|Kubu I|Pedamaran|Pekaitan|Rokan Baru|Rokan Baru Pesisir|Suak Air Hitam|Suak Temenggung|Sungai Besar|Teluk Bano II'],
      ['rhr_rimbamelintang', 'Rimba Melintang', 1.8845, 100.9085, 'mulus', 'Harapan Jaya|Jumrah|Karya Mukti|Lenggadai Hilir|Lenggadai Hulu|Mukti Jaya|Pematang Botam|Pematang Sikek|Rimba Melintang|Seremban Jaya|Teluk Pulau Hilir|Teluk Pulau Hulu'],
      ['rhr_tanahputih', 'Tanah Putih', 1.6245, 100.9745, 'mulus', 'Banjar XII|Cempedak Rahuk|Menggala Sakti|Menggala Sempurna|Mumugo|Putat|Rantau Bais|Sekeladi|Sekeladi Hilir|Sintong|Sintong Bakti|Sintong Makmur|Sintong Pusaka|Sedinginan|Teluk Berembun|Teluk Mega|Ujung Tanjung'],
      ['rhr_tanahputihtanjungmelawan', 'Tanah Putih Tanjung Melawan', 1.7685, 101.0285, 'mulus', 'Batu Hampar|Labuhan Papan|Melayu Besar|Melayu Tengah|Mesah|Sungai Pinang'],
      ['rhr_pujud', 'Pujud', 1.4845, 100.6485, 'mulus', 'Air Hitam|Babu Salim|Kasang Bangsawan|Pujud|Pujud Selatan|Pujud Utara|Siarang-Arang|Sukajadi|Sungai Pinang|Teluk Nayang|Perk. Siarang-Arang'],
      ['rhr_tanjungmedan', 'Tanjung Medan', 1.5485, 100.4685, 'mulus', 'Akar Belingkar|Pondok Kresek|Sei Meranti|Sei Meranti Darussalam|Sri Kayangan|Sungai Tapah|Tangga Batu|Tanjung Medan|Tanjung Medan Barat|Tanjung Medan Utara|Tanjung Sari|Perk. Tanjung Medan'],
      ['rhr_bagansinembah', 'Bagan Sinembah', 1.6945, 100.3985, 'kota', 'Bagan Batu|Bagan Batu Barat|Bagan Batu Kota|Bagan Manunggal|Bagan Sapta Permai|Baik|Bhayangkara Jaya|Gelora|Jaya Agung|Kencana|Meranti Makmur|Pelita|Suka Maju'],
      ['rhr_bagansinembahraya', 'Bagan Sinembah Raya', 1.7845, 100.4285, 'mulus', 'Ampera Jaya|Bagan Sinembah|Bagan Sinembah Barat|Bagan Sinembah Timur|Bagan Sinembah Utara|Harapan Makmur|Harapan Makmur Selatan|Makmur Jaya|Panca Mukti|Salak|Suka Maju Jaya'],
      ['rhr_balaijaya', 'Balai Jaya', 1.6445, 100.5145, 'mulus', 'Bagan Bhakti|Balam Jaya|Balam Sempurna|Balam Sempurna Kota|Balai Jaya|Balai Jaya Kota|Kencana|Lubuk Jawi|Pasir Putih|Pasir Putih Barat|Pasir Putih Utara'],
      ['rhr_simpaangakanan', 'Simpang Kanan', 1.6345, 100.3285, 'mulus', 'Bagan Nibung|Bukit Damar|Bukit Mas|Bukit Selamat|Kota Parit|Simpang Kanan'],
      ['rhr_kubu', 'Kubu', 2.0945, 100.6045, 'pesisir', 'Rantau Panjang Kanan|Sungai Kubu|Sungai Kubu Hulu|Sungai Segajah|Sungai Segajah Jaya|Sungai Segajah Makmur|Tanjung Leban|Teluk Merbau|Teluk Piyai|Teluk Piyai Pesisir'],
      ['rhr_kububabussalam', 'Kubu Babussalam', 2.0545, 100.5285, 'pesisir', 'Jojol|Pulai|Pulau Halang Belakang|Pulau Halang Hulu|Pulau Halang Muka|Rantau Panjang Kiri|Rantau Panjang Kiri Hilir|Sungai Majo|Sungai Majo Pusako|Sungai Panji-Panji|Sungai Pinang|Teluk Nilap|Teluk Nilap Jaya'],
      ['rhr_pasirlimaukapas', 'Pasir Limau Kapas', 2.3485, 100.2885, 'pesisir', 'Panipahan|Panipahan Darat|Panipahan Kota|Panipahan Laut|Pasir Limau Kapas|Pulau Jemur|Sungai Daun|Teluk Pulai'],
      ['rhr_bangkopusako', 'Bangko Pusako', 1.8445, 100.6785, 'mulus', 'Bangko Bakti|Bangko Balam|Bangko Jaya|Bangko Kanan|Bangko Kiri|Bangko Lestari|Bangko Makmur|Bangko Mas Raya|Bangko Mukti|Bangko Permata|Bangko Pusako|Bangko Sempurna|Pematang Damar|Pematang Ibul|Sungai Manasib|Teluk Bano I'],
      ['rhr_rantaukoparr', 'Rantau Kopar', 1.3845, 100.9145, 'mulus', 'Bagan Cempedak|Rantau Kopar|Sekapas|Sungai Rangau']
    ]),

    /* 10. Kab. Indragiri Hulu (Rengat) — 14 Kecamatan (194 Desa/Kelurahan) */
    inhu: bangun(P, 'Kab. Indragiri Hulu', [
      ['inh_rengat', 'Rengat', -0.3785, 102.5485, 'kota', 'Kampung Besar Kota|Kampung Besar Seberang|Kampung Dagang|Kampung Pulau|Kuantan Babu|Pasar Kota|Pasar Raya|Rantau Mapesai|Sekip Hilir|Sekip Hulu|Sungai Beringin|Sungai Guntung Hilir|Sungai Guntung Tengah|Sungai Raya|Tanah Datar'],
      ['inh_rengatbarat', 'Rengat Barat', -0.3945, 102.4185, 'mulus', 'Alang Kepayang|Air Jernih|Barangan|Bukit Petaling|Danau Baru|Danau Tiga|Kota Lama|Pematang Jaya|Pematang Reba|Pekan Heran|Redang|Rantau Bakung|Sialang Dua Dahan|Sungai Baung|Sungai Dawu|Talang Jerinjing|Tanah Makmur|Tani Makmur'],
      ['inh_kualacenaku', 'Kuala Cenaku', -0.4085, 102.6745, 'pesisir', 'Kuala Cenaku|Kuala Mulia|Pulau Gelang|Pulau Jum\'at|Rawa Asri|Rawa Sekip|Suka Jadi|Tambak|Tanjung Sari|Teluk Sungkai'],
      ['inh_batanggansal', 'Batang Gansal', -0.7185, 102.4545, 'bukit', 'Belimbing|Danau Rambai|Ringin|Seberida|Siambul|Sungai Akar|Rantau Langsat|Talang Lakat|Usul|Penyaguan'],
      ['inh_seberida', 'Seberida', -0.6085, 102.4745, 'kota', 'Bandar Padang|Beligan|Bukit Meranti|Buluh Rampai|Kelesa|Pangkalan Kasai|Payarumbai|Petala Bumi|Serasam|Sibabat|Titian Resak'],
      ['inh_batangcenaku', 'Batang Cenaku', -0.6845, 102.2245, 'bukit', 'Alim|Anak Talang|Aur Cina|Bukit Lingkar|Bukit Lipai|Cenaku Kecil|Kepayang Sari|Kerubung Jaya|Kuala Gading|Kuala Kilan|Lahai Kemuning|Pematang Manggis|Pejangki|Petaling Jaya|Puntianai|Sanglap|Sipang|Talang Bersemi|Talang Mulya|Tanjung Sari'],
      ['inh_batangperanap', 'Batang Peranap', -0.5745, 101.8445, 'bukit', 'Koto Tuo|Pematang|Pematang Benteng|Peladangan|Pesajian|Puntikayu|Selunak|Sencano Jaya|Sukamaju|Sungai Aur'],
      ['inh_peranap', 'Peranap', -0.5485, 101.9645, 'kota', 'Baturijal Barat|Baturijal Hilir|Baturijal Hulu|Gumanti|Katipo Pura|Pandau|Pauh Ranap|Peranap|Semelinang Darat|Semelinang Tebing|Serai Wangi|Setako Raya'],
      ['inh_kelayang', 'Kelayang', -0.4945, 102.0745, 'mulus', 'Bongkal Malang|Bukit Selanjut|Dusun Tua|Dusun Tua Pelang|Kota Medan|Pasir Beringin|Pelangko|Polak Pisang|Pulau Sengkilo|Simpang Kelayang|Simpang Kota Medan|Sungai Banyak Ikan|Sungai Pasir Putih|Sungai Golang|Sungai Kuning Benio|Tanjung Beludu|Teluk Sejuk'],
      ['inh_rakitkulim', 'Rakit Kulim', -0.5845, 102.1145, 'bukit', 'Batu Sawar|Bukit Indah|Kampung Bunga|Kota Baru|Kuantan Tenang|Lubuk Sitarak|Petonggan|Rimbo Seminai|Sungai Ekok|Talang Durian Cacar|Talang Gedabu|Talang Perigi|Talang Pring Jaya|Talang Selantai|Talang Suka Maju|Talang Sungai Limau|Talang Sungai Parit|Talang Tujuh Buah Tangga'],
      ['inh_pasirpenyu', 'Pasir Penyu', -0.3545, 102.2885, 'kota', 'Air Molek I|Air Molek II|Batu Gajah|Candi Rejo|Jatirejo|Kembang Harum|Lembah Dusun Gading|Pasir Keranji|Petalongan|Sekar Mawar|Serumpun Jaya|Tanah Merah|Tanjung Gading'],
      ['inh_sungailala', 'Sungai Lala', -0.4045, 102.2145, 'mulus', 'Kelawat|Kuala Lala|Morong|Pasir Batu Mandi|Pasir Bongkal|Pasir Selabau|Pasir Kelampaian|Perkebunan Sungai Lala|Perkebunan Sungai Parit|Sungai Lala|Tanjung Danau'],
      ['inh_lubukbatujaya', 'Lubuk Batu Jaya', -0.4645, 102.1845, 'mulus', 'Air Putih|Kuala Mulia|Kulim Jaya|Lubuk Batu Tinggal|Pondok Gelugur|Pontian Mekar|Rimpian|Sei Beras-Beras|Sei Beras Hilir|Tasik Juang'],
      ['inh_lirik', 'Lirik', -0.3045, 102.3185, 'mulus', 'Banjar Balam|Gudang Batu|Japura|Lambang Sari I-III|Lambang Sari IV|Lambang Sari V|Lirik Area|Mekar Sari|Pasir Ringgit|Pasir Sialang Jaya|Redang Seko|Rejosari|Sekar Sari|Sidomulyo|Sukajadi|Sungai Sagu|Wonosari']
    ]),

    /* 11. Kab. Indragiri Hilir (Tembilahan) — 20 Kecamatan (236 Desa/Kelurahan) */
    inhil: bangun(P, 'Kab. Indragiri Hilir', [
      ['ihl_tembilahan', 'Tembilahan', -0.3185, 103.1645, 'kota', 'Pekan Arba|Seberang Tembilahan|Seberang Tembilahan Barat|Seberang Tembilahan Selatan|Sungai Beringin|Sungai Perak|Tembilahan Hilir|Tembilahan Kota'],
      ['ihl_tembilahanhulu', 'Tembilahan Hulu', -0.3345, 103.1185, 'kota', 'Pekan Kamis|Pulau Palas|Sialang Panjang|Sungai Intan|Tembilahan Barat|Tembilahan Hulu'],
      ['ihl_tempuling', 'Tempuling', -0.4185, 102.9885, 'mulus', 'Harapan Jaya|Karya Tunas Jaya|Mumpa|Pangkalan Tujuh|Sungai Salak|Tanjung Pidada|Teluk Jira|Teluk Kiambang|Tempuling'],
      ['ihl_kempas', 'Kempas', -0.4845, 102.8385, 'mulus', 'Bayas Jaya|Danau Pulai Indah|Harapan Tani|Karya Tani|Kempas Jaya|Kerta Jaya|Kulim Jaya|Pekan Tua|Rumbai Jaya|Sungai Ara|Sungai Gantang|Sungai Rabit'],
      ['ihl_keritang', 'Keritang', -0.7385, 102.8685, 'mulus', 'Kayu Raja|Kembang Mekar Sari|Kota Baru Reteh|Kota Baru Seberida|Kuala Keritang|Kuala Lemang|Lintas Utara|Nusantara Jaya|Pancur|Pasar Kembang|Pebenaan|Pengalihan|Petalongan|Seberang Pebenaan|Sencalang|Teluk Kelasa'],
      ['ihl_kemuning', 'Kemuning', -0.8945, 102.7545, 'bukit', 'Air Balui|Batu Ampar|Keritang|Keritang Hulu|Limau Manis|Lubuk Besar|Sekara|Sekayan|Selensen|Talang Jangkang|Tuk Jimun'],
      ['inhil_retah', 'Reteh', -0.6685, 103.1545, 'pesisir', 'Mekar Sari|Metro|Pulau Kecil|Pulau Kijang|Pulau Ruku|Sanglar|Seberang Pulau Kijang|Seberang Sanglar|Sungai Asam|Sungai Mahang|Sungai Terab|Sungai Undan|Tanjung Labuh'],
      ['ihl_sungaibitang', 'Sungai Batang', -0.6785, 103.2445, 'pesisir', 'Benteng|Benteng Barat|Benteng Utara|Kuala Patah Parang|Kuala Sungai Batang|Mugo|Pandangan Jaya|Pasenggerahan'],
      ['ihl_enok', 'Enok', -0.5045, 103.1645, 'pesisir', 'Bagian Jaya|Enok|Jaya Bhakti|Pantai Seberang Makmur|Pengalihan|Pusaran|Rantau Panjang|Simpang Tiga|Simpang Tiga Daratan|Suhada|Sungai Ambat|Sungai Lokan|Sungai Rukam|Teluk Medan'],
      ['ihl_tanahmerah', 'Tanah Merah', -0.4885, 103.3285, 'pesisir', 'Kuala Enok|Selat Nama|Sungai Laut|Sungai Nyiur|Tanah Merah|Tanjung Baru|Tanjung Pasir|Tekulai Bugis|Tekulai Hilir|Tekulai Hulu'],
      ['ihl_kualaindragiri', 'Kuala Indragiri', -0.3145, 103.3685, 'pesisir', 'Perigi Raja|Sapat|Sungai Bela|Sungai Buluh|Sungai Piyai|Tanjung Lajau|Tanjung Melayu|Teluk Dalam'],
      ['ihl_concong', 'Concong', -0.2285, 103.4285, 'pesisir', 'Concong Dalam|Concong Luar|Concong Tengah|Kampung Baru|Panglima Raja|Sungai Berapit'],
      ['ihl_gaung', 'Gaung', -0.1485, 103.0585, 'pesisir', 'Belantaraya|Gembira|Kuala Lahang|Lahang Baru|Lahang Hulu|Lahang Tengah|Pintasan|Pungkat|Simpang Gaung|Soren|Sungai Baru|Teluk Kabung|Teluk Merbau|Terusan Kempas'],
      ['ihl_gaunganakserka', 'Gaung Anak Serka', -0.2385, 103.2045, 'pesisir', 'Harapan Makmur|Idaman|Kuala Gaung|Rambaian|Sungai Empat|Sungai Iliran|Teluk Pantaian|Teluk Pinang|Teluk Sungka|Teluk Tuasan|Tuasan'],
      ['ihl_batangtuaka', 'Batang Tuaka', -0.2385, 103.0485, 'pesisir', 'Gemilang Jaya|Kuala Sebatu|Pasir Emas|Sialang Jaya|Simpang Jaya|Sungai Dusun|Sungai Junjangan|Sungai Luar|Sungai Piring|Sungai Rawa|Sungai Raya|Tanjung Siantar|Tasik Raya'],
      ['ihl_mandah', 'Mandah', 0.0445, 103.4945, 'pesisir', 'Bakau Aceh|Bantayan|Batang Sari|Batang Tumu|Bekawan|Belaras|Bente|Bolak Raya|Cahaya Baru|Igal|Khairiah Mandah|Pelanduk|Pulau Cawan|Sepakat Jaya|Surayya Mandiri'],
      ['ihl_kateman', 'Kateman', 0.3045, 103.6045, 'pesisir', 'Air Tawar|Amal Bakti|Bandar Sri Gemilang|Karya Tani|Kuala Selat|Makmur Jaya|Penjuru|Sari Mulya|Sungai Simbar|Sungai Teritip|Tagaraja|Tanjung Raja'],
      ['ihl_pelangiran', 'Pelangiran', 0.1685, 103.4285, 'pesisir', 'Bagian Jaya|Baung Rejo Jaya|Catur Karya|Hidayah|Intan Mulya Jaya|Pelangiran|Pinang Jaya|Rotan Semelur|Saka Palas Jaya|Simpang Kateman|Tagagiri Tama Jaya|Tanjung Simpang|Tegal Rejo Jaya|Teluk Bunian|Terusan Beringin Jaya|Wonosari'],
      ['ihl_telukbelengkong', 'Teluk Belengkong', 0.1145, 103.1185, 'mulus', 'Beringin Mulya|Gembaran|Griya Mukti Jaya|Hibrida Jaya|Hibrida Mulya|Indra Sari Jaya|Kelapa Patih Jaya|Saka Rotan|Sapta Mulya Jaya|Sumber Jaya|Sumber Makmur Jaya|Sumber Sari Jaya|Tunggal Rahayu Jaya'],
      ['ihl_pulauburung', 'Pulau Burung', 0.4485, 103.5245, 'pesisir', 'Bangun Harjo Jaya|Binangun Jaya|Bukit Sari Intan Jaya|Karya Maju|Keramat Jaya|Manunggal Jaya|Mayang Sari Jaya|Pulau Burung|Ringin Jaya|Sapta Jaya|Sri Danai Jaya|Suka Jaya|Sukoharjo Jaya|Sungai Danai|Teluk Nibung']
    ]),

    /* 12. Kab. Kuantan Singingi (Teluk Kuantan) — 15 Kecamatan (229 Desa/Kelurahan) */
    kuansing: bangun(P, 'Kab. Kuantan Singingi', [
      ['kns_kuantantengah', 'Kuantan Tengah', -0.5285, 101.5645, 'kota', 'Bandar Alai Kari|Beringin Taluk|Jaya|Kari|Koto Kari|Koto Taluk|Koto Tuo|Munsalo|Pasar Taluk|Pintu Gobang|Pulau Aro|Pulau Baru|Pulau Godang|Pulau Kedundung|Sawah|Seberang Taluk|Seberang Taluk Hilir|Simpang Tiga|Sitorajo|Sungai Jering|Titian Modang Kopah'],
      ['kns_sentajoraya', 'Sentajo Raya', -0.4945, 101.6085, 'mulus', 'Beringin Jaya|Geringging Baru|Geringging Jaya|Jaluar Patah|Kampung Baru Sentajo|Koto Sentajo|Langsat Hulu|Marsawa|Muaro Langsat|Muaro Sentajo|Parit Teratak Air Hitam|Pulau Komang Sentajo|Pulau Kopung Sentajo|Seberang Teratak Air Hitam|Teratak Air Hitam'],
      ['kns_benai', 'Benai', -0.4785, 101.6545, 'mulus', 'Banjar Benai|Banjar Lopak|Benai Kecil|Gunung Kesiangan|Koto Benai|Pasar Benai|Pulau Ingu|Pulau Kalimanting|Pulau Lancang|Pulau Tongah|Siberakun|Simandolak|Talontam|Tanjung|Tebing Tinggi|Ujung Tanjung'],
      ['kns_pangean', 'Pangean', -0.4445, 101.7345, 'mulus', 'Batu Rijal|Koto Pangean|Padang Kunik|Padang Tanggung|Pangean|Pasar Baru Pangean|Pauh Angit|Pauh Angit Hulu|Pembatang|Pulau Deras|Pulau Kumpai|Pulau Rengas|Pulau Tongah|Sako|Sungai Langsat|Tanah Bekali|Teluk Pauh'],
      ['kns_logastanahdarat', 'Logas Tanah Darat', -0.2585, 101.6485, 'mulus', 'Bumi Mulya|Giri Sako|Hulu Teso|Kuantan Sako|Logas|Lubuk Kebun|Perhentian Luas|Rambahan|Sidodadi|Sikarau Jaya|Situgal|Sungai Rambai|Suka Raja|Teratak Rendah|Lubuk Terentang'],
      ['kns_kuantanhilir', 'Kuantan Hilir', -0.4645, 101.8145, 'mulus', 'Banuaran|Dusun Tua|Gunung Melintang|Kampung Medan|Kampung Tengah|Kampung Madura|Kepala Pulau|Koto Rajo|Koto Tuo|Pasar Baru Baserah|Pasar Usang Baserah|Pulau Beralo|Pulau Kijang|Pulau Madinah|Rawang Bonto|Simpang Tanah Lapang|Simpang Pulau Beralo|Teratak Baru'],
      ['kns_kuantanhilirseberang', 'Kuantan Hilir Seberang', -0.4945, 101.8145, 'mulus', 'Danau|Kasuk|Koto Rajo|Lumbok|Pelukahan|Pengalian|Pulau Baru|Pulau Kulur|Pulau Sipan|Rawang Oguang|Sungai Sorik|Tanjung|Tanjung Pisang|Teratak Jering'],
      ['kns_ino', 'Inuman', -0.4985, 101.8945, 'mulus', 'Banjar Nan Tigo|Bedeng Sikuran|Kampung Baru Koto|Ketaping Jaya|Koto Inuman|Lebuh Lurus|Pasar Inuman|Pulau Busuk|Pulau Busuk Jaya|Pulau Panjang Hilir|Pulau Panjang Hulu|Pulau Sipan|Seberang Pulau Busuk|Sigaruntang'],
      ['kns_cerenti', 'Cerenti', -0.5285, 101.9645, 'mulus', 'Kampung Baru|Kampung Baru Timur|Kompe Berangin|Koto Cerenti|Koto Peraku|Pasar Cerenti|Pesikaian|Pulau Bayur|Pulau Jambu|Pulau Panjang Cerenti|Sikakak|Tanjung Medan|Teluk Pauh'],
      ['kns_singingihilir', 'Singingi Hilir', -0.1045, 101.4185, 'mulus', 'Beringin Jaya|Bukit Raya|Koto Baru|Muara Bahan|Petai|Simpang Raya|Suka Damai|Suka Maju|Sumber Jaya|Sungai Buluh|Sungai Paku|Tanjung Pauh'],
      ['kns_singingi', 'Singingi', -0.2445, 101.2945, 'mulus', 'Air Emas|Kebun Lado|Logas|Logas Hilir|Muara Lembu|Pasir Emas|Pangkalan Indarung|Pulau Padang|Petai Baru|Sumber Datar|Sungai Bawang|Sungai Keranji|Sungai Kuning|Sungai Sirih'],
      ['kns_kuantanmudik', 'Kuantan Mudik', -0.6085, 101.4485, 'bukit', 'Aur Duri|Banjar Guntung|Banjar Padang|Bukit Kauman|Bukit Pedusunan|Kinali|Koto Cengar|Koto Lubuk Jambi|Lubuk Ramo|Muaro Tombang|Pantai|Pasar Lubuk Jambi|Pebaun Hilir|Pebaun Hulu|Pulau Binjai|Rantau Sialang|Saik|Sangau|Seberang Cengar|Seberang Pantai|Sungai Manau|Sungai Pinang|Toar|Kasang'],
      ['kns_hulukuantan', 'Hulu Kuantan', -0.5885, 101.3685, 'bukit', 'Inuman|Koto Kombu|Lubuk Ambacang|Mudik Ulo|Serosah|Sampurago|Sungai Alah|Sungai Kelelawar|Sungai Pinang|Tanjung|Tanjung Medang|Tanjung Pauh'],
      ['kns_gunungtoar', 'Gunung Toar', -0.5645, 101.4985, 'bukit', 'Gunung|Kampung Baru|Koto Gunung|Lubuk Terentang|Petapahan|Pisang Berebus|Pulau Mungkur|Pulau Rumput|Seberang Gunung|Seberang Sungai|Siberobah|Teberau Panjang|Teluk Beringin|Toar'],
      ['kns_pucukrantau', 'Pucuk Rantau', -0.8245, 101.5545, 'bukit', 'Ibul|Kampung Baru Ibul|Muara Tiu Makmur|Muaro Petai|Muaro Tobek|Pangkalan|Setiang|Sungai Besar|Sungai Besar Hilir|Tanjung Medan']
    ])
  };

  var PENDUDUK = {
    pekanbaru: 1123348,
    dumai: 342850,
    kampar: 892410,
    siak: 486250,
    pelalawan: 428910,
    bengkalis: 604820,
    meranti: 214620,
    rokanhulu: 598420,
    rokanhilir: 678910,
    inhu: 478240,
    inhil: 684250,
    kuansing: 356840
  };

  var KORIDOR = {
    'pekanbaru|kampar': [['pekanbaru', 'pku_tuahmadani'], ['kampar', 'kmp_tambang'], ['kampar', 'kmp_bangkinangkota']],
    'pekanbaru|siak': [['pekanbaru', 'pku_rumbai'], ['siak', 'sik_minas'], ['siak', 'sik_tualang'], ['siak', 'sik_siak']],
    'pekanbaru|pelalawan': [['pekanbaru', 'pku_tenayanraya'], ['pelalawan', 'pll_bandarseikijang'], ['pelalawan', 'pll_pangkalankerinci']],
    'pekanbaru|kuansing': [['pekanbaru', 'pku_marpoyandamai'], ['kampar', 'kmp_siakhulu'], ['kuansing', 'kns_singingihilir'], ['kuansing', 'kns_singingi'], ['kuansing', 'kns_kuantantengah']],
    'kampar|rokanhulu': [['kampar', 'kmp_kuok'], ['rokanhulu', 'rhl_kabun'], ['rokanhulu', 'rhl_ujungbatu'], ['rokanhulu', 'rhl_rambah']],
    'siak|bengkalis': [['siak', 'sik_kandis'], ['bengkalis', 'bks_pinggir'], ['bengkalis', 'bks_mandau'], ['bengkalis', 'bks_bukitbatu'], ['bengkalis', 'bks_bengkalis']],
    'bengkalis|dumai': [['bengkalis', 'bks_mandau'], ['bengkalis', 'bks_bathinsolapan'], ['dumai', 'dmi_bukitkapur'], ['dumai', 'dmi_dumaikota']],
    'siak|meranti': [['siak', 'sik_sungaiapit'], ['meranti', 'mrt_tebingtinggibarat'], ['meranti', 'mrt_tebingtinggi']],
    'bengkalis|meranti': [['bengkalis', 'bks_bukitbatu'], ['bengkalis', 'bks_bengkalis'], ['meranti', 'mrt_tebingtinggibarat'], ['meranti', 'mrt_tebingtinggi']],
    'dumai|rokanhilir': [['dumai', 'dmi_sungaisembilan'], ['rokanhilir', 'rhr_sinaboi'], ['rokanhilir', 'rhr_tanahputih'], ['rokanhilir', 'rhr_bangko']],
    'bengkalis|rokanhilir': [['bengkalis', 'bks_bathinsolapan'], ['rokanhilir', 'rhr_tanahputih'], ['rokanhilir', 'rhr_bagansinembah']],
    'rokanhulu|rokanhilir': [['rokanhulu', 'rhl_tambusaiutara'], ['rokanhilir', 'rhr_simpaangakanan'], ['rokanhilir', 'rhr_bagansinembah']],
    'pelalawan|inhu': [['pelalawan', 'pll_pangkalankuras'], ['pelalawan', 'pll_pangkalanlesung'], ['pelalawan', 'pll_ukui'], ['inhu', 'inh_lirik'], ['inhu', 'inh_rengatbarat'], ['inhu', 'inh_rengat']],
    'inhu|kuansing': [['inhu', 'inh_peranap'], ['inhu', 'inh_kelayang'], ['kuansing', 'kns_cerenti'], ['kuansing', 'kns_kuantantengah']],
    'inhu|inhil': [['inhu', 'inh_rengat'], ['inhu', 'inh_kualacenaku'], ['inhil', 'ihl_kempas'], ['inhil', 'ihl_tempuling'], ['inhil', 'ihl_tembilahan']]
  };

  var MASJID = {
    pku_pekanbarukota: ['Masjid Raya An-Nur Provinsi Riau', 'Masjid Raya Senapelan Pekanbaru'],
    dmi_dumaikota: ['Masjid Agung Habiburrahman Islamic Center Dumai'],
    kmp_bangkinangkota: ['Masjid Islamic Center Bangkinang'],
    sik_siak: ['Masjid Agung Sultan Syarif Hasyim Siak'],
    pll_pangkalankerinci: ['Masjid Agung Ulul Azmi Pangkalan Kerinci'],
    bks_bengkalis: ['Masjid Agung Istiqomah Bengkalis'],
    mrt_tebingtinggi: ['Masjid Agung Ar-Rahman Selatpanjang'],
    rhl_rambah: ['Masjid Agung Islamic Center Rokan Hulu (Pasir Pengaraian)'],
    rhr_bangko: ['Masjid Agung Al-Ikhlas Bagansiapiapi'],
    inh_rengat: ['Masjid Agung Ar-Rahman Rengat'],
    ihl_tembilahan: ['Masjid Agung Al-Huda Tembilahan'],
    kns_kuantantengah: ['Masjid Agung Kuantan Singingi Teluk Kuantan']
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('riau', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g._KK_PENDING_PROV = g._KK_PENDING_PROV || [];
    g._KK_PENDING_PROV.push(['riau', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK }]);
  }
})(typeof window !== 'undefined' ? window : this);
