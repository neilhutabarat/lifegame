/* peta_maritim.js — Tahap 1 (P283): Peta Vektor Indonesia Zoomable (garis pantai, batas provinsi, nama wilayah & pelabuhan, Live GPS Tracker) + Fondasi Pelabuhan Seluruh Indonesia & Fisika Pelayaran Presisi. */
(function (g) {
  'use strict';

  var DEG = Math.PI / 180;
  var R_BUMI = 6371;

  function jarakKm(lat1, lon1, lat2, lon2) {
    var dLat = (lat2 - lat1) * DEG, dLon = (lon2 - lon1) * DEG;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * DEG) * Math.cos(lat2 * DEG) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R_BUMI * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function bearingDeg(lat1, lon1, lat2, lon2) {
    var y = Math.sin((lon2 - lon1) * DEG) * Math.cos(lat2 * DEG);
    var x = Math.cos(lat1 * DEG) * Math.sin(lat2 * DEG) -
      Math.sin(lat1 * DEG) * Math.cos(lat2 * DEG) * Math.cos((lon2 - lon1) * DEG);
    return (Math.atan2(y, x) / DEG + 360) % 360;
  }

  function namaArahAngin(deg) {
    var d = ((deg % 360) + 360) % 360;
    var dirs = ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut'];
    return dirs[Math.round(d / 45) % 8];
  }

  /* ==========================================================================
     1. DATA PELABUHAN ASLI INDONESIA (Fondasi Nasional: aktif otomatis jika provinsinya sudah dipetakan!)
     ========================================================================== */
  var PELABUHAN = {
    /* --- Pelabuhan Inti Tahap 1 (Aktif Langsung: Ketapang ↔ Pontianak & Pontianak ↔ Jakarta) --- */
    sukabangun: {
      id: 'sukabangun', nama: 'Pelabuhan Sukabangun', kota: 'Ketapang', kabId: 'ketapang', provId: 'kalbar', provNama: 'Kalimantan Barat',
      lat: -1.8548, lon: 109.9612, sungai: 'Sungai Pawan', panjangSungaiKm: 5, kedalamanMuaraM: 3.4, kelas: 'express', aktifTahap1: true,
      ket: 'Dermaga kapal cepat Ketapang di tepi Sungai Pawan'
    },
    senghi: {
      id: 'senghi', nama: 'Pelabuhan Senghi', kota: 'Pontianak', kabId: 'pontianak', provId: 'kalbar', provNama: 'Kalimantan Barat',
      lat: -0.0225, lon: 109.3422, sungai: 'Sungai Kapuas', panjangSungaiKm: 13, kedalamanMuaraM: 4.2, kelas: 'express', aktifTahap1: true,
      ket: 'Pelabuhan penumpang & kapal cepat utama Kota Pontianak'
    },
    tgpriok: {
      id: 'tgpriok', nama: 'Pelabuhan Tanjung Priok', kota: 'Jakarta Utara', kabId: 'jakut', provId: 'jakarta', provNama: 'DKI Jakarta',
      lat: -6.1045, lon: 106.8832, sungai: 'Alur Pelabuhan Tanjung Priok', panjangSungaiKm: 6, kedalamanMuaraM: 12.0, kelas: 'utama', aktifTahap1: true,
      ket: 'Pelabuhan penumpang & niaga tersibuk di Indonesia'
    },

    /* --- Fondasi Pelabuhan Provinsi Terpetakan Lainnya (siap dipakai saat ekspansi rute) --- */
    sintete: { id: 'sintete', nama: 'Pelabuhan Sintete', kota: 'Sambas', kabId: 'sambas', provId: 'kalbar', provNama: 'Kalimantan Barat', lat: 1.1895, lon: 109.0512, sungai: 'Sungai Sambas', panjangSungaiKm: 12, kedalamanMuaraM: 4.5, kelas: 'regional' },
    kumai: { id: 'kumai', nama: 'Pelabuhan Panglima Utar (Kumai)', kota: 'Kotawaringin Barat', kabId: 'kobar', provId: 'kalteng', provNama: 'Kalimantan Tengah', lat: -2.7422, lon: 111.7245, sungai: 'Sungai Kumai', panjangSungaiKm: 15, kedalamanMuaraM: 5.0, kelas: 'regional' },
    sampit_pel: { id: 'sampit_pel', nama: 'Pelabuhan Sampit', kota: 'Kotawaringin Timur', kabId: 'kotim', provId: 'kalteng', provNama: 'Kalimantan Tengah', lat: -2.5362, lon: 112.9612, sungai: 'Sungai Mentaya', panjangSungaiKm: 32, kedalamanMuaraM: 4.8, kelas: 'regional' },
    trisakti: { id: 'trisakti', nama: 'Pelabuhan Trisakti', kota: 'Banjarmasin', kabId: 'banjarmasin', provId: 'kalsel', provNama: 'Kalimantan Selatan', lat: -3.3324, lon: 114.5582, sungai: 'Sungai Barito', panjangSungaiKm: 24, kedalamanMuaraM: 6.5, kelas: 'utama' },
    semayang: { id: 'semayang', nama: 'Pelabuhan Semayang', kota: 'Balikpapan', kabId: 'balikpapan', provId: 'kaltim', provNama: 'Kalimantan Timur', lat: -1.2768, lon: 116.8092, sungai: 'Teluk Balikpapan', panjangSungaiKm: 5, kedalamanMuaraM: 11.0, kelas: 'utama' },
    malundung: { id: 'malundung', nama: 'Pelabuhan Malundung', kota: 'Tarakan', kabId: 'tarakan', provId: 'kaltara', provNama: 'Kalimantan Utara', lat: 3.2892, lon: 117.6012, sungai: 'Selat Tarakan', panjangSungaiKm: 4, kedalamanMuaraM: 8.0, kelas: 'express' },
    merak_pel: { id: 'merak_pel', nama: 'Pelabuhan Merak', kota: 'Cilegon', kabId: 'cilegon', provId: 'banten', provNama: 'Banten', lat: -5.9312, lon: 105.9922, sungai: 'Selat Sunda', panjangSungaiKm: 3, kedalamanMuaraM: 10.0, kelas: 'feri' },
    cirebon_pel: { id: 'cirebon_pel', nama: 'Pelabuhan Cirebon', kota: 'Cirebon', kabId: 'cirebon', provId: 'jabar', provNama: 'Jawa Barat', lat: -6.7165, lon: 108.5742, sungai: 'Alur Cirebon', panjangSungaiKm: 4, kedalamanMuaraM: 6.5, kelas: 'regional' },
    tgmas: { id: 'tgmas', nama: 'Pelabuhan Tanjung Emas', kota: 'Semarang', kabId: 'semarang', provId: 'jateng', provNama: 'Jawa Tengah', lat: -6.9482, lon: 110.4245, sungai: 'Alur Tanjung Emas', panjangSungaiKm: 5, kedalamanMuaraM: 9.0, kelas: 'utama' },
    tgperak: { id: 'tgperak', nama: 'Pelabuhan Tanjung Perak', kota: 'Surabaya', kabId: 'surabaya', provId: 'jatim', provNama: 'Jawa Timur', lat: -7.1995, lon: 112.7324, sungai: 'Selat Madura', panjangSungaiKm: 8, kedalamanMuaraM: 11.0, kelas: 'utama', aktifTransit: true, ket: 'Pelabuhan utama Jawa Timur & hub transit Nusantara Express Seri 3' },
    ketapang_bwi: { id: 'ketapang_bwi', nama: 'Pelabuhan Ketapang', kota: 'Banyuwangi', kabId: 'banyuwangi', provId: 'jatim', provNama: 'Jawa Timur', lat: -8.1456, lon: 114.3982, sungai: 'Selat Bali', panjangSungaiKm: 2, kedalamanMuaraM: 9.0, kelas: 'feri' },
    gilimanuk: { id: 'gilimanuk', nama: 'Pelabuhan Gilimanuk', kota: 'Jembrana', kabId: 'jembrana', provId: 'bali', provNama: 'Bali', lat: -8.1632, lon: 114.4368, sungai: 'Selat Bali', panjangSungaiKm: 2, kedalamanMuaraM: 8.5, kelas: 'feri' },
    benoa: { id: 'benoa', nama: 'Pelabuhan Benoa', kota: 'Denpasar', kabId: 'denpasar', provId: 'bali', provNama: 'Bali', lat: -8.7428, lon: 115.2115, sungai: 'Alur Benoa', panjangSungaiKm: 4, kedalamanMuaraM: 9.5, kelas: 'utama', aktifTransit: true, ket: 'Pelabuhan penumpang & wisata internasional Bali, tujuan akhir Nusantara Express' },
    padangbai: { id: 'padangbai', nama: 'Pelabuhan Padangbai', kota: 'Karangasem', kabId: 'karangasem', provId: 'bali', provNama: 'Bali', lat: -8.5322, lon: 115.5092, sungai: 'Selat Lombok', panjangSungaiKm: 2, kedalamanMuaraM: 9.0, kelas: 'express' },

    /* --- Pelabuhan Nasional (otomatis terkunci sampai provinsinya dipetakan di KK_WILAYAH!) --- */
    belawan: { id: 'belawan', nama: 'Pelabuhan Belawan', kota: 'Medan', kabId: 'medan', provId: 'sumut', provNama: 'Sumatera Utara', lat: 3.7825, lon: 98.6865, sungai: 'Alur Belawan', panjangSungaiKm: 8, kedalamanMuaraM: 10.0, kelas: 'utama' },
    lembar: { id: 'lembar', nama: 'Pelabuhan Lembar', kota: 'Lombok Barat', kabId: 'mataram', provId: 'ntb', provNama: 'Nusa Tenggara Barat', lat: -8.7278, lon: 116.0715, sungai: 'Teluk Lembar', panjangSungaiKm: 4, kedalamanMuaraM: 8.0, kelas: 'express' },
    labuanbajo: { id: 'labuanbajo', nama: 'Pelabuhan Labuan Bajo', kota: 'Manggarai Barat', kabId: 'labuanbajo', provId: 'ntt', provNama: 'Nusa Tenggara Timur', lat: -8.4964, lon: 119.8768, sungai: 'Perairan Komodo', panjangSungaiKm: 3, kedalamanMuaraM: 9.0, kelas: 'express' },
    soekarnohatta_mks: { id: 'soekarnohatta_mks', nama: 'Pelabuhan Soekarno-Hatta', kota: 'Makassar', kabId: 'makassar', provId: 'sulsel', provNama: 'Sulawesi Selatan', lat: -5.1192, lon: 119.4068, sungai: 'Alur Makassar', panjangSungaiKm: 4, kedalamanMuaraM: 12.0, kelas: 'utama', aktifTransit: true, ket: 'Pelabuhan gerbang Indonesia Timur & transit utama Nusantara Express Seri 3' },
    jayapura_pel: { id: 'jayapura_pel', nama: 'Pelabuhan Jayapura', kota: 'Jayapura', kabId: 'jayapura', provId: 'papua', provNama: 'Papua', lat: -2.5435, lon: 140.7128, sungai: 'Teluk Yos Sudarso', panjangSungaiKm: 3, kedalamanMuaraM: 11.0, kelas: 'utama' }
  };

  function provinsiTerpetakan(provId) {
    if (!provId) return false;
    var W = g.KK_WILAYAH;
    if (!W) return false;
    if (W.provinsi && W.provinsi[provId]) return true;
    if (provId === 'kalbar' && W.kalbar) return true;
    return false;
  }

  function pelabuhanBisaDikunjungi(id) {
    var p = PELABUHAN[id];
    if (!p) return false;
    if (p.aktifTahap1 || p.aktifTransit) return true;
    return provinsiTerpetakan(p.provId);
  }

  function daftarPelabuhan(hanyaTerpetakan) {
    return Object.keys(PELABUHAN).map(function (id) {
      var p = PELABUHAN[id];
      return Object.assign({}, p, { bisaDikunjungi: pelabuhanBisaDikunjungi(id) });
    }).filter(function (p) { return !hanyaTerpetakan || p.bisaDikunjungi; });
  }

  /* ==========================================================================
     2. RUTE KAPAL EXPRESS (Waypoint Pesisir 5-10 km + Titik Gosong / Laut Dangkal untuk Radar!)
     ========================================================================== */
  var RUTE_LAUT = {
    sukabangun_senghi: {
      id: 'sukabangun_senghi',
      nama: 'Ketapang (Sukabangun) ↔ Pontianak (Senghi)',
      asal: 'sukabangun',
      tujuan: 'senghi',
      syaratTrip: 0,
      tahunMinimal: 1,
      gajiPerTrip: 1000000, /* P307: ±Rp22 jt/bulan ÷ 22 hari kerja = Rp1.000.000 per PP (cair saat kembali ke Ketapang) */
      jadwalJam: 8 * 60, /* 08.00 WIB */
      durasiTargetJam: 6.5, /* ~38m Sungai Pawan (9.6km) + ~4j 50m Laut Lepas (219km @ 45km/j) + ~1j Sungai Kapuas (15.2km) */
      jarakPantaiKm: '5–10 km',
      /* Waypoints presisi realistis:
         - Sungai Pawan (Sukabangun -> Ambang Luar Muara Pawan): ~9.2 km (~37 menit @ 15 km/j)
         - Laut Lepas Pesisir 5-10 km dr pantai (Sukadana -> Pulau Maya -> Padang Tikar -> Kubu/Kakap): ~195 km (~4j 20m @ 2 mesin 45 km/j)
         - Sungai Kapuas Kecil (Ambang Luar Jungkat -> Wajok -> Jungkat -> Jeruju -> Pelabuhan Senghi): ~15.1 km (~1 jam @ 15 km/j!)
         Total ~219 km · Est. 2 Mesin ~5j 50m (realistis sesuai dunia nyata!) */
      waypoints: [
        { lat: -1.8548, lon: 109.9612, zona: 'sungai', label: 'Pelabuhan Sukabangun (Sungai Pawan)' },
        { lat: -1.8380, lon: 109.9350, zona: 'sungai', label: 'Alur Sungai Pawan Hilir' },
        { lat: -1.8410, lon: 109.9080, zona: 'sungai', label: 'Tikungan Kuala Pawan' },
        { lat: -1.8250, lon: 109.8850, zona: 'muara',  label: 'Ambang Luar Muara Pawan' },
        { lat: -1.5200, lon: 109.7500, zona: 'laut',   label: 'Perairan Pesisir Sukadana (7 km dr pantai)' },
        { lat: -1.1900, lon: 109.5150, zona: 'laut',   label: 'Selat Pulau Maya (6 km dr pantai)' },
        { lat: -0.7800, lon: 109.2750, zona: 'laut',   label: 'Perairan Padang Tikar (8 km dr pantai)' },
        { lat: -0.3400, lon: 109.1450, zona: 'laut',   label: 'Perairan Kubu–Sungai Kakap (6 km dr pantai)' },
        { lat: -0.0520, lon: 109.2180, zona: 'muara',  label: 'Ambang Luar Muara Jungkat (Sungai Kapuas)' },
        { lat: -0.0420, lon: 109.2540, zona: 'sungai', label: 'Alur Sungai Kapuas · Wajok Hilir' },
        { lat: -0.0180, lon: 109.2860, zona: 'sungai', label: 'Alur Sungai Kapuas · Jungkat' },
        { lat: -0.0120, lon: 109.3180, zona: 'sungai', label: 'Alur Sungai Kapuas · Jeruju' },
        { lat: -0.0225, lon: 109.3422, zona: 'sungai', label: 'Pelabuhan Senghi Pontianak' }
      ],
      /* Penanda gosong visual di peta (non-penalti, hanya referensi peta maritim) */
      gosongDangkal: []
    },
    senghi_tgpriok: {
      id: 'senghi_tgpriok',
      nama: 'Pontianak (Senghi) ↔ Jakarta (Tanjung Priok)',
      asal: 'senghi',
      tujuan: 'tgpriok',
      syaratTrip: 40, /* P307: terbuka setelah 40 trip di rute Ketapang–Pontianak */
      tahunMinimal: 2,
      gajiPerTrip: 2200000, /* P308: kapal & nahkoda sama (±Rp22 jt/bulan), digaji PER TRIP (tidak PP): ±10 trip/bulan (layar 18 jam + sandar/istirahat awak) = Rp2,2 jt/trip */
      jadwalJam: 7 * 60, /* 07.00 WIB */
      durasiTargetJam: 18.0,
      jarakPantaiKm: '10–60 km (Selat Karimata & Laut Jawa)',
      waypoints: [
        { lat: -0.0225, lon: 109.3422, zona: 'sungai', label: 'Pelabuhan Senghi Pontianak' },
        { lat: -0.0120, lon: 109.3180, zona: 'sungai', label: 'Alur Sungai Kapuas · Jeruju' },
        { lat: -0.0180, lon: 109.2860, zona: 'sungai', label: 'Alur Sungai Kapuas · Jungkat' },
        { lat: -0.0420, lon: 109.2540, zona: 'sungai', label: 'Alur Sungai Kapuas · Wajok Hilir' },
        { lat: -0.0520, lon: 109.2180, zona: 'muara',  label: 'Ambang Luar Muara Jungkat' },
        { lat: -1.1200, lon: 108.7600, zona: 'laut',   label: 'Utara Kepulauan Karimata' },
        { lat: -2.4800, lon: 108.2200, zona: 'laut',   label: 'Selat Karimata Timur Belitung' },
        { lat: -3.9500, lon: 107.6800, zona: 'laut',   label: 'Laut Jawa Utara' },
        { lat: -5.2200, lon: 107.1800, zona: 'laut',   label: 'Perairan Kepulauan Seribu Timur' },
        { lat: -6.0400, lon: 106.8950, zona: 'muara',  label: 'Alur Masuk Teluk Jakarta' },
        { lat: -6.1045, lon: 106.8832, zona: 'sungai', label: 'Pelabuhan Tanjung Priok Jakarta' }
      ],
      gosongDangkal: []
    },
    /* P315: Rute Transit Nusantara Express Seri 3 (KM. Express Poly Nusantara 3 · 448 Kursi · Tangki 10.000 L)
       Senin–Jumat: Pontianak → Jakarta → Surabaya → Makassar → Bali (Standby Sabtu–Minggu di Bali),
       Senin–Jumat berikutnya: rute balik Bali → Makassar → Surabaya → Jakarta → Pontianak! */
    pontianak_bali_transit: {
      id: 'pontianak_bali_transit',
      nama: 'Nusantara Express: Pontianak ↔ Jakarta ↔ Surabaya ↔ Makassar ↔ Bali',
      asal: 'senghi',
      tujuan: 'benoa',
      kapalSeri: 3,
      syaratTrip: 40, /* Terbuka untuk Kapten Senior (≥40 trip), sama dengan koridor antar-pulau */
      tahunMinimal: 2,
      gajiPerTrip: 1900000, /* Referensi Master ANT-II Kapal Penumpang Cepat 2020: Rp1,9 jt/etape × 4 etape/mgg (16 etape/bln) = Rp30,4 jt/bln dasar */
      jadwalJam: 7 * 60, /* 07.00 WIB/WITA Senin pagi */
      durasiTargetJam: 17.0, /* rata-rata per etape (4 etape = Senin pagi s.d. Jumat malam) */
      jarakPantaiKm: '15–120 km (Selat Karimata · Laut Jawa · Laut Flores · Selat Bali)',
      transitPelabuhan: ['senghi', 'tgpriok', 'tgperak', 'soekarnohatta_mks', 'benoa'],
      etape: [
        {
          id: 'ptk_jkt', dari: 'senghi', ke: 'tgpriok', durasiJam: 17.0,
          jamPergi: 7 * 60, jamBalik: 19 * 60, /* Pergi: Sen 07.00 -> Sel 00.00 | Balik (etape 4): Kam 19.00 -> Jum 12.00 */
          ketPergi: 'Senin 07.00 WIB → Selasa ~00.30 WIB (Transit & Refuel 10.000L di Tanjung Priok)',
          ketBalik: 'Kamis 19.00 WIB → Jumat ~12.30 WIB (Tiba di Pontianak · Standby Akhir Pekan)',
          waypoints: [
            { lat: -0.0225, lon: 109.3422, zona: 'sungai', label: 'Pelabuhan Senghi Pontianak' },
            { lat: -0.0120, lon: 109.3180, zona: 'sungai', label: 'Alur Sungai Kapuas · Jeruju' },
            { lat: -0.0180, lon: 109.2860, zona: 'sungai', label: 'Alur Sungai Kapuas · Jungkat' },
            { lat: -0.0420, lon: 109.2540, zona: 'sungai', label: 'Alur Sungai Kapuas · Wajok Hilir' },
            { lat: -0.0520, lon: 109.2180, zona: 'muara',  label: 'Ambang Luar Muara Jungkat' },
            { lat: -1.1200, lon: 108.7600, zona: 'laut',   label: 'Utara Kepulauan Karimata' },
            { lat: -2.4800, lon: 108.2200, zona: 'laut',   label: 'Selat Karimata Timur Belitung' },
            { lat: -3.9500, lon: 107.6800, zona: 'laut',   label: 'Laut Jawa Utara' },
            { lat: -5.2200, lon: 107.1800, zona: 'laut',   label: 'Perairan Kepulauan Seribu Timur' },
            { lat: -6.0400, lon: 106.8950, zona: 'muara',  label: 'Alur Masuk Teluk Jakarta' },
            { lat: -6.1045, lon: 106.8832, zona: 'sungai', label: 'Pelabuhan Tanjung Priok Jakarta' }
          ]
        },
        {
          id: 'jkt_sby', dari: 'tgpriok', ke: 'tgperak', durasiJam: 17.5,
          jamPergi: 9 * 60, jamBalik: 18 * 60, /* Pergi: Sel 09.00 -> Rab 02.30 | Balik (etape 3): Rab 18.00 -> Kam 11.30 */
          ketPergi: 'Selasa 09.00 WIB → Rabu ~02.30 WIB (Transit & Refuel 10.000L di Tanjung Perak)',
          ketBalik: 'Rabu 18.00 WIB → Kamis ~11.30 WIB (Transit & Refuel 10.000L di Tanjung Priok)',
          waypoints: [
            { lat: -6.1045, lon: 106.8832, zona: 'sungai', label: 'Pelabuhan Tanjung Priok Jakarta' },
            { lat: -6.0350, lon: 106.9200, zona: 'muara',  label: 'Alur Luar Teluk Jakarta' },
            { lat: -5.9200, lon: 107.7500, zona: 'laut',   label: 'Perairan Utara Karawang–Indramayu' },
            { lat: -6.2800, lon: 108.8500, zona: 'laut',   label: 'Perairan Utara Cirebon–Tegal' },
            { lat: -6.4500, lon: 110.2500, zona: 'laut',   label: 'Laut Jawa · Utara Semarang' },
            { lat: -6.2200, lon: 111.1500, zona: 'laut',   label: 'Perairan Utara Semenanjung Muria' },
            { lat: -6.6200, lon: 112.1800, zona: 'laut',   label: 'Perairan Utara Tuban–Gresik' },
            { lat: -7.0800, lon: 112.6900, zona: 'muara',  label: 'Alur Pelayaran Barat Surabaya (APBS)' },
            { lat: -7.1995, lon: 112.7324, zona: 'sungai', label: 'Pelabuhan Tanjung Perak Surabaya' }
          ]
        },
        {
          id: 'sby_mks', dari: 'tgperak', ke: 'soekarnohatta_mks', durasiJam: 19.0,
          jamPergi: 10 * 60, jamBalik: 14 * 60, /* Pergi: Rab 10.00 -> Kam 06.00 WITA | Balik (etape 2): Sel 14.00 WITA -> Rab 08.00 WIB */
          ketPergi: 'Rabu 10.00 WIB → Kamis ~06.00 WITA (Transit & Refuel 10.000L di Makassar)',
          ketBalik: 'Selasa 14.00 WITA → Rabu ~08.00 WIB (Transit & Refuel 10.000L di Tanjung Perak)',
          waypoints: [
            { lat: -7.1995, lon: 112.7324, zona: 'sungai', label: 'Pelabuhan Tanjung Perak Surabaya' },
            { lat: -7.0800, lon: 112.6900, zona: 'muara',  label: 'Alur Pelayaran Barat Surabaya (APBS)' },
            { lat: -6.6500, lon: 113.3500, zona: 'laut',   label: 'Utara Pulau Madura' },
            { lat: -6.3200, lon: 114.6500, zona: 'laut',   label: 'Perairan Kepulauan Masalembu–Kangean' },
            { lat: -5.9200, lon: 116.2500, zona: 'laut',   label: 'Laut Jawa Timur · Perairan Sabalana' },
            { lat: -5.5200, lon: 117.8500, zona: 'laut',   label: 'Selat Makassar Bagian Selatan' },
            { lat: -5.2200, lon: 119.0800, zona: 'laut',   label: 'Perairan Kepulauan Spermonde' },
            { lat: -5.1450, lon: 119.3450, zona: 'muara',  label: 'Alur Masuk Pelabuhan Makassar' },
            { lat: -5.1192, lon: 119.4068, zona: 'sungai', label: 'Pelabuhan Soekarno-Hatta Makassar' }
          ]
        },
        {
          id: 'mks_bli', dari: 'soekarnohatta_mks', ke: 'benoa', durasiJam: 15.5,
          jamPergi: 18 * 60, jamBalik: 7 * 60, /* Pergi: Kam 18.00 WITA -> Jum ~10.00–19.00 WITA | Balik (etape 1): Sen 07.00 WITA -> Sen 22.30 WITA */
          ketPergi: 'Kamis 18.00 WITA → Jumat Sore/Malam WITA (Tiba Bali · Standby Sabtu–Minggu)',
          ketBalik: 'Senin 07.00 WITA → Senin ~22.30 WITA (Transit & Refuel 10.000L di Makassar)',
          waypoints: [
            { lat: -5.1192, lon: 119.4068, zona: 'sungai', label: 'Pelabuhan Soekarno-Hatta Makassar' },
            { lat: -5.1450, lon: 119.3450, zona: 'muara',  label: 'Alur Luar Pelabuhan Makassar' },
            { lat: -5.7800, lon: 118.7200, zona: 'laut',   label: 'Laut Flores Utara' },
            { lat: -6.6800, lon: 117.6500, zona: 'laut',   label: 'Perairan Laut Flores Tengah' },
            { lat: -7.5800, lon: 116.5800, zona: 'laut',   label: 'Perairan Utara Lombok' },
            { lat: -8.1800, lon: 115.8200, zona: 'laut',   label: 'Selat Lombok Utara' },
            { lat: -8.6200, lon: 115.5200, zona: 'laut',   label: 'Perairan Nusa Penida–Sanur' },
            { lat: -8.7650, lon: 115.2650, zona: 'muara',  label: 'Alur Masuk Pelabuhan Benoa' },
            { lat: -8.7428, lon: 115.2115, zona: 'sungai', label: 'Pelabuhan Benoa Denpasar (Bali)' }
          ]
        }
      ],
      waypoints: [
        { lat: -0.0225, lon: 109.3422, zona: 'sungai', label: 'Pelabuhan Senghi Pontianak' },
        { lat: -0.0520, lon: 109.2180, zona: 'muara',  label: 'Ambang Luar Muara Jungkat' },
        { lat: -2.4800, lon: 108.2200, zona: 'laut',   label: 'Selat Karimata Timur Belitung' },
        { lat: -6.1045, lon: 106.8832, zona: 'sungai', label: 'Pelabuhan Tanjung Priok Jakarta' },
        { lat: -6.4500, lon: 110.2500, zona: 'laut',   label: 'Laut Jawa · Utara Semarang' },
        { lat: -7.1995, lon: 112.7324, zona: 'sungai', label: 'Pelabuhan Tanjung Perak Surabaya' },
        { lat: -5.9200, lon: 116.2500, zona: 'laut',   label: 'Laut Jawa Timur · Sabalana' },
        { lat: -5.1192, lon: 119.4068, zona: 'sungai', label: 'Pelabuhan Soekarno-Hatta Makassar' },
        { lat: -6.6800, lon: 117.6500, zona: 'laut',   label: 'Laut Flores Tengah' },
        { lat: -8.6200, lon: 115.5200, zona: 'laut',   label: 'Perairan Nusa Penida–Sanur' },
        { lat: -8.7428, lon: 115.2115, zona: 'sungai', label: 'Pelabuhan Benoa Denpasar (Bali)' }
      ],
      gosongDangkal: []
    }
  };

  function detailEtapeRute(ruteId, balik, etapeIdx) {
    var rt = RUTE_LAUT[ruteId];
    if (!rt || !rt.etape || !rt.etape.length) return null;
    var n = rt.etape.length;
    var idx = Math.max(0, Math.min(n - 1, parseInt(etapeIdx, 10) || 0));
    var srcIdx = balik ? (n - 1 - idx) : idx;
    var et = rt.etape[srcIdx];
    var wps = balik ? et.waypoints.slice().reverse() : et.waypoints.slice();
    return {
      etapeIdx: idx,
      totalEtape: n,
      etape: et,
      asalId: balik ? et.ke : et.dari,
      tujuanId: balik ? et.dari : et.ke,
      jamBerangkat: balik ? et.jamBalik : et.jamPergi,
      ketJadwal: balik ? et.ketBalik : et.ketPergi,
      waypoints: wps
    };
  }

  function detailJarakRute(ruteId, balik, etapeIdx) {
    var rt = RUTE_LAUT[ruteId];
    if (!rt) return null;
    var etInfo = (etapeIdx != null && rt.etape && rt.etape.length) ? detailEtapeRute(ruteId, balik, etapeIdx) : null;
    var wps = etInfo ? etInfo.waypoints : (balik ? rt.waypoints.slice().reverse() : rt.waypoints.slice());
    var totalKm = 0, sungaiKm = 0, lautKm = 0, segmen = [];
    for (var i = 0; i < wps.length - 1; i++) {
      var a = wps[i], b = wps[i + 1];
      var d = jarakKm(a.lat, a.lon, b.lat, b.lon);
      var brg = bearingDeg(a.lat, a.lon, b.lat, b.lon);
      var isSungai = (a.zona === 'sungai' && b.zona !== 'laut') || (b.zona === 'sungai' && a.zona !== 'laut');
      totalKm += d;
      if (isSungai) sungaiKm += d; else lautKm += d;
      segmen.push({ dari: a, ke: b, km: d, bearing: brg, zona: isSungai ? 'sungai' : 'laut' });
    }
    var asalId = etInfo ? etInfo.asalId : (balik ? rt.tujuan : rt.asal);
    var tujuanId = etInfo ? etInfo.tujuanId : (balik ? rt.asal : rt.tujuan);
    return {
      rute: rt,
      etapeInfo: etInfo,
      asal: PELABUHAN[asalId],
      tujuan: PELABUHAN[tujuanId],
      waypoints: wps,
      segmen: segmen,
      totalKm: Math.round(totalKm * 10) / 10,
      sungaiKm: Math.round(sungaiKm * 10) / 10,
      lautKm: Math.round(lautKm * 10) / 10
    };
  }

  /* ==========================================================================
     3. FISIKA PELAYARAN PRESISI (Jarak, Kecepatan Mesin, Gelombang, Arus & Arah Angin!)
     ========================================================================== */
  var KECEPATAN_MESIN = {
    sungaiMaks: 15, /* 1 mesin tunggal sungai: slider 0 - 15 km/j */
    utama: { 0: 0, 1: 32, 2: 55, 3: 70, 4: 85 }, /* P294 Seri 02 (224 kursi): 2 mesin = 55 km/j, 4 mesin = 85 km/j */
    utamaSeri3: { 0: 0, 1: 28, 2: 45, 3: 55, 4: 65 } /* P315 Seri 3 (448 kursi, 2x kapasitas): jelajah aman 2=45 km/j, 3=55 km/j, maks 4=65 km/j */
  };

  function kecepatanUtama(ruteId, jmlMesin) {
    var rt = RUTE_LAUT[ruteId];
    var tbl = (rt && rt.kapalSeri === 3) ? KECEPATAN_MESIN.utamaSeri3 : KECEPATAN_MESIN.utama;
    return tbl[jmlMesin] || 0;
  }

  function _hashHari(n, garam) {
    var x = Math.sin((n || 1) * 12.9898 + (garam || 1) * 78.233) * 43758.5453;
    return x - Math.floor(x);
  }

  /* Cuaca laut BMKG deterministik per hari & musim Indonesia (Muson Barat Nov-Mar vs Muson Timur Mei-Sep) */
  function kondisiLautHari(hari, ruteId) {
    var h = hari || 18500;
    var bln = (g.KK_KAL && g.KK_KAL.tgl) ? g.KK_KAL.tgl(h).m : 6;
    var musonBarat = (bln >= 11 || bln <= 3);
    var seed = ruteId === 'pontianak_bali_transit' ? 47 : ruteId === 'senghi_tgpriok' ? 31 : 17;
    var r1 = _hashHari(h, seed), r2 = _hashHari(h, seed + 5), r3 = _hashHari(h, seed + 11);

    /* Arah angin (derajat: ke mana angin bertiup). Muson Barat bertiup dr Barat Laut (315°) -> ke Tenggara (135°); Muson Timur dr Tenggara -> ke Barat Laut (315°) */
    var basisAngin = musonBarat ? 135 : 315;
    var anginArah = (basisAngin + (r1 - 0.5) * 90 + 360) % 360;
    var anginKmh = Math.round((10 + r2 * (musonBarat ? 28 : 18)) * 10) / 10;

    /* Arus laut sejajar selat (0.8 - 4.2 km/j) */
    var arusArah = (anginArah + (r3 - 0.5) * 40 + 360) % 360;
    var arusKmh = Math.round((0.8 + r3 * (musonBarat ? 3.4 : 2.2)) * 10) / 10;

    /* Tinggi gelombang (meter): 0.3m tenang s/d 3.1m ekstrem */
    var gelombangM = Math.round((0.35 + (anginKmh / 38) * 1.9 + r1 * 0.55) * 100) / 100;
    if (gelombangM > 3.2) gelombangM = 3.2;

    /* Pasang surut muara sungai (-1.0 surut rendah s/d +1.0 pasang penuh) */
    var pasangMuara = Math.round(Math.sin((h * 1.37 + r2 * 6.28)) * 100) / 100;
    var statusBmkg = gelombangM >= 2.5 ? 'SIAGA (Tunda / Wajib Pelan)' : gelombangM >= 1.5 ? 'WASPADA (Gelombang Sedang)' : 'AMAN (Laut Tenang)';
    return {
      hari: h,
      anginArah: Math.round(anginArah),
      anginDari: namaArahAngin((anginArah + 180) % 360),
      anginKmh: anginKmh,
      arusArah: Math.round(arusArah),
      arusKe: namaArahAngin(arusArah),
      arusKmh: arusKmh,
      gelombangM: gelombangM,
      pasangMuara: pasangMuara,
      statusBmkg: statusBmkg,
      bolehBerlayar: gelombangM < 2.8
    };
  }

  /* Hitung kecepatan efektif sesaat (SOG) pada segmen/haluan tertentu */
  function hitungKecepatanEfektif(vMesin, bearingKapal, zona, cuaca) {
    if (vMesin <= 0) return 0;
    cuaca = cuaca || kondisiLautHari(18500, 'sukabangun_senghi');
    if (zona === 'sungai') {
      /* Di sungai tidak ada gelombang laut besar, hanya arus sungai pasang/surut (±1.8 km/j) */
      var arusSungai = (cuaca.pasangMuara || 0) * 1.4;
      return Math.max(2, Math.round((vMesin + arusSungai) * 10) / 10);
    }
    var diffArus = (cuaca.arusArah - bearingKapal) * DEG;
    var diffAngin = (cuaca.anginArah - bearingKapal) * DEG;
    var dArus = cuaca.arusKmh * Math.cos(diffArus); /* + bila searah (tailwind), - bila melawan (headcurrent) */
    var dAngin = cuaca.anginKmh * 0.14 * Math.cos(diffAngin); /* hambatan/dorongan aerodinamika kapal cepat */
    var dGel = -1.85 * Math.pow(Math.max(0, cuaca.gelombangM - 0.5), 1.35); /* hambatan hempasan ombak */
    var sog = Math.max(8, vMesin + dArus + dAngin + dGel);
    return Math.round(sog * 10) / 10;
  }

  /* Simulasi penuh waktu tempuh presisi per segmen (berangkat vs pulang esoknya bisa beda sesuai arah angin & arus!) */
  function estimasiPelayaran(ruteId, balik, hari, jmlMesinUtama, kecSungai, etapeIdx) {
    var det = detailJarakRute(ruteId, balik, etapeIdx);
    if (!det) return null;
    var cuaca = kondisiLautHari(hari, ruteId);
    var mUtama = Math.max(1, Math.min(4, jmlMesinUtama == null ? 2 : jmlMesinUtama));
    var vUtama = kecepatanUtama(ruteId, mUtama) || 45;
    var vSungai = Math.max(4, Math.min(15, kecSungai == null ? 13 : kecSungai));

    var totalJam = 0, jamSungai = 0, jamLaut = 0;
    var totalSogLaut = 0, kmLaut = 0;
    det.segmen.forEach(function (sg) {
      var vBase = sg.zona === 'sungai' ? vSungai : vUtama;
      var sog = hitungKecepatanEfektif(vBase, sg.bearing, sg.zona, cuaca);
      var tSg = sg.km / Math.max(1, sog);
      totalJam += tSg;
      if (sg.zona === 'sungai') jamSungai += tSg;
      else { jamLaut += tSg; totalSogLaut += sog * sg.km; kmLaut += sg.km; }
    });
    var rataSogLaut = kmLaut > 0 ? Math.round((totalSogLaut / kmLaut) * 10) / 10 : vUtama;
    var totalMenit = Math.round(totalJam * 60);
    var brgUtama = det.segmen.length ? det.segmen[Math.floor(det.segmen.length / 2)].bearing : 0;
    var sudutAngin = Math.cos((cuaca.anginArah - brgUtama) * DEG);
    var pengaruhAngin = sudutAngin > 0.25 ? 'Searah (membantu dorong)' : sudutAngin < -0.25 ? 'Berlawanan (menghambat)' : 'Menyamping';
    return {
      ruteId: ruteId,
      asal: det.asal,
      tujuan: det.tujuan,
      totalKm: det.totalKm,
      sungaiKm: det.sungaiKm,
      lautKm: det.lautKm,
      mesinUtama: mUtama,
      vMesinUtama: vUtama,
      vSungai: vSungai,
      rataSogLaut: rataSogLaut,
      totalJam: Math.round(totalJam * 100) / 100,
      totalMenit: totalMenit,
      jamTeks: Math.floor(totalMenit / 60) + 'j ' + (totalMenit % 60) + 'm',
      cuaca: cuaca,
      pengaruhAngin: pengaruhAngin
    };
  }

  /* ==========================================================================
     4. PETA VEKTOR INDONESIA ZOOMABLE (Garis Pantai + Batas Provinsi + Label Dinamis + Live GPS)
     ========================================================================== */
  /* P286: Garis pantai resolusi tinggi & akurat secara geografis (lon, lat) seluruh kepulauan Indonesia + sungai utama */
  var PULAU_VEKTOR = [
    /* Sumatra (Sabang/Aceh -> Medan -> Riau -> Jambi -> Palembang -> Lampung -> Bengkulu -> Padang -> Sibolga -> Meulaboh) */
    { nama: 'SUMATRA', warna: '#e6ecd6', pts: [
      [95.25,5.56],[95.85,5.42],[96.45,5.22],[97.15,5.18],[97.52,5.15],[97.95,4.45],[98.35,4.05],[98.68,3.78],[99.15,3.52],
      [99.62,3.25],[100.12,2.55],[100.82,2.08],[101.45,1.68],[102.18,1.52],[102.85,1.02],[103.35,0.65],[103.52,-0.15],
      [103.82,-0.88],[104.35,-1.18],[104.85,-1.65],[105.05,-2.28],[105.62,-2.45],[105.92,-3.18],[105.88,-4.25],[105.78,-5.18],
      [105.84,-5.87],[105.28,-5.52],[105.08,-5.88],[104.62,-5.92],[104.18,-5.45],[103.68,-4.95],[102.92,-4.45],[102.25,-3.82],
      [101.85,-3.12],[101.18,-2.48],[100.65,-1.65],[100.35,-0.95],[100.05,-0.32],[99.55,0.35],[99.15,0.85],[98.78,1.72],
      [98.15,2.22],[97.65,2.52],[97.15,3.25],[96.15,4.15],[95.55,4.92],[95.25,5.56]
    ] },
    /* Nias, Siberut, Batam/Bintan, Bangka, Belitung */
    { nama: '', warna: '#e6ecd6', pts: [[97.35,1.42],[97.85,1.18],[97.88,0.62],[97.45,0.78],[97.35,1.42]] },
    { nama: '', warna: '#e6ecd6', pts: [[98.75,-1.05],[99.25,-1.35],[99.15,-1.85],[98.78,-1.55],[98.75,-1.05]] },
    { nama: '', warna: '#e6ecd6', pts: [[103.92,1.18],[104.18,1.15],[104.15,0.92],[103.92,0.98],[103.92,1.18]] },
    { nama: '', warna: '#e6ecd6', pts: [[104.25,1.18],[104.72,1.15],[104.65,0.82],[104.28,0.88],[104.25,1.18]] },
    { nama: 'BANGKA', warna: '#e6ecd6', pts: [[105.16,-1.92],[105.62,-1.52],[106.05,-1.55],[106.28,-2.15],[106.78,-2.52],[106.68,-2.98],[106.25,-3.08],[105.82,-2.65],[105.45,-2.35],[105.16,-1.92]] },
    { nama: 'BELITUNG', warna: '#e6ecd6', pts: [[107.55,-2.62],[108.02,-2.55],[108.28,-2.85],[108.22,-3.22],[107.75,-3.24],[107.55,-2.95],[107.55,-2.62]] },
    /* Jawa (Ujung Kulon -> Merak -> Teluk Jakarta -> Karawang -> Indramayu -> Cirebon -> Tegal -> Semarang -> Muria -> Tuban -> Surabaya -> Situbondo -> Banyuwangi -> Jember -> Malang -> Pacitan -> Jogja -> Cilacap -> Pangandaran -> Sukabumi -> Ujung Kulon) */
    { nama: 'JAWA', warna: '#e6ecd6', pts: [
      [105.22,-6.78],[105.48,-6.48],[105.86,-6.18],[106.02,-5.88],[106.35,-5.96],[106.78,-6.08],[106.95,-6.05],[107.12,-5.94],
      [107.62,-6.18],[108.28,-6.22],[108.58,-6.68],[108.92,-6.82],[109.45,-6.86],[110.05,-6.88],[110.42,-6.94],[110.68,-6.58],
      [111.02,-6.45],[111.38,-6.68],[111.95,-6.85],[112.55,-6.88],[112.75,-7.18],[112.92,-7.58],[113.48,-7.72],[114.08,-7.72],
      [114.44,-7.88],[114.42,-8.22],[114.46,-8.68],[113.95,-8.58],[113.42,-8.42],[112.88,-8.36],[112.22,-8.38],[111.52,-8.32],
      [110.95,-8.22],[110.42,-8.04],[109.85,-7.85],[109.12,-7.75],[108.62,-7.72],[108.15,-7.78],[107.45,-7.52],[106.78,-7.25],
      [106.42,-7.05],[105.85,-6.95],[105.22,-6.78]
    ] },
    /* Madura */
    { nama: 'MADURA', warna: '#e6ecd6', pts: [[112.70,-6.95],[113.15,-6.88],[113.68,-6.89],[114.08,-6.96],[114.02,-7.15],[113.52,-7.22],[113.05,-7.24],[112.70,-7.12],[112.70,-6.95]] },
    /* Bali & Nusa Penida */
    { nama: 'BALI', warna: '#e6ecd6', pts: [[114.43,-8.16],[114.78,-8.12],[115.12,-8.07],[115.48,-8.18],[115.68,-8.36],[115.58,-8.54],[115.32,-8.62],[115.22,-8.82],[115.08,-8.83],[115.08,-8.65],[114.78,-8.45],[114.55,-8.35],[114.43,-8.16]] },
    /* Lombok, Sumbawa, Flores, Sumba, Timor */
    { nama: 'LOMBOK', warna: '#e6ecd6', pts: [[115.86,-8.42],[116.18,-8.22],[116.58,-8.25],[116.72,-8.68],[116.45,-8.92],[115.95,-8.88],[115.86,-8.42]] },
    { nama: 'SUMBAWA', warna: '#e6ecd6', pts: [[116.76,-8.52],[117.18,-8.35],[117.68,-8.42],[118.02,-8.15],[118.58,-8.22],[119.16,-8.52],[119.05,-8.88],[118.45,-8.92],[117.78,-9.05],[116.82,-9.02],[116.76,-8.52]] },
    { nama: 'FLORES', warna: '#e6ecd6', pts: [[119.82,-8.48],[120.42,-8.35],[121.15,-8.42],[122.05,-8.32],[122.92,-8.18],[123.08,-8.52],[122.35,-8.72],[121.48,-8.88],[120.52,-8.86],[119.85,-8.78],[119.82,-8.48]] },
    { nama: 'SUMBA', warna: '#e6ecd6', pts: [[118.98,-9.56],[119.65,-9.35],[120.28,-9.42],[120.82,-9.95],[120.42,-10.32],[119.68,-9.92],[118.98,-9.56]] },
    { nama: 'TIMOR', warna: '#e6ecd6', pts: [[123.42,-10.28],[123.95,-9.85],[124.75,-9.25],[125.65,-8.85],[126.75,-8.42],[127.25,-8.58],[126.25,-9.08],[125.15,-9.52],[124.25,-10.12],[123.42,-10.28]] },
    /* KALIMANTAN (Resolusi tinggi: Sambas/Tj.Datu -> Singkawang -> Pontianak/Kapuas -> Padang Tikar -> Pulau Maya -> Sukadana -> Ketapang/Pawan -> Kendawangan -> Kumai -> Sampit -> Banjarmasin -> Kotabaru -> Balikpapan -> Delta Mahakam -> Bontang -> Mangkalihat -> Berau -> Tarakan -> Nunukan -> Sabah -> Brunei -> Sarawak -> Tj.Datu) */
    { nama: 'KALIMANTAN', warna: '#e4ebd3', pts: [
      [109.62,2.08],[110.35,1.65],[111.15,1.72],[111.42,2.45],[112.45,3.02],[113.65,3.85],[114.55,4.85],[115.22,5.08],
      [115.65,5.88],[116.75,7.02],[117.65,6.42],[118.65,5.42],[119.22,5.18],[118.58,4.35],[117.85,4.18],[117.68,3.52],
      [117.45,3.05],[117.88,2.15],[118.22,1.65],[118.96,1.02],[118.45,0.75],[117.85,0.68],[117.52,0.12],[117.45,-0.52],
      [117.15,-0.98],[116.82,-1.28],[116.52,-1.95],[116.45,-2.65],[116.12,-3.48],[115.88,-3.85],[115.22,-4.08],[114.55,-4.15],
      [114.35,-3.55],[113.95,-3.35],[113.32,-3.28],[112.92,-3.08],[112.35,-3.22],[111.78,-3.12],[111.42,-2.95],[110.95,-2.98],
      [110.22,-2.98],[110.12,-2.48],[109.98,-1.92],[109.92,-1.52],[109.85,-1.22],[109.42,-0.88],[109.25,-0.48],[109.12,-0.08],
      [109.02,0.35],[108.92,0.88],[108.98,1.35],[109.32,1.82],[109.62,2.08]
    ] },
    /* Pulau Laut (Kalsel) & Pulau Maya (Kalbar) */
    { nama: '', warna: '#e4ebd3', pts: [[116.05,-3.25],[116.28,-3.32],[116.22,-4.05],[116.02,-3.95],[116.05,-3.25]] },
    { nama: '', warna: '#e4ebd3', pts: [[109.32,-0.98],[109.68,-1.02],[109.65,-1.32],[109.32,-1.28],[109.32,-0.98]] },
    /* SULAWESI (4 semenanjung akurat: Makassar, Mamuju, Palu, Gorontalo, Manado, Luwuk, Kendari, Kolaka) */
    { nama: 'SULAWESI', warna: '#e6ecd6', pts: [
      [119.38,-5.58],[119.38,-4.95],[119.62,-4.15],[119.12,-3.45],[118.82,-2.65],[119.35,-1.65],[119.82,-0.78],[120.12,0.35],
      [120.78,0.98],[121.85,1.02],[123.15,0.85],[124.25,1.25],[125.12,1.65],[125.18,1.35],[124.45,0.58],[123.35,0.38],
      [122.15,0.45],[121.15,0.42],[120.12,-0.15],[120.38,-0.88],[121.45,-1.18],[122.45,-0.75],[123.42,-0.82],[122.95,-1.42],
      [121.65,-1.95],[122.12,-2.72],[122.68,-3.85],[122.82,-4.42],[122.18,-4.85],[121.55,-4.52],[121.45,-3.92],[120.95,-2.88],
      [120.38,-2.72],[120.32,-3.55],[120.42,-4.55],[120.42,-5.45],[119.85,-5.62],[119.38,-5.58]
    ] },
    /* Halmahera & Seram (Maluku) */
    { nama: 'MALUKU', warna: '#e6ecd6', pts: [[127.62,2.15],[128.18,1.55],[128.65,1.18],[128.25,0.58],[128.88,-0.15],[128.35,-0.85],[127.95,-0.12],[127.45,0.85],[127.62,2.15]] },
    { nama: '', warna: '#e6ecd6', pts: [[127.95,-3.02],[129.45,-2.85],[130.72,-3.22],[130.78,-3.72],[129.35,-3.48],[128.12,-3.52],[127.95,-3.02]] },
    /* PAPUA (Kepala Burung, Teluk Cenderawasih, Jayapura, Merauke, Mimika, Fakfak) */
    { nama: 'PAPUA', warna: '#e4ebd3', pts: [
      [130.95,-1.12],[131.65,-0.78],[132.55,-0.42],[133.95,-0.78],[134.18,-1.55],[134.25,-2.52],[135.42,-3.32],[136.25,-2.35],
      [137.45,-1.72],[138.95,-1.98],[140.72,-2.52],[141.00,-2.60],[141.00,-9.10],[140.42,-8.48],[139.05,-8.22],[138.15,-6.92],
      [137.75,-5.55],[136.55,-4.78],[135.45,-4.52],[134.25,-4.05],[133.42,-3.78],[132.45,-2.95],[132.95,-2.28],[132.15,-2.12],
      [131.32,-1.65],[130.95,-1.12]
    ] },
    /* Semenanjung Malaysia & Singapura (tetangga) */
    { nama: 'MALAYSIA', warna: '#eceef0', luar: true, pts: [[100.12,6.45],[102.22,6.18],[103.35,4.85],[103.52,3.42],[104.22,1.35],[103.55,1.26],[102.62,1.88],[101.55,2.78],[100.65,4.15],[100.18,5.42],[100.12,6.45]] }
  ];

  /* Garis batas provinsi & negara di darat (gaya peta vektor Google Maps) */
  var BATAS_PROV = [
    /* Batas Indonesia–Malaysia di Kalimantan */
    { negara: true, pts: [[109.6,1.65],[110.6,0.95],[112.1,1.35],[113.8,1.55],[115.2,3.45],[115.9,4.25],[117.85,4.18]] },
    /* Kalbar – Kalteng */
    { pts: [[110.75,-2.95],[111.2,-1.85],[112.4,-0.65],[113.9,0.75]] },
    /* Kalteng – Kalsel */
    { pts: [[114.6,-4.12],[114.7,-2.45],[115.6,-1.65]] },
    /* Kalteng/Kalsel – Kaltim */
    { pts: [[116.15,-3.65],[115.6,-1.65],[114.9,-0.45],[113.9,0.75]] },
    /* Kaltim – Kaltara */
    { pts: [[115.0,1.45],[116.5,2.25],[117.7,2.45]] },
    /* Jawa: Banten–DKI–Jabar–Jateng–DIY–Jatim */
    { pts: [[106.5,-6.05],[106.45,-6.95]] }, /* Banten-Jabar */
    { pts: [[108.75,-6.78],[108.82,-7.68]] }, /* Jabar-Jateng */
    { pts: [[110.05,-7.85],[110.42,-7.62],[110.75,-8.15]] }, /* DIY */
    { pts: [[111.55,-6.72],[111.25,-7.55],[110.95,-8.15]] }, /* Jateng-Jatim */
    /* Sumatra batas provinsi kasar */
    { pts: [[97.9,2.1],[98.3,3.8]] },
    { pts: [[99.2,0.8],[100.8,2.1]] },
    { pts: [[100.9,-2.2],[103.5,0.8]] },
    { pts: [[103.9,-5.2],[105.8,-4.1]] }
  ];

  /* Label Laut & Wilayah Provinsi utama untuk skala peta vektor */
  var LABEL_WILAYAH = [
    { nama: 'LAUT JAWA', lat: -5.1, lon: 110.2, jenis: 'laut', minZ: 1.0 },
    { nama: 'SELAT KARIMATA', lat: -2.2, lon: 108.2, jenis: 'laut', minZ: 1.0 },
    { nama: 'LAUT NATUNA', lat: 2.2, lon: 106.5, jenis: 'laut', minZ: 1.0 },
    { nama: 'SELAT MAKASSAR', lat: -2.0, lon: 118.0, jenis: 'laut', minZ: 1.0 },
    { nama: 'LAUT FLORES', lat: -7.2, lon: 121.0, jenis: 'laut', minZ: 1.2 },
    { nama: 'SAMUDRA HINDIA', lat: -9.8, lon: 107.5, jenis: 'laut', minZ: 1.0 },
    { nama: 'Kalimantan Barat', lat: -0.2, lon: 110.8, jenis: 'prov', minZ: 1.2 },
    { nama: 'Kalimantan Tengah', lat: -1.6, lon: 113.4, jenis: 'prov', minZ: 1.2 },
    { nama: 'Kalimantan Selatan', lat: -2.9, lon: 115.4, jenis: 'prov', minZ: 1.4 },
    { nama: 'Kalimantan Timur', lat: 0.4, lon: 116.4, jenis: 'prov', minZ: 1.2 },
    { nama: 'Kalimantan Utara', lat: 3.1, lon: 116.4, jenis: 'prov', minZ: 1.4 },
    { nama: 'DKI Jakarta', lat: -6.22, lon: 106.85, jenis: 'prov', minZ: 1.3 },
    { nama: 'Banten', lat: -6.45, lon: 106.10, jenis: 'prov', minZ: 1.6 },
    { nama: 'Jawa Barat', lat: -6.95, lon: 107.60, jenis: 'prov', minZ: 1.4 },
    { nama: 'Jawa Tengah', lat: -7.25, lon: 110.20, jenis: 'prov', minZ: 1.4 },
    { nama: 'DI Yogyakarta', lat: -7.85, lon: 110.38, jenis: 'prov', minZ: 1.8 },
    { nama: 'Jawa Timur', lat: -7.65, lon: 112.70, jenis: 'prov', minZ: 1.3 },
    { nama: 'Bali', lat: -8.42, lon: 115.18, jenis: 'prov', minZ: 1.5 },
    { nama: 'NTB', lat: -8.65, lon: 117.40, jenis: 'prov', minZ: 1.5 },
    { nama: 'NTT', lat: -8.70, lon: 121.40, jenis: 'prov', minZ: 1.4 },
    { nama: 'Sumatera Utara', lat: 2.3, lon: 99.1, jenis: 'prov', minZ: 1.4 },
    { nama: 'Sulawesi Selatan', lat: -4.2, lon: 119.9, jenis: 'prov', minZ: 1.4 },
    { nama: 'Papua', lat: -4.2, lon: 138.0, jenis: 'prov', minZ: 1.1 }
  ];

  /* State kamera interaktif (tetap tersimpan saat re-render) */
  var CAM = {
    lon: 110.2,
    lat: -2.4,
    zoom: 2.4,
    ruteSorot: 'sukabangun_senghi'
  };

  function aturKamera(lon, lat, zoom, ruteSorot) {
    if (lon != null) CAM.lon = Math.max(94, Math.min(142, lon));
    if (lat != null) CAM.lat = Math.max(-11.5, Math.min(7.0, lat));
    if (zoom != null) CAM.zoom = Math.max(0.85, Math.min(16, zoom));
    if (ruteSorot !== undefined) CAM.ruteSorot = ruteSorot;
  }

  function koordinatPemain(S) {
    if (S && S.kapalExpress && S.kapalExpress.trip && S.kapalExpress.trip.lat != null) {
      return { lat: S.kapalExpress.trip.lat, lon: S.kapalExpress.trip.lon, nama: 'Kapal Express (Live)', isKapal: true, heading: S.kapalExpress.trip.heading || 0 };
    }
    if (S && S.ojek && S.ojek.lokasi && S.ojek.lokasi.lat != null) {
      return { lat: S.ojek.lokasi.lat, lon: S.ojek.lokasi.lon, nama: S.ojek.lokasi.kecNama || 'Posisimu' };
    }
    var W = g.KK_WILAYAH;
    var kid = (S && S.rumah && S.rumah.wilayah && S.rumah.wilayah.kabId) || (S && S.kota) || 'pontianak';
    if (W && W.titikAwal) {
      var t0 = W.titikAwal(kid);
      if (t0 && t0.lat != null) return { lat: t0.lat, lon: t0.lon, nama: t0.kabNama || kid };
    }
    return { lat: -0.0225, lon: 109.3422, nama: 'Pontianak' };
  }

  function gambarPetaIndonesia(canvas, S, opts) {
    if (!canvas || !canvas.getContext) return false;
    opts = opts || {};
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var rectW = Math.max(300, canvas.clientWidth || 360);
    var rectH = Math.max(220, canvas.clientHeight || 270);
    if (canvas.width !== Math.round(rectW * dpr) || canvas.height !== Math.round(rectH * dpr)) {
      canvas.width = Math.round(rectW * dpr);
      canvas.height = Math.round(rectH * dpr);
    }
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var W = rectW, H = rectH;

    /* Skala proyeksi: pada zoom=1, seluruh Indonesia (47° lon) muat di lebar canvas */
    var pxPerDeg = (W / 47) * CAM.zoom;
    function toXY(lat, lon) {
      return [
        W * 0.5 + (lon - CAM.lon) * pxPerDeg,
        H * 0.5 - (lat - CAM.lat) * pxPerDeg * 1.02
      ];
    }

    /* 1. Lautan gaya peta vektor Google Maps */
    var grLaut = ctx.createLinearGradient(0, 0, 0, H);
    grLaut.addColorStop(0, '#c6e2f7');
    grLaut.addColorStop(1, '#b6d8f2');
    ctx.fillStyle = grLaut;
    ctx.fillRect(0, 0, W, H);

    /* Garis grid lintang/bujur halus */
    ctx.strokeStyle = 'rgba(255,255,255,0.34)';
    ctx.lineWidth = 0.7;
    var stepG = CAM.zoom >= 6 ? 0.5 : CAM.zoom >= 3 ? 1 : CAM.zoom >= 1.6 ? 2 : 5;
    for (var glon = 95; glon <= 141; glon += stepG) {
      var gx = toXY(0, glon)[0];
      if (gx >= 0 && gx <= W) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
    }
    for (var glat = -10; glat <= 6; glat += stepG) {
      var gy = toXY(glat, 110)[1];
      if (gy >= 0 && gy <= H) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
    }
    /* Garis Khatulistiwa 0° khusus */
    var yEq = toXY(0, 110)[1];
    if (yEq >= 0 && yEq <= H) {
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(217,119,6,0.35)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, yEq); ctx.lineTo(W, yEq); ctx.stroke();
      ctx.restore();
    }

    /* 2. Daratan Pulau-Pulau Indonesia (Garis pantai tegas & bersih) */
    PULAU_VEKTOR.forEach(function (pl) {
      ctx.beginPath();
      pl.pts.forEach(function (pt, idx) {
        var xy = toXY(pt[1], pt[0]);
        if (idx === 0) ctx.moveTo(xy[0], xy[1]); else ctx.lineTo(xy[0], xy[1]);
      });
      ctx.closePath();
      ctx.fillStyle = pl.warna || '#e8ecd8';
      ctx.fill();
      ctx.strokeStyle = pl.luar ? '#cbd5e1' : '#8ea885';
      ctx.lineWidth = Math.min(1.8, 0.8 + CAM.zoom * 0.14);
      ctx.stroke();
    });

    /* 3. Batas Wilayah Provinsi & Negara */
    BATAS_PROV.forEach(function (bt) {
      ctx.save();
      ctx.beginPath();
      bt.pts.forEach(function (pt, idx) {
        var xy = toXY(pt[1], pt[0]);
        if (idx === 0) ctx.moveTo(xy[0], xy[1]); else ctx.lineTo(xy[0], xy[1]);
      });
      ctx.strokeStyle = bt.negara ? 'rgba(100,116,139,0.75)' : 'rgba(148,163,184,0.65)';
      ctx.lineWidth = bt.negara ? 1.4 : 0.95;
      ctx.setLineDash(bt.negara ? [6, 3] : [3, 3]);
      ctx.stroke();
      ctx.restore();
    });

    /* 3b. Alur Sungai Besar Utama (Kapuas, Pawan, Barito, Mahakam, Musi) saat zoom >= 2.2 */
    if (CAM.zoom >= 2.2) {
      var SUNGAI_VEK = [
        [[109.12,-0.06],[109.34,-0.02],[109.95,0.05],[110.60,0.12],[111.49,0.07],[112.92,0.85]], /* Sungai Kapuas */
        [[109.92,-1.83],[109.96,-1.85],[110.22,-1.78],[110.58,-1.55]],                             /* Sungai Pawan */
        [[114.55,-3.55],[114.58,-3.32],[114.78,-2.45],[114.88,-0.95]],                             /* Sungai Barito */
        [[117.45,-0.58],[117.15,-0.50],[116.62,-0.25],[115.65,-0.15]],                             /* Sungai Mahakam */
        [[104.88,-2.35],[104.75,-2.99],[104.22,-3.25]]                                             /* Sungai Musi */
      ];
      ctx.save(); ctx.strokeStyle = 'rgba(56,189,248,0.68)'; ctx.lineWidth = Math.min(2.4, 0.9 + CAM.zoom * 0.16);
      SUNGAI_VEK.forEach(function (sg) {
        ctx.beginPath();
        sg.forEach(function (pt, idx) { var xy = toXY(pt[1], pt[0]); if (idx === 0) ctx.moveTo(xy[0], xy[1]); else ctx.lineTo(xy[0], xy[1]); });
        ctx.stroke();
      });
      ctx.restore();
    }

    /* 4. Rute Kapal Express (garis navigasi laut + gosong dangkal saat zoom tinggi) */
    Object.keys(RUTE_LAUT).forEach(function (rid) {
      var rt = RUTE_LAUT[rid];
      var sorot = CAM.ruteSorot === rid;
      ctx.save();
      ctx.beginPath();
      rt.waypoints.forEach(function (wp, i) {
        var xy = toXY(wp.lat, wp.lon);
        if (i === 0) ctx.moveTo(xy[0], xy[1]); else ctx.lineTo(xy[0], xy[1]);
      });
      ctx.strokeStyle = sorot ? '#0284c7' : 'rgba(14,116,144,0.45)';
      ctx.lineWidth = sorot ? 2.4 : 1.3;
      ctx.setLineDash(sorot ? [6, 4] : [3, 4]);
      ctx.stroke();
      ctx.restore();

      /* Tampilkan titik laut dangkal / gosong pasir saat zoom >= 3.2 */
      if (CAM.zoom >= 3.2 && rt.gosongDangkal) {
        rt.gosongDangkal.forEach(function (gs) {
          var xy = toXY(gs.lat, gs.lon);
          if (xy[0] < -20 || xy[0] > W + 20 || xy[1] < -20 || xy[1] > H + 20) return;
          var rPx = Math.max(4, (gs.rKm / 111) * pxPerDeg);
          ctx.fillStyle = 'rgba(245,158,11,0.34)';
          ctx.strokeStyle = 'rgba(217,119,6,0.8)';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(xy[0], xy[1], rPx, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          if (CAM.zoom >= 5.0) {
            ctx.font = '700 8.5px system-ui, sans-serif';
            ctx.fillStyle = '#92400e';
            ctx.textAlign = 'center';
            ctx.fillText('⚠️ ' + gs.nama, xy[0], xy[1] - rPx - 3);
          }
        });
      }
    });

    /* 5. Label Laut & Nama Provinsi (anti-tumpuk) */
    var boxes = [];
    function bolehTulis(x, y, w, h) {
      if (x < 6 || x + w > W - 6 || y < 8 || y + h > H - 8) return false;
      for (var i = 0; i < boxes.length; i++) {
        var b = boxes[i];
        if (x < b[0] + b[2] && x + w > b[0] && y < b[1] + b[3] && y + h > b[1]) return false;
      }
      boxes.push([x, y, w, h]);
      return true;
    }

    LABEL_WILAYAH.forEach(function (lb) {
      if (CAM.zoom < lb.minZ) return;
      var xy = toXY(lb.lat, lb.lon);
      ctx.font = lb.jenis === 'laut' ? 'italic 700 9px system-ui, sans-serif' : '700 9.5px system-ui, sans-serif';
      var tw = ctx.measureText(lb.nama).width + 6;
      if (!bolehTulis(xy[0] - tw / 2, xy[1] - 6, tw, 12)) return;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = lb.jenis === 'laut' ? 'rgba(3,105,161,0.58)' : 'rgba(51,65,85,0.78)';
      ctx.fillText(lb.nama, xy[0], xy[1]);
    });

    /* 6. Nama Kabupaten / Kota dari KK_WILAYAH saat zoom >= 2.3 (otomatis menampilkan semua provinsi terpetakan!) */
    var WData = g.KK_WILAYAH;
    if (CAM.zoom >= 2.3 && WData && WData.provinsi) {
      Object.keys(WData.provinsi).forEach(function (pid) {
        var pr = WData.provinsi[pid];
        if (!pr || pr.luarNegeri || !pr.data) return;
        Object.keys(pr.data).forEach(function (kid) {
          var kb = pr.data[kid];
          if (!kb || !kb.kec || !kb.kec[0]) return;
          var k0 = kb.kec[0];
          var xy = toXY(k0.lat, k0.lon);
          if (xy[0] < 4 || xy[0] > W - 4 || xy[1] < 4 || xy[1] > H - 4) return;
          ctx.fillStyle = '#475569';
          ctx.beginPath(); ctx.arc(xy[0], xy[1], 2.2, 0, Math.PI * 2); ctx.fill();
          var nmK = String(kb.nama || kid).replace(/^Kab\.\s*|^Kota\s*/i, '');
          ctx.font = '600 8.5px system-ui, sans-serif';
          var tw = ctx.measureText(nmK).width + 6;
          if (bolehTulis(xy[0] + 4, xy[1] - 5, tw, 11)) {
            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
            ctx.fillStyle = '#334155';
            ctx.fillText(nmK, xy[0] + 5, xy[1]);
          }
          /* Kecamatan muncul saat zoom tinggi (>= 6.5) */
          if (CAM.zoom >= 6.5) {
            kb.kec.forEach(function (kc) {
              var kxy = toXY(kc.lat, kc.lon);
              if (kxy[0] < 6 || kxy[0] > W - 6 || kxy[1] < 6 || kxy[1] > H - 6) return;
              ctx.fillStyle = '#94a3b8';
              ctx.beginPath(); ctx.arc(kxy[0], kxy[1], 1.5, 0, Math.PI * 2); ctx.fill();
              ctx.font = '500 7.5px system-ui, sans-serif';
              var twc = ctx.measureText(kc.nama).width + 4;
              if (bolehTulis(kxy[0] + 3, kxy[1] - 4, twc, 9)) {
                ctx.textAlign = 'left'; ctx.fillStyle = '#64748b';
                ctx.fillText(kc.nama, kxy[0] + 4, kxy[1]);
              }
            });
          }
        });
      });
    }

    /* 7. Marker Pelabuhan Asli Indonesia (biru=aktif/terpetakan, abu=belum dipetakan) */
    daftarPelabuhan(false).forEach(function (pl) {
      if (!pl.aktifTahap1 && !pl.aktifTransit && CAM.zoom < 1.8) return;
      var xy = toXY(pl.lat, pl.lon);
      if (xy[0] < -10 || xy[0] > W + 10 || xy[1] < -10 || xy[1] > H + 10) return;
      var sorotPel = !!(pl.aktifTahap1 || pl.aktifTransit);
      ctx.fillStyle = sorotPel ? '#0369a1' : pl.bisaDikunjungi ? '#0f766e' : '#94a3b8';
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(xy[0], xy[1], sorotPel ? 4.6 : 3.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.font = sorotPel ? '800 9.5px system-ui, sans-serif' : '700 8.5px system-ui, sans-serif';
      var lblP = '⚓ ' + (sorotPel ? pl.nama.replace('Pelabuhan ', '') : pl.kota);
      var twp = ctx.measureText(lblP).width + 8;
      if (bolehTulis(xy[0] + 6, xy[1] - 6, twp, 13)) {
        ctx.fillStyle = 'rgba(255,255,255,0.88)';
        ctx.fillRect(xy[0] + 5, xy[1] - 6.5, twp - 2, 13);
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillStyle = pl.bisaDikunjungi ? '#0c4a6e' : '#64748b';
        ctx.fillText(lblP, xy[0] + 8, xy[1]);
      }
    });

    /* 8. Live GPS Tracker Posisi Pemain / Kapal */
    var gps = opts.gps || koordinatPemain(S);
    if (gps && gps.lat != null) {
      var gxy = toXY(gps.lat, gps.lon);
      if (gxy[0] >= -10 && gxy[0] <= W + 10 && gxy[1] >= -10 && gxy[1] <= H + 10) {
        ctx.fillStyle = 'rgba(37,99,235,0.22)';
        ctx.beginPath(); ctx.arc(gxy[0], gxy[1], 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#2563eb'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(gxy[0], gxy[1], 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }

    /* 9. Skala Jarak Presisi (km) & Info Zoom di Pojok Bawah */
    var kmPer50Px = Math.round((50 / pxPerDeg) * 111);
    var skalaLabel = kmPer50Px >= 1 ? (kmPer50Px + ' km') : (Math.round(kmPer50Px * 1000) + ' m');
    ctx.fillStyle = 'rgba(255,255,255,0.86)';
    ctx.fillRect(8, H - 24, 118, 17);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(14, H - 12); ctx.lineTo(64, H - 12); ctx.moveTo(14, H - 16); ctx.lineTo(14, H - 12); ctx.moveTo(64, H - 16); ctx.lineTo(64, H - 12); ctx.stroke();
    ctx.font = '700 9px system-ui, sans-serif'; ctx.fillStyle = '#0f172a'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(skalaLabel + ' · ' + CAM.zoom.toFixed(1) + '×', 69, H - 15);
    return true;
  }

  /* Pasang interaksi geser (pan) + zoom (wheel / pinch) langsung pada elemen canvas peta */
  function pasangInteraksiPeta(canvas, S) {
    if (!canvas || canvas._kkMapBound) return;
    canvas._kkMapBound = true;
    var drag = false, lx = 0, ly = 0, pinchDist = 0;

    function gambarUlang() { gambarPetaIndonesia(canvas, S); }

    canvas.addEventListener('pointerdown', function (e) {
      drag = true; lx = e.clientX; ly = e.clientY;
      if (canvas.setPointerCapture) try { canvas.setPointerCapture(e.pointerId); } catch (er) {}
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - lx, dy = e.clientY - ly;
      lx = e.clientX; ly = e.clientY;
      var pxPerDeg = (Math.max(300, canvas.clientWidth || 360) / 47) * CAM.zoom;
      aturKamera(CAM.lon - dx / pxPerDeg, CAM.lat + dy / (pxPerDeg * 1.02), CAM.zoom);
      gambarUlang();
    });
    canvas.addEventListener('pointerup', function () { drag = false; });
    canvas.addEventListener('pointercancel', function () { drag = false; });
    canvas.addEventListener('wheel', function (e) {
      e.preventDefault();
      var faktor = e.deltaY < 0 ? 1.25 : 0.8;
      aturKamera(CAM.lon, CAM.lat, CAM.zoom * faktor);
      gambarUlang();
    }, { passive: false });
    canvas.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length === 2) {
        drag = false;
        var dx = e.touches[0].clientX - e.touches[1].clientX;
        var dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchDist = Math.hypot(dx, dy);
      }
    }, { passive: true });
    canvas.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches.length === 2 && pinchDist > 0) {
        e.preventDefault();
        var dx = e.touches[0].clientX - e.touches[1].clientX;
        var dy = e.touches[0].clientY - e.touches[1].clientY;
        var nd = Math.hypot(dx, dy);
        aturKamera(CAM.lon, CAM.lat, CAM.zoom * (nd / pinchDist));
        pinchDist = nd;
        gambarUlang();
      }
    }, { passive: false });
  }

  g.KK_MARITIM = {
    PELABUHAN: PELABUHAN,
    RUTE_LAUT: RUTE_LAUT,
    KECEPATAN_MESIN: KECEPATAN_MESIN,
    CAM: CAM,
    jarakKm: jarakKm,
    bearingDeg: bearingDeg,
    namaArahAngin: namaArahAngin,
    provinsiTerpetakan: provinsiTerpetakan,
    pelabuhanBisaDikunjungi: pelabuhanBisaDikunjungi,
    daftarPelabuhan: daftarPelabuhan,
    detailEtapeRute: detailEtapeRute,
    detailJarakRute: detailJarakRute,
    kecepatanUtama: kecepatanUtama,
    kondisiLautHari: kondisiLautHari,
    hitungKecepatanEfektif: hitungKecepatanEfektif,
    estimasiPelayaran: estimasiPelayaran,
    koordinatPemain: koordinatPemain,
    aturKamera: aturKamera,
    gambarPetaIndonesia: gambarPetaIndonesia,
    pasangInteraksiPeta: pasangInteraksiPeta
  };
})(typeof window !== 'undefined' ? window : this);
