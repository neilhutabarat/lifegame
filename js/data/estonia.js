/* estonia.js — Peta Wilayah Estonia 100% (15 Maakonnad / Counties resmi). */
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
  var P = 'Estonia (15 Maakonnad)';
  var DATA = {
    ee_tallinn: bangun(P, 'Harju maakond (Tallinn, Maardu & Keila)', [
      ['ee_tll_kota', 'Tallinn, Maardu, Keila & Paldiski Port', 59.4370, 24.7536, 'kota', 'Tallinn Old Town UNESCO|Port of Tallinn (Feri ↔ Helsinki/Stockholm)|Maardu|Keila|Paldiski', 0]
    ]),
    ee_laaneviru: bangun(P, 'Lääne-Viru maakond (Rakvere & Kunda)', [
      ['ee_lvr_kota', 'Rakvere, Tapa & Kunda', 59.3464, 26.3558, 'mulus', 'Rakvere Castle|Tapa|Kunda|Lahemaa National Park', 0]
    ]),
    ee_idaviru: bangun(P, 'Ida-Viru maakond (Narva, Jõhvi & Sillamäe)', [
      ['ee_ivr_kota', 'Narva, Jõhvi, Kohtla-Järve & Sillamäe', 59.3772, 28.1903, 'kota', 'Narva Hermann Castle (↔ Ivangorod Rusia)|Jõhvi|Kohtla-Järve|Sillamäe', 0]
    ]),
    ee_rapla: bangun(P, 'Rapla maakond (Rapla & Kohila)', [
      ['ee_rap_kota', 'Rapla, Kohila & Märjamaa', 59.0072, 24.7928, 'mulus', 'Rapla|Kohila|Märjamaa', 0]
    ]),
    ee_jarva: bangun(P, 'Järva maakond (Paide & Türi)', [
      ['ee_jar_kota', 'Paide & Türi', 58.8856, 25.5572, 'mulus', 'Paide Vallitorn|Türi|Koeru', 0]
    ]),
    ee_jogeva: bangun(P, 'Jõgeva maakond (Jõgeva & Põltsamaa)', [
      ['ee_jog_kota', 'Jõgeva, Põltsamaa & Mustvee', 58.7467, 26.3939, 'mulus', 'Jõgeva|Põltsamaa Castle|Mustvee (Danau Peipus)', 0]
    ]),
    ee_laane: bangun(P, 'Lääne maakond (Haapsalu & Rohuküla)', [
      ['ee_laa_kota', 'Haapsalu & Rohuküla Port', 58.9431, 23.5414, 'pesisir', 'Haapsalu Castle|Rohuküla Port (Feri ↔ Hiiumaa)|Lihula', 0]
    ]),
    ee_hiiu: bangun(P, 'Hiiu maakond (Pulau Hiiumaa & Kärdla)', [
      ['ee_hii_kota', 'Kärdla & Heltermaa (Pulau Hiiumaa)', 58.9978, 22.7492, 'pesisir', 'Kärdla|Kõpu Lighthouse|Heltermaa Port (Feri ↔ Rohuküla)', 1]
    ]),
    ee_saare: bangun(P, 'Saare maakond (Pulau Saaremaa & Kuressaare)', [
      ['ee_saa_kota', 'Kuressaare & Kuivastu (Pulau Saaremaa)', 58.2528, 22.4856, 'pesisir', 'Kuressaare Castle|Kaali Crater|Kuivastu Port (Feri ↔ Virtsu)', 1]
    ]),
    ee_parnu: bangun(P, 'Pärnu maakond (Pärnu & Ikla)', [
      ['ee_par_kota', 'Pärnu, Sindi & Ikla (Via Baltica ↔ Latvia)', 58.3859, 24.4971, 'pesisir', 'Pärnu Beach|Virtsu Port (↔ Saaremaa)|Ikla (E67 ↔ Ainaži Latvia)', 0]
    ]),
    ee_viljandi: bangun(P, 'Viljandi maakond (Viljandi & Karksi-Nuia)', [
      ['ee_vil_kota', 'Viljandi, Suure-Jaani & Karksi-Nuia', 58.3639, 25.5900, 'mulus', 'Viljandi Castle Ruins|Karksi-Nuia|Suure-Jaani', 0]
    ]),
    ee_tartu: bangun(P, 'Tartu maakond (Tartu & Elva)', [
      ['ee_tar_kota', 'Tartu, Elva & Kallaste', 58.3780, 26.7290, 'kota', 'University of Tartu|Tartu Town Hall|Elva|Kallaste', 0]
    ]),
    ee_polva: bangun(P, 'Põlva maakond (Põlva & Räpina)', [
      ['ee_pol_kota', 'Põlva, Räpina & Kanepi', 58.0603, 27.0694, 'mulus', 'Põlva|Räpina|Taevaskoja', 0]
    ]),
    ee_valga: bangun(P, 'Valga maakond (Valga & Otepää)', [
      ['ee_val_kota', 'Valga, Otepää & Tõrva', 57.7778, 26.0473, 'mulus', 'Valga (Kota Kembar ↔ Valka Latvia)|Otepää|Tõrva', 0]
    ]),
    ee_voru: bangun(P, 'Võru maakond (Võru & Luhamaa)', [
      ['ee_vor_kota', 'Võru, Antsla & Luhamaa', 57.8339, 27.0194, 'mulus', 'Võru|Suur Munamägi|Luhamaa (E77 ↔ Pskov Rusia)', 0]
    ])
  };
  var A_EE = ['ee_estonia', 'Estonia', DATA, null, { ee_tll_kota: ['Turath Islamic Cultural Center Tallinn'] }, { luarNegeri: true, negara: 'ee', penduduk: { ee_tallinn: 638000, ee_laaneviru: 59000, ee_idaviru: 133000, ee_rapla: 34000, ee_jarva: 30000, ee_jogeva: 28000, ee_laane: 21000, ee_hiiu: 9800, ee_saare: 32000, ee_parnu: 87000, ee_viljandi: 45000, ee_tartu: 162000, ee_polva: 24000, ee_valga: 28000, ee_voru: 34000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_EE);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_EE); }
})(typeof window !== 'undefined' ? window : this);
