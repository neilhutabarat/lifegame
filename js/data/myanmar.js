/* myanmar.js — Peta Wilayah Myanmar rinci per Region/State -> District/Township -> Town/Ward/Village (Kyay Ywa).
   Menghubungkan koridor darat AH1/AH2 dari Thailand (Mae Sot–Myawaddy & Mae Sai–Tachileik) ke India (Tamu–Moreh) & Bangladesh (Maungdaw–Teknaf). */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var SE = 'Myanmar Tenggara & Yangon';
  var MM_TENGGARA = {
    mm_kayin: bangun(SE, 'Kayin State (Myawaddy–Hpa-an–Kawkareik)', [
      ['mm_kyn_myawaddy', 'Myawaddy (Pos Mae Sot AH1)', 16.6878, 98.5085, 'perbukitan', 'Myawaddy Ward 1|Ward 4 (Friendship Bridge)|Thingannyinaung|Shwe Kokko|Mekane|Lay Kay Kaw'],
      ['mm_kyn_kawkareik', 'Kawkareik & Myawaddy Dawna Highway', 16.5556, 98.2400, 'perbukitan', 'Kawkareik|Dawna Mountain Pass|Kyondoe|Tada-U|Hlaing Wa|Kyaikdon'],
      ['mm_kyn_hpaan', 'Hpa-an & Hlaingbwe', 16.8895, 97.6348, 'mulus', 'Hpa-an Central|Zwegabin|Saddan Cave|Kyauktan|Hlaingbwe|Paingkyon|Shwegun'],
      ['mm_kyn_hpapun', 'Hpapun & Thandaunggyi', 18.0650, 97.4450, 'gunung', 'Hpapun (Papun)|Kamamaung|Thandaunggyi|Leiktho|Bawgali'],
      ['mm_kyn_kyainseikgyi', 'Kyainseikgyi & Payathonzu', 16.0640, 98.1180, 'perbukitan', 'Kyainseikgyi|Phayar Thone Zu (Three Pagodas Pass)|Anankwin|Kyaikdon']
    ]),
    mm_mon: bangun(SE, 'Mon State (Mawlamyine–Thaton–Ye)', [
      ['mm_mon_thaton', 'Thaton, Kyaikto & Bilin', 16.9271, 97.3714, 'mulus', 'Thaton|Bilin|Kyaikto|Kyaiktiyo (Kinpun Camp)|Paung|Mottama|Zingyeik'],
      ['mm_mon_mawlamyine', 'Mawlamyine, Mudon & Thanbyuzayat', 16.4905, 97.6283, 'kota', 'Mawlamyine|Setse Beach|Kyaikmaraw|Mudon|Thanbyuzayat|Kyaikkhami|Chaungzon (Bilu)'],
      ['mm_mon_ye', 'Ye & Lamine', 15.2467, 97.8556, 'pesisir', 'Ye Township|Lamine|Khawzar|Abaw|Kabya Wa Beach']
    ]),
    mm_tanintharyi: bangun(SE, 'Tanintharyi Region (Dawei–Myeik–Kawthaung)', [
      ['mm_tni_dawei', 'Dawei, Maungmagan & Yebyu', 14.0823, 98.1915, 'pesisir', 'Dawei|Maungmagan Beach|Launglon|Thayetchaung|Yebyu|Nabule'],
      ['mm_tni_myeik', 'Myeik (Mergui) & Kepulauan Andaman', 12.4395, 98.6003, 'pesisir', 'Myeik|Kyunsu|Palaw|Tanintharyi|Macleod Island'],
      ['mm_tni_kawthaung', 'Kawthaung & Bokpyin (Gerbang Ranong Thailand)', 9.9824, 98.5503, 'pesisir', 'Kawthaung (Victoria Point)|Bokpyin|Karathuri|Khamaukgyi|Chan Phan']
    ]),
    mm_bago: bangun(SE, 'Bago Region (Bago–Taungoo–Pyay)', [
      ['mm_bgo_bago', 'Bago, Thanatpin & Waw', 17.3352, 96.4814, 'kota', 'Bago City|Shwemawdaw|Payagyi|Waw|Kawa|Thanatpin|Intagaw'],
      ['mm_bgo_taungoo', 'Taungoo, Nyaunglebin & Pyu', 18.9429, 96.4341, 'mulus', 'Taungoo|Oktwin|Pyu|Nyaunglebin|Kyauktaga|Penwegon'],
      ['mm_bgo_pyay', 'Pyay, Thayawady & Nattalin', 18.8246, 95.2222, 'mulus', 'Pyay (Sri Ksetra)|Shwedaung|Padaung|Thayawady|Letpadan|Gyobingauk|Paungde']
    ]),
    mm_yangon: bangun(SE, 'Yangon Region (4 Distrik Kota & Pelabuhan)', [
      ['mm_ygn_pusat', 'Yangon Kota (Kyauktada–Bahan–Sanchaung)', 16.7745, 96.1588, 'kota', 'Sule Pagoda|Kyauktada|Pabedan|Bahan (Shwedagon)|Dagon|Lanmadaw|Latha|Sanchaung'],
      ['mm_ygn_timur', 'Thingangyun, Tamwe, Yankin & South Dagon', 16.8250, 96.2000, 'kota', 'Tamwe|Yankin|Thingangyun|Thaketa|South Okkalapa|North Dagon|East Dagon'],
      ['mm_ygn_utara', 'Mingaladon, Insein, Hlaingthaya & Hlegu', 16.9110, 96.1420, 'kota', 'Mingaladon (Airport)|Insein|Mayangone|Hlaingthaya|Shwepyitha|Hlegu (Expressway Gate)|Taikkyi'],
      ['mm_ygn_selatan', 'Thanlyin, Thilawa & Dala', 16.7620, 96.2490, 'pelabuhan', 'Thanlyin|Thilawa Port SEZ|Kyauktan|Dala|Twante|Khayan']
    ]),
    mm_ayeyarwady: bangun(SE, 'Ayeyarwady Region (Pathein–Pyapon–Hinthada)', [
      ['mm_ayy_pathein', 'Pathein, Ngwesaung & Chaungtha', 16.7792, 94.7321, 'pesisir', 'Pathein|Chaungtha Beach|Ngwesaung Beach|Kangyidaunt|Thabaung|Ngapudaw'],
      ['mm_ayy_delta', 'Hinthada, Maubin, Myaungmya & Pyapon', 17.6494, 95.4570, 'mulus', 'Hinthada|Kyangin|Maubin|Nyaungdon|Myaungmya|Wakema|Bogale|Pyapon']
    ])
  };

  var CT = 'Myanmar Tengah (Naypyidaw–Mandalay)';
  var MM_TENGAH = {
    mm_naypyitaw: bangun(CT, 'Naypyidaw Union Territory (8 Township Lengkap)', [
      ['mm_npt_pusat', 'Zabuthiri, Dekkhinathiri & Ottarathiri', 19.7633, 96.0785, 'kota', 'Zabuthiri|Ottarathiri|Dekkhinathiri|Pobbathiri|Zeyarthiri|Upattasanti Pagoda'],
      ['mm_npt_luar', 'Pyinmana, Lewe & Tatkon', 19.7380, 96.2080, 'mulus', 'Pyinmana|Lewe|Tatkon|Naypyidaw Airport']
    ]),
    mm_magway: bangun(CT, 'Magway Region (5 Distrik: Magway–Minbu–Pakokku–Thayet–Gangaw)', [
      ['mm_mgw_magway', 'Magway, Yenangyaung & Chauk', 20.1496, 94.9325, 'mulus', 'Magway|Myothit|Yenangyaung|Chauk|Natmauk|Taungdwingyi'],
      ['mm_mgw_minbu', 'Minbu, Thayet & Aunglan', 20.1780, 94.8750, 'mulus', 'Minbu|Pwintbyu|Salin|Ngape|Thayet|Aunglan|Sinbaungwe'],
      ['mm_mgw_pakokku', 'Pakokku, Yesagyo & Gangaw (Yaw)', 21.3349, 95.0844, 'mulus', 'Pakokku|Yesagyo|Myaing|Pauk|Gangaw|Tilin|Saw']
    ]),
    mm_mandalay: bangun(CT, 'Mandalay Region (Mandalay–Bagan–Pyin Oo Lwin–Meiktila)', [
      ['mm_mdy_kota', 'Mandalay City, Amarapura & Patheingyi', 21.9588, 96.0891, 'kota', 'Chanayethazan|Aungmyaythazan (Mandalay Palace)|Mahaaungmyay|Chanmyathazi|Pyi Gyi Tagon|Amarapura (U Bein Bridge)|Patheingyi'],
      ['mm_mdy_utara', 'Pyin Oo Lwin, Kyaukse & Mogok', 22.0350, 96.4568, 'perbukitan', 'Pyin Oo Lwin|Madaya|Singu|Mogok (Ruby Land)|Kyaukse|Myittha|Tada-U'],
      ['mm_mdy_meiktila', 'Meiktila, Myingyan & Nyaung-U (Bagan)', 20.8778, 95.8584, 'mulus', 'Meiktila|Thazi|Pyawbwe|Yamethin|Myingyan|Nyaung-U (Old Bagan)|Kyaukpadaung (Mt. Popa)']
    ]),
    mm_shan: bangun(CT, 'Shan State (Selatan, Utara & Timur · Taunggyi–Lashio–Tachileik)', [
      ['mm_shn_taunggyi', 'Taunggyi, Kalaw & Danau Inle', 20.7892, 97.0378, 'gunung', 'Taunggyi|Nyaungshwe (Danau Inle)|Kalaw|Aungban|Pindaya|Ywangan|Pinlaung'],
      ['mm_shn_loilem', 'Loilem, Panglong & Namsang', 20.9250, 97.5650, 'gunung', 'Loilem|Panglong|Lai-Hka|Namsang|Kunhing|Langkho|Mong Nai'],
      ['mm_shn_lashio', 'Lashio, Hsipaw, Kyaukme & Muse', 22.9359, 97.7498, 'perbukitan', 'Lashio|Hsipaw|Kyaukme|Nawnghkio|Kutkai|Muse (Ruili Gate)|Namhkam|Laukkai'],
      ['mm_shn_kengtung', 'Kengtung, Mongla & Mong Hsat', 21.2930, 99.6080, 'gunung', 'Kengtung|Mong Yang|Mong La|Mong Hpayak|Mong Hsat|Mong Ton'],
      ['mm_shn_tachileik', 'Tachileik (Pos Mae Sai TH & Segitiga Emas)', 20.4481, 99.8808, 'perbukitan', 'Tachileik|Wankaung|Makaho Kham|San Sai|Tarlay|Xieng Kok Crossing']
    ]),
    mm_kayah: bangun(CT, 'Kayah State (Loikaw–Bawlakhe)', [
      ['mm_kyh_loikaw', 'Loikaw, Demoso & Hpruso', 19.6742, 97.2094, 'perbukitan', 'Loikaw|Demoso|Hpruso|Shadaw|Bawlakhe|Hpasawng|Mese']
    ])
  };

  var NW = 'Myanmar Barat & Utara (Gerbang India & Bangladesh)';
  var MM_BARAT_UTARA = {
    mm_sagaing: bangun(NW, 'Sagaing Region (Sagaing–Monywa–Shwebo–Kalay–Tamu)', [
      ['mm_sgg_monywa', 'Sagaing, Monywa & Yinmabin', 22.1086, 95.1358, 'mulus', 'Sagaing|Myinmu|Monywa|Chaung-U|Budalin|Yinmabin|Salingyi|Pale'],
      ['mm_sgg_shwebo', 'Shwebo, Katha & Homalin', 22.5692, 95.6981, 'mulus', 'Shwebo|Khin-U|Ye-U|Kanbalu|Kawlin|Katha|Indaw|Homalin|Hkamti'],
      ['mm_sgg_kalay', 'Kale (Kalaymyo), Mawlaik & Tamu (Pos Moreh India)', 24.2167, 94.3100, 'perbukitan', 'Kalaymyo|Kalewa|Mawlaik|Mingin|Khampat|Tamu (Myanmar–India Friendship Gate)|Namphalong']
    ]),
    mm_chin: bangun(NW, 'Chin State (Hakha–Falam–Tedim–Mindat)', [
      ['mm_chn_hakha', 'Hakha, Falam & Rikhawdar', 22.6445, 93.6108, 'gunung', 'Hakha|Thantlang|Falam|Rikhawdar (Zokhawthar India Gate)|Tedim|Tonzang'],
      ['mm_chn_mindat', 'Mindat, Matupi & Paletwa', 21.3700, 93.9800, 'gunung', 'Mindat|Kanpetlet (Mt. Victoria)|Matupi|Paletwa|Sami']
    ]),
    mm_rakhine: bangun(NW, 'Rakhine State (Sittwe–Mrauk U–Thandwe–Maungdaw)', [
      ['mm_rkh_sittwe', 'Sittwe, Mrauk U & Ponnagyun', 20.1462, 92.8984, 'pesisir', 'Sittwe|Ponnagyun|Pauktaw|Mrauk U|Kyauktaw|Minbya'],
      ['mm_rkh_selatan', 'Kyaukphyu, Taungup & Thandwe (Ngapali)', 18.4628, 94.3672, 'pesisir', 'Kyaukphyu|Ramree|Manaung|Ann|Taungup|Thandwe (Ngapali Beach)|Gwa'],
      ['mm_rkh_maungdaw', 'Maungdaw & Buthidaung (Pos Teknaf BD)', 20.8180, 92.3660, 'pesisir', 'Maungdaw (Sungai Naf)|Kanyindan|Aleythankyaw|Buthidaung|Rathedaung|Taungpyoletwea']
    ]),
    mm_kachin: bangun(NW, 'Kachin State (Myitkyina–Bhamo–Putao–Hpakant)', [
      ['mm_kcn_myitkyina', 'Myitkyina, Waingmaw & Putao', 25.3833, 97.4000, 'gunung', 'Myitkyina|Myitsone|Waingmaw|Chipwi|Sumprabum|Putao|Machanbaw'],
      ['mm_kcn_bhamo', 'Bhamo, Mohnyin & Hpakant', 24.2526, 97.2336, 'perbukitan', 'Bhamo|Shwegu|Mansi|Mohnyin|Indawgyi Lake|Mogaung|Hpakant|Tanaing']
    ])
  };

  var PENDUDUK_MM = {
    mm_kayin: 1580000, mm_mon: 2050000, mm_tanintharyi: 1410000, mm_bago: 4870000,
    mm_yangon: 7360000, mm_ayeyarwady: 6180000, mm_naypyitaw: 1160000, mm_magway: 3920000,
    mm_mandalay: 6170000, mm_shan: 5820000, mm_kayah: 290000, mm_sagaing: 5320000,
    mm_chin: 480000, mm_rakhine: 3190000, mm_kachin: 1690000
  };

  var IBADAH_MM = {
    mm_ygn_pusat: ['Shwedagon Pagoda', 'Sule Pagoda', 'Bengali Sunni Jameh Mosque', 'St Mary\'s Cathedral Yangon'],
    mm_mdy_kota: ['Mahamuni Buddha Temple', 'Kuthodaw Pagoda', 'June Mosque Mandalay'],
    mm_kyn_myawaddy: ['Masjid Jamek Myawaddy', 'Shwe Myin Wun Pagoda'],
    mm_sgg_kalay: ['Masjid Tamu', 'Shwezigon Tamu']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_MM, { luarNegeri: true, negara: 'mm', penduduk: PENDUDUK_MM }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('mm_tenggara', 'Myanmar Tenggara & Yangon', MM_TENGGARA);
  daftar('mm_tengah', 'Myanmar Tengah (Mandalay)', MM_TENGAH);
  daftar('mm_barat_utara', 'Myanmar Barat & Utara', MM_BARAT_UTARA);
})(typeof window !== 'undefined' ? window : this);
