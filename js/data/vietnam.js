/* vietnam.js — Peta Wilayah Republik Sosialis Vietnam LENGKAP 63/63 Provinsi & Kota Setingkat Provinsi (5 Municipalities + 58 Provinces).
   Menghubungkan seluruh gerbang darat Kamboja, Laos & Tiongkok hingga Delta Mekong & Ca Mau. Zona waktu ICT (UTC+7). */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  /* === 1. VIETNAM UTARA & DELTA SUNGAI MERAH (26 Provinsi/Kota) === */
  var VN = 'Vietnam Utara, Pegunungan & Delta Sungai Merah (26 Provinsi/Kota)';
  var VN_UTARA = {
    vn_hanoi: bangun(VN, 'Ibu Kota Hanoi [Municipality]', [
      ['vn_han_kota', 'Hoan Kiem, Ba Dinh, Hai Ba Trung & Dong Da', 21.0285, 105.8542, 'kota', 'Hoan Kiem (Old Quarter)|Ba Dinh (Mausoleum)|Tay Ho (West Lake)|Dong Da|Hai Ba Trung'],
      ['vn_han_luar', 'Ha Dong, Son Tay & Soc Son (Noi Bai Airport)', 21.1320, 105.7880, 'kota', 'Ha Dong|Nam Tu Liem|Gia Lam|Noi Bai (Soc Son)|Son Tay']
    ]),
    vn_bacninh: bangun(VN, 'Bac Ninh (Pusat Industri & Quan Ho UNESCO)', [
      ['vn_bn_kota', 'TP Bac Ninh, Tu Son & Yen Phong', 21.1861, 106.0763, 'kota', 'TP Bac Ninh|Lim Village|Tu Son|Yen Phong']
    ]),
    vn_bacgiang: bangun(VN, 'Bac Giang (Lembah Sungai Thuong & Luc Ngan)', [
      ['vn_bg_kota', 'TP Bac Giang, Viet Yen & Luc Ngan', 21.2731, 106.1946, 'mulus', 'TP Bac Giang|Viet Yen|Luc Ngan|Yen The']
    ]),
    vn_hungyen: bangun(VN, 'Hung Yen (Pho Hien & Ecopark)', [
      ['vn_hy_kota', 'TP Hung Yen, Van Giang & My Hao', 20.6464, 106.0511, 'mulus', 'TP Hung Yen (Pho Hien)|Van Giang (Ecopark)|My Hao|Khoai Chau']
    ]),
    vn_haiduong: bangun(VN, 'Hai Duong (Koridor Hanoi–Hai Phong)', [
      ['vn_hd_kota', 'TP Hai Duong, Chi Linh & Con Son–Kiep Bac', 20.9373, 106.3146, 'tol', 'TP Hai Duong|Chi Linh|Con Son|Kinh Mon']
    ]),
    vn_haiphong: bangun(VN, 'Hai Phong [Municipality] (Pelabuhan & Pulau Cat Ba)', [
      ['vn_hph_kota', 'Hong Bang, Do Son & Pulau Cat Ba', 20.8449, 106.6881, 'pesisir', 'Hong Bang Hai Phong|Ngo Quyen|Do Son Beach|Cat Ba Island', 1]
    ]),
    vn_quangninh: bangun(VN, 'Quang Ninh (Ha Long Bay & Pos Mong Cai ↔ Tiongkok)', [
      ['vn_qnh_kota', 'Ha Long, Bai Chay, Van Don & Mong Cai', 20.9599, 107.0425, 'pesisir', 'Bai Chay (Ha Long Bay)|Hon Gai|Cam Pha|Van Don|Mong Cai Border']
    ]),
    vn_thaibinh: bangun(VN, 'Thai Binh (Pesisir & Sawah Delta Merah)', [
      ['vn_tb_kota', 'TP Thai Binh, Tien Hai & Kuil Tran', 20.4463, 106.3366, 'mulus', 'TP Thai Binh|Tien Hai|Hung Ha (Tran Temple)|Thai Thuy']
    ]),
    vn_namdinh: bangun(VN, 'Nam Dinh (Pusat Tekstil & Gereja Pesisir)', [
      ['vn_ndh_kota', 'TP Nam Dinh, Giao Thuy & Hai Hau', 20.4388, 106.1621, 'mulus', 'TP Nam Dinh|Phu Day|Giao Thuy|Hai Hau']
    ]),
    vn_hanam: bangun(VN, 'Ha Nam (Phu Ly & Pagoda Tam Chuc)', [
      ['vn_hnm_kota', 'TP Phu Ly, Kim Bang (Tam Chuc) & Duy Tien', 20.5453, 105.9122, 'mulus', 'TP Phu Ly|Tam Chuc Pagoda|Duy Tien|Dong Van']
    ]),
    vn_ninhbinh: bangun(VN, 'Ninh Binh (Trang An–Tam Coc UNESCO)', [
      ['vn_nbh_kota', 'Hoa Lu Ninh Binh, Tam Coc & Cuc Phuong', 20.2506, 105.9745, 'mulus', 'Hoa Lu|Trang An|Tam Coc Bich Dong|Bai Dinh|Cuc Phuong']
    ]),
    vn_vinhphuc: bangun(VN, 'Vinh Phuc (Vinh Yen & Pegunungan Tam Dao)', [
      ['vn_vp_kota', 'TP Vinh Yen, Phuc Yen & Tam Dao', 21.3089, 105.6049, 'bukit', 'TP Vinh Yen|Tam Dao Hill Station|Phuc Yen|Dai Lai Lake']
    ]),
    vn_phutho: bangun(VN, 'Phu Tho (Viet Tri & Kuil Raja Hung)', [
      ['vn_pt_kota', 'TP Viet Tri, Kuil Hung Vuong & Thanh Thuy', 21.3227, 105.4020, 'mulus', 'TP Viet Tri|Hung Kings Temple|Lam Thao|Thanh Thuy']
    ]),
    vn_thainguyen: bangun(VN, 'Thai Nguyen (Sentra Teh Tan Cuong & Danau Nui Coc)', [
      ['vn_tng_kota', 'TP Thai Nguyen, Tan Cuong & Pho Yen', 21.5672, 105.8252, 'mulus', 'TP Thai Nguyen|Tan Cuong Tea|Nui Coc Lake|Pho Yen']
    ]),
    vn_backan: bangun(VN, 'Bac Kan (Taman Nasional Danau Ba Be)', [
      ['vn_bkn_kota', 'TP Bac Kan & Danau Ba Be', 22.1470, 105.8348, 'gunung', 'TP Bac Kan|Ba Be National Park|Cho Don|Na Ri']
    ]),
    vn_caobang: bangun(VN, 'Cao Bang (Air Terjun Ban Gioc & Gua Pac Bo)', [
      ['vn_cbg_kota', 'TP Cao Bang, Pac Bo & Ban Gioc', 22.6657, 106.2579, 'gunung', 'TP Cao Bang|Pac Bo Cave|Ban Gioc Waterfall|Nguom Ngao']
    ]),
    vn_langson: bangun(VN, 'Lang Son (Dong Dang–Huu Nghi Quan ↔ Tiongkok)', [
      ['vn_lsn_kota', 'TP Lang Son, Dong Dang & Mau Son', 21.8537, 106.7615, 'perbukitan', 'TP Lang Son|Dong Dang|Huu Nghi Quan|Mau Son Peak']
    ]),
    vn_tuyenquang: bangun(VN, 'Tuyen Quang (Tan Trao & Danau Na Hang)', [
      ['vn_tq_kota', 'TP Tuyen Quang, Son Duong & Na Hang', 21.8236, 105.2142, 'bukit', 'TP Tuyen Quang|Tan Trao Historic Site|Na Hang Lake|Chiem Hoa']
    ]),
    vn_hagiang: bangun(VN, 'Ha Giang (Dong Van Karst & Ma Pi Leng Loop)', [
      ['vn_hgg_kota', 'TP Ha Giang, Dong Van, Meo Vac & Lung Cu', 22.8026, 104.9784, 'gunung', 'TP Ha Giang|Quan Ba|Dong Van Karst|Ma Pi Leng Pass|Lung Cu']
    ]),
    vn_yenbai: bangun(VN, 'Yen Bai (Sawah Terasering Mu Cang Chai)', [
      ['vn_yb_kota', 'TP Yen Bai, Nghia Lo & Mu Cang Chai', 21.7168, 104.8986, 'gunung', 'TP Yen Bai|Thac Ba Lake|Nghia Lo|Mu Cang Chai Terraces']
    ]),
    vn_laocai: bangun(VN, 'Lao Cai (Sa Pa, Puncak Fansipan & Pos Hekou)', [
      ['vn_lca_sapa', 'Sa Pa, Fansipan, Bac Ha & TP Lao Cai', 22.3364, 103.8438, 'gunung', 'Sa Pa Town|Fansipan Summit|Cat Cat|Lao Cai Border|Bac Ha']
    ]),
    vn_laichau: bangun(VN, 'Lai Chau (Celah O Quy Ho & Sin Ho)', [
      ['vn_lc_kota', 'TP Lai Chau, Tam Duong & Phong Tho', 22.3964, 103.4582, 'gunung', 'TP Lai Chau|O Quy Ho Pass|Sin Ho|Ma Lu Thang Border']
    ]),
    vn_dienbien: bangun(VN, 'Dien Bien (Dien Bien Phu & Pos Tay Trang ↔ Laos)', [
      ['vn_dbp_kota', 'Dien Bien Phu, A1 Hill & Tay Trang Border', 21.3860, 103.0230, 'gunung', 'Dien Bien Phu|A1 Hill|Tay Trang Border (↔ Laos)|Muong Lay']
    ]),
    vn_sonla: bangun(VN, 'Son La (Dataran Teh Moc Chau & Ta Xua)', [
      ['vn_sla_kota', 'TP Son La, Moc Chau & Ta Xua', 21.3256, 103.9188, 'gunung', 'TP Son La|Moc Chau Tea Hills|Ta Xua Ridge|Chieng Khuong']
    ]),
    vn_hoabinh: bangun(VN, 'Hoa Binh (Danau Song Da & Lembah Mai Chau)', [
      ['vn_hbh_kota', 'TP Hoa Binh, Mai Chau & Kim Boi', 20.8133, 105.3383, 'gunung', 'TP Hoa Binh|Thung Nai|Mai Chau|Kim Boi']
    ]),
    vn_thanhhoa: bangun(VN, 'Thanh Hoa (Sam Son & Pos Na Meo ↔ Laos)', [
      ['vn_tha_kota', 'TP Thanh Hoa, Sam Son, Lam Kinh & Na Meo', 19.8067, 105.7852, 'mulus', 'TP Thanh Hoa|Sam Son Beach|Lam Kinh|Pu Luong|Na Meo Border']
    ])
  };

  /* === 2. VIETNAM TENGAH & DATARAN TINGGI (18 Provinsi/Kota) === */
  var VC = 'Vietnam Tengah & Dataran Tinggi (18 Provinsi/Kota)';
  var VN_TENGAH = {
    vn_nghean: bangun(VC, 'Nghe An (Vinh, Cua Lo & Pos Nam Can ↔ Laos)', [
      ['vn_nga_vinh', 'TP Vinh, Cua Lo, Con Cuong & Nam Can', 18.6796, 105.6813, 'mulus', 'TP Vinh|Cua Lo Beach|Kim Lien|Nam Can Border (↔ Laos)']
    ]),
    vn_hatinh: bangun(VC, 'Ha Tinh (Vung Ang & Pos Cau Treo ↔ Laos)', [
      ['vn_htn_kota', 'TP Ha Tinh, Vung Ang & Pos Cau Treo', 18.3428, 105.9057, 'mulus', 'TP Ha Tinh|Thien Cam|Vung Ang Port|Cau Treo Border']
    ]),
    vn_quangbinh: bangun(VC, 'Quang Binh (Dong Hoi & Gua Phong Nha-Ke Bang)', [
      ['vn_qbh_kota', 'Dong Hoi, Phong Nha & Son Doong', 17.4689, 106.6223, 'perbukitan', 'TP Dong Hoi|Nhat Le Beach|Phong Nha Cave|Son Doong']
    ]),
    vn_quangtri: bangun(VC, 'Quang Tri (Dong Ha, Khe Sanh & Pos Lao Bao AH16)', [
      ['vn_qtr_kota', 'Dong Ha, Vinh Moc & Pos Lao Bao (↔ Laos)', 16.8163, 107.1003, 'perbukitan', 'TP Dong Ha|Vinh Moc|Khe Sanh|Lao Bao Border (AH16)']
    ]),
    vn_hue: bangun(VC, 'Thua Thien Hue (Kota Kekaisaran Hue & Hai Van)', [
      ['vn_hue_kota', 'Hue Imperial City, Perfume River & Lang Co', 16.4637, 107.5909, 'kota', 'Hue Citadel|Thien Mu|Phu Bai|Lang Co Bay|Hai Van']
    ]),
    vn_danang: bangun(VC, 'Da Nang [Municipality] (Dragon Bridge & Ba Na Hills)', [
      ['vn_dad_kota', 'Hai Chau, My Khe, Son Tra & Ba Na Hills', 16.0544, 108.2022, 'kota', 'Hai Chau|My Khe Beach|Son Tra|Ba Na Hills']
    ]),
    vn_quangnam: bangun(VC, 'Quang Nam (Kota Kuno Hoi An & My Son)', [
      ['vn_qnm_kota', 'Hoi An, My Son Sanctuary & Tam Ky', 15.8801, 108.3380, 'pesisir', 'Hoi An Ancient Town|Cu Lao Cham|My Son|Tam Ky']
    ]),
    vn_quangngai: bangun(VC, 'Quang Ngai (Dung Quat & Pulau Ly Son)', [
      ['vn_qng_kota', 'TP Quang Ngai, Sa Ky & Ly Son Island', 15.1214, 108.8044, 'pesisir', 'TP Quang Ngai|Sa Ky Port|Ly Son Island|Dung Quat', 1]
    ]),
    vn_binhdinh: bangun(VC, 'Binh Dinh (Quy Nhon & Tebing Ky Co Eo Gio)', [
      ['vn_bdi_kota', 'Quy Nhon, Ky Co Eo Gio & An Nhon', 13.7829, 109.2197, 'pesisir', 'TP Quy Nhon|Ky Co Eo Gio|Ghenh Rang|An Nhon']
    ]),
    vn_phuyen: bangun(VC, 'Phu Yen (Tuy Hoa & Tebing Basalt Ganh Da Dia)', [
      ['vn_py_kota', 'TP Tuy Hoa, Ganh Da Dia & Bai Xep', 13.0955, 109.3209, 'pesisir', 'TP Tuy Hoa|Ganh Da Dia|Bai Xep|Mui Dien Cape']
    ]),
    vn_nhatrang: bangun(VC, 'Khanh Hoa (Nha Trang & Teluk Cam Ranh)', [
      ['vn_cxr_kota', 'Nha Trang, Cam Ranh & Doc Let', 12.2388, 109.1967, 'pesisir', 'Tran Phu Nha Trang|Vinpearl|Cam Ranh Bay|Doc Let']
    ]),
    vn_ninhthuan: bangun(VC, 'Ninh Thuan (Phan Rang, Teluk Vinh Hy & Thap Cham)', [
      ['vn_nt_kota', 'Phan Rang–Thap Cham, Vinh Hy & Mui Dinh', 11.5643, 108.9886, 'pesisir', 'Phan Rang–Thap Cham|Po Klong Garai|Vinh Hy Bay|Mui Dinh']
    ]),
    vn_phanthiet: bangun(VC, 'Binh Thuan (Phan Thiet, Mui Ne & Pulau Phu Quy)', [
      ['vn_bth_kota', 'Phan Thiet, Mui Ne & La Gi', 10.9289, 108.1021, 'pesisir', 'TP Phan Thiet|Mui Ne Dunes|Ke Ga|La Gi']
    ]),
    vn_kontum: bangun(VC, 'Kon Tum (Mang Den & Pos Bo Y ↔ Attapeu Laos)', [
      ['vn_kt_kota', 'TP Kon Tum, Mang Den & Pos Bo Y', 14.3497, 108.0005, 'gunung', 'TP Kon Tum|Wooden Church|Mang Den|Bo Y Border (↔ Laos)']
    ]),
    vn_gialai: bangun(VC, 'Gia Lai (Pleiku & Pos Le Thanh ↔ O Yadav Kamboja)', [
      ['vn_gla_kota', 'Pleiku, Bien Ho & Pos Le Thanh', 13.9833, 108.0000, 'gunung', 'TP Pleiku|Bien Ho Lake|Le Thanh Border (↔ Kamboja)|An Khe']
    ]),
    vn_daklak: bangun(VC, 'Dak Lak (Ibu Kota Kopi Buon Ma Thuot)', [
      ['vn_dl_kota', 'Buon Ma Thuot, Danau Lak & Air Terjun Dray Nur', 12.6667, 108.0500, 'gunung', 'Buon Ma Thuot|Dray Nur Waterfall|Lak Lake|Yok Don']
    ]),
    vn_daknong: bangun(VC, 'Dak Nong (Gia Nghia & Geopark Ta Dung)', [
      ['vn_dno_kota', 'TP Gia Nghia & Danau Ta Dung', 12.0042, 107.6907, 'gunung', 'TP Gia Nghia|Ta Dung Lake|Dray Sap|Dak Mil']
    ]),
    vn_dalat: bangun(VC, 'Lam Dong (Kota Pegunungan Da Lat & Bao Loc)', [
      ['vn_dli_kota', 'Da Lat, Langbiang & Bao Loc', 11.9404, 108.4583, 'gunung', 'Xuan Huong Da Lat|Langbiang|Tuyen Lam|Bao Loc']
    ])
  };

  /* === 3. VIETNAM SELATAN & DELTA MEKONG (19 Provinsi/Kota) === */
  var VS = 'Vietnam Selatan & Delta Mekong (19 Provinsi/Kota)';
  var VN_SELATAN = {
    vn_hcmc: bangun(VS, 'Ho Chi Minh City / Saigon [Municipality]', [
      ['vn_sgn_pusat', 'District 1 Saigon, District 3–7 & Thu Duc', 10.7769, 106.7009, 'kota', 'Ben Thanh (District 1)|Nguyen Hue|Cho Lon|Phu My Hung|Thu Duc'],
      ['vn_sgn_tayninh', 'Cu Chi, Binh Chanh & Can Gio Biosphere', 11.0846, 106.1782, 'mulus', 'Cu Chi Tunnels|Hoc Mon|Binh Chanh|Can Gio']
    ]),
    vn_binhduong: bangun(VS, 'Binh Duong (Thu Dau Mot–Di An–Thuan An)', [
      ['vn_bdu_kota', 'Thu Dau Mot, Di An & Thuan An', 10.9804, 106.6519, 'kota', 'Thu Dau Mot|Binh Duong New City|Di An|Thuan An']
    ]),
    vn_binhphuoc: bangun(VS, 'Binh Phuoc (Dong Xoai & Pos Hoa Lu ↔ Kamboja)', [
      ['vn_bp_kota', 'TP Dong Xoai, Phuoc Long & Pos Hoa Lu', 11.5350, 106.8832, 'mulus', 'TP Dong Xoai|Ba Ra Mountain|Hoa Lu Border (↔ Kratie)|Chon Thanh']
    ]),
    vn_dongnai: bangun(VS, 'Dong Nai (Bien Hoa–Long Thanh–Cat Tien)', [
      ['vn_dna_kota', 'Bien Hoa, Long Thanh Airport & Nam Cat Tien', 10.9465, 106.8427, 'kota', 'TP Bien Hoa|Long Thanh|Long Khanh|Nam Cat Tien']
    ]),
    vn_vungtau: bangun(VS, 'Ba Ria–Vung Tau (Pantai Vung Tau & Con Dao)', [
      ['vn_vt_kota', 'TP Vung Tau, Ba Ria, Ho Tram & Con Dao', 10.3460, 107.0843, 'pesisir', 'Front Beach Vung Tau|Bai Sau|Ho Tram|Con Dao Islands']
    ]),
    vn_tayninh: bangun(VS, 'Tay Ninh (Gunung Ba Den & Pos Moc Bai AH1)', [
      ['vn_tni_kota', 'TP Tay Ninh, Ba Den & Pos Moc Bai (↔ Bavet)', 11.3100, 106.0983, 'mulus', 'TP Tay Ninh|Ba Den Mountain|Cao Dai Holy See|Moc Bai (AH1)']
    ]),
    vn_longan: bangun(VS, 'Long An (Tan An & Koridor Tol Mekong)', [
      ['vn_la_kota', 'TP Tan An, Ben Luc & Duc Hoa', 10.5333, 106.4167, 'mulus', 'TP Tan An|Ben Luc|Duc Hoa|Binh Hiep Border']
    ]),
    vn_tiengiang: bangun(VS, 'Tien Giang (My Tho & Pasar Terapung Cai Be)', [
      ['vn_tgg_kota', 'TP My Tho, Cai Be & Go Cong', 10.3600, 106.3600, 'mulus', 'TP My Tho|Cai Be Floating Market|Vinh Trang Pagoda|Go Cong']
    ]),
    vn_bentre: bangun(VS, 'Ben Tre (Kerajaan Kelapa Delta Mekong)', [
      ['vn_bt_kota', 'TP Ben Tre, Chau Thanh & Ba Tri', 10.2434, 106.3756, 'mulus', 'TP Ben Tre|Con Phung|Ba Tri|Thanh Phu']
    ]),
    vn_vinhlong: bangun(VS, 'Vinh Long (Pulau An Binh & Jembatan My Thuan)', [
      ['vn_vl_kota', 'TP Vinh Long, An Binh Island & Binh Minh', 10.2537, 105.9722, 'mulus', 'TP Vinh Long|An Binh Island|Mang Thit|Binh Minh']
    ]),
    vn_travinh: bangun(VS, 'Tra Vinh (Pagoda Khmer & Pantai Ba Dong)', [
      ['vn_tv_kota', 'TP Tra Vinh, Ao Ba Om & Duyen Hai', 9.9347, 106.3453, 'mulus', 'TP Tra Vinh|Ao Ba Om|Ang Pagoda|Ba Dong Beach']
    ]),
    vn_dongthap: bangun(VS, 'Dong Thap (Cao Lanh, Desa Bunga Sa Dec & Tram Chim)', [
      ['vn_dt_kota', 'TP Cao Lanh, Sa Dec & Tram Chim', 10.4602, 105.6329, 'mulus', 'TP Cao Lanh|Sa Dec Flower Village|Tram Chim|Hong Ngu']
    ]),
    vn_angiang: bangun(VS, 'An Giang (Chau Doc, Long Xuyen & Hutan Tra Su)', [
      ['vn_agg_kota', 'Chau Doc, Long Xuyen & Tinh Bien Border', 10.7000, 105.1167, 'mulus', 'Chau Doc|Tinh Bien Border|Tra Su Forest|Long Xuyen']
    ]),
    vn_cantho: bangun(VS, 'Can Tho [Municipality] (Pasar Terapung Cai Rang)', [
      ['vn_cto_kota', 'Ninh Kieu Can Tho, Cai Rang & Binh Thuy', 10.0452, 105.7469, 'kota', 'Ninh Kieu Wharf|Cai Rang Floating Market|Binh Thuy|O Mon']
    ]),
    vn_haugiang: bangun(VS, 'Hau Giang (Vi Thanh & Pasar Terapung Nga Bay)', [
      ['vn_hg_kota', 'TP Vi Thanh, Nga Bay & Long My', 9.7845, 105.4701, 'mulus', 'TP Vi Thanh|Nga Bay Floating Market|Long My|Lung Ngoc Hoang']
    ]),
    vn_soctrang: bangun(VS, 'Soc Trang (Pagoda Kelelawar & Pelabuhan Tran De)', [
      ['vn_st_kota', 'TP Soc Trang, Tran De & Vinh Chau', 9.6025, 105.9739, 'mulus', 'TP Soc Trang|Bat Pagoda|Tran De Port|Vinh Chau']
    ]),
    vn_baclieu: bangun(VS, 'Bac Lieu (Ladang Angin & Rumah Pangeran Bac Lieu)', [
      ['vn_bl_kota', 'TP Bac Lieu, Wind Farm & Gia Rai', 9.2941, 105.7216, 'pesisir', 'TP Bac Lieu|Bac Lieu Wind Farm|Prince House|Gia Rai']
    ]),
    vn_kiengiang: bangun(VS, 'Kien Giang (Ha Tien, Rach Gia & Pulau Phu Quoc)', [
      ['vn_pqc_kota', 'Ha Tien (↔ Kamboja), Rach Gia & Phu Quoc', 10.2899, 103.9840, 'pesisir', 'Ha Tien Border|Rach Gia Port|Duong Dong Phu Quoc|An Thoi', 1]
    ]),
    vn_camau: bangun(VS, 'Ca Mau (Dat Mui — Tanjung Selatan KM 0 Vietnam)', [
      ['vn_cmu_kota', 'TP Ca Mau, U Minh Ha & Dat Mui', 9.1769, 105.1524, 'pesisir', 'TP Ca Mau|U Minh Ha|Nam Can|Dat Mui (Cape Ca Mau)']
    ])
  };

  var PENDUDUK_VN = {
    vn_hcmc: 9450000, vn_hanoi: 8600000, vn_thanhhoa: 3720000, vn_nghean: 3420000, vn_dongnai: 3250000,
    vn_binhduong: 2820000, vn_haiphong: 2100000, vn_haiduong: 1950000, vn_angiang: 1910000,
    vn_namdinh: 1880000, vn_thaibinh: 1880000, vn_bacgiang: 1900000, vn_daklak: 1910000,
    vn_tiengiang: 1780000, vn_kiengiang: 1760000, vn_longan: 1740000, vn_dongthap: 1600000,
    vn_gialai: 1610000, vn_quangnam: 1520000, vn_bacninh: 1510000, vn_binhdinh: 1500000,
    vn_phutho: 1460000, vn_thainguyen: 1350000, vn_quangninh: 1360000, vn_dalat: 1340000,
    vn_hatinh: 1320000, vn_sonla: 1300000, vn_hungyen: 1300000, vn_bentre: 1300000,
    vn_nhatrang: 1260000, vn_cantho: 1260000, vn_phanthiet: 1250000, vn_danang: 1240000,
    vn_quangngai: 1240000, vn_camau: 1210000, vn_vinhphuc: 1210000, vn_soctrang: 1200000,
    vn_tayninh: 1190000, vn_vungtau: 1180000, vn_hue: 1160000, vn_binhphuoc: 1040000,
    vn_vinhlong: 1030000, vn_travinh: 1020000, vn_ninhbinh: 1010000, vn_baclieu: 925000,
    vn_quangbinh: 915000, vn_hagiang: 895000, vn_hanam: 880000, vn_phuyen: 878000,
    vn_hoabinh: 875000, vn_yenbai: 850000, vn_tuyenquang: 805000, vn_langson: 805000,
    vn_laocai: 775000, vn_haugiang: 730000, vn_daknong: 675000, vn_quangtri: 650000,
    vn_dienbien: 645000, vn_ninhthuan: 600000, vn_kontum: 585000, vn_caobang: 545000,
    vn_laichau: 485000, vn_backan: 325000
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
  daftar('vn_utara', 'Vietnam Utara & Delta Merah (26 Provinsi/Kota)', VN_UTARA);
  daftar('vn_tengah', 'Vietnam Tengah & Dataran Tinggi (18 Provinsi/Kota)', VN_TENGAH);
  daftar('vn_selatan', 'Vietnam Selatan & Delta Mekong (19 Provinsi/Kota)', VN_SELATAN);
})(typeof window !== 'undefined' ? window : this);
