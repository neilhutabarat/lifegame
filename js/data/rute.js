/* rute.js — peta antarkota untuk Travel: kota, ruas jalan (km, tol, kapal), jalur terpendek, tarif standar.
   Sumber nyata: tarif kapal Merak–Bakauheni golongan IV Rp481.800 dan penumpang Rp22.700 (Metro TV, 2026),
   tol Jakarta–Semarang Rp473.500 golongan I (Bisnis.com, Maret 2026), travel Jakarta–Bandung Rp80.000–100.000 (Jawa Pos, Des 2025).
   Angka lain (jarak, tol ruas lain, popularitas) adalah perkiraan dan bisa disetel di sini. */
(function (g) {
  'use strict';
  /* tema = gaya pemandangan; ramai = seberapa ramai penumpang (1 = sedang) */
  var KOTA = {
    /* === PROVINSI SUMATERA UTARA (33 Kab/Kota: 8 Kota, 25 Kabupaten + Berastagi & Parapat) === */
    medan: { nama: 'Kota Medan', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'metropolis', ramai: 1.5, ket: 'Ibu kota Sumut, Masjid Raya Al-Mashun & kota terbesar Sumatra' },
    binjai: { nama: 'Kota Binjai', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'kota', ramai: 0.96, ket: 'Kota Rambutan & gerbang tol Medan–Binjai–Aceh' },
    berastagi: { nama: 'Berastagi (Tanah Karo)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'gunung', ramai: 1.05, ket: 'Gunung Sibayak, Taman Simalem & kebun jeruk Berastagi' },
    tebingtinggi: { nama: 'Kota Tebing Tinggi', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'kota', ramai: 0.92, ket: 'Kota Lemang & persimpangan Tol Trans Sumatera menuju Siantar–Kisaran' },
    siantar: { nama: 'Kota Pematangsiantar', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'kotaBesar', ramai: 1.08, ket: 'Kota Roti Ketawa, Gerbang Danau Toba & Simpang Dua' },
    parapat: { nama: 'Parapat (Danau Toba)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'danau', ramai: 1.15, ket: 'Pintu Danau Toba, Pelabuhan Ajibata–Samosir' },
    kisaran: { nama: 'Kab. Asahan (Kisaran)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'sawit', ramai: 0.95, ket: 'Kota Kisaran, Masjid Agung Achmad Bakrie & Air Terjun Ponot' },
    rantauprapat: { nama: 'Kab. Labuhanbatu (Rantauprapat)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'sawit', ramai: 0.94, ket: 'Rantauprapat, simpul utama Lintas Timur Sumatera' },
    tanjungbalai: { nama: 'Kota Tanjungbalai', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'pelabuhan', ramai: 0.92, ket: 'Kota Kerang di Muara Sungai Asahan & Pelabuhan Teluk Nibung' },
    sibolga: { nama: 'Kota Sibolga', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'pelabuhan', ramai: 0.96, ket: 'Kota Ikan, Teluk Tapian Nauli & Feri ASDP ke Pulau Nias' },
    padangsidimpuan: { nama: 'Kota Padangsidimpuan', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'kota', ramai: 1.02, ket: 'Kota Salak, pusat perdagangan Tapanuli Bagian Selatan' },
    gunungsitoli: { nama: 'Kota Gunungsitoli (Nias)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'pelabuhan', ramai: 0.9, ket: 'Kota utama Kepulauan Nias, gerbang wisata selancar & budaya megalitik' },
    deliserdang: { nama: 'Kab. Deli Serdang (Lubuk Pakam)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'kotaBesar', ramai: 1.25, ket: 'Lubuk Pakam, Bandara Internasional Kualanamu & penyangga Medan' },
    langkat: { nama: 'Kab. Langkat (Stabat)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'sawit', ramai: 1.02, ket: 'Stabat, Masjid Azizi Tanjung Pura, Bukit Lawang & perbatasan Aceh' },
    karo: { nama: 'Kab. Karo (Kabanjahe)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'gunung', ramai: 1.04, ket: 'Dataran tinggi Kabanjahe–Berastagi & Kaldera Toba Utara' },
    serdangbedagai: { nama: 'Kab. Serdang Bedagai (Sei Rampah)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'pantai', ramai: 0.96, ket: 'Sei Rampah, Pantai Cermin & koridor tol Medan–Tebing Tinggi' },
    simalungun: { nama: 'Kab. Simalungun (Raya)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'gunung', ramai: 1.05, ket: 'Pematang Raya, KEK Sei Mangkei, Perkebunan Teh Sidamanik & Parapat' },
    batubara: { nama: 'Kab. Batu Bara (Lima Puluh)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'pelabuhan', ramai: 0.95, ket: 'Lima Puluh, Kawasan Industri Kuala Tanjung & Indrapura' },
    labuhanbatuutara: { nama: 'Kab. Labuhanbatu Utara (Aek Kanopan)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'sawit', ramai: 0.88, ket: 'Aek Kanopan, Aek Korsik & Lintas Timur Sumatera' },
    labuhanbatuselatan: { nama: 'Kab. Labuhanbatu Selatan (Kotapinang)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'sawit', ramai: 0.9, ket: 'Kotapinang & Torgamba, perbatasan langsung Sumut–Riau' },
    dairi: { nama: 'Kab. Dairi (Sidikalang)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'gunung', ramai: 0.9, ket: 'Sidikalang, sentra Kopi Sidikalang & Taman Wisata Iman Sitinjo' },
    pakpakbharat: { nama: 'Kab. Pakpak Bharat (Salak)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'gunung', ramai: 0.78, ket: 'Kota Salak, perbatasan Aceh–Sumut via Subulussalam' },
    toba: { nama: 'Kab. Toba (Balige)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'danau', ramai: 1.02, ket: 'Balige, Kaldera Danau Toba Selatan, Ajibata & Bandara Silangit' },
    samosir: { nama: 'Kab. Samosir (Pangururan)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'danau', ramai: 0.98, ket: 'Pulau Samosir di tengah Danau Toba, Tomok, Tuktuk & Pangururan' },
    humbahas: { nama: 'Kab. Humbang Hasundutan (Doloksanggul)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'gunung', ramai: 0.86, ket: 'Doloksanggul, Geosite Sipinsur & Lembah Bakkara' },
    tapanuliutara: { nama: 'Kab. Tapanuli Utara (Tarutung)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'gunung', ramai: 0.95, ket: 'Tarutung, Salib Kasih & Bandara Internasional Silangit Siborongborong' },
    tapanulitengah: { nama: 'Kab. Tapanuli Tengah (Pandan)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'pantai', ramai: 0.92, ket: 'Pandan, Pantai Bosur, Barus Titik Nol Islam Nusantara' },
    tapanuliselatan: { nama: 'Kab. Tapanuli Selatan (Sipirok)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'gunung', ramai: 0.9, ket: 'Sipirok, Masjid Syahrun Nur & Batang Toru' },
    paluta: { nama: 'Kab. Padang Lawas Utara (Gunungtua)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'sawit', ramai: 0.84, ket: 'Gunungtua, Candi Bahal Portibi & Padang Bolak' },
    padanglawas: { nama: 'Kab. Padang Lawas (Sibuhuan)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'sawit', ramai: 0.85, ket: 'Sibuhuan, gerbang Tapanuli Selatan menuju Riau (Rokan Hulu)' },
    madina: { nama: 'Kab. Mandailing Natal (Panyabungan)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'gunung', ramai: 0.92, ket: 'Panyabungan, Taman Nasional Batang Gadis & perbatasan Sumut–Sumbar' },
    nias: { nama: 'Kab. Nias (Gido)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'pantai', ramai: 0.78, ket: 'Gido & pesisir timur Pulau Nias' },
    niasselatan: { nama: 'Kab. Nias Selatan (Teluk Dalam)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'pantai', ramai: 0.86, ket: 'Teluk Dalam, Bawomataluo Lompat Batu & Pantai Sorake' },
    niasutara: { nama: 'Kab. Nias Utara (Lotu)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'pantai', ramai: 0.76, ket: 'Lotu, Pantai Tureloto & pesisir utara Pulau Nias' },
    niasbarat: { nama: 'Kab. Nias Barat (Lahomi)', pulau: 'Sumatra', prov: 'Sumatera Utara', tema: 'pantai', ramai: 0.74, ket: 'Lahomi, Sirombu & Kepulauan Hinako' },
    /* === PROVINSI RIAU (12 Kab/Kota: 2 Kota, 10 Kabupaten) === */
    pekanbaru: { nama: 'Kota Pekanbaru', pulau: 'Sumatra', prov: 'Riau', tema: 'kotaBesar', ramai: 1.32, ket: 'Ibu kota Riau, Kota Bertuah, Masjid Raya An-Nur & Jembatan Siak' },
    dumai: { nama: 'Kota Dumai', pulau: 'Sumatra', prov: 'Riau', tema: 'pelabuhan', ramai: 1.12, ket: 'Kota Pelabuhan & Kilang Minyak di Selat Malaka, ujung Tol Permai' },
    kampar: { nama: 'Kab. Kampar (Bangkinang)', pulau: 'Sumatra', prov: 'Riau', tema: 'sungai', ramai: 1.05, ket: 'Bangkinang, Candi Muara Takus & Tol Pekanbaru–Sumbar' },
    siak: { nama: 'Kab. Siak (Sri Indrapura)', pulau: 'Sumatra', prov: 'Riau', tema: 'budaya', ramai: 1.0, ket: 'Istana Siak Sri Indrapura, Sungai Siak & Pelabuhan Tanjung Buton ke Kepri' },
    pelalawan: { nama: 'Kab. Pelalawan (Pangkalan Kerinci)', pulau: 'Sumatra', prov: 'Riau', tema: 'sawit', ramai: 0.98, ket: 'Pangkalan Kerinci, Taman Nasional Tesso Nilo & Ombak Bono Kampar' },
    bengkalis: { nama: 'Kab. Bengkalis', pulau: 'Sumatra', prov: 'Riau', tema: 'pelabuhan', ramai: 1.02, ket: 'Pulau Bengkalis, Kota Industri Duri & Pulau Rupat di Selat Malaka' },
    meranti: { nama: 'Kab. Kep. Meranti (Selatpanjang)', pulau: 'Sumatra', prov: 'Riau', tema: 'pantai', ramai: 0.9, ket: 'Selatpanjang, kepulauan penghasil sagu & gerbang laut Riau–Kepri' },
    rokanhulu: { nama: 'Kab. Rokan Hulu (Pasir Pengaraian)', pulau: 'Sumatra', prov: 'Riau', tema: 'sawit', ramai: 0.95, ket: 'Pasir Pengaraian, Negeri Seribu Suluk & perbatasan Riau–Sumut' },
    rokanhilir: { nama: 'Kab. Rokan Hilir (Bagansiapiapi)', pulau: 'Sumatra', prov: 'Riau', tema: 'pantai', ramai: 0.96, ket: 'Bagansiapiapi, Bagan Batu & gerbang Lintas Timur Riau–Sumut' },
    inhu: { nama: 'Kab. Indragiri Hulu (Rengat)', pulau: 'Sumatra', prov: 'Riau', tema: 'sungai', ramai: 0.94, ket: 'Rengat, Taman Nasional Bukit Tiga Puluh & Lintas Timur Sumatera' },
    inhil: { nama: 'Kab. Indragiri Hilir (Tembilahan)', pulau: 'Sumatra', prov: 'Riau', tema: 'sungai', ramai: 0.96, ket: 'Negeri Seribu Jembatan Tembilahan & perbatasan Riau–Jambi' },
    kuansing: { nama: 'Kab. Kuantan Singingi (Teluk Kuantan)', pulau: 'Sumatra', prov: 'Riau', tema: 'sungai', ramai: 0.94, ket: 'Teluk Kuantan, Festival Pacu Jalur & Lintas Tengah ke Sumbar' },
    /* === PROVINSI SUMATERA BARAT (19 Kab/Kota: 7 Kota, 12 Kabupaten) === */
    padang: { nama: 'Kota Padang', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'pantai', ramai: 1.38, ket: 'Ibu kota Sumbar, Pantai Padang, Masjid Raya & Pelabuhan Teluk Bayur' },
    bukittinggi: { nama: 'Kota Bukittinggi', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'gunung', ramai: 1.2, ket: 'Jam Gadang, Ngarai Sianok & Lobang Jepang' },
    padangpanjang: { nama: 'Kota Padang Panjang', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'gunung', ramai: 0.94, ket: 'Kota Serambi Mekkah, Lembah Anai & PDIKM' },
    payakumbuh: { nama: 'Kota Payakumbuh', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'kota', ramai: 1.05, ket: 'Kota Batiah, Kelok 9 & Lembah Harau' },
    kotasolok: { nama: 'Kota Solok', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'kota', ramai: 0.98, ket: 'Kota Beras Serambi Madinah di persimpangan Lintas Tengah Sumatera' },
    sawahlunto: { nama: 'Kota Sawahlunto', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'budaya', ramai: 0.9, ket: 'Kota Wisata Tambang Batubara Warisan Dunia UNESCO' },
    pariaman: { nama: 'Kota Pariaman', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'pantai', ramai: 0.96, ket: 'Pantai Gandoriah, Pulau Angso Duo & Pesta Tabuik' },
    agam: { nama: 'Kab. Agam (Lubuk Basung)', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'danau', ramai: 1.02, ket: 'Lubuk Basung, Danau Maninjau & Kelok 44' },
    limapuluhkota: { nama: 'Kab. Lima Puluh Kota (Sarilamak)', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'gunung', ramai: 0.96, ket: 'Sarilamak, Lembah Harau & Jembatan Kelok 9 menuju Riau' },
    tanahdatar: { nama: 'Kab. Tanah Datar (Batusangkar)', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'budaya', ramai: 1.0, ket: 'Istano Basa Pagaruyung Batusangkar & Danau Singkarak Timur' },
    padangpariaman: { nama: 'Kab. Padang Pariaman (Parit Malintang)', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'pantai', ramai: 1.02, ket: 'Parit Malintang, Bandara Minangkabau & Tol Padang–Sicincin' },
    pasaman: { nama: 'Kab. Pasaman (Lubuk Sikaping)', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'gunung', ramai: 0.9, ket: 'Lubuk Sikaping, Tugu Khatulistiwa Bonjol & perbatasan Sumbar–Sumut' },
    pasamanbarat: { nama: 'Kab. Pasaman Barat (Simpang Ampek)', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'sawit', ramai: 0.96, ket: 'Simpang Ampek, Air Bangis & perkebunan sawit pesisir barat' },
    pesisirselatan: { nama: 'Kab. Pesisir Selatan (Painan)', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'pantai', ramai: 0.98, ket: 'Painan, Kawasan Wisata Mandeh, Pantai Carocok & jalur ke Bengkulu' },
    solok: { nama: 'Kab. Solok (Arosuka)', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'danau', ramai: 0.98, ket: 'Arosuka, Danau Singkarak, Danau Diateh–Dibawah & Kebun Teh Alahan Panjang' },
    solokselatan: { nama: 'Kab. Solok Selatan (Padang Aro)', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'gunung', ramai: 0.86, ket: 'Padang Aro, Kawasan Seribu Rumah Gadang & kaki Gunung Kerinci' },
    sijunjung: { nama: 'Kab. Sijunjung (Muaro)', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'gunung', ramai: 0.88, ket: 'Muaro Sijunjung, Geopark Silokek & gerbang Lintas Tengah' },
    dharmasraya: { nama: 'Kab. Dharmasraya (Pulau Punjung)', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'sawit', ramai: 0.94, ket: 'Pulau Punjung, perbatasan strategis Sumbar–Jambi (Lintas Sumatera)' },
    mentawai: { nama: 'Kab. Kep. Mentawai (Tuapejat)', pulau: 'Sumatra', prov: 'Sumatera Barat', tema: 'pantai', ramai: 0.88, ket: 'Kepulauan Mentawai, Tuapejat, Siberut & surga selancar dunia' },
    /* === PROVINSI JAMBI (11 Kab/Kota: 2 Kota, 9 Kabupaten) === */
    jambi: { nama: 'Kota Jambi', pulau: 'Sumatra', prov: 'Jambi', tema: 'sungai', ramai: 1.05, ket: 'Ibu Kota Jambi di tepian Sungai Batanghari & Jembatan Gentala Arasy' },
    sungaipenuh: { nama: 'Kota Sungai Penuh', pulau: 'Sumatra', prov: 'Jambi', tema: 'gunung', ramai: 0.90, ket: 'Kota lembah Kerinci, Masjid Agung Pondok Tinggi & gerbang Taman Nasional' },
    muarojambi: { nama: 'Kab. Muaro Jambi (Sengeti)', pulau: 'Sumatra', prov: 'Jambi', tema: 'sungai', ramai: 0.94, ket: 'Sengeti, Kompleks Candi Muaro Jambi & gerbang Timur Jambi–Palembang' },
    batanghari: { nama: 'Kab. Batanghari (Muara Bulian)', pulau: 'Sumatra', prov: 'Jambi', tema: 'sungai', ramai: 0.90, ket: 'Muara Bulian & Muara Tembesi, simpul tengah aliran Sungai Batanghari' },
    tanjabbarat: { nama: 'Kab. Tanjung Jabung Barat (Kuala Tungkal)', pulau: 'Sumatra', prov: 'Jambi', tema: 'pantai', ramai: 0.92, ket: 'Kuala Tungkal, pelabuhan pesisir timur & gerbang lintas Riau' },
    tanjabtimur: { nama: 'Kab. Tanjung Jabung Timur (Muara Sabak)', pulau: 'Sumatra', prov: 'Jambi', tema: 'pantai', ramai: 0.86, ket: 'Muara Sabak, Nipah Panjang & muara hilir Sungai Batanghari' },
    sarolangun: { nama: 'Kab. Sarolangun', pulau: 'Sumatra', prov: 'Jambi', tema: 'sawit', ramai: 0.92, ket: 'Sarolangun & Singkut, simpul strategis Lintas Tengah Jambi–Sumsel' },
    merangin: { nama: 'Kab. Merangin (Bangko)', pulau: 'Sumatra', prov: 'Jambi', tema: 'gunung', ramai: 0.92, ket: 'Bangko, Geopark Merangin, Tabir & gerbang dataran tinggi Jangkat' },
    kerinci: { nama: 'Kab. Kerinci (Siulak)', pulau: 'Sumatra', prov: 'Jambi', tema: 'gunung', ramai: 0.90, ket: 'Siulak, Danau Kerinci, Kebun Teh Kayu Aro & atap Sumatera Gunung Kerinci' },
    bungo: { nama: 'Kab. Bungo (Muaro Bungo)', pulau: 'Sumatra', prov: 'Jambi', tema: 'sawit', ramai: 0.96, ket: 'Muaro Bungo, bandara regional & simpul utama Lintas Tengah Sumbar–Jambi' },
    tebo: { nama: 'Kab. Tebo (Muara Tebo)', pulau: 'Sumatra', prov: 'Jambi', tema: 'sawit', ramai: 0.90, ket: 'Muara Tebo & Rimbo Bujang, penghubung Lintas Tengah dan Lintas Timur' },
    /* === PROVINSI SUMATERA SELATAN (17 Kab/Kota: 4 Kota, 13 Kabupaten) === */
    palembang: { nama: 'Kota Palembang', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'sungai', ramai: 1.35, ket: 'Ibu Kota Sumsel, Jembatan Ampera, Benteng Kuto Besak & Sungai Musi' },
    prabumulih: { nama: 'Kota Prabumulih', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'sawit', ramai: 1.0, ket: 'Kota Nanas, simpul Tol Indralaya–Prabumulih & kawasan migas' },
    pagaralam: { nama: 'Kota Pagar Alam', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'gunung', ramai: 0.94, ket: 'Kaki Gunung Dempo, hamparan kebun teh & megalitikum Besemah' },
    lubuklinggau: { nama: 'Kota Lubuklinggau', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'kotaBesar', ramai: 1.02, ket: 'Gerbang barat Lintas Tengah Sumsel–Bengkulu & Bukit Sulap' },
    oganilir: { nama: 'Kab. Ogan Ilir (Indralaya)', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'sungai', ramai: 0.96, ket: 'Indralaya, kawasan kampus Unsri & gerbang Tol Palindra' },
    oki: { nama: 'Kab. Ogan Komering Ilir (Kayuagung)', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'sungai', ramai: 0.98, ket: 'Kayuagung, sentra tenun Tajung & koridor Tol Kayuagung–Lampung' },
    muaraenim: { nama: 'Kab. Muara Enim', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'bukit', ramai: 1.0, ket: 'Muara Enim & Tanjung Enim, sentra tambang batubara & energi nasional' },
    pali: { nama: 'Kab. PALI (Talang Ubi)', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'sawit', ramai: 0.88, ket: 'Pendopo Talang Ubi, Candi Bumi Ayu & sentra migas pedalaman' },
    lahat: { nama: 'Kab. Lahat', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'gunung', ramai: 0.96, ket: 'Bukit Serelo (Bukit Jempol), seribu air terjun & lembah Lematang' },
    empatlawang: { nama: 'Kab. Empat Lawang (Tebing Tinggi)', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'gunung', ramai: 0.88, ket: 'Tebing Tinggi, pertemuan Sungai Musi & jalur Lintas Tengah menuju Bengkulu' },
    musirawas: { nama: 'Kab. Musi Rawas (Muara Beliti)', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'sawit', ramai: 0.92, ket: 'Muara Beliti, Danau Aur & lumbung pangan barat Sumatera Selatan' },
    muratara: { nama: 'Kab. Musi Rawas Utara (Rupit)', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'sawit', ramai: 0.86, ket: 'Muara Rupit, gerbang Lintas Tengah Sumsel–Jambi & Bukit Barisan' },
    muba: { nama: 'Kab. Musi Banyuasin (Sekayu)', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'sawit', ramai: 0.98, ket: 'Sekayu, Bayung Lencir & koridor Lintas Timur Jambi–Palembang' },
    banyuasin: { nama: 'Kab. Banyuasin (Pangkalan Balai)', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'sungai', ramai: 1.0, ket: 'Pangkalan Balai, Sungsang & Pelabuhan Tanjung Api-Api' },
    oku: { nama: 'Kab. Ogan Komering Ulu (Baturaja)', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'bukit', ramai: 0.96, ket: 'Baturaja, Gua Putri & simpul Lintas Tengah menuju Lampung' },
    okutimur: { nama: 'Kab. OKU Timur (Martapura)', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'sawit', ramai: 0.94, ket: 'Martapura & Belitang, lumbung beras terbesar Sumatera Selatan' },
    okuselatan: { nama: 'Kab. OKU Selatan (Muaradua)', pulau: 'Sumatra', prov: 'Sumatera Selatan', tema: 'gunung', ramai: 0.90, ket: 'Muaradua, Danau Ranau & perbatasan selatan Bukit Barisan' },
    /* === PROVINSI KEPULAUAN BANGKA BELITUNG (7 Kab/Kota: 1 Kota, 6 Kabupaten) === */
    pangkalpinang: { nama: 'Kota Pangkalpinang', pulau: 'Sumatra', prov: 'Kep. Bangka Belitung', tema: 'pantai', ramai: 1.05, ket: 'Ibu Kota Babel, Pantai Pasir Padi & Masjid Agung Kubah Timah' },
    bangka: { nama: 'Kab. Bangka (Sungailiat)', pulau: 'Sumatra', prov: 'Kep. Bangka Belitung', tema: 'pantai', ramai: 0.94, ket: 'Sungailiat, Pantai Parai Tenggiri, Matras & Belinyu' },
    bangkabarat: { nama: 'Kab. Bangka Barat (Mentok)', pulau: 'Sumatra', prov: 'Kep. Bangka Belitung', tema: 'pelabuhan', ramai: 0.92, ket: 'Mentok, Pelabuhan Feri Tanjung Kalian & Wisma Ranggam Menumbing' },
    bangkatengah: { nama: 'Kab. Bangka Tengah (Koba)', pulau: 'Sumatra', prov: 'Kep. Bangka Belitung', tema: 'pantai', ramai: 0.90, ket: 'Koba, Danau Kaolin & Pantai Tapak Antu' },
    bangkaselatan: { nama: 'Kab. Bangka Selatan (Toboali)', pulau: 'Sumatra', prov: 'Kep. Bangka Belitung', tema: 'pantai', ramai: 0.88, ket: 'Toboali, Benteng Toboali & Pelabuhan Feri Sadai' },
    belitung: { nama: 'Kab. Belitung (Tanjung Pandan)', pulau: 'Sumatra', prov: 'Kep. Bangka Belitung', tema: 'pantai', ramai: 0.98, ket: 'Tanjung Pandan, Pantai Tanjung Tinggi & Batu Granit Laskar Pelangi' },
    belitungtimur: { nama: 'Kab. Belitung Timur (Manggar)', pulau: 'Sumatra', prov: 'Kep. Bangka Belitung', tema: 'pantai', ramai: 0.86, ket: 'Manggar Kota 1001 Warung Kopi, Museum Kata Andrea Hirata & Gantung' },
    /* === PROVINSI BENGKULU (10 Kab/Kota: 1 Kota, 9 Kabupaten) === */
    bengkulu: { nama: 'Kota Bengkulu', pulau: 'Sumatra', prov: 'Bengkulu', tema: 'pantai', ramai: 1.06, ket: 'Ibu Kota Bumi Rafflesia, Pantai Panjang, Benteng Marlborough & Rumah Bung Karno' },
    bengkulutengah: { nama: 'Kab. Bengkulu Tengah (Karang Tinggi)', pulau: 'Sumatra', prov: 'Bengkulu', tema: 'gunung', ramai: 0.90, ket: 'Karang Tinggi, kawasan sejuk Liku Sembilan & Gerbang Tol Bengkulu–Taba Penanjung' },
    bengkuluutara: { nama: 'Kab. Bengkulu Utara (Arga Makmur)', pulau: 'Sumatra', prov: 'Bengkulu', tema: 'pantai', ramai: 0.94, ket: 'Arga Makmur, pesisir Ketahun–Lais & Pulau Enggano di Samudra Hindia' },
    mukomuko: { nama: 'Kab. Mukomuko', pulau: 'Sumatra', prov: 'Bengkulu', tema: 'pantai', ramai: 0.91, ket: 'Gerbang utara Jalinbar Bengkulu perbatasan Sumbar, Pantai Abrasi & Sungai Manjuto' },
    lebong: { nama: 'Kab. Lebong (Tubei / Muara Aman)', pulau: 'Sumatra', prov: 'Bengkulu', tema: 'gunung', ramai: 0.86, ket: 'Muara Aman, Danau Tes & kawasan pegunungan TNKS yang sejuk' },
    rejanglebong: { nama: 'Kab. Rejang Lebong (Curup)', pulau: 'Sumatra', prov: 'Bengkulu', tema: 'gunung', ramai: 0.98, ket: 'Curup kota dingin di kaki Gunung Kaba, Danau Mas Harun Bastari & jalur ke Lubuklinggau' },
    kepahiang: { nama: 'Kab. Kepahiang', pulau: 'Sumatra', prov: 'Bengkulu', tema: 'gunung', ramai: 0.92, ket: 'Kebun Teh Kabawetan, Air Terjun Sengkuang & persimpangan ke Empat Lawang Sumsel' },
    seluma: { nama: 'Kab. Seluma (Tais)', pulau: 'Sumatra', prov: 'Bengkulu', tema: 'mulus', ramai: 0.90, ket: 'Tais, pesisir Pasar Seluma & koridor Jalinbar selatan Kota Bengkulu' },
    bengkuluselatan: { nama: 'Kab. Bengkulu Selatan (Manna)', pulau: 'Sumatra', prov: 'Bengkulu', tema: 'pantai', ramai: 0.93, ket: 'Manna, Pantai Pasar Bawah & jalur lintas pegunungan menuju Pagar Alam' },
    kaur: { nama: 'Kab. Kaur (Bintuhan)', pulau: 'Sumatra', prov: 'Bengkulu', tema: 'pantai', ramai: 0.89, ket: 'Bintuhan, Pantai Laguna Samudra & gerbang selatan Bengkulu menuju Krui Lampung' },
    /* === PROVINSI LAMPUNG (15 Kab/Kota: 2 Kota, 13 Kabupaten · Gerbang Selatan Sumatera ↔ Jawa) === */
    lampung: { nama: 'Kota Bandar Lampung', pulau: 'Sumatra', prov: 'Lampung', tema: 'pantai', ramai: 1.15, ket: 'Ibu Kota Lampung, Teluk Betung, Tanjung Karang & gerbang selatan Trans-Sumatera' },
    metro: { nama: 'Kota Metro', pulau: 'Sumatra', prov: 'Lampung', tema: 'kotaBesar', ramai: 0.96, ket: 'Kota pendidikan & perdagangan di tengah Lampung, Taman Merdeka & Masjid Taqwa' },
    lampungselatan: { nama: 'Kab. Lampung Selatan (Kalianda)', pulau: 'Sumatra', prov: 'Lampung', tema: 'pantai', ramai: 1.04, ket: 'Kalianda, Menara Siger, Gunung Rajabasa & Pelabuhan Feri Bakauheni' },
    pesawaran: { nama: 'Kab. Pesawaran (Gedong Tataan)', pulau: 'Sumatra', prov: 'Lampung', tema: 'pantai', ramai: 0.95, ket: 'Gedong Tataan, Pulau Pahawang & Teluk Lampung barat' },
    pringsewu: { nama: 'Kab. Pringsewu', pulau: 'Sumatra', prov: 'Lampung', tema: 'mulus', ramai: 0.94, ket: 'Kota bambu seribu, jalur Jalinbar ramai & sentra kuliner Lampung' },
    tanggamus: { nama: 'Kab. Tanggamus (Kota Agung)', pulau: 'Sumatra', prov: 'Lampung', tema: 'gunung', ramai: 0.93, ket: 'Kota Agung, Teluk Kiluan (lumba-lumba) & kaki Gunung Tanggamus' },
    pesisirbarat: { nama: 'Kab. Pesisir Barat (Krui)', pulau: 'Sumatra', prov: 'Lampung', tema: 'pantai', ramai: 0.90, ket: 'Krui, Pantai Tanjung Setia (surfing dunia) & gerbang Jalinbar dari Bengkulu' },
    lampungbarat: { nama: 'Kab. Lampung Barat (Liwa)', pulau: 'Sumatra', prov: 'Lampung', tema: 'gunung', ramai: 0.91, ket: 'Liwa dataran tinggi sejuk, Danau Ranau & perkebunan kopi Robusta' },
    lampungtengah: { nama: 'Kab. Lampung Tengah (Gunung Sugih)', pulau: 'Sumatra', prov: 'Lampung', tema: 'mulus', ramai: 1.00, ket: 'Gunung Sugih & Terbanggi Besar, simpul utama Tol Trans-Sumatera' },
    lampungtimur: { nama: 'Kab. Lampung Timur (Sukadana)', pulau: 'Sumatra', prov: 'Lampung', tema: 'mulus', ramai: 0.95, ket: 'Sukadana, Taman Nasional Way Kambas (konservasi gajah Sumatera) & Pantai Kerang Mas' },
    lampungutara: { nama: 'Kab. Lampung Utara (Kotabumi)', pulau: 'Sumatra', prov: 'Lampung', tema: 'mulus', ramai: 0.96, ket: 'Kotabumi, simpul Jalan Lintas Tengah Sumatera & Bukit Kemuning' },
    waykanan: { nama: 'Kab. Way Kanan (Blambangan Umpu)', pulau: 'Sumatra', prov: 'Lampung', tema: 'mulus', ramai: 0.90, ket: 'Blambangan Umpu, Air Terjun Putri Malu & perbatasan OKU Timur Sumsel' },
    tulangbawangbarat: { nama: 'Kab. Tulang Bawang Barat (Panaragan)', pulau: 'Sumatra', prov: 'Lampung', tema: 'mulus', ramai: 0.89, ket: 'Panaragan, Islamic Center Tubaba (Masjid 99 Cahaya) & Tol Terpeka' },
    tulangbawang: { nama: 'Kab. Tulang Bawang (Menggala)', pulau: 'Sumatra', prov: 'Lampung', tema: 'mulus', ramai: 0.92, ket: 'Menggala, Sungai Tulang Bawang & sentra tambak udang Dipasena' },
    mesuji: { nama: 'Kab. Mesuji', pulau: 'Sumatra', prov: 'Lampung', tema: 'mulus', ramai: 0.88, ket: 'Gerbang utara Tol Trans-Sumatera Lampung berbatasan langsung dengan OKI Sumsel' },
    bakauheni: { nama: 'Pelabuhan Bakauheni', pulau: 'Sumatra', prov: 'Lampung', tema: 'pelabuhan', ramai: 0.95, ket: 'Pelabuhan ujung selatan Sumatera · Feri ASDP Selat Sunda ↔ Merak (Pulau Jawa)' },
    merak: { nama: 'Merak', pulau: 'Jawa', prov: 'Banten', tema: 'pelabuhan', ramai: 0.5, ket: 'Pelabuhan ujung Jawa' },
    cilegon: { nama: 'Kota Cilegon', pulau: 'Jawa', prov: 'Banten', tema: 'kotaBesar', ramai: 1.05, ket: 'Kota Baja & Pelabuhan Merak' },
    kabserang: { nama: 'Kab. Serang (Ciruas)', pulau: 'Jawa', prov: 'Banten', tema: 'pantai', ramai: 1.0, ket: 'Pantai Anyer & kawasan industri Cikande' },
    tangerang: { nama: 'Kota Tangerang', pulau: 'Jawa', prov: 'Banten', tema: 'metropolis', ramai: 1.45, ket: 'Bandara Soekarno-Hatta & Benteng' },
    tangsel: { nama: 'Kota Tangerang Selatan', pulau: 'Jawa', prov: 'Banten', tema: 'metropolis', ramai: 1.4, ket: 'BSD City, Serpong & Bintaro' },
    kabtangerang: { nama: 'Kab. Tangerang (Tigaraksa)', pulau: 'Jawa', prov: 'Banten', tema: 'kotaBesar', ramai: 1.25, ket: 'Tigaraksa, Cikupa & Balaraja' },
    pandeglang: { nama: 'Kab. Pandeglang', pulau: 'Jawa', prov: 'Banten', tema: 'pantai', ramai: 0.85, ket: 'Pantai Carita, Tanjung Lesung & Ujung Kulon' },
    lebak: { nama: 'Kab. Lebak (Rangkasbitung)', pulau: 'Jawa', prov: 'Banten', tema: 'gunung', ramai: 0.88, ket: 'Rangkasbitung, Sawarna & Baduy' },
    jakarta: { nama: 'Jakarta Pusat', pulau: 'Jawa', prov: 'DKI Jakarta', tema: 'metropolis', ramai: 1.6, ket: 'Ibu kota, Monas & Gambir' },
    jakut: { nama: 'Jakarta Utara', pulau: 'Jawa', prov: 'DKI Jakarta', tema: 'pantai', ramai: 1.35, ket: 'Tanjung Priok, Ancol & PIK' },
    jakbar: { nama: 'Jakarta Barat', pulau: 'Jawa', prov: 'DKI Jakarta', tema: 'metropolis', ramai: 1.4, ket: 'Kota Tua, Glodok & Kembangan' },
    jaksel: { nama: 'Jakarta Selatan', pulau: 'Jawa', prov: 'DKI Jakarta', tema: 'metropolis', ramai: 1.55, ket: 'SCBD, Blok M & Kemang' },
    jaktim: { nama: 'Jakarta Timur', pulau: 'Jawa', prov: 'DKI Jakarta', tema: 'kotaBesar', ramai: 1.45, ket: 'TMII, Rawamangun & Cakung' },
    kepseribu: { nama: 'Kepulauan Seribu', pulau: 'Jawa', prov: 'DKI Jakarta', tema: 'pantai', ramai: 0.9, ket: 'Pulau Tidung, Pari & Harapan' },
    bandung: { nama: 'Kota Bandung', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'gunung', ramai: 1.5, ket: 'Kota Kembang, Gedung Sate & Dago' },
    bekasi: { nama: 'Kota Bekasi', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'metropolis', ramai: 1.4, ket: 'Kota Patriot, Summarecon & Kalimalang' },
    depok: { nama: 'Kota Depok', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'metropolis', ramai: 1.35, ket: 'Margonda, UI & Kubah Mas' },
    bogor: { nama: 'Kota Bogor', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'gunung', ramai: 1.35, ket: 'Kebun Raya Bogor & Kota Hujan' },
    cimahi: { nama: 'Kota Cimahi', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'kotaBesar', ramai: 1.1, ket: 'Kota Militer & Industri Tekstil' },
    sukabumi: { nama: 'Kota Sukabumi', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'gunung', ramai: 1.0, ket: 'Kaki Gunung Gede Pangrango' },
    tasikmalaya: { nama: 'Kota Tasikmalaya', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'budaya', ramai: 1.15, ket: 'Kota Santri & Kerajinan Bordir' },
    cirebon: { nama: 'Kota Cirebon', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'pantai', ramai: 1.15, ket: 'Kota Udang, Keraton Kasepuhan & Pantura' },
    banjar: { nama: 'Kota Banjar', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'kota', ramai: 0.85, ket: 'Gerbang Timur Jawa Barat' },
    kabbogor: { nama: 'Kab. Bogor (Cibinong)', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'gunung', ramai: 1.35, ket: 'Cibinong, Puncak & Sentul' },
    kabsukabumi: { nama: 'Kab. Sukabumi (Palabuhanratu)', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'pantai', ramai: 0.95, ket: 'Geopark Ciletuh & Palabuhanratu' },
    cianjur: { nama: 'Kab. Cianjur', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'gunung', ramai: 1.0, ket: 'Puncak Cipanas & Beras Pandanwangi' },
    kabbandung: { nama: 'Kab. Bandung (Soreang)', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'gunung', ramai: 1.25, ket: 'Soreang, Ciwidey & Kawah Putih' },
    garut: { nama: 'Kab. Garut', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'gunung', ramai: 1.05, ket: 'Dodol Garut, Papandayan & Cipanas' },
    kabtasikmalaya: { nama: 'Kab. Tasikmalaya (Singaparna)', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'gunung', ramai: 0.95, ket: 'Singaparna & Kampung Naga' },
    ciamis: { nama: 'Kab. Ciamis', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'kota', ramai: 0.9, ket: 'Galuh Ciamis & Situ Lengkong' },
    kuningan: { nama: 'Kab. Kuningan', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'gunung', ramai: 0.92, ket: 'Kaki Gunung Ciremai & Linggarjati' },
    kabcirebon: { nama: 'Kab. Cirebon (Sumber)', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'kota', ramai: 1.05, ket: 'Sumber, Batik Trusmi & Palimanan' },
    majalengka: { nama: 'Kab. Majalengka', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'kota', ramai: 0.95, ket: 'Bandara Kertajati & Terasering Panyaweuyan' },
    sumedang: { nama: 'Kab. Sumedang', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'gunung', ramai: 1.0, ket: 'Tahu Sumedang, Jatinangor & Cisumdawu' },
    indramayu: { nama: 'Kab. Indramayu', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'pantai', ramai: 0.95, ket: 'Kota Mangga & Kilang Balongan' },
    subang: { nama: 'Kab. Subang', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'gunung', ramai: 1.0, ket: 'Nanas Subang, Ciater & Pelabuhan Patimban' },
    purwakarta: { nama: 'Kab. Purwakarta', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'danau', ramai: 1.0, ket: 'Waduk Jatiluhur & Sate Maranggi' },
    karawang: { nama: 'Kab. Karawang', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'kotaBesar', ramai: 1.25, ket: 'Kota Industri & Lumbung Padi' },
    kabbekasi: { nama: 'Kab. Bekasi (Cikarang)', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'metropolis', ramai: 1.35, ket: 'Kawasan Industri Cikarang & Jababeka' },
    bandungbarat: { nama: 'Kab. Bandung Barat (Ngamprah)', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'gunung', ramai: 1.15, ket: 'Lembang, Tangkuban Parahu & Padalarang' },
    pangandaran: { nama: 'Kab. Pangandaran', pulau: 'Jawa', prov: 'Jawa Barat', tema: 'pantai', ramai: 1.1, ket: 'Pantai Pangandaran & Green Canyon' },
    semarang: { nama: 'Kota Semarang', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'kotaBesar', ramai: 1.4, ket: 'Lawang Sewu, Kota Lama & Simpang Lima' },
    solo: { nama: 'Kota Surakarta (Solo)', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'budaya', ramai: 1.25, ket: 'Keraton Surakarta & Masjid Sheikh Zayed' },
    magelang: { nama: 'Kota Magelang', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'gunung', ramai: 1.0, ket: 'Bukit Tidar & Alun-Alun Magelang' },
    salatiga: { nama: 'Kota Salatiga', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'gunung', ramai: 0.95, ket: 'Kota Sejuk Kaki Merbabu' },
    pekalongan: { nama: 'Kota Pekalongan', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'budaya', ramai: 1.05, ket: 'Kota Batik Dunia' },
    tegal: { nama: 'Kota Tegal', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'pantai', ramai: 1.05, ket: 'Kota Bahari & Warteg Nusantara' },
    cilacap: { nama: 'Kab. Cilacap', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'pantai', ramai: 1.0, ket: 'Nusakambangan & Pantai Teluk Penyu' },
    banyumas: { nama: 'Kab. Banyumas (Purwokerto)', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'gunung', ramai: 1.15, ket: 'Purwokerto, Baturraden & Mendoan' },
    purbalingga: { nama: 'Kab. Purbalingga', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'gunung', ramai: 0.9, ket: 'Kaki Slamet & Owabong' },
    banjarnegara: { nama: 'Kab. Banjarnegara', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'gunung', ramai: 0.92, ket: 'Dataran Tinggi Dieng & Dawet Ayu' },
    kebumen: { nama: 'Kab. Kebumen', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'pantai', ramai: 0.95, ket: 'Pantai Menganti & Geopark Karangsambung' },
    purworejo: { nama: 'Kab. Purworejo', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'kota', ramai: 0.9, ket: 'Alun-Alun Purworejo & Pantai Ketawang' },
    wonosobo: { nama: 'Kab. Wonosobo', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'gunung', ramai: 1.0, ket: 'Dieng Plateau & Mie Ongklok' },
    kabmagelang: { nama: 'Kab. Magelang (Mungkid)', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'budaya', ramai: 1.15, ket: 'Candi Borobudur & Mungkid' },
    boyolali: { nama: 'Kab. Boyolali', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'gunung', ramai: 1.0, ket: 'Selo Merapi-Merbabu & Kota Susu' },
    klaten: { nama: 'Kab. Klaten', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'budaya', ramai: 1.05, ket: 'Candi Prambanan & Umbul Ponggok' },
    sukoharjo: { nama: 'Kab. Sukoharjo', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'kota', ramai: 1.05, ket: 'Solo Baru & Batik Sukoharjo' },
    wonogiri: { nama: 'Kab. Wonogiri', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'danau', ramai: 0.92, ket: 'Waduk Gajah Mungkur & Bakso Wonogiri' },
    karanganyar: { nama: 'Kab. Karanganyar', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'gunung', ramai: 1.05, ket: 'Tawangmangu & Gunung Lawu' },
    sragen: { nama: 'Kab. Sragen', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'kota', ramai: 0.95, ket: 'Situs Manusia Purba Sangiran' },
    grobogan: { nama: 'Kab. Grobogan (Purwodadi)', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'kota', ramai: 0.95, ket: 'Purwodadi & Bledug Kuwu' },
    blora: { nama: 'Kab. Blora', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'kota', ramai: 0.88, ket: 'Cepu, Hutan Jati & Sate Blora' },
    rembang: { nama: 'Kab. Rembang', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'pantai', ramai: 0.9, ket: 'Lasem Tiongkok Kecil & Pantura' },
    pati: { nama: 'Kab. Pati', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'kota', ramai: 1.0, ket: 'Bumi Mina Tani & Juwana' },
    kudus: { nama: 'Kab. Kudus', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'budaya', ramai: 1.1, ket: 'Menara Kudus & Kota Kretek' },
    jepara: { nama: 'Kab. Jepara', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'pantai', ramai: 1.05, ket: 'Kota Ukir & Karimunjawa' },
    demak: { nama: 'Kab. Demak', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'budaya', ramai: 1.05, ket: 'Masjid Agung Demak & Kota Wali' },
    kabsemarang: { nama: 'Kab. Semarang (Ungaran)', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'danau', ramai: 1.1, ket: 'Ungaran, Ambarawa & Rawa Pening' },
    temanggung: { nama: 'Kab. Temanggung', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'gunung', ramai: 0.92, ket: 'Lereng Sindoro-Sumbing & Kota Tembakau' },
    kendal: { nama: 'Kab. Kendal', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'pantai', ramai: 1.0, ket: 'KIK Kendal & Pantura' },
    batang: { nama: 'Kab. Batang', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'pantai', ramai: 0.95, ket: 'KIT Batang & Pantai Sigandu' },
    kabpekalongan: { nama: 'Kab. Pekalongan (Kajen)', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'gunung', ramai: 0.95, ket: 'Kajen & Linggo Asri' },
    pemalang: { nama: 'Kab. Pemalang', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'pantai', ramai: 1.0, ket: 'Nanas Madu & Jalur Pantura' },
    kabtegal: { nama: 'Kab. Tegal (Slawi)', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'gunung', ramai: 1.0, ket: 'Slawi & Pemandian Guci' },
    brebes: { nama: 'Kab. Brebes', pulau: 'Jawa', prov: 'Jawa Tengah', tema: 'pantai', ramai: 1.05, ket: 'Telur Asin, Bawang Merah & Pejagan' },
    yogyakarta: { nama: 'Kota Yogyakarta', pulau: 'Jawa', prov: 'DI Yogyakarta', tema: 'budaya', ramai: 1.45, ket: 'Tugu, Keraton & Malioboro' },
    sleman: { nama: 'Kab. Sleman', pulau: 'Jawa', prov: 'DI Yogyakarta', tema: 'gunung', ramai: 1.35, ket: 'Kaliurang, Merapi & Candi Prambanan' },
    bantul: { nama: 'Kab. Bantul', pulau: 'Jawa', prov: 'DI Yogyakarta', tema: 'pantai', ramai: 1.2, ket: 'Parangtritis, Kasongan & Imogiri' },
    kulonprogo: { nama: 'Kab. Kulon Progo (Wates)', pulau: 'Jawa', prov: 'DI Yogyakarta', tema: 'pantai', ramai: 1.0, ket: 'Bandara YIA & Perbukitan Menoreh' },
    gunungkidul: { nama: 'Kab. Gunung Kidul (Wonosari)', pulau: 'Jawa', prov: 'DI Yogyakarta', tema: 'pantai', ramai: 1.1, ket: 'Pantai Indrayanti & Goa Pindul' },
    surabaya: { nama: 'Kota Surabaya', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'metropolis', ramai: 1.5, ket: 'Kota Pahlawan, Tugu Pahlawan & Jembatan Suramadu' },
    malang: { nama: 'Kota Malang', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'gunung', ramai: 1.35, ket: 'Kota Apel, Ijen Boulevard & Bromo' },
    batu: { nama: 'Kota Batu', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'gunung', ramai: 1.25, ket: 'Kota Wisata Pegunungan & Jatim Park' },
    kediri: { nama: 'Kota Kediri', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'kota', ramai: 1.05, ket: 'Simpang Lima Gumul & Kota Tahu' },
    blitar: { nama: 'Kota Blitar', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'budaya', ramai: 0.95, ket: 'Makam Bung Karno & Patria' },
    probolinggo: { nama: 'Kota Probolinggo', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'pantai', ramai: 1.0, ket: 'Gerbang Bromo & Pelabuhan Tanjung Tembaga' },
    pasuruan: { nama: 'Kota Pasuruan', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'pantai', ramai: 0.98, ket: 'Pelabuhan Pasuruan & Alun-Alun' },
    mojokerto: { nama: 'Kota Mojokerto', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'budaya', ramai: 0.98, ket: 'Spirit of Majapahit' },
    madiun: { nama: 'Kota Madiun', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'kota', ramai: 1.05, ket: 'Kota Pendekar & Industri Kereta INKA' },
    pacitan: { nama: 'Kab. Pacitan', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'pantai', ramai: 0.85, ket: 'Pantai Klayar & Goa Gong' },
    ponorogo: { nama: 'Kab. Ponorogo', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'budaya', ramai: 0.95, ket: 'Kota Reog Ponorogo' },
    trenggalek: { nama: 'Kab. Trenggalek', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'pantai', ramai: 0.85, ket: 'Pantai Prigi & Goa Lowo' },
    tulungagung: { nama: 'Kab. Tulungagung', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'pantai', ramai: 1.0, ket: 'Kota Marmer & Pantai Popoh' },
    kabblitar: { nama: 'Kab. Blitar (Kanigoro)', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'budaya', ramai: 0.95, ket: 'Candi Penataran & Kanigoro' },
    kabkediri: { nama: 'Kab. Kediri (Ngasem)', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'gunung', ramai: 1.05, ket: 'Gunung Kelud & Kampung Inggris Pare' },
    kabmalang: { nama: 'Kab. Malang (Kepanjen)', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'gunung', ramai: 1.15, ket: 'Kepanjen, Balekambang & Semeru' },
    lumajang: { nama: 'Kab. Lumajang', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'gunung', ramai: 0.95, ket: 'Tumpak Sewu & Ranu Kumbolo' },
    jember: { nama: 'Kab. Jember', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'kotaBesar', ramai: 1.2, ket: 'Jember Fashion Carnaval & Papuma' },
    banyuwangi: { nama: 'Kab. Banyuwangi', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'pelabuhan', ramai: 1.15, ket: 'Pelabuhan Ketapang ke Bali & Kawah Ijen' },
    bondowoso: { nama: 'Kab. Bondowoso', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'gunung', ramai: 0.9, ket: 'Kawah Wurung & Tape Bondowoso' },
    situbondo: { nama: 'Kab. Situbondo', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'pantai', ramai: 0.9, ket: 'Taman Nasional Baluran & Pasir Putih' },
    kabprobolinggo: { nama: 'Kab. Probolinggo (Kraksaan)', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'gunung', ramai: 0.95, ket: 'Kraksaan & Gunung Bromo' },
    kabpasuruan: { nama: 'Kab. Pasuruan (Bangil)', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'gunung', ramai: 1.1, ket: 'Bangil, Prigen & Taman Safari' },
    sidoarjo: { nama: 'Kab. Sidoarjo', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'kotaBesar', ramai: 1.35, ket: 'Bandara Juanda & Kota Delta' },
    kabmojokerto: { nama: 'Kab. Mojokerto (Mojosari)', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'budaya', ramai: 1.0, ket: 'Trowulan Majapahit & Pacet' },
    jombang: { nama: 'Kab. Jombang', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'budaya', ramai: 1.05, ket: 'Kota Santri & Tebuireng' },
    nganjuk: { nama: 'Kab. Nganjuk', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'kota', ramai: 0.95, ket: 'Air Terjun Sedudo & Kota Angin' },
    kabmadiun: { nama: 'Kab. Madiun (Mejayan)', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'kota', ramai: 0.92, ket: 'Caruban & Jalur Tol Trans-Jawa' },
    magetan: { nama: 'Kab. Magetan', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'danau', ramai: 0.92, ket: 'Telaga Sarangan & Kaki Lawu' },
    ngawi: { nama: 'Kab. Ngawi', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'kota', ramai: 0.95, ket: 'Benteng Pendem & Gerbang Jatim' },
    bojonegoro: { nama: 'Kab. Bojonegoro', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'kota', ramai: 1.0, ket: 'Blok Cepu & Kayangan Api' },
    tuban: { nama: 'Kab. Tuban', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'pantai', ramai: 1.0, ket: 'Makam Sunan Bonang & Pantura' },
    lamongan: { nama: 'Kab. Lamongan', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'pantai', ramai: 1.05, ket: 'WBL & Soto Lamongan' },
    gresik: { nama: 'Kab. Gresik', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'pantai', ramai: 1.25, ket: 'Kota Industri, Semen & Makam Wali' },
    bangkalan: { nama: 'Kab. Bangkalan', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'pantai', ramai: 1.0, ket: 'Jembatan Suramadu & Bebek Sinjay' },
    sampang: { nama: 'Kab. Sampang', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'pantai', ramai: 0.88, ket: 'Pulau Madura Tengah' },
    pamekasan: { nama: 'Kab. Pamekasan', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'pantai', ramai: 0.95, ket: 'Api Tak Kunjung Padam & Batik Madura' },
    sumenep: { nama: 'Kab. Sumenep', pulau: 'Jawa', prov: 'Jawa Timur', tema: 'pantai', ramai: 0.95, ket: 'Keraton Sumenep & Gili Labak' },
    /* === PROVINSI ACEH (23 Kab/Kota: 5 Kota, 18 Kabupaten · Mulai dari Sabang!) === */
    sabang: { nama: 'Kota Sabang (Pulau Weh)', pulau: 'Sumatra', prov: 'Aceh', tema: 'pelabuhan', ramai: 1.05, ket: 'Titik Nol Kilometer Indonesia, Pulau Weh & Pelabuhan Balohan' },
    bandaaceh: { nama: 'Kota Banda Aceh', pulau: 'Sumatra', prov: 'Aceh', tema: 'budaya', ramai: 1.35, ket: 'Ibu kota Aceh, Masjid Raya Baiturrahman & Pelabuhan Ulee Lheue' },
    acehbesar: { nama: 'Kab. Aceh Besar (Jantho)', pulau: 'Sumatra', prov: 'Aceh', tema: 'gunung', ramai: 1.05, ket: 'Kota Jantho, Bandara SIM Blang Bintang, Lhoknga & Pelabuhan Malahayati' },
    pidie: { nama: 'Kab. Pidie (Sigli)', pulau: 'Sumatra', prov: 'Aceh', tema: 'pantai', ramai: 1.02, ket: 'Kota Sigli, Gerbang Tol Sibanceh & Jalur Pegunungan Tangse' },
    pidiejaya: { nama: 'Kab. Pidie Jaya (Meureudu)', pulau: 'Sumatra', prov: 'Aceh', tema: 'mulus', ramai: 0.92, ket: 'Meureudu, Ulim & sentra kuliner pesisir timur' },
    bireuen: { nama: 'Kab. Bireuen', pulau: 'Sumatra', prov: 'Aceh', tema: 'kotaBesar', ramai: 1.12, ket: 'Kota Juang, Sate Matang & simpul Lintas Timur–Gayo' },
    lhokseumawe: { nama: 'Kota Lhokseumawe', pulau: 'Sumatra', prov: 'Aceh', tema: 'pelabuhan', ramai: 1.18, ket: 'Kota Petro Dollar, Islamic Center & Pelabuhan Krueng Geukueh' },
    acehutara: { nama: 'Kab. Aceh Utara (Lhoksukon)', pulau: 'Sumatra', prov: 'Aceh', tema: 'sawit', ramai: 1.08, ket: 'Lhoksukon, Arun & lumbung energi pesisir utara Aceh' },
    acehtimur: { nama: 'Kab. Aceh Timur (Idi Rayeuk)', pulau: 'Sumatra', prov: 'Aceh', tema: 'sawit', ramai: 1.0, ket: 'Idi Rayeuk, Peureulak & perkebunan pesisir timur' },
    langsa: { nama: 'Kota Langsa', pulau: 'Sumatra', prov: 'Aceh', tema: 'kotaBesar', ramai: 1.12, ket: 'Hutan Mangrove Kuala Langsa & gerbang timur Aceh' },
    acehtamiang: { nama: 'Kab. Aceh Tamiang (Karang Baru)', pulau: 'Sumatra', prov: 'Aceh', tema: 'sawit', ramai: 1.02, ket: 'Kuala Simpang–Karang Baru, perbatasan langsung Aceh–Sumut' },
    benermeriah: { nama: 'Kab. Bener Meriah (Redelong)', pulau: 'Sumatra', prov: 'Aceh', tema: 'gunung', ramai: 0.92, ket: 'Dataran tinggi Gayo, Kopi Arabika & Bandara Rembele' },
    acehtengah: { nama: 'Kab. Aceh Tengah (Takengon)', pulau: 'Sumatra', prov: 'Aceh', tema: 'danau', ramai: 1.04, ket: 'Danau Lut Tawar Takengon & sentra Kopi Gayo' },
    gayolues: { nama: 'Kab. Gayo Lues (Blangkejeren)', pulau: 'Sumatra', prov: 'Aceh', tema: 'gunung', ramai: 0.85, ket: 'Negeri Seribu Bukit & gerbang Taman Nasional Gunung Leuser' },
    acehtenggara: { nama: 'Kab. Aceh Tenggara (Kutacane)', pulau: 'Sumatra', prov: 'Aceh', tema: 'gunung', ramai: 0.96, ket: 'Lembah Alas Kutacane, Taman Nasional Gunung Leuser → Karo' },
    acehjaya: { nama: 'Kab. Aceh Jaya (Calang)', pulau: 'Sumatra', prov: 'Aceh', tema: 'pantai', ramai: 0.88, ket: 'Pesisir barat Lamno–Calang, Puncak Geurutee' },
    acehbarat: { nama: 'Kab. Aceh Barat (Meulaboh)', pulau: 'Sumatra', prov: 'Aceh', tema: 'pantai', ramai: 1.05, ket: 'Kota Meulaboh, Pelabuhan penyeberangan ke Simeulue' },
    naganraya: { nama: 'Kab. Nagan Raya (Suka Makmue)', pulau: 'Sumatra', prov: 'Aceh', tema: 'sawit', ramai: 0.96, ket: 'Suka Makmue, Masjid Giok & sentra batu mulia Beutong' },
    acehbaratdaya: { nama: 'Kab. Aceh Barat Daya (Blangpidie)', pulau: 'Sumatra', prov: 'Aceh', tema: 'pantai', ramai: 0.92, ket: 'Blangpidie & Susoh di pesisir barat daya Aceh' },
    acehselatan: { nama: 'Kab. Aceh Selatan (Tapaktuan)', pulau: 'Sumatra', prov: 'Aceh', tema: 'pantai', ramai: 0.98, ket: 'Kota Naga Tapaktuan, pala & Labuhan Haji' },
    subulussalam: { nama: 'Kota Subulussalam', pulau: 'Sumatra', prov: 'Aceh', tema: 'sawit', ramai: 0.9, ket: 'Simpang Kiri, gerbang barat selatan menuju Singkil & Sumut' },
    acehsingkil: { nama: 'Kab. Aceh Singkil', pulau: 'Sumatra', prov: 'Aceh', tema: 'pantai', ramai: 0.92, ket: 'Singkil, Suaka Margasatwa Rawa Singkil & Kepulauan Pulau Banyak' },
    simeulue: { nama: 'Kab. Simeulue (Sinabang)', pulau: 'Sumatra', prov: 'Aceh', tema: 'pelabuhan', ramai: 0.86, ket: 'Pulau Simeulue di Samudra Hindia, Teluk Sinabang' },
    /* (bengkulu sudah dipetakan lengkap 10 Kab/Kota di blok Provinsi Bengkulu di atas) */
    /* === PROVINSI BALI (9 Kab/Kota: 1 Kota, 8 Kabupaten) === */
    denpasar: { nama: 'Kota Denpasar', pulau: 'Bali', prov: 'Bali', tema: 'pantai', ramai: 1.55, ket: 'Ibu kota Bali, Pantai Sanur & Renon' },
    badung: { nama: 'Kab. Badung (Kuta–Nusa Dua)', pulau: 'Bali', prov: 'Bali', tema: 'pantai', ramai: 1.6, ket: 'Bandara Ngurah Rai, Kuta, Seminyak, Canggu, Uluwatu & Nusa Dua' },
    gianyar: { nama: 'Kab. Gianyar (Ubud)', pulau: 'Bali', prov: 'Bali', tema: 'budaya', ramai: 1.4, ket: 'Ubud, Tegallalang, Tirta Empul & Pasar Seni Sukawati' },
    tabanan: { nama: 'Kab. Tabanan', pulau: 'Bali', prov: 'Bali', tema: 'gunung', ramai: 1.15, ket: 'Tanah Lot, Bedugul Danau Beratan & Jatiluwih' },
    klungkung: { nama: 'Kab. Klungkung (Nusa Penida)', pulau: 'Bali', prov: 'Bali', tema: 'pantai', ramai: 1.15, ket: 'Semarapura, Kerta Gosa & Kepulauan Nusa Penida' },
    bangli: { nama: 'Kab. Bangli (Kintamani)', pulau: 'Bali', prov: 'Bali', tema: 'gunung', ramai: 1.05, ket: 'Gunung & Danau Batur Kintamani, Desa Penglipuran' },
    karangasem: { nama: 'Kab. Karangasem (Padangbai)', pulau: 'Bali', prov: 'Bali', tema: 'gunung', ramai: 1.1, ket: 'Pura Besakih, Gunung Agung, Amed & Pelabuhan Padangbai' },
    buleleng: { nama: 'Kab. Buleleng (Singaraja)', pulau: 'Bali', prov: 'Bali', tema: 'pantai', ramai: 1.15, ket: 'Singaraja, Pantai Lovina, Air Terjun Gitgit & Pemuteran' },
    jembrana: { nama: 'Kab. Jembrana (Gilimanuk)', pulau: 'Bali', prov: 'Bali', tema: 'pelabuhan', ramai: 1.05, ket: 'Pelabuhan Gilimanuk gerbang Jawa–Bali & Negara' },
    /* === PROVINSI NUSA TENGGARA BARAT (10 Kab/Kota: 2 Kota, 8 Kabupaten · Pulau Lombok & Sumbawa) === */
    mataram: { nama: 'Kota Mataram', pulau: 'NTB', prov: 'Nusa Tenggara Barat', tema: 'kotaBesar', ramai: 1.12, ket: 'Ibu Kota NTB, Pulau Seribu Masjid, Ampenan & Cakranegara' },
    lombokbarat: { nama: 'Kab. Lombok Barat (Gerung)', pulau: 'NTB', prov: 'Nusa Tenggara Barat', tema: 'pantai', ramai: 1.02, ket: 'Pelabuhan Feri Lembar (dari Padangbai Bali), Pantai Senggigi & Sekotong' },
    lombokutara: { nama: 'Kab. Lombok Utara (Tanjung)', pulau: 'NTB', prov: 'Nusa Tenggara Barat', tema: 'gunung', ramai: 1.04, ket: 'Gili Trawangan–Meno–Air, Kaki Gunung Rinjani & Bayan' },
    lomboktengah: { nama: 'Kab. Lombok Tengah (Praya)', pulau: 'NTB', prov: 'Nusa Tenggara Barat', tema: 'pantai', ramai: 1.08, ket: 'Sirkuit Mandalika, Pantai Kuta Lombok, Bandara BIZAM & Desa Sade' },
    lomboktimur: { nama: 'Kab. Lombok Timur (Selong)', pulau: 'NTB', prov: 'Nusa Tenggara Barat', tema: 'gunung', ramai: 1.03, ket: 'Sembalun Rinjani, Pantai Pink & Pelabuhan Kayangan (ke Sumbawa)' },
    sumbawabarat: { nama: 'Kab. Sumbawa Barat (Taliwang)', pulau: 'NTB', prov: 'Nusa Tenggara Barat', tema: 'pantai', ramai: 0.94, ket: 'Pelabuhan Poto Tano, Taliwang & Pantai Jelenga–Maluk' },
    sumbawa: { nama: 'Kab. Sumbawa (Sumbawa Besar)', pulau: 'NTB', prov: 'Nusa Tenggara Barat', tema: 'mulus', ramai: 0.96, ket: 'Istana Dalam Loka, Pulau Moyo & Teluk Saleh (hiu paus)' },
    dompu: { nama: 'Kab. Dompu', pulau: 'NTB', prov: 'Nusa Tenggara Barat', tema: 'gunung', ramai: 0.91, ket: 'Gunung Tambora, Savana Doro Ncanga & Pantai Lakey (surfing)' },
    bima: { nama: 'Kab. Bima (Woha)', pulau: 'NTB', prov: 'Nusa Tenggara Barat', tema: 'pantai', ramai: 0.95, ket: 'Pelabuhan Sape (ke Labuan Bajo NTT), Gunung Sangeang & Pulau Kelapa' },
    kotabima: { nama: 'Kota Bima', pulau: 'NTB', prov: 'Nusa Tenggara Barat', tema: 'pantai', ramai: 0.98, ket: 'Tepi Teluk Bima, Pantai Lawata & pusat niaga Sumbawa Timur' },
    /* === PROVINSI NUSA TENGGARA TIMUR (22 Kab/Kota: 1 Kota, 21 Kabupaten · Flores, Sumba, Timor, Alor, Lembata, Rote, Sabu) === */
    kupang: { nama: 'Kota Kupang', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'pantai', ramai: 1.12, ket: 'Ibu Kota NTT, Pelabuhan Bolok–Tenau, Pantai Lasiana & Gua Kristal' },
    kabkupang: { nama: 'Kab. Kupang (Oelamasi)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'mulus', ramai: 0.94, ket: 'Oelamasi, Pulau Semau & koridor awal Lintas Timor Barat' },
    timortengahselatan: { nama: 'Kab. Timor Tengah Selatan (Soe)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'gunung', ramai: 0.95, ket: 'Kota Soe sejuk di kaki Gunung Mutis, Air Terjun Oehala & Fatumnasi' },
    timortengahutara: { nama: 'Kab. Timor Tengah Utara (Kefamenanu)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'gunung', ramai: 0.92, ket: 'Kefamenanu & PLBN Wini perbatasan Oecusse (Timor Leste)' },
    belu: { nama: 'Kab. Belu (Atambua)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'kotaBesar', ramai: 0.98, ket: 'Kota Atambua & PLBN Motaain gerbang utama RI–Dili (Timor Leste)' },
    malaka: { nama: 'Kab. Malaka (Betun)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'mulus', ramai: 0.89, ket: 'Betun & PLBN Motamasin perbatasan Suai/Covalima (Timor Leste)' },
    rotendao: { nama: 'Kab. Rote Ndao (Baa)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'pantai', ramai: 0.88, ket: 'Pulau paling selatan Indonesia, Pantai Nembrala (surfing) & Sasando' },
    saburaijua: { nama: 'Kab. Sabu Raijua (Seba)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'pantai', ramai: 0.82, ket: 'Kelabba Maja (tebing warna-warni) & Pulau Raijua di Laut Sawu' },
    alor: { nama: 'Kab. Alor (Kalabahi)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'gunung', ramai: 0.90, ket: 'Kalabahi, Taman Laut Selat Pantar & Kampung Tradisional Takpala' },
    lembata: { nama: 'Kab. Lembata (Lewoleba)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'gunung', ramai: 0.87, ket: 'Lewoleba, Gunung Ile Lewotolok & tradisi Lamalera' },
    florestimur: { nama: 'Kab. Flores Timur (Larantuka)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'pantai', ramai: 0.95, ket: 'Larantuka kota Semana Santa, Pulau Adonara–Solor & Gunung Ile Mandiri' },
    sikka: { nama: 'Kab. Sikka (Maumere)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'pantai', ramai: 0.98, ket: 'Maumere, Bukit Nilo, Teluk Maumere & Tenun Ikat Sikka' },
    ende: { nama: 'Kab. Ende', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'gunung', ramai: 0.99, ket: 'Danau Tiga Warna Kelimutu, Kota Pancasila & Rumah Pengasingan Bung Karno' },
    nagekeo: { nama: 'Kab. Nagekeo (Mbay)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'gunung', ramai: 0.88, ket: 'Mbay, kaki Gunung Ebulobo & Kampung Adat Kawa' },
    ngada: { nama: 'Kab. Ngada (Bajawa)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'gunung', ramai: 0.93, ket: 'Kota dingin Bajawa, Kampung Adat Bena, Gunung Inerie & Taman Laut 17 Pulau Riung' },
    manggaraitimur: { nama: 'Kab. Manggarai Timur (Borong)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'gunung', ramai: 0.90, ket: 'Borong, Danau Rana Mese & kebun kopi Flores Manggarai' },
    manggarai: { nama: 'Kab. Manggarai (Ruteng)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'gunung', ramai: 0.97, ket: 'Ruteng, Sawah Laba-Laba (Lingko Cancar) & Desa Adat Wae Rebo' },
    manggaraibarat: { nama: 'Kab. Manggarai Barat (Labuan Bajo)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'pantai', ramai: 1.15, ket: 'Labuan Bajo, Taman Nasional Komodo, Pulau Padar & pelabuhan feri dari Sape NTB' },
    sumbatimur: { nama: 'Kab. Sumba Timur (Waingapu)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'mulus', ramai: 0.96, ket: 'Waingapu, Bukit Wairinding, Savana Puru Kambera & Air Terjun Tanggedu' },
    sumbatengah: { nama: 'Kab. Sumba Tengah (Waibakul)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'gunung', ramai: 0.85, ket: 'Waibakul, Kampung Megalitik Anakalang & jalur tengah Sumba' },
    sumbabarat: { nama: 'Kab. Sumba Barat (Waikabubak)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'mulus', ramai: 0.91, ket: 'Waikabubak, Kampung Adat Prai Ijing & Pantai Nihiwatu' },
    sumbabaratdaya: { nama: 'Kab. Sumba Barat Daya (Tambolaka)', pulau: 'NTT', prov: 'Nusa Tenggara Timur', tema: 'pantai', ramai: 0.94, ket: 'Tambolaka, Danau Weekuri, Kampung Ratenggaro & Pantai Mandorak' },
    /* === TIMOR-LESTE (14 Munisipiu · Lintas Batas PLBN Motaain / Motamasin / Wini · Mata Uang USD) === */
    tl_dili: { nama: 'Dili (Timor-Leste)', pulau: 'Timor-Leste', prov: 'Timor-Leste', tema: 'pantai', ramai: 1.05, ket: 'Ibu Kota Timor-Leste, Cristo Rei de Dili, Tasi Tolu & Pelabuhan Dili' },
    tl_atauro: { nama: 'Pulau Ataúro (Timor-Leste)', pulau: 'Timor-Leste', prov: 'Timor-Leste', tema: 'pantai', ramai: 0.72, ket: 'Pulau wisata bahari di utara Dili · Feri dari Pelabuhan Dili' },
    tl_liquica: { nama: 'Liquiçá (Timor-Leste)', pulau: 'Timor-Leste', prov: 'Timor-Leste', tema: 'pantai', ramai: 0.85, ket: 'Pesisir barat Dili, Pelabuhan Tibar & benteng Maubara' },
    tl_bobonaro: { nama: 'Bobonaro / Maliana (Timor-Leste)', pulau: 'Timor-Leste', prov: 'Timor-Leste', tema: 'gunung', ramai: 0.90, ket: 'Batugade (seberang PLBN Motaain), Balibo & Kota Maliana' },
    tl_covalima: { nama: 'Covalima / Suai (Timor-Leste)', pulau: 'Timor-Leste', prov: 'Timor-Leste', tema: 'mulus', ramai: 0.86, ket: 'Salele (seberang PLBN Motamasin), Suai & pesisir selatan Laut Timor' },
    tl_oecusse: { nama: 'RAEOA Oecusse (Timor-Leste)', pulau: 'Timor-Leste', prov: 'Timor-Leste', tema: 'pantai', ramai: 0.84, ket: 'Enklave Timor-Leste di NTT · Sakato (PLBN Wini) & Feri Berlin Nakroma ke Dili' },
    tl_ermera: { nama: 'Ermera / Gleno (Timor-Leste)', pulau: 'Timor-Leste', prov: 'Timor-Leste', tema: 'gunung', ramai: 0.88, ket: 'Gleno, sentra kopi arabika pegunungan Timor-Leste' },
    tl_aileu: { nama: 'Aileu (Timor-Leste)', pulau: 'Timor-Leste', prov: 'Timor-Leste', tema: 'gunung', ramai: 0.82, ket: 'Dataran tinggi sejuk di selatan Dili menuju Maubisse' },
    tl_ainaro: { nama: 'Ainaro (Timor-Leste)', pulau: 'Timor-Leste', prov: 'Timor-Leste', tema: 'gunung', ramai: 0.83, ket: 'Maubisse & kaki Gunung Tatamailau (puncak tertinggi Timor-Leste 2.986 m)' },
    tl_manufahi: { nama: 'Manufahi / Same (Timor-Leste)', pulau: 'Timor-Leste', prov: 'Timor-Leste', tema: 'gunung', ramai: 0.80, ket: 'Kota Same & pesisir selatan Betano' },
    tl_manatuto: { nama: 'Manatuto (Timor-Leste)', pulau: 'Timor-Leste', prov: 'Timor-Leste', tema: 'pantai', ramai: 0.82, ket: 'Koridor pesisir utara Dili–Baucau' },
    tl_baucau: { nama: 'Baucau (Timor-Leste)', pulau: 'Timor-Leste', prov: 'Timor-Leste', tema: 'kotaBesar', ramai: 0.94, ket: 'Kota terbesar kedua di Timor-Leste, Pantai Watabo’o & Bandar Udara Cakung' },
    tl_viqueque: { nama: 'Viqueque (Timor-Leste)', pulau: 'Timor-Leste', prov: 'Timor-Leste', tema: 'mulus', ramai: 0.81, ket: 'Pesisir tenggara Timor-Leste & Gunung Matebian' },
    tl_lautem: { nama: 'Lautém / Lospalos (Timor-Leste)', pulau: 'Timor-Leste', prov: 'Timor-Leste', tema: 'pantai', ramai: 0.80, ket: 'Lospalos, Taman Nasional Nino Konis Santana & Pulau Jaco (ujung timur Timor)' },
    /* === KALIMANTAN BARAT (14 Kota & Kabupaten: 2 Kota, 12 Kabupaten) === */
    pontianak: { nama: 'Kota Pontianak', pulau: 'Kalimantan', prov: 'Kalimantan Barat', luas: 118, tema: 'sungai', ramai: 1.35, ket: 'Ibu kota Kalbar, Tugu Khatulistiwa, Sungai Kapuas' },
    singkawang: { nama: 'Kota Singkawang', pulau: 'Kalimantan', prov: 'Kalimantan Barat', luas: 550, tema: 'pantai', ramai: 1.1, ket: 'Kota Seribu Kelenteng & wisata pantai Pasir Panjang' },
    kuburaya: { nama: 'Kab. Kubu Raya (Sungai Raya)', pulau: 'Kalimantan', prov: 'Kalimantan Barat', luas: 8549, tema: 'sungai', ramai: 1.05, ket: 'Bandara Supadio, penyangga Pontianak' },
    mempawah: { nama: 'Kab. Mempawah', pulau: 'Kalimantan', prov: 'Kalimantan Barat', luas: 1935, tema: 'pantai', ramai: 0.9, ket: 'Pelabuhan Kijing, jalur pesisir Pontianak–Singkawang' },
    sambas: { nama: 'Kab. Sambas', pulau: 'Kalimantan', prov: 'Kalimantan Barat', luas: 5938, tema: 'pantai', ramai: 0.85, ket: 'PLBN Aruk perbatasan Sarawak & Keraton Alwatzikhoebillah' },
    bengkayang: { nama: 'Kab. Bengkayang', pulau: 'Kalimantan', prov: 'Kalimantan Barat', luas: 5489, tema: 'gunung', ramai: 0.75, ket: 'PLBN Jagoi Babang & perbukitan hijau perbatasan' },
    landak: { nama: 'Kab. Landak (Ngabang)', pulau: 'Kalimantan', prov: 'Kalimantan Barat', luas: 8431, tema: 'sawit', ramai: 0.85, ket: 'Kota Ngabang, jalur utama Trans-Kalimantan Kalbar' },
    sanggau: { nama: 'Kab. Sanggau', pulau: 'Kalimantan', prov: 'Kalimantan Barat', luas: 12452, tema: 'sungai', ramai: 0.95, ket: 'Jembatan Tayan, PLBN Entikong, tepi Sungai Kapuas' },
    sekadau: { nama: 'Kab. Sekadau', pulau: 'Kalimantan', prov: 'Kalimantan Barat', luas: 5979, tema: 'sawit', ramai: 0.78, ket: 'Lintas tengah Kalbar, perkebunan karet & sawit' },
    sintang: { nama: 'Kab. Sintang', pulau: 'Kalimantan', prov: 'Kalimantan Barat', luas: 22026, tema: 'gunung', ramai: 0.95, ket: 'Bukit Kelam, pertemuan Sungai Kapuas & Melawi' },
    melawi: { nama: 'Kab. Melawi (Nanga Pinoh)', pulau: 'Kalimantan', prov: 'Kalimantan Barat', luas: 10122, tema: 'sungai', ramai: 0.75, ket: 'Kota Nanga Pinoh, gerbang pedalaman perbukitan Schwaner' },
    kapuashulu: { nama: 'Kab. Kapuas Hulu (Putussibau)', pulau: 'Kalimantan', prov: 'Kalimantan Barat', luas: 31318, tema: 'danau', ramai: 0.7, ket: 'Danau Sentarum, Taman Nasional Betung Kerihun & PLBN Badau' },
    ketapang: { nama: 'Kab. Ketapang', pulau: 'Kalimantan', prov: 'Kalimantan Barat', luas: 30019, tema: 'pantai', ramai: 0.95, ket: 'Kabupaten terluas di pesisir selatan Kalbar, jalur ke Kalteng' },
    kayongutara: { nama: 'Kab. Kayong Utara (Sukadana)', pulau: 'Kalimantan', prov: 'Kalimantan Barat', luas: 4110, tema: 'pantai', ramai: 0.65, ket: 'Pantai Pulau Datok & Taman Nasional Gunung Palung' },

    /* === KALIMANTAN TENGAH (14 Kota & Kabupaten: 1 Kota, 13 Kabupaten) === */
    palangkaraya: { nama: 'Kota Palangka Raya', pulau: 'Kalimantan', prov: 'Kalimantan Tengah', luas: 2853, tema: 'sungai', ramai: 1.25, ket: 'Ibu kota Kalteng, Jembatan Kahayan & taman gambut' },
    kotawaringinbarat: { nama: 'Kab. Kotawaringin Barat (Pangkalan Bun)', pulau: 'Kalimantan', prov: 'Kalimantan Tengah', luas: 9480, tema: 'pantai', ramai: 1.05, ket: 'Pangkalan Bun, Pelabuhan Kumai & TN Tanjung Puting' },
    sukamara: { nama: 'Kab. Sukamara', pulau: 'Kalimantan', prov: 'Kalimantan Tengah', luas: 3311, tema: 'pantai', ramai: 0.65, ket: 'Ujung barat daya Kalteng berbatasan dengan Ketapang' },
    lamandau: { nama: 'Kab. Lamandau (Nanga Bulik)', pulau: 'Kalimantan', prov: 'Kalimantan Tengah', luas: 7632, tema: 'sawit', ramai: 0.75, ket: 'Nanga Bulik, gerbang lintas Trans-Kalimantan Kalbar–Kalteng' },
    seruyan: { nama: 'Kab. Seruyan (Kuala Pembuang)', pulau: 'Kalimantan', prov: 'Kalimantan Tengah', luas: 15215, tema: 'pantai', ramai: 0.72, ket: 'Kuala Pembuang, pesisir Laut Jawa & perkebunan sawit' },
    kotawaringintimur: { nama: 'Kab. Kotawaringin Timur (Sampit)', pulau: 'Kalimantan', prov: 'Kalimantan Tengah', luas: 15544, tema: 'sungai', ramai: 1.15, ket: 'Kota Sampit, Sungai Mentaya & pusat perdagangan Kalteng' },
    katingan: { nama: 'Kab. Katingan (Kasongan)', pulau: 'Kalimantan', prov: 'Kalimantan Tengah', luas: 20382, tema: 'sungai', ramai: 0.82, ket: 'Kasongan & Taman Nasional Sebangau' },
    pulangpisau: { nama: 'Kab. Pulang Pisau', pulau: 'Kalimantan', prov: 'Kalimantan Tengah', luas: 9651, tema: 'sungai', ramai: 0.85, ket: 'Jembatan Tumbang Nusa, jalur utama Palangka Raya–Banjarmasin' },
    kapuas: { nama: 'Kab. Kapuas (Kuala Kapuas)', pulau: 'Kalimantan', prov: 'Kalimantan Tengah', luas: 17070, tema: 'sungai', ramai: 0.95, ket: 'Kota Air Kuala Kapuas, perbatasan Kalteng–Kalsel' },
    gunungmas: { nama: 'Kab. Gunung Mas (Kuala Kurun)', pulau: 'Kalimantan', prov: 'Kalimantan Tengah', luas: 9306, tema: 'gunung', ramai: 0.72, ket: 'Kuala Kurun, perbukitan hulu Sungai Kahayan' },
    baritoselatan: { nama: 'Kab. Barito Selatan (Buntok)', pulau: 'Kalimantan', prov: 'Kalimantan Tengah', luas: 6267, tema: 'sungai', ramai: 0.85, ket: 'Kota Buntok di tepi Sungai Barito' },
    baritotimur: { nama: 'Kab. Barito Timur (Tamiang Layang)', pulau: 'Kalimantan', prov: 'Kalimantan Tengah', luas: 3213, tema: 'sawit', ramai: 0.8, ket: 'Tamiang Layang, penghubung langsung ke Tabalong Kalsel' },
    baritoutara: { nama: 'Kab. Barito Utara (Muara Teweh)', pulau: 'Kalimantan', prov: 'Kalimantan Tengah', luas: 9985, tema: 'sungai', ramai: 0.88, ket: 'Muara Teweh, pusat perdagangan & tambang hulu Barito' },
    murungraya: { nama: 'Kab. Murung Raya (Puruk Cahu)', pulau: 'Kalimantan', prov: 'Kalimantan Tengah', luas: 23575, tema: 'gunung', ramai: 0.68, ket: 'Puruk Cahu, jantung perbukitan utara Kalteng' },

    /* === KALIMANTAN SELATAN (13 Kota & Kabupaten: 2 Kota, 11 Kabupaten) === */
    banjarmasin: { nama: 'Kota Banjarmasin', pulau: 'Kalimantan', prov: 'Kalimantan Selatan', luas: 98, tema: 'sungai', ramai: 1.35, ket: 'Kota Seribu Sungai, Pasar Terapung & Pelabuhan Trisakti' },
    banjarbaru: { nama: 'Kota Banjarbaru', pulau: 'Kalimantan', prov: 'Kalimantan Selatan', luas: 305, tema: 'kotaBesar', ramai: 1.25, ket: 'Ibu kota Provinsi Kalsel & Bandara Syamsudin Noor' },
    kabbanjar: { nama: 'Kab. Banjar (Martapura)', pulau: 'Kalimantan', prov: 'Kalimantan Selatan', luas: 4588, tema: 'budaya', ramai: 1.15, ket: 'Kota Intan Martapura & wisata religi Sekumpul' },
    baritokuala: { nama: 'Kab. Barito Kuala (Marabahan)', pulau: 'Kalimantan', prov: 'Kalimantan Selatan', luas: 2426, tema: 'sungai', ramai: 0.85, ket: 'Jembatan Barito & Jembatan Sei Alalak, lumbung padi Kalsel' },
    tanahlaut: { nama: 'Kab. Tanah Laut (Pelaihari)', pulau: 'Kalimantan', prov: 'Kalimantan Selatan', luas: 3841, tema: 'pantai', ramai: 0.95, ket: 'Pelaihari, Pantai Takisung & jalur selatan ke Batulicin' },
    tapin: { nama: 'Kab. Tapin (Rantau)', pulau: 'Kalimantan', prov: 'Kalimantan Selatan', luas: 2156, tema: 'sawit', ramai: 0.88, ket: 'Kota Rantau di Jalan Nasional Ahmad Yani lintas Banua Anam' },
    hss: { nama: 'Kab. Hulu Sungai Selatan (Kandangan)', pulau: 'Kalimantan', prov: 'Kalimantan Selatan', luas: 1697, tema: 'gunung', ramai: 0.92, ket: 'Kandangan, kuliner Ketupat Kandangan & Loksado Pegunungan Meratus' },
    hst: { nama: 'Kab. Hulu Sungai Tengah (Barabai)', pulau: 'Kalimantan', prov: 'Kalimantan Selatan', luas: 1573, tema: 'gunung', ramai: 0.9, ket: 'Kota Barabai, kaki Pegunungan Meratus' },
    hsu: { nama: 'Kab. Hulu Sungai Utara (Amuntai)', pulau: 'Kalimantan', prov: 'Kalimantan Selatan', luas: 907, tema: 'sungai', ramai: 0.88, ket: 'Kota Amuntai, rawa lebak & sentra kerajinan purun' },
    balangan: { nama: 'Kab. Balangan (Paringin)', pulau: 'Kalimantan', prov: 'Kalimantan Selatan', luas: 1829, tema: 'sawit', ramai: 0.82, ket: 'Kota Paringin, jalur strategis menuju Tabalong & Kaltim' },
    tabalong: { nama: 'Kab. Tabalong (Tanjung)', pulau: 'Kalimantan', prov: 'Kalimantan Selatan', luas: 3473, tema: 'sawit', ramai: 1.0, ket: 'Kota Tanjung, gerbang perbatasan Kalsel–Kaltim & Kalsel–Kalteng' },
    tanahbumbu: { nama: 'Kab. Tanah Bumbu (Batulicin)', pulau: 'Kalimantan', prov: 'Kalimantan Selatan', luas: 4885, tema: 'pelabuhan', ramai: 1.08, ket: 'Batulicin, pelabuhan feri ke Kotabaru & jalur pesisir ke Paser' },
    kotabaru: { nama: 'Kab. Kotabaru (Pulau Laut)', pulau: 'Kalimantan', prov: 'Kalimantan Selatan', luas: 9423, tema: 'pantai', ramai: 0.92, ket: 'Pulau Laut Kotabaru, diseberangi via Feri Batulicin–Tanjung Serdang' },

    /* === KALIMANTAN TIMUR (10 Kota/Kabupaten + IKN: 3 Kota, 7 Kabupaten + IKN) === */
    balikpapan: { nama: 'Kota Balikpapan', pulau: 'Kalimantan', prov: 'Kalimantan Timur', luas: 511, tema: 'metropolis', ramai: 1.45, ket: 'Kota Minyak, Bandara SAMS Sepinggan & gerbang utama IKN' },
    samarinda: { nama: 'Kota Samarinda', pulau: 'Kalimantan', prov: 'Kalimantan Timur', luas: 717, tema: 'sungai', ramai: 1.35, ket: 'Ibu kota Kaltim, Sungai Mahakam & Tol Balsam' },
    bontang: { nama: 'Kota Bontang', pulau: 'Kalimantan', prov: 'Kalimantan Timur', luas: 161, tema: 'pantai', ramai: 1.05, ket: 'Kota Industri LNG & Pupuk di pesisir timur Kaltim' },
    ikn: { nama: 'Nusantara (IKN · Sepaku)', pulau: 'Kalimantan', prov: 'Kalimantan Timur', luas: 2561, tema: 'kotaBesar', ramai: 1.35, ket: 'Ibu Kota Nusantara, Kawasan Inti Pusat Pemerintahan (KIPP)' },
    ppu: { nama: 'Kab. Penajam Paser Utara', pulau: 'Kalimantan', prov: 'Kalimantan Timur', luas: 3212, tema: 'pelabuhan', ramai: 1.05, ket: 'Penajam, Jembatan Pulau Balang & Feri Kariangau–Penajam' },
    paser: { nama: 'Kab. Paser (Tanah Grogot)', pulau: 'Kalimantan', prov: 'Kalimantan Timur', luas: 10708, tema: 'sawit', ramai: 0.92, ket: 'Tanah Grogot, jalur Gunung Rambutan lintas Kaltim–Kalsel' },
    kukar: { nama: 'Kab. Kutai Kartanegara (Tenggarong)', pulau: 'Kalimantan', prov: 'Kalimantan Timur', luas: 26926, tema: 'sungai', ramai: 1.15, ket: 'Tenggarong, Jembatan Kutai Kartanegara & eks Kesultanan Kutai' },
    kubar: { nama: 'Kab. Kutai Barat (Sendawar)', pulau: 'Kalimantan', prov: 'Kalimantan Timur', luas: 13611, tema: 'sungai', ramai: 0.85, ket: 'Sendawar / Barong Tongkok, jalur Trans-Kalimantan pedalaman' },
    mahakamulu: { nama: 'Kab. Mahakam Ulu (Ujoh Bilang)', pulau: 'Kalimantan', prov: 'Kalimantan Timur', luas: 18428, tema: 'gunung', ramai: 0.58, ket: 'Ujoh Bilang, kabupaten termuda di hulu Sungai Mahakam (jalur pedalaman tanah)' },
    kutim: { nama: 'Kab. Kutai Timur (Sangatta)', pulau: 'Kalimantan', prov: 'Kalimantan Timur', luas: 31588, tema: 'sawit', ramai: 1.05, ket: 'Sangatta, Taman Nasional Kutai & pusat pertambangan' },
    berau: { nama: 'Kab. Berau (Tanjung Redeb)', pulau: 'Kalimantan', prov: 'Kalimantan Timur', luas: 21951, tema: 'pantai', ramai: 1.0, ket: 'Tanjung Redeb, gerbang wisata Kepulauan Derawan & Maratua' },

    /* === KALIMANTAN UTARA (5 Kota & Kabupaten: 1 Kota, 4 Kabupaten) === */
    tanjungselor: { nama: 'Kab. Bulungan (Tanjung Selor)', pulau: 'Kalimantan', prov: 'Kalimantan Utara', luas: 13882, tema: 'sungai', ramai: 1.0, ket: 'Ibu kota Provinsi Kaltara di tepi Sungai Kayan' },
    tarakan: { nama: 'Kota Tarakan', pulau: 'Kalimantan', prov: 'Kalimantan Utara', luas: 251, tema: 'pelabuhan', ramai: 1.18, ket: 'Pulau Tarakan, pusat ekonomi & bandara internasional Kaltara' },
    tanatidung: { nama: 'Kab. Tana Tidung (Tideng Pale)', pulau: 'Kalimantan', prov: 'Kalimantan Utara', luas: 3507, tema: 'sungai', ramai: 0.72, ket: 'Tideng Pale, poros Trans-Kalimantan Utara menuju Malinau' },
    malinau: { nama: 'Kab. Malinau', pulau: 'Kalimantan', prov: 'Kalimantan Utara', luas: 38915, tema: 'gunung', ramai: 0.82, ket: 'Kabupaten terluas di Kaltara & Taman Nasional Kayan Mentarang' },
    nunukan: { nama: 'Kab. Nunukan', pulau: 'Kalimantan', prov: 'Kalimantan Utara', luas: 13556, tema: 'pelabuhan', ramai: 0.85, ket: 'Pulau Nunukan & Sebatik, gerbang perbatasan Sabah Malaysia' },
    /* === PROVINSI SULAWESI SELATAN (24 Kab/Kota: 3 Kota, 21 Kabupaten) === */
    makassar: { nama: 'Kota Makassar', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'metropolis', ramai: 1.35, ket: 'Ibu Kota Sulsel, Pantai Losari, Masjid 99 Kubah & Pelabuhan Soekarno-Hatta' },
    gowa: { nama: 'Kab. Gowa (Sungguminasa)', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'mulus', ramai: 1.08, ket: 'Sungguminasa, Benteng Somba Opu & kawasan sejuk Malino' },
    takalar: { nama: 'Kab. Takalar', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'pantai', ramai: 0.94, ket: 'Pantai Galesong, Pulau Sanrobengi & pesisir selatan Makassar' },
    jeneponto: { nama: 'Kab. Jeneponto (Bontosunggu)', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'pantai', ramai: 0.93, ket: 'Bontosunggu, PLTB Tolo (kincir angin raksasa) & Pantai Tamarunang' },
    bantaeng: { nama: 'Kab. Bantaeng', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'pantai', ramai: 0.94, ket: 'Pantai Seruni, Pantai Marina & agrowisata kaki Gunung Lompobattang' },
    bulukumba: { nama: 'Kab. Bulukumba', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'pantai', ramai: 1.02, ket: 'Pantai Tanjung Bira, pembuatan kapal Phinisi & Pelabuhan Feri Bira (ke Selayar)' },
    selayar: { nama: 'Kab. Kep. Selayar (Benteng)', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'pantai', ramai: 0.88, ket: 'Benteng, Taman Nasional Taka Bonerate & Feri Pamatata–Bira' },
    sinjai: { nama: 'Kab. Sinjai', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'mulus', ramai: 0.93, ket: 'Hutan Mangrove Tongke-Tongke, Pulau Sembilan & jalur Teluk Bone' },
    bone: { nama: 'Kab. Bone (Watampone)', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'mulus', ramai: 1.04, ket: 'Watampone, Pelabuhan Feri Bajoe (ke Kolaka Sultra) & Gua Mampu' },
    maros: { nama: 'Kab. Maros', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'mulus', ramai: 1.05, ket: 'Karst Rammang-Rammang, Taman Nasional Bantimurung & Bandara Sultan Hasanuddin' },
    pangkep: { nama: 'Kab. Pangkep (Pangkajene)', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'pantai', ramai: 0.96, ket: 'Pangkajene, Kepulauan Spermonde & industri semen Tonasa' },
    barru: { nama: 'Kab. Barru', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'pantai', ramai: 0.92, ket: 'Pelabuhan Garongkong, jalur rel kereta Trans-Sulawesi & Lappa Laona' },
    parepare: { nama: 'Kota Parepare', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'pelabuhan', ramai: 1.02, ket: 'Pelabuhan Nusantara lintas Kalimantan–Sulawesi & Masjid Terapung BJ Habibie' },
    soppeng: { nama: 'Kab. Soppeng (Watansoppeng)', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'gunung', ramai: 0.91, ket: 'Kota Kelelawar Watansoppeng, Pemandian Air Panas Lejja & Villa Yuliana' },
    wajo: { nama: 'Kab. Wajo (Sengkang)', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'mulus', ramai: 0.95, ket: 'Sengkang, Danau Tempe & sentra Tenun Sutera Sengkang' },
    sidrap: { nama: 'Kab. Sidrap (Pangkajene)', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'mulus', ramai: 0.96, ket: 'PLTB Sidrap (kebun angin terbesar Indonesia) & Danau Sidenreng' },
    pinrang: { nama: 'Kab. Pinrang', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'mulus', ramai: 0.96, ket: 'Lumbung beras Sulsel, Bendung Benteng & perbatasan Polman Sulbar' },
    enrekang: { nama: 'Kab. Enrekang', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'gunung', ramai: 0.92, ket: 'Gunung Nona (Buttu Kabobong) & jalur pegunungan menuju Tana Toraja' },
    tanatoraja: { nama: 'Kab. Tana Toraja (Makale)', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'gunung', ramai: 1.02, ket: 'Makale, Patung Yesus Buntu Burake & wisata budaya Tongkonan' },
    torajautara: { nama: 'Kab. Toraja Utara (Rantepao)', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'gunung', ramai: 1.04, ket: 'Rantepao, Kete Kesu, Londa & Negeri di Atas Awan Lolai' },
    palopo: { nama: 'Kota Palopo', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'kotaBesar', ramai: 1.02, ket: 'Kota jasa & perdagangan Luwu Raya, Masjid Jami Tua & Pantai Labombo' },
    luwu: { nama: 'Kab. Luwu (Belopa)', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'mulus', ramai: 0.95, ket: 'Belopa, jalur pesisir Teluk Bone menuju Palopo & Wajo' },
    luwuutara: { nama: 'Kab. Luwu Utara (Masamba)', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'gunung', ramai: 0.94, ket: 'Masamba, jalur pegunungan Seko–Rampi & Trans-Sulawesi utara' },
    luwutimur: { nama: 'Kab. Luwu Timur (Malili)', pulau: 'Sulawesi', prov: 'Sulawesi Selatan', tema: 'gunung', ramai: 0.98, ket: 'Malili, Sorowako, Danau Matano & gerbang menuju Sulteng/Sultra' },
    /* === PROVINSI SULAWESI BARAT (6 Kabupaten) === */
    mamuju: { nama: 'Kab. Mamuju', pulau: 'Sulawesi', prov: 'Sulawesi Barat', tema: 'pantai', ramai: 0.98, ket: 'Ibu Kota Sulbar, Pantai Manakarra, Pulau Karampuang & Kep. Balabalagan' },
    majene: { nama: 'Kab. Majene', pulau: 'Sulawesi', prov: 'Sulawesi Barat', tema: 'pantai', ramai: 0.92, ket: 'Kota pendidikan Tanah Mandar, Pantai Dato & Tanjung Rangas' },
    polewalimandar: { nama: 'Kab. Polewali Mandar (Polman)', pulau: 'Sulawesi', prov: 'Sulawesi Barat', tema: 'mulus', ramai: 1.00, ket: 'Gerbang selatan Sulbar dari Pinrang, sentra kakao & perahu Sandeq' },
    mamasa: { nama: 'Kab. Mamasa', pulau: 'Sulawesi', prov: 'Sulawesi Barat', tema: 'gunung', ramai: 0.88, ket: 'Negeri di atas awan pegunungan Kondosapata berbatasan dengan Tana Toraja' },
    mamujutengah: { nama: 'Kab. Mamuju Tengah (Tobadak)', pulau: 'Sulawesi', prov: 'Sulawesi Barat', tema: 'mulus', ramai: 0.89, ket: 'Tobadak, sentra sawit & koridor Trans-Sulawesi Barat' },
    pasangkayu: { nama: 'Kab. Pasangkayu', pulau: 'Sulawesi', prov: 'Sulawesi Barat', tema: 'pantai', ramai: 0.91, ket: 'Gerbang utara Sulbar berbatasan langsung dengan Donggala/Palu (Sulteng)' },
    /* === PROVINSI SULAWESI TENGAH (13 Kab/Kota: 1 Kota, 12 Kabupaten) === */
    palu: { nama: 'Kota Palu', pulau: 'Sulawesi', prov: 'Sulawesi Tengah', tema: 'kota', ramai: 1.15, ket: 'Ibu Kota Sulteng, Teluk Palu, Jembatan Lalove & Lembah Palu' },
    donggala: { nama: 'Kab. Donggala', pulau: 'Sulawesi', prov: 'Sulawesi Tengah', tema: 'pantai', ramai: 0.96, ket: 'Pelabuhan Donggala/Pantoloan, Pusat Laut & Pantai Tanjung Karang' },
    sigi: { nama: 'Kab. Sigi (Sigi Biromaru)', pulau: 'Sulawesi', prov: 'Sulawesi Tengah', tema: 'gunung', ramai: 0.95, ket: 'Sigi Biromaru, Taman Nasional Lore Lindu, Danau Lindu & Lembah Bada' },
    parigimoutong: { nama: 'Kab. Parigi Moutong', pulau: 'Sulawesi', prov: 'Sulawesi Tengah', tema: 'pantai', ramai: 1.00, ket: 'Parigi, jalur ekstrem Kebun Kopi, Teluk Tomini & Tugu Khatulistiwa' },
    tolitoli: { nama: 'Kab. Toli-Toli', pulau: 'Sulawesi', prov: 'Sulawesi Tengah', tema: 'pantai', ramai: 0.93, ket: 'Kota Cengkeh di pesisir utara Sulawesi & Pulau Lutungan' },
    buol: { nama: 'Kab. Buol', pulau: 'Sulawesi', prov: 'Sulawesi Tengah', tema: 'pantai', ramai: 0.89, ket: 'Leok, pesisir Laut Sulawesi & gerbang barat Gorontalo Utara' },
    poso: { nama: 'Kab. Poso', pulau: 'Sulawesi', prov: 'Sulawesi Tengah', tema: 'gunung', ramai: 0.98, ket: 'Kota Poso, Danau Poso (Tentena), Air Terjun Saluopa & Lembah Napu' },
    tojounauna: { nama: 'Kab. Tojo Una-Una (Ampana)', pulau: 'Sulawesi', prov: 'Sulawesi Tengah', tema: 'pantai', ramai: 0.91, ket: 'Ampana & gerbang Taman Nasional Kepulauan Togean di Teluk Tomini' },
    banggai: { nama: 'Kab. Banggai (Luwuk)', pulau: 'Sulawesi', prov: 'Sulawesi Tengah', tema: 'pelabuhan', ramai: 1.04, ket: 'Kota Air Luwuk, Bukit Teletubbies & pelabuhan feri menuju Kep. Banggai' },
    banggaikepulauan: { nama: 'Kab. Banggai Kepulauan (Salakan)', pulau: 'Sulawesi', prov: 'Sulawesi Tengah', tema: 'pantai', ramai: 0.86, ket: 'Salakan di Pulau Peleng, Danau Paisupok & gugusan karang Laut Banda' },
    banggailaut: { nama: 'Kab. Banggai Laut', pulau: 'Sulawesi', prov: 'Sulawesi Tengah', tema: 'pantai', ramai: 0.84, ket: 'Kota Banggai, Keraton Banggai & perairan ikan hias Banggai Cardinalfish' },
    morowali: { nama: 'Kab. Morowali (Bungku)', pulau: 'Sulawesi', prov: 'Sulawesi Tengah', tema: 'pelabuhan', ramai: 1.06, ket: 'Bungku, kawasan industri nikel Bahodopi & Pulau Sombori' },
    morowaliutara: { nama: 'Kab. Morowali Utara (Kolonodale)', pulau: 'Sulawesi', prov: 'Sulawesi Tengah', tema: 'gunung', ramai: 0.92, ket: 'Kolonodale, Teluk Tomori & koridor tambang penghubung Poso–Bungku' },
    /* === PROVINSI GORONTALO (6 Kab/Kota: 1 Kota, 5 Kabupaten) === */
    gorontalo: { nama: 'Kota Gorontalo', pulau: 'Sulawesi', prov: 'Gorontalo', tema: 'kota', ramai: 1.08, ket: 'Ibu Kota Gorontalo, Serambi Madinah, Benteng Otanaha & Pelabuhan Teluk Tomini' },
    kabgorontalo: { nama: 'Kab. Gorontalo (Limboto)', pulau: 'Sulawesi', prov: 'Gorontalo', tema: 'danau', ramai: 1.00, ket: 'Limboto, Danau Limboto, Menara Keagungan & Bandara Djalaluddin' },
    bonebolango: { nama: 'Kab. Bone Bolango (Suwawa)', pulau: 'Sulawesi', prov: 'Gorontalo', tema: 'gunung', ramai: 0.92, ket: 'Suwawa, Taman Nasional Bogani Nani Wartabone, Pantai Olele & Hiu Paus Botubarani' },
    boalemo: { nama: 'Kab. Boalemo (Tilamuta)', pulau: 'Sulawesi', prov: 'Gorontalo', tema: 'pantai', ramai: 0.90, ket: 'Tilamuta, Pulau Cinta Patoameme & pesisir Teluk Tomini' },
    pohuwato: { nama: 'Kab. Pohuwato (Marisa)', pulau: 'Sulawesi', prov: 'Gorontalo', tema: 'pantai', ramai: 0.92, ket: 'Marisa, Kampung Bajo Torosiaje & gerbang barat Gorontalo–Sulteng' },
    gorontaloutara: { nama: 'Kab. Gorontalo Utara (Kwandang)', pulau: 'Sulawesi', prov: 'Gorontalo', tema: 'pantai', ramai: 0.89, ket: 'Kwandang, Pulau Saronde, Benteng Oranje & gerbang Lintas Utara ke Buol/Sulut' },
    /* === PROVINSI SULAWESI UTARA (15 Kab/Kota: 4 Kota, 11 Kabupaten) === */
    manado: { nama: 'Kota Manado', pulau: 'Sulawesi', prov: 'Sulawesi Utara', tema: 'kota', ramai: 1.24, ket: 'Ibu Kota Sulut, Taman Laut Bunaken, Boulevard Pantai Malalayang & Bandara Sam Ratulangi' },
    bitung: { nama: 'Kota Bitung', pulau: 'Sulawesi', prov: 'Sulawesi Utara', tema: 'pelabuhan', ramai: 1.08, ket: 'Kota Cakalang, Pelabuhan Samudera Bitung, Selat Lembeh & Cagar Alam Tangkoko' },
    tomohon: { nama: 'Kota Tomohon', pulau: 'Sulawesi', prov: 'Sulawesi Utara', tema: 'gunung', ramai: 1.02, ket: 'Kota Bunga di kaki Gunung Lokon & Mahawu, Danau Linow & Pasar Ekstrem Tomohon' },
    kotamobagu: { nama: 'Kota Kotamobagu', pulau: 'Sulawesi', prov: 'Sulawesi Utara', tema: 'kota', ramai: 1.00, ket: 'Pusat ekonomi Bolaang Mongondow Raya & gerbang dataran tinggi Bogani' },
    minahasa: { nama: 'Kab. Minahasa (Tondano)', pulau: 'Sulawesi', prov: 'Sulawesi Utara', tema: 'danau', ramai: 1.04, ket: 'Tondano, Danau Tondano, Benteng Moraya & Bukit Kasih Kanonang' },
    minahasautara: { nama: 'Kab. Minahasa Utara (Airmadidi)', pulau: 'Sulawesi', prov: 'Sulawesi Utara', tema: 'pantai', ramai: 1.03, ket: 'Airmadidi, KEK Pariwisata Likupang, Pantai Paal & Tol Manado–Bitung' },
    minahasaselatan: { nama: 'Kab. Minahasa Selatan (Amurang)', pulau: 'Sulawesi', prov: 'Sulawesi Utara', tema: 'pantai', ramai: 0.96, ket: 'Amurang, Teluk Amurang & koridor Trans-Sulawesi menuju Kotamobagu' },
    minahasatenggara: { nama: 'Kab. Minahasa Tenggara (Ratahan)', pulau: 'Sulawesi', prov: 'Sulawesi Utara', tema: 'gunung', ramai: 0.90, ket: 'Ratahan, Pantai Bentenan & jalur pegunungan menuju Boltim' },
    bolmong: { nama: 'Kab. Bolaang Mongondow (Lolak)', pulau: 'Sulawesi', prov: 'Sulawesi Utara', tema: 'mulus', ramai: 0.94, ket: 'Lolak, Pantai Bungin & jalur Lintas Utara Trans-Sulawesi' },
    bolmut: { nama: 'Kab. Bolaang Mongondow Utara (Boroko)', pulau: 'Sulawesi', prov: 'Sulawesi Utara', tema: 'pantai', ramai: 0.87, ket: 'Boroko, Pantai Batu Pinagut & perbatasan Gorontalo Utara' },
    bolsel: { nama: 'Kab. Bolaang Mongondow Selatan (Molibagu)', pulau: 'Sulawesi', prov: 'Sulawesi Utara', tema: 'pantai', ramai: 0.86, ket: 'Molibagu, teluk selatan Bolsel & perbatasan Bone Bolango (Gorontalo)' },
    boltim: { nama: 'Kab. Bolaang Mongondow Timur (Tutuyan)', pulau: 'Sulawesi', prov: 'Sulawesi Utara', tema: 'danau', ramai: 0.87, ket: 'Tutuyan, Danau Mooat, Pulau Nenas & Tanjung Silar' },
    sangihe: { nama: 'Kab. Kep. Sangihe (Tahuna)', pulau: 'Sulawesi', prov: 'Sulawesi Utara', tema: 'pantai', ramai: 0.90, ket: 'Tahuna, Gunung Api Bawah Laut Mahangetang & kepulauan Nusa Utara' },
    talaud: { nama: 'Kab. Kep. Talaud (Melonguane)', pulau: 'Sulawesi', prov: 'Sulawesi Utara', tema: 'pantai', ramai: 0.86, ket: 'Melonguane, Pulau Miangas (titik paling utara NKRI) & Teluk Sara' },
    sitaro: { nama: 'Kab. Kep. Sitaro (Ondong Siau)', pulau: 'Sulawesi', prov: 'Sulawesi Utara', tema: 'pantai', ramai: 0.85, ket: 'Siau–Tagulandang–Biaro, Gunung Karangetang & Pulau Makalehi' },
    /* === PROVINSI SULAWESI TENGGARA (17 Kab/Kota: 2 Kota, 15 Kabupaten) === */
    kendari: { nama: 'Kota Kendari', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'kota', ramai: 1.15, ket: 'Ibu Kota Sultra, Teluk Kendari, Masjid Al-Alam & Jembatan Teluk Kendari' },
    baubau: { nama: 'Kota Baubau', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'pelabuhan', ramai: 1.04, ket: 'Benteng Keraton Buton, Pantai Nirwana & pelabuhan hub Kepulauan Buton-Wakatobi' },
    buton: { nama: 'Kab. Buton (Pasarwajo)', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'pantai', ramai: 0.92, ket: 'Pasarwajo, penghasil aspal alam terbesar Indonesia & Teluk Pasarwajo' },
    muna: { nama: 'Kab. Muna (Raha)', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'pantai', ramai: 0.96, ket: 'Raha, Danau Napabale, Gua Liang Kobori & Pulau Muna' },
    konawe: { nama: 'Kab. Konawe (Unaaha)', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'mulus', ramai: 0.98, ket: 'Unaaha, pusat pertanian & industri nikel Morosi di daratan Sultra' },
    kolaka: { nama: 'Kab. Kolaka', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'pelabuhan', ramai: 1.02, ket: 'Pelabuhan Feri Teluk Bone (Bajoe–Kolaka), Pomalaa & gerbang barat Sultra' },
    konaweselatan: { nama: 'Kab. Konawe Selatan (Andoolo)', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'mulus', ramai: 0.97, ket: 'Andoolo, Bandara Haluoleo, Pelabuhan Torobulu & Taman Nasional Rawa Aopa' },
    bombana: { nama: 'Kab. Bombana (Rumbia)', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'pantai', ramai: 0.92, ket: 'Kasipute (Rumbia), Pulau Kabaena & pesisir selatan Teluk Bone' },
    wakatobi: { nama: 'Kab. Wakatobi (Wangi-Wangi)', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'pantai', ramai: 0.94, ket: 'Wangi-Wangi, Kaledupa, Tomia, Binongko — surga terumbu karang dunia' },
    kolakautara: { nama: 'Kab. Kolaka Utara (Lasusua)', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'gunung', ramai: 0.91, ket: 'Lasusua, Pantai Berova & gerbang perbatasan Sultra–Sulsel (Luwu Timur)' },
    butonutara: { nama: 'Kab. Buton Utara (Buranga)', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'pantai', ramai: 0.86, ket: 'Buranga–Kulisusu di utara Pulau Buton, suaka margasatwa Buton Utara' },
    konaweutara: { nama: 'Kab. Konawe Utara (Wanggudu)', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'gunung', ramai: 0.89, ket: 'Wanggudu, Pantai Taipa, Pulau Labengki & jalur menuju Morowali (Sulteng)' },
    kolakatimur: { nama: 'Kab. Kolaka Timur (Tirawuta)', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'mulus', ramai: 0.89, ket: 'Tirawuta, sentra kakao & koridor Trans-Sulawesi Kolaka–Unaaha' },
    konawekepulauan: { nama: 'Kab. Konawe Kepulauan (Langara)', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'pantai', ramai: 0.84, ket: 'Pulau Wawonii (Langara), Air Terjun Tumburano & feri dari Kendari' },
    munabarat: { nama: 'Kab. Muna Barat (Laworo)', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'pantai', ramai: 0.87, ket: 'Laworo, Kepulauan Tiworo & jalur pesisir barat Pulau Muna' },
    butontengah: { nama: 'Kab. Buton Tengah (Labungkari)', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'pantai', ramai: 0.88, ket: 'Labungkari, Gua Koo, Mawasangka & penyeberangan feri menuju Baubau' },
    butonselatan: { nama: 'Kab. Buton Selatan (Batauga)', pulau: 'Sulawesi', prov: 'Sulawesi Tenggara', tema: 'pantai', ramai: 0.87, ket: 'Batauga, Sampolawa & kepulauan Siompu–Kadatua–Batuatas' },
    /* === PROVINSI KEPULAUAN RIAU (7 Kab/Kota: 2 Kota, 5 Kabupaten) === */
    tanjungpinang: { nama: 'Kota Tanjungpinang', pulau: 'Sumatra', prov: 'Kepulauan Riau', tema: 'pelabuhan', ramai: 1.08, ket: 'Ibu kota Kepri, Pulau Penyengat & Pelabuhan Sri Bintan Pura' },
    batam: { nama: 'Kota Batam', pulau: 'Sumatra', prov: 'Kepulauan Riau', tema: 'metropolis', ramai: 1.48, ket: 'Kota Industri & Perdagangan Bebas, Jembatan Barelang & Nagoya' },
    bintan: { nama: 'Kab. Bintan (Bandar Seri Bentan)', pulau: 'Sumatra', prov: 'Kepulauan Riau', tema: 'pantai', ramai: 1.0, ket: 'Lagoi Bintan Resorts, Tanjung Uban & Kijang' },
    karimun: { nama: 'Kab. Karimun (Tanjung Balai)', pulau: 'Sumatra', prov: 'Kepulauan Riau', tema: 'pelabuhan', ramai: 0.98, ket: 'Tanjung Balai Karimun, Pantai Pongkar & Pulau Kundur' },
    lingga: { nama: 'Kab. Lingga (Daik & Dabo Singkep)', pulau: 'Sumatra', prov: 'Kepulauan Riau', tema: 'pantai', ramai: 0.85, ket: 'Bunda Tanah Melayu, Daik Lingga & Dabo Singkep' },
    natuna: { nama: 'Kab. Natuna (Ranai)', pulau: 'Sumatra', prov: 'Kepulauan Riau', tema: 'pantai', ramai: 0.84, ket: 'Ranai, Laut Natuna Utara, Alif Stone Park & gerbang utara NKRI' },
    anambas: { nama: 'Kab. Kep. Anambas (Tarempa)', pulau: 'Sumatra', prov: 'Kepulauan Riau', tema: 'pantai', ramai: 0.8, ket: 'Tarempa, Pulau Bawah & gugusan pulau tropis Laut Natuna' },
    pangkalpinang: { nama: 'Pangkalpinang', pulau: 'Sumatra', prov: 'Kep. Bangka Belitung', tema: 'pantai', ramai: 0.92, ket: 'Ibu kota Babel, Negeri Serumpun Sebalai' },
    serang: { nama: 'Serang', pulau: 'Jawa', prov: 'Banten', tema: 'budaya', ramai: 1.05, ket: 'Ibu kota Banten, Masjid Agung Banten Lama' },
    /* === PROVINSI MALUKU (11 Kab/Kota: 2 Kota, 9 Kabupaten) === */
    ambon: { nama: 'Kota Ambon', pulau: 'Maluku', prov: 'Maluku', tema: 'kota', ramai: 1.18, ket: 'Ambon Manise, Ibu Kota Maluku, Jembatan Merah Putih & Teluk Ambon' },
    tual: { nama: 'Kota Tual', pulau: 'Maluku', prov: 'Maluku', tema: 'pelabuhan', ramai: 0.94, ket: 'Kota di Kepulauan Kei, Pantai Ngurbloat (pasir terhalus) & Pulau Bair' },
    malukutengah: { nama: 'Kab. Maluku Tengah (Masohi)', pulau: 'Maluku', prov: 'Maluku', tema: 'pantai', ramai: 1.02, ket: 'Masohi di Pulau Seram, Taman Nasional Manusela, Pantai Ora & Kepulauan Banda Neira' },
    serambarat: { nama: 'Kab. Seram Bagian Barat (Piru)', pulau: 'Maluku', prov: 'Maluku', tema: 'pantai', ramai: 0.93, ket: 'Piru, Pelabuhan Feri Waipirit, Pulau Osi & jalur barat Pulau Seram' },
    seramtimur: { nama: 'Kab. Seram Bagian Timur (Bula)', pulau: 'Maluku', prov: 'Maluku', tema: 'pantai', ramai: 0.90, ket: 'Bula, Pulau Geser, pesisir timur Seram & sumber minyak bumi' },
    buru: { nama: 'Kab. Buru (Namlea)', pulau: 'Maluku', prov: 'Maluku', tema: 'pantai', ramai: 0.93, ket: 'Namlea, Danau Rana, penghasil minyak kayu putih & gerbang Pulau Buru' },
    buruselatan: { nama: 'Kab. Buru Selatan (Namrole)', pulau: 'Maluku', prov: 'Maluku', tema: 'pantai', ramai: 0.85, ket: 'Namrole, Tanjung Kepala Madan & pesisir selatan Pulau Buru' },
    malukutenggara: { nama: 'Kab. Maluku Tenggara (Langgur)', pulau: 'Maluku', prov: 'Maluku', tema: 'pantai', ramai: 0.95, ket: 'Langgur (Kei Kecil), Goa Hawang & terhubung langsung jembatan ke Kota Tual' },
    tanimbar: { nama: 'Kab. Kep. Tanimbar (Saumlaki)', pulau: 'Maluku', prov: 'Maluku', tema: 'pantai', ramai: 0.91, ket: 'Saumlaki di Pulau Yamdena, tenun ikat Tanimbar & gerbang Laut Arafura' },
    aru: { nama: 'Kab. Kepulauan Aru (Dobo)', pulau: 'Maluku', prov: 'Maluku', tema: 'pantai', ramai: 0.89, ket: 'Dobo, penghasil mutiara laut terbaik dunia & gugusan pulau Laut Aru' },
    malukubaratdaya: { nama: 'Kab. Maluku Barat Daya (Tiakur)', pulau: 'Maluku', prov: 'Maluku', tema: 'pantai', ramai: 0.86, ket: 'Tiakur di Pulau Moa, Pulau Wetar & gugusan pulau perbatasan Timor-Leste' },
    /* === PROVINSI MALUKU UTARA (10 Kab/Kota: 2 Kota, 8 Kabupaten) === */
    ternate: { nama: 'Kota Ternate', pulau: 'Maluku', prov: 'Maluku Utara', tema: 'pelabuhan', ramai: 1.16, ket: 'Kota Bahari Berkesan di kaki Gunung Gamalama, Benteng Tolukko & Danau Tolire' },
    sofifi: { nama: 'Kota Tidore Kepulauan (Sofifi)', pulau: 'Maluku', prov: 'Maluku Utara', tema: 'pelabuhan', ramai: 1.05, ket: 'Ibu Kota Maluku Utara (Sofifi di Halmahera) & Pulau Tidore yang bersejarah' },
    halmaherabarat: { nama: 'Kab. Halmahera Barat (Jailolo)', pulau: 'Maluku', prov: 'Maluku Utara', tema: 'pantai', ramai: 0.94, ket: 'Jailolo, Teluk Jailolo, Gunung Gamkonora & festival budaya Moloku Kie Raha' },
    halmaherautara: { nama: 'Kab. Halmahera Utara (Tobelo)', pulau: 'Maluku', prov: 'Maluku Utara', tema: 'pantai', ramai: 0.98, ket: 'Tobelo, Pulau Kakara, Danau Duma & pelabuhan utara Halmahera' },
    halmaheratimur: { nama: 'Kab. Halmahera Timur (Maba)', pulau: 'Maluku', prov: 'Maluku Utara', tema: 'gunung', ramai: 0.91, ket: 'Maba, Taman Nasional Aketajawe-Lolobata & kawasan tambang Buli' },
    halmaheratengah: { nama: 'Kab. Halmahera Tengah (Weda)', pulau: 'Maluku', prov: 'Maluku Utara', tema: 'pantai', ramai: 0.99, ket: 'Weda, kawasan industri nikel Weda Bay, Gua Bokimoruru & Tanjung Patani' },
    halmaheraselatan: { nama: 'Kab. Halmahera Selatan (Labuha)', pulau: 'Maluku', prov: 'Maluku Utara', tema: 'pantai', ramai: 0.96, ket: 'Labuha di Pulau Bacan, Batu Bacan, Kepulauan Obi & Kepulauan Guraici' },
    morotai: { nama: 'Kab. Pulau Morotai (Daruba)', pulau: 'Maluku', prov: 'Maluku Utara', tema: 'pantai', ramai: 0.90, ket: 'Daruba, Pulau Dodola, sejarah Perang Dunia II & gerbang Samudera Pasifik' },
    sula: { nama: 'Kab. Kepulauan Sula (Sanana)', pulau: 'Maluku', prov: 'Maluku Utara', tema: 'pantai', ramai: 0.89, ket: 'Sanana di Pulau Sulabesi, Benteng De Verwachting & Tanjung Waka' },
    taliabu: { nama: 'Kab. Pulau Taliabu (Bobong)', pulau: 'Maluku', prov: 'Maluku Utara', tema: 'pantai', ramai: 0.86, ket: 'Bobong, Pantai Pasir Putih Taliabu & perbatasan laut dengan Banggai Laut (Sulteng)' },
    /* === PROVINSI PAPUA BARAT DAYA (6 Kab/Kota: 1 Kota, 5 Kabupaten) === */
    sorong: { nama: 'Kota Sorong', pulau: 'Papua', prov: 'Papua Barat Daya', tema: 'kota', ramai: 1.18, ket: 'Ibu Kota Papua Barat Daya, gerbang Raja Ampat & Pelabuhan Sorong' },
    kabsorong: { nama: 'Kab. Sorong (Aimas)', pulau: 'Papua', prov: 'Papua Barat Daya', tema: 'mulus', ramai: 0.96, ket: 'Aimas, Taman Wisata Alam Klalin & jalur Trans-Papua Kepala Burung' },
    sorongselatan: { nama: 'Kab. Sorong Selatan (Teminabuan)', pulau: 'Papua', prov: 'Papua Barat Daya', tema: 'pantai', ramai: 0.89, ket: 'Teminabuan, Air Terjun Sembra & sentra sagu Papua Barat Daya' },
    rajaampat: { nama: 'Kab. Raja Ampat (Waisai)', pulau: 'Papua', prov: 'Papua Barat Daya', tema: 'pantai', ramai: 1.05, ket: 'Waisai, Piaynemo, Wayag & Misool — surga terumbu karang terbaik dunia' },
    tambrauw: { nama: 'Kab. Tambrauw (Fef)', pulau: 'Papua', prov: 'Papua Barat Daya', tema: 'gunung', ramai: 0.84, ket: 'Fef, Pantai Jamursba-Medi (penyu belimbing) & Lembah Kebar' },
    maybrat: { nama: 'Kab. Maybrat (Kumurkek)', pulau: 'Papua', prov: 'Papua Barat Daya', tema: 'gunung', ramai: 0.86, ket: 'Kumurkek, Danau Ayamaru & persimpangan Trans-Papua Sorong–Manokwari' },
    /* === PROVINSI PAPUA BARAT (7 Kabupaten) === */
    manokwari: { nama: 'Kab. Manokwari', pulau: 'Papua', prov: 'Papua Barat', tema: 'kota', ramai: 1.10, ket: 'Ibu Kota Papua Barat, Teluk Doreri, Pulau Mansinam & Gunung Meja' },
    manokwariselatan: { nama: 'Kab. Manokwari Selatan (Ransiki)', pulau: 'Papua', prov: 'Papua Barat', tema: 'pantai', ramai: 0.88, ket: 'Ransiki, Pantai Oransbari & gerbang menuju Pegunungan Arfak' },
    pegununganarfak: { nama: 'Kab. Pegunungan Arfak (Anggi)', pulau: 'Papua', prov: 'Papua Barat', tema: 'gunung', ramai: 0.84, ket: 'Anggi, Danau Gita & Danau Giji (Danau Kembar di ketinggian 2.000 mdpl)' },
    telukbintuni: { nama: 'Kab. Teluk Bintuni', pulau: 'Papua', prov: 'Papua Barat', tema: 'pantai', ramai: 0.96, ket: 'Bintuni, kawasan LNG Tangguh & hutan mangrove terbesar kedua di dunia' },
    telukwondama: { nama: 'Kab. Teluk Wondama (Wasior)', pulau: 'Papua', prov: 'Papua Barat', tema: 'pantai', ramai: 0.88, ket: 'Wasior, Taman Nasional Teluk Cenderawasih & habitat hiu paus Kwatisore' },
    fakfak: { nama: 'Kab. Fakfak', pulau: 'Papua', prov: 'Papua Barat', tema: 'pantai', ramai: 0.94, ket: 'Kota Pala, Masjid Tua Patimburak & tebing karst Kokas' },
    kaimana: { nama: 'Kab. Kaimana', pulau: 'Papua', prov: 'Papua Barat', tema: 'pantai', ramai: 0.91, ket: 'Kota Senja di Teluk Triton, Pulau Venu & lukisan tebing prasejarah' },
    /* === PROVINSI PAPUA TENGAH (8 Kabupaten) === */
    nabire: { nama: 'Kab. Nabire', pulau: 'Papua', prov: 'Papua Tengah', tema: 'pantai', ramai: 1.05, ket: 'Ibu Kota Papua Tengah, Pantai Nabire, Teluk Cenderawasih & hiu paus Kwatisore' },
    dogiyai: { nama: 'Kab. Dogiyai (Kigamani)', pulau: 'Papua', prov: 'Papua Tengah', tema: 'gunung', ramai: 0.88, ket: 'Kigamani, Lembah Kamu & gerbang dataran tinggi Meepago' },
    deiyai: { nama: 'Kab. Deiyai (Waghete)', pulau: 'Papua', prov: 'Papua Tengah', tema: 'gunung', ramai: 0.87, ket: 'Waghete, Danau Tigi & sentra kopi dataran tinggi' },
    paniai: { nama: 'Kab. Paniai (Enarotali)', pulau: 'Papua', prov: 'Papua Tengah', tema: 'gunung', ramai: 0.93, ket: 'Enarotali, Danau Paniai (danau terindah Papua) & Pegunungan Weyland' },
    intanjaya: { nama: 'Kab. Intan Jaya (Sugapa)', pulau: 'Papua', prov: 'Papua Tengah', tema: 'gunung', ramai: 0.83, ket: 'Sugapa, Pegunungan Tengah & jalur pendakian Carstensz' },
    mimika: { nama: 'Kab. Mimika (Timika)', pulau: 'Papua', prov: 'Papua Tengah', tema: 'kota', ramai: 1.15, ket: 'Timika, Pelabuhan Pomako, Kuala Kencana & Puncak Jaya Cartensz' },
    puncak: { nama: 'Kab. Puncak (Ilaga)', pulau: 'Papua', prov: 'Papua Tengah', tema: 'gunung', ramai: 0.84, ket: 'Ilaga, Lembah Beoga & Puncak Jaya Cartensz (4.884 mdpl)' },
    puncakjaya: { nama: 'Kab. Puncak Jaya (Mulia)', pulau: 'Papua', prov: 'Papua Tengah', tema: 'gunung', ramai: 0.86, ket: 'Mulia, pegunungan salju abadi & jalur lintas tengah Papua' },
    /* === PROVINSI PAPUA (9 Kab/Kota: 1 Kota, 8 Kabupaten) === */
    jayapura: { nama: 'Kota Jayapura', pulau: 'Papua', prov: 'Papua', tema: 'kota', ramai: 1.20, ket: 'Ibu Kota Papua, Jembatan Youtefa, Teluk Humbolt & Pelabuhan Jayapura' },
    kabjayapura: { nama: 'Kab. Jayapura (Sentani)', pulau: 'Papua', prov: 'Papua', tema: 'kota', ramai: 1.08, ket: 'Sentani, Danau Sentani, Bandara Sentani & Pegunungan Cyclops' },
    keerom: { nama: 'Kab. Keerom (Arso)', pulau: 'Papua', prov: 'Papua', tema: 'gunung', ramai: 0.90, ket: 'Arso–Waris, lumbung pangan Papua & perbatasan RI–PNG' },
    sarmi: { nama: 'Kab. Sarmi', pulau: 'Papua', prov: 'Papua', tema: 'pantai', ramai: 0.88, ket: 'Kota Ombak Pesisir Utara, Pantai Amsira & Pulau Liki' },
    mamberamoraya: { nama: 'Kab. Mamberamo Raya (Burmeso)', pulau: 'Papua', prov: 'Papua', tema: 'gunung', ramai: 0.82, ket: 'Burmeso, Sungai Mamberamo (Amazon-nya Papua) & Danau Rombebai' },
    biaknumfor: { nama: 'Kab. Biak Numfor', pulau: 'Papua', prov: 'Papua', tema: 'pantai', ramai: 1.02, ket: 'Kota Karang Panas, Goa Jepang Binsari & Kepulauan Padaido' },
    supiori: { nama: 'Kab. Supiori (Sorendiweri)', pulau: 'Papua', prov: 'Papua', tema: 'pantai', ramai: 0.84, ket: 'Sorendiweri, Taman Wisata Alam Pulau Supiori & Pantai Rani' },
    kepulauanyapen: { nama: 'Kab. Kepulauan Yapen (Serui)', pulau: 'Papua', prov: 'Papua', tema: 'pantai', ramai: 0.95, ket: 'Serui Kota Kembang, habitat Cenderawasih & Teluk Saireri' },
    waropen: { nama: 'Kab. Waropen (Botawa)', pulau: 'Papua', prov: 'Papua', tema: 'pantai', ramai: 0.86, ket: 'Botawa, hutan bakau Waren & pesisir timur Teluk Cenderawasih' },
    /* === PROVINSI PAPUA PEGUNUNGAN (8 Kabupaten) === */
    wamena: { nama: 'Kab. Jayawijaya (Wamena)', pulau: 'Papua', prov: 'Papua Pegunungan', tema: 'gunung', ramai: 1.04, ket: 'Wamena, Ibu Kota Papua Pegunungan, Lembah Baliem & Pasir Putih Pikhe' },
    lannyjaya: { nama: 'Kab. Lanny Jaya (Tiom)', pulau: 'Papua', prov: 'Papua Pegunungan', tema: 'gunung', ramai: 0.90, ket: 'Tiom, pegunungan tengah Papua & sentra kopi arabika Lanny Jaya' },
    mamberamotengah: { nama: 'Kab. Mamberamo Tengah (Kobakma)', pulau: 'Papua', prov: 'Papua Pegunungan', tema: 'gunung', ramai: 0.83, ket: 'Kobakma, hutan pegunungan utara & persimpangan Trans-Papua Jayapura–Wamena' },
    nduga: { nama: 'Kab. Nduga (Kenyam)', pulau: 'Papua', prov: 'Papua Pegunungan', tema: 'gunung', ramai: 0.85, ket: 'Kenyam, lereng Taman Nasional Lorentz & danau pegunungan Habema' },
    pegununganbintang: { nama: 'Kab. Pegunungan Bintang (Oksibil)', pulau: 'Papua', prov: 'Papua Pegunungan', tema: 'gunung', ramai: 0.87, ket: 'Oksibil, Puncak Mandala (4.760 mdpl) & perbatasan RI–PNG' },
    tolikara: { nama: 'Kab. Tolikara (Karubaga)', pulau: 'Papua', prov: 'Papua Pegunungan', tema: 'gunung', ramai: 0.91, ket: 'Karubaga, lembah pegunungan tengah & jalur lintas Wamena–Puncak Jaya' },
    yahukimo: { nama: 'Kab. Yahukimo (Dekai)', pulau: 'Papua', prov: 'Papua Pegunungan', tema: 'gunung', ramai: 0.94, ket: 'Dekai/Sumohai, pegunungan selatan Jayawijaya & hulu Sungai Brazza' },
    yalimo: { nama: 'Kab. Yalimo (Elelim)', pulau: 'Papua', prov: 'Papua Pegunungan', tema: 'gunung', ramai: 0.86, ket: 'Elelim, gerbang Trans-Papua Jayapura–Wamena' },
    /* === PROVINSI PAPUA SELATAN (4 Kabupaten) === */
    merauke: { nama: 'Kab. Merauke', pulau: 'Papua', prov: 'Papua Selatan', tema: 'pantai', ramai: 1.12, ket: 'Ibu Kota Papua Selatan, Titik Nol Kilometer Timur Indonesia, PLBN Sota & Taman Nasional Wasur' },
    bovendigoel: { nama: 'Kab. Boven Digoel (Tanah Merah)', pulau: 'Papua', prov: 'Papua Selatan', tema: 'mulus', ramai: 0.92, ket: 'Tanah Merah, Sungai Digoel & situs sejarah pengasingan Bung Hatta' },
    mappi: { nama: 'Kab. Mappi (Kepi)', pulau: 'Papua', prov: 'Papua Selatan', tema: 'pantai', ramai: 0.89, ket: 'Kepi, Kota Sejuta Rawa & sentra perikanan sungai selatan Papua' },
    asmat: { nama: 'Kab. Asmat (Agats)', pulau: 'Papua', prov: 'Papua Selatan', tema: 'pantai', ramai: 0.93, ket: 'Agats Kota Seribu Papan, seni ukir kayu mendunia & muara Teluk Flamingo' }
  };
  /* ruas: a-b dua arah. km jalan, tol golongan I (Rp), laut = penyeberangan kapal */
  var RUAS = [
    /* === JARINGAN JALAN, TOL & PENYEBERANGAN PROVINSI SUMATERA UTARA (33 Kab/Kota) === */
    { a: 'medan', b: 'binjai', km: 22, tol: 14000, jalan: 'Tol Medan–Binjai', kondisi: 'tol' },
    { a: 'binjai', b: 'langkat', km: 24, tol: 18000, jalan: 'Tol Binjai–Stabat & Lintas Timur', kondisi: 'tol' },
    { a: 'langkat', b: 'acehtamiang', km: 92, tol: 24000, jalan: 'Tol Stabat–Tanjung Pura–Pangkalan Brandan & Lintas Aceh', kondisi: 'tol' },
    { a: 'medan', b: 'deliserdang', km: 28, tol: 22000, jalan: 'Tol Belmera / Medan–Kualanamu–Lubuk Pakam', kondisi: 'tol' },
    { a: 'deliserdang', b: 'serdangbedagai', km: 34, tol: 26000, jalan: 'Tol Medan–Kualanamu–Tebing Tinggi (MKTT)', kondisi: 'tol' },
    { a: 'serdangbedagai', b: 'tebingtinggi', km: 22, tol: 18000, jalan: 'Tol MKTT (Sei Rampah–Tebing Tinggi)', kondisi: 'tol' },
    { a: 'medan', b: 'berastagi', km: 64, tol: 0, jalan: 'Jl. Jamin Ginting (Medan–Sibolangit–Berastagi)', kondisi: 'bukit' },
    { a: 'berastagi', b: 'karo', km: 11, tol: 0, jalan: 'Jl. Veteran Berastagi–Kabanjahe', kondisi: 'bukit' },
    { a: 'karo', b: 'acehtenggara', km: 162, tol: 0, jalan: 'Jalur Lintas Kabanjahe–Laubaleng–Kutacane', kondisi: 'bukit' },
    { a: 'tebingtinggi', b: 'simalungun', km: 52, tol: 38000, jalan: 'Tol Kutepat (Tebing Tinggi–Sinaksak) & Jl. Pematang Raya', kondisi: 'tol' },
    { a: 'tebingtinggi', b: 'siantar', km: 48, tol: 44000, jalan: 'Tol Tebing Tinggi–Sinaksak–Pematangsiantar', kondisi: 'tol' },
    { a: 'siantar', b: 'simalungun', km: 32, tol: 0, jalan: 'Jl. Raya Pematangsiantar–Panei–Pematang Raya', kondisi: 'bukit' },
    { a: 'siantar', b: 'parapat', km: 47, tol: 0, jalan: 'Jl. Lintas Sumatera Pematangsiantar–Parapat', kondisi: 'bukit' },
    { a: 'simalungun', b: 'parapat', km: 58, tol: 0, jalan: 'Jl. Raya Sidamanik–Tigaras–Parapat', kondisi: 'bukit' },
    { a: 'parapat', b: 'toba', km: 46, tol: 0, jalan: 'Jl. Lintas Toba Parapat–Ajibata–Porsea–Balige', kondisi: 'bukit' },
    { a: 'parapat', b: 'samosir', km: 18, tol: 0, laut: true, jam: 0.8, kapalMobil: 175000, kapalOrang: 15000, jalan: 'Feri ASDP Ajibata (Parapat) – Tomok/Ambarita (Pulau Samosir)' },
    { a: 'toba', b: 'samosir', km: 22, tol: 0, laut: true, jam: 0.9, kapalMobil: 175000, kapalOrang: 15000, jalan: 'Feri Balige/Ajibata – Onan Runggu (Pulau Samosir)' },
    { a: 'tebingtinggi', b: 'batubara', km: 44, tol: 36000, jalan: 'Tol Indrapura–Lima Puluh (Batu Bara)', kondisi: 'tol' },
    { a: 'batubara', b: 'kisaran', km: 32, tol: 24000, jalan: 'Tol Lima Puluh–Kisaran', kondisi: 'tol' },
    { a: 'kisaran', b: 'tanjungbalai', km: 26, tol: 0, jalan: 'Jl. Lintas Kisaran–Tanjungbalai', kondisi: 'mulus' },
    { a: 'kisaran', b: 'labuhanbatuutara', km: 58, tol: 0, jalan: 'Jl. Nasional Lintas Timur Kisaran–Aek Kanopan', kondisi: 'mulus' },
    { a: 'labuhanbatuutara', b: 'rantauprapat', km: 78, tol: 0, jalan: 'Jl. Nasional Aek Kanopan–Rantauprapat', kondisi: 'mulus' },
    { a: 'rantauprapat', b: 'labuhanbatuselatan', km: 46, tol: 0, jalan: 'Jl. Nasional Rantauprapat–Kotapinang', kondisi: 'mulus' },
    { a: 'labuhanbatuselatan', b: 'rokanhilir', km: 56, tol: 0, jalan: 'Jl. Lintas Timur Sumatera Kotapinang–Bagan Batu (Riau)', kondisi: 'mulus' },
    { a: 'karo', b: 'dairi', km: 72, tol: 0, jalan: 'Jl. Lintas Kabanjahe–Merek–Sumbul–Sidikalang', kondisi: 'bukit' },
    { a: 'karo', b: 'simalungun', km: 48, tol: 0, jalan: 'Jl. Lingkar Utara Toba Kabanjahe–Saribudolok–Raya', kondisi: 'bukit' },
    { a: 'dairi', b: 'samosir', km: 56, tol: 0, jalan: 'Jalur Silalahi–Tele (Jembatan Aek Tano Ponggol)–Pangururan', kondisi: 'bukit' },
    { a: 'samosir', b: 'humbahas', km: 64, tol: 0, jalan: 'Jalur Menara Pandang Tele–Bakkara–Doloksanggul', kondisi: 'bukit' },
    { a: 'dairi', b: 'pakpakbharat', km: 26, tol: 0, jalan: 'Jl. Raya Sidikalang–Salak (Pakpak Bharat)', kondisi: 'bukit' },
    { a: 'pakpakbharat', b: 'subulussalam', km: 68, tol: 0, jalan: 'Jalur Lintas Salak–Lae Ikan–Subulussalam (Aceh)', kondisi: 'bukit' },
    { a: 'dairi', b: 'humbahas', km: 68, tol: 0, jalan: 'Jl. Lintas Sidikalang–Pollung–Doloksanggul', kondisi: 'bukit' },
    { a: 'toba', b: 'humbahas', km: 44, tol: 0, jalan: 'Jl. Raya Balige–Lintong Nihuta–Doloksanggul', kondisi: 'bukit' },
    { a: 'toba', b: 'tapanuliutara', km: 48, tol: 0, jalan: 'Jl. Lintas Balige–Siborongborong–Tarutung', kondisi: 'mulus' },
    { a: 'humbahas', b: 'tapanuliutara', km: 46, tol: 0, jalan: 'Jl. Raya Doloksanggul–Siborongborong–Tarutung', kondisi: 'bukit' },
    { a: 'humbahas', b: 'tapanulitengah', km: 94, tol: 0, jalan: 'Jalur Pakkat–Barus–Pandan (Tapanuli Tengah)', kondisi: 'bukit' },
    { a: 'acehsingkil', b: 'tapanulitengah', km: 96, tol: 0, jalan: 'Jalur Pesisir Barat Singkil–Manduamas–Barus–Pandan', kondisi: 'mulus' },
    { a: 'tapanuliutara', b: 'tapanulitengah', km: 62, tol: 0, jalan: 'Jl. Lintas Tarutung–Adiankoting–Sibolga/Pandan', kondisi: 'bukit' },
    { a: 'tapanulitengah', b: 'sibolga', km: 8, tol: 0, jalan: 'Jl. Lintas Pandan–Sarudik–Sibolga', kondisi: 'kota' },
    { a: 'tapanuliutara', b: 'tapanuliselatan', km: 68, tol: 0, jalan: 'Jl. Lintas Tengah Tarutung–Sarulla–Sipirok', kondisi: 'bukit' },
    { a: 'tapanulitengah', b: 'tapanuliselatan', km: 72, tol: 0, jalan: 'Jl. Lintas Pandan–Pinangsori–Batang Toru–Sipirok', kondisi: 'bukit' },
    { a: 'tapanuliselatan', b: 'padangsidimpuan', km: 36, tol: 0, jalan: 'Jl. Lintas Sipirok–Padangsidimpuan', kondisi: 'bukit' },
    { a: 'padangsidimpuan', b: 'paluta', km: 58, tol: 0, jalan: 'Jl. Lintas Padangsidimpuan–Portibi–Gunungtua', kondisi: 'mulus' },
    { a: 'rantauprapat', b: 'paluta', km: 96, tol: 0, jalan: 'Jl. Lintas Rantauprapat–Langga Payung–Gunungtua', kondisi: 'mulus' },
    { a: 'paluta', b: 'padanglawas', km: 54, tol: 0, jalan: 'Jl. Lintas Gunungtua–Binanga–Sibuhuan', kondisi: 'mulus' },
    { a: 'padanglawas', b: 'rokanhulu', km: 68, tol: 0, jalan: 'Jalur Lintas Sibuhuan–Sosa–Tambusai–Pasir Pengaraian', kondisi: 'mulus' },
    { a: 'padangsidimpuan', b: 'madina', km: 74, tol: 0, jalan: 'Jl. Lintas Tengah Padangsidimpuan–Siabu–Panyabungan', kondisi: 'mulus' },
    { a: 'tapanuliselatan', b: 'madina', km: 52, tol: 0, jalan: 'Jl. Lintas Sayur Matinggi–Siabu–Panyabungan', kondisi: 'mulus' },
    /* === JARINGAN JALAN, TOL & PENYEBERANGAN PROVINSI SUMATERA BARAT (19 Kab/Kota) === */
    { a: 'padang', b: 'padangpariaman', km: 36, tol: 38000, jalan: 'Tol Padang–Sicincin & Jl. Lintas Bandara BIM–Parit Malintang', kondisi: 'tol' },
    { a: 'padangpariaman', b: 'pariaman', km: 22, tol: 0, jalan: 'Jl. Raya Pariaman–Lubuk Alung–Parit Malintang', kondisi: 'mulus' },
    { a: 'padangpariaman', b: 'padangpanjang', km: 42, tol: 0, jalan: 'Jl. Raya Sicincin–Lembah Anai–Padang Panjang', kondisi: 'bukit' },
    { a: 'padangpariaman', b: 'agam', km: 48, tol: 0, jalan: 'Jl. Lintas Pesisir Sungai Limau–Tiku–Lubuk Basung', kondisi: 'mulus' },
    { a: 'padangpanjang', b: 'bukittinggi', km: 19, tol: 0, jalan: 'Jl. Raya Padang Panjang–Koto Baru–Bukittinggi', kondisi: 'bukit' },
    { a: 'padangpanjang', b: 'tanahdatar', km: 32, tol: 0, jalan: 'Jl. Raya Padang Panjang–Batusangkar', kondisi: 'bukit' },
    { a: 'padangpanjang', b: 'kotasolok', km: 48, tol: 0, jalan: 'Jl. Lintas Tepi Danau Singkarak–Kota Solok', kondisi: 'mulus' },
    { a: 'bukittinggi', b: 'agam', km: 62, tol: 0, jalan: 'Jl. Raya Bukittinggi–Kelok 44 Maninjau–Lubuk Basung', kondisi: 'bukit' },
    { a: 'bukittinggi', b: 'tanahdatar', km: 42, tol: 0, jalan: 'Jl. Raya Baso–Tabek Patah–Batusangkar', kondisi: 'bukit' },
    { a: 'bukittinggi', b: 'payakumbuh', km: 34, tol: 0, jalan: 'Jl. Lintas Sumbar Bukittinggi–Baso–Payakumbuh', kondisi: 'mulus' },
    { a: 'bukittinggi', b: 'pasaman', km: 96, tol: 0, jalan: 'Jl. Lintas Tengah Bukittinggi–Palupuh–Bonjol–Lubuk Sikaping', kondisi: 'bukit' },
    { a: 'pasaman', b: 'madina', km: 138, tol: 0, jalan: 'Jl. Lintas Tengah Lubuk Sikaping–Rao–Kotanopan–Panyabungan', kondisi: 'bukit' },
    { a: 'agam', b: 'pasamanbarat', km: 68, tol: 0, jalan: 'Jl. Lintas Barat Lubuk Basung–Kinali–Simpang Ampek', kondisi: 'mulus' },
    { a: 'pasaman', b: 'pasamanbarat', km: 58, tol: 0, jalan: 'Jl. Lintas Lubuk Sikaping–Talamau–Simpang Ampek', kondisi: 'bukit' },
    { a: 'pasamanbarat', b: 'madina', km: 145, tol: 0, jalan: 'Jalur Lintas Barat Simpang Ampek–Air Bangis–Natal/Batahan', kondisi: 'mulus' },
    { a: 'payakumbuh', b: 'limapuluhkota', km: 14, tol: 0, jalan: 'Jl. Raya Payakumbuh–Sarilamak (Harau)', kondisi: 'mulus' },
    { a: 'limapuluhkota', b: 'kampar', km: 112, tol: 24000, jalan: 'Jembatan Kelok 9–Pangkalan–XIII Koto Kampar–Tol Bangkinang', kondisi: 'tol' },
    { a: 'tanahdatar', b: 'sawahlunto', km: 36, tol: 0, jalan: 'Jl. Raya Batusangkar–Ombilin/Talawi–Sawahlunto', kondisi: 'bukit' },
    { a: 'padang', b: 'solok', km: 48, tol: 0, jalan: 'Jl. Lintas Sitinjau Lauik–Arosuka (Kab. Solok)', kondisi: 'bukit' },
    { a: 'solok', b: 'kotasolok', km: 14, tol: 0, jalan: 'Jl. Raya Arosuka–Kota Solok', kondisi: 'mulus' },
    { a: 'kotasolok', b: 'sawahlunto', km: 32, tol: 0, jalan: 'Jl. Lintas Kota Solok–Muaro Kalaban–Sawahlunto', kondisi: 'bukit' },
    { a: 'kotasolok', b: 'sijunjung', km: 58, tol: 0, jalan: 'Jl. Lintas Tengah Kota Solok–Silungkang–Muaro Sijunjung', kondisi: 'mulus' },
    { a: 'sawahlunto', b: 'sijunjung', km: 34, tol: 0, jalan: 'Jl. Raya Muaro Kalaban–Koto VII–Muaro Sijunjung', kondisi: 'mulus' },
    { a: 'sijunjung', b: 'dharmasraya', km: 96, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Sijunjung–Kiliran Jao–Pulau Punjung', kondisi: 'mulus' },
    { a: 'sijunjung', b: 'kuansing', km: 82, tol: 0, jalan: 'Jalur Lintas Kiliran Jao–Lubuk Jambi–Teluk Kuantan', kondisi: 'mulus' },
    { a: 'dharmasraya', b: 'bungo', km: 96, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Pulau Punjung–Jujuhan–Muaro Bungo', kondisi: 'mulus' },
    { a: 'solok', b: 'solokselatan', km: 112, tol: 0, jalan: 'Jl. Lintas Alahan Panjang–Danau Kembar–Muara Labuh–Padang Aro', kondisi: 'bukit' },
    { a: 'solokselatan', b: 'kerinci', km: 78, tol: 0, jalan: 'Jalur Lintas Padang Aro–Kersik Tuo–Kayu Aro–Siulak (Kerinci)', kondisi: 'bukit' },
    { a: 'padang', b: 'pesisirselatan', km: 76, tol: 0, jalan: 'Jl. Lintas Barat Sumatera Bungus–Mandeh–Painan', kondisi: 'bukit' },
    { a: 'pesisirselatan', b: 'bengkulu', km: 365, tol: 0, jalan: 'Jl. Lintas Barat Sumatera Painan–Tapan–Silaut–Mukomuko–Bengkulu', kondisi: 'mulus' },
    { a: 'padang', b: 'mentawai', km: 152, tol: 0, laut: true, jam: 10.0, kapalMobil: 860000, kapalOrang: 115000, jalan: 'Feri ASDP Teluk Bayur (Padang) – Pelabuhan Tuapejat (Kep. Mentawai)' },
    /* === JARINGAN JALAN, TOL & PENYEBERANGAN PROVINSI RIAU (12 Kab/Kota) === */
    { a: 'pekanbaru', b: 'kampar', km: 62, tol: 44000, jalan: 'Tol Pekanbaru–Bangkinang & Jl. Lintas Barat', kondisi: 'tol' },
    { a: 'pekanbaru', b: 'siak', km: 98, tol: 0, jalan: 'Jl. Lintas Pekanbaru–Minas–Perawang–Siak Sri Indrapura', kondisi: 'mulus' },
    { a: 'pekanbaru', b: 'pelalawan', km: 72, tol: 0, jalan: 'Jl. Lintas Timur Sumatera Pekanbaru–Pangkalan Kerinci', kondisi: 'mulus' },
    { a: 'pekanbaru', b: 'kuansing', km: 158, tol: 0, jalan: 'Jl. Lintas Tengah Pekanbaru–Lipat Kain–Teluk Kuantan', kondisi: 'mulus' },
    { a: 'pekanbaru', b: 'bengkalis', km: 122, tol: 65000, jalan: 'Tol Pekanbaru–Dumai (Minas–Kandis–Duri) & Ro-Ro Sungai Pakning', kondisi: 'tol' },
    { a: 'kampar', b: 'rokanhulu', km: 128, tol: 0, jalan: 'Jalur Lintas Bangkinang–Tandun–Ujung Batu–Pasir Pengaraian', kondisi: 'mulus' },
    { a: 'siak', b: 'bengkalis', km: 92, tol: 0, jalan: 'Jl. Lintas Kandis–Duri & Sungai Pakning–Bengkalis', kondisi: 'mulus' },
    { a: 'bengkalis', b: 'dumai', km: 68, tol: 55000, jalan: 'Tol Pekanbaru–Dumai (Gerbang Duri–Bathin Solapan–Dumai)', kondisi: 'tol' },
    { a: 'pekanbaru', b: 'dumai', km: 131, tol: 118500, jalan: 'Tol Pekanbaru–Dumai (Tol Permai)', kondisi: 'tol' },
    { a: 'dumai', b: 'rokanhilir', km: 114, tol: 0, jalan: 'Jl. Lintas Pesisir Dumai–Tanah Putih–Ujung Tanjung–Bagansiapiapi', kondisi: 'mulus' },
    { a: 'bengkalis', b: 'rokanhilir', km: 118, tol: 0, jalan: 'Jl. Lintas Duri–Ujung Tanjung–Bagan Batu', kondisi: 'mulus' },
    { a: 'rokanhulu', b: 'rokanhilir', km: 132, tol: 0, jalan: 'Jalur Lintas Mahato–Simpang Kanan–Bagan Batu', kondisi: 'mulus' },
    { a: 'siak', b: 'meranti', km: 64, tol: 0, laut: true, jam: 2.5, kapalMobil: 380000, kapalOrang: 95000, jalan: 'Feri Penyeberangan Tanjung Buton (Siak) – Selatpanjang (Kep. Meranti)' },
    { a: 'bengkalis', b: 'meranti', km: 72, tol: 0, laut: true, jam: 3.0, kapalMobil: 410000, kapalOrang: 110000, jalan: 'Feri Selat Bengkalis – Selatpanjang (Kep. Meranti)' },
    { a: 'pelalawan', b: 'inhu', km: 128, tol: 0, jalan: 'Jl. Lintas Timur Sumatera Pangkalan Kerinci–Sorek–Ukui–Rengat', kondisi: 'mulus' },
    { a: 'inhu', b: 'kuansing', km: 118, tol: 0, jalan: 'Jalur Lintas Rengat–Pasir Penyu–Peranap–Teluk Kuantan', kondisi: 'mulus' },
    { a: 'inhu', b: 'inhil', km: 96, tol: 0, jalan: 'Jl. Lintas Rengat–Kempas–Tempuling–Tembilahan', kondisi: 'mulus' },
    /* === JARINGAN JALAN & KORIDOR PROVINSI JAMBI (11 Kab/Kota) === */
    { a: 'inhu', b: 'tebo', km: 148, tol: 0, jalan: 'Jl. Lintas Tengah–Timur Seberida–Kemuning–Rimbo Bujang–Muara Tebo', kondisi: 'mulus' },
    { a: 'inhil', b: 'tanjabbarat', km: 118, tol: 0, jalan: 'Jl. Lintas Pesisir Tembilahan–Kuala Enok–Kuala Tungkal', kondisi: 'mulus' },
    { a: 'tanjabbarat', b: 'muarojambi', km: 112, tol: 0, jalan: 'Jl. Lintas Kuala Tungkal–Betara–Sengeti (Muaro Jambi)', kondisi: 'mulus' },
    { a: 'tanjabbarat', b: 'tebo', km: 138, tol: 0, jalan: 'Jalur Lintas Merlung–Suban–Simpang Niam–Muara Tebo', kondisi: 'mulus' },
    { a: 'tanjabtimur', b: 'muarojambi', km: 74, tol: 0, jalan: 'Jl. Lintas Muara Sabak–Zona Timur–Sengeti (Muaro Jambi)', kondisi: 'mulus' },
    { a: 'jambi', b: 'muarojambi', km: 28, tol: 0, jalan: 'Jl. Lintas Timur Kota Jambi–Mendalo/Sengeti–Candi Muaro Jambi', kondisi: 'kota' },
    { a: 'jambi', b: 'batanghari', km: 64, tol: 0, jalan: 'Jl. Lintas Kota Jambi–Sungai Duren–Muara Bulian', kondisi: 'mulus' },
    { a: 'batanghari', b: 'tebo', km: 132, tol: 0, jalan: 'Jl. Lintas Tengah Muara Bulian–Muara Tembesi–Muara Tebo', kondisi: 'mulus' },
    { a: 'batanghari', b: 'sarolangun', km: 118, tol: 0, jalan: 'Jl. Lintas Muara Tembesi–Mandiangin–Pauh–Sarolangun', kondisi: 'mulus' },
    { a: 'tebo', b: 'bungo', km: 52, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Muara Tebo–Muaro Bungo', kondisi: 'mulus' },
    { a: 'bungo', b: 'merangin', km: 72, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Muaro Bungo–Tabir–Bangko', kondisi: 'mulus' },
    { a: 'merangin', b: 'sarolangun', km: 68, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Bangko–Pamenang–Sarolangun', kondisi: 'mulus' },
    { a: 'merangin', b: 'kerinci', km: 138, tol: 0, jalan: 'Jalur Lintas Bangko–Sungai Manau–Muara Emat–Danau Kerinci–Siulak', kondisi: 'bukit' },
    { a: 'kerinci', b: 'sungaipenuh', km: 16, tol: 0, jalan: 'Jl. Raya Siulak–Air Hangat–Kota Sungai Penuh', kondisi: 'kota' },
    { a: 'pesisirselatan', b: 'kerinci', km: 92, tol: 0, jalan: 'Jalur Lintas Tapan–Puncak Sako–Kayu Aro–Siulak (Kerinci)', kondisi: 'bukit' },
    { a: 'sungaipenuh', b: 'bengkulu', km: 295, tol: 0, jalan: 'Jalur Lintas Sungai Penuh–Tapan–Muko-Muko–Kota Bengkulu', kondisi: 'bukit' },
    { a: 'muarojambi', b: 'muba', km: 118, tol: 0, jalan: 'Jl. Lintas Timur Sumatera Sengeti–Tempino–Bayung Lencir–Sungai Lilin', kondisi: 'mulus' },
    { a: 'sarolangun', b: 'muratara', km: 82, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Sarolangun–Singkut–Muara Rupit', kondisi: 'mulus' },
    /* === JARINGAN JALAN, TOL & KORIDOR PROVINSI SUMATERA SELATAN (17 Kab/Kota) === */
    { a: 'palembang', b: 'banyuasin', km: 48, tol: 0, jalan: 'Jl. Lintas Timur Palembang–Betung–Pangkalan Balai', kondisi: 'kota' },
    { a: 'palembang', b: 'oganilir', km: 34, tol: 22000, jalan: 'Tol Palembang–Indralaya (Tol Palindra)', kondisi: 'tol' },
    { a: 'palembang', b: 'oki', km: 62, tol: 50000, jalan: 'Tol Kapalbetung / Jl. Lintas Timur Palembang–Kayuagung', kondisi: 'tol' },
    { a: 'banyuasin', b: 'muba', km: 84, tol: 0, jalan: 'Jl. Lintas Tengah Betung–Sungai Lilin–Sekayu', kondisi: 'mulus' },
    { a: 'muba', b: 'pali', km: 88, tol: 0, jalan: 'Jalur Lintas Sekayu–Jirak–Pendopo Talang Ubi (PALI)', kondisi: 'mulus' },
    { a: 'muba', b: 'musirawas', km: 118, tol: 0, jalan: 'Jl. Lintas Tengah Sekayu–Sanga Desa–Muara Kelingi–Muara Beliti', kondisi: 'mulus' },
    { a: 'muba', b: 'muratara', km: 132, tol: 0, jalan: 'Jalur Lintas Bayung Lencir–Rawas Ilir–Muara Rupit', kondisi: 'mulus' },
    { a: 'muratara', b: 'musirawas', km: 64, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Muara Rupit–Muara Beliti', kondisi: 'mulus' },
    { a: 'musirawas', b: 'lubuklinggau', km: 22, tol: 0, jalan: 'Jl. Lintas Tengah Muara Beliti–Kota Lubuklinggau', kondisi: 'kota' },
    { a: 'musirawas', b: 'pali', km: 108, tol: 0, jalan: 'Jalur Lintas Muara Lakitan–BTS Ulu–Talang Ubi (PALI)', kondisi: 'mulus' },
    { a: 'lubuklinggau', b: 'empatlawang', km: 68, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Lubuklinggau–Tebing Tinggi', kondisi: 'mulus' },
    { a: 'lubuklinggau', b: 'bengkulu', km: 118, tol: 0, jalan: 'Jl. Lintas Lubuklinggau–Curup–Kepahiang–Kota Bengkulu', kondisi: 'bukit' },
    { a: 'empatlawang', b: 'lahat', km: 68, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Tebing Tinggi–Kikim–Lahat', kondisi: 'mulus' },
    { a: 'empatlawang', b: 'pagaralam', km: 62, tol: 0, jalan: 'Jalur Lintas Pendopo–Muara Pinang–Kota Pagar Alam', kondisi: 'bukit' },
    { a: 'empatlawang', b: 'bengkulu', km: 108, tol: 0, jalan: 'Jalur Lintas Ulu Musi–Kepahiang–Kota Bengkulu', kondisi: 'bukit' },
    { a: 'pagaralam', b: 'lahat', km: 64, tol: 0, jalan: 'Jl. Lintas Lahat–Pajar Bulan–Kota Pagar Alam', kondisi: 'bukit' },
    { a: 'pagaralam', b: 'bengkulu', km: 135, tol: 0, jalan: 'Jalur Lintas Pagar Alam–Tanjung Sakti–Manna–Bengkulu', kondisi: 'bukit' },
    { a: 'lahat', b: 'muaraenim', km: 44, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Lahat–Merapi–Muara Enim', kondisi: 'mulus' },
    { a: 'lahat', b: 'okuselatan', km: 118, tol: 0, jalan: 'Jalur Lintas Bukit Barisan Pulau Panggung–Semende–Kisam–Muaradua', kondisi: 'bukit' },
    { a: 'muaraenim', b: 'pali', km: 56, tol: 0, jalan: 'Jalur Lintas Gunung Megang–Talang Ubi (PALI)', kondisi: 'mulus' },
    { a: 'muaraenim', b: 'prabumulih', km: 64, tol: 0, jalan: 'Jl. Lintas Muara Enim–Gunung Megang–Kota Prabumulih', kondisi: 'mulus' },
    { a: 'muaraenim', b: 'oku', km: 82, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Tanjung Enim–Semidang Aji–Baturaja', kondisi: 'mulus' },
    { a: 'prabumulih', b: 'oganilir', km: 65, tol: 55000, jalan: 'Tol Indralaya–Prabumulih (Tol Indraprabu)', kondisi: 'tol' },
    { a: 'prabumulih', b: 'oku', km: 98, tol: 0, jalan: 'Jl. Lintas Tengah Prabumulih–Lubuk Batang–Baturaja', kondisi: 'mulus' },
    { a: 'oganilir', b: 'oki', km: 28, tol: 0, jalan: 'Jl. Lintas Indralaya–Tanjung Raja–Kayuagung', kondisi: 'mulus' },
    { a: 'oganilir', b: 'oku', km: 138, tol: 0, jalan: 'Jl. Lintas Indralaya–Muara Kuang–Peninjauan–Baturaja', kondisi: 'mulus' },
    { a: 'oki', b: 'okutimur', km: 96, tol: 0, jalan: 'Jl. Lintas Timur Kayuagung–Lempuing–Belitang–Martapura', kondisi: 'mulus' },
    { a: 'oku', b: 'okutimur', km: 38, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Baturaja–Martapura', kondisi: 'mulus' },
    { a: 'oku', b: 'okuselatan', km: 66, tol: 0, jalan: 'Jl. Lintas Baturaja–Simpang–Muaradua', kondisi: 'bukit' },
    { a: 'okutimur', b: 'okuselatan', km: 48, tol: 0, jalan: 'Jl. Lintas Martapura–Simpang–Muaradua', kondisi: 'mulus' },
    { a: 'oki', b: 'lampung', km: 278, tol: 280000, jalan: 'Tol Kayuagung–Pematang Panggang–Terbanggi Besar–Bandar Lampung', kondisi: 'tol' },
    { a: 'okutimur', b: 'lampung', km: 225, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Martapura–Way Kanan–Kotabumi–Bandar Lampung', kondisi: 'mulus' },
    { a: 'okuselatan', b: 'lampung', km: 198, tol: 0, jalan: 'Jalur Lintas Muaradua–Danau Ranau–Liwa–Bandar Lampung', kondisi: 'bukit' },
    /* === JARINGAN JALAN & PENYEBERANGAN KEPULAUAN BANGKA BELITUNG (7 Kab/Kota) === */
    { a: 'banyuasin', b: 'bangkabarat', km: 56, tol: 0, laut: true, jam: 3.5, kapalMobil: 460000, kapalOrang: 55000, jalan: 'Feri ASDP Selat Bangka: Tanjung Api-Api (Sumsel) – Tanjung Kalian (Mentok)' },
    { a: 'bangkabarat', b: 'bangka', km: 122, tol: 0, jalan: 'Jl. Lintas Utara Pulau Bangka Mentok–Kelapa–Belinyu–Sungailiat', kondisi: 'mulus' },
    { a: 'bangkabarat', b: 'pangkalpinang', km: 136, tol: 0, jalan: 'Jl. Raya Mentok–Petaling–Mendo Barat–Pangkalpinang', kondisi: 'mulus' },
    { a: 'bangka', b: 'pangkalpinang', km: 34, tol: 0, jalan: 'Jl. Raya Sungailiat–Merawang–Pangkalpinang', kondisi: 'kota' },
    { a: 'pangkalpinang', b: 'bangkatengah', km: 56, tol: 0, jalan: 'Jl. Raya Pangkalpinang–Pangkalan Baru–Namang–Koba', kondisi: 'mulus' },
    { a: 'bangkatengah', b: 'bangkaselatan', km: 68, tol: 0, jalan: 'Jl. Raya Koba–Airgegas–Toboali', kondisi: 'mulus' },
    { a: 'pangkalpinang', b: 'belitung', km: 215, tol: 0, laut: true, jam: 4.5, kapalMobil: 680000, kapalOrang: 210000, jalan: 'Kapal Cepat / Roro Selat Gaspar: Pelabuhan Pangkal Balam – Tanjung Pandan' },
    { a: 'bangkaselatan', b: 'belitung', km: 148, tol: 0, laut: true, jam: 6.0, kapalMobil: 580000, kapalOrang: 95000, jalan: 'Feri ASDP Pelabuhan Sadai (Bangka Selatan) – Tanjung Ru (Belitung)' },
    { a: 'belitung', b: 'belitungtimur', km: 88, tol: 0, jalan: 'Jl. Lintas Pulau Belitung Tanjung Pandan–Badau–Kelapa Kampit–Manggar', kondisi: 'mulus' },
    /* === JARINGAN JALAN PROVINSI BENGKULU (10 Kab/Kota · Jalinbar & Lintas Bukit Barisan) === */
    { a: 'pesisirselatan', b: 'mukomuko', km: 148, tol: 0, jalan: 'Jl. Lintas Barat Sumatera Painan–Tapan–Silaut–Kota Mukomuko', kondisi: 'mulus' },
    { a: 'mukomuko', b: 'bengkuluutara', km: 182, tol: 0, jalan: 'Jl. Lintas Barat Sumatera Mukomuko–Ipuh–Ketahun–Arga Makmur', kondisi: 'mulus' },
    { a: 'bengkuluutara', b: 'bengkulu', km: 68, tol: 0, jalan: 'Jl. Lintas Barat Arga Makmur–Lais–Pondok Kelapa–Kota Bengkulu', kondisi: 'mulus' },
    { a: 'bengkuluutara', b: 'lebong', km: 78, tol: 0, jalan: 'Jalur Lintas Giri Mulya–Muara Aman (Kab. Lebong)', kondisi: 'bukit' },
    { a: 'lebong', b: 'rejanglebong', km: 64, tol: 0, jalan: 'Jl. Lintas Muara Aman–Danau Tes–Curup (Rejang Lebong)', kondisi: 'bukit' },
    { a: 'bengkulu', b: 'bengkulutengah', km: 22, tol: 22000, jalan: 'Tol Bengkulu–Taba Penanjung / Jl. Raya Karang Tinggi', kondisi: 'tol' },
    { a: 'bengkulutengah', b: 'kepahiang', km: 44, tol: 0, jalan: 'Jl. Lintas Liku Sembilan Taba Penanjung–Kepahiang', kondisi: 'bukit' },
    { a: 'kepahiang', b: 'rejanglebong', km: 26, tol: 0, jalan: 'Jl. Lintas Kepahiang–Curup (Rejang Lebong)', kondisi: 'mulus' },
    { a: 'kepahiang', b: 'empatlawang', km: 52, tol: 0, jalan: 'Jl. Lintas Kepahiang–Ulu Musi–Tebing Tinggi (Empat Lawang)', kondisi: 'bukit' },
    { a: 'rejanglebong', b: 'lubuklinggau', km: 56, tol: 0, jalan: 'Jl. Lintas Curup–Binduriang–Padang Ulak Tanding–Kota Lubuklinggau', kondisi: 'bukit' },
    { a: 'bengkulu', b: 'seluma', km: 64, tol: 0, jalan: 'Jl. Lintas Barat Sumatera Kota Bengkulu–Sukaraja–Tais (Seluma)', kondisi: 'mulus' },
    { a: 'seluma', b: 'bengkuluselatan', km: 72, tol: 0, jalan: 'Jl. Lintas Barat Sumatera Tais–Pino–Manna (Bengkulu Selatan)', kondisi: 'mulus' },
    { a: 'bengkuluselatan', b: 'pagaralam', km: 82, tol: 0, jalan: 'Jalur Lintas Pegunungan Manna–Tanjung Sakti–Kota Pagar Alam', kondisi: 'bukit' },
    { a: 'bengkuluselatan', b: 'kaur', km: 66, tol: 0, jalan: 'Jl. Lintas Barat Sumatera Manna–Tanjung Kemuning–Bintuhan (Kaur)', kondisi: 'mulus' },
    { a: 'kaur', b: 'lampung', km: 295, tol: 0, jalan: 'Jl. Lintas Barat Sumatera Bintuhan–Nasal–Krui–Kota Agung–Bandar Lampung', kondisi: 'bukit' },
    /* === JARINGAN JALAN & TOL TRANS-SUMATERA PROVINSI LAMPUNG (15 Kab/Kota + Bakauheni ↔ Merak Jawa) === */
    { a: 'kaur', b: 'pesisirbarat', km: 92, tol: 0, jalan: 'Jl. Lintas Barat Sumatera Bintuhan–Nasal–Lemong–Krui (Pesisir Barat)', kondisi: 'bukit' },
    { a: 'pesisirbarat', b: 'lampungbarat', km: 34, tol: 0, jalan: 'Jl. Lintas Krui–Liwa (Taman Nasional Bukit Barisan Selatan)', kondisi: 'bukit' },
    { a: 'okuselatan', b: 'lampungbarat', km: 72, tol: 0, jalan: 'Jalur Lintas Danau Ranau Muaradua–Sukau–Liwa (Lampung Barat)', kondisi: 'bukit' },
    { a: 'pesisirbarat', b: 'tanggamus', km: 112, tol: 0, jalan: 'Jl. Lintas Barat Sumatera Krui–Bengkunat–Kota Agung (Tanggamus)', kondisi: 'bukit' },
    { a: 'lampungbarat', b: 'lampungutara', km: 88, tol: 0, jalan: 'Jl. Lintas Liwa–Sumber Jaya–Bukit Kemuning–Kotabumi', kondisi: 'bukit' },
    { a: 'tanggamus', b: 'pringsewu', km: 56, tol: 0, jalan: 'Jl. Lintas Barat Kota Agung–Gisting–Talang Padang–Pringsewu', kondisi: 'mulus' },
    { a: 'pringsewu', b: 'pesawaran', km: 24, tol: 0, jalan: 'Jl. Lintas Barat Pringsewu–Gedong Tataan (Pesawaran)', kondisi: 'mulus' },
    { a: 'pesawaran', b: 'lampung', km: 22, tol: 0, jalan: 'Jl. Ahmad Yani Gedong Tataan–Kemiling–Bandar Lampung', kondisi: 'kota' },
    { a: 'lampung', b: 'lampungselatan', km: 58, tol: 48000, jalan: 'Tol Bakauheni–Terbanggi Besar (Bandar Lampung–Kalianda)', kondisi: 'tol' },
    { a: 'lampungselatan', b: 'bakauheni', km: 34, tol: 32000, jalan: 'Tol Bakauheni–Terbanggi Besar (Kalianda–Pelabuhan Bakauheni)', kondisi: 'tol' },
    { a: 'lampung', b: 'metro', km: 52, tol: 36000, jalan: 'Tol Trans-Sumatera / Jl. Raya Natar–Tegineneng–Kota Metro', kondisi: 'tol' },
    { a: 'metro', b: 'lampungtimur', km: 32, tol: 0, jalan: 'Jl. Lintas Timur Kota Metro–Pekalongan–Sukadana (Way Kambas)', kondisi: 'mulus' },
    { a: 'lampungtimur', b: 'lampungselatan', km: 96, tol: 0, jalan: 'Jl. Lintas Pantai Timur Sukadana–Labuhan Maringgai–Ketapang–Kalianda', kondisi: 'mulus' },
    { a: 'metro', b: 'lampungtengah', km: 26, tol: 0, jalan: 'Jl. Raya Metro–Gunung Sugih–Terbanggi Besar', kondisi: 'mulus' },
    { a: 'lampung', b: 'lampungtengah', km: 64, tol: 54000, jalan: 'Tol Bakauheni–Terbanggi Besar (Bandar Lampung–Gunung Sugih)', kondisi: 'tol' },
    { a: 'lampungtengah', b: 'lampungutara', km: 48, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Terbanggi Besar–Kotabumi', kondisi: 'mulus' },
    { a: 'lampungutara', b: 'waykanan', km: 82, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Kotabumi–Bukit Kemuning–Blambangan Umpu', kondisi: 'mulus' },
    { a: 'okutimur', b: 'waykanan', km: 56, tol: 0, jalan: 'Jl. Lintas Tengah Sumatera Martapura–Way Tuba–Blambangan Umpu', kondisi: 'mulus' },
    { a: 'lampungtengah', b: 'tulangbawangbarat', km: 58, tol: 48000, jalan: 'Tol Terbanggi Besar–Pematang Panggang (Gunung Sugih–Panaragan)', kondisi: 'tol' },
    { a: 'tulangbawangbarat', b: 'tulangbawang', km: 34, tol: 24000, jalan: 'Tol Terpeka / Jl. Raya Panaragan–Menggala', kondisi: 'tol' },
    { a: 'tulangbawang', b: 'mesuji', km: 64, tol: 52000, jalan: 'Tol Terbanggi Besar–Pematang Panggang (Menggala–Simpang Pematang Mesuji)', kondisi: 'tol' },
    { a: 'mesuji', b: 'oki', km: 98, tol: 85000, jalan: 'Tol Pematang Panggang–Kayuagung (Mesuji Lampung–OKI Sumsel)', kondisi: 'tol' },
    { a: 'lampung', b: 'bakauheni', km: 90, tol: 90000 },
    { a: 'bakauheni', b: 'merak', km: 30, tol: 0, laut: true, jam: 2.0, kapalMobil: 481800, kapalOrang: 22700 },
    { a: 'merak', b: 'cilegon', km: 14, tol: 12000, jalan: 'Tol Tangerang–Merak (Merak–Cilegon)', kondisi: 'tol' },
    { a: 'cilegon', b: 'serang', km: 22, tol: 15000, jalan: 'Tol Tangerang–Merak (Cilegon–Serang)', kondisi: 'tol' },
    { a: 'serang', b: 'kabserang', km: 11, tol: 0, jalan: 'Jl. Raya Jakarta–Serang (Ciruas)', kondisi: 'kota' },
    { a: 'serang', b: 'pandeglang', km: 24, tol: 0, jalan: 'Jl. Raya Serang–Pandeglang', kondisi: 'mulus' },
    { a: 'serang', b: 'lebak', km: 35, tol: 22000, jalan: 'Tol Serang–Panimbang / Jl. Rangkasbitung', kondisi: 'tol' },
    { a: 'pandeglang', b: 'lebak', km: 22, tol: 0, jalan: 'Jl. Raya Pandeglang–Rangkasbitung', kondisi: 'mulus' },
    { a: 'kabserang', b: 'kabtangerang', km: 28, tol: 20000, jalan: 'Tol Tangerang–Merak (Cikande–Balaraja)', kondisi: 'tol' },
    { a: 'kabtangerang', b: 'tangerang', km: 22, tol: 16000, jalan: 'Tol Jakarta–Tangerang (Balaraja–Bitung–Tangerang)', kondisi: 'tol' },
    { a: 'tangerang', b: 'tangsel', km: 18, tol: 15000, jalan: 'Tol Serpong–Kunciran', kondisi: 'tol' },
    { a: 'tangerang', b: 'jakbar', km: 19, tol: 18000, jalan: 'Tol Jakarta–Tangerang (Karang Tengah–Tomang)', kondisi: 'tol' },
    { a: 'tangsel', b: 'jaksel', km: 16, tol: 16000, jalan: 'Tol Pondok Aren–Ulujami', kondisi: 'tol' },
    { a: 'merak', b: 'jakarta', km: 105, tol: 70000 },
    { a: 'jakarta', b: 'jakut', km: 14, tol: 18000, jalan: 'Tol Dalam Kota (Gambir–Tanjung Priok)', kondisi: 'tol' },
    { a: 'jakarta', b: 'jakbar', km: 13, tol: 16000, jalan: 'Tol Dalam Kota / Tomang–Kembangan', kondisi: 'tol' },
    { a: 'jakarta', b: 'jaksel', km: 12, tol: 15000, jalan: 'Jl. Sudirman–Kebayoran Baru', kondisi: 'kota' },
    { a: 'jakarta', b: 'jaktim', km: 14, tol: 18000, jalan: 'Tol Dalam Kota (Senen–Pulo Gadung)', kondisi: 'tol' },
    { a: 'jakut', b: 'jaktim', km: 15, tol: 18000, jalan: 'Tol Wiyoto Wiyono / JORR', kondisi: 'tol' },
    { a: 'jakut', b: 'jakbar', km: 16, tol: 20000, jalan: 'Tol Sedyatmo / JORR Barat', kondisi: 'tol' },
    { a: 'jakbar', b: 'jaksel', km: 15, tol: 20000, jalan: 'Tol JORR W2 (Kebon Jeruk–Pondok Indah)', kondisi: 'tol' },
    { a: 'jaksel', b: 'jaktim', km: 14, tol: 18000, jalan: 'Tol TB Simatupang (JORR)', kondisi: 'tol' },
    { a: 'jakut', b: 'kepseribu', km: 42, tol: 0, laut: true, jam: 1.5, kapalMobil: 0, kapalOrang: 85000, jalan: 'Kapal Penyeberangan Marina Ancol / Muara Angke', kondisi: 'mulus' },
    { a: 'jaktim', b: 'bekasi', km: 22, tol: 18000, jalan: 'Tol Jakarta–Cikampek (Cawang–Bekasi)', kondisi: 'tol' },
    { a: 'bekasi', b: 'kabbekasi', km: 24, tol: 16000, jalan: 'Tol Jakarta–Cikampek (Bekasi–Cikarang)', kondisi: 'tol' },
    { a: 'kabbekasi', b: 'karawang', km: 34, tol: 22000, jalan: 'Tol Jakarta–Cikampek (Cikarang–Karawang)', kondisi: 'tol' },
    { a: 'karawang', b: 'purwakarta', km: 38, tol: 24000, jalan: 'Tol Cipularang (Dawuan–Sadang–Jatiluhur)', kondisi: 'tol' },
    { a: 'purwakarta', b: 'bandungbarat', km: 48, tol: 42000, jalan: 'Tol Cipularang (Jatiluhur–Padalarang)', kondisi: 'tol' },
    { a: 'bandungbarat', b: 'cimahi', km: 14, tol: 10000, jalan: 'Tol Padaleunyi (Padalarang–Baros)', kondisi: 'tol' },
    { a: 'cimahi', b: 'bandung', km: 12, tol: 8000, jalan: 'Tol Pasteur / Jl. Djunjunan', kondisi: 'tol' },
    { a: 'bandung', b: 'kabbandung', km: 18, tol: 12000, jalan: 'Tol Soroja (Pasirkoja–Soreang)', kondisi: 'tol' },
    { a: 'jaksel', b: 'depok', km: 18, tol: 15000, jalan: 'Tol Desari / Jl. Margonda Raya', kondisi: 'tol' },
    { a: 'depok', b: 'kabbogor', km: 22, tol: 14000, jalan: 'Tol Jagorawi (Cimanggis–Cibinong)', kondisi: 'tol' },
    { a: 'kabbogor', b: 'bogor', km: 16, tol: 11000, jalan: 'Tol Jagorawi (Sentul–Bogor)', kondisi: 'tol' },
    { a: 'bogor', b: 'kabsukabumi', km: 52, tol: 35000, jalan: 'Tol Bocimi & Jl. Raya Pelabuhan Ratu', kondisi: 'bukit' },
    { a: 'kabsukabumi', b: 'sukabumi', km: 48, tol: 0, jalan: 'Jl. Raya Cikembar–Cibadak–Sukabumi', kondisi: 'mulus' },
    { a: 'bogor', b: 'sukabumi', km: 62, tol: 36000, jalan: 'Tol Bocimi (Ciawi–Cibadak–Sukabumi)', kondisi: 'tol' },
    { a: 'sukabumi', b: 'cianjur', km: 36, tol: 0, jalan: 'Jl. Raya Sukabumi–Cianjur', kondisi: 'mulus' },
    { a: 'bogor', b: 'cianjur', km: 58, tol: 0, jalan: 'Jalur Puncak (Cisarua–Cipanas–Cianjur)', kondisi: 'bukit' },
    { a: 'cianjur', b: 'bandungbarat', km: 46, tol: 0, jalan: 'Jl. Raya Rajamandala–Padalarang', kondisi: 'bukit' },
    { a: 'bandung', b: 'sumedang', km: 44, tol: 41000, jalan: 'Tol Cisumdawu (Cileunyi–Sumedang)', kondisi: 'tol' },
    { a: 'sumedang', b: 'majalengka', km: 48, tol: 44000, jalan: 'Tol Cisumdawu (Sumedang–Kertajati)', kondisi: 'tol' },
    { a: 'majalengka', b: 'kabcirebon', km: 42, tol: 32000, jalan: 'Tol Cipali (Kertajati–Palimanan)', kondisi: 'tol' },
    { a: 'kabcirebon', b: 'cirebon', km: 16, tol: 12000, jalan: 'Tol Palikanci (Palimanan–Cirebon)', kondisi: 'tol' },
    { a: 'karawang', b: 'subang', km: 52, tol: 46000, jalan: 'Tol Cipali (Cikampek–Subang)', kondisi: 'tol' },
    { a: 'subang', b: 'indramayu', km: 68, tol: 52000, jalan: 'Tol Cipali / Pantura Pamanukan–Indramayu', kondisi: 'tol' },
    { a: 'indramayu', b: 'cirebon', km: 54, tol: 0, jalan: 'Jalur Pantura Indramayu–Cirebon', kondisi: 'mulus' },
    { a: 'kabbandung', b: 'garut', km: 54, tol: 0, jalan: 'Jl. Raya Nagreg–Leles–Garut', kondisi: 'bukit' },
    { a: 'garut', b: 'kabtasikmalaya', km: 48, tol: 0, jalan: 'Jl. Raya Cilawu–Singaparna', kondisi: 'bukit' },
    { a: 'kabtasikmalaya', b: 'tasikmalaya', km: 16, tol: 0, jalan: 'Jl. Raya Singaparna–Tasikmalaya', kondisi: 'mulus' },
    { a: 'tasikmalaya', b: 'ciamis', km: 20, tol: 0, jalan: 'Jl. Raya Tasikmalaya–Ciamis', kondisi: 'mulus' },
    { a: 'ciamis', b: 'banjar', km: 28, tol: 0, jalan: 'Jl. Raya Ciamis–Banjar', kondisi: 'mulus' },
    { a: 'ciamis', b: 'pangandaran', km: 82, tol: 0, jalan: 'Jl. Raya Banjar–Banjarsari–Pangandaran', kondisi: 'mulus' },
    { a: 'kabcirebon', b: 'kuningan', km: 35, tol: 0, jalan: 'Jl. Raya Beber–Cilimus–Kuningan', kondisi: 'bukit' },
    { a: 'jakarta', b: 'bandung', km: 150, tol: 55000 },
    { a: 'jakarta', b: 'cirebon', km: 230, tol: 150000 },
    { a: 'bandung', b: 'cirebon', km: 130, tol: 70000 },
    { a: 'cirebon', b: 'brebes', km: 62, tol: 48000, jalan: 'Tol Kanci–Pejagan–Brebes', kondisi: 'tol' },
    { a: 'brebes', b: 'tegal', km: 14, tol: 12000, jalan: 'Tol Pejagan–Pemalang / Pantura Brebes', kondisi: 'tol' },
    { a: 'tegal', b: 'pemalang', km: 32, tol: 24000, jalan: 'Tol Pemalang–Tegal', kondisi: 'tol' },
    { a: 'pemalang', b: 'pekalongan', km: 36, tol: 28000, jalan: 'Tol Pemalang–Batang', kondisi: 'tol' },
    { a: 'pekalongan', b: 'batang', km: 12, tol: 10000, jalan: 'Tol Batang–Pekalongan', kondisi: 'tol' },
    { a: 'batang', b: 'kendal', km: 48, tol: 45000, jalan: 'Tol Batang–Semarang (Weleri–Kendal)', kondisi: 'tol' },
    { a: 'kendal', b: 'semarang', km: 28, tol: 26000, jalan: 'Tol Semarang–Batang (Kaliwungu–Krapyak)', kondisi: 'tol' },
    { a: 'semarang', b: 'demak', km: 26, tol: 22000, jalan: 'Tol Semarang–Demak', kondisi: 'tol' },
    { a: 'demak', b: 'kudus', km: 28, tol: 0, jalan: 'Jalur Pantura Demak–Kudus', kondisi: 'mulus' },
    { a: 'kudus', b: 'pati', km: 24, tol: 0, jalan: 'Jalur Pantura Kudus–Pati', kondisi: 'mulus' },
    { a: 'pati', b: 'rembang', km: 36, tol: 0, jalan: 'Jalur Pantura Pati–Rembang', kondisi: 'mulus' },
    { a: 'demak', b: 'jepara', km: 44, tol: 0, jalan: 'Jl. Raya Demak–Welahan–Jepara', kondisi: 'mulus' },
    { a: 'semarang', b: 'kabsemarang', km: 22, tol: 18000, jalan: 'Tol Semarang–Solo (Banyumanik–Ungaran)', kondisi: 'tol' },
    { a: 'kabsemarang', b: 'salatiga', km: 28, tol: 26000, jalan: 'Tol Semarang–Solo (Ungaran–Salatiga)', kondisi: 'tol' },
    { a: 'salatiga', b: 'boyolali', km: 26, tol: 24000, jalan: 'Tol Semarang–Solo (Salatiga–Boyolali)', kondisi: 'tol' },
    { a: 'boyolali', b: 'solo', km: 28, tol: 24000, jalan: 'Tol Semarang–Solo (Boyolali–Kartasura)', kondisi: 'tol' },
    { a: 'solo', b: 'sragen', km: 32, tol: 28000, jalan: 'Tol Solo–Ngawi (Karanganyar–Sragen)', kondisi: 'tol' },
    { a: 'solo', b: 'karanganyar', km: 18, tol: 0, jalan: 'Jl. Raya Solo–Karanganyar', kondisi: 'mulus' },
    { a: 'solo', b: 'sukoharjo', km: 14, tol: 0, jalan: 'Jl. Raya Solo–Sukoharjo', kondisi: 'mulus' },
    { a: 'sukoharjo', b: 'wonogiri', km: 22, tol: 0, jalan: 'Jl. Raya Sukoharjo–Wonogiri', kondisi: 'mulus' },
    { a: 'solo', b: 'klaten', km: 32, tol: 28000, jalan: 'Tol Solo–Yogyakarta (Kartasura–Klaten)', kondisi: 'tol' },
    { a: 'klaten', b: 'sleman', km: 22, tol: 18000, jalan: 'Jl. Raya Jogja–Solo (Prambanan–Sleman)', kondisi: 'mulus' },
    { a: 'sleman', b: 'yogyakarta', km: 12, tol: 0, jalan: 'Jl. Kaliurang / Ringroad Utara Yogyakarta', kondisi: 'kota' },
    { a: 'yogyakarta', b: 'bantul', km: 14, tol: 0, jalan: 'Jl. Bantul–Yogyakarta', kondisi: 'kota' },
    { a: 'yogyakarta', b: 'kulonprogo', km: 28, tol: 0, jalan: 'Jl. Wates–Yogyakarta', kondisi: 'mulus' },
    { a: 'yogyakarta', b: 'gunungkidul', km: 38, tol: 0, jalan: 'Jl. Wonosari–Patuk–Yogyakarta', kondisi: 'bukit' },
    { a: 'gunungkidul', b: 'wonogiri', km: 56, tol: 0, jalan: 'Jalur Lintas Selatan Wonosari–Pracimantoro', kondisi: 'bukit' },
    { a: 'kabsemarang', b: 'temanggung', km: 38, tol: 0, jalan: 'Jl. Raya Bawen–Ambarawa–Temanggung', kondisi: 'bukit' },
    { a: 'temanggung', b: 'wonosobo', km: 36, tol: 0, jalan: 'Jl. Raya Parakan–Kledung–Wonosobo', kondisi: 'bukit' },
    { a: 'temanggung', b: 'magelang', km: 26, tol: 0, jalan: 'Jl. Raya Secang–Magelang', kondisi: 'mulus' },
    { a: 'magelang', b: 'kabmagelang', km: 14, tol: 0, jalan: 'Jl. Raya Magelang–Mungkid', kondisi: 'mulus' },
    { a: 'kabmagelang', b: 'sleman', km: 28, tol: 0, jalan: 'Jl. Magelang–Tempel–Sleman', kondisi: 'mulus' },
    { a: 'kabmagelang', b: 'purworejo', km: 38, tol: 0, jalan: 'Jl. Raya Salaman–Purworejo', kondisi: 'bukit' },
    { a: 'kulonprogo', b: 'purworejo', km: 28, tol: 0, jalan: 'Jalur Daendels / Jl. Purworejo–Wates', kondisi: 'mulus' },
    { a: 'purworejo', b: 'kebumen', km: 42, tol: 0, jalan: 'Jl. Raya Kutoarjo–Kebumen', kondisi: 'mulus' },
    { a: 'kebumen', b: 'banyumas', km: 68, tol: 0, jalan: 'Jl. Raya Gombong–Sumpiuh–Purwokerto', kondisi: 'mulus' },
    { a: 'banyumas', b: 'cilacap', km: 48, tol: 0, jalan: 'Jl. Raya Wangon–Jeruklegi–Cilacap', kondisi: 'mulus' },
    { a: 'banjar', b: 'cilacap', km: 72, tol: 0, jalan: 'Jl. Raya Majenang–Karangpucung–Cilacap', kondisi: 'mulus' },
    { a: 'banyumas', b: 'purbalingga', km: 18, tol: 0, jalan: 'Jl. Raya Sokaraja–Purbalingga', kondisi: 'mulus' },
    { a: 'purbalingga', b: 'banjarnegara', km: 38, tol: 0, jalan: 'Jl. Raya Klampok–Banjarnegara', kondisi: 'mulus' },
    { a: 'banjarnegara', b: 'wonosobo', km: 32, tol: 0, jalan: 'Jl. Raya Selomerto–Wonosobo', kondisi: 'bukit' },
    { a: 'tegal', b: 'kabtegal', km: 14, tol: 0, jalan: 'Jl. Raya Tegal–Slawi', kondisi: 'mulus' },
    { a: 'kabtegal', b: 'banyumas', km: 78, tol: 0, jalan: 'Jalur Bumiayu–Ajibarang–Purwokerto', kondisi: 'bukit' },
    { a: 'pekalongan', b: 'kabpekalongan', km: 18, tol: 0, jalan: 'Jl. Raya Kedungwuni–Kajen', kondisi: 'mulus' },
    { a: 'semarang', b: 'grobogan', km: 56, tol: 0, jalan: 'Jl. Raya Semarang–Gubug–Purwodadi', kondisi: 'mulus' },
    { a: 'grobogan', b: 'blora', km: 62, tol: 0, jalan: 'Jl. Raya Wirosari–Kunduran–Blora', kondisi: 'mulus' },
    { a: 'cirebon', b: 'semarang', km: 225, tol: 323500 },
    { a: 'semarang', b: 'yogyakarta', km: 120, tol: 70000 },
    { a: 'sragen', b: 'ngawi', km: 42, tol: 44000, jalan: 'Tol Solo–Ngawi', kondisi: 'tol' },
    { a: 'ngawi', b: 'kabmadiun', km: 34, tol: 36000, jalan: 'Tol Ngawi–Kertosono (Ngawi–Caruban)', kondisi: 'tol' },
    { a: 'kabmadiun', b: 'madiun', km: 16, tol: 14000, jalan: 'Tol Madiun / Jl. Raya Caruban–Madiun', kondisi: 'tol' },
    { a: 'madiun', b: 'magetan', km: 22, tol: 0, jalan: 'Jl. Raya Madiun–Maospati–Magetan', kondisi: 'mulus' },
    { a: 'madiun', b: 'ponorogo', km: 28, tol: 0, jalan: 'Jl. Raya Madiun–Ponorogo', kondisi: 'mulus' },
    { a: 'ponorogo', b: 'pacitan', km: 72, tol: 0, jalan: 'Jl. Raya Slahung–Pacitan', kondisi: 'bukit' },
    { a: 'ponorogo', b: 'trenggalek', km: 48, tol: 0, jalan: 'Jl. Raya Sawoo–Trenggalek', kondisi: 'bukit' },
    { a: 'trenggalek', b: 'tulungagung', km: 32, tol: 0, jalan: 'Jl. Raya Durenan–Tulungagung', kondisi: 'mulus' },
    { a: 'tulungagung', b: 'kediri', km: 30, tol: 0, jalan: 'Jl. Raya Ngadiluwih–Kediri', kondisi: 'mulus' },
    { a: 'tulungagung', b: 'blitar', km: 32, tol: 0, jalan: 'Jl. Raya Ngunut–Blitar', kondisi: 'mulus' },
    { a: 'blitar', b: 'kabblitar', km: 10, tol: 0, jalan: 'Jl. Raya Blitar–Kanigoro', kondisi: 'kota' },
    { a: 'kabblitar', b: 'kabmalang', km: 52, tol: 0, jalan: 'Jl. Raya Wlingi–Sumberpucung–Kepanjen', kondisi: 'mulus' },
    { a: 'kabmalang', b: 'malang', km: 20, tol: 15000, jalan: 'Tol Pandaan–Malang / Jl. Raya Kepanjen', kondisi: 'tol' },
    { a: 'malang', b: 'batu', km: 18, tol: 0, jalan: 'Jl. Raya Malang–Batu', kondisi: 'bukit' },
    { a: 'kabmadiun', b: 'nganjuk', km: 38, tol: 38000, jalan: 'Tol Ngawi–Kertosono (Caruban–Nganjuk)', kondisi: 'tol' },
    { a: 'nganjuk', b: 'kediri', km: 32, tol: 0, jalan: 'Jl. Raya Sukomoro–Kediri', kondisi: 'mulus' },
    { a: 'nganjuk', b: 'jombang', km: 36, tol: 36000, jalan: 'Tol Kertosono–Mojokerto', kondisi: 'tol' },
    { a: 'jombang', b: 'mojokerto', km: 28, tol: 28000, jalan: 'Tol Jombang–Mojokerto', kondisi: 'tol' },
    { a: 'mojokerto', b: 'sidoarjo', km: 28, tol: 28000, jalan: 'Tol Surabaya–Mojokerto (Krian–Waru)', kondisi: 'tol' },
    { a: 'sidoarjo', b: 'surabaya', km: 22, tol: 18000, jalan: 'Tol Waru–Perak Surabaya', kondisi: 'tol' },
    { a: 'surabaya', b: 'gresik', km: 20, tol: 22000, jalan: 'Tol Surabaya–Gresik', kondisi: 'tol' },
    { a: 'gresik', b: 'lamongan', km: 28, tol: 0, jalan: 'Jl. Raya Daendels / Pantura Gresik–Lamongan', kondisi: 'mulus' },
    { a: 'lamongan', b: 'tuban', km: 56, tol: 0, jalan: 'Jalur Pantura Babat–Tuban', kondisi: 'mulus' },
    { a: 'lamongan', b: 'bojonegoro', km: 64, tol: 0, jalan: 'Jl. Raya Babat–Bojonegoro', kondisi: 'mulus' },
    { a: 'blora', b: 'bojonegoro', km: 58, tol: 0, jalan: 'Jl. Raya Cepu–Padangan–Bojonegoro', kondisi: 'mulus' },
    { a: 'rembang', b: 'tuban', km: 82, tol: 0, jalan: 'Jalur Pantura Lasem–Bancar–Tuban', kondisi: 'mulus' },
    { a: 'surabaya', b: 'bangkalan', km: 26, tol: 0, jalan: 'Jembatan Suramadu (Surabaya–Bangkalan)', kondisi: 'tol' },
    { a: 'bangkalan', b: 'sampang', km: 62, tol: 0, jalan: 'Jl. Raya Lintas Madura (Bangkalan–Sampang)', kondisi: 'mulus' },
    { a: 'sampang', b: 'pamekasan', km: 32, tol: 0, jalan: 'Jl. Raya Sampang–Pamekasan', kondisi: 'mulus' },
    { a: 'pamekasan', b: 'sumenep', km: 54, tol: 0, jalan: 'Jl. Raya Pamekasan–Sumenep', kondisi: 'mulus' },
    { a: 'sidoarjo', b: 'pasuruan', km: 38, tol: 38000, jalan: 'Tol Gempol–Pasuruan', kondisi: 'tol' },
    { a: 'pasuruan', b: 'malang', km: 52, tol: 42000, jalan: 'Tol Pandaan–Malang', kondisi: 'tol' },
    { a: 'pasuruan', b: 'probolinggo', km: 42, tol: 40000, jalan: 'Tol Pasuruan–Probolinggo', kondisi: 'tol' },
    { a: 'probolinggo', b: 'lumajang', km: 48, tol: 0, jalan: 'Jl. Raya Ranuyoso–Klakah–Lumajang', kondisi: 'bukit' },
    { a: 'lumajang', b: 'jember', km: 64, tol: 0, jalan: 'Jl. Raya Jatiroto–Tanggul–Jember', kondisi: 'mulus' },
    { a: 'probolinggo', b: 'situbondo', km: 92, tol: 45000, jalan: 'Tol Probowangi / Pantura Paiton–Situbondo', kondisi: 'mulus' },
    { a: 'situbondo', b: 'bondowoso', km: 36, tol: 0, jalan: 'Jl. Raya Prajekan–Bondowoso', kondisi: 'bukit' },
    { a: 'situbondo', b: 'banyuwangi', km: 96, tol: 0, jalan: 'Jalur Pantura Baluran–Ketapang Banyuwangi', kondisi: 'mulus' },
    { a: 'jember', b: 'banyuwangi', km: 102, tol: 0, jalan: 'Jalur Gumitir–Kalibaru–Banyuwangi', kondisi: 'bukit' },
    { a: 'semarang', b: 'surabaya', km: 350, tol: 280000 },
    { a: 'yogyakarta', b: 'surabaya', km: 320, tol: 250000 },
    /* === JARINGAN JALAN & PENYEBERANGAN PROVINSI ACEH (Sabang – Banda Aceh – 23 Kab/Kota – Sumut) === */
    { a: 'sabang', b: 'bandaaceh', km: 32, tol: 0, laut: true, jam: 1.5, kapalMobil: 420000, kapalOrang: 35000, jalan: 'Feri ASDP Balohan (Sabang) – Ulee Lheue (Banda Aceh)' },
    { a: 'bandaaceh', b: 'acehbesar', km: 48, tol: 38000, jalan: 'Tol Sibanceh & Jl. Lintas Banda Aceh–Jantho', kondisi: 'tol' },
    { a: 'acehbesar', b: 'pidie', km: 68, tol: 65000, jalan: 'Tol Sibanceh (Seulimeum–Padang Tiji–Sigli)', kondisi: 'tol' },
    { a: 'pidie', b: 'pidiejaya', km: 42, tol: 0, jalan: 'Jl. Nasional Lintas Timur Sigli–Meureudu', kondisi: 'mulus' },
    { a: 'pidiejaya', b: 'bireuen', km: 56, tol: 0, jalan: 'Jl. Nasional Lintas Timur Meureudu–Samalanga–Bireuen', kondisi: 'mulus' },
    { a: 'bireuen', b: 'lhokseumawe', km: 54, tol: 0, jalan: 'Jl. Nasional Bireuen–Krueng Geukueh–Lhokseumawe', kondisi: 'mulus' },
    { a: 'lhokseumawe', b: 'acehutara', km: 32, tol: 0, jalan: 'Jl. Nasional Lhokseumawe–Lhoksukon', kondisi: 'mulus' },
    { a: 'acehutara', b: 'acehtimur', km: 74, tol: 0, jalan: 'Jl. Nasional Lhoksukon–Panton Labu–Idi Rayeuk', kondisi: 'mulus' },
    { a: 'acehtimur', b: 'langsa', km: 66, tol: 0, jalan: 'Jl. Nasional Idi Rayeuk–Peureulak–Langsa', kondisi: 'mulus' },
    { a: 'langsa', b: 'acehtamiang', km: 38, tol: 0, jalan: 'Jl. Nasional Langsa–Kuala Simpang', kondisi: 'mulus' },
    { a: 'acehtamiang', b: 'medan', km: 138, tol: 55000, jalan: 'Tol Binjai–Pangkalan Brandan & Lintas Timur Sumut', kondisi: 'tol' },
    { a: 'bireuen', b: 'benermeriah', km: 72, tol: 0, jalan: 'Jalur Lintas Gayo Bireuen–Juli–Redelong', kondisi: 'bukit' },
    { a: 'benermeriah', b: 'acehtengah', km: 24, tol: 0, jalan: 'Jl. Raya Redelong–Takengon', kondisi: 'bukit' },
    { a: 'acehtengah', b: 'gayolues', km: 145, tol: 0, jalan: 'Jalur Pegunungan Linge–Ise-Ise–Blangkejeren', kondisi: 'bukit' },
    { a: 'gayolues', b: 'acehtenggara', km: 112, tol: 0, jalan: 'Jalur Taman Nasional Gunung Leuser–Ketambe–Kutacane', kondisi: 'bukit' },
    { a: 'acehtenggara', b: 'berastagi', km: 172, tol: 0, jalan: 'Jalur Lintas Kutacane–Lawe Pakam–Kabanjahe–Berastagi', kondisi: 'bukit' },
    { a: 'bandaaceh', b: 'acehjaya', km: 148, tol: 0, jalan: 'Jalur Pesisir Barat Geurutee–Lamno–Calang', kondisi: 'bukit' },
    { a: 'acehbesar', b: 'acehjaya', km: 135, tol: 0, jalan: 'Jalur Lintas Barat Lhoong–Geurutee–Calang', kondisi: 'bukit' },
    { a: 'acehjaya', b: 'acehbarat', km: 95, tol: 0, jalan: 'Jl. Nasional Pantai Barat Calang–Meulaboh', kondisi: 'mulus' },
    { a: 'pidie', b: 'acehbarat', km: 162, tol: 0, jalan: 'Jalur Pegunungan Tangse–Geumpang–Meulaboh', kondisi: 'bukit' },
    { a: 'acehtengah', b: 'naganraya', km: 142, tol: 0, jalan: 'Jalur Tengah Takengon–Beutong Ateuh–Suka Makmue', kondisi: 'bukit' },
    { a: 'acehbarat', b: 'naganraya', km: 34, tol: 0, jalan: 'Jl. Nasional Meulaboh–Suka Makmue', kondisi: 'mulus' },
    { a: 'naganraya', b: 'acehbaratdaya', km: 112, tol: 0, jalan: 'Jl. Nasional Lintas Barat Nagan Raya–Blangpidie', kondisi: 'mulus' },
    { a: 'acehbaratdaya', b: 'acehselatan', km: 78, tol: 0, jalan: 'Jl. Nasional Blangpidie–Labuhan Haji–Tapaktuan', kondisi: 'mulus' },
    { a: 'acehselatan', b: 'subulussalam', km: 138, tol: 0, jalan: 'Jl. Nasional Tapaktuan–Bakongan–Trumon–Subulussalam', kondisi: 'mulus' },
    { a: 'subulussalam', b: 'acehsingkil', km: 64, tol: 0, jalan: 'Jl. Raya Subulussalam–Rimo–Singkil', kondisi: 'mulus' },
    { a: 'subulussalam', b: 'acehtenggara', km: 168, tol: 0, jalan: 'Jalur Barat–Pedalaman Subulussalam–Lawe Desky–Kutacane', kondisi: 'bukit' },
    { a: 'acehbarat', b: 'simeulue', km: 145, tol: 0, laut: true, jam: 11.0, kapalMobil: 780000, kapalOrang: 75000, jalan: 'Feri ASDP Meulaboh – Sinabang (Simeulue)' },
    { a: 'acehselatan', b: 'simeulue', km: 120, tol: 0, laut: true, jam: 9.0, kapalMobil: 690000, kapalOrang: 65000, jalan: 'Feri ASDP Labuhan Haji – Sinabang (Simeulue)' },
    { a: 'acehsingkil', b: 'simeulue', km: 155, tol: 0, laut: true, jam: 12.0, kapalMobil: 820000, kapalOrang: 80000, jalan: 'Feri ASDP Singkil – Sinabang (Simeulue)' },
    { a: 'palembang', b: 'bengkulu', km: 430, tol: 0 },
    { a: 'yogyakarta', b: 'solo', km: 65, tol: 40000 },
    { a: 'solo', b: 'surabaya', km: 260, tol: 210000 },
    { a: 'surabaya', b: 'malang', km: 95, tol: 55000 },
    { a: 'malang', b: 'banyuwangi', km: 260, tol: 40000 },
    { a: 'surabaya', b: 'banyuwangi', km: 290, tol: 110000 },
    { a: 'banyuwangi', b: 'jembrana', km: 14, tol: 0, laut: true, jam: 1.0, kapalMobil: 215000, kapalOrang: 12000, jalan: 'Feri ASDP Ketapang (Banyuwangi) – Gilimanuk (Bali)' },
    { a: 'jembrana', b: 'tabanan', km: 82, tol: 0, jalan: 'Jl. Raya Gilimanuk–Negara–Tabanan', kondisi: 'mulus' },
    { a: 'jembrana', b: 'buleleng', km: 86, tol: 0, jalan: 'Jalur Pesisir Utara Gilimanuk–Seririt–Singaraja', kondisi: 'mulus' },
    { a: 'tabanan', b: 'badung', km: 22, tol: 0, jalan: 'Jl. Raya Mengwi–Canggu–Kuta', kondisi: 'kota' },
    { a: 'tabanan', b: 'denpasar', km: 24, tol: 0, jalan: 'Jl. Raya Denpasar–Tabanan', kondisi: 'kota' },
    { a: 'tabanan', b: 'buleleng', km: 62, tol: 0, jalan: 'Jalur Pegunungan Bedugul–Gitgit–Singaraja', kondisi: 'bukit' },
    { a: 'badung', b: 'denpasar', km: 14, tol: 14000, jalan: 'Tol Bali Mandara (Nusa Dua–Ngurah Rai–Benoa)', kondisi: 'tol' },
    { a: 'denpasar', b: 'gianyar', km: 26, tol: 0, jalan: 'By Pass Prof. Ida Bagus Mantra / Jl. Ubud', kondisi: 'mulus' },
    { a: 'gianyar', b: 'klungkung', km: 18, tol: 0, jalan: 'By Pass Ida Bagus Mantra (Gianyar–Semarapura)', kondisi: 'mulus' },
    { a: 'gianyar', b: 'bangli', km: 24, tol: 0, jalan: 'Jl. Raya Tampaksiring–Bangli–Kintamani', kondisi: 'bukit' },
    { a: 'klungkung', b: 'karangasem', km: 34, tol: 0, jalan: 'Jl. Raya Kusamba–Padangbai–Amlapura', kondisi: 'mulus' },
    { a: 'bangli', b: 'karangasem', km: 38, tol: 0, jalan: 'Jalur Rendang–Pura Besakih–Karangasem', kondisi: 'bukit' },
    { a: 'bangli', b: 'buleleng', km: 56, tol: 0, jalan: 'Jalur Kintamani–Penelokan–Singaraja', kondisi: 'bukit' },
    { a: 'buleleng', b: 'karangasem', km: 78, tol: 0, jalan: 'Jalur Pesisir Timur Singaraja–Tejakula–Tulamben–Amlapura', kondisi: 'mulus' },
    /* === JARINGAN JALAN & PENYEBERANGAN NUSA TENGGARA BARAT (10 Kab/Kota · Lombok & Sumbawa) === */
    { a: 'karangasem', b: 'lombokbarat', km: 68, tol: 0, laut: true, jam: 4.5, kapalMobil: 1050000, kapalOrang: 66000, jalan: 'Feri ASDP Selat Lombok: Pelabuhan Padangbai (Bali) – Pelabuhan Lembar (Lombok Barat)' },
    { a: 'denpasar', b: 'lombokbarat', km: 96, tol: 0, laut: true, jam: 3.0, kapalMobil: 0, kapalOrang: 280000, jalan: 'Fast Boat Serangan/Sanur – Senggigi / Gili / Lembar' },
    { a: 'lombokbarat', b: 'mataram', km: 22, tol: 0, jalan: 'Jl. Raya Pelabuhan Lembar–Gerung–Kota Mataram', kondisi: 'kota' },
    { a: 'mataram', b: 'lombokutara', km: 44, tol: 0, jalan: 'Jalur Wisata Pesisir Senggigi–Pemenang–Tanjung (Lombok Utara)', kondisi: 'pantai' },
    { a: 'mataram', b: 'lomboktengah', km: 28, tol: 0, jalan: 'By Pass BIL (Bandara Internasional Lombok)–Praya–Mandalika', kondisi: 'mulus' },
    { a: 'lombokbarat', b: 'lomboktengah', km: 26, tol: 0, jalan: 'Jl. Raya Gerung–Kuripan–Praya', kondisi: 'mulus' },
    { a: 'lomboktengah', b: 'lomboktimur', km: 38, tol: 0, jalan: 'Jl. Raya Praya–Kopang–Masbagik–Selong (Lombok Timur)', kondisi: 'mulus' },
    { a: 'lombokutara', b: 'lomboktimur', km: 68, tol: 0, jalan: 'Jalur Lingkar Rinjani Bayan–Sembalun–Pringgabaya', kondisi: 'bukit' },
    { a: 'lomboktimur', b: 'sumbawabarat', km: 28, tol: 0, laut: true, jam: 2.0, kapalMobil: 395000, kapalOrang: 22000, jalan: 'Feri ASDP Selat Alas: Pelabuhan Kayangan (Lombok Timur) – Poto Tano (Sumbawa Barat)' },
    { a: 'sumbawabarat', b: 'sumbawa', km: 112, tol: 0, jalan: 'Jl. Lintas Sumbawa Poto Tano–Taliwang–Alas–Sumbawa Besar', kondisi: 'mulus' },
    { a: 'sumbawa', b: 'dompu', km: 198, tol: 0, jalan: 'Jl. Lintas Sumbawa Besar–Plampang–Empang–Kota Dompu', kondisi: 'mulus' },
    { a: 'dompu', b: 'kotabima', km: 64, tol: 0, jalan: 'Jl. Lintas Dompu–Bolo–Kota Bima', kondisi: 'mulus' },
    { a: 'kotabima', b: 'bima', km: 18, tol: 0, jalan: 'Jl. Lintas Teluk Bima–Woha–Sape', kondisi: 'kota' },
    /* === JARINGAN JALAN & PENYEBERANGAN NUSA TENGGARA TIMUR (22 Kab/Kota · Flores, Sumba, Timor, Alor, Lembata, Rote, Sabu) === */
    { a: 'bima', b: 'manggaraibarat', km: 142, tol: 0, laut: true, jam: 7.5, kapalMobil: 1180000, kapalOrang: 95000, jalan: 'Feri ASDP Selat Sape: Pelabuhan Sape (Bima NTB) – Labuan Bajo (Manggarai Barat NTT)' },
    { a: 'manggaraibarat', b: 'manggarai', km: 128, tol: 0, jalan: 'Jl. Trans-Flores Labuan Bajo–Lembor–Cancar–Ruteng (Manggarai)', kondisi: 'bukit' },
    { a: 'manggarai', b: 'manggaraitimur', km: 56, tol: 0, jalan: 'Jl. Trans-Flores Ruteng–Ranamese–Borong (Manggarai Timur)', kondisi: 'bukit' },
    { a: 'manggaraitimur', b: 'ngada', km: 72, tol: 0, jalan: 'Jl. Trans-Flores Borong–Aimere–Bajawa (Ngada)', kondisi: 'bukit' },
    { a: 'ngada', b: 'nagekeo', km: 58, tol: 0, jalan: 'Jl. Trans-Flores Bajawa–Boawae–Mbay (Nagekeo)', kondisi: 'bukit' },
    { a: 'nagekeo', b: 'ende', km: 74, tol: 0, jalan: 'Jl. Trans-Flores Mbay–Nangapanda–Kota Ende (Kelimutu)', kondisi: 'bukit' },
    { a: 'ende', b: 'sikka', km: 148, tol: 0, jalan: 'Jl. Trans-Flores Ende–Detusoko–Kelimutu–Maumere (Sikka)', kondisi: 'bukit' },
    { a: 'sikka', b: 'florestimur', km: 138, tol: 0, jalan: 'Jl. Trans-Flores Maumere–Talibura–Boru–Larantuka (Flores Timur)', kondisi: 'bukit' },
    { a: 'florestimur', b: 'lembata', km: 48, tol: 0, laut: true, jam: 3.0, kapalMobil: 420000, kapalOrang: 45000, jalan: 'Feri ASDP Larantuka (Flores Timur) – Lewoleba (Lembata)' },
    { a: 'lembata', b: 'alor', km: 124, tol: 0, laut: true, jam: 7.0, kapalMobil: 650000, kapalOrang: 85000, jalan: 'Feri ASDP Lewoleba (Lembata) – Kalabahi (Alor)' },
    { a: 'alor', b: 'kupang', km: 225, tol: 0, laut: true, jam: 12.0, kapalMobil: 880000, kapalOrang: 125000, jalan: 'Feri ASDP Kalabahi (Alor) – Pelabuhan Bolok Kupang' },
    { a: 'florestimur', b: 'kupang', km: 230, tol: 0, laut: true, jam: 11.0, kapalMobil: 850000, kapalOrang: 115000, jalan: 'Feri ASDP Larantuka – Pelabuhan Bolok Kupang' },
    { a: 'ende', b: 'kupang', km: 255, tol: 0, laut: true, jam: 12.5, kapalMobil: 920000, kapalOrang: 130000, jalan: 'Feri ASDP Ende – Pelabuhan Bolok Kupang' },
    { a: 'ngada', b: 'sumbatimur', km: 155, tol: 0, laut: true, jam: 8.5, kapalMobil: 780000, kapalOrang: 95000, jalan: 'Feri ASDP Aimere (Ngada) – Pelabuhan Waingapu (Sumba Timur)' },
    { a: 'sumbatimur', b: 'sumbatengah', km: 82, tol: 0, jalan: 'Jl. Lintas Sumba Waingapu–Lewa–Waibakul (Sumba Tengah)', kondisi: 'mulus' },
    { a: 'sumbatengah', b: 'sumbabarat', km: 24, tol: 0, jalan: 'Jl. Lintas Sumba Waibakul–Anakalang–Waikabubak (Sumba Barat)', kondisi: 'mulus' },
    { a: 'sumbabarat', b: 'sumbabaratdaya', km: 44, tol: 0, jalan: 'Jl. Lintas Sumba Waikabubak–Waitabula–Tambolaka (Sumba Barat Daya)', kondisi: 'mulus' },
    { a: 'sumbatimur', b: 'kupang', km: 380, tol: 0, laut: true, jam: 15.0, kapalMobil: 1050000, kapalOrang: 165000, jalan: 'Feri ASDP / Kapal Laut Waingapu (Sumba) – Sabu – Bolok Kupang' },
    { a: 'sumbatimur', b: 'saburaijua', km: 195, tol: 0, laut: true, jam: 9.0, kapalMobil: 720000, kapalOrang: 105000, jalan: 'Feri ASDP Waingapu – Seba (Sabu Raijua)' },
    { a: 'saburaijua', b: 'kupang', km: 215, tol: 0, laut: true, jam: 10.0, kapalMobil: 760000, kapalOrang: 110000, jalan: 'Feri ASDP Seba (Sabu Raijua) – Bolok Kupang' },
    { a: 'kupang', b: 'rotendao', km: 68, tol: 0, laut: true, jam: 3.5, kapalMobil: 460000, kapalOrang: 55000, jalan: 'Feri ASDP / Kapal Cepat Pelabuhan Bolok Kupang – Pantai Baru / Baa (Rote Ndao)' },
    { a: 'kupang', b: 'kabkupang', km: 36, tol: 0, jalan: 'Jl. Timor Raya Kota Kupang–Oelamasi (Kab. Kupang)', kondisi: 'kota' },
    { a: 'kabkupang', b: 'timortengahselatan', km: 74, tol: 0, jalan: 'Jl. Trans-Timor Oelamasi–Takari–Kota Soe (TTS)', kondisi: 'bukit' },
    { a: 'timortengahselatan', b: 'timortengahutara', km: 86, tol: 0, jalan: 'Jl. Trans-Timor Soe–Niki-Niki–Kefamenanu (TTU · akses PLBN Wini)', kondisi: 'bukit' },
    { a: 'timortengahutara', b: 'belu', km: 78, tol: 0, jalan: 'Jl. Trans-Timor Kefamenanu–Atambua (Belu · akses PLBN Motaain)', kondisi: 'mulus' },
    { a: 'timortengahselatan', b: 'malaka', km: 114, tol: 0, jalan: 'Jl. Lintas Selatan Timor Soe–Kualin–Betun (Malaka)', kondisi: 'bukit' },
    { a: 'belu', b: 'malaka', km: 64, tol: 0, jalan: 'Jl. Sabuk Merah Perbatasan Atambua–Betun (Malaka · akses PLBN Motamasin)', kondisi: 'mulus' },
    /* === JARINGAN JALAN & LINTAS BATAS TIMOR-LESTE (14 Munisipiu + PLBN Motaain / Motamasin / Wini) === */
    { a: 'belu', b: 'tl_bobonaro', km: 28, tol: 0, jalan: 'PLBN Motaain (Belu RI) – Batugade – Balibo (Timor-Leste)', kondisi: 'mulus' },
    { a: 'malaka', b: 'tl_covalima', km: 32, tol: 0, jalan: 'PLBN Motamasin (Malaka RI) – Salele – Suai (Timor-Leste)', kondisi: 'mulus' },
    { a: 'timortengahutara', b: 'tl_oecusse', km: 36, tol: 0, jalan: 'PLBN Wini (TTU RI) – Sakato – Pante Macassar (Oecusse)', kondisi: 'mulus' },
    { a: 'tl_oecusse', b: 'tl_dili', km: 145, tol: 0, laut: true, jam: 11.0, kapalMobil: 0, kapalOrang: 145000, jalan: 'Feri Berlin Nakroma / Roro Pante Macassar (Oecusse) – Pelabuhan Dili' },
    { a: 'tl_bobonaro', b: 'tl_liquica', km: 72, tol: 0, jalan: 'Jl. Pesisir Utara Batugade–Atabae–Maubara–Liquiçá', kondisi: 'mulus' },
    { a: 'tl_bobonaro', b: 'tl_covalima', km: 58, tol: 0, jalan: 'Jl. Lintas Barat Maliana–Lolotoe–Suai (Covalima)', kondisi: 'bukit' },
    { a: 'tl_bobonaro', b: 'tl_ermera', km: 54, tol: 0, jalan: 'Jl. Pegunungan Maliana–Atsabe–Gleno (Ermera)', kondisi: 'bukit' },
    { a: 'tl_liquica', b: 'tl_dili', km: 32, tol: 0, jalan: 'Jl. Pesisir Liquiçá–Tibar–Comoro–Dili', kondisi: 'kota' },
    { a: 'tl_dili', b: 'tl_atauro', km: 28, tol: 0, laut: true, jam: 2.0, kapalMobil: 0, kapalOrang: 75000, jalan: 'Kapal / Feri Pelabuhan Dili – Vila Maumeta (Pulau Ataúro)' },
    { a: 'tl_ermera', b: 'tl_dili', km: 52, tol: 0, jalan: 'Jl. Nasional Gleno–Railaco–Tibar–Dili', kondisi: 'bukit' },
    { a: 'tl_dili', b: 'tl_aileu', km: 46, tol: 0, jalan: 'Jl. Nasional Dili–Dare–Laulara–Aileu', kondisi: 'bukit' },
    { a: 'tl_aileu', b: 'tl_ainaro', km: 68, tol: 0, jalan: 'Jl. Pegunungan Aileu–Maubisse–Ainaro', kondisi: 'bukit' },
    { a: 'tl_ainaro', b: 'tl_covalima', km: 62, tol: 0, jalan: 'Jl. Lintas Selatan Ainaro–Zumalai–Suai', kondisi: 'bukit' },
    { a: 'tl_ainaro', b: 'tl_manufahi', km: 48, tol: 0, jalan: 'Jl. Lintas Tengah Maubisse–Same (Manufahi)', kondisi: 'bukit' },
    { a: 'tl_dili', b: 'tl_manatuto', km: 64, tol: 0, jalan: 'Jl. Pesisir Utara Dili–Metinaro–Manatuto', kondisi: 'mulus' },
    { a: 'tl_manatuto', b: 'tl_baucau', km: 58, tol: 0, jalan: 'Jl. Pesisir Utara Manatuto–Laleia–Vemasse–Baucau', kondisi: 'mulus' },
    { a: 'tl_baucau', b: 'tl_viqueque', km: 66, tol: 0, jalan: 'Jl. Lintas Baucau–Venilale–Ossu–Viqueque', kondisi: 'bukit' },
    { a: 'tl_manufahi', b: 'tl_viqueque', km: 96, tol: 0, jalan: 'Jl. Pesisir Selatan Same–Alas–Fatuberlio–Viqueque', kondisi: 'bukit' },
    { a: 'tl_baucau', b: 'tl_lautem', km: 88, tol: 0, jalan: 'Jl. Nasional Baucau–Laga–Lautém–Lospalos (Pulau Jaco)', kondisi: 'mulus' },
    { a: 'tl_viqueque', b: 'tl_lautem', km: 76, tol: 0, jalan: 'Jl. Lintas Timur Viqueque–Uatucarbau–Iliomar–Lospalos', kondisi: 'bukit' },
    { a: 'surabaya', b: 'banjarmasin', km: 480, tol: 0, laut: true, jam: 15, kapalMobil: 1200000, kapalOrang: 250000, jalan: 'Feri Laut Jawa (Tanjung Perak–Trisakti)', kondisi: 'mulus' },
    /* Kalbar ↔ Jawa. Sumber (detik Kalimantan 1 Des 2025, kumparan Jan 2025): tarif orang = ekonomi dewasa, jam = lama pelayaran. kapalMobil = PERKIRAAN (tarif kendaraan belum ditemukan di sumber). */
    { a: 'surabaya', b: 'pontianak', km: 790, tol: 0, laut: true, jam: 30, kapalMobil: 1650000, kapalOrang: 415500, jalan: 'KM Bukit Raya (Pelni) Surabaya (Tanjung Perak) – Pontianak', kondisi: 'mulus' },
    { a: 'pontianak', b: 'semarang', km: 850, tol: 0, laut: true, jam: 35, kapalMobil: 1950000, kapalOrang: 430000, jalan: 'KM Dharma Kartika 7 (DLU) Pontianak – Semarang (Tanjung Emas); alternatif KM Kelimutu (Pelni)', kondisi: 'mulus' },
    { a: 'ketapang', b: 'semarang', km: 620, tol: 0, laut: true, jam: 39, kapalMobil: 2100000, kapalOrang: 280000, jalan: 'KM Dharma Ferry II (DLU) Ketapang (Kalbar) – Semarang (Tanjung Emas)', kondisi: 'mulus' },
    { a: 'surabaya', b: 'kotawaringinbarat', km: 440, tol: 0, laut: true, jam: 16, kapalMobil: 1150000, kapalOrang: 240000, jalan: 'Kapal Ro-Ro Surabaya–Kumai', kondisi: 'mulus' },
    { a: 'surabaya', b: 'kotawaringintimur', km: 470, tol: 0, laut: true, jam: 17, kapalMobil: 1200000, kapalOrang: 250000, jalan: 'Kapal Ro-Ro Surabaya–Sampit', kondisi: 'mulus' },
    { a: 'balikpapan', b: 'parepare', km: 350, tol: 0, laut: true, jam: 12, kapalMobil: 1100000, kapalOrang: 220000, jalan: 'Feri Selat Makassar (Balikpapan–Parepare)', kondisi: 'mulus' },

    /* === JARINGAN JALAN ASLI KALIMANTAN BARAT (Realistis Kondisi Jalan PUPR/BPS 2020) === */
    { a: 'pontianak', b: 'kuburaya', km: 14, tol: 0, jalan: 'Jl. Ahmad Yani II (Pontianak–Sungai Raya)', kondisi: 'mulus' },
    { a: 'pontianak', b: 'mempawah', km: 68, tol: 0, jalan: 'Jl. Raya Pontianak–Mempawah (Pesisir)', kondisi: 'mulus' },
    { a: 'mempawah', b: 'singkawang', km: 77, tol: 0, jalan: 'Jl. Raya Mempawah–Singkawang', kondisi: 'mulus' },
    { a: 'singkawang', b: 'sambas', km: 76, tol: 0, jalan: 'Jl. Nasional Singkawang–Pemangkat–Sambas', kondisi: 'mulus' },
    { a: 'singkawang', b: 'bengkayang', km: 68, tol: 0, jalan: 'Jl. Raya Singkawang–Bengkayang (Perbukitan)', kondisi: 'bergelombang' },
    { a: 'sambas', b: 'bengkayang', km: 96, tol: 0, jalan: 'Jl. Subah–Sanggau Ledo–Bengkayang (Perbukitan)', kondisi: 'rusak' },
    { a: 'mempawah', b: 'bengkayang', km: 112, tol: 0, jalan: 'Jl. Anjongan–Karangan–Bengkayang', kondisi: 'bergelombang' },
    { a: 'kuburaya', b: 'landak', km: 155, tol: 0, jalan: 'Trans-Kalimantan Poros Utara (Ambawang–Ngabang)', kondisi: 'mulus' },
    { a: 'bengkayang', b: 'landak', km: 88, tol: 0, jalan: 'Jl. Bengkayang–Darit–Ngabang', kondisi: 'rusak' },
    { a: 'landak', b: 'sanggau', km: 95, tol: 0, jalan: 'Trans-Kalimantan (Ngabang–Sosok–Sanggau)', kondisi: 'mulus' },
    { a: 'kuburaya', b: 'sanggau', km: 238, tol: 0, jalan: 'Trans-Kalimantan via Tayan Hilir–Sosok–Sanggau', kondisi: 'mulus' },
    { a: 'sanggau', b: 'sekadau', km: 48, tol: 0, jalan: 'Trans-Kalimantan (Sanggau–Sekadau)', kondisi: 'mulus' },
    { a: 'sekadau', b: 'sintang', km: 82, tol: 0, jalan: 'Trans-Kalimantan (Sekadau–Sintang)', kondisi: 'bergelombang' },
    { a: 'sintang', b: 'melawi', km: 46, tol: 0, jalan: 'Jl. Nasional Sintang–Nanga Pinoh', kondisi: 'bergelombang' },
    { a: 'sintang', b: 'kapuashulu', km: 274, tol: 0, jalan: 'Jl. Lintas Selatan Kalbar (Sintang–Silat–Putussibau)', kondisi: 'rusak' },
    { a: 'kuburaya', b: 'ketapang', km: 422, tol: 0, jalan: 'Trans-Kalimantan via Tayan–Balai Berkuak–Sandai–Ketapang', kondisi: 'rusak' },
    { a: 'sanggau', b: 'ketapang', km: 348, tol: 0, jalan: 'Trans-Kalimantan via Tayan–Balai Berkuak–Sandai–Ketapang', kondisi: 'rusak' },
    { a: 'kuburaya', b: 'kayongutara', km: 155, tol: 0, laut: true, jam: 10.5, kapalMobil: 285000, kapalOrang: 65000, jalan: 'Feri ASDP Rasau Jaya–Teluk Batang–Sukadana', kondisi: 'mulus' },
    { a: 'ketapang', b: 'kayongutara', km: 84, tol: 0, jalan: 'Jl. Provinsi Ketapang–Siduk–Sukadana', kondisi: 'rusak' },
    { a: 'ketapang', b: 'melawi', km: 245, tol: 0, jalan: 'Jalur Pedalaman Sandai–Nanga Tayap–Nanga Pinoh', kondisi: 'tanah' },

    /* === PENGHUBUNG KALBAR ↔ KALTENG === */
    { a: 'ketapang', b: 'sukamara', km: 145, tol: 0, jalan: 'Jalur Pesisir Selatan (Kendawangan–Jelai–Sukamara)', kondisi: 'tanah' },
    { a: 'ketapang', b: 'lamandau', km: 245, tol: 0, jalan: 'Trans-Kalimantan Poros Selatan (Tumbang Titi–Kudangan–Nanga Bulik)', kondisi: 'rusak' },

    /* === JARINGAN JALAN ASLI KALIMANTAN TENGAH (Kondisi 2020) === */
    { a: 'sukamara', b: 'kotawaringinbarat', km: 92, tol: 0, jalan: 'Jl. Nasional Sukamara–Pangkalan Bun', kondisi: 'bergelombang' },
    { a: 'lamandau', b: 'kotawaringinbarat', km: 98, tol: 0, jalan: 'Trans-Kalimantan (Nanga Bulik–Pangkalan Bun)', kondisi: 'mulus' },
    { a: 'kotawaringinbarat', b: 'seruyan', km: 168, tol: 0, jalan: 'Jl. Lintas Pangkalan Bun–Kuala Pembuang', kondisi: 'rusak' },
    { a: 'kotawaringinbarat', b: 'kotawaringintimur', km: 225, tol: 0, jalan: 'Trans-Kalimantan Poros Selatan (Pangkalan Bun–Sampit)', kondisi: 'mulus' },
    { a: 'seruyan', b: 'kotawaringintimur', km: 118, tol: 0, jalan: 'Jl. Provinsi Kuala Pembuang–Sampit', kondisi: 'rusak' },
    { a: 'kotawaringintimur', b: 'katingan', km: 142, tol: 0, jalan: 'Trans-Kalimantan (Sampit–Kasongan)', kondisi: 'mulus' },
    { a: 'katingan', b: 'palangkaraya', km: 84, tol: 0, jalan: 'Jl. Tjilik Riwut (Kasongan–Palangka Raya)', kondisi: 'mulus' },
    { a: 'palangkaraya', b: 'gunungmas', km: 175, tol: 0, jalan: 'Jl. Provinsi Palangka Raya–Bukit Rawi–Sepang–Kuala Kurun', kondisi: 'rusak' },
    { a: 'palangkaraya', b: 'pulangpisau', km: 95, tol: 0, jalan: 'Trans-Kalimantan (Jembatan Tumbang Nusa–Pulang Pisau)', kondisi: 'mulus' },
    { a: 'pulangpisau', b: 'kapuas', km: 45, tol: 0, jalan: 'Trans-Kalimantan (Pulang Pisau–Kuala Kapuas)', kondisi: 'mulus' },
    { a: 'palangkaraya', b: 'baritoselatan', km: 198, tol: 0, jalan: 'Trans-Kalimantan Poros Tengah (Palangka Raya–Timpeh–Buntok)', kondisi: 'bergelombang' },
    { a: 'baritoselatan', b: 'baritotimur', km: 72, tol: 0, jalan: 'Jl. Nasional Buntok–Ampah–Tamiang Layang', kondisi: 'mulus' },
    { a: 'baritoselatan', b: 'baritoutara', km: 118, tol: 0, jalan: 'Jl. Nasional Buntok–Pendang–Muara Teweh', kondisi: 'rusak' },
    { a: 'baritoutara', b: 'murungraya', km: 96, tol: 0, jalan: 'Jl. Negara Muara Teweh–Puruk Cahu', kondisi: 'rusak' },
    { a: 'gunungmas', b: 'baritoutara', km: 165, tol: 0, jalan: 'Jalur Pedalaman Kuala Kurun–Muara Teweh', kondisi: 'tanah' },

    /* === PENGHUBUNG KALTENG ↔ KALSEL === */
    { a: 'kapuas', b: 'baritokuala', km: 32, tol: 0, jalan: 'Trans-Kalimantan (Anjir Pasar–Jembatan Barito)', kondisi: 'mulus' },
    { a: 'baritotimur', b: 'tabalong', km: 54, tol: 0, jalan: 'Jl. Lintas Pasar Panas–Kelua–Tanjung', kondisi: 'mulus' },

    /* === JARINGAN JALAN ASLI KALIMANTAN SELATAN (Kondisi 2020) === */
    { a: 'baritokuala', b: 'banjarmasin', km: 28, tol: 0, jalan: 'Jl. Brigjen Hasan Basri (Marabahan–Jembatan Alalak–Banjarmasin)', kondisi: 'mulus' },
    { a: 'banjarmasin', b: 'banjarbaru', km: 34, tol: 0, jalan: 'Jl. Ahmad Yani / Jl. Gubernur Syarkawi', kondisi: 'mulus' },
    { a: 'banjarbaru', b: 'kabbanjar', km: 10, tol: 0, jalan: 'Jl. Ahmad Yani (Banjarbaru–Martapura)', kondisi: 'mulus' },
    { a: 'banjarbaru', b: 'tanahlaut', km: 48, tol: 0, jalan: 'Jl. Nasional Banjarbaru–Bati-Bati–Pelaihari', kondisi: 'mulus' },
    { a: 'kabbanjar', b: 'tapin', km: 76, tol: 0, jalan: 'Jl. Nasional Ahmad Yani (Martapura–Rantau)', kondisi: 'mulus' },
    { a: 'tapin', b: 'hss', km: 25, tol: 0, jalan: 'Jl. Nasional Rantau–Kandangan', kondisi: 'mulus' },
    { a: 'hss', b: 'hst', km: 30, tol: 0, jalan: 'Jl. Nasional Kandangan–Barabai', kondisi: 'mulus' },
    { a: 'hst', b: 'hsu', km: 32, tol: 0, jalan: 'Jl. Nasional Barabai–Amuntai', kondisi: 'mulus' },
    { a: 'hst', b: 'balangan', km: 38, tol: 0, jalan: 'Jl. Nasional Barabai–Paringin', kondisi: 'mulus' },
    { a: 'hsu', b: 'tabalong', km: 44, tol: 0, jalan: 'Jl. Nasional Amuntai–Kelua–Tanjung', kondisi: 'mulus' },
    { a: 'balangan', b: 'tabalong', km: 34, tol: 0, jalan: 'Jl. Nasional Paringin–Tanjung', kondisi: 'mulus' },
    { a: 'tanahlaut', b: 'tanahbumbu', km: 192, tol: 0, jalan: 'Jl. Lintas Selatan Kalsel (Pelaihari–Satui KM 171–Batulicin)', kondisi: 'rusak' },
    { a: 'banjarbaru', b: 'tanahbumbu', km: 174, tol: 0, jalan: 'Jalur Tembus Meratus (Banjarbaru–Awang Bangkal–Batulicin)', kondisi: 'bergelombang' },
    { a: 'tanahbumbu', b: 'kotabaru', km: 22, tol: 0, laut: true, jam: 1.0, kapalMobil: 185000, kapalOrang: 15000, jalan: 'Feri ASDP Batulicin–Tanjung Serdang (Pulau Laut)', kondisi: 'mulus' },

    /* === PENGHUBUNG KALSEL ↔ KALTIM & KALTENG ↔ KALTIM === */
    { a: 'tabalong', b: 'paser', km: 138, tol: 0, jalan: 'Trans-Kalimantan Poros Selatan (Tanjung–Gunung Rambutan–Tanah Grogot)', kondisi: 'bergelombang' },
    { a: 'tanahbumbu', b: 'paser', km: 215, tol: 0, jalan: 'Jalur Pesisir Timur (Batulicin–Cantung–Kuaro–Tanah Grogot)', kondisi: 'rusak' },
    { a: 'baritoutara', b: 'kubar', km: 195, tol: 0, jalan: 'Jalur Lintas Benangin–Sendawar (Kalteng–Kaltim)', kondisi: 'tanah' },

    /* === JARINGAN JALAN ASLI KALIMANTAN TIMUR & IKN (Kondisi 2020) === */
    { a: 'paser', b: 'ppu', km: 122, tol: 0, jalan: 'Trans-Kalimantan (Tanah Grogot–Kuaro–Penajam)', kondisi: 'bergelombang' },
    { a: 'ppu', b: 'ikn', km: 56, tol: 0, jalan: 'Jl. Negara Penajam–Petung–Sepaku', kondisi: 'bergelombang' },
    { a: 'ppu', b: 'balikpapan', km: 24, tol: 0, laut: true, jam: 1.2, kapalMobil: 195000, kapalOrang: 18000, jalan: 'Feri Kariangau–Penajam (Teluk Balikpapan)', kondisi: 'mulus' },
    { a: 'balikpapan', b: 'ikn', km: 72, tol: 0, jalan: 'Jl. Soekarno-Hatta KM 38–Samboja–Sepaku', kondisi: 'bergelombang' },
    { a: 'balikpapan', b: 'samarinda', km: 99, tol: 125000, jalan: 'Tol Balikpapan–Samarinda (Balsam)', kondisi: 'tol' },
    { a: 'ikn', b: 'kukar', km: 98, tol: 0, jalan: 'Jl. Sepaku–Loa Janan–Tenggarong', kondisi: 'bergelombang' },
    { a: 'samarinda', b: 'kukar', km: 34, tol: 0, jalan: 'Jl. Nasional Samarinda–Tenggarong Seberang', kondisi: 'mulus' },
    { a: 'kukar', b: 'kubar', km: 285, tol: 0, jalan: 'Trans-Kalimantan (Tenggarong–Kota Bangun–Sendawar)', kondisi: 'rusak' },
    { a: 'kubar', b: 'mahakamulu', km: 145, tol: 0, jalan: 'Jalur Pedalaman Tering–Long Bagun–Ujoh Bilang (Tanah Laterit)', kondisi: 'tanah' },
    { a: 'samarinda', b: 'bontang', km: 118, tol: 0, jalan: 'Jl. Poros Samarinda–Bontang', kondisi: 'mulus' },
    { a: 'bontang', b: 'kutim', km: 62, tol: 0, jalan: 'Jl. Poros Bontang–Sangatta', kondisi: 'bergelombang' },
    { a: 'kutim', b: 'berau', km: 358, tol: 0, jalan: 'Trans-Kalimantan Poros Timur (Sangatta–Muara Wahau–Tanjung Redeb)', kondisi: 'rusak' },

    /* === PENGHUBUNG KALTIM ↔ KALTARA & JARINGAN JALAN KALIMANTAN UTARA (Kondisi 2020) === */
    { a: 'berau', b: 'tanjungselor', km: 132, tol: 0, jalan: 'Trans-Kalimantan Poros Utara (Tanjung Redeb–Tanjung Selor)', kondisi: 'bergelombang' },
    { a: 'tanjungselor', b: 'tarakan', km: 48, tol: 0, laut: true, jam: 1.5, kapalMobil: 260000, kapalOrang: 95000, jalan: 'Feri / Speedboat Kayan (Tanjung Selor–Tarakan)', kondisi: 'mulus' },
    { a: 'tanjungselor', b: 'tanatidung', km: 124, tol: 0, jalan: 'Trans-Kalimantan Utara (Tanjung Selor–Sekatak–Tideng Pale)', kondisi: 'rusak' },
    { a: 'tanatidung', b: 'malinau', km: 112, tol: 0, jalan: 'Jl. Nasional Tideng Pale–Malinau', kondisi: 'rusak' },
    { a: 'tanatidung', b: 'nunukan', km: 148, tol: 0, laut: true, jam: 4.5, kapalMobil: 290000, kapalOrang: 85000, jalan: 'Jl. Sei Ular–Feri Penyeberangan ke Pulau Nunukan', kondisi: 'bergelombang' },
    { a: 'tarakan', b: 'nunukan', km: 125, tol: 0, laut: true, jam: 3.5, kapalMobil: 390000, kapalOrang: 150000, jalan: 'Feri Penyeberangan Tarakan–Tunon Taka Nunukan', kondisi: 'mulus' },
    { a: 'surabaya', b: 'makassar', km: 840, tol: 0, laut: true, jam: 18.5, kapalMobil: 1950000, kapalOrang: 480000, jalan: 'KM. Express Poly Nusantara 3 / Ro-Ro (Tanjung Perak Surabaya – Soekarno-Hatta Makassar)', kondisi: 'mulus' },
    /* === KORIDOR LAUT TRANSIT KM. EXPRESS POLY NUSANTARA 3 (Pontianak ↔ Jakarta ↔ Surabaya ↔ Makassar ↔ Bali) === */
    { a: 'pontianak', b: 'jakut', km: 740, tol: 0, laut: true, jam: 16.5, kapalMobil: 1850000, kapalOrang: 450000, jalan: 'KM. Express Poly Nusantara 3 (Pelabuhan Senghi Pontianak – Tanjung Priok Jakarta)', kondisi: 'mulus' },
    { a: 'jakut', b: 'surabaya', km: 780, tol: 0, laut: true, jam: 17.5, kapalMobil: 1900000, kapalOrang: 475000, jalan: 'KM. Express Poly Nusantara 3 (Pelabuhan Tanjung Priok Jakarta – Tanjung Perak Surabaya)', kondisi: 'mulus' },
    { a: 'makassar', b: 'denpasar', km: 680, tol: 0, laut: true, jam: 15.5, kapalMobil: 1750000, kapalOrang: 420000, jalan: 'KM. Express Poly Nusantara 3 (Pelabuhan Soekarno-Hatta Makassar – Pelabuhan Benoa Bali)', kondisi: 'mulus' },
    /* === JARINGAN JALAN & PENYEBERANGAN SULAWESI SELATAN (24 Kab/Kota) === */
    { a: 'makassar', b: 'gowa', km: 14, tol: 0, jalan: 'Jl. Sultan Alauddin Makassar–Sungguminasa (Gowa)', kondisi: 'kota' },
    { a: 'gowa', b: 'takalar', km: 34, tol: 0, jalan: 'Jl. Poros Gowa–Pattallassang–Takalar', kondisi: 'mulus' },
    { a: 'takalar', b: 'jeneponto', km: 52, tol: 0, jalan: 'Jl. Poros Selatan Takalar–Bontosunggu (Jeneponto)', kondisi: 'mulus' },
    { a: 'jeneponto', b: 'bantaeng', km: 34, tol: 0, jalan: 'Jl. Poros Selatan Jeneponto–Bantaeng', kondisi: 'mulus' },
    { a: 'bantaeng', b: 'bulukumba', km: 32, tol: 0, jalan: 'Jl. Poros Selatan Bantaeng–Bulukumba', kondisi: 'mulus' },
    { a: 'bulukumba', b: 'selayar', km: 38, tol: 0, laut: true, jam: 2.0, kapalMobil: 385000, kapalOrang: 35000, jalan: 'Feri ASDP Pelabuhan Bira (Bulukumba) – Pamatata (Kep. Selayar)' },
    { a: 'bulukumba', b: 'sinjai', km: 68, tol: 0, jalan: 'Jl. Poros Timur Bulukumba–Sinjai', kondisi: 'mulus' },
    { a: 'gowa', b: 'sinjai', km: 148, tol: 0, jalan: 'Jalur Pegunungan Malino–Sinjai Barat–Sinjai', kondisi: 'bukit' },
    { a: 'sinjai', b: 'bone', km: 64, tol: 0, jalan: 'Jl. Poros Teluk Bone Sinjai–Kajuara–Watampone (Bone)', kondisi: 'mulus' },
    { a: 'bone', b: 'kolaka', km: 135, tol: 0, laut: true, jam: 6.5, kapalMobil: 820000, kapalOrang: 105000, jalan: 'Feri ASDP Teluk Bone (Pelabuhan Bajoe Bone – Pelabuhan Kolaka)' },
    { a: 'makassar', b: 'maros', km: 30, tol: 18000, jalan: 'Tol Makassar–Bandara Sultan Hasanuddin–Maros', kondisi: 'tol' },
    { a: 'maros', b: 'bone', km: 144, tol: 0, jalan: 'Jl. Poros Camba (Kappang)–Watampone (Bone)', kondisi: 'bukit' },
    { a: 'maros', b: 'pangkep', km: 28, tol: 0, jalan: 'Jl. Trans-Sulawesi Maros–Pangkajene (Pangkep)', kondisi: 'mulus' },
    { a: 'pangkep', b: 'barru', km: 48, tol: 0, jalan: 'Jl. Trans-Sulawesi Pangkep–Barru', kondisi: 'mulus' },
    { a: 'barru', b: 'soppeng', km: 58, tol: 0, jalan: 'Jl. Poros Bulu Dua Barru–Watansoppeng (Soppeng)', kondisi: 'bukit' },
    { a: 'barru', b: 'parepare', km: 52, tol: 0, jalan: 'Jl. Trans-Sulawesi Barru–Kota Parepare', kondisi: 'mulus' },
    { a: 'bone', b: 'soppeng', km: 68, tol: 0, jalan: 'Jl. Poros Watampone–Lappariaja–Watansoppeng', kondisi: 'mulus' },
    { a: 'soppeng', b: 'wajo', km: 44, tol: 0, jalan: 'Jl. Poros Watansoppeng–Cabenge–Sengkang (Wajo)', kondisi: 'mulus' },
    { a: 'bone', b: 'wajo', km: 82, tol: 0, jalan: 'Jl. Poros Watampone–Pompanua–Sengkang (Wajo)', kondisi: 'mulus' },
    { a: 'parepare', b: 'sidrap', km: 32, tol: 0, jalan: 'Jl. Poros Parepare–Pangkajene Sidrap', kondisi: 'mulus' },
    { a: 'sidrap', b: 'wajo', km: 54, tol: 0, jalan: 'Jl. Poros Sidrap–Rappang–Sengkang (Wajo)', kondisi: 'mulus' },
    { a: 'parepare', b: 'pinrang', km: 28, tol: 0, jalan: 'Jl. Trans-Sulawesi Parepare–Pinrang', kondisi: 'mulus' },
    /* === JARINGAN JALAN SULAWESI BARAT (6 Kabupaten · Trans-Sulawesi Barat) === */
    { a: 'pinrang', b: 'polewalimandar', km: 68, tol: 0, jalan: 'Jl. Trans-Sulawesi Barat Pinrang–Binuang–Polewali Mandar', kondisi: 'mulus' },
    { a: 'polewalimandar', b: 'mamasa', km: 82, tol: 0, jalan: 'Jl. Poros Polewali–Sumarorong–Kota Mamasa', kondisi: 'bukit' },
    { a: 'mamasa', b: 'tanatoraja', km: 74, tol: 0, jalan: 'Jalur Pegunungan Mamasa–Nosu–Makale (Tana Toraja)', kondisi: 'bukit' },
    { a: 'polewalimandar', b: 'majene', km: 54, tol: 0, jalan: 'Jl. Trans-Sulawesi Barat Polewali–Wonomulyo–Majene', kondisi: 'mulus' },
    { a: 'majene', b: 'mamuju', km: 136, tol: 0, jalan: 'Jl. Trans-Sulawesi Barat Majene–Malunda–Tapalang–Mamuju', kondisi: 'bergelombang' },
    { a: 'mamuju', b: 'mamujutengah', km: 118, tol: 0, jalan: 'Jl. Trans-Sulawesi Barat Mamuju–Kalukku–Tobadak (Mamuju Tengah)', kondisi: 'mulus' },
    { a: 'mamujutengah', b: 'pasangkayu', km: 108, tol: 0, jalan: 'Jl. Trans-Sulawesi Barat Tobadak–Sarudu–Pasangkayu', kondisi: 'mulus' },
    { a: 'sidrap', b: 'enrekang', km: 48, tol: 0, jalan: 'Jl. Poros Rappang–Cakke–Enrekang', kondisi: 'bukit' },
    { a: 'enrekang', b: 'tanatoraja', km: 68, tol: 0, jalan: 'Jl. Poros Enrekang–Buntu Kabobong–Makale (Tana Toraja)', kondisi: 'bukit' },
    { a: 'tanatoraja', b: 'torajautara', km: 18, tol: 0, jalan: 'Jl. Poros Makale–Rantepao (Toraja Utara)', kondisi: 'kota' },
    { a: 'torajautara', b: 'palopo', km: 58, tol: 0, jalan: 'Jl. Poros Puncak Rantepao–Battang–Kota Palopo', kondisi: 'bukit' },
    { a: 'wajo', b: 'luwu', km: 118, tol: 0, jalan: 'Jl. Poros Teluk Bone Sengkang–Siwa–Belopa (Luwu)', kondisi: 'mulus' },
    { a: 'luwu', b: 'palopo', km: 62, tol: 0, jalan: 'Jl. Poros Belopa–Kota Palopo', kondisi: 'mulus' },
    { a: 'palopo', b: 'luwuutara', km: 64, tol: 0, jalan: 'Jl. Trans-Sulawesi Palopo–Masamba (Luwu Utara)', kondisi: 'mulus' },
    { a: 'luwuutara', b: 'luwutimur', km: 112, tol: 0, jalan: 'Jl. Trans-Sulawesi Masamba–Mangkutana–Malili (Luwu Timur)', kondisi: 'bukit' },
    { a: 'luwutimur', b: 'poso', km: 215, tol: 0, jalan: 'Jl. Trans-Sulawesi Tengah Pendolo–Tentena–Poso', kondisi: 'bukit' },
    /* === JARINGAN JALAN & PENYEBERANGAN SULAWESI TENGGARA (17 Kab/Kota) === */
    { a: 'luwutimur', b: 'kolakautara', km: 145, tol: 0, jalan: 'Jl. Trans-Sulawesi Tenggara Malili–Tolala–Lasusua (Kolaka Utara)', kondisi: 'bukit' },
    { a: 'kolakautara', b: 'kolaka', km: 135, tol: 0, jalan: 'Jl. Trans-Sulawesi Lasusua–Wolo–Kolaka', kondisi: 'bergelombang' },
    { a: 'kolaka', b: 'kolakatimur', km: 62, tol: 0, jalan: 'Jl. Trans-Sulawesi Kolaka–Rate-Rate–Tirawuta (Kolaka Timur)', kondisi: 'mulus' },
    { a: 'kolakatimur', b: 'konawe', km: 58, tol: 0, jalan: 'Jl. Trans-Sulawesi Tirawuta–Lambuya–Unaaha (Konawe)', kondisi: 'mulus' },
    { a: 'konawe', b: 'kendari', km: 68, tol: 0, jalan: 'Jl. Poros Unaaha–Pondidaha–Kota Kendari', kondisi: 'mulus' },
    { a: 'kendari', b: 'konaweutara', km: 98, tol: 0, jalan: 'Jl. Trans-Sulawesi Kendari–Motui–Wanggudu (Konawe Utara)', kondisi: 'bergelombang' },
    { a: 'konawe', b: 'konaweutara', km: 86, tol: 0, jalan: 'Jl. Poros Unaaha–Asera–Wanggudu (Konawe Utara)', kondisi: 'bukit' },
    { a: 'kendari', b: 'konaweselatan', km: 64, tol: 0, jalan: 'Jl. Poros Kendari–Ranomeeto–Andoolo (Konawe Selatan)', kondisi: 'mulus' },
    { a: 'kolaka', b: 'bombana', km: 142, tol: 0, jalan: 'Jl. Poros Pomalaa–Boepinang–Kasipute (Bombana)', kondisi: 'bergelombang' },
    { a: 'konaweselatan', b: 'bombana', km: 118, tol: 0, jalan: 'Jl. Poros Andoolo–Tinanggea–Kasipute (Bombana)', kondisi: 'mulus' },
    { a: 'kendari', b: 'konawekepulauan', km: 42, tol: 0, laut: true, jam: 2.5, kapalMobil: 390000, kapalOrang: 45000, jalan: 'Feri ASDP Pelabuhan Nusantara Kendari – Langara (Pulau Wawonii)', kondisi: 'mulus' },
    { a: 'konaweselatan', b: 'muna', km: 32, tol: 0, laut: true, jam: 1.5, kapalMobil: 320000, kapalOrang: 35000, jalan: 'Feri ASDP Torobulu (Konawe Selatan) – Tampo (Pulau Muna)', kondisi: 'mulus' },
    { a: 'muna', b: 'munabarat', km: 36, tol: 0, jalan: 'Jl. Poros Raha–Lombe–Laworo (Muna Barat)', kondisi: 'mulus' },
    { a: 'muna', b: 'butonutara', km: 34, tol: 0, laut: true, jam: 1.5, kapalMobil: 340000, kapalOrang: 40000, jalan: 'Feri ASDP Raha/Pure (Muna) – Labuan/Buranga (Buton Utara)', kondisi: 'mulus' },
    { a: 'muna', b: 'butontengah', km: 68, tol: 0, jalan: 'Jl. Poros Raha–Wakorumba Selatan–Lombe–Labungkari (Buton Tengah)', kondisi: 'bergelombang' },
    { a: 'bombana', b: 'butontengah', km: 72, tol: 0, laut: true, jam: 3.5, kapalMobil: 460000, kapalOrang: 60000, jalan: 'Feri ASDP Kasipute/Dongkala (Bombana) – Mawasangka (Buton Tengah)', kondisi: 'mulus' },
    { a: 'butontengah', b: 'baubau', km: 18, tol: 0, laut: true, jam: 0.7, kapalMobil: 220000, kapalOrang: 25000, jalan: 'Feri ASDP Wamengkoli/Tolandona (Buton Tengah) – Kota Baubau', kondisi: 'mulus' },
    { a: 'baubau', b: 'buton', km: 54, tol: 0, jalan: 'Jl. Poros Baubau–Kaisabu–Pasarwajo (Buton)', kondisi: 'bukit' },
    { a: 'baubau', b: 'butonselatan', km: 28, tol: 0, jalan: 'Jl. Poros Baubau–Batauga (Buton Selatan)', kondisi: 'mulus' },
    { a: 'buton', b: 'butonutara', km: 138, tol: 0, jalan: 'Jl. Trans-Pulau Buton Pasarwajo–Lasalimu–Kulisusu/Buranga (Buton Utara)', kondisi: 'bukit' },
    { a: 'baubau', b: 'wakatobi', km: 115, tol: 0, laut: true, jam: 5.5, kapalMobil: 690000, kapalOrang: 120000, jalan: 'Feri ASDP / Kapal Cepat Pelabuhan Murhum Baubau – Wanci (Wangi-Wangi, Wakatobi)', kondisi: 'mulus' },
    { a: 'buton', b: 'wakatobi', km: 68, tol: 0, laut: true, jam: 3.5, kapalMobil: 520000, kapalOrang: 85000, jalan: 'Feri ASDP Kamaru (Buton) – Wanci (Wangi-Wangi, Wakatobi)', kondisi: 'mulus' },
    /* === JARINGAN JALAN & PENYEBERANGAN SULAWESI TENGAH (13 Kab/Kota) === */
    { a: 'pasangkayu', b: 'donggala', km: 82, tol: 0, jalan: 'Jl. Trans-Sulawesi Pasangkayu–Donggala', kondisi: 'bergelombang' },
    { a: 'donggala', b: 'palu', km: 34, tol: 0, jalan: 'Jl. Poros Donggala–Teluk Palu–Kota Palu', kondisi: 'mulus' },
    { a: 'parepare', b: 'donggala', km: 560, tol: 0, laut: true, jam: 18.0, kapalMobil: 1450000, kapalOrang: 280000, jalan: 'Kapal Ro-Ro Pelabuhan Parepare – Pelabuhan Pantoloan/Donggala (Teluk Palu)' },
    { a: 'palu', b: 'sigi', km: 22, tol: 0, jalan: 'Jl. Poros Palu–Sigi Biromaru', kondisi: 'kota' },
    { a: 'palu', b: 'parigimoutong', km: 82, tol: 0, jalan: 'Jl. Trans-Sulawesi Kebun Kopi Palu–Parigi (Parigi Moutong)', kondisi: 'bukit' },
    { a: 'donggala', b: 'tolitoli', km: 365, tol: 0, jalan: 'Jl. Trans-Sulawesi Barat Tambu–Dampelas–Toli-Toli', kondisi: 'bergelombang' },
    { a: 'tolitoli', b: 'buol', km: 155, tol: 0, jalan: 'Jl. Trans-Sulawesi Toli-Toli–Leok (Buol)', kondisi: 'bukit' },
    { a: 'buol', b: 'parigimoutong', km: 195, tol: 0, jalan: 'Jl. Lintas Moutong–Buol', kondisi: 'bukit' },
    { a: 'parigimoutong', b: 'poso', km: 148, tol: 0, jalan: 'Jl. Trans-Sulawesi Parigi–Sausu–Poso', kondisi: 'mulus' },
    { a: 'sigi', b: 'poso', km: 158, tol: 0, jalan: 'Jl. Poros Palolo–Lembah Napu–Poso', kondisi: 'bukit' },
    { a: 'poso', b: 'tojounauna', km: 152, tol: 0, jalan: 'Jl. Trans-Sulawesi Poso–Ampana (Tojo Una-Una)', kondisi: 'mulus' },
    { a: 'tojounauna', b: 'banggai', km: 235, tol: 0, jalan: 'Jl. Trans-Sulawesi Ampana–Bunta–Luwuk (Banggai)', kondisi: 'bukit' },
    { a: 'banggai', b: 'banggaikepulauan', km: 45, tol: 0, laut: true, jam: 2.5, kapalMobil: 420000, kapalOrang: 55000, jalan: 'Feri ASDP Luwuk (Banggai) – Salakan (Pulau Peleng, Banggai Kepulauan)', kondisi: 'mulus' },
    { a: 'banggaikepulauan', b: 'banggailaut', km: 38, tol: 0, laut: true, jam: 2.0, kapalMobil: 360000, kapalOrang: 45000, jalan: 'Feri ASDP / Kapal Penyeberangan Salakan – Banggai (Banggai Laut)', kondisi: 'mulus' },
    { a: 'banggai', b: 'morowaliutara', km: 275, tol: 0, jalan: 'Jl. Poros Luwuk–Toili–Kolonodale (Morowali Utara)', kondisi: 'bergelombang' },
    { a: 'poso', b: 'morowaliutara', km: 220, tol: 0, jalan: 'Jl. Trans-Sulawesi Poso–Tentena–Kolonodale (Morowali Utara)', kondisi: 'bukit' },
    { a: 'morowaliutara', b: 'morowali', km: 145, tol: 0, jalan: 'Jl. Trans-Sulawesi Kolonodale–Bungku (Morowali)', kondisi: 'bergelombang' },
    { a: 'morowali', b: 'konaweutara', km: 175, tol: 0, jalan: 'Jl. Trans-Sulawesi Bungku–Bahodopi–Wanggudu (Konawe Utara, Sultra)', kondisi: 'bergelombang' },
    /* === JARINGAN JALAN & PENYEBERANGAN GORONTALO (6 Kab/Kota) === */
    { a: 'buol', b: 'gorontaloutara', km: 155, tol: 0, jalan: 'Jl. Trans-Sulawesi Buol–Tolinggula–Kwandang (Gorontalo Utara)', kondisi: 'bukit' },
    { a: 'parigimoutong', b: 'pohuwato', km: 155, tol: 0, jalan: 'Jl. Trans-Sulawesi Moutong–Marisa (Pohuwato)', kondisi: 'mulus' },
    { a: 'pohuwato', b: 'boalemo', km: 88, tol: 0, jalan: 'Jl. Trans-Sulawesi Marisa–Tilamuta (Boalemo)', kondisi: 'mulus' },
    { a: 'boalemo', b: 'kabgorontalo', km: 94, tol: 0, jalan: 'Jl. Trans-Sulawesi Tilamuta–Isimu–Limboto (Kab. Gorontalo)', kondisi: 'mulus' },
    { a: 'kabgorontalo', b: 'gorontalo', km: 18, tol: 0, jalan: 'Jl. Poros Limboto–Kota Gorontalo', kondisi: 'kota' },
    { a: 'kabgorontalo', b: 'gorontaloutara', km: 48, tol: 0, jalan: 'Jl. Poros Isimu–Kwandang (Gorontalo Utara)', kondisi: 'bukit' },
    { a: 'gorontalo', b: 'bonebolango', km: 16, tol: 0, jalan: 'Jl. Poros Kota Gorontalo–Suwawa (Bone Bolango)', kondisi: 'kota' },
    { a: 'gorontalo', b: 'banggai', km: 145, tol: 0, laut: true, jam: 9.0, kapalMobil: 890000, kapalOrang: 145000, jalan: 'Feri ASDP Teluk Tomini (Pelabuhan Gorontalo – Pagimana, Banggai)', kondisi: 'mulus' },
    /* === JARINGAN JALAN & PENYEBERANGAN SULAWESI UTARA (15 Kab/Kota) === */
    { a: 'gorontaloutara', b: 'bolmut', km: 82, tol: 0, jalan: 'Jl. Trans-Sulawesi Utara Kwandang–Boroko (Bolmut)', kondisi: 'mulus' },
    { a: 'bolmut', b: 'bolmong', km: 115, tol: 0, jalan: 'Jl. Trans-Sulawesi Utara Boroko–Lolak (Bolmong)', kondisi: 'mulus' },
    { a: 'bonebolango', b: 'bolsel', km: 135, tol: 0, jalan: 'Jl. Trans-Sulawesi Selatan Suwawa–Molibagu (Bolsel)', kondisi: 'bukit' },
    { a: 'bolsel', b: 'kotamobagu', km: 72, tol: 0, jalan: 'Jl. Poros Molibagu–Kotamobagu', kondisi: 'bukit' },
    { a: 'bolmong', b: 'kotamobagu', km: 42, tol: 0, jalan: 'Jl. Poros Lolak–Kotamobagu', kondisi: 'mulus' },
    { a: 'kotamobagu', b: 'boltim', km: 45, tol: 0, jalan: 'Jl. Poros Kotamobagu–Tutuyan (Boltim)', kondisi: 'bukit' },
    { a: 'kotamobagu', b: 'minahasaselatan', km: 108, tol: 0, jalan: 'Jl. Trans-Sulawesi Kotamobagu–Amurang (Minsel)', kondisi: 'bukit' },
    { a: 'boltim', b: 'minahasatenggara', km: 88, tol: 0, jalan: 'Jl. Pesisir Selatan Tutuyan–Belang–Ratahan (Mitra)', kondisi: 'bergelombang' },
    { a: 'minahasaselatan', b: 'manado', km: 64, tol: 0, jalan: 'Jl. Trans-Sulawesi Amurang–Tanawangko–Manado', kondisi: 'mulus' },
    { a: 'minahasaselatan', b: 'tomohon', km: 46, tol: 0, jalan: 'Jl. Poros Amurang–Kawangkoan–Tomohon', kondisi: 'bukit' },
    { a: 'minahasatenggara', b: 'minahasa', km: 44, tol: 0, jalan: 'Jl. Poros Ratahan–Langowan–Tondano (Minahasa)', kondisi: 'bukit' },
    { a: 'tomohon', b: 'minahasa', km: 14, tol: 0, jalan: 'Jl. Poros Tomohon–Tondano', kondisi: 'bukit' },
    { a: 'manado', b: 'tomohon', km: 24, tol: 0, jalan: 'Jl. Raya Manado–Tomohon', kondisi: 'bukit' },
    { a: 'manado', b: 'minahasautara', km: 22, tol: 16000, jalan: 'Tol Manado–Airmadidi (Minahasa Utara)', kondisi: 'tol' },
    { a: 'minahasautara', b: 'bitung', km: 24, tol: 18000, jalan: 'Tol Airmadidi–Pelabuhan Bitung', kondisi: 'tol' },
    { a: 'minahasa', b: 'bitung', km: 38, tol: 0, jalan: 'Jl. Poros Tondano–Kauditan–Bitung', kondisi: 'bukit' },
    { a: 'manado', b: 'sitaro', km: 125, tol: 0, laut: true, jam: 4.5, kapalMobil: 680000, kapalOrang: 125000, jalan: 'Feri ASDP / Kapal Cepat Pelabuhan Manado – Siau/Tagulandang (Sitaro)', kondisi: 'mulus' },
    { a: 'sitaro', b: 'sangihe', km: 98, tol: 0, laut: true, jam: 4.0, kapalMobil: 620000, kapalOrang: 110000, jalan: 'Feri ASDP Siau (Sitaro) – Tahuna (Kep. Sangihe)', kondisi: 'mulus' },
    { a: 'sangihe', b: 'talaud', km: 155, tol: 0, laut: true, jam: 6.5, kapalMobil: 780000, kapalOrang: 145000, jalan: 'Feri ASDP Tahuna (Sangihe) – Melonguane (Kep. Talaud)', kondisi: 'mulus' },
    { a: 'bitung', b: 'talaud', km: 340, tol: 0, laut: true, jam: 14.0, kapalMobil: 1150000, kapalOrang: 215000, jalan: 'Kapal Ro-Ro Pelabuhan Bitung – Melonguane/Lirung (Kep. Talaud)', kondisi: 'mulus' },
    { a: 'merak', b: 'serang', km: 42, tol: 25000, jalan: 'Tol Tangerang–Merak (Merak–Serang)', kondisi: 'tol' },
    { a: 'serang', b: 'jakarta', km: 85, tol: 55000, jalan: 'Tol Tangerang–Merak (Serang–Jakarta)', kondisi: 'tol' },
    { a: 'siak', b: 'tanjungpinang', km: 195, tol: 0, laut: true, jam: 6.5, kapalMobil: 880000, kapalOrang: 175000, jalan: 'Feri Ro-Ro ASDP Tanjung Buton (Siak) – Batam/Tanjung Pinang (Kepri)', kondisi: 'mulus' },
    { a: 'meranti', b: 'karimun', km: 72, tol: 0, laut: true, jam: 2.2, kapalMobil: 0, kapalOrang: 135000, jalan: 'Feri Cepat Selatpanjang (Meranti) – Tanjung Balai Karimun', kondisi: 'mulus' },
    { a: 'karimun', b: 'batam', km: 58, tol: 0, laut: true, jam: 1.8, kapalMobil: 420000, kapalOrang: 115000, jalan: 'Feri Sekupang/Punggur (Batam) – Tanjung Balai Karimun', kondisi: 'mulus' },
    { a: 'batam', b: 'bintan', km: 28, tol: 0, laut: true, jam: 1.0, kapalMobil: 310000, kapalOrang: 55000, jalan: 'Feri Ro-Ro ASDP Telaga Punggur (Batam) – Tanjung Uban (Bintan)', kondisi: 'mulus' },
    { a: 'bintan', b: 'tanjungpinang', km: 32, tol: 0, jalan: 'Jl. Lintas Barat Pulau Bintan (Bandar Seri Bentan–Tanjungpinang)', kondisi: 'mulus' },
    { a: 'batam', b: 'tanjungpinang', km: 46, tol: 0, laut: true, jam: 1.2, kapalMobil: 0, kapalOrang: 80000, jalan: 'Feri Cepat Telaga Punggur (Batam) – Sri Bintan Pura (Tanjungpinang)', kondisi: 'mulus' },
    { a: 'tanjungpinang', b: 'lingga', km: 135, tol: 0, laut: true, jam: 4.5, kapalMobil: 0, kapalOrang: 195000, jalan: 'Feri Cepat Sri Bintan Pura (Tanjungpinang) – Jagoh/Daik Lingga', kondisi: 'mulus' },
    { a: 'lingga', b: 'inhil', km: 145, tol: 0, laut: true, jam: 5.0, kapalMobil: 650000, kapalOrang: 165000, jalan: 'Feri Ro-Ro Dabo Singkep (Lingga) – Kuala Enok/Tembilahan (Riau)', kondisi: 'mulus' },
    { a: 'bintan', b: 'anambas', km: 215, tol: 0, laut: true, jam: 8.5, kapalMobil: 0, kapalOrang: 265000, jalan: 'Kapal Cepat / Pelni Kijang (Bintan) – Tarempa (Anambas)', kondisi: 'mulus' },
    { a: 'anambas', b: 'natuna', km: 245, tol: 0, laut: true, jam: 10.0, kapalMobil: 0, kapalOrang: 240000, jalan: 'Kapal Pelni / Sabuk Nusantara Tarempa (Anambas) – Ranai (Natuna)', kondisi: 'mulus' },
    { a: 'tanjungpinang', b: 'natuna', km: 440, tol: 0, laut: true, jam: 18.0, kapalMobil: 1350000, kapalOrang: 320000, jalan: 'Kapal Pelni KM Bukit Raya Kijang/Tanjungpinang – Ranai (Natuna)', kondisi: 'mulus' },
    { a: 'meranti', b: 'tanjungpinang', km: 165, tol: 0, laut: true, jam: 5.5, kapalMobil: 0, kapalOrang: 165000, jalan: 'Feri Cepat Selatpanjang (Meranti) – Tanjung Balai Karimun – Tanjung Pinang', kondisi: 'mulus' },
    { a: 'dumai', b: 'tanjungpinang', km: 245, tol: 0, laut: true, jam: 7.5, kapalMobil: 0, kapalOrang: 210000, jalan: 'Feri Dumai – Bengkalis – Selatpanjang – Kepri', kondisi: 'mulus' },
    { a: 'palembang', b: 'tanjungpinang', km: 490, tol: 0, laut: true, jam: 14, kapalMobil: 1250000, kapalOrang: 260000, jalan: 'Feri Laut Palembang–Tanjung Pinang', kondisi: 'mulus' },
    { a: 'palembang', b: 'pangkalpinang', km: 215, tol: 0, laut: true, jam: 6, kapalMobil: 680000, kapalOrang: 145000, jalan: 'Feri ASDP Tanjung Api-Api–Muntok–Pangkalpinang', kondisi: 'mulus' },
    { a: 'manado', b: 'sofifi', km: 320, tol: 0, laut: true, jam: 10, kapalMobil: 1100000, kapalOrang: 220000, jalan: 'Feri Laut Maluku (Bitung–Ternate/Sofifi)', kondisi: 'mulus' },
    { a: 'ambon', b: 'sofifi', km: 510, tol: 0, laut: true, jam: 15, kapalMobil: 1350000, kapalOrang: 270000, jalan: 'Kapal Ro-Ro Ambon–Sofifi', kondisi: 'mulus' },
    /* === JARINGAN JALAN & PELAYARAN MALUKU UTARA (10 Kab/Kota) === */
    { a: 'manado', b: 'ternate', km: 295, tol: 0, laut: true, jam: 9.5, kapalMobil: 1050000, kapalOrang: 210000, jalan: 'Kapal Pelni / Ro-Ro Bitung/Manado – Pelabuhan Ahmad Yani Ternate', kondisi: 'mulus' },
    { a: 'ternate', b: 'sofifi', km: 18, tol: 0, laut: true, jam: 0.7, kapalMobil: 220000, kapalOrang: 30000, jalan: 'Feri ASDP / Speedboat Bastiong (Ternate) – Rum/Sofifi (Tidore Kep.)', kondisi: 'mulus' },
    { a: 'ternate', b: 'halmaherabarat', km: 28, tol: 0, laut: true, jam: 1.0, kapalMobil: 260000, kapalOrang: 40000, jalan: 'Feri ASDP / Speedboat Bastiong (Ternate) – Jailolo (Halmahera Barat)', kondisi: 'mulus' },
    { a: 'sofifi', b: 'halmaherabarat', km: 58, tol: 0, jalan: 'Jl. Trans-Halmahera Sofifi–Sidangoli–Jailolo (Halmahera Barat)', kondisi: 'mulus' },
    { a: 'sofifi', b: 'halmaherautara', km: 165, tol: 0, jalan: 'Jl. Trans-Halmahera Sofifi–Kao–Tobelo (Halmahera Utara)', kondisi: 'bukit' },
    { a: 'halmaherautara', b: 'halmaheratimur', km: 145, tol: 0, jalan: 'Jl. Trans-Halmahera Tobelo–Subaim–Maba (Halmahera Timur)', kondisi: 'bukit' },
    { a: 'sofifi', b: 'halmaheratengah', km: 125, tol: 0, jalan: 'Jl. Trans-Halmahera Sofifi–Ekor–Weda (Halmahera Tengah)', kondisi: 'bukit' },
    { a: 'halmaheratengah', b: 'halmaheratimur', km: 115, tol: 0, jalan: 'Jl. Lintas Weda–Lelilef–Maba (Halmahera Timur)', kondisi: 'bergelombang' },
    { a: 'sofifi', b: 'halmaheraselatan', km: 185, tol: 0, laut: true, jam: 6.5, kapalMobil: 720000, kapalOrang: 125000, jalan: 'Jl. Trans-Halmahera Sofifi–Saketa + Feri ASDP Babang/Labuha (Bacan, Halsel)', kondisi: 'mulus' },
    { a: 'ternate', b: 'halmaheraselatan', km: 145, tol: 0, laut: true, jam: 5.5, kapalMobil: 680000, kapalOrang: 115000, jalan: 'Feri ASDP / Kapal Cepat Bastiong (Ternate) – Babang (Bacan, Halsel)', kondisi: 'mulus' },
    { a: 'halmaherautara', b: 'morotai', km: 48, tol: 0, laut: true, jam: 2.0, kapalMobil: 390000, kapalOrang: 65000, jalan: 'Feri ASDP / Speedboat Tobelo (Halut) – Daruba (Pulau Morotai)', kondisi: 'mulus' },
    { a: 'ternate', b: 'sula', km: 310, tol: 0, laut: true, jam: 13.0, kapalMobil: 1050000, kapalOrang: 195000, jalan: 'Kapal Pelni / Ro-Ro Ternate – Sanana (Kepulauan Sula)', kondisi: 'mulus' },
    { a: 'sula', b: 'taliabu', km: 125, tol: 0, laut: true, jam: 5.5, kapalMobil: 640000, kapalOrang: 110000, jalan: 'Feri ASDP / Kapal Penyeberangan Sanana (Sula) – Bobong (Pulau Taliabu)', kondisi: 'mulus' },
    { a: 'taliabu', b: 'banggailaut', km: 145, tol: 0, laut: true, jam: 6.5, kapalMobil: 690000, kapalOrang: 125000, jalan: 'Kapal Perintis / ASDP Bobong (Taliabu, Malut) – Banggai (Banggai Laut, Sulteng)', kondisi: 'mulus' },
    { a: 'halmaheratengah', b: 'sorong', km: 380, tol: 0, laut: true, jam: 14.0, kapalMobil: 1180000, kapalOrang: 225000, jalan: 'Kapal Ro-Ro Weda/Patani (Halteng) – Pelabuhan Sorong (Papua Barat Daya)', kondisi: 'mulus' },
    { a: 'makassar', b: 'ambon', km: 950, tol: 0, laut: true, jam: 24, kapalMobil: 1900000, kapalOrang: 380000 },
    { a: 'ambon', b: 'sorong', km: 540, tol: 0, laut: true, jam: 16, kapalMobil: 1450000, kapalOrang: 280000 },
    /* === JARINGAN JALAN & PELAYARAN PROVINSI MALUKU (11 Kab/Kota) === */
    { a: 'ambon', b: 'serambarat', km: 38, tol: 0, laut: true, jam: 1.8, kapalMobil: 390000, kapalOrang: 45000, jalan: 'Feri ASDP Hunimua/Liang (Ambon) – Waipirit (Seram Bagian Barat)', kondisi: 'mulus' },
    { a: 'serambarat', b: 'malukutengah', km: 135, tol: 0, jalan: 'Jl. Trans-Seram Piru–Kairatu–Masohi (Maluku Tengah)', kondisi: 'bukit' },
    { a: 'malukutengah', b: 'seramtimur', km: 245, tol: 0, jalan: 'Jl. Trans-Seram Masohi–Wahai–Bula (Seram Bagian Timur)', kondisi: 'bergelombang' },
    { a: 'ambon', b: 'buru', km: 165, tol: 0, laut: true, jam: 8.5, kapalMobil: 850000, kapalOrang: 135000, jalan: 'Feri ASDP Galala (Ambon) – Namlea (Pulau Buru)', kondisi: 'mulus' },
    { a: 'buru', b: 'buruselatan', km: 115, tol: 0, jalan: 'Jl. Lintas Pulau Buru Namlea–Waeapo–Namrole (Buru Selatan)', kondisi: 'bukit' },
    { a: 'ambon', b: 'malukubaratdaya', km: 485, tol: 0, laut: true, jam: 18.0, kapalMobil: 1350000, kapalOrang: 245000, jalan: 'Kapal Sabuk Nusantara / ASDP Ambon – Tiakur (Pulau Moa, MBD)', kondisi: 'mulus' },
    { a: 'ambon', b: 'tual', km: 540, tol: 0, laut: true, jam: 19.0, kapalMobil: 1450000, kapalOrang: 265000, jalan: 'Kapal Pelni / Ro-Ro Pelabuhan Yos Sudarso Ambon – Banda Neira – Kota Tual', kondisi: 'mulus' },
    { a: 'tual', b: 'malukutenggara', km: 12, tol: 0, jalan: 'Jembatan & Jl. Poros Kota Tual – Langgur (Kep. Kei, Maluku Tenggara)', kondisi: 'kota' },
    { a: 'malukutenggara', b: 'aru', km: 165, tol: 0, laut: true, jam: 7.5, kapalMobil: 780000, kapalOrang: 145000, jalan: 'Feri ASDP / Kapal Cepat Langgur (Kei) – Dobo (Kepulauan Aru)', kondisi: 'mulus' },
    { a: 'tual', b: 'tanimbar', km: 310, tol: 0, laut: true, jam: 13.0, kapalMobil: 1050000, kapalOrang: 195000, jalan: 'Kapal Pelni / ASDP Kota Tual – Saumlaki (Kepulauan Tanimbar)', kondisi: 'mulus' },
    { a: 'tanimbar', b: 'malukubaratdaya', km: 385, tol: 0, laut: true, jam: 15.0, kapalMobil: 1150000, kapalOrang: 210000, jalan: 'Kapal Sabuk Nusantara Saumlaki (Tanimbar) – Tiakur (MBD)', kondisi: 'mulus' },
    { a: 'seramtimur', b: 'tual', km: 315, tol: 0, laut: true, jam: 13.5, kapalMobil: 980000, kapalOrang: 185000, jalan: 'Kapal ASDP / Perintis Bula–Geser (SBT) – Kota Tual', kondisi: 'mulus' },
    /* === JARINGAN JALAN & PELAYARAN PAPUA BARAT DAYA & PAPUA BARAT (13 Kab/Kota) === */
    { a: 'sorong', b: 'kabsorong', km: 24, tol: 0, jalan: 'Jl. Poros Kota Sorong–Aimas (Kab. Sorong)', kondisi: 'kota' },
    { a: 'sorong', b: 'rajaampat', km: 48, tol: 0, laut: true, jam: 2.0, kapalMobil: 450000, kapalOrang: 120000, jalan: 'Feri ASDP / Kapal Cepat Pelabuhan Sorong – Waisai (Raja Ampat)', kondisi: 'mulus' },
    { a: 'kabsorong', b: 'sorongselatan', km: 165, tol: 0, jalan: 'Jl. Trans-Papua Aimas–Klamono–Teminabuan (Sorong Selatan)', kondisi: 'bergelombang' },
    { a: 'kabsorong', b: 'maybrat', km: 175, tol: 0, jalan: 'Jl. Trans-Papua Aimas–Kumurkek (Maybrat)', kondisi: 'bukit' },
    { a: 'sorongselatan', b: 'maybrat', km: 92, tol: 0, jalan: 'Jl. Poros Teminabuan–Ayamaru–Kumurkek (Maybrat)', kondisi: 'bukit' },
    { a: 'kabsorong', b: 'tambrauw', km: 195, tol: 0, jalan: 'Jl. Trans-Papua Sorong–Sausapor–Fef (Tambrauw)', kondisi: 'bukit' },
    { a: 'maybrat', b: 'tambrauw', km: 88, tol: 0, jalan: 'Jl. Poros Kumurkek–Fef (Tambrauw)', kondisi: 'bukit' },
    { a: 'tambrauw', b: 'manokwari', km: 185, tol: 0, jalan: 'Jl. Trans-Papua Fef–Kebar–Manokwari', kondisi: 'bergelombang' },
    { a: 'maybrat', b: 'telukbintuni', km: 210, tol: 0, jalan: 'Jl. Trans-Papua Kumurkek–Moskona–Bintuni', kondisi: 'bukit' },
    { a: 'manokwari', b: 'pegununganarfak', km: 98, tol: 0, jalan: 'Jl. Pegunungan Manokwari–Minyambouw–Anggi (Peg. Arfak)', kondisi: 'bukit' },
    { a: 'manokwari', b: 'manokwariselatan', km: 96, tol: 0, jalan: 'Jl. Trans-Papua Manokwari–Oransbari–Ransiki (Manokwari Selatan)', kondisi: 'mulus' },
    { a: 'manokwariselatan', b: 'pegununganarfak', km: 64, tol: 0, jalan: 'Jl. Poros Ransiki–Anggi (Peg. Arfak)', kondisi: 'bukit' },
    { a: 'manokwariselatan', b: 'telukbintuni', km: 145, tol: 0, jalan: 'Jl. Trans-Papua Ransiki–Bintuni', kondisi: 'bergelombang' },
    { a: 'manokwariselatan', b: 'telukwondama', km: 155, tol: 0, jalan: 'Jl. Trans-Papua Ransiki–Mameh–Wasior (Teluk Wondama)', kondisi: 'bergelombang' },
    { a: 'telukbintuni', b: 'fakfak', km: 235, tol: 0, laut: true, jam: 7.5, kapalMobil: 780000, kapalOrang: 135000, jalan: 'Feri Teluk Bintuni / Bomberay – Pelabuhan Fakfak', kondisi: 'mulus' },
    { a: 'fakfak', b: 'kaimana', km: 195, tol: 0, laut: true, jam: 7.0, kapalMobil: 720000, kapalOrang: 125000, jalan: 'Kapal Ro-Ro Pelabuhan Fakfak – Kaimana', kondisi: 'mulus' },
    { a: 'telukbintuni', b: 'kaimana', km: 215, tol: 0, jalan: 'Jl. Trans-Papua Bintuni–Babo–Kaimana', kondisi: 'bukit' },
    { a: 'telukwondama', b: 'nabire', km: 165, tol: 0, jalan: 'Jl. Trans-Papua Wasior (Teluk Wondama)–Nabire', kondisi: 'bergelombang' },
    { a: 'kaimana', b: 'nabire', km: 225, tol: 0, jalan: 'Jl. Trans-Papua Kaimana–Kwatisore–Nabire', kondisi: 'bukit' },
    { a: 'nabire', b: 'jayapura', km: 540, tol: 0, laut: true, jam: 16, kapalMobil: 1450000, kapalOrang: 290000, jalan: 'Kapal Ro-Ro Nabire–Jayapura', kondisi: 'mulus' },
    { a: 'nabire', b: 'wamena', km: 380, tol: 0, jalan: 'Trans-Papua Pegunungan (Nabire–Enarotali–Wamena)', kondisi: 'tanah' },
    { a: 'jayapura', b: 'wamena', km: 575, tol: 0, jalan: 'Trans-Papua (Jayapura–Yalimo–Wamena)', kondisi: 'rusak' },
    { a: 'jayapura', b: 'merauke', km: 760, tol: 0, laut: true, jam: 20, kapalMobil: 1750000, kapalOrang: 350000, jalan: 'Kapal Pelni/Ro-Ro Jayapura–Merauke', kondisi: 'mulus' },
    { a: 'nabire', b: 'merauke', km: 820, tol: 0, laut: true, jam: 22, kapalMobil: 1850000, kapalOrang: 370000, jalan: 'Kapal Ro-Ro Nabire–Timika–Merauke', kondisi: 'mulus' },
    { a: 'sorong', b: 'jayapura', km: 980, tol: 0, laut: true, jam: 24, kapalMobil: 2100000, kapalOrang: 420000 },
    /* === JARINGAN JALAN & PELAYARAN PROVINSI PAPUA & PAPUA TENGAH (17 Kab/Kota) === */
    { a: 'jayapura', b: 'kabjayapura', km: 36, tol: 0, jalan: 'Jl. Raya Jayapura–Abepura–Sentani (Kab. Jayapura)', kondisi: 'mulus' },
    { a: 'jayapura', b: 'keerom', km: 58, tol: 0, jalan: 'Jl. Trans-Papua Jayapura–Arso (Keerom)', kondisi: 'mulus' },
    { a: 'kabjayapura', b: 'keerom', km: 62, tol: 0, jalan: 'Jl. Poros Sentani–Genyem–Arso (Keerom)', kondisi: 'bergelombang' },
    { a: 'kabjayapura', b: 'sarmi', km: 285, tol: 0, jalan: 'Jl. Trans-Papua Sentani–Bonggo–Sarmi', kondisi: 'bergelombang' },
    { a: 'sarmi', b: 'mamberamoraya', km: 145, tol: 0, jalan: 'Jl. Trans-Papua Sarmi–Burmeso (Mamberamo Raya)', kondisi: 'tanah' },
    { a: 'mamberamoraya', b: 'waropen', km: 165, tol: 0, jalan: 'Jalur Pesisir Mamberamo–Botawa (Waropen)', kondisi: 'tanah' },
    { a: 'waropen', b: 'nabire', km: 190, tol: 0, jalan: 'Jl. Trans-Papua Waropen–Napan–Nabire', kondisi: 'bergelombang' },
    { a: 'jayapura', b: 'biaknumfor', km: 495, tol: 0, laut: true, jam: 14, kapalMobil: 1380000, kapalOrang: 270000, jalan: 'Kapal Pelni / Ro-Ro Jayapura–Biak', kondisi: 'mulus' },
    { a: 'sarmi', b: 'biaknumfor', km: 240, tol: 0, laut: true, jam: 7.5, kapalMobil: 780000, kapalOrang: 145000, jalan: 'Kapal Ro-Ro Sarmi–Biak', kondisi: 'mulus' },
    { a: 'biaknumfor', b: 'supiori', km: 72, tol: 0, jalan: 'Jl. Poros Biak–Sorendiweri (Jembatan Supiori)', kondisi: 'mulus' },
    { a: 'biaknumfor', b: 'kepulauanyapen', km: 135, tol: 0, laut: true, jam: 4.5, kapalMobil: 540000, kapalOrang: 95000, jalan: 'Feri ASDP Biak–Serui (Kep. Yapen)', kondisi: 'mulus' },
    { a: 'kepulauanyapen', b: 'waropen', km: 78, tol: 0, laut: true, jam: 3.0, kapalMobil: 390000, kapalOrang: 70000, jalan: 'Feri ASDP Serui–Waren/Botawa (Waropen)', kondisi: 'mulus' },
    { a: 'kepulauanyapen', b: 'nabire', km: 185, tol: 0, laut: true, jam: 6.0, kapalMobil: 680000, kapalOrang: 120000, jalan: 'Kapal Ro-Ro Serui–Pelabuhan Nabire', kondisi: 'mulus' },
    { a: 'nabire', b: 'dogiyai', km: 135, tol: 0, jalan: 'Jl. Trans-Papua Nabire–Moanemani/Kigamani (Dogiyai)', kondisi: 'bukit' },
    { a: 'dogiyai', b: 'deiyai', km: 44, tol: 0, jalan: 'Jl. Trans-Papua Kigamani–Waghete (Deiyai)', kondisi: 'bukit' },
    { a: 'deiyai', b: 'paniai', km: 32, tol: 0, jalan: 'Jl. Trans-Papua Waghete–Enarotali (Paniai)', kondisi: 'bukit' },
    { a: 'paniai', b: 'intanjaya', km: 118, tol: 0, jalan: 'Jalur Pegunungan Enarotali–Sugapa (Intan Jaya)', kondisi: 'tanah' },
    { a: 'paniai', b: 'mimika', km: 165, tol: 0, jalan: 'Jl. Trans-Papua Enarotali–Timika (Mimika)', kondisi: 'bukit' },
    { a: 'kaimana', b: 'mimika', km: 310, tol: 0, laut: true, jam: 9.5, kapalMobil: 940000, kapalOrang: 175000, jalan: 'Kapal Ro-Ro Kaimana–Pelabuhan Pomako (Timika)', kondisi: 'mulus' },
    { a: 'mimika', b: 'puncak', km: 130, tol: 0, jalan: 'Jalur Pegunungan Timika–Ilaga (Puncak)', kondisi: 'tanah' },
    { a: 'intanjaya', b: 'puncak', km: 95, tol: 0, jalan: 'Jalur Pegunungan Sugapa–Ilaga (Puncak)', kondisi: 'tanah' },
    { a: 'puncak', b: 'puncakjaya', km: 82, tol: 0, jalan: 'Jalur Pegunungan Ilaga–Mulia (Puncak Jaya)', kondisi: 'tanah' },
    { a: 'puncakjaya', b: 'wamena', km: 145, tol: 0, jalan: 'Jl. Trans-Papua Mulia–Tiom–Wamena', kondisi: 'bukit' },
    /* === JARINGAN JALAN & PELAYARAN PROVINSI PAPUA PEGUNUNGAN & PAPUA SELATAN (12 Kab/Kota) === */
    { a: 'wamena', b: 'lannyjaya', km: 68, tol: 0, jalan: 'Jl. Trans-Papua Wamena–Tiom (Lanny Jaya)', kondisi: 'bukit' },
    { a: 'lannyjaya', b: 'tolikara', km: 74, tol: 0, jalan: 'Jl. Poros Tiom–Karubaga (Tolikara)', kondisi: 'bukit' },
    { a: 'tolikara', b: 'puncakjaya', km: 112, tol: 0, jalan: 'Jl. Trans-Papua Karubaga–Mulia (Puncak Jaya)', kondisi: 'bukit' },
    { a: 'wamena', b: 'mamberamotengah', km: 92, tol: 0, jalan: 'Jl. Trans-Papua Wamena–Kobakma (Mamberamo Tengah)', kondisi: 'bukit' },
    { a: 'mamberamotengah', b: 'yalimo', km: 65, tol: 0, jalan: 'Jl. Poros Kobakma–Elelim (Yalimo)', kondisi: 'bukit' },
    { a: 'wamena', b: 'yalimo', km: 115, tol: 0, jalan: 'Jl. Trans-Papua Wamena–Elelim (Yalimo)', kondisi: 'bukit' },
    { a: 'yalimo', b: 'keerom', km: 285, tol: 0, jalan: 'Jl. Trans-Papua Elelim–Senggi–Arso (Keerom)', kondisi: 'tanah' },
    { a: 'wamena', b: 'nduga', km: 108, tol: 0, jalan: 'Jl. Trans-Papua Wamena–Habema–Kenyam (Nduga)', kondisi: 'tanah' },
    { a: 'wamena', b: 'yahukimo', km: 142, tol: 0, jalan: 'Jl. Trans-Papua Wamena–Kurima–Dekai (Yahukimo)', kondisi: 'tanah' },
    { a: 'yahukimo', b: 'pegununganbintang', km: 195, tol: 0, jalan: 'Jalur Pegunungan Dekai–Oksibil (Peg. Bintang)', kondisi: 'tanah' },
    { a: 'keerom', b: 'pegununganbintang', km: 270, tol: 0, jalan: 'Jl. Trans-Papua Perbatasan Waris–Oksibil (Peg. Bintang)', kondisi: 'tanah' },
    { a: 'pegununganbintang', b: 'bovendigoel', km: 210, tol: 0, jalan: 'Jl. Trans-Papua Oksibil–Tanah Merah (Boven Digoel)', kondisi: 'tanah' },
    { a: 'bovendigoel', b: 'merauke', km: 345, tol: 0, jalan: 'Jl. Trans-Papua Tanah Merah–Muting–Merauke', kondisi: 'mulus' },
    { a: 'bovendigoel', b: 'mappi', km: 165, tol: 0, jalan: 'Jl. Poros Tanah Merah–Getentiri–Kepi (Mappi)', kondisi: 'bergelombang' },
    { a: 'merauke', b: 'mappi', km: 245, tol: 0, laut: true, jam: 8.0, kapalMobil: 780000, kapalOrang: 140000, jalan: 'Kapal Sungai & Pesisir Merauke–Kepi (Mappi)', kondisi: 'mulus' },
    { a: 'mappi', b: 'asmat', km: 175, tol: 0, laut: true, jam: 6.0, kapalMobil: 640000, kapalOrang: 115000, jalan: 'Kapal Sungai & Pesisir Kepi–Agats (Asmat)', kondisi: 'mulus' },
    { a: 'asmat', b: 'mimika', km: 220, tol: 0, laut: true, jam: 7.5, kapalMobil: 760000, kapalOrang: 135000, jalan: 'Kapal Ro-Ro Agats (Asmat)–Pelabuhan Pomako (Timika)', kondisi: 'mulus' },
    { a: 'asmat', b: 'yahukimo', km: 165, tol: 0, laut: true, jam: 6.0, kapalMobil: 620000, kapalOrang: 110000, jalan: 'Kapal Sungai Asmat–Pelabuhan Logpon Dekai (Yahukimo)', kondisi: 'mulus' }
  ];
  /* 5 level kecepatan mobil: 1 (0-25), 2 (25-50), 3 (50-75), 4 (75-100), 5 (100 - top speed asli mobil) */
  var GIGI = [
    { id: 1, nama: '1', lo: 0, hi: 25, boros: 0.8 },
    { id: 2, nama: '2', lo: 25, hi: 50, boros: 0.85 },
    { id: 3, nama: '3', lo: 50, hi: 75, boros: 0.92 },
    { id: 4, nama: '4', lo: 75, hi: 100, boros: 1.0 },
    { id: 5, nama: '5', lo: 100, hi: 170, boros: 1.45, ngebut: true }
  ];
  /* 5 level kecepatan motor: 1 (0-15), 2 (15-30), 3 (30-45), 4 (45-60), 5 (60 - top speed asli motor) */
  var GIGI_MOTOR = [
    { id: 1, nama: '1', lo: 0, hi: 15, boros: 0.8 },
    { id: 2, nama: '2', lo: 15, hi: 30, boros: 0.85 },
    { id: 3, nama: '3', lo: 30, hi: 45, boros: 0.92 },
    { id: 4, nama: '4', lo: 45, hi: 60, boros: 1.0 },
    { id: 5, nama: '5', lo: 60, hi: 110, boros: 1.4, ngebut: true }
  ];
  var VMAX = { hatch: 160, mpv: 170, suv: 180, van: 185, sedan: 205, sport: 226, pikap: 135 };
  var VMAX_MOBIL = {
    granmax: 130, carry: 130, hilux: 145, l300: 130, traga: 135, triton: 145,
    calya: 160, sigra: 160, ayla: 155, agya: 160, brio: 165, airev: 100, binguoev: 130, cloudev: 150,
    xenia: 170, avanza: 170, ertiga: 170, terios: 170, rush: 170, xl7: 170, veloz: 175, xpander: 175, stargazer: 175,
    raize: 175, brv: 180, yariscross: 180, atto3: 160, hiace: 160,
    bydm6: 180, creta: 180, hrv: 180, innova: 175, zenix: 180, jimny: 145, hiluxdc: 175,
    fortuner: 185, pajerosport: 190, civicrs: 200, bydseal: 180, crv: 190, ioniq5: 185, camry: 210, gr86: 226,
    staria: 185, palisade: 195, model3: 261, bmw330i: 250,
    alphard: 180, vellfire: 185, lexuslm: 190, landcruiser: 210, porsche911: 308, mercg63: 240
  };
  var VMAX_MOTOR = {
    dazz: 90, revo: 95, mio: 95, beat: 95, 'beat-bekas': 92, gear: 100, supra: 105, 'supra-bekas': 102,
    scoopy: 95, vario: 108, mxking: 132, icon: 55, em1e: 50, alvacervo: 103, aerox: 122, aeroxalpha: 128, vario160: 122, nmax: 120, nmaxturbo: 126, pcx160: 120, pcxroadsync: 122,
    nex2: 95, address: 95, genio: 95, fazzio: 95, lexi155: 118, filano: 98, stylo160: 120, adv160: 120,
    vespa: 108, vespasprint: 110, vespagts: 135, vespa946: 112, xmax250: 145, forza250: 145,
    satriafu: 142, cb150r: 138, klx150: 115, w175: 118, crf150l: 115, wr155r: 128, gsxr150: 148,
    cbr150: 142, r15: 145, r15m: 148, mt25: 168, cbr250: 179, cbr250sp: 182, 'cbr250-bekas': 176, ninja250: 175, r25: 175, zx25r: 187, zx25rr: 192,
    rxking: 140, r6: 260, zx4rr: 220, zx6r: 265, zx10r: 299, harleysport: 220, r1m: 299, cbr1000: 299, h2: 300, s1000rr: 303, panigalev4: 308
  };
  function vmaxKendaraan(S, jenis) {
    if (jenis === 'mobil') {
      var c = S && S.mobil;
      var dasar = (c && VMAX_MOBIL[c.id]) || VMAX[(c && c.bentuk) || 'mpv'] || 170;
      var bonusMesin = (c && c.upg && c.upg.mesin) ? c.upg.mesin * 12 : 0;
      return dasar + bonusMesin;
    }
    var m = S && S.motor;
    return ((m && VMAX_MOTOR[m.id]) || 100) + ((m && m.upg && m.upg.mesin) ? m.upg.mesin * 5 : 0);
  }
  /* skor kenyamanan kendaraan (1.0 = standar, >1 = penumpang tetap mau walau tarif lebih tinggi) */
  function nyaman(k, jenis) {
    if (!k) return 1;
    if (jenis === 'mobil') {
      var bUpg = (k.upg && k.upg.mesin) ? k.upg.mesin * 0.05 : 0;
      if (k.bentuk === 'pikap') return 0.7 + bUpg;
      if (k.kelas === 'sultan') return 1.7 + bUpg;
      if (k.kelas === 'mewah') return 1.45 + bUpg;
      if (k.harga >= 300e6) return 1.3 + bUpg;
      if (k.harga >= 220e6) return 1.18 + bUpg;
      return 1.02 + bUpg;
    }
    if (k.id === 'forza250' || k.id === 'xmax250') return 1.45;
    if (k.id === 'nmax' || k.id === 'pcx160' || k.id === 'adv160' || k.id === 'vespa' || k.id === 'vespasprint') return 1.32;
    if (k.id === 'vario160' || k.id === 'stylo160' || k.id === 'lexi155' || k.id === 'filano' || k.id === 'aerox' || k.id === 'scoopy') return 1.16;
    if (k.harga >= 60e6) return 1.22;
    return 1.0;
  }
  var ISTIRAHAT = {
    menepi: { nama: 'Menepi tidur sebentar', menit: 20, biaya: 0, stamina: 22 },
    makan: { nama: 'Rumah makan', menit: 45, biaya: 40000, kenyang: 70, minum: 60, stamina: 12 },
    rehat: { nama: 'Rehat 2 jam', menit: 120, biaya: 0, stamina: 55 },
    penginapan: { nama: 'Penginapan (tidur 7 jam)', menit: 420, biaya: 250000, stamina: 100 }
  };
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(ISTIRAHAT, ['biaya'], 'harga'); /* P196: harga ikut tahun game */
  var DASAR = { perKm: 520, tetap: 25000, minimal: 50000, tambahLaut: 40000 };

  /* level kecepatan 1-4 normal (realistis); level 5 khusus Mode VVIP terbuka & tidak hujan */
  function gigiEfektif(S, jenis) {
    var gi = Math.max(1, Math.min(5, Math.round((S && S.gigiJalan) || 2)));
    var vvip = !!(S && S.vvip && S.vvip.aktif);
    var hujan = g.KK_DUNIA && g.KK_DUNIA.hujanSekarang && g.KK_DUNIA.hujanSekarang(S);
    if ((!vvip || hujan) && gi > 4) gi = 4;
    return gi;
  }
  function gigiInfo(S, jenis, id) {
    var gi = Math.max(1, Math.min(5, id || gigiEfektif(S, jenis))), t = (jenis === 'mobil' ? GIGI : GIGI_MOTOR)[gi - 1];
    var vmax = vmaxKendaraan(S, jenis);
    var lo = Math.min(t.lo, Math.max(0, vmax - 5));
    var hi = gi === 5 ? Math.max(lo + 5, vmax) : Math.min(t.hi, vmax);
    return { id: gi, nama: t.nama, lo: lo, hi: hi, mid: Math.max(8, (lo + hi) / 2), boros: t.boros * (jenis === 'mobil' ? 1.2 : 1.15), ngebut: !!t.ngebut, vmax: vmax };
  }
  function bolehKhususJalan(S) { var hujan = g.KK_DUNIA && g.KK_DUNIA.hujanSekarang && g.KK_DUNIA.hujanSekarang(S); return !!(S && S.vvip && S.vvip.aktif) && !hujan; }
  function nama(id) { return KOTA[id] ? KOTA[id].nama : id; }
  /* Precompute adjacency list & edge lookup once at load so pathfinding is O((V+E) log V) instead of O(V^2 * E) */
  var _adj = null, _ruasMap = null, _cacheJalur = {}, _cacheSemuaJalur = {};
  function pastikanGraf() {
    if (_adj) return;
    _adj = {}; _ruasMap = {};
    for (var i = 0; i < RUAS.length; i++) {
      var r = RUAS[i];
      if (!_adj[r.a]) _adj[r.a] = [];
      if (!_adj[r.b]) _adj[r.b] = [];
      _adj[r.a].push({ ke: r.b, r: r });
      _adj[r.b].push({ ke: r.a, r: r });
      var k1 = r.a + '|' + r.b, k2 = r.b + '|' + r.a;
      if (!_ruasMap[k1]) _ruasMap[k1] = r;
      if (!_ruasMap[k2]) _ruasMap[k2] = r;
    }
  }
  function ruasAntara(a, b) { pastikanGraf(); return _ruasMap[a + '|' + b] || null; }
  function tetangga(id) { pastikanGraf(); return _adj[id] || []; }
  /* jalur terpendek dengan Dijkstra + binary min-heap (bisa hindari laut, paksa prioritaskan laut, atau blokir ruas tertentu untuk jalur alternatif) */
  function jalurOpsi(a, b, opsi) {
    if (a === b || !KOTA[a] || !KOTA[b]) return null;
    pastikanGraf();
    opsi = opsi || {};
    var dist = {}, dari = {}, sel = {};
    var blokir = opsi.blokir || null;
    var hindariLaut = !!opsi.hindariLaut, preferLaut = !!opsi.preferLaut;
    dist[a] = 0;
    var heap = [{ id: a, d: 0 }];
    while (heap.length) {
      var top = heap[0];
      var last = heap.pop();
      if (heap.length) {
        heap[0] = last;
        var idx = 0, len = heap.length;
        while (true) {
          var l = idx * 2 + 1, ri = l + 1, sm = idx;
          if (l < len && heap[l].d < heap[sm].d) sm = l;
          if (ri < len && heap[ri].d < heap[sm].d) sm = ri;
          if (sm === idx) break;
          var tmp = heap[idx]; heap[idx] = heap[sm]; heap[sm] = tmp; idx = sm;
        }
      }
      var u = top.id;
      if (sel[u]) continue;
      sel[u] = true;
      if (u === b) break;
      var du = dist[u];
      var listT = _adj[u];
      if (!listT) continue;
      for (var ti = 0; ti < listT.length; ti++) {
        var t = listT[ti], v = t.ke;
        if (sel[v]) continue;
        var tr = t.r;
        if (hindariLaut && tr.laut) continue;
        if (blokir && (blokir[u + '|' + v] || blokir[v + '|' + u])) continue;
        var penLaut = preferLaut ? 0 : (tr.laut ? 220 : 0);
        var d = du + tr.km + penLaut;
        if (dist[v] === undefined || d < dist[v]) {
          dist[v] = d; dari[v] = u;
          heap.push({ id: v, d: d });
          var c = heap.length - 1;
          while (c > 0) {
            var p = (c - 1) >> 1;
            if (heap[p].d <= heap[c].d) break;
            var tmp2 = heap[p]; heap[p] = heap[c]; heap[c] = tmp2; c = p;
          }
        }
      }
    }
    if (dist[b] === undefined) return null;
    var simpul = [b], cur = b;
    while (cur !== a) { cur = dari[cur]; simpul.unshift(cur); }
    var ruas = [], km = 0, tol = 0, laut = false, kapalMobil = 0, kapalOrang = 0;
    for (var i = 0; i < simpul.length - 1; i++) {
      var r = _ruasMap[simpul[i] + '|' + simpul[i + 1]];
      if (!r) return null;
      ruas.push(r); km += r.km; tol += r.tol || 0;
      if (r.laut) { laut = true; kapalMobil += r.kapalMobil || 0; kapalOrang += r.kapalOrang || 0; }
    }
    return { simpul: simpul, ruas: ruas, km: km, tol: tol, laut: laut, kapalMobil: kapalMobil, kapalOrang: kapalOrang };
  }
  function jalur(a, b) {
    if (a === b || !KOTA[a] || !KOTA[b]) return null;
    var k = a + '|' + b;
    if (_cacheJalur[k] !== undefined) return _cacheJalur[k];
    var res = jalurOpsi(a, b, null);
    _cacheJalur[k] = res;
    return res;
  }

  /* Cari hingga 3 jalur alternatif berbeda antara a dan b (contoh: Jalur Feri vs Jalur Darat Memutar lebih hemat biaya kapal, atau jalur Trans-Kalimantan Utara vs Tengah) */
  function semuaJalur(a, b, maks) {
    maks = maks || 3;
    var ck = a + '|' + b + '|' + maks;
    if (_cacheSemuaJalur[ck]) return _cacheSemuaJalur[ck];
    var utama = jalurOpsi(a, b, null);
    if (!utama) { _cacheSemuaJalur[ck] = []; return _cacheSemuaJalur[ck]; }
    var hasil = [], kunciAda = {};
    function tambah(j, tag) {
      if (!j || !j.simpul || j.simpul.length < 2) return;
      var k = j.simpul.join('>');
      if (kunciAda[k]) return;
      /* saring jalur memutar yang terlalu ekstrem (> 3,5x jalur utama, kecuali menghindari feri laut) */
      if (tag !== 'darat' && j.km > utama.km * 2.35 + 140) return;
      if (tag === 'darat' && j.km > utama.km * 3.8 + 150) return;
      kunciAda[k] = true;
      var via = j.simpul.slice(1, -1).map(function (id) { return nama(id).replace(/^Kab\. |^Kota /, '').split(' (')[0]; });
      j.viaTeks = via.length ? ('via ' + via.join(' → ')) : ((j.ruas[0] && j.ruas[0].jalan) || 'Jalur Langsung');
      j.tag = tag || (j.laut ? 'feri' : 'darat');
      j.label = j.laut ? ('⛴️ Jalur Feri ' + (via.length ? 'via ' + via.join('–') : 'Langsung'))
        : (tag === 'darat' && utama.laut ? ('🛣️ Jalur Darat Memutar (Hemat Feri)') : (hasil.length === 0 ? '🛣️ Jalur Darat Utama' : ('🛣️ Jalur Alternatif ' + j.viaTeks)));
      hasil.push(j);
    }
    tambah(utama, utama.laut ? 'feri' : 'utama');
    /* 1. Jika jalur utama lewat Feri Laut, cari jalur 100% Darat (meski memutar lebih jauh tapi bebas biaya tiket feri!) */
    if (utama.laut) {
      var jDarat = jalurOpsi(a, b, { hindariLaut: true });
      if (jDarat) tambah(jDarat, 'darat');
    } else {
      /* 2. Jika jalur utama 100% Darat, cek apakah ada jalur via Feri yang lebih dekat jarak km (mis. Pontianak → Ketapang via Feri Rasau Jaya–Teluk Batang!) */
      var jFeri = jalurOpsi(a, b, { preferLaut: true });
      if (jFeri && jFeri.laut) tambah(jFeri, 'feri');
    }
    /* 3. Cari jalur darat alternatif dengan memblokir masing-masing ruas jalur utama */
    for (var i = 0; i < utama.simpul.length - 1 && hasil.length < maks; i++) {
      var blk = {};
      blk[utama.simpul[i] + '|' + utama.simpul[i + 1]] = true;
      var alt = jalurOpsi(a, b, { blokir: blk, hindariLaut: !utama.laut });
      if (alt) tambah(alt, alt.laut ? 'feri' : 'alt');
    }
    _cacheSemuaJalur[ck] = hasil.slice(0, maks);
    return _cacheSemuaJalur[ck];
  }
  function bulat5k(n) { return Math.round(n / 5000) * 5000; }
  /* tarif standar per kursi. Jakarta–Bandung ±Rp105.000, Jakarta–Semarang ±Rp265.000 */
  /* P79 (Fase 4 - Poin 13): Dampak nyata & terukur untuk setiap tier Mobil & Motor (tarif, tip, stamina, karisma, konten, & ketahanan banjir) */
  function infoDampakMobil(k) {
    if (!k) return { pengali: 1, tarifMult: 1, label: 'Reguler', hematStamina: 0, tipMult: 1, karisma: 0, kontenBonus: 0, ratingBonus: 0, tahanBanjir: false };
    var h = +(k.harga || 180e6), b = k.bentuk || 'mpv';
    var pengali = 1.0, label = 'Reguler', hemat = 0, tip = 1.0, kar = 6, knt = 0, rat = 0;
    if (h >= 10000e6) { pengali = 5.20; label = 'Hypercar VVIP'; hemat = 0.48; tip = 6.5; kar = 150; knt = 0.85; rat = 0.30; }
    else if (h >= 3800e6) { pengali = 3.95; label = 'Supercar VIP'; hemat = 0.42; tip = 5.0; kar = 105; knt = 0.65; rat = 0.25; }
    else if (h >= 2200e6) { pengali = 3.20; label = 'First-Class VIP'; hemat = 0.38; tip = 4.0; kar = 75; knt = 0.48; rat = 0.22; }
    else if (h >= 1100e6 || k.kelas === 'sultan') { pengali = 2.50; label = 'VIP Sultan'; hemat = 0.32; tip = 3.2; kar = 52; knt = 0.35; rat = 0.20; }
    else if (h >= 650e6 || k.kelas === 'mewah') { pengali = 1.95; label = 'Luxe Executive'; hemat = 0.25; tip = 2.3; kar = 32; knt = 0.22; rat = 0.16; }
    else if (h >= 400e6) { pengali = 1.55; label = 'Comfort+'; hemat = 0.18; tip = 1.75; kar = 20; knt = 0.12; rat = 0.12; }
    else if (h >= 250e6) { pengali = 1.25; label = 'Comfort'; hemat = 0.12; tip = 1.35; kar = 12; knt = 0.05; rat = 0.08; }
    var bonusUpg = (k.upg && k.upg.mesin) ? k.upg.mesin * 0.05 : 0;
    var pFinal = Math.round((pengali + bonusUpg) * 100) / 100;
    return {
      pengali: pFinal,
      tarifMult: pFinal,
      label: label,
      hematStamina: hemat,
      tipMult: tip,
      karisma: kar,
      kontenBonus: knt,
      ratingBonus: rat,
      tahanBanjir: b === 'suv' || b === 'pikap'
    };
  }
  function infoDampakMotor(m) {
    if (!m) return { label: 'Harian', hematStamina: 0, tipMult: 1, cepatBonus: 0, karisma: 0, kontenBonus: 0, ratingBonus: 0, tahanBanjir: false };
    var h = +(m.harga || 18e6), kls = m.kelas || 'harian';
    var label = 'Harian', hemat = 0, tip = 1.0, cepat = 0, kar = 2, knt = 0, rat = 0;
    if (kls === 'moge' && h >= 600e6) { label = 'Superbike Sultan'; hemat = 0.22; tip = 2.8; cepat = 0.30; kar = 70; knt = 0.55; rat = 0.22; }
    else if (kls === 'moge') { label = 'Moge Premium'; hemat = 0.18; tip = 2.1; cepat = 0.24; kar = 45; knt = 0.35; rat = 0.18; }
    else if (kls === 'sport' && h >= 100e6) { label = 'Sport Collector'; hemat = 0.15; tip = 1.75; cepat = 0.20; kar = 32; knt = 0.25; rat = 0.15; }
    else if (kls === 'sport') { label = 'Sport'; hemat = 0.12; tip = 1.45; cepat = 0.16; kar = 20; knt = 0.15; rat = 0.10; }
    else if (h >= 60e6) { label = 'Big Skutik VIP'; hemat = 0.24; tip = 1.65; cepat = 0.10; kar = 24; knt = 0.15; rat = 0.16; }
    else if (h >= 28e6) { label = 'Maxi Skutik'; hemat = 0.16; tip = 1.35; cepat = 0.06; kar = 10; knt = 0.06; rat = 0.12; }
    else if (h >= 22e6) { label = 'Skutik Nyaman'; hemat = 0.08; tip = 1.15; cepat = 0.03; kar = 5; knt = 0.02; rat = 0.05; }
    return {
      label: label,
      hematStamina: hemat,
      tipMult: tip,
      cepatBonus: cepat,
      karisma: kar,
      kontenBonus: knt,
      ratingBonus: rat,
      tahanBanjir: !!(m.kuat || /klx|crf|wr155|adv160/i.test(m.id || ''))
    };
  }
  function pengaliKelasMobil(k) {
    return infoDampakMobil(k).pengali;
  }
  function labelKelasLayanan(k) {
    return infoDampakMobil(k).label;
  }
  function tarifStandar(j, mobil) {
    var t = Math.max(DASAR.minimal, j.km * DASAR.perKm + DASAR.tetap) + (j.laut ? DASAR.tambahLaut : 0);
    var base = bulat5k(t);
    if (!mobil) return base;
    return Math.round(base * pengaliKelasMobil(mobil) / 1000) * 1000;
  }
  /* kondisi jalan asli: memengaruhi kecepatan efektif, batas aman realistis jalan (vMaxJalan km/j), konsumsi BBM, dan risiko ban bocor */
  var KONDISI_JALAN = {
    tol: { nama: 'Jalan Tol Mulus', faktorV: 1.0, vMaxJalan: 285, boros: 0.96, risikoBan: 0.6 },
    mulus: { nama: 'Aspal Mulus', faktorV: 0.92, vMaxJalan: 100, boros: 1.0, risikoBan: 1.0 },
    bergelombang: { nama: 'Aspal Bergelombang / Tambalan', faktorV: 0.62, vMaxJalan: 60, boros: 1.08, risikoBan: 1.65 },
    rusak: { nama: 'Jalan Rusak / Berlubang Berat', faktorV: 0.48, vMaxJalan: 45, boros: 1.18, risikoBan: 2.8 },
    tanah: { nama: 'Jalan Tanah / Berlumpur Pedalaman', faktorV: 0.32, vMaxJalan: 35, boros: 1.28, risikoBan: 3.6 }
  };
  function infoKondisi(r) {
    var k = (r && r.kondisi) || (r && r.tol > 0 ? 'tol' : 'mulus');
    return KONDISI_JALAN[k] || KONDISI_JALAN.mulus;
  }
  g.KK_RUTE = { kota: KOTA, ruas: RUAS, kondisiJalan: KONDISI_JALAN, infoKondisi: infoKondisi, gigi: GIGI, gigiMotor: GIGI_MOTOR, gigiEfektif: gigiEfektif, gigiInfo: gigiInfo, bolehKhususJalan: bolehKhususJalan, vmax: VMAX, vmaxKendaraan: vmaxKendaraan, nyaman: nyaman, infoDampakMobil: infoDampakMobil, infoDampakMotor: infoDampakMotor, pengaliKelasMobil: pengaliKelasMobil, labelKelasLayanan: labelKelasLayanan, istirahat: ISTIRAHAT, dasar: DASAR, nama: nama, tetangga: tetangga, ruasAntara: ruasAntara, jalur: jalur, jalurOpsi: jalurOpsi, semuaJalur: semuaJalur, tarifStandar: tarifStandar };
})(window);
