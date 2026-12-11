/* hungaria.js — Peta Wilayah Hungaria LENGKAP 20/20 Wilayah Tingkat-1 (Budapest + 19 County / Vármegye).
   Menghubungkan Serbia (Röszke), Rumania (Nagylak/Bors), Kroasia (Letenye), Slovenia (Rédics), Austria (Hegyeshalom), Slovakia (Rajka), dan Ukraina (Záhony). Zona waktu CET (UTC+1). */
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

  var HT = 'Budapest & Hungaria Tengah–Utara (7 Wilayah)';
  var HU_TENGAH = {
    hu_budapest: bangun(HT, 'Budapest (Ibu Kota · Buda–Pest Sungai Danube)', [
      ['hu_bud_kota', 'Buda Castle, Pest Parliament & Gül Baba', 47.4979, 19.0402, 'kota', 'Buda Castle|Hungarian Parliament|Chain Bridge|Gül Baba Tomb|Heroes\' Square']
    ]),
    hu_pest: bangun(HT, 'Pest County (Szentendre, Visegrád & Gödöllő)', [
      ['hu_pes_kota', 'Szentendre, Visegrád, Vác & Gödöllő', 47.6694, 19.0756, 'tol', 'Szentendre|Visegrád Citadel|Gödöllő Royal Palace|Vác']
    ]),
    hu_nograd: bangun(HT, 'Nógrád (Salgótarján & Hollókő UNESCO)', [
      ['hu_nog_kota', 'Salgótarján, Balassagyarmat & Hollókő', 48.0987, 19.8000, 'bukit', 'Hollókő Old Village (UNESCO)|Salgótarján|Somoska Castle']
    ]),
    hu_heves: bangun(HT, 'Heves (Kastil Eger & Pegunungan Mátra)', [
      ['hu_hev_kota', 'Eger Castle, Kékes Mátra & Gyöngyös', 47.9025, 20.3772, 'bukit', 'Eger Castle|Eger Minaret|Mt. Kékes|Szilvásvárad']
    ]),
    hu_borsod: bangun(HT, 'Borsod-Abaúj-Zemplén (Miskolc, Tokaj & Gua Aggtelek)', [
      ['hu_bor_kota', 'Miskolc, Lillafüred, Tokaj & Aggtelek', 48.1035, 20.7784, 'bukit', 'Miskolctapolca Cave Bath|Tokaj Wine Region|Aggtelek Caves (UNESCO)|Diósgyőr']
    ]),
    hu_komarom: bangun(HT, 'Komárom-Esztergom (Basilika Esztergom & Tata)', [
      ['hu_kom_kota', 'Tatabánya, Esztergom & Komárom Danube', 47.7928, 18.7414, 'tol', 'Esztergom Basilica|Tata Old Lake|Komárom Monostor|Tatabánya']
    ]),
    hu_fejer: bangun(HT, 'Fejér (Székesfehérvár & Danau Velence)', [
      ['hu_fej_kota', 'Székesfehérvár, Bory Castle & Lake Velence', 47.1860, 18.4221, 'tol', 'Székesfehérvár|Bory Castle|Lake Velence|Dunaújváros']
    ])
  };

  var HB = 'Transdanubia Barat & Danau Balaton (7 Wilayah)';
  var HU_BARAT = {
    hu_gyor: bangun(HB, 'Győr-Moson-Sopron (Győr, Hegyeshalom ↔ Austria & Rajka ↔ Slovakia)', [
      ['hu_gyo_kota', 'Győr, Sopron & Hegyeshalom/Rajka M1', 47.6875, 17.6504, 'tol', 'Győr Old Town|Pannonhalma Abbey|Sopron|Hegyeshalom (↔ Austria)|Rajka (↔ Slovakia)']
    ]),
    hu_vas: bangun(HB, 'Vas (Szombathely & Kőszeg)', [
      ['hu_vas_kota', 'Szombathely, Kőszeg & Sárvár', 47.2307, 16.6218, 'mulus', 'Szombathely Iseum|Kőszeg Jurisics|Sárvár Spa']
    ]),
    hu_zala: bangun(HB, 'Zala (Zalaegerszeg, Hévíz & Pos Rédics ↔ Slovenia · Letenye ↔ Kroasia)', [
      ['hu_zal_kota', 'Zalaegerszeg, Hévíz, Keszthely & Letenye', 46.8417, 16.8416, 'tol', 'Lake Hévíz|Festetics Palace Keszthely|Letenye M7 (↔ Kroasia)|Rédics (↔ Slovenia)']
    ]),
    hu_veszprem: bangun(HB, 'Veszprém (Pantai Utara Balaton & Tihany)', [
      ['hu_ves_kota', 'Veszprém, Balatonfüred & Tihany Abbey', 47.0933, 17.9115, 'bukit', 'Veszprém Castle|Tihany Peninsula|Balatonfüred|Herend']
    ]),
    hu_somogy: bangun(HB, 'Somogy (Kaposvár & Siófok Balaton Selatan)', [
      ['hu_som_kota', 'Kaposvár, Siófok & Barcs', 46.3594, 17.7968, 'tol', 'Siófok Balaton|Kaposvár|Zamárdi|Balatonboglár']
    ]),
    hu_tolna: bangun(HB, 'Tolna (Szekszárd & Paks)', [
      ['hu_tol_kota', 'Szekszárd, Paks & Dombóvár', 46.3481, 18.7097, 'mulus', 'Szekszárd|Gemenc Forest|Paks|Simontornya']
    ]),
    hu_baranya: bangun(HB, 'Baranya (Pécs — Masjid Pasha Qasim & Villány)', [
      ['hu_bar_kota', 'Pécs Széchenyi Square, Mohács & Harkány', 46.0727, 18.2323, 'kota', 'Pécs Pasha Qasim Mosque|Zsolnay Quarter|Early Christian Necropolis (UNESCO)|Mohács']
    ])
  };

  var HTI = 'Dataran Besar Alföld Hungaria Timur & Selatan (6 Wilayah)';
  var HU_TIMUR = {
    hu_bacs: bangun(HTI, 'Bács-Kiskun (Kecskemét & Baja)', [
      ['hu_bac_kota', 'Kecskemét, Baja & Kiskunhalas', 46.8964, 19.6897, 'tol', 'Kecskemét Cifrapalota|Bugac Puszta|Baja Danube']
    ]),
    hu_csongrad: bangun(HTI, 'Csongrád-Csanád (Szeged · Röszke ↔ Serbia · Nagylak ↔ Rumania)', [
      ['hu_cso_kota', 'Szeged Dome, Röszke M5 & Nagylak M43', 46.2530, 20.1414, 'tol', 'Szeged Votive Church|Röszke (↔ Serbia)|Nagylak (↔ Rumania)|Ópusztaszer']
    ]),
    hu_bekes: bangun(HTI, 'Békés (Békéscsaba & Kastil Gyula)', [
      ['hu_bek_kota', 'Békéscsaba, Gyula Castle & Szarvas', 46.6736, 21.0877, 'mulus', 'Gyula Brick Castle|Békéscsaba|Szarvas Arboretum']
    ]),
    hu_jasz: bangun(HTI, 'Jász-Nagykun-Szolnok (Szolnok & Danau Tisza)', [
      ['hu_jas_kota', 'Szolnok, Tiszafüred & Lake Tisza', 47.1621, 20.1825, 'mulus', 'Lake Tisza|Szolnok|Karcag|Jászberény']
    ]),
    hu_hajdu: bangun(HTI, 'Hajdú-Bihar (Debrecen, Taman Nasional Hortobágy & Pos Ártánd ↔ Rumania)', [
      ['hu_haj_kota', 'Debrecen Great Church, Hortobágy & Ártánd', 47.5316, 21.6273, 'kota', 'Debrecen Great Church|Hortobágy Nine-holed Bridge (UNESCO)|Ártánd (↔ Borș Rumania)']
    ]),
    hu_szabolcs: bangun(HTI, 'Szabolcs-Szatmár-Bereg (Nyíregyháza & Pos Záhony ↔ Ukraina)', [
      ['hu_sza_kota', 'Nyíregyháza, Sóstó & Záhony Border (↔ Ukraina)', 47.9495, 21.7244, 'mulus', 'Nyíregyháza Sóstó|Záhony Border (↔ Chop Ukraina)|Beregsurány']
    ])
  };

  var PENDUDUK_HU = {
    hu_budapest: 1685000, hu_pest: 1335000, hu_borsod: 620000, hu_hajdu: 519000, hu_bacs: 495000,
    hu_gyor: 468000, hu_szabolcs: 535000, hu_fejer: 418000, hu_csongrad: 391000, hu_jasz: 356000,
    hu_baranya: 354000, hu_veszprem: 335000, hu_bekes: 315000, hu_komarom: 300000, hu_somogy: 293000,
    hu_heves: 286000, hu_zala: 261000, hu_vas: 249000, hu_tolna: 207000, hu_nograd: 182000
  };
  var IBADAH_HU = {
    hu_bud_kota: ['Gül Baba Tomb & Shrine Budapest', 'St. Stephen\'s Basilica Budapest'],
    hu_bar_kota: ['Mosque of Pasha Qasim Pécs', 'Yakovalı Hasan Paşa Mosque Pécs']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_HU, { luarNegeri: true, negara: 'hu', penduduk: PENDUDUK_HU }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('hu_tengah', 'Budapest & Hungaria Tengah–Utara (7 Wilayah)', HU_TENGAH);
  daftar('hu_barat', 'Hungaria Barat: Transdanubia & Balaton (7 Wilayah)', HU_BARAT);
  daftar('hu_timur', 'Hungaria Timur & Selatan: Alföld (6 Wilayah)', HU_TIMUR);
})(typeof window !== 'undefined' ? window : this);
