/* georgia.js — Peta Wilayah Georgia LENGKAP 12 Region (Tbilisi + 9 Mkhare + Adjara + Abkhazia).
   Menghubungkan Azerbaijan (Red Bridge), Armenia (Sadakhlo), Turki (Sarpi/Batumi & Vale), dan Rusia (Kazbegi Georgian Military Highway). Zona waktu GET (UTC+4). */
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

  var GE_TIMUR = 'Georgia Timur & Kaukasus Tengah (Tbilisi–Mtskheta–Kakheti–Kartli)';
  var DATA_TIMUR = {
    ge_tbilisi: bangun(GE_TIMUR, 'Kota Tbilisi (Ibu Kota Georgia)', [
      ['ge_tbs_kota', 'Old Tbilisi, Abanotubani & Narikala', 41.7151, 44.8271, 'kota', 'Old Tbilisi|Juma Mosque Tbilisi|Narikala Fortress|Rustaveli Avenue|Bridge of Peace']
    ]),
    ge_mtskheta: bangun(GE_TIMUR, 'Mtskheta-Mtianeti (Kazbegi ↔ Vladikavkaz Rusia)', [
      ['ge_mts_kota', 'Mtskheta, Gudauri & Stepantsminda (Kazbegi)', 42.6594, 44.6433, 'gunung', 'Mtskheta (UNESCO)|Ananuri Fortress|Gudauri Ski Resort|Stepantsminda (Kazbegi)|Dariali Border (↔ Rusia)']
    ]),
    ge_kvemokartli: bangun(GE_TIMUR, 'Kvemo Kartli (Rustavi–Red Bridge ↔ AZ & Sadakhlo ↔ AM)', [
      ['ge_kvk_kota', 'Rustavi, Marneuli, Red Bridge & Sadakhlo', 41.5495, 44.9932, 'mulus', 'Rustavi|Marneuli|Red Bridge (↔ Gazakh Azerbaijan)|Sadakhlo (↔ Bagratashen Armenia)']
    ]),
    ge_kakheti: bangun(GE_TIMUR, 'Kakheti (Telavi–Sighnaghi)', [
      ['ge_kak_kota', 'Telavi, Sighnaghi & Lagodekhi', 41.9198, 45.4731, 'bukit', 'Sighnaghi City of Love|Telavi|Alaverdi|Lagodekhi']
    ]),
    ge_shidakartli: bangun(GE_TIMUR, 'Shida Kartli (Gori–Uplistsikhe)', [
      ['ge_shk_kota', 'Gori, Uplistsikhe & Khashuri', 41.9842, 44.1158, 'mulus', 'Gori Fortress|Uplistsikhe Cave Town|Khashuri']
    ]),
    ge_samtskhe: bangun(GE_TIMUR, 'Samtskhe-Javakheti (Borjomi–Akhaltsikhe–Vale ↔ Turki)', [
      ['ge_smj_kota', 'Borjomi, Akhaltsikhe (Rabati) & Vardzia', 41.6390, 42.9826, 'gunung', 'Borjomi Park|Rabati Castle Akhaltsikhe|Vardzia Cave Monastery|Vale Border (↔ Ardahan Turki)']
    ])
  };

  var GE_BARAT = 'Georgia Barat & Laut Hitam (Kutaisi–Batumi–Svaneti–Abkhazia)';
  var DATA_BARAT = {
    ge_imereti: bangun(GE_BARAT, 'Imereti (Kutaisi · Kota Kedua)', [
      ['ge_imr_kota', 'Kutaisi, Gelati & Prometheus Cave', 42.2679, 42.6946, 'kota', 'Kutaisi|Bagrati Cathedral|Gelati Monastery (UNESCO)|Prometheus Cave']
    ]),
    ge_racha: bangun(GE_BARAT, 'Racha-Lechkhumi & Kvemo Svaneti', [
      ['ge_rac_kota', 'Ambrolauri & Oni (Kaukasus Raya)', 42.5211, 43.1622, 'gunung', 'Ambrolauri|Oni|Shaori Reservoir']
    ]),
    ge_samegrelo: bangun(GE_BARAT, 'Samegrelo-Zemo Svaneti (Zugdidi–Poti–Mestia)', [
      ['ge_smg_kota', 'Zugdidi, Poti Black Sea Port & Mestia (Svaneti)', 42.5088, 41.8709, 'gunung', 'Mestia (Upper Svaneti UNESCO)|Ushguli|Zugdidi Dadiani Palace|Poti Black Sea Port']
    ]),
    ge_guria: bangun(GE_BARAT, 'Guria (Ozurgeti–Ureki)', [
      ['ge_gur_kota', 'Ozurgeti, Ureki & Bakhmaro', 41.9244, 42.0068, 'pesisir', 'Ozurgeti|Ureki Magnetic Sand Beach|Bakhmaro']
    ]),
    ge_adjara: bangun(GE_BARAT, 'Republik Otonom Adjara (Batumi & Pos Sarpi ↔ Turki)', [
      ['ge_adj_kota', 'Batumi Boulevard, Orta Jame & Pos Sarpi', 41.6168, 41.6367, 'pesisir', 'Batumi Boulevard|Orta Jame Mosque Batumi|Batumi Botanical Garden|Sarpi Border (↔ Trabzon Turki)']
    ]),
    ge_abkhazia: bangun(GE_BARAT, 'Abkhazia (Sukhumi–Gagra)', [
      ['ge_abk_kota', 'Sukhumi, Gagra & Danau Ritsa', 43.0015, 41.0234, 'pesisir', 'Sukhumi|Gagra|Lake Ritsa|New Athos']
    ])
  };

  var PENDUDUK_GE = {
    ge_tbilisi: 1240000, ge_mtskheta: 95000, ge_kvemokartli: 440000, ge_kakheti: 310000, ge_shidakartli: 250000, ge_samtskhe: 150000,
    ge_imereti: 465000, ge_racha: 28000, ge_samegrelo: 300000, ge_guria: 105000, ge_adjara: 360000, ge_abkhazia: 245000
  };
  var IBADAH_GE = {
    ge_tbs_kota: ['Juma Mosque Tbilisi'],
    ge_adj_kota: ['Orta Jame Mosque Batumi']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_GE, { luarNegeri: true, negara: 'ge', penduduk: PENDUDUK_GE }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ge_timur', 'Georgia Timur & Tengah (Tbilisi–Mtskheta–Kakheti)', DATA_TIMUR);
  daftar('ge_barat', 'Georgia Barat & Laut Hitam (Kutaisi–Batumi–Svaneti)', DATA_BARAT);
})(typeof window !== 'undefined' ? window : this);
