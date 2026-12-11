/* eropa_tenggara.js — Peta Wilayah Gerbang Asia–Eropa & Balkan (Eropa Tahap 1):
   Turki (tr), Siprus (cy), Yunani (gr), Bulgaria (bg), Rumania (ro), Serbia (rs),
   Makedonia Utara (mk), Albania (al), Montenegro (me), Bosnia & Herzegovina (ba), Kroasia (hr), Slovenia (si). */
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

  /* (tr, cy, gr dipisah ke turki.js, siprus.js, yunani.js) */

  /* === 4. BULGARIA (BG) === */
  var BG_DATA = {
    bg_sofia: bangun('Bulgaria (Sofia–Plovdiv–Varna)', 'Sofia, Plovdiv, Burgas, Varna & Ruse', [
      ['bg_sof_kota', 'Sofia, Plovdiv & Kapitan Andreevo (↔ Turki)', 42.6977, 23.3219, 'kota', 'Vitosha Blvd Sofia|Alexander Nevsky|Plovdiv Old Town|Kapitan Andreevo (↔ Kapıkule Turki)|Kalotina (↔ Serbia)|Kulata (↔ Yunani)'],
      ['bg_sof_varna', 'Varna, Burgas, Veliko Tarnovo & Ruse (Danube ↔ Rumania)', 43.2141, 27.9147, 'pesisir', 'Varna Sea Garden|Sunny Beach Burgas|Veliko Tarnovo|Ruse Danube Bridge (↔ Giurgiu Rumania)']
    ])
  };
  var A_BG = ['bg_bulgaria', 'Bulgaria', BG_DATA, null, { bg_sof_kota: ['Banya Bashi Mosque Sofia'] }, { luarNegeri: true, negara: 'bg', penduduk: { bg_sofia: 6450000 } }];

  /* === 5. RUMANIA (RO) === */
  var RO_DATA = {
    ro_bukares: bangun('Rumania (Bukares–Transylvania–Constanța)', 'Bucharest, Constanța, Brașov, Cluj-Napoca & Timișoara', [
      ['ro_buh_kota', 'Bucharest, Constanța & Giurgiu (↔ Bulgaria)', 44.4268, 26.1025, 'kota', 'Old Town Lipscani Bucharest|Palace of Parliament|Constanța Black Sea Port|Giurgiu Bridge (↔ Ruse Bulgaria)|Ploiești'],
      ['ro_buh_transylvania', 'Brașov, Sibiu, Cluj-Napoca & Timișoara (↔ Hungaria)', 45.6580, 25.6012, 'gunung', 'Brașov Old Town|Bran Castle|Sibiu|Cluj-Napoca|Timișoara|Nădlac Border (↔ Szeged Hungaria)']
    ])
  };
  var A_RO = ['ro_rumania', 'Rumania', RO_DATA, null, { ro_buh_kota: ['Carol I Mosque Constanța'] }, { luarNegeri: true, negara: 'ro', penduduk: { ro_bukares: 19050000 } }];

  /* === 6. SERBIA (RS) === */
  var RS_DATA = {
    rs_beograd: bangun('Serbia (Belgrade–Novi Sad–Niš)', 'Belgrade, Novi Sad, Niš & Subotica (↔ Hungaria)', [
      ['rs_beg_kota', 'Belgrade, Novi Sad, Niš & Horgoš', 44.7866, 20.4489, 'kota', 'Kalemegdan Belgrade|Knez Mihailova|Novi Sad Petrovaradin|Niš|Gradina (↔ Bulgaria)|Horgoš Border (↔ Szeged Hungaria)|Batrovci (↔ Kroasia)']
    ])
  };
  var A_RS = ['rs_serbia', 'Serbia', RS_DATA, null, { rs_beg_kota: ['Bajrakli Mosque Belgrade'] }, { luarNegeri: true, negara: 'rs', penduduk: { rs_beograd: 6650000 } }];

  /* === 7. MAKEDONIA UTARA (MK), ALBANIA (AL), MONTENEGRO (ME), BOSNIA (BA), KROASIA (HR), SLOVENIA (SI) === */
  var MK_DATA = {
    mk_skopje: bangun('Makedonia Utara (Skopje–Ohrid)', 'Skopje, Bitola & Danau Ohrid', [
      ['mk_skp_kota', 'Skopje, Tetovo, Bitola & Ohrid', 41.9981, 21.4254, 'gunung', 'Macedonia Square Skopje|Old Bazaar|Matka Canyon|Ohrid Lake|Bitola|Tabanovce (↔ Serbia)|Evzoni (↔ Yunani)']
    ])
  };
  var A_MK = ['mk_makedonia', 'Makedonia Utara', MK_DATA, null, { mk_skp_kota: ['Mustafa Pasha Mosque Skopje'] }, { luarNegeri: true, negara: 'mk', penduduk: { mk_skopje: 1830000 } }];

  var AL_DATA = {
    al_tirana: bangun('Albania (Tirana–Durrës–Sarandë)', 'Tirana, Durrës Port, Vlorë & Shkodër', [
      ['al_tia_kota', 'Tirana, Durrës Port (Feri ↔ Bari Italia) & Shkodër', 41.3275, 19.8187, 'pesisir', 'Skanderbeg Square Tirana|Durrës Port (Feri ↔ Bari Italia)|Berat|Vlorë|Sarandë|Shkodër|Qafë Thanë (↔ Makedonia)']
    ])
  };
  var A_AL = ['al_albania', 'Albania', AL_DATA, null, { al_tia_kota: ['Et\'hem Bey Mosque Tirana', 'Namazgah Mosque'] }, { luarNegeri: true, negara: 'al', penduduk: { al_tirana: 2780000 } }];

  var ME_DATA = {
    me_podgorica: bangun('Montenegro (Podgorica–Kotor–Budva)', 'Podgorica, Kotor Bay, Budva & Bar', [
      ['me_tgd_kota', 'Podgorica, Kotor, Budva & Bar Port', 42.4304, 19.2594, 'gunung', 'Podgorica|Kotor Old Town|Budva Riviera|Bar Port|Ulcinj|Dobrakovo (↔ Serbia)']
    ])
  };
  var A_ME = ['me_montenegro', 'Montenegro', ME_DATA, null, { me_tgd_kota: ['Osmanagić Mosque Podgorica'] }, { luarNegeri: true, negara: 'me', penduduk: { me_podgorica: 620000 } }];

  var BA_DATA = {
    ba_sarajevo: bangun('Bosnia & Herzegovina (Sarajevo–Mostar)', 'Sarajevo, Mostar, Travnik & Banja Luka', [
      ['ba_sjj_kota', 'Baščaršija Sarajevo, Mostar & Banja Luka', 43.8563, 18.4131, 'gunung', 'Baščaršija Sarajevo|Latin Bridge|Mostar Stari Most|Travnik|Jajce|Banja Luka|Neum Adriatic']
    ])
  };
  var A_BA = ['ba_bosnia', 'Bosnia & Herzegovina', BA_DATA, null, { ba_sjj_kota: ['Gazi Husrev-beg Mosque Sarajevo', 'Koski Mehmed Pasha Mosque Mostar'] }, { luarNegeri: true, negara: 'ba', penduduk: { ba_sarajevo: 3210000 } }];

  var HR_DATA = {
    hr_zagreb: bangun('Kroasia (Zagreb–Split–Dubrovnik)', 'Zagreb, Rijeka, Zadar, Split & Dubrovnik', [
      ['hr_zag_kota', 'Zagreb, Rijeka, Split & Dubrovnik Adriatic', 45.8150, 15.9819, 'pesisir', 'Ban Jelačić Zagreb|Plitvice Lakes|Rijeka Port|Zadar|Split Diocletian Palace|Dubrovnik Old Town|Bregana (↔ Slovenia)']
    ])
  };
  var A_HR = ['hr_kroasia', 'Kroasia', HR_DATA, null, { hr_zag_kota: ['Zagreb Mosque', 'Rijeka Islamic Center'] }, { luarNegeri: true, negara: 'hr', penduduk: { hr_zagreb: 3860000 } }];

  var SI_DATA = {
    si_ljubljana: bangun('Slovenia (Ljubljana–Bled–Koper)', 'Ljubljana, Lake Bled, Maribor & Koper Port', [
      ['si_lju_kota', 'Ljubljana, Bled, Maribor & Koper', 46.0569, 14.5058, 'gunung', 'Triple Bridge Ljubljana|Lake Bled|Postojna Cave|Maribor|Koper Port|Fernetti Border (↔ Trieste Italia)|Šentilj (↔ Graz Austria)']
    ])
  };
  var A_SI = ['si_slovenia', 'Slovenia', SI_DATA, null, { si_lju_kota: ['Ljubljana Muslim Cultural Center'] }, { luarNegeri: true, negara: 'si', penduduk: { si_ljubljana: 2120000 } }];

  [A_BG, A_RO, A_RS, A_MK, A_AL, A_ME, A_BA, A_HR, A_SI].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
