/* siprus.js — Peta Wilayah Republik Siprus LENGKAP 6/6 Distrik (Nicosia, Limassol, Larnaca, Paphos, Famagusta, Kyrenia).
   Terhubung lewat Feri Laut Mediterania Taşucu/Mersin (Turki) ↔ Kyrenia & Limassol ↔ Piraeus (Yunani). Zona waktu EET (UTC+2). */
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

  var CY_P = 'Republik Siprus (6/6 Distrik)';
  var CY_DATA = {
    cy_nicosia: bangun(CY_P, 'Nicosia / Lefkosia (Ibu Kota & Troodos Utara)', [
      ['cy_nic_kota', 'Nicosia Old Town, Ledra Street & Morphou', 35.1856, 33.3823, 'kota', 'Nicosia Venetian Walls|Ledra Street|Selimiye Mosque|Kakopetria', 1]
    ]),
    cy_kyrenia: bangun(CY_P, 'Kyrenia / Girne (Pelabuhan Feri ↔ Taşucu Turki)', [
      ['cy_kyr_kota', 'Kyrenia Harbour, Bellapais & St. Hilarion', 35.3411, 33.3189, 'pesisir', 'Kyrenia Harbour (Feri ↔ Taşucu)|Kyrenia Castle|Bellapais Abbey|Lapta', 1]
    ]),
    cy_limassol: bangun(CY_P, 'Limassol / Lemesos (Pelabuhan Utama & Pegunungan Troodos)', [
      ['cy_lim_kota', 'Limassol Marina, Kourion & Gunung Olympos', 34.6851, 33.0442, 'pesisir', 'Limassol Marina|Limassol Port|Kourion Ancient|Omodos Troodos', 1]
    ]),
    cy_larnaca: bangun(CY_P, 'Larnaca (Bandara Internasional & Hala Sultan Tekke)', [
      ['cy_lar_kota', 'Larnaca Finikoudes, Salt Lake & Lefkara', 34.9003, 33.6232, 'pesisir', 'Finikoudes Beach|Hala Sultan Tekke|Larnaca Salt Lake|Lefkara Village', 1]
    ]),
    cy_paphos: bangun(CY_P, 'Paphos (Kota Pusaka UNESCO & Petra tou Romiou)', [
      ['cy_paf_kota', 'Kato Paphos, Coral Bay & Polis Akamas', 34.7754, 32.4245, 'pesisir', 'Paphos Archaeological Park|Tomb of the Kings|Coral Bay|Akamas Peninsula', 1]
    ]),
    cy_famagusta: bangun(CY_P, 'Famagusta / Ammochostos (Ayia Napa, Protaras & Salamis)', [
      ['cy_fam_kota', 'Famagusta Walled City, Ayia Napa & Cape Greco', 35.1264, 33.9411, 'pesisir', 'Famagusta Othello Castle|Salamis Ruins|Ayia Napa|Cape Greco', 1]
    ])
  };

  var PENDUDUK_CY = {
    cy_nicosia: 355000, cy_limassol: 265000, cy_larnaca: 158000,
    cy_paphos: 102000, cy_famagusta: 98000, cy_kyrenia: 85000
  };
  var IBADAH_CY = {
    cy_nic_kota: ['Selimiye Mosque Nicosia', 'St. John Cathedral Nicosia'],
    cy_lar_kota: ['Hala Sultan Tekke Larnaca', 'Church of Saint Lazarus']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_CY, { luarNegeri: true, negara: 'cy', penduduk: PENDUDUK_CY }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('cy_siprus', 'Siprus (6/6 Distrik Mediterania Timur)', CY_DATA);
})(typeof window !== 'undefined' ? window : this);
