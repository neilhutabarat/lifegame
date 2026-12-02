/* js/karakter_editor.js — Katalog 30+ gaya (Rambut, Mata, Alis, Hidung, Mulut), 4 bentuk tubuh, & palet warna kulit cerah natural Asia */
(function (g) {
  'use strict';
  var KULIT = [
    { id: 'putih', nama: 'Putih Cerah', hex: '#fff6ef', mid: '#fae9dc', bayang: '#e8cbb8' },
    { id: 'putih_asia', nama: 'Putih Gading', hex: '#fdf0e4', mid: '#f7e2d0', bayang: '#e2c2aa' },
    { id: 'putih_merona', nama: 'Putih Merona', hex: '#fff2ee', mid: '#fbe2db', bayang: '#e5bfb6' },
    { id: 'kuning_langsat', nama: 'Kuning Langsat', hex: '#f9e3cb', mid: '#f0d3b6', bayang: '#d8b392' },
    { id: 'cerah_hangat', nama: 'Cerah Hangat', hex: '#f4d8bc', mid: '#e8c6a4', bayang: '#cda682' }
  ];

  var WARNA_RAMBUT = [
    { id: 'hitam', nama: 'Hitam Pekat', hex: '#1b1824', hi: 'rgba(200,210,245,0.34)' },
    { id: 'cokelat_tua', nama: 'Cokelat Tua', hex: '#2e1f1a', hi: 'rgba(220,180,150,0.34)' },
    { id: 'chestnut', nama: 'Chestnut', hex: '#5a3426', hi: 'rgba(245,195,155,0.36)' },
    { id: 'karamel', nama: 'Karamel', hex: '#8c5838', hi: 'rgba(255,220,180,0.38)' },
    { id: 'pirang', nama: 'Pirang Madu', hex: '#d4a65a', hi: 'rgba(255,248,210,0.45)' },
    { id: 'merah_marun', nama: 'Merah Marun', hex: '#6e2230', hi: 'rgba(255,170,185,0.36)' },
    { id: 'abu_perak', nama: 'Abu Perak', hex: '#8c96a6', hi: 'rgba(245,250,255,0.45)' },
    { id: 'biru_malam', nama: 'Biru Malam', hex: '#1e2c4a', hi: 'rgba(160,200,255,0.38)' }
  ];

  var WARNA_MATA = [
    { id: 'espresso', nama: 'Espresso', top: '#23181a', mid: '#4c3230', bot: '#8c6258' },
    { id: 'hazel', nama: 'Hazel', top: '#3a2418', mid: '#6b4732', bot: '#a87a52' },
    { id: 'amber', nama: 'Amber', top: '#4a2c12', mid: '#945a1e', bot: '#d4943a' },
    { id: 'biru', nama: 'Biru Safir', top: '#142442', mid: '#28528a', bot: '#5c94d4' },
    { id: 'hijau', nama: 'Zamrud', top: '#143228', mid: '#266852', bot: '#54a886' },
    { id: 'ungu', nama: 'Violet', top: '#281842', mid: '#563486', bot: '#9268c8' },
    { id: 'abu', nama: 'Abu-abu', top: '#242a34', mid: '#505c6e', bot: '#8c9ab0' }
  ];

  var TUBUH = [
    { id: 'normal', nama: 'Normal', bahu: 1.0, dada: 1.0, pinggang: 1.0, pinggul: 1.0, paha: 1.0, lengan: 1.0, pipi: 1.0 },
    { id: 'gendut', nama: 'Gendut', bahu: 1.14, dada: 1.18, pinggang: 1.38, pinggul: 1.24, paha: 1.26, lengan: 1.24, pipi: 1.08 },
    { id: 'atletis', nama: 'Atletis', bahu: 1.10, dada: 1.02, pinggang: 0.94, pinggul: 0.98, paha: 1.06, lengan: 1.08, pipi: 0.96 },
    { id: 'sexy', nama: 'Sexy', bahu: 0.98, dada: 1.22, pinggang: 0.86, pinggul: 1.20, paha: 1.10, lengan: 0.96, pipi: 0.98 }
  ];

  /* 64 Model Rambut Cewek (0-14: Sebahu, 15-29: Bob & Pixie, 30-47: Panjang/Kepang/Bun, 48-59: 12 Model Hijab, 60-63: Modern Luxury Cuts) */
  var NAMA_RAMBUT = [
    'Sebahu Kuncir Kanan', 'Sebahu Poni Rata', 'Sebahu Belah Tengah', 'Sebahu Side-Swept', 'Sebahu Layer Tipis',
    'Sebahu Kuncir Kiri', 'Sebahu Half-Up', 'Sebahu Gelombang', 'Sebahu Poni Tipis', 'Sebahu Wolfcut',
    'Sebahu Curtain Bangs', 'Sebahu Blow Masuk', 'Sebahu Flip Ujung', 'Sebahu Shaggy Halus', 'Sebahu Pita Samping',
    'Bob Pendek Rapi', 'Bob Asimetris', 'Pixie Manis', 'Bob Poni Melengkung', 'Bob Keriting Halus',
    'Tomboy Berlayer', 'Bob Kuncir Mini', 'French Bob', 'Bob Belah Samping', 'Short Fluffy',
    'Blunt Bob Rata', 'A-Line Bob', 'Bixie Cut Modis', 'Bob Poni Wispy', 'Bob Klasik Elegan',
    'Panjang Lurus', 'Panjang Kuncir Kuda', 'Twin-Tails Tinggi', 'Twin-Tails Rendah', 'Kepang Samping',
    'Kepang Dua', 'Panjang Bergelombang', 'Hime Cut Elegan', 'Messy Bun Atas', 'Panjang Poni Tirai',
    'Panjang Layer Korea', 'Panjang Ikal Besar', 'Low Ponytail Rapi', 'Half-Up Pita Panjang', 'Kepang Mahkota',
    'Chignon Sanggul Rapi', 'Panjang Sleek Belah Tengah', 'Space Buns Imut',
    /* 12 Pilihan Model Hijab Lengkap (48–59) */
    'Hijab Pashmina Lilit', 'Hijab Segiempat Paris', 'Hijab Syar\'i Khimar', 'Hijab Bergo Instan',
    'Hijab Turban Modern', 'Hijab Ceruty Layer', 'Hijab Satin Bros Emas', 'Hijab Sporty Simpel',
    'Hijab Melayu Anggun', 'Hijab Plisket Elegan', 'Hijab Cadar / Niqab', 'Hijab Pita Samping',
    /* 4 Model Rambut Modern Terbaru (60–63) */
    'Butterfly Cut Berlayer', 'Long Wavy Balayage', 'Soft Hush Cut Trendy', 'Half-Crown Kepang'
  ];

  /* 60 Model Rambut Cowok (100% Maskulin, Detail & Modern) */
  var NAMA_RAMBUT_COWOK = [
    'Belah Samping Rapi', 'Undercut Modern', 'Crew Cut Maskulin', 'Cepak Tentara (Buzz)', 'Pompadour Tegas',
    'Spiky Pendek', 'Side Part Eksekutif', 'Comma Hair Pendek', 'Peci Hitam', 'Quiff Klasik',
    'Faux Hawk Rapi', 'French Crop', 'Taper Fade', 'Mid Fade Rapi', 'High Fade Tegas',
    'Burst Fade', 'Slick Back Klimis', 'Comb Over Rapi', 'Ivy League', 'Caesar Cut',
    'Textured Crop', 'Flat Top Maskulin', 'Mohawk Pendek Rapi', 'Curtain Pendek', 'Two-Block Rapi',
    'Two-Block Bertekstur', 'Bro Flow Pendek', 'Waves 360', 'Afro Pendek Rapi', 'Edgar Cut',
    'Drop Fade', 'Razor Part', 'Messy Fringe Pendek', 'Spiky Fade', 'Pompadour Fade',
    'Quiff Fade', 'Side Sweep Maskulin', 'Brush Up Tegas', 'Military High & Tight', 'Skin Fade',
    'Temple Fade', 'Low Fade Klasik', 'Shadow Fade', 'Classic Taper', 'Executive Slick',
    'Preppy Part', 'Sporty Crop', 'Kopiah Putih', 'Blangkon Jawa', 'Topi Kupluk Santai',
    /* 10 Model Rambut Cowok Terbaru (50–59) */
    'Mullet Modern Rapi', 'Comma Hair Korea Tebal', 'Textured Quiff Volume', 'Curtain Two-Block', 'Messy Wavy Natural',
    'Mid Taper Wolf', 'Gentleman Sidepart', 'Low Drop Fade Crop', 'Slick Pomp Undercut', 'Topi Baseball Santai'
  ];

  /* Palet 12 Warna Hijab Elegan */
  var WARNA_HIJAB = [
    { id: 'emerald', nama: 'Emerald', hex: '#0f766e', bayang: '#115e59' },
    { id: 'hitam', nama: 'Hitam Elegan', hex: '#1e293b', bayang: '#0f172a' },
    { id: 'mocca', nama: 'Mocca', hex: '#9a7b64', bayang: '#785a45' },
    { id: 'dusty', nama: 'Dusty Pink', hex: '#d88c9a', bayang: '#b56576' },
    { id: 'navy', nama: 'Navy', hex: '#1e3a5f', bayang: '#172554' },
    { id: 'maroon', nama: 'Maroon', hex: '#7f1d1d', bayang: '#581212' },
    { id: 'cream', nama: 'Putih Tulang', hex: '#f1e7d6', bayang: '#d6c6ad' },
    { id: 'sage', nama: 'Sage Green', hex: '#6b8e78', bayang: '#4d6f5a' },
    { id: 'lavender', nama: 'Lavender', hex: '#8b7bb8', bayang: '#6b5b95' },
    { id: 'mustard', nama: 'Mustard', hex: '#ca8a04', bayang: '#a16207' },
    { id: 'silver', nama: 'Abu Silver', hex: '#94a3b8', bayang: '#64748b' },
    { id: 'coksu', nama: 'Cokelat Susu', hex: '#b68f72', bayang: '#8c674c' }
  ];

  /* 6 Bentuk Wajah Unik */
  var BENTUK_WAJAH = [
    { id: 'oval', nama: 'Oval Proporsional' },
    { id: 'bulat', nama: 'Bulat / Chubby' },
    { id: 'tirus', nama: 'Tirus V-Line' },
    { id: 'tegas', nama: 'Tegas / Rahang Kuat' },
    { id: 'hati', nama: 'Hati / Dagu Runcing' },
    { id: 'panjang', nama: 'Lonjong Elegan' }
  ];

  /* 14 Ciri Unik Wajah (Tahi Lalat, Freckles, Lesung Pipi, Kacamata, Anting, Kumis/Jenggot/Goatee) */
  var DETAIL_WAJAH = [
    { id: 'polos', nama: 'Alami Bersih', gender: 'all' },
    { id: 'tahi_lalat_pipi', nama: 'Tahi Lalat Pipi', gender: 'all' },
    { id: 'tahi_lalat_dagu', nama: 'Tahi Lalat Dagu', gender: 'all' },
    { id: 'tahi_lalat_mata', nama: 'Tahi Lalat Bawah Mata', gender: 'all' },
    { id: 'freckles', nama: 'Freckles Manis', gender: 'all' },
    { id: 'lesung_pipi', nama: 'Lesung Pipi', gender: 'all' },
    { id: 'kacamata_bulat', nama: 'Kacamata Bulat', gender: 'all' },
    { id: 'kacamata_kotak', nama: 'Kacamata Modern', gender: 'all' },
    { id: 'kacamata_cat', nama: 'Kacamata Stylish', gender: 'all' },
    { id: 'anting_mutiara', nama: 'Anting Mutiara', gender: 'cewek' },
    { id: 'jenggot_tipis', nama: 'Jenggot Tipis', gender: 'cowok' },
    { id: 'kumis_rapi', nama: 'Kumis Rapi', gender: 'cowok' },
    { id: 'brewok_maskulin', nama: 'Brewok Maskulin', gender: 'cowok' },
    { id: 'goatee', nama: 'Goatee Rapi', gender: 'cowok' }
  ];

  /* 30 Model Mata, Alis, Hidung, Mulut */
  var NAMA_MATA = [
    'Almond Natural', 'Almond Hangat', 'Besar Lembut', 'Sipit Elegan', 'Bulat Ceria',
    'Tajam Cool', 'Sayu Manis', 'Lirik Samping', 'Bulu Mata Lentik', 'Polos Jernih',
    'Cat-Eye Halus', 'Puppy-Eye Imut', 'Dewasa Tenang', 'Cerah Berbinar', 'Sendu Lembut',
    'Tegas Berwibawa', 'Manis Berkilau', 'Natural Tipis', 'Almond Panjang', 'Bulat Hangat',
    'Tajam Misterius', 'Sayu Romantis', 'Lentik Ganda', 'Ceria Lebar', 'Kalem Rapi',
    'Kawaii Proporsional', 'Anggun Klasik', 'Sporty Fokus', 'Lembut Berbayang', 'Ekspresif'
  ];
  var NAMA_ALIS = [
    'Lengkung Natural', 'Lurus Korea', 'Tebal Rapi', 'Tipis Anggun', 'Tinggi Tegas',
    'Turun Lembut', 'Melengkung Tinggi', 'Pendek Imut', 'Panjang Halus', 'Tajam Cool',
    'Busur Klasik', 'Natural Berisi', 'Tipis Lurus', 'Ekspresif Naik', 'Kalem Datar',
    'Sudut Lembut', 'Tegas Runcing', 'Halus Meruncing', 'Ceria Terangkat', 'Sendu Miring',
    'Bulu Halus', 'Rapi Simetris', 'Lengkung Dalam', 'Tebal Pendek', 'Tipis Panjang',
    'Modern Clean', 'Lembut Pendek', 'Tegas Panjang', 'Alami', 'Elegan'
  ];
  var NAMA_HIDUNG = [
    'Titik Halus', 'Mancung Tipis', 'Imut Kecil', 'Garis Lurus', 'Bayang Lembut',
    'Minimalis', 'Runcing Halus', 'Bulat Manis', 'Tegas Klasik', 'Sedang Natural',
    'Titik Ganda', 'Garis Pendek', 'Mancung Lembut', 'Halus Pudar', 'Kecil Rapi',
    'Miring Kanan', 'Miring Kiri', 'Lurus Panjang', 'Tipis Pendek', 'Anime Klasik',
    'Realistis Halus', 'Segitiga Mini', 'Bayang Samping', 'Tegas Pendek', 'Manis Bulat',
    'Elegan Tipis', 'Natural Asia', 'Mancung Sedang', 'Lembut Polos', 'Bersih'
  ];
  var NAMA_MULUT = [
    'Senyum Manis', 'Senyum Lebar', 'Senyum Tipis', 'Netral Kalem', 'Smirk Cool',
    'Bibir Penuh', 'Imut Kecil', 'Ceria Terbuka', 'Kucing (:3)', 'Lembut Merona',
    'Senyum Miring', 'Polos Datar', 'Bibir Glossy', 'Senyum Malu', 'Tegas Rapi',
    'Senyum Hangat', 'Bibir Tipis', 'Tertawa Kecil', 'Pout Imut', 'Anggun',
    'Natural Peach', 'Senyum Dalam', 'Bibir Bawah Tebal', 'Ceria Lebar', 'Kalem Tipis',
    'Manis Terkatup', 'Senyum Berbinar', 'Lembut Terbuka', 'Ekspresif', 'Klasik'
  ];

  var PRESET = [
    { nama: 'Imut Kuncir', tubuh: 'normal', kulit: 'putih', warnaRambut: 'hitam', warnaMata: 'espresso', rambut: 0, mata: 0, alis: 0, hidung: 0, mulut: 0 },
    { nama: 'Elegan Dewasa', tubuh: 'sexy', kulit: 'putih_asia', warnaRambut: 'cokelat_tua', warnaMata: 'hazel', rambut: 26, mata: 12, alis: 3, hidung: 1, mulut: 5 },
    { nama: 'Sporty Atletis', tubuh: 'atletis', kulit: 'kuning_langsat', warnaRambut: 'chestnut', warnaMata: 'amber', rambut: 21, mata: 5, alis: 4, hidung: 3, mulut: 4 },
    { nama: 'Chubby Manis', tubuh: 'gendut', kulit: 'putih_merona', warnaRambut: 'karamel', warnaMata: 'espresso', rambut: 10, mata: 4, alis: 1, hidung: 2, mulut: 7 },
    { nama: 'Anggun Natural', tubuh: 'sexy', kulit: 'cerah_hangat', warnaRambut: 'hitam', warnaMata: 'hazel', rambut: 34, mata: 18, alis: 2, hidung: 8, mulut: 19 }
  ];

  var ALIAS_KULIT = {
    kuning: 'kuning_langsat', cerah: 'putih', sawo: 'cerah_hangat', sawo_terang: 'cerah_hangat',
    sawo_matang: 'kuning_langsat', eksotis: 'cerah_hangat', cokelat_manis: 'cerah_hangat',
    cokelat_eksotis: 'cerah_hangat', cokelat_gelap: 'kuning_langsat', hitam_legam: 'kuning_langsat',
    gelap: 'kuning_langsat', coklat: 'cerah_hangat'
  };
  var ALIAS_WR = { coklatTua: 'cokelat_tua', coklat: 'chestnut', merah: 'merah_marun', abu: 'abu_perak' };
  var MAP_MATA_STR = { cerah: 0, lembut: 2, sipit: 3, bulat: 4, tajam: 5, sayu: 6, kacamata: 1 };
  var MAP_ALIS_STR = { lengkung: 0, lurus: 1, tebal: 2, tipis: 3, tegas: 4 };
  var MAP_MULUT_STR = { senyum: 0, lebar: 1, kalem: 3, smirk: 4, mungil: 6 };
  var RAMBUT_CEWEK_STR = { panjang: 1, gelombang: 1, bob: 1, sebahu: 1, kuncir: 1, poni: 1, hijab: 1, wolfcut: 1, hime: 1, twintail: 1, kepang: 1, bun: 1 };
  function cari(arr, id, aliasMap) {
    var q = (aliasMap && aliasMap[id]) ? aliasMap[id] : id;
    for (var i = 0; i < arr.length; i++) if (arr[i].id === q) return arr[i];
    return arr[0];
  }
  function clamp30(v, strMap) {
    if (typeof v === 'string' && strMap && strMap[v] != null) return strMap[v];
    var n = parseInt(v, 10);
    return isNaN(n) ? 0 : Math.max(0, Math.min(29, n));
  }
  function clampRambut(v, isBoy) {
    var maxN = isBoy ? (NAMA_RAMBUT_COWOK.length - 1) : (NAMA_RAMBUT.length - 1);
    var n = parseInt(v, 10);
    return isNaN(n) ? 0 : Math.max(0, Math.min(maxN, n));
  }
  function normalisasi(tp, gender) {
    tp = tp || {};
    var isBoy = gender === 'cowok';
    var rambutVal = (!isBoy && typeof tp.rambut === 'string' && RAMBUT_CEWEK_STR[tp.rambut])
      ? tp.rambut
      : (isBoy && typeof tp.rambut === 'string' && isNaN(parseInt(tp.rambut, 10)) ? tp.rambut : clampRambut(tp.rambut, isBoy));
    var klObj = cari(KULIT, tp.kulit, ALIAS_KULIT);
    var wrObj = cari(WARNA_RAMBUT, tp.warnaRambut, ALIAS_WR);
    var wmObj = cari(WARNA_MATA, tp.warnaMata);
    return {
      tubuh: cari(TUBUH, tp.tubuh).id,
      kulit: klObj.id,
      kulitHex: klObj.hex,
      kulitBayang: klObj.bayang,
      warnaRambut: wrObj.id,
      rambutHex: wrObj.hex,
      rambutKilau: wrObj.hi,
      warnaHijab: cari(WARNA_HIJAB, tp.warnaHijab).id,
      warnaMata: wmObj.id,
      mataHex: wmObj.mid,
      bentukWajah: cari(BENTUK_WAJAH, tp.bentukWajah).id,
      detailWajah: cari(DETAIL_WAJAH, tp.detailWajah).id,
      rambut: rambutVal,
      mata: clamp30(tp.mata, MAP_MATA_STR),
      alis: clamp30(tp.alis, MAP_ALIS_STR),
      hidung: clamp30(tp.hidung),
      mulut: clamp30(tp.mulut, MAP_MULUT_STR),
      atasan: tp.atasan || 'none',
      bawahan: tp.bawahan || 'none',
      ekstraCm: Number(tp.ekstraCm) || 0
    };
  }
  function acak(gender) {
    function pk(a) { return a[Math.floor(Math.random() * a.length)].id; }
    var isBoy = gender === 'cowok';
    var detPool = DETAIL_WAJAH.filter(function (d) { return d.gender === 'all' || (isBoy && d.gender === 'cowok'); });
    return normalisasi({
      tubuh: pk(TUBUH), kulit: pk(KULIT), warnaRambut: pk(WARNA_RAMBUT), warnaHijab: pk(WARNA_HIJAB),
      warnaMata: pk(WARNA_MATA), bentukWajah: pk(BENTUK_WAJAH), detailWajah: Math.random() < 0.65 ? 'polos' : pk(detPool),
      rambut: Math.floor(Math.random() * (isBoy ? NAMA_RAMBUT_COWOK.length : NAMA_RAMBUT.length)),
      mata: Math.floor(Math.random() * 30), alis: Math.floor(Math.random() * 30),
      hidung: Math.floor(Math.random() * 30), mulut: Math.floor(Math.random() * 30),
      atasan: 'none', bawahan: 'none'
    }, gender);
  }

  g.KK_KARAKTER_ED = {
    KULIT: KULIT, ALIAS_KULIT: ALIAS_KULIT, WARNA_RAMBUT: WARNA_RAMBUT, WARNA_HIJAB: WARNA_HIJAB, WARNA_MATA: WARNA_MATA, TUBUH: TUBUH,
    BENTUK_WAJAH: BENTUK_WAJAH, DETAIL_WAJAH: DETAIL_WAJAH,
    NAMA_RAMBUT: NAMA_RAMBUT, NAMA_RAMBUT_COWOK: NAMA_RAMBUT_COWOK, NAMA_MATA: NAMA_MATA, NAMA_ALIS: NAMA_ALIS, NAMA_HIDUNG: NAMA_HIDUNG, NAMA_MULUT: NAMA_MULUT,
    PRESET: PRESET, cari: cari, normalisasi: normalisasi, acak: acak
  };
})(window);
