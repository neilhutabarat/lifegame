/* montenegro.js — Peta Wilayah Montenegro (Crna Gora) LENGKAP 25/25 Munisipalitas (Opština).
   Menghubungkan Albania (Hani i Hotit), Serbia (Dobrakovo), Bosnia (Šćepan Polje/Klobuk), dan Kroasia (Debeli Brijeg). Zona waktu CET (UTC+1). */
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

  var MT = 'Montenegro Tengah & Ibu Kota (5 Munisipalitas)';
  var ME_TENGAH = {
    me_podgorica: bangun(MT, 'Podgorica (Ibu Kota · Masjid Osmanagić & Jembatan Milenium)', [
      ['me_tgd_kota', 'Podgorica Center & Skadar Lake Utara', 42.4304, 19.2594, 'kota', 'Independence Square|Osmanagić Mosque|Millennium Bridge|Niagara Falls Cijevna']
    ]),
    me_cetinje: bangun(MT, 'Cetinje (Ibu Kota Kerajaan Lama & Taman Nasional Lovćen)', [
      ['me_cet_kota', 'Cetinje Old Royal Capital & Lovćen Mausoleum', 42.3906, 18.9142, 'gunung', 'Cetinje Monastery|Lovćen Njegoš Mausoleum|Njeguši|Rijeka Crnojevića']
    ]),
    me_danilovgrad: bangun(MT, 'Danilovgrad (Biara Tebing Ostrog)', [
      ['me_dan_kota', 'Danilovgrad & Ostrog Monastery', 42.5536, 19.1461, 'bukit', 'Ostrog Monastery|Danilovgrad|Zeta River Valley']
    ]),
    me_niksic: bangun(MT, 'Nikšić (Kota Kedua & Danau Krupac)', [
      ['me_nik_kota', 'Nikšić, Krupac Lake & Slano', 42.7731, 18.9445, 'bukit', 'Nikšić Bedem Fortress|Krupac Lake|Klobuk Border (↔ Bosnia)']
    ]),
    me_zeta: bangun(MT, 'Zeta & Tuzi (Gerbang Danau Skadar & Pos Hani i Hotit ↔ Albania)', [
      ['me_tuz_kota', 'Golubovci, Tuzi & Božaj/Hani i Hotit Border', 42.3656, 19.3314, 'mulus', 'Tuzi|Božaj Border (↔ Albania)|Golubovci Airport|Vranjina Skadar']
    ])
  };

  var MP = 'Pesisir Adriatik Montenegro (6 Munisipalitas)';
  var ME_PESISIR = {
    me_kotor: bangun(MP, 'Kotor (Kota Tua & Teluk Kotor UNESCO)', [
      ['me_kot_kota', 'Kotor Old Town, Perast & Benteng San Giovanni', 42.4247, 18.7712, 'pesisir', 'Kotor Old Town (UNESCO)|Perast|Our Lady of the Rocks|Kotor Serpentine']
    ]),
    me_tivat: bangun(MP, 'Tivat (Porto Montenegro)', [
      ['me_tiv_kota', 'Tivat, Porto Montenegro & Luštica Bay', 42.4364, 18.6961, 'pesisir', 'Porto Montenegro|Tivat Airport|Luštica Peninsula']
    ]),
    me_hercegnovi: bangun(MP, 'Herceg Novi (Pos Debeli Brijeg ↔ Dubrovnik Kroasia)', [
      ['me_hn_kota', 'Herceg Novi, Igalo & Debeli Brijeg Border', 42.4531, 18.5375, 'pesisir', 'Herceg Novi Old Town|Kanli Kula|Debeli Brijeg (↔ Kroasia)']
    ]),
    me_budva: bangun(MP, 'Budva (Kota Tua & Pulau Sveti Stefan)', [
      ['me_bud_kota', 'Budva Old Town, Mogren & Sveti Stefan', 42.2864, 18.8400, 'pesisir', 'Budva Stari Grad|Sveti Stefan|Jaz Beach|Petrovac']
    ]),
    me_bar: bangun(MP, 'Bar (Pelabuhan Laut Adriatik & Stari Bar)', [
      ['me_bar_kota', 'Bar Port, Stari Bar & Pohon Zaitun 2.000 Tahun', 42.0931, 19.1003, 'pesisir', 'Bar Port|Stari Bar Fortress|Old Olive Tree|Virpazar']
    ]),
    me_ulcinj: bangun(MP, 'Ulcinj (Velika Plaža & Sungai Bojana ↔ Albania)', [
      ['me_ulc_kota', 'Ulcinj Old Town, Velika Plaža & Ada Bojana', 41.9294, 19.2244, 'pesisir', 'Ulcinj Old Town|Velika Plaža|Ada Bojana|Sukobin (↔ Shkodër Albania)']
    ])
  };

  var MU = 'Pegunungan Utara Montenegro: Durmitor & Tara (14 Munisipalitas)';
  var ME_UTARA = {
    me_zabljak: bangun(MU, 'Žabljak (Taman Nasional Durmitor & Black Lake UNESCO)', [
      ['me_zab_kota', 'Žabljak, Crno Jezero & Jembatan Ngarai Tara', 43.1544, 19.1233, 'gunung', 'Black Lake Durmitor|Tara Canyon Bridge|Bobotov Kuk']
    ]),
    me_pljevlja: bangun(MU, 'Pljevlja (Masjid Husein-paša)', [
      ['me_plj_kota', 'Pljevlja & Ngarai Sungai Ćehotina', 43.3567, 19.3584, 'gunung', 'Husein-paša Mosque|Holy Trinity Monastery|Pljevlja']
    ]),
    me_bijelopolje: bangun(MU, 'Bijelo Polje (Pos Dobrakovo ↔ Serbia)', [
      ['me_bp_kota', 'Bijelo Polje & Dobrakovo Border', 43.0383, 19.7475, 'bukit', 'Bijelo Polje|Dobrakovo Border (↔ Serbia)|Bjelasica']
    ]),
    me_kolasin: bangun(MU, 'Kolašin (Biogradska Gora & Tol Bar–Boljare)', [
      ['me_kol_kota', 'Kolašin Ski, Biogradska Gora & Morača', 42.8223, 19.5165, 'gunung', 'Biogradska Gora Forest|Kolašin 1450|Morača Canyon']
    ]),
    me_mojkovac: bangun(MU, 'Mojkovac (Gerbang Ngarai Tara)', [
      ['me_moj_kota', 'Mojkovac & Lembah Sungai Tara', 42.9604, 19.5833, 'gunung', 'Mojkovac|Tara River|Prošćenje']
    ]),
    me_berane: bangun(MU, 'Berane (Lembah Lim)', [
      ['me_ber_kota', 'Berane & Biara Đurđevi Stupovi', 42.8425, 19.8733, 'gunung', 'Berane|Đurđevi Stupovi|Jelovica']
    ]),
    me_rozaje: bangun(MU, 'Rožaje (Pegunungan Hajla ↔ Serbia/Kosovo)', [
      ['me_roz_kota', 'Rožaje & Celah Kula', 42.8328, 20.1664, 'gunung', 'Rožaje|Kula Pass|Ibar Valley']
    ]),
    me_plav: bangun(MU, 'Plav & Gusinje (Danau Plav & Taman Nasional Prokletije)', [
      ['me_pla_kota', 'Plav Lake, Gusinje & Grebaje Valley', 42.5969, 19.9456, 'gunung', 'Plav Lake|Ali Pasha Springs Gusinje|Prokletije Alps']
    ]),
    me_andrijevica: bangun(MU, 'Andrijevica & Petnjica (Komovi)', [
      ['me_and_kota', 'Andrijevica, Petnjica & Komovi', 42.7339, 19.7919, 'gunung', 'Andrijevica|Komovi Mountains|Petnjica']
    ]),
    me_pluzine: bangun(MU, 'Plužine (Danau Piva & Pos Šćepan Polje ↔ Bosnia)', [
      ['me_plz_kota', 'Plužine, Piva Lake & Šćepan Polje Border', 43.1528, 18.8394, 'gunung', 'Piva Lake Canyon|Piva Monastery|Šćepan Polje (↔ Bosnia)']
    ]),
    me_savnik: bangun(MU, 'Šavnik (Ngarai Nevidio)', [
      ['me_sav_kota', 'Šavnik & Nevidio Canyon', 42.9564, 19.0967, 'gunung', 'Nevidio Canyon|Šavnik|Komarnica']
    ])
  };

  var PENDUDUK_ME = {
    me_podgorica: 186000, me_niksic: 67000, me_bar: 46000, me_bijelopolje: 41000, me_hercegnovi: 31000,
    me_budva: 26000, me_berane: 25000, me_pljevlja: 24000, me_rozaje: 23000, me_kotor: 22000,
    me_ulcinj: 21000, me_danilovgrad: 18000, me_tivat: 16000, me_zeta: 29000, me_cetinje: 14500,
    me_plav: 14000, me_kolasin: 7200, me_mojkovac: 6800, me_andrijevica: 9200, me_zabljak: 3100,
    me_pluzine: 2400, me_savnik: 1600
  };
  var IBADAH_ME = {
    me_tgd_kota: ['Osmanagić Mosque Podgorica'],
    me_bar_kota: ['Islamic Cultural Center Bar']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_ME, { luarNegeri: true, negara: 'me', penduduk: PENDUDUK_ME }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('me_tengah', 'Montenegro Tengah & Ibu Kota (5 Munisipalitas)', ME_TENGAH);
  daftar('me_pesisir', 'Montenegro Pesisir Adriatik (6 Munisipalitas)', ME_PESISIR);
  daftar('me_utara', 'Montenegro Pegunungan Utara (11 Area / 14 Munisipalitas)', ME_UTARA);
})(typeof window !== 'undefined' ? window : this);
