/* sumbar.js — Data wilayah LENGKAP Provinsi Sumatera Barat (19 Kab/Kota: 7 Kota, 12 Kabupaten · 179 Kecamatan · seluruh Nagari/Desa/Kelurahan asli + GPS + medan + koridor + masjid ikonik). */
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
  var P = 'Sumatera Barat';

  var DATA = {
    /* 1. Kota Padang (Ibu Kota Provinsi Sumatera Barat) — 11 Kecamatan (104 Kelurahan) */
    padang: bangun(P, 'Kota Padang', [
      ['pdg_padangbarat', 'Padang Barat', -0.9465, 100.3545, 'kota', 'Belakang Tangsi|Berok Nipah|Flamboyan Baru|Kampung Jao|Kampung Pondok|Olo|Padang Pasir|Purus|Rimbo Kaluang|Ujung Gurun'],
      ['pdg_padangtimur', 'Padang Timur', -0.9425, 100.3825, 'kota', 'Andalas|Ganting Parak Gadang|Jati|Jati Baru|Kubu Dalam Parak Karakah|Kubu Marapalam|Parak Gadang Timur|Sawahan|Sawahan Timur|Simpang Haru'],
      ['pdg_padangutara', 'Padang Utara', -0.9165, 100.3545, 'kota', 'Air Tawar Barat|Air Tawar Timur|Alai Parak Kopi|Gunung Pangilun|Lolong Belanti|Ulak Karang Selatan|Ulak Karang Utara'],
      ['pdg_padangselatan', 'Padang Selatan', -0.9685, 100.3625, 'pesisir', 'Air Manis|Alang Laweh|Batang Arau|Belakang Pondok|Bukit Gado-Gado|Mato Aie|Pasa Gadang|Ranah Parak Rumbio|Rawang|Seberang Padang|Seberang Palinggam|Teluk Bayur'],
      ['pdg_kototangah', 'Koto Tangah', -0.8485, 100.3485, 'pesisir', 'Air Pacah|Balai Gadang|Batang Kabung Ganting|Batuang Taba Nan XX|Bungo Pasang|Dadok Tunggul Hitam|Koto Panjang Ikua Koto|Koto Pulai|Lubuk Buaya|Lubuk Minturun|Padang Sarai|Parupuk Tabing|Pasie Nan Tigo'],
      ['pdg_nanggalo', 'Nanggalo', -0.8985, 100.3685, 'kota', 'Gurun Laweh|Kampung Lapai|Kampung Olo|Kurao Pagang|Surau Gadang|Tabing Banda Gadang'],
      ['pdg_kuranji', 'Kuranji', -0.9185, 100.4085, 'mulus', 'Anduring|Ampang|Gunung Sarik|Kalumbuk|Korong Gadang|Kuranji|Lubuk Lintah|Pasar Ambacang|Sungai Sapih'],
      ['pdg_pauh', 'Pauh', -0.9345, 100.4485, 'bukit', 'Binuang Kampuang Dalam|Cupak Tangah|Kapalo Koto|Koto Luar|Lambung Bukit|Limau Manis|Limau Manis Selatan|Piai Tangah|Pisang'],
      ['pdg_lubukbegalung', 'Lubuk Begalung', -0.9745, 100.3985, 'kota', 'Banuaran Nan XX|Batung Taba Nan XX|Cengkeh Nan XX|Gates Nan XX|Gurun Laweh Nan XX|Kampung Baru Nan XX|Kampung Jua Nan XX|Koto Baru Nan XX|Lubuk Begalung Nan XX|Pagambiran Ampalu Nan XX|Pampangan Nan XX|Parak Laweh Pulau Aie Nan XX|Pitameh Tanjung Saba Nan XX|Tanah Sirah Piai Nan XX|Tanjung Aua Nan XX'],
      ['pdg_lubukkilangan', 'Lubuk Kilangan', -0.9585, 100.4645, 'bukit', 'Bandar Buat|Batu Gadang|Beringin|Indarung|Koto Lalang|Padang Besi|Tarantang'],
      ['pdg_bungustelukkabung', 'Bungus Teluk Kabung', -1.0445, 100.4085, 'pesisir', 'Bungus Barat|Bungus Selatan|Bungus Timur|Teluk Kabung Selatan|Teluk Kabung Tengah|Teluk Kabung Utara']
    ]),

    /* 2. Kota Bukittinggi — 3 Kecamatan (24 Kelurahan) */
    bukittinggi: bangun(P, 'Kota Bukittinggi', [
      ['bkt_gugukpanjang', 'Guguk Panjang', -0.3045, 100.3695, 'kota', 'Aur Tajungkang Tengah Sawah|Benteng Pasar Atas|Bukit Apit Puhun|Bukit Cangang Kayu Ramang|Kayu Kubu|Pakan Kurai|Tarok Dipo'],
      ['bkt_mandiangin', 'Mandiangin Koto Selayan', -0.2925, 100.3785, 'kota', 'Campago Guguk Bulek|Campago Ipuh|Garegeh|Koto Selayan|Kubugulaban|Manggis Ganting|Puhun Pintu Kabun|Puhun Tembok|Pulai Anak Air'],
      ['bkt_aurbirugo', 'Aur Birugo Tigo Baleh', -0.3145, 100.3825, 'kota', 'Aur Kuning|Belakang Balok|Birugo|Kubu Tanjung|Ladang Cakiah|Pakan Labuh|Parit Antang|Sapiran']
    ]),

    /* 3. Kota Padang Panjang — 2 Kecamatan (16 Kelurahan) */
    padangpanjang: bangun(P, 'Kota Padang Panjang', [
      ['pdp_barat', 'Padang Panjang Barat', -0.4665, 100.3985, 'kota', 'Balai-Balai|Bukit Surungan|Kampung Manggis|Pasar Baru|Pasar Usang|Silaing Atas|Silaing Bawah|Tanah Hitam'],
      ['pdp_timur', 'Padang Panjang Timur', -0.4645, 100.4225, 'kota', 'Ekor Lubuk|Ganting|Guguk Malintang|Koto Katik|Koto Panjang|Ngalau|Sigando|Tanah Pak Lambik']
    ]),

    /* 4. Kota Payakumbuh — 5 Kecamatan (47 Kelurahan) */
    payakumbuh: bangun(P, 'Kota Payakumbuh', [
      ['pyk_barat', 'Payakumbuh Barat', -0.2225, 100.6265, 'kota', 'Bulakan Balai Kandi|Ibuh|Koto Tangah|Kubu Gadang|Labuh Basilang|Nunang Daya Bangun|Padang Datar Tanah Mati|Padang Tinggi Piliang|Pakan Sinayan|Parak Batuang|Parit Rantang|Payolansek|Subarang Batuang|Talang|Tanjuang Gadang Sungai Pinago|Tanjung Anau|Tigo Koto Diate|Tigo Koto Dibaruah'],
      ['pyk_timur', 'Payakumbuh Timur', -0.2285, 100.6545, 'kota', 'Balai Jaring|Koto Baru|Koto Panjang|Padang Alai Bodi|Padang Karambia|Padang Tangah Payobadar|Padang Tiakar|Sicincin|Tiakar'],
      ['pyk_utara', 'Payakumbuh Utara', -0.2045, 100.6325, 'kota', 'Balai Tongah Koto|Ikua Koto Dibalai|Kapalo Koto Dibalai|Kotokociak Kubu Tapak Rajo|Napar|Ompang Tanah Sirah|Taruko|Taratak Padang Kampuang|Tigo Koto Diate'],
      ['pyk_selatan', 'Payakumbuh Selatan', -0.2545, 100.6245, 'bukit', 'Auria Kuning|Balai Panjang|Kapalo Koto Ampangan|Koto Tuo Limokampuang|Limbukan|Padang Karambia|Sawah Padang'],
      ['pyk_lamposi', 'Lamposi Tigo Nagori', -0.2085, 100.5945, 'mulus', 'Koto Panjang Dalam|Koto Panjang Padang|Padang Sikabu|Parambahan|Sungai Durian|Tanjung Pauh']
    ]),

    /* 5. Kota Solok — 2 Kecamatan (13 Kelurahan) */
    kotasolok: bangun(P, 'Kota Solok', [
      ['slk_lubuksikarah', 'Lubuk Sikarah', -0.7945, 100.6525, 'kota', 'Aro IV Korong|IX Korong|Kampung Jawa|Simpang Rumbio|Sinapa Piliang|Tanah Garam|VI Suku'],
      ['slk_tanjungharapan', 'Tanjung Harapan', -0.7885, 100.6685, 'kota', 'Kampai Tabu Karambia|Koto Panjang|Laing|Nan Balimo|Pasar Pandan Air Mati|Tanjung Paku']
    ]),

    /* 6. Kota Sawahlunto — 4 Kecamatan (37 Desa/Kelurahan) */
    sawahlunto: bangun(P, 'Kota Sawahlunto', [
      ['swl_lembahsegar', 'Lembah Segar', -0.6845, 100.7785, 'kota', 'Air Dingin|Aur Mulyo|Kubu Gadang|Kubu Utara|Kubu Selatan|Lunto Barat|Lunto Timur|Pasar|Pasar Remaja|Tanah Lapang|Tanjung Seri'],
      ['swl_barangin', 'Barangin', -0.6585, 100.7645, 'bukit', 'Balai Batu Sandaran|Durian I|Durian II|Kolok Mudiak|Kolok Nan Tuo|Lubang Panjang|Lumindai|Santur|Saringan|Talago Gunung'],
      ['swl_silungkang', 'Silungkang', -0.7345, 100.7445, 'bukit', 'Muaro Kalaban|Silungkang Duo|Silungkang Oso|Silungkang Tigo|Taratak Bancah'],
      ['swl_talawi', 'Talawi', -0.5945, 100.7645, 'mulus', 'Batu Tanjung|Bukit Gadang|Data Mansiang|Kumbayau|Rantih|Salak|Sijantang Koto|Talawi Hilir|Talawi Mudiak|Tumpuak Tangah|Ujuang Batung']
    ]),

    /* 7. Kota Pariaman — 4 Kecamatan (71 Desa/Kelurahan) */
    pariaman: bangun(P, 'Kota Pariaman', [
      ['prm_tengah', 'Pariaman Tengah', -0.6265, 100.1185, 'kota', 'Alai Gelombang|Cimparuh|Jati Hilir|Jati Mudik|Jalan Baru|Jalan Kereta Api|Jawi-Jawi I|Jawi-Jawi II|Kampung Baru|Kampung Jawa I|Kampung Jawa II|Kampung Perak|Kampung Pondok|Karan Aur|Lohong|Pasir|Pauh Barat|Pauh Timur|Pondok II|Rawang|Tarataik|Ujung Batung'],
      ['prm_utara', 'Pariaman Utara', -0.5885, 100.1045, 'pesisir', 'Ampalu|Apar|Balai Naras|Cubadak Air|Cubadak Air Selatan|Cubadak Air Utara|Manggung|Naras Hilir|Naras I|Padang Birik-Birik|Sikapak Barat|Sikapak Timur|Sintuk|Sungai Rambai|Tanjung Sabar|Tungkal Selatan|Tungkal Utara'],
      ['prm_selatan', 'Pariaman Selatan', -0.6545, 100.1385, 'pesisir', 'Balai Kurai Taji|Batang Tajongkek|Kampung Apar|Marabau|Marunggi|Padang Cakua|Palak Aneh|Pasir Sunur|Pauh Kurai Taji|Punggung Lading|Rambai|Sikabu|Simpang|Sungai Kasai|Taluk|Toboh Palabah'],
      ['prm_timur', 'Pariaman Timur', -0.6145, 100.1585, 'mulus', 'Air Santok|Batang Kabung|Bato|Bungo Tanjung|Cubadak Mentawai|Kajai|Kaluat|Kampung Gadang|Kampung Kandang|Kampung Tangah|Koto Marapak|Pakasai|Sungai Pasak|Sungai Sirah|Talago Sariak']
    ]),

    /* 8. Kab. Agam (Lubuk Basung) — 16 Kecamatan (92 Nagari) */
    agam: bangun(P, 'Kab. Agam', [
      ['agm_lubukbasung', 'Lubuk Basung', -0.3245, 100.0345, 'kota', 'Geragahan|Kampung Pinang|Kampung Tangah|Lubuk Basung|Manggopoh'],
      ['agm_tanjungraya', 'Tanjung Raya', -0.2845, 100.2145, 'danau', 'Bayur|Duo Koto|Koto Gadang Anam Koto|Koto Kaciak|Koto Malintang|Maninjau|Paninggahan|Sungai Batang|Tanjung Sani'],
      ['agm_tanjungmutiara', 'Tanjung Mutiara', -0.3985, 99.9485, 'pesisir', 'Durian Kapeh Darussalam|Tiku Lima Jorong|Tiku Selatan|Tiku Utara'],
      ['agm_matur', 'Matur', -0.2845, 100.2845, 'bukit', 'Lawang|Matua Hilia|Matua Mudiak|Panta Pauh|Parik Panjang|Tigo Balai'],
      ['agm_ivkoto', 'IV Koto', -0.3145, 100.3445, 'bukit', 'Balingka|Guguak Tabek Sarojo|Koto Gadang|Koto Panjang|Koto Tuo|Sianok Anam Suku|Sungai Landia'],
      ['agm_banuhampu', 'Banuhampu', -0.3445, 100.3785, 'bukit', 'Cingkariang|Kubang Putiah|Ladang Laweh|Padang Lua|Pakan Sinayan|Sungai Tanang|Taluak IV Suku'],
      ['agm_sungaipuar', 'Sungai Pua', -0.3545, 100.4185, 'bukit', 'Batagak|Batu Palano|Padang Laweh|Sariak|Sungai Pua'],
      ['agm_ampekangkek', 'Ampek Angkek', -0.3145, 100.4145, 'mulus', 'Ampang Gadang|Balai Gurah|Batu Taba|Biaro Gadang|Lambau|Panampuang|Pasir'],
      ['agm_canduang', 'Canduang', -0.3345, 100.4485, 'bukit', 'Bukik Batabuah|Canduang Koto Laweh|Lasi'],
      ['agm_baso', 'Baso', -0.2945, 100.4745, 'mulus', 'Koto Baru|Koto Gadang|Koto Tinggi|Padang Tarok|Salo|Simarasok|Sungai Cubadak|Tabek Panjang'],
      ['agm_tilatangkamang', 'Tilatang Kamang', -0.2445, 100.3885, 'mulus', 'Gadut|Kapau|Koto Tangah'],
      ['agm_kamangmagek', 'Kamang Magek', -0.2345, 100.4385, 'bukit', 'Kamang Hilir|Kamang Mudiak|Kamang Tangah Anam Suku|Magek|Pauh Kamang Mudiak'],
      ['agm_palupuh', 'Palupuh', -0.1585, 100.3285, 'bukit', 'Koto Rantang|Nan Limo|Nan Tujuah|Pagadih|Pasie Laweh'],
      ['agm_palembayan', 'Palembayan', -0.1685, 100.1485, 'bukit', 'Ampek Koto Palembayan|Baringin|Salareh Aia|Salareh Aia Barat|Salareh Aia Timur|Salareh Aia Utara|Sipinang|Sungai Puar|Tigo Koto Silungkang'],
      ['agm_ampeknagari', 'Ampek Nagari', -0.2285, 100.0945, 'mulus', 'Batu Kambing|Bawan|Sitalang|Sitanang'],
      ['agm_malalak', 'Malalak', -0.3945, 100.2845, 'bukit', 'Malalak Barat|Malalak Selatan|Malalak Timur|Malalak Utara']
    ]),

    /* 9. Kab. Lima Puluh Kota (Sarilamak) — 13 Kecamatan (79 Nagari) */
    limapuluhkota: bangun(P, 'Kab. Lima Puluh Kota', [
      ['lpk_harau', 'Harau', -0.1385, 100.6685, 'kota', 'Batu Balang|Bukik Limbuku|Gurun|Harau|Koto Tuo|Lubuk Batingkok|Pilubang|Sarilamak|Solok Bio-Bio|Taram|Tarantang'],
      ['lpk_suliki', 'Suliki', -0.0985, 100.5385, 'bukit', 'Andiang|Kurai|Limbanang|Sungai Rimbang|Suliki|Tanjuang Bungo'],
      ['lpk_guguak', 'Guguak', -0.1685, 100.5585, 'mulus', 'Guguak VIII Koto|Kubang|Simpang Sugiran|Sungai Talang|VII Koto Talago'],
      ['lpk_payakumbuh', 'Payakumbuh', -0.1885, 100.6385, 'mulus', 'Koto Baru Simalanggang|Koto Tangah Simalanggang|Piobang|Simalanggang|Sungai Beringin|Taeh Baruah|Taeh Bukik'],
      ['lpk_luak', 'Luak', -0.2785, 100.6685, 'mulus', 'Andaleh|Mungo|Sungai Kamuyang|Tanjung Haro Sikabu-Kabu Padang Panjang'],
      ['lpk_larehsagohalaban', 'Lareh Sago Halaban', -0.2945, 100.7245, 'bukit', 'Ampalu|Balai Panjang|Batu Payuang|Bukik Sikumpa|Halaban|Labuh Gunuang|Sitanang|Tanjuang Gadang'],
      ['lpk_situjuhlimonagari', 'Situjuah Limo Nagari', -0.3145, 100.6085, 'bukit', 'Situjuah Banda Dalam|Situjuah Batua|Situjuah Gadang|Situjuah Ladang Laweh|Tungka'],
      ['lpk_akabiluru', 'Akabiluru', -0.2445, 100.5585, 'mulus', 'Batuhampar|Durian Gadang|Koto Tangah Batu Ampa|Pauh Sangik|Sariak Laweh|Suayan|Sungai Balantik'],
      ['lpk_mungka', 'Mungka', -0.1345, 100.5945, 'bukit', 'Jopang Manganti|Mungka|Simpang Kapuak|Sungai Antuan|Talang Maua'],
      ['lpk_bukikbarisan', 'Bukik Barisan', -0.0285, 100.4385, 'bukit', 'Banja Laweh|Baruah Gunuang|Koto Tangah|Maek|Sungai Naniang'],
      ['lpk_gunuangomeh', 'Gunuang Omeh', 0.0185, 100.3885, 'bukit', 'Koto Tinggi|Pandam Gadang|Talang Anau'],
      ['lpk_kapurix', 'Kapur IX', 0.0885, 100.5385, 'bukit', 'Durian Tinggi|Galugua|Koto Bangun|Koto Lamo|Lubuk Alai|Muaro Paiti|Sialang'],
      ['lpk_pangkalan', 'Pangkalan Koto Baru', 0.0785, 100.7285, 'bukit', 'Gunuang Malintang|Koto Alam|Manggilang|Pangkalan|Tanjung Balik|Tanjung Pauh']
    ]),

    /* 10. Kab. Tanah Datar (Batusangkar) — 14 Kecamatan (75 Nagari) */
    tanahdatar: bangun(P, 'Kab. Tanah Datar', [
      ['tnd_limakaum', 'Lima Kaum', -0.4545, 100.5885, 'kota', 'Baringin|Cubadak|Labuh|Lima Kaum|Parambahan'],
      ['tnd_tanjungemas', 'Tanjung Emas', -0.4745, 100.6245, 'kota', 'Koto Tangah|Pagaruyung|Saruaso|Tanjung Barulak'],
      ['tnd_sungaitarab', 'Sungai Tarab', -0.4185, 100.5685, 'mulus', 'Gurun|Koto Baru|Koto Tuo|Kumango|Padang Laweh|Pasie Laweh|Rao-Rao|Simpuruik|Sungai Tarab|Talang Tangah'],
      ['tnd_pariangan', 'Pariangan', -0.4585, 100.5045, 'bukit', 'Batu Basa|Pariangan|Sawah Tangah|Simabur|Sungai Jambu|Tabek'],
      ['tnd_rambatan', 'Rambatan', -0.5045, 100.5485, 'danau', 'Balimbing|III Koto|Padang Magek|Rambatan|Simawang'],
      ['tnd_batipuh', 'Batipuh', -0.5345, 100.4645, 'bukit', 'Andaleh|Batipuah Ateh|Batipuah Baruah|Bungo Tanjuang|Gunuang Rajo|Pitalah|Sabu|Tanjung Barulak'],
      ['tnd_batipuhselatan', 'Batipuh Selatan', -0.5985, 100.4785, 'danau', 'Batu Taba|Guguak Malalo|Padang Laweh Malalo|Sumpur'],
      ['tnd_xkoto', 'X Koto', -0.4145, 100.4185, 'bukit', 'Aie Angek|Jahon|Koto Baru|Koto Laweh|Panyalaian|Paninjauan|Pandai Sikek|Singgalang|Tambangan'],
      ['tnd_salimpaung', 'Salimpaung', -0.3645, 100.5785, 'bukit', 'Lawang Mandahiling|Salimpaung|Situmbuk|Sumanik|Supayang|Tabek Patah'],
      ['tnd_tanjungbaru', 'Tanjung Baru', -0.3445, 100.5485, 'bukit', 'Barulak|Tanjung Alam'],
      ['tnd_sungayang', 'Sungayang', -0.4245, 100.6185, 'bukit', 'Andaleh Baruh Bukik|Minangkabau|Sungai Patai|Sungayang|Tanjung'],
      ['tnd_padangganting', 'Padang Ganting', -0.5145, 100.6745, 'bukit', 'Atar|Padang Ganting'],
      ['tnd_lintaubuo', 'Lintau Buo', -0.4845, 100.7885, 'bukit', 'Buo|Pangian|Taluak|Tigo Jangko'],
      ['tnd_lintaubuoutara', 'Lintau Buo Utara', -0.4245, 100.7685, 'bukit', 'Balai Tangah|Batu Bulek|Lubuk Jantan|Tanjung Bonai|Tepi Selo']
    ]),

    /* 11. Kab. Padang Pariaman (Parit Malintang) — 17 Kecamatan (103 Nagari) */
    padangpariaman: bangun(P, 'Kab. Padang Pariaman', [
      ['ppr_enamlingkung', 'Enam Lingkung', -0.6085, 100.2545, 'kota', 'Gadua|Koto Tinggi|Pakandangan|Parit Malintang|Toboh Ketek'],
      ['ppr_lubukalung', 'Lubuk Alung', -0.6685, 100.2885, 'kota', 'Aie Tajun Lubuk Alung|Balah Hilia|Lubuk Alung|Pasie Laweh|Pungguang Kasiak|Salibutan|Sikabu|Singguliang|Sungai Abang'],
      ['ppr_batanganai', 'Batang Anai', -0.7845, 100.3145, 'pesisir', 'Buayan Lubuk Alung|Kasang|Katapiang|Sungai Buluah|Sungai Buluah Barat|Sungai Buluah Selatan|Sungai Buluah Timur|Sungai Buluah Utara'],
      ['ppr_sintuktoboggadang', 'Sintuk Toboh Gadang', -0.6545, 100.2285, 'mulus', 'Sintuk|Toboh Gadang|Toboh Gadang Barat|Toboh Gadang Selatan|Toboh Gadang Timur'],
      ['ppr_ulakantapakis', 'Ulakan Tapakis', -0.7185, 100.1945, 'pesisir', 'Kampuang Gelapuang Ulakan|Manggopoh Palak Gadang|Padang Toboh Ulakan|Sandik Ulakan|Seulayat Ulakan|Sungai Gimba Ulakan|Tapakis|Ulakan'],
      ['ppr_nansabaris', 'Nan Sabaris', -0.6345, 100.1945, 'pesisir', 'Kampuang Galapuang|Kurai Taji|Kurai Taji Timur|Padang Bintungan|Padang Kandang Pulau Air|Pauh Kambar|Sunua|Sunua Barat|Sunua Tengah'],
      ['ppr_duaxxisik', '2x11 Enam Lingkung', -0.5845, 100.2785, 'mulus', 'Lubuk Pandan|Sicincin|Sungai Asam'],
      ['ppr_duaxxisikkayutanam', '2x11 Kayu Tanam', -0.5445, 100.3345, 'bukit', 'Anduriang|Guguak|Kapalo Hilalang|Kayu Tanam'],
      ['ppr_viiikoto', 'VII Koto Sungai Sarik', -0.5545, 100.2245, 'mulus', 'Ampalu|Balah Aie|Balah Aie Timur|Balah Aie Utara|Bisati|Lareh Nan Panjang|Lareh Nan Panjang Barat|Lareh Nan Panjang Selatan|Lareh Nan Panjang Sungai Sariak|Limpato|Lurah Ampalu|Sungai Sariak'],
      ['ppr_patamuan', 'Patamuan', -0.4945, 100.2445, 'bukit', 'Kampuang Tanjuang|Sungai Durian|Tandikek|Tandikek Barat|Tandikek Selatan|Tandikek Utara'],
      ['ppr_padangsago', 'Padang Sago', -0.5145, 100.1845, 'bukit', 'Batu Kalang|Batu Kalang Utara|Koto Baru|Koto Dalam|Koto Dalam Barat|Koto Dalam Selatan'],
      ['ppr_vktkampungdalam', 'V Koto Kampung Dalam', -0.5345, 100.1445, 'mulus', 'Campago|Campago Barat|Campago Selatan|Sikucur|Sikucur Barat|Sikucur Tengah|Sikucur Timur|Sikucur Utara'],
      ['ppr_vktimur', 'V Koto Timur', -0.4745, 100.1845, 'bukit', 'Gunung Padang Alai|Kudu Ganting|Kudu Ganting Barat|Limau Purut'],
      ['ppr_sungailimau', 'Sungai Limau', -0.5245, 100.0685, 'pesisir', 'Guguak Kuranji Hilir|Kuranji Hilir|Pilubang|Sungai Sirah Kuranji Hulu'],
      ['ppr_batanggasan', 'Batang Gasan', -0.4745, 100.0245, 'pesisir', 'Gasan Gadang|Malai V Suku|Malai V Suku Timur'],
      ['ppr_sungaigeringging', 'Sungai Geringging', -0.4485, 100.0885, 'bukit', 'Batu Gadang Kuranji Hulu|Kuranji Hulu|Malai III Koto|Sungai Sirah Kuranji Hulu'],
      ['ppr_ivkotoaurmalintang', 'IV Koto Aur Malintang', -0.4085, 100.1245, 'bukit', 'III Koto Aur Malintang|III Koto Aur Malintang Selatan|III Koto Aur Malintang Timur|III Koto Aur Malintang Utara|Balai Baiak Malai III Suku']
    ]),

    /* 12. Kab. Pasaman (Lubuk Sikaping) — 12 Kecamatan (62 Nagari) */
    pasaman: bangun(P, 'Kab. Pasaman', [
      ['psm_lubuksikaping', 'Lubuk Sikaping', 0.1325, 100.1685, 'kota', 'Aia Manggih|Aia Manggih Barat|Aia Manggih Selatan|Aia Manggih Utara|Durian Tinggi|Jambak|Pauh|Sundata|Sundata Selatan|Sundata Utara|Tanjung Beringin|Tanjung Beringin Selatan|Tanjung Beringin Utara'],
      ['psm_bonjol', 'Bonjol', -0.0085, 100.2245, 'bukit', 'Ganggo Hilia|Ganggo Mudiak|Koto Kaciak|Koto Kaciak Barat|Limo Koto'],
      ['psm_simpatalahanmati', 'Simpang Alahan Mati', -0.0585, 100.1685, 'bukit', 'Alahan Mati|Alahan Mati Hilia|Simpang|Simpang Utara'],
      ['psm_tigoniagari', 'Tigo Nagari', -0.0745, 100.0485, 'bukit', 'Binjai|Ladang Panjang|Ladang Panjang Barat|Malampah|Malampah Barat'],
      ['psm_panti', 'Panti', 0.3445, 100.0485, 'mulus', 'Panti|Panti Selatan|Panti Timur|Panti Utara'],
      ['psm_duokoto', 'Duo Koto', 0.2585, 99.9685, 'bukit', 'Cubadak|Cubadak Barat|Cubadak Tengah|Cubadak Timur|Simpang Tonang|Simpang Tonang Selatan|Simpang Tonang Utara'],
      ['psm_rao', 'Rao', 0.5485, 99.9885, 'mulus', 'Padang Mantinggi|Padang Mantinggi Utara|Tarung-Tarung|Tarung-Tarung Selatan|Tarung-Tarung Utara'],
      ['psm_raoselatan', 'Rao Selatan', 0.4945, 100.0185, 'bukit', 'Lansek Kadok|Lansek Kadok Barat|Lubuk Layang|Tanjung Betung|Tanjung Betung Timur|Tanjung Betung Utara'],
      ['psm_raoutara', 'Rao Utara', 0.6245, 100.0485, 'bukit', 'Koto Nopan|Koto Rajo|Languang'],
      ['psm_mapattunggul', 'Mapat Tunggul', 0.3685, 100.1945, 'bukit', 'Lubuk Gadang|Muara Tais|Pintu Padang'],
      ['psm_mapattunggulselatan', 'Mapat Tunggul Selatan', 0.2485, 100.2445, 'bukit', 'Muaro Sungai Lolo|Silayang'],
      ['psm_padanggelugur', 'Padang Gelugur', 0.4245, 100.0045, 'bukit', 'Bahagia Padang Gelugur|Padang Gelugur|Sitombol Padang Gelugur|Sontang Cubadak']
    ]),
    /* 13. Kab. Pasaman Barat (Simpang Ampek) — 11 Kecamatan */
    pasamanbarat: bangun(P, 'Kab. Pasaman Barat', [
      ['psb_pasaman', 'Pasaman', 0.0885, 99.8185, 'kota', 'Aia Gadang|Aia Gadang Barat|Aia Gadang Timur|Aua Kuniang|Lingkuang Aua|Lingkuang Aua Bandarejo|Lingkuang Aua Barat|Lingkuang Aua Baru|Lingkuang Aua Hilia|Lingkuang Aua Jambak|Lingkuang Aua Koto Dalam|Lingkuang Aua Timur|Pinagar|Sukomananti Aua Kuniang'],
      ['psb_talamau', 'Talamau', 0.1945, 99.9445, 'bukit', 'Kajai|Kajai Selatan|Sinuruik|Sungai Janiah Talu|Tabek Sirah Talu|Talu|Tinggam Harapan'],
      ['psb_kinali', 'Kinali', -0.0545, 99.8985, 'mulus', 'Ampek Koto|Ampek Koto Barat|Anam Koto Selatan|Anam Koto Utara|Bandua Balai|Bunuik|Katiagan|Kinali|Langgam Saiyo|Langgam Sepakat|Limau Purut|Mudiak Labuah|Sigunanti|Tandikek|Tiga Sepakat'],
      ['psb_luhaknanduo', 'Luhak Nan Duo', 0.0445, 99.7885, 'mulus', 'Giri Maju|Jambak Selatan|Kapa|Koto Baru|Mahakarya|Ophir|Pujirahayu|Sariak|Sungai Talang'],
      ['psb_sasakranahpasisie', 'Sasak Ranah Pasisie', -0.0185, 99.6485, 'pesisir', 'Maligi|Padang Harapan|Ranah Pasisie|Sasak'],
      ['psb_sungaiaur', 'Sungai Aur', 0.2145, 99.6245, 'mulus', 'Aua Serumpun|Kasik Putih Sungai Tanang|Ranah Air Haji|Ranah Malintang|Salingka Muaro|Sikilang Sungai Aur Selatan|Sungai Aur'],
      ['psb_lembahmelintang', 'Lembah Melintang', 0.2385, 99.5145, 'mulus', 'Brastagi Ujung Gading|Koto Gunung Ujung Gading|Koto Sawah Ujung Gading|Kuamang Alai Ujung Gading|Salido Saroha Ujung Gading|Situak Ujung Gading|Taluak Ambun Ujung Gading|Tampuniak Ujung Gading|Ujung Gading'],
      ['psb_gunungtuleh', 'Gunung Tuleh', 0.2785, 99.7545, 'bukit', 'Bahoras|Muaro Kiawai|Muaro Kiawai Barat|Muaro Kiawai Hilir|Rabi Jonggor|Ranah Sungai Magelang|Seberang Kenaikan'],
      ['psb_koto_balingka', 'Koto Balingka', 0.2585, 99.4345, 'bukit', 'Koto Nan Dua|Koto Tangah|Koto Tuo|Pamatang Panjang|Parit|Ranah Koto Tinggi'],
      ['psb_sungaiberemas', 'Sungai Beremas', 0.2045, 99.3885, 'pesisir', 'Aia Bangih|Ranah Batahan Selatan|Air Bangis'],
      ['psb_ranahbatahan', 'Ranah Batahan', 0.3485, 99.4685, 'bukit', 'Batahan|Batahan Barat|Batahan Selatan|Batahan Tengah|Batahan Utara|Desa Baru|Desa Baru Barat|Silaping']
    ]),

    /* 14. Kab. Pesisir Selatan (Painan) — 15 Kecamatan */
    pesisirselatan: bangun(P, 'Kab. Pesisir Selatan', [
      ['pss_ivjurai', 'IV Jurai', -1.3485, 100.5785, 'kota', 'Ampang Tareh Lumpo|Ampuan Lumpo|Balai Sinayan Lumpo|Batu Kunik Lumpo|Bukik Kaciak Lumpo|Bungo Pasang Salido|Gunung Bungkuak Lumpo|Koto Rawang|Limau Gadang Lumpo|Lumpo|Painan|Painan Selatan|Painan Timur|Sago Salido|Salido|Salido Sari Bulan|Sungai Gayo Lumpo|Sungai Sariak Lumpo|Tambang|Taratak Tangah Lumpo'],
      ['pss_batangkapas', 'Batang Kapas', -1.4545, 100.6285, 'pesisir', 'IV Koto Hilie|IV Koto Mudiek|Koto Nan Duo IV Koto Hilie|Koto Nan Tigo IV Koto Hilie|Sungai Nyalo IV Koto Mudiek|Taluak|Taluak Tigo Sakato|Teratak Tempatih IV Koto Mudiek|Tuik IV Koto Mudiek'],
      ['pss_sutera', 'Sutera', -1.5945, 100.6685, 'pesisir', 'Amping Parak|Amping Parak Timur|Aur Duri Surantih|Ganting Mudiak Selatan Surantih|Ganting Mudiak Utara Surantih|Koto Nan Tigo Selatan Surantih|Koto Nan Tigo Utara Surantih|Koto Taratak|Lansano Taratak|Rawang Gunung Malelo Surantih|Surantih|Taratak'],
      ['pss_lengayang', 'Lengayang', -1.7245, 100.7585, 'pesisir', 'Kambang|Kambang Barat|Kambang Timur|Kambang Utara|Lakitan|Lakitan Selatan|Lakitan Tengah|Lakitan Timur|Lakitan Utara'],
      ['pss_ranahpesisir', 'Ranah Pesisir', -1.8545, 100.8485, 'pesisir', 'Koto VIII Pelangai|Nyiur Melambai Pelangai|Pasar Baru Pelangai|Pasir Pelangai|Pelangai|Pelangai Gadang|Pelangai Kaciak|Sungai Liku Pelangai|Sungai Tunu|Sungai Tunu Barat|Sungai Tunu Utara'],
      ['pss_linggosaribaganti', 'Linggo Sari Baganti', -1.9485, 100.8985, 'pesisir', 'Air Haji|Air Haji Barat|Air Haji Tengah|Air Haji Tenggara|Lagan Hilir Punggasan|Lagan Mudik Punggasan|Muara Kandis Punggasan|Muara Sakai Indah Punggasan|Padang XI Punggasan|Pasar Bukit Air Haji|Pasar Lama Muara Air Haji|Punggasan|Punggasan Timur|Punggasan Utara|Rantau Simalenang Air Haji|Sungai Sirah Air Haji'],
      ['pss_pancungsoal', 'Pancung Soal', -2.0685, 100.9945, 'mulus', 'Inderapura|Inderapura Barat|Inderapura Selatan|Inderapura Tengah|Kudo-Kudo Inderapura|Muaro Sakai Inderapura|Simpang Lama Inderapura|Tiga Sepakat Inderapura|Tluk Amplu Inderapura'],
      ['pss_basaampekbalaith', 'Basa Ampek Balai Tapan', -2.1385, 101.0745, 'mulus', 'Ampang Tulak Tapan|Batang Arah Tapan|Batang Betung Tapan|Bukit Buai Tapan|Dusun Baru Tapan|Koto Anau Tapan|Pasar Tapan|Riak Danau Tapan|Tanjung Pondok Tapan|Tapan'],
      ['pss_ranahampekhulu', 'Ranah Ampek Hulu Tapan', -2.1485, 101.1385, 'bukit', 'Binjai Tapan|Kampung Tengah Tapan|Kubu Tapan|Limau Purut Tapan|Simpang Gunung Tapan|Sungai Gambir Sako Tapan|Sungai Pinang Tapan|Talang Balarik Tapan|Talang Koto Pulai Tapan|Tebing Tinggi Tapan'],
      ['pss_lunang', 'Lunang', -2.2385, 101.0945, 'mulus', 'Lunang|Lunang Barat|Lunang Dua|Lunang Satu|Lunang Selatan|Lunang Tengah|Lunang Tiga|Lunang Utara|Pondok Parian Lunang|Sindang Lunang'],
      ['pss_silaut', 'Silaut', -2.3545, 101.1485, 'pesisir', 'Air Hitam|Durian Seribu|Lubuk Bunta|Pasir Binjai|Sambungo|Silaut|Sungai Pulai|Sungai Sarik|Sungai Sirah|Talang Binjai'],
      ['pss_kotoxipasang', 'Koto XI Tarusan', -1.2145, 100.4945, 'pesisir', 'Ampang Pulai|Barung-Barung Balantai|Barung-Barung Balantai Selatan|Barung-Barung Balantai Tengah|Barung-Barung Balantai Timur|Batu Hampa|Batu Hampa Selatan|Carocok Anau Ampang Pulai|Duku|Duku Utara|Jinang Kampung Pansur Ampang Pulai|Kampung Baru Korong Nan Ampek|Kapuh|Kapuh Utara|Mandeh|Nanggalo|Pulau Karam Ampang Pulai|Setara Nanggalo|Siguntur|Siguntur Tua|Sungai Nyalo Mudiak Aia|Sungai Pinang|Tarusan'],
      ['pss_bayang', 'Bayang', -1.2585, 100.5585, 'mulus', 'Api-Api Pasar Baru|Asam Kamba Pasar Baru|Aur Begalung Talaok|Gurun Panjang|Gurun Panjang Barat|Gurun Panjang Selatan|Gurun Panjang Utara|Kapeh Panji Jaya Talaok|Kapelgam Koto Berapak|Kapujan Koto Berapak|Koto Baru Koto Berapak|Koto Berapak|Kubu Tapan|Pasar Baru|Sawah Laweh Pasar Baru|Talaok|Tanjung Durian Pasar Baru'],
      ['pss_bayangutara', 'IV Nagari Bayang Utara', -1.1685, 100.6245, 'bukit', 'Koto Ranah|Limau Gadang Pancung Taba|Muaro Aie|Pancuang Taba|Puluik-Puluik|Puluik-Puluik Selatan'],
      ['pss_airpura', 'Airpura', -2.0185, 100.9285, 'pesisir', 'Damas Makmur Inderapura|Inderapura Timur|Inderapura Utara|Lalang Panjang Inderapura|Lubuk Betung Inderapura|Muara Inderapura|Palokan Inderapura|Pulau Rajo Inderapura|Tanah Bakali Inderapura|Tluk Kualo Inderapura']
    ]),

    /* 15. Kab. Solok (Arosuka) — 14 Kecamatan (74 Nagari) */
    solok: bangun(P, 'Kab. Solok', [
      ['slk_gunungtalang', 'Gunung Talang', -0.9445, 100.6385, 'kota', 'Aie Batumbuak|Batang Barus|Cupak|Jawi-Jawi|Koto Gadang Guguak|Koto Gaek Guguak|Sungai Janiah|Talang'],
      ['slk_lembahgumanti', 'Lembah Gumanti', -1.0745, 100.7845, 'danau', 'Aie Dingin|Alahan Panjang|Salimpat|Sungai Nanam'],
      ['slk_pantaicermin', 'Pantai Cermin', -1.2145, 100.8845, 'bukit', 'Lolo|Surian'],
      ['slk_lembangjaya', 'Lembang Jaya', -0.9985, 100.7145, 'bukit', 'Batu Bajanjang|Batu Banyak|Koto Anau|Koto Laweh|Limau Lunggo|Salayo Tanang Bukit Sileh'],
      ['slk_payungsekaki', 'Payung Sekaki', -0.9245, 100.8485, 'bukit', 'Aie Luo|Sirukam|Supayang'],
      ['slk_bukitsundi', 'Bukit Sundi', -0.8585, 100.6985, 'bukit', 'Bukik Tandang|Dilam|Kinari|Muaro Paneh|Parambahan'],
      ['slk_ixkotosungailasi', 'IX Koto Sungai Lasi', -0.7885, 100.7285, 'bukit', 'Bukik Bais|Guguak Sarai|Indudur|Koto Laweh|Pianggu|Siaro-Aro|Sungai Durian|Sungai Jambur|Tarung-Tarung'],
      ['slk_kubung', 'Kubung', -0.7985, 100.6345, 'kota', 'Gantuang Ciri|Gauang|Koto Baru|Koto Hilalang|Panyakalan|Salayo|Saok Laweh|Tanjung Bingkuang'],
      ['slk_xkotosingkarak', 'X Koto Singkarak', -0.6945, 100.5885, 'danau', 'Aripan|Kacang|Koto Sani|Saning Baka|Singkarak|Sumani|Tanjung Alai|Tikala'],
      ['slk_xkotodiatas', 'X Koto Diatas', -0.6245, 100.6385, 'bukit', 'Bukit Kanduang|Katialo|Kuncir|Labuah Panjang|Paninggahan|Pasilihan|Sibarambang|Sulit Air|Tanjung Balik'],
      ['slk_junjungsirih', 'Junjung Sirih', -0.6345, 100.5185, 'danau', 'Muaro Pingai|Paninggahan'],
      ['slk_danaukembar', 'Danau Kembar', -1.0385, 100.7085, 'danau', 'Kampung Batu Dalam|Simpang Tanjung Nan IV'],
      ['slk_hiliran_gumanti', 'Hiliran Gumanti', -1.0445, 100.9045, 'bukit', 'Sariak Alahan Tigo|Sungai Abu|Talang Babungo'],
      ['slk_tigolurah', 'Tigo Lurah', -0.9445, 100.9445, 'bukit', 'Batu Bajanjang|Garabak Data|Rangkiang Luluih|Simanau|Tanjung Balik Sumiso']
    ]),

    /* 16. Kab. Solok Selatan (Padang Aro) — 7 Kecamatan (39 Nagari) */
    solokselatan: bangun(P, 'Kab. Solok Selatan', [
      ['sls_sangir', 'Sangir', -1.5645, 101.2885, 'kota', 'Lubuk Gadang|Lubuk Gadang Selatan|Lubuk Gadang Timur|Lubuk Gadang Utara'],
      ['sls_sungaipagu', 'Sungai Pagu', -1.4845, 101.0745, 'kota', 'Bomas|Koto Baru|Pasar Muara Labuh|Pasir Talang|Pasir Talang Barat|Pasir Talang Selatan|Pasir Talang Timur|Pulai|Sako Pasir Talang|Sako Selatan Pasir Talang|Sako Utara Pasir Talang'],
      ['sls_kotoparikkotodiateh', 'Koto Parik Gadang Diateh', -1.4045, 101.0285, 'bukit', 'Pakan Rabaa|Pakan Rabaa Tengah|Pakan Rabaa Timur|Pakan Rabaa Utara'],
      ['sls_pauhduo', 'Pauh Duo', -1.5545, 101.1485, 'bukit', 'Alam Pauh Duo|Kapau Alam Pauh Duo|Luak Kapau Alam Pauh Duo|Pauh Duo Nan Batigo'],
      ['sls_sangirjujuan', 'Sangir Jujuan', -1.4485, 101.3685, 'bukit', 'Bidar Alam|Lubuk Malako|Padang Air Dingin|Padang Ganting|Padang Limau Sundai'],
      ['sls_sangirbatanghari', 'Sangir Batang Hari', -1.3685, 101.4485, 'mulus', 'Abai|Dusun Tangah|Lubuk Ulang Aling|Lubuk Ulang Aling Selatan|Lubuk Ulang Aling Tengah|Ranah Pantai Cermin|Sitapus'],
      ['sls_sangirbalaiganggo', 'Sangir Balai Janggo', -1.5445, 101.4385, 'bukit', 'Sungai Kunyit|Sungai Kunyit Barat|Talao Sungai Kunyit|Talunan Maju']
    ]),

    /* 17. Kab. Sijunjung (Muaro Sijunjung) — 8 Kecamatan (61 Nagari) */
    sijunjung: bangun(P, 'Kab. Sijunjung', [
      ['sjj_sijunjung', 'Sijunjung', -0.6885, 100.9745, 'kota', 'Aie Angek|Durian Gadang|Kandang Baru|Muaro|Padang Laweh|Paru|Pematang Panjang|Sijunjung|Silokek|Solok Amba'],
      ['sjj_kotovii', 'Koto VII', -0.6545, 100.8945, 'mulus', 'Bukit Bual|Guguk|Limau Sundai|Padang Laweh|Padang Laweh Selatan|Palaluar|Tanjung'],
      ['sjj_ivnagari', 'IV Nagari', -0.6945, 100.8585, 'mulus', 'Koto Baru|Koto Tuo|Muaro Bodi|Mundam Sakti|Palangki'],
      ['sjj_kupitan', 'Kupitan', -0.6485, 100.8345, 'mulus', 'Batu Manjulur|Desa Kampung Baru|Padang Sibusuk|Pamuatan'],
      ['sjj_tanjunggadang', 'Tanjung Gadang', -0.7885, 101.0745, 'mulus', 'Langki|Pulasan|Sibakur|Sinyamu|Tanjung Gadang|Tanjung Lolo|Taratak Baru|Taratak Baru Utara|Timbulun'],
      ['sjj_lubuktarok', 'Lubuk Tarok', -0.7585, 100.9185, 'bukit', 'Buluah Kasok|Kampung Dalam|Lalan|Latang|Lubuk Tarok|Silongo'],
      ['sjj_kamangbaru', 'Kamang Baru', -0.9245, 101.3485, 'mulus', 'Aie Amo|Kamang|Kunangan Parik Rantang|Lubuk Tarantang|Maloro|Muaro Takung|Padang Tarok|Siaur|Sungai Batuang|Sungai Lansek|Tanjung Kaliang'],
      ['sjj_sumpurkudus', 'Sumpur Kudus', -0.5045, 100.9145, 'bukit', 'Kumanis|Mangganti|Silantai|Sisawah|Sumpur Kudus|Sumpur Kudus Selatan|Tamparungo|Tanjung Bonai Aur|Tanjung Bonai Aur Selatan|Tanjung Labuah|Unggan']
    ]),

    /* 18. Kab. Dharmasraya (Pulau Punjung) — 11 Kecamatan (52 Nagari) */
    dharmasraya: bangun(P, 'Kab. Dharmasraya', [
      ['dhr_pulaupunjung', 'Pulau Punjung', -0.9745, 101.5145, 'kota', 'Empat Koto Pulau Punjung|Gunung Selasih|Sikabau|Sungai Dareh|Sungai Kambut|Tebing Tinggi'],
      ['dhr_sitiung', 'Sitiung', -1.0445, 101.5945, 'mulus', 'Gunung Medan|Siguntur|Sitiung|Sungai Duo'],
      ['dhr_kotobaru', 'Koto Baru', -1.0645, 101.7085, 'mulus', 'Ampang Kuranji|Koto Baru|Koto Padang|Sialang Gaung'],
      ['dhr_sungairumbai', 'Sungai Rumbai', -1.1645, 101.7245, 'mulus', 'Kurnia Koto Salak|Kurnia Selatan|Sungai Rumbai|Sungai Rumbai Timur'],
      ['dhr_timpeh', 'Timpeh', -0.8985, 101.6685, 'mulus', 'Panyubarangan|Ranah Palabi|Tabek|Tarantang Tinggi|Timpeh'],
      ['dhr_kotobesar', 'Koto Besar', -1.0285, 101.8185, 'mulus', 'Abai Siat|Bonjol|Koto Besar|Koto Gadang|Koto Laweh|Koto Ranah|Koto Tinggi'],
      ['dhr_tiukum', 'Tiumang', -1.0945, 101.6385, 'mulus', 'Koto Beringin|Sipangkur|Sungai Langkok|Tiumang'],
      ['dhr_padanglaweh', 'Padang Laweh', -0.9685, 101.7345, 'mulus', 'Batu Rijal|Muaro Sopan|Padang Laweh|Sopan Jaya'],
      ['dhr_sembilankoto', 'Sembilan Koto', -0.9345, 101.4145, 'bukit', 'Banai|Koto Nan Empat Dibawuah|Lubuk Karak|Silago'],
      ['dhr_asamjujuhan', 'Asam Jujuhan', -1.2645, 101.5845, 'bukit', 'Alahan Nan Tigo|Lubuk Besar|Sinamar|Sungai Limau|Tanjung Alam'],
      ['dhr_kotossalak', 'Koto Salak', -1.1245, 101.6785, 'mulus', 'Ampalu|Koto Salak|Padukuan|Pulau Mainan|Simalidu']
    ]),

    /* 19. Kab. Kepulauan Mentawai (Tuapejat) — 10 Kecamatan (43 Desa, Kepulauan!) */
    mentawai: bangun(P, 'Kab. Kepulauan Mentawai', [
      ['mtw_siporautara', 'Sipora Utara', -2.0245, 99.5845, 'pesisir', 'Betumonga|Bukit Pamewa|Goiso\'oinan|Sido Makmur|Sipora Jaya|Tuapejat', true],
      ['mtw_siporaselatan', 'Sipora Selatan', -2.2385, 99.7285, 'pesisir', 'Beriulou|Bosua|Mara|Matobe|Nemnemleleu|Saureinu|Sioban', true],
      ['mtw_siberutselatan', 'Siberut Selatan', -1.5845, 99.1945, 'pesisir', 'Maileppet|Matotonan|Muara Siberut|Muntei|Madobag', true],
      ['mtw_siberututara', 'Siberut Utara', -1.1245, 98.9645, 'pesisir', 'Bojakan|Monganpoula|Muara Sikabaluan|Sirilogui|Sotboyak|Malancan', true],
      ['mtw_siberutbarat', 'Siberut Barat', -1.1985, 98.7185, 'pesisir', 'Simalegi|Simatalu|Sigapokna', true],
      ['mtw_siberutbaratdaya', 'Siberut Barat Daya', -1.5245, 98.8685, 'pesisir', 'Katurei|Pasakiat Taileleu|Sagulubbek', true],
      ['mtw_siberuttengah', 'Siberut Tengah', -1.3685, 99.1045, 'bukit', 'Cimpungan|Saibi Samukop|Saliguma', true],
      ['mtw_pagaiutara', 'Pagai Utara', -2.6185, 100.0685, 'pesisir', 'Betumonga|Saumanganya|Silabu', true],
      ['mtw_sikakap', 'Sikakap', -2.7685, 100.2145, 'pesisir', 'Matobe|Sikakap|Taikako', true],
      ['mtw_pagaiselatan', 'Pagai Selatan', -3.0285, 100.3885, 'pesisir', 'Bulasat|Makalo|Malakopa|Sinaka', true]
    ])
  };

  var PENDUDUK = {
    padang: 942938,
    bukittinggi: 138534,
    padangpanjang: 61075,
    payakumbuh: 144830,
    kotasolok: 77842,
    sawahlunto: 67746,
    pariaman: 98284,
    agam: 549210,
    limapuluhkota: 396420,
    tanahdatar: 382450,
    padangpariaman: 448215,
    pasaman: 309840,
    pasamanbarat: 448910,
    pesisirselatan: 528410,
    solok: 404620,
    solokselatan: 192410,
    sijunjung: 244320,
    dharmasraya: 239840,
    mentawai: 92415
  };

  var KORIDOR = {
    'padang|padangpariaman': [['padang', 'pdg_kototangah'], ['padangpariaman', 'ppr_batanganai'], ['padangpariaman', 'ppr_lubukalung'], ['padangpariaman', 'ppr_enamlingkung']],
    'padangpariaman|pariaman': [['padangpariaman', 'ppr_nansabaris'], ['pariaman', 'prm_tengah']],
    'padangpariaman|padangpanjang': [['padangpariaman', 'ppr_duaxxisikkayutanam'], ['tanahdatar', 'tnd_xkoto'], ['padangpanjang', 'pdp_barat']],
    'padangpariaman|agam': [['padangpariaman', 'ppr_sungailimau'], ['agam', 'agm_tanjungmutiara'], ['agam', 'agm_lubukbasung']],
    'padangpanjang|bukittinggi': [['padangpanjang', 'pdp_timur'], ['tanahdatar', 'tnd_xkoto'], ['agam', 'agm_banuhampu'], ['bukittinggi', 'bkt_aurbirugo']],
    'padangpanjang|tanahdatar': [['padangpanjang', 'pdp_timur'], ['tanahdatar', 'tnd_batipuh'], ['tanahdatar', 'tnd_limakaum']],
    'padangpanjang|kotasolok': [['padangpanjang', 'pdp_timur'], ['tanahdatar', 'tnd_batipuhselatan'], ['solok', 'slk_xkotosingkarak'], ['kotasolok', 'slk_lubuksikarah']],
    'bukittinggi|agam': [['bukittinggi', 'bkt_gugukpanjang'], ['agam', 'agm_ivkoto'], ['agam', 'agm_matur'], ['agam', 'agm_tanjungraya'], ['agam', 'agm_lubukbasung']],
    'bukittinggi|tanahdatar': [['bukittinggi', 'bkt_aurbirugo'], ['agam', 'agm_baso'], ['tanahdatar', 'tnd_tanjungbaru'], ['tanahdatar', 'tnd_sungaitarab'], ['tanahdatar', 'tnd_limakaum']],
    'bukittinggi|payakumbuh': [['bukittinggi', 'bkt_aurbirugo'], ['agam', 'agm_baso'], ['limapuluhkota', 'lpk_akabiluru'], ['payakumbuh', 'pyk_barat']],
    'bukittinggi|pasaman': [['bukittinggi', 'bkt_mandiangin'], ['agam', 'agm_tilatangkamang'], ['agam', 'agm_palupuh'], ['pasaman', 'psm_bonjol'], ['pasaman', 'psm_lubuksikaping']],
    'agam|pasamanbarat': [['agam', 'agm_ampeknagari'], ['pasamanbarat', 'psb_kinali'], ['pasamanbarat', 'psb_pasaman']],
    'pasaman|pasamanbarat': [['pasaman', 'psm_lubuksikaping'], ['pasamanbarat', 'psb_talamau'], ['pasamanbarat', 'psb_pasaman']],
    'payakumbuh|limapuluhkota': [['payakumbuh', 'pyk_timur'], ['limapuluhkota', 'lpk_harau']],
    'tanahdatar|sawahlunto': [['tanahdatar', 'tnd_tanjungemas'], ['tanahdatar', 'tnd_padangganting'], ['sawahlunto', 'swl_talawi'], ['sawahlunto', 'swl_lembahsegar']],
    'padang|solok': [['padang', 'pdg_lubukkilangan'], ['solok', 'slk_gunungtalang']],
    'solok|kotasolok': [['solok', 'slk_kubung'], ['kotasolok', 'slk_lubuksikarah']],
    'kotasolok|sawahlunto': [['kotasolok', 'slk_tanjungharapan'], ['solok', 'slk_ixkotosungailasi'], ['sawahlunto', 'swl_silungkang'], ['sawahlunto', 'swl_lembahsegar']],
    'kotasolok|sijunjung': [['kotasolok', 'slk_tanjungharapan'], ['sawahlunto', 'swl_silungkang'], ['sijunjung', 'sjj_kupitan'], ['sijunjung', 'sjj_ivnagari'], ['sijunjung', 'sjj_sijunjung']],
    'sawahlunto|sijunjung': [['sawahlunto', 'swl_silungkang'], ['sijunjung', 'sjj_kotovii'], ['sijunjung', 'sjj_sijunjung']],
    'sijunjung|dharmasraya': [['sijunjung', 'sjj_tanjunggadang'], ['sijunjung', 'sjj_kamangbaru'], ['dharmasraya', 'dhr_pulaupunjung']],
    'solok|solokselatan': [['solok', 'slk_lembahgumanti'], ['solok', 'slk_pantaicermin'], ['solokselatan', 'sls_kotoparikkotodiateh'], ['solokselatan', 'sls_sungaipagu'], ['solokselatan', 'sls_sangir']],
    'padang|pesisirselatan': [['padang', 'pdg_bungustelukkabung'], ['pesisirselatan', 'pss_kotoxipasang'], ['pesisirselatan', 'pss_bayang'], ['pesisirselatan', 'pss_ivjurai']],
    'padang|mentawai': [['padang', 'pdg_padangselatan'], ['mentawai', 'mtw_siporautara']]
  };

  var MASJID = {
    pdg_padangutara: ['Masjid Raya Syekh Ahmad Khatib Al-Minangkabawi Sumatera Barat'],
    pdg_padangtimur: ['Masjid Raya Ganting Padang'],
    bkt_gugukpanjang: ['Masjid Jamik Surau Gadang Bukittinggi', 'Masjid Raya Pasar Atas'],
    pdp_barat: ['Masjid Agung As-Syuhada Padang Panjang'],
    pyk_barat: ['Masjid Agung Islamic Center Payakumbuh'],
    slk_lubuksikarah: ['Masjid Agung Al-Muhsinin Kota Solok'],
    swl_lembahsegar: ['Masjid Agung Nurul Islam Sawahlunto'],
    prm_tengah: ['Masjid Raya Pariaman'],
    agm_lubukbasung: ['Masjid Agung Nurul Falah Lubuk Basung'],
    lpk_harau: ['Masjid Raya Sarilamak'],
    tnd_tanjungemas: ['Masjid Agung Ihsan Batusangkar'],
    ppr_enamlingkung: ['Masjid Raya Parit Malintang'],
    psm_lubuksikaping: ['Masjid Agung Al-Muttaqin Lubuk Sikaping'],
    psb_pasaman: ['Masjid Agung Baitul Ilmi Simpang Ampek'],
    pss_ivjurai: ['Masjid Terapung Samudera Ilahi Carocok Painan'],
    slk_gunungtalang: ['Masjid Agung Darussalam Arosuka'],
    sls_sungaipagu: ['Masjid Agung Muara Labuh'],
    sjj_sijunjung: ['Masjid Agung Istiqlal Muaro Sijunjung'],
    dhr_pulaupunjung: ['Masjid Agung Babussalam Dharmasraya'],
    mtw_siporautara: ['Masjid Besar Al-Mujahidin Tuapejat']
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('sumbar', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g._KK_PENDING_PROV = g._KK_PENDING_PROV || [];
    g._KK_PENDING_PROV.push(['sumbar', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK }]);
  }
})(typeof window !== 'undefined' ? window : this);
