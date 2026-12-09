/* laos.js — Peta Wilayah Laos rinci per Koridor -> Provinsi (Khoueng) -> Distrik (Muang) -> Desa/Kelurahan (Ban).
   Menghubungkan Jembatan Persahabatan Thailand (Nong Khai–Vientiane & Chiang Khong–Huay Xai), Myanmar (Shan), Kamboja (Veun Kham), hingga gerbang Vietnam (Tay Trang, Na Meo, Cau Treo, Lao Bao). */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var LU = 'Laos Utara (Luang Prabang–Bokeo–Segitiga Emas)';
  var LA_UTARA = {
    la_bokeo: bangun(LU, 'Bokeo (Huay Xai · Jembatan Persahabatan IV)', [
      ['la_bok_huayxai', 'Huay Xai & Tonpheung (Golden Triangle)', 20.2765, 100.4136, 'perbukitan', 'Ban Houayxay Tay|Friendship Bridge IV (↔ Chiang Khong Thailand)|Tonpheung|Golden Triangle SEZ|Pak Tha|Pha Oudom']
    ]),
    la_luangnamtha: bangun(LU, 'Luang Namtha & Boten (Gerbang Myanmar)', [
      ['la_lnt_kota', 'Luang Namtha, Muang Sing & Boten', 21.0042, 101.4094, 'gunung', 'Ban Luang|Muang Sing|Xieng Kok (↔ Shan Myanmar)|Nateuy|Boten Border|Vieng Phoukha']
    ]),
    la_oudomxay: bangun(LU, 'Oudomxay (Muang Xay · Persimpangan R13 Utara)', [
      ['la_odx_kota', 'Muang Xay, Pakbeng & Beng', 20.6922, 101.9839, 'gunung', 'Ban Na Xay|Muang Xay|Pakbeng Mekong Pier|Muang Houn|Muang La|Namo']
    ]),
    la_luangprabang: bangun(LU, 'Luang Prabang (Kota Warisan UNESCO)', [
      ['la_lpb_kota', 'Luang Prabang, Kuang Si & Nong Khiaw', 19.8833, 102.1387, 'perbukitan', 'Old Town Luang Prabang|Mount Phousi|Pak Ou Caves|Kuang Si Falls|Xieng Ngeun|Nong Khiaw|Chomphet']
    ]),
    la_xiengkhouang: bangun(LU, 'Xiengkhouang (Phonsavan · Plain of Jars)', [
      ['la_xkh_kota', 'Phonsavan, Muang Khoun & Nong Het', 19.4494, 103.2044, 'gunung', 'Phonsavan|Plain of Jars Site 1|Muang Khoun|Phoukood|Nong Het (↔ Nam Can Vietnam)']
    ]),
    la_huaphanh: bangun(LU, 'Hua Phan (Xam Neua · Gua Viengxay)', [
      ['la_hp_kota', 'Xam Neua, Viengxay & Sop Bao', 20.4167, 104.0500, 'gunung', 'Xam Neua|Ban Viengxay|Sam Tai|Hua Muang|Sop Bao (↔ Na Meo Vietnam)']
    ])
  };

  var LT = 'Laos Tengah & Ibu Kota Vientiane';
  var LA_TENGAH = {
    la_vientiane: bangun(LT, 'Vientiane Capital & Vang Vieng (Jembatan Persahabatan I)', [
      ['la_vte_kota', 'Vientiane Chanthabuly, Sisattanak & Dongdok', 17.9757, 102.6331, 'kota', 'Pha That Luang|Patuxai|Chanthabuly|Talat Sao|Sikhottabong|Thanaleng (↔ Nong Khai Thailand)|Wattay'],
      ['la_vte_vangvieng', 'Vang Vieng & Kasi (Tol Vientiane–Vang Vieng)', 18.9235, 102.4478, 'perbukitan', 'Vang Vieng Nam Song|Blue Lagoon 1|Phonhong|Hinheup|Kasi']
    ]),
    la_bolikhamxay: bangun(LT, 'Bolikhamxay (Paksan & Lak Sao)', [
      ['la_blx_kota', 'Paksan, Thaphabath & Lak Sao', 18.3942, 103.6611, 'mulus', 'Paksan|Thaphabath|Pakkading|Vieng Thong|Lak Sao (↔ Cau Treo Vietnam)']
    ]),
    la_khammouane: bangun(LT, 'Khammouane (Thakhek & Kong Lor)', [
      ['la_khm_kota', 'Thakhek, Hinboun & Nakai', 17.4103, 104.8307, 'mulus', 'Thakhek Old Quarter|Friendship Bridge III (↔ Nakhon Phanom)|Mahaxay|Kong Lor Cave|Nhommalath']
    ]),
    la_savannakhet: bangun(LT, 'Savannakhet (Kaysone Phomvihane · Koridor AH16)', [
      ['la_svk_kota', 'Savannakhet, Sepon & Dansavanh', 16.5703, 104.7622, 'mulus', 'Kaysone Phomvihane|Friendship Bridge II (↔ Mukdahan)|Outhoumphone|Phine|Sepon|Dansavanh (↔ Lao Bao Vietnam AH16)']
    ])
  };

  var LS = 'Laos Selatan (Pakse–Bolaven–4.000 Islands)';
  var LA_SELATAN = {
    la_saravan: bangun(LS, 'Salavan, Sekong & Attapeu (Plato Bolaven)', [
      ['la_srv_kota', 'Salavan, Tad Lo, Sekong & Attapeu', 15.7167, 106.4167, 'perbukitan', 'Salavan|Tad Lo Waterfalls|Kongsedone|Sekong|Attapeu|Bo Y Junction']
    ]),
    la_champasak: bangun(LS, 'Champasak & Pakse (Wat Phou–Si Phan Don–Veun Kham)', [
      ['la_cps_kota', 'Pakse, Paksong & Champasak', 15.1202, 105.7989, 'kota', 'Pakse Downtown|Paksong Bolaven|Champasak Wat Phou|Vang Tao (↔ Chong Mek Thailand)'],
      ['la_cps_siphandon', 'Khong Island (Si Phan Don) & Pos Veun Kham', 13.9912, 105.8758, 'mulus', 'Muang Khong|Don Det|Don Khon (Li Phi Falls)|Khone Phapheng|Veun Kham (↔ Stung Treng Kamboja)']
    ])
  };

  var PENDUDUK_LA = {
    la_vientiane: 1450000, la_savannakhet: 1080000, la_champasak: 760000, la_luangprabang: 485000,
    la_bolikhamxay: 315000, la_khammouane: 445000, la_saravan: 685000, la_oudomxay: 350000,
    la_xiengkhouang: 275000, la_huaphanh: 318000, la_luangnamtha: 205000, la_bokeo: 210000
  };
  var IBADAH_LA = {
    la_vte_kota: ['Pha That Luang Vientiane', 'Wat Si Saket', 'Masjid Jami Vientiane (Azhar)'],
    la_lpb_kota: ['Wat Xieng Thong Luang Prabang', 'Haw Pha Bang'],
    la_cps_kota: ['Wat Phou Champasak', 'Wat Luang Pakse']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_LA, { luarNegeri: true, negara: 'la', penduduk: PENDUDUK_LA }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('la_utara', 'Laos Utara (Luang Prabang–Bokeo)', LA_UTARA);
  daftar('la_tengah', 'Laos Tengah & Vientiane', LA_TENGAH);
  daftar('la_selatan', 'Laos Selatan (Pakse–Si Phan Don)', LA_SELATAN);
})(typeof window !== 'undefined' ? window : this);
