/* bangladesh.js — Peta Wilayah Bangladesh rinci per Division -> Zila/Upazila -> Union/Pourashava/Gram.
   Menghubungkan koridor darat dari Myanmar (Teknaf–Maungdaw) ke India (Benapole–Petrapole, Tamabil–Dawki, Banglabandha–Siliguri). */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var CT = 'Bangladesh Tengah & Timur';
  var BD_TIMUR = {
    bd_dhaka: bangun(CT, 'Dhaka Division (Ibu Kota)', [
      ['bd_dhk_kota', 'Dhaka Metropolitan (Motijheel & Gulshan)', 23.8103, 90.4125, 'kota', 'Motijheel|Gulshan|Banani|Dhanmondi|Uttara|Mirpur|Old Dhaka (Lalbagh)'],
      ['bd_dhk_gazipur', 'Gazipur, Narayanganj & Tangail', 23.9999, 90.4203, 'kota', 'Tongi|Gazipur Sadar|Narayanganj|Savar|Tangail|Elenga (Jamuna Approach)|Manikganj']
    ]),
    bd_chattogram: bangun(CT, 'Chattogram Division (Teknaf–Cumilla)', [
      ['bd_ctg_kota', 'Chattogram City & Sitakunda', 22.3569, 91.7832, 'kota', 'Agrabad|Patenga|Chattogram Port|Sitakunda|Mirsharai|Feni|Cumilla (Daudkandi)'],
      ['bd_ctg_coxs', 'Cox\'s Bazar & Teknaf (Pos Maungdaw MM)', 21.4272, 92.0058, 'pesisir', 'Cox\'s Bazar|Inani|Ramu|Ukhiya|Teknaf Land Port (Naf River)|Shah Porir Dwip']
    ]),
    bd_sylhet: bangun(CT, 'Sylhet Division (Tamabil — Pos Dawki IN)', [
      ['bd_syl_kota', 'Sylhet, Tamabil & Sreemangal', 24.8949, 91.8687, 'mulus', 'Sylhet Sadar|Zindabazar|Jaflong|Tamabil Land Port (Meghalaya Gate)|Sreemangal|Moulvibazar|Habiganj']
    ]),
    bd_mymensingh: bangun(CT, 'Mymensingh Division', [
      ['bd_mym_kota', 'Mymensingh, Jamalpur & Sherpur', 24.7471, 90.4203, 'mulus', 'Mymensingh Sadar|Trishal|Bhaluka|Jamalpur|Sherpur|Netrokona']
    ]),
    bd_barishal: bangun(CT, 'Barishal Division (Jembatan Padma Selatan)', [
      ['bd_brs_kota', 'Barishal, Bhola & Kuakata', 22.7010, 90.3535, 'pesisir', 'Barishal Sadar|Jhalokati|Pirojpur|Patuakhali|Kuakata Sea Beach|Bhola']
    ])
  };

  var BR = 'Bangladesh Barat & Utara (Gerbang India)';
  var BD_BARAT = {
    bd_khulna: bangun(BR, 'Khulna Division (Benapole–Jashore)', [
      ['bd_khl_benapole', 'Benapole & Jashore (Pos Petrapole IN)', 23.0419, 88.8961, 'mulus', 'Benapole Land Port (AH1)|Sharsha|Jhikargacha|Jashore Sadar|Magura'],
      ['bd_khl_khulna', 'Khulna & Mongla (Sundarbans)', 22.8456, 89.5403, 'pesisir', 'Khulna Sadar|Daulatpur|Bagerhat (Sixty Dome)|Mongla Port|Satkhira|Bhomra Land Port']
    ]),
    bd_rajshahi: bangun(BR, 'Rajshahi Division (Jamuna Bridge)', [
      ['bd_rjs_kota', 'Rajshahi, Bogura & Sirajganj', 24.3745, 88.6042, 'mulus', 'Rajshahi Sadar|Padma Riverbank|Natore|Sirajganj (Bangabandhu Bridge)|Bogura|Pabna']
    ]),
    bd_rangpur: bangun(BR, 'Rangpur Division (Banglabandha–Siliguri)', [
      ['bd_rng_kota', 'Rangpur, Dinajpur & Banglabandha', 25.7439, 89.2752, 'mulus', 'Rangpur Sadar|Saidpur|Dinajpur|Hili Land Port|Panchagarh|Tetulia|Banglabandha (Pos Phulbari Siliguri)']
    ])
  };

  var PENDUDUK_BD = {
    bd_dhaka: 44200000, bd_chattogram: 33200000, bd_sylhet: 11000000, bd_mymensingh: 12200000,
    bd_barishal: 9100000, bd_khulna: 17400000, bd_rajshahi: 20300000, bd_rangpur: 17600000
  };

  var IBADAH_BD = {
    bd_dhk_kota: ['Baitul Mukarram National Mosque', 'Star Mosque (Tara Masjid)', 'Dhakeshwari Temple'],
    bd_ctg_kota: ['Anderkilla Shahi Jame Mosque', 'Chandanpura Mosque'],
    bd_khl_khulna: ['Sixty Dome Mosque (Shat Gombuj Masjid Bagerhat)'],
    bd_syl_kota: ['Hazrat Shahjalal Mazar Sharif', 'Shahi Eidgah Sylhet']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_BD, { luarNegeri: true, negara: 'bd', penduduk: PENDUDUK_BD }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('bd_timur', 'Bangladesh Tengah & Timur', BD_TIMUR);
  daftar('bd_barat', 'Bangladesh Barat & Utara', BD_BARAT);
})(typeof window !== 'undefined' ? window : this);
