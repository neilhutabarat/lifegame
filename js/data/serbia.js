/* serbia.js — Peta Wilayah Republik Serbia LENGKAP 25/25 Distrik (Okrug + Kota Beograd).
   Menghubungkan Bulgaria (Gradina), Rumania (Vatin & Iron Gates), Hungaria (Horgoš), Kroasia (Batrovci), Bosnia, Montenegro, dan Makedonia Utara (Preševo). Zona waktu CET (UTC+1). */
(function (g) {
  'use strict';
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var BGD = 'Beograd & Vojvodina (8 Distrik)';
  var RS_UTARA = {
    rs_beograd: bangun(BGD, 'Belgrade / Beograd (Ibu Kota · Kalemegdan & Sava–Danube)', [
      ['rs_beg_kota', 'Stari Grad, Novi Beograd & Zemun', 44.7866, 20.4489, 'kota', 'Kalemegdan Fortress|Knez Mihailova|Bajrakli Mosque|Ada Ciganlija']
    ]),
    rs_backa_sel: bangun(BGD, 'South Bačka (Novi Sad · Benteng Petrovaradin)', [
      ['rs_nvs_kota', 'Novi Sad, Petrovaradin & Fruška Gora', 45.2671, 19.8335, 'kota', 'Petrovaradin Fortress|Liberty Square|Fruška Gora|Sremski Karlovci']
    ]),
    rs_backa_utr: bangun(BGD, 'North Bačka (Subotica & Pos Horgoš ↔ Szeged Hungaria)', [
      ['rs_sub_kota', 'Subotica, Palić Lake & Horgoš Border', 46.1005, 19.6651, 'tol', 'Subotica City Hall|Palić Lake|Horgoš Border (↔ Hungaria)|Bačka Topola']
    ]),
    rs_backa_brt: bangun(BGD, 'West Bačka (Sombor)', [
      ['rs_som_kota', 'Sombor & Apatin Danube', 45.7742, 19.1122, 'mulus', 'Sombor|Apatin|Kula|Odžaci']
    ]),
    rs_banat_utr: bangun(BGD, 'North Banat (Kikinda & Senta)', [
      ['rs_kik_kota', 'Kikinda, Senta & Kanjiža', 45.8297, 20.4653, 'mulus', 'Kikinda|Senta|Kanjiža|Ada']
    ]),
    rs_banat_teng: bangun(BGD, 'Central Banat (Zrenjanin)', [
      ['rs_zre_kota', 'Zrenjanin & Carska Bara', 45.3836, 20.3819, 'mulus', 'Zrenjanin|Carska Bara|Novi Bečej|Sečanj']
    ]),
    rs_banat_sel: bangun(BGD, 'South Banat (Pančevo & Pos Vatin ↔ Timișoara Rumania)', [
      ['rs_pan_kota', 'Pančevo, Vršac & Vatin Border', 44.8708, 20.6403, 'mulus', 'Pančevo|Vršac Tower|Vatin Border (↔ Rumania)|Deliblato Sands']
    ]),
    rs_srem: bangun(BGD, 'Srem (Sremska Mitrovica & Pos Batrovci ↔ Kroasia)', [
      ['rs_srm_kota', 'Sremska Mitrovica, Ruma & Batrovci A3', 44.9764, 19.6122, 'tol', 'Sremska Mitrovica (Sirmium)|Ruma|Inđija|Batrovci (↔ Kroasia)']
    ])
  };

  var SUM = 'Šumadija & Serbia Barat (8 Distrik)';
  var RS_BARAT = {
    rs_macva: bangun(SUM, 'Mačva (Šabac & Loznica ↔ Bosnia)', [
      ['rs_sab_kota', 'Šabac, Loznica & Banja Koviljača', 44.7489, 19.6908, 'mulus', 'Šabac|Loznica|Tršić|Mali Zvornik Border']
    ]),
    rs_kolubara: bangun(SUM, 'Kolubara (Valjevo & Divčibare)', [
      ['rs_val_kota', 'Valjevo, Divčibare & Lajkovac', 44.2751, 19.8982, 'bukit', 'Valjevo Tešnjar|Divčibare|Petnica|Ub']
    ]),
    rs_moravica: bangun(SUM, 'Moravica (Čačak & Ngarai Ovčar-Kablar)', [
      ['rs_cac_kota', 'Čačak, Gornji Milanovac & Guča', 43.8914, 20.3497, 'bukit', 'Čačak|Ovčar-Kablar Gorge|Gornji Milanovac|Guča']
    ]),
    rs_zlatibor: bangun(SUM, 'Zlatibor (Užice, Tara & Pos Dobrakovo ↔ Montenegro)', [
      ['rs_zla_kota', 'Užice, Zlatibor, Tara & Prijepolje', 43.8556, 19.8425, 'gunung', 'Zlatibor Resort|Šargan Eight Mokra Gora|Tara Park|Dobrakovo (↔ Montenegro)']
    ]),
    rs_sumadija: bangun(SUM, 'Šumadija (Kragujevac — Kota Otomotif Serbia)', [
      ['rs_krg_kota', 'Kragujevac, Topola Oplenac & Aranđelovac', 44.0128, 20.9114, 'kota', 'Kragujevac|Oplenac Topola|Aranđelovac|Šumarice']
    ]),
    rs_pomoravlje: bangun(SUM, 'Pomoravlje (Jagodina & Biara Manasija)', [
      ['rs_jag_kota', 'Jagodina, Ćuprija & Despotovac', 43.9771, 21.2612, 'tol', 'Jagodina|Manasija Monastery|Resava Cave|Paraćin']
    ]),
    rs_raska: bangun(SUM, 'Raška (Kraljevo, Novi Pazar & Gunung Kopaonik)', [
      ['rs_rsk_kota', 'Kraljevo, Novi Pazar & Kopaonik Ski', 43.1367, 20.5122, 'gunung', 'Novi Pazar|Studenica Monastery|Kopaonik|Kraljevo']
    ]),
    rs_rasina: bangun(SUM, 'Rasina (Kruševac)', [
      ['rs_kru_kota', 'Kruševac, Trstenik & Aleksandrovac', 43.5800, 21.3339, 'mulus', 'Kruševac Lazarica|Ribarska Banja|Trstenik|Aleksandrovac']
    ])
  };

  var TIM = 'Serbia Timur & Selatan (9 Distrik)';
  var RS_TIMUR = {
    rs_podunavlje: bangun(TIM, 'Podunavlje (Benteng Smederevo)', [
      ['rs_smd_kota', 'Smederevo, Smederevska Palanka & Velika Plana', 44.6628, 20.9276, 'tol', 'Smederevo Fortress|Danube Quay|Velika Plana']
    ]),
    rs_branicevo: bangun(TIM, 'Braničevo (Požarevac, Viminacium & Golubac)', [
      ['rs_poz_kota', 'Požarevac, Golubac Fortress & Silver Lake', 44.6213, 21.1878, 'mulus', 'Golubac Fortress|Viminacium|Silver Lake|Požarevac']
    ]),
    rs_bor: bangun(TIM, 'Bor (Ngarai Iron Gates Đerdap ↔ Rumania)', [
      ['rs_bor_kota', 'Bor, Kladovo Đerdap & Negotin', 44.0749, 22.0959, 'bukit', 'Đerdap Iron Gates (↔ Rumania)|Lepenski Vir|Bor|Negotin']
    ]),
    rs_zajecar: bangun(TIM, 'Zaječar (Istana Romawi Felix Romuliana UNESCO)', [
      ['rs_zaj_kota', 'Zaječar, Gamzigrad & Sokobanja', 43.9036, 22.2738, 'bukit', 'Felix Romuliana (UNESCO)|Zaječar|Sokobanja|Knjaževac']
    ]),
    rs_nisava: bangun(TIM, 'Nišava (Niš — Persimpangan E75/E80 Balkan)', [
      ['rs_nis_kota', 'Niš Fortress, Skull Tower & Aleksinac', 43.3209, 21.8958, 'kota', 'Niš Fortress|Mediana|Skull Tower|Niška Banja']
    ]),
    rs_toplica: bangun(TIM, 'Toplica (Prokuplje & Đavolja Varoš)', [
      ['rs_pro_kota', 'Prokuplje, Kuršumlija & Devil\'s Town', 43.2342, 21.5881, 'bukit', 'Đavolja Varoš|Prokuplje|Kuršumlija|Prolom Banja']
    ]),
    rs_pirot: bangun(TIM, 'Pirot (Pos Gradina ↔ Kalotina Bulgaria)', [
      ['rs_pir_kota', 'Pirot, Stara Planina & Gradina Border', 43.1531, 22.5861, 'tol', 'Pirot Kale|Gradina Border (↔ Bulgaria)|Stara Planina|Dimitrovgrad']
    ]),
    rs_jablanica: bangun(TIM, 'Jablanica (Leskovac & Caričin Grad)', [
      ['rs_les_kota', 'Leskovac, Vlasotince & Lebane', 42.9981, 21.9461, 'tol', 'Leskovac|Caričin Grad|Grdelica Gorge|Vlasotince']
    ]),
    rs_pcinja: bangun(TIM, 'Pčinja (Vranje & Pos Preševo ↔ Makedonia Utara)', [
      ['rs_vra_kota', 'Vranje, Bujanovac & Preševo Border (E75)', 42.5514, 21.9003, 'tol', 'Vranje|Preševo Border (↔ Makedonia Utara)|Vlasina Lake']
    ])
  };

  var PENDUDUK_RS = {
    rs_beograd: 1685000, rs_backa_sel: 608000, rs_nisava: 344000, rs_sumadija: 270000, rs_srem: 283000,
    rs_banat_sel: 261000, rs_zlatibor: 255000, rs_raska: 296000, rs_macva: 265000, rs_rasina: 207000,
    rs_podunavlje: 175000, rs_moravica: 189000, rs_pomoravlje: 182000, rs_jablanica: 184000, rs_pcinja: 193000,
    rs_banat_teng: 158000, rs_backa_utr: 160000, rs_branicevo: 156000, rs_kolubara: 154000, rs_backa_brt: 155000,
    rs_banat_utr: 118000, rs_bor: 101000, rs_zajecar: 97000, rs_toplica: 77000, rs_pirot: 77000
  };
  var IBADAH_RS = {
    rs_beg_kota: ['Bajrakli Mosque Belgrade', 'Church of Saint Sava Belgrade'],
    rs_rsk_kota: ['Altun-Alem Mosque Novi Pazar', 'Studenica Monastery']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_RS, { luarNegeri: true, negara: 'rs', penduduk: PENDUDUK_RS }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('rs_utara', 'Serbia Utara: Beograd & Vojvodina (8 Distrik)', RS_UTARA);
  daftar('rs_barat', 'Serbia Tengah & Barat: Šumadija (8 Distrik)', RS_BARAT);
  daftar('rs_timur', 'Serbia Timur & Selatan (9 Distrik)', RS_TIMUR);
})(typeof window !== 'undefined' ? window : this);
