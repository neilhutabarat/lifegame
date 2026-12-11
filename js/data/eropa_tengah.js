/* eropa_tengah.js — Peta Wilayah Eropa Tengah & Selatan (Eropa Tahap 2):
   Hungaria (hu), Austria (at), Ceko (cz), Slovakia (sk), Polandia (pl), Jerman (de),
   Swiss (ch), Liechtenstein (li), Italia (it), Vatikan (va), San Marino (sm), Malta (mt). */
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

  /* (hu, at, cz, sk, pl, de, ch, it dipisah ke file negara masing-masing) */

  var LI_DATA = {
    li_vaduz: bangun('Liechtenstein (Vaduz–Schaan)', 'Vaduz, Schaan & Malbun', [
      ['li_vad_kota', 'Vaduz Castle, Schaan & Balzers', 47.1410, 9.5209, 'gunung', 'Vaduz Castle|Städtle Vaduz|Schaan|Triesen|Balzers|Malbun']
    ])
  };
  var A_LI = ['li_liechtenstein', 'Liechtenstein', LI_DATA, null, {}, { luarNegeri: true, negara: 'li', penduduk: { li_vaduz: 40000 } }];

  /* === 7. VATIKAN (VA), SAN MARINO (SM), MALTA (MT) === */

  var VA_DATA = {
    va_vatikan: bangun('Kota Vatikan', 'St. Peter\'s Square & Vatican Museums', [
      ['va_vat_kota', 'Lapangan Santo Petrus & Basilika', 41.9029, 12.4534, 'kota', 'St. Peter\'s Basilica|St. Peter\'s Square|Sistine Chapel|Vatican Museums']
    ])
  };
  var A_VA = ['va_vatikan', 'Vatikan', VA_DATA, null, { va_vat_kota: ['St. Peter\'s Basilica'] }, { luarNegeri: true, negara: 'va', penduduk: { va_vatikan: 800 } }];

  var SM_DATA = {
    sm_sanmarino: bangun('Republik San Marino', 'Kota San Marino & Gunung Titano', [
      ['sm_sai_kota', 'San Marino Historic Centre & Borgo Maggiore', 43.9424, 12.4578, 'gunung', 'Guaita Fortress|Mount Titano|Piazza della Libertà|Borgo Maggiore|Serravalle']
    ])
  };
  var A_SM = ['sm_sanmarino', 'San Marino', SM_DATA, null, {}, { luarNegeri: true, negara: 'sm', penduduk: { sm_sanmarino: 34000 } }];

  var MT_DATA = {
    mt_valletta: bangun('Malta (Valletta–Mdina–Gozo)', 'Valletta, Sliema, Mdina & Gozo', [
      ['mt_mla_kota', 'Valletta Grand Harbour, Sliema, Mdina & Gozo', 35.8989, 14.5146, 'pesisir', 'Valletta Grand Harbour (Feri ↔ Sisilia)|St. Julian\'s|Sliema|Mdina|Marsaxlokk|Gozo Island', 1]
    ])
  };
  var A_MT = ['mt_malta', 'Malta', MT_DATA, null, { mt_mla_kota: ['Mariam Al-Batool Mosque Paola'] }, { luarNegeri: true, negara: 'mt', penduduk: { mt_valletta: 540000 } }];

  [A_LI, A_VA, A_SM, A_MT].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
