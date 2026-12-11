/* kroasia.js — Peta Wilayah Republik Kroasia (Hrvatska) LENGKAP 21/21 County (20 Županije + Grad Zagreb).
   Menghubungkan Serbia (Bajakovo), Bosnia (Gradiška/Neum), Montenegro (Debeli Brijeg), Hungaria (Letenye), dan Slovenia (Bregana/Macelj). Zona waktu CET (UTC+1). */
(function (g) {
  'use strict';
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  /* === 1. ZAGREB & KROASIA UTARA-TENGAH (7 Županije) === */
  var KZ = 'Zagreb & Kroasia Utara-Tengah (7 Županije)';
  var HR_UTARA = {
    hr_zagreb: bangun(KZ, 'Kota Zagreb (Ibu Kota · Ban Jelačić & Gornji Grad)', [
      ['hr_zag_kota', 'Donji Grad, Gornji Grad & Maksimir', 45.8150, 15.9819, 'kota', 'Ban Jelačić Square|Zagreb Cathedral|Gornji Grad|Zagreb Mosque']
    ]),
    hr_zagreb_kab: bangun(KZ, 'Zagreb County (Samobor, Velika Gorica & Bregana ↔ Slovenia)', [
      ['hr_zgb_kota', 'Samobor, Velika Gorica & Bregana Border', 45.8011, 15.7111, 'tol', 'Samobor|Velika Gorica|Bregana A3 (↔ Slovenia)|Zaprešić']
    ]),
    hr_krapina: bangun(KZ, 'Krapina–Zagorje (Kastil Trakošćan & Macelj ↔ Slovenia)', [
      ['hr_krp_kota', 'Krapina, Zabok & Macelj Border', 46.1608, 15.8789, 'bukit', 'Krapina Neanderthal Museum|Veliki Tabor|Macelj A2 (↔ Maribor)']
    ]),
    hr_varazdin: bangun(KZ, 'Varaždin (Kota Barok & Kastil Trakošćan)', [
      ['hr_var_kota', 'Varaždin Old Town & Trakošćan Castle', 46.3044, 16.3378, 'tol', 'Varaždin Old Town|Trakošćan Castle|Lepoglava']
    ]),
    hr_medjimurje: bangun(KZ, 'Međimurje (Čakovec & Goričan ↔ Letenye Hungaria)', [
      ['hr_med_kota', 'Čakovec, Prelog & Goričan A4 (↔ Hungaria)', 46.3844, 16.4339, 'tol', 'Čakovec Zrinski Castle|Sveti Martin|Goričan Border (↔ Hungaria)']
    ]),
    hr_koprivnica: bangun(KZ, 'Koprivnica–Križevci (Lembah Drava)', [
      ['hr_kop_kota', 'Koprivnica, Križevci & Đurđevac', 46.1628, 16.8275, 'mulus', 'Koprivnica|Đurđevac Sands|Križevci']
    ]),
    hr_bjelovar: bangun(KZ, 'Bjelovar–Bilogora (Daruvar Spa)', [
      ['hr_bje_kota', 'Bjelovar, Daruvar & Garešnica', 45.8986, 16.8489, 'mulus', 'Bjelovar|Daruvar Thermal|Čazma']
    ])
  };

  /* === 2. SLAVONIA & KROASIA TENGAH (7 Županije) === */
  var KS = 'Slavonia, Lika & Karlovac (7 Županije)';
  var HR_SLAVONIA = {
    hr_sisak: bangun(KS, 'Sisak–Moslavina (Lonjsko Polje & Kutina)', [
      ['hr_sis_kota', 'Sisak, Kutina & Lonjsko Polje', 45.4661, 16.3783, 'tol', 'Sisak Fortress|Lonjsko Polje|Kutina|Petrinja']
    ]),
    hr_karlovac: bangun(KS, 'Karlovac (Kota Empat Sungai & Rastoke Slunj)', [
      ['hr_kar_kota', 'Karlovac Star Fortress, Ogulin & Slunj Rastoke', 45.4872, 15.5478, 'tol', 'Karlovac|Rastoke Waterfalls|Dubovac Castle|Ogulin']
    ]),
    hr_lika: bangun(KS, 'Lika–Senj (Danau Plitvice UNESCO & Pegunungan Velebit)', [
      ['hr_lik_kota', 'Plitvice Lakes, Gospić, Senj & Novalja Pag', 44.5461, 15.3747, 'gunung', 'Plitvice Lakes (UNESCO)|Gospić|Senj Nehaj|Velebit']
    ]),
    hr_virovitica: bangun(KS, 'Virovitica–Podravina (Taman Alam Papuk)', [
      ['hr_vir_kota', 'Virovitica, Slatina & Orahovica', 45.8317, 17.3839, 'mulus', 'Pejačević Castle Virovitica|Papuk Geopark|Slatina']
    ]),
    hr_pozega: bangun(KS, 'Požega–Slavonia (Lembah Emas Slavonia)', [
      ['hr_poz_kota', 'Požega, Kutjevo & Pakrac', 45.3403, 17.6853, 'mulus', 'Požega|Kutjevo|Papuk Velika']
    ]),
    hr_brod: bangun(KS, 'Brod–Posavina (Slavonski Brod & Stara Gradiška ↔ Bosnia)', [
      ['hr_brd_kota', 'Slavonski Brod Fortress & Stara Gradiška', 45.1603, 18.0156, 'tol', 'Brod Fortress|Nova Gradiška|Stara Gradiška (↔ Bosnia)']
    ]),
    hr_osijek: bangun(KS, 'Osijek–Baranja (Tvrđa Osijek, Đakovo & Kopački Rit)', [
      ['hr_osi_kota', 'Osijek Tvrđa, Đakovo & Kopački Rit', 45.5550, 18.6955, 'kota', 'Osijek Tvrđa|Đakovo Cathedral|Kopački Rit|Beli Manastir']
    ]),
    hr_vukovar: bangun(KS, 'Vukovar–Srijem (Vukovar Danube & Bajakovo A3 ↔ Serbia)', [
      ['hr_vuk_kota', 'Vukovar, Vinkovci & Bajakovo Border (↔ Serbia)', 45.3511, 18.9997, 'tol', 'Vukovar Water Tower|Vinkovci|Ilok|Bajakovo A3 (↔ Batrovci Serbia)']
    ])
  };

  /* === 3. ISTRIA, KVARNER & DALMATIA PESISIR ADRIATIK (6 Županije) === */
  var KD = 'Istria, Kvarner & Dalmatia Adriatik (6 Županije)';
  var HR_PESISIR = {
    hr_istria: bangun(KD, 'Istria (Arena Romawi Pula, Rovinj & Poreč UNESCO)', [
      ['hr_ist_kota', 'Pula Arena, Rovinj, Poreč & Umag', 44.8666, 13.8496, 'pesisir', 'Pula Roman Arena|Rovinj Old Town|Euphrasian Poreč (UNESCO)|Motovun']
    ]),
    hr_primorje: bangun(KD, 'Primorje–Gorski Kotar (Pelabuhan Rijeka, Opatija & Krk)', [
      ['hr_rij_kota', 'Rijeka Port, Opatija Riviera & Pulau Krk', 45.3271, 14.4422, 'pesisir', 'Rijeka Korzo & Port|Opatija|Krk Bridge|Rijeka Islamic Center']
    ]),
    hr_zadar: bangun(KD, 'Zadar (Sea Organ & Kepulauan Kornati)', [
      ['hr_zad_kota', 'Zadar Old Town, Sea Organ & Nin', 44.1194, 15.2314, 'pesisir', 'Zadar Sea Organ|St. Donatus|Nin|Pag Bridge']
    ]),
    hr_sibenik: bangun(KD, 'Šibenik–Knin (Air Terjun Krka & Katedral St. James UNESCO)', [
      ['hr_sib_kota', 'Šibenik, Krka Waterfalls & Knin Fortress', 43.7350, 15.8952, 'pesisir', 'St. James Šibenik (UNESCO)|Krka Skradinski Buk|Knin Fortress']
    ]),
    hr_split: bangun(KD, 'Split–Dalmatia (Istana Diocletian UNESCO, Hvar & Brač)', [
      ['hr_spl_kota', 'Split Diocletian Palace, Trogir, Makarska & Hvar', 43.5081, 16.4402, 'pesisir', 'Diocletian Palace Split (UNESCO)|Trogir|Hvar Island|Makarska', 1]
    ]),
    hr_dubrovnik: bangun(KD, 'Dubrovnik–Neretva (Kota Bertembok Dubrovnik UNESCO & Jembatan Pelješac)', [
      ['hr_dub_kota', 'Dubrovnik Old Town, Pelješac Bridge & Korčula', 42.6507, 18.0944, 'pesisir', 'Dubrovnik City Walls (UNESCO)|Pelješac Bridge|Korčula|Debeli Brijeg (↔ Montenegro)', 1]
    ])
  };

  var PENDUDUK_HR = {
    hr_zagreb: 767000, hr_split: 423000, hr_zagreb_kab: 300000, hr_primorje: 265000, hr_osijek: 258000,
    hr_istria: 195000, hr_zadar: 160000, hr_varazdin: 159000, hr_vukovar: 143000, hr_sisak: 139000,
    hr_brod: 130000, hr_krapina: 120000, hr_dubrovnik: 115000, hr_karlovac: 112000, hr_medjimurje: 105000,
    hr_bjelovar: 102000, hr_koprivnica: 101000, hr_sibenik: 96000, hr_virovitica: 70000, hr_pozega: 64000, hr_lika: 43000
  };
  var IBADAH_HR = {
    hr_zag_kota: ['Zagreb Cathedral', 'Zagreb Mosque (Islamic Center)'],
    hr_rij_kota: ['Rijeka Islamic Center Mosque']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_HR, { luarNegeri: true, negara: 'hr', penduduk: PENDUDUK_HR }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('hr_utara', 'Zagreb & Kroasia Utara (7 Županije)', HR_UTARA);
  daftar('hr_slavonia', 'Slavonia, Lika & Karlovac (8 Županije)', HR_SLAVONIA);
  daftar('hr_pesisir', 'Istria, Kvarner & Dalmatia Adriatik (6 Županije)', HR_PESISIR);
})(typeof window !== 'undefined' ? window : this);
