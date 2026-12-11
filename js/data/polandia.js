/* polandia.js — Peta Wilayah Republik Polandia (Polska) LENGKAP 16/16 Voivodeship (Województwa).
   Menghubungkan Jerman (Świecko/Jędrzychowice), Ceko (Gorzyczki), Slovakia (Barwinek/Zwardoń), Ukraina (Korczowa/Dorohusk), Belarus (Terespol), Lituania (Budzisko), dan Feri Laut Baltik Gdańsk/Świnoujście. Zona waktu CET (UTC+1). */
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

  var PT = 'Polandia Tengah & Selatan (6 Voivodeship)';
  var PL_SELATAN = {
    pl_warsawa: bangun(PT, 'Masovia / Mazowieckie (Ibu Kota Warsawa)', [
      ['pl_waw_kota', 'Warsaw Old Town, Śródmieście & Wilanów', 52.2297, 21.0122, 'kota', 'Old Town Warsaw (UNESCO)|Palace of Culture|Wilanów Mosque|Radom']
    ]),
    pl_lodz: bangun(PT, 'Łódź / Łódzkie (Simpang Tol A1/A2 Tengah Polandia)', [
      ['pl_ldz_kota', 'Łódź Piotrkowska, Manufaktura & Stryków', 51.7592, 19.4560, 'kota', 'Piotrkowska Street|Manufaktura|Stryków A1/A2 Hub']
    ]),
    pl_swietokrzyskie: bangun(PT, 'Świętokrzyskie (Kielce & Sandomierz)', [
      ['pl_kce_kota', 'Kielce, Chęciny Castle & Sandomierz', 50.8661, 20.6286, 'bukit', 'Kielce|Sandomierz|Chęciny Castle']
    ]),
    pl_malopolskie: bangun(PT, 'Lesser Poland / Małopolskie (Kraków, Wieliczka & Zakopane)', [
      ['pl_krk_kota', 'Kraków Wawel, Wieliczka Salt Mine & Zakopane', 50.0647, 19.9450, 'kota', 'Kraków Main Square|Wawel Castle|Wieliczka Salt Mine|Zakopane Tatras']
    ]),
    pl_slaskie: bangun(PT, 'Silesia / Śląskie (Katowice, Częstochowa & Gorzyczki ↔ Ceko)', [
      ['pl_ktw_kota', 'Katowice, Częstochowa, Bielsko-Biała & Gorzyczki A1', 50.2649, 19.0238, 'tol', 'Katowice Spodek|Jasna Góra Częstochowa|Gorzyczki A1 (↔ Ostrava)|Zwardoń (↔ Slovakia)']
    ]),
    pl_podkarpackie: bangun(PT, 'Subcarpathia / Podkarpackie (Rzeszów & Korczowa A4 ↔ Lviv Ukraina)', [
      ['pl_rze_kota', 'Rzeszów, Łańcut & Korczowa A4 Border', 50.0412, 21.9991, 'tol', 'Rzeszów|Łańcut Castle|Korczowa A4 (↔ Lviv Ukraina)|Bieszczady']
    ])
  };

  var PB = 'Polandia Barat & Pesisir Baltik (6 Voivodeship)';
  var PL_BARAT = {
    pl_opolskie: bangun(PB, 'Opole / Opolskie (Kastil Moszna & Lembah Oder)', [
      ['pl_opo_kota', 'Opole, Moszna Castle & Nysa', 50.6751, 17.9213, 'tol', 'Opole Amphitheatre|Moszna Castle|Nysa']
    ]),
    pl_dolnoslaskie: bangun(PB, 'Lower Silesia / Dolnośląskie (Wrocław & Jędrzychowice A4 ↔ Jerman)', [
      ['pl_wro_kota', 'Wrocław Market Square, Książ & Zgorzelec A4', 51.1079, 17.0385, 'kota', 'Wrocław Rynek|Książ Castle|Karpacz|Jędrzychowice A4 (↔ Dresden Jerman)']
    ]),
    pl_wielkopolskie: bangun(PB, 'Greater Poland / Wielkopolskie (Poznań & Gniezno)', [
      ['pl_poz_kota', 'Poznań Stary Rynek, Gniezno & Konin', 52.4064, 16.9252, 'kota', 'Poznań Old Market|Gniezno Cathedral|Kórnik']
    ]),
    pl_lubuskie: bangun(PB, 'Lubusz / Lubuskie (Zielona Góra & Świecko A2 ↔ Berlin Jerman)', [
      ['pl_lub_kota', 'Zielona Góra, Gorzów & Świecko A2 (↔ Berlin)', 51.9356, 15.5062, 'tol', 'Świecko A2 (↔ Frankfurt/Oder–Berlin)|Zielona Góra|Gorzów']
    ]),
    pl_zachodniopomorskie: bangun(PB, 'West Pomerania (Pelabuhan Szczecin & Świnoujście ↔ Swedia)', [
      ['pl_szz_kota', 'Szczecin, Świnoujście Ferry & Kołobrzeg', 53.4285, 14.5528, 'pesisir', 'Szczecin Castle|Świnoujście Ferry (↔ Ystad Swedia)|Kołobrzeg']
    ]),
    pl_pomorskie: bangun(PB, 'Pomerania / Pomorskie (Gdańsk, Sopot, Gdynia & Malbork UNESCO)', [
      ['pl_gdn_kota', 'Gdańsk Long Market, Gdynia Port & Malbork Castle', 54.3520, 18.6466, 'pesisir', 'Gdańsk Long Market|Gdańsk Mosque|Gdynia Port (↔ Karlskrona)|Malbork Castle (UNESCO)']
    ])
  };

  var PU = 'Polandia Utara & Timur (4 Voivodeship)';
  var PL_TIMUR = {
    pl_kujawsko: bangun(PU, 'Kuyavia–Pomerania (Toruń UNESCO & Bydgoszcz)', [
      ['pl_tor_kota', 'Toruń Medieval Town, Bydgoszcz & Ciechocinek', 53.0138, 18.5984, 'tol', 'Toruń Old Town (UNESCO)|Bydgoszcz Mill Island|Biskupin']
    ]),
    pl_warminsko: bangun(PU, 'Warmia–Masuria (Olsztyn & Seribu Danau Masuria)', [
      ['pl_ols_kota', 'Olsztyn, Mikołajki Masurian Lakes & Elbląg', 53.7784, 20.4801, 'mulus', 'Masurian Lake District|Mikołajki|Olsztyn Castle|Elbląg Canal']
    ]),
    pl_podlaskie: bangun(PU, 'Podlaskie (Białystok, Hutan Białowieża UNESCO & Budzisko ↔ Lituania)', [
      ['pl_bia_kota', 'Białystok, Białowieża, Kruszyniany Mosque & Budzisko', 53.1325, 23.1688, 'mulus', 'Białowieża Forest (UNESCO)|Kruszyniany Tatar Mosque|Budzisko (↔ Lituania)']
    ]),
    pl_lubelskie: bangun(PU, 'Lublin / Lubelskie (Zamość UNESCO, Terespol ↔ Belarus & Dorohusk ↔ Ukraina)', [
      ['pl_lbl_kota', 'Lublin, Zamość, Terespol (↔ Brest) & Dorohusk', 51.2465, 22.5684, 'mulus', 'Lublin Castle|Zamość Old City (UNESCO)|Terespol (↔ Belarus)|Dorohusk (↔ Ukraina)']
    ])
  };

  var PENDUDUK_PL = {
    pl_warsawa: 5510000, pl_slaskie: 4320000, pl_wielkopolskie: 3490000, pl_malopolskie: 3430000,
    pl_dolnoslaskie: 2880000, pl_lodz: 2370000, pl_pomorskie: 2360000, pl_lubelskie: 2020000,
    pl_podkarpackie: 2070000, pl_kujawsko: 2000000, pl_zachodniopomorskie: 1630000, pl_warminsko: 1360000,
    pl_swietokrzyskie: 1170000, pl_podlaskie: 1140000, pl_lubuskie: 975000, pl_opolskie: 936000
  };
  var IBADAH_PL = {
    pl_waw_kota: ['Warsaw Mosque (Wilanów)', 'St. John\'s Archcathedral Warsaw'],
    pl_gdn_kota: ['Gdańsk Mosque (Oliwa)'],
    pl_bia_kota: ['Kruszyniany Historic Tatar Mosque']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_PL, { luarNegeri: true, negara: 'pl', penduduk: PENDUDUK_PL }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('pl_selatan', 'Polandia Tengah & Selatan (6 Voivodeship)', PL_SELATAN);
  daftar('pl_barat', 'Polandia Barat & Pesisir Baltik (6 Voivodeship)', PL_BARAT);
  daftar('pl_timur', 'Polandia Utara & Timur (4 Voivodeship)', PL_TIMUR);
})(typeof window !== 'undefined' ? window : this);
