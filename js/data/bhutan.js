/* bhutan.js — Peta Wilayah Kerajaan Bhutan LENGKAP 20 Dzongkhag (Distrik Tingkat Satu) dari Thimphu & Paro hingga Phuentsholing (↔ West Bengal India) dan Trashigang. Zona waktu BTT (UTC+6). */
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

  var BT_BARAT = 'Bhutan Barat (Thimphu–Paro–Punakha–Haa)';
  var DATA_BARAT = {
    bt_thimphu: bangun(BT_BARAT, 'Dzongkhag Thimphu (Ibu Kota Kerajaan)', [
      ['bt_thm_kota', 'Clock Tower, Tashichho Dzong & Buddha Dordenma', 27.4728, 89.6393, 'gunung', 'Clock Tower Square|Tashichho Dzong|Buddha Dordenma|Dochula Pass']
    ]),
    bt_paro: bangun(BT_BARAT, 'Dzongkhag Paro (Taktsang / Tiger\'s Nest)', [
      ['bt_pbh_kota', 'Paro Valley, Taktsang & Bandara Internasional', 27.4287, 89.4164, 'gunung', 'Paro Taktsang (Tiger\'s Nest)|Rinpung Dzong|Paro Airport|Chele La Pass']
    ]),
    bt_haa: bangun(BT_BARAT, 'Dzongkhag Haa', [
      ['bt_haa_kota', 'Lembah Haa & Lhakhang Karpo', 27.3875, 89.2807, 'gunung', 'Haa Valley|Lhakhang Karpo|Haa Dzong']
    ]),
    bt_punakha: bangun(BT_BARAT, 'Dzongkhag Punakha (Ibu Kota Musim Dingin)', [
      ['bt_pun_kota', 'Punakha Dzong & Chimi Lhakhang', 27.5914, 89.8774, 'gunung', 'Punakha Dzong|Suspension Bridge|Chimi Lhakhang']
    ]),
    bt_gasa: bangun(BT_BARAT, 'Dzongkhag Gasa (Pegunungan Himalaya Utara)', [
      ['bt_gas_kota', 'Gasa Dzong & Laya', 27.9037, 89.7269, 'gunung', 'Gasa Dzong|Gasa Hot Springs|Laya']
    ])
  };

  var BT_SELATAN = 'Bhutan Selatan & Gerbang India (Phuentsholing–Gelephu–Samtse)';
  var DATA_SELATAN = {
    bt_chukha: bangun(BT_SELATAN, 'Dzongkhag Chukha (Phuentsholing ↔ Jaigaon India)', [
      ['bt_chk_kota', 'Pos Phuentsholing & Gedu', 26.8516, 89.3884, 'bukit', 'Phuentsholing Gate (↔ Jaigaon West Bengal India)|Zangto Pelri|Gedu']
    ]),
    bt_samtse: bangun(BT_SELATAN, 'Dzongkhag Samtse', [
      ['bt_smt_kota', 'Samtse & Sibsoo', 26.8990, 89.0995, 'bukit', 'Samtse|Sibsoo|Tendruk']
    ]),
    bt_dagana: bangun(BT_SELATAN, 'Dzongkhag Dagana', [
      ['bt_dag_kota', 'Daga Dzong & Lhamoizingkha', 27.0753, 89.8769, 'gunung', 'Dagana Dzong|Drujegang|Lhamoizingkha']
    ]),
    bt_tsirang: bangun(BT_SELATAN, 'Dzongkhag Tsirang (Damphu)', [
      ['bt_tsr_kota', 'Damphu & Tsirang Dzong', 27.0219, 90.1229, 'gunung', 'Damphu|Tsirang Dzong|Mendrelgang']
    ]),
    bt_sarpang: bangun(BT_SELATAN, 'Dzongkhag Sarpang (Gelephu ↔ Assam India)', [
      ['bt_srp_kota', 'Gelephu Mindfulness City & Sarpang', 26.8706, 90.4856, 'mulus', 'Gelephu Border (↔ Assam India)|Sarpang|Royal Manas Park']
    ])
  };

  var BT_TENGAH = 'Bhutan Tengah (Wangdue–Trongsa–Bumthang)';
  var DATA_TENGAH = {
    bt_wangdue: bangun(BT_TENGAH, 'Dzongkhag Wangdue Phodrang (Phobjikha)', [
      ['bt_wng_kota', 'Wangdue & Lembah Phobjikha', 27.4862, 89.8992, 'gunung', 'Wangdue Phodrang Dzong|Phobjikha Valley|Gangtey']
    ]),
    bt_trongsa: bangun(BT_TENGAH, 'Dzongkhag Trongsa', [
      ['bt_trn_kota', 'Trongsa Dzong & Pele La Pass', 27.5026, 90.5072, 'gunung', 'Trongsa Dzong|Ta Dzong Museum|Pele La']
    ]),
    bt_bumthang: bangun(BT_TENGAH, 'Dzongkhag Bumthang (Jakar · Jantung Spiritual)', [
      ['bt_bum_kota', 'Jakar Dzong, Jambay Lhakhang & Ura', 27.5492, 90.7525, 'gunung', 'Jakar Dzong|Kurjey Lhakhang|Mebar Tsho|Ura Valley']
    ]),
    bt_zhemgang: bangun(BT_TENGAH, 'Dzongkhag Zhemgang', [
      ['bt_zhm_kota', 'Zhemgang & Panbang', 27.2169, 90.6579, 'gunung', 'Zhemgang Dzong|Panbang Manas|Tingtibi']
    ])
  };

  var BT_TIMUR = 'Bhutan Timur (Mongar–Trashigang–Samdrup Jongkhar)';
  var DATA_TIMUR = {
    bt_lhuentse: bangun(BT_TIMUR, 'Dzongkhag Lhuentse', [
      ['bt_lhn_kota', 'Lhuentse Dzong & Takila', 27.6679, 91.1839, 'gunung', 'Lhuentse Dzong|Takila Guru Statue|Khoma']
    ]),
    bt_mongar: bangun(BT_TIMUR, 'Dzongkhag Mongar', [
      ['bt_mng_kota', 'Mongar Dzong & Thrumshingla', 27.2747, 91.2396, 'gunung', 'Mongar Dzong|Thrumshingla Pass|Lingmethang']
    ]),
    bt_trashigang: bangun(BT_TIMUR, 'Dzongkhag Trashigang', [
      ['bt_trg_kota', 'Trashigang Dzong & Kanglung', 27.3331, 91.5542, 'gunung', 'Trashigang Dzong|Kanglung|Merak Sakteng']
    ]),
    bt_trashiyangtse: bangun(BT_TIMUR, 'Dzongkhag Trashiyangtse', [
      ['bt_tyt_kota', 'Trashiyangtse & Chorten Kora', 27.6116, 91.4980, 'gunung', 'Chorten Kora|Trashiyangtse Dzong|Bumdeling']
    ]),
    bt_pemagatshel: bangun(BT_TIMUR, 'Dzongkhag Pemagatshel', [
      ['bt_pmg_kota', 'Pemagatshel & Nganglam', 27.0380, 91.4031, 'gunung', 'Pemagatshel|Nganglam|Yurung']
    ]),
    bt_samdrup: bangun(BT_TIMUR, 'Dzongkhag Samdrup Jongkhar (↔ Assam India)', [
      ['bt_sdj_kota', 'Samdrup Jongkhar & Dewathang', 26.8007, 91.5052, 'bukit', 'Samdrup Jongkhar Gate (↔ Assam India)|Dewathang|Zangtopelri']
    ])
  };

  var PENDUDUK_BT = {
    bt_thimphu: 145000, bt_paro: 48000, bt_haa: 14000, bt_punakha: 30000, bt_gasa: 4200,
    bt_chukha: 71000, bt_samtse: 64000, bt_dagana: 26000, bt_tsirang: 23000, bt_sarpang: 48000,
    bt_wangdue: 44000, bt_trongsa: 21000, bt_bumthang: 19000, bt_zhemgang: 18500,
    bt_lhuentse: 15000, bt_mongar: 38500, bt_trashigang: 47000, bt_trashiyangtse: 18000, bt_pemagatshel: 24000, bt_samdrup: 36500
  };
  var IBADAH_BT = { bt_thm_kota: ['Memorial Chorten Thimphu', 'Tashichho Dzong'] };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_BT, { luarNegeri: true, negara: 'bt', penduduk: PENDUDUK_BT }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('bt_barat', 'Bhutan Barat (Thimphu–Paro–Punakha)', DATA_BARAT);
  daftar('bt_selatan', 'Bhutan Selatan (Phuentsholing–Gelephu–Samtse)', DATA_SELATAN);
  daftar('bt_tengah', 'Bhutan Tengah (Wangdue–Trongsa–Bumthang)', DATA_TENGAH);
  daftar('bt_timur', 'Bhutan Timur (Mongar–Trashigang–Samdrup Jongkhar)', DATA_TIMUR);
})(typeof window !== 'undefined' ? window : this);
