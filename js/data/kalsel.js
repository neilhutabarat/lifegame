/* kalsel.js — Data DASAR Provinsi Kalimantan Selatan (2 kota · 11 kabupaten · ±156 kecamatan + GPS perkiraan + medan jalan + koridor Trans-Kalsel + masjid + kuliner).
   Status: kerangka. Daftar kecamatan mengikuti pembagian wilayah yang umum dikenal; koordinat adalah perkiraan; desa/kelurahan baru yang utama saja.
   TODO (dilengkapi kemudian dengan data resmi Kemendagri/BPS): seluruh desa/kelurahan per kecamatan, koordinat presisi, verifikasi jumlah kecamatan.
   Didaftarkan modular ke window.KK_WILAYAH seperti kalbar.js, kalteng.js, kaltim.js. Kecamatan pertama tiap kabupaten/kota = pusat/ibu kota. */
(function (g) {
  'use strict';

  /* baris: [id, nama, lat, lon, medan, 'Desa1|Desa2|...'] */
  function bangun(prov, nama, baris) {
    return {
      nama: nama, prov: prov,
      kec: baris.map(function (b) { return { id: b[0], nama: b[1], lat: b[2], lon: b[3], medan: b[4], desa: b[5].split('|') }; })
    };
  }
  var P = 'Kalimantan Selatan';

  var KALSEL = {
    /* 1. KOTA BANJARMASIN — ibu kota provinsi · 5 kecamatan */
    banjarmasin: bangun(P, 'Kota Banjarmasin', [
      ['bjm_tengah', 'Banjarmasin Tengah', -3.3250, 114.5900, 'kota', 'Pasar Lama|Antasan Besar|Kertak Baru Ilir|Sungai Baru|Melayu'],
      ['bjm_utara', 'Banjarmasin Utara', -3.2950, 114.5900, 'kota', 'Alalak Selatan|Sungai Jingah|Sungai Miai|Surgi Mufti|Kuin Utara'],
      ['bjm_selatan', 'Banjarmasin Selatan', -3.3500, 114.5900, 'kota', 'Kelayan Dalam|Kelayan Selatan|Pekauman|Basirih Selatan|Murung Raya'],
      ['bjm_timur', 'Banjarmasin Timur', -3.3100, 114.6100, 'kota', 'Pemurus Luar|Sungai Lulut|Kuripan|Pengambangan|Karang Mekar'],
      ['bjm_barat', 'Banjarmasin Barat', -3.3200, 114.5600, 'kota', 'Belitung Darat|Telawang|Pelambuan|Kuin Cerucuk|Teluk Tiram']
    ]),
    /* 2. KOTA BANJARBARU — 5 kecamatan */
    banjarbaru: bangun(P, 'Kota Banjarbaru', [
      ['bjb_utara', 'Banjarbaru Utara', -3.4400, 114.8400, 'kota', 'Loktabat Utara|Mentaos|Komet|Sungai Ulin'],
      ['bjb_selatan', 'Banjarbaru Selatan', -3.4700, 114.8300, 'kota', 'Loktabat Selatan|Guntung Payung|Syamsudin Noor'],
      ['bjb_landasan', 'Landasan Ulin', -3.4600, 114.7700, 'mulus', 'Landasan Ulin Barat|Landasan Ulin Tengah|Guntung Manggis'],
      ['bjb_liang', 'Liang Anggang', -3.5000, 114.7500, 'mulus', 'Liang Anggang|Guntung Damar'],
      ['bjb_cempaka', 'Cempaka', -3.4900, 114.9200, 'bergelombang', 'Cempaka|Palam|Bangkal']
    ]),
    /* 3. KAB. BANJAR (Martapura) — 20 kecamatan */
    banjar: bangun(P, 'Kab. Banjar (Martapura)', [
      ['bnj_martapura', 'Martapura', -3.4100, 114.8500, 'kota', 'Sungai Sipai|Keraton|Jawa Laut|Tanjung Rema'],
      ['bnj_mbarat', 'Martapura Barat', -3.4300, 114.7900, 'mulus', 'Tanjung Rema|Sungai Rangas'],
      ['bnj_mtimur', 'Martapura Timur', -3.3900, 114.9000, 'mulus', 'Pesayangan|Bincau'],
      ['bnj_kintan', 'Karang Intan', -3.4000, 114.9500, 'mulus', 'Mandiangin|Sungai Alang|Karang Intan'],
      ['bnj_astambul', 'Astambul', -3.3500, 114.8700, 'mulus', 'Astambul|Pasar Jati'],
      ['bnj_gambut', 'Gambut', -3.3300, 114.6900, 'mulus', 'Gambut|Banyu Irang|Tungkaran'],
      ['bnj_kertak', 'Kertak Hanyar', -3.3200, 114.6500, 'mulus', 'Kertak Hanyar|Tatah Belayung'],
      ['bnj_beruntung', 'Beruntung Baru', -3.3700, 114.6300, 'pesisir', 'Beruntung Baru|Sungai Lumbah'],
      ['bnj_aluh', 'Aluh-Aluh', -3.5000, 114.5600, 'pesisir', 'Aluh-Aluh Besar|Podok'],
      ['bnj_sungaitabuk', 'Sungai Tabuk', -3.2400, 114.7500, 'mulus', 'Sungai Tabuk|Sungai Bakung'],
      ['bnj_telaga', 'Telaga Bauntung', -3.2800, 114.9000, 'bergelombang', 'Telaga Bauntung'],
      ['bnj_cintapuri', 'Cintapuri Darussalam', -3.2800, 114.9200, 'bergelombang', 'Cintapuri'],
      ['bnj_tatah', 'Tatah Makmur', -3.3000, 114.9500, 'bergelombang', 'Tatah Makmur'],
      ['bnj_mataraman', 'Mataraman', -3.2600, 115.0200, 'bergelombang', 'Mataraman|Pasar Panas'],
      ['bnj_simpang4', 'Simpang Empat', -3.4800, 114.9700, 'bergelombang', 'Simpang Empat|Sungai Bakar'],
      ['bnj_pengaron', 'Pengaron', -3.3100, 115.2000, 'rusak', 'Pengaron|Pangelak'],
      ['bnj_sambung', 'Sambung Makmur', -3.1500, 115.1200, 'rusak', 'Sambung Makmur'],
      ['bnj_sinpinang', 'Sungai Pinang', -3.1800, 115.1700, 'rusak', 'Sungai Pinang'],
      ['bnj_aranio', 'Aranio', -3.2300, 115.1200, 'rusak', 'Aranio|Tiwingan Lama'],
      ['bnj_paramasan', 'Paramasan', -3.0900, 115.2900, 'tanah', 'Paramasan Bawah|Paramasan Atas']
    ]),
    /* 4. KAB. BARITO KUALA (Marabahan) — 17 kecamatan */
    baritokuala: bangun(P, 'Kab. Barito Kuala (Marabahan)', [
      ['btk_marabahan', 'Marabahan', -2.9990, 114.7500, 'kota', 'Marabahan Kota|Marabahan Baru|Marabahan Seberang'],
      ['btk_anjirpasar', 'Anjir Pasar', -3.0800, 114.6300, 'mulus', 'Anjir Pasar Kota|Anjir Pasar Lama'],
      ['btk_anjirmuara', 'Anjir Muara', -3.1200, 114.5500, 'mulus', 'Anjir Muara Kota|Anjir Muara Dalam'],
      ['btk_alalak', 'Alalak', -3.2500, 114.5700, 'mulus', 'Alalak Utara|Alalak Selatan'],
      ['btk_belawang', 'Belawang', -3.1800, 114.6300, 'mulus', 'Belawang|Handil Bakti'],
      ['btk_barambai', 'Barambai', -3.0800, 114.7000, 'mulus', 'Barambai|Sungai Pantai'],
      ['btk_mandastana', 'Mandastana', -3.1200, 114.5800, 'mulus', 'Mandastana'],
      ['btk_cerbon', 'Cerbon', -3.0600, 114.5500, 'mulus', 'Cerbon'],
      ['btk_wanaraya', 'Wanaraya', -3.0500, 114.7400, 'bergelombang', 'Wanaraya'],
      ['btk_tabukan', 'Tabukan', -2.9500, 114.6800, 'bergelombang', 'Tabukan'],
      ['btk_bakumpai', 'Bakumpai', -2.9500, 114.7200, 'bergelombang', 'Bakumpai'],
      ['btk_kuripan', 'Kuripan', -2.9500, 114.5800, 'bergelombang', 'Kuripan'],
      ['btk_jejangkit', 'Jejangkit', -2.8800, 114.6000, 'rusak', 'Jejangkit'],
      ['btk_rbadauh', 'Rantau Badauh', -2.8300, 114.6500, 'rusak', 'Rantau Badauh'],
      ['btk_mekarsari', 'Mekarsari', -3.0500, 114.4800, 'pesisir', 'Mekarsari'],
      ['btk_tamban', 'Tamban', -3.0700, 114.4800, 'pesisir', 'Tamban'],
      ['btk_tabunganen', 'Tabunganen', -3.2000, 114.4500, 'pesisir', 'Tabunganen']
    ]),
    /* 5. KAB. TANAH LAUT (Pelaihari) — 11 kecamatan */
    tanahlaut: bangun(P, 'Kab. Tanah Laut (Pelaihari)', [
      ['tla_pelaihari', 'Pelaihari', -3.7970, 114.7700, 'kota', 'Angsau|Sarang Halang|Pelaihari|Karang Taruna'],
      ['tla_batiati', 'Bati-Bati', -3.5500, 114.7300, 'mulus', 'Bati-Bati|Banyu Irang'],
      ['tla_tambangulang', 'Tambang Ulang', -3.6700, 114.7700, 'mulus', 'Tambang Ulang|Handil Suruk'],
      ['tla_tanahlaut', 'Tanah Laut', -3.7500, 114.8700, 'mulus', 'Tanah Laut'],
      ['tla_jorong', 'Jorong', -3.8000, 114.9500, 'bergelombang', 'Jorong|Asam Jaya'],
      ['tla_kurau', 'Kurau', -3.8300, 114.6500, 'pesisir', 'Kurau|Pamalongan'],
      ['tla_bajuin', 'Bajuin', -3.9000, 114.7000, 'pesisir', 'Bajuin'],
      ['tla_panyipatan', 'Panyipatan', -3.9500, 114.7800, 'pesisir', 'Panyipatan|Takisung'],
      ['tla_takisung', 'Takisung', -3.9800, 114.6200, 'pesisir', 'Takisung|Tabanio'],
      ['tla_bampar', 'Batu Ampar', -3.8800, 115.0000, 'bergelombang', 'Batu Ampar'],
      ['tla_kintap', 'Kintap', -3.9700, 115.2500, 'bergelombang', 'Kintap|Sungai Cuka']
    ]),
    /* 6. KAB. TAPIN (Rantau) — 12 kecamatan */
    tapin: bangun(P, 'Kab. Tapin (Rantau)', [
      ['tpn_utara', 'Tapin Utara', -2.9400, 115.0500, 'kota', 'Rantau Kiwa|Rantau Kanan|Rantau Keminting'],
      ['tpn_tengah', 'Tapin Tengah', -2.9800, 115.0200, 'mulus', 'Tapin Tengah'],
      ['tpn_selatan', 'Tapin Selatan', -3.0300, 115.0000, 'mulus', 'Tapin Selatan'],
      ['tpn_bakarangan', 'Bakarangan', -2.9000, 115.0000, 'mulus', 'Bakarangan'],
      ['tpn_binuang', 'Binuang', -3.0800, 115.1200, 'bergelombang', 'Binuang'],
      ['tpn_bungur', 'Bungur', -3.0000, 115.0800, 'mulus', 'Bungur'],
      ['tpn_lokpaikat', 'Lokpaikat', -2.9000, 115.1000, 'bergelombang', 'Lokpaikat'],
      ['tpn_clutara', 'Candi Laras Utara', -2.9200, 115.0600, 'mulus', 'Candi Laras Utara'],
      ['tpn_clselatan', 'Candi Laras Selatan', -3.0000, 115.0500, 'mulus', 'Candi Laras Selatan'],
      ['tpn_hatungun', 'Hatungun', -3.1000, 115.1800, 'rusak', 'Hatungun'],
      ['tpn_piani', 'Piani', -3.0500, 115.2500, 'rusak', 'Piani'],
      ['tpn_salam', 'Salam Babaris', -3.0200, 115.1500, 'bergelombang', 'Salam Babaris']
    ]),
    /* 7. KAB. HULU SUNGAI SELATAN (Kandangan) — 11 kecamatan */
    hss: bangun(P, 'Kab. Hulu Sungai Selatan (Kandangan)', [
      ['hss_kandangan', 'Kandangan', -2.7800, 115.2700, 'kota', 'Kandangan Kota|Kandangan Barat|Kandangan Utara|Sungai Kali'],
      ['hss_simpur', 'Simpur', -2.7500, 115.2900, 'mulus', 'Simpur'],
      ['hss_angkinang', 'Angkinang', -2.7000, 115.3000, 'mulus', 'Angkinang'],
      ['hss_sraya', 'Sungai Raya', -2.8000, 115.2700, 'mulus', 'Sungai Raya'],
      ['hss_dutara', 'Daha Utara', -2.7800, 115.1500, 'mulus', 'Daha Utara'],
      ['hss_dselatan', 'Daha Selatan', -2.8400, 115.1500, 'mulus', 'Daha Selatan'],
      ['hss_dbarat', 'Daha Barat', -2.8000, 115.1200, 'bergelombang', 'Daha Barat'],
      ['hss_kalumpang', 'Kalumpang', -2.7000, 115.2000, 'bergelombang', 'Kalumpang'],
      ['hss_telaga', 'Telaga Langsat', -2.7300, 115.3400, 'bergelombang', 'Telaga Langsat'],
      ['hss_padang', 'Padang Batung', -2.8100, 115.3300, 'rusak', 'Padang Batung'],
      ['hss_loksado', 'Loksado', -2.8800, 115.4500, 'tanah', 'Loksado|Haratai|Malaris']
    ]),
    /* 8. KAB. HULU SUNGAI TENGAH (Barabai) — 11 kecamatan */
    hst: bangun(P, 'Kab. Hulu Sungai Tengah (Barabai)', [
      ['hst_barabai', 'Barabai', -2.5800, 115.3800, 'kota', 'Barabai Barat|Barabai Utara|Barabai Selatan|Barabai Timur'],
      ['hst_pandawan', 'Pandawan', -2.6300, 115.3700, 'mulus', 'Pandawan'],
      ['hst_bas', 'Batang Alai Selatan', -2.6300, 115.3500, 'mulus', 'Batang Alai Selatan'],
      ['hst_bau', 'Batang Alai Utara', -2.5500, 115.4000, 'mulus', 'Batang Alai Utara'],
      ['hst_bat', 'Batang Alai Timur', -2.6000, 115.4500, 'bergelombang', 'Batang Alai Timur'],
      ['hst_las', 'Labuan Amas Selatan', -2.5500, 115.3000, 'mulus', 'Labuan Amas Selatan'],
      ['hst_lau', 'Labuan Amas Utara', -2.5200, 115.3200, 'mulus', 'Labuan Amas Utara'],
      ['hst_haruyan', 'Haruyan', -2.5200, 115.4200, 'bergelombang', 'Haruyan'],
      ['hst_batubenawa', 'Batu Benawa', -2.5500, 115.4500, 'bergelombang', 'Batu Benawa'],
      ['hst_limpasu', 'Limpasu', -2.6800, 115.4200, 'rusak', 'Limpasu'],
      ['hst_hantakan', 'Hantakan', -2.6800, 115.5000, 'tanah', 'Hantakan|Batu Tunggal']
    ]),
    /* 9. KAB. HULU SUNGAI UTARA (Amuntai) — 10 kecamatan */
    hsu: bangun(P, 'Kab. Hulu Sungai Utara (Amuntai)', [
      ['hsu_atengah', 'Amuntai Tengah', -2.4200, 115.2500, 'kota', 'Sungai Karias|Antasari|Palampitan Hulu|Guntung'],
      ['hsu_autara', 'Amuntai Utara', -2.3800, 115.2400, 'mulus', 'Amuntai Utara'],
      ['hsu_aselatan', 'Amuntai Selatan', -2.4500, 115.2300, 'mulus', 'Amuntai Selatan'],
      ['hsu_babirik', 'Babirik', -2.4500, 115.1500, 'mulus', 'Babirik'],
      ['hsu_stabukan', 'Sungai Tabukan', -2.5000, 115.1500, 'bergelombang', 'Sungai Tabukan'],
      ['hsu_spandan', 'Sungai Pandan', -2.3500, 115.2800, 'mulus', 'Sungai Pandan'],
      ['hsu_banjang', 'Banjang', -2.3700, 115.3200, 'mulus', 'Banjang'],
      ['hsu_haurgading', 'Haur Gading', -2.3000, 115.2300, 'bergelombang', 'Haur Gading'],
      ['hsu_dpanggang', 'Danau Panggang', -2.4000, 115.0500, 'rusak', 'Danau Panggang'],
      ['hsu_paminggir', 'Paminggir', -2.5500, 115.0800, 'rusak', 'Paminggir']
    ]),
    /* 10. KAB. BALANGAN (Paringin) — 8 kecamatan */
    balangan: bangun(P, 'Kab. Balangan (Paringin)', [
      ['blg_paringin', 'Paringin', -2.3200, 115.4600, 'kota', 'Paringin Kota|Paringin Timur|Batu Piring'],
      ['blg_pselatan', 'Paringin Selatan', -2.3500, 115.4500, 'mulus', 'Paringin Selatan'],
      ['blg_lampihong', 'Lampihong', -2.2800, 115.5000, 'mulus', 'Lampihong'],
      ['blg_juai', 'Juai', -2.2200, 115.5500, 'bergelombang', 'Juai'],
      ['blg_halong', 'Halong', -2.4200, 115.6000, 'rusak', 'Halong'],
      ['blg_awayan', 'Awayan', -2.3000, 115.4000, 'bergelombang', 'Awayan'],
      ['blg_batumandi', 'Batumandi', -2.2700, 115.3800, 'bergelombang', 'Batumandi'],
      ['blg_tebing', 'Tebing Tinggi', -2.1500, 115.5000, 'bergelombang', 'Tebing Tinggi']
    ]),
    /* 11. KAB. TABALONG (Tanjung) — 12 kecamatan */
    tabalong: bangun(P, 'Kab. Tabalong (Tanjung)', [
      ['tbl_tanjung', 'Tanjung', -2.1700, 115.3800, 'kota', 'Tanjung|Mabuun|Pembataan|Tanjung Selatan'],
      ['tbl_murungpudak', 'Murung Pudak', -2.2100, 115.3500, 'kota', 'Pembataan|Maburai|Murung Pudak'],
      ['tbl_haruai', 'Haruai', -2.2000, 115.4200, 'mulus', 'Haruai'],
      ['tbl_upau', 'Upau', -2.0500, 115.5500, 'bergelombang', 'Upau'],
      ['tbl_muarauya', 'Muara Uya', -1.9500, 115.4000, 'rusak', 'Muara Uya'],
      ['tbl_jaro', 'Jaro', -2.1500, 115.3300, 'mulus', 'Jaro'],
      ['tbl_kelua', 'Kelua', -2.2800, 115.4800, 'mulus', 'Kelua'],
      ['tbl_pugaan', 'Pugaan', -2.2300, 115.5000, 'bergelombang', 'Pugaan'],
      ['tbl_tanta', 'Tanta', -2.3000, 115.5200, 'bergelombang', 'Tanta'],
      ['tbl_muaraharus', 'Muara Harus', -2.0500, 115.4500, 'rusak', 'Muara Harus'],
      ['tbl_bintangara', 'Bintang Ara', -2.2500, 115.4000, 'bergelombang', 'Bintang Ara'],
      ['tbl_banualawas', 'Banua Lawas', -2.2800, 115.3500, 'mulus', 'Banua Lawas']
    ]),
    /* 12. KAB. TANAH BUMBU (Batulicin) — 12 kecamatan */
    tanahbumbu: bangun(P, 'Kab. Tanah Bumbu (Batulicin)', [
      ['tbb_batulicin', 'Batulicin', -3.4200, 115.9900, 'kota', 'Batulicin|Gunung Tinggi|Sejahtera'],
      ['tbb_simpang4', 'Simpang Empat', -3.4000, 115.9500, 'mulus', 'Simpang Empat|Kampung Baru'],
      ['tbb_ksnhilir', 'Kusan Hilir', -3.4600, 115.8000, 'mulus', 'Kusan Hilir|Sungai Danau'],
      ['tbb_angsana', 'Angsana', -3.7000, 115.6500, 'bergelombang', 'Angsana|Pantai'],
      ['tbb_satui', 'Satui', -3.8000, 115.5000, 'bergelombang', 'Satui|Sungai Cuka'],
      ['tbb_kuranji', 'Kuranji', -3.5500, 115.9000, 'bergelombang', 'Kuranji'],
      ['tbb_karangbintang', 'Karang Bintang', -3.5500, 115.8500, 'bergelombang', 'Karang Bintang'],
      ['tbb_sloban', 'Sungai Loban', -3.6500, 115.7000, 'pesisir', 'Sungai Loban'],
      ['tbb_tkepayang', 'Teluk Kepayang', -3.4000, 116.1000, 'pesisir', 'Teluk Kepayang'],
      ['tbb_ksntengah', 'Kusan Tengah', -3.3800, 115.7500, 'bergelombang', 'Kusan Tengah'],
      ['tbb_ksnhulu', 'Kusan Hulu', -3.3000, 115.6500, 'rusak', 'Kusan Hulu'],
      ['tbb_mantewe', 'Mantewe', -3.5000, 115.7000, 'tanah', 'Mantewe']
    ]),
    /* 13. KAB. KOTABARU (Pulau Laut) — 22 kecamatan */
    kotabaru: bangun(P, 'Kab. Kotabaru (Pulau Laut)', [
      ['ktb_plutara', 'Pulau Laut Utara', -3.2400, 116.2100, 'kota', 'Kotabaru Hilir|Kotabaru Tengah|Kotabaru Hulu|Berangas'],
      ['ktb_plselatan', 'Pulau Laut Selatan', -3.3500, 116.2000, 'mulus', 'Pulau Laut Selatan'],
      ['ktb_pltengah', 'Pulau Laut Tengah', -3.2900, 116.2200, 'mulus', 'Pulau Laut Tengah'],
      ['ktb_pltimur', 'Pulau Laut Timur', -3.2700, 116.3300, 'bergelombang', 'Pulau Laut Timur'],
      ['ktb_plbarat', 'Pulau Laut Barat', -3.3000, 116.1000, 'bergelombang', 'Pulau Laut Barat'],
      ['ktb_pltanjung', 'Pulau Laut Tanjung Selayar', -3.4500, 116.1500, 'bergelombang', 'Tanjung Selayar'],
      ['ktb_plsigam', 'Pulau Laut Sigam', -3.2000, 116.1500, 'bergelombang', 'Sigam'],
      ['ktb_plkepulauan', 'Pulau Laut Kepulauan', -3.5500, 116.3500, 'pulau', 'Pulau Laut Kepulauan'],
      ['ktb_sebuku', 'Pulau Sebuku', -3.5000, 116.3000, 'pulau', 'Pulau Sebuku'],
      ['ktb_sembilan', 'Pulau Sembilan', -3.1000, 116.4000, 'pulau', 'Pulau Sembilan'],
      ['ktb_klmphilir', 'Kelumpang Hilir', -3.3500, 116.1000, 'bergelombang', 'Kelumpang Hilir'],
      ['ktb_klmptengah', 'Kelumpang Tengah', -3.1500, 116.0500, 'bergelombang', 'Kelumpang Tengah'],
      ['ktb_klmpselatan', 'Kelumpang Selatan', -3.2500, 116.0500, 'bergelombang', 'Kelumpang Selatan'],
      ['ktb_klmputara', 'Kelumpang Utara', -3.0500, 116.0500, 'rusak', 'Kelumpang Utara'],
      ['ktb_klmpbarat', 'Kelumpang Barat', -3.1500, 115.9500, 'rusak', 'Kelumpang Barat'],
      ['ktb_klmphulu', 'Kelumpang Hulu', -3.0000, 115.9000, 'tanah', 'Kelumpang Hulu'],
      ['ktb_sampanahan', 'Sampanahan', -3.2000, 116.2800, 'pesisir', 'Sampanahan'],
      ['ktb_hampang', 'Hampang', -2.9500, 116.1500, 'tanah', 'Hampang'],
      ['ktb_sdurian', 'Sungai Durian', -3.0500, 116.1500, 'rusak', 'Sungai Durian'],
      ['ktb_pamukanutara', 'Pamukan Utara', -2.8500, 116.0500, 'tanah', 'Pamukan Utara'],
      ['ktb_pamukanselatan', 'Pamukan Selatan', -2.9500, 116.0500, 'tanah', 'Pamukan Selatan'],
      ['ktb_pamukanbarat', 'Pamukan Barat', -2.9000, 115.9500, 'tanah', 'Pamukan Barat']
    ])
  };

  /* Koridor antar-kabupaten (urutan kecamatan yang dilewati) */
  var KORIDOR_KALSEL = {
    'baritokuala|banjarmasin': [['baritokuala', 'btk_marabahan'], ['baritokuala', 'btk_alalak'], ['banjarmasin', 'bjm_utara'], ['banjarmasin', 'bjm_tengah']],
    'banjarmasin|banjarbaru': [['banjarmasin', 'bjm_tengah'], ['banjarmasin', 'bjm_timur'], ['banjar', 'bnj_kertak'], ['banjarbaru', 'bjb_selatan'], ['banjarbaru', 'bjb_utara']],
    'banjarbaru|banjar': [['banjarbaru', 'bjb_utara'], ['banjar', 'bnj_martapura']],
    'banjarbaru|tanahlaut': [['banjarbaru', 'bjb_selatan'], ['banjarbaru', 'bjb_landasan'], ['tanahlaut', 'tla_batiati'], ['tanahlaut', 'tla_tambangulang'], ['tanahlaut', 'tla_pelaihari']],
    'banjar|tapin': [['banjar', 'bnj_martapura'], ['banjar', 'bnj_astambul'], ['banjar', 'bnj_kintan'], ['tapin', 'tpn_selatan'], ['tapin', 'tpn_utara']],
    'tapin|hss': [['tapin', 'tpn_utara'], ['tapin', 'tpn_bakarangan'], ['hss', 'hss_angkinang'], ['hss', 'hss_kandangan']],
    'hss|hst': [['hss', 'hss_kandangan'], ['hss', 'hss_simpur'], ['hst', 'hst_pandawan'], ['hst', 'hst_barabai']],
    'hst|hsu': [['hst', 'hst_barabai'], ['hst', 'hst_las'], ['hsu', 'hsu_aselatan'], ['hsu', 'hsu_atengah']],
    'hst|balangan': [['hst', 'hst_barabai'], ['hst', 'hst_bau'], ['balangan', 'blg_pselatan'], ['balangan', 'blg_paringin']],
    'hsu|tabalong': [['hsu', 'hsu_atengah'], ['hsu', 'hsu_spandan'], ['tabalong', 'tbl_kelua'], ['tabalong', 'tbl_tanjung']],
    'balangan|tabalong': [['balangan', 'blg_paringin'], ['balangan', 'blg_juai'], ['tabalong', 'tbl_haruai'], ['tabalong', 'tbl_tanjung']],
    'tanahlaut|tanahbumbu': [['tanahlaut', 'tla_pelaihari'], ['tanahlaut', 'tla_jorong'], ['tanahlaut', 'tla_kintap'], ['tanahbumbu', 'tbb_satui'], ['tanahbumbu', 'tbb_angsana'], ['tanahbumbu', 'tbb_batulicin']],
    'banjarbaru|tanahbumbu': [['banjarbaru', 'bjb_cempaka'], ['banjar', 'bnj_pengaron'], ['tanahbumbu', 'tbb_ksnhulu'], ['tanahbumbu', 'tbb_ksnhilir'], ['tanahbumbu', 'tbb_batulicin']],
    'tanahbumbu|kotabaru': [['tanahbumbu', 'tbb_batulicin'], ['kotabaru', 'ktb_plutara']]
  };

  /* Masjid & rumah ibadah ikonik */
  var MASJID_KALSEL = {
    bjm_tengah: ['Masjid Raya Sabilal Muhtadin', 'Masjid Jami Banjarmasin'],
    bjm_utara: ['Masjid Sultan Suriansyah (Kuin)', 'Masjid Jami Sungai Jingah'],
    bjb_utara: ['Masjid Agung Banjarbaru'],
    bnj_martapura: ['Masjid Agung Al-Karomah Martapura'],
    btk_marabahan: ['Masjid Agung Marabahan'],
    tla_pelaihari: ['Masjid Agung Pelaihari'],
    tpn_utara: ['Masjid Agung Rantau'],
    hss_kandangan: ['Masjid Agung Kandangan'],
    hst_barabai: ['Masjid Agung Barabai'],
    hsu_atengah: ['Masjid Agung Amuntai'],
    blg_paringin: ['Masjid Agung Paringin'],
    tbl_tanjung: ['Masjid Agung Tanjung'],
    tbb_batulicin: ['Masjid Agung Batulicin'],
    ktb_plutara: ['Masjid Agung Kotabaru']
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('kalsel', P, KALSEL, KORIDOR_KALSEL, MASJID_KALSEL);
  } else {
    g._KK_PENDING_PROV = g._KK_PENDING_PROV || [];
    g._KK_PENDING_PROV.push(['kalsel', P, KALSEL, KORIDOR_KALSEL, MASJID_KALSEL]);
  }
})(typeof window !== 'undefined' ? window : this);
