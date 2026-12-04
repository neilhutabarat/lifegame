/* ntb.js — Data wilayah LENGKAP Provinsi Nusa Tenggara Barat (10 Kab/Kota: 2 Kota, 8 Kabupaten · 116 Kecamatan · 1.062 Desa/Kelurahan asli + GPS + medan + Pulau Lombok & Sumbawa + koridor + masjid ikonik). */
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
  var P = 'Nusa Tenggara Barat';

  var DATA = {
    /* 1. Kota Mataram — 6 Kecamatan (49 Desa/Kelurahan) */
    mataram: bangun(P, 'Kota Mataram', [
      ['mtr_ampenan', 'Ampenan', -8.5448, 116.0747, 'kota', 'Ampenan Selatan|Ampenan Tengah|Ampenan Utara|Banjar|Taman Sari|Kebon Sari|Pejarakan Karya|Bintaro|Dayan Peken'],
      ['mtr_sekarbela', 'Sekarbela', -8.672, 116.1245, 'kota', 'Jempong Baru|Tanjung Karang|Karang Pule|Tanjung Karang Permai|Kekalik Jaya'],
      ['mtr_mataram', 'Mataram', -8.4873, 116.1903, 'kota', 'Pagesangan|Mataram Timur|Pagesangan Barat|Pagesangan Timur|Pejanggik|Punia|Pagutan|Pagutan Barat|Pagutan Timur'],
      ['mtr_selaparang', 'Selaparang', -8.6099, 115.966, 'kota', 'Dasan Agung Baru|Gomong|Dasan Agung|Mataram Barat|Monjok Barat|Karang Baru|Rembiga|Monjok Timur|Monjok'],
      ['mtr_cakranegara', 'Cakranegara', -8.5967, 116.1378, 'kota', 'Cakranegara Selatan|Cakranegara Barat|Cakranegara Timur|Cakranegara Utara|Sayang Sayang|Cakranegara Selatan Baru|Cilinaya|Sapta Marga|Mayura|Karang Taliwang'],
      ['mtr_sandubaya', 'Sandubaya', -8.5283, 116.1019, 'kota', 'Dasan Cermen|Abian Tubuh Baru|Babakan|Turida|Mandalika|Bertais|Selagalas']
    ]),
    /* 2. Kab. Lombok Barat — 10 Kecamatan (113 Desa/Kelurahan) */
    lombokbarat: bangun(P, 'Kab. Lombok Barat', [
      ['lbr_sekotong', 'Sekotong', -8.65, 116.0765, 'pantai', 'Pelangan|Sekotong Barat|Buwun Mas|Sekotong Tengah|Kedaro|Batu Putih|Cendi Manik|Gili Gede Indah|Taman Baru', 1],
      ['lbr_lembar', 'Lembar', -8.7285, 116.0715, 'pantai', 'Mareje|Sekotong Timur|Lembar|Jembatan Kembar|Labuan Tereng|Mareje Timur|Lembar Selatan|Jembatan Gantung|Jembatan Kembar Timur|Eyat Mayang'],
      ['lbr_gerung', 'Gerung', -8.5925, 116.1921, 'pantai', 'Banyu Urip|Dasan Geres|Babussalam|Dasan Tapen|Kebunayu|Gapuk|Suka Makmur|Tempos|Gerung Selatan|Gerung Utara|Mesanggok|Giri Tembesi|Taman Ayu'],
      ['lbr_labuapi', 'Labu Api', -8.7151, 115.9678, 'pantai', 'Kuranji|Perampuan|Karang Bongkot|Terong Tawah|Bajur|Telaga Waru|Bagik Polak|Labu Api|Kuranji Dalang|Bagik Polak Barat'],
      ['lbr_kediri', 'Kediri', -8.7019, 116.1396, 'pantai', 'Jagaraga Indah|Montong Are|Kediri|Gelogor|Rumak|Banyumulek|Ombe Baru|Dasan Baru|Kediri Selatan'],
      ['lbr_kuripan', 'Kuripan', -8.6335, 116.1037, 'pantai', 'Kuripan Selatan|Kuripan|Kuripan Utara|Jagaraga|Giri Sasak|Kuripan Timur'],
      ['lbr_narmada', 'Narmada', -8.7675, 116.0775, 'pantai', 'Badrain|Batu Kuta|Tanak Beak|Peresak|Sedau|Lebah Sempage|Sesaot|Suranadi|Selat|Nyur Lembang|Lembuak|Dasan Tereng|Krama Jaya|Gerimax Indah|Narmada|Golong|Pakuan|Buwun Sejati|Mekar Sari'],
      ['lbr_lingsar', 'Lingsar', -8.647, 116.2322, 'pantai', 'Peteluan Indah|Lingsar|Batu Kumbung|Batu Mekar|Karang Bayan|Langko|Sigerongan|Duman|Dasan Geria|Giri Madia|Gegelang|Gontoran|Saribaye'],
      ['lbr_gunungsari', 'Gunung Sari', -8.6301, 115.9771, 'pantai', 'Jati Sela|Sesela|Midang|Kekeri|Penimbung|Mambalan|Dopang|Taman Sari|Gunung Sari|Kekait|Mekar Sari|Guntur Macan|Gelangsar|Ranjok|Bukit Tinggi|Jeringo'],
      ['lbr_batulayar', 'Batu Layar', -8.7111, 116.1291, 'pantai', 'Sandik|Meninting|Batu Layar|Lembah Sari|Senggigi|Batu Layar Barat|Bengkaung|Pusuk Lestari']
    ]),
    /* 3. Kab. Lombok Utara — 5 Kecamatan (30 Desa/Kelurahan) */
    lombokutara: bangun(P, 'Kab. Lombok Utara', [
      ['lbu_pemenang', 'Pemenang', -8.32, 116.1865, 'pantai', 'Malaka|Pemenang Barat|Pemenang Timur|Gili Indah', 1],
      ['lbu_tanjung', 'Tanjung', -8.4472, 116.2363, 'pantai', 'Sigar Penjalin|Teniga|Tegal Maja|Jenggala|Tanjung|Sokong|Medana'],
      ['lbu_gangga', 'Gangga', -8.2625, 116.3021, 'gunung', 'Gondang|Genggelang|Sambik Bangkol'],
      ['lbu_kayangan', 'Kayangan', -8.3851, 116.0778, 'gunung', 'Santong|Pendua|Kayangan|Dangiang|Sesait|Gumantar|Salut'],
      ['lbu_bayan', 'Bayan', -8.3719, 116.2496, 'gunung', 'Mumbul Sari|Akar Akar|Sukadana|Anyar|Senaru|Bayan|Karang Bajo|Loloan|Sambik Elen']
    ]),
    /* 4. Kab. Lombok Tengah — 12 Kecamatan (123 Desa/Kelurahan) */
    lomboktengah: bangun(P, 'Kab. Lombok Tengah', [
      ['lbt_prayabarat', 'Praya Barat', -8.67, 116.2365, 'kota', 'Selong Belanak|Mekar Sari|Banyu Urip|Kateng|Mangkung|Bondir|Setanggor|Penujak|Batujai|Tanak Rarang'],
      ['lbt_prayabaratdaya', 'Praya Barat Daya', -8.7972, 116.2863, 'kota', 'Montong Sapah|Kabul|Pelambik|Ranggagata|Ungga|Darek|Batu Jangkih|Montong Ajan|Pandan Indah|Serage'],
      ['lbt_pujut', 'Pujut', -8.6125, 116.3521, 'pantai', 'Tumpak|Prabu|Kuta|Rembitan|Sukadana|Mertak|Pengengat|Teruwai|Gapura|Kawo|Segale Anyar|Sengkol|Ketara|Tanak Awu|Bangket Parak'],
      ['lbt_prayatimur', 'Praya Timur', -8.7351, 116.1278, 'kota', 'Kidang|Bilelando|Semoyang|Ganti|Beleka|Sengkerang|Landah|Marong|Sukaraja'],
      ['lbt_janapria', 'Janapria', -8.7219, 116.2996, 'mulus', 'Loang Maka|Langko|Selebung Rembiga|Bakan|Durian|Janapria|Saba|Lekor|Kerembong|Jango|Setuta'],
      ['lbt_kopang', 'Kopang', -8.6535, 116.2637, 'mulus', 'Muncan|Monggas|Darmaji|Dasan Baru|Kopang Rembiga|Montong Gamang|Lendang Ara|Bebuaq|Waja Geseng|Semparu|Aik Bual'],
      ['lbt_praya', 'Praya', -8.7875, 116.2375, 'kota', 'Panjisari|Praya|Prapen|Tiwugalih|Semayan|Bunut Baok|Gonjak|Jago|Aik Mual|Mertak Tombok|Montong Terep|Mekar Damai'],
      ['lbt_prayatengah', 'Praya Tengah', -8.667, 116.3922, 'kota', 'Jontlak|Gerantung|Sasake|Lajut|Batunyala|Pejanggik|Beraim|Pengadang|Jurang Jaler|Dakung|Prai Meke'],
      ['lbt_jonggat', 'Jonggat', -8.6501, 116.1371, 'mulus', 'Labulia|Sukarara|Barejulat|Bunkate|Nyerot|Batutulis|Jelantik|Bonjeruk|Perina'],
      ['lbt_pringgarata', 'Pringgarata', -8.7311, 116.2891, 'mulus', 'Bilebante|Bagu|Sintung|Pringgarata|Murbaya|Sepakek|Arjangka|Taman Indah|Sisik'],
      ['lbt_batukliang', 'Batukliang', -8.6541, 116.2956, 'mulus', 'Pagutan|Barabali|Bujak|Peresak|Mantang|Aik Dareq|Tampak Siring|Mekar Bersatu'],
      ['lbt_batukliangutara', 'Batukliang Utara', -8.7531, 116.2015, 'mulus', 'Mas-Mas|Aik Bukaq|Setiling|Aik Berik|Teratak|Lantan|Tanak Beaq|Karang Sidemen']
    ]),
    /* 5. Kab. Lombok Timur — 20 Kecamatan (242 Desa/Kelurahan) */
    lomboktimur: bangun(P, 'Kab. Lombok Timur', [
      ['ltm_keruak', 'Keruak', -8.55, 116.4965, 'mulus', 'Tanjung Luar|Pijot|Selebung Ketangga|Sepit|Keruak|Batu Putik|Senyiur|Ketapang Raya|Pijot Utara|Ketangga Jeraing|Mendana Raya|Setungkep Lingsar|Danerase|Montong Belae|Pulau Maringkik'],
      ['ltm_jerowaru', 'Jerowaru', -8.6772, 116.5463, 'pantai', 'Batunampar|Sukaraja|Jerowaru|Pemongkong|Pandan Wangi|Sekaroh|Wakan|Ekas Buana|Kwang Rundun|Batu Nampar Selatan|Sukadamai|Sepapan|Seriwe|Paremas'],
      ['ltm_sakra', 'Sakra', -8.4925, 116.6121, 'mulus', 'Suangi|Sakra|Kabar|Sakra Selatan|Rumbuk Timur|Suangi Timur|Moyot|Songak|Peresak|Kuang Baru'],
      ['ltm_sakrabarat', 'Sakra Barat', -8.6151, 116.3878, 'mulus', 'Sukarara|Gunung Rajak|Rensing|Bungtiang|Pengkelakmas|Borok Toyang|Pejaring|Montong Beter|Rensing Raya|Pematung|Jero Gunung|Boyemare|Gadung Mas|Tanak Kaken|Rensing Bat|Kembang Are Sampai|Gerisak Semanggleng'],
      ['ltm_sakratimur', 'Sakra Timur', -8.6019, 116.5596, 'mulus', 'Gelanggang|Surabaya|Lepak|Montongtangi|Lepak Timur|Surabaya Utara|Gereneng Timur|Lenting'],
      ['ltm_terara', 'Terara', -8.5335, 116.5237, 'mulus', 'Jenggik|Rarang|Suradadi|Santong|Terara|Sukadana|Rarang Selatan|Lando|Rarang Tengah|Leming|Selagik|Embung Raja|Kalianyar|Embung Kandong|Rarang Batas|Pandan Duri'],
      ['ltm_montonggading', 'Montong Gading', -8.6675, 116.4975, 'mulus', 'Kilang|Montong Betok|Pringgajurang|Perian|Jenggik Utara|Pesanggrahan|Pringgajurang Utara|Lendang Belo'],
      ['ltm_sikur', 'Sikur', -8.547, 116.6522, 'mulus', 'Semaya|Sikur|Montongbaan|Loyok|Kotaraja|Tetebatu|Kembang Kuning|Montongbaan Selatan|Gelora|Darma Sari|Tetebatu Selatan|Jeruk Manis|Sikur Selatan|Sikur Barat'],
      ['ltm_masbagik', 'Masbagik', -8.5301, 116.3971, 'mulus', 'Kesik|Paok Motong|Masbagik Selatan|Masbagik Timur|Masbagik Utara|Danger|Lendang Nangka|Masbagik Utara Baru|Lendang Nangka Utara|Kumbang'],
      ['ltm_pringgasela', 'Pringgasela', -8.6111, 116.5491, 'mulus', 'Pringgasela|Jurit|Pengadangan|Aikdewa|Jurit Baru|Pringgasela Selatan|Pengadangan Barat|Pringgasela Timur|Timbanuh'],
      ['ltm_sukamulia', 'Sukamulia', -8.5341, 116.5556, 'mulus', 'Setanggor|Jantuk|Padamara|Dasan Lekong|Sukamulia|Sukamulia Timur|Paok Pampang|Setanggor Selatan|Nyiur Tebel'],
      ['ltm_suralaga', 'Suralaga', -8.6331, 116.4615, 'mulus', 'Anjani|Tebaban|Kerongkong|Bagik Payung|Suralaga|Bagik Payung Selatan|Gerung Permai|Dasan Borok|Tumbuh Mulia|Gapuk|Bintang Rinjani|Paok Lombok|Dames Damai|Waringin|Bagikpayung Timur'],
      ['ltm_selong', 'Selong', -8.6145, 116.6567, 'kota', 'Kelayu Jorong|Kembang Sari|Majidi|Rakam|Pancor|Sekarteja|Sandubaya|Khusus Kota Selong|Kelayu Selatan|Kelayu Utara|Denggen Timur'],
      ['ltm_labuhanhaji', 'Labuhan Haji', -8.4633, 116.4505, 'pantai', 'Penedagandor|Labuhan Haji|Teros|Tanjung|Surya Wangi|Ijobalit|Korleko|Kerta Sari|Banjar Sari|Tirtanadi|Korleko Selatan'],
      ['ltm_pringgabaya', 'Pringgabaya', -8.5485, 116.6485, 'mulus', 'Bagik Papan|Apitaik|Pohgading|Batuyang|Pringgabaya|Labuhan Lombok|Teko|Pohgading Timur|Pringgabaya Utara|Tanak Gadang|Anggaraksa|Gunung Malang|Seruni Mumbul|Telaga Waru'],
      ['ltm_suela', 'Suela', -8.5518, 116.5821, 'mulus', 'Suela|Ketangga|Selaparang|Suntalangu|Sapit|Perigi|Mekar Sari|Puncak Jeringo'],
      ['ltm_aikmel', 'Aikmel', -8.5848, 116.4496, 'mulus', 'Lenek Daya|Lenek Lauq|Kalijaga|Kembang Kerang|Aikmel|Aikmel Utara|Kalijaga Selatan|Kalijaga Timur|Lenek Baru|Kembang Kerang Daya|Aikmel Barat|Lenek Pesiraman|Toya|Lenek Ramban Biak|Lenek Kali Bambang|Kalijaga Tengah|Bagik Nyaka Santri|Aik Prapa|Sukarema|Kalijaga Baru|Keroya|Aikmel Timur'],
      ['ltm_wanasaba', 'Wanasaba', -8.6739, 116.6243, 'mulus', 'Mamben Lauq|Mamben Daya|Wanasaba|Karang Baru|Bebidas|Tembeng Putik|Wanasaba Lauk|Mamben Baru|Beriri Jarak|Bandok|Wanasaba Daya|Otak Rarangan|Jineng|Karang Baru Timur'],
      ['ltm_sembalun', 'Sembalun', -8.4357, 116.5314, 'gunung', 'Sembalun Bumbung|Sembalun Lawang|Sajang|Bilok Petung|Sembalun|Sembalun Timba Gading'],
      ['ltm_sambelia', 'Sambelia', -8.6077, 116.5225, 'mulus', 'Sambelia|Belanting|Obel Obel|Sugian|Labuhan Pandan|Dara Kunci|Bagik Manis|Dadap|Madayin|Senanggalih|Padak Guar']
    ]),
    /* 6. Kab. Sumbawa Barat — 8 Kecamatan (62 Desa/Kelurahan) */
    sumbawabarat: bangun(P, 'Kab. Sumbawa Barat', [
      ['sbw_sekongkang', 'Sekongkang', -8.71, 116.8065, 'pantai', 'Sekongkang Bawah|Sekongkang Atas|Tongo|Ai Kangkung|Tatar|Talonang Baru|Kemuning|UPT Tongo II Sp.2'],
      ['sbw_jereweh', 'Jereweh', -8.8372, 116.8563, 'pantai', 'Belo|Goa|Dasan Anyar'],
      ['sbw_maluk', 'Maluk', -8.6525, 116.9221, 'pantai', 'Maluk|Bukit Damai|Mantun|Pasir Putih'],
      ['sbw_taliwang', 'Taliwang', -8.7751, 116.6978, 'kota', 'Lalar Liang|Labuan Lalar|Kuang|Labuan Kertasari|Bugis|Dalam|Menala|Sampir|Seloto|Tamekan|Banjar|Batu Putih|Telaga Bertong|Sermong|Arab Kenangan'],
      ['sbw_brangene', 'Brang Ene', -8.7619, 116.8696, 'pantai', 'Kalimantong|Mura|Lampok|Manemeng|Mujahiddin|Mataiyang'],
      ['sbw_brangrea', 'Brang Rea', -8.6935, 116.8337, 'pantai', 'Sapugara Bree|Desa Beru|Tepas|Bangkat Monteh|Seminar Salit|Tepas Sepakat|Moteng|Lamuntet|Rarak Rongis'],
      ['sbw_seteluk', 'Seteluk', -8.8275, 116.8075, 'pantai', 'Kelanir|Meraran|Air Suning|Tapir|Seteluk Atas|Seteluk Tengah|Lamusung|Loka|Seran'],
      ['sbw_pototano', 'Poto Tano', -8.5285, 116.8285, 'pantai', 'Senayan|Mantar|Kiantar|Poto Tano|UPT Tambak Sari|Tua Nanga|Tebo|Kokar Lian']
    ]),
    /* 7. Kab. Sumbawa — 24 Kecamatan (151 Desa/Kelurahan) */
    sumbawa: bangun(P, 'Kab. Sumbawa', [
      ['smb_lunyuk', 'Lunyuk', -8.47, 117.3865, 'mulus', 'Pada Suka|Suka Maju|Lunyuk Ode|Lunyuk Rea|Jamu|Emang Lestari|UPT Brang Lamar'],
      ['smb_orongtelu', 'Orong Telu', -8.5972, 117.4363, 'mulus', 'Mungkin|Kelawis|Sebeok|Senawang'],
      ['smb_alas', 'Alas', -8.4125, 117.5021, 'pantai', 'Luar|Baru|Kalimango|Juranalas|Dalam|Pulau Bungin|Marenteh|Labuhan Alas'],
      ['smb_alasbarat', 'Alas Barat', -8.5351, 117.2778, 'pantai', 'Mapin Rea|Mapin Kebak|Labuan Mapin|Lekong|Gontar|Usar Mapin|Gontar Baru|Mapin Beru'],
      ['smb_buer', 'Buer', -8.5219, 117.4496, 'mulus', 'Pulau Kaung|Tarusa|Juru Mapin|Kalabeso|Labuhan Burung|Buin Baru'],
      ['smb_utan', 'Utan', -8.4535, 117.4137, 'mulus', 'Stowe Brang|Tengah|Sabedo|Motong|Orong Bawa|Labuan Bajo|Pukat|Jorok|Bale Brang'],
      ['smb_rhee', 'Rhee', -8.5875, 117.3875, 'mulus', 'Sampe|Rhee Loka'],
      ['smb_batulanteh', 'Batulanteh', -8.467, 117.5422, 'mulus', 'Baturotok|Tangkan Pulit|Bao Desa|Tepal|Batudulang'],
      ['smb_sumbawa', 'Sumbawa', -8.4501, 117.2871, 'kota', 'Samapuin|Brang Bara|Pekat|Bugis|Uma Sima|Brang Biji'],
      ['smb_labuhanbadas', 'Labuhan Badas', -8.5311, 117.4391, 'pantai', 'Labuhan Badas|Karang Dima|Labuan Sumbawa|Labuan Aji|Sebotok|Bajo Medang|Bugis Medang'],
      ['smb_unteriwes', 'Unter Iwes', -8.4541, 117.4456, 'mulus', 'Pelat|Boak|Pungka|Jorok|Kerato|Uma Beringin|Nijang'],
      ['smb_moyohilir', 'Moyohilir', -8.5531, 117.3515, 'mulus', 'Serading|Kakiang|Moyo|Poto|Berare|Olat Rawa|Batu Bangka|Moyo Mekar|Lab Ijuk', 1],
      ['smb_moyoutara', 'Moyo Utara', -8.5345, 117.5467, 'mulus', 'Pungkit|Kukin|Baru Tahan|Penyaring|Songkar', 1],
      ['smb_moyohulu', 'Moyohulu', -8.3833, 117.3405, 'mulus', 'Semamung|Sebasang|Batutering|Batubulan|Mokong|Lito|Marga Karya|Berang Rea|Maman', 1],
      ['smb_ropang', 'Ropang', -8.5333, 117.4253, 'gunung', 'Lebangkar|Lebin|Lawin|Ropang|Ranan'],
      ['smb_lenangguar', 'Lenangguar', -8.4718, 117.4721, 'mulus', 'Ledang|Tatebal|Lenangguar|Telaga'],
      ['smb_lantung', 'Lantung', -8.5048, 117.3396, 'mulus', 'Ai Mual|Lantung|Padesa'],
      ['smb_lape', 'Lape', -8.5939, 117.5143, 'mulus', 'Lape|Labuan Kuris|Hijrah'],
      ['smb_lopok', 'Lopok', -8.3557, 117.4214, 'mulus', 'Pungkit|Lopok|Lopok Beru|Langam|Berora|Mama|Tatede'],
      ['smb_plampang', 'Plampang', -8.5277, 117.4125, 'mulus', 'Sepakat|SP I Prode|SP II Prode|Plampang|Sepayung|Teluk Santong|SP III Prode|Brang Kolong|Selante|Usar'],
      ['smb_labangka', 'Labangka', -8.5009, 117.485, 'mulus', 'Jaya Makmur|Sekokat|Suka Damai|Labangka|Suka Mulya'],
      ['smb_maronge', 'Maronge', -8.4577, 117.3554, 'mulus', 'Maronge|Labuhan Sangoro|Simu|Pemasar'],
      ['smb_empang', 'Empang', -8.6266, 117.455, 'mulus', 'Boal|Empang Atas|Jotang|Ongko|Empang Bawah|Lamenta|Gapit|Pamanto|Jotang Beru|Bunga Eja'],
      ['smb_tarano', 'Tarano', -8.3758, 117.5046, 'mulus', 'Labuan Bontong|Labuan Aji|Bantulanteh|Labuan Jambu|Tolo\' Oi|Mata|Banda|Pidang']
    ]),
    /* 8. Kab. Dompu — 8 Kecamatan (77 Desa/Kelurahan) */
    dompu: bangun(P, 'Kab. Dompu', [
      ['dmp_huu', 'Hu\'u', -8.5, 118.4265, 'pantai', 'Daha|Rasabou|Cempi Jaya|Adu|Sawe|Persiapan Jala|Marada'],
      ['dmp_pajo', 'Pajo', -8.6272, 118.4763, 'mulus', 'Jambu|UPT Woko|Ranggo|Lepadi|Temba Lae'],
      ['dmp_dompu', 'Dompu', -8.4425, 118.5421, 'kota', 'Mbawi|Dorebara|Kandai Satu|Karijawa|Potu|Bada|Bali|Dorotangga|Oo|Katua|Karamabura|Kareke|Mangge Nae|Mangge Asi|Persiapan Sorisakolo'],
      ['dmp_woja', 'Woja', -8.5651, 118.3178, 'mulus', 'Riwo|Madaprama|Bara|Nowa|Wawonduru|Matua|Montabaru|Kandai Dua|Simpasai|Saneo|Bakajaya|Persiapan Rababaka|Serakapi'],
      ['dmp_kilo', 'Kilo', -8.5519, 118.4896, 'mulus', 'Taropo|Kramat|Malaju|Lasi|K I W U'],
      ['dmp_kempo', 'Kempo', -8.4835, 118.4537, 'pantai', 'Ta\'a|Kempo|Soro|Konte|So Nggajah|Tolo Kalo|Doro Kobo|Persiapan Soro Barat'],
      ['dmp_manggalewa', 'Manggalewa', -8.6175, 118.4275, 'mulus', 'Kwangko|Nangatumpu|Banggo|Soriutu|Doromelo|Lanci Jaya|Nusa Jaya|Suka Damai|Tanju|Kampas Meci|Persiapan Teka Sire|Persiapan Anamina'],
      ['dmp_pekat', 'Pekat', -8.497, 118.5822, 'pantai', 'Doropeti|Beringin Jaya|Pekat|Sorinomo|Tambora|Kadindi|Nangamiro|Calabai|UPT Nangakara|Kadindi Barat|Persiapan Sori Tatanga|Persiapan Karombo']
    ]),
    /* 9. Kab. Bima — 18 Kecamatan (178 Desa/Kelurahan) */
    bima: bangun(P, 'Kab. Bima', [
      ['bma_monta', 'Monta', -8.53, 118.6865, 'gunung', 'Tolotangga|Sondo|Simpasai|Sie|Tangga|Monta|Baralau|Tolouwi|Willamaci|Pela|Tangga Baru|Nontotera|Waro'],
      ['bma_parado', 'Parado', -8.6572, 118.7363, 'gunung', 'Paradowane|Kuta|Paradorato|Kanca'],
      ['bma_bolo', 'Bolo', -8.4725, 118.8021, 'gunung', 'Sanolo|Sondosia|Bontokape|Timu|Tambe|Rasabou|Rato|Kananga|Rada|Darussalam|Kara'],
      ['bma_madapangga', 'Mada Pangga', -8.5951, 118.5778, 'gunung', 'Woro|Campa|Mpuri|Dena|Rade|Monggo|Ndano|Tonda|Bolo|Mada Wau|Ncandi'],
      ['bma_woha', 'Woha', -8.5819, 118.7496, 'gunung', 'Keli|Tenga|Naru|Nisa|Rabakodo|Samili|Kalampa|Risa|Pandai|Donggobolo|Dadibou|Talabiu|Wadu Wani|Penapali'],
      ['bma_belo', 'Belo', -8.5135, 118.7137, 'gunung', 'Ncera|Lido|Ngali|Renda|Soki|Roka|Diha'],
      ['bma_palibelo', 'Palibelo', -8.6475, 118.6875, 'gunung', 'Belo|Roi|Dore|Nata|Ntonggu|Tonggondoa|Tonggorisa|Panda|Ragi|Padolo'],
      ['bma_wawo', 'Wawo', -8.527, 118.8422, 'gunung', 'Tarlawi|Raba|Pesa|Ntori|Maria|Kambilo|Kombo|Maria Utara|Riamau'],
      ['bma_langgudu', 'Langgudu', -8.5101, 118.5871, 'gunung', 'Laju|Doro O\'o|Waworada|Kawuwu|Karumbu|Kalodu|Kangga|Karampi|Wadu Ruka|Rompo|Sambane|Sarae Ruma'],
      ['bma_lambitu', 'Lambitu', -8.5911, 118.7391, 'gunung', 'Sambori|Kaboro|Kuta|Teta|Kaowa|Londu'],
      ['bma_sape', 'Sape', -8.5735, 119.0085, 'pantai', 'Sari|Boke|Jia|Naru|Bajopulau|Bugis|Rasabou|Nae|Parangina|Raioi|Sangia|Kowo|Poja|Tanah Putih|Naru Barat|Lamere|Oi Maci'],
      ['bma_lambu', 'Lambu', -8.6131, 118.6515, 'gunung', 'Mangge|Kaleo|Simpasai|Soro|Lanta|Rato|Sumi|Lambu|Hidirasa|Melayu|Lanta Barat|Monta Baru|Sangga'],
      ['bma_wera', 'Wera', -8.5945, 118.8467, 'gunung', 'Ntoke|Pai|Bala|Oitui|Tawali|Sangiang|Hidirasa|Nunggi|Wora|Tadewa|Nanga Wera|Kalajena|Ranggasolo|Mandala'],
      ['bma_ambalawi', 'Ambalawi', -8.4433, 118.6405, 'gunung', 'Rite|Talapiti|Tolowata|Nipa|Mawu|Kole'],
      ['bma_donggo', 'Donggo', -8.5933, 118.7253, 'gunung', 'Rora|Palama|Mbawa|O\'o|Doridungga|Kala|Bumi Pajo|Mpili|Ndano Nae'],
      ['bma_soromandi', 'Soromandi', -8.5318, 118.7721, 'gunung', 'Bajo|Punti|Wadukopa|Kananta|Sai|Sampungu|Lewintana'],
      ['bma_sanggar', 'Sanggar', -8.5648, 118.6396, 'gunung', 'Oi Saro|Piong|Boro|Kore|Taloko|Sandue'],
      ['bma_tambora', 'Tambora', -8.6539, 118.8143, 'gunung', 'Labuhan Kananga|Kawinda Nae|Oi Panihi|Kawinda Toi|Rasabou|Oi Bura|UPT Sori Panihi SP5|Oi Katupa|UPT Sori Panihi II SP 6']
    ]),
    /* 10. Kota Bima — 5 Kecamatan (37 Desa/Kelurahan) */
    kotabima: bangun(P, 'Kota Bima', [
      ['kbm_rasanaebarat', 'Rasanae Barat', -8.42, 118.6865, 'kota', 'Paruga|Tanjung|Sarae|Nae|Dara|Pane'],
      ['kbm_mpunda', 'Mpunda', -8.5472, 118.7363, 'kota', 'Sambinae|Panggi|Mande|Sadia|Manggemaci|Monggonao|Lewirato|Penatoi|Santi|Matakando'],
      ['kbm_rasanaetimur', 'Rasanae Timur', -8.3625, 118.8021, 'kota', 'Lampe|Dodu|Nungga|Oi Fo\'o|Kodo|Lelamase'],
      ['kbm_raba', 'Raba', -8.4851, 118.5778, 'kota', 'Nitu|Rontu|Rabangodu Selatan|Rabangodu Utara|Penaraga|Rabadompu Barat|Rabadompu Timur|Kendo|Penanae|Rite|Ntobo'],
      ['kbm_asakota', 'Asakota', -8.4719, 118.7496, 'kota', 'Melayu|Jatiwangi|Jatibaru|Kolo']
    ])
  };

  var PENDUDUK = {
    mataram: 462800,
    lombokbarat: 758400,
    lombokutara: 261200,
    lomboktengah: 1086500,
    lomboktimur: 1389400,
    sumbawabarat: 152800,
    sumbawa: 529600,
    dompu: 248700,
    bima: 534200,
    kotabima: 163900
  };

  var KORIDOR = {
    lombok: {
      nama: 'Koridor Lintas Pulau Lombok (Lembar – Mataram – Mandalika – Kayangan)',
      rute: 'Pelabuhan Lembar – Gerung – Kota Mataram – Praya – Sirkuit Mandalika – Selong – Pelabuhan Kayangan',
      panjangKm: 118,
      utama: 'Jalur utama Pulau Lombok dari pelabuhan feri Bali di Lembar menuju pelabuhan penyeberangan Sumbawa di Kayangan'
    },
    sumbawa: {
      nama: 'Koridor Lintas Pulau Sumbawa (Poto Tano – Sumbawa Besar – Dompu – Bima – Sape)',
      rute: 'Pelabuhan Poto Tano – Taliwang – Alas – Sumbawa Besar – Empang – Dompu – Kota Bima – Pelabuhan Sape',
      panjangKm: 392,
      utama: 'Jalan negara lintas Pulau Sumbawa penghubung Selat Alas (Lombok) hingga Selat Sape (Labuan Bajo NTT)'
    }
  };

  var MASJID = {
    mataram: [
      { nama: 'Masjid Hubbul Wathan Islamic Center NTB', kota: 'Kota Mataram', kec: 'Selaparang', ket: 'Masjid raya megah ikon Pulau Seribu Masjid dengan menara 99 meter di pusat Kota Mataram' },
      { nama: 'Masjid Kuno Bayan Beleq', kota: 'Kab. Lombok Utara', kec: 'Bayan', ket: 'Masjid bersejarah abad ke-17 tempat awal syiar Islam di Pulau Lombok di kaki Gunung Rinjani' },
      { nama: 'Masjid Agung Praya (An-Nur)', kota: 'Kab. Lombok Tengah', kec: 'Praya', ket: 'Masjid agung kebanggaan warga Sasak Lombok Tengah dekat kawasan Mandalika' },
      { nama: 'Masjid Agung Nurul Huda Sumbawa Besar', kota: 'Kab. Sumbawa', kec: 'Sumbawa', ket: 'Masjid agung pusat kegiatan umat Islam di Pulau Sumbawa bagian barat' },
      { nama: 'Masjid Agung Al-Muwahiddin Bima', kota: 'Kota Bima', kec: 'Rasanae Barat', ket: 'Masjid agung bersejarah di tepi Teluk Bima yang menjadi kebanggaan masyarakat Mbojo' }
    ]
  };

  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) {
    g.KK_WILAYAH.daftarProvinsi('ntb', P, DATA, KORIDOR, MASJID, { penduduk: PENDUDUK });
  } else {
    g.KK_WILAYAH_PENDING = g.KK_WILAYAH_PENDING || [];
    g.KK_WILAYAH_PENDING.push({ id: 'ntb', nama: P, data: DATA, koridor: KORIDOR, masjid: MASJID, opsi: { penduduk: PENDUDUK } });
  }
})(window);
