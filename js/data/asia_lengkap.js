/* asia_lengkap.js — Melengkapi 100% Negara di Benua Asia:
   Nepal (np), Bhutan (bt), Sri Lanka (lk), Maladewa (mv), Suriah (sy), Lebanon (lb), Palestina (ps),
   Azerbaijan (az), Georgia (ge), Armenia (am), Mongolia (mn), Korea Utara (kp). */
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

  /* === SURIAH (SY) === */
  var SY_DATA = {
    sy_damaskus: bangun('Suriah (Syam · Damaskus–Aleppo–Homs)', 'Damaskus, Homs, Aleppo & Latakia', [
      ['sy_dam_kota', 'Damaskus, Daraa (↔ Yordania) & Masnaa (↔ Lebanon)', 33.5138, 36.2765, 'kota', 'Old City Damascus (Bab Touma)|Masjid Umayyah|Al-Hamidiyah Souq|Jabal Qasiyun|Daraa / Nasib Border (↔ Yordania)|Jdeidet Yabous (↔ Lebanon)'],
      ['sy_dam_aleppo', 'Homs, Hama, Aleppo, Latakia & Al-Tanf (↔ Irak)', 36.2021, 37.1343, 'mulus', 'Homs|Palmyra (Tadmur)|Hama Norias|Aleppo Citadel|Latakia Mediterranean Port|Tartus|Al-Tanf / Al-Bukamal (↔ Irak)']
    ])
  };
  var A_SY = ['sy_suriah', 'Suriah', SY_DATA, null, { sy_dam_kota: ['Umayyad Mosque Damascus', 'Sayyidah Zaynab Mosque'], sy_dam_aleppo: ['Great Mosque of Aleppo'] }, { luarNegeri: true, negara: 'sy', penduduk: { sy_damaskus: 23200000 } }];

  /* === 6. LEBANON (LB) === */
  var LB_DATA = {
    lb_beirut: bangun('Lebanon (Beirut–Tripoli–Baalbek)', 'Beirut, Byblos, Tripoli, Sidon & Baalbek', [
      ['lb_bey_kota', 'Beirut, Byblos, Tripoli & Masnaa Border', 33.8938, 35.5018, 'pesisir', 'Downtown Beirut|Hamra|Raouche Pigeon Rocks|Jounieh|Byblos (Jbeil)|Tripoli Mina|Sidon (Saida)|Tyre|Baalbek|Masnaa Border (↔ Damaskus Suriah)']
    ])
  };
  var A_LB = ['lb_lebanon', 'Lebanon', LB_DATA, null, { lb_bey_kota: ['Mohammad Al-Amin Mosque Beirut', 'Mansouri Great Mosque Tripoli'] }, { luarNegeri: true, negara: 'lb', penduduk: { lb_beirut: 5350000 } }];

  /* === 7. PALESTINA (PS) === */
  var PS_DATA = {
    ps_palestina: bangun('Palestina (Al-Quds–Tepi Barat–Gaza)', 'Al-Quds (Yerusalem Timur), Ramallah, Hebron & Gaza', [
      ['ps_qud_kota', 'Al-Quds, Ramallah, Betlehem, Hebron & Jericho', 31.7767, 35.2345, 'perbukitan', 'Kota Tua Al-Quds (Masjidil Aqsa & Dome of the Rock)|Ramallah Al-Manara|Betlehem|Al-Khalil (Hebron · Masjid Ibrahimi)|Nablus|Jericho (Allenby Bridge ↔ Yordania)|Gaza City|Khan Yunis|Rafah']
    ])
  };
  var A_PS = ['ps_palestina', 'Palestina', PS_DATA, null, { ps_qud_kota: ['Masjidil Aqsa (Al-Haram Al-Sharif)', 'Masjid Ibrahimi Hebron', 'Great Omari Mosque Gaza'] }, { luarNegeri: true, negara: 'ps', penduduk: { ps_palestina: 5480000 } }];

  /* === 8. AZERBAIJAN (AZ) === */
  var AZ_DATA = {
    az_baku: bangun('Azerbaijan (Laut Kaspia · Baku–Ganja–Astara)', 'Baku, Ganja, Sheki & Astara (↔ Rasht Iran)', [
      ['az_bak_kota', 'Baku Old City, Ganja, Sheki & Astara Border', 40.4093, 49.8671, 'pesisir', 'Icherisheher (Old City Baku)|Flame Towers|Baku Boulevard|Gobustan|Astara Border (↔ Rasht Iran)|Ganja|Sheki Khan Palace|Red Bridge (↔ Tbilisi Georgia)']
    ])
  };
  var A_AZ = ['az_azerbaijan', 'Azerbaijan', AZ_DATA, null, { az_bak_kota: ['Heydar Mosque Baku', 'Bibi-Heybat Mosque', 'Taza Pir Mosque'] }, { luarNegeri: true, negara: 'az', penduduk: { az_baku: 10200000 } }];

  /* === 9. GEORGIA (GE) === */
  var GE_DATA = {
    ge_tbilisi: bangun('Georgia (Kaukasus · Tbilisi–Batumi)', 'Tbilisi, Mtskheta, Kutaisi & Batumi', [
      ['ge_tbs_kota', 'Tbilisi, Kutaisi, Kazbegi & Batumi Laut Hitam', 41.7151, 44.8271, 'gunung', 'Old Tbilisi (Abanotubani)|Narikala Fortress|Mtskheta|Stepantsminda (Kazbegi)|Kutaisi|Batumi Black Sea Boulevard|Sarpi Border (↔ Turki)|Sadakhlo (↔ Armenia)']
    ])
  };
  var A_GE = ['ge_georgia', 'Georgia', GE_DATA, null, { ge_tbs_kota: ['Juma Mosque Tbilisi', 'Orta Jame Mosque Batumi'] }, { luarNegeri: true, negara: 'ge', penduduk: { ge_tbilisi: 3720000 } }];

  /* === 10. ARMENIA (AM) === */
  var AM_DATA = {
    am_yerevan: bangun('Armenia (Yerevan–Sevan–Meghri ↔ Iran)', 'Yerevan, Gyumri, Lake Sevan & Meghri', [
      ['am_evn_kota', 'Yerevan, Gyumri, Sevan & Meghri Border', 40.1792, 44.4991, 'gunung', 'Republic Square Yerevan|Cascade Complex|Etchmiadzin|Lake Sevan|Gyumri|Tatev|Meghri–Agarak Border (↔ Tabriz Iran)|Bagratashen (↔ Georgia)']
    ])
  };
  var A_AM = ['am_armenia', 'Armenia', AM_DATA, null, { am_evn_kota: ['Blue Mosque Yerevan'] }, { luarNegeri: true, negara: 'am', penduduk: { am_yerevan: 2980000 } }];

  /* === 11. MONGOLIA (MN) === */
  var MN_DATA = {
    mn_ulaanbaatar: bangun('Mongolia (Stepa · Ulaanbaatar–Gobi)', 'Ulaanbaatar, Darkhan, Erdenet & Zamyn-Üüd (↔ Tiongkok)', [
      ['mn_uln_kota', 'Ulaanbaatar, Terelj, Darkhan & Zamyn-Üüd', 47.8864, 106.9057, 'tanah', 'Sukhbaatar Square Ulaanbaatar|Gandan Monastery|Gorkhi-Terelj|Darkhan|Erdenet|Karakorum|Dalanzadgad (Gobi)|Zamyn-Üüd Border (↔ Erlian/Beijing Tiongkok)|Bayan-Ölgii']
    ])
  };
  var A_MN = ['mn_mongolia', 'Mongolia', MN_DATA, null, { mn_uln_kota: ['Ulaanbaatar Mosque', 'Gandan Tegchinlen Monastery'] }, { luarNegeri: true, negara: 'mn', penduduk: { mn_ulaanbaatar: 3450000 } }];

  /* === 12. KOREA UTARA (KP) === */
  var KP_DATA = {
    kp_pyongyang: bangun('Korea Utara (Pyongyang–Kaesong–Sinuiju)', 'Pyongyang, Kaesong, Wonsan & Sinuiju (↔ Tiongkok)', [
      ['kp_fnj_kota', 'Pyongyang, Kaesong, Wonsan & Sinuiju', 39.0392, 125.7625, 'kota', 'Kim Il-sung Square Pyongyang|Juche Tower|Kaesong|Nampo Port|Wonsan|Hamhung|Sinuiju Bridge (↔ Dandong Tiongkok)|Rason']
    ])
  };
  var A_KP = ['kp_korut', 'Korea Utara', KP_DATA, null, { kp_fnj_kota: ['Ar-Rahman Mosque Pyongyang'] }, { luarNegeri: true, negara: 'kp', penduduk: { kp_pyongyang: 26100000 } }];

  /* === 13. PULAU CHRISTMAS (CX) & KEPULAUAN COCOS / KEELING (CC) — Samudra Hindia Selatan Jawa === */
  var CX_DATA = {
    cx_christmas: bangun('Pulau Christmas (Samudra Hindia · Selatan Jawa)', 'Flying Fish Cove, Kampong & Drumsite', [
      ['cx_xch_kota', 'Flying Fish Cove, Kampong & Poon Saan', -10.4212, 105.6791, 'pesisir', 'Flying Fish Cove|Kampong (Melayu Christmas)|Poon Saan|Drumsite|Silver City|The Dales|Dolly Beach', 1]
    ])
  };
  var A_CX = ['cx_christmas', 'Pulau Christmas', CX_DATA, null, { cx_xch_kota: ['Masjid Kampong Christmas Island'] }, { luarNegeri: true, negara: 'cx', penduduk: { cx_christmas: 1850 } }];

  var CC_DATA = {
    cc_cocos: bangun('Kepulauan Cocos / Keeling (Melayu Cocos)', 'West Island, Home Island & Direction Island', [
      ['cc_cck_kota', 'West Island, Bantam (Home Island) & Direction Island', -12.1869, 96.8283, 'pesisir', 'West Island|Home Island (Bantam · Melayu Cocos)|Direction Island|Horsburgh Island|South Island', 1]
    ])
  };
  var A_CC = ['cc_cocos', 'Kepulauan Cocos (Keeling)', CC_DATA, null, { cc_cck_kota: ['Home Island Mosque Cocos'] }, { luarNegeri: true, negara: 'cc', penduduk: { cc_cocos: 600 } }];

  [A_SY, A_LB, A_PS, A_AZ, A_GE, A_AM, A_MN, A_KP, A_CX, A_CC].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
