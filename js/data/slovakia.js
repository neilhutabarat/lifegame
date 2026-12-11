/* slovakia.js — Peta Wilayah Republik Slovakia LENGKAP 8/8 Region (Kraje).
   Menghubungkan Austria (Jarovce/Kittsee), Ceko (Brodské), Polandia (Skalité/Vyšný Komárnik), Ukraina (Vyšné Nemecké), dan Hungaria (Rajka/Milhosť). Zona waktu CET (UTC+1). */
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

  var SK_P = 'Republik Slovakia (8/8 Kraje)';
  var SK_DATA = {
    sk_bratislava: bangun(SK_P, 'Bratislava Region (Ibu Kota · Kastil Bratislava & Devín)', [
      ['sk_bts_kota', 'Bratislava Old Town, Devín & Jarovce (↔ Austria/Hungaria)', 48.1486, 17.1077, 'kota', 'Bratislava Castle|Devín Castle|UFO Bridge|Cordoba Islamic Center']
    ]),
    sk_trnava: bangun(SK_P, 'Trnava (Piešťany Spa & Pos Brodské D2 ↔ Ceko)', [
      ['sk_trn_kota', 'Trnava, Piešťany & Brodské D2 (↔ Ceko)', 48.3774, 17.5872, 'tol', 'Trnava Basilica|Piešťany Spa Island|Brodské D2 (↔ Brno Ceko)']
    ]),
    sk_trencin: bangun(SK_P, 'Trenčín (Kastil Tebing Trenčín & Bojnice)', [
      ['sk_tre_kota', 'Trenčín Castle & Bojnice Fairytale Castle', 48.8945, 18.0444, 'tol', 'Trenčín Castle|Bojnice Castle|Čičmany']
    ]),
    sk_nitra: bangun(SK_P, 'Nitra (Benteng Komárno ↔ Hungaria)', [
      ['sk_nit_kota', 'Nitra Castle & Komárno Danube', 48.3061, 18.0764, 'mulus', 'Nitra Castle|Komárno Fortress (↔ Hungaria)|Štúrovo']
    ]),
    sk_zilina: bangun(SK_P, 'Žilina (Kastil Orava, Low Tatras Jasná & Skalité ↔ Polandia)', [
      ['sk_zil_kota', 'Žilina, Orava Castle, Liptov & Skalité D3', 49.2231, 18.7394, 'gunung', 'Orava Castle|Jasná Chopok|Vlkolínec (UNESCO)|Skalité D3 (↔ Polandia)']
    ]),
    sk_banska: bangun(SK_P, 'Banská Bystrica (Banská Štiavnica UNESCO)', [
      ['sk_bb_kota', 'Banská Bystrica & Banská Štiavnica', 48.7363, 19.1462, 'gunung', 'Banská Štiavnica (UNESCO)|Banská Bystrica Square|Kremnica']
    ]),
    sk_presov: bangun(SK_P, 'Prešov (Pegunungan High Tatras & Kastil Spiš UNESCO)', [
      ['sk_pre_kota', 'Prešov, Poprad High Tatras & Bardejov', 48.9984, 21.2339, 'gunung', 'Štrbské Pleso High Tatras|Bardejov (UNESCO)|Levoča|Prešov']
    ]),
    sk_kosice: bangun(SK_P, 'Košice (Katedral St. Elisabeth & Vyšné Nemecké ↔ Ukraina)', [
      ['sk_kos_kota', 'Košice, Spiš Castle & Vyšné Nemecké (↔ Uzhhorod)', 48.7164, 21.2611, 'kota', 'St. Elisabeth Košice|Spiš Castle (UNESCO)|Vyšné Nemecké (↔ Ukraina)|Milhosť (↔ Hungaria)']
    ])
  };

  var PENDUDUK_SK = {
    sk_presov: 808000, sk_kosice: 778000, sk_bratislava: 732000, sk_zilina: 688000,
    sk_nitra: 668000, sk_banska: 614000, sk_trencin: 568000, sk_trnava: 566000
  };
  var IBADAH_SK = {
    sk_bts_kota: ['Cordoba Islamic Center Bratislava', 'St. Martin\'s Cathedral Bratislava']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_SK, { luarNegeri: true, negara: 'sk', penduduk: PENDUDUK_SK }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('sk_slovakia', 'Slovakia (8/8 Kraje)', SK_DATA);
})(typeof window !== 'undefined' ? window : this);
