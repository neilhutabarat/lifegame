/* yunani.js — Peta Wilayah Republik Yunani (Hellas) LENGKAP 13/13 Region Administratif (Perifereies).
   Menghubungkan Turki (İpsala–Kipi), Bulgaria (Kulata–Promachonas), Makedonia Utara (Evzoni), Albania (Kakavia), serta Feri RoRo Patras ↔ Italia. Zona waktu EET (UTC+2). */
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

  /* === 1. YUNANI DARATAN TENGAH, SELATAN & PELOPONNESE (5 Region) === */
  var GD = 'Yunani Daratan Tengah & Peloponnese (5 Region)';
  var GR_DARATAN = {
    gr_athena: bangun(GD, 'Attica / Athena (Ibu Kota & Pelabuhan Piraeus)', [
      ['gr_ath_kota', 'Athena (Acropolis–Plaka), Syntagma & Piraeus Port', 37.9838, 23.7275, 'kota', 'Acropolis Parthenon|Plaka|Syntagma|Piraeus Port|Cape Sounion']
    ]),
    gr_yunani_tengah: bangun(GD, 'Yunani Tengah (Delphi UNESCO, Lamia & Chalkida)', [
      ['gr_ytg_kota', 'Delphi, Lamia, Chalkida & Thermopylae', 38.4824, 22.5010, 'bukit', 'Delphi Sanctuary|Lamia|Chalkida Bridge|Thermopylae']
    ]),
    gr_yunani_barat: bangun(GD, 'Yunani Barat (Pelabuhan Patras ↔ Italia & Olympia)', [
      ['gr_ybr_kota', 'Patras RoRo Port, Olympia & Agrinio', 38.2466, 21.7346, 'pesisir', 'Patras Port (↔ Bari/Ancona Italia)|Rio–Antirrio Bridge|Ancient Olympia|Agrinio']
    ]),
    gr_peloponnese: bangun(GD, 'Peloponnese (Corinth, Nafplio, Sparta & Kalamata)', [
      ['gr_pel_kota', 'Nafplio, Corinth Canal, Sparta & Kalamata', 37.5673, 22.8016, 'bukit', 'Corinth Canal|Nafplio|Mycenae|Sparta|Kalamata']
    ]),
    gr_thessaly: bangun(GD, 'Thessaly (Larissa, Volos & Biara Tebing Meteora UNESCO)', [
      ['gr_ths_kota', 'Larissa, Kalabaka Meteora & Volos Pelion', 39.6390, 22.4191, 'bukit', 'Meteora Monasteries|Larissa|Volos Port|Mt. Pelion']
    ])
  };

  /* === 2. YUNANI UTARA (4 Region — Gerbang Turki, Bulgaria & Balkan) === */
  var GU = 'Yunani Utara (Thessaloniki–Thrace–Epirus · 4 Region)';
  var GR_UTARA = {
    gr_macedonia_tengah: bangun(GU, 'Makedonia Tengah (Thessaloniki & Evzoni ↔ Makedonia Utara)', [
      ['gr_ath_thessaloniki', 'Thessaloniki, Chalkidiki & Evzoni Border', 40.6401, 22.9444, 'kota', 'Aristotelous Thessaloniki|White Tower|Chalkidiki|Evzoni Border|Promachonas (↔ Bulgaria)']
    ]),
    gr_macedonia_timur: bangun(GU, 'Makedonia Timur & Thrace (Kavala, Alexandroupoli & Kipi ↔ Turki)', [
      ['gr_emt_kota', 'Kavala, Komotini, Alexandroupoli & Kipi ICP', 40.8457, 25.8733, 'pesisir', 'Kavala Aqueduct|Alexandroupoli|Kipi Border (↔ İpsala Turki)|Thassos Island']
    ]),
    gr_macedonia_barat: bangun(GU, 'Makedonia Barat (Kozani, Kastoria & Florina)', [
      ['gr_wmc_kota', 'Kozani, Danau Kastoria & Florina', 40.3006, 21.7889, 'gunung', 'Kastoria Lake|Kozani|Florina|Prespa Lakes']
    ]),
    gr_epirus: bangun(GU, 'Epirus (Ioannina, Igoumenitsa Port & Kakavia ↔ Albania)', [
      ['gr_epi_kota', 'Ioannina, Igoumenitsa Port & Kakavia Border', 39.6650, 20.8537, 'bukit', 'Ioannina Lake|Igoumenitsa Port|Kakavia Border (↔ Albania)|Zagori Vikos Gorge']
    ])
  };

  /* === 3. KEPULAUAN YUNANI (4 Region — Kreta, Aegea & Ionia) === */
  var GK = 'Kepulauan Yunani (Kreta–Santorini–Rhodes–Corfu · 4 Region)';
  var GR_PULAU = {
    gr_kreta: bangun(GK, 'Kreta (Heraklion, Knossos, Chania & Rethymno)', [
      ['gr_kre_kota', 'Heraklion Port, Knossos Palace & Chania Venetian', 35.3387, 25.1442, 'pesisir', 'Heraklion Port|Knossos Palace|Chania Old Harbour|Rethymno|Elounda', 1]
    ]),
    gr_aegea_selatan: bangun(GK, 'Aegea Selatan (Santorini, Mykonos & Rhodes)', [
      ['gr_ags_kota', 'Fira Santorini, Mykonos & Kota Kuno Rhodes', 36.4167, 25.4333, 'pesisir', 'Oia & Fira Santorini|Mykonos Windmills|Rhodes Old Town|Naxos|Paros', 1]
    ]),
    gr_aegea_utara: bangun(GK, 'Aegea Utara (Lesbos, Chios & Samos ↔ Turki)', [
      ['gr_agu_kota', 'Mytilene Lesbos, Chios & Vathy Samos', 39.1100, 26.5547, 'pesisir', 'Mytilene Lesbos|Chios Port|Samos Pythagoreio|Ikaria', 1]
    ]),
    gr_ionian: bangun(GK, 'Kepulauan Ionia (Corfu, Kefalonia & Zakynthos)', [
      ['gr_ion_kota', 'Corfu Old Town UNESCO, Zakynthos & Kefalonia', 39.6243, 19.9217, 'pesisir', 'Corfu Old Town|Navagio Zakynthos|Myrtos Kefalonia|Lefkada', 1]
    ])
  };

  var PENDUDUK_GR = {
    gr_athena: 3810000, gr_macedonia_tengah: 1790000, gr_thessaly: 688000, gr_yunani_barat: 648000,
    gr_kreta: 624000, gr_macedonia_timur: 562000, gr_peloponnese: 539000, gr_yunani_tengah: 508000,
    gr_aegea_selatan: 327000, gr_epirus: 319000, gr_macedonia_barat: 254000, gr_ionian: 204000, gr_aegea_utara: 194000
  };
  var IBADAH_GR = {
    gr_ath_kota: ['Votanikos Mosque Athens', 'Metropolitan Cathedral Athens'],
    gr_ath_thessaloniki: ['Church of Saint Demetrius Thessaloniki', 'Alaca Imaret Thessaloniki']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_GR, { luarNegeri: true, negara: 'gr', penduduk: PENDUDUK_GR }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('gr_daratan', 'Yunani Daratan Tengah & Peloponnese (5 Region)', GR_DARATAN);
  daftar('gr_utara', 'Yunani Utara & Perbatasan Balkan (4 Region)', GR_UTARA);
  daftar('gr_pulau', 'Kepulauan Yunani: Kreta, Aegea & Ionia (4 Region)', GR_PULAU);
})(typeof window !== 'undefined' ? window : this);
