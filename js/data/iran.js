/* iran.js — Peta Wilayah Iran rinci per Koridor -> Provinsi (Ostan) -> Shahrestan -> Kota/Desa (Shahr/Dehestan).
   Menghubungkan gerbang Taftan/Mirjaveh & Rimdan/Chabahar (Pakistan) menuju Shalamcheh/Chazabeh/Khosravi/Mehran (Perbatasan Irak).
   Harga BBM NIOPDC resmi Iran (~1.500–3.000 IRR/L) menjadikan Iran negara minyak paling murah di sepanjang rute darat! */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var IE = 'Iran Tenggara & Timur (Gerbang Pakistan AH2)';
  var IR_TIMUR = {
    ir_zahedan: bangun(IE, 'Sistan & Baluchestan Utara (Zahedan–Mirjaveh)', [
      ['ir_zah_mirjaveh', 'Mirjaveh Border & Khash (AH2)', 29.0257, 61.4547, 'tanah', 'Pos Mirjaveh (↔ Taftan Pakistan)|Ladiz|Tamin|Khash|Nukabad|Taftan Volcano Valley'],
      ['ir_zah_kota', 'Zahedan, Zabol & Nosratabad', 29.4963, 60.8629, 'mulus', 'Zahedan Markazi|Masjid Makki Zahedan|Nosratabad|Zabol|Zahak|Hamun Lake|Shahr-e Sukhteh (UNESCO)']
    ]),
    ir_chabahar: bangun(IE, 'Chabahar, Iranshahr & Sarbaz (Pesisir Makran)', [
      ['ir_chb_pelabuhan', 'Chabahar, Konarak & Rimdan Border', 25.2919, 60.6430, 'pesisir', 'Chabahar Free Zone|Shahid Beheshti Port|Konarak|Beris|Pasabandar|Gwadar Bay|Rimdan Border (↔ Gabd Pakistan)'],
      ['ir_chb_iranshahr', 'Iranshahr, Saravan & Nikshahr', 27.2024, 60.6848, 'tanah', 'Iranshahr|Bampur|Saravan|Nikshahr|Rask|Pishin Border|Bazman']
    ]),
    ir_mashhad: bangun(IE, 'Khorasan Razavi & Selatan (Mashhad–Nishapur–Birjand)', [
      ['ir_mhd_kota', 'Mashhad, Tus & Nishapur', 36.2972, 59.6067, 'kota', 'Haram Imam Reza|Shandiz|Torghabeh|Tus (Ferdowsi)|Nishapur|Sabzevar|Torbat-e Heydarieh'],
      ['ir_mhd_birjand', 'Birjand, Tabas & Gonabad', 32.8663, 59.2211, 'mulus', 'Birjand|Qaen|Ferdows|Tabas Oasis|Gonabad (Qanat UNESCO)|Nehbandan']
    ])
  };

  var IC = 'Iran Tengah & Gurun (Kerman–Yazd–Isfahan)';
  var IR_TENGAH = {
    ir_kerman: bangun(IC, 'Kerman (Bam–Kerman–Sirjan · Jalan 84)', [
      ['ir_krm_bam', 'Bam Citadel, Fahraj & Mahan (Jalur Zahedan)', 29.1060, 58.3570, 'mulus', 'Arg-e Bam|Baravat|Rigan|Fahraj|Mahan (Shahzadeh Garden)|Rayen|Shur Gaz'],
      ['ir_krm_kota', 'Kerman City, Rafsanjan & Sirjan', 30.2839, 57.0834, 'kota', 'Ganjali Khan Bazaar|Masjid Jameh Kerman|Jiroft|Rafsanjan|Sirjan|Zarand|Shahr-e Babak']
    ]),
    ir_yazd: bangun(IC, 'Yazd (Kota Gurun UNESCO · AH2)', [
      ['ir_yzd_kota', 'Yazd, Meybod & Ardakan', 31.8974, 54.3569, 'mulus', 'Old Town Yazd (Badgir)|Amir Chakhmaq|Meybod Narin Qaleh|Ardakan|Taft|Mehriz|Bafq|Abarkuh']
    ]),
    ir_isfahan: bangun(IC, 'Isfahan (Naqsh-e Jahan & Kashan)', [
      ['ir_esf_kota', 'Isfahan, Najafabad & Shahreza', 32.6539, 51.6660, 'kota', 'Naqsh-e Jahan Square|Si-o-se-pol|Julfa|Najafabad|Khomeini Shahr|Shahreza|Nain|Shahin Shahr'],
      ['ir_esf_kashan', 'Kashan, Abyaneh & Ardestan', 33.9850, 51.4100, 'mulus', 'Fin Garden Kashan|Sialk Hills|Abyaneh Village|Natanz|Ardestan|Aran va Bidgol']
    ])
  };

  var IN = 'Iran Utara & Ibu Kota (Tehran–Qom–Tabriz)';
  var IR_UTARA = {
    ir_tehran: bangun(IN, 'Tehran & Alborz (Ibu Kota Iran · Tol Freeway 2/5)', [
      ['ir_thr_kota', 'Tehran Pusat, Azadi & Tajrish', 35.6892, 51.3890, 'kota', 'Azadi Tower|Grand Bazaar Tehran|Valiasr Street|Tajrish (Darband)|Chitgar|Milad Tower|Shahr-e Rey'],
      ['ir_thr_karaj', 'Karaj, Varamin & Damavand', 35.8400, 50.9391, 'kota', 'Karaj Mehrshahr|Eslamshahr|Shahriar|Varamin|Damavand|Semnan']
    ]),
    ir_qom: bangun(IN, 'Qom, Markazi & Hamadan (Koridor Tehran–Irak)', [
      ['ir_qom_kota', 'Qom, Saveh & Arak', 34.6416, 50.8746, 'kota', 'Fatima Masumeh Shrine|Jamkaran|Freeway 7 Qom|Saveh|Arak|Mahallat|Borujerd'],
      ['ir_qom_hamadan', 'Hamadan, Malayer & Khorramabad', 34.7989, 48.5150, 'perbukitan', 'Ganjnameh Hamadan|Alisadr Cave|Malayer|Nahavand|Khorramabad (Falak-ol-Aflak)']
    ]),
    ir_tabriz: bangun(IN, 'Azerbaijan Timur, Qazvin & Zanjan (AH1/Freeway 2)', [
      ['ir_tbz_kota', 'Tabriz, Zanjan & Qazvin', 38.0962, 46.2738, 'kota', 'Tabriz Historic Bazaar|Kandovan|Ardabil|Zanjan Soltaniyeh Dome|Qazvin Alamut|Urmia']
    ]),
    ir_rasht: bangun(IN, 'Gilan & Mazandaran (Pesisir Laut Kaspia)', [
      ['ir_rst_kota', 'Rasht, Bandar Anzali & Sari', 37.2808, 49.5832, 'pesisir', 'Rasht Shahrdari|Masuleh Village|Bandar Anzali|Lahijan|Ramsar|Chalus|Sari']
    ])
  };

  var IS = 'Iran Selatan & Barat (Shiraz–Teluk Persia–Gerbang Irak)';
  var IR_BARAT_SELATAN = {
    ir_shiraz: bangun(IS, 'Fars (Shiraz & Persepolis)', [
      ['ir_syz_kota', 'Shiraz, Marvdasht & Persepolis', 29.5918, 52.5837, 'kota', 'Nasir al-Mulk (Pink Mosque)|Hafezieh|Vakil Bazaar|Persepolis (Takht-e Jamshid)|Pasargadae|Marvdasht|Sepidan'],
      ['ir_syz_selatan', 'Jahrom, Kazerun, Lar & Fasa', 28.5000, 53.5600, 'mulus', 'Kazerun (Bishapur)|Jahrom|Fasa|Darab|Lar|Firuzabad|Nurabad']
    ]),
    ir_bandarabbas: bangun(IS, 'Hormozgan (Bandar Abbas & Qeshm · Selat Hormuz)', [
      ['ir_bnd_kota', 'Bandar Abbas, Minab & Qeshm', 27.1832, 56.2666, 'pesisir', 'Shahid Rajaee Port|Bandar Abbas Corniche|Qeshm Island (Feri)|Hormuz Island|Bandar Lengeh|Minab|Jask', 1]
    ]),
    ir_bushehr: bangun(IS, 'Bushehr & Asaluyeh (Koridor Teluk Persia)', [
      ['ir_buh_kota', 'Bushehr, Borazjan & Asaluyeh', 28.9234, 50.8203, 'pesisir', 'Bushehr Old Port|Borazjan|Genaveh|Bandar Deylam|Asaluyeh Energy Hub|Kangan|Jam']
    ]),
    ir_ahvaz: bangun(IS, 'Khuzestan (Ahvaz–Abadan–Shalamcheh Gerbang Basra)', [
      ['ir_awz_kota', 'Ahvaz, Shush & Dezful', 31.3183, 48.6706, 'kota', 'Karun White Bridge Ahvaz|Kianpars|Shushtar Hydraulic System|Susa (Shush)|Dezful|Mahshahr|Behbahan'],
      ['ir_awz_shalamcheh', 'Khorramshahr, Abadan & Pos Shalamcheh (Gerbang Irak)', 30.4397, 48.1664, 'mulus', 'Shalamcheh Border (↔ Basra Irak)|Chazabeh Border (↔ Maysan Irak)|Khorramshahr|Abadan Island|Bostan|Susangerd|Shadegan']
    ]),
    ir_kermanshah: bangun(IS, 'Kermanshah & Ilam (Pos Khosravi & Mehran ↔ Baghdad)', [
      ['ir_ksh_kota', 'Kermanshah, Bisotun & Qasr-e Shirin', 34.3142, 47.0650, 'perbukitan', 'Taq Bostan Kermanshah|Bisotun|Kangavar|Sanandaj|Sarpol-e Zahab|Qasr-e Shirin|Khosravi Border (↔ Khanaqin/Diyala Irak)'],
      ['ir_ksh_ilam', 'Ilam & Pos Mehran (Jalur Ziarah Karbala)', 33.6374, 46.4227, 'perbukitan', 'Ilam City|Eyvan|Mehran Border Terminal (↔ Zurbatiyah/Wasit Irak)|Dehloran|Abdanan|Dareh Shahr']
    ])
  };

  var PENDUDUK_IR = {
    ir_zahedan: 1950000, ir_chabahar: 1250000, ir_mashhad: 6850000,
    ir_kerman: 3250000, ir_yazd: 1240000, ir_isfahan: 5350000,
    ir_tehran: 16200000, ir_qom: 2850000, ir_tabriz: 6200000, ir_rasht: 5850000,
    ir_shiraz: 5100000, ir_bandarabbas: 1850000, ir_bushehr: 1220000,
    ir_ahvaz: 4950000, ir_kermanshah: 2580000
  };

  var IBADAH_IR = {
    ir_mhd_kota: ['Imam Reza Shrine Mashhad', 'Goharshad Mosque'],
    ir_esf_kota: ['Shah Mosque Isfahan', 'Sheikh Lotfollah Mosque', 'Vank Cathedral'],
    ir_syz_kota: ['Nasir al-Mulk Mosque', 'Shah Cheragh Shrine'],
    ir_qom_kota: ['Fatima Masumeh Shrine Qom'],
    ir_thr_kota: ['Shah Mosque Tehran', 'Imamzadeh Saleh Tajrish'],
    ir_zah_kota: ['Makki Mosque Zahedan']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_IR, { luarNegeri: true, negara: 'ir', penduduk: PENDUDUK_IR }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ir_timur', 'Iran Timur & Tenggara (Zahedan–Chabahar–Mashhad)', IR_TIMUR);
  daftar('ir_tengah', 'Iran Tengah (Kerman–Yazd–Isfahan)', IR_TENGAH);
  daftar('ir_utara', 'Iran Utara (Tehran–Qom–Tabriz–Kaspia)', IR_UTARA);
  daftar('ir_baratsel', 'Iran Selatan & Barat (Shiraz–Ahvaz–Shalamcheh)', IR_BARAT_SELATAN);
})(typeof window !== 'undefined' ? window : this);
