/* vietnam.js — Peta Wilayah Vietnam RINCI per 8 Region -> 38 Provinsi/Kota Utama -> Distrik (Quan/Huyen/Thi xa) -> Phuong/Xa.
   Menghubungkan seluruh gerbang darat Kamboja & Laos hingga Hanoi, Ha Long Bay, Cao Bang, Sa Pa & ujung selatan Ca Mau. */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var VN = 'Vietnam Utara, Pegunungan & Teluk Ha Long (15 Provinsi/Kota)';
  var VN_UTARA = {
    vn_hanoi: bangun(VN, 'Ibu Kota Hanoi (Hoan Kiem–Ba Dinh–Tay Ho–Noi Bai)', [
      ['vn_han_kota', 'Hoan Kiem, Ba Dinh, Hai Ba Trung & Dong Da', 21.0285, 105.8542, 'kota', 'Hoan Kiem (Old Quarter)|Ba Dinh (Mausoleum)|Tay Ho (West Lake)|Dong Da|Hai Ba Trung|Cau Giay|Long Bien'],
      ['vn_han_luar', 'Ha Dong, Son Tay & Soc Son (Noi Bai Airport)', 21.1320, 105.7880, 'kota', 'Ha Dong|Nam Tu Liem (My Dinh)|Gia Lam|Dong Anh|Noi Bai (Soc Son)|Son Tay (Duong Lam)']
    ]),
    vn_bacninh: bangun(VN, 'Bac Ninh, Bac Giang & Hung Yen (Lembah Sungai Merah)', [
      ['vn_bn_kota', 'Bac Ninh, Tu Son, Bac Giang & Ecopark Hung Yen', 21.1861, 106.0763, 'kota', 'TP Bac Ninh|Lim Village|Tu Son|TP Bac Giang|Luc Ngan|Hung Yen|Van Giang (Ecopark)']
    ]),
    vn_haiphong: bangun(VN, 'Hai Phong & Hai Duong (Pelabuhan & Pulau Cat Ba)', [
      ['vn_hph_kota', 'Hong Bang, Do Son, Cat Ba & Hai Duong', 20.8449, 106.6881, 'pesisir', 'Hong Bang Hai Phong|Ngo Quyen|Le Chan|Do Son Beach|Cat Ba Island|Hai Duong|Chi Linh', 1]
    ]),
    vn_quangninh: bangun(VN, 'Quang Ninh (Ha Long Bay–Uong Bi–Mong Cai)', [
      ['vn_qnh_kota', 'Ha Long, Bai Chay, Cam Pha, Van Don & Mong Cai', 20.9599, 107.0425, 'pesisir', 'Bai Chay (Ha Long Bay)|Hon Gai|Tuan Chau|Uong Bi (Yen Tu)|Cam Pha|Van Don|Mong Cai Border']
    ]),
    vn_namdinh: bangun(VN, 'Nam Dinh & Thai Binh (Pesisir Delta Merah)', [
      ['vn_ndh_kota', 'TP Nam Dinh, Giao Thuy & Thai Binh', 20.4388, 106.1621, 'mulus', 'TP Nam Dinh|Phu Day|Giao Thuy (Xuan Thuy)|Hai Hau|TP Thai Binh|Tien Hai']
    ]),
    vn_ninhbinh: bangun(VN, 'Ninh Binh & Ha Nam (Trang An–Tam Coc UNESCO)', [
      ['vn_nbh_kota', 'Hoa Lu Ninh Binh, Tam Coc & Phu Ly Ha Nam', 20.2506, 105.9745, 'mulus', 'Hoa Lu Ninh Binh|Trang An|Tam Coc Bich Dong|Bai Dinh|Cuc Phuong|Phu Ly (Ha Nam)|Tam Chuc']
    ]),
    vn_thanhhoa: bangun(VN, 'Thanh Hoa (Sam Son–Pos Na Meo ↔ Hua Phan Laos)', [
      ['vn_tha_kota', 'TP Thanh Hoa, Sam Son, Lam Kinh & Quan Son (Na Meo)', 19.8067, 105.7852, 'mulus', 'TP Thanh Hoa|Sam Son Beach|Lam Kinh Citadel|Nghi Son|Pu Luong (Ba Thuoc)|Quan Son|Na Meo Border (↔ Laos)']
    ]),
    vn_hoabinh: bangun(VN, 'Hoa Binh (Danau Song Da–Mai Chau Valley)', [
      ['vn_hbh_kota', 'TP Hoa Binh, Mai Chau & Kim Boi', 20.8133, 105.3383, 'gunung', 'TP Hoa Binh|Thung Nai|Mai Chau (Ban Lac)|Kim Boi Hot Springs|Cao Phong']
    ]),
    vn_sonla: bangun(VN, 'Son La & Moc Chau (Dataran Teh Pegunungan Barat)', [
      ['vn_sla_kota', 'TP Son La, Moc Chau, Ta Xua & Bac Yen', 21.3256, 103.9188, 'gunung', 'TP Son La|Moc Chau Tea Hills|Ta Xua Cloud Ridge|Quynh Nhai|Chieng Khuong']
    ]),
    vn_dienbien: bangun(VN, 'Dien Bien & Lai Chau (Pos Tay Trang ↔ Laos)', [
      ['vn_dbp_kota', 'Dien Bien Phu, Tay Trang, Muong Lay & Lai Chau', 21.3860, 103.0230, 'gunung', 'Muong Thanh (Dien Bien Phu)|A1 Hill|Tay Trang Border (↔ Laos)|Muong Lay|Tam Duong|Lai Chau']
    ]),
    vn_laocai: bangun(VN, 'Lao Cai, Sa Pa & Yen Bai (Puncak Fansipan)', [
      ['vn_lca_sapa', 'Sa Pa, Fansipan, Bac Ha, Lao Cai & Yen Bai', 22.3364, 103.8438, 'gunung', 'Sa Pa Town|Fansipan Summit|Cat Cat Village|O Quy Ho Pass|Lao Cai City|Bac Ha|Mu Cang Chai (Yen Bai)']
    ]),
    vn_hagiang: bangun(VN, 'Ha Giang & Tuyen Quang (Ma Pi Leng Loop)', [
      ['vn_hgg_kota', 'TP Ha Giang, Dong Van, Meo Vac & Tuyen Quang', 22.8026, 104.9784, 'gunung', 'TP Ha Giang|Quan Ba Heaven Gate|Yen Minh|Dong Van Karst|Ma Pi Leng Pass|Meo Vac|Lung Cu Flag Tower|Tuyen Quang']
    ]),
    vn_caobang: bangun(VN, 'Cao Bang & Bac Kan (Air Terjun Ban Gioc–Danau Ba Be)', [
      ['vn_cbg_kota', 'TP Cao Bang, Trung Khanh (Ban Gioc) & Ba Be', 22.6657, 106.2579, 'gunung', 'TP Cao Bang|Pac Bo Cave|Ban Gioc Waterfall (Trung Khanh)|Nguom Ngao|Ba Be Lake (Bac Kan)']
    ]),
    vn_thainguyen: bangun(VN, 'Thai Nguyen & Phu Tho (Tan Cuong–Kuil Raja Hung)', [
      ['vn_tng_kota', 'TP Thai Nguyen, Nui Coc & Viet Tri Phu Tho', 21.5672, 105.8252, 'mulus', 'TP Thai Nguyen|Tan Cuong Tea|Nui Coc Lake|Viet Tri (Phu Tho)|Hung Kings Temple']
    ]),
    vn_langson: bangun(VN, 'Lang Son (Dong Dang–Huu Nghi Border)', [
      ['vn_lsn_kota', 'TP Lang Son, Dong Dang & Mau Son', 21.8537, 106.7615, 'perbukitan', 'TP Lang Son|Tam Thanh Cave|Dong Dang|Huu Nghi Quan|Mau Son Peak|Chi Lang Pass']
    ])
  };

  var VC = 'Vietnam Tengah & Dataran Tinggi (13 Provinsi/Kota)';
  var VN_TENGAH = {
    vn_nghean: bangun(VC, 'Nghe An (Vinh–Cua Lo–Pos Nam Can ↔ Xiengkhouang Laos)', [
      ['vn_nga_vinh', 'TP Vinh, Cua Lo, Con Cuong & Nam Can (Ky Son)', 18.6796, 105.6813, 'mulus', 'TP Vinh|Cua Lo Beach|Kim Lien (Nam Dan)|Pu Mat (Con Cuong)|Nam Can Border (↔ Laos)|Cau Treo Junction']
    ]),
    vn_hatinh: bangun(VC, 'Ha Tinh (Pos Cau Treo ↔ Bolikhamxay Laos)', [
      ['vn_htn_kota', 'TP Ha Tinh, Hong Linh, Ky Anh & Cau Treo (Huong Son)', 18.3428, 105.9057, 'mulus', 'TP Ha Tinh|Thien Cam Beach|Vung Ang Port (Ky Anh)|Hong Linh|Huong Son|Cau Treo Border (↔ Lak Sao Laos)']
    ]),
    vn_quangbinh: bangun(VC, 'Quang Binh (Dong Hoi–Gua Phong Nha-Ke Bang)', [
      ['vn_qbh_kota', 'Dong Hoi, Phong Nha, Son Doong & Nhat Le', 17.4689, 106.6223, 'perbukitan', 'TP Dong Hoi|Nhat Le Beach|Phong Nha Cave|Paradise Cave|Son Doong Gateway|Cha Lo Border']
    ]),
    vn_quangtri: bangun(VC, 'Quang Tri (Dong Ha–Khe Sanh–Pos Lao Bao AH16)', [
      ['vn_qtr_kota', 'Dong Ha, Vinh Moc, Khe Sanh & Lao Bao (↔ Savannakhet)', 16.8163, 107.1003, 'perbukitan', 'TP Dong Ha|Quang Tri Citadel|Vinh Moc Tunnels|Cua Tung|Khe Sanh|Lao Bao Border (↔ Savannakhet Laos AH16)']
    ]),
    vn_hue: bangun(VC, 'Thua Thien Hue (Kota Kekaisaran Hue & Hai Van)', [
      ['vn_hue_kota', 'Hue Citadel, Phu Bai, Thuan An & Lang Co Bay', 16.4637, 107.5909, 'kota', 'Hue Imperial City|Perfume River|Thien Mu|Phu Bai|Thuan An Beach|Lang Co Lagoon|Hai Van Pass Tunnel']
    ]),
    vn_danang: bangun(VC, 'Da Nang (Dragon Bridge–My Khe–Ba Na Hills–Son Tra)', [
      ['vn_dad_kota', 'Hai Chau, Son Tra, Ngu Hanh Son & Hoa Vang', 16.0544, 108.2022, 'kota', 'Hai Chau (Dragon Bridge)|My Khe Beach|Son Tra Peninsula (Linh Ung)|Marble Mountains|Ba Na Hills (Golden Bridge)|Lien Chieu']
    ]),
    vn_quangnam: bangun(VC, 'Quang Nam (Kota Kuno Hoi An–My Son–Tam Ky)', [
      ['vn_qnm_kota', 'Hoi An, Dien Ban, Duy Xuyen (My Son) & Tam Ky', 15.8801, 108.3380, 'pesisir', 'Hoi An Ancient Town|An Bang Beach|Cu Lao Cham Island|My Son Sanctuary|Tam Ky|Nam Giang Border']
    ]),
    vn_quangngai: bangun(VC, 'Quang Ngai (Dung Quat & Pulau Ly Son)', [
      ['vn_qng_kota', 'TP Quang Ngai, Sa Ky & Ly Son Volcanic Island', 15.1214, 108.8044, 'pesisir', 'TP Quang Ngai|My Khe Quang Ngai|Sa Ky Port|Ly Son Island|Duc Pho', 1]
    ]),
    vn_binhdinh: bangun(VC, 'Binh Dinh (Quy Nhon–Eo Gio–Phu Yen)', [
      ['vn_bdi_kota', 'Quy Nhon, Ky Co Eo Gio & Tuy Hoa (Phu Yen)', 13.7829, 109.2197, 'pesisir', 'TP Quy Nhon|Ky Co & Eo Gio|Ghenh Rang|An Nhon|Song Cau|Tuy Hoa (Ganh Da Dia)']
    ]),
    vn_nhatrang: bangun(VC, 'Khanh Hoa (Nha Trang–Cam Ranh) & Ninh Thuan', [
      ['vn_cxr_kota', 'Nha Trang, Cam Ranh, Ninh Hoa & Phan Rang (Ninh Thuan)', 12.2388, 109.1967, 'pesisir', 'Tran Phu Nha Trang|Vinpearl Hon Tre|Bai Dai Cam Ranh|Doc Let|Vinh Hy Bay|Phan Rang Thap Cham']
    ]),
    vn_phanthiet: bangun(VC, 'Binh Thuan (Phan Thiet–Mui Ne–La Gi)', [
      ['vn_bth_kota', 'Phan Thiet, Mui Ne & Phu Quy Island', 10.9289, 108.1021, 'pesisir', 'TP Phan Thiet|Mui Ne Red Sand Dunes|Hon Rom|Ke Ga Lighthouse|La Gi|Phan Ri Cua']
    ]),
    vn_gialai: bangun(VC, 'Gia Lai & Kon Tum (Pleiku–Bo Y–Pos Le Thanh ↔ O Yadav)', [
      ['vn_gla_kota', 'Pleiku, Kon Tum, Mang Den, Bo Y & Le Thanh', 13.9833, 108.0000, 'gunung', 'TP Pleiku|Bien Ho (T\'Nung Lake)|Le Thanh Border (↔ O Yadav Kamboja)|TP Kon Tum|Mang Den|Ngoc Hoi (Bo Y ↔ Attapeu Laos)']
    ]),
    vn_dalat: bangun(VC, 'Lam Dong & Dak Lak (Da Lat–Bao Loc–Buon Ma Thuot)', [
      ['vn_dli_kota', 'Da Lat, Lac Duong, Bao Loc & Buon Ma Thuot (Dak Lak)', 11.9404, 108.4583, 'gunung', 'Xuan Huong Da Lat|Langbiang|Tuyen Lam|Bao Loc|Buon Ma Thuot (Dak Lak)|Dray Nur Falls|Gia Nghia (Dak Nong)']
    ])
  };

  var VS = 'Vietnam Selatan & Delta Mekong (10 Provinsi/Kota)';
  var VN_SELATAN = {
    vn_hcmc: bangun(VS, 'Ho Chi Minh City / Saigon, Cu Chi & Moc Bai Corridor', [
      ['vn_sgn_pusat', 'District 1 Saigon, Binh Thanh, District 3–7 & Thu Duc', 10.7769, 106.7009, 'kota', 'Ben Thanh (District 1)|Nguyen Hue|District 3|Cho Lon (District 5)|Phu My Hung (District 7)|Thu Duc City|Tan Son Nhat'],
      ['vn_sgn_tayninh', 'Cu Chi, Binh Chanh, Can Gio & Koridor Moc Bai (AH1)', 11.0846, 106.1782, 'mulus', 'Cu Chi Tunnels|Hoc Mon|Binh Chanh|Can Gio Biosphere|Moc Bai Gateway (↔ Bavet Kamboja AH1)']
    ]),
    vn_binhduong: bangun(VS, 'Binh Duong & Binh Phuoc (Thu Dau Mot–Hoa Lu)', [
      ['vn_bdu_kota', 'Thu Dau Mot, Di An, Thuan An & Dong Xoai', 10.9804, 106.6519, 'kota', 'Thu Dau Mot|Binh Duong New City|Di An|Thuan An|Ben Cat|Dong Xoai (Binh Phuoc)|Hoa Lu Border (↔ Kratie Kamboja)']
    ]),
    vn_dongnai: bangun(VS, 'Dong Nai (Bien Hoa–Long Thanh–Cat Tien)', [
      ['vn_dna_kota', 'Bien Hoa, Long Thanh, Long Khanh & Nam Cat Tien', 10.9465, 106.8427, 'kota', 'TP Bien Hoa|Long Thanh (New Int. Airport)|Nhon Trach|Long Khanh|Tri An Lake|Nam Cat Tien Park']
    ]),
    vn_vungtau: bangun(VS, 'Ba Ria–Vung Tau (Vung Tau–Ho Tram–Con Dao)', [
      ['vn_vt_kota', 'TP Vung Tau, Ba Ria, Long Hai, Ho Tram & Con Dao', 10.3460, 107.0843, 'pesisir', 'Front Beach Vung Tau|Back Beach (Bai Sau)|Ba Ria|Long Hai|Ho Tram|Phu My Port|Con Dao Islands']
    ]),
    vn_tayninh: bangun(VS, 'Tay Ninh (Gunung Ba Den–Pos Moc Bai & Xa Mat)', [
      ['vn_tni_kota', 'TP Tay Ninh, Ba Den Mountain, Trang Bang & Xa Mat', 11.3100, 106.0983, 'mulus', 'TP Tay Ninh|Ba Den Mountain Cable Car|Cao Dai Holy See|Trang Bang|Ben Cau (Moc Bai)|Xa Mat Border (↔ Kamboja)']
    ]),
    vn_tiengiang: bangun(VS, 'Long An, Tien Giang (My Tho) & Ben Tre (Kelapa Mekong)', [
      ['vn_tgg_kota', 'Tan An, My Tho, Cai Be & TP Ben Tre', 10.3600, 106.3600, 'mulus', 'Tan An (Long An)|TP My Tho (Rach Mieu Bridge)|Cai Be Floating Market|TP Ben Tre|Ba Tri|Vinh Trang Pagoda']
    ]),
    vn_cantho: bangun(VS, 'Can Tho, Vinh Long & Soc Trang (Jantung Delta Mekong)', [
      ['vn_cto_kota', 'Ninh Kieu Can Tho, Cai Rang, Vinh Long & Soc Trang', 10.0452, 105.7469, 'kota', 'Ninh Kieu Wharf|Cai Rang Floating Market|Binh Thuy|TP Vinh Long|Tra Vinh|Soc Trang|Tran De Port']
    ]),
    vn_angiang: bangun(VS, 'An Giang & Dong Thap (Chau Doc–Long Xuyen–Cao Lanh)', [
      ['vn_agg_kota', 'Chau Doc, Long Xuyen, Tra Su, Sa Dec & Cao Lanh', 10.7000, 105.1167, 'mulus', 'Chau Doc (Sam Mountain)|Tinh Bien Border (↔ Takeo Kamboja)|Tra Su Cajuput Forest|Long Xuyen|Sa Dec Flower Village|Cao Lanh (Dong Thap)']
    ]),
    vn_kiengiang: bangun(VS, 'Kien Giang (Ha Tien–Rach Gia–Pulau Phu Quoc)', [
      ['vn_pqc_kota', 'Ha Tien (↔ Prek Chak), Rach Gia & Pulau Phu Quoc', 10.2899, 103.9840, 'pesisir', 'Ha Tien Border (↔ Kampot Kamboja)|Rach Gia Port|Duong Dong Phu Quoc|An Thoi Cable Car|Bai Sao|Grand World', 1]
    ]),
    vn_camau: bangun(VS, 'Ca Mau & Bac Lieu (Dat Mui — Ujung Selatan Vietnam)', [
      ['vn_cmu_kota', 'TP Ca Mau, Nam Can, Dat Mui & Bac Lieu', 9.1769, 105.1524, 'pesisir', 'TP Ca Mau|U Minh Ha Forest|Nam Can|Dat Mui (Cape Ca Mau KM0)|Bac Lieu Wind Farm']
    ])
  };

  var PENDUDUK_VN = {
    vn_hcmc: 9450000, vn_hanoi: 8600000, vn_thanhhoa: 3720000, vn_nghean: 3420000, vn_dongnai: 3250000,
    vn_binhduong: 2820000, vn_haiphong: 2100000, vn_angiang: 1910000, vn_namdinh: 1880000,
    vn_tiengiang: 1780000, vn_kiengiang: 1760000, vn_gialai: 1610000, vn_quangnam: 1520000,
    vn_bacninh: 1510000, vn_thainguyen: 1350000, vn_dalat: 1340000, vn_quangninh: 1360000,
    vn_sonla: 1300000, vn_hatinh: 1320000, vn_nhatrang: 1260000, vn_phanthiet: 1250000,
    vn_cantho: 1260000, vn_danang: 1240000, vn_camau: 1210000, vn_quangngai: 1240000,
    vn_binhdinh: 1500000, vn_vungtau: 1180000, vn_tayninh: 1190000, vn_hue: 1160000,
    vn_ninhbinh: 1010000, vn_quangbinh: 915000, vn_hagiang: 895000, vn_hoabinh: 875000,
    vn_langson: 805000, vn_laocai: 775000, vn_quangtri: 650000, vn_dienbien: 645000, vn_caobang: 545000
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
  daftar('vn_utara', 'Vietnam Utara & Pegunungan (15 Provinsi)', VN_UTARA);
  daftar('vn_tengah', 'Vietnam Tengah & Dataran Tinggi (13 Provinsi)', VN_TENGAH);
  daftar('vn_selatan', 'Vietnam Selatan & Delta Mekong (10 Provinsi)', VN_SELATAN);
})(typeof window !== 'undefined' ? window : this);
