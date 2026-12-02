/* brunei.js — Data LENGKAP Negara Brunei Darussalam: 4 Daerah (Brunei-Muara, Belait, Tutong, Temburong) · 39 Mukim + Kampung + GPS + medan jalan.
   Daerah = "kabupaten", mukim = "kecamatan", kampung = "desa".
   Luar negeri: tersembunyi sampai pemain melintas batas (js/ln_aturan.js).
   Id berawalan bn_. Didaftarkan modular ke window.KK_WILAYAH. */
(function (g) {
  'use strict';
  function bangun(prov, nama, baris) {
    return { nama: nama, prov: prov, kec: baris.map(function (b) { return { id: b[0], nama: b[1], lat: b[2], lon: b[3], medan: b[4], desa: b[5].split('|') }; }) };
  }
  var P = 'Brunei Darussalam';
  var BRUNEI = {
    bn_muara: bangun(P, 'Daerah Brunei-Muara', [
      ['bn_bm_bsb', 'Bandar Seri Begawan', 4.8903, 114.9422, 'kota', 'Kampong Ayer|Kianggeh|Pusat Bandar|Tamoi|Saba|Peramu|Sungai Kebun|Burong Pingai Ayer|Lorong Sikuna'],
      ['bn_bm_gadong', 'Mukim Gadong A & B', 4.9100, 114.9100, 'kota', 'Gadong|Kiarong|Kiulap|Menglait|Rimba|Tungku|Katok|Mata-Mata|Batu Bersurat|Pengkalan Gadong'],
      ['bn_bm_berakas', 'Mukim Berakas A & B', 4.9500, 114.9300, 'mulus', 'Berakas|Lambak Kanan|Lambak Kiri|Delima|Anggerek Desa|Madang|Manggis|Salambigar|Sungai Akar|Subok|Sungai Tilong'],
      ['bn_bm_sengkurong', 'Mukim Sengkurong', 4.9100, 114.8300, 'mulus', 'Sengkurong|Jerudong|Mulaut|Tanjong Nangka|Pasai|Kulapis|Katimahar|Lugu|Selayun'],
      ['bn_bm_muara', 'Mukim Serasa', 5.0300, 115.0700, 'mulus', 'Pekan Muara|Serasa|Kapok|Meragang|Sabun|Pelumpong'],
      ['bn_bm_kilanas', 'Mukim Kilanas', 4.8700, 114.8750, 'mulus', 'Kilanas|Bunut|Bengkurong|Madewa|Sinarubai|Tanjong Bunut|Jangsak|Telanai'],
      ['bn_bm_mentiri', 'Mukim Mentiri', 4.9700, 115.0200, 'mulus', 'Mentiri|Batu Marang|Sungai Besar|Sungai Buloh|Salambigar|Tanah Jambu|Panchor'],
      ['bn_bm_kotabatu', 'Mukim Kota Batu', 4.8850, 114.9750, 'mulus', 'Kota Batu|Pintu Malim|Sungai Lampai|Subok|Belimbing|Pudak|Menunggol|Sungai Matan'],
      ['bn_bm_lumapas', 'Mukim Lumapas', 4.8350, 114.9350, 'mulus', 'Lumapas|Kasat|Lupak Luas|Tarap Bau|Putat|Buang Sakar|Pengkalan Batu'],
      ['bn_bm_pbatu', 'Mukim Pengkalan Batu', 4.7850, 114.8250, 'bergelombang', 'Pengkalan Batu|Bebuloh|Batu Ampar|Wasan|Imang|Junjongan|Limau Manis|Kuala Lurah']
    ]),
    bn_belait: bangun(P, 'Daerah Belait', [
      ['bn_bl_kbelait', 'Kuala Belait', 4.5830, 114.2000, 'kota', 'Pekan Kuala Belait|Kg Pandan|Mumong|Sungai Teraban|Rasau|Kg Melayu Asli'],
      ['bn_bl_seria', 'Mukim Seria', 4.6100, 114.3200, 'mulus', 'Pekan Seria|Panaga|Lorong Tiga Selatan|Perpindahan Panaga|Badas'],
      ['bn_bl_liang', 'Mukim Liang', 4.6750, 114.4800, 'mulus', 'Lumut|Sungai Liang|Tunggulian|Agis-Agis|Anduki|Sg Bakong'],
      ['bn_bl_kbalai', 'Mukim Kuala Balai', 4.5250, 114.2850, 'bergelombang', 'Kuala Balai|Mendaram|Sg Damit'],
      ['bn_bl_labi', 'Mukim Labi', 4.3200, 114.4500, 'bergelombang', 'Labi|Rampayoh|Mendaram Besar|Mendaram Kecil|Teraja|Sg Mau'],
      ['bn_bl_bukitsawat', 'Mukim Bukit Sawat', 4.4450, 114.4000, 'bergelombang', 'Bukit Sawat|Merangking|Sg Ubar|Apak-Apak|Kukub'],
      ['bn_bl_sukang', 'Mukim Sukang', 4.2500, 114.6200, 'tanah', 'Sukang|Apan|Biadong|Dungun'],
      ['bn_bl_melilas', 'Mukim Melilas', 4.1500, 114.7000, 'tanah', 'Melilas|Batu Melintang|Tempinak']
    ]),
    bn_tutong: bangun(P, 'Daerah Tutong', [
      ['bn_tt_tutong', 'Mukim Pekan Tutong', 4.8000, 114.6500, 'mulus', 'Pekan Tutong|Bukit Bendera|Sengkarai|Penabai|Kuala Tutong|Petani|Panchor Papan'],
      ['bn_tt_telisai', 'Mukim Telisai', 4.7000, 114.5000, 'mulus', 'Telisai|Danau|Tumpuan Ugas|Bukit Beruang|Penyatang'],
      ['bn_tt_keriam', 'Mukim Keriam', 4.8350, 114.7250, 'mulus', 'Keriam|Bukit Panggal|Luagan Dudok|Sinaut|Sungai Kelugos|Kupang'],
      ['bn_tt_kiudang', 'Mukim Kiudang', 4.7650, 114.7750, 'bergelombang', 'Kiudang|Birau|Bakiau|Pad Nunok|Mungkom'],
      ['bn_tt_lamunin', 'Mukim Lamunin', 4.6850, 114.7250, 'bergelombang', 'Lamunin|Layong|Panchong|Menengah|Biong'],
      ['bn_tt_tanjongmaya', 'Mukim Tanjong Maya', 4.7500, 114.6600, 'mulus', 'Tanjong Maya|Lubok Pulau|Penapar|Sebakit'],
      ['bn_tt_ukong', 'Mukim Ukong', 4.6350, 114.6500, 'bergelombang', 'Ukong|Long Mayan|Bukit|Pak Bidang'],
      ['bn_tt_rambai', 'Mukim Rambai', 4.5500, 114.7600, 'tanah', 'Rambai|Benutan|Merimbun|Supon']
    ]),
    bn_temburong: bangun(P, 'Daerah Temburong', [
      ['bn_tb_bangar', 'Mukim Bangar', 4.7100, 115.0700, 'mulus', 'Pekan Bangar|Menengah|Parit|Belais|Buda-Buda|Sungai Tanit|Ujong Jalan'],
      ['bn_tb_batuapoi', 'Mukim Batu Apoi', 4.5500, 115.1500, 'bergelombang', 'Batu Apoi|Lakiun|Negalang|Selapon|Sg Radang|Simbatang'],
      ['bn_tb_labu', 'Mukim Labu', 4.8050, 115.1400, 'mulus', 'Labu Estate|Piasau-Piasau|Senukoh|Ayam-Ayam'],
      ['bn_tb_bokok', 'Mukim Bokok', 4.6600, 115.0600, 'bergelombang', 'Bokok|Rataie|Buda-Buda|Maniup|Lepong Baru'],
      ['bn_tb_amo', 'Mukim Amo', 4.5200, 115.1200, 'tanah', 'Amo|Batang Duri|Sibulu|Sumbiling|Ulu Temburong|Biang']
    ])
  };
  var PENDUDUK_BN = { bn_muara: 320000, bn_belait: 70000, bn_tutong: 50000, bn_temburong: 10000 };
  var IBADAH_BN = { bn_bm_bsb: ['Masjid Omar Ali Saifuddien', 'Masjid Jame\' Asr Hassanil Bolkiah'], bn_bm_gadong: ['Masjid Kampung Kiarong'] };
  var a = ['brunei', 'Brunei Darussalam', BRUNEI, null, IBADAH_BN, { luarNegeri: true, negara: 'bn', penduduk: PENDUDUK_BN }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
