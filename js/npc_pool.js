/* npc_pool.js — P83 (Fase B):
   1) Pool 2.000 karakter unik (1.000 cowok + 1.000 cewek), nama 100% unik & wajah 100% unik (tanpa duplikat), sinkron avatar & foto profil.
   2) Interaksi NPC di tempat umum + Event NPC acak mendekati pemain (beragam sifat termasuk penipu & penawar jasa).
   3) Sistem 4 Sosial Media (IG, Threads, X, Facebook): instal/uninstall mandiri, 4 foto IG selalu unik, post tulisan, reaksi & kenalan.
   4) MiChat sakelar Online jasa companion + notifikasi order & reward tarif. */
(function (g) {
  'use strict';

  /* 40 nama depan cowok × 30 nama belakang = 1.200 kombinasi unik (dipakai 1.000 indeks tanpa duplikat) */
  var DEPAN_L = [
    'Aditya', 'Agung', 'Ahmad', 'Aldi', 'Alif', 'Andi', 'Andre', 'Angga', 'Ardi', 'Arief',
    'Bagas', 'Bayu', 'Bima', 'Budi', 'Candra', 'Daffa', 'Dani', 'Dedi', 'Dimas', 'Doni',
    'Eko', 'Fajar', 'Farhan', 'Fikri', 'Galih', 'Gilang', 'Hadi', 'Hendra', 'Ilham', 'Irfan',
    'Kevin', 'Lukman', 'Naufal', 'Raka', 'Rendi', 'Reza', 'Rian', 'Rizky', 'Satria', 'Yoga'
  ];
  var BELAKANG_L = [
    'Pratama', 'Saputra', 'Wijaya', 'Nugroho', 'Setiawan', 'Kurniawan', 'Santoso', 'Gunawan', 'Mahendra', 'Kusuma',
    'Ramadhan', 'Hidayat', 'Wibowo', 'Permana', 'Fauzan', 'Hakim', 'Putra', 'Syahputra', 'Prasetyo', 'Mulyadi',
    'Hermawan', 'Firmansyah', 'Utomo', 'Sanjaya', 'Baskoro', 'Lesmana', 'Suryadi', 'Pangestu', 'Alfarizi', 'Nugraha'
  ];

  /* 40 nama depan cewek × 30 nama belakang = 1.200 kombinasi unik (dipakai 1.000 indeks tanpa duplikat) */
  var DEPAN_P = [
    'Aisyah', 'Alya', 'Amanda', 'Anisa', 'Aulia', 'Ayu', 'Bella', 'Bunga', 'Cinta', 'Citra',
    'Dewi', 'Dina', 'Dinda', 'Elsa', 'Fanny', 'Fitri', 'Gita', 'Hana', 'Indah', 'Intan',
    'Jessica', 'Karina', 'Kirana', 'Laras', 'Lestari', 'Maya', 'Melati', 'Nabila', 'Nadia', 'Putri',
    'Rani', 'Ratna', 'Rina', 'Salsa', 'Sari', 'Sinta', 'Syifa', 'Tiara', 'Vina', 'Wulan'
  ];
  var BELAKANG_P = [
    'Putri', 'Wulandari', 'Anggraini', 'Puspitasari', 'Maharani', 'Permata', 'Handayani', 'Azzahra', 'Safitri', 'Larasati',
    'Rahmawati', 'Amelia', 'Kusuma', 'Ningsih', 'Kartika', 'Sartika', 'Melani', 'Cahyani', 'Oktaviani', 'Pratiwi',
    'Novita', 'Kamilah', 'Salsabila', 'Fadilah', 'Utami', 'Widya', 'Pramesti', 'Maulida', 'Kirani', 'Nurlita'
  ];

  var KERJA_L = [
    'Karyawan Swasta', 'Programmer', 'Barista Kafe', 'Mekanik Bengkel', 'Fotografer', 'Mahasiswa S1',
    'Sales Otomotif', 'Kurir Ekspedisi', 'Editor Video', 'Pengusaha Kuliner', 'Teknisi Jaringan', 'Arsitek Muda',
    'Staf Logistik', 'Pegawai BUMN', 'Guru Olahraga', 'Desainer UI/UX', 'Manajer Proyek', 'Dokter Muda',
    'Konsultan Bisnis', 'Musisi Akustik', 'Analis Data', 'Pilot Junior', 'Akuntan', 'Content Creator'
  ];
  var KERJA_P = [
    'Perawat RS', 'Pegawai Bank', 'Barista Kafe', 'Mahasiswi S1', 'Desainer Grafis', 'Guru SD',
    'Apoteker', 'Content Creator', 'Admin Kantor', 'Teller Bank', 'Make Up Artist', 'Owner Olshop',
    'Customer Service', 'Staf HRD', 'Fotografer', 'Bidan Klinik', 'Akuntan', 'Dokter Muda',
    'Arsitek Interior', 'Pramugari', 'Model Katalog', 'Psikolog Muda', 'Chef Pastry', 'Notaris Junior'
  ];

  var BIO_POOL = [
    'Suka kopi susu sore habis pulang kerja, salam kenal ya!',
    'Baru pindah ke daerah sini, cari teman ngobrol & kulineran malam.',
    'Hobi jalan sore keliling kota & berburu jajanan kaki lima.',
    'Santai, ramah, gak suka drama. Yuk ngobrol kalau nyambung!',
    'Suka nonton film, dengerin musik akustik, & nongkrong santai.',
    'Pekerja keras tapi tetap nyempetin olahraga tiap akhir pekan.',
    'Suka traveling antarkota & foto pemandangan jalanan.',
    'Lagi cari teman diskusi bisnis, karier, atau sekadar ngopi bareng.',
    'Senang kenalan sama orang baru yang jujur dan enak diajak cerita.',
    'Lagi fokus kembangin diri, tapi tetap terbuka buat kenalan spesial.',
    'Anak rantau, senang punya lingkaran pertemanan yang positif.',
    'Hobi kuliner pedas, karaoke, dan jalan-jalan sore di taman kota.'
  ];

  var KULIT_PAL = [
    { id: 'putih_asia', hex: '#fff2ea', bayang: '#e6c2ac' },
    { id: 'kuning_langsat', hex: '#f8dec8', bayang: '#d6a682' },
    { id: 'sawo_terang', hex: '#e8c09c', bayang: '#be8a60' },
    { id: 'sawo_matang', hex: '#cf9b72', bayang: '#9c6640' },
    { id: 'cokelat_eksotis', hex: '#a6704b', bayang: '#724426' },
    { id: 'cokelat_gelap', hex: '#7a4b31', bayang: '#4d2b18' },
    { id: 'hitam_legam', hex: '#4a2c1d', bayang: '#26140c' }
  ];
  var RAMBUT_WARNA = [
    { id: 'hitam', hex: '#1b1824', kilau: '#463f56' },
    { id: 'cokelat_tua', hex: '#2e1f1a', kilau: '#5c4036' },
    { id: 'chestnut', hex: '#5a3426', kilau: '#8c5a44' },
    { id: 'karamel', hex: '#8c5838', kilau: '#b8825a' },
    { id: 'pirang', hex: '#c89b4e', kilau: '#ead092' },
    { id: 'merah_marun', hex: '#6e2230', kilau: '#a64758' },
    { id: 'abu_perak', hex: '#7f8998', kilau: '#b8c3d4' },
    { id: 'biru_malam', hex: '#1e2c4a', kilau: '#476396' }
  ];
  var MATA_WARNA = [
    { id: 'espresso', hex: '#3e2723' },
    { id: 'hazel', hex: '#6b4732' },
    { id: 'amber', hex: '#945a1e' },
    { id: 'biru', hex: '#28528a' },
    { id: 'hijau', hex: '#266852' },
    { id: 'ungu', hex: '#563486' },
    { id: 'abu', hex: '#505c6e' }
  ];
  var RAMBUT_L = ['rapi', 'koma', 'undercut', 'ikal', 'gondrong', 'peci', 'belah_tengah', 'pompadour', 'spiky', 'buzz', 'shaggy', 'sidepart'];
  var RAMBUT_P = ['panjang', 'gelombang', 'bob', 'kuncir', 'poni', 'hijab', 'sebahu', 'twintail', 'kepang', 'hime', 'bun', 'wolfcut'];
  var MATA_GAYA = ['cerah', 'lembut', 'tajam', 'sipit', 'bulat', 'sayu', 'kacamata'];
  var MULUT_GAYA = ['senyum', 'lebar', 'kalem', 'smirk', 'mungil'];
  var ALIS_GAYA = ['lengkung', 'lurus', 'tebal', 'tipis', 'tegas'];
  var AKSESORI_L = ['none', 'tahi_lalat_kiri', 'tahi_lalat_kanan', 'kacamata_bulat', 'kumis_tipis', 'jenggot_rapi', 'freckles', 'anting_kiri'];
  var AKSESORI_P = ['none', 'tahi_lalat_kiri', 'tahi_lalat_kanan', 'kacamata_bulat', 'anting_bulat', 'anting_mutiara', 'bando', 'freckles'];
  var BAJU_L = ['#1b6b63', '#235789', '#2b3a55', '#3c5a4b', '#4d3b68', '#7c2d12', '#1e3a8a', '#374151', '#0f766e', '#991b1b', '#4338ca', '#14532d'];
  var BAJU_P = ['#ec4899', '#c94872', '#8b5cf6', '#14b8a6', '#d46b53', '#e11d48', '#2563eb', '#9333ea', '#0d9488', '#db2777', '#f59e0b', '#be185d'];
  var ATASAN_OPSI = ['kaos', 'kemeja', 'formal', 'none'];
  var TUBUH_OPSI = ['normal', 'atletis', 'sexy', 'gendut'];

  var SIFAT_POOL = [
    { id: 'serius_teman', label: 'Tulus Berteman', ikon: '🤝' },
    { id: 'cari_pasangan', label: 'Cari Pasangan Serius', ikon: '💍' },
    { id: 'santai_hb', label: 'Santai & Terbuka', ikon: '🔥' },
    { id: 'tawar_jasa', label: 'Sultan / Menawar Jasa', ikon: '💸' },
    { id: 'penipu', label: 'Mencurigakan (Penipu)', ikon: '🎭' },
    { id: 'ramah', label: 'Ramah & Supel', ikon: '😊' }
  ];

  var JUMLAH_PER_GENDER = 1000;
  var cacheL = {}, cacheP = {};

  /* Permutasi bijektif deterministik pada range 0..999 agar nama & wajah 100% unik (0 kolisi) */
  function buatKarakter(gender, idx) {
    var isBoy = gender === 'cowok';
    idx = ((idx % JUMLAH_PER_GENDER) + JUMLAH_PER_GENDER) % JUMLAH_PER_GENDER;
    var cache = isBoy ? cacheL : cacheP;
    if (cache[idx]) return cache[idx];

    /* 1. Nama 100% unik dari matriks 40×30 (gcd(37, 1200) = 1 -> permutasi bijektif 1.200 slot) */
    var slotNama = (idx * 37 + (isBoy ? 11 : 29)) % 1200;
    var iDepan = slotNama % 40;
    var iBelakang = Math.floor(slotNama / 40) % 30;
    var nama = (isBoy ? DEPAN_L[iDepan] : DEPAN_P[iDepan]) + ' ' + (isBoy ? BELAKANG_L[iBelakang] : BELAKANG_P[iBelakang]);

    /* 2. Wajah 100% unik melalui mixed-radix bijektif atas (kulit 7 × warnaRambut 8 × gayaRambut 12 × mata 7 × aksesori 8) = 37.632 kombinasi!
       Karena idx 0..999 dipetakan secara bijektif ke (idx * 37 + offset) % 37632, TIDAK ADA 2 karakter pun yang memiliki kombinasi wajah sama! */
    var faceCode = (idx * 37 + (isBoy ? 5 : 193)) % 37632;
    var c0 = faceCode;
    var iKulit = c0 % 7; c0 = Math.floor(c0 / 7);
    var iWrRam = c0 % 8; c0 = Math.floor(c0 / 8);
    var iGayaR = c0 % 12; c0 = Math.floor(c0 / 12);
    var iMata = c0 % 7; c0 = Math.floor(c0 / 7);
    var iAks = c0 % 8;

    var iWrMata = (idx * 5 + 3) % MATA_WARNA.length;
    var iMulut = (idx * 3 + 1) % MULUT_GAYA.length;
    var iAlis = (idx * 7 + 2) % ALIS_GAYA.length;
    var iBaju = (idx * 11 + (isBoy ? 2 : 5)) % 12;
    var iAtasan = idx % ATASAN_OPSI.length;
    var iTubuh = (idx * 3) % TUBUH_OPSI.length;

    var kl = KULIT_PAL[iKulit], wr = RAMBUT_WARNA[iWrRam], wm = MATA_WARNA[iWrMata];
    var gayaR = isBoy ? RAMBUT_L[iGayaR] : RAMBUT_P[iGayaR];
    var aks = isBoy ? AKSESORI_L[iAks] : AKSESORI_P[iAks];
    var bajuHex = isBoy ? BAJU_L[iBaju] : BAJU_P[iBaju];

    /* Distribusi sifat alami: ramah 28%, serius_teman 24%, cari_pasangan 20%, santai_hb 12%, tawar_jasa 8%, penipu 8% */
    var rSif = (idx * 19 + 7) % 100;
    var sifatId = rSif < 28 ? 'ramah' : rSif < 52 ? 'serius_teman' : rSif < 72 ? 'cari_pasangan' : rSif < 84 ? 'santai_hb' : rSif < 92 ? 'tawar_jasa' : 'penipu';

    var usia = 19 + ((idx * 7 + (isBoy ? 3 : 1)) % 18); /* 19–36 tahun */
    var bln = 1 + (idx % 12), tgl = 1 + ((idx * 5) % 28);
    var kerja = isBoy ? KERJA_L[idx % KERJA_L.length] : KERJA_P[idx % KERJA_P.length];
    var bio = BIO_POOL[(idx * 5 + (isBoy ? 1 : 4)) % BIO_POOL.length];
    var pad = idx + 1;
    var id = (isBoy ? 'npc_m_' : 'npc_f_') + (pad < 10 ? '000' : pad < 100 ? '00' : pad < 1000 ? '0' : '') + pad;

    var tampil = {
      kulit: kl.id,
      kulitHex: kl.hex,
      kulitBayang: kl.bayang,
      warnaRambut: wr.id,
      rambutHex: wr.hex,
      rambutKilau: wr.kilau,
      rambut: gayaR,
      warnaMata: wm.id,
      mataHex: wm.hex,
      mata: MATA_GAYA[iMata],
      alis: ALIS_GAYA[iAlis],
      mulut: MULUT_GAYA[iMulut],
      aksesori: aks,
      atasan: ATASAN_OPSI[iAtasan],
      baju: bajuHex,
      tubuh: TUBUH_OPSI[iTubuh],
      faceKey: [kl.id, wr.id, gayaR, MATA_GAYA[iMata], aks].join('|')
    };

    var obj = {
      id: id,
      index: idx,
      nama: nama,
      gender: isBoy ? 'cowok' : 'cewek',
      usia: usia,
      blnLahir: bln,
      tglLahirHari: tgl,
      kerja: kerja,
      bio: bio,
      sifat: sifatId,
      tampilan: tampil
    };
    cache[idx] = obj;
    return obj;
  }

  function byId(id) {
    var m = /^npc_(m|f)_(\d+)$/.exec(String(id || ''));
    if (!m) return null;
    return buatKarakter(m[1] === 'm' ? 'cowok' : 'cewek', parseInt(m[2], 10) - 1);
  }

  function ttlDariNpc(S, npc) {
    var thn = (g.KK_KAL && S) ? g.KK_KAL.tgl(S.hari || 0).y : 2020;
    var b = npc.blnLahir || 5, d = npc.tglLahirHari || 15;
    return (thn - (npc.usia || 23)) + '-' + (b < 10 ? '0' : '') + b + '-' + (d < 10 ? '0' : '') + d;
  }

  function ambilSampel(gender, jumlah, seed, hindariMap) {
    var out = [], used = {};
    var s = Math.abs(Math.floor(seed || 1)) % JUMLAH_PER_GENDER;
    var stride = 73; /* coprime with 1000 */
    for (var k = 0; k < JUMLAH_PER_GENDER && out.length < jumlah; k++) {
      var idx = (s + k * stride) % JUMLAH_PER_GENDER;
      var c = buatKarakter(gender, idx);
      var nmLow = c.nama.toLowerCase();
      if (used[c.id] || (hindariMap && (hindariMap[c.id] || hindariMap[nmLow]))) continue;
      used[c.id] = true;
      out.push(c);
    }
    return out;
  }

  /* ==========================================================================
     BAGIAN 2: INTERAKSI NPC DI TEMPAT UMUM & EVENT NPC MENDEKATI PEMAIN
     ========================================================================== */
  function wargaSekitar(S, paksa) {
    if (!S) return [];
    var jamSlot = (S.hari || 0) * 24 + Math.floor(((S.menit || 480) % 1440) / 60);
    var lokKey = (S.ojek && S.ojek.lokasi && S.ojek.lokasi.desa) || S.kota || 'kota';
    var kunci = jamSlot + '|' + lokKey;
    if (!paksa && S._wargaSekitar && S._wargaSekitar.kunci === kunci && S._wargaSekitar.list && S._wargaSekitar.list.length) {
      return S._wargaSekitar.list;
    }
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var lawan = gPem === 'cowok' ? 'cewek' : 'cowok';
    var seed = (S.hari || 0) * 29 + Math.floor(((S.menit || 480) % 1440) / 60) * 13 + lokKey.length * 7;
    var hindari = {};
    (S.teman || []).forEach(function (t) { if (t.npcId) hindari[t.npcId] = true; });
    /* 3 lawan jenis + 1 sesama jenis di tempat umum agar terasa hidup & realistis */
    var list = ambilSampel(lawan, 3, seed, hindari).concat(ambilSampel(gPem, 1, seed + 41, hindari)).map(function (c, i) {
      return {
        id: c.id,
        nama: c.nama,
        gender: c.gender,
        usia: c.usia,
        kerja: c.kerja,
        bio: c.bio,
        sifat: c.sifat,
        tampilan: c.tampilan,
        sudahNgobrol: false,
        sudahTeman: (S.teman || []).some(function (t) { return t.npcId === c.id || t.nama === c.nama; }),
        xSlot: i
      };
    });
    S._wargaSekitar = { kunci: kunci, list: list };
    return list;
  }

  function ajakNgobrolNpc(S, npcId) {
    var list = wargaSekitar(S, false);
    var npc = list.filter(function (x) { return x.id === npcId; })[0] || byId(npcId);
    if (!npc) return 'Orang tersebut sudah berlalu.';
    if ((S.teman || []).some(function (t) { return t.npcId === npc.id || t.nama === npc.nama; })) {
      return { ok: true, jadiTeman: false, teks: '💬 Kamu mengobrol akrab dengan ' + npc.nama + '. Kalian memang sudah berteman di kontak!' };
    }
    npc.sudahNgobrol = true;
    var kar = (g.KK_REAL && g.KK_REAL.karismaTotal) ? g.KK_REAL.karismaTotal(S) : 30;
    var peluang = Math.min(0.92, 0.55 + kar * 0.004 + (npc.sifat === 'ramah' || npc.sifat === 'serius_teman' ? 0.18 : 0));
    if (Math.random() < peluang) {
      var tambahRes = tambahkanNpcJadiTeman(S, npc, 'kenalan_umum');
      npc.sudahTeman = true;
      return { ok: true, jadiTeman: true, npc: npc, teks: '🤝 Obrolanmu dengan ' + npc.nama + ' (' + npc.kerja + ') langsung nyambung! Kalian bertukar kontak & ' + npc.nama + ' masuk ke Daftar Teman!' };
    }
    return { ok: true, jadiTeman: false, npc: npc, teks: '😊 ' + npc.nama + ' tersenyum ramah membalas sapaanmu, tapi lagi buru-buru. Coba sapa lagi nanti!' };
  }

  function tambahkanNpcJadiTeman(S, npc, sumber) {
    if (!npc) return 'Profil tidak valid.';
    if (!g.KK_TEMAN) return 'Modul teman belum siap.';
    var daf = g.KK_TEMAN.siap(S);
    if (daf.some(function (t) { return t.npcId === npc.id || t.nama.toLowerCase() === npc.nama.toLowerCase(); })) {
      return { ok: true, sudahAda: true, teks: npc.nama + ' sudah ada di Daftar Temanmu.' };
    }
    var x = {
      id: 'tm_' + npc.id,
      npcId: npc.id,
      dariMeet: true,
      sumber: sumber || 'umum',
      nama: npc.nama,
      gender: npc.gender,
      peran: 'teman',
      tglLahir: ttlDariNpc(S, npc),
      kerja: npc.kerja || '',
      bio: npc.bio || '',
      sifat: npc.sifat || 'ramah',
      hubungan: npc.sifat === 'cari_pasangan' ? 54 : 46,
      perasaan: npc.sifat === 'cari_pasangan' ? 56 : 38,
      hb: npc.sifat === 'santai_hb' ? 62 : (28 + Math.floor(Math.random() * 25)),
      pacarId: null,
      pacarNama: '',
      interaksiHari: -1,
      tampilan: npc.tampilan
    };
    daf.push(x);
    return { ok: true, teman: x, teks: '🤝 ' + npc.nama + ' resmi masuk ke Daftar Temanmu!' };
  }

  /* Event acak NPC mendekati pemain saat di luar rumah / tempat umum */
  var MODUS_PENIPU = [
    { judul: 'Modus Dompet Ketinggalan', dialog: '"Kak, maaf banget, dompetku ketinggalan dan saldo m-banking lagi gangguan. Boleh pinjam Rp150.000 tunai dulu? Nanti sampai rumah langsung kutransfer balik!"', rugi: 150000 },
    { judul: 'Modus Investasi Cepat', dialog: '"Halo kak! Kebetulan banget ketemu, aku lagi buka slot titip modal bisnis ekspor. Cukup setor Rp500.000 hari ini, 3 hari lagi cair Rp1.200.000!"', rugi: 500000 },
    { judul: 'Modus Jual HP Murah', dialog: '"Bang/Kak, aku lagi butuh uang mendadak. Mau beli HP flagship ini Rp400.000 aja? Tapi transfer dulu ya, barangnya ada di teman depan."', rugi: 400000 }
  ];

  function cekNpcMendekat(S) {
    if (!S || !S.diri || S.diri.posisi === 'kos') return null;
    if ((S.ojek && (S.ojek.trip || S.ojek.tawaran)) || (S.travel && S.travel.aktif) || S.transit || S.hbRun || S.kerjaRun || S.aktAnim) return null;
    if (S.npcDekatAktif) return S.npcDekatAktif;
    var jamSlot = (S.hari || 0) * 24 + Math.floor(((S.menit || 480) % 1440) / 60);
    if (S._npcDekatJam === jamSlot) return null;
    if ((S._npcDekatHariCount || 0) >= 2 && S._npcDekatHari === S.hari) return null;
    S._npcDekatJam = jamSlot;
    /* Peluang wajar 16% tiap jam saat berada di luar rumah / tempat umum */
    if (Math.random() > 0.16) return null;

    var list = wargaSekitar(S, false);
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var lawanList = list.filter(function (x) { return x.gender !== gPem && !x.sudahTeman; });
    var npc = lawanList.length ? lawanList[Math.floor(Math.random() * lawanList.length)] : list[0];
    if (!npc) return null;

    var ev = {
      id: 'ev_' + jamSlot + '_' + npc.id,
      npcId: npc.id,
      nama: npc.nama,
      gender: npc.gender,
      usia: npc.usia,
      kerja: npc.kerja,
      sifat: npc.sifat,
      tampilan: npc.tampilan,
      tarif: 0,
      rugiPenipu: 0,
      judul: '',
      dialog: ''
    };
    if (npc.sifat === 'penipu') {
      var mod = MODUS_PENIPU[Math.floor(Math.random() * MODUS_PENIPU.length)];
      ev.judul = '⚠️ Orang Asing Mendekatimu';
      ev.dialog = mod.dialog;
      ev.rugiPenipu = mod.rugi;
    } else if (npc.sifat === 'tawar_jasa') {
      ev.tarif = [350000, 500000, 750000, 1000000][Math.floor(Math.random() * 4)];
      ev.judul = '💸 Tawaran Kencan / Jasa';
      ev.dialog = '"Hai, kamu menarik banget. Kalau lagi senggang, mau temani aku santai & jalan ke hotel hari ini? Aku kasih reward Rp' + ev.tarif.toLocaleString('id-ID') + ' langsung cair!"';
    } else if (npc.sifat === 'santai_hb') {
      ev.judul = '🔥 Ajakan Santai dari Orang Baru';
      ev.dialog = '"Hai! Dari tadi lihat kamu kayaknya asik. Aku lagi pengen santai berdua tanpa ribet, mau mampir ke tempatku atau hotel?"';
    } else if (npc.sifat === 'cari_pasangan') {
      ev.judul = '💘 Kenalan Serius Mendekatimu';
      ev.dialog = '"Permisi, kenalin aku ' + npc.nama + ' (' + npc.kerja + '). Aku serius lagi cari pasangan yang baik & nyambung. Boleh kita kenalan?"';
    } else {
      ev.judul = '🤝 Sapaan Ramah di Sekitar';
      ev.dialog = '"Halo! Kenalin aku ' + npc.nama + ', kerja sebagai ' + npc.kerja + '. Sering lewat sini juga ya? Boleh tambah kontak buat nambah teman?"';
    }

    S.npcDekatAktif = ev;
    if (S._npcDekatHari !== S.hari) { S._npcDekatHari = S.hari; S._npcDekatHariCount = 0; }
    S._npcDekatHariCount = (S._npcDekatHariCount || 0) + 1;
    return ev;
  }

  function responNpcMendekat(S, terima) {
    var ev = S && S.npcDekatAktif;
    if (!ev) return 'Tidak ada orang yang sedang mendekatimu.';
    S.npcDekatAktif = null;
    if (!terima) {
      if (ev.sifat === 'penipu') {
        return { ok: true, aman: true, teks: '🛡️ Bagus! Kamu waspada dan menolak ' + ev.nama + '. Ternyata dia memang penipu bermodus manis!' };
      }
      return { ok: true, teks: 'Kamu menolak ajakan ' + ev.nama + ' dengan sopan lalu melanjutkan aktivitas.' };
    }
    var npc = byId(ev.npcId) || ev;
    if (ev.sifat === 'penipu') {
      var rugi = ev.rugiPenipu || 150000;
      var domp = (S.uang && S.uang.dompet) || 0;
      var potDomp = Math.min(domp, rugi);
      if (S.uang) S.uang.dompet = Math.max(0, domp - potDomp);
      var sisaRugi = rugi - potDomp;
      if (sisaRugi > 0 && S.bank) {
        var potBank = Math.min(S.bank.saldo || 0, sisaRugi);
        S.bank.saldo = Math.max(0, (S.bank.saldo || 0) - potBank);
        if (potBank > 0 && S.bank.mutasi) S.bank.mutasi.unshift({ n: S.hari || 0, ket: 'Tertipu orang asing (' + ev.nama + ')', jml: -potBank });
      }
      if (S.hariIni) S.hariIni.pribadi = (S.hariIni.pribadi || 0) + rugi;
      return { ok: true, tertipu: true, rugi: rugi, teks: '😱 TERTIPU! Setelah uang Rp' + rugi.toLocaleString('id-ID') + ' diberikan, ' + ev.nama + ' langsung kabur dan memblokirmu! Hati-hati lain kali.' };
    }
    if (ev.sifat === 'tawar_jasa') {
      return { ok: true, mulaiHb: true, rewardUang: ev.tarif, npc: npc, teks: '💸 Kamu menyetujui tawaran ' + ev.nama + ' (Reward Rp' + ev.tarif.toLocaleString('id-ID') + ' setelah selesai)!' };
    }
    if (ev.sifat === 'santai_hb') {
      return { ok: true, mulaiHb: true, rewardUang: 0, npc: npc, teks: '🔥 Kamu menerima ajakan santai bersama ' + ev.nama + '!' };
    }
    tambahkanNpcJadiTeman(S, npc, 'mendekat');
    return { ok: true, jadiTeman: true, npc: npc, teks: '🤝 ' + ev.nama + ' (' + ev.kerja + ') kini resmi masuk ke Daftar Temanmu!' };
  }

  /* ==========================================================================
     BAGIAN 3: 4 SOSIAL MEDIA NYATA (INSTAL/UNINSTALL, 4 FOTO IG UNIK, TULISAN, REAKSI)
     ========================================================================== */
  var SOSMED_LIST = [
    { id: 'ig', nama: 'Instagram', ikon: '📸', tipe: 'foto', ket: 'Posting foto unik (4 pilihan selalu baru), Reels, & kenalan lewat DM/komentar' },
    { id: 'threads', nama: 'Threads', ikon: '🧵', tipe: 'teks', ket: 'Tulis utas harian, cerita kerja, & balas komentar warga' },
    { id: 'x', nama: 'X (Twitter)', ikon: '𝕏', tipe: 'teks', ket: 'Tulis tweet bebas, bahas tren kota, & tambah teman baru' },
    { id: 'fb', nama: 'Facebook', ikon: '📘', tipe: 'teks', ket: 'Update status, grup warga kota, & kabar teman' }
  ];

  function siapkanSosmed(S) {
    if (!S) return null;
    if (!S.sosmedApp) {
      /* Pemain bebas memilih sosmed mana yang mau diinstal di HP-nya; default awal hanya Instagram terinstal */
      S.sosmedApp = {
        terinstal: { ig: true, threads: false, x: false, fb: false },
        fotoSeq: 1,
        pilihanFotoIg: null,
        dipilihFotoIdx: 0
      };
    }
    S.sosmedApp.terinstal = S.sosmedApp.terinstal || { ig: true, threads: false, x: false, fb: false };
    if (!S.sosmedApp.fotoSeq) S.sosmedApp.fotoSeq = 1;
    S.sosmedFeed = S.sosmedFeed || [];
    return S.sosmedApp;
  }

  function toggleInstalSosmed(S, platId) {
    var sa = siapkanSosmed(S);
    var p = SOSMED_LIST.filter(function (x) { return x.id === platId; })[0];
    if (!p) return 'Aplikasi sosial media tidak dikenal.';
    var aktif = !!sa.terinstal[platId];
    sa.terinstal[platId] = !aktif;
    return {
      ok: true,
      terinstal: !aktif,
      teks: !aktif ? ('📲 ' + p.nama + ' berhasil diinstal ke HP-mu!') : ('🗑️ ' + p.nama + ' berhasil di-uninstall dari HP-mu.')
    };
  }

  /* Generator 4 foto SVG artistik IG yang SELALU BERBEDA (berdasarkan seq unik monotonik — 0 duplikat!) */
  var TEMA_FOTO_IG = [
    { kode: 'senja', judul: 'Senja di Jalanan Kota', cap: 'Langit senja hari ini cakep banget sebelum pulang 🌅' },
    { kode: 'kopi', judul: 'Ngopi Santai di Kafe', cap: 'Rehat sejenak ditemani es kopi susu favorit ☕✨' },
    { kode: 'malam', judul: 'Lampu Neon Kota Malam', cap: 'Suasana malam kota habis keliling seharian 🌃' },
    { kode: 'pantai', judul: 'Angin Pantai & Ombak', cap: 'Healing tipis-tipis dengar suara ombak 🌊☀️' },
    { kode: 'taman', judul: 'Pagi Segar di Taman', cap: 'Udara pagi di taman bikin pikiran fresh lagi 🌳🍃' },
    { kode: 'kuliner', judul: 'Kuliner Malam Kaki Lima', cap: 'Jajan enak dulu biar tenaga balik full 🍜🔥' },
    { kode: 'gunung', judul: 'Kabut Pegunungan', cap: 'Pemandangan bukit & kabut pagi yang adem banget ⛰️' },
    { kode: 'kamar', judul: 'Sudut Kamar Estetik', cap: 'Akhirnya sampai kamar, waktunya santai 🛋️💡' },
    { kode: 'kendaraan', judul: 'Nongkrong Bareng Kendaraan', cap: 'Partner setia cari rezeki di jalanan tiap hari 🏍️✨' },
    { kode: 'hujan', judul: 'Rintik Hujan di Jendela', cap: 'Hujan sore enaknya santai sambil dengar lagu 🌧️🎵' },
    { kode: 'mall', judul: 'Jalan Sore di Mall', cap: 'Cuci mata sebentar habis gajian 🛍️✨' },
    { kode: 'selfie', judul: 'OOTD & Selfie Hari Ini', cap: 'Tetap semangat & senyum hari ini! 📸😊' }
  ];

  function buatSvgFotoIg(seq, tema, S) {
    var h = (seq * 2654435761) >>> 0;
    function rnd(n) { h = ((h * 1664525) + 1013904223) >>> 0; return h % n; }
    var palSky = [
      ['#ff7e5f', '#feb47b'], ['#1e3c72', '#2a5298'], ['#0f2027', '#2c5364'],
      ['#36d1dc', '#5b86e5'], ['#c94b4b', '#4b134f'], ['#11998e', '#38ef7d'],
      ['#f7971e', '#ffd200'], ['#232526', '#414345'], ['#654ea3', '#eaafc8'],
      ['#2193b0', '#6dd5ed'], ['#ee9ca7', '#ffdde1'], ['#373b44', '#4286f4']
    ];
    var sky = palSky[(seq + rnd(5)) % palSky.length];
    var sunX = 18 + rnd(64), sunY = 14 + rnd(26), sunR = 6 + rnd(7);
    var gid = 'igf_' + seq;
    var isi = '';
    if (tema.kode === 'kopi') {
      isi = '<rect y="58" width="100" height="42" fill="#5c3d2e"/><ellipse cx="50" cy="64" rx="22" ry="6" fill="#3b251b"/>' +
        '<rect x="38" y="34" width="24" height="29" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
        '<rect x="40" y="42" width="20" height="19" rx="2" fill="#8b5a2b"/>' +
        '<path d="M46 28 Q44 23 48 19 M54 28 Q52 23 56 19" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/>';
    } else if (tema.kode === 'pantai') {
      isi = '<circle cx="' + sunX + '" cy="' + sunY + '" r="' + sunR + '" fill="#fef08a"/>' +
        '<rect y="52" width="100" height="22" fill="#0284c7"/><path d="M0 64 Q25 59 50 64 T100 64 L100 76 L0 76 Z" fill="#38bdf8" opacity=".6"/>' +
        '<rect y="72" width="100" height="28" fill="#f5d08a"/>';
    } else if (tema.kode === 'gunung') {
      isi = '<circle cx="' + sunX + '" cy="' + sunY + '" r="' + sunR + '" fill="#fde68a"/>' +
        '<polygon points="0,80 28,34 58,80" fill="#334155"/><polygon points="36,80 70,26 100,80" fill="#1e293b"/>' +
        '<rect y="76" width="100" height="24" fill="#14532d"/>';
    } else if (tema.kode === 'kuliner') {
      isi = '<rect y="52" width="100" height="48" fill="#7c2d12"/><ellipse cx="50" cy="62" rx="28" ry="14" fill="#fff7ed" stroke="#fdba74" stroke-width="2"/>' +
        '<ellipse cx="50" cy="60" rx="21" ry="9" fill="#ea580c"/><circle cx="43" cy="59" r="3.5" fill="#fef08a"/><circle cx="56" cy="61" r="3" fill="#22c55e"/>';
    } else if (tema.kode === 'taman') {
      isi = '<circle cx="' + sunX + '" cy="' + sunY + '" r="' + sunR + '" fill="#fef9c3"/>' +
        '<rect y="64" width="100" height="36" fill="#22c55e"/><rect x="22" y="42" width="6" height="26" fill="#78350f"/><circle cx="25" cy="36" r="14" fill="#15803d"/>' +
        '<rect x="72" y="46" width="5" height="22" fill="#78350f"/><circle cx="75" cy="40" r="12" fill="#16a34a"/>';
    } else if (tema.kode === 'malam' || tema.kode === 'mall') {
      isi = '<rect x="8" y="34" width="18" height="46" fill="#0f172a"/><rect x="30" y="22" width="22" height="58" fill="#1e293b"/><rect x="56" y="30" width="16" height="50" fill="#0f172a"/><rect x="76" y="18" width="18" height="62" fill="#1e293b"/>' +
        '<rect x="34" y="28" width="5" height="5" fill="#facc15"/><rect x="43" y="28" width="5" height="5" fill="#38bdf8"/><rect x="34" y="38" width="5" height="5" fill="#f472b6"/><rect x="80" y="26" width="5" height="5" fill="#facc15"/>' +
        '<rect y="78" width="100" height="22" fill="#090d16"/>';
    } else {
      isi = '<circle cx="' + sunX + '" cy="' + sunY + '" r="' + sunR + '" fill="#fffbeb" opacity=".9"/>' +
        '<path d="M0 72 Q25 60 50 70 T100 66 L100 100 L0 100 Z" fill="#1e293b" opacity=".82"/>' +
        '<line x1="10" y1="86" x2="90" y2="86" stroke="#facc15" stroke-width="2" stroke-dasharray="8 6"/>';
    }
    var badge = '<rect x="5" y="5" width="26" height="11" rx="4" fill="rgba(0,0,0,.45)"/><text x="18" y="13" font-size="6.5" font-weight="700" text-anchor="middle" fill="#fff">#' + seq + '</text>';
    return '<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + sky[0] + '"/><stop offset="100%" stop-color="' + sky[1] + '"/></linearGradient></defs>' +
      '<rect width="100" height="100" fill="url(#' + gid + ')"/>' + isi + badge + '</svg>';
  }

  function buat4FotoIg(S, paksaBaru) {
    var sa = siapkanSosmed(S);
    if (!paksaBaru && sa.pilihanFotoIg && sa.pilihanFotoIg.length === 4) return sa.pilihanFotoIg;
    var out = [], usedTema = {};
    for (var i = 0; i < 4; i++) {
      var seq = sa.fotoSeq++;
      var tIdx = (seq * 5 + i * 3 + Math.floor(Math.random() * 4)) % TEMA_FOTO_IG.length;
      while (usedTema[tIdx]) tIdx = (tIdx + 1) % TEMA_FOTO_IG.length;
      usedTema[tIdx] = true;
      var tm = TEMA_FOTO_IG[tIdx];
      out.push({
        id: 'igfoto_' + seq,
        seq: seq,
        kode: tm.kode,
        judul: tm.judul,
        captionDefault: tm.cap,
        svg: buatSvgFotoIg(seq, tm, S)
      });
    }
    sa.pilihanFotoIg = out;
    sa.dipilihFotoIdx = 0;
    return out;
  }

  var KOMEN_POS = [
    'Keren banget kak! 🔥', 'Wah estetik banget nih 😍', 'Semangat terus ya!',
    'Boleh kenalan gak kak? 😊', 'Suka banget sama postingannya!', 'Kapan-kapan ngopi bareng yuk ☕',
    'Relate banget ini sih 😂', 'Mantap banget vibes-nya!', 'Follback dong kak 🙌', 'Keren, sukses terus ya!'
  ];

  function postSosmedNyata(S, platId, teksInput, fotoIdx) {
    var sa = siapkanSosmed(S);
    if (!sa.terinstal[platId]) return 'Instal aplikasi ini dulu sebelum memposting.';
    var fotoObj = null;
    var teks = String(teksInput || '').replace(/^\s+|\s+$/g, '').slice(0, 180);
    if (platId === 'ig') {
      var listF = buat4FotoIg(S, false);
      var idx = Math.max(0, Math.min(3, parseInt(fotoIdx, 10) || sa.dipilihFotoIdx || 0));
      fotoObj = listF[idx] || listF[0];
      if (!teks) teks = fotoObj.captionDefault;
      /* Setelah diposting, langsung generate 4 foto baru agar tidak akan pernah memposting foto yang sama lagi! */
      buat4FotoIg(S, true);
    } else {
      if (!teks) {
        var contoh = [
          'Hari ini jalanan lumayan lancar, semoga rezeki lancar juga! ✨',
          'Baru selesai istirahat, lanjut semangat lagi buat target bulan ini 💪',
          'Ada rekomendasi kuliner enak di sekitar sini gak ya? 🍜',
          'Kadang capek di jalan, tapi tetap bersyukur bisa terus maju.'
        ];
        teks = contoh[Math.floor(Math.random() * contoh.length)];
      }
    }

    var so = (S.dunia && S.dunia.sosmed) ? S.dunia.sosmed : (S.dunia = S.dunia || {}, S.dunia.sosmed = { ig: 0, threads: 0, x: 0, fb: 0, tiktok: 0 });
    var efHp = (g.KK_DIRI && g.KK_DIRI.efekHp) ? g.KK_DIRI.efekHp(S) : { kontenBonus: 0 };
    var bonus = 1 + (efHp.kontenBonus || 0);
    var suka = Math.round((12 + Math.floor(Math.random() * 55) + (so[platId] || 0) * 0.08) * bonus);
    var baruFol = Math.max(2, Math.round((3 + Math.floor(Math.random() * 14)) * bonus));
    so[platId] = (so[platId] || 0) + baruFol;

    /* Reaksi nyata dari NPC unik (termasuk lawan jenis!) yang bisa langsung diajak kenalan */
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var lawan = gPem === 'cowok' ? 'cewek' : 'cowok';
    var seedR = (S.hari || 0) * 43 + sa.fotoSeq * 11 + (S.sosmedFeed || []).length * 7;
    var komentator = ambilSampel(lawan, 3, seedR).concat(ambilSampel(gPem, 1, seedR + 17));
    var reaksi = komentator.map(function (c, ix) {
      return {
        npcId: c.id,
        nama: c.nama,
        gender: c.gender,
        usia: c.usia,
        kerja: c.kerja,
        tampilan: c.tampilan,
        teks: KOMEN_POS[(seedR + ix * 3) % KOMEN_POS.length]
      };
    });

    S.sosmedFeed = S.sosmedFeed || [];
    var postItem = {
      id: 'post_' + Date.now().toString(36) + '_' + (sa.fotoSeq || 1),
      hari: S.hari || 0,
      plat: platId,
      penulis: S.namaPemain || 'Kamu',
      milikPemain: true,
      teks: teks,
      fotoSvg: fotoObj ? fotoObj.svg : null,
      fotoJudul: fotoObj ? fotoObj.judul : '',
      suka: suka,
      reaksi: reaksi
    };
    S.sosmedFeed.unshift(postItem);
    if (S.sosmedFeed.length > 30) S.sosmedFeed.length = 30;
    return {
      ok: true,
      post: postItem,
      baru: baruFol,
      suka: suka,
      teks: '✅ Berhasil posting di ' + (platId.toUpperCase()) + '! ❤️ ' + suka + ' suka, +' + baruFol + ' pengikut & ' + reaksi.length + ' komentar warga baru!'
    };
  }

  /* ==========================================================================
     BAGIAN 4: MICHAT — SAKELAR ONLINE JASA + TARIF REWARD (NON-EKSPLISIT)
     ========================================================================== */
  var PILIHAN_TARIF_MC = [300000, 500000, 750000, 1000000, 1500000, 2500000, 5000000];

  function siapkanMichat(S) {
    if (!S) return null;
    if (!S.michatJasa) {
      S.michatJasa = {
        terdaftar: false,
        online: false,
        tarif: 500000,
        orderMasuk: null,
        totalOrder: 0,
        totalHasil: 0,
        cekJam: -1
      };
    }
    return S.michatJasa;
  }

  function daftarJasaMichat(S, tarif) {
    var mc = siapkanMichat(S);
    mc.terdaftar = true;
    if (tarif && tarif >= 100000) mc.tarif = Math.min(10000000, Math.round(tarif / 50000) * 50000);
    return { ok: true, teks: '💚 Profil Jasa MiChat aktif dengan tarif Rp' + mc.tarif.toLocaleString('id-ID') + '/sesi! Nyalakan tuas Online untuk mulai menerima notifikasi order.' };
  }

  function aturTarifMichat(S, tarif) {
    var mc = siapkanMichat(S);
    mc.tarif = Math.max(150000, Math.min(10000000, Math.round((+tarif || 500000) / 50000) * 50000));
    return { ok: true, tarif: mc.tarif, teks: '💰 Tarif MiChat diatur ke Rp' + mc.tarif.toLocaleString('id-ID') + '/sesi.' };
  }

  function toggleOnlineMichat(S) {
    var mc = siapkanMichat(S);
    if (!mc.terdaftar) mc.terdaftar = true;
    mc.online = !mc.online;
    if (!mc.online) mc.orderMasuk = null;
    return {
      ok: true,
      online: mc.online,
      teks: mc.online
        ? '🟢 Status MiChat ONLINE! Kamu akan menerima notifikasi saat ada klien memakai jasamu (Tarif Rp' + mc.tarif.toLocaleString('id-ID') + ').'
        : '⚪ Status MiChat OFFLINE. Notifikasi order dihentikan.'
    };
  }

  function cekOrderMichat(S, paksa) {
    var mc = siapkanMichat(S);
    if (!mc || !mc.terdaftar || !mc.online) return null;
    if (mc.orderMasuk) return mc.orderMasuk;
    if ((S.ojek && S.ojek.trip) || S.transit || S.hbRun || S.kerjaRun || S.aktAnim) return null;

    var slotMenit = (S.hari || 0) * 1440 + Math.floor((S.menit || 0) / 30); /* cek tiap 30 menit game */
    if (!paksa && mc.cekJam === slotMenit) return null;
    mc.cekJam = slotMenit;

    /* Semakin masuk akal tarif & semakin tinggi karisma, makin cepat order masuk */
    var kar = (g.KK_REAL && g.KK_REAL.karismaTotal) ? g.KK_REAL.karismaTotal(S) : 30;
    var fakTarif = mc.tarif <= 500000 ? 1.0 : mc.tarif <= 1000000 ? 0.78 : mc.tarif <= 2500000 ? 0.52 : 0.32;
    var peluang = Math.min(0.65, (0.24 + kar * 0.003) * fakTarif);
    if (!paksa && Math.random() > peluang) return null;

    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var lawan = gPem === 'cowok' ? 'cewek' : 'cowok';
    var klien = ambilSampel(lawan, 1, slotMenit * 13 + (mc.totalOrder || 0) * 7)[0];
    var lokasi = ['Hotel Bintang 3', 'Apartemen Pusat Kota', 'Hotel Bintang 5', 'Penginapan Privat'][Math.floor(Math.random() * 4)];
    mc.orderMasuk = {
      id: 'mco_' + slotMenit + '_' + klien.id,
      npcId: klien.id,
      nama: klien.nama,
      gender: klien.gender,
      usia: klien.usia,
      kerja: klien.kerja,
      tampilan: klien.tampilan,
      tarif: mc.tarif,
      lokasi: lokasi,
      pesan: '"Halo, aku lihat kamu lagi online di MiChat. Bisa ketemuan di ' + lokasi + '? Tarif Rp' + mc.tarif.toLocaleString('id-ID') + ' langsung kubayar lunas setelah selesai."'
    };
    return mc.orderMasuk;
  }

  function tolakOrderMichat(S) {
    var mc = siapkanMichat(S);
    if (!mc.orderMasuk) return 'Tidak ada order masuk.';
    var nm = mc.orderMasuk.nama;
    mc.orderMasuk = null;
    return { ok: true, teks: 'Order dari ' + nm + ' dilewati.' };
  }

  function daftarProfilMichatLawanJenis(S) {
    var gPem = (S.profil && S.profil.gender) || 'cowok';
    var lawan = gPem === 'cowok' ? 'cewek' : 'cowok';
    var seed = (S.hari || 0) * 17 + 9;
    var list = ambilSampel(lawan, 8, seed);
    var tarifSet = [250000, 350000, 400000, 500000, 650000, 850000, 1200000, 1500000];
    return list.map(function (c, i) {
      return {
        id: 'mc_' + c.id,
        npcId: c.id,
        nama: c.nama,
        gender: c.gender,
        usia: c.usia,
        jarak: Math.round((0.5 + ((i * 7 + (S.hari || 0)) % 28) * 0.1) * 10) / 10,
        tarif: tarifSet[i % tarifSet.length],
        rating: Math.round((4.6 + (i % 5) * 0.1) * 10) / 10,
        bio: c.kerja + ' · ' + c.bio,
        tampilan: c.tampilan
      };
    });
  }

  g.KK_NPC_POOL = {
    JUMLAH_PER_GENDER: JUMLAH_PER_GENDER,
    SOSMED_LIST: SOSMED_LIST,
    PILIHAN_TARIF_MC: PILIHAN_TARIF_MC,
    SIFAT_POOL: SIFAT_POOL,
    get: buatKarakter,
    byId: byId,
    ttlDariNpc: ttlDariNpc,
    ambilSampel: ambilSampel,
    wargaSekitar: wargaSekitar,
    ajakNgobrolNpc: ajakNgobrolNpc,
    tambahkanNpcJadiTeman: tambahkanNpcJadiTeman,
    cekNpcMendekat: cekNpcMendekat,
    responNpcMendekat: responNpcMendekat,
    siapkanSosmed: siapkanSosmed,
    toggleInstalSosmed: toggleInstalSosmed,
    buat4FotoIg: buat4FotoIg,
    postSosmedNyata: postSosmedNyata,
    siapkanMichat: siapkanMichat,
    daftarJasaMichat: daftarJasaMichat,
    aturTarifMichat: aturTarifMichat,
    toggleOnlineMichat: toggleOnlineMichat,
    cekOrderMichat: cekOrderMichat,
    tolakOrderMichat: tolakOrderMichat,
    daftarProfilMichatLawanJenis: daftarProfilMichatLawanJenis
  };
})(window);
