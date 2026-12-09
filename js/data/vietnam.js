/* vietnam.js — Peta Wilayah Vietnam rinci per Wilayah -> Provinsi/Kota -> Distrik (Quan/Huyen) -> Kelurahan/Desa (Phuong/Xa).
   Menghubungkan jalur darat AH1/AH16 dari Kamboja (Moc Bai–Bavet & Ha Tien–Prek Chak) dan Laos (Lao Bao, Cau Treo, Tay Trang) hingga Hanoi, Ha Long & Sa Pa. */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var VN = 'Vietnam Utara & Ibu Kota Hanoi';
  var VN_UTARA = {
    vn_hanoi: bangun(VN, 'Hanoi (Ibu Kota Vietnam · Old Quarter–Noi Bai)', [
      ['vn_han_kota', 'Hoan Kiem, Ba Dinh & Tay Ho', 21.0285, 105.8542, 'kota', 'Hoan Kiem (Old Quarter)|Ba Dinh (Ho Chi Minh Mausoleum)|Tay Ho (West Lake)|Dong Da|Cau Giay|Long Bien|Noi Bai (Soc Son)']
    ]),
    vn_haiphong: bangun(VN, 'Hai Phong & Quang Ninh (Ha Long Bay)', [
      ['vn_hph_kota', 'Hai Phong, Cat Ba & Ha Long Bay', 20.8449, 106.6881, 'pesisir', 'Hong Bang Hai Phong|Do Son|Cat Ba Island|Bai Chay (Ha Long)|Hon Gai|Cam Pha|Mong Cai']
    ]),
    vn_laocai: bangun(VN, 'Lao Cai & Sa Pa (Pegunungan Fansipan)', [
      ['vn_lca_sapa', 'Sa Pa, Lao Cai & Yen Bai', 22.3364, 103.8438, 'gunung', 'Sa Pa Town|Fansipan Cable Car|Cat Cat Village|Lao Cai Border|Bac Ha|Yen Bai']
    ]),
    vn_dienbien: bangun(VN, 'Dien Bien Phu & Son La (Pos Tay Trang Laos)', [
      ['vn_dbp_kota', 'Dien Bien Phu, Tay Trang & Son La', 21.3860, 103.0230, 'gunung', 'Muong Thanh (Dien Bien Phu)|Tay Trang Border (↔ Laos)|Moc Chau|Son La|Mai Chau']
    ]),
    vn_ninhbinh: bangun(VN, 'Ninh Binh & Thanh Hoa (Trang An–Pos Na Meo)', [
      ['vn_nbh_kota', 'Ninh Binh, Tam Coc & Thanh Hoa', 20.2506, 105.9745, 'mulus', 'Hoa Lu Ninh Binh|Trang An|Tam Coc|Sam Son|Thanh Hoa|Na Meo Border (↔ Hua Phan Laos)']
    ])
  };

  var VC = 'Vietnam Tengah (Hue–Da Nang–Nha Trang–Da Lat)';
  var VN_TENGAH = {
    vn_nghean: bangun(VC, 'Nghe An (Vinh) & Ha Tinh (Pos Cau Treo & Nam Can)', [
      ['vn_nga_vinh', 'Vinh, Cua Lo, Nam Can & Cau Treo', 18.6796, 105.6813, 'mulus', 'Vinh City|Cua Lo Beach|Nam Can Border (↔ Xiengkhouang Laos)|Ha Tinh|Cau Treo Border (↔ Bolikhamxay Laos)']
    ]),
    vn_quangbinh: bangun(VC, 'Quang Binh (Phong Nha) & Quang Tri (Pos Lao Bao AH16)', [
      ['vn_qbh_kota', 'Dong Hoi, Phong Nha & Lao Bao', 17.4689, 106.6223, 'perbukitan', 'Dong Hoi|Phong Nha-Ke Bang|Dong Ha (Quang Tri)|Khe Sanh|Lao Bao Border (↔ Savannakhet Laos AH16)']
    ]),
    vn_hue: bangun(VC, 'Thua Thien Hue (Kota Kekaisaran Hue & Hai Van)', [
      ['vn_hue_kota', 'Hue Imperial City, Phu Bai & Lang Co', 16.4637, 107.5909, 'kota', 'Hue Citadel|Thien Mu|Phu Bai|Lang Co Bay|Hai Van Pass Tunnel']
    ]),
    vn_danang: bangun(VC, 'Da Nang & Hoi An (Quang Nam)', [
      ['vn_dad_kota', 'Da Nang (My Khe–Ba Na) & Hoi An', 16.0544, 108.2022, 'pesisir', 'Hai Chau (Dragon Bridge)|My Khe Beach|Son Tra|Ba Na Hills|Hoi An Ancient Town|Tam Ky']
    ]),
    vn_nhatrang: bangun(VC, 'Khanh Hoa (Nha Trang) & Binh Dinh (Quy Nhon)', [
      ['vn_cxr_kota', 'Nha Trang, Cam Ranh & Quy Nhon', 12.2388, 109.1967, 'pesisir', 'Tran Phu Nha Trang|Vinpearl Hon Tre|Cam Ranh Bay|Quy Nhon|Tuy Hoa']
    ]),
    vn_dalat: bangun(VC, 'Lam Dong (Da Lat) & Dak Lak (Central Highlands)', [
      ['vn_dli_kota', 'Da Lat, Bao Loc & Buon Ma Thuot', 11.9404, 108.4583, 'gunung', 'Xuan Huong Da Lat|Langbiang|Bao Loc|Buon Ma Thuot|Pleiku|Le Thanh Border (↔ Kamboja)']
    ])
  };

  var VS = 'Vietnam Selatan & Delta Mekong (Saigon–Can Tho–Phu Quoc)';
  var VN_SELATAN = {
    vn_hcmc: bangun(VS, 'Ho Chi Minh City / Saigon, Cu Chi & Moc Bai (↔ Bavet)', [
      ['vn_sgn_pusat', 'District 1 Saigon, Binh Thanh & Thu Duc', 10.7769, 106.7009, 'kota', 'Ben Thanh (District 1)|Nguyen Hue|District 3|Cho Lon (District 5)|Phu My Hung (District 7)|Thu Duc|Tan Son Nhat'],
      ['vn_sgn_tayninh', 'Cu Chi, Binh Duong & Pos Moc Bai (AH1 Kamboja)', 11.0846, 106.1782, 'mulus', 'Cu Chi Tunnels|Thu Dau Mot (Binh Duong)|Bien Hoa|Tay Ninh|Moc Bai Border (↔ Bavet Kamboja AH1)']
    ]),
    vn_vungtau: bangun(VS, 'Ba Ria–Vung Tau & Phan Thiet (Mui Ne)', [
      ['vn_vt_kota', 'Vung Tau, Long Hai & Mui Ne', 10.3460, 107.0843, 'pesisir', 'Front Beach Vung Tau|Back Beach|Ba Ria|Long Hai|Ho Tram|Phan Thiet|Mui Ne Sand Dunes']
    ]),
    vn_cantho: bangun(VS, 'Can Tho, My Tho & Chau Doc (Delta Mekong)', [
      ['vn_cto_kota', 'Ninh Kieu Can Tho, Cai Rang & My Tho', 10.0452, 105.7469, 'mulus', 'Ninh Kieu Wharf|Cai Rang Floating Market|My Tho|Vinh Long|Sa Dec|Chau Doc (↔ Kamboja)']
    ]),
    vn_kiengiang: bangun(VS, 'Kien Giang (Ha Tien–Rach Gia–Pulau Phu Quoc)', [
      ['vn_pqc_kota', 'Ha Tien (↔ Kampot), Rach Gia & Phu Quoc', 10.2899, 103.9840, 'pesisir', 'Ha Tien Border (↔ Prek Chak Kamboja)|Rach Gia Port|Duong Dong Phu Quoc|An Thoi|Bai Sao', 1]
    ])
  };

  var PENDUDUK_VN = {
    vn_hcmc: 12500000, vn_hanoi: 8600000, vn_haiphong: 3450000, vn_nghean: 4750000,
    vn_cantho: 4200000, vn_danang: 2750000, vn_nhatrang: 2800000, vn_dalat: 3400000,
    vn_ninhbinh: 4700000, vn_vungtau: 2450000, vn_kiengiang: 1760000, vn_quangbinh: 1580000,
    vn_hue: 1180000, vn_dienbien: 1950000, vn_laocai: 1620000
  };
  var IBADAH_VN = {
    vn_sgn_pusat: ['Notre-Dame Cathedral Saigon', 'Saigon Central Mosque (Dong Du)', 'Masjid Al-Rahim Saigon', 'Jade Emperor Pagoda'],
    vn_han_kota: ['St. Joseph Cathedral Hanoi', 'Tran Quoc Pagoda', 'Al-Noor Mosque Hanoi'],
    vn_hue_kota: ['Thien Mu Pagoda Hue'],
    vn_dad_kota: ['Linh Ung Pagoda Son Tra']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_VN, { luarNegeri: true, negara: 'vn', penduduk: PENDUDUK_VN }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('vn_utara', 'Vietnam Utara & Hanoi', VN_UTARA);
  daftar('vn_tengah', 'Vietnam Tengah (Hue–Da Nang–Nha Trang)', VN_TENGAH);
  daftar('vn_selatan', 'Vietnam Selatan & Delta Mekong', VN_SELATAN);
})(typeof window !== 'undefined' ? window : this);
