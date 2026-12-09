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
    mm_kayin: bangun(SE, 'Kayin State (Myawaddy–Hpa-an)', [
      ['mm_kyn_myawaddy', 'Myawaddy (Pos Mae Sot AH1)', 16.6878, 98.5085, 'perbukitan', 'Myawaddy Ward 1|Ward 4 (Friendship Bridge)|Thingannyinaung|Kawkareik|Dawna Range|Kyondoe'],
      ['mm_kyn_hpaan', 'Hpa-an & Hlaingbwe', 16.8895, 97.6348, 'mulus', 'Hpa-an Central|Zwegabin|Kyauktan|Hlaingbwe|Paingkyon|Myingyan Kone'],
      ['mm_kyn_kyainseikgyi', 'Kyainseikgyi & Myawaddy Selatan', 16.0640, 98.1180, 'perbukitan', 'Kyainseikgyi|Phayar Thone Zu (Three Pagodas Pass)|Kyaikdon']
    ]),
    mm_mon: bangun(SE, 'Mon State (Mawlamyine & Thaton)', [
      ['mm_mon_thaton', 'Thaton & Kyaikto (Golden Rock)', 16.9271, 97.3714, 'mulus', 'Thaton|Bilin|Kyaikto|Kyaiktiyo (Kinpun Camp)|Paung|Mottama'],
      ['mm_mon_mawlamyine', 'Mawlamyine & Ye', 16.4905, 97.6283, 'kota', 'Mawlamyine|Mudon|Thanbyuzayat|Kyaikkhami|Ye|Lamine']
    ]),
    mm_tanintharyi: bangun(SE, 'Tanintharyi Region (Dawei & Kawthaung)', [
      ['mm_tni_dawei', 'Dawei, Myeik & Kawthaung', 14.0823, 98.1915, 'pesisir', 'Dawei|Launglon|Thayetchaung|Myeik|Bokpyin|Kawthaung (Ranong Border)']
    ]),
    mm_bago: bangun(SE, 'Bago Region', [
      ['mm_bgo_bago', 'Bago & Waw', 17.3352, 96.4814, 'kota', 'Bago City|Shwemawdaw|Payagyi|Waw|Nyaunglebin|Kawa|Thanatpin'],
      ['mm_bgo_pyay', 'Pyay & Taungoo', 18.8246, 95.2222, 'mulus', 'Pyay|Shwedaung|Padaung|Taungoo|Oktwin|Pyu']
    ]),
    mm_yangon: bangun(SE, 'Yangon Region', [
      ['mm_ygn_pusat', 'Yangon Kota (Kyauktada & Bahan)', 16.7745, 96.1588, 'kota', 'Sule Pagoda|Kyauktada|Pabedan|Bahan (Shwedagon)|Dagon|Tamwe|Mingala Taungnyunt'],
      ['mm_ygn_utara', 'Mingaladon, Hlegu & Thanlyin', 16.9110, 96.1420, 'kota', 'Mingaladon (Airport)|Insein|Hlaingthaya|Hlegu (Expressway Gate)|Thanlyin|Thilawa']
    ]),
    mm_ayeyarwady: bangun(SE, 'Ayeyarwady Region (Pathein)', [
      ['mm_ayy_pathein', 'Pathein, Hinthada & Ngapudaw', 16.7792, 94.7321, 'pesisir', 'Pathein|Chaungtha|Ngwesaung|Hinthada|Maubin|Nyaungdon|Bogale']
    ])
  };

  var CT = 'Myanmar Tengah (Naypyidaw–Mandalay)';
  var MM_TENGAH = {
    mm_naypyitaw: bangun(CT, 'Naypyidaw Union Territory', [
      ['mm_npt_pusat', 'Zabuthiri & Dekkhinathiri', 19.7633, 96.0785, 'kota', 'Zabuthiri|Ottarathiri|Dekkhinathiri|Pyinmana|Lewe|Tatkon']
    ]),
    mm_magway: bangun(CT, 'Magway Region (Bagan Selatan)', [
      ['mm_mgw_magway', 'Magway, Minbu & Pakokku', 20.1496, 94.9325, 'mulus', 'Magway|Minbu|Yenangyaung|Chauk|Pakokku|Gangaw']
    ]),
    mm_mandalay: bangun(CT, 'Mandalay Region', [
      ['mm_mdy_kota', 'Mandalay City & Amarapura', 21.9588, 96.0891, 'kota', 'Chanayethazan|Aungmyaythazan (Mandalay Palace)|Mahaaungmyay|Amarapura|Sagaing Bridge'],
      ['mm_mdy_meiktila', 'Meiktila, Bagan & Pyin Oo Lwin', 20.8778, 95.8584, 'mulus', 'Meiktila|Nyaung-U (Bagan)|Kyaukpadaung (Popa)|Pyin Oo Lwin|Kyaukse']
    ]),
    mm_shan: bangun(CT, 'Shan State (Taunggyi–Tachileik)', [
      ['mm_shn_taunggyi', 'Taunggyi, Kalaw & Inle', 20.7892, 97.0378, 'gunung', 'Taunggyi|Nyaungshwe (Danau Inle)|Kalaw|Aungban|Loilem'],
      ['mm_shn_lashio', 'Lashio & Muse (Gerbang Tiongkok)', 22.9359, 97.7498, 'perbukitan', 'Lashio|Hsipaw|Kyaukme|Kutkai|Muse (Ruili Gate)'],
      ['mm_shn_tachileik', 'Kengtung & Tachileik (Pos Mae Sai TH)', 20.4481, 99.8808, 'perbukitan', 'Tachileik|Wankaung|Makaho Kham|Mong Hpayak|Kengtung']
    ]),
    mm_kayah: bangun(CT, 'Kayah State (Loikaw)', [
      ['mm_kyh_loikaw', 'Loikaw & Demoso', 19.6742, 97.2094, 'perbukitan', 'Loikaw|Demoso|Bawlakhe|Pruso']
    ])
  };

  var NW = 'Myanmar Barat & Utara (Gerbang India & Bangladesh)';
  var MM_BARAT_UTARA = {
    mm_sagaing: bangun(NW, 'Sagaing Region (Tamu — Gerbang India)', [
      ['mm_sgg_monywa', 'Sagaing & Monywa', 22.1086, 95.1358, 'mulus', 'Sagaing|Monywa|Chaung-U|Shwebo|Ye-U'],
      ['mm_sgg_kalay', 'Kale (Kalaymyo) & Tamu (Pos Moreh India)', 24.2167, 94.3100, 'perbukitan', 'Kalaymyo|Gangaw Road|Tamu (Myanmar–India Friendship Gate)|Namphalong|Nanphalon|Khampat']
    ]),
    mm_chin: bangun(NW, 'Chin State (Hakha & Rikhawdar)', [
      ['mm_chn_hakha', 'Hakha, Falam & Tedim', 22.6445, 93.6108, 'gunung', 'Hakha|Falam|Rikhawdar (Zokhawthar India Gate)|Tedim|Mindat']
    ]),
    mm_rakhine: bangun(NW, 'Rakhine State (Sittwe & Maungdaw)', [
      ['mm_rkh_sittwe', 'Sittwe, Kyaukphyu & Ngapali', 20.1462, 92.8984, 'pesisir', 'Sittwe|Mrauk U|Kyaukphyu|Thandwe (Ngapali Beach)|Gwa'],
      ['mm_rkh_maungdaw', 'Maungdaw & Buthidaung (Pos Teknaf BD)', 20.8180, 92.3660, 'pesisir', 'Maungdaw (Sungai Naf)|Kanyindan|Buthidaung|Taungpyoletwea']
    ]),
    mm_kachin: bangun(NW, 'Kachin State (Myitkyina)', [
      ['mm_kcn_myitkyina', 'Myitkyina & Bhamo', 25.3833, 97.4000, 'gunung', 'Myitkyina|Waingmaw|Bhamo|Putao|Mohnyin|Hpakant']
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
