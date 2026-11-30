/* brunei.js — Data DASAR Negara Brunei Darussalam: 4 Daerah (Brunei-Muara, Belait, Tutong, Temburong) + mukim utama + GPS perkiraan + medan jalan.
   Status: kerangka (tahap 1). Daerah = "kabupaten", mukim/kota utama = "kecamatan", kampung = "desa".
   TODO (dilengkapi kemudian): seluruh mukim & kampung, koordinat presisi. Luar negeri: tersembunyi sampai pemain melintas batas (js/ln_aturan.js).
   Id berawalan bn_. Didaftarkan modular ke window.KK_WILAYAH. */
(function (g) {
  'use strict';
  function bangun(prov, nama, baris) {
    return { nama: nama, prov: prov, kec: baris.map(function (b) { return { id: b[0], nama: b[1], lat: b[2], lon: b[3], medan: b[4], desa: b[5].split('|') }; }) };
  }
  var P = 'Brunei Darussalam';
  var BRUNEI = {
    bn_muara: bangun(P, 'Daerah Brunei-Muara', [
      ['bn_bm_bsb', 'Bandar Seri Begawan', 4.8903, 114.9422, 'kota', 'Kampong Ayer|Kampong Kianggeh|Gadong|Kiulap|Sungai Akar'],
      ['bn_bm_gadong', 'Mukim Gadong', 4.9100, 114.9100, 'kota', 'Gadong|Bandar Seri Begawan Timur|Kg Batu Marang'],
      ['bn_bm_berakas', 'Mukim Berakas', 4.9500, 114.9300, 'mulus', 'Berakas|Jerudong|Lapau|Kota Batu'],
      ['bn_bm_sengkurong', 'Mukim Sengkurong', 4.9100, 114.8300, 'mulus', 'Sengkurong|Kota Batu|Tanjong Nangka'],
      ['bn_bm_muara', 'Muara', 5.0300, 115.0700, 'mulus', 'Pelabuhan Muara|Serasa|Kampong Serasa']
    ]),
    bn_belait: bangun(P, 'Daerah Belait', [
      ['bn_bl_kbelait', 'Kuala Belait', 4.5830, 114.2000, 'kota', 'Kuala Belait|Kg Pandan|Kg Tanjong Pelumpong'],
      ['bn_bl_seria', 'Seria', 4.6100, 114.3200, 'mulus', 'Seria|Panaga|Badas'],
      ['bn_bl_labi', 'Labi', 4.3200, 114.4500, 'bergelombang', 'Labi|Bukit Sawat']
    ]),
    bn_tutong: bangun(P, 'Daerah Tutong', [
      ['bn_tt_tutong', 'Tutong', 4.8000, 114.6500, 'mulus', 'Pekan Tutong|Kg Kiudang|Kg Bukit Panggal'],
      ['bn_tt_telisai', 'Telisai', 4.7000, 114.5000, 'mulus', 'Telisai|Lumut|Keriam']
    ]),
    bn_temburong: bangun(P, 'Daerah Temburong', [
      ['bn_tb_bangar', 'Bangar', 4.7100, 115.0700, 'mulus', 'Pekan Bangar|Kg Selapon'],
      ['bn_tb_batuapoi', 'Batu Apoi', 4.5500, 115.1500, 'tanah', 'Batu Apoi|Ulu Temburong']
    ])
  };
  var PENDUDUK_BN = { bn_muara: 320000, bn_belait: 70000, bn_tutong: 50000, bn_temburong: 10000 };
  var IBADAH_BN = { bn_bm_bsb: ['Masjid Omar Ali Saifuddien', 'Masjid Jame\' Asr Hassanil Bolkiah'], bn_bm_gadong: ['Masjid Kampung Kiarong'] };
  var a = ['brunei', 'Brunei Darussalam', BRUNEI, null, IBADAH_BN, { luarNegeri: true, negara: 'bn', penduduk: PENDUDUK_BN }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
