/* slovenia.js — Peta Wilayah Republik Slovenia LENGKAP 12/12 Region Statistik (Statistične regije).
   Menghubungkan Kroasia (Obrežje/Gruškovje), Hungaria (Dolga Vas), Austria (Karawanks/Šentilj), dan Italia (Fernetti/Gorizia). Zona waktu CET (UTC+1). */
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

  var SL_B = 'Slovenia Barat, Alpen & Adriatik (6 Region)';
  var SI_BARAT = {
    si_ljubljana: bangun(SL_B, 'Central Slovenia / Osrednjeslovenska (Ljubljana)', [
      ['si_lju_kota', 'Ljubljana Triple Bridge, Castle & Kamnik', 46.0569, 14.5058, 'kota', 'Triple Bridge Ljubljana|Ljubljana Castle|Tivoli Park|Kamnik']
    ]),
    si_gorenjska: bangun(SL_B, 'Upper Carniola / Gorenjska (Danau Bled, Kranj & Terowongan Karawanks ↔ Austria)', [
      ['si_gor_kota', 'Bled Lake, Kranj, Bohinj & Karawanks Tunnel', 46.3683, 14.1146, 'gunung', 'Lake Bled|Lake Bohinj|Kranj|Karawanks Tunnel (↔ Austria)']
    ]),
    si_goriska: bangun(SL_B, 'Gorizia / Goriška (Nova Gorica & Lembah Soča ↔ Italia)', [
      ['si_grk_kota', 'Nova Gorica, Tolmin Soča & Bovec', 45.9560, 13.6484, 'gunung', 'Soča Emerald River|Nova Gorica (↔ Gorizia Italia)|Bovec|Škofja Loka']
    ]),
    si_obalna: bangun(SL_B, 'Coastal–Karst / Obalno-kraška (Pelabuhan Koper, Piran & Gua Postojna)', [
      ['si_oba_kota', 'Koper Port, Piran, Portorož & Fernetti (↔ Trieste)', 45.5481, 13.7302, 'pesisir', 'Koper Port|Piran Tartini Square|Škocjan Caves (UNESCO)|Fernetti (↔ Trieste Italia)']
    ]),
    si_notranjska: bangun(SL_B, 'Littoral–Inner Carniola (Gua Postojna & Kastil Predjama)', [
      ['si_not_kota', 'Postojna Cave, Predjama Castle & Cerknica Lake', 45.7744, 14.2136, 'bukit', 'Postojna Cave|Predjama Castle|Lake Cerknica']
    ]),
    si_jugovzhodna: bangun(SL_B, 'Southeast Slovenia (Novo Mesto & Otočec)', [
      ['si_jvg_kota', 'Novo Mesto, Otočec Castle & Kočevje', 45.8040, 15.1689, 'tol', 'Novo Mesto|Otočec Island Castle|Kočevje Forest']
    ])
  };

  var SL_T = 'Slovenia Timur: Styria, Sava & Mura (6 Region)';
  var SI_TIMUR = {
    si_podravska: bangun(SL_T, 'Drava / Podravska (Maribor, Ptuj & Šentilj ↔ Graz Austria)', [
      ['si_pod_kota', 'Maribor Lent, Ptuj & Šentilj Border', 46.5547, 15.6459, 'kota', 'Maribor Old Vine|Ptuj Castle|Šentilj A1 (↔ Graz Austria)|Gruškovje (↔ Kroasia)']
    ]),
    si_savinjska: bangun(SL_T, 'Savinja / Savinjska (Celje, Velenje & Lembah Logar)', [
      ['si_sav_kota', 'Celje Castle, Velenje & Logar Valley', 46.2309, 15.2604, 'bukit', 'Celje Castle|Logar Valley|Velenje|Laško']
    ]),
    si_pomurska: bangun(SL_T, 'Mura / Pomurska (Murska Sobota & Dolga Vas ↔ Hungaria)', [
      ['si_pom_kota', 'Murska Sobota, Lendava & Dolga Vas Border', 46.6625, 16.1664, 'mulus', 'Murska Sobota|Lendava|Dolga Vas A5 (↔ Hungaria)|Moravske Toplice']
    ]),
    si_koroska: bangun(SL_T, 'Carinthia / Koroška (Slovenj Gradec & Dravograd)', [
      ['si_kor_kota', 'Slovenj Gradec, Ravne & Dravograd', 46.5103, 15.0806, 'gunung', 'Slovenj Gradec|Kope|Dravograd Border (↔ Austria)']
    ]),
    si_zasavska: bangun(SL_T, 'Central Sava / Zasavska (Trbovlje & Zagorje)', [
      ['si_zas_kota', 'Trbovlje, Zagorje & Hrastnik', 46.1550, 15.0533, 'bukit', 'Trbovlje|Zagorje ob Savi|Sava Gorge']
    ]),
    si_posavska: bangun(SL_T, 'Lower Sava / Posavska (Krško, Brežice & Pos Obrežje ↔ Zagreb)', [
      ['si_pos_kota', 'Krško, Brežice & Obrežje A2 (↔ Bregana Kroasia)', 45.9592, 15.4917, 'tol', 'Brežice Castle|Terme Čatež|Obrežje A2 (↔ Zagreb Kroasia)|Krško']
    ])
  };

  var PENDUDUK_SI = {
    si_ljubljana: 558000, si_podravska: 328000, si_savinjska: 259000, si_gorenjska: 211000,
    si_jugovzhodna: 147000, si_obalna: 118000, si_goriska: 118000, si_pomurska: 114000,
    si_posavska: 76000, si_koroska: 71000, si_zasavska: 57000, si_notranjska: 53000
  };
  var IBADAH_SI = {
    si_lju_kota: ['Ljubljana Muslim Cultural Center', 'Ljubljana Cathedral']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_SI, { luarNegeri: true, negara: 'si', penduduk: PENDUDUK_SI }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('si_barat', 'Slovenia Barat, Alpen & Adriatik (6 Region)', SI_BARAT);
  daftar('si_timur', 'Slovenia Timur: Styria, Sava & Mura (6 Region)', SI_TIMUR);
})(typeof window !== 'undefined' ? window : this);
