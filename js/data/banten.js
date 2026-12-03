/* banten.js — Data wilayah LENGKAP Provinsi Banten (8 Kab/Kota · 155 Kecamatan · Desa/Kelurahan asli + GPS + medan jalan + koridor + masjid ikonik).
   Didaftarkan modular ke window.KK_WILAYAH. Kecamatan pertama tiap kab/kota = pusat/ibu kota. */
(function (g) {
  'use strict';

  /* baris: [id, nama, lat, lon, medan, 'Desa1|Desa2|...', pulauBool] */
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
  var P = 'Banten';

  var BANTEN = {
    /* 1. KOTA SERANG (ibu kota provinsi) — 6 Kecamatan · 67 Kelurahan */
    serang: bangun(P, 'Kota Serang', [
      ['srg_serang', 'Serang', -6.1200, 106.1503, 'kota', 'Cimuncang|Cipare|Kagungan|Kaligandu|Kotabaru|Lontarbaru|Lopang|Serang|Sukawana|Sumurpecung|Terondol|Unyur'],
      ['srg_cipocok', 'Cipocok Jaya', -6.1420, 106.1650, 'kota', 'Banjaragung|Banjarsari|Cipocok Jaya|Dalung|Gelam|Karundang|Panancangan|Tembong'],
      ['srg_curug', 'Curug', -6.1850, 106.1820, 'mulus', 'Cilangkap|Curug|Curugmanis|Kamanisan|Pancalaksana|Sukajaya|Sukalaksana|Sukawana|Tinggar|Tamanbaru'],
      ['srg_kasemen', 'Kasemen', -6.0480, 106.1630, 'pesisir', 'Banten|Bendung|Kasemen|Kasunyatan|Kilasah|Margaluyu|Mesjid Priyayi|Sawah Luhur|Terumbu|Warung Jaud'],
      ['srg_taktakan', 'Taktakan', -6.1250, 106.1050, 'mulus', 'Cibendung|Cilowong|Drangong|Kalang Anyar|Kuranji|Lialang|Pancur|Panggungjati|Sayar|Sepang|Taktakan|Taman Baru|Umbul Tengah'],
      ['srg_walantaka', 'Walantaka', -6.1460, 106.2150, 'mulus', 'Cigoong|Kalodran|Kepuren|Kiara|Lebakwangi|Nyalapung|Pabuaran|Pageragung|Pasuluhan|Pengampelan|Pipitan|Tegalsari|Teritih|Walantaka']
    ]),

    /* 2. KOTA CILEGON — 8 Kecamatan · 43 Kelurahan */
    cilegon: bangun(P, 'Kota Cilegon', [
      ['clg_jombang', 'Jombang', -6.0170, 106.0530, 'kota', 'Gedong Dalem|Jombang Wetan|Masigit|Panggung Rawi|Sukmajaya'],
      ['clg_cilegon', 'Cilegon', -6.0260, 106.0680, 'kota', 'Bagendung|Bendungan|Ciwaduk|Ciwedus|Ketileng'],
      ['clg_cibeber', 'Cibeber', -6.0420, 106.0790, 'kota', 'Bulakan|Cibeber|Cikerai|Kalitimbang|Karangasem|Kedaleman'],
      ['clg_citangkil', 'Citangkil', -6.0210, 106.0140, 'mulus', 'Citangkil|Deringo|Kebonsari|Lebakdenok|Samangraya|Tamanbaru|Warnasari'],
      ['clg_ciwandan', 'Ciwandan', -6.0410, 105.9750, 'pesisir', 'Banjar Negara|Gunungsugih|Kepuh|Kubangsari|Randakari|Tegalratu'],
      ['clg_gerogol', 'Gerogol', -5.9840, 106.0310, 'mulus', 'Gerem|Kotabumi|Rawa Arum|Gerogol'],
      ['clg_pulomerak', 'Pulomerak', -5.9330, 105.9990, 'pesisir', 'Lebakgede|Mekarsari|Suralaya|Tamansari'],
      ['clg_purwakarta', 'Purwakarta', -5.9980, 106.0580, 'kota', 'Kebondalem|Kotabumi|Pabean|Purwakarta|Ramanuju|Tegalbunder']
    ]),

    /* 3. KOTA TANGERANG — 13 Kecamatan · 104 Kelurahan */
    tangerang: bangun(P, 'Kota Tangerang', [
      ['tng_tangerang', 'Tangerang', -6.1783, 106.6319, 'kota', 'Babakan|Buaran Indah|Cikokol|Kelapa Indah|Sukaasih|Sukarasa|Sukasari|Tanah Tinggi'],
      ['tng_batuceper', 'Batuceper', -6.1580, 106.6700, 'kota', 'Batuceper|Batujaya|Batusari|Kebon Besar|Poris Gaga|Poris Gaga Baru|Poris Jaya'],
      ['tng_benda', 'Benda', -6.1210, 106.6780, 'kota', 'Belendung|Benda|Jurumudi|Jurumudi Baru|Pajang'],
      ['tng_cibodas', 'Cibodas', -6.2080, 106.6050, 'kota', 'Cibodas|Cibodasari|Cibodas Baru|Jatiuwung|Panunggangan Barat|Uwung Jaya'],
      ['tng_ciledug', 'Ciledug', -6.2310, 106.7090, 'kota', 'Paninggilan|Paninggilan Utara|Parung Serab|Sudimara Barat|Sudimara Jaya|Sudimara Selatan|Sudimara Timur|Tajur'],
      ['tng_cipondoh', 'Cipondoh', -6.1910, 106.6740, 'kota', 'Cipondoh|Cipondoh Indah|Cipondoh Makmur|Gondrong|Kenanga|Ketapang|Petir|Poris Plawad|Poris Plawad Indah|Poris Plawad Utara'],
      ['tng_jatiuwung', 'Jatiuwung', -6.1960, 106.5820, 'kota', 'Alam Jaya|Gandasari|Jatake|Keroncong|Manis Jaya|Pasir Jaya'],
      ['tng_karangtengah', 'Karang Tengah', -6.2120, 106.7120, 'kota', 'Karang Mulya|Karang Tengah|Karang Timur|Parung Jaya|Pedurenan|Pondok Bahar|Pondok Pucung'],
      ['tng_karawaci', 'Karawaci', -6.1850, 106.6150, 'kota', 'Bojong Jaya|Bugel|Cimone|Cimone Jaya|Gerendeng|Karawaci|Karawaci Baru|Koang Jaya|Margasari|Nambo Jaya|Nusa Jaya|Pabuaran|Pabuaran Tumpeng|Pasar Baru|Sukajadi|Sumur Pacing'],
      ['tng_larangan', 'Larangan', -6.2410, 106.7310, 'kota', 'Cipadu|Cipadu Jaya|Gaga|Kreo|Kreo Selatan|Larangan Indah|Larangan Selatan|Larangan Utara'],
      ['tng_neglasari', 'Neglasari', -6.1430, 106.6340, 'kota', 'Karang Anyar|Karangsari|Kedaung Baru|Kedaung Wetan|Mekarsari|Neglasari|Selapajang Jaya'],
      ['tng_periuk', 'Periuk', -6.1680, 106.5920, 'kota', 'Gebang Raya|Gembor|Periuk|Periuk Jaya|Sangiang Jaya'],
      ['tng_pinang', 'Pinang', -6.2190, 106.6520, 'kota', 'Cipete|Kunciran|Kunciran Indah|Kunciran Jaya|Nerogtog|Pakojan|Panunggangan|Panunggangan Timur|Panunggangan Utara|Pinang|Sudimara Pinang']
    ]),

    /* 4. KOTA TANGERANG SELATAN — 7 Kecamatan · 54 Kelurahan */
    tangsel: bangun(P, 'Kota Tangerang Selatan', [
      ['tsl_ciputat', 'Ciputat', -6.3010, 106.7460, 'kota', 'Cipayung|Ciputat|Jombang|Sawah Baru|Sawah Lama|Serua|Serua Indah'],
      ['tsl_ciputattimur', 'Ciputat Timur', -6.3050, 106.7680, 'kota', 'Cempaka Putih|Cireundeu|Pisangan|Pondok Ranji|Rempoa|Rengas'],
      ['tsl_pamulang', 'Pamulang', -6.3420, 106.7380, 'kota', 'Bambu Apus|Benda Baru|Kedaung|Pamulang Barat|Pamulang Timur|Pondok Benda|Pondok Cabe Ilir|Pondok Cabe Udik'],
      ['tsl_pondokaren', 'Pondok Aren', -6.2650, 106.7160, 'kota', 'Jurang Mangu Barat|Jurang Mangu Timur|Parigi|Parigi Baru|Pondok Aren|Pondok Betung|Pondok Jaya|Pondok Kacang Barat|Pondok Kacang Timur|Pondok Karya|Pondok Pucung'],
      ['tsl_serpong', 'Serpong', -6.3140, 106.6710, 'kota', 'Buaran|Ciater|Cilenggang|Lengkong Gudang|Lengkong Gudang Timur|Lengkong Wetan|Rawa Buntu|Rawa Mekar Jaya|Serpong'],
      ['tsl_serpongutara', 'Serpong Utara', -6.2480, 106.6630, 'kota', 'Jelupang|Lengkong Karya|Paku Alam|Pakualam|Pakujaya|Pondok Jagung|Pondok Jagung Timur'],
      ['tsl_setu', 'Setu', -6.3460, 106.6780, 'mulus', 'Babakan|Bakti Jaya|Kademangan|Keranggan|Muncul|Setu']
    ]),

    /* 5. KAB. TANGERANG — 29 Kecamatan */
    kabtangerang: bangun(P, 'Kab. Tangerang', [
      ['ktg_tigaraksa', 'Tigaraksa', -6.2630, 106.4840, 'kota', 'Bantar Panjang|Cileles|Cisereh|Kadu Agung|Margasari|Matagara|Pasir Bolang|Pasir Nangka|Pematang|Pete|Sodong|Tapos|Tegalsari|Tigaraksa'],
      ['ktg_balaraja', 'Balaraja', -6.1970, 106.4530, 'mulus', 'Balaraja|Cangkudu|Gembong|Saga|Sentul|Sentul Jaya|Sukamurni|Talagasari|Tobat'],
      ['ktg_cikupa', 'Cikupa', -6.2280, 106.5190, 'kota', 'Bitung Jaya|Budi Mulya|Bunder|Cibadak|Cikupa|Dukuh|Pasir Gadung|Pasir Jaya|Sukadamai|Sukamulya|Sukanagara|Talaga|Talagasari'],
      ['ktg_cisauk', 'Cisauk', -6.3220, 106.6390, 'mulus', 'Cibogo|Cisauk|Dangdang|Mekarwangi|Sampora|Suradita'],
      ['ktg_cisoka', 'Cisoka', -6.2640, 106.4180, 'mulus', 'Bojong Loa|Carenang|Caringin|Cempaka|Cibugel|Cisoka|Jeungjing|Karangharja|Selapajang|Sukatani'],
      ['ktg_curug', 'Curug', -6.2560, 106.5570, 'kota', 'Binong|Cukanggalih|Curug Kulon|Curug Wetan|Kadu|Kadu Jaya|Sukabakti'],
      ['ktg_gunungkaler', 'Gunung Kaler', -6.0910, 106.3860, 'bergelombang', 'Cibetok|Cipaeh|Gunung Kaler|Kandawati|Kedung|Onyam|Rancagede|Sidoko|Tamiang'],
      ['ktg_jambe', 'Jambe', -6.3260, 106.4690, 'mulus', 'Ancol Pasir|Daru|Jambe|Kutruk|Mekarsari|Pasir Barat|Ranca Buaya|Sukamanah|Taban|Tipar Raya'],
      ['ktg_jayanti', 'Jayanti', -6.2050, 106.3980, 'mulus', 'Cikande|Dangdeur|Jayanti|Pabuaran|Pangkat|Pasir Gintung|Pasir Muncang|Sumurbandung'],
      ['ktg_kelapadua', 'Kelapa Dua', -6.2450, 106.6170, 'kota', 'Bencongan|Bencongan Indah|Bojong Nangka|Curug Sangereng|Kelapa Dua|Pakulonan Barat'],
      ['ktg_kemiri', 'Kemiri', -6.0850, 106.4490, 'bergelombang', 'Karang Anyar|Kemiri|Klebet|Legok Sukamaju|Lontar|Patramanggala|Rancalabuh'],
      ['ktg_kosambi', 'Kosambi', -6.0910, 106.6950, 'pesisir', 'Belimbing|Cengklong|Dadap|Jatimulya|Kosambi Barat|Kosambi Timur|Rawa Burung|Rawa Rengas|Salembaran Jati|Salembaran Jaya'],
      ['ktg_kresek', 'Kresek', -6.1350, 106.3950, 'mulus', 'Jengkol|Kemuning|Koper|Kresek|Pasir Ampo|Patrasana|Rancailat|Renged|Talok'],
      ['ktg_kronjo', 'Kronjo', -6.0710, 106.4220, 'pesisir', 'Bakung|Blukbuk|Cirumpak|Kronjo|Muncung|Pagedangan Ilir|Pagedangan Udik|Pagenjahan|Pasilian|Pasir'],
      ['ktg_legok', 'Legok', -6.2980, 106.5670, 'mulus', 'Babakan|Babat|Bojong Kamal|Caringin|Ciangir|Cirarab|Kamuning|Legok|Palasari|Rancagong|Serdang Wetan'],
      ['ktg_mauk', 'Mauk', -6.0650, 106.5120, 'pesisir', 'Banyuasih|Gunung Sari|Jatiwaringin|Kedung Dalem|Ketapang|Marga Mulya|Mauk Barat|Mauk Timur|Sasak|Tanjung Anom|Tegal Kunir Kidul|Tegal Kunir Lor'],
      ['ktg_mekarbaru', 'Mekar Baru', -6.0780, 106.3570, 'bergelombang', 'Cijeruk|Gandaria|Jenggot|Kedaung|Klutuk|Kosambi Dalam|Mekar Baru|Waliwis'],
      ['ktg_pagedangan', 'Pagedangan', -6.2910, 106.6180, 'kota', 'Cicalengka|Cihuni|Cijantra|Jatake|Kadu Sirung|Karang Tengah|Lengkong Kulon|Malangnengah|Medang|Pagedangan|Situ Gadung'],
      ['ktg_pakuhaji', 'Pakuhaji', -6.0740, 106.5820, 'pesisir', 'Buaran Bambu|Buaran Mangga|Bunisari|Gaga|Kalibaru|Kiara Payung|Kohod|Kramat|Laksana|Paku Alam|Pakuhaji|Rawa Boni|Sukawali|Surya Bahari'],
      ['ktg_panongan', 'Panongan', -6.2710, 106.5260, 'mulus', 'Ciakar|Mekar Bakti|Mekar Jaya|Panongan|Peusar|Ranca Iyuh|Ranca Kalapa|Serdang Kulon'],
      ['ktg_pasarkemis', 'Pasar Kemis', -6.1660, 106.5350, 'kota', 'Gelam Jaya|Kuta Baru|Kuta Bumi|Kuta Jaya|Pangadegan|Pasar Kemis|Sindangsari|Sukamantri|Suka Asih'],
      ['ktg_rajeg', 'Rajeg', -6.1220, 106.5180, 'mulus', 'Daon|Jambu Karya|Lembangsari|Mekarsari|Pangarengan|Rajeg|Rajegmulya|Ranca Bango|Sukamanah|Sukasari|Sukatani|Tanjakan|Tanjakan Mekar'],
      ['ktg_sepatan', 'Sepatan', -6.1180, 106.5780, 'mulus', 'Karet|Kayu Agung|Kayu Bongkok|Mekar Jaya|Pisangan Jaya|Pondok Jaya|Sarakan|Sepatan'],
      ['ktg_sepatantimur', 'Sepatan Timur', -6.1260, 106.6050, 'mulus', 'Gempol Sari|Jati Mulya|Kampung Kelor|Kedaung Barat|Lebak Wangi|Pondok Kelor|Sangiang|Tanah Merah'],
      ['ktg_sindangjaya', 'Sindang Jaya', -6.1780, 106.4980, 'mulus', 'Badak Anom|Sindang Asih|Sindang Jaya|Sindang Panon|Sindang Sono|Suka Harja|Wanakerta'],
      ['ktg_solear', 'Solear', -6.2980, 106.4320, 'mulus', 'Cikareo|Cikasungka|Cikuya|Cireundeu|Munjul|Pasanggrahan|Solear'],
      ['ktg_sukadiri', 'Sukadiri', -6.0880, 106.5440, 'mulus', 'Buaran Jati|Gintung|Karang Serang|Kosambi|Mekar Kondang|Pekayon|Rawa Kidang|Sukadiri'],
      ['ktg_sukamulya', 'Sukamulya', -6.1630, 106.4440, 'mulus', 'Benda|Bunar|Buniayu|Kaliasin|Kubang|Merak|Parahu|Sukamulya'],
      ['ktg_teluknaga', 'Teluknaga', -6.0580, 106.6480, 'pesisir', 'Babakan Asem|Bojong Renged|Kampung Besar|Kampung Melayu Barat|Kampung Melayu Timur|Keboncau|Lemo|Muara|Pangkalan|Tanjung Burung|Tanjung Pasir|Tegal Angus|Teluknaga']
    ]),

    /* 6. KAB. SERANG — 29 Kecamatan */
    kabserang: bangun(P, 'Kab. Serang', [
      ['ksg_ciruas', 'Ciruas', -6.1230, 106.2370, 'kota', 'Beberan|Bumijaya|Cigodeg|Ciruas|Citerep|Gosara|Kadikaran|Kaserangan|Kepandean|Pamong|Pelawad|Penggalang|Pulo|Ranjeng|Singamerta'],
      ['ksg_anyar', 'Anyar', -6.0710, 105.9150, 'pesisir', 'Anyar|Banjarsari|Bunihara|Cikoneng|Grogol Indah|Kosambironyok|Mekarsari|Sindangkarya|Sindangmandi|Tambang Ayam|Tanjung Manis'],
      ['ksg_bandung', 'Bandung', -6.1970, 106.3230, 'mulus', 'Babakan|Bandung|Blokang|Malabar|Mander|Pangawinan|Penamping|Pringwulung'],
      ['ksg_baros', 'Baros', -6.2240, 106.1250, 'perbukitan', 'Baros|Cisalam|Curug Agung|Padasuka|Padarincang|Sidakarya|Sindangmandi|Suka Indah|Sukacai|Sukamanah|Sukamaju|Tamansari|Tejamari'],
      ['ksg_binuang', 'Binuang', -6.1350, 106.3220, 'mulus', 'Binuang|Cakung|Gembor|Lamaran|Renged|Sukamampir|Waraksari'],
      ['ksg_bojonegara', 'Bojonegara', -5.9670, 106.0910, 'pesisir', 'Bojonegara|Karang Kepuh|Kertasana|Lambangsari|Mangkunegara|Margagiri|Mekarjaya|Pakuncen|Pengarengan|Ukirsari|Wanakarta'],
      ['ksg_carenang', 'Carenang', -6.1050, 106.3280, 'mulus', 'Carenang|Mandaya|Mekarsari|Pamanuk|Panenjoan|Ragas Masigit|Teras|Walikukun'],
      ['ksg_cikande', 'Cikande', -6.1850, 106.3640, 'kota', 'Bakung|Cikande|Cikande Permai|Gembor Udik|Julang|Kamurang|Koper|Leuwilimus|Nambo Udik|Parigi|Situterate|Songgom Jaya|Sukamaju'],
      ['ksg_cikeusal', 'Cikeusal', -6.2210, 106.2380, 'bergelombang', 'Bantar Panjang|Cikeusal|Cilayang|Cilayang Guha|Cimaung|Dahu|Gandayasa|Harundang|Katulisan|Mongpok|Panosogan|Panyabrangan|Sukamaju|Sukamenak|Sukaraja|Sukarame|Sukaratu'],
      ['ksg_cinangka', 'Cinangka', -6.1740, 105.8750, 'pesisir', 'Bantarwaru|Bantarwangi|Baros Jaya|Bulakan|Cinangka|Kamasan|Karang Suraga|Kubang Baros|Mekarsari|Pasauran|Rancasanggal|Sindanglaya|Umbul Tanjung'],
      ['ksg_ciomas', 'Ciomas', -6.2120, 106.0480, 'perbukitan', 'Cemplang|Cisitu|Citaman|Lebak|Panyaungan Jaya|Pondok Kahuru|Siketak|Sukabares|Sukadana|Sukarena|Ujungtebu'],
      ['ksg_gunungsari', 'Gunung Sari', -6.1150, 106.0120, 'perbukitan', 'Ciherang|Curug Sulanjana|Gunung Sari|Kadu Agung|Luwuk|Sukalaba|Tamiang'],
      ['ksg_jawilan', 'Jawilan', -6.2450, 106.3610, 'mulus', 'Bojot|Cemplang|Jawilan|Junti|Kareo|Majau|Pagintungan|Parakan|Pasirbuyut'],
      ['ksg_kibin', 'Kibin', -6.1440, 106.3080, 'mulus', 'Barengkok|Ciagel|Cijeruk|Ketos|Kibin|Nagara|Nambo Ilir|Sukamaju|Tambak'],
      ['ksg_kopo', 'Kopo', -6.2560, 106.4020, 'mulus', 'Babakan Jaya|Carenang Udik|Cidahu|Gabus|Garut|Kopo|Mekarbaru|Nanggung|Nyalapung|Rancasumur'],
      ['ksg_kragilan', 'Kragilan', -6.1420, 106.2710, 'kota', 'Cisait|Dukuh|Jeruk Tipis|Kendayakan|Kragilan|Kramatjati|Pematang|Sentul|Silebu|Sukajadi|Tegalmaja|Undar Andir'],
      ['ksg_kramatwatu', 'Kramatwatu', -6.0540, 106.1140, 'kota', 'Harjatani|Kramatwatu|Lebakwana|Margasana|Margatani|Pamengkang|Pegadingan|Pejaten|Pelamunan|Serdang|Terate|Tonjong|Toyomerto|Wanayasa'],
      ['ksg_lebakwangi', 'Lebak Wangi', -6.0910, 106.2780, 'mulus', 'Bolu|Kamaruton|Kebonratu|Kencana Harapan|Lebak Kepuh|Lebak Wangi|Pegandikan|Purwadadi|Teras Bendung|Tirew'],
      ['ksg_mancak', 'Mancak', -6.1180, 105.9750, 'perbukitan', 'Angsana|Bale Kencana|Balekambang|Batukuda|Cikedung|Ciwarna|Labuan|Mancak|Pasirwaru|Sangiang|Sigedong|Talaga|Waringin|Winong'],
      ['ksg_pabuaran', 'Pabuaran', -6.1880, 106.0920, 'perbukitan', 'Kadubeureum|Pabuaran|Pancanegara|Pasanggrahan|Sindangheula|Sindangsari|Talaga Warna|Tanjungsari'],
      ['ksg_padarincang', 'Padarincang', -6.2240, 105.9840, 'perbukitan', 'Barugbug|Batukuwung|Bugel|Cibojong|Ciomas|Cipayung|Cisaat|Citasuk|Curug Goong|Kadubeureum|Kadu Kempong|Kalumpang|Kramatlaban|Padarincang'],
      ['ksg_pamarayan', 'Pamarayan', -6.2660, 106.2860, 'mulus', 'Binong|Bugel|Damping|Kampung Baru|Kebon Cau|Pamarayan|Pasir Kembang|Pasir Limus|Pudar|Sangiang|Wirana'],
      ['ksg_petir', 'Petir', -6.2470, 106.1970, 'mulus', 'Bojong Nangka|Cirangkong|Cireundeu|Kadugenep|Kampung Baru|Kubang Jaya|Mekar Baru|Nagara Padang|Padasuka|Petir|Sandilata|Seuat|Seuat Jaya|Sindangsari|Tambilluk'],
      ['ksg_pontang', 'Pontang', -6.0480, 106.2620, 'pesisir', 'Begog|Domas|Kalapian|Keserangan|Kubang Puji|Linduk|Pontang|Pulo Kencana|Singarajan|Suka Negara|Sukajaya|Wanayasa'],
      ['ksg_puloampel', 'Pulo Ampel', -5.9250, 106.0710, 'pesisir', 'Argawana|Banyuwangi|Gedong Dalem|Margasari|Pulo Ampel|Pulo Panjang|Salira|Sumuranja'],
      ['ksg_tanara', 'Tanara', -6.0280, 106.3380, 'pesisir', 'Bendung|Cerukcuk|Cibodas|Lempuyang|Pedaleman|Siremen|Sukamanah|Tanara|Tenjoayu'],
      ['ksg_tirtayasa', 'Tirtayasa', -6.0210, 106.2980, 'pesisir', 'Alang-Alang|Kebon|Kebuyutan|Kemanisan|Labuan|Lontar|Puser|Samparwadi|Suarna|Susukan|Tengkurak|Tirtayasa|Wargasara'],
      ['ksg_tunjungteja', 'Tunjung Teja', -6.2840, 106.2350, 'bergelombang', 'Bojong Catang|Bojong Menteng|Bojong Pandan|Kamuning|Malanggah|Pancaregang|Sukarame|Tunjung Jaya|Tunjung Teja'],
      ['ksg_waringinkurung', 'Waringinkurung', -6.0750, 106.0620, 'mulus', 'Binangun|Cokopsulanjana|Kemuning|Melati|Sambilawang|Sampir|Sasahan|Sukabares|Sukadalem|Telaga Luhur|Waringinkurung']
    ]),

    /* 7. KAB. PANDEGLANG — 35 Kecamatan */
    pandeglang: bangun(P, 'Kab. Pandeglang', [
      ['pdg_pandeglang', 'Pandeglang', -6.3085, 106.1067, 'kota', 'Babakan Kalanganyar|Cilaja|Kabayan|Kadomas|Karaton|Pandeglang'],
      ['pdg_angsana', 'Angsana', -6.5880, 105.8450, 'rusak', 'Angsana|Cikayas|Cipinang|Kadubadak|Karangsari|Kramatmanik|Padaherang|Padamulya|Sumurlaban'],
      ['pdg_banjar', 'Banjar', -6.3520, 106.0740, 'mulus', 'Bandung|Banjar|Cibeureum|Cibodas|Citalahab|Gunungputri|Kadubale|Kadulimus|Kadumaneuh|Mogana|Pasirawi'],
      ['pdg_bojong', 'Bojong', -6.4580, 105.9780, 'bergelombang', 'Banyumas|Bojong|Cahayamekar|Cijakan|Citumenggung|Geredug|Manggungjaya|Mekarsari'],
      ['pdg_cadasari', 'Cadasari', -6.2710, 106.1080, 'mulus', 'Cadasari|Ciinjuk|Cikentrung|Kaduela|Kaduengang|Kaungcaang|Koranji|Kurungdahu|Pasirpeuteuy|Tanagara|Tapos'],
      ['pdg_carita', 'Carita', -6.2980, 105.8380, 'pesisir', 'Banjarmasin|Carita|Cinoyong|Kawoyang|Pejamben|Sindanglaut|Sukajadi|Sukanagara|Sukarame|Tembong'],
      ['pdg_cibaliung', 'Cibaliung', -6.7150, 105.7120, 'rusak', 'Cibaliung|Cibingbin|Cihanjuang|Curug|Mahendra|Mendung|Sorongan|Sudimanik|Sukajadi'],
      ['pdg_cibitung', 'Cibitung', -6.7680, 105.7850, 'rusak', 'Cibitung|Cikalong|Cikiruh|Cikadu|Citalahab|Kiarajangkung|Kiarapayung|Kutakarang|Malangnengah|Sindangkerta'],
      ['pdg_cigeulis', 'Cigeulis', -6.6050, 105.7680, 'rusak', 'Banyuasih|Cigeulis|Ciseureuheun|Karangbolong|Karyabuana|Katumbiri|Sinarjaya|Tarumanagara|Waringinjaya'],
      ['pdg_cikedal', 'Cikedal', -6.3820, 105.9320, 'mulus', 'Babakanlor|Bangkuyung|Cening|Cipicung|Dahu|Karyasari|Karyautama|Mekarjaya|Padahayu|Tegal'],
      ['pdg_cikeusik', 'Cikeusik', -6.7520, 105.8750, 'rusak', 'Batu Hidueng|Cikiruhwetan|Cikeusik|Curugciung|Leuwibalang|Nanggala|Parungkokosan|Rancaseneng|Sukamulya|Sukaseneng|Sukawaris|Sumurbatu|Tanjungan|Umbulan'],
      ['pdg_cimanggu', 'Cimanggu', -6.7020, 105.6180, 'rusak', 'Batuhideung|Cibadak|Ciburial|Cijaralang|Cimanggu|Kramatjaya|Mangkualam|Padasuka|Rancapinang|Tangkilsari|Tugu|Waringinkurung'],
      ['pdg_cimanuk', 'Cimanuk', -6.3420, 106.0380, 'mulus', 'Batubantar|Cimanuk|Dalembalar|Gunungcupu|Gunungdatar|Kadubungbang|Kadudodol|Kadumadang|Kupahandap|Rocek|Sekong'],
      ['pdg_cipeucang', 'Cipeucang', -6.3880, 106.0120, 'mulus', 'Baturanjang|Cikadueun|Curugbarang|Kadugadung|Kalanggunung|Koncang|Palanyar|Parumasan|Pasireurih|Pasirmae'],
      ['pdg_cisata', 'Cisata', -6.4180, 105.9550, 'bergelombang', 'Cibarani|Ciherangjaya|Cisereh|Kaduronyok|Kondangjaya|Kubangkondang|Palembang|Pasireurih|Rawasari'],
      ['pdg_jiput', 'Jiput', -6.3340, 105.8920, 'perbukitan', 'Banyuresmi|Citaman|Janaka|Jayamekar|Jiput|Pamarayan|Salapraya|Sikulan|Simpang Tiga|Sukacai|Sukamanah|Tenjolahang'],
      ['pdg_kaduhejo', 'Kaduhejo', -6.3340, 106.0740, 'mulus', 'Banjarsari|Bayumundu|Campaka|Ciputri|Kadugemblo|Mandalasari|Palurahan|Saninten|Sukasari|Sukamanah'],
      ['pdg_karangtanjung', 'Karang Tanjung', -6.3080, 106.1350, 'kota', 'Cigadung|Juhut|Kadumerak|Pagadungan'],
      ['pdg_koroncong', 'Koroncong', -6.2880, 106.1420, 'mulus', 'Awilega|Bangkonol|Gerendong|Karangsetra|Koroncong|Pakuluran|Paniis|Pasirjaksa|Pasirkarag|Setrajaya|Sukajaya|Tegalongok'],
      ['pdg_labuan', 'Labuan', -6.3750, 105.8310, 'pesisir', 'Banyubiru|Banyumekar|Caringin|Cigondang|Kalanganyar|Labuan|Rancateureup|Sukamaju|Teluk'],
      ['pdg_majasari', 'Majasari', -6.3180, 106.1050, 'kota', 'Cilaja|Karaton|Pagerbatu|Saruni|Sukaratu'],
      ['pdg_mandalawangi', 'Mandalawangi', -6.3050, 105.9750, 'perbukitan', 'Cikoneng|Curuglemo|Giripawana|Gunungsari|Kurungkambing|Mandalasari|Mandalawangi|Nambo|Nembol|Panjangjaya|Pari|Ramea|Sinarjaya|Sirnagalih|Pandat'],
      ['pdg_mekarjaya', 'Mekar Jaya', -6.3550, 106.0080, 'mulus', 'Kadubelang|Kadujangkung|Medong|Mekarjaya|Pareang|Rancabugel|Sukamulya|Wirasinga'],
      ['pdg_menes', 'Menes', -6.3720, 105.9150, 'mulus', 'Alaswangi|Cigandeng|Cilabanbulan|Kadupayung|Kananga|Menes|Muruy|Purwaraja|Ramaya|Sindangkarya|Sukamanah|Tegalwangi'],
      ['pdg_munjul', 'Munjul', -6.5880, 105.9120, 'rusak', 'Cibitung|Curuglanglang|Gunungbatu|Kotadukuh|Lebak|Munjul|Panacaran|Pasanggrahan|Sukamulya'],
      ['pdg_pagelaran', 'Pagelaran', -6.4180, 105.8450, 'pesisir', 'Bama|Bulagor|Harapankarya|Kartasana|Margagiri|Margasana|Montor|Pagelaran|Senangsari|Sindanglaya|Sukadame|Surianeun|Tegalpapak'],
      ['pdg_panimbang', 'Panimbang', -6.5180, 105.7850, 'pesisir', 'Citeureup|Gombong|Mekarjaya|Mekarsari|Panimbangjaya|Tanjungjaya'],
      ['pdg_patia', 'Patia', -6.4450, 105.8850, 'bergelombang', 'Babakankeusik|Ciawi|Cimoyan|Idaman|Pasirgadung|Patia|Rahayu|Simpangtiga|Surianeun|Turus'],
      ['pdg_picung', 'Picung', -6.4820, 105.9820, 'mulus', 'Bungurcopong|Ciherang|Cililitan|Kadubera|Kadupandak|Kolelet|Pasirpanjang|Pasirsedang|Ganggaeng'],
      ['pdg_pulosari', 'Pulosari', -6.3380, 105.9480, 'perbukitan', 'Banjarnegara|Banjarwangi|Cilentung|Kaduhejo|Karyawangi|Koranji|Sanghiangdengdek|Sukaraja|Sukasari'],
      ['pdg_saketi', 'Saketi', -6.3950, 105.9880, 'mulus', 'Ciandur|Girijaya|Kadudampit|Langensari|Majau|Medalsari|Mekarsari|Parigi|Saketi|Sindanghayu|Sodong|Sukalangu|Talagasari|Wanagiri'],
      ['pdg_sindangresmi', 'Sindangresmi', -6.5180, 105.9080, 'bergelombang', 'Bojongmanik|Campakawarna|Ciodeng|Kadu Malati|Pasirdurung|Pasirlancar|Pasirloa|Pasirtenjo|Sindangresmi'],
      ['pdg_sobang', 'Sobang', -6.5480, 105.8050, 'bergelombang', 'Bojen|Bojenwetan|Cimanis|Kertaraharja|Kutamekar|Pangkalan|Sobang|Teluklada'],
      ['pdg_sukaresmi', 'Sukaresmi', -6.4480, 105.8420, 'pesisir', 'Cibungur|Cikuya|Karyasari|Kubangkampil|Pasirkadu|Perdana|Seuseupan|Sidamukti|Sukaresmi|Weru'],
      ['pdg_sumur', 'Sumur', -6.6650, 105.5850, 'rusak', 'Cigorondong|Kertajaya|Kertamukti|Sumberjaya|Tamanjaya|Tunggaljaya|Ujungjaya']
    ]),

    /* 8. KAB. LEBAK — 28 Kecamatan */
    lebak: bangun(P, 'Kab. Lebak', [
      ['lbk_rangkasbitung', 'Rangkasbitung', -6.3590, 106.2490, 'kota', 'Cijoro Lebak|Cijoro Pasir|Cimangeunteung|Citeras|Jatimulya|Kolelet Wetan|Mekarsari|Muara Ciujung Barat|Muara Ciujung Timur|Nameng|Narimbang Mulia|Pabuaran|Pasir Tanjung|Rangkasbitung Barat|Rangkasbitung Timur|Sukamanah'],
      ['lbk_banjarsari', 'Banjarsari', -6.6250, 106.0350, 'bergelombang', 'Banjarsari|Bendungan|Bojongjuruh|Cibaturkeusik|Cidahu|Cilegong Ilir|Ciruji|Cisampih|Gunungkencana|Jalupang Girang|Kerta|Kertarahayu|Kerta Jaya|Keusik|Kumpay|Labanjaya|Lebakkeusik|Lewiipuh|Tamansari|Umbuljaya'],
      ['lbk_bayah', 'Bayah', -6.9250, 106.2650, 'pesisir', 'Bayah Barat|Bayah Timur|Cidikit|Cimancak|Cisuren|Darmasari|Pasirgombong|Sawarna|Sawarna Timur|Suwakan'],
      ['lbk_bojongmanik', 'Bojongmanik', -6.5650, 106.1050, 'perbukitan', 'Bojongmanik|Cimayang|Harjawana|Kadurahayu|Keboncau|Mekarmanik|Mekarrahayu|Parakanbeusi|Pasirbitung'],
      ['lbk_cibadak', 'Cibadak', -6.3850, 106.2150, 'mulus', 'Asem|Asem Margaluyu|Bojong Leles|Bojongcae|Cibadak|Cimenteng Jaya|Cisangu|Kaduagung Barat|Kaduagung Tengah|Kaduagung Timur|Malabar|Mekar Agung|Panancangan|Pasar Keong|Tambakbaya'],
      ['lbk_cibeber', 'Cibeber', -6.7850, 106.3850, 'tanah', 'Cibeber|Cihambali|Ciherang|Cikadu|Cikotok|Cisungsang|Citorek Barat|Citorek Kidul|Citorek Sabrang|Citorek Tengah|Citorek Timur|Gunungwangun|Hegarmanah|Kujangjaya|Kujangsari|Mekarsari|Neglasari|Sinargalih|Sirnagalih|Situmulya|Sukamulya|Wanasari|Warungbanten'],
      ['lbk_cigemblong', 'Cigemblong', -6.6850, 106.2250, 'rusak', 'Cigemblong|Cikadongdong|Cikaratuan|Cikate|Mugijaya|Peucangpari|Wangunjaya|Cibungur'],
      ['lbk_cihara', 'Cihara', -6.8850, 106.1050, 'pesisir', 'Barunai|Cihara|Ciparahu|Citepuseun|Karangkamulyan|Lebak Peundeuy|Mekarsari|Panyaungan|Pondokpanjang'],
      ['lbk_cijaku', 'Cijaku', -6.7350, 106.0350, 'rusak', 'Ciapus|Cibeureum|Cihujan|Cijaku|Cikaratuan|Cikareo|Cilangkap|Cimenga|Cipalabuh|Kandangsapi|Kapunduhan|Mekarjaya|Sukasenang'],
      ['lbk_cikulur', 'Cikulur', -6.4450, 106.1650, 'mulus', 'Anggalan|Cigoong Selatan|Cigoong Utara|Cikulur|Curugpanjang|Muaradua|Parage|Pasirgintung|Sukadaya|Sukaharja|Sumurbandung|Taman Jaya|Muncangkopong'],
      ['lbk_cileles', 'Cileles', -6.4850, 106.0950, 'bergelombang', 'Banjarsari|Cikareo|Cileles|Cipadang|Daroyon|Gumuz|Kujangsari|Margamulya|Mekarjaya|Parungkujang|Pasindangan|Prabugantungan'],
      ['lbk_cilograng', 'Cilograng', -6.9350, 106.3550, 'perbukitan', 'Cibareno|Cijengkol|Cikamunding|Cikatomas|Cilograng|Cireundeu|Girimukti|Gunungbatu|Lebaktipar|Pasirbungur'],
      ['lbk_cimarga', 'Cimarga', -6.4450, 106.2450, 'bergelombang', 'Cimarga|Girimukti|Gunung Anten|Intenjaya|Jayamanik|Jayasari|Karya Jaya|Margajaya|Margaluyu|Margatirta|Mekarjaya|Mekarmulya|Sangiang Jaya|Sarageni|Sudamanik|Tambak'],
      ['lbk_cipanas', 'Cipanas', -6.5450, 106.3950, 'perbukitan', 'Bintangresmi|Bintangsari|Cipanas|Giriharja|Girilaya|Haurgajrug|Jayapura|Luhurjaya|Malangsari|Pasirhaur|Sipinang|Sukamaju|Sukasari|Talagahiang'],
      ['lbk_cirinten', 'Cirinten', -6.5850, 106.1750, 'rusak', 'Badur|Cempaka|Cibarani|Cirinten|Datarcae|Kadudamas|Karangnunggal|Karoya|Nangerang|Parakanlima'],
      ['lbk_curugbitung', 'Curugbitung', -6.4150, 106.3850, 'mulus', 'Candi|Ciburuy|Cidadap|Cilayang|Cipining|Curugbitung|Guradog|Lebakasih|Mayak|Sekarwangi'],
      ['lbk_gunungkencana', 'Gunungkencana', -6.5550, 106.0550, 'bergelombang', 'Bojongkoneng|Bulakan|Ciakar|Cicaringin|Ciginggang|Cimanyangray|Cisampang|Gunungkencana|Kramatjaya|Sukanegara|Tanjungsari Indah|Keramatjaya'],
      ['lbk_kalanganyar', 'Kalanganyar', -6.3850, 106.2550, 'mulus', 'Aweh|Cikatapis|Cilangkap|Kalanganyar|Pasirkupa|Sangiang Tanjung|Sukamekarsari'],
      ['lbk_lebakgedong', 'Lebakgedong', -6.6150, 106.3750, 'perbukitan', 'Banjarsari|Ciladaeun|Lebakgedong|Lebaksangka|Lebaksitu|Banjar Irigasi'],
      ['lbk_leuwidamar', 'Leuwidamar', -6.5350, 106.2150, 'perbukitan', 'Bojongmenteng|Cibungur|Cisimeut|Cisimeut Raya|Jalupang Mulya|Kanekes|Lebak Parahiang|Leuwidamar|Margawangi|Nayagati|Sangkanwangi|Wantisari'],
      ['lbk_maja', 'Maja', -6.3450, 106.3950, 'mulus', 'Binong|Buyut Mekar|Cilangkap|Curug Badak|Gubugan Cibeureum|Maja|Maja Baru|Mekarsari|Padasuka|Pasir Kecapi|Pasirkembang|Sangiang|Sindangmulya|Tanjungsari'],
      ['lbk_malingping', 'Malingping', -6.7850, 106.0250, 'pesisir', 'Bolang|Cipeundeuy|Cilangkahan|Kersaratu|Malingping Selatan|Malingping Utara|Pagelaran|Rahong|Sangiang|Senanghati|Sukamanah|Sukaraja|Sumberwaras|Kadaleman'],
      ['lbk_muncang', 'Muncang', -6.5550, 106.2950, 'perbukitan', 'Cikarang|Ciminyak|Girijagabaya|Jagaraksa|Leuwicoo|Mekarwangi|Muncang|Pasireurih|Pasirnangka|Sindangwangi|Sukanagara|Tanjungwangi'],
      ['lbk_panggarangan', 'Panggarangan', -6.8950, 106.1950, 'pesisir', 'Cibarengkok|Cimandiri|Gununghaur|Hegarmanah|Jatake|Mekarjaya|Panggarangan|Sindangratu|Situregen|Sogong|Sukajadi'],
      ['lbk_sajira', 'Sajira', -6.4750, 106.3450, 'mulus', 'Bangunmekar|Calungbungur|Ciuyah|Margaluyu|Maraya|Mekarsari|Pajagan|Paja|Parungsari|Sajira|Sajira Mekar|Sindangsari|Sukajaya|Sukamarga|Sukarame'],
      ['lbk_sobang', 'Sobang', -6.6450, 106.3050, 'rusak', 'Ciparasi|Cirompang|Hariang|Majabaru|Sindanglaya|Sobang|Sukajaya|Sukamaju|Sukaresmi|Sinarjaya'],
      ['lbk_wanasalam', 'Wanasalam', -6.8150, 105.9450, 'pesisir', 'Bejod|Cikeusik|Cilangkap|Cipedang|Cipeucang|Cisarap|Karangpamindangan|Katapang|Muara|Parungsari|Sukatani|Wanasalam|Parungpanjang'],
      ['lbk_warunggunung', 'Warunggunung', -6.3550, 106.1850, 'mulus', 'Banjarsari|Baros|Cempaka|Cibuah|Jagabaya|Padasuka|Pasirtangkil|Selaraja|Sindangsari|Sukaraja|Sukarendah|Warunggunung']
    ])
  };

  var PENDUDUK_BANTEN = {
    serang: 735651,
    kabserang: 1689411,
    cilegon: 455621,
    tangerang: 1948540,
    tangsel: 1412360,
    kabtangerang: 3398210,
    pandeglang: 1320890,
    lebak: 1435720
  };

  var KORIDOR_BANTEN = {
    'serang|cilegon': [['serang', 'srg_taktakan'], ['kabserang', 'ksg_kramatwatu'], ['cilegon', 'clg_cibeber'], ['cilegon', 'clg_jombang']],
    'serang|kabserang': [['serang', 'srg_walantaka'], ['kabserang', 'ksg_ciruas']],
    'serang|pandeglang': [['serang', 'srg_cipocok'], ['kabserang', 'ksg_baros'], ['pandeglang', 'pdg_cadasari'], ['pandeglang', 'pdg_pandeglang']],
    'serang|lebak': [['serang', 'srg_curug'], ['kabserang', 'ksg_petir'], ['lebak', 'lbk_warunggunung'], ['lebak', 'lbk_rangkasbitung']],
    'kabserang|kabtangerang': [['kabserang', 'ksg_cikande'], ['kabtangerang', 'ktg_jayanti'], ['kabtangerang', 'ktg_balaraja'], ['kabtangerang', 'ktg_tigaraksa']],
    'kabtangerang|tangerang': [['kabtangerang', 'ktg_cikupa'], ['kabtangerang', 'ktg_curug'], ['tangerang', 'tng_karawaci'], ['tangerang', 'tng_tangerang']],
    'tangerang|tangsel': [['tangerang', 'tng_pinang'], ['tangsel', 'tsl_serpongutara'], ['tangsel', 'tsl_ciputat']],
    'tangerang|jakbar': [['tangerang', 'tng_batuceper'], ['tangerang', 'tng_karangtengah'], ['jakbar', 'jkb_kalideres'], ['jakbar', 'jkb_kembangan']],
    'tangsel|jaksel': [['tangsel', 'tsl_ciputattimur'], ['tangsel', 'tsl_pondokaren'], ['jaksel', 'jks_pesanggrahan'], ['jaksel', 'jks_kebayoranlama']],
    'pandeglang|lebak': [['pandeglang', 'pdg_pandeglang'], ['lebak', 'lbk_warunggunung'], ['lebak', 'lbk_rangkasbitung']]
  };

  var MASJID_BANTEN = {
    srg_kasemen: ['Masjid Agung Banten Lama'],
    srg_serang: ['Masjid Agung Ats-Tsauroh Serang'],
    tng_tangerang: ['Masjid Raya Al-A\'zhom Tangerang'],
    clg_jombang: ['Masjid Agung Nurul Ikhlas Cilegon'],
    pdg_pandeglang: ['Masjid Agung Ar-Rahman Pandeglang'],
    lbk_rangkasbitung: ['Masjid Agung Al-A\'raaf Rangkasbitung']
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('banten', P, BANTEN, KORIDOR_BANTEN, MASJID_BANTEN, { penduduk: PENDUDUK_BANTEN });
  } else {
    g._KK_PENDING_PROV = g._KK_PENDING_PROV || [];
    g._KK_PENDING_PROV.push(['banten', P, BANTEN, KORIDOR_BANTEN, MASJID_BANTEN, { penduduk: PENDUDUK_BANTEN }]);
  }
})(typeof window !== 'undefined' ? window : this);
