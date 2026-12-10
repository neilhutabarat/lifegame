/* mongolia.js — Peta Wilayah Mongolia LENGKAP 22 Wilayah Tingkat Satu (Ulaanbaatar + 21 Aimag).
   Menghubungkan Tiongkok (Zamyn-Üüd ↔ Erlianhot) dan Rusia (Altanbulag ↔ Kyakhta/Ulan-Ude). Zona waktu ULAT (UTC+8). */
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

  /* === 1. MONGOLIA TENGAH & UTARA (7 Wilayah) === */
  var MN_TENGAH = 'Mongolia Tengah & Utara (Ulaanbaatar–Darkhan–Selenge)';
  var DATA_TENGAH = {
    mn_ulaanbaatar: bangun(MN_TENGAH, 'Kota Ulaanbaatar (Ibu Kota Mongolia)', [
      ['mn_ubn_kota', 'Sukhbaatar Square, Terelj & Bogd Khan', 47.9184, 106.9176, 'kota', 'Sukhbaatar Square|Gandan Monastery|Zaisan Memorial|Gorkhi-Terelj National Park']
    ]),
    mn_tov: bangun(MN_TENGAH, 'Aimag Töv (Zuunmod–Patung Genghis Khan)', [
      ['mn_tov_kota', 'Zuunmod & Tsonjin Boldog (Genghis Khan Statue)', 47.7069, 106.9528, 'tanah', 'Tsonjin Boldog (Genghis Khan Equestrian Statue)|Zuunmod|Khustai National Park']
    ]),
    mn_selenge: bangun(MN_TENGAH, 'Aimag Selenge (Sukhbaatar–Altanbulag ↔ Rusia)', [
      ['mn_sel_kota', 'Sukhbaatar & Pos Altanbulag (↔ Kyakhta Rusia)', 50.2364, 106.2064, 'mulus', 'Sukhbaatar|Altanbulag Border (↔ Kyakhta Siberia Rusia)|Amarbayasgalant']
    ]),
    mn_darkhan: bangun(MN_TENGAH, 'Aimag Darkhan-Uul (Darkhan)', [
      ['mn_drk_kota', 'Darkhan City & Khongor', 49.4867, 105.9228, 'kota', 'Darkhan City|Kharagiin Khiid|Morin Khuur Complex']
    ]),
    mn_orkhon: bangun(MN_TENGAH, 'Aimag Orkhon (Erdenet)', [
      ['mn_ork_kota', 'Erdenet (Kota Tambang Tembaga)', 49.0278, 104.0444, 'kota', 'Erdenet|Erdenet Copper Mine|Amarbayasgalant']
    ]),
    mn_bulgan: bangun(MN_TENGAH, 'Aimag Bulgan', [
      ['mn_bul_kota', 'Bulgan & Uran Togoo', 48.8125, 103.5347, 'tanah', 'Bulgan|Uran Togoo Crater|Khutag-Ondor']
    ]),
    mn_arkhangai: bangun(MN_TENGAH, 'Aimag Arkhangai (Tsetserleg)', [
      ['mn_ark_kota', 'Tsetserleg & Khorgo Terkhiin Tsagaan Nuur', 47.4750, 101.4542, 'gunung', 'Tsetserleg|Khorgo Volcano|Terkhiin Tsagaan Lake|Tsenkher Hot Springs']
    ])
  };

  /* === 2. MONGOLIA SELATAN / GURUN GOBI (5 Wilayah) === */
  var MN_GOBI = 'Gurun Gobi & Mongolia Selatan (Zamyn-Üüd ↔ Tiongkok)';
  var DATA_GOBI = {
    mn_govisumber: bangun(MN_GOBI, 'Aimag Govisümber (Choir)', [
      ['mn_gvs_kota', 'Choir (Trans-Mongolian Highway)', 46.3606, 108.3611, 'tanah', 'Choir|Ikh Nartiin Chuluu']
    ]),
    mn_dundgovi: bangun(MN_GOBI, 'Aimag Dundgovi (Mandalgovi)', [
      ['mn_dng_kota', 'Mandalgovi & Tsagaan Suvarga', 45.7625, 106.2708, 'tanah', 'Mandalgovi|Tsagaan Suvarga White Stupa|Baga Gazriin Chuluu']
    ]),
    mn_dornogovi: bangun(MN_GOBI, 'Aimag Dornogovi (Sainshand–Zamyn-Üüd ↔ Erlianhot)', [
      ['mn_drg_kota', 'Sainshand, Khamar Monastery & Pos Zamyn-Üüd', 44.8833, 110.1167, 'tanah', 'Sainshand|Khamar Monastery|Zamyn-Üüd Border (↔ Erlianhot Nei Mongol Tiongkok)']
    ]),
    mn_omnogovi: bangun(MN_GOBI, 'Aimag Ömnögovi (Dalanzadgad–Khongor Sand Dunes)', [
      ['mn_omn_kota', 'Dalanzadgad, Yolyn Am & Flaming Cliffs', 43.5708, 104.4250, 'tanah', 'Dalanzadgad|Khongoryn Els Singing Dunes|Bayanzag Flaming Cliffs|Yolyn Am']
    ]),
    mn_ovorkhangai: bangun(MN_GOBI, 'Aimag Övörkhangai (Arvaikheer–Kharkhorin)', [
      ['mn_ovr_kota', 'Arvaikheer & Karakorum (Kharkhorin)', 46.2639, 102.7750, 'tanah', 'Erdene Zuu Monastery Kharkhorin|Orkhon Valley (UNESCO)|Arvaikheer']
    ])
  };

  /* === 3. MONGOLIA TIMUR (3 Wilayah) === */
  var MN_TIMUR = 'Mongolia Timur (Khentii–Dornod–Sukhbaatar)';
  var DATA_TIMUR = {
    mn_khentii: bangun(MN_TIMUR, 'Aimag Khentii (Chinggis City / Öndörkhaan)', [
      ['mn_kht_kota', 'Chinggis City & Binder (Burkhan Khaldun)', 47.3167, 110.6500, 'tanah', 'Chinggis City|Burkhan Khaldun (UNESCO)|Deluun Boldog']
    ]),
    mn_dornod: bangun(MN_TIMUR, 'Aimag Dornod (Choibalsan)', [
      ['mn_drn_kota', 'Choibalsan & Stepa Timur', 48.0726, 114.5326, 'tanah', 'Choibalsan|Khalkhgol|Buir Lake']
    ]),
    mn_sukhbaatar_aimag: bangun(MN_TIMUR, 'Aimag Sükhbaatar (Baruun-Urt)', [
      ['mn_skb_kota', 'Baruun-Urt & Shiliin Bogd', 46.6806, 113.2792, 'tanah', 'Baruun-Urt|Dariganga|Shiliin Bogd Volcano']
    ])
  };

  /* === 4. MONGOLIA BARAT & ALTAI (7 Wilayah) === */
  var MN_BARAT = 'Mongolia Barat & Pegunungan Altai (Khovsgol–Khovd–Olgii)';
  var DATA_BARAT = {
    mn_khovsgol: bangun(MN_BARAT, 'Aimag Khövsgöl (Mörön–Danau Khövsgöl)', [
      ['mn_khv_kota', 'Mörön, Khatgal & Danau Khövsgöl', 49.6342, 100.1625, 'gunung', 'Lake Khövsgöl|Khatgal|Mörön|Tsaatan Reindeer Taiga']
    ]),
    mn_zavkhan: bangun(MN_BARAT, 'Aimag Zavkhan (Uliastai)', [
      ['mn_zav_kota', 'Uliastai & Otgontenger', 47.7417, 96.8444, 'gunung', 'Uliastai|Otgontenger Mountain|Khar Lake']
    ]),
    mn_bayankhongor: bangun(MN_BARAT, 'Aimag Bayankhongor', [
      ['mn_bkh_kota', 'Bayankhongor & Ikh Bogd', 46.1944, 100.7181, 'tanah', 'Bayankhongor|Shargaljuut Hot Springs|Boon Tsagaan Lake']
    ]),
    mn_govialtai: bangun(MN_BARAT, 'Aimag Govi-Altai (Altai)', [
      ['mn_gva_kota', 'Altai City & Eej Khairkhan', 46.3722, 96.2583, 'gunung', 'Altai City|Sutai Mountain|Eej Khairkhan']
    ]),
    mn_khovd: bangun(MN_BARAT, 'Aimag Khovd', [
      ['mn_khd_kota', 'Khovd City & Khar-Us Lake', 48.0056, 91.6419, 'gunung', 'Khovd|Khar-Us Nuur|Tsenkher Cave']
    ]),
    mn_uvs: bangun(MN_BARAT, 'Aimag Uvs (Ulaangom–Uvs Nuur)', [
      ['mn_uvs_kota', 'Ulaangom & Cekungan Uvs Nuur (UNESCO)', 49.9811, 92.0667, 'tanah', 'Ulaangom|Uvs Nuur Basin (UNESCO)|Khyargas Lake']
    ]),
    mn_bayanulgii: bangun(MN_BARAT, 'Aimag Bayan-Ölgii (Ölgii · Pegunungan Altai)', [
      ['mn_byl_kota', 'Ölgii & Taman Nasional Altai Tavan Bogd', 48.9683, 89.9625, 'gunung', 'Ölgii Central Mosque|Altai Tavan Bogd|Tolbo Lake|Eagle Hunters']
    ])
  };

  var PENDUDUK_MN = {
    mn_ulaanbaatar: 1690000, mn_tov: 96000, mn_selenge: 110000, mn_darkhan: 108000, mn_orkhon: 109000, mn_bulgan: 62000, mn_arkhangai: 95000,
    mn_govisumber: 18000, mn_dundgovi: 47000, mn_dornogovi: 72000, mn_omnogovi: 73000, mn_ovorkhangai: 117000,
    mn_khentii: 79000, mn_dornod: 85000, mn_sukhbaatar_aimag: 64000,
    mn_khovsgol: 138000, mn_zavkhan: 73000, mn_bayankhongor: 89000, mn_govialtai: 58000, mn_khovd: 91000, mn_uvs: 84000, mn_bayanulgii: 112000
  };
  var IBADAH_MN = {
    mn_ubn_kota: ['Ulaanbaatar Islamic Center'],
    mn_byl_kota: ['Ölgii Central Mosque (Kazakh Mongolia)']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_MN, { luarNegeri: true, negara: 'mn', penduduk: PENDUDUK_MN }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('mn_tengah', 'Mongolia Tengah & Utara (Ulaanbaatar–Darkhan–Selenge)', DATA_TENGAH);
  daftar('mn_gobi', 'Gurun Gobi & Mongolia Selatan (Zamyn-Üüd ↔ Tiongkok)', DATA_GOBI);
  daftar('mn_timur', 'Mongolia Timur (Khentii–Dornod–Sukhbaatar)', DATA_TIMUR);
  daftar('mn_barat', 'Mongolia Barat & Altai (Khovsgol–Khovd–Olgii)', DATA_BARAT);
})(typeof window !== 'undefined' ? window : this);
