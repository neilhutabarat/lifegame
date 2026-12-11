/* makedonia.js — Peta Wilayah Republik Makedonia Utara LENGKAP 8/8 Region Statistik.
   Menghubungkan Serbia (Tabanovce), Bulgaria (Deve Bair), Yunani (Evzoni), dan Albania (Qafë Thanë). Zona waktu CET (UTC+1). */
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

  var MK_P = 'Makedonia Utara (8/8 Region)';
  var MK_DATA = {
    mk_skopje: bangun(MK_P, 'Skopje Region (Ibu Kota · Old Bazaar & Ngarai Matka)', [
      ['mk_skp_kota', 'Skopje Center, Old Bazaar & Matka Canyon', 41.9981, 21.4254, 'kota', 'Macedonia Square|Old Bazaar|Mustafa Pasha Mosque|Matka Canyon']
    ]),
    mk_polog: bangun(MK_P, 'Polog (Tetovo, Gostivar & Taman Nasional Mavrovo)', [
      ['mk_pol_kota', 'Tetovo Painted Mosque, Gostivar & Mavrovo', 42.0069, 20.9715, 'gunung', 'Šarena Džamija Tetovo|Popova Šapka|Mavrovo Lake|Gostivar']
    ]),
    mk_baratdaya: bangun(MK_P, 'Southwest / Ohrid (Danau Ohrid UNESCO & Qafë Thanë ↔ Albania)', [
      ['mk_sw_kota', 'Ohrid Old Town, Struga & Pos Qafë Thanë', 41.1231, 20.8016, 'gunung', 'Lake Ohrid (UNESCO)|St. John Kaneo|Struga|Qafë Thanë (↔ Albania)']
    ]),
    mk_pelagonia: bangun(MK_P, 'Pelagonia (Bitola, Prilep & Danau Prespa)', [
      ['mk_pel_kota', 'Bitola Širok Sokak, Prilep & Kruševo', 41.0297, 21.3292, 'bukit', 'Bitola Heraclea|Prilep Markovi Kuli|Kruševo|Pelister Park']
    ]),
    mk_vardar: bangun(MK_P, 'Vardar (Veles, Kavadarci & Gevgelija)', [
      ['mk_var_kota', 'Veles, Kavadarci & Demir Kapija Gorge', 41.7156, 21.7756, 'tol', 'Veles|Stobi Ancient City|Kavadarci|Negotino']
    ]),
    mk_tenggara: bangun(MK_P, 'Southeast (Strumica & Gevgelija · Evzoni ↔ Yunani)', [
      ['mk_se_kota', 'Strumica, Dojran & Gevgelija (Bogorodica ICP)', 41.4375, 22.6433, 'tol', 'Bogorodica/Evzoni (↔ Yunani)|Strumica|Dojran Lake|Smolare Falls']
    ]),
    mk_timur: bangun(MK_P, 'East Region (Štip, Kočani & Berovo)', [
      ['mk_est_kota', 'Štip, Kočani & Pegunungan Maleševo Berovo', 41.7458, 22.1958, 'bukit', 'Štip Isar Fortress|Kočani|Berovo Lake|Delčevo']
    ]),
    mk_timurlaut: bangun(MK_P, 'Northeast (Kumanovo · Tabanovce ↔ Serbia · Deve Bair ↔ Bulgaria)', [
      ['mk_ne_kota', 'Kumanovo, Kriva Palanka & Tabanovce/Deve Bair', 42.1322, 21.7144, 'tol', 'Kumanovo|Tabanovce (↔ Serbia)|Deve Bair (↔ Bulgaria)|Kokino']
    ])
  };

  var PENDUDUK_MK = {
    mk_skopje: 607000, mk_polog: 251000, mk_pelagonia: 210000, mk_tenggara: 148000,
    mk_timurlaut: 152000, mk_baratdaya: 177000, mk_timur: 150000, mk_vardar: 138000
  };
  var IBADAH_MK = {
    mk_skp_kota: ['Mustafa Pasha Mosque Skopje'],
    mk_pol_kota: ['Šarena Džamija (Painted Mosque) Tetovo']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_MK, { luarNegeri: true, negara: 'mk', penduduk: PENDUDUK_MK }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('mk_makedonia', 'Makedonia Utara (8/8 Region)', MK_DATA);
})(typeof window !== 'undefined' ? window : this);
