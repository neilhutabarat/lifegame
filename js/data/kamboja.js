/* kamboja.js — Peta Wilayah Kamboja rinci per Wilayah -> Provinsi (Khet) -> Distrik (Krong/Srok) -> Kelurahan/Desa (Sangkat/Khum).
   Menghubungkan Thailand (Poipet/Aranyaprathet & Koh Kong/Trat), Laos (Trapeang Kriel/Veun Kham), hingga Vietnam (Bavet/Moc Bai & Prek Chak/Ha Tien). */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var KU = 'Kamboja Barat Laut & Angkor (Poipet–Siem Reap)';
  var KH_UTARA = {
    kh_banteaymeanchey: bangun(KU, 'Banteay Meanchey (Poipet & Sisophon · Gerbang Thailand AH1)', [
      ['kh_bmc_poipet', 'Poipet, Sisophon & Thma Puok', 13.6584, 102.5625, 'kota', 'Poipet Border (↔ Aranyaprathet Thailand AH1)|Phsar Kandal Poipet|Serei Saophoan (Sisophon)|Mongkol Borei|Thma Puok']
    ]),
    kh_battambang: bangun(KU, 'Battambang & Pailin', [
      ['kh_bbm_kota', 'Battambang, Sangkae & Pailin', 13.0957, 103.2022, 'kota', 'Battambang Riverside|Bamboo Train (O Dambang)|Banan|Thma Koul|Moung Ruessei|Krong Pailin|Prom Border']
    ]),
    kh_siemreap: bangun(KU, 'Siem Reap (Angkor Wat & Danau Tonle Sap)', [
      ['kh_rep_kota', 'Siem Reap Kota, Angkor & Chong Khneas', 13.3633, 103.8564, 'kota', 'Krong Siem Reap|Pub Street|Angkor Wat Complex|Angkor Thom (Bayon)|Banteay Srei|Chong Khneas (Tonle Sap)|Phnom Kulen']
    ]),
    kh_preahvihear: bangun(KU, 'Preah Vihear & Oddar Meanchey', [
      ['kh_pvh_kota', 'Preah Vihear, Anlong Veng & O Smach', 13.8073, 104.9804, 'perbukitan', 'Tbeng Meanchey|Preah Vihear Temple|Choam Khsant|Anlong Veng|Samraong|O Smach Border']
    ])
  };

  var KT = 'Kamboja Tengah & Ibu Kota Phnom Penh';
  var KH_TENGAH = {
    kh_phnompenh: bangun(KT, 'Phnom Penh & Kandal (Ibu Kota Kamboja)', [
      ['kh_pnh_kota', 'Daun Penh, Chamkar Mon & Chroy Changvar', 11.5564, 104.9282, 'kota', 'Royal Palace & Riverside|Daun Penh|BKK1 Chamkar Mon|Tuol Kork|Sen Sok|Chroy Changvar|Ta Khmau (Kandal)']
    ]),
    kh_kampongcham: bangun(KT, 'Kampong Cham & Tboung Khmum', [
      ['kh_kch_kota', 'Kampong Cham, Suong & Memot', 11.9934, 105.4635, 'mulus', 'Kampong Cham Mekong Bridge|Cheung Prey|Suong|Memot|Trapeang Phlong (↔ Tay Ninh Vietnam)']
    ]),
    kh_kampongthom: bangun(KT, 'Kampong Thom, Pursat & Kampong Chhnang', [
      ['kh_ktm_kota', 'Kampong Thom, Sambor Prei Kuk & Pursat', 12.7111, 104.8887, 'mulus', 'Stung Saen|Sambor Prei Kuk|Baray|Kampong Chhnang|Pursat|Krakor']
    ]),
    kh_svayrieng: bangun(KT, 'Svay Rieng & Prey Veng (Pos Bavet ↔ Moc Bai AH1)', [
      ['kh_svr_bavet', 'Svay Rieng, Neak Loeung & Bavet Border', 11.0746, 106.1656, 'mulus', 'Bavet Border Terminal (↔ Moc Bai Vietnam AH1)|Svay Rieng Town|Chiphu|Neak Loeung Mekong Bridge|Prey Veng']
    ])
  };

  var KS = 'Kamboja Pesisir & Timur Laut (Sihanoukville–Kampot–Mekong)';
  var KH_SELATAN_TIMUR = {
    kh_sihanoukville: bangun(KS, 'Preah Sihanouk (Sihanoukville & Koh Rong)', [
      ['kh_kos_kota', 'Sihanoukville, Otres & Ream (Tol Phnom Penh–SHV)', 10.6275, 103.5221, 'pesisir', 'Serendipity Beach|Otres Beach|Sihanoukville Autonomous Port|Ream|Kampong Seila|Koh Rong Pier', 1]
    ]),
    kh_kohkong: bangun(KS, 'Koh Kong (Pos Cham Yeam ↔ Hat Lek Thailand)', [
      ['kh_kkz_kota', 'Khemarak Phoumin, Botum Sakor & Cham Yeam', 11.6153, 102.9838, 'pesisir', 'Khemarak Phoumin|Cham Yeam Border (↔ Trat/Rayong Thailand)|Tatai Waterfalls|Botum Sakor|Sre Ambel']
    ]),
    kh_kampot: bangun(KS, 'Kampot, Kep & Takeo (Pos Prek Chak ↔ Ha Tien)', [
      ['kh_kmp_kota', 'Kampot, Bokor, Kep & Prek Chak', 10.6104, 104.1815, 'pesisir', 'Kampot Old Market|Bokor Hill Station|Kep Crab Market|Prek Chak Border (↔ Ha Tien Vietnam)|Doun Kaev (Takeo)']
    ]),
    kh_stungtreng: bangun(KS, 'Stung Treng, Kratie & Ratanakiri', [
      ['kh_stg_kota', 'Stung Treng, Kratie, Banlung & Trapeang Kriel', 13.5259, 105.9683, 'mulus', 'Stung Treng Mekong|Trapeang Kriel (↔ Veun Kham Laos)|Kratie (Irrawaddy Dolphins)|Banlung (Ratanakiri)|O Yadav (↔ Vietnam)']
    ])
  };

  var PENDUDUK_KH = {
    kh_phnompenh: 3450000, kh_battambang: 1180000, kh_siemreap: 1080000, kh_kampongcham: 1920000,
    kh_banteaymeanchey: 890000, kh_svayrieng: 1620000, kh_kampot: 1680000, kh_kampongthom: 1750000,
    kh_sihanoukville: 340000, kh_stungtreng: 790000, kh_preahvihear: 520000, kh_kohkong: 145000
  };
  var IBADAH_KH = {
    kh_pnh_kota: ['Wat Phnom', 'Silver Pagoda Royal Palace', 'Al-Serkal Mosque Phnom Penh'],
    kh_rep_kota: ['Angkor Wat', 'Wat Bo Siem Reap', 'Masjid Neakmah Siem Reap'],
    kh_kmp_kota: ['Masjid Nurul Iman Kampot']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_KH, { luarNegeri: true, negara: 'kh', penduduk: PENDUDUK_KH }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('kh_utara', 'Kamboja Barat Laut & Angkor', KH_UTARA);
  daftar('kh_tengah', 'Kamboja Tengah & Phnom Penh', KH_TENGAH);
  daftar('kh_selatan_timur', 'Kamboja Pesisir & Timur Laut', KH_SELATAN_TIMUR);
})(typeof window !== 'undefined' ? window : this);
